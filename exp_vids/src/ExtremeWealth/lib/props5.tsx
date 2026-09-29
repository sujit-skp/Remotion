import React from "react";
import { random } from "remotion";
import { HandText } from "./draw";
import { BLUE, FLOOR_Y, GOLD, GREEN, INK, PURPLE, RED, TITLE_FONT, WHITE } from "./theme";

type Pos = { readonly x: number; readonly y?: number; readonly s?: number };
const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;
const CANDY = ["#ff6b6b", "#ffd43b", "#51cf66", "#4dabf7", "#cc5de8", "#ff922b"];

export const Table: React.FC<Pos & { readonly w?: number }> = ({ x, y = FLOOR_Y, s = 1, w = 520 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-w / 2} y={-300} width={w} height={34} rx={8} fill="#b06a3b" />
    <path d={`M ${-w / 2 + 40} -266 L ${-w / 2 + 40} 0 M ${w / 2 - 40} -266 L ${w / 2 - 40} 0`} strokeWidth={14} />
  </g>
);

// Glass candy jar; `level` 0–1 is how full it is
export const CandyJar: React.FC<Pos & { readonly level?: number }> = ({ x, y = FLOOR_Y, s = 1, level = 1 }) => {
  const top = -40 - 240 * level;
  return (
    <g transform={at(x, y, s)}>
      <defs>
        <clipPath id={`jar${Math.round(x)}`}>
          <rect x={-110} y={-300} width={220} height={300} rx={40} />
        </clipPath>
      </defs>
      <g clipPath={`url(#jar${Math.round(x)})`}>
        {new Array(40).fill(true).map((_, i) => {
          const cx = -85 + (i % 7) * 28 + ((Math.floor(i / 7) % 2) * 14);
          const cy = -20 - Math.floor(i / 7) * 40;
          return cy > top ? <circle key={i} cx={cx} cy={cy} r={17} fill={CANDY[i % CANDY.length]} strokeWidth={3} /> : null;
        })}
      </g>
      <rect x={-110} y={-300} width={220} height={300} rx={40} fill="#dff4ff" fillOpacity={0.35} strokeWidth={7} />
      <rect x={-80} y={-340} width={160} height={46} rx={10} fill="#ff8fb1" />
      <path d="M -70 -260 Q -80 -160 -60 -80" stroke={WHITE} strokeWidth={10} opacity={0.7} />
    </g>
  );
};

export const Candy: React.FC<{ readonly x: number; readonly y: number; readonly i?: number; readonly r?: number }> = ({ x, y, i = 0, r = 16 }) => (
  <circle cx={x} cy={y} r={r} fill={CANDY[i % CANDY.length]} strokeWidth={3} />
);

// A window into the next room with small kids waiting
export const KidsWindow: React.FC<Pos & { readonly sad?: boolean }> = ({ x, y = 420, s = 1, sad = false }) => (
  <g transform={at(x, y, s)}>
    <rect x={-220} y={-170} width={440} height={340} rx={16} fill="#fff4d6" strokeWidth={8} />
    {[-110, 0, 110].map((kx, i) => (
      <g key={kx} transform={`translate(${kx} 120)`}>
        <rect x={-32} y={-120} width={64} height={80} rx={6} fill={[RED, GREEN, BLUE][i]} strokeWidth={5} />
        <circle cx={0} cy={-150} r={34} fill={WHITE} strokeWidth={5} />
        <circle cx={-11} cy={-156} r={5} fill={INK} stroke="none" />
        <circle cx={11} cy={-156} r={5} fill={INK} stroke="none" />
        <path d={sad ? "M -12 -134 Q 0 -144 12 -134" : "M -12 -140 Q 0 -128 12 -140"} strokeWidth={5} />
      </g>
    ))}
    <path d="M -220 0 L 220 0 M 0 -170 L 0 170" strokeWidth={6} opacity={0.35} />
    <HandText x={0} y={-205} text="kids' room" size={40} />
  </g>
);

export const Crosswalk: React.FC<{ readonly x: number; readonly w?: number }> = ({ x, w = 360 }) => (
  <g>
    {new Array(6).fill(true).map((_, i) => (
      <rect key={i} x={x - w / 2} y={FLOOR_Y + 14 + i * 20} width={w} height={11} fill={WHITE} stroke="none" opacity={0.9} transform={`skewX(-20)`} />
    ))}
  </g>
);

export const Bush: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    {[
      [-90, -70, 80],
      [0, -110, 100],
      [90, -70, 80],
    ].map(([bx, by, r]) => (
      <circle key={bx} cx={bx} cy={by} r={r} fill="#3fae55" />
    ))}
    {[
      [-90, -70, 76],
      [0, -110, 96],
      [90, -70, 76],
    ].map(([bx, by, r]) => (
      <circle key={`f${bx}`} cx={bx} cy={by} r={r} fill="#3fae55" stroke="none" />
    ))}
  </g>
);

