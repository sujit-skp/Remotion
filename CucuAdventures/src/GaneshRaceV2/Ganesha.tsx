import React from "react";
import { Eye, Limb, MangoArt } from "./shapes";
import { C, OUT, Pt, ink } from "./theme";

export interface GaneshaPose {
  readonly handL: Pt;
  readonly handR: Pt;
  readonly walk: number; // 0 = standing, 1 = running
  readonly phase: number; // step cycle (radians)
  readonly look: Pt;
  readonly open: number; // eye openness (blink)
  readonly happyEyes?: boolean;
  readonly wideEyes?: number;
  readonly mouth: "smile" | "big" | "o";
  readonly tilt: number; // head tilt, degrees
  readonly hop: number; // px up
  readonly back?: boolean; // seen from behind
  readonly mango?: boolean;
  readonly mangoY?: number;
  readonly brow?: number; // 0 normal, 1 raised
}

export const HAND = {
  restL: [-72, -112] as Pt,
  restR: [72, -112] as Pt,
  upL: [-100, -262] as Pt,
  upR: [100, -262] as Pt,
  waveR: [104, -250] as Pt,
  scratchR: [70, -300] as Pt,
  bellyL: [-26, -128] as Pt,
  namasteL: [-9, -168] as Pt,
  namasteR: [9, -168] as Pt,
  holdL: [-46, -136] as Pt,
  holdR: [46, -136] as Pt,
  catchL: [-70, -300] as Pt,
  catchR: [70, -300] as Pt,
};

const Arm: React.FC<{ readonly side: number; readonly hand: Pt }> = ({
  side,
  hand,
}) => {
  const sh: Pt = [side * 52, -180];
  const elbow: Pt = [
    (sh[0] + hand[0]) / 2 + side * 22,
    (sh[1] + hand[1]) / 2 + 12,
  ];
  return (
    <g>
      <Limb pts={[sh, elbow, hand]} w={28} color={C.ganeshSkin} />
      <ellipse
        cx={hand[0] * 0.86 + elbow[0] * 0.14}
        cy={hand[1] * 0.86 + elbow[1] * 0.14}
        rx={15}
        ry={7}
        fill={C.gold}
        stroke={ink(C.gold)}
        strokeWidth={3}
      />
      <circle
        cx={hand[0]}
        cy={hand[1]}
        r={17}
        fill={C.ganeshSkin}
        stroke={ink(C.ganeshSkin)}
        strokeWidth={4.5}
      />
    </g>
  );
};

