// Part 9 (20:00–22:30): Rome's magic trees, Cai Lun's paper, the Han collapse, Three Kingdoms and division, the cycle
// turns; chapter 4 opens: London and Paris vs Tang Chang'an, the Sui reunification and the Grand Canal.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";
import { YEARS } from "../kit";

const ROMAN = { hat: "laurel" as const, coat: "#f4f0e6", legs: "#c9bfa2" };
const CAILUN = { hat: "guan" as const, coat: "#3f5a4a", legs: "#2a2a22", label: "CAI LUN" };
const CHILD = { hat: "mian" as const, coat: "#a8322a", legs: "#2a1a12", label: "A CHILD EMPEROR" };
const EUNUCH = { hat: "guan" as const, coat: "#5a4a6a", legs: "#2a2a22" };
const WARLORD = { hat: "bronzehelm" as const, coat: "#6a3a2a", legs: "#2a2018" };
const OFFICIAL = { hat: "guan" as const, coat: "#a8322a", legs: "#2a2a22", label: "THE HAN COURT" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const TANG = [
  { hat: "guan" as const, coat: "#c0392b", legs: "#2a2a22" },
  { hat: "headscarf" as const, hatColor: "#2a9a6a", dress: true, coat: "#e8a0b0" },
  { hat: "turban" as const, hatColor: "#f4f0e6", coat: "#2552c4", legs: "#2a2a22", beard: "#3a2a1a" },
  { hat: "guan" as const, coat: "#f7bd2f", legs: "#2a2a22" },
];

/** Cai Lun's workshop: same man, vat and rack in both shots */
const PAPER = (b: number, w: number | undefined, tape: string, z: [number, number], dry: boolean): Shot => ({
  b,
  ...(w !== undefined ? { w } : {}),
  kind: "scene",
  note: `Cai Lun makes paper: ${tape}`,
  set: "loess",
  bare: true,
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "pulpvat", x: 760, y: 1040, s: 1.0 }, { k: "paperrack", x: 1460, y: 960, s: 0.9, a: dry ? 0.05 : 2 }],
  figs: [{ x: 420, y: 1060, ...CAILUN, mood: "happy", s: 1.08, rightArm: 70, leftArm: 60 }],
});
/** The warlords: the same three men given armies, then fighting each other */
const LORDS = (fight: boolean): Fig[] => [
  { x: 380, y: 1060, ...OFFICIAL, mood: fight ? "scared" : "calm", s: 1.0, ...(fight ? { leftArm: 140, rightArm: 140 } : { rightArm: 95 }) },
  { x: 900, y: 1060, ...WARLORD, label: "WARLORDS", mood: fight ? "angry" : "happy", s: 1.04, ...(fight ? { facing: 1, rightArm: 160 } : {}) },
  { x: 1220, y: 1060, ...WARLORD, coat: "#3a4a6a", hatColor: "#2552c4", mood: fight ? "angry" : "happy", s: 1.04, facing: -1, ...(fight ? { rightArm: 160 } : {}) },
  { x: 1540, y: 1060, ...WARLORD, coat: "#3a5a3a", hatColor: "#2a9a6a", mood: fight ? "angry" : "happy", s: 1.0, facing: -1, ...(fight ? { rightArm: 160 } : {}) },
];

