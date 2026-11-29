// 06 Mongol Empire — low-poly sets (kit3d). Metres, y up; the camera usually looks towards -z.
import React, { useEffect, useMemo, useState } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { continueRender, delayRender, staticFile } from "remotion";
import { Ball, Box, Cone, Cyl, Dome, Mat, Oak, Patch, Pine, Rock, Tufts, V3, rng } from "../../kit3d/prims";

// ---------- pieces ----------
export const Ger: React.FC<{ p: V3; r?: number; face?: number; snow?: boolean; door?: string; felt?: string }> = ({ p, r = 2.4, face = 0, snow, door = "#d9542c", felt = "#f4efe3" }) => (
  <group position={p} rotation={[0, face, 0]}>
    <Cyl p={[0, 0.75, 0]} rt={r} rb={r} h={1.5} seg={14} c={felt} />
    {[0.42, 1.12].map((y) => (
      <Cyl key={y} p={[0, y, 0]} rt={r + 0.02} rb={r + 0.02} h={0.09} seg={14} c="#8a6a4a" />
    ))}
    <Cone p={[0, 1.95, 0]} rad={r + 0.12} h={0.95} seg={14} c={snow ? "#f7fafc" : "#ece5d6"} />
    <Cyl p={[0, 1.52, 0]} rt={r + 0.13} rb={r + 0.13} h={0.12} seg={14} c="#3d6fb0" />
    <Cyl p={[0, 2.38, 0]} rt={0.42} rb={0.48} h={0.14} seg={10} c="#8a6a4a" />
    <Box p={[0, 0.66, r - 0.02]} s={[0.9, 1.3, 0.14]} c={door} />
    <Box p={[0, 0.66, r + 0.03]} s={[0.66, 1.04, 0.06]} c="#e8a23a" />
    <Box p={[0, 1.36, r]} s={[1.1, 0.12, 0.16]} c="#3d6fb0" />
  </group>
);

export const OxCart: React.FC<{ p: V3; face?: number; load?: boolean }> = ({ p, face = 0, load = true }) => (
  <group position={p} rotation={[0, face, 0]}>
    <Box p={[0, 0.9, 0]} s={[2.6, 0.14, 1.5]} c="#9a6436" />
    {[-0.8, 0.8].map((z) => (
      <mesh key={z} position={[0, 0.72, z]} rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.12, 12]} />
        <Mat c="#6b4429" />
      </mesh>
    ))}
    <Box p={[2.0, 0.8, 0.35]} s={[1.8, 0.09, 0.09]} c="#7a5434" />
    <Box p={[2.0, 0.8, -0.35]} s={[1.8, 0.09, 0.09]} c="#7a5434" />
    {load && (
      <>
        <Cyl p={[-0.5, 1.35, 0]} rt={0.45} rb={0.45} h={1.3} seg={9} c="#efe8d8" r={[Math.PI / 2, 0, 0]} />
        <Cyl p={[0.5, 1.3, 0]} rt={0.4} rb={0.4} h={1.3} seg={9} c="#e6dcc6" r={[Math.PI / 2, 0, 0]} />
        <Box p={[0, 1.85, 0]} s={[1.6, 0.3, 0.9]} c="#d9542c" />
      </>
    )}
  </group>
);

const HitchLine: React.FC<{ p: V3; len: number; face?: number }> = ({ p, len, face = 0 }) => (
  <group position={p} rotation={[0, face, 0]}>
    {[-len / 2, len / 2].map((x) => (
      <Cyl key={x} p={[x, 0.7, 0]} rt={0.06} rb={0.08} h={1.4} seg={6} c="#6b4429" />
    ))}
    <Box p={[0, 1.25, 0]} s={[len, 0.04, 0.04]} c="#3b2a1e" />
  </group>
);

// ---------- STEPPE (summer / winter), with or without a camp ----------
export const STEPPE_FIRE: V3 = [0, 0, 1.5];
export const Steppe: React.FC<{ winter?: boolean; camp?: boolean; night?: boolean; banners?: string }> = ({ winter, camp = true, banners }) => {
  const grass = winter ? "#eef3f6" : "#a9c66a";
  const r = useMemo(() => rng(11), []);
  const hills = useMemo(() => Array.from({ length: 14 }).map(() => ({ x: (r() - 0.5) * 220, z: -50 - r() * 90, s: 18 + r() * 26, h: 3 + r() * 6 })), [r]);
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={260} seg={48} c={grass} />
      {hills.map((h, i) => (
        <Ball key={i} p={[h.x, -h.h * 0.2, h.z]} rad={1} detail={1} sc={[h.s, h.h, h.s * 0.6]} c={winter ? (i % 2 ? "#f4f7fa" : "#e6edf2") : i % 2 ? "#9dbd60" : "#b3cd78"} />
      ))}
      {!winter && <Tufts seed={4} n={420} area={[-40, 40, -40, 22]} c={["#8db255", "#c2d47e"]} avoid={(x, z) => Math.hypot(x, z - 1.5) < 3} />}
      {winter && <Tufts seed={4} n={160} area={[-40, 40, -40, 22]} c={["#c9d6de", "#dfe7ec"]} />}
      {camp && (
        <>
          <Patch p={[0, 0.02, 1.5]} rad={2.6} seg={12} c={winter ? "#d7dee3" : "#c8b27f"} />
          {Array.from({ length: 8 }).map((_, i) => {
            const a = (i / 8) * Math.PI * 2;
            return <Rock key={i} p={[Math.cos(a) * 0.6, 0.1, 1.5 + Math.sin(a) * 0.6]} s={0.17} c="#8d9196" />;
          })}
          <Ger p={[-6, 0, -4]} face={0.5} snow={winter} />
          <Ger p={[1, 0, -8]} r={2.8} face={0} snow={winter} />
          <Ger p={[7.5, 0, -4.5]} face={-0.5} snow={winter} />
          <Ger p={[-12, 0, -10]} r={2.2} face={0.4} snow={winter} />
          <Ger p={[12, 0, -12]} r={2.3} face={-0.3} snow={winter} />
          <OxCart p={[-5.5, 0, 2.5]} face={0.3} />
          <OxCart p={[9, 0, 0.5]} face={-0.6} load={false} />
          <HitchLine p={[4.5, 0, 4.5]} len={4} face={-0.2} />
          {[0, 1, 2].map((k) => (
            <Box key={k} p={[-2.8 + k * 0.52, 0.35, -2.4]} s={[0.45, 0.7, 0.45]} c={k % 2 ? "#b07f4a" : "#9a6a3c"} />
          ))}
          {banners &&
            [[-3.6, -1.2], [3.8, -1.6], [-9, -6], [10, -7.5]].map(([x, z], i) => (
              <group key={i} position={[x, 0, z]}>
                <Cyl p={[0, 2.2, 0]} rt={0.06} rb={0.08} h={4.4} seg={6} c="#4a3426" />
                <Box p={[0.62, 3.75, 0]} s={[1.2, 0.9, 0.04]} c={banners} />
                <Cone p={[0, 4.55, 0]} rad={0.12} h={0.35} seg={6} c="#c99a2e" />
              </group>
            ))}
        </>
      )}
    </group>
  );
};

