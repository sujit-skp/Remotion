// Per-word timings from an SRT (line-level timings) + the voiceover audio.
// Spreads each SRT line over its words, then snaps phrase boundaries to real pauses
// found with ffmpeg silencedetect (punctuation-ended words win).
//
// usage: node scripts/align-words.cjs <timestamps.srt> <voice.wav> <outDir>
// writes <outDir>/words.txt ("start word" per line) and <outDir>/sentences.txt ("start-end sentence")
const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const [srtPath, wavPath, outDir] = process.argv.slice(2);
if (!srtPath || !wavPath || !outDir) {
  console.error("usage: node scripts/align-words.cjs <timestamps.srt> <voice.wav> <outDir>");
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

// 1. Pauses in the audio
const r = spawnSync("ffmpeg", ["-hide_banner", "-i", wavPath, "-af", "silencedetect=noise=-40dB:d=0.2", "-f", "null", "-"], { encoding: "utf8" });
if (r.error) {
  console.error("ffmpeg not found on PATH (install a full build, e.g. `winget install Gyan.FFmpeg`)");
  process.exit(1);
}
const log = r.stderr || "";
const starts = [...log.matchAll(/silence_start: ([0-9.]+)/g)].map((m) => +m[1]);
const ends = [...log.matchAll(/silence_end: ([0-9.]+)/g)].map((m) => +m[1]);
const sil = starts.map((s, i) => [s, ends[i] ?? s]);

// 2. Words, spread evenly (by length) over each SRT line
const toS = (t) => {
  const [h, m, s] = t.replace(",", ".").split(":");
  return +h * 3600 + +m * 60 + +s;
};
const W = [];
for (const b of fs.readFileSync(srtPath, "utf8").replace(/\r/g, "").trim().split(/\n\n+/)) {
  const l = b.split("\n");
  if (l.length < 3 || !l[1].includes("-->")) continue;
  const [a, z] = l[1].split(" --> ").map(toS);
  const words = l.slice(2).join(" ").replace(/([?.!,])(?=[A-Za-z])/g, "$1 ").split(/\s+/).filter(Boolean);
  const tot = words.reduce((p, w) => p + w.length + 1, 0);
  let acc = 0;
  for (const w of words) {
    const s = a + ((z - a) * acc) / tot;
    acc += w.length + 1;
    W.push({ w, s, e: a + ((z - a) * acc) / tot, len: w.length + 1 });
  }
}

// 3. Snap word gaps to pauses
const used = new Set();
const anchors = [];
for (const [ss, se] of sil) {
  let best = -1;
  let bd = 1e9;
  for (let i = 0; i < W.length - 1; i++) {
    if (used.has(i)) continue;
    const d = Math.abs(W[i].e - ss) - (/[.?!,]$/.test(W[i].w) ? 1.2 : 0);
    if (d < bd) {
      bd = d;
      best = i;
    }
  }
  if (best >= 0 && Math.abs(W[best].e - ss) < 1.6) {
    used.add(best);
    anchors.push([best, ss, se]);
  }
}
anchors.sort((p, q) => p[0] - q[0]);
const A = [];
for (const x of anchors) if (!A.length || (x[0] > A[A.length - 1][0] && x[1] > A[A.length - 1][2])) A.push(x);
const seg = (i0, i1, t0, t1) => {
  const tot = W.slice(i0, i1 + 1).reduce((p, c) => p + c.len, 0);
  let acc = 0;
  for (let i = i0; i <= i1; i++) {
    W[i].s = t0 + ((t1 - t0) * acc) / tot;
    acc += W[i].len;
    W[i].e = t0 + ((t1 - t0) * acc) / tot;
  }
};
let prevIdx = 0;
let prevT = W.length ? W[0].s : 0;
for (const [i, ss, se] of A) {
  seg(prevIdx, i, prevT, ss);
  prevIdx = i + 1;
  prevT = se;
}
if (W.length) seg(prevIdx, W.length - 1, prevT, W[W.length - 1].e);

// 4. Output
fs.writeFileSync(path.join(outDir, "words.txt"), W.map((x) => `${x.s.toFixed(2)} ${x.w}`).join("\n"));
const out = [];
let cur = [];
let st = null;
for (const x of W) {
  if (st === null) st = x.s;
  cur.push(x.w);
  if (/[.?!]$/.test(x.w)) {
    out.push(`${st.toFixed(2)}-${x.e.toFixed(2)} ${cur.join(" ")}`);
    cur = [];
    st = null;
  }
}
if (cur.length) out.push(`${st.toFixed(2)} ${cur.join(" ")}`);
fs.writeFileSync(path.join(outDir, "sentences.txt"), out.join("\n"));
console.log(`${W.length} words, ${out.length} sentences, ${A.length} pauses used -> ${outDir}`);
