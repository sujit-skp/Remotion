// Chapter 3 — Jamestown (6:02–7:21): 1607, the Starving Time, tobacco.
import type { Shot } from "../../../kit/film";
import { CO, PL, wt, zLat } from "../shotkit";

const SETTLER = { hat: "capotain" as const, coat: "#5a4a3a", legs: "#3a3028" };

export const ch03: Shot[] = [
  {
    b: 70,
    kind: "map",
    map: "co",
    note: "Jamestown on its swampy peninsula, Virginia, 1607",
    c0: [-76.6, 37.3],
    z0: zLat(CO, 1.8),
    c1: [-76.7, 37.25],
    z1: zLat(CO, 1.3),
    date: "MAY 1607",
    layers: [
      { pin: PL.jamestown, title: "JAMESTOWN", sub: "104 men and boys", at: 0.1 },
      { text: [-76.2, 37.65], label: "named after King James", size: 40, color: "#ffffff", italic: true, t: wt(70, 18) },
    ],
  },
  {
    b: 71,
    kind: "scene",
    note: "The palisade fort; settlers with shovels hoping for gold",
    set: "village",
    fort: true,
    tape: "JAMESTOWN",
    sub: "Virginia, 1607",
    say: { x: 470, y: 330, text: "Gold?", w: 220, at: 0.2 },
    figs: [
      { x: 420, y: 870, ...SETTLER, mood: "happy", rightArm: 150, s: 0.7 },
      { x: 1500, y: 870, ...SETTLER, coat: "#6a5a3a", mood: "calm", s: 0.68, facing: -1 },
    ],
  },
  { b: 72, kind: "card", note: "What they found instead of gold", title: "NO GOLD", host: "r", mood: "grumpy", body: { list: ["bad drinking water", "disease", "the Powhatan, watching from the trees"] } },
  { b: 73, kind: "card", note: "By January 1608 about 38 of 104 alive", title: "BY JANUARY 1608", host: "l", mood: "grumpy", body: { dots: { n: 104, hi: 66, cols: 13, big: "about 38 alive", caption: "of the 104 who landed (red: died)" } } },
  { b: 74, kind: "close", note: "Host close-up: THE STARVING TIME", heading: "THE STARVING TIME", mood: "grumpy", side: "1609–10" },
  {
    b: 76,
    kind: "scene",
    note: "Winter inside the fort: thin, starving colonists",
    set: "village",
    fort: true,
    tint: "winter",
    tape: "THE STARVING TIME",
    sub: "winter 1609–10",
    figs: [
      { x: 440, y: 870, ...SETTLER, mood: "scared", s: 0.68 },
      { x: 1480, y: 870, hat: "bonnet", dress: true, coat: "#5a4a6a", hair: "#7a4a2a", mood: "scared", s: 0.66, facing: -1 },
    ],
  },
  { b: 77, kind: "card", note: "What they ate", title: "WHAT THEY ATE", host: "r", mood: "grumpy", body: { list: ["their horses", "their dogs", "rats and snakes", "boiled shoe leather"] } },
  { b: 79, kind: "text", note: "Text card (grave): the girl's skull found in 2012", lines: ["2012: in a Jamestown trash pit", "the skull of a 14-year-old English girl", "knife marks showed what the starving had done"] },
  { b: 80, kind: "card", note: "About 500 → about 60 by spring", title: "BY SPRING 1610", host: "l", mood: "grumpy", body: { dots: { n: 50, hi: 44, cols: 10, big: "about 60 left", caption: "of about 500 colonists (each figure = 10)" } } },
  { b: 81, kind: "close", note: "Host close-up (wry): A FAILED INVESTMENT", heading: "A FAILED INVESTMENT?", mood: "smug" },
  {
    b: 82,
    kind: "scene",
    note: "John Rolfe in a tobacco field, around 1612",
    set: "plain",
    tape: "JOHN ROLFE",
    sub: "tobacco, around 1612",
    props: [{ k: "field", x: 1100, y: 760, s: 2.0 }],
    figs: [{ x: 620, y: 1010, ...SETTLER, coat: "#3a5a3a", mood: "happy", rightArm: 120, s: 0.84 }],
  },
  { b: 84, kind: "card", note: "Caribbean seeds → Virginia tobacco → London loves it → money", title: "THE HABIT", host: "r", mood: "happy", body: { chain: ["Caribbean seeds", "Virginia tobacco", "London loves it", "money"] } },
  { b: 85, kind: "card", note: "Tobacco ate up land and labor", title: "TOBACCO EATS…", host: "l", mood: "grumpy", body: { icons: [["wheat", "land"], ["people", "human labor"]] } },
];
