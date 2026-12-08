// Chapter 1 — Mud, bone and the genius lie (2:29–10:09): the Yellow River, Yu the Great, Xia, Shang oracle bones,
// the Zhou and the Mandate of Heaven. Part 2 = 2:30–5:00. Written one part at a time (part loop).
import type { Shot } from "../../../kit/film";
import { YEARS, YELLOW_RIVER } from "../kit";

/** An earlier lower course of the Yellow River, south of Shandong to the Yellow Sea (approximate). */
const OLD_COURSE: [number, number][] = [[114.3, 34.9], [115.6, 34.6], [116.6, 34.4], [117.2, 34.3], [118.3, 34.0], [119.2, 33.9], [120.25, 34.25]];
/** Yu's channels to the sea across the plain (illustration, not real canals). */
const CHANNELS: [number, number][][] = [
  [[113.6, 34.9], [115.2, 35.6], [116.6, 36.5], [118.2, 37.5]],
  [[114.2, 34.4], [116.0, 34.0], [118.0, 33.8], [119.8, 33.9]],
  [[114.8, 36.6], [116.2, 37.6], [117.6, 38.6]],
];

// c. 2000 BC villagers (drawn figures, kit/People.tsx): hemp tunics, cloth headbands; women in headscarves
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };
/** Yu the Great: gold headband + royal-blue tunic, the same in every scene */
const YU = { hat: "headband" as const, hatColor: "#f7bd2f", coat: "#2552c4", legs: "#3a2a1a", label: "YU" };
const FATHER = { hat: "headband" as const, hatColor: "#dc3b33", coat: "#6b4a2b", legs: "#3a2a1a", beard: "#3a2a1a", label: "YU'S FATHER" };
/** b41 dam scene: the same people before and after the dam breaks (dissolve without pops) */
const DAM_FIGS = (broken: boolean) => [
  { x: 260, y: 1060, ...FATHER, mood: broken ? ("scared" as const) : ("angry" as const), s: 1.05, ...(broken ? { leftArm: 150, rightArm: 150 } : { rightArm: 100 }) },
  { x: 1300, y: 1060, ...V1, mood: broken ? ("scared" as const) : ("calm" as const), s: 1.0, facing: -1 as const, ...(broken ? { leftArm: 150, rightArm: 150 } : { anim: "dig" as const }) },
  { x: 1560, y: 1060, ...V2, mood: broken ? ("scared" as const) : ("calm" as const), s: 0.98, facing: -1 as const, ...(broken ? { leftArm: 140, rightArm: 140 } : { anim: "dig" as const }) },
  { x: 1800, y: 1060, ...V3, mood: "scared" as const, s: 0.95, facing: -1 as const },
];

