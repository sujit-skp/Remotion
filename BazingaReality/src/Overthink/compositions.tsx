// Compositions for Story 12 "What Overthinking Does to Your Brain" (comps OT-). Code is organised by chapter (hook.tsx,
// ch1.tsx … ch8.tsx); the 8 parts are time windows cut in pauses (Stories/12 …/plan.md PARTS table). A scene that spans a
// part boundary plays in both parts, so every join is continuous. Music bed (user, 2026-11-20): music.tsx, ducked under the voice.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { CH1_SCENES, CH1_SFX } from "./ch1";
import { CH2_SCENES, CH2_SFX } from "./ch2";
import { CH3_SCENES, CH3_SFX } from "./ch3";
import { CH4_SCENES, CH4_SFX } from "./ch4";
import { CH5_SCENES, CH5_SFX } from "./ch5";
import { CH6_SCENES, CH6_SFX } from "./ch6";
import { CH7_SCENES, CH7_SFX } from "./ch7";
import { CH8_SCENES, CH8_SFX, FILM_END } from "./ch8";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { INSERT_SCENES, INSERT_SFX } from "./inserts";
import { rotate12 } from "./sfx";
import { VOICE } from "./voice";
import { Music } from "./music";
import { WORDS, at, endOf } from "./lib/words";
import { SfxCue } from "../ExtremeWealth/lib/sfx";

// Part ends: the middle of the pause after each part's last sentence.
const mid = (a: string, b: string, after = 0) => (endOf(a, after) + at(b, after)) / 2;
export const PART_ENDS = [
  mid("A wandering mind is an unhappy mind", "Here's how much we dislike"),
  mid("He has a question mark", "And there's a third hook"),
  mid("won't see us coming", "One fifty-five AM"),
  mid("drifted away from it", "Two years later, Wilson"),
  mid("experiment nobody would ever plan", "Two weeks before the Loma Prieta"),
  mid("Go in at nine, and listen", "Tool two"),
  mid("What's left of it. Go", "Nine AM. Noah knocks"),
] as const;
export { FILM_END };

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...CH8_SCENES, ...INSERT_SCENES];
const STORY_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...INSERT_SFX];
// Density helper (channel: a light cue every ~1.5–2 s, each on an on-screen event): every narrator sentence start is where
// that beat's label/prop pops (scenes key their pops to the first words), so a sentence start with no cue within ±1 s
// gets a light pop-small / click (both 8–9-file families, rotated story-wide).
const FILLER: SfxCue[] = (() => {
  const out: SfxCue[] = [];
  WORDS.forEach((w, i) => {
    const prev = WORDS[i - 1];
    const sentence = i === 0 || (/[.?!]["”]?$/.test(prev.word) && w.start - prev.end >= 0.25);
    const clause = i > 0 && /[,;:]$/.test(prev.word) && w.start - prev.end >= 0.15;
    if (!sentence && !clause) return;
    if ((w as { speaker?: string }).speaker && (w as { speaker?: string }).speaker !== "NARRATOR") return;
    if ([...STORY_SFX, ...out].some((c) => Math.abs(c.at - w.start) < 1.1)) return;
    out.push({ at: w.start, name: out.length % 2 ? "click" : "pop-small" });
  });
  return out;
})();
export const ALL_SFX = [...STORY_SFX, ...FILLER];
const SFX = rotate12(ALL_SFX);

// The film's last 2 s fade to black (picture here, in the last part; the join fades the audio with it). As Story 09.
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
      <Music start={start} end={end} />
      {fade && <FadeOut />}
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};
const EDGES = [0, ...PART_ENDS, FILM_END];
export const OT_COMPS = [...EDGES.slice(0, -1).map((s, i) => part(`OT-Part${i + 1}`, s, EDGES[i + 1], i === EDGES.length - 2)), part("OT-Full", 0, FILM_END, true)];
