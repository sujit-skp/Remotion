// Part 6 (12:30–15:00): Qin Shi Huang — the title, standardisation, the provinces, the first Great Wall, the burning of
// the books, the hunt for immortality and the mercury pills.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";

const QSH = { hat: "mian" as const, coat: "#1a1a1e", legs: "#111", beard: "#1f1a16", label: "QIN SHI HUANG" };
const QIN = { hat: "bronzehelm" as const, hatColor: "#1a1a1a", coat: "#2a2a2e", legs: "#1a1a1a" };
const SCHOLAR = { hat: "guan" as const, coat: "#e6dcc2", legs: "#5a4a3a" };
const ALCHEMIST = { hat: "guan" as const, coat: "#4a3a6a", legs: "#2a2a22", beard: "#9a9a9a", label: "COURT ALCHEMIST" };
const NOBLE = { hat: "guan" as const, coat: "#7a3a5a", legs: "#2a2a22" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };

const STD = (b: number, a: number, bb: number, tape: string, z: [number, number]): Shot => ({
  b,
  kind: "scene",
  note: `Qin standardisation tiles: ${tape}`,
  set: "scroll",
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "standards", x: 960, y: 560, s: 1.0, a, b: bb }],
});
/** The alchemy chamber: same emperor, alchemist and cauldron in both shots */
const ALCH = (b: number, tape: string, pill: boolean, z: [number, number]): Shot => ({
  b,
  kind: "scene",
  note: `Alchemy chamber: ${tape}`,
  set: "shanghall",
  tint: "night",
  bare: true,
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "mercury", x: 960, y: 1000, s: 1.2 }],
  figs: [
    { x: 520, y: 1060, ...ALCHEMIST, mood: "happy", s: 1.06, rightArm: 95 },
    { x: 1420, y: 1060, ...QSH, mood: pill ? "scared" : "calm", s: 1.12, facing: -1, ...(pill ? { leftArm: 150 } : { leftArm: 60 }) },
  ],
});
const BOATS: Fig[] = [
  { x: 360, y: 1060, ...V1, mood: "calm", s: 0.96 },
  { x: 560, y: 1060, ...V3, mood: "calm", s: 0.92 },
];

