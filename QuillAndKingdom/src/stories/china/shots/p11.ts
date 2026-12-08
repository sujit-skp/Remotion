// Part 11 (25:00–27:30): the An Lushan Rebellion, the fall of the Tang, the Song's vow, scholar rule, the Song
// inventions, and the alchemists' accident: gunpowder.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";

const ANLUSHAN = { hat: "mongol" as const, coat: "#6a3a2a", legs: "#2a2018", beard: "#3a2a1a", label: "AN LUSHAN" };
const STEPPE = { hat: "mongol" as const, coat: "#5a4a3a", legs: "#2a2018" };
const TANGOFF = { hat: "guan" as const, coat: "#c0392b", legs: "#2a2a22", label: "THE TANG COURT" };
const SONGEMP = { hat: "mian" as const, coat: "#f7bd2f", legs: "#2a1a12", beard: "#1f1a16", label: "THE SONG EMPEROR" };
const GENERAL = { hat: "bronzehelm" as const, coat: "#6a3a2a", legs: "#2a2018" };
const CANDIDATE = { hat: "guan" as const, coat: "#4a6a7a", legs: "#2a2a22" };
const ALCHEMIST = { hat: "guan" as const, coat: "#4a3a6a", legs: "#2a2a22", beard: "#9a9a9a" };
const TANG = [
  { hat: "guan" as const, coat: "#c0392b", legs: "#2a2a22" },
  { hat: "headscarf" as const, hatColor: "#2a9a6a", dress: true, coat: "#e8a0b0" },
  { hat: "guan" as const, coat: "#f7bd2f", legs: "#2a2a22" },
  { hat: "headscarf" as const, hatColor: "#2552c4", dress: true, coat: "#9ac0e0" },
];

const LAB = (b: number, tape: string, z: [number, number], boom: boolean): Shot => ({
  b,
  kind: "scene",
  note: `Daoist laboratory: ${tape}`,
  set: "shanghall",
  tint: "night",
  bare: true,
  tape,
  pan: 0,
  zoom: z,
  props: [{ k: "ding", x: 960, y: 1000, s: 1.3 }],
  ...(boom ? { front: [{ k: "boom" as const, x: 960, y: 820, s: 1.0, a: 0.35 }] } : {}),
  figs: [
    { x: 520, y: 1060, ...ALCHEMIST, label: "SONG ALCHEMISTS", mood: boom ? "scared" : "happy", s: 1.04, ...(boom ? { leftArm: 150, rightArm: 150 } : { rightArm: 80 }) },
    { x: 1400, y: 1060, ...ALCHEMIST, coat: "#3f5a4a", mood: boom ? "scared" : "calm", s: 1.02, facing: -1, ...(boom ? { leftArm: 150, rightArm: 150 } : { leftArm: 80 }) },
  ],
});
const BANQUET: Fig[] = [
  { x: 960, y: 1060, ...SONGEMP, mood: "happy", s: 1.12, anim: "toast" },
  { x: 520, y: 1060, ...GENERAL, label: "HIS GENERALS", mood: "happy", s: 1.0, anim: "toast" },
  { x: 1400, y: 1060, ...GENERAL, coat: "#3a4a6a", hatColor: "#2552c4", mood: "happy", s: 1.0, facing: -1, anim: "toast" },
];

