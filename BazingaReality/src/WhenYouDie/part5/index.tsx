// PART 5 — 9. The AWARE Study, 10. Coming Back Changed (8:04.0 – 9:47.5)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_Aware, B_Blurry } from "./aware";
import { C_NewOS, D_Priorities, E_Shared, F_Careers, G_Spirit } from "./changed";

export const PART5_START = 484.0;
export const PART5_END = 587.5;

export const PART5_SCENES: SceneDef[] = [
  { from: 484.0, to: 508.9, C: A_Aware },
  { from: 508.9, to: 517.06, C: B_Blurry },
  { from: 517.06, to: 546.1, C: C_NewOS },
  { from: 546.1, to: 557.5, C: D_Priorities },
  { from: 557.5, to: 564.9, C: E_Shared },
  { from: 564.9, to: 571.8, C: F_Careers },
  { from: 571.8, to: 587.5, C: G_Spirit },
];

export const PART5_SFX: SfxCue[] = [
  // A — the AWARE study
  { at: 484.1, name: "swipe" },
  { at: 484.4, name: "pop" },
  { at: 485.8, name: "pop" },
  { at: 486.7, name: "beep-monitor", len: 1.0 },
  { at: 488.9, name: "pop-small" },
  { at: 489.1, name: "ding" },
  { at: 490.8, name: "pop" },
  { at: 494.6, name: "whoosh" },
  { at: 496.3, name: "neuron-zap" },
  { at: 498.4, name: "pop" },
  { at: 500.0, name: "clock-tick", len: 2.0 },
  { at: 502.8, name: "whoosh-soft" },
  { at: 504.4, name: "ding" },
  { at: 505.9, name: "pop" },
  { at: 507.2, name: "slam" },
  // B — a blurrier line
  { at: 510.1, name: "slam" },
  { at: 513.9, name: "pop" },
  { at: 514.3, name: "pop" },
  { at: 514.9, name: "whoosh-soft" },
  { at: 515.3, name: "pop" },
  // C — a new operating system for life
  { at: 517.2, name: "swipe" },
  { at: 517.3, name: "footsteps", len: 1.5 },
  { at: 520.3, name: "pop" },
  { at: 524.1, name: "pop-small" },
  { at: 526.5, name: "pop" },
  { at: 526.8, name: "typing", len: 2.2 },
  { at: 529.3, name: "ding" },
  { at: 530.8, name: "tension-riser", len: 1.4 },
  { at: 532.4, name: "power-down", len: 1.0 },
  { at: 534.3, name: "heavenly-shimmer2" },
  { at: 538.6, name: "door-light", gain: 0.3 },
  { at: 540.6, name: "car-zoom", len: 1.0 },
  { at: 541.1, name: "pop" },
  { at: 542.4, name: "whoosh-soft" },
  { at: 543.1, name: "ding" },
  { at: 544.6, name: "pop" },
  // D — priorities shift
  { at: 546.2, name: "whoosh" },
  { at: 548.4, name: "coins" },
  { at: 549.0, name: "whoosh-soft" },
  { at: 549.5, name: "slam" },
  { at: 552.4, name: "heavenly-shimmer" },
  { at: 553.0, name: "pop" },
  { at: 555.7, name: "ding" },
  // E — shared widely
  { at: 557.6, name: "swipe" },
  { at: 558.8, name: "pop" },
  { at: 560.3, name: "pop-small" },
  { at: 562.1, name: "pop" },
  { at: 563.8, name: "gasp" },
  { at: 564.1, name: "ding" },
  // F — new careers
  { at: 565.0, name: "swipe" },
  { at: 566.0, name: "footsteps", len: 1.4 },
  { at: 567.8, name: "pop" },
  { at: 568.8, name: "pop" },
  { at: 569.1, name: "pop" },
  { at: 569.8, name: "whoosh-soft" },
  { at: 570.8, name: "ding" },
  // G — spirituality
  { at: 572.4, name: "heavenly-shimmer1" },
  { at: 576.0, name: "slam" },
  { at: 577.6, name: "footsteps", len: 1.5 },
  { at: 578.4, name: "pop" },
  { at: 580.7, name: "pop" },
  { at: 583.9, name: "pop" },
  { at: 584.4, name: "pop" },
  { at: 584.6, name: "whoosh-soft" },
  { at: 585.8, name: "heavenly-shimmer2" },
];

export const PART5_FRAMES = framesFor(PART5_START, PART5_END);

export const WhenYouDiePart5: React.FC = () => (
  <Timeline scenes={PART5_SCENES} sfx={PART5_SFX} start={PART5_START} end={PART5_END} voice={VOICE} />
);
