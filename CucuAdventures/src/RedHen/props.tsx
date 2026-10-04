import React from "react";
import { random } from "remotion";
import { Sparkle } from "../GaneshRace/shapes";
import { FONT, K, OUT, Pt, clamp01, pop, ramp } from "./theme";

// ---------------------------------------------------------------- seeds + wheat
export const GoldSeed: React.FC<{ readonly s?: number; readonly glow?: number; readonly rot?: number }> = ({ s = 1, glow = 0, rot = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    {glow > 0 && <circle r={34} fill="url(#seedGlow)" opacity={glow} />}
    <ellipse rx={9} ry={13} fill={K.wheat} stroke={OUT} strokeWidth={3.5} />
    <path d="M0 -9 L0 9" stroke={K.wheatDark} strokeWidth={2.5} />
    <ellipse cx={-3} cy={-4} rx={2.5} ry={4} fill="#fff6c0" />
  </g>
);
// A small heap of golden seeds (held in a wing, or lying in the soil)
export const SeedHeap: React.FC<{ readonly s?: number; readonly glow?: number; readonly n?: number }> = ({ s = 1, glow = 0, n = 5 }) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle r={60} fill="url(#seedGlow)" opacity={glow} />}
    {[
      [-16, 4, -20],
      [0, 6, 10],
      [16, 4, 30],
      [-8, -8, -40],
      [8, -9, 20],
    ]
      .slice(0, n)
      .map(([x, y, r], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <GoldSeed rot={r} />
        </g>
      ))}
  </g>
);

export const Defs: React.FC = () => (
  <defs>
    <radialGradient id="seedGlow">
      <stop offset="0" stopColor="#fff3a3" stopOpacity="0.95" />
      <stop offset="0.5" stopColor="#ffd84d" stopOpacity="0.4" />
      <stop offset="1" stopColor="#ffd84d" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="burstWarm">
      <stop offset="0" stopColor="#fff6c9" />
      <stop offset="1" stopColor="#ffd36b" />
    </radialGradient>
    <radialGradient id="breadGlow">
      <stop offset="0" stopColor="#fff1b8" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffd36b" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="loafFill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#d98a2b" />
      <stop offset="1" stopColor="#f2b75a" />
    </linearGradient>
  </defs>
);

// A tied sheaf of wheat, origin at the bottom centre (~120 px tall)
export const Sheaf: React.FC<{ readonly s?: number; readonly rot?: number }> = ({ s = 1, rot = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot} 0 -60)`}>
    {[-26, -14, 0, 14, 26].map((x, i) => (
      <g key={x}>
        <path d={`M${x * 0.4} 0 L${x} -86`} stroke={OUT} strokeWidth={8} strokeLinecap="round" />
        <path d={`M${x * 0.4} 0 L${x} -86`} stroke={K.wheatDark} strokeWidth={4} strokeLinecap="round" />
        <ellipse cx={x * 1.15} cy={-104 - (i % 2) * 6} rx={10} ry={22} transform={`rotate(${x * 0.8} ${x * 1.15} ${-104 - (i % 2) * 6})`} fill={K.wheat} stroke={OUT} strokeWidth={3.5} />
      </g>
    ))}
    <rect x={-20} y={-56} width={40} height={14} rx={5} fill="#b5651d" stroke={OUT} strokeWidth={3.5} />
  </g>
);
// A sheaf lying on its side that rolls (rot from distance travelled)
export const RollingSheaf: React.FC<{ readonly x: number; readonly y: number; readonly rot: number; readonly s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y - 32 * s}) rotate(${rot}) translate(0 ${60 * s})`}>
    <Sheaf s={s} />
  </g>
);

export const Sickle: React.FC = () => (
  <g transform="rotate(-30)">
    <rect x={-5} y={-4} width={10} height={36} rx={4} fill={K.woodDark} stroke={OUT} strokeWidth={3} />
    <path d="M0 -4 C-4 -40 30 -60 52 -40 C34 -46 14 -34 10 -6Z" fill="#cfd8e3" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
  </g>
);

export const BottleCap: React.FC<{ readonly water?: number }> = ({ water = 1 }) => (
  <g>
    <path d="M-16 -18 L16 -18 L13 0 L-13 0Z" fill="#e8304f" stroke={OUT} strokeWidth={3.5} strokeLinejoin="round" />
    {water > 0 && <ellipse cx={0} cy={-18} rx={14} ry={4} fill="#7fd3ff" stroke={OUT} strokeWidth={2} />}
  </g>
);

