import React from "react";
import { interpolateColors, useCurrentFrame } from "remotion";
import { BLUE, GOLD, INK, RED, SUIT_GREY, WHITE } from "./theme";

export type Expression =
  | "neutral"
  | "happy"
  | "grin"
  | "sad"
  | "angry"
  | "shock"
  | "smug"
  | "worried"
  // Eyes closed: resting, and at peace (smiling)
  | "asleep"
  | "blissful";

export interface FigureProps {
  readonly x: number;
  // Position of the feet
  readonly y: number;
  readonly scale?: number;
  readonly shirt?: string;
  readonly outfit?: "shirt" | "suit" | "labcoat" | "gown" | "scrubs";
  readonly tie?: string;
  readonly face?: string;
  readonly hat?: "none" | "cap" | "tophat" | "surgical";
  readonly hatColor?: string;
  readonly hair?: "none" | "short" | "long" | "bun";
  readonly hairColor?: string;
  // Surgical face mask
  readonly mask?: boolean;
  // A wispy tail instead of legs (souls and spirits)
  readonly ghost?: boolean;
  readonly expression?: Expression;
  // Arm angles in degrees: 0 = hanging down, 90 = horizontal, 180 = straight up
  readonly leftArm?: number;
  readonly rightArm?: number;
  readonly crossedArms?: boolean;
  readonly walkPhase?: number;
  readonly sitting?: boolean;
  readonly facing?: 1 | -1;
  readonly shades?: boolean;
  readonly glasses?: boolean;
  readonly monocle?: boolean;
  readonly earpiece?: boolean;
  readonly talking?: boolean;
  // 0 = no heart, 1 = full glowing red heart on the chest
  readonly heart?: number;
  // 0 = red and warm, 1 = drained grey
  readonly heartDrain?: number;
  readonly blinkOffset?: number;
  readonly rightItem?: React.ReactNode;
  readonly leftItem?: React.ReactNode;
  readonly opacity?: number;
}

const ARM = 95;
const MOUTHS: Record<Exclude<Expression, "shock" | "grin">, string> = {
  asleep: "M -12 -247 Q 0 -242 12 -247",
  blissful: "M -20 -252 Q 0 -232 20 -252",
  neutral: "M -16 -248 L 16 -248",
  happy: "M -22 -254 Q 0 -228 22 -254",
  sad: "M -18 -238 Q 0 -256 18 -238",
  angry: "M -18 -238 Q 0 -254 18 -238",
  smug: "M -20 -250 Q 6 -238 24 -258",
  worried: "M -18 -244 Q -9 -250 0 -244 Q 9 -238 18 -244",
};

const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

