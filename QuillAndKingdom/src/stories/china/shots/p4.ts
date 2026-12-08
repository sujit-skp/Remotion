// Part 4 (7:30–10:00): the Zhou's PR problem, the Mandate of Heaven, the dynastic cycle, the Warring States.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";

const ZHOUKING = { hat: "mian" as const, coat: "#1f2f5a", legs: "#1a1a22", beard: "#1f1a16", label: "ZHOU KING" };
const SHANGKING = { hat: "mian" as const, coat: "#8a1f1a", legs: "#2a1a12", beard: "#1f1a16", label: "SHANG KING" };
const BADKING = { hat: "mian" as const, coat: "#5a1f5a", legs: "#2a1a12", beard: "#1f1a16", label: "A CORRUPT KING" };
const SOLDIER = { hat: "bronzehelm" as const, coat: "#6a3a2a", legs: "#2a2018" };
const COURT = { hat: "guan" as const, coat: "#7a5a2a", legs: "#2a2a22" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };
const REBEL = { hat: "headband" as const, hatColor: "#dc3b33", coat: "#6b4a2b", legs: "#3a2a1a", label: "A WORTHIER MAN" };

/** The dynastic-cycle dial on parchment (same prop and place in every shot; the pointer carries on) */
const DIAL = (b: number, tape: string, a: number, bb: number, z: [number, number], c?: string): Shot => ({
  b,
  kind: "scene",
  note: `Dynastic cycle dial: ${tape}`,
  set: "scroll",
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "cycle", x: 960, y: 560, s: 1.0, a, b: bb, ...(c ? { c } : {}) }],
});

const ARCHERS: Fig[] = [
  { x: 170, y: 1060, ...SOLDIER, mood: "angry", s: 1.0, anim: "aim" },
  { x: 400, y: 1060, ...SOLDIER, coat: "#5a3a2a", mood: "angry", s: 1.02, anim: "aim" },
  { x: 630, y: 1060, ...SOLDIER, hatColor: "#2552c4", mood: "angry", s: 0.98, anim: "aim" },
  { x: 1560, y: 1060, ...SOLDIER, coat: "#3a4a6a", hatColor: "#2552c4", mood: "scared", s: 0.98, facing: -1, leftArm: 140, rightArm: 140 },
  { x: 1790, y: 1060, ...SOLDIER, coat: "#3a4a6a", hatColor: "#2552c4", mood: "scared", s: 0.95, facing: -1 },
];

