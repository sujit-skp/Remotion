// Instagram Reels with Instagram Login: Meta only accepts the video (and cover) as public links, so Publisher
// serves them through a temporary Cloudflare link (see tunnel.ts), creates the media container, waits while
// Instagram downloads and processes the video, closes the link, then publishes. Instagram has no private
// posts, so publishing makes it public; scheduled jobs only start at their time (Publisher must be running).
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import type { InstagramUploadRequest, StepName, UploadStep } from '../../shared/types.ts';
import * as instagram from '../auth/instagram.ts';
import type { Row } from './engine.ts';
import { shareFiles, type ShareItem, type SharedFiles } from '../tunnel.ts';
import { DATA_DIR } from '../paths.ts';

/** Instagram covers: JPEG, 9:16. Any thumbnail is fitted onto a 1080×1920 JPG. */
export function coverJpeg(src: string): Promise<string> {
  const dir = path.join(DATA_DIR, 'covers');
  fs.mkdirSync(dir, { recursive: true });
  const st = fs.statSync(src);
  const out = path.join(dir, `${crypto.createHash('sha1').update(`${src}|${st.size}|${st.mtimeMs}`).digest('hex')}.jpg`);
  if (fs.existsSync(out)) return Promise.resolve(out);
  const vf = 'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=black';
  return new Promise((ok, fail) => execFile('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', vf, '-q:v', '3', out], { windowsHide: true }, (err) => (err ? fail(new Error(`Could not prepare the cover: ${err.message}`)) : ok(out))));
}

interface Ctx {
  save: (patch: Partial<Omit<Row, 'id'>>) => void;
  setStep: (name: StepName, state: UploadStep['state'], detail?: string) => void;
  row: () => Row;
  setSpeed: (bytesPerSecond: number) => void;
}

const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((ok, fail) => {
    const t = setTimeout(ok, ms);
    signal.addEventListener('abort', () => (clearTimeout(t), fail(new DOMException('Aborted', 'AbortError'))), { once: true });
  });

async function metaError(res: Response, what: string) {
  const b = (await res.json().catch(() => ({}))) as { error?: { message?: string; error_user_title?: string; error_user_msg?: string; code?: number } };
  const e = b.error;
  if (e?.code === 9 || /limit/i.test(e?.message || '')) return new Error('Instagram’s posting limit was reached (100 posts in 24 hours). Try again later.');
  return new Error(`${what}: ${e?.error_user_msg || e?.message || res.statusText}`);
}

export async function runInstagram(req: InstagramUploadRequest & { videoPath: string; coverPath?: string | null }, signal: AbortSignal, ctx: Ctx) {
  const igUser = req.accountId.replace(/^instagram:/, '');
  const token = await instagram.accessToken(req.accountId);
  const graph = (p: string, init: RequestInit = {}) => fetch(`${instagram.GRAPH}${p}${p.includes('?') ? '&' : '?'}access_token=${encodeURIComponent(token)}`, { ...init, signal });

  // A finished, unpublished container from an earlier try can be published directly (containers last 24 h).
  let containerId = ctx.row().session_url;
  if (containerId) {
    const res = await graph(`/${containerId}?fields=status_code`);
    const st = res.ok ? ((await res.json()) as { status_code?: string }).status_code : undefined;
    if (st === 'PUBLISHED') throw new Error('This Reel was already published.');
    if (st !== 'FINISHED') containerId = null;
  }

  if (!containerId) {
    // 1. Temporary links for the video (and cover); progress = how much Instagram has downloaded.
    ctx.save({ status: 'uploading', bytes_sent: 0 });
    ctx.setStep('upload', 'running', 'Opening a temporary link for Instagram');
    const started = Date.now();
    let lastSave = 0;
    const items: ShareItem[] = [
      {
        file: req.videoPath,
        contentType: 'video/mp4',
        onProgress: (bytes) => {
          if (Date.now() - lastSave < 700) return;
          lastSave = Date.now();
          ctx.setSpeed(bytes / Math.max(0.2, (Date.now() - started) / 1000));
          ctx.save({ bytes_sent: bytes });
        },
      },
    ];
    if (req.coverPath) items.push({ file: await coverJpeg(req.coverPath), contentType: 'image/jpeg' });
    let shared: SharedFiles | null = null;
    try {
      shared = await shareFiles(items);
      const params = new URLSearchParams({ media_type: 'REELS', video_url: shared.urls[0], caption: req.caption, share_to_feed: String(req.shareToFeed) });
      if (req.coverPath) params.set('cover_url', shared.urls[1]);
      else if (req.thumbOffsetMs != null) params.set('thumb_offset', String(Math.round(req.thumbOffsetMs)));

      const created = await graph(`/${igUser}/media`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: params });
      if (!created.ok) throw await metaError(created, 'Instagram refused the Reel');
      containerId = ((await created.json()) as { id: string }).id;
      ctx.save({ session_url: containerId });
      ctx.setStep('upload', 'running', 'Instagram is downloading the video');

      // 2. Instagram downloads and processes the video; the link stays open until it is done.
      let processingShown = false;
      for (let i = 0; ; i++) {
        await sleep(i === 0 ? 4_000 : 8_000, signal);
        const res = await graph(`/${containerId}?fields=status_code,status`);
        if (!res.ok) throw await metaError(res, 'Checking the Reel');
        const s = (await res.json()) as { status_code: string; status?: string };
        if (!processingShown && (ctx.row().bytes_sent >= ctx.row().total_bytes * 0.98 || s.status_code === 'FINISHED')) {
          processingShown = true;
          ctx.save({ bytes_sent: ctx.row().total_bytes, status: 'processing' });
          ctx.setStep('upload', 'done', 'Downloaded by Instagram');
          ctx.setStep('processing', 'running', 'Instagram is processing the video');
        }
        if (s.status_code === 'FINISHED') break;
        if (s.status_code === 'ERROR' || s.status_code === 'EXPIRED') {
          ctx.save({ session_url: null });
          throw new Error(`Instagram could not process the video: ${s.status || s.status_code}`);
        }
        if (i > 110) throw new Error('Instagram is taking more than 15 minutes; press Retry later to publish it.');
      }
      ctx.setStep('upload', 'done', 'Downloaded by Instagram');
      ctx.setStep('processing', 'done', req.coverPath ? 'Processed, with your cover' : 'Processed');
    } finally {
      shared?.close(); // the public link closes as soon as Instagram has the files
    }
  }

  // Scheduled for later: the Reel is ready on Instagram; wait (as 'scheduled') and only publish at the time.
  if (req.publishAt && new Date(req.publishAt).getTime() - Date.now() > 20_000) {
    ctx.save({ status: 'scheduled' });
    ctx.setStep('publish', 'pending', `Ready on Instagram; posts ${new Date(req.publishAt).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}`);
    return;
  }

  // 3. Publish (public)
  ctx.save({ status: 'finishing' });
  ctx.setStep('publish', 'running');
  const pub = await graph(`/${igUser}/media_publish`, { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ creation_id: containerId! }) });
  if (!pub.ok) throw await metaError(pub, 'Publishing the Reel');
  const mediaId = ((await pub.json()) as { id: string }).id;
  let permalink: string | null = null;
  const info = await graph(`/${mediaId}?fields=permalink`);
  if (info.ok) permalink = ((await info.json()) as { permalink?: string }).permalink ?? null;
  ctx.setStep('publish', 'done', 'Published');
  ctx.save({ youtube_id: mediaId, remote_url: permalink, status: 'done', finished_at: new Date().toISOString(), error: null });
}
