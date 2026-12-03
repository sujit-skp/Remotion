// Story 18, 2.5D: Parade Street as a low-poly three.js set (kit3d prims). Bright, kid-friendly colours.
// Layout (metres): the friends' side of the street is z < 0 (shops at z = -6 facing +z), the kerb is z = 0, the road runs
// along x for z 0..4.4, the far pavement + far shops are at z 4.6..7.6 (facing -z). The cameras mostly stand in the road
// and look back (-z) at the friends; Mouse's own view looks +z over the front row towards the road.
import React, { useMemo } from "react";
import { Box, Cyl, Cone, Ball, Patch, Oak, V3 } from "../kit3d/prims";
import { Actor } from "../kit3d/stage";
import { loadFont } from "@remotion/google-fonts/Baloo2";

export const { fontFamily: KID_FONT } = loadFont("normal", { weights: ["700", "800"], subsets: ["latin"] });

export const CHAIR: V3 = [-1.25, 0, -1.75];
export const SEAT_Y = 0.52;
export const STOOL: V3 = [0.05, 0, -1.6];
export const STOOL_Y = 0.35;
export const TOAD: V3 = [0.05, 0, -0.72];
export const OWL: V3 = [0.55, 0, -0.68];
export const GIR: V3 = [1.25, 0, -0.75];
export const BAKERY_X = -4.2;
export const ROAD_Z = 2.2;

const FLAGS = ["#e8433a", "#f6c445", "#2f8fe0", "#4cbf5a", "#ff7ab0", "#ff9a3c", "#8a6cf0"];

export type ShopDef = { x: number; w: number; h: number; c: string; trim: string; awn: [string, string]; name: string };
const NEAR: ShopDef[] = [
  { x: -12.6, w: 3.0, h: 3.8, c: "#7cc3f5", trim: "#ffffff", awn: ["#2f8fe0", "#ffffff"], name: "BOOKS" },
  { x: -9.4, w: 3.2, h: 4.4, c: "#c3a6f2", trim: "#fff4e4", awn: ["#8a6cf0", "#ffffff"], name: "TOYS" },
  { x: -7.0, w: 1.6, h: 3.4, c: "#ffd35c", trim: "#ffffff", awn: ["#ff9a3c", "#fff4e4"], name: "" },
  { x: BAKERY_X, w: 3.4, h: 4.0, c: "#ffb37a", trim: "#fff4e4", awn: ["#e8433a", "#fff4e4"], name: "BAKERY" },
  { x: -1.0, w: 3.0, h: 4.6, c: "#7fd8b8", trim: "#ffffff", awn: ["#2fa3a0", "#ffffff"], name: "RIBBONS" },
  { x: 2.2, w: 3.2, h: 3.9, c: "#ff9fb5", trim: "#ffffff", awn: ["#e8433a", "#ffffff"], name: "FLOWERS" },
  { x: 5.4, w: 3.0, h: 4.3, c: "#ffd35c", trim: "#fff4e4", awn: ["#4cbf5a", "#fff4e4"], name: "TEA" },
  { x: 8.6, w: 3.2, h: 3.7, c: "#7cc3f5", trim: "#ffffff", awn: ["#ff9a3c", "#ffffff"], name: "HATS" },
  { x: 11.8, w: 3.0, h: 4.4, c: "#c3a6f2", trim: "#ffffff", awn: ["#e8433a", "#ffffff"], name: "" },
];
const FAR: ShopDef[] = NEAR.map((s, i) => ({ ...s, x: -s.x + 0.8, c: ["#ffd35c", "#7fd8b8", "#ff9fb5", "#7cc3f5", "#ffb37a", "#c3a6f2", "#7fd8b8", "#ffd35c", "#ff9fb5"][i], name: ["", "CAKES", "", "SWEETS", "", "TOYS", "", "PAINT", ""][i] }));

