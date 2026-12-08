// Part 3 (5:00–7:30): Erlitou and the Xia question, the Shang, oracle bones, the unbroken script, Di Xin, the Zhou
// march. From here on one file per part (part loop, user 2026-12-08: "finish this film like this").
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";
import { PL } from "../kit";

const KING = { hat: "mian" as const, coat: "#8a1f1a", legs: "#2a1a12", beard: "#1f1a16", label: "SHANG KING" };
const DIVINER = { hat: "guan" as const, coat: "#3f5a4a", legs: "#2a2a22", label: "DIVINER" };
const SCRIBE = { hat: "guan" as const, coat: "#5a4a6a", legs: "#2a2a22", label: "SCRIBE" };
const DIXIN = { hat: "mian" as const, coat: "#5a1f5a", legs: "#2a1a12", beard: "#1f1a16", label: "DI XIN" };
const COURT = { hat: "guan" as const, coat: "#7a5a2a", legs: "#2a2a22" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };

/** The royal hall where the king asks the ancestors (same two people in every question shot: no pops) */
const ASK_FIGS = [
  { x: 560, y: 1060, ...DIVINER, mood: "calm" as const, s: 1.08, rightArm: 70 },
  { x: 1360, y: 1060, ...KING, mood: "scared" as const, s: 1.12, facing: -1 as const },
];
const ASK = (b: number, text: string, z: [number, number]): Shot => ({
  b,
  kind: "scene",
  note: `The king's question to the ancestors: ${text}`,
  set: "shanghall",
  tint: "night",
  tape: "QUESTIONS FOR THE ANCESTORS",
  pan: 0,
  zoom: z,
  props: [{ k: "ding", x: 300, y: 790, s: 1.2 }, { k: "ding", x: 1640, y: 790, s: 1.2 }],
  figs: ASK_FIGS,
  say: { x: 660, y: 150, w: 600, text, at: 0.05 },
});
/** The oracle-bone close-up: the same shell, diviner and king through carve → heat → crack → read */
const BONE_FIGS: Fig[] = [
  { x: 450, y: 1060, ...DIVINER, mood: "calm" as const, s: 1.08, rightArm: 75 },
  { x: 1470, y: 1060, ...KING, mood: "scared" as const, s: 1.12, facing: -1 as const },
];
const BONE = (b: number, w: number | undefined, c: string, tape: string, z: [number, number], figs: Fig[] = BONE_FIGS): Shot => ({
  b,
  ...(w !== undefined ? { w } : {}),
  kind: "scene",
  note: `Oracle bone close-up: ${c}`,
  set: "shanghall",
  tint: "night",
  bare: true,
  tape,
  pan: 0,
  focus: [960, 820],
  zoom: z,
  props: [{ k: "oracle", x: 960, y: 830, s: 1.25, c }],
  figs,
});

