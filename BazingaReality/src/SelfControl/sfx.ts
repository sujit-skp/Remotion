// Story 14 copy of src/Detach/sfx.ts (same families + per-file levels measured for Story 13).
// Story 13 sound rules (copied from Story 12) (as Story 07/08; copied from src/Aware/sfx.ts): light cues often (pops, clicks, dings, soft whooshes); heavy cues at most one per
// 30–45 s on key beats. Every sound used twice has a variant family (3+ files) and the same file never repeats within
// ~30 s — rotate14() spreads each cue over its family story-wide; varietyProblems() is the pre-render check.
import { SfxCue, SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";

export const STORY14_GROUPS: readonly (readonly SfxName[])[] = [
  [
    "pop",
    "pop-synth",
    "pop-synth1",
    "pop-synth2",
    "pop-v",
    "pop-v1",
    "pop-v2",
    "pop-v3",
  ],
  [
    "pop-small",
    "pop-small-synth",
    "pop-small-synth1",
    "pop-small-synth2",
    "pop-small-v",
    "pop-small-v1",
    "pop-small-v2",
    "pop-small-v3",
    "pop-small-v4",
  ],
  [
    "click",
    "click-synth",
    "click-synth1",
    "click-synth2",
    "click-v",
    "click-v1",
    "click-v2",
    "click-v3",
  ],
  [
    "whoosh-soft",
    "whoosh-soft-synth",
    "whoosh-soft-synth1",
    "whoosh-soft-synth2",
  ],
  ["whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"],
  [
    "swipe",
    "swipe-synth",
    "swipe-synth1",
    "swipe-synth2",
    "swipe-v",
    "swipe-v1",
    "swipe-v2",
    "swipe-v3",
  ],
  ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
  ["notification", "notification1", "notification-v", "notification-v1", "notification-v2"],
  ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2"],
  [
    "camera-shutter",
    "camera-shutter-synth",
    "camera-shutter-synth1",
    "camera-shutter-synth2",
    "camera-shutter-synth3",
  ],
  ["sea-waves-synth", "sea-waves-synth1"],
  ["marker", "marker-synth", "marker-synth1", "marker-synth2"],
  ["clock-tick", "clock-tick-synth", "clock-tick-synth1", "clock-tick-synth2"],
  ["heartbeat", "heartbeat-synth", "heartbeat-synth1", "heartbeat-synth2"],
  ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"],
  ["neuron-zap", "neuron-zap-synth", "neuron-zap-synth1", "neuron-zap-synth2"],
  ["stone-grind", "stone-grind-synth", "stone-grind-synth1", "stone-grind-synth2"],
  ["boing", "boing-synth", "boing-synth1", "boing-synth2"],
  ["squeak", "squeak1", "squeak-synth", "squeak-synth1", "squeak-synth2"],
  ["clank", "clank1", "clank-synth", "clank-synth1", "clank-synth2"],
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2", "heavenly-shimmer-synth", "heavenly-shimmer-synth1"],
  ["footsteps", "footsteps-synth", "footsteps-synth1", "footsteps-synth2"],
  ["drip", "drip1", "drip2"],
  ["deskbell", "deskbell1", "deskbell2"],
  ["knock", "knock1", "knock2"],
  ["clink", "clink1", "clink-v", "clink-v1", "clink-v2"],
  ["splash", "splash1", "splash-v"],
  ["splat", "splat1", "splat-v"],
  ["phone-buzz", "phone-buzz-v", "phone-buzz-v1"],
  // Story 14 additions
  ["aura-hum", "aura-hum-synth", "aura-hum-synth1", "aura-hum-synth2"],
  ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
];

// Per-file trims from scripts/sfx-levels.py (2026-11-20): each file's loudest 400 ms ≥ 10 dB under the voice's speech RMS
// (bells/chimes ≥ 18 dB), with 1 dB to spare. Applied after rotation, so the rotated file gets its own trim.
// heavy families measured in the rendered film (qc-film, 2026-11-25): as loud as the voice or louder at 4:32, 8:50,
// 17:01, 20:29, 32:09, 33:40 → pulled to >= 10 dB under the voice
const LOUD_FAMILY: Partial<Record<SfxName, number>> = {
  // Story 14 mixcheck (2026-11-27): power-downs 8.5 dB and a zap 9.8 dB under the voice → about 3 dB lower
  "power-down": 0.12, "power-down-synth": 0.12, "power-down-synth1": 0.12, "power-down-synth2": 0.12, "power-down-synth3": 0.12,
  "neuron-zap": 0.24, "neuron-zap-synth": 0.24, "neuron-zap-synth1": 0.24, "neuron-zap-synth2": 0.24,
  boom: 0.28,
};
const STORY14_LEVEL: Partial<Record<SfxName, number>> = {
  "phone-buzz": 0.78,
  "ding-synth1": 0.82,
  "neuron-zap": 0.8,
  "boing-synth": 0.64,
  "boing-synth1": 0.65,
  "boing-synth2": 0.78,
  "power-down": 0.79,
  "power-down-synth": 0.87,
  "door-light": 0.068,
  // 8.5–9.7 dB under the voice in the film QC (2026-11-25) → about 2 dB down
  "pop-synth1": 0.78,
  "pop-small-v1": 0.78,
  "phone-buzz-v": 0.78,
  // bells/chimes measured in the rendered mix (scripts/mix-check.py, 2026-11-20): pushed to >= 19 dB under the voice
  ding: 0.73,
  "ding-synth2": 0.61,
  "sparkle-twinkle1": 0.84,
  "sparkle-twinkle2": 0.59,
  "heavenly-shimmer1": 0.68,
};

export const rotate14 = (cues: readonly SfxCue[]) =>
  rotateVariants(
    [...cues].sort((a, b) => a.at - b.at),
    STORY14_GROUPS,
  )
    .map((c) => (STORY14_LEVEL[c.name] ? { ...c, gain: (c.gain ?? 1) * (STORY14_LEVEL[c.name] ?? 1) } : c))
    .map((c) => (LOUD_FAMILY[c.name] ? { ...c, gain: (c.gain ?? 1) * (LOUD_FAMILY[c.name] ?? 1) } : c));

/** A name used 2+ times story-wide with no family of 3+, or the same file twice within `gap` s. */
export const varietyProblems = (
  cues: readonly SfxCue[],
  gap = 30,
): string[] => {
  const out: string[] = [];
  const uses = new Map<string, number>();
  for (const c of cues) uses.set(c.name, (uses.get(c.name) ?? 0) + 1);
  for (const [name, n] of uses) {
    const fam = STORY14_GROUPS.find((g) => g.includes(name as SfxName));
    if (n > 1 && (!fam || fam.length < 3))
      out.push(`${name}: used ${n}x but has no variant family`);
  }
  const last = new Map<string, number>();
  for (const c of rotate14(cues)) {
    const prev = last.get(c.name);
    if (prev !== undefined && c.at - prev < gap)
      out.push(
        `${c.name}: same file again after ${(c.at - prev).toFixed(1)} s (at ${c.at.toFixed(1)} s)`,
      );
    last.set(c.name, c.at);
  }
  return out;
};
