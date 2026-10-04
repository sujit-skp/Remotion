import React from "react";
import { blinkAt } from "./kit";

// Riya: front-facing girl with a maroon bob, yellow headband, pink tee and jeans.
// Local origin = between her feet; she is ~840 units tall. Thin dark outlines like the reference art.

const SKIN = "#f8caa6";
const SKIN_SHADE = "#e5a682";
const HAIR = "#5e1020";
const HAIR_HI = "#8a2340";
const TOP = "#ff4f8b";
const TOP_SHADE = "#e03674";
const JEANS = "#9cc8e3";
const JEANS_SHADE = "#7aaccc";
const INK = "#43262a";
const O = { stroke: INK, strokeWidth: 3.5, strokeLinejoin: "round" as const };

export type Face = "smile" | "surprise" | "joy" | "worried";

export interface RiyaProps {
  readonly t: number;
  readonly pose?: "stand" | "hold" | "reach" | "sit";
  readonly walk?: number;
  readonly moving?: boolean;
  readonly run?: boolean;
  readonly lean?: number;
  readonly tilt?: number;
  readonly lookX?: number;
  readonly lookY?: number;
  readonly face?: Face;
  readonly talk?: number;
  readonly pet?: number; // petting stroke phase for the sit pose
  readonly bundle?: React.ReactNode; // drawn at the chest in the hold pose (origin = cradle centre)
  readonly lap?: React.ReactNode; // drawn on the lap in the sit pose
}

const Arm: React.FC<{ readonly side: number; readonly a: number; readonly e: number }> = ({ side, a, e }) => (
  <g transform={`translate(${side * 84} -575) rotate(${-side * a})`}>
    <rect x={-18} y={0} width={36} height={120} rx={18} fill={SKIN} {...O} />
    <g transform={`translate(0 112) rotate(${-side * e})`}>
      <rect x={-17} y={-8} width={34} height={106} rx={17} fill={SKIN} {...O} />
      <ellipse cx={0} cy={106} rx={21} ry={23} fill={SKIN} {...O} />
    </g>
    <path d="M-27,-10 C-20,-22 20,-22 27,-10 L29,62 C10,68 -10,68 -29,62 Z" fill={TOP} {...O} />
  </g>
);

const Leg: React.FC<{ readonly side: number; readonly lift: number }> = ({ side, lift }) => (
  <g transform={`translate(${side * 36} ${-300 - lift})`}>
    <path d="M-34,0 L34,0 L30,272 L-28,272 Z" fill={JEANS} {...O} />
    <path d={`M${side * 10},40 L${side * 14},262`} stroke={JEANS_SHADE} strokeWidth={6} />
    <path d="M-36,266 C-38,246 28,246 36,266 C42,282 32,290 0,290 C-34,290 -42,282 -36,266 Z" fill="#ffffff" {...O} />
    <path d="M-38,278 C-20,286 20,286 40,278" stroke="#c9ced8" strokeWidth={5} fill="none" />
  </g>
);

