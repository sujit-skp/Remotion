// Part 15 (35:00–37:30): the Qing at its peak, Qianlong's reply to George III, industrial Britain, chapter 6: tea,
// silver, opium, Lin Zexu (1839), the First Opium War and the Nemesis.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";
import { WO, YEARS, zLat } from "../kit";

const QIANLONG = { hat: "qing" as const, hatColor: "#f7bd2f", coat: "#f7bd2f", legs: "#2a1a12", label: "THE QIANLONG EMPEROR" };
const ENVOY = { hat: "periwig" as const, coat: "#2a2a4a", legs: "#1a1a2a", label: "A BRITISH ENVOY" };
const QINGOFF = { hat: "qing" as const, coat: "#2a3a6a", legs: "#1a1a2a" };
const LIN = { hat: "qing" as const, hatColor: "#dc3b33", coat: "#2a3a6a", legs: "#1a1a2a", beard: "#3a3a3a", label: "LIN ZEXU" };

const COURT = (b: number, text: string, z: [number, number], w?: number): Shot => ({
  b,
  ...(w !== undefined ? { w } : {}),
  kind: "scene",
  note: `Qianlong's reply to George III: ${text}`,
  set: "shanghall",
  tint: "dusk",
  bare: true,
  tape: "QIANLONG TO KING GEORGE III · 1793",
  pan: 0,
  zoom: z,
  props: [{ k: "ding", x: 300, y: 1000, s: 1.1 }, { k: "ding", x: 1620, y: 1000, s: 1.1 }],
  figs: [
    { x: 1260, y: 1060, ...QIANLONG, mood: "happy", s: 1.12, facing: -1, leftArm: 100 },
    { x: 620, y: 1060, ...ENVOY, mood: "scared", s: 1.0 },
  ] as Fig[],
  say: { x: 520, y: 150, w: 760, text, src: "the Qianlong Emperor", at: 0.05 },
});

