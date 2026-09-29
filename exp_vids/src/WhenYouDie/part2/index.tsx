// PART 2 — 2. Leaving the Body, 3. The Tunnel & The Light (1:29.2 – 3:50.5)
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef, Timeline, framesFor } from "../../ExtremeWealth/Timeline";
import { VOICE } from "../voice";
import { A_OutOfBody, B_Pam, C_Debate, D_Clarity } from "./body";
import { E_Pull, F_Tunnel, G_Light, H_Skeptic } from "./light";

export const PART2_START = 89.2;
export const PART2_END = 230.5;

export const PART2_SCENES: SceneDef[] = [
  { from: 89.2, to: 110.95, C: A_OutOfBody },
  { from: 110.95, to: 131.81, C: B_Pam },
  { from: 131.81, to: 146.9, C: C_Debate },
  { from: 146.9, to: 163.49, C: D_Clarity },
  { from: 163.49, to: 177.33, C: E_Pull },
  { from: 177.33, to: 194.83, C: F_Tunnel },
  { from: 194.83, to: 218.45, C: G_Light },
  { from: 218.45, to: 230.5, C: H_Skeptic },
];

export const PART2_SFX: SfxCue[] = [
  // A — out of body
  { at: 89.6, name: "swipe" },
  { at: 93.0, name: "whoosh-soft" },
  { at: 95.0, name: "whoosh-soft" },
  { at: 97.4, name: "footsteps", len: 1.4 },
  { at: 97.5, name: "beep-monitor", len: 1.2 },
  { at: 98.6, name: "pop" },
  { at: 99.8, name: "neuron-zap" },
  { at: 100.6, name: "marker", len: 0.5 },
  { at: 103.1, name: "ding" },
  { at: 104.0, name: "whoosh-soft" },
  { at: 108.8, name: "ding" },
  // B — Pam Reynolds
  { at: 112.0, name: "pop" },
  { at: 113.2, name: "pop" },
  { at: 115.0, name: "pop-small" },
  { at: 117.9, name: "flatline" },
  { at: 118.8, name: "power-down", len: 1.2 },
  { at: 121.8, name: "pop" },
  { at: 123.5, name: "whoosh-soft" },
  { at: 127.9, name: "pop" },
  { at: 129.6, name: "pop-small" },
  { at: 130.2, name: "pop-small" },
  // C — the debate
  { at: 131.9, name: "swipe" },
  { at: 132.7, name: "pop" },
  { at: 134.6, name: "pop-small" },
  { at: 134.9, name: "pop-small" },
  { at: 138.6, name: "marker", len: 0.6 },
  { at: 141.8, name: "marker", len: 0.5 },
  { at: 143.6, name: "whoosh" },
  { at: 144.4, name: "ding" },
  { at: 145.2, name: "pop" },
  // D — clarity, a brain under stress
  { at: 147.5, name: "pop" },
  { at: 148.6, name: "slam" },
  { at: 149.6, name: "ding" },
  { at: 151.4, name: "pop-small" },
  { at: 154.6, name: "whoosh-soft" },
  { at: 156.3, name: "ding" },
  { at: 158.3, name: "heartbeat", len: 1.6 },
  { at: 158.8, name: "pop" },
  { at: 160.2, name: "pop" },
  { at: 161.9, name: "pop-small" },
  { at: 162.2, name: "pop-small" },
  { at: 162.5, name: "pop-small" },
  // E — the pull
  { at: 163.6, name: "swipe" },
  { at: 167.6, name: "whoosh-soft" },
  { at: 169.0, name: "tunnel-wind", gain: 0.12, len: 2.5 },
  { at: 175.7, name: "whoosh" },
  { at: 176.8, name: "pop" },
  // F — the tunnel
  { at: 177.4, name: "tunnel-wind", gain: 0.2, len: 2.5 },
  { at: 178.6, name: "pop-small" },
  { at: 179.2, name: "pop-small" },
  { at: 180.9, name: "pop-small" },
  { at: 182.5, name: "tunnel-wind", gain: 0.25, len: 2.5 },
  { at: 183.5, name: "whoosh" },
  { at: 186.5, name: "pop-small" },
  { at: 188.9, name: "pop" },
  { at: 190.9, name: "whoosh-soft" },
  { at: 192.8, name: "whoosh" },
  { at: 194.3, name: "ding" },
  // G — the light
  { at: 195.0, name: "heavenly-shimmer1" },
  { at: 197.7, name: "ding" },
  { at: 199.2, name: "pop-small" },
  { at: 199.9, name: "pop-small" },
  { at: 200.6, name: "pop-small" },
  { at: 203.3, name: "pop" },
  { at: 203.5, name: "pop" },
  { at: 204.5, name: "pop" },
  { at: 208.4, name: "heavenly-shimmer2" },
  { at: 211.4, name: "pop" },
  { at: 212.3, name: "marker", len: 0.4 },
  { at: 213.1, name: "whoosh-soft" },
  { at: 217.3, name: "ding" },
  // H — skeptics, and a teaser
  { at: 218.7, name: "pop" },
  { at: 220.3, name: "pop" },
  { at: 220.8, name: "pop-small" },
  { at: 221.9, name: "swipe" },
  { at: 224.4, name: "whoosh-soft" },
  { at: 226.3, name: "ding" },
  { at: 227.3, name: "pop-small" },
  { at: 227.5, name: "pop-small" },
  { at: 228.9, name: "whoosh" },
  { at: 229.4, name: "pop" },
];

export const PART2_FRAMES = framesFor(PART2_START, PART2_END);

export const WhenYouDiePart2: React.FC = () => (
  <Timeline scenes={PART2_SCENES} sfx={PART2_SFX} start={PART2_START} end={PART2_END} voice={VOICE} />
);