export const Shop: React.FC<{ s: ShopDef; z: number; face: 1 | -1 }> = ({ s, z, face }) => {
  const f = face; // +1 = facade looks towards +z
  const front = z + (f * 1.6) / 2;
  const stripes = Math.max(4, Math.round(s.w / 0.4));
  const narrow = s.w < 2.4;
  return (
    <group>
      <Box p={[s.x, s.h / 2, z]} s={[s.w - 0.08, s.h, 1.6]} c={s.c} />
      <Box p={[s.x, s.h + 0.12, z]} s={[s.w + 0.05, 0.24, 1.7]} c={s.trim} />
      {/* door + windows. No two of these overlap and each layer has its own depth (user 2026-12-03: a window lying on
          the narrow shop's door at the same depth flickered). Narrow shops (< 2.4 m) get the door only + one upper window. */}
      <Box p={[s.x - (narrow ? 0 : s.w * 0.22), 0.95, front + f * 0.03]} s={[0.8, 1.9, 0.06]} c="#8a5228" shadow={false} />
      <Ball p={[s.x - (narrow ? 0 : s.w * 0.22) + 0.26, 0.95, front + f * 0.08]} rad={0.05} c="#f6c445" />
      {!narrow && <Box p={[s.x + s.w * 0.2, 1.25, front + f * 0.03]} s={[1.0, 1.0, 0.06]} c="#bfe6ff" shadow={false} />}
      {!narrow && <Box p={[s.x + s.w * 0.2, 1.25, front + f * 0.065]} s={[1.1, 0.08, 0.05]} c={s.trim} shadow={false} />}
      {(narrow ? [0] : [-0.25, 0.25]).map((dx) => (
        <Box key={dx} p={[s.x + dx * s.w * 0.6, s.h - 0.9, front + f * 0.03]} s={[0.6, 0.7, 0.06]} c="#bfe6ff" shadow={false} />
      ))}
      {/* striped awning: stripes alternate in thickness so the 5 mm overlaps never share a face */}
      {Array.from({ length: stripes }).map((_, i) => (
        <Box key={i} p={[s.x - s.w / 2 + (i + 0.5) * (s.w / stripes), 2.25, front + f * 0.32]} s={[s.w / stripes + 0.005, i % 2 ? 0.07 : 0.078, 0.7 + (i % 2) * 0.012]} r={[f * 0.38, 0, 0]} c={s.awn[i % 2]} shadow={false} />
      ))}
      {/* sign board */}
      {s.name && <Box p={[s.x, 2.75, front + f * 0.06]} s={[Math.min(s.w - 0.4, 0.34 * s.name.length + 0.5), 0.46, 0.08]} c="#fff8ea" shadow={false} />}
    </group>
  );
};

// Painted shop names, drawn flat on the sign boards (projected 2D text, so it stays crisp)
export const shopSigns = (): Actor[] => [
  ...NEAR.filter((s) => s.name).map((s) => ({ s, z: -6 + 0.86, face: 1 })),
  ...FAR.filter((s) => s.name).map((s) => ({ s, z: 7.6 - 0.86, face: -1 })),
].map(({ s, z }) => ({
  at: [s.x, 2.75 - 0.13, z] as V3,
  draw: (p) => {
    // never under the watermark (top-left 250 × 150 of 1920 × 1080): the board stays, its name is left off
    const fs = p.ppm * 0.34, hw = fs * 0.31 * s.name.length;
    if (p.x - hw < 250 && p.x + hw > 0 && p.y - fs < 150 && p.y > 0) return null;
    return (
      <text x={p.x} y={p.y} textAnchor="middle" fontFamily={KID_FONT} fontWeight={800} fontSize={fs} fill={s.awn[0] === "#ffffff" ? "#2b211b" : s.awn[0]}>
        {s.name}
      </text>
    );
  },
}));

export const Bunting: React.FC<{ x0: number; x1: number; y: number; z: number; sag?: number; seed?: number }> = ({ x0, x1, y, z, sag = 0.4, seed = 0 }) => {
  const n = Math.round((x1 - x0) / 0.42);
  const pt = (u: number): V3 => [x0 + (x1 - x0) * u, y - sag * (1 - (2 * u - 1) ** 2), z];
  return (
    <group>
      {Array.from({ length: n }).map((_, i) => {
        const a = pt(i / n), b = pt((i + 1) / n);
        const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
        const m: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z];
        return (
          <group key={i}>
            <Cyl p={m} rt={0.012} rb={0.012} h={len} seg={4} c="#fff4e4" r={[0, 0, ang + Math.PI / 2]} shadow={false} />
            <group position={[m[0], m[1] - 0.17, z]} scale={[1, 1, 0.12]}>
              <Cone p={[0, 0, 0]} rad={0.17} h={0.32} seg={3} c={FLAGS[(i + seed) % FLAGS.length]} r={[Math.PI, 0, 0]} />
            </group>
          </group>
        );
      })}
    </group>
  );
};