// ---------- KHWARAZM PALACE COURTYARD (intact / burned) ----------
export const THRONE: V3 = [0, 1.2, -6.5];
export const Palace: React.FC<{ burned?: boolean }> = ({ burned }) => {
  const g = (c: string, b: string) => (burned ? b : c);
  const tile = g("#e9d3a6", "#a88f74");
  const wall = g("#e6c995", "#9a8068");
  const blue = g("#2fa4b5", "#5f8288");
  const deep = g("#1f6f9a", "#4a5c62");
  const gold = g("#f2c14e", "#9a8458");
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={200} seg={32} c={g("#dcc08a", "#8f7a64")} />
      <Patch p={[0, 0.01, -2]} w={22} d={20} c={tile} />
      {/* pool */}
      {!burned && <Patch p={[0, 0.03, 1.5]} w={4} d={7} c="#5fb4e0" rough={0.3} metal={0.1} />}
      <Box p={[0, 0.12, 1.5]} s={[4.6, 0.24, 7.6]} c={g("#d9bd86", "#8a7866")} />
      {!burned && <Patch p={[0, 0.25, 1.5]} w={4} d={7} c="#5fb4e0" rough={0.3} metal={0.1} />}
      {/* back wall with the great iwan */}
      <Box p={[0, 4, -10]} s={[24, 8, 1.2]} c={wall} />
      <Box p={[0, 6.2, -9.3]} s={[8.4, 12.4, 1.4]} c={blue} />
      <Box p={[0, 4.4, -8.6]} s={[5, 8.8, 0.3]} c={deep} />
      <Cyl p={[0, 8.8, -8.6]} rt={2.5} rb={2.5} h={0.32} seg={14} c={deep} r={[Math.PI / 2, 0, 0]} />
      <Box p={[0, 12.6, -9.3]} s={[8.8, 0.6, 1.6]} c={gold} />
      {/* minarets */}
      {[-6.8, 6.8].map((x) => (
        <group key={x} position={[x, 0, -9.4]}>
          <Cyl p={[0, 7, 0]} rt={0.75} rb={0.95} h={14} seg={10} c={g("#e0c08a", "#94806a")} />
          {[4, 8, 11].map((y) => (
            <Cyl key={y} p={[0, y, 0]} rt={1.0} rb={1.0} h={0.4} seg={10} c={blue} />
          ))}
          <Cyl p={[0, 14.4, 0]} rt={1.15} rb={0.9} h={0.8} seg={10} c={g("#e0c08a", "#94806a")} />
          {!burned && <Cone p={[0, 15.6, 0]} rad={0.8} h={1.8} seg={10} c={blue} />}
        </group>
      ))}
      {/* domes behind */}
      {!burned ? (
        <>
          <Cyl p={[-3.5, 9, -13]} rt={3} rb={3} h={2} seg={14} c={wall} />
          <Dome p={[-3.5, 10, -13]} rad={3} seg={14} sy={1.15} c={blue} />
          <Cyl p={[5, 8, -14]} rt={2.4} rb={2.4} h={2} seg={14} c={wall} />
          <Dome p={[5, 9, -14]} rad={2.4} seg={14} sy={1.15} c={blue} />
        </>
      ) : (
        <>
          <Cyl p={[-3.5, 9, -13]} rt={3} rb={3} h={2} seg={14} c={wall} />
          <Rock p={[-3.5, 10.4, -13]} s={2.2} c="#7a6d60" />
          <Rock p={[5, 8.8, -14]} s={1.8} c="#7a6d60" />
        </>
      )}
      {/* side arcades */}
      {[-1, 1].map((s) => (
        <group key={s}>
          <Box p={[s * 11, 2.6, -2]} s={[1.2, 5.2, 18]} c={wall} />
          {Array.from({ length: 6 }).map((_, i) => (
            <group key={i}>
              <Cyl p={[s * 9.6, 1.6, -9 + i * 2.8]} rt={0.24} rb={0.28} h={3.2} seg={8} c={g("#f2e2c0", "#a8957e")} />
              <Box p={[s * 9.6, 3.4, -9 + i * 2.8]} s={[0.7, 0.4, 0.7]} c={blue} />
            </group>
          ))}
          <Box p={[s * 10.2, 3.8, -2]} s={[1.8, 0.5, 18]} c={g("#d9b980", "#8a7660")} />
        </group>
      ))}
      {/* throne dais + throne + carpet */}
      <Box p={[0, 0.3, -6.4]} s={[6, 0.6, 3]} c={g("#f4e6c8", "#a39280")} />
      <Box p={[0, 0.7, -6.6]} s={[4.4, 0.2, 2.2]} c={g("#c8302c", "#7a5a4e")} />
      {!burned && (
        <group position={[0, 0.8, -7.1]}>
          <Box p={[0, 0.45, 0]} s={[1.6, 0.9, 1.0]} c={gold} />
          <Box p={[0, 1.4, -0.42]} s={[1.54, 1.9, 0.18]} c={gold} />
          <Box p={[0, 0.96, 0.06]} s={[1.3, 0.14, 0.72]} c="#c8302c" />
        </group>
      )}
      <Patch p={[0, 0.04, -2.5]} w={3} d={6} c={g("#b8342e", "#6f5246")} />
      {/* palms + planters */}
      {[-7, 7].map((x) =>
        [-3, 3].map((z) => (
          <group key={`${x}${z}`} position={[x, 0, z]}>
            <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 1.2]} c={g("#2fa4b5", "#6f8286")} />
            <Cyl p={[0, 2.4, 0]} rt={0.14} rb={0.2} h={3.6} seg={6} c={g("#8a6a44", "#6a5644")} />
            {!burned &&
              Array.from({ length: 6 }).map((_, i) => (
                <Box key={i} p={[Math.cos(i) * 0.9, 4.1, Math.sin(i) * 0.9]} s={[2.0, 0.08, 0.5]} c="#4f9a45" r={[0, -i, -0.45]} />
              ))}
          </group>
        )),
      )}
      {burned && [[-4, 0.3, 2], [5, 0.3, -1], [-8, 0.3, -6], [3, 0.3, 5]].map((p, i) => <Rock key={i} p={p as V3} s={0.9} c="#776a5e" />)}
    </group>
  );
};

