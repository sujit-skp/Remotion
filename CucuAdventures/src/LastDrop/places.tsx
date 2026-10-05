import React from "react";
import { AbsoluteFill, random } from "remotion";
import { important } from "../GoldenGoose/hide";
import { Cam, Layer, useView } from "../RedHen/stage";
import { FEAT, FONT, P, bump, clamp01, colorMix, mix, ol } from "./theme";

// "The Last Drop" — the magical water kingdom, part 2: the Leaking Village, the Bathtub Castle (outside + the bathroom),
// the Toothbrush Race arena, the Garden of Thirsty Plants and the Great Water Challenge stadium.
// Look: aqua / turquoise / lilac / pink with sunny accents, a pastel gradient sky with floating islands and little waterfalls,
// thin self-coloured outlines on every fill, and constant gentle motion (drifting clouds, twinkles, shimmer, bobbing).
//
// Every set: <Set t cam {...options} behind children front overlay />.  World units, default cam {x:960,y:540,z:1}.
// Outdoor sets: ground ~y 770, actors' feet ~y 960–1000 at the scales in each set's *_S table.
// Close sets (CastleBath, RaceArena): floor line ~y 790, actors' feet ~y 980 at scale ~1.

// ---------------------------------------------------------------- palette (local to the kingdom)
export const W = {
  skyTop: "#62cbff",
  skyMid: "#b4a8ff",
  skyBot: "#ffc4ea",
  aqua: "#3ee6d6",
  aquaLight: "#a8fff4",
  turq: "#16c4c9",
  turqDeep: "#0f9fb8",
  lilac: "#b58cff",
  lilacLight: "#e2d2ff",
  lilacDeep: "#8a5ff0",
  pink: "#ff86cf",
  pinkLight: "#ffc8ea",
  pinkDeep: "#f25cb4",
  sunny: "#ffd93d",
  sunnyLight: "#fff09a",
  orange: "#ffa53d",
  mint: "#7cf2b6",
  grass: "#5ade9c",
  grassDeep: "#36c27f",
  coral: "#ff6f7f",
  cream: "#fff7e6",
  red: "#ff4d5e",
  yellow: "#ffd83a",
  flowerPink: "#ff7fc8",
  purple: "#a35cff",
  blue: "#3fa8ff",
  gold: "#ffcf3a",
  goldDeep: "#f0a818",
  chrome: "#d9ecff",
  cloudBlack: "#4a4566",
  cloudBlue: "#3fb8ff",
  porcelain: "#fffaff",
};
const deep = (c: string, k = 0.25) => colorMix(c, "#3a1f6a", k);
const lite = (c: string, k = 0.45) => colorMix(c, "#ffffff", k);

// A front-facing drop body (tip up), centre of the round part at (0, 8), radius 34, bottom at y 42.
export const DROP_PATH = "M0 -58 C14 -38 34 -16 34 8 A34 34 0 0 1 -34 8 C-34 -16 -14 -38 0 -58Z";
const SPARK = "M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5Z";

// ---------------------------------------------------------------- frame + sky
const SetFrame: React.FC<{ readonly bg: string; readonly children: React.ReactNode; readonly overlay?: React.ReactNode }> = ({ bg, children, overlay }) => {
  const v = useView();
  return (
    <AbsoluteFill style={{ backgroundColor: bg }}>
      <svg viewBox={`0 0 ${v.w} ${v.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        {children}
        {overlay}
      </svg>
    </AbsoluteFill>
  );
};

export const PuffCloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = "#ffffff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[
      [-95, 6, 48],
      [-40, -30, 66],
      [40, -22, 58],
      [100, 8, 44],
      [0, 14, 58],
    ].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={c} {...ol(c, 2)} />
    ))}
    <rect x={-120} y={8} width={240} height={50} rx={25} fill={c} />
    <ellipse cx={-30} cy={-40} rx={30} ry={14} fill="#ffffff" opacity={0.6} />
  </g>
);

const FloatIsland: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly id: string; readonly house?: string }> = ({ x, y, s, t, id, house }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 0.6 + x) * 8}) scale(${s})`}>
    <rect x={58} y={8} width={30} height={330} fill={`url(#${id}Fall)`} />
    <path d="M73 10 L73 330" stroke="#ffffff" strokeWidth={4} strokeDasharray="20 40" strokeDashoffset={-t * 120} opacity={0.7} />
    <path d="M-150 0 Q0 30 150 0 L60 120 L10 200 L-40 110Z" fill="#c7a3ff" {...ol("#c7a3ff", 2)} />
    <path d="M-60 40 L-20 120 M40 40 L20 140" stroke="#a983f0" strokeWidth={4} fill="none" />
    <ellipse cx={0} cy={0} rx={155} ry={26} fill={W.mint} {...ol(W.mint, 2)} />
    {house ? (
      <g transform="translate(-40 -4)">
        <path d="M-34 0 L-34 -40 Q-34 -62 0 -62 Q34 -62 34 -40 L34 0Z" fill={house} {...ol(house, 2)} />
        <path d="M0 -128 C10 -108 44 -86 44 -64 Q44 -54 0 -54 Q-44 -54 -44 -64 C-44 -86 -10 -108 0 -128Z" fill={W.blue} {...ol(W.blue, 2)} />
        <circle cx={0} cy={-28} r={10} fill={W.sunnyLight} {...ol(W.sunnyLight, 1.6)} />
      </g>
    ) : (
      <g transform="translate(-50 -6)">
        <rect x={-6} y={-50} width={12} height={50} fill="#d48a5a" {...ol("#d48a5a", 1.6)} />
        <circle cx={0} cy={-70} r={34} fill={W.pink} {...ol(W.pink, 2)} />
      </g>
    )}
    <circle cx={70} cy={-14} r={16} fill={W.sunny} {...ol(W.sunny, 1.6)} />
  </g>
);

const MagicSky: React.FC<{ readonly t: number; readonly cam: Cam; readonly id: string; readonly rainbow?: boolean; readonly hills?: boolean }> = ({ t, cam, id, rainbow = false, hills = true }) => {
  const v = useView();
  return (
    <>
      <defs>
        <linearGradient id={`${id}Sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={W.skyTop} />
          <stop offset="0.58" stopColor={W.skyMid} />
          <stop offset="1" stopColor={W.skyBot} />
        </linearGradient>
        <radialGradient id={`${id}Sun`}>
          <stop offset="0" stopColor="#fffbd0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#fffbd0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}Fall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bff6ff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#bff6ff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={-10} y={-10} width={v.w + 20} height={v.h + 20} fill={`url(#${id}Sky)`} />
      {new Array(36).fill(true).map((_, i) => (
        <path
          key={i}
          d={SPARK}
          transform={`translate(${random(`${id}sx${i}`) * v.w} ${random(`${id}sy${i}`) * v.h * 0.5}) scale(${0.4 + random(`${id}ss${i}`) * 0.7})`}
          fill="#ffffff"
          opacity={0.35 + 0.45 * Math.sin(t * 2.4 + i * 1.7)}
        />
      ))}
      <Layer cam={cam} p={0.05}>
        <g transform="translate(1580 170)">
          <circle r={230} fill={`url(#${id}Sun)`} />
          <g transform={`rotate(${t * 6})`}>
            {new Array(12).fill(true).map((_, i) => (
              <path key={i} transform={`rotate(${i * 30})`} d="M-10 -100 L0 -140 L10 -100Z" fill={W.sunnyLight} opacity={0.8} />
            ))}
          </g>
          <circle r={80} fill="#fff3a0" {...ol(W.sunny, 2)} />
          <circle cx={-26} cy={-24} r={18} fill="#ffffff" opacity={0.5} />
        </g>
      </Layer>
      {rainbow && (
        <Layer cam={cam} p={0.1}>
          {["#ff5d6c", "#ffa53d", "#ffe03d", "#6fe07a", "#3fc3ff", "#7a7dff", "#c06cff"].map((c, i) => (
            <path key={c} d={`M${960 - 820 + i * 30} 980 A${820 - i * 30} ${820 - i * 30} 0 0 1 ${960 + 820 - i * 30} 980`} stroke={c} strokeWidth={30} fill="none" opacity={0.85} />
          ))}
        </Layer>
      )}
      <Layer cam={cam} p={0.1}>
        {[
          [200, 130, 0.9, 7],
          [820, 230, 0.7, 5],
          [1250, 90, 1, 6],
          [2100, 200, 0.8, 8],
          [-500, 180, 0.9, 6],
        ].map(([x, y, s, sp], i) => (
          <PuffCloud key={i} x={((x + t * sp + 1200) % 3800) - 1200} y={y} s={s} c={i % 2 ? "#fff0fa" : "#ffffff"} />
        ))}
      </Layer>
      <Layer cam={cam} p={0.18}>
        <FloatIsland x={-260} y={330} s={0.8} t={t} id={id} house="#ffd0ec" />
        <FloatIsland x={560} y={280} s={0.55} t={t + 1} id={id} />
        <FloatIsland x={1380} y={360} s={0.65} t={t + 2} id={id} house="#c9ffe6" />
        <FloatIsland x={2300} y={300} s={0.75} t={t + 3} id={id} />
      </Layer>
      {hills && (
        <Layer cam={cam} p={0.32}>
          <path d="M-1800 700 C-1300 560 -900 600 -500 660 C-100 540 300 560 700 650 C1100 540 1500 560 1900 640 C2300 540 2800 570 3800 660 L3800 2200 L-1800 2200Z" fill="#c9a8ff" {...ol("#c9a8ff", 2)} />
          {[-1100, -300, 500, 1300, 2100, 2900].map((x, i) => (
            <g key={x}>
              <path d={`M${x} ${606 + (i % 2) * 20} L${x} 760`} stroke="#bff6ff" strokeWidth={16} strokeLinecap="round" />
              <path d={`M${x} ${606 + (i % 2) * 20} L${x} 760`} stroke="#ffffff" strokeWidth={5} strokeDasharray="14 26" strokeDashoffset={-t * 90} />
            </g>
          ))}
          <path d="M-1800 760 C-1200 690 -700 720 -200 750 C300 690 800 700 1300 745 C1800 690 2400 700 3800 750 L3800 2200 L-1800 2200Z" fill="#8ee8d8" {...ol("#8ee8d8", 2)} />
          {new Array(14).fill(true).map((_, i) => {
            const x = -1500 + i * 360;
            const c = [W.pink, W.lilac, W.sunny, W.aqua][i % 4];
            return (
              <g key={i} transform={`translate(${x} ${745 + (i % 3) * 8}) rotate(${Math.sin(t * 1.1 + i) * 2})`}>
                <rect x={-5} y={-40} width={10} height={40} fill="#d48a5a" />
                <circle cy={-58} r={30} fill={c} {...ol(c, 2)} />
              </g>
            );
          })}
        </Layer>
      )}
    </>
  );
};

// ---------------------------------------------------------------- reusable water pieces
// A stream of water falling from (x, y) to y1. flow 0..1 (thinner + broken at low flow), w = full width.
export const Pour: React.FC<{ readonly x: number; readonly y: number; readonly y1: number; readonly flow: number; readonly t: number; readonly w?: number; readonly splash?: boolean }> = ({ x, y, y1, flow, t, w = 22, splash = true }) => {
  if (flow <= 0.01) return null;
  const wd = w * (0.3 + 0.7 * flow);
  const n = 8;
  const L: string[] = [];
  const R: string[] = [];
  for (let k = 0; k <= n; k++) {
    const yy = mix(y, y1, k / n);
    const wob = Math.sin(t * 16 + k * 1.3) * wd * 0.12 * (k / n);
    const ww = wd * (0.5 + 0.5 * (k / n)) * 0.5;
    L.push(`${(x - ww + wob).toFixed(1)} ${yy.toFixed(1)}`);
    R.unshift(`${(x + ww + wob).toFixed(1)} ${yy.toFixed(1)}`);
  }
  return (
    <g opacity={Math.min(1, flow * 3)}>
      <path d={`M${L.join(" L")} L${R.join(" L")}Z`} fill={P.water} {...ol(P.water, 1.6)} opacity={0.92} />
      <path d={`M${x - wd * 0.12} ${y} L${x - wd * 0.12} ${y1}`} stroke={P.waterHi} strokeWidth={Math.max(2, wd * 0.18)} strokeDasharray="16 26" strokeDashoffset={-t * 420} strokeLinecap="round" />
      {splash && (
        <g>
          <ellipse cx={x} cy={y1} rx={wd * 1.4} ry={wd * 0.4} fill={P.waterLight} opacity={0.8} />
          {new Array(6).fill(true).map((_, i) => {
            const u = (t * 2.4 + i / 6) % 1;
            const side = i % 2 ? 1 : -1;
            return <circle key={i} cx={x + side * (8 + i * 5) * u * 2 * (0.5 + flow)} cy={y1 - Math.sin(Math.PI * u) * 34 * flow} r={3 + flow * 3} fill={P.waterLight} opacity={1 - u} />;
          })}
        </g>
      )}
    </g>
  );
};

// Drops falling from a leak at (x, y) to y1 (with a plop ring). v = intensity 0..1 (faster when bigger).
export const Drip: React.FC<{ readonly x: number; readonly y: number; readonly y1: number; readonly v: number; readonly t: number; readonly seed?: number; readonly s?: number }> = ({ x, y, y1, v, t, seed = 0, s = 1 }) => {
  if (v <= 0.01) return null;
  const rate = 0.55 + v * 1.4;
  return (
    <g>
      {[0, 1].map((k) => {
        const u = (t * rate + k / 2 + seed * 0.37) % 1;
        const grow = clamp01(u / 0.25);
        const f = clamp01((u - 0.25) / 0.75);
        const dy = mix(y, y1, f * f);
        return (
          <g key={k}>
            <path d={DROP_PATH} transform={`translate(${x} ${dy + 10 * s}) scale(${0.22 * s * (0.5 + 0.5 * grow)})`} fill={P.water} {...ol(P.water, 6)} />
            {u < 0.25 && <ellipse cx={x} cy={y1} rx={(8 + (u / 0.25) * 34) * s} ry={(3 + (u / 0.25) * 9) * s} fill="none" stroke={P.waterLight} strokeWidth={3} opacity={1 - u / 0.25} />}
          </g>
        );
      })}
    </g>
  );
};

// A jet of water from a crack at (x, y), arcing toward dir (±1) and landing `fall` lower. v = intensity 0..1.
export const Spray: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly t: number; readonly dir?: number; readonly reach?: number; readonly fall?: number }> = ({ x, y, v, t, dir = 1, reach = 380, fall = 220 }) => {
  if (v <= 0.01) return null;
  const R = reach * (0.35 + 0.65 * v);
  const lift = 110 * v;
  const at = (u: number): [number, number] => [x + dir * R * u, y - lift * 4 * u * (1 - u) + fall * u * u];
  const mid = at(0.5);
  const end = at(1);
  const N = 22;
  return (
    <g>
      <path d={`M${x} ${y} Q${mid[0] + dir * 0} ${mid[1] - lift * 1.1} ${end[0]} ${end[1]}`} stroke={P.waterLight} strokeWidth={22 * v} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d={`M${x} ${y} Q${mid[0]} ${mid[1] - lift * 1.1} ${end[0]} ${end[1]}`} stroke={P.water} strokeWidth={8 * v} fill="none" opacity={0.8} strokeLinecap="round" />
      {new Array(N).fill(true).map((_, i) => {
        const u = (t * 1.7 + i / N) % 1;
        const [px, py] = at(u);
        const j = (random(`spj${i}`) - 0.5) * 30 * u;
        return <circle key={i} cx={px} cy={py + j} r={(3 + random(`spr${i}`) * 6) * (0.5 + 0.5 * v)} fill={i % 3 ? P.water : P.waterHi} opacity={0.9} />;
      })}
      <Pour x={end[0]} y={end[1] - 1} y1={end[1]} flow={v * 0.8} t={t} w={30} />
    </g>
  );
};

// A puddle (rx = half width) with a shimmer and a ripple
export const Puddle: React.FC<{ readonly x: number; readonly y: number; readonly rx: number; readonly t: number; readonly a?: number }> = ({ x, y, rx, t, a = 1 }) => {
  if (a <= 0.01) return null;
  const r = rx * a;
  const ry = r * 0.28;
  const u = (t * 0.6 + x * 0.001) % 1;
  return (
    <g>
      <path d={`M${x - r} ${y} C${x - r} ${y - ry * 1.2} ${x - r * 0.3} ${y - ry * 1.1} ${x} ${y - ry} C${x + r * 0.5} ${y - ry * 1.3} ${x + r} ${y - ry * 0.8} ${x + r} ${y} C${x + r} ${y + ry} ${x + r * 0.3} ${y + ry * 1.1} ${x} ${y + ry} C${x - r * 0.5} ${y + ry * 1.2} ${x - r} ${y + ry * 0.8} ${x - r} ${y}Z`} fill={P.waterLight} {...ol(P.water, 2)} opacity={0.92} />
      <ellipse cx={x - r * 0.3} cy={y - ry * 0.3} rx={r * 0.32} ry={ry * 0.3} fill="#ffffff" opacity={0.7} />
      <ellipse cx={x + r * 0.2} cy={y} rx={r * 0.25 * (0.3 + u)} ry={ry * 0.3 * (0.3 + u)} fill="none" stroke="#ffffff" strokeWidth={2} opacity={1 - u} />
    </g>
  );
};

// Soap bubbles rising inside a box (amt 0..1 = how many)
export const BubbleField: React.FC<{ readonly x0: number; readonly x1: number; readonly y0: number; readonly y1: number; readonly n: number; readonly t: number; readonly amt?: number; readonly seed?: string; readonly rMax?: number }> = ({ x0, x1, y0, y1, n, t, amt = 1, seed = "b", rMax = 22 }) => (
  <g>
    {new Array(Math.round(n * clamp01(amt))).fill(true).map((_, i) => {
      const sp = 0.12 + random(`${seed}v${i}`) * 0.18;
      const u = (t * sp + random(`${seed}o${i}`)) % 1;
      const x = mix(x0, x1, random(`${seed}x${i}`)) + Math.sin(t * 1.5 + i) * 18;
      const y = mix(y1, y0, u);
      const r = 6 + random(`${seed}r${i}`) * rMax;
      return <Bubble key={i} x={x} y={y} r={r} o={Math.min(1, (1 - u) * 3, u * 6)} hue={i % 3} />;
    })}
  </g>
);
export const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly o?: number; readonly hue?: number }> = ({ x, y, r, o = 1, hue = 0 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="#effcff" opacity={0.45} stroke={["#8fe3ff", "#ffa8e0", "#c9a8ff"][hue % 3]} strokeWidth={2} />
    <path d={`M${x - r * 0.55} ${y - r * 0.2} A${r * 0.6} ${r * 0.6} 0 0 1 ${x - r * 0.1} ${y - r * 0.62}`} stroke="#ffffff" strokeWidth={Math.max(1.5, r * 0.14)} fill="none" strokeLinecap="round" />
  </g>
);
// A heap of foam (clumped bubbles), centre bottom at (x, y), width w
const Foam: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly t: number; readonly a: number; readonly seed: string }> = ({ x, y, w, t, a, seed }) => {
  if (a <= 0.01) return null;
  const n = Math.max(3, Math.round(w / 34));
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const cx = x - w / 2 + (i + 0.5) * (w / n);
        const r = (22 + random(`${seed}${i}`) * 22) * a;
        const cy = y - r * 0.5 - random(`${seed}y${i}`) * 18 * a + Math.sin(t * 2 + i) * 2;
        return (
          <g key={i}>
            <circle cx={cx} cy={cy} r={r} fill="#ffffff" {...ol("#ffffff", 2)} />
            <circle cx={cx - r * 0.3} cy={cy - r * 0.3} r={r * 0.22} fill="#e6f8ff" />
          </g>
        );
      })}
    </g>
  );
};

