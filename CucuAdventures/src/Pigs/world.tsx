// Shared scenery pieces (trees, plants, sky bits, props on the ground) and the cottage set for
// "The Three Little Pigs and the Big Sneezy Wolf". The five valley places themselves are in valley.tsx.
//   COTTAGE — inside Penny's brick house, 3840 × 1080 (zoom ≥ 1): kitchen dresser → fireplace + armchair → front door + window.
import React from "react";
import { Armchair, Fireplace } from "./props";
import { G, GSKY, type GSkyName, P, blend, ink, ol } from "./theme";

const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---------------------------------------------------------------- sky
export const SmilingSun: React.FC<{ x: number; y: number; r?: number; t?: number }> = ({ x, y, r = 110, t = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r * 2.1} fill="#fff6b0" opacity={0.35} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} d={`M 0 ${-r * 1.18} L ${r * 0.16} ${-r * 1.5} L ${-r * 0.16} ${-r * 1.5} Z`} fill="#ffcf2e" transform={`rotate(${i * 30 + t * 6})`} {...ol("#ffcf2e", 2)} />
    ))}
    <circle r={r} fill={G.sun} {...ol(G.sun, 3)} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * r * 0.42} ${-r * 0.12} q ${-sd * 0} ${-r * 0.22} ${sd * r * 0.2} 0`} fill="none" stroke="#c46a1a" strokeWidth={r * 0.07} strokeLinecap="round" />)}
    {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * r * 0.55} cy={r * 0.2} rx={r * 0.14} ry={r * 0.09} fill="#ff8a5a" opacity={0.6} />)}
    <path d={`M ${-r * 0.3} ${r * 0.22} Q 0 ${r * 0.52} ${r * 0.3} ${r * 0.22}`} fill="none" stroke="#c46a1a" strokeWidth={r * 0.07} strokeLinecap="round" />
  </g>
);

export const FluffyCloud: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = G.cloud }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -150 30 Q -170 -20 -110 -30 Q -100 -90 -30 -80 Q 10 -130 70 -90 Q 140 -100 140 -30 Q 190 -10 160 30 Z" fill={col} {...ol(col, 3)} />
    <path d="M -120 20 Q 0 34 130 20" fill="none" stroke={blend(col, "#9fd0ff", 0.4)} strokeWidth={4} strokeLinecap="round" opacity={0.6} />
  </g>
);

export const Sky: React.FC<{ sky: GSkyName; t: number; w: number; h: number; sun?: [number, number]; moon?: [number, number]; clouds?: [number, number, number][] }> = ({ sky, t, w, h, sun, moon, clouds = [] }) => {
  const [a, b, c] = GSKY[sky];
  const id = `pigsky-${sky}-${w}`;
  const night = sky === "night";
  return (
    <g>
      <defs>
        <linearGradient id={id} x1={0} y1={0} x2={0} y2={1}>
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={w + 400} height={h + 400} fill={`url(#${id})`} />
      {night &&
        Array.from({ length: Math.round(w / 40) }, (_, i) => {
          const x = rnd(i) * w;
          const y = rnd(i + 999) * h * 0.55;
          const r = 2 + rnd(i + 77) * 3.5;
          const tw = 0.6 + 0.4 * Math.sin(t * 3 + i);
          return <circle key={i} cx={x} cy={y} r={r} fill="#fff6c8" opacity={tw} />;
        })}
      {sun && !night && <SmilingSun x={sun[0]} y={sun[1]} t={t} />}
      {moon && night && (
        <g transform={`translate(${moon[0]} ${moon[1]})`}>
          <circle r={190} fill="#fff6c8" opacity={0.18} />
          <path d="M 40 -90 A 96 96 0 1 0 40 90 A 76 76 0 1 1 40 -90 Z" fill="#fff3b0" {...ol("#fff3b0", 3)} />
        </g>
      )}
      {clouds.map(([x, y, s], i) => <FluffyCloud key={i} x={x + Math.sin(t * 0.2 + i) * 30} y={y} s={s} col={night ? "#8fa8ff" : sky === "evening" ? "#ffd6e6" : G.cloud} />)}
    </g>
  );
};

