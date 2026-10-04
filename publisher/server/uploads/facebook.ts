// Facebook Page videos.
// Reels (vertical, 3–90 s): start a session, send the file directly to Meta's upload host (live progress),
// then finish as DRAFT, PUBLISHED or SCHEDULED (Facebook publishes scheduled Reels itself).
// Other videos: Facebook downloads the file from a temporary link (see tunnel.ts); published, scheduled or unpublished.
// Afterwards the chosen thumbnail is set, and processing is followed until Facebook says the video is ready.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { Readable } from 'node:stream';
import { execFile } from 'node:child_process';
import type { FacebookUploadRequest, StepName, UploadStep } from '../../shared/types.ts';
import * as facebook from '../auth/facebook.ts';
import type { Row } from './engine.ts';
import { shareFiles, type SharedFiles } from '../tunnel.ts';
import { DATA_DIR } from '../paths.ts';

const RUPLOAD = process.env.PUBLISHER_TEST_FB_RUPLOAD || 'https://rupload.facebook.com/video-upload/v25.0';
const GRAPH_VIDEO = process.env.PUBLISHER_TEST_FB_VIDEO_API || 'https://graph-video.facebook.com/v25.0';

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

/** Facebook thumbnails: JPG under 10 MB; big PNGs are converted (longest side 1920 px). */
function thumbJpeg(src: string): Promise<string> {
  if (fs.statSync(src).size < 4 * 1024 * 1024 && /\.jpe?g$/i.test(src)) return Promise.resolve(src);
  const dir = path.join(DATA_DIR, 'thumbs');
  fs.mkdirSync(dir, { recursive: true });
  const st = fs.statSync(src);
  const out = path.join(dir, `fb-${crypto.createHash('sha1').update(`${src}|${st.size}|${st.mtimeMs}`).digest('hex')}.jpg`);
  if (fs.existsSync(out)) return Promise.resolve(out);
  const vf = "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'";
  return new Promise((ok, fail) => execFile('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', vf, '-q:v', '3', out], { windowsHide: true }, (e) => (e ? fail(e) : ok(out))));
}

interface VideoStatus {
  status?: {
    video_status?: string;
    processing_phase?: { status?: string; errors?: { message?: string }[] };
    publishing_phase?: { status?: string; publish_status?: string };
    uploading_phase?: { status?: string };
  };
  permalink_url?: string;
}