// A wall tap. Origin = wall mount; the spout opens at (x + 66·s·face, y + 34·s). flow 0..1 turns the handle and pours to fallTo.
export const TAP_SPOUT: [number, number] = [66, 34];
const TapArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly flow?: number; readonly face?: number; readonly gold?: boolean; readonly fallTo?: number }> = ({ x, y, t, s = 1, flow = 0, face = 1, gold = false, fallTo }) => {
  const m = gold ? W.gold : "#cfe4ff";
  const md = gold ? W.goldDeep : "#9cbde4";
  const sx = x + TAP_SPOUT[0] * s * face;
  const sy = y + TAP_SPOUT[1] * s;
  return (
    <g>
      {fallTo !== undefined && <Pour x={sx} y={sy} y1={fallTo} flow={flow} t={t} w={18 * s} />}
      <g transform={`translate(${x} ${y}) scale(${s * face} ${s})`}>
        <rect x={-10} y={-16} width={20} height={32} rx={6} fill={md} {...ol(md, 2)} />
        <path d="M0 -8 L54 -8 Q74 -8 74 12 L74 30 L58 30 L58 16 Q58 8 50 8 L0 8Z" fill={m} {...ol(m, 2)} />
        <rect x={56} y={26} width={20} height={8} rx={3} fill={md} />
        <rect x={20} y={-30} width={10} height={24} fill={md} {...ol(md, 1.6)} />
        <g transform={`translate(25 -32) rotate(${flow * 90})`}>
          <rect x={-24} y={-6} width={48} height={12} rx={6} fill={m} {...ol(m, 2)} />
          <circle r={7} fill={gold ? "#ff5d8f" : W.blue} {...ol(gold ? "#ff5d8f" : W.blue, 1.6)} />
        </g>
        <path d="M10 -2 L44 -2" stroke="#ffffff" strokeWidth={3} opacity={0.7} strokeLinecap="round" />
      </g>
    </g>
  );
};
export const Tap = important(TapArt);

// A little flower with a face. droop 0..1 (1 = wilting, head hanging, eyes shut). Origin at the stem base; ~150 tall at s 1.
const FlowerArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly c: string; readonly s?: number; readonly droop?: number; readonly face?: boolean; readonly ph?: number }> = ({ x, y, t, c, s = 1, droop = 0, face = true, ph = 0 }) => {
  const d = clamp01(droop);
  const sway = Math.sin(t * 1.6 + ph) * 4 * (1 - d * 0.6);
  const bend = d * 118 + sway;
  const leaf = colorMix("#4fd47c", "#9bc96a", d * 0.5);
  const pet = colorMix(c, lite(c, 0.25), d * 0.4);
  const pk = mix(1, 0.78, d);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M0 0 Q2 -40 0 -80" stroke={leaf} strokeWidth={9} fill="none" strokeLinecap="round" />
      <ellipse cx={-18} cy={-38} rx={20} ry={9} transform={`rotate(${-25 + d * 40} -18 -38)`} fill={leaf} {...ol(leaf, 1.6)} />
      <ellipse cx={18} cy={-52} rx={20} ry={9} transform={`rotate(${25 + d * 30} 18 -52)`} fill={leaf} {...ol(leaf, 1.6)} />
      <g transform={`rotate(${bend} 0 -80)`}>
        <path d="M0 -80 Q-3 -118 0 -150" stroke={leaf} strokeWidth={8} fill="none" strokeLinecap="round" />
        <g transform={`translate(0 -150) rotate(${-bend * 0.25})`}>
          {new Array(6).fill(true).map((_, i) => (
            <ellipse key={i} transform={`rotate(${i * 60 + t * 0}) translate(0 ${-26 * pk})`} rx={16 * pk} ry={24 * pk} fill={pet} {...ol(pet, 2)} />
          ))}
          <circle r={19} fill={W.sunny} {...ol(W.orange, 2)} />
          {face &&
            (d > 0.5 ? (
              <g stroke={FEAT} strokeWidth={2.4} fill="none" strokeLinecap="round">
                <path d="M-11 -3 Q-7 1 -3 -3 M3 -3 Q7 1 11 -3" />
                <path d="M-6 10 Q0 6 6 10" />
              </g>
            ) : (
              <g>
                <circle cx={-7} cy={-3} r={3.2} fill={FEAT} />
                <circle cx={7} cy={-3} r={3.2} fill={FEAT} />
                <circle cx={-6} cy={-4.2} r={1.1} fill="#ffffff" />
                <circle cx={8} cy={-4.2} r={1.1} fill="#ffffff" />
                <path d="M-7 6 Q0 13 7 6" stroke={FEAT} strokeWidth={2.4} fill="none" strokeLinecap="round" />
                <circle cx={-13} cy={5} r={3.5} fill={P.cheek} opacity={0.6} />
                <circle cx={13} cy={5} r={3.5} fill={P.cheek} opacity={0.6} />
              </g>
            ))}
        </g>
      </g>
    </g>
  );
};
export const Flower = important(FlowerArt);

// ---------------------------------------------------------------- 1. THE LEAKING VILLAGE
// Round houses with drop-shaped roofs along a sidewalk (house bases y 770, sidewalk 770–840), a cobbled street (840–1100).
// Actors on the street: feet y 940–1010 at VILLAGE_S; walking up to a wall pipe: feet y ~820.
export const VILLAGE_S = { kid: 0.62, wally: 0.6, villager: 0.56 };
export const VILLAGE_GROUND = 770;
export const VILLAGE_FEET = 980;
export const VILLAGE_SPOT = { far: -420, left: 250, flower: 600, kitchen: 900, gap: 1220, middle: 1540, right: 1800, house5: 2140, farRight: 2780 };
export type LeakKind = "drip" | "spray";
export interface Leak {
  readonly x: number;
  readonly y: number;
  readonly kind: LeakKind;
  readonly to: number; // where drips land / spray lands (y)
  readonly stand: [number, number]; // feet of whoever fixes it (scale VILLAGE_S.kid)
}
export const LEAKS: readonly Leak[] = [
  { x: 360, y: 650, kind: "drip", to: 836, stand: [300, 830] },
  { x: 1300, y: 760, kind: "spray", to: 1000, stand: [1230, 840] }, // sprays +x across the street, lands ~ (1700, 1000)
  { x: 1660, y: 650, kind: "drip", to: 836, stand: [1600, 830] },
  { x: 2230, y: 650, kind: "drip", to: 838, stand: [2170, 830] },
];
// The kitchen window with the running tap (the window frame, the tap spout, where the sink catches it, where to stand to reach it)
export const KITCHEN = { x: 980, window: { x0: 890, y0: 520, x1: 1070, y1: 680 }, tap: [962, 616] as [number, number], sinkY: 650, stand: [985, 830] as [number, number] };
// The wilting flower by the road (stem base). Emma kneels/stands at FLOWER_SPOT.x - 90.
export const FLOWER_SPOT = { x: 600, y: 846, s: 0.6 };
// The three black clouds, in the sky layer (parallax p 0.15: they barely move with the camera). Screen-ish coordinates.
export const CLOUDS: readonly [number, number][] = [
  [470, 120],
  [980, 90],
  [1490, 125],
];
export const CLOUD_P = 0.15;

const HOUSES: readonly { x: number; wall: string; roof: string; kitchen?: boolean }[] = [
  { x: -420, wall: "#ffd6a8", roof: W.blue },
  { x: 250, wall: "#c9ffe6", roof: W.lilac },
  { x: 900, wall: "#fff1a8", roof: W.pink, kitchen: true },
  { x: 1540, wall: "#ffd0ec", roof: W.turq },
  { x: 2140, wall: "#e2d2ff", roof: W.aqua },
  { x: 2780, wall: "#c8f4ff", roof: W.coral },
];

