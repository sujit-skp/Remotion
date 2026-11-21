// Props for Part 6 (recap, conclusion, call to action)
import React from "react";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { GOLD, INK, RED, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// Fort of stacked sandbags (bottom at y, about 180 tall)
export const Sandbags: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    {[
      [-120, -30],
      [0, -30],
      [120, -30],
      [-60, -90],
      [60, -90],
      [-120, -150],
      [0, -150],
      [120, -150],
    ].map(([bx, by]) => (
      <rect key={`${bx}${by}`} x={bx - 62} y={by - 30} width={124} height={62} rx={28} fill="#c9b07a" strokeWidth={6} />
    ))}
  </g>
);

// White flag on a stick, held in a hand (origin = hand)
export const WhiteFlag: React.FC<{ readonly now: number; readonly s?: number }> = ({ now, s = 1 }) => {
  const w = Math.sin(now * 9) * 12;
  return (
    <g transform={`scale(${s})`}>
      <path d="M 0 30 L 0 -200" strokeWidth={8} stroke="#8a5a3c" />
      <path d={`M 0 -200 Q 50 ${-215 + w} 110 ${-195 - w} L 110 -115 Q 50 ${-135 + w} 0 -120 Z`} fill={WHITE} strokeWidth={5} />
    </g>
  );
};

// Toy foam sword held in a hand (origin = hand); dir -1 points left
export const FoamSword: React.FC<{ readonly dir?: 1 | -1; readonly rotate?: number }> = ({ dir = 1, rotate = -50 }) => (
  <g transform={`scale(${dir} 1) rotate(${rotate})`}>
    <rect x={-8} y={-10} width={16} height={40} rx={6} fill="#5b6472" strokeWidth={4} />
    <rect x={-30} y={-18} width={60} height={12} rx={6} fill={GOLD} strokeWidth={4} />
    <rect x={-14} y={-170} width={28} height={152} rx={14} fill="#7ad3ff" strokeWidth={5} />
  </g>
);

// Puppeteer's control bar (centre at x, y)
export const PuppetBar: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly tilt?: number }> = ({ x, y, s = 1, tilt = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(${tilt})`}>
      <rect x={-100} y={-10} width={200} height={20} rx={8} fill="#b06a3b" strokeWidth={5} />
      <rect x={-10} y={-60} width={20} height={120} rx={8} fill="#b06a3b" strokeWidth={5} />
    </g>
  );

// Big rolling boulder, centre (x, y), radius r
export const Boulder: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly spin?: number; readonly label?: number }> = ({ x, y, r, spin = 0, label = 0 }) => (
  <g>
    <g transform={`translate(${x} ${y}) rotate(${spin})`}>
      <path
        d={`M ${-r} 0 Q ${-r} ${-r * 0.9} ${-r * 0.1} ${-r} Q ${r * 0.9} ${-r * 1.02} ${r} ${-r * 0.05} Q ${r * 1.02} ${r * 0.95} 0 ${r} Q ${-r * 0.98} ${r} ${-r} 0 Z`}
        fill="#8d8a86"
        strokeWidth={8}
      />
      <path d={`M ${-r * 0.5} ${-r * 0.4} q 30 -20 60 0 M ${r * 0.3} ${r * 0.4} q 30 -10 50 10 M ${-r * 0.2} ${r * 0.6} q 20 -16 40 0`} stroke="#6b6865" strokeWidth={6} />
    </g>
    {label > 0.01 && (
      <g transform={`translate(${x} ${y}) scale(${label})`}>
        <HandText x={0} y={-24} text="THINGS" size={50} color={WHITE} outline={INK} />
        <HandText x={0} y={30} text="YOU HATE" size={50} color={WHITE} outline={INK} />
      </g>
    )}
  </g>
);

// Chocolate-chip cookie (centre at origin)
export const Cookie: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle r={34} fill="#d9a05b" strokeWidth={5} />
    {[
      [-12, -10],
      [10, -14],
      [14, 10],
      [-8, 14],
      [0, 0],
    ].map(([cx, cy]) => (
      <circle key={`${cx}${cy}`} cx={cx} cy={cy} r={5} fill="#5a3a22" stroke="none" />
    ))}
  </g>
);

// Yellow hard hat on a head (centre hx, hy, radius r)
export const HardHat: React.FC<{ readonly hx: number; readonly hy: number; readonly r: number; readonly s?: number }> = ({ hx, hy, r, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${hx} ${hy}) scale(${s})`}>
      <path d={`M ${-r * 1.05} ${-r * 0.35} Q ${-r} ${-r * 1.35} 0 ${-r * 1.35} Q ${r} ${-r * 1.35} ${r * 1.05} ${-r * 0.35} Z`} fill={GOLD} strokeWidth={r * 0.1} />
      <rect x={-r * 1.3} y={-r * 0.48} width={r * 2.6} height={r * 0.22} rx={r * 0.1} fill={GOLD} strokeWidth={r * 0.08} />
      <path d={`M 0 ${-r * 1.35} L 0 ${-r * 0.5}`} strokeWidth={r * 0.08} />
    </g>
  );

