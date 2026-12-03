// kit3d — the 2.5D stage: a three.js set seen through a moving camera, a flat painted sky/mountain backdrop behind it,
// and 2D actors (puppets, horses, flames, smoke, labels) projected into the scene and drawn on top, sorted by depth.
import React from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, spring } from "remotion";
import { loadFont } from "@remotion/google-fonts/Inter";
import { Shadows, Spot, V3 } from "./prims";
import { PaperDefs } from "./toon";

export const { fontFamily: LABEL_FONT } = loadFont("normal", { weights: ["800"], subsets: ["latin"] });

export const SW = 1920;
export const SH = 1080;

export type Cam = { pos: V3; target: V3; fov: number };
export type Proj = { x: number; y: number; d: number; ppm: number; front: boolean };

export const ease = Easing.inOut(Easing.sin);
export const mix3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const camMix = (a: Cam, b: Cam, k: number): Cam => {
  const e = ease(Math.max(0, Math.min(1, k)));
  return { pos: mix3(a.pos, b.pos, e), target: mix3(a.target, b.target, e), fov: a.fov + (b.fov - a.fov) * e };
};
// A camera that looks at `target` from `dist` metres, `yaw` degrees round (0 = from +z), `pitch` degrees up
export const orbit = (target: V3, dist: number, yaw: number, pitch: number, fov = 38): Cam => {
  const y = (yaw * Math.PI) / 180;
  const p = (pitch * Math.PI) / 180;
  return { target, fov, pos: [target[0] + Math.sin(y) * Math.cos(p) * dist, target[1] + Math.sin(p) * dist, target[2] + Math.cos(y) * Math.cos(p) * dist] };
};

export const makeProjector = (c: Cam) => {
  const cam = new THREE.PerspectiveCamera(c.fov, SW / SH, 0.1, 600);
  cam.position.set(...c.pos);
  cam.lookAt(...c.target);
  cam.updateMatrixWorld();
  cam.updateProjectionMatrix();
  return (p: V3): Proj => {
    const v = new THREE.Vector3(...p).project(cam);
    const u = new THREE.Vector3(p[0], p[1] + 1, p[2]).project(cam);
    const y = ((1 - v.y) / 2) * SH;
    return {
      x: ((v.x + 1) / 2) * SW,
      y,
      d: cam.position.distanceTo(new THREE.Vector3(...p)),
      ppm: Math.abs(y - ((1 - u.y) / 2) * SH),
      front: new THREE.Vector3(...p).applyMatrix4(cam.matrixWorldInverse).z < -0.3,
    };
  };
};
export type Projector = ReturnType<typeof makeProjector>;

const Rig: React.FC<{ c: Cam }> = ({ c }) => {
  const cam = useThree((s) => s.camera) as THREE.PerspectiveCamera;
  cam.fov = c.fov;
  cam.near = 0.1;
  cam.far = 600;
  cam.position.set(...c.pos);
  cam.lookAt(...c.target);
  cam.updateProjectionMatrix();
  cam.updateMatrixWorld();
  return null;
};

