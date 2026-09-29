// PART 2 — The Scale + The Happiness Question (1:28.2 – 3:21.0)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { R_Happy, S2_Night, S_Stress, T_Bandwidth, U_Relief } from "./happiness";
import { K_Scale, L_Concrete, M_Navy, N_Seconds, O_Reality, P_Shop, Q_Friction } from "./scale";

export const PART2_START = 88.2;
export const PART2_END = 201.0;

// Twelve continuous sequences (about 9 s each); the camera moves inside each set
export const PART2_SCENES: SceneDef[] = [
  { from: 88.2, to: 101.4, C: K_Scale },
  { from: 101.4, to: 115.5, C: L_Concrete },
  { from: 115.5, to: 118.3, C: M_Navy },
  { from: 118.3, to: 129.75, C: N_Seconds },
  { from: 129.75, to: 138.9, C: O_Reality },
  { from: 138.9, to: 148.3, C: P_Shop },
  { from: 148.3, to: 154.8, C: Q_Friction },
  { from: 154.8, to: 164.4, C: R_Happy },
  { from: 164.4, to: 174.1, C: S_Stress },
  { from: 174.1, to: 178.7, C: S2_Night },
  { from: 178.7, to: 185.7, C: T_Bandwidth },
  { from: 185.7, to: 201.0, C: U_Relief },
];

// Each cue sits on an on-screen moment
export const PART2_SFX: SfxCue[] = [
  // K — the balance
  { at: 88.4, name: "swipe" },
  { at: 90.88, name: "pop" },
  { at: 92.65, name: "pop" },
  { at: 95.6, name: "whoosh", len: 0.6 },
  { at: 96.3, name: "car-horn" },
  { at: 97.35, name: "slam" },
  { at: 98.06, name: "pop" },
  { at: 98.55, name: "cash-register" },
  { at: 98.8, name: "boing", len: 0.9 },
  { at: 99.35, name: "whoosh" },
  { at: 100.3, name: "ding" },
  // L — the warehouse
  { at: 101.96, name: "swipe" },
  { at: 103.25, name: "money-count" },
  { at: 104.55, name: "coins" },
  { at: 105.92, name: "ding" },
  { at: 106.2, name: "footsteps", len: 0.7 },
  { at: 107.3, name: "whoosh-soft" },
  { at: 108.6, name: "whoosh-soft" },
  { at: 109.4, name: "money-count" },
  { at: 110.3, name: "coins" },
  { at: 111.84, name: "ding" },
  { at: 112.91, name: "boom" },
  { at: 114.3, name: "forklift", len: 1.3 },
  // M — the navy
  { at: 115.55, name: "money-count", len: 1.0 },
  { at: 116.45, name: "ship-horn" },
  { at: 116.79, name: "pop" },
  { at: 117.91, name: "ding" },
  // N — the timeline of seconds
  { at: 118.39, name: "pop" },
  { at: 118.7, name: "clock-tick", len: 2.0 },
  { at: 121.04, name: "pop" },
  { at: 122.4, name: "pop" },
  { at: 123.61, name: "pop" },
  { at: 124.4, name: "whoosh" },
  { at: 124.75, name: "heavenly-shimmer" },
  { at: 126.67, name: "pop-small" },
  { at: 128.63, name: "boom" },
  // O — quantity vs reality
  { at: 129.94, name: "pop" },
  { at: 130.15, name: "ding" },
  { at: 130.9, name: "footsteps", len: 0.7 },
  { at: 132.5, name: "coins" },
  { at: 133.97, name: "ding" },
  { at: 135.6, name: "swipe" },
  { at: 136.2, name: "heavenly-shimmer1" },
  { at: 137.58, name: "pop" },
  // P — the shop
  { at: 139.0, name: "whoosh-soft" },
  { at: 142.0, name: "pop-small" },
  { at: 142.4, name: "pop-small" },
  { at: 143.6, name: "pop" },
  { at: 143.95, name: "ding" },
  { at: 145.8, name: "pop" },
  { at: 146.0, name: "heavenly-shimmer2" },
  { at: 146.8, name: "cash-register" },
  { at: 147.56, name: "slam" },
  // Q — frictionless vs friction
  { at: 148.4, name: "whoosh" },
  { at: 148.81, name: "pop" },
  { at: 150.0, name: "whoosh" },
  { at: 150.5, name: "footsteps", len: 1.0 },
  { at: 152.4, name: "jackpot" },
  // R — does money make you happy?
  { at: 155.0, name: "swipe" },
  { at: 155.83, name: "pop" },
  { at: 157.1, name: "whoosh" },
  { at: 157.3, name: "boing", len: 0.8 },
  { at: 159.25, name: "pop" },
  { at: 159.79, name: "pop" },
  { at: 160.6, name: "whoosh" },
  { at: 161.0, name: "slam" },
  { at: 161.3, name: "marker", len: 1.4 },
  { at: 161.71, name: "slam" },
  { at: 163.48, name: "sad-trombone", len: 1.0 },
  // S — financial stress
  { at: 164.8, name: "pop-small" },
  { at: 165.2, name: "pop" },
  { at: 165.67, name: "pop-small" },
  { at: 168.76, name: "pop" },
  { at: 169.94, name: "tension-riser", len: 1.2 },
  { at: 170.2, name: "pop" },
  { at: 171.52, name: "power-down", len: 1.2 },
  { at: 172.0, name: "glass-shatter" },
  // S2 — awake at 3 AM
  { at: 174.44, name: "pop-small" },
  { at: 175.9, name: "clock-tick", len: 1.3 },
  { at: 177.46, name: "whoosh-soft" },
  { at: 177.8, name: "heartbeat", len: 1.0 },
  // T — bandwidth
  { at: 178.8, name: "whoosh-soft" },
  { at: 179.9, name: "pop" },
  { at: 181.72, name: "pop" },
  { at: 182.2, name: "power-down", len: 2.0 },
  { at: 185.2, name: "slam" },
  // U — relief, then the scientists
  { at: 186.35, name: "whoosh" },
  { at: 188.36, name: "ding" },
  { at: 189.8, name: "whoosh-soft" },
  { at: 190.96, name: "heavenly-shimmer" },
  { at: 192.3, name: "buzzer-wrong", len: 0.5 },
  { at: 192.67, name: "whoosh" },
  { at: 193.84, name: "pop" },
  { at: 194.81, name: "jackpot" },
  { at: 196.0, name: "footsteps", len: 1.3 },
  { at: 198.52, name: "slam" },
  { at: 199.36, name: "ding" },
  { at: 200.6, name: "heavenly-shimmer1" },
];

export const PART2_FRAMES = framesFor(PART2_START, PART2_END);

export const ExtremeWealthV2Part2: React.FC = () => <Timeline scenes={PART2_SCENES} sfx={PART2_SFX} start={PART2_START} end={PART2_END} voice={VOICE} />;
