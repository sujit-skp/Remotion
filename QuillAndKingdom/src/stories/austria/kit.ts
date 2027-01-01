// 005 Austria — what the film engine needs: maps and period borders (maps.ts), chapters, colours, map-layer shorthands.
import type { Beat, LL, Layer, StoryKit, Words } from "../../kit/film";
import { ERAS, MAPS, PL, solid } from "./maps";
import beatsJson from "../../../Stories/005_RedArmyLeavesAustria/beats.json";
import wordsJson from "../../../Stories/005_RedArmyLeavesAustria/words.json";
export * from "./maps";
export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = ["Four Men on a Plane", "The Liberators", "The Word", "Four in a Jeep", "The Bill", "The Bridge", "Why Not Cut It in Half?", "Seven Women, One Horse", "The Old Man Dies", "Why Would They Leave?", "The Gramophone", "Water in the Glass", "The Second Sentence", "The Stretcher", "Eight O'Clock in the Evening", "One Year Later", "What It Cost"];
export const FILM_SECONDS = Math.ceil(words[words.length - 1][1] + 3.5);
export const IMG = "stories/005_RedArmyLeavesAustria";
export const kit: StoryKit = { maps: MAPS, regions: ERAS, land: ERAS.land, imgRoot: IMG, words, host: { map: 0.5, card: 0.55, close: 0.68 }, cardBg: "blur", xfade: 0.5 };
// one colour each for the whole film: Soviet red, American blue, British sand, French violet, free Austria gold; NATO blue, the Soviet bloc red
export const SU = "rgba(204,34,40,0.62)", US = "rgba(40,104,204,0.62)", UK = "rgba(226,168,66,0.66)", FR = "rgba(146,98,200,0.62)", VI = "rgba(255,255,255,0.8)", AU = "rgba(250,196,52,0.78)", NATO = "rgba(40,104,204,0.5)", BLOC = "rgba(204,34,40,0.5)", NEUT = "rgba(250,246,232,0.8)", PALE = "rgba(168,192,160,0.35)";
type T = { at?: number; t?: number; out?: number; label?: [number, number, string]; soft?: boolean };
export const reg = (r: string, fill: string, o: T = {}): Layer => ({ r, fill, at: 0, clip: false, evenodd: true, rim: solid(r), ...o }) as Layer;
export const city = (k: keyof typeof PL, label: string, dx = 16, dy = -12, o: T = {}): Layer => ({ city: PL[k], label, dx, dy, at: 0, ...o }) as Layer;
export const name = (p: LL, label: string, size = 46, o: T & { color?: string } = {}): Layer => ({ text: p, label, size, color: "#fff", at: 0, ...o }) as Layer;
/** the four zones (+ Vienna), all at once */
export const ZONES: Layer[] = [reg("fr", FR), reg("us", US), reg("uk", UK), reg("su", SU), reg("vie", VI)];
