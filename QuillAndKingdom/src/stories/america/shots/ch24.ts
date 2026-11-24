// Chapter 24 — The unfinished argument (59:31–61:46): the answer in three parts, back to the river, the Mongols teaser.
import type { Shot } from "../../../kit/film";
import { C, EA, NA, YEARS, wt, zLat } from "../shotkit";

const SOLDIER = { hat: "tricorn" as const, coat: "#2b3d74", legs: "#e9e1d0" };

export const ch24: Shot[] = [
  { b: 668, kind: "card", note: "Chapter scroll: the end", title: "THE ANSWER", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 24, caption: "how did it survive five near-deaths?" } } },
  {
    b: 670,
    kind: "map",
    map: "na",
    note: "Part one: the land — two oceans, rivers; taken from the nations who lived there",
    c0: [-97.0, 40.0],
    z0: zLat(NA, 36),
    c1: [-97.0, 40.0],
    z1: zLat(NA, 33),
    layers: [
      { r: "usa48", fill: C.blue, stroke: C.edge, at: 0.05 },
      { text: [-140.0, 38.0], label: "PACIFIC", size: 50, color: "#d9ecf7", italic: true, t: wt(671, 4) },
      { text: [-64.0, 31.0], label: "ATLANTIC", size: 50, color: "#d9ecf7", italic: true, t: wt(671, 4) },
      { line: [[-91.2, 43.0], [-91.0, 40.5], [-90.2, 38.8], [-89.5, 37.0], [-90.2, 35.0], [-91.2, 32.0], [-90.1, 29.9]], color: "#9fd3f5", w: 8, t: wt(671, 8), dur: 0.3 },
      { text: [-100.0, 33.0], label: "taken, often by force", size: 44, color: "#ffffff", italic: true, t: wt(672, 0) },
    ],
  },
  { b: 673, kind: "card", note: "Part two: luck and nerve", title: "LUCK + NERVE", host: "l", mood: "smug", body: { list: ["a river crossing in a sleet storm", "a slave revolt in Haiti", "enemies who woke a giant"] } },
  { b: 677, kind: "card", note: "Every time a gamble", title: "EVERY TIME, A GAMBLE", host: "r", mood: "surprised", body: { chain: ["a new Constitution", "a war to end slavery", "a New Deal", "an arsenal"] } },
  { b: 678, kind: "card", note: "And a bill", title: "…AND A BILL", host: "l", mood: "grumpy", body: { timeline: [["1787", "the IOU"], ["1862–63", "paid in blood"], ["1965", "a promise kept"]] } },
  { b: 681, kind: "close", note: "Host close-up: part three — the argument itself", heading: "THE ARGUMENT ITSELF", mood: "happy" },
  {
    b: 682,
    kind: "scene",
    note: "Back to the river: the boats on the Delaware, Christmas night 1776",
    set: "icyriver",
    tint: "night",
    tape: "THE DELAWARE RIVER",
    sub: "Christmas night, 1776",
    figs: [
      { x: 400, y: 960, ...SOLDIER, mood: "scared", s: 0.62 },
      { x: 520, y: 960, ...SOLDIER, mood: "calm", s: 0.62, rightArm: 140 },
      { x: 640, y: 960, ...SOLDIER, mood: "scared", s: 0.62 },
      { x: 1300, y: 760, ...SOLDIER, mood: "calm", s: 0.45 },
      { x: 1390, y: 760, ...SOLDIER, mood: "scared", s: 0.45 },
      { x: 1480, y: 760, ...SOLDIER, mood: "calm", s: 0.45 },
    ],
    front: [
      { k: "durham", x: 520, y: 965, s: 1.0 },
      { k: "durham", x: 1390, y: 765, s: 0.72 },
    ],
  },
  { b: 684, kind: "close", note: "Host close-up: victory or death", heading: "VICTORY OR DEATH", mood: "happy" },
  { b: 685, kind: "archive", note: "Leutze's painting again", img: "c00_crossing.jpg", cap: "THEY HAD NO IDEA WHAT WAS COMING", sub: "Washington Crossing the Delaware — Emanuel Leutze, 1851", focus: [0.45, 0.45] },
  { b: 687, kind: "card", note: "The idea", title: "THE IDEA", host: "r", mood: "happy", body: { list: ["ordinary people can govern themselves", "nobody is born with a crown", "change governments at the ballot box, not the sword"] } },
  {
    b: 690,
    kind: "card",
    note: "Recap: one long argument (icon chain)",
    title: "ONE LONG ARGUMENT",
    host: "l",
    mood: "happy",
    body: { icons: [["wheat", "the land\ntaken"], ["chain", "slavery +\nthe war"], ["tank", "the world\nwars"], ["people", "the\nmarches"], ["rocket", "the\nMoon"]] },
  },
  { b: 691, kind: "close", note: "Host close-up: still unfinished", heading: "STILL UNFINISHED", mood: "happy", side: "still flawed", sideSub: "still loud — still here" },
  {
    b: 693,
    kind: "map",
    map: "ea",
    note: "Next time: east across the grasslands of Asia — the Mongols",
    c0: [100.0, 46.0],
    z0: zLat(EA, 40),
    c1: [102.0, 46.0],
    z1: zLat(EA, 32),
    date: "NEXT TIME",
    host: "r",
    mood: "smug",
    layers: [
      { text: [103.0, 47.0], label: "THE MONGOLS", size: 64, color: "#ffe08a", t: wt(694, 0) },
      { arrow: [[95.0, 47.0], [75.0, 45.0], [55.0, 47.0], [35.0, 48.0]], color: "#dc3b33", w: 10, at: 0.35, dur: 0.5 },
    ],
  },
];
