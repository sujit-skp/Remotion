// TikTok videos (Content Posting API, FILE_UPLOAD).
// "draft": the video is sent to the creator's TikTok inbox; they finish and post it in the TikTok app.
// "direct": posted straight away with the chosen privacy (unaudited apps can only post privately, SELF_ONLY).
// The file goes up in chunks with live progress, then the publish status is followed until TikTok confirms.
import fs from 'node:fs';
import type { StepName, TikTokUploadRequest, UploadStep } from '../../shared/types.ts';
import * as tiktok from '../auth/tiktok.ts';
import type { Row } from './engine.ts';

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

/** TikTok's chunk rules: 5–64 MB chunks, the last one takes the remainder; files under 5 MB go in one chunk. */
export function chunkPlan(size: number) {
  const MB = 1024 * 1024;
  if (size < 5 * MB) return { chunkSize: size, count: 1 };
  const chunkSize = 10 * MB;
  return { chunkSize, count: Math.max(1, Math.floor(size / chunkSize)) };
}

/** TikTok error codes that need a plain explanation. */
const FRIENDLY: Record<string, string> = {
  unaudited_client_can_only_post_to_private_accounts:
    'TikTok blocked the direct post: until TikTok reviews (audits) the app, direct posts only work on accounts set to Private. Nothing was posted. Use “Send to the TikTok app” instead, or post directly after the audit.',
  spam_risk_too_many_posts: 'TikTok says this account has posted too much today. Try again tomorrow.',
  spam_risk_user_banned_from_posting: 'TikTok is not letting this account post right now.',
  privacy_level_option_mismatch: 'TikTok does not allow that “Who can watch” option for this account.',
  url_ownership_unverified: 'TikTok has not verified the address the video comes from.',
};

export async function runTikTok(req: TikTokUploadRequest & { videoPath: string }, signal: AbortSignal, ctx: Ctx) {
  const token = await tiktok.accessToken(req.accountId);
  const post = async (path: string, body: unknown, what: string) => {
    const res = await fetch(`${tiktok.API}${path}`, { method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json; charset=UTF-8' }, body: JSON.stringify(body), signal });
    const data = (await res.clone().json().catch(() => ({}))) as { data?: Record<string, unknown>; error?: { code?: string; message?: string } };
    if (!res.ok || (data.error?.code && data.error.code !== 'ok')) {
      const err = await tiktok.ttError(res, what);
      const plain = FRIENDLY[(err as { ttCode?: string }).ttCode ?? ''];
      throw plain ? new Error(plain) : err;
    }
    return data.data ?? {};
  };

  let publishId = ctx.row().session_url;
  if (!publishId) {
    const size = fs.statSync(req.videoPath).size;
    const { chunkSize, count } = chunkPlan(size);
    const source_info = { source: 'FILE_UPLOAD', video_size: size, chunk_size: chunkSize, total_chunk_count: count };
    ctx.save({ status: 'uploading', bytes_sent: 0 });
    ctx.setStep('upload', 'running');
    const init =
      req.mode === 'draft'
        ? await post('/post/publish/inbox/video/init/', { source_info }, 'Starting the upload')
        : await post(
            '/post/publish/video/init/',
            {
              post_info: {
                title: req.caption,
                privacy_level: req.privacy,
                disable_comment: !req.allowComments,
                disable_duet: !req.allowDuet,
                disable_stitch: !req.allowStitch,
                ...(req.coverMs != null ? { video_cover_timestamp_ms: Math.round(req.coverMs) } : {}),
                is_aigc: req.aiGenerated,
                brand_content_toggle: !!req.brandedContent,
                brand_organic_toggle: !!req.brandOrganic,
              },
              source_info,
            },
            'Starting the post',
          );
    publishId = String(init.publish_id);
    const uploadUrl = String(init.upload_url);
    ctx.save({ session_url: publishId });

    const fd = fs.openSync(req.videoPath, 'r');
    try {
      const started = Date.now();
      for (let i = 0; i < count; i++) {
        const start = i * chunkSize;
        const end = i === count - 1 ? size - 1 : start + chunkSize - 1;
        const buf = Buffer.alloc(end - start + 1);
        fs.readSync(fd, buf, 0, buf.length, start);
        let attempt = 0;
        for (;;) {
          const res = await fetch(uploadUrl, { method: 'PUT', headers: { 'Content-Type': 'video/mp4', 'Content-Length': String(buf.length), 'Content-Range': `bytes ${start}-${end}/${size}` }, body: buf, signal }).catch((e) => {
            if ((e as Error).name === 'AbortError') throw e;
            return null;
          });
          if (res && (res.ok || res.status === 206 || res.status === 201)) break;
          if (++attempt > 5) throw new Error(`TikTok did not accept part ${i + 1} of ${count} (${res?.status ?? 'network error'})`);
          ctx.setStep('upload', 'running', `Connection problem; retrying part ${i + 1} (${attempt}/5)`);
          await sleep(2000 * attempt, signal);
        }
        ctx.setSpeed((end + 1) / Math.max(0.2, (Date.now() - started) / 1000));
        ctx.save({ bytes_sent: end + 1 });
      }
    } finally {
      fs.closeSync(fd);
    }
    ctx.setStep('upload', 'done', `${count} part${count === 1 ? '' : 's'} uploaded`);
  }

  // TikTok processes the video, then sends it to the inbox (draft) or publishes it (direct).
  ctx.save({ status: 'processing' });
  ctx.setStep('processing', 'running', 'TikTok is processing the video (can take several minutes)');
  const createdAt = Date.parse(ctx.row().created_at) || Date.now();
  const minutes = () => (Date.now() - createdAt) / 60_000;
  for (;;) {
    await sleep(6000, signal);
    const s = (await post('/post/publish/status/fetch/', { publish_id: publishId }, 'Checking the post')) as { status?: string; fail_reason?: string; publicaly_available_post_id?: string[] };
    if (s.status === 'FAILED') throw new Error(`TikTok could not process the video: ${s.fail_reason || 'unknown reason'}`);
    if (s.status === 'SEND_TO_USER_INBOX') {
      ctx.setStep('processing', 'done', 'Processed');
      ctx.setStep('publish', 'done', 'Sent to the TikTok app: open TikTok on your phone → Inbox → tap the notification to edit and post it');
      break;
    }
    if (s.status === 'PUBLISH_COMPLETE') {
      ctx.setStep('processing', 'done', 'Processed');
      ctx.setStep('publish', 'done', req.privacy === 'SELF_ONLY' ? 'Posted (private: only you can see it)' : 'Posted');
      const postId = s.publicaly_available_post_id?.[0];
      if (postId) ctx.save({ youtube_id: postId, remote_url: `https://www.tiktok.com/video/${postId}` });
      break;
    }
    // TikTok has every byte but can be slow (sandbox apps, 4K files). A draft still reaches the inbox, so don't call it a failure.
    if (minutes() > 15 && req.mode === 'draft') {
      ctx.setStep('processing', 'done', 'TikTok is still processing');
      ctx.setStep('publish', 'done', 'Sent to TikTok: the notification appears in the TikTok app’s Inbox when TikTok finishes processing');
      break;
    }
    if (minutes() > 30) throw new Error('TikTok is taking more than 30 minutes; check your TikTok profile.');
  }
  ctx.save({ status: 'done', finished_at: new Date().toISOString(), error: null });
}
