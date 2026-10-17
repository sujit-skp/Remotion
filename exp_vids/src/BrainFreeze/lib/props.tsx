// Story 06 shared scene pieces: speech/thought bubbles, the view through Ethan's eyes, small cards and tags.
import React from "react";
import { HAND_FONT, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";
import { PAL, Rachel } from "./cast";
import { Label, O, Trophy } from "./places";

// Speech bubble (quoted lines only; no mouth animation). Tail points at (tx, ty). `s` scales it about its centre.
export const Bubble: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly text: string;
  readonly tx: number;
  readonly ty: number;
  readonly w?: number;
  readonly size?: number;
  readonly s?: number;
  readonly color?: string;
  readonly opacity?: number;
}> = ({ x, y, text, tx, ty, w, size = 34, s = 1, color = PAL.navy, opacity = 1 }) => {
  if (s < 0.01 || opacity <= 0) return null;
  const width = w ?? text.length * size * 0.56 + 60;
  // tail base sits on the side of the bubble facing the tail tip
  const below = ty > y;
  const by = below ? y + 30 : y - 30;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={opacity} {...O}>
      <path d={`M ${x - 22} ${by} L ${tx} ${ty} L ${x + 22} ${by} Z`} fill={WHITE} />
      <rect x={x - width / 2} y={y - 40} width={width} height={80} rx={36} fill={WHITE} />
      <path d={`M ${x - 20} ${below ? y + 39 : y - 39} L ${x + 20} ${below ? y + 39 : y - 39}`} stroke={WHITE} strokeWidth={5} />
      <Label x={x} y={y + 12} text={text} size={size} color={color} />
    </g>
  );
};

// Thought bubble (cloud) with small trailing circles toward (tx, ty).
export const Thought: React.FC<{ readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly w?: number; readonly s?: number; readonly opacity?: number; readonly children?: React.ReactNode }> = ({
  x,
  y,
  tx,
  ty,
  w = 340,
  s = 1,
  opacity = 1,
  children,
}) => {
  if (s < 0.01 || opacity <= 0) return null;
  const h = 130;
  const bumps = 7;
  let d = "";
  for (let i = 0; i < bumps * 2; i++) {
    const a = (i / (bumps * 2)) * Math.PI * 2;
    const r = i % 2 ? 1.0 : 1.12;
    const px = x + Math.cos(a) * (w / 2) * r;
    const py = y + Math.sin(a) * (h / 2) * r;
    d += i === 0 ? `M ${px} ${py}` : ` Q ${x + Math.cos(a - Math.PI / (bumps * 2)) * (w / 2) * 1.22} ${y + Math.sin(a - Math.PI / (bumps * 2)) * (h / 2) * 1.3} ${px} ${py}`;
  }
  d += ` Q ${x + Math.cos(-Math.PI / (bumps * 2)) * (w / 2) * 1.22} ${y + Math.sin(-Math.PI / (bumps * 2)) * (h / 2) * 1.3} ${x + (w / 2) * 1.12} ${y} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={opacity} {...O}>
      {[0.25, 0.55, 0.8].map((k, i) => (
        <circle key={k} cx={tx + (x - tx) * k * 0.7} cy={ty + (y + h / 2 - ty) * k * 0.7} r={7 + i * 5} fill={WHITE} />
      ))}
      <path d={d} fill={WHITE} />
      {children}
    </g>
  );
};

// A small orange mistake card with a ✗ (centre at x, y).
export const XCard: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number; readonly rot?: number }> = ({ x, y, text, s = 1, rot = 0 }) => {
  if (s < 0.01) return null;
  const w = text.length * 20 + 110;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={16} fill={PAL.paper} />
      <circle cx={-w / 2 + 38} cy={0} r={22} fill={PAL.bad} />
      <path d={`M ${-w / 2 + 29} -9 L ${-w / 2 + 47} 9 M ${-w / 2 + 47} -9 L ${-w / 2 + 29} 9`} stroke={PAL.paper} strokeWidth={5} />
      <Label x={22} y={12} text={text} size={34} color={PAL.navy} />
    </g>
  );
};

// Pointed tag (e.g. "COST?"), centre at (x, y).
export const Tag: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number; readonly rot?: number; readonly color?: string }> = ({ x, y, text, s = 1, rot = -4, color = PAL.mustard }) => {
  if (s < 0.01) return null;
  const w = text.length * 26 + 70;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`} {...O}>
      <path d={`M ${-w / 2} -38 L ${w / 2 - 30} -38 L ${w / 2} 0 L ${w / 2 - 30} 38 L ${-w / 2} 38 Z`} fill={color} />
      <circle cx={w / 2 - 32} cy={0} r={8} fill={PAL.paper} />
      <Label x={-14} y={14} text={text} size={40} color={PAL.ink} />
    </g>
  );
};

