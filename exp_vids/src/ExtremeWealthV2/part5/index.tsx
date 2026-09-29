// PART 5 — 8. THE EXPERIMENTS: Piff, Vohs, Keltner (5:59.2 – 7:57.9)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_Candy, B_Crosswalk, C_Monopoly, D_Deserved } from "./piff";
import { E_Vohs, F_Paradox, G_Reflex } from "./power";

export const PART5_START = 359.2;
export const PART5_END = 477.9;

// Seven continuous sequences; the camera moves inside each set instead of cutting
export const PART5_SCENES: SceneDef[] = [
  { from: 359.2, to: 383.6, C: A_Candy },
  { from: 383.6, to: 396.6, C: B_Crosswalk },
  { from: 396.6, to: 411.7, C: C_Monopoly },
  { from: 411.7, to: 427.1, C: D_Deserved },
  { from: 427.1, to: 453.9, C: E_Vohs },
  { from: 453.9, to: 470.1, C: F_Paradox },
  { from: 470.1, to: 477.9, C: G_Reflex },
];

export const PART5_SFX: SfxCue[] = [
  // A — the candy jar
  { at: 359.3, name: "swipe" },
  { at: 359.8, name: "pop" },
  { at: 362.0, name: "slam" },
  { at: 362.5, name: "footsteps", len: 1.1 },
  { at: 363.2, name: "pop" },
  { at: 368.4, name: "tension-riser", len: 0.35 },
  { at: 368.7, name: "boom" },
  { at: 369.3, name: "pop" },
  { at: 370.3, name: "whoosh-soft" },
  { at: 370.8, name: "footsteps", len: 1.3 },
  { at: 372.8, name: "footsteps", len: 1.4 },
  { at: 374.0, name: "candy-jar" },
  { at: 376.4, name: "pop" },
  { at: 379.3, name: "candy-jar" },
  { at: 379.8, name: "slam" },
  { at: 381.1, name: "whoosh-soft" },
  { at: 382.7, name: "sad-trombone", len: 1.0 },
  // B — the crosswalk
  { at: 383.7, name: "footsteps", len: 1.6 },
  { at: 385.9, name: "pop" },
  { at: 386.3, name: "whoosh-soft" },
  { at: 386.9, name: "pop" },
  { at: 387.3, name: "camera-shutter" },
  { at: 389.6, name: "whoosh-soft" },
  { at: 390.8, name: "swipe" },
  { at: 391.3, name: "heavenly-shimmer" },
  { at: 392.2, name: "slam" },
  { at: 393.2, name: "car-zoom" },
  { at: 393.6, name: "gasp" },
  { at: 395.0, name: "swipe" },
  { at: 395.9, name: "ding" },
  // C — the Monopoly study
  { at: 397.9, name: "gasp" },
  { at: 399.0, name: "pop" },
  { at: 399.3, name: "ding" },
  { at: 400.0, name: "footsteps", len: 1.6 },
  { at: 400.6, name: "whoosh-soft" },
  { at: 402.7, name: "coins" },
  { at: 404.1, name: "cash-register" },
  { at: 406.1, name: "dice" },
  { at: 408.7, name: "jackpot" },
  { at: 409.3, name: "pop-small" },
  { at: 411.1, name: "slam" },
  // D — "I deserved it"
  { at: 413.0, name: "pop" },
  { at: 414.4, name: "record-scratch" },
  { at: 417.1, name: "pop" },
  { at: 418.2, name: "pop" },
  { at: 419.8, name: "pop" },
  { at: 420.6, name: "whoosh" },
  { at: 420.9, name: "coins" },
  { at: 423.3, name: "clock-tick", len: 1.8 },
  { at: 425.4, name: "heavenly-shimmer1" },
  { at: 426.2, name: "slam" },
  // E — Vohs
  { at: 429.0, name: "footsteps", len: 1.0 },
  { at: 429.3, name: "pop" },
  { at: 431.8, name: "pop" },
  { at: 432.3, name: "cash-register" },
  { at: 433.7, name: "whoosh-soft" },
  { at: 436.4, name: "ding" },
  { at: 436.9, name: "click" },
  { at: 437.6, name: "ding" },
  { at: 437.9, name: "swipe" },
  { at: 440.0, name: "pop" },
  { at: 440.9, name: "pop" },
  { at: 442.1, name: "pop" },
  { at: 442.9, name: "whoosh-soft" },
  { at: 444.3, name: "swipe" },
  { at: 446.4, name: "crickets", len: 1.2 },
  { at: 447.4, name: "footsteps", len: 1.0 },
  { at: 448.5, name: "whoosh-soft" },
  { at: 451.3, name: "pop" },
  { at: 452.3, name: "power-down", len: 1.5 },
  // F — the Power Paradox
  { at: 453.9, name: "footsteps", len: 0.9 },
  { at: 454.6, name: "pop" },
  { at: 459.2, name: "boom" },
  { at: 460.3, name: "whoosh-soft" },
  { at: 462.25, name: "pop" },
  { at: 462.9, name: "pop" },
  { at: 463.6, name: "pop" },
  { at: 465.9, name: "boing" },
  { at: 466.3, name: "glass-shatter" },
  { at: 467.4, name: "tension-riser", len: 1.1 },
  { at: 468.4, name: "whoosh" },
  { at: 469.3, name: "click" },
  { at: 469.4, name: "pop" },
  // G — the reflex shutting off
  { at: 470.5, name: "crickets", len: 1.2 },
  { at: 471.6, name: "power-down", len: 1.6 },
  { at: 472.8, name: "pop" },
  { at: 474.0, name: "pop" },
  { at: 474.8, name: "buzzer-wrong" },
  { at: 476.0, name: "pop" },
  { at: 476.6, name: "click" },
  { at: 476.7, name: "power-down", len: 1.2 },
];

export const PART5_FRAMES = framesFor(PART5_START, PART5_END);

export const ExtremeWealthV2Part5: React.FC = () => (
  <Timeline scenes={PART5_SCENES} sfx={PART5_SFX} start={PART5_START} end={PART5_END} voice={VOICE} />
);
