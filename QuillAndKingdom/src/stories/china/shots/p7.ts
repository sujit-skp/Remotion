// Part 7 (15:00–17:30): the paranoid emperor's death, his tomb and the Terracotta Army, the fall of Qin, Liu Bang.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";
import { YEARS } from "../kit";

const QSH = { hat: "mian" as const, coat: "#1a1a1e", legs: "#111", beard: "#1f1a16", label: "QIN SHI HUANG" };
const QIN = { hat: "bronzehelm" as const, hatColor: "#1a1a1a", coat: "#2a2a2e", legs: "#1a1a1a" };
const LIUBANG = { hat: "headband" as const, hatColor: "#dc3b33", coat: "#4a6a3a", legs: "#2a2a1a", beard: "#1f1a16", label: "LIU BANG" };
const CONVICT = { hat: "none" as const, hair: "#1f1a16", coat: "#7a7a70", legs: "#4a4a44" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const CLAY = "#c8a07a";

/** Liu Bang's road: the same officer and convicts through rain and escapes */
const ROAD_FIGS = (escape: boolean): Fig[] => [
  { x: 1500, y: 1060, ...LIUBANG, mood: escape ? "scared" : "calm", s: 1.1, facing: -1, ...(escape ? { leftArm: 140, rightArm: 140 } : {}) },
  { x: 1180, y: 1060, ...CONVICT, mood: "scared", s: 0.98, facing: -1 },
  { x: 940, y: 1060, ...CONVICT, coat: "#6a6a60", mood: "scared", s: 0.96, facing: -1 },
  escape ? { x: 620, y: 1060, ...CONVICT, mood: "happy", s: 0.96, facing: -1, anim: "walk", speed: 160 } : { x: 700, y: 1060, ...CONVICT, mood: "scared", s: 0.96, facing: -1 },
  escape ? { x: 420, y: 1060, ...CONVICT, coat: "#6a6a60", mood: "happy", s: 0.94, facing: -1, anim: "walk", speed: 160 } : { x: 460, y: 1060, ...CONVICT, coat: "#6a6a60", mood: "scared", s: 0.94, facing: -1 },
];
const CAMP_FIGS = (loyal: boolean): Fig[] => [
  { x: 960, y: 1060, ...LIUBANG, mood: "happy", s: 1.12, anim: loyal ? undefined : "toast" },
  { x: 560, y: 1060, ...CONVICT, mood: "happy", s: 0.98, anim: "cheer" },
  { x: 340, y: 1060, ...CONVICT, coat: "#6a6a60", mood: "happy", s: 0.96, anim: loyal ? "cheer" : "walk", speed: loyal ? 0 : -60 },
  { x: 1360, y: 1060, ...CONVICT, mood: "happy", s: 0.98, facing: -1, anim: "cheer" },
  { x: 1580, y: 1060, ...CONVICT, coat: "#6a6a60", mood: "happy", s: 0.96, facing: -1, anim: loyal ? "cheer" : "walk", speed: loyal ? 0 : -60 },
];

export const p7: Shot[] = [
  {
    b: 146,
    kind: "scene",
    note: "Paranoid: a different one of 270 connected palaces every night",
    set: "shangcity",
    tint: "night",
    tape: "270 PALACES — A DIFFERENT BED EVERY NIGHT",
    figs: [
      { x: 700, y: 1060, ...QSH, mood: "scared", s: 1.12, anim: "walk", speed: 70 },
      { x: 330, y: 1060, ...QIN, mood: "angry", s: 1.0, anim: "walk", speed: 70 },
    ],
  },
  {
    b: 147,
    kind: "terrain",
    note: "3D: touring the eastern provinces in 210 BC, he dies at Shaqiu",
    map: "cn-asia",
    date: "210 BC",
    cam: [
      { at: 0, lon: 114.0, lat: 35.6, dist: 2200, pitch: 80 },
      { at: 1, lon: 114.6, lat: 36.2, dist: 2000, pitch: 74, yaw: 3 },
    ],
    layers: [
      { route: [[109.6, 34.5], [113.0, 34.8], [116.5, 35.6], [119.0, 36.6], [117.2, 37.4], [115.2, 37.1]], color: "#f7bd2f", at: 0.02, dur: 2.6, w: 7 },
      { pulse: [115.2, 37.1], color: "#dc3b33", at: 0.62 },
      { label: [115.2, 37.6], text: "HE DIES ON THE ROAD", size: 40, color: "#ffffff", at: 0.66 },
    ],
  },
  { b: 148, kind: "close", note: "Host: dead in agony at forty-nine", heading: "DEAD AT 49", mood: "grumpy" },
  { b: 149, kind: "close", note: "Host: an empire for the dead", heading: "AN EMPIRE FOR THE DEAD", mood: "surprised" },
  { b: 150, kind: "archive", note: "The First Emperor's tomb mound near Xi'an (1987)", img: "c03_mausoleum.jpg", cap: "THE TOMB MOUND, NEAR XI'AN", sub: "38 years · 700,000 labourers" },
  { b: 151, kind: "archive", note: "Terracotta Army, Pit 1", img: "c03_terracotta_pit.jpg", cap: "THE TERRACOTTA ARMY", sub: "Pit 1 — more than 8,000 figures" },
  { b: 151, w: 13, kind: "archive", note: "The Qin bronze chariot and horses", img: "c03_bronze_chariot.jpg", cap: "BRONZE CHARIOTS", sub: "found near the tomb" },
  { b: 152, kind: "archive", note: "Terracotta warrior close-up: every face unique", img: "c03_terracotta_face.jpg", cap: "EVERY FACE DIFFERENT", sub: "a terracotta warrior", focus: [0.5, 0.3] },
  {
    b: 152,
    w: 14,
    kind: "scene",
    note: "Originally painted in vivid purples, reds and greens",
    set: "scroll",
    tape: "ORIGINALLY PAINTED",
    figs: [
      { x: 560, y: 1000, hat: "guan", skin: CLAY, coat: "#6a3a8a", legs: "#3a5a8a", mood: "calm", s: 1.1 },
      { x: 960, y: 1000, hat: "guan", skin: CLAY, coat: "#c0392b", legs: "#2a6a3a", mood: "calm", s: 1.14 },
      { x: 1360, y: 1000, hat: "guan", skin: CLAY, coat: "#2a8a4a", legs: "#6a3a8a", mood: "calm", s: 1.1 },
    ],
  },
  {
    b: 153,
    kind: "terrain",
    note: "3D dive onto the tomb mound: the central chamber is still unopened",
    map: "cn-north",
    ex: 22,
    cam: [
      { at: 0, lon: 110.6, lat: 35.2, dist: 900, pitch: 64 },
      { at: 1, lon: 109.6, lat: 34.6, dist: 520, pitch: 52, yaw: -5 },
    ],
    layers: [
      { city: [109.25, 34.38], text: "THE FIRST EMPEROR'S TOMB", at: 0.1 },
      { pulse: [109.25, 34.38], at: 0.15 },
      { label: [109.3, 33.95], text: "still unopened", small: true, size: 34, at: 0.35 },
    ],
  },
  {
    b: 153,
    w: 11,
    kind: "scene",
    note: "Rivers and seas of mercury beneath a ceiling of pearl constellations (Sima Qian's description)",
    set: "tomb",
    tape: "RIVERS OF MERCURY · A CEILING OF PEARLS",
    sub: "as the historian Sima Qian described it",
    pan: 0,
  },
  { b: 154, kind: "card", note: "Mercury in the soil around the mound", title: "SOIL TESTS AROUND THE MOUND", host: "r", mood: "surprised", body: { num: "up to 100×", caption: "normal mercury levels" } },
  {
    b: 155,
    kind: "card",
    note: "Why archaeologists won't open it",
    title: "WHY NOBODY OPENS IT",
    host: "l",
    mood: "grumpy",
    body: { list: ["Air would ruin the artifacts in moments", "The tomb itself is a toxic vault"] },
  },
  { b: 156, kind: "card", note: "His boast: ten thousand generations", title: "HIS BOAST", host: "r", mood: "smug", body: { num: "10,000", caption: "generations of Qin rule" } },
  { b: 157, kind: "close", note: "Host: it collapsed in fourteen years", heading: "IT LASTED 14 YEARS", mood: "surprised" },
  {
    b: 158,
    kind: "scene",
    note: "Word of his death leaks out and the empire explodes in revolt",
    set: "shangcity",
    tint: "fire",
    tape: "THE EMPIRE EXPLODED",
    props: [{ k: "fire", x: 1500, y: 640, s: 2.2 }, { k: "smoke", x: 1500, y: 420, s: 1.6 }, { k: "banner", x: 520, y: 1060, s: 1.1, c: "#dc3b33" }],
    figs: [
      { x: 360, y: 1060, ...V1, mood: "angry", s: 1.0, anim: "cheer" },
      { x: 700, y: 1060, ...V2, mood: "angry", s: 0.98, anim: "cheer" },
      { x: 1000, y: 1060, ...V1, hatColor: "#3b6a8a", mood: "angry", s: 0.98, anim: "cheer" },
    ],
  },
  { b: 159, kind: "close", note: "Host: who picked up the shattered crown?", heading: "WHO PICKED UP THE CROWN?", mood: "surprised" },
  {
    b: 160,
    kind: "scene",
    note: "A low-ranking, loud-mouthed village patrol officer",
    set: "loess",
    tape: "A LOUD-MOUTHED VILLAGE PATROL OFFICER",
    figs: [
      { x: 960, y: 1060, ...LIUBANG, mood: "happy", s: 1.12, leftArm: 130, rightArm: 130 },
      { x: 500, y: 1060, ...V2, mood: "calm", s: 0.96 },
      { x: 1420, y: 1060, ...V1, mood: "calm", s: 0.98, facing: -1 },
    ],
  },
  { b: 161, kind: "card", note: "Chapter scroll: chapter 3, the golden blueprint", title: "CHAPTER 3", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 3, caption: "the golden blueprint" } } },
  { b: 161, w: 8, kind: "archive", note: "Liu Bang, a later portrait", img: "c04_liu_bang.png", cap: "LIU BANG", sub: "a later portrait", focus: [0.5, 0.3] },
  {
    b: 162,
    kind: "scene",
    note: "Torrential rains flood the roads",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "TORRENTIAL RAINS",
    pan: 0,
    zoom: [1.02, 1.04],
    rain: true,
    flood: [1140, 1040],
    figs: ROAD_FIGS(false),
  },
  {
    b: 163,
    kind: "scene",
    note: "Several prisoners escape",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "PRISONERS ESCAPE",
    pan: 0,
    zoom: [1.04, 1.06],
    rain: true,
    flood: [1040, 1040],
    figs: ROAD_FIGS(true),
  },
  { b: 164, kind: "card", note: "Qin law: arriving late meant death", title: "THE QIN LAW", host: "l", mood: "grumpy", body: { num: "LATE = DEATH", caption: "no matter the reason" } },
  {
    b: 165,
    kind: "card",
    note: "Liu Bang does the math",
    title: "LIU BANG DOES THE MATH",
    host: "r",
    mood: "smug",
    body: { vs: [{ h: "MARCH ON", lines: ["certain death"], c: "#dc3b33" }, { h: "REBEL", lines: ["maybe death", "maybe the empire"] }] },
  },
  {
    b: 168,
    kind: "scene",
    note: "That night he gets drunk, frees the prisoners and tells them to run",
    set: "loess",
    bare: true,
    tint: "night",
    tape: "HE FREED THEM AND TOLD THEM TO RUN",
    pan: 0,
    zoom: [1, 1.03],
    props: [{ k: "fire", x: 1170, y: 1010, s: 1.0 }],
    figs: CAMP_FIGS(false),
  },
  {
    b: 169,
    kind: "scene",
    note: "Dozens refuse to leave and swear loyalty to him",
    set: "loess",
    bare: true,
    tint: "night",
    tape: "DOZENS SWORE LOYALTY TO HIM",
    pan: 0,
    zoom: [1.03, 1.06],
    props: [{ k: "fire", x: 1170, y: 1010, s: 1.0 }],
    figs: CAMP_FIGS(true),
  },
  {
    b: 170,
    kind: "terrain",
    note: "3D: seven years of civil war; Liu Bang marches on the burning Qin capital and founds the Han",
    map: "cn-asia",
    date: "206–202 BC",
    cam: [
      { at: 0, lon: 113.2, lat: 35.0, dist: 2200, pitch: 80 },
      { at: 1, lon: 112.6, lat: 34.8, dist: 2000, pitch: 74, yaw: -3 },
    ],
    layers: [
      { city: [116.93, 34.73], text: "PEI (HIS HOME)", at: 0.02 },
      { route: [[116.93, 34.73], [114.3, 34.6], [112.4, 34.0], [110.4, 34.1], [108.9, 34.35]], color: "#dc3b33", at: 0.08, dur: 3.0, w: 8 },
      { pulse: [108.9, 34.35], color: "#dc3b33", at: 0.4 },
      { label: [109.6, 32.4], text: "THE HAN DYNASTY", size: 64, color: "#f7bd2f", at: 0.5 },
    ],
  },
];
