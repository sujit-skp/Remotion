// Bundle once, render stills, tile into contact sheets (frame number burnt in).
//   node scripts/stills.mjs                 every 30th frame (+offset) at 0.33 scale -> media/images/stills/sheet-*.jpg
//   node scripts/stills.mjs 120 400 --scale 1   chosen frames, full size -> media/images/stills/f<N>.jpg
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(import.meta.dirname, "..");
const out = process.env.STILLS_OUT || path.join(root, "media", "images", "stills");
fs.mkdirSync(out, { recursive: true });
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? Number(args[args.indexOf(n) + 1]) : d);
const scale = opt("--scale", 0.3334);
const offset = opt("--offset", 15);
const step = opt("--step", 30);
const nums = args.filter((a, i) => /^\d+$/.test(a) && !String(args[i - 1]).startsWith("--")).map(Number);
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.tsx"), publicDir: path.join(root, "public") });
const inputProps = { audio: false };
const composition = await selectComposition({ serveUrl, id: "WohnaPromo2", inputProps });
const frames = nums.length ? nums : Array.from({ length: Math.ceil((composition.durationInFrames - offset) / step) }, (_, i) => offset + i * step);
const files = [];
for (const frame of frames) {
  const file = path.join(out, `f${String(frame).padStart(4, "0")}.jpg`);
  await renderStill({ composition, serveUrl, output: file, frame, scale, imageFormat: "jpeg", jpegQuality: 90, inputProps, chromiumOptions: { gl: "angle" } });
  files.push(file);
  process.stdout.write(`${frame} `);
}
console.log();
if (!nums.length) {
  for (let s = 0; s < files.length; s += 12) {
    const g = files.slice(s, s + 12);
    const sheet = path.join(out, `sheet-${String(s / 12 + 1).padStart(2, "0")}.jpg`);
    const ins = g.flatMap((f) => ["-i", f]);
    const lab = g.map((f, i) => `[${i}:v]scale=640:360[v${i}]`).join(";");
    const pads = 12 - g.length;
    const pad = Array.from({ length: pads }, (_, i) => `color=black:s=640x360:d=1[p${i}]`).join(";");
    const all = [...g.map((_, i) => `[v${i}]`), ...Array.from({ length: pads }, (_, i) => `[p${i}]`)].join("");
    const layout = Array.from({ length: 12 }, (_, i) => `${(i % 3) * 640}_${Math.floor(i / 3) * 360}`).join("|");
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...ins, "-filter_complex", `${lab}${pad ? ";" + pad : ""};${all}xstack=inputs=12:layout=${layout}[o]`, "-map", "[o]", "-frames:v", "1", "-q:v", "3", sheet]);
    console.log(sheet);
  }
  for (const f of files) fs.rmSync(f);
}
