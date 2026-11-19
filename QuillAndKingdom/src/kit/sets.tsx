// Illustrated 2D scenes (VIDEO-RULES §4): a flat set (sky, clouds, land, buildings of the place and era), stick-figure
// people from People.tsx, a few props, and a paper-tape label at the top. Written as data (SceneSpec) so a film's
// shot list stays readable. The camera always drifts (slow push + pan) and people breathe, so no shot is still.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { P } from "../branding/art";
import { Person, type PersonProps } from "./People";
import { HAND, Tape } from "./ui";
import type { Ctx } from "./film";

export type SetName = "village" | "hall" | "plain" | "river" | "study" | "kremlin" | "paris" | "gaul" | "medieval" | "cathedral" | "palace";
export type Tint = "day" | "dusk" | "night" | "winter" | "fire" | "grey";

export interface Fig extends Partial<Omit<PersonProps, "x" | "y">> {
  x: number;
  y?: number;
  s?: number;
  anim?: "bob" | "wave" | "walk" | "cheer" | "pull" | "write" | "toast" | "ride";
  /** sits on a horse of this colour (the horse is drawn over the rider's legs) */
  horse?: string;
  speed?: number;
  label?: string;
  /** a rope from the figure's right hand to this point (pulling something) */
  rope?: [number, number];
}
export type PropKind =
  | "house"
  | "pine"
  | "cloud"
  | "table"
  | "boat"
  | "logs"
  | "hive"
  | "furs"
  | "smoke"
  | "riders"
  | "photo"
  | "fire"
  | "bench"
  | "candle"
  | "desk"
  | "field"
  | "palisade"
  | "throne"
  | "idol"
  | "church"
  | "yurt"
  | "ruin"
  | "chest"
  | "bell"
  | "cart"
  | "basil"
  | "strug"
  | "amphora"
  | "roundhouse"
  | "vase"
  | "banner"
  | "cannon"
  | "oak";
export interface PropSpec {
  k: PropKind;
  x: number;
  y: number;
  s?: number;
  f?: 1 | -1;
  c?: string;
  /** prop-specific progress start/end (fractions of the shot), e.g. the photo erase */
  a?: number;
  b?: number;
}
export interface SceneSpec {
  set: SetName;
  tint?: Tint;
  figs?: Fig[];
  props?: PropSpec[];
  /** props drawn in front of the people */
  front?: PropSpec[];
  tape?: string;
  sub?: string;
  say?: { x: number; y: number; text: string; src?: string; w?: number; at?: number };
  pan?: -1 | 0 | 1;
  focus?: [number, number];
  fort?: boolean;
}

