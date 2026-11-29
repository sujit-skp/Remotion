// Style test (Rover-type 2.5D): low-poly, flat-shaded Gaulish village built in three.js.
// The 2D puppets are drawn on top in film.tsx; this file is only the set.
import React, { useMemo } from "react";
import * as THREE from "three";

export type V3 = [number, number, number];

export const rng = (seed: number) => {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const Mat: React.FC<{ c: string; rough?: number; metal?: number; emissive?: string; ei?: number }> = ({ c, rough = 0.95, metal = 0, emissive = "#000", ei = 0 }) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={metal} flatShading emissive={emissive} emissiveIntensity={ei} />
);

const Box: React.FC<{ p: V3; s: V3; c: string; r?: V3 }> = ({ p, s, c, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <boxGeometry args={s} />
    <Mat c={c} />
  </mesh>
);

const Cyl: React.FC<{ p: V3; rt: number; rb: number; h: number; seg?: number; c: string; r?: V3 }> = ({ p, rt, rb, h, seg = 8, c, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <cylinderGeometry args={[rt, rb, h, seg]} />
    <Mat c={c} />
  </mesh>
);

const Cone: React.FC<{ p: V3; rad: number; h: number; seg?: number; c: string; r?: V3 }> = ({ p, rad, h, seg = 8, c, r = [0, 0, 0] }) => (
  <mesh position={p} rotation={r} castShadow receiveShadow>
    <coneGeometry args={[rad, h, seg]} />
    <Mat c={c} />
  </mesh>
);

const Rock: React.FC<{ p: V3; s: number; c?: string; r?: V3; sc?: V3 }> = ({ p, s, c = "#9aa0a6", r = [0, 0, 0], sc = [1, 0.7, 1] }) => (
  <mesh position={p} rotation={r} scale={[s * sc[0], s * sc[1], s * sc[2]]} castShadow receiveShadow>
    <dodecahedronGeometry args={[1, 0]} />
    <Mat c={c} />
  </mesh>
);

// Celtic roundhouse: wattle wall + thatched cone roof + door facing `face` (radians)
const Roundhouse: React.FC<{ p: V3; r: number; face: number; wall?: string; roof?: string; shields?: boolean }> = ({
  p,
  r,
  face,
  wall = "#e2cb9c",
  roof = "#d2a957",
  shields,
}) => (
  <group position={p} rotation={[0, face, 0]}>
    <Cyl p={[0, 0.95, 0]} rt={r} rb={r * 1.02} h={1.9} seg={11} c={wall} />
    <Cyl p={[0, 0.12, 0]} rt={r * 1.04} rb={r * 1.06} h={0.24} seg={11} c="#b89a6b" />
    <Cone p={[0, 3.25, 0]} rad={r * 1.32} h={2.9} seg={11} c={roof} />
    <Cyl p={[0, 1.92, 0]} rt={r * 1.32} rb={r * 1.34} h={0.18} seg={11} c="#b08a40" />
    <Cone p={[0, 4.55, 0]} rad={r * 0.22} h={0.5} seg={7} c="#9c7a35" />
    {/* door + frame */}
    <Box p={[0, 0.78, r * 0.99]} s={[0.95, 1.5, 0.12]} c="#5d3d26" />
    <Box p={[0, 1.6, r * 1.0]} s={[1.25, 0.16, 0.16]} c="#7a5434" />
    <Box p={[-0.56, 0.8, r * 1.0]} s={[0.14, 1.6, 0.16]} c="#7a5434" />
    <Box p={[0.56, 0.8, r * 1.0]} s={[0.14, 1.6, 0.16]} c="#7a5434" />
    {shields &&
      [-1, 1].map((k) => (
        <group key={k} position={[k * r * 0.62, 1.2, r * 0.8]} rotation={[0, k * 0.68, 0]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.38, 0.38, 0.08, 10]} />
            <Mat c={k < 0 ? "#2f6fb2" : "#c8443a"} />
          </mesh>
        </group>
      ))}
  </group>
);

const Barrel: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 0.45, 0]} rt={0.36} rb={0.36} h={0.9} seg={9} c="#9a6436" />
    <Cyl p={[0, 0.2, 0]} rt={0.375} rb={0.375} h={0.07} seg={9} c="#3f3b3a" />
    <Cyl p={[0, 0.7, 0]} rt={0.375} rb={0.375} h={0.07} seg={9} c="#3f3b3a" />
  </group>
);