const Lamp: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 1.6, 0]} rt={0.06} rb={0.09} h={3.2} seg={8} c="#2f6f7a" />
    <Box p={[0, 3.3, 0]} s={[0.36, 0.42, 0.36]} c="#2f6f7a" />
    <Ball p={[0, 3.3, 0]} rad={0.15} detail={1} c="#fff3b0" />
    <Cone p={[0, 3.62, 0]} rad={0.3} h={0.24} seg={4} c="#2f6f7a" />
  </group>
);

export const Tub: React.FC<{ p: V3; seed: number }> = ({ p, seed }) => (
  <group position={p}>
    <Cyl p={[0, 0.25, 0]} rt={0.36} rb={0.28} h={0.5} seg={10} c="#c97a3e" />
    <Ball p={[0, 0.52, 0]} rad={0.32} detail={1} c="#4cbf5a" sc={[1, 0.6, 1]} />
    {[0, 1, 2, 3, 4].map((k) => {
      const a = k * 1.3 + seed;
      return <Ball key={k} p={[Math.cos(a) * 0.2, 0.66, Math.sin(a) * 0.2]} rad={0.08} detail={1} c={FLAGS[(k + seed) % FLAGS.length]} />;
    })}
  </group>
);

// Ada's big red armchair (cast sheet: red, gold buttons, wooden feet)
export const Armchair: React.FC<{ p: V3; wobble?: number }> = ({ p, wobble = 0 }) => (
  <group position={p} rotation={[0, 0, wobble]}>
    {[-0.6, 0.6].map((x) => [-0.4, 0.4].map((z) => <Cyl key={`${x}${z}`} p={[x, 0.08, z]} rt={0.06} rb={0.05} h={0.16} seg={6} c="#9a6a3c" />))}
    {/* No two parts share a face plane (user 2026-12-03: the chair flickered all through part 1 — the arms' fronts and
        sides lay exactly on the base's, the top roll on the back's). Every part steps ≥ 2 cm out or ≥ 2 cm in. */}
    <Box p={[0, 0.32, 0]} s={[1.44, 0.34, 1.0]} c="#e5523f" />
    <Box p={[0, 0.515, 0.05]} s={[1.0, 0.07, 0.86]} c="#f06a55" />
    <Box p={[0, 0.98, -0.42]} s={[1.38, 1.0, 0.22]} c="#e5523f" />
    <Cyl p={[0, 1.48, -0.42]} rt={0.66} rb={0.66} h={0.2} seg={16} c="#e5523f" r={[Math.PI / 2, 0, 0]} />
    {[-0.64, 0.64].map((x) => (
      <group key={x}>
        <Box p={[x, 0.62, 0.03]} s={[0.22, 0.5, 0.98]} c="#d94a37" />
        <Cyl p={[x, 0.87, 0.035]} rt={0.15} rb={0.15} h={1.03} seg={10} c="#d94a37" r={[Math.PI / 2, 0, 0]} />
        <Ball p={[x, 0.87, 0.6]} rad={0.09} detail={1} c="#f6c445" />
      </group>
    ))}
    {[-0.35, 0, 0.35].map((x) => (
      <Ball key={x} p={[x, 1.32 + (x === 0 ? 0.12 : 0), -0.29]} rad={0.05} detail={1} c="#f6c445" />
    ))}
  </group>
);

// The tiny stool (+ the yellow ribbon band once Ada ties it)
export const Stool: React.FC<{ p: V3; ribbon?: boolean; wobble?: number }> = ({ p, ribbon, wobble = 0 }) => (
  <group position={p} rotation={[0, 0, wobble]}>
    {[0, 1, 2].map((k) => {
      const a = (k / 3) * Math.PI * 2 + 0.5;
      return <Cyl key={k} p={[Math.cos(a) * 0.13, 0.16, Math.sin(a) * 0.13]} rt={0.025} rb={0.03} h={0.32} seg={6} c="#9a6a3c" />;
    })}
    <Cyl p={[0, 0.33, 0]} rt={0.2} rb={0.2} h={0.05} seg={14} c="#b07f4a" />
    {ribbon && <Cyl p={[0, 0.31, 0]} rt={0.207} rb={0.207} h={0.035} seg={14} c="#f6c445" open />}
  </group>
);

