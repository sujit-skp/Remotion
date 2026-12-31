// 003 Finland — base maps (public/maps/fi-*), period borders (tools/finland_regions.py) and the places of the story.
import type { MapMeta } from "../../kit/SatMap";
import type { LL, Rings } from "../../kit/film";
import pact from "../../../public/maps/fi-pact.json";
import nord from "../../../public/maps/fi-nord.json";
import isthmus from "../../../public/maps/fi-isthmus.json";
import gulf from "../../../public/maps/fi-gulf.json";
import waist from "../../../public/maps/fi-waist.json";
import raate from "../../../public/maps/fi-raate.json";
import karelia from "../../../public/maps/fi-karelia.json";
import east from "../../../public/maps/fi-east.json";
import eras from "../../../public/maps/outline-finland-eras.json";
const m = (name: string, meta: unknown) => ({ name: `fi-${name}`, meta: meta as MapMeta });
export const MAPS = { pact: m("pact", pact), nord: m("nord", nord), isthmus: m("isthmus", isthmus), gulf: m("gulf", gulf), waist: m("waist", waist), raate: m("raate", raate), karelia: m("karelia", karelia), east: m("east", east) };
export const ERAS = eras as unknown as Record<string, Rings>;
/** keep the camera inside the picture: no strip of empty sea at an edge (every map shot goes through this) */
export const clampCam = (m: MapMeta, c: [number, number], z: number): { center: [number, number]; zoom: number } => {
  const zoom = Math.max(z, 1, (1080 * m.width) / (1920 * m.height)), k = (1920 / m.width) * zoom;
  const hx = ((960 / k) * (m.lonE - m.lonW)) / m.width, hy = ((540 / k) * (m.latN - m.latS)) / m.height;
  const cl = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
  return { center: [cl(c[0], m.lonW + hx, m.lonE - hx), cl(c[1], m.latS + hy, m.latN - hy)], zoom };
};
/** only the largest ring of a region: no crude lake outlines in close-ups */
export const solid = (r: string): Rings => { const area = (q: number[][]) => Math.abs(q.reduce((a, [x, y], i) => { const [u, v] = q[(i + 1) % q.length]; return a + x * v - u * y; }, 0)); return [[...ERAS[r]].sort((a, b) => area(b) - area(a))[0]] as Rings; };
const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  helsinki: p(24.94, 60.17), leningrad: p(30.32, 59.94), moscow: p(37.62, 55.75), viipuri: p(28.75, 60.71), hanko: p(22.97, 59.82), terijoki: p(29.71, 60.196), mainila: p(29.859, 60.248), ino: p(29.408, 60.161), summa: p(29.012, 60.507),
  taipale: p(30.5, 60.62), kiviniemi: p(30.0, 60.68), tali: p(28.88, 60.76), ihantala: p(28.88, 60.83), vainikkala: p(28.3, 60.866), koivisto: p(28.72, 60.36), suomussalmi: p(28.91, 64.88), oulu: p(25.47, 65.01), tornio: p(24.15, 65.85),
  stockholm: p(18.07, 59.33), tallinn: p(24.75, 59.44), riga: p(24.11, 56.95), kaunas: p(23.9, 54.9), narvik: p(17.43, 68.44), kiruna: p(20.23, 67.86), lulea: p(22.15, 65.58), porkkala: p(24.4, 60.0), turku: p(22.27, 60.45), tampere: p(23.76, 61.5), kaustinen: p(23.69, 63.55),
  petsamo: p(31.0, 69.55), petrozavodsk: p(34.35, 61.79), warsaw: p(21.01, 52.23), berlin: p(13.4, 52.52), prague: p(14.42, 50.09), budapest: p(19.04, 47.5), bucharest: p(26.1, 44.43), sofia: p(23.32, 42.7),
};
/** the Mannerheim Line of 1939 (approximate), Koivisto to Taipale */
export const MLINE: LL[] = [p(28.72, 60.36), p(28.88, 60.47), p(29.0, 60.52), p(29.3, 60.56), p(29.6, 60.6), p(29.85, 60.66), p(30.0, 60.68), p(30.25, 60.66), p(30.52, 60.62)];
/** the border Moscow asked for on 14 October 1939, read off the archive's talks_map */
export const DEMAND: LL[] = [p(28.45, 60.44), p(28.75, 60.5), p(29.2, 60.53), p(29.8, 60.53), p(30.27, 60.5)];
/** Raate Road, Suomussalmi to the border (approximate) */
export const RAATE: LL[] = [p(28.95, 64.87), p(29.3, 64.83), p(29.45, 64.8), p(29.7, 64.78), p(30.0, 64.765)];
/** the ore railway: Narvik, Kiruna, Lulea, then Tornio and Oulu */
export const ORE: LL[] = [p(17.43, 68.44), p(18.9, 68.35), p(20.23, 67.86), p(20.66, 67.13), p(22.15, 65.58), p(24.15, 65.85), p(25.47, 65.01)];
