import React from "react";
import { useCurrentFrame } from "remotion";
import { GOLD, INK, RED, STROKE } from "./theme";

export type Expression =
  | "neutral"
  | "happy"
  | "sad"
  | "angry"
  | "shock"
  | "smug";

export interface StickFigureProps {
  // Position of the feet
  readonly x: number;
  readonly y: number;
  readonly scale?: number;
  readonly shirt?: string;
  readonly face?: string;
  readonly hat?: "none" | "cap" | "tophat";
  readonly hatColor?: string;
  readonly expression?: Expression;
  // Arm angles in degrees: 0 = hanging straight down, 90 = horizontal, 180 = straight up
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly crossedArms?: boolean;
  // Radians; when set the legs swing in a walk cycle
  readonly walkPhase?: number;
  readonly facing?: 1 | -1;
  readonly shades?: boolean;
  readonly monocle?: boolean;
  readonly blinkOffset?: number;
}

const ARM_LENGTH = 95;
const HEAD_Y = -270;
const HEAD_R = 48;

const MOUTHS: Record<Exclude<Expression, "shock">, string> = {
  neutral: "M -16 -248 L 16 -248",
  happy: "M -22 -254 Q 0 -228 22 -254",
  sad: "M -18 -238 Q 0 -256 18 -238",
  angry: "M -18 -238 Q 0 -254 18 -238",
  smug: "M -20 -250 Q 6 -238 24 -258",
};

export const StickFigure: React.FC<StickFigureProps> = ({
  x,
  y,
  scale = 1,
  shirt = "#ffffff",
  face = "#ffffff",
  hat = "none",
  hatColor = RED,
  expression = "neutral",
  leftArm = 30,
  rightArm = 30,
  crossedArms = false,
  walkPhase,
  facing = 1,
  shades = false,
  monocle = false,
  blinkOffset = 0,
}) => {
  const frame = useCurrentFrame();
  if (scale < 0.01) {
    return null;
  }

  const walking = walkPhase !== undefined;
  const swing = walking ? Math.sin(walkPhase) : 0;
  const bob = walking ? -Math.abs(Math.sin(walkPhase)) * 6 : 0;
  const es = facing * 5; // eyes look toward the facing direction
  const blinking = (frame + blinkOffset) % 95 < 4;
  const eyeR = expression === "shock" ? 8 : 6;

  // Legs from the hip, either planted or swinging
  const legAngle = swing * 0.45;
  const legs = walking
    ? [legAngle, -legAngle].map(
        (a) => `M 0 -97 L ${Math.sin(a) * 100} ${-97 + Math.cos(a) * 100}`,
      )
    : ["M -14 -97 L -38 0", "M 14 -97 L 38 0"];

  const arm = (side: 1 | -1, angle: number) => {
    const a = ((angle + (walking ? side * swing * 15 : 0)) * Math.PI) / 180;
    const sx = side * 40;
    const sy = -195;
    return `M ${sx} ${sy} L ${sx + side * Math.sin(a) * ARM_LENGTH} ${
      sy + Math.cos(a) * ARM_LENGTH
    }`;
  };

  const eye = (ex: number) =>
    blinking ? (
      <path key={ex} d={`M ${ex - 7} -278 L ${ex + 7} -278`} />
    ) : (
      <circle key={ex} cx={ex} cy={-278} r={eyeR} fill={INK} stroke="none" />
    );

  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      stroke={INK}
      strokeWidth={STROKE / scale}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      {legs.map((d, i) => (
        <path key={i} d={d} />
      ))}

      <g transform={`translate(0 ${bob})`}>
        {!crossedArms && (
          <>
            <path d={arm(-1, leftArm)} />
            <path d={arm(1, rightArm)} />
          </>
        )}

        {/* Shirt with a little collar */}
        <rect x={-48} y={-218} width={96} height={125} rx={6} fill={shirt} />
        <path d="M -16 -218 L 0 -202 L 16 -218 M 0 -202 L 0 -180" />

        {crossedArms && (
          <path d="M -46 -190 L -70 -165 L 40 -150 M 46 -190 L 70 -165 L -40 -145" />
        )}

        <path d="M 0 -222 L 0 -218" />
        <circle cx={0} cy={HEAD_Y} r={HEAD_R} fill={face} />

        {/* Face */}
        {shades ? (
          <>
            <rect x={-34 + es} y={-288} width={28} height={18} rx={5} fill={INK} />
            <rect x={6 + es} y={-288} width={28} height={18} rx={5} fill={INK} />
            <path d={`M ${-6 + es} -282 L ${6 + es} -282`} />
          </>
        ) : (
          [-16 + es, 16 + es].map(eye)
        )}
        {expression === "angry" && (
          <path
            d={`M ${-30 + es} -300 L ${-8 + es} -290 M ${30 + es} -300 L ${8 + es} -290`}
          />
        )}
        {expression === "sad" && (
          <path
            d={`M ${-28 + es} -292 L ${-8 + es} -300 M ${28 + es} -292 L ${8 + es} -300`}
          />
        )}
        {expression === "shock" ? (
          <ellipse cx={es} cy={-245} rx={10} ry={14} fill={INK} stroke="none" />
        ) : (
          <path d={MOUTHS[expression]} transform={`translate(${es} 0)`} />
        )}
        {monocle && (
          <>
            <circle cx={16 + es} cy={-278} r={15} stroke={GOLD} strokeWidth={4} />
            <path
              d={`M ${31 + es} -278 Q 46 -240 30 -215`}
              stroke={GOLD}
              strokeWidth={2.5}
            />
          </>
        )}

        {/* Headwear */}
        {hat === "cap" && (
          <>
            <path
              d="M -47 -284 Q -46 -338 0 -340 Q 46 -338 47 -284 Z"
              fill={hatColor}
            />
            <path
              d={`M ${20 * facing} -288 L ${95 * facing} -284 Q ${98 * facing} -276 ${
                88 * facing
              } -274 L ${20 * facing} -278 Z`}
              fill={hatColor}
            />
          </>
        )}
        {hat === "tophat" && (
          <>
            <rect x={-36} y={-410} width={72} height={100} fill={INK} />
            <rect x={-36} y={-335} width={72} height={14} fill={RED} stroke="none" />
            <path d="M -62 -312 L 62 -312" strokeWidth={12} />
          </>
        )}
      </g>
    </g>
  );
};