const RoundHouse: React.FC<{ readonly x: number; readonly wall: string; readonly roof: string; readonly t: number; readonly kitchen?: boolean; readonly tap: number }> = ({ x, wall, roof, t, kitchen, tap }) => {
  const door = colorMix(roof, "#ff9a3d", 0.3);
  return (
    <g transform={`translate(${x} ${VILLAGE_GROUND})`}>
      <ellipse cx={0} cy={4} rx={190} ry={14} fill={deep(W.grass, 0.15)} opacity={0.5} />
      <path d="M-170 0 L-170 -190 Q-170 -290 0 -290 Q170 -290 170 -190 L170 0Z" fill={wall} {...ol(wall)} />
      <path d="M-150 -200 Q-150 -266 -60 -276" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.5} strokeLinecap="round" />
      {/* the drop-shaped roof */}
      <path d="M0 -530 C30 -470 205 -400 208 -330 Q208 -262 0 -262 Q-208 -262 -208 -330 C-205 -400 -30 -470 0 -530Z" fill={roof} {...ol(roof)} />
      <path d="M-30 -460 C-90 -420 -160 -380 -164 -330" stroke="#ffffff" strokeWidth={12} fill="none" opacity={0.45} strokeLinecap="round" />
      <path d="M-200 -300 Q0 -280 200 -300" stroke={deep(roof, 0.2)} strokeWidth={6} fill="none" />
      <path d={SPARK} transform={`translate(0 -542) scale(${1.4 + Math.sin(t * 3 + x) * 0.3})`} fill={W.sunnyLight} />
      {/* door */}
      <path d={kitchen ? "M-140 0 L-140 -110 Q-140 -160 -95 -160 Q-50 -160 -50 -110 L-50 0Z" : "M-85 0 L-85 -110 Q-85 -160 -40 -160 Q5 -160 5 -110 L5 0Z"} fill={door} {...ol(door)} />
      <circle cx={kitchen ? -64 : -10} cy={-72} r={6} fill={W.gold} {...ol(W.gold, 1.4)} />
      <rect x={kitchen ? -152 : -97} y={-4} width={114} height={12} rx={5} fill={W.cream} {...ol(W.cream, 1.6)} />
      {kitchen ? (
        <KitchenWindow t={t} tap={tap} />
      ) : (
        <g transform="translate(86 -170)">
          <circle r={40} fill="#bff3ff" {...ol(lite(roof, 0.1), 3)} />
          <path d="M-40 0 L40 0 M0 -40 L0 40" stroke={lite(roof, 0.1)} strokeWidth={6} />
          <path d="M-24 -14 Q-20 -24 -10 -28" stroke="#ffffff" strokeWidth={5} fill="none" strokeLinecap="round" />
          <rect x={-52} y={42} width={104} height={22} rx={8} fill={W.coral} {...ol(W.coral, 2)} />
          {[-34, -10, 14, 36].map((fx, i) => (
            <circle key={fx} cx={fx} cy={36 + Math.sin(t * 2 + i) * 1.5} r={10} fill={[W.sunny, W.pink, W.lilac, W.aqua][i]} {...ol([W.sunny, W.pink, W.lilac, W.aqua][i], 1.4)} />
          ))}
        </g>
      )}
    </g>
  );
};

