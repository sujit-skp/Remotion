// Stills check for "The Last Drop": bundles once, renders a few frames, tiles them into one contact sheet.
//
//   node ld-stills.mjs <outDir> <scale> <sec> <sec> ...      (from CucuAdventures/; seconds are absolute film time)
//   node ld-stills.mjs <outDir> 0.3 12.5 40 61.2 --comp Last-Drop-Short-1 --props '{"n":0}'
//
// Writes <outDir>/s000.jpg … and <outDir>/sheet.jpg (3 per row, in the order given, left to right, top to bottom).
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const args = process.argv.slice(2);
const opt = (k, d) => {
  const i = args.indexOf(k);
  if (i < 0) return d;
  const v = args[i + 1];
  args.splice(i, 2);
  return v;
};
const comp = opt("--comp", "Last-Drop");
const entry = opt("--entry", "src/lastdrop.ts"); // another story: --entry src/pumpkin.ts --comp Pumpkin
const props = JSON.parse(opt("--props", "{}"));
const [outDir, scaleS, ...secs] = args;
if (!outDir || !secs.length) throw new Error("usage: node ld-stills.mjs <outDir> <scale> <sec> ...");
const scale = Number(scaleS);
fs.mkdirSync(outDir, { recursive: true });
for (const f of fs.readdirSync(outDir)) if (/^s\d{3}\.jpg$/.test(f)) fs.unlinkSync(path.join(outDir, f));

const serveUrl = await bundle({ entryPoint: path.resolve(entry), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: comp, inputProps: props });
for (const [i, s] of secs.entries()) {
  const frame = Math.min(composition.durationInFrames - 1, Math.max(0, Math.round(Number(s) * 30)));
  const output = path.join(outDir, `s${String(i).padStart(3, "0")}.jpg`);
  await renderStill({ serveUrl, composition, inputProps: props, frame, output, scale, imageFormat: "jpeg", jpegQuality: 85, chromiumOptions: { gl: "angle" } });
  console.log(`#${i}  ${s}s -> ${output}`);
}
// contact sheet: 3 per row, in the order given (the console lists index -> time)
const cols = Math.min(3, secs.length);
const rows = Math.ceil(secs.length / cols);
const r = spawnSync(
  "ffmpeg",
  ["-hide_banner", "-loglevel", "error", "-y", "-framerate", "1", "-i", path.join(outDir, "s%03d.jpg"), "-vf", `tile=${cols}x${rows}:padding=6`, "-frames:v", "1", "-update", "1", path.join(outDir, "sheet.jpg")],
  { stdio: "inherit" },
);
console.log(r.status === 0 ? `sheet -> ${path.join(outDir, "sheet.jpg")}` : "sheet failed (stills are still there)");
