// PART 6 — 11. The Message, the finale and the call to action (9:47.5 – 11:32.9)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { E_Science, F_Comfort, G_Finale, H_Outro } from "./finale";
import { A_Message, B_Truth, C_Doorway, D_Recap } from "./message";

export const PART6_START = 587.5;
export const PART6_END = 692.85;

export const PART6_SCENES: SceneDef[] = [
  { from: 587.5, to: 601.2, C: A_Message },
  { from: 601.2, to: 611.0, C: B_Truth },
  { from: 611.0, to: 622.0, C: C_Doorway },
  { from: 622.0, to: 637.9, C: D_Recap },
  { from: 637.9, to: 651.5, C: E_Science },
  { from: 651.5, to: 667.2, C: F_Comfort },
  { from: 667.2, to: 677.6, C: G_Finale },
  { from: 677.6, to: 692.85, C: H_Outro },
];

export const PART6_SFX: SfxCue[] = [
  // A — the message
  { at: 587.9, name: "swipe" },
  { at: 588.2, name: "heavenly-shimmer" },
  { at: 589.3, name: "pop" },
  { at: 591.1, name: "whoosh-soft" },
  { at: 591.4, name: "pop-small" },
  { at: 592.9, name: "footsteps", len: 0.9 },
  { at: 593.3, name: "ding" },
  { at: 595.3, name: "pop" },
  { at: 596.1, name: "pop" },
  { at: 599.4, name: "heavenly-shimmer1" },
  { at: 599.6, name: "slam" },
  // B — the real truth
  { at: 601.8, name: "whoosh" },
  { at: 604.0, name: "pop-small" },
  { at: 604.3, name: "pop" },
  { at: 604.9, name: "pop" },
  { at: 606.4, name: "pop-small" },
  { at: 608.0, name: "neuron-zap" },
  { at: 609.0, name: "tension-riser", len: 0.8 },
  { at: 609.7, name: "whoosh" },
  { at: 609.8, name: "ding" },
  { at: 610.3, name: "pop" },
  // C — a doorway, not a void
  { at: 612.4, name: "power-down", len: 1.0 },
  { at: 614.4, name: "door-light", gain: 0.3 },
  { at: 615.7, name: "heavenly-shimmer2" },
  { at: 619.0, name: "pop" },
  { at: 618.9, name: "footsteps", len: 1.6 },
  { at: 621.0, name: "ding" },
  // D — the recap
  { at: 622.5, name: "whoosh" },
  { at: 625.4, name: "pop-small" },
  { at: 625.8, name: "pop-small" },
  { at: 626.2, name: "pop-small" },
  { at: 626.6, name: "pop-small" },
  { at: 627.3, name: "pop" },
  { at: 627.6, name: "marker", len: 0.4 },
  { at: 628.6, name: "ding" },
  { at: 630.3, name: "pop" },
  { at: 632.9, name: "pop" },
  { at: 634.2, name: "door-light", gain: 0.3 },
  { at: 636.9, name: "pop" },
  // E — science can't yet explain
  { at: 638.4, name: "pop" },
  { at: 640.6, name: "pop-small" },
  { at: 642.2, name: "click" },
  { at: 642.4, name: "pop" },
  { at: 643.4, name: "pop-small" },
  { at: 645.1, name: "pop-small" },
  { at: 646.6, name: "pop" },
  { at: 649.8, name: "heavenly-shimmer" },
  { at: 650.5, name: "boom" },
  // F — comfort and challenge
  { at: 653.0, name: "pop" },
  { at: 653.8, name: "pop" },
  { at: 655.2, name: "door-light", gain: 0.25 },
  { at: 658.8, name: "pop" },
  { at: 660.8, name: "whoosh" },
  { at: 661.1, name: "pop" },
  { at: 661.9, name: "pop" },
  { at: 664.2, name: "pop" },
  { at: 664.8, name: "coins" },
  { at: 665.2, name: "ding" },
  // G — the finale
  { at: 667.6, name: "heavenly-shimmer1" },
  { at: 670.0, name: "whoosh" },
  { at: 670.8, name: "pop" },
  { at: 672.8, name: "pop" },
  { at: 674.1, name: "whoosh" },
  { at: 674.4, name: "slam" },
  { at: 675.3, name: "slam" },
  { at: 676.3, name: "boom" },
  // H — the ask
  { at: 678.0, name: "pop" },
  { at: 681.0, name: "pop" },
  { at: 684.0, name: "pop-small" },
  { at: 684.25, name: "pop-small" },
  { at: 684.5, name: "pop-small" },
  { at: 687.9, name: "pop" },
  { at: 688.4, name: "click" },
  { at: 689.3, name: "click" },
  { at: 691.7, name: "ding" },
];

export const PART6_FRAMES = framesFor(PART6_START, PART6_END);

export const WhenYouDiePart6: React.FC = () => (
  <Timeline scenes={PART6_SCENES} sfx={PART6_SFX} start={PART6_START} end={PART6_END} voice={VOICE} />
);