// Small note label on a paper strip (hand font), centre at (x, y).
export const Note: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s?: number; readonly size?: number; readonly color?: string; readonly font?: string }> = ({
  x,
  y,
  text,
  s = 1,
  size = 34,
  color = PAL.navy,
  font = TITLE_FONT,
}) => {
  if (s < 0.01) return null;
  const w = text.length * size * 0.6 + 50;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.9} rx={14} fill={PAL.paper} />
      <Label x={0} y={size * 0.36} text={text} size={size} color={color} font={font} />
    </g>
  );
};

// The office as seen through Ethan's two round "eye" windows in the control room (Rachel holding the trophy).
export const EyeView: React.FC<{ readonly glow?: number }> = ({ glow = 1 }) => (
  <g>
    {[700, 1220].map((wx) => (
      <g key={wx}>
        <clipPath id={`bf-eye${wx}`}>
          <circle cx={wx} cy={280} r={143} />
        </clipPath>
        <g clipPath={`url(#bf-eye${wx})`}>
          <rect x={wx - 150} y={130} width={300} height={300} fill="#cfeee0" />
          <rect x={wx - 150} y={360} width={300} height={80} fill="#b9a58c" />
          <Rachel x={wx + 30} y={470} scale={0.55} expression="happy" facing={-1} leftArm={60} />
          <Trophy x={wx - 35} y={355} s={0.45} label="" shine={glow} />
        </g>
      </g>
    ))}
  </g>
);

export { HAND_FONT };

// Rolling office chair (side view): seat top at y = `seat`, centre x; the back is on the `back` side (+1 right / -1 left).
export const OfficeChair: React.FC<{ readonly x: number; readonly seat?: number; readonly back?: 1 | -1 }> = ({ x, seat = 752, back = 1 }) => (
  <g {...O}>
    <rect x={x + back * 70 - 12} y={seat - 210} width={24} height={210} rx={10} fill={PAL.navy} />
    <rect x={x + back * 64 - 30} y={seat - 250} width={60} height={120} rx={22} fill={PAL.teal} />
    <rect x={x - 90} y={seat} width={180} height={26} rx={12} fill={PAL.teal} />
    <rect x={x - 8} y={seat + 26} width={16} height={100} fill="#8d99ae" />
    <path d={`M ${x - 80} ${905 - 14} L ${x + 80} ${905 - 14}`} strokeWidth={8} />
    {[-70, 0, 70].map((dx) => (
      <circle key={dx} cx={x + dx} cy={905 - 8} r={9} fill={PAL.ink} />
    ))}
  </g>
);

// Big chapter / title card in screen space, centre at (x, y).
export const TitleCard: React.FC<{ readonly x?: number; readonly y?: number; readonly text: string; readonly sub?: string; readonly s?: number; readonly opacity?: number }> = ({ x = 960, y = 540, text, sub, s = 1, opacity = 1 }) => {
  if (s < 0.01 || opacity <= 0) return null;
  const w = Math.max(text.length * 36 + 120, 700);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} {...O}>
      <rect x={-w / 2 + 10} y={-80} width={w} height={sub ? 200 : 160} rx={30} fill={PAL.ink} opacity={0.15} stroke="none" />
      <rect x={-w / 2} y={-90} width={w} height={sub ? 200 : 160} rx={30} fill={PAL.paper} strokeWidth={3} />
      <Label x={0} y={16} text={text} size={64} color={PAL.navy} />
      {sub && <Label x={0} y={80} text={sub} size={38} color={PAL.coral} font={HAND_FONT} />}
    </g>
  );
};