// ---------- sky + lighting presets ----------
export type SkyName = "day" | "dusk" | "night" | "snow" | "storm" | "desert" | "interior";
export type RangeName = "steppe" | "alpine" | "desert" | "sea" | "hills" | "none";
type SkyDef = { top: string; mid: string; low: string; haze: string; far: string; near: string; snowCap: string; clouds: string; stars?: boolean; sun: { pos: V3; c: string; i: number }; hemi: [string, string, number]; amb: number };
export const SKIES: Record<SkyName, SkyDef> = {
  day: { top: "#4f9fe6", mid: "#9fd0f3", low: "#dcf0fa", haze: "#d3e7f1", far: "#9db5d4", near: "#86a6a0", snowCap: "#f4f8fc", clouds: "#ffffff", sun: { pos: [22, 30, 16], c: "#fff0d2", i: 2.6 }, hemi: ["#d6ecff", "#8a7a55", 1.1], amb: 0.35 },
  desert: { top: "#4aa3e8", mid: "#a8d6f2", low: "#f4e7c8", haze: "#efe1c2", far: "#d9b98a", near: "#c99d63", snowCap: "#f3e7cf", clouds: "#ffffff", sun: { pos: [18, 34, 12], c: "#fff3d6", i: 2.9 }, hemi: ["#e4f2ff", "#b08a55", 1.1], amb: 0.38 },
  dusk: { top: "#3b4f9a", mid: "#e58a6a", low: "#ffcf8a", haze: "#f0b98e", far: "#8a6f9a", near: "#6f5f7f", snowCap: "#ffd9c0", clouds: "#ffd2b3", sun: { pos: [-30, 9, -10], c: "#ffb070", i: 2.3 }, hemi: ["#ffcfae", "#5a4a5a", 0.9], amb: 0.3 },
  night: { top: "#0f1c3f", mid: "#1f3566", low: "#3a5486", haze: "#2c4270", far: "#2b3d66", near: "#22324f", snowCap: "#c9d6ec", clouds: "#3d5480", stars: true, sun: { pos: [-15, 25, 10], c: "#a9c2ff", i: 0.9 }, hemi: ["#6f88c4", "#1c2236", 0.7], amb: 0.25 },
  snow: { top: "#8fb3d6", mid: "#c9dcec", low: "#eef4f8", haze: "#e6eef4", far: "#b4c4d8", near: "#9fb1c4", snowCap: "#ffffff", clouds: "#f4f7fa", sun: { pos: [20, 22, 14], c: "#f4f6ff", i: 2.1 }, hemi: ["#e8f2ff", "#9aa8b8", 1.2], amb: 0.45 },
  storm: { top: "#2f3b4c", mid: "#55657a", low: "#7d8b9a", haze: "#6f7d8c", far: "#4f5d6e", near: "#435163", snowCap: "#c8d0da", clouds: "#8a96a4", sun: { pos: [10, 25, 10], c: "#c8d4e4", i: 1.3 }, hemi: ["#9aa8ba", "#3a4250", 0.9], amb: 0.35 },
  interior: { top: "#2a1d14", mid: "#2a1d14", low: "#2a1d14", haze: "#2a1d14", far: "#2a1d14", near: "#2a1d14", snowCap: "#2a1d14", clouds: "#2a1d14", sun: { pos: [6, 14, 8], c: "#ffe2b8", i: 1.2 }, hemi: ["#ffe6c8", "#5a4030", 0.9], amb: 0.45 },
};

