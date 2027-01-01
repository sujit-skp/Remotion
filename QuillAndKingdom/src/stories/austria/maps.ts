// 005 Austria — base maps, period borders (tools/austria_regions.py) and the places of the story.
import type { MapMeta } from "../../kit/SatMap";
import type { LL, Rings } from "../../kit/film";
import aut from "../../../public/maps/at-aut.json";
import wien from "../../../public/maps/at-wien.json";
import eur from "../../../public/maps/us-europe.json";
import eras from "../../../public/maps/outline-austria-eras.json";
const m = (name: string, meta: unknown) => ({ name, meta: meta as MapMeta });
export const MAPS = { aut: m("at-aut", aut), wien: m("at-wien", wien), eur: m("us-europe", eur) };
export const ERAS = eras as unknown as Record<string, Rings>;
/** only the largest ring of a region */
export const solid = (r: string): Rings => { const area = (q: number[][]) => Math.abs(q.reduce((a, [x, y], i) => { const [u, v] = q[(i + 1) % q.length]; return a + x * v - u * y; }, 0)); return [[...ERAS[r]].sort((a, b) => area(b) - area(a))[0]] as Rings; };
const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  vienna: p(16.37, 48.21), linz: p(14.29, 48.3), enns: p(14.48, 48.21), valentin: p(14.53, 48.17), baden: p(16.23, 48.0), neunkirchen: p(16.08, 47.72), wrneustadt: p(16.25, 47.81), salzburg: p(13.04, 47.8), innsbruck: p(11.4, 47.27), graz: p(15.44, 47.07), klagenfurt: p(14.31, 46.62), zistersdorf: p(16.76, 48.54),
  bregenz: p(9.75, 47.5), voslau: p(16.21, 47.97), moscow: p(37.62, 55.75), berlin: p(13.4, 52.52), bonn: p(7.1, 50.73), london: p(-0.12, 51.5), paris: p(2.35, 48.86), rome: p(12.5, 41.9), bern: p(7.45, 46.95), budapest: p(19.04, 47.5), prague: p(14.42, 50.09), warsaw: p(21.01, 52.23), lviv: p(24.03, 49.84), vladimir: p(40.4, 56.13), potma: p(42.9, 54.07), helsinki: p(24.94, 60.17), porkkala: p(24.4, 60.0), dachau: p(11.43, 48.26), mauthausen: p(14.52, 48.24), washington: p(-10, 50),
};
/** keep the camera inside the picture: no empty strip at an edge */
export const clampCam = (m: MapMeta, c: [number, number], z: number): { center: [number, number]; zoom: number } => {
  const zoom = Math.max(z, 1, (1080 * m.width) / (1920 * m.height)), k = (1920 / m.width) * zoom, hx = ((960 / k) * (m.lonE - m.lonW)) / m.width, hy = ((540 / k) * (m.latN - m.latS)) / m.height, cl = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
  return { center: [cl(c[0], m.lonW + hx, m.lonE - hx), cl(c[1], m.latS + hy, m.latN - hy)], zoom };
};
