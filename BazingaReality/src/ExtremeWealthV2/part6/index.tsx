// PART 6 — 9. THE NEUROSCIENCE: mirror neurons, Obhi's power prime, brain structure (7:57.9 – 9:40.6)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_Question, B_Latter, C_Mirror } from "./mirror";
import { D_Obhi, E_Dropped, F_Deeper, G_Careful } from "./obhi";

export const PART6_START = 477.9;
export const PART6_END = 580.6;

// Seven continuous sequences, linked by camera moves, a white flash and zoom-throughs
export const PART6_SCENES: SceneDef[] = [
  { from: 477.9, to: 490.4, C: A_Question },
  { from: 490.4, to: 498.4, C: B_Latter },
  { from: 498.4, to: 513.2, C: C_Mirror },
  { from: 513.2, to: 534.1, C: D_Obhi },
  { from: 534.1, to: 547.4, C: E_Dropped },
  { from: 547.4, to: 559.6, C: F_Deeper },
  { from: 559.6, to: 580.6, C: G_Careful },
];

export const PART6_SFX: SfxCue[] = [
  // A — is this a choice?
  { at: 480.1, name: "pop" },
  { at: 480.4, name: "ding" },
  { at: 481.9, name: "boing" },
  { at: 483.3, name: "footsteps", len: 1.1 },
  { at: 483.4, name: "whoosh-soft" },
  { at: 483.8, name: "slam" },
  { at: 486.3, name: "pop" },
  { at: 488.4, name: "ding" },
  // B — the latter; mirror neurons
  { at: 490.6, name: "swipe" },
  { at: 492.3, name: "slam" },
  { at: 493.3, name: "tension-riser", len: 0.4 },
  { at: 493.7, name: "boom" },
  { at: 495.5, name: "footsteps", len: 0.9 },
  { at: 496.3, name: "pop" },
  { at: 497.3, name: "heavenly-shimmer2" },
  { at: 497.8, name: "whoosh" },
  // C — the stubbed toe, the smile, the hardware
  { at: 499.0, name: "footsteps", len: 1.3 },
  { at: 500.3, name: "bonk" },
  { at: 500.5, name: "angry-grumble" },
  { at: 501.5, name: "pop" },
  { at: 502.0, name: "neuron-zap" },
  { at: 505.9, name: "ding" },
  { at: 506.5, name: "whoosh-soft" },
  { at: 507.6, name: "pop" },
  { at: 508.3, name: "whoosh" },
  { at: 509.0, name: "neuron-zap" },
  { at: 509.3, name: "pop" },
  { at: 510.6, name: "pop" },
  { at: 512.4, name: "buzzer-wrong" },
  // D — Obhi and the power prime
  { at: 513.2, name: "footsteps", len: 0.9 },
  { at: 514.8, name: "pop" },
  { at: 515.2, name: "marker", len: 0.5 },
  { at: 516.2, name: "heavenly-shimmer" },
  { at: 517.2, name: "whoosh-soft" },
  { at: 517.3, name: "footsteps", len: 1.0 },
  { at: 517.6, name: "pop" },
  { at: 518.5, name: "click" },
  { at: 518.55, name: "power-down", len: 1.0 },
  { at: 519.8, name: "ding" },
  { at: 521.0, name: "click" },
  { at: 521.3, name: "swipe" },
  { at: 524.3, name: "pop" },
  { at: 527.1, name: "marker", len: 2.6 },
  { at: 529.4, name: "ding" },
  { at: 530.3, name: "whoosh-soft" },
  { at: 530.7, name: "pop" },
  { at: 531.0, name: "beep-monitor", len: 1.5 },
  { at: 533.3, name: "whoosh" },
  // E — the mirroring drop
  { at: 534.4, name: "power-down", len: 0.9 },
  { at: 534.9, name: "slam" },
  { at: 535.4, name: "slam" },
  { at: 536.7, name: "footsteps", len: 0.9 },
  { at: 537.4, name: "ding" },
  { at: 538.5, name: "power-down", len: 1.6 },
  { at: 542.8, name: "pop" },
  { at: 544.2, name: "buzzer-wrong" },
  { at: 546.3, name: "glass-shatter" },
  { at: 546.5, name: "pop" },
  { at: 546.9, name: "whoosh" },
  // F — it goes deeper
  { at: 547.4, name: "tunnel-wind", gain: 0.2, len: 1.0 },
  { at: 548.4, name: "pop" },
  { at: 548.9, name: "whoosh-soft" },
  { at: 550.6, name: "pop" },
  { at: 551.0, name: "pop" },
  { at: 552.0, name: "beep-monitor", len: 1.2 },
  { at: 553.5, name: "power-down", len: 0.8 },
  { at: 555.4, name: "marker", len: 0.5 },
  { at: 558.6, name: "pop" },
  { at: 558.9, name: "pop" },
  // G — correlation vs causation
  { at: 560.3, name: "pop" },
  { at: 562.3, name: "slam" },
  { at: 563.4, name: "whoosh-soft" },
  { at: 563.7, name: "pop" },
  { at: 563.9, name: "pop" },
  { at: 564.3, name: "marker", len: 0.7 },
  { at: 566.0, name: "boing" },
  { at: 567.0, name: "swipe" },
  { at: 568.3, name: "footsteps", len: 1.0 },
  { at: 569.2, name: "pop" },
  { at: 570.3, name: "pop-small" },
  { at: 570.9, name: "power-down", len: 0.9 },
  { at: 571.9, name: "clock-tick", len: 1.6 },
  { at: 574.8, name: "swipe" },
  { at: 575.4, name: "ding" },
  { at: 577.7, name: "whoosh-soft" },
  { at: 579.0, name: "heavenly-shimmer1" },
];

export const PART6_FRAMES = framesFor(PART6_START, PART6_END);

export const ExtremeWealthV2Part6: React.FC = () => (
  <Timeline
    scenes={PART6_SCENES}
    sfx={PART6_SFX}
    start={PART6_START}
    end={PART6_END}
    voice={VOICE}
  />
);
