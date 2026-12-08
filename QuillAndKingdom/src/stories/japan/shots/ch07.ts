// Chapter 7 — The country at war (14:50–16:11).
import type { Shot } from "../../../kit/film";
import { JP, YEARS, wt, zLat } from "../shotkit";

const MONK = { hat: "none" as const, hair: "#f0c8a0", coat: "#3a3a3e", outfit: "robe" as const };
const PEASANT = { hat: "headband" as const, hatColor: "#f4efe2", coat: "#7a6a4f", hair: "#1f1a16" };
const TANEGASHIMA: [number, number] = [130.98, 30.6];

export const ch07: Shot[] = [
  { b: 184, kind: "card", note: "Chapter scroll: chapter 7, the country at war", title: "CHAPTER 7", host: "r", mood: "happy", body: { scroll: { items: YEARS, cur: 7, caption: "the country at war" } } },
  { b: 184, w: 20, kind: "archive", note: "The Golden Pavilion (Kinkaku-ji), Kyoto", img: "c07_kinkakuji.jpg", cap: "THE GOLDEN PAVILION, KYOTO", sub: "Kinkaku-ji (rebuilt 1955) — photo: Martin Falbisoner, CC BY-SA", focus: [0.5, 0.5] },
  { b: 184, w: 26, kind: "archive", note: "A Zen rock garden (Ryoan-ji, Kyoto)", img: "c07_ryoanji.jpg", cap: "A ZEN ROCK GARDEN", sub: "Ryōan-ji, Kyoto — photo: Stephane D'Alu, CC BY-SA", focus: [0.5, 0.5] },
  {
    b: 185,
    kind: "scene",
    note: "The daimyo build their own armies: armoured warriors under clan banners",
    set: "paddy",
    bare: true,
    tape: "THE DAIMYO",
    sub: "regional lords with their own armies",
    props: [{ k: "banner", x: 700, y: 1000, s: 0.9, c: "#dc3b33" }, { k: "banner", x: 1300, y: 1000, s: 0.9, c: "#2552c4" }],
    figs: [
      { x: 560, y: 1010, hat: "kabuto", coat: "#6b2a2a", mood: "angry", s: 0.76 },
      { x: 840, y: 1010, hat: "kabuto", coat: "#6b2a2a", mood: "angry", s: 0.76 },
      { x: 1160, y: 1010, hat: "kabuto", coat: "#2b3d6b", mood: "angry", s: 0.76, facing: -1 },
      { x: 1440, y: 1010, hat: "kabuto", coat: "#2b3d6b", mood: "angry", s: 0.76, facing: -1 },
    ],
  },
  { b: 186, kind: "archive", note: "The Onin War, 1467–1477 (woodblock print by Utagawa Yoshitora)", img: "c07_onin.png", cap: "THE ŌNIN WAR, 1467–1477", sub: "woodblock print by Utagawa Yoshitora, 1800s", focus: [0.5, 0.5] },
  {
    b: 187,
    kind: "scene",
    note: "Kyoto burns: eleven years of street fighting",
    set: "heian",
    tint: "fire",
    tape: "KYOTO BURNS",
    sub: "eleven years of war in the streets",
    props: [{ k: "fire", x: 1100, y: 700, s: 1.4 }, { k: "smoke", x: 1300, y: 520, s: 1.6 }, { k: "fire", x: 1500, y: 700, s: 1.1 }],
  },
  { b: 188, kind: "close", note: "Host close-up (wry): still a shogun, nobody obeys", heading: "STILL A SHOGUN", mood: "smug", side: "but almost nobody", sideSub: "left to obey him" },
  { b: 190, kind: "card", note: "Sengoku: the age of the country at war", title: "SENGOKU", host: "l", mood: "grumpy", body: { quote: "戦国", who: "Sengoku — “the age of the country at war”" } },
  { b: 191, kind: "archive", note: "A castle on a hill (Himeji, finished early 1600s)", img: "c08_himeji.jpg", cap: "CASTLES ON HILLTOPS", sub: "Himeji Castle, finished in the early 1600s — photo: Bernard Gagnon, CC BY-SA", focus: [0.5, 0.45] },
  {
    b: 192,
    kind: "scene",
    note: "Leagues of armed peasants throw out their lord",
    set: "paddy",
    bare: true,
    tape: "PEASANT LEAGUES",
    figs: [
      { x: 560, y: 1010, ...PEASANT, mood: "angry", s: 0.74, rightArm: 160 },
      { x: 720, y: 1010, ...PEASANT, coat: "#5a7a4f", mood: "angry", s: 0.74, rightArm: 160 },
      { x: 880, y: 1010, ...PEASANT, coat: "#6b5a8a", mood: "angry", s: 0.74 },
      { x: 1460, y: 1010, hat: "chonmage", coat: "#6b4a8a", mood: "scared", s: 0.76, anim: "walk", speed: 60 },
    ],
  },
  {
    b: 193,
    kind: "scene",
    note: "Warrior monks of Enryaku-ji above Kyoto",
    set: "paddy",
    bare: true,
    tape: "WARRIOR MONKS",
    sub: "Enryaku-ji, above Kyoto",
    props: [{ k: "pagoda", x: 1500, y: 980, s: 0.8 }],
    figs: [
      { x: 560, y: 1010, ...MONK, mood: "angry", s: 0.76, rightArm: 160 },
      { x: 740, y: 1010, ...MONK, coat: "#e9e1d0", mood: "angry", s: 0.76, rightArm: 160 },
      { x: 920, y: 1010, ...MONK, mood: "angry", s: 0.76, rightArm: 160 },
      { x: 1100, y: 1010, ...MONK, coat: "#e9e1d0", mood: "angry", s: 0.76, rightArm: 160 },
    ],
  },
  { b: 194, kind: "card", note: "Gekokujo: the low overthrow the high", title: "GEKOKUJŌ", host: "r", mood: "surprised", body: { quote: "下克上", who: "gekokujō — “the low overthrow the high”" } },
  { b: 195, kind: "close", note: "Host close-up: anyone could rise", heading: "ANYONE COULD RISE", mood: "smug", side: "a clever, ruthless nobody", sideSub: "could reach the top" },
  {
    b: 197,
    kind: "map",
    map: "jp",
    note: "1543: a storm blows a Chinese ship onto Tanegashima, a small island in the south",
    c0: [131.5, 31.5],
    z0: zLat(JP, 14),
    c1: [131.0, 31.0],
    z1: zLat(JP, 10),
    date: "1543",
    layers: [
      { arrow: [[127.5, 28.5], [129.5, 29.6], [130.8, 30.45]], color: "#f7bd2f", w: 10, at: 0.15, dur: 0.4 },
      { pin: TANEGASHIMA, title: "TANEGASHIMA", t: wt(197, 12) },
    ],
  },
  { b: 198, kind: "archive", note: "Portuguese traders arrive (Nanban folding screen by Kano Domi)", img: "c08_nanban.jpg", cap: "PORTUGUESE TRADERS", sub: "Nanban folding screen by Kanō Dōmi, c. 1600", focus: [0.4, 0.5] },
];
