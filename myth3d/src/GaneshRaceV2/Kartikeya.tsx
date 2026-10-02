import React from "react";
import { Eye, Limb } from "./shapes";
import { C, OUT, Pt, mix, ink } from "./theme";

export interface RiderPose {
  readonly fan: number; // 1 = tail fanned open, 0 = folded for flight
  readonly wing: number; // wing angle in degrees (negative = up)
  readonly tuck: number; // 1 = legs tucked up (flying)
  readonly hand: Pt; // Kartikeya's free hand
  readonly look: Pt;
  readonly open: number;
  readonly wide?: number;
  readonly mouth: "smile" | "big" | "o";
  readonly birdOpen: number;
}

const TAIL_N = 11;

// Kartikeya riding his peacock, side view facing +x. Origin = the peacock's feet.
export const Kartikeya: React.FC<{
  readonly t: number;
  readonly pose: RiderPose;
}> = ({ t, pose }) => {
  const { fan } = pose;
  const shimmer = Math.sin(t * 3) * 2;
  const legEnd = (x: number): Pt => [
    mix(x, x - 26, pose.tuck),
    mix(0, -46, pose.tuck),
  ];
  return (
    <g>
      {/* Tail: a big open fan when standing, a long train when flying */}
      <g transform="translate(-58 -98)">
        {fan > 0.05 && (
          <path
            d="M0 0 L-180 -40 A184 184 0 0 1 40 -182 Z"
            fill="#2f9e5a"
            stroke={ink("#2f9e5a")}
            strokeWidth={5}
            strokeLinejoin="round"
            opacity={fan}
            transform={`scale(${0.4 + fan * 0.6})`}
          />
        )}
        {new Array(TAIL_N).fill(true).map((_, i) => {
          const u = i / (TAIL_N - 1);
          const a =
            ((mix(186 + u * 10, 172 + u * 118, fan) + shimmer) * Math.PI) / 180;
          const len = mix(210 - Math.abs(u - 0.5) * 30, 200, fan);
          const ex = Math.cos(a) * len;
          const ey = Math.sin(a) * len;
          const rot = (a * 180) / Math.PI + 90;
          return (
            <g key={i}>
              <path
                d={`M0 0 L${ex * 0.85} ${ey * 0.85}`}
                stroke="#1f7a43"
                strokeWidth={5}
              />
              <g transform={`translate(${ex} ${ey}) rotate(${rot})`}>
                <ellipse
                  rx={19}
                  ry={33}
                  fill="#34b36b"
                  stroke={ink("#34b36b")}
                  strokeWidth={3.5}
                />
                <ellipse cy={-4} rx={12} ry={18} fill={C.gold} />
                <ellipse cy={-6} rx={7} ry={10} fill="#1b3fa0" />
              </g>
            </g>
          );
        })}
      </g>
      {/* Legs */}
      <Limb pts={[[-10, -62], legEnd(-8)]} w={7} color="#e0a030" o={3} />
      <Limb pts={[[14, -62], legEnd(16)]} w={7} color="#e0a030" o={3} />
      {pose.tuck < 0.5 && (
        <path
          d="M-20 0 L4 0 M4 0 L12 -2 M-2 0 L28 0 M28 0 L36 -2"
          stroke="#c98a1c"
          strokeWidth={5}
          strokeLinecap="round"
        />
      )}
      {/* Body */}
      <path
        d="M-78 -96 C-70 -150 6 -164 42 -124 C64 -94 44 -54 0 -52 C-44 -50 -84 -66 -78 -96Z"
        fill="#1f5fd6"
        stroke={ink("#1f5fd6")}
        strokeWidth={5}
      />
      <path
        d="M-40 -130 C-20 -144 12 -142 28 -124"
        stroke="#4d8bf5"
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
      {/* Neck and head */}
      <Limb
        pts={[
          [24, -116],
          [40, -168],
          [54, -206],
        ]}
        w={28}
        color="#1f6fe0"
      />
      <g transform="translate(58 -214)">
        {[
          [-10, -46],
          [0, -50],
          [10, -46],
        ].map(([x, y]) => (
          <g key={x}>
            <path d={`M-2 -18 L${x} ${y}`} stroke="#1f6fe0" strokeWidth={3} />
            <circle
              cx={x}
              cy={y}
              r={5}
              fill="#34b36b"
              stroke={ink("#34b36b")}
              strokeWidth={2}
            />
          </g>
        ))}
        <circle
          r={24}
          fill="#1f6fe0"
          stroke={ink("#1f6fe0")}
          strokeWidth={4.5}
        />
        <path
          d="M18 -4 L42 4 L18 10Z"
          fill="#f2b53a"
          stroke={ink("#f2b53a")}
          strokeWidth={3.5}
          strokeLinejoin="round"
        />
        <ellipse cx={6} cy={-4} rx={12} ry={10} fill="#ffffff" />
        <Eye x={8} y={-4} r={7} open={pose.birdOpen} look={[0.5, 0]} />
      </g>
      {/* Kartikeya on its back */}
      <g transform="translate(-20 -140)">
        {/* Spear (vel) in the back hand */}
        <Limb
          pts={[
            [14, 40],
            [14, -214],
          ]}
          w={7}
          color={C.goldDark}
          o={3.5}
        />
        <path
          d="M14 -262 C30 -240 28 -222 14 -212 C0 -222 -2 -240 14 -262Z"
          fill={C.gold}
          stroke={ink(C.gold)}
          strokeWidth={4}
        />
        {/* Leg astride */}
        <Limb
          pts={[
            [-6, -8],
            [26, 6],
          ]}
          w={26}
          color={C.red}
        />
        <Limb
          pts={[
            [26, 6],
            [20, 46],
          ]}
          w={17}
          color={C.kartikSkin}
        />
        <ellipse
          cx={26}
          cy={50}
          rx={14}
          ry={8}
          fill={C.kartikSkin}
          stroke={ink(C.kartikSkin)}
          strokeWidth={3.5}
        />
        {/* Torso */}
        <path
          d="M-30 -6 C-34 -46 -34 -74 -26 -96 L20 -96 C26 -74 26 -46 22 -6Z"
          fill={C.kartikSkin}
          stroke={ink(C.kartikSkin)}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <path
          d="M-32 -10 L24 -10 L22 6 L-30 6Z"
          fill={C.red}
          stroke={ink(C.red)}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path
          d="M-26 -94 L22 -30"
          stroke="#ffd23f"
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M-20 -94 Q-2 -74 16 -94"
          stroke={C.gold}
          strokeWidth={5}
          fill="none"
        />
        {/* Arm holding the spear */}
        <Limb
          pts={[
            [-16, -86],
            [4, -56],
            [14, -76],
          ]}
          w={16}
          color={C.kartikSkin}
        />
        <circle
          cx={14}
          cy={-78}
          r={10}
          fill={C.kartikSkin}
          stroke={ink(C.kartikSkin)}
          strokeWidth={3.5}
        />
        {/* Head */}
        <g transform="translate(-4 -134)">
          <rect x={-10} y={26} width={20} height={20} fill={C.kartikSkin} />
          <circle
            r={40}
            fill={C.kartikSkin}
            stroke={ink(C.kartikSkin)}
            strokeWidth={4.5}
          />
          <path
            d="M-42 4 C-48 -40 28 -58 40 -14 C30 -28 6 -32 -10 -30 C-26 -26 -36 -14 -42 4Z"
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={3.5}
          />
          <path
            d="M-40 0 C-50 20 -46 36 -36 44 L-30 20Z"
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={3}
          />
          <circle
            cx={-34}
            cy={16}
            r={6}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={2.5}
          />
          <Eye
            x={6}
            y={0}
            r={8.5}
            open={pose.open}
            look={pose.look}
            wide={pose.wide ?? 0}
          />
          <Eye
            x={26}
            y={0}
            r={8.5}
            open={pose.open}
            look={pose.look}
            wide={pose.wide ?? 0}
          />
          <circle cx={30} cy={16} r={7} fill="#ff9e8a" opacity={0.6} />
          <path
            d="M16 -16 L16 -26"
            stroke={C.red}
            strokeWidth={4}
            strokeLinecap="round"
          />
          {pose.mouth === "smile" && (
            <path
              d="M12 22 Q22 30 32 20"
              stroke={OUT}
              strokeWidth={4}
              fill="none"
              strokeLinecap="round"
            />
          )}
          {pose.mouth === "big" && (
            <path
              d="M10 20 Q22 40 34 18 Q22 24 10 20Z"
              fill="#c2334d"
              stroke={ink("#c2334d")}
              strokeWidth={3.5}
              strokeLinejoin="round"
            />
          )}
          {pose.mouth === "o" && (
            <ellipse
              cx={22}
              cy={24}
              rx={6}
              ry={8}
              fill="#c2334d"
              stroke={ink("#c2334d")}
              strokeWidth={3}
            />
          )}
          {/* Tall crown */}
          <path
            d="M-30 -30 L-26 -80 L-10 -64 L4 -98 L16 -64 L30 -78 L32 -26 Q0 -40 -30 -30Z"
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <circle
            cx={2}
            cy={-48}
            r={7}
            fill={C.red}
            stroke={ink(C.red)}
            strokeWidth={3}
          />
        </g>
        {/* Free arm (waves, points, holds on) */}
        <Limb
          pts={[
            [10, -86],
            [(10 + pose.hand[0]) / 2 + 14, (-86 + pose.hand[1]) / 2 + 12],
            pose.hand,
          ]}
          w={16}
          color={C.kartikSkin}
        />
        <circle
          cx={pose.hand[0]}
          cy={pose.hand[1]}
          r={11}
          fill={C.kartikSkin}
          stroke={ink(C.kartikSkin)}
          strokeWidth={3.5}
        />
      </g>
      {/* Wing on the near side, drawn over the rider's leg */}
      <g transform={`translate(-6 -112) rotate(${pose.wing})`}>
        <path
          d="M0 0 C-30 -18 -84 -12 -116 18 L-98 20 L-104 34 L-84 30 L-88 46 L-64 36 C-40 30 -14 18 0 0Z"
          fill="#169c93"
          stroke={ink("#169c93")}
          strokeWidth={4.5}
          strokeLinejoin="round"
        />
        <path
          d="M-20 4 C-44 0 -70 8 -90 22"
          stroke="#5fd3c8"
          strokeWidth={5}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    </g>
  );
};
