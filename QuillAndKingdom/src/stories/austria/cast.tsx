// 005 Austria — the cast in the Bean style. Austrians = warm town colours and loden green; the Red Army = olive; the three Western armies
// = olive drab, khaki, blue. Hair, moustaches and glasses of real people follow their photographs.
import type { BeanProps } from "../../kit/Bean";
type Look = Omit<BeanProps, "x" | "y">;
const W = "#fbfaf6", RED = "#c8262c", GOLD = "#e3b54a";
const SUIT = { outfit: "suit" as const, coat: "#26304a", trim: "#8a2a2a", hat: "none" as const, hair: "none" as const };
const DRESS = { outfit: "dress" as const, trim: W };
const COAT = { outfit: "greatcoat" as const, coat: "#6a4a34" };
const RKKA = { outfit: "soviet" as const, coat: "#8f8f55", trim: "#c8a24a", hat: "pilotka" as const, hatColor: "#7f8048", hair: "none" as const };
const OFF = { outfit: "uniform" as const, boards: GOLD, hat: "peaked" as const, hair: "none" as const };
export const CAST: Record<string, Look & { scale?: number }> = {
  // ---- the four men on the plane ----
  raab: { ...SUIT, coat: "#4a4f58", trim: "#3f6a4a", hair: "fringe", hairColor: "#b8b0a4", beard: "moustache", beardColor: "#a8a094", mood: "stern", rightArm: 50, scale: 1.08 },
  figl: { ...SUIT, coat: "#4f6a46", trim: RED, hair: "western", hairColor: "#3a2a1c", beard: "moustache", beardColor: "#3a2a1c", mood: "happy", rightArm: 60, scale: 0.94 },
  scharf: { ...SUIT, coat: "#2f3a4f", trim: "#5a3a4a", hair: "fringe", hairColor: "#d8d2c8", glasses: true, mood: "worried", holdR: "pen", rightArm: 50, scale: 0.98 },
  kreisky: { ...SUIT, coat: "#7a4f34", trim: "#26508f", hair: "curly", hairColor: "#5a3a22", glasses: true, mood: "sly", rightArm: 60, scale: 1.02 },
  figlcamp: { outfit: "peasant", coat: "#9aa4b8", trim: "#5a6478", hat: "none", hair: "western", hairColor: "#3a2a1c", beard: "moustache", beardColor: "#3a2a1c", mood: "worried", rightArm: 20, scale: 0.94 },
  figlold: { ...SUIT, coat: "#4f6a46", trim: RED, hair: "western", hairColor: "#b8b0a4", beard: "moustache", beardColor: "#b8b0a4", mood: "calm", rightArm: 40, scale: 0.94 },
  renner: { ...SUIT, coat: "#3a3a42", trim: "#8a2a2a", hair: "fringe", hairColor: "#efeae0", beard: "goatee", beardColor: "#efeae0", glasses: true, mood: "sly", holdR: "cane", rightArm: 30 },
  // ---- Margarethe ----
  marg: { ...DRESS, coat: "#2f7a5a", trim: "#f7e8c6", hair: "bun", hairColor: "#b8894a", mood: "calm", holdR: "papers", rightArm: 50 },
  margcoat: { ...COAT, coat: "#2f6a4f", hat: "none", hair: "bun", hairColor: "#b8894a", mood: "surprised", rightArm: 40 },
  margcell: { ...DRESS, coat: "#6f8a7a", trim: "#c9c4b4", hair: "long", hairColor: "#a87f45", mood: "worried", rightArm: 30 },
  margcamp: { ...COAT, coat: "#7a7468", hat: "scarf", hatColor: "#c9bfa4", hair: "long", hairColor: "#a87f45", mood: "stern", rightArm: 40 },
  margboss: { ...DRESS, coat: "#26508f", trim: "#f7bd2f", hair: "bun", hairColor: "#8a7350", glasses: true, mood: "stern", holdR: "clipboard", rightArm: 60 },
  margold: { ...DRESS, coat: "#5a5a7a", hair: "curly", hairColor: "#dcd7cc", glasses: true, mood: "calm", rightArm: 40, scale: 0.96 },
  krauland: { ...SUIT, coat: "#3a3440", trim: "#7a5a2a", hat: "fedora", hatColor: "#3a3440", mood: "worried", rightArm: 40 },
  didenko: { ...SUIT, coat: "#6a7a8a", trim: RED, hair: "parted", hairColor: "#2a1f18", mood: "worried", holdR: "suitcase", rightArm: 16 },
  // ---- Moscow ----
  molotov: { ...SUIT, coat: "#3f4550", trim: "#26303f", hair: "fringe", hairColor: "#8a847a", beard: "moustache", beardColor: "#8a847a", glasses: true, mood: "stern", rightArm: 50 },
  khrushchev: { ...SUIT, coat: "#8a7f6a", trim: RED, hair: "fringe", hairColor: "#efeae0", mood: "sly", rightArm: 80, scale: 0.94 },
  bulganin: { outfit: "uniform", coat: "#8f958a", trim: "#7a806f", boards: GOLD, hat: "none", hair: "western", hairColor: "#dcd7cc", beard: "goatee", beardColor: "#dcd7cc", mood: "happy", holdR: "glass", rightArm: 80 },
  stalin: { outfit: "uniform", coat: "#a8a48c", trim: "#8f8b74", boards: GOLD, hat: "none", hair: "western", hairColor: "#a8a29a", beard: "moustache", beardColor: "#8a847a", mood: "sly", rightArm: 60 },
  listener: { ...SUIT, coat: "#4a5a4f", trim: "#26303a", hair: "parted", hairColor: "#4a3a2a", mood: "worried", holdR: "pen", rightArm: 50 },
  // ---- the Red Army ----
  red: { ...RKKA, mood: "stern", holdR: "smg", rightArm: 40 },
  redkind: { ...RKKA, coat: "#9a9558", mood: "calm", rightArm: 60 },
  redhome: { ...RKKA, mood: "happy", holdR: "suitcase", rightArm: 16 },
  guard: { ...COAT, coat: "#9a8a62", hat: "pilotka", hatColor: "#7f8048", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  redoff: { ...OFF, coat: "#8a8a5a", trim: RED, hatColor: "#8a8a5a", hatBand: RED, hatStar: RED, mood: "stern", rightArm: 60, scale: 1.05 },
  nkvd: { ...OFF, coat: "#8a8a5a", trim: "#2f5a9a", hatColor: "#2f5a9a", hatBand: RED, hatStar: RED, mood: "angry", holdR: "papers", rightArm: 60 },
  // ---- the other three ----
  ami: { ...OFF, boards: undefined, coat: "#7a7a4a", trim: "#5f5f38", hat: "steel", hatColor: "#fbfaf6", hatStar: "none", mood: "happy", rightArm: 60 },
  brit: { ...OFF, boards: undefined, coat: "#a8905a", trim: "#8a7444", hat: "forage", hatColor: RED, mood: "calm", rightArm: 60 },
  french: { ...OFF, boards: undefined, coat: "#4f6a9a", trim: "#33486f", hat: "fieldcap", hatColor: "#26407a", hatStar: "none", mood: "smug", rightArm: 60 },
  dulles: { ...SUIT, coat: "#8a7a5a", trim: "#2f5a9a", hair: "parted", hairColor: "#b8b0a4", glasses: true, mood: "stern", rightArm: 50 },
  macmillan: { ...SUIT, coat: "#2a2c34", trim: "#4a5a7a", hair: "western", hairColor: "#a8a094", beard: "moustache", beardColor: "#8a847a", mood: "calm", rightArm: 50 },
  pinay: { ...SUIT, coat: "#5a5040", trim: "#26508f", hair: "parted", hairColor: "#6a5a4a", beard: "moustache", beardColor: "#5a4a3a", mood: "happy", rightArm: 50, scale: 0.94 },
  adenauer: { ...SUIT, coat: "#1f2430", trim: "#5a5a62", hair: "parted", hairColor: "#dcd7cc", mood: "angry", rightArm: 60, scale: 1.04 },
  // ---- Austrians ----
  wienerin: { ...DRESS, coat: "#c8704a", hat: "scarf", hatColor: "#f3d488", hair: "long", hairColor: "#6a4a2a", mood: "worried", rightArm: 40 },
  wiener: { ...COAT, coat: "#6a5a48", hat: "fedora", hatColor: "#4a3f34", hair: "none", mood: "worried", rightArm: 40 },
  kid: { outfit: "peasant", coat: "#d88a3a", trim: "#4a3426", hat: "none", hair: "parted", hairColor: "#a87a42", mood: "surprised", rightArm: 40, scale: 0.64 },
  girl: { ...DRESS, coat: "#4f8aa8", hair: "bob", hairColor: "#c8a05a", mood: "worried", rightArm: 30, scale: 0.7 },
  mother: { ...COAT, coat: "#7a4a5a", hat: "scarf", hatColor: "#d8c8b0", hair: "long", hairColor: "#8a7a62", mood: "worried", holdR: "papers", rightArm: 60 },
  farmer: { outfit: "peasant", coat: "#4f7a4a", trim: "#5a3a22", hat: "fedora", hatColor: "#3f5a3a", hair: "none", beard: "droopy", beardColor: "#8a6a42", mood: "calm", holdR: "hoe", rightArm: 30 },
  olah: { outfit: "peasant", coat: "#c8a24a", trim: "#26304a", hat: "fieldcap", hatColor: "#3a4a5a", hatStar: "none", hair: "none", mood: "angry", rightArm: 70, scale: 1.06 },
  striker: { outfit: "peasant", coat: "#8a3a34", trim: "#3a2f2a", hat: "fieldcap", hatColor: "#4a3a34", hatStar: "none", hair: "none", mood: "angry", rightArm: 120 },
  police: { ...OFF, boards: undefined, coat: "#3f5a7a", trim: "#26384f", hatColor: "#3f5a7a", hatBand: "#26384f", hatStar: "none", mood: "worried", rightArm: 40 },
  marek: { ...SUIT, coat: "#5a5f6a", trim: "#7a2a2a", hair: "fringe", hairColor: "#c9c4ba", beard: "moustache", beardColor: "#c9c4ba", mood: "calm", rightArm: 40 },
  feicht: { ...OFF, boards: undefined, coat: "#3f5a7a", trim: "#26384f", hat: "none", hair: "parted", hairColor: "#6a4a2a", mood: "calm", rightArm: 40 },
  son: { ...SUIT, coat: "#6a5a7a", trim: "#26508f", hair: "parted", hairColor: "#5a3a22", mood: "surprised", rightArm: 60 },
  press: { ...SUIT, coat: "#8a6a3a", trim: "#26304a", hat: "fedora", hatColor: "#8a6a3a", mood: "surprised", rightArm: 90 },
  bearer: { outfit: "labcoat", coat: "#f4f1e8", trim: RED, hat: "surgcap", hatColor: W, hair: "none", mood: "worried", rightArm: 30 },
  survivor: { ...COAT, coat: "#4a4a5a", hat: "none", hair: "western", hairColor: "#a8a094", mood: "stern", holdR: "papers", rightArm: 50 },
  vranitzky: { ...SUIT, coat: "#26304a", trim: "#a8332f", hair: "western", hairColor: "#9a948a", mood: "calm", rightArm: 50 },
  nazi: { outfit: "uniform", coat: "#a8743a", trim: "#7a4a22", hat: "peaked", hatColor: "#a8743a", hatBand: "#7a4a22", hatStar: "none", hair: "none", mood: "angry", rightArm: 60 },
  judge: { ...SUIT, outfit: "frock", coat: "#a8262c", trim: "#7a1a20", hat: "skullcap", hatColor: "#a8262c", hair: "none", mood: "angry", holdR: "papers", rightArm: 70 },
  prisoner: { outfit: "peasant", coat: "#9aa4b8", trim: "#5a6478", hat: "fieldcap", hatColor: "#8a94a8", hatStar: "none", hair: "none", mood: "worried", rightArm: 30 },
  reinhold: { ...COAT, coat: "#7a8278", hat: "steel", hatColor: "#5f6a62", hair: "none", mood: "worried", holdR: "rifle", rightArm: 18 },
  clerk: { ...SUIT, coat: "#5a5648", trim: "#7a2a2a", hair: "parted", hairColor: "#4a3a2a", glasses: true, mood: "worried", holdR: "papers", rightArm: 60 },
  // ---- the camps, Hungary, today ----
  ukr: { ...COAT, coat: "#6f6a78", hat: "scarf", hatColor: "#a86a4a", hair: "long", hairColor: "#6a4a2a", mood: "worried", rightArm: 40 },
  ukr2: { ...COAT, coat: "#7a6a5a", hat: "scarf", hatColor: "#5f7a8a", hair: "long", hairColor: "#3a2a1c", mood: "worried", rightArm: 40 },
  nagy: { ...SUIT, coat: "#4a4038", trim: "#477050", hat: "fedora", hatColor: "#4a4038", beard: "moustache", beardColor: "#6a5a4a", glasses: true, mood: "worried", rightArm: 60 },
  refugee: { ...COAT, coat: "#5f6a7a", hat: "scarf", hatColor: "#e8dcc0", hair: "long", hairColor: "#8a5a32", mood: "worried", holdR: "suitcase", rightArm: 16 },
  refugeem: { ...COAT, coat: "#4f4a44", hat: "fieldcap", hatColor: "#3f3a36", hatStar: "none", hair: "none", mood: "worried", holdR: "sack", rightArm: 20 },
  now: { outfit: "peasant", coat: "#3f8ac8", trim: "#26304a", hat: "none", hair: "bob", hairColor: "#6a4a2a", mood: "happy", rightArm: 40 },
  now2: { ...SUIT, coat: "#e0a83a", trim: "#26508f", hair: "parted", hairColor: "#3a2a1c", mood: "calm", rightArm: 40 },
  historian: { ...SUIT, coat: "#6a7a5a", trim: "#26508f", hair: "western", hairColor: "#a89a86", glasses: true, mood: "calm", holdR: "papers", rightArm: 60 },
};
