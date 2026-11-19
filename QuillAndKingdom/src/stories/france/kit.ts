// 02 France — what the film engine needs: base maps, region fills, images, word timings.
// Hand-drawn regions are coarse lon/lat polygons (historical borders are approximate); the engine clips every fill
// to the coastline (outline-land), so they only need to be right on land borders.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import overview from "../../../public/maps/fr-overview.json";
import europe from "../../../public/maps/fr-europe.json";
import world from "../../../public/maps/fr-world.json";
import land from "../../../public/maps/outline-land.json";
import franceOutline from "../../../public/maps/outline-france.json";
import beatsJson from "../../../Stories/02_France/beats.json";
import wordsJson from "../../../Stories/02_France/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The hat",
  "Gaul",
  "The Franks",
  "The little king of Paris",
  "The kings collect France",
  "The Hundred Years' War",
  "Brothers at war",
  "The Sun King",
  "The bill comes due",
  "1789",
  "The Terror",
  "Napoleon",
  "Kings again",
  "The emperor's nephew",
  "The republic that stayed",
  "Two Frances",
  "The end of empire",
  "The street and the palace",
];
/** Voice end + a short music tail (set from voiceover.json once the voiceover exists). */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2600) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const FO = overview as MapMeta;
export const EU = europe as MapMeta;
export const WD = world as MapMeta;

const R = (j: { rings: number[][][] }) => j.rings as Rings;
/** Natural Earth's France = Corsica + the mainland + the overseas departments; the film's "France" is the first two. */
const metro = R(franceOutline).filter((r) => r[0][1] > 40);

