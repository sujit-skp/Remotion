// 16 Baltic Fleet — what the film engine needs: the flat world map bf-voyage (the whole route), the 3D terrain maps
// bf-east (Port Arthur to Vladivostok), bf-strait (the battle), northsea (Dogger Bank), places, the fleet's route.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, LL, Rings, StoryKit, Words } from "../../kit/film";
import voyage from "../../../public/maps/bf-voyage.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/16_BalticFleet1904/beats.json";
import wordsJson from "../../../Stories/16_BalticFleet1904/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Square 203",
  "The Trap at Port Arthur",
  "A Fleet Built on Paper",
  "The Night of the Trawlers",
  "The Coal Chain",
  "Hell-Ville",
  "A Different Century",
  "Twenty-Four Hours at Tsushima",
  "The Shockwave",
  "The Arithmetic of the Voyage",
];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2415.6) + 3.5);
export const IMG = "stories/16_BalticFleet1904";

export const kit: StoryKit = {
  maps: { vo: { name: "bf-voyage", meta: voyage as MapMeta } },
  regions: {},
  land: (coast as { rings: Rings }).rings,
  imgRoot: IMG,
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};

const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  petersburg: p(30.3, 59.9),
  kronstadt: p(29.77, 59.99),
  reval: p(24.75, 59.45),
  libau: p(21.0, 56.51),
  hull: p(-0.33, 53.74),
  dogger: p(3.0, 55.0),
  london: p(-0.12, 51.5),
  vigo: p(-8.9, 42.2),
  gibraltar: p(-5.35, 36.14),
  tangier: p(-5.9, 35.95),
  malta: p(14.5, 35.9),
  portsaid: p(32.3, 31.3),
  aden: p(45.0, 12.8),
  capetown: p(18.4, -33.9),
  colombo: p(79.85, 6.9),
  singapore: p(103.8, 1.3),
  hongkong: p(114.2, 22.3),
  dakar: p(-17.6, 14.7),
  gabon: p(9.2, 0.4),
  angola: p(11.7, -16.4),
  luderitz: p(15.0, -26.65),
  nosybe: p(48.2, -13.4),
  camranh: p(109.3, 11.9),
  shanghai: p(121.5, 31.2),
  portarthur: p(121.26, 38.8),
  vladivostok: p(131.9, 43.1),
  mukden: p(123.43, 41.8),
  tokyo: p(139.7, 35.7),
  chemulpo: p(126.6, 37.45),
  sasebo: p(129.7, 33.17),
  chinhae: p(128.7, 35.05),
  tsushima: p(129.35, 34.4),
  sq203: p(128.33, 33.33),
  battle: p(130.0, 34.6),
  baikal: p(106.0, 52.0),
  moscow: p(37.6, 55.75),
  manila: p(120.95, 14.55),
  odessa: p(30.73, 46.48),
  constanta: p(28.65, 44.17),
};

/** The main division's track (approximate), Libau → the strait. Named cuts so a shot can draw one leg. */
const LEGS = {
  baltic: [[21.0, 56.5], [18.0, 55.6], [14.5, 54.9], [11.8, 54.6], [10.9, 55.7], [11.3, 57.0], [10.5, 58.0], [7.5, 57.4], [3.0, 55.0]] as LL[],
  vigo: [[3.0, 55.0], [2.4, 52.4], [1.4, 51.0], [-2.2, 50.0], [-5.8, 48.6], [-9.6, 44.0], [-8.9, 42.2]] as LL[],
  tangier: [[-8.9, 42.2], [-10.0, 39.0], [-9.0, 36.6], [-5.9, 35.95]] as LL[],
  dakar: [[-5.9, 35.95], [-9.5, 33.4], [-14.5, 28.6], [-18.4, 21.0], [-17.8, 14.7]] as LL[],
  gabon: [[-17.8, 14.7], [-17.4, 9.0], [-11.0, 4.2], [0.0, 2.2], [9.0, 0.4]] as LL[],
  luderitz: [[9.0, 0.4], [8.0, -6.0], [11.4, -16.5], [11.8, -22.0], [14.9, -26.7]] as LL[],
  madagascar: [[14.9, -26.7], [15.6, -32.0], [18.2, -35.6], [25.0, -35.6], [33.0, -33.0], [42.0, -28.6], [49.0, -25.8], [50.6, -17.5], [50.6, -12.6], [49.0, -11.6], [48.0, -13.2]] as LL[],
  indian: [[48.0, -13.2], [49.4, -10.8], [56.0, -6.0], [66.0, -2.5], [78.0, 1.0], [90.0, 5.0], [96.5, 6.2], [100.2, 3.4], [104.0, 1.2], [106.0, 5.0], [109.3, 11.9]] as LL[],
  north: [[109.3, 11.9], [111.5, 15.5], [117.0, 19.6], [121.4, 20.6], [124.6, 24.4], [125.2, 28.4], [126.6, 31.4], [128.4, 33.4], [130.0, 34.6]] as LL[],
};
export type Leg = keyof typeof LEGS;
const ORDER: Leg[] = ["baltic", "vigo", "tangier", "dakar", "gabon", "luderitz", "madagascar", "indian", "north"];
/** the track from the start of leg `a` to the end of leg `b` */
export const track = (a: Leg, b: Leg = a): LL[] => {
  const i = ORDER.indexOf(a), j = ORDER.indexOf(b);
  return ORDER.slice(i, j + 1).flatMap((k, n) => (n ? LEGS[k].slice(1) : LEGS[k]));
};
/** Fölkersahm's lighter ships: Tangier → Suez → Red Sea → Madagascar */
export const SUEZ: LL[] = [[-5.9, 35.95], [-1.0, 36.4], [6.0, 37.9], [10.8, 37.6], [15.0, 35.4], [22.0, 34.4], [24.6, 34.4], [32.4, 31.6], [32.6, 29.4], [35.0, 26.2], [38.6, 20.6], [42.2, 14.4], [43.6, 12.2], [48.0, 12.2], [51.8, 11.6], [51.6, 5.0], [47.5, -2.0], [45.5, -8.0], [48.0, -13.2]];
