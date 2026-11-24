// Illustrated 2D scenes (VIDEO-RULES §4): a flat set (sky, clouds, land, buildings of the place and era), stick-figure
// people from People.tsx, a few props, and a paper-tape label at the top. Written as data (SceneSpec) so a film's
// shot list stays readable. The camera always drifts (slow push + pan) and people breathe, so no shot is still.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { P } from "../branding/art";
import { Person, type PersonProps } from "./People";
import { HAND, Tape } from "./ui";
import type { Ctx } from "./film";

export type SetName = "village" | "hall" | "plain" | "river" | "study" | "kremlin" | "paris" | "gaul" | "medieval" | "cathedral" | "palace"
  | "tel" | "jerusalem" | "temple" | "hills" | "desert" | "coast" | "babylon" | "dunes" | "camp" | "assembly" | "city"
  | "khyber" | "indus" | "ghats" | "paddy" | "mughal" | "gopuram" | "raj" | "delhi" | "metro"
  | "colony" | "cotton" | "factory" | "suburb" | "icyriver";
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
  | "oak"
  | "lectern"
  // 04 India
  | "elephant"
  | "charkha"
  | "ship"
  | "pillar"
  // 05 America
  | "bison"
  | "wagon"
  | "car"
  | "flagUS"
  | "durham"
  | "post";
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
  /** coast set: the bare shore, no town (no walls, dome or minaret), for times before Acre (e.g. the Sea Peoples);
   *  gopuram set: Hampi's boulder hills instead of the temple tank (Vijayanagara) */
  bare?: boolean;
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