// The open kitchen window (house-local coords): a pale kitchen inside, a sink, and a tap that can run with nobody there
const KitchenWindow: React.FC<{ readonly t: number; readonly tap: number }> = ({ t, tap }) => {
  const x0 = KITCHEN.window.x0 - 900;
  const x1 = KITCHEN.window.x1 - 900;
  const y0 = KITCHEN.window.y0 - VILLAGE_GROUND;
  const y1 = KITCHEN.window.y1 - VILLAGE_GROUND;
  const sinkY = KITCHEN.sinkY - VILLAGE_GROUND;
  const frame = "#ff9ad6";
  return (
    <g>
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={10} fill="#fff6d8" {...ol(frame, 3)} />
      {/* inside: tiles, a shelf with cups */}
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${x0} ${y0 + 30 + i * 30} L${x1} ${y0 + 30 + i * 30}`} stroke="#f2e2b0" strokeWidth={2} />
      ))}
      <rect x={x0 + 90} y={y0 + 30} width={70} height={8} rx={3} fill="#e0a070" />
      <rect x={x0 + 98} y={y0 + 12} width={16} height={18} rx={4} fill={W.pink} {...ol(W.pink, 1.4)} />
      <rect x={x0 + 126} y={y0 + 14} width={14} height={16} rx={4} fill={W.aqua} {...ol(W.aqua, 1.4)} />
      {/* sink */}
      <path d={`M${x0 + 26} ${sinkY} L${x1 - 14} ${sinkY} L${x1 - 26} ${y1 - 4} L${x0 + 38} ${y1 - 4}Z`} fill="#e6f0ff" {...ol("#e6f0ff", 2)} />
      {tap > 0.01 && <ellipse cx={KITCHEN.tap[0] - 900} cy={sinkY + 4} rx={44} ry={6} fill={P.waterLight} opacity={0.8} />}
      <TapArt x={KITCHEN.tap[0] - 900 - TAP_SPOUT[0] * 0.8} y={KITCHEN.tap[1] - VILLAGE_GROUND - TAP_SPOUT[1] * 0.8} s={0.8} t={t} flow={tap} fallTo={sinkY + 2} />
      {/* open shutters + sill */}
      <path d={`M${x0} ${y0} L${x0 - 50} ${y0 + 10} L${x0 - 50} ${y1 - 10} L${x0} ${y1}Z`} fill={W.aqua} {...ol(W.aqua, 2)} />
      <path d={`M${x1} ${y0} L${x1 + 50} ${y0 + 10} L${x1 + 50} ${y1 - 10} L${x1} ${y1}Z`} fill={W.aqua} {...ol(W.aqua, 2)} />
      <path d={`M${x0 - 36} ${y0 + 50} L${x0 - 14} ${y0 + 50} M${x0 - 36} ${y1 - 50} L${x0 - 14} ${y1 - 50} M${x1 + 14} ${y0 + 50} L${x1 + 36} ${y0 + 50} M${x1 + 14} ${y1 - 50} L${x1 + 36} ${y1 - 50}`} stroke={deep(W.aqua, 0.2)} strokeWidth={4} strokeLinecap="round" />
      <rect x={x0 - 14} y={y1} width={x1 - x0 + 28} height={16} rx={6} fill={frame} {...ol(frame, 2)} />
      {/* water spilling over the sill when the tap runs a long time */}
      {tap > 0.5 && <Drip x={x0 + 40} y={y1 + 16} y1={66} v={tap - 0.4} t={t} seed={3} s={0.9} />}
    </g>
  );
};

// A wall pipe: path of points, drawn as a fat rounded tube with bolt joints
const PipeRun: React.FC<{ readonly pts: readonly [number, number][]; readonly c?: string }> = ({ pts, c = "#5fc0ff" }) => {
  const d = `M${pts.map(([x, y]) => `${x} ${y}`).join(" L")}`;
  return (
    <g>
      <path d={d} stroke={deep(c, 0.3)} strokeWidth={28} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke={c} strokeWidth={22} fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d={d} stroke="#ffffff" strokeWidth={5} fill="none" opacity={0.45} strokeLinejoin="round" transform="translate(-4 -5)" />
      {pts.slice(1, -1).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={17} fill={c} {...ol(c, 2.4)} />
      ))}
    </g>
  );
};
// The joint at a leak: cracked and bubbling while it leaks, bolted + shiny when fixed
const LeakJoint: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly t: number; readonly vertical?: boolean }> = ({ x, y, v, t, vertical }) => {
  const c = "#7fd0ff";
  return (
    <g transform={`translate(${x} ${y}) rotate(${vertical ? 90 : 0})`}>
      <rect x={-14} y={-22} width={28} height={44} rx={6} fill={c} {...ol(c, 2.4)} />
      {v > 0.01 ? (
        <g>
          <path d="M-6 -16 L2 -6 L-4 2 L4 12" stroke="#2b4b8a" strokeWidth={3} fill="none" strokeLinecap="round" />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={-4 + i * 5} cy={16 + ((t * 30 + i * 6) % 10)} r={3} fill={P.waterHi} opacity={0.9} />
          ))}
        </g>
      ) : (
        <g>
          <circle cx={0} cy={-12} r={4} fill="#e8f4ff" {...ol("#e8f4ff", 1.4)} />
          <circle cx={0} cy={12} r={4} fill="#e8f4ff" {...ol("#e8f4ff", 1.4)} />
          <path d={SPARK} transform={`translate(14 -20) scale(${0.8 + Math.sin(t * 4) * 0.3})`} fill="#ffffff" />
        </g>
      )}
    </g>
  );
};

const StormCloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly u: number; readonly t: number; readonly i: number }> = ({ x, y, s, u, t, i }) => {
  const col = colorMix(W.cloudBlack, W.cloudBlue, u);
  const under = colorMix("#37324f", "#2a95e8", u);
  const k = 1 + bump(u, 0, 1) * 0.18;
  const happy = u > 0.5;
  return (
    <g transform={`translate(${x + Math.sin(t * 0.45 + i * 2) * 14} ${y + Math.sin(t * 0.7 + i) * 5}) scale(${s * k})`}>
      {u < 0.99 &&
        new Array(6).fill(true).map((_, j) => {
          const w = (t * 1.3 + j / 6) % 1;
          return <path key={j} d={`M${-80 + j * 32} ${60 + w * 90} l-5 16`} stroke="#5a6aa8" strokeWidth={4} strokeLinecap="round" opacity={(1 - u) * (1 - w) * 0.8} />;
        })}
      <rect x={-130} y={20} width={260} height={50} rx={25} fill={under} {...ol(under, 2)} />
      {[
        [-100, 10, 52],
        [-40, -34, 70],
        [44, -26, 62],
        [104, 12, 46],
        [0, 18, 60],
      ].map(([cx, cy, r], j) => (
        <circle key={j} cx={cx} cy={cy} r={r} fill={col} {...ol(col, 2.2)} />
      ))}
      <rect x={-120} y={8} width={240} height={50} rx={25} fill={col} />
      <ellipse cx={-40} cy={-56} rx={30} ry={12} fill="#ffffff" opacity={0.18 + u * 0.35} />
      {/* face */}
      <g transform="translate(0 0)">
        {happy ? (
          <g stroke={FEAT} strokeWidth={4} fill="none" strokeLinecap="round">
            <path d="M-38 -4 Q-28 -16 -18 -4 M18 -4 Q28 -16 38 -4" />
          </g>
        ) : (
          <g>
            <circle cx={-28} cy={-4} r={13} fill="#ffffff" {...ol("#ffffff", 1.6)} />
            <circle cx={28} cy={-4} r={13} fill="#ffffff" {...ol("#ffffff", 1.6)} />
            <circle cx={-26 + Math.sin(t * 1.2) * 3} cy={-1} r={6} fill="#2a1f3a" />
            <circle cx={30 + Math.sin(t * 1.2) * 3} cy={-1} r={6} fill="#2a1f3a" />
            <path d="M-42 -24 L-16 -18 M42 -24 L16 -18" stroke="#2a1f3a" strokeWidth={4} strokeLinecap="round" />
          </g>
        )}
        <path d={`M-22 26 Q0 ${26 + mix(-12, 18, u)} 22 26`} stroke={happy ? FEAT : "#2a1f3a"} strokeWidth={4} fill="none" strokeLinecap="round" />
        {happy && <circle cx={-52} cy={16} r={10} fill={P.cheek} opacity={0.65} />}
        {happy && <circle cx={52} cy={16} r={10} fill={P.cheek} opacity={0.65} />}
      </g>
      {u > 0.02 &&
        u < 0.98 &&
        new Array(8).fill(true).map((_, j) => {
          const a = (j / 8) * Math.PI * 2;
          const r = 90 + u * 120;
          return <path key={j} d={SPARK} transform={`translate(${Math.cos(a) * r} ${Math.sin(a) * r * 0.6}) scale(${1.6 * bump(u, 0, 1)})`} fill={W.sunnyLight} />;
        })}
    </g>
  );
};

const DropLamp: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-7} y={-300} width={14} height={300} fill={W.lilacDeep} {...ol(W.lilacDeep, 2)} />
    <rect x={-20} y={-14} width={40} height={14} rx={5} fill={W.lilacDeep} />
    <path d="M0 -300 Q40 -310 50 -280" stroke={W.lilacDeep} strokeWidth={8} fill="none" strokeLinecap="round" />
    <g transform="translate(50 -248) scale(0.7)">
      <circle cy={8} r={60} fill={W.aquaLight} opacity={0.25 + Math.sin(t * 2) * 0.08} />
      <path d={DROP_PATH} fill={W.aquaLight} {...ol(W.aqua, 3)} />
      <path d="M-14 -10 Q-16 4 -8 16" stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

const VillageGround: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={-2000} y={740} width={6000} height={1700} fill={W.grass} />
    <rect x={-2000} y={VILLAGE_GROUND - 6} width={6000} height={76} fill="#fff1d6" />
    {new Array(60).fill(true).map((_, i) => (
      <path key={i} d={`M${-2000 + i * 100} ${VILLAGE_GROUND - 6} L${-2000 + i * 100} ${VILLAGE_GROUND + 70}`} stroke="#f0dcb6" strokeWidth={3} />
    ))}
    <rect x={-2000} y={VILLAGE_GROUND + 64} width={6000} height={14} fill="#f6c8e6" />
    <rect x={-2000} y={VILLAGE_GROUND + 78} width={6000} height={250} fill="#dccbff" />
    {new Array(5).fill(true).map((_, r) =>
      new Array(70).fill(true).map((__, c) => {
        const x = -2000 + c * 88 + (r % 2) * 44;
        const y = VILLAGE_GROUND + 100 + r * 48;
        return <rect key={`${r}-${c}`} x={x} y={y} width={74} height={34} rx={14} fill={(r + c) % 5 === 0 ? "#cdb6ff" : "#e8dcff"} {...ol("#e8dcff", 1.4)} />;
      }),
    )}
    <rect x={-2000} y={VILLAGE_GROUND + 328} width={6000} height={14} fill="#f6c8e6" />
    {new Array(40).fill(true).map((_, i) => {
      const x = -1900 + i * 150 + (i % 3) * 20;
      const y = 1140 + (i % 4) * 40;
      return (
        <g key={i} transform={`translate(${x} ${y})`}>
          <path d={`M-10 0 Q-14 -20 -18 -30 M0 0 Q${Math.sin(t * 1.5 + i) * 4} -26 2 -38 M10 0 Q14 -18 18 -28`} stroke={W.grassDeep} strokeWidth={4} strokeLinecap="round" fill="none" />
          {i % 2 === 0 && <circle cx={2} cy={-40} r={7} fill={[W.pink, W.sunny, W.lilac][i % 3]} {...ol([W.pink, W.sunny, W.lilac][i % 3], 1.4)} />}
        </g>
      );
    })}
  </g>
);

export const Village: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly leaks?: readonly number[]; // 4 intensities 0..1 (LEAKS order)
  readonly kitchenTap?: number; // 0..1
  readonly puddles?: number; // 0..1 size of the street puddles
  readonly blueClouds?: number; // 0..3 how many black clouds have turned bright blue (fractional = turning)
  readonly flower?: number; // the roadside flower: 0 wilting … 1 upright and happy
  readonly showFlower?: boolean; // default true (false when the scene draws its own)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, leaks = [1, 1, 1, 1], kitchenTap = 1, puddles = 1, blueClouds = 0, flower = 0, showFlower = true, behind, children, front, overlay }) => {
  const lv = (i: number) => clamp01(leaks[i] ?? 0);
  return (
    <SetFrame bg={W.skyMid} overlay={overlay}>
      <MagicSky t={t} cam={cam} id="plV" />
      <Layer cam={cam} p={CLOUD_P}>
        {CLOUDS.map(([x, y], i) => (
          <StormCloud key={i} x={x} y={y} s={1.15} u={clamp01(blueClouds - i)} t={t} i={i} />
        ))}
      </Layer>
      <Layer cam={cam} p={1}>
        <VillageGround t={t} />
        {behind}
        {/* pipes behind the houses' fronts (drawn after houses below for the wall runs) */}
        {HOUSES.map((h) => (
          <RoundHouse key={h.x} x={h.x} wall={h.wall} roof={h.roof} t={t} kitchen={h.kitchen} tap={kitchenTap} />
        ))}
        <PipeRun pts={[[100, 650], [440, 650], [440, VILLAGE_GROUND + 4]]} />
        <PipeRun pts={[[1390, 690], [1300, 690], [1300, VILLAGE_GROUND + 30]]} />
        <PipeRun pts={[[1590, 650], [1740, 650], [1740, VILLAGE_GROUND + 4]]} />
        <PipeRun pts={[[1990, 650], [2330, 650], [2330, VILLAGE_GROUND + 4]]} />
        {LEAKS.map((l, i) => (
          <LeakJoint key={i} x={l.x} y={l.y} v={lv(i)} t={t} vertical={l.kind === "spray"} />
        ))}
        {[-80, 1220, 2480].map((x) => (
          <DropLamp key={x} x={x} y={VILLAGE_GROUND + 50} t={t} />
        ))}
        {/* puddles: under each leak and across the street */}
        {(
          [
            [360, 838, 70, 0],
            [1700, 1006, 130, 1],
            [1660, 838, 60, 2],
            [2230, 840, 70, 3],
            [880, 1060, 90, -1],
            [-200, 960, 80, -1],
          ] as const
        ).map(([x, y, rx, li], i) => (
          <Puddle key={i} x={x} y={y} rx={rx} t={t} a={puddles * (li < 0 ? 1 : 0.4 + 0.6 * lv(li))} />
        ))}
        {showFlower && <Flower x={FLOWER_SPOT.x} y={FLOWER_SPOT.y} s={FLOWER_SPOT.s} t={t} c={W.flowerPink} droop={1 - flower} />}
        {children}
        {LEAKS.map((l, i) =>
          l.kind === "drip" ? <Drip key={i} x={l.x} y={l.y + 22} y1={l.to} v={lv(i)} t={t} seed={i} s={1.1} /> : <Spray key={i} x={l.x} y={l.y} v={lv(i)} t={t} dir={1} reach={400} fall={l.to - l.y} />,
        )}
        {front}
      </Layer>
    </SetFrame>
  );
};

// ---------------------------------------------------------------- 2. THE BATHTUB CASTLE (outside)
// A pink castle shaped like a giant clawfoot bathtub with towers, water sloshing over the rim, bubbles out of the windows.
// Kids arrive from the left: feet y ~980, x 250–650 at CASTLE_S.kid. The door is at CASTLE.door.
export const CASTLE = { x: 1150, rim: 420, feet: 840, door: [1150, 800] as [number, number], left: 600, right: 1700 };
export const CASTLE_S = { kid: 0.62, wally: 0.6 };
export const CASTLE_SPOT = { arrive: 420, path: 760, door: 1150 };

const Tower: React.FC<{ readonly x: number; readonly top: number; readonly c: string; readonly roof: string; readonly t: number; readonly w?: number }> = ({ x, top, c, roof, t, w = 130 }) => (
  <g>
    <rect x={x - w / 2} y={top} width={w} height={CASTLE.rim - top + 20} fill={c} {...ol(c)} />
    {new Array(Math.max(1, Math.floor((CASTLE.rim - top) / 60))).fill(true).map((_, i) => (
      <path key={i} d={`M${x - w / 2} ${top + 40 + i * 60} L${x + w / 2} ${top + 40 + i * 60}`} stroke={deep(c, 0.1)} strokeWidth={3} opacity={0.6} />
    ))}
    <path d={`M${x - w / 2 - 22} ${top + 6} L${x} ${top - 170} L${x + w / 2 + 22} ${top + 6}Z`} fill={roof} {...ol(roof)} />
    <path d={`M${x - 20} ${top - 110} L${x - w / 2 + 2} ${top}`} stroke="#ffffff" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
    <path d={`M${x} ${top - 170} L${x} ${top - 230}`} stroke={W.lilacDeep} strokeWidth={5} />
    <path d={`M${x} ${top - 230} Q${x + 30} ${top - 222 + Math.sin(t * 5 + x) * 6} ${x + 56} ${top - 216 + Math.sin(t * 5 + x + 1) * 8} L${x} ${top - 198}Z`} fill={W.sunny} {...ol(W.sunny, 2)} />
    <path d="M0 -58 C14 -38 34 -16 34 8 A34 34 0 0 1 -34 8 C-34 -16 -14 -38 0 -58Z" transform={`translate(${x} ${top - 172}) scale(0.32)`} fill={W.aquaLight} {...ol(W.aqua, 5)} />
    <path d={`M${x - 24} ${top + 110} L${x - 24} ${top + 70} Q${x - 24} ${top + 44} ${x} ${top + 44} Q${x + 24} ${top + 44} ${x + 24} ${top + 70} L${x + 24} ${top + 110}Z`} fill="#bff3ff" {...ol(W.lilacDeep, 2.4)} />
  </g>
);

export const Castle: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly splash?: number; // 0..1 water sloshing over the rim (default 0.7)
  readonly bubbles?: number; // 0..1 bubbles floating out of the windows (default 1)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, splash = 0.7, bubbles = 1, behind, children, front, overlay }) => {
  const body = "#ff8fd3";
  const rim = "#ffc0e8";
  const { left: L, right: R, rim: top } = CASTLE;
  const towers = [
    { x: 680, top: 300, c: "#c9a3ff", roof: W.turq },
    { x: 920, top: 330, c: "#ffb0de", roof: W.lilac },
    { x: 1150, top: 260, c: "#d8bbff", roof: W.pink, w: 170 },
    { x: 1380, top: 330, c: "#ffb0de", roof: W.lilac },
    { x: 1620, top: 300, c: "#c9a3ff", roof: W.turq },
  ];
  const windows: [number, number][] = towers.map((tw) => [tw.x, tw.top + 60]);
  windows.push([800, 560], [1500, 560]);
  return (
    <SetFrame bg={W.skyMid} overlay={overlay}>
      <MagicSky t={t} cam={cam} id="plC" />
      <Layer cam={cam} p={1}>
        <rect x={-2000} y={760} width={6000} height={1700} fill={W.grass} />
        <path d="M-2000 760 C-1000 740 0 770 1000 752 C2000 740 3000 768 4000 755 L4000 790 L-2000 790Z" fill={W.grassDeep} opacity={0.35} />
        {/* the path from the door to the front */}
        {[
          [1150, 880, 70],
          [1040, 950, 80],
          [900, 1010, 90],
          [740, 1060, 100],
          [560, 1100, 110],
        ].map(([x, y, r], i) => (
          <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.32} fill="#fff1d6" {...ol("#f0dcb6", 2)} />
        ))}
        {behind}
        {/* towers rise behind the rim */}
        {towers.map((tw) => (
          <Tower key={tw.x} {...tw} t={t} />
        ))}
        {/* water filling the tub, sloshing */}
        <path d={`M${L + 10} ${top} ${new Array(12).fill(true).map((_, i) => `Q${L + 10 + (i + 0.5) * 90} ${top - 26 - Math.sin(t * 3 + i) * 10} ${L + 10 + (i + 1) * 90} ${top - 8}`).join(" ")} L${R - 10} ${top + 20} L${L + 10} ${top + 20}Z`} fill={W.aqua} {...ol(W.aqua, 2)} />
        {new Array(8).fill(true).map((_, i) => {
          const u = (t * 1.1 + i / 8) % 1;
          const x = L + 80 + i * 130 + (i % 2 ? 1 : -1) * u * 40;
          return <circle key={i} cx={x} cy={top - 20 - Math.sin(Math.PI * u) * 110 * splash} r={8 + (i % 3) * 3} fill={i % 2 ? P.waterLight : P.water} opacity={splash > 0.02 ? 1 - u * 0.6 : 0} />;
        })}
        <Foam x={1000} y={top - 6} w={240} t={t} a={0.7} seed="cf1" />
        <Foam x={1450} y={top - 6} w={200} t={t} a={0.6} seed="cf2" />
        {/* the tub body */}
        <path d={`M${L} ${top} L${R} ${top} C${R} ${top + 180} ${R - 40} ${top + 340} ${R - 160} ${top + 370} L${L + 160} ${top + 370} C${L + 40} ${top + 340} ${L} ${top + 180} ${L} ${top}Z`} fill={body} {...ol(body)} />
        <path d={`M${L + 40} ${top + 60} C${L + 40} ${top + 200} ${L + 80} ${top + 300} ${L + 170} ${top + 330}`} stroke="#ffffff" strokeWidth={14} fill="none" opacity={0.35} strokeLinecap="round" />
        <path d={`M${L + 6} ${top + 70} L${R - 6} ${top + 70}`} stroke={W.gold} strokeWidth={12} />
        {new Array(16).fill(true).map((_, i) => (
          <circle key={i} cx={L + 40 + i * 68} cy={top + 70} r={5} fill={i % 2 ? W.aquaLight : W.pinkLight} opacity={0.7 + 0.3 * Math.sin(t * 4 + i)} />
        ))}
        <rect x={L - 24} y={top - 26} width={R - L + 48} height={50} rx={25} fill={rim} {...ol(rim)} />
        <rect x={L} y={top - 18} width={R - L} height={10} rx={5} fill="#ffffff" opacity={0.6} />
        {/* portholes */}
        {[800, 1500].map((x) => (
          <g key={x}>
            <circle cx={x} cy={560} r={56} fill="#bff3ff" {...ol(W.gold, 4)} />
            <circle cx={x} cy={560} r={56} fill="none" stroke={W.gold} strokeWidth={10} />
            <path d={`M${x - 26} ${540} Q${x - 22} ${522} ${x - 6} ${516}`} stroke="#ffffff" strokeWidth={6} fill="none" strokeLinecap="round" />
          </g>
        ))}
        {/* the golden door */}
        <path d={`M${CASTLE.door[0] - 80} ${CASTLE.door[1]} L${CASTLE.door[0] - 80} ${CASTLE.door[1] - 150} Q${CASTLE.door[0] - 80} ${CASTLE.door[1] - 230} ${CASTLE.door[0]} ${CASTLE.door[1] - 230} Q${CASTLE.door[0] + 80} ${CASTLE.door[1] - 230} ${CASTLE.door[0] + 80} ${CASTLE.door[1] - 150} L${CASTLE.door[0] + 80} ${CASTLE.door[1]}Z`} fill={W.turq} {...ol(W.turq)} />
        <path d={`M${CASTLE.door[0]} ${CASTLE.door[1]} L${CASTLE.door[0]} ${CASTLE.door[1] - 226}`} stroke={deep(W.turq, 0.2)} strokeWidth={4} />
        <path d={`M${CASTLE.door[0] - 80} ${CASTLE.door[1] - 150} Q${CASTLE.door[0] - 80} ${CASTLE.door[1] - 230} ${CASTLE.door[0]} ${CASTLE.door[1] - 230} Q${CASTLE.door[0] + 80} ${CASTLE.door[1] - 230} ${CASTLE.door[0] + 80} ${CASTLE.door[1] - 150}`} stroke={W.gold} strokeWidth={10} fill="none" />
        <circle cx={CASTLE.door[0] - 22} cy={CASTLE.door[1] - 100} r={9} fill={W.gold} {...ol(W.gold, 1.6)} />
        <circle cx={CASTLE.door[0] + 22} cy={CASTLE.door[1] - 100} r={9} fill={W.gold} {...ol(W.gold, 1.6)} />
        {/* clawfeet */}
        {[L + 130, R - 130].map((x, i) => (
          <g key={x} transform={`translate(${x} ${top + 360}) scale(${i ? -1 : 1} 1)`}>
            <path d="M-50 0 Q-60 50 -40 70 L-70 80 Q-74 60 -90 74 Q-80 90 -40 92 L40 92 Q60 70 40 40 Q30 10 40 0Z" fill={W.gold} {...ol(W.gold)} />
            <path d="M-56 88 L-60 96 M-36 90 L-38 98 M-16 91 L-16 99" stroke={W.goldDeep} strokeWidth={4} strokeLinecap="round" />
          </g>
        ))}
        {/* bushes */}
        {[420, 1880, 260, 2100].map((x, i) => (
          <g key={x} transform={`translate(${x} ${790 + (i > 1 ? 60 : 0)})`}>
            {[-40, 0, 40].map((dx, k) => (
              <circle key={k} cx={dx} cy={-30 - (k === 1 ? 16 : 0)} r={42} fill={i % 2 ? W.mint : W.grassDeep} {...ol(i % 2 ? W.mint : W.grassDeep, 2)} />
            ))}
            {[-30, 10, 34].map((dx, k) => (
              <circle key={k} cx={dx} cy={-44 + k * 8} r={8} fill={[W.pink, W.sunny, W.lilac][k]} {...ol([W.pink, W.sunny, W.lilac][k], 1.4)} />
            ))}
          </g>
        ))}
        {children}
        {/* bubbles drifting out of every window */}
        {bubbles > 0.01 &&
          windows.map(([wx, wy], k) =>
            new Array(4).fill(true).map((_, j) => {
              const u = (t * 0.3 + j / 4 + k * 0.13) % 1;
              const r = (10 + random(`cb${k}${j}`) * 18) * bubbles;
              return <Bubble key={`${k}${j}`} x={wx + Math.sin(u * 6 + j) * 30 + u * (k % 2 ? 80 : -80)} y={wy - u * 360} r={r} o={Math.min(1, (1 - u) * 2.5, u * 8)} hue={j + k} />;
            }),
          )}
        {front}
      </Layer>
    </SetFrame>
  );
};

// ---------------------------------------------------------------- 3. THE CASTLE BATHROOM (inside)
// A tiled bathroom with a big window and a GIANT clawfoot tub on the right. The monster sits IN the tub (pass him as `inTub`,
// his feet origin at TUB.seat — the front of the tub hides him below the rim). Kids stand on the left: feet y ~980, x 250–620,
// scale ~1. TubBack/TubFront are exported for scenes that build their own room.
export const TUB = {
  x: 1240,
  left: 780,
  right: 1700,
  rim: 540, // centre line of the rim ellipse (ry 56); the front rim edge is at y 596
  rimRy: 56,
  bottom: 880,
  floor: 945, // under the clawfeet
  water: 560, // water surface y (rises a little with overflow)
  seat: [1180, 800] as [number, number], // monster's feet origin when sitting in the tub (body shows above y ~540)
  tap: [1636, 470] as [number, number], // the golden spout mouth
  handle: [1748, 520] as [number, number], // the tap's handles (where a hand turns it off)
  outLeft: [640, 980] as [number, number], // where someone jumping out of the tub lands
};
export const BATH_FLOOR = 790;
export const BUCKET_SPOT = { x: 1846, y: 900 }; // the little stool top where the small bucket waits
export const BATH_KIDS: readonly [number, number][] = [
  [300, 985],
  [500, 990],
];

export const TubBack: React.FC<{ readonly t: number; readonly overflow?: number; readonly bubbles?: number; readonly tap?: number }> = ({ t, overflow = 0, bubbles = 0.6, tap = 0 }) => {
  const inner = "#f4fbff";
  const wy = TUB.water - overflow * 18;
  const rx = (TUB.right - TUB.left) / 2;
  return (
    <g>
      {/* the golden tap standpipe at the right end */}
      <path d={`M${TUB.right + 48} ${TUB.floor} L${TUB.right + 48} 440 Q${TUB.right + 48} 380 ${TUB.right - 10} 380 L${TUB.tap[0] + 20} 380 Q${TUB.tap[0]} 380 ${TUB.tap[0]} 410 L${TUB.tap[0]} ${TUB.tap[1]}`} stroke={W.goldDeep} strokeWidth={36} fill="none" strokeLinejoin="round" />
      <path d={`M${TUB.right + 48} ${TUB.floor} L${TUB.right + 48} 440 Q${TUB.right + 48} 380 ${TUB.right - 10} 380 L${TUB.tap[0] + 20} 380 Q${TUB.tap[0]} 380 ${TUB.tap[0]} 410 L${TUB.tap[0]} ${TUB.tap[1]}`} stroke={W.gold} strokeWidth={28} fill="none" strokeLinejoin="round" />
      <path d={`M${TUB.right + 40} 860 L${TUB.right + 40} 450`} stroke="#fff6c0" strokeWidth={6} opacity={0.8} />
      <rect x={TUB.tap[0] - 22} y={TUB.tap[1] - 8} width={44} height={16} rx={6} fill={W.goldDeep} {...ol(W.goldDeep, 2)} />
      {[-1, 1].map((k) => (
        <g key={k} transform={`translate(${TUB.handle[0] + k * 46} ${TUB.handle[1]}) rotate(${tap * 90 * k})`}>
          <rect x={-30} y={-8} width={60} height={16} rx={8} fill={W.gold} {...ol(W.gold, 2)} />
          <rect x={-8} y={-30} width={16} height={60} rx={8} fill={W.gold} {...ol(W.gold, 2)} />
          <circle r={12} fill={k < 0 ? "#ff5d8f" : W.blue} {...ol(k < 0 ? "#ff5d8f" : W.blue, 2)} />
        </g>
      ))}
      <path d={`M${TUB.handle[0] - 46} ${TUB.handle[1]} L${TUB.handle[0] + 46} ${TUB.handle[1]}`} stroke={W.goldDeep} strokeWidth={10} />
      {/* inside of the tub + the water surface */}
      <ellipse cx={TUB.x} cy={TUB.rim} rx={rx} ry={TUB.rimRy} fill={inner} {...ol(inner)} />
      <ellipse cx={TUB.x} cy={wy} rx={rx - 24} ry={TUB.rimRy - 14} fill={W.aqua} {...ol(W.aqua, 2)} />
      <ellipse cx={TUB.x - 120} cy={wy - 8} rx={rx * 0.45} ry={12} fill={W.aquaLight} opacity={0.7} />
      {[0, 1, 2].map((i) => {
        const u = (t * 0.5 + i / 3) % 1;
        return <ellipse key={i} cx={TUB.x + 140 - i * 180} cy={wy + 6} rx={30 + u * 90} ry={6 + u * 12} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={0.7 * (1 - u)} />;
      })}
      <Foam x={TUB.x - 200} y={wy - 4} w={300} t={t} a={bubbles} seed="tb1" />
      <Foam x={TUB.x + 230} y={wy - 4} w={240} t={t + 1} a={bubbles * 0.9} seed="tb2" />
      <Pour x={TUB.tap[0]} y={TUB.tap[1] + 8} y1={wy} flow={tap} t={t} w={30} />
    </g>
  );
};

export const TubFront: React.FC<{ readonly t: number; readonly overflow?: number; readonly bubbles?: number }> = ({ t, overflow = 0, bubbles = 0.6 }) => {
  const body = "#ff9ad8";
  const rim = "#ffd0ef";
  const rx = (TUB.right - TUB.left) / 2;
  const { left: L, right: R } = TUB;
  const front = TUB.rim + TUB.rimRy;
  const of = clamp01(overflow);
  return (
    <g>
      {/* front foam peeking over the rim (in front of a bather's tummy) */}
      <Foam x={TUB.x - 60} y={front - 8} w={520} t={t + 2} a={bubbles * 0.85} seed="tf1" />
      <path d={`M${L} ${TUB.rim} A${rx} ${TUB.rimRy} 0 0 0 ${R} ${TUB.rim} C${R} ${TUB.rim + 210} ${R - 60} ${TUB.bottom - 20} ${R - 200} ${TUB.bottom} L${L + 200} ${TUB.bottom} C${L + 60} ${TUB.bottom - 20} ${L} ${TUB.rim + 210} ${L} ${TUB.rim}Z`} fill={body} {...ol(body)} />
      <path d={`M${L + 40} ${front + 30} C${L + 40} ${front + 140} ${L + 90} ${TUB.bottom - 60} ${L + 200} ${TUB.bottom - 30}`} stroke="#ffffff" strokeWidth={16} fill="none" opacity={0.35} strokeLinecap="round" />
      <path d={`M${L + 14} ${front + 70} Q${TUB.x} ${front + 130} ${R - 14} ${front + 70}`} stroke={W.gold} strokeWidth={12} fill="none" />
      {new Array(9).fill(true).map((_, i) => {
        const u = (i + 0.5) / 9;
        const x = mix(L + 30, R - 30, u);
        const y = front + 70 + Math.sin(Math.PI * u) * 58;
        return <path key={i} d={DROP_PATH} transform={`translate(${x} ${y + 28}) scale(0.28)`} fill={i % 2 ? W.aquaLight : "#ffffff"} {...ol(W.aqua, 6)} />;
      })}
      {/* the rolled front rim */}
      <path d={`M${L - 14} ${TUB.rim} A${rx + 14} ${TUB.rimRy + 12} 0 0 0 ${R + 14} ${TUB.rim}`} stroke={deep(rim, 0.08)} strokeWidth={32} fill="none" strokeLinecap="round" />
      <path d={`M${L - 14} ${TUB.rim} A${rx + 14} ${TUB.rimRy + 12} 0 0 0 ${R + 14} ${TUB.rim}`} stroke={rim} strokeWidth={24} fill="none" strokeLinecap="round" />
      <path d={`M${L + 60} ${TUB.rim + 40} A${rx} ${TUB.rimRy} 0 0 0 ${TUB.x - 100} ${front + 8}`} stroke="#ffffff" strokeWidth={6} fill="none" opacity={0.7} strokeLinecap="round" />
      {/* golden clawfeet */}
      {[L + 150, R - 150].map((x, i) => (
        <g key={x} transform={`translate(${x} ${TUB.bottom - 14}) scale(${i ? -1 : 1} 1)`}>
          <path d="M-40 0 Q-50 36 -34 50 L-62 58 Q-66 42 -80 52 Q-72 66 -34 70 L36 70 Q52 50 36 24 Q28 6 36 0Z" fill={W.gold} {...ol(W.gold)} />
          <path d="M-50 66 L-52 74 M-30 68 L-31 76 M-12 69 L-12 77" stroke={W.goldDeep} strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      {/* overflow: water brimming along the front rim, then wavy sheets running down to the floor */}
      {of > 0.01 && (
        <path d={`M${L + 10} ${TUB.rim + 6} A${rx - 10} ${TUB.rimRy - 4} 0 0 0 ${R - 10} ${TUB.rim + 6}`} stroke={P.water} strokeWidth={10 + of * 10} fill="none" opacity={0.85} strokeLinecap="round" />
      )}
      {of > 0.01 &&
        [L + 130, TUB.x - 150, TUB.x + 110, R - 140].map((x, i) => {
          const ry = TUB.rim + Math.sin(Math.PI * clamp01((x - L) / (R - L))) * TUB.rimRy + 6;
          const len = (TUB.floor - ry) * clamp01(of * 1.6 - i * 0.12);
          const w = 20 + of * 26;
          const n = 6;
          const Lp: string[] = [];
          const Rp: string[] = [];
          for (let k = 0; k <= n; k++) {
            const u = k / n;
            const yy = ry + len * u;
            const wob = Math.sin(t * 7 + i * 2 + u * 7) * 7 * u;
            const ww = (w / 2) * (1.25 - 0.45 * u);
            Lp.push(`${(x - ww + wob).toFixed(1)} ${yy.toFixed(1)}`);
            Rp.unshift(`${(x + ww + wob).toFixed(1)} ${yy.toFixed(1)}`);
          }
          return (
            <g key={i}>
              <path d={`M${Lp.join(" L")} L${Rp.join(" L")}Z`} fill={P.water} {...ol(P.water, 1.6)} opacity={0.72} />
              <path d={`M${x - w * 0.15} ${ry + 4} L${x - w * 0.15} ${ry + len}`} stroke={P.waterHi} strokeWidth={4} strokeDasharray="12 26" strokeDashoffset={-t * 300} opacity={0.9} />
              {len > TUB.floor - ry - 8 && <ellipse cx={x} cy={TUB.floor + 4} rx={w * 1.3} ry={9} fill={P.waterLight} opacity={0.9} />}
              {len > TUB.floor - ry - 8 &&
                [0, 1, 2, 3].map((j) => {
                  const u = (t * 2.2 + j / 4 + i * 0.3) % 1;
                  return <circle key={j} cx={x + (j % 2 ? 1 : -1) * (10 + j * 8) * u * 2} cy={TUB.floor - Math.sin(Math.PI * u) * 30} r={4} fill={P.waterLight} opacity={1 - u} />;
                })}
            </g>
          );
        })}
    </g>
  );
};

const RubberDuck: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 2.4 + x) * 4}) scale(${s}) rotate(${Math.sin(t * 1.8 + x) * 6})`}>
    <path d="M-40 0 Q-46 -36 -10 -34 L30 -34 Q46 -34 44 -12 Q40 6 0 8 Q-34 8 -40 0Z" fill={P.duck} {...ol(P.duck)} />
    <circle cx={22} cy={-52} r={24} fill={P.duck} {...ol(P.duck)} />
    <path d="M42 -50 Q62 -48 60 -40 Q50 -36 40 -40Z" fill={W.orange} {...ol(W.orange, 2)} />
    <circle cx={30} cy={-58} r={4} fill={FEAT} />
    <path d="M-20 -20 Q0 -10 14 -22" stroke={deep(P.duck, 0.15)} strokeWidth={3} fill="none" />
  </g>
);

