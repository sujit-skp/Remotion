// "Schedule on Instagram": Instagram's own scheduling isn't available to apps, so the person schedules the Reel
// on instagram.com and Publisher prepares everything: one folder with the video and a ready cover picture.
import fs from 'node:fs';
import path from 'node:path';
import { DATA_DIR } from '../paths.ts';
import { coverJpeg } from './instagram.ts';

const ROOT = path.join(DATA_DIR, 'instagram-ready');

const safe = (s: string) => s.replace(/[<>:"/\\|?*\x00-\x1f#]/g, '').replace(/\s+/g, ' ').trim().slice(0, 60).replace(/[. ]+$/, '') || 'Reel';

/** Makes (or refreshes) "<title>/" with the video (hard link, else copy) and cover.jpg. Returns the folder and file names. */
export async function prepareFolder(title: string, videoPath: string, coverPath: string | null) {
  fs.mkdirSync(ROOT, { recursive: true });
  // Tidy folders from earlier days.
  for (const e of fs.readdirSync(ROOT, { withFileTypes: true })) {
    const p = path.join(ROOT, e.name);
    if (e.isDirectory() && Date.now() - fs.statSync(p).mtimeMs > 3 * 86400_000) fs.rmSync(p, { recursive: true, force: true });
  }
  const dir = path.join(ROOT, safe(title));
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const video = path.join(dir, path.basename(videoPath));
  try {
    fs.linkSync(videoPath, video);
  } catch {
    fs.copyFileSync(videoPath, video);
  }
  let cover: string | null = null;
  if (coverPath) {
    cover = path.join(dir, 'cover.jpg');
    fs.copyFileSync(await coverJpeg(coverPath), cover);
  }
  return { dir, video, cover };
}
