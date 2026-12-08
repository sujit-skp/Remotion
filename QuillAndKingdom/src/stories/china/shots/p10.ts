// Part 10 (22:30–25:00): Tang Chang'an's West Market, faiths side by side, Li Bai, and Wu Zetian's rise to Emperor.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";

const WU = { hat: "none" as const, hair: "#1f1a16", dress: true, coat: "#c0392b", legs: "#2a1a12" };
const GAOZONG = { hat: "mian" as const, coat: "#c9a040", legs: "#2a1a12", beard: "#1f1a16", label: "GAOZONG" };
const OFFICIAL = { hat: "guan" as const, coat: "#2a5a8a", legs: "#2a2a22" };
const LIBAI = { hat: "guan" as const, coat: "#e6eef4", legs: "#5a6a7a", beard: "#1f1a16", label: "LI BAI" };
const LADY = { hat: "none" as const, hair: "#1f1a16", dress: true };

const MARKET: Fig[] = [
  { x: 170, y: 1060, hat: "turban", hatColor: "#f4f0e6", coat: "#2552c4", legs: "#2a2a22", beard: "#3a2a1a", label: "PERSIAN", mood: "happy", s: 0.92 },
  { x: 470, y: 1060, hat: "keffiyeh", hatColor: "#dc3b33", coat: "#e8dcc0", legs: "#8a7a5a", beard: "#1f1a16", label: "ARAB", mood: "happy", s: 0.92 },
  { x: 770, y: 1060, hat: "none", hair: "#e0b088", coat: "#e08a2a", legs: "#a85a1a", label: "INDIAN MONK", mood: "calm", s: 0.92 },
  { x: 1080, y: 1060, hat: "guan", coat: "#7ab0d8", legs: "#2a2a22", label: "KOREAN", mood: "calm", s: 0.92, facing: -1 },
  { x: 1380, y: 1060, hat: "eboshi", coat: "#5a7a4a", legs: "#2a2a22", label: "JAPANESE", mood: "happy", s: 0.9, facing: -1, anim: "write" },
  { x: 1720, y: 1060, hat: "mongol", coat: "#8a3a2a", legs: "#2a2018", label: "TURKIC GUARD", mood: "angry", s: 0.85, facing: -1, horse: "#7a5230" },
];
const COURT = (b: number, tape: string, z: [number, number], figs: Fig[], extra: Partial<Shot> = {}): Shot => ({
  b,
  kind: "scene",
  note: `Tang palace: ${tape}`,
  set: "shanghall",
  tint: "dusk",
  bare: true,
  tape,
  pan: 0,
  zoom: z,
  figs,
  ...extra,
} as Shot);

