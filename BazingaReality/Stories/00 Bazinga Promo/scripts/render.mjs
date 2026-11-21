// Bazinga Reality promo reel (BazingaReality/src/BazingaPromo, comp "BazingaPromo", 1080x1920 @ 30 fps).
//   node scripts/render.mjs --stills [f1 f2 …]   stills check first: a frame every 1.5 s (or the given frames) at 0.5 scale
//                                               -> media/images/preview/stills/ + contact sheet sheet.jpg
//   node scripts/render.mjs --720                quick check at 720x1280
//   node scripts/render.mjs                      final 4K: 2160x3840 frames on the GPU, NVENC encode, mix.wav as AAC 320k
//                                               -> media/videos/Bazinga-Promo-Reel-4K.mp4
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderFrames, renderStill, selectComposition } from "@remotion/renderer";

const story = path.resolve(import.meta.dirname, "..");
const exp = path.resolve(story, "..", "..");
const ffmpeg = path.resolve(exp, "..", "node_modules", "@remotion", "compositor-win32-x64-msvc", "ffmpeg.exe");
const args = process.argv.slice(2);
const stills = args.includes("--stills");
const quick = args.includes("--720");
// --neon renders v2 (Pure Black + Neon Green); default is v1 (Midnight Blue + Electric Cyan)
const neon = args.includes("--neon");
// --v3 renders the earlier light-colour version (src/BazingaPromoV3) under its original file name
const v3 = args.includes("--v3");
// --purple renders v4 (Black + Cyan + Electric Purple)
const purple = args.includes("--purple");
const id = v3 ? "BazingaPromoV3" : purple ? "BazingaPromoPurple" : neon ? "BazingaPromoNeon" : "BazingaPromo";
const tag = v3 ? "" : purple ? "-v4-Purple" : neon ? "-v2-Neon" : "-v1-Cyan";

const serveUrl = await bundle({ entryPoint: path.join(exp, "src", v3 ? "BazingaPromoV3" : "BazingaPromo", "entry.tsx"), publicDir: path.join(exp, "public") });
const inputProps = { audio: false, theme: purple ? "purple" : neon ? "neon" : "cyan" };
const composition = await selectComposition({ serveUrl, id, inputProps });

if (stills) {
  const dir = path.join(story, "media", "images", "preview", v3 ? "stills-v3" : purple ? "stills-purple" : neon ? "stills-neon" : "stills");
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
  const asked = args.filter((a) => /^\d+$/.test(a)).map(Number);
  const frames = asked.length ? asked : Array.from({ length: Math.floor(composition.durationInFrames / 45) + 1 }, (_, i) => Math.min(i * 45, composition.durationInFrames - 1));
  for (const [k, frame] of frames.entries()) {
    // numbered in order (s000, s001, …) so ffmpeg can tile them without glob support
    const out = path.join(dir, asked.length ? `f${String(frame).padStart(4, "0")}.jpg` : `s${String(k).padStart(3, "0")}.jpg`);
    await renderStill({ composition, serveUrl, inputProps, frame, output: out, imageFormat: "jpeg", jpegQuality: 90, scale: asked.length ? 1 : 0.5 });
    console.log("still", frame);
  }
  if (!asked.length) {
    // system ffmpeg (full filter set; the Remotion build has no tile filter)
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-i", path.join(dir, "s%03d.jpg"), "-vf", "scale=270:-2,tile=6x4", "-frames:v", "1", path.join(dir, "sheet.jpg")], { stdio: "inherit" });
  }
  process.exit(0);
}

const scale = quick ? 0.6667 : 2;
const frames = path.join(story, "media", "videos", "frames");
const out = path.join(story, "media", "videos", quick ? `Bazinga-Promo-Reel${tag}-720p.mp4` : `Bazinga-Promo-Reel${tag}-4K.mp4`);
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
  "-i", path.join(exp, "public", "bazinga-promo", "audio", "mix.wav"),
  "-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "16", "-b:v", "0", "-maxrate", "80M", "-bufsize", "160M",
  "-profile:v", "high", "-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
  "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", out,
], { stdio: "inherit" });
fs.rmSync(frames, { recursive: true, force: true });
console.log("wrote", out);