export const Figure: React.FC<FigureProps> = ({
  x,
  y,
  scale = 1.5,
  shirt = BLUE,
  outfit = "shirt",
  tie = RED,
  face = WHITE,
  hat = "none",
  hatColor = BLUE,
  hair = "none",
  hairColor = "#5a3a22",
  mask = false,
  ghost = false,
  expression = "neutral",
  leftArm = 30,
  rightArm = 30,
  crossedArms = false,
  walkPhase,
  sitting = false,
  facing = 1,
  shades = false,
  glasses = false,
  monocle = false,
  earpiece = false,
  talking = false,
  heart = 0,
  heartDrain = 0,
  blinkOffset = 0,
  rightItem,
  leftItem,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  if (scale < 0.01 || opacity <= 0) {
    return null;
  }
  const walking = walkPhase !== undefined;
  const swing = walking ? Math.sin(walkPhase) : 0;
  const bob = (walking ? -Math.abs(Math.sin(walkPhase)) * 6 : 0) + (sitting ? 42 : 0);
  const es = facing * 5;
  const blinking = (frame + blinkOffset) % 95 < 4;
  const eyeR = expression === "shock" ? 8 : 6;

  const legAngle = swing * 0.45;
  const legs = sitting
    ? ["M -14 -55 L -36 -42 L -36 0", "M 14 -55 L 36 -42 L 36 0"]
    : walking
      ? [legAngle, -legAngle].map((a) => `M 0 -97 L ${Math.sin(a) * 100} ${-97 + Math.cos(a) * 100}`)
      : ["M -14 -97 L -38 0", "M 14 -97 L 38 0"];

  const hand = (side: 1 | -1, angle: number) => {
    const a = ((angle + (walking ? side * swing * 15 : 0)) * Math.PI) / 180;
    const sx = side * 40;
    const sy = -195;
    return { sx, sy, hx: sx + side * Math.sin(a) * ARM, hy: sy + Math.cos(a) * ARM };
  };
  const L = hand(-1, leftArm);
  const R = hand(1, rightArm);

  const talkOpen = talking ? Math.abs(Math.sin(frame * 0.55)) : 0;
  const heartFill = interpolateColors(heartDrain, [0, 1], [RED, "#9a9a9a"]);
  const heartPulse = 1 + Math.sin(frame * 0.25) * 0.06 * (1 - heartDrain);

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
      {ghost ? (
        <path
          d={`M -44 -100 Q -48 -40 ${-8 + Math.sin(frame * 0.15) * 14} 0 Q ${4 + Math.sin(frame * 0.15 + 1) * 10} -34 16 -26 Q 44 -56 44 -100 Z`}
          fill={shirt}
        />
      ) : (
        legs.map((d, i) => <path key={i} d={d} />)
      )}

      <g transform={`translate(0 ${bob})`}>
        {!crossedArms && (
          <>
            <path d={`M ${L.sx} ${L.sy} L ${L.hx} ${L.hy}`} />
            <path d={`M ${R.sx} ${R.sy} L ${R.hx} ${R.hy}`} />
          </>
        )}

        <rect x={-48} y={-218} width={96} height={125} rx={6} fill={shirt} />
        {outfit === "labcoat" ? (
          <>
            <rect x={-48} y={-218} width={96} height={125} rx={6} fill={WHITE} />
            <path d="M -18 -218 L 0 -178 L 18 -218 Z" fill={shirt} />
            <path d="M 0 -178 L 0 -93 M -18 -218 L -8 -165 M 18 -218 L 8 -165" strokeWidth={4 / scale} />
            <rect x={-40} y={-160} width={24} height={20} rx={3} fill={WHITE} strokeWidth={3 / scale} />
            <path d="M -34 -164 L -34 -150 M -26 -166 L -26 -150" stroke="#1f63c6" strokeWidth={4 / scale} />
          </>
        ) : outfit === "gown" ? (
          <>
            <path d="M -18 -218 Q 0 -200 18 -218" strokeWidth={4 / scale} />
            {[[-26, -180], [8, -196], [24, -150], [-12, -140], [-30, -118], [14, -112]].map(([dx, dy]) => (
              <circle key={`${dx}${dy}`} cx={dx} cy={dy} r={4} fill={WHITE} stroke="none" opacity={0.85} />
            ))}
          </>
        ) : outfit === "scrubs" ? (
          <>
            <path d="M -20 -218 L 0 -186 L 20 -218" strokeWidth={4 / scale} />
            <rect x={14} y={-178} width={24} height={20} rx={3} strokeWidth={3 / scale} />
          </>
        ) : outfit === "shirt" ? (
          <path d="M -16 -218 L 0 -202 L 16 -218 M 0 -202 L 0 -180" />
        ) : (
          <>
            <path d="M -18 -218 L 0 -170 L 18 -218 Z" fill={WHITE} />
            <path d="M 0 -208 L -8 -194 L 0 -150 L 8 -194 Z" fill={tie} strokeWidth={3 / scale} />
            <path d="M -18 -218 L -6 -160 M 18 -218 L 6 -160" strokeWidth={4 / scale} />
            <circle cx={0} cy={-130} r={3.5} fill={INK} stroke="none" />
            <circle cx={0} cy={-112} r={3.5} fill={INK} stroke="none" />
          </>
        )}

        {heart > 0 && (
          <g transform={`translate(-22 -150) scale(${heart * heartPulse * 0.8})`}>
            <circle r={34} fill={heartFill} stroke="none" opacity={0.25 * (1 - heartDrain)} />
            <path d={HEART} fill={heartFill} strokeWidth={4 / scale} />
          </g>
        )}

        {crossedArms && <path d="M -46 -190 L -70 -165 L 40 -150 M 46 -190 L 70 -165 L -40 -145" />}

        <path d="M 0 -222 L 0 -218" />
        {hair === "long" && <path d="M -50 -272 Q -56 -334 0 -336 Q 56 -334 50 -272 L 60 -196 Q 30 -186 0 -200 Q -30 -186 -60 -196 Z" fill={hairColor} />}
        {hair === "bun" && <circle cx={0} cy={-330} r={24} fill={hairColor} />}
        <circle cx={0} cy={-270} r={48} fill={face} />
        {hair !== "none" && (
          <path d={`M -48 -272 Q -52 -326 0 -326 Q 52 -326 48 -272 Q ${22 * facing + 10} -306 ${-6 * facing} -300 Q ${-30 * facing} -300 -48 -272 Z`} fill={hairColor} />
        )}

        {shades ? (
          <>
            <rect x={-34 + es} y={-288} width={28} height={18} rx={5} fill={INK} />
            <rect x={6 + es} y={-288} width={28} height={18} rx={5} fill={INK} />
            <path d={`M ${-6 + es} -282 L ${6 + es} -282`} />
          </>
        ) : (
          [-16 + es, 16 + es].map((ex) =>
            expression === "asleep" ? (
              <path key={ex} d={`M ${ex - 8} -280 Q ${ex} -272 ${ex + 8} -280`} />
            ) : expression === "blissful" ? (
              <path key={ex} d={`M ${ex - 8} -276 Q ${ex} -286 ${ex + 8} -276`} />
            ) : blinking ? (
              <path key={ex} d={`M ${ex - 7} -278 L ${ex + 7} -278`} />
            ) : (
              <circle key={ex} cx={ex} cy={-278} r={eyeR} fill={INK} stroke="none" />
            ),
          )
        )}
        {glasses && !shades && (
          <>
            <circle cx={-16 + es} cy={-278} r={14} strokeWidth={4 / scale} />
            <circle cx={16 + es} cy={-278} r={14} strokeWidth={4 / scale} />
            <path d={`M ${-2 + es} -279 L ${2 + es} -279`} strokeWidth={4 / scale} />
          </>
        )}
        {expression === "angry" && (
          <path d={`M ${-30 + es} -300 L ${-8 + es} -290 M ${30 + es} -300 L ${8 + es} -290`} />
        )}
        {(expression === "sad" || expression === "worried") && (
          <path d={`M ${-28 + es} -292 L ${-8 + es} -300 M ${28 + es} -292 L ${8 + es} -300`} />
        )}
        {talking ? (
          <ellipse cx={es} cy={-248} rx={12} ry={3 + talkOpen * 9} fill={INK} stroke="none" />
        ) : expression === "shock" ? (
          <ellipse cx={es} cy={-245} rx={10} ry={14} fill={INK} stroke="none" />
        ) : expression === "grin" ? (
          <path d={`M ${-24 + es} -256 Q ${es} -222 ${24 + es} -256 Z`} fill={INK} />
        ) : (
          <path d={MOUTHS[expression]} transform={`translate(${es} 0)`} />
        )}
        {monocle && (
          <>
            <circle cx={16 + es} cy={-278} r={15} stroke={GOLD} strokeWidth={4} />
            <path d={`M ${31 + es} -278 Q 46 -240 30 -215`} stroke={GOLD} strokeWidth={2.5} />
          </>
        )}
        {earpiece && (
          <>
            <circle cx={-47} cy={-266} r={7} fill={INK} stroke="none" />
            <path d="M -47 -259 Q -60 -238 -40 -222" strokeWidth={2.5} />
          </>
        )}

        {hat === "cap" && (
          <>
            <path d="M -47 -284 Q -46 -338 0 -340 Q 46 -338 47 -284 Z" fill={hatColor} />
            <path
              d={`M ${20 * facing} -288 L ${95 * facing} -284 Q ${98 * facing} -276 ${88 * facing} -274 L ${20 * facing} -278 Z`}
              fill={hatColor}
            />
          </>
        )}
        {mask && (
          <>
            <path d="M -47 -268 L -34 -262 M 47 -268 L 34 -262" strokeWidth={3 / scale} />
            <rect x={-36 + es} y={-266} width={72} height={40} rx={12} fill="#cfeff0" strokeWidth={4 / scale} />
            <path d={`M ${-24 + es} -252 L ${24 + es} -252 M ${-24 + es} -240 L ${24 + es} -240`} strokeWidth={2.5 / scale} />
          </>
        )}
        {hat === "surgical" && <path d="M -49 -282 Q -52 -334 0 -336 Q 52 -334 49 -282 Q 0 -296 -49 -282 Z" fill={hatColor} />}
        {hat === "tophat" && (
          <>
            <rect x={-36} y={-410} width={72} height={100} fill={INK} />
            <rect x={-36} y={-335} width={72} height={14} fill={RED} stroke="none" />
            <path d="M -62 -312 L 62 -312" strokeWidth={12} />
          </>
        )}

        {rightItem && <g transform={`translate(${R.hx} ${R.hy})`}>{rightItem}</g>}
        {leftItem && <g transform={`translate(${L.hx} ${L.hy})`}>{leftItem}</g>}
      </g>
    </g>
  );
};

