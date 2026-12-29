// Automatic layout QA for any story built with QA layers (first: BazingaReality Story 14, src/SelfControl/lib/qa.tsx).
//
//   node ../tools/layout-qa.mjs <entry.tsx|bundle dir> <QaCompId> <outDir> [--from s] [--to s] [--step 0.25] [--scale 0.25]
//   e.g. (from BazingaReality/) node ../tools/layout-qa.mjs src/SelfControl/entry.tsx SC-QA "Stories/14 …/qa/act1" --from 0 --to 190
//
// The composition <QaCompId> must render ONE sample per frame (frame i = film time start + i × step; its props
// {qaLayer, start, step}) and support qaLayer = "all" | "cast" | "overlay" | "props": in the three QA layers the
// background is black, only that kind of element draws, as a flat white silhouette; overlays draw at 50 % (one overlay
// ≈ 128 grey, two overlapping overlays ≈ 191 — that is how text-over-text shows).
// The tool renders the four layers at `scale` (default 0.25 → 480×270) in chunks, and flags every sample where:
//   R1 overlay ∩ cast  (text/card on a character; HEAD = top 30 % of each character blob, zero tolerance)
//   R2 overlay ∩ overlay (two different overlay elements on top of each other)
//   R3 overlay ∩ props > 40 px at 0.25 (≈ 640 px full-res: a card over a prop or a prop label)
//   R4 any cast/overlay/props pixel closer than 60 px (full-res) to the frame edge while the camera is HELD
//   R5 a character or prop cut by the frame edge for more than 1 s while held (the "next station's prop" problem)
//   W  pixels in a QA layer that are not grey (something drawn without a QA layer — wrap it in <L kind=…>)
// "Held" = the cast+props masks change by < 12 % between the samples either side (no camera move / walk-in).
// Output in <outDir>: flags.txt (time · rule · where), flags.json, sheet-NN.png (flagged samples, offending pixels red).
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const argv = process.argv.slice(2);
const pos = argv.filter((a, i) => !a.startsWith("--") && !(i > 0 && argv[i - 1].startsWith("--")));
const opt = (k, d) => {
  const i = argv.indexOf(`--${k}`);
  return i >= 0 ? Number(argv[i + 1]) : d;
};
const [entry, comp, outDir] = pos;
if (!entry || !comp || !outDir) {
  console.log(fs.readFileSync(new URL(import.meta.url), "utf8").split("\n").filter((l) => l.startsWith("//")).map((l) => l.slice(3)).join("\n"));
  process.exit(1);
}
const STEP = opt("step", 0.25);
const SCALE = opt("scale", 0.25);
const FROM = opt("from", 0);
const TO = opt("to", Infinity);
const W = Math.round(1920 * SCALE);
const H = Math.round(1080 * SCALE);
const EDGE = Math.round(60 * SCALE);
const CHUNK = 480;

const npx = process.platform === "win32" ? "npx.cmd" : "npx";
const q = (a) => (process.platform === "win32" && /[\s&()"{}…]/.test(a) ? `"${a.replace(/"/g, '\\"')}"` : a);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "layoutqa-"));
fs.mkdirSync(outDir, { recursive: true });
const run = (args) => {
  const r = spawnSync(npx, args.map(q), { stdio: ["ignore", "inherit", "inherit"], shell: process.platform === "win32" });
  if (r.status !== 0) throw new Error(`failed: npx ${args.slice(0, 3).join(" ")}`);
};

// bundle once (a directory = an existing bundle)
let serve = entry;
if (!fs.statSync(entry).isDirectory()) {
  serve = path.join(tmp, "bundle");
  console.log("bundling…");
  run(["remotion", "bundle", entry, `--out-dir=${serve}`, "--log=error"]);
}
// how many samples does the comp have?
const listing = execFileSync(npx, ["remotion", "compositions", serve].map(q), { shell: process.platform === "win32", maxBuffer: 1 << 26 }).toString();
const row = listing.split(String.fromCharCode(10)).map((l) => l.trim().split(/\s+/)).find((c) => c[0] === comp);
const meta = row ? { id: comp, durationInFrames: Number(row[3]) } : null;
if (!meta) throw new Error(`composition ${comp} not found`);
const f0 = Math.max(0, Math.round(FROM / STEP));
const f1 = Math.min(meta.durationInFrames - 1, Number.isFinite(TO) ? Math.round(TO / STEP) : meta.durationInFrames - 1);
console.log(`${comp}: samples ${f0}–${f1} (${(f0 * STEP).toFixed(2)}–${(f1 * STEP).toFixed(2)} s), ${W}×${H}`);

const LAYERS = ["cast", "overlay", "props", "all"];
const readRgb = (dir) => {
  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".png")).sort();
  const pattern = files[0].replace(/\d+(?=\.png$)/, (d) => `%0${d.length}d`);
  const startNum = Number(files[0].match(/(\d+)\.png$/)[1]);
  const raw = execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-start_number", String(startNum), "-i", path.join(dir, pattern), "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], { maxBuffer: 2 ** 30 });
  return { raw, n: files.length };
};

