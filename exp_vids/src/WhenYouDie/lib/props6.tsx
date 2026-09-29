// Story props for Part 6: the message and the finale
import React from "react";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { GOLD, RED, WHITE } from "../../ExtremeWealth/lib/theme";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;
const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

// An open book ("learn")
export const Book: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M 0 -60 Q -70 -90 -140 -60 L -140 60 Q -70 30 0 60 Z" fill={WHITE} strokeWidth={6} />
      <path d="M 0 -60 Q 70 -90 140 -60 L 140 60 Q 70 30 0 60 Z" fill={WHITE} strokeWidth={6} />
      {[-30, 0, 30].map((ly) => (
        <g key={ly}>
          <path d={`M -120 ${ly - 10} Q -70 ${ly - 26} -20 ${ly - 10}`} stroke="#b6a9d6" strokeWidth={4} />
          <path d={`M 20 ${ly - 10} Q 70 ${ly - 26} 120 ${ly - 10}`} stroke="#b6a9d6" strokeWidth={4} />
        </g>
      ))}
    </g>
  );

// A treasure chest overflowing with hearts ("connections are the most valuable things")
export const HeartChest: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly open?: number }> = ({ x, y, s = 1, open = 1 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {open > 0 &&
        [-60, 0, 60, -30, 30].map((hx, i) => (
          <path key={i} d={HEART} transform={`translate(${hx} ${-120 - (i > 2 ? 50 : 0) * open}) scale(${1.8 * open})`} fill={RED} strokeWidth={4} />
        ))}
      <path d={`M -150 -80 Q 0 ${-80 - 140 * (1 - open * 0.6)} 150 -80 Z`} fill="#b06a3b" strokeWidth={6} transform={`rotate(${-25 * open} -150 -80)`} />
      <rect x={-150} y={-80} width={300} height={170} rx={12} fill="#8a5a3c" strokeWidth={7} />
      <rect x={-150} y={-30} width={300} height={24} fill={GOLD} strokeWidth={5} />
      <rect x={-20} y={-44} width={40} height={50} rx={6} fill={GOLD} strokeWidth={5} />
    </g>
  );

// A mountain with a flag at the top ("challenge")
export const Mountain: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M -260 0 L -40 -380 L 60 -260 L 120 -320 L 280 0 Z" fill="#8a8f98" strokeWidth={7} />
      <path d="M -40 -380 L -90 -290 L -40 -310 L 10 -280 Z" fill={WHITE} strokeWidth={5} />
      <path d="M -40 -380 L -40 -470" strokeWidth={6} />
      <path d="M -40 -470 L 30 -445 L -40 -420 Z" fill={RED} strokeWidth={5} />
    </g>
  );

// A dark, frightening void (a hole in the ground)
export const Void: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <ellipse cx={0} cy={0} rx={300} ry={90} fill="#05030c" strokeWidth={7} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={0} cy={0} rx={60 + ((now * 60 + i * 80) % 240)} ry={(60 + ((now * 60 + i * 80) % 240)) * 0.3} fill="none" stroke="#3b2a70" strokeWidth={4} />
      ))}
      <HandText x={0} y={-130} text="the void?" size={48} color="#c9c1e6" />
    </g>
  );