// ---------- CASPIAN ROCK ----------
export const Isle: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={300} seg={48} c="#4f7fa3" rough={0.4} metal={0.15} />
    <Rock p={[0, 0.2, 0]} s={3.2} c="#8a8278" sc={[1.4, 0.35, 1.1]} />
    <Rock p={[-2, 0.5, -1]} s={1.6} c="#7a7268" sc={[1, 0.6, 1]} />
    <Rock p={[2.4, 0.3, 0.8]} s={1.1} c="#958d82" />
    <Rock p={[30, 0.1, -60]} s={6} c="#6f6a64" sc={[2, 0.3, 1]} />
  </group>
);

// ---------- GER INTERIOR ----------
export const GerInside: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={4.6} seg={16} c="#9c6b45" />
    <Patch p={[0, 0.02, 0.5]} w={4} d={3} c="#b8342e" />
    <Patch p={[0, 0.03, 0.5]} w={3.2} d={2.2} c="#e8a23a" />
    <Patch p={[0, 0.04, 0.5]} w={2.6} d={1.6} c="#2f5fa8" />
    <mesh position={[0, 1.0, 0]}>
      <cylinderGeometry args={[4.6, 4.6, 2.0, 18, 1, true]} />
      <meshStandardMaterial color="#efe3c8" roughness={1} side={THREE.BackSide} flatShading />
    </mesh>
    {/* lattice wall (khana) */}
    {Array.from({ length: 36 }).map((_, i) => {
      const a = (i / 36) * Math.PI * 2;
      return <Box key={i} p={[Math.cos(a) * 4.5, 1.0, Math.sin(a) * 4.5]} s={[0.06, 2.4, 0.06]} c="#c0623a" r={[i % 2 ? 0.6 : -0.6, -a, 0]} shadow={false} />;
    })}
    {/* roof poles + crown */}
    {Array.from({ length: 28 }).map((_, i) => {
      const a = (i / 28) * Math.PI * 2;
      const r0 = 4.5;
      const r1 = 0.7;
      const mx = ((r0 + r1) / 2) * Math.cos(a);
      const mz = ((r0 + r1) / 2) * Math.sin(a);
      const len = Math.hypot(r0 - r1, 1.4);
      return <Box key={i} p={[mx, 2.7, mz]} s={[len, 0.07, 0.07]} c="#d9542c" r={[0, -a, Math.atan2(1.4, r0 - r1)]} shadow={false} />;
    })}
    <mesh position={[0, 3.42, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[0.72, 0.1, 6, 16]} />
      <Mat c="#d9542c" />
    </mesh>
    <mesh position={[0, 3.6, 0]}>
      <coneGeometry args={[5.2, 1.6, 18, 1, true]} />
      <meshStandardMaterial color="#e9dcc0" roughness={1} side={THREE.BackSide} flatShading />
    </mesh>
    {/* stove + pipe */}
    <Box p={[0, 0.45, -0.6]} s={[0.9, 0.9, 0.9]} c="#3d3936" />
    <Cyl p={[0, 2.2, -0.6]} rt={0.1} rb={0.1} h={2.8} seg={8} c="#4a4542" />
    {/* painted chests + bed */}
    {[-1.4, 0, 1.4].map((x, i) => (
      <group key={x} position={[x, 0, -3.8]}>
        <Box p={[0, 0.45, 0]} s={[1.2, 0.9, 0.6]} c={i === 1 ? "#d9542c" : "#e8a23a"} />
        <Box p={[0, 0.5, 0.31]} s={[0.8, 0.4, 0.02]} c="#2f5fa8" />
      </group>
    ))}
    <group position={[-3.2, 0, -1]} rotation={[0, 0.9, 0]}>
      <Box p={[0, 0.35, 0]} s={[1.9, 0.5, 1]} c="#d9542c" />
      <Box p={[0, 0.65, 0]} s={[1.8, 0.2, 0.9]} c="#f0e2c4" />
    </group>
  </group>
);

