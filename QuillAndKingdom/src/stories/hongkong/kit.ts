// 09 Hong Kong — what the film engine needs: 3D terrain maps, places, images, word timings (08 China look).
// Terrain maps (kind "terrain", kit3d/TerrainView): hk-city (113.80–114.48°E × 22.12–22.60°N) and hk-delta (Pearl River
// Delta, 112.6–115.4°E × 21.5–23.6°N): Sentinel-2 cloudless 2016 by EOX (CC BY 4.0) on AWS Terrain Tiles heights
// (spikes > 250 m off the local median replaced). The coast is TODAY's (reclaimed land included).
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/09_HongKong/beats.json";
import wordsJson from "../../../Stories/09_HongKong/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The missing shore",
  "The fragrant harbour",
  "The pirate queen",
  "Silver and smoke",
  "The flag",
  "The city on the slope",
  "Ninety-nine years",
  "The walled city",
  "Plague, strikes and a border that held",
  "Black Christmas",
  "The refugee city",
  "Water and fire",
  "The golden years",
  "One country, two systems",
  "Midnight",
  "The shore that moved",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2272) + 3.5);

export const WO = world as MapMeta;
/** Zoom that shows `deg` degrees of latitude top to bottom (2D SatMap). */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/09_HongKong",
  words,
  // same look as 08 China (user 2026-12-08: "China style"): small host, cards over the blurred previous shot, dissolves
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
/** Places (lon, lat). Possession Point = Hollywood Road Park, Sheung Wan (the 1841 landing; now inland). */
export const PL = {
  possession: p(114.1497, 22.2862),
  central: p(114.1589, 22.2820),
  kowloon: p(114.1722, 22.2988),
  peak: p(114.1453, 22.2759),
  stanley: p(114.2130, 22.2185),
  macau: p(113.5439, 22.1987),
  guangzhou: p(113.2644, 23.1291),
  shenzhen: p(114.0579, 22.5431),
  humen: p(113.6730, 22.8150),
  lantau: p(113.9450, 22.2630),
  harbour: p(114.1700, 22.2900),
};

/** Approximate 1841 waterfront of the north shore, Sheung Wan → Central (along today's Queen's Road, the early
 *  shoreline road) — drawn dashed and labelled "approx." */
export const SHORE_1841: [number, number][] = [
  [114.1430, 22.2868], [114.1475, 22.2866], [114.1500, 22.2858], [114.1530, 22.2850], [114.1560, 22.2838],
  [114.1590, 22.2822], [114.1620, 22.2806],
];
/** Today's waterfront in front of it (reclaimed land), same stretch. */
export const SHORE_NOW: [number, number][] = [
  [114.1430, 22.2905], [114.1475, 22.2900], [114.1510, 22.2895], [114.1545, 22.2882], [114.1580, 22.2870],
  [114.1610, 22.2860], [114.1640, 22.2850],
];
