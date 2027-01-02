// 1.1 Norway — base maps (public/maps/no-*), outlines (tools/norway_regions.py) and the places of the story.
import type { MapMeta } from "../../kit/SatMap";
import type { LL, Rings } from "../../kit/film";
import all from "../../../public/maps/no-all.json";
import east from "../../../public/maps/no-east.json";
import fjord from "../../../public/maps/no-fjord.json";
import eur from "../../../public/maps/fi-pact.json";
import eu from "../../../public/maps/us-europe.json";
import eras from "../../../public/maps/outline-norway-eras.json";
const m = (name: string, meta: unknown) => ({ name, meta: meta as MapMeta });
export const MAPS = { all: m("no-all", all), east: m("no-east", east), fjord: m("no-fjord", fjord), eur: m("fi-pact", eur), eu: m("us-europe", eu) };
export const ERAS = eras as unknown as Record<string, Rings>;
const p = (lon: number, lat: number) => [lon, lat] as LL;
export const PL = {
  oslo: p(10.75, 59.91), drobak: p(10.63, 59.66), oscarsborg: p(10.61, 59.675), lillestrom: p(11.05, 59.956), eidsvoll: p(11.26, 60.33), hamar: p(11.07, 60.79), elverum: p(11.56, 60.88), lillehammer: p(10.47, 61.12), rjukan: p(8.59, 59.88), larvik: p(10.03, 59.05), porsgrunn: p(9.65, 59.14),
  bergen: p(5.32, 60.39), telavag: p(4.99, 60.26), trondheim: p(10.4, 63.43), tromso: p(18.95, 69.65), narvik: p(17.43, 68.44), kirkenes: p(30.05, 69.73), soroya: p(22.8, 70.6), hammerfest: p(23.68, 70.66), stockholm: p(18.07, 59.33), prague: p(14.42, 50.09), vienna: p(16.37, 48.21), berlin: p(13.4, 52.52), sachsenhausen: p(13.26, 52.77), auschwitz: p(19.18, 50.03), stettin: p(14.55, 53.43), copenhagen: p(12.57, 55.68),
};
/** keep the camera inside the picture: no empty strip at an edge */
export const clampCam = (m: MapMeta, c: [number, number], z: number): { center: [number, number]; zoom: number } => {
  const zoom = Math.max(z, 1, (1080 * m.width) / (1920 * m.height)), k = (1920 / m.width) * zoom, hx = ((960 / k) * (m.lonE - m.lonW)) / m.width, hy = ((540 / k) * (m.latN - m.latS)) / m.height, cl = (v: number, a: number, b: number) => Math.min(Math.max(v, a), b);
  return { center: [cl(c[0], m.lonW + hx, m.lonE - hx), cl(c[1], m.latS + hy, m.latN - hy)], zoom };
};