const Head: React.FC<RiyaProps & { readonly blink: number }> = ({ blink, face = "smile", talk = 0, lookX = 0, lookY = 0 }) => {
  const turn = lookX * 7;
  const closed = face === "joy";
  const brow = face === "surprise" ? -10 : face === "worried" ? -4 : 0;
  return (
    <g>
      <path
        d="M-108,-40 C-118,-140 -60,-168 0,-168 C60,-168 118,-140 108,-40 C110,10 116,60 104,92 C70,104 -70,104 -104,92 C-116,60 -110,10 -108,-40 Z"
        fill={HAIR}
        {...O}
      />
      <ellipse cx={-80} cy={10} rx={14} ry={20} fill={SKIN} {...O} />
      <ellipse cx={80} cy={10} rx={14} ry={20} fill={SKIN} {...O} />
      <path d="M-80,-20 C-82,-80 -45,-100 0,-100 C45,-100 82,-80 80,-20 C78,30 50,85 0,92 C-50,85 -78,30 -80,-20 Z" fill={SKIN} {...O} />
      <g transform={`translate(${turn} 0)`}>
        <ellipse cx={-48} cy={40} rx={16} ry={9} fill="#ff8fa3" opacity={0.5} />
        <ellipse cx={48} cy={40} rx={16} ry={9} fill="#ff8fa3" opacity={0.5} />
        {[-33, 33].map((x) =>
          closed ? (
            <path key={x} d={`M${x - 20},6 Q${x},-14 ${x + 20},6`} stroke={INK} strokeWidth={6} strokeLinecap="round" fill="none" />
          ) : (
            <g key={x}>
              <g transform={`translate(${x} 2) scale(1 ${blink})`}>
                <ellipse rx={21} ry={face === "surprise" ? 28 : 25} fill="#ffffff" {...O} />
                <circle r={16} cx={lookX * 6} cy={lookY * 7 + 2} fill="#7a4421" />
                <circle r={11} cx={lookX * 6} cy={lookY * 7 + 5} fill="#a5622f" />
                <circle r={7.5} cx={lookX * 6} cy={lookY * 7 + 2} fill="#1b1012" />
                <circle r={5} cx={lookX * 6 - 5} cy={lookY * 7 - 5} fill="#ffffff" />
                <circle r={2.4} cx={lookX * 6 + 5} cy={lookY * 7 + 7} fill="#ffffff" />
              </g>
              <path
                d={`M${x - 23},-10 Q${x},${-31 + (1 - blink) * 20} ${x + 23},-10 M${x + Math.sign(x) * 21},-14 L${x + Math.sign(x) * 30},-21`}
                stroke={INK}
                strokeWidth={6}
                strokeLinecap="round"
                fill="none"
              />
            </g>
          ),
        )}
        <path d={`M-52,${-36 + brow} Q-35,${-50 + brow} -18,${-43 + brow} M52,${-36 + brow} Q35,${-50 + brow} 18,${-43 + brow}`} stroke={HAIR} strokeWidth={5} strokeLinecap="round" fill="none" />
        <path d="M-2,22 Q7,34 -4,38" stroke={SKIN_SHADE} strokeWidth={3.5} strokeLinecap="round" fill="none" />
        {face === "surprise" && talk < 0.05 ? (
          <ellipse cx={0} cy={62} rx={11} ry={14} fill="#7a2335" {...O} />
        ) : talk > 0.05 ? (
          <g>
            <path d={`M-21,54 Q0,58 21,54 Q15,${54 + 26 * talk} 0,${54 + 28 * talk} Q-15,${54 + 26 * talk} -21,54 Z`} fill="#7a2335" {...O} />
            <ellipse cx={0} cy={54 + 20 * talk} rx={9} ry={5 * talk} fill="#f28aa0" />
          </g>
        ) : (
          <path d={face === "worried" ? "M-16,62 Q0,56 16,62" : "M-24,54 Q0,74 24,54"} stroke="#8a2b40" strokeWidth={4.5} strokeLinecap="round" fill="none" />
        )}
      </g>
      {/* fringe, side locks, highlight, headband + flower */}
      <path
        d="M-86,-24 C-96,-96 -50,-114 0,-112 C50,-114 96,-96 86,-24 C80,-58 70,-72 56,-76 C46,-64 26,-62 16,-74 C6,-62 -20,-60 -30,-76 C-46,-68 -70,-62 -86,-24 Z"
        fill={HAIR}
        {...O}
      />
      <path d="M-86,-30 C-102,20 -102,70 -90,108 L-70,100 C-76,60 -76,10 -72,-20 Z" fill={HAIR} {...O} />
      <path d="M86,-30 C102,20 102,70 90,108 L70,100 C76,60 76,10 72,-20 Z" fill={HAIR} {...O} />
      <path d="M-62,-92 Q0,-112 62,-92" stroke={HAIR_HI} strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
      <path d="M-92,-62 Q0,-138 92,-62" stroke="#ffd23f" strokeWidth={15} strokeLinecap="round" fill="none" />
      <path d="M-92,-62 Q0,-138 92,-62" stroke="#e6a800" strokeWidth={4} strokeLinecap="round" fill="none" transform="translate(0 6)" opacity={0.5} />
      <g transform="translate(58 -100)">
        {[0, 72, 144, 216, 288].map((a) => (
          <circle key={a} cx={Math.sin((a * Math.PI) / 180) * 11} cy={-Math.cos((a * Math.PI) / 180) * 11} r={9} fill="#ffffff" stroke="#e7b9c8" strokeWidth={2} />
        ))}
        <circle r={6} fill="#ff4f8b" />
      </g>
    </g>
  );
};

