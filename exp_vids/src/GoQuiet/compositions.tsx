// Compositions for Story 05 "Why Some People Go Quiet When They're Hurt" (registered in src/Root.tsx).
import React from "react";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { BODY1_SFX, BODY1_START, Body1, PART1_END } from "./part1/body";
import { HOOK_END, HOOK_SFX, Hook } from "./part1/hook";
import { BODY2_SFX, Body2, PART2_END, PART2_START } from "./part2/body";
import { BODY3_SFX, Body3, PART3_END, PART3_START } from "./part3/body";
import { BODY4_SFX, Body4, PART4_END, PART4_START } from "./part4/body";
import { BODY5_SFX, Body5, PART5_END, PART5_START } from "./part5/body";
import { BODY6_SFX, Body6, PART6_END, PART6_START } from "./part6/body";
import { BODY7_SFX, Body7, FILM_END, PART7_START } from "./part7/body";
import { rotate05 } from "./sfx";
import { VOICE } from "./voice";

const SCENES: SceneDef[] = [
  { from: 0, to: HOOK_END, C: Hook },
  { from: BODY1_START, to: PART1_END, C: Body1 },
  { from: PART2_START, to: PART2_END, C: Body2 },
  { from: PART3_START, to: PART3_END, C: Body3 },
  { from: PART4_START, to: PART4_END, C: Body4 },
  { from: PART5_START, to: PART5_END, C: Body5 },
  { from: PART6_START, to: PART6_END, C: Body6 },
  { from: PART7_START, to: FILM_END, C: Body7 },
];
const SFX = rotate05([...HOOK_SFX, ...BODY1_SFX, ...BODY2_SFX, ...BODY3_SFX, ...BODY4_SFX, ...BODY5_SFX, ...BODY6_SFX, ...BODY7_SFX]);

const part = (start: number, end: number) => {
  const C: React.FC = () => <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />;
  return { C, frames: framesFor(start, end) };
};

export const GQ_PART1 = part(0, PART1_END);
export const GQ_PART2 = part(PART1_END, PART2_END);
export const GQ_PART3 = part(PART2_END, PART3_END);
export const GQ_PART4 = part(PART3_END, PART4_END);
export const GQ_PART5 = part(PART4_END, PART5_END);
export const GQ_PART6 = part(PART5_END, PART6_END);
export const GQ_PART7 = part(PART6_END, FILM_END);
export const GQ_FULL = part(0, FILM_END);
