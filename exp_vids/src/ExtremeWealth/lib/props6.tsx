import React from "react";
import { Draw, HandText } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, RED, TITLE_FONT, WHITE } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

export const PaperStack: React.FC<Pos & { readonly label?: string }> = ({ x, y = FLOOR_Y, s = 1, label }) => (
  <g transform={at(x, y, s)}>
    {new Array(6).fill(true).map((_, i) => (
      <rect key={i} x={-120 + (i % 2) * 8} y={-30 - i * 30} width={240} height={30} rx={4} fill={WHITE} strokeWidth={5} />
    ))}
    {label && <HandText x={0} y={-230} text={label} size={40} color={GREEN} />}
  </g>
);

// A cartoon bug buzzing in circles around (x, y)
export const Bug: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly r?: number }> = ({ x, y, now, r = 90 }) => {
  const bx = x + Math.cos(now * 6) * r;
  const by = y + Math.sin(now * 9) * r * 0.5;
  const flap = Math.sin(now * 60) * 0.5 + 0.5;
  return (
    <g transform={`translate(${bx} ${by})`}>
      <ellipse cx={-8} cy={-18} rx={16} ry={10 + flap * 8} fill="#dff4ff" strokeWidth={3} />
      <ellipse cx={10} cy={-18} rx={16} ry={10 + flap * 8} fill="#dff4ff" strokeWidth={3} />
      <ellipse cx={0} cy={0} rx={22} ry={16} fill="#2f9e44" strokeWidth={4} />
      <circle cx={16} cy={-4} r={4} fill={INK} stroke="none" />
      <path d="M 18 -12 l 10 -14 M 12 -14 l 4 -16" strokeWidth={3} />
    </g>
  );
};

export const Mirror: React.FC<Pos & { readonly children?: React.ReactNode }> = ({ x, y = 560, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    <ellipse cx={0} cy={0} rx={220} ry={300} fill="#8a5a3c" strokeWidth={8} />
    <ellipse cx={0} cy={0} rx={190} ry={270} fill="#dff4ff" strokeWidth={5} />
    <defs>
      <clipPath id={`mirror${Math.round(x)}`}>
        <ellipse cx={0} cy={0} rx={188} ry={268} />
      </clipPath>
    </defs>
    <g clipPath={`url(#mirror${Math.round(x)})`}>{children}</g>
    <path d="M -120 -180 Q -150 -60 -110 40" stroke={WHITE} strokeWidth={14} opacity={0.7} />
  </g>
);

export const Rock: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -70 0 Q -80 -60 -20 -70 Q 40 -80 70 -30 Q 85 0 70 0 Z" fill="#9aa0a8" strokeWidth={6} />
  </g>
);

// Heart-shaped circuit board labelled EMPATHY
export const CircuitHeart: React.FC<Pos & { readonly glow?: number }> = ({ x, y = 520, s = 1, glow = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M 0 220 C -330 20 -230 -250 0 -110 C 230 -250 330 20 0 220 Z" fill="#2f9e44" strokeWidth={9} />
    {[
      "M -150 -60 L -60 -60 L -60 20 L 20 20",
      "M 150 -40 L 70 -40 L 70 60 L -20 60 L -20 120",
      "M -120 60 L -40 60",
      "M 110 90 L 30 90 L 30 150",
    ].map((d) => (
      <path key={d} d={d} stroke={GOLD} strokeWidth={8} opacity={0.6 + glow * 0.4} />
    ))}
    {[
      [-150, -60],
      [20, 20],
      [150, -40],
      [-20, 120],
      [-120, 60],
      [30, 150],
    ].map(([cx, cy]) => (
      <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={12} fill={GOLD} strokeWidth={4} />
    ))}
    <rect x={-90} y={-10} width={180} height={70} rx={8} fill={INK} transform="translate(0 -100)" />
    <text x={0} y={-52} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={GOLD} stroke="none">
      EMPATHY
    </text>
  </g>
);

// Stick-figure head with an EEG cap (for measurement scenes); feet at (x, y)
export const EEGCap: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -52 -284 Q -50 -345 0 -348 Q 50 -345 52 -284 Z" fill="#4dabf7" strokeWidth={5} />
    {[-40, -15, 15, 40].map((cx, i) => (
      <g key={cx}>
        <circle cx={cx} cy={-322 + Math.abs(cx) * 0.4} r={8} fill={GOLD} strokeWidth={3} />
        <path d={`M ${cx} ${-330 + Math.abs(cx) * 0.4} Q ${cx + 30} ${-420 - i * 10} ${120 + i * 20} -440`} stroke={["#e8372c", "#2f9e44", "#7b4bd6", "#ff8a3d"][i]} strokeWidth={4} />
      </g>
    ))}
  </g>
);