const flags = []; // {t, rule, where, frame(global), px: [indices]}
const sheetFrames = new Map(); // global frame -> {rgb, red:Set}
const held = [];
const castEdge = []; // per sample: cut-at-edge boxes (for R5)
let prevMask = null;
let warnNonGrey = 0;
let warnAt = [];

const comps = (mask) => {
  // connected components (4-neighbour) → [{x0,y0,x1,y1,n}]
  const lab = new Int32Array(W * H).fill(-1);
  const out = [];
  const st = [];
  for (let i = 0; i < W * H; i++) {
    if (!mask[i] || lab[i] >= 0) continue;
    const c = { x0: W, y0: H, x1: 0, y1: 0, n: 0, id: out.length };
    lab[i] = c.id;
    st.push(i);
    while (st.length) {
      const k = st.pop();
      const x = k % W;
      const y = (k / W) | 0;
      c.n++;
      if (x < c.x0) c.x0 = x;
      if (x > c.x1) c.x1 = x;
      if (y < c.y0) c.y0 = y;
      if (y > c.y1) c.y1 = y;
      for (const nb of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, y > 0 ? k - W : -1, y < H - 1 ? k + W : -1]) {
        if (nb >= 0 && mask[nb] && lab[nb] < 0) {
          lab[nb] = c.id;
          st.push(nb);
        }
      }
    }
    if (c.n >= 6) out.push(c);
  }
  return { out, lab };
};
const box = (idx) => {
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (const i of idx) {
    const x = i % W;
    const y = (i / W) | 0;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  return [x0, y0, x1, y1];
};
const near = (a, b, pad = 12) => a && b && a[0] <= b[2] + pad && b[0] <= a[2] + pad && a[1] <= b[3] + pad && b[1] <= a[3] + pad;
const bbox = (idx) => {
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (const i of idx) {
    const x = i % W;
    const y = (i / W) | 0;
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y);
  }
  const s = 1 / SCALE;
  return `${Math.round(x0 * s)}–${Math.round(x1 * s)} × ${Math.round(y0 * s)}–${Math.round(y1 * s)}`;
};

