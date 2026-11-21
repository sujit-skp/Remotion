// PART 1 — Hook, Intro, 1. The Pattern (0:00 – 1:29.2)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_ER, B_Maria, C_TheEnd, D_Stories, E_Journey, F_RealFear } from "./opening";
import { G_Edge, H_Title, I_Sequence, J_Undeniable, K_Crisis } from "./pattern";

export const PART1_START = 0;
export const PART1_END = 89.2;

// Eleven continuous sequences (about 8 s each); the camera moves inside a set instead of cutting
export const PART1_SCENES: SceneDef[] = [
  { from: 0, to: 12.41, C: A_ER },
  { from: 12.41, to: 17.46, C: B_Maria },
  { from: 17.46, to: 27.77, C: C_TheEnd },
  { from: 27.77, to: 35.66, C: D_Stories },
  { from: 35.66, to: 43.59, C: E_Journey },
  { from: 43.59, to: 54.16, C: F_RealFear },
  { from: 54.16, to: 62.84, C: G_Edge },
  { from: 62.84, to: 71.6, C: H_Title },
  { from: 71.6, to: 80.09, C: I_Sequence },
  { from: 80.09, to: 86.48, C: J_Undeniable },
  { from: 86.48, to: 89.2, C: K_Crisis },
];

// Each cue sits on an on-screen moment (a pop-in, swipe, impact or transition)
export const PART1_SFX: SfxCue[] = [
  // A — ER
  { at: 0.0, name: "beep-monitor", len: 1.25 },
  { at: 1.25, name: "flatline" },
  { at: 3.3, name: "whoosh-soft" },
  { at: 5.75, name: "neuron-zap" },
  { at: 6.6, name: "ding" },
  { at: 8.6, name: "pop" },
  { at: 9.44, name: "pop-small" },
  { at: 10.32, name: "pop-small" },
  { at: 11.35, name: "pop-small" },
  // B — Maria's shoe
  { at: 14.2, name: "ding" },
  { at: 15.85, name: "whoosh", len: 0.5 },
  { at: 16.37, name: "slam" },
  { at: 16.47, name: "pop" },
  // C — The end?
  { at: 18.35, name: "marker", len: 0.6 },
  { at: 19.68, name: "marker", len: 0.7 },
  { at: 21.1, name: "click" },
  { at: 21.2, name: "power-down" },
  { at: 23.8, name: "pop" },
  { at: 25.0, name: "door-light", gain: 0.3 },
  // D — Texas, London, same pattern
  { at: 27.85, name: "pop" },
  { at: 28.05, name: "car-zoom", len: 1.2 },
  { at: 30.2, name: "pop" },
  { at: 31.7, name: "swipe" },
  { at: 34.14, name: "swipe" },
  { at: 34.6, name: "ding" },
  // E — the journey
  { at: 36.2, name: "whoosh-soft" },
  { at: 37.2, name: "whoosh" },
  // tunnel-wind.mp3 is mixed ~10 dB above the voice, so it is brought down for this one moment
  { at: 37.75, name: "tunnel-wind", gain: 0.2 },
  { at: 40.27, name: "ding" },
  { at: 41.3, name: "heavenly-shimmer" },
  // F — more real, fear of death
  { at: 43.8, name: "pop" },
  { at: 44.6, name: "pop" },
  { at: 47.3, name: "ding" },
  { at: 48.66, name: "swipe" },
  { at: 49.1, name: "whoosh" },
  { at: 50.58, name: "glass-shatter" },
  { at: 52.18, name: "ding" },
  // G — the edge
  { at: 55.1, name: "pop-small" },
  { at: 58.42, name: "pop" },
  { at: 58.79, name: "pop" },
  { at: 60.0, name: "footsteps", len: 1.7 },
  { at: 60.2, name: "whoosh-soft" },
  // H — title
  { at: 63.9, name: "click" },
  { at: 64.3, name: "click" },
  { at: 64.7, name: "click" },
  { at: 65.1, name: "click" },
  { at: 65.6, name: "whoosh" },
  { at: 68.75, name: "pop" },
  { at: 69.45, name: "pop" },
  { at: 71.0, name: "pop" },
  // I — 1. The Pattern
  { at: 71.7, name: "swipe" },
  { at: 73.46, name: "whoosh-soft" },
  { at: 74.0, name: "ding" },
  { at: 74.99, name: "whoosh" },
  { at: 75.8, name: "pop-small" },
  { at: 76.45, name: "pop-small" },
  { at: 77.05, name: "pop-small" },
  { at: 77.65, name: "pop-small" },
  { at: 78.25, name: "pop-small" },
  { at: 78.85, name: "pop-small" },
  // J — undeniable
  { at: 80.2, name: "swipe" },
  { at: 80.95, name: "marker", len: 0.5 },
  { at: 82.05, name: "marker", len: 0.5 },
  { at: 84.0, name: "whoosh-soft" },
  { at: 85.25, name: "slam" },
  // K — crisis
  { at: 86.9, name: "heartbeat", len: 2.3 },
  { at: 87.3, name: "beep-monitor", len: 1.1 },
];

export const PART1_FRAMES = framesFor(PART1_START, PART1_END);

export const WhenYouDiePart1: React.FC = () => (
  <Timeline scenes={PART1_SCENES} sfx={PART1_SFX} start={PART1_START} end={PART1_END} voice={VOICE} />
);
