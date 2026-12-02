// Compositions for Story 16 "What Happens If You Never Sleep in a Bed Again" (comps BD-) — Claude, 2026-12-02 (Story 15 pattern).
// Built part by part (user: render N → prepare N+1 → QC N → render N+1). Each act file exports its scenes, SFX and END;
// PART_EDGES lists the part boundaries (each in a sentence-end pause). A scene that spans a boundary plays in both parts.
// No music bed (channel rule).
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT1_END, ACT1_SCENES, ACT1_SFX } from "./act1";
import { ACT2_END, ACT2_SCENES, ACT2_SFX } from "./act2";
import { ACT3_END, ACT3_SCENES, ACT3_SFX } from "./act3";
import { ACT4_END, ACT4_SCENES, ACT4_SFX } from "./act4";
import { ACT5_END, ACT5_SCENES, ACT5_SFX } from "./act5";
import { ACT6_END, ACT6_SCENES, ACT6_SFX } from "./act6";
import { ACT7_END, ACT7_SCENES, ACT7_SFX } from "./act7";
import { ACT8_END, ACT8_SCENES, ACT8_SFX } from "./act8";
import { ACT9_END, ACT9_SCENES, ACT9_SFX } from "./act9";
import { ACT10_END, ACT10_SCENES, ACT10_SFX } from "./act10";
import { ACT11_END, ACT11_SCENES, ACT11_SFX } from "./act11";
import { ACT12_END, ACT12_SCENES, ACT12_SFX } from "./act12";
import { ACT13_END, ACT13_SCENES, ACT13_SFX } from "./act13";
import { ACT14_END, ACT14_SCENES, ACT14_SFX } from "./act14";
import { ACT15_END, ACT15_SCENES, ACT15_SFX } from "./act15";
import { ACT16_END, ACT16_SCENES, ACT16_SFX } from "./act16";
import { ACT17_END, ACT17_SCENES, ACT17_SFX } from "./act17";
import { WORDS } from "./lib/words";
import { rotate16 } from "./sfx";
import { VOICE } from "./voice";

/** Part boundaries in voice seconds. Grows as parts are built. */
export const PART_EDGES: readonly number[] = [0, ACT1_END, ACT2_END, ACT3_END, ACT4_END, ACT5_END, ACT6_END, ACT7_END, ACT8_END, ACT9_END, ACT10_END, ACT11_END, ACT12_END, ACT13_END, ACT14_END, ACT15_END, ACT16_END, ACT17_END];
export const FILM_END = PART_EDGES[PART_EDGES.length - 1];
/** true once the LAST act is registered: only then does the last part get the 2 s fade to black. */
const FILM_COMPLETE = true; // act 17 registered (2026-12-02)

export const SCENES: SceneDef[] = [...ACT1_SCENES, ...ACT2_SCENES, ...ACT3_SCENES, ...ACT4_SCENES, ...ACT5_SCENES, ...ACT6_SCENES, ...ACT7_SCENES, ...ACT8_SCENES, ...ACT9_SCENES, ...ACT10_SCENES, ...ACT11_SCENES, ...ACT12_SCENES, ...ACT13_SCENES, ...ACT14_SCENES, ...ACT15_SCENES, ...ACT16_SCENES, ...ACT17_SCENES];
const STORY_SFX: SfxCue[] = [...ACT1_SFX, ...ACT2_SFX, ...ACT3_SFX, ...ACT4_SFX, ...ACT5_SFX, ...ACT6_SFX, ...ACT7_SFX, ...ACT8_SFX, ...ACT9_SFX, ...ACT10_SFX, ...ACT11_SFX, ...ACT12_SFX, ...ACT13_SFX, ...ACT14_SFX, ...ACT15_SFX, ...ACT16_SFX, ...ACT17_SFX];

// Density helper (channel: a light cue every ~1.5–2 s, each on an on-screen event): a sentence start with no cue within
// ±1.1 s gets a light pop-small / click (both 8–9-file families, rotated story-wide).
const FILLER: SfxCue[] = (() => {
  const out: SfxCue[] = [];
  WORDS.forEach((w, i) => {
    if (w.start >= FILM_END) return;
    const prev = WORDS[i - 1];
    const sentence = i === 0 || (/[.?!]["”]?$/.test(prev.word) && w.start - prev.end >= 0.25);
    if (!sentence) return;
    if ([...STORY_SFX, ...out].some((c) => Math.abs(c.at - w.start) < 1.1)) return;
    out.push({ at: w.start, name: out.length % 2 ? "click" : "pop-small" });
  });
  return out;
})();
export const ALL_SFX = [...STORY_SFX, ...FILLER];
const SFX = rotate16(ALL_SFX);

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
export const BD_COMPS = [...PART_EDGES.slice(0, -1).map((s, i) => part(`BD-Part${i + 1}`, s, PART_EDGES[i + 1], FILM_COMPLETE && i === PART_EDGES.length - 2)), part("BD-Full", 0, FILM_END, false)];
