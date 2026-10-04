// The YouTube upload engine.
// One upload runs at a time from a queue stored in SQLite. Files go up with YouTube's resumable protocol in
// 8 MB chunks; after a network error or a restart the upload asks YouTube how much arrived and continues
// from there. Every video is uploaded private (optionally with publishAt, so YouTube publishes it later).
// After the file: thumbnail, captions, playlist, then YouTube's processing status is followed until it is done.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { EventEmitter } from 'node:events';
import type { TikTokUploadRequest, FacebookUploadRequest, InstagramUploadRequest, QuotaInfo, StepName, UploadJob, UploadRequest, UploadStatus, UploadStep } from '../../shared/types.ts';
import * as instagram from '../auth/instagram.ts';
import { runInstagram } from './instagram.ts';
import * as facebook from '../auth/facebook.ts';
import { runFacebook } from './facebook.ts';
import * as tiktok from '../auth/tiktok.ts';
import { runTikTok } from './tiktok.ts';
import { descriptionChecks, tagChecks, titleChecks } from '../../shared/youtube.ts';
import { instagramCaptionChecks } from '../../shared/instagram.ts';
import { db } from '../db.ts';
import * as youtube from '../auth/youtube.ts';

// Overridable only so the engine can be tested against a local fake YouTube.
const UPLOAD_API = process.env.PUBLISHER_TEST_YT_UPLOAD_API || 'https://www.googleapis.com/upload/youtube/v3';
const API = process.env.PUBLISHER_TEST_YT_API || 'https://www.googleapis.com/youtube/v3';
const CHUNK = 8 * 1024 * 1024; // must be a multiple of 256 KB
const MAX_RETRIES = 8;
/** Instagram Reels scheduled for later are uploaded and processed this long before their time. */
export const PREPARE_AHEAD = 60 * 60_000;

/** YouTube API quota costs (units) of the calls an upload makes. */
const COST = { insert: 1600, thumbnail: 50, captions: 400, list: 1, playlistInsert: 50, playlistItem: 50 };
export const DAILY_LIMIT = 10_000;

const httpError = (status: number, message: string) => Object.assign(new Error(message), { statusCode: status });
const sleep = (ms: number, signal?: AbortSignal) =>
  new Promise<void>((ok, fail) => {
    const t = setTimeout(ok, ms);
    signal?.addEventListener('abort', () => (clearTimeout(t), fail(new DOMException('Aborted', 'AbortError'))), { once: true });
  });

// ---------- quota (estimated locally; YouTube's day resets at midnight Pacific time) ----------
const pacificDay = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles' }).format(new Date());
const spend = (units: number) =>
  db.prepare('INSERT INTO quota (day, units) VALUES (?, ?) ON CONFLICT(day) DO UPDATE SET units = units + excluded.units').run(pacificDay(), units);
export const quotaInfo = (): QuotaInfo => {
  const day = pacificDay();
  const row = db.prepare('SELECT units FROM quota WHERE day = ?').get(day) as { units: number } | undefined;
  return { used: row?.units ?? 0, limit: DAILY_LIMIT, day, perUpload: COST.insert + COST.thumbnail + COST.captions + COST.playlistItem };
};

// ---------- storage ----------
/** What is stored per job: the request plus the resolved file paths. */
type YouTubeStored = UploadRequest & { platform?: 'youtube'; videoPath: string; thumbnailPath: string | null; captionsPath: string | null };
type InstagramStored = InstagramUploadRequest & { videoPath: string; coverPath: string | null };
type FacebookStored = FacebookUploadRequest & { videoPath: string; thumbnailPath: string | null };
type TikTokStored = TikTokUploadRequest & { videoPath: string; publishAt?: null };
type Stored = YouTubeStored | InstagramStored | FacebookStored | TikTokStored;
const isTt = (s: Stored): s is TikTokStored => s.platform === 'tiktok';
const isIg = (s: Stored): s is InstagramStored => s.platform === 'instagram';
const isFb = (s: Stored): s is FacebookStored => s.platform === 'facebook';

// remote_url: the published post's link (Instagram permalink). Added after the first release, so it is optional.
try {
  db.exec('ALTER TABLE uploads ADD COLUMN remote_url TEXT');
} catch {}

export interface Row {
  id: string;
  account_id: string;
  video_path: string;
  story_name: string;
  request: string;
  status: UploadStatus;
  bytes_sent: number;
  total_bytes: number;
  session_url: string | null;
  youtube_id: string | null;
  steps: string;
  error: string | null;
  created_at: string;
  updated_at: string;
  finished_at: string | null;
  remote_url: string | null;
}

