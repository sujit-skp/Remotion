// 12 Cixi — what the film engine needs: the reused 08 China terrain map (cn-asia: East Asia, 70–140°E × 15–55°N),
// places, word timings. Scenes are "draw" shots with Bean figures (Bean.tsx), as in 10 Taiping / 11 Manchukuo.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/12_Cixi/beats.json";
import wordsJson from "../../../Stories/12_Cixi/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Twenty-four hours in November",
  "Noble Lady Lan",
  "The only son and the burning gardens",
  "Eight regents, two seals, one coup",
  "Behind the yellow silk screen",
  "The marble boat and the silver trail",
  "A hundred days and an island cage",
  "The gambler's flight",
  "The glass plate empress",
  "Twenty-four hours and a nuclear lab",
  "Dynamite in the eastern hills",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2800) + 3.5);

export const WO = world as MapMeta;

export const kit: StoryKit = {
  maps: { wo: { name: "us-world", meta: WO } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/12_Cixi",
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  beijing: p(116.4074, 39.9042),
  chengde: p(117.9633, 40.9516), // Rehe
  miyun: p(116.843, 40.3769),
  tianjin: p(117.2008, 39.0842),
  nanjing: p(118.7969, 32.0603),
  shanghai: p(121.4737, 31.2304),
  fuzhou: p(119.2965, 26.0745),
  guangzhou: p(113.2644, 23.1291),
  wuchang: p(114.3055, 30.5928),
  xian: p(108.9398, 34.3416),
  weihaiwei: p(122.1201, 37.5131),
  yalu: p(123.6, 39.5), // Battle of the Yalu River (off the Yalu mouth)
  seoul: p(126.978, 37.5665),
  taipei: p(121.5654, 25.033),
  tokyo: p(139.6917, 35.6895),
  shimonoseki: p(130.9408, 33.9578),
  jinan: p(117.1205, 36.6512), // Shandong
  eastTombs: p(117.6533, 40.1889), // Eastern Qing Tombs, Zunhua
  westTombs: p(115.3384, 39.3375), // Western Qing Tombs, Yixian (Chongling)
};