export const CastleBath: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly tap?: number; // 0..1 the golden tap running
  readonly overflow?: number; // 0..1 water spilling over the rim + the floor flooding
  readonly bubbles?: number; // 0..1 foam + floating bubbles
  readonly behind?: React.ReactNode;
  readonly inTub?: React.ReactNode; // the bather (between TubBack and TubFront)
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, tap = 1, overflow = 0, bubbles = 0.7, behind, inTub, children, front, overlay }) => {
  const of = clamp01(overflow);
  return (
    <SetFrame bg="#9ff0ea" overlay={overlay}>
      <Layer cam={cam} p={1}>
        {/* upper wall: pink with a wave border; lower wall: aqua tiles */}
        <rect x={-1400} y={-1600} width={4800} height={2000} fill="#ffc6ea" />
        {new Array(40).fill(true).map((_, i) => (
          <path key={i} d={DROP_PATH} transform={`translate(${-1300 + i * 120} ${-200 + (i % 2) * 90}) scale(0.3)`} fill="#ffb0e0" />
        ))}
        {new Array(40).fill(true).map((_, i) => (
          <path key={i} d={DROP_PATH} transform={`translate(${-1340 + i * 120} ${70 + (i % 2) * 90}) scale(0.3)`} fill="#ffb0e0" />
        ))}
        <rect x={-1400} y={330} width={4800} height={BATH_FLOOR - 330} fill="#8ff0ea" />
        {new Array(9).fill(true).map((_, r) => (
          <path key={r} d={`M-1400 ${330 + r * 54} L3400 ${330 + r * 54}`} stroke="#c3fbf6" strokeWidth={4} />
        ))}
        {new Array(60).fill(true).map((_, c) => (
          <path key={c} d={`M${-1400 + c * 80} 330 L${-1400 + c * 80} ${BATH_FLOOR}`} stroke="#c3fbf6" strokeWidth={4} />
        ))}
        <path d={`M-1400 330 ${new Array(48).fill(true).map((_, i) => `Q${-1350 + i * 100} 300 ${-1300 + i * 100} 330`).join(" ")}`} stroke={W.lilac} strokeWidth={14} fill="none" />
        {/* the big window with a kingdom view */}
        <g transform="translate(380 0)">
          <path d="M-230 560 L-230 260 Q-230 120 0 120 Q230 120 230 260 L230 560Z" fill="#7fd6ff" {...ol(W.lilacDeep, 4)} />
          <path d="M-150 560 C-150 420 150 420 150 560Z" fill={W.mint} />
          {["#ff5d6c", "#ffe03d", "#3fc3ff", "#c06cff"].map((c, i) => (
            <path key={c} d={`M${-180 + i * 18} 480 A${180 - i * 18} ${180 - i * 18} 0 0 1 ${180 - i * 18} 480`} stroke={c} strokeWidth={16} fill="none" opacity={0.8} />
          ))}
          <PuffCloud x={-90 + Math.sin(t * 0.3) * 20} y={250} s={0.4} />
          <PuffCloud x={110 + Math.sin(t * 0.25) * 20} y={200} s={0.32} c="#fff0fa" />
          <path d="M0 120 L0 560 M-230 340 L230 340" stroke={W.lilacDeep} strokeWidth={14} />
          <rect x={-260} y={556} width={520} height={26} rx={10} fill={W.lilac} {...ol(W.lilac, 2)} />
          {/* curtains */}
          {[-1, 1].map((k) => (
            <path key={k} d={`M${k * 250} 90 Q${k * 190} 300 ${k * (215 + Math.sin(t * 1.2) * 6)} 600 L${k * 300} 600 Q${k * 280} 300 ${k * 290} 90Z`} fill={W.pink} {...ol(W.pink)} />
          ))}
          <rect x={-310} y={76} width={620} height={20} rx={10} fill={W.gold} {...ol(W.gold, 2)} />
        </g>
        {/* towel rail + mirror + shelf */}
        <g transform="translate(-260 420)">
          <rect x={-120} y={-8} width={240} height={16} rx={8} fill={W.gold} {...ol(W.gold, 2)} />
          <path d="M-90 0 L-90 210 L10 210 L10 0Z" fill={W.sunny} {...ol(W.sunny)} />
          <path d="M-90 150 L10 150 M-90 170 L10 170" stroke={W.coral} strokeWidth={8} />
          <path d="M20 0 L20 170 L100 170 L100 0Z" fill={W.lilac} {...ol(W.lilac)} />
          <path d="M20 120 L100 120" stroke="#ffffff" strokeWidth={8} />
        </g>
        <g transform="translate(2160 300)">
          <rect x={-150} y={0} width={300} height={18} rx={6} fill="#e8a070" {...ol("#e8a070", 2)} />
          {[
            [-110, W.pink, 70],
            [-50, W.aqua, 90],
            [10, W.sunny, 60],
            [70, W.lilac, 80],
          ].map(([x, c, h], i) => (
            <g key={i}>
              <rect x={(x as number) - 18} y={-(h as number)} width={36} height={h as number} rx={10} fill={c as string} {...ol(c as string, 2)} />
              <rect x={(x as number) - 8} y={-(h as number) - 14} width={16} height={16} rx={4} fill="#ffffff" {...ol("#ffffff", 1.6)} />
            </g>
          ))}
          <RubberDuck x={130} y={0} s={0.5} t={t} />
        </g>
        {/* tiled floor */}
        <rect x={-1400} y={BATH_FLOOR} width={4800} height={1700} fill="#ffe3f4" />
        {new Array(8).fill(true).map((_, r) =>
          new Array(34).fill(true).map((__, c) =>
            (r + c) % 2 ? null : (
              <path
                key={`${r}-${c}`}
                d={`M${-1400 + c * 140 + (r * (c - 17)) * 9} ${BATH_FLOOR + r * r * 9 + r * 30} l140 0 l${r * 9 + 9} ${(2 * r + 1) * 9 + 30} l-${140 + 18} 0Z`}
                fill={W.lilacLight}
              />
            ),
          ),
        )}
        <path d={`M-1400 ${BATH_FLOOR} L3400 ${BATH_FLOOR}`} stroke={W.lilac} strokeWidth={6} />
        {/* the flood on the floor */}
        {of > 0.01 && (
          <g>
            <path
              d={`M${TUB.x - 300 - of * 1900} ${BATH_FLOOR + 30 - of * 20} Q${TUB.x} ${BATH_FLOOR - 4 - of * 20} ${TUB.x + 300 + of * 1200} ${BATH_FLOOR + 30 - of * 20} L${TUB.x + 400 + of * 1500} ${2400} L${TUB.x - 400 - of * 2200} 2400Z`}
              fill={P.waterLight}
              opacity={0.55 + of * 0.25}
              {...ol(P.water, 2)}
            />
            {new Array(10).fill(true).map((_, i) => {
              const u = (t * 0.4 + i / 10) % 1;
              const x = TUB.x - 900 * of + random(`fl${i}`) * 1800 * of;
              const y = 860 + random(`fy${i}`) * 260;
              return <ellipse key={i} cx={x} cy={y} rx={20 + u * 70} ry={6 + u * 18} fill="none" stroke="#ffffff" strokeWidth={2.5} opacity={(1 - u) * 0.8 * of} />;
            })}
            {of > 0.4 && <RubberDuck x={TUB.x - 760 - Math.sin(t * 0.4) * 40} y={1060} s={0.8} t={t} />}
            {of > 0.6 && <RubberDuck x={TUB.x + 640 + Math.sin(t * 0.5) * 30} y={1020} s={0.7} t={t + 1} />}
          </g>
        )}
        {/* the little stool for the small bucket */}
        <g transform={`translate(${BUCKET_SPOT.x} ${BUCKET_SPOT.y})`}>
          <rect x={-56} y={0} width={112} height={22} rx={10} fill={W.turq} {...ol(W.turq)} />
          <path d="M-40 22 L-48 96 M40 22 L48 96" stroke={deep(W.turq, 0.2)} strokeWidth={14} strokeLinecap="round" />
        </g>
        {behind}
        <TubBack t={t} overflow={of} bubbles={bubbles} tap={tap} />
        {inTub}
        <TubFront t={t} overflow={of} bubbles={bubbles} />
        {children}
        <BubbleField x0={TUB.left - 300} x1={TUB.right + 100} y0={-100} y1={TUB.rim} n={18} t={t} amt={bubbles} seed="cbath" />
        {front}
      </Layer>
    </SetFrame>
  );
};

