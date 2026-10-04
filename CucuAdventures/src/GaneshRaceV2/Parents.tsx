import React from "react";
import { Eye, Limb } from "./shapes";
import { C, OUT, Pt, mix, ink } from "./theme";

const lerpPt = (a: Pt, b: Pt, u: number): Pt => [
  mix(a[0], b[0], u),
  mix(a[1], b[1], u),
];

// Bent arm from shoulder to hand; `out` pushes the elbow sideways
const Arm: React.FC<{
  readonly from: Pt;
  readonly to: Pt;
  readonly out: number;
  readonly w: number;
  readonly color: string;
  readonly bangle?: string;
}> = ({ from, to, out, w, color, bangle }) => {
  const elbow: Pt = [(from[0] + to[0]) / 2 + out, (from[1] + to[1]) / 2 + 14];
  return (
    <g>
      <Limb pts={[from, elbow, to]} w={w} color={color} />
      {bangle && (
        <ellipse
          cx={to[0] * 0.9 + elbow[0] * 0.1}
          cy={to[1] * 0.9 + elbow[1] * 0.1}
          rx={w * 0.55}
          ry={w * 0.25}
          fill={bangle}
          stroke={ink(bangle)}
          strokeWidth={3}
        />
      )}
      <circle
        cx={to[0]}
        cy={to[1]}
        r={w * 0.62}
        fill={color}
        stroke={ink(color)}
        strokeWidth={4.5}
      />
    </g>
  );
};

const Halo: React.FC<{
  readonly y: number;
  readonly r: number;
  readonly t: number;
}> = ({ y, r, t }) => (
  <g>
    <circle
      cx={0}
      cy={y}
      r={r * 1.35}
      fill="url(#aura)"
      opacity={0.75 + Math.sin(t * 2) * 0.1}
    />
    <circle
      cx={0}
      cy={y}
      r={r}
      fill="none"
      stroke={C.gold}
      strokeWidth={7}
      opacity={0.9}
    />
  </g>
);

