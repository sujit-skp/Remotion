// The compositions registered in Root.tsx. Sound variants (heavenly-shimmer*, notification*) are rotated
// across the WHOLE story here, so each part plays its share of one continuous rotation.
import React from "react";
import { SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { PART1_SCENES, PART1_SFX, PART1_START } from "./part1";
import { PART2_SCENES, PART2_SFX, PART2_START } from "./part2";
import { PART3_SCENES, PART3_SFX, PART3_START } from "./part3";
import { PART4_SCENES, PART4_SFX, PART4_START } from "./part4";
import { PART5_SCENES, PART5_SFX, PART5_START } from "./part5";
import { PART6_END, PART6_SCENES, PART6_SFX, PART6_START } from "./part6";
import { mapScenes, mapSfx, snap, warp } from "./timemap";
import { V2_PART_STARTS, V2_SCENES, V2_SFX } from "./v2";
import { VOICE } from "./voice";

// Story 03 was mixed with these families only (the everyday-sound variants came later, for future stories)
const STORY03_GROUPS: readonly (readonly SfxName[])[] = [
  ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"],
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["notification", "notification1"],
  ["roar-synth", "roar-synth1"],
];
// v1 scenes and cues are written in v1 seconds; the time map (timemap.ts) moves them onto the v2 voiceover
const V1_SFX = [...PART1_SFX, ...PART2_SFX, ...PART3_SFX, ...PART4_SFX, ...PART5_SFX, ...PART6_SFX];
const STORY_SFX = rotateVariants([...mapSfx(V1_SFX), ...V2_SFX].sort((a, b) => a.at - b.at), STORY03_GROUPS);
const V1_SCENES: SceneDef[] = [...PART1_SCENES, ...PART2_SCENES, ...PART3_SCENES, ...PART4_SCENES, ...PART5_SCENES, ...PART6_SCENES];
const SCENES = mapScenes(V1_SCENES, V2_SCENES);

const part = (start: number, end: number) => {
  const C: React.FC = () => (
    <Timeline scenes={SCENES} sfx={STORY_SFX.filter((c) => c.at >= start && c.at < end)} start={start} end={end} voice={VOICE} warp={warp} />
  );
  return { C, frames: framesFor(start, end) };
};

// Part windows in v2 time (v1 boundaries moved by the time map; the film starts at 0 for the cold open)
const at = (t: number) => (t === 0 ? 0 : snap(t));
const [S3, S4, S5] = V2_PART_STARTS ?? [at(PART3_START), at(PART4_START), at(PART5_START)];
const BOUNDS = [at(PART1_START), at(PART2_START), S3, S4, S5, at(PART6_START), at(PART6_END)];
export const TB_PARTS = BOUNDS.slice(0, -1).map((s, i) => part(s, BOUNDS[i + 1]));
// The whole story as one composition, for one seamless audio mix
export const TB_FULL = part(BOUNDS[0], BOUNDS[BOUNDS.length - 1]);
// Part start times (v2 seconds), for the stills script's OFFSET and render-parts
export const TB_BOUNDS = BOUNDS;
