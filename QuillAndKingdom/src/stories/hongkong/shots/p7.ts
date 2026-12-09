// Part 7 (15:00–17:30): chapter 6 "Ninety-nine years" (the 1899 Six-Day War, the Kat Hing Wai gates, a lighter hand) →
// chapter 7 "The walled city" (the clause, 1899, nobody's land, the walls torn down, the city grows up, Kai Tak).
// b203 (villagers scene) is the last item of p6.
import type { Shot } from "../../../kit/film";

const WALLED: [number, number] = [114.1904, 22.3322];
const TAIPO: [number, number] = [114.168, 22.448];
const KAITAK: [number, number] = [114.205, 22.318];
const VILLAGER = { hat: "none" as const, hair: "#1f1a16", coat: "#3f4a6a", legs: "#2b2f38", outfit: "smock" as const };
const ELDER = { hat: "guan" as const, outfit: "hanfu" as const, coat: "#4a3a5a", legs: "#2b2230" };

export const p7: Shot[] = [
  {
    b: 204,
    kind: "terrain",
    note: "3D New Territories, April 1899: Tai Po — the clans rise against the British takeover",
    map: "hk-city",
    ex: 2,
    date: "APRIL 1899",
    cam: [
      { at: 0, lon: 114.14, lat: 22.4, dist: 30, pitch: 80 },
      { at: 1, lon: 114.16, lat: 22.43, dist: 18, pitch: 64 },
    ],
    layers: [
      { pin: TAIPO, title: "TAI PO", sub: "the flag-raising shed was burned", at: 0.2 },
      { pulse: TAIPO, color: "#dc3b33", at: 0.22 },
      { label: [114.1, 22.42], text: "THE CLANS RISE UP", size: 46, color: "#f7bd2f", at: 0.5 },
    ],
  },
  {
    b: 205,
    kind: "archive",
    note: "An official event at Tai Po Market, New Territories, August 1899 (photograph, public domain)",
    img: "k06_taipo.jpg",
    cap: "TAI PO, NEW TERRITORIES, 1899",
    sub: "an official British event that summer",
    focus: [0.5, 0.55],
  },
  {
    b: 206,
    kind: "card",
    note: "The Six-Day War, 14–19 April 1899",
    title: "THE SIX-DAY WAR",
    host: "r",
    mood: "grumpy",
    body: { timeline: [["14 APRIL 1899", "fighting begins"], ["19 APRIL", "the British win"]] },
  },
  {
    b: 207,
    kind: "archive",
    note: "Kat Hing Wai today: its iron gates were taken as a trophy in 1899 (photo, CC BY-SA 3.0)",
    img: "k01_kathingwai.jpg",
    cap: "KAT HING WAI, KAM TIN",
    sub: "its iron gates were taken as a trophy",
    focus: [0.5, 0.55],
  },
  {
    b: 208,
    kind: "archive",
    note: "Sir Henry Blake, governor of Hong Kong (photograph, public domain)",
    img: "k06_blake.jpg",
    cap: "SIR HENRY BLAKE",
    sub: "the governor; by most accounts the gates went to his home in Ireland",
    focus: [0.5, 0.35],
  },
  {
    b: 209,
    kind: "card",
    note: "The gates: taken 1899, returned 1925, still there",
    title: "THE GATES COME HOME",
    host: "l",
    mood: "happy",
    body: { timeline: [["1899", "taken away"], ["1925", "returned"], ["TODAY", "still in place"]] },
  },
  {
    b: 212,
    kind: "scene",
    note: "Village life goes on: elders, customs and land rights largely left in place",
    set: "hkhills",
    tint: "day",
    tape: "A LIGHTER HAND",
    pan: -1,
    figs: [
      { x: 520, y: 1035, ...VILLAGER, mood: "calm", s: 1.0, anim: "dig" },
      { x: 860, y: 1035, ...ELDER, mood: "happy", s: 1.0, label: "CLAN ELDER" },
      { x: 1260, y: 1035, ...VILLAGER, coat: "#5a4a3a", mood: "happy", s: 0.97, facing: -1 },
    ],
  },
  { b: 214, kind: "close", note: "Host close-up: ONE STRANGE HOLE", heading: "ONE STRANGE HOLE", mood: "surprised" },
  {
    b: 216,
    kind: "archive",
    note: "Kowloon Walled City, 1898 (photograph, public domain)",
    img: "k07_walled1898.jpg",
    cap: "KOWLOON WALLED CITY, 1898",
    sub: "a small Chinese fort and town",
    focus: [0.55, 0.5],
  },
  {
    b: 218,
    kind: "terrain",
    note: "3D: the walled city inside the leased land, Kowloon",
    map: "hk-city",
    ex: 2,
    date: "1898",
    cam: [
      { at: 0, lon: 114.18, lat: 22.32, dist: 9, pitch: 78 },
      { at: 1, lon: 114.188, lat: 22.328, dist: 6, pitch: 66 },
    ],
    layers: [
      { pin: WALLED, title: "KOWLOON WALLED CITY", sub: "perhaps a few hundred people", at: 0.15 },
      { pulse: WALLED, at: 0.17 },
    ],
  },
  {
    b: 219,
    kind: "card",
    note: "The 1898 clause about the walled city",
    title: "THE SPECIAL CLAUSE",
    host: "r",
    mood: "smug",
    body: { list: ["Chinese officials may stay in the walled city", "…as long as they don't interfere", "with the defence of Hong Kong"] },
  },
  { b: 221, kind: "close", note: "Host close-up: 1899: OFFICIALS OUT", heading: "1899: OFFICIALS OUT", mood: "grumpy" },
  {
    b: 222,
    kind: "card",
    note: "Whose city? Britain vs China",
    title: "WHOSE CITY?",
    host: "l",
    mood: "surprised",
    body: {
      vs: [
        { h: "BRITAIN", lines: ["It's British"] },
        { h: "CHINA", lines: ["It's Chinese", "never given up"], c: "#dc3b33" },
      ],
    },
  },
  { b: 225, kind: "close", note: "Host close-up: A GAP BETWEEN TWO GOVERNMENTS", heading: "A GAP BETWEEN TWO GOVERNMENTS", mood: "grumpy" },
  {
    b: 227,
    kind: "terrain",
    note: "3D: in the war the walls were torn down for stone to extend Kai Tak airport nearby",
    map: "hk-city",
    ex: 2,
    date: "1940s",
    cam: [
      { at: 0, lon: 114.19, lat: 22.322, dist: 9, pitch: 70 },
      { at: 1, lon: 114.198, lat: 22.322, dist: 8, pitch: 60 },
    ],
    layers: [
      { pin: WALLED, title: "WALLED CITY", sub: "walls torn down", at: 0.1 },
      { route: [WALLED, [114.198, 22.326], KAITAK], color: "#f7bd2f", dash: true, w: 6, at: 0.35, dur: 1 },
      { label: KAITAK, text: "KAI TAK AIRPORT", small: true, at: 0.5 },
    ],
  },
  {
    b: 229,
    kind: "card",
    note: "After the war: refugees, no building rules in practice, almost no taxes",
    title: "AFTER THE WAR",
    host: "r",
    mood: "grumpy",
    body: { list: ["Refugees poured in", "No building rules in practice", "Almost no taxes"] },
  },
  {
    b: 231,
    kind: "archive",
    note: "Kowloon Walled City from the air, 1989 (photo by Ian Lambot, CC BY-SA 4.0)",
    img: "k00_walled.jpg",
    cap: "ONE SOLID MASS",
    sub: "Kowloon Walled City from the air, 1989",
    focus: [0.45, 0.5],
  },
  {
    b: 233,
    kind: "archive",
    note: "A jet on final approach to Kai Tak, low over Kowloon City (photo, public domain)",
    img: "k07_kaitak.jpg",
    cap: "LANDING AT KAI TAK",
    sub: "planes came in just over the rooftops",
    focus: [0.5, 0.3],
  },
  // first shot of Part 8 (kept here so Part 7's last shot ends at the right time; Part 8 continues in p8.ts)
  {
    b: 234,
    kind: "card",
    note: "Around 1990, by one estimate: some 35,000 people on about 2.6 hectares",
    title: "AROUND 1990",
    host: "l",
    mood: "surprised",
    body: { num: "35,000", caption: "people, by one estimate", note: "on about two and a half hectares" },
  },
];