// ---------- GREAT WALL on a ridge ----------
const ridgeY = (x: number) => 9 * Math.sqrt(Math.max(0, 1 - (x / 46) ** 2));
export const GreatWall: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} rad={260} seg={40} c="#8fb35a" />
    <Ball p={[0, -1.2, -16]} rad={1} detail={2} sc={[48, 10, 9]} c="#7fa850" />
    <Ball p={[-50, -3, -40]} rad={1} detail={1} sc={[40, 16, 14]} c="#6f9a48" />
    <Ball p={[55, -3, -46]} rad={1} detail={1} sc={[44, 18, 16]} c="#6f9a48" />
    {Array.from({ length: 46 }).map((_, i) => {
      const x = -40 + i * 1.8;
      const y = ridgeY(x);
      const ang = Math.atan((ridgeY(x + 0.9) - ridgeY(x - 0.9)) / 1.8);
      return (
        <group key={i} position={[x, y - 1.2, -16 + Math.sin(i * 0.3) * 0.4]} rotation={[0, 0, ang]}>
          <Box p={[0, 1.2, 0]} s={[1.9, 2.4, 1.6]} c="#b8ad9a" />
          {[-0.6, 0.6].map((zz) => [-0.55, 0.15].map((xx) => <Box key={`${zz}${xx}`} p={[xx, 2.6, zz]} s={[0.4, 0.4, 0.2]} c="#a69c8a" />))}
        </group>
      );
    })}
    {[-32, -14, 4, 22, 36].map((x) => (
      <group key={x} position={[x, ridgeY(x) - 1, -16]}>
        <Box p={[0, 2.4, 0]} s={[3.2, 4.8, 3.2]} c="#c2b8a4" />
        <Box p={[0, 4.4, 1.62]} s={[0.8, 1.0, 0.04]} c="#4a4038" />
        {[-1.2, 0, 1.2].map((xx) => [-1.4, 1.4].map((zz) => <Box key={`${xx}${zz}`} p={[xx, 5.1, zz]} s={[0.5, 0.6, 0.3]} c="#ada290" />))}
      </group>
    ))}
    {Array.from({ length: 30 }).map((_, i) => (
      <Pine key={i} p={[-50 + i * 3.6, 0, 4 + Math.sin(i * 1.7) * 6]} s={1 + (i % 3) * 0.25} c={i % 2 ? "#3f7f55" : "#4b8f5f"} />
    ))}
  </group>
);

// ---------- OCEAN + COLUMBUS'S SHIP ----------
export const Ocean: React.FC<{ t: number }> = ({ t }) => {
  const roll = Math.sin(t * 1.1) * 0.05;
  const heave = Math.sin(t * 1.4) * 0.15;
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={400} seg={48} c="#3f86c4" rough={0.35} metal={0.15} />
      {Array.from({ length: 40 }).map((_, i) => {
        const x = ((i * 37) % 90) - 45;
        const z = -((i * 53) % 80) + 10;
        return <Box key={i} p={[x + Math.sin(t + i) * 0.4, 0.03, z]} s={[1.6, 0.04, 0.16]} c="#d8eefb" shadow={false} />;
      })}
      <group position={[0, heave, 0]} rotation={[roll, -0.35, roll * 0.5]}>
        <Box p={[0, 0.9, 0]} s={[9, 1.8, 3]} c="#8a5a33" />
        <Box p={[4.6, 1.3, 0]} s={[1.6, 1.4, 2.4]} c="#7a4e2c" r={[0, 0, 0.35]} />
        <Box p={[-3.8, 2.4, 0]} s={[2.6, 1.6, 3.0]} c="#9a6a3c" />
        <Box p={[0, 1.85, 0]} s={[9, 0.12, 3.1]} c="#c99a5b" />
        {[
          [-1.5, 8, 3.2],
          [1.8, 9.5, 3.8],
          [4.6, 6, 2.4],
        ].map(([x, h, w], i) => (
          <group key={i}>
            <Cyl p={[x, 1.8 + h / 2, 0]} rt={0.1} rb={0.14} h={h} seg={6} c="#6b4429" />
            <Box p={[x, 1.8 + h * 0.62, 0.15]} s={[0.08, h * 0.5, w]} c="#f4efe3" />
            <Box p={[x + 0.06, 1.8 + h * 0.62, 0.15]} s={[0.04, h * 0.32, 0.4]} c="#c8302c" />
            <Box p={[x + 0.06, 1.8 + h * 0.66, 0.15]} s={[0.04, 0.4, w * 0.6]} c="#c8302c" />
          </group>
        ))}
      </group>
    </group>
  );
};

