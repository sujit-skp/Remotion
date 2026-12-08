// 08 China — what the film engine needs: base maps (2D SatMap + 3D terrain grids), regions, images, word timings.
// Terrain maps (kind "terrain", kit3d/TerrainView): cn-asia (East Asia, 70–140°E × 15–55°N) and cn-north (Yellow River /
// North China Plain, 104–122°E × 29–42°N): NASA Blue Marble NG (public domain) on AWS Terrain Tiles heights.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import asia from "../../../public/maps/cn-asia.json";
import north from "../../../public/maps/cn-north.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/08_China/beats.json";
import wordsJson from "../../../Stories/08_China/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The secret pact",
  "Mud, bone and the genius lie",
  "Blood, iron and mercury",
  "The golden blueprint",
  "Cosmopolitan fire",
  "Horseback emperors",
  "Smoke, blood and the broken throne",
  "The thumbprint reboot",
];
export const YEARS = ["1978", "2000 BC", "475 BC", "209 BC", "618", "1279", "1839", "1978"];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2829) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom (2D SatMap). */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const WO = world as MapMeta;
export const AS = asia as MapMeta;
export const NO = north as MapMeta;

export const kit: StoryKit = {
  maps: {
    wo: { name: "us-world", meta: WO },
    as: { name: "cn-asia", meta: AS },
    no: { name: "cn-north", meta: NO },
  },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/08_China",
  words,
  // user 2026-12-08: host "little more smaller"; cards over the blurred related scene, not flat parchment
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  // user 2026-12-08: cuts at 0:04, 0:11, 0:42 "not smooth" → every shot dissolves from the previous one
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
/** Places (lon, lat). Xiaogang = Fengyang county, Anhui. */
export const PL = {
  xiaogang: p(117.56, 32.87),
  beijing: p(116.4, 39.9),
  xian: p(108.94, 34.34),
  luoyang: p(112.45, 34.62),
  anyang: p(114.35, 36.1),
  zhengzhou: p(113.63, 34.75),
  kaifeng: p(114.31, 34.8),
  nanjing: p(118.8, 32.06),
  shanghai: p(121.47, 31.23),
  guangzhou: p(113.26, 23.13),
  shenzhen: p(114.06, 22.54),
  hongkong: p(114.17, 22.32),
  hangzhou: p(120.16, 30.27),
  dadu: p(116.4, 39.93),
  rome: p(12.5, 41.9),
  giza: p(31.13, 29.98),
  babylon: p(44.42, 32.54),
};

/** Yellow River (Huang He), simplified course from the Loess Plateau to the Bohai Sea (lon, lat). */
export const YELLOW_RIVER: [number, number][] = [
  [103.8, 36.06], [105.2, 37.5], [106.3, 38.5], [106.8, 39.3], [107.6, 40.3], [109.0, 40.6], [110.5, 40.3], [111.3, 39.6],
  [110.6, 38.4], [110.4, 37.0], [110.5, 35.6], [110.3, 34.65], [111.2, 34.75], [112.5, 34.85], [113.6, 34.95],
  [114.6, 34.95], [115.5, 35.6], [116.4, 36.25], [117.1, 36.75], [118.1, 37.4], [119.1, 37.75],
];
/** Yangtze (lower course, Wuhan → Shanghai). */
export const YANGTZE: [number, number][] = [
  [111.3, 30.7], [112.5, 30.2], [113.6, 30.4], [114.3, 30.6], [115.4, 29.9], [116.4, 29.8], [117.1, 30.5], [118.4, 31.4],
  [118.8, 32.1], [119.9, 32.3], [120.9, 31.9], [121.8, 31.4],
];
