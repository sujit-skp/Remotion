// 1.1 Norway — the cast in the Bean style. Norwegians = warm knitwear and town coats; red hats stay the brightest thing in the film;
// Germans = grey-green; Quisling's people = dark blue-black; Norwegian police = navy. Hair and faces of real people follow photographs where a
// photograph was found; people without one (Petter, Borghild, Edith, the children …) are drawn freely.
import type { BeanProps } from "../../kit/Bean";
type Look = Omit<BeanProps, "x" | "y">;
const W = "#fbfaf6", GOLD = "#e3b54a", DARK = "#3a2618", FAIR = "#d8ae5c", ASH = "#a8834a", GREY = "#c4beb2";
const SUIT = { outfit: "suit" as const, coat: "#26304a", trim: "#8a2a2a", hat: "none" as const, hair: "none" as const };
const DRESS = { outfit: "dress" as const, trim: W };
const COAT = { outfit: "greatcoat" as const, coat: "#6a4a34" };
const WORK = { outfit: "peasant" as const, hat: "none" as const, hair: "none" as const };
const WEHR = { outfit: "greatcoat" as const, coat: "#7a867a", hat: "steel" as const, hatColor: "#5f6a62", hair: "none" as const };
const OFF = { outfit: "uniform" as const, hat: "peaked" as const, hatStar: "none", hair: "none" as const };
const POL = { ...OFF, coat: "#26365a", trim: "#1b2744", hatColor: "#26365a", hatBand: "#1b2744" };
export const CAST: Record<string, Look & { scale?: number }> = {
  // ---- Ruth and Gunvor ----
  ruth: { ...DRESS, coat: "#3f7f8f", trim: "#f7e8c6", hair: "bob", hairColor: DARK, mood: "calm", holdR: "pen", rightArm: 50 },
  ruthcoat: { ...COAT, coat: "#9a6238", hat: "beret", hatColor: "#3a3040", hatStar: "none", hair: "bob", hairColor: DARK, mood: "worried", holdR: "suitcase", rightArm: 16 },
  ruthgirl: { ...DRESS, coat: "#c8704a", hair: "bob", hairColor: DARK, mood: "worried", rightArm: 30, scale: 0.92 },
  gunvor: { ...DRESS, coat: "#8a5a86", trim: "#f3d488", hair: "parted", hairColor: FAIR, mood: "happy", holdR: "book", rightArm: 60 },
  gunvorold: { ...DRESS, coat: "#5a5a7a", hair: "parted", hairColor: GREY, glasses: true, mood: "calm", holdR: "book", rightArm: 60 },
  vigeland: { ...SUIT, outfit: "labcoat", coat: "#e6dcc4", trim: "#8a7a5a", hat: "fedora", hatColor: "#4a3f34", beard: "moustache", beardColor: GREY, mood: "stern", holdR: "hammer", rightArm: 90 },
  // ---- Petter ----
  petter: { ...SUIT, coat: "#5a6470", trim: "#26508f", hair: "western", hairColor: "#4a3a2a", mood: "calm", holdR: "papers", rightArm: 50 },
  pettercell: { ...WORK, coat: "#9aa0a4", trim: "#5f666c", hair: "western", hairColor: "#4a3a2a", mood: "worried", rightArm: 70 },
  bergliot: { ...DRESS, coat: "#a85a4a", trim: "#f7e8c6", hair: "bun", hairColor: ASH, mood: "worried", rightArm: 40 },
  // ---- kings and bosses ----
  haakon: { ...OFF, coat: "#3a4a3f", trim: GOLD, boards: GOLD, hatColor: "#3a4a3f", hatBand: "#26332b", beard: "moustache", beardColor: "#4f4238", mood: "stern", rightArm: 40, scale: 1.14 },
  olav: { ...OFF, coat: "#7a7448", trim: "#5f5a36", boards: GOLD, hatColor: "#7a7448", hatBand: "#5f5a36", mood: "happy", rightArm: 130, scale: 1.05 },
  quisling: { ...SUIT, coat: "#23283a", trim: "#8a7a3a", hair: "parted", hairColor: "#c8a86a", mood: "smug", holdR: "papers", rightArm: 60, scale: 1.06 },
  quislinguni: { ...OFF, coat: "#23283a", trim: GOLD, hatColor: "#23283a", hatBand: "#8a2a2a", mood: "smug", rightArm: 60, scale: 1.06 },
  terboven: { ...OFF, coat: "#8a7a4a", trim: "#8a2a2a", hat: "none", hair: "parted", hairColor: "#2a1f18", glasses: true, mood: "angry", rightArm: 70, scale: 0.98 },
  envoy: { ...SUIT, coat: "#4a4f58", trim: "#26303f", hat: "fedora", hatColor: "#2f343c", mood: "stern", holdR: "papers", rightArm: 60 },
  stoltenberg: { ...SUIT, coat: "#26282f", trim: "#5a6a8a", hair: "parted", hairColor: "#6a5f54", mood: "worried", holdR: "papers", rightArm: 50, scale: 1.05 },
  // ---- Germans ----
  wehr: { ...WEHR, mood: "stern", holdR: "rifle", rightArm: 18 },
  wehrboy: { ...OFF, coat: "#7a867a", trim: "#3a4a3f", hat: "fieldcap", hatColor: "#6a766a", mood: "happy", rightArm: 60 },
  offizier: { ...OFF, coat: "#6f7c70", trim: "#3a4a3f", boards: "#c4c8cc", hatColor: "#6f7c70", hatBand: "#3a4a3f", mood: "stern", rightArm: 60, scale: 1.05 },
  gestapo: { ...COAT, coat: "#2a2a30", hat: "fedora", hatColor: "#1f1f25", hair: "none", mood: "angry", rightArm: 60, scale: 1.05 },
  // ---- Norwegian police ----
  police: { ...POL, mood: "stern", rightArm: 40, scale: 1.08 },
  police2: { ...POL, coat: "#2c3f66", beard: "moustache", beardColor: ASH, mood: "worried", holdR: "papers", rightArm: 60, scale: 1.08 },
  rod: { ...POL, mood: "calm", holdR: "clipboard", rightArm: 60 },
  rodtrial: { ...SUIT, coat: "#4a5058", trim: "#26365a", hair: "parted", hairColor: ASH, mood: "calm", rightArm: 30 },
  eilifsen: { ...POL, coat: "#2c3f66", hat: "none", hair: "western", hairColor: ASH, mood: "stern", rightArm: 120, scale: 1.05 },
  // ---- people who opened a door ----
  sigrid: { ...DRESS, coat: "#4f6a8a", trim: "#f7e8c6", hair: "bun", hairColor: GREY, mood: "stern", holdR: "papers", rightArm: 60 },
  nina: { ...DRESS, coat: "#2f7a5a", hair: "curly", hairColor: DARK, mood: "worried", rightArm: 60 },
  waal: { ...COAT, coat: "#c8a24a", hat: "beret", hatColor: "#8a3a34", hatStar: "none", hair: "bob", hairColor: "#6a4a2e", glasses: true, mood: "stern", holdR: "suitcase", rightArm: 16 },
  gerda: { ...DRESS, coat: "#c86a52", hat: "scarf", hatColor: "#f3d488", hair: "long", hairColor: ASH, mood: "worried", rightArm: 90 },
  solvang: { ...COAT, coat: "#3f5a4a", hat: "peaked", hatColor: "#33483c", hatBand: "#26362d", hatStar: "none", hair: "none", mood: "sly", rightArm: 60 },
  rauken: { ...WORK, coat: "#7a5a3a", trim: "#3a2f2a", hat: "fur", hatColor: "#6a4a30", beard: "captain", beardColor: "#8a6a42", mood: "calm", holdR: "lantern", rightArm: 60 },
  driver: { ...COAT, coat: "#4a4a52", hat: "peaked", hatColor: "#3a3a42", hatBand: "#26262c", hatStar: "none", hair: "none", mood: "worried", rightArm: 40 },
  lise: { ...DRESS, coat: "#7a4a8a", trim: "#f3d488", hair: "curly", hairColor: FAIR, mood: "sly", rightArm: 60 },
  wanda: { ...COAT, coat: "#3f6fa8", hat: "scarf", hatColor: "#f3d488", hair: "long", hairColor: FAIR, mood: "stern", rightArm: 60 },
  brother: { ...WORK, coat: "#a8713a", trim: "#3a2f2a", hat: "fieldcap", hatColor: "#4a5a6a", hatStar: "none", mood: "worried", rightArm: 30, scale: 0.72 },
  herman: { ...SUIT, coat: "#8a7f9a", trim: "#5a3a4a", hair: "curly", hairColor: DARK, mood: "calm", rightArm: 50 },
  hermanold: { ...SUIT, coat: "#6a6f7a", trim: "#5a3a4a", hair: "fringe", hairColor: GREY, glasses: true, mood: "calm", holdR: "book", rightArm: 60 },
  prisoner: { ...WORK, coat: "#a8aaa4", trim: "#6a6c68", hat: "fieldcap", hatColor: "#8a8c86", hatStar: "none", mood: "worried", rightArm: 20 },
  // ---- resistance and sea ----
  gunnar: { ...SUIT, coat: "#8a7250", trim: "#3f5a7a", hair: "parted", hairColor: ASH, mood: "calm", rightArm: 60 },
  agent: { ...WORK, coat: "#5a6a4a", trim: "#33402b", hat: "beret", hatColor: "#33402b", hatStar: "none", mood: "sly", holdR: "suitcase", rightArm: 16 },
  skipper: { ...COAT, coat: "#e8b43a", hat: "souwester", hatColor: "#e8b43a", beard: "captain", beardColor: ASH, mood: "stern", rightArm: 60 },
  fisher: { ...WORK, coat: "#3f5f86", trim: "#26303f", hat: "fieldcap", hatColor: "#26303f", hatStar: "none", beard: "moustache", beardColor: GREY, mood: "worried", holdR: "fish", rightArm: 30 },
  hansteen: { ...SUIT, coat: "#4f4a5a", trim: "#8a2a2a", hair: "western", hairColor: DARK, mood: "stern", rightArm: 50 },
  wickstrom: { ...WORK, coat: "#3f6a9a", trim: "#26303f", hair: "western", hairColor: FAIR, mood: "stern", rightArm: 110 },
  apprentice: { ...WORK, coat: "#6a8aa8", trim: "#3a3f4a", hat: "fieldcap", hatColor: "#4a5a6a", hatStar: "none", mood: "angry", holdR: "hammer", rightArm: 40, scale: 0.86 },
  worker: { ...WORK, coat: "#5f6f86", trim: "#33393f", hat: "fieldcap", hatColor: "#3a4450", hatStar: "none", beard: "moustache", beardColor: "#6a4a2a", mood: "angry", rightArm: 30 },
  teacher: { ...SUIT, coat: "#7a5a3a", trim: "#2f6a4a", hair: "fringe", hairColor: "#8a6a42", glasses: true, mood: "stern", holdR: "pen", rightArm: 50 },
  student: { ...SUIT, coat: "#3a5a8a", trim: "#d8a83a", hair: "western", hairColor: FAIR, mood: "sly", holdR: "book", rightArm: 60 },
  studentw: { ...DRESS, coat: "#b8494a", hair: "bob", hairColor: FAIR, mood: "sly", holdR: "book", rightArm: 60 },
  // ---- ordinary life ----
  redgirl: { ...COAT, coat: "#4a4f5a", hat: "nisselue", hair: "long", hairColor: FAIR, mood: "calm", rightArm: 30, scale: 0.9 },
  redman: { ...COAT, coat: "#5a5f6a", hat: "nisselue", hair: "none", beard: "moustache", beardColor: ASH, mood: "sly", rightArm: 30 },
  redman2: { ...COAT, coat: "#6a5a4a", hat: "nisselue", hair: "none", glasses: true, mood: "happy", rightArm: 40 },
  nslady: { ...COAT, coat: "#4a3a5a", hat: "beret", hatColor: "#2f2440", hatStar: "none", hair: "bun", hairColor: "#6a4a2a", mood: "angry", rightArm: 110 },
  artist: { ...WORK, coat: "#e0c48a", trim: "#4a5a6a", hair: "curly", hairColor: "#6a4a2a", glasses: true, mood: "sly", holdR: "brush", rightArm: 90 },
  vigdis: { ...DRESS, coat: "#d8843a", trim: "#f7e8c6", hair: "bun", hairColor: FAIR, mood: "surprised", rightArm: 50 },
  housewife: { ...COAT, coat: "#a8604a", hat: "scarf", hatColor: "#8fb4a0", hair: "long", hairColor: ASH, mood: "worried", holdR: "papers", rightArm: 40 },
  borghild: { ...COAT, coat: "#3f7a8a", hat: "beret", hatColor: "#26505f", hatStar: "none", hair: "bob", hairColor: "#7a5230", mood: "stern", holdR: "clipboard", rightArm: 60 },
  gentleman: { ...COAT, coat: "#4a4a42", hat: "fedora", hatColor: "#33332d", beard: "moustache", beardColor: GREY, mood: "stern", holdR: "cane", rightArm: 20 },
  pigman: { ...SUIT, coat: "#4f5a6a", trim: "#8a2a2a", hat: "fedora", hatColor: "#3a424e", mood: "happy", rightArm: 50 },
  cook: { ...DRESS, coat: "#e8c060", trim: W, hair: "bun", hairColor: ASH, mood: "worried", rightArm: 60 },
  kid: { ...WORK, coat: "#d88a3a", trim: "#4a3426", hair: "parted", hairColor: FAIR, mood: "surprised", rightArm: 40, scale: 0.64 },
  girl: { ...DRESS, coat: "#4f8aa8", hair: "bob", hairColor: "#c8a05a", mood: "worried", rightArm: 30, scale: 0.7 },
  hidden: { ...COAT, coat: "#7a5a86", hat: "none", hair: "curly", hairColor: DARK, mood: "worried", rightArm: 30, scale: 0.68 },
  hidden2: { ...COAT, coat: "#3f7a6a", hat: "beret", hatColor: "#2f5a4f", hatStar: "none", hair: "bob", hairColor: "#5a3a22", mood: "worried", rightArm: 30, scale: 0.6 },
  dancer: { ...DRESS, coat: "#d85a6a", hair: "long", hairColor: FAIR, mood: "happy", leftArm: 90, rightArm: 110 },
  dancerm: { ...WORK, coat: "#3f7a5a", trim: "#33393f", hair: "western", hairColor: ASH, mood: "happy", leftArm: 110, rightArm: 90 },
  girlfriend: { ...DRESS, coat: "#e0a0a8", trim: W, hair: "long", hairColor: FAIR, mood: "happy", rightArm: 60 },
  cropped: { ...DRESS, coat: "#b88a90", trim: "#d8ccc0", hair: "shorn", hairColor: FAIR, mood: "worried", rightArm: 20 },
  // ---- the north ----
  edith: { ...COAT, coat: "#c8503f", hat: "hood", hatColor: "#e8d8b8", hair: "none", mood: "surprised", rightArm: 40, scale: 0.66 },
  edithold: { ...DRESS, coat: "#6f86a8", hair: "curly", hairColor: "#e6e0d4", glasses: true, mood: "happy", rightArm: 60, scale: 0.94 },
  northma: { ...COAT, coat: "#5a6a8a", hat: "scarf", hatColor: "#c8503f", hair: "long", hairColor: ASH, mood: "worried", rightArm: 60 },
  northpa: { ...COAT, coat: "#6a5240", hat: "fur", hatColor: "#4a3626", beard: "captain", beardColor: "#7a5230", mood: "stern", holdR: "sack", rightArm: 125 },
  // ---- peace and after ----
  reporter: { ...OFF, coat: "#a8905a", trim: "#8a7444", hatColor: "#a8905a", hatBand: "#8a7444", mood: "happy", rightArm: 140 },
  milorg: { ...WORK, coat: "#8a7f5a", trim: "#4a4434", hat: "fieldcap", hatColor: "#6a6244", hatStar: "none", mood: "happy", holdR: "smg", rightArm: 40 },
  synni: { ...DRESS, coat: "#5f8fc0", trim: W, hair: "long", hairColor: ASH, mood: "worried", rightArm: 60 },
  grandma: { ...COAT, coat: "#5a4a5a", hat: "scarf", hatColor: "#4a5a7a", hair: "long", hairColor: GREY, mood: "stern", rightArm: 60, scale: 0.94 },
  frida: { ...DRESS, coat: "#fdfbf2", trim: GOLD, hair: "curly", hairColor: "#9a3a22", mood: "happy", rightArm: 120 },
  judge: { ...SUIT, outfit: "gown", coat: "#22222a", trim: "#5a5a66", hair: "fringe", hairColor: GREY, glasses: true, mood: "stern", rightArm: 50 },
  walker: { ...SUIT, coat: "#4f8ac0", trim: W, hair: "parted", hairColor: ASH, mood: "calm", rightArm: 50 },
};
