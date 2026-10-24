// Compositions for Story 08 "Why Being Too Aware Exhausts Your Nervous System" (registered in src/Root.tsx).
// 11 parts of ~2:48–3:04 (plan.md PARTS table); each part plays its window of the shared scene list, the rotated SFX and
// the voice. No BGM yet (bgm-zones.txt is ready; the music file is not generated). Render ONLY on the user's word:
//   node ../tools/render-parts.mjs … (4K) — see plan.md.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { CH2_SCENES, CH2_SFX, PART2_END, PART2_START } from "./part2/ch2";
import { CH3_SCENES, CH3_SFX, PART3_END, PART3_START } from "./part3/ch3";
import { CH4_SCENES, CH4_SFX, PART4_END, PART4_START } from "./part4/ch4";
import { CH5_SCENES, CH5_SFX, PART5_END, PART5_START } from "./part5/ch5";
import { CH6_SCENES, CH6_SFX, PART6_END, PART6_START } from "./part6/ch6";
import { CH7_SCENES, CH7_SFX, PART7_END, PART7_START } from "./part7/ch7";
import { rotate08 } from "./sfx";
import { VOICE } from "./voice";

export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH4_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH2_SFX, ...CH3_SFX, ...CH4_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX];
const SFX = rotate08(ALL_SFX);

const part = (id: string, start: number, end: number) => {
  const C: React.FC = () => (
    <AbsoluteFill>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const AW_COMPS = [part("AW-Part1", 0, PART1_END), part("AW-Part2", PART2_START, PART2_END), part("AW-Part3", PART3_START, PART3_END), part("AW-Part4", PART4_START, PART4_END), part("AW-Part5", PART5_START, PART5_END), part("AW-Part6", PART6_START, PART6_END), part("AW-Part7", PART7_START, PART7_END)];
