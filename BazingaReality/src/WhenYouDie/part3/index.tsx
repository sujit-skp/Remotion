// PART 3 — 4. The Welcome, 5. The Life Review, 6. The Border (3:50.5 – 6:00.0)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { G_River, H_Return } from "./border";
import { D_Review, E_Ripple, F_Questions } from "./review";
import { A_Welcome, B_Anita, C_Reunion } from "./welcome";

export const PART3_START = 230.5;
export const PART3_END = 359.95;

export const PART3_SCENES: SceneDef[] = [
  { from: 230.5, to: 252.0, C: A_Welcome },
  { from: 252.0, to: 265.26, C: B_Anita },
  { from: 265.26, to: 273.21, C: C_Reunion },
  { from: 273.21, to: 297.24, C: D_Review },
  { from: 297.24, to: 312.59, C: E_Ripple },
  { from: 312.59, to: 334.49, C: F_Questions },
  { from: 334.49, to: 353.17, C: G_River },
  { from: 353.17, to: 359.95, C: H_Return },
];

export const PART3_SFX: SfxCue[] = [
  // A — the welcome
  { at: 230.8, name: "swipe" },
  { at: 231.0, name: "whoosh-soft" },
  { at: 234.8, name: "heavenly-shimmer" },
  { at: 239.0, name: "ding" },
  { at: 242.0, name: "pop" },
  { at: 242.8, name: "pop" },
  { at: 243.4, name: "pop" },
  { at: 244.6, name: "pop" },
  { at: 248.7, name: "pop" },
  { at: 249.0, name: "ding" },
  { at: 250.4, name: "pop-small" },
  { at: 250.7, name: "marker", len: 0.4 },
  // B — Anita Moorjani
  { at: 252.1, name: "beep-monitor", len: 1.5 },
  { at: 252.2, name: "pop" },
  { at: 253.6, name: "pop-small" },
  { at: 254.1, name: "pop-small" },
  { at: 255.4, name: "whoosh-soft" },
  { at: 256.7, name: "heavenly-shimmer1" },
  { at: 259.0, name: "pop" },
  { at: 260.3, name: "whoosh" },
  { at: 261.2, name: "neuron-zap" },
  { at: 262.2, name: "ding" },
  { at: 263.6, name: "pop-small" },
  { at: 264.1, name: "pop" },
  // C — reunion
  { at: 266.9, name: "heavenly-shimmer2" },
  { at: 271.0, name: "ding" },
  { at: 271.9, name: "marker", len: 0.4 },
  // D — the life review
  { at: 273.3, name: "swipe" },
  { at: 276.8, name: "whoosh" },
  { at: 277.0, name: "camera-shutter", len: 0.6 },
  { at: 279.2, name: "slam" },
  { at: 279.4, name: "marker", len: 0.4 },
  { at: 280.8, name: "whoosh-soft" },
  { at: 282.6, name: "ding" },
  { at: 283.8, name: "whoosh" },
  { at: 285.4, name: "pop" },
  { at: 290.3, name: "swipe" },
  { at: 293.6, name: "ding" },
  { at: 295.5, name: "power-down", len: 0.9 },
  // E — the ripple
  { at: 298.2, name: "pop" },
  { at: 303.0, name: "whoosh-soft" },
  { at: 305.6, name: "ding" },
  { at: 306.6, name: "pop-small" },
  { at: 308.1, name: "power-down", len: 1.0 },
  { at: 309.1, name: "slam" },
  { at: 310.6, name: "whoosh" },
  { at: 311.4, name: "glass-shatter" },
  // F — the questions
  { at: 314.4, name: "heavenly-shimmer" },
  { at: 318.7, name: "pop" },
  { at: 320.6, name: "pop" },
  { at: 324.4, name: "slam" },
  { at: 324.6, name: "marker", len: 0.4 },
  { at: 325.5, name: "ding" },
  { at: 326.0, name: "pop-small" },
  { at: 326.3, name: "pop-small" },
  { at: 327.2, name: "pop-small" },
  { at: 327.7, name: "slam" },
  { at: 328.7, name: "cash-register", len: 1.2 },
  { at: 330.0, name: "whoosh-soft" },
  { at: 332.0, name: "heavenly-shimmer1" },
  { at: 332.8, name: "pop" },
  // G — the border
  { at: 334.6, name: "swipe" },
  { at: 336.7, name: "pop-small" },
  { at: 337.6, name: "pop-small" },
  { at: 339.0, name: "pop" },
  { at: 341.6, name: "pop" },
  { at: 342.9, name: "pop" },
  { at: 345.2, name: "whoosh-soft" },
  { at: 346.3, name: "pop" },
  { at: 349.4, name: "heartbeat", len: 1.2 },
  { at: 351.6, name: "ding" },
  // H — the return
  { at: 353.2, name: "tunnel-wind", gain: 0.22, len: 1.8 },
  { at: 354.0, name: "pop-small" },
  { at: 355.0, name: "whoosh" },
  { at: 355.35, name: "slam" },
  { at: 355.4, name: "neuron-zap" },
  { at: 356.0, name: "gasp" },
  { at: 357.4, name: "beep-monitor", len: 1.4 },
  { at: 358.4, name: "pop" },
  { at: 358.6, name: "pop" },
  { at: 359.2, name: "ding" },
];

export const PART3_FRAMES = framesFor(PART3_START, PART3_END);

export const WhenYouDiePart3: React.FC = () => (
  <Timeline scenes={PART3_SCENES} sfx={PART3_SFX} start={PART3_START} end={PART3_END} voice={VOICE} />
);
