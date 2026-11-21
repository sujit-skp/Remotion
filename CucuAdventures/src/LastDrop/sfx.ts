// Sound-effect cues, timed off the voiceover. Every sound lives in the shared library public/sfx/ (hard links to BazingaReality/public/sfx).
// Each scene exports its own S<n>_CUES; the iris whoosh between scenes is added here.
import { LINES, SECTIONS } from "./timing";
import { Cue, each } from "./cues";
import { S1_CUES } from "./scenes/S1Hook";
import { S2_CUES } from "./scenes/S2Sunnyville";
import { S3_CUES } from "./scenes/S3Nothing";
import { S4_CUES } from "./scenes/S4Tank";
import { S5_CUES } from "./scenes/S5Door";
import { S6_CUES } from "./scenes/S6Wally";
import { S7_CUES } from "./scenes/S7LostLand";
import { S8_CUES } from "./scenes/S8Cycle";
import { S9_CUES } from "./scenes/S9Village";
import { S10_CUES } from "./scenes/S10Monster";
import { S11_CUES } from "./scenes/S11Race";
import { S12_CUES } from "./scenes/S12Garden";
import { S13_CUES } from "./scenes/S13Challenge";
import { S14_CUES } from "./scenes/S14LastDrop";
import { S15_CUES } from "./scenes/S15Back";
import { S16_CUES } from "./scenes/S16Message";
import { S17_CUES } from "./scenes/S17Patrol";

export type { Cue };

const IRIS = SECTIONS.slice(1).map((s) => s.start);

export const CUES: Cue[] = [
  ...each(IRIS, "whoosh-soft", 0.9, 0.5),
  ...S1_CUES,
  ...S2_CUES,
  ...S3_CUES,
  ...S4_CUES,
  ...S5_CUES,
  ...S6_CUES,
  ...S7_CUES,
  ...S8_CUES,
  ...S9_CUES,
  ...S10_CUES,
  ...S11_CUES,
  ...S12_CUES,
  ...S13_CUES,
  ...S14_CUES,
  ...S15_CUES,
  ...S16_CUES,
  ...S17_CUES,
];

// Music: quieter under speech, up between lines
const speaking = LINES.map((l) => [l.start - 0.3, l.end + 0.3] as const);
export const musicLevel = (t: number) => {
  let d = 9;
  for (const [a, b] of speaking) {
    if (t >= a && t <= b) return 0.07;
    d = Math.min(d, t < a ? a - t : t - b);
  }
  return 0.07 + Math.min(1, d / 0.6) * 0.08;
};


