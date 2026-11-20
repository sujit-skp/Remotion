// 03 Israel — what the film engine needs: base maps, region fills, images, word timings.
// Present-day outlines come from Natural Earth via tools/israel_outlines.py (Green Line; Golan, West Bank, Gaza apart).
// Hand-drawn regions are coarse lon/lat polygons (historical borders are approximate); the engine clips every fill
// to the coastline (outline-land), so they only need to be right on land borders.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import land from "../../../public/maps/il-land.json";
import valley from "../../../public/maps/il-valley.json";
import overview from "../../../public/maps/il-overview.json";
import west from "../../../public/maps/il-west.json";
import mideast from "../../../public/maps/il-mideast.json";
import coast from "../../../public/maps/outline-land.json";
import outlines from "../../../public/maps/outline-il.json";
import beatsJson from "../../../Stories/03_Israel/beats.json";
import wordsJson from "../../../Stories/03_Israel/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Armageddon",
  "The bridge",
  "Two kingdoms",
  "Empires from the north",
  "Persians, Greeks and the Maccabees",
  "Rome and the Temple",
  "Palestina",
  "Islam arrives",
  "The Crusades",
  "Mongols, Mamluks and Ottomans",
  "The man in the hat",
  "Two awakenings",
  "One land, promised twice",
  "The Mandate",
  "1948",
  "Six days",
  "Handshakes and bombs",
  "October 7",
  "The last layer",
];
/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2844) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const LD = land as MapMeta;
export const VL = valley as MapMeta;
export const OV = overview as MapMeta;
export const WE = west as MapMeta;
export const ME = mideast as MapMeta;

const O = outlines as unknown as Record<string, Rings>;

