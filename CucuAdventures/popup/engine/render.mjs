// Frame renderer for paper-popup pages (headless Chrome + GPU ANGLE). Serves the repo root so pages can import /node_modules/three.
//   node render.mjs <page dir rel. to CucuAdventures/popup> stills <outDir> <t…>
//   node render.mjs <page dir> events                      → <page dir>/events.json
//   node render.mjs <page dir> video <out.mp4> [--fps 30] [--from s] [--to s] [--scale 0.6667]   (silent picture; mux after)
import { chromium } from 'playwright-core';
import { spawn } from 'child_process'; import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { serve } from './serve.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../../..');
const [pageDir, mode, ...rest] = process.argv.slice(2);
const opt = (k, d) => { const i = rest.indexOf('--' + k); return i >= 0 ? rest[i + 1] : d; };
const EXE = process.env.CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ARGS = ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader=false', '--font-render-hinting=none', '--force-color-profile=srgb'];
const { server, port } = await serve(ROOT);
const rel = path.relative(ROOT, path.resolve(HERE, '..', pageDir)).split(path.sep).join('/');
const RES = +(opt('res', 1)), URL = `http://127.0.0.1:${port}/${rel}/index.html?res=${RES}`;
const browser = await chromium.launch({ executablePath: EXE, args: ARGS, headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: RES });
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.error('[page]', m.text().slice(0, 300)); });
page.on('pageerror', e => { console.error('[pageerror]', e.message); process.exit(1); });
await page.goto(URL); await page.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
const gpu = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const d = g.getExtension('WEBGL_debug_renderer_info'); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : '?'; });
console.log('renderer:', gpu);
const shot = async () => page.screenshot({ type: 'jpeg', quality: 94 });
if (mode === 'stills') {
  const out = rest[0]; fs.mkdirSync(out, { recursive: true });
  for (const ts of rest.slice(1).filter((a, i, A) => !a.startsWith('--') && !(A[i - 1] || '').startsWith('--'))) { await page.evaluate(t => window.render(t), parseFloat(ts)); fs.writeFileSync(path.join(out, `t_${(+ts).toFixed(2).padStart(6, '0')}.jpg`), await shot()); }
} else if (mode === 'qa') {
  const DUR = await page.evaluate(() => window.DUR), a = +(rest[0] ?? 0), b = +(rest[1] ?? DUR), out = [];
  out.push(...await page.evaluate(() => window.PROPQA ? window.PROPQA() : []));   // static: cut-off prop art, same-depth cards
  for (let t = a; t < b; t += 20) out.push(...await page.evaluate(([x, y]) => window.QA(x, y, .2), [t, Math.min(b, t + 19.99)]));
  console.log(out.length ? out.join(String.fromCharCode(10)) : 'QA: no problems found'); console.log('QA issues:', out.length);
} else if (mode === 'events') {
  const ev = await page.evaluate(() => ({ dur: window.DUR, ev: window.EV }));
  fs.writeFileSync(path.resolve(HERE, '..', pageDir, 'events.json'), JSON.stringify(ev)); console.log('events', ev.ev.length, 'dur', ev.dur);
} else if (mode === 'video') {
  const out = rest[0], FPS = +opt('fps', 30), DUR = await page.evaluate(() => window.DUR);
  const a = Math.round(+opt('from', 0) * FPS), b = Math.round(+opt('to', DUR) * FPS), sc = +opt('scale', 1);
  const vf = sc !== 1 ? ['-vf', `scale=${Math.round(1920 * sc / 2) * 2}:${Math.round(1080 * sc / 2) * 2}:flags=lanczos`] : [];
  // GPU encode (NVENC) through Remotion's bundled ffmpeg (the system ffmpeg's NVENC needs NVIDIA driver 610+); --cpu = x264
  const RFF = path.resolve(ROOT, 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'), useGpu = !rest.includes('--cpu') && fs.existsSync(RFF);
  const enc = useGpu ? ['-c:v', 'h264_nvenc', '-preset', 'p5', '-rc', 'vbr', '-cq', '18', '-b:v', '0', '-pix_fmt', 'yuv420p'] : ['-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p'];
  console.log('encoder:', useGpu ? 'h264_nvenc (GPU)' : 'libx264 (CPU)');
  const ff = spawn(useGpu ? RFF : 'ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', ...vf, ...enc, out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = a; f < b; f++) {
    await page.evaluate(t => window.render(t), f / FPS);
    const buf = await shot(); if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if ((f - a) % 150 === 0) console.log(`${f - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); console.log('done', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await browser.close(); server.close();