export const WateringCan: React.FC<{ readonly tip?: number }> = ({ tip = 0 }) => (
  <g transform={`rotate(${tip * 30})`}>
    <rect x={-26} y={-30} width={52} height={40} rx={10} fill="#4fb3a9" stroke={OUT} strokeWidth={4} />
    <path d="M24 -18 L56 -40 L60 -34 L28 -6Z" fill="#4fb3a9" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-20 -30 Q0 -56 20 -30" stroke={OUT} strokeWidth={5} fill="none" />
  </g>
);

export const Bucket: React.FC = () => (
  <g>
    <path d="M-22 -40 L22 -40 L17 0 L-17 0Z" fill="#9aa3b5" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-40} rx={22} ry={6} fill="#7fd3ff" stroke={OUT} strokeWidth={3} />
    <path d="M-22 -40 Q0 -72 22 -40" stroke={OUT} strokeWidth={4} fill="none" />
  </g>
);

export const Shovel: React.FC = () => (
  <g transform="rotate(20)">
    <rect x={-4} y={-90} width={8} height={90} rx={3} fill={K.woodDark} stroke={OUT} strokeWidth={3} />
    <path d="M-16 0 L16 0 L12 34 Q0 46 -12 34Z" fill="#cfd8e3" stroke={OUT} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export const Weed: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M0 0 C-4 -16 -18 -26 -22 -36 M0 0 C2 -18 6 -30 2 -44 M0 0 C6 -14 18 -22 24 -30" stroke={OUT} strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d="M0 0 C-4 -16 -18 -26 -22 -36 M0 0 C2 -18 6 -30 2 -44 M0 0 C6 -14 18 -22 24 -30" stroke="#7a9a2a" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M-6 2 L-10 14 M0 2 L0 16 M6 2 L10 12" stroke="#b08a5a" strokeWidth={3} strokeLinecap="round" />
  </g>
);

export const Bug: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <ellipse rx={14} ry={11} fill="#7d3cff" stroke={OUT} strokeWidth={3.5} />
    <circle cx={12} cy={-4} r={7} fill="#3b2417" />
    <circle cx={14} cy={-6} r={2} fill="#fff" />
    <g opacity={0.7}>
      <ellipse cx={-4} cy={-12} rx={10} ry={6} fill="#dff3ff" stroke={OUT} strokeWidth={2} transform={`rotate(${-30 + Math.sin(t * 40) * 30} -4 -8)`} />
    </g>
  </g>
);

export const Butterfly: React.FC<{ readonly t: number; readonly s?: number }> = ({ t, s = 1 }) => {
  const f = Math.abs(Math.sin(t * 14));
  return (
    <g transform={`scale(${s})`}>
      <g transform={`scale(${0.3 + f * 0.7} 1)`}>
        <path d="M0 0 C-30 -40 -50 -10 -36 6 C-50 20 -30 40 0 4Z" fill="#ff7eb6" stroke={OUT} strokeWidth={3.5} />
        <path d="M0 0 C30 -40 50 -10 36 6 C50 20 30 40 0 4Z" fill="#ffb347" stroke={OUT} strokeWidth={3.5} />
        <circle cx={-22} cy={-10} r={5} fill="#fff" />
        <circle cx={22} cy={-10} r={5} fill="#fff" />
      </g>
      <ellipse rx={4} ry={14} fill={OUT} />
      <path d="M-2 -12 Q-8 -24 -12 -26 M2 -12 Q8 -24 12 -26" stroke={OUT} strokeWidth={2.5} fill="none" />
    </g>
  );
};

export const Grasshopper: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M-20 0 L-34 -22 L-8 -6" stroke={OUT} strokeWidth={6} fill="none" strokeLinejoin="round" />
    <path d="M-20 0 L-34 -22 L-8 -6" stroke="#7ed957" strokeWidth={3} fill="none" strokeLinejoin="round" />
    <ellipse cx={0} cy={-10} rx={24} ry={9} fill="#7ed957" stroke={OUT} strokeWidth={3.5} />
    <circle cx={22} cy={-14} r={8} fill="#7ed957" stroke={OUT} strokeWidth={3.5} />
    <circle cx={25} cy={-16} r={2.5} fill={OUT} />
    <path d={`M24 -20 Q30 ${-40 + Math.sin(t * 8) * 4} 44 -44`} stroke={OUT} strokeWidth={2.5} fill="none" />
  </g>
);

