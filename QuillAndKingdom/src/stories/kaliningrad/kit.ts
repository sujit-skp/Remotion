// 004 Kaliningrad — what the film engine needs: maps and period borders (maps.ts), chapters, colours, map-layer shorthands.
import type { Beat, LL, Layer, StoryKit, Words } from "../../kit/film";
import { ERAS, MAPS, PL, solid } from "./maps";
import beatsJson from "../../../Stories/004_KaliningradWhereDidEveryoneGo/beats.json";
import wordsJson from "../../../Stories/004_KaliningradWhereDidEveryoneGo/words.json";
export * from "./maps";
export const beats = beatsJson as Beat[];
export const words = wordsJson as Words;
export const CHAPTERS = ["The Missing Line", "Seven Bridges", "The Violin and the Star", "Two Nights in August", "The Man Who Said Stay", "The First Way: Over the Ice", "Four Days in April", "The Paper from Potsdam", "The Second Way: Into the Ground", "The Third Way: Another Name", "The New People", "The Winter of Two Peoples", "Three Letters", "The Fourth Way: The Train", "Moving the Furniture of the Dead", "The Names Come Back", "The Walk"];
export const FILM_SECONDS = Math.ceil(words[words.length - 1][1] + 3.5);
export const IMG = "stories/004_KaliningradWhereDidEveryoneGo";
export const kit: StoryKit = { maps: MAPS, regions: ERAS, land: ERAS.land, imgRoot: IMG, words, host: { map: 0.5, card: 0.55, close: 0.68 }, cardBg: "blur", xfade: 0.5 };
// one colour each for the whole film: the city region gold, Germany blue-grey, the Soviet Union red, Poland violet, Lithuania orange
export const KG = "rgba(247,189,47,0.72)", GER = "rgba(84,104,136,0.72)", SU = "rgba(200,38,44,0.55)", POL = "rgba(160,110,196,0.5)", LIT = "rgba(232,144,58,0.6)", PALE = "rgba(168,192,160,0.35)";
type T = { at?: number; t?: number; out?: number; label?: [number, number, string]; soft?: boolean };
export const reg = (r: string, fill: string, o: T = {}): Layer => ({ r, fill, at: 0, clip: false, evenodd: true, rim: solid(r), ...o }) as Layer;
export const city = (k: keyof typeof PL, label: string, dx = 16, dy = -12, o: T = {}): Layer => ({ city: PL[k], label, dx, dy, at: 0, ...o }) as Layer;
export const name = (p: LL, label: string, size = 46, o: T & { color?: string } = {}): Layer => ({ text: p, label, size, color: "#fff", at: 0, ...o }) as Layer;
// the Vistula Lagoon (traced from the satellite map), its sand spit, and roughly the land around Königsberg still held by German troops in late January 1945
export const LAGOON = [[19.254, 54.344], [19.312, 54.352], [19.4, 54.369], [19.5, 54.393], [19.6, 54.427], [19.7, 54.475], [19.735, 54.496], [19.775, 54.543], [19.825, 54.586], [19.869, 54.615], [19.9, 54.635], [19.956, 54.638], [19.944, 54.684], [19.956, 54.716], [20.0, 54.727], [20.05, 54.724], [20.075, 54.687], [20.106, 54.655], [20.163, 54.682], [20.25, 54.687], [20.4, 54.685], [20.413, 54.678], [20.3, 54.637], [20.225, 54.604], [20.15, 54.59], [20.087, 54.554], [20.031, 54.546], [20.031, 54.572], [19.988, 54.577], [19.962, 54.539], [19.944, 54.496], [19.85, 54.481], [19.806, 54.456], [19.794, 54.432], [19.738, 54.427], [19.688, 54.369], [19.65, 54.344], [19.55, 54.335], [19.45, 54.293], [19.4, 54.271], [19.385, 54.26], [19.312, 54.271], [19.262, 54.286], [19.254, 54.344]] as unknown as LL[];
export const SPIT = [[19.881, 54.637], [19.794, 54.564], [19.712, 54.503], [19.65, 54.463], [19.562, 54.423], [19.488, 54.398], [19.4, 54.376], [19.275, 54.357], [19.15, 54.347], [19.012, 54.344]] as unknown as LL[];
export const POCKET = [[19.92, 54.96], [20.35, 54.98], [20.62, 54.9], [20.8, 54.76], [20.78, 54.6], [20.6, 54.42], [20.35, 54.27], [20.0, 54.24], [19.78, 54.36], [19.8, 54.45], [19.95, 54.52], [20.05, 54.56], [20.3, 54.66], [20.0, 54.72], [19.9, 54.66], [19.96, 54.8], [19.92, 54.96]] as unknown as LL[];
/** a hand-drawn area */
export const area = (ring: LL[], fill: string, o: T = {}): Layer => ({ r: [ring], fill, at: 0, clip: false, evenodd: true, rim: [ring], ...o }) as unknown as Layer;
