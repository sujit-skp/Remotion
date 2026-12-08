// Part 12 (27:30–30:00): gunpowder weapons, the Mongols, the Song's long resistance and fall (1279), Kublai's Yuan,
// Marco Polo, the four-tier caste system.
import type { Shot } from "../../../kit/film";
import { YEARS } from "../kit";

const KUBLAI = { hat: "mongol" as const, coat: "#2552c4", legs: "#2a2018", beard: "#1f1a16", label: "KUBLAI KHAN" };
const MONGOL = { hat: "mongol" as const, coat: "#6a3a2a", legs: "#2a2018" };
const ENGINEER = { hat: "guan" as const, coat: "#3f5a4a", legs: "#2a2a22", label: "A DEFECTED ENGINEER" };
const SONGSOLDIER = { hat: "bronzehelm" as const, coat: "#8a2a22", legs: "#2a2018" };
const MINISTER = { hat: "guan" as const, coat: "#8a2a22", legs: "#2a2a22", beard: "#3a2a1a", label: "A LOYAL MINISTER" };
const BOY = { hat: "mian" as const, coat: "#f7bd2f", legs: "#2a1a12", label: "THE BOY EMPEROR" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };

const CASTE = (b: number, a: number, bb: number, tape: string, z: [number, number]): Shot => ({
  b,
  kind: "scene",
  note: `The Yuan four-tier caste pyramid: ${tape}`,
  set: "scroll",
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "caste", x: 960, y: 690, s: 1.35, a, b: bb }],
});

