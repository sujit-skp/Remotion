// More story props for "When You Die" (Part 2 onwards)
import React from "react";
import { interpolateColors } from "remotion";
import { HandText, Title } from "../../ExtremeWealth/lib/draw";
import { BLUE, FLOOR_Y, GOLD, INK, RED, WHITE } from "../../ExtremeWealth/lib/theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// Thermometer whose mercury drops as `cold` goes 0 → 1, frosting over
export const IcyThermometer: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly cold: number }> = ({ x, y, s = 1, cold }) => {
  const level = 1 - 0.8 * cold;
  const fill = interpolateColors(cold, [0, 1], [RED, "#6fd3ff"]);
  return (
    <g transform={at(x, y, s)}>
      <rect x={-34} y={-360} width={68} height={360} rx={34} fill={WHITE} strokeWidth={7} />
      <rect x={-16} y={-340 + 300 * (1 - level)} width={32} height={300 * level + 20} rx={16} fill={fill} stroke="none" />
      <circle cx={0} cy={20} r={56} fill={fill} strokeWidth={7} />
      {[0.2, 0.4, 0.6, 0.8].map((k) => (
        <path key={k} d={`M 34 ${-340 + 300 * k} L 56 ${-340 + 300 * k}`} strokeWidth={5} />
      ))}
      {cold > 0.5 &&
        [
          [-70, -300],
          [70, -220],
          [-80, -120],
          [80, -40],
        ].map(([fx, fy], i) => (
          <g key={i} transform={`translate(${fx} ${fy}) scale(${(cold - 0.5) * 2})`} stroke="#6fd3ff" strokeWidth={6}>
            <path d="M -20 0 L 20 0 M 0 -20 L 0 20 M -14 -14 L 14 14 M -14 14 L 14 -14" />
          </g>
        ))}
    </g>
  );
};

// A small bone saw (held item)
export const SawTool: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-30)`}>
    <rect x={-12} y={-20} width={24} height={60} rx={8} fill="#5b6472" strokeWidth={4} />
    <circle cx={0} cy={-50} r={30} fill="#dfe6ee" strokeWidth={5} />
    {new Array(10).fill(true).map((_, i) => {
      const a = (i / 10) * Math.PI * 2;
      return <path key={i} d={`M ${Math.cos(a) * 30} ${-50 + Math.sin(a) * 30} L ${Math.cos(a + 0.2) * 40} ${-50 + Math.sin(a + 0.2) * 40}`} strokeWidth={4} />;
    })}
  </g>
);

// Lectern for a debate; stands in front of a figure's legs
export const Podium: React.FC<Pos & { readonly color?: string; readonly label?: string }> = ({ x, y = FLOOR_Y, s = 1, color = "#8a5a3c", label }) => (
  <g transform={at(x, y, s)}>
    <path d="M -130 -300 L 130 -300 L 100 0 L -100 0 Z" fill={color} strokeWidth={7} />
    <rect x={-150} y={-330} width={300} height={40} rx={8} fill="#a8744d" strokeWidth={6} />
    {label && <HandText x={0} y={-160} text={label} size={44} color={WHITE} />}
  </g>
);

// A fuzzy grey dream cloud (blurry blobs), for "vague dreams"
export const DreamCloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly id: string }> = ({ x, y, s = 1, now, id }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <defs>
        <filter id={id} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation={14} />
        </filter>
      </defs>
      <g filter={`url(#${id})`} stroke="none">
        {[
          [-110, 10, 90],
          [0, -30, 110],
          [110, 10, 90],
          [-40, 50, 80],
          [60, 55, 80],
        ].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx + Math.sin(now * 1.5 + i) * 10} cy={cy} r={r} fill="#b9b3c9" />
        ))}
      </g>
      <HandText x={0} y={10} text="z z z" size={60} color="#8a83a0" />
    </g>
  );

// Manila case folder with a title tab
export const CaseFolder: React.FC<Pos & { readonly title: string; readonly rotate?: number; readonly star?: boolean }> = ({ x, y = 540, s = 1, title, rotate = 0, star = false }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s})`}>
      <path d="M -260 -170 L -120 -170 L -90 -140 L 260 -140 L 260 170 L -260 170 Z" fill="#f2c86b" strokeWidth={7} />
      <rect x={-230} y={-110} width={460} height={250} rx={6} fill="#fff7e0" strokeWidth={5} />
      {[-50, 0, 50].map((ly) => (
        <path key={ly} d={`M -190 ${ly + 20} L 190 ${ly + 20}`} stroke="#d9cbb0" strokeWidth={5} />
      ))}
      <Title x={0} y={-50} text={title} size={52} color="#7a4a1a" />
      {star && (
        <path
          d="M 0 -40 L 12 -12 L 42 -12 L 18 6 L 28 36 L 0 18 L -28 36 L -18 6 L -42 -12 L -12 -12 Z"
          transform="translate(210 -150) scale(1.6)"
          fill={GOLD}
          strokeWidth={4}
        />
      )}
    </g>
  );

// Top-down floor plan: three rooms side by side. `room` (0–2) highlights one.
export const FloorPlan: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly children?: React.ReactNode }> = ({ x, y, s = 1, children }) => (
  <g transform={at(x, y, s)}>
    <rect x={-480} y={-220} width={960} height={440} rx={10} fill="#f4efe6" strokeWidth={10} />
    {[-160, 160].map((wx) => (
      <g key={wx}>
        <path d={`M ${wx} -220 L ${wx} -40 M ${wx} 60 L ${wx} 220`} strokeWidth={10} />
      </g>
    ))}
    {children}
  </g>
);

// An oxygen gauge (0–1) with an O₂ label
export const OxygenGauge: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly level: number }> = ({ x, y, s = 1, level }) => (
  <g transform={at(x, y, s)}>
    <rect x={-70} y={-220} width={140} height={300} rx={60} fill="#bfe6ff" strokeWidth={7} />
    <rect x={-40} y={-260} width={80} height={44} rx={10} fill="#8a8f98" strokeWidth={6} />
    <rect x={-44} y={40 - 230 * level} width={88} height={230 * level} rx={20} fill={level < 0.35 ? RED : BLUE} stroke="none" opacity={0.8} />
    <HandText x={0} y={-80} text="O₂" size={64} color={INK} />
  </g>
);
