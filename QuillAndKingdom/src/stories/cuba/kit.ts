// 001 Cuba — what the film engine needs: the Caribbean map (us-carib), North America (us-na), places, chapters.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, LL, Rings, StoryKit, Words } from "../../kit/film";
import carib from "../../../public/maps/us-carib.json";
import na from "../../../public/maps/us-na.json";
import europe from "../../../public/maps/us-europe.json";
import coast from "../../../public/maps/outline-us-land.json";
import beatsJson from "../../../Stories/001_WhyUsaAttackedCuba/beats.json";
import wordsJson from "../../../Stories/001_WhyUsaAttackedCuba/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The Empty Box", "The Apple", "The Ship in the Harbor", "The Wrong Flag", "The Key to the Front Door", "The Rent", "The Playground",
  "The Plane with the Wrong Nose", "The View from Havana", "The Deal Without Cuba", "The Drawer", "Two Small Planes", "The Lights Go Out",
  "The Fourth File", "Ninety Miles",
];
/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 2400.4) + 3.5);
export const IMG = "stories/001_WhyUsaAttackedCuba";
export const kit: StoryKit = {
  maps: { carib: { name: "us-carib", meta: carib as MapMeta }, na: { name: "us-na", meta: na as MapMeta }, europe: { name: "us-europe", meta: europe as MapMeta } },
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
  havana: p(-82.36, 23.13), keywest: p(-81.78, 24.55), nearest: p(-81.7, 23.17), miami: p(-80.2, 25.77), neworleans: p(-90.07, 29.95),
  guantanamo: p(-75.15, 19.93), santiago: p(-75.82, 20.02), pigs: p(-81.15, 22.1), mariel: p(-82.75, 23.0), ostend: p(2.92, 51.23), madrid: p(-3.7, 40.42), london: p(-0.12, 51.5),
};
/** the Mississippi, roughly, from its upper course to the Gulf */
export const MISSISSIPPI: LL[] = [[-94.6, 46.4], [-93.1, 44.9], [-91.2, 43.0], [-90.6, 41.5], [-91.4, 40.0], [-90.2, 38.6], [-89.4, 37.0], [-90.1, 35.1], [-91.1, 33.4], [-91.4, 31.5], [-91.2, 30.4], [-90.07, 29.95], [-89.3, 29.1]];
