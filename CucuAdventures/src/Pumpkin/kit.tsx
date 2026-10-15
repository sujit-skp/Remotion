import React from "react";
import { AbsoluteFill } from "remotion";
import { Mood, Pumpkin } from "./cast";
import { P, TITLE_FONT, backOut, blend, clamp01, ease, ink, mix, ol, ramp } from "./theme";

// Film helpers: camera, shot frame, patch rows, sparkles, falling leaves, title card, bubbles, props.

export type CamK = [number, number, number, number]; // [time, x, y, zoom]
// Camera through keyframes (eased between keys)
export const camAt = (t: number, keys: CamK[]) => {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3] };
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (t <= b[0]) {
      const u = ease(ramp(t, a[0], b[0]));
      return { x: mix(a[1], b[1], u), y: mix(a[2], b[2], u), z: mix(a[3], b[3], u) };
    }
  }
  const l = keys[keys.length - 1];
  return { x: l[1], y: l[2], z: l[3] };
};

// A 1920×1080 shot: `world` moves with the camera; `screen` stays fixed (titles, bubbles)
// How a shot is shown: the 16:9 film (default) or a vertical Short. A Short passes its own camera (for the current frame)
// and hides the film's 16:9 screen overlays (titles, join-in bubbles), drawing its own instead.
export type View = { w: number; h: number; cam?: { x: number; y: number; z: number }; hideScreen?: boolean };
export const ViewCtx = React.createContext<View>({ w: 1920, h: 1080 });

export const Shot: React.FC<{ cam: { x: number; y: number; z: number }; bg?: React.ReactNode; world: React.ReactNode; screen?: React.ReactNode; bgPar?: number }> = ({ cam: filmCam, bg, world, screen, bgPar = 0.35 }) => {
  const view = React.useContext(ViewCtx);
  const cam = view.cam ?? filmCam;
  const zb = 1 + (cam.z - 1) * bgPar;
  const cx = view.w / 2;
  const cy = view.h / 2;
  return (
    <AbsoluteFill>
      <svg viewBox={`0 0 ${view.w} ${view.h}`} width={view.w} height={view.h}>
        {bg && <g transform={`translate(${cx} ${cy}) scale(${zb}) translate(${-(960 + (cam.x - 960) * bgPar)} ${-(540 + (cam.y - 540) * bgPar)})`}>{bg}</g>}
        <g transform={`translate(${cx} ${cy}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>{world}</g>
        {!view.hideScreen && screen}
      </svg>
    </AbsoluteFill>
  );
};

export const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ""}`}>{el}</g>;

// A row of patch pumpkins with a glow per pumpkin (index → 0..1) and a bounce per pumpkin
export type PatchSpot = { x: number; y: number; s: number; col: string; w: number; h: number; pear: boolean; seed: number; leaves: "tiny" | "big" };
export const patchRow = (y: number, x0: number, x1: number, s: number, seed = 0): PatchSpot[] => {
  const n = Math.round((x1 - x0) / (190 * s)) + 1;
  return Array.from({ length: n }, (_, i) => {
    const k = i + seed;
    const pear = k % 7 === 3;
    return {
      x: x0 + (i * (x1 - x0)) / (n - 1),
      y: y + ((k * 13) % 3) * 6,
      s: s * (0.85 + ((k * 37) % 30) / 100),
      col: k % 2 ? P.patchA : P.patchB,
      w: pear ? 0.8 : 0.95 + ((k * 23) % 30) / 100,
      h: pear ? 1.1 : 1,
      pear,
      seed: k + 40,
      leaves: k % 3 ? "tiny" : "big",
    };
  });
};
export const Patch: React.FC<{ t: number; spots: PatchSpot[]; glow: (i: number, p: PatchSpot) => number; mood?: (i: number) => Mood; hop?: (i: number) => number; look?: [number, number] }> = ({ t, spots, glow, mood, hop, look }) => (
  <g>
    {spots.map((p, i) => {
      const h = hop ? hop(i) : 0;
      return (
        <g key={i} transform={`translate(${p.x} ${p.y - h * 40 * p.s})`}>
          <Pumpkin t={t + i * 0.37} s={p.s} col={p.col} w={p.w} h={p.h} pear={p.pear} glow={glow(i, p)} seed={p.seed} mood={mood ? mood(i) : "smile"} leaves={p.leaves} squash={h > 0 ? -h * 0.4 : 0} look={look} />
        </g>
      );
    })}
  </g>
);

// Four-point twinkle star
export const Twinkle: React.FC<{ x: number; y: number; r: number; col?: string; o?: number; rot?: number }> = ({ x, y, r, col = "#fff6b0", o = 1, rot = 0 }) =>
  o <= 0.01 ? null : (
    <path
      d={`M 0 ${-r} Q ${r * 0.18} ${-r * 0.18} ${r} 0 Q ${r * 0.18} ${r * 0.18} 0 ${r} Q ${-r * 0.18} ${r * 0.18} ${-r} 0 Q ${-r * 0.18} ${-r * 0.18} 0 ${-r} Z`}
      fill={col}
      opacity={o}
      transform={`translate(${x} ${y}) rotate(${rot})`}
    />
  );

// A burst of twinkles around (x, y) that pops at `at` and fades over `dur`
export const Burst: React.FC<{ t: number; at: number; x: number; y: number; r?: number; n?: number; dur?: number; col?: string }> = ({ t, at: a, x, y, r = 80, n = 7, dur = 1.2, col }) => {
  if (t < a || t > a + dur) return null;
  const u = (t - a) / dur;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const ang = (i / n) * Math.PI * 2 + i;
        const d = r * (0.4 + backOut(clamp01(u * 2)) * 0.8);
        return <Twinkle key={i} x={x + Math.cos(ang) * d} y={y + Math.sin(ang) * d} r={(10 + (i % 3) * 5) * (1 - u * 0.6)} o={1 - u} col={col} rot={u * 90} />;
      })}
    </g>
  );
};

