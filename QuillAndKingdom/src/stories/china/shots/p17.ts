// Part 17 (40:00–42:30): the civil war, 1949, the Great Leap Forward and its famine, the Cultural Revolution, 1976.
import type { Shot } from "../../../kit/film";


const KMT = { hat: "peaked" as const, coat: "#3a4a6a", legs: "#2a2a3a" };
const RED = { hat: "worker" as const, coat: "#5a6a4a", legs: "#3a3a2a" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };
const GUARD = { hat: "worker" as const, coat: "#5a6a4a", legs: "#3a3a2a" };


export const p17: Shot[] = [
  {
    b: 347,
    kind: "scene",
    note: "Two rival movements fight a civil war even as Japanese bombs fall",
    set: "plain",
    tint: "grey",
    tape: "TWO RIVALS · ONE CIVIL WAR",
    props: [{ k: "banner", x: 480, y: 1060, s: 1.1, c: "#2552c4" }, { k: "banner", x: 1440, y: 1060, s: 1.1, c: "#dc3b33" }, { k: "smoke", x: 960, y: 500, s: 1.4 }],
    figs: [
      { x: 650, y: 1060, ...KMT, label: "NATIONALISTS", mood: "angry", s: 1.04, rightArm: 100 },
      { x: 1270, y: 1060, ...RED, label: "COMMUNISTS", mood: "angry", s: 1.04, facing: -1, rightArm: 100 },
    ],
  },
  {
    b: 347,
    w: 18,
    kind: "card",
    note: "Nationalists vs Communists",
    title: "THE CIVIL WAR",
    host: "r",
    mood: "grumpy",
    body: { vs: [{ h: "NATIONALISTS", lines: ["Chiang Kai-shek", "cities · Western allies"] }, { h: "COMMUNISTS", lines: ["Mao Zedong", "millions of peasants"], c: "#dc3b33" }] },
  },
  { b: 347, w: 40, kind: "archive", note: "Mao Zedong, c. 1937 (left, with Evans Carlson)", img: "c07_mao_yanan.jpg", cap: "MAO ZEDONG", sub: "c. 1937 — on the left", focus: [0.3, 0.4] },
  {
    b: 347,
    w: 47,
    kind: "scene",
    note: "Mao organizes millions of impoverished peasants in the countryside",
    set: "loess",
    tint: "dusk",
    tape: "MILLIONS OF PEASANTS ORGANISED",
    props: [{ k: "banner", x: 960, y: 1060, s: 1.2, c: "#dc3b33" }],
    figs: [
      { x: 520, y: 1060, ...V1, mood: "angry", s: 1.0, anim: "cheer" },
      { x: 760, y: 1060, ...V3, mood: "angry", s: 0.94, anim: "cheer" },
      { x: 1180, y: 1060, ...V2, mood: "angry", s: 0.98, facing: -1, anim: "cheer" },
      { x: 1420, y: 1060, ...V1, hatColor: "#3b6a8a", mood: "angry", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 348,
    kind: "terrain",
    note: "3D: 1945 — the civil war erupts at full throttle",
    map: "cn-asia",
    date: "1945–1949",
    cam: [
      { at: 0, lon: 114, lat: 34, dist: 3400, pitch: 82 },
      { at: 1, lon: 114.5, lat: 33.5, dist: 3200, pitch: 76 },
    ],
    layers: [
      { route: [[108.9, 36.6], [113.6, 36.0], [116.4, 39.9]], color: "#dc3b33", at: 0.05, dur: 1.5, w: 9 },
      { route: [[113.6, 36.0], [114.3, 30.6], [118.8, 32.06]], color: "#dc3b33", at: 0.3, dur: 1.5, w: 9 },
      { label: [108.4, 33.4], text: "CIVIL WAR", size: 64, color: "#ffffff", at: 0.1 },
    ],
  },
  {
    b: 349,
    kind: "terrain",
    note: "3D: 1949 — the Nationalists collapse and retreat to Taiwan",
    map: "cn-asia",
    date: "1949",
    cam: [
      { at: 0, lon: 117, lat: 28, dist: 2600, pitch: 80 },
      { at: 1, lon: 118.5, lat: 26.5, dist: 2300, pitch: 74, yaw: 3 },
    ],
    layers: [
      { route: [[118.8, 32.06], [119.3, 26.1], [121.5, 25.0]], color: "#2552c4", at: 0.1, dur: 1.8, w: 9 },
      { label: [121.0, 23.0], text: "TAIWAN", size: 48, color: "#ffffff", at: 0.4 },
      { label: [115.0, 30.5], text: "THE NATIONALISTS RETREAT", size: 42, color: "#ffffff", at: 0.15 },
    ],
  },
  {
    b: 350,
    kind: "scene",
    note: "October 1, 1949: the Gate of Heavenly Peace, a sea of red flags",
    set: "changan",
    tape: "OCTOBER 1, 1949 · THE GATE OF HEAVENLY PEACE",
    props: [0, 1, 2, 3, 4].map((k) => ({ k: "banner" as const, x: 200 + k * 380, y: 1060, s: 1.1, c: "#dc3b33" })),
    figs: [
      { x: 400, y: 1060, ...V1, mood: "happy", s: 0.96, anim: "cheer" },
      { x: 780, y: 1060, ...V3, mood: "happy", s: 0.92, anim: "cheer" },
      { x: 1160, y: 1060, ...V2, mood: "happy", s: 0.96, facing: -1, anim: "cheer" },
      { x: 1540, y: 1060, ...RED, mood: "happy", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  { b: 350, w: 21, kind: "archive", note: "Mao proclaims the People's Republic of China, October 1, 1949", img: "c07_mao_1949.jpg", cap: "THE PEOPLE'S REPUBLIC OF CHINA", sub: "Mao proclaims it, October 1, 1949", focus: [0.6, 0.4] },
  { b: 351, kind: "card", note: "'The Chinese people have stood up.'", title: "1949", host: "l", mood: "happy", body: { quote: "The Chinese people have stood up.", who: "Mao Zedong, 1949" } },
  {
    b: 352,
    kind: "scene",
    note: "Once again the pieces hammered back into one state: the cycle turns",
    set: "scroll",
    tape: "UNIFIED — AGAIN",
    pan: 0,
    props: [{ k: "cycle", x: 960, y: 560, s: 1.0, a: 4, b: 6 }],
  },
  { b: 353, kind: "close", note: "Host: unity did not bring peace", heading: "UNITY ≠ PEACE", mood: "grumpy" },
  { b: 354, kind: "card", note: "Two self-inflicted catastrophes", title: "TWO SELF-INFLICTED CATASTROPHES", host: "r", mood: "grumpy", body: { list: ["The Great Leap Forward", "The Cultural Revolution"] } },
  { b: 355, kind: "card", note: "1958: the Great Leap Forward", title: "THE GREAT LEAP FORWARD", host: "l", mood: "grumpy", body: { num: "1958", caption: "overtake Britain's steel — overnight" } },
  { b: 356, kind: "archive", note: "Backyard furnaces, 1958", img: "c07_backyard_furnace.jpg", cap: "BACKYARD FURNACES", sub: "1958" },
  {
    b: 356,
    w: 9,
    kind: "scene",
    note: "Plows, woks and tools melted into useless lumps while crops rot in the fields",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "WOKS + PLOUGHS → USELESS SCRAP",
    props: [{ k: "furnace", x: 960, y: 1000, s: 1.0 }, { k: "millet", x: 1500, y: 920, s: 0.7 }],
    figs: [
      { x: 520, y: 1060, ...V2, mood: "scared", s: 0.98, rightArm: 100 },
      { x: 1260, y: 1060, ...V3, mood: "scared", s: 0.92, facing: -1 },
    ],
  },
  {
    b: 357,
    kind: "card",
    note: "Faked harvest numbers while grain was exported",
    title: "FAKE NUMBERS",
    host: "r",
    mood: "grumpy",
    body: { vs: [{ h: "REPORTED", lines: ["bumper harvests"] }, { h: "REAL", lines: ["empty granaries", "grain exported anyway"], c: "#dc3b33" }] },
  },
  { b: 358, kind: "card", note: "20–45 million starved: the worst man-made famine", title: "THE GREAT FAMINE", host: "l", mood: "grumpy", body: { num: "20–45 million", caption: "starved to death", note: "the worst man-made famine in history" } },
  { b: 359, kind: "close", note: "Host: Mao unleashed the Cultural Revolution", heading: "THE CULTURAL REVOLUTION", mood: "grumpy" },
  { b: 360, kind: "archive", note: "Red Guards in Tiananmen Square", img: "c07_red_guards.jpg", cap: "THE RED GUARDS", sub: "Tiananmen Square" },
  {
    b: 360,
    w: 14,
    kind: "scene",
    note: "Temples smashed, classical texts burned",
    set: "loess",
    bare: true,
    tint: "fire",
    tape: "TEMPLES SMASHED · CLASSICS BURNED",
    props: [{ k: "pagoda", x: 1460, y: 960, s: 0.9 }, { k: "slips", x: 760, y: 1040, s: 1.2, c: "burn" }, { k: "smoke", x: 780, y: 760, s: 1.2 }],
    figs: [
      { x: 480, y: 1060, ...GUARD, mood: "angry", s: 0.96, anim: "cheer" },
      { x: 1100, y: 1060, ...GUARD, coat: "#4a5a3a", mood: "angry", s: 0.94, facing: -1, anim: "cheer" },
    ],
  },
  { b: 361, kind: "card", note: "Ten agonizing years", title: "TEN YEARS", host: "r", mood: "grumpy", body: { list: ["Neighbour against neighbour", "Universities shut", "A generation's education lost"] } },
  { b: 362, kind: "card", note: "1976: unified but exhausted and poor", title: "SEPTEMBER 1976", host: "l", mood: "grumpy", body: { num: "1976", caption: "unified — but exhausted and traumatised", note: "poorer per person than much of sub-Saharan Africa" } },
];
