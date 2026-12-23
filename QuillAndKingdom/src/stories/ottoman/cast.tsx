// 14 Ottoman Empire — the cast in the Bean style (src/kit/Bean.tsx, as 10 Taiping … 13 Boxer). One object per character
// so every part reuses exactly the same looks. Who someone is shows through headwear + garment + one colour:
// sultans = white onion turban ("sultan") + fur-trimmed kaftan ("deel") in their own colour; Janissaries = white börk +
// blue kaftan; viziers/scholars = plain white turban; late empire = fez; 1920s nationalists = kalpak; WWI = kabalak.
import React from "react";
import { AbsoluteFill } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { Host } from "../../branding/HostV4";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";

type Look = Omit<BeanProps, "x" | "y">;
const SULTAN = { outfit: "deel" as const, hat: "sultan" as const, hair: "none" as const, beardColor: "#3a2a1e" };
const VIZIER = { outfit: "deel" as const, hat: "turban" as const, hatColor: "#f6f2e6", hair: "none" as const };
const LATE = { outfit: "frock" as const, hat: "fez" as const, hair: "none" as const };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- today (the hook, the ending) ----
  worshipper: { name: "Worshipper", role: "Istanbul · July 2020", outfit: "suit", coat: "#6a7a8a", trim: "#fbfaf6", hair: "parted", hairColor: "#2a211b", beard: "full", beardColor: "#2a211b", mood: "calm", leftArm: 20 },
  greekPriest: { name: "Orthodox priest", role: "Greece · bells of mourning", outfit: "gown", coat: "#1f1d22", trim: "#4a4652", hat: "kalim", hair: "long", hairColor: "#9a948a", beard: "long", beardColor: "#cfc8bc", mood: "worried", holdR: "book", rightArm: 40 },
  secular: { name: "Secular Turk", role: "'a museum for all'", outfit: "suit", coat: "#2a3a5a", trim: "#dc3b33", hair: "bob", hairColor: "#5a3a22", mood: "stern", holdR: "newspaper", rightArm: 40 },
  tourist: { name: "Visitor", role: "under the dome today", outfit: "suit", coat: "#3a8a7a", trim: "#f2c41f", hair: "curly", hairColor: "#2a211b", mood: "surprised", leftArm: 20 },
  // ---- the steppe and Byzantium ----
  rider: { name: "Turkic rider", role: "from the steppe", outfit: "deel", coat: "#8a5a32", trim: "#d8c49a", hat: "fur", hair: "long", hairColor: "#1f1a17", beard: "moustache", mood: "stern", holdR: "spear", rightArm: 20 },
  seljuk: { name: "Seljuk soldier", role: "Manzikert · 1071", outfit: "armour", coat: "#7a6a5a", trim: P.crimson, hat: "helmet", hair: "none", beard: "moustache", mood: "angry", holdR: "sword", rightArm: 80 },
  byzEmperor: { name: "Byzantine emperor", role: "the Roman Empire in the east", outfit: "king", coat: "#6a2a7a", trim: P.gold, hat: "byzcrown", hair: "western", hairColor: "#5a3a22", beard: "full", beardColor: "#5a3a22", mood: "worried", holdR: "cane", rightArm: 30 },
  byzSoldier: { name: "Byzantine soldier", role: "the walls of Constantinople", outfit: "armour", coat: "#9aa4b0", trim: "#6a2a7a", hat: "helmet", hair: "none", beard: "full", beardColor: "#4a3a2a", mood: "stern", holdR: "spear", rightArm: 20 },
  mongol: { name: "Mongol horseman", role: "Kose Dag · 1243", outfit: "deel", coat: "#3a5a7a", trim: "#c9a23a", hat: "fur", hair: "long", hairColor: "#1f1a17", beard: "droopy", mood: "angry", holdR: "spear", rightArm: 30 },
  osman: { name: "Osman", role: "frontier bey · died c. 1324", outfit: "deel", coat: "#2f6a4a", trim: "#d8c49a", hat: "turban", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#2a211b", mood: "stern", holdR: "sword", rightArm: 40 },
  ghazi: { name: "Frontier warrior", role: "a gazi", outfit: "deel", coat: "#8a6a4a", trim: "#4a3a2a", hat: "turban", hatColor: "#e9e2cc", hair: "none", beard: "moustache", mood: "happy", holdR: "spear", rightArm: 25 },
  byzFarmer: { name: "Byzantine farmer", role: "wants protection", outfit: "peasant", coat: "#7a9a6a", trim: "#3a5a3a", hair: "curly", hairColor: "#4a3a2a", beard: "full", beardColor: "#4a3a2a", mood: "worried", holdR: "hoe", rightArm: 20 },
  orhan: { name: "Orhan", role: "takes Bursa · 1326", ...SULTAN, hat: "turban", hatColor: "#f6f2e6", coat: "#2a55b8", trim: "#d8c49a", beard: "full", mood: "smug", leftArm: 20 },
  // ---- the early sultans ----
  murad1: { name: "Murad I", role: "killed at Kosovo · 1389", ...SULTAN, coat: "#3a7a5a", trim: "#f2e6c8", beard: "full", mood: "stern", holdR: "sword", rightArm: 40 },
  lazar: { name: "Prince Lazar", role: "Serbia · Kosovo 1389", outfit: "armour", coat: "#9aa4b0", trim: P.crimson, hat: "crown", hair: "long", hairColor: "#5a3a22", beard: "full", beardColor: "#5a3a22", mood: "stern", holdR: "sword", rightArm: 40 },
  knight: { name: "Crusader knight", role: "Nicopolis · Varna", outfit: "armour", coat: "#b0b8c4", trim: "#2a55b8", hat: "helmet", hair: "none", mood: "angry", holdR: "sword", rightArm: 80 },
  bayezid: { name: "Bayezid I", role: "the Thunderbolt", ...SULTAN, coat: "#1f4a3a", trim: "#f2e6c8", beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "sword", rightArm: 60 },
  timur: { name: "Timur (Tamerlane)", role: "Ankara · 1402", outfit: "deel", coat: "#4a2a5a", trim: P.gold, hat: "fur", hatColor: "#4a3a2a", hair: "none", beard: "long", beardColor: "#6a5a4a", mood: "smug", holdR: "cane", rightArm: 30 },
  janissary: { name: "Janissary", role: "the 'new troops'", outfit: "gown", coat: "#2a55b8", trim: P.crimson, hat: "bork", hair: "none", beard: "moustache", beardColor: "#3a2a1e", mood: "stern", holdR: "musket", rightArm: 15 },
  devBoy: { name: "Balkan boy", role: "taken by the devshirme", outfit: "peasant", coat: "#c9b07a", trim: "#6a4a2a", hair: "curly", hairColor: "#5a3a22", mood: "worried", leftArm: 20, scale: 0.8 },
  villageMother: { name: "Village mother", role: "the Balkans", outfit: "jacketW", coat: "#9a4a3a", trim: "#f2e6c8", hat: "scarf", hatColor: "#f2f0e8", hair: "long", hairColor: "#4a3a2a", mood: "worried", leftArm: 40 },
  murad2: { name: "Murad II", role: "steps down · comes back", ...SULTAN, coat: "#3a4a8a", trim: "#f2e6c8", beard: "full", mood: "calm", leftArm: 20 },
  mehmed: { name: "Mehmed II", role: "the Conqueror · 21 in 1453", ...SULTAN, coat: P.crimson, trim: P.gold, beard: "goatee", beardColor: "#4a2a1a", mood: "stern", holdR: "sword", rightArm: 60 },
  constantine: { name: "Constantine XI", role: "last Byzantine emperor", outfit: "armour", coat: "#6a2a7a", trim: P.gold, hat: "byzcrown", hair: "western", hairColor: "#5a3a22", beard: "full", beardColor: "#5a3a22", mood: "stern", holdR: "sword", rightArm: 60 },
  urban: { name: "Urban", role: "cannon founder", outfit: "peasant", coat: "#6a4a3a", trim: "#3a2a1a", hair: "western", hairColor: "#8a5a32", beard: "full", beardColor: "#8a5a32", mood: "smug", holdR: "hammer", rightArm: 120 },
  gennadios: { name: "Patriarch Gennadios", role: "named by Mehmed · 1454", outfit: "gown", coat: "#1f1d22", trim: P.gold, hat: "kalim", hair: "long", hairColor: "#cfc8bc", beard: "long", beardColor: "#e8e2d4", mood: "calm", holdR: "book", rightArm: 40 },
  // ---- Selim, Suleiman, the sea ----
  selim: { name: "Selim I", role: "'Yavuz' · the Grim", ...SULTAN, coat: "#5a1e1e", trim: P.gold, beard: "moustache", beardColor: "#1f1a17", mood: "angry", holdR: "sword", rightArm: 70 },
  ismail: { name: "Shah Ismail", role: "Safavid Iran", outfit: "deel", coat: "#2a7a6a", trim: P.gold, hat: "turban", hatColor: P.crimson, hair: "none", beard: "moustache", mood: "stern", holdR: "sword", rightArm: 50 },
  kizilbash: { name: "Kizilbash rider", role: "red caps", outfit: "deel", coat: "#7a3a2a", trim: "#d8c49a", hat: "turban", hatColor: P.crimson, hair: "none", beard: "moustache", mood: "angry", holdR: "spear", rightArm: 30 },
  mamluk: { name: "Mamluk", role: "Egypt and Syria", outfit: "deel", coat: "#d8a84a", trim: "#7a2a2a", hat: "turban", hatColor: "#fbfaf6", hair: "none", beard: "full", beardColor: "#2a211b", mood: "stern", holdR: "sword", rightArm: 50 },
  suleiman: { name: "Suleiman", role: "the Magnificent · Kanuni", ...SULTAN, coat: "#f2ead2", trim: P.gold, hatBand: "#2a55b8", beard: "goatee", beardColor: "#5a3a22", mood: "calm", holdR: "scroll", rightArm: 40 },
  hurrem: { name: "Hurrem (Roxelana)", role: "from Ruthenia · married Suleiman", outfit: "dress", coat: "#b8322a", trim: P.gold, hat: "scarf", hatColor: P.gold, hair: "long", hairColor: "#8a3a1e", mood: "sly", leftArm: 30 },
  ibrahim: { name: "Ibrahim Pasha", role: "grand vizier · executed 1536", ...VIZIER, coat: "#3a6a4a", trim: "#d8c49a", beard: "full", beardColor: "#3a2a1e", mood: "smug", holdR: "papers", rightArm: 40 },
  mustafa: { name: "Prince Mustafa", role: "killed 1553", ...SULTAN, hat: "turban", hatColor: "#f6f2e6", coat: "#2a5a8a", trim: "#d8c49a", beard: "moustache", mood: "worried", leftArm: 20 },
  sinan: { name: "Mimar Sinan", role: "chief architect", outfit: "gown", coat: "#7a5a3a", trim: "#d8c49a", hat: "turban", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#cfc8bc", mood: "happy", holdR: "scroll", rightArm: 50 },
  barbarossa: { name: "Hayreddin Barbarossa", role: "corsair → grand admiral", ...VIZIER, coat: "#2a3a6a", trim: P.crimson, beard: "full", beardColor: "#b8481e", mood: "smug", holdR: "sword", rightArm: 60 },
  hospitaller: { name: "Knight of Saint John", role: "Rhodes · Malta", outfit: "armour", coat: "#1f1d22", trim: "#fbfaf6", hat: "helmet", hair: "none", beard: "full", beardColor: "#5a3a22", mood: "stern", holdR: "sword", rightArm: 50 },
  venetian: { name: "Venetian envoy", role: "the bailo", outfit: "gown", coat: "#7a1e2a", trim: P.gold, hair: "western", hairColor: "#5a3a22", beard: "full", beardColor: "#5a3a22", mood: "worried", holdR: "papers", rightArm: 30 },
  sokollu: { name: "Sokollu Mehmed Pasha", role: "grand vizier · born in Bosnia", ...VIZIER, coat: "#2f5a4a", trim: P.gold, beard: "long", beardColor: "#9a948a", mood: "smug", leftArm: 20 },
  sailor: { name: "Ottoman sailor", role: "galley crew", outfit: "peasant", coat: "#f2f0e8", trim: P.crimson, hat: "fez", hatColor: P.crimson, hair: "none", beard: "moustache", mood: "happy", holdR: "pole", rightArm: 40 },
  drinker: { name: "Coffee-house regular", role: "Istanbul · 1500s", outfit: "gown", coat: "#8a6a3a", trim: "#4a3a2a", hat: "turban", hatColor: "#e9e2cc", hair: "none", beard: "full", beardColor: "#3a2a1e", mood: "happy", leftArm: 50 },
  // ---- the palace and the cage ----
  mehmed3: { name: "Mehmed III", role: "1595", ...SULTAN, coat: "#4a3a6a", trim: P.gold, beard: "full", mood: "stern", leftArm: 20 },
  prince: { name: "Prince in the Cage", role: "the kafes", outfit: "gown", coat: "#7a8aa0", trim: "#3a4a6a", hat: "turban", hatColor: "#e9e2cc", hair: "none", beard: "none", mood: "worried", holdR: "book", rightArm: 40 },
  kosem: { name: "Kosem Sultan", role: "Valide Sultan · regent", outfit: "dress", coat: "#2a5a6a", trim: P.gold, hat: "scarf", hatColor: "#f2f0e8", hair: "long", hairColor: "#2a211b", mood: "sly", holdR: "seal", rightArm: 40 },
  osman2: { name: "Osman II", role: "killed by Janissaries · 1622", ...SULTAN, coat: "#3a6a8a", trim: P.gold, beard: "none", mood: "worried", leftArm: 20 },
  murad4: { name: "Murad IV", role: "bans coffee and tobacco", ...SULTAN, coat: "#2a2a3a", trim: P.crimson, beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "sword", rightArm: 50 },
  koprulu: { name: "Koprulu Mehmed Pasha", role: "grand vizier · 1656", ...VIZIER, coat: "#5a4a2a", trim: P.gold, beard: "long", beardColor: "#e8e2d4", mood: "stern", holdR: "seal", rightArm: 40 },
  // ---- Vienna to the Tulip Era ----
  karaMustafa: { name: "Kara Mustafa Pasha", role: "Vienna · 1683", ...VIZIER, coat: P.crimson, trim: P.gold, beard: "full", beardColor: "#1f1a17", mood: "smug", holdR: "papers", rightArm: 50 },
  sobieski: { name: "Jan III Sobieski", role: "king of Poland", outfit: "deel", coat: "#b8322a", trim: P.gold, hat: "fur", hatColor: "#5a3a22", hair: "none", beard: "moustache", beardColor: "#5a3a22", mood: "stern", holdR: "sword", rightArm: 90 },
  hussar: { name: "Winged hussar", role: "the charge · 12 Sept 1683", outfit: "armour", coat: "#c8ccd4", trim: P.crimson, hat: "helmet", hair: "none", beard: "moustache", mood: "angry", holdR: "spear", rightArm: 60 },
  viennese: { name: "Viennese defender", role: "Starhemberg's garrison", outfit: "uniform", coat: "#f2f0e8", trim: P.crimson, hair: "long", hairColor: "#8a5a32", mood: "stern", holdR: "musket", rightArm: 15 },
  ahmed3: { name: "Ahmed III", role: "the Tulip Era", ...SULTAN, coat: "#d85a8a", trim: P.gold, beard: "full", mood: "happy", leftArm: 30 },
  muteferrika: { name: "Ibrahim Muteferrika", role: "the first Ottoman-Turkish press", outfit: "gown", coat: "#5a6a3a", trim: "#d8c49a", hat: "turban", hatColor: "#f6f2e6", hair: "none", beard: "full", beardColor: "#7a6a5a", mood: "happy", holdR: "book", rightArm: 50 },
  patrona: { name: "Patrona Halil", role: "revolt · 1730", outfit: "peasant", coat: "#7a4a2a", trim: "#3a2a1a", hat: "fez", hatColor: "#8a2a2a", hair: "none", beard: "full", beardColor: "#2a211b", mood: "angry", holdR: "torch", rightArm: 120 },
  frenchLady: { name: "Paris salon", role: "the 'ottomane' seat", outfit: "dress", coat: "#7aa0d0", trim: "#fbfaf6", hair: "bun", hairColor: "#c8a060", mood: "happy", leftArm: 30 },
  russian: { name: "Russian soldier", role: "1700s", outfit: "uniform", coat: "#2f5a3a", trim: P.crimson, hair: "long", hairColor: "#8a6a4a", mood: "stern", holdR: "musket", rightArm: 15 },
  catherine: { name: "Catherine the Great", role: "annexes Crimea · 1783", outfit: "dress", coat: "#2a55b8", trim: P.gold, hat: "crown", hair: "bun", hairColor: "#9a948a", mood: "smug", holdR: "seal", rightArm: 40 },
  selim3: { name: "Selim III", role: "the New Order", ...SULTAN, coat: "#2a6a7a", trim: P.gold, beard: "full", mood: "worried", holdR: "papers", rightArm: 40 },
  nizam: { name: "Nizam-i Cedid soldier", role: "European-style drill", outfit: "uniform", coat: "#2a3a7a", trim: P.crimson, hat: "fez", hatColor: P.crimson, hair: "none", beard: "moustache", mood: "stern", holdR: "musket", rightArm: 15 },
  mahmud2: { name: "Mahmud II", role: "ends the Janissaries · 1826", ...LATE, coat: "#1f2433", trim: P.gold, beard: "full", beardColor: "#1f1a17", mood: "stern", holdR: "papers", rightArm: 40 },
  // ---- the long nineteenth century ----
  greekRebel: { name: "Greek fighter", role: "1821", outfit: "peasant", coat: "#f2f0e8", trim: "#2a55b8", hat: "fez", hatColor: "#b8322a", hair: "long", hairColor: "#2a211b", beard: "moustache", mood: "angry", holdR: "musket", rightArm: 30 },
  muhammadAli: { name: "Muhammad Ali", role: "governor of Egypt", ...VIZIER, coat: "#2a5a3a", trim: P.gold, beard: "long", beardColor: "#e8e2d4", mood: "sly", holdR: "sword", rightArm: 30 },
  official: { name: "Tanzimat official", role: "reform · 1839", ...LATE, coat: "#2a2a3a", trim: "#7a2a2a", beard: "moustache", beardColor: "#2a211b", mood: "calm", holdR: "scroll", rightArm: 50 },
  nightingale: { name: "Florence Nightingale", role: "Uskudar · 1854", outfit: "dress", coat: "#2a2a3a", trim: "#fbfaf6", hat: "scarf", hatColor: "#fbfaf6", hair: "bun", hairColor: "#5a3a22", mood: "calm", holdR: "lantern", rightArm: 40 },
  brCrimea: { name: "British soldier", role: "Crimean War", outfit: "uniform", coat: "#c0302a", trim: "#fbfaf6", hat: "forage", hatColor: "#1f2433", hair: "western", beard: "full", beardColor: "#8a5a32", mood: "stern", holdR: "rifle", rightArm: 15 },
  banker: { name: "European creditor", role: "the Public Debt Administration", outfit: "frock", coat: "#2a2a2a", trim: "#7a7a7a", hat: "fedora", hatColor: "#2a2a2a", hair: "western", beard: "moustache", beardColor: "#8a6a4a", mood: "smug", holdR: "papers", rightArm: 50 },
  abdulhamid: { name: "Abdul Hamid II", role: "1876–1909", ...LATE, coat: "#1f2433", trim: "#7a2a2a", beard: "full", beardColor: "#2a211b", mood: "worried", holdR: "hammer", rightArm: 60 },
  // ---- 1908–1924 ----
  youngTurk: { name: "Young Turk officer", role: "Macedonia · 1908", outfit: "uniform", coat: "#5a5a4a", trim: P.crimson, hat: "kalpak", hatColor: "#3a3430", hair: "none", beard: "moustache", mood: "happy", holdR: "flag", rightArm: 130 },
  enver: { name: "Enver Pasha", role: "war minister", outfit: "uniform", coat: "#6a6a5a", trim: P.gold, hat: "kalpak", hatColor: "#2a2420", hair: "none", beard: "moustache", beardColor: "#1f1a17", mood: "smug", holdR: "papers", rightArm: 40 },
  talat: { name: "Talat Pasha", role: "interior minister", ...LATE, coat: "#2a2a3a", trim: "#7a2a2a", beard: "moustache", beardColor: "#1f1a17", mood: "stern", leftArm: 20 },
  cemal: { name: "Cemal Pasha", role: "navy minister", outfit: "uniform", coat: "#5a5a4a", trim: P.gold, hat: "kalpak", hatColor: "#3a3430", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "stern", leftArm: 20 },
  mehmetcik: { name: "Ottoman soldier", role: "1914–18", outfit: "uniform", coat: "#9a8a5a", trim: "#5a4a2a", hat: "kabalak", hair: "none", beard: "moustache", mood: "stern", holdR: "rifle", rightArm: 15 },
  anzac: { name: "Anzac soldier", role: "Gallipoli · 1915", outfit: "uniform", coat: "#b09a6a", trim: "#5a4a2a", hat: "campaign", hatColor: "#8a7448", hair: "western", mood: "worried", holdR: "rifle", rightArm: 15 },
  tommy: { name: "British soldier", role: "1914–18", outfit: "uniform", coat: "#9a8a5a", trim: "#5a4a2a", hat: "steel", hatColor: "#6a6a4a", hair: "western", mood: "stern", holdR: "rifle", rightArm: 15 },
  indianSoldier: { name: "Indian soldier", role: "Kut · 1916", outfit: "uniform", coat: "#9a8a5a", trim: "#5a4a2a", hat: "turban", hatColor: "#c9b07a", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "worried", holdR: "rifle", rightArm: 15 },
  kemal: { name: "Mustafa Kemal", role: "Gallipoli → Ankara", outfit: "uniform", coat: "#6a6a5a", trim: P.gold, hat: "kalpak", hatColor: "#3a3430", hair: "none", beard: "none", mood: "stern", holdR: "papers", rightArm: 60 },
  armenianW: { name: "Armenian mother", role: "deported · 1915", outfit: "jacketW", coat: "#6a4a5a", trim: "#d8c49a", hat: "scarf", hatColor: "#3a3a4a", hair: "long", hairColor: "#1f1a17", mood: "worried", leftArm: 30 },
  armenianM: { name: "Armenian man", role: "Anatolia · 1915", outfit: "peasant", coat: "#5a5a6a", trim: "#2a2a3a", hair: "western", hairColor: "#1f1a17", beard: "moustache", mood: "worried", leftArm: 20 },
  muslimRefugee: { name: "Muslim refugee", role: "from the Balkans · 1912–13", outfit: "jacketW", coat: "#7a6a4a", trim: "#3a2a1a", hat: "scarf", hatColor: "#f2f0e8", hair: "long", hairColor: "#3a2a1e", mood: "worried", leftArm: 40 },
  hussein: { name: "Sharif Hussein", role: "Mecca · the Arab Revolt", outfit: "gown", coat: "#f2ead2", trim: "#7a5a2a", hat: "turban", hatColor: "#fbfaf6", hair: "none", beard: "long", beardColor: "#e8e2d4", mood: "stern", holdR: "papers", rightArm: 40 },
  arabFighter: { name: "Arab fighter", role: "the Arab Revolt", outfit: "gown", coat: "#e9dcc0", trim: "#7a5a2a", hat: "keffiyeh", hatColor: "#f2f0e8", hair: "none", beard: "full", beardColor: "#1f1a17", mood: "angry", holdR: "rifle", rightArm: 30 },
  diplomat: { name: "Diplomat", role: "Sykes, Picot, Balfour …", outfit: "frock", coat: "#2a2a3a", trim: "#7a2a2a", hair: "parted", hairColor: "#5a3a22", beard: "moustache", beardColor: "#5a3a22", mood: "smug", holdR: "papers", rightArm: 50 },
  mehmed6: { name: "Mehmed VI", role: "the last sultan", ...LATE, coat: "#1f2433", trim: P.gold, beard: "moustache", beardColor: "#cfc8bc", mood: "worried", holdR: "suitcase", rightArm: 10 },
  greekSoldier: { name: "Greek soldier", role: "1919–22", outfit: "uniform", coat: "#8a8a5a", trim: "#2a55b8", hat: "peaked", hatColor: "#6a6a4a", hatBand: "#2a55b8", hair: "western", beard: "moustache", mood: "stern", holdR: "rifle", rightArm: 15 },
  refugee: { name: "Refugee", role: "the 1923 exchange", outfit: "jacketW", coat: "#5a6a8a", trim: "#2a3a5a", hat: "scarf", hatColor: "#3a3a4a", hair: "long", hairColor: "#4a3a2a", mood: "worried", holdR: "suitcase", rightArm: 10 },
  // ---- the republic and after ----
  ataturk: { name: "Ataturk", role: "the new alphabet · 1928", outfit: "suit", coat: "#3a3a4a", trim: "#fbfaf6", hair: "western", hairColor: "#b8a080", beard: "none", mood: "smug", holdR: "papers", rightArm: 90 },
  pupil: { name: "Pupil", role: "learning the Latin letters", outfit: "suit", coat: "#4a5a7a", trim: "#f2c41f", hair: "parted", hairColor: "#1f1a17", mood: "happy", holdR: "book", rightArm: 40, scale: 0.85 },
  ertugrulOsman: { name: "Ertugrul Osman", role: "'the last Ottoman' · New York", outfit: "suit", coat: "#5a5a6a", trim: "#7a2a2a", hair: "western", hairColor: "#e8e2d4", glasses: true, beard: "none", mood: "calm", holdR: "newspaper", rightArm: 40 },
  viewer: { name: "TV viewer", role: "Pakistan · 2020", outfit: "gown", coat: "#3a8a6a", trim: "#f2c41f", hair: "parted", hairColor: "#1f1a17", beard: "full", beardColor: "#1f1a17", mood: "happy", leftArm: 30 },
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

export const OtCastA: React.FC = () => (
  <Sheet
    title="14 OTTOMAN EMPIRE — TODAY, THE STEPPE, BYZANTIUM AND THE FIRST SULTANS"
    rows={[
      ["worshipper", "greekPriest", "secular", "rider", "seljuk", "mongol", "byzEmperor", "byzSoldier", "osman", "ghazi", "byzFarmer", "orhan"],
      ["murad1", "lazar", "knight", "bayezid", "timur", "janissary", "devBoy", "villageMother", "murad2", "mehmed", "constantine", "urban", "gennadios"],
    ]}
    scale={0.46}
  />
);

export const OtCastB: React.FC = () => (
  <Sheet
    title="14 OTTOMAN EMPIRE — SELIM, SULEIMAN, THE SEA, THE PALACE, VIENNA"
    rows={[
      ["selim", "ismail", "kizilbash", "mamluk", "suleiman", "hurrem", "ibrahim", "mustafa", "sinan", "barbarossa", "hospitaller", "venetian", "sokollu"],
      ["sailor", "drinker", "mehmed3", "prince", "kosem", "osman2", "murad4", "koprulu", "karaMustafa", "sobieski", "hussar", "viennese", "ahmed3"],
    ]}
    scale={0.44}
  />
);

export const OtCastC: React.FC = () => (
  <Sheet
    title="14 OTTOMAN EMPIRE — REFORM, THE SICK MAN, 1914–1924, THE REPUBLIC AND TODAY"
    rows={[
      ["muteferrika", "patrona", "frenchLady", "russian", "catherine", "selim3", "nizam", "mahmud2", "greekRebel", "muhammadAli", "official", "nightingale", "brCrimea", "banker"],
      ["abdulhamid", "youngTurk", "enver", "talat", "cemal", "mehmetcik", "anzac", "armenianW", "hussein", "arabFighter", "diplomat", "kemal", "mehmed6", "ataturk", "ertugrulOsman"],
    ]}
    scale={0.4}
  />
);

export const OtCastClose: React.FC = () => {
  const keys = ["osman", "janissary", "mehmed", "suleiman", "hurrem"];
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
