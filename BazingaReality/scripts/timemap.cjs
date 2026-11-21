// Builds a time map from a new voiceover to an old one, so scenes timed to the old voice play in
// sync with the new one. Words are aligned (longest common subsequence on normalised words); runs of
// >= MIN_RUN matching words become anchors, and every matched word start is a piecewise-linear point.
//
//   node scripts/timemap.cjs <old voiceover.json> <new voiceover.json> <out timemap-data.json>
//
// Output segments [n0, n1, o0, o1]: new time n0..n1 plays old time o0..o1. o0 = null marks a NEW
// stretch (words with no old counterpart): it needs its own scene. Old stretches that no segment
// covers were cut. Also prints a table of the NEW and CUT stretches.
const fs = require("fs");

const MIN_RUN = 3;
const [oldPath, newPath, outPath] = process.argv.slice(2);
if (!outPath) {
  console.error("usage: node scripts/timemap.cjs <old.json> <new.json> <out.json>");
  process.exit(1);
}
const load = (p) => JSON.parse(fs.readFileSync(p, "utf8")).words;
const norm = (w) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
const A = load(oldPath);
const B = load(newPath);
const a = A.map((w) => norm(w.word));
const b = B.map((w) => norm(w.word));

// LCS table (old x new); ~1.7k x 1.7k words is a few million cells
const n = a.length;
const m = b.length;
const dp = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
for (let i = n - 1; i >= 0; i--) {
  for (let j = m - 1; j >= 0; j--) {
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  }
}
const pairs = [];
for (let i = 0, j = 0; i < n && j < m; ) {
  if (a[i] === b[j]) {
    pairs.push([i, j]);
    i++;
    j++;
  } else if (dp[i + 1][j] >= dp[i][j + 1]) i++;
  else j++;
}

// Group into runs of consecutive matches; short runs are coincidences ("the", "you") and are dropped
const runs = [];
for (const p of pairs) {
  const r = runs[runs.length - 1];
  if (r && p[0] === r[r.length - 1][0] + 1 && p[1] === r[r.length - 1][1] + 1) r.push(p);
  else runs.push([p]);
}
const kept = runs.filter((r) => r.length >= MIN_RUN);
// Grow each run over equal neighbours the LCS gave away to a coincidence elsewhere
// (e.g. "trick" in a new teaser line stealing the match from "Trick number two")
kept.forEach((r, k) => {
  const prev = kept[k - 1];
  const next = kept[k + 1];
  while (true) {
    const [i, j] = r[0];
    if (i === 0 || j === 0 || a[i - 1] !== b[j - 1]) break;
    if (prev && (i - 1 <= prev[prev.length - 1][0] || j - 1 <= prev[prev.length - 1][1])) break;
    r.unshift([i - 1, j - 1]);
  }
  while (true) {
    const [i, j] = r[r.length - 1];
    if (i + 1 >= n || j + 1 >= m || a[i + 1] !== b[j + 1]) break;
    if (next && (i + 1 >= next[0][0] || j + 1 >= next[0][1])) break;
    r.push([i + 1, j + 1]);
  }
});
// A short reworded bit ("So", "willpower,") stretches the old animation over it instead of a new scene
const BRIDGE = 2.5;

const round = (x) => Math.round(x * 1000) / 1000;
const segs = [];
const push = (n0, n1, o0, o1) => {
  if (n1 - n0 > 1e-4) segs.push([round(n0), round(n1), o0 === null ? null : round(o0), o1 === null ? null : round(o1)]);
};
const newList = [];
const cutList = [];
const text = (W, i0, i1) => W.slice(i0, i1).map((w) => w.word).join(" ");

// Before the first anchor
const first = kept[0][0];
if (first[1] > 0) {
  push(0, B[first[1]].start, null, null);
  newList.push([0, B[first[1]].start, text(B, 0, first[1])]);
} else push(0, B[0].start, Math.max(0, A[first[0]].start - B[0].start), A[first[0]].start);
if (first[0] > 0) cutList.push([0, A[first[0]].start, text(A, 0, first[0])]);

kept.forEach((run, k) => {
  // Inside a run: each matched word start is a point
  for (let x = 0; x < run.length - 1; x++) {
    const [i, j] = run[x];
    const [i2, j2] = run[x + 1];
    push(B[j].start, B[j2].start, A[i].start, A[i2].start);
  }
  const [iL, jL] = run[run.length - 1];
  const nEnd = B[jL].end;
  const oEnd = A[iL].end;
  push(B[jL].start, nEnd, A[iL].start, oEnd);
  const next = kept[k + 1];
  if (!next) {
    // Tail after the last anchor: carry on 1:1
    const nTail = B[B.length - 1].end + 5;
    push(nEnd, nTail, oEnd, oEnd + (nTail - nEnd));
    if (jL < B.length - 1) newList.push([nEnd, B[B.length - 1].end, text(B, jL + 1, B.length)]);
    if (iL < A.length - 1) cutList.push([oEnd, A[A.length - 1].end, text(A, iL + 1, A.length)]);
    return;
  }
  const [iN, jN] = next[0];
  const nNext = B[jN].start;
  const oNext = A[iN].start;
  const newWords = jN > jL + 1;
  const cutWords = iN > iL + 1;
  if (newWords && nNext - nEnd < BRIDGE) {
    push(nEnd, nNext, oEnd, oNext);
  } else if (newWords) {
    push(nEnd, nNext, null, null);
    newList.push([nEnd, nNext, text(B, jL + 1, jN)]);
  } else if (cutWords) {
    // keep the old pause after the run, then jump over the cut words
    push(nEnd, nNext, oEnd, Math.min(oNext, oEnd + (nNext - nEnd)));
  } else push(nEnd, nNext, oEnd, oNext);
  if (cutWords && !(newWords && nNext - nEnd < BRIDGE)) cutList.push([oEnd, oNext, text(A, iL + 1, iN)]);
});

fs.writeFileSync(outPath, JSON.stringify({ old: oldPath.split(/[\\/]/).pop(), new: newPath.split(/[\\/]/).pop(), segs }) + "\n");

const t = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(2).padStart(5, "0")}`;
console.log(`${pairs.length} words matched, ${kept.length} anchor runs, ${segs.length} segments -> ${outPath}`);
console.log(`\nNEW (needs its own scene), in new time:`);
for (const [s, e, w] of newList) console.log(`  ${t(s)} - ${t(e)}  (${(e - s).toFixed(1)} s)  ${w}`);
console.log(`\nCUT (skipped by the map), in old time:`);
for (const [s, e, w] of cutList) console.log(`  ${t(s)} - ${t(e)}  (${(e - s).toFixed(1)} s)  ${w}`);
