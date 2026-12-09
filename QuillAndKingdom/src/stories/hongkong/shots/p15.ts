// Parts 15–16 (35:00–end): chapter 15 "The shore that moved" — 2014, 2019, the 2020 law (both sides), as of recording,
// the answer, the bookend at Possession Street, the Taiping teaser. b462 (close-up) is the last item of p14.
import type { Shot } from "../../../kit/film";
import { PL, SHORE_1841, SHORE_NOW } from "../kit";

const BOUNDARY_ST: [number, number][] = [[114.158, 22.3245], [114.168, 22.3262], [114.178, 22.3275], [114.188, 22.329]];
// the opening street scene's passers-by (bookend)
const STREET_FIGS = [
  { x: 230, y: 1035, hat: "none" as const, hair: "#1f1a16", outfit: "shirt" as const, coat: "#2552c4", legs: "#2b2f38", mood: "calm" as const, s: 1.0, rightArm: 40 },
  { x: 520, y: 1035, hat: "none" as const, hair: "#2a1d12", dress: true, coat: "#dc3b33", legs: "#2b2f38", mood: "happy" as const, s: 0.95, facing: -1 as const },
  { x: 1480, y: 1035, hat: "none" as const, hair: "#1f1a16", outfit: "suit" as const, coat: "#3b3f4a", legs: "#2b2f38", mood: "calm" as const, s: 1.0, facing: -1 as const },
  { x: 1720, y: 1035, hat: "none" as const, hair: "#3a2a1a", outfit: "jacket" as const, coat: "#f7bd2f", legs: "#3b4a6b", mood: "calm" as const, s: 0.95, facing: -1 as const },
];

