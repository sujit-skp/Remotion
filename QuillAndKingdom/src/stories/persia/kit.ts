// 15 Persia / Iran — what the film engine needs: the 3D terrain map pe-iran (20…76°E × 14…46°N: Greece to the Indus,
// the Caucasus to Arabia; made by tools/crop_s2.py --gibs + tools/crop_dem.py), places, word timings. Scenes are "draw"
// shots with Bean figures (Bean.tsx), as in 10 Taiping … 14 Ottoman.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/15_Persia/beats.json";
import wordsJson from "../../../Stories/15_Persia/words.json";
import { REGIONS } from "./regions";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The Nine-Inch Ghost",
  "The Clay Seal",
  "Fire and Iron",
  "The Great Amnesia",
  "The Scribes Who Outlived the Swords",
  "Red Hats and Turquoise Domes",
  "The Dig and the Name",
  "The Shah Who Woke a Ghost",
  "The Return",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2672) + 3.5);
export const IMG = "stories/15_Persia";

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: REGIONS,
  land: (coast as { rings: Rings }).rings,
  imgRoot: IMG,
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  pasargadae: p(53.17, 30.2),
  persepolis: p(52.89, 29.93),
  naqshRustam: p(52.87, 29.99),
  shiraz: p(52.53, 29.61),
  isfahan: p(51.67, 32.65),
  tehran: p(51.39, 35.69),
  tabriz: p(46.29, 38.08),
  ardabil: p(48.29, 38.25),
  susa: p(48.25, 32.19),
  sardis: p(28.04, 38.49),
  babylon: p(44.42, 32.54),
  opis: p(44.5, 33.5),
  baghdad: p(44.36, 33.31),
  ctesiphon: p(44.58, 33.09),
  behistun: p(47.44, 34.39),
  ecbatana: p(48.52, 34.8),
  athens: p(23.73, 37.98),
  marathon: p(23.97, 38.15),
  salamis: p(23.5, 37.95),
  thermopylae: p(22.54, 38.8),
  gaugamela: p(43.45, 36.56),
  issus: p(36.2, 36.83),
  granicus: p(27.3, 40.2),
  carrhae: p(39.03, 36.87),
  edessa: p(38.79, 37.16),
  shushtar: p(48.85, 32.05),
  qadisiyyah: p(44.4, 31.8),
  nahavand: p(48.37, 34.19),
  merv: p(61.83, 37.66),
  tus: p(59.48, 36.49),
  nishapur: p(58.8, 36.21),
  bukhara: p(64.42, 39.77),
  samarkand: p(66.96, 39.65),
  herat: p(62.2, 34.35),
  balkh: p(66.9, 36.76),
  rayy: p(51.43, 35.59),
  chaldiran: p(44.4, 39.1),
  hormuz: p(56.46, 27.09),
  kandahar: p(65.71, 31.61),
  delhi: p(77.21, 28.61),
  gulistan: p(46.6, 40.4),
  turkmenchay: p(47.34, 37.6),
  aras: p(45.4, 39.4),
  tiflis: p(44.79, 41.72),
  baku: p(49.87, 40.41),
  erivan: p(44.51, 40.18),
  masjedSoleyman: p(49.29, 31.94),
  abadan: p(48.3, 30.34),
  mosul: p(43.13, 36.34),
  najaf: p(44.32, 32.0),
  medina: p(39.61, 24.47),
  damascus: p(36.29, 33.51),
  jerusalem: p(35.21, 31.77),
  constantinople: p(28.98, 41.01),
};