// ---------- GRAVE MOUNTAIN (Burkhan Khaldun) ----------
export const GraveMountain: React.FC = () => {
  const r = useMemo(() => rng(23), []);
  const trees = useMemo(() => Array.from({ length: 90 }).map(() => ({ a: r() * Math.PI * 2, d: 6 + r() * 30, s: 0.9 + r() * 0.9 })), [r]);
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={260} seg={40} c="#7c9f58" />
      <Cone p={[0, 13, -40]} rad={36} h={26} seg={9} c="#5f8a4a" />
      <Cone p={[-34, 9, -52]} rad={26} h={18} seg={8} c="#557f44" />
      <Cone p={[36, 10, -56]} rad={28} h={20} seg={8} c="#557f44" />
      {trees.map((tr, i) => (
        <Pine key={i} p={[Math.cos(tr.a) * tr.d, 0, -14 + Math.sin(tr.a) * tr.d * 0.5]} s={tr.s} c={i % 2 ? "#2f6b48" : "#3a7a52"} />
      ))}
      <Ball p={[0, -0.4, -4]} rad={1} detail={1} sc={[2.6, 1.1, 2]} c="#6f8f4c" />
    </group>
  );
};

// ---------- GLOBE ----------
// Rough outlines (lon, lat). The empire is the c.1279 extent, approximate — enough to read the scale on a globe.
export const EMPIRE: [number, number][] = [
  [129, 42], [135, 48], [140, 53], [130, 55], [118, 56], [105, 56], [95, 55], [85, 56], [75, 57], [65, 57], [58, 58], [50, 59], [42, 58], [35, 56], [30, 53], [26, 50], [28, 47], [30, 46], [33, 45.5], [37, 45], [40, 44], [42, 42], [40, 40], [36, 38], [36, 37], [38, 36], [40, 35], [42, 33], [44, 31], [47, 30], [50, 28], [54, 26.5], [57, 25.5], [61, 25], [63, 27], [66, 29], [69, 31], [72, 33], [75, 34], [78, 32], [80, 30], [85, 28], [89, 27.5], [92, 27], [97, 27], [98, 24], [100, 22], [103, 22], [106, 21.5], [108, 21], [110, 20.2], [111, 21.5], [114, 22.2], [117, 23.5], [120, 26], [121.5, 29], [122, 31], [121, 33], [120, 35], [121, 37], [122, 39], [124, 40], [126, 37], [127, 34.8], [129, 35], [129.5, 37], [129.5, 40], [129, 42],
];
export const AFRICA: [number, number][] = [
  [-17, 15], [-17, 21], [-13, 27], [-10, 30], [-6, 35.8], [10, 37], [11, 33], [20, 32], [25, 31.5], [32, 31.3], [34, 28], [37, 22], [39, 16], [43, 12], [51, 12], [51, 10], [47, 5], [41, -2], [40, -10], [40, -16], [35, -24], [33, -27], [27, -34], [20, -35], [18, -32], [15, -27], [12, -17], [13, -11], [9, -1], [9, 4], [5, 6], [-1, 5], [-7, 4.5], [-11, 7], [-15, 11], [-17, 15],
];
export const PLAGUE: [number, number][] = [
  [76, 42.5], [68, 43], [58, 45], [48, 46.5], [40, 45.5], [35, 45], [28, 41], [20, 40], [14, 41], [10, 44], [4, 46], [0, 48], [-4, 52],
];

const useTex = (url: string) => {
  const [handle] = useState(() => delayRender(`texture ${url}`));
  const [loaded, setLoaded] = useState(false);
  const tex = useMemo(() => {
    const t = new THREE.TextureLoader().load(
      url,
      () => setLoaded(true),
      undefined,
      () => setLoaded(true),
    );
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [url]);
  // @remotion/three only redraws on frame changes: draw once more with the uploaded image, then release the frame
  const advance = useThree((st) => st.advance);
  useEffect(() => {
    if (!loaded) return;
    tex.needsUpdate = true;
    advance(performance.now());
    requestAnimationFrame(() => {
      advance(performance.now());
      requestAnimationFrame(() => continueRender(handle));
    });
  }, [loaded, handle, advance, tex]);
  return tex;
};

// empire: 0..1 reveal (spreads out from Mongolia); africa: 0..1 opacity; plague: 0..1 along its route
export const Globe: React.FC<{ spin: number; empire?: number; africa?: number; plague?: number; radius?: number }> = ({ spin, empire = 0, africa = 0, plague = 0, radius = 6 }) => {
  const earth = useTex(staticFile("maps/earth-4k.jpg"));
  const over = useMemo(() => {
    const cv = document.createElement("canvas");
    cv.width = 2048;
    cv.height = 1024;
    const g = cv.getContext("2d")!;
    const P = (lon: number, lat: number) => [((lon + 180) / 360) * 2048, ((90 - lat) / 180) * 1024] as const;
    const poly = (pts: [number, number][]) => {
      g.beginPath();
      pts.forEach(([lo, la], i) => (i ? g.lineTo(...P(lo, la)) : g.moveTo(...P(lo, la))));
      g.closePath();
    };
    if (empire > 0) {
      g.save();
      const [cx, cy] = P(103, 47);
      g.beginPath();
      g.arc(cx, cy, empire * 420, 0, Math.PI * 2);
      g.clip();
      poly(EMPIRE);
      g.fillStyle = "rgba(220,40,36,0.78)";
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = "#fff3c4";
      g.stroke();
      g.restore();
    }
    if (africa > 0) {
      poly(AFRICA);
      g.fillStyle = `rgba(247,189,47,${0.7 * africa})`;
      g.fill();
      g.lineWidth = 3;
      g.strokeStyle = `rgba(255,255,255,${africa})`;
      g.stroke();
    }
    if (plague > 0) {
      const n = Math.max(1, Math.floor(plague * (PLAGUE.length - 1)));
      for (let i = 0; i <= n; i++) {
        const [x, y] = P(...PLAGUE[i]);
        const gr = g.createRadialGradient(x, y, 2, x, y, 46);
        gr.addColorStop(0, "rgba(20,16,24,0.85)");
        gr.addColorStop(1, "rgba(20,16,24,0)");
        g.fillStyle = gr;
        g.beginPath();
        g.arc(x, y, 46, 0, Math.PI * 2);
        g.fill();
      }
    }
    const t = new THREE.CanvasTexture(cv);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, [empire, africa, plague]);
  return (
    <group rotation={[0.35, spin, 0]}>
      <mesh>
        <sphereGeometry args={[radius, 64, 48]} />
        <meshStandardMaterial map={earth} roughness={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius * 1.003, 64, 48]} />
        <meshStandardMaterial map={over} transparent roughness={0.9} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius * 1.06, 48, 32]} />
        <meshBasicMaterial color="#8fd0ff" transparent opacity={0.12} side={THREE.BackSide} />
      </mesh>
    </group>
  );
};
// Globe rotation that brings longitude `lon` to face the camera (+z)
export const faceLon = (lon: number) => -((lon + 90) * Math.PI) / 180;