const INK = P.ink;
const st = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ---------------------------------------------------------------- sky + light
const SKY: Record<Tint, [string, string]> = {
  day: ["#8fc7f0", "#e8f4fb"],
  dusk: ["#f2a65a", "#fbe3b8"],
  night: ["#1d2a52", "#3b4d7a"],
  winter: ["#b9d3e6", "#eef4f8"],
  fire: ["#b8441f", "#f7a04a"],
  grey: ["#9aa3ab", "#d6dade"],
};
const GROUND: Record<Tint, string> = { day: "#9cc56a", dusk: "#a8b860", night: "#3f5a3a", winter: "#f4f8fb", fire: "#8a6a3a", grey: "#8f9a7a" };
const Sky: React.FC<{ tint: Tint; id: string }> = ({ tint, id }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={SKY[tint][0]} />
        <stop offset="1" stopColor={SKY[tint][1]} />
      </linearGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id})`} />
    {tint === "night" &&
      Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 397) % 1920} cy={(i * 131) % 420} r={i % 3 === 0 ? 2.5 : 1.5} fill="#fff" opacity={0.8} />)}
  </>
);
const Cloud: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = "#fff" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill={c} {...st} strokeWidth={3}>
    <path d="M -90 20 Q -100 -20 -55 -22 Q -40 -60 0 -50 Q 40 -70 60 -30 Q 105 -28 95 20 Z" />
  </g>
);
const Clouds: React.FC<{ sec: number; tint: Tint }> = ({ sec, tint }) => {
  const c = tint === "night" ? "#4a5a85" : tint === "fire" ? "#5a3a2a" : tint === "grey" ? "#c4c9ce" : "#fff";
  return (
    <>
      {[
        [230, 170, 1],
        [1330, 130, 0.8],
        [1720, 210, 1.1],
      ].map(([x, y, s], i) => (
        <Cloud key={i} x={x + sec * (5 + i * 2)} y={y} s={s} c={c} />
      ))}
    </>
  );
};

// ---------------------------------------------------------------- props
export const Pine: React.FC<{ x: number; y: number; s?: number; c?: string; snow?: boolean }> = ({ x, y, s = 1, c = "#2f6b3a", snow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st} strokeWidth={3}>
    <rect x={-6} y={-30} width={12} height={30} fill="#6b4a2b" />
    <path d="M 0 -170 L 46 -90 L 26 -90 L 58 -30 L -58 -30 L -26 -90 L -46 -90 Z" fill={c} />
    {snow && <path d="M 0 -170 L 22 -130 L 0 -138 L -22 -130 Z M -26 -90 L 26 -90 L 36 -72 L -36 -72 Z" fill="#fff" strokeWidth={2} />}
  </g>
);
export const LogHouse: React.FC<{ x: number; y: number; s?: number; snow?: boolean }> = ({ x, y, s = 1, snow }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <rect x={-80} y={-110} width={160} height={110} fill="#b07a45" />
    {[-92, -74, -56, -38, -20].map((ly) => (
      <line key={ly} x1={-80} y1={ly} x2={80} y2={ly} stroke="#7a5230" strokeWidth={3} />
    ))}
    <path d="M -98 -106 L 0 -190 L 98 -106 Z" fill={snow ? "#fff" : "#8a5a32"} />
    <rect x={-22} y={-64} width={44} height={64} fill="#4a3020" />
    <rect x={38} y={-84} width={26} height={22} fill="#f2d48a" />
  </g>
);

/** Gaulish roundhouse: wattle wall, tall conical thatch, dark doorway. Feet at (x, y). */
export const RoundHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -90 0 L -90 -80 Q 0 -96 90 -80 L 90 0 Q 0 12 -90 0 Z" fill="#b58a5a" />
    {[-60, -30, 0, 30, 60].map((wx) => (
      <line key={wx} x1={wx} y1={-86} x2={wx} y2={-2} stroke="#8a6238" strokeWidth={3} />
    ))}
    <path d="M -116 -74 Q -60 -190 0 -236 Q 60 -190 116 -74 Q 0 -60 -116 -74 Z" fill="#d1ac5c" />
    {[-70, -35, 0, 35, 70].map((tx) => (
      <path key={tx} d={`M ${tx * 0.25} -226 Q ${tx * 0.8} -150 ${tx * 1.3} -70`} fill="none" stroke="#a98238" strokeWidth={3} />
    ))}
    <path d="M -22 0 L -22 -56 Q 0 -70 22 -56 L 22 0 Z" fill="#4a3020" />
  </g>
);

/** Haussmann apartment block: cream stone, iron balconies, blue-grey zinc mansard roof with dormers. */
const Haussmann: React.FC<{ x: number; w: number; y: number }> = ({ x, w, y }) => {
  const floors = 5;
  const fh = 88;
  const top = y - floors * fh;
  const cols = Math.floor(w / 70);
  return (
    <g {...st}>
      <rect x={x} y={top} width={w} height={floors * fh} fill="#efe3c8" />
      <path d={`M ${x - 6} ${top} L ${x + 22} ${top - 90} L ${x + w - 22} ${top - 90} L ${x + w + 6} ${top} Z`} fill="#7d8fa3" />
      {Array.from({ length: Math.max(1, cols - 1) }, (_, i) => {
        const dx = x + ((i + 1) * w) / cols;
        return <path key={i} d={`M ${dx - 16} ${top - 8} L ${dx - 16} ${top - 50} Q ${dx} ${top - 66} ${dx + 16} ${top - 50} L ${dx + 16} ${top - 8} Z`} fill="#efe3c8" strokeWidth={2.5} />;
      })}
      <rect x={x + 18} y={top - 128} width={26} height={40} fill="#b0644a" strokeWidth={2.5} />
      {Array.from({ length: floors }, (_, f) =>
        Array.from({ length: cols }, (_, i) => (
          <rect key={`${f}-${i}`} x={x + 16 + (i * (w - 32)) / cols + 8} y={top + 18 + f * fh} width={(w - 32) / cols - 16} height={f === floors - 1 ? 60 : 54} fill={f === floors - 1 ? "#7a5a3a" : "#8fb9d8"} strokeWidth={2.5} />
        )),
      )}
      {[1, 4].map((f) => (
        <g key={f}>
          <line x1={x + 4} y1={top + f * fh + 10} x2={x + w - 4} y2={top + f * fh + 10} stroke={INK} strokeWidth={5} />
          {Array.from({ length: Math.floor(w / 14) }, (_, i) => (
            <line key={i} x1={x + 8 + i * 14} y1={top + f * fh + 10} x2={x + 8 + i * 14} y2={top + f * fh - 12} stroke={INK} strokeWidth={2} />
          ))}
        </g>
      ))}
    </g>
  );
};

/** Fleur-de-lis (gold) centred at (x, y), size ≈ 40 × s. */
export const Lis: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = P.gold }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 -22 Q -9 -10 -3 2 Q -14 -2 -16 6 Q -12 14 -4 8 L -4 14 L -10 14 L -10 18 L 10 18 L 10 14 L 4 14 L 4 8 Q 12 14 16 6 Q 14 -2 3 2 Q 9 -10 0 -22 Z"
    fill={c}
    stroke={P.ink}
    strokeWidth={1.6 / Math.max(0.5, s)}
  />
);

/** A medieval stone tower: round body, crenellations, slate cone roof, arrow slits. Feet at (x, y). */
const Tower: React.FC<{ x: number; y: number; h?: number; w?: number; cone?: boolean; flag?: string }> = ({ x, y, h = 300, w = 120, cone = true, flag }) => (
  <g {...st}>
    <rect x={x - w / 2} y={y - h} width={w} height={h} fill="#cfc6b2" />
    {[0.3, 0.55, 0.8].map((f) => (
      <rect key={f} x={x - 6} y={y - h * f - 18} width={12} height={36} rx={5} fill="#3a2e24" strokeWidth={2} />
    ))}
    {cone ? (
      <path d={`M ${x - w / 2 - 12} ${y - h} L ${x} ${y - h - w * 1.1} L ${x + w / 2 + 12} ${y - h} Z`} fill="#4d5f7a" />
    ) : (
      Array.from({ length: 4 }, (_, i) => <rect key={i} x={x - w / 2 + i * (w / 4) + 2} y={y - h - 22} width={w / 8 + 4} height={24} fill="#cfc6b2" />)
    )}
    {flag && (
      <g>
        <line x1={x} y1={y - h - (cone ? w * 1.1 : 22)} x2={x} y2={y - h - (cone ? w * 1.1 : 22) - 70} strokeWidth={4} />
        <path d={`M ${x} ${y - h - (cone ? w * 1.1 : 22) - 70} l 62 12 l -62 14 Z`} fill={flag} strokeWidth={2.5} />
      </g>
    )}
  </g>
);

/** Round plane tree (Paris boulevards). */
const PlaneTree: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -10 0 L -8 -150 L 8 -150 L 10 0 Z" fill="#a89a7a" />
    <circle cx={-50} cy={-190} r={70} fill="#5f9a45" />
    <circle cx={50} cy={-200} r={74} fill="#6aa84f" />
    <circle cx={0} cy={-250} r={80} fill="#76b45a" />
  </g>
);

const Prop: React.FC<{ p: PropSpec; c: Ctx; tint: Tint }> = ({ p, c, tint }) => {
  const s = p.s ?? 1;
  const f = p.f ?? 1;
  const T = (inner: React.ReactNode) => <g transform={`translate(${p.x} ${p.y}) scale(${s * f} ${s})`}>{inner}</g>;
  const snow = tint === "winter";
  switch (p.k) {
    case "house":
      return <LogHouse x={p.x} y={p.y} s={s} snow={snow} />;
    case "pine":
      return <Pine x={p.x} y={p.y} s={s} c={p.c} snow={snow} />;
    case "cloud":
      return <Cloud x={p.x + c.sec * 5} y={p.y} s={s} />;
    case "roundhouse":
      return <RoundHouse x={p.x} y={p.y} s={s} />;
    case "oak":
      return <PlaneTree x={p.x} y={p.y} s={s} />;
    case "vase": // a fine church vase (the vase of Soissons): gold body, handles, engraved band
      return T(
        <g {...st}>
          <path d="M -26 -150 L 26 -150 L 20 -126 Q 62 -96 50 -46 Q 36 -4 0 0 Q -36 -4 -50 -46 Q -62 -96 -20 -126 Z" fill={P.gold} />
          <path d="M -48 -70 Q 0 -54 48 -70" fill="none" stroke={P.goldDeep} strokeWidth={5} />
          <path d="M -22 -132 Q -64 -142 -54 -88 M 22 -132 Q 64 -142 54 -88" fill="none" strokeWidth={6} stroke={P.goldDeep} />
          {p.a !== undefined && c.t > p.a && (
            <path d="M -10 -150 L 4 -100 L -8 -70 L 6 -30" fill="none" stroke={INK} strokeWidth={5} />
          )}
        </g>,
      );
    case "banner": // a pole with a swallow-tail banner: blue with gold lilies (France) or the colour given
      return T(
        <g {...st}>
          <line x1={0} y1={0} x2={0} y2={-330} strokeWidth={6} />
          <path d={`M 0 -320 L 120 ${-310 + 6 * Math.sin(c.sec * 2)} L 96 -262 L 120 ${-214 + 6 * Math.sin(c.sec * 2 + 1)} L 0 -220 Z`} fill={p.c ?? P.royal} />
          {!p.c && [[30, -296], [70, -280], [36, -250]].map(([lx, ly]) => <Lis key={lx * 10 + ly} x={lx} y={ly} s={0.55} />)}
        </g>,
      );
    case "cannon": // 15th-century bombard on a wooden carriage
      return T(
        <g {...st}>
          <path d="M -150 -70 L 110 -96 L 120 -60 L -150 -40 Z" fill="#5b5f66" />
          {[-90, -20, 50].map((bx) => (
            <rect key={bx} x={bx} y={-92} width={14} height={50} fill="#43464c" strokeWidth={2.5} />
          ))}
          <path d="M -170 -30 L 90 -30 L 70 0 L -150 0 Z" fill="#8a5a32" />
          <circle cx={-110} cy={-6} r={34} fill="#6b4226" />
          <circle cx={40} cy={-6} r={34} fill="#6b4226" />
          {p.a !== undefined && c.t > p.a && (
            <g opacity={Math.max(0, 1 - (c.t - p.a) * 3)}>
              <circle cx={170} cy={-80} r={40 + (c.t - p.a) * 200} fill="#f2e6d0" stroke="none" />
            </g>
          )}
        </g>,
      );
    case "amphora": // Roman wine amphora (terracotta), standing in a little stand
      return T(
        <g {...st}>
          <path d="M -12 -150 L 12 -150 L 14 -128 Q 50 -112 46 -60 Q 40 -14 0 0 Q -40 -14 -46 -60 Q -50 -112 -14 -128 Z" fill="#c8693a" />
          <path d="M -14 -138 Q -36 -140 -30 -104 M 14 -138 Q 36 -140 30 -104" fill="none" strokeWidth={5} />
          <line x1={-40} y1={-70} x2={40} y2={-70} stroke="#a3502a" strokeWidth={3} />
        </g>,
      );
    case "palisade":
      return T(
        <g>
          {Array.from({ length: 34 }, (_, i) => {
            const x = -400 + i * 24;
            const y = -Math.sin((i / 33) * Math.PI) * 120;
            return <path key={i} d={`M ${x - 10} ${y} L ${x - 10} ${y - 70} L ${x} ${y - 86} L ${x + 10} ${y - 70} L ${x + 10} ${y} Z`} fill="#a26c3c" {...st} strokeWidth={3} />;
          })}
        </g>,
      );
    case "table": // long feast table: cloth, bread, cups, a roast
      return T(
        <g {...st}>
          <rect x={-300} y={-120} width={600} height={30} fill="#8a5a32" />
          <path d="M -310 -120 L 310 -120 L 296 -60 L -296 -60 Z" fill="#fbfbf6" />
          <path d="M -296 -60 L -280 -40 L -260 -60 L -240 -40 L -220 -60" fill="none" stroke={P.crimson} strokeWidth={3} />
          <line x1={-270} y1={-60} x2={-270} y2={0} strokeWidth={8} />
          <line x1={270} y1={-60} x2={270} y2={0} strokeWidth={8} />
          <ellipse cx={-150} cy={-134} rx={46} ry={18} fill="#d79a4e" />
          <ellipse cx={20} cy={-138} rx={70} ry={24} fill="#b8642c" />
          <path d="M -40 -150 Q 20 -176 80 -150" fill="none" stroke="#7a3a1a" strokeWidth={3} />
          {[-240, -80, 120, 220].map((x) => (
            <path key={x} d={`M ${x - 14} -150 L ${x + 14} -150 L ${x + 10} -122 L ${x - 10} -122 Z`} fill={P.gold} />
          ))}
        </g>,
      );
    case "boat": // Varangian riverboat: clinker hull, dragon prow, striped sail
      return T(
        <g {...st}>
          <path d="M -230 -30 Q 0 40 230 -30 L 200 10 Q 0 70 -200 10 Z" fill="#8a5a32" />
          <path d="M -200 -8 Q 0 52 200 -8" fill="none" stroke="#6b4226" strokeWidth={3} />
          <path d="M 230 -30 Q 262 -70 244 -104 Q 236 -112 226 -100 Q 236 -76 214 -40 Z" fill="#8a5a32" />
          <circle cx={238} cy={-96} r={4} fill={INK} />
          <path d="M -230 -30 Q -258 -60 -246 -84" fill="none" strokeWidth={6} stroke="#6b4226" />
          <line x1={0} y1={0} x2={0} y2={-260} strokeWidth={7} />
          <path d={`M -110 -246 L 110 -246 Q ${120 + 10 * Math.sin(c.sec * 1.5)} -150 110 -60 L -110 -60 Q ${-100 + 10 * Math.sin(c.sec * 1.5)} -150 -110 -246 Z`} fill="#fbfbf6" />
          {[-66, 0, 66].map((x) => (
            <path key={x} d={`M ${x - 22} -246 L ${x + 22} -246 L ${x + 22} -60 L ${x - 22} -60 Z`} fill={P.crimson} strokeWidth={2.5} />
          ))}
          {[-150, -75, 0, 75, 150].map((x) => (
            <circle key={x} cx={x} cy={-18} r={18} fill={x % 150 === 0 ? P.gold : P.royal} />
          ))}
        </g>,
      );
    case "strug": // Cossack river boat: long flat hull, raised plain ends, one plain square sail, oars
      return T(
        <g {...st}>
          {[-130, -60, 10, 80].map((x) => (
            <line key={x} x1={x} y1={-20} x2={x - 40 + 8 * Math.sin(c.sec * 2 + x)} y2={40} strokeWidth={6} stroke="#6b4226" />
          ))}
          <path d="M -240 -50 Q -220 -10 -180 0 L 180 0 Q 220 -10 240 -50 L 210 -46 Q 190 -26 170 -24 L -170 -24 Q -190 -26 -210 -46 Z" fill="#9a6a3c" />
          <path d="M -230 -34 L 230 -34" fill="none" stroke="#6b4226" strokeWidth={3} />
          <line x1={0} y1={-24} x2={0} y2={-250} strokeWidth={7} />
          <line x1={-100} y1={-236} x2={100} y2={-236} strokeWidth={6} />
          <path d={`M -96 -236 L 96 -236 Q ${106 + 8 * Math.sin(c.sec * 1.5)} -150 96 -64 L -96 -64 Q ${-86 + 8 * Math.sin(c.sec * 1.5)} -150 -96 -236 Z`} fill="#e9dcc0" />
        </g>,
      );
    case "logs": // rollers under a dragged boat
      return T(
        <g {...st}>
          {[-180, -60, 60, 180].map((x) => (
            <g key={x}>
              <ellipse cx={x} cy={0} rx={16} ry={16} fill="#a0784a" />
              <circle cx={x} cy={0} r={6} fill="none" stroke="#7a5230" strokeWidth={2.5} />
            </g>
          ))}
        </g>,
      );
    case "hive": // straw beehive (skep) with bees
      return T(
        <g {...st}>
          <path d="M -40 0 Q -46 -70 0 -80 Q 46 -70 40 0 Z" fill="#e2b85a" />
          {[-60, -44, -28, -12].map((y) => (
            <path key={y} d={`M ${-40 + (y + 80) * 0.05} ${y} Q 0 ${y + 6} ${40 - (y + 80) * 0.05} ${y}`} fill="none" stroke="#b08a3a" strokeWidth={3} />
          ))}
          <path d="M -10 0 Q 0 -16 10 0 Z" fill={INK} />
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={30 + 26 * Math.sin(c.sec * 3 + i * 2)} cy={-90 + 14 * Math.cos(c.sec * 4 + i)} r={4} fill={INK} />
          ))}
        </g>,
      );
    case "furs": {
      // pelts (sable, fox) hanging on a wooden rack: head with ears, four small legs, a long tail — clearly furs
      const pelt = (x: number, col: string, light: string, len: number, sw: number) => (
        <g transform={`translate(${x} -150) rotate(${sw})`}>
          <path d="M -6 0 L 6 0 L 4 14 L -4 14 Z" fill="#8a5a32" />
          <path d={`M 0 14 Q -26 18 -24 40 L -30 ${len * 0.35} L -24 ${len * 0.75} Q -18 ${len} 0 ${len + 10} Q 18 ${len} 24 ${len * 0.75} L 30 ${len * 0.35} L 24 40 Q 26 18 0 14 Z`} fill={col} />
          <path d="M -24 40 L -40 52 M 24 40 L 40 52" stroke={col} strokeWidth={10} strokeLinecap="round" />
          <path d={`M -24 ${len * 0.75} L -38 ${len * 0.82} M 24 ${len * 0.75} L 38 ${len * 0.82}`} stroke={col} strokeWidth={10} strokeLinecap="round" />
          <path d={`M 0 ${len + 6} Q 10 ${len + 50} -4 ${len + 80}`} fill="none" stroke={col} strokeWidth={13} strokeLinecap="round" />
          <path d={`M -8 30 Q 0 ${len * 0.5} -6 ${len * 0.85}`} fill="none" stroke={light} strokeWidth={5} strokeLinecap="round" />
          <path d="M -14 22 L -20 8 L -8 18 M 14 22 L 20 8 L 8 18" fill={col} strokeWidth={2.5} />
        </g>
      );
      const sway = Math.sin(c.sec * 1.6) * 2;
      return T(
        <g {...st}>
          <path d="M -120 0 L -110 -170 M 120 0 L 110 -170" strokeWidth={12} stroke="#6b4226" />
          <path d="M -130 -160 L 130 -160" strokeWidth={14} stroke="#8a5a32" />
          {pelt(-70, "#5a3a1e", "#8a6040", 120, sway)}
          {pelt(0, "#c9772a", "#f0b070", 130, -sway)}
          {pelt(70, "#3e2a1a", "#6b4a30", 115, sway * 0.7)}
        </g>,
      );
    }
    case "smoke": {
      const ph = c.sec * 0.4;
      return T(
        <g fill={p.c ?? "#6b6b72"} opacity={0.75}>
          {[0, 1, 2, 3, 4].map((i) => {
            const k = (i + (ph % 1)) / 5;
            return <circle key={i} cx={Math.sin(k * 6 + i) * 20 * k} cy={-k * 260} r={20 + 50 * k} opacity={1 - k * 0.8} />;
          })}
        </g>,
      );
    }
    case "riders": // distant riders on the horizon, moving
      return T(
        <g transform={`translate(${c.sec * 14} 0)`} fill="#3a2a1a">
          {[0, 50, 100, 150, 200, 260].map((x, i) => (
            <g key={x} transform={`translate(${x} ${(i % 2) * 6 + Math.abs(Math.sin(c.sec * 6 + i)) * -4})`}>
              <path d="M -16 0 L -14 -14 Q -10 -22 8 -20 L 16 -30 L 20 -26 L 14 -14 L 14 0 L 10 0 L 9 -10 L -8 -10 L -10 0 Z" />
              <circle cx={-2} cy={-30} r={5} />
              <path d="M -5 -24 L 1 -24 L 1 -14 L -5 -14 Z" />
              <line x1={4} y1={-36} x2={10} y2={-56} stroke="#3a2a1a" strokeWidth={2} />
            </g>
          ))}
        </g>,
      );
    case "photo": {
      // an old group photograph; the figure on the right is painted out between a and b
      const a = (p.a ?? 0.35) * c.dur;
      const b = (p.b ?? 0.75) * c.dur;
      const fade = Math.min(1, Math.max(0, (c.sec - a) / Math.max(0.1, b - a)));
      const people = [-150, -50, 50, 150];
      return T(
        <g>
          <rect x={-260} y={-360} width={520} height={380} fill="#f4ead2" {...st} />
          <rect x={-236} y={-336} width={472} height={300} fill="#8d8a80" />
          <rect x={-236} y={-150} width={472} height={114} fill="#6f6c64" />
          {people.map((x, i) => (
            <g key={x} opacity={i === 3 ? 1 - fade : 1}>
              <Person x={x} y={-40} scale={0.5} hat={i === 1 ? "none" : "worker"} coat={i === 1 ? "#5a5a52" : "#4a4a44"} legs="#3a3a36" outfit="jacket" />
            </g>
          ))}
          <rect x={-236} y={-336} width={472} height={300} fill="none" stroke="#3a3a36" strokeWidth={3} />
          {fade > 0 && fade < 1 && <rect x={84} y={-330} width={130} height={290} fill="#7d7a71" opacity={fade * 0.5} />}
        </g>,
      );
    }
    case "fire":
      return T(
        <g {...st}>
          <path d="M -40 0 L 40 0 M -30 -6 L 34 6" stroke="#6b4226" strokeWidth={10} />
          <path
            d={`M 0 ${-6} Q -40 -10 -30 -40 Q -24 -56 -10 -64 Q -10 -44 0 -40 Q ${-4 + 4 * Math.sin(c.sec * 8)} -76 ${14 + 3 * Math.sin(c.sec * 6)} -96 Q 12 -64 30 -46 Q 40 -22 0 -6 Z`}
            fill="#f08a2a"
          />
          <path d="M 0 -8 Q -16 -14 -12 -30 Q -6 -40 2 -44 Q 6 -28 14 -24 Q 16 -12 0 -8 Z" fill={P.gold} strokeWidth={2} />
        </g>,
      );
    case "bench":
      return T(
        <g {...st}>
          <rect x={-120} y={-50} width={240} height={18} fill="#8a5a32" />
          <line x1={-100} y1={-32} x2={-100} y2={0} strokeWidth={8} />
          <line x1={100} y1={-32} x2={100} y2={0} strokeWidth={8} />
        </g>,
      );
    case "candle":
      return T(
        <g {...st}>
          <rect x={-8} y={-50} width={16} height={50} fill="#efe6d2" />
          <path d={`M 0 ${-80 - 3 * Math.sin(c.sec * 9)} Q 10 -62 0 -54 Q -10 -62 0 ${-80 - 3 * Math.sin(c.sec * 9)} Z`} fill="#ffb347" strokeWidth={2} />
        </g>,
      );
    case "desk": // writing desk with an open book, inkpot and quill
      return T(
        <g {...st}>
          <path d="M -170 -150 L 170 -150 L 150 -120 L -150 -120 Z" fill="#8a5a32" />
          <line x1={-130} y1={-120} x2={-130} y2={0} strokeWidth={9} />
          <line x1={130} y1={-120} x2={130} y2={0} strokeWidth={9} />
          <path d="M -90 -150 Q -45 -166 0 -152 Q 45 -166 90 -150 L 90 -144 L -90 -144 Z" fill="#fffaf0" />
          <rect x={110} y={-176} width={22} height={26} rx={4} fill="#2a2a40" />
        </g>,
      );
    case "throne": // carved wooden high-backed chair with a red cushion (figure stands/sits in front of it)
      return T(
        <g {...st}>
          <path d="M -90 0 L -90 -330 Q -90 -380 -50 -400 L 0 -430 L 50 -400 Q 90 -380 90 -330 L 90 0 Z" fill="#8a5a32" />
          <path d="M -60 -150 L -60 -330 Q 0 -380 60 -330 L 60 -150 Z" fill={P.crimson} />
          <circle cx={0} cy={-405} r={14} fill={P.gold} />
          <rect x={-110} y={-160} width={220} height={36} rx={8} fill="#6b4226" />
          <path d="M -100 -124 L -100 0 M 100 -124 L 100 0" strokeWidth={12} />
        </g>,
      );
    case "idol": {
      // the wooden idol of the thunder god, thrown into the river: floats, tilted, bobbing
      const bob = Math.sin(c.sec * 2.2) * 6;
      return T(
        <g transform={`translate(${c.sec * 18} ${bob}) rotate(-72)`} {...st}>
          <rect x={-26} y={-260} width={52} height={260} rx={10} fill="#a0784a" />
          <path d="M -26 -200 L 26 -200 M -26 -140 L 26 -140 M -26 -80 L 26 -80" stroke="#7a5230" strokeWidth={4} />
          <circle cx={0} cy={-290} r={38} fill={P.gold} />
          <path d="M -14 -296 L -4 -296 M 4 -296 L 14 -296 M -12 -276 Q 0 -268 12 -276" fill="none" strokeWidth={4} />
          <path d="M -30 -318 L 30 -318 L 22 -336 L -22 -336 Z" fill="#c9893a" />
        </g>,
      );
    }
    case "yurt": // felt tent of the steppe: white dome, red band, wooden door
      return T(
        <g {...st}>
          <path d="M -130 0 L -130 -90 Q -120 -190 0 -200 Q 120 -190 130 -90 L 130 0 Z" fill="#f3ece0" />
          <path d="M -130 -90 Q 0 -110 130 -90" fill="none" stroke={P.crimson} strokeWidth={10} />
          <path d="M -128 -60 Q 0 -78 128 -60" fill="none" stroke={P.crimson} strokeWidth={6} />
          <rect x={-30} y={-90} width={60} height={90} fill="#8a5a32" />
          <path d="M -20 -200 L 0 -230 L 20 -200" fill="none" strokeWidth={5} />
        </g>,
      );
    case "ruin": // a burnt log house: blackened walls, broken roof beams, smoke
      return T(
        <g {...st}>
          <path d="M -80 0 L -80 -90 L -40 -110 L -20 -70 L 20 -120 L 60 -80 L 80 -95 L 80 0 Z" fill="#4a3628" />
          {[-60, -40, -20].map((ly) => (
            <line key={ly} x1={-80} y1={ly} x2={80} y2={ly} stroke="#2a1d14" strokeWidth={3} />
          ))}
          <path d="M -70 -110 L 40 -170 M -20 -100 L 70 -150" strokeWidth={8} stroke="#2a1d14" />
          <g fill="#6b6b72" opacity={0.6} stroke="none">
            {[0, 1, 2].map((i) => {
              const k = ((c.sec * 0.35 + i / 3) % 1);
              return <circle key={i} cx={10 + Math.sin(k * 5) * 14} cy={-130 - k * 200} r={18 + 36 * k} opacity={1 - k} />;
            })}
          </g>
        </g>,
      );
    case "basil": {
      // Saint Basil's Cathedral: a cluster of towers with colourful striped onion domes around a tall tent spire
      const tower = (x: number, w: number, h: number, dome: string, stripe: string, key: string) => (
        <g key={key}>
          <rect x={x - w / 2} y={-h} width={w} height={h} fill={key === "c" ? "#c8553d" : "#d9785a"} />
          <path d={`M ${x - w / 2 - 8} ${-h} L ${x + w / 2 + 8} ${-h} L ${x + w / 2} ${-h - 14} L ${x - w / 2} ${-h - 14} Z`} fill="#fbfbf6" />
          <path d={`M ${x - w * 0.55} ${-h - 14} Q ${x - w * 0.75} ${-h - w * 0.9} ${x} ${-h - w * 1.45} Q ${x + w * 0.75} ${-h - w * 0.9} ${x + w * 0.55} ${-h - 14} Z`} fill={dome} />
          {[0.3, 0.55, 0.8].map((k) => (
            <path key={k} d={`M ${x - w * 0.55 * (1 - k * 0.5)} ${-h - 14 - w * 1.2 * k * 0.8} Q ${x} ${-h - 14 - w * 1.2 * k * 0.8 + 10} ${x + w * 0.55 * (1 - k * 0.5)} ${-h - 14 - w * 1.2 * k * 0.8}`} fill="none" stroke={stripe} strokeWidth={6} />
          ))}
          <path d={`M ${x} ${-h - w * 1.45} L ${x} ${-h - w * 1.45 - 30} M ${x - 9} ${-h - w * 1.45 - 20} L ${x + 9} ${-h - w * 1.45 - 20}`} strokeWidth={4} />
        </g>
      );
      return T(
        <g {...st}>
          <rect x={-260} y={-90} width={520} height={90} fill="#c8553d" />
          {[-200, -110, -20, 70, 160].map((x) => (
            <path key={x} d={`M ${x} 0 L ${x} -50 Q ${x + 20} -76 ${x + 40} -50 L ${x + 40} 0 Z`} fill="#fbfbf6" />
          ))}
          {/* central tent spire */}
          <rect x={-45} y={-330} width={90} height={240} fill="#c8553d" />
          <path d="M -45 -330 L 0 -520 L 45 -330 Z" fill="#e8d9b0" />
          <path d="M -30 -390 L 30 -390 M -20 -450 L 20 -450" stroke={P.goldDeep} strokeWidth={5} />
          <path d="M -18 -520 Q -24 -548 0 -566 Q 24 -548 18 -520 Z" fill={P.gold} />
          {tower(-200, 70, 200, "#2f9e5a", "#f7e36a", "a")}
          {tower(-110, 80, 250, "#dc3b33", "#fbfbf6", "b")}
          {tower(110, 80, 250, "#2552c4", "#f7bd2f", "d")}
          {tower(200, 70, 200, "#f08a2a", "#2f9e5a", "e")}
        </g>,
      );
    }
    case "chest": // open treasure chest full of silver and gold coins
      return T(
        <g {...st}>
          <path d="M -90 -70 L -90 0 L 90 0 L 90 -70 Z" fill="#8a5a32" />
          <path d="M -90 -70 Q 0 -150 90 -70 L 80 -170 Q 0 -230 -80 -170 Z" fill="#6b4226" />
          {[-60, -30, 0, 30, 60, -45, -15, 15, 45].map((x, i) => (
            <circle key={i} cx={x} cy={i < 5 ? -76 : -92} r={16} fill={i % 3 ? P.gold : "#d9dee5"} strokeWidth={2.5} />
          ))}
          <rect x={-90} y={-46} width={180} height={12} fill={P.goldDeep} strokeWidth={2.5} />
          <rect x={-12} y={-52} width={24} height={26} fill={P.gold} strokeWidth={2.5} />
        </g>,
      );
    case "bell": // a great bronze bell
      return T(
        <g {...st}>
          <path d="M -80 0 Q -78 -150 0 -165 Q 78 -150 80 0 Z" fill="#c9922f" />
          <rect x={-92} y={-8} width={184} height={20} rx={8} fill="#a8761f" />
          <path d="M -60 -100 Q 0 -110 60 -100" fill="none" stroke="#8a5f18" strokeWidth={4} />
          <rect x={-18} y={-195} width={36} height={32} rx={8} fill="#a8761f" />
        </g>,
      );
    case "cart": // a low wooden cart with two big wheels
      return T(
        <g {...st}>
          <rect x={-160} y={-80} width={320} height={34} fill="#8a5a32" />
          <path d="M 160 -64 L 260 -40" strokeWidth={10} />
          {[-100, 100].map((x) => (
            <g key={x} transform={`translate(${x} -40) rotate(${c.sec * 20})`}>
              <circle r={40} fill="#a0784a" />
              <path d="M -40 0 L 40 0 M 0 -40 L 0 40 M -28 -28 L 28 28 M -28 28 L 28 -28" strokeWidth={4} />
            </g>
          ))}
        </g>,
      );
    case "church": // small white church with a golden onion dome
      return T(
        <g {...st}>
          <rect x={-70} y={-150} width={140} height={150} fill="#fbfbf6" />
          <rect x={-40} y={-210} width={80} height={60} fill="#fbfbf6" />
          <path d="M -36 -210 Q -50 -250 0 -290 Q 50 -250 36 -210 Z" fill={P.gold} />
          <path d="M 0 -290 L 0 -320 M -12 -308 L 12 -308" strokeWidth={5} />
          <path d="M -18 0 L -18 -60 Q 0 -80 18 -60 L 18 0 Z" fill="#5a3d24" />
          <rect x={-55} y={-120} width={22} height={34} rx={11} fill="#9ec4e8" />
          <rect x={33} y={-120} width={22} height={34} rx={11} fill="#9ec4e8" />
        </g>,
      );
    case "field": // ploughed strips
      return T(
        <g {...st} strokeWidth={3}>
          <path d="M -300 0 L -220 -90 L 220 -90 L 300 0 Z" fill="#b08850" />
          {[-200, -120, -40, 40, 120, 200].map((x) => (
            <line key={x} x1={x * 0.75} y1={-88} x2={x} y2={-2} stroke="#8a6a3a" />
          ))}
        </g>,
      );
  }
};

// ---------------------------------------------------------------- sets (background layers)
const Ground: React.FC<{ tint: Tint; y?: number }> = ({ tint, y = 560 }) => (
  <path d={`M -200 ${y} Q 960 ${y - 40} 2120 ${y} L 2120 1300 L -200 1300 Z`} fill={GROUND[tint]} {...st} strokeWidth={4} />
);
const ForestLine: React.FC<{ tint: Tint; y?: number }> = ({ tint, y = 560 }) => (
  <>
    {Array.from({ length: 24 }, (_, i) => (
      <Pine key={i} x={-60 + i * 90} y={y + (i % 3) * 8} s={0.7 + (i % 4) * 0.08} c={tint === "night" ? "#1f3f2a" : i % 2 ? "#2f6b3a" : "#3a7d45"} snow={tint === "winter"} />
    ))}
  </>
);

const SetBack: React.FC<{ spec: SceneSpec; tint: Tint; c: Ctx }> = ({ spec, tint, c }) => {
  switch (spec.set) {
    case "village":
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <ForestLine tint={tint} />
          <Ground tint={tint} />
          {spec.fort && (
            <>
              <path d="M 360 960 Q 930 520 1560 960" fill={tint === "winter" ? "#e8eef3" : "#8bb85e"} {...st} strokeWidth={4} />
              <path d="M -200 900 Q 500 840 960 900 T 2120 880 L 2120 1010 Q 1400 960 960 1010 T -200 1000 Z" fill="#4f9fd8" {...st} strokeWidth={4} />
              <Prop p={{ k: "palisade", x: 960, y: 760 }} c={c} tint={tint} />
              <LogHouse x={780} y={630} s={0.75} snow={tint === "winter"} />
              <LogHouse x={1000} y={600} s={0.85} snow={tint === "winter"} />
              <LogHouse x={1200} y={640} s={0.7} snow={tint === "winter"} />
            </>
          )}
        </>
      );
    case "paris": // Paris today: a boulevard of Haussmann blocks, plane trees, the Eiffel Tower in the distance
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          {/* the real tower: a cut-out of Benh LIEU SONG's Commons photo (CC BY-SA 3.0), see Stories/02_France credits */}
          <foreignObject x={1430} y={84} width={262} height={560}>
            <Img src={staticFile("props/eiffel-tower.png")} style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "bottom" }} />
          </foreignObject>
          <Haussmann x={-160} w={560} y={640} />
          <Haussmann x={420} w={470} y={660} />
          <Haussmann x={910} w={420} y={650} />
          <path d="M -200 640 L 2120 640 L 2120 1300 L -200 1300 Z" fill="#c9c2b2" {...st} strokeWidth={4} />
          <path d="M -200 760 L 2120 760" stroke="#a9a192" strokeWidth={6} />
          {Array.from({ length: 30 }, (_, i) => (
            <line key={i} x1={-200 + i * 80} y1={770} x2={-260 + i * 90} y2={1100} stroke="#b4ac9c" strokeWidth={3} />
          ))}
          <PlaneTree x={1380} y={700} s={1.05} />
          <PlaneTree x={1830} y={710} s={1.1} />
        </>
      );
    case "gaul": // Gaul: thatched roundhouses behind a rampart on a hill, a river with a wooded island (the Parisii)
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <ForestLine tint={tint} />
          <Ground tint={tint} />
          <path d="M -200 760 Q 300 470 900 700 L 900 1300 L -200 1300 Z" fill={tint === "winter" ? "#e8eef3" : "#8bb85e"} {...st} strokeWidth={4} />
          <RoundHouse x={120} y={600} s={0.7} />
          <RoundHouse x={330} y={560} s={0.85} />
          <RoundHouse x={560} y={610} s={0.72} />
          <path d="M -200 700 Q 300 620 820 740 L 820 770 Q 300 650 -200 730 Z" fill="#9a6a3a" {...st} strokeWidth={3} />
          {Array.from({ length: 22 }, (_, i) => (
            <line key={i} x1={-180 + i * 46} y1={706 - Math.sin(i / 7) * 60 + i * 1.5} x2={-180 + i * 46} y2={734 - Math.sin(i / 7) * 60 + i * 1.5} stroke="#5a3a1e" strokeWidth={4} />
          ))}
          <path d="M 760 820 Q 1200 760 2120 800 L 2120 990 Q 1400 940 760 990 Z" fill={tint === "winter" ? "#d4eaf7" : "#4f9fd8"} {...st} strokeWidth={4} />
          <path d="M 1180 880 Q 1420 800 1700 870 Q 1560 930 1180 880 Z" fill="#9cc56a" {...st} strokeWidth={4} />
          <RoundHouse x={1360} y={872} s={0.42} />
          <RoundHouse x={1480} y={868} s={0.5} />
          <RoundHouse x={1590} y={876} s={0.4} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${880 + i * 260 + ((c.sec * 30) % 60)} ${930 + (i % 2) * 24} q 20 -8 40 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
        </>
      );
    case "medieval": // a French town of the Middle Ages: stone walls and towers, a Gothic church, the royal keep
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <ForestLine tint={tint} y={600} />
          {/* Gothic church behind the walls: nave, two west towers, rose window, flying buttresses */}
          <g {...st}>
            <rect x={760} y={250} width={420} height={360} fill="#ded4bd" />
            <path d="M 760 250 L 970 160 L 1180 250 Z" fill="#6a7a8f" />
            <rect x={700} y={140} width={110} height={470} fill="#d6ccb4" />
            <rect x={1130} y={140} width={110} height={470} fill="#d6ccb4" />
            <circle cx={970} cy={330} r={56} fill="#7aa3d6" />
            {Array.from({ length: 8 }, (_, i) => (
              <line key={i} x1={970} y1={330} x2={970 + 56 * Math.cos((i * Math.PI) / 4)} y2={330 + 56 * Math.sin((i * Math.PI) / 4)} strokeWidth={3} />
            ))}
            <path d="M 930 610 L 930 470 Q 970 410 1010 470 L 1010 610 Z" fill="#5a4030" />
            {[730, 1160].map((tx) => (
              <path key={tx} d={`M ${tx} 230 L ${tx} 190 Q ${tx + 25} 160 ${tx + 50} 190 L ${tx + 50} 230 Z`} fill="#5a6a80" strokeWidth={2.5} />
            ))}
          </g>
          <Tower x={330} y={640} h={420} w={170} flag={P.royal} />
          <Tower x={1560} y={650} h={300} w={120} />
          <Tower x={1840} y={650} h={260} w={110} cone={false} />
          {/* town wall with crenellations */}
          <rect x={-200} y={520} width={2320} height={140} fill="#c4b99f" {...st} strokeWidth={4} />
          {Array.from({ length: 48 }, (_, i) => (
            <rect key={i} x={-200 + i * 50} y={496} width={26} height={26} fill="#c4b99f" {...st} strokeWidth={3} />
          ))}
          <path d="M 1300 660 L 1300 560 Q 1360 500 1420 560 L 1420 660 Z" fill="#4a3424" {...st} strokeWidth={4} />
          <path d="M -200 650 L 2120 650 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <path d="M 1300 660 Q 1360 900 1200 1300 L 1560 1300 Q 1460 900 1420 660 Z" fill="#cdbb92" {...st} strokeWidth={3} />
        </>
      );
    case "cathedral": // inside a Gothic church: pointed arches, a rose window, stained glass, an altar
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill={tint === "night" ? "#4a4a5c" : "#d8ccb2"} />
          <circle cx={960} cy={250} r={150} fill="#2f5aa8" {...st} strokeWidth={6} />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * Math.PI) / 6;
            return <circle key={i} cx={960 + 95 * Math.cos(a)} cy={250 + 95 * Math.sin(a)} r={34} fill={[P.crimson, P.gold, "#5d9f6a"][i % 3]} {...st} strokeWidth={3} />;
          })}
          <circle cx={960} cy={250} r={40} fill={P.gold} {...st} strokeWidth={3} />
          {[160, 520, 1400, 1760].map((x, i) => (
            <g key={x} {...st}>
              <path d={`M ${x - 70} 1300 L ${x - 70} 380 Q ${x} 170 ${x + 70} 380 L ${x + 70} 1300`} fill="none" strokeWidth={10} stroke="#8f826a" />
              <path d={`M ${x - 44} 760 L ${x - 44} 430 Q ${x} 300 ${x + 44} 430 L ${x + 44} 760 Z`} fill={i % 2 ? "#c43a30" : "#2f5aa8"} strokeWidth={4} />
              <line x1={x} y1={340} x2={x} y2={760} strokeWidth={3} />
              <line x1={x - 44} y1={560} x2={x + 44} y2={560} strokeWidth={3} />
            </g>
          ))}
          <path d="M -200 860 L 2120 860 L 2120 1300 L -200 1300 Z" fill="#b8a98a" {...st} strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => (
            <line key={i} x1={-200 + i * 220} y1={860} x2={-500 + i * 260} y2={1300} stroke="#a39577" strokeWidth={3} />
          ))}
          <g {...st}>
            <rect x={840} y={760} width={240} height={110} fill="#efe6d0" />
            <rect x={840} y={760} width={240} height={22} fill={P.gold} />
            <rect x={950} y={680} width={20} height={80} fill={P.gold} />
            <rect x={930} y={700} width={60} height={14} fill={P.gold} />
          </g>
        </>
      );
    case "plain": // the great flat plain: nothing but grass to the horizon
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 620 L 2120 620 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <path d="M -200 700 Q 600 680 1200 720 T 2120 700" fill="none" stroke="rgba(0,0,0,0.08)" strokeWidth={30} />
          {Array.from({ length: 40 }, (_, i) => (
            <path key={i} d={`M ${(i * 233) % 1920} ${700 + ((i * 97) % 340)} l -6 -18 m 6 18 l 0 -22 m 0 22 l 7 -17`} stroke="#6f9a48" strokeWidth={3} fill="none" />
          ))}
        </>
      );
    case "river": // two banks of forest with a wide river between (portage: land in the middle)
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <ForestLine tint={tint} y={520} />
          <path d="M -200 520 Q 960 490 2120 520 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <path d={`M -200 640 Q 300 610 700 650 Q 760 700 700 760 Q 400 820 -200 800 Z`} fill={tint === "winter" ? "#d4eaf7" : "#4f9fd8"} {...st} strokeWidth={4} />
          <path d={`M 2120 640 Q 1620 610 1220 650 Q 1160 700 1220 760 Q 1520 820 2120 800 Z`} fill={tint === "winter" ? "#d4eaf7" : "#4f9fd8"} {...st} strokeWidth={4} />
          {tint !== "winter" &&
            [0, 1, 2].map((i) => (
              <path key={i} d={`M ${100 + i * 180 + ((c.sec * 30) % 60)} ${690 + i * 30} q 20 -8 40 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
            ))}
          {[0, 1, 2].map((i) => (
            <path key={`r${i}`} d={`M ${1400 + i * 180 + ((c.sec * 30) % 60)} ${690 + i * 30} q 20 -8 40 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
        </>
      );
    case "palace": {
      // a French palace room (Versailles): cream panelled walls, gold pilasters, tall arched windows and mirrors,
      // chandeliers, a parquet floor. night = dark walls, moonlit windows, no candles lit (a cold, half-empty castle)
      const night = tint === "night";
      const wall = night ? "#4d4a62" : tint === "dusk" ? "#f0dfc0" : "#f6ecd8";
      const glass = night ? "#22305a" : "#bfe3f7";
      const gold = night ? "#8a7a4a" : P.gold;
      const bays = [240, 720, 1200, 1680];
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill={wall} />
          <rect x={-200} y={-200} width={2320} height={250} fill={night ? "#3c3a50" : "#ead9b4"} {...st} strokeWidth={4} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M ${-120 + i * 190} 50 q 45 -40 90 0`} fill="none" stroke={gold} strokeWidth={5} />
          ))}
          {bays.map((x, i) => (
            <g key={x} {...st}>
              <path d={`M ${x - 130} 800 L ${x - 130} 260 Q ${x} 140 ${x + 130} 260 L ${x + 130} 800 Z`} fill={gold} strokeWidth={4} />
              <path
                d={`M ${x - 108} 790 L ${x - 108} 272 Q ${x} 168 ${x + 108} 272 L ${x + 108} 790 Z`}
                fill={i % 2 ? (night ? "#5a6078" : "#dfe6ea") : glass}
                strokeWidth={3}
              />
              {i % 2 === 0 ? (
                <>
                  <line x1={x} y1={190} x2={x} y2={790} strokeWidth={4} />
                  {[340, 460, 580, 700].map((y) => (
                    <line key={y} x1={x - 108} y1={y} x2={x + 108} y2={y} strokeWidth={3} />
                  ))}
                </>
              ) : (
                <path d={`M ${x - 70} 300 L ${x - 20} 300 M ${x - 80} 330 L ${x - 50} 330`} stroke="#ffffff" strokeWidth={6} opacity={0.8} />
              )}
            </g>
          ))}
          {[0, 480, 960, 1440, 1920].map((x) => (
            <g key={x} {...st}>
              <rect x={x - 28} y={50} width={56} height={790} fill={night ? "#5e5a72" : "#efe2c4"} />
              <rect x={x - 36} y={50} width={72} height={30} fill={gold} />
              <rect x={x - 36} y={810} width={72} height={30} fill={gold} />
              <line x1={x} y1={100} x2={x} y2={790} stroke={gold} strokeWidth={5} />
            </g>
          ))}
          {!night &&
            [480, 1440].map((x) => (
              <g key={x} {...st} strokeWidth={3}>
                <line x1={x} y1={50} x2={x} y2={130} />
                <path d={`M ${x - 70} 170 Q ${x} 230 ${x + 70} 170 Z`} fill={P.gold} />
                {[-70, -35, 0, 35, 70].map((d) => (
                  <g key={d}>
                    <line x1={x + d} y1={170} x2={x + d} y2={142} />
                    <path d={`M ${x + d} 128 q -7 8 0 14 q 7 -6 0 -14 Z`} fill="#ffcf4a" />
                  </g>
                ))}
                <circle cx={x} cy={222} r={10} fill="#dff3ff" />
              </g>
            ))}
          <path d="M -200 840 L 2120 840 L 2120 1300 L -200 1300 Z" fill={night ? "#5a4632" : "#b97f4a"} {...st} strokeWidth={4} />
          {Array.from({ length: 20 }, (_, i) => (
            <line key={i} x1={-400 + i * 150} y1={840} x2={-700 + i * 190} y2={1300} stroke={night ? "#4a3828" : "#9c6a3c"} strokeWidth={4} />
          ))}
          {[930, 1040, 1180].map((y) => (
            <line key={y} x1={-200} y1={y} x2={2120} y2={y} stroke={night ? "#4a3828" : "#9c6a3c"} strokeWidth={3} />
          ))}
        </>
      );
    }
    case "hall": // wooden hall of a prince: log walls, carved posts, windows, shields
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#c08a52" />
          {Array.from({ length: 13 }, (_, i) => (
            <line key={i} x1={-200} y1={60 + i * 52} x2={2120} y2={60 + i * 52} stroke="#9a6a3a" strokeWidth={5} />
          ))}
          {[300, 960, 1620].map((x) => (
            <g key={x} {...st}>
              <rect x={x - 110} y={170} width={220} height={190} rx={100} fill="#f6dc8a" />
              <line x1={x} y1={170} x2={x} y2={360} />
              <line x1={x - 110} y1={260} x2={x + 110} y2={260} />
            </g>
          ))}
          {[620, 1300].map((x) => (
            <g key={x} {...st}>
              <circle cx={x} cy={260} r={70} fill={x < 960 ? P.crimson : P.royal} />
              <circle cx={x} cy={260} r={18} fill={P.gold} />
            </g>
          ))}
          {[120, 1800].map((x) => (
            <rect key={x} x={x - 30} y={0} width={60} height={1080} fill="#8a5a32" {...st} />
          ))}
          <path d="M -200 760 L 2120 760 L 2120 1300 L -200 1300 Z" fill="#9a6a3a" {...st} strokeWidth={4} />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={-200 + i * 260} y1={760} x2={-500 + i * 300} y2={1100} stroke="#7a5230" strokeWidth={4} />
          ))}
        </>
      );
    case "kremlin": // the Moscow Kremlin from across the river: red brick crenellated walls, towers, golden domes
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g transform="translate(0 170)">
          {/* domes behind the wall */}
          {[
            [700, 300, 1.0],
            [880, 250, 1.25],
            [1060, 300, 1.0],
            [1300, 330, 0.85],
          ].map(([x, y, sc], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${sc})`} {...st}>
              <rect x={-60} y={0} width={120} height={200} fill="#fbfbf6" />
              <path d="M -54 0 Q -70 -60 0 -110 Q 70 -60 54 0 Z" fill={P.gold} />
              <path d="M 0 -110 L 0 -150 M -14 -136 L 14 -136" strokeWidth={6} />
            </g>
          ))}
          <path d="M -200 560 L 2120 560 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          {/* the wall with swallow-tail merlons */}
          <rect x={-200} y={430} width={2320} height={170} fill="#b5402f" {...st} strokeWidth={4} />
          {Array.from({ length: 48 }, (_, i) => (
            <path key={i} d={`M ${-200 + i * 50} 430 l 0 -34 l 12 12 l 12 -12 l 12 12 l 0 22 Z`} fill="#b5402f" {...st} strokeWidth={3} />
          ))}
          {[180, 640, 1280, 1760].map((x, i) => (
            <g key={x} {...st}>
              <rect x={x - 60} y={260} width={120} height={340} fill="#a8382a" />
              <rect x={x - 46} y={180} width={92} height={90} fill="#a8382a" />
              <path d={`M ${x - 52} 182 L ${x} ${i % 2 ? 40 : 70} L ${x + 52} 182 Z`} fill={i % 2 ? "#3f7a4a" : "#a8382a"} />
              <path d={`M ${x} ${i % 2 ? 40 : 70} L ${x} ${i % 2 ? 0 : 30}`} strokeWidth={5} />
              <circle cx={x} cy={i % 2 ? -6 : 24} r={10} fill={P.crimson} />
              <rect x={x - 16} y={330} width={32} height={50} rx={16} fill="#3a2418" />
            </g>
          ))}
          </g>
        </>
      );
    case "study": // a quiet room: plastered wall, window, shelf
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill={tint === "grey" ? "#c9c3b4" : "#e6d6b4"} />
          <rect x={1300} y={160} width={360} height={300} fill="#bfe0f7" {...st} strokeWidth={6} />
          <line x1={1480} y1={160} x2={1480} y2={460} {...st} strokeWidth={6} />
          <line x1={1300} y1={310} x2={1660} y2={310} {...st} strokeWidth={6} />
          <rect x={200} y={240} width={420} height={20} fill="#8a5a32" {...st} />
          {[230, 270, 300, 350, 390, 440, 480].map((x, i) => (
            <rect key={x} x={x} y={240 - 70 - (i % 3) * 10} width={30} height={70 + (i % 3) * 10} fill={[P.crimson, P.royal, "#5d7f4a", P.goldDeep][i % 4]} {...st} strokeWidth={3} />
          ))}
          <path d="M -200 800 L 2120 800 L 2120 1300 L -200 1300 Z" fill="#9a6a3a" {...st} strokeWidth={4} />
        </>
      );
  }
};

// ---------------------------------------------------------------- figures
/** Side-view horse; its body covers the rider's legs. Feet at (x, y). */
const Horse: React.FC<{ x: number; y: number; s: number; f: 1 | -1; c: string; t: number; gallop: boolean }> = ({ x, y, s, f, c, t, gallop }) => {
  const sw = gallop ? Math.sin(t * 7) * 22 : Math.sin(t * 1.5) * 3;
  const leg = (lx: number, ph: number) => {
    const a = (sw * (ph ? 1 : -1) * Math.PI) / 180;
    return <path d={`M ${lx} -150 L ${lx + Math.sin(a) * 70} -78 L ${lx + Math.sin(a) * 60 + 4} -4`} fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`} strokeLinejoin="round">
      {leg(-80, 0)}
      {leg(-50, 1)}
      {leg(70, 1)}
      {leg(95, 0)}
      <path d="M -150 -190 Q -190 -170 -185 -110" fill="none" stroke="#3b2a1c" strokeWidth={14} strokeLinecap="round" />
      <ellipse cx={0} cy={-185} rx={140} ry={52} fill={c} stroke={INK} strokeWidth={4} />
      <path d="M 100 -205 L 150 -300 Q 160 -322 186 -316 L 222 -284 Q 230 -270 214 -262 L 168 -262 L 150 -200 Z" fill={c} stroke={INK} strokeWidth={4} />
      <path d="M 118 -230 L 150 -296 Q 140 -292 128 -262 Z" fill="#3b2a1c" />
      <circle cx={186} cy={-294} r={5} fill={INK} />
      <path d="M -40 -232 Q 0 -246 40 -232 L 40 -190 L -40 -190 Z" fill={P.crimson} stroke={INK} strokeWidth={3} />
    </g>
  );
};