// ---------- small icons (centre at x, y; ~120 px) ----------
export const IconFile: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -40 -55 L 20 -55 L 40 -35 L 40 55 L -40 55 Z" fill={PAL.paper} />
    <path d="M 20 -55 L 20 -35 L 40 -35" fill="none" />
    <path d="M -24 -25 L 20 -25 M -24 -5 L 20 -5 M -24 15 L 6 15" strokeWidth={3} />
    <path d="M -6 -55 L 4 -20 L -10 5 L 8 30 L -2 55" stroke={PAL.bad} strokeWidth={5} fill="none" />
  </g>
);
export const IconScroll: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-42} y={-52} width={84} height={104} rx={8} fill={PAL.sand} />
    <path d="M -26 -28 L 26 -28 M -26 -10 L 26 -10 M -26 8 L 14 8" strokeWidth={3} />
    <path d="M -20 32 Q -6 18 4 34 Q 14 22 24 30" fill="none" stroke={PAL.blue} strokeWidth={4} />
    <path d="M 30 -60 L 54 -36 L 22 10 L 12 0 Z" fill={PAL.coral} />
  </g>
);
export const IconSpot: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -14 -60 L 14 -60 L 50 40 L -50 40 Z" fill="#fff3c4" stroke="none" />
    <rect x={-24} y={-70} width={48} height={22} rx={6} fill={PAL.navy} />
    <circle cx={0} cy={40} r={30} fill="none" stroke={PAL.bad} strokeWidth={5} />
    <circle cx={0} cy={40} r={14} fill="none" stroke={PAL.bad} strokeWidth={5} />
    <circle cx={0} cy={40} r={4} fill={PAL.bad} stroke="none" />
  </g>
);
export const IconTrapGift: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-46} y={-10} width={92} height={62} rx={6} fill={PAL.sky} />
    <rect x={-6} y={-10} width={12} height={62} fill={PAL.mustard} />
    <path d="M -46 -10 L -30 -62 L 34 -50 L 46 -10" fill={PAL.blue} />
    <path d="M -20 -40 L 10 -60 L 0 -30 L 26 -48" fill="none" stroke={PAL.ink} strokeWidth={4} />
    <path d="M -40 -12 L -30 -24 L -20 -12 L -10 -24 L 0 -12 L 10 -24 L 20 -12 L 30 -24 L 40 -12" fill={PAL.paper} strokeWidth={2} />
  </g>
);
export const Stopwatch: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly k?: number; readonly text?: string }> = ({ x, y, s = 1, k = 0, text = "2 s" }) => {
  const a = k * Math.PI * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      <rect x={-12} y={-82} width={24} height={18} rx={4} fill={PAL.navy} />
      <circle cx={0} cy={0} r={66} fill={PAL.paper} strokeWidth={4} />
      <path d={`M 0 0 L 0 -58 A 58 58 0 ${k > 0.5 ? 1 : 0} 1 ${Math.sin(a) * 58} ${-Math.cos(a) * 58} Z`} fill={PAL.teal} opacity={0.35} stroke="none" />
      <path d={`M 0 0 L ${Math.sin(a) * 50} ${-Math.cos(a) * 50}`} strokeWidth={5} />
      <Label x={0} y={30} text={text} size={30} color={PAL.navy} />
    </g>
  );
};
// Sticky note on a wall (centre at x, y).
export const Sticky: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly rot?: number; readonly s?: number; readonly color?: string }> = ({ x, y, text, rot = -3, s = 1, color = "#ffe98a" }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
      <rect x={-110} y={-70} width={220} height={140} fill={color} />
      <Label x={0} y={14} text={text} size={38} color={PAL.navy} />
    </g>
  );
