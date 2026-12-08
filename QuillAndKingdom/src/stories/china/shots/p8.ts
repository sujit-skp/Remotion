// Part 8 (17:30–20:00): the Han fusion — Qin's skeleton + Confucius, scholar-officials, the Han name, silk, Zhang Qian,
// the Silk Road, Rome's silk craze.
import type { Shot } from "../../../kit/film";

const GAOZU = { hat: "mian" as const, coat: "#a8322a", legs: "#2a1a12", beard: "#1f1a16", label: "LIU BANG, NOW EMPEROR" };
const ADVISOR = { hat: "guan" as const, coat: "#3f5a4a", legs: "#2a2a22", beard: "#9a9a9a", label: "AN ADVISOR" };
const CONFUCIUS = { hat: "guan" as const, coat: "#e6dcc2", legs: "#5a4a3a", beard: "#e8e8e8", label: "CONFUCIUS" };
const CANDIDATE = { hat: "guan" as const, coat: "#4a6a7a", legs: "#2a2a22" };
const GUARD = { hat: "bronzehelm" as const, coat: "#8a2a22", legs: "#2a2018" };
const TRAVELLER = { hat: "headband" as const, hatColor: "#3b6a8a", coat: "#8a6a44", legs: "#4a3a28" };
const ROMAN = { hat: "laurel" as const, coat: "#f4f0e6", legs: "#c9bfa2" };

