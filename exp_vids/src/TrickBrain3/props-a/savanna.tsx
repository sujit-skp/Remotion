// The savanna for S3, painted over the office + kitchen part of the apartment world (x SAV_X0..SAV_X1), so a GLIDE
// right runs straight through the cut-wall doorway at 5500 into the living room.
import React from "react";
import { FLOOR_Y, H } from "../../ExtremeWealth/lib/theme";
import { useSid } from "../view";

export const SAV_X0 = 2250;
export const SAV_X1 = 5474; // left face of the living-room cut wall (5500 - 26)

const Acacia: React.FC<{ readonly x: number; readonly s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
    <path d="M -14 0 L -10 -220 L -70 -300 M -10 -220 L 50 -310 M -10 -170 L 20 -250" stroke="#7a4a2a" strokeWidth={26} />
    <ellipse cx={-80} cy={-320} rx={150} ry={48} fill="#4caf50" strokeWidth={6} />
    <ellipse cx={70} cy={-335} rx={170} ry={54} fill="#5cc85f" strokeWidth={6} />
    <ellipse cx={-5} cy={-360} rx={120} ry={40} fill="#6fd66f" strokeWidth={6} />
  </g>
);

const Grass: React.FC<{ readonly x: number; readonly c?: string }> = ({ x, c = "#e0b03a" }) => (
  <path d={`M ${x - 24} ${FLOOR_Y} L ${x - 30} ${FLOOR_Y - 46} M ${x} ${FLOOR_Y} L ${x} ${FLOOR_Y - 62} M ${x + 24} ${FLOOR_Y} L ${x + 34} ${FLOOR_Y - 44}`} stroke={c} strokeWidth={7} />
);

const Rock: React.FC<{ readonly x: number; readonly s?: number }> = ({ x, s = 1 }) => (
  <g transform={`translate(${x} ${FLOOR_Y}) scale(${s})`}>
    <path d="M -120 0 Q -130 -90 -50 -110 Q 30 -140 100 -80 Q 140 -40 120 0 Z" fill="#b8a48c" strokeWidth={6} />
    <path d="M -60 -70 Q -20 -90 20 -80" stroke="#d8c8b2" strokeWidth={10} />
  </g>
);

export const SavannaOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = useSid();
  const w = SAV_X1 - SAV_X0;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffb347" />
          <stop offset="55%" stopColor="#ffd56b" />
          <stop offset="100%" stopColor="#fff1b0" />
        </linearGradient>
        <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2c14e" />
          <stop offset="100%" stopColor="#d99a2b" />
        </linearGradient>
      </defs>
      <rect x={SAV_X0} y={-200} width={w} height={FLOOR_Y + 200} fill={`url(#${id}sky)`} stroke="none" />
      {/* sun */}
      <circle cx={3300} cy={250} r={150} fill="#fff4c2" stroke="none" opacity={0.5} />
      <circle cx={3300} cy={250} r={105} fill="#fff1a8" stroke="none" />
      {/* drifting birds */}
      {[0, 1, 2].map((i) => {
        const bx = 3700 + i * 160 + ((now * 40) % 400);
        return <path key={i} d={`M ${bx - 26} ${200 + i * 30} q 13 -16 26 0 q 13 -16 26 0`} strokeWidth={5} />;
      })}
      {/* hills */}
      <path d={`M ${SAV_X0} 760 Q 2700 640 3150 720 Q 3600 640 4100 730 Q 4600 650 5000 720 Q 5300 680 ${SAV_X1} 700 L ${SAV_X1} ${FLOOR_Y} L ${SAV_X0} ${FLOOR_Y} Z`} fill="#f7c873" stroke="none" />
      <path d={`M ${SAV_X0} 840 Q 2900 780 3500 830 Q 4200 770 4800 830 Q 5200 800 ${SAV_X1} 820 L ${SAV_X1} ${FLOOR_Y} L ${SAV_X0} ${FLOOR_Y} Z`} fill="#eab65a" stroke="none" />
      <Acacia x={2700} s={1.05} />
      <Acacia x={4480} s={0.85} />
      <Acacia x={5250} s={0.7} />
      <Rock x={3120} s={0.9} />
      {/* ground */}
      <rect x={SAV_X0} y={FLOOR_Y} width={w} height={H - FLOOR_Y + 200} fill={`url(#${id}gr)`} stroke="none" />
      <path d={`M ${SAV_X0} ${FLOOR_Y} L ${SAV_X1} ${FLOOR_Y}`} strokeWidth={7} />
      {new Array(Math.floor(w / 190)).fill(true).map((_, i) => (
        <Grass key={i} x={SAV_X0 + 80 + i * 190 + ((i * 53) % 70)} c={i % 2 ? "#c98f1f" : "#e8b53b"} />
      ))}
    </g>
  );
};
