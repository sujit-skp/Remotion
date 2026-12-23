// 15 Persia — the cast in the Bean style (src/kit/Bean.tsx, as 10 Taiping … 14 Ottoman). One object per character so
// every part reuses exactly the same looks. Who someone is shows through headwear + garment + one colour:
// Achaemenid kings = crenellated gold crown ("achcrown") + purple robe; Persian/Median nobles and soldiers = soft felt cap
// ("tiara"); Sasanian kings = winged crown with a globe ("sascrown"); Arab conquerors = keffiyeh; Safavids = Qizilbash
// "taj"; Qajars = tall black "kolah"; clerics = "amameh" turban; Pahlavi era = peaked caps / suits; today = suits, scarves.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;
const ACH = { outfit: "king" as const, hat: "achcrown" as const, hair: "long" as const, hairColor: "#2a211b", beard: "long" as const, beardColor: "#2a211b" };
const SAS = { outfit: "king" as const, hat: "sascrown" as const, hair: "curly" as const, hairColor: "#2a211b", beard: "full" as const, beardColor: "#2a211b" };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- 1971 / 1979 / 2010 ----
  shah: { name: "Mohammad Reza Shah", role: "Pasargadae · 1971", outfit: "uniform", coat: "#2a3a5a", trim: P.gold, hat: "peaked", hatColor: "#2a3a5a", hatBand: P.gold, hatStar: P.gold, hair: "none", mood: "stern", holdR: "papers", rightArm: 40 },
  guard1971: { name: "Guard in replica armour", role: "the 1971 parade", outfit: "armour", coat: "#7a4a8a", trim: P.gold, hat: "tiara", hatColor: "#e8d8a8", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "spear", rightArm: 20 },
  cameraman: { name: "TV cameraman", role: "the world watches", outfit: "suit", coat: "#5a6a7a", trim: "#fbfaf6", hair: "parted", hairColor: "#5a3a22", mood: "calm", leftArm: 60, rightArm: 70 },
  guest: { name: "Foreign guest", role: "69 delegations", outfit: "suit", coat: "#1f1d22", trim: "#fbfaf6", hair: "western", hairColor: "#9a948a", mood: "smug", leftArm: 20 },
  ashraf: { name: "Princess Ashraf", role: "the UN · 1971", outfit: "dress", coat: "#2a55b8", trim: P.gold, hair: "bob", hairColor: "#1f1a17", mood: "smug", holdR: "papers", rightArm: 50 },
  khomeini: { name: "Ayatollah Khomeini", role: "exile · Najaf · Paris", outfit: "gown", coat: "#1f1d22", trim: "#3a3640", hat: "amameh", hatColor: "#1f1d22", hair: "none", beard: "long", beardColor: "#e8e4dc", mood: "stern", leftArm: 20 },
  protester: { name: "Protester", role: "1978", outfit: "suit", coat: "#5a5a4a", trim: "#dc3b33", hair: "curly", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "angry", holdR: "flag", rightArm: 150 },
  protesterW: { name: "Protester", role: "1978", outfit: "dress", coat: "#1f1d22", trim: "#3a3640", hat: "chador", hair: "none", mood: "angry", rightArm: 150 },
  oilWorker: { name: "Oil worker", role: "Abadan · 1978", outfit: "uniform", coat: "#3a5a7a", trim: "#f2c41f", hat: "surgcap", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "stern", holdR: "hammer", rightArm: 30 },
  visitor2010: { name: "Visitor", role: "Tehran · 2010", outfit: "suit", coat: "#3a6a5a", trim: "#fbfaf6", hair: "parted", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "surprised", leftArm: 20 },
  visitorW: { name: "Visitor", role: "Tehran · 2010", outfit: "dress", coat: "#3a3a5a", trim: "#c8202a", hat: "scarf", hatColor: "#c8202a", hair: "long", hairColor: "#1f1a17", mood: "happy", leftArm: 20 },
  curator: { name: "Museum curator", role: "London", outfit: "suit", coat: "#4a4a5a", trim: "#2a55b8", hair: "western", hairColor: "#c9c2b6", glasses: true, mood: "calm", holdR: "clipboard", rightArm: 40 },
  // ---- the ancient world ----
  cyrus: { name: "Cyrus the Great", role: "Persia · d. 530 BC", ...ACH, coat: "#6a2a8a", trim: P.gold, mood: "calm", holdR: "seal", rightArm: 40 },
  nabonidus: { name: "Nabonidus", role: "king of Babylon", outfit: "king", coat: "#2a6a8a", trim: P.gold, hat: "kalim", hair: "long", hairColor: "#3a2a1e", beard: "long", beardColor: "#3a2a1e", mood: "worried", holdR: "cane", rightArm: 30 },
  marduk: { name: "Priest of Marduk", role: "Babylon", outfit: "gown", coat: "#f2e6c8", trim: "#2a55b8", hat: "kalim", hatColor: "#f2e6c8", hair: "none", beard: "long", beardColor: "#1f1a17", mood: "angry", holdR: "scroll", rightArm: 40 },
  scribe: { name: "Babylonian scribe", role: "presses the clay", outfit: "gown", coat: "#d8c49a", trim: "#7a5a2a", hair: "none", beard: "full", beardColor: "#2a211b", mood: "calm", holdR: "brush", rightArm: 60 },
  assyrian: { name: "Assyrian soldier", role: "rule by terror", outfit: "armour", coat: "#6a6a7a", trim: P.crimson, hat: "helmet", hair: "curly", hairColor: "#1f1a17", beard: "long", beardColor: "#1f1a17", mood: "angry", holdR: "spear", rightArm: 30 },
  exile: { name: "Judean exile", role: "going home", outfit: "peasant", coat: "#8a7a5a", trim: "#f2e6c8", hair: "long", hairColor: "#3a2a1e", beard: "full", beardColor: "#3a2a1e", mood: "happy", holdR: "suitcase", rightArm: 20 },
  exileW: { name: "Judean exile", role: "going home", outfit: "dress", coat: "#5a6a8a", trim: "#f2e6c8", hat: "scarf", hatColor: "#c9a23a", hair: "long", hairColor: "#3a2a1e", mood: "happy", leftArm: 30 },
  persianSoldier: { name: "Persian soldier", role: "the Immortals", outfit: "gown", coat: "#c9a23a", trim: "#2a55b8", hat: "tiara", hatColor: "#f2e6c8", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "spear", rightArm: 20 },
  darius: { name: "Darius I", role: "522–486 BC", ...ACH, coat: "#8a2a4a", trim: P.gold, mood: "stern", holdR: "scroll", rightArm: 50 },
  satrap: { name: "Satrap", role: "a provincial governor", outfit: "gown", coat: "#3a7a5a", trim: P.gold, hat: "tiara", hatColor: "#b8862a", hair: "long", hairColor: "#2a211b", beard: "full", beardColor: "#2a211b", mood: "smug", holdR: "scroll", rightArm: 40 },
  courier: { name: "Royal courier", role: "the Royal Road", outfit: "gown", coat: "#c8602a", trim: "#f2e6c8", hat: "tiara", hatColor: "#f2e6c8", hair: "long", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "happy", holdR: "papers", rightArm: 60 },
  tribute: { name: "Tribute bearer", role: "the Apadana stairs", outfit: "peasant", coat: "#8a6a3a", trim: "#f2e6c8", hair: "curly", hairColor: "#2a211b", beard: "full", beardColor: "#2a211b", mood: "happy", leftArm: 100, rightArm: 100 },
  xerxes: { name: "Xerxes", role: "486–465 BC", ...ACH, coat: "#2a4a8a", trim: P.gold, mood: "angry", holdR: "spear", rightArm: 30 },
  greek: { name: "Greek hoplite", role: "Marathon · Salamis", outfit: "armour", coat: "#c08a3a", trim: P.crimson, hat: "crested", hatColor: "#c08a3a", hatBand: P.crimson, hair: "none", beard: "full", beardColor: "#5a3a22", mood: "angry", holdR: "spear", rightArm: 30 },
  alexander: { name: "Alexander", role: "Macedon · 334 BC", outfit: "armour", coat: "#c8a24a", trim: P.crimson, hat: "crested", hatColor: "#e0b84a", hatBand: "#fbfaf6", hair: "curly", hairColor: "#c9902a", mood: "smug", holdR: "sword", rightArm: 60 },
  darius3: { name: "Darius III", role: "the last of Cyrus's line", ...ACH, coat: "#5a2a6a", trim: P.gold, mood: "worried", holdR: "cane", rightArm: 30 },
  parthian: { name: "Parthian horse archer", role: "Carrhae · 53 BC", outfit: "deel", coat: "#8a3a2a", trim: "#d8c49a", hat: "tiara", hatColor: "#d8c49a", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "none", rightArm: 90 },
  surena: { name: "Surena", role: "Parthian general", outfit: "armour", coat: "#7a7a8a", trim: P.gold, hat: "tiara", hatColor: "#f2e6c8", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "smug", holdR: "sword", rightArm: 40 },
  roman: { name: "Roman legionary", role: "Crassus's army", outfit: "armour", coat: "#b8323a", trim: "#c0c4cc", hat: "crested", hatColor: "#c0c4cc", hatBand: P.crimson, hair: "none", mood: "worried", holdR: "sword", rightArm: 30 },
  crassus: { name: "Crassus", role: "richest man in Rome", outfit: "gown", coat: "#f2ecdc", trim: "#8a2a6a", hair: "parted", hairColor: "#6a6a6a", mood: "smug", holdR: "sword", rightArm: 30 },
  ardashir: { name: "Ardashir I", role: "first Sasanian · 224", ...SAS, coat: "#2a6a4a", trim: P.gold, hatBand: "#2a55b8", mood: "stern", holdR: "sword", rightArm: 40 },
  shapur: { name: "Shapur I", role: "captured Valerian · 260", ...SAS, coat: "#8a2a3a", trim: P.gold, hatBand: "#3a7ae0", mood: "smug", holdR: "sword", rightArm: 60 },
  valerian: { name: "Emperor Valerian", role: "Rome · 260", outfit: "armour", coat: "#8a2a6a", trim: P.gold, hair: "western", hairColor: "#c9c2b6", beard: "full", beardColor: "#c9c2b6", mood: "worried", pose: "kneel", leftArm: 100, rightArm: 100 },
  mobad: { name: "Zoroastrian priest", role: "the sacred fire", outfit: "gown", coat: "#fbfaf6", trim: "#d8c49a", hat: "amameh", hatColor: "#fbfaf6", hair: "none", beard: "long", beardColor: "#6a5a4a", mood: "calm", holdR: "book", rightArm: 40 },
  khosrow: { name: "Khosrow II", role: "602–628", ...SAS, coat: "#2a3a8a", trim: P.gold, hatBand: P.crimson, mood: "angry", holdR: "sword", rightArm: 60 },
  // ---- Islam, Ferdowsi, the steppe ----
  arab: { name: "Arab warrior", role: "Qadisiyyah · Nahavand", outfit: "gown", coat: "#f2ecdc", trim: "#8a6a3a", hat: "keffiyeh", hatColor: "#f4f1e6", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "sword", rightArm: 70 },
  yazdegerd: { name: "Yazdegerd III", role: "last Sasanian · d. 651", ...SAS, coat: "#4a3a6a", trim: P.gold, hatBand: "#c9a23a", beard: "none", mood: "worried", holdR: "none", leftArm: 30 },
  dabir: { name: "Persian scribe (dabir)", role: "keeps the tax books", outfit: "gown", coat: "#5a7a9a", trim: "#f2e6c8", hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#3a2a1e", mood: "calm", holdR: "brush", rightArm: 60 },
  scholar: { name: "Scholar", role: "Baghdad's golden age", outfit: "gown", coat: "#3a6a8a", trim: P.gold, hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "long", beardColor: "#4a3a2a", mood: "happy", holdR: "book", rightArm: 50 },
  ferdowsi: { name: "Ferdowsi", role: "Tus · c. 977–1010", outfit: "gown", coat: "#4a6a3a", trim: "#d8c49a", hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "long", beardColor: "#d8d2c6", mood: "calm", holdR: "brush", rightArm: 60 },
  rostam: { name: "Rostam (legend)", role: "the Shahnameh's hero", outfit: "armour", coat: "#8a5a2a", trim: P.gold, hat: "helmet", hair: "none", beard: "long", beardColor: "#1f1a17", mood: "angry", holdR: "sword", rightArm: 80 },
  shepherd: { name: "Shepherd", role: "beside the tomb", outfit: "peasant", coat: "#8a7a5a", trim: "#4a3a2a", hat: "amameh", hatColor: "#d8cdb6", hair: "none", beard: "full", beardColor: "#4a3a2a", mood: "calm", holdR: "pole", rightArm: 30 },
  seljuk: { name: "Seljuk sultan", role: "1040s", outfit: "deel", coat: "#2a5a8a", trim: P.gold, hat: "fur", hatColor: "#5a3a22", hair: "long", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "smug", holdR: "sword", rightArm: 40 },
  nizam: { name: "Nizam al-Mulk", role: "vizier · c. 1063–1092", outfit: "gown", coat: "#2a6a6a", trim: P.gold, hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "long", beardColor: "#9a948a", mood: "smug", holdR: "scroll", rightArm: 50 },
  mongol: { name: "Mongol horseman", role: "1219–1258", outfit: "deel", coat: "#3a5a7a", trim: "#c9a23a", hat: "fur", hair: "long", hairColor: "#1f1a17", beard: "droopy", mood: "angry", holdR: "spear", rightArm: 30 },
  rashid: { name: "Rashid al-Din", role: "historian of the world", outfit: "gown", coat: "#6a3a6a", trim: P.gold, hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#6a6a6a", mood: "calm", holdR: "book", rightArm: 50 },
  timur: { name: "Timur", role: "1380s–1390s", outfit: "deel", coat: "#4a2a5a", trim: P.gold, hat: "fur", hatColor: "#4a3a2a", hair: "none", beard: "long", beardColor: "#6a5a4a", mood: "angry", holdR: "sword", rightArm: 50 },
  poet: { name: "Poet", role: "Hafez · Saadi · Rumi", outfit: "gown", coat: "#7a4a3a", trim: "#f2e6c8", hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#3a2a1e", mood: "happy", holdR: "book", rightArm: 60 },
  // ---- Safavids to Qajars ----
  ismail: { name: "Shah Ismail I", role: "Tabriz · 1501", outfit: "deel", coat: "#c8202a", trim: P.gold, hat: "taj", hair: "long", hairColor: "#5a3a22", beard: "moustache", beardColor: "#5a3a22", mood: "smug", holdR: "sword", rightArm: 60, scale: 0.9 },
  qizilbash: { name: "Qizilbash", role: "the 'red heads'", outfit: "armour", coat: "#8a2a2a", trim: "#d8c49a", hat: "taj", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "angry", holdR: "spear", rightArm: 30 },
  janissary: { name: "Ottoman Janissary", role: "Chaldiran · 1514", outfit: "gown", coat: "#2a55b8", trim: P.crimson, hat: "bork", hair: "none", beard: "moustache", beardColor: "#3a2a1e", mood: "stern", holdR: "musket", rightArm: 15 },
  abbas: { name: "Shah Abbas I", role: "1587–1629", outfit: "deel", coat: "#2a6a4a", trim: P.gold, hat: "turban", hatColor: "#f6f2e6", hair: "none", beard: "droopy", beardColor: "#1f1a17", mood: "smug", holdR: "sword", rightArm: 40 },
  musketeer: { name: "Royal musketeer", role: "Abbas's new army", outfit: "uniform", coat: "#c8602a", trim: P.gold, hat: "turban", hatColor: "#c8202a", hair: "none", beard: "moustache", beardColor: "#2a211b", mood: "stern", holdR: "musket", rightArm: 15 },
  merchant: { name: "Armenian merchant", role: "New Julfa", outfit: "gown", coat: "#4a3a6a", trim: "#d8c49a", hat: "fur", hatColor: "#2a211b", hair: "none", beard: "full", beardColor: "#2a211b", mood: "happy", holdR: "suitcase", rightArm: 20 },
  afghan: { name: "Afghan warrior", role: "Isfahan · 1722", outfit: "gown", coat: "#6a7a4a", trim: "#f2e6c8", hat: "turban", hatColor: "#3a3a4a", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "musket", rightArm: 20 },
  nader: { name: "Nader Shah", role: "1736–1747", outfit: "armour", coat: "#8a2a2a", trim: P.gold, hat: "kolah", hatColor: "#5a1e22", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "sword", rightArm: 70 },
  qajar: { name: "Qajar shah", role: "Tehran · 19th century", outfit: "deel", coat: "#3a2a6a", trim: P.gold, hat: "kolah", hair: "none", beard: "long", beardColor: "#1f1a17", mood: "worried", holdR: "cane", rightArm: 30 },
  qajarSoldier: { name: "Qajar soldier", role: "the Caucasus wars", outfit: "uniform", coat: "#2a4a6a", trim: P.crimson, hat: "kolah", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "worried", holdR: "musket", rightArm: 15 },
  russian: { name: "Russian officer", role: "1804–1828", outfit: "uniform", coat: "#2a5a3a", trim: P.crimson, hat: "peaked", hatColor: "#2a5a3a", hatBand: P.crimson, hair: "none", beard: "moustache", beardColor: "#c9a26a", mood: "smug", holdR: "sword", rightArm: 40 },
  morier: { name: "British traveller", role: "Pasargadae · c. 1812", outfit: "frock", coat: "#2a3a5a", trim: "#fbfaf6", hat: "fedora", hatColor: "#3a2a1e", hair: "western", hairColor: "#5a3a22", mood: "surprised", holdR: "book", rightArm: 60 },
  // ---- 1879–1953 ----
  rassam: { name: "Hormuzd Rassam", role: "Babylon · 1879", outfit: "frock", coat: "#2a2a3a", trim: "#fbfaf6", hat: "fez", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "surprised", holdR: "none", leftArm: 60, rightArm: 70 },
  digger: { name: "Workman", role: "the Amran mound", outfit: "peasant", coat: "#d8c49a", trim: "#7a5a2a", hat: "keffiyeh", hatColor: "#e8e0cc", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "calm", holdR: "pickaxe", rightArm: 100 },
  darcy: { name: "William Knox D'Arcy", role: "oil concession · 1901", outfit: "frock", coat: "#1f1d22", trim: "#fbfaf6", hat: "fedora", hatColor: "#1f1d22", hair: "western", hairColor: "#e8e4dc", beard: "full", beardColor: "#e8e4dc", mood: "smug", holdR: "papers", rightArm: 40 },
  bazaari: { name: "Bazaar merchant", role: "the 1906 constitution", outfit: "gown", coat: "#6a5a3a", trim: "#d8c49a", hat: "kolah", hatColor: "#3a3430", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "papers", rightArm: 100 },
  rezaShah: { name: "Reza Shah", role: "1925–1941", outfit: "uniform", coat: "#5a6a4a", trim: P.gold, hat: "peaked", hatColor: "#5a6a4a", hatBand: P.gold, hatStar: P.gold, hair: "none", beard: "moustache", beardColor: "#9a948a", mood: "stern", holdR: "cane", rightArm: 30 },
  mosaddegh: { name: "Mohammad Mosaddegh", role: "prime minister · 1951", outfit: "suit", coat: "#3a3a3a", trim: "#fbfaf6", hair: "none", mood: "stern", holdR: "papers", rightArm: 40 },
  agent: { name: "Kermit Roosevelt", role: "CIA · August 1953", outfit: "suit", coat: "#6a6a5a", trim: "#2a3a5a", hat: "fedora", hatColor: "#4a4a3a", hair: "western", hairColor: "#5a3a22", glasses: true, mood: "sly", holdR: "suitcase", rightArm: 20 },
  briton: { name: "British oilman", role: "Abadan", outfit: "suit", coat: "#c9b07a", trim: "#2a3a5a", hat: "fedora", hatColor: "#a8955f", hair: "western", hairColor: "#c9902a", beard: "moustache", beardColor: "#c9902a", mood: "angry", holdR: "clipboard", rightArm: 30 },
  worker: { name: "Refinery worker", role: "Abadan · 1950", outfit: "peasant", coat: "#5a6a7a", trim: "#2a3a4a", hair: "curly", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "worried", holdR: "shovel", rightArm: 40 },
  // ---- Part 15: the peoples of Iran, 1941, 1953 ----
  persianM: { name: "Persian", role: "one of Iran's peoples", outfit: "suit", coat: "#5a4a7a", trim: "#fbfaf6", hat: "kolah", hatColor: "#3a3430", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "happy", leftArm: 20 },
  azeri: { name: "Azeri", role: "one of Iran's peoples", outfit: "deel", coat: "#2a6a8a", trim: "#d8c49a", hat: "fur", hatColor: "#3a2a1e", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "happy", leftArm: 20 },
  kurd: { name: "Kurd", role: "one of Iran's peoples", outfit: "peasant", coat: "#6a7a4a", trim: "#c8202a", hat: "turban", hatColor: "#c8302a", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "happy", leftArm: 20 },
  lur: { name: "Lur", role: "one of Iran's peoples", outfit: "gown", coat: "#8a5a2a", trim: "#f2e6c8", hat: "tiara", hatColor: "#4a3a2a", hair: "none", beard: "full", beardColor: "#2a211b", mood: "happy", leftArm: 20 },
  baluch: { name: "Baluch", role: "one of Iran's peoples", outfit: "gown", coat: "#f2ecdc", trim: "#2a55b8", hat: "turban", hatColor: "#fbfaf6", hair: "long", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "happy", leftArm: 20 },
  soviet: { name: "Soviet soldier", role: "August 1941", outfit: "soviet", coat: "#6a7a4a", trim: P.crimson, hat: "pilotka", hatColor: "#6a7a4a", hatStar: P.crimson, hair: "none", mood: "stern", holdR: "rifle", rightArm: 15 },
  tommy: { name: "British soldier", role: "August 1941", outfit: "uniform", coat: "#a8955f", trim: "#6a5a3a", hat: "steel", hatColor: "#7a7a5a", hair: "none", beard: "moustache", beardColor: "#c9902a", mood: "stern", holdR: "rifle", rightArm: 15 },
  cleric: { name: "Cleric", role: "Tehran · 1953", outfit: "gown", coat: "#4a3a2a", trim: "#2a211b", hat: "amameh", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#2a211b", mood: "angry", holdR: "book", rightArm: 60 },
  royalist: { name: "Royalist soldier", role: "19 August 1953", outfit: "uniform", coat: "#5a6a4a", trim: P.gold, hat: "steel", hatColor: "#5a6a4a", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "stern", holdR: "rifle", rightArm: 15 },
  zahedi: { name: "General Fazlollah Zahedi", role: "prime minister · 1953", outfit: "uniform", coat: "#5a6a4a", trim: P.gold, hat: "peaked", hatColor: "#5a6a4a", hatBand: P.crimson, hatStar: P.gold, hair: "none", beard: "moustache", beardColor: "#9a948a", mood: "smug", holdR: "papers", rightArm: 50 },
  uthant: { name: "U Thant", role: "UN Secretary-General · 1971", outfit: "suit", coat: "#2a2a34", trim: "#fbfaf6", hair: "parted", hairColor: "#1f1a17", mood: "calm", leftArm: 20 },
  villager: { name: "Villager", role: "1971", outfit: "peasant", coat: "#8a7a5a", trim: "#4a3a2a", hat: "kolah", hatColor: "#4a3a2a", hair: "none", beard: "full", beardColor: "#2a211b", mood: "worried", holdR: "hoe", rightArm: 30 },
  villagerW: { name: "Villager", role: "1971", outfit: "dress", coat: "#5a4a6a", trim: "#c8a23a", hat: "scarf", hatColor: "#8a2a3a", hair: "long", hairColor: "#1f1a17", mood: "worried", leftArm: 20 },
  student: { name: "Student", role: "1978", outfit: "suit", coat: "#3a5a8a", trim: "#fbfaf6", hair: "curly", hairColor: "#1f1a17", mood: "angry", holdR: "flag", rightArm: 150 },
  empress: { name: "Empress Farah", role: "16 January 1979", outfit: "dress", coat: "#5a5a6a", trim: "#d8c49a", hair: "bob", hairColor: "#1f1a17", mood: "worried", leftArm: 20 },
  crowdMan: { name: "Street crowd", role: "paid · 19 August 1953", outfit: "suit", coat: "#7a6a5a", trim: "#fbfaf6", hair: "curly", hairColor: "#1f1a17", beard: "moustache", beardColor: "#1f1a17", mood: "angry", holdR: "flag", rightArm: 150 },
};

const Label: React.FC<{ x: number; y: number; name: string; role: string; fs?: number }> = ({ x, y, name, role, fs = 22 }) => (
  <g>
    <text x={x} y={y} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={fs} fill={P.ink}>
      {name}
    </text>
    <text x={x} y={y + 25} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={fs - 5} fill="#6b5536">
      {role}
    </text>
  </g>
);

const BG = `radial-gradient(ellipse at 50% 40%, #fbf1d8 0%, ${P.parch} 60%, ${P.parchDeep} 120%)`;

const Sheet: React.FC<{ title: string; rows: string[][]; scale?: number }> = ({ title, rows, scale = 0.6 }) => (
  <AbsoluteFill style={{ background: BG }}>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080">
      <text x={960} y={58} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={38} fill={P.ink}>
        {title}
      </text>
      {rows.map((row, r) =>
        row.map((k, i) => {
          const c = CAST[k];
          const step = 1920 / row.length;
          const x = step * (i + 0.5);
          const y = r === 0 ? 470 : 935;
          const { name, role, scale: s = 1, ...look } = c;
          return (
            <g key={k}>
              <ellipse cx={x} cy={y} rx={70} ry={10} fill="#000" opacity={0.12} />
              <Bean x={x} y={y} scale={scale * s} {...look} />
              <Label x={x} y={y + 40} name={name} role={role} fs={row.length > 11 ? 15 : row.length > 9 ? 16 : 20} />
            </g>
          );
        }),
      )}
    </svg>
  </AbsoluteFill>
);

export const PeCastA: React.FC = () => (
  <Sheet
    title="15 PERSIA — 1971, THE REVOLUTION, 2010, AND THE ANCIENT EMPIRES"
    rows={[
      ["shah", "guard1971", "cameraman", "guest", "ashraf", "khomeini", "protester", "protesterW", "oilWorker", "visitor2010", "visitorW", "curator"],
      ["cyrus", "nabonidus", "marduk", "scribe", "persianSoldier", "darius", "satrap", "courier", "tribute", "xerxes", "greek", "alexander", "darius3"],
    ]}
    scale={0.44}
  />
);

export const PeCastB: React.FC = () => (
  <Sheet
    title="15 PERSIA — PARTHIANS, SASANIANS, ISLAM, FERDOWSI, THE STEPPE"
    rows={[
      ["assyrian", "exile", "exileW", "parthian", "surena", "roman", "crassus", "ardashir", "shapur", "valerian", "mobad", "khosrow", "arab", "yazdegerd", "dabir"],
      ["scholar", "ferdowsi", "rostam", "shepherd", "seljuk", "nizam", "mongol", "rashid", "timur", "poet", "ismail", "qizilbash"],
    ]}
    scale={0.44}
  />
);

export const PeCastC: React.FC = () => (
  <Sheet
    title="15 PERSIA — SAFAVIDS, QAJARS, THE DIG, OIL, 1906–1953"
    rows={[
      ["janissary", "abbas", "musketeer", "merchant", "afghan", "nader", "qajar", "qajarSoldier", "russian", "morier"],
      ["rassam", "digger", "darcy", "bazaari", "rezaShah", "mosaddegh", "agent", "briton", "worker"],
    ]}
    scale={0.46}
  />
);

export const PeCastClose: React.FC = () => {
  const keys = ["cyrus", "shapur", "ferdowsi", "ismail", "shah"];
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        {keys.map((k, i) => {
          const { name, role, scale: s = 1, ...look } = CAST[k];
          const x = 210 + i * 330;
          return (
            <g key={k}>
              <Bean x={x} y={930} scale={1.4 * s} {...look} />
              <Label x={x} y={975} name={name} role={role} />
            </g>
          );
        })}
        <Host x={1790} y={930} scale={0.62} mood="smug" />
        <Label x={1790} y={975} name="Host (v4)" role="for scale + style mix" />
      </svg>
    </AbsoluteFill>
  );
};
