import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import type { FastifyReply, FastifyRequest } from 'fastify';
import type { FileRef } from '../shared/types.ts';
import { isInside } from './paths.ts';

export const tokenOf = (abs: string) => Buffer.from(abs).toString('base64url');

/** Decodes a token, allowing only files inside one of `roots`. */
export function pathOf(token: string, roots: string[]): string {
  const abs = path.resolve(Buffer.from(token, 'base64url').toString());
  if (!roots.some((r) => isInside(r, abs))) throw Object.assign(new Error('File is outside the library folders'), { statusCode: 403 });
  return abs;
}

export function fileRef(abs: string, base: string, size?: number): FileRef {
  return { token: tokenOf(abs), name: path.basename(abs), rel: path.relative(base, abs).replace(/\\/g, '/'), path: abs, size: size ?? fs.statSync(abs).size };
}

const MIME: Record<string, string> = {
  '.mp4': 'video/mp4', '.m4v': 'video/mp4', '.mov': 'video/quicktime', '.webm': 'video/webm', '.mkv': 'video/x-matroska',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.srt': 'text/plain; charset=utf-8',
};

/** Streams a file with HTTP range support, so video can seek. */
export function sendFile(req: FastifyRequest, reply: FastifyReply, abs: string) {
  let size: number;
  try {
    size = fs.statSync(abs).size;
  } catch {
    return reply.code(404).send({ error: 'File not found' });
  }
  const type = MIME[path.extname(abs).toLowerCase()] || 'application/octet-stream';
  reply.header('Accept-Ranges', 'bytes').header('Content-Type', type).header('Cache-Control', 'no-cache');
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.range || '');
  if (m && (m[1] || m[2])) {
    const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
    const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
    if (start >= size) return reply.code(416).header('Content-Range', `bytes */${size}`).send();
    reply.code(206).header('Content-Range', `bytes ${start}-${end}/${size}`).header('Content-Length', end - start + 1);
    return reply.send(fs.createReadStream(abs, { start, end }));
  }
  reply.header('Content-Length', size);
  return reply.send(fs.createReadStream(abs));
}

/** Opens Explorer with the file selected (or the folder opened). */
export function reveal(abs: string) {
  const isDir = fs.existsSync(abs) && fs.statSync(abs).isDirectory();
  const args = isDir ? [`"${abs}"`] : [`/select,"${abs}"`];
  spawn('explorer.exe', args, { windowsVerbatimArguments: true, detached: true, stdio: 'ignore' }).unref();
}

const runDialog = (lines: string[]): Promise<string[]> =>
  new Promise((ok) => {
    // Windows won't bring a background process's window to the front, so the dialog gets a tiny, invisible,
    // always-on-top owner window. A dialog owned by a top-most window opens above the browser.
    const ps = [
      'Add-Type -AssemblyName System.Windows.Forms',
      '[System.Windows.Forms.Application]::EnableVisualStyles()',
      '$f = New-Object System.Windows.Forms.Form',
      '$f.TopMost = $true',
      '$f.ShowInTaskbar = $false',
      "$f.FormBorderStyle = 'None'",
      '$f.Opacity = 0',
      "$f.StartPosition = 'CenterScreen'",
      '$f.Width = 1',
      '$f.Height = 1',
      '$f.Show()',
      '$f.Activate()',
      ...lines,
      '$f.Close()',
    ].join('; ');
    const p = spawn('powershell.exe', ['-NoProfile', '-STA', '-Command', ps], { windowsHide: true });
    let out = '';
    p.stdout.setEncoding('utf8');
    p.stdout.on('data', (c) => (out += c));
    p.on('close', () => ok(out.split(/\r?\n/).map((s) => s.trim()).filter(Boolean)));
    p.on('error', () => ok([]));
  });

/** Windows folder picker, through PowerShell so no native module is needed. */
export async function pickFolder(): Promise<string | null> {
  const [dir] = await runDialog([
    '$d = New-Object System.Windows.Forms.FolderBrowserDialog',
    "$d.Description = 'Choose a folder for your videos'",
    '$d.ShowNewFolderButton = $true',
    "if ($d.ShowDialog($f) -eq 'OK') { [Console]::OutputEncoding = [Text.Encoding]::UTF8; $d.SelectedPath }",
  ]);
  return dir || null;
}

export type PickKind = 'video' | 'image' | 'package';
const FILTERS: Record<PickKind, string> = {
  video: 'Videos|*.mp4;*.m4v;*.mov;*.webm;*.mkv',
  image: 'Images|*.jpg;*.jpeg;*.png;*.webp',
  package: 'Package file|*.md;*.txt',
};

/** Windows "Open file" dialog. Every path it returns is remembered as allowed for preview and import. */
export const picked = new Set<string>();
export async function pickFiles(kind: PickKind, multiple = false): Promise<string[]> {
  const files = await runDialog([
    '$d = New-Object System.Windows.Forms.OpenFileDialog',
    `$d.Filter = '${FILTERS[kind]}'`,
    `$d.Multiselect = $${multiple}`,
    "if ($d.ShowDialog($f) -eq 'OK') { [Console]::OutputEncoding = [Text.Encoding]::UTF8; $d.FileNames }",
  ]);
  files.forEach((f) => picked.add(path.resolve(f)));
  return files;
}
