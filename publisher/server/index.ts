// Publisher server: `npm run publisher` from the Remotion folder -> http://localhost:4000
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import type { ImportRequest, PickedFile, ScanEvent, Settings } from '../shared/types.ts';
import { library } from './library/service.ts';
import { poster, probe } from './library/probe.ts';
import { pathOf, pickFiles, pickFolder, picked, reveal, sendFile, tokenOf, type PickKind } from './files.ts';
import { addThumbnail, importVideo } from './importer.ts';
import { loadSettings, saveSettings } from './settings.ts';
import { WEB_DIR } from './paths.ts';

const PORT = Number(process.env.PORT || 4000);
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
  const onEvent = (e: ScanEvent) => res.write(`data: ${JSON.stringify(e)}\n\n`);
  const ping = setInterval(() => res.write(': ping\n\n'), 25_000);
  library.on('event', onEvent);
  req.raw.on('close', () => {
    clearInterval(ping);
    library.off('event', onEvent);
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

app.post<{ Body: { token: string } }>('/api/reveal', async (req) => {
  reveal(pathOf(req.body.token, library.roots()));
  return { ok: true };
});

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