export const Blanket: React.FC<{ readonly w?: number }> = ({ w = 240 }) => (
  <g>
    <path d={`M${-w / 2} 0 L${w / 2} 0 L${w / 2 - 20} -26 L${-w / 2 + 20} -26Z`} fill="#6ec1ff" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    {[-0.3, 0, 0.3].map((u) => (
      <path key={u} d={`M${u * w} 0 L${u * w * 0.85} -26`} stroke="#ffffff" strokeWidth={8} opacity={0.7} />
    ))}
  </g>
);

export const Pillow: React.FC = () => (
  <g>
    <ellipse rx={54} ry={22} fill="#fff4e6" stroke={OUT} strokeWidth={5} />
    <path d="M-30 0 Q0 8 30 0" stroke="#e8d7bd" strokeWidth={4} fill="none" />
  </g>
);

export const Cart: React.FC<{ readonly wheel: number; readonly load?: number; readonly sacks?: number }> = ({ wheel, load = 1, sacks = 0 }) => (
  <g>
    {load > 0 &&
      [
        [-80, -86, -18],
        [-26, -96, -6],
        [30, -94, 8],
        [80, -84, 18],
        [-50, -130, -10],
        [10, -136, 2],
        [60, -126, 14],
      ]
        .slice(0, Math.round(load * 7))
        .map(([x, y, r], i) => (
          <g key={i} transform={`translate(${x} ${y + 40}) rotate(${r})`}>
            <Sheaf s={0.75} />
          </g>
        ))}
    {sacks > 0 &&
      [-60, 0, 60].slice(0, Math.ceil(sacks * 3)).map((x) => (
        <g key={x} transform={`translate(${x} -60)`}>
          <FlourSack s={0.8} />
        </g>
      ))}
    <path d="M-130 -70 L130 -70 L118 -10 L-118 -10Z" fill={K.wood} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <path d="M-124 -44 L124 -44" stroke={K.woodDark} strokeWidth={5} />
    <path d="M130 -50 L200 -36" stroke={OUT} strokeWidth={10} strokeLinecap="round" />
    <path d="M130 -50 L200 -36" stroke={K.woodDark} strokeWidth={5} strokeLinecap="round" />
    {[-80, 80].map((x) => (
      <g key={x} transform={`translate(${x} -10) rotate(${wheel})`}>
        <circle r={36} fill={K.woodDark} stroke={OUT} strokeWidth={6} />
        <circle r={26} fill="none" stroke={K.wood} strokeWidth={5} />
        {[0, 60, 120].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M-26 0 L26 0" stroke={K.wood} strokeWidth={5} />
        ))}
        <circle r={7} fill={OUT} />
      </g>
    ))}
  </g>
);

export const FlourSack: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-40 0 Q-48 -50 -30 -78 L-20 -92 L20 -92 L30 -78 Q48 -50 40 0Z" fill="#f8f1e4" stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-22 -86 Q0 -78 22 -86" stroke="#b5651d" strokeWidth={6} fill="none" />
    <text y={-28} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#c97a22">
      FLOUR
    </text>
  </g>
);

// ---------------------------------------------------------------- baking
export const Bowl: React.FC<{ readonly fill?: number; readonly dough?: number; readonly squish?: number }> = ({ fill = 0, dough = 0, squish = 0 }) => (
  <g>
    {fill > 0 && <ellipse cx={0} cy={-62} rx={110} ry={20} fill="#fffaf0" />}
    {fill > 0 && <path d={`M-100 -62 Q0 ${-62 - fill * 40} 100 -62Z`} fill="#fffaf0" stroke="#e6dccb" strokeWidth={3} />}
    {dough > 0 && (
      <g transform={`translate(0 -66) scale(${1 + squish * 0.25} ${1 - squish * 0.25})`} opacity={dough}>
        <ellipse cx={0} cy={0} rx={92} ry={44} fill="#ffe1a8" stroke={OUT} strokeWidth={5} />
        <ellipse cx={-26} cy={-12} rx={24} ry={10} fill="#fff1cc" />
      </g>
    )}
    <path d="M-130 -64 Q-120 20 0 22 Q120 20 130 -64Z" fill="#7fb8ff" stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={-64} rx={130} ry={16} fill="none" stroke={OUT} strokeWidth={6} />
    <path d="M-110 -30 Q0 -4 110 -30" stroke="#ffffff" strokeWidth={8} fill="none" opacity={0.6} />
  </g>
);