const getRow = (id: string) => {
  const r = db.prepare('SELECT * FROM uploads WHERE id = ?').get(id) as unknown as Row | undefined;
  if (!r) throw httpError(404, 'Upload not found');
  return r;
};

const speeds = new Map<string, number>();

function toJob(r: Row): UploadJob {
  const req = JSON.parse(r.request) as Stored;
  let channelTitle = 'Disconnected channel';
  let channelAvatar = '';
  try {
    const a = isIg(req) ? instagram.getAccount(r.account_id) : isFb(req) ? facebook.getAccount(r.account_id) : isTt(req) ? tiktok.getAccount(r.account_id) : youtube.getAccount(r.account_id);
    channelTitle = isIg(req) ? a.handle : a.title;
    channelAvatar = a.avatar;
  } catch {}
  const title = isIg(req) ? req.caption.split(/\r?\n/)[0].slice(0, 90) || 'Instagram Reel' : isTt(req) ? req.caption.split(/\r?\n/)[0].slice(0, 90) || 'TikTok video' : isFb(req) ? req.title || req.description.split(/\r?\n/)[0].slice(0, 90) || 'Facebook video' : req.title;
  return {
    id: r.id,
    platform: isIg(req) ? 'instagram' : isFb(req) ? 'facebook' : isTt(req) ? 'tiktok' : 'youtube',
    link: isIg(req) || isFb(req) || isTt(req) ? r.remote_url : r.youtube_id ? `https://studio.youtube.com/video/${r.youtube_id}/edit` : null,
    accountId: r.account_id,
    channelTitle,
    channelAvatar,
    videoPath: r.video_path,
    videoName: path.basename(r.video_path),
    storyName: r.story_name,
    title,
    publishAt: req.publishAt ?? null,
    status: r.status,
    bytesSent: r.bytes_sent,
    totalBytes: r.total_bytes,
    speed: r.status === 'uploading' ? speeds.get(r.id) ?? 0 : 0,
    youtubeId: r.youtube_id,
    steps: JSON.parse(r.steps) as UploadStep[],
    error: r.error,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
    finishedAt: r.finished_at,
  };
}

/** YouTube's error JSON -> a sentence a person can act on. */
async function apiError(res: Response, what: string): Promise<Error> {
  const body = (await res.json().catch(() => ({}))) as { error?: { message?: string; errors?: { reason?: string }[] } };
  const reason = body.error?.errors?.[0]?.reason || '';
  const nice: Record<string, string> = {
    quotaExceeded: 'The daily YouTube API quota is used up. Try again after midnight Pacific time.',
    uploadLimitExceeded: 'This channel reached YouTube’s daily upload limit. Try again tomorrow.',
    forbidden: 'YouTube refused this action for the channel.',
    invalidTitle: 'YouTube rejected the title.',
    invalidDescription: 'YouTube rejected the description.',
    invalidTags: 'YouTube rejected the tags.',
    invalidPublishAt: 'The schedule time is invalid; it must be in the future.',
    defaultLanguageNotSet: 'Set the video language.',
  };
  const err = httpError(res.status, nice[reason] || `${what}: ${body.error?.message || res.statusText} (${res.status}${reason ? `, ${reason}` : ''})`);
  return Object.assign(err, { reason });
}

const retryable = (status: number) => status === 429 || status >= 500;

class UploadEngine extends EventEmitter {
  private running: string | null = null;
  private controllers = new Map<string, AbortController>();

  private save(id: string, patch: Partial<Omit<Row, 'id'>>) {
    const keys = Object.keys(patch);
    const sets = [...keys.map((k) => `${k} = ?`), 'updated_at = ?'].join(', ');
    db.prepare(`UPDATE uploads SET ${sets} WHERE id = ?`).run(...keys.map((k) => (patch as Record<string, string | number | null>)[k]), new Date().toISOString(), id);
    this.emit('job', toJob(getRow(id)));
  }

  private setStep(id: string, name: StepName, state: UploadStep['state'], detail?: string) {
    const steps = (JSON.parse(getRow(id).steps) as UploadStep[]).map((s) => (s.name === name ? { name, state, ...(detail ? { detail } : {}) } : s));
    this.save(id, { steps: JSON.stringify(steps) });
  }

  list(): UploadJob[] {
    return (db.prepare('SELECT * FROM uploads ORDER BY created_at DESC LIMIT 300').all() as unknown as Row[]).map(toJob);
  }