// ---------- CHINESE SCRIBE'S STUDY (interior) ----------
export const DESK: V3 = [0, 0, -1.2];
export const Study: React.FC<{ dusty?: boolean }> = ({ dusty }) => (
  <group>
    <Patch p={[0, 0, 0]} w={12} d={10} c="#9a6a3c" />
    {[-4, -2, 0, 2, 4].map((x) => (
      <Box key={x} p={[x, 0.012, 0]} s={[0.04, 0.02, 10]} c="#865a32" shadow={false} />
    ))}
    <Box p={[0, 2.2, -4.9]} s={[12, 4.4, 0.2]} c="#c9a27a" />
    <Box p={[-5.9, 2.2, 0]} s={[0.2, 4.4, 10]} c="#b8916a" />
    <Box p={[5.9, 2.2, 0]} s={[0.2, 4.4, 10]} c="#b8916a" />
    {/* lattice window */}
    <Box p={[2.6, 2.4, -4.76]} s={[2.4, 1.8, 0.06]} c="#f4e6c4" />
    {[-0.8, 0, 0.8].map((dx) => (
      <Box key={dx} p={[2.6 + dx, 2.4, -4.68]} s={[0.07, 1.8, 0.05]} c="#7a2f28" />
    ))}
    {[-0.6, 0, 0.6].map((dy) => (
      <Box key={dy} p={[2.6, 2.4 + dy, -4.66]} s={[2.4, 0.07, 0.05]} c="#7a2f28" />
    ))}
    {/* scroll shelves */}
    <group position={[-3.4, 0, -4.4]}>
      <Box p={[0, 1.4, 0]} s={[2.6, 2.8, 0.7]} c="#7a4a26" />
      {[0.5, 1.2, 1.9, 2.5].map((y) =>
        [-0.9, -0.3, 0.3, 0.9].map((x) => <Cyl key={`${x}${y}`} p={[x, y, 0.38]} rt={0.12} rb={0.12} h={0.5} seg={8} c={(x + y) % 1 > 0.5 ? "#f3e2b5" : "#e8d29c"} r={[Math.PI / 2, 0, 0]} />),
      )}
    </group>
    {/* desk + paper + ink + brush pot */}
    <group position={DESK}>
      <Box p={[0, 0.72, 0]} s={[2.2, 0.1, 1.1]} c="#5b3a24" />
      {[-0.95, 0.95].map((x) => [-0.42, 0.42].map((z) => <Box key={`${x}${z}`} p={[x, 0.35, z]} s={[0.1, 0.7, 0.1]} c="#4a2e1c" />))}
      <Box p={[0.1, 0.785, 0.05]} s={[0.9, 0.02, 0.6]} c="#f7eed8" />
      <Box p={[-0.7, 0.8, -0.2]} s={[0.3, 0.06, 0.2]} c="#2b2b2b" />
      <Cyl p={[0.8, 0.88, -0.25]} rt={0.09} rb={0.08} h={0.22} seg={8} c="#2f7d6a" />
    </group>
    {/* lantern */}
    <group position={[1.8, 2.9, -2.6]}>
      <Cyl p={[0, 0.7, 0]} rt={0.015} rb={0.015} h={1.4} seg={4} c="#2b211b" shadow={false} />
      <Ball p={[0, 0, 0]} rad={0.32} detail={1} sc={[1, 1.25, 1]} c="#e0453a" />
    </group>
    {/* chest */}
    <group position={[3.8, 0, -3.4]} rotation={[0, -0.4, 0]}>
      <Box p={[0, 0.35, 0]} s={[1.2, 0.7, 0.7]} c={dusty ? "#6b5a4a" : "#8a4f2a"} />
      <Box p={[0, 0.74, 0]} s={[1.24, 0.1, 0.74]} c={dusty ? "#5b4a3e" : "#6b3a20"} />
      <Box p={[0, 0.5, 0.37]} s={[0.16, 0.2, 0.03]} c="#c99a2e" />
    </group>
  </group>
);

