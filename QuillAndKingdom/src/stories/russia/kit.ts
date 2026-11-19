// 01 Russia — what the film engine needs: base maps, region fills, images, word timings.
// Hand-drawn regions are coarse lon/lat polygons (historical borders are approximate); the engine clips every fill
// to the coastline (outline-land), so they only need to be right on land borders.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import overview from "../../../public/maps/ru-overview.json";
import rivers from "../../../public/maps/ru-rivers.json";
import pacific from "../../../public/maps/ru-pacific.json";
import land from "../../../public/maps/outline-land.json";
import russia from "../../../public/maps/outline-russia.json";
import ussr from "../../../public/maps/outline-ussr.json";
import postSoviet from "../../../public/maps/outline-post-soviet14.json";
import warsaw from "../../../public/maps/outline-warsaw.json";
import ukraine from "../../../public/maps/outline-ukraine.json";
import kazakhstan from "../../../public/maps/outline-kazakhstan.json";
import poland from "../../../public/maps/outline-poland.json";
import alaska from "../../../public/maps/outline-alaska.json";
import netherlands from "../../../public/maps/outline-netherlands.json";
import beatsJson from "../../../Stories/01_Russia/beats.json";
import wordsJson from "../../../Stories/01_Russia/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The wooden town",
  "Vikings on the rivers",
  "The Mongols",
  "The tax collector's town",
  "Ivan the Terrible",
  "Soft gold",
  "The Time of Troubles",
  "Peter the Great",
  "Catherine the Great",
  "Napoleon comes to Moscow",
  "Reform, bombs and railways",
  "The fall of the Romanovs",
  "Red October",
  "Stalin",
  "The Great Patriotic War",
  "Superpower, then collapse",
  "The border question",
];
/** Voice ends at 2665.8 s; a short tail of music after it. */
export const FILM_SECONDS = 2669;

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const OV = overview as MapMeta;
export const RV = rivers as MapMeta;
export const PC = pacific as MapMeta;

const R = (j: { rings: number[][][] }) => j.rings as Rings;
/** Natural Earth puts Crimea inside Russia. The film shows it as internationally recognised Ukrainian territory,
 *  annexed by Russia in 2014 (hatched on "today" maps). It is ring 15 of the Russia outline. */
const isCrimea = (r: number[][]) => {
  const cx = r.reduce((a, p) => a + p[0], 0) / r.length;
  const cy = r.reduce((a, p) => a + p[1], 0) / r.length;
  return cx > 32 && cx < 37 && cy > 44 && cy < 46.5;
};