export const p3: Shot[] = [
  { b: 55, kind: "close", note: "Host: historians called the Xia pure myth", heading: "PURE MYTHOLOGY?", mood: "smug" },
  {
    b: 55,
    w: 10,
    kind: "terrain",
    note: "3D dive onto Henan: the Erlitou site near Luoyang",
    map: "cn-north",
    ex: 20,
    cam: [
      { at: 0, lon: 113.0, lat: 35.6, dist: 1000, pitch: 66 },
      { at: 1, lon: 112.7, lat: 34.9, dist: 620, pitch: 56, yaw: -4 },
    ],
    layers: [
      { label: [113.6, 34.0], text: "HENAN", size: 60, color: "#f7bd2f", at: 0.05 },
      { city: [112.68, 34.7], text: "ERLITOU", at: 0.25 },
      { pulse: [112.68, 34.7], at: 0.3 },
    ],
  },
  { b: 55, w: 22, kind: "archive", note: "Bronze jue wine vessel from Erlitou, Henan", img: "c02_erlitou.jpg", cap: "ERLITOU, HENAN", sub: "a bronze wine vessel (jue) from the site" },
  { b: 56, kind: "archive", note: "Shang ritual bronze: the Houmuwu ding", img: "c02_shang_bronze.jpg", cap: "THE SHANG", sub: "a Shang ritual cauldron (the Houmuwu ding)" },
  {
    b: 56,
    w: 11,
    kind: "scene",
    note: "A Shang walled city; a war chariot races past the gate",
    set: "shangcity",
    tape: "WALLED CITIES · WAR CHARIOTS",
    props: [{ k: "chariot", x: 200, y: 1010, s: 1.0, b: 260 }],
    figs: [{ x: 1700, y: 1060, ...V2, mood: "scared", s: 0.95, facing: -1 }],
  },
  { b: 56, w: 18, kind: "archive", note: "A Shang chariot burial pit", img: "c02_yinxu.jpg", cap: "A SHANG CHARIOT PIT", sub: "buried with its horses" },
  { b: 57, kind: "close", note: "Host: the Shang kings' terrifying problem", heading: "UNCERTAINTY", mood: "surprised" },
  ASK(58, "Should we raid the western tribes this month?", [1, 1.015]),
  ASK(59, "Will the millet harvest fail?", [1.015, 1.03]),
  ASK(60, "Will the queen survive childbirth?", [1.03, 1.045]),
  ASK(61, "Why does my tooth ache so badly?", [1.045, 1.06]),
  { b: 62, kind: "close", note: "Host: a hotline to the dead", heading: "A HOTLINE TO THE DEAD", mood: "smug" },
  { b: 63, kind: "archive", note: "Shang ox scapula oracle bones", img: "c02_oracle_bone.jpg", cap: "AN OX SHOULDER BLADE", sub: "a Shang oracle bone" },
  { b: 63, w: 8, kind: "archive", note: "Shang turtle plastron oracle bone (Ningxia Museum)", img: "c02_oracle_turtle.jpg", cap: "A TURTLE SHELL", sub: "a Shang oracle bone, Ningxia Museum" },
  BONE(63, 17, "carve", "CARVE THE QUESTION", [1.2, 1.25]),
  BONE(64, undefined, "heat", "A WHITE-HOT BRONZE ROD", [1.25, 1.3]),
  BONE(65, undefined, "crack", "CRACK!", [1.3, 1.35]),
  BONE(66, undefined, "cracked", "THE KING READS THE CRACKS", [1.35, 1.38], [
    { x: 450, y: 1060, ...DIVINER, mood: "calm", s: 1.08, rightArm: 75 },
    { x: 1470, y: 1060, ...KING, mood: "calm", s: 1.12, facing: -1, leftArm: 95 },
  ]),
  BONE(66, 18, "read", "THE ANSWER IS CARVED BESIDE IT", [1.38, 1.42], [
    { x: 450, y: 1060, ...SCRIBE, mood: "calm", s: 1.08, anim: "write" },
    { x: 1470, y: 1060, ...KING, mood: "calm", s: 1.12, facing: -1, leftArm: 95 },
  ]),
  { b: 67, kind: "close", note: "Host: we call them oracle bones", heading: "ORACLE BONES", mood: "happy" },
  BONE(68, undefined, "read", "A SURVIVAL SECRET IN THE CRACKS", [1.42, 1.3], []),
  {
    b: 69,
    kind: "scene",
    note: "The oldest known Chinese writing: four oracle-bone pictograms",
    set: "shanghall",
    tint: "night",
    tape: "THE OLDEST KNOWN CHINESE WRITING",
    pan: 0,
    props: [{ k: "glyphs", x: 960, y: 520, s: 0.9 }],
  },
  {
    b: 70,
    kind: "card",
    note: "Hieroglyphs and cuneiform died; Chinese script never broke",
    title: "THE SCRIPT THAT NEVER BROKE",
    host: "l",
    mood: "smug",
    body: { vs: [{ h: "HIEROGLYPHS · CUNEIFORM", lines: ["died out", "decoded like alien math"], c: "#dc3b33" }, { h: "CHINESE", lines: ["never broke", "read for 3,000+ years"] }] },
  },
  {
    b: 71,
    kind: "scene",
    note: "The same pictograms turn into the characters read today",
    set: "shanghall",
    tint: "night",
    tape: "3,000 YEARS LATER",
    pan: 0,
    props: [{ k: "glyphs", x: 960, y: 520, s: 0.9, c: "morph" }],
  },
  { b: 71, w: 11, kind: "card", note: "1.5 billion people still read its descendants", title: "STILL READ TODAY", host: "r", mood: "happy", body: { num: "1.5 billion", caption: "people read texts descended from it" } },
  {
    b: 72,
    kind: "terrain",
    note: "3D China: Beijing and Guangzhou speak different dialects but read the same page",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.5, lat: 31.5, dist: 3700, pitch: 82 },
      { at: 1, lon: 114.0, lat: 31.0, dist: 3400, pitch: 76 },
    ],
    layers: [
      { city: PL.beijing, text: "BEIJING", at: 0.05 },
      { city: PL.guangzhou, text: "GUANGZHOU", t: 423.4 },
      { label: [107.0, 34.0], text: "can't understand each other's speech", small: true, size: 34, t: 420.7 },
      { route: [PL.beijing, [115.5, 31.5], PL.guangzhou], color: "#f7bd2f", t: 424.4, dur: 1.4, w: 8 },
      { label: [119.5, 28.0], text: "THE SAME WRITTEN PAGE", size: 50, color: "#f7bd2f", t: 425.1 },
    ],
  },
  {
    b: 73,
    kind: "card",
    note: "Writing as the cultural glue",
    title: "THE CULTURAL GLUE",
    host: "r",
    mood: "happy",
    body: { list: ["Speech split into dialects", "The written page stayed the same", "It held China together when the empire shattered"] },
  },
  { b: 74, kind: "close", note: "Host: glue wasn't enough to save the Shang", heading: "NOT ENOUGH TO SAVE THE SHANG", mood: "grumpy" },
  {
    b: 75,
    kind: "scene",
    note: "Di Xin, the last Shang king: drunken feasts in the hall",
    set: "shanghall",
    tint: "dusk",
    tape: "DI XIN · THE LAST SHANG KING · 1046 BC",
    props: [{ k: "ding", x: 300, y: 790, s: 1.2 }, { k: "ding", x: 1640, y: 790, s: 1.2 }],
    figs: [
      { x: 420, y: 1060, ...COURT, mood: "happy", s: 1.0, anim: "toast" },
      { x: 700, y: 1060, ...COURT, coat: "#4a6a7a", mood: "happy", s: 0.98, anim: "toast" },
      { x: 1240, y: 1060, ...DIXIN, mood: "happy", s: 1.15, facing: -1, anim: "toast" },
      { x: 1560, y: 1060, ...V2, mood: "scared", s: 0.95, facing: -1 },
    ],
  },
  {
    b: 75,
    w: 16,
    kind: "scene",
    note: "Bleeding his subjects dry: peasants haul heavy loads of grain to the palace gate",
    set: "shangcity",
    tint: "grey",
    tape: "BLEEDING HIS SUBJECTS DRY",
    // the king's soldier takes the harvest; the peasants watch with empty hands
    props: [{ k: "cart", x: 1180, y: 1060, s: 1.25, c: "sacks" }],
    figs: [
      { x: 330, y: 1060, ...V3, mood: "scared", s: 0.94 },
      { x: 560, y: 1060, ...V1, mood: "scared", s: 1.0, leftArm: 120, rightArm: 120 },
      { x: 790, y: 1060, ...V2, mood: "scared", s: 0.98 },
      { x: 1620, y: 1060, hat: "bronzehelm", coat: "#6a3a2a", legs: "#2a2018", label: "THE KING'S MEN", mood: "angry", s: 1.05, facing: -1, rightArm: 95 },
    ],
  },
  {
    b: 76,
    kind: "terrain",
    note: "3D: the Zhou march east from the Wei valley and crush the Shang at Muye in a single day (1046 BC)",
    map: "cn-north",
    ex: 20,
    date: "1046 BC",
    cam: [
      { at: 0, lon: 111.6, lat: 34.9, dist: 950, pitch: 64 },
      { at: 1, lon: 112.4, lat: 35.1, dist: 900, pitch: 60, yaw: 3 },
    ],
    layers: [
      { label: [109.0, 33.9], text: "ZHOU", size: 64, color: "#f7bd2f", at: 0.02 },
      { label: [114.6, 36.8], text: "SHANG", size: 64, color: "#ffffff", at: 0.05 },
      { route: [[107.8, 34.4], [109.6, 34.5], [111.6, 34.8], [113.0, 35.0], [113.9, 35.3]], color: "#dc3b33", t: 450.8, dur: 2.0, w: 9 },
      { pulse: [113.9, 35.3], color: "#dc3b33", t: 452.1 },
      { label: [113.9, 34.8], text: "BATTLE OF MUYE", small: true, size: 34, t: 452.6 },
    ],
  },
];