export const Riya: React.FC<RiyaProps> = (props) => {
  const { t, pose = "stand", walk = 0, moving = false, run = false, lean = 0, tilt = 0, pet = 0, bundle, lap } = props;
  const blink = blinkAt(t, "riya");
  const amp = run ? 34 : 22;
  const liftL = moving ? Math.max(0, Math.sin(walk)) * amp : 0;
  const liftR = moving ? Math.max(0, -Math.sin(walk)) * amp : 0;
  const bob = moving ? -Math.abs(Math.cos(walk)) * (run ? 14 : 8) : Math.sin(t * 2.2) * 2;
  const swing = moving ? Math.sin(walk) * (run ? 16 : 9) : 0;
  const arms =
    pose === "hold"
      ? { l: [12, -115], r: [12, -115] }
      : pose === "reach"
        ? { l: [68 + Math.sin(t * 9) * 4, 14], r: [68 - Math.sin(t * 9) * 4, 14] }
        : pose === "sit"
          ? { l: [14, -100], r: [10, -62 + Math.sin(pet) * 14] }
          : { l: [8 + swing, -8], r: [8 - swing, -8] };
  const sit = pose === "sit";

  return (
    <g transform={`rotate(${lean}) translate(0 ${bob})`}>
      {sit ? null : (
        <>
          <ellipse cx={0} cy={-bob} rx={130} ry={18} fill="#000" opacity={0.15} />
          <Leg side={-1} lift={liftL} />
          <Leg side={1} lift={liftR} />
          <path d="M-74,-337 L74,-337 L76,-288 L-76,-288 Z" fill={JEANS} {...O} />
        </>
      )}
      <g transform="translate(0 68)">
      <path d="M-20,-640 L20,-640 L22,-585 L-22,-585 Z" fill={SKIN} {...O} />
      <path d="M-94,-588 C-60,-602 60,-602 94,-588 L84,-382 C40,-370 -40,-370 -84,-382 Z" fill={TOP} {...O} />
      <path d="M-30,-596 Q0,-572 30,-596" stroke={TOP_SHADE} strokeWidth={6} fill="none" />
      <path d="M60,-560 L72,-400" stroke={TOP_SHADE} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <path
        transform="translate(0 -500) scale(1.1)"
        d="M0,-26 L7,-8 L26,-8 L11,4 L17,23 L0,12 L-17,23 L-11,4 L-26,-8 L-7,-8 Z"
        fill="#fff3a6"
        stroke="#f2b705"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {pose === "hold" ? <g transform="translate(0 -500)">{bundle}</g> : null}
      {sit ? <path d="M-92,-394 L92,-394 C112,-394 118,-330 100,-318 L-100,-318 C-118,-330 -112,-394 -92,-394 Z" fill={JEANS} {...O} /> : null}
      {sit && lap ? <g transform="translate(0 -400)">{lap}</g> : null}
      <Arm side={-1} a={arms.l[0]} e={arms.l[1]} />
      <Arm side={1} a={arms.r[0]} e={arms.r[1]} />
      <g transform={`translate(0 -712) rotate(${tilt})`}>
        <Head {...props} blink={blink} />
      </g>
      </g>
    </g>
  );
};