export const Loaf: React.FC<{ readonly s?: number; readonly glow?: number; readonly t?: number; readonly steam?: number }> = ({ s = 1, glow = 0, t = 0, steam = 0 }) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <ellipse cx={0} cy={-60} rx={240} ry={170} fill="url(#breadGlow)" opacity={glow} />}
    {steam > 0 && <Steam x={0} y={-130} t={t} s={1.2} opacity={steam} />}
    <path d="M-150 0 Q-170 -110 -60 -130 Q0 -146 60 -130 Q170 -110 150 0Z" fill="url(#loafFill)" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    {[-70, -10, 50].map((x) => (
      <path key={x} d={`M${x} -112 Q${x + 26} -96 ${x + 34} -66`} stroke="#fff1cf" strokeWidth={9} strokeLinecap="round" fill="none" />
    ))}
    <ellipse cx={-80} cy={-80} rx={30} ry={14} fill="#ffd27a" opacity={0.7} />
  </g>
);

// A slice of bread (~70 px)
export const Slice: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-34 30 L-34 -14 Q-50 -40 -26 -48 Q0 -60 26 -48 Q50 -40 34 -14 L34 30Z" fill={K.breadTop} stroke={OUT} strokeWidth={5} strokeLinejoin="round" />
    <path d="M-26 24 L-26 -12 Q-38 -32 -20 -38 Q0 -48 20 -38 Q38 -32 26 -12 L26 24Z" fill={K.crumb} />
  </g>
);

export const Steam: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s?: number; readonly opacity?: number }> = ({ x, y, t, s = 1, opacity = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
    {[-40, 0, 40].map((dx, i) => {
      const u = (t * 0.6 + i * 0.33) % 1;
      return (
        <path
          key={dx}
          d={`M${dx} 0 q-14 -20 0 -40 q14 -20 0 -40`}
          transform={`translate(0 ${-u * 60})`}
          stroke="#ffffff"
          strokeWidth={10}
          fill="none"
          strokeLinecap="round"
          opacity={Math.sin(u * Math.PI) * 0.85}
        />
      );
    })}
  </g>
);

// Wavy smell lines drifting from a point
export const Smell: React.FC<{ readonly from: Pt; readonly to: Pt; readonly t: number; readonly opacity: number }> = ({ from, to, t, opacity }) => {
  if (opacity <= 0.01) return null;
  return (
    <g opacity={opacity} stroke="#fff2c4" strokeWidth={10} fill="none" strokeLinecap="round">
      {[0, 1, 2].map((i) => {
        const u = (t * 0.3 + i / 3) % 1;
        const x = from[0] + (to[0] - from[0]) * u;
        const y = from[1] + (to[1] - from[1]) * u;
        return <path key={i} d={`M${x - 60} ${y} q20 -24 40 0 q20 24 40 0 q20 -24 40 0`} opacity={Math.sin(u * Math.PI)} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- comic bits
export const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number }> = ({ x, y, t, on }) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.45 + i / 3) % 1;
        return (
          <text key={i} x={x + u * 70 + Math.sin(u * 6) * 10} y={y - u * 140} fontFamily={FONT} fontWeight={800} fontSize={34 + u * 30} fill="#ffffff" stroke={OUT} strokeWidth={5} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>
            Z
          </text>
        );
      })}
    </g>
  );

export const Sweat: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number }> = ({ x, y, t, on }) => {
  if (on <= 0.01) return null;
  const u = (t * 1.2) % 1;
  return (
    <g transform={`translate(${x + u * 14} ${y + u * 40})`} opacity={on * (1 - u)}>
      <path d="M0 -14 Q10 0 0 8 Q-10 0 0 -14Z" fill="#7fd3ff" stroke={OUT} strokeWidth={3} />
    </g>
  );
};

// Little impact / emphasis stars
export const Burst: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly s?: number; readonly color?: string }> = ({ x, y, t, at, s = 1, color = "#fff6b0" }) => {
  const u = ramp(t, at, at + 0.6);
  if (u <= 0 || u >= 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - u}>
      {new Array(8).fill(true).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const r = 30 + u * 90;
        return <Sparkle key={i} x={Math.cos(a) * r} y={Math.sin(a) * r} s={(1 - u) * 0.9} color={color} rot={u * 90} />;
      })}
    </g>
  );
};

