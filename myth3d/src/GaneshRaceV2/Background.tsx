import React from "react";
import { random } from "remotion";
import { ink } from "./theme";

// Sun with a sleepy smile and slowly turning rays (parallax layer, world ~ screen coords)
export const Sun: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform="translate(300 190)">
    <circle r={230} fill="url(#sunGlow)" />
    <g transform={`rotate(${t * 6})`}>
      {new Array(12).fill(true).map((_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30})`}
          d="M-14 -108 L0 -150 L14 -108Z"
          fill="#ffd84d"
          opacity={0.85}
        />
      ))}
    </g>
    <circle r={90} fill="#ffd84d" stroke="#f5b82e" strokeWidth={6} />
    <path
      d="M-38 -8 Q-26 -20 -14 -8"
      stroke="#c27a12"
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M14 -8 Q26 -20 38 -8"
      stroke="#c27a12"
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
    />
    <path
      d="M-26 22 Q0 44 26 22"
      stroke="#c27a12"
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
    />
    <circle cx={-48} cy={16} r={12} fill="#ffab5e" opacity={0.6} />
    <circle cx={48} cy={16} r={12} fill="#ffab5e" opacity={0.6} />
  </g>
);

const Cloud: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
}> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={26} rx={120} ry={22} fill="#dcecff" />
    <circle cx={-70} cy={6} r={40} fill="#fff" />
    <circle cx={-20} cy={-18} r={56} fill="#fff" />
    <circle cx={42} cy={-6} r={48} fill="#fff" />
    <circle cx={88} cy={12} r={32} fill="#fff" />
    <rect x={-100} y={0} width={210} height={36} rx={18} fill="#fff" />
  </g>
);

const CLOUDS = [
  { x: 520, y: 140, s: 0.9, v: 7 },
  { x: 1180, y: 95, s: 1.1, v: 5 },
  { x: 1640, y: 230, s: 0.75, v: 9 },
  { x: -80, y: 300, s: 0.7, v: 8 },
  { x: 880, y: 280, s: 0.6, v: 10 },
];

export const Clouds: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {CLOUDS.map((c, i) => {
      const x = ((c.x + t * c.v + 400) % 2800) - 400;
      return <Cloud key={i} x={x} y={c.y} s={c.s} />;
    })}
  </g>
);

export const Birds: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const x = -150 + ((t * 70 + i * 60) % 2300);
      const y = 250 + i * 26 + Math.sin(t * 1.3 + i) * 12;
      const f = Math.sin(t * 12 + i * 2) * 8;
      return (
        <path
          key={i}
          d={`M${x - 16} ${y - f} Q${x - 8} ${y - 6} ${x} ${y} Q${x + 8} ${y - 6} ${x + 16} ${y - f}`}
          stroke="#4a5a8a"
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
      );
    })}
  </g>
);

const peak = (x: number, top: number, w: number, base: number) =>
  `M${x - w / 2} ${base} L${x - 10} ${top + 6} Q${x} ${top - 6} ${x + 10} ${top + 6} L${x + w / 2} ${base}Z`;

const snow = (x: number, top: number, w: number, base: number, f: number) => {
  const d = (base - top) * f;
  const hw = (w / 2) * f;
  return `M${x - hw} ${top + d} L${x - 9} ${top + 7} Q${x} ${top - 5} ${x + 9} ${top + 7} L${x + hw} ${top + d} Q${x + hw * 0.55} ${top + d * 0.78} ${x + hw * 0.3} ${top + d * 1.06} Q${x} ${top + d * 0.72} ${x - hw * 0.3} ${top + d * 1.06} Q${x - hw * 0.6} ${top + d * 0.8} ${x - hw} ${top + d}Z`;
};

const FAR: [number, number, number, string][] = [
  [-120, 330, 720, "#bcc3f0"],
  [300, 290, 640, "#aab3ea"],
  [640, 380, 540, "#b7bfee"],
  [1300, 350, 600, "#b7bfee"],
  [1660, 280, 700, "#aab3ea"],
  [2050, 340, 660, "#bcc3f0"],
];

export const FarMountains: React.FC = () => (
  <g>
    {FAR.map(([x, top, w, col]) => (
      <g key={x}>
        <path d={peak(x, top, w, 780)} fill={col} />
        <path d={snow(x, top, w, 780, 0.3)} fill="#f4f6ff" />
      </g>
    ))}
  </g>
);

// Mount Kailash: the big four-sided peak behind the family, with a soft divine glow
export const Kailash: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <circle
      cx={960}
      cy={190}
      r={260}
      fill="url(#aura)"
      opacity={0.35 + Math.sin(t * 1.5) * 0.08}
    />
    <path d={peak(960, 150, 1040, 780)} fill="url(#kailash)" />
    <path d={snow(960, 150, 1040, 780, 0.4)} fill="#ffffff" />
    <path
      d={`M960 144 L960 ${150 + 630 * 0.4 * 0.72} L${960 + 520 * 0.4 * 0.3} ${150 + 630 * 0.4 * 1.06} Q${960 + 520 * 0.4 * 0.55} ${150 + 630 * 0.4 * 0.78} ${960 + 520 * 0.4} ${150 + 630 * 0.4}Z`}
      fill="#dfe5ff"
    />
  </g>
);

export const Hills: React.FC = () => (
  <g>
    <path
      d="M-500 720 C-100 600 300 610 700 670 C1000 700 1250 610 1600 630 C1900 650 2150 600 2450 660 L2450 950 L-500 950Z"
      fill="#9fd873"
    />
    <path
      d="M-500 700 C-200 650 150 660 450 700 C750 735 1150 650 1500 680 C1800 705 2100 660 2450 690 L2450 950 L-500 950Z"
      fill="url(#hillA)"
    />
  </g>
);

const Tree: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly t: number;
  readonly fruit?: boolean;
}> = ({ x, y, s, t, fruit }) => (
  <g
    transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t * 1.2 + x) * 1.5})`}
  >
    <path
      d="M-16 0 L-10 -120 L10 -120 L16 0Z"
      fill="#8b5a2b"
      stroke={ink("#8b5a2b")}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <circle
      cx={-50}
      cy={-140}
      r={62}
      fill="#3f9e4d"
      stroke={ink("#3f9e4d")}
      strokeWidth={5}
    />
    <circle
      cx={50}
      cy={-140}
      r={62}
      fill="#3f9e4d"
      stroke={ink("#3f9e4d")}
      strokeWidth={5}
    />
    <circle
      cx={0}
      cy={-190}
      r={72}
      fill="#48ad57"
      stroke={ink("#48ad57")}
      strokeWidth={5}
    />
    <circle cx={-50} cy={-140} r={56} fill="#3f9e4d" />
    <circle cx={50} cy={-140} r={56} fill="#3f9e4d" />
    <circle cx={-20} cy={-210} r={30} fill="#6cc970" opacity={0.7} />
    {fruit &&
      [
        [-60, -120],
        [30, -165],
        [60, -115],
        [-15, -150],
      ].map(([fx, fy]) => (
        <ellipse
          key={fx}
          cx={fx}
          cy={fy}
          rx={11}
          ry={14}
          fill="#ffb52e"
          stroke={ink("#ffb52e")}
          strokeWidth={3}
        />
      ))}
  </g>
);

