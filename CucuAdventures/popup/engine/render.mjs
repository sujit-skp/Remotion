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
const RES = +(opt('res', 1)), R3D = opt('r3d', ''), URL = `http://127.0.0.1:${port}/${rel}/index.html?res=${RES}${R3D ? '&r3d=' + R3D : ''}`;   // --r3d: 3D scene drawn at this scale, overlay at --res
const browser = await chromium.launch({ executablePath: EXE, args: ARGS, headless: true });
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: RES });
page.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') console.error('[page]', m.text().slice(0, 300)); });
page.on('pageerror', e => { console.error('[pageerror]', e.message); process.exit(1); });
await page.goto(URL); await page.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
const gpu = await page.evaluate(() => { const g = document.createElement('canvas').getContext('webgl2'); const d = g.getExtension('WEBGL_debug_renderer_info'); return d ? g.getParameter(d.UNMASKED_RENDERER_WEBGL) : '?'; });
console.log('renderer:', gpu);
const PNG = rest.includes('--png');   // stills: lossless PNG instead of JPEG (put --png last)
const shot = async () => page.screenshot(PNG && mode === 'stills' ? { type: 'png' } : { type: 'jpeg', quality: 94 });
if (mode === 'stills') {
  const out = rest[0]; fs.mkdirSync(out, { recursive: true });
  for (const ts of rest.slice(1).filter((a, i, A) => !a.startsWith('--') && !(A[i - 1] || '').startsWith('--'))) { await page.evaluate(t => window.render(t), parseFloat(ts)); fs.writeFileSync(path.join(out, `t_${(+ts).toFixed(2).padStart(6, '0')}.${PNG ? 'png' : 'jpg'}`), await shot()); }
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
} else if (mode === 'wcvideo') {
  // 2026-11-23 fast path: encode INSIDE Chrome with WebCodecs (GPU H.264), no JPEG screenshots. Each frame: window.render(t) →
  // the WebGL canvas + the 2D overlay are composited into one canvas → VideoFrame → VideoEncoder; only the small H.264 stream
  // leaves the page (pulled every BATCH frames), then ffmpeg wraps it into MP4 without re-encoding.
  //   node render.mjs <page dir> wcvideo <out.mp4> [--fps 30] [--from s] [--to s] [--res 2] [--r3d 1.3334] [--mbps 60] [--sw]   (--sw = software encoder)
  const out = rest[0], FPS = +opt('fps', 30), DUR = await page.evaluate(() => window.DUR), BATCH = 30;
  const a = Math.round(+opt('from', 0) * FPS), b = Math.round(+opt('to', DUR) * FPS), BR = +opt('mbps', 60) * 1e6, HW = rest.includes('--sw') ? 'prefer-software' : 'prefer-hardware';
  const info = await page.evaluate(async ([FPS, BR, HW]) => {
    const src = document.querySelector('#stage canvas'), ov = document.getElementById('ov'), w = ov.width, h = ov.height;   // output = overlay size; the 3D canvas may be smaller (--r3d)
    const cfg = { codec: w * h > 1920 * 1088 ? 'avc1.640033' : 'avc1.640028', width: w, height: h, bitrate: BR, bitrateMode: 'variable', framerate: FPS,
      hardwareAcceleration: HW, latencyMode: 'quality', avc: { format: 'annexb' } };
    const sup = await VideoEncoder.isConfigSupported(cfg); if (!sup.supported) return { ok: false, cfg };
    const oc = new OffscreenCanvas(w, h), ox = oc.getContext('2d', { alpha: false }); ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high';
    const S = window.__wc = { parts: [], err: null };
    S.enc = new VideoEncoder({ output: ch => { const u = new Uint8Array(ch.byteLength); ch.copyTo(u); S.parts.push(u); }, error: e => { S.err = String(e); } });
    S.enc.configure(cfg);
    S.batch = async (f0, n, a) => {   // render + encode frames f0 … f0+n-1 (absolute frame numbers; a = first frame of this file)
      for (let f = f0; f < f0 + n; f++) {
        window.render(f / FPS); ox.drawImage(src, 0, 0, w, h); ox.drawImage(ov, 0, 0);
        const vf = new VideoFrame(oc, { timestamp: Math.round((f - a) * 1e6 / FPS), duration: Math.round(1e6 / FPS) });
        S.enc.encode(vf, { keyFrame: (f - a) % (FPS * 2) === 0 }); vf.close();
        while (S.enc.encodeQueueSize > 4) await new Promise(r => S.enc.addEventListener('dequeue', r, { once: true }));
        if (S.err) throw new Error(S.err);
      }
    };
    S.pull = async () => { const bl = new Blob(S.parts); S.parts = []; if (!bl.size) return ''; const d = await new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(bl); }); return d.slice(d.indexOf(',') + 1); };
    return { ok: true, w, h, cfg: sup.config };
  }, [FPS, BR, HW]);
  if (!info.ok) { console.error('WebCodecs: config not supported', JSON.stringify(info.cfg)); process.exit(3); }
  console.log(`encoder: WebCodecs ${info.cfg.codec} ${info.w}x${info.h} ${HW} ${BR / 1e6} Mbps`);
  const raw = out.replace(/\.mp4$/, '') + '.h264'; fs.writeFileSync(raw, Buffer.alloc(0));
  const t0 = Date.now();
  for (let f = a; f < b; f += BATCH) {
    await page.evaluate(([f0, n, a]) => window.__wc.batch(f0, n, a), [f, Math.min(BATCH, b - f), a]);
    fs.appendFileSync(raw, Buffer.from(await page.evaluate(() => window.__wc.pull()), 'base64'));
    if ((f - a) % 150 === 0) console.log(`${f - a}/${b - a}  ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  await page.evaluate(() => window.__wc.enc.flush()); fs.appendFileSync(raw, Buffer.from(await page.evaluate(() => window.__wc.pull()), 'base64'));
  const RFF = path.resolve(ROOT, 'node_modules/@remotion/compositor-win32-x64-msvc/ffmpeg.exe'), FF = fs.existsSync(RFF) ? RFF : 'ffmpeg';
  await new Promise((res, rej) => spawn(FF, ['-y', '-loglevel', 'error', '-r', String(FPS), '-i', raw, '-c:v', 'copy',
    // Chrome encodes BT.709 limited range but writes no colour tags; without them players guess BT.601 (measured 2026-11-23: PSNR 33.0 → 39.7 dB vs a lossless frame once tagged)
    '-bsf:v', 'h264_metadata=colour_primaries=1:transfer_characteristics=1:matrix_coefficients=1:video_full_range_flag=0', '-movflags', '+faststart', out], { stdio: 'inherit' }).on('close', c => c ? rej(new Error('mux ' + c)) : res()));
  fs.unlinkSync(raw); console.log('done', ((Date.now() - t0) / 1000).toFixed(0) + 's');
}
await browser.close(); server.close();