// Autumn leaves drifting down across the frame (world coordinates)
export const FallingLeaves: React.FC<{ t: number; n?: number; x0?: number; x1?: number; y0?: number; y1?: number; speed?: number }> = ({ t, n = 14, x0 = -100, x1 = 2020, y0 = -60, y1 = 1100, speed = 1 }) => {
  const cols = [P.treeLeafA, P.treeLeafB, P.treeLeafC];
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const period = 7 + (i % 5);
        const u = ((t * speed + i * 2.3) % period) / period;
        const x = x0 + ((i * 337) % (x1 - x0)) + Math.sin(t * 1.4 + i) * 40;
        const y = y0 + u * (y1 - y0);
        const c = cols[i % 3];
        return <path key={i} d="M -12 0 Q 0 -14 12 0 Q 0 14 -12 0 Z" fill={c} {...ol(c, 1.6)} transform={`translate(${x} ${y}) rotate(${t * 90 + i * 40}) scale(${1.1 + (i % 3) * 0.3})`} />;
      })}
    </g>
  );
};

// Big title card text (screen space). pop: 0 → 1
export const Title: React.FC<{ x: number; y: number; lines: [string, number][]; pop: number }> = ({ x, y, lines, pop }) => {
  if (pop <= 0) return null;
  let yy = y;
  return (
    <g transform={`translate(${x} ${y}) scale(${backOut(clamp01(pop))}) translate(${-x} ${-y})`} opacity={clamp01(pop * 3)}>
      {lines.map(([txt, size], i) => {
        const el = (
          <g key={i}>
            <text x={x} y={yy + size * 0.8} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill="none" stroke="#4a1f7a" strokeWidth={size * 0.2} strokeLinejoin="round">
              {txt}
            </text>
            <text x={x} y={yy + size * 0.8} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={i === 0 ? "#ffb21f" : "#fff2c2"} stroke="none">
              {txt}
            </text>
          </g>
        );
        yy += size * 1.02;
        return el;
      })}
    </g>
  );
};

