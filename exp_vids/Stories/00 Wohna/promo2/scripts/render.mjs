// Render the promo: frames on the GPU (Chrome --gl=angle), NVENC encode (x264 fallback), mix.wav muxed as AAC 320k.
//   node scripts/render.mjs            -> media/videos/Wohna-Promo2-1080p.mp4  (1920x1080)
//   node scripts/render.mjs --4k       -> media/videos/Wohna-Promo2-4K.mp4     (3840x2160)
import path from "node:path";
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { bundle } from "@remotion/bundler";
import { renderFrames, selectComposition } from "@remotion/renderer";

const root = path.resolve(import.meta.dirname, "..");
const uhd = process.argv.includes("--4k");
const scale = uhd ? 2 : 1;
const frames = path.join(root, "media", "videos", "frames");
const out = path.join(root, "media", "videos", uhd ? "Wohna-Promo2-4K.mp4" : "Wohna-Promo2-1080p-v10.mp4");
fs.rmSync(frames, { recursive: true, force: true });
fs.mkdirSync(frames, { recursive: true });

const serveUrl = await bundle({ entryPoint: path.join(root, "src", "index.tsx"), publicDir: path.join(root, "public") });
const inputProps = { audio: false };
const composition = await selectComposition({ serveUrl, id: "WohnaPromo2", inputProps });
let last = 0;
await renderFrames({
  composition, serveUrl, inputProps, outputDir: frames, imageFormat: "jpeg", jpegQuality: 95, scale,
  chromiumOptions: { gl: "angle" }, concurrency: 4, timeoutInMilliseconds: 120000,
  onStart: () => {},
  onFrameUpdate: (done) => { if (done - last >= 150) { last = done; console.log(`frames ${done}/${composition.durationInFrames}`); } },
});
const first = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort()[0];
const m = first.match(/^(.*?)(\d+)\.jpeg$/);
const input = ["-framerate", "30", "-start_number", String(Number(m[2])), "-i", path.join(frames, `${m[1]}%0${m[2].length}d.jpeg`), "-i", path.join(root, "public", "audio", "mix.wav")];
const tail = ["-pix_fmt", "yuv420p", "-color_primaries", "bt709", "-color_trc", "bt709", "-colorspace", "bt709",
  "-c:a", "aac", "-b:a", "320k", "-ar", "48000", "-shortest", "-movflags", "+faststart", out];
const nvenc = ["-c:v", "h264_nvenc", "-preset", "p6", "-rc", "vbr", "-cq", "17", "-b:v", "0", "-maxrate", uhd ? "60M" : "25M", "-bufsize", uhd ? "120M" : "50M", "-profile:v", "high"];
const x264 = ["-c:v", "libx264", "-preset", "slow", "-crf", "17", "-profile:v", "high"];
try {
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...input, ...nvenc, ...tail], { stdio: "inherit" });
} catch {
  console.log("NVENC failed, using x264");
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", ...input, ...x264, ...tail], { stdio: "inherit" });
}
fs.rmSync(frames, { recursive: true, force: true });
console.log("wrote", out);
