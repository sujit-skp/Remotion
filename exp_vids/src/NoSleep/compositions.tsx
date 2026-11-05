// Compositions for Story 10 "What Happens to Your Brain Without Sleep". Parts of ~2:40–2:50 (plan.md PARTS table); each
// part plays its window of the shared scene list, the rotated SFX and the voice. BGM comes later (music.tsx, Story 09 way).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { CH1_SCENES, CH1_SFX, PART1_END } from "./part1/ch1";
import { CH1B_SCENES, CH1B_SFX, PART2_END } from "./part2/ch1b";
import { CH2_SCENES, CH2_SFX, PART3_END } from "./part3/ch2";
import { CH3_SCENES, CH3_SFX, PART4_END } from "./part4/ch3";
import { CH3B_SCENES, CH3B_SFX, PART5_END } from "./part5/ch3b";
import { CH4_SCENES, CH4_SFX, PART6_END } from "./part6/ch3c";
import { CH4B_SCENES, CH4B_SFX, PART7_END } from "./part7/ch4";
import { CH5_SCENES, CH5_SFX, PART8_END } from "./part8/ch5";
import { CH5B_SCENES, CH5B_SFX, PART9_END } from "./part9/ch5b";
import { CH6_SCENES, CH6_SFX, PART10_END } from "./part10/ch6";
import { CH7_SCENES, CH7_SFX, PART11_END } from "./part11/ch7";
import { CH8_SCENES, CH8_SFX, PART12_END } from "./part12/ch8";
import { END_SCENES, END_SFX, FILM_END } from "./part13/end";
import { rotate10 } from "./sfx";
import { VOICE } from "./voice";
import { Music } from "./music";

export { PART1_END, PART2_END, PART3_END, PART4_END, PART5_END, PART6_END, PART7_END, PART8_END, PART9_END, PART10_END, PART11_END, PART12_END, FILM_END };
export const SCENES: SceneDef[] = [...HOOK_SCENES, ...CH1_SCENES, ...CH1B_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH3B_SCENES, ...CH4_SCENES, ...CH4B_SCENES, ...CH5_SCENES, ...CH5B_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...CH8_SCENES, ...END_SCENES];
export const ALL_SFX = [...HOOK_SFX, ...CH1_SFX, ...CH1B_SFX, ...CH2_SFX, ...CH3_SFX, ...CH3B_SFX, ...CH4_SFX, ...CH4B_SFX, ...CH5_SFX, ...CH5B_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...END_SFX];
const SFX = rotate10(ALL_SFX);

const part = (id: string, start: number, end: number) => {
  const C: React.FC = () => (
    <AbsoluteFill>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
      <Music start={start} end={end} />
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const NS_COMPS = [part("NS-Part1", 0, PART1_END), part("NS-Part2", PART1_END, PART2_END), part("NS-Part3", PART2_END, PART3_END), part("NS-Part4", PART3_END, PART4_END), part("NS-Part5", PART4_END, PART5_END), part("NS-Part6", PART5_END, PART6_END), part("NS-Part7", PART6_END, PART7_END), part("NS-Part8", PART7_END, PART8_END), part("NS-Part9", PART8_END, PART9_END), part("NS-Part10", PART9_END, PART10_END), part("NS-Part11", PART10_END, PART11_END), part("NS-Part12", PART11_END, PART12_END), part("NS-Part13", PART12_END, FILM_END), part("NS-Full", 0, FILM_END)];