export async function runFacebook(req: FacebookUploadRequest & { videoPath: string; thumbnailPath: string | null }, signal: AbortSignal, ctx: Ctx) {
  const pageId = req.accountId.replace(/^facebook:/, '');
  const token = facebook.pageToken(req.accountId);
  const call = async (url: string, init: RequestInit = {}, what = 'Facebook') => {
    const res = await fetch(url, { ...init, signal });
    if (!res.ok) {
      const err = await facebook.fbError(res, what);
      if ((err as { fbCode?: number }).fbCode === 190) facebook.markReconnect(req.accountId);
      throw err;
    }
    return res.json();
  };
  const form = (o: Record<string, string>) => ({ method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ ...o, access_token: token }) });
  const when = req.mode === 'schedule' && req.publishAt ? String(Math.floor(new Date(req.publishAt).getTime() / 1000)) : '';
  const size = fs.statSync(req.videoPath).size;

  let videoId = ctx.row().youtube_id; // set once the upload has finished, so a retry only redoes the later steps
  if (!videoId) {
    ctx.save({ status: 'uploading', bytes_sent: 0 });
    ctx.setStep('upload', 'running');
    if (req.kind === 'reel') {
      // 1a. Reel: direct upload with progress
      const start = (await call(`${facebook.GRAPH}/${pageId}/video_reels`, form({ upload_phase: 'start' }), 'Starting the Reel')) as { video_id: string; upload_url?: string };
      const started = Date.now();
      let sent = 0;
      let lastSave = 0;
      const stream = fs.createReadStream(req.videoPath, { highWaterMark: 1024 * 1024 });
      stream.on('data', (chunk) => {
        sent += chunk.length;
        if (Date.now() - lastSave > 700) {
          lastSave = Date.now();
          ctx.setSpeed(sent / Math.max(0.2, (Date.now() - started) / 1000));
          ctx.save({ bytes_sent: sent });
        }
      });
      const up = await fetch(start.upload_url || `${RUPLOAD}/${start.video_id}`, {
        method: 'POST',
        headers: { Authorization: `OAuth ${token}`, offset: '0', file_size: String(size), 'Content-Length': String(size) },
        body: Readable.toWeb(stream) as ReadableStream,
        // @ts-expect-error Node's fetch needs duplex for streamed bodies
        duplex: 'half',
        signal,
      });
      const upBody = (await up.json().catch(() => ({}))) as { success?: boolean; debug_info?: { message?: string } };
      if (!up.ok || upBody.success === false) throw new Error(`Facebook did not accept the video file: ${upBody.debug_info?.message || up.statusText} (${up.status})`);
      ctx.save({ bytes_sent: size });
      // 1b. Finish: draft, publish now, or let Facebook schedule it
      const state = req.mode === 'draft' ? 'DRAFT' : req.mode === 'schedule' ? 'SCHEDULED' : 'PUBLISHED';
      await call(`${facebook.GRAPH}/${pageId}/video_reels`, form({ upload_phase: 'finish', video_id: start.video_id, video_state: state, description: req.description, ...(when ? { scheduled_publish_time: when } : {}) }), 'Finishing the Reel');
      videoId = start.video_id;
    } else {
      // 1. Page video: Facebook downloads it from a temporary link
      let shared: SharedFiles | null = null;
      try {
        ctx.setStep('upload', 'running', 'Opening a temporary link for Facebook');
        const begun = Date.now();
        let lastSave = 0;
        shared = await shareFiles([
          {
            file: req.videoPath,
            contentType: 'video/mp4',
            onProgress: (bytes) => {
              if (Date.now() - lastSave < 700) return;
              lastSave = Date.now();
              ctx.setSpeed(bytes / Math.max(0.2, (Date.now() - begun) / 1000));
              ctx.save({ bytes_sent: bytes });
            },
          },
        ]);
        ctx.setStep('upload', 'running', 'Facebook is downloading the video');
        const params: Record<string, string> = { file_url: shared.urls[0], title: req.title, description: req.description };
        if (req.mode === 'publish') params.published = 'true';
        else {
          params.published = 'false';
          if (when) params.scheduled_publish_time = when;
        }
        const r = (await call(`${GRAPH_VIDEO}/${pageId}/videos`, form(params), 'Uploading the video')) as { id: string };
        videoId = r.id;
        // keep the link open until Facebook has downloaded the file
        for (let i = 0; i < 400; i++) {
          const s = (await call(`${facebook.GRAPH}/${videoId}?fields=status&access_token=${encodeURIComponent(token)}`)) as VideoStatus;
          const up = s.status?.uploading_phase?.status;
          if (up === 'complete' || s.status?.video_status === 'ready' || ctx.row().bytes_sent >= size * 0.99) break;
          if (s.status?.video_status === 'error' || up === 'error') throw new Error('Facebook could not download the video');
          await sleep(3000, signal);
        }
      } finally {
        shared?.close();
      }
    }
    ctx.save({ youtube_id: videoId, bytes_sent: size });
    ctx.setStep('upload', 'done', req.kind === 'reel' ? 'Uploaded' : 'Downloaded by Facebook');
  }

  // 2. Facebook processes the video
  ctx.save({ status: 'processing' });
  ctx.setStep('processing', 'running', 'Facebook is processing the video');
  let permalink: string | null = null;
  for (let i = 0; ; i++) {
    await sleep(i === 0 ? 4000 : 8000, signal);
    const s = (await call(`${facebook.GRAPH}/${videoId}?fields=status,permalink_url&access_token=${encodeURIComponent(token)}`)) as VideoStatus;
    if (s.permalink_url) permalink = s.permalink_url.startsWith('http') ? s.permalink_url : `https://www.facebook.com${s.permalink_url}`;
    const proc = s.status?.processing_phase;
    if (s.status?.video_status === 'error' || proc?.status === 'error') throw new Error(`Facebook could not process the video: ${proc?.errors?.[0]?.message || 'unknown error'}`);
    if (s.status?.video_status === 'ready' || proc?.status === 'complete') break;
    if (i > 110) break; // still processing after ~15 min: carry on; Facebook finishes it
  }
  ctx.setStep('processing', 'done', 'Processed');

  // 3. Thumbnail (best effort: the video is already on Facebook)
  if (req.thumbnailPath) {
    ctx.setStep('thumbnail', 'running');
    try {
      const file = await thumbJpeg(req.thumbnailPath);
      const fd = new FormData();
      fd.set('access_token', token);
      fd.set('is_preferred', 'true');
      fd.set('source', new Blob([fs.readFileSync(file)], { type: 'image/jpeg' }), 'thumbnail.jpg');
      await call(`${facebook.GRAPH}/${videoId}/thumbnails`, { method: 'POST', body: fd }, 'Thumbnail');
      ctx.setStep('thumbnail', 'done', path.basename(req.thumbnailPath));
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e;
      ctx.setStep('thumbnail', 'failed', (e as Error).message);
    }
  }

  const label = req.mode === 'draft' ? 'Saved as a draft' : req.mode === 'schedule' ? 'Scheduled by Facebook' : 'Published';
  ctx.setStep('publish', 'done', label);
  ctx.save({ remote_url: permalink, status: 'done', finished_at: new Date().toISOString(), error: null });
}
