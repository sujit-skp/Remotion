// Sets and small props for Part 3 (v2): the Brickman study and the hedonic treadmill
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Cloud } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, H, HAND_FONT, W } from "../../ExtremeWealth/lib/theme";

// Full-frame colour wash (tints, flashes)
export const Wash: React.FC<{ readonly color: string; readonly opacity: number }> = ({ color, opacity }) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// Lilac research lab: wall, a darker dado band and a floor
export const LabRoom: React.FC = () => (
  <g>
    <Gradient id="ew2p3-lab" top="#ece4ff" bottom="#d4c6ff" />
    <rect x={-80} y={720} width={W + 160} height={FLOOR_Y - 720} fill="#c9bbf5" stroke="none" />
    <path d={`M -80 720 L ${W + 80} 720`} stroke="#a996e6" strokeWidth={8} />
    <Floor color="#b3a2e8" stripe="#a08ed8" />
  </g>
);

// Two half rooms side by side (lottery winners | accident victims)
export const SplitRoom: React.FC = () => (
  <g>
    <rect x={-80} y={-80} width={1040} height={H + 160} fill="#ffd6ef" stroke="none" />
    <rect x={960} y={-80} width={1040} height={H + 160} fill="#d6e8ff" stroke="none" />
    <rect x={-80} y={FLOOR_Y} width={1040} height={H - FLOOR_Y + 80} fill="#eab3d3" stroke="none" />
    <rect x={960} y={FLOOR_Y} width={1040} height={H - FLOOR_Y + 80} fill="#a9c6ec" stroke="none" />
    <path d={`M -80 ${FLOOR_Y} L ${W + 80} ${FLOOR_Y}`} strokeWidth={6} />
    <path d={`M 960 -80 L 960 ${H + 80}`} strokeWidth={10} />
  </g>
);

// Plain room with a coloured wall and floor
export const Room: React.FC<{ readonly id: string; readonly top: string; readonly bottom: string; readonly floor: string; readonly stripe?: string }> = ({ id, top, bottom, floor, stripe }) => (
  <g>
    <Gradient id={id} top={top} bottom={bottom} />
    <Floor color={floor} stripe={stripe} />
  </g>
);

// Purple gym wall with one bank of lockers on the left (the right half stays free for the thermostat)
export const GymWall: React.FC = () => (
  <g>
    <Gradient id="ew2p3-gym" top="#9d8cff" bottom="#6c5ce7" />
    {[140, 330].map((x) => (
      <g key={x}>
        <rect x={x - 90} y={250} width={180} height={330} rx={12} fill="#cfd8ff" strokeWidth={6} />
        <path d={`M ${x - 60} 320 L ${x + 60} 320 M ${x - 60} 390 L ${x + 60} 390 M ${x - 60} 460 L ${x + 60} 460`} strokeWidth={5} />
        <circle cx={x + 60} cy={530} r={8} fill="#8a8fb8" strokeWidth={3} />
      </g>
    ))}
    <rect x={-80} y={680} width={W + 160} height={24} fill="#8577e8" stroke="none" />
    <Floor color="#3d3563" stripe="#4a4178" />
  </g>
);

// Window with a sun that rises as `rise` goes 0 → 1
export const SunWindow: React.FC<{ readonly x: number; readonly y: number; readonly rise: number; readonly id: string }> = ({ x, y, rise, id }) => (
  <g>
    <defs>
      <clipPath id={id}>
        <rect x={x - 150} y={y - 120} width={300} height={240} />
      </clipPath>
    </defs>
    <rect x={x - 150} y={y - 120} width={300} height={240} fill={rise > 0.5 ? "#9fd6ff" : "#8aa0c0"} />
    <g clipPath={`url(#${id})`}>
      <rect x={x - 150} y={y - 120} width={300} height={240} fill="#bfe6ff" stroke="none" opacity={rise} />
      <circle cx={x + 40} cy={y + 150 - 190 * rise} r={60} fill="#ffe066" strokeWidth={5} />
      <rect x={x - 150} y={y + 60} width={300} height={60} fill="#86cf73" strokeWidth={5} />
    </g>
    <rect x={x - 150} y={y - 120} width={300} height={240} strokeWidth={9} />
    <path d={`M ${x} ${y - 120} L ${x} ${y + 120} M ${x - 150} ${y} L ${x + 150} ${y}`} strokeWidth={7} />
  </g>
);

// Puff of cartoon smoke for a transformation; t goes 0 → 1
export const Poof: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t: number }> = ({ x, y, s = 1, t }) =>
  t <= 0 || t >= 1 ? null : (
    <g opacity={1 - t * t}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = (i / 5) * Math.PI * 2 + 0.4;
        const d = 60 + 140 * t;
        return <Cloud key={i} x={x + Math.cos(a) * d * s} y={y + Math.sin(a) * d * 0.6 * s} scale={(0.35 + 0.35 * t) * s} stroke="#c9c9d6" />;
      })}
      <Cloud x={x} y={y} scale={(0.55 + 0.3 * t) * s} stroke="#c9c9d6" />
    </g>
  );

// Floating "Z" letters for someone dozing off
export const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly opacity: number; readonly color?: string }> = ({ x, y, now, opacity, color = "#1f63c6" }) =>
  opacity <= 0 ? null : (
    <g opacity={opacity}>
      {[0, 1, 2].map((i) => {
        const t = (((now * 0.6 + i / 3) % 1) + 1) % 1;
        return (
          <text
            key={i}
            x={x + i * 34 + t * 30}
            y={y - t * 120}
            fontFamily={HAND_FONT}
            
            fontSize={38 + i * 10}
            fill={color}
            stroke="none"
            opacity={1 - t}
          >
            Z
          </text>
        );
      })}
    </g>
  );
