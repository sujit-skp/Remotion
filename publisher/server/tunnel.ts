// Temporary public links for a few files (an Instagram Reel's video and cover). Instagram's API only takes
// media as public URLs, so the files are served from a tiny local server through a Cloudflare quick tunnel
// (free, no account) under unguessable names, and the tunnel is closed as soon as Instagram has them.
// Nothing else on this computer is reachable through it.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import https from 'node:https';
import dns from 'node:dns';
import crypto from 'node:crypto';
import { spawn } from 'node:child_process';
import type { AddressInfo } from 'node:net';
import { DATA_DIR } from './paths.ts';

const BIN = path.join(DATA_DIR, 'bin', 'cloudflared.exe');
const DOWNLOAD = 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe';

/** Downloads Cloudflare's tunnel tool once (about 60 MB). */
async function ensureBinary() {
  if (fs.existsSync(BIN) && fs.statSync(BIN).size > 1_000_000) return;
  fs.mkdirSync(path.dirname(BIN), { recursive: true });
  const res = await fetch(DOWNLOAD, { redirect: 'follow' });
  if (!res.ok) throw new Error(`Could not download the Cloudflare tunnel tool (${res.status})`);
  const tmp = `${BIN}.part`;
  fs.writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
  fs.renameSync(tmp, BIN);
}

const publicDns = new dns.Resolver();
publicDns.setServers(['1.1.1.1', '8.8.8.8', '1.0.0.1']);

/** HEAD request whose host name is looked up through public DNS. Returns the status, or 0 when unreachable. */
function headViaPublicDns(url: string): Promise<number> {
  return new Promise((ok) => {
    const req = https.request(url, {
      method: 'HEAD',
      timeout: 8000,
      lookup: (host, opts, cb) =>
        publicDns.resolve4(host, (err, addrs) => {
          if (err || !addrs.length) return (cb as (e: Error) => void)(err ?? new Error('not found'));
          if ((opts as { all?: boolean }).all) (cb as (e: null, a: { address: string; family: number }[]) => void)(null, addrs.map((address) => ({ address, family: 4 })));
          else (cb as (e: null, a: string, f: number) => void)(null, addrs[0], 4);
        }),
    }, (res) => {
      res.resume();
      ok(res.statusCode ?? 0);
    });
    req.on('error', () => ok(0));
    req.on('timeout', () => (req.destroy(), ok(0)));
    req.end();
  });
}

export interface ShareItem {
  file: string;
  contentType: string;
  /** Called with the furthest byte served so far (Meta may download in several ranged requests). */
  onProgress?: (bytes: number, total: number) => void;
}

export interface SharedFiles {
  urls: string[];
  close: () => void;
}

/** Serves the files at unguessable public https addresses until close() is called. */
export async function shareFiles(items: ShareItem[]): Promise<SharedFiles> {
  await ensureBinary();
  const entries = items.map((it) => ({ ...it, name: `${crypto.randomBytes(18).toString('base64url')}${path.extname(it.file) || ''}`, size: fs.statSync(it.file).size, furthest: 0 }));
  const server = http.createServer((req, res) => {
    const e = entries.find((x) => req.url === `/${x.name}`);
    if (!e) return void res.writeHead(404).end();
    if (req.method !== 'GET' && req.method !== 'HEAD') return void res.writeHead(405).end();
    const m = /bytes=(\d*)-(\d*)/.exec(String(req.headers.range || ''));
    let start = 0;
    let end = e.size - 1;
    if (m && (m[1] || m[2])) {
      start = m[1] ? Number(m[1]) : Math.max(0, e.size - Number(m[2]));
      end = m[1] && m[2] ? Math.min(Number(m[2]), e.size - 1) : e.size - 1;
      res.writeHead(206, { 'Content-Type': e.contentType, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${e.size}`, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
    } else {
      res.writeHead(200, { 'Content-Type': e.contentType, 'Content-Length': e.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-store' });
    }
    if (req.method === 'HEAD') return void res.end();
    let pos = start;
    const stream = fs.createReadStream(e.file, { start, end });
    stream.on('data', (chunk) => {
      pos += chunk.length;
      if (pos > e.furthest) {
        e.furthest = pos;
        e.onProgress?.(pos, e.size);
      }
    });
    stream.pipe(res);
  });
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  const port = (server.address() as AddressInfo).port;

  const proc = spawn(BIN, ['tunnel', '--no-autoupdate', '--url', `http://127.0.0.1:${port}`], { windowsHide: true });
  const close = () => {
    proc.kill();
    server.close();
  };
  try {
    const base = await new Promise<string>((ok, fail) => {
      const timer = setTimeout(() => fail(new Error('The temporary link did not start in time')), 45_000);
      // Wait for both the address and "Registered tunnel connection": asking for the address any earlier
      // makes Windows cache "no such host" for minutes.
      let found = '';
      let registered = false;
      const onData = (chunk: Buffer) => {
        const s = chunk.toString();
        const m = /https:\/\/[a-z0-9-]+\.trycloudflare\.com/i.exec(s);
        if (m) found = m[0];
        if (/Registered tunnel connection/i.test(s)) registered = true;
        if (found && registered) {
          clearTimeout(timer);
          ok(found);
        }
      };
      proc.stdout.on('data', onData);
      proc.stderr.on('data', onData);
      proc.once('exit', (code) => (clearTimeout(timer), fail(new Error(`The tunnel tool stopped (code ${code})`))));
    });
    const urls = entries.map((e) => `${base}/${e.name}`);
    // A new address can take up to ~30 s to appear in DNS. Check through public DNS (not Windows' resolver,
    // which caches "not found" for minutes), and only hand the link to Instagram once it answers.
    const t0 = Date.now();
    while (Date.now() - t0 < 90_000) {
      await new Promise((r) => setTimeout(r, 2000));
      if ((await headViaPublicDns(urls[0])) === 200) return { urls, close };
    }
    throw new Error('The temporary link did not come online within 90 seconds (Cloudflare was slow). Press Retry.');
  } catch (e) {
    close();
    throw e;
  }
}
