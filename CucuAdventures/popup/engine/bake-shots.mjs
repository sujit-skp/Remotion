// Bakes a pop-up film's camera plan (shot keys after keepOnPage + glides, sign times, glide windows, peek spots) into
// <film>/shots-baked.json, solved at ONE resolution, so every render (720p check, 4K final) shows the same framing.
// Why: the page-fit solver measures the drawings at the render resolution; Story 18's 4K came out framed differently from the
// 720p the user approved (2026-12-02). The film must load the file (see popup/seat/main.js "BAKED CAMERA PLAN").
//   node engine/bake-shots.mjs <film dir> [--res 0.6667]
import { chromium } from 'playwright-core'; import { serve } from './serve.mjs'; import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), film = process.argv[2];
const ri = process.argv.indexOf('--res'), RES = ri > 0 ? +process.argv[ri + 1] : 0.6667;
const { server, port } = await serve(ROOT);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: RES });
p.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
await p.goto(`http://127.0.0.1:${port}/CucuAdventures/popup/${film}/index.html?res=${RES}&nobake=1`);
await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
const plan = await p.evaluate(() => window.BAKE());
const out = path.join(ROOT, 'CucuAdventures/popup', film, 'shots-baked.json');
fs.writeFileSync(out, JSON.stringify(plan));
console.log(`baked ${plan.shots.length} shots, ${plan.signs.length} signs, ${plan.glidew.length} glides, ${plan.peeks.length} peek spots at res ${RES} -> ${out}`);
await b.close(); server.close();