  create(req: UploadRequest, resolved: { videoPath: string; storyName: string; thumbnailPath: string | null; captionsPath: string | null }): UploadJob {
    const account = youtube.getAccount(req.accountId);
    if (account.status !== 'ok') throw httpError(400, `${account.title} needs to sign in again on the Connections page`);
    const problems = [...titleChecks(req.title), ...descriptionChecks(req.description), ...tagChecks(req.tags)].filter((c) => c.level === 'error');
    if (problems.length) throw httpError(400, problems[0].text);
    if (req.publishAt && new Date(req.publishAt).getTime() < Date.now() + 15 * 60_000) throw httpError(400, 'Schedule the video at least 15 minutes from now');
    const size = fs.statSync(resolved.videoPath).size;
    const steps: UploadStep[] = [
      { name: 'upload', state: 'pending' },
      { name: 'thumbnail', state: resolved.thumbnailPath ? 'pending' : 'skipped' },
      { name: 'captions', state: resolved.captionsPath ? 'pending' : 'skipped' },
      { name: 'playlist', state: req.playlist.trim() ? 'pending' : 'skipped' },
      { name: 'processing', state: 'pending' },
    ];
    const stored: Stored = { ...req, videoPath: resolved.videoPath, thumbnailPath: resolved.thumbnailPath, captionsPath: resolved.captionsPath };
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    db.prepare(`INSERT INTO uploads (id, account_id, video_path, story_name, request, status, total_bytes, steps, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'queued', ?, ?, ?, ?)`).run(
      id,
      req.accountId,
      resolved.videoPath,
      resolved.storyName,
      JSON.stringify(stored),
      size,
      JSON.stringify(steps),
      now,
      now,
    );
    const job = toJob(getRow(id));
    this.emit('job', job);
    void this.kick();
    return job;
  }

/** Queues an Instagram Reel: now, or as 'scheduled' until publishAt. */
  createInstagram(req: InstagramUploadRequest, resolved: { videoPath: string; storyName: string; duration: number; coverPath: string | null }): UploadJob {
    const account = instagram.getAccount(req.accountId);
    if (account.status !== 'ok') throw httpError(400, `${account.handle} needs to sign in again on the Connections page`);
    const problems = instagramCaptionChecks(req.caption).filter((c) => c.level === 'error');
    if (problems.length) throw httpError(400, problems[0].text);
    if (resolved.duration < 3 || resolved.duration > 15 * 60) throw httpError(400, 'Instagram Reels must be between 3 seconds and 15 minutes long');
    const later = !!req.publishAt && new Date(req.publishAt).getTime() > Date.now() + 60_000;
    const steps: UploadStep[] = [
      { name: 'upload', state: 'pending' },
      { name: 'processing', state: 'pending' },
      { name: 'publish', state: 'pending' },
    ];
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stored: InstagramStored = { ...req, publishAt: later ? req.publishAt : null, videoPath: resolved.videoPath, coverPath: resolved.coverPath };
    db.prepare(`INSERT INTO uploads (id, account_id, video_path, story_name, request, status, total_bytes, steps, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).run(
      id,
      req.accountId,
      resolved.videoPath,
      resolved.storyName,
      JSON.stringify(stored),
      later ? 'scheduled' : 'queued',
      fs.statSync(resolved.videoPath).size,
      JSON.stringify(steps),
      now,
      now,
    );
    const job = toJob(getRow(id));
    this.emit('job', job);
    void this.kick();
    return job;
  }

/** Queues a TikTok video: sent to the TikTok inbox (draft) or posted directly. */
  createTikTok(req: TikTokUploadRequest, resolved: { videoPath: string; storyName: string; duration: number }): UploadJob {
    const acc = tiktok.getAccount(req.accountId);
    if (acc.status !== 'ok') throw httpError(400, acc.title + ' needs to be connected again on the Connections page');
    if (resolved.duration < 3 || resolved.duration > 600) throw httpError(400, 'TikTok videos must be between 3 seconds and 10 minutes long');
    if ([...req.caption].length > 2200) throw httpError(400, 'TikTok captions can be up to 2,200 characters');
    const steps: UploadStep[] = [
      { name: 'upload', state: 'pending' },
      { name: 'processing', state: 'pending' },
      { name: 'publish', state: 'pending' },
    ];
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stored: TikTokStored = { ...req, videoPath: resolved.videoPath };
    db.prepare("INSERT INTO uploads (id, account_id, video_path, story_name, request, status, total_bytes, steps, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'queued', ?, ?, ?, ?)").run(
      id, req.accountId, resolved.videoPath, resolved.storyName, JSON.stringify(stored), fs.statSync(resolved.videoPath).size, JSON.stringify(steps), now, now,
    );
    const job = toJob(getRow(id));
    this.emit('job', job);
    void this.kick();
    return job;
  }

/** Queues a Facebook Page video or Reel. Scheduling is done by Facebook itself, so it uploads right away. */
  createFacebook(req: FacebookUploadRequest, resolved: { videoPath: string; storyName: string; duration: number; portrait: boolean; thumbnailPath: string | null }): UploadJob {
    const page = facebook.getAccount(req.accountId);
    if (page.status !== 'ok') throw httpError(400, page.title + ' needs to be connected again on the Connections page');
    if (req.kind === 'reel' && (resolved.duration < 3 || resolved.duration > 90 || !resolved.portrait)) throw httpError(400, 'Facebook Reels must be vertical and 3–90 seconds long; post it as a video instead');
    if (req.kind === 'video' && !req.title.trim()) throw httpError(400, 'Give the video a title');
    if (req.mode === 'schedule') {
      const at = req.publishAt ? new Date(req.publishAt).getTime() : 0;
      if (at < Date.now() + 10 * 60_000 || at > Date.now() + 29 * 86400_000) throw httpError(400, 'Facebook schedules between 10 minutes and 29 days ahead');
    }
    const steps: UploadStep[] = [
      { name: 'upload', state: 'pending' },
      { name: 'processing', state: 'pending' },
      { name: 'thumbnail', state: resolved.thumbnailPath ? 'pending' : 'skipped' },
      { name: 'publish', state: 'pending' },
    ];
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stored: FacebookStored = { ...req, publishAt: req.mode === 'schedule' ? req.publishAt : null, videoPath: resolved.videoPath, thumbnailPath: resolved.thumbnailPath };
    db.prepare("INSERT INTO uploads (id, account_id, video_path, story_name, request, status, total_bytes, steps, created_at, updated_at) VALUES (?, ?, ?, ?, ?, 'queued', ?, ?, ?, ?)").run(
      id, req.accountId, resolved.videoPath, resolved.storyName, JSON.stringify(stored), fs.statSync(resolved.videoPath).size, JSON.stringify(steps), now, now,
    );
    const job = toJob(getRow(id));
    this.emit('job', job);
    void this.kick();
    return job;
  }

/** Records a Reel the person scheduled themselves on instagram.com (Publisher doesn't post it). */
  recordInstagramScheduled(req: { accountId: string; caption: string; publishAt: string; sharedToFacebook?: boolean }, resolved: { videoPath: string; storyName: string }): UploadJob {
    instagram.getAccount(req.accountId);
    const when = new Date(req.publishAt);
    if (Number.isNaN(when.getTime())) throw httpError(400, 'Choose the date and time you scheduled');
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    const stored: InstagramStored = {
      platform: 'instagram', accountId: req.accountId, videoId: '', storyId: '', caption: req.caption, shareToFeed: true,
      coverToken: null, thumbOffsetMs: null, publishAt: when.toISOString(), videoPath: resolved.videoPath, coverPath: null,
    };
    const steps: UploadStep[] = [{ name: 'publish', state: 'done', detail: `Scheduled on Instagram by you for ${when.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })}${req.sharedToFacebook ? ' (also shared to the Facebook Page)' : ''}` }];
    db.prepare("INSERT INTO uploads (id, account_id, video_path, story_name, request, status, total_bytes, bytes_sent, steps, created_at, updated_at, finished_at) VALUES (?, ?, ?, ?, ?, 'done', ?, ?, ?, ?, ?, ?)").run(
      id, req.accountId, resolved.videoPath, resolved.storyName, JSON.stringify(stored), fs.statSync(resolved.videoPath).size, fs.statSync(resolved.videoPath).size, JSON.stringify(steps), now, now, now,
    );
    const job = toJob(getRow(id));
    this.emit('job', job);
    return job;
  }

  cancel(id: string) {
    const r = getRow(id);
    if (r.status === 'queued' || r.status === 'scheduled') this.save(id, { status: 'cancelled', finished_at: new Date().toISOString() });
    else if (this.controllers.has(id)) this.controllers.get(id)!.abort();
    else throw httpError(400, 'This upload is not running');
  }

  retry(id: string) {
    const r = getRow(id);
    if (!['failed', 'cancelled'].includes(r.status)) throw httpError(400, 'Only failed or cancelled uploads can be retried');
    const steps = (JSON.parse(r.steps) as UploadStep[]).map((s) => (s.state === 'failed' || s.state === 'running' ? { name: s.name, state: 'pending' as const } : s));
    this.save(id, { status: 'queued', error: null, finished_at: null, steps: JSON.stringify(steps) });
    void this.kick();
  }

  remove(id: string) {
    const r = getRow(id);
    if (['uploading', 'finishing'].includes(r.status)) throw httpError(400, 'Cancel the upload first');
    db.prepare('DELETE FROM uploads WHERE id = ?').run(id);
    this.emit('removed', id);
  }

  /** After a restart: interrupted uploads go back in the queue and continue where YouTube says they stopped. */
  start() {
    db.prepare("UPDATE uploads SET status = 'queued' WHERE status IN ('uploading', 'finishing')").run();
    // TikTok jobs waiting on TikTok's processing: queued again, they resume by checking the status (no new upload).
    db.prepare("UPDATE uploads SET status = 'queued' WHERE status = 'processing' AND json_extract(request, '$.platform') = 'tiktok'").run();
    void this.kick();
    setInterval(() => (void this.pollProcessing(), void this.kick()), 30_000).unref();
    void this.pollProcessing();
  }

  private async kick() {
    if (this.running) return;
    // Instagram posts scheduled for later wait as 'scheduled' and start when their time comes.
    // Instagram schedules: about an hour before, the Reel is uploaded and processed ("prepared"), then the job
    // waits as 'scheduled' again with its finished container; at the time it is only published (a second).
    for (const s of db.prepare("SELECT id, request, session_url FROM uploads WHERE status = 'scheduled'").all() as { id: string; request: string; session_url: string | null }[]) {
      const at = (JSON.parse(s.request) as Stored).publishAt;
      const untilPost = at ? new Date(at).getTime() - Date.now() : 0;
      // More than an hour late (Publisher wasn't running): never post unexpectedly; let the person decide.
      if (untilPost < -3600_000) this.save(s.id, { status: 'failed', error: `Missed its time (${new Date(at!).toLocaleString()}) because Publisher wasn't running. Press Retry to post it now.`, finished_at: new Date().toISOString() });
      else if (!at || untilPost <= 0) this.save(s.id, { status: 'queued' }); // time to publish
      else if (!s.session_url && untilPost <= PREPARE_AHEAD) this.save(s.id, { status: 'queued' }); // time to prepare
    }
    const next = db.prepare("SELECT id FROM uploads WHERE status = 'queued' ORDER BY created_at LIMIT 1").get() as { id: string } | undefined;
    if (!next) return;
    this.running = next.id;
    const ctrl = new AbortController();
    this.controllers.set(next.id, ctrl);
    try {
      await this.run(next.id, ctrl.signal);
    } catch (e) {
      const err = e as Error & { name?: string };
      if (err.name === 'AbortError' || ctrl.signal.aborted) {
        this.markRunningStepsFailed(next.id, 'Cancelled');
        this.save(next.id, { status: 'cancelled', finished_at: new Date().toISOString() });
      } else {
        this.markRunningStepsFailed(next.id, err.message);
        this.save(next.id, { status: 'failed', error: err.message, finished_at: new Date().toISOString() });
      }
    } finally {
      this.controllers.delete(next.id);
      speeds.delete(next.id);
      this.running = null;
      setImmediate(() => void this.kick());
    }
  }

  private markRunningStepsFailed(id: string, detail: string) {
    const steps = (JSON.parse(getRow(id).steps) as UploadStep[]).map((s) => (s.state === 'running' ? { ...s, state: 'failed' as const, detail } : s));
    this.save(id, { steps: JSON.stringify(steps) });
  }

  private async run(id: string, signal: AbortSignal) {
    let r = getRow(id);
    const stored = JSON.parse(r.request) as Stored;
    if (isTt(stored)) {
      return runTikTok(stored, signal, {
        save: (patch) => this.save(id, patch),
        setStep: (name, state, detail) => this.setStep(id, name, state, detail),
        row: () => getRow(id),
        setSpeed: (bps) => speeds.set(id, bps),
      });
    }
    if (isFb(stored)) {
      return runFacebook(stored, signal, {
        save: (patch) => this.save(id, patch),
        setStep: (name, state, detail) => this.setStep(id, name, state, detail),
        row: () => getRow(id),
        setSpeed: (bps) => speeds.set(id, bps),
      });
    }
    if (isIg(stored)) {
      return runInstagram(stored, signal, {
        save: (patch) => this.save(id, patch),
        setStep: (name, state, detail) => this.setStep(id, name, state, detail),
        row: () => getRow(id),
        setSpeed: (bps) => speeds.set(id, bps),
      });
    }
    const req = stored;
    if (!r.youtube_id) {
      this.save(id, { status: 'uploading' });
      this.setStep(id, 'upload', 'running');
      const videoId = await this.uploadFile(id, req, signal);
      this.save(id, { youtube_id: videoId, bytes_sent: r.total_bytes });
      this.setStep(id, 'upload', 'done', videoId);
      r = getRow(id);
    }
    this.save(id, { status: 'finishing' });
    const videoId = r.youtube_id!;
    const pending = (name: StepName) => (JSON.parse(getRow(id).steps) as UploadStep[]).find((s) => s.name === name)?.state === 'pending';
    // Extras are best-effort: a failed thumbnail doesn't undo the upload; it shows on the step and can be retried.
    if (pending('thumbnail')) await this.step(id, 'thumbnail', () => this.setThumbnail(req, videoId, signal));
    if (pending('captions')) await this.step(id, 'captions', () => this.addCaptions(req, videoId, signal));
    if (pending('playlist')) await this.step(id, 'playlist', () => this.addToPlaylist(req, videoId, signal));
    const failed = (JSON.parse(getRow(id).steps) as UploadStep[]).filter((s) => s.state === 'failed');
    this.setStep(id, 'processing', 'running', 'YouTube is processing the video');
    this.save(id, { status: 'processing', error: failed.length ? `Uploaded, but ${failed.map((s) => s.name).join(' and ')} failed. Retry to try again.` : null });
  }

  private async step(id: string, name: StepName, fn: () => Promise<string | void>) {
    this.setStep(id, name, 'running');
    try {
      const detail = await fn();
      this.setStep(id, name, 'done', detail || undefined);
    } catch (e) {
      if ((e as Error).name === 'AbortError') throw e;
      this.setStep(id, name, 'failed', (e as Error).message);
    }
  }

  /** fetch with the channel's token; a 401 refreshes the token once and retries. */
  private async authed(accountId: string, url: string, init: RequestInit = {}, retry401 = true): Promise<Response> {
    const token = await youtube.accessToken(accountId);
    const res = await fetch(url, { ...init, headers: { ...(init.headers as Record<string, string>), Authorization: `Bearer ${token}` } });
    if (res.status === 401 && retry401) {
      await youtube.accessToken(accountId, true);
      return this.authed(accountId, url, init, false);
    }
    return res;
  }

  // ---------- the file ----------
  private async createSession(req: YouTubeStored, size: number, signal: AbortSignal): Promise<string> {
    const body = {
      snippet: { title: req.title, description: req.description, tags: req.tags, categoryId: req.categoryId, defaultLanguage: req.language, defaultAudioLanguage: req.language },
      status: {
        privacyStatus: 'private', // always private; publishAt makes YouTube publish it later
        ...(req.publishAt ? { publishAt: new Date(req.publishAt).toISOString() } : {}),
        selfDeclaredMadeForKids: req.madeForKids,
        containsSyntheticMedia: req.syntheticMedia,
        embeddable: true,
        license: 'youtube',
      },
    };
    const ext = path.extname(req.videoPath).toLowerCase();
    const type = ext === '.mov' ? 'video/quicktime' : ext === '.webm' ? 'video/webm' : ext === '.mkv' ? 'video/x-matroska' : 'video/mp4';
    const res = await this.authed(req.accountId, `${UPLOAD_API}/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8', 'X-Upload-Content-Length': String(size), 'X-Upload-Content-Type': type },
      body: JSON.stringify(body),
      signal,
    });
    spend(COST.insert);
    if (!res.ok) throw await apiError(res, 'YouTube refused the upload');
    const url = res.headers.get('location');
    if (!url) throw new Error('YouTube did not return an upload address');
    return url;
  }

  /** Asks YouTube how much of the file it has. Returns the next byte to send, the video id if complete, or null if the session expired. */
  private async queryOffset(req: YouTubeStored, session: string, size: number, signal: AbortSignal): Promise<{ offset: number } | { videoId: string } | null> {
    const res = await this.authed(req.accountId, session, { method: 'PUT', headers: { 'Content-Range': `bytes */${size}`, 'Content-Length': '0' }, signal });
    if (res.status === 308) return { offset: rangeEnd(res) };
    if (res.ok) return { videoId: ((await res.json()) as { id: string }).id };
    if (res.status === 404 || res.status === 410) return null;
    throw await apiError(res, 'Could not check the upload');
  }

  private async uploadFile(id: string, req: YouTubeStored, signal: AbortSignal): Promise<string> {
    const size = fs.statSync(req.videoPath).size;
    let session = getRow(id).session_url;
    let offset = 0;
    if (session) {
      const state = await this.queryOffset(req, session, size, signal).catch(() => null);
      if (state && 'videoId' in state) return state.videoId;
      if (state) offset = state.offset;
      else session = null; // expired (sessions last about a week): start again
    }
    if (!session) {
      session = await this.createSession(req, size, signal);
      offset = 0;
      this.save(id, { session_url: session, bytes_sent: 0 });
    }

    const fd = fs.openSync(req.videoPath, 'r');
    try {
      let failures = 0;
      while (true) {
        const len = Math.min(CHUNK, size - offset);
        const buf = Buffer.alloc(len);
        fs.readSync(fd, buf, 0, len, offset);
        const started = Date.now();
        let res: Response;
        try {
          res = await this.authed(req.accountId, session, {
            method: 'PUT',
            headers: { 'Content-Length': String(len), 'Content-Range': `bytes ${offset}-${offset + len - 1}/${size}` },
            body: buf,
            signal,
          });
        } catch (e) {
          if ((e as Error).name === 'AbortError') throw e;
          res = new Response(null, { status: 599 }); // network error: treat as retryable
        }

        if (res.status === 308 || res.ok) {
          failures = 0;
          const secs = Math.max(0.05, (Date.now() - started) / 1000);
          const prev = speeds.get(id);
          speeds.set(id, prev ? prev * 0.6 + (len / secs) * 0.4 : len / secs);
          if (res.ok) {
            const v = (await res.json()) as { id: string };
            return v.id;
          }
          offset = rangeEnd(res);
          this.save(id, { bytes_sent: offset });
          continue;
        }

        if (retryable(res.status) && failures < MAX_RETRIES) {
          failures++;
          speeds.set(id, 0);
          this.setStep(id, 'upload', 'running', `Connection problem; retrying (${failures}/${MAX_RETRIES})`);
          await sleep(Math.min(60_000, 2 ** failures * 1000), signal);
          const state = await this.queryOffset(req, session, size, signal).catch(() => ({ offset }));
          if (state && 'videoId' in state) return state.videoId;
          if (!state) throw new Error('The upload session expired; retry to start again');
          offset = state.offset;
          this.setStep(id, 'upload', 'running');
          continue;
        }
        throw await apiError(res, 'Upload failed');
      }
    } finally {
      fs.closeSync(fd);
    }
  }

  // ---------- extras ----------
  private async setThumbnail(req: YouTubeStored, videoId: string, signal: AbortSignal) {
    const original = req.thumbnailPath!;
    // YouTube's upload API takes thumbnails up to 2 MB; bigger images (8K PNGs) are sent as a high-quality JPG.
    const file = fs.statSync(original).size > 2 * 1024 * 1024 ? await smallThumbnail(original) : original;
    const type = /\.png$/i.test(file) ? 'image/png' : 'image/jpeg';
    const res = await this.authed(req.accountId, `${UPLOAD_API}/thumbnails/set?videoId=${videoId}&uploadType=media`, { method: 'POST', headers: { 'Content-Type': type }, body: fs.readFileSync(file), signal });
    spend(COST.thumbnail);
    if (!res.ok) {
      const err = await apiError(res, 'Thumbnail');
      if (res.status === 403) throw new Error('YouTube refused the custom thumbnail. The channel must be phone-verified (youtube.com/verify).');
      if (res.status === 413 || /too large|size/i.test(err.message)) throw new Error('The thumbnail is too large for YouTube’s upload API; use the 1280×720 JPG.');
      throw err;
    }
    return file === original ? path.basename(original) : `${path.basename(original)} (sent as a ${(fs.statSync(file).size / 1e6).toFixed(1)} MB JPG)`;
  }

  private async addCaptions(req: YouTubeStored, videoId: string, signal: AbortSignal) {
    const boundary = `publisher-${crypto.randomBytes(8).toString('hex')}`;
    const meta = JSON.stringify({ snippet: { videoId, language: req.language, name: '', isDraft: false } });
    const body = Buffer.concat([
      Buffer.from(`--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/octet-stream\r\n\r\n`),
      fs.readFileSync(req.captionsPath!),
      Buffer.from(`\r\n--${boundary}--`),
    ]);
    const res = await this.authed(req.accountId, `${UPLOAD_API}/captions?uploadType=multipart&part=snippet`, { method: 'POST', headers: { 'Content-Type': `multipart/related; boundary=${boundary}` }, body, signal });
    spend(COST.captions);
    if (!res.ok) throw await apiError(res, 'Captions');
    return path.basename(req.captionsPath!);
  }

  private async addToPlaylist(req: YouTubeStored, videoId: string, signal: AbortSignal) {
    const want = req.playlist.trim();
    let playlistId: string | null = null;
    let page = '';
    for (let i = 0; i < 5 && !playlistId; i++) {
      const res = await this.authed(req.accountId, `${API}/playlists?part=snippet&mine=true&maxResults=50${page ? `&pageToken=${page}` : ''}`, { signal });
      spend(COST.list);
      if (!res.ok) throw await apiError(res, 'Playlists');
      const data = (await res.json()) as { items?: { id: string; snippet: { title: string } }[]; nextPageToken?: string };
      playlistId = data.items?.find((p) => p.snippet.title.trim().toLowerCase() === want.toLowerCase())?.id ?? null;
      if (!data.nextPageToken) break;
      page = data.nextPageToken;
    }
    let created = false;
    if (!playlistId) {
      const res = await this.authed(req.accountId, `${API}/playlists?part=snippet,status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ snippet: { title: want }, status: { privacyStatus: 'private' } }),
        signal,
      });
      spend(COST.playlistInsert);
      if (!res.ok) throw await apiError(res, 'Creating the playlist');
      playlistId = ((await res.json()) as { id: string }).id;
      created = true;
    }
    const res = await this.authed(req.accountId, `${API}/playlistItems?part=snippet`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ snippet: { playlistId, resourceId: { kind: 'youtube#video', videoId } } }),
      signal,
    });
    spend(COST.playlistItem);
    if (!res.ok) throw await apiError(res, 'Adding to the playlist');
    return created ? `${want} (new, private playlist)` : want;
  }

  // ---------- processing ----------
  private polling = false;
  private async pollProcessing() {
    if (this.polling) return;
    this.polling = true;
    try {
      // YouTube only: the other platforms follow their own processing inside their runners.
      const rows = db.prepare("SELECT * FROM uploads WHERE status = 'processing' AND coalesce(json_extract(request, '$.platform'), 'youtube') = 'youtube'").all() as unknown as Row[];
      for (const r of rows) {
        try {
          const res = await this.authed(r.account_id, `${API}/videos?part=status,processingDetails&id=${r.youtube_id}`);
          spend(COST.list);
          if (!res.ok) continue;
          const v = ((await res.json()) as { items?: { status: { uploadStatus: string; failureReason?: string; rejectionReason?: string }; processingDetails?: { processingStatus?: string } }[] }).items?.[0];
          const now = new Date().toISOString();
          if (!v) {
            this.setStep(r.id, 'processing', 'failed', 'The video is no longer on YouTube');
            this.save(r.id, { status: 'failed', error: 'The video was deleted on YouTube', finished_at: now });
          } else if (v.status.uploadStatus === 'processed' || v.processingDetails?.processingStatus === 'succeeded') {
            this.setStep(r.id, 'processing', 'done', 'Processed');
            this.save(r.id, { status: 'done', finished_at: now });
          } else if (['failed', 'rejected', 'deleted'].includes(v.status.uploadStatus) || v.processingDetails?.processingStatus === 'failed') {
            const why = v.status.rejectionReason || v.status.failureReason || v.status.uploadStatus;
            const text = why === 'duplicate' ? 'YouTube rejected it as a duplicate of a video already on the channel' : `YouTube ${v.status.uploadStatus} the video (${why})`;
            this.setStep(r.id, 'processing', 'failed', text);
            this.save(r.id, { status: 'failed', error: text, finished_at: now });
          } else if (Date.now() - new Date(r.updated_at).getTime() > 4 * 3600_000) {
            this.setStep(r.id, 'processing', 'done', 'Still processing on YouTube; check Studio');
            this.save(r.id, { status: 'done', finished_at: now });
          }
        } catch {
          // offline or signed out: try again on the next round
        }
      }
    } finally {
      this.polling = false;
    }
  }
}

