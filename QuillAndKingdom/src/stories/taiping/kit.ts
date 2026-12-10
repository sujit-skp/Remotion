// 10 Taiping — what the film engine needs: the reused 08 China terrain map (cn-asia: East Asia, 70–140°E × 15–55°N, NASA
// Blue Marble NG on real relief), places, images, word timings. Scenes are "draw" shots with Bean figures (Bean.tsx).
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/10_Taiping/beats.json";
import wordsJson from "../../../Stories/10_Taiping/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The tunnel under Heaven",
  "The examination hall and the fever dream",
  "Fire in the Thistle Mountains",
  "The march to Zion",
  "The bloodbath of 1856",
  "The scholar's army",
  "The fall of Heaven",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 3085) + 3.5);

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/10_Taiping",
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  nanjing: p(118.7969, 32.0603),
  canton: p(113.2644, 23.1291),
  huaxian: p(113.22, 23.40), // Hua County (Huadu), Guanlubu village area
  jintian: p(110.04, 23.42), // Jintian, Guiping, Guangxi
  beijing: p(116.4074, 39.9042),
  shanghai: p(121.4737, 31.2304),
  wuchang: p(114.31, 30.55),
  changsha: p(112.9388, 28.2282),
};
