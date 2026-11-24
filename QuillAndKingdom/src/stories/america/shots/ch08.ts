// Chapter 8 — The war that couldn't be won (16:22–18:00): odds, New York 1776, Trenton, Princeton, survival strategy.
import type { Shot } from "../../../kit/film";
import { CO, PL, wt, zLat } from "../shotkit";

const REDCOAT = { hat: "tricorn" as const, coat: "#c8282e", legs: "#f4efe2" };
const CONT = { hat: "tricorn" as const, coat: "#2b3d74", legs: "#e9e1d0" };
const HESSIAN = { hat: "shako" as const, coat: "#2b4a7a", legs: "#e9e1d0" };

export const ch08: Shot[] = [
  {
    b: 192,
    kind: "card",
    note: "On paper: Britain vs America",
    title: "ON PAPER",
    host: "r",
    mood: "grumpy",
    body: {
      vs: [
        { h: "BRITAIN", lines: ["the world's largest navy", "the richest banks", "a professional army"], c: "#dc3b33" },
        { h: "AMERICA", lines: ["farmers, mismatched muskets", "money losing value", "no real navy"], c: "#2552c4" },
      ],
    },
  },
  {
    b: 195,
    kind: "map",
    map: "co",
    note: "Summer 1776: Britain lands ~32,000 soldiers around New York",
    c0: [-73.95, 40.65],
    z0: zLat(CO, 0.9),
    c1: [-73.95, 40.65],
    z1: zLat(CO, 0.7),
    date: "SUMMER 1776",
    layers: [
      ...[[-73.7, 40.35], [-73.6, 40.45], [-73.85, 40.4]].map((pt, i) => ({ arrow: [pt as [number, number], [-73.98, 40.6] as [number, number]], color: "#dc3b33", w: 8, at: 0.05 + i * 0.08, dur: 0.35 })),
      { text: [-73.6, 40.48], label: "about 32,000 soldiers", size: 44, color: "#ffffff", at: 0.3 },
      { city: PL.brooklyn, label: "Brooklyn", dy: 34, t: wt(197, 1) },
      { city: PL.nyc, label: "Manhattan", dy: -20, t: wt(197, 3) },
    ],
  },
  {
    b: 196,
    kind: "map",
    map: "co",
    note: "Washington chased across New Jersey into Pennsylvania",
    c0: [-74.4, 40.4],
    z0: zLat(CO, 1.5),
    c1: [-74.5, 40.35],
    z1: zLat(CO, 1.3),
    date: "AUTUMN 1776",
    layers: [
      { arrow: [PL.nyc, [-74.3, 40.6], [-74.5, 40.4], [-74.75, 40.25], [-74.95, 40.25]], color: "#2552c4", w: 10, at: 0.1, dur: 0.6 },
      { text: [-74.1, 40.15], label: "NEW JERSEY", size: 46, color: "#ffffff", at: 0.1 },
      { text: [-75.3, 40.5], label: "PENNSYLVANIA", size: 46, color: "#ffffff", at: 0.4 },
    ],
  },
  { b: 199, kind: "card", note: "A few thousand frozen men left", title: "DECEMBER 1776", host: "r", mood: "grumpy", body: { dots: { n: 20, hi: 3, cols: 10, big: "a few thousand", caption: "frozen men left (red)" } } },
  {
    b: 200,
    kind: "scene",
    note: "British troops settle into warm winter quarters",
    set: "colony",
    tint: "winter",
    tape: "WINTER QUARTERS",
    sub: "wait for the rebels to dissolve",
    figs: [
      { x: 700, y: 1010, ...REDCOAT, mood: "happy", s: 0.8 },
      { x: 1000, y: 1010, ...REDCOAT, mood: "happy", anim: "toast", s: 0.8, facing: -1 },
    ],
  },
  { b: 201, kind: "close", note: "Host close-up: BACK TO THE RIVER", heading: "BACK TO THE FROZEN RIVER", mood: "surprised" },
  {
    b: 202,
    kind: "map",
    map: "co",
    note: "Across the Delaware, nine miles through sleet, to Trenton",
    c0: [-74.82, 40.26],
    z0: zLat(CO, 0.35),
    c1: [-74.8, 40.24],
    z1: zLat(CO, 0.3),
    date: "DEC 25–26, 1776",
    layers: [
      { pin: PL.mcconkey, title: "CROSSING", at: 0.02 },
      { arrow: [PL.mcconkey, [-74.84, 40.27], [-74.8, 40.24], PL.trenton], color: "#2552c4", w: 10, at: 0.15, dur: 0.5 },
      { text: [-74.72, 40.28], label: "about 9 miles", size: 42, color: "#ffffff", italic: true, at: 0.35 },
      { pin: PL.trenton, title: "TRENTON", sub: "about 1,500 Hessians", at: 0.6 },
    ],
  },
  {
    b: 203,
    kind: "scene",
    note: "Dawn at Trenton: Continentals surprise the Hessian soldiers",
    set: "colony",
    tint: "winter",
    tape: "TRENTON",
    sub: "December 26, 1776",
    props: [{ k: "smoke", x: 960, y: 860, s: 1.0 }],
    figs: [
      { x: 420, y: 1010, ...CONT, mood: "angry", rightArm: 110, s: 0.8 },
      { x: 620, y: 1010, ...CONT, mood: "angry", s: 0.8 },
      { x: 1300, y: 1010, ...HESSIAN, mood: "scared", s: 0.8, facing: -1, leftArm: 160, rightArm: 160 },
      { x: 1500, y: 1010, ...HESSIAN, mood: "scared", s: 0.8, facing: -1, leftArm: 160, rightArm: 160 },
    ],
  },
  { b: 204, kind: "card", note: "Trenton: almost no Americans lost in battle; two froze; ~900 prisoners", title: "TRENTON", host: "l", mood: "happy", body: { icons: [["clock", "about\nan hour"], ["snow", "two froze\non the march"], ["people", "about 900\nprisoners"]] } },
  { b: 207, kind: "archive", note: "Archival: Trumbull's The Death of General Mercer at the Battle of Princeton", img: "c08_princeton.jpg", cap: "PRINCETON, JANUARY 1777", sub: "John Trumbull — a second win, a week after Trenton", focus: [0.5, 0.5] },
  { b: 208, kind: "card", note: "Small battles that kept the revolution alive", title: "SMALL BATTLES…", host: "r", mood: "happy", body: { chain: ["men agree to stay", "new recruits come in", "the revolution lives"] } },
  { b: 212, kind: "close", note: "Host close-up: how to fight a superpower", heading: "HOW TO FIGHT A SUPERPOWER", mood: "smug", side: "don't destroy their army", sideSub: "just never lose your own" },
];
