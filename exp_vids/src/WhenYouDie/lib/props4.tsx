// Story props for Part 4: the science, the dentures, the debate
import React from "react";
import { FLOOR_Y, GOLD, RED, WHITE } from "../../ExtremeWealth/lib/theme";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// A set of false teeth
export const Dentures: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -46 -8 Q 0 -44 46 -8 L 46 8 Q 0 -20 -46 8 Z" fill="#ff9aa8" strokeWidth={4} />
    {[-30, -15, 0, 15, 30].map((tx) => (
      <rect key={tx} x={tx - 6} y={-22 + Math.abs(tx) * 0.35} width={12} height={16} rx={4} fill={WHITE} strokeWidth={3} />
    ))}
  </g>
);

// Red crash cart with drawers; `open` (0–1) slides the top drawer out; `children` sit in that drawer
export const CrashCart: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly open?: number; readonly children?: React.ReactNode }> = ({
  x,
  y = FLOOR_Y,
  s = 1,
  open = 0,
  children,
}) => (
  <g transform={at(x, y, s)}>
    <rect x={-150} y={-440} width={300} height={400} rx={14} fill="#d9434b" strokeWidth={7} />
    <rect x={-170} y={-460} width={340} height={30} rx={8} fill="#9aa7b4" strokeWidth={6} />
    {[1, 2, 3].map((r) => (
      <g key={r}>
        <rect x={-130} y={-420 + r * 95} width={260} height={80} rx={8} fill="#e8656b" strokeWidth={5} />
        <rect x={-30} y={-386 + r * 95} width={60} height={12} rx={6} fill="#5b6472" strokeWidth={3} />
      </g>
    ))}
    {/* The top drawer, sliding toward the viewer's left */}
    <g transform={`translate(${-170 * open} 0)`}>
      <rect x={-130} y={-420} width={260} height={80} rx={8} fill="#f08a8f" strokeWidth={5} />
      {open > 0.3 && <g transform="translate(-60 -392)">{children}</g>}
      <rect x={-30} y={-386} width={60} height={12} rx={6} fill="#5b6472" strokeWidth={3} />
    </g>
    {[-110, 110].map((wx) => (
      <circle key={wx} cx={wx} cy={-20} r={20} fill="#5b6472" strokeWidth={5} />
    ))}
  </g>
);

// A hexagon molecule, for "neurochemicals like DMT"
export const Molecule: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly spin?: number }> = ({ x, y, s = 1, spin = 0 }) =>
  s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} rotate(${spin})`}>
      <path d={`M ${[0, 1, 2, 3, 4, 5].map((i) => `${Math.cos((i * Math.PI) / 3) * 60} ${Math.sin((i * Math.PI) / 3) * 60}`).join(" L ")} Z`} fill="none" strokeWidth={8} stroke="#7b4bd6" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={Math.cos((i * Math.PI) / 3) * 60} cy={Math.sin((i * Math.PI) / 3) * 60} r={16} fill={["#ff8fb1", "#6fd3ff", GOLD][i % 3]} strokeWidth={4} />
      ))}
      <path d="M 60 0 L 120 -30 M 120 -30 L 170 0" strokeWidth={8} stroke="#7b4bd6" />
      <circle cx={170} cy={0} r={16} fill="#6fd3ff" strokeWidth={4} />
    </g>
  );

// Little flames (a "hot" debate)
export const Flames: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {[-50, 0, 50].map((fx, i) => {
        const h = 90 + Math.sin(now * 14 + i * 2) * 18;
        return (
          <g key={fx}>
            <path d={`M ${fx - 30} 0 Q ${fx - 34} ${-h * 0.5} ${fx} ${-h} Q ${fx + 34} ${-h * 0.5} ${fx + 30} 0 Z`} fill="#ff8a3d" strokeWidth={5} />
            <path d={`M ${fx - 14} 0 Q ${fx - 16} ${-h * 0.3} ${fx} ${-h * 0.55} Q ${fx + 16} ${-h * 0.3} ${fx + 14} 0 Z`} fill={GOLD} stroke="none" />
          </g>
        );
      })}
      <path d="M -90 0 L 90 0" stroke={RED} strokeWidth={6} />
    </g>
  );