export const p15: Shot[] = [
  {
    b: 463,
    kind: "archive",
    note: "Umbrellas hung up in Admiralty, November 2014 (photo, CC BY-SA 4.0)",
    img: "k15_umbrella.jpg",
    cap: "THE UMBRELLA MOVEMENT, 2014",
    sub: "weeks of occupied roads, demanding fully free elections",
    focus: [0.55, 0.45],
  },
  { b: 465, kind: "close", note: "Host close-up: NOT WHAT THEY ASKED FOR", heading: "NOT WHAT THEY ASKED FOR", mood: "grumpy" },
  {
    b: 466,
    kind: "archive",
    note: "A police water cannon at a protest in Tsuen Wan, August 2019 (photo, CC BY 2.0)",
    img: "k15_2019.jpg",
    cap: "HONG KONG, 2019",
    sub: "the extradition bill was withdrawn; months of clashes followed",
    focus: [0.45, 0.55],
  },
  {
    b: 468,
    kind: "card",
    note: "The 2020 national security law: supporters and critics",
    title: "30 JUNE 2020: A SECURITY LAW",
    host: "r",
    mood: "surprised",
    body: {
      vs: [
        { h: "SUPPORTERS", lines: ["Beijing and Hong Kong", "officials: it restored", "order and stability"] },
        { h: "CRITICS", lines: ["Britain and many", "Western governments: it", "ended the promised freedoms"], c: "#dc3b33" },
      ],
    },
  },
  {
    b: 471,
    kind: "card",
    note: "Since 2020",
    title: "SINCE 2020",
    host: "l",
    mood: "grumpy",
    body: { list: ["Many opposition figures arrested", "Some newspapers closed", "Tens of thousands left, many for Britain"] },
  },
  {
    b: 473,
    kind: "terrain",
    note: "3D Hong Kong today, pulling out: 7.5 million people, and a date still hanging over it",
    map: "hk-city",
    ex: 2,
    date: "AS OF RECORDING",
    cam: [
      { at: 0, lon: 114.17, lat: 22.29, dist: 12, pitch: 60 },
      { at: 1, lon: 114.13, lat: 22.36, dist: 38, pitch: 84 },
    ],
    layers: [
      { label: [114.17, 22.3], text: "7.5 MILLION PEOPLE", size: 50, at: 0.25 },
      { label: [114.12, 22.42], text: "2047", size: 84, color: "#f7bd2f", at: 0.6 },
    ],
  },
  { b: 476, kind: "close", note: "Host close-up: SO WHY GIVE IT BACK?", heading: "SO WHY GIVE IT BACK?", mood: "smug" },
  {
    b: 479,
    kind: "terrain",
    note: "3D: 'forever' was a small part — a harbour with a city around it; land, water, people came from the leased land and China",
    map: "hk-city",
    ex: 2,
    cam: [
      { at: 0, lon: 114.17, lat: 22.29, dist: 14, pitch: 78 },
      { at: 1, lon: 114.12, lat: 22.38, dist: 40, pitch: 86 },
    ],
    layers: [
      { route: BOUNDARY_ST, color: "#dc3b33", w: 7, at: 0 },
      { label: [114.17, 22.27], text: "'FOREVER'", size: 44, at: 0.05 },
      { label: [114.12, 22.42], text: "LAND · WATER · PEOPLE · GROWTH", small: true, at: 0.5 },
      { label: [114.08, 22.46], text: "LEASED", size: 52, color: "#f7bd2f", at: 0.6 },
    ],
  },
  {
    b: 482,
    kind: "card",
    note: "The answer",
    title: "THE ANSWER",
    host: "r",
    mood: "happy",
    body: { list: ["The lease's clock ran out", "'Forever' couldn't stand alone", "China never accepted any of it was Britain's"] },
  },
  { b: 484, kind: "close", note: "Host close-up: HOW DID A BARREN ROCK DO IT?", heading: "HOW DID A BARREN ROCK DO IT?", mood: "surprised" },
  {
    b: 486,
    kind: "card",
    note: "By taking in whoever arrived",
    title: "WHOEVER ARRIVED",
    host: "l",
    mood: "happy",
    body: { list: ["Fishermen and merchants", "Pirates turned officers", "Refugees from every war next door"] },
  },
  {
    b: 488,
    kind: "terrain",
    note: "3D Central: up the slopes and out into the sea (callback)",
    map: "hk-city",
    ex: 2,
    cam: [
      { at: 0, lon: 114.155, lat: 22.276, dist: 8, pitch: 40, yaw: 178 },
      { at: 1, lon: 114.153, lat: 22.282, dist: 6.5, pitch: 52, yaw: 182 },
    ],
    layers: [
      { label: [114.152, 22.272], text: "UP THE SLOPES", small: true, at: 0.1 },
      { route: SHORE_1841, color: "#f7bd2f", dash: true, w: 6, at: 0.35, dur: 1 },
      { route: SHORE_NOW, color: "#ffffff", w: 5, at: 0.5, dur: 1 },
      { label: [114.157, 22.29], text: "OUT INTO THE SEA", small: true, at: 0.55 },
    ],
  },
  {
    b: 489,
    kind: "archive",
    note: "Possession Street today (bookend; photo, CC BY-SA 3.0)",
    img: "k00_possession_st.jpg",
    cap: "POSSESSION STREET, SHEUNG WAN",
    sub: "still no sea in sight",
    focus: [0.5, 0.6],
  },
  {
    b: 491,
    kind: "scene",
    note: "Bookend: the drawn street again — the 1841 beach lies under it",
    set: "hkstreet",
    tint: "dusk",
    tape: "POSSESSION STREET · TODAY",
    pan: 0,
    zoom: [1.06, 1],
    figs: STREET_FIGS,
  },
  {
    b: 493,
    kind: "terrain",
    note: "3D Sheung Wan, rising: Possession Point, where it began",
    map: "hk-city",
    ex: 1.8,
    cam: [
      { at: 0, lon: 114.153, lat: 22.285, dist: 6, pitch: 58 },
      { at: 1, lon: 114.15, lat: 22.3, dist: 20, pitch: 80 },
    ],
    layers: [
      { pin: PL.possession, title: "POSSESSION POINT", sub: "the beach of 1841, under the streets", at: 0.05 },
      { pulse: PL.possession, at: 0.08 },
    ],
  },
  {
    b: 495,
    kind: "archive",
    note: "An alleged likeness of Hong Xiuquan (engraving, public domain)",
    img: "k15_hongxiuquan.jpg",
    cap: "HONG XIUQUAN",
    sub: "failed the imperial exams; read a Christian pamphlet in 1843 (alleged likeness)",
    focus: [0.5, 0.35],
  },
  { b: 497, kind: "close", note: "Host close-up (teaser): NEXT: THE HEAVENLY KINGDOM", heading: "NEXT: THE HEAVENLY KINGDOM", mood: "smug" },
];
