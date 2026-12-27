// 16 Baltic Fleet — the cast in the Bean style (src/kit/Bean.tsx). One object per character so every part reuses
// exactly the same looks. Who someone is shows through headwear + garment + one colour:
// Russian navy = navy-blue tunic, WHITE-topped peaked cap (summer) / sailors in white "beskoz" caps + striped collars;
// Japanese navy = dark tunic, dark cap with a gold band / sailors in dark caps; Hull fishermen = yellow oilskins +
// sou'westers; 1905 civilians = suits, fedoras; the Tsar = gold-trimmed uniform.
import type { BeanProps } from "../../kit/Bean";
import { P } from "../../branding/art";

type Look = Omit<BeanProps, "x" | "y">;
const RUO = { outfit: "uniform" as const, coat: "#1f2a4a", trim: P.gold, hat: "peaked" as const, hatColor: "#fbfaf6", hatBand: "#141414", hatStar: "#e3b54a", boards: "#e3b54a" };
const JPO = { outfit: "uniform" as const, coat: "#1b1f2e", trim: P.gold, hat: "peaked" as const, hatColor: "#1b1f2e", hatBand: P.gold, hatStar: P.gold, boards: "#e3b54a" };
const RUS = { outfit: "sailor" as const, coat: "#1f2a5a", trim: "#2a55b8", hat: "beskoz" as const, hatColor: "#fbfaf6", hatBand: P.gold };
const JPS = { outfit: "sailor" as const, coat: "#1b1f2e", trim: "#1b1f2e", hat: "beskoz" as const, hatColor: "#1b1f2e", hatBand: P.gold };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- the Russian fleet ----
  rozh: { name: "Zinovy Rozhestvensky", role: "Admiral · Second Pacific Squadron", ...RUO, hair: "none", beard: "captain", beardColor: "#4a3a30", mood: "stern", glass: "chest", leftArm: 16, rightArm: 30, scale: 1.06 },
  politovsky: { name: "Eugene Politovsky", role: "ship's engineer · Suvorov", ...RUO, trim: "#c9c2b6", boards: "#d3d8de", hair: "parted", hairColor: "#5a3a22", beard: "moustache", beardColor: "#5a3a22", mood: "worried", holdR: "papers", rightArm: 42, scale: 0.98 },
  folk: { name: "Dmitry von Fölkersahm", role: "Rear admiral · Oslyabya", ...RUO, hair: "none", beard: "captain", beardColor: "#b9b2a6", mood: "worried", holdR: "cane", rightArm: 25 },
  nebogatov: { name: "Nikolai Nebogatov", role: "Rear admiral · Third Squadron", ...RUO, hair: "none", beard: "captain", beardColor: "#f0ece4", mood: "worried", holdR: "papers", rightArm: 30, scale: 0.96 },
  makarov: { name: "Stepan Makarov", role: "Vice admiral · Port Arthur", ...RUO, hatColor: "#1f2a4a", hair: "none", beard: "captainLong", beardColor: "#a8845a", mood: "happy", rightArm: 110 },
  vitgeft: { name: "Wilgelm Vitgeft", role: "Rear admiral · Yellow Sea", ...RUO, hatColor: "#1f2a4a", hair: "none", beard: "captain", beardColor: "#6a6a6a", mood: "worried", leftArm: 20, holdR: "scroll", rightArm: 40 },
  ruSailor: { name: "Russian sailor", role: "conscript", ...RUS, hair: "none", mood: "worried", holdR: "shovel", rightArm: 68 },
  stoker: { name: "Coaling party", role: "sailors as coal carriers", ...RUS, coat: "#2a2a34", hatColor: "#c9c9cc", hair: "none", mood: "angry", holdL: "sack", leftArm: 122 },
  gunner: { name: "Gunner", role: "untrained", ...RUS, hair: "none", mood: "surprised", leftArm: 80, rightArm: 80 },
  priboy: { name: "Novikov-Priboy", role: "steward · Oryol", ...RUS, hair: "none", beard: "moustache", beardColor: "#5a3a22", mood: "calm", holdR: "book", rightArm: 50 },
  // ---- Japan ----
  togo: { name: "Togo Heihachiro", role: "Admiral · Combined Fleet", ...JPO, hair: "none", beard: "captain", beardColor: "#5a544e", mood: "calm", glass: "chest", holdL: "gunto", leftArm: 26, scale: 0.94 },
  narukawa: { name: "Narukawa Hakaru", role: "Captain · Shinano Maru", ...JPO, hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "surprised", glass: "eyes" },
  operator: { name: "Wireless operator", role: "Type 36 set", ...JPS, hair: "none", mood: "stern", leftArm: 60, rightArm: 60 },
  jpSailor: { name: "Japanese gunner", role: "gun crew · Mikasa", ...JPS, hair: "none", mood: "stern", holdR: "shell", rightArm: 62 },
  kimura: { name: "Kimura Shunkichi", role: "wireless engineer", ...JPO, hatColor: "#1b1f2e", hair: "parted", hairColor: "#1f1a17", glasses: true, mood: "calm", holdR: "papers", rightArm: 50 },
  jpSoldier: { name: "Japanese soldier", role: "Port Arthur siege", outfit: "uniform", coat: "#24283a", trim: "#e3b54a", hat: "fieldcap", hatColor: "#24283a", hatStar: "#e3b54a", hair: "none", mood: "stern", holdR: "rifle", rightArm: 15 },
  nogi: { name: "Nogi Maresuke", role: "General · Port Arthur siege", outfit: "uniform", coat: "#24283a", trim: P.gold, boards: "#e3b54a", hat: "peaked", hatColor: "#24283a", hatBand: P.crimson, hatStar: P.gold, hair: "none", beard: "captain", beardColor: "#f0ece4", mood: "stern", holdR: "sword", rightArm: 30 },
  // ---- emperors, money, diplomats ----
  nicholas: { name: "Tsar Nicholas II", role: "St Petersburg", outfit: "uniform", coat: "#1f2a4a", trim: P.gold, hat: "peaked", hatColor: "#fbfaf6", hatBand: "#141414", hatStar: P.gold, hair: "parted", hairColor: "#6a4a2a", boards: "#e3b54a", beard: "captain", beardColor: "#8a5f36", mood: "calm", holdR: "papers", rightArm: 40 },
  kaiser: { name: "Kaiser Wilhelm II", role: "Berlin", outfit: "uniform", coat: "#3a4a6a", trim: P.gold, hat: "pickel", hair: "none", beard: "moustache", beardColor: "#6a5a4a", mood: "smug", leftArm: 20 },
  ballin: { name: "Albert Ballin", role: "Hamburg-America Line", outfit: "suit", coat: "#2a2a34", trim: "#fbfaf6", hat: "fedora", hatColor: "#2a2a34", hair: "none", beard: "moustache", beardColor: "#3a3a3a", mood: "smug", holdR: "papers", rightArm: 50 },
  witte: { name: "Sergei Witte", role: "peace delegate · 1905", outfit: "suit", coat: "#1f1d22", trim: "#fbfaf6", hair: "none", beard: "captain", beardColor: "#8a7a6a", mood: "smug", holdR: "papers", rightArm: 50 },
  komura: { name: "Komura Jutaro", role: "peace delegate · 1905", outfit: "suit", coat: "#2a2a34", trim: "#fbfaf6", hair: "parted", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "stern", holdR: "papers", rightArm: 50 },
  roosevelt: { name: "Theodore Roosevelt", role: "invited both sides to talk", outfit: "suit", coat: "#3a3a46", trim: "#fbfaf6", hair: "parted", hairColor: "#6a4a2a", glasses: true, beard: "moustache", beardColor: "#6a4a2a", mood: "happy", leftArm: 20, rightArm: 70 },
  // ---- the people ----
  fisher: { name: "Hull fisherman", role: "Dogger Bank", outfit: "peasant", coat: "#f0c231", trim: "#c9a02a", hat: "souwester", hatColor: "#f0c231", hair: "none", beard: "captain", beardColor: "#8a5f36", mood: "surprised", holdR: "lantern", rightArm: 120 },
  fisher2: { name: "Trawlerman", role: "Gamecock fleet · Hull", outfit: "peasant", coat: "#3a4a5a", trim: "#f0c231", hat: "souwester", hatColor: "#f0c231", hair: "none", mood: "worried", holdR: "fish", rightArm: 40 },
  hullWife: { name: "Fisherman's wife", role: "Hessle Road · Hull", outfit: "dress", coat: "#2f5f7a", trim: "#e9d8b0", hat: "scarf", hatColor: "#b8433a", hair: "long", hairColor: "#8a4a22", mood: "worried", holdR: "lantern", rightArm: 60 },
  wife: { name: "Mrs Politovsky", role: "St Petersburg", outfit: "dress", coat: "#5a3a6a", trim: "#e9d8b0", hair: "bun", hairColor: "#5a3a22", mood: "worried", holdR: "papers", rightArm: 50 },
  worker: { name: "Worker", role: "Bloody Sunday", outfit: "peasant", coat: "#5a4a3a", trim: "#2a211b", hat: "fedora", hatColor: "#3a3026", hair: "none", beard: "captain", beardColor: "#6a452a", mood: "worried", holdR: "papers", rightArm: 60 },
  guard: { name: "Imperial Guard", role: "22 January 1905", outfit: "greatcoat", coat: "#4a4a52", trim: P.crimson, hat: "peaked", hatColor: "#4a4a52", hatBand: P.crimson, hatStar: P.gold, hair: "none", beard: "moustache", beardColor: "#3a3026", mood: "stern", holdR: "rifle", rightArm: 15 },
  mutineer: { name: "Potemkin sailor", role: "June 1905", ...RUS, hair: "none", beard: "moustache", beardColor: "#3a3026", mood: "angry", holdR: "rifle", rightArm: 15, leftArm: 150 },
};
