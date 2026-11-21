// v3 compositions: the whole film (TB3-Full) and one composition per sequence (TB3-S1 … TB3-S9) for fast checks.
// Sequences play back to back in absolute voice seconds (no time map). SFX variants are rotated across the WHOLE film.
import React from "react";
import { SfxCue, SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../ExtremeWealth/Timeline";
import { SceneProps } from "../ExtremeWealth/lib/theme";
import { VOICE } from "../TrickBrain/voice";
import { S1, S1_SFX } from "./s1";
import { S2, S2_SFX } from "./s2";
import { S3, S3_SFX } from "./s3";
import { S4, S4_SFX } from "./s4";
import { S5, S5_SFX } from "./s5";
import { S6, S6_SFX } from "./s6";
import { S7, S7_SFX } from "./s7";
import { S8, S8_SFX } from "./s8";
import { S9, S9_SFX } from "./s9";
import { FILM_END, SEQS } from "./seqs";

const COMPONENTS: readonly React.FC<SceneProps>[] = [S1, S2, S3, S4, S5, S6, S7, S8, S9];

// Families rotated across the whole film (same idea as STORY03_GROUPS, plus the everyday-sound families)
export const TB3_GROUPS: readonly (readonly SfxName[])[] = [
  ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"],
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["notification", "notification1"],
  ["roar-synth", "roar-synth1"],
  ["pop", "pop-synth", "pop-synth1", "pop-synth2"],
  ["pop-small", "pop-small-synth", "pop-small-synth1", "pop-small-synth2"],
  ["click", "click-synth", "click-synth1", "click-synth2"],
  ["whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"],
  ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
  ["swipe", "swipe-synth", "swipe-synth1", "swipe-synth2"],
  ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
  ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
];

const ALL_SFX: readonly SfxCue[] = ([] as SfxCue[]).concat(S1_SFX, S2_SFX, S3_SFX, S4_SFX, S5_SFX, S6_SFX, S7_SFX, S8_SFX, S9_SFX);
export const TB3_SFX = rotateVariants([...ALL_SFX].sort((a, b) => a.at - b.at), TB3_GROUPS);

export const TB3_SCENES: SceneDef[] = SEQS.map((s, i) => ({ from: s.from, to: s.to, C: COMPONENTS[i] }));

const span = (start: number, end: number) => {
  const C: React.FC = () => <Timeline scenes={TB3_SCENES} sfx={TB3_SFX} start={start} end={end} voice={VOICE} />;
  return { C, frames: framesFor(start, end), start };
};

export const TB3_FULL = span(0, FILM_END);
// One per sequence: id TB3-S{n}; `start` is the OFFSET for scripts/stills.cjs
export const TB3_SEQ_COMPS = SEQS.map((s) => ({ id: `TB3-${s.id}`, ...span(s.from, s.to) }));