// Bal Ganesha, front view. Origin = between the feet. Trunk curls toward +x (he "faces" +x).
export const Ganesha: React.FC<{
  readonly t: number;
  readonly pose: GaneshaPose;
}> = ({ t, pose }) => {
  const { walk, phase } = pose;
  const bob = -Math.abs(Math.sin(phase)) * 12 * walk - pose.hop;
  const liftL = Math.max(0, Math.sin(phase)) * 26 * walk;
  const liftR = Math.max(0, -Math.sin(phase)) * 26 * walk;
  const strideL = Math.cos(phase) * 16 * walk;
  const footL: Pt = [-32 + strideL, -liftL - pose.hop * 0.4];
  const footR: Pt = [32 - strideL, -liftR - pose.hop * 0.4];
  const ear = Math.sin(t * 3.2) * 5 + walk * Math.sin(phase * 2) * 8;
  const sway = Math.sin(t * 2.3) * 5;
  const browY = -(pose.brow ?? 0) * 7;
  // Hands above the chin (waving, scratching, catching) or holding the mango are drawn over the head
  const raisedL = pose.handL[1] < -190 || !!pose.mango;
  const raisedR = pose.handR[1] < -190 || !!pose.mango;

  return (
    <g>
      {/* Legs and feet */}
      <Limb pts={[[-30, -72 + bob], footL]} w={34} color={C.ganeshSkin} />
      <Limb pts={[[30, -72 + bob], footR]} w={34} color={C.ganeshSkin} />
      <ellipse
        cx={footL[0] - 4}
        cy={footL[1] - 4}
        rx={24}
        ry={12}
        fill={C.ganeshSkin}
        stroke={ink(C.ganeshSkin)}
        strokeWidth={4.5}
      />
      <ellipse
        cx={footR[0] + 4}
        cy={footR[1] - 4}
        rx={24}
        ry={12}
        fill={C.ganeshSkin}
        stroke={ink(C.ganeshSkin)}
        strokeWidth={4.5}
      />

      <g transform={`translate(0 ${bob})`}>
        {/* Dhoti */}
        <path
          d="M-64 -120 C-72 -92 -62 -64 -46 -54 L-14 -60 L0 -78 L14 -60 L46 -54 C62 -64 72 -92 64 -120 Z"
          fill={C.yellow}
          stroke={ink(C.yellow)}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M-46 -58 L-14 -62 M14 -62 L46 -58"
          stroke={C.red}
          strokeWidth={6}
          strokeLinecap="round"
        />
        {pose.back ? (
          <>
            {/* Back view: round back, arms, head from behind */}
            <circle
              cx={0}
              cy={-140}
              r={64}
              fill={C.ganeshShade}
              stroke={ink(C.ganeshShade)}
              strokeWidth={5}
            />
            <Limb
              pts={[
                [-60, -106],
                [0, -94],
                [60, -106],
              ]}
              w={12}
              color={C.red}
            />
            <Arm side={-1} hand={pose.handL} />
            <Arm side={1} hand={pose.handR} />
            <g transform={`rotate(${pose.tilt} 0 -200)`}>
              <g transform={`rotate(${-ear} -40 -250)`}>
                <ellipse
                  cx={-66}
                  cy={-240}
                  rx={50}
                  ry={60}
                  fill={C.ganeshShade}
                  stroke={ink(C.ganeshShade)}
                  strokeWidth={5}
                  transform="rotate(-15 -66 -240)"
                />
              </g>
              <g transform={`rotate(${ear} 40 -250)`}>
                <ellipse
                  cx={66}
                  cy={-240}
                  rx={50}
                  ry={60}
                  fill={C.ganeshShade}
                  stroke={ink(C.ganeshShade)}
                  strokeWidth={5}
                  transform="rotate(15 66 -240)"
                />
              </g>
              <circle
                cx={0}
                cy={-240}
                r={62}
                fill={C.ganeshShade}
                stroke={ink(C.ganeshShade)}
                strokeWidth={5}
              />
              <path
                d="M-46 -284 L-50 -330 L-24 -318 L0 -352 L24 -318 L50 -330 L46 -284 Q0 -298 -46 -284Z"
                fill={C.goldDark}
                stroke={ink(C.goldDark)}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
            </g>
          </>
        ) : (
          <>
            {/* Belly */}
            <circle
              cx={0}
              cy={-140}
              r={64}
              fill={C.ganeshSkin}
              stroke={ink(C.ganeshSkin)}
              strokeWidth={5}
            />
            <ellipse
              cx={-14}
              cy={-152}
              rx={34}
              ry={28}
              fill="#ffc09a"
              opacity={0.7}
            />
            <path
              d="M-5 -124 Q0 -118 5 -124"
              stroke={C.ganeshShade}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
            <Limb
              pts={[
                [-60, -106],
                [0, -86],
                [60, -106],
              ]}
              w={12}
              color={C.red}
            />
            <Limb
              pts={[
                [-48, -192],
                [6, -150],
                [58, -110],
              ]}
              w={9}
              color="#ff6b3d"
              o={4}
            />
            {!raisedL && <Arm side={-1} hand={pose.handL} />}
            {!raisedR && <Arm side={1} hand={pose.handR} />}
            <Limb
              pts={[
                [-38, -194],
                [0, -174],
                [38, -194],
              ]}
              w={6}
              color={C.gold}
              o={3}
            />
            {/* Head */}
            <g transform={`rotate(${pose.tilt} 0 -200)`}>
              <g transform={`rotate(${-ear} -40 -250)`}>
                <ellipse
                  cx={-66}
                  cy={-240}
                  rx={50}
                  ry={60}
                  fill={C.ganeshSkin}
                  stroke={ink(C.ganeshSkin)}
                  strokeWidth={5}
                  transform="rotate(-15 -66 -240)"
                />
                <ellipse
                  cx={-64}
                  cy={-238}
                  rx={33}
                  ry={43}
                  fill={C.ganeshEar}
                  transform="rotate(-15 -64 -238)"
                />
              </g>
              <g transform={`rotate(${ear} 40 -250)`}>
                <ellipse
                  cx={66}
                  cy={-240}
                  rx={50}
                  ry={60}
                  fill={C.ganeshSkin}
                  stroke={ink(C.ganeshSkin)}
                  strokeWidth={5}
                  transform="rotate(15 66 -240)"
                />
                <ellipse
                  cx={64}
                  cy={-238}
                  rx={33}
                  ry={43}
                  fill={C.ganeshEar}
                  transform="rotate(15 64 -238)"
                />
              </g>
              <circle
                cx={0}
                cy={-240}
                r={62}
                fill={C.ganeshSkin}
                stroke={ink(C.ganeshSkin)}
                strokeWidth={5}
              />
              <circle cx={-40} cy={-212} r={11} fill="#ff8a80" opacity={0.55} />
              <circle cx={42} cy={-212} r={11} fill="#ff8a80" opacity={0.55} />
              {/* Tilak */}
              <path
                d="M-9 -276 Q0 -254 9 -276"
                stroke={C.red}
                strokeWidth={5}
                fill="none"
                strokeLinecap="round"
              />
              <circle cx={0} cy={-262} r={4} fill={C.red} />
              {/* Eyes and brows */}
              <Eye
                x={-25}
                y={-236}
                r={13}
                open={pose.open}
                look={pose.look}
                happy={pose.happyEyes}
                wide={pose.wideEyes ?? 0}
              />
              <Eye
                x={25}
                y={-236}
                r={13}
                open={pose.open}
                look={pose.look}
                happy={pose.happyEyes}
                wide={pose.wideEyes ?? 0}
              />
              <path
                d={`M-37 ${-258 + browY} Q-25 ${-266 + browY} -13 ${-258 + browY}`}
                stroke={OUT}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
              />
              <path
                d={`M13 ${-258 + browY} Q25 ${-266 + browY} 37 ${-258 + browY}`}
                stroke={OUT}
                strokeWidth={5}
                strokeLinecap="round"
                fill="none"
              />
              {/* Mouth, peeking out beside the trunk */}
              {pose.mouth === "smile" && (
                <path
                  d="M8 -200 Q22 -190 34 -204"
                  stroke={OUT}
                  strokeWidth={4.5}
                  fill="none"
                  strokeLinecap="round"
                />
              )}
              {pose.mouth === "big" && (
                <path
                  d="M6 -204 Q22 -176 38 -206 Q22 -198 6 -204Z"
                  fill="#c2334d"
                  stroke={ink("#c2334d")}
                  strokeWidth={4}
                  strokeLinejoin="round"
                />
              )}
              {pose.mouth === "o" && (
                <ellipse
                  cx={24}
                  cy={-198}
                  rx={7}
                  ry={9}
                  fill="#c2334d"
                  stroke={ink("#c2334d")}
                  strokeWidth={3.5}
                />
              )}
              {/* Tusks (the right one is broken — Ekadanta) */}
              <path
                d="M16 -212 Q24 -194 16 -182 Q10 -194 8 -210Z"
                fill="#fffdf2"
                stroke={ink("#fffdf2")}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              <path
                d="M-16 -212 Q-20 -202 -16 -196 Q-11 -202 -9 -210Z"
                fill="#fffdf2"
                stroke={ink("#fffdf2")}
                strokeWidth={3.5}
                strokeLinejoin="round"
              />
              {/* Trunk */}
              <Limb
                pts={[
                  [0, -226],
                  [-6, -200],
                  [-4, -180],
                ]}
                w={30}
                color={C.ganeshSkin}
              />
              <Limb
                pts={[
                  [-4, -182],
                  [-2 + sway * 0.3, -158],
                  [22 + sway, -160],
                ]}
                w={20}
                color={C.ganeshSkin}
              />
              <path
                d="M-10 -210 q7 3 12 0 M-11 -198 q7 3 12 0"
                stroke={C.ganeshShade}
                strokeWidth={3}
                fill="none"
                strokeLinecap="round"
              />
              {/* Crown */}
              <path
                d="M-46 -284 L-50 -330 L-24 -318 L0 -352 L24 -318 L50 -330 L46 -284 Q0 -298 -46 -284Z"
                fill={C.gold}
                stroke={ink(C.gold)}
                strokeWidth={4.5}
                strokeLinejoin="round"
              />
              <path
                d="M-40 -296 Q0 -306 40 -296"
                stroke={C.goldDark}
                strokeWidth={4}
                fill="none"
              />
              <circle
                cx={0}
                cy={-314}
                r={9}
                fill={C.red}
                stroke={ink(C.red)}
                strokeWidth={3}
              />
              <circle
                cx={0}
                cy={-356}
                r={7}
                fill={C.gold}
                stroke={ink(C.gold)}
                strokeWidth={3}
              />
            </g>
            {/* Raised arms and the mango go in front of the head */}
            {raisedL && <Arm side={-1} hand={pose.handL} />}
            {raisedR && <Arm side={1} hand={pose.handR} />}
            {pose.mango && (
              <g transform={`translate(0 ${pose.mangoY ?? -150}) scale(0.78)`}>
                <MangoArt glow={0.5} />
              </g>
            )}
            {pose.mango && (
              <>
                <circle
                  cx={pose.handL[0]}
                  cy={pose.handL[1]}
                  r={17}
                  fill={C.ganeshSkin}
                  stroke={ink(C.ganeshSkin)}
                  strokeWidth={4.5}
                />
                <circle
                  cx={pose.handR[0]}
                  cy={pose.handR[1]}
                  r={17}
                  fill={C.ganeshSkin}
                  stroke={ink(C.ganeshSkin)}
                  strokeWidth={4.5}
                />
              </>
            )}
          </>
        )}
      </g>
    </g>
  );
};