// Speech/thought bubble with big centred text (screen space)
export const TextBubble: React.FC<{ x: number; y: number; w: number; h: number; text: string; size: number; pop: number; col?: string; fill?: string; tail?: [number, number] }> = ({ x, y, w, h, text, size, pop, col = "#ff8a1f", fill = "#ffffff", tail }) => {
  if (pop <= 0) return null;
  const s = backOut(clamp01(pop));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {tail && [0.3, 0.6, 0.85].map((u, i) => <circle key={i} cx={(tail[0] - x) * u} cy={h / 2 + (tail[1] - y - h / 2) * u} r={16 - i * 4} fill={fill} {...ol(fill, 2.6)} />)}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2.4} fill={fill} {...ol(fill, 3)} />
      <text x={0} y={size * 0.34} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={col} stroke="none">
        {text}
      </text>
    </g>
  );
};

// Pumpkin pie (origin at its middle)
export const Pie: React.FC<{ s?: number; steam?: number; t?: number }> = ({ s = 1, steam = 1, t = 0 }) => (
  <g transform={`scale(${s})`}>
    {steam > 0 &&
      [-14, 0, 14].map((x, i) => (
        <path key={x} d={`M ${x} -18 q ${6 + Math.sin(t * 3 + i) * 4} -12 0 -24 q -6 -12 0 -24`} fill="none" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.7 * steam} />
      ))}
    <path d="M -40 -6 L 40 -6 L 32 14 L -32 14 Z" fill="#e8b46a" {...ol("#e8b46a")} />
    <ellipse cx={0} cy={-6} rx={42} ry={12} fill="#d9822b" {...ol("#d9822b")} />
    <ellipse cx={0} cy={-8} rx={34} ry={8} fill="#ff9a3a" />
    {[-20, 0, 20].map((x) => <ellipse key={x} cx={x} cy={-8} rx={5} ry={2.5} fill="#fff4dc" />)}
  </g>
);

// Spiderweb decoration in a corner (origin at the corner), grows with g: 0 → 1
export const Web: React.FC<{ g: number; s?: number; flip?: boolean }> = ({ g, s = 1, flip }) =>
  g <= 0 ? null : (
    <g transform={`scale(${(flip ? -1 : 1) * s * backOut(clamp01(g))} ${s * backOut(clamp01(g))})`} stroke="#ffffff" strokeWidth={2.4} fill="none" opacity={0.95}>
      <path d="M 0 0 L 80 0 M 0 0 L 0 80 M 0 0 L 62 54" />
      <path d="M 26 0 Q 22 18 0 24 M 52 0 Q 44 38 0 50 M 78 0 Q 66 60 0 76" />
      <g transform="translate(46 64)">
        <path d="M 0 -30 L 0 -8" strokeWidth={1.6} />
        <circle r={8} fill="#3a2147" stroke="none" />
        <circle cx={-3} cy={-2} r={2} fill="#fff" stroke="none" />
        <circle cx={3} cy={-2} r={2} fill="#fff" stroke="none" />
      </g>
    </g>
  );

// A soft round glow (for lights inside a world)
export const SoftGlow: React.FC<{ x: number; y: number; r: number; o?: number; col?: string; id: string }> = ({ x, y, r, o = 1, col = P.glow, id }) => (
  <g>
    <defs>
      <radialGradient id={`sg-${id}`}>
        <stop offset="0" stopColor={col} stopOpacity={0.85} />
        <stop offset="1" stopColor={col} stopOpacity={0} />
      </radialGradient>
    </defs>
    <circle cx={x} cy={y} r={r} fill={`url(#sg-${id})`} opacity={o} />
  </g>
);

export { blend, ink };
