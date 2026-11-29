// Style test (2026-11-27): Rover-type 2.5D shot — 28 s of the 02 France VO ("Two thousand years ago ... Julius Caesar.")
// Low-poly three.js set (world.tsx) + 2D cut-out puppets projected into it (toon.tsx) + flame/smoke/labels.
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Audio, Easing, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { CART, FIRE, ISLAND, HILL, HILL_TOP, Spot, TABLE, V3, World } from "./world";
import { Act, CAST, Look, PaperDefs, Toon } from "./toon";

const { fontFamily } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });

export const RT_FPS = 30;
const LEAD = 0.2; // the VO clip starts 0.2 s before "Two"
export const RT_SECONDS = 29.4;
const W = 1920;
const H = 1080;

type Cam = { pos: V3; target: V3; fov: number };
type PuppetSpec = { who: keyof typeof CAST; x: number; z: number; act: Act; flip?: boolean; height?: number; seed: number };
type LabelSpec = { text: string; at: number; x: number; y: number; to?: V3; size?: number; dark?: boolean; arrowFrom?: [number, number] };
type Shot = {
  from: number; // VO seconds
  cam: [Cam, Cam];
  blur?: number;
  puppets: (t: number, f: number) => PuppetSpec[];
  labels?: LabelSpec[];
  fx?: (t: number, f: number, project: (p: V3) => Proj) => React.ReactNode;
};

const ease = Easing.inOut(Easing.sin);
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const camAt = (s: Shot, k: number): Cam => ({ pos: mix(s.cam[0].pos, s.cam[1].pos, ease(k)), target: mix(s.cam[0].target, s.cam[1].target, ease(k)), fov: s.cam[0].fov + (s.cam[1].fov - s.cam[0].fov) * ease(k) });

type Proj = { x: number; y: number; d: number; ppm: number; front: boolean };
const makeProjector = (c: Cam) => {
  const cam = new THREE.PerspectiveCamera(c.fov, W / H, 0.1, 400);
  cam.position.set(...c.pos);
  cam.lookAt(...c.target);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  return (p: V3): Proj => {
    const v = new THREE.Vector3(...p).project(cam);
    const u = new THREE.Vector3(p[0], p[1] + 1, p[2]).project(cam);
    const x = ((v.x + 1) / 2) * W;
    const y = ((1 - v.y) / 2) * H;
    const y1 = ((1 - u.y) / 2) * H;
    const d = cam.position.distanceTo(new THREE.Vector3(...p));
    const front = new THREE.Vector3(...p).applyMatrix4(cam.matrixWorldInverse).z < -0.3;
    return { x, y, d, ppm: Math.abs(y - y1), front };
  };
};

