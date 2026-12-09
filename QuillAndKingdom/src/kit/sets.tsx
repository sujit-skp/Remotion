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
  | "colony" | "cotton" | "factory" | "suburb" | "icyriver"
  | "edobay" | "yamatai" | "heian"
  // 08 China
  | "mudhut"
  | "loess"
  | "levee"
  | "shangcity"
  | "shanghall"
  | "scroll"
  | "tomb"
  | "silkroad"
  | "rome"
  | "changan"
  // 09 Hong Kong
  | "hkstreet"
  | "hkshore"
  | "hkhills";
export type Tint = "day" | "dusk" | "night" | "winter" | "fire" | "grey";

export interface Fig extends Partial<Omit<PersonProps, "x" | "y">> {
  x: number;
  y?: number;
  s?: number;
  anim?: "bob" | "wave" | "walk" | "cheer" | "pull" | "write" | "toast" | "ride" | "dig" | "aim";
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
  | "post"
  // 07 Japan
  | "blackship"
  | "sakura"
  | "buddha"
  | "torii"
  | "pagoda"
  | "wasen"
  | "shinkansen"
  // 08 China
  | "lamp"
  | "farmtable"
  | "rollin"
  | "dam"
  | "trench"
  | "homedoor"
  | "millet"
  | "ding"
  | "chariot"
  | "oracle"
  | "glyphs"
  | "heavenlight"
  | "granary"
  | "cycle"
  | "arrows"
  | "standards"
  | "rampart"
  | "slips"
  | "mercury"
  | "qinboat"
  | "silk"
  | "camel"
  | "silktree"
  | "pulpvat"
  | "paperrack"
  | "curtain"
  | "boom"
  | "fireworks"
  | "trebuchet"
  | "caste"
  | "mats"
  | "treasureship"
  | "shipcompare"
  | "gunboat"
  // 09 Hong Kong
  | "unionflag"
  | "pirjunk"
  | "shacks"
  | "standpipe"
  | "flag2"
  | "furnace";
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
  /** the slow push: zoom at the shot's start and end (default [1, 1.06]); 08 China: a shot that continues the
   *  previous scene starts where that one ended (dissolves without a jump) */
  zoom?: [number, number];
  /** 08 China: rain over the whole picture */
  rain?: boolean;
  /** 08 China: flood water rising over everything (set y of the water's surface at the shot's start and end) */
  flood?: [number, number];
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
    case "buddha": // a small gilt-bronze seated Buddha on a lotus base (f = -1 mirrors; c = tilt in degrees as a string)
      return T(
        <g {...st} transform={`rotate(${Number(p.c ?? 0)})`}>
          <ellipse cx={0} cy={-150} rx={70} ry={86} fill="#f7d36a" strokeWidth={3} opacity={0.55} />
          <path d="M -80 0 Q -70 -40 0 -40 Q 70 -40 80 0 Z" fill="#c99a2e" />
          <path d="M -60 -40 Q -66 -110 -30 -120 L 30 -120 Q 66 -110 60 -40 Z" fill="#e0b13e" />
          <circle cx={0} cy={-150} r={34} fill="#e8bd4a" />
          <circle cx={0} cy={-190} r={14} fill="#c99a2e" />
          <path d="M -14 -152 q 6 4 10 0 M 4 -152 q 6 4 10 0" fill="none" strokeWidth={2.5} />
          <path d="M -36 -64 Q 0 -50 36 -64" fill="none" strokeWidth={3} />
        </g>,
      );
    case "torii": // a vermilion shrine gate
      return T(
        <g {...st}>
          <line x1={-110} y1={0} x2={-96} y2={-300} stroke={INK} strokeWidth={30} />
          <line x1={-110} y1={0} x2={-96} y2={-300} stroke="#e0452e" strokeWidth={24} />
          <line x1={110} y1={0} x2={96} y2={-300} stroke={INK} strokeWidth={30} />
          <line x1={110} y1={0} x2={96} y2={-300} stroke="#e0452e" strokeWidth={24} />
          <rect x={-150} y={-262} width={300} height={22} fill="#e0452e" />
          <path d="M -190 -320 Q 0 -300 190 -320 L 180 -296 Q 0 -280 -180 -296 Z" fill="#1f1a16" />
          <rect x={-12} y={-296} width={24} height={36} fill="#e0452e" />
        </g>,
      );
    case "pagoda": // a five-storey wooden pagoda
      return T(
        <g {...st}>
          {[0, 1, 2, 3, 4].map((i) => {
            const w = 150 - i * 20;
            const y = -i * 90;
            return (
              <g key={i}>
                <rect x={-w / 2 + 22} y={y - 70} width={w - 44} height={70} fill="#c94a32" />
                <path d={`M ${-w} ${y - 60} Q 0 ${y - 96} ${w} ${y - 60} L ${w - 30} ${y - 84} Q 0 ${y - 112} ${-w + 30} ${y - 84} Z`} fill="#3a3a3e" />
              </g>
            );
          })}
          <line x1={0} y1={-460} x2={0} y2={-560} stroke="#c99a2e" strokeWidth={8} />
          {[0, 1, 2, 3].map((k) => (
            <ellipse key={k} cx={0} cy={-478 - k * 20} rx={14} ry={4} fill="#c99a2e" strokeWidth={2} />
          ))}
        </g>,
      );
    case "shinkansen": { // the 1964 0-series bullet train on a raised track: ivory body, blue window band and skirt, the
      // round "bullet" nose with a light cluster; glides right (≈60 px/s) with speed lines behind it
      const dx = c.sec * 60;
      const car = (x0: number, nose: boolean) => (
        <g key={x0}>
          {nose ? (
            <path d={`M ${x0} -150 L ${x0 + 300} -150 Q ${x0 + 420} -148 ${x0 + 470} -60 L ${x0 + 470} -20 L ${x0} -20 Z`} fill="#f4f1e6" />
          ) : (
            <rect x={x0} y={-150} width={470} height={130} rx={10} fill="#f4f1e6" />
          )}
          <path d={nose ? `M ${x0} -112 L ${x0 + 330} -112 Q ${x0 + 380} -110 ${x0 + 404} -86 L ${x0} -86 Z` : `M ${x0} -112 L ${x0 + 470} -112 L ${x0 + 470} -86 L ${x0} -86 Z`} fill="#1f4fa0" strokeWidth={2} />
          {Array.from({ length: nose ? 6 : 9 }, (_, i) => (
            <rect key={i} x={x0 + 24 + i * 48} y={-108} width={30} height={18} rx={3} fill="#cfe6f5" strokeWidth={2} />
          ))}
          <path d={`M ${x0} -40 L ${x0 + (nose ? 462 : 470)} -40 L ${x0 + 470} -20 L ${x0} -20 Z`} fill="#1f4fa0" strokeWidth={2} />
          {nose && <circle cx={x0 + 440} cy={-74} r={12} fill="#fff3b0" strokeWidth={3} />}
          {[60, 140, 330, 410].map((wx) => (
            <circle key={wx} cx={x0 + wx} cy={-12} r={14} fill="#3a3a3a" strokeWidth={3} />
          ))}
        </g>
      );
      return T(
        <g {...st}>
          <rect x={-1400} y={0} width={2800} height={26} fill="#b9b3a6" />
          {[-1200, -800, -400, 0, 400, 800, 1200].map((x) => (
            <rect key={x} x={x - 26} y={26} width={52} height={150} fill="#a39d90" />
          ))}
          <g transform={`translate(${dx} 0)`}>
            {car(-1440, false)}
            {car(-960, false)}
            {car(-480, false)}
            {car(0, true)}
            {[-90, -60, -30].map((y, i) => (
              <line key={y} x1={-1520 - i * 40} y1={y} x2={-1640 - i * 60} y2={y} stroke="#ffffff" strokeWidth={6} opacity={0.8} />
            ))}
          </g>
        </g>,
      );
    }
    case "wasen": { // an East Asian wooden ship: low hull with a raised bow, one mast, a battened mat sail (c = sail colour,
      // "none" = no sail, a rowing boat), a small pennant; rocks on the swell
      const sail = p.c ?? "#d9c08a";
      return T(
        <g {...st} transform={`rotate(${Math.sin(c.sec * 1.1 + p.x * 0.02) * 2})`}>
          <path d="M -230 -40 L 200 -40 Q 250 -70 262 -110 L 238 -40 Q 220 10 160 22 L -200 22 Q -236 0 -230 -40 Z" fill="#7a4e2c" />
          <path d="M -230 -40 L 232 -40" strokeWidth={4} />
          <path d="M -246 -70 L -230 -40 L -200 -40 L -214 -76 Z" fill="#6b4226" />
          {[-150, -70, 10, 90].map((x) => (
            <line key={x} x1={x} y1={-34} x2={x} y2={14} stroke="#5a3a20" strokeWidth={3} />
          ))}
          {sail !== "none" && (
            <g>
              <line x1={-10} y1={-40} x2={-10} y2={-330} strokeWidth={7} />
              <path d={`M -120 -310 L 100 -310 Q ${110 + 6 * Math.sin(c.sec)} -200 100 -90 L -120 -90 Z`} fill={sail} strokeWidth={3} />
              {[-270, -230, -190, -150, -110].map((y) => (
                <line key={y} x1={-120} y1={y} x2={104} y2={y} stroke="#8a6a3a" strokeWidth={3} />
              ))}
              <path d={`M -10 -330 l 0 -28 l ${36 + 5 * Math.sin(c.sec * 3)} 10 Z`} fill={P.crimson} strokeWidth={2} />
            </g>
          )}
        </g>,
      );
    }
    case "sakura": { // cherry tree in full bloom, petals drifting down and away on the wind
      const petals = Array.from({ length: 16 }, (_, i) => {
        const k = (c.sec * 0.18 + i / 16) % 1;
        return <ellipse key={i} cx={-120 + ((i * 53) % 240) + k * 420} cy={-300 + ((i * 37) % 120) + k * 330} rx={7} ry={4} fill="#f7c6d6" stroke="none" transform={`rotate(${i * 40 + k * 300})`} opacity={1 - k} />;
      });
      return T(
        <g {...st}>
          <path d="M -16 0 Q -10 -120 -30 -200 L -8 -200 Q 10 -130 16 0 Z" fill="#5a3b2b" />
          <path d="M -20 -170 L -90 -230 M 0 -190 L 70 -260" strokeWidth={9} stroke="#5a3b2b" />
          {[[-110, -250, 70], [-40, -300, 85], [50, -290, 80], [110, -230, 65], [0, -230, 75], [-90, -200, 55], [80, -190, 55]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#f7c6d6" : "#f3b2c8"} strokeWidth={3} />
          ))}
          {petals}
        </g>,
      );
    }
    case "blackship": { // Perry's steam frigate, 1853: black hull, paddle box, a funnel pouring black smoke, furled sails, US flag
      const rock = Math.sin(c.sec * 0.9 + p.x * 0.01) * 1.2;
      return T(
        <g {...st}>
          {Array.from({ length: 7 }, (_, i) => {
            const k = (c.sec * 0.35 + i / 7) % 1;
            return <circle key={i} cx={40 - 30 - k * 260 * f} cy={-250 - k * 220} r={34 + k * 70} fill="#2b2b2e" stroke="none" opacity={0.75 * (1 - k)} />;
          })}
          <g transform={`rotate(${rock})`}>
            {[-210, -10, 190].map((mx, i) => (
              <g key={mx}>
                <line x1={mx} y1={-70} x2={mx} y2={i === 1 ? -420 : -380} strokeWidth={7} />
                <line x1={mx - 90} y1={i === 1 ? -330 : -300} x2={mx + 90} y2={i === 1 ? -330 : -300} strokeWidth={5} />
                <path d={`M ${mx - 86} ${(i === 1 ? -330 : -300) + 2} Q ${mx} ${(i === 1 ? -318 : -288)} ${mx + 86} ${(i === 1 ? -330 : -300) + 2}`} fill="#e9e1d0" strokeWidth={3} />
                <line x1={mx - 70} y1={i === 1 ? -230 : -210} x2={mx + 70} y2={i === 1 ? -230 : -210} strokeWidth={5} />
                <path d={`M ${mx - 66} ${(i === 1 ? -230 : -210) + 2} Q ${mx} ${(i === 1 ? -220 : -200)} ${mx + 66} ${(i === 1 ? -230 : -210) + 2}`} fill="#e9e1d0" strokeWidth={3} />
                <line x1={mx} y1={i === 1 ? -420 : -380} x2={mx + (i === 0 ? -110 : 110)} y2={-70} strokeWidth={1.5} />
              </g>
            ))}
            <rect x={30} y={-240} width={36} height={172} fill="#1f1f22" />
            <rect x={28} y={-248} width={40} height={14} fill="#3a3a3e" />
            <path d="M -330 -76 L 330 -76 L 300 26 Q 0 46 -300 26 Z" fill="#1d1d20" />
            <path d="M -326 -60 L 326 -60 L 322 -44 L -322 -44 Z" fill="#e9e1d0" strokeWidth={2.5} />
            {Array.from({ length: 11 }, (_, i) => (
              <rect key={i} x={-300 + i * 56} y={-58} width={18} height={12} fill="#111" strokeWidth={1.5} />
            ))}
            <path d="M -110 -76 A 92 92 0 0 1 74 -76 Z" fill="#1d1d20" />
            {[-80, -50, -18, 14, 44].map((x) => (
              <line key={x} x1={-18} y1={-76} x2={x} y2={-150} stroke="#e9e1d0" strokeWidth={2} />
            ))}
            <line x1={-318} y1={-76} x2={-318} y2={-170} strokeWidth={4} />
            <g transform="translate(-318 -168)">
              <rect x={-72} y={0} width={72} height={46} fill="#fbfbf6" strokeWidth={2.5} />
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={-72} y={k * 12} width={72} height={6} fill={P.crimson} stroke="none" />
              ))}
              <rect x={-72} y={0} width={32} height={24} fill="#2552c4" strokeWidth={2} />
            </g>
          </g>
          <path d={`M -360 22 Q -180 ${34 + 4 * Math.sin(c.sec * 2)} 0 22 Q 180 ${10 + 4 * Math.sin(c.sec * 2 + 1)} 360 22`} fill="none" stroke="#bfe0f7" strokeWidth={5} />
        </g>,
      );
    }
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
    case "unionflag": { // 09 Hong Kong: the Union flag (1801 design) rising up a pole and waving; a/b = rise start/end
      // (shot fractions; default already up)
      const a = p.a ?? -1;
      const b = p.b ?? 0;
      const k = Math.min(1, Math.max(0, (c.t - a) / (b - a)));
      const e = k * k * (3 - 2 * k);
      const top = -560;
      const y = -330 + (top - -330) * e;
      const wv = Math.sin(c.sec * 2.4) * 3;
      return T(
        <g {...st}>
          <line x1={0} y1={0} x2={0} y2={top - 20} strokeWidth={7} />
          <circle cx={0} cy={top - 24} r={8} fill={P.gold} strokeWidth={2.5} />
          <defs>
            <clipPath id="unionflag-clip">
              <rect x={0} y={0} width={240} height={120} />
            </clipPath>
          </defs>
          <g transform={`translate(4 ${y}) skewY(${wv})`}>
            <g clipPath="url(#unionflag-clip)" strokeLinecap="butt">
            <rect x={0} y={0} width={240} height={120} fill="#1f3a8a" stroke="none" />
            <path d="M 0 0 L 240 120 M 240 0 L 0 120" stroke="#ffffff" strokeWidth={24} />
            <path d="M 0 0 L 240 120 M 240 0 L 0 120" stroke="#c8282e" strokeWidth={8} />
            <path d="M 120 0 L 120 120 M 0 60 L 240 60" stroke="#ffffff" strokeWidth={40} />
            <path d="M 120 0 L 120 120 M 0 60 L 240 60" stroke="#c8282e" strokeWidth={24} />
            </g>
            <rect x={0} y={0} width={240} height={120} fill="none" strokeWidth={3} />
          </g>
        </g>,
      );
    }
    case "pirjunk": { // 09 Hong Kong: a south-China pirate junk — high stern, three battened sails (c = sail colour,
      // default dark red), a small fleet flag (red), gently rocking
      const sail = p.c ?? "#9a2a22";
      const rock = Math.sin(c.sec * 1.1 + p.x * 0.01) * 2;
      return T(
        <g {...st} transform={`rotate(${rock})`}>
          <path d="M -220 0 Q -120 40 0 42 Q 140 40 230 -10 L 250 -60 L 170 -30 L -180 -30 L -240 -70 Z" fill="#6a4a2e" />
          <rect x={-200} y={-20} width={400} height={10} fill="#3a2a1a" stroke="none" />
          {[[-120, 230, 0.8], [20, 300, 1], [150, 220, 0.75]].map(([mx, h, k], i) => (
            <g key={i}>
              <line x1={mx} y1={-30} x2={mx} y2={-30 - h} strokeWidth={6} />
              <path d={`M ${mx} ${-40 - h} L ${mx + 110 * k} ${-60 - h * 0.85} L ${mx + 120 * k} ${-45} L ${mx} ${-45} Z`} fill={sail} strokeWidth={3} />
              {[0.2, 0.4, 0.6, 0.8].map((f) => (
                <line key={f} x1={mx} y1={-45 - h * f} x2={mx + 118 * k} y2={-45 - h * f - 8 * k} strokeWidth={2} stroke="#2a1d12" />
              ))}
            </g>
          ))}
          <path d={`M 20 -330 L 80 ${-318 + 4 * Math.sin(c.sec * 3)} L 20 -300 Z`} fill="#dc3b33" strokeWidth={2.5} />
          <circle cx={-170} cy={-10} r={9} fill="#f2ead2" strokeWidth={2} />
        </g>,
      );
    }
    case "shacks": { // 09 Hong Kong: a cluster of 1950s squatter shacks — wood, tin and canvas, stepping up a slope
      // (c = "fire": flames in the windows and on the roofs)
      const burn = p.c === "fire";
      const huts: [number, number, number, string][] = [
        [-260, 0, 1, "#8a6a44"], [-120, -20, 0.9, "#9aa0a6"], [10, 0, 1.05, "#7a5a3a"], [150, -30, 0.95, "#a9a28e"],
        [280, -5, 1, "#8f969c"], [-200, -110, 0.8, "#9a7a54"], [-60, -130, 0.85, "#8f969c"], [80, -140, 0.8, "#7a5a3a"],
        [220, -125, 0.85, "#a9a28e"], [-120, -220, 0.7, "#8a6a44"], [20, -235, 0.72, "#9aa0a6"], [160, -230, 0.7, "#8a6a44"],
      ];
      return T(
        <g {...st}>
          {huts.map(([hx, hy, k, col], i) => (
            <g key={i} transform={`translate(${hx} ${hy}) scale(${k})`}>
              <rect x={-55} y={-60} width={110} height={60} fill={col} strokeWidth={3} />
              <path d={i % 3 === 1 ? "M -64 -58 L 64 -70 L 64 -58 L -64 -46 Z" : "M -66 -58 L 0 -92 L 66 -58 Z"} fill={i % 2 ? "#5d6470" : "#c9b48a"} strokeWidth={3} />
              <rect x={-14} y={-38} width={28} height={38} fill="#3a2a1a" strokeWidth={2} />
              {burn && (
                <path d={`M -40 -60 Q -30 ${-110 - 8 * Math.sin(c.sec * 7 + i)} -18 -70 Q -6 ${-125 - 10 * Math.sin(c.sec * 6 + i)} 10 -66 Q 22 ${-105 - 8 * Math.sin(c.sec * 8 + i)} 40 -60 Z`}
                  fill={i % 2 ? "#f7a04a" : "#dc3b33"} stroke="#f7bd2f" strokeWidth={2} />
              )}
            </g>
          ))}
        </g>,
      );
    }
    case "standpipe": { // 09 Hong Kong, 1963: a street standpipe — a grey pipe with a brass tap, dripping into a bucket,
      // a row of waiting buckets beside it
      const drop = (c.sec * 1.6) % 1;
      return T(
        <g {...st}>
          <rect x={-14} y={-170} width={28} height={170} fill="#8f969c" />
          <path d="M -14 -150 L 60 -150 L 60 -120 L 46 -120 L 46 -136 L -14 -136 Z" fill="#8f969c" />
          <rect x={40} y={-170} width={26} height={14} rx={4} fill={P.gold} />
          <circle cx={53} cy={-112 + drop * 60} r={5} fill="#6fb0e0" stroke="none" opacity={1 - drop * 0.6} />
          {[[53, 0, "#2552c4"], [130, 0, "#dc3b33"], [205, 0, "#f7bd2f"], [280, 0, "#3f8f5a"]].map(([bx, by, col], i) => (
            <g key={i} transform={`translate(${bx} ${by})`}>
              <path d="M -26 -52 L 26 -52 L 20 0 L -20 0 Z" fill={col as string} strokeWidth={3} />
              <path d="M -24 -52 Q 0 -86 24 -52" fill="none" strokeWidth={3} />
            </g>
          ))}
        </g>,
      );
    }
    case "flag2": { // 09 Hong Kong: a flag on a pole that rises (a/b = rise start/end, shot fractions); c = "prc" (red, five
      // yellow stars) or "hk" (red, a white five-petal bauhinia with small red stars)
      const a = p.a ?? -1;
      const b = p.b ?? 0;
      const k = Math.min(1, Math.max(0, (c.t - a) / (b - a)));
      const e = k * k * (3 - 2 * k);
      const top = -560;
      const y = -330 + (top - -330) * e;
      const wv = Math.sin(c.sec * 2.4 + p.x) * 3;
      const star = (cx: number, cy: number, r: number, fill: string, key: number) => (
        <path key={key} fill={fill} stroke="none"
          d={Array.from({ length: 10 }, (_, i) => {
            const ang = -Math.PI / 2 + (i * Math.PI) / 5;
            const rr = i % 2 ? r * 0.42 : r;
            return `${i ? "L" : "M"} ${cx + rr * Math.cos(ang)} ${cy + rr * Math.sin(ang)}`;
          }).join(" ") + " Z"} />
      );
      return T(
        <g {...st}>
          <line x1={0} y1={0} x2={0} y2={top - 20} strokeWidth={7} />
          <circle cx={0} cy={top - 24} r={8} fill={P.gold} strokeWidth={2.5} />
          <g transform={`translate(4 ${y}) skewY(${wv})`}>
            <rect x={0} y={0} width={240} height={160} fill="#de2910" strokeWidth={3} />
            {p.c === "hk" ? (
              <g transform="translate(120 80)">
                {[0, 1, 2, 3, 4].map((i) => (
                  <g key={i} transform={`rotate(${i * 72})`}>
                    <path d="M 0 0 C -30 -20 -24 -58 0 -62 C 10 -50 14 -30 0 0 Z" fill="#ffffff" stroke="none" />
                    {star(-6, -36, 5, "#de2910", i)}
                  </g>
                ))}
              </g>
            ) : (
              <>
                {star(40, 42, 24, "#ffde00", 0)}
                {[[80, 18], [94, 36], [94, 60], [80, 78]].map(([sx, sy], i) => star(sx, sy, 8, "#ffde00", i + 1))}
              </>
            )}
          </g>
        </g>,
      );
    }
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
    case "farmtable": { // 08 China: a rough plank table with a scrap of paper; c: "prints" = red thumbprints on it,
      // c: "empty" = the paper is gone (hidden in the roof)
      const prints = p.c === "prints";
      const paper = p.c !== "empty";
      return T(
        <g {...st}>
          <rect x={-260} y={-150} width={520} height={26} fill="#8b6239" />
          <line x1={-130} y1={-150} x2={-130} y2={-124} strokeWidth={2} />
          <line x1={90} y1={-150} x2={90} y2={-124} strokeWidth={2} />
          <line x1={-230} y1={-124} x2={-236} y2={0} strokeWidth={10} />
          <line x1={230} y1={-124} x2={236} y2={0} strokeWidth={10} />
          {paper && <path d="M -110 -150 L 100 -150 L 86 -186 L -96 -186 Z" fill="#f2ead2" strokeWidth={2.5} />}
          {prints &&
            Array.from({ length: 18 }, (_, i) => (
              <ellipse key={i} cx={-80 + (i % 9) * 20} cy={-176 + Math.floor(i / 9) * 16} rx={7} ry={5} fill={P.crimson} stroke="none" opacity={Math.min(1, Math.max(0, c.sec * 3 - i * 0.35))} />
            ))}
        </g>,
      );
    }
    case "lamp": // 08 China: a kerosene hurricane lamp — tin base, glass chimney, small flame, wire handle, warm glow
      return T(
        <g {...st}>
          <defs>
            <radialGradient id="lamp-glow">
              <stop offset="0" stopColor="#ffd27a" stopOpacity={0.55} />
              <stop offset="1" stopColor="#ffd27a" stopOpacity={0} />
            </radialGradient>
          </defs>
          <circle cx={0} cy={-70} r={260 + 6 * Math.sin(c.sec * 7)} fill="url(#lamp-glow)" stroke="none" />
          <path d="M -34 0 L 34 0 L 28 -26 L -28 -26 Z" fill="#7a7f86" />
          <path d="M -22 -26 Q -34 -70 -14 -104 L 14 -104 Q 34 -70 22 -26 Z" fill="#fff4d6" opacity={0.9} />
          <path d={`M 0 ${-86 - 3 * Math.sin(c.sec * 9)} Q 8 -70 0 -62 Q -8 -70 0 ${-86 - 3 * Math.sin(c.sec * 9)} Z`} fill="#ffb347" strokeWidth={2} />
          <rect x={-18} y={-116} width={36} height={12} fill="#7a7f86" />
          <path d="M -30 -20 Q -48 -140 0 -150 Q 48 -140 30 -20" fill="none" strokeWidth={3} />
        </g>,
      );
    case "rollin": { // 08 China: the rolled pact slides into the open end of the roof's bamboo pole (origin = the pole's
      // left end, mudhut set: x 360, y 173); a pulsing gold ring + arrow point at it. a/b = slide start/end (shot fractions)
      const a = p.a ?? 0.15;
      const b = p.b ?? 0.55;
      const k = Math.min(1, Math.max(0, (c.t - a) / (b - a)));
      const e = k * k * (3 - 2 * k);
      const rx = -150 + 150 * e; // roll's right end: from 150 px left of the pole to inside it
      const show = Math.min(1, Math.max(0, (c.sec - 0.15) / 0.4));
      const pulse = 1 + 0.12 * Math.sin(c.sec * 6);
      return T(
        <g {...st}>
          <defs>
            <clipPath id="rollin-clip">
              <rect x={-400} y={-80} width={400} height={160} />
            </clipPath>
          </defs>
          <ellipse cx={4} cy={0} rx={6} ry={10} fill="#2a1d12" stroke="none" />
          {k < 1 && (
            <g clipPath="url(#rollin-clip)">
              <g transform={`translate(${rx} 0)`}>
                <rect x={-96} y={-10} width={96} height={20} rx={9} fill="#f2ead2" strokeWidth={2.5} />
                <ellipse cx={-96} cy={0} rx={5} ry={10} fill="#e2d6b4" strokeWidth={2} />
                <circle cx={-44} cy={0} r={5} fill={P.crimson} stroke="none" />
              </g>
            </g>
          )}
          <g opacity={show}>
            <circle cx={6} cy={0} r={46 * pulse} fill="none" stroke={P.gold} strokeWidth={7} />
            <circle cx={6} cy={0} r={46 * pulse} fill="none" stroke={P.ink} strokeWidth={2} opacity={0.6} />
            <g transform={`translate(${12 * Math.sin(c.sec * 5)} ${12 * Math.sin(c.sec * 5)})`}>
              <line x1={190} y1={190} x2={58} y2={58} stroke={P.ink} strokeWidth={20} />
              <line x1={190} y1={190} x2={58} y2={58} stroke={P.gold} strokeWidth={12} />
              <path d="M 40 40 L 100 58 L 58 100 Z" fill={P.gold} strokeWidth={3} />
            </g>
          </g>
        </g>,
      );
    }
    case "dam": { // 08 China: an earth-and-log dam across the loess set's river (origin = mid-river); c: "broken" = the river
      // has smashed a gap through it and pours out
      const broken = p.c === "broken";
      const gush = Array.from({ length: 6 }, (_, k) => (
        <path key={k} d={`M ${-22 + k * 9} ${-70 + ((c.sec * 260 + k * 40) % 170)} l 0 26`} stroke="#e8cf8a" strokeWidth={5} />
      ));
      return T(
        <g {...st}>
          {broken ? (
            <>
              <path d="M -120 95 L -70 -85 L -26 -85 L -40 95 Z" fill="#9a7444" />
              <path d="M 40 95 L 26 -85 L 70 -85 L 120 95 Z" fill="#9a7444" />
              <path d="M -30 -85 L 30 -85 L 50 110 L -50 110 Z" fill="#c9a050" />
              {gush}
              {[-40, 0, 40].map((x, k) => (
                <circle key={x} cx={x} cy={112 - 10 * Math.abs(Math.sin(c.sec * 5 + k))} r={16} fill="#e8cf8a" strokeWidth={2.5} />
              ))}
              <line x1={-80} y1={130} x2={-30} y2={100} stroke="#6b4a2b" strokeWidth={9} />
              <line x1={30} y1={150} x2={90} y2={120} stroke="#6b4a2b" strokeWidth={9} />
            </>
          ) : (
            <path d="M -120 95 L -70 -85 L 70 -85 L 120 95 Z" fill="#9a7444" />
          )}
          {[-60, -20, 20, 60].map((x) => (broken && Math.abs(x) < 30 ? null : <line key={x} x1={x} y1={-100} x2={x * 1.2} y2={60} stroke="#6b4a2b" strokeWidth={8} />))}
          {[-55, -10, 35].map((yy) => (
            <path key={yy} d={`M ${-80 - yy * 0.25} ${yy} L ${80 + yy * 0.25} ${yy}`} stroke="#7a5a32" strokeWidth={3} strokeDasharray={broken ? "40 70" : undefined} />
          ))}
        </g>,
      );
    }
    case "trench": { // 08 China: a deep channel dug across the ground (origin = its middle), spoil heaps behind it; water
      // runs in from the left over the shot (a/b = start/end of the fill). c: "in" = drawn in `front` of diggers standing
      // down in it (no heaps, so their bodies stay clear)
      const a = p.a ?? 0.1;
      const b = p.b ?? 0.8;
      const k = Math.min(1, Math.max(0, (c.t - a) / (b - a)));
      const wx = -600 + 1200 * k;
      return T(
        <g {...st}>
          {p.c !== "in" && [-480, -250, 0, 260, 470].map((x, i) => (
            <path key={x} d={`M ${x - 110} -42 Q ${x} ${-120 - (i % 2) * 18} ${x + 110} -42 Z`} fill="#c09a5a" />
          ))}
          <path d={p.c === "in" ? "M -620 -10 L 620 -10 L 620 40 L -620 40 Z" : "M -620 -40 L 620 -40 L 620 40 L -620 40 Z"} fill="#5a3e22" stroke="none" opacity={p.c === "in" ? 0.85 : 1} />
          {p.c !== "in" && <path d="M -620 -40 L 620 -40 L 620 0 L -620 0 Z" fill="#8a5e32" stroke="none" />}
          {p.c !== "in" && [-500, -300, -100, 100, 300, 500].map((x) => (
            <line key={x} x1={x} y1={-34} x2={x + 14} y2={-6} stroke="#6e4a28" strokeWidth={3} />
          ))}
          {k > 0 && <path d={`M -620 6 L ${wx} 6 L ${wx} 40 L -620 40 Z`} fill="#c9822a" stroke="none" />}
          {p.c !== "in" && <path d="M -620 -40 L 620 -40" fill="none" strokeWidth={4} />}
          <path d={`M -640 40 ${Array.from({ length: 13 }, (_, i) => `Q ${-590 + i * 100} ${30 + (i % 2) * 10} ${-540 + i * 100} 40`).join(" ")} L 660 90 L -640 90 Z`} fill={GROUND[tint]} stroke="none" />
          <path d={`M -640 40 ${Array.from({ length: 13 }, (_, i) => `Q ${-590 + i * 100} ${30 + (i % 2) * 10} ${-540 + i * 100} 40`).join(" ")}`} fill="none" strokeWidth={4} />
          {k > 0 &&
            Array.from({ length: 6 }, (_, i) => {
              const x = -600 + ((i * 200 + c.sec * 120) % 1200);
              return x < wx - 50 ? <path key={i} d={`M ${x} 22 q 20 -7 40 0`} stroke="#f6dc98" strokeWidth={4} fill="none" /> : null;
            })}
        </g>,
      );
    }
    case "homedoor": { // 08 China: Yu's own house — a big mud-brick front with an open doorway; a baby's cries (gold arcs)
      const cry = (c.sec * 1.6) % 1;
      return T(
        <g {...st}>
          <rect x={-200} y={-300} width={400} height={300} fill="#c08a55" />
          {[-250, -200, -150, -100, -50].map((yy) => (
            <line key={yy} x1={-200} y1={yy} x2={200} y2={yy} stroke="#9a6a3e" strokeWidth={2} opacity={0.6} />
          ))}
          <path d="M -250 -290 L 0 -420 L 250 -290 Z" fill="#d9b25a" />
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={-180 + k * 110} y1={-305} x2={-120 + k * 90} y2={-370} stroke="#a8823a" strokeWidth={2.5} />
          ))}
          <rect x={-60} y={-200} width={120} height={200} fill="#3a2418" />
          {[0, 1, 2].map((k) => {
            const r = 40 + ((cry + k / 3) % 1) * 130;
            const o = 1 - ((cry + k / 3) % 1);
            const d = `M ${-r * 0.7} ${-110 - r * 0.7} A ${r} ${r} 0 0 1 ${r * 0.7} ${-110 - r * 0.7}`;
            return (
              <g key={k} opacity={o}>
                <path d={d} fill="none" stroke={INK} strokeWidth={14} />
                <path d={d} fill="none" stroke={P.gold} strokeWidth={9} />
              </g>
            );
          })}
        </g>,
      );
    }
    case "millet": // 08 China: a strip of ripe millet (tall stalks, drooping golden heads) swaying; origin = its middle
      return T(
        <g strokeLinecap="round">
          {Array.from({ length: 34 }, (_, k) => {
            const x = -500 + k * 30 + ((k * 7) % 11);
            const h = 150 + ((k * 37) % 50);
            const sw = 8 * Math.sin(c.sec * 1.8 + k * 0.6);
            return (
              <g key={k}>
                <path d={`M ${x} 0 Q ${x + sw * 0.4} ${-h / 2} ${x + sw} ${-h}`} stroke="#6f8a3a" strokeWidth={4} fill="none" />
                <path d={`M ${x + sw} ${-h} q 16 6 18 34`} stroke="#d9a73a" strokeWidth={10} fill="none" />
              </g>
            );
          })}
        </g>,
      );
    case "ding": // 08 China: a Shang bronze cauldron (ding) — deep bowl, two upright handles, three legs, green patina
      return T(
        <g {...st}>
          <path d="M -44 -150 L -44 -190 L -26 -190 L -26 -150 M 26 -150 L 26 -190 L 44 -190 L 44 -150" fill="none" strokeWidth={8} stroke="#4a7a62" />
          <path d="M -90 -150 L 90 -150 Q 86 -60 0 -56 Q -86 -60 -90 -150 Z" fill="#5f8f74" />
          <path d="M -80 -132 L 80 -132" stroke="#3f6a54" strokeWidth={4} />
          {[-50, -20, 10, 40].map((x) => (
            <path key={x} d={`M ${x} -122 q 8 -8 16 0 q 8 8 16 0`} fill="none" stroke="#3f6a54" strokeWidth={3} />
          ))}
          {[-56, 0, 56].map((x) => (
            <path key={x} d={`M ${x - 10} -66 L ${x * 1.15 - 8} 0 L ${x * 1.15 + 8} 0 L ${x + 10} -66 Z`} fill="#5f8f74" />
          ))}
        </g>,
      );
    case "chariot": { // 08 China: a Shang two-horse war chariot side-on (one horse drawn), a big spoked wheel, a warrior
      // standing in the box with a dagger-axe; b = speed in px/s (moves along f)
      const dx = (p.b ?? 0) * c.sec;
      const spin = (c.sec * (p.b ?? 0)) / 0.8;
      return (
        <g transform={`translate(${p.x + dx * f} ${p.y}) scale(${s * f} ${s})`}>
          <Horse x={230} y={0} s={0.95} f={1} c="#8a5a32" t={c.sec} gallop={(p.b ?? 0) > 0} />
          <g {...st}>
            <path d="M -10 -110 L 150 -150" stroke="#6b4a2b" strokeWidth={9} />
            <rect x={-110} y={-150} width={110} height={70} fill="#9a3a2a" />
            <circle cx={-55} cy={-70} r={70} fill="none" strokeWidth={8} stroke="#6b4a2b" />
            {Array.from({ length: 9 }, (_, k) => {
              const a = (k / 9) * Math.PI * 2 + spin;
              return <line key={k} x1={-55} y1={-70} x2={-55 + 66 * Math.cos(a)} y2={-70 + 66 * Math.sin(a)} stroke="#6b4a2b" strokeWidth={4} />;
            })}
            <circle cx={-55} cy={-70} r={10} fill="#6b4a2b" />
          </g>
          <Person x={-60} y={-120} scale={0.62} hat="none" hair="#1f1a16" coat="#7a5a3a" legs="#4a3a28" mood="angry" rightArm={150} />
          <line x1={-30} y1={-330} x2={-10} y2={-470} stroke="#6b4a2b" strokeWidth={6} strokeLinecap="round" />
          <path d="M -10 -470 L 30 -456 L -6 -440 Z" fill="#c9a050" stroke={INK} strokeWidth={2.5} />
        </g>
      );
    }
    case "oracle": { // 08 China: a turtle plastron on a low stand (origin = its centre). c: "carve" = the question being cut
      // (strokes appear) · "heat" = a glowing bronze rod against it · "crack" = cracks spread from the hot spot ·
      // "cracked" = cracks done · "read" = cracks done and the answer column cut beside them
      const mode = p.c ?? "carve";
      const k = c.t;
      const strokes = [
        "M -120 -60 L -120 30", "M -132 -40 L -108 -40", "M -134 0 L -106 10",
        "M -80 -70 Q -64 -40 -80 -10 Q -96 20 -80 40", "M -88 -30 L -70 -30",
        "M 100 -70 L 100 40", "M 86 -50 L 114 -60", "M 84 -10 L 116 -14", "M 90 26 L 112 22",
      ];
      const nQ = mode === "carve" ? Math.floor(Math.min(1, k * 1.25) * 5) : 5;
      const hot = { x: -20, y: -10 };
      const cracks = ["M 0 0 L 30 -18 L 52 -16 L 70 -40", "M 0 0 L -10 30 L 6 54 L -4 80", "M 0 0 L 34 14 L 60 40", "M 30 -18 L 40 -50"];
      const crackK = mode === "crack" ? Math.min(1, Math.max(0, (k - 0.08) / 0.5)) : mode === "read" || mode === "cracked" ? 1 : 0;
      return T(
        <g {...st}>
          <rect x={-200} y={110} width={400} height={30} fill="#5a3a24" />
          <path d="M -170 -100 Q -190 0 -160 110 L 160 110 Q 190 0 170 -100 Q 0 -150 -170 -100 Z" fill="#efe0b8" />
          <path d="M 0 -128 L 0 110 M -175 -30 L 175 -30 M -178 40 L 178 40" fill="none" stroke="#c9b383" strokeWidth={3} />
          {strokes.slice(0, nQ).map((d, i) => (
            <path key={i} d={d} fill="none" stroke="#5a3a24" strokeWidth={5} />
          ))}
          {(mode === "read") && strokes.slice(5).map((d, i) => (
            <path key={`a${i}`} d={d} fill="none" stroke={P.crimson} strokeWidth={5} opacity={Math.min(1, Math.max(0, k * 3 - i * 0.6))} />
          ))}
          <g transform={`translate(${hot.x} ${hot.y})`}>
            {cracks.map((d, i) => (
              <path key={i} d={d} fill="none" stroke="#2a1d12" strokeWidth={4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crackK} />
            ))}
            {mode === "crack" && k < 0.3 && <circle cx={0} cy={0} r={20 + 180 * k} fill="none" stroke="#fff3c0" strokeWidth={10 * (1 - k / 0.3)} />}
            {(mode === "heat" || (mode === "crack" && k < 0.15)) && (
              <g>
                <circle cx={0} cy={0} r={34 + 4 * Math.sin(c.sec * 12)} fill="#ff7a2a" opacity={0.45} stroke="none" />
                <line x1={0} y1={0} x2={150} y2={-260} stroke="#7a5a32" strokeWidth={14} />
                <line x1={0} y1={0} x2={46} y2={-80} stroke="#ff5a1a" strokeWidth={14} />
                <line x1={0} y1={0} x2={24} y2={-42} stroke="#ffe08a" strokeWidth={8} />
                {[0, 1, 2].map((j) => (
                  <path key={j} d={`M ${-10 + j * 14} ${-30 - ((c.sec * 60 + j * 30) % 90)} q 8 -12 0 -24`} fill="none" stroke="#d8d0c0" strokeWidth={4} opacity={0.6} />
                ))}
              </g>
            )}
          </g>
          {mode === "carve" && k < 0.85 && (
            <g transform={`translate(${-120 + 40 * Math.sin(c.sec * 5)} ${-40 + 30 * Math.cos(c.sec * 4)})`}>
              <line x1={0} y1={0} x2={70} y2={-180} stroke="#b8862e" strokeWidth={10} />
              <path d="M -4 6 L 8 -10 L 0 -14 Z" fill="#7a5a32" strokeWidth={2} />
            </g>
          )}
        </g>,
      );
    }
    case "glyphs": { // 08 China: four oracle-bone pictograms on bone tiles (person, sun, moon, tree); c: "morph" = each
      // dissolves into the same character today (the same in simplified and traditional script)
      const morph = p.c === "morph";
      const ancient = [
        <g key="ren"><path d="M 10 -70 Q -6 -20 -40 60 M 0 -16 Q 30 20 40 60" /></g>,
        <g key="ri"><ellipse cx={0} cy={0} rx={52} ry={60} /><line x1={-10} y1={0} x2={10} y2={0} /></g>,
        <g key="yue"><path d="M 20 -70 Q -60 -30 -30 60 Q 30 40 20 -70 Z" /><line x1={-6} y1={-10} x2={10} y2={0} /></g>,
        <g key="mu"><path d="M 0 -76 L 0 76 M 0 -20 L -40 -64 M 0 -20 L 40 -64 M 0 30 L -40 72 M 0 30 L 40 72" /></g>,
      ];
      const modern = ["人", "日", "月", "木"];
      const names = ["person", "sun", "moon", "tree"];
      return T(
        <g>
          {ancient.map((g, i) => {
            const x = -540 + i * 360;
            const m = morph ? Math.min(1, Math.max(0, (c.t - 0.15 - i * 0.08) / 0.3)) : 0;
            return (
              <g key={i} transform={`translate(${x} 0)`}>
                <rect x={-130} y={-150} width={260} height={300} rx={26} fill="#efe0b8" stroke={INK} strokeWidth={4} />
                <g fill="none" stroke="#5a3a24" strokeWidth={9} strokeLinecap="round" opacity={1 - m} transform={`scale(${1 - 0.15 * m})`}>
                  {g}
                </g>
                <text x={0} y={60} textAnchor="middle" fontSize={190} fontFamily="'Microsoft YaHei','SimHei','Noto Sans CJK SC',sans-serif" fill={P.crimson} opacity={m}>
                  {modern[i]}
                </text>
                <text x={0} y={200} textAnchor="middle" fontSize={44} fontFamily={HAND} fill="#fff6e0">
                  {names[i]}
                </text>
              </g>
            );
          })}
        </g>,
      );
    }
    case "heavenlight": { // 08 China: Heaven's favour — a shaft of gold light from a break in the clouds onto the spot
      // below (origin = the ground point it lands on). c: "fade" = the light goes out over the shot; "on" = it appears
      const on = p.c === "fade" ? 1 - Math.min(1, c.t * 1.6) : p.c === "on" ? Math.min(1, c.t * 2.5) : 1;
      return T(
        <g opacity={on}>
          <defs>
            <linearGradient id="heaven-beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#fff2b0" stopOpacity={0.85} />
              <stop offset="1" stopColor="#ffd34d" stopOpacity={0.15} />
            </linearGradient>
          </defs>
          <path d="M -90 -1100 L 90 -1100 L 230 20 L -230 20 Z" fill="url(#heaven-beam)" />
          {[0, 1, 2, 3, 4].map((k) => (
            <circle key={k} cx={-150 + k * 75} cy={-200 - ((c.sec * 80 + k * 160) % 800)} r={6} fill="#fff6c8" opacity={0.8} />
          ))}
          <ellipse cx={0} cy={10} rx={240} ry={30} fill="#ffe680" opacity={0.5} />
        </g>,
      );
    }
    case "granary": // 08 China: a round granary on stilts with a conical thatched roof, sacks of grain at its foot
      return T(
        <g {...st}>
          <rect x={-100} y={-60} width={14} height={60} fill="#6b4a2b" />
          <rect x={86} y={-60} width={14} height={60} fill="#6b4a2b" />
          <rect x={-120} y={-260} width={240} height={200} rx={20} fill="#c99a62" />
          {[-220, -180, -140, -100].map((yy) => (
            <line key={yy} x1={-120} y1={yy} x2={120} y2={yy} stroke="#9a6a3e" strokeWidth={3} />
          ))}
          <path d="M -160 -250 L 0 -400 L 160 -250 Z" fill="#d9b25a" />
          {[-60, 0, 60].map((x) => (
            <path key={x} d={`M ${x - 40} 0 Q ${x - 46} -54 ${x} -60 Q ${x + 46} -54 ${x + 40} 0 Z`} fill="#e8d2a0" />
          ))}
        </g>,
      );
    case "cycle": { // 08 China: the dynastic cycle as a dial — six segments, a pointer sweeping from segment a to b over the
      // shot (a/b may run past 6 for whole turns); c: "crack" = cracks splinter across the dial
      const labels = ["RISE", "GOLDEN AGE", "CORRUPTION", "DISASTER", "REBELLION", "NEW DYNASTY"];
      const cols = ["#7fbf5a", P.gold, "#d98a3a", "#c0503a", P.crimson, "#2552c4"];
      const a0 = p.a ?? 0;
      const b0 = p.b ?? a0;
      const e = c.t < 0.85 ? (c.t / 0.85) * (c.t / 0.85) * (3 - 2 * (c.t / 0.85)) : 1;
      const pos = a0 + (b0 - a0) * e;
      const cur = ((Math.round(pos) % 6) + 6) % 6;
      const R = 360;
      const seg = (i: number) => {
        const s0 = ((i - 0.5) / 6) * Math.PI * 2 - Math.PI / 2;
        const s1 = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI / 2;
        return `M 0 0 L ${R * Math.cos(s0)} ${R * Math.sin(s0)} A ${R} ${R} 0 0 1 ${R * Math.cos(s1)} ${R * Math.sin(s1)} Z`;
      };
      const ang = (pos / 6) * 360;
      const crack = p.c === "crack" ? Math.min(1, c.t * 1.8) : 0;
      return T(
        <g>
          {labels.map((l, i) => (
            <path key={l} d={seg(i)} fill={cols[i]} stroke={INK} strokeWidth={4} opacity={i === cur ? 1 : 0.55} />
          ))}
          <circle cx={0} cy={0} r={R * 0.42} fill={"#f7e8c6"} stroke={INK} strokeWidth={4} />
          {labels.map((l, i) => {
            const am = (i / 6) * Math.PI * 2 - Math.PI / 2;
            return (
              <text key={l} x={R * 0.72 * Math.cos(am)} y={R * 0.72 * Math.sin(am) + 12} textAnchor="middle" fontFamily={HAND} fontSize={i === cur ? 40 : 32} fill={INK} fontWeight={i === cur ? 700 : 400}>
                {l}
              </text>
            );
          })}
          <g transform={`rotate(${ang})`}>
            <path d="M -14 0 L 0 -140 L 14 0 Z" fill={INK} />
          </g>
          <circle cx={0} cy={0} r={22} fill={P.gold} stroke={INK} strokeWidth={4} />
          <text x={0} y={R * 0.42 - 40} textAnchor="middle" fontFamily={HAND} fontSize={30} fill={INK}>the dynastic cycle</text>
          {crack > 0 &&
            ["M 0 0 L 90 -60 L 150 -40 L 260 -150", "M 0 0 L -70 80 L -60 170 L -180 260", "M 0 0 L 120 70 L 230 60", "M 90 -60 L 110 -170", "M -70 80 L -200 60"].map((d, i) => (
              <path key={i} d={d} fill="none" stroke={INK} strokeWidth={6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />
            ))}
        </g>,
      );
    }
    case "arrows": { // 08 China: a crossbow volley — a cloud of bolts arcing left → right over the shot, repeating
      const n = 26;
      return T(
        <g stroke={INK} strokeLinecap="round">
          {Array.from({ length: n }, (_, k) => {
            const ph = ((c.sec * 0.9 + (k * 0.37) % 1) % 1);
            const x = -700 + 1400 * ph + ((k * 53) % 120);
            const y = -220 - 260 * Math.sin(Math.PI * ph) + ((k * 37) % 140);
            const slope = Math.atan2(-260 * Math.PI * Math.cos(Math.PI * ph), 1400) * (180 / Math.PI);
            return (
              <g key={k} transform={`translate(${x} ${y}) rotate(${slope})`}>
                <line x1={-34} y1={0} x2={20} y2={0} strokeWidth={4} />
                <path d="M 20 -6 L 34 0 L 20 6 Z" fill="#7a7f86" strokeWidth={2} />
              </g>
            );
          })}
        </g>,
      );
    }
    case "standards": { // 08 China: Qin standardisation — four tiles (script · coins · weights · axles), each showing three
      // regional variants; tiles a..b (counts, over the shot) snap to one standard form with a gold frame
      const a0 = p.a ?? 0;
      const b0 = p.b ?? a0;
      const done = a0 + (b0 - a0) * Math.min(1, c.t / 0.8);
      const names = ["SCRIPT", "MONEY", "WEIGHTS", "AXLES"];
      const variant = (cat: number, v: number) => {
        const col = "#5a3a24";
        if (cat === 0) // three different ways of writing one word
          return [<path key="s" d="M -20 -30 L 20 -30 M 0 -40 L 0 30 M -24 10 L 24 4" />, <path key="s" d="M -22 -34 Q 0 -10 -18 30 M 18 -34 Q -4 -6 20 30 M -26 0 L 26 0" />, <path key="s" d="M 0 -40 L -24 30 M 0 -40 L 24 30 M -14 2 L 14 2" />][v];
        if (cat === 1) // spade money · knife money · round coin with a square hole
          return [<path key="m" d="M -18 -34 L 18 -34 L 14 -6 L 24 34 L 6 34 L 0 14 L -6 34 L -24 34 L -14 -6 Z" fill="#b8862e" stroke={col} />, <path key="m" d="M -30 30 Q -6 -40 28 -36 L 30 -26 Q 0 -20 -16 34 Z" fill="#b8862e" stroke={col} />, <g key="m"><circle r={32} fill="#b8862e" stroke={col} /><rect x={-9} y={-9} width={18} height={18} fill="#efe0b8" stroke={col} /></g>][v];
        if (cat === 2) // weights: a bell, a cube, a lumpy stone
          return [<path key="w" d="M -24 30 Q -26 -20 0 -30 Q 26 -20 24 30 Z" fill="#7a7f86" stroke={col} />, <rect key="w" x={-24} y={-24} width={48} height={52} fill="#7a7f86" stroke={col} />, <path key="w" d="M -30 26 Q -34 -10 -6 -24 Q 30 -30 28 8 Q 26 32 -30 26 Z" fill="#7a7f86" stroke={col} />][v];
        // axles: wheel pairs at three different track widths
        const wdt = [36, 52, 26][v];
        return <g key="x"><line x1={-wdt} y1={0} x2={wdt} y2={0} stroke={col} strokeWidth={5} /><circle cx={-wdt} cy={0} r={16} fill="#a0784a" stroke={col} /><circle cx={wdt} cy={0} r={16} fill="#a0784a" stroke={col} /></g>;
      };
      return T(
        <g>
          {names.map((n, cat) => {
            const k = Math.min(1, Math.max(0, done - cat));
            const x = -630 + cat * 420;
            return (
              <g key={n} transform={`translate(${x} 0)`}>
                <rect x={-180} y={-230} width={360} height={430} rx={24} fill="#efe0b8" stroke={k > 0.5 ? P.gold : INK} strokeWidth={k > 0.5 ? 12 : 4} />
                <text x={0} y={-176} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>{n}</text>
                {[0, 1, 2].map((v) => (
                  <g key={v} transform={`translate(0 ${-90 + v * 100}) scale(1.4)`} fill="none" stroke="#5a3a24" strokeWidth={5} strokeLinecap="round">
                    <g opacity={1 - k}>{variant(cat, v)}</g>
                    <g opacity={k}>{variant(cat, [0, 2, 0, 0][cat])}</g>
                  </g>
                ))}
                <text x={0} y={180} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={k > 0.5 ? P.crimson : "#8a6a44"}>{k > 0.5 ? "one standard" : "every region its own"}</text>
              </g>
            );
          })}
        </g>,
      );
    }
    case "rampart": { // 08 China: a rammed-earth frontier wall being built — earth layers rising inside a timber frame
      // (a..b = the share of the wall's height built over the shot); origin = the wall's foot in the middle
      const h = 300 * Math.min(1, (p.a ?? 0.4) + ((p.b ?? 0.8) - (p.a ?? 0.4)) * c.t);
      return T(
        <g {...st}>
          <path d={`M -900 0 L -900 ${-h} L 900 ${-h - 20} L 900 0 Z`} fill="#c99a62" />
          {Array.from({ length: Math.floor(h / 30) }, (_, r) => (
            <line key={r} x1={-900} y1={-30 * (r + 1)} x2={900} y2={-30 * (r + 1) - 2} stroke="#a8743a" strokeWidth={3} />
          ))}
          {[-700, -350, 0, 350, 700].map((x) => (
            <g key={x}>
              <line x1={x} y1={0} x2={x} y2={-h - 90} stroke="#6b4a2b" strokeWidth={10} />
              <line x1={x - 60} y1={-h - 40} x2={x + 60} y2={-h - 40} stroke="#6b4a2b" strokeWidth={8} />
            </g>
          ))}
        </g>,
      );
    }
    case "slips": // 08 China: a pile of books made of bamboo slips (rolled bundles tied with cord); c: "burn" = on fire
      return T(
        <g {...st}>
          {[[-90, 0], [0, -6], [90, 0], [-45, -46], [45, -46], [0, -90]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y})`}>
              <rect x={-50} y={-40} width={100} height={40} rx={14} fill={p.c === "burn" ? "#8a6a3a" : "#d9b86a"} />
              {[-30, -10, 10, 30].map((xx) => (
                <line key={xx} x1={xx} y1={-40} x2={xx} y2={0} stroke="#9a7a3a" strokeWidth={2} />
              ))}
              <line x1={-50} y1={-20} x2={50} y2={-20} stroke={P.crimson} strokeWidth={3} />
            </g>
          ))}
          {p.c === "burn" &&
            [-80, -20, 40, 90].map((x, i) => (
              <path key={x} d={`M ${x - 30} -40 Q ${x - 34} ${-120 - 20 * Math.sin(c.sec * 7 + i)} ${x} ${-180 - 30 * Math.sin(c.sec * 5 + i)} Q ${x + 34} -110 ${x + 30} -40 Z`} fill={i % 2 ? "#f08a2a" : P.gold} />
            ))}
        </g>,
      );
    case "mercury": { // 08 China: the alchemist's bronze cauldron brimming with swirling liquid mercury (shimmering silver)
      const sw = c.sec * 1.6;
      return T(
        <g {...st}>
          <path d="M -150 -150 L 150 -150 Q 144 -40 0 -34 Q -144 -40 -150 -150 Z" fill="#5f8f74" />
          {[-90, 0, 90].map((x) => (
            <path key={x} d={`M ${x - 16} -50 L ${x * 1.15 - 12} 40 L ${x * 1.15 + 12} 40 L ${x + 16} -50 Z`} fill="#5f8f74" />
          ))}
          <ellipse cx={0} cy={-150} rx={150} ry={30} fill="#c9d2da" />
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={30 * Math.cos(sw + k * 2)} cy={-150} rx={110 - k * 32} ry={20 - k * 5} fill="none" stroke={k % 2 ? "#ffffff" : "#8a96a2"} strokeWidth={4} />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <circle key={`s${k}`} cx={-90 + k * 60} cy={-160 - 6 * Math.abs(Math.sin(c.sec * 3 + k))} r={6} fill="#ffffff" stroke="none" opacity={0.9} />
          ))}
        </g>,
      );
    }
    case "qinboat": { // 08 China: a wooden boat with one battened mat sail (Qin–Han era), rocking; b = speed px/s along f
      const dx = (p.b ?? 0) * c.sec;
      return (
        <g transform={`translate(${p.x + dx * f} ${p.y}) scale(${s * f} ${s}) rotate(${Math.sin(c.sec * 1.3) * 2})`} {...st}>
          <path d="M -220 -50 L 230 -60 Q 200 30 0 34 Q -190 30 -220 -50 Z" fill="#7a5230" />
          <line x1={-200} y1={-40} x2={210} y2={-48} stroke="#5a3a1e" strokeWidth={4} />
          <line x1={10} y1={-56} x2={10} y2={-330} strokeWidth={8} />
          <path d="M -110 -310 L 120 -320 L 130 -80 L -100 -70 Z" fill="#d9b86a" />
          {[-270, -220, -170, -120].map((yy) => (
            <line key={yy} x1={-106} y1={yy + 8} x2={124} y2={yy} stroke="#8a6a3a" strokeWidth={4} />
          ))}
        </g>
      );
    }
    case "silk": // 08 China: bolts of silk unrolled in the air — long shimmering ribbons waving (c = colours "a,b,c")
      return T(
        <g>
          {(p.c ?? "#dc3b33,#f7bd2f,#2552c4,#2a9a6a").split(",").map((col, i) => {
            const y0 = -300 + i * 140;
            const d = Array.from({ length: 13 }, (_, k) => {
              const x = -700 + k * 115;
              const y = y0 + 40 * Math.sin(c.sec * 2.2 + k * 0.6 + i);
              return `${k === 0 ? "M" : "L"} ${x} ${y}`;
            }).join(" ");
            return (
              <g key={i}>
                <path d={d} fill="none" stroke={INK} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke={col} strokeWidth={58} strokeLinecap="round" strokeLinejoin="round" />
                <path d={d} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.35 + 0.25 * Math.sin(c.sec * 3 + i)} strokeDasharray="60 140" strokeDashoffset={-c.sec * 120} />
              </g>
            );
          })}
        </g>,
      );
    case "camel": { // 08 China: a Bactrian camel walking with bolts of silk strapped between its humps; b = speed px/s
      const dx = (p.b ?? 0) * c.sec;
      const sw = Math.sin(c.sec * 4 + p.x) * 14;
      return (
        <g transform={`translate(${p.x + dx * f} ${p.y}) scale(${s * f} ${s})`} {...st}>
          {[[-80, 1], [-40, -1], [70, 1], [110, -1]].map(([lx, ph], i) => (
            <line key={i} x1={lx} y1={-150} x2={lx + sw * ph} y2={0} strokeWidth={14} stroke="#b08a50" />
          ))}
          <path d="M -130 -150 Q -150 -260 -70 -270 Q -40 -330 0 -270 Q 40 -330 80 -270 Q 150 -260 140 -150 Z" fill="#c99a5a" />
          <path d="M 130 -200 Q 190 -230 200 -330 Q 210 -380 250 -380 L 270 -360 Q 240 -340 236 -300 Q 220 -200 140 -160 Z" fill="#c99a5a" />
          <circle cx={248} cy={-364} r={5} fill={INK} />
          <rect x={-60} y={-300} width={70} height={40} rx={10} fill={P.crimson} />
          <rect x={-50} y={-338} width={60} height={36} rx={10} fill={P.gold} />
        </g>
      );
    }
    case "silktree": // 08 China: the Roman fantasy — silk combed off the leaves of a magic tree in the far east
      return T(
        <g {...st}>
          <path d="M -30 0 L -22 -260 L 22 -260 L 30 0 Z" fill="#7a5230" />
          {[[-140, -330, 130], [0, -400, 150], [140, -330, 130], [-60, -250, 110], [70, -250, 110]].map(([x, y, r], i) => (
            <circle key={i} cx={x} cy={y} r={r} fill={i % 2 ? "#4f9a4a" : "#5fae54"} />
          ))}
          {[[-200, -280, "#dc3b33"], [-90, -300, "#f7bd2f"], [30, -320, "#2552c4"], [150, -280, "#dc3b33"], [220, -300, "#9a3ac0"]].map(([x, y, col], i) => (
            <path key={`s${i}`} d={`M ${x} ${y} Q ${Number(x) + 20 * Math.sin(c.sec * 2 + i)} ${Number(y) + 80} ${x} ${Number(y) + 170}`} fill="none" stroke={String(col)} strokeWidth={14} />
          ))}
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <path key={`t${k}`} d={`M ${-220 + k * 90} ${-470 + (k % 2) * 40} l 8 -16 l 8 16 l -8 16 Z`} fill="#fff6c0" strokeWidth={2} opacity={0.5 + 0.5 * Math.sin(c.sec * 4 + k)} />
          ))}
        </g>,
      );
    case "pulpvat": // 08 China: Cai Lun's paper vat — a wooden tub of grey-white pulp with a bamboo mould being lifted
      return T(
        <g {...st}>
          <path d="M -200 -170 L 200 -170 L 180 0 L -180 0 Z" fill="#8a5a32" />
          {[-140, -70, 0, 70, 140].map((x) => (
            <line key={x} x1={x} y1={-170} x2={x * 0.9} y2={0} stroke="#6b4226" strokeWidth={3} />
          ))}
          <ellipse cx={0} cy={-170} rx={200} ry={30} fill="#e8e4d6" />
          {[0, 1, 2].map((k) => (
            <ellipse key={k} cx={30 * Math.cos(c.sec * 1.5 + k * 2)} cy={-170} rx={140 - k * 40} ry={16 - k * 4} fill="none" stroke="#c9c2ae" strokeWidth={3} />
          ))}
          <g transform={`translate(0 ${-200 - 40 * Math.max(0, Math.sin(c.sec * 1.4))})`}>
            <rect x={-130} y={-12} width={260} height={24} fill="#d9b86a" />
            {[-100, -60, -20, 20, 60, 100].map((x) => (
              <line key={x} x1={x} y1={-12} x2={x} y2={12} stroke="#9a7a3a" strokeWidth={2} />
            ))}
          </g>
        </g>,
      );
    case "paperrack": // 08 China: fresh sheets of paper drying in the sun on a wall / rack (a..b = sheets appearing)
      return T(
        <g {...st}>
          <line x1={-420} y1={-300} x2={420} y2={-300} stroke="#6b4a2b" strokeWidth={10} />
          {[-380, -220, -60, 100, 260].map((x, i) => {
            const k = Math.min(1, Math.max(0, (c.t - (p.a ?? 0) - i * 0.08) / 0.12));
            return <rect key={x} x={x} y={-292} width={130} height={170} fill="#fbf6e6" opacity={k} transform={`rotate(${2 * Math.sin(c.sec + i)} ${x + 65} -292)`} />;
          })}
          <line x1={-420} y1={-300} x2={-420} y2={0} stroke="#6b4a2b" strokeWidth={10} />
          <line x1={420} y1={-300} x2={420} y2={0} stroke="#6b4a2b" strokeWidth={10} />
        </g>,
      );
    case "curtain": // 08 China: a hanging silk curtain (see-through gold gauze on a red rail) — drawn in `front` so the
      // person behind it shows through; origin = the bottom middle
      return T(
        <g>
          <rect x={-260} y={-620} width={520} height={24} fill="#a8322a" stroke={INK} strokeWidth={3.5} />
          {Array.from({ length: 9 }, (_, k) => {
            const x = -250 + k * 62;
            const sw = 6 * Math.sin(c.sec * 1.4 + k);
            return <path key={k} d={`M ${x} -596 Q ${x + 31 + sw} -300 ${x} 0 L ${x + 62} 0 Q ${x + 31 + sw} -300 ${x + 62} -596 Z`} fill="#f7d77a" opacity={0.42} stroke="#c9a040" strokeWidth={2} />;
          })}
        </g>,
      );
    case "boom": { // 08 China: an explosion — a white-gold flash, a ring, flying sparks, then a smoke cloud; a = start
      // (shot fraction). Origin = its centre
      const k = Math.max(0, c.t - (p.a ?? 0.3)) * 4;
      if (k <= 0) return null;
      const f1 = Math.max(0, 1 - k);
      return T(
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={Math.cos(i * 1.1) * 120 * Math.min(1, k)} cy={-60 - Math.sin(i * 1.7) * 80 * Math.min(1, k) - 40 * Math.min(2, k)} r={70 + 40 * Math.min(1.5, k)} fill="#8a8a8a" opacity={Math.min(0.75, k * 0.8)} />
          ))}
          <circle cx={0} cy={0} r={60 + 360 * Math.min(1, k)} fill="#fff3b0" opacity={f1 * 0.9} />
          <circle cx={0} cy={0} r={40 + 420 * Math.min(1, k)} fill="none" stroke="#f7bd2f" strokeWidth={18 * f1} />
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i / 14) * Math.PI * 2;
            const r = 80 + 380 * Math.min(1, k);
            return <line key={`s${i}`} x1={Math.cos(a) * r * 0.7} y1={Math.sin(a) * r * 0.7} x2={Math.cos(a) * r} y2={Math.sin(a) * r} stroke="#f08a2a" strokeWidth={8} opacity={f1} strokeLinecap="round" />;
          })}
        </g>,
      );
    }
    case "fireworks": // 08 China: Song fireworks — coloured starbursts blooming and fading in turn over the sky
      return T(
        <g strokeLinecap="round">
          {[[-500, -80, "#f7bd2f", 0], [0, -200, "#dc3b33", 0.45], [520, -60, "#5fd0ff", 0.9], [-260, -260, "#9a3ac0", 1.3], [300, -300, "#7fdf5a", 1.7]].map(([x, y, col, ph], i) => {
            const k = (c.sec * 0.55 + Number(ph) * 0.5) % 1;
            const r = 30 + 170 * Math.sqrt(k);
            return (
              <g key={i} transform={`translate(${x} ${y})`} opacity={1 - k}>
                {Array.from({ length: 14 }, (_, j) => {
                  const a = (j / 14) * Math.PI * 2;
                  return <line key={j} x1={Math.cos(a) * r * 0.55} y1={Math.sin(a) * r * 0.55 + 40 * k * k} x2={Math.cos(a) * r} y2={Math.sin(a) * r + 60 * k * k} stroke={String(col)} strokeWidth={7} />;
                })}
                <circle r={14 * (1 - k)} fill="#fff6c0" />
              </g>
            );
          })}
        </g>,
      );
    case "trebuchet": { // 08 China: a counterweight trebuchet; the arm swings and throws a stone up and to the right
      const ph = (c.sec * 0.5) % 1;
      const ang = ph < 0.3 ? -60 + (ph / 0.3) * 150 : 90 - ((ph - 0.3) / 0.7) * 150;
      const fly = ph > 0.25 && ph < 0.8 ? (ph - 0.25) / 0.55 : -1;
      return T(
        <g {...st}>
          <path d="M -160 0 L -20 -300 L 20 -300 L 160 0" fill="none" strokeWidth={14} stroke="#6b4a2b" />
          <line x1={-180} y1={0} x2={180} y2={0} strokeWidth={14} stroke="#6b4a2b" />
          <g transform={`translate(0 -300) rotate(${ang})`}>
            <line x1={-120} y1={0} x2={300} y2={0} strokeWidth={14} stroke="#8a5a32" />
            <rect x={-200} y={-10} width={90} height={110} fill="#6a6a70" />
          </g>
          <circle cx={0} cy={-300} r={14} fill="#3a2418" />
          {fly >= 0 && <circle cx={200 + 900 * fly} cy={-560 - 420 * Math.sin(Math.PI * fly) + 500 * fly} r={26} fill="#7a7a80" />}
        </g>,
      );
    }
    case "caste": { // 08 China: the Yuan four-tier ethnic order as a pyramid; tiers a..b light up over the shot (counts)
      const tiers = [["MONGOLS", "#2552c4"], ["CENTRAL ASIANS", "#2a9a6a"], ["NORTHERN CHINESE", "#d98a3a"], ["SOUTHERN CHINESE", "#dc3b33"]];
      const on = (p.a ?? 0) + ((p.b ?? 4) - (p.a ?? 0)) * Math.min(1, c.t / 0.8);
      return T(
        <g>
          {tiers.map(([name, col], i) => {
            const k = Math.min(1, Math.max(0, on - i));
            const w = 260 + i * 190;
            const y = -380 + i * 130;
            return (
              <g key={name} opacity={0.25 + 0.75 * k}>
                <path d={`M ${-w / 2} ${y + 120} L ${-w / 2 + 70} ${y} L ${w / 2 - 70} ${y} L ${w / 2} ${y + 120} Z`} fill={col} stroke={INK} strokeWidth={4} />
                <text x={0} y={y + 76} textAnchor="middle" fontFamily={HAND} fontSize={i === 0 ? 38 : 44} fill="#ffffff" stroke={INK} strokeWidth={6} paintOrder="stroke" strokeLinejoin="round">{name}</text>
              </g>
            );
          })}
          <text x={0} y={180} textAnchor="middle" fontFamily={HAND} fontSize={34} fill={INK}>the majority — at the very bottom</text>
        </g>,
      );
    }
    case "mats": // 08 China: three rolled straw mats lying on the ground
      return T(
        <g {...st}>
          {[-170, 0, 170].map((x) => (
            <g key={x}>
              <rect x={x - 70} y={-46} width={140} height={46} rx={22} fill="#d9b86a" />
              {[-40, -15, 10, 35].map((xx) => (
                <line key={xx} x1={x + xx} y1={-46} x2={x + xx} y2={0} stroke="#a8823a" strokeWidth={3} />
              ))}
              <line x1={x - 70} y1={-23} x2={x + 70} y2={-23} stroke="#8a6a2a" strokeWidth={3} />
            </g>
          ))}
        </g>,
      );
    case "treasureship": { // 08 China: a Ming treasure ship — a huge high-sterned junk with nine masts of red battened
      // sails, rocking; b = speed px/s along f
      const dx = (p.b ?? 0) * c.sec;
      const masts = [-330, -250, -170, -90, -10, 70, 150, 230, 300];
      return (
        <g transform={`translate(${p.x + dx * f} ${p.y}) scale(${s * f} ${s}) rotate(${Math.sin(c.sec * 1.1 + p.x) * 1.5})`} {...st}>
          <path d="M -420 -80 L -380 -150 L 360 -150 L 440 -210 L 420 -80 Q 0 40 -420 -80 Z" fill="#8a4a22" />
          <line x1={-400} y1={-120} x2={420} y2={-130} stroke="#5a2a12" strokeWidth={5} />
          {masts.map((x, i) => {
            const h = i === 4 ? 420 : 300 + ((i * 47) % 90);
            return (
              <g key={x}>
                <line x1={x} y1={-150} x2={x} y2={-150 - h} strokeWidth={6} />
                <path d={`M ${x - 46} ${-150 - h + 20} L ${x + 46} ${-150 - h + 26} L ${x + 50} ${-200} L ${x - 50} ${-196} Z`} fill="#c0392b" />
                {[0.25, 0.5, 0.75].map((q) => (
                  <line key={q} x1={x - 48} y1={-150 - h + 20 + (h - 180) * q} x2={x + 48} y2={-150 - h + 26 + (h - 180) * q} stroke="#7a1f1a" strokeWidth={3} />
                ))}
              </g>
            );
          })}
        </g>
      );
    }
    case "shipcompare": { // 08 China: Zheng He's treasure ship (reported up to ~400 ft) next to Columbus's Santa Maria
      // (~85 ft) at the same scale, with a length bar under each
      const W = 1400;
      const sm = (85 / 400) * W;
      return T(
        <g>
          <g transform={`translate(${W / 2 - 700} 0) scale(${W / 880} ${W / 880})`}>
            <path d="M -440 -80 L -400 -150 L 380 -150 L 460 -210 L 440 -80 Q 0 40 -440 -80 Z" fill="#8a4a22" stroke={INK} strokeWidth={3.5} />
            {[-330, -250, -170, -90, -10, 70, 150, 230, 300].map((x, i) => (
              <g key={x}>
                <line x1={x} y1={-150} x2={x} y2={-450 - (i === 4 ? 100 : (i * 31) % 70)} stroke={INK} strokeWidth={6} />
                <rect x={x - 44} y={-430 - (i === 4 ? 100 : (i * 31) % 70)} width={88} height={240} fill="#c0392b" stroke={INK} strokeWidth={3} />
              </g>
            ))}
          </g>
          <line x1={-700} y1={60} x2={700} y2={60} stroke={INK} strokeWidth={6} />
          <text x={0} y={120} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={INK}>Zheng He's treasure ship — reported up to ~400 ft</text>
          <g transform={`translate(${-700 + sm / 2} 300)`}>
            <path d={`M ${-sm / 2} -40 L ${sm / 2} -40 L ${sm / 2 - 20} 0 L ${-sm / 2 + 20} 0 Z`} fill="#6b4226" stroke={INK} strokeWidth={3} />
            {[-0.25, 0.05, 0.3].map((q) => (
              <g key={q}>
                <line x1={q * sm} y1={-40} x2={q * sm} y2={-150} stroke={INK} strokeWidth={4} />
                <rect x={q * sm - 26} y={-140} width={52} height={70} fill="#f4f0e6" stroke={INK} strokeWidth={2.5} />
              </g>
            ))}
            <line x1={-sm / 2} y1={30} x2={sm / 2} y2={30} stroke={INK} strokeWidth={6} />
          </g>
          <text x={-700 + sm + 30} y={300} fontFamily={HAND} fontSize={40} fill={INK}>Columbus's Santa Maria — about 85 ft</text>
        </g>,
      );
    }
    case "gunboat": { // 08 China: an iron-hulled steam gunboat (the Nemesis type): black hull, paddle box, a tall smoking
      // funnel, two masts, a gun flashing now and then; b = speed px/s along f
      const dx = (p.b ?? 0) * c.sec;
      const fire = (c.sec * 0.6) % 1 < 0.12;
      return (
        <g transform={`translate(${p.x + dx * f} ${p.y}) scale(${s * f} ${s}) rotate(${Math.sin(c.sec * 1.2) * 1.2})`} {...st}>
          <path d="M -380 -70 L 400 -70 L 360 20 L -350 20 Z" fill="#1f1f24" />
          <line x1={-380} y1={-50} x2={400} y2={-50} stroke="#c0392b" strokeWidth={6} />
          <path d="M -60 -70 A 80 80 0 0 1 100 -70 Z" fill="#3a3a44" />
          <rect x={-30} y={-280} width={50} height={210} fill="#2a2a30" />
          {[0, 1, 2].map((k) => (
            <circle key={k} cx={-5 + 40 * k + 20 * Math.sin(c.sec + k)} cy={-310 - k * 60 - ((c.sec * 30) % 40)} r={34 + k * 12} fill="#6a6a70" opacity={0.75 - k * 0.15} stroke="none" />
          ))}
          <line x1={-240} y1={-70} x2={-240} y2={-340} strokeWidth={6} />
          <line x1={240} y1={-70} x2={240} y2={-320} strokeWidth={6} />
          <rect x={300} y={-96} width={90} height={22} fill="#3a3a44" />
          {fire && <circle cx={420} cy={-86} r={40} fill="#fff3b0" stroke="none" />}
        </g>
      );
    }
    case "furnace": // 08 China, 1958: a crude backyard furnace — a clay-brick cone with flames and smoke, scrap (a wok, a
      // plough blade) piled at its foot
      return T(
        <g {...st}>
          <path d="M -120 0 L -70 -300 L 70 -300 L 120 0 Z" fill="#a8643a" />
          {[-240, -180, -120, -60].map((yy) => (
            <line key={yy} x1={-120 + (yy + 300) * 0.0} y1={yy} x2={120} y2={yy} stroke="#7a4426" strokeWidth={3} />
          ))}
          <rect x={-40} y={-90} width={80} height={90} rx={30} fill="#3a1a0a" />
          <path d={`M -20 -40 Q -24 ${-80 - 8 * Math.sin(c.sec * 8)} 0 ${-90 - 6 * Math.sin(c.sec * 6)} Q 22 -70 20 -40 Z`} fill="#f08a2a" />
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${-30 + k * 30} -300 Q ${-50 + k * 30} ${-360 - 10 * Math.sin(c.sec * 5 + k)} ${-20 + k * 30} -400`} fill="none" stroke="#f08a2a" strokeWidth={10} />
          ))}
          <circle cx={0} cy={-470 - ((c.sec * 30) % 40)} r={50} fill="#7a7a80" opacity={0.7} stroke="none" />
          <path d="M 140 0 Q 200 -50 260 0 Z" fill="#5a5a60" />
          <path d="M -150 -6 L -250 -30 L -240 0 Z" fill="#7a7f86" />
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
    case "cart": // a low wooden cart with two big wheels; c: "sacks" = parked (wheels still), loaded with grain sacks
      return T(
        <g {...st}>
          {p.c === "sacks" &&
            [[-110, 0], [-35, 0], [40, 0], [115, 0], [-70, -1], [5, -1], [80, -1]].map(([x, r], i) => (
              <path key={i} d={`M ${x - 40} ${-80 + r * 62} Q ${x - 46} ${-130 + r * 62} ${x} ${-138 + r * 62} Q ${x + 46} ${-130 + r * 62} ${x + 40} ${-80 + r * 62} Z`} fill={i % 2 ? "#e8d2a0" : "#dcc28a"} />
            ))}
          <rect x={-160} y={-80} width={320} height={34} fill="#8a5a32" />
          <path d="M 160 -64 L 260 -40" strokeWidth={10} />
          {[-100, 100].map((x) => (
            <g key={x} transform={`translate(${x} -40) rotate(${p.c === "sacks" ? 0 : c.sec * 20})`}>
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
          {spec.bare && (
            <path d="M -200 560 L 80 380 L 300 470 L 560 300 L 820 450 L 1100 330 L 1380 460 L 1640 320 L 1900 440 L 2120 380 L 2120 560 Z" fill={tint === "night" ? "#2f4a3a" : tint === "grey" ? "#6f7f6a" : "#5f8a4a"} {...st} strokeWidth={3} />
          )}
          <path d="M -200 540 L 2120 540 L 2120 1300 L -200 1300 Z" fill={tint === "night" ? "#2f4a30" : "#7fbf5a"} {...st} strokeWidth={4} />
          {Array.from({ length: 5 }, (_, r) => (
            <path key={r} d={`M -200 ${600 + r * 70} L 2120 ${590 + r * 72}`} stroke="#a8d0e0" strokeWidth={10} opacity={0.6} />
          ))}
          {Array.from({ length: 50 }, (_, i) => (
            <path key={`s${i}`} d={`M ${(i * 157) % 2100 - 100} ${620 + ((i * 53) % 330)} l -5 -16 m 5 16 l 0 -20 m 0 20 l 6 -15`} stroke="#4f8f3a" strokeWidth={3} fill="none" />
          ))}
          <g {...st}>
            {!spec.bare && (
              <>
                <path d="M 300 620 Q 260 480 290 420 L 340 420 Q 360 500 330 620 Z" fill="#6b4a2b" />
                {[[-80, 0], [0, -60], [80, 10], [-150, 60], [150, 60]].map(([dx, dy], i) => (
                  <ellipse key={i} cx={310 + dx} cy={330 + dy} rx={160} ry={100} fill={i % 2 ? "#3f7a3a" : "#4a8a40"} />
                ))}
                {[200, 260, 360, 420].map((x) => (
                  <line key={x} x1={x} y1={380} x2={x + 6} y2={600} stroke="#6b4a2b" strokeWidth={3} />
                ))}
              </>
            )}
            {spec.bare && [[220, 600, 0.8], [400, 610, 0.65], [1760, 600, 0.75]].map(([x, y, s]) => <Pine key={x} x={x} y={y} s={s} />)}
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
          {!spec.bare && <Palm x={1760} y={600} s={1.0} />}
          {!spec.bare && <Palm x={1900} y={640} s={0.85} />}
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
    case "hkstreet": { // 09 Hong Kong: Possession Street today — a steep street climbing away between towers, shop
      // signboards, a red taxi; no water anywhere in sight
      const night = tint === "night";
      const tower = (x: number, w: number, top: number, col: string, k: number) => (
        <g key={k}>
          <rect x={x} y={top} width={w} height={1100 - top} fill={col} />
          {Array.from({ length: Math.floor((1000 - top) / 46) }, (_, r) =>
            Array.from({ length: Math.max(1, Math.floor((w - 20) / 38)) }, (_, q) => (
              <rect key={`${r}-${q}`} x={x + 14 + q * 38} y={top + 18 + r * 46} width={22} height={26}
                fill={night ? ((r * 7 + q * 3 + k) % 5 ? "#f6d77a" : "#3a4660") : "#cfe3f2"} stroke="none" opacity={0.95} />
            )),
          )}
        </g>
      );
      const signs = [[350, 560, "#dc3b33"], [470, 640, "#f7bd2f"], [1440, 600, "#2552c4"], [1560, 520, "#dc3b33"], [1330, 700, "#f7bd2f"]];
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st} strokeWidth={3}>
            {tower(-200, 260, 80, "#c9c2b6", 1)}
            {tower(60, 300, 200, "#e6ddd0", 2)}
            {tower(1560, 300, 140, "#d7d0c4", 3)}
            {tower(1860, 280, 40, "#bfb8ac", 4)}
            {tower(700, 200, 300, "#ece6da", 5)}
            {tower(1020, 220, 250, "#d9d2c6", 6)}
            <path d="M 360 1100 L 860 610 L 1060 610 L 1560 1100 Z" fill={night ? "#4a4a52" : "#8c8a86"} />
            <path d="M 940 1100 L 955 620 L 965 620 L 980 1100 Z" fill="#f4f1e8" stroke="none" />
            <path d="M 360 1100 L 860 610 L 760 610 L 160 1100 Z" fill={night ? "#6a6560" : "#bdb3a4"} />
            <path d="M 1560 1100 L 1060 610 L 1160 610 L 1760 1100 Z" fill={night ? "#6a6560" : "#bdb3a4"} />
            {signs.map(([x, y, col], i) => (
              <g key={i}>
                <rect x={(x as number) - 34} y={y as number} width={68} height={190} rx={6} fill={col as string} />
                {[0, 1, 2].map((k) => (
                  <rect key={k} x={(x as number) - 18} y={(y as number) + 24 + k * 56} width={36} height={36} rx={4} fill="#fff7e0" stroke="none" opacity={0.9} />
                ))}
              </g>
            ))}
            <g transform="translate(1180 1000)">
              <rect x={-120} y={-70} width={240} height={60} rx={14} fill="#dc3b33" />
              <path d="M -80 -70 L -56 -112 L 56 -112 L 80 -70 Z" fill="#dc3b33" />
              <path d="M -50 -104 L -34 -76 L 34 -76 L 50 -104 Z" fill="#cfe3f2" />
              <circle cx={-70} cy={-8} r={24} fill="#2a2a2a" />
              <circle cx={70} cy={-8} r={24} fill="#2a2a2a" />
            </g>
          </g>
        </>
      );
    }
    case "hkshore": { // 09 Hong Kong: the island's north shore, January 1841 — steep green hills to the Peak, a sandy
      // beach with rocks, stilt huts and sampans; British warships at anchor (bare = no ships: the shore before 1841)
      const sea = tint === "night" ? "#1f3f66" : tint === "dusk" ? "#4f7fae" : tint === "winter" ? "#4f86b8" : "#3f8fd0";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st} strokeWidth={3.5}>
            <path d="M -200 560 Q 100 260 380 330 Q 560 200 760 180 Q 980 170 1120 300 Q 1300 230 1500 330 Q 1800 300 2120 470 L 2120 620 L -200 620 Z" fill="#4f7f45" />
            <path d="M -200 600 Q 200 420 520 470 Q 800 400 1100 470 Q 1500 420 2120 560 L 2120 640 L -200 640 Z" fill="#6f9a52" />
            <path d="M 700 230 L 740 280 M 1180 330 L 1230 380 M 360 360 L 400 410" stroke="#3e6a37" strokeWidth={5} />
          </g>
          <rect x={-200} y={620} width={2320} height={260} fill={sea} />
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} d={`M ${-100 + ((i * 149 + c.sec * 16) % 2200)} ${650 + (i % 6) * 36} q 22 -8 44 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
          <g {...st}>
            {!spec.bare &&
              [[1250, 690, 1], [1650, 660, 0.8], [520, 650, 0.6]].map(([x, y, k], i) => (
                <g key={i} transform={`translate(${x} ${y + 2 * Math.sin(c.sec * 0.9 + i)}) scale(${k})`}>
                  <path d="M -170 0 L 170 0 L 140 46 L -150 46 Z" fill="#2f2a26" />
                  <rect x={-150} y={8} width={290} height={10} fill="#f2e6c8" stroke="none" />
                  {[-80, 10, 100].map((mx) => (
                    <g key={mx}>
                      <line x1={mx} y1={0} x2={mx} y2={-230} strokeWidth={5} />
                      <path d={`M ${mx - 56} -200 Q ${mx} -186 ${mx + 56} -200 L ${mx + 50} -130 Q ${mx} -120 ${mx - 50} -130 Z`} fill="#f4efe2" strokeWidth={2.5} />
                      <path d={`M ${mx - 46} -116 Q ${mx} -104 ${mx + 46} -116 L ${mx + 42} -52 Q ${mx} -44 ${mx - 42} -52 Z`} fill="#f4efe2" strokeWidth={2.5} />
                    </g>
                  ))}
                  <path d="M 100 -230 L 136 -222 L 100 -214 Z" fill="#dc3b33" strokeWidth={2} />
                </g>
              ))}
            {[[300, 770, 1], [880, 800, -1]].map(([x, y, f], i) => (
              <g key={i} transform={`translate(${x} ${y + 3 * Math.sin(c.sec * 1.3 + i)}) scale(${f} 1)`}>
                <path d="M -90 0 Q 0 26 90 0 L 70 -16 L -70 -16 Z" fill="#8a6a44" />
                <path d="M -50 -16 Q -20 -60 30 -60 Q 60 -40 60 -16 Z" fill="#c9a86a" strokeWidth={2.5} />
              </g>
            ))}
            {[[-40, 760], [130, 750]].map(([hx, hy], i) => (
              <g key={i} transform={`translate(${hx} ${hy})`}>
                {[-50, -10, 30, 60].map((px) => (
                  <line key={px} x1={px} y1={0} x2={px} y2={110} strokeWidth={5} />
                ))}
                <rect x={-70} y={-70} width={150} height={70} fill="#b89a6a" />
                <path d="M -86 -66 Q 5 -130 96 -66 Z" fill="#8a7050" />
              </g>
            ))}
          </g>
          <path d="M -200 880 Q 500 850 1100 868 Q 1600 880 2120 858 L 2120 1300 L -200 1300 Z" fill="#e8d6a4" {...st} strokeWidth={4} />
          <path d={`M -200 ${880 + 3 * Math.sin(c.sec * 1.5)} Q 500 ${850 + 3 * Math.sin(c.sec * 1.5)} 1100 ${868 + 3 * Math.sin(c.sec * 1.5)} Q 1600 880 2120 858`} fill="none" stroke="#f4f7fb" strokeWidth={6} opacity={0.8} />
          <g {...st}>
            <ellipse cx={1820} cy={930} rx={130} ry={56} fill="#9a9488" />
            <ellipse cx={1700} cy={950} rx={70} ry={34} fill="#aaa498" />
          </g>
        </>
      );
    }
    case "hkhills": { // 09 Hong Kong: the hills of the New Territories before 1841 — steep green slopes cut into rice
      // terraces, a few grey-tiled Hakka houses with whitewashed walls, a stream, pines (bare = no houses: emptied land)
      const ground = tint === "night" ? "#3f5a3a" : tint === "fire" ? "#7a6a3a" : "#7fae5a";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <g {...st} strokeWidth={3.5}>
            <path d="M -200 520 Q 200 250 620 330 Q 900 200 1240 300 Q 1560 230 2120 420 L 2120 700 L -200 700 Z" fill="#4f7f45" />
            {[0, 1, 2, 3, 4].map((k) => (
              <path key={k} d={`M -200 ${600 + k * 70} Q 500 ${540 + k * 70} 960 ${575 + k * 70} Q 1500 ${610 + k * 70} 2120 ${560 + k * 70} L 2120 ${640 + k * 70} Q 1500 ${690 + k * 70} 960 ${655 + k * 70} Q 500 ${620 + k * 70} -200 ${680 + k * 70} Z`}
                fill={k % 2 ? ground : "#9cc56a"} strokeWidth={2.5} />
            ))}
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M -200 ${640 + k * 70} Q 500 ${580 + k * 70} 960 ${615 + k * 70} Q 1500 ${650 + k * 70} 2120 ${600 + k * 70}`} fill="none" stroke="#bfe0f7" strokeWidth={3} opacity={0.6} />
            ))}
            <path d="M 1500 300 Q 1460 500 1560 640 Q 1640 800 1600 1100" fill="none" stroke="#6fb0e0" strokeWidth={22} />
            {[[160, 470, 0.7], [1800, 430, 0.75], [1040, 360, 0.55]].map(([x, y, k], i) => (
              <Pine key={i} x={x} y={y} s={k} />
            ))}
            {!spec.bare &&
              [[420, 560, 1], [700, 530, 0.85], [1280, 520, 0.9]].map(([hx, hy, k], i) => (
                <g key={i} transform={`translate(${hx} ${hy}) scale(${k})`}>
                  <rect x={-110} y={-80} width={220} height={80} fill="#f2ede2" />
                  <path d="M -130 -76 L -90 -130 L 90 -130 L 130 -76 Z" fill="#5d6470" />
                  {[-60, -20, 20, 60].map((lx) => (
                    <line key={lx} x1={lx} y1={-128} x2={lx * 1.3} y2={-78} strokeWidth={2} />
                  ))}
                  <rect x={-20} y={-50} width={40} height={50} fill="#5a3b2b" />
                  <rect x={-80} y={-60} width={30} height={24} fill="#3a2a1a" />
                  <rect x={50} y={-60} width={30} height={24} fill="#3a2a1a" />
                </g>
              ))}
          </g>
          <rect x={-200} y={960} width={2320} height={200} fill="#c9b27a" />
          <path d="M -200 960 Q 960 940 2120 965" fill="none" {...st} strokeWidth={4} />
        </>
      );
    }
    case "edobay": { // Edo Bay, 1853: the open bay to the horizon, a rocky pine headland with a fishing hamlet and a fire-watch
      // tower on the left, a far hazy shore and a small Fuji, the beach across the front
      const sea = tint === "night" ? "#1f3f66" : tint === "dusk" ? "#4f7fae" : "#3f8fd0";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 470 L 260 430 L 330 400 L 420 432 L 900 470 Z" fill="#c9d6e6" stroke="none" opacity={0.9} />
          <path d="M 300 404 L 330 396 L 360 404 L 352 412 L 308 412 Z" fill="#f4f7fb" stroke="none" />
          <path d="M 1300 470 Q 1700 440 2120 452 L 2120 470 Z" fill="#b5c6da" stroke="none" />
          <rect x={-200} y={468} width={2320} height={500} fill={sea} />
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} d={`M ${-100 + ((i * 157 + c.sec * 18) % 2200)} ${500 + (i % 5) * 64} q 24 -9 48 0`} stroke="#bfe0f7" strokeWidth={4} fill="none" />
          ))}
          <g {...st}>
            <path d="M -200 560 Q 120 520 330 600 Q 470 660 520 760 L 520 900 L -200 900 Z" fill="#8a7a63" strokeWidth={4} />
            <path d="M -200 620 Q 140 590 300 650 Q 420 700 470 790 L -200 790 Z" fill="#6f8f4e" strokeWidth={3} />
            {[[40, 640, 0.75], [210, 660, 0.6], [-60, 610, 0.65]].map(([x, y, s]) => (
              <Pine key={x} x={x} y={y} s={s} />
            ))}
            {[[120, 760], [330, 790]].map(([hx, hy]) => (
              <g key={hx} transform={`translate(${hx} ${hy})`}>
                <rect x={-70} y={-70} width={140} height={70} fill="#c9a87a" />
                <path d="M -96 -66 L 0 -136 L 96 -66 Z" fill="#5a4a3e" />
                <rect x={-18} y={-46} width={36} height={46} fill="#3a2a1a" />
              </g>
            ))}
            <g transform="translate(450 760)">
              {[-26, 26].map((x) => (
                <line key={x} x1={x} y1={0} x2={x * 0.55} y2={-190} strokeWidth={6} />
              ))}
              <line x1={-20} y1={-60} x2={20} y2={-60} strokeWidth={4} />
              <line x1={-17} y1={-120} x2={17} y2={-120} strokeWidth={4} />
              <rect x={-24} y={-216} width={48} height={28} fill="#c9a87a" />
              <path d="M -32 -214 L 0 -240 L 32 -214 Z" fill="#5a4a3e" />
              <circle cx={0} cy={-200} r={8} fill={P.gold} strokeWidth={2.5} />
            </g>
          </g>
          <path d="M -200 880 Q 600 850 1200 870 Q 1700 885 2120 860 L 2120 1300 L -200 1300 Z" fill="#e6d3a0" {...st} strokeWidth={4} />
          <path d={`M -200 ${880 + 3 * Math.sin(c.sec * 1.5)} Q 600 ${850 + 3 * Math.sin(c.sec * 1.5)} 1200 ${870 + 3 * Math.sin(c.sec * 1.5)} Q 1700 885 2120 860`} fill="none" stroke="#f4f7fb" strokeWidth={6} opacity={0.8} />
        </>
      );
    }
    case "heian": { // the Heian court: a palace hall with vermilion posts, white walls and a sweeping bark roof, a veranda,
      // a garden pond with an arched red bridge, red maples, green hills behind (Kyoto, c. 1000)
      const pond = tint === "night" ? "#2a4a6e" : "#5aa0cf";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 600 Q 200 470 700 540 Q 1100 600 1500 480 Q 1800 430 2120 520 L 2120 660 L -200 660 Z" fill={tint === "night" ? "#2f4a3a" : "#6f9a5a"} {...st} strokeWidth={3} />
          <rect x={-200} y={650} width={2320} height={700} fill={tint === "night" ? "#5a5a48" : "#e9dcb8"} />
          <g {...st}>
            <g transform="translate(1260 0)">
              <path d="M -520 470 Q -300 380 0 360 Q 300 380 520 470 L 470 500 L -470 500 Z" fill="#5a4636" strokeWidth={4} />
              <rect x={-440} y={500} width={880} height={170} fill="#f6f1e4" />
              {[-440, -330, -220, -110, 0, 110, 220, 330, 440].map((x) => (
                <rect key={x} x={x - 9} y={500} width={18} height={250} fill="#d0452e" />
              ))}
              <rect x={-470} y={668} width={940} height={20} fill="#8a6a4a" />
              {Array.from({ length: 24 }, (_, i) => (
                <line key={i} x1={-460 + i * 40} y1={688} x2={-460 + i * 40} y2={712} strokeWidth={3} />
              ))}
              <line x1={-470} y1={700} x2={470} y2={700} stroke="#d0452e" strokeWidth={6} />
              {[-330, -110, 110, 330].map((x) => (
                <rect key={x} x={x - 60} y={540} width={120} height={90} fill="#efe4c8" strokeWidth={2.5} />
              ))}
            </g>
            <ellipse cx={360} cy={880} rx={520} ry={110} fill={pond} />
            <path d="M 160 880 Q 360 760 560 880" fill="none" stroke="#d0452e" strokeWidth={14} />
            <path d="M 160 880 Q 360 760 560 880" fill="none" stroke={INK} strokeWidth={2} />
            {[220, 290, 360, 430, 500].map((x) => (
              <line key={x} x1={x} y1={880 - 110 * (1 - ((x - 360) / 200) ** 2)} x2={x} y2={880 - 110 * (1 - ((x - 360) / 200) ** 2) - 30} stroke="#d0452e" strokeWidth={5} />
            ))}
            {[[700, 700, 0.9], [-60, 690, 0.8]].map(([x, y, s]) => (
              <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
                <path d="M -10 0 L -8 -140 L 8 -140 L 10 0 Z" fill="#5a3b2b" />
                {[[-60, -170, 60], [20, -200, 70], [70, -150, 50], [-20, -130, 50]].map(([cx, cy, r], i) => (
                  <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? "#d9532e" : "#e8743a"} strokeWidth={3} />
                ))}
              </g>
            ))}
          </g>
        </>
      );
    }
    case "yamatai": { // a Yayoi-era chief's compound: a palisade, raised-floor thatched halls on posts, a watchtower, fields
      const ground = tint === "night" ? "#4a5a3a" : "#8fae5a";
      const hall = (x: number, y: number, s: number) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${s})`} {...st}>
          {[-110, -40, 40, 110].map((px) => (
            <line key={px} x1={px} y1={0} x2={px} y2={-120} strokeWidth={7} />
          ))}
          <rect x={-130} y={-200} width={260} height={84} fill="#c9a87a" />
          <path d="M -170 -196 L -110 -330 L 110 -330 L 170 -196 Z" fill="#b8954f" />
          <path d="M -110 -330 L -150 -370 M 110 -330 L 150 -370" strokeWidth={6} />
          <rect x={-26} y={-180} width={52} height={64} fill="#3a2a1a" />
          <path d="M -40 -110 L 40 0" strokeWidth={5} />
        </g>
      );
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 560 Q 300 470 760 540 Q 1200 600 1600 500 Q 1900 460 2120 520 L 2120 640 L -200 640 Z" fill={tint === "night" ? "#2f4a3a" : "#5f8a4a"} {...st} strokeWidth={3} />
          <rect x={-200} y={620} width={2320} height={700} fill={ground} />
          <g {...st}>
            {Array.from({ length: 30 }, (_, i) => (
              <path key={i} d={`M ${-180 + i * 76} 700 L ${-180 + i * 76} 590 L ${-170 + i * 76} 576 L ${-160 + i * 76} 590 L ${-160 + i * 76} 700 Z`} fill="#a8854f" strokeWidth={2.5} />
            ))}
            <line x1={-200} y1={630} x2={2120} y2={630} stroke="#6b4a2b" strokeWidth={5} />
            {hall(560, 760, 0.95)}
            {hall(1380, 740, 0.8)}
            <g transform="translate(1760 770)">
              {[-30, 30].map((x) => (
                <line key={x} x1={x} y1={0} x2={x * 0.6} y2={-300} strokeWidth={7} />
              ))}
              <rect x={-36} y={-340} width={72} height={46} fill="#c9a87a" />
              <path d="M -50 -338 L 0 -390 L 50 -338 Z" fill="#b8954f" />
            </g>
          </g>
        </>
      );
    }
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
    case "mudhut": // 08 China: inside a peasant's mud-brick hut at night — earth walls, roof beams, a bamboo pole up in
      // the roof, a small window onto the night sky
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#7a5436" />
          {Array.from({ length: 9 }, (_, r) => (
            <g key={r}>
              <line x1={-200} y1={180 + r * 78} x2={2120} y2={180 + r * 78} stroke="#644329" strokeWidth={3} opacity={0.7} />
              {Array.from({ length: 12 }, (_, k) => (
                <line key={k} x1={(r % 2 ? 80 : 0) + k * 180} y1={180 + r * 78} x2={(r % 2 ? 80 : 0) + k * 180} y2={258 + r * 78} stroke="#644329" strokeWidth={3} opacity={0.6} />
              ))}
            </g>
          ))}
          <path d="M -200 -200 L 2120 -200 L 2120 120 L -200 120 Z" fill="#3d2a1b" />
          {Array.from({ length: 40 }, (_, i) => (
            <line key={i} x1={-200 + i * 60} y1={120} x2={-180 + i * 60} y2={150 + (i % 3) * 10} stroke="#c9a85a" strokeWidth={4} opacity={0.8} />
          ))}
          <rect x={-200} y={112} width={2320} height={34} fill="#5a3c25" {...st} strokeWidth={3} />
          {[60, 520, 1400, 1860].map((x) => (
            <rect key={x} x={x} y={140} width={30} height={680} fill="#4f3520" {...st} strokeWidth={3} />
          ))}
          <rect x={360} y={160} width={1240} height={26} rx={13} fill="#cdb56c" {...st} strokeWidth={3} />
          {[480, 700, 920, 1140, 1360].map((x) => (
            <g key={x}>
              <line x1={x} y1={160} x2={x} y2={186} {...st} strokeWidth={3} />
              <line x1={x - 14} y1={146} x2={x - 14} y2={190} stroke="#3d2a1b" strokeWidth={4} />
            </g>
          ))}
          <rect x={1100} y={250} width={220} height={170} fill="#1d2a52" {...st} strokeWidth={6} />
          <circle cx={1270} cy={292} r={16} fill="#f4ecc8" />
          {[1155, 1210, 1265].map((x) => (
            <line key={x} x1={x} y1={250} x2={x} y2={420} {...st} strokeWidth={5} />
          ))}
          <path d="M -200 820 L 2120 820 L 2120 1300 L -200 1300 Z" fill="#5a3e28" {...st} strokeWidth={4} />
        </>
      );
    case "loess": { // 08 China, c. 2000 BC: the Yellow River's bank — terraced loess bluffs, the wide yellow-brown river,
      // mud-brick houses on the near bank (bare = no houses)
      const night = tint === "night";
      // bright, separate colours (user: never dull): ochre bluffs, a darker muddy-gold river, green near bank
      const hill = night ? "#6e5a3a" : tint === "grey" ? "#b89a6a" : "#eab55c";
      const ground = GROUND[tint];
      const water = night ? "#6e4e24" : tint === "grey" ? "#a8742e" : "#c9822a";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 540 L -200 360 Q 100 300 300 340 L 520 280 Q 760 250 900 310 L 1180 270 Q 1420 230 1600 300 L 1860 260 Q 2000 250 2120 300 L 2120 540 Z" fill={hill} {...st} strokeWidth={4} />
          {[330, 380, 430, 480].map((yy, k) => (
            <path key={yy} d={`M -200 ${yy + 20} Q 400 ${yy - 10 + k * 4} 960 ${yy + 10} T 2120 ${yy}`} fill="none" stroke={k % 2 ? "#c98f3e" : "#8fbf5a"} strokeWidth={k % 2 ? 3 : 9} opacity={0.7} />
          ))}
          <path d="M -200 530 Q 960 510 2120 530 L 2120 700 Q 960 720 -200 700 Z" fill={water} {...st} strokeWidth={4} />
          {Array.from({ length: 10 }, (_, k) => (
            <path key={k} d={`M ${((k * 223 + c.sec * 55) % 2240) - 160} ${560 + ((k * 47) % 120)} q 30 -9 60 0`} stroke="#f6dc98" strokeWidth={5} fill="none" />
          ))}
          <path d="M -200 700 Q 960 720 2120 700 L 2120 1300 L -200 1300 Z" fill={ground} {...st} strokeWidth={4} />
          {Array.from({ length: 30 }, (_, i) => (
            <path key={`g${i}`} d={`M ${(i * 233) % 2000 - 40} ${800 + ((i * 97) % 260)} l -5 -14 m 5 14 l 0 -18 m 0 18 l 6 -13`} stroke="#5f8a3a" strokeWidth={3} fill="none" />
          ))}
          {!spec.bare && [[150, 790, 0.85], [400, 770, 0.7], [1560, 775, 0.72], [1800, 795, 0.88]].map(([x, y, sc]) => <MudHouse key={x} x={x} y={y} s={sc} night={night} />)}
        </>
      );
    }
    case "levee": { // 08 China: the river in cross-section — silt has raised its bed, so the water runs between earth banks
      // ABOVE the villages on the plain (labels drawn in the set)
      const ground = GROUND[tint];
      const silt = "#a8743a";
      const water = tint === "grey" || tint === "night" ? "#a8742e" : "#c9822a";
      const lab = { fontFamily: HAND, fontSize: 40, fill: INK } as const;
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 860 L 2120 860 L 2120 1300 L -200 1300 Z" fill={ground} {...st} strokeWidth={4} />
          <path d="M 560 860 L 760 560 L 840 560 L 900 700 L 1420 700 L 1480 560 L 1560 560 L 1760 860 Z" fill="#e2b866" {...st} strokeWidth={4} />
          <path d="M 900 700 L 1420 700 L 1440 860 L 880 860 Z" fill={silt} {...st} strokeWidth={3} />
          {[730, 770, 810].map((yy) => (
            <line key={yy} x1={900} y1={yy} x2={1425} y2={yy} stroke="#7a4a24" strokeWidth={3} strokeDasharray="18 12" />
          ))}
          <path d="M 846 585 L 1474 585 L 1420 700 L 900 700 Z" fill={water} {...st} strokeWidth={4} />
          {Array.from({ length: 6 }, (_, k) => (
            <path key={k} d={`M ${880 + ((k * 97 + c.sec * 50) % 480)} ${610 + (k % 3) * 28} q 24 -8 48 0`} stroke="#f6dc98" strokeWidth={5} fill="none" />
          ))}
          <line x1={-200} y1={860} x2={2120} y2={860} stroke={P.crimson} strokeWidth={4} strokeDasharray="22 14" opacity={0.8} />
          {[[170, 860, 0.62], [400, 860, 0.55], [1900, 860, 0.6]].map(([x, y, sc]) => <MudHouse key={x} x={x} y={y} s={sc} />)}
          <text x={1160} y={650} textAnchor="middle" {...lab}>the river</text>
          <text x={1160} y={800} textAnchor="middle" {...lab}>silt — the bed keeps rising</text>
          <text x={300} y={930} textAnchor="middle" {...lab}>villages on the plain</text>
          {spec.flood && (
            <path d={`M 760 574 Q 700 640 640 760 Q 600 830 560 870 L 640 870 Q 700 760 800 590 Z`} fill={water} {...st} strokeWidth={3} opacity={Math.min(1, c.t * 4)} />
          )}
        </>
      );
    }
    case "shangcity": { // 08 China, Shang (c. 1600–1046 BC): a long rammed-earth city wall with a timber gatehouse, the
      // hipped roofs of palace halls behind it, open ground in front
      const wall = tint === "dusk" ? "#c99a62" : tint === "grey" ? "#a8906a" : "#d9ac6a";
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 520 L 200 470 L 520 500 L 900 455 L 1300 495 L 1700 460 L 2120 500 L 2120 640 L -200 640 Z" fill={tint === "grey" ? "#7f9a6a" : "#8fbf5a"} {...st} strokeWidth={3} />
          {[[260, 420, 1], [700, 400, 1.25], [1250, 410, 1.1], [1640, 425, 0.95]].map(([x, y, k]) => (
            <g key={x} transform={`translate(${x} ${y}) scale(${k})`} {...st}>
              <rect x={-120} y={-10} width={240} height={70} fill="#9a3a2a" />
              <path d="M -170 -6 L -110 -80 L 110 -80 L 170 -6 Z" fill="#3a2a22" />
              <path d="M -110 -80 L 0 -112 L 110 -80" fill="#3a2a22" />
            </g>
          ))}
          <path d="M -200 470 L 2120 470 L 2120 640 L -200 640 Z" fill={wall} {...st} strokeWidth={4} />
          {[500, 530, 560, 590, 620].map((yy) => (
            <line key={yy} x1={-200} y1={yy} x2={2120} y2={yy} stroke="#a8743a" strokeWidth={3} opacity={0.6} />
          ))}
          <g {...st}>
            <rect x={860} y={520} width={200} height={120} fill="#3a2418" />
            <rect x={820} y={380} width={280} height={96} fill="#9a3a2a" />
            {[850, 930, 1010, 1070].map((x) => (
              <line key={x} x1={x} y1={380} x2={x} y2={476} strokeWidth={4} />
            ))}
            <path d="M 770 386 L 860 320 L 1060 320 L 1150 386 Z" fill="#3a2a22" />
            <path d="M 860 320 L 960 290 L 1060 320" fill="#3a2a22" />
          </g>
          <path d="M -200 640 L 2120 640 L 2120 1300 L -200 1300 Z" fill={GROUND[tint]} {...st} strokeWidth={4} />
          {Array.from({ length: 30 }, (_, i) => (
            <path key={`g${i}`} d={`M ${(i * 233) % 2000 - 40} ${720 + ((i * 97) % 330)} l -5 -14 m 5 14 l 0 -18 m 0 18 l 6 -13`} stroke="#5f8a3a" strokeWidth={3} fill="none" />
          ))}
        </>
      );
    }
    case "shanghall": { // 08 China, Shang royal hall: dark timber walls, red-lacquered pillars, bronze cauldrons along the
      // back, a fire in a bronze brazier giving a warm glow (tint dusk = brighter, for the feast)
      const warm = tint === "dusk";
      return (
        <>
          <defs>
            <radialGradient id="hall-glow">
              <stop offset="0" stopColor="#ffcf7a" stopOpacity={warm ? 0.6 : 0.45} />
              <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
            </radialGradient>
          </defs>
          <rect x={-200} y={-200} width={2320} height={1500} fill={warm ? "#6a4228" : "#4a2e1e"} />
          <rect x={-200} y={-200} width={2320} height={300} fill="#2e1c12" {...st} strokeWidth={4} />
          {Array.from({ length: 16 }, (_, i) => (
            <line key={i} x1={-200 + i * 160} y1={100} x2={-200 + i * 160} y2={760} stroke="#3a2418" strokeWidth={4} opacity={0.6} />
          ))}
          {[150, 560, 1360, 1770].map((x) => (
            <g key={x} {...st}>
              <rect x={x - 26} y={100} width={52} height={680} fill="#a8322a" />
              <rect x={x - 38} y={760} width={76} height={26} fill="#5a3a24" />
              <rect x={x - 34} y={100} width={68} height={24} fill={P.gold} />
            </g>
          ))}
          {[[760, 640], [1160, 640]].map(([x, y]) => (
            <g key={x} {...st}>
              <path d={`M ${x - 70} ${y} L ${x - 60} ${y - 220} L ${x + 60} ${y - 220} L ${x + 70} ${y} Z`} fill="#7a1f1a" />
              {[0, 1, 2].map((k) => (
                <path key={k} d={`M ${x - 40} ${y - 190 + k * 60} q 40 20 80 0`} fill="none" stroke={P.gold} strokeWidth={4} />
              ))}
            </g>
          ))}
          <path d="M -200 780 L 2120 780 L 2120 1300 L -200 1300 Z" fill={warm ? "#8a6440" : "#6e5034"} {...st} strokeWidth={4} />
          <circle cx={960} cy={700} r={520 + 10 * Math.sin(c.sec * 6)} fill="url(#hall-glow)" />
          {/* bare = no brazier (a prop stands in its place) */}
          {!spec.bare && <g transform="translate(960 800)" {...st}>
            <path d="M -70 -60 Q 0 -30 70 -60 L 56 0 L -56 0 Z" fill="#5f8f74" />
            <path d={`M -40 -60 Q -30 ${-140 - 10 * Math.sin(c.sec * 8)} 0 ${-170 - 12 * Math.sin(c.sec * 6)} Q 30 -130 40 -60 Z`} fill="#f08a2a" />
            <path d="M -18 -60 Q -10 -110 4 -124 Q 20 -96 18 -60 Z" fill={P.gold} strokeWidth={2} />
          </g>}
        </>
      );
    }
    case "scroll": // 08 China: a plain parchment ground for diagrams (the dynastic-cycle dial etc.) — warm, with a soft
      // vignette and two dark rollers at the top and bottom
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill={"#f7e8c6"} />
          {Array.from({ length: 24 }, (_, i) => (
            <path key={i} d={`M ${-200 + ((i * 331) % 2300)} ${(i * 173) % 1080} q 60 10 120 0`} stroke="#e2cfa0" strokeWidth={6} fill="none" opacity={0.6} />
          ))}
          <rect x={-200} y={-200} width={2320} height={236} fill="#6b3a22" {...st} strokeWidth={4} />
          <rect x={-200} y={1044} width={2320} height={300} fill="#6b3a22" {...st} strokeWidth={4} />
        </>
      );
    case "tomb": { // 08 China: the First Emperor's central chamber as Sima Qian described it — a ceiling inlaid with pearl
      // constellations above a relief map of the empire whose rivers and sea are liquid mercury, flowing
      const stars = [[180, 120], [300, 200], [420, 140], [560, 230], [700, 110], [860, 180], [1000, 90], [1150, 200], [1290, 130], [1430, 220], [1580, 120], [1720, 190], [250, 330], [640, 340], [1080, 320], [1500, 340], [1820, 300]];
      const rivers = ["M 160 760 Q 420 700 640 760 Q 860 820 1100 740 Q 1300 680 1560 720", "M 260 880 Q 560 840 860 900 Q 1160 950 1480 860 Q 1580 830 1640 840"];
      return (
        <>
          <rect x={-200} y={-200} width={2320} height={1500} fill="#14141e" />
          <path d="M -200 -200 L 2120 -200 L 2120 440 Q 960 520 -200 440 Z" fill="#1c1c2e" {...st} strokeWidth={4} />
          {[[0, 1], [1, 2], [2, 3], [4, 5], [5, 6], [7, 8], [8, 9], [10, 11], [12, 13], [14, 15]].map(([a, b2], i) => (
            <line key={i} x1={stars[a][0]} y1={stars[a][1]} x2={stars[b2][0]} y2={stars[b2][1]} stroke="#6a6a8a" strokeWidth={2} />
          ))}
          {stars.map(([x, y], i) => (
            <circle key={`p${i}`} cx={x} cy={y} r={9 + 3 * Math.sin(c.sec * 2 + i)} fill="#f4f0e4" stroke="#bdb6a0" strokeWidth={2} />
          ))}
          <path d="M -200 600 L 2120 600 L 2120 1300 L -200 1300 Z" fill="#2a2a34" {...st} strokeWidth={4} />
          <path d="M 120 680 Q 300 600 700 640 Q 1100 600 1500 650 Q 1640 700 1640 820 Q 1620 960 1300 990 Q 800 1040 300 990 Q 100 940 120 680 Z" fill="#8a7a5a" {...st} strokeWidth={4} />
          <path d="M 1640 700 Q 1760 760 1720 900 Q 1700 980 1640 1000 L 2120 1000 L 2120 640 Z" fill="#c9d2da" {...st} strokeWidth={3} />
          {rivers.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke="#c9d2da" strokeWidth={16} />
              <path d={d} fill="none" stroke="#ffffff" strokeWidth={5} strokeDasharray="24 40" strokeDashoffset={-c.sec * 90} />
            </g>
          ))}
          {[0, 1, 2, 3].map((k) => (
            <path key={`w${k}`} d={`M ${1700 + ((k * 90 + c.sec * 40) % 300)} ${720 + k * 60} q 20 -8 40 0`} stroke="#ffffff" strokeWidth={4} fill="none" />
          ))}
        </>
      );
    }
    case "silkroad": // 08 China: the Silk Road — rolling golden dunes under snowy mountain passes (Tian Shan / Pamirs)
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          <path d="M -200 520 L 80 300 L 260 420 L 520 250 L 760 400 L 1000 280 L 1260 420 L 1520 260 L 1780 400 L 2120 300 L 2120 560 L -200 560 Z" fill={tint === "dusk" ? "#8a7aa0" : "#8f9fbf"} {...st} strokeWidth={3} />
          {[[80, 300], [520, 250], [1000, 280], [1520, 260], [2120, 300]].map(([x, y]) => (
            <path key={x} d={`M ${x - 70} ${y + 55} L ${x} ${y} L ${x + 70} ${y + 55} Q ${x} ${y + 40} ${x - 70} ${y + 55} Z`} fill="#ffffff" stroke="none" />
          ))}
          <path d="M -200 600 Q 200 520 600 590 Q 1000 660 1400 570 Q 1800 500 2120 580 L 2120 1300 L -200 1300 Z" fill={tint === "dusk" ? "#e0a050" : "#f0c060"} {...st} strokeWidth={4} />
          <path d="M -200 760 Q 400 680 900 770 Q 1400 850 2120 740 L 2120 1300 L -200 1300 Z" fill={tint === "dusk" ? "#d89040" : "#e8b050"} {...st} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M ${-100 + k * 450} ${880 + (k % 2) * 40} q 120 -30 240 0`} stroke="#c98f3e" strokeWidth={4} fill="none" />
          ))}
        </>
      );
    case "rome": // 08 China: imperial Rome — a marble temple front (columns, pediment), an arch, red roofs, blue sky
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          {[[150, 520], [1700, 540]].map(([x, y]) => (
            <g key={x} {...st}>
              <rect x={x - 130} y={y - 120} width={260} height={120} fill="#efe6d2" />
              <path d={`M ${x - 150} ${y - 120} L ${x} ${y - 190} L ${x + 150} ${y - 120} Z`} fill="#c0503a" />
            </g>
          ))}
          <g {...st}>
            <path d="M 560 330 L 960 200 L 1360 330 Z" fill="#f4eee0" />
            <rect x={560} y={330} width={800} height={36} fill="#e6dcc6" />
            {[600, 720, 840, 960, 1080, 1200, 1320].map((x) => (
              <rect key={x} x={x - 22} y={366} width={44} height={300} fill="#f8f4ea" />
            ))}
            <rect x={520} y={666} width={880} height={40} fill="#e6dcc6" />
          </g>
          <path d="M -200 700 L 2120 700 L 2120 1300 L -200 1300 Z" fill="#d8ccb0" {...st} strokeWidth={4} />
          {Array.from({ length: 10 }, (_, i) => (
            <line key={i} x1={-200 + i * 240} y1={700} x2={-260 + i * 260} y2={1300} stroke="#c2b496" strokeWidth={3} />
          ))}
        </>
      );
    case "changan": { // 08 China: Tang Chang'an — a great red gate tower with sweeping upturned eaves on a rammed-earth
      // wall, roofs of the city beyond, a wide paved avenue (tint night = lanterns lit)
      const night = tint === "night";
      const eave = (x: number, y: number, w: number, k: string) => (
        <path key={k} d={`M ${x - w / 2 - 40} ${y + 10} Q ${x - w / 2 - 10} ${y} ${x - w / 2 + 20} ${y - 30} L ${x + w / 2 - 20} ${y - 30} Q ${x + w / 2 + 10} ${y} ${x + w / 2 + 40} ${y + 10} Q ${x} ${y - 6} ${x - w / 2 - 40} ${y + 10} Z`} fill="#2e2a2a" {...st} strokeWidth={3} />
      );
      return (
        <>
          <Clouds sec={c.sec} tint={tint} />
          {[[160, 470, 240], [460, 450, 260], [1460, 450, 260], [1760, 470, 240]].map(([x, y, w], i) => (
            <g key={x}>
              <rect x={x - w / 2 + 10} y={y} width={w - 20} height={90} fill="#c0503a" {...st} strokeWidth={3} />
              {eave(x, y, w, `e${i}`)}
            </g>
          ))}
          <path d="M -200 540 L 2120 540 L 2120 700 L -200 700 Z" fill="#d6b07a" {...st} strokeWidth={4} />
          <g {...st}>
            <rect x={700} y={300} width={520} height={240} fill="#c0392b" />
            {[740, 840, 940, 1040, 1140].map((x) => (
              <rect key={x} x={x} y={330} width={40} height={210} fill={night ? "#ffcf6a" : "#3a2418"} />
            ))}
            {eave(960, 300, 600, "g1")}
            <rect x={790} y={210} width={340} height={70} fill="#c0392b" />
            {eave(960, 210, 420, "g2")}
            <path d="M 860 700 L 860 640 Q 860 560 960 560 Q 1060 560 1060 640 L 1060 700 Z" fill="#3a2418" />
          </g>
          <path d="M -200 700 L 2120 700 L 2120 1300 L -200 1300 Z" fill={night ? "#5a5060" : "#cfc4ae"} {...st} strokeWidth={4} />
          <path d="M 760 700 L 1160 700 L 1700 1300 L 220 1300 Z" fill={night ? "#6a6070" : "#e2d8c2"} stroke="none" />
          {night && [300, 620, 1300, 1620].map((x, i) => (
            <g key={x}>
              <ellipse cx={x} cy={640} rx={22} ry={30} fill="#e8453a" stroke={INK} strokeWidth={3} />
              <circle cx={x} cy={640} r={60 + 4 * Math.sin(c.sec * 3 + i)} fill="#ffcf6a" opacity={0.25} />
            </g>
          ))}
        </>
      );
    }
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
    case "aim": // a crossbow held level at the shoulder, a small recoil now and then
      ra = 88 + (Math.sin(sec * 1.3 + i) > 0.92 ? 6 : 0);
      la = 76;
      break;
    case "dig": // both hands on a spade, stabbing the ground
      ra = 62 + 16 * Math.sin(sec * 4 + i * 1.7);
      la = 48 + 16 * Math.sin(sec * 4 + i * 1.7);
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
      {f.anim === "aim" && (
        <g stroke={INK} strokeLinecap="round" strokeWidth={3}>
          <rect x={Math.min(hx, hx + fc * sc * 120) - 2} y={hy - sc * 10} width={sc * 120 + 4} height={sc * 14} fill="#7a5230" />
          <path d={`M ${hx + fc * sc * 110} ${hy - sc * 46} Q ${hx + fc * sc * 70} ${hy} ${hx + fc * sc * 110} ${hy + sc * 46}`} fill="none" stroke="#5a3a1e" strokeWidth={6 * sc} />
          <rect x={hx - sc * 8} y={hy - sc * 4} width={sc * 16} height={sc * 22} fill="#b8862e" />
        </g>
      )}
      {f.anim === "dig" && (
        <g stroke={INK} strokeLinecap="round">
          <line x1={hx - fc * sc * 30} y1={hy - sc * 40} x2={hx + fc * sc * 46} y2={ground - sc * 34} strokeWidth={7 * sc} stroke="#7a5230" />
          <path d={`M ${hx + fc * sc * 30} ${ground - sc * 40} l ${fc * sc * 40} ${sc * 8} l ${-fc * sc * 8} ${sc * 36} l ${-fc * sc * 40} ${-sc * 8} Z`} fill="#9aa1a8" strokeWidth={3} />
        </g>
      )}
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

