// 003 Finland — what the film engine needs: maps and period borders (maps.ts), chapters, colours, map-layer shorthands.
import type { Beat, LL, Layer, StoryKit, Words } from "../../kit/film";
import { ERAS, MAPS, PL, solid } from "./maps";
import beatsJson from "../../../Stories/003_WhyStalinDidNotTakeFinland/beats.json";
import wordsJson from "../../../Stories/003_WhyStalinDidNotTakeFinland/words.json";
export * from "./maps";

export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = [
  "The Music", "Twenty Miles", "The Shopping List", "Seven Shots", "A Government in a Suitcase", "A Drink to Go with the Food", "The Band on Raate Road", "Three Hundred Thousand Shells", "The First Door",
  "The Hand", "The Wrong Friend", "A Letter to Hitler", "The Plan on the Desk", "The Man Who Ordered the Music", "The Third Door", "A Parade in Helsinki", "The Music Is Played",
];
/** Voice end + a short music tail. */
export const FILM_SECONDS = Math.ceil(words[words.length - 1][1] + 3.5);
export const IMG = "stories/003_WhyStalinDidNotTakeFinland";
export const kit: StoryKit = {
  maps: MAPS, regions: ERAS, land: ERAS.land, imgRoot: IMG, words,
  host: { map: 0.5, card: 0.55, close: 0.68 }, cardBg: "blur", xfade: 0.5,
};
// ---- one colour each for the whole film: Finland blue, the Soviet Union red, what is taken or asked for gold
export const FI = "rgba(63,138,224,0.62)", SU = "rgba(200,38,44,0.5)", SAT = "rgba(224,122,106,0.62)", GOLD = "rgba(247,189,47,0.82)", BALT = "rgba(232,144,58,0.6)", SWE = "rgba(232,210,122,0.35)", GER = "rgba(74,80,92,0.72)", PALE = "rgba(168,192,160,0.35)", POL = "rgba(185,138,208,0.5)", TSAR = "rgba(134,82,200,0.55)";
type T = { at?: number; t?: number; out?: number; label?: [number, number, string]; soft?: boolean };
/** a region; the lakes stay holes (evenodd) and nothing is clipped to the crude coast line */
export const reg = (r: string, fill: string, o: T = {}): Layer => ({ r, fill, at: 0, clip: false, evenodd: true, rim: solid(r), ...o }) as Layer;
/** close-ups: only the mainland ring, no crude lakes */
export const sreg = (r: string, fill: string, o: T = {}): Layer => ({ r: solid(r), fill, at: 0, clip: false, ...o }) as Layer;
export const city = (k: keyof typeof PL, label: string, dx = 16, dy = -12, o: T = {}): Layer => ({ city: PL[k], label, dx, dy, at: 0, ...o }) as Layer;
export const name = (p: LL, label: string, size = 46, o: T & { color?: string } = {}): Layer => ({ text: p, label, size, color: "#fff", at: 0, ...o }) as Layer;
/** Pomerania, the east of Brandenburg and Silesia, German until 1945 (rough): the region "ger" stops at today's border */
const EAST_GER = [[14.25, 53.95], [15.4, 54.17], [16.5, 54.55], [17.9, 54.85], [17.7, 54.2], [16.95, 53.5], [15.95, 53.0], [15.85, 52.2], [16.6, 51.75], [17.6, 51.6], [18.3, 51.0], [18.9, 50.5], [18.4, 49.95], [17.7, 50.15], [16.9, 50.35], [16.2, 50.6], [15.0, 50.95], [14.75, 51.6], [14.65, 52.5], [14.2, 52.95], [14.4, 53.4]];
/** the half of Poland that the Soviet Union took in September 1939 (rough line: Grodno, Bug, Brest, San), clipped to "pol" */
const EAST_POL = [[22.8, 54.6], [23.3, 53.95], [22.3, 53.3], [22.0, 52.75], [23.6, 52.1], [23.7, 51.3], [24.1, 50.55], [22.75, 49.85], [22.3, 49.0], [30, 48], [30, 56], [23, 56]];
export const eastPol = (fill: string): Layer => ({ r: [EAST_POL], fill, stroke: "rgba(0,0,0,0)", at: 0, within: "pol", clip: true }) as Layer;
export const eastGer: Layer = { r: [EAST_GER], fill: GER, stroke: "rgba(0,0,0,0)", at: 0, clip: true } as Layer;
