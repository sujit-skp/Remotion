// Story props for Part 5: the AWARE study and coming back changed
import React from "react";
import { HandText } from "../../ExtremeWealth/lib/draw";
import { GOLD, INK, RED, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// A screen installing "LIFE OS 2.0"; `progress` 0–1 fills the bar
export const OsInstaller: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly progress: number }> = ({ x, y, s = 1, progress }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-260} y={-170} width={520} height={320} rx={20} fill="#1d2b64" strokeWidth={8} />
      <rect x={-235} y={-145} width={470} height={270} rx={10} fill="#0c1433" strokeWidth={4} />
      <text x={0} y={-60} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={62} fill="#6fd3ff" stroke="none">
        LIFE OS 2.0
      </text>
      <rect x={-190} y={10} width={380} height={40} rx={20} fill="none" stroke="#6fd3ff" strokeWidth={5} />
      <rect x={-184} y={16} width={368 * progress} height={28} rx={14} fill="#56f59a" stroke="none" />
      <HandText x={0} y={90} text={progress >= 1 ? "installed ✓" : `installing... ${Math.round(progress * 100)}%`} size={36} color={WHITE} />
      <path d="M -60 150 L 60 150 L 90 200 L -90 200 Z" fill="#5b6472" strokeWidth={6} />
    </g>
  );

// A flower that grows (0–1) — compassion blossoming
export const Flower: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly grow: number; readonly color?: string }> = ({ x, y, s = 1, grow, color = "#ff8fb1" }) =>
  grow <= 0 ? null : (
    <g transform={at(x, y, s)}>
      <path d={`M 0 0 L 0 ${-160 * grow}`} stroke="#2f9e44" strokeWidth={10} />
      <path d={`M 0 ${-70 * grow} Q 40 ${-100 * grow} 60 ${-70 * grow} Q 30 ${-60 * grow} 0 ${-70 * grow} Z`} fill="#51cf66" strokeWidth={4} />
      <g transform={`translate(0 ${-160 * grow}) scale(${Math.max(0, grow * 1.4 - 0.4)})`}>
        {[0, 1, 2, 3, 4, 5].map((i) => {
          const a = (i / 6) * Math.PI * 2;
          return <ellipse key={i} cx={Math.cos(a) * 34} cy={Math.sin(a) * 34} rx={26} ry={18} transform={`rotate(${(a * 180) / Math.PI} ${Math.cos(a) * 34} ${Math.sin(a) * 34})`} fill={color} strokeWidth={4} />;
        })}
        <circle r={22} fill={GOLD} strokeWidth={4} />
      </g>
    </g>
  );

// A heavy stack of rule books (a single doctrine)
export const RuleBooks: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label = "DOCTRINE" }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {["#8a5a3c", "#5b6472", "#b0413e"].map((c, i) => (
        <rect key={c} x={-150 + i * 8} y={-60 - i * 60} width={300} height={56} rx={6} fill={c} strokeWidth={6} />
      ))}
      <HandText x={10} y={-150} text={label} size={40} color={WHITE} />
    </g>
  );

// A heart-shaped compass needle (a life pointed at service and love)
export const HeartCompass: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly spin: number }> = ({ x, y, s = 1, spin }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <circle r={120} fill={WHITE} strokeWidth={8} />
      <circle r={96} fill="none" stroke="#d8cfbf" strokeWidth={4} />
      <g transform={`rotate(${spin})`}>
        <path d="M 0 -80 L 18 0 L 0 20 L -18 0 Z" fill={RED} strokeWidth={4} />
        <path d="M 0 80 L 18 0 L 0 -20 L -18 0 Z" fill="#8a8f98" strokeWidth={4} />
      </g>
      <circle r={10} fill={INK} />
      <HandText x={0} y={-140} text="LOVE" size={40} color={RED} />
    </g>
  );
