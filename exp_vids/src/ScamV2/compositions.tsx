// Story 11 v2 — "Cybercrime Neon" re-colour of the film (user, 2026-11-16): dark #080B16 sets, neon accents, neon on the props
// in every scene (lib/neonFx.tsx; user 2026-11-16: no full-frame border overlay), the host ×0.85. Code copied from src/Scam (parts are added one at a time).
// Render: node ../tools/render-parts.mjs SCV2-Part1 "Stories/11 howScammersStealYourMoney/mediav2/part01-v2-4K.mp4" --4k --max 400
import React from "react";
import { AbsoluteFill } from "remotion";
import { Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { HOOK_SCENES, HOOK_SFX } from "./hook";
import { NEON } from "./lib/neon";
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

export const SCENES = [...HOOK_SCENES, ...CH1_SCENES, ...CH1B_SCENES, ...CH2_SCENES, ...CH3_SCENES, ...CH3B_SCENES, ...CH4B_SCENES, ...CH5_SCENES, ...CH6_SCENES, ...CH7_SCENES, ...CH8_SCENES, ...CH8B_SCENES];
const SFX = rotate11([...HOOK_SFX, ...CH1_SFX, ...CH1B_SFX, ...CH2_SFX, ...CH3_SFX, ...CH3B_SFX, ...CH4B_SFX, ...CH5_SFX, ...CH6_SFX, ...CH7_SFX, ...CH8_SFX, ...CH8B_SFX]);
const part = (id: string, start: number, end: number) => {
  const C: React.FC = () => (
    <AbsoluteFill style={{ background: NEON.bg }}>
      <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
    </AbsoluteFill>
  );
  return { id, C, frames: framesFor(start, end) };
};

export const SCV2_COMPS = [part("SCV2-Part1", 0, PART1_END), part("SCV2-Part2", PART1_END, PART2_END), part("SCV2-Part3", PART2_END, PART3_END), part("SCV2-Part4", PART3_END, PART4_END), part("SCV2-Part5", PART4_END, PART5_END), part("SCV2-Part6", PART5_END, PART6_END), part("SCV2-Part7", PART6_END, PART7_END), part("SCV2-Part8", PART7_END, PART8_END), part("SCV2-Part9", PART8_END, PART9_END), part("SCV2-Part10", PART9_END, PART10_END), part("SCV2-Part11", PART10_END, FILM_END), part("SCV2-Full", 0, FILM_END)];
