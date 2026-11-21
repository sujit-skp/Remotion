// PART 2 — The science, the cycle, Trick #1: the Two-Minute Gateway (1:53.06 – 4:14.50)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { E_Wall, F_Rule, G_Swaps } from "./gateway";
import { A_Threat, B_Escape, C_Cycle, D_WorkWith } from "./science";
import { H_WhyItWorks, I_InMotion, J_Door, K_ShowingUp } from "./works";

export const PART2_START = 113.06;
export const PART2_END = 254.5;

// Eleven continuous sequences; the camera moves inside each set instead of cutting
export const PART2_SCENES: SceneDef[] = [
  { from: 113.06, to: 128.98, C: A_Threat },
  { from: 128.98, to: 146.01, C: B_Escape },
  { from: 146.01, to: 155.93, C: C_Cycle },
  { from: 155.93, to: 163.62, C: D_WorkWith },
  { from: 163.62, to: 177.67, C: E_Wall },
  { from: 177.67, to: 188.73, C: F_Rule },
  { from: 188.73, to: 205.28, C: G_Swaps },
  { from: 205.28, to: 225.1, C: H_WhyItWorks },
  { from: 225.1, to: 237.3, C: I_InMotion },
  { from: 237.3, to: 244.18, C: J_Door },
  { from: 244.18, to: 254.5, C: K_ShowingUp },
];