// ---------------------------------------------------------------- 4. THE TOOTHBRUSH RACE ARENA
// Two giant sinks with taps as tall as lamp posts. Kids brush in front of their sink: feet at SINKS[i].stand, scale ~1.
// Each tap's handle is low on its pole (reachable). COUNTDOWN = the bulb ring between the sinks (pass `count`), FINISH = confetti spot.
export interface SinkSpot {
  readonly x: number; // basin centre
  readonly rim: number; // basin rim y
  readonly water: number; // where the stream lands
  readonly pole: number; // x of the tall tap pole
  readonly spout: [number, number];
  readonly handle: [number, number];
  readonly stand: [number, number]; // a brusher's feet
  readonly dir: number; // -1 left sink (pole on its left), +1 right sink
}
const mkSink = (x: number, dir: number): SinkSpot => ({ x, rim: 650, water: 680, pole: x + dir * 200, spout: [x, 300], handle: [x + dir * 200, 560], stand: [x - dir * 30, 990], dir });
export const SINKS: readonly [SinkSpot, SinkSpot] = [mkSink(560, -1), mkSink(1360, 1)];
export const COUNTDOWN: [number, number] = [960, 470];
export const FINISH: [number, number] = [960, 220];
export const RACE_FLOOR = 800;

// A giant toothbrush. Origin = middle of the handle (the grip); head (bristles, on the +x side; flip = -x) up at y -300·s, total ~620·s. rot in degrees.
const GiantToothbrushArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly rot?: number; readonly c?: string; readonly foam?: number; readonly flip?: boolean }> = ({ x, y, t, s = 1, rot = 0, c = W.pink, foam = 0, flip = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
    <path d="M-26 300 Q-30 0 -18 -250 L18 -250 Q30 0 26 300 Q0 320 -26 300Z" fill={c} {...ol(c)} />
    <path d="M-14 280 Q-16 0 -8 -230" stroke="#ffffff" strokeWidth={7} opacity={0.45} fill="none" strokeLinecap="round" />
    <rect x={-30} y={-40} width={60} height={110} rx={26} fill={W.aqua} {...ol(W.aqua)} />
    {[-20, 0, 20, 40].map((yy) => (
      <path key={yy} d={`M-24 ${yy} L24 ${yy}`} stroke={deep(W.aqua, 0.15)} strokeWidth={4} />
    ))}
    <rect x={-22} y={-330} width={44} height={96} rx={18} fill={c} {...ol(c)} />
    {/* bristles to the +x side */}
    {new Array(6).fill(true).map((_, i) => (
      <rect key={i} x={20} y={-326 + i * 15} width={58} height={11} rx={5} fill={i % 2 ? "#ffffff" : W.aquaLight} {...ol(W.aquaLight, 1.6)} />
    ))}
    {foam > 0.01 &&
      new Array(7).fill(true).map((_, i) => {
        const r = (14 + (i % 3) * 7) * foam;
        return <circle key={i} cx={56 + (i % 2) * 22 + Math.sin(t * 3 + i) * 3} cy={-334 + i * 14} r={r} fill="#ffffff" {...ol("#ffffff", 1.6)} />;
      })}
  </g>
);
export const GiantToothbrush = important(GiantToothbrushArt);

const GiantSinkArt: React.FC<{ readonly sk: SinkSpot; readonly flow: number; readonly t: number; readonly c: string }> = ({ sk, flow, t, c }) => {
  const { x, rim, pole, dir } = sk;
  const metal = "#d6e9ff";
  const md = "#9cbde4";
  const tube = `M${pole} ${rim + 10} L${pole} 360 C${pole} 220 ${x} 200 ${x} ${sk.spout[1] - 20}`;
  return (
    <g>
      {/* pedestal */}
      <path d={`M${x - 70} ${rim + 60} L${x - 100} ${RACE_FLOOR + 110} L${x + 100} ${RACE_FLOOR + 110} L${x + 70} ${rim + 60}Z`} fill={W.porcelain} {...ol(W.porcelain)} />
      <ellipse cx={x} cy={RACE_FLOOR + 110} rx={120} ry={20} fill={c} {...ol(c)} />
      <path d={`M${x - 40} ${rim + 80} L${x - 56} ${RACE_FLOOR + 90}`} stroke="#ffffff" strokeWidth={8} opacity={0.8} />
      {/* the lamp-post tap */}
      <path d={tube} stroke={md} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={tube} stroke={metal} strokeWidth={32} fill="none" strokeLinecap="round" />
      <path d={`M${pole - 8} ${rim} L${pole - 8} 380`} stroke="#ffffff" strokeWidth={7} opacity={0.8} />
      {[440, 600].map((yy) => (
        <rect key={yy} x={pole - 26} y={yy} width={52} height={18} rx={7} fill={W.gold} {...ol(W.gold, 2)} />
      ))}
      <rect x={x - 30} y={sk.spout[1] - 30} width={60} height={34} rx={10} fill={metal} {...ol(md, 2.4)} />
      {/* glowing lamp on top of the arch */}
      <g transform={`translate(${mix(pole, x, 0.5)} 200)`}>
        <circle r={56} fill={W.sunnyLight} opacity={0.3 + Math.sin(t * 2.5 + x) * 0.1} />
        <path d={DROP_PATH} transform="scale(0.6)" fill={W.sunnyLight} {...ol(W.sunny, 4)} />
        <rect x={-14} y={22} width={28} height={14} rx={4} fill={W.gold} />
      </g>
      {/* the handle (reachable) */}
      <g transform={`translate(${sk.handle[0] - dir * 46} ${sk.handle[1]})`}>
        <rect x={-20} y={-10} width={40} height={20} rx={6} fill={md} />
        <g transform={`rotate(${flow * 90})`}>
          <rect x={-46} y={-11} width={92} height={22} rx={11} fill={W.coral} {...ol(W.coral, 2)} />
          <rect x={-11} y={-46} width={22} height={92} rx={11} fill={W.coral} {...ol(W.coral, 2)} />
          <circle r={14} fill={W.sunny} {...ol(W.sunny, 2)} />
        </g>
      </g>
      {/* basin */}
      <path d={`M${x - 200} ${rim} L${x + 200} ${rim} Q${x + 196} ${rim + 90} ${x} ${rim + 96} Q${x - 196} ${rim + 90} ${x - 200} ${rim}Z`} fill={W.porcelain} {...ol(W.porcelain)} />
      <ellipse cx={x} cy={rim} rx={200} ry={26} fill="#eaf6ff" {...ol(W.porcelain, 2.4)} />
      <ellipse cx={x} cy={rim + 4} rx={170} ry={17} fill="#d4ecff" />
      {flow > 0.01 && (
        <g>
          <ellipse cx={x} cy={rim + 6} rx={120 * Math.min(1, flow * 1.5)} ry={11 * Math.min(1, flow * 1.5)} fill={W.aqua} opacity={0.85} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M${x} ${rim + 6} m-${30 + i * 26} 0 a${30 + i * 26} ${5 + i * 3} 0 0 1 ${60 + i * 52} 0`} stroke="#ffffff" strokeWidth={3} fill="none" transform={`rotate(${(t * 120 + i * 60) % 360} ${x} ${rim + 6}) `} opacity={0.6} />
          ))}
        </g>
      )}
      <path d={DROP_PATH} transform={`translate(${x} ${rim + 50}) scale(0.4)`} fill={c} {...ol(c, 5)} />
      <path d={`M${x - 170} ${rim + 20} Q${x - 120} ${rim + 74} ${x - 40} ${rim + 84}`} stroke="#ffffff" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" />
      <Pour x={x} y={sk.spout[1] + 4} y1={rim + 4} flow={flow} t={t} w={34} />
    </g>
  );
};
const GiantSink = important(GiantSinkArt);

export const RaceArena: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly taps?: readonly [number, number]; // flow 0..1 for the left / right sink
  readonly count?: string; // text in the countdown ring ("3", "2", "1", "GO!") — empty ring when undefined
  readonly countPop?: number; // 0..1 scale-pop of the count text (default 1)
  readonly brushes?: boolean; // the giant standing toothbrushes (default true)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, taps = [0, 0], count, countPop = 1, brushes = true, behind, children, front, overlay }) => {
  const wall = "#2fb7d6";
  return (
    <SetFrame bg={wall} overlay={overlay}>
      <defs>
        <linearGradient id="plRBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Layer cam={cam} p={1}>
        <rect x={-1600} y={-1600} width={5200} height={1600 + RACE_FLOOR} fill={wall} />
        {/* big arches with lilac pillars */}
        {new Array(12).fill(true).map((_, i) => {
          const x = -1300 + i * 400;
          return (
            <g key={i}>
              <path d={`M${x} ${RACE_FLOOR} L${x} 330 Q${x} 150 ${x + 200} 150 Q${x + 400} 150 ${x + 400} 330 L${x + 400} ${RACE_FLOOR}`} fill="#5fd3ea" {...ol("#5fd3ea", 2)} />
              <rect x={x - 30} y={120} width={60} height={RACE_FLOOR - 120} fill={W.lilac} {...ol(W.lilac)} />
              <circle cx={x} cy={110} r={34} fill={i % 2 ? W.pink : W.sunny} {...ol(i % 2 ? W.pink : W.sunny, 2)} />
            </g>
          );
        })}
        {/* sweeping spotlight beams */}
        {[
          [200, 1],
          [1720, -1],
        ].map(([bx, k]) => {
          const a = Math.sin(t * 0.8 + bx) * 14 * k;
          return <path key={bx} d={`M${bx} -60 L${bx - 140} ${RACE_FLOOR + 200} L${bx + 140} ${RACE_FLOOR + 200}Z`} fill="url(#plRBeam)" transform={`rotate(${a + 12 * k} ${bx} -60)`} />;
        })}
        {/* the banner with blinking bulbs */}
        <g transform="translate(960 140)">
          <path d="M-560 -40 L-620 0 L-560 40 L-500 40 L-500 -40Z M560 -40 L620 0 L560 40 L500 40 L500 -40Z" fill={W.pinkDeep} {...ol(W.pinkDeep)} />
          <rect x={-520} y={-62} width={1040} height={124} rx={20} fill={W.pink} {...ol(W.pink)} />
          {new Array(26).fill(true).map((_, i) => (
            <circle key={i} cx={-500 + i * 40} cy={-62} r={7} fill={(Math.floor(t * 6) + i) % 3 ? W.sunnyLight : "#ffffff"} {...ol(W.sunny, 1.4)} />
          ))}
          {new Array(26).fill(true).map((_, i) => (
            <circle key={i} cx={-500 + i * 40} cy={62} r={7} fill={(Math.floor(t * 6) + i) % 3 ? "#ffffff" : W.sunnyLight} {...ol(W.sunny, 1.4)} />
          ))}
          <text x={0} y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={88} fill={W.sunny} stroke={W.pinkDeep} strokeWidth={10} paintOrder="stroke" letterSpacing={3}>
            TOOTHBRUSH RACE
          </text>
        </g>
        {/* floor: shiny checker */}
        <rect x={-1600} y={RACE_FLOOR} width={5200} height={1700} fill="#e8fffb" />
        {new Array(7).fill(true).map((_, r) =>
          new Array(30).fill(true).map((__, c) =>
            (r + c) % 2 ? null : <path key={`${r}-${c}`} d={`M${-1400 + c * 160 + r * (c - 15) * 10} ${RACE_FLOOR + r * r * 10 + r * 34} l160 0 l${r * 10 + 10} ${(2 * r + 1) * 10 + 34} l-${160 + 20} 0Z`} fill="#a8f2ea" />,
          ),
        )}
        <path d={`M-1600 ${RACE_FLOOR} L3600 ${RACE_FLOOR}`} stroke={W.turq} strokeWidth={6} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M${200 + i * 700 + ((t * 40) % 300)} ${RACE_FLOOR + 40} l60 0 l-120 200 l-60 0Z`} fill="#ffffff" opacity={0.35} />
        ))}
        {/* countdown ring */}
        <g transform={`translate(${COUNTDOWN[0]} ${COUNTDOWN[1]})`}>
          <rect x={-12} y={90} width={24} height={RACE_FLOOR - COUNTDOWN[1] - 50} fill={W.lilacDeep} {...ol(W.lilacDeep, 2)} />
          <circle r={110} fill="#5a3fc0" {...ol("#5a3fc0")} />
          <circle r={92} fill="#3b2a8f" />
          {new Array(16).fill(true).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={Math.cos(a) * 101} cy={Math.sin(a) * 101} r={6} fill={(Math.floor(t * 8) + i) % 4 ? W.sunnyLight : W.pink} />;
          })}
          {count !== undefined && (
            <text y={count.length > 1 ? 24 : 40} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={count.length > 1 ? 74 : 120} fill={W.sunny} stroke={W.pinkDeep} strokeWidth={8} paintOrder="stroke" transform={`scale(${countPop})`}>
              {count}
            </text>
          )}
        </g>
        {brushes && (
          <>
            <GiantToothbrushArt x={110} y={480} t={t} s={1.05} rot={-6 + Math.sin(t * 0.9) * 1.5} c={W.pink} />
            <GiantToothbrushArt x={1810} y={480} t={t} s={1.05} rot={6 + Math.sin(t * 0.9 + 1) * 1.5} c={W.purple} flip />
            <ellipse cx={110} cy={RACE_FLOOR + 160} rx={80} ry={16} fill={W.turq} opacity={0.5} />
            <ellipse cx={1810} cy={RACE_FLOOR + 160} rx={80} ry={16} fill={W.turq} opacity={0.5} />
          </>
        )}
        {behind}
        <GiantSink sk={SINKS[0]} flow={clamp01(taps[0])} t={t} c={W.aqua} />
        <GiantSink sk={SINKS[1]} flow={clamp01(taps[1])} t={t} c={W.pink} />
        {children}
        {front}
      </Layer>
    </SetFrame>
  );
};

