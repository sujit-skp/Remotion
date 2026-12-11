// 11 Manchukuo — what the film engine needs: the reused 08 China terrain map (cn-asia: East Asia, 70–140°E × 15–55°N),
// places, word timings. Scenes are "draw" shots with Bean figures (Bean.tsx), as in 10 Taiping.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/11_Manchukuo/beats.json";
import wordsJson from "../../../Stories/11_Manchukuo/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The tarmac at Shenyang",
  "The vacuum between three empires",
  "Five feet of track",
  "The smuggled emperor",
  "Xinjing and the illusion of utopia",
  "The settler gamble",
  "The Pingfang secret",
  "Eleven days in August",
  "The gardener of Beijing",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2873) + 3.5);

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/11_Manchukuo",
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  xinjing: p(125.3245, 43.8868), // Changchun
  mukden: p(123.4315, 41.8057), // Shenyang
  harbin: p(126.6424, 45.7569),
  dalian: p(121.6147, 38.914),
  beijing: p(116.4074, 39.9042),
  tianjin: p(117.2008, 39.0842),
  tokyo: p(139.6917, 35.6895),
  seoul: p(126.978, 37.5665),
};

/** Manchukuo at its largest (with Rehe/Jehol, 1933–45) — a hand-traced outline, approximate, for map shading only. */
export const MANCHUKUO: Rings = [[
  [119.7, 39.9], [118.5, 40.2], [117.2, 40.5], [116.3, 41.6], [117.2, 42.6], [118.0, 43.6], [118.6, 44.8], [116.8, 45.6],
  [115.8, 46.4], [115.5, 47.8], [117.8, 47.6], [117.0, 49.5], [119.5, 50.3], [120.8, 52.3], [122.5, 53.4], [125.5, 53.0],
  [127.5, 50.2], [130.7, 48.9], [132.5, 47.7], [134.8, 48.4], [133.5, 45.5], [131.2, 44.9], [131.0, 42.9], [130.3, 42.3],
  [129.0, 42.4], [128.0, 41.9], [126.8, 41.7], [125.0, 40.5], [124.3, 39.9], [122.0, 39.2], [121.3, 38.9], [121.9, 40.4],
  [121.0, 40.9], [120.5, 40.4], [119.7, 39.9],
]];