/** Hand-drawn (approximate) regions, lon/lat. */
const HAND: Record<string, Rings> = {
  // vegetation zones of the East European Plain (rough)
  // (they run past the edges of the view so the soft edge only shows on the forest/steppe line)
  forestZone: [[[4, 49.5], [4, 72], [78, 72], [78, 56.5], [62, 56], [52, 54.5], [44, 53], [36, 52], [28, 51], [18, 50.2], [4, 49.5]]],
  // Kyivan Rus, around 1000 CE (approximate)
  kyivanRus: [[[23.5, 50.2], [24.2, 54.2], [26.8, 57.6], [28.2, 59.6], [31.5, 61.4], [37.5, 61.2], [41.8, 59.2], [44.2, 57.1], [42.2, 55.1], [39.2, 53.5], [37.4, 51.6], [35.2, 50.1], [33.2, 48.9], [30.2, 49.0], [26.2, 49.3], [23.5, 50.2]]],
  // the Mongol Empire at its height, c. 1260 (approximate; clipped to land)
  mongolEmpire: [[[24, 45], [28, 49], [36, 52], [46, 57], [58, 58], [72, 56], [88, 53], [104, 53], [118, 54], [132, 50], [130, 40], [122, 30], [108, 25], [96, 25], [86, 28], [74, 33], [62, 28], [50, 30], [44, 36], [36, 40], [30, 42], [24, 45]]],
  // the Golden Horde, c. 1300 (approximate)
  goldenHorde: [[[27, 46], [30, 49.5], [36, 51.5], [42, 53], [48, 56], [56, 56.5], [62, 55], [72, 55.5], [84, 52.5], [86, 48], [78, 43], [66, 41], [58, 40], [52, 41.5], [47.5, 43], [42, 43.5], [37, 45], [32, 45.2], [27, 46]]],
  // Moscow's principality around 1300, and Muscovy in 1462 (approximate)
  muscovy1300: [[[35.5, 55.2], [36.0, 56.4], [38.5, 56.9], [39.6, 56.2], [39.0, 55.1], [37.0, 54.9], [35.5, 55.2]]],
  muscovy1462: [[[33.0, 55.0], [34.0, 57.5], [37.0, 58.6], [41.0, 58.9], [44.0, 57.8], [44.5, 55.5], [42.0, 54.0], [38.0, 53.8], [35.0, 54.2], [33.0, 55.0]]],
  // the lands of the Novgorod Republic before 1478 (approximate)
  novgorodLands: [[[28.0, 56.5], [27.2, 59.0], [29.0, 61.5], [33.0, 64.5], [40.0, 66.5], [50.0, 66.5], [60.0, 66.0], [62.0, 62.0], [52.0, 60.2], [44.0, 60.0], [38.0, 58.6], [33.0, 57.2], [28.0, 56.5]]],
  // Muscovy around 1533 (after Ivan III and Vasily III; approximate) and the khanates Ivan IV took
  muscovy1533: [[[28.0, 56.0], [27.5, 58.5], [29.0, 61.5], [33.0, 64.5], [40.0, 66.5], [50.0, 66.5], [60.0, 66.0], [62.0, 62.0], [56.0, 58.5], [50.0, 57.2], [46.0, 56.0], [44.0, 54.0], [41.0, 52.5], [37.0, 52.0], [33.0, 53.0], [30.0, 54.5], [28.0, 56.0]]],
  kazanKhanate: [[[46.0, 55.6], [46.6, 57.2], [50.0, 58.2], [54.0, 57.6], [55.0, 55.2], [52.0, 53.6], [48.0, 54.0], [46.0, 55.6]]],
  astrakhanKhanate: [[[44.0, 45.5], [44.0, 48.0], [47.0, 49.2], [49.5, 48.0], [49.5, 45.5], [47.0, 45.0], [44.0, 45.5]]],
  // everything east of the Ural crest (+ Ural river); drawn `within: "russia"` it is Siberia / Asian Russia
  eastOfUrals: [[[66.5, 69.0], [72, 76], [72, 84], [200, 84], [200, 30], [59, 30], [59.0, 51.0], [58.8, 52.5], [59.2, 54.5], [59.6, 56.5], [59.6, 58.5], [59.3, 60.5], [59.3, 62.5], [60.5, 64.5], [63.5, 66.5], [65.8, 68.6], [66.5, 69.0]]],
  // the Khanate of Sibir around 1580 (approximate: the Tobol, Irtysh, Ishim and Tura basins)
  sibirKhanate: [[[61.5, 59.5], [66, 60.5], [72, 59.8], [75, 57.5], [74, 55.3], [69, 54.8], [64, 55.5], [61.5, 57], [61.5, 59.5]]],
  // around 1700 (approximate): the Swedish Empire round the Baltic (Sweden, Finland, Ingria, Estonia, Livonia)
  swedenEmpire: [[[11, 55.5], [11.8, 59], [12.3, 61], [12.2, 63.5], [14, 65], [16.5, 67.5], [20, 69], [25, 68.8], [29, 69.6], [30, 67], [29.5, 63.5], [31.5, 62], [32.5, 61], [30.5, 59.8], [28.2, 59.2], [27.6, 57.6], [27.9, 56.6], [24.2, 56.7], [21, 56.2], [11, 55.5]]],
  // the Ottoman Empire and its Crimean vassal round the Black Sea, c. 1700 (approximate)
  ottomanBlack: [[[19.5, 40], [21.5, 43.5], [24, 44.6], [28, 45.8], [30, 46.8], [33, 46.6], [36, 47.3], [38.6, 47.3], [40, 45.5], [42, 42], [44.5, 41.2], [45, 37], [36, 35.5], [26, 35.5], [19.5, 40]]],
  // the Baltic coast Russia won from Sweden by 1721 (Ingria, Estonia, Livonia, the Vyborg corner; approximate)
  balticGain: [[[21.8, 57.6], [23.4, 59.3], [28, 59.6], [28.7, 60.7], [30.2, 61.3], [32.5, 61.3], [30.5, 59.6], [28.2, 58.6], [27.6, 57.4], [27.9, 56.5], [24.2, 56.9], [21.8, 57.6]]],
  // Russia's European part around 1700 (approximate: Smolensk and left-bank Ukraine with Kyiv, Azov, the Volga to Astrakhan;
  // not yet the Baltic coast), open to the east (Siberia) — clip to land
  russia1700: [[[28, 56.5], [27.7, 57.8], [28.4, 58.9], [31.5, 59.6], [32.8, 61], [31.6, 62.2], [30.2, 64], [29.6, 67.2], [30.5, 70.5], [90, 78], [90, 50], [60, 50.5], [52, 46.5], [48.5, 45.2], [46.5, 44], [44, 46.8], [41, 47.4], [39.2, 47.2], [37.5, 48.4], [35, 49.3], [33.5, 49.0], [32, 49.6], [30.4, 50.3], [30.7, 51.5], [31.5, 52.5], [31.2, 54], [30.6, 55.5], [28, 56.5]]],
  // the Polish-Lithuanian Commonwealth in 1771 (approximate; East/Ducal Prussia excluded) and the shares Russia and
  // Austria took in the three partitions (1772, 1793, 1795; Prussia's share is the rest)
  commonwealth: [[[16.5, 54.2], [17.6, 54.8], [19.4, 54.4], [19.6, 53.6], [21.0, 53.4], [22.5, 53.9], [22.9, 54.8], [21.3, 55.2], [21.1, 56.5], [22, 57.5], [24, 57.2], [27, 56], [28.2, 56.1], [29.5, 55.8], [30.8, 54.8], [31.5, 53.5], [31.2, 52.2], [30.6, 51.3], [30.3, 50.3], [29.3, 49.3], [28.4, 48.3], [26.3, 48.2], [24.6, 48.7], [22.5, 49.1], [20.8, 49.4], [19, 49.4], [18.7, 49.9], [17.5, 50.3], [16.9, 51], [16.2, 51.9], [15.9, 52.6], [16.5, 54.2]]],
  partRussia: [[[21.1, 55.6], [21.1, 56.5], [22, 57.5], [24, 57.2], [27, 56], [28.2, 56.1], [29.5, 55.8], [30.8, 54.8], [31.5, 53.5], [31.2, 52.2], [30.6, 51.3], [30.3, 50.3], [29.3, 49.3], [28.4, 48.3], [26.3, 48.2], [26.2, 49.5], [24.1, 50.4], [24.1, 51.5], [23.6, 52.1], [23.8, 53.7], [22.9, 55.1], [21.1, 55.6]]],
  partAustria: [[[19, 49.4], [18.7, 49.9], [19.4, 50.3], [20.5, 51.4], [21.8, 52.3], [23.6, 52.1], [24.1, 51.5], [24.1, 50.4], [26.2, 49.5], [26.3, 48.2], [24.6, 48.7], [22.5, 49.1], [20.8, 49.4], [19, 49.4]]],
  // the Black Sea coast won from the Ottomans by 1792 ("New Russia"; approximate, Crimea separate)
  newRussia: [[[29.6, 46.4], [30.2, 48.0], [33.5, 48.6], [37.5, 48.4], [39.2, 47.2], [38.5, 46.2], [37.4, 45.2], [36.6, 45.4], [35.0, 46.0], [33.6, 46.2], [31.5, 46.6], [29.6, 46.4]]],
  // Circassia, the north-west Caucasus (approximate)
  circassia: [[[36.6, 45.3], [38.2, 45.6], [40.5, 45.2], [42.0, 44.3], [41.6, 43.5], [40.0, 43.4], [38.5, 44.2], [37.3, 44.7], [36.6, 45.3]]],
  // Finland (approximate; for the 1918 losses)
  finland: [[[21.0, 60.2], [25.0, 60.1], [27.8, 60.5], [29.8, 61.2], [31.5, 62.9], [30.0, 64.0], [29.6, 67.0], [28.7, 68.9], [28.2, 69.6], [25.5, 68.9], [21.0, 69.2], [24.0, 65.9], [25.5, 65.0], [21.5, 63.4], [21.0, 60.2]]],
  // Lithuania and Belarus-west lost at Brest-Litovsk (approximate)
  brestWest: [[[21.0, 55.3], [21.1, 56.4], [26.6, 56.0], [28.2, 56.1], [28.8, 55.5], [27.3, 54.3], [26.8, 53.5], [27.0, 52.2], [24.0, 51.6], [23.6, 52.1], [23.8, 53.7], [22.9, 55.1], [21.0, 55.3]]],
  // the Soviet Union's western border of the 1920s (Riga treaty line, the 1920 Finnish border, Bessarabia outside), open to
  // the east; drawn as `within` mask over the 1991 USSR outline to get the 1922 USSR (approximate)
  ussr1922: [[[28.0, 59.4], [30.0, 60.1], [31.5, 62.5], [30.0, 64.0], [29.6, 67.0], [28.7, 68.9], [31.5, 69.8], [34, 72], [200, 82], [200, 30], [30.5, 30], [30.2, 45.8], [29.9, 46.6], [29.0, 47.8], [27.5, 48.4], [26.6, 48.3], [26.2, 49.5], [27.0, 50.2], [27.5, 51.3], [27.0, 52.2], [26.8, 53.5], [27.3, 54.3], [28.8, 55.5], [28.2, 56.1], [28.3, 57.8], [28.0, 59.4]]],
  // Russian ("Congress") Poland, 1815–1915 (approximate; for the 1918 losses — the west of today's Poland was German then)
  congressPoland: [[[18.4, 52.0], [17.7, 52.6], [19.0, 53.1], [19.6, 53.6], [21.0, 53.4], [22.5, 53.9], [23.0, 54.4], [23.5, 54.2], [23.9, 53.0], [23.6, 52.1], [24.1, 51.5], [23.6, 50.8], [22.6, 50.4], [21.8, 50.3], [21.0, 50.4], [20.0, 50.1], [19.3, 50.3], [18.9, 50.8], [18.6, 51.2], [18.4, 52.0]]],
  // East Germany (the GDR, 1949–1990; approximate)
  eastGermany: [[[10.9, 54.0], [11.3, 53.1], [11.0, 52.6], [10.9, 52.0], [10.2, 51.4], [10.0, 50.6], [11.0, 50.4], [12.1, 50.3], [12.5, 50.4], [14.8, 50.9], [15.0, 51.1], [14.6, 52.6], [14.2, 53.3], [14.3, 53.9], [13.8, 54.6], [12.4, 54.5], [11.0, 54.1], [10.9, 54.0]]],
  // Chechnya (approximate)
  chechnya: [[[44.8, 43.95], [46.1, 44.0], [46.7, 43.7], [46.5, 42.9], [45.8, 42.5], [45.0, 42.6], [44.8, 43.2], [44.8, 43.95]]],
  steppeZone:[[[29, 40], [28.5, 45], [24.5, 48], [24, 50.6], [28, 51], [36, 52], [44, 53], [52, 54.5], [62, 56], [78, 56.5], [78, 40]]],
};

export const kit: StoryKit = {
  maps: {
    ov: { name: "ru-overview", meta: OV },
    rv: { name: "ru-rivers", meta: RV },
    pc: { name: "ru-pacific", meta: PC },
  },
  regions: {
    russia: R(russia).filter((r) => !isCrimea(r)),
    crimea: R(russia).filter(isCrimea),
    ussr: R(ussr),
    postSoviet: R(postSoviet),
    warsaw: R(warsaw),
    ukraine: R(ukraine),
    kazakhstan: R(kazakhstan),
    poland: R(poland),
    alaska: R(alaska).filter((r) => r[0][0] > 180),
    netherlands: R(netherlands),
    ...HAND,
  },
  land: R(land),
  imgRoot: "stories/01_Russia",
  words,
};
