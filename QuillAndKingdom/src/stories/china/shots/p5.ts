// Part 5 (10:00–12:30): chapter 2 "Blood, iron and mercury" — total war, Confucius, Legalism and the Qin machine,
// the conquest of 221 BC.
import type { Shot } from "../../../kit/film";
import type { Fig } from "../../../kit/sets";
import { YEARS } from "../kit";

const CONFUCIUS = { hat: "guan" as const, coat: "#e6dcc2", legs: "#5a4a3a", beard: "#e8e8e8", label: "CONFUCIUS" };
const STUDENT = { hat: "guan" as const, coat: "#4a6a7a", legs: "#2a2a22" };
const WARLORD = { hat: "mian" as const, coat: "#7a3a1a", legs: "#2a1a12", beard: "#1f1a16", label: "A WARLORD KING" };
const QIN = { hat: "bronzehelm" as const, hatColor: "#1a1a1a", coat: "#2a2a2e", legs: "#1a1a1a" };
const V1 = { hat: "headband" as const, hatColor: "#8a3a2a", coat: "#a07850", legs: "#5a4630" };
const V2 = { hat: "none" as const, hair: "#1f1a16", coat: "#8a6a44", legs: "#4a3a28" };
const V3 = { hat: "headscarf" as const, hatColor: "#c9643a", dress: true, coat: "#b59a6a" };

const MARCH: Fig[] = [0, 1, 2, 3, 4, 5].map((k) => ({ x: 180 + k * 300, y: 1060, ...QIN, mood: "angry" as const, s: 0.98, anim: "walk" as const, speed: 40 }));

