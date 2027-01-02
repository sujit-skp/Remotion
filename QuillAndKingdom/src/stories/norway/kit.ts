// 1.1 Norway — what the film engine needs: maps (maps.ts), chapters, colours, map-layer shorthands.
import type { Beat, LL, Layer, StoryKit, Words } from "../../kit/film";
import { ERAS, MAPS, PL } from "./maps";
import beatsJson from "../../../Stories/1.1NaziOccupiedNorway/beats.json";
import wordsJson from "../../../Stories/1.1NaziOccupiedNorway/words.json";
export * from "./maps";
export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
// 18 chapters = chapters.txt; the 56 small stories inside them are in stories.txt (paper-tape labels on screen)
export const CHAPTERS = ["Ruth Opens Her Diary", "The Old Guns", "Soldiers in the Classroom", "The Empty Seat", "The Queue", "The Berry War", "The Milk", "The Man from the Insurance Office", "The Letter", "Working for the Enemy", "Ruth and Gunvor", "A Hundred Taxis", "The Policeman Who Said No", "A Pin from a Curtain", "Everything Will Be Burned", "Monday", "What Had Been Saved Up", "The Quay"];
export const FILM_SECONDS = Math.ceil(words[words.length - 1][1] + 3.5);
export const IMG = "stories/1.1NaziOccupiedNorway";
export const kit: StoryKit = { maps: MAPS, regions: ERAS, land: ERAS.land, imgRoot: IMG, words, host: { map: 0.5, card: 0.55, close: 0.68 }, cardBg: "blur", xfade: 0.5 };
// one colour each for the whole film: free Norway blue, occupied Norway dark red, Sweden gold, neutral pale
export const NOR = "rgba(63,138,224,0.6)", OCC = "rgba(168,30,40,0.6)", SWE = "rgba(247,196,60,0.5)", PALE = "rgba(168,192,160,0.35)";
type T = { at?: number; t?: number; out?: number; label?: [number, number, string]; soft?: boolean };
export const reg = (r: string, fill: string, o: T = {}): Layer => ({ r, fill, at: 0, clip: false, evenodd: true, ...o }) as Layer;
export const city = (k: keyof typeof PL, label: string, dx = 16, dy = -12, o: T = {}): Layer => ({ city: PL[k], label, dx, dy, at: 0, ...o }) as Layer;
export const name = (p: LL, label: string, size = 46, o: T & { color?: string } = {}): Layer => ({ text: p, label, size, color: "#fff", at: 0, ...o }) as Layer;