// Each cue sits on an on-screen moment (a pop-in, swipe, impact or camera move)
export const PART2_SFX: SfxCue[] = [
  // A — threat detected
  { at: 113.4, name: "whoosh-soft" },
  { at: 114.07, name: "swipe" },
  { at: 116.3, name: "pop-small" },
  { at: 117.72, name: "pop" },
  { at: 118.33, name: "pop" },
  { at: 120.63, name: "pop" },
  { at: 121.2, name: "whoosh" },
  { at: 122.24, name: "neuron-zap" },
  { at: 122.81, name: "pop" },
  { at: 124.8, name: "whoosh-soft" },
  { at: 125.16, name: "pop" },
  { at: 125.5, name: "siren-synth", len: 1.6 },
  { at: 126.24, name: "swipe" },
  { at: 127.16, name: "slam" },
  // B — escape & guilt
  { at: 129.25, name: "siren-synth", len: 1.2 },
  { at: 131.03, name: "whoosh" },
  { at: 131.5, name: "boing" },
  { at: 132.35, name: "pop-small" },
  { at: 133.79, name: "ding" },
  { at: 135.6, name: "footsteps", len: 0.8 },
  { at: 137.38, name: "swipe" },
  { at: 137.9, name: "notification1" },
  { at: 138.68, name: "power-down" },
  { at: 140.2, name: "whoosh-soft" },
  { at: 141.03, name: "slam" },
  { at: 141.9, name: "slam" },
  { at: 143.3, name: "whoosh-soft" },
  { at: 143.64, name: "tension-riser", len: 1.4 },
  { at: 144.72, name: "pop" },
  // C — the cycle
  { at: 146.13, name: "swipe" },
  { at: 146.59, name: "pop" },
  { at: 147.93, name: "pop" },
  { at: 148.47, name: "whoosh-soft" },
  { at: 151.45, name: "pop" },
  { at: 152.36, name: "power-down" },
  { at: 152.61, name: "pop-small" },
  { at: 153.8, name: "whoosh-soft" },
  { at: 154.35, name: "swipe" },
  { at: 154.74, name: "heavenly-shimmer1" },
  // D — work with it
  { at: 156.0, name: "footsteps", len: 1.3 },
  { at: 157.5, name: "pop" },
  { at: 158.0, name: "ding" },
  { at: 159.52, name: "pop" },
  { at: 159.9, name: "click" },
  { at: 160.91, name: "swipe" },
  { at: 162.02, name: "pop" },
  { at: 162.3, name: "clock-tick", len: 1.1 },
  // E — the wall
  { at: 164.0, name: "footsteps", len: 1.4 },
  { at: 166.1, name: "pop-small" },
  { at: 168.1, name: "pop-small" },
  { at: 168.71, name: "pop" },
  { at: 169.4, name: "pop-small" },
  { at: 170.2, name: "pop-small" },
  { at: 171.0, name: "pop-small" },
  { at: 171.23, name: "whoosh-soft" },
  { at: 172.01, name: "gasp" },
  { at: 174.83, name: "whoosh" },
  { at: 175.71, name: "boing" },
  { at: 176.4, name: "pop" },
  { at: 177.03, name: "pop-small" },
  { at: 177.2, name: "footsteps", len: 0.5 },
  // F — the rule
  { at: 178.67, name: "pop" },
  { at: 180.47, name: "pop" },
  { at: 181.47, name: "pop" },
  { at: 182.03, name: "ding" },
  { at: 183.1, name: "whoosh-soft" },
  { at: 183.72, name: "bonk" },
  { at: 185.5, name: "pop-small" },
  { at: 186.92, name: "pop" },
  { at: 187.2, name: "clock-tick", len: 1.4 },
  // G — the swaps
  { at: 188.8, name: "pop" },
  { at: 189.5, name: "swipe" },
  { at: 190.54, name: "marker", len: 0.7 },
  { at: 191.3, name: "whoosh-soft" },
  { at: 192.11, name: "pop" },
  { at: 192.96, name: "bonk" },
  { at: 194.46, name: "swipe" },
  { at: 195.45, name: "ding" },
  { at: 196.4, name: "whoosh-soft" },
  { at: 197.6, name: "pop" },
  { at: 198.6, name: "swipe" },
  { at: 199.33, name: "pop-small" },
  { at: 200.0, name: "whoosh-soft" },
  { at: 201.29, name: "pop" },
  { at: 202.56, name: "swipe" },
  { at: 203.56, name: "pop-small" },
  { at: 204.1, name: "ding" },
  // H — why it works
  { at: 205.96, name: "boing" },
  { at: 206.44, name: "pop" },
  { at: 207.52, name: "pop-small" },
  { at: 209.92, name: "pop" },
  { at: 210.68, name: "whoosh-soft" },
  { at: 211.77, name: "pop-small" },
  { at: 212.2, name: "footsteps", len: 1.4 },
  { at: 214.45, name: "pop-small" },
  { at: 216.6, name: "swipe" },
  { at: 216.77, name: "pop" },
  { at: 217.2, name: "footsteps", len: 1.0 },
  { at: 218.4, name: "ding" },
  { at: 220.0, name: "click" },
  { at: 220.2, name: "pop" },
  { at: 221.96, name: "pop" },
  { at: 223.47, name: "heavenly-shimmer2" },
  // I — object in motion
  { at: 225.3, name: "whoosh-soft" },
  { at: 226.0, name: "boing" },
  { at: 226.3, name: "whoosh" },
  { at: 228.58, name: "pop" },
  { at: 229.7, name: "pop" },
  { at: 231.0, name: "whoosh-soft" },
  { at: 232.9, name: "pop-small" },
  { at: 233.04, name: "pop" },
  { at: 233.26, name: "slam" },
  { at: 234.13, name: "ding" },
  { at: 235.4, name: "whoosh" },
  { at: 236.04, name: "heavenly-shimmer" },
  // J — shoes by the door
  { at: 237.6, name: "swipe" },
  { at: 239.26, name: "pop" },
  { at: 239.55, name: "pop" },
  { at: 239.68, name: "pop-small" },
  { at: 240.6, name: "footsteps", len: 1.4 },
  { at: 242.3, name: "click" },
  { at: 242.45, name: "whoosh-soft" },
  { at: 242.75, name: "footsteps", len: 1.3 },
  { at: 243.97, name: "ding" },
  // K — showing up
  { at: 244.3, name: "whoosh-soft" },
  { at: 244.59, name: "typing", len: 0.9 },
  { at: 247.09, name: "typing", len: 0.7 },
  { at: 248.13, name: "typing", len: 0.6 },
  { at: 248.8, name: "ding" },
  { at: 249.4, name: "whoosh-soft" },
  { at: 249.69, name: "pop" },
  { at: 250.4, name: "marker", len: 0.5 },
  { at: 251.9, name: "whoosh-soft" },
  { at: 252.74, name: "pop" },
  { at: 253.74, name: "heavenly-shimmer1" },
  { at: 254.19, name: "pop-small" },
];

export const PART2_FRAMES = framesFor(PART2_START, PART2_END);

export const TrickBrainPart2: React.FC = () => (
  <Timeline scenes={PART2_SCENES} sfx={PART2_SFX} start={PART2_START} end={PART2_END} voice={VOICE} />
);
