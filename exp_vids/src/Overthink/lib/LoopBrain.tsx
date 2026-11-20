// Story 12 "Loop": the core MindBrain (Story 05) with its colours as props (lavender by default). Copied so core stays unchanged.
// Story 04's Brain mascot, redrawn in the Toon style: thin outline, small dot eyes + brows,
// tube arms/legs with mitten hands. Same mood names as the shared Brain. Feet at (x, y).
import React from "react";
import { useCurrentFrame } from "remotion";
import { INK, WHITE } from "../../ExtremeWealth/lib/theme";
import { Hand } from "../../core/Toon";

export type BrainMood = "happy" | "neutral" | "shock" | "worried" | "sad" | "scared";

const BLOB =
  "M -110 -150 Q -130 -200 -95 -228 Q -88 -268 -40 -262 Q -12 -290 30 -268 Q 72 -284 98 -248 Q 136 -232 126 -188 Q 142 -146 108 -122 Q 96 -92 52 -100 Q 18 -82 -22 -100 Q -66 -86 -92 -112 Q -128 -118 -110 -150 Z";
const FOLDS = ["M -70 -230 Q -50 -210 -62 -186", "M 10 -258 Q 0 -232 20 -214", "M 70 -236 Q 54 -214 76 -196", "M -88 -150 Q -60 -160 -46 -140", "M 60 -130 Q 80 -150 104 -146"];
const MOUTH: Record<BrainMood, string> = {
  happy: "M -14 -150 Q 0 -136 14 -150",
  neutral: "M -10 -146 L 10 -146",
  worried: "M -12 -144 Q -6 -150 0 -144 Q 6 -138 12 -144",
  sad: "M -12 -140 Q 0 -152 12 -140",
  scared: "M -12 -140 Q 0 -152 12 -140",
  shock: "",
};
const BROW: Record<BrainMood, readonly [number, number]> = {
  happy: [-2, 0],
  neutral: [0, 0],
  worried: [-6, 2],
  sad: [-5, 3],
  scared: [-7, -3],
  shock: [-7, -7],
};

export const LoopBrain: React.FC<{
  readonly fill?: string;
  readonly fold?: string;
  /** eyes closed (sleeping) */
  readonly asleep?: boolean;
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly mood?: BrainMood;
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly walkPhase?: number;
  readonly opacity?: number;
}> = ({ x, y, scale = 1, mood = "neutral", leftArm = 20, rightArm = 20, walkPhase, opacity = 1, fill = "#b9a3e3", fold = "#7f62b5", asleep = false }) => {
  const frame = useCurrentFrame();
  if (scale < 0.01 || opacity <= 0) return null;
  const sw = 2.2 / scale;
  const swing = walkPhase !== undefined ? Math.sin(walkPhase) : 0;
  const blinking = asleep || frame % 89 < 4;
  const tube = (d: string, w: number, fill: string) => (
    <>
      <path d={d} strokeWidth={w + 2 * sw} />
      <path d={d} stroke={fill} strokeWidth={w} />
    </>
  );
  const arm = (side: 1 | -1, ang: number) => {
    const a = ((Math.max(ang, 5) + side * swing * 14) * Math.PI) / 180;
    const sx = side * 104;
    const sy = -170;
    return { sx, sy, hx: sx + side * Math.sin(a) * 80, hy: sy + Math.cos(a) * 80 };
  };
  const arms = [arm(-1, leftArm), arm(1, rightArm)];
  const [bIn, bOut] = BROW[mood];
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={INK} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={opacity}>
      {[-1, 1].map((s, i) => {
        const a = (i ? -1 : 1) * swing * 0.35;
        const fx = s * 30 + Math.sin(a) * 90;
        return (
          <g key={s}>
            {tube(`M ${s * 30} -100 L ${fx} -8`, 10, WHITE)}
            <ellipse cx={fx + s * 4} cy={-1} rx={15} ry={8} fill="#3d405b" transform={`rotate(${s * 8} ${fx + s * 4} -1)`} />
          </g>
        );
      })}
      <path d={BLOB} fill={fill} />
      {FOLDS.map((d) => (
        <path key={d} d={d} stroke={fold} strokeWidth={1.8 / scale} />
      ))}
      {arms.map((A, i) => (
        <g key={i}>
          {tube(`M ${A.sx} ${A.sy} L ${A.hx} ${A.hy}`, 9, WHITE)}
          <Hand x={A.hx} y={A.hy} dir={(Math.atan2(A.hx - A.sx, A.hy - A.sy) * 180) / Math.PI} side={i ? 1 : -1} k={0.95} sw={sw} />
        </g>
      ))}
      {[-18, 18].map((ex) =>
        blinking ? (
          <path key={ex} d={`M ${ex - 6} -182 L ${ex + 6} -182`} />
        ) : (
          <circle key={ex} cx={ex} cy={-182} r={mood === "shock" || mood === "scared" ? 6 : 4.5} fill={INK} stroke="none" />
        ),
      )}
      {[-1, 1].map((s) => (
        <path key={s} d={`M ${s * 10} ${-198 + bIn} L ${s * 26} ${-198 + bOut}`} strokeWidth={2 / scale} />
      ))}
      {mood === "shock" ? <ellipse cx={0} cy={-148} rx={7} ry={9} fill={INK} stroke="none" /> : <path d={MOUTH[mood]} />}
    </g>
  );
};