/** Hand-drawn (approximate) regions, lon/lat. */
const HAND: Record<string, Rings> = {
  // the southern Levant, "Canaan", c. 2000 BC: coast to the Jordan valley, Lebanon's south to the Negev (approximate)
  canaan: [[[34.2, 31.2], [34.55, 31.6], [34.95, 32.6], [35.1, 33.1], [35.4, 33.6], [35.9, 33.6], [35.75, 32.7], [35.55, 32.3], [35.5, 31.4], [35.4, 30.9], [34.9, 30.9], [34.2, 31.2]]],
  // Egypt's heartland: the Nile delta and valley (approximate)
  nile: [[[29.8, 31.4], [32.4, 31.4], [32.3, 30.4], [31.5, 29.6], [31.3, 28.0], [31.0, 26.8], [32.6, 25.4], [33.1, 25.4], [32.0, 27.4], [31.6, 29.5], [32.2, 30.6], [29.8, 31.4]]],
  // Mesopotamia: the land between the Tigris and the Euphrates, Assyria to Babylonia (approximate)
  // Philistia: the southern coastal plain, Gaza to Ashdod and Ekron (approximate)
  philistia: [[[34.2, 31.2], [34.52, 31.28], [34.8, 31.62], [34.95, 31.82], [34.82, 31.95], [34.66, 31.9], [34.45, 31.6], [34.2, 31.2]]],
  // the central hill country, Jezreel's southern edge down to the Hebron hills (approximate)
  highlands: [[[35.02, 32.45], [35.35, 32.45], [35.48, 32.1], [35.38, 31.7], [35.3, 31.4], [35.1, 31.3], [34.96, 31.42], [35.0, 31.75], [35.05, 32.0], [34.98, 32.25], [35.02, 32.45]]],
  // the kingdom of Israel (the north), 800s BC: Galilee to Bethel, with Gilead east of the Jordan (approximate)
  kIsrael: [[[34.86, 31.95], [34.92, 32.4], [35.02, 32.8], [35.15, 33.1], [35.5, 33.27], [35.66, 33.1], [35.62, 32.7], [35.78, 32.3], [35.66, 31.95], [35.4, 31.9], [34.86, 31.95]]],
  // the kingdom of Judah (the south), 800s BC: Jerusalem and the Judean hills to the northern Negev (approximate)
  kJudah: [[[34.9, 31.95], [35.4, 31.9], [35.47, 31.6], [35.4, 31.2], [35.2, 31.0], [34.86, 31.1], [34.86, 31.6], [34.9, 31.95]]],
  // the Assyrian (later Babylonian) empire at its height, c. 700–580 BC: Mesopotamia, Syria and the Levant (approximate)
  nearEast: [[[34.2, 31.2], [34.9, 33.0], [35.8, 36.0], [36.5, 37.3], [39.0, 37.8], [42.5, 37.6], [45.5, 36.2], [47.0, 33.5], [48.0, 30.2], [46.0, 30.8], [43.0, 32.5], [40.5, 34.2], [38.4, 34.6], [36.8, 32.8], [36.0, 31.0], [35.4, 30.6], [34.2, 31.2]]],
  // the Persian (Achaemenid) empire at its height, c. 500 BC: Egypt to the Indus, without inner Arabia (approximate)
  persia: [[[25.0, 31.5], [29.0, 31.3], [32.0, 31.1], [34.2, 31.2], [35.8, 36.0], [30.0, 36.5], [27.0, 38.0], [26.2, 40.5], [29.0, 41.2], [36.0, 41.5], [41.0, 41.5], [44.0, 40.0], [48.0, 38.5], [53.0, 37.5], [60.0, 37.0], [61.5, 33.0], [61.0, 27.0], [57.0, 25.5], [54.0, 26.8], [50.0, 29.0], [48.0, 30.0], [45.0, 30.0], [40.0, 32.0], [36.0, 30.0], [35.0, 29.0], [33.0, 28.0], [32.6, 25.0], [31.5, 24.0], [30.5, 26.0], [29.5, 29.0], [25.0, 29.5], [25.0, 31.5]]],
  // the Seleucid empire, c. 200 BC: Syria, Mesopotamia and western Iran (approximate)
  seleucids: [[[35.8, 36.2], [36.2, 37.2], [39.0, 37.8], [42.5, 37.6], [45.5, 37.0], [50.0, 37.5], [56.0, 37.5], [58.0, 35.0], [56.0, 30.0], [52.0, 28.5], [50.0, 29.8], [48.0, 30.2], [46.0, 31.0], [43.0, 32.5], [40.5, 34.2], [38.0, 34.4], [36.6, 33.8], [35.9, 34.5], [35.8, 36.2]]],
  // Yehud, the small Persian province of Judah around Jerusalem (approximate)
  yehud: [[[34.95, 31.95], [35.45, 31.95], [35.5, 31.55], [35.2, 31.48], [34.95, 31.6], [34.95, 31.95]]],
  // the Hasmonean kingdom at its height, c. 100 BC (approximate)
  hasmonean: [[[34.3, 31.25], [34.75, 32.1], [35.05, 32.9], [35.35, 33.1], [35.75, 33.2], [35.9, 32.6], [35.95, 32.0], [35.6, 31.2], [35.3, 30.9], [34.9, 30.9], [34.3, 31.25]]],
  // Idumea, south of Judea (approximate)
  idumea: [[[34.75, 31.25], [35.3, 31.48], [35.45, 31.2], [35.3, 30.9], [34.9, 30.9], [34.75, 31.25]]],
  // the crusader Kingdom of Jerusalem at its height, c. 1170 (approximate; coast to the Jordan and Oultrejordain)
  crusaderKingdom: [[[34.25, 31.25], [34.9, 33.0], [35.5, 33.9], [36.0, 33.9], [35.95, 32.7], [35.9, 31.6], [35.75, 30.6], [35.0, 29.55], [34.85, 29.6], [34.6, 30.3], [34.25, 31.25]]],
  // the Ottoman empire's Arab and Anatolian lands, c. 1900 (approximate, for a fill that cracks in 1914–18)
  ottoman: [[[26.0, 41.8], [28.5, 42.0], [33.0, 42.0], [41.5, 41.5], [44.5, 39.5], [45.0, 37.0], [46.0, 35.0], [47.8, 31.0], [48.5, 29.8], [46.0, 29.0], [43.0, 26.5], [39.6, 21.0], [39.0, 21.0], [36.5, 25.5], [35.0, 28.0], [34.3, 30.0], [34.2, 31.2], [34.9, 33.0], [35.8, 36.0], [30.0, 36.4], [27.0, 37.5], [26.0, 40.0], [26.0, 41.8]]],
  // the Peel Commission's proposed Jewish state, 1937: Galilee, the Jezreel valley and the coastal plain (approximate)
  peelJewish: [[[34.76, 32.08], [34.95, 32.6], [35.05, 33.1], [35.5, 33.27], [35.65, 33.1], [35.62, 32.6], [35.45, 32.5], [35.15, 32.42], [34.97, 32.22], [34.84, 32.0], [34.76, 32.08]]],
  // the Peel plan's British zone: a corridor from Jaffa to Jerusalem and Bethlehem (approximate)
  peelBritish: [[[34.74, 32.06], [34.84, 32.0], [35.0, 31.86], [35.15, 31.83], [35.3, 31.84], [35.3, 31.66], [35.15, 31.66], [34.98, 31.76], [34.82, 31.9], [34.74, 32.06]]],
  // the Sinai peninsula (approximate)
  sinai: [[[32.3, 31.2], [34.2, 31.3], [34.9, 29.5], [34.4, 27.8], [33.5, 28.1], [32.6, 29.9], [32.3, 31.2]]],
  mesopotamia: [[[38.2, 36.2], [40.0, 37.3], [42.5, 37.3], [44.5, 36.4], [45.5, 34.6], [47.6, 31.8], [48.2, 30.2], [47.2, 30.0], [46.0, 31.0], [44.2, 32.0], [42.6, 33.4], [40.6, 34.6], [38.6, 35.4], [38.2, 36.2]]],
};

