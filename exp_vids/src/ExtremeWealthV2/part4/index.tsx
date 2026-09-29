// PART 4 (v2) — 7. FRICTION: the thesis (4:36.1 – 5:59.2)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { E_Deletes, F_Traffic, G_YesMachine, H_Heaven, I_Atrophy } from "./deletes";
import { A_Turn, B_Declining, C_Friction, D_Lessons } from "./thesis";

export const PART4_START = 276.1;
export const PART4_END = 359.2;

// Nine continuous sequences (8 hard cuts in 83 s); the camera travels inside each set
export const PART4_SCENES: SceneDef[] = [
  { from: 276.1, to: 285.5, C: A_Turn },
  { from: 285.5, to: 293.4, C: B_Declining },
  { from: 293.4, to: 308.0, C: C_Friction },
  { from: 308.0, to: 320.9, C: D_Lessons },
  { from: 320.9, to: 332.3, C: E_Deletes },
  { from: 332.3, to: 336.5, C: F_Traffic },
  { from: 336.5, to: 343.7, C: G_YesMachine },
  { from: 343.7, to: 349.9, C: H_Heaven },
  { from: 349.9, to: 359.2, C: I_Atrophy },
];

// Each cue sits on an on-screen moment
export const PART4_SFX: SfxCue[] = [
  // A — the turn, the dark version underneath
  { at: 276.2, name: "footsteps", len: 1.3 },
  { at: 277.6, name: "whoosh-soft" },
  { at: 278.0, name: "record-scratch" },
  { at: 279.2, name: "pop-small" },
  { at: 280.75, name: "ding" },
  { at: 280.9, name: "pop" },
  { at: 282.6, name: "whoosh" },
  { at: 282.7, name: "slam" },
  { at: 283.9, name: "whoosh-soft" },
  { at: 284.1, name: "heartbeat", len: 1.4 },
  // B — flat vs declining
  { at: 285.6, name: "swipe" },
  { at: 286.4, name: "marker", len: 0.9 },
  { at: 287.0, name: "pop-small" },
  { at: 288.0, name: "marker", len: 1.6 },
  { at: 289.3, name: "power-down" },
  { at: 290.2, name: "whoosh-soft" },
  { at: 290.9, name: "ding" },
  { at: 291.6, name: "pop" },
  { at: 291.8, name: "pop" },
  { at: 292.5, name: "pop-small" },
  // C — friction everywhere (whip pans along the comic strip)
  { at: 293.85, name: "swipe" },
  { at: 294.0, name: "whoosh-soft" },
  { at: 295.4, name: "bonk" },
  { at: 295.6, name: "slam" },
  { at: 296.6, name: "pop-small" },
  { at: 296.85, name: "pop-small" },
  { at: 297.1, name: "pop-small" },
  { at: 297.35, name: "pop-small" },
  { at: 297.45, name: "slam" },
  { at: 297.75, name: "whoosh" },
  { at: 298.2, name: "pop" },
  { at: 298.95, name: "whoosh" },
  { at: 299.25, name: "pop" },
  { at: 299.55, name: "car-horn" },
  { at: 300.25, name: "whoosh" },
  { at: 300.4, name: "phone-hold", len: 1.1 },
  { at: 301.6, name: "whoosh" },
  { at: 302.1, name: "buzzer-wrong" },
  { at: 302.6, name: "whoosh" },
  { at: 302.9, name: "pop" },
  { at: 303.3, name: "slam" },
  { at: 304.4, name: "pop-small" },
  { at: 304.6, name: "pop-small" },
  { at: 304.8, name: "pop-small" },
  { at: 305.3, name: "whoosh-soft" },
  { at: 306.4, name: "pop" },
  { at: 306.9, name: "crickets", len: 1.0 },
  // D — the lessons of friction
  { at: 308.4, name: "footsteps", len: 1.0 },
  { at: 309.2, name: "marker", len: 0.6 },
  { at: 309.45, name: "pop" },
  { at: 310.1, name: "marker", len: 0.4 },
  { at: 310.95, name: "whoosh-soft" },
  { at: 311.7, name: "angry-grumble" },
  { at: 312.6, name: "swipe" },
  { at: 313.1, name: "marker", len: 0.6 },
  { at: 313.5, name: "marker", len: 0.6 },
  { at: 314.2, name: "pop-small" },
  { at: 315.6, name: "marker", len: 0.7 },
  { at: 317.9, name: "marker", len: 0.8 },
  { at: 319.4, name: "pop-small" },
  // E — a person among people; deleted; the VIP door
  { at: 322.5, name: "pop-small" },
  { at: 323.3, name: "pop-small" },
  { at: 324.1, name: "pop-small" },
  { at: 325.0, name: "ding" },
  { at: 326.6, name: "footsteps", len: 0.7 },
  { at: 326.75, name: "pop" },
  { at: 326.95, name: "pop-small" },
  { at: 327.45, name: "click" },
  { at: 327.55, name: "power-down" },
  { at: 328.05, name: "slam" },
  { at: 328.9, name: "swipe" },
  { at: 329.1, name: "footsteps", len: 1.6 },
  { at: 330.4, name: "door-light", gain: 0.3 },
  { at: 331.65, name: "ding" },
  // F — no traffic
  { at: 332.45, name: "car-horn" },
  { at: 333.3, name: "car-horn" },
  { at: 334.2, name: "car-zoom", len: 0.8 },
  { at: 334.6, name: "pop-small" },
  { at: 334.95, name: "swipe" },
  { at: 335.35, name: "pop-small" },
  { at: 335.7, name: "helicopter", len: 0.8 },
  // G — the no → yes machine
  { at: 337.6, name: "whoosh" },
  { at: 337.7, name: "buzzer-wrong" },
  { at: 337.9, name: "bonk" },
  { at: 338.6, name: "whoosh-soft" },
  { at: 338.95, name: "pop" },
  { at: 339.1, name: "pop-small" },
  { at: 339.75, name: "pop" },
  { at: 339.9, name: "pop-small" },
  { at: 340.4, name: "pop-small" },
  { at: 340.52, name: "pop-small" },
  { at: 340.64, name: "pop-small" },
  { at: 342.0, name: "click" },
  { at: 342.1, name: "clock-tick", len: 0.8 },
  { at: 342.9, name: "ding" },
  // H — zero friction, heaven?
  { at: 344.5, name: "power-down" },
  { at: 346.1, name: "slam" },
  { at: 346.6, name: "heavenly-shimmer2" },
  { at: 347.0, name: "pop" },
  { at: 347.9, name: "whoosh-soft" },
  { at: 348.9, name: "pop-small" },
  // I — exercise, atrophy, empathy
  { at: 350.3, name: "pop" },
  { at: 351.0, name: "pop-small" },
  { at: 352.5, name: "record-scratch" },
  { at: 352.6, name: "sad-trombone", len: 0.8 },
  { at: 353.3, name: "power-down" },
  { at: 353.7, name: "click" },
  { at: 353.8, name: "whoosh" },
  { at: 354.5, name: "heartbeat", len: 3.0 },
  { at: 355.25, name: "pop-small" },
  { at: 356.4, name: "tension-riser", len: 1.5 },
  { at: 357.9, name: "boom" },
  { at: 358.3, name: "slam" },
];

export const PART4_FRAMES = framesFor(PART4_START, PART4_END);

export const ExtremeWealthV2Part4: React.FC = () => (
  <Timeline scenes={PART4_SCENES} sfx={PART4_SFX} start={PART4_START} end={PART4_END} voice={VOICE} />
);