// ---- 03 Israel scenery helpers (base at (x, y))
const Olive: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -10 0 Q -16 -60 -4 -110 L 8 -110 Q 2 -60 12 0 Z" fill="#7a5a3a" />
    <path d="M -2 -100 Q -30 -120 -40 -140 M 4 -104 Q 30 -126 44 -132" fill="none" strokeWidth={5} stroke="#7a5a3a" />
    {[[-50, -150, 42], [0, -178, 50], [52, -150, 40], [-24, -130, 34], [28, -128, 34]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#8fa86a" : "#7d9a5c"} strokeWidth={3} />
    ))}
  </g>
);
const Cypress: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <rect x={-6} y={-24} width={12} height={24} fill="#6b4a2b" strokeWidth={2.5} />
    <path d="M 0 -250 Q 34 -150 26 -40 Q 0 -20 -26 -40 Q -34 -150 0 -250 Z" fill="#2f5f3a" />
  </g>
);
const Palm: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -10 0 Q -2 -140 22 -260 L 34 -258 Q 12 -140 10 0 Z" fill="#9a7048" />
    {[-150, -110, -60, -20, 20, 60].map((a, i) => (
      <path key={i} d={`M 28 -258 q ${Math.cos((a * Math.PI) / 180) * 60} ${Math.sin((a * Math.PI) / 180) * 40 - 30} ${Math.cos((a * Math.PI) / 180) * 120} ${Math.sin((a * Math.PI) / 180) * 70 + 30} q ${-Math.cos((a * Math.PI) / 180) * 50} -10 ${-Math.cos((a * Math.PI) / 180) * 120} ${-Math.sin((a * Math.PI) / 180) * 70 - 30} Z`} fill={i % 2 ? "#3f8a4a" : "#4f9a56"} strokeWidth={3} />
    ))}
  </g>
);
const Willow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -12 0 Q -6 -90 -2 -170 L 10 -170 Q 10 -90 14 0 Z" fill="#7a5a3a" />
    <path d="M -120 -60 Q -110 -220 4 -230 Q 118 -220 124 -60 Q 90 -120 60 -70 Q 30 -130 4 -70 Q -26 -130 -60 -70 Q -90 -120 -120 -60 Z" fill="#7fa65a" />
    {[-90, -50, -10, 30, 70, 100].map((lx) => (
      <path key={lx} d={`M ${lx} -150 Q ${lx + 6} -100 ${lx - 2} -40`} fill="none" stroke="#5f8a44" strokeWidth={3} />
    ))}
  </g>
);
const StoneHouse: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <rect x={-70} y={-100} width={140} height={100} fill="#e8dcc0" />
    <rect x={-76} y={-108} width={152} height={12} fill="#d9c9a4" strokeWidth={3} />
    <path d="M -18 0 L -18 -46 Q 0 -66 18 -46 L 18 0 Z" fill="#6b4a2b" />
    <rect x={-52} y={-78} width={22} height={22} fill="#5a7a9a" strokeWidth={3} />
    <rect x={30} y={-78} width={22} height={22} fill="#5a7a9a" strokeWidth={3} />
  </g>
);
const Tent: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <path d="M -110 0 L -60 -110 L 70 -110 L 120 0 Z" fill="#f2ecdc" />
    <path d="M -60 -110 L -20 0 M 70 -110 L 40 0" fill="none" strokeWidth={3} />
    <path d="M -10 0 L 10 -70 L 30 0 Z" fill="#8a7a5a" strokeWidth={3} />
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
    case "lectern": // a speaker's lectern (draw it in `front` so it hides the speaker's legs)
      return (
        <g transform={`translate(${p.x} ${p.y}) scale(${p.s ?? 1})`} {...st}>
          <path d="M -130 0 L -110 -190 L 110 -190 L 130 0 Z" fill="#7a5232" strokeWidth={4} />
          <rect x={-140} y={-210} width={280} height={26} rx={4} fill="#5a3a22" strokeWidth={4} />
          <path d="M -80 -150 L 80 -150" stroke="#9a7048" strokeWidth={5} />
        </g>
      );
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
    case "elephant": { // Indian war / royal elephant, side view, slow sway; c = colour of the saddle cloth (none if "none")
      const sw = Math.sin(c.sec * 1.6) * 4;
      return T(
        <g {...st}>
          {[-90, -40, 60, 105].map((lx, i) => (
            <path key={lx} d={`M ${lx} -150 L ${lx + (i % 2 ? sw : -sw)} -4 L ${lx + 34 + (i % 2 ? sw : -sw)} -4 L ${lx + 34} -150 Z`} fill="#8c8f96" />
          ))}
          <ellipse cx={0} cy={-210} rx={170} ry={110} fill="#9a9da4" />
          <path d="M -168 -230 Q -196 -200 -186 -150" fill="none" stroke="#8c8f96" strokeWidth={10} />
          <circle cx={150} cy={-260} r={78} fill="#9a9da4" />
          <path d={`M 196 -230 Q 250 -170 ${236 + sw} -70 Q ${232 + sw} -46 ${214 + sw} -56 Q 220 -150 186 -200 Z`} fill="#9a9da4" />
          <path d="M 110 -310 Q 60 -300 64 -230 Q 78 -186 120 -200 Q 130 -260 110 -310 Z" fill="#8c8f96" />
          <path d="M 190 -210 Q 226 -196 236 -170" fill="none" stroke="#fbfbf6" strokeWidth={10} />
          <circle cx={172} cy={-280} r={6} fill={INK} />
          {p.c !== "none" && <path d="M -90 -310 Q 0 -330 90 -310 L 96 -200 Q 0 -186 -96 -200 Z" fill={p.c ?? P.crimson} strokeWidth={3} />}
          {p.c !== "none" && <path d="M -96 -206 Q 0 -192 96 -206" fill="none" stroke={P.gold} strokeWidth={6} />}
        </g>,
      );
    }
    case "charkha": // Gandhi's spinning wheel: a spoked wheel on a low wooden frame, the spindle and thread
      return T(
        <g {...st}>
          <rect x={-120} y={-20} width={240} height={20} fill="#8a5a32" />
          <line x1={-60} y1={-20} x2={-60} y2={-120} strokeWidth={8} />
          <g transform={`translate(-60 -120) rotate(${(c.sec * 60) % 360})`}>
            <circle r={78} fill="none" strokeWidth={6} />
            {[0, 30, 60, 90, 120, 150].map((a) => (
              <line key={a} x1={-78 * Math.cos((a * Math.PI) / 180)} y1={-78 * Math.sin((a * Math.PI) / 180)} x2={78 * Math.cos((a * Math.PI) / 180)} y2={78 * Math.sin((a * Math.PI) / 180)} strokeWidth={3} />
            ))}
          </g>
          <rect x={60} y={-60} width={50} height={40} fill="#a8794a" />
          <path d="M -60 -198 Q 40 -150 86 -60" fill="none" stroke="#fbfbf6" strokeWidth={2} />
        </g>,
      );
    case "ship": // a three-masted sailing ship (East Indiaman / trading ship) rocking on the swell; c = sail colour
      return T(
        <g {...st} transform={`rotate(${Math.sin(c.sec * 1.2) * 2})`}>
          <path d="M -260 -60 L 260 -60 L 220 30 Q 0 50 -230 30 Z" fill="#6b4226" />
          <path d="M -260 -60 L 260 -60" strokeWidth={5} />
          {[-180, -100, -20, 60, 140].map((x) => (
            <rect key={x} x={x} y={-42} width={26} height={18} fill="#2a1d12" strokeWidth={2} />
          ))}
          {[-150, 10, 170].map((mx, i) => (
            <g key={mx}>
              <line x1={mx} y1={-60} x2={mx} y2={i === 1 ? -420 : -360} strokeWidth={7} />
              {[0, 1].map((k) => (
                <path key={k} d={`M ${mx - 80 + k * 10} ${(i === 1 ? -400 : -340) + k * 140} L ${mx + 80 - k * 10} ${(i === 1 ? -400 : -340) + k * 140} Q ${mx + 92 + 6 * Math.sin(c.sec)} ${(i === 1 ? -340 : -280) + k * 140} ${mx + 80 - k * 10} ${(i === 1 ? -280 : -220) + k * 120} L ${mx - 80 + k * 10} ${(i === 1 ? -280 : -220) + k * 120} Z`} fill={p.c ?? "#fbfbf6"} strokeWidth={3} />
              ))}
            </g>
          ))}
          <path d={`M 10 -420 l 0 -30 l ${40 + 6 * Math.sin(c.sec * 3)} 12 Z`} fill={P.crimson} strokeWidth={2} />
        </g>,
      );
    case "bison": // American bison, side view, head low, slow graze
      return T(
        <g {...st} transform={`rotate(${Math.sin(c.sec * 0.8 + p.x) * 1.2})`}>
          <path d="M -150 -40 Q -160 -150 -60 -170 Q 40 -190 90 -130 Q 130 -110 140 -60 L 130 -20 Q 60 -10 -20 -20 Q -120 -10 -150 -40 Z" fill="#5a3b22" />
          <path d="M -60 -170 Q -20 -200 40 -180 Q 70 -170 90 -130" fill="#4a2f1a" />
          <path d="M 120 -110 Q 190 -100 200 -40 Q 196 -10 170 -10 Q 150 -20 140 -60 Z" fill="#3e2716" />
          <path d="M 178 -96 q 14 -14 4 -26" fill="none" strokeWidth={5} />
          <circle cx={176} cy={-62} r={4} fill={INK} />
          {[-120, -70, 60, 110].map((x) => (
            <path key={x} d={`M ${x} -24 L ${x - 6} 40 L ${x + 14} 40 L ${x + 14} -24 Z`} fill="#3e2716" />
          ))}
          <path d="M -150 -60 q -26 10 -24 40" fill="none" strokeWidth={4} />
        </g>,
      );
    case "wagon": // covered wagon (prairie schooner) with an ox; slow roll
      return T(
        <g {...st}>
          <path d="M -200 -60 L 150 -60 L 170 -10 L -220 -10 Z" fill="#8a5a32" />
          <path d="M -190 -60 Q -200 -230 -120 -230 L 100 -230 Q 170 -230 150 -60 Z" fill={p.c ?? "#f4efe2"} />
          {[-110, -30, 50].map((x) => (
            <path key={x} d={`M ${x} -60 Q ${x - 10} -150 ${x} -230`} fill="none" strokeWidth={3} />
          ))}
          {[-150, 110].map((x) => (
            <g key={x} transform={`translate(${x} 10) rotate(${(c.sec * 40) % 360})`}>
              <circle r={50} fill="none" strokeWidth={7} />
              {[0, 45, 90, 135].map((a) => (
                <line key={a} x1={-50 * Math.cos((a * Math.PI) / 180)} y1={-50 * Math.sin((a * Math.PI) / 180)} x2={50 * Math.cos((a * Math.PI) / 180)} y2={50 * Math.sin((a * Math.PI) / 180)} strokeWidth={4} />
              ))}
            </g>
          ))}
          <line x1={170} y1={-30} x2={260} y2={-50} strokeWidth={5} />
          <path d="M 250 -110 Q 330 -130 400 -100 Q 420 -60 400 -40 L 260 -40 Z" fill="#a0784e" />
          <path d="M 400 -110 Q 440 -100 450 -70 L 420 -60 Z" fill="#8a6440" />
          {[270, 310, 370, 395].map((x) => (
            <line key={x} x1={x} y1={-40} x2={x} y2={40} strokeWidth={8} />
          ))}
        </g>,
      );
    case "durham": // a long flat-bottomed Durham boat with oars and poles (the Delaware crossing), rocking slowly
      return T(
        <g {...st} transform={`rotate(${Math.sin(c.sec * 1.4 + p.x) * 1.5})`}>
          <path d="M -300 -40 L 300 -40 L 260 20 L -260 20 Z" fill="#5a3b22" />
          <path d="M -300 -40 L 300 -40" strokeWidth={6} />
          {[-200, -60, 80, 220].map((x, i) => (
            <line key={x} x1={x} y1={-30} x2={x - 60 + 20 * Math.sin(c.sec * 2 + i)} y2={60} strokeWidth={6} />
          ))}
        </g>,
      );
    case "post": // a tall wooden post (Cahokia's red cedar "woodhenge"); c = wood colour
      return T(
        <g {...st}>
          <path d="M -16 0 L -13 -420 Q 0 -432 13 -420 L 16 0 Z" fill={p.c ?? "#a0522d"} />
          <path d="M -6 -400 L -4 -40" stroke="rgba(0,0,0,0.25)" strokeWidth={4} />
        </g>,
      );
    case "car": // a simple period car (black Model T style by default; c = body colour for later cars)
      return T(
        <g {...st}>
          <path d="M -170 -30 L -170 -80 L -60 -80 L -40 -150 L 70 -150 L 90 -80 L 170 -70 L 175 -30 Z" fill={p.c ?? "#1f1f24"} />
          <path d="M -30 -140 L 60 -140 L 76 -88 L -46 -88 Z" fill="#cfe6f5" strokeWidth={3} />
          {[-110, 110].map((x) => (
            <g key={x}>
              <circle cx={x} cy={-20} r={40} fill="#2a2a2a" />
              <circle cx={x} cy={-20} r={16} fill="#bdbdbd" />
            </g>
          ))}
          <circle cx={168} cy={-60} r={10} fill="#fff3b0" />
        </g>,
      );
    case "flagUS": // the Stars and Stripes on a pole (simplified: stripes + a canton of stars), waving
      return T(
        <g {...st}>
          <line x1={0} y1={0} x2={0} y2={-420} strokeWidth={7} />
          <g transform={`translate(4 -410) skewY(${Math.sin(c.sec * 2.2) * 3})`}>
            {Array.from({ length: 13 }, (_, i) => (
              <rect key={i} x={0} y={i * 14} width={260} height={14} fill={i % 2 ? "#ffffff" : "#c8282e"} stroke="none" />
            ))}
            <rect x={0} y={0} width={112} height={98} fill="#22356f" stroke="none" />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={14 + (i % 4) * 28} cy={16 + Math.floor(i / 4) * 32} r={5} fill="#ffffff" stroke="none" />
            ))}
            <rect x={0} y={0} width={260} height={182} fill="none" strokeWidth={3} />
          </g>
        </g>,
      );
    case "pillar": // a polished stone pillar of the Maurya kind: tall shaft, bell capital, a seated lion on top
      return T(
        <g {...st}>
          <path d="M -26 0 L -20 -560 L 20 -560 L 26 0 Z" fill="#e6dccb" />
          <path d="M -40 -560 Q 0 -620 40 -560 Z" fill="#d9ccb4" />
          <rect x={-44} y={-596} width={88} height={20} fill="#cfc0a4" />
          <path d="M -36 -596 L -36 -650 Q -20 -690 10 -680 Q 40 -676 40 -640 L 40 -596 Z" fill="#d9ccb4" />
          <circle cx={18} cy={-656} r={18} fill="#d9ccb4" />
          <path d="M 6 -668 L 0 -680 M 20 -674 L 24 -688" strokeWidth={3} />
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
    // ---------------- 03 Israel
    case "tel": // Megiddo: a flat-topped mound with Bronze Age walls and gate over the green Jezreel valley; Carmel left, Tabor right
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 560 Q 120 400 520 450 Q 700 470 860 540 L 860 620 L -200 620 Z" fill={tint === "night" ? "#3a4a68" : "#86a6b6"} {...st} strokeWidth={3} />
          <path d="M 1360 580 Q 1560 330 1780 580 Z" fill={tint === "night" ? "#3e5068" : "#93b2a6"} {...st} strokeWidth={3} />
          <rect x={-200} y={560} width={2320} height={760} fill={tint === "night" ? "#3f5a3a" : "#b5cd78"} />
          {Array.from({ length: 9 }, (_, i) => (
            <path
              key={i}
              d={`M ${700 + i * 160} 580 L ${780 + i * 160} 580 L ${700 + i * 260} 760 L ${560 + i * 260} 760 Z`}
              fill={["#a6c466", "#d7c47c", "#8fb85e", "#c9b06a"][i % 4]}
              {...st}
              strokeWidth={2}
            />
          ))}
          <path d="M 560 760 L 2120 760" stroke={INK} strokeWidth={2} />
          <path d="M -200 1300 L -200 700 Q -80 610 120 590 L 620 580 Q 820 590 920 690 Q 1000 800 1040 1300 Z" fill="#c9a66a" {...st} strokeWidth={4} />
          <path d="M -60 640 Q 260 600 820 640" fill="none" stroke="#a8864e" strokeWidth={5} />
          {/* city wall on top of the tel, with a gate between two towers */}
          <g {...st}>
            <rect x={-40} y={500} width={820} height={96} fill="#d9c49a" />
            {Array.from({ length: 17 }, (_, i) => (
              <rect key={i} x={-40 + i * 50} y={482} width={28} height={20} fill="#d9c49a" strokeWidth={3} />
            ))}
            <rect x={300} y={430} width={80} height={166} fill="#cfb88a" />
            <rect x={440} y={430} width={80} height={166} fill="#cfb88a" />
            <rect x={380} y={500} width={60} height={96} fill="#5a4030" />
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1={-40} y1={516 + i * 14} x2={780} y2={516 + i * 14} stroke="#b9a274" strokeWidth={2} />
            ))}
          </g>
          <path d="M 1000 1300 Q 1400 760 2120 760 L 2120 1300 Z" fill={tint === "night" ? "#3a5034" : "#a9c46c"} {...st} strokeWidth={4} />
          <Olive x={1830} y={1000} s={0.9} />
        </>
      );
    case "jerusalem": // the Old City: Suleiman's walls, the Jaffa Gate tower, the citadel minaret, the Dome of the Rock above
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 520 Q 400 380 1000 430 Q 1500 470 2120 400 L 2120 640 L -200 640 Z" fill={tint === "night" ? "#4a4a5a" : "#b9b48a"} {...st} strokeWidth={3} />
          {Array.from({ length: 14 }, (_, i) => (
            <circle key={i} cx={40 + i * 150} cy={470 - Math.sin(i / 2) * 20} r={16} fill={tint === "night" ? "#3a4a3a" : "#7f9a5a"} {...st} strokeWidth={2} />
          ))}
          {/* the Dome of the Rock: octagon with blue tiles, a tiled drum, the golden dome, a crescent finial */}
          <g {...st} transform="translate(0 66)">
            <rect x={740} y={490} width={520} height={34} fill="#e8dcc0" />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} d={`M ${752 + i * 62} 524 L ${752 + i * 62} 504 Q ${783 + i * 62} 486 ${814 + i * 62} 504 L ${814 + i * 62} 524`} fill="none" strokeWidth={2.5} />
            ))}
            <path d="M 800 490 L 800 340 L 880 320 L 1120 320 L 1200 340 L 1200 490 Z" fill="#2f6fb5" />
            <path d="M 880 320 L 880 490 M 1120 320 L 1120 490" strokeWidth={3} />
            <rect x={800} y={340} width={400} height={26} fill="#f4efe2" strokeWidth={3} />
            {Array.from({ length: 12 }, (_, i) => (
              <circle key={i} cx={815 + i * 33} cy={420} r={7} fill="#7fd0e0" strokeWidth={2} />
            ))}
            <rect x={900} y={262} width={200} height={60} fill="#2f6fb5" />
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={914 + i * 30} y={276} width={14} height={30} rx={7} fill="#f4efe2" strokeWidth={2} />
            ))}
            <path d="M 892 268 Q 888 120 1000 104 Q 1112 120 1108 268 Z" fill={P.gold} />
            <path d="M 940 230 Q 944 150 1000 130" fill="none" stroke={P.goldLight} strokeWidth={9} />
            <line x1={1000} y1={104} x2={1000} y2={62} strokeWidth={4} />
            <path d="M 990 58 A 13 13 0 1 0 1012 66 A 10 10 0 1 1 990 58 Z" fill={P.gold} strokeWidth={2} />
          </g>
          {/* al-Aqsa's grey dome to the south (right) */}
          <g {...st}>
            <rect x={1420} y={430} width={300} height={100} fill="#e2d6b8" />
            <path d="M 1500 432 Q 1500 360 1560 352 Q 1620 360 1620 432 Z" fill="#9aa4ae" />
          </g>
          {[640, 1330, 1780].map((x) => (
            <Cypress key={x} x={x} y={600} s={0.9} />
          ))}
          {/* the citadel ("Tower of David") minaret behind the wall */}
          <g {...st}>
            <rect x={200} y={300} width={70} height={300} fill="#dcc79a" />
            <rect x={186} y={300} width={98} height={18} fill="#cdb685" />
            <rect x={210} y={250} width={50} height={52} fill="#dcc79a" />
            <path d="M 210 252 Q 235 210 260 252 Z" fill="#9aa4ae" />
          </g>
          {/* Suleiman's wall with pointed merlons and the Jaffa Gate tower */}
          <g {...st}>
            <rect x={-200} y={590} width={2320} height={170} fill="#dcc79a" strokeWidth={4} />
            {Array.from({ length: 47 }, (_, i) => (
              <path key={i} d={`M ${-200 + i * 50} 590 L ${-200 + i * 50} 566 Q ${-187 + i * 50} 552 ${-174 + i * 50} 566 L ${-174 + i * 50} 590`} fill="#dcc79a" strokeWidth={3} />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <line key={i} x1={-200} y1={612 + i * 22} x2={2120} y2={612 + i * 22} stroke="#c4ae7e" strokeWidth={2} />
            ))}
            <rect x={340} y={500} width={220} height={260} fill="#d4bd8c" strokeWidth={4} />
            <path d="M 400 760 L 400 660 Q 450 610 500 660 L 500 760 Z" fill="#5a4030" />
            {Array.from({ length: 5 }, (_, i) => (
              <path key={i} d={`M ${342 + i * 44} 500 L ${342 + i * 44} 480 Q ${358 + i * 44} 468 ${374 + i * 44} 480 L ${374 + i * 44} 500`} fill="#d4bd8c" strokeWidth={3} />
            ))}
          </g>
          <path d="M -200 760 L 2120 760 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#6a6458" : "#d8c9a4"} {...st} strokeWidth={4} />
          {Array.from({ length: 24 }, (_, i) => (
            <line key={i} x1={-200 + i * 100} y1={770} x2={-300 + i * 110} y2={1100} stroke="#c6b58e" strokeWidth={3} />
          ))}
        </>
      );
    case "temple": // Herod's Temple on its great platform (porticoes, gold-topped sanctuary), the city below
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 500 Q 500 400 1100 440 Q 1600 470 2120 420 L 2120 640 L -200 640 Z" fill="#b9b48a" {...st} strokeWidth={3} />
          <g {...st}>
            {/* the platform wall of huge stones */}
            <rect x={160} y={520} width={1600} height={200} fill="#e2d2aa" strokeWidth={4} />
            {Array.from({ length: 5 }, (_, r) =>
              Array.from({ length: 12 }, (_, k) => {
                const x0 = 160 + k * 133 + (r % 2) * 66;
                const w = Math.min(133, 1760 - x0);
                return w > 0 ? <rect key={`${r}${k}`} x={x0} y={520 + r * 40} width={w} height={40} fill="none" stroke="#c7b48a" strokeWidth={2.5} /> : null;
              }),
            )}
            {/* porticoes (colonnades) along the edge */}
            <rect x={160} y={440} width={1600} height={22} fill="#f4efe2" />
            {Array.from({ length: 33 }, (_, i) => (
              <rect key={i} x={172 + i * 48} y={462} width={14} height={58} fill="#f4efe2" strokeWidth={2.5} />
            ))}
            {/* the sanctuary */}
            <rect x={740} y={300} width={440} height={220} fill="#f7f3e8" />
            <rect x={850} y={130} width={220} height={390} fill="#fbfbf6" />
            <rect x={850} y={130} width={220} height={20} fill={P.gold} />
            {Array.from({ length: 9 }, (_, i) => (
              <line key={i} x1={858 + i * 26} y1={130} x2={858 + i * 26} y2={112} stroke={P.goldDeep} strokeWidth={4} />
            ))}
            <rect x={740} y={300} width={440} height={14} fill={P.gold} strokeWidth={3} />
            <path d="M 915 520 L 915 260 L 1005 260 L 1005 520 Z" fill="#5a4030" />
            <path d="M 925 270 Q 960 300 995 270" fill="none" stroke={P.gold} strokeWidth={6} />
          </g>
          <path d="M -200 760 Q 960 720 2120 760 L 2120 1300 L -200 1300 Z" fill="#d8c9a4" {...st} strokeWidth={4} />
          <StoneHouse x={90} y={800} s={0.9} />
          <StoneHouse x={1830} y={800} s={0.9} />
        </>
      );
    case "hills": // the hill country: terraces, olive trees, a village of flat-roofed stone houses
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 560 Q 300 360 900 460 Q 1400 520 2120 380 L 2120 700 L -200 700 Z" fill={tint === "night" ? "#4a5040" : "#c3b67c"} {...st} strokeWidth={3} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M -200 ${600 + k * 26} Q 300 ${420 + k * 30} 900 ${520 + k * 24} Q 1400 ${580 + k * 22} 2120 ${440 + k * 30}`} fill="none" stroke="#a89a62" strokeWidth={3} />
          ))}
          <StoneHouse x={1180} y={520} s={0.7} />
          <StoneHouse x={1300} y={510} s={0.8} />
          <StoneHouse x={1430} y={500} s={0.65} />
          <StoneHouse x={1540} y={490} s={0.75} />
          {[200, 520, 820].map((x, i) => (
            <Olive key={x} x={x} y={560 + i * 10} s={0.55} />
          ))}
          <path d="M -200 700 Q 960 640 2120 700 L 2120 1300 L -200 1300 Z" fill={GROUND[tint] === "#9cc56a" ? "#c9b57a" : GROUND[tint]} {...st} strokeWidth={4} />
          {[0, 1].map((k) => (
            <path key={k} d={`M -200 ${790 + k * 90} Q 960 ${740 + k * 90} 2120 ${790 + k * 90}`} fill="none" stroke="#a8955c" strokeWidth={4} />
          ))}
          <Olive x={1700} y={960} s={1.15} />
          <Olive x={160} y={980} s={1.0} />
        </>
      );
    case "desert": // the Judean desert: Masada's flat rock, the Dead Sea and the hills of Moab, caves in the cliff
      return (
        <>
          <path d="M -200 470 Q 400 400 1000 440 Q 1600 420 2120 450 L 2120 560 L -200 560 Z" fill={tint === "night" ? "#4a3a5a" : "#c9a0aa"} {...st} strokeWidth={3} />
          <rect x={-200} y={540} width={2320} height={50} fill={tint === "night" ? "#2a4a6a" : "#58a8cc"} {...st} strokeWidth={3} />
          <path d="M 1080 720 L 1170 430 Q 1360 404 1560 412 L 1660 720 Z" fill="#c08a5a" {...st} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M ${1150 - k * 10} ${480 + k * 50} Q 1370 ${470 + k * 50} ${1590 + k * 14} ${480 + k * 50}`} fill="none" stroke="#a87048" strokeWidth={3} />
          ))}
          <path d="M 1180 430 L 1200 410 L 1250 410 L 1260 428" fill="#d9b48a" {...st} strokeWidth={2.5} />
          <path d="M -200 260 Q 160 290 420 360 Q 560 430 640 720 L -200 720 Z" fill="#cfa772" {...st} strokeWidth={4} />
          {[[120, 420], [300, 470], [200, 560]].map(([x, y]) => (
            <ellipse key={`${x}${y}`} cx={x} cy={y} rx={34} ry={26} fill="#3a2a1e" {...st} strokeWidth={3} />
          ))}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -200 ${330 + k * 90} Q 200 ${350 + k * 90} ${470 + k * 30} ${420 + k * 100}`} fill="none" stroke="#b08a56" strokeWidth={3} />
          ))}
          <path d="M -200 720 Q 960 680 2120 720 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#7a6a52" : "#e3c48e"} {...st} strokeWidth={4} />
          {Array.from({ length: 10 }, (_, i) => (
            <path key={i} d={`M ${-100 + i * 230} ${820 + (i % 3) * 70} q 30 -10 60 0`} fill="none" stroke="#c9a46a" strokeWidth={3} />
          ))}
        </>
      );
    case "coast": // Acre: thick sea walls with round bastions, a green dome and a slim minaret, the harbour, palms
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={520} width={2320} height={800} fill={tint === "night" ? "#1f3f66" : "#3f8fd0"} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M ${-100 + i * 190 + ((c.sec * 24) % 60)} ${560 + (i % 3) * 30} q 22 -9 44 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
          {spec.bare ? (
            <path d="M -200 690 Q 600 660 1300 720 Q 1600 750 2120 770 L 2120 1300 L -200 1300 Z" fill="#ecd9a6" {...st} strokeWidth={4} />
          ) : (
          <g {...st}>
            <path d="M -200 600 L 1200 600 L 1200 520 L -200 520 Z" fill="#e2d2aa" />
            <StoneHouse x={60} y={530} s={0.75} />
            <StoneHouse x={330} y={524} s={0.85} />
            <StoneHouse x={880} y={528} s={0.7} />
            <rect x={600} y={330} width={20} height={200} fill="#f4efe2" />
            <path d="M 596 330 L 610 290 L 624 330 Z" fill="#9aa4ae" />
            <rect x={592} y={400} width={36} height={10} fill="#f4efe2" strokeWidth={2.5} />
            <rect x={650} y={430} width={180} height={100} fill="#f4efe2" />
            <path d="M 660 432 Q 660 340 740 332 Q 820 340 820 432 Z" fill="#3f9a6a" />
            <path d="M -200 600 L 1260 600 Q 1340 640 1360 760 L -200 760 Z" fill="#d6c08e" strokeWidth={4} />
            {Array.from({ length: 6 }, (_, i) => (
              <line key={i} x1={-200} y1={622 + i * 22} x2={1300 + i * 10} y2={622 + i * 22} stroke="#bfa877" strokeWidth={2} />
            ))}
            {[300, 900].map((bx) => (
              <g key={bx}>
                <rect x={bx - 70} y={560} width={140} height={200} rx={20} fill="#cdb685" strokeWidth={4} />
                {Array.from({ length: 4 }, (_, i) => (
                  <rect key={i} x={bx - 68 + i * 36} y={544} width={24} height={20} fill="#cdb685" strokeWidth={3} />
                ))}
              </g>
            ))}
          </g>
          )}
          <Palm x={1500} y={760} s={1.0} />
          <Palm x={1720} y={790} s={0.85} />
          <path d="M -200 760 L 1360 760 Q 1600 800 2120 820 L 2120 1300 L -200 1300 Z" fill="#e6d3a0" {...st} strokeWidth={4} />
        </>
      );
    case "babylon": // Babylon: the blue Ishtar Gate with rows of gold animals, palms, the river with willows
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={560} width={2320} height={760} fill="#e3c88e" />
          <g {...st}>
            {[600, 1140].map((tx) => (
              <g key={tx}>
                <rect x={tx} y={170} width={180} height={470} fill="#2a5db0" strokeWidth={4} />
                {Array.from({ length: 4 }, (_, i) => (
                  <path key={i} d={`M ${tx + i * 45} 170 L ${tx + i * 45} 140 L ${tx + 12 + i * 45} 140 L ${tx + 12 + i * 45} 125 L ${tx + 33 + i * 45} 125 L ${tx + 33 + i * 45} 140 L ${tx + 45 + i * 45} 140 L ${tx + 45 + i * 45} 170`} fill="#2a5db0" strokeWidth={3} />
                ))}
              </g>
            ))}
            <rect x={780} y={260} width={360} height={380} fill="#2f66bd" strokeWidth={4} />
            <path d="M 870 640 L 870 450 Q 960 360 1050 450 L 1050 640 Z" fill="#3a2a1e" />
            {Array.from({ length: 12 }, (_, r) => (
              <line key={r} x1={600} y1={190 + r * 38} x2={1320} y2={190 + r * 38} stroke="#244f98" strokeWidth={2} />
            ))}
            {[230, 330].map((ry) =>
              [618, 700, 800, 880, 980, 1060, 1160, 1240].map((ax, i) => (
                <g key={`${ry}${i}`} transform={`translate(${ax} ${ry})`}>
                  <path d="M 0 0 q 18 -10 36 0 l 6 -8 l 4 10 l -6 4 l 0 14 l -6 0 l 0 -10 l -24 0 l 0 10 l -6 0 l 0 -14 Z" fill={P.gold} strokeWidth={2} />
                </g>
              )),
            )}
            <rect x={780} y={250} width={360} height={14} fill="#f4efe2" strokeWidth={2.5} />
          </g>
          <Palm x={340} y={640} s={0.95} />
          <Palm x={1580} y={650} s={1.05} />
          <path d="M -200 860 Q 900 800 2120 870 L 2120 1060 Q 900 990 -200 1050 Z" fill="#4f9fd8" {...st} strokeWidth={4} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${300 + i * 520 + ((c.sec * 30) % 60)} ${920 + (i % 2) * 30} q 20 -8 40 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
          <Willow x={140} y={880} s={1.0} />
          <Willow x={1820} y={890} s={0.9} />
        </>
      );
    case "dunes": // the sand dunes north of Jaffa, 1909: sea on the left, old Jaffa on its hill in the distance
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={540} width={2320} height={140} fill="#3f8fd0" />
          <g {...st} strokeWidth={2.5}>
            <path d="M -200 560 Q -60 470 120 500 Q 220 520 260 560 Z" fill="#cdb685" />
            <rect x={-40} y={470} width={40} height={50} fill="#e8dcc0" />
            <rect x={40} y={440} width={14} height={70} fill="#f4efe2" />
            <rect x={110} y={480} width={50} height={36} fill="#e8dcc0" />
          </g>
          <path d="M -200 640 Q 300 560 800 610 Q 1300 660 2120 560 L 2120 1300 L -200 1300 Z" fill="#ecd9a6" {...st} strokeWidth={4} />
          <path d="M -200 820 Q 500 700 1100 790 Q 1600 860 2120 760 L 2120 1300 L -200 1300 Z" fill="#f2e2b4" {...st} strokeWidth={4} />
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={`M ${-120 + i * 160} ${700 + (i % 4) * 60} q 40 -12 80 0`} fill="none" stroke="#d8c08a" strokeWidth={3} />
          ))}
          {[[700, 760], [980, 790], [1260, 770], [1540, 800]].map(([x, y]) => (
            <line key={x} x1={x} y1={y} x2={x} y2={y - 46} stroke="#6b4426" strokeWidth={6} />
          ))}
        </>
      );
    case "camp": // a refugee camp of 1948–49: rows of canvas tents on a dry hillside, washing lines
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 520 Q 500 420 1100 470 Q 1600 500 2120 430 L 2120 640 L -200 640 Z" fill="#b8a678" {...st} strokeWidth={3} />
          <rect x={-200} y={600} width={2320} height={700} fill="#cdb98c" />
          {[0, 1, 2].map((row) =>
            Array.from({ length: 9 - row * 2 }, (_, i) => (
              <Tent key={`${row}${i}`} x={60 + i * (230 + row * 40) + row * 80} y={640 + row * 110} s={0.55 + row * 0.22} />
            )),
          )}
          <path d="M 300 880 Q 520 900 740 880" fill="none" stroke={INK} strokeWidth={2.5} />
          {[360, 430, 520, 610, 680].map((x, i) => (
            <rect key={x} x={x} y={886 + (i % 2) * 4} width={30} height={34} fill={["#dc3b33", "#fbfbf6", "#2552c4", "#f7bd2f", "#fbfbf6"][i]} {...st} strokeWidth={2} />
          ))}
          <path d="M -200 980 Q 960 940 2120 980 L 2120 1300 L -200 1300 Z" fill="#d8c69a" {...st} strokeWidth={4} />
        </>
      );
    case "assembly": // a 1947 world assembly hall: gold back wall, green rostrum, tiers of delegates' desks (no emblem)
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#3a4a6a" />
          <rect x={360} y={60} width={1200} height={620} fill="#d9b45a" {...st} strokeWidth={5} />
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={360 + i * 109} y1={60} x2={360 + i * 109} y2={680} stroke="#b8923e" strokeWidth={4} />
          ))}
          <rect x={760} y={260} width={400} height={420} fill="#2f6b4a" {...st} strokeWidth={4} />
          <rect x={800} y={300} width={320} height={60} fill="#3a7d58" {...st} strokeWidth={3} />
          <rect x={-200} y={60} width={560} height={620} fill="#2f3a56" {...st} strokeWidth={4} />
          <rect x={1560} y={60} width={560} height={620} fill="#2f3a56" {...st} strokeWidth={4} />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M -200 ${760 + k * 110} Q 960 ${700 + k * 110} 2120 ${760 + k * 110} L 2120 ${800 + k * 110} Q 960 ${740 + k * 110} -200 ${800 + k * 110} Z`} fill="#8a5a36" {...st} strokeWidth={3} />
          ))}
          <path d="M -200 680 L 2120 680 L 2120 760 Q 960 700 -200 760 Z" fill="#4a5a7a" {...st} strokeWidth={3} />
        </>
      );
    case "city": // Tel Aviv today: white Bauhaus blocks with round balconies, glass towers, palms, the beach promenade
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={600} width={500} height={700} fill="#3f8fd0" />
          <g {...st}>
            {[[520, 120, 150], [700, 200, 120], [1260, 80, 170], [1460, 160, 130], [1650, 240, 120]].map(([x, top, w]) => (
              <g key={x}>
                <rect x={x} y={top} width={w} height={640 - top} fill={tint === "night" ? "#2a3f66" : "#7fb2e0"} />
                {Array.from({ length: Math.floor((640 - top) / 40) }, (_, r) => (
                  <line key={r} x1={x} y1={top + 20 + r * 40} x2={x + w} y2={top + 20 + r * 40} stroke={tint === "night" ? "#ffe08a" : "#bfe0f7"} strokeWidth={3} />
                ))}
              </g>
            ))}
            {[[300, 430, 260], [860, 400, 330], [1800, 420, 300]].map(([x, top, w]) => (
              <g key={x}>
                <rect x={x} y={top} width={w} height={760 - top} fill="#fbfbf6" />
                {Array.from({ length: Math.floor((760 - top) / 70) }, (_, r) => (
                  <g key={r}>
                    <path d={`M ${x + 10} ${top + 40 + r * 70} L ${x + w - 60} ${top + 40 + r * 70} Q ${x + w - 10} ${top + 40 + r * 70} ${x + w - 10} ${top + 70 + r * 70} L ${x + 10} ${top + 70 + r * 70} Z`} fill="#eef1f3" strokeWidth={2.5} />
                    <rect x={x + 30} y={top + 14 + r * 70} width={w - 120} height={20} fill="#9ec8e8" strokeWidth={2} />
                  </g>
                ))}
              </g>
            ))}
          </g>
          <path d="M -200 760 L 2120 760 L 2120 1300 L -200 1300 Z" fill="#d6cbb6" {...st} strokeWidth={4} />
          <path d="M -200 860 L 2120 860" stroke="#bdb19a" strokeWidth={5} />
          <Palm x={200} y={790} s={0.9} />
          <Palm x={1180} y={790} s={0.95} />
          <Palm x={1700} y={800} s={0.85} />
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
    // ------------------------------------------------------------ 04 India (generic architecture of each era;
    // named landmarks — Taj Mahal, Qutb Minar, Brihadeeswara — are shown as real photos, never drawn)
    case "khyber": // the Khyber Pass: bare brown ridges on both sides, a dusty road winding up the valley, a small fort on a spur
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 420 L 200 300 L 520 380 L 860 260 L 1180 360 L 1500 250 L 1820 340 L 2120 300 L 2120 700 L -200 700 Z" fill={tint === "night" ? "#4a4058" : "#c2a888"} {...st} strokeWidth={3} />
          <path d="M -200 700 L 2120 700 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#6a5a44" : "#d8bf90"} {...st} strokeWidth={3} />
          <path d="M -200 1300 L -200 300 Q 120 160 360 330 Q 560 470 820 1300 Z" fill={tint === "night" ? "#5a4636" : "#a77c55"} {...st} strokeWidth={4} />
          <path d="M 1000 1300 Q 1240 520 1500 300 Q 1700 160 2120 260 L 2120 1300 Z" fill={tint === "night" ? "#54402f" : "#9a6f4a"} {...st} strokeWidth={4} />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M -200 ${420 + k * 110} Q 160 ${340 + k * 120} ${430 + k * 70} ${520 + k * 150}`} fill="none" stroke="#8a6440" strokeWidth={3} />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <path key={`r${k}`} d={`M 2120 ${380 + k * 120} Q 1720 ${330 + k * 120} ${1430 - k * 60} ${500 + k * 160}`} fill="none" stroke="#7d5a3a" strokeWidth={3} />
          ))}
          <path d="M 560 1300 Q 700 900 880 760 Q 1000 650 940 560 Q 900 500 980 440" fill="none" stroke="#f1e2c0" strokeWidth={60} strokeLinecap="round" />
          <path d="M 560 1300 Q 700 900 880 760 Q 1000 650 940 560 Q 900 500 980 440" fill="none" stroke="#d9c69c" strokeWidth={2} strokeDasharray="18 22" />
          <g {...st}>
            <rect x={1460} y={330} width={220} height={90} fill="#c9a77a" />
            {[1460, 1680].map((tx) => (
              <rect key={tx} x={tx - 26} y={300} width={52} height={120} rx={22} fill="#c09a6c" />
            ))}
            {Array.from({ length: 7 }, (_, i) => (
              <rect key={i} x={1466 + i * 30} y={316} width={18} height={16} fill="#c9a77a" strokeWidth={2.5} />
            ))}
            <rect x={1552} y={370} width={34} height={50} rx={16} fill="#3a2418" />
          </g>
          {[[300, 960], [1300, 900], [1700, 1000], [420, 760]].map(([x, y]) => (
            <path key={`${x}`} d={`M ${x - 24} ${y} q 10 -30 24 -8 q 14 -26 24 8 Z`} fill="#7d8a4a" {...st} strokeWidth={2.5} />
          ))}
        </>
      );
    case "indus": // an Indus city, c. 2500 BC: flat-roofed baked-brick houses on a grid, the citadel mound, a stepped bath, the river
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={440} width={2320} height={40} fill="#58a8cc" {...st} strokeWidth={3} />
          <path d="M -200 480 L 2120 480 L 2120 1300 L -200 1300 Z" fill="#d9b98a" {...st} strokeWidth={4} />
          <path d="M 1180 600 L 1260 430 L 1860 430 L 1960 600 Z" fill="#c4935e" {...st} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, i) => (
            <line key={i} x1={1230 - i * 8} y1={470 + i * 26} x2={1890 + i * 14} y2={470 + i * 26} stroke="#a87a48" strokeWidth={2.5} />
          ))}
          <g {...st}>
            {[[1320, 340, 160, 90], [1520, 360, 120, 70], [1680, 330, 150, 100]].map(([x, y, w, h]) => (
              <rect key={x} x={x} y={y} width={w} height={h} fill="#b8673a" />
            ))}
          </g>
          {[0, 1, 2].map((row) =>
            Array.from({ length: 5 }, (_, i) => {
              const x = -120 + i * 250 + row * 40;
              const y = 520 + row * 70;
              return (
                <g key={`${row}${i}`} {...st} strokeWidth={3}>
                  <rect x={x} y={y - 70} width={190} height={70} fill={row % 2 ? "#c47a46" : "#b8693c"} />
                  {[0, 1, 2].map((k) => (
                    <line key={k} x1={x} y1={y - 52 + k * 18} x2={x + 190} y2={y - 52 + k * 18} stroke="#934f2a" strokeWidth={1.5} />
                  ))}
                  <rect x={x + 80} y={y - 40} width={26} height={40} fill="#4a2a18" />
                  <rect x={x + 30} y={y - 58} width={20} height={14} fill="#4a2a18" strokeWidth={2} />
                </g>
              );
            }),
          )}
          <g {...st}>
            <rect x={1240} y={760} width={560} height={240} fill="#b8693c" strokeWidth={4} />
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={1240 + k * 30} y={760 + k * 22} width={560 - k * 60} height={240 - k * 44} fill={k === 3 ? "#5aa8cf" : "#c47a46"} strokeWidth={2.5} />
            ))}
            {[0, 1, 2].map((k) => (
              <path key={`w${k}`} d={`M ${1380 + k * 90 + ((c.sec * 14) % 30)} 900 q 14 -6 28 0`} stroke="#d6ecf7" strokeWidth={3} fill="none" />
            ))}
          </g>
          <path d="M -200 1040 L 2120 1040" stroke="#b9996a" strokeWidth={4} />
        </>
      );
    case "ghats": // a holy river town: stone steps (ghats) down to a wide river, temple towers with saffron flags, little boats
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <rect x={-200} y={430} width={2320} height={40} fill={tint === "dusk" ? "#e8c890" : "#e6d6a8"} {...st} strokeWidth={3} />
          <rect x={-200} y={470} width={2320} height={330} fill={tint === "night" ? "#24456a" : tint === "dusk" ? "#d98a4a" : "#5a9cc2"} />
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={`M ${-100 + i * 190 + ((c.sec * 18) % 60)} ${520 + (i % 4) * 60} q 22 -8 44 0`} stroke="#d9ecf7" strokeWidth={3} fill="none" opacity={0.8} />
          ))}
          {[[300, 540, 1], [1000, 520, -1], [1650, 545, 1]].map(([x, y, f], i) => (
            <g key={i} transform={`translate(${x + Math.sin(c.sec * 0.6 + i) * 20} ${y}) scale(${f} 1)`} {...st}>
              <path d="M -110 0 Q 0 30 110 0 L 90 24 Q 0 44 -90 24 Z" fill="#8a5a32" />
              <path d="M -30 0 L -20 -40 L 30 -40 L 36 0" fill="#e0a04a" strokeWidth={2.5} />
            </g>
          ))}
          <g {...st}>
            {Array.from({ length: 15 }, (_, k) => (
              <path key={k} d={`M -200 ${800 + k * 34} L 2120 ${800 + k * 34} L 2120 ${834 + k * 34} L -200 ${834 + k * 34} Z`} fill={k % 2 ? "#d8c49a" : "#cdb88c"} strokeWidth={2.5} />
            ))}
            {[[160, 1.0], [700, 1.25], [1300, 0.95], [1780, 1.1]].map(([x, sc], i) => (
              <g key={i} transform={`translate(${x} 800) scale(${sc})`}>
                <rect x={-80} y={-150} width={160} height={150} fill="#e9d4ae" />
                <path d="M -60 -150 Q -70 -300 0 -360 Q 70 -300 60 -150 Z" fill="#e6c48e" />
                {[0, 1, 2, 3].map((r) => (
                  <path key={r} d={`M ${-58 + r * 4} ${-180 - r * 40} Q 0 ${-190 - r * 44} ${58 - r * 4} ${-180 - r * 40}`} fill="none" stroke="#b8935e" strokeWidth={2.5} />
                ))}
                <line x1={0} y1={-360} x2={0} y2={-420} strokeWidth={4} />
                <path d={`M 0 -420 l ${36 + 5 * Math.sin(c.sec * 3 + i)} 10 l -36 10 Z`} fill="#f08a24" strokeWidth={2} />
                <rect x={-22} y={-90} width={44} height={90} rx={20} fill="#5a3a22" />
              </g>
            ))}
            {[460, 1020, 1540].map((x) => (
              <g key={x}>
                <line x1={x} y1={900} x2={x} y2={830} strokeWidth={4} />
                <path d={`M ${x - 70} 840 Q ${x} 780 ${x + 70} 840 Z`} fill={x === 1020 ? "#f2c94c" : "#e8e2cf"} />
              </g>
            ))}
          </g>
        </>
      );
    case "paddy": // a Ganges-plain village: thatched mud huts, a great banyan tree, rice paddies with water, palms
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 540 L 2120 540 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#2f4a30" : "#7fbf5a"} {...st} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, r) => (
            <path key={r} d={`M -200 ${600 + r * 70} L 2120 ${590 + r * 72}`} stroke="#a8d0e0" strokeWidth={10} opacity={0.6} />
          ))}
          {Array.from({ length: 50 }, (_, i) => (
            <path key={`s${i}`} d={`M ${(i * 157) % 2100 - 100} ${620 + ((i * 53) % 330)} l -5 -16 m 5 16 l 0 -20 m 0 20 l 6 -15`} stroke="#4f8f3a" strokeWidth={3} fill="none" />
          ))}
          <g {...st}>
            <path d="M 300 620 Q 260 480 290 420 L 340 420 Q 360 500 330 620 Z" fill="#6b4a2b" />
            {[[-80, 0], [0, -60], [80, 10], [-150, 60], [150, 60]].map(([dx, dy], i) => (
              <ellipse key={i} cx={310 + dx} cy={330 + dy} rx={160} ry={100} fill={i % 2 ? "#3f7a3a" : "#4a8a40"} />
            ))}
            {[200, 260, 360, 420].map((x) => (
              <line key={x} x1={x} y1={380} x2={x + 6} y2={600} stroke="#6b4a2b" strokeWidth={3} />
            ))}
            {[[1000, 560, 1], [1250, 580, 0.85], [1480, 556, 1.05]].map(([x, y, sc]) => (
              <g key={x} transform={`translate(${x} ${y}) scale(${sc})`}>
                <rect x={-90} y={-90} width={180} height={90} fill="#c99a6a" />
                <path d="M -120 -84 Q 0 -200 120 -84 Z" fill="#d9b25a" />
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M ${-100 + k * 20} -100 Q 0 ${-170 + k * 20} ${100 - k * 20} -100`} fill="none" stroke="#a8823a" strokeWidth={2.5} />
                ))}
                <rect x={-20} y={-60} width={40} height={60} rx={14} fill="#4a2a18" />
              </g>
            ))}
          </g>
          <Palm x={1760} y={600} s={1.0} />
          <Palm x={1900} y={640} s={0.85} />
        </>
      );
    case "mughal": // a Mughal garden: red sandstone arcade, a long water channel with fountains and cypresses, a white domed pavilion
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <g {...st}>
            <rect x={760} y={330} width={400} height={270} fill="#f6f1e6" />
            <path d="M 820 330 Q 820 160 960 130 Q 1100 160 1100 330 Z" fill="#f6f1e6" />
            <line x1={960} y1={130} x2={960} y2={90} strokeWidth={5} />
            <circle cx={960} cy={86} r={8} fill={P.gold} />
            {[790, 1130].map((x) => (
              <g key={x}>
                <rect x={x - 26} y={290} width={52} height={40} fill="#f6f1e6" />
                <path d={`M ${x - 30} 292 Q ${x} 240 ${x + 30} 292 Z`} fill="#f6f1e6" />
              </g>
            ))}
            <path d="M 900 600 L 900 470 Q 960 400 1020 470 L 1020 600 Z" fill="#3a3040" />
            {[810, 1070].map((x) => (
              <path key={x} d={`M ${x} 560 L ${x} 470 Q ${x + 20} 440 ${x + 40} 470 L ${x + 40} 560 Z`} fill="#3a3040" strokeWidth={3} />
            ))}
            <path d="M -200 600 L 640 600 L 640 380 L -200 380 Z" fill="#b5523a" />
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <path key={k} d={`M ${-160 + k * 130} 600 L ${-160 + k * 130} 480 Q ${-110 + k * 130} 420 ${-60 + k * 130} 480 L ${-60 + k * 130} 600 Z`} fill="#6a2a1e" strokeWidth={3} />
            ))}
            <rect x={-200} y={360} width={840} height={24} fill="#c4664a" />
            <path d="M 2120 600 L 1280 600 L 1280 400 L 2120 400 Z" fill="#b5523a" />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={`r${k}`} d={`M ${1320 + k * 160} 600 L ${1320 + k * 160} 490 Q ${1370 + k * 160} 430 ${1420 + k * 160} 490 L ${1420 + k * 160} 600 Z`} fill="#6a2a1e" strokeWidth={3} />
            ))}
          </g>
          <path d="M 900 600 L 1020 600 L 1300 1300 L 620 1300 Z" fill="#5aa8cf" {...st} strokeWidth={4} />
          {[0, 1, 2].map((k) => (
            <g key={k}>
              <line x1={960} y1={720 + k * 180} x2={960} y2={690 + k * 180 - 20 - 8 * Math.sin(c.sec * 6 + k)} stroke="#e6f4fb" strokeWidth={4} />
              <circle cx={960} cy={684 + k * 180 - 8 * Math.sin(c.sec * 6 + k)} r={6} fill="#e6f4fb" />
            </g>
          ))}
          {[[700, 700], [1220, 700]].map(([x, y]) => (
            <Cypress key={`${x}${y}`} x={x} y={y} s={1.1} />
          ))}
        </>
      );
    case "gopuram": // a South Indian stone temple: a tiered pyramid tower (vimana) with a dome on top, enclosure wall, coconut palms,
      // a temple tank in front; bare = Hampi (Vijayanagara): boulder hills instead of the tank
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          {spec.bare &&
            [[-60, 520, 260], [240, 470, 200], [1580, 500, 240], [1860, 470, 210], [1720, 380, 140]].map(([x, y, r], i) => (
              <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.72} fill={i % 2 ? "#c99a6a" : "#b9875a"} {...st} strokeWidth={4} />
            ))}
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#4a4a3a" : "#d8c49a"} {...st} strokeWidth={4} />
          <g {...st}>
            {Array.from({ length: 7 }, (_, k) => {
              const w = 420 - k * 50;
              const y = 600 - 70 - k * 56;
              return (
                <g key={k}>
                  <rect x={960 - w / 2} y={y} width={w} height={56} fill={k % 2 ? "#c9a67a" : "#bf9a6c"} />
                  {Array.from({ length: Math.max(2, 7 - k) }, (_, j) => (
                    <rect key={j} x={960 - w / 2 + 14 + j * ((w - 40) / Math.max(1, 6 - k))} y={y + 14} width={18} height={26} fill="#8a6a44" strokeWidth={2} />
                  ))}
                </g>
              );
            })}
            <rect x={760} y={530} width={400} height={70} fill="#c9a67a" />
            <path d="M 870 208 Q 960 120 1050 208 Z" fill="#bf9a6c" />
            <line x1={960} y1={140} x2={960} y2={96} strokeWidth={5} />
            <circle cx={960} cy={92} r={10} fill={P.gold} />
            <rect x={926} y={540} width={68} height={60} rx={10} fill="#3a2418" />
            <path d="M -200 640 L 620 640 L 620 580 L -200 580 Z" fill="#cdb084" />
            <path d="M 1300 640 L 2120 640 L 2120 580 L 1300 580 Z" fill="#cdb084" />
          </g>
          {!spec.bare && (
            <g {...st}>
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={560 + k * 24} y={780 + k * 18} width={800 - k * 48} height={220 - k * 36} fill={k === 3 ? "#5aa8cf" : "#c9b08a"} strokeWidth={3} />
              ))}
            </g>
          )}
          <Palm x={360} y={640} s={1.1} />
          <Palm x={1580} y={650} s={1.0} />
          <Palm x={1760} y={680} s={0.9} />
        </>
      );
    case "colony": // a colonial New England town street: clapboard and brick houses, a white church steeple, a cobbled street
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st}>
            <rect x={1380} y={250} width={130} height={330} fill="#fbfbf6" />
            <path d="M 1370 250 L 1445 80 L 1520 250 Z" fill="#fbfbf6" />
            <path d="M 1430 80 L 1445 20 L 1460 80 Z" fill="#d9d9d0" />
            <rect x={1420} y={300} width={50} height={70} rx={25} fill="#7a8fa8" />
            {[[-150, 330, 360, "#b8513f"], [230, 360, 330, "#e9dfc8"], [580, 320, 380, "#8a3f32"], [980, 350, 340, "#d7c9a8"], [1560, 340, 420, "#a8473a"]].map(([x, y, w, col], i) => (
              <g key={i}>
                <rect x={x as number} y={y as number} width={w as number} height={600 - (y as number)} fill={col as string} />
                <path d={`M ${(x as number) - 14} ${y} L ${(x as number) + (w as number) / 2} ${(y as number) - 90} L ${(x as number) + (w as number) + 14} ${y} Z`} fill="#4a3a32" />
                {[0, 1, 2].map((k) => (
                  <rect key={k} x={(x as number) + 40 + k * (((w as number) - 110) / 2)} y={(y as number) + 50} width={34} height={50} fill="#cfe2f0" strokeWidth={2.5} />
                ))}
                <rect x={(x as number) + (w as number) / 2 - 24} y={520} width={48} height={80} fill="#2a1d12" />
              </g>
            ))}
          </g>
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill={tint === "winter" ? "#e8eef3" : "#b9ab90"} {...st} strokeWidth={4} />
          {Array.from({ length: 30 }, (_, i) => (
            <ellipse key={i} cx={(i * 211) % 1920} cy={680 + ((i * 89) % 360)} rx={26} ry={10} fill="none" stroke="rgba(0,0,0,0.12)" strokeWidth={3} />
          ))}
        </>
      );
    case "icyriver": // a wide winter river filling the lower frame, far bank of snowy pines, ice floes drifting (the Delaware, 1776)
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <ForestLine tint="winter" y={470} />
          <path d="M -200 470 Q 960 450 2120 470 L 2120 540 L -200 540 Z" fill="#e8eef3" {...st} strokeWidth={4} />
          <path d="M -200 540 L 2120 540 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#2f4a6e" : "#7fb3d9"} {...st} strokeWidth={4} />
          {Array.from({ length: 14 }, (_, i) => {
            const x = ((i * 263 + c.sec * (20 + (i % 3) * 8)) % 2400) - 240;
            const y = 600 + ((i * 131) % 440);
            return <path key={i} d={`M ${x} ${y} l 60 -14 l 70 8 l 20 18 l -90 10 Z`} fill="#e8f1f7" {...st} strokeWidth={2.5} opacity={0.9} />;
          })}
          {tint === "night" &&
            Array.from({ length: 60 }, (_, i) => (
              <line key={`s${i}`} x1={(i * 173 + c.sec * 60) % 1920} y1={(i * 97 + c.sec * 240) % 1080} x2={(i * 173 + c.sec * 60) % 1920 - 6} y2={((i * 97 + c.sec * 240) % 1080) + 18} stroke="#dfe8f0" strokeWidth={2} opacity={0.6} />
            ))}
        </>
      );
    case "cotton": // cotton fields in rows to the horizon, a planter's big house far behind
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st}>
            <rect x={1300} y={330} width={420} height={200} fill="#f4efe2" />
            <path d="M 1280 330 L 1510 250 L 1740 330 Z" fill="#6a5a4a" />
            {Array.from({ length: 6 }, (_, i) => (
              <rect key={i} x={1318 + i * 72} y={330} width={14} height={200} fill="#fbfbf6" />
            ))}
            {[1280, 1740].map((x) => (
              <circle key={x} cx={x} cy={470} r={90} fill="#3f6b3a" />
            ))}
          </g>
          <path d="M -200 530 L 2120 530 L 2120 1300 L -200 1300 Z" fill="#8a7a4e" {...st} strokeWidth={4} />
          {Array.from({ length: 9 }, (_, r) => (
            <g key={r}>
              <path d={`M -200 ${560 + r * 60} L 2120 ${560 + r * 60}`} stroke="#5f7a3a" strokeWidth={10 + r * 3} />
              {Array.from({ length: 22 }, (_, i) => (
                <circle key={i} cx={-160 + i * 100 + (r % 2) * 50} cy={552 + r * 60} r={6 + r * 1.2} fill="#fbfbf6" stroke="none" />
              ))}
            </g>
          ))}
        </>
      );
    case "factory": // a Gilded Age mill town: brick factories with saw-tooth roofs and smoking chimneys
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={800} fill={tint === "night" ? "#2a2f45" : "#b9bcc0"} />
          <Clouds sec={c.sec} tint={tint === "day" ? "grey" : tint} />
          <g {...st}>
            {[260, 700, 1250, 1650].map((x, i) => (
              <g key={x}>
                <rect x={x - 30} y={140 - i * 10} width={60} height={460} fill="#8a3f32" />
                {[0, 1, 2].map((k) => (
                  <circle key={k} cx={x + 10 + k * 30 + ((c.sec * 20 + k * 30) % 60)} cy={110 - i * 10 - k * 50 - ((c.sec * 25) % 50)} r={30 + k * 12} fill="#d8d4cc" stroke="none" opacity={0.8 - k * 0.2} />
                ))}
              </g>
            ))}
            {[[-150, 380, 700], [520, 400, 640], [1120, 370, 900]].map(([x, y, w], i) => (
              <g key={i}>
                <rect x={x} y={y} width={w} height={600 - y} fill={i === 1 ? "#a24a38" : "#94402f"} />
                {Array.from({ length: Math.floor(w / 100) }, (_, k) => (
                  <path key={k} d={`M ${x + k * 100} ${y} L ${x + k * 100 + 100} ${y - 70} L ${x + k * 100 + 100} ${y} Z`} fill="#6a6a70" />
                ))}
                {Array.from({ length: Math.floor(w / 80) }, (_, k) => (
                  <rect key={`w${k}`} x={x + 24 + k * 80} y={y + 60} width={40} height={70} fill={tint === "night" ? "#f2d27a" : "#cfe2f0"} strokeWidth={2.5} />
                ))}
              </g>
            ))}
          </g>
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill="#8f8a80" {...st} strokeWidth={4} />
        </>
      );
    case "suburb": // a 1950s suburb: little houses with lawns and picket fences, a TV aerial, a tree
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 560 L 2120 560 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <g {...st}>
            {[[-120, "#f2c4a0"], [380, "#a8d0e6"], [880, "#f4e3a0"], [1380, "#c8e0b0"], [1880, "#f0b8b8"]].map(([x, col], i) => (
              <g key={i}>
                <rect x={x as number} y={360} width={360} height={220} fill={col as string} />
                <path d={`M ${(x as number) - 30} 360 L ${(x as number) + 180} 250 L ${(x as number) + 390} 360 Z`} fill="#7a5a4a" />
                <rect x={(x as number) + 40} y={420} width={90} height={70} fill="#cfe2f0" strokeWidth={2.5} />
                <rect x={(x as number) + 230} y={470} width={70} height={110} fill="#5a3d2a" />
                <path d={`M ${(x as number) + 250} 290 L ${(x as number) + 250} 220 M ${(x as number) + 220} 230 L ${(x as number) + 280} 230 M ${(x as number) + 230} 245 L ${(x as number) + 270} 245`} strokeWidth={4} fill="none" />
              </g>
            ))}
          </g>
          {Array.from({ length: 64 }, (_, i) => (
            <rect key={i} x={-200 + i * 38} y={600} width={18} height={60} fill="#fbfbf6" {...st} strokeWidth={2} />
          ))}
          <line x1={-200} y1={620} x2={2120} y2={620} stroke={INK} strokeWidth={3} />
          <path d="M -200 700 L 2120 700 L 2120 800 L -200 800 Z" fill="#9a9a96" {...st} strokeWidth={3} />
        </>
      );
    case "raj": // a Raj-era city: a Victorian Gothic building with arches and a clock tower, a railway embankment with a steam train
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 560 L 2120 560 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#4a4a3a" : "#cdbb92"} {...st} strokeWidth={4} />
          <g {...st}>
            <rect x={300} y={300} width={900} height={260} fill="#e8d8b8" />
            <rect x={650} y={120} width={200} height={440} fill="#e2cfa8" />
            <path d="M 640 120 L 750 20 L 860 120 Z" fill="#7a4a3a" />
            <circle cx={750} cy={200} r={50} fill="#fbfbf6" />
            <line x1={750} y1={200} x2={750} y2={164} strokeWidth={4} />
            <line x1={750} y1={200} x2={774} y2={210} strokeWidth={4} />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M ${320 + i * 100} 560 L ${320 + i * 100} 460 Q ${360 + i * 100} 410 ${400 + i * 100} 460 L ${400 + i * 100} 560 Z`} fill={i === 4 ? "#e2cfa8" : "#7a5a44"} strokeWidth={3} />
            ))}
            {Array.from({ length: 9 }, (_, i) => (
              <path key={`u${i}`} d={`M ${330 + i * 100} 400 L ${330 + i * 100} 340 Q ${360 + i * 100} 310 ${390 + i * 100} 340 L ${390 + i * 100} 400 Z`} fill="#7a5a44" strokeWidth={2.5} />
            ))}
            <path d="M 290 300 L 750 250 L 1210 300 Z" fill="#a85a3a" />
          </g>
          <path d="M -200 600 L 2120 600 L 2120 660 L -200 660 Z" fill="#9a8a6a" {...st} strokeWidth={3} />
          <line x1={-200} y1={592} x2={2120} y2={592} stroke="#5a5a5a" strokeWidth={6} />
          {(() => {
            const tx = ((c.sec * 90) % 2800) - 900;
            return (
              <g transform={`translate(${tx} -120)`} {...st}>
                {[0, 1, 2].map((k) => (
                  <g key={k}>
                    <rect x={-260 - k * 230} y={600} width={210} height={100} rx={8} fill={k % 2 ? "#7a2a22" : "#8a3a2a"} />
                    {[0, 1, 2].map((w) => (
                      <rect key={w} x={-240 - k * 230 + w * 64} y={620} width={44} height={34} fill="#f2e2b0" strokeWidth={2.5} />
                    ))}
                    {[-230, -90].map((wx) => (
                      <circle key={wx} cx={wx - k * 230} cy={704} r={16} fill="#2a2a2a" />
                    ))}
                  </g>
                ))}
                <rect x={-20} y={610} width={200} height={90} rx={10} fill="#2f3a40" />
                <rect x={100} y={560} width={80} height={60} fill="#2f3a40" />
                <rect x={20} y={570} width={30} height={40} fill="#2f3a40" />
                <circle cx={40} cy={704} r={22} fill="#2a2a2a" />
                <circle cx={140} cy={704} r={22} fill="#2a2a2a" />
                <circle cx={36} cy={540 - ((c.sec * 30) % 40)} r={22 + ((c.sec * 20) % 20)} fill="#e8e4dc" stroke="none" opacity={0.85} />
              </g>
            );
          })()}
          {[1400, 1700, 2000].map((x) => (
            <g key={x} {...st}>
              <line x1={x} y1={600} x2={x} y2={420} strokeWidth={5} />
              <line x1={x - 30} y1={440} x2={x + 30} y2={440} strokeWidth={4} />
            </g>
          ))}
          <path d="M 1400 440 Q 1550 460 1700 440 Q 1850 460 2000 440" fill="none" stroke={INK} strokeWidth={2} />
        </>
      );
    case "delhi": // a walled Indo-Islamic city of the sultans: grey-red stone walls with round bastions, an arched gate, domed tombs behind
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st}>
            {[[420, 360, 1], [1500, 380, 0.85], [1100, 330, 0.7]].map(([x, y, sc], i) => (
              <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
                <rect x={-110} y={0} width={220} height={140} fill="#d9c4a0" />
                <path d="M -100 0 Q -100 -130 0 -150 Q 100 -130 100 0 Z" fill={i === 1 ? "#e9e2cf" : "#c9b48a"} />
                <line x1={0} y1={-150} x2={0} y2={-180} strokeWidth={4} />
              </g>
            ))}
          </g>
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          <g {...st}>
            <rect x={-200} y={440} width={2320} height={180} fill="#a8765a" />
            {Array.from({ length: 40 }, (_, i) => (
              <path key={i} d={`M ${-200 + i * 60} 440 l 0 -26 q 15 -16 30 0 l 0 26 Z`} fill="#a8765a" strokeWidth={3} />
            ))}
            {[120, 620, 1300, 1800].map((x) => (
              <g key={x}>
                <rect x={x - 70} y={400} width={140} height={220} rx={50} fill="#9a6a4e" />
                {Array.from({ length: 4 }, (_, i) => (
                  <path key={i} d={`M ${x - 64 + i * 36} 400 l 0 -22 q 12 -14 24 0 l 0 22 Z`} fill="#9a6a4e" strokeWidth={2.5} />
                ))}
              </g>
            ))}
            <path d="M 880 620 L 880 470 Q 960 380 1040 470 L 1040 620 Z" fill="#3a2418" />
            <path d="M 850 470 Q 960 340 1070 470" fill="none" stroke="#e9d4ae" strokeWidth={8} />
          </g>
        </>
      );
    case "metro": // an Indian city today: high-rise towers, a flyover with traffic, auto-rickshaws, a palm, a hoarding
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st}>
            {[[-120, 160, 180], [100, 230, 150], [300, 120, 200], [560, 260, 170], [1200, 140, 190], [1430, 220, 160], [1640, 100, 210], [1900, 240, 170]].map(([x, top, w], i) => (
              <g key={i}>
                <rect x={x} y={top} width={w} height={720 - top} fill={["#d6dde6", "#c9d6e2", "#e3ddd2", "#bfcbd8"][i % 4]} />
                {Array.from({ length: Math.floor((680 - top) / 50) }, (_, r) =>
                  Array.from({ length: Math.floor(w / 40) }, (_, q) => (
                    <rect key={`${r}${q}`} x={x + 10 + q * 40} y={top + 16 + r * 50} width={24} height={30} fill="#7fa6c8" strokeWidth={1.5} />
                  )),
                )}
              </g>
            ))}
          </g>
          <path d="M -200 720 L 2120 720 L 2120 1300 L -200 1300 Z" fill="#9a9a96" {...st} strokeWidth={4} />
          <g {...st}>
            <rect x={-200} y={560} width={2320} height={40} fill="#c4c2bc" />
            {[200, 760, 1320, 1880].map((x) => (
              <rect key={x} x={x - 22} y={600} width={44} height={120} fill="#b4b2ac" />
            ))}
            {[0, 1, 2, 3].map((k) => {
              const x = ((c.sec * 140 + k * 600) % 2600) - 300;
              return <rect key={k} x={x} y={530} width={110} height={34} rx={10} fill={[P.crimson, P.royal, "#f2c94c", "#3f9a6a"][k]} strokeWidth={3} />;
            })}
          </g>
          {[150, 1560].map((x, k) => {
            return (
              // parked at the road's far left and right, behind the people's line and clear of every figure (x 360–1300
              // in all India shots), fully in frame — at y 1075 they were cut off by the frame bottom, and when they drove
              // they passed behind heads and across feet (India QC, 2026-11-20)
              <g key={`a${k}`} transform={`translate(${x} 830) scale(0.62)`} {...st}>
                <path d="M -80 0 L -80 -90 Q -40 -130 40 -120 L 80 -60 L 80 0 Z" fill="#f2c94c" />
                <path d="M -80 -90 Q -40 -130 40 -120 L 30 -100 Q -40 -110 -70 -84 Z" fill="#2f2f2f" />
                <circle cx={-50} cy={6} r={20} fill="#2a2a2a" />
                <circle cx={56} cy={6} r={20} fill="#2a2a2a" />
              </g>
            );
          })}
          <Palm x={1720} y={760} s={0.95} />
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
