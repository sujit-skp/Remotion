import React from "react";
import { interpolateColors, random } from "remotion";
import { Floor, Gradient } from "./backgrounds";
import { Cloud } from "./draw";
import { FLOOR_Y, H, INK, W, WHITE } from "./theme";

const PAD = 80;

// Bright yellow warehouse with shelves of crates (The Scale)
export const Warehouse: React.FC = () => (
  <g>
    <Gradient id="wh-wall" top="#ffe39a" bottom="#ffc94d" />
    {[180, 1480].map((x) => (
      <g key={x}>
        {[0, 1, 2].map((row) => (
          <g key={row}>
            <rect x={x} y={300 + row * 200} width={300} height={16} fill="#8a8f98" strokeWidth={4} />
            {[0, 1, 2].map((c) => (
              <rect key={c} x={x + 12 + c * 96} y={300 + row * 200 - 90} width={84} height={90} rx={6} fill={(row + c) % 2 ? "#d9a066" : "#c68a52"} strokeWidth={4} />
            ))}
          </g>
        ))}
        <path d={`M ${x} 200 L ${x} ${FLOOR_Y} M ${x + 300} 200 L ${x + 300} ${FLOOR_Y}`} strokeWidth={10} stroke="#6b7078" />
      </g>
    ))}
    <Floor color="#b9bec6" stripe="#ffd000" />
  </g>
);

// Sea with animated waves; horizon at `horizon`
export const Ocean: React.FC<{ readonly now: number; readonly horizon?: number }> = ({ now, horizon = 620 }) => (
  <g>
    <Gradient id="ocean-sky" top="#8fd3ff" bottom="#e6f7ff" />
    <Cloud x={400 + ((now * 10) % 300)} y={170} scale={0.5} stroke="none" />
    <Cloud x={1500 - ((now * 8) % 300)} y={120} scale={0.4} stroke="none" />
    <rect x={-PAD} y={horizon} width={W + PAD * 2} height={H - horizon + PAD} fill="#2f7fd6" stroke="none" />
    {[0, 1, 2, 3].map((i) => {
      const y = horizon + 40 + i * 110;
      const off = (now * (40 + i * 15)) % 160;
      let d = `M ${-200 + off} ${y}`;
      for (let k = 0; k < 16; k++) {
        d += ` q 40 -26 80 0 q 40 26 80 0`;
      }
      return <path key={i} d={d} stroke={i % 2 ? "#5fa8f0" : "#8cc4ff"} strokeWidth={8} />;
    })}
  </g>
);

export const UnderWater: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="uw-bg" top="#4ab8ff" bottom="#0d4f9e" />
    {new Array(18).fill(true).map((_, i) => {
      const x = random(`ub${i}`) * W;
      const t = ((now * 0.25 + random(`ut${i}`)) % 1 + 1) % 1;
      return <circle key={i} cx={x + Math.sin(now * 2 + i) * 12} cy={H - t * (H + 100)} r={8 + (i % 4) * 5} fill="none" stroke="#bfe6ff" strokeWidth={4} opacity={0.7} />;
    })}
    {[120, 300, 1650, 1820].map((x, i) => (
      <path key={x} d={`M ${x} ${H + 20} Q ${x + 40 + Math.sin(now * 2 + i) * 20} ${H - 180} ${x} ${H - 320}`} stroke="#2f9e44" strokeWidth={22} />
    ))}
    <path d={`M ${-PAD} ${H - 60} Q ${W / 2} ${H - 110} ${W + PAD} ${H - 60} L ${W + PAD} ${H + PAD} L ${-PAD} ${H + PAD} Z`} fill="#e9c98f" stroke="none" />
  </g>
);

// Grey stormy street with rain (money stress)
export const Stormy: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="storm-bg" top="#6d7684" bottom="#b0b7c2" />
    <Cloud x={300} y={80} scale={0.9} fill="#4d5563" />
    <Cloud x={1000} y={40} scale={1.1} fill="#555d6b" />
    <Cloud x={1700} y={90} scale={0.9} fill="#4d5563" />
    {new Array(40).fill(true).map((_, i) => {
      const x = random(`sx${i}`) * (W + 200) - 100;
      const t = ((now * 1.4 + random(`st${i}`)) % 1 + 1) % 1;
      return <path key={i} d={`M ${x - t * 60} ${120 + t * 900} l -14 44`} stroke="#d6e4f5" strokeWidth={4} opacity={0.8} />;
    })}
    <Floor color="#7d8591" />
  </g>
);

