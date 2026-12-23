// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Teeth, originally src/SelfControl/lib — stories never import another story's folder.
// Camera helpers: SafeShot clamped inside wide sets, screenPos, inView, keepInView, walk, useSid, portal projection.
import React, { useId } from "react";
import { Cam } from "../../ExtremeWealth/lib/draw";
import { H, W } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { NeonCam, shotIdOf } from "./neon";

export type { CamKey };

export const BLEED = 80;
export const SAFE = 60;

export const camLimits = (z: number, worldW: number, worldH = H) => ({
  minX: W / 2 / z - BLEED,
  maxX: worldW - W / 2 / z + BLEED,
  minY: H / 2 / z - BLEED,
  maxY: worldH - H / 2 / z + BLEED,
});

const clamp = (v: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v)));

export const safeCam = (now: number, keys: readonly CamKey[], worldW: number, worldH = H) => {
  const [, z0, fx, fy] = camAt(now, keys);
  const z = Math.max(1, z0);
  const l = camLimits(z, worldW, worldH);
  return { z, fx: clamp(fx, l.minX, l.maxX), fy: clamp(fy, l.minY, l.maxY) };
};

export const SafeShot: React.FC<{
  readonly now: number;
  readonly keys: readonly CamKey[];
  readonly worldW: number;
  readonly worldH?: number;
  readonly dx?: number;
  readonly dy?: number;
  /** Pin the neon shot id (keeps neon-shots.json laps when the keys are edited after a scan). */
  readonly shot?: string;
  readonly children: React.ReactNode;
}> = ({ now, keys, worldW, worldH = H, dx = 0, dy = 0, shot, children }) => {
  const { z, fx, fy } = safeCam(now, keys, worldW, worldH);
  return (
    <Cam zoom={z} fx={fx} fy={fy} dx={W / 2 - fx + dx} dy={H / 2 - fy + dy}>
      <NeonCam cam={(t) => safeCam(t, keys, worldW, worldH)} keyTimes={keys.map((k) => k[0])} shot={shot ?? shotIdOf(keys, worldW)} now={now}>
        {children}
      </NeonCam>
    </Cam>
  );
};

export const screenPos = (keys: readonly CamKey[], now: number, x: number, y: number, worldW?: number) => {
  const c = worldW === undefined ? (([, z, fx, fy]) => ({ z, fx, fy }))(camAt(now, keys)) : safeCam(now, keys, worldW);
  return { x: (x - c.fx) * c.z + W / 2, y: (y - c.fy) * c.z + H / 2, zoom: c.z };
};

export const inView = (keys: readonly CamKey[], now: number, x: number, y: number, hw = 0, hh = 0, margin = SAFE, worldW?: number) => {
  const p = screenPos(keys, now, x, y, worldW);
  const sw = hw * p.zoom;
  const sh = hh * p.zoom;
  return p.x - sw >= margin && p.x + sw <= W - margin && p.y - sh >= margin && p.y + sh <= H - margin;
};

export const keepInView = (keys: readonly CamKey[], now: number, x: number, y: number, hw = 0, hh = 0, margin = SAFE, worldW?: number) => {
  const c = worldW === undefined ? (([, z, fx, fy]) => ({ z, fx, fy }))(camAt(now, keys)) : safeCam(now, keys, worldW);
  const vx0 = c.fx - W / 2 / c.z + margin / c.z + hw;
  const vx1 = c.fx + W / 2 / c.z - margin / c.z - hw;
  const vy0 = c.fy - H / 2 / c.z + margin / c.z + hh;
  const vy1 = c.fy + H / 2 / c.z - margin / c.z - hh;
  return { x: clamp(x, vx0, vx1), y: clamp(y, vy0, vy1) };
};

export const walk = (now: number, t0: number, t1: number, x0: number, x1: number) => {
  const k = Math.min(1, Math.max(0, (now - t0) / Math.max(0.001, t1 - t0)));
  const e = k * k * (3 - 2 * k);
  const moving = now > t0 && now < t1;
  return { x: x0 + (x1 - x0) * e, walkPhase: moving ? (now - t0) * 9 : undefined };
};

export const useSid = () => useId().replace(/[^a-zA-Z0-9]/g, "");

export const circleOnScreen = (keys: readonly CamKey[], now: number, c: { readonly x: number; readonly y: number; readonly r: number }, worldW?: number) => {
  const p = screenPos(keys, now, c.x, c.y, worldW);
  return { x: p.x, y: p.y, r: c.r * p.zoom };
};
export const rectOnScreen = (keys: readonly CamKey[], now: number, r: { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rx?: number }, worldW?: number) => {
  const p = screenPos(keys, now, r.x, r.y, worldW);
  return { x: p.x, y: p.y, w: r.w * p.zoom, h: r.h * p.zoom, rx: (r.rx ?? 0) * p.zoom };
};

export const headOf = (f: { readonly x: number; readonly y: number; readonly scale?: number; readonly sitting?: boolean }) => {
  const s = f.scale ?? 1.5;
  return { x: f.x, y: f.y + s * (-270 + (f.sitting ? 42 : 0)), r: 54 * s };
};