export const Dust: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly s?: number; readonly color?: string }> = ({ x, y, t, at, s = 1, color = "#f3e6c4" }) => {
  const u = ramp(t, at, at + 0.7);
  if (u <= 0 || u >= 1) return null;
  return (
    <g opacity={1 - u} transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, -0.4, 0.4, 1].map((d) => (
        <circle key={d} cx={d * (30 + u * 70)} cy={-10 - u * 20 * (1 - Math.abs(d) * 0.3)} r={12 + u * 20} fill={color} />
      ))}
    </g>
  );
};

export const Splash: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number }> = ({ x, y, t, at }) => {
  const u = ramp(t, at, at + 0.8);
  if (u <= 0 || u >= 1) return null;
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - u}>
      {new Array(9).fill(true).map((_, i) => {
        const a = Math.PI + (i / 8) * Math.PI;
        const r = 20 + u * 110;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.9 + u * u * 80} r={10 * (1 - u) + 4} fill="#7fd3ff" stroke={OUT} strokeWidth={3} />;
      })}
      <ellipse rx={40 + u * 120} ry={10 + u * 26} fill="none" stroke="#ffffff" strokeWidth={5} />
    </g>
  );
};

// Speech bubble with big comic text. Tail points down-left by default (flip with tail = 1)
export const Bubble: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly text: string;
  readonly size?: number;
  readonly tail?: number;
  readonly color?: string;
  readonly ink?: string;
  readonly w?: number;
}> = ({ x, y, s, text, size = 64, tail = -1, color = "#ffffff", ink = "#e8304f", w }) => {
  if (s <= 0.01) return null;
  const bw = w ?? Math.max(180, text.length * size * 0.56 + 70);
  const bh = size * 1.6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M${tail * 30} ${bh / 2 - 6} L${tail * 70} ${bh / 2 + 50} L${tail * -10} ${bh / 2 - 6}Z`} fill={color} stroke={OUT} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-bw / 2} y={-bh / 2} width={bw} height={bh} rx={bh / 2} fill={color} stroke={OUT} strokeWidth={7} />
      <path d={`M${tail * 26} ${bh / 2 - 9} L${tail * -6} ${bh / 2 - 9}`} stroke={color} strokeWidth={8} />
      <text y={size * 0.35} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={size} fill={ink} stroke={OUT} strokeWidth={size * 0.06} paintOrder="stroke">
        {text}
      </text>
    </g>
  );
};

// Thought cloud, with three small puffs trailing down to (tx, ty)
export const Thought: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly children?: React.ReactNode }> = ({
  x,
  y,
  s,
  w,
  h,
  tx,
  ty,
  children,
}) => {
  if (s <= 0.01) return null;
  const puffs = new Array(10).fill(true).map((_, i) => {
    const a = (i / 10) * Math.PI * 2;
    return [Math.cos(a) * w * 0.46, Math.sin(a) * h * 0.42, Math.min(w, h) * 0.24] as const;
  });
  return (
    <g>
      {[0.25, 0.5, 0.75].map((u, i) => (
        <circle key={u} cx={tx + (x - tx) * u * 0.8} cy={ty + (y + h * 0.4 - ty) * u} r={(8 + i * 7) * clamp01(s * 1.4 - i * 0.15)} fill="#ffffff" stroke={OUT} strokeWidth={5} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px} cy={py} r={r} fill="#ffffff" stroke={OUT} strokeWidth={7} />
        ))}
        <ellipse rx={w * 0.48} ry={h * 0.44} fill="#ffffff" />
        {children}
      </g>
    </g>
  );
};

// Gust lines sweeping across the screen
export const Gust: React.FC<{ readonly t: number; readonly at: number; readonly dur: number; readonly y0?: number }> = ({ t, at, dur, y0 = 300 }) => {
  if (t < at || t > at + dur) return null;
  return (
    <g stroke="#ffffff" strokeLinecap="round" fill="none">
      {new Array(9).fill(true).map((_, i) => {
        const u = ((t - at) * (0.9 + random(`gv${i}`) * 0.6) + random(`gp${i}`)) % 1;
        const x = -400 + u * 2800;
        const y = y0 + random(`gy${i}`) * 600;
        return <path key={i} d={`M${x} ${y} q120 -30 240 0 q60 16 90 -10`} strokeWidth={7 + random(`gw${i}`) * 6} opacity={0.8 * Math.sin(u * Math.PI)} />;
      })}
    </g>
  );
};

export const FlourCloud: React.FC<{ readonly x: number; readonly y: number; readonly u: number }> = ({ x, y, u }) => {
  if (u <= 0 || u >= 1) return null;
  const grow = Math.min(1, u * 4);
  const fade = 1 - ramp(u, 0.45, 1);
  return (
    <g transform={`translate(${x} ${y})`} opacity={fade}>
      {new Array(22).fill(true).map((_, i) => {
        const a = random(`fa${i}`) * Math.PI * 2;
        const r = (60 + random(`fr${i}`) * 520) * grow;
        return <circle key={i} cx={Math.cos(a) * r} cy={Math.sin(a) * r * 0.6} r={(80 + random(`fs${i}`) * 140) * (0.4 + grow * 0.6)} fill="#ffffff" />;
      })}
    </g>
  );
};

export const Confetti: React.FC<{ readonly t: number; readonly at: number; readonly n?: number }> = ({ t, at, n = 60 }) => {
  if (t < at) return null;
  const e = t - at;
  const cols = ["#ff6f91", "#ffd23f", "#4fc3f7", "#7ed957", "#b388ff", "#ff9f43"];
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const x = random(`cx${i}`) * 1920 + Math.sin(e * 2 + i) * 30;
        const y = -60 - random(`cy${i}`) * 500 + e * (220 + random(`cv${i}`) * 120);
        if (y > 1150) return null;
        return <rect key={i} x={x} y={y} width={16} height={10} rx={3} transform={`rotate(${e * 200 + i * 37} ${x} ${y})`} fill={cols[i % cols.length]} stroke={OUT} strokeWidth={2} />;
      })}
    </g>
  );
};

// Light bulb for "a very big idea"
export const Bulb: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly until: number }> = ({ x, y, t, at, until }) => {
  const s = pop(t, at, 0.35) * (1 - ramp(t, until, until + 0.25));
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={70} fill="url(#seedGlow)" />
      <g transform={`rotate(${t * 60})`}>
        {new Array(8).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 45})`} d="M0 -46 L0 -64" stroke="#ffcf33" strokeWidth={7} strokeLinecap="round" />
        ))}
      </g>
      <circle cy={-4} r={30} fill="#fff38a" stroke={OUT} strokeWidth={4.5} />
      <rect x={-14} y={24} width={28} height={18} rx={5} fill="#9aa3b5" stroke={OUT} strokeWidth={4} />
    </g>
  );
};