export const p12: Shot[] = [
  { b: 248, kind: "archive", note: "The earliest written gunpowder formulas (Wujing Zongyao, 1044)", img: "c05_wujing.jpg", cap: "GUNPOWDER", sub: "early written formulas — Wujing Zongyao, 1044" },
  {
    b: 248,
    w: 8,
    kind: "scene",
    note: "Fireworks over the city; fire lances and iron bombs",
    set: "changan",
    tint: "night",
    tape: "FIREWORKS · FIRE ARROWS · FIRE LANCES · BOMBS",
    props: [{ k: "fireworks", x: 960, y: 300, s: 1.0 }],
    figs: [
      { x: 520, y: 1060, ...SONGSOLDIER, mood: "happy", s: 1.0, anim: "cheer" },
      { x: 1400, y: 1060, ...V2, mood: "happy", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  { b: 249, kind: "archive", note: "An early gunpowder weapon (from a later military manual)", img: "c05_fire_lance.jpg", cap: "THE ULTIMATE WEAPON", sub: "an early gunpowder weapon — from a later manual", focus: [0.5, 0.35] },
  {
    b: 249,
    w: 13,
    kind: "scene",
    note: "Right under the noses of the deadliest cavalry empire ever",
    set: "plain",
    tint: "dusk",
    tape: "THE DEADLIEST CAVALRY EMPIRE",
    props: [{ k: "riders", x: 100, y: 780, s: 2.8 }],
  },
  {
    b: 250,
    kind: "terrain",
    note: "3D: the windswept Mongolian steppe north of the border",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 108, lat: 44, dist: 3000, pitch: 80 },
      { at: 1, lon: 107, lat: 45, dist: 2800, pitch: 74, yaw: -3 },
    ],
    layers: [{ label: [104.0, 46.5], text: "THE MONGOLIAN STEPPE", size: 58, color: "#f7bd2f", at: 0.1 }],
  },
  { b: 250, w: 13, kind: "archive", note: "Genghis Khan (Yuan imperial album portrait)", img: "c05_genghis.jpg", cap: "GENGHIS KHAN", sub: "Yuan imperial album portrait", focus: [0.5, 0.35] },
  { b: 251, kind: "archive", note: "Kublai Khan (Yuan imperial album portrait)", img: "c05_kublai.jpg", cap: "KUBLAI KHAN", sub: "Yuan imperial album portrait", focus: [0.5, 0.35] },
  {
    b: 251,
    w: 14,
    kind: "scene",
    note: "Kublai watches Song fire-bombs explode, takes notes and hires defected engineers",
    set: "plain",
    tint: "dusk",
    tape: "TAKING NOTES",
    front: [{ k: "boom", x: 1500, y: 700, s: 0.6, a: 0.05 }],
    figs: [
      { x: 520, y: 1060, ...KUBLAI, mood: "happy", s: 1.12, rightArm: 95 },
      { x: 860, y: 1060, ...ENGINEER, mood: "happy", s: 1.0, anim: "write" },
    ],
  },
  { b: 252, kind: "close", note: "Host: the smartest civilization meets an unstoppable storm", heading: "AN UNSTOPPABLE STORM", mood: "surprised" },
  { b: 253, kind: "card", note: "Chapter scroll: chapter 5, horseback emperors", title: "CHAPTER 5", host: "r", mood: "grumpy", body: { scroll: { items: YEARS, cur: 5, caption: "horseback emperors" } } },
  { b: 254, kind: "card", note: "The Song held out for more than forty years", title: "THE SONG FOUGHT BACK", host: "l", mood: "happy", body: { num: "40+ years", caption: "against the Mongol war machine", note: "longer than Baghdad, Russia or Eastern Europe" } },
  {
    b: 255,
    kind: "scene",
    note: "Kublai adapts: counterweight trebuchets, a river navy, gunpowder against Song walls",
    set: "shangcity",
    tint: "fire",
    tape: "TREBUCHETS · A RIVER NAVY · GUNPOWDER",
    props: [{ k: "trebuchet", x: 380, y: 1060, s: 1.0 }, { k: "smoke", x: 1500, y: 420, s: 1.6 }],
    front: [{ k: "boom", x: 1450, y: 560, s: 0.7, a: 0.4 }],
    figs: [{ x: 760, y: 1060, ...MONGOL, mood: "angry", s: 1.0, anim: "cheer" }],
  },
  {
    b: 256,
    kind: "scene",
    note: "1279: after the last sea battle, a loyal minister takes the eight-year-old emperor into the sea",
    set: "coast",
    bare: true,
    tint: "grey",
    tape: "1279 · THE LAST SONG EMPEROR",
    props: [{ k: "qinboat", x: 1300, y: 660, s: 0.7 }, { k: "fire", x: 1300, y: 560, s: 1.2 }, { k: "smoke", x: 1320, y: 380, s: 1.4 }],
    figs: [
      { x: 430, y: 1060, ...MINISTER, mood: "scared", s: 1.08, rightArm: 40 },
      { x: 780, y: 1060, ...BOY, mood: "scared", s: 0.66, leftArm: 40 },
    ],
  },
  {
    b: 257,
    kind: "terrain",
    note: "3D: for the first time in 4,000 years, all of China under foreign conquerors",
    map: "cn-asia",
    date: "1279",
    cam: [
      { at: 0, lon: 110, lat: 34, dist: 3600, pitch: 84 },
      { at: 1, lon: 110.5, lat: 34, dist: 3400, pitch: 78 },
    ],
    layers: [{ label: [110.5, 34.5], text: "ALL CHINA — FOREIGN CONQUERORS", size: 50, color: "#ffffff", at: 0.1 }],
  },
  {
    b: 258,
    kind: "scene",
    note: "Some Mongol hardliners wanted to turn China into pasture",
    set: "loess",
    bare: true,
    tape: "TURN CHINA INTO PASTURE?",
    props: [{ k: "millet", x: 1100, y: 930, s: 1.5 }],
    figs: [{ x: 420, y: 1060, ...MONGOL, label: "A MONGOL HARDLINER", mood: "angry", s: 1.06, rightArm: 100, horse: "#7a5230" }],
  },
  { b: 259, kind: "close", note: "Host: to rule China, become a Chinese emperor", heading: "BECOME A CHINESE EMPEROR", mood: "smug" },
  { b: 260, kind: "card", note: "The Yuan dynasty: he adopts the Mandate of Heaven", title: "THE YUAN DYNASTY", host: "r", mood: "happy", body: { num: "元", caption: "Yuan — under the Mandate of Heaven" } },
  {
    b: 260,
    w: 22,
    kind: "terrain",
    note: "3D: Dadu, the new northern capital — the foundation of modern Beijing",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.6, lat: 39.4, dist: 1500, pitch: 72 },
      { at: 1, lon: 116.5, lat: 39.8, dist: 1200, pitch: 64, yaw: 3 },
    ],
    layers: [
      { city: [116.4, 39.93], text: "DADU → BEIJING", at: 0.05 },
      { pulse: [116.4, 39.93], at: 0.1 },
    ],
  },
  { b: 261, kind: "archive", note: "Marco Polo (19th-century mosaic, Palazzo Tursi, Genoa)", img: "c06_marco_polo.jpg", cap: "MARCO POLO", sub: "a 19th-century mosaic, Genoa", focus: [0.5, 0.35] },
  { b: 261, w: 7, kind: "archive", note: "The Polo brothers meet Kublai (medieval manuscript)", img: "c06_polo_kublai.png", cap: "AT KUBLAI'S COURT", sub: "as a medieval manuscript imagined it" },
  { b: 262, kind: "archive", note: "Yuan banknote with its printing plate (1287)", img: "c06_yuan_money.jpg", cap: "PAPER THAT BOUGHT GOLD", sub: "a Yuan banknote and its printing plate, 1287" },
  {
    b: 263,
    kind: "scene",
    note: "A postal relay network spanning thousands of miles",
    set: "silkroad",
    tape: "A POSTAL RELAY · THOUSANDS OF MILES",
    figs: [{ x: 300, y: 1060, ...MONGOL, coat: "#c0392b", label: "A RELAY RIDER", mood: "happy", s: 1.0, horse: "#8a5a32", anim: "ride", speed: 240 }],
  },
  {
    b: 264,
    kind: "scene",
    note: "Medieval Europe looked like a backwater village by comparison",
    set: "gaul",
    tint: "grey",
    tape: "MEDIEVAL EUROPE, BY COMPARISON",
    figs: [{ x: 900, y: 1060, ...V2, hair: "#7a5a3a", coat: "#6a5a4a", mood: "calm", s: 0.96 }],
  },
  { b: 265, kind: "close", note: "Host: the Mongols' fatal mistake", heading: "A FATAL MISTAKE", mood: "grumpy" },
  CASTE(266, 0, 0.5, "A FOUR-TIER ETHNIC CASTE SYSTEM", [1, 1.02]),
  CASTE(267, 0.5, 2, "MONGOLS · THEN CENTRAL ASIANS", [1.02, 1.04]),
  CASTE(268, 2, 4, "SOUTHERN CHINESE: THE BOTTOM", [1.04, 1.07]),
];
