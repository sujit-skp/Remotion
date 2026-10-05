// Measure where the characters and key props are in every frame of a vertical Short, so its captions can avoid them.
//
//   node ../tools/caption-slots.mjs <entry> <CompositionId> <out.json> '<props json>' [slot centre y …]   (run from the project folder)
//   e.g. node ../tools/caption-slots.mjs src/goose.ts Golden-Goose-Short-1-Real-Gold src/GoldenGoose/caption-slots/Short-1-Real-Gold.json '{"n":0}'
//
// The composition must support props.mode = "plain" (the film only) and "masked" (the same with characters and key props
// hidden). Both are rendered tiny (scale 0.2) on the GPU; the pixels that differ are where the important things are.
// For each frame and each caption slot (a full-width band of ±130 px around the slot's centre y, in a 1920-px-tall frame)
// the fraction of "important" pixels is written to <out.json> as { scale, slots, occ: [[slot0, slot1, …] per frame] }.
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const [entry, comp, outJson, propsArg = "{}", ...slotArgs] = process.argv.slice(2);
if (!entry || !comp || !outJson) {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).map((l) => l.slice(3)).join("\n"));
  process.exit(1);
}
const SCALE = 0.2;
const SLOTS = slotArgs.length ? slotArgs.map(Number) : [1540, 1250, 760, 450];
const HALF = 130;
const THRESH = 28; // grey-level difference that counts as "something important here"
const W = Math.round(1080 * SCALE);
const H = Math.round(1920 * SCALE);

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const q = (a) => (process.platform === "win32" && /[\s&()"{}]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "slots-"));
const props = JSON.parse(propsArg);

for (const mode of ["plain", "masked"]) {
  const dir = path.join(tmp, mode);
  const args = ["remotion", "render", entry, comp, dir, "--sequence", "--image-format=png", `--scale=${SCALE}`, "--gl=angle", "--log=error", `--props=${JSON.stringify({ ...props, mode })}`];
  console.log(`rendering ${mode} frames…`);
  const r = spawnSync(npx, args.map(q), { stdio: "inherit", shell: process.platform === "win32" });
  if (r.status !== 0) throw new Error(`render failed (${mode})`);
}

// Per-pixel difference of the two sequences, as raw grey frames
const first = fs.readdirSync(path.join(tmp, "plain")).filter((f) => f.endsWith(".png")).sort()[0];
const pattern = first.replace(/\d+(?=\.png$)/, (d) => `%0${d.length}d`);
const raw = execFileSync(
  "ffmpeg",
  ["-hide_banner", "-loglevel", "error", "-i", path.join(tmp, "plain", pattern), "-i", path.join(tmp, "masked", pattern), "-lavfi", "blend=all_mode=difference,format=gray", "-f", "rawvideo", "-pix_fmt", "gray", "-"],
  { maxBuffer: 1 << 30 },
);
const frameSize = W * H;
const frames = Math.floor(raw.length / frameSize);
const bands = SLOTS.map((c) => [Math.max(0, Math.round((c - HALF) * SCALE)), Math.min(H, Math.round((c + HALF) * SCALE))]);
const x0 = Math.round(40 * SCALE);
const x1 = W - x0;
const occ = [];
for (let f = 0; f < frames; f++) {
  const base = f * frameSize;
  occ.push(
    bands.map(([y0, y1]) => {
      let hit = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (raw[base + y * W + x] > THRESH) hit++;
      return +(hit / ((y1 - y0) * (x1 - x0))).toFixed(4);
    }),
  );
}
fs.mkdirSync(path.dirname(path.resolve(outJson)), { recursive: true });
fs.writeFileSync(outJson, JSON.stringify({ scale: SCALE, slots: SLOTS, occ }));
fs.rmSync(tmp, { recursive: true, force: true });
const best = occ.map((o) => o.indexOf(Math.min(...o)));
console.log(`${outJson}: ${frames} frames · frames where the bottom slot is busy (>5%): ${occ.filter((o) => o[0] > 0.05).length} · best-slot counts ${SLOTS.map((_, k) => best.filter((b) => b === k).length).join("/")}`);
