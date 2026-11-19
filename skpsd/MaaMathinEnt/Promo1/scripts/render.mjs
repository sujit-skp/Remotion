// Render the promo once (frames on the GPU, Chrome --gl=angle) and mux BOTH audio mixes -> two MP4s.
//   node scripts/render.mjs              -> media/videos/MaaMahthin-Promo1-chhath.mp4 + -groove.mp4 (1080x1920, final)
//   node scripts/render.mjs --preview    -> ...-preview-720p.mp4 (720x1280, quick check)
// Run `python -X utf8 prep.py` first (Flow stills -> public/img), and mix.py / mix.py groove for the audio.
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";

const root = path.resolve(import.meta.dirname, "..");
const preview = process.argv.includes("--preview");
const scale = preview ? 2 / 3 : 1;
const frames = path.join(root, "media", "videos", "frames");
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.tsx"), publicDir: path.join(root, "public") });
const composition = await selectComposition({ serveUrl, id: "MMEPromo1" });
let last = 0;
await renderFrames({
  composition, serveUrl, outputDir: frames, imageFormat: "jpeg", jpegQuality: preview ? 85 : 95, scale,
  chromiumOptions: { gl: "angle" }, concurrency: 4, timeoutInMilliseconds: 120000,
  onStart: () => {},
  onFrameUpdate: (done) => { if (done - last >= 300) { last = done; console.log(`frames ${done}/${composition.durationInFrames}`); } },
});
const first = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort()[0];
const m = first.match(/^(.*?)(\d+)\.jpeg$/);
for (const mix of ["chhath", "groove"]) {
  const out = path.join(root, "media", "videos", `MaaMahthin-Promo1-${mix}${preview ? "-preview-720p" : ""}.mp4`);
  const input = ["-framerate", "30", "-start_number", String(Number(m[2])), "-i", path.join(frames, `${m[1]}%0${m[2].length}d.jpeg`),
    "-i", path.join(root, "media", "audio", `mix-${mix}.wav`)];
  const tail = ["-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
    "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", out];
  const nvenc = ["-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "18", "-b:v", "0", "-maxrate", "25M", "-bufsize", "50M", "-profile:v", "high"];
  const x264 = ["-c:v", "libx264", "-preset", "slow", "-crf", "18", "-profile:v", "high"];
  try {
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...input, ...nvenc, ...tail], { stdio: "inherit" });
  } catch {
    console.log("NVENC failed, using x264");
    execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...input, ...x264, ...tail], { stdio: "inherit" });
  }
  console.log("wrote", out);
}
fs.rmSync(frames, { recursive: true, force: true });
