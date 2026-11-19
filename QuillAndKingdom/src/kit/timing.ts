// Pure timing for the film engine (no React, no Remotion) so node tools (shots.md, QA) can use it too.
import type { Shot } from "./film";

export interface Beat {
  i: number;
  ch: number;
  par: number;
  w0: number;
  start: number;
  end: number;
  text: string;
}
/** [start, end, word] per spoken word (word text used for lip-sync). */
export type Words = [number, number, string?][];
// ---------------------------------------------------------------- timing
const LEAD = 0.12; // cut a hair before the first word of the beat

export interface Planned {
  shot: Shot;
  from: number;
  to: number;
  ch: number;
  firstOfChapter: boolean;
}

export const planShots = (shots: Shot[], beats: Beat[], words: Words, total: number): Planned[] => {
  const starts = shots.map((s, i) => {
    if (i === 0) return 0;
    if (s.at !== undefined) return s.at;
    const b = beats[s.b];
    if (!b) throw new Error(`shot ${i}: no beat ${s.b}`);
    const t = s.w ? words[b.w0 + s.w][0] : b.start;
    return Math.max(0, t - LEAD);
  });
  for (let i = 1; i < starts.length; i++) {
    if (starts[i] <= starts[i - 1]) throw new Error(`shot ${i} (beat ${shots[i].b}) starts before shot ${i - 1}`);
  }
  let lastCh = -1;
  return shots.map((shot, i) => {
    const ch = beats[shot.b]?.ch ?? 0;
    const p = { shot, from: starts[i], to: i + 1 < starts.length ? starts[i + 1] : total, ch, firstOfChapter: ch !== lastCh };
    lastCh = ch;
    return p;
  });
};

/** Mouth opening 0–1 for the host at time `sec` (one open-close per ~syllable while a word is spoken). */
export const talkAt = (words: Words, sec: number) => {
  let lo = 0;
  let hi = words.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (words[m][1] < sec) lo = m + 1;
    else hi = m - 1;
  }
  const w = words[lo];
  if (!w || sec < w[0]) return 0;
  return 0.25 + 0.75 * Math.abs(Math.sin(((sec - w[0]) * Math.PI) / 0.16));
};

/** 1 while a word is being spoken (with a short release), else 0 — used to duck the music. */
export const speakingAt = (words: Words, sec: number) => {
  let lo = 0;
  let hi = words.length - 1;
  while (lo <= hi) {
    const m = (lo + hi) >> 1;
    if (words[m][1] < sec) lo = m + 1;
    else hi = m - 1;
  }
  const prev = words[lo - 1];
  const w = words[lo];
  const inWord = w && sec >= w[0] - 0.15;
  const tail = prev && sec - prev[1] < 0.45;
  return inWord || tail ? 1 : 0;
};

/** Duration share per shot type (VIDEO-RULES §2) and shot-length stats, for shots.md and the console. */
export const mixStats = (plan: Planned[]) => {
  const by: Record<string, number> = {};
  for (const p of plan) {
    const key = p.shot.kind === "map" ? (p.shot.flat ? "flat" : p.shot.host ? "mapHost" : "map") : p.shot.kind;
    by[key] = (by[key] ?? 0) + (p.to - p.from);
  }
  return by;
};

// ---------------------------------------------------------------- lip-sync (ported from the Bazinga host, Story 11 v2)
// Each word is split into letter units (digraphs like "oo", "ee", "th", "sh" first; vowels get more time) and each unit
// maps to a mouth shape (viseme): open "ah", wide "ee" with teeth, round "oh"/"oo", closed m/b/p, lip-on-teeth f/v,
// teeth for s/t/d/n…; shapes blend into each other. Numbers are spoken as words ("1147" → "eleven forty seven").
export type MouthShape = { readonly rx: number; readonly ry: number; readonly teeth: number };
const SH: Record<string, MouthShape> = {
  A: { rx: 12, ry: 12, teeth: 0 },
  E: { rx: 15, ry: 6, teeth: 1 },
  O: { rx: 8.5, ry: 10.5, teeth: 0 },
  U: { rx: 6.5, ry: 7, teeth: 0 },
  M: { rx: 11, ry: 1, teeth: 0 },
  F: { rx: 11, ry: 4, teeth: 1 },
  S: { rx: 12, ry: 4.6, teeth: 1 },
  L: { rx: 10.5, ry: 7.5, teeth: 0.35 },
  X: { rx: 11, ry: 8, teeth: 0.3 },
};
const REST: MouthShape = { rx: 10, ry: 1, teeth: 0 };
const DIGRAPH: Record<string, string> = { oo: "U", ou: "O", ow: "O", ee: "E", ea: "E", ai: "E", ay: "E", th: "S", sh: "S", ch: "S", ph: "F", wh: "U", qu: "U", ng: "S" };
const LETTER = (c: string) =>
  "a".includes(c) ? "A" : "ei".includes(c) || c === "y" ? "E" : c === "o" ? "O" : "uw".includes(c) ? "U" : "mbp".includes(c) ? "M" : "fv".includes(c) ? "F" : "lrh".includes(c) ? "L" : /[a-z]/.test(c) ? "S" : "X";