// ---------------------------------------------------------------- trees, plants, bits
// A round autumn tree; palette 0 orange · 1 red · 2 gold · 3 purple · 4 green
const TREE_COLS = [
  ["#ff9a1f", "#ffb84a"],
  ["#ff4f3a", "#ff7a5a"],
  ["#ffcf1f", "#ffe36a"],
  ["#b05cf0", "#cf8aff"],
  ["#3ec96a", "#6ee08a"],
];
export const AutumnTree: React.FC<{ x: number; y: number; s?: number; pal?: number; t?: number; tall?: number }> = ({ x, y, s = 1, pal = 0, t = 0, tall = 1 }) => {
  const [c1, c2] = TREE_COLS[pal % TREE_COLS.length];
  const sway = Math.sin(t * 1.2 + x * 0.01) * 3;
  const th = 220 * tall;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={110} ry={16} fill="#000" opacity={0.1} />
      <path d={`M -24 0 Q -16 ${-th * 0.6} -14 ${-th} L 14 ${-th} Q 16 ${-th * 0.6} 24 0 Z`} fill={P.bark} {...ol(P.bark)} />
      <path d={`M 4 ${-th * 0.62} q 30 -18 46 -56`} fill="none" stroke={P.bark} strokeWidth={12} strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 ${-th})`}>
        {[[-80, -th - 40, 90], [70, -th - 50, 96], [0, -th - 130, 110], [-40, -th - 210, 70], [60, -th - 180, 76]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? c2 : c1} {...ol(c1)} />
        ))}
        {[[-60, -th - 90], [40, -th - 140], [10, -th - 40]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={10} fill="#ffffff" opacity={0.35} />)}
      </g>
    </g>
  );
};

export const PineTree: React.FC<{ x: number; y: number; s?: number; col?: string }> = ({ x, y, s = 1, col = "#2fbf8f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-60} width={32} height={62} rx={6} fill={P.bark} {...ol(P.bark)} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-130 + i * 26} ${-50 - i * 110} L 0 ${-220 - i * 110} L ${130 - i * 26} ${-50 - i * 110} Q 0 ${-30 - i * 110} ${-130 + i * 26} ${-50 - i * 110} Z`} fill={i % 2 ? blend(col, "#ffffff", 0.15) : col} {...ol(col)} />)}
  </g>
);

export const AppleTree: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g>
    <AutumnTree x={x} y={y} s={s} pal={4} t={t} tall={1.1} />
    {[[-80, -330], [-20, -400], [60, -350], [10, -300], [90, -420], [-60, -440]].map(([ax, ay], i) => (
      <g key={i} transform={`translate(${x + ax * s} ${y + ay * s}) scale(${s})`}>
        <circle r={16} fill={G.apple} {...ol(G.apple, 2)} />
        <path d="M 0 -16 l 3 -9" stroke={P.bark} strokeWidth={3} />
        <circle cx={-5} cy={-5} r={4} fill="#ffffff" opacity={0.6} />
      </g>
    ))}
  </g>
);

