// Story 11 v2: the host (Trump) live, driven by the voiceover. Mouth moves only while the NARRATOR speaks (skit voices
// excluded). v2 lip sync (user, 2026-11-16: "make the host mouth feel like syncing the words, not just open and close"):
// each narrator word is split into letter units (digraphs like "oo", "ee", "th", "sh" first), vowels get more time than
// consonants, and every unit maps to a mouth shape (viseme): open "ah", wide "ee" with teeth, round "oh"/"oo", closed
// m/b/p, lip-on-teeth f/v, teeth for s/t/d/n…; shapes blend into each other. He never winks in v2 (user), blinks every
// few seconds, is ×0.75 of v1's size and always rimmed for the dark sets.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Host, HostProps } from "../../core/Host";
import { Rim } from "./cast";
import data from "./voiceover.json";

/** v2: host size relative to v1 (user: smaller, then "a little smaller" again). */
export const HOST_V2_SCALE = 0.75;

type W = {
  readonly word: string;
  readonly start: number;
  readonly end: number;
  readonly speaker?: string;
};
const NARR: readonly W[] = (data as { words: W[] }).words.filter((w) => !w.speaker || w.speaker === "NARRATOR");

type Shape = { readonly rx: number; readonly ry: number; readonly teeth: number };
const SH: Record<string, Shape> = {
  A: { rx: 12, ry: 12, teeth: 0 }, // a, ah
  E: { rx: 15, ry: 6, teeth: 1 }, // ee, i, y
  O: { rx: 8.5, ry: 10.5, teeth: 0 }, // o, ou, ow
  U: { rx: 6.5, ry: 7, teeth: 0 }, // oo, u, w
  M: { rx: 11, ry: 1, teeth: 0 }, // m b p (lips closed)
  F: { rx: 11, ry: 4, teeth: 1 }, // f v
  S: { rx: 12, ry: 4.6, teeth: 1 }, // s z t d n c k g x j sh ch th
  L: { rx: 10.5, ry: 7.5, teeth: 0.35 }, // l r h
  X: { rx: 11, ry: 8, teeth: 0.3 }, // fallback (digits etc.)
};
const DIGRAPH: Record<string, string> = { oo: "U", ou: "O", ow: "O", ee: "E", ea: "E", ai: "E", ay: "E", th: "S", sh: "S", ch: "S", ph: "F", wh: "U", qu: "U", ng: "S" };
const LETTER = (c: string): string =>
  "a".includes(c) ? "A" : "ei".includes(c) || c === "y" ? "E" : c === "o" ? "O" : "uw".includes(c) ? "U" : "mbp".includes(c) ? "M" : "fv".includes(c) ? "F" : "lrh".includes(c) ? "L" : /[a-z]/.test(c) ? "S" : "X";
const VOWELISH = new Set(["A", "E", "O", "U"]);

/** Viseme units of a word with their relative weights (vowels last longer). */
const unitsOf = (word: string): readonly { readonly v: string; readonly wt: number }[] => {
  const s = word.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (!s || /^[0-9]+$/.test(s)) return [{ v: "X", wt: 1 }, { v: "A", wt: 1.4 }, { v: "S", wt: 1 }, { v: "E", wt: 1.4 }];
  const out: { v: string; wt: number }[] = [];
  for (let i = 0; i < s.length; ) {
    const d = DIGRAPH[s.slice(i, i + 2)];
    const v = d ?? LETTER(s[i]);
    i += d ? 2 : 1;
    // silent trailing "e" and doubled letters don't get their own mouth move
    if (i === s.length && s[i - 1] === "e" && !d && out.length > 1) continue;
    if (out.length && out[out.length - 1].v === v) {
      out[out.length - 1].wt += 0.4;
      continue;
    }
    out.push({ v, wt: VOWELISH.has(v) ? 1.6 : 1 });
  }
  return out;
};
const UNITS = NARR.map((w) => unitsOf(w.word));

const wordIndexAt = (now: number) => {
  let lo = 0;
  let hi = NARR.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (NARR[mid].start <= now) lo = mid;
    else hi = mid - 1;
  }
  return lo;
};

/** 0–1: is the narrator speaking at `now` (kept for callers that only need open/closed). */
export const talkAt = (now: number): number => {
  const w = NARR[wordIndexAt(now)];
  return !w || now < w.start || now > w.end + 0.04 ? 0 : 1;
};

const mix = (a: Shape, b: Shape, k: number): Shape => ({ rx: a.rx + (b.rx - a.rx) * k, ry: a.ry + (b.ry - a.ry) * k, teeth: a.teeth + (b.teeth - a.teeth) * k });
const REST: Shape = { rx: 10, ry: 1, teeth: 0 };

/** Mouth shape at `now`, or null when silent. */
export const mouthAt = (now: number): Shape | null => {
  const i = wordIndexAt(now);
  const w = NARR[i];
  if (!w || now < w.start || now > w.end + 0.04) return null;
  const units = UNITS[i];
  const total = units.reduce((a, u) => a + u.wt, 0);
  const pos = (Math.min(now, w.end) - w.start) / Math.max(0.05, w.end - w.start);
  let acc = 0;
  for (let k = 0; k < units.length; k++) {
    const a = acc / total;
    acc += units[k].wt;
    const b = acc / total;
    if (pos <= b || k === units.length - 1) {
      const into = (pos - a) / Math.max(0.001, b - a);
      const prev = k === 0 ? REST : SH[units[k - 1].v];
      const cur = SH[units[k].v];
      // blend over the first 40 % of the unit, so shapes flow instead of snapping
      const blend = Math.min(1, into / 0.4);
      const e = blend * blend * (3 - 2 * blend);
      const m = mix(prev, cur, e);
      // close a little towards the word end
      return now > w.end ? mix(m, REST, Math.min(1, (now - w.end) / 0.04)) : m;
    }
  }
  return null;
};

export const HostLive: React.FC<
  Omit<HostProps, "talk" | "blink" | "mouthShape"> & {
    readonly now: number;
    readonly mute?: boolean;
    /** v1 option; v2 always rims. */
    readonly rim?: boolean;
  }
> = ({ now, mute, scale = 1, mood, ...rest }) => {
  const { rim, ...p } = rest;
  void rim;
  const frame = useCurrentFrame();
  const m = mute ? null : mouthAt(now);
  return (
    <Rim r={2.6}>
      <Host
        {...p}
        mood={mood === "wink" ? "happy" : mood}
        scale={scale * HOST_V2_SCALE}
        talk={m ? 1 : 0}
        mouthShape={m ?? undefined}
        blink={frame % 113 < 4}
      />
    </Rim>
  );
};