export const Question: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : (
    <text
      x={x}
      y={y}
      transform={`rotate(${Math.sin(t * 3) * 8} ${x} ${y}) scale(1)`}
      textAnchor="middle"
      fontFamily={FONT}
      fontWeight={800}
      fontSize={120 * s}
      fill="#ffd23f"
      stroke={OUT}
      strokeWidth={8}
      paintOrder="stroke"
    >
      ?
    </text>
  );

export const ThumbsUp: React.FC<{ readonly s: number }> = ({ s }) =>
  s <= 0.01 ? null : (
    <g transform={`scale(${s})`}>
      <path d="M-60 -10 L-20 -10 L-20 90 L-60 90Z" fill="#4a86e8" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
      <path d="M-20 -10 Q10 -40 14 -90 Q16 -112 36 -108 Q60 -100 50 -50 L44 -20 L100 -20 Q124 -18 120 8 Q132 22 118 40 Q128 58 110 70 Q116 92 90 94 L-20 90Z" fill="#ffd23f" stroke={OUT} strokeWidth={7} strokeLinejoin="round" />
    </g>
  );

// Character name tag for introductions
export const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly color?: string }> = ({ x, y, s, text, color = "#ffd23f" }) => {
  if (s <= 0.01) return null;
  const w = text.length * 30 + 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-4)`}>
      <rect x={-w / 2} y={-38} width={w} height={76} rx={38} fill={color} stroke={OUT} strokeWidth={7} />
      <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill={OUT}>
        {text}
      </text>
    </g>
  );
};
