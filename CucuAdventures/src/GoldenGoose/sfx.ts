// Sound-effect cues, timed off the voiceover. Every sound lives in the shared library public/sfx/ (hard links to BazingaReality/public/sfx).
// Goldie's own honks are in the voiceover (tools/cast.mjs plays the honk sounds for her lines).
import { L, LINES, S, W } from "./timing";

import { Cue, c, each, v } from "./cues";
import { S4_CUES } from "./scenes/S4Goldsmith";
import { S5_CUES } from "./scenes/S5ThankYou";
import { S6_CUES } from "./scenes/S6Again";
import { S7_CUES } from "./scenes/S7Special";
import { S8_CUES } from "./scenes/S8More";
import { S9_CUES } from "./scenes/S9AppleTree";
import { S10_CUES } from "./scenes/S10Night";
import { S11_CUES } from "./scenes/S11Empty";
import { S12_CUES } from "./scenes/S12Lesson";
import { S13_CUES } from "./scenes/S13Grateful";
import { S14_CUES } from "./scenes/S14Treasure";

export type { Cue };

const IRIS = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((n) => S(n).start);

export const CUES: Cue[] = [
  ...each(IRIS, "whoosh-soft", 0.9, 0.5),

  // 1 Hook
  c(0.2, "heavenly-shimmer", 4, 0.8),
  c(W(0, "golden") - 0.5, "whoosh-soft", 1, 0.6),
  c(W(0, "golden") - 0.2, v("honk", 3), 0.7, 0.7),
  c(W(0, "golden") - 0.1, "pop"),
  c(W(0, "golden"), "heavenly-shimmer1", 3),
  ...each([W(0, "Every"), W(0, "single"), W(0, "day")], "pop-small"),
  c(L(1).start - 0.15, "swipe", 0.5, 0.7),
  c(L(1).start + 0.1, "pop"),
  c(W(1, "happy") - 0.1, "ding"),
  c(W(1, "more") - 0.2, "pop"),
  c(W(1, "more"), "coins", 1.5, 0.7),
  c(L(2).start - 0.15, "swipe", 0.5, 0.7),
  c(L(2).start + 0.2, "boing", 0.7, 0.5),
  c(L(3).start - 0.1, "whoosh", 1, 0.6),
  c(W(3, "farmer") - 0.3, "pop"),
  c(W(3, "The", 0), "heavenly-shimmer2", 3),
  c(W(3, "The", 0), "pop"),
  c(W(3, "Golden") - 0.1, "pop-small"),
  c(W(3, "Eggs"), "jackpot", 2.5, 0.5),

  // 2 Jack's little farm
  c(L(4).start, "whoosh-soft", 3, 0.5),
  c(W(4, "village"), v("bleat", 2), 1.2, 0.35),
  c(W(4, "Jack"), "pop"),
  c(W(4, "Jack") + 0.2, "snore-synth", 2.5, 0.8),
  c(W(5, "sun") - 0.2, v("rooster", 2), 2.5, 1.2),
  c(W(5, "jumped") - 0.2, "slam", 0.6, 0.5),
  c(W(5, "jumped"), "boing", 0.8, 0.7),
  c(W(5, "jumped") + 0.55, "pop-small"),
  c(L(6).start, "ding", 1.5, 0.5),
  c(W(6, "Lots"), "pop-small"),
  c(W(7, "fed") - 0.6, "swipe", 0.5, 0.6),
  ...each([W(7, "fed"), W(7, "chickens"), W(7, "Cluck", 0)], "whoosh-soft", 0.5, 0.4),
  c(W(7, "Cluck", 0), v("cluck", 2), 1.2, 1.1),
  c(W(7, "chickens") + 0.4, v("cluck", 2), 1.2, 0.8),
  c(W(7, "goats") - 0.45, "swipe", 0.5, 0.6),
  c(W(7, "goats"), "pop-small"),
  c(W(7, "Maa"), v("bleat", 2), 1.2, 1.2),
  c(W(7, "watered") - 0.45, "swipe", 0.5, 0.6),
  c(W(7, "watered"), "pop-small"),
  c(W(7, "watered") + 0.2, "whoosh-soft", 2.5, 0.35),
  c(W(7, "plant"), "pop-small"),
  c(W(8, "house") - 0.2, "whoosh-soft", 0.8, 0.5),
  c(W(8, "chickens") - 0.2, "whoosh-soft", 0.8, 0.5),
  c(W(8, "chickens"), v("cluck", 2), 1, 0.7),
  c(W(8, "goats") - 0.2, "whoosh-soft", 0.8, 0.5),
  c(W(8, "goats") + 0.1, v("bleat", 2), 1.2, 0.6),
  c(W(8, "goose") - 0.8, "creak", 1.4, 0.8),
  c(W(8, "Goldie"), "heavenly-shimmer", 3, 0.8),
  c(W(8, "Goldie"), "pop"),
  c(W(9, "rich"), "record-scratch", 1, 0.4),
  c(W(9, "money") - 0.1, "swipe", 0.4, 0.6),
  c(W(9, "money") + 0.2, "pop-small"),
  c(W(9, "food"), "sad-trombone", 2, 0.3),
  c(W(9, "roof") - 0.2, "whoosh-soft", 0.8, 0.5),
  c(W(9, "roof") - 0.2, "rain", 2.6, 0.9),
  c(W(9, "rained"), "pop-small"),
  c(W(9, "boots") - 0.3, "whoosh", 0.9, 0.5),
  c(W(9, "holes"), "boing", 0.7, 0.5),
  c(W(10, "Oops"), "pop"),
  c(W(10, "toes"), "boing", 0.7, 0.6),
  c(W(11, "loved", 0), "heavenly-shimmer1", 3, 0.8),
  c(W(11, "Goldie"), "pop-small"),
  c(L(12).start, "footsteps", 2.6, 0.5),
  c(L(13).start + 0.2, "pop-small"),
  c(L(14).start - 0.05, "swipe", 0.4, 0.5),
  c(W(15, "Haha"), "pop-small"),
  c(W(16, "Ready"), "ding"),
  c(W(16, "Honk", 0), v("honk", 3), 0.7, 1),
  c(W(16, "Honk", 1), v("honk", 3), 0.7, 1),
  c(W(16, "Great"), "jackpot", 2.5, 0.45),
  c(W(17, "secret"), "heavenly-shimmer2", 3),
  c(W(17, "Until"), "tension-riser", 2.5, 0.4),
  c(L(17).end + 0.1, "creak", 1.4, 0.6),

  // 3 Something shiny
  c(L(18).start - 0.3, "rooster1", 2.5, 0.6),
  c(L(18).start, "footsteps", 4, 0.55),
  c(L(18).end - 0.9, "creak", 1.4, 0.8),
  c(L(19).start + 0.2, "footsteps", 2.8, 0.6),
  c(W(19, "strange"), "pop-small"),
  c(W(19, "shining"), "heavenly-shimmer", 3),
  c(W(20, "Look") - 0.2, "whoosh-soft", 0.8, 0.6),
  c(W(20, "Look"), "pop"),
  c(W(20, "straw"), "ding", 1.5, 0.5),
  c(L(21).start + 0.3, "whoosh-soft", 0.8, 0.4),
  ...each([W(22, "closer", 0), W(22, "closer", 1)], "pop-small", 0.6, 0.6),
  c(W(22, "eyes") - 0.1, "whoosh", 0.9, 0.6),
  c(W(22, "plates"), "boing", 0.8, 0.8),
  c(L(23).start - 0.15, "swipe", 0.4, 0.6),
  c(W(23, "golden"), "heavenly-shimmer1", 3),
  c(W(23, "shiny"), "ding"),
  c(L(23).end, "pop-small"),
  c(L(25).start + 0.3, "footsteps", 1.4, 0.5),
  c(W(25, "tapped") + 0.15, "clink1", 1.2, 0.8),
  c(W(25, "Clink"), "clink", 1.4, 1.4),
  c(L(26).start, "gasp", 1, 0.6),
  c(L(26).start + 0.1, "boing", 0.7, 0.6),
  c(L(27).start, "whoosh-soft", 0.8, 0.5),
  c(W(30, "puffed"), "heavenly-shimmer2", 2.5, 0.8),
  c(W(30, "puffed"), "pop"),
  ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => c(W(30, "jumping") + 0.22 + i * (Math.PI / 7), "boing", 0.5, 0.35)),
  c(W(31, "Woohoo"), "jackpot", 3, 0.6),
  c(W(31, "Woohoo") + 0.2, v("honk", 3), 0.7, 0.8),
  c(W(32, "find"), "pop"),
  c(W(32, "worth"), "coins", 1.6, 0.7),
  c(L(32).end + 0.1, "whoosh", 1, 0.5),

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
