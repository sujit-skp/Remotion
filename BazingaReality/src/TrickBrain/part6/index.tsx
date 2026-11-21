// PART 6 — Recap, conclusion and call to action (9:28.7 – 10:34.4)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { C_Smarter, D_Comments } from "./finale";
import { A_WarOver, B_FourTricks } from "./recap";

export const PART6_START = 568.7;
// The voice ends at 633.65; the last frame holds to 634.4
export const PART6_END = 634.4;

export const PART6_SCENES: SceneDef[] = [
  { from: 568.7, to: 580.06, C: A_WarOver },
  { from: 580.06, to: 604.03, C: B_FourTricks },
  { from: 604.03, to: 624.04, C: C_Smarter },
  { from: 624.04, to: 634.4, C: D_Comments },
];

export const PART6_SFX: SfxCue[] = [
  // A — the war is over
  { at: 568.76, name: "swipe" },
  { at: 570.12, name: "slam" },
  { at: 571.0, name: "swipe" },
  { at: 571.92, name: "pop" },
  { at: 572.3, name: "boing" },
  { at: 572.9, name: "swipe" },
  { at: 573.32, name: "heavenly-shimmer" },
  { at: 574.4, name: "footsteps", len: 1.2 },
  { at: 575.59, name: "bonk" },
  { at: 576.61, name: "pop" },
  { at: 577.0, name: "boing" },
  { at: 577.93, name: "pop" },
  { at: 579.0, name: "pop-small" },
  // B — four tricks
  { at: 580.4, name: "whoosh" },
  { at: 581.6, name: "whoosh-soft" },
  { at: 582.6, name: "boing" },
  { at: 583.16, name: "pop" },
  { at: 584.56, name: "pop" },
  { at: 584.75, name: "clock-tick", len: 0.9 },
  { at: 585.8, name: "whoosh" },
  { at: 586.7, name: "candy-jar", len: 1.0 },
  { at: 587.7, name: "pop-small" },
  { at: 588.0, name: "pop-small" },
  { at: 588.41, name: "click" },
  { at: 588.68, name: "pop-small" },
  { at: 589.72, name: "pop" },
  { at: 591.4, name: "whoosh" },
  { at: 592.52, name: "swipe" },
  { at: 593.2, name: "pop-small" },
  { at: 594.64, name: "pop" },
  { at: 594.8, name: "marker", len: 1.0 },
  { at: 595.6, name: "pop-small" },
  { at: 597.36, name: "ding" },
  { at: 599.1, name: "whoosh" },
  { at: 600.82, name: "pop" },
  { at: 602.94, name: "whoosh-soft" },
  { at: 603.15, name: "whoosh" },
  { at: 603.5, name: "heavenly-shimmer1" },
  { at: 603.8, name: "pop-small" },
  // C — work smarter
  { at: 604.6, name: "angry-grumble", len: 1.5 },
  { at: 605.95, name: "pop" },
  { at: 606.25, name: "buzzer-wrong" },
  { at: 606.74, name: "pop-small" },
  { at: 607.15, name: "bonk" },
  { at: 608.3, name: "whoosh" },
  { at: 609.94, name: "neuron-zap" },
  { at: 610.25, name: "pop" },
  { at: 611.6, name: "whoosh-soft" },
  { at: 612.0, name: "pop" },
  { at: 612.91, name: "whoosh" },
  { at: 614.0, name: "boing" },
  { at: 614.4, name: "typing", len: 1.4 },
  { at: 615.54, name: "ding" },
  { at: 617.71, name: "pop" },
  { at: 617.95, name: "slam" },
  { at: 619.35, name: "heavenly-shimmer2" },
  { at: 619.4, name: "pop" },
  { at: 620.49, name: "whoosh" },
  { at: 620.8, name: "swipe" },
  { at: 621.65, name: "pop-small" },
  { at: 622.57, name: "pop" },
  { at: 622.65, name: "whoosh-soft" },
  { at: 622.95, name: "pop-small" },
  { at: 623.24, name: "pop" },
  // D — comments, like, subscribe
  { at: 625.19, name: "pop" },
  { at: 625.73, name: "clock-tick", len: 0.8 },
  { at: 626.73, name: "pop" },
  { at: 627.1, name: "typing", len: 2.4 },
  { at: 628.52, name: "pop-small" },
  { at: 628.68, name: "pop-small" },
  { at: 628.84, name: "pop-small" },
  { at: 629.0, name: "pop-small" },
  { at: 631.07, name: "pop" },
  { at: 631.45, name: "pop" },
  { at: 631.75, name: "click" },
  { at: 631.9, name: "pop-small" },
  { at: 632.2, name: "click" },
  { at: 633.03, name: "heavenly-shimmer" },
];

export const PART6_FRAMES = framesFor(PART6_START, PART6_END);

export const TrickBrainPart6: React.FC = () => <Timeline scenes={PART6_SCENES} sfx={PART6_SFX} start={PART6_START} end={PART6_END} voice={VOICE} />;
