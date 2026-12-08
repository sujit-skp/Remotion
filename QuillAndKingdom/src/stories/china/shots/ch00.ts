// Chapter 0 — The secret pact (cold open, 0:00–2:29). Fast first minute (VIDEO-RULES §3). 3D terrain maps = the
// "drain the sea" look (kit3d/TerrainView); archives framed with captions; host cards + close-ups between.
import type { Shot } from "../../../kit/film";
import { PL, YELLOW_RIVER } from "../kit";

// the hut at night (b1-w11 → b2): the same six farmers in both shots so the dissolve doesn't make people pop
// (user 2026-12-08: 0:09–0:11 not smooth); b2 marks the writer
const HUT_FIGS = (writer: boolean) => [
  { x: 170, y: 1060, ...F78B, coat: "#3f4655", mood: "scared" as const, s: 0.95 },
  { x: 400, y: 1060, ...F78, mood: "scared" as const, s: 1.0 },
  writer
    ? { x: 600, y: 1060, ...F78B, mood: "calm" as const, s: 1.05, anim: "write" as const }
    : { x: 600, y: 1060, ...F78B, mood: "calm" as const, s: 1.05, rightArm: 120 },
  { x: 1320, y: 1060, ...F78C, mood: "scared" as const, s: 1.05, facing: -1 as const },
  { x: 1520, y: 1060, ...F78, coat: "#5a4a3a", mood: "calm" as const, s: 1.0, facing: -1 as const, leftArm: 130 },
  { x: 1750, y: 1060, ...F78C, coat: "#3b4a6b", mood: "scared" as const, s: 0.95, facing: -1 as const },
];

// 1978 farmers: padded cotton jackets, flat caps or bare heads (drawn figures, kit/People.tsx)
const F78 = { hat: "worker" as const, coat: "#3b4a6b", legs: "#2b2f38" };
const F78B = { hat: "none" as const, hair: "#1f1a16", coat: "#4f5560", legs: "#2b2f38" };
const F78C = { hat: "worker" as const, coat: "#4a5a45", legs: "#33302a" };
const HUT_PROPS = [
  { k: "farmtable" as const, x: 960, y: 1030, s: 1.45 },
  { k: "lamp" as const, x: 960, y: 812, s: 1.3 },
];