const Crate: React.FC<{ p: V3; s?: number; r?: number }> = ({ p, s = 0.7, r = 0 }) => (
  <group position={p} rotation={[0, r, 0]}>
    <Box p={[0, s / 2, 0]} s={[s, s, s]} c="#b07f4a" />
    <Box p={[0, s / 2, s / 2 + 0.01]} s={[s * 1.02, 0.09, 0.03]} c="#8a5f33" r={[0, 0, 0.78]} />
  </group>
);

const Amphora: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => {
  const geo = useMemo(() => {
    const pts = [
      [0.0, 0.0],
      [0.06, 0.05],
      [0.2, 0.25],
      [0.27, 0.48],
      [0.26, 0.66],
      [0.18, 0.8],
      [0.08, 0.88],
      [0.07, 1.05],
      [0.1, 1.08],
      [0.0, 1.1],
    ].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(pts, 8);
  }, []);
  return (
    <group position={p} rotation={r} scale={s}>
      <mesh geometry={geo} castShadow receiveShadow>
        <Mat c="#c8693b" />
      </mesh>
      <Box p={[0.12, 0.92, 0]} s={[0.05, 0.22, 0.05]} c="#b25c32" r={[0, 0, -0.5]} />
      <Box p={[-0.12, 0.92, 0]} s={[0.05, 0.22, 0.05]} c="#b25c32" r={[0, 0, 0.5]} />
    </group>
  );
};

const Pine: React.FC<{ p: V3; s: number; c?: string }> = ({ p, s, c = "#3f7f55" }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.4, 0]} rt={0.12} rb={0.16} h={0.8} seg={6} c="#6b4a2f" />
    <Cone p={[0, 1.4, 0]} rad={1.0} h={1.6} seg={7} c={c} />
    <Cone p={[0, 2.25, 0]} rad={0.75} h={1.3} seg={7} c={c} />
    <Cone p={[0, 2.95, 0]} rad={0.48} h={1.0} seg={7} c={c} />
  </group>
);

const Oak: React.FC<{ p: V3; s: number }> = ({ p, s }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.7, 0]} rt={0.16} rb={0.24} h={1.4} seg={6} c="#6b4a2f" />
    <mesh position={[0, 2.0, 0]} scale={[1.2, 1.0, 1.2]} castShadow receiveShadow>
      <icosahedronGeometry args={[1, 0]} />
      <Mat c="#5f9e4e" />
    </mesh>
  </group>
);

const Palisade: React.FC<{ c: V3; r: number; n: number; gapFront?: boolean }> = ({ c, r, n, gapFront }) => (
  <group position={c}>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2;
      if (gapFront && Math.abs(Math.atan2(Math.sin(a), Math.cos(a)) - Math.PI / 2) < 0.16) return null;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      const h = 2.2 + ((i * 37) % 5) * 0.08;
      return (
        <group key={i} position={[x, 0, z]}>
          <Cyl p={[0, h / 2, 0]} rt={0.22} rb={0.24} h={h} seg={6} c="#8f6438" />
          <Cone p={[0, h + 0.22, 0]} rad={0.22} h={0.45} seg={6} c="#7a5330" />
        </group>
      );
    })}
  </group>
);

// Soft round shadow under a 2D puppet
export const useShadowTex = () =>
  useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = cv.height = 128;
    const g = cv.getContext("2d")!;
    const gr = g.createRadialGradient(64, 64, 4, 64, 64, 64);
    gr.addColorStop(0, "rgba(30,25,20,0.55)");
    gr.addColorStop(0.6, "rgba(30,25,20,0.3)");
    gr.addColorStop(1, "rgba(30,25,20,0)");
    g.fillStyle = gr;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(cv);
  }, []);

export type Spot = { x: number; z: number; r: number };

// Positions (metres). y is up, the camera mostly looks towards -z.
export const FIRE: V3 = [0, 0, 0];
export const STONES_C: V3 = [-13, 0, -4];
export const FIELD_C: V3 = [13, 0, -3];
export const TABLE: V3 = [-3.2, 0, 3.2];
export const CART: V3 = [5.6, 0, 1.2];
export const ISLAND: V3 = [-25, 0, -9];
export const HILL: V3 = [2, 0, -36];
export const HILL_TOP = 6;

