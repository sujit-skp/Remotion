import React from "react";
import { important } from "./hide";
import { random } from "remotion";
import { Sparkle } from "../GaneshRace/shapes";
import { ink } from "../GaneshRaceV2/theme";
import { ol } from "./cast";
import { FONT, G, Pt, clamp01, ramp } from "./theme";

// Shared comic props from the Red Hen film
export { Burst, Confetti, Dust, WateringCan } from "../RedHen/props";

// ---------------------------------------------------------------- the golden egg (~70 px tall), origin at its bottom
const GoldenEggArt: React.FC<{ readonly s?: number; readonly glow?: number; readonly rot?: number; readonly t?: number; readonly rays?: number }> = ({ s = 1, glow = 0, rot = 0, t = 0, rays = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot} 0 -35)`}>
    {rays > 0.01 && (
      <g transform={`translate(0 -36) rotate(${t * 20})`} opacity={rays}>
        {new Array(12).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 30})`} d="M-10 -60 L0 -170 L10 -60Z" fill="#fff3a3" opacity={0.7} />
        ))}
      </g>
    )}
    {glow > 0 && <circle cy={-36} r={90} fill="url(#seedGlow)" opacity={glow} />}
    <path d="M0 -72 C26 -72 42 -40 40 -20 C38 0 20 6 0 6 C-20 6 -38 0 -40 -20 C-42 -40 -26 -72 0 -72Z" fill={G.gold} {...ol(G.gold, 2.25)} />
    <path d="M24 -46 C30 -30 30 -14 18 -4" stroke={G.goldDark} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.6} />
    <ellipse cx={-14} cy={-46} rx={8} ry={14} fill={G.goldHi} transform="rotate(20 -14 -46)" />
    <circle cx={-4} cy={-60} r={4} fill="#ffffff" />
  </g>
);

// Twinkles around something golden
const TwinklesArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly r?: number; readonly n?: number; readonly s?: number }> = ({ x, y, t, r = 70, n = 4, s = 1 }) =>
  s <= 0.01 ? null : (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const u = (t * 0.7 + i / n) % 1;
        const a = (i / n) * Math.PI * 2 + t * 0.6;
        return <Sparkle key={i} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r * 0.7} s={Math.sin(u * Math.PI) * 0.7 * s} rot={t * 90} />;
      })}
    </g>
  );

// ---------------------------------------------------------------- Jack's basket of carrots and cabbages (origin at its handle middle)
export const VegBasket: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-62 40 Q0 -40 62 40" stroke={ink("#c08a55")} strokeWidth={11} fill="none" />
    <path d="M-62 40 Q0 -40 62 40" stroke="#c08a55" strokeWidth={7} fill="none" />
    <circle cx={-26} cy={40} r={24} fill="#8bd16a" {...ol("#8bd16a", 1.8)} />
    <circle cx={22} cy={36} r={26} fill="#a6e07c" {...ol("#a6e07c", 1.8)} />
    <path d="M40 36 L70 6 M44 40 L74 18" stroke={ink("#ff8c2b")} strokeWidth={10} strokeLinecap="round" />
    <path d="M40 36 L70 6 M44 40 L74 18" stroke="#ff8c2b" strokeWidth={7} strokeLinecap="round" />
    <path d="M70 6 l10 -12 M74 18 l14 -6" stroke="#4caf50" strokeWidth={5} strokeLinecap="round" />
    <path d="M-80 40 L80 40 L66 110 Q0 122 -66 110Z" fill="#d9a35f" {...ol("#d9a35f", 2.25)} strokeLinejoin="round" />
    <path d="M-74 64 L74 64 M-70 88 L70 88" stroke="#a8762a" strokeWidth={5} />
    <path d="M-40 44 L-34 112 M0 44 L0 116 M40 44 L34 112" stroke="#a8762a" strokeWidth={4} />
  </g>
);

// A scoop of grain flung from the hand: dots flying out along an arc
export const Grain: React.FC<{ readonly from: Pt; readonly t: number; readonly at: number; readonly dir?: number }> = ({ from, t, at, dir = 1 }) => {
  const u = ramp(t, at, at + 0.9);
  if (u <= 0 || u >= 1) return null;
  return (
    <g>
      {new Array(14).fill(true).map((_, i) => {
        const vx = (120 + random(`gx${i}`) * 220) * dir;
        const vy = -160 - random(`gy${i}`) * 140;
        const x = from[0] + vx * u;
        const y = Math.min(from[1] + vy * u + 520 * u * u, from[1] + 140 + random(`gz${i}`) * 50);
        return <ellipse key={i} cx={x} cy={y} rx={5} ry={7} fill="#f5c542" {...ol("#f5c542", 0.9)} />;
      })}
    </g>
  );
};

// An armful of hay (origin at the centre)
export const HayBundle: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse rx={64} ry={34} fill={G.straw} {...ol(G.straw, 2.25)} />
    {new Array(9).fill(true).map((_, i) => (
      <path key={i} d={`M${-60 + i * 15} ${-10 + (i % 3) * 8} l${-14 + (i % 2) * 28} ${-26}`} stroke={G.strawDark} strokeWidth={4} strokeLinecap="round" />
    ))}
    <path d="M-60 0 L60 0" stroke="#b5651d" strokeWidth={6} />
  </g>
);

