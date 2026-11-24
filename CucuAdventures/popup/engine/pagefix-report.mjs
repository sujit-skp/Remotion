// Prints how keepOnPage reframed each shot of a pop-up film (window.PAGEFIX) and the page-load time.
//   node engine/pagefix-report.mjs <film dir>
import { chromium } from 'playwright-core'; import { serve } from './serve.mjs'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), film = process.argv[2] || 'milo';
const { server, port } = await serve(ROOT);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
const t0 = Date.now();
await p.goto(`http://127.0.0.1:${port}/CucuAdventures/popup/${film}/index.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
console.log('load', ((Date.now() - t0) / 1000).toFixed(1) + 's');
console.log(await p.evaluate(() => JSON.stringify({ fix: window.PAGEFIX, glides: window.GLIDES, auto: window.AUTOFIXED, roomok: window.ROOMOK })));
await b.close(); server.close();
