// Chapter 7 — Common sense (13:50–16:22): Lexington and Concord, Paine, the Declaration.
import type { Shot } from "../../../kit/film";
import { CO, PL, YEARS, wt, zLat } from "../shotkit";

const REDCOAT = { hat: "tricorn" as const, coat: "#c8282e", legs: "#f4efe2" };
const MILITIA = { hat: "tricorn" as const, coat: "#6b5a3a" };

export const ch07: Shot[] = [
  {
    b: 163,
    kind: "map",
    map: "co",
    note: "April 18, 1775: redcoats march from Boston toward Concord; riders gallop ahead",
    c0: [-71.2, 42.4],
    z0: zLat(CO, 0.75),
    c1: [-71.2, 42.42],
    z1: zLat(CO, 0.6),
    date: "APR 18, 1775",
    layers: [
      { city: PL.boston, label: "Boston", dy: 34, at: 0.02 },
      { city: PL.lexington, label: "Lexington", dy: -20, at: 0.05 },
      { city: PL.concord, label: "Concord", dy: -20, at: 0.08 },
      { arrow: [PL.boston, [-71.15, 42.42], PL.lexington, PL.concord], color: "#dc3b33", w: 9, at: 0.15, dur: 0.6 },
      { route: [PL.boston, [-71.12, 42.43], [-71.25, 42.46], PL.concord], color: "#ffe08a", t: wt(164, 0), dur: 0.5 },
    ],
  },
  {
    b: 164,
    kind: "scene",
    note: "Night riders gallop out to warn the countryside",
    set: "plain",
    tint: "night",
    tape: "THE MIDNIGHT RIDERS",
    sub: "Paul Revere among them",
    figs: [
      { x: 360, y: 1010, hat: "tricorn", coat: "#3a3a4a", mood: "angry", horse: "#5a3a22", anim: "ride", speed: 45, s: 0.72 },
      { x: 900, y: 1010, hat: "tricorn", coat: "#4a3a2a", mood: "angry", horse: "#7a5a3a", anim: "ride", speed: 45, s: 0.66 },
    ],
  },
  {
    b: 165,
    kind: "scene",
    note: "Dawn on Lexington Green: militiamen face a wall of redcoats",
    set: "plain",
    tint: "dusk",
    tape: "LEXINGTON GREEN",
    sub: "dawn, April 19, 1775",
    figs: [
      { x: 380, y: 1010, ...MILITIA, mood: "scared", s: 0.78 },
      { x: 560, y: 1010, ...MILITIA, coat: "#4a5a3a", mood: "scared", s: 0.78 },
      { x: 740, y: 1010, ...MILITIA, mood: "angry", s: 0.78 },
      { x: 1200, y: 1010, ...REDCOAT, mood: "angry", s: 0.8, facing: -1 },
      { x: 1380, y: 1010, ...REDCOAT, mood: "angry", s: 0.8, facing: -1, rightArm: 120 },
      { x: 1560, y: 1010, ...REDCOAT, mood: "angry", s: 0.8, facing: -1 },
    ],
  },
  { b: 167, kind: "close", note: "Host close-up: WHO FIRED FIRST?", heading: "WHO FIRED FIRST?", mood: "surprised", side: "nobody knows" },
  { b: 168, kind: "archive", note: "Archival: Amos Doolittle's engraving of the Battle of Lexington (1775)", img: "c07_lexington.jpg", cap: "THE BATTLE OF LEXINGTON", sub: "Amos Doolittle's engraving, 1775 — eight colonists killed", focus: [0.5, 0.55] },
  {
    b: 169,
    kind: "scene",
    note: "The march back: militia fire from behind stone walls and trees",
    set: "river",
    tint: "day",
    tape: "THE ROAD BACK TO BOSTON",
    props: [{ k: "smoke", x: 520, y: 840, s: 1.0 }, { k: "smoke", x: 1500, y: 820, s: 0.9 }],
    figs: [
      { x: 300, y: 1010, ...MILITIA, mood: "angry", s: 0.72, rightArm: 100 },
      { x: 1700, y: 1010, ...MILITIA, coat: "#4a5a3a", mood: "angry", s: 0.72, rightArm: 100, facing: -1 },
      { x: 860, y: 1010, ...REDCOAT, mood: "scared", anim: "walk", speed: 30, s: 0.76 },
      { x: 1080, y: 1010, ...REDCOAT, mood: "scared", anim: "walk", speed: 30, s: 0.76 },
    ],
  },
  { b: 172, kind: "card", note: "273 British killed, wounded or missing", title: "BACK IN BOSTON", host: "r", mood: "surprised", body: { num: "273", caption: "British killed, wounded or missing" } },
  { b: 173, kind: "close", note: "Host close-up: THE SHOOTING WAR — and Congress hesitates", heading: "THE SHOOTING WAR BEGINS", mood: "grumpy", side: "Congress waits", sideSub: "more than a year" },
  { b: 175, kind: "archive", note: "Real portrait first: Thomas Paine", img: "c07_paine.jpg", cap: "THOMAS PAINE", sub: "in America just over a year — failed corset-maker and tax officer", focus: [0.5, 0.35] },
  { b: 177, kind: "card", note: "Common Sense: about fifty pages", title: "COMMON SENSE", host: "l", mood: "happy", body: { num: "~50 pages", caption: "Common Sense, January 1776" } },
  { b: 178, kind: "card", note: "Why should a small island rule a whole continent?", title: "PAINE'S QUESTION", host: "r", mood: "smug", body: { vs: [{ h: "A SMALL ISLAND", lines: ["Britain"], c: "#dc3b33" }, { h: "A WHOLE CONTINENT", lines: ["America"], c: "#2552c4" }] } },
  { b: 180, kind: "card", note: "Paine claimed 100,000+ copies within months in a population of ~2.5 million", title: "PAINE'S CLAIM", host: "l", mood: "surprised", body: { bars: [{ label: "copies sold (Paine's claim)", v: 100000, shown: "100,000+" }, { label: "colonists", v: 2500000, shown: "~2.5 million" }], caption: "historians argue over the numbers" } },
  { b: 182, kind: "archive", note: "Real portrait first: Thomas Jefferson (Rembrandt Peale, 1800)", img: "c07_jefferson.jpg", cap: "THOMAS JEFFERSON", sub: "33 years old in 1776 — portrait by Rembrandt Peale, 1800", focus: [0.5, 0.35] },
  { b: 182, w: 10, kind: "archive", note: "Archival: Trumbull's Declaration of Independence", img: "c07_declaration.jpg", cap: "JULY 4, 1776", sub: "John Trumbull's painting, 1819", focus: [0.55, 0.5] },
  { b: 183, kind: "archive", note: "Archival: the Declaration of Independence (engrossed copy)", img: "c07_decltext.jpg", cap: "THE DECLARATION OF INDEPENDENCE", sub: "mostly a list of complaints against King George III", focus: [0.5, 0.3] },
  { b: 183, w: 6, kind: "archive", note: "Real portrait first: King George III (Allan Ramsay)", img: "c06_georgeiii.jpg", cap: "KING GEORGE III", sub: "portrait by Allan Ramsay", focus: [0.5, 0.3] },
  { b: 184, kind: "card", note: "The second sentence", title: "THE SECOND SENTENCE", host: "r", mood: "surprised", body: { list: ["all men are created equal", "they have rights no government can take away", "when a government destroys them, the people may abolish it"] } },
  { b: 188, kind: "close", note: "Host close-up: TREASON", heading: "TREASON", mood: "grumpy", side: "to Britain", sideSub: "that's what they were signing" },
  { b: 189, kind: "card", note: "Franklin, supposedly: hang together", title: "SUPPOSEDLY…", host: "l", mood: "smug", body: { quote: "We must all hang together, or most assuredly we shall all hang separately.", who: "Benjamin Franklin is supposed to have said — nobody wrote it down at the time" } },
  { b: 190, kind: "card", note: "Chapter scroll: the first near-death", title: "NEAR-DEATH No. 1", host: "r", mood: "surprised", body: { scroll: { items: YEARS, cur: 8, caption: "the war that couldn't be won" } } },
];
