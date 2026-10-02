// The compositions registered in Root.tsx. Sound variants (heavenly-shimmer*, notification*) are rotated
// across the WHOLE story here, so each part plays its share of one continuous rotation.
import React from "react";
import { SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { PART1_END, PART1_SCENES, PART1_SFX, PART1_START } from "./part1";
import { PART2_END, PART2_SCENES, PART2_SFX, PART2_START } from "./part2";
import { PART3_END, PART3_SCENES, PART3_SFX, PART3_START } from "./part3";
import { PART4_END, PART4_SCENES, PART4_SFX, PART4_START } from "./part4";
import { PART5_END, PART5_SCENES, PART5_SFX, PART5_START } from "./part5";
import { PART6_END, PART6_SCENES, PART6_SFX, PART6_START } from "./part6";
import { VOICE } from "./voice";

// Story 03 was mixed with these families only (the everyday-sound variants came later, for future stories)
const STORY03_GROUPS: readonly (readonly SfxName[])[] = [
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["notification", "notification1"],
  ["roar-synth", "roar-synth1"],
];
const STORY_SFX = rotateVariants([...PART1_SFX, ...PART2_SFX, ...PART3_SFX, ...PART4_SFX, ...PART5_SFX, ...PART6_SFX], STORY03_GROUPS);
const SCENES: SceneDef[] = [...PART1_SCENES, ...PART2_SCENES, ...PART3_SCENES, ...PART4_SCENES, ...PART5_SCENES, ...PART6_SCENES];

const part = (start: number, end: number) => {
  const C: React.FC = () => (
    <Timeline scenes={SCENES} sfx={STORY_SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} />
  );
  return { C, frames: framesFor(start, end) };
};

export const TB_PARTS = [
  part(PART1_START, PART1_END),
  part(PART2_START, PART2_END),
  part(PART3_START, PART3_END),
  part(PART4_START, PART4_END),
  part(PART5_START, PART5_END),
  part(PART6_START, PART6_END),
];
// The whole story as one composition, for one seamless audio mix
export const TB_FULL = part(PART1_START, PART6_END);