const Rig: React.FC<{ c: Cam }> = ({ c }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  cam.fov = c.fov;
  cam.near = 0.1;
  cam.far = 400;
  cam.position.set(...c.pos);
  cam.lookAt(...c.target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return null;
};

// ---------- 2D bits ----------
const Backdrop: React.FC<{ c: Cam; t: number; blur: number }> = ({ c, t, blur }) => {
  const dx = c.target[0] - c.pos[0];
  const dz = c.target[2] - c.pos[2];
  const yaw = Math.atan2(dx, -dz);
  const hfov = 2 * Math.atan(Math.tan(((c.fov * Math.PI) / 180) / 2) * (W / H));
  const shift = (-yaw / hfov) * W;
  const proj = makeProjector(c);
  const fl = Math.hypot(dx, dz) || 1;
  const far = proj([c.pos[0] + (dx / fl) * 150, 0, c.pos[2] + (dz / fl) * 150]);
  const base = far.y;
  const tile = 2400;
  const off = ((shift % tile) + tile) % tile;
  const ridge = (seed: number, amp: number, n: number) => {
    let d = `M 0 0`;
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * tile;
      const y = -amp * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed * 2)));
      d += ` L ${x} ${y}`;
    }
    return d + ` L ${tile} 60 L 0 60 Z`;
  };
  const snow = (seed: number, amp: number, n: number) => {
    let d = "";
    for (let i = 1; i < n; i++) {
      const x = (i / n) * tile;
      const y = -amp * (0.45 + 0.55 * Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed * 2)));
      if (y < -amp * 0.8) d += `M ${x - 34} ${y + 30} L ${x} ${y} L ${x + 34} ${y + 30} L ${x + 14} ${y + 22} L ${x} ${y + 34} L ${x - 14} ${y + 22} Z `;
    }
    return d;
  };
  return (
    <AbsoluteFill style={{ filter: `blur(${blur}px)` }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5fa8e8" />
            <stop offset="0.7" stopColor="#a9d4f3" />
            <stop offset="1" stopColor="#d9eef8" />
          </linearGradient>
        </defs>
        <rect width={W} height={H} fill="url(#sky)" />
        {/* clouds */}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = ((i * 520 + t * 12 + off * 0.6) % (W + 600)) - 300;
          const y = base - 420 - (i % 3) * 70;
          return (
            <g key={i} transform={`translate(${x} ${y})`} opacity={0.95}>
              <ellipse cx={0} cy={0} rx={110} ry={34} fill="#fff" />
              <ellipse cx={-50} cy={-18} rx={60} ry={34} fill="#fff" />
              <ellipse cx={40} cy={-26} rx={70} ry={42} fill="#fff" />
            </g>
          );
        })}
        {/* far + near mountain ranges (tile repeat for parallax) */}
        {[-1, 0, 1].map((k) => (
          <g key={k} transform={`translate(${k * tile + off - tile / 2} ${base + 10})`}>
            <path d={ridge(1.3, 300, 9)} fill="#9db5d4" />
            <path d={snow(1.3, 300, 9)} fill="#f4f8fc" />
            <path d={ridge(4.1, 170, 13)} fill="#86a6a0" transform="translate(0 10)" />
            <rect x={0} y={20} width={tile} height={H} fill="#cfe3ee" />
          </g>
        ))}
        {/* birds */}
        {[0, 1, 2].map((i) => {
          const x = ((t * 60 + i * 70) % (W + 400)) - 200;
          const y = base - 360 + i * 18 + Math.sin(t * 2 + i) * 6;
          const w = Math.sin(t * 9 + i) * 6;
          return <path key={i} d={`M ${x - 12} ${y - w} Q ${x - 6} ${y - 6} ${x} ${y} Q ${x + 6} ${y - 6} ${x + 12} ${y - w}`} stroke="#3c4a5a" strokeWidth={2.5} fill="none" />;
        })}
      </svg>
    </AbsoluteFill>
  );
};

