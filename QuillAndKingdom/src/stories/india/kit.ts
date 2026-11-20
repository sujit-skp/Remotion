// 04 India — what the film engine needs: base maps, region fills, images, word timings.
// Present-day outlines come from Natural Earth via tools/india_outlines.py: India and Pakistan as each administers them,
// the whole former princely state of Jammu and Kashmir hatched as disputed on top, the Line of Control dashed ("loc").
// Hand-drawn regions are coarse lon/lat polygons (historical borders are approximate); the engine clips every fill to
// the coastline (outline-in-land), so they only need to be right on land borders.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import sub from "../../../public/maps/in-sub.json";
import nw from "../../../public/maps/in-nw.json";
import ganges from "../../../public/maps/in-ganges.json";
import bay from "../../../public/maps/in-bay.json";
import kashmir from "../../../public/maps/in-kashmir.json";
import khyber from "../../../public/maps/in-khyber.json";
import world from "../../../public/maps/in-world.json";
import coast from "../../../public/maps/outline-in-land.json";
import outlines from "../../../public/maps/outline-in.json";
import beatsJson from "../../../Stories/04_India/beats.json";
import wordsJson from "../../../Stories/04_India/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The door in the mountains",
  "Cities without kings",
  "The river and the hymns",
  "The prince who walked away",
  "Alexander turns back",
  "The emperor who said sorry",
  "Greeks, gold and gods",
  "Zero",
  "Kings of the sea",
  "Through the pass",
  "Timur and the City of Victory",
  "The homesick conqueror",
  "Akbar",
  "Marble and steel",
  "The Company",
  "1857",
  "The Raj",
  "Salt",
  "Midnight",
  "The republic",
  "The door",
];
/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2589) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const SU = sub as MapMeta;
export const NW = nw as MapMeta;
export const GA = ganges as MapMeta;
export const BA = bay as MapMeta;
export const KA = kashmir as MapMeta;
export const KH = khyber as MapMeta;
export const WO = world as MapMeta;

const O = outlines as unknown as Record<string, Rings>;