const Backdrop: React.FC<{ c: Cam; t: number; sky: SkyName; range: RangeName; blur: number }> = ({ c, t, sky, range, blur }) => {
  const S = SKIES[sky];
  const dx = c.target[0] - c.pos[0];
  const dz = c.target[2] - c.pos[2];
  const yaw = Math.atan2(dx, -dz);
  const hfov = 2 * Math.atan(Math.tan((c.fov * Math.PI) / 360) * (SW / SH));
  const shift = (-yaw / hfov) * SW;
  const proj = makeProjector(c);
  const fl = Math.hypot(dx, dz) || 1;
  const base = proj([c.pos[0] + (dx / fl) * 300, 0, c.pos[2] + (dz / fl) * 300]).y;
  const tile = 2400;
  const off = ((shift % tile) + tile) % tile;
  const hgt = (i: number, seed: number) => Math.abs(Math.sin(i * 1.7 + seed) * Math.cos(i * 0.6 + seed * 2));
  const ridge = (seed: number, amp: number, n: number, smooth = false) => {
    let d = `M 0 60 L 0 ${-amp * (0.45 + 0.55 * hgt(0, seed))}`;
    for (let i = 1; i <= n; i++) {
      const x = (i / n) * tile;
      const y = -amp * (0.45 + 0.55 * hgt(i % n, seed));
      if (smooth) {
        const px = ((i - 0.5) / n) * tile;
        d += ` Q ${px} ${y - amp * 0.15} ${x} ${y}`;
      } else d += ` L ${x} ${y}`;
    }
    return d + ` L ${tile} 60 Z`;
  };
  const caps = (seed: number, amp: number, n: number) => {
    let d = "";
    for (let i = 1; i < n; i++) {
      const x = (i / n) * tile;
      const y = -amp * (0.45 + 0.55 * hgt(i, seed));
      if (y < -amp * 0.78) d += `M ${x - 34} ${y + 30} L ${x} ${y} L ${x + 34} ${y + 30} L ${x + 14} ${y + 22} L ${x} ${y + 34} L ${x - 14} ${y + 22} Z `;
    }
    return d;
  };
  if (sky === "interior") return <AbsoluteFill style={{ backgroundColor: S.top }} />;
  return (
    <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
      <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
        <defs>
          <linearGradient id={`k3-sky-${sky}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={S.top} />
            <stop offset="0.65" stopColor={S.mid} />
            <stop offset="1" stopColor={S.low} />
          </linearGradient>
        </defs>
        <rect width={SW} height={SH} fill={`url(#k3-sky-${sky})`} />
        {S.stars &&
          Array.from({ length: 90 }).map((_, i) => {
            const x = (((i * 211.7 + off * 0.9) % (SW + 40)) + SW + 40) % (SW + 40);
            const y = (i * 97.3) % Math.max(40, base - 120);
            return <circle key={i} cx={x} cy={y} r={i % 7 === 0 ? 2.4 : 1.4} fill="#fff" opacity={0.5 + 0.5 * Math.abs(Math.sin(t * 2 + i))} />;
          })}
        {sky !== "night" &&
          [0, 1, 2, 3, 4].map((i) => {
            const x = (((i * 520 + t * 12 + off * 0.6) % (SW + 600)) + SW + 600) % (SW + 600) - 300;
            const y = base - 430 - (i % 3) * 70;
            return (
              <g key={i} transform={`translate(${x} ${y})`} opacity={0.95}>
                <ellipse cx={0} cy={0} rx={110} ry={34} fill={S.clouds} />
                <ellipse cx={-50} cy={-18} rx={60} ry={34} fill={S.clouds} />
                <ellipse cx={40} cy={-26} rx={70} ry={42} fill={S.clouds} />
              </g>
            );
          })}
        {range !== "none" &&
          [-1, 0, 1].map((k) => (
            <g key={k} transform={`translate(${k * tile + off - tile / 2} ${base + 12})`}>
              {range === "alpine" && (
                <>
                  <path d={ridge(1.3, 330, 9)} fill={S.far} />
                  <path d={caps(1.3, 330, 9)} fill={S.snowCap} />
                  <path d={ridge(4.1, 180, 13)} fill={S.near} transform="translate(0 10)" />
                </>
              )}
              {range === "steppe" && (
                <>
                  <path d={ridge(2.2, 210, 7)} fill={S.far} />
                  <path d={caps(2.2, 210, 7)} fill={S.snowCap} />
                  <path d={ridge(5.3, 90, 6, true)} fill={S.near} transform="translate(0 12)" />
                </>
              )}
              {range === "hills" && <path d={ridge(3.7, 110, 6, true)} fill={S.near} />}
              {range === "desert" && (
                <>
                  <path d={ridge(6.1, 120, 5, true)} fill={S.far} />
                  <path d={ridge(2.9, 60, 7, true)} fill={S.near} transform="translate(0 8)" />
                </>
              )}
              {range === "sea" && <rect x={0} y={-6} width={tile} height={8} fill={S.far} opacity={0.6} />}
              <rect x={0} y={20} width={tile} height={SH} fill={S.haze} />
            </g>
          ))}
        {sky !== "night" &&
          [0, 1, 2].map((i) => {
            const x = ((t * 60 + i * 70) % (SW + 400)) - 200;
            const y = base - 380 + i * 18 + Math.sin(t * 2 + i) * 6;
            const w = Math.sin(t * 9 + i) * 6;
            return <path key={i} d={`M ${x - 12} ${y - w} Q ${x - 6} ${y - 6} ${x} ${y} Q ${x + 6} ${y - 6} ${x + 12} ${y - w}`} stroke="#3c4a5a" strokeWidth={2.5} fill="none" />;
          })}
      </svg>
    </AbsoluteFill>
  );
};

// ---------- overlay helpers ----------
export const Flame: React.FC<{ p: Proj; t: number; size?: number; seed?: number }> = ({ p, t, size = 1, seed = 0 }) => {
  const s = (p.ppm * size) / 100;
  const n = (k: number) => 1 + 0.12 * Math.sin(t * 13 + k + seed) + 0.08 * Math.sin(t * 23 + k * 2 + seed);
  const tongue = (w: number, h: number, dx: number, k: number) =>
    `M ${dx - w} 0 Q ${dx - w * 1.1} ${-h * 0.5 * n(k)} ${dx + Math.sin(t * 7 + k + seed) * 6} ${-h * n(k)} Q ${dx + w * 1.1} ${-h * 0.5 * n(k + 1)} ${dx + w} 0 Z`;
  return (
    <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
      <circle cx={0} cy={-30} r={90} fill="#ffb347" opacity={0.18 + 0.05 * Math.sin(t * 11 + seed)} />
      <path d={tongue(30, 95, -10, 0)} fill="#ff7a2f" />
      <path d={tongue(26, 80, 14, 2)} fill="#ff7a2f" />
      <path d={tongue(20, 62, 0, 4)} fill="#ffb02e" />
      <path d={tongue(11, 38, 2, 6)} fill="#ffe27a" />
    </g>
  );
};

export const Smoke: React.FC<{ p: Proj; t: number; seed: number; scale?: number; color?: string; opacity?: number }> = ({ p, t, seed, scale = 1, color = "#f1f1ee", opacity = 0.42 }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const k = (((t * 0.35 + i / 5 + seed * 0.13) % 1) + 1) % 1;
      const r = p.ppm * scale * (0.12 + k * 0.32);
      return <circle key={i} cx={p.x + k * p.ppm * scale * 0.9 + Math.sin(k * 6 + seed) * p.ppm * 0.08} cy={p.y - k * p.ppm * scale * 2.6} r={r} fill={color} opacity={opacity * (1 - k)} />;
    })}
  </g>
);