export const p6: Shot[] = [
  { b: 125, kind: "card", note: "Not a mere wang (king)", title: "NOT A MERE KING", host: "r", mood: "smug", body: { num: "王", caption: "wang — “king”", note: "too small a word for him" } },
  {
    b: 126,
    kind: "scene",
    note: "The King of Qin in his hall, inventing a brand-new title",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "A BRAND-NEW TITLE",
    props: [{ k: "ding", x: 320, y: 1000, s: 1.2 }, { k: "ding", x: 1600, y: 1000, s: 1.2 }],
    figs: [
      { x: 620, y: 1060, ...QIN, mood: "angry", s: 1.0 },
      { x: 960, y: 1060, ...QSH, mood: "calm", s: 1.15 },
      { x: 1300, y: 1060, ...QIN, mood: "angry", s: 1.0, facing: -1 },
    ],
  },
  { b: 126, w: 15, kind: "card", note: "Qin Shi Huang — the First August Emperor", title: "QIN SHI HUANG", host: "l", mood: "surprised", body: { num: "始皇帝", caption: "the First August Emperor" } },
  { b: 127, kind: "close", note: "Host: the Mandate was the software, Qin installed the hardware", heading: "HE INSTALLED THE HARDWARE", mood: "smug" },
  STD(128, 0, 0, "BEFORE QIN: EVERY REGION ITS OWN", [1, 1.03]),
  {
    b: 129,
    kind: "scene",
    note: "A merchant unloads his cargo at the border: his wheels don't fit the next kingdom's ruts",
    set: "plain",
    tape: "UNLOAD AT EVERY BORDER",
    props: [
      { k: "cart", x: 520, y: 1060, s: 1.2, c: "sacks" },
      { k: "banner", x: 940, y: 1060, s: 1.1, c: "#2552c4" },
      { k: "banner", x: 1000, y: 1060, s: 1.1, c: "#dc3b33" },
      { k: "cart", x: 1480, y: 1060, s: 0.9, c: "sacks" },
    ],
    figs: [{ x: 1180, y: 1060, ...V1, label: "A MERCHANT", mood: "angry", s: 1.02, facing: -1, leftArm: 140, rightArm: 140 }],
  },
  { b: 130, kind: "close", note: "Host: smashed in a single decade", heading: "SMASHED IN ONE DECADE", mood: "surprised" },
  { b: 131, kind: "archive", note: "Qin ban liang coin", img: "c03_ban_liang.jpg", cap: "ONE CURRENCY", sub: "a Qin ban liang coin" },
  { b: 132, kind: "archive", note: "Qin iron standard weight", img: "c03_qin_weight.jpg", cap: "ONE SYSTEM OF WEIGHTS", sub: "a Qin iron weight" },
  STD(133, 0, 4, "ONE SCRIPT · ONE MONEY · ONE WEIGHT · ONE AXLE", [1.03, 1.06]),
  {
    b: 134,
    kind: "scene",
    note: "Feudal lords stripped; 120,000 noble families moved to the capital under watch",
    set: "shangcity",
    tint: "grey",
    tape: "120,000 NOBLE FAMILIES MOVED TO THE CAPITAL",
    props: [{ k: "cart", x: 1560, y: 1060, s: 1.1, c: "sacks" }],
    figs: [
      { x: 1250, y: 1060, ...NOBLE, mood: "scared", s: 1.0, facing: -1, anim: "walk", speed: 40 },
      { x: 1000, y: 1060, ...NOBLE, coat: "#3a5a7a", mood: "scared", s: 0.98, facing: -1, anim: "walk", speed: 40 },
      { x: 300, y: 1060, ...QIN, mood: "angry", s: 1.02 },
    ],
  },
  {
    b: 134,
    w: 21,
    kind: "terrain",
    note: "3D China: divided into centrally appointed provinces (commanderies)",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 111, lat: 33, dist: 3400, pitch: 80 },
      { at: 1, lon: 111.5, lat: 33.3, dist: 3200, pitch: 74 },
    ],
    layers: [
      { label: [112.0, 30.8], text: "CENTRALLY RUN PROVINCES", size: 54, color: "#f7bd2f", at: 0.1 },
      { label: [112.0, 29.3], text: "governors sent from the capital", small: true, size: 32, at: 0.3 },
      { pulse: [108.7, 34.35], color: "#dc3b33", at: 0.05 },
      { city: [108.7, 34.35], text: "XIANYANG", at: 0.05 },
    ],
  },
  {
    b: 135,
    kind: "scene",
    note: "Hundreds of thousands of conscripts link the frontier walls into one barrier",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "LINKING THE FRONTIER WALLS",
    props: [{ k: "rampart", x: 960, y: 900, s: 1.0, a: 0.35, b: 0.75 }],
    figs: [
      { x: 300, y: 1060, ...V1, mood: "scared", s: 1.0, anim: "dig" },
      { x: 620, y: 1060, ...V2, mood: "scared", s: 0.98, anim: "dig" },
      { x: 1260, y: 1060, ...V2, coat: "#6a5a3a", mood: "scared", s: 0.98, facing: -1, anim: "dig" },
      { x: 1620, y: 1060, ...QIN, mood: "angry", s: 1.02, facing: -1, rightArm: 100 },
    ],
  },
  { b: 135, w: 25, kind: "archive", note: "An early rammed-earth frontier wall (Han, Dunhuang, Gansu)", img: "c03_great_wall_early.jpg", cap: "THE FIRST GREAT WALLS", sub: "an early rammed-earth wall (Han), Gansu" },
  { b: 136, kind: "close", note: "Host: workers died and were allegedly buried beneath the ramparts", heading: "BURIED IN THE WALL?", mood: "grumpy" },
  {
    b: 137,
    kind: "scene",
    note: "Confucian scholars criticise the emperor; he does not debate",
    set: "shanghall",
    tint: "night",
    bare: true,
    tape: "THE SCHOLARS OBJECT",
    figs: [
      { x: 480, y: 1060, ...SCHOLAR, beard: "#e8e8e8", mood: "angry", s: 1.04, rightArm: 100 },
      { x: 720, y: 1060, ...SCHOLAR, coat: "#c9bfa2", mood: "angry", s: 1.0, rightArm: 110 },
      { x: 1400, y: 1060, ...QSH, mood: "angry", s: 1.14, facing: -1 },
    ],
  },
  {
    b: 138,
    kind: "scene",
    note: "Books of bamboo slips thrown into bonfires",
    set: "shangcity",
    tint: "fire",
    tape: "THE BOOKS INTO THE FIRE",
    props: [{ k: "slips", x: 960, y: 1010, s: 1.5, c: "burn" }, { k: "smoke", x: 1000, y: 600, s: 1.6 }],
    figs: [
      { x: 520, y: 1060, ...QIN, mood: "angry", s: 1.02 },
      { x: 1420, y: 1060, ...SCHOLAR, mood: "scared", s: 1.0, facing: -1, leftArm: 140, rightArm: 140 },
    ],
  },
  { b: 138, w: 10, kind: "archive", note: "Burning of books and burying of scholars (a later painting)", img: "c03_book_burning.jpg", cap: "THE BURNING OF THE BOOKS", sub: "as a later painting imagined it" },
  {
    b: 139,
    kind: "card",
    note: "Conquered, silenced, standardised",
    title: "THE MOST POWERFUL MAN ON EARTH",
    host: "r",
    mood: "smug",
    body: { list: ["Conquered every kingdom", "Silenced every critic", "Standardised a continent"] },
  },
  {
    b: 140,
    kind: "scene",
    note: "Alone at night, the emperor is terrified of death",
    set: "shanghall",
    tint: "night",
    bare: true,
    tape: "ONE ENEMY HIS ARMIES COULDN'T STAB: DEATH",
    figs: [{ x: 960, y: 1060, ...QSH, mood: "scared", s: 1.15 }],
  },
  {
    b: 141,
    kind: "scene",
    note: "Fleets of young men and women sail into the eastern sea to find the islands of eternal youth",
    set: "coast",
    bare: true,
    tint: "dusk",
    tape: "FLEETS TO FIND THE ISLANDS OF ETERNAL YOUTH",
    props: [{ k: "qinboat", x: 900, y: 690, s: 0.8, b: 40 }, { k: "qinboat", x: 1300, y: 640, s: 0.6, b: 40 }],
    figs: BOATS,
  },
  {
    b: 142,
    kind: "scene",
    note: "None returned: the empty sea",
    set: "coast",
    bare: true,
    tint: "dusk",
    tape: "NONE RETURNED",
    figs: BOATS.map((f) => ({ ...f, mood: "scared" as const })),
  },
  ALCH(143, "AN ELIXIR OF CINNABAR AND MERCURY", false, [1, 1.03]),
  ALCH(144, "MERCURY PILLS — EVERY DAY", true, [1.03, 1.06]),
  { b: 145, kind: "close", note: "Host: the poison ate his mind", heading: "THE POISON ATE HIS MIND", mood: "grumpy" },
];