const Flower: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly color: string;
  readonly rot: number;
}> = ({ x, y, s, color, rot }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    {[0, 72, 144, 216, 288].map((a) => (
      <ellipse
        key={a}
        transform={`rotate(${a}) translate(0 -9)`}
        rx={6.5}
        ry={9}
        fill={color}
      />
    ))}
    <circle r={5.5} fill="#ffe14d" />
  </g>
);

const FLOWER_COLS = [
  "#ff6f91",
  "#ffffff",
  "#ffd23f",
  "#b388ff",
  "#ff9f43",
  "#ff5e7e",
];

// Orbit path around the lotus: centre (960, 820), radii 480 x 115
export const ORBIT = { cx: 960, cy: 820, rx: 480, ry: 115 };

const FLOWERS = new Array(95)
  .fill(true)
  .map((_, i) => {
    const x = -300 + random(`fx${i}`) * 2520;
    const y = 725 + Math.pow(random(`fy${i}`), 0.8) * 520;
    const e = Math.hypot((x - ORBIT.cx) / ORBIT.rx, (y - ORBIT.cy) / ORBIT.ry);
    return {
      x,
      y,
      e,
      col: FLOWER_COLS[i % FLOWER_COLS.length],
      ph: random(`fp${i}`) * 6,
    };
  })
  .filter(
    (f) => Math.abs(f.e - 1) > 0.22 && !(f.x > 620 && f.x < 1300 && f.y < 880),
  );

const TUFTS = new Array(60)
  .fill(true)
  .map((_, i) => ({
    x: -300 + random(`tx${i}`) * 2520,
    y: 720 + random(`ty${i}`) * 520,
  }));

