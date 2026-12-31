// 003 Finland — the cast in the Bean style. Blue and grey = Finland, red and olive = the Soviet Union. Hair, moustaches and glasses of
// real people follow their photographs in media/images/archive. Red Army shoulder boards appear only from 1943 on (they came back that year).
import type { BeanProps } from "../../kit/Bean";
import type { FlagKey } from "./props";
type Look = Omit<BeanProps, "x" | "y"> & { flag?: FlagKey };
const W = "#fbfaf6", OL = "#8a8a5a", FG = "#8b98a8", RED = "#c8262c";
const SUIT = { outfit: "suit" as const, coat: "#26304a", trim: "#8a2a2a", hat: "none" as const, hair: "none" as const };
const PARTY = { outfit: "uniform" as const, coat: "#7d8468", trim: "#6a7156", hair: "western" as const, hat: "none" as const }; // Soviet party tunic
const MARSHAL = { outfit: "uniform" as const, coat: OL, trim: RED, hair: "none" as const, hat: "none" as const };
const FIN = { outfit: "uniform" as const, coat: FG, trim: "#2a5aa8", hair: "none" as const, hat: "finncap" as const, hatColor: "#7f8c9c" };
const RKKA39 = { outfit: "greatcoat" as const, coat: "#a08a62", hat: "budenovka" as const, hatColor: "#a08a62", hair: "none" as const };
const RKKA44 = { outfit: "soviet" as const, coat: "#8f8f55", trim: "#c8a24a", hat: "pilotka" as const, hatColor: "#7f8048", hair: "none" as const };
const SNOW = { outfit: "greatcoat" as const, coat: "#f7f9fd", hat: "hood" as const, hatColor: "#fbfcff", hair: "none" as const };
const DRESS = { outfit: "dress" as const, trim: W };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- Moscow and Leningrad ----
  stalin: { name: "Joseph Stalin", role: "1939–44", ...PARTY, coat: "#a8a48c", trim: "#8f8b74", hairColor: "#2a2420", beard: "moustache", beardColor: "#2a2420", mood: "sly", rightArm: 60 },
  stalin48: { name: "Stalin, 1948", role: "with a glass", ...PARTY, coat: "#a8a48c", trim: RED, boards: "#e3b54a", hairColor: "#a8a29a", beard: "moustache", beardColor: "#8a847a", mood: "smug", holdR: "glass", rightArm: 110 },
  molotov: { name: "Vyacheslav Molotov", role: "foreign minister", ...SUIT, coat: "#2a2c36", trim: "#5a5f72", hair: "western", hairColor: "#4a4038", glasses: true, beard: "moustache", beardColor: "#4a4038", mood: "stern", holdR: "papers", rightArm: 60 },
  zhdanov: { name: "Andrei Zhdanov", role: "Leningrad boss · 1939–40", ...PARTY, coat: "#4f6a5a", trim: "#3f5648", hairColor: "#1f1a18", beard: "moustache", beardColor: "#1f1a18", mood: "smug", holdR: "scroll", rightArm: 60, scale: 1.04 },
  zhdanov44: { name: "Zhdanov, 1944", role: "Control Commission", ...MARSHAL, coat: "#7f8a5a", boards: "#e3b54a", hair: "western", hairColor: "#2a2420", beard: "moustache", beardColor: "#2a2420", mood: "smug", rightArm: 135, scale: 1.06 },
  kuusinen: { name: "Otto Ville Kuusinen", role: "the man on the shelf", ...SUIT, coat: "#4a4a5e", trim: RED, hair: "fringe", hairColor: "#8a8074", mood: "sly", holdR: "suitcase", rightArm: 18, scale: 0.94 },
  voroshilov: { name: "Kliment Voroshilov", role: "defense minister · 1939", ...MARSHAL, hair: "western", hairColor: "#8a7a68", beard: "none", mood: "angry", rightArm: 95 },
  shaposhnikov: { name: "Boris Shaposhnikov", role: "chief of the general staff", ...MARSHAL, coat: "#7f8460", hair: "parted", hairColor: "#2a2420", mood: "worried", holdR: "scroll", rightArm: 60 },
  meretskov: { name: "Kirill Meretskov", role: "“two weeks at most”", ...MARSHAL, hair: "western", hairColor: "#3a2f26", mood: "happy", rightArm: 60, scale: 1.04 },
  timoshenko: { name: "Semyon Timoshenko", role: "the hammer · 1940", ...MARSHAL, mood: "stern", rightArm: 90, scale: 1.08 },
  lenin: { name: "Vladimir Lenin", role: "1917", ...SUIT, coat: "#3a342e", trim: RED, hair: "fringe", hairColor: "#8a5a32", beard: "goatee", beardColor: "#8a5a32", mood: "sly", holdR: "pen", rightArm: 60, scale: 0.94 },
  shostakovich: { name: "Dmitri Shostakovich", role: "composer, aged 33 · 1939", ...SUIT, coat: "#3f4a6a", trim: "#8a2a2a", hair: "parted", hairColor: "#3a2a1e", glasses: true, mood: "worried", holdR: "pen", rightArm: 60, scale: 0.97 },
  shosta48: { name: "Shostakovich, 1948", role: "being told how to write music", ...SUIT, coat: "#3a3f52", hair: "parted", hairColor: "#3a2a1e", glasses: true, mood: "stern", rightArm: 14, scale: 0.97 },
  khrushchev: { name: "Nikita Khrushchev", role: "1961", ...SUIT, coat: "#7a7a80", trim: RED, hair: "fringe", hairColor: "#d8d2c8", mood: "happy", rightArm: 80, scale: 0.94 },
  official: { name: "Soviet official", role: "1939–45", ...SUIT, coat: "#5a5648", trim: RED, hat: "fedora", hatColor: "#4a463a", mood: "surprised", holdR: "clipboard", rightArm: 60 },
  // ---- the Red Army ----
  red39: { name: "Red Army soldier", role: "1939", ...RKKA39, mood: "worried", holdR: "rifle", rightArm: 18 },
  band39: { name: "Bandsman, 44th Division", role: "Raate Road · 1940", ...RKKA39, mood: "worried", holdR: "trumpet", rightArm: 62 },
  vinogradov: { name: "Division commander", role: "44th Division · 1940", outfit: "greatcoat", coat: "#8a8468", hat: "peaked", hatColor: "#8a8468", hatBand: RED, hatStar: RED, hair: "none", mood: "worried", rightArm: 60 },
  pilot: { name: "Soviet bomber pilot", role: "1939 · 1944", outfit: "uniform", coat: "#4a5a86", trim: "#8fc3ea", hat: "peaked", hatColor: "#4a5a86", hatBand: "#8fc3ea", hatStar: RED, hair: "none", mood: "smug", glass: "chest", rightArm: 40 },
  red44: { name: "Red Army soldier", role: "1944", ...RKKA44, mood: "stern", holdR: "smg", rightArm: 40 },
  gunner44: { name: "Red Army gunner", role: "1944", ...RKKA44, hat: "steel", hatColor: "#5f6b3a", hatStar: RED, mood: "angry", holdR: "shell", rightArm: 60 },
  // ---- Helsinki ----
  paasikivi: { name: "J. K. Paasikivi", role: "aged 68–69 · 1939–40", ...SUIT, coat: "#3a3f4a", trim: "#26508f", hair: "parted", hairColor: "#a89a86", glasses: true, beard: "moustache", beardColor: "#9a8c78", mood: "stern", holdR: "suitcase", rightArm: 18, scale: 1.08 },
  paasikivi46: { name: "President Paasikivi", role: "1946–56", ...SUIT, coat: "#23262e", trim: "#26508f", hair: "western", hairColor: "#bdb8b0", glasses: true, mood: "stern", rightArm: 60, scale: 1.08 },
  tanner: { name: "Väinö Tanner", role: "minister · 1939", ...SUIT, coat: "#5a5a66", trim: "#8a2a2a", hair: "western", hairColor: "#8a7f72", beard: "moustache", beardColor: "#6a5f52", mood: "surprised", holdR: "papers", rightArm: 60 },
  erkko: { name: "Foreign minister", role: "sure of a bluff · 1939", ...SUIT, coat: "#2f4a7a", trim: "#e3b54a", hair: "parted", hairColor: "#3a2a1c", mood: "smug", rightArm: 95 },
  mannerheim: { name: "Gustaf Mannerheim", role: "marshal", ...FIN, trim: "#e3b54a", boards: "#e3b54a", hat: "pilotka", hatColor: "#4a5464", hatStar: "none", beard: "moustache", beardColor: "#2a2420", mood: "stern", rightArm: 60, scale: 1.14 },
  mannerheim18: { name: "Mannerheim, 1918", role: "general of the Whites", ...FIN, coat: "#8f9a8a", hat: "kalpak", hatColor: "#f3f1ea", beard: "moustache", beardColor: "#2a2420", mood: "stern", holdR: "sword", rightArm: 40, scale: 1.12 },
  kallio: { name: "Kyösti Kallio", role: "president, farmer", ...SUIT, coat: "#2a2c34", trim: "#4a5a7a", hair: "western", hairColor: "#b8b0a4", beard: "droopy", beardColor: "#efece4", mood: "worried", holdR: "pen", rightArm: 60 },
  ryti: { name: "Risto Ryti", role: "president 1940–44", ...SUIT, coat: "#26283a", trim: "#7a8aa8", hair: "fringe", hairColor: "#4a3f34", beard: "moustache", beardColor: "#4a3f34", mood: "worried", holdR: "pen", rightArm: 60 },
  wuolijoki: { name: "Hella Wuolijoki", role: "playwright · 1940", ...DRESS, coat: "#8a3a6a", hair: "bun", hairColor: "#4a3426", mood: "sly", holdR: "book", rightArm: 50 },
  kollontai: { name: "Alexandra Kollontai", role: "Soviet ambassador, Stockholm", ...DRESS, coat: "#3a3f5e", hair: "curly", hairColor: "#8a847a", mood: "smug", rightArm: 55 },
  leino: { name: "Yrjö Leino", role: "minister of the interior", ...SUIT, coat: "#3a3a48", trim: RED, hair: "western", hairColor: "#1f1a18", mood: "smug", holdR: "clipboard", rightArm: 60 },
  kekkonen: { name: "Urho Kekkonen", role: "president from 1956", ...SUIT, coat: "#3f5f8a", trim: "#e3b54a", glasses: true, mood: "smug", rightArm: 60, scale: 1.08 },
  communist: { name: "Finnish communist", role: "1944–48", ...SUIT, coat: "#7a4a3a", trim: RED, hat: "fieldcap", hatColor: "#5a4a3a", hatStar: RED, mood: "angry", rightArm: 120 },
  editor: { name: "Newspaper editor", role: "1960s–70s", ...SUIT, coat: "#8a6a3a", trim: "#26508f", hair: "curly", hairColor: "#6a4a2a", glasses: true, mood: "worried", holdR: "newspaper", rightArm: 60 },
  // ---- soldiers and people of Finland ----
  fin: { name: "Finnish soldier", role: "1939–44", ...FIN, mood: "stern", holdR: "rifle", rightArm: 18 },
  reservist: { name: "Finnish reservist", role: "own clothes, one badge · 1939", outfit: "peasant", coat: "#8a5a3a", trim: "#5a3a22", hat: "finncap", hatColor: "#7f8c9c", hair: "none", mood: "worried", holdR: "rifle", rightArm: 18 },
  ski: { name: "Finnish ski soldier", role: "Raate Road", ...SNOW, mood: "stern", holdR: "rifle", rightArm: 18 },
  hayha: { name: "Simo Häyhä", role: "farmer, 5 ft 3", ...SNOW, mood: "calm", holdR: "rifle", rightArm: 18, scale: 0.84 },
  bottler: { name: "Finn with a bottle", role: "December 1939", ...FIN, mood: "sly", holdR: "bottle", rightArm: 60 },
  guard: { name: "Guard of honor", role: "1940 · 1944", ...FIN, hat: "steel", hatColor: "#5f6b72", mood: "calm", holdR: "rifle", rightArm: 18 },
  bandFin: { name: "Finnish bandsman", role: "Helsinki station · 1940", ...FIN, mood: "worried", holdR: "trumpet", rightArm: 75 },
  farmer: { name: "Farmer", role: "a White in 1918", outfit: "peasant", coat: "#4a6a8a", trim: "#3a2a1c", hat: "fedora", hatColor: "#6a5a42", hair: "none", mood: "stern", holdR: "hoe", rightArm: 30 },
  worker: { name: "Worker", role: "a Red in 1918", outfit: "peasant", coat: "#a84a3a", trim: "#3a2a1c", hat: "fieldcap", hatColor: "#4a4038", hatStar: "none", hair: "none", mood: "angry", holdR: "hammer", rightArm: 60 },
  mother: { name: "Karelian mother", role: "leaving · 1940", ...DRESS, coat: "#3f6a8a", hat: "scarf", hatColor: "#c8322c", hair: "long", hairColor: "#c8a05a", mood: "worried", holdR: "sack", rightArm: 25 },
  child: { name: "Karelian child", role: "1940", outfit: "peasant", coat: "#c8843a", trim: "#5a3a22", hat: "fur", hatColor: "#26508f", hair: "none", mood: "worried", rightArm: 40, scale: 0.62 },
  villager: { name: "Russian villager", role: "East Karelia · 1941", ...DRESS, coat: "#6a5a7a", hat: "scarf", hatColor: "#d8c8a8", hair: "long", hairColor: "#8a6a4a", mood: "worried", rightArm: 25 },
  leningrader: { name: "Leningrader", role: "the siege winter", outfit: "greatcoat", coat: "#4a4a5a", hat: "scarf", hatColor: "#8a8478", hair: "long", hairColor: "#5a4a3a", mood: "worried", rightArm: 30 },
  journalist: { name: "Foreign reporter", role: "1939–40", ...SUIT, coat: "#a8895a", trim: "#8a2a2a", hat: "fedora", hatColor: "#8a6a42", mood: "surprised", holdR: "clipboard", rightArm: 60 },
  // ---- the neighbors and the visitors ----
  balt: { name: "Baltic president", role: "1939–40", ...SUIT, coat: "#3a4a5a", trim: "#e3b54a", hair: "western", hairColor: "#c9c4ba", beard: "goatee", beardColor: "#c9c4ba", mood: "worried", holdR: "pen", rightArm: 60 },
  swede: { name: "Swedish minister", role: "1940", ...SUIT, coat: "#2f5a8a", trim: "#fecc02", hair: "parted", hairColor: "#c8a05a", mood: "worried", rightArm: 95 },
  british: { name: "British general", role: "a plan · 1940", outfit: "uniform", coat: "#a08a5a", trim: RED, hat: "peaked", hatColor: "#a08a5a", hatBand: RED, hatStar: "none", hair: "none", beard: "moustache", beardColor: "#8a5a32", mood: "smug", holdR: "scroll", rightArm: 60 },
  lee: { name: "Christopher Lee", role: "volunteer, aged 17 · 1940", outfit: "greatcoat", coat: "#f0f3f8", hat: "none", hair: "parted", hairColor: "#1f1a18", mood: "happy", rightArm: 80, scale: 1.14 },
  ribbentrop: { name: "Joachim von Ribbentrop", role: "Hitler’s foreign minister", ...SUIT, coat: "#3a3d42", trim: "#8a8f96", hair: "western", hairColor: "#8a7a62", mood: "smug", holdR: "papers", rightArm: 60 },
  hitler: { name: "Adolf Hitler", role: "1941–44", outfit: "uniform", coat: "#8a7a5e", trim: "#6a5c44", hat: "none", hair: "parted", hairColor: "#1f1a18", beard: "toothbrush", beardColor: "#1f1a18", mood: "angry", rightArm: 20, scale: 0.97 },
  // ---- 1952 to 2023 ----
  nurmi: { name: "Paavo Nurmi", role: "with the torch · 1952", outfit: "peasant", coat: "#2f4f8a", trim: "#fbfaf6", hat: "none", hair: "fringe", hairColor: "#5a4632", mood: "stern", holdR: "torch", rightArm: 140 },
  athlete: { name: "Soviet athlete", role: "Helsinki 1952", ...SUIT, coat: "#f4f1e8", trim: RED, hair: "western", hairColor: "#c8a05a", mood: "happy", flag: "su", rightArm: 60 },
  athleteW: { name: "Soviet athlete", role: "Helsinki 1952", ...DRESS, coat: "#f4f1e8", trim: RED, hair: "bob", hairColor: "#8a5a32", mood: "happy", rightArm: 130 },
  javelin: { name: "Finnish spectator", role: "Helsinki 1952", ...SUIT, coat: "#c8a24a", trim: "#26508f", hat: "fedora", hatColor: "#8a6a42", mood: "happy", rightArm: 150 },
  engine: { name: "Engine driver", role: "Vainikkala · Porkkala", outfit: "peasant", coat: "#2f4a7a", trim: "#e3b54a", hat: "fieldcap", hatColor: "#26304a", hatStar: "none", hair: "none", beard: "moustache", beardColor: "#6a4a2a", mood: "happy", rightArm: 130 },
  passenger: { name: "Train passenger", role: "Porkkala · 1940s–50s", ...DRESS, coat: "#b8604a", hat: "none", hair: "bob", hairColor: "#5a3a22", mood: "surprised", rightArm: 40 },
  estonian: { name: "Estonian viewer", role: "Tallinn · 1970s", ...SUIT, coat: "#6a8a5a", trim: "#0072ce", hair: "curly", hairColor: "#c8a05a", mood: "surprised", rightArm: 60 },
  rieber: { name: "Alfred Rieber", role: "historian · 1990s", ...SUIT, coat: "#8a6a4a", trim: "#2f5a4a", hair: "western", hairColor: "#c9c4ba", glasses: true, mood: "surprised", holdR: "papers", rightArm: 60 },
  conductor: { name: "Conductor", role: "Kaustinen · 2001", ...SUIT, coat: "#1f1d24", trim: "#1f1d24", hair: "curly", hairColor: "#8a847a", mood: "happy", holdR: "brush", rightArm: 130 },
  fiddler: { name: "Violinist", role: "Kaustinen · 2001", ...DRESS, coat: "#26283a", hair: "bob", hairColor: "#c8a05a", mood: "happy", rightArm: 60 },
  soprano: { name: "Soprano", role: "Kaustinen · 2001", ...DRESS, coat: "#b8332a", hair: "bun", hairColor: "#3a2a1c", mood: "happy", rightArm: 70, leftArm: 70 },
  tenor: { name: "Tenor", role: "Kaustinen · 2001", ...SUIT, coat: "#1f1d24", trim: "#b8332a", hair: "parted", hairColor: "#6a4a2a", beard: "goatee", beardColor: "#6a4a2a", mood: "happy", holdR: "book", rightArm: 60 },
  minister23: { name: "Finnish minister", role: "Brussels · 2023", ...SUIT, coat: "#2f4f8a", trim: "#fff", hair: "parted", hairColor: "#8a7a62", glasses: true, mood: "happy", holdR: "pen", rightArm: 60 },
};