export const kit: StoryKit = {
  maps: {
    ld: { name: "il-land", meta: LD },
    vl: { name: "il-valley", meta: VL },
    ov: { name: "il-overview", meta: OV },
    we: { name: "il-west", meta: WE },
    me: { name: "il-mideast", meta: ME },
  },
  regions: {
    ...O,
    ...HAND,
  },
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/03_Israel",
  words,
};

// places (lon, lat)
export const PL = {
  megiddo: [35.1847, 32.5853] as [number, number],
  hazor: [35.567, 33.017] as [number, number],
  gezer: [34.92, 31.859] as [number, number],
  jerusalem: [35.235, 31.778] as [number, number],
  gaza: [34.45, 31.5] as [number, number],
  acre: [35.07, 32.925] as [number, number],
  damascus: [36.29, 33.51] as [number, number],
  tabor: [35.39, 32.687] as [number, number],
  gilboa: [35.41, 32.45] as [number, number],
  ainJalut: [35.36, 32.55] as [number, number],
  memphis: [31.25, 29.85] as [number, number],
  nineveh: [43.15, 36.36] as [number, number],
  babylon: [44.42, 32.54] as [number, number],
  telAviv: [34.78, 32.08] as [number, number],
  thebes: [32.657, 25.719] as [number, number],
  ashkelon: [34.55, 31.665] as [number, number],
  ashdod: [34.65, 31.8] as [number, number],
  taanach: [35.218, 32.52] as [number, number],
  yokneam: [35.105, 32.66] as [number, number],
  aruna: [35.0, 32.47] as [number, number],
  mycenae: [22.756, 37.731] as [number, number],
  troy: [26.24, 39.957] as [number, number],
  hattusa: [34.615, 40.02] as [number, number],
  ugarit: [35.785, 35.602] as [number, number],
  dan: [35.652, 33.249] as [number, number],
  samaria: [35.19, 32.276] as [number, number],
  lachish: [34.849, 31.565] as [number, number],
  carchemish: [38.0, 36.83] as [number, number],
  tyre: [35.195, 33.271] as [number, number],
  alexandria: [29.92, 31.2] as [number, number],
  rome: [12.48, 41.9] as [number, number],
  persepolis: [52.89, 29.93] as [number, number],
  nahalHever: [35.35, 31.43] as [number, number],
  bethlehem: [35.2, 31.705] as [number, number],
  nazareth: [35.303, 32.701] as [number, number],
  medina: [39.61, 24.47] as [number, number],
  mecca: [39.83, 21.42] as [number, number],
  constantinople: [28.98, 41.01] as [number, number],
  yarmouk: [35.95, 32.72] as [number, number],
  ramla: [34.87, 31.93] as [number, number],
  clermont: [3.08, 45.78] as [number, number],
  mainz: [8.27, 50.0] as [number, number],
  hattin: [35.445, 32.8] as [number, number],
  beitNuba: [35.02, 31.86] as [number, number],
  jaffa: [34.75, 32.05] as [number, number],
  baghdad: [44.37, 33.31] as [number, number],
  aleppo: [37.16, 36.2] as [number, number],
  cairo: [31.24, 30.04] as [number, number],
  sidon: [35.37, 33.56] as [number, number],
  beirut: [35.5, 33.89] as [number, number],
  safed: [35.496, 32.965] as [number, number],
  caesarea: [34.89, 32.5] as [number, number],
  toledo: [-4.02, 39.86] as [number, number],
  kiev: [30.52, 50.45] as [number, number],
  odessa: [30.73, 46.48] as [number, number],
  warsaw: [21.0, 52.23] as [number, number],
  hebron: [35.1, 31.53] as [number, number],
  tiberias: [35.53, 32.79] as [number, number],
  degania: [35.58, 32.71] as [number, number],
  berlin: [13.4, 52.52] as [number, number],
  deirYassin: [35.178, 31.787] as [number, number],
  casablanca: [-7.6, 33.6] as [number, number],
  tunis: [10.18, 36.8] as [number, number],
  lydda: [34.89, 31.95] as [number, number],
  tiran: [34.46, 27.97] as [number, number],
  suez: [32.55, 30.0] as [number, number],
  washington: [-77.04, 38.9] as [number, number],
  tehran: [51.39, 35.69] as [number, number],
  gazaCity: [34.45, 31.52] as [number, number],
};
