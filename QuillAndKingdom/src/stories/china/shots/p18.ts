// Part 18 (42:30–45:00): back to the hut in 1978, chapter 7: the Xiaogang plots, Deng Xiaoping, Shenzhen, the boom.
import type { Shot } from "../../../kit/film";
import { PL, YEARS } from "../kit";

// the 1978 farmers and hut of Part 1 (shots/ch00.ts), for the callback
const F78 = { hat: "worker" as const, coat: "#3b4a6b", legs: "#2b2f38" };
const F78B = { hat: "none" as const, hair: "#1f1a16", coat: "#4f5560", legs: "#2b2f38" };
const F78C = { hat: "worker" as const, coat: "#4a5a45", legs: "#33302a" };

export const p18: Shot[] = [
  {
    b: 363,
    kind: "scene",
    note: "Back to the freezing November night in 1978: the paper hidden in the bamboo pole",
    set: "mudhut",
    tint: "night",
    tape: "BACK TO NOVEMBER 1978",
    focus: [960, 860],
    pan: 0,
    zoom: [1.06, 1],
    props: [{ k: "farmtable", x: 960, y: 1030, s: 1.45, c: "empty" }, { k: "lamp", x: 960, y: 812, s: 1.3 }],
    front: [{ k: "rollin", x: 360, y: 173 }],
    figs: [
      { x: 610, y: 1060, ...F78C, mood: "scared", s: 1.1, rightArm: 140, leftArm: 140 },
      { x: 1320, y: 1060, ...F78B, mood: "scared", s: 1.08, facing: -1, leftArm: 40 },
    ],
  },
  { b: 364, kind: "card", note: "Chapter scroll: chapter 7, the thumbprint reboot", title: "CHAPTER 7", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 7, caption: "the thumbprint reboot" } } },
  {
    b: 364,
    w: 8,
    kind: "scene",
    note: "The collective land divided into private family plots: meet the quota, keep the surplus",
    set: "loess",
    bare: true,
    tape: "FAMILY PLOTS · QUOTA FIRST, KEEP THE SURPLUS",
    props: [{ k: "millet", x: 560, y: 930, s: 1.0 }, { k: "millet", x: 1360, y: 930, s: 1.0 }],
    figs: [
      { x: 360, y: 1060, ...F78, mood: "happy", s: 1.0, anim: "dig" },
      { x: 960, y: 1060, ...F78B, mood: "happy", s: 1.0 },
      { x: 1580, y: 1060, ...F78C, mood: "happy", s: 1.0, facing: -1, anim: "dig" },
    ],
  },
  { b: 365, kind: "card", note: "One harvest: more grain than the previous five years combined", title: "ONE HARVEST", host: "l", mood: "surprised", body: { num: "1 > 5", caption: "one harvest — more grain than the previous five years together" } },
  { b: 366, kind: "close", note: "Host: under the old regime they'd have been shot", heading: "THEY COULD HAVE BEEN SHOT", mood: "grumpy" },
  { b: 367, kind: "archive", note: "Xiaogang village today", img: "c01_xiaogang.jpg", cap: "XIAOGANG VILLAGE", sub: "Fengyang, Anhui — today" },
  {
    b: 367,
    w: 14,
    kind: "card",
    note: "Who had just taken charge of China",
    title: "THE MAN IN CHARGE",
    host: "r",
    mood: "smug",
    body: { list: ["Five feet tall", "Chain-smoking", "Purged three times — survived"] },
  },
  { b: 367, w: 26, kind: "archive", note: "Deng Xiaoping with Jimmy Carter, Washington, 1979", img: "c08_deng_carter.jpg", cap: "DENG XIAOPING", sub: "in Washington, 1979", focus: [0.5, 0.4] },
  { b: 368, kind: "close", note: "Host: dogma no — what worked, yes", heading: "WHAT WORKS?", mood: "smug" },
  { b: 370, kind: "card", note: "The cat proverb", title: "DENG'S PROVERB", host: "l", mood: "happy", body: { quote: "It doesn't matter whether a cat is black or white — as long as it catches mice, it's a good cat.", who: "Deng Xiaoping" } },
  {
    b: 371,
    kind: "scene",
    note: "Instead of arresting the farmers, Deng legalises their experiment nationwide",
    set: "loess",
    tape: "LEGALISED — NATIONWIDE",
    props: [{ k: "heavenlight", x: 960, y: 1060, c: "on" }, { k: "millet", x: 960, y: 930, s: 1.4 }],
    figs: [
      { x: 520, y: 1060, ...F78, mood: "happy", s: 1.0, anim: "cheer" },
      { x: 960, y: 1060, ...F78B, mood: "happy", s: 1.04, anim: "cheer" },
      { x: 1400, y: 1060, ...F78C, mood: "happy", s: 1.0, facing: -1, anim: "cheer" },
    ],
  },
  { b: 372, kind: "close", note: "Host: he reopened the doors the Ming slammed shut", heading: "THE DOORS REOPEN", mood: "happy" },
  {
    b: 373,
    kind: "terrain",
    note: "3D: Shenzhen, a fishing village made a Special Economic Zone",
    map: "cn-asia",
    date: "1980",
    cam: [
      { at: 0, lon: 114.2, lat: 23.8, dist: 1600, pitch: 72 },
      { at: 1, lon: 114.1, lat: 22.9, dist: 1200, pitch: 64, yaw: 3 },
    ],
    layers: [
      { city: PL.shenzhen, text: "SHENZHEN", at: 0.05 },
      { pulse: PL.shenzhen, at: 0.1 },
      { label: [114.1, 23.6], text: "SPECIAL ECONOMIC ZONE", size: 40, color: "#f7bd2f", at: 0.3 },
    ],
  },
  { b: 373, w: 11, kind: "archive", note: "The Shenzhen skyline today", img: "c08_shenzhen.jpg", cap: "SHENZHEN TODAY", sub: "a fishing village in 1980" },
  {
    b: 374,
    kind: "card",
    note: "Two hundred years of industrialization compressed into four decades",
    title: "NOT JUST A RECOVERY",
    host: "r",
    mood: "surprised",
    body: { vs: [{ h: "THE WEST", lines: ["~200 years", "to industrialise"] }, { h: "CHINA", lines: ["~40 years"], c: "#dc3b33" }] },
  },
  { b: 376, kind: "archive", note: "Yangshan deep-water port, Shanghai", img: "c08_containers.jpg", cap: "THE WORKSHOP OF THE WORLD", sub: "Yangshan port, Shanghai" },
  { b: 376, w: 21, kind: "card", note: "Making everything", title: "MADE IN CHINA", host: "l", mood: "happy", body: { list: ["sneakers", "microchips", "solar panels", "electric vehicles"] } },
  { b: 377, kind: "archive", note: "A CRH bullet train", img: "c08_crh.jpg", cap: "BULLET TRAINS", sub: "a CRH380A high-speed train" },
  { b: 377, w: 12, kind: "card", note: "45,000+ km of high-speed rail", title: "HIGH-SPEED RAIL", host: "r", mood: "surprised", body: { num: "45,000+ km", caption: "more than the rest of the world combined" } },
  { b: 378, kind: "card", note: "800 million out of extreme poverty in forty years", title: "IN FORTY YEARS", host: "l", mood: "happy", body: { num: "800 million", caption: "people out of extreme poverty", note: "the largest drop in human misery ever recorded" } },
  { b: 379, kind: "card", note: "China today: supercomputers, renewable energy, rovers on the Moon and Mars", title: "TODAY", host: "r", mood: "happy", body: { list: ["supercomputers", "renewable energy", "rovers on the Moon and Mars"] } },
  { b: 379, w: 8, kind: "archive", note: "Yutu-2 leaving the Chang'e-4 lander on the far side of the Moon", img: "c08_yutu2.jpg", cap: "THE FAR SIDE OF THE MOON", sub: "the Yutu-2 rover, 2019" },
  { b: 379, w: 18, kind: "archive", note: "The Zhurong rover and Tianwen-1 lander on Mars (seen from orbit)", img: "c08_zhurong.jpg", cap: "MARS", sub: "Zhurong and its lander, seen from orbit" },
  {
    b: 380,
    w: 2,
    kind: "terrain",
    note: "3D: zoom all the way out — China today",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 110, lat: 34, dist: 2600, pitch: 78 },
      { at: 1, lon: 104, lat: 35, dist: 4500, pitch: 86 },
    ],
    layers: [{ label: [104.5, 35.2], text: "CHINA", size: 92, at: 0.3 }],
  },
];
