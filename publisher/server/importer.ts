// "Add a video": files a video from anywhere on the computer into a library folder as a story,
// with a Package.md written from the form (or copied) and its thumbnails.
import fs from 'node:fs';
import path from 'node:path';
import type { ImportRequest, ImportResult, SourceStatus } from '../shared/types.ts';
import { picked, tokenOf } from './files.ts';
import { isInside } from './paths.ts';
import { PACKAGE_FILE } from './library/scan.ts';
import { parsePackage } from './library/package.ts';

const safeName = (s: string) => s.replace(/[<>:"/\\|?*\x00-\x1f]/g, '').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '');

const assertPicked = (p: string) => {
  const abs = path.resolve(p);
  if (!picked.has(abs)) throw Object.assign(new Error('Choose the file again with the file picker'), { statusCode: 400 });
  if (!fs.existsSync(abs)) throw Object.assign(new Error(`File not found: ${abs}`), { statusCode: 400 });
  return abs;
};

/** A name that doesn't exist yet in `dir` ("clip.mp4", "clip (2).mp4"…). */
const freeName = (dir: string, name: string) => {
  const ext = path.extname(name);
  const stem = name.slice(0, name.length - ext.length);
  let candidate = name;
  for (let i = 2; fs.existsSync(path.join(dir, candidate)); i++) candidate = `${stem} (${i})${ext}`;
  return candidate;
};

/** Hard link when source and library are on the same drive (instant, no extra space), otherwise copy. */
async function place(src: string, dir: string, name = path.basename(src)): Promise<{ dest: string; method: 'link' | 'copy' }> {
  fs.mkdirSync(dir, { recursive: true });
  const dest = path.join(dir, freeName(dir, name));
  try {
    fs.linkSync(src, dest);
    return { dest, method: 'link' };
  } catch {
    await fs.promises.copyFile(src, dest);
    return { dest, method: 'copy' };
  }
}

const fence = (text: string) => '```text\n' + text.trim() + '\n```';
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function writePackage(req: ImportRequest, title: string, videoRel: string, thumbRel: string | null) {
  const m = req.meta;
  const titles = m.titles.map((t) => t.trim()).filter(Boolean);
  const out = [`# PACKAGE — ${title}`];
  if (m.channel.trim()) out.push(`channel: ${slug(m.channel)}`);
  out.push('');
  if (req.kind === 'main') {
    out.push('## 🎬 YOUTUBE · Video', `file: ${videoRel}`);
    if (thumbRel) out.push(`thumbnail: ${thumbRel}`);
    out.push(`made-for-kids: ${m.madeForKids ? 'yes' : 'no'}`, '');
    out.push('## 🏷️ YOUTUBE · Titles', ...titles.map((t, i) => `${i + 1}. ${t}`), '', 'recommended: 1', '');
    out.push('## 📝 YOUTUBE · Description', fence(m.description), '');
  } else {
    out.push('## 🎬 YOUTUBE · Video', `made-for-kids: ${m.madeForKids ? 'yes' : 'no'}`, '');
  }
  if (m.tags.length) out.push('## 🔖 YOUTUBE · Tags', m.tags.join(', '), '');
  if (req.kind === 'short') out.push(shortSection(1, path.basename(videoRel), titles[0] || '', m.description));
  return out.join('\n');
}

const shortSection = (n: number, file: string, title: string, description: string) =>
  [`## 📱 SHORT ${n} · ${file.replace(/\.mp4$/i, '')}`, '### YouTube title', title, '### YouTube description', description.trim(), ''].join('\n');

/** Points the package's "YOUTUBE · Video" section at the main video, adding the section if needed. */
function setMainFile(text: string, rel: string) {
  const lines = text.replace(/\r/g, '').split('\n');
  const head = lines.findIndex((l) => /^## .*youtube\s*·\s*video/i.test(l));
  if (head < 0) {
    const first = lines.findIndex((l) => /^## /.test(l));
    const at = first < 0 ? lines.length : first;
    lines.splice(at, 0, '## 🎬 YOUTUBE · Video', `file: ${rel}`, '');
    return lines.join('\n');
  }
  let i = head + 1;
  for (; i < lines.length && !/^##/.test(lines[i]); i++) {
    if (/^file:/i.test(lines[i].trim())) {
      lines[i] = `file: ${rel}`;
      return lines.join('\n');
    }
  }
  lines.splice(head + 1, 0, `file: ${rel}`);
  return lines.join('\n');
}

export async function importVideo(req: ImportRequest, sources: SourceStatus[], storyDirOf: (id: string) => string): Promise<ImportResult> {
  const source = sources.find((s) => s.id === req.sourceId && s.exists);
  if (!source) throw Object.assign(new Error('Choose a library folder that exists'), { statusCode: 400 });
  const video = assertPicked(req.video);
  const thumbs = req.thumbnails.map(assertPicked);

  let dir: string;
  let title: string;
  if (req.story.mode === 'new') {
    title = safeName(req.story.name) || safeName(path.basename(video, path.extname(video)));
    dir = path.join(source.resolved, title);
    if (fs.existsSync(path.join(dir, PACKAGE_FILE))) throw Object.assign(new Error(`A story called "${title}" already exists in ${source.name}`), { statusCode: 409 });
  } else {
    dir = storyDirOf(req.story.id);
    if (!isInside(source.resolved, dir)) throw Object.assign(new Error('That story is not in the chosen library folder'), { statusCode: 400 });
    title = path.basename(dir);
  }

  // every story keeps its media in media/ (films in media/videos/, Shorts in media/videos/shorts/, covers in media/images/thumbnails/)
  const { dest, method } = await place(video, path.join(dir, 'media', 'videos', req.kind === 'short' ? 'shorts' : ''));
  const videoRel = path.relative(dir, dest).replace(/\\/g, '/');

  const thumbRels: string[] = [];
  for (const t of thumbs) {
    const { dest: td } = await place(t, path.join(dir, 'media', 'images', 'thumbnails'));
    thumbRels.push(path.relative(dir, td).replace(/\\/g, '/'));
  }

  const pkgPath = path.join(dir, PACKAGE_FILE);
  if (req.story.mode === 'new') {
    if (req.packageFile) {
      let text = fs.readFileSync(assertPicked(req.packageFile), 'utf8');
      if (req.kind === 'main') text = setMainFile(text, videoRel);
      fs.writeFileSync(pkgPath, text);
    } else {
      fs.writeFileSync(pkgPath, writePackage(req, title, videoRel, thumbRels[0] || null));
    }
  } else if (fs.existsSync(pkgPath)) {
    let text = fs.readFileSync(pkgPath, 'utf8');
    if (req.kind === 'short' && req.meta.titles[0]?.trim()) {
      const n = (text.match(/^## .*\bSHORT\s+\d+/gim) || []).length + 1;
      text = text.replace(/\s*$/, '\n\n') + shortSection(n, path.basename(videoRel), req.meta.titles[0], req.meta.description);
    } else if (req.kind === 'main' && !parsePackage(text).video.file) {
      text = setMainFile(text, videoRel); // only when the package has no main video yet
    }
    fs.writeFileSync(pkgPath, text);
  } else if (req.meta.titles.some((t) => t.trim()) || req.meta.description.trim()) {
    fs.writeFileSync(pkgPath, writePackage(req, title, videoRel, thumbRels[0] || null));
  }

  return { storyId: tokenOf(dir), videoId: tokenOf(dest), dir, method };
}

/** Adds an image from anywhere to a story's media/images/thumbnails/ folder. */
export async function addThumbnail(storyDir: string, image: string) {
  const { dest } = await place(assertPicked(image), path.join(storyDir, 'media', 'images', 'thumbnails'));
  return dest;
}
