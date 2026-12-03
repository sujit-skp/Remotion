// Story 18, 2.5D part 2: THE CORNER AT DUSK — where the parade turns. Same low-poly kit3d style as Parade Street but its
// own place: a round corner tower with a red cone roof at the inner corner, the road curving away round the corner (side
// street towards -z), shops behind the audience and across the road, lamps whose globes glow, bunting with little paper
// lanterns. Layout like Parade Street so the cameras work the same way: audience pavement z < 0 (x > -3.7), kerb z = 0,
// road z 0.1..4.4 along x, curving at x = -3.7 into the side street x -8.1..-3.8.
// No two meshes share a visible face plane (part 1 lesson): every layer steps ≥ 2 cm.
import React, { useMemo } from "react";
import * as THREE from "three";
import { Ball, Box, Cone, Cyl, Mat, Patch, Oak, V3 } from "../kit3d/prims";
import { Actor } from "../kit3d/stage";
import { Bunting, KID_FONT, Shop, ShopDef, Stool, Tub } from "./sets";

export const CORNER_X = -3.7; // centre of the road's curve
const TOWER: V3 = [-2.6, 0, -3.0];

const BACK: ShopDef[] = [
  { x: 1.0, w: 3.0, h: 4.0, c: "#ffd35c", trim: "#fff4e4", awn: ["#e8433a", "#fff4e4"], name: "CAKES" },
  { x: 4.2, w: 3.2, h: 4.5, c: "#7fd8b8", trim: "#ffffff", awn: ["#2fa3a0", "#ffffff"], name: "LANTERNS" },
  { x: 7.4, w: 3.0, h: 3.8, c: "#ff9fb5", trim: "#ffffff", awn: ["#8a6cf0", "#ffffff"], name: "SWEETS" },
  { x: 10.6, w: 3.2, h: 4.2, c: "#7cc3f5", trim: "#ffffff", awn: ["#ff9a3c", "#ffffff"], name: "" },
  { x: 13.8, w: 3.0, h: 3.9, c: "#c3a6f2", trim: "#ffffff", awn: ["#4cbf5a", "#ffffff"], name: "" },
];
const FRONT: ShopDef[] = [
  { x: -1.4, w: 3.0, h: 4.2, c: "#ffb37a", trim: "#fff4e4", awn: ["#2f8fe0", "#fff4e4"], name: "TOYS" },
  { x: 1.8, w: 3.2, h: 3.8, c: "#c3a6f2", trim: "#ffffff", awn: ["#e8433a", "#ffffff"], name: "" },
  { x: 5.0, w: 3.0, h: 4.4, c: "#ffd35c", trim: "#fff4e4", awn: ["#4cbf5a", "#fff4e4"], name: "HATS" },
  { x: 8.2, w: 3.2, h: 4.0, c: "#7fd8b8", trim: "#ffffff", awn: ["#ff7ab0", "#ffffff"], name: "" },
  { x: 11.4, w: 3.0, h: 4.3, c: "#ff9fb5", trim: "#ffffff", awn: ["#2fa3a0", "#ffffff"], name: "BOOKS" },
];

export const cornerSigns = (): Actor[] =>
  [...BACK.filter((s) => s.name).map((s) => ({ s, z: -6 + 0.86 })), ...FRONT.filter((s) => s.name).map((s) => ({ s, z: 7.6 - 0.86 }))].map(({ s, z }) => ({
    at: [s.x, 2.75 - 0.13, z] as V3,
    draw: (p) => {
      const fs = p.ppm * 0.34, hw = fs * 0.31 * s.name.length;
      if (p.x - hw < 250 && p.x + hw > 0 && p.y - fs < 150 && p.y > 0) return null;
      return (
        <text x={p.x} y={p.y} textAnchor="middle" fontFamily={KID_FONT} fontWeight={800} fontSize={fs} fill={s.awn[0] === "#ffffff" ? "#2b211b" : s.awn[0]}>
          {s.name}
        </text>
      );
    },
  }));

