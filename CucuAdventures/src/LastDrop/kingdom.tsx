import React from "react";
import { AbsoluteFill, random } from "remotion";
import { important } from "../GoldenGoose/hide";
import { Cam, Layer, useView } from "../RedHen/stage";
import { FONT, LW, backOut, clamp01, colorMix, ease, mix, ol, ramp } from "./theme";

// "The Water Kingdom", part 1 — the magical side of the film: its own dreamy palette (aqua, turquoise, lilac,
// soft pink, sparkles), nothing like Sunnyville. Sets: Tunnel · Lagoon (+ LilyPad, SkyScreen) · Journey (river, ice
// mountain, drop-leaf trees, the gate) · LostLand (Machine, BucketMountain, the confused cloud) · Mountain · Summit.
// Every set: <Set t cam {...options} behind children front overlay /> — world layers as in GoldenGoose/world.tsx.

export { important };
export const CAM0: Cam = { x: 960, y: 540, z: 1 };

// ---------------------------------------------------------------- palette (local to the kingdom)
export const K = {
  aqua: "#3fe6d6",
  aquaLight: "#b5fbf3",
  turq: "#22cfc4",
  blue: "#38b6ff",
  blueLight: "#a8e6ff",
  blueDeep: "#2a8cf0",
  lilac: "#b58cff",
  lilacLight: "#e0ccff",
  lilacDeep: "#8f63f0",
  pink: "#ff9fd6",
  pinkLight: "#ffd6ef",
  pinkHot: "#ff6fbf",
  mint: "#66e8ae",
  mintDark: "#3fcf94",
  sparkle: "#fffbe0",
  gold: "#ffe46b",
  ice: "#d2f6ff",
  iceMid: "#9fe4ff",
  iceDeep: "#6fc8f5",
  rock: "#a7b4e8",
  rockDark: "#8593d6",
  white: "#ffffff",
  metal: "#cfdcef",
};

// ---------------------------------------------------------------- small helpers
type P2 = readonly [number, number];
type C3 = readonly [number, number, number];
const arr = (n: number) => Array.from({ length: n }, (_, i) => i);
const f = (n: number) => n.toFixed(1);
const R = (s: string) => random(`kd-${s}`);

// Smooth curve (Catmull-Rom → cubic Bézier) through points
const smooth = (pts: readonly P2[], closed = true) => {
  const n = pts.length;
  const get = (i: number) => (closed ? pts[(i + n) % n] : pts[Math.max(0, Math.min(n - 1, i))]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  const segs = closed ? n : n - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = get(i - 1);
    const p1 = get(i);
    const p2 = get(i + 1);
    const p3 = get(i + 2);
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`;
  }
  return closed ? `${d}Z` : d;
};
const wavyCircle = (r: number, amp: number, lobes: number, ph: number, n = 40) =>
  smooth(arr(n).map((k) => {
    const a = (k / n) * Math.PI * 2;
    const rr = r * (1 + amp * Math.sin(a * lobes + ph));
    return [Math.cos(a) * rr, Math.sin(a) * rr] as const;
  }));
const poly = (pts: readonly P2[]) => `M${pts.map(([x, y]) => `${f(x)} ${f(y)}`).join(" L")}Z`;

// A union of circles with one outline (outline pass, then a fill pass hides the inner lines)
const Blob: React.FC<{ readonly c: readonly C3[]; readonly fill: string; readonly w?: number; readonly opacity?: number }> = ({ c, fill, w = LW, opacity }) => (
  <g opacity={opacity}>
    {c.map(([x, y, r], i) => (
      <circle key={`o${i}`} cx={x} cy={y} r={r} fill={fill} {...ol(fill, w * 2)} />
    ))}
    {c.map(([x, y, r], i) => (
      <circle key={`f${i}`} cx={x} cy={y} r={r} fill={fill} />
    ))}
  </g>
);

const STAR = "M0 -10 L2.4 -2.4 L10 0 L2.4 2.4 L0 10 L-2.4 2.4 L-10 0 L-2.4 -2.4Z";
export const Sparkle: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string; readonly o?: number }> = ({ x, y, s = 1, c = K.sparkle, o = 1 }) =>
  s <= 0.01 || o <= 0.01 ? null : <path d={STAR} transform={`translate(${f(x)} ${f(y)}) scale(${s.toFixed(3)})`} fill={c} opacity={o} />;

// Twinkling sparkles scattered in a box
const Twinkles: React.FC<{ readonly seed: string; readonly n: number; readonly box: readonly [number, number, number, number]; readonly t: number; readonly s?: number; readonly c?: string; readonly o?: number }> = ({ seed, n, box, t, s = 1, c, o = 1 }) => (
  <g>
    {arr(n).map((i) => {
      const tw = 0.5 + 0.5 * Math.sin(t * (2 + R(`${seed}v${i}`) * 2.5) + i * 1.7);
      return <Sparkle key={i} x={box[0] + R(`${seed}x${i}`) * (box[2] - box[0])} y={box[1] + R(`${seed}y${i}`) * (box[3] - box[1])} s={s * (0.5 + R(`${seed}s${i}`) * 1.1) * (0.35 + 0.65 * tw)} c={c} o={o * (0.4 + 0.6 * tw)} />;
    })}
  </g>
);

// Water drop shape, point up, centre of the round part at (0, 8)
export const DROP = "M0 -26 C9 -13 18 -3 18 8 C18 19 10 26 0 26 C-10 26 -18 19 -18 8 C-18 -3 -9 -13 0 -26Z";

// A floating soap-like bubble
const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly c?: string; readonly o?: number }> = ({ x, y, r, c = K.blueLight, o = 1 }) => (
  <g transform={`translate(${f(x)} ${f(y)})`} opacity={o}>
    <circle r={r} fill={c} fillOpacity={0.35} {...ol(c, Math.max(1.2, Math.min(LW, r * 0.12)))} />
    <path d={`M${f(-r * 0.55)} ${f(-r * 0.2)} A${f(r * 0.6)} ${f(r * 0.6)} 0 0 1 ${f(-r * 0.1)} ${f(-r * 0.62)}`} stroke={K.white} strokeWidth={Math.max(1.2, r * 0.14)} fill="none" strokeLinecap="round" opacity={0.9} />
  </g>
);

// Bubbles rising through a box, looping
const Rising: React.FC<{ readonly seed: string; readonly n: number; readonly x0: number; readonly x1: number; readonly y0: number; readonly y1: number; readonly t: number; readonly r?: number; readonly c?: string }> = ({ seed, n, x0, x1, y0, y1, t, r = 14, c }) => (
  <g>
    {arr(n).map((i) => {
      const sp = 0.05 + R(`${seed}p${i}`) * 0.06;
      const u = (R(`${seed}u${i}`) + t * sp) % 1;
      const x = x0 + R(`${seed}x${i}`) * (x1 - x0) + Math.sin(t * 1.3 + i) * 18;
      const y = mix(y0, y1, u);
      const o = Math.min(1, u * 6, (1 - u) * 6);
      return <Bubble key={i} x={x} y={y} r={r * (0.5 + R(`${seed}r${i}`))} c={c} o={o} />;
    })}
  </g>
);

// Dreamy gradient sky filling the whole frame
const DreamSky: React.FC<{ readonly id: string; readonly top: string; readonly mid: string; readonly bot: string; readonly t: number; readonly stars?: number }> = ({ id, top, mid, bot, t, stars = 40 }) => {
  const v = useView();
  return (
    <>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="0.55" stopColor={mid} />
          <stop offset="1" stopColor={bot} />
        </linearGradient>
      </defs>
      <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill={`url(#${id})`} />
      <Twinkles seed={`${id}st`} n={stars} box={[0, 0, v.w, v.h * 0.5]} t={t} s={0.9} o={0.85} />
    </>
  );
};

// Puffy cloud
const PUFF: C3[] = [
  [-95, 6, 46],
  [-40, -26, 64],
  [36, -34, 58],
  [96, -2, 44],
  [10, 12, 54],
  [-60, 20, 34],
  [62, 20, 36],
];
const Puff: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c?: string; readonly hi?: string }> = ({ x, y, s, c = "#fff4fb", hi = K.white }) => (
  <g transform={`translate(${f(x)} ${f(y)}) scale(${s})`}>
    <Blob c={PUFF} fill={c} w={2} />
    <ellipse cx={-30} cy={-40} rx={34} ry={14} fill={hi} opacity={0.8} />
  </g>
);
const Clouds: React.FC<{ readonly t: number; readonly seed: string; readonly n: number; readonly y0: number; readonly y1: number; readonly span?: number; readonly c?: string; readonly s?: number }> = ({ t, seed, n, y0, y1, span = 4400, c, s = 1 }) => (
  <g>
    {arr(n).map((i) => {
      const sp = 6 + R(`${seed}v${i}`) * 10;
      const x = ((R(`${seed}x${i}`) * span + t * sp) % span) - 1200;
      return <Puff key={i} x={x} y={mix(y0, y1, R(`${seed}y${i}`))} s={s * (0.6 + R(`${seed}s${i}`) * 0.7)} c={c} />;
    })}
  </g>
);

// ---------------------------------------------------------------- the Waterfall of Tomorrow's peak (far away)
// Base centre at (x, y); peak at (x, y − 620·s). A thin glowing waterfall and a twinkling star at the top.
export const FarPeak: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle cx={0} cy={-640} r={110 + Math.sin(t * 1.6) * 8} fill={K.sparkle} opacity={0.28} />
    <path d="M-560 0 L-300 -300 L-200 -250 L-40 -560 L0 -620 L50 -560 L170 -330 L260 -380 L560 0Z" fill="#a593f0" {...ol("#a593f0", 2)} />
    <path d="M-560 0 L-300 -300 L-200 -250 L-40 -560 L0 -620 L-60 -300 L-160 0Z" fill="#b9a9f8" />
    <path d="M-96 -450 L-40 -560 L0 -620 L50 -560 L92 -478 L52 -500 L22 -462 L-14 -506 L-52 -458Z" fill="#f1f7ff" {...ol("#f1f7ff", 2)} />
    {/* thin glowing ribbon of falling water */}
    <path d="M-8 -540 L8 -540 L14 -150 L-14 -150Z" fill="#c9fbff" opacity={0.95} />
    <path d="M0 -540 L0 -150" stroke={K.white} strokeWidth={4} strokeDasharray="18 26" strokeDashoffset={-t * 60} />
    <ellipse cx={0} cy={-150} rx={40} ry={12} fill={K.white} opacity={0.8} />
    <Sparkle x={0} y={-650} s={2.4 + Math.sin(t * 3) * 0.6} />
    <Sparkle x={-30} y={-540} s={0.8 + 0.5 * Math.sin(t * 4)} />
    <Sparkle x={34} y={-420} s={0.8 + 0.5 * Math.sin(t * 3.4 + 2)} />
  </g>
);

