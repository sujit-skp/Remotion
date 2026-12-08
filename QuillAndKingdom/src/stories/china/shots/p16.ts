// Part 16 (37:30–40:00): the Treaty of Nanjing, the Century of Humiliation, Hong Xiuquan and the Taiping Rebellion,
// the powers carve up China, the end of the empire (1912), warlords, Japan's invasion.
import type { Shot } from "../../../kit/film";

const HONG = { hat: "guan" as const, coat: "#e6dcc2", legs: "#5a4a3a", label: "HONG XIUQUAN" };
const TAIPING = { hat: "headband" as const, hatColor: "#f7bd2f", coat: "#c0392b", legs: "#3a2a1a" };
const QINGOFF = { hat: "qing" as const, coat: "#2a3a6a", legs: "#1a1a2a" };
const PUYI = { hat: "qing" as const, hatColor: "#f7bd2f", coat: "#f7bd2f", legs: "#2a1a12", label: "PUYI, AGE 6" };
const WARLORD = { hat: "peaked" as const, coat: "#7a6a4a", legs: "#4a3a28" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };

export const p16: Shot[] = [
  {
    b: 328,
    kind: "scene",
    note: "Coastal forts crumbled in hours",
    set: "shangcity",
    tint: "fire",
    tape: "COASTAL FORTS CRUMBLED IN HOURS",
    props: [{ k: "smoke", x: 1300, y: 420, s: 1.8 }, { k: "fire", x: 700, y: 640, s: 2.0 }],
    front: [{ k: "boom", x: 1300, y: 560, s: 0.7, a: 0.1 }],
    figs: [
      { x: 330, y: 1060, ...QINGOFF, mood: "scared", s: 0.96, facing: -1 },
      { x: 1180, y: 1060, ...QINGOFF, coat: "#3a2a5a", mood: "scared", s: 0.94, facing: -1, leftArm: 150, rightArm: 150 },
    ],
  },
  { b: 329, kind: "archive", note: "The signing of the Treaty of Nanking, 1842", img: "c07_treaty_nanking.jpg", cap: "THE TREATY OF NANKING · 1842", sub: "the first of the “Unequal Treaties”", focus: [0.5, 0.2] },
  {
    b: 329,
    w: 20,
    kind: "card",
    note: "The treaty's terms",
    title: "THE TERMS",
    host: "r",
    mood: "grumpy",
    body: { list: ["Massive indemnities", "Treaty ports under foreign control", "Foreigners immune from Chinese law", "Hong Kong handed over"] },
  },
  { b: 329, w: 38, kind: "archive", note: "Western ships in Victoria Harbour, Hong Kong, c. 1845", img: "c07_hong_kong.jpg", cap: "HONG KONG", sub: "western ships in Victoria Harbour, c. 1845" },
  { b: 330, kind: "card", note: "The Century of Humiliation", title: "THE CENTURY OF HUMILIATION", host: "l", mood: "grumpy", body: { num: "1839–1949", caption: "still etched in China's memory" } },
  { b: 331, kind: "close", note: "Host: China tore itself apart from inside", heading: "TORN APART FROM INSIDE", mood: "grumpy" },
  { b: 332, kind: "archive", note: "Hong Xiuquan (an alleged engraving)", img: "c07_hong_xiuquan.jpg", cap: "HONG XIUQUAN", sub: "failed the civil service exam four times — an alleged portrait", focus: [0.5, 0.35] },
  {
    b: 333,
    kind: "scene",
    note: "A fever dream: he wakes convinced he is the younger brother of Jesus Christ",
    set: "shanghall",
    tint: "night",
    bare: true,
    tape: "A FEVER DREAM",
    props: [{ k: "heavenlight", x: 960, y: 1060, c: "on" }],
    figs: [{ x: 960, y: 1060, ...HONG, mood: "scared", s: 1.1, leftArm: 150, rightArm: 150 }],
    say: { x: 520, y: 150, w: 880, text: "I am the younger brother of Jesus Christ.", src: "what Hong came to believe", at: 0.3 },
  },
  { b: 333, w: 21, kind: "card", note: "His mission as he saw it", title: "HIS “MISSION”", host: "r", mood: "surprised", body: { list: ["Exterminate the “Manchu demons”", "Build a Heavenly Kingdom on Earth"] } },
  { b: 334, kind: "close", note: "Host: in a stable empire he'd have been ignored", heading: "NORMALLY: IGNORED", mood: "smug" },
  {
    b: 335,
    kind: "scene",
    note: "Millions of desperate peasants rally to his banner",
    set: "loess",
    tint: "dusk",
    tape: "MILLIONS RALLIED TO HIS BANNER",
    props: [{ k: "banner", x: 760, y: 1060, s: 1.2, c: "#f7bd2f" }, { k: "banner", x: 1300, y: 1060, s: 1.2, c: "#f7bd2f" }],
    figs: [
      { x: 420, y: 1060, ...TAIPING, mood: "angry", s: 1.0, anim: "cheer" },
      { x: 960, y: 1060, ...HONG, mood: "angry", s: 1.08, rightArm: 150 },
      { x: 1520, y: 1060, ...TAIPING, coat: "#8a2a22", mood: "angry", s: 0.98, facing: -1, anim: "cheer" },
    ],
  },
  { b: 336, kind: "archive", note: "The Taiping Rebellion (a Qing battle painting)", img: "c07_taiping.jpg", cap: "THE TAIPING REBELLION", sub: "1850–1864 — a Qing battle painting" },
  {
    b: 337,
    kind: "scene",
    note: "Provinces turned to ash; Nanjing besieged until people ate bark and leather",
    set: "changan",
    tint: "fire",
    tape: "PROVINCES TURNED TO ASH",
    props: [{ k: "fire", x: 420, y: 640, s: 2.0 }, { k: "fire", x: 1520, y: 660, s: 2.2 }, { k: "smoke", x: 960, y: 340, s: 1.8 }],
    figs: [
      { x: 760, y: 1060, ...V3, mood: "scared", s: 0.92 },
      { x: 1160, y: 1060, ...V2, mood: "scared", s: 0.96, facing: -1 },
    ],
  },
  { b: 338, kind: "card", note: "20–30 million dead: the deadliest civil war in history", title: "THE TAIPING DEATH TOLL", host: "l", mood: "grumpy", body: { num: "20–30 million", caption: "estimated dead", note: "the deadliest civil war ever — more than WWI" } },
  { b: 339, kind: "close", note: "Host: the Qing survived as a walking corpse", heading: "A WALKING CORPSE", mood: "grumpy" },
  { b: 340, kind: "archive", note: "China as a cake carved by the powers (Le Petit Journal, 1898)", img: "c07_cake.jpg", cap: "CARVED LIKE A MELON", sub: "French cartoon, Le Petit Journal, 1898", focus: [0.5, 0.45] },
  { b: 341, kind: "archive", note: "The revolutionary government at Wuchang, 1911", img: "c07_xinhai.jpg", cap: "THE 1911 REVOLUTION", sub: "the revolutionaries' government at Wuchang" },
  { b: 342, kind: "close", note: "Host: the imperial system itself died", heading: "THE EMPIRE ITSELF DIED", mood: "surprised" },
  {
    b: 343,
    kind: "scene",
    note: "1912: six-year-old Puyi signs his abdication",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "1912 · THE LAST EMPEROR ABDICATES",
    props: [{ k: "farmtable", x: 960, y: 1080, s: 0.7, c: "empty" }],
    figs: [
      { x: 880, y: 1060, ...PUYI, mood: "calm", s: 0.66, anim: "write" },
      { x: 1360, y: 1060, ...QINGOFF, mood: "scared", s: 1.04, facing: -1 },
      { x: 480, y: 1060, ...QINGOFF, coat: "#3a2a5a", mood: "scared", s: 1.0 },
    ],
  },
  { b: 344, kind: "close", note: "Host: forty years of nightmare", heading: "40 YEARS OF NIGHTMARE", mood: "grumpy" },
  {
    b: 345,
    kind: "scene",
    note: "Regional warlords carve the country into private fiefdoms",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "WARLORDS CARVE UP THE COUNTRY",
    props: [{ k: "banner", x: 500, y: 1060, s: 1.1, c: "#2552c4" }, { k: "banner", x: 1420, y: 1060, s: 1.1, c: "#2a9a6a" }],
    figs: [
      { x: 700, y: 1060, ...WARLORD, label: "WARLORDS", mood: "angry", s: 1.04, rightArm: 150 },
      { x: 1220, y: 1060, ...WARLORD, coat: "#4a5a3a", mood: "angry", s: 1.04, facing: -1, rightArm: 150 },
      { x: 960, y: 1060, ...V1, mood: "scared", s: 0.9 },
    ],
  },
  {
    b: 346,
    kind: "terrain",
    note: "3D: Imperial Japan invades China in the 1930s",
    map: "cn-asia",
    date: "1931–1945",
    cam: [
      { at: 0, lon: 118.5, lat: 35.5, dist: 3300, pitch: 80 },
      { at: 1, lon: 118, lat: 34.5, dist: 3100, pitch: 74 },
    ],
    layers: [
      { label: [132.0, 34.0], text: "JAPAN", size: 54, color: "#ffffff", at: 0.02 },
      { route: [[126.0, 44.0], [123.4, 41.8], [116.4, 39.9]], color: "#dc3b33", at: 0.08, dur: 1.4, w: 9 },
      { route: [[130.0, 32.0], [121.5, 31.2], [118.8, 32.06]], color: "#dc3b33", at: 0.2, dur: 1.4, w: 9 },
      { label: [121.0, 35.5], text: "IMPERIAL JAPAN INVADES", size: 50, color: "#ffffff", at: 0.25 },
    ],
  },
  { b: 346, w: 13, kind: "archive", note: "Japanese naval landing forces in the Battle of Shanghai, 1937", img: "c07_shanghai_1937.jpg", cap: "SHANGHAI, 1937", sub: "Japanese naval landing forces in the city" },
  { b: 346, w: 24, kind: "card", note: "Up to 20 million Chinese killed in WWII", title: "WORLD WAR II IN CHINA", host: "r", mood: "grumpy", body: { num: "up to 20 million", caption: "Chinese citizens killed" } },
];