// Three round clumps with a flat outlined base; the base fill stays inside the clumps (a wider fill showed as a rectangle)
export const Bush: React.FC<{ x: number; y: number; s?: number; col?: string; berry?: string }> = ({ x, y, s = 1, col = "#3ec96a", berry = "#ff4f6e" }) => {
  const clip = `bush-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <clipPath id={clip}>
        <rect x={-130} y={-150} width={260} height={150} />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {[[-60, -40, 54], [0, -64, 66], [60, -38, 52]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i === 1 ? blend(col, "#ffffff", 0.1) : col} {...ol(col)} />)}
        <rect x={-88} y={-34} width={176} height={34} fill={col} />
      </g>
      <path d="M -96 0 L 95 0" {...ol(col)} />
      {[[-50, -60], [10, -90], [50, -50], [-10, -40], [70, -70]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={8} fill={berry} {...ol(berry, 1.6)} />)}
    </g>
  );
};

const FLOWER_COLS = ["#ff4f8a", "#ffcf2e", "#b77bff", "#ff8a3a", "#4fb3ff", "#ffffff"];
export const FlowerClump: React.FC<{ x: number; y: number; s?: number; seed?: number; t?: number }> = ({ x, y, s = 1, seed = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: 6 }, (_, i) => {
      const fx = (i - 2.5) * 22 + (rnd(seed + i) - 0.5) * 10;
      const h = 40 + rnd(seed + i + 9) * 34;
      const c = FLOWER_COLS[(seed + i) % FLOWER_COLS.length];
      const sw = Math.sin(t * 2 + i + seed) * 4;
      return (
        <g key={i} transform={`rotate(${sw} ${fx} 0)`}>
          <path d={`M ${fx} 0 L ${fx} ${-h}`} stroke="#3fae4a" strokeWidth={4} />
          <path d={`M ${fx} ${-h * 0.5} q 12 -8 16 -2 q -8 8 -16 2`} fill="#3fae4a" />
          {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={fx} cy={-h - 9} rx={6} ry={10} fill={c} transform={`rotate(${r} ${fx} ${-h})`} {...ol(c, 1.4)} />)}
          <circle cx={fx} cy={-h} r={6} fill={c === "#ffcf2e" ? "#ff8a3a" : "#ffcf2e"} />
        </g>
      );
    })}
  </g>
);

export const Sunflower: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t + x) * 3} 0 0)`}>
    <path d="M 0 0 L 0 -180" stroke="#3fae4a" strokeWidth={8} />
    <path d="M 0 -80 q 30 -20 46 -6 q -22 18 -46 6 M 0 -120 q -30 -20 -46 -6 q 22 18 46 6" fill="#3fae4a" />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={0} cy={-226} rx={11} ry={26} fill="#ffcf1f" transform={`rotate(${i * 25.7} 0 -200)`} {...ol("#ffcf1f", 1.6)} />)}
    <circle cx={0} cy={-200} r={24} fill="#8a4a1a" {...ol("#8a4a1a", 2)} />
  </g>
);

export const Haystack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 Q -110 -150 0 -170 Q 110 -150 120 0 Z" fill={G.hay} {...ol(G.hay)} />
    {[-80, -40, 0, 40, 80].map((hx) => <path key={hx} d={`M ${hx * 0.4} -150 Q ${hx * 0.8} -80 ${hx} -6`} fill="none" stroke={G.hayDark} strokeWidth={3} opacity={0.7} />)}
  </g>
);

export const Fence: React.FC<{ x0: number; x1: number; y: number; col?: string; h?: number }> = ({ x0, x1, y, col = "#fff0d6", h = 90 }) => (
  <g>
    <rect x={x0} y={y - h * 0.72} width={x1 - x0} height={14} rx={5} fill={col} {...ol(col)} />
    <rect x={x0} y={y - h * 0.36} width={x1 - x0} height={14} rx={5} fill={col} {...ol(col)} />
    {Array.from({ length: Math.floor((x1 - x0) / 60) + 1 }, (_, i) => (
      <path key={i} d={`M ${x0 + i * 60 - 12} ${y} L ${x0 + i * 60 - 12} ${y - h} L ${x0 + i * 60} ${y - h - 16} L ${x0 + i * 60 + 12} ${y - h} L ${x0 + i * 60 + 12} ${y} Z`} fill={col} {...ol(col)} />
    ))}
  </g>
);

export const Pond: React.FC<{ x: number; y: number; s?: number; t?: number; night?: boolean }> = ({ x, y, s = 1, t = 0, night = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={200} ry={56} fill={night ? "#3f7fe0" : G.pond} {...ol(G.pond)} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-120 + i * 80 + Math.sin(t + i) * 10} ${-10 + i * 8} q 20 -8 40 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />)}
    {[[-150, -10], [130, 6]].map(([lx, ly], i) => (
      <g key={i} transform={`translate(${lx} ${ly})`}>
        <ellipse rx={30} ry={11} fill="#3ec96a" {...ol("#3ec96a", 2)} />
        {i === 0 && <circle cx={6} cy={-6} r={8} fill="#ff6fae" {...ol("#ff6fae", 1.6)} />}
      </g>
    ))}
    {[-200, -180, 190, 205].map((rx, i) => <path key={i} d={`M ${rx} 10 q ${i % 2 ? 6 : -6} -40 ${i % 2 ? 14 : -8} -70`} fill="none" stroke="#3fae4a" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

export const LeafPile: React.FC<{ x: number; y: number; s?: number; seed?: number }> = ({ x, y, s = 1, seed = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 Q -90 -70 0 -80 Q 90 -70 110 0 Z" fill="#ff9a1f" {...ol("#ff9a1f")} />
    {Array.from({ length: 14 }, (_, i) => {
      const lx = (rnd(seed + i) - 0.5) * 190;
      const ly = -rnd(seed + i + 20) * 64 - 6;
      return <path key={i} d={`M ${lx} ${ly} q 12 -14 26 0 q -12 14 -26 0 Z`} fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3]} transform={`rotate(${rnd(i + seed) * 180} ${lx + 13} ${ly})`} {...ol(P.treeLeafA, 1.4)} />;
    })}
  </g>
);

export const WoodPile: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -20], [0, -20], [60, -20], [-30, -56], [30, -56], [0, -92]].map(([lx, ly], i) => (
      <g key={i}>
        <rect x={lx - 70} y={ly - 16} width={140} height={34} rx={17} fill={G.stick} {...ol(G.stick)} />
        <ellipse cx={lx + 66} cy={ly + 1} rx={14} ry={16} fill="#e8b47a" {...ol(G.stick, 2)} />
      </g>
    ))}
  </g>
);

