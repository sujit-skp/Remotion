// Story 10 background music (copied from Story 09) (Story 07/08 way). The full-length bed is pre-mixed by
// Stories/09…/scripts/build-bgm.py (zones from bgm-zones.txt, skits silent); here it only ducks under the voice:
// UNDER while anyone speaks, PAUSE in gaps (rising over 0.6 s). Speech spans come from the voiceover words.
import React from "react";
import { Audio, staticFile } from "remotion";
import { FPS } from "../ExtremeWealth/lib/theme";
import { WORDS } from "./lib/words";
import { BGM } from "./voice";

// promo-reel ducking (user, 2026-10-30): ~10 dB dip under every spoken word, back up in the pauses
const UNDER = 0.1;
const PAUSE = 0.32;
const SPANS: readonly (readonly [number, number])[] = WORDS.reduce<[number, number][]>((acc, w) => {
  const last = acc[acc.length - 1];
  if (last && w.start - last[1] < 0.3) last[1] = Math.max(last[1], w.end);
  else acc.push([w.start, w.end]);
  return acc;
}, []);

export const musicLevel = (t: number) => {
  let lo = 0;
  let hi = SPANS.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (SPANS[mid][0] <= t) lo = mid;
    else hi = mid - 1;
  }
  const [a, b] = SPANS[lo];
  const next = SPANS[lo + 1];
  const d = t >= a && t <= b ? 0 : Math.min(t < a ? a - t : t - b, next ? Math.max(0, next[0] - t) : 9);
  return UNDER + Math.min(1, d / 0.6) * (PAUSE - UNDER);
};

const f = (sec: number) => Math.round(sec * FPS);
export const Music: React.FC<{ readonly start: number; readonly end: number }> = ({ start, end }) => (
  <Audio src={staticFile(BGM)} trimBefore={f(start)} trimAfter={f(end)} volume={(fr) => musicLevel(start + fr / FPS)} />
);
