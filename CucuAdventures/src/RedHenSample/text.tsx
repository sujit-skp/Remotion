import React from "react";
import { FONT } from "../GaneshRace/theme";
import { ink } from "../GaneshRaceV2/theme";

// Text for the style sample: thin outlines in a deeper shade of the text's own colour (no bold black lines),
// with a soft same-colour shadow for depth.

export const SoftTitle: React.FC<{ readonly x: number; readonly y: number; readonly size: number; readonly text: string; readonly fill?: string; readonly rot?: number }> = ({
  x,
  y,
  size,
  text,
  fill = "#ffd23f",
  rot = 0,
}) => {
  const edge = ink(fill);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`} fontFamily={FONT} fontWeight={800} fontSize={size} textAnchor="middle">
      {/* soft depth: the same deeper shade, offset down */}
      <text y={size * 0.06} fill={edge} opacity={0.55}>
        {text}
      </text>
      <text fill={fill} stroke={edge} strokeWidth={size * 0.035} strokeLinejoin="round" paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

export const SoftQ: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly rot: number }> = ({ x, y, s, rot }) =>
  s <= 0.01 ? null : <SoftTitle x={x} y={y} size={150 * s} text="?" fill="#ffd23f" rot={rot} />;

// Speech bubble: white with a thin border in a deeper shade of the text colour
export const SoftBubble: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly size?: number; readonly tail?: number; readonly color?: string }> = ({
  x,
  y,
  s,
  text,
  size = 64,
  tail = -1,
  color = "#e8304f",
}) => {
  if (s <= 0.01) return null;
  const edge = ink(color);
  const bw = Math.max(180, text.length * size * 0.56 + 70);
  const bh = size * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={tail * 10} cy={bh / 2 + 18} rx={bw * 0.42} ry={10} fill={edge} opacity={0.15} />
      <path d={`M${tail * 30} ${bh / 2 - 6} L${tail * 70} ${bh / 2 + 46} L${tail * -10} ${bh / 2 - 6}Z`} fill="#ffffff" stroke={edge} strokeWidth={3} strokeLinejoin="round" />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh / 2} fill="#ffffff" stroke={edge} strokeWidth={3.5} />
      <path d={`M${tail * 26} ${bh / 2 - 2} L${tail * -6} ${bh / 2 - 2}`} stroke="#ffffff" strokeWidth={6} />
      <text y={size * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={color} stroke={edge} strokeWidth={size * 0.025} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

// HTML text style: thin self-coloured edge
export const softInk = (color: string, w = 3): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${ink(color)}`, paintOrder: "stroke fill", textShadow: `0 6px 0 ${ink(color)}55` });