// Screen showing a bar graph of brain activity; `level` 0–1 scales the bars
export const ActivityScreen: React.FC<Pos & { readonly level: number; readonly label?: string; readonly hand?: number }> = ({ x, y = 420, s = 1, level, label = "mirror activity", hand }) => (
  <g transform={at(x, y, s)}>
    <rect x={-300} y={-200} width={600} height={400} rx={24} fill="#1b1f2e" strokeWidth={8} />
    {hand !== undefined ? (
      <g transform={`translate(0 20) rotate(${Math.sin(hand * 6) * 25})`}>
        <path d="M -30 60 L -30 -40 M -10 60 L -10 -70 M 10 60 L 10 -70 M 30 60 L 30 -50 M -50 30 L -40 -10" stroke={WHITE} strokeWidth={14} />
        <rect x={-50} y={20} width={100} height={80} rx={20} fill={WHITE} stroke="none" />
      </g>
    ) : (
      [-200, -100, 0, 100, 200].map((bx, i) => {
        const h = (120 + ((i * 53) % 90)) * level + 10;
        return <rect key={bx} x={bx - 34} y={140 - h} width={68} height={h} rx={6} fill={level > 0.5 ? "#51cf66" : "#ff6b6b"} stroke="none" />;
      })
    )}
    <path d="M -270 142 L 270 142" stroke="#6b7280" strokeWidth={4} />
    <text x={0} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill="#bfdbfe" stroke="none">
      {label}
    </text>
  </g>
);

// Simple brain-scan card with a highlighted region whose size shows the difference
export const BrainScan: React.FC<Pos & { readonly region: number; readonly label: string }> = ({ x, y = 520, s = 1, region, label }) => (
  <g transform={at(x, y, s)}>
    <rect x={-260} y={-260} width={520} height={520} rx={24} fill="#0f1730" strokeWidth={8} />
    <path
      d="M -170 30 Q -200 -40 -140 -80 Q -130 -140 -60 -130 Q -20 -170 40 -140 Q 100 -165 140 -110 Q 200 -90 185 -20 Q 210 40 160 80 Q 150 130 80 120 Q 30 150 -30 120 Q -90 140 -130 100 Q -190 90 -170 30 Z"
      fill="#8a9bd6"
      stroke="#cfd8ff"
      strokeWidth={6}
      transform="scale(1.1)"
    />
    <ellipse cx={60} cy={-10} rx={70 * region} ry={50 * region} fill="#ffd43b" stroke="#fff3a0" strokeWidth={5} opacity={0.9} />
    <text x={0} y={225} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={36} fill={WHITE} stroke="none">
      {label}
    </text>
  </g>
);

export const CautionSign: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 L 0 -120" strokeWidth={10} />
    <path d="M 0 -300 L 110 -110 L -110 -110 Z" fill={GOLD} strokeWidth={8} />
    <text x={0} y={-140} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={90} fill={INK} stroke="none">
      !
    </text>
  </g>
);

// A tangled knot between two labels; `untangle` 0 → 1 straightens it
export const Tangle: React.FC<{ readonly x: number; readonly y: number; readonly untangle?: number; readonly progress?: number }> = ({ x, y, untangle = 0, progress = 1 }) => {
  const k = 1 - untangle;
  const d = `M ${x - 360} ${y} C ${x - 200} ${y - 200 * k} ${x - 120} ${y + 220 * k} ${x - 40} ${y - 60 * k} S ${x + 60} ${y + 200 * k} ${x + 120} ${y - 140 * k} S ${x + 260} ${y + 80 * k} ${x + 360} ${y}`;
  return <Draw d={d} progress={progress} stroke="#ff8fb1" strokeWidth={12} />;
};

export const Paper: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly text: string; readonly progress: number }> = ({ x, y, s = 1, text, progress }) => (
  <g transform={`translate(${x} ${y}) rotate(-4) scale(${s})`}>
    <rect x={-220} y={-150} width={440} height={300} rx={8} fill={WHITE} strokeWidth={6} />
    <defs>
      <clipPath id={`paper${Math.round(x)}`}>
        <rect x={-200} y={-120} width={400 * progress} height={240} />
      </clipPath>
    </defs>
    <g clipPath={`url(#paper${Math.round(x)})`}>
      <HandText x={0} y={0} text={text} size={40} color={BLUE} />
    </g>
  </g>
);

export const Pencil: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(35)`}>
    <rect x={-10} y={-90} width={20} height={80} fill={GOLD} strokeWidth={4} />
    <path d="M -10 -10 L 0 14 L 10 -10 Z" fill="#f4d6b8" strokeWidth={4} />
    <rect x={-10} y={-104} width={20} height={14} fill={RED} strokeWidth={3} />
  </g>
);
