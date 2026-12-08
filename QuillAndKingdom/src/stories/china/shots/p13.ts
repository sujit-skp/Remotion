// Part 13 (30:00–32:30): the Yuan's warning signs, Zhu Yuanzhang from beggar monk to Ming founder (1368), the Ming
// wall and Forbidden City, Zheng He's treasure fleet vs Columbus.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";

const ZHU = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28", label: "ZHU YUANZHANG" };
const MONK = { hat: "none" as const, hair: "#f2c9a0", coat: "#8a8a8a", legs: "#5a5a5a", label: "ZHU, THE BEGGAR MONK" };
const REDTURBAN = { hat: "headband" as const, hatColor: "#dc3b33", coat: "#6b4a2b", legs: "#3a2a1a" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };

const HOME = (b: number, tape: string, mats: boolean, z: [number, number]): Shot => ({
  b,
  kind: "scene",
  note: `Zhu's childhood: ${tape}`,
  set: "loess",
  tint: "grey",
  tape,
  pan: 0,
  zoom: z,
  props: mats ? [{ k: "mats", x: 1240, y: 1040, s: 1.0 }] : [],
  figs: [{ x: 760, y: 1060, ...ZHU, label: "YOUNG ZHU", mood: "scared", s: 0.86 }],
});
const FLEET: Fig[] = [{ x: 260, y: 1060, hat: "guan", coat: "#2552c4", legs: "#2a2a22", beard: "#1f1a16", label: "ADMIRAL ZHENG HE", mood: "happy", s: 1.12, rightArm: 100 }];