export const p5: Shot[] = [
  { b: 102, kind: "card", note: "Chapter scroll: chapter 2, blood, iron and mercury", title: "CHAPTER 2", host: "r", mood: "grumpy", body: { scroll: { items: YEARS, cur: 2, caption: "blood, iron and mercury" } } },
  { b: 103, kind: "close", note: "Host: total war, centuries before Europe", heading: "TOTAL WAR", mood: "grumpy" },
  { b: 104, kind: "archive", note: "Warring States bronze sword and dagger-axe (ge)", img: "c03_warring_bronze.jpg", cap: "WARRING STATES WEAPONS", sub: "a bronze sword and a dagger-axe (ge)" },
  { b: 104, w: 4, kind: "archive", note: "Bronze crossbow trigger mechanism (a later Han example)", img: "c03_crossbow.jpg", cap: "A CROSSBOW TRIGGER", sub: "bronze — a later Han-dynasty example" },
  {
    b: 104,
    w: 7,
    kind: "scene",
    note: "A peasant with two weeks of training shoots down a nobleman on a chariot far away",
    set: "plain",
    tape: "2 WEEKS OF TRAINING · 200 YARDS",
    props: [{ k: "chariot", x: 1700, y: 760, s: 0.5, f: -1 }, { k: "arrows", x: 1000, y: 760, s: 0.8 }],
    figs: [{ x: 260, y: 1060, ...V1, hat: "bronzehelm", mood: "angry", s: 1.08, anim: "aim" }],
  },
  { b: 105, kind: "card", note: "Armies grew to half a million men", title: "ARMIES SWELLED", host: "r", mood: "surprised", body: { num: "500,000", caption: "men in a single army", note: "up from tens of thousands" } },
  { b: 106, kind: "close", note: "Host: captured battalions buried alive", heading: "BURIED ALIVE — TO SAVE FOOD", mood: "grumpy" },
  {
    b: 107,
    kind: "terrain",
    note: "3D: the tiny state of Lu (Qufu, Shandong)",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 116.6, lat: 36.0, dist: 1400, pitch: 72 },
      { at: 1, lon: 116.9, lat: 35.7, dist: 1150, pitch: 64, yaw: -3 },
    ],
    layers: [
      { city: [116.99, 35.58], text: "LU", at: 0.2 },
      { pulse: [116.99, 35.58], at: 0.25 },
      { label: [117.0, 35.1], text: "a tiny state", small: true, size: 32, at: 0.45 },
    ],
  },
  { b: 108, kind: "archive", note: "Confucius, traditional portrait (Kong family mansion, Qufu)", img: "c03_confucius.jpg", cap: "CONFUCIUS", sub: "a traditional portrait, Qufu", focus: [0.5, 0.3] },
  {
    b: 109,
    w: 4,
    kind: "scene",
    note: "Fourteen years on the road from court to court",
    set: "loess",
    bare: true,
    tint: "dusk",
    tape: "14 YEARS ON THE ROAD",
    figs: [
      { x: 520, y: 1060, ...CONFUCIUS, mood: "calm", s: 1.08, anim: "walk", speed: 45 },
      { x: 300, y: 1060, ...STUDENT, mood: "calm", s: 0.98, anim: "walk", speed: 45 },
      { x: 110, y: 1060, ...STUDENT, coat: "#6a5a3a", mood: "calm", s: 0.96, anim: "walk", speed: 45 },
    ],
  },
  { b: 110, kind: "close", note: "Host: society breaks when relationships break", heading: "RELATIONSHIPS", mood: "happy" },
  {
    b: 111,
    kind: "card",
    note: "Confucius's cure",
    title: "CONFUCIUS'S CURE",
    host: "l",
    mood: "happy",
    body: { list: ["A ruler cares for his people like a father", "A subject shows loyalty and respect", "Power is earned by character and education"] },
  },
  {
    b: 112,
    kind: "scene",
    note: "The warlords listened politely, served him tea, and ignored every word",
    set: "shanghall",
    tint: "dusk",
    bare: true,
    tape: "TEA — AND NOT ONE WORD HEEDED",
    props: [{ k: "table", x: 960, y: 1050, s: 1.0 }],
    figs: [
      { x: 520, y: 1060, ...CONFUCIUS, mood: "calm", s: 1.08, rightArm: 100 },
      { x: 1400, y: 1060, ...WARLORD, mood: "happy", s: 1.12, facing: -1, anim: "toast" },
    ],
  },
  {
    b: 113,
    kind: "scene",
    note: "Morality doesn't stop a cavalry charge",
    set: "plain",
    tint: "dusk",
    tape: "MORALITY VS A CAVALRY CHARGE",
    props: [{ k: "riders", x: 200, y: 760, s: 2.6 }],
    figs: [{ x: 1560, y: 1060, ...CONFUCIUS, mood: "scared", s: 1.08, facing: -1, leftArm: 140, rightArm: 140 }],
  },
  { b: 114, kind: "close", note: "Host: Confucius died believing he had failed", heading: "HE DIED A “FAILURE”", mood: "grumpy" },
  {
    b: 115,
    kind: "terrain",
    note: "3D: the rugged western frontier state of Qin",
    map: "cn-north",
    ex: 20,
    cam: [
      { at: 0, lon: 110.2, lat: 34.6, dist: 850, pitch: 80 },
      { at: 1, lon: 109.8, lat: 34.5, dist: 760, pitch: 74, yaw: 3 },
    ],
    layers: [
      { city: [108.7, 34.35], text: "QIN", at: 0.15 },
      { pulse: [108.7, 34.35], color: "#dc3b33", at: 0.2 },
      { label: [109.6, 35.6], text: "the western frontier", small: true, size: 32, at: 0.4 },
    ],
  },
  { b: 116, kind: "close", note: "Host: a chilling ideology — Legalism", heading: "LEGALISM", mood: "grumpy" },
  { b: 117, kind: "card", note: "Legalism's premise about people", title: "PEOPLE ARE NATURALLY…", host: "r", mood: "grumpy", body: { list: ["selfish", "greedy", "cowardly"] } },
  {
    b: 118,
    kind: "card",
    note: "Forget virtue: punishments and rewards",
    title: "FORGET VIRTUE",
    host: "l",
    mood: "grumpy",
    body: { vs: [{ h: "TERRIFYING PUNISHMENTS", lines: ["obey — or else"], c: "#dc3b33" }, { h: "IRRESISTIBLE REWARDS", lines: ["serve — and rise"] }] },
  },
  {
    b: 119,
    kind: "scene",
    note: "Qin becomes an ancient totalitarian machine: black-clad ranks march in step",
    set: "shangcity",
    tint: "grey",
    tape: "AN ANCIENT TOTALITARIAN MACHINE",
    figs: MARCH,
  },
  {
    b: 120,
    kind: "scene",
    note: "Families grouped in units of five and ten; report your neighbour",
    set: "loess",
    bare: true,
    tint: "grey",
    tape: "UNITS OF FIVE FAMILIES · REPORT YOUR NEIGHBOUR",
    props: [0, 1, 2, 3, 4].map((k) => ({ k: "homedoor" as const, x: 240 + k * 360, y: 820, s: 0.5 })),
    figs: [
      { x: 560, y: 1060, ...V2, mood: "angry", s: 1.0, facing: 1, rightArm: 100 },
      { x: 1100, y: 1060, ...V3, mood: "scared", s: 0.94, facing: -1 },
      { x: 1500, y: 1060, ...QIN, mood: "angry", s: 1.02, facing: -1 },
    ],
  },
  { b: 120, w: 21, kind: "close", note: "Host: the whole family punished", heading: "THE WHOLE FAMILY PAID", mood: "grumpy" },
  {
    b: 121,
    kind: "card",
    note: "Titles abolished; rank only through enemy heads taken in battle",
    title: "THE ONLY LADDER",
    host: "r",
    mood: "grumpy",
    body: { chain: ["noble titles abolished", "rank only for enemy heads", "brought back from battle"] },
  },
  { b: 122, kind: "close", note: "Host: monstrous — and it worked", heading: "MONSTROUS. AND IT WORKED.", mood: "surprised" },
  {
    b: 123,
    kind: "terrain",
    note: "3D: state by state, Qin's armies crush their rivals",
    map: "cn-asia",
    cam: [
      { at: 0, lon: 113.4, lat: 35.2, dist: 2300, pitch: 82 },
      { at: 1, lon: 113.6, lat: 35.0, dist: 2200, pitch: 78, yaw: 2 },
    ],
    layers: [
      { city: [108.7, 34.35], text: "QIN", at: 0 },
      { route: [[108.7, 34.35], [113.2, 34.05]], color: "#dc3b33", t: 735.1, dur: 0.6, w: 8 },
      { route: [[108.7, 34.35], [111.5, 36.0], [114.5, 36.6]], color: "#dc3b33", t: 735.6, dur: 0.7, w: 8 },
      { route: [[108.7, 34.35], [114.35, 34.8]], color: "#dc3b33", t: 736.2, dur: 0.7, w: 8 },
      { route: [[108.7, 34.35], [110.8, 32.0], [112.2, 30.4]], color: "#dc3b33", t: 736.8, dur: 0.7, w: 8 },
      { route: [[114.5, 36.6], [116.4, 39.9]], color: "#dc3b33", t: 737.4, dur: 0.6, w: 8 },
      { route: [[114.35, 34.8], [118.3, 36.85]], color: "#dc3b33", t: 738.0, dur: 0.7, w: 8 },
      { label: [113.4, 32.6], text: "STATE BY STATE", size: 54, color: "#ffffff", t: 735.4 },
    ],
  },
  { b: 124, kind: "archive", note: "The King of Qin (an 18th-century album portrait)", img: "c03_qin_shi_huang.jpg", cap: "THE KING OF QIN", sub: "an 18th-century imagining", focus: [0.5, 0.35] },
  {
    b: 124,
    w: 21,
    kind: "terrain",
    note: "3D East Asia: the warring kingdoms fused into one empire, 221 BC",
    map: "cn-asia",
    date: "221 BC",
    cam: [
      { at: 0, lon: 110, lat: 33, dist: 3600, pitch: 82 },
      { at: 1, lon: 110.5, lat: 33.5, dist: 3300, pitch: 76 },
    ],
    layers: [
      { label: [110.0, 34.5], text: "ONE EMPIRE", size: 80, color: "#f7bd2f", at: 0.15 },
      { label: [110.0, 32.6], text: "the Qin dynasty", small: true, size: 36, at: 0.3 },
    ],
  },
];
