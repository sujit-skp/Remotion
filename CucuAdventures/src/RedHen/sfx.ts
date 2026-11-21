// Sound-effect cues, timed off the voiceover. Library sounds live in public/sfx/ (hard links to BazingaReality);
// "rh-*" sounds were synthesised for this story into Stories/1 THE LITTLE RED HEN/sfx/ (hard-linked into public/redhen/).
import { L, LINES, S, W } from "./timing";

export interface Cue {
  readonly at: number;
  readonly name: string;
  readonly len?: number;
  readonly vol?: number;
}

const c = (at: number, name: string, len?: number, vol?: number): Cue => ({ at, name, len, vol });
const each = (times: number[], name: string, len?: number, vol?: number) => times.map((at) => c(at, name, len, vol));

// Scene boundaries get a soft swipe under the iris wipe
const S10_IRIS = L(121, "NARRATOR").start - 0.25;
const IRIS = [S(2).start, S(3).start, S(4).start, S(5).start, S(6).start, S(7).start, S(8).start, S(9).start, S10_IRIS, S(11).start];

export const CUES: Cue[] = [
  ...each(IRIS, "whoosh-soft", 0.9, 0.5),

  // 1 Hook
  c(0.2, "rh-shimmer", 4, 1.4),
  c(W(0, "golden"), "rh-sparkle", 2, 1.4),
  c(W(0, "bread") - 0.2, "pop"),
  c(W(1, "problem"), "record-scratch", 1.2, 0.6),
  ...[L(2), L(3), L(4)].flatMap((l) => [c(l.start - 0.2, "swipe", 0.5, 0.7), c(l.start, "pop")]),
  c(L(5).start, "boing", 0.8),
  ...each([W(5, "Who"), W(5, "help"), W(5, "hen")], "pop-small"),
  c(W(5, "Let's"), "ding"),
  c(L(6).start, "heavenly-shimmer", 3, 0.8),
  c(L(6).start + 0.05, "pop"),
  c(W(6, "and") - 0.1, "pop-small"),

  // 2 Morning
  ...each([W(7, "barn"), W(7, "fence"), W(7, "hen")], "whoosh-soft", 0.8, 0.7),
  c(W(7, "pond"), "rh-sparkle", 2, 1.4),
  c(W(7, "Ruby") - 0.1, "pop"),
  c(W(7, "Ruby"), "boing", 0.7, 0.7),
  c(W(8, "sunshine"), "ding", 2, 0.6),
  c(W(8, "flowers"), "pop-small"),
  c(W(9, "tumbling"), "boing", 0.8),
  c(W(9, "tumbling") + 0.25, "boing", 0.8),
  c(W(9, "tumbling") + 1.1, "pop-small"),
  c(W(9, "tumbling") + 1.35, "pop-small"),
  ...each([W(12, "scratch", 0), W(12, "scratch", 1), W(12, "scratch", 2), W(13, "scratch", 1), W(13, "scratch", 2), W(13, "scratch", 3)], "swipe", 0.4, 0.5),
  c(W(14, "hard"), "bonk", 1, 0.5),
  c(W(14, "shiny"), "ding", 2, 0.7),
  c(L(15).start, "rh-sparkle", 2.5, 1.4),
  c(W(15, "golden"), "heavenly-shimmer1", 3),
  c(W(16, "eggs"), "pop"),
  c(W(17, "big"), "ding"),

  // 3 Who will help?
  c(L(18).start + 0.2, "footsteps", 2.2, 0.6),
  ...each([W(18, "Benny") - 0.2, L(20).start - 0.3, L(22).start - 0.3, L(24).start - 0.15], "swipe", 0.5, 0.6),
  c(W(19, "snort"), "rh-thud", 0.6, 1.5),
  c(W(21, "fabulous"), "rh-sparkle", 2, 1.4),
  c(W(23, "got"), "boing", 0.8),
  ...each([W(24, "seeds"), W(24, "wheat", 0), W(24, "flour"), W(24, "bread")], "pop-small"),
  c(L(25).start, "heavenly-shimmer2", 3),
  c(W(25, "Crunchy"), "click", 0.4),
  c(W(25, "licked"), "pop-small"),
  ...each([L(27).start, L(30).start, L(31).start], "pop"),
  c(L(29).start, "boing", 0.8, 0.6),
  c(W(30, "Never"), "pop-small"),
  c(W(31, "This"), "whoosh-soft", 1, 0.6),
  c(W(32, "smiled"), "ding", 2, 0.5),
  c(W(33, "myself"), "rh-sparkle", 2, 1.3),

  // 4 Seeds
  ...each([W(34, "dug"), W(34, "dug") + 0.6, W(34, "holes")], "rh-thud", 0.6, 1.3),
  ...each([W(34, "plop", 0), W(34, "plop", 1), W(34, "plop", 2)], "pop-small"),
  c(W(34, "Pip") - 0.2, "footsteps", 1.6, 0.5),
  ...each([W(35, "Grow", 0), W(35, "Grow", 1)], "rh-sparkle", 1.5, 1.2),
  ...each([W(36, "One"), W(36, "Two"), W(36, "Three")], "whoosh-soft", 1.4, 0.6),
  ...each([W(36, "Nothing", 0), W(36, "Nothing", 1), W(36, "nothing", 2)], "crickets", 1.5, 0.7),
  c(L(39).start, "tension-riser", L(40).start - L(39).start, 0.6),
  ...[0, 1, 2, 3, 4].map((i) => c(L(40).start + i * 0.05, "pop-small")),
  c(L(40).start, "boing", 0.8),
  ...each([W(42, "growing", 0), W(42, "growing", 1)], "pop-small"),
  c(W(43, "weeds"), "pop"),
  c(W(43, "shooed"), "whoosh-soft", 1, 0.6),
  c(W(43, "Up"), "whoosh", 1.2, 0.6),
  c(W(44, "special"), "rh-sparkle", 2, 1.3),
  c(L(45).start, "whoosh-soft", 3, 0.5),
  ...each([W(45, "taller", 0), W(45, "taller", 1), W(45, "taller", 2)], "pop-small"),
  c(W(45, "golden"), "heavenly-shimmer", 3),

  // 5 Harvest
  c(L(46).start, "pop"),
  ...each([W(47, "field", 0), W(47, "blanket"), W(47, "field", 1)], "swipe", 0.4, 0.6),
  ...each([W(48, "not"), L(50).start, L(52).start], "pop"),
  c(L(53).start, "boing", 0.7, 0.5),
  c(W(54, "Hup"), "boing", 0.8),
  c(W(55, "What"), "pop-small"),
  c(W(55, "That's"), "ding"),
  c(W(56, "myself"), "rh-sparkle", 1.5, 1.2),
  c(W(57, "Snip"), "swipe", 0.5),
  c(W(57, "Pull"), "whoosh-soft", 0.6, 0.6),
  c(W(57, "Gather"), "pop"),
  c(W(57, "Tie"), "click", 0.4),
  c(W(57, "give"), "rh-sparkle", 1.5, 1.2),
  c(L(58).start - 0.6, "footsteps", 1.2, 0.5),
  c(W(60, "sun"), "heavenly-shimmer1", 3),
  c(W(60, "last"), "ding"),

  // 6 Wind
  ...[0, 1, 2, 3, 4, 5].map((i) => c(W(61, "stacked") + i * 0.35, "rh-thud", 0.6, 1)),
  c(W(61, "suddenly"), "tension-riser", L(62).start - W(61, "suddenly"), 0.6),
  c(L(62).start, "whoosh", 1.5),
  c(L(62).start, "rh-wind", 9, 2.2),
  c(L(62).start + 8.5, "rh-wind", 9, 1.8),
  c(L(64).start, "gasp", 1, 0.7),
  c(W(65, "rolled") + 1.5, "pop"),
  c(W(65, "tumbled"), "whoosh-soft", 1.4, 0.7),
  ...[0, 1, 2].map((i) => c(W(65, "bounced") - 0.3 + ((W(65, "Bonk") - W(65, "bounced") + 0.3) / 3) * (i + 0.5), "boing", 0.6, 0.7)),
  c(W(65, "Bonk"), "bonk"),
  c(L(66).start, "record-scratch", 1, 0.5),
  c(L(67).start, "footsteps", 3, 0.6),
  c(W(67, "Then") - 0.1, "whoosh", 1, 0.5),
  c(L(68).end + 0.1, "whoosh", 1, 0.5),
  ...each([W(69, "flapped"), W(69, "flapped") + 0.3], "swipe", 0.4, 0.6),
  c(W(70, "Got"), "pop"),
  c(W(71, "Got") - 0.5, "boing", 0.8),
  c(W(71, "Got"), "pop"),
  c(W(73, "rolled"), "footsteps", 2.4, 0.5),
  c(L(74).start, "heavenly-shimmer2", 3),
  c(W(75, "lighter"), "rh-sparkle", 2, 1.3),

  // 7 Windmill
  ...[0, 1, 2, 3].map((i) => c(W(76, "piled") + i * 0.4, "rh-thud", 0.6, 1)),
  ...each([W(76, "pulled", 0), W(76, "pulled", 1)], "rh-thud", 0.6, 1.4),
  ...each([W(76, "Nothing"), W(76, "nothing", 1)], "crickets", 1.2, 0.6),
  c(L(77).start, "pop-small"),
  ...each([W(80, "One"), W(80, "two")], "pop"),
  c(W(80, "three", 1), "ding"),
  c(W(81, "rolled"), "footsteps", 5.5, 0.5),
  c(W(81, "rolled"), "whoosh-soft", 1.2, 0.6),
  c(W(81, "windmill"), "whoosh", 1.2, 0.5),
  c(W(81, "Round"), "whoosh-soft", 2.5, 0.6),
  ...each([W(81, "soft"), W(81, "white"), W(81, "flour")], "pop"),
  c(W(83, "bake"), "pop-small"),
  c(W(85, "me"), "rh-sparkle", 2, 1.3),

  // 8 Baking
  c(W(86, "poured"), "whoosh-soft", 1.6, 0.6),
  c(W(86, "splash"), "pop-small"),
  ...each([W(86, "pinch"), W(86, "yeast")], "click", 0.4),
  ...each([W(86, "squish", 0), W(86, "squish", 1), W(86, "squish", 2)], "pop-small"),
  ...[W(91, "Thump", 0), W(91, "Thump", 1), W(91, "Thump", 2)].flatMap((at) => [c(at, "rh-thud", 0.6, 1.8), c(at, "slam", 0.6, 0.35)]),
  c(W(92, "choo"), "boom", 1.5, 0.6),
  c(W(92, "choo"), "whoosh", 1.2),
  c(W(93, "froze"), "record-scratch", 1, 0.5),
  c(W(93, "burst"), "boing", 0.8, 0.6),
  c(W(94, "popped") - 0.4, "pop"),
  c(W(94, "popped") + 0.9, "slam", 0.6, 0.4),
  c(W(94, "smell"), "heavenly-shimmer1", 3),
  c(W(94, "Grrrumble"), "rh-rumble", 1.6, 2.2),
  c(L(97).start, "ding", 2),
  c(W(97, "ready"), "heavenly-shimmer", 3),

  // 9 The question
  c(L(99).start, "pop-small"),
  ...each([L(100).start, L(101).start], "pop"),
  ...each([W(102, "Me", 0), W(102, "Me", 1), W(102, "Me", 2)], "pop-small"),
  c(W(103, "Not"), "record-scratch", 1, 0.35),
  ...[0, 1, 2].map((i) => c(W(104, "planting") + i * 0.25, "pop-small")),
  c(W(105, "drooped"), "sad-trombone", 2, 0.35),
  c(W(108, "think"), "pop-small"),
  c(W(109, "matters"), "heavenly-shimmer2", 3),
  ...(
    [
      ["Benny", 0],
      ["Daisy", 0],
      ["Milo", 0],
      ["Pip", 0],
      ["Poppy", 0],
      ["Owl", 0],
      ["herself", 0],
    ] as const
  ).flatMap(([w]) => [c(W(110, w), "swipe", 0.4, 0.5), c(W(110, w) + 0.55, "pop-small")]),
  c(L(112).start, "heavenly-shimmer", 3),
  c(L(113).start, "pop"),
  ...each([L(117).start, L(118).start, L(119).start, L(120).start], "pop"),

  // 10 Together
  ...each([W(121, "digging"), W(121, "digging") + 0.8], "rh-thud", 0.6, 1.2),
  c(W(121, "carrying"), "pop-small"),
  c(W(121, "pulling"), "pop"),
  ...[0, 1, 2].map((i) => c(W(121, "planting") + i * 0.25 + 0.3, "pop-small")),
  c(L(122).start - 0.4, "slam", 0.6, 0.3),
  c(W(122, "believe"), "gasp", 1, 0.6),
  c(W(124, "golden") - 0.6, "whoosh-soft", 2, 0.6),
  c(W(124, "golden"), "heavenly-shimmer1", 3),
  c(W(124, "not"), "pop"),
  c(W(124, "not") + 0.7, "pop"),
  c(L(125).start, "jackpot", 3, 0.6),
  c(L(125).start, "heavenly-shimmer", 3),

  // 11 Lesson
  c(W(126, "seed"), "pop"),
  c(W(126, "friends"), "rh-sparkle", 2, 1.3),
  c(L(127).start, "pop"),
  c(W(127, "thumbs"), "pop"),
  c(W(127, "comments"), "pop"),
  c(W(127, "See"), "heavenly-shimmer2", 3),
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
