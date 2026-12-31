// 002 Canada — what the film engine needs: maps (public/maps/ca-*), period borders (tools/canada_regions.py), places, chapters.
import type { MapMeta } from "../../kit/SatMap";
import type { Beat, LL, Layer, Rings, StoryKit, Words } from "../../kit/film";
import all from "../../../public/maps/ca-all.json";
import east from "../../../public/maps/ca-east.json";
import niag from "../../../public/maps/ca-niag.json";
import juan from "../../../public/maps/ca-juan.json";
import eras from "../../../public/maps/outline-canada-eras.json";
import beatsJson from "../../../Stories/002_AmericaTriedToTakeCanada/beats.json";
import wordsJson from "../../../Stories/002_AmericaTriedToTakeCanada/words.json";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "Route 99", "The First Letter", "A Mere Matter of Marching", "The Invaders’ Lawyer", "The Pig", "Two Letters in One Summer", "The Bill for a Ship",
  "All the Way to the North Pole", "The Letter Nobody Sent", "The Last Piece", "The Newest Letter", "Return to Sender",
];
/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil((words[words.length - 1]?.[1] ?? 1628.63) + 3.5);
export const IMG = "stories/002_AmericaTriedToTakeCanada";
const R = eras as unknown as Record<string, Rings>;
export const kit: StoryKit = {
  maps: {
    all: { name: "ca-all", meta: all as MapMeta }, east: { name: "ca-east", meta: east as MapMeta },
    niag: { name: "ca-niag", meta: niag as MapMeta }, juan: { name: "ca-juan", meta: juan as MapMeta },
  },
  regions: R,
  land: R.land,
  imgRoot: IMG,
  words,
  host: { map: 0.5, card: 0.55, close: 0.68 },
  cardBg: "blur",
  xfade: 0.5,
};
const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  philadelphia: p(-75.16, 39.95), quebec: p(-71.21, 46.81), montreal: p(-73.57, 45.5), boston: p(-71.06, 42.36), detroit: p(-83.05, 42.33), queenston: p(-79.05, 43.16), york: p(-79.38, 43.65),
  washington: p(-77.04, 38.9), prescott: p(-75.5, 44.71), kingston: p(-76.49, 44.23), cleveland: p(-81.69, 41.5), buffalo: p(-78.88, 42.89), ridgeway: p(-79.05, 42.88), ottawa: p(-75.7, 45.42),
  vancouver: p(-123.12, 49.28), seattle: p(-122.33, 47.61), portland: p(-122.68, 45.52), fargo: p(-96.79, 46.88), albany: p(-73.76, 42.65), halifax: p(-63.57, 44.65), winnipeg: p(-97.14, 49.9), sudbury: p(-81.0, 46.49),
  niagara: p(-79.07, 43.08), victoria: p(-123.37, 48.43), redriver: p(-97.14, 49.9), edmonton: p(-113.49, 53.54), stjohns: p(-52.8, 47.56), blaine: p(-122.75, 49.0), sanjuan: p(-123.08, 48.53),
};
// ---- one colour each for the whole film: Canada red, America blue, Britain's other land rose
export const CA = "rgba(222,44,48,0.66)", CA2 = "rgba(232,120,110,0.5)", US = "rgba(24,36,120,0.72)", NEW = "rgba(255,196,46,0.75)";
type T = { at?: number; t?: number };
export const reg = (r: string, fill: string, o: T & { label?: [number, number, string]; soft?: boolean } = {}): Layer => ({ r, fill, at: 0, ...o }) as Layer;
/** the five colonies as they stood after 1791 (approximate) */
export const COL1791 = (f = CA): Layer[] => [reg("on", f), reg("qc", f), reg("nb", f), reg("ns", f), reg("pe", f)];
/** the Dominion of 1867: four provinces */
export const DOM1867 = (f = CA): Layer[] => [reg("on", f), reg("qc", f), reg("nb", f), reg("ns", f)];
export const DOM1871 = (f = CA): Layer[] => [...DOM1867(f), reg("nwt", f), reg("mb70", f), reg("bc", f)];
/** Canada from 1905 to 1949: everything but Newfoundland and Labrador */
export const DOM1905 = (f = CA): Layer[] => ["onfull", "qcfull", "nb", "ns", "pe", "mb", "sk", "ab", "bc", "yt", "nt", "nu"].map((k) => reg(k, f));
export const NOW = (f = CA): Layer[] => [...DOM1905(f), reg("nl", f)];