// ---------------------------------------------------------------- 5. THE GARDEN OF THIRSTY PLANTS
// Rainbow flower beds (red, yellow, pink, purple) in two rows behind a sandy path; a giant hose reel on the right, a small
// watering can on the left. Actors on the path: feet y 960–1010 at GARDEN_S. Scenes add the FLOWER character + speaking
// flowers in front (GARDEN.flower, GARDEN.speakers).
export const GARDEN_S = { kid: 0.75, wally: 0.7, flower: 0.9 };
export const GARDEN = {
  feet: 990,
  kids: [
    [380, 990],
    [600, 995],
  ] as [number, number][],
  flower: [1000, 1000] as [number, number], // the sneezing FLOWER character
  speakers: [
    [800, 1010],
    [1200, 1010],
    [1400, 1000],
  ] as [number, number][],
  wally: [240, 940] as [number, number],
};
export const WATERING_CAN = { x: 520, y: 1000 }; // the small can (origin at its base centre)
export const HOSE_REEL = { x: 1640, y: 965, end: [1400, 1018] as [number, number] }; // reel cart base; `end` = the nozzle on the ground
export const BED_COLOURS = [W.red, W.yellow, W.flowerPink, W.purple];

const SmallCan: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(t * 1.3) * 1.5})`}>
    <path d="M38 -40 L96 -84 L104 -76 L50 -24Z" fill={W.turq} {...ol(W.turq, 2)} />
    <rect x={90} y={-96} width={26} height={16} rx={5} transform="rotate(-38 103 -88)" fill={W.turqDeep} />
    <path d="M-44 0 L-40 -70 Q0 -80 40 -70 L44 0Z" fill={W.aqua} {...ol(W.aqua)} />
    <path d="M-30 -70 Q0 -130 30 -70" stroke={W.turq} strokeWidth={10} fill="none" />
    <path d={DROP_PATH} transform="translate(0 -36) scale(0.32)" fill="#ffffff" {...ol("#ffffff", 4)} />
  </g>
);

const HoseReelArt: React.FC<{ readonly t: number }> = ({ t }) => {
  const { x, y, end } = HOSE_REEL;
  const hose = "#3fd36a";
  const reelY = y - 210;
  return (
    <g>
      {/* trailing hose to the nozzle */}
      <path d={`M${x - 40} ${reelY + 120} C${x - 140} ${y + 40} ${end[0] + 120} ${end[1] - 40 + Math.sin(t * 2) * 6} ${end[0] + 30} ${end[1]}`} stroke={deep(hose, 0.2)} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d={`M${x - 40} ${reelY + 120} C${x - 140} ${y + 40} ${end[0] + 120} ${end[1] - 40 + Math.sin(t * 2) * 6} ${end[0] + 30} ${end[1]}`} stroke={hose} strokeWidth={22} fill="none" strokeLinecap="round" />
      <g transform={`translate(${end[0]} ${end[1]})`}>
        <rect x={-30} y={-14} width={64} height={28} rx={10} fill={W.gold} {...ol(W.gold, 2)} />
        <rect x={-54} y={-18} width={28} height={36} rx={8} fill={W.orange} {...ol(W.orange, 2)} />
      </g>
      {/* cart */}
      <path d={`M${x - 150} ${y - 30} L${x + 150} ${y - 30} L${x + 110} ${reelY} M${x - 150} ${y - 30} L${x - 110} ${reelY}`} stroke={W.coral} strokeWidth={18} strokeLinecap="round" fill="none" />
      <path d={`M${x + 150} ${y - 30} L${x + 185} ${y - 250}`} stroke={W.coral} strokeWidth={14} strokeLinecap="round" />
      <rect x={x + 160} y={y - 272} width={56} height={22} rx={10} fill={W.sunny} {...ol(W.sunny, 2)} />
      {[-120, 120].map((dx) => (
        <g key={dx} transform={`translate(${x + dx} ${y - 30})`}>
          <circle r={36} fill="#5a4a8a" {...ol("#5a4a8a")} />
          <circle r={16} fill={W.sunny} {...ol(W.sunny, 2)} />
        </g>
      ))}
      {/* the reel: a drum wound with hose */}
      <g transform={`translate(${x} ${reelY}) rotate(${Math.sin(t * 0.8) * 3})`}>
        <circle r={150} fill={W.lilac} {...ol(W.lilac)} />
        {[130, 112, 94, 76].map((r, i) => (
          <circle key={r} r={r} fill="none" stroke={i % 2 ? hose : deep(hose, 0.12)} strokeWidth={20} />
        ))}
        {[-110, -60, 0, 60, 110].map((dy) => (
          <path key={dy} d={`M${-Math.sqrt(130 * 130 - dy * dy)} ${dy} L${Math.sqrt(130 * 130 - dy * dy)} ${dy}`} stroke="#ffffff" strokeWidth={2} opacity={0.25} />
        ))}
        <circle r={44} fill={W.lilacDeep} {...ol(W.lilacDeep)} />
        <circle r={16} fill={W.sunny} {...ol(W.sunny, 2)} />
        <path d="M-106 -80 A130 130 0 0 1 -40 -126" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.6} strokeLinecap="round" />
      </g>
    </g>
  );
};
export const HoseReel = important(HoseReelArt);

const Butterfly: React.FC<{ readonly t: number; readonly i: number }> = ({ t, i }) => {
  const c = [W.pink, W.sunny, W.aqua, W.lilac, W.orange, W.blue][i % 6];
  const x = -200 + i * 420 + Math.sin(t * 0.5 + i) * 160;
  const y = 520 + (i % 3) * 90 + Math.sin(t * 1.3 + i * 2) * 50;
  const f = Math.abs(Math.sin(t * 11 + i));
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.cos(t * 0.5 + i) * 15})`}>
      <g transform={`scale(${0.3 + 0.7 * f} 1)`}>
        <path d="M0 0 C-30 -40 -60 -20 -46 6 C-60 26 -26 36 0 6Z M0 0 C30 -40 60 -20 46 6 C60 26 26 36 0 6Z" fill={c} {...ol(c, 2)} />
        <circle cx={-28} cy={-6} r={6} fill="#ffffff" opacity={0.8} />
        <circle cx={28} cy={-6} r={6} fill="#ffffff" opacity={0.8} />
      </g>
      <rect x={-4} y={-14} width={8} height={30} rx={4} fill="#5a3a7a" />
      <path d="M-2 -14 Q-10 -26 -14 -28 M2 -14 Q10 -26 14 -28" stroke="#5a3a7a" strokeWidth={2} fill="none" />
    </g>
  );
};

const FlowerBed: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly c: string; readonly s: number; readonly t: number; readonly droop: number; readonly n: number; readonly face: boolean; readonly seed: number }> = ({ x, y, w, c, s, t, droop, n, face, seed }) => {
  const soil = "#d08a5e";
  return (
    <g>
      <path d={`M${x - w / 2} ${y} Q${x} ${y - 46 * s} ${x + w / 2} ${y} L${x + w / 2 - 10} ${y + 30 * s} L${x - w / 2 + 10} ${y + 30 * s}Z`} fill={soil} {...ol(soil)} />
      <path d={`M${x - w / 2 + 20} ${y - 6} Q${x} ${y - 46 * s} ${x + w / 2 - 20} ${y - 6}`} stroke="#e6a578" strokeWidth={6} fill="none" />
      {new Array(n).fill(true).map((_, i) => {
        const k = random(`fb${seed}-${i}`);
        // flowers lift one by one as droop goes 1 → 0
        const d = clamp01((droop - (1 - k) * 0.45) / 0.55);
        return <FlowerArt key={i} x={x - w / 2 + (i + 0.5) * (w / n)} y={y - 14 * s} s={s * (0.9 + k * 0.2)} t={t} c={c} droop={d} face={face} ph={i + seed} />;
      })}
    </g>
  );
};

export const Garden: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly droop?: number; // 0..1 the background flowers wilting (1) or standing up (0); they lift one by one
  readonly showCan?: boolean; // the small watering can at WATERING_CAN (default true)
  readonly showReel?: boolean; // the giant hose reel (default true)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, droop = 1, showCan = true, showReel = true, behind, children, front, overlay }) => (
  <SetFrame bg={W.skyMid} overlay={overlay}>
    <MagicSky t={t} cam={cam} id="plG" rainbow />
    <Layer cam={cam} p={1}>
      <rect x={-2000} y={740} width={6000} height={1700} fill={W.grass} />
      {/* a hedge with arches at the back */}
      {new Array(14).fill(true).map((_, i) => {
        const x = -1600 + i * 400;
        return (
          <g key={i}>
            <path d={`M${x} 760 L${x} 600 Q${x} 540 ${x + 60} 540 L${x + 340} 540 Q${x + 400} 540 ${x + 400} 600 L${x + 400} 760Z`} fill={W.grassDeep} {...ol(W.grassDeep)} />
            {[0, 1, 2, 3, 4].map((k) => (
              <circle key={k} cx={x + 50 + k * 75} cy={570 + (k % 2) * 30} r={12} fill={[W.pink, W.sunny, "#ffffff", W.lilac, W.coral][(k + i) % 5]} {...ol([W.pink, W.sunny, "#ffffff", W.lilac, W.coral][(k + i) % 5], 1.4)} />
            ))}
          </g>
        );
      })}
      <path d="M-2000 760 C-1000 748 0 770 1000 756 C2000 746 3000 768 4000 758 L4000 2400 L-2000 2400Z" fill={W.grass} />
      {/* the two rows of rainbow beds */}
      {new Array(9).fill(true).map((_, i) => (
        <FlowerBed key={`b${i}`} x={-1100 + i * 440} y={800} w={400} c={BED_COLOURS[(i + 1) % 4]} s={0.7} t={t} droop={droop} n={6} face={false} seed={i} />
      ))}
      {new Array(9).fill(true).map((_, i) => (
        <FlowerBed key={`f${i}`} x={-880 + i * 440} y={890} w={420} c={BED_COLOURS[i % 4]} s={0.95} t={t + 0.5} droop={droop} n={5} face seed={i + 20} />
      ))}
      {/* sandy path */}
      <path d="M-2000 930 C-1000 912 0 936 1000 920 C2000 908 3000 932 4000 922 L4000 1130 C3000 1140 2000 1118 1000 1134 C0 1146 -1000 1122 -2000 1134Z" fill="#fff0d0" {...ol("#f0d8a8", 2)} />
      {new Array(30).fill(true).map((_, i) => (
        <ellipse key={i} cx={-1900 + i * 200 + (i % 3) * 40} cy={960 + (i % 4) * 40} rx={18} ry={7} fill="#f4dcae" />
      ))}
      {new Array(36).fill(true).map((_, i) => {
        const x = -1900 + i * 170;
        const y = 1170 + (i % 3) * 50;
        return (
          <g key={i} transform={`translate(${x} ${y})`}>
            <path d={`M-10 0 Q-14 -20 -18 -30 M0 0 Q${Math.sin(t * 1.5 + i) * 4} -26 2 -38 M10 0 Q14 -18 18 -28`} stroke={W.grassDeep} strokeWidth={4} strokeLinecap="round" fill="none" />
          </g>
        );
      })}
      {behind}
      {showReel && <HoseReel t={t} />}
      {showCan && <SmallCan x={WATERING_CAN.x} y={WATERING_CAN.y} t={t} />}
      {children}
      {new Array(6).fill(true).map((_, i) => (
        <Butterfly key={i} t={t} i={i} />
      ))}
      {front}
    </Layer>
  </SetFrame>
);