export const Camera: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-45} y={-60} width={90} height={60} rx={10} fill="#2b2b2b" />
    <circle cx={0} cy={-30} r={20} fill="#6fb8ff" strokeWidth={5} />
    <rect x={-35} y={-72} width={26} height={14} rx={3} fill="#2b2b2b" />
  </g>
);

// Square board-game board seen at an angle, with houses
export const GameBoard: React.FC<Pos> = ({ x, y = 700, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -420 60 L -280 -140 L 280 -140 L 420 60 Z" fill="#dff2d8" strokeWidth={8} />
    <path d="M -360 30 L -250 -110 L 250 -110 L 360 30 Z" fill="#f4fbef" strokeWidth={4} />
    {[RED, GOLD, GREEN, BLUE, PURPLE, "#ff8a3d"].map((c, i) => (
      <rect key={c} x={-300 + i * 100} y={-128} width={80} height={16} fill={c} strokeWidth={3} />
    ))}
    {[-200, -60, 90, 220].map((hx, i) => (
      <path key={hx} d={`M ${hx - 16} ${-20 + (i % 2) * 20} l 0 -26 l 16 -16 l 16 16 l 0 26 Z`} fill={i % 2 ? RED : GREEN} strokeWidth={3} />
    ))}
    <text x={0} y={-50} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={48} fill={RED} stroke="none">
      GO →
    </text>
  </g>
);

export const Die: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly face?: number; readonly rot?: number }> = ({ x, y, s = 1, face = 5, rot = 0 }) => {
  const pips: Record<number, [number, number][]> = {
    1: [[0, 0]],
    2: [[-18, -18], [18, 18]],
    3: [[-18, -18], [0, 0], [18, 18]],
    4: [[-18, -18], [18, -18], [-18, 18], [18, 18]],
    5: [[-18, -18], [18, -18], [0, 0], [-18, 18], [18, 18]],
    6: [[-18, -20], [18, -20], [-18, 0], [18, 0], [-18, 20], [18, 20]],
  };
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-40} y={-40} width={80} height={80} rx={14} fill={WHITE} strokeWidth={6} />
      {(pips[face] ?? pips[5]).map(([px, py]) => (
        <circle key={`${px}${py}`} cx={px} cy={py} r={7} fill={INK} stroke="none" />
      ))}
    </g>
  );
};

