// Render a long composition in parts (≤ 2.5 min each by default), then join them into one MP4.
// Video parts are rendered muted and joined without re-encoding; the audio is rendered once for the
// whole film and muxed in, so there are no clicks at the joins.
//
//   node ../tools/render-parts.mjs <CompId> <out.mp4> [options] [-- extra remotion render flags]   (run from the project folder)
//
//   --vo <voiceover.json>  cut on scene (section) boundaries from a cast.mjs / voiceover.mjs timing file
//   --max <seconds>        longest part (default 150)
//   --4k                   --scale=2 --crf=14 --x264-preset=medium (otherwise 1080p, crf 18)
//   --720                  --scale=0.6667 --crf=23 (quick test render)
//   --only 2,5             re-render just these parts (after a fix), then re-join
//   --force                re-render every part even if it exists
//   --no-join              (with --only) never join, even when this was the last missing part (join later, audio in chunks)
//   (always)               GPU path: frames drawn in Chrome on the GPU (--gl=angle, JPEG frames), encoded with NVENC through
//                          Remotion's bundled ffmpeg. NEVER the CPU (user, 2026-11-28: "never render anything on CPU in any
//                          project"): without NVENC the tool stops with an error; --cpu is refused. --gpu is accepted (no-op).
//   --cq <n>               (GPU path) NVENC quality, default 18; lower = sharper/bigger (13 for crisp thin neon lines)
//   --grade "<vf>"         (with --gpu) a colour filter applied by the system ffmpeg on the way to the encoder, e.g. "eq=saturation=1.28"
//   --bundle <dir>         render from a pre-built bundle (code edits during the render can't affect it)
//   --list                 show the parts and exit
//   --keep-parts           keep the pieces, audio and list in parts/ (default: removed after the join; multi-piece
//                          renders keep their pieces so --only can re-render one)
//
// Parts go to <out dir>/parts/<name>-NN.mp4 and are kept, so a fix only costs the parts it touches.
// Example:  node ../tools/render-parts.mjs Little-Red-Hen-SelfOutline "Stories/1 THE LITTLE RED HEN/renders/Red-Hen-4K.mp4" --4k --vo "Stories/1 THE LITTLE RED HEN/voiceover.json"

import { execFileSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const argv = process.argv.slice(2);
const dash = argv.indexOf("--");
const args = dash >= 0 ? argv.slice(0, dash) : argv;
const extra = dash >= 0 ? argv.slice(dash + 1) : [];
const opt = (k, d) => {
  const i = args.indexOf(`--${k}`);
  return i >= 0 ? args[i + 1] : d;
};
const flag = (k) => args.includes(`--${k}`);
// --bundle <dir>: render from a pre-built bundle (npx remotion bundle … --out-dir <dir>) instead of re-bundling src/ for
// every step, so code edits made while a part renders (e.g. Gemini building the next act) cannot break this render.
const SERVE = opt("bundle") ? [opt("bundle")] : [];
const [comp, outArg] = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.match(/^--(vo|max|only|grade|cq|bundle)$/));
if (!comp || !outArg) {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).map((l) => l.slice(3)).join("\n"));
  process.exit(1);
}