export const Meadow: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path
      d="M-500 706 C0 694 500 716 960 702 C1400 690 1900 712 2450 704 L2450 1500 L-500 1500Z"
      fill="url(#meadow)"
    />
    <Tree x={150} y={716} s={0.9} t={t} />
    <Tree x={1790} y={718} s={1} t={t} fruit />
    <Tree x={-60} y={708} s={0.7} t={t} />
    <Tree x={2010} y={710} s={0.75} t={t} />
    {TUFTS.map((g, i) => {
      const s = 0.6 + ((g.y - 720) / 520) * 0.9;
      return (
        <path
          key={i}
          transform={`translate(${g.x} ${g.y}) scale(${s})`}
          d="M-10 0 Q-12 -14 -16 -22 M0 0 Q0 -16 2 -28 M10 0 Q12 -14 18 -20"
          stroke="#3f9a33"
          strokeWidth={4}
          strokeLinecap="round"
          fill="none"
        />
      );
    })}
    {/* The walking path around the lotus */}
    <ellipse
      cx={ORBIT.cx}
      cy={ORBIT.cy}
      rx={ORBIT.rx}
      ry={ORBIT.ry}
      fill="none"
      stroke="#e3c98a"
      strokeWidth={44}
    />
    <ellipse
      cx={ORBIT.cx}
      cy={ORBIT.cy}
      rx={ORBIT.rx}
      ry={ORBIT.ry}
      fill="none"
      stroke="#f1dfad"
      strokeWidth={26}
    />
    {FLOWERS.map((f, i) => {
      const s = 0.8 + ((f.y - 720) / 520) * 1.1;
      return (
        <Flower
          key={i}
          x={f.x}
          y={f.y}
          s={s}
          color={f.col}
          rot={Math.sin(t * 1.6 + f.ph) * 10}
        />
      );
    })}
  </g>
);

// Lotus throne, centred at x=960. Seat top at y=772.
const petal = (w: number, h: number) =>
  `M0 0 C${-w} ${-h * 0.35} ${-w * 0.55} ${-h * 0.85} 0 ${-h} C${w * 0.55} ${-h * 0.85} ${w} ${-h * 0.35} 0 0Z`;

const Petal: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly rot: number;
  readonly w: number;
  readonly h: number;
  readonly col: string;
}> = ({ x, y, rot, w, h, col }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <path
      d={petal(w, h)}
      fill={col}
      stroke="#b83d72"
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <path
      d={`M0 -8 Q${w * 0.12} ${-h * 0.5} 0 ${-h * 0.82}`}
      stroke="#ffd1e3"
      strokeWidth={6}
      strokeLinecap="round"
      fill="none"
    />
  </g>
);

export const LotusBack: React.FC = () => (
  <g>
    <ellipse
      cx={960}
      cy={846}
      rx={380}
      ry={52}
      fill="#3e9b48"
      stroke={ink("#3e9b48")}
      strokeWidth={5}
    />
    {new Array(9).fill(true).map((_, i) => (
      <Petal
        key={i}
        x={960 + (i - 4) * 70}
        y={782}
        rot={(i - 4) * 15}
        w={62}
        h={165}
        col={i % 2 ? "#ff8ab8" : "#ff9fc6"}
      />
    ))}
    {/* Seat: golden top and a band below it */}
    <path
      d="M660 772 L660 812 Q960 868 1260 812 L1260 772Z"
      fill="#f0b84a"
      stroke={ink("#f0b84a")}
      strokeWidth={5}
      strokeLinejoin="round"
    />
    <ellipse
      cx={960}
      cy={772}
      rx={300}
      ry={50}
      fill="#ffe08a"
      stroke={ink("#ffe08a")}
      strokeWidth={5}
    />
    <ellipse
      cx={960}
      cy={772}
      rx={250}
      ry={34}
      fill="none"
      stroke="#f7c948"
      strokeWidth={5}
    />
  </g>
);

export const LotusFront: React.FC = () => (
  <g>
    {new Array(8).fill(true).map((_, i) => (
      <Petal
        key={i}
        x={960 + (i - 3.5) * 82}
        y={862 - Math.abs(i - 3.5) * 8}
        rot={(i - 3.5) * 13}
        w={48}
        h={82}
        col={i % 2 ? "#ff9fc6" : "#ff8ab8"}
      />
    ))}
  </g>
);