export const p9: Shot[] = [
  {
    b: 189,
    kind: "scene",
    note: "Roman writers claimed silk was combed off the leaves of magical trees in the far east",
    set: "rome",
    tape: "SILK COMBED OFF MAGIC TREES?",
    sub: "what Roman writers believed",
    props: [{ k: "silktree", x: 1320, y: 1000, s: 1.2 }],
    figs: [{ x: 560, y: 1060, ...ROMAN, label: "A ROMAN WRITER", mood: "happy", s: 1.06, rightArm: 100 }],
  },
  PAPER(190, undefined, "AROUND AD 105 · BARK, HEMP, RAGS, FISHNETS", [1, 1.03], false),
  PAPER(190, 27, "PRESSED THIN · DRIED IN THE SUN", [1.03, 1.06], true),
  { b: 191, kind: "close", note: "Host: he perfected paper", heading: "HE PERFECTED PAPER", mood: "happy" },
  {
    b: 193,
    kind: "card",
    note: "Parchment in Europe vs cheap paper in China; knowledge became portable",
    title: "KNOWLEDGE BECAME PORTABLE",
    host: "l",
    mood: "happy",
    body: { vs: [{ h: "EUROPE", lines: ["scraped calfskin parchment", "expensive"], c: "#dc3b33" }, { h: "CHINA", lines: ["cheap paper", "books · tax records · maps · decrees"] }] },
  },
  { b: 195, kind: "close", note: "Host: even the Han couldn't outrun the Mandate", heading: "THE MANDATE STRIKES AGAIN", mood: "grumpy" },
  {
    b: 196,
    kind: "scene",
    note: "Child emperors on the throne while eunuchs and empresses' clans loot the treasury",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "CHILD EMPERORS · LOOTED TREASURY",
    props: [{ k: "chest", x: 1300, y: 1060, s: 1.2 }],
    figs: [
      { x: 700, y: 1060, ...CHILD, mood: "scared", s: 0.72 },
      { x: 1120, y: 1060, ...EUNUCH, label: "CORRUPT EUNUCHS", mood: "happy", s: 1.0, facing: 1, rightArm: 120 },
      { x: 1520, y: 1060, ...EUNUCH, coat: "#7a3a5a", mood: "happy", s: 0.98, facing: -1, leftArm: 120 },
    ],
  },
  { b: 197, kind: "archive", note: "Map of the Yellow Turban Rebellion, AD 184", img: "c04_yellow_turban.jpg", cap: "THE YELLOW TURBAN REBELLION", sub: "AD 184 — the uprising spreads across the Han heartland" },
  {
    b: 198,
    kind: "scene",
    note: "To crush it, the court hands armies to regional warlords",
    set: "shangcity",
    tint: "grey",
    tape: "ARMIES HANDED TO WARLORDS",
    pan: 0,
    zoom: [1, 1.03],
    figs: LORDS(false),
  },
  {
    b: 199,
    kind: "scene",
    note: "The warlords crush the rebels — then turn on each other",
    set: "shangcity",
    tint: "fire",
    tape: "…THEN THEY TURNED ON EACH OTHER",
    pan: 0,
    zoom: [1.03, 1.06],
    figs: LORDS(true),
  },
  {
    b: 200,
    kind: "terrain",
    note: "3D: the Han flatlines in AD 220; China splits into three kingdoms",
    map: "cn-asia",
    date: "AD 220",
    cam: [
      { at: 0, lon: 111, lat: 32, dist: 3300, pitch: 80 },
      { at: 1, lon: 111.5, lat: 32.5, dist: 3100, pitch: 74 },
    ],
    layers: [
      { label: [112.5, 36.5], text: "WEI", size: 64, color: "#ffffff", at: 0.25 },
      { label: [104.0, 30.0], text: "SHU", size: 64, color: "#ffffff", at: 0.35 },
      { label: [117.0, 29.0], text: "WU", size: 64, color: "#ffffff", at: 0.45 },
      { label: [111.0, 33.2], text: "THE HAN FLATLINES", size: 44, color: "#f7bd2f", at: 0.03, out: 0.3 },
    ],
  },
  { b: 200, w: 13, kind: "archive", note: "The Three Kingdoms story, painted in the Summer Palace Long Corridor", img: "c04_three_kingdoms.jpg", cap: "THE THREE KINGDOMS", sub: "the story as painted in the Summer Palace, Beijing" },
  {
    b: 200,
    w: 18,
    kind: "terrain",
    note: "3D: centuries of nomadic invasions from the north",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 112, lat: 39.5, dist: 3300, pitch: 82 },
      { at: 1, lon: 112.5, lat: 39.0, dist: 3100, pitch: 76 },
    ],
    layers: [
      { route: [[104, 44], [108, 38.5]], color: "#dc3b33", at: 0.05, dur: 1.0, w: 8 },
      { route: [[112, 45], [112.5, 38]], color: "#dc3b33", at: 0.15, dur: 1.0, w: 8 },
      { route: [[120, 44], [116.5, 38.5]], color: "#dc3b33", at: 0.25, dur: 1.0, w: 8 },
      { label: [112, 42.3], text: "NOMADS FROM THE NORTH", size: 44, color: "#ffffff", at: 0.1 },
    ],
  },
  { b: 201, kind: "card", note: "Registered population collapse", title: "THE CENSUS COLLAPSES", host: "r", mood: "grumpy", body: { num: "50M → 16M", caption: "registered people" } },
  {
    b: 202,
    kind: "card",
    note: "China looked like post-Roman Europe",
    title: "ALMOST 400 YEARS",
    host: "l",
    mood: "grumpy",
    body: { vs: [{ h: "POST-ROMAN EUROPE", lines: ["fractured", "warlords", "foreign tribes"] }, { h: "CHINA", lines: ["fractured", "warlords", "foreign tribes"], c: "#dc3b33" }] },
  },
  { b: 203, kind: "close", note: "Host: by all logic the story should end here", heading: "THE END OF CHINA?", mood: "surprised" },
  {
    b: 204,
    kind: "scene",
    note: "Just catching its breath: the dynastic cycle turns again towards a new dynasty",
    set: "scroll",
    tape: "JUST CATCHING ITS BREATH",
    pan: 0,
    props: [{ k: "cycle", x: 960, y: 560, s: 1.0, a: 3, b: 6 }],
  },
  { b: 205, kind: "card", note: "Chapter scroll: chapter 4, cosmopolitan fire", title: "CHAPTER 4", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 4, caption: "cosmopolitan fire" } } },
  {
    b: 205,
    w: 13,
    kind: "scene",
    note: "London in AD 700: a muddy cluster of thatched huts",
    set: "gaul",
    tint: "grey",
    tape: "LONDON, AD 700",
    figs: [{ x: 700, y: 1060, ...V2, coat: "#6a5a4a", mood: "calm", s: 0.96 }],
  },
  {
    b: 206,
    kind: "scene",
    note: "Paris in AD 700: a sleepy river town",
    set: "gaul",
    tape: "PARIS, AD 700",
    figs: [{ x: 1300, y: 1060, ...V1, hat: "none", hair: "#7a5a3a", coat: "#5a6a4a", mood: "calm", s: 0.96, facing: -1 }],
  },
  {
    b: 207,
    kind: "scene",
    note: "Tang Chang'an: a blazing metropolis",
    set: "changan",
    tape: "CHANG'AN, AD 700",
    figs: TANG.map((f, i) => ({ x: 300 + i * 440, y: 1060, ...f, mood: "happy" as const, s: 0.98, ...(i % 2 ? { facing: -1 as const } : {}), anim: "walk" as const, speed: i % 2 ? 30 : 25 })),
  },
  { b: 207, w: 12, kind: "card", note: "Over one million people: the largest city on Earth", title: "CHANG'AN", host: "r", mood: "surprised", body: { num: "1,000,000+", caption: "people — the largest city on Earth" } },
  {
    b: 208,
    kind: "terrain",
    note: "3D: the Sui stitch China back together (589) and dig the Grand Canal; the Tang founded in 618",
    map: "cn-asia",
    date: "AD 618",
    cam: [
      { at: 0, lon: 114, lat: 33, dist: 3200, pitch: 80 },
      { at: 1, lon: 115, lat: 33.5, dist: 2900, pitch: 74, yaw: 3 },
    ],
    layers: [
      { label: [105.0, 30.0], text: "ONE CHINA AGAIN", size: 56, color: "#f7bd2f", at: 0.03 },
      { route: [[120.16, 30.27], [119.4, 32.4], [117.2, 34.0], [112.45, 34.62], [114.6, 36.6], [116.4, 39.9]], color: "#5fd0ff", t: 1344.8, dur: 2.2, w: 9 },
      { label: [118.6, 35.6], text: "THE GRAND CANAL", size: 44, color: "#5fd0ff", t: 1346.0 },
    ],
  },
  { b: 208, w: 25, kind: "archive", note: "The Grand Canal today (Wuxi)", img: "c05_grand_canal.jpg", cap: "THE GRAND CANAL", sub: "still in use today — Wuxi, Jiangsu" },
];
