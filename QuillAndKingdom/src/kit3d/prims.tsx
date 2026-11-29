// kit3d — low-poly, flat-shaded building blocks for the 2.5D story sets (three.js inside Remotion).
// Units are metres, y is up. Every mesh casts and receives sun shadows.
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

export const Mat: React.FC<{ c: string; rough?: number; metal?: number; emissive?: string; ei?: number; side?: THREE.Side; opacity?: number }> = ({
  c,
  rough = 0.95,
  metal = 0,
  emissive = "#000",
  ei = 0,
  side,
  opacity,
}) => (
  <meshStandardMaterial color={c} roughness={rough} metalness={metal} flatShading emissive={emissive} emissiveIntensity={ei} side={side} transparent={opacity !== undefined} opacity={opacity ?? 1} />
);

type P = { p: V3; c: string; r?: V3; shadow?: boolean };

export const Box: React.FC<P & { s: V3 }> = ({ p, s, c, r = [0, 0, 0], shadow = true }) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <boxGeometry args={s} />
    <Mat c={c} />
  </mesh>
);

export const Cyl: React.FC<P & { rt: number; rb: number; h: number; seg?: number; open?: boolean; side?: THREE.Side }> = ({ p, rt, rb, h, seg = 8, c, r = [0, 0, 0], open, side, shadow = true }) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <cylinderGeometry args={[rt, rb, h, seg, 1, open]} />
    <Mat c={c} side={side} />
  </mesh>
);

export const Cone: React.FC<P & { rad: number; h: number; seg?: number }> = ({ p, rad, h, seg = 8, c, r = [0, 0, 0], shadow = true }) => (
  <mesh position={p} rotation={r} castShadow={shadow} receiveShadow>
    <coneGeometry args={[rad, h, seg]} />
    <Mat c={c} />
  </mesh>
);

export const Dome: React.FC<P & { rad: number; seg?: number; sy?: number }> = ({ p, rad, seg = 10, c, r = [0, 0, 0], sy = 1 }) => (
  <mesh position={p} rotation={r} scale={[1, sy, 1]} castShadow receiveShadow>
    <sphereGeometry args={[rad, seg, Math.max(3, Math.round(seg / 2)), 0, Math.PI * 2, 0, Math.PI / 2]} />
    <Mat c={c} />
  </mesh>
);

export const Ball: React.FC<P & { rad: number; detail?: number; sc?: V3 }> = ({ p, rad, c, r = [0, 0, 0], detail = 0, sc = [1, 1, 1] }) => (
  <mesh position={p} rotation={r} scale={sc} castShadow receiveShadow>
    <icosahedronGeometry args={[rad, detail]} />
    <Mat c={c} />
  </mesh>
);

export const Rock: React.FC<{ p: V3; s: number; c?: string; r?: V3; sc?: V3 }> = ({ p, s, c = "#9aa0a6", r = [0, 0, 0], sc = [1, 0.7, 1] }) => (
  <mesh position={p} rotation={r} scale={[s * sc[0], s * sc[1], s * sc[2]]} castShadow receiveShadow>
    <dodecahedronGeometry args={[1, 0]} />
    <Mat c={c} />
  </mesh>
);

// Flat ground patch (circle or rectangle) lying on y = h
export const Patch: React.FC<{ p: V3; c: string; w?: number; d?: number; rad?: number; rot?: number; seg?: number; rough?: number; metal?: number }> = ({ p, c, w, d, rad, rot = 0, seg = 16, rough = 1, metal = 0 }) => (
  <mesh rotation={[-Math.PI / 2, 0, rot]} position={p} receiveShadow>
    {rad ? <circleGeometry args={[rad, seg]} /> : <planeGeometry args={[w ?? 1, d ?? 1]} />}
    <meshStandardMaterial color={c} roughness={rough} metalness={metal} />
  </mesh>
);

export const Pine: React.FC<{ p: V3; s: number; c?: string; snow?: boolean }> = ({ p, s, c = "#3f7f55", snow }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.4, 0]} rt={0.12} rb={0.16} h={0.8} seg={6} c="#6b4a2f" />
    <Cone p={[0, 1.4, 0]} rad={1.0} h={1.6} seg={7} c={c} />
    <Cone p={[0, 2.25, 0]} rad={0.75} h={1.3} seg={7} c={c} />
    <Cone p={[0, 2.95, 0]} rad={0.48} h={1.0} seg={7} c={snow ? "#f2f6fa" : c} />
  </group>
);

export const Oak: React.FC<{ p: V3; s: number; c?: string }> = ({ p, s, c = "#5f9e4e" }) => (
  <group position={p} scale={s}>
    <Cyl p={[0, 0.7, 0]} rt={0.16} rb={0.24} h={1.4} seg={6} c="#6b4a2f" />
    <Ball p={[0, 2.0, 0]} rad={1} sc={[1.2, 1.0, 1.2]} c={c} />
  </group>
);

// Scattered grass tufts (cheap: one geometry, many meshes)
export const Tufts: React.FC<{ seed: number; n: number; area: [number, number, number, number]; c?: [string, string]; avoid?: (x: number, z: number) => boolean }> = ({
  seed,
  n,
  area,
  c = ["#6fa64b", "#7cb556"],
  avoid,
}) => {
  const pts = useMemo(() => {
    const r = rng(seed);
    const out: V3[] = [];
    for (let i = 0; i < n * 2 && out.length < n; i++) {
      const x = area[0] + r() * (area[1] - area[0]);
      const z = area[2] + r() * (area[3] - area[2]);
      if (avoid?.(x, z)) continue;
      out.push([x, 0.1, z]);
    }
    return out;
  }, [seed, n, area, avoid]);
  return (
    <group>
      {pts.map((p, i) => (
        <Cone key={i} p={p} rad={0.1} h={0.28} seg={4} c={c[i % 2]} shadow={false} />
      ))}
    </group>
  );
};

// Soft shadow decal under a 2D puppet / horse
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

export type Spot = { x: number; z: number; r: number; y?: number; long?: number };
export const Shadows: React.FC<{ spots: Spot[] }> = ({ spots }) => {
  const tex = useShadowTex();
  return (
    <group>
      {spots.map((s, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[s.x + 0.12, (s.y ?? 0) + 0.07, s.z - 0.05]}>
          <planeGeometry args={[s.r * 2.2 * (s.long ?? 1), s.r * 1.4]} />
          <meshBasicMaterial map={tex} transparent depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

// Lathe vessel (pots, jars, amphorae): profile [radius, height] pairs
export const Vessel: React.FC<{ p: V3; prof: [number, number][]; c: string; seg?: number; s?: number; r?: V3 }> = ({ p, prof, c, seg = 8, s = 1, r = [0, 0, 0] }) => {
  const geo = useMemo(() => new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), seg), [prof, seg]);
  return (
    <mesh geometry={geo} position={p} rotation={r} scale={s} castShadow receiveShadow>
      <Mat c={c} />
    </mesh>
  );
};