// Shiva ji seated on the lotus. Origin = centre of the seat under him.
export const Shiva: React.FC<{
  readonly t: number;
  readonly bless: number;
  readonly open: number;
  readonly happy?: boolean;
  readonly halo?: boolean;
}> = ({ t, bless, open, happy = true, halo = true }) => {
  const br = Math.sin(t * 2.2) * 2;
  const blessHand = lerpPt([78, -66], [104, -212], bless);
  return (
    <g>
      {halo && <Halo y={-262} r={100} t={t} />}
      {/* Trishul with damaru, standing beside him */}
      <g transform="translate(-150 0)">
        <Limb
          pts={[
            [0, 16],
            [0, -360],
          ]}
          w={9}
          color="#9a6a3c"
        />
        <path
          d="M-40 -372 Q-44 -330 0 -330 Q44 -330 40 -372 M0 -330 L0 -392"
          stroke={ink("#e3e7ef")}
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-40 -372 Q-44 -330 0 -330 Q44 -330 40 -372 M0 -330 L0 -392"
          stroke="#e3e7ef"
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
        {[-40, 0, 40].map((x) => (
          <path
            key={x}
            d={`M${x - 8} ${x === 0 ? -390 : -370} L${x} ${x === 0 ? -414 : -394} L${x + 8} ${x === 0 ? -390 : -370}Z`}
            fill="#e3e7ef"
            stroke={ink("#e3e7ef")}
            strokeWidth={4}
            strokeLinejoin="round"
          />
        ))}
        <g transform={`translate(0 -300) rotate(${Math.sin(t * 3) * 14})`}>
          <path d="M0 0 L10 34" stroke="#c0392b" strokeWidth={4} />
          <g transform="translate(12 48) rotate(90)">
            <path
              d="M-20 -14 L20 14 L20 -14 L-20 14Z"
              fill="#c68a57"
              stroke={ink("#c68a57")}
              strokeWidth={4}
              strokeLinejoin="round"
            />
          </g>
        </g>
      </g>
      {/* Hair locks falling behind the shoulders */}
      <ellipse
        cx={0}
        cy={-268}
        rx={64}
        ry={62}
        fill={C.hair}
        stroke={ink(C.hair)}
        strokeWidth={4}
      />
      <path
        d="M-50 -280 C-100 -250 -100 -170 -78 -130 L-48 -150 Z"
        fill={C.hair}
        stroke={ink(C.hair)}
        strokeWidth={4}
      />
      <path
        d="M50 -280 C100 -250 100 -170 78 -130 L48 -150 Z"
        fill={C.hair}
        stroke={ink(C.hair)}
        strokeWidth={4}
      />
      {/* Crossed legs in tiger skin */}
      <ellipse
        cx={0}
        cy={-30}
        rx={122}
        ry={42}
        fill="#f59b2f"
        stroke={ink("#f59b2f")}
        strokeWidth={5}
      />
      {[-80, -44, 12, 52, 88].map((x, i) => (
        <path
          key={x}
          d={`M${x} ${-58 + (i % 2) * 6} q${8} 14 ${-2} 28`}
          stroke="#5a2d0c"
          strokeWidth={7}
          strokeLinecap="round"
          fill="none"
        />
      ))}
      <ellipse
        cx={-42}
        cy={-44}
        rx={24}
        ry={12}
        fill={C.shivaSkin}
        stroke={ink(C.shivaSkin)}
        strokeWidth={4}
      />
      <ellipse
        cx={46}
        cy={-40}
        rx={24}
        ry={12}
        fill={C.shivaSkin}
        stroke={ink(C.shivaSkin)}
        strokeWidth={4}
      />
      {/* Torso */}
      <g transform={`translate(0 ${br})`}>
        <path
          d="M-64 -58 C-74 -120 -74 -170 -58 -198 L58 -198 C74 -170 74 -120 64 -58 Z"
          fill={C.shivaSkin}
          stroke={ink(C.shivaSkin)}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path
          d="M-30 -150 Q0 -138 30 -150"
          stroke={C.shivaShade}
          strokeWidth={4}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-44 -196 Q10 -120 52 -64"
          stroke="#fff7df"
          strokeWidth={4}
          fill="none"
        />
        {/* Rudraksha mala */}
        {new Array(13).fill(true).map((_, i) => {
          const u = i / 12;
          const x = -44 + 88 * u;
          const y = -192 + Math.sin(u * Math.PI) * 70;
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={6.5}
              fill="#8a4a24"
              stroke={ink("#8a4a24")}
              strokeWidth={2}
            />
          );
        })}
        {/* Arms */}
        <Arm
          from={[-56, -186]}
          to={[-80, -66]}
          out={-30}
          w={30}
          color={C.shivaSkin}
          bangle="#8a4a24"
        />
        <Arm
          from={[56, -186]}
          to={blessHand}
          out={34}
          w={30}
          color={C.shivaSkin}
          bangle="#8a4a24"
        />
        {bless > 0.5 && (
          <path
            d={`M${blessHand[0] - 12} ${blessHand[1] - 14} L${blessHand[0] - 12} ${blessHand[1] - 34} M${blessHand[0] - 2} ${blessHand[1] - 18} L${blessHand[0] - 2} ${blessHand[1] - 40} M${blessHand[0] + 8} ${blessHand[1] - 16} L${blessHand[0] + 8} ${blessHand[1] - 36}`}
            stroke={ink(C.shivaSkin)}
            strokeWidth={13}
            strokeLinecap="round"
          />
        )}
        {bless > 0.5 && (
          <path
            d={`M${blessHand[0] - 12} ${blessHand[1] - 14} L${blessHand[0] - 12} ${blessHand[1] - 34} M${blessHand[0] - 2} ${blessHand[1] - 18} L${blessHand[0] - 2} ${blessHand[1] - 40} M${blessHand[0] + 8} ${blessHand[1] - 16} L${blessHand[0] + 8} ${blessHand[1] - 36}`}
            stroke={C.shivaSkin}
            strokeWidth={6}
            strokeLinecap="round"
          />
        )}
        <ellipse cx={0} cy={-203} rx={58} ry={15} fill={C.shivaSkin} />
        {/* Snake friend around the neck */}
        <path
          d="M-50 -204 Q0 -178 50 -204"
          stroke={ink("#43b35d")}
          strokeWidth={22}
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M-50 -204 Q0 -178 50 -204"
          stroke="#43b35d"
          strokeWidth={13}
          fill="none"
          strokeLinecap="round"
        />
        <g transform={`translate(64 -222) rotate(${Math.sin(t * 2.4) * 6})`}>
          <path
            d="M-14 16 Q-6 -6 0 -16"
            stroke={ink("#43b35d")}
            strokeWidth={20}
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M-14 16 Q-6 -6 0 -16"
            stroke="#43b35d"
            strokeWidth={11}
            fill="none"
            strokeLinecap="round"
          />
          <ellipse
            cx={2}
            cy={-26}
            rx={20}
            ry={16}
            fill="#43b35d"
            stroke={ink("#43b35d")}
            strokeWidth={4.5}
          />
          <circle cx={-5} cy={-29} r={3.5} fill={OUT} />
          <circle cx={9} cy={-29} r={3.5} fill={OUT} />
          <path
            d="M-4 -20 Q2 -16 8 -20"
            stroke={OUT}
            strokeWidth={2.5}
            fill="none"
          />
        </g>
        {/* Head */}
        <g transform="translate(0 -262)">
          <ellipse
            cx={-56}
            cy={6}
            rx={11}
            ry={16}
            fill={C.shivaSkin}
            stroke={ink(C.shivaSkin)}
            strokeWidth={4}
          />
          <ellipse
            cx={56}
            cy={6}
            rx={11}
            ry={16}
            fill={C.shivaSkin}
            stroke={ink(C.shivaSkin)}
            strokeWidth={4}
          />
          <circle
            cx={-58}
            cy={26}
            r={8}
            fill="none"
            stroke={C.gold}
            strokeWidth={4}
          />
          <circle
            cx={58}
            cy={26}
            r={8}
            fill="none"
            stroke={C.gold}
            strokeWidth={4}
          />
          <circle
            r={58}
            fill={C.shivaSkin}
            stroke={ink(C.shivaSkin)}
            strokeWidth={5}
          />
          {/* Tripundra + third eye */}
          {[-30, -22, -14].map((y) => (
            <path
              key={y}
              d={`M-30 ${y} Q0 ${y - 6} 30 ${y}`}
              stroke="#fdfaf0"
              strokeWidth={4}
              strokeLinecap="round"
              fill="none"
            />
          ))}
          <ellipse cx={0} cy={-22} rx={3.5} ry={7} fill="#d62839" />
          <Eye x={-22} y={2} r={11} open={open} happy={happy} />
          <Eye x={22} y={2} r={11} open={open} happy={happy} />
          <circle cx={-36} cy={20} r={9} fill="#ff9ec4" opacity={0.55} />
          <circle cx={36} cy={20} r={9} fill="#ff9ec4" opacity={0.55} />
          <path
            d="M-2 10 Q2 16 -2 20"
            stroke={C.shivaShade}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-16 30 Q0 42 16 30"
            stroke={OUT}
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
          />
          {/* Hair and jata bun */}
          <path
            d="M-60 -2 C-64 -64 64 -64 60 -2 C52 -34 24 -44 0 -44 C-24 -44 -52 -34 -60 -2Z"
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={4}
          />
          <circle
            cx={0}
            cy={-70}
            r={34}
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={4}
          />
          <circle
            cx={0}
            cy={-104}
            r={24}
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={4}
          />
          <path
            d="M-30 -60 Q0 -48 30 -60"
            stroke="#8a4a24"
            strokeWidth={7}
            fill="none"
            strokeLinecap="round"
          />
          {/* Crescent moon */}
          <path
            d="M22 -112 A22 22 0 1 0 42 -78 A16 16 0 1 1 22 -112Z"
            fill="#fff8d6"
            stroke={ink("#fff8d6")}
            strokeWidth={3.5}
          />
          {/* Little Ganga fountain from the bun */}
          {new Array(8).fill(true).map((_, i) => {
            const p = (((t * 0.9 + i / 8) % 1) + 1) % 1;
            return (
              <circle
                key={i}
                cx={-6 - p * 50}
                cy={-128 - 40 * p + 70 * p * p}
                r={5 - p * 2}
                fill="#8fd8ff"
                opacity={1 - p * 0.7}
              />
            );
          })}
        </g>
      </g>
    </g>
  );
};