export const p15: Shot[] = [
  { b: 308, kind: "archive", note: "The Kangxi Emperor (court portrait)", img: "c06_kangxi.png", cap: "THE KANGXI EMPEROR", sub: "court portrait", focus: [0.5, 0.35] },
  { b: 308, w: 7, kind: "archive", note: "The Qianlong Emperor (court portrait)", img: "c06_qianlong.png", cap: "THE QIANLONG EMPEROR", sub: "court portrait", focus: [0.5, 0.35] },
  {
    b: 308,
    w: 13,
    kind: "terrain",
    note: "3D: the Qing double China — Taiwan, Tibet, Mongolia, Xinjiang",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 104, lat: 37, dist: 3900, pitch: 84 },
      { at: 1, lon: 103, lat: 37, dist: 3700, pitch: 78 },
    ],
    layers: [
      { label: [121.0, 23.7], text: "TAIWAN", size: 40, color: "#f7bd2f", at: 0.15 },
      { label: [88.0, 31.5], text: "TIBET", size: 50, color: "#f7bd2f", at: 0.3 },
      { label: [103.0, 46.5], text: "MONGOLIA", size: 50, color: "#f7bd2f", at: 0.45 },
      { label: [85.0, 41.5], text: "XINJIANG", size: 50, color: "#f7bd2f", at: 0.55 },
    ],
  },
  { b: 308, w: 19, kind: "card", note: "Nearly a third of the planet's GDP", title: "A MULTI-ETHNIC COLOSSUS", host: "r", mood: "happy", body: { num: "≈ 1/3", caption: "of the whole planet's GDP" } },
  { b: 309, kind: "archive", note: "Lord Macartney, Britain's envoy of 1793 (portrait by Thomas Hickey)", img: "c06_macartney.jpg", cap: "LORD MACARTNEY", sub: "Britain's envoy to China, 1793", focus: [0.5, 0.35] },
  COURT(309, "We possess all things.", [1, 1.03], 13),
  COURT(310, "We have no need for your country's manufactures.", [1.03, 1.05]),
  { b: 311, kind: "close", note: "Host: the most expensive miscalculation China ever made", heading: "THE COSTLIEST MISTAKE", mood: "grumpy" },
  {
    b: 312,
    kind: "scene",
    note: "A tiny rainy island unlocks coal, steam and steel",
    set: "factory",
    tint: "grey",
    rain: true,
    tape: "A RAINY ISLAND: COAL · STEAM · STEEL",
    props: [{ k: "cart", x: 1000, y: 1020, s: 0.8, c: "sacks" }],
    figs: [
      { x: 480, y: 1010, hat: "worker", coat: "#4a4a5a", legs: "#2a2a30", mood: "calm", s: 0.86, anim: "dig" },
      { x: 760, y: 1010, hat: "worker", coat: "#6a4a3a", legs: "#2a2a30", mood: "calm", s: 0.84 },
      { x: 1440, y: 1010, hat: "tophat", coat: "#2a2a30", legs: "#1a1a20", mood: "happy", s: 0.88, facing: -1 },
    ] as Fig[],
  },
  { b: 313, kind: "card", note: "Chapter scroll: chapter 6, smoke, blood and the broken throne", title: "CHAPTER 6", host: "r", mood: "grumpy", body: { scroll: { items: YEARS, cur: 6, caption: "smoke, blood and the broken throne" } } },
  { b: 314, kind: "archive", note: "The foreign factories at Canton", img: "c07_canton.jpg", cap: "CANTON", sub: "tea, silk and porcelain flowed out every year" },
  { b: 315, kind: "archive", note: "Chinese export porcelain plate (18th century)", img: "c07_tea.jpg", cap: "CHINESE EXPORT PORCELAIN", sub: "China wanted only silver in return" },
  { b: 316, kind: "close", note: "Host: Britain's treasury bleeding dry", heading: "BRITAIN BLEEDS SILVER", mood: "surprised" },
  { b: 317, kind: "card", note: "The one product China couldn't refuse: opium", title: "THE EAST INDIA COMPANY'S ANSWER", host: "l", mood: "grumpy", body: { num: "OPIUM", caption: "the one product they couldn't say no to" } },
  { b: 318, kind: "archive", note: "The opium clipper Lanrick", img: "c07_opium_ship.jpg", cap: "AN OPIUM CLIPPER", sub: "the Lanrick — fast, and built to smuggle" },
  {
    b: 318,
    w: 14,
    kind: "map",
    map: "wo",
    note: "Map: opium grown in British India, smuggled into southern China",
    c0: [100, 22],
    z0: zLat(WO, 36),
    c1: [102, 22],
    z1: zLat(WO, 32),
    layers: [
      { city: [88.36, 22.57], label: "BRITISH INDIA", at: 0.02 },
      { arrow: [[88.36, 22.57], [90.0, 15.0], [100.0, 5.0], [106.0, 10.0], [113.26, 22.5]], color: "#dc3b33", at: 0.05, dur: 0.6, w: 8 },
      { city: [113.26, 23.13], label: "CANTON", at: 0.4 },
    ],
  },
  { b: 319, kind: "archive", note: "Opium smokers, photographed by Lai Afong, c. 1880", img: "c07_opium_smokers.jpg", cap: "MILLIONS HOOKED", sub: "opium smokers — photo by Lai Afong, c. 1880" },
  { b: 320, kind: "card", note: "Families bankrupted; silver drains out of China", title: "THE SILVER REVERSES", host: "r", mood: "grumpy", body: { chain: ["families bankrupted", "silver drains OUT of China"] } },
  { b: 321, kind: "archive", note: "Lin Zexu, the incorruptible commissioner", img: "c07_lin_zexu.jpg", cap: "LIN ZEXU", sub: "the incorruptible commissioner, 1839", focus: [0.5, 0.35] },
  { b: 322, kind: "card", note: "Over 20,000 chests of British opium confiscated", title: "CANTON, 1839", host: "l", mood: "happy", body: { num: "20,000+", caption: "chests of opium seized", note: "nearly 3 million pounds" } },
  { b: 322, w: 21, kind: "archive", note: "The destruction of the opium at Humen, 1839", img: "c07_humen.jpg", cap: "THE OPIUM DESTROYED", sub: "lime and saltwater in trenches — Humen, 1839" },
  {
    b: 323,
    kind: "scene",
    note: "Lin writes an open letter to Queen Victoria",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "AN OPEN LETTER TO QUEEN VICTORIA",
    props: [{ k: "farmtable", x: 960, y: 1080, s: 0.8, c: "empty" }],
    figs: [
      { x: 820, y: 1060, ...LIN, mood: "angry", s: 1.1, anim: "write" },
      { x: 1400, y: 1060, ...QINGOFF, mood: "calm", s: 1.0, facing: -1 },
    ],
  },
  { b: 324, kind: "close", note: "Host: Britain answered with warships", heading: "BRITAIN ANSWERED WITH WARSHIPS", mood: "grumpy" },
  { b: 325, kind: "card", note: "The First Opium War: a technological ambush", title: "THE FIRST OPIUM WAR", host: "r", mood: "grumpy", body: { num: "1839–42", caption: "not a war — a technological ambush" } },
  { b: 327, kind: "archive", note: "Destroying Chinese war junks (E. Duncan, 1843) — the Nemesis in action", img: "c07_nemesis.jpg", cap: "THE NEMESIS", sub: "“Destroying Chinese war junks” — E. Duncan, 1843" },
  {
    b: 327,
    w: 17,
    kind: "scene",
    note: "Iron steam gunboats that need no wind fire shells from beyond Chinese cannon range",
    set: "coast",
    bare: true,
    tint: "grey",
    tape: "NO WIND NEEDED · OUT OF CANNON RANGE",
    props: [{ k: "gunboat", x: 400, y: 720, s: 0.75, b: 30 }, { k: "qinboat", x: 1500, y: 700, s: 0.6 }],
    front: [{ k: "boom", x: 1500, y: 600, s: 0.5, a: 0.3 }],
  },
];