export const p8: Shot[] = [
  {
    b: 171,
    kind: "scene",
    note: "An advisor warns Liu Bang: you cannot rule an empire from horseback",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "THE HAN LEARN FROM QIN'S FALL",
    figs: [
      { x: 560, y: 1060, ...ADVISOR, mood: "calm", s: 1.04, rightArm: 100 },
      { x: 1380, y: 1060, ...GAOZU, mood: "calm", s: 1.12, facing: -1 },
    ],
    say: { x: 560, y: 150, w: 800, text: "You can conquer an empire on horseback — but you cannot rule it from horseback.", src: "an advisor to Liu Bang", at: 0.05 },
  },
  { b: 172, kind: "close", note: "Host: a brilliant political fusion", heading: "A BRILLIANT FUSION", mood: "happy" },
  {
    b: 173,
    kind: "card",
    note: "Kept Qin's skeleton, threw out its punishments",
    title: "THE HAN FUSION",
    host: "l",
    mood: "smug",
    body: { vs: [{ h: "KEPT FROM QIN", lines: ["central provinces", "unified laws", "tax bureaucracy"] }, { h: "THROWN OUT", lines: ["the sadistic punishments"], c: "#dc3b33" }] },
  },
  {
    b: 174,
    kind: "scene",
    note: "The 'failed' philosopher resurrected: Confucius in Heaven's light",
    set: "scroll",
    tape: "THE “FAILED” PHILOSOPHER RETURNS",
    props: [{ k: "heavenlight", x: 960, y: 1000, c: "on" }],
    figs: [{ x: 960, y: 1000, ...CONFUCIUS, mood: "happy", s: 1.16, rightArm: 110 }],
  },
  { b: 175, kind: "card", note: "Confucianism becomes the official state ideology", title: "STATE IDEOLOGY", host: "r", mood: "happy", body: { num: "儒", caption: "Confucianism — now official" } },
  {
    b: 176,
    kind: "scene",
    note: "To get a government job you study history, ethics and literature",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "STUDY HISTORY · ETHICS · LITERATURE",
    props: [{ k: "farmtable", x: 560, y: 1080, s: 0.75, c: "empty" }, { k: "farmtable", x: 1360, y: 1080, s: 0.75, c: "empty" }],
    figs: [
      { x: 430, y: 1060, ...CANDIDATE, mood: "calm", s: 1.0, anim: "write" },
      { x: 700, y: 1060, ...CANDIDATE, coat: "#6a4a7a", mood: "scared", s: 0.98, anim: "write" },
      { x: 1230, y: 1060, ...CANDIDATE, coat: "#7a6a3a", mood: "calm", s: 1.0, anim: "write" },
      { x: 1610, y: 1060, ...ADVISOR, label: "THE EXAMINER", mood: "calm", s: 1.06, facing: -1 },
    ],
  },
  { b: 177, kind: "close", note: "Host: power and scholarship fused — scholar-officials", heading: "SCHOLAR-OFFICIALS", mood: "smug" },
  {
    b: 178,
    kind: "terrain",
    note: "3D East Asia: four hundred years of Han expansion",
    map: "cn-asia",
    date: "206 BC – AD 220",
    cam: [
      { at: 0, lon: 104, lat: 35, dist: 3800, pitch: 82 },
      { at: 1, lon: 103, lat: 35.5, dist: 3500, pitch: 76, yaw: -3 },
    ],
    layers: [
      { city: [108.9, 34.3], text: "CHANG'AN", at: 0.02 },
      { label: [112.0, 38.6], text: "THE HAN EMPIRE", size: 70, color: "#f7bd2f", at: 0.08 },
      { route: [[108.9, 34.3], [103.8, 36.1], [100.4, 38.9], [98.5, 39.7], [94.7, 40.1]], color: "#f7bd2f", at: 0.15, dur: 2.2, w: 8 },
      { label: [94.7, 41.0], text: "west into Central Asia", small: true, size: 32, at: 0.4 },
    ],
  },
  { b: 178, w: 10, kind: "archive", note: "Western Han soldier figurines", img: "c04_han_soldiers.jpg", cap: "HAN SOLDIERS", sub: "Western Han tomb figurines" },
  {
    b: 178,
    w: 18,
    kind: "card",
    note: "An empire rivalling Rome",
    title: "TWO SUPERPOWERS",
    host: "r",
    mood: "happy",
    body: { vs: [{ h: "ROME", lines: ["population", "wealth", "military reach"] }, { h: "HAN CHINA", lines: ["population", "wealth", "military reach"], c: "#dc3b33" }] },
  },
  { b: 179, kind: "card", note: "Over 90% of China calls itself Han", title: "2,000 YEARS LATER", host: "l", mood: "surprised", body: { num: "90%+", caption: "of China's people call themselves Han" } },
  { b: 179, w: 23, kind: "card", note: "Han people, Han language, Han characters", title: "NOT “QIN” — HAN", host: "r", mood: "happy", body: { num: "漢", caption: "Han people · Han language · Han characters" } },
  { b: 180, kind: "close", note: "Host: a secret guarded like nuclear launch codes", heading: "A SECRET LIKE LAUNCH CODES", mood: "surprised" },
  { b: 181, kind: "archive", note: "Women placing silkworms on trays (Liang Kai, 1200s)", img: "c04_silkworm.jpg", cap: "SILK", sub: "raising silkworms — painted by Liang Kai, 1200s" },
  {
    b: 182,
    w: 9,
    kind: "scene",
    note: "Light as air, shimmering like liquid jewel — no one outside China knew how it was made",
    set: "scroll",
    tape: "NO ONE OUTSIDE CHINA KNEW HOW IT WAS MADE",
    props: [{ k: "silk", x: 960, y: 640, s: 1.0 }],
  },
  {
    b: 183,
    kind: "scene",
    note: "Smuggling silkworm eggs or mulberry seeds past the western gates meant instant execution",
    set: "shangcity",
    tint: "dusk",
    tape: "SMUGGLE SILKWORM EGGS = DEATH",
    figs: [
      { x: 620, y: 1060, ...TRAVELLER, mood: "scared", s: 1.0, leftArm: 140, rightArm: 140 },
      { x: 1100, y: 1060, ...GUARD, mood: "angry", s: 1.04, facing: -1, rightArm: 95 },
      { x: 1400, y: 1060, ...GUARD, coat: "#6a2a22", mood: "angry", s: 1.0, facing: -1 },
    ],
  },
  { b: 184, kind: "archive", note: "Emperor Wu of Han, a later portrait", img: "c04_emperor_wu.png", cap: "EMPEROR WU", sub: "a later portrait", focus: [0.5, 0.3] },
  { b: 184, w: 9, kind: "archive", note: "Zhang Qian sets out (Dunhuang cave mural, painted centuries later)", img: "c04_zhang_qian.jpg", cap: "ZHANG QIAN SETS OUT · 138 BC", sub: "a Dunhuang cave mural, painted centuries later" },
  {
    b: 185,
    kind: "terrain",
    note: "3D: Zhang Qian's journey west — captured by nomads, on to Ferghana and Bactria, home again",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 96, lat: 39, dist: 3300, pitch: 78 },
      { at: 1, lon: 92, lat: 39.5, dist: 3200, pitch: 72, yaw: -3 },
    ],
    layers: [
      { city: [108.9, 34.3], text: "CHANG'AN", at: 0 },
      { route: [[108.9, 34.3], [103.8, 36.1], [98.5, 39.7], [94.7, 40.1], [88.0, 41.5], [80.0, 41.0], [74.0, 40.5], [71.5, 40.0]], color: "#f7bd2f", at: 0.03, dur: 5.5, w: 8 },
      { label: [100.0, 42.5], text: "CAPTURED · 10 YEARS", size: 40, color: "#ffffff", at: 0.25 },
      { label: [78.0, 38.0], text: "on to Uzbekistan & Afghanistan", small: true, size: 34, at: 0.55 },
    ],
  },
  {
    b: 186,
    kind: "scene",
    note: "The Silk Road is born: a camel caravan crosses the dunes below the mountain passes",
    set: "silkroad",
    tape: "THE SILK ROAD",
    props: [
      { k: "camel", x: -150, y: 1000, s: 0.95, b: 60 },
      { k: "camel", x: 250, y: 1010, s: 0.95, b: 60 },
      { k: "camel", x: 650, y: 1000, s: 0.95, b: 60 },
    ],
    figs: [{ x: 1080, y: 1060, ...TRAVELLER, label: "A CARAVAN DRIVER", mood: "calm", s: 1.0, anim: "walk", speed: 60 }],
  },
  { b: 187, w: 10, kind: "archive", note: "A camel with a rider (Tang pottery, centuries later)", img: "c04_camel.jpg", cap: "4,000 MILES WEST", sub: "a later (Tang) pottery camel" },
  {
    b: 188,
    kind: "scene",
    note: "Roman patricians go wild for silk",
    set: "rome",
    tape: "ROME GOES WILD FOR SILK",
    figs: [
      { x: 520, y: 1060, ...ROMAN, coat: "#c0392b", mood: "happy", s: 1.04, anim: "cheer" },
      { x: 800, y: 1060, ...ROMAN, coat: "#7a3a9a", dress: true, hat: "none", hair: "#3a2a1a", mood: "happy", s: 0.98 },
      { x: 1380, y: 1060, ...ROMAN, label: "A SENATOR", mood: "angry", s: 1.06, facing: -1, rightArm: 100 },
    ],
  },
  {
    b: 188,
    w: 20,
    kind: "card",
    note: "The Senate tried to ban men from wearing silk",
    title: "ROME'S SILK PROBLEM",
    host: "l",
    mood: "smug",
    body: { chain: ["gold & silver drain east", "the Senate bans silk for men"] },
  },
];
