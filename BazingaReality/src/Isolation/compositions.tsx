// Compositions for Story 09 "What Total Isolation Actually Does to Your Brain" (registered in src/Root.tsx).
// 15 parts of ~2:40–2:45 (plan.md PARTS table); each part plays its window of the shared scene list, the rotated SFX and
// the voice. BGM: music.tsx (bed from scripts/build-bgm.py, ducked under the voice). Render ONLY on the user's word:
//   node ../tools/render-parts.mjs … — see plan.md.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { CH1_SCENES, CH1_SFX } from "./part1/ch1";
import { CH1B_SCENES, CH1B_SFX } from "./part2/ch1b";
import { CH2A_SCENES, CH2A_SFX, PART3_END } from "./part3/ch2";
import { CH2B_SCENES, CH2B_SFX } from "./part4/ch2b";
import { CH3_SCENES, CH3_SFX, PART6_END } from "./part5/ch3";
import { CH4_SCENES, CH4_SFX } from "./part7/ch4";
import { CH5_SCENES, CH5_SFX } from "./part9/ch5";
import { CH6_SCENES, CH6_SFX } from "./part10/ch6";
import { CH7A_SCENES, CH7A_SFX } from "./part11/ch7a";
import { CH7B_SCENES, CH7B_SFX } from "./part12/ch7b";
import { CH8_SCENES, CH8_SFX, FILM_END } from "./part13/ch8";
import { Music } from "./music";
import { rotate09 } from "./sfx";
import { VOICE } from "./voice";

// Part windows (voice seconds), cut in pauses: plan.md PARTS table
export const PART1_END = 160.05;
export const PART2_END = 324.85;
export const PART4_END = 650.57;
export const PART5_END = 814.19;
export const PART7_END = 1143.89;
export const PART8_END = 1303.72;
export const PART9_END = 1468.95;
export const PART10_END = 1633.61;
export const PART11_END = 1796.12;
export const PART12_END = 1956.1;
export const PART13_END = 2122.74;
export const PART14_END = 2281.38;

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH1B_SCENES, ...CH2A_SCENES, ...CH2B_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7A_SCENES, ...CH7B_SCENES, ...CH8_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH1B_SFX, ...CH2A_SFX, ...CH2B_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7A_SFX, ...CH7B_SFX, ...CH8_SFX];
const SFX = rotate09(ALL_SFX);

// The film's last 2 s fade to black (picture here; the join fades the audio with it). As Story 07/08.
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

export const TI_COMPS = [part("TI-Part1", 0, PART1_END), part("TI-Part2", PART1_END, PART2_END), part("TI-Part3", PART2_END, PART3_END), part("TI-Part4", PART3_END, PART4_END), part("TI-Part5", PART4_END, PART5_END), part("TI-Part6", PART5_END, PART6_END), part("TI-Part7", PART6_END, PART7_END), part("TI-Part8", PART7_END, PART8_END), part("TI-Part9", PART8_END, PART9_END), part("TI-Part10", PART9_END, PART10_END), part("TI-Part11", PART10_END, PART11_END), part("TI-Part12", PART11_END, PART12_END), part("TI-Part13", PART12_END, PART13_END), part("TI-Part14", PART13_END, PART14_END), part("TI-Part15", PART14_END, FILM_END, true), part("TI-Full", 0, FILM_END, true)];