const out = path.resolve(outArg);
const name = path.basename(out, path.extname(out));
const partsDir = path.join(path.dirname(out), "parts");
fs.mkdirSync(partsDir, { recursive: true });
const npx = process.platform === "win32" ? "npx.cmd" : "npx";
// On Windows npx runs through the shell, so arguments with spaces (a user folder like "Sujit Prasad") must be quoted
const q = (a) => (process.platform === "win32" && /[\s&()]/.test(a) && !/^".*"$/.test(a) ? `"${a}"` : a);
const run = (cmdArgs) => {
  console.log(`> npx ${cmdArgs.join(" ")}`);
  const r = spawnSync(npx, cmdArgs.map(q), { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) throw new Error(`failed: npx ${cmdArgs.join(" ")}`);
};

// ---------- composition length
const listing = execFileSync(npx, ["remotion", "compositions", ...SERVE.map(q)], { encoding: "utf8", shell: process.platform === "win32" });
const row = listing.split(/\r?\n/).find((l) => l.trim().split(/\s+/)[0] === comp);
if (!row) throw new Error(`composition ${comp} not found:\n${listing}`);
const [, fpsStr, , framesStr] = row.trim().split(/\s+/);
const fps = Number(fpsStr);
const total = Number(framesStr);
const maxF = Math.round(Number(opt("max", 150)) * fps);

// ---------- cut points: scene starts if we have them, else even splits
let cuts = [];
if (opt("vo")) {
  const vo = JSON.parse(fs.readFileSync(path.resolve(opt("vo")), "utf8"));
  cuts = (vo.sections ?? vo.paragraphs ?? []).map((s) => Math.round(s.start * fps)).filter((f) => f > 0 && f < total);
}
const parts = [];
let a = 0;
while (a < total) {
  // the furthest scene start that keeps this part ≤ max; otherwise a straight cut at max
  const fits = cuts.filter((c) => c > a && c - a <= maxF);
  let b = total - a <= maxF ? total : fits.length ? fits[fits.length - 1] : a + maxF;
  if (b - a < fps * 20 && b < total) b = Math.min(total, a + maxF); // avoid tiny parts
  parts.push([a, b - 1]);
  a = b;
}
const file = (i) => path.join(partsDir, `${name}-${String(i + 1).padStart(2, "0")}.mp4`);
const fmt = (f) => `${Math.floor(f / fps / 60)}:${String(Math.floor((f / fps) % 60)).padStart(2, "0")}`;
parts.forEach(([s, e], i) => console.log(`part ${i + 1}: frames ${s}-${e}  (${fmt(s)}–${fmt(e + 1)}, ${((e - s + 1) / fps).toFixed(0)} s)${fs.existsSync(file(i)) ? "  [exists]" : ""}`));
if (flag("list")) process.exit(0);

// ---------- quality presets
const quality = flag("4k")
  ? ["--scale=2", "--crf=14", "--x264-preset=medium", "--color-space=bt709"]
  : flag("720")
    ? ["--scale=0.6666666667", "--crf=23"]
    : ["--crf=18", "--color-space=bt709"];
const only = opt("only") ? opt("only").split(",").map((n) => Number(n) - 1) : null;

// ---------- GPU path: frames drawn on the GPU → (optional colour grade) → NVENC encode
const NVENC_FFMPEG = path.resolve(import.meta.dirname, "..", "node_modules", "@remotion", "compositor-win32-x64-msvc", process.platform === "win32" ? "ffmpeg.exe" : "ffmpeg");
const gpuPart = async (i, s, e) => {
  const frames = path.join(partsDir, `${name}-frames-${String(i + 1).padStart(2, "0")}`);
  fs.rmSync(frames, { recursive: true, force: true });
  const scale = quality.find((x) => x.startsWith("--scale")) ?? "--scale=1";
  run(["remotion", "render", ...SERVE, comp, frames, `--frames=${s}-${e}`, "--sequence", "--image-format=jpeg", "--jpeg-quality=95", "--gl=angle", scale, ...extra]);
  const first = fs.readdirSync(frames).filter((f) => f.endsWith(".jpeg")).sort((a, b) => {
    const na = parseInt(a.replace(/\D/g, "") || 0, 10);
    const nb = parseInt(b.replace(/\D/g, "") || 0, 10);
    return na - nb;
  })[0];
  const m = first.match(/^(.*?)(\d+)\.jpeg$/);
  const pattern = path.join(frames, `${m[1]}%0${m[2].length}d.jpeg`);
  const start = String(Number(m[2]));
  const enc = ["-hide_banner", "-loglevel", "error", "-y", "-c:v", "h264_nvenc", "-preset", "p4", "-rc", "vbr", "-cq", String(opt("cq") ?? 18), "-spatial-aq", "1", "-b:v", "0", "-pix_fmt", "yuv420p", file(i)];
  const grade = opt("grade");
  if (grade) {
    // the system ffmpeg grades, Remotion's ffmpeg encodes on the GPU (raw frames through a pipe, in an AVI wrapper)
    const dec = spawn("ffmpeg", ["-hide_banner", "-loglevel", "error", "-framerate", String(fps), "-start_number", start, "-i", pattern, "-vf", grade, "-pix_fmt", "yuv420p", "-c:v", "rawvideo", "-f", "avi", "-"], { stdio: ["ignore", "pipe", "inherit"] });
    const encP = spawn(NVENC_FFMPEG, ["-f", "avi", "-i", "-", ...enc], { stdio: ["pipe", "inherit", "inherit"] });
    dec.stdout.pipe(encP.stdin);
    const code = await new Promise((res) => encP.on("close", res));
    if (code !== 0) throw new Error(`grade/encode failed for part ${i + 1}`);
  } else {
    execFileSync(NVENC_FFMPEG, ["-framerate", String(fps), "-start_number", start, "-i", pattern, ...enc], { stdio: "inherit" });
  }
  fs.rmSync(frames, { recursive: true, force: true });
};

// ---------- GPU or CPU: chosen per machine
// Default: use the GPU path when this machine can encode with NVENC (an NVIDIA GPU with a recent driver), otherwise
// the CPU path (x264). --gpu / --cpu force a choice; --gpu still falls back to the CPU if NVENC isn't available.
const nvencWorks = () => {
  if (!fs.existsSync(NVENC_FFMPEG)) return false;
  try {
    // encode one tiny image (tools/nvenc-probe.jpg) with NVENC; Remotion's ffmpeg has no test-pattern source
    execFileSync(NVENC_FFMPEG, ["-hide_banner", "-loglevel", "error", "-i", path.join(import.meta.dirname, "nvenc-probe.jpg"), "-c:v", "h264_nvenc", "-f", "null", "-"], { stdio: "ignore" });
    return true;
  } catch {
    return false;
  }
};
if (flag("cpu")) {
  console.error("render-parts: --cpu is refused — renders run on the GPU only (user, 2026-11-28).");
  process.exit(1);
}
if (!nvencWorks()) {
  console.error("render-parts: NVENC is not available on this machine — refusing to fall back to the CPU (user, 2026-11-28: GPU only). Check the NVIDIA driver / GPU.");
  process.exit(1);
}
const useGpu = true;
console.log(useGpu ? "render path: GPU (Chrome on the GPU + NVENC)" : `render path: CPU (x264)${flag("gpu") ? " — NVENC not available on this machine, falling back" : ""}`);
if (!useGpu && opt("grade")) console.log("note: --grade only applies on the GPU path; on the CPU path render with the composition's own colour grade instead");

// ---------- render the video parts (muted)
for (const [i, [s, e]] of parts.entries()) {
  const want = only ? only.includes(i) : flag("force") || !fs.existsSync(file(i));
  if (!want) continue;
  console.log(`\n=== part ${i + 1}/${parts.length}  (${fmt(s)}–${fmt(e + 1)}) ===`);
  if (useGpu) await gpuPart(i, s, e);
  else run(["remotion", "render", ...SERVE, comp, file(i), `--frames=${s}-${e}`, "--muted", ...quality, ...extra]);
}
const missing = parts.map((_, i) => i).filter((i) => !fs.existsSync(file(i)));
// --no-join (with --only): stop after the part previews even when every part exists — for long films whose full audio
// must be rendered in chunks by a separate join script (one 45-min audio render swaps on an 8 GB machine)
if (missing.length || (only && flag("no-join"))) {
  if (only) {
    console.log(`\nPart(s) ${only.map((n) => n + 1).join(", ")} rendered in parts/!`);
    for (const i of only) {
      if (fs.existsSync(file(i))) {
        const [s, e] = parts[i];
        const partAudio = path.join(partsDir, `${name}-${String(i + 1).padStart(2, "0")}-audio.wav`);
        const partPreview = path.join(path.dirname(out), `${name.replace("-4K", "")}-Part${i + 1}-4K.mp4`);
        console.log(`\nMuxing audio for Part ${i + 1} (${fmt(s)}–${fmt(e + 1)}) → ${path.relative(process.cwd(), partPreview)}...`);
        run(["remotion", "render", ...SERVE, comp, partAudio, `--frames=${s}-${e}`, "--codec=wav", ...extra]);
        execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", file(i), "-i", partAudio, "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", "-shortest", partPreview], { stdio: "inherit" });
        fs.rmSync(partAudio, { force: true });
        console.log(`Part ${i + 1} complete with audio: ${partPreview}`);
      }
    }
    console.log(`Remaining parts to render before joining: ${missing.map((i) => i + 1).join(", ")}`);
    process.exit(0);
  }
  throw new Error(`missing parts: ${missing.map((i) => i + 1).join(", ")}`);
}

// ---------- audio once, for the whole film (fast: no frames are screenshotted)
const audio = path.join(partsDir, `${name}-audio.wav`);
run(["remotion", "render", ...SERVE, comp, audio, "--codec=wav", ...extra]);

// ---------- join
const list = path.join(partsDir, `${name}-list.txt`);
fs.writeFileSync(list, parts.map((_, i) => `file '${file(i).replace(/\\/g, "/").replace(/'/g, "'\\''")}'`).join("\n"));
console.log(`\n=== joining ${parts.length} parts → ${path.relative(process.cwd(), out)} ===`);
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-i", audio, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "320k", "-movflags", "+faststart", "-shortest", out], { stdio: "inherit" });
const mb = (fs.statSync(out).size / 1e6).toFixed(0);
console.log(`done: ${path.relative(process.cwd(), out)}  (${mb} MB, ${fmt(total)})`);

// ---------- tidy up (user, 2026-10-17: no duplicate media): the audio + list are rebuilt on every run; a single
// piece is the same video as the output, so it goes too. Multi-piece renders keep their pieces for --only.
// --keep-parts keeps everything.
if (!flag("keep-parts")) {
  fs.rmSync(audio, { force: true });
  fs.rmSync(list, { force: true });
  if (parts.length === 1) fs.rmSync(file(0), { force: true });
  try {
    if (!fs.readdirSync(partsDir).length) fs.rmdirSync(partsDir);
  } catch {}
}
