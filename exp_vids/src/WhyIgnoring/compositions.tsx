// Compositions for Story 04 "Why Ignoring Works" (registered in src/Root.tsx).
import React from "react";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { BODY1_SFX, BODY1_START, Body1, PART1_END } from "./part1/body";
import { HOOK_END, HOOK_SFX, Hook } from "./part1/hook";
import { BODY2_SFX, Body2, PART2_END, PART2_START } from "./part2/body";
import { rotate04 } from "./sfx";
import { VOICE } from "./voice";

export const PART_BOUNDS = [0, PART1_END, PART2_END] as const;

const SCENES: SceneDef[] = [
  { from: 0, to: HOOK_END, C: Hook },
  { from: BODY1_START, to: PART1_END, C: Body1 },
  { from: PART2_START, to: PART2_END, C: Body2 },
];
const SFX = rotate04([...HOOK_SFX, ...BODY1_SFX, ...BODY2_SFX]);

const part = (start: number, end: number) => {
  const C: React.FC = () => <Timeline scenes={SCENES} sfx={SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />;
  return { C, frames: framesFor(start, end) };
};

export const WI_PART1 = part(PART_BOUNDS[0], PART_BOUNDS[1]);
export const WI_PART2 = part(PART_BOUNDS[1], PART_BOUNDS[2]);