/** "Range: bytes=0-12345" -> 12346 (the next byte to send). No header means nothing arrived yet. */
function rangeEnd(res: Response) {
  const m = /bytes=\d+-(\d+)/.exec(res.headers.get('range') || '');
  return m ? Number(m[1]) + 1 : 0;
}

export const uploads = new UploadEngine();

/** A copy of a large thumbnail as a JPG under 2 MB (longest side 1920 px, quality lowered until it fits). */
async function smallThumbnail(src: string): Promise<string> {
  const { execFile } = await import('node:child_process');
  const { DATA_DIR } = await import('../paths.ts');
  const dir = path.join(DATA_DIR, 'thumbs');
  fs.mkdirSync(dir, { recursive: true });
  const st = fs.statSync(src);
  const base = crypto.createHash('sha1').update(`${src}|${st.size}|${st.mtimeMs}`).digest('hex');
  for (const q of [2, 4, 6, 9]) {
    const out = path.join(dir, `${base}-q${q}.jpg`);
    if (!fs.existsSync(out)) {
      await new Promise<void>((ok, fail) =>
        execFile('ffmpeg', ['-v', 'error', '-y', '-i', src, '-vf', "scale='if(gt(iw,ih),min(1920,iw),-2)':'if(gt(iw,ih),-2,min(1920,ih))'", '-q:v', String(q), out], { windowsHide: true }, (e) => (e ? fail(e) : ok())),
      );
    }
    if (fs.statSync(out).size <= 2 * 1024 * 1024) return out;
  }
  throw new Error('Could not make the thumbnail small enough for YouTube (2 MB)');
}