export const Snowfall: React.FC<{ t: number; n?: number; speed?: number }> = ({ t, n = 90, speed = 60 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const x = (((i * 173.3 + Math.sin(t * 0.8 + i) * 30) % SW) + SW) % SW;
      const y = (((i * 89.7 + t * speed * (0.7 + (i % 5) * 0.12)) % (SH + 40)) + SH + 40) % (SH + 40) - 20;
      return <circle key={i} cx={x} cy={y} r={2 + (i % 4)} fill="#fff" opacity={0.85} />;
    })}
  </g>
);

export type LabelSpec = { text: string; at: number; x: number; y: number; to?: V3; size?: number; dark?: boolean; from?: [number, number]; until?: number };
export const Label: React.FC<{ l: LabelSpec; t: number; project: Projector; fps: number }> = ({ l, t, project, fps }) => {
  const k = t - l.at;
  if (k < 0 || (l.until !== undefined && t > l.until)) return null;
  const pop = spring({ frame: k * fps, fps, config: { damping: 12, stiffness: 180 } });
  const size = l.size ?? 64;
  const col = l.dark ? "#1f1a17" : "#ffffff";
  const sh = l.dark ? undefined : "drop-shadow(0 3px 4px rgba(0,0,0,.5))";
  let arrow: React.ReactNode = null;
  if (l.to) {
    const tp = project(l.to);
    const [sx, sy] = l.from ?? [l.x + 30, l.y + 24];
    const prog = interpolate(k, [0.1, 0.45], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const mx = (sx + tp.x) / 2 - (tp.y - sy) * 0.25;
    const my = (sy + tp.y) / 2 + (tp.x - sx) * 0.25;
    const len = Math.hypot(tp.x - sx, tp.y - sy) * 1.25;
    const ang = Math.atan2(tp.y - my, tp.x - mx);
    arrow = (
      <g style={{ filter: sh }}>
        <path d={`M ${sx} ${sy} Q ${mx} ${my} ${tp.x} ${tp.y}`} fill="none" stroke={col} strokeWidth={6} strokeLinecap="round" strokeDasharray={len} strokeDashoffset={len * (1 - prog)} />
        {prog > 0.95 && (
          <path d={`M ${tp.x} ${tp.y} l ${-22 * Math.cos(ang - 0.45)} ${-22 * Math.sin(ang - 0.45)} M ${tp.x} ${tp.y} l ${-22 * Math.cos(ang + 0.45)} ${-22 * Math.sin(ang + 0.45)}`} stroke={col} strokeWidth={6} strokeLinecap="round" />
        )}
      </g>
    );
  }
  return (
    <g>
      {arrow}
      <text x={l.x} y={l.y} fontFamily={LABEL_FONT} fontWeight={800} fontSize={size} fill={col} letterSpacing={-1} transform={`translate(${l.x} ${l.y}) scale(${pop}) translate(${-l.x} ${-l.y})`} style={{ filter: sh }}>
        {l.text}
      </text>
    </g>
  );
};

// ---------- the stage ----------
// An actor is anything 2D that stands in the world: it gets projected, sorted by depth and (optionally) a ground shadow.
export type Actor = { at: V3; shadow?: number; shadowLong?: number; draw: (p: Proj) => React.ReactNode };

export const Stage: React.FC<{
  cam: Cam;
  t: number;
  fps: number;
  sky?: SkyName;
  range?: RangeName;
  fog?: [number, number];
  blur?: number;
  world: React.ReactNode;
  lights?: React.ReactNode;
  actors?: Actor[];
  over?: (project: Projector) => React.ReactNode; // drawn above actors (fx, cards)
  labels?: LabelSpec[];
  labelT?: number;
  tint?: string; // full-frame colour wash (e.g. night blue) over the 3D set + actors
}> = ({ cam, t, fps, sky = "day", range = "steppe", fog = [30, 170], blur = 0, world, lights, actors = [], over, labels = [], labelT, tint }) => {
  const S = SKIES[sky];
  const project = makeProjector(cam);
  const spots: Spot[] = [];
  const items: { d: number; node: React.ReactNode }[] = [];
  actors.forEach((a, i) => {
    const p = project(a.at);
    if (a.shadow) spots.push({ x: a.at[0], z: a.at[2], y: a.at[1], r: a.shadow, long: a.shadowLong });
    if (!p.front) return;
    items.push({ d: p.d, node: <React.Fragment key={i}>{a.draw(p)}</React.Fragment> });
  });
  items.sort((a, b) => b.d - a.d);
  return (
    <AbsoluteFill style={{ backgroundColor: S.haze }}>
      <Backdrop c={cam} t={t} sky={sky} range={range} blur={1.2 + blur} />
      <AbsoluteFill style={{ filter: blur ? `blur(${blur}px)` : undefined }}>
        <ThreeCanvas width={SW} height={SH} shadows flat camera={{ fov: cam.fov, position: cam.pos }}>
          <Rig c={cam} />
          {sky !== "interior" && <fog attach="fog" args={[S.haze, fog[0], fog[1]]} />}
          <ambientLight intensity={S.amb} color="#fff4e6" />
          <hemisphereLight args={S.hemi} />
          <directionalLight
            position={S.sun.pos}
            intensity={S.sun.i}
            color={S.sun.c}
            castShadow
            shadow-mapSize={[4096, 4096]}
            shadow-camera-left={-24}
            shadow-camera-right={24}
            shadow-camera-top={24}
            shadow-camera-bottom={-24}
            shadow-camera-far={90}
            shadow-bias={-0.0004}
            shadow-normalBias={0.03}
          />
          {lights}
          {world}
          <Shadows spots={spots} />
        </ThreeCanvas>
      </AbsoluteFill>
      <AbsoluteFill>
        <svg width={SW} height={SH} viewBox={`0 0 ${SW} ${SH}`}>
          <PaperDefs />
          {items.map((it) => it.node)}
          {over?.(project)}
          {tint && <rect width={SW} height={SH} fill={tint} style={{ mixBlendMode: "multiply" }} />}
          {labels.map((l, i) => (
            <Label key={i} l={l} t={labelT ?? t} project={project} fps={fps} />
          ))}
        </svg>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
