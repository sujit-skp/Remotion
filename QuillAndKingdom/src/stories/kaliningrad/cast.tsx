// 004 Kaliningrad — the cast in the Bean style. Browns, greys and blues = the Germans of the city; warm reds and greens = the Soviet
// settlers; olive = the Red Army. Hair, moustaches and glasses of real people follow their photographs.
import type { BeanProps } from "../../kit/Bean";
import type { FlagKey } from "../finland/props";
type Look = Omit<BeanProps, "x" | "y"> & { flag?: FlagKey };
const W = "#fbfaf6", RED = "#c8262c", OL = "#8a8a5a";
const SUIT = { outfit: "suit" as const, coat: "#26304a", trim: "#8a2a2a", hat: "none" as const, hair: "none" as const };
const PARTY = { outfit: "uniform" as const, coat: "#7d8468", trim: "#6a7156", hair: "western" as const, hat: "none" as const };
const DRESS = { outfit: "dress" as const, trim: W };
const COAT = { outfit: "greatcoat" as const, coat: "#6a4a34" };
const RKKA = { outfit: "soviet" as const, coat: "#8f8f55", trim: "#c8a24a", hat: "pilotka" as const, hatColor: "#7f8048", hair: "none" as const };
const WEHR = { outfit: "greatcoat" as const, coat: "#7a8278", hat: "steel" as const, hatColor: "#5f6a62", hair: "none" as const };
const OLDG = { beard: "captain" as const, beardColor: "#e8e4da", hair: "western" as const, hairColor: "#e8e4da" };
export const CAST: Record<string, Look & { scale?: number }> = {
  // ---- the winners ----
  stalin: { ...PARTY, coat: "#a8a48c", trim: "#8f8b74", boards: "#e3b54a", hairColor: "#a8a29a", beard: "moustache", beardColor: "#8a847a", mood: "sly", rightArm: 60 },
  truman: { ...SUIT, coat: "#5a6a86", trim: "#8a2a2a", hair: "parted", hairColor: "#c9c4ba", glasses: true, mood: "calm", rightArm: 50 },
  churchill: { ...SUIT, outfit: "uniform", coat: "#a08a5a", trim: RED, hair: "fringe", hairColor: "#d8d2c8", mood: "stern", rightArm: 50, scale: 1.02 },
  attlee: { ...SUIT, coat: "#2a2c34", trim: "#4a5a7a", hair: "fringe", hairColor: "#5a5048", beard: "moustache", beardColor: "#5a5048", glasses: true, mood: "calm", rightArm: 50 },
  kosygin: { ...SUIT, coat: "#3a3f4a", trim: RED, hair: "parted", hairColor: "#3a2a1c", mood: "stern", holdR: "papers", rightArm: 60 },
  ivanov: { ...PARTY, coat: "#5a6a7a", trim: "#46545f", hair: "western", hairColor: "#6a4a2a", mood: "worried", rightArm: 50 },
  boss: { ...PARTY, coat: "#6a5a4a", trim: "#54463a", hair: "fringe", hairColor: "#4a3a2a", mood: "stern", rightArm: 60, scale: 1.06 },
  kalinin: { ...SUIT, coat: "#4a4a52", trim: RED, hair: "western", hairColor: "#b8b0a4", beard: "goatee", beardColor: "#c9c4ba", glasses: true, mood: "calm", rightArm: 40, scale: 0.95 },
  official: { ...SUIT, coat: "#5a5648", trim: RED, hat: "fedora", hatColor: "#4a463a", mood: "stern", holdR: "clipboard", rightArm: 60 },
  agent: { ...COAT, coat: "#2f3440", hat: "peaked", hatColor: "#2f5a9a", hatBand: RED, hatStar: RED, hair: "none", mood: "stern", rightArm: 60 },
  charmer: { outfit: "uniform", coat: "#6f7a56", trim: "#2f5a9a", boards: "#e3b54a", hat: "none", hair: "parted", hairColor: "#3a2a1c", mood: "smug", rightArm: 60 },
  judge: { ...SUIT, coat: "#2a2630", trim: RED, hair: "western", hairColor: "#8a847a", glasses: true, mood: "angry", holdR: "papers", rightArm: 70 },
  // ---- the Red Army ----
  red: { ...RKKA, mood: "stern", holdR: "smg", rightArm: 40 },
  redcoat: { ...COAT, coat: "#9a8a62", hat: "pilotka", hatColor: "#7f8048", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  gunner: { ...RKKA, hat: "steel", hatColor: "#5f6b3a", hatStar: RED, mood: "angry", holdR: "shell", rightArm: 60 },
  general: { outfit: "uniform", coat: OL, trim: RED, boards: "#e3b54a", hat: "peaked", hatColor: OL, hatBand: RED, hatStar: RED, hair: "none", mood: "stern", rightArm: 60, scale: 1.05 },
  kopelev: { ...RKKA, hat: "none", hair: "curly", hairColor: "#1f1a18", beard: "none", mood: "worried", holdR: "none", rightArm: 60 },
  // ---- the city of old ----
  kant: { outfit: "frock", coat: "#8a7a5a", trim: W, hair: "queue", hairColor: "#e8e4da", hat: "none", mood: "smug", holdR: "cane", rightArm: 30, scale: 0.9 },
  euler: { outfit: "frock", coat: "#3f6a9a", trim: W, hair: "western", hairColor: "#a89a8a", hat: "none", mood: "sly", holdR: "pen", rightArm: 60 },
  knight: { outfit: "armour", coat: "#c8ccd4", trim: "#f7f4ea", hat: "steel", hatColor: "#c8ccd4", hair: "none", mood: "stern", holdR: "sword", rightArm: 40 },
  prussian: { outfit: "peasant", coat: "#6a8a5a", trim: "#4a3426", hat: "none", hair: "long", hairColor: "#c8a05a", beard: "full", beardColor: "#c8a05a", mood: "worried", holdR: "spear", rightArm: 30 },
  king: { outfit: "uniform", coat: "#2f4a9a", trim: "#e3b54a", hat: "achcrown", hatColor: "#f0c23a", hair: "long", hairColor: "#5a3a22", mood: "smug", rightArm: 60 },
  stroller: { ...SUIT, coat: "#7a5a3a", trim: "#2f5a7a", hat: "fedora", hatColor: "#4a3a2a", mood: "calm", rightArm: 40 },
  lady: { ...DRESS, coat: "#3f7a8a", hair: "bun", hairColor: "#8a5a32", mood: "calm", rightArm: 40 },
  arendt: { ...DRESS, coat: "#8a4a5a", hair: "bob", hairColor: "#2a1f18", mood: "sly", holdR: "book", rightArm: 50 },
  brown: { outfit: "uniform", coat: "#a8743a", trim: "#7a4a22", hat: "peaked", hatColor: "#a8743a", hatBand: "#7a4a22", hatStar: "none", hair: "none", mood: "angry", rightArm: 60 },
  koch: { outfit: "uniform", coat: "#b8863a", trim: "#7a4a22", hat: "none", hair: "parted", hairColor: "#2a1f18", beard: "toothbrush", beardColor: "#2a1f18", mood: "angry", rightArm: 60, scale: 0.98 },
  lasch: { outfit: "uniform", coat: "#7a8a80", trim: RED, boards: "#e3b54a", hat: "peaked", hatColor: "#7a8a80", hatBand: "#2f4a3a", hatStar: "none", hair: "none", mood: "worried", rightArm: 60 },
  wehr: { ...WEHR, mood: "worried", holdR: "rifle", rightArm: 18 },
  lehndorff: { outfit: "labcoat", coat: "#f4f1e8", trim: "#4a5a6a", hat: "none", hair: "parted", hairColor: "#6a4a2a", mood: "worried", rightArm: 60, scale: 1.04 },
  nurse: { ...DRESS, coat: "#6f8ea8", hat: "surgcap", hatColor: W, hair: "bun", hairColor: "#8a5a32", mood: "worried", rightArm: 50 },
  // ---- the Wiecks ----
  michael: { outfit: "peasant", coat: "#4a6a9a", trim: "#26304a", hat: "none", hair: "curly", hairColor: "#3a2618", mood: "worried", rightArm: 40, scale: 0.86 },
  papa: { ...SUIT, coat: "#4a4038", trim: "#8a2a2a", hair: "western", hairColor: "#6a5a4a", glasses: true, mood: "calm", rightArm: 60 },
  mama: { ...DRESS, coat: "#8a4a3a", hair: "bun", hairColor: "#2a1f18", mood: "worried", rightArm: 40 },
  miriam: { ...DRESS, coat: "#c8843a", hair: "long", hairColor: "#3a2618", mood: "worried", holdR: "suitcase", rightArm: 16, scale: 0.82 },
  wieck: { ...SUIT, coat: "#1f1d24", trim: "#1f1d24", hair: "curly", hairColor: "#8a8078", mood: "calm", rightArm: 60 },
  // ---- the Germans who stayed ----
  frau: { ...COAT, hat: "scarf", hatColor: "#efe4c8", hair: "long", hairColor: "#9a7a4a", mood: "worried", rightArm: 30 },
  frau2: { ...DRESS, coat: "#5a6a7a", hat: "scarf", hatColor: "#8a4a3a", hair: "long", hairColor: "#6a4a2a", mood: "worried", rightArm: 30 },
  opa: { ...COAT, coat: "#4a5058", hat: "fedora", hatColor: "#3a3f46", ...OLDG, mood: "worried", holdR: "cane", rightArm: 28 },
  prof: { ...COAT, coat: "#2f3036", hat: "none", ...OLDG, glasses: true, mood: "stern", rightArm: 40 },
  girl: { ...COAT, coat: "#4f6a4a", hat: "none", hair: "bob", hairColor: "#b8935a", mood: "worried", rightArm: 30, scale: 0.68 },
  boy: { ...COAT, coat: "#6a6a7a", hat: "fieldcap", hatColor: "#4a4a58", hatStar: "none", hair: "none", mood: "worried", rightArm: 30, scale: 0.7 },
  postboy: { outfit: "peasant", coat: "#3f6a9a", trim: "#26304a", hat: "fieldcap", hatColor: "#26304a", hatStar: "none", hair: "none", mood: "worried", holdR: "sack", rightArm: 20, scale: 0.84 },
  elsa: { ...COAT, coat: "#7a3f4a", hat: "none", hair: "long", hairColor: "#c8a05a", mood: "stern", holdR: "suitcase", rightArm: 16 },
  lisbet: { ...DRESS, coat: "#6f8a6a", hat: "scarf", hatColor: "#e8c25a", hair: "long", hairColor: "#c8a05a", mood: "happy", rightArm: 60 },
  // ---- Lithuania ----
  farmer: { outfit: "peasant", coat: "#c8a24a", trim: "#5a3a22", hat: "fedora", hatColor: "#c9a368", hair: "none", beard: "droopy", beardColor: "#8a6a42", mood: "calm", holdR: "hoe", rightArm: 30 },
  farmwife: { ...DRESS, coat: "#a84a3a", hat: "scarf", hatColor: "#f4ead2", hair: "long", hairColor: "#a87a42", mood: "happy", rightArm: 50 },
  gisela: { ...DRESS, coat: "#4f7a6a", hat: "scarf", hatColor: "#e8c25a", hair: "long", hairColor: "#b8935a", mood: "calm", rightArm: 40 },
  oldwolf: { ...DRESS, coat: "#6a5a8a", hair: "curly", hairColor: "#e0dcd2", glasses: true, mood: "calm", rightArm: 40 },
  oldwolfm: { ...SUIT, coat: "#5a6a5a", trim: "#c8843a", hair: "fringe", hairColor: "#d8d2c8", mood: "calm", rightArm: 40 },
  // ---- the new people ----
  settler: { outfit: "peasant", coat: "#b8604a", trim: "#4a3426", hat: "fieldcap", hatColor: "#5a4a3a", hatStar: "none", hair: "none", mood: "surprised", rightArm: 40 },
  settlerw: { ...DRESS, coat: "#c8485a", hat: "scarf", hatColor: "#f7e8c6", hair: "long", hairColor: "#8a5a32", mood: "surprised", rightArm: 40 },
  babushka: { ...DRESS, coat: "#7a4a6a", hat: "scarf", hatColor: "#e08a4a", hair: "long", hairColor: "#c9c4ba", mood: "worried", rightArm: 40, scale: 0.94 },
  kid: { outfit: "peasant", coat: "#e08a3a", trim: "#4a3426", hat: "none", hair: "parted", hairColor: "#a87a42", mood: "surprised", rightArm: 40, scale: 0.64 },
  recruiter: { ...SUIT, coat: "#3a6a8a", trim: RED, hat: "fieldcap", hatColor: "#4a5a6a", hatStar: RED, mood: "happy", holdR: "papers", rightArm: 80 },
  korkina: { ...DRESS, coat: "#3f6a9a", hair: "bun", hairColor: "#7a4a2a", mood: "worried", rightArm: 40 },
  lyubimov: { ...SUIT, coat: "#7a6a4a", trim: "#2f5a4a", hair: "western", hairColor: "#8a7a62", glasses: true, mood: "calm", rightArm: 50 },
  driver: { ...RKKA, coat: "#6a6a4a", mood: "calm", rightArm: 50 },
  // ---- later ----
  kay: { outfit: "suit", coat: "#1f1d24", trim: "#c8262c", hat: "none", hair: "long", hairColor: "#2a1f18", glasses: true, mood: "smug", rightArm: 60 },
  worker: { outfit: "peasant", coat: "#e08a2a", trim: "#26304a", hat: "steel", hatColor: "#f0c23a", hair: "none", mood: "calm", rightArm: 60 },
  tourist: { ...SUIT, coat: "#8a9ab0", trim: "#c8843a", hair: "western", hairColor: "#e0dcd2", glasses: true, mood: "worried", holdR: "papers", rightArm: 60 },
  touristw: { ...DRESS, coat: "#b89ac0", hair: "curly", hairColor: "#e0dcd2", mood: "worried", rightArm: 40 },
  host91: { ...DRESS, coat: "#4f8a5a", hair: "bun", hairColor: "#8a5a32", mood: "surprised", rightArm: 60 },
  now: { outfit: "peasant", coat: "#3f8ac8", trim: "#26304a", hat: "none", hair: "bob", hairColor: "#6a4a2a", mood: "happy", rightArm: 40 },
  now2: { ...SUIT, coat: "#e0a83a", trim: "#26508f", hair: "parted", hairColor: "#3a2a1c", mood: "happy", rightArm: 40 },
  historian: { ...SUIT, coat: "#6a7a5a", trim: "#26508f", hair: "western", hairColor: "#a89a86", glasses: true, mood: "calm", holdR: "papers", rightArm: 60 },
};
