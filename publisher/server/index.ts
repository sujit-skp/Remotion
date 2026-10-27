// Publisher server: `npm run publisher` from the Remotion folder -> http://localhost:4000
import './env.ts'; // loads .env first
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { isTrusted, localhostCert, trust } from './tls.ts';
import { spawn } from 'node:child_process';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import type { AuthStatus, FacebookUploadRequest, TikTokUploadRequest, ImportRequest, InstagramUploadRequest, PickedFile, ScanEvent, Settings, UploadJob, UploadRequest } from '../shared/types.ts';
import { quotaInfo, uploads } from './uploads/engine.ts';
import { prepareFolder } from './uploads/assist.ts';
import * as youtube from './auth/youtube.ts';
import * as instagram from './auth/instagram.ts';
import * as facebook from './auth/facebook.ts';
import * as tiktok from './auth/tiktok.ts';
import { library } from './library/service.ts';
import { imagePreview, poster, probe } from './library/probe.ts';
import { pathOf, pickFiles, pickFolder, picked, reveal, sendFile, tokenOf, type PickKind } from './files.ts';
import { addThumbnail, importVideo } from './importer.ts';
import { loadSettings, saveSettings } from './settings.ts';
import { WEB_DIR } from './paths.ts';

const PORT = Number(process.env.PORT || 4000);
const SECURE_PORT = Number(process.env.PUBLISHER_SECURE_PORT || 4443);
// File tokens encode full paths, so they are longer than Fastify's default 100-character limit for URL params.
const app = Fastify({ logger: false, routerOptions: { maxParamLength: 4096 } });

app.setErrorHandler((err: Error & { statusCode?: number }, _req, reply) => {
  reply.code(err.statusCode || 500).send({ error: err.message });
});

// ---- Library ----
app.get('/api/library', async () => ({ ...library.library, scanning: library.scanning }));

app.post('/api/library/rescan', async () => {
  void library.scan('rescan button');
  return { ok: true };
});

