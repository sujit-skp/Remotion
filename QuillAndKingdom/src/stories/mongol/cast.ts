// 06 Mongol Empire — character looks (kit3d puppets). Original designs; colours stay bright and readable.
import { Look } from "../../kit3d/toon";

const SKIN_M = ["#d9a27a", "#c98f66", "#e0b088", "#cf9a70"];
const DEEL = ["#2f5fa8", "#7a2f28", "#3e8c5a", "#8a5a33", "#5b4a8a", "#b8862e"];

export const CAST = {
  shah: { skin: "#d9a07a", hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: "#f4efe3", hatTrim: "#2fa4b5", plume: "#ffffff", garment: "robe", coat: "#6b3fa0", trim: "#f2c14e", sash: "#f2c14e", beard: "full", moustache: "big", legs: "#3a2a4a", boots: "#7a2f28" },
  shahRags: { skin: "#c99a74", hair: "#3a3330", hairStyle: "short", hat: "wrap", hatColor: "#9a8f7e", garment: "rags", coat: "#9a8f7e", beard: "full", beardColor: "#4a4440", moustache: "big", legs: "#7f766a", boots: "#5b5048" },
  guard: { skin: "#c9946c", hair: "#2a2220", hairStyle: "short", hat: "helm", hatColor: "#a9b3bd", hatTrim: "#7a7f86", garment: "tunic", coat: "#2fa4b5", armour: "mail", sash: "#c8302c", moustache: "big", legs: "#3a3a3a", boots: "#4a3426" },
  envoy1: { skin: SKIN_M[0], hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#2f5fa8", hatTrim: "#d8c19a", garment: "deel", coat: "#2f5fa8", coat2: "#264d8a", trim: "#d8c19a", sash: "#e8a23a", moustache: "mongol", beard: "goatee", legs: "#4a3a30" },
  envoy2: { skin: SKIN_M[1], hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#7a2f28", hatTrim: "#d8c19a", garment: "deel", coat: "#7a2f28", coat2: "#632520", trim: "#d8c19a", sash: "#3e8c5a", moustache: "mongol", beard: "short", legs: "#4a3a30" },
  envoy3: { skin: SKIN_M[2], hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#3e8c5a", hatTrim: "#d8c19a", garment: "deel", coat: "#3e8c5a", coat2: "#337349", trim: "#d8c19a", sash: "#c8302c", moustache: "mongol", beard: "goatee", legs: "#4a3a30" },
  temujinKid: { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "topknot", garment: "rags", coat: "#8a6a4a", sash: "#5b3a24", legs: "#5b4a3e", boots: "#3b2a1e", cheeks: true },
  hoelun: { skin: "#e0b088", hair: "#1f1a17", hairStyle: "long", hat: "wrap", hatColor: "#2fa4b5", garment: "deel", coat: "#b8342e", coat2: "#9a2a26", trim: "#f2c14e", sash: "#2f5fa8", earring: true, cheeks: true },
  yesugei: { skin: "#cf9a70", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#5b4a8a", hatTrim: "#c9a37a", garment: "deel", coat: "#2f5fa8", coat2: "#264d8a", trim: "#c9a37a", sash: "#e8a23a", moustache: "mongol", beard: "goatee", legs: "#4a3a30" },
  // Part 2
  storyteller: { skin: "#d9a27a", hair: "#e8e4dc", hairStyle: "bald", hat: "fur", hatColor: "#7a2f28", hatTrim: "#d8c19a", garment: "deel", coat: "#5b4a8a", coat2: "#4a3c72", trim: "#d8c19a", sash: "#e8a23a", beard: "long", beardColor: "#ece8e0", moustache: "mongol", legs: "#4a3a30" },
  scribe: { skin: "#e8bf98", hair: "#1f1a17", hairStyle: "short", hat: "jin", garment: "robe", coat: "#2f5fa8", trim: "#f2c14e", sash: "#c8302c", beard: "goatee", moustache: "thin", legs: "#3a3a4a" },
  temujin9: { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#2f7d6a", hatTrim: "#d8c19a", garment: "deel", coat: "#2f7d6a", coat2: "#276a5a", trim: "#d8c19a", sash: "#e8a23a", cheeks: true, legs: "#4a3a30" },
  temujinTeen: { skin: "#d2986e", hair: "#1f1a17", hairStyle: "braids", garment: "rags", coat: "#7a6a52", sash: "#5b3a24", legs: "#5b4a3e", boots: "#3b2a1e" },
  borte: { skin: "#e8b48c", hair: "#1f1a17", hairStyle: "long", hat: "wrap", hatColor: "#e8a23a", garment: "deel", coat: "#c8302c", coat2: "#a8282a", trim: "#f2c14e", sash: "#2f5fa8", earring: true, cheeks: true, legs: "#4a3a30" },
  deiSechen: { skin: "#d9a27a", hair: "#d8d2c8", hairStyle: "braids", hat: "fur", hatColor: "#e8a23a", hatTrim: "#f4efe3", garment: "deel", coat: "#f4efe3", coat2: "#e2dccd", trim: "#c99a2e", sash: "#c8302c", beard: "short", beardColor: "#d8d2c8", moustache: "mongol", legs: "#4a3a30" },
  tatar: { skin: "#cf9a70", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#2b2523", hatTrim: "#8a6a4a", garment: "deel", coat: "#2b2523", coat2: "#3a3330", trim: "#c8302c", sash: "#c8302c", moustache: "thin", beard: "goatee", legs: "#3a2a20" },
  tatarChief: { skin: "#c98f66", hair: "#1f1a17", hairStyle: "braids", hat: "helm", hatColor: "#5b5552", hatTrim: "#3a3330", plume: "#c8302c", garment: "deel", coat: "#2b2523", trim: "#c8302c", sash: "#c8302c", armour: "lamellar", armourColor: "#6b5a4a", moustache: "big", beard: "short", legs: "#3a2a20" },
  begter: { skin: "#c98f66", hair: "#1f1a17", hairStyle: "braids", garment: "rags", coat: "#5b4a3e", sash: "#3b2a1e", legs: "#4a3a30", boots: "#3b2a1e" },
  temujinYoung: { skin: "#d2986e", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#3b3a52", hatTrim: "#bfa880", garment: "deel", coat: "#4a5a7a", coat2: "#3e4c68", trim: "#bfa880", sash: "#c8302c", moustache: "thin", legs: "#3a2a20" },
  sorqan: { skin: "#cf9a70", hair: "#8a8278", hairStyle: "braids", hat: "fur", hatColor: "#7a6a52", hatTrim: "#d8c19a", garment: "deel", coat: "#8a6a4a", coat2: "#765a3e", trim: "#d8c19a", sash: "#3e8c5a", beard: "short", beardColor: "#8a8278", moustache: "mongol", legs: "#4a3a30" },
  tayichiud: { skin: "#c98f66", hair: "#1f1a17", hairStyle: "braids", hat: "helm", hatColor: "#7f8a96", hatTrim: "#4a3a30", plume: "#7a3f9a", garment: "deel", coat: "#5b3f7a", trim: "#d8c19a", sash: "#7a3f9a", armour: "lamellar", armourColor: "#7a6a5a", moustache: "big", legs: "#3a2a20" },
  teenGuard: { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#5b3f7a", hatTrim: "#d8c19a", garment: "deel", coat: "#5b3f7a", trim: "#d8c19a", sash: "#e8a23a", cheeks: true, legs: "#3a2a20" },
  toghrul: { skin: "#cf9a70", hair: "#d8d2c8", hairStyle: "braids", hat: "fur", hatColor: "#b8342e", hatTrim: "#f4efe3", garment: "deel", coat: "#e8a23a", coat2: "#c98a26", trim: "#f4efe3", sash: "#b8342e", beard: "full", beardColor: "#d8d2c8", moustache: "mongol", legs: "#4a3a30", boots: "#7a2f28" },
  jamukha: { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#1f6f7a", hatTrim: "#f2c14e", garment: "deel", coat: "#2fa4b5", coat2: "#268a99", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", earring: true, legs: "#3a2a20" },
  jamukhaKid: { skin: "#d9a27a", hair: "#1f1a17", hairStyle: "topknot", garment: "rags", coat: "#2fa4b5", sash: "#f2c14e", legs: "#5b4a3e", boots: "#3b2a1e", cheeks: true },
  noble: { skin: "#c98f66", hair: "#1f1a17", hairStyle: "braids", hat: "fur", hatColor: "#6b3fa0", hatTrim: "#f2c14e", plume: "#f2c14e", garment: "deel", coat: "#7a3f9a", coat2: "#5b3f7a", trim: "#f2c14e", sash: "#f2c14e", moustache: "big", beard: "short", earring: true, legs: "#3a2a20" },
  smith: { skin: "#b9805a", hair: "#1f1a17", hairStyle: "short", hat: "cap", hatColor: "#5b4a3e", garment: "tunic", coat: "#7a5a3e", sash: "#3b2a1e", beard: "short", moustache: "big", legs: "#3a3a3a", boots: "#2b211b" },
  modernDad: { skin: "#e0b088", hair: "#3a2a20", hairStyle: "short", garment: "tunic", coat: "#3f9a8a", legs: "#3d5a8a", boots: "#e8e4dc", cheeks: true },
  modernMom: { skin: "#e8bf98", hair: "#6b3a20", hairStyle: "long", garment: "robe", coat: "#cfe0f0", cheeks: true, earring: true },
} satisfies Record<string, Look>;

// Hoelun's children (Temujin's brothers and sister), by index; heights set at the call site
export const sibling = (i: number): Look => ({
  skin: SKIN_M[(i + 1) % SKIN_M.length], hair: "#1f1a17", hairStyle: i === 4 ? "long" : "topknot", garment: "rags", coat: ["#8a6a4a", "#6b5a44", "#9a7a56", "#7a6a52", "#a8705a", "#86705a"][i % 6],
  sash: "#5b3a24", legs: "#5b4a3e", boots: "#3b2a1e", cheeks: true,
});

// Khwarazmian townspeople (for crowds and the fallen)
const TURBAN = ["#f4efe3", "#2fa4b5", "#e8a23a", "#b8342e"];
const ROBE = ["#3f6fb0", "#8a5a33", "#2f7d6a", "#b8862e", "#7a3f6a"];
export const townsman = (i: number, o: Partial<Look> = {}): Look => ({
  skin: SKIN_M[(i + 1) % SKIN_M.length], hair: "#1f1a17", hairStyle: "short", hat: "turban", hatColor: TURBAN[i % TURBAN.length], hatTrim: "#c99a2e",
  garment: "robe", coat: ROBE[i % ROBE.length], sash: TURBAN[(i + 2) % TURBAN.length], beard: i % 2 ? "full" : "short", moustache: "big", legs: "#4a3a30", ...o,
});
export const townswoman = (i: number, o: Partial<Look> = {}): Look => ({
  skin: SKIN_M[(i + 2) % SKIN_M.length], hair: "#1f1a17", hairStyle: "long", hat: "scarf", hatColor: TURBAN[(i + 1) % TURBAN.length],
  garment: "robe", coat: ROBE[(i + 3) % ROBE.length], sash: "#c99a2e", earring: true, cheeks: true, legs: "#4a3a30", ...o,
});

// shaved envoys (same people, no beard)
export const shaved = (l: Look): Look => ({ ...l, beard: undefined, moustache: undefined });

// Generic steppe herder / rider, varied by index
export const herder = (i: number, o: Partial<Look> = {}): Look => ({
  skin: SKIN_M[i % SKIN_M.length],
  hair: "#1f1a17",
  hairStyle: "braids",
  hat: i % 3 === 2 ? "none" : "fur",
  hatColor: DEEL[(i + 2) % DEEL.length],
  hatTrim: "#d8c19a",
  garment: "deel",
  coat: DEEL[i % DEEL.length],
  trim: "#d8c19a",
  sash: DEEL[(i + 3) % DEEL.length],
  moustache: i % 2 ? "mongol" : undefined,
  beard: i % 4 === 1 ? "goatee" : undefined,
  legs: "#4a3a30",
  ...o,
});

// The five rival steppe peoples, each with its own colour (for the clan map / raids)
export const CLANS = [
  { name: "mongols", coat: "#2f5fa8", banner: "#2f5fa8" },
  { name: "tatars", coat: "#3a3330", banner: "#c8302c" },
  { name: "merkits", coat: "#3e8c5a", banner: "#3e8c5a" },
  { name: "kereits", coat: "#f4efe3", banner: "#e8a23a" },
  { name: "naimans", coat: "#b8862e", banner: "#7a2f28" },
];
export const clanRider = (c: number, i: number): Look =>
  herder(i, { coat: CLANS[c].coat, coat2: undefined, hat: "helm", hatColor: "#8f9aa4", hatTrim: "#6b4429", plume: CLANS[c].banner, armour: i % 2 ? "lamellar" : null, armourColor: "#8a6a4a", sash: CLANS[c].banner });