// ---------- MODERN HOSPITAL ROOM (the "delivery room" joke) ----------
export const Hospital: React.FC = () => (
  <group>
    <Patch p={[0, 0, 0]} w={10} d={9} c="#d9dee3" />
    <Box p={[0, 1.6, -4.4]} s={[10, 3.2, 0.2]} c="#cfe6ee" />
    <Box p={[-4.9, 1.6, 0]} s={[0.2, 3.2, 9]} c="#c4dde6" />
    <Box p={[4.9, 1.6, 0]} s={[0.2, 3.2, 9]} c="#c4dde6" />
    {/* window with a city */}
    <Box p={[2.2, 1.9, -4.26]} s={[2.4, 1.4, 0.06]} c="#8fc6ef" />
    {[1.4, 1.9, 2.5, 3.0].map((x, i) => (
      <Box key={x} p={[x, 1.55 + (i % 2) * 0.2, -4.2]} s={[0.36, 0.6 + (i % 2) * 0.4, 0.04]} c="#7f93a8" shadow={false} />
    ))}
    <Box p={[2.2, 1.9, -4.17]} s={[2.5, 0.08, 0.06]} c="#ffffff" />
    {/* bed */}
    <group position={[-1.6, 0, -2.6]}>
      <Box p={[0, 0.45, 0]} s={[2.2, 0.3, 1.2]} c="#b8c2cc" />
      <Box p={[0, 0.68, 0]} s={[2.1, 0.16, 1.1]} c="#ffffff" />
      <Box p={[-0.85, 0.82, 0]} s={[0.36, 0.14, 0.8]} c="#f4f7fa" />
      <Box p={[0.3, 0.8, 0]} s={[1.3, 0.1, 1.14]} c="#8fc6ef" />
      <Box p={[-1.12, 0.9, 0]} s={[0.08, 1.0, 1.2]} c="#9aa6b2" />
      {[-0.95, 0.95].map((x) => <Cyl key={x} p={[x, 0.15, 0]} rt={0.05} rb={0.05} h={0.3} seg={6} c="#6f7a86" />)}
    </group>
    {/* monitor on a stand */}
    <group position={[-3.4, 0, -3.4]}>
      <Cyl p={[0, 0.8, 0]} rt={0.04} rb={0.06} h={1.6} seg={6} c="#8a96a4" />
      <Box p={[0, 1.75, 0]} s={[0.7, 0.5, 0.1]} c="#2b3440" />
      <Box p={[0, 1.75, 0.06]} s={[0.6, 0.4, 0.02]} c="#3fd18a" />
    </group>
    <Box p={[3.4, 0.45, -1]} s={[0.6, 0.9, 0.6]} c="#5f8fb8" />
  </group>
);

// ---------- RIVER VALLEY (abandoned family, fishing, roots) ----------
export const RIVER_Z = -2.5;
export const RiverValley: React.FC<{ snow?: boolean; frozen?: boolean; trees?: boolean; water?: string }> = ({ snow, frozen, trees = true, water }) => {
  const r = useMemo(() => rng(31), []);
  const reeds = useMemo(() => Array.from({ length: 70 }).map(() => [(r() - 0.5) * 40, RIVER_Z + (r() < 0.5 ? -2.2 : 2.2) + (r() - 0.5) * 0.8, 0.6 + r() * 0.6] as V3), [r]);
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={220} seg={40} c={snow ? "#e9eff3" : "#8fb35a"} />
      <Patch p={[0, 0.02, RIVER_Z]} w={300} d={3.6} c={water ?? (frozen ? "#d8ecf8" : "#5fb0e8")} rough={0.35} metal={0.1} />
      <Patch p={[0, 0.015, RIVER_Z + 2.0]} w={300} d={0.5} c="#d9c99a" />
      <Patch p={[0, 0.015, RIVER_Z - 2.0]} w={300} d={0.5} c="#d9c99a" />
      {reeds.map(([x, z, h], i) => (
        <Cone key={i} p={[x, h / 2, z]} rad={0.07} h={h} seg={4} c={i % 2 ? "#6f9a48" : "#88ad55"} shadow={false} />
      ))}
      <Ball p={[-30, -2, -26]} rad={1} detail={1} sc={[30, 12, 14]} c={snow ? "#dfe7ec" : "#7fa850"} />
      <Ball p={[28, -2, -30]} rad={1} detail={1} sc={[34, 14, 16]} c={snow ? "#e6edf2" : "#86ad55"} />
      <Ball p={[0, -3, -40]} rad={1} detail={1} sc={[40, 16, 12]} c={snow ? "#eef3f6" : "#93b862"} />
      {trees &&
        [[-8, -6], [6, -7.5], [12, 3], [-12, 3.5]].map(([x, z], i) => (
          <Oak key={i} p={[x, 0, z]} s={1.1 + (i % 2) * 0.3} c="#6aa556" />
        ))}
      <Rock p={[3.2, 0.35, 1.2]} s={0.7} c="#9aa0a6" sc={[1.3, 0.7, 1]} />
      <Rock p={[-4, 0.25, 2.6]} s={0.5} c="#8d9196" />
      <Rock p={[7.5, 0.3, -0.6]} s={0.6} c="#a3a7ab" />
    </group>
  );
};


// ---------- FOREST (Temujin hunted) ----------
export const Forest: React.FC = () => {
  const r = useMemo(() => rng(41), []);
  const trees = useMemo(() => {
    const out: { p: V3; s: number }[] = [];
    for (let i = 0; i < 160 && out.length < 110; i++) {
      const x = (r() - 0.5) * 60;
      const z = -r() * 40 + 4;
      if (Math.abs(x) < 2.6 && z > -14) continue; // a clear path through the trees
      out.push({ p: [x, 0, z], s: 1.1 + r() * 0.9 });
    }
    return out;
  }, [r]);
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={200} seg={32} c="#6f9a4a" />
      <Patch p={[0, 0.02, -6]} w={3.4} d={30} c="#9a7a52" />
      {trees.map((t, i) => (
        <Pine key={i} p={t.p} s={t.s} c={i % 3 ? "#2f6b48" : "#3a7a52"} />
      ))}
      <Rock p={[3.6, 0.3, 1.5]} s={0.6} c="#8d9196" />
      <Rock p={[-3.2, 0.25, -2]} s={0.5} c="#9aa0a6" />
    </group>
  );
};