/** Server-sent events: scan progress, so the UI updates without polling. */
app.get('/api/events', (req, reply) => {
  reply.hijack();
  const res = reply.raw;
  res.writeHead(200, { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache', Connection: 'keep-alive' });
  res.write(`data: ${JSON.stringify({ type: 'hello', scanning: library.scanning })}\n\n`);
  const onEvent = (e: ScanEvent | { type: 'upload-removed'; id: string }) => res.write(`data: ${JSON.stringify(e)}\n\n`);
  const onJob = (job: UploadJob) => onEvent({ type: 'upload', job });
  const onRemoved = (id: string) => onEvent({ type: 'upload-removed', id });
  const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
  library.on('event', onEvent);
  uploads.on('job', onJob);
  uploads.on('removed', onRemoved);
  req.raw.on('close', () => {
    clearInterval(ping);
    library.off('event', onEvent);
    uploads.off('job', onJob);
    uploads.off('removed', onRemoved);
  });
});

// ---- Files: video streams, thumbnails, posters ----
app.get<{ Params: { token: string } }>('/api/file/:token', (req, reply) => sendFile(req, reply, pathOf(req.params.token, library.roots())));

app.get<{ Params: { id: string } }>('/api/poster/:id', async (req, reply) => {
  const video = library.library.stories.flatMap((s) => s.videos).find((v) => v.id === req.params.id);
  if (!video) return reply.code(404).send({ error: 'Unknown video' });
  const out = await poster(video.file.path, video.file.size, video.modified, video.probe?.duration || 0);
  if (!out) return reply.code(404).send({ error: 'No frame' });
  reply.header('Cache-Control', 'max-age=86400');
  return sendFile(req, reply, out);
});

app.get<{ Params: { token: string } }>('/api/preview/:token', async (req, reply) => {
  const out = await imagePreview(pathOf(req.params.token, library.roots()));
  if (!out) return reply.code(404).send({ error: 'No preview' });
  reply.header('Cache-Control', 'max-age=86400');
  return sendFile(req, reply, out);
});

app.post<{ Body: { token: string } }>('/api/reveal', async (req) => {
  reveal(pathOf(req.body.token, library.roots()));
  return { ok: true };
});

// ---- Accounts (YouTube sign-in) ----
// The redirect address must match the one registered in Google Cloud exactly, so it is fixed to localhost.
const ORIGIN = `http://localhost:${PORT}`;

app.get('/api/auth/status', async (): Promise<AuthStatus> => ({
  youtube: { configured: youtube.isConfigured(), redirectUri: ORIGIN + youtube.CALLBACK_PATH },
  instagram: { configured: instagram.isConfigured(), redirectUri: instagram.REDIRECT_URI },
  facebook: { configured: facebook.isConfigured(), redirectUri: facebook.REDIRECT_URI },
  tiktok: { configured: tiktok.isConfigured(), redirectUri: ORIGIN + tiktok.CALLBACK_PATH },
}));

app.get('/api/auth/tiktok/start', async (_req, reply) => reply.redirect(tiktok.startUrl(ORIGIN)));

app.get<{ Querystring: { code?: string; state?: string; error?: string; error_description?: string } }>(tiktok.CALLBACK_PATH, async (req, reply) => {
  const back = (q: Record<string, string>) => reply.redirect(ORIGIN + '/#/connections?' + new URLSearchParams(q));
  if (req.query.error) return back({ error: req.query.error === 'access_denied' ? 'TikTok sign-in was cancelled.' : 'TikTok: ' + (req.query.error_description || req.query.error) });
  try {
    return back({ connected: await tiktok.finish(req.query.code || '', req.query.state || '') });
  } catch (e) {
    return back({ error: (e as Error).message });
  }
});

app.get('/api/auth/facebook/start', async (_req, reply) => {
  const url = facebook.startUrl();
  await startSecureCallback();
  return reply.redirect(url);
});

/** Finishes a Facebook sign-in and returns the address to send the browser to. */
async function finishFacebook(q: URLSearchParams): Promise<string> {
  const back = (p: Record<string, string>) => ORIGIN + '/#/connections?' + new URLSearchParams(p);
  if (q.get('error')) return back({ error: q.get('error') === 'access_denied' ? 'Facebook sign-in was cancelled.' : 'Facebook: ' + (q.get('error_description') || q.get('error')) });
  try {
    return back({ connected: await facebook.finish(q.get('code') || '', q.get('state') || '') });
  } catch (e) {
    return back({ error: (e as Error).message });
  }
}

app.get('/api/auth/instagram/start', async (_req, reply) => {
  const url = instagram.startUrl(); // throws a clear message when the keys are missing
  await startSecureCallback();
  return reply.redirect(url);
});

/** Finishes an Instagram sign-in and returns the address to send the browser to. */
async function finishInstagram(q: URLSearchParams): Promise<string> {
  const back = (p: Record<string, string>) => `${ORIGIN}/#/connections?${new URLSearchParams(p)}`;
  if (q.get('error')) return back({ error: q.get('error') === 'access_denied' ? 'Instagram sign-in was cancelled.' : `Instagram: ${q.get('error_description') || q.get('error')}` });
  try {
    return back({ connected: await instagram.finish(q.get('code') || '', q.get('state') || '') });
  } catch (e) {
    return back({ error: (e as Error).message });
  }
}

// The https listener for the Instagram sign-in (Meta requires https redirect addresses).
let secure: Promise<void> | null = null;
function startSecureCallback(): Promise<void> {
  secure ??= (async () => {
    const { pfx, passphrase } = await localhostCert();
    if (!(await isTrusted())) await trust().catch((e) => console.warn('Certificate not trusted; the browser will warn once:', (e as Error).message));
    await new Promise<void>((ok, fail) => {
      const srv = https.createServer({ pfx, passphrase }, async (req, res) => {
        const url = new URL(req.url || '/', 'https://localhost');
        if (url.pathname === instagram.CALLBACK_PATH) return void res.writeHead(302, { Location: await finishInstagram(url.searchParams) }).end();
        if (url.pathname === facebook.CALLBACK_PATH) return void res.writeHead(302, { Location: await finishFacebook(url.searchParams) }).end();
        res.writeHead(404).end('Not found');
      });
      srv.once('error', fail);
      srv.listen(SECURE_PORT, '127.0.0.1', () => ok());
    });
    console.log(`Instagram sign-in listener on https://localhost:${SECURE_PORT}`);
  })().catch((e) => {
    secure = null;
    throw Object.assign(new Error(`Could not start the secure sign-in listener: ${(e as Error).message}`), { statusCode: 500 });
  });
  return secure;
}

app.get('/api/auth/youtube/start', async (_req, reply) => reply.redirect(youtube.startUrl(ORIGIN)));

app.get<{ Querystring: { code?: string; state?: string; error?: string } }>(youtube.CALLBACK_PATH, async (req, reply) => {
  const back = (q: Record<string, string>) => reply.redirect(`${ORIGIN}/#/connections?${new URLSearchParams(q)}`);
  if (req.query.error) return back({ error: req.query.error === 'access_denied' ? 'Sign-in was cancelled.' : `Google: ${req.query.error}` });
  try {
    const id = await youtube.finish(req.query.code || '', req.query.state || '');
    return back({ connected: id });
  } catch (e) {
    return back({ error: (e as Error).message });
  }
});

// Account ids are "<platform>:<id>", so each call goes to that platform's module.
const isInstagram = (id: string) => id.startsWith('instagram:');
const isFacebook = (id: string) => id.startsWith('facebook:');
const isTikTok = (id: string) => id.startsWith('tiktok:');
app.get('/api/accounts', async () => [...youtube.listAccounts(), ...instagram.listAccounts(), ...facebook.listAccounts(), ...tiktok.listAccounts()]);
app.post<{ Params: { id: string } }>('/api/accounts/:id/refresh', async (req) => (isInstagram(req.params.id) ? instagram.refreshAccount(req.params.id) : isFacebook(req.params.id) ? facebook.refreshAccount(req.params.id) : isTikTok(req.params.id) ? tiktok.refreshAccount(req.params.id) : youtube.refreshAccount(req.params.id)));
app.delete<{ Params: { id: string } }>('/api/accounts/:id', async (req) => {
  if (isInstagram(req.params.id)) instagram.disconnect(req.params.id);
  else if (isFacebook(req.params.id)) facebook.disconnect(req.params.id);
  else if (isTikTok(req.params.id)) await tiktok.disconnect(req.params.id);
  else await youtube.disconnect(req.params.id);
  return { ok: true };
});

// ---- Uploads ----
app.get('/api/uploads', async () => uploads.list());
app.get('/api/quota', async () => quotaInfo());

app.post<{ Body: UploadRequest }>('/api/uploads', async (req) => {
  const body = req.body;
  const story = library.library.stories.find((s) => s.id === body.storyId);
  const video = story?.videos.find((v) => v.id === body.videoId);
  if (!story || !video) throw Object.assign(new Error('That video is no longer in the library; rescan and try again'), { statusCode: 404 });
  const roots = library.roots();
  return uploads.create(body, {
    videoPath: pathOf(body.videoId, roots),
    storyName: story.packageTitle || story.name,
    thumbnailPath: body.thumbnail ? pathOf(body.thumbnail, roots) : null,
    captionsPath: body.captions ? pathOf(body.captions, roots) : null,
  });
});

app.post<{ Body: InstagramUploadRequest }>('/api/uploads/instagram', async (req) => {
  const body = req.body;
  const story = library.library.stories.find((s) => s.id === body.storyId);
  const video = story?.videos.find((v) => v.id === body.videoId);
  if (!story || !video) throw Object.assign(new Error('That video is no longer in the library; rescan and try again'), { statusCode: 404 });
  const roots = library.roots();
  return uploads.createInstagram({ ...body, platform: 'instagram' }, { videoPath: pathOf(body.videoId, roots), storyName: story.packageTitle || story.name, duration: video.probe?.duration ?? 0, coverPath: body.coverToken ? pathOf(body.coverToken, roots) : null });
});

// ---- "Schedule on Instagram" (the person schedules it on instagram.com; Publisher prepares and records) ----
const findVideo = (storyId: string, videoId: string) => {
  const story = library.library.stories.find((s) => s.id === storyId);
  const video = story?.videos.find((v) => v.id === videoId);
  if (!story || !video) throw Object.assign(new Error('That video is no longer in the library; rescan and try again'), { statusCode: 404 });
  return { story, video };
};

app.post<{ Body: { storyId: string; videoId: string; coverToken: string | null } }>('/api/instagram/prepare', async (req) => {
  const { story, video } = findVideo(req.body.storyId, req.body.videoId);
  const roots = library.roots();
  const folder = await prepareFolder(video.title, pathOf(video.id, roots), req.body.coverToken ? pathOf(req.body.coverToken, roots) : null);
  reveal(folder.cover ?? folder.video);
  return { folder: folder.dir, video: path.basename(folder.video), cover: folder.cover ? path.basename(folder.cover) : null, story: story.name };
});

app.post<{ Body: { storyId: string; videoId: string; accountId: string; caption: string; publishAt: string; sharedToFacebook?: boolean } }>('/api/instagram/scheduled', async (req) => {
  const { story, video } = findVideo(req.body.storyId, req.body.videoId);
  return uploads.recordInstagramScheduled(req.body, { videoPath: pathOf(video.id, library.roots()), storyName: story.packageTitle || story.name });
});

app.get<{ Params: { id: string } }>('/api/tiktok/creator/:id', async (req) => tiktok.creatorInfo(req.params.id));

app.post<{ Body: TikTokUploadRequest }>('/api/uploads/tiktok', async (req) => {
  const { story, video } = findVideo(req.body.storyId, req.body.videoId);
  if (req.body.mode === 'direct') {
    // TikTok's posting rules, checked again on the server against the account's current options.
    const info = await tiktok.creatorInfo(req.body.accountId);
    if (!info.privacy_level_options.includes(req.body.privacy)) throw Object.assign(new Error('Choose who can watch (one of the options TikTok allows for this account)'), { statusCode: 400 });
    if (req.body.brandedContent && req.body.privacy === 'SELF_ONLY') throw Object.assign(new Error('Branded content cannot be private'), { statusCode: 400 });
    if ((video.probe?.duration ?? 0) > info.max_video_post_duration_sec) throw Object.assign(new Error(`This account can post videos up to ${Math.floor(info.max_video_post_duration_sec / 60)} min ${info.max_video_post_duration_sec % 60} s`), { statusCode: 400 });
    req.body.allowComments &&= !info.comment_disabled;
    req.body.allowDuet &&= !info.duet_disabled;
    req.body.allowStitch &&= !info.stitch_disabled;
  }
  return uploads.createTikTok({ ...req.body, platform: 'tiktok' }, { videoPath: pathOf(video.id, library.roots()), storyName: story.packageTitle || story.name, duration: video.probe?.duration ?? 0 });
});

app.post<{ Body: FacebookUploadRequest }>('/api/uploads/facebook', async (req) => {
  const body = req.body;
  const story = library.library.stories.find((s) => s.id === body.storyId);
  const video = story?.videos.find((v) => v.id === body.videoId);
  if (!story || !video) throw Object.assign(new Error('That video is no longer in the library; rescan and try again'), { statusCode: 404 });
  const roots = library.roots();
  return uploads.createFacebook({ ...body, platform: 'facebook' }, {
    videoPath: pathOf(body.videoId, roots),
    storyName: story.packageTitle || story.name,
    duration: video.probe?.duration ?? 0,
    portrait: video.orientation === 'portrait',
    thumbnailPath: body.thumbnailToken ? pathOf(body.thumbnailToken, roots) : null,
  });
});

app.post<{ Params: { id: string } }>('/api/uploads/:id/cancel', async (req) => (uploads.cancel(req.params.id), { ok: true }));
app.post<{ Params: { id: string } }>('/api/uploads/:id/retry', async (req) => (uploads.retry(req.params.id), { ok: true }));
app.delete<{ Params: { id: string } }>('/api/uploads/:id', async (req) => (uploads.remove(req.params.id), { ok: true }));

// ---- Settings ----
app.get('/api/settings', async () => loadSettings());

app.put<{ Body: Settings }>('/api/settings', async (req) => {
  const saved = saveSettings(req.body);
  library.watch();
  void library.scan('settings changed');
  return saved;
});

app.post('/api/pick-folder', async () => ({ path: await pickFolder() }));

// ---- Adding videos from anywhere on the computer ----
app.post<{ Body: { kind: PickKind; multiple?: boolean } }>('/api/pick-file', async (req): Promise<PickedFile[]> => {
  const files = await pickFiles(req.body.kind, !!req.body.multiple);
  return Promise.all(
    files.map(async (f) => {
      const st = fs.statSync(f);
      return { token: tokenOf(f), path: f, name: path.basename(f), size: st.size, probe: req.body.kind === 'video' ? await probe(f, st.size, Math.round(st.mtimeMs)) : undefined };
    }),
  );
});

/** Preview of a file chosen in the picker (only those). */
app.get<{ Params: { token: string } }>('/api/picked/:token', (req, reply) => {
  const abs = path.resolve(Buffer.from(req.params.token, 'base64url').toString());
  if (!picked.has(abs)) return reply.code(403).send({ error: 'Choose the file again' });
  return sendFile(req, reply, abs);
});

const storyDir = (id: string) => {
  const dir = pathOf(id, library.roots());
  if (!fs.existsSync(dir) || !fs.statSync(dir).isDirectory()) throw Object.assign(new Error('Story folder not found'), { statusCode: 404 });
  return dir;
};

app.post<{ Body: ImportRequest }>('/api/import', async (req) => {
  const result = await importVideo(req.body, library.sources(), storyDir);
  await library.scan('video added');
  return result;
});

app.post<{ Params: { id: string }; Body: { image: string } }>('/api/stories/:id/thumbnail', async (req) => {
  const dest = await addThumbnail(storyDir(req.params.id), req.body.image);
  await library.scan('thumbnail added');
  return { token: tokenOf(dest) };
});

// ---- UI (built by `vite build` into dist/web) ----
if (fs.existsSync(WEB_DIR)) {
  // Wildcard mode looks files up on each request, so a rebuild while the server runs is served correctly.
  await app.register(fastifyStatic, { root: WEB_DIR });
  app.setNotFoundHandler((req, reply) => (req.url.startsWith('/api/') ? reply.code(404).send({ error: 'Not found' }) : reply.sendFile('index.html')));
} else {
  app.get('/', async (_req, reply) => reply.type('text/plain').send('The UI is not built yet. Run: npm run publisher (from the Remotion folder)'));
}

const url = `http://localhost:${PORT}`;
try {
  await app.listen({ port: PORT, host: '127.0.0.1' });
} catch (e) {
  if ((e as NodeJS.ErrnoException).code !== 'EADDRINUSE') throw e;
  // Started twice: open the copy that is already running instead of failing.
  console.log(`Publisher is already running at ${url}. Opening it.`);
  if (!process.argv.includes('--no-open')) spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();
  process.exit(0);
}
console.log(`Publisher running at ${url}  (Ctrl+C to stop)`);
if (!process.argv.includes('--no-open')) spawn('cmd', ['/c', 'start', '', url], { detached: true, stdio: 'ignore' }).unref();

// Scan every time the platform starts, then keep watching for new renders and package edits.
library.watch();
void library.scan('startup');
// Interrupted uploads continue where they stopped; videos still processing keep being checked.
uploads.start();
// With Instagram keys present, get the https sign-in listener ready in the background.
if (instagram.isConfigured() || facebook.isConfigured()) startSecureCallback().catch((e) => console.warn((e as Error).message));
