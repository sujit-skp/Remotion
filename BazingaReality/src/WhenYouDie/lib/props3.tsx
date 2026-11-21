// Story props for Part 3: welcome, life review, the border
import React from "react";
import { random } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { HandText, Sparkle } from "../../ExtremeWealth/lib/draw";
import { Figure } from "../../ExtremeWealth/lib/Figure";
import { GOLD, H, INK, RED, TITLE_FONT, W, WHITE } from "../../ExtremeWealth/lib/theme";
import { Glow } from "./spirit";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// Judge's gavel
export const Gavel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(-30)`}>
      <rect x={-12} y={-20} width={24} height={150} rx={8} fill="#b06a3b" strokeWidth={6} />
      <rect x={-70} y={-70} width={140} height={60} rx={14} fill="#8a5a3c" strokeWidth={6} />
    </g>
  );

// Graduation cap (to "educate")
export const GradCap: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M -60 -10 L -60 40 Q 0 70 60 40 L 60 -10" fill="#2b2b2b" strokeWidth={6} />
      <path d="M -130 -20 L 0 -70 L 130 -20 L 0 30 Z" fill="#3a3a3a" strokeWidth={6} />
      <path d="M 90 -6 L 90 60" stroke={GOLD} strokeWidth={6} />
      <circle cx={90} cy={66} r={10} fill={GOLD} strokeWidth={4} />
    </g>
  );

// Glowing envelope — "a message"
export const Envelope: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly id: string }> = ({ x, y, s = 1, id }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <Glow id={id} x={0} y={0} r={200} color="#fff1a8" />
      <rect x={-110} y={-70} width={220} height={140} rx={10} fill={WHITE} strokeWidth={7} />
      <path d="M -110 -70 L 0 20 L 110 -70" strokeWidth={6} />
      <path d="M 0 12 C -24 -4 -14 -24 0 -12 C 14 -24 24 -4 0 12 Z" transform="translate(0 30) scale(1.2)" fill={RED} strokeWidth={3} />
    </g>
  );

// Signpost with two arrows (a choice)
export const Signpost: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly left: string; readonly right: string }> = ({ x, y, s = 1, left, right }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M 0 0 L 0 -420" strokeWidth={16} stroke="#8a5a3c" />
      <path d="M 10 -400 L 230 -400 L 280 -360 L 230 -320 L 10 -320 Z" fill="#fff4de" strokeWidth={6} />
      <path d="M -10 -290 L -230 -290 L -280 -250 L -230 -210 L -10 -210 Z" fill="#fff4de" strokeWidth={6} />
      <HandText x={140} y={-358} text={right} size={44} />
      <HandText x={-140} y={-248} text={left} size={44} />
    </g>
  );

// A film frame holding a little life moment
export const FilmFrame: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bg: string; readonly label: string; readonly glow?: number; readonly children?: React.ReactNode }> = ({
  x,
  y,
  s = 1,
  bg,
  label,
  glow = 0,
  children,
}) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {glow > 0 && <rect x={-150} y={-120} width={300} height={260} rx={24} fill={glow > 0 ? "#fff1a8" : "none"} stroke="none" opacity={0.8 * glow} />}
      <rect x={-130} y={-100} width={260} height={220} rx={12} fill={INK} />
      {[-100, -50, 0, 50, 100].map((hx) => (
        <g key={hx}>
          <rect x={hx - 10} y={-94} width={20} height={12} rx={3} fill={WHITE} stroke="none" />
          <rect x={hx - 10} y={102} width={20} height={12} rx={3} fill={WHITE} stroke="none" />
        </g>
      ))}
      <rect x={-112} y={-76} width={224} height={170} rx={6} fill={bg} strokeWidth={4} />
      <g>{children}</g>
      <HandText x={0} y={150} text={label} size={36} color={WHITE} outline={INK} />
    </g>
  );

// A banner held up by a welcoming committee
export const Banner: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly text: string; readonly s?: number }> = ({ x, y, w, text, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d={`M ${-w / 2} -60 Q 0 -30 ${w / 2} -60 L ${w / 2} 60 Q 0 90 ${-w / 2} 60 Z`} fill="#ff8fb1" strokeWidth={7} />
      <text x={0} y={16} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={90} fill={WHITE} stroke={INK} strokeWidth={10} paintOrder="stroke">
        {text}
      </text>
    </g>
  );

// Twilight river seen from the side: near bank on the left, water, a glowing far bank on the right
export const TwilightRiver: React.FC<{ readonly now: number; readonly bank?: number }> = ({ now, bank = 1250 }) => (
  <g>
    <Gradient id="river-sky" top="#5b4aa8" bottom="#f2a6c8" />
    {new Array(16).fill(true).map((_, i) => (
      <Sparkle key={i} x={random(`rv${i}`) * W} y={random(`rw${i}`) * 420} size={5 + random(`rs${i}`) * 8} now={now} phase={i} />
    ))}
    <Glow id="river-far" x={1650} y={620} r={520} color="#fff1c2" opacity={0.8} />
    <path d={`M -80 800 L 880 800 Q 900 840 900 ${H + 80} L -80 ${H + 80} Z`} fill="#6fbf73" strokeWidth={6} />
    <rect x={880} y={820} width={bank - 860} height={H} fill="#4aa3ff" stroke="none" />
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M ${910 + ((now * 60 + i * 90) % (bank - 950))} ${860 + i * 50} q 20 -12 40 0 t 40 0`} stroke={WHITE} strokeWidth={5} />
    ))}
    <path d={`M ${bank} ${H + 80} Q ${bank - 20} 840 ${bank + 20} 800 L ${W + 80} 800 L ${W + 80} ${H + 80} Z`} fill="#f7e6a8" strokeWidth={6} />
    <Floor color="#6fbf73" y={1200} />
  </g>
);

// A loved one, glowing: grandparents, parents, spouses
export const LovedOne: React.FC<{
  readonly id: string;
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly shirt: string;
  readonly hair: "none" | "short" | "long" | "bun";
  readonly hairColor: string;
  readonly glasses?: boolean;
  readonly facing?: 1 | -1;
  readonly expression?: "happy" | "grin" | "neutral" | "blissful";
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly opacity?: number;
}> = ({ id, x, y, s = 1.35, opacity = 1, ...p }) =>
  opacity <= 0 ? null : (
    <g opacity={opacity}>
      <Glow id={id} x={x} y={y - 230 * s} r={260 * s} color="#fff1a8" opacity={0.8} />
      <Figure x={x} y={y} scale={s} {...p} />
    </g>
  );
