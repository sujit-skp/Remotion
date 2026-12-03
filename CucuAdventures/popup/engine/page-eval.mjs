// Evaluates JS expressions in a loaded pop-up film page and prints the results (debug helper).
//   node engine/page-eval.mjs <film dir> "<expr>" ["<expr>" …]
import { chromium } from 'playwright-core'; import { serve } from './serve.mjs'; import path from 'path'; import { fileURLToPath } from 'url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..'), [film, ...exprs] = process.argv.slice(2);
const { server, port } = await serve(ROOT);
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => { console.log('[pageerror]', e.message); process.exit(1); });
await p.goto(`http://127.0.0.1:${port}/CucuAdventures/popup/${film}/index.html${process.env.RES ? "?res=" + process.env.RES : ""}`); await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
for (const e of exprs) console.log(e.slice(0, 60), '=>', await p.evaluate(async x => { try { return JSON.stringify(await eval(x)); } catch (er) { return "ERR " + er.message; } }, e));
await b.close(); server.close();