const FigView: React.FC<{ f: Fig; c: Ctx; i: number }> = ({ f, c, i }) => {
  const sec = c.sec;
  let x = f.x;
  let y = f.y ?? 900;
  let la = f.leftArm ?? 18;
  let ra = f.rightArm ?? 18;
  const bob = Math.sin(sec * 2.2 + i * 1.3) * 2.5;
  switch (f.anim) {
    case "wave":
      ra = 130 + 22 * Math.sin(sec * 6 + i);
      break;
    case "cheer":
      la = 150 + 15 * Math.sin(sec * 7 + i);
      ra = 150 + 15 * Math.sin(sec * 7 + i + 1.5);
      break;
    case "walk":
      x += (f.speed ?? 40) * sec * (f.facing ?? 1);
      y += -Math.abs(Math.sin(sec * 5 + i)) * 6;
      la = 10 + 18 * Math.sin(sec * 5 + i);
      ra = 10 - 18 * Math.sin(sec * 5 + i);
      break;
    case "pull":
      x += (f.speed ?? 0) * sec * (f.facing ?? 1);
      la = 60 + 6 * Math.sin(sec * 4 + i);
      ra = 70 + 6 * Math.sin(sec * 4 + i);
      break;
    case "write":
      ra = 62 + 6 * Math.sin(sec * 9);
      break;
    case "toast":
      ra = 145 + 8 * Math.sin(sec * 2 + i);
      break;
    case "ride":
      x += (f.speed ?? 60) * sec * (f.facing ?? 1);
      y += -Math.abs(Math.sin(sec * 7 + i)) * 10;
      break;
  }
  const sc = f.s ?? 0.9;
  const fc = f.facing ?? 1;
  const hs = sc * 1.15; // horse scale
  const ground = y;
  if (f.horse) y = ground - 215 * hs + 150 * sc; // the rider's hips sit on the horse's back
  const a = (ra * Math.PI) / 180;
  const hx = x + fc * sc * (26 + 102 * Math.sin(a));
  const hy = y + bob + sc * (-258 + 102 * Math.cos(a));
  return (
    <g>
      {f.rope && (
        <path
          d={`M ${hx} ${hy} Q ${(hx + f.rope[0]) / 2} ${Math.max(hy, f.rope[1]) + 24} ${f.rope[0]} ${f.rope[1]}`}
          fill="none"
          stroke="#5a3a1e"
          strokeWidth={8}
          strokeLinecap="round"
        />
      )}
      <Person {...f} x={x} y={y + bob} scale={sc} leftArm={la} rightArm={ra} />
      {f.horse && <Horse x={x} y={ground + bob} s={hs} f={fc} c={f.horse} t={sec + i} gallop={f.anim === "ride"} />}
      {f.label && (
        <foreignObject x={x - 200} y={Math.min(y + 12, 1018)} width={400} height={60}>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ background: "rgba(247,236,205,0.96)", fontFamily: HAND, fontSize: 34, color: INK, padding: "2px 16px", boxShadow: "0 3px 8px rgba(0,0,0,0.25)" }}>{f.label}</div>
          </div>
        </foreignObject>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- the scene
export const SceneView: React.FC<{ spec: SceneSpec; c: Ctx }> = ({ spec, c }) => {
  const tint = spec.tint ?? "day";
  const [fx, fy] = spec.focus ?? [960, 640];
  const z = 1 + 0.06 * c.t;
  const pan = (spec.pan ?? 1) * 36 * (c.t - 0.5);
  const id = `sky-${spec.set}-${tint}`;
  const sayO = spec.say ? Math.min(1, Math.max(0, (c.sec - (spec.say.at ?? 0.3)) / 0.35)) : 0;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: SKY[tint][1] }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${fx - pan} ${fy}) scale(${z}) translate(${-fx} ${-fy})`}>
          <Sky tint={tint} id={id} />
          <SetBack spec={spec} tint={tint} c={c} />
          {spec.props?.map((p, i) => <Prop key={i} p={p} c={c} tint={tint} />)}
          {spec.figs?.map((f, i) => <FigView key={i} f={f} c={c} i={i} />)}
          {spec.front?.map((p, i) => <Prop key={`f${i}`} p={p} c={c} tint={tint} />)}
        </g>
        {tint === "fire" && <rect width={1920} height={1080} fill="#ff6a1a" opacity={0.12 + 0.04 * Math.sin(c.sec * 5)} />}
        {tint === "night" && <rect width={1920} height={1080} fill="#0a1030" opacity={0.18} />}
      </svg>
      {spec.say && sayO > 0 && (
        <div
          style={{
            position: "absolute",
            left: spec.say.x,
            top: spec.say.y,
            width: spec.say.w ?? 560,
            background: "rgba(255,246,224,0.97)",
            borderRadius: 18,
            padding: "16px 26px",
            fontFamily: HAND,
            fontSize: 44,
            color: INK,
            boxShadow: "0 5px 16px rgba(0,0,0,0.28)",
            textAlign: "center",
            opacity: sayO,
            transform: `scale(${0.9 + 0.1 * sayO})`,
          }}
        >
          “{spec.say.text}”{spec.say.src && <div style={{ fontSize: 27, opacity: 0.7, marginTop: 4 }}>{spec.say.src}</div>}
        </div>
      )}
      {spec.tape && <Tape x={960} y={30} text={spec.tape} sub={spec.sub} size={34} />}
    </AbsoluteFill>
  );
};
