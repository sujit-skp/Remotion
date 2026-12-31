// 002 Canada — the cast in the Bean style. Blue = America's side, red = Britain and Canada, green = the Fenians.
// Native people wear period coats and head-cloths taken from portraits and written descriptions, never costume feathers.
import type { BeanProps } from "../../kit/Bean";
type Look = Omit<BeanProps, "x" | "y">;
const W = "#fbfaf6";
const SUIT = { outfit: "suit" as const, coat: "#26304a", hat: "none" as const };
const FROCK = { outfit: "frock" as const, trim: W, hat: "none" as const };
const RED = { outfit: "uniform" as const, coat: "#c8322c", trim: W, hat: "plumed" as const, hatColor: "#1f1d22", hair: "none" as const };
const BLUE = { outfit: "uniform" as const, coat: "#2a4a8a", trim: W, hair: "none" as const };

export const CAST: Record<string, Look & { name: string; role: string; scale?: number }> = {
  // ---- 1774–1791 ----
  delegate: { name: "Member of Congress", role: "Philadelphia · 1774", ...FROCK, coat: "#3a5a4a", hair: "long", hairColor: "#e9e4da", mood: "smug", holdR: "pen", rightArm: 60 },
  delegate2: { name: "Member of Congress", role: "Philadelphia · 1774", ...FROCK, coat: "#6a3a3a", hair: "western", hairColor: "#8a5a32", mood: "stern", rightArm: 60 },
  habitant: { name: "Quebec farmer", role: "1774", outfit: "peasant", coat: "#8a9aa8", trim: "#c8322c", hat: "redwrap", hatColor: "#c8322c", hair: "none", mood: "surprised", rightArm: 60 },
  habitante: { name: "Quebec farm woman", role: "1775", outfit: "dress", coat: "#4a7aa8", trim: W, hat: "scarf", hatColor: W, hair: "none", mood: "worried", rightArm: 40 },
  cure: { name: "Village priest", role: "Quebec · 1774", outfit: "gown", coat: "#26242c", trim: W, hair: "western", hairColor: "#8a8a8a", mood: "angry", holdR: "book", rightArm: 50 },
  continental: { name: "Continental soldier", role: "1775", outfit: "uniform", coat: "#8a6a42", trim: "#e9dcc0", hat: "campaign", hatColor: "#3a3029", hair: "none", mood: "worried", holdR: "musket", rightArm: 18 },
  arnold: { name: "Benedict Arnold", role: "Maine to Quebec · 1775", ...BLUE, trim: "#e3b54a", hat: "campaign", hatColor: "#1f1d22", mood: "stern", rightArm: 80 },
  montgomery: { name: "Richard Montgomery", role: "General · 1775", ...BLUE, trim: "#e9dcc0", boards: "#e3b54a", hair: "western", hairColor: "#5a3a22", mood: "stern", holdR: "sword", rightArm: 120 },
  franklin: { name: "Benjamin Franklin", role: "aged 70 · 1776", ...FROCK, coat: "#7a5a3a", hair: "long", hairColor: "#c9c4ba", glasses: true, mood: "happy", rightArm: 60 },
  loyalist: { name: "Loyalist", role: "1784", ...FROCK, coat: "#5a4a6a", hat: "campaign", hatColor: "#3a3029", hair: "none", mood: "worried", holdR: "sack", rightArm: 25 },
  loyalistW: { name: "Loyalist woman", role: "1784", outfit: "dress", coat: "#b8604a", trim: W, hair: "bun", hairColor: "#6a3f22", mood: "worried", holdR: "suitcase", rightArm: 18 },
  redcoat: { name: "British soldier", role: "1775–1814", ...RED, mood: "stern", holdR: "musket", rightArm: 18 },
  // ---- 1812 ----
  hull: { name: "William Hull", role: "General · 1812", ...BLUE, boards: "#e3b54a", hair: "western", hairColor: "#f0ece4", mood: "worried", rightArm: 60 },
  brock: { name: "Isaac Brock", role: "General · 1812", ...RED, boards: "#e3b54a", hat: "none", hair: "western", hairColor: "#c08a4a", mood: "smug", rightArm: 60, scale: 1.06 },
  tecumseh: { name: "Tecumseh", role: "Shawnee leader", outfit: "frock", coat: "#a8713a", trim: "#e9dcc0", hat: "turban", hatColor: "#b8332a", hair: "none", mood: "stern", rightArm: 60, scale: 1.04 },
  warrior: { name: "Shawnee warrior", role: "1812", outfit: "peasant", coat: "#6a7a8a", trim: "#b8332a", hat: "turban", hatColor: "#3f6a8a", hair: "none", mood: "stern", holdR: "musket", rightArm: 18 },
  farmer: { name: "Upper Canada farmer", role: "1812", outfit: "peasant", coat: "#7a8a4a", trim: "#e9dcc0", hat: "campaign", hatColor: "#e2c07a", hair: "none", mood: "worried", holdR: "hoe", rightArm: 30 },
  militia: { name: "New York militiaman", role: "1812", outfit: "peasant", coat: "#4a6a9a", trim: "#e9dcc0", hat: "campaign", hatColor: "#3a3029", hair: "none", mood: "stern", rightArm: 30 },
  usReg: { name: "American soldier", role: "1812–14", ...BLUE, hat: "plumed", hatColor: "#1f1d22", mood: "stern", holdR: "musket", rightArm: 18 },
  envoy: { name: "Peace negotiator", role: "Ghent · 1814", ...FROCK, coat: "#26304a", hair: "western", hairColor: "#c9c4ba", mood: "calm", holdR: "pen", rightArm: 60 },
  envoyGB: { name: "British negotiator", role: "Ghent · 1814", ...FROCK, coat: "#8a2a2a", hair: "western", hairColor: "#6a5a4a", mood: "calm", rightArm: 60 },
  // ---- 1837–38 ----
  governor: { name: "A governor", role: "the Canadas · 1837", ...FROCK, coat: "#8a2a3a", trim: "#e3b54a", hair: "western", hairColor: "#c9c4ba", mood: "smug", rightArm: 30 },
  rebel: { name: "Rebel leader", role: "1837", ...FROCK, coat: "#4a5a3a", hair: "curly", hairColor: "#b8602a", mood: "angry", holdR: "papers", rightArm: 140 },
  hunter: { name: "Hunters’ Lodge member", role: "1838", outfit: "peasant", coat: "#6a5238", trim: "#c9a878", hat: "fur", hatColor: "#6a4a2a", hair: "none", mood: "sly", rightArm: 60 },
  grocer: { name: "The grocer vice president", role: "Cleveland · 1838", ...SUIT, coat: "#5a7a5a", trim: "#b8332a", hair: "parted", hairColor: "#6a3f22", beard: "moustache", beardColor: "#6a3f22", mood: "happy", rightArm: 60 },
  schoultz: { name: "Nils von Schoultz", role: "the windmill · 1838", outfit: "greatcoat", coat: "#3a5a7a", trim: "#e3b54a", hair: "parted", hairColor: "#c9973a", beard: "moustache", beardColor: "#c9973a", mood: "stern", holdR: "sword", rightArm: 120 },
  macYoung: { name: "John A. Macdonald, 23", role: "lawyer · Kingston 1838", ...FROCK, coat: "#26304a", hair: "curly", hairColor: "#2a1f18", mood: "worried", holdR: "papers", rightArm: 60 },
  militiaCA: { name: "Canadian militia", role: "Prescott · 1838", ...RED, hat: "forage", hatColor: "#26304a", mood: "stern", holdR: "rifle", rightArm: 18 },
  judge: { name: "Officer of the court", role: "Kingston · 1838", ...RED, hat: "none", boards: "#e3b54a", hair: "western", hairColor: "#c9c4ba", mood: "stern", rightArm: 40 },
  // ---- 1846–1859 ----
  polk: { name: "James K. Polk", role: "President · 1845–49", ...FROCK, coat: "#1f1d22", hair: "long", hairColor: "#c9c4ba", mood: "stern", rightArm: 60 },
  cutlar: { name: "Lyman Cutlar", role: "potato farmer · 1859", outfit: "peasant", coat: "#b8604a", trim: "#e9dcc0", hat: "campaign", hatColor: "#a8845a", hair: "none", beard: "full", beardColor: "#7a4a24", mood: "angry", holdR: "rifle", rightArm: 70 },
  hbc: { name: "The Company’s man", role: "Hudson’s Bay Company", ...FROCK, coat: "#8a2a2a", trim: "#e3b54a", hat: "fedora", hatColor: "#1f1d22", hair: "none", beard: "moustache", beardColor: "#2a211b", mood: "angry", rightArm: 100 },
  baynes: { name: "Robert Baynes", role: "Rear Admiral · 1859", outfit: "uniform", coat: "#1f2a4a", trim: "#e3b54a", boards: "#e3b54a", hat: "peaked", hatColor: "#1f2a4a", hatBand: "#e3b54a", hair: "none", beard: "full", beardColor: "#d8d4cc", mood: "stern", rightArm: 60 },
  bluecoat: { name: "US infantryman", role: "1859–66", ...BLUE, coat: "#2a4a7a", hat: "forage", hatColor: "#26304a", mood: "stern", holdR: "rifle", rightArm: 18 },
  marineGB: { name: "Royal Marine", role: "San Juan · 1860s", ...RED, hat: "forage", hatColor: "#26304a", mood: "happy", rightArm: 60 },
  wilhelm: { name: "Wilhelm I", role: "German Emperor · 1872", outfit: "uniform", coat: "#26304a", trim: "#c8322c", boards: "#e3b54a", hat: "pickel", hair: "none", beard: "full", beardColor: "#f0ece4", mood: "stern", rightArm: 60 },
  // ---- 1866–1871 ----
  fenian: { name: "Fenian", role: "June 1866", outfit: "uniform", coat: "#3f8a4a", trim: "#e3b54a", hat: "forage", hatColor: "#26304a", hair: "none", mood: "stern", holdR: "rifle", rightArm: 18 },
  fenian2: { name: "Fenian", role: "June 1866", outfit: "peasant", coat: "#4f7a4a", trim: "#e9dcc0", hat: "campaign", hatColor: "#5a4632", hair: "none", beard: "full", beardColor: "#b8602a", mood: "happy", holdR: "rifle", rightArm: 18 },
  oneill: { name: "John O’Neill", role: "Fenian commander · 1866", outfit: "uniform", coat: "#2f7a42", trim: "#e3b54a", boards: "#e3b54a", hat: "none", hair: "parted", hairColor: "#2a211b", beard: "droopy", beardColor: "#2a211b", mood: "stern", holdR: "sword", rightArm: 120 },
  student: { name: "University volunteer", role: "Ridgeway · 1866", outfit: "uniform", coat: "#2f4a3a", trim: "#c8322c", hat: "forage", hatColor: "#2f4a3a", hair: "none", glasses: true, mood: "worried", holdR: "rifle", rightArm: 18 },
  volunteer: { name: "Canadian volunteer", role: "Ridgeway · 1866", ...RED, hat: "forage", hatColor: "#26304a", mood: "worried", holdR: "rifle", rightArm: 18 },
  banks: { name: "Nathaniel Banks", role: "Congress · 1866", ...FROCK, coat: "#26304a", hair: "western", hairColor: "#6a5a4a", beard: "droopy", beardColor: "#6a5a4a", mood: "smug", holdR: "scroll", rightArm: 70 },
  mac: { name: "John A. Macdonald", role: "Prime Minister from 1867", ...FROCK, coat: "#1f1d22", trim: "#c8322c", hair: "curly", hairColor: "#8a8078", mood: "sly", rightArm: 60 },
  colonyA: { name: "A colonial politician", role: "1864–67", ...FROCK, coat: "#6a5a3a", hair: "none", beard: "full", beardColor: "#8a6a4a", mood: "angry", rightArm: 60 },
  colonyB: { name: "A colonial politician", role: "1864–67", ...FROCK, coat: "#3a5a6a", hair: "parted", hairColor: "#2a211b", beard: "moustache", beardColor: "#2a211b", mood: "angry", rightArm: 60 },
  seward: { name: "William H. Seward", role: "Secretary of State · 1867", ...FROCK, coat: "#3a3a46", trim: "#26508f", hair: "western", hairColor: "#f0ece4", mood: "smug", rightArm: 60 },
  sumner: { name: "Charles Sumner", role: "Senator · 1869", ...FROCK, coat: "#4a3a5a", hair: "long", hairColor: "#8a8078", mood: "stern", holdR: "papers", rightArm: 60 },
  grantC: { name: "Ulysses S. Grant", role: "President · 1869–77", ...SUIT, coat: "#1f1d22", trim: "#26508f", hair: "parted", hairColor: "#5a3a22", beard: "full", beardColor: "#5a3a22", mood: "calm", rightArm: 60 },
  britMin: { name: "British minister", role: "1869–72", ...FROCK, coat: "#8a2a2a", hair: "parted", hairColor: "#8a6a4a", beard: "full", beardColor: "#8a6a4a", mood: "worried", rightArm: 50 },
  riel: { name: "Louis Riel", role: "Red River · 1869–70", outfit: "suit", coat: "#3a3029", trim: "#c8322c", hair: "curly", hairColor: "#3a2a1c", beard: "droopy", beardColor: "#3a2a1c", mood: "stern", rightArm: 60 },
  metis: { name: "Métis hunter", role: "Red River · 1870", outfit: "peasant", coat: "#4a6a8a", trim: "#c8322c", hat: "campaign", hatColor: "#4a3a2a", hair: "long", hairColor: "#1f1a17", mood: "stern", rightArm: 30 },
  metisW: { name: "Métis woman", role: "Red River · 1870", outfit: "dress", coat: "#2f5a5a", trim: "#c8322c", hair: "long", hairColor: "#1f1a17", mood: "stern", rightArm: 30 },
  plains: { name: "Plains Cree man", role: "1870s", outfit: "deel", coat: "#a8713a", trim: "#e9dcc0", hair: "long", hairColor: "#1f1a17", mood: "stern", rightArm: 30 },
  settlerBC: { name: "British Columbian", role: "1869–71", ...SUIT, coat: "#5a6a4a", trim: "#e3b54a", hat: "fedora", hatColor: "#4a3a2a", hair: "none", beard: "moustache", beardColor: "#4a3a2a", mood: "worried", rightArm: 50 },
  navvy: { name: "Railway worker", role: "1880s", outfit: "peasant", coat: "#c98f52", trim: "#e9dcc0", hat: "campaign", hatColor: "#6a4a2a", hair: "none", mood: "stern", holdR: "pickaxe", rightArm: 110 },
  // ---- 1911–1938 ----
  laurier: { name: "Wilfrid Laurier", role: "Prime Minister 1896–1911", ...FROCK, coat: "#3a3f52", trim: "#c8322c", hair: "long", hairColor: "#f0ece4", mood: "calm", rightArm: 60 },
  taft: { name: "William H. Taft", role: "President · 1909–13", ...SUIT, coat: "#4a4a5a", trim: "#26508f", hair: "parted", hairColor: "#9a8a72", beard: "droopy", beardColor: "#9a8a72", mood: "happy", rightArm: 60, scale: 1.1 },
  clark: { name: "Champ Clark", role: "Congress · 1911", ...FROCK, coat: "#1f1d22", trim: "#26508f", hair: "western", hairColor: "#f0ece4", mood: "happy", rightArm: 150 },
  wheat: { name: "Prairie farmer", role: "1911", outfit: "peasant", coat: "#c8a24a", trim: "#4a6a8a", hat: "campaign", hatColor: "#e2c07a", hair: "none", beard: "moustache", beardColor: "#6a4a2a", mood: "happy", rightArm: 60 },
  voter: { name: "Canadian voter", role: "1911", ...SUIT, coat: "#7a4a3a", trim: "#26508f", hat: "fedora", hatColor: "#3a3029", hair: "none", mood: "angry", holdR: "papers", rightArm: 80 },
  voterW: { name: "Canadian", role: "1911", outfit: "dress", coat: "#b8332a", trim: W, hair: "bun", hairColor: "#5a3a22", mood: "angry", rightArm: 60 },
  buster: { name: "James “Buster” Brown", role: "Defence Scheme No. 1 · 1921", outfit: "uniform", coat: "#9a8a5a", trim: "#c8322c", boards: "#c8322c", hat: "peaked", hatColor: "#9a8a5a", hatBand: "#c8322c", hair: "none", beard: "moustache", beardColor: "#6a4a2a", mood: "smug", rightArm: 60 },
  busterCiv: { name: "Buster, in plain clothes", role: "Vermont · 1920s", ...SUIT, coat: "#8a7a5a", trim: "#c8322c", hat: "fedora", hatColor: "#6a4a2a", hair: "none", beard: "moustache", beardColor: "#6a4a2a", mood: "sly", holdR: "pen", rightArm: 60 },
  vermonter: { name: "Vermonter", role: "1920s", outfit: "peasant", coat: "#c8322c", trim: "#e9dcc0", hat: "campaign", hatColor: "#4a3a2a", hair: "none", beard: "full", beardColor: "#8a8a8a", mood: "happy", rightArm: 140 },
  planner: { name: "US Army planner", role: "War Plan Red · 1930", outfit: "uniform", coat: "#8a7a4a", trim: "#5a4a2a", boards: "#5a4a2a", hair: "parted", hairColor: "#5a3a22", glasses: true, mood: "calm", holdR: "pen", rightArm: 60 },
  fdr: { name: "Franklin D. Roosevelt", role: "President · 1933–45", ...SUIT, coat: "#4a5a7a", trim: "#26508f", hair: "parted", hairColor: "#8a8a8a", glasses: true, mood: "happy", rightArm: 120 },
  king: { name: "W. L. Mackenzie King", role: "Prime Minister", ...SUIT, coat: "#3a3a46", trim: "#c8322c", hair: "none", mood: "calm", rightArm: 50 },
  // ---- 1948–49 ----
  nfFisher: { name: "Newfoundland fisherman", role: "1948", outfit: "peasant", coat: "#2f5a8a", trim: "#e9dcc0", hat: "souwester", hatColor: "#f0c23a", hair: "none", beard: "full", beardColor: "#8a8a8a", mood: "worried", rightArm: 60 },
  nfWoman: { name: "Newfoundlander", role: "1948", outfit: "dress", coat: "#5a8a6a", trim: W, hair: "bob", hairColor: "#8a4a24", mood: "calm", rightArm: 60 },
  gi: { name: "American airman", role: "Newfoundland · 1940s", outfit: "uniform", coat: "#8a7a4a", trim: "#5a4a2a", hat: "peaked", hatColor: "#8a7a4a", hatBand: "#5a4a2a", hatStar: "#e3b54a", hair: "none", mood: "happy", rightArm: 60 },
  // ---- 2024–2026 ----
  trump: { name: "Donald Trump", role: "President of the United States", ...SUIT, trim: "#d0332a", hair: "parted", hairColor: "#e8b84a", mood: "stern", rightArm: 70, scale: 1.04 },
  trudeau: { name: "Justin Trudeau", role: "Prime Minister 2015–25", ...SUIT, coat: "#3a4a6a", trim: "#c8322c", hair: "parted", hairColor: "#4a3324", mood: "worried", rightArm: 40 },
  carney: { name: "Mark Carney", role: "Prime Minister from 2025", ...SUIT, coat: "#2a3550", trim: "#c8322c", hair: "parted", hairColor: "#9a948a", mood: "calm", rightArm: 60 },
  minister: { name: "A minister", role: "2024–26", ...SUIT, coat: "#4a4a5a", trim: "#e3b54a", hair: "parted", hairColor: "#2a211b", glasses: true, mood: "worried", rightArm: 40 },
  fan: { name: "Hockey fan", role: "2025", outfit: "peasant", coat: "#d32f2f", trim: W, hair: "parted", hairColor: "#5a3a22", mood: "angry", rightArm: 130 },
  fanW: { name: "Hockey fan", role: "2025", outfit: "peasant", coat: W, trim: "#d32f2f", hair: "long", hairColor: "#8a4a24", mood: "angry", rightArm: 130 },
  oilman: { name: "Alberta oil worker", role: "2026", outfit: "peasant", coat: "#e8842a", trim: "#f7e36a", hat: "steel", hatColor: "#f0c23a", hair: "none", mood: "stern", rightArm: 60 },
  rancher: { name: "Alberta rancher", role: "2026", outfit: "peasant", coat: "#4a6a9a", trim: "#e9dcc0", hat: "campaign", hatColor: "#c9a878", hair: "none", beard: "moustache", beardColor: "#8a8a8a", mood: "calm", rightArm: 60 },
  today: { name: "Canadian today", role: "2026", outfit: "suit", coat: "#4a8a9a", trim: W, hair: "bob", hairColor: "#2a1f18", mood: "calm", rightArm: 60 },
  elder: { name: "First Nations elder", role: "2026", outfit: "suit", coat: "#7a3a3a", trim: "#e3b54a", hair: "long", hairColor: "#c9c4ba", mood: "stern", holdR: "papers", rightArm: 60 },
};