// Lamp posts whose globes glow: emissive globe + a soft 2D halo actor (glowActors) drawn at the globe.
export const LAMPS: V3[] = [
  [-3.25, 0, -0.3],
  [4.0, 0, -0.25],
  [9.6, 0, -0.25],
  [-6.1, 0, 4.75], // on the curved far pavement, clear of the cameras that follow the elephant
  [8.2, 0, 4.75],
  [-8.55, 0, -3.2],
];
const GlowLamp: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 1.6, 0]} rt={0.06} rb={0.09} h={3.2} seg={8} c="#2f6f7a" />
    <Box p={[0, 3.3, 0]} s={[0.36, 0.42, 0.36]} c="#2f6f7a" />
    <mesh position={[0, 3.3, 0]}>
      <icosahedronGeometry args={[0.2, 1]} />
      <Mat c="#fff3b0" emissive="#ffd36a" ei={1.6} />
    </mesh>
    <Cone p={[0, 3.62, 0]} rad={0.3} h={0.24} seg={4} c="#2f6f7a" />
  </group>
);
export const glowActors = (k = 1): Actor[] =>
  LAMPS.map((l) => ({
    at: [l[0], 3.3, l[2]] as V3,
    // no halo for a lamp right beside the camera (it washed a whole frame yellow)
    draw: (p) =>
      p.d < 4.5 || (p.x < 320 && p.y < 220) ? null : (
        <g opacity={k}>
          <circle cx={p.x} cy={p.y} r={Math.min(p.ppm * 0.62, 220)} fill="url(#s2-glow)" />
        </g>
      ),
  }));
export const GlowDefs: React.FC = () => (
  <defs>
    <radialGradient id="s2-glow">
      <stop offset="0" stopColor="#fff6c8" stopOpacity={0.85} />
      <stop offset="0.35" stopColor="#ffd36a" stopOpacity={0.45} />
      <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
    </radialGradient>
  </defs>
);

