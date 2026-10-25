// Compositions for Story 08 "Why Being Too Aware Exhausts Your Nervous System" (registered in src/Root.tsx).
// 11 parts of ~2:48–3:04 (plan.md PARTS table); each part plays its window of the shared scene list, the rotated SFX and
// the voice. BGM: music.tsx (bed from scripts/build-bgm.py, ducked under the voice). Render ONLY on the user's word:
//   node ../tools/render-parts.mjs … (4K) — see plan.md.
import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { CH2_SCENES, CH2_SFX, PART2_END, PART2_START } from "./part2/ch2";
import { CH3_SCENES, CH3_SFX, PART3_END, PART3_START } from "./part3/ch3";
import { CH4_SCENES, CH4_SFX, PART4_END, PART4_START } from "./part4/ch4";
import { CH5_SCENES, CH5_SFX, PART5_END, PART5_START } from "./part5/ch5";
import { CH6_SCENES, CH6_SFX, PART6_END, PART6_START } from "./part6/ch6";
import { CH7_SCENES, CH7_SFX, PART7_END, PART7_START } from "./part7/ch7";
import { CH8_SCENES, CH8_SFX, PART8_END, PART8_START } from "./part8/ch8";
import { CH9_SCENES, CH9_SFX, PART9_END, PART9_START } from "./part9/ch9";
import { CH10_SCENES, CH10_SFX, PART10_END, PART10_START } from "./part10/ch10";
import { CH11_SCENES, CH11_SFX, PART11_END, PART11_START } from "./part11/ch11";
import { Music } from "./music";
import { rotate08 } from "./sfx";
import { VOICE } from "./voice";

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...CH8_SCENES, ...CH9_SCENES, ...CH10_SCENES, ...CH11_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...CH9_SFX, ...CH10_SFX, ...CH11_SFX];
const SFX = rotate08(ALL_SFX);

// The film's last 2 s fade to black (picture here; the join script fades the audio with it). As Story 07.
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

export const AW_COMPS = [part("AW-Part1", 0, PART1_END), part("AW-Part2", PART2_START, PART2_END), part("AW-Part3", PART3_START, PART3_END), part("AW-Part4", PART4_START, PART4_END), part("AW-Part5", PART5_START, PART5_END), part("AW-Part6", PART6_START, PART6_END), part("AW-Part7", PART7_START, PART7_END), part("AW-Part8", PART8_START, PART8_END), part("AW-Part9", PART9_START, PART9_END), part("AW-Part10", PART10_START, PART10_END), part("AW-Part11", PART11_START, PART11_END, true), part("AW-Full", 0, PART11_END, true)];
