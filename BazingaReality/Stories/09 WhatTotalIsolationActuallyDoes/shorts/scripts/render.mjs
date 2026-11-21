// Story 09 Shorts (BazingaReality/src/IsolationShorts, comps TI-Short1..3, 1080x1920 @ 30 fps), copied from the Bazinga promo's
// render.mjs. Run from BazingaReality/ (or anywhere):
//   node "Stories/09 WhatTotalIsolationActuallyDoes/shorts/scripts/render.mjs" 1 --stills [f1 f2 …]
//        stills check first: a frame every 1.5 s (or the given frames, full size) -> media/images/preview/shorts/s1/ + sheet.jpg
//   node "…/render.mjs" 1 --720        review copy 720x1280  -> media/videos/shorts/TI-Short1-720p.mp4
//   node "…/render.mjs" 1              final 4K 2160x3840 on the GPU (Chrome angle + NVENC) -> media/videos/shorts/TI-Short1-4K.mp4
// Audio = public/isolation-shorts/audio/sN-mix.wav (shorts/scripts/mix.py), muxed as AAC 320k.
// Check first that no other render is on the GPU (the machine is shared); clear old %TEMP%\remotion-webpack-bundle-* after.
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderFrames, renderStill, selectComposition } from "@remotion/renderer";

const shortsDir = path.resolve(import.meta.dirname, "..");
const story = path.resolve(shortsDir, "..");
const exp = path.resolve(story, "..", "..");
const ffmpeg = path.resolve(exp, "..", "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe");
const args = process.argv.slice(2);
const n = Number(args.find((a) => /^[123]$/.test(a)));
if (![1, 2, 3].includes(n)) throw new Error("which Short? pass 1, 2 or 3");
const stills = args.includes("--stills");
const quick = args.includes("--720");
const id = `TI-Short${n}`;

const serveUrl = await bundle({ entryPoint: path.join(exp, "src", "IsolationShorts", "entry.tsx"), publicDir: path.join(exp, "public") });
const inputProps = { n, audio: false };
const composition = await selectComposition({ serveUrl, id, inputProps });

if (stills) {
  const dir = path.join(story, "media", "images", "preview", "shorts", `s${n}`);
  const asked = args.filter((a) => /^\d+$/.test(a) && !/^[123]$/.test(a)).map(Number);
  if (!asked.length) fs.rmSync(dir, { recursive: true, force: true }); // a full sheet run starts clean; spot frames keep the rest
  fs.mkdirSync(dir, { recursive: true });
  const frames = asked.length ? asked : Array.from({ length: Math.floor(composition.durationInFrames / 45) + 1 }, (_, i) => Math.min(i * 45, composition.durationInFrames - 1));
  for (const [k, frame] of frames.entries()) {
    const out = path.join(dir, asked.length ? `f${String(frame).padStart(4, "0")}.jpg` : `s${String(k).padStart(3, "0")}.jpg`);
    await renderStill({ composition, serveUrl, inputProps, frame, output: out, imageFormat: "jpeg", jpegQuality: 90, scale: asked.length ? 1 : 0.5, chromiumOptions: { gl: "angle" } });
    console.log("still", frame);
  }
  if (!asked.length) {
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", path.join(dir, "s%03d.jpg"), "-vf", "scale=270:-2,tile=6x5", "-frames:v", "1", path.join(dir, "sheet.jpg")], { stdio: "inherit" });
  }
  process.exit(0);
}

const scale = quick ? 0.6667 : 2;
const vdir = path.join(story, "media", "videos", "shorts");
const frames = path.join(vdir, `frames-s${n}`);
const out = path.join(vdir, quick ? `${id}-720p.mp4` : `${id}-4K.mp4`);
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });
let last = 0;
await renderFrames({
  composition, serveUrl, inputProps, outputDir: frames, imageFormat: "jpeg", jpegQuality: 95, scale,
  chromiumOptions: { gl: "angle" },
  onStart: () => {},
  onFrameUpdate: (done) => { if (done - last >= 100) { last = done; console.log(`frames ${done}/${composition.durationInFrames}`); } },
});
const first = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort()[0];
const m = first.match(/^(.*?)(\d+)\.jpeg$/);
execFileSync(ffmpeg, [
  "-hide_banner", "-loglevel", "error", "-y",
  "-framerate", "30", "-start_number", String(Number(m[2])), "-i", path.join(frames, `${m[1]}%0${m[2].length}d.jpeg`),
  "-i", path.join(exp, "public", "isolation-shorts", "audio", `s${n}-mix.wav`),
  "-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "16", "-b:v", "0", "-maxrate", "80M", "-bufsize", "160M",
  "-profile:v", "high", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
  "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", out,
], { stdio: "inherit" });
fs.rmSync(frames, { recursive: true, force: true });
console.log("wrote", out);
