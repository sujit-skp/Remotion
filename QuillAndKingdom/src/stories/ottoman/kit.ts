// 14 Ottoman Empire — what the film engine needs: 3D terrain maps (ot-med: −6…64°E × 10…52°N, the empire's whole stage;
// ot-straits: 25…32°E × 38.8…42.4°N, Istanbul, Bursa, Gallipoli, Edirne), places, word timings. Scenes are "draw"
// shots with Bean figures (Bean.tsx), as in 10 Taiping … 13 Boxer Rebellion.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/14_OttomanEmpire/beats.json";
import wordsJson from "../../../Stories/14_OttomanEmpire/words.json";
import { REGIONS } from "./regions";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Whose building is this?",
  "Riders at the edge of the world",
  "The bridge to Europe",
  "The thunderbolt in a cage",
  "The boy sultan",
  "Ships over the hill",
  "The grim sultan",
  "The Lawgiver",
  "Masters of the sea",
  "The palace and the cage",
  "The second road to Vienna",
  "Tulips, printing, and Russia",
  "The sick man and his creditors",
  "The sultan who trusted no one",
  "The last war",
  "The last sultan",
  "The map they left behind",
  "The empire on screen",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2800) + 3.5);

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: REGIONS,
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/14_OttomanEmpire",
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  istanbul: p(28.976, 41.008),
  hagia: p(28.98, 41.0086),
  galata: p(28.974, 41.026),
  bursa: p(29.061, 40.183),
  sogut: p(30.18, 40.017),
  nicomedia: p(29.92, 40.77), // Bapheus, near Nicomedia (Izmit)
  gallipoli: p(26.67, 40.41),
  edirne: p(26.556, 41.677),
  konya: p(32.49, 37.87),
  manzikert: p(42.54, 39.14),
  koseDag: p(38.4, 40.1),
  kosovo: p(21.1, 42.69),
  nicopolis: p(24.9, 43.7),
  ankara: p(32.85, 39.93),
  varna: p(27.91, 43.21),
  belgrade: p(20.46, 44.79),
  mohacs: p(18.68, 45.99),
  buda: p(19.04, 47.5),
  vienna: p(16.37, 48.21),
  rhodes: p(28.22, 36.43),
  chaldiran: p(44.4, 39.1),
  tabriz: p(46.29, 38.08),
  aleppo: p(37.16, 36.2),
  margDabiq: p(37.25, 36.53),
  cairo: p(31.24, 30.04),
  mecca: p(39.83, 21.42),
  medina: p(39.61, 24.47),
  baghdad: p(44.36, 33.31),
  algiers: p(3.06, 36.75),
  preveza: p(20.75, 38.96),
  malta: p(14.51, 35.9),
  nicosia: p(33.36, 35.17),
  lepanto: p(21.83, 38.39),
  crete: p(24.9, 35.24),
  karlowitz: p(19.93, 45.2),
  bakhchysarai: p(33.86, 44.75),
  navarino: p(21.67, 36.91),
  athens: p(23.73, 37.98),
  sevastopol: p(33.52, 44.62),
  uskudar: p(29.02, 41.02),
  sarikamis: p(42.56, 40.33),
  kut: p(45.82, 32.5),
  damascus: p(36.29, 33.51),
  jerusalem: p(35.21, 31.77),
  mudros: p(25.27, 39.87),
  izmir: p(27.14, 38.42),
  samsun: p(36.33, 41.29),
  sakarya: p(32.15, 39.58),
  lausanne: p(6.63, 46.52),
  mosul: p(43.13, 36.34),
  sarajevo: p(18.41, 43.86),
  antakya: p(36.16, 36.2),
  tripoli: p(13.19, 32.89),
  athensPiraeus: p(23.64, 37.94),
};

/** zoom that shows `deg` degrees of latitude on a flat SatMap */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);
