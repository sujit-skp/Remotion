// Look sheets, fast: bundles once WITHOUT public/ (2+ GB of media the sheets don't use) and renders several still
// compositions from one browser. Run from QuillAndKingdom/:
//   node tools/look_stills.mjs <out dir> [--scale 2] BF-Cast BF-Ships ...
import { bundle } from "@remotion/bundler";
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(k);
  if (i < 0) return d;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const scale = Number(opt("--scale", "1"));
const [out, ...ids] = args;
fs.mkdirSync(out, { recursive: true });
const work = fs.mkdtempSync(path.join(os.tmpdir(), "qk-look-"));
const t0 = Date.now();
const lap = (m) => console.log(`${((Date.now() - t0) / 1000).toFixed(1)}s ${m}`);
let failed = 0;
try {
  fs.mkdirSync(path.join(work, "public"));
  const serveUrl = await bundle({ entryPoint: path.resolve("src/index.ts"), publicDir: path.join(work, "public"), outDir: path.join(work, "bundle") });
  lap("bundled");
  const gl = { chromiumOptions: { gl: "angle" } };
  const puppeteerInstance = await openBrowser("chrome", gl);
  const queue = [...ids];
  const worker = async () => {
    for (let id = queue.shift(); id; id = queue.shift()) {
    try {
      const composition = await selectComposition({ serveUrl, id, puppeteerInstance, ...gl });
      await renderStill({ serveUrl, composition, output: path.join(out, `${id}.png`), scale, imageFormat: "png", puppeteerInstance, overwrite: true, ...gl });
      lap(id);
    } catch (e) {
      failed++;
      console.error(`!! ${id}: ${e.message}`);
    }
    }
  };
  await Promise.all([worker(), worker(), worker()]); // three tabs of one browser: light load
  await puppeteerInstance.close({ silent: true });
} finally {
  fs.rmSync(work, { recursive: true, force: true }); // only our own temp folder
}
process.exit(failed ? 1 : 0);