// Mushak, Ganesha's little mouse. Origin = feet. Faces +x.
export const Mouse: React.FC<{
  readonly t: number;
  readonly hop: number;
  readonly open: number;
}> = ({ t, hop, open }) => (
  <g transform={`translate(0 ${-hop})`}>
    <path
      d={`M-30 -16 Q-60 -10 -58 -40 Q-56 -${58 + Math.sin(t * 4) * 6} -40 -52`}
      stroke={ink("#ffb0c0")}
      strokeWidth={9}
      fill="none"
      strokeLinecap="round"
    />
    <path
      d={`M-30 -16 Q-60 -10 -58 -40 Q-56 -${58 + Math.sin(t * 4) * 6} -40 -52`}
      stroke="#ffb0c0"
      strokeWidth={4}
      fill="none"
      strokeLinecap="round"
    />
    <ellipse
      cx={0}
      cy={-26}
      rx={36}
      ry={27}
      fill="#a9a9c2"
      stroke={ink("#a9a9c2")}
      strokeWidth={4.5}
    />
    <ellipse cx={6} cy={-18} rx={20} ry={13} fill="#d6d6e6" />
    <circle
      cx={14}
      cy={-62}
      r={14}
      fill="#a9a9c2"
      stroke={ink("#a9a9c2")}
      strokeWidth={4}
    />
    <circle cx={14} cy={-62} r={8} fill="#ffb0c0" />
    <circle
      cx={38}
      cy={-60}
      r={14}
      fill="#a9a9c2"
      stroke={ink("#a9a9c2")}
      strokeWidth={4}
    />
    <circle cx={38} cy={-60} r={8} fill="#ffb0c0" />
    <circle
      cx={30}
      cy={-40}
      r={22}
      fill="#a9a9c2"
      stroke={ink("#a9a9c2")}
      strokeWidth={4.5}
    />
    <Eye x={34} y={-44} r={6.5} open={open} look={[0.4, 0]} />
    <circle
      cx={52}
      cy={-36}
      r={5}
      fill="#ff7b9c"
      stroke={ink("#ff7b9c")}
      strokeWidth={2}
    />
    <path
      d="M48 -32 l16 -2 M48 -30 l15 5"
      stroke={OUT}
      strokeWidth={2}
      strokeLinecap="round"
    />
    {/* A tiny laddoo */}
    <circle
      cx={30}
      cy={-16}
      r={10}
      fill="#ffb52e"
      stroke={ink("#ffb52e")}
      strokeWidth={3.5}
    />
    <ellipse cx={-10} cy={0} rx={10} ry={5} fill="#8f8fa8" />
    <ellipse cx={18} cy={0} rx={10} ry={5} fill="#8f8fa8" />
  </g>
);