for (let c0 = f0; c0 <= f1; c0 += CHUNK) {
  const c1 = Math.min(f1, c0 + CHUNK - 1);
  // one extra sample either side for the held test
  const r0 = Math.max(0, c0 - 1);
  const r1 = Math.min(meta.durationInFrames - 1, c1 + 1);
  const data = {};
  for (const L of LAYERS) {
    const dir = path.join(tmp, `${L}-${c0}`);
    console.log(`  render ${L} ${r0}–${r1}`);
    run(["remotion", "render", serve, comp, dir, "--sequence", "--image-format=png", `--scale=${SCALE}`, `--frames=${r0}-${r1}`, "--gl=angle", "--log=error", `--props=${JSON.stringify({ qaLayer: L, start: 0, step: STEP })}`]);
    data[L] = readRgb(dir);
    fs.rmSync(dir, { recursive: true, force: true });
  }
  const N = data.all.n;
  const px = (L, f, i) => data[L].raw[(f * W * H + i) * 3];
  const masks = [];
  for (let f = 0; f < N; f++) {
    const m = { cast: new Uint8Array(W * H), ov: new Uint8Array(W * H), ov2: new Uint8Array(W * H), props: new Uint8Array(W * H) };
    for (let i = 0; i < W * H; i++) {
      for (const [L, key] of [["cast", "cast"], ["props", "props"], ["overlay", "ov"]]) {
        const o = (f * W * H + i) * 3;
        const r = data[L].raw[o], g = data[L].raw[o + 1], b = data[L].raw[o + 2];
        if (Math.max(r, g, b) < 40) continue;
        if (Math.abs(r - g) > 14 || Math.abs(g - b) > 14) {
          warnNonGrey++;
          continue;
        }
        if (key === "ov") {
          if (r > 60) m.ov[i] = 1;
          if (r > 168) m.ov2[i] = 1;
        } else m[key][i] = 1;
      }
    }
    masks.push(m);
  }
  for (let f = 0; f < N; f++) {
    const g = r0 + f;
    if (g < c0 || g > c1) continue;
    const t = +(g * STEP).toFixed(2);
    const m = masks[f];
    // held?
    const both = (mm) => {
      const u = new Uint8Array(W * H);
      for (let i = 0; i < W * H; i++) u[i] = mm.cast[i] | mm.props[i];
      return u;
    };
    const cur = both(m);
    const diff = (a, b) => {
      let d = 0, u = 0;
      for (let i = 0; i < W * H; i++) {
        if (a[i] | b[i]) u++;
        if (a[i] !== b[i]) d++;
      }
      return u ? d / u : 0;
    };
    const prv = f > 0 ? both(masks[f - 1]) : cur;
    const nxt = f < N - 1 ? both(masks[f + 1]) : cur;
    const isHeld = diff(cur, prv) < 0.12 && diff(cur, nxt) < 0.12;
    held.push({ g, t, isHeld });
    const add = (rule, idx, where) => {
      flags.push({ t, rule, where, frame: g, bb: box(idx) });
      if (!sheetFrames.has(g)) sheetFrames.set(g, { rgb: data.all.raw.subarray(f * W * H * 3, (f + 1) * W * H * 3), red: new Set(), rules: new Set() });
      const s = sheetFrames.get(g);
      for (const i of idx) s.red.add(i);
      s.rules.add(rule);
    };
    // R1
    const { out: blobs, lab } = comps(m.cast);
    const head = [], body = [];
    for (let i = 0; i < W * H; i++) {
      if (!(m.ov[i] && m.cast[i])) continue;
      const id = lab[i];
      const b = blobs.find((c) => c.id === id);
      const y = (i / W) | 0;
      if (b && y <= b.y0 + (b.y1 - b.y0) * 0.3) head.push(i);
      else body.push(i);
    }
    if (head.length >= 1) add("R1-head", head, `text/card on a HEAD at ${bbox(head)}`);
    if (body.length >= 3) add("R1", body, `text/card on a character at ${bbox(body)}`);
    // R2
    const tt = [];
    for (let i = 0; i < W * H; i++) if (m.ov2[i]) tt.push(i);
    if (tt.length >= 3) add("R2", tt, `overlay on overlay at ${bbox(tt)}`);
    // R3
    const op = [];
    for (let i = 0; i < W * H; i++) if (m.ov[i] && m.props[i]) op.push(i);
    if (op.length > 40) add("R3", op, `overlay on a prop at ${bbox(op)}`);
    // R4 + R5 (held only)
    if (isHeld) {
      const near = [];
      const cut = [];
      for (let y = 0; y < H; y++)
        for (let x = 0; x < W; x++) {
          const d = Math.min(x, y, W - 1 - x, H - 1 - y);
          if (d >= EDGE) continue;
          const i = y * W + x;
          if (m.ov[i] || m.cast[i] || m.props[i]) near.push(i);
          if (d <= 0 && (m.cast[i] || m.props[i])) cut.push(i);
        }
      // one event per frame side, so a low caption and a prop at the right edge stay separate
      const sides = { left: [], right: [], top: [], bottom: [] };
      for (const i of near) {
        const x = i % W;
        const y = (i / W) | 0;
        const d = { left: x, right: W - 1 - x, top: y, bottom: H - 1 - y };
        const side = Object.keys(d).reduce((a, b) => (d[a] <= d[b] ? a : b));
        sides[side].push(i);
      }
      for (const [side, idx] of Object.entries(sides)) if (idx.length >= 3) add("R4", idx, `within 60 px of the ${side} edge (held) at ${bbox(idx)}`);
      castEdge.push({ g, t, cut: cut.length >= 3 ? cut : null });
    } else castEdge.push({ g, t, cut: null });
  }
  if (warnNonGrey) warnAt.push(`${(c0 * STEP).toFixed(1)}–${(c1 * STEP).toFixed(1)} s: ${warnNonGrey}`);
  warnNonGrey = 0;
}

// R5: cut at the edge for > 1 s (consecutive held samples)
let runStart = -1;
for (let k = 0; k <= castEdge.length; k++) {
  const e = castEdge[k];
  if (e && e.cut) {
    if (runStart < 0) runStart = k;
    continue;
  }
  if (runStart >= 0) {
    const a = castEdge[runStart];
    const b = castEdge[k - 1];
    if (b.t - a.t >= 1) {
      const mid = castEdge[Math.floor((runStart + k - 1) / 2)];
      flags.push({ t: a.t, rule: "R5", where: `character/prop cut by the frame edge ${a.t}–${b.t} s at ${bbox(mid.cut)}`, frame: mid.g, bb: box(mid.cut) });
    }
    runStart = -1;
  }
}

