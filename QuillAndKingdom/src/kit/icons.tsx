// Flat icons for host cards (VIDEO-RULES §4: "2–3 icons"). Each is drawn in a 100×100 box centred on (0, 0),
// thin ink outlines, palette colours. Pure SVG, no hooks.
import React from "react";
import { P } from "../branding/art";

const S = { stroke: P.ink, strokeWidth: 4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const ICONS = {
  fur: (
    <g {...S}>
      <path d="M -40 30 Q -46 -10 -24 -34 Q 0 -46 24 -34 Q 46 -10 40 30 Q 20 22 0 34 Q -20 22 -40 30 Z" fill="#7a4f2a" />
      <path d="M -18 -10 Q 0 -2 18 -10 M -24 10 Q 0 18 24 10" fill="none" stroke="#c99a62" />
    </g>
  ),
  coin: (
    <g {...S}>
      <circle r={38} fill={P.gold} />
      <circle r={28} fill="none" stroke={P.goldDeep} />
      <path d="M -8 -16 L 8 -16 M 0 -16 L 0 16 M -10 16 L 10 16" fill="none" />
    </g>
  ),
  silver: (
    <g {...S}>
      <circle cx={-12} cy={8} r={30} fill="#cfd6de" />
      <circle cx={14} cy={-8} r={30} fill="#e3e8ee" />
      <circle cx={14} cy={-8} r={20} fill="none" stroke="#9aa5b1" />
    </g>
  ),
  silk: (
    <g {...S}>
      <path d="M -40 -30 Q -10 -46 40 -30 L 30 36 Q 0 24 -30 36 Z" fill={P.crimson} />
      <path d="M -26 -14 Q 0 -24 30 -12 M -22 8 Q 0 0 28 10" fill="none" stroke={P.goldLight} />
    </g>
  ),
  boat: (
    <g {...S}>
      <path d="M -46 6 Q 0 30 46 6 L 38 22 Q 0 38 -38 22 Z" fill="#8a5a32" />
      <line x1={0} y1={8} x2={0} y2={-44} />
      <path d="M 0 -42 L 30 -14 L 0 -10 Z" fill={P.crimson} />
      <path d="M 46 6 Q 54 -6 48 -14" fill="none" />
    </g>
  ),
  church: (
    <g {...S}>
      <rect x={-26} y={-6} width={52} height={44} fill="#fbfbf6" />
      <path d="M -16 -6 Q -18 -30 0 -40 Q 18 -30 16 -6 Z" fill={P.gold} />
      <line x1={0} y1={-40} x2={0} y2={-52} />
      <line x1={-6} y1={-47} x2={6} y2={-47} />
      <path d="M -8 38 L -8 16 Q 0 8 8 16 L 8 38" fill="#5a3d24" />
    </g>
  ),
  crown: (
    <g {...S}>
      <path d="M -38 22 L -42 -22 L -20 0 L 0 -32 L 20 0 L 42 -22 L 38 22 Z" fill={P.gold} />
      <rect x={-40} y={22} width={80} height={14} rx={3} fill={P.goldDeep} />
      <circle cx={0} cy={-34} r={5} fill={P.crimson} />
    </g>
  ),
  sword: (
    <g {...S}>
      <path d="M -6 -46 L 6 -46 L 6 18 L -6 18 Z" fill="#d9dee5" />
      <rect x={-22} y={18} width={44} height={8} rx={3} fill={P.goldDeep} />
      <rect x={-5} y={26} width={10} height={18} fill="#5a3d24" />
    </g>
  ),
  horse: (
    <g {...S}>
      <path d="M -36 4 Q -30 -16 4 -14 L 24 -36 Q 34 -40 38 -30 L 30 -10 Q 30 14 18 18 L 18 40 M -30 10 L -32 40 M -16 16 L -14 40 M 6 18 L 8 40" fill="#8a5a32" />
      <path d="M 24 -36 Q 14 -30 10 -16" fill="none" stroke="#3b2a1c" strokeWidth={6} />
    </g>
  ),
  bell: (
    <g {...S}>
      <path d="M -30 26 Q -28 -30 0 -34 Q 28 -30 30 26 Z" fill={P.gold} />
      <rect x={-36} y={24} width={72} height={10} rx={4} fill={P.goldDeep} />
      <circle cx={0} cy={40} r={6} fill={P.goldDeep} />
      <line x1={0} y1={-34} x2={0} y2={-44} />
    </g>
  ),
  eagle: (
    <g {...S}>
      <path d="M 0 -6 Q -30 -34 -44 -14 Q -32 -14 -30 4 Q -16 0 -8 14 L -8 30 L 8 30 L 8 14 Q 16 0 30 4 Q 32 -14 44 -14 Q 30 -34 0 -6 Z" fill={P.gold} />
      <circle cx={-12} cy={-22} r={6} fill={P.gold} />
      <circle cx={12} cy={-22} r={6} fill={P.gold} />
    </g>
  ),
  scroll: (
    <g {...S}>
      <rect x={-30} y={-34} width={60} height={68} fill={P.parch} />
      <rect x={-36} y={-42} width={72} height={10} rx={5} fill={P.parchDeep} />
      <rect x={-36} y={32} width={72} height={10} rx={5} fill={P.parchDeep} />
      <path d="M -18 -16 L 18 -16 M -18 -2 L 18 -2 M -18 12 L 8 12" fill="none" strokeWidth={3} />
    </g>
  ),
  bag: (
    <g {...S}>
      <path d="M -14 -26 Q -40 0 -32 24 Q -20 40 0 40 Q 20 40 32 24 Q 40 0 14 -26 Z" fill="#a0784a" />
      <path d="M -14 -26 L -20 -40 L 20 -40 L 14 -26 Z" fill="#a0784a" />
      <text x={0} y={22} textAnchor="middle" fontSize={34} fontWeight={700} fill={P.ink} stroke="none">₽</text>
    </g>
  ),
  cannon: (
    <g {...S}>
      <path d="M -40 -6 L 30 -24 L 34 -10 L -36 12 Z" fill="#4a4a50" />
      <circle cx={-10} cy={20} r={18} fill="#8a5a32" />
      <circle cx={-10} cy={20} r={5} fill={P.ink} />
    </g>
  ),
  ship: (
    <g {...S}>
      <path d="M -44 10 L 44 10 L 34 30 L -34 30 Z" fill="#6b4226" />
      <line x1={-10} y1={10} x2={-10} y2={-44} />
      <line x1={18} y1={10} x2={18} y2={-34} />
      <path d="M -10 -40 Q 6 -26 -10 -10 Z M 18 -30 Q 32 -18 18 -4 Z" fill="#fbfbf6" />
    </g>
  ),
  train: (
    <g {...S}>
      <rect x={-40} y={-20} width={56} height={36} fill={P.crimson} />
      <rect x={10} y={-34} width={24} height={50} fill="#4a4a50" />
      <rect x={-22} y={-38} width={10} height={18} fill="#4a4a50" />
      <circle cx={-26} cy={24} r={10} fill="#333" />
      <circle cx={2} cy={24} r={10} fill="#333" />
      <circle cx={26} cy={24} r={10} fill="#333" />
    </g>
  ),
  factory: (
    <g {...S}>
      <path d="M -44 36 L -44 -4 L -22 -18 L -22 -4 L 0 -18 L 0 -4 L 22 -18 L 22 36 Z" fill="#8a8f99" />
      <rect x={26} y={-44} width={14} height={80} fill="#6b6f78" />
      <rect x={-34} y={10} width={12} height={12} fill={P.goldLight} />
      <rect x={-8} y={10} width={12} height={12} fill={P.goldLight} />
    </g>
  ),
  wheat: (
    <g {...S}>
      <line x1={0} y1={44} x2={0} y2={-30} />
      {[-30, -16, -2, 12].map((y) => (
        <g key={y}>
          <ellipse cx={-9} cy={y} rx={8} ry={5} fill={P.gold} transform={`rotate(-30 -9 ${y})`} />
          <ellipse cx={9} cy={y} rx={8} ry={5} fill={P.gold} transform={`rotate(30 9 ${y})`} />
        </g>
      ))}
      <ellipse cx={0} cy={-40} rx={5} ry={9} fill={P.gold} />
    </g>
  ),
  skull: (
    <g {...S}>
      <path d="M -30 0 Q -30 -40 0 -40 Q 30 -40 30 0 Q 30 14 18 18 L 18 34 L -18 34 L -18 18 Q -30 14 -30 0 Z" fill="#f2efe6" />
      <circle cx={-12} cy={-4} r={8} fill={P.ink} />
      <circle cx={12} cy={-4} r={8} fill={P.ink} />
      <path d="M -8 26 L -8 34 M 0 26 L 0 34 M 8 26 L 8 34" fill="none" strokeWidth={3} />
    </g>
  ),
  bomb: (
    <g {...S}>
      <circle cx={-6} cy={8} r={30} fill="#3a3a40" />
      <rect x={4} y={-30} width={16} height={12} rx={2} fill="#6b6f78" transform="rotate(30 12 -24)" />
      <path d="M 18 -30 Q 30 -44 40 -36" fill="none" />
      <path d="M 40 -36 L 46 -44 M 40 -36 L 48 -32 M 40 -36 L 42 -46" stroke={P.crimson} />
    </g>
  ),
  star: (
    <g {...S}>
      <path d="M 0 -42 L 11 -13 L 42 -13 L 17 6 L 26 36 L 0 18 L -26 36 L -17 6 L -42 -13 L -11 -13 Z" fill={P.crimson} />
    </g>
  ),
  rocket: (
    <g {...S}>
      <path d="M 0 -46 Q 18 -24 16 20 L -16 20 Q -18 -24 0 -46 Z" fill="#e3e8ee" />
      <path d="M -16 6 L -30 28 L -16 22 Z M 16 6 L 30 28 L 16 22 Z" fill={P.crimson} />
      <circle cx={0} cy={-12} r={7} fill={P.royalLight} />
      <path d="M -10 22 Q 0 46 10 22 Z" fill={P.gold} />
    </g>
  ),
  tank: (
    <g {...S}>
      <rect x={-44} y={4} width={88} height={22} rx={11} fill="#4a5a3a" />
      <path d="M -28 4 L -20 -14 L 18 -14 L 26 4 Z" fill="#5d6f48" />
      <line x1={18} y1={-8} x2={48} y2={-14} strokeWidth={6} />
      {[-30, -10, 10, 30].map((x) => (
        <circle key={x} cx={x} cy={15} r={6} fill="#333" />
      ))}
    </g>
  ),
  oil: (
    <g {...S}>
      <path d="M 0 -44 Q 32 -2 30 14 Q 28 40 0 40 Q -28 40 -30 14 Q -32 -2 0 -44 Z" fill="#2c2c32" />
      <path d="M -14 10 Q -14 24 -2 28" fill="none" stroke="#8a8f99" />
    </g>
  ),
  atom: (
    <g {...S} fill="none">
      <ellipse rx={44} ry={16} />
      <ellipse rx={44} ry={16} transform="rotate(60)" />
      <ellipse rx={44} ry={16} transform="rotate(-60)" />
      <circle r={8} fill={P.crimson} />
    </g>
  ),
  flagRed: (
    <g {...S}>
      <line x1={-30} y1={-44} x2={-30} y2={44} strokeWidth={5} />
      <path d="M -30 -42 L 40 -42 L 40 8 L -30 8 Z" fill={P.crimson} />
      <path d="M -14 -28 L -10 -20 L -2 -20 L -8 -14 L -6 -6 L -14 -11 L -22 -6 L -20 -14 L -26 -20 L -18 -20 Z" fill={P.gold} strokeWidth={1.5} />
    </g>
  ),
  flagRu: (
    <g {...S}>
      <line x1={-30} y1={-44} x2={-30} y2={44} strokeWidth={5} />
      <rect x={-30} y={-42} width={70} height={17} fill="#fff" />
      <rect x={-30} y={-25} width={70} height={17} fill="#2a52be" />
      <rect x={-30} y={-8} width={70} height={17} fill="#d52b1e" />
    </g>
  ),
  chain: (
    <g {...S} fill="none" strokeWidth={6}>
      <rect x={-44} y={-12} width={36} height={24} rx={12} stroke="#6b6f78" />
      <rect x={-18} y={-12} width={36} height={24} rx={12} stroke="#8a8f99" />
      <rect x={8} y={-12} width={36} height={24} rx={12} stroke="#6b6f78" />
    </g>
  ),
  people: (
    <g {...S}>
      {[-24, 24, 0].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i === 2 ? 6 : -2})`}>
          <circle cy={-18} r={13} fill={P.skin} />
          <path d="M -18 32 Q -18 0 0 0 Q 18 0 18 32 Z" fill={["#5d7fb5", "#8b6b4a", P.crimson][i]} />
        </g>
      ))}
    </g>
  ),
  snow: (
    <g {...S} fill="none" stroke="#6fa8dc" strokeWidth={5}>
      {[0, 60, 120].map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <line x1={0} y1={-42} x2={0} y2={42} />
          <path d="M -10 -30 L 0 -20 L 10 -30 M -10 30 L 0 20 L 10 30" />
        </g>
      ))}
    </g>
  ),
  fire: (
    <g {...S}>
      <path d="M 0 40 Q -34 36 -30 6 Q -26 -12 -10 -20 Q -12 -2 0 2 Q -4 -26 14 -44 Q 14 -18 28 -4 Q 36 10 30 26 Q 22 40 0 40 Z" fill="#f08a2a" />
      <path d="M 0 38 Q -14 34 -12 18 Q -8 8 0 4 Q 6 16 14 20 Q 16 34 0 38 Z" fill={P.gold} />
    </g>
  ),
  bread: (
    <g {...S}>
      <path d="M -42 18 Q -46 -22 0 -26 Q 46 -22 42 18 Z" fill="#d79a4e" />
      <path d="M -20 -12 L -12 4 M 0 -16 L 6 2 M 18 -12 L 24 4" fill="none" stroke="#9a6a2e" />
    </g>
  ),
  razor: (
    <g {...S}>
      <path d="M -40 10 L 10 -24 L 22 -10 L -30 22 Z" fill="#d9dee5" />
      <rect x={14} y={-30} width={34} height={12} rx={5} fill="#5a3d24" transform="rotate(-34 14 -30)" />
    </g>
  ),
  beard: (
    <g {...S}>
      <path d="M -36 -24 Q -40 34 0 42 Q 40 34 36 -24 Q 18 -6 0 -6 Q -18 -6 -36 -24 Z" fill="#6b4a2b" />
      <path d="M -22 -20 Q 0 -30 22 -20" fill="none" />
    </g>
  ),
  clock: (
    <g {...S}>
      <circle r={40} fill="#fffaf0" />
      <line x1={0} y1={0} x2={0} y2={-26} />
      <line x1={0} y1={0} x2={18} y2={8} />
      <circle r={4} fill={P.ink} />
    </g>
  ),
  mountain: (
    <g {...S}>
      <path d="M -46 34 L -14 -30 L 6 4 L 20 -14 L 46 34 Z" fill="#8a8f99" />
      <path d="M -14 -30 L -24 -10 L -14 -14 L -6 -14 Z" fill="#fff" />
    </g>
  ),
  shield: (
    <g {...S}>
      <path d="M 0 -42 L 36 -28 Q 34 18 0 42 Q -34 18 -36 -28 Z" fill={P.royal} />
      <path d="M 0 -26 L 0 26 M -20 -4 L 20 -4" stroke={P.gold} strokeWidth={6} />
    </g>
  ),
  paper: (
    <g {...S}>
      <path d="M -30 -40 L 18 -40 L 32 -26 L 32 40 L -30 40 Z" fill="#fffaf0" />
      <path d="M -18 -20 L 20 -20 M -18 -6 L 20 -6 M -18 8 L 20 8 M -18 22 L 6 22" fill="none" strokeWidth={3} />
    </g>
  ),
  ruble: (
    <g {...S}>
      <rect x={-44} y={-26} width={88} height={52} rx={6} fill="#b9d8a8" />
      <circle r={14} fill="none" stroke="#5d8a4a" />
      <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={700} fill="#3d6a2a" stroke="none">₽</text>
    </g>
  ),
  ice: (
    <g {...S}>
      <path d="M -44 10 L -10 -6 L 30 -2 L 44 14 L 10 26 L -30 24 Z" fill="#d8ecf8" />
      <path d="M -10 -6 L 0 12 L 10 26 M 0 12 L 30 -2" fill="none" stroke="#7fb3d8" strokeWidth={3} />
    </g>
  ),
  camera: (
    <g {...S}>
      <rect x={-40} y={-22} width={80} height={52} rx={6} fill="#4a4a50" />
      <rect x={-16} y={-34} width={32} height={14} fill="#4a4a50" />
      <circle cx={0} cy={4} r={16} fill="#9ec4e8" />
    </g>
  ),
  tv: (
    <g {...S}>
      <rect x={-42} y={-30} width={84} height={58} rx={6} fill="#4a4a50" />
      <rect x={-34} y={-22} width={68} height={42} fill="#9ec4e8" />
      <path d="M -14 -44 L 0 -30 L 14 -44" fill="none" />
    </g>
  ),
  drone: (
    <g {...S}>
      <rect x={-16} y={-8} width={32} height={16} rx={4} fill="#5d6068" />
      <path d="M -16 0 L -36 -14 M 16 0 L 36 -14 M -16 0 L -36 14 M 16 0 L 36 14" fill="none" />
      {[
        [-36, -14],
        [36, -14],
        [-36, 14],
        [36, 14],
      ].map(([x, y]) => (
        <ellipse key={`${x}${y}`} cx={x} cy={y} rx={13} ry={4} fill="#9aa5b1" />
      ))}
    </g>
  ),
  idol: (
    <g {...S}>
      <rect x={-14} y={-40} width={28} height={84} rx={6} fill="#a0784a" />
      <circle cx={0} cy={-24} r={12} fill={P.gold} />
      <path d="M -8 -2 L 8 -2 M -8 10 L 8 10" fill="none" />
    </g>
  ),
  globe: (
    <g {...S}>
      <circle r={42} fill="#6fa8dc" />
      <path d="M -26 -22 Q -6 -32 8 -20 Q 2 -6 -14 -4 Q -24 4 -32 -4 Z M 10 8 Q 30 4 34 18 Q 20 32 6 24 Z" fill="#7cb862" />
    </g>
  ),
} satisfies Record<string, React.ReactNode>;

export type IconName = keyof typeof ICONS;

export const Icon: React.FC<{ name: IconName; x: number; y: number; size?: number }> = ({ name, x, y, size = 100 }) => (
  <g transform={`translate(${x} ${y}) scale(${size / 100})`}>{ICONS[name]}</g>
);