// ---------------------------------------------------------------- lagoon pieces
// Bubble tree: a curly violet trunk with a crown of shimmering bubbles. Base at (x, y); about 520·s tall.
const TREE_BUBBLES: C3[] = arr(16).map((i) => {
  const a = i * 2.4;
  const d = 30 + Math.sqrt(i / 16) * 130;
  return [Math.cos(a) * d * 1.15, -330 + Math.sin(a) * d * 0.85, 46 + R(`tb${i}`) * 30] as const;
});
const BUB_COLS = [K.blueLight, K.pinkLight, K.aquaLight, K.lilacLight];
export const BubbleTree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly seed?: number }> = ({ x, y, s = 1, t, seed = 0 }) => {
  const trunk = "#c488f0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${f(Math.sin(t * 0.9 + seed) * 1.5)} 0 0)`}>
      <path d="M-26 0 C-20 -80 -40 -150 -10 -230 C0 -260 10 -270 14 -300 L34 -296 C30 -260 22 -240 16 -220 C0 -150 22 -80 26 0Z" fill={trunk} {...ol(trunk)} />
      <path d="M-14 -40 C0 -60 6 -90 -6 -120 M-2 -160 C12 -180 12 -200 4 -220" stroke="#e2b8ff" strokeWidth={5} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-330} r={190} fill={K.pinkLight} opacity={0.25} />
      {TREE_BUBBLES.map(([bx, by, br], i) => {
        const c = BUB_COLS[(i + seed) % 4];
        const rr = br * (1 + Math.sin(t * 2 + i + seed) * 0.05);
        return (
          <g key={i}>
            <circle cx={bx} cy={by} r={rr} fill={c} fillOpacity={0.8} {...ol(c)} />
            <path d={`M${f(bx - rr * 0.55)} ${f(by - rr * 0.15)} A${f(rr * 0.6)} ${f(rr * 0.6)} 0 0 1 ${f(bx - rr * 0.05)} ${f(by - rr * 0.6)}`} stroke={K.white} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {arr(3).map((i) => {
        const u = (t * 0.22 + i / 3 + seed * 0.13) % 1;
        return <Bubble key={i} x={-100 + i * 100 + Math.sin(t * 2 + i) * 14} y={-420 - u * 360} r={14 + i * 4} c={BUB_COLS[i]} o={Math.min(1, u * 5, (1 - u) * 4)} />;
      })}
      <Sparkle x={-80} y={-420} s={1 + 0.6 * Math.sin(t * 3 + seed)} />
      <Sparkle x={90} y={-300} s={1 + 0.6 * Math.sin(t * 2.6 + seed + 1)} />
    </g>
  );
};

// Glowing waterfall: from (x, top) to (x, bot), width w at the top
export const GlowFall: React.FC<{ readonly x: number; readonly top: number; readonly bot: number; readonly w?: number; readonly t: number; readonly flow?: number }> = ({ x, top, bot, w = 90, t, flow = 1 }) => {
  if (flow <= 0.01) return null;
  const ww = w * flow;
  const h = bot - top;
  return (
    <g transform={`translate(${x} 0)`}>
      <defs>
        <linearGradient id="kdFall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={K.white} />
          <stop offset="0.5" stopColor={K.aquaLight} />
          <stop offset="1" stopColor={K.blueLight} />
        </linearGradient>
      </defs>
      <rect x={-ww * 1.2} y={top - 20} width={ww * 2.4} height={h + 40} rx={ww} fill={K.aquaLight} opacity={0.3} />
      <path d={`M${-ww / 2} ${top} L${ww / 2} ${top} L${ww * 0.62} ${bot} L${-ww * 0.62} ${bot}Z`} fill="url(#kdFall)" {...ol(K.aquaLight, 2)} />
      {arr(4).map((i) => {
        const fx = mix(-ww * 0.38, ww * 0.38, i / 3);
        return <path key={i} d={`M${f(fx)} ${top + 6} L${f(fx * 1.2)} ${bot - 6}`} stroke={i % 2 ? K.white : K.blueLight} strokeWidth={Math.max(2, ww * 0.06)} strokeDasharray={`${f(h * 0.12)} ${f(h * 0.1)}`} strokeDashoffset={-t * 260 - i * 40} strokeLinecap="round" />;
      })}
      <g transform={`translate(0 ${bot})`}>
        <Blob c={arr(5).map((i) => [(i - 2) * ww * 0.32, Math.sin(t * 6 + i) * 3, ww * (0.26 + 0.04 * Math.sin(t * 5 + i * 2))] as const)} fill={K.white} w={1.6} />
      </g>
      <Sparkle x={-ww * 0.7} y={mix(top, bot, 0.3)} s={0.8 + 0.6 * Math.sin(t * 3.3)} />
      <Sparkle x={ww * 0.8} y={mix(top, bot, 0.65)} s={0.8 + 0.6 * Math.sin(t * 2.7 + 1)} />
    </g>
  );
};

// Giant lily pad. (x, y) is the centre of the pad's top surface (stand/sit actors there). At s = 1 the pad is 480 × 144.
export const LilyPad: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly flower?: boolean; readonly c?: string; readonly bob?: boolean }> = ({ x, y, s = 1, t, flower = false, c = K.mint, bob = true }) => {
  const rx = 240;
  const ry = 72;
  const a1 = 0.28;
  const a2 = 0.62;
  const pad = `M0 0 L${f(rx * Math.cos(a1))} ${f(ry * Math.sin(a1))} A${rx} ${ry} 0 1 0 ${f(rx * Math.cos(a2))} ${f(ry * Math.sin(a2))}Z`;
  const side = colorMix(c, "#1f9a7a", 0.45);
  const vein = colorMix(c, K.white, 0.5);
  const dy = bob ? Math.sin(t * 1.3 + x * 0.01) * 3 : 0;
  return (
    <g transform={`translate(${f(x)} ${f(y + dy)}) scale(${s})`}>
      <ellipse cx={0} cy={18} rx={rx * 1.08} ry={ry * 1.12} fill={K.white} opacity={0.25} />
      <path d={pad} transform="translate(0 12)" fill={side} {...ol(side)} />
      <path d={pad} fill={c} {...ol(c)} />
      {arr(9).map((i) => {
        const a = a2 + 0.25 + (i / 8) * (Math.PI * 2 - (a2 - a1) - 0.5);
        return <path key={i} d={`M0 0 L${f(Math.cos(a) * rx * 0.86)} ${f(Math.sin(a) * ry * 0.86)}`} stroke={vein} strokeWidth={3} strokeLinecap="round" opacity={0.8} />;
      })}
      <ellipse cx={-60} cy={-30} rx={90} ry={16} fill={K.white} opacity={0.3} />
      {flower && (
        <g transform="translate(-150 -14)">
          {[-2, -1, 0, 1, 2].map((k) => (
            <ellipse key={k} cx={0} cy={-26} rx={13} ry={30} transform={`rotate(${k * 28})`} fill={k === 0 ? K.pinkLight : K.pink} {...ol(K.pink, 1.8)} />
          ))}
          <circle cx={0} cy={-8} r={11} fill={K.gold} {...ol(K.gold, 1.6)} />
          <Sparkle x={18} y={-56} s={0.8 + 0.5 * Math.sin(t * 3 + x)} />
        </g>
      )}
    </g>
  );
};

// Pads of the lagoon: [0] is the giant landing pad (Emma and Max sit/stand on it).
export const PADS: readonly { readonly x: number; readonly y: number; readonly s: number; readonly flower?: boolean }[] = [
  { x: 900, y: 910, s: 1.7 },
  { x: 1660, y: 800, s: 0.75, flower: true },
  { x: 250, y: 790, s: 0.7 },
  { x: 1990, y: 1010, s: 1.1 },
  { x: -260, y: 960, s: 1.0, flower: true },
  { x: 2500, y: 830, s: 0.85 },
  { x: 1330, y: 742, s: 0.42 },
  { x: 560, y: 738, s: 0.38, flower: true },
  { x: -700, y: 790, s: 0.7 },
  { x: 3000, y: 960, s: 1.0, flower: true },
];
// Lagoon spots (default camera). Feet on the big pad: y ≈ 905–925 → close-set scale ≈ 0.85–0.95.
export const LAGOON = {
  emma: [770, 905] as P2,
  max: [1060, 920] as P2, // lying beside her: body along x 960…1200
  wally: [1340, 760] as P2, // floating in front of them (feet/bottom y)
  peak: [1480, 150] as P2, // the Waterfall of Tomorrow's far peak (default cam; it sits in a far layer)
  screen: { x: 960, y: 330, w: 820, h: 440 }, // SkyScreen centre + size (world, put it in `behind`)
  waterY: 700, // the water's far edge
};

// ---------------------------------------------------------------- SkyScreen: a floating screen showing `children`
// Centre (x, y), inner size w × h. Children are drawn in local coords: (0,0) = top-left of the picture, (w,h) = bottom-right.
const SkyScreenArt: React.FC<{ readonly t: number; readonly x?: number; readonly y?: number; readonly w?: number; readonly h?: number; readonly open?: number; readonly bg?: string; readonly children?: React.ReactNode }> = ({
  t,
  x = LAGOON.screen.x,
  y = LAGOON.screen.y,
  w = LAGOON.screen.w,
  h = LAGOON.screen.h,
  open = 1,
  bg = "#bdeeff",
  children,
}) => {
  const id = `kdScr${React.useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  if (open <= 0.001) return null;
  const sc = backOut(clamp01(open));
  const fr = 26;
  const bobY = Math.sin(t * 1.4) * 8;
  const per = 2 * (w + h);
  const edge = (d: number): P2 => {
    const u = ((d % per) + per) % per;
    if (u < w) return [-w / 2 + u, -h / 2 - fr / 2];
    if (u < w + h) return [w / 2 + fr / 2, -h / 2 + (u - w)];
    if (u < 2 * w + h) return [w / 2 - (u - w - h), h / 2 + fr / 2];
    return [-w / 2 - fr / 2, h / 2 - (u - 2 * w - h)];
  };
  return (
    <g transform={`translate(${f(x)} ${f(y + bobY)}) scale(${f(sc)})`} opacity={clamp01(open * 3)}>
      <defs>
        <clipPath id={id}>
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} />
        </clipPath>
      </defs>
      <rect x={-w / 2 - fr - 40} y={-h / 2 - fr - 40} width={w + 2 * fr + 80} height={h + 2 * fr + 80} rx={80} fill={K.pinkLight} opacity={0.35} />
      {/* little hover jets of water under the screen */}
      {[-w * 0.3, w * 0.3].map((jx, i) => (
        <g key={i} transform={`translate(${f(jx)} ${h / 2 + fr})`}>
          <path d={`M-14 -4 L14 -4 L0 ${f(26 + Math.sin(t * 9 + i) * 6)}Z`} fill={K.aquaLight} opacity={0.8} />
          {arr(3).map((k) => {
            const u = (t * 1.6 + k / 3 + i * 0.4) % 1;
            return <circle key={k} cx={Math.sin(t * 5 + k) * 6} cy={14 + u * 40} r={7 * (1 - u) + 2} fill={K.white} opacity={0.85 * (1 - u)} />;
          })}
        </g>
      ))}
      <rect x={-w / 2 - fr} y={-h / 2 - fr} width={w + 2 * fr} height={h + 2 * fr} rx={40} fill={K.lilac} {...ol(K.lilac)} />
      <rect x={-w / 2 - fr + 8} y={-h / 2 - fr + 8} width={w + 2 * fr - 16} height={h + 2 * fr - 16} rx={34} fill="none" stroke={K.pink} strokeWidth={6} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={bg} {...ol(bg)} />
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(${-w / 2} ${-h / 2})`}>{children}</g>
        {/* glass sheen */}
        <path d={`M${-w / 2} ${-h / 2 + h * 0.45} L${-w / 2 + w * 0.3} ${-h / 2} L${-w / 2 + w * 0.42} ${-h / 2} L${-w / 2} ${-h / 2 + h * 0.62}Z`} fill={K.white} opacity={0.18} />
      </g>
      {/* drops on the corners + sparkles running around the edge */}
      {[
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ].map(([sx, sy], i) => (
        <g key={i} transform={`translate(${sx * (w / 2 + fr / 2)} ${sy * (h / 2 + fr / 2)}) scale(0.9)`}>
          <path d={DROP} fill={K.aqua} {...ol(K.aqua, 2)} />
          <ellipse cx={-6} cy={2} rx={4} ry={7} fill={K.white} opacity={0.85} />
        </g>
      ))}
      {arr(14).map((i) => {
        const [ex, ey] = edge(t * 160 + (i / 14) * per);
        return <Sparkle key={i} x={ex} y={ey} s={0.9 + 0.5 * Math.sin(t * 5 + i)} c={i % 3 === 0 ? K.gold : K.sparkle} />;
      })}
    </g>
  );
};
export const SkyScreen = important(SkyScreenArt);

