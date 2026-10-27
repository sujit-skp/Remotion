// Video facts from ffprobe (cached by path + size + modified time) and poster frames from ffmpeg.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import type { Probe } from '../../shared/types.ts';
import { db } from '../db.ts';
import { POSTER_DIR } from '../paths.ts';

const run = (cmd: string, args: string[], timeout = 30_000) =>
  new Promise<string>((ok, fail) =>
    execFile(cmd, args, { windowsHide: true, timeout, maxBuffer: 8 * 1024 * 1024 }, (err, out) => (err ? fail(err) : ok(out))),
  );

const getProbe = db.prepare('SELECT data FROM probes WHERE path = ? AND size = ? AND modified = ?');
const putProbe = db.prepare('INSERT OR REPLACE INTO probes (path, size, modified, data) VALUES (?, ?, ?, ?)');

interface FfprobeStream { codec_type: string; codec_name: string; width?: number; height?: number; avg_frame_rate?: string; tags?: { rotate?: string }; side_data_list?: { rotation?: number }[] }

export async function probe(abs: string, size: number, modified: number): Promise<Probe | null> {
  const hit = getProbe.get(abs, size, modified) as { data: string | null } | undefined;
  if (hit) return hit.data ? (JSON.parse(hit.data) as Probe) : null;
  let result: Probe | null = null;
  try {
    const out = await run('ffprobe', ['-v', 'error', '-print_format', 'json', '-show_format', '-show_streams', abs]);
    const j = JSON.parse(out) as { streams: FfprobeStream[]; format: { duration?: string; bit_rate?: string } };
    const v = j.streams.find((s) => s.codec_type === 'video');
    const a = j.streams.find((s) => s.codec_type === 'audio');
    if (v && v.width && v.height) {
      const rot = Math.abs(Number(v.tags?.rotate || v.side_data_list?.find((d) => d.rotation != null)?.rotation || 0));
      const [num, den] = (v.avg_frame_rate || '0/1').split('/').map(Number);
      result = {
        duration: Number(j.format.duration || 0),
        width: rot === 90 || rot === 270 ? v.height : v.width,
        height: rot === 90 || rot === 270 ? v.width : v.height,
        fps: den ? Math.round((num / den) * 100) / 100 : 0,
        videoCodec: v.codec_name,
        audioCodec: a?.codec_name ?? null,
        bitrate: Number(j.format.bit_rate || 0),
      };
    }
  } catch {
    result = null; // unreadable, e.g. still being written by a render
  }
  // Failures are not cached when the file is very new, so a finished render gets probed again.
  if (result || Date.now() - modified > 60_000) putProbe.run(abs, size, modified, result ? JSON.stringify(result) : null);
  return result;
}

const inflight = new Map<string, Promise<string | null>>();

/** A 640-px-wide JPG frame from 15% into the video, made once and cached on disk. */
export function poster(abs: string, size: number, modified: number, duration: number): Promise<string | null> {
  const key = crypto.createHash('sha1').update(`${abs}|${size}|${modified}`).digest('hex');
  const out = path.join(POSTER_DIR, `${key}.jpg`);
  if (fs.existsSync(out)) return Promise.resolve(out);
  if (inflight.has(key)) return inflight.get(key)!;
  const at = Math.max(0, Math.min(duration * 0.15, duration - 0.5)).toFixed(2);
  const job = run('ffmpeg', ['-v', 'error', '-y', '-ss', at, '-i', abs, '-frames:v', '1', '-vf', 'scale=640:-2', '-q:v', '4', out], 60_000)
    .then(() => (fs.existsSync(out) ? out : null))
    .catch(() => null)
    .finally(() => inflight.delete(key));
  inflight.set(key, job);
  return job;
}

/** A small JPG copy (max 640 px wide) of a library image, made once and cached next to the posters.
 *  Package thumbnails are 8K PNGs; showing those at card size made the library stutter while scrolling. */
export function imagePreview(abs: string): Promise<string | null> {
  let st: fs.Stats;
  try {
    st = fs.statSync(abs);
  } catch {
    return Promise.resolve(null);
  }
  const key = crypto.createHash('sha1').update(`img|${abs}|${st.size}|${st.mtimeMs}`).digest('hex');
  const out = path.join(POSTER_DIR, `${key}.jpg`);
  if (fs.existsSync(out)) return Promise.resolve(out);
  if (inflight.has(key)) return inflight.get(key)!;
  const job = run('ffmpeg', ['-v', 'error', '-y', '-i', abs, '-frames:v', '1', '-vf', "scale='min(640,iw)':-2", '-q:v', '3', out], 60_000)
    .then(() => (fs.existsSync(out) ? out : null))
    .catch(() => null)
    .finally(() => inflight.delete(key));
  inflight.set(key, job);
  return job;
}