const Flame: React.FC<{ p: Proj; t: number; size?: number }> = ({ p, t, size = 1 }) => {
  const s = (p.ppm * size) / 100; // flame drawn ~100 units tall per metre
  const n = (k: number) => 1 + 0.12 * Math.sin(t * 13 + k) + 0.08 * Math.sin(t * 23 + k * 2);
  const tongue = (w: number, h: number, dx: number, k: number) => `M ${dx - w} 0 Q ${dx - w * 1.1} ${-h * 0.5 * n(k)} ${dx + Math.sin(t * 7 + k) * 6} ${-h * n(k)} Q ${dx + w * 1.1} ${-h * 0.5 * n(k + 1)} ${dx + w} 0 Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
      <circle cx={0} cy={-30} r={90} fill="#ffb347" opacity={0.18 + 0.05 * Math.sin(t * 11)} />
      <path d={tongue(30, 95, -10, 0)} fill="#ff7a2f" />
      <path d={tongue(26, 80, 14, 2)} fill="#ff7a2f" />
      <path d={tongue(20, 62, 0, 4)} fill="#ffb02e" />
      <path d={tongue(11, 38, 2, 6)} fill="#ffe27a" />
    </g>
  );
};

const Smoke: React.FC<{ p: Proj; t: number; seed: number; scale?: number }> = ({ p, t, seed, scale = 1 }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const k = ((t * 0.35 + i / 5 + seed * 0.13) % 1 + 1) % 1;
      const r = p.ppm * scale * (0.12 + k * 0.32);
      return <circle key={i} cx={p.x + k * p.ppm * scale * 0.9 + Math.sin(k * 6 + seed) * p.ppm * 0.08} cy={p.y - k * p.ppm * scale * 2.6} r={r} fill="#f1f1ee" opacity={0.42 * (1 - k)} />;
    })}
  </g>
);

const Label: React.FC<{ l: LabelSpec; t: number; project: (p: V3) => Proj }> = ({ l, t, project }) => {
  const k = t - l.at;
  if (k < 0) return null;
  const pop = spring({ frame: k * RT_FPS, fps: RT_FPS, config: { damping: 12, stiffness: 180 } });
  const size = l.size ?? 64;
  const col = l.dark ? "#1f1a17" : "#ffffff";
  let arrow: React.ReactNode = null;
  if (l.to) {
    const tp = project(l.to);
    const [sx, sy] = l.arrowFrom ?? [l.x + 30, l.y + 24];
    const prog = interpolate(k, [0.1, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const mx = (sx + tp.x) / 2 - (tp.y - sy) * 0.25;
    const my = (sy + tp.y) / 2 + (tp.x - sx) * 0.25;
    const len = Math.hypot(tp.x - sx, tp.y - sy) * 1.25;
    const ang = Math.atan2(tp.y - my, tp.x - mx);
    arrow = (
      <g>
        <path d={`M ${sx} ${sy} Q ${mx} ${my} ${tp.x} ${tp.y}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - prog)} style={{ filter: l.dark ? undefined : "drop-shadow(0 2px 3px rgba(0,0,0,.45))" }} />
        {prog > 0.95 && (
          <path d={`M ${tp.x} ${tp.y} l ${-22 * Math.cos(ang - 0.45)} ${-22 * Math.sin(ang - 0.45)} M ${tp.x} ${tp.y} l ${-22 * Math.cos(ang + 0.45)} ${-22 * Math.sin(ang + 0.45)}`} stroke={col} strokeWidth={6} strokeLinecap="round" style={{ filter: l.dark ? undefined : "drop-shadow(0 2px 3px rgba(0,0,0,.45))" }} />
        )}
      </g>
    );
  }
  return (
    <g>
      {arrow}
      <text
        x={l.x}
        y={l.y}
        fontFamily={fontFamily}
        fontWeight={800}
        fontSize={size}
        fill={col}
        letterSpacing={-1}
        transform={`translate(${l.x} ${l.y}) scale(${pop}) translate(${-l.x} ${-l.y})`}
        style={{ filter: l.dark ? undefined : "drop-shadow(0 3px 4px rgba(0,0,0,.5))" }}
      >
        {l.text}
      </text>
    </g>
  );
};

// ---------- shots ----------
const W2 = (s: number) => s + LEAD; // VO time -> film time
const idle = (f: number, extra: Act = {}): Act => ({ breathe: f, ...extra });

// Romans walk along the road (s = 4.8 -> -1.8 along (0.83, 0.55) from (8.5, 5.6))
const ROAD = (s: number): [number, number] => [8.5 + 0.83 * s, 5.6 + 0.55 * s];