// ---------------------------------------------------------------- TUNNEL
// Screen-filling spiral tunnel of water rushing past. Kids go in `children` (world = screen with the default cam).
const TUN_COLS = ["#1f86e0", "#38b6ff", "#3fe6d6", "#a8e6ff", "#b58cff", "#5ccbff", "#22cfc4", "#e0ccff"];
export const Tunnel: React.FC<{
  readonly t: number;
  readonly speed?: number; // 0..1 rush speed
  readonly spin?: number; // spin rate (1 = normal, negative = other way)
  readonly cam?: Cam;
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, speed = 1, spin = 1, cam = CAM0, behind, children, front, overlay }) => {
  const v = useView();
  const cx = v.w / 2;
  const cy = v.h / 2;
  const N = 16;
  // travelled distance: a little always, more with speed
  const dist = t * (0.08 + speed * 0.3);
  const rings = arr(N)
    .map((i) => {
      const u = (i / N + dist) % 1;
      return { i, u, r: 26 * Math.pow(100, u) };
    })
    .sort((a, b) => b.r - a.r);
  const rot = t * spin * 38;
  return (
    <AbsoluteFill style={{ backgroundColor: "#1f86e0" }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="kdTunGlow">
            <stop offset="0" stopColor={K.white} stopOpacity="1" />
            <stop offset="0.4" stopColor={K.aquaLight} stopOpacity="0.7" />
            <stop offset="1" stopColor={K.aquaLight} stopOpacity="0" />
          </radialGradient>
        </defs>
        <g transform={`translate(${cx + Math.sin(t * 0.7) * 30} ${cy + Math.cos(t * 0.6) * 20})`}>
          {rings.map(({ i, r }) => {
            const c = TUN_COLS[i % TUN_COLS.length];
            return (
              <g key={i} transform={`rotate(${f(rot + i * 14)})`}>
                <path d={wavyCircle(r, 0.07, 5, t * 3 * spin + i, 44)} fill={c} {...ol(c, Math.max(2, r * 0.012))} />
                <path d={wavyCircle(r * 0.93, 0.07, 5, t * 3 * spin + i + 0.3, 44)} fill="none" stroke={K.white} strokeWidth={Math.max(1.5, r * 0.012)} opacity={0.35} strokeDasharray={`${f(r * 0.5)} ${f(r * 0.35)}`} />
              </g>
            );
          })}
          {/* spiral streaks of foam */}
          <g transform={`rotate(${f(t * spin * 90)})`}>
            {arr(6).map((k) => {
              const pts = arr(40).map((j) => {
                const a = (j / 39) * 13 + (k / 6) * Math.PI * 2;
                const rr = 18 * Math.exp(0.3 * (j / 39) * 15);
                return [Math.cos(a) * rr, Math.sin(a) * rr] as const;
              });
              return <path key={k} d={smooth(pts, false)} stroke={K.white} strokeWidth={9} fill="none" opacity={0.28} strokeLinecap="round" />;
            })}
          </g>
          <circle r={300} fill="url(#kdTunGlow)" />
          {/* speed lines */}
          {arr(28).map((i) => {
            const a = R(`tl${i}`) * Math.PI * 2 + t * spin * 0.4;
            const u = (R(`tu${i}`) + t * (0.3 + speed * 0.9)) % 1;
            const d0 = 80 * Math.pow(16, u);
            const d1 = d0 * (1.15 + speed * 0.25);
            return <path key={i} d={`M${f(Math.cos(a) * d0)} ${f(Math.sin(a) * d0)} L${f(Math.cos(a) * d1)} ${f(Math.sin(a) * d1)}`} stroke={K.white} strokeWidth={2 + u * 8} strokeLinecap="round" opacity={0.6 * Math.min(1, u * 4)} />;
          })}
          {/* bubbles and sparkles rushing out */}
          {arr(44).map((i) => {
            const a = R(`ba${i}`) * Math.PI * 2 + t * spin * 0.6;
            const u = (R(`bu${i}`) + t * (0.12 + speed * 0.42)) % 1;
            const d = 40 * Math.pow(30, u);
            const x = Math.cos(a) * d;
            const y = Math.sin(a) * d;
            return i % 4 === 0 ? <Sparkle key={i} x={x} y={y} s={0.6 + u * 2.4} o={Math.min(1, u * 5)} /> : <Bubble key={i} x={x} y={y} r={4 + u * 30} c={BUB_COLS[i % 4]} o={Math.min(1, u * 5)} />;
          })}
        </g>
        <Layer cam={cam} p={1}>
          {behind}
          {children}
          {front}
        </Layer>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- LAGOON
const LAG_SKY = { top: "#79cfff", mid: "#c9b6ff", bot: "#ffcdeb" };
export const Lagoon: React.FC<{
  readonly t: number;
  readonly cam?: Cam;
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam = CAM0, behind, children, front, overlay }) => {
  const v = useView();
  const pads = [...PADS].sort((a, b) => a.y - b.y);
  return (
    <AbsoluteFill style={{ backgroundColor: LAG_SKY.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <DreamSky id="kdLagSky" {...LAG_SKY} t={t} />
        <Layer cam={cam} p={0.05}>
          <circle cx={380} cy={190} r={170 + Math.sin(t) * 6} fill={K.pinkLight} opacity={0.35} />
          <circle cx={380} cy={190} r={100} fill="#fff1d0" opacity={0.7} />
          <circle cx={380} cy={190} r={70} fill="#fff6dc" {...ol("#ffe9b0", 2)} />
        </Layer>
        <Layer cam={cam} p={0.12}>
          <Clouds t={t} seed="lagc" n={7} y0={80} y1={330} c="#fff0fa" />
        </Layer>
        <Layer cam={cam} p={0.2}>
          <path d="M-1600 700 L-1100 420 L-800 520 L-400 380 L0 520 L400 430 L700 560 L900 500 L1100 600 L2000 420 L2500 540 L3000 400 L3600 700Z" fill="#c3b0ff" {...ol("#c3b0ff", 2)} />
          <FarPeak x={1480} y={700} s={0.9} t={t} />
        </Layer>
        <Layer cam={cam} p={0.4}>
          <path d="M-1600 640 C-1100 520 -700 560 -300 610 C100 520 500 540 900 600 C1300 520 1800 540 2300 610 C2800 530 3300 560 3800 620 L3800 1400 L-1600 1400Z" fill="#7fe3c8" {...ol("#7fe3c8", 2)} />
          <GlowFall x={-120} top={520} bot={660} w={46} t={t} />
          <GlowFall x={640} top={540} bot={668} w={40} t={t + 1} />
          <GlowFall x={2600} top={530} bot={664} w={48} t={t + 2} />
          {[-700, -380, 200, 1050, 1250, 2050, 2350, 3000].map((x, i) => (
            <BubbleTree key={i} x={x} y={640} s={0.32 + (i % 3) * 0.05} t={t} seed={i} />
          ))}
        </Layer>
        <Layer cam={cam} p={0.65}>
          {/* near shore: a lilac cliff with a big glowing waterfall + bubble trees */}
          <path d="M-1800 720 C-1200 690 -600 700 0 712 C600 690 1200 700 1800 712 C2400 694 3000 700 3800 716 L3800 900 L-1800 900Z" fill={K.mint} {...ol(K.mint, 2)} />
          <path d="M1760 720 L1800 360 L1880 300 L2060 290 L2160 340 L2200 720Z" fill="#c9a8ff" {...ol("#c9a8ff", 2)} />
          <path d="M1800 360 L1880 300 L1960 296 L1900 720 L1760 720Z" fill="#d8bfff" />
          <GlowFall x={1990} top={300} bot={712} w={86} t={t} />
          <path d="M-1500 720 L-1460 440 L-1360 400 L-1240 430 L-1200 720Z" fill="#c9a8ff" {...ol("#c9a8ff", 2)} />
          <GlowFall x={-1330} top={410} bot={712} w={60} t={t + 0.5} />
          <BubbleTree x={-420} y={716} s={0.75} t={t} seed={1} />
          <BubbleTree x={40} y={712} s={0.6} t={t} seed={2} />
          <BubbleTree x={1560} y={712} s={0.66} t={t} seed={3} />
          <BubbleTree x={2500} y={712} s={0.8} t={t} seed={0} />
          <BubbleTree x={3200} y={716} s={0.7} t={t} seed={2} />
        </Layer>
        <Layer cam={cam} p={1}>
          <defs>
            <linearGradient id="kdLagW" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8ff3ec" />
              <stop offset="0.35" stopColor="#47d6e6" />
              <stop offset="1" stopColor="#2f9df0" />
            </linearGradient>
          </defs>
          <rect x={-3000} y={LAGOON.waterY} width={8000} height={2600} fill="url(#kdLagW)" />
          <path d={`M-3000 ${LAGOON.waterY} L5000 ${LAGOON.waterY}`} stroke={K.white} strokeWidth={5} opacity={0.6} />
          {/* reflection glow of the waterfall + shimmer dashes */}
          <rect x={1900} y={LAGOON.waterY} width={180} height={260} fill={K.white} opacity={0.18} rx={60} />
          {arr(70).map((i) => {
            const y = LAGOON.waterY + 20 + Math.pow(R(`ls${i}`), 1.3) * 1100;
            const x = -1400 + R(`lx${i}`) * 4800 + Math.sin(t * 0.8 + i) * 16;
            const w = 30 + (y - LAGOON.waterY) * 0.12;
            return <rect key={i} x={x} y={y} width={w} height={4 + (y - 700) * 0.006} rx={3} fill={K.white} opacity={0.25 + 0.35 * (0.5 + 0.5 * Math.sin(t * 2.2 + i))} />;
          })}
          {/* ripple rings around pads */}
          {pads.map((p, i) => {
            const u = (t * 0.35 + i * 0.37) % 1;
            return <ellipse key={i} cx={p.x} cy={p.y + 14 * p.s} rx={240 * p.s * (1.05 + u * 0.35)} ry={72 * p.s * (1.05 + u * 0.35)} fill="none" stroke={K.white} strokeWidth={3} opacity={0.5 * (1 - u)} />;
          })}
          <Twinkles seed="lagw" n={26} box={[-1200, 720, 3200, 1500]} t={t} s={1.1} />
          {behind}
          {pads.filter((p) => p.y < 1080).map((p, i) => (
            <LilyPad key={i} x={p.x} y={p.y} s={p.s} t={t} flower={p.flower} c={i % 3 === 1 ? "#7fe8b0" : K.mint} />
          ))}
          <Rising seed="lagb" n={12} x0={-400} x1={2400} y0={1000} y1={200} t={t} r={12} />
          {children}
          {pads.filter((p) => p.y >= 1080).map((p, i) => (
            <LilyPad key={i} x={p.x} y={p.y} s={p.s} t={t} flower={p.flower} />
          ))}
          {front}
        </Layer>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- JOURNEY (wide panorama x 0…6000)
// Feet y along the path (flat 910, rising over the ice mountain's shoulder 2150…2850 up to 640)
export const JOURNEY_Y = (x: number) => (x > 2150 && x < 2850 ? 910 - 270 * (0.5 - 0.5 * Math.cos(((x - 2150) / 700) * Math.PI * 2)) : 910);
export const SPOT = {
  start: 250,
  river: 1060, // river centre (banks ≈ 830…1290 at the path)
  stones: [880, 990, 1110, 1230] as readonly number[], // stepping stones on the path (feet y ≈ 905)
  iceMountain: 2500, // the path climbs its shoulder 2150…2850 (top y 640 at 2500) — use JOURNEY_Y(x)
  trees: [3350, 3620, 3900, 4180, 4450] as readonly number[], // drop-leaf trees (behind the path)
  treesMid: 3900,
  gate: 5200, // gate centre; doors span 4920…5480; walk through at x 5200
  gateFront: 5000, // where to stop and look up at the sign
  end: 5900,
};
// Wide-set scales (actors smaller than in close sets)
export const JOURNEY_S = { kid: 0.55, wally: 0.6, feet: 910 };
export const GATE = { x: 5200, sign: [5200, 210] as P2, doorL: 4920, doorR: 5480, doorTop: 360, ground: 900 };

// A tree whose leaves are water drops. Base at (x, y), ~560·s tall.
const LEAF_DROPS = arr(34).map((i) => {
  const a = i * 2.39996;
  const d = Math.sqrt((i + 0.5) / 34) * 175;
  return { x: Math.cos(a) * d * 1.1, y: -340 + Math.sin(a) * d * 0.9, r: a, k: i };
});
const LEAF_COLS = ["#38b6ff", "#3fe6d6", "#7fd0ff", "#22cfc4", "#a8e6ff"];
export const DropTree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly seed?: number }> = ({ x, y, s = 1, t, seed = 0 }) => {
  const trunk = "#b07ae0";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-30 0 C-24 -100 -26 -190 -14 -250 L-60 -320 L-48 -330 L-6 -280 L0 -340 L14 -340 L12 -270 L56 -320 L68 -308 L18 -244 C26 -180 24 -100 30 0Z" fill={trunk} {...ol(trunk)} />
      <circle cx={0} cy={-340} r={200} fill={K.aquaLight} opacity={0.22} />
      {LEAF_DROPS.map((d) => {
        const c = LEAF_COLS[(d.k + seed) % LEAF_COLS.length];
        const sw = Math.sin(t * 1.8 + d.k * 0.7 + seed) * 10;
        return (
          <g key={d.k} transform={`translate(${f(d.x)} ${f(d.y)}) rotate(${f(sw + (d.x / 175) * 25)}) scale(1.25)`}>
            <path d={DROP} fill={c} {...ol(c, 2)} />
            <ellipse cx={-6} cy={4} rx={4} ry={7} fill={K.white} opacity={0.8} />
          </g>
        );
      })}
      {/* a drop falling off now and then */}
      {arr(2).map((i) => {
        const u = (t * 0.3 + i * 0.5 + seed * 0.21) % 1;
        const fx = -80 + i * 150;
        return (
          <g key={i} transform={`translate(${fx} ${f(mix(-220, -10, ease(u)))}) scale(0.8)`} opacity={u < 0.9 ? 1 : (1 - u) * 10}>
            <path d={DROP} fill={K.blue} {...ol(K.blue, 2)} />
          </g>
        );
      })}
      <Sparkle x={-110} y={-430} s={1 + 0.6 * Math.sin(t * 3 + seed)} />
      <Sparkle x={120} y={-300} s={1 + 0.6 * Math.sin(t * 2.4 + seed + 2)} />
    </g>
  );
};

// Faceted ice mountain (background). Base centre (x, y).
const IceMountain: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-560 0 L-330 -520 L-200 -440 L0 -1020 L170 -560 L290 -640 L560 0Z" fill={K.iceMid} {...ol(K.iceMid)} />
    <path d="M-560 0 L-330 -520 L-200 -440 L0 -1020 L-60 -400 L-250 0Z" fill={K.ice} {...ol(K.ice, 2)} />
    <path d="M0 -1020 L170 -560 L290 -640 L560 0 L200 0 L60 -480Z" fill={K.iceDeep} {...ol(K.iceDeep, 2)} />
    <path d="M-120 -700 L0 -1020 L60 -800 L0 -760Z" fill={K.white} opacity={0.85} />
    <path d="M-330 -520 L-260 -300 L-380 -200" stroke={K.white} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
    <Twinkles seed="icem" n={14} box={[-400, -950, 400, -60]} t={t} s={1.3} />
  </g>
);

// The gate into the Land of Lost Drops. gate 0 = shut, 1 = swung wide open (inward).
const Gate: React.FC<{ readonly t: number; readonly gate: number }> = ({ t, gate }) => {
  const e = ease(clamp01(gate));
  const { doorL, doorR, doorTop, ground } = GATE;
  const W = (doorR - doorL) / 2;
  const stone = "#5fcfd8";
  const stoneHi = "#9ff0f0";
  const doorC = "#4aa8e8";
  const panel = "#86d2ff";
  // perspective door quad: u across (0 hinge → 1 free edge), w down (0 top → 1 bottom)
  const door = (hinge: number, dir: number) => {
    const xf = hinge + dir * W * (1 - 0.86 * e);
    const pt = (u: number, w: number): P2 => [mix(hinge, xf, u), mix(mix(doorTop, doorTop + 34 * e, u), mix(ground, ground - 34 * e, u), w)];
    const quad = (u0: number, u1: number, w0: number, w1: number) => poly([pt(u0, w0), pt(u1, w0), pt(u1, w1), pt(u0, w1)]);
    const shade = colorMix(doorC, "#2a6fc0", e * 0.5);
    return (
      <g>
        <path d={quad(0, 1, 0, 1)} fill={shade} {...ol(doorC)} />
        <path d={quad(0.12, 0.88, 0.06, 0.46)} fill={panel} {...ol(panel, 2)} />
        <path d={quad(0.12, 0.88, 0.54, 0.94)} fill={panel} {...ol(panel, 2)} />
        {[0.1, 0.5, 0.9].map((w) => {
          const [bx, by] = pt(0.06, w);
          return <circle key={w} cx={bx} cy={by} r={9 * (1 - 0.4 * e)} fill={K.gold} {...ol(K.gold, 1.6)} />;
        })}
        {(() => {
          const [hx, hy] = pt(0.86, 0.52);
          return <circle cx={hx} cy={hy} r={16 * (1 - 0.5 * e)} fill={K.gold} {...ol(K.gold, 2)} />;
        })()}
        {(() => {
          const [dx, dy] = pt(0.5, 0.26);
          return (
            <g transform={`translate(${f(dx)} ${f(dy)}) scale(${f(2.4 * (1 - 0.8 * e))} 2.4)`}>
              <path d={DROP} fill={K.aqua} {...ol(K.aqua, 1.2)} />
            </g>
          );
        })()}
      </g>
    );
  };
  return (
    <g>
      {/* crystal walls either side */}
      {[
        [4200, 4810],
        [5590, 6900],
      ].map(([a, b], i) => (
        <g key={i}>
          <path d={`M${a} ${ground} L${a} 620 Q${(a + b) / 2} 590 ${b} 620 L${b} ${ground}Z`} fill={stone} {...ol(stone)} />
          <rect x={i === 0 ? a - 30 : b - 30} y={570} width={60} height={ground - 570} rx={22} fill={stone} {...ol(stone)} />
          <circle cx={i === 0 ? a : b} cy={560} r={26} fill={K.aqua} {...ol(K.aqua)} />
          {arr(Math.floor((b - a) / 90)).map((k) => (
            <path key={k} d={`M${a + 20 + k * 90} 640 L${a + 60 + k * 90} 600 L${a + 100 + k * 90} 640`} fill={stoneHi} {...ol(stoneHi, 2)} />
          ))}
          {arr(Math.floor((b - a) / 130)).map((k) => (
            <rect key={k} x={a + 30 + k * 130} y={700 + (k % 2) * 80} width={80} height={44} rx={12} fill={stoneHi} opacity={0.55} />
          ))}
        </g>
      ))}
      {/* the opening shows a peek of the grey-blue land inside */}
      <defs>
        <linearGradient id="kdGateIn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8d9ad8" />
          <stop offset="1" stopColor="#b9bfe6" />
        </linearGradient>
      </defs>
      <rect x={doorL} y={doorTop} width={doorR - doorL} height={ground - doorTop} fill="url(#kdGateIn)" />
      <path d={`M${doorL} 760 Q${GATE.x} 730 ${doorR} 760 L${doorR} ${ground} L${doorL} ${ground}Z`} fill="#a3b0de" />
      <g transform={`translate(${GATE.x} 480) rotate(${f(t * 50)})`}>
        <Blob c={arr(6).map((k) => [Math.cos(k) * 50, Math.sin(k) * 26, 40] as const)} fill="#4a4268" w={1.6} />
        <path d="M-40 0 A40 20 0 1 1 30 10" stroke="#7a70a8" strokeWidth={5} fill="none" />
      </g>
      <ellipse cx={GATE.x - 80} cy={840} rx={90} ry={16} fill="#7d93d8" />
      {/* doors (drawn behind pillars) */}
      {door(doorL, 1)}
      {door(doorR, -1)}
      {/* pillars + arch */}
      {[doorL - 110, doorR].map((px, i) => (
        <g key={i}>
          <rect x={px} y={300} width={110} height={ground - 300} rx={14} fill={stone} {...ol(stone)} />
          <rect x={px + 14} y={330} width={24} height={ground - 360} rx={12} fill={stoneHi} opacity={0.7} />
          {arr(4).map((k) => (
            <rect key={k} x={px - 6} y={420 + k * 130} width={122} height={14} rx={7} fill={colorMix(stone, "#2fa0b0", 0.3)} />
          ))}
          <g transform={`translate(${px + 55} 262) scale(2.1)`}>
            <circle r={26 + Math.sin(t * 2 + i) * 3} cy={6} fill={K.aquaLight} opacity={0.4} />
            <path d={DROP} fill={K.aqua} {...ol(K.aqua, 1.4)} />
            <ellipse cx={-6} cy={4} rx={4} ry={7} fill={K.white} opacity={0.85} />
          </g>
        </g>
      ))}
      <path d={`M${doorL - 110} 360 Q${GATE.x} 230 ${doorR + 110} 360 L${doorR + 110} 310 Q${GATE.x} 180 ${doorL - 110} 310Z`} fill={stone} {...ol(stone)} />
      {/* the sign */}
      <g transform={`translate(${GATE.sign[0]} ${GATE.sign[1] + Math.sin(t * 1.5) * 2})`}>
        <rect x={-340} y={-88} width={680} height={176} rx={44} fill="#8f6bff" {...ol("#8f6bff", 3)} />
        <rect x={-322} y={-70} width={644} height={140} rx={34} fill="none" stroke={K.pink} strokeWidth={5} />
        <text x={0} y={-16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={46} fill="#fff27a" stroke="#5a2fc0" strokeWidth={8} paintOrder="stroke" strokeLinejoin="round">
          THE LAND OF
        </text>
        <text x={0} y={60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={84} fill="#fff27a" stroke="#5a2fc0" strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">
          LOST DROPS
        </text>
        {arr(6).map((i) => (
          <Sparkle key={i} x={-330 + i * 132} y={-96 + (i % 2) * 192} s={1 + 0.6 * Math.sin(t * 3.5 + i)} c={i % 2 ? K.gold : K.sparkle} />
        ))}
      </g>
    </g>
  );
};

const JOUR_SKY = { top: "#6fcaff", mid: "#bfb3ff", bot: "#ffd3ec" };
export const Journey: React.FC<{
  readonly t: number;
  readonly cam?: Cam;
  readonly gate?: number; // 0 shut → 1 open
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam = CAM0, gate = 0, behind, children, front, overlay }) => {
  const v = useView();
  const pathTop = arr(161).map((i) => {
    const x = -2000 + i * 62.5;
    return [x, JOURNEY_Y(x) - 34] as const;
  });
  const pathBot = [...pathTop].reverse().map(([x]) => [x, JOURNEY_Y(x) + 46] as const);
  const river = { x: SPOT.river };
  return (
    <AbsoluteFill style={{ backgroundColor: JOUR_SKY.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <DreamSky id="kdJouSky" {...JOUR_SKY} t={t} />
        <Layer cam={cam} p={0.12}>
          <Clouds t={t} seed="jouc" n={9} y0={70} y1={320} span={5200} c="#fff0fa" />
        </Layer>
        <Layer cam={cam} p={0.2}>
          <path d="M-1600 720 L-1100 430 L-800 520 L-400 390 L0 520 L400 420 L800 560 L1300 430 L1800 540 L2400 420 L3000 560 L3500 420 L4200 720Z" fill="#c3b0ff" {...ol("#c3b0ff", 2)} />
          <FarPeak x={2300} y={720} s={0.95} t={t} />
        </Layer>
        <Layer cam={cam} p={0.4}>
          <path d="M-1600 660 C-1100 560 -700 590 -300 640 C100 560 500 580 900 630 C1300 560 1800 580 2300 640 C2800 560 3300 590 3800 640 C4300 570 4800 590 5600 650 L5600 1400 L-1600 1400Z" fill="#8fe6cf" {...ol("#8fe6cf", 2)} />
          <GlowFall x={300} top={560} bot={650} w={36} t={t} />
          <GlowFall x={3100} top={560} bot={650} w={36} t={t + 1.3} />
          {arr(14).map((i) => (
            <BubbleTree key={i} x={-1300 + i * 480 + (i % 3) * 60} y={650} s={0.26 + (i % 3) * 0.05} t={t} seed={i} />
          ))}
        </Layer>
        <Layer cam={cam} p={0.65}>
          <path d="M-1600 760 C-800 730 0 750 800 735 C1600 722 2400 748 3200 736 C4000 724 4800 748 6800 738 L6800 900 L-1600 900Z" fill="#7fe8b8" {...ol("#7fe8b8", 2)} />
          {arr(22).map((i) => {
            const x = -1400 + i * 360 + (i % 4) * 40;
            return i % 3 === 0 ? <DropTree key={i} x={x} y={752} s={0.42} t={t} seed={i} /> : <BubbleTree key={i} x={x} y={752} s={0.4 + (i % 2) * 0.08} t={t} seed={i} />;
          })}
        </Layer>
        <Layer cam={cam} p={1}>
          {/* meadow ground */}
          <path d="M-2200 790 C-1200 770 0 795 1200 780 C2400 768 3600 795 4800 782 C6000 770 7200 792 8400 785 L8400 3200 L-2200 3200Z" fill={K.mint} />
          {arr(40).map((i) => (
            <path key={i} d={`M${-2200 + i * 270} 790 L${-2090 + i * 270} 790 L${-1830 + i * 270} 1500 L${-1950 + i * 270} 1500Z`} fill="#7cefbd" opacity={0.55} />
          ))}
          {/* glowing flowers in the grass */}
          {arr(80).map((i) => {
            const x = -1800 + R(`jf${i}`) * 9000;
            const y = 800 + Math.pow(R(`jg${i}`), 0.8) * 420;
            if (Math.abs(y - 910) < 70 || (x > 700 && x < 1420) || (x > 2100 && x < 2900)) return null;
            const c = [K.pink, K.lilac, K.gold, K.blueLight][i % 4];
            return (
              <g key={i} transform={`translate(${f(x)} ${f(y)}) rotate(${f(Math.sin(t * 1.5 + i) * 6)})`}>
                <path d="M0 0 L0 -26" stroke={K.mintDark} strokeWidth={4} strokeLinecap="round" />
                {arr(5).map((k) => (
                  <circle key={k} cx={Math.cos(k * 1.256) * 9} cy={-30 + Math.sin(k * 1.256) * 9} r={7} fill={c} {...ol(c, 1.4)} />
                ))}
                <circle cx={0} cy={-30} r={5} fill={K.white} />
              </g>
            );
          })}
          <IceMountain x={SPOT.iceMountain} y={800} t={t} />
          {SPOT.trees.map((x, i) => (
            <DropTree key={i} x={x} y={828} s={0.95 + (i % 2) * 0.12} t={t} seed={i} />
          ))}
          {/* the icy shoulder the path climbs */}
          <path d={`${smooth(arr(33).map((i) => [2100 + i * 25, JOURNEY_Y(2100 + i * 25) - 40] as const), false)} L2900 975 Q2500 1000 2100 975Z`} fill={K.ice} {...ol(K.ice)} />
          <path d="M2260 960 Q2500 780 2740 960Z" fill={K.iceMid} opacity={0.55} />
          <Twinkles seed="icesh" n={6} box={[2250, 700, 2750, 950]} t={t} s={1} />
          {/* the path */}
          <path d={smooth([...pathTop, ...pathBot])} fill="#ffe3f2" {...ol("#ffe3f2")} />
          {arr(90).map((i) => {
            const x = -1900 + i * 110 + (i % 3) * 20;
            return <ellipse key={i} cx={x} cy={JOURNEY_Y(x) + ((i % 3) - 1) * 18} rx={9} ry={5} fill={i % 2 ? K.lilacLight : K.pinkLight} {...ol(i % 2 ? K.lilacLight : K.pinkLight, 1.4)} />;
          })}
          {/* the sparkling river with stepping stones */}
          <defs>
            <linearGradient id="kdRiver" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#9ff6ff" />
              <stop offset="1" stopColor="#38a8ff" />
            </linearGradient>
          </defs>
          <path d={`M${river.x - 60} 782 C${river.x - 140} 860 ${river.x - 230} 900 ${river.x - 250} 960 C${river.x - 280} 1100 ${river.x - 340} 1300 ${river.x - 400} 1700 L${river.x + 400} 1700 C${river.x + 340} 1300 ${river.x + 280} 1100 ${river.x + 250} 960 C${river.x + 230} 900 ${river.x + 140} 860 ${river.x + 60} 782Z`} fill="url(#kdRiver)" {...ol("#7fe0ff")} />
          {arr(8).map((i) => {
            const k = (i - 3.5) / 3.5;
            return <path key={i} d={`M${river.x + k * 40} 790 C${river.x + k * 150} 880 ${river.x + k * 230} 1000 ${river.x + k * 330} 1500`} stroke={K.white} strokeWidth={5} fill="none" strokeDasharray="40 70" strokeDashoffset={-t * 120 - i * 25} strokeLinecap="round" opacity={0.7} />;
          })}
          <Twinkles seed="jriv" n={16} box={[river.x - 240, 800, river.x + 240, 1200]} t={t} s={1.2} />
          <Blob c={[[river.x - 70, 784, 26], [river.x - 30, 776, 22], [river.x + 50, 782, 28], [river.x + 90, 788, 18]]} fill={K.rock} w={2} />
          {SPOT.stones.map((x, i) => (
            <g key={i} transform={`translate(${x} ${912 + Math.sin(i * 2) * 4})`}>
              <ellipse cx={0} cy={14} rx={58} ry={18} fill={K.white} opacity={0.5 + 0.2 * Math.sin(t * 3 + i)} />
              <ellipse cx={0} cy={8} rx={50} ry={20} fill={K.lilacDeep} {...ol(K.lilacDeep, 2)} />
              <ellipse cx={0} cy={0} rx={50} ry={20} fill={i % 2 ? K.lilacLight : "#d6c4ff"} {...ol("#d6c4ff", 2)} />
              <ellipse cx={-14} cy={-6} rx={18} ry={5} fill={K.white} opacity={0.7} />
            </g>
          ))}
          {behind}
          <Gate t={t} gate={gate} />
          {children}
          {front}
        </Layer>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- LOST LAND pieces
// A bucket (side view). Origin = bottom centre; ~110 wide, 100 tall at s = 1.
export const KBucket: React.FC<{ readonly c: string; readonly s?: number; readonly spots?: boolean; readonly broken?: boolean; readonly rot?: number; readonly x?: number; readonly y?: number }> = ({ c, s = 1, spots = false, broken = false, rot = 0, x = 0, y = 0 }) => {
  const rim = colorMix(c, K.white, 0.35);
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${rot}) scale(${s})`}>
      <path d="M-44 0 L-55 -92 L55 -92 L44 0Z" fill={c} {...ol(c)} />
      {broken && <path d="M55 -92 L30 -92 L36 -70 L24 -56 L40 -40 L48 -30Z" fill="#9aa6d8" {...ol("#9aa6d8", 2)} />}
      {broken && <path d="M-30 -60 L-20 -46 L-28 -34 L-16 -20" stroke={colorMix(c, "#2a1a3a", 0.5)} strokeWidth={3} fill="none" strokeLinecap="round" />}
      {spots && [[-24, -60], [10, -36], [24, -70], [-10, -18]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={8} fill={K.white} />)}
      <ellipse cx={0} cy={-92} rx={57} ry={12} fill={rim} {...ol(rim, 2)} />
      <ellipse cx={0} cy={-92} rx={46} ry={7} fill={colorMix(c, "#3a2050", 0.35)} />
      <path d="M-52 -88 Q0 -150 52 -88" stroke="#8a96c8" strokeWidth={5} fill="none" />
      <rect x={-36} y={-80} width={10} height={60} rx={5} fill={K.white} opacity={0.35} />
    </g>
  );
};
export const BrokenBucket: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string; readonly t: number }> = ({ x, y, s = 1, c = "#ff6a8a", t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={-20} cy={4} rx={110} ry={18} fill="#8fb4f0" {...ol("#8fb4f0", 2)} />
    <ellipse cx={-50} cy={4} rx={50 + Math.sin(t * 2) * 6} ry={8} fill="none" stroke={K.white} strokeWidth={2} opacity={0.6} />
    <KBucket c={c} broken rot={-78} x={30} y={-6} />
  </g>
);

const BM_COLS = ["#ff5a5a", "#ffd23f", "#38b6ff", "#ff7fc8", "#5fe36a", "#a05cff", "#ff9a3d", "#3fe6d6"];
const BM_ROWS = [6, 5, 4, 3, 2, 1];
// The mountain of buckets. Origin = bottom centre; ~680 wide, ~560 tall at s = 1.
const BucketMountainArt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => {
  let n = 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={380} ry={30} fill="#7f8dc8" opacity={0.4} />
      {BM_ROWS.map((cnt, r) =>
        arr(cnt).map((k) => {
          const i = n++;
          const bx = (k - (cnt - 1) / 2) * 112 + (R(`bmx${i}`) - 0.5) * 16;
          const by = -r * 88;
          const rot = (R(`bmr${i}`) - 0.5) * 18 + (r === 5 ? Math.sin(t * 2.2) * 5 : 0);
          return <KBucket key={i} c={BM_COLS[i % BM_COLS.length]} spots={i % 4 === 1} x={bx} y={by} rot={rot} s={0.98 + R(`bms${i}`) * 0.08} />;
        }),
      )}
      {/* a few small ones tumbled at the foot */}
      <KBucket c="#ffd23f" x={-330} y={0} rot={-70} s={0.7} />
      <KBucket c="#ff7fc8" spots x={350} y={0} rot={80} s={0.75} />
      <Sparkle x={0} y={-560} s={1.5 + 0.5 * Math.sin(t * 3)} c={K.gold} />
    </g>
  );
};
export const BucketMountain = important(BucketMountainArt);

// The clanking collector machine. Origin = bottom centre; body ~700 wide, ~820 tall (pipes run up out of frame).
const MachineArt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number; readonly on?: number }> = ({ x, y, s = 1, t, on = 1 }) => {
  const body = "#8f7fe8";
  const panel = "#b3a6ff";
  const pipe = "#4fc6dc";
  const brass = "#ffc94d";
  const jit = on * Math.sin(t * 31) * 2;
  const pist = (k: number) => on * (0.5 + 0.5 * Math.sin(t * 6 + k * Math.PI));
  const level = 0.55 + Math.sin(t * 1.3) * 0.05;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={380} ry={30} fill="#6f7cc0" opacity={0.4} />
      {/* collecting pipes running up out of frame */}
      {[-1, 1].map((d) => (
        <g key={d}>
          <path d={`M${d * 300} -420 L${d * 420} -420 Q${d * 470} -420 ${d * 470} -470 L${d * 470} -1500`} stroke={colorMix(pipe, "#1f7f9a", 0.3)} strokeWidth={56} fill="none" />
          <path d={`M${d * 300} -420 L${d * 420} -420 Q${d * 470} -420 ${d * 470} -470 L${d * 470} -1500`} stroke={pipe} strokeWidth={48} fill="none" />
          <path d={`M${d * 458} -480 L${d * 458} -1500`} stroke={K.white} strokeWidth={8} opacity={0.4} />
          {[-700, -1000, -1300].map((py) => (
            <rect key={py} x={d * 470 - 34} y={py} width={68} height={22} rx={6} fill={brass} {...ol(brass, 2)} />
          ))}
        </g>
      ))}
      <g transform={`translate(${f(jit)} 0)`}>
        {/* stubby feet */}
        {[-230, -80, 80, 230].map((lx) => (
          <rect key={lx} x={lx - 30} y={-40} width={60} height={40} rx={12} fill={colorMix(body, "#4a3a9a", 0.3)} {...ol(body)} />
        ))}
        {/* pistons on the sides */}
        {[-1, 1].map((d, k) => (
          <g key={d} transform={`translate(${d * 335} 0)`}>
            <rect x={-22} y={-330 - pist(k) * 60} width={44} height={150} rx={8} fill={K.metal} {...ol(K.metal)} />
            <rect x={-34} y={-200} width={68} height={170} rx={14} fill={colorMix(body, "#4a3a9a", 0.2)} {...ol(body)} />
            <rect x={-40} y={-344 - pist(k) * 60} width={80} height={24} rx={10} fill={brass} {...ol(brass, 2)} />
          </g>
        ))}
        {/* main body */}
        <rect x={-300} y={-600} width={600} height={570} rx={60} fill={body} {...ol(body)} />
        <rect x={-270} y={-570} width={540} height={510} rx={44} fill={panel} {...ol(panel, 2)} />
        {arr(10).map((i) => (
          <circle key={i} cx={-280 + (i % 5) * 140} cy={i < 5 ? -585 : -45} r={8} fill={brass} {...ol(brass, 1.6)} />
        ))}
        {/* the drop-shaped glass tank with trapped water */}
        <defs>
          <clipPath id="kdMachTank">
            <path d="M0 -500 C60 -420 120 -350 120 -270 C120 -190 66 -140 0 -140 C-66 -140 -120 -190 -120 -270 C-120 -350 -60 -420 0 -500Z" />
          </clipPath>
        </defs>
        <path d="M0 -500 C60 -420 120 -350 120 -270 C120 -190 66 -140 0 -140 C-66 -140 -120 -190 -120 -270 C-120 -350 -60 -420 0 -500Z" fill="#e8f6ff" {...ol("#c8e4ff", 3)} />
        <g clipPath="url(#kdMachTank)">
          <path d={`M-130 ${f(-140 - 360 * level + Math.sin(t * 3) * 8)} Q-60 ${f(-160 - 360 * level - 16 * Math.sin(t * 3))} 0 ${f(-140 - 360 * level)} T130 ${f(-140 - 360 * level + Math.sin(t * 3 + 1) * 8)} L130 -130 L-130 -130Z`} fill={K.blue} />
          {arr(6).map((i) => {
            const u = (t * 0.4 + i / 6) % 1;
            return <circle key={i} cx={-60 + i * 24} cy={-150 - u * 200} r={6 + (i % 3) * 3} fill={K.white} opacity={0.6 * (1 - u)} />;
          })}
        </g>
        <path d="M-70 -400 Q-96 -320 -80 -230" stroke={K.white} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
        {/* gauges */}
        {[-190, 190].map((gx, i) => {
          const a = -60 + 120 * (0.5 + 0.5 * Math.sin(t * (2.2 + i) + i)) * on;
          return (
            <g key={gx} transform={`translate(${gx} -470)`}>
              <circle r={56} fill={brass} {...ol(brass)} />
              <circle r={44} fill="#fffaf0" {...ol("#fffaf0", 2)} />
              {[-60, -30, 0, 30, 60].map((ta) => (
                <path key={ta} d="M0 -38 L0 -30" transform={`rotate(${ta})`} stroke="#8a7ac8" strokeWidth={3} />
              ))}
              <path d="M0 6 L0 -34" transform={`rotate(${f(a)})`} stroke="#ff4f7a" strokeWidth={5} strokeLinecap="round" />
              <circle r={7} fill="#5a4aa0" />
            </g>
          );
        })}
        {/* buttons + lever */}
        {[
          [-200, -300, "#ff5a7a"],
          [-200, -220, "#5fe36a"],
          [-200, -140, "#ffd23f"],
        ].map(([bx, by, c], i) => (
          <circle key={i} cx={bx as number} cy={by as number} r={22} fill={c as string} {...ol(c as string, 2)} opacity={i === Math.floor(t * 3) % 3 && on > 0.5 ? 1 : 0.75} />
        ))}
        <g transform={`translate(200 -230) rotate(${f(-20 + Math.sin(t * 3) * 16 * on)})`}>
          <rect x={-8} y={-110} width={16} height={110} rx={8} fill={K.metal} {...ol(K.metal, 2)} />
          <circle cy={-112} r={22} fill="#ff5a7a" {...ol("#ff5a7a", 2)} />
        </g>
        {/* funnel on top, catching wasted water */}
        <path d="M-60 -600 L-60 -650 L-230 -830 L230 -830 L60 -650 L60 -600Z" fill={K.metal} {...ol(K.metal)} />
        <ellipse cx={0} cy={-830} rx={230} ry={34} fill="#dfe8f5" {...ol("#dfe8f5", 2)} />
        <ellipse cx={0} cy={-830} rx={200} ry={24} fill={K.blue} />
        <path d="M-140 -728 L-190 -800" stroke={K.white} strokeWidth={8} strokeLinecap="round" opacity={0.6} />
        {/* chimney + steam puffs */}
        <rect x={150} y={-700} width={60} height={110} rx={10} fill={colorMix(body, "#4a3a9a", 0.2)} {...ol(body)} />
        {arr(3).map((i) => {
          const u = (t * 0.7 + i / 3) % 1;
          return <circle key={i} cx={180 + Math.sin(t * 2 + i) * 20 + u * 40} cy={-710 - u * 220} r={20 + u * 36} fill={K.white} opacity={on * 0.85 * (1 - u)} {...ol(K.white, 2)} />;
        })}
      </g>
      {/* drops falling into the funnel from the sky */}
      {arr(4).map((i) => {
        const u = (t * 0.6 + i / 4) % 1;
        return (
          <g key={i} transform={`translate(${-120 + i * 80} ${f(mix(-1300, -830, u))}) scale(0.9)`} opacity={Math.min(1, (1 - u) * 6)}>
            <path d={DROP} fill={K.blueLight} {...ol(K.blueLight, 2)} />
          </g>
        );
      })}
    </g>
  );
};
export const Machine = important(MachineArt);

// The huge black confused cloud: swirling, googly eyes rolling, question marks floating. Centre (x, y), radius ~340·s.
export const ConfusedCloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => {
  if (s <= 0.01) return null;
  const dark = "#3e3660";
  const swirl = "#6e64a8";
  const lobes: C3[] = arr(10).map((i) => {
    const a = (i / 10) * Math.PI * 2 + t * 0.3;
    return [Math.cos(a) * 250, Math.sin(a) * 150, 120 + Math.sin(t * 2 + i * 1.7) * 10] as const;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${f(s)}) rotate(${f(Math.sin(t * 0.8) * 5)})`}>
      <Blob c={[...lobes, [0, 0, 220]]} fill={dark} w={2.4} />
      <g transform={`rotate(${f(t * 70)})`}>
        {arr(4).map((k) => (
          <path key={k} d={smooth(arr(20).map((j) => {
            const a = (j / 19) * 5 + (k * Math.PI) / 2;
            const rr = 30 + (j / 19) * 230;
            return [Math.cos(a) * rr, Math.sin(a) * rr * 0.6] as const;
          }), false)} stroke={swirl} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.8} />
        ))}
      </g>
      {/* googly eyes rolling opposite ways */}
      {[-1, 1].map((d) => {
        const a = t * 3.2 * d;
        return (
          <g key={d} transform={`translate(${d * 92} -36)`}>
            <circle r={52} fill={K.white} {...ol(K.white)} />
            <circle cx={Math.cos(a) * 22} cy={Math.sin(a) * 22} r={20} fill="#2a2040" />
            <circle cx={Math.cos(a) * 22 - 6} cy={Math.sin(a) * 22 - 6} r={6} fill={K.white} />
          </g>
        );
      })}
      <path d={`M-60 -112 Q-92 ${f(-130 + Math.sin(t * 3) * 8)} -130 -104 M60 -112 Q92 ${f(-134 - Math.sin(t * 3) * 8)} 130 -110`} stroke="#9d93d8" strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M-60 70 Q-30 ${f(50 + Math.sin(t * 4) * 10)} 0 70 T60 70`} stroke="#9d93d8" strokeWidth={8} fill="none" strokeLinecap="round" />
      {arr(3).map((i) => {
        const u = (t * 0.35 + i / 3) % 1;
        return (
          <text key={i} x={-260 + i * 260} y={-200 - u * 140} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={70 + i * 10} fill={[K.pink, K.gold, K.aqua][i]} stroke="#5a3a9a" strokeWidth={6} paintOrder="stroke" opacity={Math.min(1, u * 5, (1 - u) * 4)} transform={`rotate(${(i - 1) * 14} ${-260 + i * 260} ${-200 - u * 140})`}>
            ?
          </text>
        );
      })}
    </g>
  );
};

export const LOST = {
  feet: 930,
  rocks: [[250, 900], [960, 880], [1500, 870], [3600, 905]] as readonly P2[], // base centre of each rock; drops hide at its foot
  puddles: [[520, 990], [1330, 1015], [2720, 1000], [-320, 960]] as readonly P2[],
  buckets: [[760, 960], [1180, 905], [2560, 950]] as readonly P2[], // broken buckets (base)
  machine: [2200, 870] as P2, // Machine base centre (body x 1900…2500, funnel top y ≈ 40)
  drip: [1720, 930] as P2, // where Mr. Drip stands beside the machine
  bucketMountain: [3150, 860] as P2, // BucketMountain base centre (x 2800…3500, top y ≈ 300)
  cloud: [620, 300] as P2, // the confused cloud (far sky layer p 0.3: at cam x 960 it shows at screen x ≈ 620; at cam x 2350 at ≈ 200–300)
  gate: 0, // the gate is behind the camera's left (x ≈ −300)
};
export const LOST_S = { kid: 0.62, wally: 0.65, drip: 0.75 };

const Rock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly seed: number }> = ({ x, y, s = 1, seed }) => {
  const c = seed % 2 ? "#9aaee0" : "#a9b2e6";
  const pts = arr(9).map((i) => {
    const a = Math.PI + (i / 8) * Math.PI;
    const rr = 1 + (R(`rk${seed}${i}`) - 0.5) * 0.25;
    return [Math.cos(a) * 140 * rr, Math.sin(a) * 120 * rr] as const;
  });
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={160} ry={20} fill="#7a88c8" opacity={0.35} />
      <path d={`${smooth([[-150, 0], ...pts, [150, 0]], false)} Z`} fill={c} {...ol(c)} />
      <path d="M-60 -80 Q-20 -104 30 -96" stroke={K.white} strokeWidth={8} fill="none" opacity={0.45} strokeLinecap="round" />
      {/* hollow at the foot where little drops hide */}
      <path d="M-70 0 Q-40 -46 0 -48 Q40 -46 70 0Z" fill="#5a62a8" />
    </g>
  );
};

const LOST_SKY = { top: "#8a9ee6", mid: "#b6b0ea", bot: "#dccdf0" };
export const LostLand: React.FC<{
  readonly t: number;
  readonly cam?: Cam;
  readonly cloud?: number; // 0 → 1: the confused cloud appears and spins
  readonly machine?: number; // 0 off … 1 clanking
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam = CAM0, cloud = 1, machine = 1, behind, children, front, overlay }) => {
  const v = useView();
  const cs = backOut(clamp01(cloud));
  return (
    <AbsoluteFill style={{ backgroundColor: LOST_SKY.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <DreamSky id="kdLostSky" {...LOST_SKY} t={t} stars={20} />
        <Layer cam={cam} p={0.12}>
          <Clouds t={t} seed="losc" n={6} y0={90} y1={300} c="#d6d0f0" />
        </Layer>
        <Layer cam={cam} p={0.2}>
          <path d="M-1600 720 L-1200 470 L-900 560 L-500 420 L-100 560 L300 450 L700 580 L1100 440 L1500 560 L1900 430 L2400 560 L2900 440 L3600 720Z" fill="#9b9ae0" {...ol("#9b9ae0", 2)} />
        </Layer>
        <Layer cam={cam} p={0.3}>
          <g opacity={clamp01(cloud * 2)}>
            <ConfusedCloud x={LOST.cloud[0]} y={LOST.cloud[1]} s={0.8 * cs} t={t} />
          </g>
        </Layer>
        <Layer cam={cam} p={0.5}>
          <path d="M-1600 700 C-1000 640 -500 660 0 690 C500 630 1000 650 1600 690 C2200 640 2800 650 3800 700 L3800 1300 L-1600 1300Z" fill="#a0aee6" {...ol("#a0aee6", 2)} />
          {arr(16).map((i) => (
            <path key={i} d={`M${-1400 + i * 340} 700 l40 -70 l40 70Z`} fill="#b9c2f0" {...ol("#b9c2f0", 1.6)} />
          ))}
        </Layer>
        <Layer cam={cam} p={1}>
          <path d="M-2200 790 C-1200 770 0 795 1200 780 C2400 768 3600 795 5400 785 L5400 3200 L-2200 3200Z" fill="#b2bdea" />
          {arr(30).map((i) => (
            <path key={i} d={`M${-2100 + i * 260 + (i % 3) * 30} ${830 + (i % 4) * 90} l40 14 l30 -10 l44 18`} stroke="#93a0d8" strokeWidth={4} fill="none" strokeLinecap="round" />
          ))}
          {arr(40).map((i) => (
            <ellipse key={i} cx={-1800 + R(`lp${i}`) * 6800} cy={810 + R(`lq${i}`) * 400} rx={10 + R(`lr${i}`) * 14} ry={6 + R(`lr${i}`) * 6} fill="#c8d0f4" {...ol("#c8d0f4", 1.6)} />
          ))}
          {LOST.puddles.map(([px, py], i) => (
            <g key={i} transform={`translate(${px} ${py})`}>
              <ellipse rx={150} ry={30} fill="#7fa8f0" {...ol("#7fa8f0", 2)} />
              <ellipse cx={-30} cy={-6} rx={60} ry={8} fill={K.white} opacity={0.4} />
              <ellipse rx={50 + ((t * 40 + i * 30) % 90)} ry={(50 + ((t * 40 + i * 30) % 90)) * 0.2} fill="none" stroke={K.white} strokeWidth={2} opacity={1 - ((t * 40 + i * 30) % 90) / 90} />
            </g>
          ))}
          {behind}
          {LOST.rocks.map(([rx, ry], i) => (
            <Rock key={i} x={rx} y={ry} s={0.9 + (i % 2) * 0.25} seed={i} />
          ))}
          {LOST.buckets.map(([bx, by], i) => (
            <BrokenBucket key={i} x={bx} y={by} t={t} c={["#ff6a8a", "#ffd23f", "#38b6ff"][i]} s={0.9} />
          ))}
          <BucketMountain x={LOST.bucketMountain[0]} y={LOST.bucketMountain[1]} t={t} />
          <Machine x={LOST.machine[0]} y={LOST.machine[1]} t={t} on={machine} />
          {children}
          {front}
        </Layer>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- MOUNTAIN (the climb)
// Feet y on the steep path (rises to the right): use CLIMB_Y(x). At default cam the path runs from (150, 1010) to (1750, 178).
export const CLIMB_Y = (x: number) => 1010 - 0.52 * (x - 150);
export const CLIMB = { spots: [260, 560, 860, 1160, 1460] as readonly number[], slope: -0.52, kid: 0.6, wally: 0.65 };

const HIGH_SKY = { top: "#68b8ff", mid: "#b8a8ff", bot: "#ffc8e8" };
export const Mountain: React.FC<{
  readonly t: number;
  readonly cam?: Cam;
  readonly wind?: number; // 0..1 wind streaks + swirls
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam = CAM0, wind = 0.6, behind, children, front, overlay }) => {
  const v = useView();
  const x0 = -2000;
  const x1 = 4000;
  const top = arr(25).map((i) => {
    const x = x0 + (i / 24) * (x1 - x0);
    return [x, CLIMB_Y(x)] as const;
  });
  const bottom = arr(25).map((i) => {
    const x = x1 - (i / 24) * (x1 - x0);
    return [x, CLIMB_Y(x) + 380 + (R(`mb${i}`) - 0.5) * 120] as const;
  });
  const rock = "#a99be8";
  const rockHi = "#c4b8f6";
  const ledge = "#e6dcff";
  const nWind = Math.round(4 + 22 * wind);
  return (
    <AbsoluteFill style={{ backgroundColor: HIGH_SKY.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <DreamSky id="kdHighSky" {...HIGH_SKY} t={t} />
        <Layer cam={cam} p={0.1}>
          <FarPeak x={1720} y={520} s={0.55} t={t} />
        </Layer>
        <Layer cam={cam} p={0.25}>
          <Clouds t={t} seed="mca" n={10} y0={700} y1={1100} span={5000} c="#fff4fb" s={1.6} />
        </Layer>
        <Layer cam={cam} p={0.5}>
          {/* swirling cloud curls */}
          {arr(5).map((i) => (
            <g key={i} transform={`translate(${-200 + i * 560} ${200 + (i % 2) * 360}) rotate(${f(t * (i % 2 ? -30 : 30))})`} opacity={0.35 + 0.4 * wind}>
              <path d={smooth(arr(16).map((j) => {
                const a = (j / 15) * 9;
                const rr = 10 + (j / 15) * 110;
                return [Math.cos(a) * rr, Math.sin(a) * rr * 0.7] as const;
              }), false)} stroke={K.white} strokeWidth={12} fill="none" strokeLinecap="round" />
            </g>
          ))}
          <Clouds t={t * 3 * (0.3 + wind)} seed="mcb" n={6} y0={150} y1={600} span={5000} c="#ffffff" s={0.9} />
        </Layer>
        <Layer cam={cam} p={1}>
          <path d={smooth([...top, ...bottom])} fill={rock} {...ol(rock)} />
          {arr(14).map((i) => {
            const x = -1700 + i * 420;
            return <ellipse key={`p${i}`} cx={x} cy={CLIMB_Y(x) + 200 + (i % 3) * 40} rx={90 + (i % 2) * 50} ry={34} transform={`rotate(-27 ${x} ${CLIMB_Y(x) + 200 + (i % 3) * 40})`} fill={rockHi} opacity={0.55} />;
          })}
          {arr(12).map((i) => {
            const x = -1600 + i * 480;
            return <path key={i} d={`M${x} ${CLIMB_Y(x) + 120} L${x + 220} ${CLIMB_Y(x + 220) + 150}`} stroke="#9486de" strokeWidth={8} strokeLinecap="round" />;
          })}
          {arr(18).map((i) => {
            const x = -1700 + i * 330 + (i % 3) * 40;
            const y = CLIMB_Y(x) + 70 + (i % 4) * 50;
            const c = [K.aqua, K.pink, K.lilacLight][i % 3];
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <path d="M-14 0 L-6 -40 L4 0Z M2 0 L12 -56 L22 0Z M-24 0 L-20 -24 L-10 0Z" fill={c} {...ol(c, 1.6)} />
                <Sparkle x={10} y={-62} s={0.6 + 0.4 * Math.sin(t * 3 + i)} />
              </g>
            );
          })}
          {/* the walkable ledge */}
          <path d={`M${x0} ${CLIMB_Y(x0) - 6} L${x1} ${CLIMB_Y(x1) - 6} L${x1} ${CLIMB_Y(x1) + 40} L${x0} ${CLIMB_Y(x0) + 40}Z`} fill={ledge} {...ol(ledge)} />
          {arr(30).map((i) => {
            const x = -1800 + i * 200;
            return <ellipse key={i} cx={x} cy={CLIMB_Y(x) + 16} rx={10} ry={5} fill={rockHi} />;
          })}
          {/* boulders behind the path */}
          {[-700, 0, 520, 1320, 2100, 2800].map((x, i) => (
            <g key={i} transform={`translate(${x} ${CLIMB_Y(x) - 2})`}>
              <path d="M-70 0 C-80 -60 -30 -96 10 -90 C60 -84 80 -40 70 0Z" fill={rockHi} {...ol(rockHi)} />
              <path d="M-30 -70 Q0 -84 24 -76" stroke={K.white} strokeWidth={6} fill="none" opacity={0.5} strokeLinecap="round" />
            </g>
          ))}
          {behind}
          {children}
          {front}
        </Layer>
        <Layer cam={cam} p={1.25}>
          <Clouds t={t * 2 * (0.3 + wind)} seed="mcf" n={7} y0={1150} y1={1350} span={5000} c="#ffffff" s={1.5} />
        </Layer>
        {/* wind streaks (screen space), blowing right → left */}
        <g opacity={0.25 + 0.6 * wind}>
          {arr(nWind).map((i) => {
            const L = 180 + R(`wl${i}`) * 320;
            const sp = (900 + R(`ws${i}`) * 700) * (0.4 + wind);
            const x = v.w + 400 - ((t * sp + R(`wx${i}`) * 4000) % (v.w + 1000));
            const y = R(`wy${i}`) * v.h;
            const curl = i % 3 === 0;
            return (
              <path
                key={i}
                d={`M${f(x)} ${f(y)} q${f(L * 0.5)} ${f(-24)} ${f(L)} 0${curl ? ` m${f(-L)} 0 q-30 -10 -24 -34 q8 -22 30 -6` : ""}`}
                stroke={K.white}
                strokeWidth={3 + R(`ww${i}`) * 4}
                fill="none"
                strokeLinecap="round"
                opacity={0.55 + 0.4 * R(`wo${i}`)}
              />
            );
          })}
          {arr(Math.round(10 * wind)).map((i) => {
            const sp = (1100 + R(`sp${i}`) * 600) * (0.4 + wind);
            const x = v.w + 100 - ((t * sp + R(`sx${i}`) * 3000) % (v.w + 300));
            return <Sparkle key={i} x={x} y={R(`sy${i}`) * v.h + Math.sin(t * 4 + i) * 30} s={0.9} c={i % 2 ? K.pinkLight : K.sparkle} />;
          })}
        </g>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- SUMMIT (the crystal waterfall)
export const SUMMIT = {
  feet: 965, // plateau: feet y 940–1000 (close-set scale ≈ 1)
  kids: [420, 600] as readonly number[], // Emma, Max (left of the pool)
  wally: [790, 870] as P2, // floating (bottom y)
  monster: [1480, 980] as P2, // the Waste Monster's feet (right)
  pool: { x: 960, y: 830, rx: 460, ry: 78 },
  lip: [960, 104] as P2, // where the water pours from
  lastDrop: [960, 500] as P2, // LAST_DROP
};
export const LAST_DROP = SUMMIT.lastDrop;
// A camera-shake offset scenes can use (and pass as Summit's `rumble`): amplitude a px, fading over [at, at + dur]
export const shakeAt = (t: number, at: number, dur = 0.8, a = 18): P2 => {
  if (t < at || t > at + dur) return [0, 0];
  const k = (1 - (t - at) / dur) * a;
  return [Math.sin(t * 61) * k, Math.cos(t * 47) * k * 0.6];
};

const CRYS = ["#7fe8ff", "#c5a8ff", "#ffb3e0", "#9ff0e0"];
// Crystal prism: base centre (x, y), width w, height h
const Crystal: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly c: string; readonly rot?: number; readonly glow?: number }> = ({ x, y, w, h, c, rot = 0, glow = 0 }) => {
  const hi = colorMix(c, K.white, 0.5);
  return (
    <g transform={`translate(${f(x)} ${f(y)}) rotate(${f(rot)})`}>
      {glow > 0.01 && <ellipse cx={0} cy={-h * 0.5} rx={w * 1.6} ry={h * 0.6} fill={c} opacity={0.25 * glow} />}
      <path d={`M${-w} 0 L${-w} ${-h} L0 ${-h - w * 0.9} L${w} ${-h} L${w} 0Z`} fill={c} {...ol(c)} />
      <path d={`M${-w} 0 L${-w} ${-h} L0 ${-h - w * 0.9} L${-w * 0.25} ${-h} L${-w * 0.25} 0Z`} fill={hi} opacity={0.7} />
      <path d={`M${w * 0.45} ${-h * 0.85} L${w * 0.45} ${-h * 0.2}`} stroke={K.white} strokeWidth={Math.max(2, w * 0.12)} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};
const CrystalCluster: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly seed: number; readonly glow?: number; readonly t: number }> = ({ x, y, s = 1, seed, glow = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [-60, 34, 110, -18],
      [60, 30, 90, 20],
      [0, 44, 180, 0],
      [-110, 22, 60, -34],
      [100, 22, 56, 36],
    ].map(([cx, w, h, r], i) => (
      <Crystal key={i} x={cx} y={0} w={w} h={h} rot={r} c={CRYS[(i + seed) % 4]} glow={glow} />
    ))}
    <Sparkle x={10} y={-250} s={1 + 0.6 * Math.sin(t * 3 + seed)} />
  </g>
);

export const Summit: React.FC<{
  readonly t: number;
  readonly cam?: Cam;
  readonly flow?: number; // 0 dry → 1 gushing (rainbow at 1)
  readonly rumble?: number; // shake amplitude in px (e.g. shakeAt(...) length), 0 = still
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam = CAM0, flow = 0, rumble = 0, behind, children, front, overlay }) => {
  const v = useView();
  const fl = clamp01(flow);
  const glow = fl;
  const sx = rumble ? Math.sin(t * 61) * rumble : 0;
  const sy = rumble ? Math.cos(t * 47) * rumble * 0.6 : 0;
  const { pool, lip } = SUMMIT;
  const W = mix(0, 330, ease(fl));
  const fallTop = lip[1] + 4;
  const fallBot = pool.y - 10;
  const level = mix(0.28, 1, ease(fl));
  const rain = ramp(fl, 0.8, 1);
  const cols = arr(12).map((k) => {
    const x = 470 + k * 89;
    const h = 470 + 250 * Math.sin((Math.PI * (k + 0.5)) / 12) + (R(`cc${k}`) - 0.5) * 60;
    return { x, h: k === 5 || k === 6 ? 716 : h, c: CRYS[k % 4] };
  });
  return (
    <AbsoluteFill style={{ backgroundColor: HIGH_SKY.mid }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="kdSumFall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={K.white} />
            <stop offset="0.4" stopColor="#bff8ff" />
            <stop offset="1" stopColor="#6fd8ff" />
          </linearGradient>
          <linearGradient id="kdSumPool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#9ff6ff" />
            <stop offset="1" stopColor="#38a8ff" />
          </linearGradient>
        </defs>
        <DreamSky id="kdSumSky" {...HIGH_SKY} t={t} />
        <g transform={`translate(${f(sx)} ${f(sy)})`}>
          <Layer cam={cam} p={0.15}>
            <Clouds t={t} seed="suc" n={12} y0={690} y1={900} span={5000} c="#fff4fb" s={1.5} />
          </Layer>
          <Layer cam={cam} p={0.3}>
            {[[-300, 760, 0.9], [200, 780, 0.6], [1700, 770, 0.8], [2300, 790, 0.6]].map(([x, y, s], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
                <path d="M-200 0 L-60 -320 L0 -380 L60 -320 L200 0Z" fill="#c4b2ff" {...ol("#c4b2ff", 2)} />
                <path d="M-60 -320 L0 -380 L-20 0 L-200 0Z" fill="#d6c8ff" />
              </g>
            ))}
            <Clouds t={t * 1.4} seed="sud" n={8} y0={780} y1={880} span={5000} c="#ffffff" s={1.2} />
          </Layer>
          <Layer cam={cam} p={1}>
            {/* the crystal cliff */}
            <path d="M380 840 L420 300 L560 160 L760 70 L960 40 L1160 70 L1360 160 L1500 300 L1540 840Z" fill="#b6a2f4" {...ol("#b6a2f4")} />
            {cols.map((c, k) => (
              <Crystal key={k} x={c.x} y={840} w={44} h={c.h} c={c.c} glow={glow * 0.6} />
            ))}
            <path d={`M880 ${lip[1]} L1040 ${lip[1]} L1060 ${lip[1] + 26} L860 ${lip[1] + 26}Z`} fill="#e6dcff" {...ol("#e6dcff")} />
            {/* the plateau */}
            <path d="M-2200 830 C-1200 810 0 840 960 820 C1900 805 3000 835 4200 825 L4200 3200 L-2200 3200Z" fill="#cdbcff" />
            {arr(26).map((i) => (
              <path key={i} d={`M${-2000 + i * 260} 840 L${-1900 + i * 260} 840 L${-1650 + i * 260} 1500 L${-1760 + i * 260} 1500Z`} fill="#dccfff" opacity={0.6} />
            ))}
            {/* the pool */}
            <ellipse cx={pool.x} cy={pool.y + 6} rx={pool.rx + 36} ry={pool.ry + 20} fill="#e6dcff" {...ol("#e6dcff")} />
            <ellipse cx={pool.x} cy={pool.y} rx={pool.rx} ry={pool.ry} fill="#9a86ec" {...ol("#9a86ec", 2)} />
            {arr(7).map((i) => (
              <path key={i} d="M-10 0 L0 -26 L10 0Z" transform={`translate(${pool.x - 320 + i * 105} ${pool.y + ((i % 3) - 1) * 26})`} fill={CRYS[i % 4]} {...ol(CRYS[i % 4], 1.4)} />
            ))}
            <ellipse cx={pool.x} cy={pool.y} rx={pool.rx * level} ry={pool.ry * level} fill="url(#kdSumPool)" {...ol("#7fe0ff", 2)} />
            {arr(3).map((i) => {
              const u = (t * 0.6 + i / 3) % 1;
              return <ellipse key={i} cx={pool.x} cy={pool.y} rx={pool.rx * level * (0.2 + 0.75 * u)} ry={pool.ry * level * (0.2 + 0.75 * u)} fill="none" stroke={K.white} strokeWidth={3} opacity={(1 - u) * (0.3 + 0.6 * fl)} />;
            })}
            {/* rainbow at full flow */}
            {rain > 0.01 && (
              <g opacity={0.8 * rain}>
                {["#ff5a7a", "#ff9f43", "#ffe14d", "#5fe36a", "#38b6ff", "#7a6bff", "#c46bff"].map((c, i) => {
                  const r = 760 - i * 26;
                  return <path key={c} d={`M${960 - r} 900 A${r} ${r} 0 0 1 ${960 + r} 900`} stroke={c} strokeWidth={27} fill="none" />;
                })}
              </g>
            )}
            {/* the waterfall: dry glisten + drips, then a gushing curtain */}
            <path d={`M${lip[0]} ${fallTop} L${lip[0]} ${fallBot}`} stroke={K.white} strokeWidth={6} strokeDasharray="30 50" strokeDashoffset={-t * 80} opacity={0.6} strokeLinecap="round" />
            {fl < 0.2 &&
              arr(2).map((i) => {
                const u = (t * 0.7 + i * 0.5) % 1;
                return (
                  <g key={i} transform={`translate(${lip[0]} ${f(mix(fallTop + 10, fallBot, u * u))}) scale(0.7)`} opacity={1 - fl * 5}>
                    <path d={DROP} fill={K.blueLight} {...ol(K.blueLight, 2)} />
                  </g>
                );
              })}
            {W > 1 && (
              <g>
                <rect x={lip[0] - W * 0.9} y={fallTop} width={W * 1.8} height={fallBot - fallTop} rx={W * 0.5} fill={K.aquaLight} opacity={0.3} />
                <path d={`M${lip[0] - W / 2} ${fallTop} L${lip[0] + W / 2} ${fallTop} C${lip[0] + W * 0.55} ${fallTop + 200} ${lip[0] + W * 0.6} ${fallBot - 200} ${lip[0] + W * 0.68} ${fallBot} L${lip[0] - W * 0.68} ${fallBot} C${lip[0] - W * 0.6} ${fallBot - 200} ${lip[0] - W * 0.55} ${fallTop + 200} ${lip[0] - W / 2} ${fallTop}Z`} fill="url(#kdSumFall)" {...ol("#9fefff", 2)} />
                {arr(7).map((i) => {
                  const k = (i - 3) / 3;
                  return <path key={i} d={`M${f(lip[0] + k * W * 0.4)} ${fallTop + 8} L${f(lip[0] + k * W * 0.55)} ${fallBot - 6}`} stroke={i % 2 ? K.white : "#8fe6ff"} strokeWidth={Math.max(2, W * 0.035)} strokeDasharray="60 46" strokeDashoffset={-t * 520 - i * 30} strokeLinecap="round" />;
                })}
                <g transform={`translate(${lip[0]} ${fallBot})`}>
                  <Blob c={arr(7).map((i) => [(i - 3) * W * 0.2, Math.sin(t * 7 + i) * 4 - 4, W * (0.11 + 0.03 * Math.sin(t * 6 + i * 2)) + 8] as const)} fill={K.white} w={1.6} />
                </g>
                {arr(10).map((i) => {
                  const u = (t * 1.2 + i / 10) % 1;
                  const a = -Math.PI / 2 + (R(`sa${i}`) - 0.5) * 2.6;
                  const d = u * (80 + W * 0.6);
                  return <circle key={i} cx={lip[0] + Math.cos(a) * d} cy={fallBot - 10 + Math.sin(a) * d + u * u * 120} r={4 + W * 0.02} fill={K.white} opacity={(1 - u) * fl} />;
                })}
                {arr(4).map((i) => {
                  const u = (t * 0.25 + i / 4) % 1;
                  return <circle key={i} cx={lip[0] + (i - 1.5) * 120 + Math.sin(t + i) * 20} cy={fallBot - 40 - u * 180} r={50 + u * 50} fill={K.white} opacity={0.3 * (1 - u) * fl} />;
                })}
              </g>
            )}
            <Twinkles seed="sumc" n={22} box={[420, 80, 1500, 800]} t={t} s={1 + glow * 0.6} />
            {behind}
            <CrystalCluster x={200} y={905} s={1.1} seed={0} glow={glow} t={t} />
            <CrystalCluster x={1760} y={925} s={1.2} seed={1} glow={glow} t={t} />
            <CrystalCluster x={-300} y={890} s={1} seed={2} glow={glow} t={t} />
            <CrystalCluster x={2300} y={900} s={1} seed={3} glow={glow} t={t} />
            {children}
            <CrystalCluster x={40} y={1130} s={0.9} seed={1} glow={glow} t={t} />
            <CrystalCluster x={1900} y={1140} s={0.9} seed={2} glow={glow} t={t} />
            {front}
          </Layer>
        </g>
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};