/** Hand-drawn (approximate) regions, lon/lat. */
const HAND: Record<string, Rings> = {
  // the Indus (Harappan) civilisation at its height, c. 2500 BC: Indus valley, Punjab, Gujarat, Haryana (approximate)
  indus: [[[62.0, 25.3], [66.5, 25.0], [68.5, 23.5], [69.5, 21.8], [72.5, 21.0], [73.2, 22.5], [72.8, 24.5], [74.5, 27.5], [77.6, 28.5], [78.0, 30.0], [76.5, 31.5], [74.5, 33.5], [72.5, 34.2], [71.0, 33.0], [69.5, 30.5], [67.0, 29.5], [64.0, 27.0], [62.0, 25.3]]],
  // Magadha, the kingdom on the lower Ganges (Bihar) (approximate)
  magadha: [[[83.5, 24.0], [87.5, 24.0], [88.0, 25.5], [86.0, 26.5], [83.5, 26.0], [83.5, 24.0]]],
  // Darius's Indian province (Hindush) and Gandhara, c. 500 BC (approximate)
  achaemenid: [[[66.5, 24.5], [68.5, 23.6], [70.5, 25.0], [71.5, 28.5], [72.5, 32.0], [73.0, 34.5], [71.0, 35.0], [69.5, 33.0], [68.0, 30.0], [66.5, 27.0], [66.5, 24.5]]],
  // the Maurya empire under Ashoka, c. 250 BC (approximate)
  maurya: [[[61.5, 31.0], [62.5, 35.0], [66.0, 35.5], [70.0, 36.5], [73.5, 35.0], [75.0, 34.0], [77.5, 32.5], [80.0, 30.0], [84.0, 28.0], [88.0, 27.0], [89.5, 26.0], [90.0, 24.0], [88.5, 22.0], [86.5, 20.0], [84.5, 18.5], [82.5, 16.5], [80.5, 14.5], [78.5, 13.5], [76.5, 13.5], [74.5, 14.5], [73.5, 16.5], [72.8, 19.0], [72.5, 21.0], [69.0, 22.5], [67.0, 24.5], [64.5, 25.5], [62.0, 26.5], [61.0, 29.0], [61.5, 31.0]]],
  // Kalinga, the east-coast kingdom Ashoka conquered (Odisha) (approximate)
  kalinga: [[[83.0, 18.0], [85.5, 19.0], [87.3, 21.5], [86.5, 22.3], [84.5, 21.8], [83.0, 20.5], [82.5, 19.0], [83.0, 18.0]]],
  // the Indo-Greek kingdoms, c. 150 BC: Gandhara, Punjab, eastern Afghanistan (approximate)
  indoGreek: [[[64.5, 31.5], [66.0, 36.5], [70.0, 37.0], [73.5, 35.0], [75.5, 32.5], [74.5, 30.0], [72.0, 30.0], [70.5, 31.0], [68.0, 31.5], [64.5, 31.5]]],
  // the Kushan empire, c. AD 150: Bactria to the Ganges (approximate)
  kushan: [[[60.0, 35.5], [62.5, 38.5], [66.0, 39.5], [70.0, 39.0], [74.0, 37.5], [76.0, 35.5], [78.0, 31.5], [81.0, 28.5], [83.5, 26.0], [82.0, 24.5], [78.5, 25.0], [75.5, 25.5], [72.5, 24.0], [69.5, 24.5], [67.5, 27.0], [66.0, 29.5], [62.0, 31.5], [60.0, 35.5]]],
  // the Gupta empire, c. AD 400 (approximate)
  gupta: [[[71.5, 23.0], [73.0, 27.0], [74.5, 30.5], [76.5, 31.5], [79.0, 30.5], [82.0, 28.3], [85.0, 27.3], [88.5, 26.6], [90.5, 25.5], [91.0, 23.5], [88.5, 22.0], [86.0, 21.5], [84.0, 22.5], [81.5, 22.5], [78.5, 22.0], [75.5, 22.0], [73.0, 21.5], [71.5, 23.0]]],
  // the Chola empire, c. 1030: the Tamil country, the east coast and northern Sri Lanka (approximate)
  chola: [
    [[76.2, 8.2], [78.2, 8.5], [79.4, 10.3], [79.9, 12.0], [80.3, 13.5], [81.2, 16.0], [82.3, 17.0], [83.5, 18.2], [82.0, 19.0], [80.0, 17.5], [78.0, 15.5], [76.3, 13.5], [75.3, 12.0], [76.0, 10.0], [76.2, 8.2]],
    [[79.8, 8.0], [80.3, 9.8], [81.3, 8.6], [81.6, 7.2], [80.0, 7.0], [79.8, 8.0]],
  ],
  // Srivijaya: Sumatra and the Malay peninsula (approximate)
  srivijaya: [
    [[95.3, 5.6], [98.0, 4.0], [100.5, 2.0], [103.8, 1.2], [104.5, -1.0], [106.0, -3.0], [105.8, -5.8], [104.5, -5.8], [102.0, -4.0], [100.0, -1.0], [98.5, 1.5], [95.3, 5.6]],
    [[100.2, 6.8], [101.2, 6.5], [102.5, 5.0], [103.5, 3.0], [104.2, 1.4], [103.5, 1.3], [101.5, 2.5], [100.4, 4.5], [100.2, 6.8]],
  ],
  // the Delhi Sultanate at its widest, c. 1330 (approximate)
  sultanate: [[[67.0, 24.5], [68.0, 28.5], [70.5, 31.5], [72.5, 33.5], [75.0, 32.5], [77.5, 30.5], [80.5, 29.0], [84.0, 27.5], [88.0, 26.8], [90.0, 25.5], [91.0, 23.0], [88.5, 21.8], [86.5, 20.0], [84.0, 18.0], [81.5, 16.0], [80.2, 13.0], [79.5, 10.5], [78.0, 8.5], [77.0, 8.5], [76.0, 10.5], [75.0, 13.0], [74.0, 15.5], [73.0, 18.5], [72.6, 21.0], [70.0, 22.0], [68.5, 23.5], [67.0, 24.5]]],
  // Vijayanagara, c. 1520: the south, below the Tungabhadra and the Krishna (approximate)
  vijayanagara: [[[73.8, 15.5], [75.5, 16.5], [77.5, 16.3], [80.2, 16.6], [81.0, 15.0], [80.2, 13.0], [79.8, 10.3], [78.2, 8.5], [77.2, 8.1], [76.2, 9.5], [75.2, 11.8], [74.5, 13.5], [73.8, 15.5]]],
  // the Mughal empire at Akbar's death, 1605 (approximate)
  mughal1605: [[[66.5, 24.8], [68.0, 28.5], [66.5, 31.0], [67.5, 34.5], [69.5, 35.5], [72.5, 35.0], [75.0, 34.5], [76.5, 32.5], [78.5, 30.5], [80.5, 29.0], [84.0, 27.5], [88.0, 26.8], [90.0, 26.0], [92.0, 24.0], [91.5, 22.5], [89.0, 21.6], [87.0, 21.5], [85.0, 22.5], [82.0, 21.5], [79.5, 21.0], [77.0, 20.0], [74.0, 20.5], [72.8, 20.5], [71.0, 21.0], [69.0, 22.5], [68.0, 23.6], [66.5, 24.8]]],
  // the Mughal empire at its largest, c. 1700 (approximate)
  mughal1700: [[[66.5, 24.8], [68.0, 28.5], [66.5, 31.0], [67.5, 34.5], [69.5, 35.5], [72.5, 35.0], [75.0, 34.5], [76.5, 32.5], [78.5, 30.5], [80.5, 29.0], [84.0, 27.5], [88.0, 26.8], [90.0, 26.0], [92.0, 24.0], [91.5, 22.5], [89.0, 21.6], [87.0, 21.0], [86.0, 19.5], [84.0, 18.0], [82.0, 16.5], [80.3, 15.0], [80.2, 13.0], [79.0, 12.0], [77.5, 12.3], [75.5, 13.5], [74.2, 15.0], [73.5, 16.8], [72.8, 19.0], [72.6, 21.0], [70.0, 22.0], [68.5, 23.5], [66.5, 24.8]]],
  // the Maratha lands, c. 1760 (approximate)
  maratha: [[[72.8, 16.5], [74.5, 15.5], [77.5, 15.5], [80.0, 17.0], [82.5, 19.5], [84.5, 21.5], [83.0, 23.5], [80.5, 25.5], [78.0, 28.5], [76.5, 29.5], [75.0, 28.0], [74.0, 25.5], [72.5, 23.5], [72.8, 21.0], [72.8, 16.5]]],
  // Bengal (with Bihar and Orissa), the province the Company took in 1757–65 (approximate)
  bengal: [[[83.3, 24.0], [83.6, 26.5], [86.0, 26.6], [88.2, 26.5], [89.8, 26.2], [92.2, 24.5], [92.4, 22.0], [89.5, 21.6], [87.4, 21.4], [86.5, 20.6], [85.0, 21.8], [84.0, 23.0], [83.3, 24.0]]],
  // the Company's Madras lands, c. 1800 (approximate)
  madras: [[[77.0, 8.1], [78.5, 9.0], [79.8, 10.3], [80.3, 13.5], [81.2, 16.0], [84.5, 18.6], [83.5, 19.2], [80.0, 18.0], [78.0, 16.5], [76.5, 15.0], [75.5, 12.5], [76.0, 10.0], [77.0, 8.1]]],
  // Mysore under Tipu Sultan, c. 1790 (approximate)
  mysore: [[[74.6, 12.6], [75.4, 14.6], [77.0, 15.2], [78.4, 13.8], [78.6, 12.2], [77.6, 11.2], [76.4, 11.4], [75.4, 11.8], [74.6, 12.6]]],
  // the Sikh empire of Ranjit Singh, c. 1839 (approximate)
  sikh: [[[70.5, 33.5], [71.5, 34.6], [73.5, 35.5], [75.5, 35.0], [77.5, 34.5], [78.0, 32.8], [77.0, 31.2], [75.8, 30.5], [74.5, 29.5], [72.5, 29.5], [71.0, 30.5], [70.0, 31.5], [70.5, 33.5]]],
};

