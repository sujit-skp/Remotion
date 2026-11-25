// Compositions for Story 13 "Psychology of Emotional Detachment" (comps ED-). Code is organised by act (hook.tsx,
// ch1.tsx … ch6.tsx); the parts are time windows (~2.5–3 min) cut in the middle of a sentence-end pause, picked
// automatically below (the longest pause within ±25 s of every 165 s). A scene that spans a part boundary plays in both
// parts, so every join is continuous. No music bed (channel rule).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CH1_SCENES, CH1_SFX } from "./ch1";
import { CH2_SCENES, CH2_SFX } from "./ch2";
import { CH3_SCENES, CH3_SFX } from "./ch3";
import { CH4_SCENES, CH4_SFX } from "./ch4";
import { CH5_SCENES, CH5_SFX } from "./ch5";
import { CH6_SCENES, CH6_SFX, FILM_END } from "./ch6";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { WORDS } from "./lib/words";
import { rotate13 } from "./sfx";
import { VOICE } from "./voice";

const PART_LEN = 165;
/** Middle of the longest sentence-end pause within ±25 s of each multiple of PART_LEN. */
export const PART_ENDS: readonly number[] = (() => {
  const gaps: { at: number; len: number }[] = [];
  for (let i = 0; i + 1 < WORDS.length; i++) {
    if (!/[.?!]["”]?$/.test(WORDS[i].word)) continue;
    const len = WORDS[i + 1].start - WORDS[i].end;
    if (len >= 0.3) gaps.push({ at: (WORDS[i].end + WORDS[i + 1].start) / 2, len });
  }
  const out: number[] = [];
  for (let k = PART_LEN; k < FILM_END - 90; k += PART_LEN) {
    const near = gaps.filter((g) => Math.abs(g.at - k) <= 25);
    if (near.length === 0) continue;
    near.sort((a, b) => b.len - a.len || Math.abs(a.at - k) - Math.abs(b.at - k));
    out.push(Math.round(near[0].at * 30) / 30);
  }
  return out;
})();
export { FILM_END };

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES];
const STORY_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX];
// Density helper (channel: a light cue every ~1.5–2 s, each on an on-screen event): a sentence start with no cue within
// ±1.1 s (and a clause pause after a comma) gets a light pop-small / click (both 8–9-file families, rotated story-wide).
const FILLER: SfxCue[] = (() => {
  const out: SfxCue[] = [];
  WORDS.forEach((w, i) => {
    const prev = WORDS[i - 1];
    const sentence = i === 0 || (/[.?!]["”]?$/.test(prev.word) && w.start - prev.end >= 0.25);
    const clause = i > 0 && /[,;:]$/.test(prev.word) && w.start - prev.end >= 0.15;
    if (!sentence && !clause) return;
    if ([...STORY_SFX, ...out].some((c) => Math.abs(c.at - w.start) < 1.1)) return;
    out.push({ at: w.start, name: out.length % 2 ? "click" : "pop-small" });
  });
  return out;
})();
export const ALL_SFX = [...STORY_SFX, ...FILLER];
const SFX = rotate13(ALL_SFX);

// The film's last 2 s fade to black (picture here, in the last part; the join fades the audio with it).
const FadeOut: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const o = interpolate(frame, [durationInFrames - 2 * fps, durationInFrames - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ background: "#000", opacity: o }} />;
};

const part = (id: string, start: number, end: number, fade = false) => {
  const C: React.FC = () => (
    <AbsoluteFill>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
      {fade && <FadeOut />}
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};
const EDGES = [0, ...PART_ENDS, FILM_END];
export const ED_COMPS = [...EDGES.slice(0, -1).map((s, i) => part(`ED-Part${i + 1}`, s, EDGES[i + 1], i === EDGES.length - 2)), part("ED-Full", 0, FILM_END, true)];