// A small grey rain cloud with drips falling
export const RainCloud: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s: number }> = ({ x, y, t, s }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {new Array(7).fill(true).map((_, i) => {
        const u = (t * 1.4 + i / 7) % 1;
        return <path key={i} d={`M${-80 + i * 26} ${30 + u * 220} l-4 16`} stroke="#5aa7e8" strokeWidth={6} strokeLinecap="round" opacity={1 - u} />;
      })}
      <g fill="#9aa6b8" {...ol("#9aa6b8", 2.25)}>
        <circle cx={-60} cy={6} r={40} />
        <circle cx={0} cy={-20} r={54} />
        <circle cx={60} cy={4} r={42} />
      </g>
      <rect x={-96} y={2} width={192} height={44} rx={22} fill="#9aa6b8" {...ol("#9aa6b8", 2.25)} />
      <rect x={-92} y={0} width={184} height={30} fill="#9aa6b8" />
      <path d="M-30 4 q6 -6 12 0 M18 4 q6 -6 12 0" stroke="#4a5568" strokeWidth={3} fill="none" strokeLinecap="round" />
      <path d="M-10 24 q10 -8 20 0" stroke="#4a5568" strokeWidth={3} fill="none" strokeLinecap="round" />
    </g>
  );

// A drip falling from y0 to y1, repeating
export const Drip: React.FC<{ readonly x: number; readonly y0: number; readonly y1: number; readonly t: number; readonly on: number }> = ({ x, y0, y1, t, on }) => {
  if (on <= 0.01) return null;
  const u = (t * 1.2) % 1;
  return <path d={`M${x} ${y0 + (y1 - y0) * u} q-9 14 0 20 q9 -6 0 -20Z`} fill="#7fd3ff" {...ol("#7fd3ff", 1.35)} opacity={on} />;
};

// Empty trouser pocket pulled out, with a little moth fluttering away
export const Moth: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number }> = ({ x, y, t, at }) => {
  const u = ramp(t, at, at + 2.4);
  if (u <= 0 || u >= 1) return null;
  const mx = x + u * 220 + Math.sin(u * 18) * 30;
  const my = y - u * 260 + Math.cos(u * 14) * 20;
  const w = Math.abs(Math.sin(t * 30));
  return (
    <g transform={`translate(${mx} ${my})`} opacity={1 - ramp(u, 0.8, 1)}>
      <ellipse cx={-10} cy={-4} rx={14} ry={10 * w + 2} fill="#d8cdb8" {...ol("#d8cdb8", 1.35)} />
      <ellipse cx={10} cy={-4} rx={14} ry={10 * w + 2} fill="#d8cdb8" {...ol("#d8cdb8", 1.35)} />
      <ellipse rx={5} ry={9} fill="#8b7a62" {...ol("#8b7a62", 1.12)} />
    </g>
  );
};
export const Pocket: React.FC<{ readonly s: number }> = ({ s }) =>
  s <= 0.01 ? null : (
    <g transform={`scale(${s})`}>
      <path d="M-26 0 Q-30 46 0 50 Q30 46 26 0Z" fill="#fff4e6" {...ol("#fff4e6", 1.8)} strokeLinejoin="round" />
      <path d="M-12 30 L12 30" stroke="#c9b89c" strokeWidth={2} />
    </g>
  );

// A gold coin, and a bag of coins
const CoinArt: React.FC<{ readonly s?: number; readonly spin?: number }> = ({ s = 1, spin = 0 }) => (
  <g transform={`scale(${s * Math.max(0.15, Math.abs(Math.cos(spin)))} ${s})`}>
    <circle r={26} fill={G.gold} {...ol(G.gold, 2.02)} />
    <circle r={17} fill="none" stroke={G.goldDark} strokeWidth={3.5} />
    <path d="M-6 -8 L0 -12 L0 12" stroke={G.goldDark} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);
const CoinBagArt: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-30 -60 Q0 -40 30 -60 L22 -40 Q74 -10 60 40 Q50 70 0 70 Q-50 70 -60 40 Q-74 -10 -22 -40Z" fill="#c9a36a" {...ol("#c9a36a", 2.25)} strokeLinejoin="round" />
    <path d="M-24 -40 Q0 -30 24 -40" stroke="#8b5a2b" strokeWidth={7} />
    <circle cx={0} cy={18} r={22} fill={G.gold} {...ol(G.gold, 1.8)} />
    <path d="M-5 8 L0 4 L0 30" stroke={G.goldDark} strokeWidth={4} fill="none" strokeLinecap="round" />
  </g>
);

// Big outlined comic word (e.g. "HONK!", "CLINK!") popping from a point
const WordArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly color?: string; readonly size?: number; readonly rot?: number }> = ({
  x,
  y,
  s,
  text,
  color = "#ffd23f",
  size = 96,
  rot = -8,
}) =>
  s <= 0.01 ? null : (
    <text
      transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}
      textAnchor="middle"
      fontFamily={FONT}
      fontWeight={800}
      fontSize={size}
      fill={color}
      stroke={ink(color)}
      strokeWidth={size * 0.06}
      strokeLinejoin="round"
      paintOrder="stroke"
    >
      {text}
    </text>
  );

