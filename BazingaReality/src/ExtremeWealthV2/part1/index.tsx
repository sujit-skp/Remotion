// PART 1 — Hook, Intro, Ground Rule (0:00 – 1:28.2)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { I_GroundRule, J_Creepy } from "./groundRule";
import { A_Street, B_World, C_Rich, D_Brain } from "./hook";
import { E_Dream, F_OS, G_Question, H_Drama } from "./intro";

export const PART1_START = 0;
export const PART1_END = 88.2;

// Ten continuous sequences; the camera moves inside each set, and most joins are zoom-throughs
export const PART1_SCENES: SceneDef[] = [
  { from: 0, to: 17.05, C: A_Street },
  { from: 17.05, to: 20.45, C: B_World },
  { from: 20.45, to: 28.2, C: C_Rich },
  { from: 28.2, to: 31.4, C: D_Brain },
  { from: 31.4, to: 45.0, C: E_Dream },
  { from: 45.0, to: 55.1, C: F_OS },
  { from: 55.1, to: 63.5, C: G_Question },
  { from: 63.5, to: 68.3, C: H_Drama },
  { from: 68.3, to: 81.0, C: I_GroundRule },
  { from: 81.0, to: 88.2, C: J_Creepy },
];

// Each cue sits on an on-screen moment
export const PART1_SFX: SfxCue[] = [
  // A — the street
  { at: 0.1, name: "footsteps", len: 1.3 },
  { at: 1.1, name: "pop" },
  { at: 6.06, name: "slam" },
  { at: 6.45, name: "whoosh-soft" },
  { at: 6.6, name: "pop" },
  { at: 6.95, name: "buzzer-wrong", len: 0.6 },
  { at: 7.58, name: "slam" },
  { at: 8.4, name: "bonk" },
  { at: 9.45, name: "slam" },
  { at: 10.0, name: "footsteps", len: 0.8 },
  { at: 11.2, name: "pop" },
  { at: 12.55, name: "pop" },
  { at: 12.9, name: "gasp" },
  { at: 15.3, name: "angry-grumble" },
  { at: 16.43, name: "slam" },
  // B — the globe
  { at: 17.05, name: "whoosh" },
  { at: 18.5, name: "ding" },
  { at: 19.8, name: "heavenly-shimmer" },
  { at: 20.0, name: "whoosh" },
  // C — the gold room
  { at: 20.65, name: "footsteps", len: 0.9 },
  { at: 21.6, name: "cash-register" },
  { at: 22.77, name: "pop" },
  { at: 23.41, name: "pop" },
  { at: 24.07, name: "pop" },
  { at: 24.95, name: "whoosh", len: 0.6 },
  { at: 25.2, name: "ding" },
  { at: 26.75, name: "pop" },
  { at: 27.5, name: "record-scratch" },
  { at: 27.8, name: "whoosh" },
  // D — the brain
  { at: 29.2, name: "heartbeat", len: 0.9 },
  { at: 30.1, name: "glass-shatter" },
  { at: 30.6, name: "power-down", len: 1.0 },
  // E — the dream
  { at: 31.6, name: "swipe" },
  { at: 32.6, name: "pop" },
  { at: 34.0, name: "heavenly-shimmer1" },
  { at: 35.3, name: "whoosh" },
  { at: 35.9, name: "car-zoom", len: 1.0 },
  { at: 37.16, name: "pop" },
  { at: 39.95, name: "car-zoom", len: 0.8 },
  { at: 43.3, name: "pop" },
  { at: 44.06, name: "buzzer-wrong", len: 0.8 },
  { at: 44.55, name: "glitch" },
  // F — the OS
  { at: 45.1, name: "pop" },
  { at: 46.43, name: "typing", len: 2.0 },
  { at: 47.96, name: "pop-small" },
  { at: 50.7, name: "pop" },
  { at: 51.43, name: "gasp" },
  { at: 52.35, name: "whoosh" },
  { at: 53.1, name: "neuron-zap" },
  { at: 53.63, name: "pop-small" },
  // G — the question
  { at: 55.8, name: "pop" },
  { at: 58.26, name: "buzzer-wrong", len: 0.7 },
  { at: 58.85, name: "swipe" },
  { at: 59.55, name: "pop" },
  { at: 59.85, name: "typing", len: 1.2 },
  { at: 60.4, name: "pop-small" },
  { at: 61.95, name: "pop-small" },
  { at: 62.9, name: "power-down", len: 1.0 },
  // H — the theatre
  { at: 63.6, name: "whoosh-soft" },
  { at: 64.7, name: "pop" },
  { at: 65.3, name: "boing", len: 0.8 },
  { at: 66.58, name: "boom" },
  { at: 67.02, name: "slam" },
  // I — the classroom
  { at: 68.7, name: "swipe" },
  { at: 68.95, name: "marker" },
  { at: 72.67, name: "marker" },
  { at: 74.18, name: "marker" },
  { at: 74.9, name: "slam" },
  { at: 75.4, name: "swipe" },
  { at: 76.4, name: "pop" },
  { at: 77.1, name: "whoosh" },
  { at: 78.12, name: "pop" },
  { at: 80.45, name: "whoosh" },
  // J — inside the head
  { at: 81.1, name: "heavenly-shimmer2" },
  { at: 83.15, name: "pop" },
  { at: 84.67, name: "ding" },
  { at: 85.7, name: "whoosh-soft" },
  { at: 86.05, name: "pop" },
  { at: 86.95, name: "power-down", len: 0.8 },
  { at: 87.42, name: "boom" },
];

export const PART1_FRAMES = framesFor(PART1_START, PART1_END);

export const ExtremeWealthV2Part1: React.FC = () => <Timeline scenes={PART1_SCENES} sfx={PART1_SFX} start={PART1_START} end={PART1_END} voice={VOICE} />;