export const ch01: Shot[] = [
  { b: 26, kind: "card", note: "Chapter scroll: chapter 1, mud, bone and the genius lie", title: "CHAPTER 1", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 1, caption: "mud, bone and the genius lie" } } },
  {
    b: 28,
    kind: "scene",
    note: "Mud-brick villages clinging to the bank of the yellow-brown river",
    set: "loess",
    tape: "4,000 YEARS AGO · MUD-BRICK VILLAGES",
    figs: [
      { x: 330, y: 1060, ...V1, mood: "calm", s: 1.0, anim: "walk", speed: 30 },
      { x: 900, y: 1060, ...V3, mood: "happy", s: 0.95 },
      { x: 1420, y: 1060, ...V2, mood: "calm", s: 1.0, facing: -1, anim: "dig" },
    ],
  },
  {
    b: 28,
    w: 14,
    kind: "terrain",
    note: "3D: the North China Plain 4,000 years ago — the Yellow River drawn across it",
    map: "cn-north",
    ex: 20,
    cam: [
      { at: 0, lon: 113.2, lat: 36.4, dist: 900, pitch: 62 },
      { at: 1, lon: 113.8, lat: 35.6, dist: 700, pitch: 54, yaw: -4 },
    ],
    date: "c. 2000 BC",
    layers: [
      { river: YELLOW_RIVER, at: 0, dur: 2.5, w: 9 },
      { label: [113.0, 34.0], text: "YELLOW RIVER", size: 58, color: "#f7bd2f", at: 0.35 },
    ],
  },
  { b: 29, kind: "archive", note: "Hukou Falls: the Yellow River thick with yellow silt", img: "c02_yellow_river.jpg", cap: "THE YELLOW RIVER", sub: "Hukou Falls — water thick with yellow silt" },
  { b: 29, w: 12, kind: "archive", note: "The Loess Plateau: the fertile dust the river carries", img: "c02_loess.jpg", cap: "THE LOESS PLATEAU", sub: "fertile dust washed down from the west" },
  {
    b: 30,
    kind: "card",
    note: "The silt: a blessing and a death sentence",
    title: "THE SILT",
    host: "l",
    mood: "grumpy",
    body: { vs: [{ h: "A BLESSING", lines: ["rich soil", "food for millions"] }, { h: "A DEATH SENTENCE", lines: ["chokes the riverbed", "lifts the river above the plain"], c: "#dc3b33" }] },
  },
  {
    b: 31,
    kind: "scene",
    note: "The blessing: ripe millet on the silt, villagers harvesting",
    set: "loess",
    tape: "RICH SOIL · FOOD FOR MILLIONS",
    props: [{ k: "millet", x: 960, y: 930, s: 1.5 }],
    figs: [
      { x: 420, y: 1060, ...V2, mood: "happy", s: 1.0, anim: "cheer" },
      { x: 960, y: 1060, ...V3, mood: "happy", s: 0.95, rightArm: 120 },
      { x: 1500, y: 1060, ...V1, mood: "happy", s: 1.0, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 32,
    kind: "scene",
    note: "The death sentence, in cross-section: silt raises the riverbed until the water runs above the villages",
    set: "levee",
    tape: "THE RIVER RUNS ABOVE THE PLAIN",
    pan: 0,
    zoom: [1, 1.04],
  },
  {
    b: 33,
    kind: "scene",
    note: "Summer rains: the water spills over the bank and floods the plain",
    set: "levee",
    tint: "grey",
    tape: "THE SUMMER RAINS",
    pan: 0,
    zoom: [1.04, 1.08],
    rain: true,
    flood: [1090, 800],
  },
  {
    b: 34,
    kind: "terrain",
    note: "3D flood: the water rises over the North China Plain; the river's course jumps south",
    map: "cn-north",
    ex: 22,
    cam: [
      { at: 0, lon: 115.0, lat: 34.6, dist: 900, pitch: 64 },
      { at: 1, lon: 115.4, lat: 34.9, dist: 960, pitch: 68, yaw: 3 },
    ],
    sea: [[0, 0], [0.12, 0], [0.6, 48], [1, 52]],
    layers: [
      { river: YELLOW_RIVER, at: 0, dur: 0.01, w: 9, out: 0.55 },
      { route: OLD_COURSE, color: "#f7bd2f", at: 0.55, dur: 2.2, w: 8 },
      { label: [117.3, 33.55], text: "AN EARLIER COURSE", small: true, size: 34, at: 0.7 },
      { label: [115.6, 36.4], text: "THE PLAIN FLOODS", size: 56, color: "#ffffff", at: 0.3 },
    ],
  },
  { b: 35, kind: "close", note: "Host close-up: China's Sorrow", heading: "“CHINA'S SORROW”", mood: "grumpy" },
  {
    b: 36,
    kind: "card",
    note: "The Nile vs the Yellow River",
    title: "TWO RIVERS",
    host: "r",
    mood: "happy",
    body: { vs: [{ h: "THE NILE", lines: ["floods gently", "like clockwork"] }, { h: "THE YELLOW RIVER", lines: ["floods in chaos", "changes course"], c: "#dc3b33" }] },
  },
  { b: 38, kind: "close", note: "Host: organize — or drown", heading: "ORGANIZE — OR DROWN", mood: "surprised" },
  { b: 39, kind: "archive", note: "Yu the Great, Song-dynasty painting (National Palace Museum)", img: "c02_yu_great.jpg", cap: "YU THE GREAT", sub: "China's founding legend — painted about 3,000 years later", focus: [0.5, 0.3] },
  {
    b: 40,
    kind: "terrain",
    note: "3D: the legendary great flood over the heartland",
    map: "cn-north",
    ex: 22,
    cam: [
      { at: 0, lon: 114.6, lat: 35.2, dist: 900, pitch: 70 },
      { at: 1, lon: 114.8, lat: 35.0, dist: 820, pitch: 62 },
    ],
    sea: [[0, 52], [1, 52]],
    layers: [{ label: [115.6, 36.3], text: "THE GREAT FLOOD", size: 60, color: "#ffffff", at: 0.1 }, { label: [115.6, 35.7], text: "legend: it lasted decades", small: true, size: 32, at: 0.3 }],
  },
  {
    b: 41,
    kind: "scene",
    note: "Yu's father fights the water: an earth-and-log dam across the river",
    set: "loess",
    tape: "YU'S FATHER: BLOCK IT WITH DAMS",
    pan: 0,
    zoom: [1, 1.03],
    props: [{ k: "dam", x: 820, y: 615, s: 1.1 }],
    figs: DAM_FIGS(false),
  },
  {
    b: 41,
    w: 12,
    kind: "scene",
    note: "The river smashes through the dam and drowns the village",
    set: "loess",
    tint: "grey",
    tape: "THE RIVER SMASHES THROUGH",
    pan: 0,
    zoom: [1.03, 1.06],
    rain: true,
    flood: [1120, 930],
    props: [{ k: "dam", x: 820, y: 615, s: 1.1, c: "broken" }],
    figs: DAM_FIGS(true),
  },
  { b: 42, kind: "close", note: "Host: executed for failing", heading: "EXECUTED FOR FAILING", mood: "surprised" },
  {
    b: 43,
    kind: "card",
    note: "Yu: redirect the water instead of fighting it",
    title: "THE OPPOSITE APPROACH",
    host: "r",
    mood: "smug",
    body: { vs: [{ h: "HIS FATHER", lines: ["block the water", "build dams"], c: "#dc3b33" }, { h: "YU", lines: ["redirect the water", "dig channels"] }] },
  },
  {
    b: 45,
    kind: "scene",
    note: "Yu leads workers from rival tribes cutting a deep channel; the water starts to run in it",
    set: "loess",
    bare: true,
    tape: "13 YEARS · TENS OF THOUSANDS OF WORKERS",
    // the diggers stand down in the channel (trench drawn in front of them, water round their shins)
    front: [{ k: "trench", x: 1100, y: 1010, s: 1.0, c: "in", a: 0.25, b: 0.95 }],
    figs: [
      { x: 230, y: 1060, ...YU, mood: "calm", s: 1.08, rightArm: 100 },
      { x: 620, y: 1060, ...V1, mood: "calm", s: 1.0, anim: "dig" },
      { x: 930, y: 1060, ...V2, mood: "calm", s: 0.98, anim: "dig" },
      { x: 1240, y: 1060, ...V1, hatColor: "#3b6a8a", coat: "#7a6a4a", mood: "calm", s: 1.0, anim: "dig" },
      { x: 1550, y: 1060, ...V2, coat: "#a0805a", mood: "calm", s: 0.98, anim: "dig" },
      { x: 1830, y: 1060, ...V1, hatColor: "#4f7a3a", mood: "calm", s: 0.95, facing: -1, anim: "dig" },
    ],
  },
  {
    b: 45,
    w: 21,
    kind: "terrain",
    note: "3D: Yu's channels carry the flood to the sea; the water drains off the plain (illustration)",
    map: "cn-north",
    ex: 22,
    cam: [
      { at: 0, lon: 115.0, lat: 35.4, dist: 900, pitch: 66 },
      { at: 1, lon: 115.2, lat: 35.5, dist: 840, pitch: 60, yaw: -4 },
    ],
    sea: [[0, 52], [0.1, 52], [0.9, 0], [1, 0]],
    layers: [
      ...CHANNELS.map((c, i) => ({ route: c, color: "#f7bd2f", at: 0.08 + i * 0.08, dur: 2.4, w: 7 })),
    ],
  },
  { b: 46, kind: "card", note: "Legend: calluses thick as horn, hair worn off his shins", title: "LEGEND SAYS", host: "l", mood: "surprised", body: { list: ["Calluses as thick as horn", "The hair worn off his shins"] } },
  {
    b: 47,
    kind: "scene",
    note: "Yu walks past the open door of his own house; his newborn son cries inside",
    set: "loess",
    bare: true,
    tape: "PAST HIS OWN FRONT DOOR",
    // the house stands back from the path so Yu clearly walks PAST the door, not into it
    props: [{ k: "homedoor", x: 1180, y: 840, s: 0.85 }],
    figs: [{ x: 260, y: 1070, ...YU, mood: "scared", s: 1.08, anim: "walk", speed: 200 }],
  },
  { b: 49, kind: "card", note: "Three times he kept walking", title: "THREE TIMES", host: "r", mood: "grumpy", body: { num: "3×", caption: "he kept walking", note: "one day's delay = another drowned village" } },
  {
    b: 50,
    kind: "scene",
    note: "The waters gone: the tribes gather round Yu and cheer",
    set: "loess",
    tint: "dusk",
    tape: "THE TRIBES DIDN'T JUST THANK HIM",
    figs: [
      { x: 330, y: 1060, ...V3, mood: "happy", s: 0.92, anim: "cheer" },
      { x: 600, y: 1060, ...V1, mood: "happy", s: 0.98, anim: "cheer" },
      { x: 960, y: 1060, ...YU, mood: "happy", s: 1.12 },
      { x: 1320, y: 1060, ...V2, mood: "happy", s: 0.98, facing: -1, anim: "cheer" },
      { x: 1600, y: 1060, ...V1, hatColor: "#3b6a8a", mood: "happy", s: 0.95, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 51,
    kind: "terrain",
    note: "3D: the tribes crown Yu — the Xia, around 2070 BC (traditional date)",
    map: "cn-north",
    ex: 20,
    cam: [
      { at: 0, lon: 113.2, lat: 35.6, dist: 1000, pitch: 64 },
      { at: 1, lon: 112.9, lat: 35.1, dist: 760, pitch: 56, yaw: -5 },
    ],
    date: "c. 2070 BC",
    layers: [
      { river: YELLOW_RIVER, at: 0, dur: 0.01, w: 8 },
      { label: [112.6, 34.2], text: "XIA DYNASTY", size: 64, color: "#f7bd2f", t: 284.0 },
      { label: [112.6, 33.75], text: "the first ruling house in Chinese memory", small: true, size: 30, t: 285.2 },
    ],
  },
  {
    b: 52,
    kind: "card",
    note: "China's first hero: a civil engineer, not a dragon-slayer",
    title: "CHINA'S FIRST HERO",
    host: "l",
    mood: "smug",
    body: { vs: [{ h: "GREEK & NORSE EPICS", lines: ["a warrior", "slays a dragon"], c: "#dc3b33" }, { h: "CHINA", lines: ["a civil engineer", "drains a flood"] }] },
  },
  { b: 54, kind: "card", note: "The first rule of Chinese civilization", title: "RULE NUMBER ONE", host: "r", mood: "happy", body: { list: ["Survival needs collective order", "A ruler's real job: keep disaster away"] } },
];