// ---------- WOOL CART (Sorqan Shira's hiding place) ----------
export const WoolCart: React.FC<{ p: V3; face?: number; poke?: number }> = ({ p, face = 0, poke = 0 }) => (
  <group position={p} rotation={[0, face, 0]}>
    <OxCart p={[0, 0, 0]} load={false} />
    {[[-0.7, 0.3], [0, 0.4], [0.7, 0.3], [-0.35, -0.3], [0.35, -0.35], [0, 0]].map(([x, z], i) => (
      <Ball key={i} p={[x, 1.45 + (i === 5 ? 0.55 : 0) + (i === 1 ? poke * 0.06 : 0), z]} rad={0.62} detail={1} c={i % 2 ? "#f4f0e6" : "#ebe5d6"} />
    ))}
  </group>
);

// ---------- full moon (for night festival) ----------
export const Moon: React.FC<{ p: V3; r?: number }> = ({ p, r = 3 }) => (
  <mesh position={p}>
    <circleGeometry args={[r, 32]} />
    <meshBasicMaterial color="#fff6d8" fog={false} />
  </mesh>
);

// ---------- CITY WALL (a walled Asian city seen from outside: 12 m wall, gate, towers, roofs behind) ----------
// Crenels and gate leaves are sunk into / set off the wall so no two faces are coplanar (no flicker).
export const CITY_WALL_TOP = 12;
export const CityWall: React.FC<{ open?: number; flags?: boolean; burned?: boolean; smashed?: boolean }> = ({ open = 0, flags, burned, smashed }) => {
  const wall = burned ? "#8a7e70" : "#c9b48e";
  const dark = burned ? "#6f6458" : "#a8946e";
  const roof = burned ? "#4a4038" : "#2f7d6a";
  return (
    <group>
      <Patch p={[0, 0, 0]} rad={220} seg={40} c={burned ? "#8f7a64" : "#b9c77a"} />
      <Box p={[0, 6, -7]} s={[70, 12, 3]} c={wall} />
      {Array.from({ length: 46 }).map((_, i) => (
        <Box key={i} p={[-34.5 + i * 1.5, 12.3, -5.75]} s={[0.8, 1.0, 0.4]} c={dark} />
      ))}
      {[-14, 14].map((x) =>
        smashed && x > 0 ? (
          <group key={x}>
            <Box p={[x, 5, -6.5]} s={[5, 10, 5]} c={dark} />
            {[[-1.6, 10.6, 0.9, 1.4], [0.2, 10.3, 0.6, 0.8], [1.5, 11.0, 1.0, 2.2]].map(([dx, y, w, h], i) => (
              <Box key={i} p={[x + dx, y, -6.5 + (i - 1) * 0.37]} s={[w + 0.83, h, 4.6]} c={dark} r={[0, 0, (i - 1) * 0.21]} />
            ))}
            {[[-3, 0.7, -2.6], [1.2, 0.9, -1.4], [3.6, 0.6, -2.9], [-0.8, 0.5, -0.6]].map(([dx, y, z], i) => (
              <Box key={"r" + i} p={[x + dx, y, z]} s={[1.3 + (i % 2) * 0.5, 1.1 + (i % 3) * 0.3, 1.2]} c={i % 2 ? dark : wall} r={[0.31 * i, 0.73 * i, 0.17 * i]} />
            ))}
          </group>
        ) : (
          <group key={x}>
            <Box p={[x, 7.5, -6.5]} s={[5, 15, 5]} c={dark} />
            <Cone p={[x, 16.4, -6.5]} rad={4.2} h={3} seg={4} c={roof} r={[0, Math.PI / 4, 0]} />
          </group>
        ),
      )}
      {/* gate: dark arch + two iron leaves that swing (open 0..1) */}
      <Box p={[0, 3.4, -5.42]} s={[5.2, 6.8, 0.1]} c="#2b2523" />
      {[-1, 1].map((s) => (
        <group key={s} position={[s * 2.5, 0, -5.3]} rotation={[0, s * open * 1.2, 0]}>
          <Box p={[-s * 1.25, 3.3, 0]} s={[2.4, 6.6, 0.2]} c="#4a4d54" />
          {[1.2, 3.3, 5.4].map((y) => (
            <Box key={y} p={[-s * 1.25, y, 0.12]} s={[2.3, 0.18, 0.06]} c="#2b2d33" />
          ))}
        </group>
      ))}
      {/* roofs of the city behind the wall */}
      {[[-24, -16, 10], [-8, -18, 13], [6, -15, 11], [22, -17, 12], [32, -22, 14]].map(([x, z, h], i) => (
        <group key={i}>
          <Box p={[x, h / 2, z]} s={[6, h, 6]} c={burned ? "#7a6e62" : "#e8dcc2"} />
          <Cone p={[x, h + 1.3, z]} rad={5.2} h={2.8} seg={4} c={roof} r={[0, Math.PI / 4, 0]} />
        </group>
      ))}
      {flags &&
        [-20, -7, 7, 20].map((x) => (
          <group key={x} position={[x, CITY_WALL_TOP, -6.2]}>
            <Cyl p={[0, 1.8, 0]} rt={0.05} rb={0.06} h={3.6} seg={6} c="#5b3a24" />
            <Box p={[0.7, 3.1, 0]} s={[1.3, 0.9, 0.04]} c="#ffffff" />
          </group>
        ))}
    </group>
  );
};
