// Compositions for Story 11 "How Scammers Steal Your Money". Parts of ~2.5–3 min (plan.md PARTS); each part plays its
// window of the shared scene list, the rotated SFX and the voice. No music bed (channel rule).
// Render: node ../tools/render-parts.mjs SC-PartN "Stories/11 howScammersStealYourMoney/media/videos/parts/partNN-4K.mp4" --4k --max 400
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { CH1B_SCENES, CH1B_SFX, PART2_END } from "./part2/ch1b";
import { CH2_SCENES, CH2_SFX, PART3_END } from "./part3/ch2";
import { CH3_SCENES, CH3_SFX, PART4_END } from "./part4/ch3";
import { CH3B_SCENES, CH3B_SFX, PART5_END } from "./part5/ch3b";
import { CH4B_SCENES, CH4B_SFX, PART6_END } from "./part6/ch4b";
import { CH5_SCENES, CH5_SFX, PART7_END } from "./part7/ch5";
import { CH6_SCENES, CH6_SFX, PART8_END } from "./part8/ch6";
import { CH7_SCENES, CH7_SFX, PART9_END } from "./part9/ch7";
import { CH8_SCENES, CH8_SFX, PART10_END } from "./part10/ch8";
import { CH8B_SCENES, CH8B_SFX, FILM_END } from "./part11/ch8b";
import { rotate11 } from "./sfx";
import { VOICE } from "./voice";

export { PART1_END, PART2_END, PART3_END, PART4_END, PART5_END, PART6_END, PART7_END, PART8_END, PART9_END, PART10_END, FILM_END };
export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH1B_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH3B_SCENES, ...CH4B_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...CH8_SCENES, ...CH8B_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH1B_SFX, ...CH2_SFX, ...CH3_SFX, ...CH3B_SFX, ...CH4B_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...CH8B_SFX];
const SFX = rotate11(ALL_SFX);

const part = (id: string, start: number, end: number) => {
  const C: React.FC = () => (
    <AbsoluteFill>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const SC_COMPS = [part("SC-Part1", 0, PART1_END), part("SC-Part2", PART1_END, PART2_END), part("SC-Part3", PART2_END, PART3_END), part("SC-Part4", PART3_END, PART4_END), part("SC-Part5", PART4_END, PART5_END), part("SC-Part6", PART5_END, PART6_END), part("SC-Part7", PART6_END, PART7_END), part("SC-Part8", PART7_END, PART8_END), part("SC-Part9", PART8_END, PART9_END), part("SC-Part10", PART9_END, PART10_END), part("SC-Part11", PART10_END, FILM_END), part("SC-Full", 0, FILM_END)];
