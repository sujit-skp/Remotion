// PART 1 — 3D version. Same timing, voice and sound effects as the 2D Part 1:
// scene times and the SFX list are imported from it, so edits there apply here too.
import React from "react";
import { PART1_END, PART1_SCENES, PART1_SFX, PART1_START } from "../../ExtremeWealth/part1";
import { SceneProps } from "../../ExtremeWealth/lib/theme";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { S20GroundRule3D, S21Politics3D, S22InsideBrain3D, S23Creepy3D } from "./ground3d";
import {
  S01Question3D,
  S02LastNo3D,
  S03PoliteVsReal3D,
  S04Line3D,
  S05Door3D,
  S06Bouncer3D,
  S07Frustration3D,
  S08World3D,
  S09BeingRich3D,
  S10YesMen3D,
  S11Perk3D,
  S12Brains3D,
} from "./hook3d";
import {
  S13NicerLife3D,
  S14Upgrades3D,
  S15NotUpgrade3D,
  S16OperatingSystem3D,
  S17Rewires3D,
  S18aWrongQuestion3D,
  S18bDeletes3D,
  S19Drama3D,
} from "./intro3d";

// One 3D scene per 2D scene, in the same order
const SCENES_3D: React.FC<SceneProps>[] = [
  S01Question3D,
  S02LastNo3D,
  S03PoliteVsReal3D,
  S04Line3D,
  S05Door3D,
  S06Bouncer3D,
  S07Frustration3D,
  S08World3D,
  S09BeingRich3D,
  S10YesMen3D,
  S11Perk3D,
  S12Brains3D,
  S13NicerLife3D,
  S14Upgrades3D,
  S15NotUpgrade3D,
  S16OperatingSystem3D,
  S17Rewires3D,
  S18aWrongQuestion3D,
  S18bDeletes3D,
  S19Drama3D,
  S20GroundRule3D,
  S21Politics3D,
  S22InsideBrain3D,
  S23Creepy3D,
];

const PART1_3D_SCENES: SceneDef[] = PART1_SCENES.map((s, i) => ({ ...s, C: SCENES_3D[i] ?? s.C }));

export const PART1_3D_FRAMES = framesFor(PART1_START, PART1_END);

export const ExtremeWealthPart1_3D: React.FC = () => (
  <Timeline scenes={PART1_3D_SCENES} sfx={PART1_SFX} start={PART1_START} end={PART1_END} />
);
