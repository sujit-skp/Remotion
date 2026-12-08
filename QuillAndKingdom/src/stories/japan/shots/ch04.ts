// Chapter 4 — Poets and hired swords (9:10–10:33).
import type { Shot } from "../../../kit/film";
import { YEARS } from "../shotkit";

const COURTIER = { hat: "eboshi" as const, coat: "#6b4a8a" };
const LADY = { hat: "none" as const, dress: true, outfit: "kimono" as const, hair: "#1f1a16" };

export const ch04: Shot[] = [
  { b: 115, kind: "card", note: "Chapter scroll: chapter 4, poets and hired swords", title: "CHAPTER 4", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 4, caption: "poets and hired swords" } } },
  {
    b: 115,
    w: 11,
    kind: "scene",
    note: "Kyoto around 1000: the court's palace hall, garden pond and red bridge",
    set: "heian",
    tape: "KYOTO, AROUND 1000",
    figs: [
      { x: 1080, y: 1010, ...COURTIER, mood: "happy", s: 0.74 },
      { x: 1280, y: 1010, ...LADY, coat: "#b0506a", mood: "happy", s: 0.72, facing: -1 },
    ],
  },
  {
    b: 116,
    kind: "scene",
    note: "Courtiers write poems; court ladies in layered silk robes",
    set: "heian",
    tape: "POETRY, PERFUME, HANDWRITING",
    sub: "and the colours of layered silk",
    props: [{ k: "desk", x: 960, y: 1000, s: 0.7 }],
    figs: [
      { x: 960, y: 1000, ...COURTIER, mood: "calm", s: 0.74, anim: "write" },
      { x: 1260, y: 1010, ...LADY, coat: "#7a3a8a", mood: "happy", s: 0.72, facing: -1 },
      { x: 1420, y: 1010, ...LADY, coat: "#3f8a6a", mood: "calm", s: 0.72, facing: -1 },
      { x: 1580, y: 1010, ...LADY, coat: "#d07a2e", mood: "happy", s: 0.72, facing: -1 },
    ],
  },
  { b: 117, kind: "close", note: "Host close-up (wry): a clumsy poem, worse than a lost battle", heading: "A CLUMSY POEM", mood: "smug", side: "worse", sideSub: "than a lost battle" },
  {
    b: 118,
    kind: "card",
    note: "Men wrote official papers in Chinese; women at court wrote in kana",
    title: "TWO SCRIPTS",
    host: "r",
    mood: "happy",
    body: { vs: [{ h: "MEN", lines: ["official papers", "in Chinese"], c: "#2552c4" }, { h: "WOMEN", lines: ["wrote in kana", "かな"], c: "#dc3b33" }] },
  },
  { b: 120, kind: "archive", note: "Murasaki Shikibu writing at Ishiyama-dera (painting by Tosa Mitsuoki)", img: "c04_murasaki.jpg", cap: "MURASAKI SHIKIBU", sub: "writing at Ishiyama-dera — painting by Tosa Mitsuoki, 1600s", focus: [0.5, 0.45] },
  { b: 120, w: 10, kind: "archive", note: "The Tale of Genji illustrated handscroll (1100s)", img: "c04_genji.jpg", cap: "THE TALE OF GENJI", sub: "illustrated handscroll, 1100s", focus: [0.5, 0.5] },
  { b: 121, kind: "card", note: "Often called the world's first novel: c. 1008 vs Shakespeare born 1564", title: "THE FIRST NOVEL?", host: "l", mood: "surprised", body: { timeline: [["c. 1008", "The Tale of Genji"], ["1564", "Shakespeare born"]] } },
  { b: 122, kind: "close", note: "Host close-up: reinvention one complete — but a problem", heading: "REINVENTION 1: DONE", mood: "happy", side: "but…", sideSub: "there was a problem" },
  {
    b: 124,
    kind: "scene",
    note: "Courtiers write poems about the autumn moon while the country slips away",
    set: "heian",
    tint: "night",
    tape: "POEMS ABOUT THE MOON",
    sub: "while the country slipped away",
    figs: [
      { x: 1080, y: 1010, ...COURTIER, mood: "happy", s: 0.74, rightArm: 150 },
      { x: 1280, y: 1010, ...LADY, coat: "#7a3a8a", mood: "happy", s: 0.72, facing: -1 },
    ],
  },
  {
    b: 125,
    kind: "card",
    note: "The Fujiwara: daughters married to emperors, ruling as regents",
    title: "THE FUJIWARA",
    host: "r",
    mood: "smug",
    body: { chain: ["Fujiwara daughters marry emperors", "their sons become emperors", "the Fujiwara rule as regents"] },
  },
  {
    b: 126,
    kind: "scene",
    note: "Out in the provinces: bandits on the road, a frightened farmer",
    set: "paddy",
    bare: true,
    tint: "grey",
    tape: "THE PROVINCES",
    sub: "no tax collectors, only bandits",
    figs: [
      { x: 620, y: 1010, hat: "kasa", coat: "#7a6a4f", legs: "#4a3e2e", mood: "scared", s: 0.74 },
      { x: 1160, y: 1010, hat: "headband", hatColor: "#3a3a3e", coat: "#4a4a42", hair: "#1f1a16", mood: "angry", s: 0.76, rightArm: 160, facing: -1 },
      { x: 1340, y: 1010, hat: "headband", hatColor: "#6b2a2a", coat: "#5a4a3a", hair: "#1f1a16", mood: "angry", s: 0.74, facing: -1 },
    ],
  },
  {
    b: 127,
    w: 4,
    kind: "scene",
    note: "A landowner hires armed men in armour to guard his estate",
    set: "yamatai",
    tape: "HIRED ARMED MEN",
    figs: [
      { x: 620, y: 1010, hat: "eboshi", coat: "#6b5a3a", mood: "calm", s: 0.76, rightArm: 110 },
      { x: 960, y: 1010, hat: "kabuto", coat: "#3b4a6b", mood: "angry", s: 0.78, facing: -1 },
      { x: 1140, y: 1010, hat: "kabuto", coat: "#6b2a2a", mood: "calm", s: 0.78, facing: -1 },
      { x: 1320, y: 1010, hat: "kabuto", coat: "#3d5a44", mood: "angry", s: 0.78, facing: -1 },
    ],
  },
  { b: 128, kind: "card", note: "Samurai: 'those who serve'", title: "SAMURAI", host: "l", mood: "happy", body: { quote: "侍", who: "samurai — from a word meaning “those who serve”" } },
  { b: 129, kind: "close", note: "Host close-up: the dangerous question", heading: "A DANGEROUS QUESTION", mood: "grumpy", side: "the men with weapons…", sideSub: "do they need the men who pay them?" },
];
