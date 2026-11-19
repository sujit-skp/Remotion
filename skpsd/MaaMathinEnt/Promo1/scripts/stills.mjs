// Render check stills of the promo and tile them into contact sheets.
//   node scripts/stills.mjs                 -> a frame every 2 s       -> media/images/check/sheet-*.jpg
//   node scripts/stills.mjs 7.2 24.5 37.4   -> those seconds, full size -> media/images/check/t<sec>.jpg
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "media", "images", "check");
fs.mkdirSync(out, { recursive: true });
const args = process.argv.slice(2).map(Number);
const full = args.length > 0;
const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.tsx"), publicDir: path.join(root, "public") });
const composition = await selectComposition({ serveUrl, id: "MMEPromo1" });
const times = full ? args : Array.from({ length: Math.floor(composition.durationInFrames / 30 / 2) + 1 }, (_, i) => i * 2 + 0.6);
const files = [];
for (const t of times) {
  const frame = Math.min(composition.durationInFrames - 1, Math.round(t * 30));
  const file = path.join(out, `t${t.toFixed(1)}.jpg`);
  await renderStill({ composition, serveUrl, output: file, frame, imageFormat: "jpeg", jpegQuality: 85, scale: full ? 1 : 0.25, chromiumOptions: { gl: "angle" } });
  files.push(file);
}
if (!full) {
  for (let i = 0; i < files.length; i += 10) {
    const part = files.slice(i, i + 10);
    const sheet = path.join(out, `sheet-${i / 10 + 1}.jpg`);
    const inputs = part.flatMap((f) => ["-i", f]);
    execFileSync("ffmpeg", ["-v", "error", "-y", ...inputs, "-filter_complex", `${part.map((_, k) => `[${k}]`).join("")}hstack=inputs=${part.length}`, sheet]);
    part.forEach((f) => fs.rmSync(f));
    console.log("sheet", sheet, times.slice(i, i + 10).map((t) => t.toFixed(1)).join(" "));
  }
} else console.log("stills", files.join("\n"));
