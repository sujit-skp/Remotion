// Camera + map geometry of the 3D terrain shots (kind "terrain"), shared by kit3d/TerrainView.tsx and the map-edge
// scan (tools/terrain_edges.ts). Pure three.js maths, no React — runs in the browser and in node.
import * as THREE from "three";
import { Easing, interpolate } from "remotion";

export const SW = 1920;
export const SH = 1080;
/** Camera key: `at` = fraction of the shot (0–1); lon/lat = what it looks at; dist km; pitch 90 = straight down. */
export type TKey = { at: number; lon: number; lat: number; dist: number; pitch?: number; yaw?: number };
export type Meta = { width: number; height: number; lonW: number; lonE: number; latS: number; latN: number; parallel: number };

/** Map geometry in km for one grid. */
export const geom = (m: Meta) => {
  const KX = Math.cos((m.parallel * Math.PI) / 180) * 111.32 * (m.lonE - m.lonW);
  const KZ = 111.32 * (m.latN - m.latS);
  return {
    KX,
    KZ,
    cell: KX / m.width,
    lonX: (lon: number) => ((lon - m.lonW) / (m.lonE - m.lonW)) * KX - KX / 2,
    latZ: (lat: number) => ((m.latN - lat) / (m.latN - m.latS)) * KZ - KZ / 2,
  };
};
export const FOV = 35;
export type CamP = { pos: THREE.Vector3; target: THREE.Vector3; near: number; far: number };
export const camAt = (keys: TKey[], t: number, g: ReturnType<typeof geom>): CamP => {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1].at) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const k = a === b ? 0 : interpolate(t, [a.at, b.at], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.inOut(Easing.sin) });
  const m = (x: number, y: number) => x + (y - x) * k;
  const dist = a.dist * Math.pow(b.dist / a.dist, k); // zoom feels even in log space
  const pitch = (m(a.pitch ?? 89.5, b.pitch ?? 89.5) * Math.PI) / 180;
  const yaw = (m(a.yaw ?? 0, b.yaw ?? 0) * Math.PI) / 180;
  const target = new THREE.Vector3(g.lonX(m(a.lon, b.lon)), 0, g.latZ(m(a.lat, b.lat)));
  const pos = new THREE.Vector3(target.x + Math.sin(yaw) * Math.cos(pitch) * dist, Math.sin(pitch) * dist, target.z + Math.cos(yaw) * Math.cos(pitch) * dist);
  return { pos, target, near: Math.max(1, dist * 0.01), far: dist * 12 + Math.max(g.KX, g.KZ) * 1.5 };
};
