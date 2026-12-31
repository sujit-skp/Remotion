// 001 Cuba — the cast in the Bean style. Olive = Castro's Cuba, dark suits = Washington (tie colour tells them apart),
// white cotton + straw hats = Cuban independence fighters and farm workers.
import type { BeanProps } from "../../kit/Bean";
import { P } from "../../branding/art";

type Look = Omit<BeanProps, "x" | "y">;
const OLIVE = "#6b7a3c";
const SUIT = { outfit: "suit" as const, coat: "#26304a", hat: "none" as const };
const REB = { outfit: "uniform" as const, coat: OLIVE, trim: "#4d5a28", hat: "fieldcap" as const, hatColor: OLIVE };
const MAMBI = { outfit: "peasant" as const, coat: "#f3ead2", trim: "#c9a878", hat: "campaign" as const, hatColor: "#e2c07a", hair: "none" as const };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- 1823–1934 ----
  adams: { name: "John Quincy Adams", role: "the apple letter · 1823", outfit: "frock", coat: "#2a2a34", trim: "#fbfaf6", hair: "western", hairColor: "#d8d4cc", mood: "stern", holdR: "pen", rightArm: 60 },
  marti: { name: "José Martí", role: "poet · independence 1895", outfit: "suit", coat: "#1f1d22", trim: "#1f1d22", hair: "parted", hairColor: "#1f1a17", beard: "droopy", beardColor: "#1f1a17", mood: "calm", holdR: "book", rightArm: 50 },
  weyler: { name: "Valeriano Weyler", role: "Spanish general", outfit: "uniform", coat: "#4a6a9a", trim: P.crimson, hat: "peaked", hatColor: "#4a6a9a", hatBand: P.crimson, hatStar: P.gold, boards: "#e3b54a", hair: "none", beard: "moustache", beardColor: "#8a7a6a", mood: "stern", holdR: "sword", rightArm: 30 },
  hearst: { name: "William R. Hearst", role: "New York Journal", outfit: "suit", coat: "#5a4a6a", trim: P.gold, hair: "parted", hairColor: "#8a6a3a", mood: "smug", holdR: "newspaper", rightArm: 60 },
  mckinley: { name: "William McKinley", role: "President · 1898", outfit: "frock", coat: "#1f1d22", trim: "#fbfaf6", hair: "parted", hairColor: "#6a6a6a", mood: "worried", holdR: "papers", rightArm: 45 },
  garcia: { name: "Calixto García", role: "Cuban general · 1898", ...MAMBI, beard: "captain", beardColor: "#f0ece4", mood: "angry", holdR: "papers", rightArm: 60 },
  mambi: { name: "Cuban fighter", role: "1868–1898", ...MAMBI, mood: "stern", holdR: "sword", rightArm: 110 },
  usSailor: { name: "Maine sailor", role: "February 1898", outfit: "sailor", coat: "#1f2a5a", trim: "#fbfaf6", hat: "beskoz", hatColor: "#1f2a5a", hatBand: "#fbfaf6", hair: "none", mood: "happy", rightArm: 140 },
  rider: { name: "Rough Rider", role: "Santiago · 1898", outfit: "uniform", coat: "#b8935a", trim: "#2a4a8a", hat: "campaign", hatColor: "#a8845a", hair: "none", mood: "happy", holdR: "rifle", rightArm: 20 },
  platt: { name: "Orville Platt", role: "Senator · 1901", outfit: "frock", coat: "#3a3a46", trim: "#fbfaf6", hair: "none", beard: "full", beardColor: "#e9e4da", mood: "stern", holdR: "scroll", rightArm: 60 },
  // ---- 1952–1962 ----
  batista: { name: "Fulgencio Batista", role: "dictator · 1952–58", outfit: "suit", coat: "#f0e6d0", trim: "#1f1d22", hair: "parted", hairColor: "#1f1a17", mood: "sly", holdR: "suitcase", rightArm: 15 },
  fidel: { name: "Fidel Castro", role: "leader 1959–2008", ...REB, hatStar: P.gold, beard: "captainLong", beardColor: "#2a211b", mood: "stern", rightArm: 130, scale: 1.08 },
  raul: { name: "Raúl Castro", role: "Fidel's brother · 1959", ...REB, hat: "beret", hatColor: "#4a5530", hair: "long", hairColor: "#2a211b", beard: "none", mood: "calm", holdR: "rifle", rightArm: 15, scale: 0.94 },
  che: { name: "Che Guevara", role: "doctor and rebel", ...REB, hat: "beret", hatColor: "#1f1d22", hatStar: P.gold, hair: "long", hairColor: "#1f1a17", beard: "droopy", beardColor: "#2a211b", mood: "calm", leftArm: 20 },
  eisenhower: { name: "Dwight Eisenhower", role: "President · 1953–61", ...SUIT, coat: "#5a5a66", trim: "#2a4a8a", hair: "western", hairColor: "#d9cdb0", mood: "calm", holdR: "papers", rightArm: 45 },
  kennedy: { name: "John F. Kennedy", role: "President · 1961–63", ...SUIT, trim: "#3a6ab0", hair: "parted", hairColor: "#8a5a32", mood: "worried", rightArm: 60 },
  stevenson: { name: "Adlai Stevenson", role: "at the United Nations", ...SUIT, coat: "#3a3a46", trim: "#8a2a2a", hair: "western", hairColor: "#6a5a4a", mood: "stern", holdR: "papers", rightArm: 120 },
  khrushchev: { name: "Nikita Khrushchev", role: "Moscow · 1962", ...SUIT, coat: "#7a7a80", trim: "#b8332a", hair: "none", mood: "sly", rightArm: 120, scale: 0.94 },
  exile: { name: "Brigade 2506", role: "Cuban exile · 1961", outfit: "uniform", coat: "#7d8a4a", trim: "#d8c89a", hat: "steel", hatColor: "#5f6b3a", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  sovSoldier: { name: "Soviet soldier", role: "hidden on the island", outfit: "soviet", coat: "#a08f5a", trim: "#b8332a", hat: "pilotka", hatColor: "#8a7f48", hair: "none", mood: "worried", holdR: "shovel", rightArm: 60 },
  // ---- 1994–2026 ----
  rafter: { name: "Rafter", role: "summer 1994", outfit: "peasant", coat: "#4fa3b8", trim: "#fbfaf6", hair: "curly", hairColor: "#1f1a17", mood: "worried", leftArm: 40, rightArm: 75 },
  pilot: { name: "Rescue pilot", role: "Miami · 1996", outfit: "uniform", coat: "#e9e2cf", trim: "#2a6ab0", hair: "parted", hairColor: "#3a2a1c", glasses: true, mood: "calm", rightArm: 140 },
  obama: { name: "Barack Obama", role: "Havana · 2016", ...SUIT, trim: "#3a6ab0", hair: "curly", hairColor: "#4a4644", mood: "happy", rightArm: 140 },
  raulOld: { name: "Raúl Castro, 94", role: "charged in 2026", outfit: "uniform", coat: OLIVE, trim: P.crimson, boards: "#c9a24a", hat: "peaked", hatColor: OLIVE, hatBand: "#4d5a28", hatStar: P.gold, hair: "none", glasses: true, mood: "stern", holdR: "cane", rightArm: 22, scale: 0.92 },
  canel: { name: "Miguel Díaz-Canel", role: "President of Cuba", outfit: "suit", coat: "#dfe6ee", trim: "#3a6ab0", hair: "parted", hairColor: "#b9b9bd", mood: "stern", rightArm: 60 },
  trump: { name: "Donald Trump", role: "President · 2026", ...SUIT, trim: "#d0332a", hair: "parted", hairColor: "#e8b84a", mood: "stern", rightArm: 70, scale: 1.04 },
  mother: { name: "Havana mother", role: "the blackouts · 2026", outfit: "dress", coat: "#e8785a", trim: "#fbe3b0", hair: "bun", hairColor: "#2a1f18", mood: "worried", holdR: "lantern", rightArm: 60 },
  miami: { name: "Exile grandfather", role: "Little Havana", outfit: "peasant", coat: "#fbfaf6", trim: "#d8c89a", hat: "fedora", hatColor: "#e9d8a8", hair: "none", beard: "moustache", beardColor: "#d8d4cc", mood: "happy", holdR: "cane", rightArm: 25 },
  // ---- 1823–1868, small parts ----
  polk: { name: "James K. Polk", role: "President · 1845–49", outfit: "frock", coat: "#1f1d22", trim: "#fbfaf6", hair: "long", hairColor: "#c9c4ba", mood: "stern", holdR: "papers", rightArm: 60 },
  buchanan: { name: "James Buchanan", role: "the Ostend paper · 1854", outfit: "frock", coat: "#26304a", trim: "#fbfaf6", hair: "western", hairColor: "#f0ece4", mood: "smug", holdR: "pen", rightArm: 60 },
  britain: { name: "A British officer", role: "1823", outfit: "uniform", coat: "#c23a34", trim: "#fbfaf6", hat: "plumed", hatColor: "#1f1d22", boards: "#e3b54a", hair: "none", mood: "sly", rightArm: 80 },
  spainMin: { name: "Spain's minister", role: "1848", outfit: "frock", coat: "#6a2a3a", trim: "#e8b84a", hair: "none", beard: "goatee", beardColor: "#2a211b", mood: "angry", rightArm: 60 },
  planter: { name: "Southern politician", role: "1850s", outfit: "frock", coat: "#8a7a5a", trim: "#fbfaf6", hat: "campaign", hatColor: "#f3ead2", hair: "none", beard: "goatee", beardColor: "#c9c4ba", mood: "sly", rightArm: 80 },
  cutter: { name: "Enslaved cane worker", role: "1850s", outfit: "peasant", coat: "#d9cdb0", trim: "#a98a5a", hat: "none", hair: "curly", hairColor: "#1f1a17", mood: "worried", rightArm: 40 },
  // ---- 1898, small parts ----
  pulitzer: { name: "Joseph Pulitzer", role: "New York World", outfit: "suit", coat: "#3a5a4a", trim: "#b8332a", hair: "parted", hairColor: "#2a211b", glasses: true, beard: "full", beardColor: "#4a3020", mood: "sly", holdR: "newspaper", rightArm: 60 },
  campesina: { name: "Cuban countrywoman", role: "1897", outfit: "dress", coat: "#b98a6a", trim: "#f3ead2", hat: "scarf", hatColor: "#f3ead2", hair: "none", mood: "worried", holdR: "sack", rightArm: 25 },
  spSoldier: { name: "Spanish soldier", role: "1897", outfit: "uniform", coat: "#8fa8c8", trim: "#b8332a", hat: "campaign", hatColor: "#e2cf9a", hair: "none", beard: "moustache", beardColor: "#2a211b", mood: "stern", holdR: "rifle", rightArm: 18 },
  usOfficer: { name: "US Navy officer", role: "court of inquiry · 1898", outfit: "uniform", coat: "#1f2a4a", trim: "#e3b54a", hat: "peaked", hatColor: "#1f2a4a", hatBand: "#1f1d22", hatStar: "#e3b54a", hair: "none", beard: "moustache", beardColor: "#8a8a8a", mood: "stern", holdR: "papers", rightArm: 60 },
  crowd: { name: "New Yorker", role: "1898", outfit: "suit", coat: "#6a5a4a", trim: "#b8332a", hat: "fedora", hatColor: "#3a3029", hair: "none", mood: "angry", rightArm: 150 },
  // ---- Part 4 ----
  engineer: { name: "Navy investigator", role: "1976", outfit: "suit", coat: "#4a6a8a", trim: "#e3b54a", hair: "parted", hairColor: "#5a4632", glasses: true, mood: "stern", holdR: "clipboard", rightArm: 60 },
  engineer2: { name: "Researcher", role: "1998", outfit: "suit", coat: "#8a5a6a", trim: "#f3ead2", hair: "bun", hairColor: "#3a2a20", glasses: true, mood: "stern", holdR: "papers", rightArm: 60 },
  congressman: { name: "A US senator", role: "Congress · 1898", outfit: "frock", coat: "#26304a", trim: "#b8332a", hair: "western", hairColor: "#c9c4ba", beard: "full", beardColor: "#c9c4ba", mood: "happy", holdR: "scroll", rightArm: 70 },
  regular: { name: "US regular", role: "1898", outfit: "uniform", coat: "#2a4a7a", trim: "#e3b54a", hat: "campaign", hatColor: "#b09a6a", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  spOfficer: { name: "Spanish general", role: "Santiago · 1898", outfit: "uniform", coat: "#8fa8c8", trim: "#e3b54a", hat: "peaked", hatColor: "#f3ead2", hatBand: "#b8332a", hair: "none", beard: "moustache", beardColor: "#8a8a8a", mood: "worried", rightArm: 40 },
  // ---- Part 5: the young republic ----
  doctor: { name: "Army doctor", role: "Havana · 1900", outfit: "labcoat", coat: "#fdfaf0", trim: "#26508f", hair: "parted", hairColor: "#5a4632", beard: "moustache", beardColor: "#5a4632", mood: "calm", holdR: "clipboard", rightArm: 60 },
  delegate: { name: "Cuban delegate", role: "1901", outfit: "suit", coat: "#e9dcc0", trim: "#26508f", hair: "parted", hairColor: "#2a211b", beard: "moustache", beardColor: "#2a211b", mood: "stern", holdR: "papers", rightArm: 60 },
  washington: { name: "Washington official", role: "early 1900s", outfit: "frock", coat: "#26304a", trim: "#b8332a", hat: "none", hair: "parted", hairColor: "#8a8a8a", beard: "full", beardColor: "#8a8a8a", mood: "smug", rightArm: 50 },
  marine: { name: "US marine", role: "1906–1922", outfit: "uniform", coat: "#b8a06a", trim: "#6a5a34", hat: "campaign", hatColor: "#a08a54", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  loser: { name: "Cuban politician", role: "1920s", outfit: "suit", coat: "#8a4a5a", trim: "#e3b54a", hair: "parted", hairColor: "#2a211b", beard: "moustache", beardColor: "#2a211b", mood: "angry", rightArm: 70 },
  winner: { name: "Cuban politician", role: "1920s", outfit: "suit", coat: "#3a6a7a", trim: "#f3ead2", hair: "parted", hairColor: "#4a3a2a", mood: "happy", rightArm: 120 },
  // ---- Part 6 ----
  fdr: { name: "Franklin D. Roosevelt", role: "1934", outfit: "suit", coat: "#4a5a7a", trim: "#b8332a", hair: "parted", hairColor: "#8a8a8a", glasses: true, mood: "happy", rightArm: 120 },
  boyFidel: { name: "Fidel, aged seven", role: "1934", outfit: "suit", coat: "#e9dcc0", trim: "#26508f", hair: "curly", hairColor: "#2a211b", mood: "calm", rightArm: 60 },
  landowner: { name: "Ángel Castro", role: "landowner", outfit: "suit", coat: "#d9cdb0", trim: "#6a4a2a", hat: "campaign", hatColor: "#e2cf9a", hair: "none", beard: "moustache", beardColor: "#8a8a8a", mood: "stern", rightArm: 30 },
  teller: { name: "Bank teller", role: "Havana", outfit: "suit", coat: "#3a6a5a", trim: "#f3ead2", hair: "parted", hairColor: "#2a211b", glasses: true, mood: "calm", rightArm: 60 },
  // ---- Part 7 ----
  nixon: { name: "Richard Nixon", role: "Vice President · 1959", outfit: "suit", coat: "#3a3f52", trim: "#26508f", hair: "western", hairColor: "#2a211b", mood: "stern", rightArm: 50 },
  cubSoldier: { name: "Batista's soldier", role: "1952", outfit: "uniform", coat: "#b8a878", trim: "#6a5a34", hat: "peaked", hatColor: "#b8a878", hatBand: "#6a5a34", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  guest: { name: "Casino guest", role: "Havana · 1957", outfit: "dress", coat: "#e25a8a", trim: "#ffe28a", hair: "bob", hairColor: "#c9973a", mood: "happy", rightArm: 120 },
  // ---- Part 8 ----
  reporter: { name: "Miami reporter", role: "1961", outfit: "suit", coat: "#a8794a", trim: "#26508f", hat: "fedora", hatColor: "#6a4a2a", hair: "none", mood: "surprised", holdR: "clipboard", rightArm: 70 },
  supporter: { name: "Havana supporter", role: "1961", outfit: "peasant", coat: "#7fb0c8", trim: "#b8332a", hat: "campaign", hatColor: "#e2cf9a", hair: "none", beard: "moustache", beardColor: "#5a5046", mood: "happy", rightArm: 60 },
  // ---- Part 9 ----
  donovan: { name: "James Donovan", role: "lawyer · 1962", outfit: "suit", coat: "#4a4a5a", trim: "#b8332a", hair: "western", hairColor: "#d9d4ca", glasses: true, mood: "calm", rightArm: 60 },
  analyst: { name: "Photo analyst", role: "CIA · 1961", outfit: "suit", coat: "#5a6a7a", trim: "#e3b54a", hair: "parted", hairColor: "#5a3a22", glasses: true, mood: "smug", holdR: "papers", rightArm: 70 },
  // ---- nobody in particular ----
  pundit: { name: "TV guest", role: "news studio · 2026", ...SUIT, coat: "#2f5f6a", trim: "#e8b84a", hair: "parted", hairColor: "#3a2a1c", mood: "angry" },
  pundit2: { name: "TV guest", role: "news studio · 2026", outfit: "dress", coat: "#a8436a", trim: "#fbe3b0", hair: "bob", hairColor: "#5a2f1a", mood: "angry" },
  archivist: { name: "Archivist", role: "the records", outfit: "dress", coat: "#3f7a5a", trim: "#fbf3dc", hair: "bun", hairColor: "#8a8a90", glasses: true, mood: "surprised", holdR: "papers", rightArm: 80 },
};
