import { chromium } from 'playwright-core'; import { serve } from './serve.mjs';
const { server, port } = await serve('C:/Users/Sujit Prasad/Documents/Remotion');
const b = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } }); p.on('pageerror', e => { console.log('ERR', e.message); process.exit(1); });
await p.goto(`http://127.0.0.1:${port}/CucuAdventures/popup/lion/index.html`); await p.waitForFunction(() => window.READY === true, null, { timeout: 300000 });
console.log(await p.evaluate(() => { window.render(182.5); return JSON.stringify(window.DBG.chars()); }));
await b.close(); server.close();
