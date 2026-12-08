// 07 Japan — what the film engine needs: base maps, region fills, images, word timings.
// Present-day country outlines come from Natural Earth via tools/japan_outlines.py; historical regions there are
// approximate, like every historical border on the channel's maps. The coastline mask is the global one from 05 America.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import pacific from "../../../public/maps/us-pacific.json";
import asia from "../../../public/maps/jp-asia.json";
import japan from "../../../public/maps/jp-japan.json";
import kanto from "../../../public/maps/jp-kanto.json";
import coast from "../../../public/maps/outline-us-land.json";
import outlines from "../../../public/maps/outline-jp.json";
import beatsJson from "../../../Stories/07_Japan/beats.json";
import wordsJson from "../../../Stories/07_Japan/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The black ships",
  "The shaking islands",
  "Rice, iron and a shaman queen",
  "Reinvention one: borrowing from China",
  "Poets and hired swords",
  "The shogun",
  "The divine wind",
  "The country at war",
  "Guns and the three unifiers",
  "The patient man and the locked door",
  "Reinvention three: the Meiji sprint",
  "Empire",
  "The road to war",
  "The Pacific War",
  "Reinvention four: from ashes to bullet trains",
  "The fifth test",
  "The fifth reinvention",
];
/** The chapter scroll's medallions (one per chapter). */
export const YEARS = ["1853", "Jomon", "300 BC", "538", "1000", "1185", "1274", "1467", "1543", "1600", "1868", "1905", "1923", "1941", "1945", "1989", "today"];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2652) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const WO = world as MapMeta;
export const PA = pacific as MapMeta;
export const AS = asia as MapMeta;
export const JP = japan as MapMeta;
export const KA = kanto as MapMeta;

const O = outlines as unknown as Record<string, Rings>;

export const kit: StoryKit = {
  maps: {
    wo: { name: "us-world", meta: WO },
    pa: { name: "us-pacific", meta: PA },
    as: { name: "jp-asia", meta: AS },
    jp: { name: "jp-japan", meta: JP },
    ka: { name: "jp-kanto", meta: KA },
  },
  regions: { ...O },
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/07_Japan",
  words,
  // smaller host (user, 2026-12-03: "like we have in Bazinga Reality latest stories")
  host: { map: 0.66, card: 0.7, close: 0.85 },
};

// places (lon, lat); the Pacific map runs past 180°: Pearl Harbor = −157.95 + 360
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  uraga: p(139.72, 35.24),
  edo: p(139.76, 35.68),
  kurihama: p(139.69, 35.22),
  yokohama: p(139.64, 35.44),
  tokyo: p(139.69, 35.69),
  kyoto: p(135.77, 35.01),
  nara: p(135.8, 34.69),
  osaka: p(135.5, 34.69),
  hiroshima: p(132.46, 34.39),
  nagasaki: p(129.87, 32.75),
  tsushima: p(129.3, 34.4),
  tsushimaStrait: p(129.6, 34.2),
  pearlHarbor: p(202.05, 21.36),
  washington: p(-77.04, 38.9),
  stPetersburg: p(30.31, 59.94),
  vladivostok: p(131.89, 43.12),
  honshu: p(138.5, 36.4),
  hokkaido: p(142.8, 43.4),
  kyushu: p(130.9, 32.6),
  shikoku: p(133.5, 33.7),
};