// 08 China: muddy Yellow River flood water rising over a scene (surface at set y)
const Flood: React.FC<{ y: number; sec: number; tint: Tint }> = ({ y, sec, tint }) => (
  <g>
    <rect x={-200} y={y} width={2320} height={1500} fill={tint === "night" ? "#6e4e24" : tint === "grey" ? "#a8742e" : "#c9822a"} opacity={0.93} />
    <path d={`M -200 ${y} ${Array.from({ length: 24 }, (_, k) => `Q ${-150 + k * 100} ${y - 10 + 6 * Math.sin(sec * 3 + k)} ${-100 + k * 100} ${y}`).join(" ")}`} fill="none" stroke={INK} strokeWidth={3.5} />
    {Array.from({ length: 14 }, (_, k) => (
      <path key={k} d={`M ${((k * 173 + sec * 90) % 2200) - 140} ${y + 40 + ((k * 61) % 220)} q 30 -10 60 0`} stroke="#e3c47a" strokeWidth={5} fill="none" />
    ))}
  </g>
);

/** 08 China: a mud-brick (rammed-earth) house with a thatched roof, ground at (x, y) */
const MudHouse: React.FC<{ x: number; y: number; s: number; night?: boolean }> = ({ x, y, s, night }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...st}>
    <rect x={-110} y={-120} width={220} height={120} fill={night ? "#7a5a3a" : "#c08a55"} />
    {[-80, -40, 0, 40, 80].map((yy) => (
      <line key={yy} x1={-110} y1={yy * 0.6 - 10} x2={110} y2={yy * 0.6 - 10} stroke="#9a6a3e" strokeWidth={2} opacity={0.6} />
    ))}
    <path d="M -140 -112 L 0 -200 L 140 -112 Z" fill={night ? "#7f6a3a" : "#d9b25a"} />
    {[0, 1, 2].map((k) => (
      <line key={k} x1={-100 + k * 70} y1={-125} x2={-60 + k * 60} y2={-170} stroke="#a8823a" strokeWidth={2.5} />
    ))}
    <rect x={-26} y={-76} width={52} height={76} fill="#3a2418" />
  </g>
);

// ---------------------------------------------------------------- the scene
export const SceneView: React.FC<{ spec: SceneSpec; c: Ctx }> = ({ spec, c }) => {
  const tint = spec.tint ?? "day";
  const [fx, fy] = spec.focus ?? [960, 640];
  const [z0, z1] = spec.zoom ?? [1, 1.06];
  const z = z0 + (z1 - z0) * c.t;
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
          {spec.flood && <Flood y={spec.flood[0] + (spec.flood[1] - spec.flood[0]) * (c.t * c.t * (3 - 2 * c.t))} sec={c.sec} tint={tint} />}
        </g>
        {spec.rain &&
          Array.from({ length: 90 }, (_, k) => {
            const rx = ((k * 211 + c.sec * 260) % 2200) - 140;
            const ry = ((k * 137 + c.sec * 1500) % 1240) - 120;
            return <line key={`rn${k}`} x1={rx} y1={ry} x2={rx - 18} y2={ry + 60} stroke="#dfe8f2" strokeWidth={3} opacity={0.55} />;
          })}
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
