// Camera for the Pigs film: keys [t (voice seconds), zoom, fx, fy] in world coordinates, eased between keys,
// clamped so the frame never shows past the world's edges. `Para` moves a layer slower (p < 1) or faster (p > 1)
// than the ground, relative to a centre x, for depth while the camera travels.
import React from "react";

export type CamKey = readonly [number, number, number, number];
export type Cam = { z: number; fx: number; fy: number };
export const W = 1920;
export const H = 1080;
export const VIEW = `0 0 ${W} ${H}`;

const ease = (k: number) => k * k * (3 - 2 * k);

export const camAt = (now: number, keys: readonly CamKey[], worldW: number, worldH = H): Cam => {
  let z = keys[0][1];
  let fx = keys[0][2];
  let fy = keys[0][3];
  if (now >= keys[keys.length - 1][0]) [, z, fx, fy] = keys[keys.length - 1];
  else
    for (let i = 0; i < keys.length - 1; i++) {
      const a = keys[i];
      const b = keys[i + 1];
      if (now >= a[0] && now < b[0]) {
        const k = ease((now - a[0]) / Math.max(0.001, b[0] - a[0]));
        z = a[1] + (b[1] - a[1]) * k;
        fx = a[2] + (b[2] - a[2]) * k;
        fy = a[3] + (b[3] - a[3]) * k;
        break;
      }
    }
  z = Math.max(1, z);
  const cl = (v: number, lo: number, hi: number) => (lo > hi ? (lo + hi) / 2 : Math.min(hi, Math.max(lo, v)));
  return { z, fx: cl(fx, W / 2 / z, worldW - W / 2 / z), fy: cl(fy, H / 2 / z, worldH - H / 2 / z) };
};

export const CamCtx = React.createContext<Cam>({ z: 1, fx: W / 2, fy: H / 2 });

// The world group: everything inside is in world coordinates
export const Shot: React.FC<{ cam: Cam; children: React.ReactNode }> = ({ cam, children }) => (
  <CamCtx.Provider value={cam}>
    <g transform={`translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})`}>{children}</g>
  </CamCtx.Provider>
);

// A parallax layer: p = 1 moves with the ground, 0.4 far hills, 1.35 foreground. cx = the x where the layer sits "true".
export const Para: React.FC<{ p: number; cx: number; children: React.ReactNode }> = ({ p, cx, children }) => {
  const cam = React.useContext(CamCtx);
  return <g transform={`translate(${(1 - p) * (cam.fx - cx)} ${(1 - p) * (cam.fy - H / 2) * 0.6})`}>{children}</g>;
};

// Framing [z, fx, fy] that puts a character (feet at x/feet, height h in world px) at `fill` of the frame height.
// Used for "focus on whoever is talking" (user, 2026-10-26).
export const frameOn = (x: number, feet: number, h: number, fill = 0.72): readonly [number, number, number] => {
  const z = Math.min(2.2, Math.max(1, (H * fill) / h));
  return [z, x, feet - h * 0.45];
};
// Camera keys that HOLD a framing and only change at given times: hold(t, dur, frame) = start moving at t, arrive at t + dur
export const holdKeys = (first: readonly [number, number, number], moves: readonly (readonly [number, number, readonly [number, number, number]])[]): CamKey[] => {
  const keys: CamKey[] = [[0, ...first]];
  let cur = first;
  for (const [t, dur, f] of moves) {
    keys.push([t, ...cur], [t + dur, ...f]);
    cur = f;
  }
  return keys;
};