export const BrickStack: React.FC<{ x: number; y: number; s?: number; n?: number }> = ({ x, y, s = 1, n = 9 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {Array.from({ length: n }, (_, i) => {
      const row = Math.floor(i / 3);
      const col = i % 3;
      return <rect key={i} x={-96 + col * 64 + (row % 2) * 16} y={-30 - row * 30} width={60} height={28} rx={4} fill={i % 4 === 1 ? G.brickDark : G.brick} {...ol(G.brick)} />;
    })}
  </g>
);

// ---------------------------------------------------------------- inside Penny's brick house
export const COTTAGE_W = 3840;
export const COTTAGE_H = 1080;
export const COTTAGE_FLOOR = 960;
// A quilt drawn OVER a sleeper (feet at x, y), so only the head and shoulders peek out
export const Quilt: React.FC<{ x: number; y: number; w?: number; h?: number; col: string }> = ({ x, y, w = 200, h = 130, col }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-w / 2} 10 Q ${-w / 2 - 10} ${-h} ${-w * 0.3} ${-h} L ${w * 0.3} ${-h} Q ${w / 2 + 10} ${-h} ${w / 2} 10 Z`} fill={col} {...ol(col)} />
    <path d={`M ${-w * 0.42} ${-h + 18} L ${w * 0.42} ${-h + 18}`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />
    {[-0.25, 0, 0.25].map((k) => <path key={k} d={`M ${k * w} ${-h + 30} L ${k * w} 4`} stroke="#ffffff" strokeWidth={4} opacity={0.45} />)}
  </g>
);

export const COT = { window1: 360, dresser: 820, armchair: 1420, fire: 1880, rugX: 1900, door: 2920, window2: 3420 } as const;

export const Cottage: React.FC<{ t: number; night?: boolean; door?: number; bedtime?: boolean; children?: React.ReactNode }> = ({ t, night = false, door = 0, bedtime = false, children }) => {
  const F = COTTAGE_FLOOR;
  const outside = night ? "#2f55d6" : "#8fd8ff";
  return (
    <g>
      {/* back wall: warm cream above, wooden panels below, red brick corners */}
      <rect x={-200} y={-200} width={COTTAGE_W + 400} height={F + 200} fill={G.wallIn} />
      <rect x={-200} y={F - 250} width={COTTAGE_W + 400} height={250} fill={G.oak} />
      {Array.from({ length: 34 }, (_, i) => <path key={i} d={`M ${i * 120} ${F - 250} L ${i * 120} ${F}`} stroke={ink(G.oak)} strokeWidth={3} />)}
      <rect x={-200} y={F - 262} width={COTTAGE_W + 400} height={18} fill={blend(G.oak, "#ffffff", 0.2)} {...ol(G.oak)} />
      {/* wallpaper dots */}
      {Array.from({ length: 120 }, (_, i) => <circle key={i} cx={(i % 30) * 132 + ((Math.floor(i / 30) % 2) * 66)} cy={110 + Math.floor(i / 30) * 140} r={9} fill="#ffffff" opacity={0.8} />)}
      {/* ceiling beams */}
      <rect x={-200} y={-200} width={COTTAGE_W + 400} height={250} fill={G.oak} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 470 - 30} y={-20} width={60} height={90} fill={ink(G.oak, 0.85)} {...ol(G.oak)} />)}
      {/* floor */}
      <rect x={-200} y={F} width={COTTAGE_W + 400} height={400} fill={G.floorIn} />
      {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M -200 ${F + 20 + i * 30} L ${COTTAGE_W + 200} ${F + 20 + i * 30}`} stroke={ink(G.floorIn, 0.85)} strokeWidth={3} />)}
      {/* kitchen: a round window, a dresser with plates and jars */}
      <g transform={`translate(${COT.window1} 380)`}>
        <circle r={150} fill={outside} {...ol("#ffffff", 14)} />
        {night ? <circle cx={50} cy={-50} r={34} fill="#fff3b0" /> : <circle cx={60} cy={-50} r={40} fill={G.sun} />}
        <path d="M -150 0 L 150 0 M 0 -150 L 0 150" stroke="#ffffff" strokeWidth={12} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 150} -150 Q ${sd * 200} 0 ${sd * 170} 170 L ${sd * 210} 170 Q ${sd * 240} 0 ${sd * 200} -170 Z`} fill="#ff6f9a" {...ol("#ff6f9a")} />)}
      </g>
      <g transform={`translate(${COT.dresser} ${F})`}>
        <rect x={-180} y={-560} width={360} height={560} rx={10} fill="#3ec9b8" {...ol("#3ec9b8")} />
        {[-480, -360].map((y) => <rect key={y} x={-160} y={y} width={320} height={14} fill={ink("#3ec9b8", 0.8)} />)}
        {[-120, -40, 40, 120].map((x, i) => <circle key={x} cx={x} cy={-520} r={34} fill="#ffffff" {...ol("#ffffff", 3)} stroke={["#ff6f9a", "#4fb3ff", "#ffcf2e", "#b77bff"][i]} />)}
        {[-110, -30, 50, 120].map((x, i) => (
          <g key={x} transform={`translate(${x} -366)`}>
            <rect x={-24} y={-70} width={48} height={70} rx={10} fill="#e8f6ff" {...ol("#e8f6ff", 2)} stroke="#9ab8d0" />
            <rect x={-20} y={-40} width={40} height={36} rx={6} fill={[G.honey, "#ff6f7d", G.jam, "#7ed957"][i]} />
          </g>
        ))}
        <rect x={-180} y={-260} width={360} height={260} rx={10} fill={ink("#3ec9b8", 0.85)} {...ol("#3ec9b8")} />
        {[-90, 90].map((x) => <circle key={x} cx={x} cy={-130} r={10} fill="#ffcf2e" />)}
      </g>
      {/* hearth */}
      <g transform={`translate(${COT.fire} ${F})`}>
        <Fireplace t={t} fire={1} />
      </g>
      <ellipse cx={COT.rugX} cy={F + 70} rx={620} ry={70} fill={G.rug} {...ol(G.rug)} />
      <ellipse cx={COT.rugX} cy={F + 70} rx={520} ry={52} fill="none" stroke="#ffd0dc" strokeWidth={8} strokeDasharray="20 16" />
      <g transform={`translate(${COT.armchair} ${F + 30})`}>
        <Armchair s={1.2} />
      </g>
      {/* a framed picture of Mama Pig (full colour) */}
      <g transform="translate(2420 330)">
        <rect x={-110} y={-130} width={220} height={260} rx={16} fill="#ffcf2e" {...ol("#ffcf2e", 3)} />
        <rect x={-90} y={-110} width={180} height={220} rx={10} fill="#bfe8ff" />
        <circle cx={0} cy={-10} r={60} fill={G.pig} {...ol(G.pig)} />
        <ellipse cx={0} cy={6} rx={24} ry={17} fill={G.snout} />
        {[-1, 1].map((sd) => <circle key={sd} cx={sd * 22} cy={-26} r={8} fill={P.eye} />)}
        <path d="M -60 70 Q 0 40 60 70 L 60 110 L -60 110 Z" fill={G.mamaDress} />
      </g>
      {/* front door (seen from inside): opens to the porch light outside */}
      <g transform={`translate(${COT.door} ${F})`}>
        <path d="M -130 0 L -130 -420 Q 0 -540 130 -420 L 130 0 Z" fill={night ? "#2f55d6" : "#ffe9a8"} {...ol(G.brick, 6)} />
        {door > 0 && night && <circle cx={0} cy={-300} r={4} fill="#fff6c8" />}
        <g transform={`translate(-110 0) scale(${1 - door * 0.85} 1) translate(110 0)`}>
          <path d="M -110 0 L -110 -410 Q 0 -510 110 -410 L 110 0 Z" fill={G.oak} {...ol(G.oak)} />
          {[-60, 0, 60].map((x) => <path key={x} d={`M ${x} -8 L ${x} ${-420 - (60 - Math.abs(x)) * 1.2}`} stroke={ink(G.oak)} strokeWidth={4} />)}
          <circle cx={-70} cy={-200} r={12} fill="#ffcf2e" {...ol("#ffcf2e", 2)} />
        </g>
        {door > 0 && <path d="M -110 0 L -110 -410 Q 0 -510 110 -410 L 110 0 Z" fill="#ffd27a" opacity={door * 0.35} />}
        <rect x={-160} y={-14} width={320} height={22} rx={6} fill="#d8d0f0" {...ol("#d8d0f0")} />
      </g>
      {/* coat hooks: Pip's straw hat, Penny's helmet */}
      <g transform="translate(3200 420)">
        <rect x={-90} y={-14} width={180} height={28} rx={8} fill={G.oak} {...ol(G.oak)} />
        <ellipse cx={-46} cy={30} rx={56} ry={14} fill={G.straw} {...ol(G.straw)} />
        <path d="M -76 28 Q -74 -10 -46 -12 Q -18 -10 -16 28 Z" fill={G.straw} {...ol(G.straw)} />
        <path d="M 16 34 Q 14 -18 54 -20 Q 94 -18 92 34 Z" fill={G.helmet} {...ol(G.helmet)} />
        <rect x={6} y={30} width={96} height={10} rx={5} fill={G.helmet} {...ol(G.helmet)} />
      </g>
      <g transform={`translate(${COT.window2} 400)`}>
        <rect x={-140} y={-170} width={280} height={300} rx={20} fill={outside} {...ol("#ffffff", 12)} />
        {night && Array.from({ length: 8 }, (_, i) => <circle key={i} cx={-110 + rnd(i) * 220} cy={-150 + rnd(i + 4) * 160} r={3} fill="#fff6c8" />)}
        {!night && <FluffyCloud x={-30} y={-80} s={0.5} />}
        <path d="M 0 -170 L 0 130 M -140 -20 L 140 -20" stroke="#ffffff" strokeWidth={10} />
        <rect x={-160} y={130} width={320} height={30} rx={8} fill={G.oak} {...ol(G.oak)} />
        {[-100, -40, 20, 80].map((x, i) => (
          <g key={x}>
            <path d={`M ${x} 130 l 0 -24`} stroke="#3fae4a" strokeWidth={4} />
            <circle cx={x} cy={102} r={12} fill={["#ff4f8a", "#ffcf2e", "#b77bff", "#ff8a3a"][i]} />
          </g>
        ))}
      </g>
      {/* bedtime: quilts and cushions on the rug */}
      {bedtime &&
        [[1560, "#ffcf2e"], [1760, "#4fb3ff"], [1960, "#7ed957"], [2160, "#ff6fae"], [2340, "#b77bff"]].map(([x, c], i) => (
          <g key={i} transform={`translate(${x} ${F + 70})`}>
            <rect x={-90} y={-40} width={180} height={70} rx={30} fill={c as string} {...ol(c as string)} />
            {[-50, 0, 50].map((qx) => <path key={qx} d={`M ${qx} -36 L ${qx} 26`} stroke="#ffffff" strokeWidth={4} opacity={0.5} />)}
          </g>
        ))}
      {night && <rect x={-200} y={-200} width={COTTAGE_W + 400} height={COTTAGE_H + 400} fill="#3a3aa8" opacity={0.07} />}
      {night && <ellipse cx={COT.fire} cy={F - 200} rx={900} ry={520} fill="#ffcf6a" opacity={0.2} />}
      {children}
    </g>
  );
};