export const p13: Shot[] = [
  {
    b: 269,
    kind: "scene",
    note: "The classic warning signs: the Yellow River bursts its dikes",
    set: "levee",
    tint: "grey",
    tape: "THE YELLOW RIVER BURSTS ITS DIKES",
    pan: 0,
    rain: true,
    flood: [1100, 790],
  },
  {
    b: 271,
    kind: "scene",
    note: "Famine sweeps the plains",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "FAMINE",
    figs: [
      { x: 520, y: 1060, ...V2, mood: "scared", s: 0.96 },
      { x: 820, y: 1060, ...V3, mood: "scared", s: 0.92 },
      { x: 1120, y: 1060, ...V1, mood: "scared", s: 0.96, leftArm: 140, rightArm: 140 },
    ],
  },
  {
    b: 271,
    w: 4,
    kind: "terrain",
    note: "3D: the Black Death erupts along the trade routes",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 100, lat: 38, dist: 3600, pitch: 82 },
      { at: 1, lon: 101, lat: 37.5, dist: 3400, pitch: 76 },
    ],
    layers: [
      { route: [[116.4, 39.9], [108.9, 34.3], [103.8, 36.1], [94.7, 40.1], [80.0, 41.0]], color: "#dc3b33", at: 0.05, dur: 2.5, w: 9 },
      { pulse: [108.9, 34.3], color: "#dc3b33", at: 0.2 },
      { pulse: [94.7, 40.1], color: "#dc3b33", at: 0.35 },
      { pulse: [116.4, 39.9], color: "#dc3b33", at: 0.1 },
      { label: [98.0, 43.5], text: "THE BLACK DEATH", size: 56, color: "#ffffff", at: 0.15 },
    ],
  },
  {
    b: 272,
    kind: "scene",
    note: "Secret societies whisper that Heaven has revoked the Mongols' Mandate",
    set: "loess",
    bare: true,
    tint: "night",
    tape: "“HEAVEN HAS REVOKED THEIR MANDATE”",
    props: [{ k: "fire", x: 960, y: 900, s: 1.1 }],
    figs: [
      { x: 620, y: 1060, ...REDTURBAN, mood: "angry", s: 1.0, rightArm: 70 },
      { x: 1300, y: 1060, ...REDTURBAN, coat: "#5a4a3a", mood: "angry", s: 0.98, facing: -1, leftArm: 70 },
    ],
  },
  { b: 273, kind: "close", note: "Host: he started lower than even Liu Bang", heading: "LOWER THAN LIU BANG", mood: "surprised" },
  { b: 274, kind: "archive", note: "Zhu Yuanzhang, the Hongwu Emperor (a later portrait, Qufu)", img: "c06_hongwu.png", cap: "ZHU YUANZHANG", sub: "a later portrait", focus: [0.5, 0.35] },
  HOME(275, "DROUGHT AND PLAGUE TOOK HIS FAMILY", false, [1, 1.03]),
  HOME(276, "TOO POOR FOR COFFINS", true, [1.03, 1.06]),
  {
    b: 277,
    kind: "scene",
    note: "Shaved head, a Buddhist monastery, three years begging with a wooden bowl",
    set: "loess",
    bare: true,
    tint: "dusk",
    tape: "3 YEARS BEGGING WITH A WOODEN BOWL",
    props: [{ k: "pagoda", x: 1560, y: 960, s: 0.9 }],
    figs: [{ x: 360, y: 1060, ...MONK, mood: "scared", s: 1.0, anim: "walk", speed: 70, rightArm: 80 }],
  },
  { b: 278, kind: "close", note: "Host: one of the sharpest strategic minds in history", heading: "A BEGGAR WITH A GENIUS MIND", mood: "smug" },
  {
    b: 279,
    kind: "scene",
    note: "Zhu joins the Red Turbans and forbids his troops to loot peasants",
    set: "loess",
    tape: "THE RED TURBANS · NO LOOTING",
    figs: [
      { x: 560, y: 1060, ...ZHU, hat: "headband", hatColor: "#dc3b33", coat: "#6b4a2b", label: "ZHU", mood: "angry", s: 1.1, rightArm: 100 },
      { x: 880, y: 1060, ...REDTURBAN, mood: "calm", s: 0.98 },
      { x: 1300, y: 1060, ...V3, mood: "happy", s: 0.92, facing: -1 },
      { x: 1560, y: 1060, ...V1, mood: "happy", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 279,
    w: 23,
    kind: "card",
    note: "Crushing rival rebels and Mongol armies",
    title: "THE BEGGAR'S RISE",
    host: "r",
    mood: "smug",
    body: { chain: ["discipline", "peasants' loyalty", "rivals crushed", "Mongols crushed"] },
  },
  {
    b: 280,
    kind: "terrain",
    note: "3D: 1368 — the last Mongol emperor driven out of Beijing back to the steppe",
    map: "cn-asia",
    date: "1368",
    cam: [
      { at: 0, lon: 114.5, lat: 40.5, dist: 2600, pitch: 80 },
      { at: 1, lon: 113.5, lat: 41.5, dist: 2400, pitch: 74, yaw: -3 },
    ],
    layers: [
      { city: [116.4, 39.93], text: "BEIJING", at: 0.02 },
      { route: [[116.4, 39.93], [115.5, 42.0], [113.0, 44.5], [110.0, 46.5]], color: "#f7bd2f", at: 0.15, dur: 2.0, w: 9 },
      { label: [109.0, 47.5], text: "THE MONGOLS DRIVEN OUT", size: 44, color: "#ffffff", at: 0.35 },
    ],
  },
  { b: 280, w: 14, kind: "card", note: "The Ming dynasty — 'Brilliant'", title: "THE MING DYNASTY", host: "l", mood: "happy", body: { num: "明", caption: "Ming — “Brilliant”" } },
  { b: 281, kind: "close", note: "Host: China is back — unbreakable, supreme", heading: "CHINA IS BACK", mood: "happy" },
  { b: 282, kind: "archive", note: "The Ming Great Wall (brick and stone)", img: "c06_great_wall_ming.jpg", cap: "THE MING GREAT WALL", sub: "the brick-and-stone wall tourists walk today" },
  { b: 283, kind: "archive", note: "The Forbidden City, aerial view", img: "c06_forbidden_city.jpg", cap: "THE FORBIDDEN CITY", sub: "Beijing — built by about a million labourers" },
  { b: 283, w: 12, kind: "card", note: "980 crimson-and-gold palaces", title: "THE FORBIDDEN CITY", host: "r", mood: "surprised", body: { num: "980", caption: "crimson-and-gold palaces", note: "moats · cosmic harmony · untouchable power" } },
  { b: 284, kind: "close", note: "Host: 1405 — a maritime project that defies belief", heading: "1405: IT DEFIES BELIEF", mood: "surprised" },
  { b: 285, kind: "archive", note: "Zheng He (a modern statue)", img: "c06_zheng_he.jpg", cap: "ZHENG HE", sub: "a modern statue of the admiral", focus: [0.5, 0.3] },
  { b: 285, w: 10, kind: "archive", note: "The Treasure Boat Shipyard, Nanjing", img: "c06_treasure_ship.jpg", cap: "NANJING'S TREASURE SHIPYARD", sub: "where the fleet was built" },
  {
    b: 285,
    w: 22,
    kind: "scene",
    note: "The fleet sails: 250+ ships, 27,000 sailors, soldiers, diplomats and doctors",
    set: "coast",
    bare: true,
    tape: "250+ SHIPS · 27,000 CREW",
    props: [
      { k: "treasureship", x: 900, y: 700, s: 0.55, b: 25 },
      { k: "treasureship", x: 1500, y: 640, s: 0.4, b: 25 },
      { k: "treasureship", x: 1250, y: 760, s: 0.45, b: 25 },
    ],
    figs: FLEET,
  },
  { b: 286, kind: "archive", note: "A replica of Columbus's Santa Maria (Barcelona, 1971)", img: "c06_santa_maria.jpg", cap: "COLUMBUS'S SANTA MARIA", sub: "a replica in Barcelona harbour, 1971", focus: [0.75, 0.55] },
  {
    b: 286,
    w: 17,
    kind: "scene",
    note: "The scale: Zheng He's treasure ship vs the Santa Maria",
    set: "scroll",
    tape: "LOOK AT THE SCALE",
    pan: 0,
    zoom: [1, 1.03],
    props: [{ k: "shipcompare", x: 960, y: 760, s: 0.68 }],
  },
  {
    b: 287,
    kind: "scene",
    note: "Reported up to 400 ft, nine masts, watertight bulkheads, vegetable gardens on deck",
    set: "scroll",
    tape: "9 MASTS · WATERTIGHT BULKHEADS · GARDENS ON DECK",
    pan: 0,
    zoom: [1.03, 1.06],
    props: [{ k: "shipcompare", x: 960, y: 760, s: 0.68 }],
  },
];
