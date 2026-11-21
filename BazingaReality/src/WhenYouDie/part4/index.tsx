// PART 4 — 7. What Science Says, 8. Seeing the Impossible (6:00.0 – 8:04.0)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { D_Dentures, E_MariaShoe, F_Testimony, G_Gap } from "./cases";
import { A_Contradiction, B_Theories, C_Veridical } from "./science";

export const PART4_START = 359.95;
export const PART4_END = 484.0;

export const PART4_SCENES: SceneDef[] = [
  { from: 359.95, to: 370.0, C: A_Contradiction },
  { from: 370.0, to: 398.3, C: B_Theories },
  { from: 398.3, to: 413.0, C: C_Veridical },
  { from: 413.0, to: 434.99, C: D_Dentures },
  { from: 434.99, to: 455.58, C: E_MariaShoe },
  { from: 455.58, to: 461.43, C: F_Testimony },
  { from: 461.43, to: 484.0, C: G_Gap },
];

export const PART4_SFX: SfxCue[] = [
  // A — the contradiction
  { at: 360.3, name: "swipe" },
  { at: 360.6, name: "heartbeat", len: 1.2 },
  { at: 363.4, name: "pop" },
  { at: 365.0, name: "slam" },
  { at: 366.8, name: "pop" },
  { at: 367.6, name: "ding" },
  { at: 368.4, name: "power-down", len: 1.2 },
  // B — the theories
  { at: 370.9, name: "pop" },
  { at: 372.8, name: "swipe" },
  { at: 375.8, name: "whoosh-soft" },
  { at: 377.5, name: "swipe" },
  { at: 378.4, name: "pop-small" },
  { at: 382.6, name: "swipe" },
  { at: 384.5, name: "neuron-zap" },
  { at: 386.9, name: "swipe" },
  { at: 389.3, name: "glitch", len: 0.8 },
  { at: 392.8, name: "ding" },
  { at: 393.6, name: "pop" },
  { at: 395.8, name: "pop" },
  { at: 396.8, name: "slam" },
  // C — veridical perception
  { at: 398.5, name: "swipe" },
  { at: 399.8, name: "tension-riser", len: 2.5 },
  { at: 403.4, name: "boom" },
  { at: 405.0, name: "whoosh-soft" },
  { at: 407.6, name: "whoosh-soft" },
  { at: 408.0, name: "ding" },
  { at: 410.3, name: "pop" },
  { at: 412.1, name: "slam" },
  // D — the dentures
  { at: 413.5, name: "swipe" },
  { at: 414.5, name: "pop" },
  { at: 416.1, name: "beep-monitor", len: 1.1 },
  { at: 417.2, name: "neuron-zap" },
  { at: 418.9, name: "pop" },
  { at: 420.1, name: "whoosh" },
  { at: 423.4, name: "pop-small" },
  { at: 423.6, name: "footsteps", len: 0.9 },
  { at: 424.6, name: "click" },
  { at: 425.4, name: "pop-small" },
  { at: 425.8, name: "click" },
  { at: 427.0, name: "whoosh" },
  { at: 428.1, name: "click" },
  { at: 428.3, name: "gasp" },
  { at: 428.6, name: "ding" },
  { at: 430.0, name: "pop" },
  { at: 432.2, name: "whoosh-soft" },
  { at: 433.3, name: "pop" },
  // E — Maria's shoe
  { at: 436.3, name: "pop" },
  { at: 439.8, name: "beep-monitor", len: 1.0 },
  { at: 441.4, name: "whoosh-soft" },
  { at: 443.5, name: "whoosh" },
  { at: 444.7, name: "ding" },
  { at: 446.3, name: "pop-small" },
  { at: 448.4, name: "whoosh" },
  { at: 448.6, name: "footsteps", len: 1.3 },
  { at: 450.0, name: "whoosh" },
  { at: 451.6, name: "slam" },
  { at: 453.8, name: "whoosh-soft" },
  { at: 455.0, name: "ding" },
  // F — the debate
  { at: 455.7, name: "swipe" },
  { at: 456.4, name: "pop" },
  { at: 459.0, name: "pop" },
  { at: 460.2, name: "angry-grumble", len: 1.0 },
  { at: 460.4, name: "slam" },
  // G — the gap
  { at: 462.4, name: "pop-small" },
  { at: 462.6, name: "pop-small" },
  { at: 462.8, name: "pop-small" },
  { at: 464.2, name: "slam" },
  { at: 464.5, name: "pop" },
  { at: 465.6, name: "pop" },
  { at: 466.4, name: "marker", len: 0.4 },
  { at: 468.4, name: "whoosh" },
  { at: 468.6, name: "beep-monitor", len: 0.8 },
  { at: 471.7, name: "pop" },
  { at: 476.3, name: "slam" },
  { at: 480.4, name: "swipe" },
  { at: 481.4, name: "pop-small" },
  { at: 482.7, name: "boom" },
  { at: 483.6, name: "pop" },
];

export const PART4_FRAMES = framesFor(PART4_START, PART4_END);

export const WhenYouDiePart4: React.FC = () => (
  <Timeline scenes={PART4_SCENES} sfx={PART4_SFX} start={PART4_START} end={PART4_END} voice={VOICE} />
);