export const p11: Shot[] = [
  {
    b: 228,
    kind: "scene",
    note: "Under her watch the Tang engine roared: Chang'an at night",
    set: "changan",
    tint: "night",
    tape: "THE TANG ENGINE ROARED",
    figs: TANG.map((f, i) => ({ x: 300 + i * 440, y: 1060, ...f, mood: "happy" as const, s: 0.98, anim: "cheer" as const })),
  },
  { b: 229, kind: "close", note: "Host: prosperity bred complacency", heading: "PROSPERITY → COMPLACENCY", mood: "grumpy" },
  {
    b: 230,
    kind: "scene",
    note: "The Tang hand standing armies to non-Chinese frontier generals",
    set: "changan",
    tape: "ARMIES FOR FRONTIER GENERALS",
    props: [{ k: "banner", x: 980, y: 1060, s: 1.1, c: "#dc3b33" }],
    figs: [
      { x: 620, y: 1060, ...TANGOFF, mood: "happy", s: 1.0, rightArm: 95 },
      { x: 1200, y: 1060, ...STEPPE, label: "A FRONTIER GENERAL", mood: "happy", s: 1.04, facing: -1 },
      { x: 1500, y: 1060, ...STEPPE, coat: "#3a4a5a", mood: "angry", s: 0.96, facing: -1 },
    ],
  },
  {
    b: 231,
    kind: "scene",
    note: "755: An Lushan, a charismatic half-Sogdian, half-Turkic general",
    set: "plain",
    tint: "dusk",
    tape: "AD 755 · AN LUSHAN",
    figs: [
      { x: 960, y: 1060, ...ANLUSHAN, mood: "angry", s: 1.15, rightArm: 150 },
      { x: 560, y: 1060, ...STEPPE, mood: "angry", s: 0.96, anim: "cheer" },
      { x: 1360, y: 1060, ...STEPPE, coat: "#3a4a5a", mood: "angry", s: 0.96, facing: -1, anim: "cheer" },
    ],
  },
  {
    b: 231,
    w: 15,
    kind: "terrain",
    note: "3D: 200,000 troops march on the capital",
    map: "cn-asia",
    date: "AD 755",
    cam: [
      { at: 0, lon: 112.5, lat: 36.5, dist: 2300, pitch: 80 },
      { at: 1, lon: 112.0, lat: 36.0, dist: 2150, pitch: 74, yaw: -3 },
    ],
    layers: [
      { city: [116.4, 39.9], text: "FANYANG", at: 0.02 },
      { route: [[116.4, 39.9], [114.5, 36.6], [113.6, 34.8], [112.45, 34.62], [110.2, 34.5], [108.9, 34.3]], color: "#dc3b33", at: 0.05, dur: 2.5, w: 9 },
      { city: [108.9, 34.3], text: "CHANG'AN", at: 0.05 },
      { label: [114.0, 37.8], text: "200,000 TROOPS", size: 46, color: "#ffffff", at: 0.2 },
    ],
  },
  { b: 232, kind: "close", note: "Host: the rebellion tore the Tang in half", heading: "THE TANG, TORN IN HALF", mood: "grumpy" },
  {
    b: 233,
    kind: "scene",
    note: "Chang'an was sacked",
    set: "changan",
    tint: "fire",
    tape: "CHANG'AN SACKED",
    props: [{ k: "fire", x: 420, y: 640, s: 2.0 }, { k: "fire", x: 1500, y: 660, s: 2.2 }, { k: "smoke", x: 1000, y: 360, s: 1.8 }],
    figs: [
      { x: 700, y: 1060, ...STEPPE, mood: "angry", s: 1.0, anim: "cheer" },
      { x: 1220, y: 1060, ...TANG[1], mood: "scared", s: 0.94, facing: -1, anim: "walk", speed: 120 },
    ],
  },
  { b: 233, w: 5, kind: "archive", note: "Emperor Minghuang's Journey to Sichuan (Freer Gallery)", img: "c05_xuanzong_flight.jpg", cap: "THE EMPEROR FLEES", sub: "“Emperor Minghuang's Journey to Sichuan”", focus: [0.5, 0.55] },
  { b: 233, w: 17, kind: "archive", note: "Yang Guifei, a later print", img: "c05_yang_guifei.jpg", cap: "YANG GUIFEI", sub: "his beloved consort — a later print", focus: [0.5, 0.35] },
  { b: 234, kind: "card", note: "Eight years of war, famine and collapse", title: "THE AN LUSHAN REBELLION", host: "r", mood: "grumpy", body: { num: "8 years", caption: "war · famine · collapse", note: "tens of millions gone from the tax rolls" } },
  {
    b: 235,
    kind: "scene",
    note: "The Tang limped on; its golden age bled out",
    set: "changan",
    tint: "grey",
    tape: "THE GOLDEN AGE BLED OUT",
    props: [{ k: "smoke", x: 600, y: 420, s: 1.4 }, { k: "smoke", x: 1400, y: 440, s: 1.2 }],
    figs: [{ x: 600, y: 1060, ...TANG[0], mood: "scared", s: 0.98 }],
  },
  { b: 236, kind: "archive", note: "Song Taizu, founder of the Song (960)", img: "c05_song_taizu.jpg", cap: "SONG TAIZU", sub: "founder of the Song dynasty, AD 960", focus: [0.5, 0.3] },
  { b: 236, w: 12, kind: "card", note: "The Song founders' vow", title: "THE SONG VOW", host: "l", mood: "grumpy", body: { quote: "Never again will a swaggering general destroy this empire.", who: "the Song founders' vow, in modern words" } },
  {
    b: 237,
    kind: "scene",
    note: "A lavish banquet: the generals get pensions and lose their commands",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "A BANQUET · A PENSION · NO MORE ARMY",
    props: [{ k: "table", x: 960, y: 1060, s: 1.1 }],
    figs: BANQUET,
  },
  {
    b: 238,
    kind: "scene",
    note: "Government handed to scholar-officials chosen by anonymous written exams",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "ANONYMOUS WRITTEN EXAMS",
    props: [{ k: "farmtable", x: 560, y: 1080, s: 0.75, c: "empty" }, { k: "farmtable", x: 1360, y: 1080, s: 0.75, c: "empty" }],
    figs: [
      { x: 430, y: 1060, ...CANDIDATE, mood: "calm", s: 1.0, anim: "write" },
      { x: 700, y: 1060, ...CANDIDATE, coat: "#6a4a7a", mood: "scared", s: 0.98, anim: "write" },
      { x: 1230, y: 1060, ...CANDIDATE, coat: "#7a6a3a", mood: "calm", s: 1.0, anim: "write" },
      { x: 1500, y: 1060, ...CANDIDATE, coat: "#3a6a5a", mood: "calm", s: 0.98, anim: "write" },
    ],
  },
  {
    b: 239,
    kind: "card",
    note: "The trade-off: militarily weaker than the Tang",
    title: "THE TRADE-OFF",
    host: "r",
    mood: "smug",
    body: { vs: [{ h: "TANG", lines: ["military: dominant"] }, { h: "SONG", lines: ["military: weaker", "brains & money: unmatched"], c: "#dc3b33" }] },
  },
  { b: 240, kind: "close", note: "Host: closer to an Industrial Revolution than anyone before 18th-century Britain", heading: "ALMOST AN INDUSTRIAL REVOLUTION", mood: "surprised" },
  { b: 241, kind: "archive", note: "Movable type: Wang Zhen's revolving type case (1313)", img: "c05_movable_type.png", cap: "MOVABLE TYPE", sub: "a revolving type case — Wang Zhen, 1313" },
  { b: 241, w: 12, kind: "card", note: "Affordable books flood the cities", title: "AFFORDABLE BOOKS", host: "l", mood: "happy", body: { list: ["medicine", "agriculture", "poetry"] } },
  { b: 242, kind: "archive", note: "Northern Song paper currency", img: "c05_jiaozi.jpg", cap: "PAPER MONEY", sub: "Northern Song paper currency" },
  { b: 243, kind: "archive", note: "A Chinese magnetic compass (luopan, later)", img: "c05_compass.jpg", cap: "THE MAGNETIC COMPASS", sub: "a Chinese compass (a later luopan)" },
  { b: 244, kind: "card", note: "Song iron output in 1078", title: "IRON IN 1078", host: "r", mood: "surprised", body: { num: "1078", caption: "more iron than all of Europe", note: "would make seven centuries later" } },
  LAB(245, "A QUIET DAOIST LABORATORY", [1, 1.025], false),
  LAB(246, "HUNTING THE ELIXIR OF LIFE — AGAIN", [1.025, 1.05], false),
  LAB(247, "SULFUR + CHARCOAL + SALTPETER", [1.05, 1.08], true),
];