export type ParvatiPose = {
  readonly present: number;
  readonly heart: number;
  readonly bless: number;
};

// Maa Parvati seated on the lotus. Origin = centre of the seat under her.
export const Parvati: React.FC<{
  readonly t: number;
  readonly pose: ParvatiPose;
  readonly open: number;
  readonly look?: Pt;
  readonly happy?: boolean;
  readonly halo?: boolean;
}> = ({ t, pose, open, look = [0, 0], happy = false, halo = true }) => {
  const br = Math.sin(t * 2.2 + 1) * 2;
  // Left hand (toward Shiva) presents the mango; right hand rests, later blesses
  let lh: Pt = lerpPt([-46, -62], [-96, -262], pose.present);
  let rh: Pt = [44, -62];
  lh = lerpPt(lh, [-16, -150], pose.heart);
  rh = lerpPt(rh, [16, -150], pose.heart);
  rh = lerpPt(rh, [92, -200], pose.bless);
  return (
    <g>
      {halo && <Halo y={-236} r={92} t={t + 1} />}
      {/* Long hair behind */}
      <path
        d="M-52 -250 C-84 -200 -80 -140 -60 -110 L60 -110 C80 -140 84 -200 52 -250Z"
        fill={C.hair}
        stroke={ink(C.hair)}
        strokeWidth={4}
      />
      {/* Saree lap with gold border */}
      <ellipse
        cx={0}
        cy={-30}
        rx={108}
        ry={40}
        fill={C.red}
        stroke={ink(C.red)}
        strokeWidth={5}
      />
      <path
        d="M-104 -20 Q0 20 104 -20"
        stroke={C.gold}
        strokeWidth={8}
        fill="none"
        strokeLinecap="round"
      />
      <g transform={`translate(0 ${br})`}>
        {/* Torso */}
        <path
          d="M-58 -58 C-66 -110 -60 -160 -44 -184 L44 -184 C60 -160 66 -110 58 -58 Z"
          fill={C.red}
          stroke={ink(C.red)}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        {/* Pallu across the chest */}
        <path
          d="M-46 -182 L-18 -184 L60 -70 L34 -58Z"
          fill="#ff6384"
          stroke={ink("#ff6384")}
          strokeWidth={4}
          strokeLinejoin="round"
        />
        <path d="M-18 -184 L60 -70" stroke={C.gold} strokeWidth={5} />
        {/* Necklace */}
        <path
          d="M-30 -182 Q0 -150 30 -182"
          stroke={C.gold}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
        />
        <circle
          cx={0}
          cy={-160}
          r={8}
          fill={C.red}
          stroke={C.gold}
          strokeWidth={4}
        />
        <Arm
          from={[-44, -174]}
          to={lh}
          out={-26}
          w={24}
          color={C.parvatiSkin}
          bangle={C.gold}
        />
        <Arm
          from={[44, -174]}
          to={rh}
          out={26}
          w={24}
          color={C.parvatiSkin}
          bangle={C.gold}
        />
        {/* Head */}
        <g transform="translate(0 -236)">
          <rect x={-14} y={30} width={28} height={30} fill={C.parvatiSkin} />
          <circle
            r={52}
            fill={C.parvatiSkin}
            stroke={ink(C.parvatiSkin)}
            strokeWidth={5}
          />
          <circle
            cx={-52}
            cy={24}
            r={9}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={3}
          />
          <circle
            cx={52}
            cy={24}
            r={9}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={3}
          />
          <Eye x={-20} y={2} r={11} open={open} look={look} happy={happy} />
          <Eye x={20} y={2} r={11} open={open} look={look} happy={happy} />
          {!happy && open > 0.3 && (
            <path
              d="M-31 -10 l-6 -6 M-27 -13 l-3 -8 M31 -10 l6 -6 M27 -13 l3 -8"
              stroke={OUT}
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}
          <circle cx={0} cy={-20} r={5} fill="#d62839" />
          <circle cx={-34} cy={20} r={9} fill="#ff9eb0" opacity={0.6} />
          <circle cx={34} cy={20} r={9} fill="#ff9eb0" opacity={0.6} />
          <path
            d="M-2 8 Q2 14 -2 18"
            stroke={C.parvatiShade}
            strokeWidth={4}
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M-14 28 Q0 40 14 28"
            stroke={OUT}
            strokeWidth={5}
            strokeLinecap="round"
            fill="none"
          />
          {/* Hair with centre parting and sindoor */}
          <path
            d="M-54 6 C-60 -56 60 -56 54 6 C48 -24 20 -38 0 -36 C-20 -38 -48 -24 -54 6Z"
            fill={C.hair}
            stroke={ink(C.hair)}
            strokeWidth={4}
          />
          <path
            d="M0 -36 L0 -48"
            stroke="#d62839"
            strokeWidth={4}
            strokeLinecap="round"
          />
          {/* Crown */}
          <path
            d="M-40 -40 L-44 -78 L-22 -66 L0 -96 L22 -66 L44 -78 L40 -40 Q0 -52 -40 -40Z"
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={4.5}
            strokeLinejoin="round"
          />
          <circle
            cx={0}
            cy={-58}
            r={8}
            fill={C.red}
            stroke={ink(C.red)}
            strokeWidth={3}
          />
          <circle
            cx={0}
            cy={-98}
            r={6}
            fill={C.gold}
            stroke={ink(C.gold)}
            strokeWidth={3}
          />
        </g>
      </g>
      {pose.present > 0.2 && (
        <circle
          cx={lh[0]}
          cy={lh[1] + br}
          r={20}
          fill="url(#mangoGlow)"
          opacity={pose.present * (0.6 + Math.sin(t * 6) * 0.2)}
        />
      )}
    </g>
  );
};