export const kit: StoryKit = {
  maps: {
    su: { name: "in-sub", meta: SU },
    nw: { name: "in-nw", meta: NW },
    ga: { name: "in-ganges", meta: GA },
    ba: { name: "in-bay", meta: BA },
    ka: { name: "in-kashmir", meta: KA },
    kh: { name: "in-khyber", meta: KH },
    wo: { name: "in-world", meta: WO },
  },
  regions: {
    ...O,
    ...HAND,
  },
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/04_India",
  words,
};

/** Line of Control (a polyline, for `line` layers). */
export const LOC = (O.loc[0] as number[][]).map(([x, y]) => [x, y] as [number, number]);

// places (lon, lat)
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  khyber: p(71.2, 34.08),
  bolan: p(67.6, 29.75),
  harappa: p(72.87, 30.63),
  mohenjodaro: p(68.14, 27.33),
  dholavira: p(70.21, 23.89),
  rakhigarhi: p(76.11, 29.29),
  lothal: p(72.25, 22.52),
  varanasi: p(83.0, 25.32),
  bodhgaya: p(84.99, 24.7),
  lumbini: p(83.28, 27.47),
  pataliputra: p(85.14, 25.6),
  taxila: p(72.83, 33.75),
  hydaspes: p(73.6, 32.9),
  beas: p(75.3, 31.45),
  babylon: p(44.42, 32.54),
  pella: p(22.52, 40.76),
  persepolis: p(52.89, 29.93),
  dhauli: p(85.84, 20.19),
  sarnath: p(83.02, 25.38),
  sagala: p(74.53, 32.49),
  vidisha: p(77.8, 23.53),
  peshawar: p(71.57, 34.01),
  kandahar: p(65.7, 31.6),
  ajanta: p(75.7, 20.55),
  nalanda: p(85.44, 25.14),
  ujjain: p(75.78, 23.18),
  muziris: p(76.21, 10.15),
  rome: p(12.48, 41.9),
  alexandria: p(29.92, 31.2),
  anuradhapura: p(80.4, 8.33),
  thanjavur: p(79.13, 10.78),
  kadaram: p(100.5, 5.9),
  palembang: p(104.76, -2.98),
  angkor: p(103.87, 13.41),
  java: p(110.2, -7.6),
  sindh: p(68.4, 25.4),
  somnath: p(70.4, 20.89),
  ghazni: p(68.42, 33.55),
  tarain: p(76.82, 29.85),
  delhi: p(77.21, 28.64),
  hampi: p(76.46, 15.33),
  calicut: p(75.78, 11.25),
  lisbon: p(-9.14, 38.72),
  capeGood: p(18.47, -34.36),
  kabul: p(69.17, 34.53),
  samarkand: p(66.96, 39.65),
  panipat: p(76.97, 29.39),
  agra: p(78.02, 27.18),
  fatehpurSikri: p(77.66, 27.09),
  haldighati: p(73.69, 24.89),
  karnal: p(76.99, 29.69),
  plassey: p(88.25, 23.8),
  calcutta: p(88.36, 22.57),
  madras: p(80.27, 13.08),
  bombay: p(72.83, 18.94),
  surat: p(72.83, 21.17),
  seringapatam: p(76.68, 12.42),
  lahore: p(74.34, 31.55),
  meerut: p(77.7, 28.98),
  jhansi: p(78.57, 25.45),
  kanpur: p(80.33, 26.45),
  rangoon: p(96.16, 16.8),
  amritsar: p(74.87, 31.63),
  dandi: p(72.8, 20.89),
  sabarmati: p(72.58, 23.06),
  karachi: p(67.0, 24.86),
  dhaka: p(90.41, 23.81),
  srinagar: p(74.8, 34.08),
  pahalgam: p(75.32, 34.02),
  ayodhya: p(82.2, 26.8),
  bengaluru: p(77.59, 12.97),
  gilgit: p(74.31, 35.92),
  isfahan: p(51.67, 32.65),
  rajgir: p(85.42, 25.03),
  hastinapura: p(78.0, 29.17),
};