export const ch00: Shot[] = [
  {
    b: 0,
    kind: "terrain",
    note: "3D East Asia from above, slow push in towards Anhui; date chip NOVEMBER 1978",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 106, lat: 35, dist: 5200 },
      // ends at b1's first view so the two maps dissolve without a jump (user 2026-12-08: glitch at 0:03–0:05)
      { at: 1, lon: 114.9, lat: 33.6, dist: 950, pitch: 72 },
    ],
    date: "NOVEMBER 1978",
    layers: [{ label: [104.5, 35.2], text: "CHINA", size: 92, at: 0.08 }],
  },
  {
    b: 1,
    kind: "terrain",
    note: "3D North China Plain tilting down onto Xiaogang village (Fengyang, Anhui); pin card: 18 farmers, one lamp",
    map: "cn-north",
    ex: 20,
    date: "NOVEMBER 1978",
    cam: [
      { at: 0, lon: 114.9, lat: 33.6, dist: 950, pitch: 72 },
      { at: 1, lon: 116.8, lat: 32.4, dist: 560, pitch: 60 },
    ],
    layers: [
      { city: PL.xiaogang, text: "XIAOGANG VILLAGE", at: 0.25 },
      { pulse: PL.xiaogang, at: 0.3 },
      { label: [116.2, 31.6], text: "ANHUI PROVINCE", small: true, at: 0.1, out: 0.7 },
    ],
  },
  {
    b: 1,
    w: 11,
    kind: "scene",
    note: "Inside a mud hut at night: eighteen starving farmers around one kerosene lamp",
    set: "mudhut",
    tint: "night",
    tape: "XIAOGANG VILLAGE · NOVEMBER 1978",
    pan: 0,
    props: HUT_PROPS,
    figs: HUT_FIGS(false),
  },
  {
    b: 2,
    kind: "scene",
    note: "Closer: the scrap of paper on the table under the lamp; one farmer writes",
    set: "mudhut",
    tint: "night",
    tape: "ONE SCRAP OF PAPER",
    pan: 0,
    zoom: [1.06, 1.12],
    props: HUT_PROPS,
    figs: HUT_FIGS(true),
  },
  { b: 3, kind: "close", note: "Host close-up: HIGH TREASON", heading: "HIGH TREASON", mood: "surprised" },
  { b: 4, kind: "archive", note: "A people's commune canteen (archive photo, public domain)", img: "c01_commune.jpg", cap: "A PEOPLE'S COMMUNE", sub: "every grain belonged to the commune" },
  {
    b: 5,
    kind: "card",
    note: "The law of the commune: every grain belongs to the state; private farming is a crime",
    title: "THE LAW IN 1978",
    host: "l",
    mood: "grumpy",
    body: { list: ["Every grain belongs to the commune", "Private farming is a crime", "Caught = execution or prison camp"] },
  },
  {
    b: 7,
    kind: "card",
    note: "The grim final clause (as the script words it)",
    title: "THE FINAL CLAUSE",
    host: "r",
    mood: "grumpy",
    body: { quote: "If any of us are arrested or killed, the rest promise to raise our children until they turn eighteen.", who: "the Xiaogang pact, 1978" },
  },
  {
    b: 8,
    kind: "scene",
    note: "One by one they press their thumbs into red ink on the paper (18 red marks appear)",
    set: "mudhut",
    tint: "night",
    tape: "18 RED THUMBPRINTS",
    focus: [960, 860],
    pan: 0,
    props: [{ k: "farmtable", x: 960, y: 1030, s: 1.45, c: "prints" }, HUT_PROPS[1]],
    figs: [
      { x: 610, y: 1060, ...F78C, mood: "calm", s: 1.1, rightArm: 40 },
      { x: 1320, y: 1060, ...F78B, mood: "scared", s: 1.08, facing: -1, leftArm: 40 },
    ],
  },
  {
    b: 9,
    kind: "scene",
    note: "A farmer hides the paper up in the hollow bamboo pole in the roof",
    set: "mudhut",
    tint: "night",
    tape: "HIDDEN IN A BAMBOO POLE IN THE ROOF",
    // same farmers + place as b8 (user 2026-12-08: 0:40–0:42 not smooth); pull back up to the roof and show the pole
    focus: [960, 860],
    pan: 0,
    zoom: [1.06, 1],
    props: [{ k: "farmtable", x: 960, y: 1030, s: 1.45, c: "empty" }, HUT_PROPS[1]],
    front: [{ k: "rollin", x: 360, y: 173 }],
    figs: [
      { x: 610, y: 1060, ...F78C, mood: "scared", s: 1.1, rightArm: 140, leftArm: 140 },
      { x: 1320, y: 1060, ...F78B, mood: "scared", s: 1.08, facing: -1, leftArm: 40 },
    ],
  },
  {
    b: 10,
    kind: "terrain",
    note: "3D pull back from Xiaogang to all of China — the spark of the boom",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 117, lat: 33, dist: 1400, pitch: 60 },
      { at: 1, lon: 106, lat: 33, dist: 4500, pitch: 85 },
    ],
    layers: [
      { city: PL.xiaogang, text: "XIAOGANG", at: 0 },
      { pulse: PL.xiaogang, color: "#dc3b33", at: 0.05 },
      { label: [104.5, 35.2], text: "CHINA", size: 92, at: 0.55 },
    ],
  },
  { b: 11, kind: "card", note: "800 million out of extreme poverty within forty years", title: "WITHIN 40 YEARS", host: "r", mood: "happy", body: { num: "800 million", caption: "people out of extreme poverty", note: "and a bankrupt nation became a superpower" } },
  { b: 12, kind: "close", note: "Host: the strangest part — not the first time", heading: "NOT THE FIRST TIME", mood: "smug" },
  { b: 14, kind: "archive", note: "Roman Forum ruins", img: "c01_rome_forum.jpg", cap: "ROME", sub: "fell once — and never reunited" },
  { b: 16, kind: "archive", note: "Pyramids of Giza", img: "c01_giza.jpg", cap: "ANCIENT EGYPT", sub: "3,000 years — then the desert sands" },
  { b: 17, kind: "archive", note: "Ishtar Gate of Babylon (Pergamon Museum)", img: "c01_ishtar.jpg", cap: "BABYLON", sub: "Ishtar Gate — now in a Berlin museum" },
  { b: 18, kind: "archive", note: "Tikal temple — museums, tourist sites", img: "c01_tikal.jpg", cap: "THE MAYA", sub: "museums · tourist sites" },
  { b: 19, kind: "close", note: "Host: CHINA IS DIFFERENT", heading: "CHINA IS DIFFERENT", mood: "happy" },
  {
    b: 21,
    kind: "scene",
    note: "Burned to the ground by foreign horsemen: riders on the horizon, a village in flames",
    set: "plain",
    tint: "fire",
    tape: "BURNED BY FOREIGN HORSEMEN",
    props: [
      { k: "riders", x: 120, y: 820, s: 2.6 },
      { k: "fire", x: 1300, y: 900, s: 2.4 },
      { k: "fire", x: 1650, y: 960, s: 2.0 },
      { k: "smoke", x: 1450, y: 700, s: 1.8 },
    ],
  },
  {
    b: 21,
    w: 14,
    kind: "card",
    note: "Every way China has 'died'",
    title: "BURNED · STARVED · HUMILIATED · TORN APART",
    host: "l",
    mood: "grumpy",
    body: { chain: ["foreign horsemen", "biblical famines", "gunboats", "civil wars"] },
  },
  { b: 22, kind: "card", note: "Should be fifteen nations", title: "BY EVERY LAW OF HISTORY", host: "r", mood: "surprised", body: { num: "15", caption: "different nations", note: "speaking fifteen different languages" } },
  {
    b: 23,
    kind: "terrain",
    note: "3D East Asia, slow orbit: China stitched back together every time",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 105, lat: 31, dist: 3600, pitch: 60, yaw: -4 },
      { at: 1, lon: 106, lat: 32, dist: 3400, pitch: 58, yaw: 6 },
    ],
    layers: [{ label: [104.5, 35.2], text: "CHINA", size: 92, at: 0.1 }],
  },
  { b: 24, kind: "close", note: "Host: what hidden operating system?", heading: "WHAT OPERATING SYSTEM?", mood: "surprised", side: "4,000 years of apocalypse" },
  {
    b: 25,
    kind: "terrain",
    note: "3D dive onto the Yellow River: the killer river, drawn from the plateau to the sea",
    map: "cn-asia",
    ex: 18,
    cam: [
      { at: 0, lon: 111.5, lat: 37.5, dist: 2700, pitch: 82 },
      { at: 1, lon: 112, lat: 35.2, dist: 1900, pitch: 55, yaw: -5 },
    ],
    layers: [
      { river: YELLOW_RIVER, t: 140, dur: 3.5, w: 9 },
      { label: [114.5, 33.9], text: "YELLOW RIVER", size: 64, color: "#f7bd2f", t: 142 },
    ],
  },
];
