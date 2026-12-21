// 13 Boxer Rebellion — what the film engine needs: the reused 08 China terrain map (cn-asia: East Asia, 70–140°E × 15–55°N),
// places, word timings. Scenes are "draw" shots with Bean figures (Bean.tsx), as in 10 Taiping / 11 Manchukuo / 12 Cixi.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/13_BoxerRebellion/beats.json";
import wordsJson from "../../../Stories/13_BoxerRebellion/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The garden of blood silver",
  "The river that broke the sky",
  "Spirit boxing",
  "The gamble of June 1900",
  "Fifty-five days inside a glass cage",
  "The forgotten siege",
  "Eight flags in the summer heat",
  "Ashes, loot, and the road to Xi'an",
  "The 450-million-tael ledger",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2700) + 3.5);

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/13_BoxerRebellion",
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  beijing: p(116.4074, 39.9042),
  tianjin: p(117.2008, 39.0842),
  dagu: p(117.7, 38.97), // the Dagu (Taku) Forts at the Hai River mouth
  langfang: p(116.6838, 39.5381),
  fengtai: p(116.287, 39.8585),
  baoding: p(115.4646, 38.8739),
  tongzhou: p(116.6563, 39.9097),
  yongqing: p(116.4987, 39.3215),
  jinan: p(117.1205, 36.6512), // Shandong's capital
  juye: p(116.0956, 35.3966),
  qingdao: p(120.3826, 36.0671), // Jiaozhou Bay
  weihaiwei: p(122.1201, 37.5131),
  portArthur: p(121.2617, 38.812),
  guangzhouwan: p(110.3594, 21.2707), // Zhanjiang
  taiyuan: p(112.5489, 37.8706),
  xian: p(108.9398, 34.3416),
  nanjing: p(118.7969, 32.0603),
  wuchang: p(114.3055, 30.5928),
  guangzhou: p(113.2644, 23.1291),
  shanghai: p(121.4737, 31.2304),
  blagoveshchensk: p(127.5272, 50.2907),
  yellowMouthOld: p(120.3, 34.3), // pre-1855 mouth, north Jiangsu
  yellowMouthNew: p(118.95, 37.75), // post-1855 mouth, Bohai
  tongwaxiang: p(114.8, 34.9), // the 1855 breach near Lanyang
};
