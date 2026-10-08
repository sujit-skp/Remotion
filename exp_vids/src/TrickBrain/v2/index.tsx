// v2 (story-review rewrite): scenes for the NEW stretches of the v2 voiceover that have no v1 animation.
// The slots are read from the time map (segments with no v1 time, in order), so a regenerated voiceover
// only needs `node scripts/timemap.cjs …` again (and the take map below).
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { makeMap } from "../timemap";
import data from "../timemap-data.json";
import { V2Clock } from "./clock";
import take from "./take-map.json";
import { V2_ColdOpen, V2_HalfBattle, V2_RoomNotMind, V2_SneakBack, V2_TurnTease, V2_WrongTrick } from "./scenes";

const SLOTS = (data.segs as unknown as [number, number, number | null, number | null][]).filter((s) => s[2] === null);
// Each scene and its cues were written in the times of the first v2 take (REF = where each slot started
// then). take-map.json maps the current take to the first one word by word, so a new take only needs
// `node scripts/timemap.cjs "<story>/review/voiceover-take1.json" "<story>/voiceover.json" src/TrickBrain/v2/take-map.json`.
const TAKE = makeMap(take.segs as unknown as [number, number, number | null, number | null][]);
const SCENES: readonly (readonly [React.FC<SceneProps>, number])[] = [
  [V2_ColdOpen, 0],
  [V2_TurnTease, 56.97],
  [V2_HalfBattle, 261.67],
  [V2_RoomNotMind, 357.66],
  [V2_WrongTrick, 458.65],
  [V2_SneakBack, 536.24],
];
const at = (C: React.FC<SceneProps>) => {
  const Mapped: React.FC<SceneProps> = ({ t0, t1 }) => (
    <V2Clock.Provider value={(local) => TAKE.warp(t0 + local)}>
      <C t0={TAKE.warp(t0)} t1={TAKE.warp(t1)} />
    </V2Clock.Provider>
  );
  Mapped.displayName = C.displayName ?? C.name;
  return Mapped;
};

// With the identity map (v1 voice) there are no slots and the film is exactly v1
export const V2_ACTIVE = SLOTS.length === SCENES.length;
// Parts 3–5 start just before the teaser that opens their trick (slots 3, 4, 5), so a teaser and its
// trick render together
export const V2_PART_STARTS = V2_ACTIVE ? [SLOTS[2][0], SLOTS[3][0], SLOTS[4][0]] : null;
export const V2_SCENES: SceneDef[] = V2_ACTIVE ? SLOTS.map(([from, to], i) => ({ from, to, C: at(SCENES[i][0]) })) : [];

// Cues per slot, in REF times (word times of the first v2 take)
const CUES: readonly (readonly SfxCue[])[] = [
  [
    { at: 0.85, name: "clock-tick", len: 0.9 },
    { at: 1.31, name: "slam" },
    { at: 2.15, name: "pop" },
    { at: 3.02, name: "whoosh-soft" },
    { at: 3.33, name: "notification" },
    { at: 4.55, name: "siren-synth", len: 1.6 },
    { at: 5.25, name: "pop" },
    { at: 5.72, name: "roar-synth" },
  ],
  [
    { at: 57.0, name: "swipe" },
    { at: 57.5, name: "pop-small" },
    { at: 58.05, name: "boing" },
    { at: 59.18, name: "record-scratch" },
  ],
  [
    { at: 262.4, name: "footsteps", len: 1.1 },
    { at: 263.3, name: "marker", len: 0.5 },
    { at: 264.95, name: "bonk" },
    { at: 265.9, name: "angry-grumble", len: 0.9 },
    { at: 266.3, name: "whoosh-soft" },
    { at: 266.9, name: "sparkle-synth" },
    { at: 267.65, name: "whoosh" },
  ],
  [
    { at: 358.33, name: "cash-register" },
    { at: 358.8, name: "ding" },
    { at: 360.6, name: "sad-trombone", len: 1.0 },
    { at: 361.5, name: "rumble-synth", len: 1.2 },
    { at: 363.75, name: "whoosh" },
    { at: 364.3, name: "swipe" },
    { at: 364.89, name: "pop" },
    { at: 366.04, name: "buzzer-wrong" },
  ],
  [
    { at: 458.75, name: "swipe" },
    { at: 459.3, name: "pop" },
    { at: 461.1, name: "whoosh-soft" },
    { at: 461.59, name: "record-scratch" },
  ],
  [
    { at: 536.5, name: "footsteps", len: 2.8 },
    { at: 536.95, name: "pop" },
    { at: 538.32, name: "slam" },
  ],
];
export const V2_SFX: SfxCue[] = V2_ACTIVE
  ? CUES.flat().flatMap((c) => {
      const at = TAKE.unwarp(c.at);
      return at === null ? [] : [{ ...c, at }];
    })
  : [];
