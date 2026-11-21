// Props for Part 7 of Extreme Wealth v2 (baboons + the mechanism)
import React from "react";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { Cloud, HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, H, INK, RED, W, WHITE } from "../../ExtremeWealth/lib/theme";

// Full-frame colour wash (flashes, dusk tints)
export const Wash: React.FC<{ readonly color: string; readonly opacity: number }> = ({ color, opacity }) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// Tiered sandstone rock the dominant baboon sits on; `h` = height of the top above the floor
export const RankRock: React.FC<{ readonly x: number; readonly h: number; readonly w?: number }> = ({ x, h, w = 420 }) =>
  h < 2 ? null : (
    <g>
      <path
        d={`M ${x - w / 2 - 40} ${FLOOR_Y} L ${x - w / 2} ${FLOOR_Y - h + 30} Q ${x - w / 2 + 10} ${FLOOR_Y - h} ${x - w / 2 + 60} ${FLOOR_Y - h} L ${x + w / 2 - 60} ${FLOOR_Y - h} Q ${x + w / 2 - 10} ${FLOOR_Y - h} ${x + w / 2} ${FLOOR_Y - h + 30} L ${x + w / 2 + 40} ${FLOOR_Y} Z`}
        fill="#c68a52"
        strokeWidth={6}
      />
      <path d={`M ${x - w / 2 + 30} ${FLOOR_Y - h * 0.55} L ${x - 40} ${FLOOR_Y - h * 0.5} M ${x + 60} ${FLOOR_Y - h * 0.3} L ${x + w / 2 - 20} ${FLOOR_Y - h * 0.34}`} stroke="#9a6536" strokeWidth={5} />
    </g>
  );

// Little sweat drops next to a stressed head
export const SweatDrops: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[0, 1].map((i) => {
      const t = (((now * 1.4 + i * 0.5) % 1) + 1) % 1;
      return <path key={i} d="M 0 -16 Q 12 4 0 10 Q -12 4 0 -16 Z" transform={`translate(${i * 34} ${t * 50})`} fill="#8fd3ff" strokeWidth={4} opacity={1 - t} />;
    })}
  </g>
);

// Sky set with drifting clouds (the "climb high" tower beat)
export const SkySet: React.FC<{ readonly now: number; readonly id: string }> = ({ now, id }) => (
  <g>
    <Gradient id={id} top="#7cc4ff" bottom="#d8efff" />
    <Cloud x={300 + ((now * 14) % 200)} y={200} scale={0.55} fill="#f4fbff" stroke="none" />
    <Cloud x={1560 - ((now * 10) % 200)} y={150} scale={0.45} fill="#f4fbff" stroke="none" />
    <Cloud x={1000} y={420} scale={0.3} fill="#eaf6ff" stroke="none" />
    <Floor color="#8fc27a" stripe="#79ad66" />
  </g>
);

// Marble column the billionaire stands on; `h` = its height above the floor
export const Column: React.FC<{ readonly x: number; readonly h: number }> = ({ x, h }) =>
  h < 2 ? null : (
    <g>
      <rect x={x - 110} y={FLOOR_Y - h} width={220} height={h} fill="#efe6ff" strokeWidth={6} />
      {[-60, 0, 60].map((dx) => (
        <path key={dx} d={`M ${x + dx} ${FLOOR_Y - h + 30} L ${x + dx} ${FLOOR_Y - 20}`} stroke="#c9b8ff" strokeWidth={5} />
      ))}
      <rect x={x - 140} y={FLOOR_Y - h - 26} width={280} height={30} rx={6} fill="#d8c8ff" strokeWidth={6} />
      <rect x={x - 140} y={FLOOR_Y - 26} width={280} height={26} rx={6} fill="#d8c8ff" strokeWidth={6} />
    </g>
  );

// Top hat drawn on top of a car roof (the billionaire's car)
export const RoofHat: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(-8)`}>
    <rect x={-40} y={-110} width={80} height={100} fill={INK} />
    <rect x={-40} y={-36} width={80} height={14} fill={RED} stroke="none" />
    <path d="M -68 -10 L 68 -10" strokeWidth={12} />
  </g>
);

// A floating "consequence" word that bounces off the glass bubble
export const BounceWord: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly opacity: number; readonly rotate?: number }> = ({
  x,
  y,
  text,
  opacity,
  rotate = 0,
}) => (opacity <= 0 ? null : <HandText x={x} y={y} text={text} size={58} color={RED} outline={WHITE} opacity={opacity} rotate={rotate} />);