// ---------------------------------------------------------------- 6. THE GREAT WATER CHALLENGE STADIUM
// Tiers of cheering water drops (cheer 0..1 makes them jump and wave flags), a giant scoreboard (score 0..5 → "n / 5" + lit
// point lights), a round stage where the kids stand (feet y 860–930 at STADIUM_S), and a card frame (CARD) showing cardNode.
export const STADIUM_S = { kid: 0.72, wally: 0.68 };
export const SCOREBOARD = { x: 960, y: 215, w: 1000, h: 330, lights: [720, 840, 960, 1080, 1200].map((x) => [x, 338] as [number, number]) };
export const STAGE = { x: 960, top: 880, rx: 640, ry: 80, x0: 420, x1: 1500, feet: 900 }; // actors stand on the top ellipse (y 840–940)
export const STAGE_SPOT = { max: 760, emma: 1000, wally: 1220, centre: 960 };
export const CARD = { x: 1640, y: 560, w: 420, h: 320 }; // the card's centre; cardNode is drawn in card-local coords (0,0 = centre)

const TIERS = new Array(6).fill(true).map((_, r) => ({ y: 330 + r * 78, s: 0.4 + r * 0.07, gap: 48 + r * 8, band: r % 2 ? "#c9a8ff" : "#7fe6e0" }));
const tierY = (y: number, x: number) => y - 60 * ((x - 960) / 1500) ** 2;
const CROWD_C = ["#3fb8ff", W.aqua, "#7fd0ff", W.turq];

const ScoreboardArt: React.FC<{ readonly t: number; readonly score: number; readonly flash: number }> = ({ t, score, flash }) => {
  const { x, y, w, h } = SCOREBOARD;
  const n = Math.max(0, Math.min(5, Math.floor(score + 1e-6)));
  const fl = flash > 0.01 ? 0.5 + 0.5 * Math.sin(t * 18) : 0;
  const frame = colorMix("#7a4ff0", "#ffffff", fl * flash * 0.5);
  return (
    <g>
      {/* pillars down behind the tiers */}
      {[-300, 300].map((dx) => (
        <rect key={dx} x={x + dx - 26} y={y + h / 2 - 10} width={52} height={STAGE.top - y - h / 2} fill={W.lilacDeep} {...ol(W.lilacDeep)} />
      ))}
      <rect x={x - w / 2 - 20} y={y - h / 2 - 20} width={w + 40} height={h + 40} rx={36} fill={frame} {...ol(frame)} />
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill="#3b2a8f" {...ol("#3b2a8f")} />
      {new Array(30).fill(true).map((_, i) => {
        const per = 2 * (w + h);
        let d = (i / 30) * per;
        let bx: number;
        let by: number;
        if (d < w) [bx, by] = [x - w / 2 + d, y - h / 2 - 10];
        else if ((d -= w) < h) [bx, by] = [x + w / 2 + 10, y - h / 2 + d];
        else if ((d -= h) < w) [bx, by] = [x + w / 2 - d, y + h / 2 + 10];
        else [bx, by] = [x - w / 2 - 10, y + h / 2 - (d - w)];
        const on = (Math.floor(t * 8) + i) % 3 !== 0 || flash > 0.5;
        return <circle key={i} cx={bx} cy={by} r={7} fill={on ? W.sunnyLight : W.pink} />;
      })}
      <text x={x} y={y - h / 2 + 76} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={60} fill={W.sunny} stroke={W.pinkDeep} strokeWidth={8} paintOrder="stroke" letterSpacing={1}>
        THE GREAT WATER CHALLENGE
      </text>
      <text x={x} y={y + 68} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={128 * (1 + fl * flash * 0.08)} fill={colorMix(W.aquaLight, "#ffffff", fl * flash)} stroke={W.turqDeep} strokeWidth={10} paintOrder="stroke">
        {`${n} / 5`}
      </text>
      {SCOREBOARD.lights.map(([lx, ly], i) => {
        const on = clamp01(score - i);
        return (
          <g key={i} transform={`translate(${lx} ${ly - 14})`}>
            {on > 0.01 && <circle r={34 + Math.sin(t * 5 + i) * 3} fill={W.sunny} opacity={on} />}
            <path d={DROP_PATH} transform="scale(0.5)" fill={colorMix("#6a55b8", W.aqua, on)} {...ol(colorMix("#6a55b8", W.aqua, on), 5)} />
            {on > 0.5 && <path d={SPARK} transform={`translate(10 -18) scale(${0.8 + Math.sin(t * 6 + i) * 0.3})`} fill="#ffffff" />}
          </g>
        );
      })}
    </g>
  );
};
const Scoreboard = important(ScoreboardArt);

const CardSlotArt: React.FC<{ readonly t: number; readonly cardNode?: React.ReactNode; readonly cardIn: number }> = ({ t, cardNode, cardIn }) => {
  const { x, y, w, h } = CARD;
  const k = cardIn;
  return (
    <g>
      <rect x={x - 14} y={y + h / 2} width={28} height={STAGE.top - y - h / 2 + 20} fill={W.lilacDeep} {...ol(W.lilacDeep)} />
      <g transform={`translate(${x} ${y + Math.sin(t * 1.4) * 4})`}>
        <rect x={-w / 2 - 22} y={-h / 2 - 22} width={w + 44} height={h + 44} rx={30} fill={W.gold} {...ol(W.gold)} />
        {new Array(12).fill(true).map((_, i) => (
          <circle key={i} cx={-w / 2 - 6 + ((i % 6) * (w + 12)) / 5} cy={i < 6 ? -h / 2 - 11 : h / 2 + 11} r={6} fill={(Math.floor(t * 6) + i) % 2 ? "#ffffff" : W.pink} />
        ))}
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#3b2a8f" />
        <clipPath id="plCardClip">
          <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} />
        </clipPath>
        {cardNode && k > 0.01 && (
          <g clipPath="url(#plCardClip)">
            <g transform={`scale(${k})`}>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#fffaf0" />
              {cardNode}
            </g>
          </g>
        )}
        {!cardNode && <text y={30} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={110} fill={W.lilac} opacity={0.6 + Math.sin(t * 3) * 0.2}>?</text>}
      </g>
    </g>
  );
};
const CardSlot = important(CardSlotArt);

export const Stadium: React.FC<{
  readonly t: number;
  readonly cam: Cam;
  readonly score?: number; // 0..5 (fractional lights the next point light gradually; the text shows the whole number)
  readonly cheer?: number; // 0..1 crowd jumping + waving flags (default 0.3: gentle bobbing)
  readonly flash?: number; // 0..1 the scoreboard flashing (5/5!)
  readonly cardNode?: React.ReactNode; // the challenge picture, in card-local coords (centre 0,0; CARD.w × CARD.h)
  readonly cardIn?: number; // 0..1 scale-in of the card (default 1)
  readonly behind?: React.ReactNode;
  readonly children?: React.ReactNode;
  readonly front?: React.ReactNode;
  readonly overlay?: React.ReactNode;
}> = ({ t, cam, score = 0, cheer = 0.3, flash = 0, cardNode, cardIn = 1, behind, children, front, overlay }) => {
  const ch = clamp01(cheer);
  return (
    <SetFrame bg={W.skyMid} overlay={overlay}>
      <MagicSky t={t} cam={cam} id="plS" hills={false} />
      <defs>
        {CROWD_C.map((c, i) => (
          <g key={c} id={`plCd${i}`}>
            <path d={DROP_PATH} transform="translate(0 -42)" fill={c} {...ol(c, 3)} />
            <ellipse cx={-12} cy={-62} rx={6} ry={10} fill="#ffffff" opacity={0.55} />
            <circle cx={-10} cy={-36} r={5} fill={FEAT} />
            <circle cx={10} cy={-36} r={5} fill={FEAT} />
            <path d="M-10 -22 Q0 -12 10 -22" stroke={FEAT} strokeWidth={3.5} fill="none" strokeLinecap="round" />
          </g>
        ))}
        <linearGradient id="plSBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
      </defs>
      <Layer cam={cam} p={1}>
        {/* stadium rim */}
        <path d={`M-1700 ${tierY(270, -1700)} Q960 200 3600 ${tierY(270, 3600)} L3600 2400 L-1700 2400Z`} fill={W.lilacDeep} {...ol(W.lilacDeep)} />
        {new Array(24).fill(true).map((_, i) => {
          const x = -1600 + i * 220;
          const c = [W.pink, W.sunny, W.aqua][i % 3];
          return (
            <g key={i} transform={`translate(${x} ${tierY(262, x)})`}>
              <path d="M0 0 L0 -80" stroke="#ffffff" strokeWidth={4} />
              <path d={`M0 -80 Q20 ${-76 + Math.sin(t * 5 + i) * 5} 40 ${-72 + Math.sin(t * 5 + i + 1) * 6} L0 -56Z`} fill={c} {...ol(c, 1.6)} />
            </g>
          );
        })}
        {TIERS.map((tr, r) => {
          const pts: string[] = [];
          for (let x = -1700; x <= 3600; x += 100) pts.push(`${x} ${tierY(tr.y, x)}`);
          const back = [...pts].reverse().map((p) => {
            const [px, py] = p.split(" ").map(Number);
            return `${px} ${py + 70}`;
          });
          const crowd: React.ReactNode[] = [];
          let i = 0;
          for (let x = -1660 + (r % 2) * (tr.gap / 2); x <= 3560; x += tr.gap, i++) {
            const wave = Math.max(0, Math.sin(t * 9 - x * 0.012 + r));
            const dy = -ch * (6 + 22 * wave) * tr.s * 2 + Math.sin(t * 2.2 + i * 1.3 + r) * 2;
            const y = tierY(tr.y, x) + 4 + dy;
            crowd.push(<use key={i} href={`#plCd${(i + r) % 4}`} transform={`translate(${x} ${y}) scale(${tr.s})`} />);
            if (ch > 0.05 && i % 3 === 0) {
              const fc = [W.pink, W.sunny, W.coral, W.lilacLight][(i + r) % 4];
              crowd.push(
                <g key={`f${i}`} transform={`translate(${x + 26 * tr.s} ${y - 40 * tr.s}) scale(${tr.s}) rotate(${Math.sin(t * 8 + i) * 25 * ch})`} opacity={clamp01(ch * 3)}>
                  <path d="M0 0 L0 -70" stroke="#ffffff" strokeWidth={4} />
                  <path d="M0 -70 L40 -58 L0 -44Z" fill={fc} {...ol(fc, 2)} />
                </g>,
              );
            }
          }
          return (
            <g key={r}>
              <path d={`M${pts.join(" L")} L${back.join(" L")}Z`} fill={tr.band} {...ol(tr.band, 2)} />
              {crowd}
            </g>
          );
        })}
        {/* spotlights */}
        {[
          [-40, 1],
          [1960, -1],
        ].map(([bx, k]) => (
          <path key={bx} d={`M${bx} -80 L${bx - 120} 1000 L${bx + 120} 1000Z`} fill="url(#plSBeam)" transform={`rotate(${(22 + Math.sin(t * 0.7 + bx) * 10) * k * -1} ${bx} -80)`} />
        ))}
        <Scoreboard t={t} score={score} flash={flash} />
        {/* arena floor */}
        <rect x={-1700} y={790} width={5300} height={1700} fill="#7fe6c8" />
        {new Array(12).fill(true).map((_, i) => (
          <path key={i} d={`M${-1600 + i * 480} 790 L${-2600 + i * 640} 2400`} stroke="#9ff2d8" strokeWidth={30} />
        ))}
        <CardSlot t={t} cardNode={cardNode} cardIn={cardIn} />
        {/* the round stage */}
        <path d={`M${STAGE.x - STAGE.rx} ${STAGE.top} L${STAGE.x - STAGE.rx} ${STAGE.top + 90} A${STAGE.rx} ${STAGE.ry} 0 0 0 ${STAGE.x + STAGE.rx} ${STAGE.top + 90} L${STAGE.x + STAGE.rx} ${STAGE.top}Z`} fill={W.pink} {...ol(W.pink)} />
        <path d={`M${STAGE.x - STAGE.rx} ${STAGE.top + 30} A${STAGE.rx} ${STAGE.ry} 0 0 0 ${STAGE.x + STAGE.rx} ${STAGE.top + 30}`} stroke={W.gold} strokeWidth={10} fill="none" />
        {new Array(17).fill(true).map((_, i) => {
          const a = Math.PI * (i / 16);
          return <circle key={i} cx={STAGE.x - Math.cos(a) * STAGE.rx * 0.98} cy={STAGE.top + 64 + Math.sin(a) * STAGE.ry} r={8} fill={(Math.floor(t * 5) + i) % 3 ? W.sunnyLight : "#ffffff"} />;
        })}
        <ellipse cx={STAGE.x} cy={STAGE.top} rx={STAGE.rx} ry={STAGE.ry} fill="#ffe0f4" {...ol(W.pinkLight)} />
        <ellipse cx={STAGE.x} cy={STAGE.top} rx={STAGE.rx - 70} ry={STAGE.ry - 14} fill="none" stroke={W.pinkLight} strokeWidth={6} />
        <path d={DROP_PATH} transform={`translate(${STAGE.x} ${STAGE.top + 6}) scale(1.1 0.3)`} fill={W.aquaLight} opacity={0.7} />
        {behind}
        {children}
        {front}
      </Layer>
    </SetFrame>
  );
};
