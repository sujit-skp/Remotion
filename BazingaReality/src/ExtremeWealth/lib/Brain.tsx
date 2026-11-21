import React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { Draw } from "./draw";
import { INK, WHITE, ramp } from "./theme";

export type BrainMood = "happy" | "neutral" | "shock" | "worried" | "sad" | "scared";

const OUTLINE =
  "M -170 30 Q -200 -40 -140 -80 Q -130 -140 -60 -130 Q -20 -170 40 -140 Q 100 -165 140 -110 Q 200 -90 185 -20 Q 210 40 160 80 Q 150 130 80 120 Q 30 150 -30 120 Q -90 140 -130 100 Q -190 90 -170 30 Z";
const FOLDS = [
  "M -140 -30 Q -110 -60 -80 -40",
  "M 90 -95 Q 120 -70 150 -60",
  "M 120 40 Q 150 60 140 90",
  "M -120 70 Q -95 50 -70 80",
  "M 5 -135 Q -5 -120 8 -100",
];
const CRACKS = [
  "M -60 -130 L -40 -90 L -70 -60 L -45 -30",
  "M 150 -100 L 115 -60 L 135 -25 L 100 5",
  "M -165 50 L -120 40 L -110 85",
  "M 60 120 L 50 80 L 85 55",
];

// Cute pink brain character with big eyes and little stick limbs.
// Feet at (x, y). `cracks` and `drain` (grey) go from 0 to 1.
export const Brain: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: BrainMood;
  readonly cracks?: number;
  readonly drain?: number;
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly walkPhase?: number;
  readonly lookX?: number;
  readonly lookY?: number;
  readonly talking?: boolean;
  readonly opacity?: number;
}> = ({
  x,
  y,
  scale = 1,
  mood = "happy",
  cracks = 0,
  drain = 0,
  leftArm = 35,
  rightArm = 35,
  walkPhase,
  lookX = 0,
  lookY = 0,
  talking = false,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  if (scale < 0.01 || opacity <= 0) {
    return null;
  }
  const fill = interpolateColors(drain, [0, 1], ["#ff9ec0", "#b9b9b9"]);
  const blinking = frame % 110 < 4;
  const bob = walkPhase === undefined ? Math.sin(frame * 0.12) * 4 : -Math.abs(Math.sin(walkPhase)) * 8;
  const swing = walkPhase === undefined ? 0 : Math.sin(walkPhase) * 0.45;
  const pupil = mood === "shock" || mood === "scared" ? 9 : 13;
  const arm = (side: 1 | -1, angle: number) => {
    const a = (angle * Math.PI) / 180;
    const sx = side * 118;
    const sy = -175;
    return `M ${sx} ${sy} L ${sx + side * Math.sin(a) * 85} ${sy + Math.cos(a) * 85}`;
  };
  const mouthOpen = talking ? Math.abs(Math.sin(frame * 0.55)) : 0;

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={INK}
      strokeWidth={6 / scale}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
      opacity={opacity}
    >
      {/* Legs */}
      <path d={`M -32 -62 L ${-40 + Math.sin(swing) * 60} 0`} />
      <path d={`M 32 -62 L ${40 - Math.sin(swing) * 60} 0`} />
      <path d="M -52 0 L -28 0 M 28 0 L 52 0" />

      <g transform={`translate(0 ${bob})`}>
        <path d={arm(-1, leftArm)} />
        <path d={arm(1, rightArm)} />
        <path d="M 0 -95 L 0 -62" strokeWidth={14 / scale} />

        <g transform="translate(0 -190) scale(0.72)">
          <path d={OUTLINE} fill={fill} />
          {FOLDS.map((d) => (
            <path key={d} d={d} strokeWidth={5} />
          ))}
          {CRACKS.map((d, i) => (
            <Draw key={d} d={d} progress={ramp(cracks, i * 0.25, i * 0.25 + 0.25)} strokeWidth={9} />
          ))}
        </g>

        {/* Face */}
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 48} -200)`}>
            <ellipse rx={30} ry={blinking ? 3 : 34} fill={WHITE} />
            {!blinking && <circle cx={lookX * 10} cy={lookY * 10} r={pupil} fill={INK} stroke="none" />}
            {!blinking && <circle cx={lookX * 10 + 5} cy={lookY * 10 - 5} r={4} fill={WHITE} stroke="none" />}
          </g>
        ))}
        {(mood === "worried" || mood === "sad" || mood === "scared") && (
          <path d="M -78 -250 L -30 -262 M 78 -250 L 30 -262" />
        )}
        {mood === "shock" && <path d="M -78 -262 Q -48 -280 -20 -262 M 78 -262 Q 48 -280 20 -262" />}
        {talking ? (
          <ellipse cx={0} cy={-138} rx={18} ry={4 + mouthOpen * 12} fill={INK} stroke="none" />
        ) : mood === "happy" ? (
          <path d="M -30 -148 Q 0 -112 30 -148 Z" fill="#c2185b" />
        ) : mood === "shock" || mood === "scared" ? (
          <ellipse cx={0} cy={-135} rx={16} ry={20} fill={INK} stroke="none" />
        ) : mood === "sad" ? (
          <path d="M -26 -128 Q 0 -152 26 -128" />
        ) : mood === "worried" ? (
          <path d="M -26 -136 Q -13 -146 0 -136 Q 13 -126 26 -136" />
        ) : (
          <path d="M -22 -138 L 22 -138" />
        )}
      </g>
    </g>
  );
};
