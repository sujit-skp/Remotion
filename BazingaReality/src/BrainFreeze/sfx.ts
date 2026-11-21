// Story 06 sound rules (same as Stories 04–05): light cues often (pops, clicks, dings, soft whooshes);
// heavy cues (siren, slam, riser, heartbeat…) at most one per 30–45 s. Variant families rotate story-wide.
import { SfxCue, SfxName, rotateVariants } from "../ExtremeWealth/lib/sfx";

export const STORY06_GROUPS: readonly (readonly SfxName[])[] = [
  ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"],
  ["pop", "pop-synth", "pop-synth1", "pop-synth2"],
  ["pop-small", "pop-small-synth", "pop-small-synth1", "pop-small-synth2"],
  ["click", "click-synth", "click-synth1", "click-synth2"],
  ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
  ["whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"],
  ["swipe", "swipe-synth", "swipe-synth1", "swipe-synth2"],
  ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
  ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
  ["notification", "notification1"],
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["squeak", "squeak1"],
  ["clank", "clank1"],
];

export const rotate06 = (cues: readonly SfxCue[]) => rotateVariants([...cues].sort((a, b) => a.at - b.at), STORY06_GROUPS);
