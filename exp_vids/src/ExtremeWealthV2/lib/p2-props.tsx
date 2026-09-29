// Props and sets for ExtremeWealthV2 Part 2 (The Scale, The Happiness Question)
import React from "react";
import { random } from "remotion";
import { Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { FLOOR_Y, GOLD, GREEN, H, INK, W, WHITE } from "../../ExtremeWealth/lib/theme";

const PAD = 80;

// Giant golden balance. The pivot sits at (x, pivotY); `left` / `right` are drawn standing on each pan (pan top = local y 0).
export const BigBalance: React.FC<{
  readonly x: number;
  readonly pivotY?: number;
  readonly tilt: number;
  readonly s?: number;
  readonly left?: React.ReactNode;
  readonly right?: React.ReactNode;
}> = ({ x, pivotY = 300, tilt, s = 1, left, right }) => {
  const half = 430;
  const hang = 250;
  const a = (tilt * Math.PI) / 180;
  const end = (side: -1 | 1) => [x + side * half * Math.cos(a), pivotY + side * half * Math.sin(a)] as const;
  return (
    <g transform={`translate(${x} ${FLOOR_Y}) scale(${s}) translate(${-x} ${-FLOOR_Y})`}>
      <path d={`M ${x - 150} ${FLOOR_Y} L ${x + 150} ${FLOOR_Y} L ${x + 80} ${FLOOR_Y - 50} L ${x - 80} ${FLOOR_Y - 50} Z`} fill={GOLD} />
      <path d={`M ${x} ${FLOOR_Y - 50} L ${x} ${pivotY}`} strokeWidth={20} stroke="#c98f00" />
      <path d={`M ${x} ${FLOOR_Y - 50} L ${x} ${pivotY}`} strokeWidth={6} />
      <path d={`M ${end(-1)[0]} ${end(-1)[1]} L ${end(1)[0]} ${end(1)[1]}`} strokeWidth={16} />
      {([-1, 1] as const).map((side) => {
        const [ex, ey] = end(side);
        const py = ey + hang;
        return (
          <g key={side}>
            <path d={`M ${ex} ${ey} L ${ex - 170} ${py} M ${ex} ${ey} L ${ex + 170} ${py}`} strokeWidth={4} />
            <g transform={`translate(${ex} ${py})`}>{side === -1 ? left : right}</g>
            <path d={`M ${ex - 200} ${py} Q ${ex} ${py + 80} ${ex + 200} ${py} Z`} fill={GOLD} />
          </g>
        );
      })}
      <circle cx={x} cy={pivotY} r={24} fill={GOLD} />
    </g>
  );
};

// Pan position helper (matches BigBalance)
export const panAt = (x: number, pivotY: number, tilt: number, side: -1 | 1) => {
  const a = (tilt * Math.PI) / 180;
  return [x + side * 430 * Math.cos(a), pivotY + side * 430 * Math.sin(a) + 250] as const;
};

// Warm, rough "friction" land: sandy gradient and a gravel floor. Drawn in its own 0 → W box.
export const RoughGround: React.FC = () => (
  <g>
    <Gradient id="ew2p2-rough" top="#ffe0b8" bottom="#ffb87a" />
    {[260, 900, 1500].map((x, i) => (
      <path key={x} d={`M ${x - 220} ${FLOOR_Y} Q ${x} ${FLOOR_Y - 260 - i * 40} ${x + 240} ${FLOOR_Y}`} fill="#f2a765" stroke="none" />
    ))}
    <rect x={-PAD} y={FLOOR_Y} width={W + PAD * 2} height={H - FLOOR_Y + PAD} fill="#c98b52" stroke="none" />
    {new Array(46).fill(true).map((_, i) => (
      <circle key={i} cx={random(`ew2p2-g${i}`) * W} cy={FLOOR_Y + 14 + random(`ew2p2-gy${i}`) * 110} r={4 + random(`ew2p2-gr${i}`) * 7} fill="#8a5a3c" stroke="none" opacity={0.6} />
    ))}
    <path d={`M ${-PAD} ${FLOOR_Y} L ${W + PAD} ${FLOOR_Y}`} strokeWidth={6} />
  </g>
);

// Wooden fence post between two sets on a wide stage
export const FencePost: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <rect x={x - 22} y={FLOOR_Y - 330} width={44} height={330} rx={8} fill="#b06a3b" />
    <rect x={x - 60} y={FLOOR_Y - 260} width={120} height={26} rx={6} fill="#c47a45" />
    <rect x={x - 60} y={FLOOR_Y - 160} width={120} height={26} rx={6} fill="#c47a45" />
  </g>
);

// Wooden pier on the left of the sea
export const Pier: React.FC<{ readonly x2?: number; readonly y?: number }> = ({ x2 = 540, y = 900 }) => (
  <g>
    {[80, 300, 500].map((px) => (
      <rect key={px} x={px - 16} y={y} width={32} height={H - y + PAD} fill="#8a5a3c" />
    ))}
    <rect x={-PAD} y={y - 10} width={x2 + PAD} height={40} rx={6} fill="#c47a45" />
    {[0, 1, 2, 3, 4].map((i) => (
      <path key={i} d={`M ${i * 120} ${y - 10} L ${i * 120} ${y + 30}`} strokeWidth={4} />
    ))}
  </g>
);

// Signpost with a board pointing right
export const Signpost: React.FC<{ readonly x: number; readonly text: string; readonly color?: string; readonly s?: number }> = ({ x, text, color = GREEN, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
      <path d="M 0 0 L 0 -390" strokeWidth={12} stroke="#8a5a3c" />
      <path d="M -140 -390 L 120 -390 L 170 -330 L 120 -270 L -140 -270 Z" fill={WHITE} />
      <HandText x={0} y={-328} text={text} size={46} color={color} />
    </g>
  );

// Lift platform (top surface at `top`)
export const Platform: React.FC<{ readonly x: number; readonly w: number; readonly top: number }> = ({ x, w, top }) => (
  <g>
    <rect x={x - w / 2 + 30} y={top} width={w - 60} height={Math.max(0, FLOOR_Y - top) + 6} fill="#9aa7b5" strokeWidth={5} />
    {top < FLOOR_Y - 20 && <path d={`M ${x - w / 2 + 50} ${top + 20} L ${x + w / 2 - 50} ${FLOOR_Y - 10} M ${x + w / 2 - 50} ${top + 20} L ${x - w / 2 + 50} ${FLOOR_Y - 10}`} strokeWidth={5} stroke="#6b7078" />}
    <rect x={x - w / 2} y={top - 30} width={w} height={36} rx={8} fill="#c7d0da" />
  </g>
);

// A chain from (x1,y1) to (x2,y2) made of little links
export const Chain: React.FC<{ readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number }> = ({ x1, y1, x2, y2 }) => {
  const n = 7;
  return (
    <g>
      {new Array(n).fill(true).map((_, i) => {
        const t = (i + 0.5) / n;
        return <ellipse key={i} cx={x1 + (x2 - x1) * t} cy={y1 + (y2 - y1) * t} rx={14} ry={8} fill="none" stroke={INK} strokeWidth={5} />;
      })}
    </g>
  );
};