// ---- Recurring cast ----

type CastProps = Omit<FigureProps, "shirt" | "hat" | "hatColor" | "outfit">;

// The viewer / narrator: blue cap and blue shirt
export const Everyman: React.FC<CastProps> = (p) => (
  <Figure shirt={BLUE} hat="cap" hatColor={BLUE} {...p} />
);

// Gold suit, top hat, monocle and the empathy heart on the chest
export const Billionaire: React.FC<CastProps> = ({ heart = 1, ...p }) => (
  <Figure shirt={GOLD} outfit="suit" tie={RED} hat="tophat" monocle heart={heart} expression="smug" {...p} />
);

// Staff whose full-time job is converting "no" into "yes"
export const YesMan: React.FC<CastProps & { readonly suit?: string }> = ({ suit = SUIT_GREY, ...p }) => (
  <Figure shirt={suit} outfit="suit" tie="#2b2b2b" earpiece expression="grin" {...p} />
);

export const Bouncer: React.FC<CastProps> = (p) => (
  <Figure shirt={INK} outfit="suit" tie={INK} shades crossedArms {...p} />
);

// Researcher in a lab coat with round glasses (name tags are added per scene)
export const Scientist: React.FC<CastProps & { readonly shirt?: string }> = ({ shirt = "#7b4bd6", ...p }) => (
  <Figure shirt={shirt} outfit="labcoat" glasses expression="happy" {...p} />
);
