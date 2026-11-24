// 05 America — what the film engine needs: base maps, region fills, images, word timings.
// Present-day outlines (US states, countries) come from Natural Earth via tools/america_outlines.py; historical regions
// there (usa1783, louisiana, texas1845, cession, spainNA, franceNA, dustbowl, beringia) are approximate, like every
// historical border on the channel's maps. The engine clips fills to the coastline (outline-us-land).
// Maps that run past 180° (us-beringia 155..225, us-pacific 118..210) take longitudes + 360 for places west of −180+…
// (e.g. Pearl Harbor −157.95 → 202.05); the land mask carries shifted copies of those rings.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, Rings, StoryKit, Words } from "../../kit/film";
import world from "../../../public/maps/us-world.json";
import beringia from "../../../public/maps/us-beringia.json";
import atlantic from "../../../public/maps/us-atlantic.json";
import europe from "../../../public/maps/us-europe.json";
import pacific from "../../../public/maps/us-pacific.json";
import eurasia from "../../../public/maps/us-eurasia.json";
import na from "../../../public/maps/us-na.json";
import conus from "../../../public/maps/us-conus.json";
import east from "../../../public/maps/us-east.json";
import carib from "../../../public/maps/us-carib.json";
import corridor from "../../../public/maps/us-corridor.json";
import coast from "../../../public/maps/outline-us-land.json";
import outlines from "../../../public/maps/outline-us.json";
import beatsJson from "../../../Stories/05_America/beats.json";
import wordsJson from "../../../Stories/05_America/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Six days",
  "The continent that wasn't empty",
  "The breach",
  "Jamestown",
  "Two ships",
  "Thirteen colonies",
  "The bill",
  "Common sense",
  "The war that couldn't be won",
  "The world turned upside down",
  "The forgotten collapse",
  "Three cents an acre",
  "Manifest destiny",
  "A house divided",
  "The bloodiest day",
  "Reconstruction",
  "Steel and rails",
  "Over there",
  "The great collapse",
  "Arsenal of democracy",
  "The divided giant",
  "The sixties",
  "The hangover",
  "After the end of history",
  "The unfinished argument",
];
/** The chapter scroll's medallions (one per chapter). */
export const YEARS = ["1776", "Ice Age", "1492", "1607", "1619", "1700s", "1765", "1775", "1776", "1777", "1787", "1803", "1838", "1860", "1862", "1865", "1869", "1917", "1929", "1941", "1947", "1960s", "1970s", "2001", "2026"];

/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 3600) + 3.5);

/** Zoom that shows `deg` degrees of latitude top to bottom. */
export const zLat = (m: MapMeta, deg: number) => 1080 / ((deg * m.height) / (m.latN - m.latS)) / (1920 / m.width);

export const WO = world as MapMeta;
export const BE = beringia as MapMeta;
export const AT = atlantic as MapMeta;
export const EU = europe as MapMeta;
export const PA = pacific as MapMeta;
export const EA = eurasia as MapMeta;
export const NA = na as MapMeta;
export const US = conus as MapMeta;
export const EA_US = east as MapMeta;
export const CA = carib as MapMeta;
export const CO = corridor as MapMeta;

const O = outlines as unknown as Record<string, Rings>;

export const kit: StoryKit = {
  maps: {
    wo: { name: "us-world", meta: WO },
    be: { name: "us-beringia", meta: BE },
    at: { name: "us-atlantic", meta: AT },
    eu: { name: "us-europe", meta: EU },
    pa: { name: "us-pacific", meta: PA },
    ea: { name: "us-eurasia", meta: EA },
    na: { name: "us-na", meta: NA },
    us: { name: "us-conus", meta: US },
    ec: { name: "us-east", meta: EA_US },
    ca: { name: "us-carib", meta: CA },
    co: { name: "us-corridor", meta: CO },
  },
  regions: { ...O },
  land: (coast as { rings: Rings }).rings,
  imgRoot: "stories/05_America",
  words,
};

