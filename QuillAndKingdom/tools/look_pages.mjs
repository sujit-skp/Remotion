// Look sheet pages of one story, fast: one bundle without public/, one browser, 3 pages at once (GPU).
// node tools/look_pages.mjs <entry.tsx> <comp id> <out dir> [--scale 0.5] [page numbers…]      (from QuillAndKingdom/)
import fs from "node:fs"; import os from "node:os"; import path from "node:path";
import { bundle } from "@remotion/bundler"; import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
const a = process.argv.slice(2), i = a.indexOf("--scale"), scale = Number(i >= 0 ? a.splice(i, 2)[1] : 0.5), [entry, id, out, ...pages] = a;
fs.mkdirSync(out, { recursive: true }); const work = fs.mkdtempSync(path.join(os.tmpdir(), "qk-look-")), t = Date.now(); fs.mkdirSync(path.join(work, "public"));
try {
  const serveUrl = await bundle({ entryPoint: path.resolve(entry), publicDir: path.join(work, "public"), outDir: path.join(work, "bundle") }), chromiumOptions = { gl: "angle" }, puppeteerInstance = await openBrowser("chrome", { chromiumOptions });
  const composition = await selectComposition({ serveUrl, id, puppeteerInstance, chromiumOptions }), todo = pages.length ? pages.map(Number) : [...Array(composition.durationInFrames).keys()], n = todo.length; let bad = 0;
  const work1 = async () => { for (let f; (f = todo.shift()) !== undefined; ) try { await renderStill({ composition, serveUrl, frame: f, scale, output: path.join(out, `p${String(f).padStart(2, "0")}.png`), puppeteerInstance, chromiumOptions, overwrite: true }); } catch (e) { bad++; console.log("page", f, String(e.message).slice(0, 300)); } };
  await Promise.all([work1(), work1(), work1()]); await puppeteerInstance.close({ silent: true }); console.log(`${n - bad}/${n} pages in ${((Date.now() - t) / 1000).toFixed(1)} s`); process.exitCode = bad ? 1 : 0;
} finally { fs.rmSync(work, { recursive: true, force: true }); }
