// 004 Kaliningrad — base maps (public/maps/kg-*), period borders (tools/kaliningrad_regions.py) and the places of the story.
import type { MapMeta } from "../../kit/SatMap";
import type { LL, Rings } from "../../kit/film";
import balt from "../../../public/maps/kg-balt.json";
import prus from "../../../public/maps/kg-prus.json";
import lag from "../../../public/maps/kg-lag.json";
import town from "../../../public/maps/kg-city.json";
import pact from "../../../public/maps/fi-pact.json";
import eras from "../../../public/maps/outline-kaliningrad-eras.json";
const m = (name: string, meta: unknown) => ({ name, meta: meta as MapMeta });
export const MAPS = { balt: m("kg-balt", balt), prus: m("kg-prus", prus), lag: m("kg-lag", lag), town: m("kg-city", town), pact: m("fi-pact", pact) };
export const ERAS = eras as unknown as Record<string, Rings>;
/** only the largest ring of a region */
export const solid = (r: string): Rings => { const area = (q: number[][]) => Math.abs(q.reduce((a, [x, y], i) => { const [u, v] = q[(i + 1) % q.length]; return a + x * v - u * y; }, 0)); return [[...ERAS[r]].sort((a, b) => area(b) - area(a))[0]] as Rings; };
const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  city: p(20.51, 54.71), pillau: p(19.91, 54.65), palmnicken: p(19.94, 54.87), tilsit: p(21.88, 55.08), insterburg: p(21.81, 54.63), nemmersdorf: p(22.07, 54.52), gerdauen: p(21.31, 54.36), danzig: p(18.65, 54.35), gotenhafen: p(18.54, 54.52),
  elbing: p(19.4, 54.16), rybachy: p(20.86, 55.15), berlin: p(13.4, 52.52), warsaw: p(21.01, 52.23), vilnius: p(25.28, 54.69), kaunas: p(23.9, 54.9), klaipeda: p(21.13, 55.71), lazdijai: p(23.52, 54.23), minsk: p(27.56, 53.9), leningrad: p(30.32, 59.94), riga: p(24.11, 56.95),
  stockholm: p(18.07, 59.33), copenhagen: p(12.57, 55.68), kiel: p(10.14, 54.32), rostock: p(12.1, 54.09), gustloff: p(17.42, 55.07), allenstein: p(20.49, 53.78),
};
/** keep the camera inside the picture: no empty strip at an edge */
export const clampCam = (m: MapMeta, c: [number, number], z: number): { center: [number, number]; zoom: number } => {
  const zoom = Math.max(z, 1, (1080 * m.width) / (1920 * m.height)), k = (1920 / m.width) * zoom, hx = ((960 / k) * (m.lonE - m.lonW)) / m.width, hy = ((540 / k) * (m.latN - m.latS)) / m.height, cl = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
  return { center: [cl(c[0], m.lonW + hx, m.lonE - hx), cl(c[1], m.latS + hy, m.latN - hy)], zoom };
};
