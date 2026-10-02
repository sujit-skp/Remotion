// PART 1 — Hook, "not lazy", intro + title, Section 1: the energy hoarder (0:00 – 1:53.06)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { G_EnergyHoarder, H_Negotiation } from "./hoarder";
import { A_DeskStare, B_LittleVoice, C_NotLazy, D_Bodyguard } from "./hook";
import { E_MagicShow, F_Congrats } from "./plan";

export const PART1_START = 0;
export const PART1_END = 113.06;

// Eight continuous sequences; the camera moves inside each set instead of cutting
export const PART1_SCENES: SceneDef[] = [
  { from: 0, to: 10.55, C: A_DeskStare },
  { from: 10.55, to: 20.72, C: B_LittleVoice },
  { from: 20.72, to: 33.36, C: C_NotLazy },
  { from: 33.36, to: 48.84, C: D_Bodyguard },
  { from: 48.84, to: 63.08, C: E_MagicShow },
  { from: 63.08, to: 70.54, C: F_Congrats },
  { from: 70.54, to: 92.07, C: G_EnergyHoarder },
  { from: 92.07, to: 113.06, C: H_Negotiation },
];

// Each cue sits on an on-screen moment (a pop-in, swipe, impact or camera move)
export const PART1_SFX: SfxCue[] = [
  // A — desk stare
  { at: 1.41, name: "whoosh-soft" },
  { at: 2.1, name: "pop-small" },
  { at: 2.68, name: "pop" },
  { at: 3.25, name: "slam" },
  { at: 4.3, name: "clock-tick", len: 1.3 },
  { at: 5.64, name: "slam" },
  { at: 6.1, name: "whoosh-soft" },
  { at: 6.45, name: "click" },
  { at: 6.85, name: "click" },
  { at: 7.25, name: "click" },
  { at: 7.88, name: "swipe" },
  { at: 8.61, name: "pop" },
  { at: 9.45, name: "notification" },
  // B — the little voice
  { at: 12.3, name: "pop" },
  { at: 14.18, name: "boing" },
  { at: 15.2, name: "whoosh-soft" },
  { at: 15.95, name: "pop-small" },
  { at: 16.89, name: "ding" },
  { at: 18.39, name: "pop" },
  { at: 18.6, name: "marker", len: 1.2 },
  { at: 19.93, name: "marker", len: 0.4 },
  { at: 20.18, name: "bonk" },
  // C — not lazy
  { at: 21.66, name: "pop" },
  { at: 22.28, name: "marker", len: 0.5 },
  { at: 22.9, name: "glass-shatter" },
  { at: 25.19, name: "whoosh" },
  { at: 26.01, name: "heavenly-shimmer" },
  { at: 27.72, name: "pop-small" },
  { at: 29.09, name: "pop" },
  { at: 29.61, name: "slam" },
  { at: 30.42, name: "swipe" },
  { at: 31.0, name: "pop" },
  { at: 31.65, name: "heavenly-shimmer1" },
  // D — the bodyguard
  { at: 33.4, name: "footsteps", len: 0.9 },
  { at: 34.41, name: "boing" },
  { at: 36.19, name: "whoosh" },
  { at: 37.63, name: "pop" },
  { at: 38.65, name: "footsteps", len: 1.2 },
  { at: 39.9, name: "slam" },
  { at: 40.05, name: "angry-grumble", len: 1.3 },
  { at: 40.76, name: "pop" },
  { at: 42.2, name: "whoosh" },
  { at: 42.75, name: "pop" },
  { at: 43.6, name: "clock-tick", len: 1.2 },
  { at: 44.89, name: "pop-small" },
  { at: 45.3, name: "buzzer-wrong" },
  { at: 46.71, name: "pop" },
  { at: 47.42, name: "swipe" },
  { at: 48.13, name: "ding" },
  // E — the magic show + title
  { at: 48.95, name: "whoosh-soft" },
  { at: 50.84, name: "pop-small" },
  { at: 51.65, name: "pop" },
  { at: 52.4, name: "whoosh-soft" },
  { at: 54.71, name: "pop" },
  { at: 55.44, name: "whoosh" },
  { at: 56.6, name: "pop" },
  { at: 58.15, name: "record-scratch" },
  { at: 58.95, name: "pop" },
  { at: 59.55, name: "heavenly-shimmer2" },
  { at: 59.7, name: "slam" },
  { at: 60.31, name: "pop" },
  { at: 61.07, name: "pop-small" },
  { at: 61.55, name: "pop-small" },
  { at: 62.0, name: "ding" },
  // F — you are not lazy; your brain is cheap
  { at: 63.1, name: "swipe" },
  { at: 64.6, name: "pop" },
  { at: 65.44, name: "slam" },
  { at: 66.9, name: "ding" },
  { at: 67.3, name: "pop-small" },
  { at: 68.3, name: "whoosh-soft" },
  { at: 68.45, name: "coins", len: 1.0 },
  { at: 69.48, name: "slam" },
  // G — energy hoarder
  { at: 72.97, name: "pop" },
  { at: 74.2, name: "ding" },
  { at: 76.84, name: "pop" },
  { at: 79.0, name: "pop-small" },
  { at: 79.45, name: "pop" },
  { at: 80.6, name: "ding" },
  { at: 82.0, name: "whoosh-soft" },
  { at: 85.3, name: "whoosh" },
  { at: 85.75, name: "gasp" },
  { at: 86.1, name: "footsteps", len: 1.6 },
  { at: 86.15, name: "roar-synth", len: 1.3 },
  { at: 86.9, name: "pop" },
  { at: 87.0, name: "swipe" },
  { at: 87.91, name: "pop" },
  { at: 88.3, name: "footsteps", len: 0.9 },
  { at: 89.4, name: "whoosh-soft" },
  { at: 91.08, name: "roar-synth", len: 1.6 },
  // H — the negotiation
  { at: 93.26, name: "pop-small" },
  { at: 94.53, name: "gasp" },
  { at: 95.03, name: "pop" },
  { at: 96.6, name: "whoosh-soft" },
  { at: 97.81, name: "pop" },
  { at: 99.35, name: "pop" },
  { at: 99.93, name: "heavenly-shimmer" },
  { at: 101.2, name: "whoosh-soft" },
  { at: 101.97, name: "pop" },
  { at: 103.31, name: "pop" },
  { at: 104.0, name: "flies-synth", len: 2.2 },
  { at: 106.25, name: "whoosh-soft" },
  { at: 106.42, name: "pop-small" },
  { at: 108.34, name: "swipe" },
  { at: 109.0, name: "whoosh-soft" },
  { at: 109.5, name: "ding" },
  { at: 110.5, name: "footsteps", len: 1.1 },
  { at: 110.87, name: "pop" },
  { at: 112.19, name: "pop-small" },
];

export const PART1_FRAMES = framesFor(PART1_START, PART1_END);

export const TrickBrainPart1: React.FC = () => (
  <Timeline scenes={PART1_SCENES} sfx={PART1_SFX} start={PART1_START} end={PART1_END} voice={VOICE} />
);
