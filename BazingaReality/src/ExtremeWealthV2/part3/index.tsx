// PART 3 (v2) — 6. THE TURN: the Hedonic Treadmill (3:21.0 – 4:36.1)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_Flattens, B_TwoGroups, C_LessPleasure, D_Baseline } from "./study";
import { E_Treadmill, F_NewNumber, G_HouseJet } from "./treadmill";

export const PART3_START = 201.0;
export const PART3_END = 276.1;

// Seven continuous sequences (6 hard cuts in 75 s); the camera moves inside each set
export const PART3_SCENES: SceneDef[] = [
  { from: 201.0, to: 210.4, C: A_Flattens },
  { from: 210.4, to: 221.9, C: B_TwoGroups },
  { from: 221.9, to: 236.7, C: C_LessPleasure },
  { from: 236.7, to: 243.0, C: D_Baseline },
  { from: 243.0, to: 253.9, C: E_Treadmill },
  { from: 253.9, to: 265.8, C: F_NewNumber },
  { from: 265.8, to: 276.1, C: G_HouseJet },
];

// Each cue sits on an on-screen moment
export const PART3_SFX: SfxCue[] = [
  // A — the line flattens, Brickman
  { at: 201.05, name: "record-scratch" },
  { at: 202.35, name: "whoosh" },
  { at: 202.9, name: "gasp" },
  { at: 203.0, name: "slam" },
  { at: 203.9, name: "whoosh-soft" },
  { at: 204.3, name: "swipe" },
  { at: 205.45, name: "pop" },
  { at: 205.9, name: "footsteps", len: 1.1 },
  { at: 206.2, name: "pop-small" },
  { at: 206.9, name: "pop" },
  { at: 208.3, name: "click" },
  { at: 209.45, name: "boom" },
  { at: 209.55, name: "slam" },
  // B — two groups
  { at: 210.45, name: "whoosh-soft" },
  { at: 211.6, name: "pop" },
  { at: 211.75, name: "jackpot" },
  { at: 212.7, name: "pop" },
  { at: 214.0, name: "pop-small" },
  { at: 215.0, name: "whoosh" },
  { at: 216.1, name: "pop" },
  { at: 218.6, name: "whoosh-soft" },
  { at: 218.75, name: "footsteps", len: 0.9 },
  { at: 220.05, name: "gasp" },
  { at: 220.1, name: "slam" },
  // C — a year later, less pleasure, vs the jackpot
  { at: 222.3, name: "pop" },
  { at: 222.8, name: "whoosh-soft" },
  { at: 223.0, name: "pop-small" },
  { at: 223.3, name: "pop-small" },
  { at: 223.45, name: "boing" },
  { at: 224.15, name: "buzzer-wrong" },
  { at: 227.3, name: "swipe" },
  { at: 228.85, name: "slam" },
  { at: 230.2, name: "whoosh-soft" },
  { at: 230.75, name: "pop-small" },
  { at: 231.3, name: "footsteps", len: 0.8 },
  { at: 232.5, name: "pop" },
  { at: 232.7, name: "sad-trombone", len: 0.9 },
  { at: 233.45, name: "jackpot" },
  { at: 234.4, name: "pop-small" },
  { at: 234.5, name: "slam" },
  { at: 235.3, name: "pop-small" },
  { at: 235.95, name: "ding" },
  // D — back to baseline
  { at: 237.3, name: "whoosh-soft" },
  { at: 238.8, name: "pop" },
  { at: 240.2, name: "whoosh-soft" },
  { at: 241.8, name: "pop" },
  { at: 241.95, name: "ding" },
  // E — the treadmill and the thermostat
  { at: 243.05, name: "treadmill", len: 2.5 },
  { at: 244.4, name: "slam" },
  { at: 245.7, name: "whoosh" },
  { at: 245.95, name: "pop" },
  { at: 246.35, name: "pop-small" },
  { at: 246.6, name: "click" },
  { at: 247.1, name: "ding" },
  { at: 248.0, name: "whoosh-soft" },
  { at: 250.05, name: "whoosh" },
  { at: 250.4, name: "coins" },
  { at: 250.75, name: "whoosh" },
  { at: 251.05, name: "boom" },
  { at: 251.8, name: "thermostat", len: 1.3 },
  { at: 252.3, name: "slam" },
  // F — ruthless, air conditioning, the new number
  { at: 254.1, name: "pop" },
  { at: 254.95, name: "slam" },
  { at: 255.6, name: "whoosh-soft" },
  { at: 256.1, name: "jackpot" },
  { at: 256.75, name: "pop" },
  { at: 257.8, name: "click" },
  { at: 257.95, name: "thermostat", len: 1.2 },
  { at: 258.4, name: "whoosh-soft" },
  { at: 259.35, name: "coins" },
  { at: 259.45, name: "pop" },
  { at: 260.2, name: "cash-register" },
  { at: 262.9, name: "slam" },
  { at: 263.7, name: "power-down" },
  { at: 264.3, name: "whoosh" },
  { at: 264.55, name: "pop-small" },
  // G — the house and the jet
  { at: 266.4, name: "pop" },
  { at: 266.6, name: "heavenly-shimmer" },
  { at: 267.3, name: "pop-small" },
  { at: 267.95, name: "pop" },
  { at: 269.0, name: "power-down" },
  { at: 269.8, name: "pop-small" },
  { at: 270.5, name: "whoosh" },
  { at: 270.95, name: "plane", len: 2.0 },
  { at: 271.95, name: "heavenly-shimmer1" },
  { at: 273.9, name: "record-scratch" },
  { at: 274.1, name: "pop" },
  { at: 274.8, name: "pop-small" },
  { at: 275.25, name: "car-horn" },
  { at: 275.45, name: "sad-trombone", len: 0.7 },
];

export const PART3_FRAMES = framesFor(PART3_START, PART3_END);

export const ExtremeWealthV2Part3: React.FC = () => (
  <Timeline scenes={PART3_SCENES} sfx={PART3_SFX} start={PART3_START} end={PART3_END} voice={VOICE} />
);