// part 2 options: stoolAt = where the stool stands (null = not drawn: someone is carrying it); default = STOOL
export const Street: React.FC<{ ribbon?: boolean; chairWobble?: number; stoolWobble?: number; stoolAt?: V3 | null }> = ({ ribbon, chairWobble = 0, stoolWobble = 0, stoolAt }) => {
  const cobbles = useMemo(
    () =>
      Array.from({ length: 70 }).map((_, i) => ({
        x: ((i * 7.31) % 26) - 13,
        z: -5.4 + ((i * 3.17) % 5.0),
        c: i % 3 === 0 ? "#f3dcb8" : i % 3 === 1 ? "#ecd0a6" : "#f7e6c8",
      })),
    [],
  );
  return (
    <group>
      {/* ground: pavements, kerbs, road */}
      <Patch p={[0, -0.01, 0]} w={120} d={120} c="#8fd06a" />
      <Patch p={[0, 0, -3.1]} w={34} d={6.2} c="#f9e7c7" />
      {cobbles.map((k, i) => (
        <Patch key={i} p={[k.x, 0.003 + (i % 6) * 0.0015, k.z]} w={0.55} d={0.4} c={k.c} />
      ))}
      <Box p={[0, 0.06, 0.05]} s={[34, 0.12, 0.2]} c="#e9e4dc" />
      <Patch p={[0, 0.005, 2.25]} w={34} d={4.3} c="#9b97a6" />
      {Array.from({ length: 16 }).map((_, i) => (
        <Patch key={i} p={[-15 + i * 2, 0.01, 2.25]} w={1.0} d={0.12} c="#fff0a8" />
      ))}
      <Box p={[0, 0.06, 4.45]} s={[34, 0.12, 0.2]} c="#e9e4dc" />
      <Patch p={[0, 0, 6.0]} w={34} d={3.0} c="#f9e7c7" />
      {/* shops on both sides */}
      {NEAR.map((s, i) => (
        <Shop key={i} s={s} z={-6.0} face={1} />
      ))}
      {FAR.map((s, i) => (
        <Shop key={`f${i}`} s={s} z={7.6} face={-1} />
      ))}
      {/* bakery extras: a big loaf on the sign + warm window */}
      <Ball p={[BAKERY_X + 1.3, 3.4, -5.05]} rad={0.32} detail={1} sc={[1.5, 0.8, 0.6]} c="#e0a050" />
      {/* lamps, bunting, tubs, trees */}
      {[-8, -2.6, 3.6, 9].map((x) => (
        <Lamp key={x} p={[x, 0, -0.25]} />
      ))}
      {[-9.5, -5.6, 5.6, 9.5].map((x) => (
        <Lamp key={`f${x}`} p={[x, 0, 4.75]} />
      ))}
      <Bunting x0={-8} x1={-2.6} y={3.15} z={-0.25} seed={0} />
      <Bunting x0={-2.6} x1={3.6} y={3.15} z={-0.25} seed={3} />
      <Bunting x0={3.6} x1={9} y={3.15} z={-0.25} seed={5} />
      <Bunting x0={-13} x1={13} y={3.9} z={-5.15} sag={0.3} seed={2} />
      <Bunting x0={-9.5} x1={-5.6} y={3.15} z={4.75} seed={1} />
      <Bunting x0={5.6} x1={9.5} y={3.15} z={4.75} seed={4} />
      {[-5.6, -3.1, 2.9, 5.5].map((x, i) => (
        <Tub key={x} p={[x, 0, -0.55]} seed={i} />
      ))}
      <Oak p={[-15.5, 0, -4]} s={1.3} c="#5fbf4e" />
      <Oak p={[15.5, 0, -4]} s={1.4} c="#4fb048" />
      <Oak p={[-16, 0, 6]} s={1.2} c="#5fbf4e" />
      <Oak p={[16, 0, 6]} s={1.3} c="#4fb048" />
      {/* Ada's chair + the stool */}
      <Armchair p={CHAIR} wobble={chairWobble} />
      {stoolAt !== null && <Stool p={stoolAt ?? STOOL} ribbon={ribbon} wobble={stoolWobble} />}
    </group>
  );
};