// A bouncing pointer arrow (for "Look! There!")
const PointerArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly s: number }> = ({ x, y, t, s }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y - Math.abs(Math.sin(t * 6)) * 24}) scale(${s})`}>
      <path d="M0 0 L-44 -56 L-18 -56 L-18 -120 L18 -120 L18 -56 L44 -56Z" fill="#ff5c5c" {...ol("#ff5c5c", 2.7)} strokeLinejoin="round" />
    </g>
  );

// Little hearts floating up from a point
const HeartsArt: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number }> = ({ x, y, t, on }) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.6 + i / 3) % 1;
        const hx = x + Math.sin(u * 7 + i) * 26 + (i - 1) * 30;
        const hy = y - u * 160;
        const k = Math.sin(u * Math.PI) * 0.9;
        return <path key={i} transform={`translate(${hx} ${hy}) scale(${k})`} d="M0 10 C-26 -8 -18 -30 0 -18 C18 -30 26 -8 0 10Z" fill="#ff5c8a" {...ol("#ff5c8a", 1.8)} />;
      })}
    </g>
  );

export const fadeIO = (t: number, a: number, b: number, fade = 0.25) => clamp01((t - a) / fade) * clamp01((b - t) / fade);

// Character name tag for introductions (thin self-coloured outline)
const NameTagArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text: string; readonly color?: string }> = ({ x, y, s, text, color = "#ffe08a" }) => {
  if (s <= 0.01) return null;
  const w = text.length * 30 + 64;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(-3)`}>
      <rect x={-w / 2} y={-40} width={w} height={80} rx={22} fill={color} {...ol(color, 3)} />
      <rect x={-w / 2 + 8} y={-32} width={w - 16} height={64} rx={16} fill="none" stroke="#ffffff" strokeWidth={3} strokeDasharray="10 8" opacity={0.8} />
      <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#5a3a22">
        {text}
      </text>
    </g>
  );
};

// Thought cloud, with three small puffs trailing down to (tx, ty)
const ThoughtArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly w: number; readonly h: number; readonly tx: number; readonly ty: number; readonly children?: React.ReactNode }> = ({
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
        <circle key={u} cx={tx + (x - tx) * u * 0.8} cy={ty + (y + h * 0.4 - ty) * u} r={(8 + i * 7) * clamp01(s * 1.4 - i * 0.15)} fill="#ffffff" {...ol("#ffffff", 2.4)} />
      ))}
      <g transform={`translate(${x} ${y}) scale(${s})`}>
        {puffs.map(([px, py, r], i) => (
          <circle key={i} cx={px} cy={py} r={r} fill="#ffffff" {...ol("#ffffff", 3)} />
        ))}
        <ellipse rx={w * 0.48} ry={h * 0.44} fill="#ffffff" />
        {children}
      </g>
    </g>
  );
};

// A bouncing question mark
const QuestionArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : (
    <text x={x} y={y} transform={`rotate(${Math.sin(t * 3) * 8} ${x} ${y})`} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={120 * s} fill="#ffcf3f" stroke={ink("#ffcf3f")} strokeWidth={4} paintOrder="stroke">
      ?
    </text>
  );

// Floating Z's for a sleeper
export const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly on: number }> = ({ x, y, t, on }) =>
  on <= 0.01 ? null : (
    <g opacity={on}>
      {[0, 1, 2].map((i) => {
        const u = (t * 0.45 + i / 3) % 1;
        return (
          <text key={i} x={x + u * 70 + Math.sin(u * 6) * 10} y={y - u * 140} fontFamily={FONT} fontWeight={800} fontSize={34 + u * 30} fill="#ffffff" stroke="#9fb3c8" strokeWidth={3} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>
            Z
          </text>
        );
      })}
    </g>
  );

// Bucket under the leaky roof
export const Bucket: React.FC = () => (
  <g>
    <path d="M-22 -40 L22 -40 L17 0 L-17 0Z" fill="#a9b2c0" {...ol("#a9b2c0", 2)} />
    <ellipse cx={0} cy={-40} rx={22} ry={6} fill="#9fd8f0" {...ol("#9fd8f0", 1.6)} />
    <path d="M-22 -40 Q0 -72 22 -40" stroke="#7a8494" strokeWidth={3} fill="none" />
  </g>
);

// Hidden in mask mode (caption placement for the Shorts, see hide.tsx)
export const GoldenEgg = important(GoldenEggArt);
export const Twinkles = important(TwinklesArt);
export const Coin = important(CoinArt);
export const CoinBag = important(CoinBagArt);
export const Word = important(WordArt);
export const Pointer = important(PointerArt);
export const Hearts = important(HeartsArt);
export const NameTag = important(NameTagArt);
export const Thought = important(ThoughtArt);
export const Question = important(QuestionArt);