export const p4: Shot[] = [
  {
    b: 77,
    kind: "scene",
    note: "The Zhou take the Shang throne room: a public-relations nightmare",
    set: "shanghall",
    tint: "night",
    tape: "THE ZHOU TAKE THE THRONE",
    props: [{ k: "ding", x: 300, y: 790, s: 1.2 }, { k: "ding", x: 1640, y: 790, s: 1.2 }],
    figs: [
      { x: 520, y: 1060, ...SOLDIER, mood: "angry", s: 1.0 },
      { x: 960, y: 1060, ...ZHOUKING, mood: "scared", s: 1.12 },
      { x: 1400, y: 1060, ...SOLDIER, coat: "#5a3a2a", mood: "angry", s: 1.0, facing: -1 },
    ],
  },
  {
    b: 78,
    kind: "scene",
    note: "Everyone believed the Shang kings were chosen by the gods",
    set: "shangcity",
    tint: "dusk",
    tape: "CHOSEN BY THE GODS?",
    props: [{ k: "heavenlight", x: 960, y: 1060 }],
    figs: [
      { x: 470, y: 1060, ...V1, mood: "happy", s: 0.98 },
      { x: 960, y: 1060, ...SHANGKING, mood: "happy", s: 1.12 },
      { x: 1450, y: 1060, ...V3, mood: "happy", s: 0.94, facing: -1 },
    ],
  },
  { b: 79, kind: "close", note: "Host: power by the sword = violent usurpers", heading: "VIOLENT USURPERS?", mood: "surprised" },
  { b: 80, kind: "card", note: "The Mandate of Heaven (Tianming)", title: "THE MANDATE OF HEAVEN", host: "r", mood: "smug", body: { num: "天命", caption: "Tianming", note: "brilliant — and dangerous" } },
  {
    b: 81,
    kind: "card",
    note: "Divine Right vs the Mandate of Heaven",
    title: "TWO KINDS OF CROWN",
    host: "l",
    mood: "smug",
    body: { vs: [{ h: "EUROPE: DIVINE RIGHT", lines: ["God picks a bloodline", "forever"], c: "#dc3b33" }, { h: "ZHOU: THE MANDATE", lines: ["Heaven is not one family's god", "it can be taken away"] }] },
  },
  { b: 82, kind: "close", note: "Host: Heaven as a cosmic moral judge", heading: "A COSMIC MORAL JUDGE", mood: "smug" },
  {
    b: 83,
    kind: "scene",
    note: "Heaven grants the right to rule to a virtuous, just, competent leader",
    set: "shangcity",
    tape: "VIRTUE · JUSTICE · COMPETENCE",
    props: [{ k: "heavenlight", x: 960, y: 1060, c: "on" }],
    figs: [
      { x: 520, y: 1060, ...COURT, mood: "happy", s: 0.98 },
      { x: 960, y: 1060, ...ZHOUKING, label: "A GOOD RULER", mood: "happy", s: 1.12, rightArm: 120 },
      { x: 1400, y: 1060, ...V1, mood: "happy", s: 0.98, facing: -1 },
    ],
  },
  {
    b: 84,
    kind: "scene",
    note: "Keep the canals clear, the granaries full, the peace — and the Mandate stays",
    set: "loess",
    bare: true,
    tape: "CANALS CLEAR · GRANARIES FULL · PEACE",
    props: [{ k: "trench", x: 700, y: 900, s: 0.8, c: "in", a: 0, b: 0.01 }, { k: "granary", x: 1500, y: 960, s: 0.9 }],
    figs: [
      { x: 330, y: 1060, ...V1, mood: "happy", s: 0.98, anim: "cheer" },
      { x: 1000, y: 1060, ...V3, mood: "happy", s: 0.94 },
      { x: 1780, y: 1060, ...V2, mood: "happy", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 85,
    kind: "scene",
    note: "Turn corrupt, cruel or lazy — and Heaven's light leaves you",
    set: "shanghall",
    tint: "dusk",
    tape: "TURN CORRUPT — THE LICENSE IS REVOKED",
    props: [{ k: "heavenlight", x: 1240, y: 1060, c: "fade" }],
    figs: [
      { x: 600, y: 1060, ...COURT, mood: "happy", s: 0.98, anim: "toast" },
      { x: 1240, y: 1060, ...BADKING, mood: "happy", s: 1.12, facing: -1, anim: "toast" },
    ],
  },
  { b: 86, kind: "card", note: "Heaven's warning signs", title: "HEAVEN'S WARNINGS", host: "r", mood: "grumpy", body: { chain: ["earthquakes", "locust swarms", "droughts", "yellow floods"] } },
  {
    b: 87,
    kind: "scene",
    note: "Ignore the warnings and Heaven hands the sword to someone more worthy",
    set: "shangcity",
    tint: "grey",
    tape: "THE SWORD GOES TO SOMEONE MORE WORTHY",
    props: [{ k: "heavenlight", x: 640, y: 1060, c: "on" }, { k: "banner", x: 820, y: 1060, s: 1.1, c: "#dc3b33" }],
    figs: [
      { x: 360, y: 1060, ...V2, mood: "angry", s: 0.96, anim: "cheer" },
      { x: 640, y: 1060, ...REBEL, mood: "angry", s: 1.1, rightArm: 160 },
      { x: 1500, y: 1060, ...BADKING, mood: "scared", s: 1.1, facing: -1, leftArm: 140, rightArm: 140 },
    ],
  },
  { b: 88, kind: "close", note: "Host: pause and appreciate the genius", heading: "PAUSE. ADMIRE THE GENIUS.", mood: "happy" },
  {
    b: 89,
    kind: "card",
    note: "The Zhou coup, justified after the fact",
    title: "FIRST: IT JUSTIFIED THE COUP",
    host: "l",
    mood: "smug",
    body: { quote: "We didn't murder a legitimate king — we fired an employee Heaven had already terminated.", who: "the Zhou logic, in modern words" },
  },
  DIAL(90, "SECOND: A SELF-CLEANING REBOOT", 0, 0, [1, 1.02]),
  DIAL(91, "A DYNASTY ROTS FROM WITHIN", 0, 2, [1.02, 1.04]),
  DIAL(92, "NEW MANAGEMENT · RESET THE CLOCK", 2, 5, [1.04, 1.06]),
  DIAL(93, "3,000 YEARS OF THE SAME RHYTHM", 5, 23, [1.06, 1.08]),
  DIAL(94, "A TICKING TIME BOMB", 23, 23, [1.08, 1.1], "crack"),
  { b: 95, kind: "close", note: "Host: how do you prove who Heaven chose next?", heading: "WHO DID HEAVEN CHOOSE?", mood: "surprised" },
  {
    b: 96,
    kind: "scene",
    note: "The brutal answer: whoever wins the war — chariots charge",
    set: "plain",
    tint: "fire",
    tape: "WHOEVER WINS THE WAR",
    props: [
      { k: "chariot", x: 60, y: 1010, s: 0.95, b: 180 },
      { k: "chariot", x: 1860, y: 1010, s: 0.95, f: -1, b: 180 },
      { k: "smoke", x: 1500, y: 640, s: 1.6 },
    ],
  },
  {
    b: 97,
    kind: "terrain",
    note: "3D North China: Zhou royal power decays; dukes become kings; seven Warring States",
    map: "cn-asia",
    date: "5TH CENTURY BC",
    cam: [
      { at: 0, lon: 113.4, lat: 35.2, dist: 2300, pitch: 82 },
      { at: 1, lon: 113.6, lat: 35.0, dist: 2150, pitch: 76, yaw: 3 },
    ],
    layers: [
      { city: [112.45, 34.62], text: "ZHOU KING", at: 0, out: 0.3 },
      { city: [108.7, 34.35], text: "QIN", t: 583.6 },
      { city: [116.4, 39.9], text: "YAN", t: 584.2 },
      { city: [114.5, 36.6], text: "ZHAO", t: 584.8 },
      { city: [118.3, 36.85], text: "QI", t: 585.4 },
      { city: [114.35, 34.8], text: "WEI", t: 586.0 },
      { city: [113.2, 34.05], text: "HAN", t: 586.6 },
      { city: [112.2, 30.4], text: "CHU", t: 587.2 },
      { label: [113.4, 32.5], text: "SEVEN WARRING STATES", size: 58, color: "#f7bd2f", t: 590.8 },
    ],
  },
  { b: 100, kind: "card", note: "The Warring States Period", title: "THE WARRING STATES PERIOD", host: "r", mood: "grumpy", body: { num: "475–221 BC", caption: "seven states · one prize" } },
  {
    b: 101,
    kind: "scene",
    note: "An industrial slaughterhouse: crossbow volleys across a misty valley",
    set: "plain",
    tint: "grey",
    tape: "250 YEARS OF WAR",
    props: [{ k: "arrows", x: 1080, y: 720, s: 1.0 }],
    figs: ARCHERS,
  },
];