// group: same rule within 0.6 s = one event
flags.sort((a, b) => a.t - b.t || a.rule.localeCompare(b.rule));
const events = [];
for (const f of flags) {
  // same rule, same place (boxes touch), within 0.6 s = one event
  const last = [...events].reverse().find((e) => e.rule === f.rule && f.t - e.t1 <= 0.6 && near(e.bb, f.bb));
  if (last) {
    last.t1 = f.t;
    last.n++;
  } else events.push({ rule: f.rule, t0: f.t, t1: f.t, where: f.where, frame: f.frame, n: 1, bb: f.bb });
}
// no duplicates: the same problem is reported once — R5 (cut by the edge) absorbs R4 (near the edge) at the same place
// and time, and R1-head absorbs R1 (body) for the same card
const dup = (a, b) => a.t0 <= b.t1 + 0.6 && b.t0 <= a.t1 + 0.6 && near(a.bb, b.bb);
for (const [strong, weak] of [["R5", "R4"], ["R1-head", "R1"]]) {
  for (let k = events.length - 1; k >= 0; k--) {
    if (events[k].rule === weak && events.some((e) => e.rule === strong && dup(e, events[k]))) events.splice(k, 1);
  }
}
events.sort((a, b) => a.t0 - b.t0);
const mmss = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, "0")}`;
const lines = events.map((e) => `${mmss(e.t0)}${e.t1 > e.t0 ? `–${mmss(e.t1)}` : ""}  ${e.rule.padEnd(7)} ${e.where}`);
const heldN = held.filter((h) => h.isHeld).length;
const head = [
  `layout-qa ${comp} ${(f0 * STEP).toFixed(2)}–${(f1 * STEP).toFixed(2)} s · ${held.length} samples (${heldN} held) · step ${STEP} s · ${W}×${H}`,
  `events: ${events.length} (R1-head ${events.filter((e) => e.rule === "R1-head").length}, R1 ${events.filter((e) => e.rule === "R1").length}, R2 ${events.filter((e) => e.rule === "R2").length}, R3 ${events.filter((e) => e.rule === "R3").length}, R4 ${events.filter((e) => e.rule === "R4").length}, R5 ${events.filter((e) => e.rule === "R5").length})`,
  warnAt.length ? `W  non-grey pixels in QA layers (unlayered drawing): ${warnAt.join(" · ")}` : "W  none (every drawn pixel belongs to a QA layer)",
];
fs.writeFileSync(path.join(outDir, "flags.txt"), [...head, "", ...lines].join("\n") + "\n");
fs.writeFileSync(path.join(outDir, "flags.json"), JSON.stringify({ head, events }, null, 1));

// contact sheets: one tile per event (its frame), offending pixels painted red
const tiles = events.map((e) => ({ e, s: sheetFrames.get(e.frame) })).filter((x) => x.s);
const COLS = 4;
const PER = 24;
for (let p = 0; p * PER < tiles.length; p++) {
  const part = tiles.slice(p * PER, (p + 1) * PER);
  const rows = Math.ceil(part.length / COLS);
  const img = Buffer.alloc(W * COLS * H * rows * 3, 255);
  part.forEach(({ s }, k) => {
    const ox = (k % COLS) * W;
    const oy = Math.floor(k / COLS) * H;
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = y * W + x;
        const o = ((oy + y) * W * COLS + ox + x) * 3;
        let r = s.rgb[i * 3], g = s.rgb[i * 3 + 1], b = s.rgb[i * 3 + 2];
        if (s.red.has(i)) {
          r = 255;
          g = Math.round(g * 0.25);
          b = Math.round(b * 0.25);
        }
        img[o] = r; img[o + 1] = g; img[o + 2] = b;
      }
    // tile border
    for (let x = 0; x < W; x++) for (const y of [0, H - 1]) img.fill(0, ((oy + y) * W * COLS + ox + x) * 3, ((oy + y) * W * COLS + ox + x) * 3 + 3);
  });
  const raw = path.join(tmp, `sheet-${p}.raw`);
  fs.writeFileSync(raw, img);
  const labels = part.map(({ e }, k) => `drawtext=fontfile='C\\:/Windows/Fonts/arial.ttf':text='${mmss(e.t0).replace(/:/g, "\\:")} ${e.rule}':x=${(k % COLS) * W + 6}:y=${Math.floor(k / COLS) * H + 6}:fontsize=16:fontcolor=white:box=1:boxcolor=black@0.6`).join(",");
  execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", `${W * COLS}x${H * rows}`, "-i", raw, "-vf", labels || "null", "-frames:v", "1", path.join(outDir, `sheet-${String(p + 1).padStart(2, "0")}.png`)]);
}
fs.rmSync(tmp, { recursive: true, force: true });
console.log(head.join("\n"));
console.log(`→ ${path.join(outDir, "flags.txt")}${tiles.length ? ` + ${Math.ceil(tiles.length / PER)} sheet(s)` : ""}`);
