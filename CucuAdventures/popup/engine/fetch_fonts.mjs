// Downloads Fredoka + Lilita One (Google Fonts, SIL OFL 1.1), Latin subsets only → fonts/*.woff2 + fonts/fonts.css
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fonts'); fs.mkdirSync(dir, { recursive: true });
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';
let css = await (await fetch('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Lilita+One&display=block', { headers: { 'User-Agent': UA } })).text();
// keep the latin blocks only
css = css.split('/* ').filter(b => b.startsWith('latin */')).map(b => '/* ' + b).join('');
let n = 0;
for (const u of [...new Set(css.match(/https:\/\/[^)]+/g))]) { const f = `f${n++}.woff2`; fs.writeFileSync(path.join(dir, f), Buffer.from(await (await fetch(u)).arrayBuffer())); css = css.split(u).join(f); }
fs.writeFileSync(path.join(dir, 'fonts.css'), css); console.log('fonts', n);
