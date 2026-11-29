// Stills check for the Mongol (kit3d) film: renders the given frames with ONE browser from a bundle, then tiles them
// into 3×4 contact sheets with the frame number + film time burnt in.
//   node QuillAndKingdom/tools/mn_stills.mjs <bundle dir> <out dir> <frame> <frame> ...   [--scale 0.5] [--comp MN-Film]
import { openBrowser, renderStill, selectComposition } from "@remotion/renderer";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(k);
  if (i < 0) return d;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const scale = Number(opt("--scale", "0.4"));
const comp = opt("--comp", "MN-Film");
const [bundle, out, ...framesS] = args;
const frames = framesS.map(Number).filter((n) => Number.isFinite(n));
const tileOnly = args.includes("--tile-only");
if (!tileOnly) {
  fs.rmSync(out, { recursive: true, force: true });
  fs.mkdirSync(out, { recursive: true });
}
const serveUrl = path.resolve(bundle);
const files = [];
if (tileOnly) {
  for (const n of fs.readdirSync(out).filter((n) => /^f\d+\.jpg$/.test(n)).sort()) files.push([Number(n.slice(1, 7)), path.join(out, n)]);
} else {
const browser = await openBrowser("chrome", { chromiumOptions: { gl: "angle" } });
const composition = await selectComposition({ serveUrl, id: comp, puppeteerInstance: browser, chromiumOptions: { gl: "angle" } });
for (const f of frames) {
  const file = path.join(out, `f${String(f).padStart(6, "0")}.jpg`);
  await renderStill({ serveUrl, composition, frame: f, output: file, scale, imageFormat: "jpeg", jpegQuality: 85, puppeteerInstance: browser, chromiumOptions: { gl: "angle" }, overwrite: true });
  files.push([f, file]);
  process.stdout.write(`${f} `);
}
await browser.close({ silent: true });
}
// label + tile (ffmpeg runs inside <out> with the font copied there: no drive-letter escaping in the filter)
fs.copyFileSync("C:/Windows/Fonts/arial.ttf", path.join(out, "label.ttf"));
const per = 12;
for (let s = 0; s * per < files.length; s++) {
  const chunk = files.slice(s * per, s * per + per);
  const inputs = [];
  const filters = [];
  chunk.forEach(([f, file], i) => {
    inputs.push("-i", path.basename(file));
    const t = (f / 30).toFixed(1);
    const m = Math.floor(f / 30 / 60);
    const sec = ((f / 30) % 60).toFixed(1).padStart(4, "0");
    filters.push(`[${i}:v]scale=640:-2,drawtext=fontfile=label.ttf:text='${f}  ${m}\\:${sec} (${t}s)':x=8:y=8:fontsize=22:fontcolor=white:box=1:boxcolor=black@0.6[v${i}]`);
  });
  while (filters.length < per) {
    const i = filters.length;
    filters.push(`color=c=black:s=640x360:d=1[v${i}]`);
  }
  const layout = Array.from({ length: per }, (_, i) => `${(i % 3) * 640}_${Math.floor(i / 3) * 360}`).join("|");
  const fc = `${filters.join(";")};${Array.from({ length: per }, (_, i) => `[v${i}]`).join("")}xstack=inputs=${per}:layout=${layout}[o]`;
  const sheet = path.join(out, `sheet_${s}.jpg`);
  execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", fc, "-map", "[o]", "-frames:v", "1", "-q:v", "3", path.basename(sheet)], { cwd: out });
  console.log(`\n${sheet}`);
}