/** Hand-drawn (approximate) regions, lon/lat. */
const HAND: Record<string, Rings> = {
  // Gaul as Caesar knew it, c. 58 BC: from the Pyrenees to the Rhine (approximate), without the Roman province
  gaul: [[[-1.8, 43.4], [-1.4, 46], [-4.8, 48.4], [-1.5, 48.8], [1.5, 50.2], [3.5, 51.4], [4.2, 52.3], [6.2, 51.9], [7.0, 50.8], [8.2, 49.0], [7.6, 47.6], [9.5, 47.6], [9.6, 47.0], [7.0, 45.9], [6.1, 46.2], [4.8, 45.7], [4.0, 44.3], [2.5, 44.1], [1.5, 43.6], [1.9, 42.6], [-1.8, 43.4]]],
  // the Roman province in the south (Gallia Narbonensis), Roman since the 120s BC (approximate)
  narbonensis: [[[1.9, 42.6], [1.5, 43.6], [2.5, 44.1], [4.0, 44.3], [4.8, 45.7], [6.1, 46.2], [7.0, 45.9], [7.6, 44.2], [7.6, 43.6], [3.2, 42.3], [1.9, 42.6]]],
  // Caesar's three parts: the Belgae (north of the Seine and Marne), the Aquitani (south-west), the Celts in between
  belgae: [[[-0.5, 49.5], [1.5, 50.2], [3.5, 51.4], [4.2, 52.3], [6.2, 51.9], [7.0, 50.8], [8.2, 49.0], [5.5, 48.6], [3.5, 48.9], [2.3, 49.1], [0.2, 49.4], [-0.5, 49.5]]],
  aquitani: [[[-1.8, 43.4], [-1.3, 45.5], [-0.6, 45.2], [0.5, 44.4], [1.0, 43.6], [1.5, 43.6], [1.9, 42.6], [-1.8, 43.4]]],
  // the Roman Empire's western half around 300 AD (approximate; clipped to land): Spain, Gaul, Italy, Britain south of the Wall
  romanWest: [[[-10, 36], [-10, 44], [-5, 48.5], [-5.5, 50.2], [-3, 55], [-1.5, 55.2], [1.8, 52.8], [4.5, 52.3], [6.2, 51.9], [7.0, 50.8], [8.2, 49.5], [9.5, 47.6], [13.5, 48.2], [16.5, 48.3], [19, 45.5], [19.5, 41], [16, 37.5], [12, 36], [-10, 36]]],
  // the kingdoms of c. 500 (approximate): Visigoths south of the Loire + Spain, Burgundians on the Saône/Rhône, Franks in the north
  visigoths: [[[-2.2, 47.3], [0, 47.4], [2.0, 47.0], [3.2, 46.2], [3.6, 45.0], [4.2, 44.0], [4.6, 43.3], [3.2, 42.2], [3.0, 36.5], [-9.5, 36.5], [-9.5, 43.5], [-1.8, 43.4], [-2.2, 47.3]]],
  burgundians: [[[3.2, 46.2], [3.6, 47.6], [4.6, 48.2], [6.2, 48.0], [7.5, 47.4], [7.8, 46.2], [7.0, 45.4], [6.0, 44.0], [4.6, 43.3], [4.2, 44.0], [3.6, 45.0], [3.2, 46.2]]],
  franks500: [[[-1.5, 48.6], [-2.2, 47.3], [0, 47.4], [2.0, 47.0], [3.2, 46.2], [3.6, 47.6], [4.6, 48.2], [6.2, 48.0], [7.6, 48.8], [8.2, 49.5], [7.0, 50.8], [6.2, 51.9], [4.2, 52.3], [3.5, 51.4], [1.5, 50.2], [-1.5, 48.6]]],
  // Charlemagne's empire c. 814 (approximate)
  carolingian: [[[-1.8, 43.4], [-4.8, 48.4], [-1.5, 48.8], [1.5, 50.2], [4.2, 52.3], [7, 53.8], [9, 54.8], [11, 54], [12.5, 53], [13.5, 51], [14, 49], [16, 48], [16.5, 46.5], [14, 45.5], [13.8, 44.5], [14.5, 42], [13, 41.5], [11.5, 42.5], [10, 44], [7.5, 43.8], [4, 43.2], [3.2, 42.4], [1.8, 41.4], [0.5, 41.2], [-1.8, 43.4]]],
  // the Treaty of Verdun, 843 (approximate): West Francia, the middle kingdom (Lothair), East Francia
  westFrancia: [[[-1.8, 43.4], [-4.8, 48.4], [-1.5, 48.8], [1.5, 50.2], [3.4, 51.3], [4.2, 50.2], [4.8, 49.0], [4.9, 47.6], [4.6, 46.2], [4.8, 44.8], [4.6, 43.3], [3.2, 42.4], [1.8, 41.4], [0.5, 41.2], [-1.8, 43.4]]],
  middleFrancia: [[[3.4, 51.3], [4.2, 52.3], [7, 53.8], [7.4, 52], [6.5, 50.8], [7.8, 49.8], [8.0, 48.6], [7.6, 47.6], [8.6, 46.5], [11, 46.6], [13.6, 46.2], [14.5, 42], [13, 41.5], [11.5, 42.5], [10, 44], [7.5, 43.8], [4.6, 43.3], [4.8, 44.8], [4.6, 46.2], [4.9, 47.6], [4.8, 49.0], [4.2, 50.2], [3.4, 51.3]]],
  eastFrancia: [[[7, 53.8], [9, 54.8], [11, 54], [12.5, 53], [13.5, 51], [14, 49], [16, 48], [16.5, 46.5], [13.6, 46.2], [11, 46.6], [8.6, 46.5], [7.6, 47.6], [8.0, 48.6], [7.8, 49.8], [6.5, 50.8], [7.4, 52], [7, 53.8]]],
  // Normandy as granted in 911 and slightly after (approximate)
  normandy: [[[-1.95, 48.65], [-1.9, 49.7], [0.1, 49.5], [1.4, 50.05], [1.8, 49.7], [1.7, 49.0], [0.8, 48.5], [-0.3, 48.4], [-1.95, 48.65]]],
  // the king's own land (domaine royal) under Hugh Capet, 987: around Paris and Orléans (approximate)
  domain987: [[[1.5, 49.3], [2.9, 49.4], [3.1, 48.8], [2.9, 48.2], [2.4, 47.8], [1.6, 47.8], [1.4, 48.3], [1.7, 48.8], [1.5, 49.3]]],
  // the great fiefs c. 1000 (approximate)
  aquitaineDuchy: [[[-1.8, 43.4], [-1.2, 46.4], [-0.1, 47.2], [1.0, 46.8], [2.3, 46.5], [3.0, 45.6], [2.8, 44.6], [1.6, 44.4], [0.6, 43.5], [-1.8, 43.4]]],
  burgundyDuchy: [[[3.0, 47.9], [4.4, 48.0], [5.6, 47.6], [5.2, 46.4], [4.6, 46.1], [3.8, 46.6], [3.0, 47.2], [3.0, 47.9]]],
  flanders: [[[1.6, 50.4], [2.6, 51.1], [3.6, 51.4], [4.3, 51.0], [3.7, 50.5], [3.0, 50.2], [2.0, 50.2], [1.6, 50.4]]],
  toulouse: [[[0.6, 43.5], [1.6, 44.4], [2.8, 44.6], [3.6, 44.3], [4.6, 43.3], [3.1, 42.5], [1.8, 42.7], [0.6, 43.5]]],
  // the Angevin lands of Henry II, c. 1160 (approximate): Normandy, Maine, Anjou, Touraine, Poitou, Aquitaine (+ Brittany)
  angevin: [[[-1.8, 43.4], [-4.8, 48.4], [-1.95, 48.65], [-1.9, 49.7], [0.1, 49.5], [1.4, 50.05], [1.8, 49.7], [1.7, 49.0], [1.3, 48.0], [1.6, 47.4], [2.3, 46.5], [3.0, 45.6], [2.8, 44.6], [1.6, 44.4], [0.6, 43.5], [-1.8, 43.4]]],
  // the royal domain c. 1223, after Philip Augustus (approximate)
  domain1223: [[[-1.95, 48.65], [-1.9, 49.7], [0.1, 49.5], [1.4, 50.05], [2.4, 50.4], [3.2, 49.8], [3.4, 48.9], [3.0, 47.8], [2.6, 47.0], [2.0, 46.6], [0.8, 46.4], [0.0, 46.9], [-0.6, 47.6], [-1.2, 48.2], [-1.95, 48.65]]],
  // France in 1429 (approximate): English-held north + Guyenne, Burgundian lands, and the dauphin's south
  english1429: [[[-1.95, 48.65], [-1.9, 49.7], [0.1, 49.5], [1.4, 50.05], [2.4, 50.6], [3.0, 49.8], [3.4, 48.6], [2.6, 47.95], [1.9, 47.85], [0.6, 47.7], [-0.6, 47.9], [-1.2, 48.3], [-1.95, 48.65]], [[-1.4, 44.2], [-1.2, 45.7], [-0.4, 45.4], [0.4, 44.8], [0.2, 44.0], [-0.8, 43.8], [-1.4, 44.2]]],
  burgundy1429: [[[3.0, 49.8], [2.4, 50.6], [3.6, 51.4], [5.6, 51.3], [6.0, 50.2], [5.0, 49.4], [4.2, 49.0], [3.4, 48.6], [3.0, 49.8]], [[3.4, 48.6], [4.2, 49.0], [5.6, 47.6], [5.2, 46.4], [4.0, 46.6], [3.2, 47.4], [3.4, 48.6]]],
  calais: [[[1.6, 50.8], [2.1, 51.02], [2.2, 50.85], [1.8, 50.75], [1.6, 50.8]]],
  // the Vendée rising of 1793 (approximate: south of the Loire, Nantes to Saumur, down to the Sèvre)
  vendee: [[[-2.2, 47.15], [-1.5, 47.25], [-0.6, 47.35], [-0.1, 47.1], [-0.2, 46.6], [-0.6, 46.3], [-1.3, 46.25], [-2.0, 46.6], [-2.2, 47.15]]],
  // the French Empire at its height, 1811 (approximate): France + Low Countries + Rhineland + NW Germany to Hamburg/Lübeck + Piedmont, Liguria, Tuscany, Rome
  empire1811: [[[-1.8, 43.4], [-4.8, 48.4], [-1.5, 48.8], [1.5, 50.2], [3.5, 51.4], [4.6, 53.2], [7, 53.5], [8.5, 53.9], [10.0, 54.0], [10.9, 53.95], [10.6, 53.3], [8.9, 52.4], [7.5, 51.6], [7.8, 50.2], [8.2, 49.0], [7.6, 47.6], [6.1, 46.2], [7.0, 45.9], [7.6, 46.4], [8.5, 46.2], [9.2, 45.0], [10.1, 44.1], [11.0, 43.6], [12.1, 42.5], [13.4, 41.4], [13.0, 41.2], [12.3, 41.7], [11.0, 42.4], [10.0, 43.8], [8.0, 43.9], [7.5, 43.8], [4.0, 43.2], [3.2, 42.4], [1.8, 42.4], [-1.8, 43.4]]],
  // Alsace and most of Lorraine (Moselle), taken by Germany in 1871 (approximate)
  alsaceLorraine: [[[5.9, 49.5], [6.4, 49.47], [7.0, 49.15], [7.6, 49.05], [8.2, 48.97], [7.8, 48.5], [7.6, 47.95], [7.55, 47.6], [7.15, 47.5], [7.0, 47.7], [7.0, 48.1], [7.2, 48.4], [6.9, 48.6], [6.6, 48.75], [6.3, 48.9], [5.95, 49.2], [5.9, 49.5]]],
  // the German siege lines round Paris, 1870–71 (schematic ring)
  siegeRing: [[[2.71,48.86],[2.692,48.934],[2.641,49.001],[2.562,49.054],[2.461,49.088],[2.35,49.1],[2.239,49.088],[2.138,49.054],[2.059,49.001],[2.008,48.934],[1.99,48.86],[2.008,48.786],[2.059,48.719],[2.138,48.666],[2.239,48.632],[2.35,48.62],[2.461,48.632],[2.562,48.666],[2.641,48.719],[2.692,48.786],[2.71,48.86]]],
  // New France c. 1750 (world map: longitudes +360): the St Lawrence, the Great Lakes, the Ohio and Mississippi to New Orleans (approximate)
  newFrance: [[[300.5, 47.0], [296, 46.5], [291, 46.0], [287, 45.3], [284, 44.2], [281, 43.0], [279.5, 41.5], [276.5, 40.0], [273.5, 37.8], [271.5, 35], [270.5, 31.5], [270.2, 29.2], [268.8, 29.0], [267, 31], [265.5, 35], [264.5, 39], [263.5, 43], [264, 47.5], [267, 49.2], [272, 49.5], [277, 48.8], [282, 48.5], [287, 49.2], [292, 50.4], [297, 50.3], [300.5, 47.0]]],
};

export const kit: StoryKit = {
  maps: {
    fo: { name: "fr-overview", meta: FO },
    eu: { name: "fr-europe", meta: EU },
    wd: { name: "fr-world", meta: WD },
  },
  regions: {
    france: metro,
    ...HAND,
  },
  land: R(land),
  imgRoot: "stories/02_France",
  words,
};
