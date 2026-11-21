// Small helpers and props for Extreme Wealth v2, part 5 (the experiments)
import React from "react";
import { FLOOR_Y, INK, WHITE, ramp } from "../../ExtremeWealth/lib/theme";
import { ease } from "../../WhenYouDie/lib/camera";

// Eased move from `from` to `to` between a and b (absolute seconds)
export const mv = (now: number, a: number, b: number, from: number, to: number) => from + (to - from) * ease(ramp(now, a, b));

// True while a walk between a and b is under way
export const during = (now: number, a: number, b: number) => now > a && now < b;

// A small hop: height of the arc (0 at both ends) between a and b
export const hopY = (now: number, a: number, b: number, h = 90) => {
  const k = ramp(now, a, b);
  return k > 0 && k < 1 ? -Math.sin(k * Math.PI) * h : 0;
};

// Office chair sized for a sitting Figure of scale `s` (the seat meets the figure's hips)
export const OfficeChair: React.FC<{ readonly x: number; readonly s?: number; readonly flip?: boolean; readonly color?: string }> = ({
  x,
  s = 1.6,
  flip = false,
  color = "#3b6fb6",
}) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s * (flip ? -1 : 1)} ${s})`} strokeWidth={5 / s}>
    <path d="M 0 -40 L 0 -14 M -38 -6 L 38 -6" strokeWidth={8 / s} />
    <circle cx={-38} cy={-4} r={5} fill={INK} />
    <circle cx={38} cy={-4} r={5} fill={INK} />
    <rect x={-62} y={-56} width={124} height={18} rx={8} fill={color} />
    <rect x={-70} y={-200} width={22} height={150} rx={10} fill={color} />
  </g>
);

// Wall whiteboard with a tray
export const Whiteboard: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s?: number }> = ({ x, y, w, h, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill={WHITE} strokeWidth={8} />
      <rect x={-w / 2 + 40} y={h / 2} width={w - 80} height={18} rx={6} fill="#a8b3c8" strokeWidth={5} />
    </g>
  );

// Hand-drawn tick and cross marks (font-independent)
export const Tick: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = "#2f9e44" }) =>
  s < 0.01 ? null : <path d={`M ${x - 26 * s} ${y} L ${x - 6 * s} ${y + 22 * s} L ${x + 30 * s} ${y - 26 * s}`} stroke={color} strokeWidth={11} />;

export const Cross: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = "#e8372c" }) =>
  s < 0.01 ? null : (
    <path d={`M ${x - 22 * s} ${y - 22 * s} L ${x + 22 * s} ${y + 22 * s} M ${x + 22 * s} ${y - 22 * s} L ${x - 22 * s} ${y + 22 * s}`} stroke={color} strokeWidth={11} />
  );

// Lab wall shelf with a few flasks (set dressing)
export const LabShelf: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={0} width={340} height={18} rx={4} fill="#b06a3b" strokeWidth={5} />
    <path d="M -120 0 L -120 -40 L -140 -90 L -100 -90 L -120 -40" fill="#9be7c4" strokeWidth={5} />
    <path d="M -40 0 L -64 -70 L -16 -70 Z" fill="#ffd166" strokeWidth={5} />
    <rect x={24} y={-100} width={30} height={100} rx={12} fill="#ff8fb1" strokeWidth={5} />
    <circle cx={110} cy={-36} r={36} fill="#9ecbff" strokeWidth={5} />
    <path d="M 110 -72 L 110 -96" strokeWidth={8} />
  </g>
);

// Framed wall poster with a short word on it
export const Poster: React.FC<{ readonly x: number; readonly y: number; readonly w?: number; readonly h?: number; readonly color?: string; readonly children?: React.ReactNode }> = ({
  x,
  y,
  w = 220,
  h = 160,
  color = "#fff7d6",
  children,
}) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={color} strokeWidth={6} />
    {children}
  </g>
);