export const p10: Shot[] = [
  { b: 209, kind: "archive", note: "Plan of Tang Chang'an with the West Market", img: "c05_changan.jpg", cap: "CHANG'AN", sub: "the city plan — the West Market on the left", focus: [0.35, 0.45] },
  {
    b: 209,
    w: 11,
    kind: "scene",
    note: "The West Market: Persian, Arab, Indian, Korean, Japanese and Turkic visitors",
    set: "changan",
    tape: "THE WEST MARKET",
    figs: MARKET,
  },
  {
    b: 210,
    kind: "card",
    note: "Churches, fire temples, mosques and pagodas within walking distance",
    title: "WITHIN WALKING DISTANCE",
    host: "r",
    mood: "happy",
    body: { list: ["Christian churches", "Zoroastrian fire temples", "Mosques", "Buddhist pagodas"] },
  },
  { b: 211, kind: "close", note: "Host: poetry became a national obsession", heading: "POETRY MANIA", mood: "happy" },
  { b: 212, kind: "archive", note: "Li Bai Strolling, by Liang Kai", img: "c05_li_bai.jpg", cap: "LI BAI", sub: "“Li Bai Strolling” — Liang Kai, 1200s", focus: [0.5, 0.4] },
  {
    b: 212,
    w: 8,
    kind: "scene",
    note: "Li Bai drinks wine under the moon and writes verses",
    set: "loess",
    bare: true,
    tint: "night",
    tape: "MOONLIGHT · EXILE · BROTHERHOOD",
    sub: "still memorised 13 centuries later",
    figs: [{ x: 900, y: 1060, ...LIBAI, mood: "happy", s: 1.12, anim: "toast" }],
  },
  { b: 213, kind: "close", note: "Host: the most astonishing political survivor in Chinese history", heading: "THE GREATEST SURVIVOR", mood: "surprised" },
  { b: 214, kind: "archive", note: "Wu Zetian, a later portrait", img: "c05_wu_zetian.jpg", cap: "WU ZETIAN", sub: "a later portrait", focus: [0.5, 0.35] },
  COURT(215, "A FIFTH-TIER CONCUBINE · AGE 14", [1, 1.03], [
    { x: 480, y: 1060, ...LADY, coat: "#e8a0b0", mood: "calm", s: 0.92 },
    { x: 760, y: 1060, ...WU, label: "WU, AGE 14", mood: "calm", s: 0.84 },
    { x: 1040, y: 1060, ...LADY, coat: "#9ac0e0", mood: "calm", s: 0.92 },
    { x: 1320, y: 1060, ...LADY, coat: "#b0d8a0", mood: "calm", s: 0.92 },
  ], { w: 13 } as Partial<Shot>),
  {
    b: 216,
    kind: "scene",
    note: "When the emperor died: shave her head, a Buddhist nunnery for life",
    set: "loess",
    bare: true,
    tint: "dusk",
    tape: "A SHAVED HEAD · A NUNNERY FOR LIFE",
    props: [{ k: "pagoda", x: 1360, y: 960, s: 1.0 }],
    // a shaved head (as the narration says): no long hair here — the one exception to "women always show hair"
    figs: [{ x: 720, y: 1060, hat: "none", hair: "#f2c9a0", coat: "#8a8a8a", legs: "#6a6a6a", outfit: "hanfu", label: "WU", mood: "angry", s: 1.0 }],
  },
  { b: 217, kind: "close", note: "Host: she had other plans", heading: "SHE HAD OTHER PLANS", mood: "smug" },
  COURT(218, "SHE CAPTIVATED THE HEIR", [1, 1.03], [
    { x: 760, y: 1060, ...WU, label: "WU", mood: "happy", s: 1.0 },
    { x: 1180, y: 1060, ...GAOZONG, label: "THE HEIR, GAOZONG", mood: "happy", s: 1.1, facing: -1 },
  ]),
  {
    b: 219,
    kind: "card",
    note: "Recall from the nunnery, rivals dead, Empress",
    title: "THE PALACE GAME",
    host: "l",
    mood: "smug",
    body: { chain: ["back from the nunnery", "rivals out — and dead", "EMPRESS"] },
  },
  COURT(220, "BEHIND A SILK CURTAIN", [1, 1.03], [
    { x: 560, y: 1060, ...GAOZONG, label: "GAOZONG, NOW ILL", mood: "scared", s: 1.08 },
    { x: 1120, y: 1060, ...WU, label: "EMPRESS WU", mood: "angry", s: 1.0, rightArm: 100 },
    { x: 1640, y: 1060, ...OFFICIAL, mood: "scared", s: 0.98, facing: -1 },
  ], { front: [{ k: "curtain", x: 1120, y: 1070, s: 1.0 }] } as Partial<Shot>),
  {
    b: 221,
    kind: "card",
    note: "She installed and deposed her own sons",
    title: "HER OWN SONS",
    host: "r",
    mood: "grumpy",
    body: { chain: ["son made emperor", "deposed", "next son", "deposed"] },
  },
  { b: 222, kind: "card", note: "AD 690: four thousand years of precedent shattered", title: "AD 690", host: "l", mood: "surprised", body: { num: "690", caption: "4,000 years of precedent — shattered" } },
  { b: 223, kind: "close", note: "Host: no regent, no puppet", heading: "NO REGENT. NO PUPPET.", mood: "surprised" },
  COURT(225, "EMPEROR WU ZETIAN", [1, 1.04], [
    { x: 520, y: 1060, ...OFFICIAL, mood: "scared", s: 0.98 },
    { x: 960, y: 1060, ...WU, hat: "mian", label: "EMPEROR WU ZETIAN", mood: "happy", s: 1.12 },
    { x: 1400, y: 1060, ...OFFICIAL, coat: "#5a3a6a", mood: "scared", s: 0.98, facing: -1 },
  ], { props: [{ k: "heavenlight", x: 960, y: 1060, c: "on" }] } as Partial<Shot>),
  { b: 225, w: 13, kind: "card", note: "The only woman to rule China in her own right", title: "THE ONLY ONE", host: "r", mood: "surprised", body: { num: "1", caption: "woman to rule the empire in her own right" } },
  { b: 226, kind: "archive", note: "A stele at Qianling, the tomb she shares with Gaozong", img: "c05_qianling.jpg", cap: "QIANLING", sub: "a stele at the tomb she shares with Gaozong", focus: [0.5, 0.4] },
  {
    b: 227,
    kind: "card",
    note: "Her results, even by her critics' account",
    title: "THE RESULTS",
    host: "l",
    mood: "happy",
    body: { list: ["Widened the civil service exams", "Cut peasants' taxes", "Secured the Silk Road", "Promoted officials on talent"] },
  },
];