// places (lon, lat)
const p = (lon: number, lat: number) => [lon, lat] as [number, number];
export const PL = {
  mcconkey: p(-74.87, 40.3),
  trenton: p(-74.76, 40.22),
  princeton: p(-74.66, 40.35),
  boston: p(-71.06, 42.36),
  lexington: p(-71.23, 42.45),
  concord: p(-71.35, 42.46),
  nyc: p(-74.0, 40.71),
  brooklyn: p(-73.95, 40.65),
  philadelphia: p(-75.16, 39.95),
  valleyForge: p(-75.45, 40.1),
  yorktown: p(-76.51, 37.24),
  jamestown: p(-76.78, 37.21),
  pointComfort: p(-76.31, 37.0),
  plymouth: p(-70.67, 41.96),
  capeCod: p(-70.05, 41.95),
  saratoga: p(-73.64, 43.0),
  mountVernon: p(-77.09, 38.71),
  springfield: p(-72.59, 42.1),
  dc: p(-77.04, 38.9),
  baltimore: p(-76.58, 39.26),
  cahokia: p(-90.06, 38.66),
  stLouis: p(-90.2, 38.63),
  newOrleans: p(-90.07, 29.95),
  haiti: p(-72.3, 18.9),
  paris: p(2.35, 48.86),
  london: p(-0.13, 51.5),
  sanSalvador: p(-74.5, 24.06),
  palos: p(-6.89, 37.23),
  mexicoCity: p(-99.13, 19.43),
  coloma: p(-120.89, 38.8),
  sanFrancisco: p(-122.42, 37.77),
  tahlequah: p(-94.97, 35.91),
  newEchota: p(-84.9, 34.54),
  fortSumter: p(-79.87, 32.75),
  antietam: p(-77.74, 39.47),
  gettysburg: p(-77.23, 39.83),
  appomattox: p(-78.8, 37.38),
  harpersFerry: p(-77.74, 39.32),
  atlanta: p(-84.39, 33.75),
  savannah: p(-81.1, 32.08),
  promontory: p(-112.55, 41.62),
  littleBighorn: p(-107.43, 45.57),
  woundedKnee: p(-102.36, 43.14),
  pittsburgh: p(-80.0, 40.44),
  jumonville: p(-79.65, 39.88),
  kittyHawk: p(-75.67, 36.02),
  detroit: p(-83.05, 42.33),
  willowRun: p(-83.53, 42.24),
  havana: p(-82.37, 23.13),
  sanJuan: p(-66.1, 18.47),
  manila: p(120.98, 14.6),
  guam: p(144.79, 13.44),
  pearlHarbor: p(202.05, 21.36),
  tokyo: p(139.69, 35.69),
  hiroshima: p(132.46, 34.39),
  nagasaki: p(129.87, 32.75),
  okinawa: p(127.8, 26.3),
  iwoJima: p(141.32, 24.78),
  guadalcanal: p(160.0, -9.6),
  omaha: p(-0.87, 49.37),
  berlin: p(13.4, 52.52),
  moscow: p(37.62, 55.75),
  losAlamos: p(-106.3, 35.88),
  trinity: p(-106.48, 33.68),
  seoul: p(126.98, 37.57),
  saigon: p(106.7, 10.78),
  hanoi: p(105.85, 21.03),
  sanCristobal: p(-83.05, 22.71),
  miami: p(-80.19, 25.76),
  dallas: p(-96.8, 32.78),
  memphis: p(-90.05, 35.14),
  montgomery: p(-86.3, 32.37),
  selma: p(-87.02, 32.41),
  birmingham: p(-86.8, 33.52),
  tehran: p(51.39, 35.69),
  kabul: p(69.17, 34.53),
  baghdad: p(44.37, 33.31),
  shanksville: p(-78.9, 40.05),
  chicago: p(-87.63, 41.88),
  hollywood: p(-118.33, 34.1),
  montreal: p(-73.57, 45.5),
  quebec: p(-71.21, 46.81),
  ellis: p(-74.04, 40.7),
  bering: p(191.1, 65.8),
  havanaHarbor: p(-82.35, 23.14),
  stAugustine: p(-81.31, 29.9),
  santaFe: p(-105.94, 35.69),
  tenochtitlan: p(-99.13, 19.43),
};
