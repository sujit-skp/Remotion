// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Copied for Story 10 (copied from Story 09) (via src/Aware) from src/TrickBrain3/view.tsx (stories never import another story's folder).
// Camera helpers for v3: a Shot that can never show past the edge of a wide set, and on-screen checks for labels.
//
// Camera keys are the same as WhenYouDie/lib/camera: [time (absolute voice s), zoom, focus x, focus y] in WORLD
// coordinates of the set. Screen position of a world point p is  (p - focus) * zoom + (W/2, H/2).
//
// CROP RULE (mandatory, judged ON SCREEN after the camera): every label, title, stamp, bubble, card and character
// stays >= 60 px inside the 1920x1080 frame for its whole visible life, at that moment's zoom and focus.
// Use screenPos()/inView() to check a placement and keepInView() to nudge a label inside the current view.
import React, { useId } from "react";
import { Cam } from "../../ExtremeWealth/lib/draw";
import { H, W } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { NeonCam, shotIdOf } from "./neon";

export type { CamKey };

// Sets draw at least this much bleed past their edges, so the camera may look this far outside the world
export const BLEED = 80;
export const SAFE = 60;

// Allowed focus range at zoom z for a world [0, worldW] x [0, worldH] (camera-inside-set rule; zoom must be >= 1
// for a 1920x1080 world, and >= 1 is also the minimum for the wider sets since they are 1080 tall).
export const camLimits = (z: number, worldW: number, worldH = H) => ({
  minX: W / 2 / z - BLEED,
  maxX: worldW - W / 2 / z + BLEED,
  minY: H / 2 / z - BLEED,
  maxY: worldH - H / 2 / z + BLEED,
});

const clamp = (v: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v)));

// Interpolated camera at `now`, with the focus clamped inside the set (zoom clamped to >= 1)
export const safeCam = (now: number, keys: readonly CamKey[], worldW: number, worldH = H) => {
  const [, z0, fx, fy] = camAt(now, keys);
  const z = Math.max(1, z0);
  const l = camLimits(z, worldW, worldH);
  return { z, fx: clamp(fx, l.minX, l.maxX), fy: clamp(fy, l.minY, l.maxY) };
};

// Shot for wide sets (HQ 2600, Apartment 7800): same keys as Shot, but every frame is clamped so no edge ever shows.
// `dx`/`dy` add a screen-space offset (e.g. shakeAt()).
export const SafeShot: React.FC<{
  readonly now: number;
  readonly keys: readonly CamKey[];
  readonly worldW: number;
  readonly worldH?: number;
  readonly dx?: number;
  readonly dy?: number;
  readonly children: React.ReactNode;
}> = ({ now, keys, worldW, worldH = H, dx = 0, dy = 0, children }) => {
  const { z, fx, fy } = safeCam(now, keys, worldW, worldH);
  return (
    <Cam zoom={z} fx={fx} fy={fy} dx={W / 2 - fx + dx} dy={H / 2 - fy + dy}>
      {/* the neon laps (lib/neon.tsx) are planned from this shot's camera */}
      <NeonCam cam={(t) => safeCam(t, keys, worldW, worldH)} keyTimes={keys.map((k) => k[0])} shot={shotIdOf(keys, worldW)} now={now}>
        {children}
      </NeonCam>
    </Cam>
  );
};

// Where world point (x, y) lands on screen at `now` (pass worldW to use SafeShot's clamped camera)
export const screenPos = (keys: readonly CamKey[], now: number, x: number, y: number, worldW?: number) => {
  const c = worldW === undefined ? (([, z, fx, fy]) => ({ z, fx, fy }))(camAt(now, keys)) : safeCam(now, keys, worldW);
  return { x: (x - c.fx) * c.z + W / 2, y: (y - c.fy) * c.z + H / 2, zoom: c.z };
};

// Is a world-space box (centre x, y, half sizes hw, hh) fully inside the frame with `margin` px to spare at `now`?
export const inView = (keys: readonly CamKey[], now: number, x: number, y: number, hw = 0, hh = 0, margin = SAFE, worldW?: number) => {
  const p = screenPos(keys, now, x, y, worldW);
  const sw = hw * p.zoom;
  const sh = hh * p.zoom;
  return p.x - sw >= margin && p.x + sw <= W - margin && p.y - sh >= margin && p.y + sh <= H - margin;
};

// World position nudged so a box of half size (hw, hh) around it stays `margin` px inside the frame at `now`.
// Use for labels that ride along with a moving camera: <Tag {...keepInView(keys, now, 1500, 120, 220, 50)} … />
export const keepInView = (keys: readonly CamKey[], now: number, x: number, y: number, hw = 0, hh = 0, margin = SAFE, worldW?: number) => {
  const c = worldW === undefined ? (([, z, fx, fy]) => ({ z, fx, fy }))(camAt(now, keys)) : safeCam(now, keys, worldW);
  // visible world rect
  const vx0 = c.fx - W / 2 / c.z + margin / c.z + hw;
  const vx1 = c.fx + W / 2 / c.z - margin / c.z - hw;
  const vy0 = c.fy - H / 2 / c.z + margin / c.z + hh;
  const vy1 = c.fy + H / 2 / c.z - margin / c.z - hh;
  return { x: clamp(x, vx0, vx1), y: clamp(y, vy0, vy1) };
};

// Smooth walk: x position and walkPhase for a figure walking from x0 at t0 to x1 at t1 (eased in/out)
export const walk = (now: number, t0: number, t1: number, x0: number, x1: number) => {
  const k = Math.min(1, Math.max(0, (now - t0) / Math.max(0.001, t1 - t0)));
  const e = k * k * (3 - 2 * k);
  const moving = now > t0 && now < t1;
  return { x: x0 + (x1 - x0) * e, walkPhase: moving ? (now - t0) * 9 : undefined };
};

// Unique, url()-safe id for SVG defs (gradients, clips, filters), so a set can appear twice in one frame
export const useSid = () => useId().replace(/[^a-zA-Z0-9]/g, "");

// World circle / rect -> screen space at `now` (for transition portals: HeadDive head, EyeOut eye, ScreenThrough rect)
export const circleOnScreen = (keys: readonly CamKey[], now: number, c: { readonly x: number; readonly y: number; readonly r: number }, worldW?: number) => {
  const p = screenPos(keys, now, c.x, c.y, worldW);
  return { x: p.x, y: p.y, r: c.r * p.zoom };
};
export const rectOnScreen = (keys: readonly CamKey[], now: number, r: { readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly rx?: number }, worldW?: number) => {
  const p = screenPos(keys, now, r.x, r.y, worldW);
  return { x: p.x, y: p.y, w: r.w * p.zoom, h: r.h * p.zoom, rx: (r.rx ?? 0) * p.zoom };
};

// Hero's head (world circle incl. hair) for a Hero/Figure drawn at feet (x, y) with `scale` (and `sitting`)
export const headOf = (f: { readonly x: number; readonly y: number; readonly scale?: number; readonly sitting?: boolean }) => {
  const s = f.scale ?? 1.5;
  return { x: f.x, y: f.y + s * (-270 + (f.sitting ? 42 : 0)), r: 54 * s };
};