const SHOTS: Shot[] = [
  {
    // "Two thousand years ago, there was no France."
    from: 0,
    cam: [
      { pos: [1.2, 6.5, 23], target: [0, 2.0, -8], fov: 40 },
      { pos: [0.6, 5.4, 18.5], target: [0, 1.9, -8], fov: 40 },
    ],
    puppets: (t, f) => [
      { who: "chief", x: 1.7, z: 1.0, act: idle(f, { mood: "happy", lArm: [20, 30] }), seed: 1 },
      { who: "woman", x: -1.6, z: 1.1, act: idle(f, { mood: "happy", rArm: [30, 60] }), seed: 2 },
      { who: "farmer", x: -0.4, z: -1.7, act: idle(f), seed: 3 },
    ],
    labels: [{ text: "2,000 years ago", at: 0.5, x: 90, y: 140, size: 72 }],
  },
  {
    // "There was Gaul."
    from: 3.1,
    cam: [
      { pos: [9.5, 15.5, 12.5], target: [0, 0, -10], fov: 45 },
      { pos: [8, 14.5, 10], target: [0, 0, -10.5], fov: 45 },
    ],
    puppets: (t, f) => [
      { who: "chief", x: 1.7, z: 1.0, act: idle(f, { mood: "happy" }), seed: 1 },
      { who: "woman", x: -1.6, z: 1.1, act: idle(f, { mood: "happy" }), seed: 2 },
      { who: "farmer", x: -0.4, z: -1.7, act: idle(f), seed: 3 },
    ],
    labels: [{ text: "gaul", at: W2(3.45) - W2(3.1), x: 820, y: 560, size: 150 }],
  },
  {
    // "Dozens of Celtic peoples,"
    from: 4.35,
    cam: [
      { pos: [0, 1.55, 7.4], target: [0, 1.05, 0.4], fov: 38 },
      { pos: [0, 1.5, 6.5], target: [0, 1.05, 0.4], fov: 38 },
    ],
    puppets: (t, f) => [
      { who: "woman", x: -1.55, z: 1.3, act: idle(f, { mood: "happy", mouth: "grin", lArm: [t > 0.4 ? 150 : 20, t > 0.4 ? 20 : 10], look: [0.4, 0] }), seed: 2 },
      { who: "farmer", x: 1.55, z: 1.4, act: idle(f, { mood: "happy", mouth: "smile", rArm: [40, 95], lArm: [40, 95], look: [-0.4, 0] }), seed: 3 },
    ],
  },
  {
    // "each with its own chiefs,"
    from: 6.05,
    blur: 5,
    cam: [
      { pos: [2.42, 1.42, 1.75], target: [2.6, 1.36, -0.6], fov: 32 },
      { pos: [2.48, 1.4, 1.35], target: [2.6, 1.35, -0.6], fov: 32 },
    ],
    puppets: (t, f) => [{ who: "chief", x: 2.6, z: -0.6, act: idle(f, { mood: t > 0.5 ? "smug" : "neutral", mouth: t > 0.5 ? "smirk" : "flat", tilt: t > 0.5 ? -4 : 0, look: [-0.3, 0] }), seed: 1 }],
    labels: [{ text: "a chief", at: 0.35, x: 150, y: 330, to: [2.35, 1.45, -0.6], arrowFrom: [330, 370] }],
  },
  {
    // "its own hill forts"
    from: 7.5,
    cam: [
      { pos: [7, 5.0, -4], target: [2, 6.5, -36], fov: 34 },
      { pos: [6.2, 5.4, -6.5], target: [2, 6.7, -36], fov: 34 },
    ],
    puppets: () => [],
    labels: [{ text: "hill fort", at: 0.3, x: 1250, y: 230, to: [HILL[0] + 1, HILL_TOP + 3.4, HILL[2] + 9], arrowFrom: [1330, 260] }],
  },
  {
    // "and its own gods."
    from: 8.75,
    cam: [
      { pos: [-13, 1.8, 6.2], target: [-13, 1.15, -1.6], fov: 36 },
      { pos: [-13, 1.7, 5.3], target: [-13, 1.2, -1.6], fov: 36 },
    ],
    puppets: (t, f) => [
      {
        who: "druid",
        x: -13,
        z: -0.2,
        act: idle(f, { mood: t > 0.6 ? "surprised" : "neutral", mouth: t > 0.6 ? "o" : "flat", rArm: [t > 0.5 ? 110 : 30, t > 0.5 ? 20 : 60], rProp: "staff", look: [0.2, -0.6], glow: interpolate(t, [0.5, 0.9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }),
        seed: 4,
      },
    ],
    fx: (t, f, project) => {
      if (t < 0.55) return null;
      const p = project([-12.4, 2.75, -0.2]);
      return (
        <g>
          {Array.from({ length: 10 }).map((_, i) => {
            const a = (i / 10) * Math.PI * 2 + t * 2;
            const r = (t - 0.55) * 260;
            return <path key={i} d="M 0 -9 L 2.5 -2.5 L 9 0 L 2.5 2.5 L 0 9 L -2.5 2.5 L -9 0 L -2.5 -2.5 Z" fill="#e8fdff" opacity={Math.max(0, 1 - (t - 0.55) * 0.9)} transform={`translate(${p.x + Math.cos(a) * r} ${p.y + Math.sin(a) * r * 0.7})`} />;
          })}
        </g>
      );
    },
  },
  {
    // "They farmed,"
    from: 10.5,
    cam: [
      { pos: [9.4, 1.6, 6.6], target: [11.4, 1.0, 0], fov: 38 },
      { pos: [9.8, 1.55, 5.8], target: [11.5, 1.0, 0], fov: 38 },
    ],
    puppets: (t, f) => {
      const sw = Math.sin(t * 9);
      return [{ who: "farmer", x: 11.2, z: 1.7, act: idle(f, { mood: "happy", mouth: "smile", rArm: [55 + sw * 25, 70 - sw * 20], lArm: [35 + sw * 15, 80], rProp: "hoe", look: [0.5, 0.5] }), seed: 3 }];
    },
  },
  {
    // "they minted coins,"
    from: 11.65,
    cam: [
      { pos: [-2.3, 1.75, 5.6], target: [-2.35, 1.0, 3.0], fov: 38 },
      { pos: [-2.35, 1.65, 5.2], target: [-2.35, 1.0, 3.0], fov: 38 },
    ],
    blur: 2,
    puppets: (t, f) => [{ who: "woman", x: -1.55, z: 3.0, act: idle(f, { mood: "happy", mouth: "grin", rArm: [t > 0.3 ? 120 : 30, t > 0.3 ? 30 : 40], rProp: "coin", look: [0.6, -0.5] }), seed: 2 }],
    fx: (t, f, project) => {
      const base = project([TABLE[0] - 0.2, 0.95, TABLE[2]]);
      return (
        <g>
          {[0, 1, 2, 3, 4].map((i) => {
            const st = 0.38 + i * 0.07;
            if (t < st) return null;
            const k = Math.min(1, (t - st) / 0.35);
            const x = base.x + (i - 2) * base.ppm * 0.22;
            const y = base.y - Math.sin(k * Math.PI) * base.ppm * 0.45 - base.ppm * 0.05;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${Math.abs(Math.cos(t * 12 + i)) * 0.8 + 0.2} 1)`}>
                <circle r={base.ppm * 0.07} fill="#f2c14e" />
                <circle r={base.ppm * 0.045} fill="none" stroke="#c99a2e" strokeWidth={3} />
              </g>
            );
          })}
        </g>
      );
    },
  },
  {
    // "and they bought shiploads of Italian wine."
    from: 12.75,
    cam: [
      { pos: [3.4, 1.7, 10.2], target: [6.3, 1.0, 2.4], fov: 38 },
      { pos: [4.1, 1.6, 9.0], target: [6.3, 1.0, 2.4], fov: 38 },
    ],
    puppets: (t, f) => [{ who: "farmer", x: 6.2, z: 4.4, act: idle(f, { mood: "happy", mouth: t > 1.2 ? "grin" : "smile", rArm: [70, 110], rProp: "amphora", look: [0.3, 0], tilt: 3 }), seed: 3 }],
    labels: [{ text: "italian wine", at: W2(13.99) - W2(12.75), x: 140, y: 250, to: [CART[0] - 0.4, 1.9, CART[2]], arrowFrom: [330, 290] }],
  },
  {
    // "One small people, the Parisii, lived on an island in the river Seine."
    from: 15.15,
    cam: [
      { pos: [-12, 5.8, 9.5], target: [-24, 0.4, -8], fov: 42 },
      { pos: [-14.8, 5.0, 7.0], target: [-25, 0.4, -9.5], fov: 42 },
    ],
    puppets: () => [],
    labels: [
      { text: "the parisii", at: W2(16.45) - W2(15.15), x: 900, y: 200, to: [ISLAND[0] + 0.5, 2.0, ISLAND[2]], arrowFrom: [1000, 230] },
      { text: "seine", at: W2(18.65) - W2(15.15), x: 260, y: 900, size: 70 },
    ],
  },
  {
    // "Then, in 58 BC, a Roman governor arrived,"
    from: 20.0,
    cam: [
      { pos: [-1.6, 1.9, 11.2], target: [4.3, 1.1, 3.6], fov: 40 },
      { pos: [-0.9, 1.8, 10.4], target: [4.5, 1.1, 3.6], fov: 40 },
    ],
    puppets: (t, f) => {
      const k = Math.min(1, t / 3.3);
      const [cx, cz] = ROAD(4.8 - 6.2 * k);
      const ph = t * 9;
      return [
        { who: "chief", x: 2.1, z: 3.3, act: idle(f, { mood: t > 1 ? "worried" : "neutral", mouth: t > 1 ? "frown" : "flat", look: [0.8, 0] }), seed: 1 },
        { who: "woman", x: 1.0, z: 2.6, act: idle(f, { mood: "worried", mouth: "o", look: [0.8, 0], lArm: [30, 120] }), seed: 2 },
        { who: "legion", x: cx + 0.9, z: cz - 0.6, act: { walk: ph + 1.2, mood: "angry", mouth: "flat", look: [-0.6, 0], rProp: "spear", rArm: [12, 40] }, flip: true, seed: 5 },
        { who: "caesar", x: cx, z: cz, act: { walk: ph, mood: "smug", mouth: "smirk", look: [-0.7, 0] }, flip: true, seed: 6 },
        { who: "legion", x: cx + 0.7, z: cz + 0.8, act: { walk: ph + 2.4, mood: "angry", mouth: "flat", look: [-0.6, 0], rProp: "spear", rArm: [12, 40] }, flip: true, seed: 7 },
      ];
    },
    labels: [{ text: "58 BC", at: W2(20.59) - W2(20.0), x: 90, y: 170, size: 110 }],
  },
  {
    // "deep in debt and very ambitious."
    from: 23.45,
    blur: 5,
    cam: [
      { pos: [5.95, 1.42, 6.4], target: [6.6, 1.36, 4.4], fov: 32 },
      { pos: [6.1, 1.4, 5.95], target: [6.6, 1.36, 4.4], fov: 32 },
    ],
    puppets: (t, f) => {
      const amb = t > W2(24.75) - W2(23.45);
      return [{ who: "caesar", x: 6.6, z: 4.4, flip: true, act: idle(f, { mood: amb ? "sly" : "worried", mouth: amb ? "smirk" : "frown", look: amb ? [-0.8, 0] : [0.3, 0.4], tilt: amb ? 5 : -3, lArm: [40, 100], lProp: "scroll" }), seed: 6 }];
    },
    labels: [{ text: "deep in debt", at: 0.35, x: 120, y: 200, size: 66 }],
    fx: (t) => {
      // the IOU scroll unrolling at the left
      const k = interpolate(t, [0.15, 0.8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
      const hgt = 560 * k;
      return (
        <g transform="translate(250 270)">
          <rect x={0} y={0} width={300} height={hgt} fill="#f6e6bd" />
          {Array.from({ length: 12 }).map((_, i) => (i * 44 + 40 < hgt ? <path key={i} d={`M 30 ${i * 44 + 40} h ${170 + ((i * 53) % 60)}`} stroke="#8a6a3a" strokeWidth={6} strokeLinecap="round" opacity={0.75} /> : null))}
          {Array.from({ length: 12 }).map((_, i) => (i * 44 + 40 < hgt ? <circle key={`c${i}`} cx={262} cy={i * 44 + 38} r={11} fill="#f2c14e" stroke="#c99a2e" strokeWidth={3} /> : null))}
          <rect x={-14} y={-16} width={328} height={26} rx={12} fill="#c79a52" />
          <rect x={-14} y={hgt - 8} width={328} height={26} rx={12} fill="#c79a52" />
        </g>
      );
    },
  },
  {
    // "Julius Caesar."
    from: 26.35,
    cam: [
      { pos: [3.5, 1.6, 9.8], target: [6.7, 1.15, 4.3], fov: 36 },
      { pos: [4.2, 1.55, 8.7], target: [6.7, 1.15, 4.3], fov: 36 },
    ],
    puppets: (t, f) => [
      { who: "legion", x: 7.7, z: 3.5, act: idle(f, { mood: "angry", mouth: "flat", rProp: "spear", rArm: [12, 40], look: [-0.4, 0] }), flip: true, seed: 5 },
      { who: "legion", x: 5.7, z: 3.4, act: idle(f, { mood: "angry", mouth: "flat", rProp: "spear", rArm: [12, 40], look: [0.4, 0] }), seed: 7 },
      { who: "caesar", x: 6.6, z: 4.4, act: idle(f, { mood: "smug", mouth: t > 0.4 ? "grin" : "smirk", lArm: [t > 0.3 ? 120 : 30, 30], look: [-0.6, 0] }), flip: true, seed: 6 },
    ],
    labels: [{ text: "julius caesar", at: 0.15, x: 110, y: 300, to: [6.2, 1.7, 4.4], arrowFrom: [330, 340], size: 70 }],
  },
];

const SMOKE_POINTS: V3[] = [
  [-5.8, 4.9, -3.6],
  [5.6, 5.1, -5],
  [0.4, 5.4, -10.5],
  [10.2, 4.9, -12],
];

const shotAt = (t: number) => {
  let i = 0;
  for (let k = 0; k < SHOTS.length; k++) if (t >= W2(SHOTS[k].from) - (k === 0 ? 1 : 0)) i = k;
  return i;
};

export const RoverTest: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / RT_FPS;
  const si = shotAt(t);
  const s = SHOTS[si];
  const start = si === 0 ? 0 : W2(s.from);
  const end = si + 1 < SHOTS.length ? W2(SHOTS[si + 1].from) : RT_SECONDS;
  const lt = t - start;
  const k = Math.min(1, lt / (end - start));
  const c = camAt(s, k);
  const project = makeProjector(c);
  const lf = Math.round(lt * RT_FPS);
  const puppets = s.puppets(lt, lf);
  const shadows: Spot[] = puppets.map((p) => ({ x: p.x, z: p.z, r: 0.45 }));

  type Item = { d: number; node: React.ReactNode };
  const items: Item[] = [];
  const fireP = project([FIRE[0], 0.15, FIRE[2]]);
  if (fireP.front && fireP.x > -300 && fireP.x < W + 300) items.push({ d: fireP.d, node: <Flame key="fire" p={fireP} t={t} size={1.1} /> });
  const smokeFire = project([0, 0.9, 0]);
  if (smokeFire.front) items.push({ d: smokeFire.d + 0.01, node: <Smoke key="sf" p={smokeFire} t={t} seed={0} scale={0.8} /> });
  SMOKE_POINTS.forEach((sp, i) => {
    const pp = project(sp);
    if (pp.front) items.push({ d: pp.d, node: <Smoke key={`s${i}`} p={pp} t={t} seed={i + 1} scale={1.2} /> });
  });
  puppets.forEach((p, i) => {
    const pp = project([p.x, 0, p.z]);
    const sc = (pp.ppm * (p.height ?? 1.75)) / 290;
    items.push({
      d: pp.d,
      node: (
        <g key={`p${i}`} transform={`translate(${pp.x} ${pp.y}) scale(${sc})`}>
          <Toon l={CAST[p.who] as Look} a={p.act} frame={frame} seed={p.seed} flip={p.flip} />
        </g>
      ),
    });
  });
  items.sort((a, b) => b.d - a.d);

  const blur = s.blur ?? 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe3ee" }}>
      <Backdrop c={c} t={t} blur={1.2 + blur} />
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
        <ThreeCanvas width={W} height={H} shadows flat camera={{ fov: 40, position: [0, 5, 20] }}>
          <Rig c={c} />
          <fog attach="fog" args={["#cfe3ee", 30, 150]} />
          <ambientLight intensity={0.35} color="#fff4e6" />
          <hemisphereLight args={["#d6ecff", "#8a7a55", 1.1]} />
          <directionalLight
            position={[22, 30, 16]}
            intensity={2.6}
            color="#fff0d2"
            castShadow
            shadow-mapSize={[4096, 4096]}
            shadow-camera-left={-45}
            shadow-camera-right={45}
            shadow-camera-top={45}
            shadow-camera-bottom={-45}
            shadow-camera-far={120}
            shadow-bias={-0.0004}
            shadow-normalBias={0.03}
          />
          <World t={t} shadows={shadows} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <PaperDefs />
          {items.map((it) => it.node)}
          {s.fx?.(lt, lf, project)}
          {(s.labels ?? []).map((l, i) => (
            <Label key={i} l={l} t={lt} project={project} />
          ))}
        </svg>
      </AbsoluteFill>
      <RtAudio />
    </AbsoluteFill>
  );
};

const at = (vo: number) => Math.round(W2(vo) * RT_FPS);
const POPS = ["pop-small-v.mp3", "pop-small-v1.mp3", "pop-small-v2.mp3", "pop-small-v3.mp3"];
const RtAudio: React.FC = () => {
  const { durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const fadeOut = interpolate(frame, [durationInFrames - 40, durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const labelTimes = [0.3, 3.45, 6.4, 7.8, 13.99, 16.45, 18.65, 20.59, 23.8, 26.5];
  return (
    <>
      <Audio src={staticFile("rovertest/vo.wav")} />
      <Audio src={staticFile("rovertest/hope.wav")} volume={() => 0.1 * fadeOut} />
      <Sequence from={0} durationInFrames={at(8.75)}>
        <Audio src={staticFile("rovertest/fire-synth.mp3")} loop volume={0.1} />
      </Sequence>
      <Sequence from={at(3.1)} durationInFrames={40}>
        <Audio src={staticFile("rovertest/whoosh-soft-synth.mp3")} volume={0.18} />
      </Sequence>
      <Sequence from={at(15.15)} durationInFrames={40}>
        <Audio src={staticFile("rovertest/whoosh-soft-synth1.mp3")} volume={0.18} />
      </Sequence>
      <Sequence from={at(9.3)} durationInFrames={60}>
        <Audio src={staticFile("rovertest/sparkle-twinkle.mp3")} volume={0.16} />
      </Sequence>
      <Sequence from={at(12.03)} durationInFrames={60}>
        <Audio src={staticFile("rovertest/coins.mp3")} volume={0.22} />
      </Sequence>
      <Sequence from={at(20.0)} durationInFrames={at(23.45) - at(20.0)}>
        <Audio src={staticFile("rovertest/footsteps-synth.mp3")} loop volume={0.16} />
      </Sequence>
      {labelTimes.map((v, i) => (
        <Sequence key={i} from={at(v)} durationInFrames={20}>
          <Audio src={staticFile(`rovertest/${POPS[i % POPS.length]}`)} volume={0.16} />
        </Sequence>
      ))}
    </>
  );
};

// Puppet check sheet
export const RoverCast: React.FC = () => {
  const frame = useCurrentFrame();
  const list: [keyof typeof CAST, Act][] = [
    ["chief", { mood: "smug", mouth: "smirk", lArm: [20, 30] }],
    ["woman", { mood: "happy", mouth: "grin", rArm: [120, 30], rProp: "coin" }],
    ["farmer", { mood: "happy", mouth: "smile", rArm: [70, 110], rProp: "amphora" }],
    ["druid", { mood: "surprised", mouth: "o", rArm: [110, 20], rProp: "staff", glow: 1 }],
    ["caesar", { mood: "sly", mouth: "smirk", lArm: [40, 100], lProp: "scroll" }],
    ["legion", { mood: "angry", mouth: "flat", rProp: "spear", rArm: [12, 40] }],
  ];
  return (
    <AbsoluteFill style={{ backgroundColor: "#cfe3ee" }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
        <PaperDefs />
        {list.map(([who, a], i) => (
          <g key={who} transform={`translate(${170 + i * 316} 900) scale(2.0)`}>
            <ellipse cx={0} cy={0} rx={70} ry={14} fill="#000" opacity={0.18} />
            <Toon l={CAST[who]} a={a} frame={frame + 20} seed={i} />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
};