const VOWELISH = new Set(["A", "E", "O", "U"]);
const ONES = ["", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const say99 = (n: number) => (n < 20 ? ONES[n] : `${TENS[Math.floor(n / 10)]} ${ONES[n % 10]}`).trim();
const sayNum = (n: number): string => {
  if (n >= 1100 && n < 2000 && n % 100 !== 0) return `${say99(Math.floor(n / 100))} ${n % 100 < 10 ? "oh " : ""}${say99(n % 100)}`; // years
  if (n >= 1000) return `${sayNum(Math.floor(n / 1000))} thousand ${n % 1000 ? sayNum(n % 1000) : ""}`.trim();
  if (n >= 100) return `${ONES[Math.floor(n / 100)]} hundred ${n % 100 ? say99(n % 100) : ""}`.trim();
  return say99(n) || "zero";
};
const unitsOf = (word: string): { v: string; wt: number }[] => {
  let s = word.toLowerCase().replace(/,/g, "");
  s = s.replace(/\d+/g, (d) => " " + sayNum(Number(d)) + " ");
  s = s.replace(/[^a-z]/g, "");
  if (!s) return [{ v: "X", wt: 1 }];
  const out: { v: string; wt: number }[] = [];
  for (let i = 0; i < s.length; ) {
    const d = DIGRAPH[s.slice(i, i + 2)];
    const v = d ?? LETTER(s[i]);
    i += d ? 2 : 1;
    if (i === s.length && s[i - 1] === "e" && !d && out.length > 1) continue; // silent final e
    if (out.length && out[out.length - 1].v === v) {
      out[out.length - 1].wt += 0.4;
      continue;
    }
    out.push({ v, wt: VOWELISH.has(v) ? 1.6 : 1 });
  }
  return out;
};
const unitCache = new Map<number, { v: string; wt: number }[]>();
const mixShape = (a: MouthShape, b: MouthShape, k: number): MouthShape => ({ rx: a.rx + (b.rx - a.rx) * k, ry: a.ry + (b.ry - a.ry) * k, teeth: a.teeth + (b.teeth - a.teeth) * k });

/** The host's mouth shape at `sec`, or null while the narrator is silent. */
export const mouthAt = (words: Words, sec: number): MouthShape | null => {
  let lo = 0;
  let hi = words.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (words[mid][0] <= sec) lo = mid;
    else hi = mid - 1;
  }
  const w = words[lo];
  if (!w || sec < w[0] || sec > w[1] + 0.04) return null;
  let units = unitCache.get(lo);
  if (!units) {
    units = unitsOf(w[2] ?? "a");
    unitCache.set(lo, units);
  }
  const total = units.reduce((a, u) => a + u.wt, 0);
  const pos = (Math.min(sec, w[1]) - w[0]) / Math.max(0.05, w[1] - w[0]);
  let acc = 0;
  for (let k = 0; k < units.length; k++) {
    const a = acc / total;
    acc += units[k].wt;
    const b = acc / total;
    if (pos <= b || k === units.length - 1) {
      const into = (pos - a) / Math.max(0.001, b - a);
      const prev = k === 0 ? REST : SH[units[k - 1].v];
      const blend = Math.min(1, into / 0.4);
      const m = mixShape(prev, SH[units[k].v], blend * blend * (3 - 2 * blend));
      return sec > w[1] ? mixShape(m, REST, Math.min(1, (sec - w[1]) / 0.04)) : m;
    }
  }
  return null;
};