export const PlayMoney: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly color?: string; readonly amount?: string }> = ({
  x,
  y,
  s = 1,
  rot = 0,
  color = "#ffc9de",
  amount = "500",
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-80} y={-40} width={160} height={80} rx={6} fill={color} strokeWidth={4} />
    <rect x={-66} y={-28} width={132} height={56} rx={4} fill="none" strokeWidth={2} />
    <text x={0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={34} fill={INK} stroke="none">
      {amount}
    </text>
  </g>
);

export const Microphone: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s}) rotate(-30)`}>
    <path d="M 0 0 L 0 -60" strokeWidth={12} />
    <rect x={-20} y={-110} width={40} height={60} rx={20} fill="#555" />
  </g>
);

export const Stopwatch: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: number; readonly label?: string }> = ({ x, y, s = 1, t = 0, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-20} y={-150} width={40} height={30} rx={6} fill="#9aa7b5" />
    <circle r={120} fill={WHITE} strokeWidth={9} />
    <path d={`M 0 0 L ${Math.sin(t * Math.PI * 2) * 90} ${-Math.cos(t * Math.PI * 2) * 90}`} strokeWidth={9} stroke={RED} />
    <circle r={10} fill={INK} />
    {label && <HandText x={0} y={170} text={label} size={46} />}
  </g>
);

export const Crown: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -70 30 L -80 -40 L -40 -5 L 0 -60 L 40 -5 L 80 -40 L 70 30 Z" fill={GOLD} strokeWidth={6} />
      {[-40, 0, 40].map((cx, i) => (
        <circle key={cx} cx={cx} cy={14} r={9} fill={[RED, BLUE, GREEN][i]} strokeWidth={3} />
      ))}
    </g>
  );

// Letter tiles that animate from a scrambled order into the word (progress 0 → 1)
export const WordTiles: React.FC<{ readonly x: number; readonly y: number; readonly word: string; readonly scramble: number[]; readonly progress: number; readonly color?: string }> = ({
  x,
  y,
  word,
  scramble,
  progress,
  color = GOLD,
}) => {
  const size = 110;
  const total = word.length * size;
  return (
    <g>
      {word.split("").map((ch, i) => {
        const from = scramble[i] ?? i;
        const tx = x - total / 2 + size / 2 + (from + (i - from) * progress) * size;
        const lift = Math.sin(progress * Math.PI) * -60 * ((i % 2) * 2 - 1);
        return (
          <g key={i} transform={`translate(${tx} ${y + lift})`}>
            <rect x={-48} y={-48} width={96} height={96} rx={12} fill={progress >= 1 ? color : WHITE} strokeWidth={6} />
            <text x={0} y={22} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={INK} stroke="none">
              {ch}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const Chair: React.FC<Pos & { readonly flip?: boolean }> = ({ x, y = FLOOR_Y, s = 1, flip = false }) => (
  <g transform={`${at(x, y, s)} scale(${flip ? -1 : 1} 1)`}>
    <rect x={-70} y={-190} width={140} height={24} rx={6} fill="#c47a45" />
    <rect x={50} y={-380} width={24} height={214} rx={6} fill="#b06a3b" />
    <path d="M -60 -166 L -60 0 M 60 -166 L 60 0" strokeWidth={10} />
  </g>
);

export const Knob: React.FC<{ readonly x: number; readonly y: number; readonly value: number; readonly s?: number; readonly label?: string }> = ({ x, y, value, s = 1, label }) => {
  const a = -135 + value * 270;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {new Array(11).fill(true).map((_, i) => {
        const ta = ((-135 + i * 27 - 90) * Math.PI) / 180;
        return <path key={i} d={`M ${Math.cos(ta) * 140} ${Math.sin(ta) * 140} L ${Math.cos(ta) * 165} ${Math.sin(ta) * 165}`} strokeWidth={6} stroke={i > 6 ? GREEN : i < 3 ? RED : INK} />;
      })}
      <circle r={120} fill="#e9eef5" strokeWidth={8} />
      <g transform={`rotate(${a})`}>
        <path d="M 0 -100 L 0 -60" strokeWidth={14} stroke={RED} />
      </g>
      <HandText x={0} y={10} text={label ?? ""} size={40} />
    </g>
  );
};

// Staircase of labelled steps climbing to the right; `crumble` 0–1 makes steps fall away
export const Stairs: React.FC<{ readonly x: number; readonly labels: string[]; readonly shown: number; readonly crumble?: number }> = ({ x, labels, shown, crumble = 0 }) => (
  <g>
    {labels.map((label, i) => {
      if (i >= shown) {
        return null;
      }
      const fall = Math.max(0, Math.min(1, crumble * labels.length - i));
      const sx = x + i * 280;
      const sy = FLOOR_Y - (i + 1) * 130;
      return (
        <g key={label} transform={`translate(0 ${fall * 500}) rotate(${fall * 20} ${sx + 130} ${sy})`} opacity={1 - fall}>
          <rect x={sx} y={sy} width={280} height={(i + 1) * 130} fill={["#ffd43b", "#69db7c", "#4dabf7", "#cc5de8"][i % 4]} strokeWidth={6} />
          <HandText x={sx + 140} y={sy + 50} text={label} size={40} />
        </g>
      );
    })}
  </g>
);

export const Cobwebs: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly opacity?: number }> = ({ x, y, s = 1, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity} stroke="#8a8a8a" strokeWidth={3}>
    {new Array(6).fill(true).map((_, i) => {
      const a = (i / 6) * Math.PI * 0.5;
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * 180} ${Math.sin(a) * 180}`} />;
    })}
    {[60, 110, 160].map((r) => (
      <path key={r} d={`M ${r} 0 Q ${r * 0.8} ${r * 0.4} ${r * 0.7} ${r * 0.7} Q ${r * 0.4} ${r * 0.8} 0 ${r}`} />
    ))}
  </g>
);

export const Dust: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g>
    {new Array(10).fill(true).map((_, i) => (
      <circle key={i} cx={x + (random(`du${i}`) - 0.5) * 300} cy={y - ((now * 20 + random(`dv${i}`) * 200) % 200)} r={4} fill="#bbb" stroke="none" />
    ))}
  </g>
);

export const Switch: React.FC<{ readonly x: number; readonly y: number; readonly on: boolean; readonly s?: number }> = ({ x, y, on, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-110} y={-170} width={220} height={340} rx={20} fill={WHITE} strokeWidth={8} />
    <rect x={-50} y={-110} width={100} height={220} rx={16} fill="#e9eef5" strokeWidth={6} />
    <rect x={-40} y={on ? -100 : 0} width={80} height={100} rx={12} fill={on ? GREEN : RED} strokeWidth={5} />
    <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
      ON
    </text>
    <text x={0} y={155} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK} stroke="none">
      OFF
    </text>
  </g>
);

export const TestTubes: React.FC<Pos> = ({ x, y = FLOOR_Y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-150} y={-120} width={300} height={30} rx={6} fill="#8a5a3c" />
    {[-100, -30, 40, 110].map((tx, i) => (
      <g key={tx}>
        <rect x={tx - 18} y={-260} width={36} height={170} rx={18} fill="#eaf6ff" strokeWidth={5} />
        <rect x={tx - 14} y={-180 + i * 12} width={28} height={86 - i * 12} rx={12} fill={["#ff6b6b", "#51cf66", "#4dabf7", "#cc5de8"][i]} stroke="none" />
      </g>
    ))}
  </g>
);
