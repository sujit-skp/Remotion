// Story 07 sound rules (as Stories 04–06): light cues often (pops, clicks, dings, soft whooshes); heavy cues
// (slam, boom, heartbeat, riser, glitch…) at most one per 30–45 s, on key beats only. Variant families rotate story-wide.
import { SfxCue, SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";

export const STORY07_GROUPS: readonly (readonly SfxName[])[] = [
  ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"],
  ["pop", "pop-synth", "pop-synth1", "pop-synth2", "pop-v", "pop-v1", "pop-v2", "pop-v3"],
  ["pop-small", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-v3", "pop-small-v4"],
  ["click", "click-synth", "click-synth1", "click-synth2", "click-v", "click-v1", "click-v2", "click-v3"],
  ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
  ["whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"],
  ["swipe", "swipe-synth", "swipe-synth1", "swipe-synth2", "swipe-v", "swipe-v1", "swipe-v2", "swipe-v3"],
  ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
  ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
  ["notification", "notification1"],
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2"],
  ["drip", "drip1", "drip2"],
  ["squeak", "squeak1", "squeak-synth", "squeak-synth1", "squeak-synth2"],
  ["clank", "clank1", "clank-synth", "clank-synth1", "clank-synth2"],
  ["camera-shutter", "camera-shutter-synth", "camera-shutter-synth1", "camera-shutter-synth2", "camera-shutter-synth3"],
  ["heartbeat", "heartbeat-synth", "heartbeat-synth1", "heartbeat-synth2"],
  ["crunch-synth", "crunch-synth1", "crunch-synth2"],
  ["boom", "boom-synth", "boom-synth1", "boom-synth2", "boom-synth3"],
  ["marker", "marker-synth", "marker-synth1", "marker-synth2"],
  ["neuron-zap", "neuron-zap-synth", "neuron-zap-synth1", "neuron-zap-synth2"],
  ["clock-tick", "clock-tick-synth", "clock-tick-synth1", "clock-tick-synth2"],
  ["footsteps", "footsteps-synth", "footsteps-synth1", "footsteps-synth2"],
  ["scrub", "scrub-synth", "scrub-synth1", "scrub-synth2"],
  ["dingdong", "dingdong-synth", "dingdong-synth1", "dingdong-synth2"],
];

export const rotate07 = (cues: readonly SfxCue[]) => rotateVariants([...cues].sort((a, b) => a.at - b.at), STORY07_GROUPS);

/** User rule (2026-10-21): a sound that repeats must have variants — the same file again and again is irritating.
 *  Returns problems: a name used 2+ times story-wide with no family of 3+, or the same file twice within `gap` s. */
export const varietyProblems = (cues: readonly SfxCue[], gap = 30): string[] => {
  const out: string[] = [];
  const uses = new Map<string, number>();
  for (const c of cues) uses.set(c.name, (uses.get(c.name) ?? 0) + 1);
  for (const [name, n] of uses) {
    const fam = STORY07_GROUPS.find((g) => g.includes(name as SfxName));
    if (n > 1 && (!fam || fam.length < 3)) out.push(`${name}: used ${n}x but has no variant family`);
  }
  const last = new Map<string, number>();
  for (const c of rotate07(cues)) {
    const prev = last.get(c.name);
    if (prev !== undefined && c.at - prev < gap) out.push(`${c.name}: same file again after ${(c.at - prev).toFixed(1)} s (at ${c.at.toFixed(1)} s)`);
    last.set(c.name, c.at);
  }
  return out;
};