// little glowing paper lanterns hanging along a bunting line (same sag curve as Bunting)
const LanternLine: React.FC<{ x0: number; x1: number; y: number; z: number; sag?: number; seed?: number }> = ({ x0, x1, y, z, sag = 0.4, seed = 0 }) => {
  const n = Math.max(2, Math.round((x1 - x0) / 1.1));
  const cols = ["#ff7a59", "#ffd23f", "#7fdcff", "#ff9fd0", "#9ff07a"];
  return (
    <group>
      {Array.from({ length: n }).map((_, i) => {
        const u = (i + 0.5) / n;
        const px = x0 + (x1 - x0) * u, py = y - sag * (1 - (2 * u - 1) ** 2) - 0.32;
        const c = cols[(i + seed) % cols.length];
        return (
          <group key={i} position={[px, py, z + 0.03]}>
            <Cyl p={[0, 0.2, 0]} rt={0.008} rb={0.008} h={0.16} seg={4} c="#5a4a3a" shadow={false} />
            <mesh scale={[1, 1.15, 1]}>
              <icosahedronGeometry args={[0.12, 1]} />
              <Mat c={c} emissive={c} ei={0.9} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

// a quarter ring lying flat on the ground (road / pavement round the corner)
const Quarter: React.FC<{ r0: number; r1: number; y: number; c: string }> = ({ r0, r1, y, c }) => {
  const geo = useMemo(() => new THREE.RingGeometry(r0, r1, 28, 1, Math.PI, Math.PI / 2), [r0, r1]);
  return (
    <mesh geometry={geo} rotation={[-Math.PI / 2, 0, 0]} position={[CORNER_X, y, 0]} receiveShadow>
      <meshStandardMaterial color={c} roughness={1} />
    </mesh>
  );
};

// side-street houses facing +x (towards the corner)
const SideHouse: React.FC<{ z: number; h: number; c: string; roof: string }> = ({ z, h, c, roof }) => (
  <group>
    <Box p={[-10.6, h / 2, z]} s={[2.6, h, 2.9]} c={c} />
    <Box p={[-10.6, h + 0.12, z]} s={[2.7, 0.24, 3.0]} c={roof} />
    <Box p={[-9.27, 0.95, z - 0.6]} s={[0.06, 1.9, 0.8]} c="#8a5228" shadow={false} />
    <Box p={[-9.27, 1.3, z + 0.65]} s={[0.06, 0.9, 0.9]} c="#bfe6ff" shadow={false} />
    <Box p={[-9.25, h - 0.9, z]} s={[0.06, 0.7, 0.6]} c="#bfe6ff" shadow={false} />
  </group>
);

// The corner tower: round, cream with a red cone roof, a striped awning band and round windows (each window steps 3 cm out)
const Tower: React.FC = () => {
  const [tx, , tz] = TOWER;
  const R = 1.25;
  return (
    <group>
      <Box p={[-1.5, 2.3, -4.6]} s={[3.6, 4.6, 3.2]} c="#ffb37a" />
      <Box p={[-1.5, 4.72, -4.6]} s={[3.68, 0.24, 3.28]} c="#fff4e4" />
      <Cyl p={[tx, 2.7, tz]} rt={R} rb={R} h={5.4} seg={20} c="#fff0cf" />
      <Cyl p={[tx, 5.48, tz]} rt={R + 0.08} rb={R + 0.08} h={0.16} seg={20} c="#e8433a" />
      <Cone p={[tx, 6.25, tz]} rad={R + 0.2} h={1.4} seg={20} c="#e8433a" />
      <Ball p={[tx, 7.05, tz]} rad={0.14} c="#f6c445" />
      {/* round windows and a door on the side facing the corner (+z / -x) */}
      {[
        [-0.35, 3.6],
        [0.45, 3.6],
        [-0.35, 2.2],
        [0.45, 2.2],
        [1.05, 4.4],
      ].map(([a, y], i) => {
        const ang = Math.PI / 2 + Math.PI * 0.25 * a * 2 - 0.4;
        const x = tx + Math.cos(ang) * (R + 0.03), z = tz + Math.sin(ang) * (R + 0.03);
        return (
          <mesh key={i} position={[x, y, z]} rotation={[Math.PI / 2, 0, -ang + Math.PI / 2]}>
            <cylinderGeometry args={[0.28, 0.28, 0.06, 14]} />
            <Mat c="#ffe7a0" emissive="#ffc85a" ei={0.55} />
          </mesh>
        );
      })}
      {Array.from({ length: 10 }).map((_, i) => {
        const a0 = Math.PI * 0.35 + (i / 10) * Math.PI * 0.9;
        const x = tx + Math.cos(a0) * (R + 0.32), z = tz + Math.sin(a0) * (R + 0.32);
        return <Box key={i} p={[x, 2.25 + (i % 2) * 0.004, z]} s={[0.3, 0.07 + (i % 2) * 0.008, 0.64]} r={[0, -a0, 0.38]} c={i % 2 ? "#ffffff" : "#ff7a59"} shadow={false} />;
      })}
    </group>
  );
};

export const Corner: React.FC<{ stoolAt?: V3 | null; ribbon?: boolean }> = ({ stoolAt, ribbon }) => {
  const cobbles = useMemo(
    () =>
      Array.from({ length: 60 }).map((_, i) => ({
        x: -3.2 + ((i * 7.31) % 19),
        z: -5.4 + ((i * 3.17) % 5.0),
        c: i % 3 === 0 ? "#f3dcb8" : i % 3 === 1 ? "#ecd0a6" : "#f7e6c8",
      })),
    [],
  );
  return (
    <group>
      <Patch p={[0, -0.01, 0]} w={140} d={140} c="#7cc45a" />
      {/* pavements (inner side: audience; outer side round the curve) */}
      <Patch p={[6.2, 0, -3.1]} w={19.8} d={6.2} c="#f9e7c7" />
      <Patch p={[-9.65, 0, -6.0]} w={3.0} d={12.0} c="#f9e7c7" />
      <Patch p={[6.2, 0, 6.0]} w={19.8} d={3.0} c="#f9e7c7" />
      <Quarter r0={4.5} r1={7.5} y={0} c="#f9e7c7" />
      {cobbles.map((k, i) => (
        <Patch key={i} p={[k.x, 0.003 + (i % 6) * 0.0015, k.z]} w={0.55} d={0.4} c={k.c} />
      ))}
      {/* the road, curving round the corner */}
      <Patch p={[6.15, 0.012, 2.25]} w={19.7} d={4.3} c="#9b97a6" />
      <Quarter r0={0.1} r1={4.4} y={0.012} c="#9b97a6" />
      <Patch p={[-5.95, 0.012, -6.0]} w={4.3} d={12.0} c="#9b97a6" />
      {Array.from({ length: 9 }).map((_, i) => (
        <Patch key={i} p={[-2.2 + i * 2, 0.02, 2.25]} w={1.0} d={0.12} c="#fff0a8" />
      ))}
      {Array.from({ length: 4 }).map((_, i) => (
        <Patch key={`s${i}`} p={[-5.95, 0.02, -2.6 - i * 2.4]} w={0.12} d={1.0} c="#fff0a8" />
      ))}
      {/* kerbs */}
      <Box p={[6.15, 0.06, 0.05]} s={[19.7, 0.12, 0.2]} c="#e9e4dc" />
      <Box p={[-3.75, 0.061, -6.0]} s={[0.2, 0.122, 12.0]} c="#e9e4dc" />
      <Box p={[6.15, 0.06, 4.45]} s={[19.7, 0.12, 0.2]} c="#e9e4dc" />
      <Box p={[-8.15, 0.061, -6.0]} s={[0.2, 0.122, 12.0]} c="#e9e4dc" />
      {Array.from({ length: 9 }).map((_, i) => {
        const a = Math.PI + ((i + 0.5) / 9) * (Math.PI / 2);
        return <Box key={i} p={[CORNER_X + Math.cos(a) * 4.45, 0.062 + (i % 2) * 0.003, -Math.sin(a) * 4.45]} s={[0.2, 0.124, 0.8]} r={[0, a, 0]} c="#e9e4dc" />;
      })}
      {/* buildings */}
      <Tower />
      {BACK.map((s, i) => (
        <Shop key={i} s={s} z={-6.0} face={1} />
      ))}
      {FRONT.map((s, i) => (
        <Shop key={`f${i}`} s={s} z={7.6} face={-1} />
      ))}
      <SideHouse z={-2.2} h={4.4} c="#7cc3f5" roof="#ffffff" />
      <SideHouse z={-5.4} h={3.8} c="#ffd35c" roof="#fff4e4" />
      <SideHouse z={-8.6} h={4.2} c="#ff9fb5" roof="#ffffff" />
      <Box p={[-8.4, 2.4, 9.4]} s={[5.0, 4.8, 4.0]} c="#c3a6f2" />
      <Box p={[-8.4, 4.92, 9.4]} s={[5.1, 0.24, 4.1]} c="#ffffff" />
      {/* lamps, bunting with paper lanterns, tubs, trees */}
      {LAMPS.map((l, i) => (
        <GlowLamp key={i} p={l} />
      ))}
      <Bunting x0={-3.25} x1={4.0} y={3.15} z={-0.25} seed={2} />
      <LanternLine x0={-3.25} x1={4.0} y={3.15} z={-0.25} seed={0} />
      <Bunting x0={4.0} x1={9.6} y={3.15} z={-0.25} seed={4} />
      <LanternLine x0={4.0} x1={9.6} y={3.15} z={-0.25} seed={2} />
      {[[-2.9, -0.62], [5.4, -0.6], [3.3, 5.2]].map(([x, z], i) => (
        <Tub key={i} p={[x, 0, z]} seed={i + 2} />
      ))}
      <Oak p={[16.5, 0, -4]} s={1.4} c="#4fb048" />
      <Oak p={[-14, 0, -10]} s={1.3} c="#5fbf4e" />
      <Oak p={[16, 0, 6.5]} s={1.2} c="#5fbf4e" />
      {stoolAt && <Stool p={stoolAt} ribbon={ribbon} />}
    </group>
  );
};