// Sunglasses over the Brain mascot's eyes (Brain at bx, by with scale bs)
export const BrainShades: React.FC<{ readonly bx: number; readonly by: number; readonly bs: number; readonly drop?: number }> = ({ bx, by, bs, drop = 1 }) =>
  drop <= 0.01 ? null : (
    <g transform={`translate(${bx} ${by - (200 + (1 - drop) * 160) * bs}) scale(${bs})`} opacity={Math.min(1, drop * 2)}>
      <path d="M -18 -6 Q 0 -16 18 -6" strokeWidth={6} />
      {[-1, 1].map((sd) => (
        <rect key={sd} x={sd * 48 - 40} y={-26} width={80} height={56} rx={22} fill="#1b1b1b" strokeWidth={5} />
      ))}
      <path d="M -82 -14 L -128 -24 M 82 -14 L 128 -24" strokeWidth={6} />
      <path d="M -66 -12 L -50 -4" stroke={WHITE} strokeWidth={6} />
    </g>
  );

// A simple task box with a label
export const TaskBox: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-150} y={-300} width={300} height={300} rx={14} fill="#c98a4b" strokeWidth={8} />
      <path d="M -150 -150 L 150 -150" stroke="#8a5a3c" strokeWidth={8} />
      <text x={0} y={-130} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={72} fill={WHITE} stroke={INK} strokeWidth={8} paintOrder="stroke">
        TASK
      </text>
    </g>
  );

// Rolled-up blueprint held in a hand (origin = hand)
export const BlueprintRoll: React.FC = () => (
  <g transform="rotate(-30)">
    <rect x={-16} y={-120} width={32} height={150} rx={14} fill="#4a8fe0" strokeWidth={5} />
    <ellipse cx={0} cy={-120} rx={16} ry={7} fill="#cfe3ff" strokeWidth={4} />
  </g>
);

// The slide tower: platform top at y = 560, from x - 100 to x + 100; the slide reaches (x + 520, 840)
export const SlideTower: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <path d={`M ${x - 80} 950 L ${x - 80} 560 M ${x + 80} 950 L ${x + 80} 560`} strokeWidth={14} stroke="#8a5a3c" />
    {[640, 720, 800, 880].map((ry) => (
      <path key={ry} d={`M ${x - 80} ${ry} L ${x + 80} ${ry}`} strokeWidth={8} stroke="#8a5a3c" />
    ))}
    <rect x={x - 110} y={540} width={220} height={26} rx={8} fill={RED} strokeWidth={6} />
    <path d={`M ${x + 100} 552 Q ${x + 320} 580 ${x + 520} 840`} strokeWidth={40} stroke={INK} />
    <path d={`M ${x + 100} 552 Q ${x + 320} 580 ${x + 520} 840`} strokeWidth={28} stroke={GOLD} />
    <path d={`M ${x + 470} 790 L ${x + 470} 950`} strokeWidth={10} stroke="#8a5a3c" />
  </g>
);
// Point on the slide for k in 0..1 (feet position)
export const slideAt = (x: number, k: number) => {
  const p0 = [x + 100, 540];
  const p1 = [x + 320, 568];
  const p2 = [x + 520, 828];
  const a = (1 - k) * (1 - k);
  const b = 2 * (1 - k) * k;
  const c = k * k;
  return { x: a * p0[0] + b * p1[0] + c * p2[0], y: a * p0[1] + b * p1[1] + c * p2[1] };
};

// The comment card: "Which trick will you try first?"; `typed` 0–1 reveals the text
export const CommentBox: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly typed: number }> = ({ x, y, s, typed }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-500} y={-190} width={1000} height={380} rx={34} fill={WHITE} strokeWidth={8} />
      <path d="M -380 190 L -420 260 L -300 190" fill={WHITE} strokeWidth={8} />
      <circle cx={-390} cy={-80} r={60} fill="#12a39a" strokeWidth={6} />
      <circle cx={-390} cy={-96} r={24} fill={WHITE} strokeWidth={4} />
      <path d="M -430 -40 Q -390 -70 -350 -40" fill={WHITE} strokeWidth={4} />
      <rect x={-300} y={-140} width={220} height={22} rx={10} fill="#d9d9d9" stroke="none" />
      <defs>
        <clipPath id="tb6-comment">
          <rect x={-310} y={-110} width={780 * typed} height={240} />
        </clipPath>
      </defs>
      <g clipPath="url(#tb6-comment)">
        <HandText x={-300} y={-40} text="Which trick will you" size={72} anchor="start" />
        <HandText x={-300} y={50} text="try first?" size={72} anchor="start" color="#1f63c6" />
      </g>
      <rect x={-300} y={110} width={150} height={44} rx={22} fill="#eef2f7" strokeWidth={4} />
      <text x={-225} y={141} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={26} fill={INK} stroke="none">
        REPLY
      </text>
    </g>
  );