export const NightRoom: React.FC = () => (
  <g>
    <Gradient id="night-wall" top="#2b3566" bottom="#1e2549" />
    <rect x={1260} y={170} width={360} height={300} rx={12} fill="#0f163a" strokeWidth={8} />
    <path d="M 1440 170 L 1440 470 M 1260 320 L 1620 320" strokeWidth={8} />
    <circle cx={1540} cy={240} r={40} fill="#fff4c2" stroke="none" />
    <circle cx={1525} cy={230} r={40} fill="#0f163a" stroke="none" />
    {[
      [1320, 220],
      [1380, 400],
      [1560, 410],
    ].map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r={5} fill={WHITE} stroke="none" />
    ))}
    <Floor color="#3a3050" />
  </g>
);

// Sunny meadow; `warm` 0 → 1 blends from grey to golden sunrise
export const Meadow: React.FC<{ readonly now: number; readonly warm?: number }> = ({ now, warm = 1 }) => {
  const top = interpolateColors(warm, [0, 1], ["#8b939f", "#ffd27a"]);
  const bottom = interpolateColors(warm, [0, 1], ["#c1c7cf", "#fff3d6"]);
  return (
    <g>
      <defs>
        <linearGradient id="meadow-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={top} />
          <stop offset="100%" stopColor={bottom} />
        </linearGradient>
      </defs>
      <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} fill="url(#meadow-sky)" stroke="none" />
      <g opacity={warm}>
        {new Array(12).fill(true).map((_, i) => {
          const a = (i / 12) * Math.PI * 2 + now * 0.2;
          return <path key={i} d={`M ${960 + Math.cos(a) * 190} ${560 + Math.sin(a) * 190} L ${960 + Math.cos(a) * 300} ${560 + Math.sin(a) * 300}`} stroke="#fff1b8" strokeWidth={14} />;
        })}
        <circle cx={960} cy={560} r={150} fill="#fff1b8" stroke="none" />
      </g>
      <path d={`M -80 ${FLOOR_Y - 90} Q 500 ${FLOOR_Y - 250} 1000 ${FLOOR_Y - 110} T 2000 ${FLOOR_Y - 140} L 2000 ${FLOOR_Y} L -80 ${FLOOR_Y} Z`} fill={interpolateColors(warm, [0, 1], ["#8fa08a", "#8fd97a"])} stroke="none" />
      {new Array(10).fill(true).map((_, i) => (
        <g key={i} opacity={warm}>
          <circle cx={100 + i * 190} cy={FLOOR_Y - 30 - (i % 3) * 25} r={10} fill={["#ff8fb1", "#ffd43b", WHITE][i % 3]} strokeWidth={3} />
        </g>
      ))}
      <Floor color={interpolateColors(warm, [0, 1], ["#7f8f7a", "#6fc25a"])} />
    </g>
  );
};

export const Shop: React.FC = () => (
  <g>
    <Gradient id="shop-wall" top="#ffc2dd" bottom="#ff9fc8" />
    {[260, 480].map((y) => (
      <g key={y}>
        <rect x={120} y={y} width={1680} height={18} fill="#b06a3b" strokeWidth={4} />
        {new Array(10).fill(true).map((_, i) => (
          <rect key={i} x={160 + i * 165} y={y - 90} width={70 + (i % 3) * 20} height={90} rx={10} fill={["#4aa3ff", "#ffd43b", "#2f9e44", "#ff8a3d"][i % 4]} strokeWidth={4} />
        ))}
      </g>
    ))}
    <Floor color="#e9d3c0" stripe="#d8bfa9" />
  </g>
);

export const IceRink: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="rink-bg" top="#bfe6ff" bottom="#eaf7ff" />
    <rect x={-PAD} y={620} width={W + PAD * 2} height={80} fill={WHITE} strokeWidth={6} />
    <path d={`M ${-PAD} 650 L ${W + PAD} 650`} stroke="#e8372c" strokeWidth={10} />
    <rect x={-PAD} y={700} width={W + PAD * 2} height={H} fill="#dff4ff" stroke="none" />
    {new Array(8).fill(true).map((_, i) => (
      <path key={i} d={`M ${((i * 260 + now * 120) % (W + 400)) - 200} ${760 + (i % 3) * 90} l 160 -8`} stroke={WHITE} strokeWidth={8} opacity={0.8} />
    ))}
    <path d={`M ${-PAD} 700 L ${W + PAD} 700`} strokeWidth={6} stroke={INK} />
  </g>
);