export const World: React.FC<{ t: number; shadows: Spot[] }> = ({ t, shadows }) => {
  const sh = useShadowTex();
  const r = useMemo(() => rng(7), []);
  const trees = useMemo(() => {
    const out: { p: V3; s: number; kind: number }[] = [];
    let guard = 0;
    while (out.length < 70 && guard++ < 2000) {
      const a = r() * Math.PI * 2;
      const d = 19 + r() * 30;
      const x = Math.cos(a) * d;
      const z = Math.sin(a) * d - 6;
      if (x < -18 && x > -33) continue; // river
      if (Math.abs(x - HILL[0]) < 17 && z < -22) continue; // hill
      if (z > 12) continue; // keep the camera side open
      out.push({ p: [x, 0, z], s: 0.9 + r() * 0.8, kind: r() < 0.7 ? 0 : 1 });
    }
    return out;
  }, [r]);
  const tufts = useMemo(() => {
    const out: V3[] = [];
    for (let i = 0; i < 260; i++) {
      const x = (r() - 0.5) * 44;
      const z = (r() - 0.5) * 34 - 2;
      if (x < -19) continue;
      if (Math.hypot(x, z) < 3.2) continue;
      out.push([x, 0.1, z]);
    }
    return out;
  }, [r]);
  const flick = 1 + 0.18 * Math.sin(t * 17) + 0.1 * Math.sin(t * 29 + 1);
  const boatZ = -24 + ((t * 0.9) % 40);
  return (
    <group>
      {/* ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[160, 48]} />
        <meshStandardMaterial color="#8dbb5f" roughness={1} />
      </mesh>
      {/* trodden earth round the fire, and paths */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
        <circleGeometry args={[4.4, 14]} />
        <meshStandardMaterial color="#c9a774" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, -0.98]} position={[8.5, 0.015, 5.6]} receiveShadow>
        <planeGeometry args={[2.4, 20]} />
        <meshStandardMaterial color="#c9a774" roughness={1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0.05]} position={[1, 0.015, -20]} receiveShadow>
        <planeGeometry args={[2.2, 30]} />
        <meshStandardMaterial color="#c9a774" roughness={1} />
      </mesh>
      {/* river + island */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-25.5, 0.03, -10]} receiveShadow>
        <planeGeometry args={[11, 140]} />
        <meshStandardMaterial color="#5fb0e8" roughness={0.35} metalness={0.1} />
      </mesh>
      {[-19.8, -31.2].map((x) => (
        <mesh key={x} rotation={[-Math.PI / 2, 0, 0]} position={[x, 0.025, -10]} receiveShadow>
          <planeGeometry args={[1.0, 140]} />
          <meshStandardMaterial color="#e3cf98" roughness={1} />
        </mesh>
      ))}
      <mesh position={[ISLAND[0], 0.05, ISLAND[2]]} scale={[3.4, 0.55, 6.5]} castShadow receiveShadow>
        <icosahedronGeometry args={[1, 1]} />
        <Mat c="#86b85a" />
      </mesh>
      <Roundhouse p={[ISLAND[0] - 0.9, 0.35, ISLAND[2] - 1.8]} r={0.9} face={0.4} />
      <Roundhouse p={[ISLAND[0] + 0.8, 0.35, ISLAND[2] + 1.4]} r={1.0} face={0.9} />
      <Roundhouse p={[ISLAND[0] - 0.3, 0.3, ISLAND[2] + 4.0]} r={0.7} face={0.7} />
      <group position={[-22.6, 0.08, boatZ]}>
        <Box p={[0, 0.15, 0]} s={[0.9, 0.3, 2.6]} c="#8a5a33" />
        <Box p={[0, 0.34, 0]} s={[0.7, 0.08, 2.2]} c="#a8733f" />
      </group>
      {/* hill fort */}
      <group position={HILL}>
        <Cyl p={[0, HILL_TOP / 2, 0]} rt={10} rb={17} h={HILL_TOP} seg={10} c="#7eae55" />
        <Palisade c={[0, HILL_TOP, 0]} r={8.6} n={64} gapFront />
        <group position={[0, HILL_TOP, 8.6]}>
          {[-1.6, 1.6].map((x) => (
            <group key={x} position={[x, 0, 0]}>
              <Box p={[0, 1.9, 0]} s={[1.3, 3.8, 1.3]} c="#9a6c3e" />
              <Cone p={[0, 4.3, 0]} rad={1.15} h={1.2} seg={4} c="#c9a35a" r={[0, Math.PI / 4, 0]} />
            </group>
          ))}
          <Box p={[0, 3.3, 0]} s={[2.2, 0.35, 1.0]} c="#7a5434" />
        </group>
        <Roundhouse p={[-3.5, HILL_TOP, -2]} r={1.8} face={0.3} />
        <Roundhouse p={[3.8, HILL_TOP, -1]} r={2.0} face={-0.4} />
        <Roundhouse p={[0, HILL_TOP, -5]} r={2.3} face={0} />
        <mesh position={[0, HILL_TOP + 7, -1]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshBasicMaterial color="#000" transparent opacity={0} />
        </mesh>
      </group>
      {/* the village */}
      <Roundhouse p={[-5.8, 0, -3.6]} r={2.2} face={0.9} />
      <Roundhouse p={[5.6, 0, -5]} r={2.5} face={-0.75} wall="#e8d3a6" />
      <Roundhouse p={[0.4, 0, -10.5]} r={2.9} face={0} roof="#cfa04e" shields />
      <Roundhouse p={[-9.5, 0, -11]} r={2.0} face={0.6} />
      <Roundhouse p={[10.2, 0, -12]} r={2.2} face={-0.5} />
      <Roundhouse p={[-1.5, 0, -20]} r={2.0} face={0.1} wall="#e8d3a6" />
      {/* flag pole with the boar standard */}
      <Cyl p={[3.2, 2.2, -8.2]} rt={0.07} rb={0.09} h={4.4} seg={6} c="#6b4a2f" />
      <Box p={[3.9, 4.0, -8.2]} s={[1.3, 0.8, 0.05]} c="#2f6fb2" />
      <Box p={[3.9, 4.0, -8.17]} s={[0.7, 0.36, 0.05]} c="#f2c14e" />
      {/* fire pit */}
      {Array.from({ length: 9 }).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <Rock key={i} p={[Math.cos(a) * 0.75, 0.12, Math.sin(a) * 0.75]} s={0.2} c="#8d9196" />;
      })}
      <Cyl p={[0.1, 0.16, 0]} rt={0.09} rb={0.09} h={1.1} seg={6} c="#5b3b24" r={[0, 0.4, Math.PI / 2]} />
      <Cyl p={[-0.1, 0.2, 0.1]} rt={0.09} rb={0.09} h={1.1} seg={6} c="#6b4429" r={[0, -0.6, Math.PI / 2]} />
      <pointLight position={[0, 1.2, 0]} color="#ff9a3c" intensity={14 * flick} distance={9} decay={2} />
      {/* benches (logs) round the fire */}
      <Cyl p={[-2.6, 0.22, -1.2]} rt={0.22} rb={0.22} h={1.6} seg={7} c="#7a5434" r={[0, 0.6, Math.PI / 2]} />
      <Cyl p={[2.5, 0.22, -1.6]} rt={0.22} rb={0.22} h={1.6} seg={7} c="#7a5434" r={[0, -0.7, Math.PI / 2]} />
      {/* woodpile, barrels, crates */}
      <Barrel p={[-3.4, 0, -2.0]} />
      <Barrel p={[-2.7, 0, -2.6]} />
      <Crate p={[3.4, 0, -3.0]} r={0.3} />
      <Crate p={[4.0, 0, -2.5]} s={0.55} r={0.8} />
      {[0, 1, 2].map((k) => (
        <Cyl key={k} p={[-7.6, 0.2 + k * 0.32, -0.6]} rt={0.16} rb={0.16} h={1.6} seg={6} c={k % 2 ? "#7a5434" : "#8a6038"} r={[Math.PI / 2, 0, 0]} />
      ))}
      {/* market table with coins + a small anvil for minting */}
      <group position={TABLE}>
        <Box p={[0, 0.82, 0]} s={[1.9, 0.12, 0.95]} c="#a8733f" />
        {[-0.8, 0.8].map((x) => [-0.36, 0.36].map((z) => <Box key={`${x}${z}`} p={[x, 0.4, z]} s={[0.1, 0.8, 0.1]} c="#7a5434" />))}
        <Box p={[0.55, 0.98, 0.05]} s={[0.36, 0.2, 0.26]} c="#5d6268" />
        {[
          [-0.45, 0.05, 6],
          [-0.2, -0.12, 4],
          [-0.05, 0.18, 3],
        ].map(([x, z, n], i) => (
          <group key={i} position={[x, 0.89, z]}>
            {Array.from({ length: n }).map((_, k) => (
              <mesh key={k} position={[0, k * 0.022, 0]} castShadow>
                <cylinderGeometry args={[0.075, 0.075, 0.02, 12]} />
                <meshStandardMaterial color="#f2c14e" roughness={0.35} metalness={0.55} />
              </mesh>
            ))}
          </group>
        ))}
      </group>
      {/* cart + amphorae of Italian wine */}
      <group position={CART} rotation={[0, -0.35, 0]}>
        <Box p={[0, 0.78, 0]} s={[2.6, 0.16, 1.4]} c="#9a6436" />
        <Box p={[0, 1.02, 0.66]} s={[2.6, 0.36, 0.08]} c="#8a5a30" />
        <Box p={[0, 1.02, -0.66]} s={[2.6, 0.36, 0.08]} c="#8a5a30" />
        {[-0.75, 0.75].map((z) => (
          <mesh key={z} position={[0.2, 0.5, z * 1.0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.5, 0.5, 0.12, 10]} />
            <Mat c="#6b4429" />
          </mesh>
        ))}
        <Box p={[2.0, 0.72, 0.4]} s={[1.6, 0.08, 0.08]} c="#7a5434" />
        <Box p={[2.0, 0.72, -0.4]} s={[1.6, 0.08, 0.08]} c="#7a5434" />
        {[-0.8, -0.2, 0.4].map((x, i) => (
          <Amphora key={i} p={[x, 0.86, 0.15 * (i % 2 ? 1 : -1)]} r={[0, 0, 0.12]} s={0.95} />
        ))}
      </group>
      {[
        [7.4, 0, 2.6],
        [7.9, 0, 3.1],
        [8.3, 0, 2.4],
        [7.0, 0, 3.4],
      ].map((p, i) => (
        <Amphora key={i} p={p as V3} r={[0, i, (i % 2 ? 1 : -1) * 0.08]} />
      ))}
      <Crate p={[8.8, 0, 3.4]} s={0.6} r={0.4} />
      {/* standing stones */}
      {Array.from({ length: 7 }).map((_, i) => {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const h = 2.0 + ((i * 5) % 3) * 0.35;
        return (
          <Box
            key={i}
            p={[STONES_C[0] + Math.cos(a) * 3.2, h / 2, STONES_C[2] + Math.sin(a) * 3.2]}
            s={[0.8, h, 0.55]}
            c={i % 2 ? "#a9adb3" : "#9da2a8"}
            r={[0.04 * (i % 3), -a, 0.05 * ((i % 2) * 2 - 1)]}
          />
        );
      })}
      <Rock p={[STONES_C[0], 0.25, STONES_C[2]]} s={0.7} c="#b5b8bd" sc={[1.4, 0.5, 1]} />
      {/* field */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[FIELD_C[0], 0.02, FIELD_C[2]]} receiveShadow>
        <planeGeometry args={[9, 7]} />
        <meshStandardMaterial color="#b8864f" roughness={1} />
      </mesh>
      {Array.from({ length: 6 }).map((_, row) =>
        Array.from({ length: 11 }).map((__, k) => (
          <Cone key={`${row}-${k}`} p={[FIELD_C[0] - 4 + k * 0.8, 0.35, FIELD_C[2] - 2.6 + row * 1.0]} rad={0.2} h={0.7} seg={5} c={row % 2 ? "#e8c45a" : "#f0cf63"} />
        )),
      )}
      {/* fence along the field */}
      {Array.from({ length: 12 }).map((_, k) => (
        <Box key={k} p={[FIELD_C[0] - 4.6 + k * 0.84, 0.45, FIELD_C[2] + 3.8]} s={[0.12, 0.9, 0.12]} c="#8a6038" />
      ))}
      <Box p={[FIELD_C[0], 0.62, FIELD_C[2] + 3.8]} s={[9.4, 0.08, 0.06]} c="#8a6038" />
      <Box p={[FIELD_C[0], 0.32, FIELD_C[2] + 3.8]} s={[9.4, 0.08, 0.06]} c="#8a6038" />
      {/* trees, rocks, grass */}
      {trees.map((tr, i) => (tr.kind === 0 ? <Pine key={i} p={tr.p} s={tr.s} c={i % 3 ? "#3f7f55" : "#4b8f5f"} /> : <Oak key={i} p={tr.p} s={tr.s} />))}
      <Rock p={[-10, 0.3, 4]} s={0.6} />
      <Rock p={[9, 0.25, 6]} s={0.5} />
      <Rock p={[-16, 0.3, -14]} s={0.9} />
      {tufts.map((p, i) => (
        <Cone key={i} p={p} rad={0.1} h={0.28} seg={4} c={i % 2 ? "#6fa64b" : "#7cb556"} />
      ))}
      {/* puppet shadows */}
      {shadows.map((s, i) => (
        <mesh key={`sh${i}`} rotation={[-Math.PI / 2, 0, 0]} position={[s.x + 0.12, 0.04, s.z - 0.05]}>
          <planeGeometry args={[s.r * 2.2, s.r * 1.4]} />
          <meshBasicMaterial map={sh} transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};
