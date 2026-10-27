// The cast of "The Three Little Pigs and the Big Sneezy Wolf". Every character is drawn with its origin on the ground under
// its middle (Bumble: under his body while flying). `t` (seconds) drives the idle motion: blinks, breathing, wings.
// Front-facing characters show two eyes with the snout/nose centred; Tilly is side-on (one eye, head at the front).
// House rules: thin self-coloured outlines (ol), nothing covers the eyes (hat brims and goggles sit above them, glasses are clear).
import React from "react";
import { HideCtx } from "../GoldenGoose/hide";
import { Eye, Mouth, type Mood } from "../Pumpkin/cast";
import { G, P, type Pt, blend, blink, ink, ol } from "./theme";

export type { Mood };

const shadowEl = (rx: number, y = 2) => <ellipse cx={0} cy={y} rx={rx} ry={rx * 0.16} fill="#000" opacity={0.14} />;

// A little rounded trotter (two toes) at the end of a pig arm/leg
const Trotter: React.FC<{ y: number; r: number }> = ({ y, r }) => (
  <g transform={`translate(0 ${y})`}>
    <ellipse cx={0} cy={0} rx={r} ry={r * 0.9} fill={G.pig} {...ol(G.pig, 2)} />
    <path d={`M ${-r * 0.75} ${r * 0.25} Q 0 ${r * 1.15} ${r * 0.75} ${r * 0.25} Z`} fill={G.hoof} {...ol(G.hoof, 1.6)} />
    <path d={`M 0 ${r * 0.35} L 0 ${r * 0.85}`} stroke={ink(G.hoof)} strokeWidth={2} strokeLinecap="round" />
  </g>
);

// Things a character can hold (drawn upright in the hand)
export type Held = "kazoo" | "ruler" | "trowel" | "mug" | "tissues" | "bucket" | "brick" | "teacup" | "hanky" | "honeyjar" | "muffin" | null;
export const HeldItem: React.FC<{ item: Held; t?: number }> = ({ item, t = 0 }) => {
  switch (item) {
    case "kazoo":
      return (
        <g transform="rotate(-70)">
          <path d="M -6 -8 L 46 -12 L 58 -4 L 58 4 L 46 12 L -6 8 Z" fill={G.kazoo} {...ol(G.kazoo, 2)} />
          <circle cx={26} cy={-10} r={6} fill={G.straw} {...ol(G.straw, 1.6)} />
        </g>
      );
    case "ruler":
      return (
        <g transform="rotate(-20)">
          <rect x={-8} y={-70} width={16} height={92} rx={3} fill={G.ruler} {...ol(G.ruler, 2)} />
          {[-60, -48, -36, -24, -12, 0, 12].map((y) => <path key={y} d={`M -8 ${y} l 7 0`} stroke="#ffffff" strokeWidth={2} />)}
        </g>
      );
    case "trowel":
      return (
        <g transform="rotate(-30)">
          <rect x={-5} y={-8} width={10} height={26} rx={4} fill={G.oak} {...ol(G.oak, 2)} />
          <path d="M 0 -10 L -18 -30 L 0 -66 L 18 -30 Z" fill={G.trowel} {...ol(G.trowel, 2)} stroke="#8f98b8" />
        </g>
      );
    case "mug":
      return (
        <g transform="translate(0 -14)">
          <path d="M 18 -12 Q 34 -12 34 2 Q 34 14 18 12" fill="none" stroke={G.copper} strokeWidth={6} />
          <rect x={-20} y={-24} width={40} height={42} rx={8} fill={G.copper} {...ol(G.copper, 2)} />
          <ellipse cx={0} cy={-24} rx={20} ry={5} fill={G.honey} {...ol(G.honey, 1.4)} />
          {[-8, 6].map((x, i) => <path key={x} d={`M ${x} -34 q -8 -12 0 -24 q 8 -12 0 -22`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.75 - 0.15 * Math.sin(t * 3 + i)} />)}
        </g>
      );
    case "teacup":
      return (
        <g transform="translate(0 -10)">
          <ellipse cx={0} cy={12} rx={24} ry={6} fill="#ffffff" {...ol("#ffffff", 2)} />
          <path d="M 18 -6 Q 30 -6 28 4 Q 26 10 16 8" fill="none" stroke={G.teacup} strokeWidth={5} />
          <path d="M -20 -10 L 20 -10 Q 18 10 0 11 Q -18 10 -20 -10 Z" fill={G.teacup} {...ol(G.teacup, 2)} />
          <path d="M -12 -3 Q 0 2 12 -3" fill="none" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" />
        </g>
      );
    case "hanky":
      return (
        <g transform="translate(0 -6) rotate(-10)">
          <path d="M -22 -20 L 22 -24 L 26 18 L -18 22 Z" fill={G.hanky} {...ol(G.hanky, 2)} />
          {[[-8, -8], [10, -10], [-4, 10], [12, 8]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="#ffffff" />)}
        </g>
      );
    case "tissues":
      return (
        <g transform="translate(0 -16)">
          <rect x={-30} y={-16} width={60} height={34} rx={6} fill="#7fd0ff" {...ol("#7fd0ff", 2)} />
          <path d="M -8 -16 Q -12 -34 0 -38 Q 14 -34 8 -16" fill="#ffffff" {...ol("#ffffff", 2)} />
          <circle cx={-14} cy={4} r={5} fill="#ffffff" opacity={0.8} />
          <circle cx={14} cy={4} r={5} fill="#ffffff" opacity={0.8} />
        </g>
      );
    case "bucket":
      return (
        <g transform="translate(0 20)">
          <path d="M -30 -40 Q 0 -78 30 -40" fill="none" stroke="#5a6ea8" strokeWidth={4} />
          <path d="M -32 -40 L 32 -40 L 26 14 L -26 14 Z" fill={G.bucket} {...ol(G.bucket, 2)} />
          <ellipse cx={0} cy={-40} rx={32} ry={8} fill={G.jam} {...ol(G.jam, 2)} />
          <path d="M -20 -38 q 4 16 0 22 q -4 -6 0 -22 M 14 -36 q 4 12 0 16 q -4 -4 0 -16" fill={G.jam} />
          <circle cx={-8} cy={-42} r={4} fill={G.jamHi} />
        </g>
      );
    case "brick":
      return (
        <g transform="translate(0 -10)">
          <rect x={-30} y={-16} width={60} height={30} rx={4} fill={G.brick} {...ol(G.brick, 2)} />
          <path d="M -22 -8 L 8 -8" stroke="#ffffff" strokeWidth={3} strokeLinecap="round" opacity={0.5} />
        </g>
      );
    case "honeyjar":
      return (
        <g transform="translate(0 -12)">
          <path d="M -20 -18 Q -26 18 0 20 Q 26 18 20 -18 Z" fill="#e8f6ff" {...ol("#e8f6ff", 2)} stroke="#9ab8d0" opacity={0.95} />
          <rect x={-18} y={-30} width={36} height={12} rx={3} fill={G.scarfA} {...ol(G.scarfA, 2)} />
          <text x={0} y={6} textAnchor="middle" fontSize={13} fontWeight={800} fill="#9ab8d0" stroke="none">empty</text>
        </g>
      );
    case "muffin":
      return (
        <g transform="translate(0 -10)">
          <path d="M -18 0 L 18 0 L 14 20 L -14 20 Z" fill="#ff6f9a" {...ol("#ff6f9a", 2)} />
          <path d="M -22 2 Q -24 -22 0 -24 Q 24 -22 22 2 Z" fill="#c47a3a" {...ol("#c47a3a", 2)} />
          {[[-8, -10], [6, -14], [10, -4]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={2.6} fill="#ffe14a" />)}
        </g>
      );
    default:
      return null;
  }
};

// ---------------------------------------------------------------- the piglets

export type PigWho = "pip" | "puddles" | "penny" | "mama";
export type PigProps = {
  t: number;
  who: PigWho;
  s?: number;
  mood?: Mood;
  talk?: number;
  look?: Pt;
  armL?: number; // degrees, 0 = hanging down, + = raised outward (left arm)
  armR?: number; // degrees, 0 = hanging down, − = raised outward (right arm)
  hold?: Held; // in the right hand (viewer's right)
  holdL?: Held;
  hop?: number; // px off the ground
  walk?: number; // walk phase (radians); undefined = standing
  wig?: number; // 0..1 straw wig (after the first sneeze)
  jam?: number; // 0..1 berry-jam crown (after the second sneeze)
  blush?: number;
  tilt?: number; // degrees, whole body
  sleep?: boolean;
};

const PIG_SIZE: Record<PigWho, number> = { pip: 0.86, puddles: 0.95, penny: 1.04, mama: 1.18 };

const PigArm: React.FC<{ side: 1 | -1; a: number; sleeve: string; item?: Held; t: number }> = ({ side, a, sleeve, item = null, t }) => (
  <g transform={`translate(${side * 62} -142) rotate(${a})`}>
    <path d="M -12 -2 L -11 52 Q 0 58 11 52 L 12 -2 Z" fill={G.pig} {...ol(G.pig)} />
    <path d="M -15 -6 L -14 22 Q 0 28 14 22 L 15 -6 Q 0 -12 -15 -6 Z" fill={sleeve} {...ol(sleeve)} />
    <Trotter y={58} r={13} />
    {item && <g transform={`translate(0 66) rotate(${-a})`}><HeldItem item={item} t={t} /></g>}
  </g>
);

export const Pig: React.FC<PigProps> = ({ t, who, s = 1, mood = "smile", talk = 0, look = [0, 0], armL = 16, armR = -16, hold = null, holdL = null, hop = 0, walk, wig = 0, jam = 0, blush = 0, tilt = 0, sleep = false }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const seed = { pip: 3, puddles: 7, penny: 11, mama: 17 }[who];
  const open = sleep || mood === "sleep" ? 0 : blink(t, seed);
  const breathe = Math.sin(t * 2.2 + seed) * 2;
  const step = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? breathe : -Math.abs(Math.sin(walk)) * 8;
  const k = s * PIG_SIZE[who];
  // clothes
  const top = { pip: G.pipShirt, puddles: G.pudShirt, penny: G.pennyShirt, mama: G.mamaDress }[who];
  const legC = { pip: "#4a6fe0", puddles: G.pudShorts, penny: G.dungaree, mama: G.mamaDress }[who];
  const happyEyes = mood === "laugh";
  return (
    <g transform={`scale(${k}) translate(0 ${-hop}) rotate(${tilt} 0 -120)`} filter={POP}>
      <PopDefs />
      {shadowEl(70, 2 + hop)}
      {/* curly tail, peeking out at the hip */}
      <path d="M 52 -66 q 26 -6 24 -26 q -2 -14 -14 -10 q -10 6 0 14 q 12 6 22 -6" fill="none" stroke={G.pigShade} strokeWidth={7} strokeLinecap="round" />
      {/* legs */}
      {[-1, 1].map((sd) => {
        const lift = walk === undefined ? 0 : Math.max(0, sd * step) * 14;
        return (
          <g key={sd} transform={`translate(${sd * 24} ${-lift})`}>
            <rect x={-14} y={-64} width={28} height={58} rx={12} fill={G.pig} {...ol(G.pig)} />
            {who === "puddles" ? (
              <g>
                <path d="M -17 -50 L 17 -50 L 18 -2 Q 18 4 10 4 L -12 4 Q -20 4 -19 -4 Z" fill={G.boots} {...ol(G.boots)} />
                <path d="M -17 -44 L 17 -44" stroke={ink(G.boots)} strokeWidth={3} />
                <ellipse cx={-4} cy={-20} rx={6} ry={4} fill={G.mud} opacity={0.6} />
              </g>
            ) : (
              <g>
                <path d="M -16 -14 Q -18 4 0 4 Q 18 4 16 -14 Z" fill={G.hoof} {...ol(G.hoof)} />
                <path d="M 0 -6 L 0 4" stroke={ink(G.hoof)} strokeWidth={2.4} strokeLinecap="round" />
              </g>
            )}
          </g>
        );
      })}
      <g transform={`translate(0 ${bob})`}>
        {/* body = clothes */}
        {who === "mama" ? (
          <g>
            <path d="M -60 -160 Q -96 -40 -82 -22 L 82 -22 Q 96 -40 60 -160 Q 0 -184 -60 -160 Z" fill={G.mamaDress} {...ol(G.mamaDress)} />
            <path d="M -40 -120 Q -50 -50 -44 -34 L 44 -34 Q 50 -50 40 -120 Z" fill={G.apron} {...ol(G.apron)} />
            {[[-20, -90], [18, -70], [-6, -54]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={6} fill="#ff6fae" />)}
          </g>
        ) : (
          <g>
            <path d="M -58 -158 Q -80 -70 -54 -40 Q 0 -26 54 -40 Q 80 -70 58 -158 Q 0 -180 -58 -158 Z" fill={top} {...ol(top)} />
            {who === "pip" && [-136, -112, -88].map((y) => <path key={y} d={`M ${-66 + (y + 136) * -0.08} ${y} Q 0 ${y + 8} ${66 + (y + 136) * 0.08} ${y}`} fill="none" stroke={G.pipStripe} strokeWidth={8} />)}
            {who === "penny" && [-146, -128, -110].map((y) => <path key={y} d={`M -62 ${y} Q 0 ${y + 8} 62 ${y}`} fill="none" stroke={G.pennyStripe} strokeWidth={5} />)}
            {/* shorts / dungarees */}
            {who === "penny" ? (
              <g>
                <path d="M -40 -128 L 40 -128 L 44 -96 Q 70 -76 56 -40 Q 0 -24 -56 -40 Q -70 -76 -44 -96 Z" fill={legC} {...ol(legC)} />
                <path d="M -40 -128 L -52 -162 M 40 -128 L 52 -162" stroke={legC} strokeWidth={9} strokeLinecap="round" />
                {[-1, 1].map((sd) => <circle key={sd} cx={sd * 36} cy={-124} r={5} fill={G.ruler} {...ol(G.ruler, 1.4)} />)}
                <rect x={-24} y={-116} width={48} height={34} rx={6} fill={blend(legC, "#ffffff", 0.2)} {...ol(legC, 2)} />
                {/* the blue ruler in the bib pocket */}
                <rect x={6} y={-140} width={10} height={40} rx={2} fill={G.ruler} {...ol(G.ruler, 1.6)} />
              </g>
            ) : (
              <g>
                <path d="M -64 -82 Q -72 -54 -54 -40 Q 0 -26 54 -40 Q 72 -54 64 -82 Q 0 -70 -64 -82 Z" fill={legC} {...ol(legC)} />
                {who === "puddles" && (
                  <g>
                    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 36} -80 L ${sd * 40} -166`} stroke="#e8334a" strokeWidth={8} strokeLinecap="round" />)}
                    {[-1, 1].map((sd) => <circle key={sd} cx={sd * 36} cy={-82} r={5} fill="#ffcf2e" {...ol("#ffcf2e", 1.4)} />)}
                    <ellipse cx={22} cy={-56} rx={9} ry={5} fill={G.mud} opacity={0.55} />
                  </g>
                )}
                {who === "pip" && <path d="M 0 -76 L 0 -46" stroke={ink(legC)} strokeWidth={2.6} />}
              </g>
            )}
          </g>
        )}
        {/* arms in front of the body, so held things read clearly */}
        <PigArm side={-1} a={armL} sleeve={top} item={holdL} t={t} />
        <PigArm side={1} a={armR} sleeve={top} item={hold} t={t} />
        {/* head */}
        <g transform="translate(0 -232)">
          {/* ears (floppy tips) */}
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`scale(${sd} 1)`}>
              <path d="M -46 -60 Q -92 -112 -88 -50 Q -76 -40 -46 -60 Z" fill={G.pig} {...ol(G.pig)} />
              <path d="M -56 -64 Q -84 -94 -80 -56 Z" fill={G.snout} opacity={0.8} />
            </g>
          ))}
          <circle cx={0} cy={0} r={82} fill={G.pig} {...ol(G.pig)} />
          {/* cheeks */}
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 54} cy={26} rx={14} ry={9} fill={P.cheek} opacity={0.55 + blush * 0.4} />)}
          <Eye x={-30} y={-16} r={13} open={open} look={look} happy={happyEyes} lash={who === "penny" || who === "mama"} />
          <Eye x={30} y={-16} r={13} open={open} look={look} happy={happyEyes} lash={who === "penny" || who === "mama"} />
          {/* brows for big feelings */}
          {(mood === "scared" || mood === "sad" || mood === "wow") &&
            [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 18} ${mood === "sad" ? -38 : -44} L ${sd * 42} ${mood === "sad" ? -32 : -46}`} stroke={ink(G.pig, 0.5)} strokeWidth={4} strokeLinecap="round" />)}
          {/* snout */}
          <ellipse cx={0} cy={18} rx={33} ry={24} fill={G.snout} {...ol(G.snout)} />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 11} cy={18} rx={5.5} ry={8} fill={G.nostril} />)}
          <Mouth x={0} y={52} w={34} mood={mood} talk={talk} />
          {/* hats and head things (all sit above the eyes) */}
          {who === "pip" && wig < 0.5 && (
            <g transform="translate(0 -62)">
              <path d="M -50 -6 Q -48 -62 0 -64 Q 48 -62 50 -6 Z" fill={G.straw} {...ol(G.straw)} />
              <path d="M -50 -14 Q 0 -4 50 -14 L 50 -2 Q 0 8 -50 -2 Z" fill="#ff4f5e" {...ol("#ff4f5e", 2)} />
              <path d="M -118 8 Q -70 -22 0 -18 Q 70 -22 118 8 Q 124 22 104 18 Q 0 0 -104 18 Q -124 22 -118 8 Z" fill={G.straw} {...ol(G.straw)} />
              {[-90, -60, -30, 30, 60, 90].map((x) => <path key={x} d={`M ${x} ${-6 + Math.abs(x) * 0.1} l ${x * 0.08} 12`} stroke={G.strawDark} strokeWidth={2.4} strokeLinecap="round" />)}
            </g>
          )}
          {who === "penny" && (
            <g transform="translate(0 -60)">
              <path d="M -74 4 Q -76 -76 0 -80 Q 76 -76 74 4 Z" fill={G.helmet} {...ol(G.helmet)} />
              <path d="M -10 -78 L -8 2 M 10 -78 L 8 2" stroke={ink(G.helmet, 0.8)} strokeWidth={4} />
              <rect x={-92} y={-2} width={184} height={16} rx={8} fill={G.helmet} {...ol(G.helmet)} />
              <path d="M -48 -40 Q -40 -62 -16 -68" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.5} />
            </g>
          )}
          {who === "mama" && (
            <g transform="translate(58 -60)">
              {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx={0} cy={-12} rx={9} ry={14} fill="#ffd21f" transform={`rotate(${r})`} {...ol("#ffd21f", 1.6)} />)}
              <circle cx={0} cy={0} r={8} fill="#ff6f3a" />
            </g>
          )}
          {/* the straw wig after the first sneeze */}
          {wig > 0 && (
            <g transform={`translate(0 -58) scale(${0.6 + wig * 0.4})`} opacity={Math.min(1, wig * 2)}>
              {Array.from({ length: 22 }, (_, i) => {
                const a = -170 + i * 8;
                const r = 64 + ((i * 37) % 5) * 6;
                const x = Math.cos((a * Math.PI) / 180) * r;
                const y = Math.sin((a * Math.PI) / 180) * r * 0.62;
                return <path key={i} d={`M ${x * 0.25} ${y * 0.1} L ${x} ${y}`} stroke={i % 3 ? G.straw : G.strawDark} strokeWidth={7} strokeLinecap="round" />;
              })}
              <ellipse cx={0} cy={-8} rx={56} ry={22} fill={G.straw} {...ol(G.straw)} />
            </g>
          )}
          {/* berry-jam crown after the second sneeze */}
          {jam > 0 && (
            <g transform="translate(0 -70)" opacity={Math.min(1, jam * 2)}>
              <path d="M -54 12 Q -50 -4 -30 -2 Q -12 -10 0 -2 Q 14 -10 30 -2 Q 50 -4 54 12 Q 40 18 30 30 Q 24 16 14 18 Q 4 32 -6 18 Q -18 14 -26 28 Q -34 16 -54 12 Z" fill={G.jam} {...ol(G.jam)} />
              {[-30, 0, 28].map((x, i) => <rect key={x} x={x - 4} y={-38 + i * 4} width={8} height={40} rx={3} fill={G.stick} transform={`rotate(${(i - 1) * 16} ${x} 0)`} {...ol(G.stick, 1.8)} />)}
              <circle cx={-16} cy={2} r={4} fill={G.jamHi} />
            </g>
          )}
        </g>
        {/* Puddles' spotty neckerchief (over the collar, under the chin) */}
        {who === "puddles" && (
          <g transform="translate(0 -156)">
            <path d="M -50 -6 Q 0 10 50 -6 L 8 40 Q 0 46 -8 40 Z" fill={G.bandana} {...ol(G.bandana)} />
            {[[-24, 4], [16, 6], [0, 22], [-4, 2]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#ffffff" />)}
          </g>
        )}
      </g>
    </g>
  );
};

export const Pip: React.FC<Omit<PigProps, "who">> = (p) => <Pig who="pip" {...p} />;
export const Puddles: React.FC<Omit<PigProps, "who">> = (p) => <Pig who="puddles" {...p} />;
export const Penny: React.FC<Omit<PigProps, "who">> = (p) => <Pig who="penny" {...p} />;
export const MamaPig: React.FC<Omit<PigProps, "who">> = (p) => <Pig who="mama" {...p} />;

// ---------------------------------------------------------------- Barnaby the baker wolf

// A round paw with three finger pads and a thumb
const Paw: React.FC<{ y: number; r: number; side: 1 | -1 }> = ({ y, r, side }) => (
  <g transform={`translate(0 ${y})`}>
    <ellipse cx={side * r * 0.7} cy={-r * 0.1} rx={r * 0.38} ry={r * 0.55} fill={G.wolf} transform={`rotate(${side * -30} ${side * r * 0.7} 0)`} {...ol(G.wolf, 1.8)} />
    <ellipse cx={0} cy={r * 0.15} rx={r} ry={r * 0.9} fill={G.wolf} {...ol(G.wolf)} />
    {[-0.45, 0, 0.45].map((k) => <path key={k} d={`M ${k * r} ${r * 0.55} L ${k * r} ${r * 0.95}`} stroke={G.wolfDark} strokeWidth={2.6} strokeLinecap="round" />)}
  </g>
);

export type WolfFace = "smile" | "happy" | "sniffly" | "puff" | "achoo" | "sad" | "wow" | "laugh";
export type WolfProps = {
  t: number;
  s?: number;
  face?: WolfFace;
  talk?: number;
  look?: Pt;
  armL?: number;
  armR?: number;
  hold?: Held; // right hand (viewer's right)
  holdL?: Held;
  walk?: number;
  sit?: boolean; // sitting on a step (origin = the seat)
  cold?: number; // 0..1 how pink and sniffly the nose is
  tilt?: number;
  blanket?: boolean;
};

export const Barnaby: React.FC<WolfProps> = ({ t, s = 1, face = "smile", talk = 0, look = [0, 0], armL = 12, armR = -12, hold = null, holdL = null, walk, sit = false, cold = 1, tilt = 0, blanket = false }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const open = blink(t, 23);
  const breathe = Math.sin(t * 1.8) * 2.4;
  const step = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? breathe : -Math.abs(Math.sin(walk)) * 9;
  const sitDrop = sit ? 70 : 0;
  const puff = face === "puff" ? 1 : 0;
  const achoo = face === "achoo";
  const nose = blend(G.wolfNose, G.wolfNoseCold, cold);
  const eyeMood: Mood = face === "laugh" ? "laugh" : face === "sad" ? "sad" : face === "wow" ? "wow" : "smile";
  const mouthMood: Mood = face === "sad" ? "sad" : face === "wow" ? "wow" : face === "laugh" ? "laugh" : face === "sniffly" ? "think" : "smile";
  return (
    <g transform={`scale(${s}) rotate(${tilt} 0 -200)`} filter={POP}>
      <PopDefs />
      {shadowEl(96)}
      {/* big bushy tail with a light tip */}
      <g transform={`translate(0 ${sitDrop}) rotate(${Math.sin(t * 2.2) * 4} 62 -140)`}>
        <path d="M 58 -118 Q 150 -108 172 -200 Q 182 -250 150 -284 Q 148 -250 128 -238 Q 136 -176 56 -156 Z" fill={G.wolf} {...ol(G.wolf)} />
        <path d="M 150 -284 Q 182 -250 174 -214 Q 160 -226 140 -236 Q 152 -256 150 -284 Z" fill={G.wolfLight} {...ol(G.wolfLight, 2)} />
      </g>
      {/* legs: trousers + big paws */}
      {sit ? (
        [-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * 40} 0)`}>
            <rect x={-26} y={-34} width={52} height={36} rx={16} fill="#5a63c8" {...ol("#5a63c8")} />
            <ellipse cx={0} cy={4} rx={30} ry={16} fill={G.wolf} {...ol(G.wolf)} />
          </g>
        ))
      ) : (
        [-1, 1].map((sd) => {
          const lift = walk === undefined ? 0 : Math.max(0, sd * step) * 16;
          return (
            <g key={sd} transform={`translate(${sd * 38} ${-lift})`}>
              <rect x={-24} y={-104} width={48} height={92} rx={16} fill="#5a63c8" {...ol("#5a63c8")} />
              <path d={`M -30 -20 Q -36 4 -6 4 L ${sd * 14 + 22} 4 Q ${sd * 14 + 40} 2 ${sd * 10 + 30} -18 Q 0 -30 -30 -20 Z`} fill={G.wolf} {...ol(G.wolf)} />
              {[-8, 6, 20].map((x) => <path key={x} d={`M ${x + sd * 4} -6 l 0 10`} stroke={G.wolfDark} strokeWidth={2.4} strokeLinecap="round" />)}
            </g>
          );
        })
      )}
      <g transform={`translate(0 ${bob + sitDrop})`}>
        {/* body: light-blue baker's shirt + plain white apron */}
        <path d="M -78 -272 Q -110 -150 -86 -96 Q 0 -78 86 -96 Q 110 -150 78 -272 Q 0 -300 -78 -272 Z" fill="#a8dcff" {...ol("#a8dcff")} />
        <path d="M -54 -230 L 54 -230 L 60 -170 Q 86 -130 74 -92 Q 0 -78 -74 -92 Q -86 -130 -60 -170 Z" fill={G.bakerApron} {...ol(G.bakerApron)} />
        <path d="M -54 -230 L -66 -272 M 54 -230 L 66 -272" stroke={G.bakerApron} strokeWidth={8} strokeLinecap="round" />
        {blanket && <path d="M -112 -250 Q -130 -150 -96 -70 L 96 -70 Q 130 -150 112 -250 Q 0 -230 -112 -250 Z" fill="#ffcf2e" opacity={0.96} {...ol("#ffcf2e")} />}
        {blanket && [-60, -20, 20, 60].map((x) => <path key={x} d={`M ${x} -240 L ${x} -78`} stroke="#ff8a3a" strokeWidth={6} opacity={0.7} />)}
        {/* arms (shirt sleeve rolled up, furry forearm, paw) */}
        {([[-1, armL, holdL], [1, armR, hold]] as const).map(([sd, a, it]) => (
          <g key={sd} transform={`translate(${sd * 84} -262) rotate(${a})`}>
            <path d="M -16 0 L -14 96 Q 0 104 14 96 L 16 0 Z" fill={G.wolf} {...ol(G.wolf)} />
            <path d="M -19 -6 L -18 40 Q 0 48 18 40 L 19 -6 Q 0 -14 -19 -6 Z" fill="#a8dcff" {...ol("#a8dcff")} />
            <path d="M -18 36 Q 0 46 18 36" fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" />
            <Paw y={104} r={17} side={sd as 1 | -1} />
            {it && <g transform={`translate(0 114) rotate(${-a})`}><HeldItem item={it} t={t} /></g>}
          </g>
        ))}
        {/* head: a real wolf face — tall pointed ears, white cheek ruff, long snout with the nose at its tip */}
        <g transform={`translate(0 -388) scale(1.16) rotate(${achoo ? -6 : 0})`}>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`scale(${sd} 1)`}>
              <path d="M -22 -64 Q -40 -122 -64 -170 Q -96 -112 -88 -34 Z" fill={G.wolf} {...ol(G.wolf)} />
              <path d="M -38 -66 Q -52 -112 -64 -140 Q -80 -100 -76 -52 Z" fill={G.wolfEar} />
            </g>
          ))}
          {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 58} -28 L ${sd * 110} -6 L ${sd * 92} 10 L ${sd * 114} 30 L ${sd * 86} 40 L ${sd * 98} 60 L ${sd * 48} 56 Z`} fill={G.wolfLight} {...ol(G.wolfLight)} />)}
          <path d="M -84 -10 Q -88 -84 0 -88 Q 88 -84 84 -10 Q 80 46 0 54 Q -80 46 -84 -10 Z" fill={G.wolf} {...ol(G.wolf)} />
          {/* light face mask under the eyes, grey forehead coming down between them */}
          <path d="M -72 12 Q -62 -12 -38 -4 Q -20 2 -12 -20 L 0 -6 L 12 -20 Q 20 2 38 -4 Q 62 -12 72 12 Q 60 50 0 54 Q -60 50 -72 12 Z" fill={G.wolfLight} />
          {puff > 0 && [-1, 1].map((sd) => <circle key={sd} cx={sd * 50} cy={40} r={30} fill={G.wolfLight} {...ol(G.wolfLight)} />)}
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 58} cy={22} rx={13} ry={8} fill={P.cheek} opacity={0.3 + cold * 0.2 + puff * 0.2} />)}
          {/* the snout */}
          <path d="M -26 -14 Q 0 -22 26 -14 Q 40 30 40 56 Q 38 86 0 88 Q -38 86 -40 56 Q -40 30 -26 -14 Z" fill={G.wolfLight} {...ol(G.wolfLight)} />
          <path d="M -14 -16 Q 0 -20 14 -16 L 9 24 Q 0 28 -9 24 Z" fill={G.wolf} />
          {puff || achoo ? (
            [-1, 1].map((sd) => <path key={sd} d={`M ${sd * 22} -30 L ${sd * 46} -22 L ${sd * 22} -14`} fill="none" stroke={P.eye} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" />)
          ) : (
            <>
              <Eye x={-36} y={-24} r={13} open={face === "sniffly" ? Math.min(open, 0.62) : open} look={look} happy={eyeMood === "laugh"} />
              <Eye x={36} y={-24} r={13} open={face === "sniffly" ? Math.min(open, 0.62) : open} look={look} happy={eyeMood === "laugh"} />
            </>
          )}
          {[-1, 1].map((sd) => (
            <path key={sd} d={`M ${sd * 20} ${face === "sad" || face === "sniffly" ? -46 : -50} Q ${sd * 36} ${face === "sad" || face === "sniffly" ? -54 : -60} ${sd * 52} ${face === "sad" || face === "sniffly" ? -44 : -52}`} fill="none" stroke={G.wolfDark} strokeWidth={6} strokeLinecap="round" />
          ))}
          {/* big nose at the tip of the snout: pink with the cold */}
          <g transform={`translate(0 44) scale(${1 + puff * 0.15 + cold * 0.06})`}>
            <path d="M -27 -10 Q 0 -20 27 -10 Q 27 8 0 16 Q -27 8 -27 -10 Z" fill={nose} {...ol(nose)} />
            <ellipse cx={-9} cy={-8} rx={8} ry={4} fill="#ffffff" opacity={0.65} />
          </g>
          {cold > 0.5 && !achoo && <path d="M 18 60 q 4 10 0 16 q -5 -6 0 -16 Z" fill="#bfe8ff" opacity={0.85} />}
          {achoo ? (
            <ellipse cx={0} cy={72} rx={22} ry={12} fill={P.mouth} {...ol(P.mouth, 1.6)} />
          ) : puff ? (
            <path d="M -9 72 Q 0 69 9 72" fill="none" stroke={P.mouth} strokeWidth={4} strokeLinecap="round" />
          ) : (
            <>
              <path d="M 0 60 L 0 66" stroke={P.mouth} strokeWidth={3} strokeLinecap="round" />
              <Mouth x={0} y={70} w={30} mood={mouthMood} talk={talk} />
            </>
          )}
        </g>
        {/* long striped scarf round the neck, one end hanging down */}
        <g transform="translate(0 -278)">
          <path d="M -76 -14 Q 0 12 76 -14 L 74 14 Q 0 40 -74 14 Z" fill={G.scarfA} {...ol(G.scarfA)} />
          {[-40, 0, 40].map((x) => <path key={x} d={`M ${x} ${-6 + Math.abs(x) * -0.05} l 0 ${30 - Math.abs(x) * 0.12}`} stroke={G.scarfB} strokeWidth={12} />)}
          <path d={`M -50 14 L -70 ${118 + Math.sin(t * 2) * 3} L -36 ${122 + Math.sin(t * 2 + 1) * 3} L -22 20 Z`} fill={G.scarfA} {...ol(G.scarfA)} />
          {[60, 96].map((y) => <path key={y} d={`M ${-62 + (y - 44) * 0.03} ${y} L ${-32 + (y - 44) * 0.02} ${y + 2}`} stroke={G.scarfB} strokeWidth={10} />)}
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- Bumble the bee (origin under his body; he flies)

// A soft white rim round every character so it always stands out from the scenery (user, 2026-10-27)
const POP = "url(#pg-pop)";
const PopDefs: React.FC = () => (
  <defs>
    <filter id="pg-pop" x="-25%" y="-25%" width="150%" height="150%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="grow" />
      <feGaussianBlur in="grow" stdDeviation={1.5} result="soft" />
      <feFlood floodColor="#ffffff" floodOpacity={0.9} />
      <feComposite in2="soft" operator="in" result="rim" />
      <feMerge>
        <feMergeNode in="rim" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
  </defs>
);

export const Bumble: React.FC<{ t: number; s?: number; mood?: Mood; talk?: number; look?: Pt; tilt?: number; carry?: "fluff" | null }> = ({ t, s = 1, mood = "happy", talk = 0, look = [0, 0], tilt = 0, carry = null }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const open = blink(t, 31);
  const flap = Math.sin(t * 40) * 18;
  const hover = Math.sin(t * 4) * 5;
  return (
    <g transform={`scale(${s}) translate(0 ${hover}) rotate(${tilt} 0 -60)`} filter={POP}>
      <PopDefs />
      {/* wings (flapping) */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`rotate(${sd * (30 + flap)} ${sd * 20} -100)`}>
          <ellipse cx={sd * 44} cy={-122} rx={32} ry={46} fill="#ffffff" stroke="#3f97d8" strokeWidth={3.4} />
          <path d={`M ${sd * 44} -150 Q ${sd * 52} -122 ${sd * 44} -96`} fill="none" stroke="#9fd2f5" strokeWidth={4} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -10 2 L 0 22 L 10 2 Z" fill={G.beeStripe} />
      {/* round striped body */}
      <circle cx={0} cy={-62} r={60} fill={G.bee} {...ol(G.bee)} />
      <path d="M -54 -40 Q 0 -26 54 -40 L 50 -24 Q 0 -10 -50 -24 Z" fill={G.beeStripe} />
      <path d="M -40 -12 Q 0 0 40 -12 Q 24 0 0 2 Q -24 0 -40 -12 Z" fill={G.beeStripe} />
      {/* antennae */}
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${sd * 16} -116 Q ${sd * 24} -150 ${sd * 38} -158`} fill="none" stroke={G.beeStripe} strokeWidth={4} strokeLinecap="round" />
          <circle cx={sd * 38} cy={-158} r={7} fill={G.beeStripe} />
        </g>
      ))}
      {/* goggles pushed UP on his head (never over the eyes) */}
      <path d="M -58 -96 Q 0 -112 58 -96" fill="none" stroke={G.goggle} strokeWidth={7} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <circle cx={sd * 20} cy={-104} r={14} fill={G.lens} {...ol(G.lens, 2)} stroke={G.goggle} strokeWidth={5} />
          <circle cx={sd * 20 - 5} cy={-108} r={4} fill="#ffffff" />
        </g>
      ))}
      <Eye x={-20} y={-70} r={12} open={open} look={look} happy={mood === "laugh"} />
      <Eye x={20} y={-70} r={12} open={open} look={look} happy={mood === "laugh"} />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 40} cy={-52} rx={10} ry={6} fill={P.cheek} opacity={0.65} />)}
      <Mouth x={0} y={-48} w={26} mood={mood} talk={talk} />
      {/* little arms */}
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 54} -54 q ${sd * 16} 6 ${sd * 18} 20`} fill="none" stroke={G.beeStripe} strokeWidth={5} strokeLinecap="round" />)}
      {carry === "fluff" && <g transform="translate(76 -26)"><DandelionFluff s={0.9} t={t} /></g>}
    </g>
  );
};

// One dandelion seed: a stalk and a white puffy umbrella
export const DandelionFluff: React.FC<{ s?: number; t?: number }> = ({ s = 1, t = 0 }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 2) * 8})`}>
    <path d="M 0 0 L 0 34" stroke="#d8c8a0" strokeWidth={2.4} />
    <ellipse cx={0} cy={36} rx={3} ry={5} fill="#c4a06a" />
    {Array.from({ length: 13 }, (_, i) => {
      const a = (-180 + i * 15) * (Math.PI / 180);
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * 26} ${Math.sin(a) * 22}`} stroke="#ffffff" strokeWidth={2} strokeLinecap="round" />;
    })}
    <ellipse cx={0} cy={-8} rx={24} ry={16} fill="#ffffff" opacity={0.55} />
  </g>
);

// ---------------------------------------------------------------- Scooter the squirrel

export const Scooter: React.FC<{ t: number; s?: number; mood?: Mood; talk?: number; look?: Pt; armL?: number; armR?: number; hold?: Held; hop?: number; tilt?: number }> = ({ t, s = 1, mood = "happy", talk = 0, look = [0, 0], armL = 20, armR = -10, hold = "bucket", hop = 0, tilt = 0 }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const open = blink(t, 37);
  const b = Math.sin(t * 3.2) * 2;
  const swish = Math.sin(t * 2.4) * 4;
  return (
    <g transform={`scale(${s}) translate(0 ${-hop}) rotate(${tilt} 0 -100)`} filter={POP}>
      <PopDefs />
      {shadowEl(56)}
      {/* big fluffy tail, behind */}
      <g transform={`rotate(${swish} 30 -40)`}>
        <path d="M 30 -40 Q 120 -40 110 -140 Q 100 -230 30 -220 Q -10 -214 0 -180 Q 40 -196 60 -170 Q 80 -120 20 -80 Z" fill={G.squirrel} {...ol(G.squirrel)} />
        <path d="M 60 -170 Q 86 -140 70 -110" fill="none" stroke={G.squirrelLight} strokeWidth={10} strokeLinecap="round" opacity={0.8} />
      </g>
      {/* feet */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 22} cy={-6} rx={22} ry={11} fill={G.squirrel} {...ol(G.squirrel)} />)}
      <g transform={`translate(0 ${b})`}>
        {/* body + cream belly */}
        <path d="M -40 -118 Q -60 -40 -32 -14 Q 0 -6 32 -14 Q 60 -40 40 -118 Q 0 -134 -40 -118 Z" fill={G.squirrel} {...ol(G.squirrel)} />
        <ellipse cx={0} cy={-58} rx={26} ry={40} fill={G.squirrelLight} {...ol(G.squirrelLight)} />
        {/* bright teal vest so he stands out among the orange leaves */}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 22} -122 Q ${sd * 44} -118 ${sd * 46} -100 Q ${sd * 52} -60 ${sd * 36} -24 L ${sd * 22} -26 Q ${sd * 30} -70 ${sd * 20} -120 Z`} fill={G.squirrelVest} {...ol(G.squirrelVest)} />)}
        {[-80, -56].map((y) => <circle key={y} cx={-27} cy={y} r={4} fill="#ffe14a" />)}
        {/* arms */}
        {([[-1, armL, null], [1, armR, hold]] as const).map(([sd, a, it]) => (
          <g key={sd} transform={`translate(${sd * 46} -96) rotate(${a})`}>
            <path d="M -9 0 L -8 40 Q 0 46 8 40 L 9 0 Z" fill={G.squirrel} {...ol(G.squirrel)} />
            <circle cx={0} cy={44} r={10} fill={G.squirrel} {...ol(G.squirrel)} />
            {it && <g transform={`translate(0 52) rotate(${-a}) scale(0.8)`}><HeldItem item={it} t={t} /></g>}
          </g>
        ))}
        <g transform="translate(0 -168)">
          {[-1, 1].map((sd) => (
            <g key={sd}>
              <path d={`M ${sd * 26} -40 L ${sd * 48} -92 L ${sd * 54} -34 Z`} fill={G.squirrel} {...ol(G.squirrel)} />
              <path d={`M ${sd * 48} -92 l ${sd * -4} -12 M ${sd * 48} -92 l ${sd * 6} -10`} stroke={G.squirrel} strokeWidth={5} strokeLinecap="round" />
            </g>
          ))}
          <ellipse cx={0} cy={0} rx={60} ry={56} fill={G.squirrel} {...ol(G.squirrel)} />
          <ellipse cx={0} cy={22} rx={36} ry={28} fill={G.squirrelLight} {...ol(G.squirrelLight)} />
          <Eye x={-24} y={-8} r={12} open={open} look={look} happy={mood === "laugh"} />
          <Eye x={24} y={-8} r={12} open={open} look={look} happy={mood === "laugh"} />
          {/* big round CLEAR glasses: the eyes stay fully visible */}
          {[-1, 1].map((sd) => <circle key={sd} cx={sd * 24} cy={-8} r={22} fill={G.lens} fillOpacity={0.18} stroke={G.glasses} strokeWidth={4.5} />)}
          <path d="M -4 -10 Q 0 -16 4 -10" fill="none" stroke={G.glasses} strokeWidth={4} />
          <ellipse cx={0} cy={12} rx={8} ry={6} fill="#ff6f8f" {...ol("#ff6f8f", 1.6)} />
          {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 44} cy={20} rx={10} ry={6} fill={P.cheek} opacity={0.6} />)}
          <Mouth x={0} y={30} w={24} mood={mood} talk={talk} />
          {/* two little front teeth */}
          {talk < 0.05 && mood !== "wow" && mood !== "scared" && <path d="M -6 34 L -6 42 L 6 42 L 6 34" fill="#ffffff" {...ol("#ffffff", 1.4)} />}
        </g>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- Tilly the turtle (side-on, facing right; one eye)

export const Wheelbarrow: React.FC<{ s?: number; bricks?: number; glow?: number; t?: number }> = ({ s = 1, bricks = 3, glow = 0, t = 0 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -130 -60 L -170 -40" stroke={G.oak} strokeWidth={10} strokeLinecap="round" />
    <path d="M -126 -40 L -110 0 M -40 -40 L -50 0" stroke="#5a5a7a" strokeWidth={8} strokeLinecap="round" />
    <path d="M -140 -100 L 40 -100 L 10 -36 L -120 -36 Z" fill={G.barrow} {...ol(G.barrow)} />
    <path d="M -132 -88 L 30 -88" stroke="#ffffff" strokeWidth={5} opacity={0.4} strokeLinecap="round" />
    <circle cx={30} cy={-26} r={26} fill="#3a3a5a" {...ol("#3a3a5a")} />
    <circle cx={30} cy={-26} r={10} fill="#ffcf2e" {...ol("#ffcf2e", 2)} />
    {Array.from({ length: bricks }, (_, i) => (
      <g key={i} transform={`translate(${-96 + i * 50} ${-122 - (i % 2) * 10})`}>
        {glow > 0 && <rect x={-30} y={-20} width={60} height={38} rx={10} fill="#fff6b0" opacity={glow * (0.6 + 0.3 * Math.sin(t * 5 + i))} />}
        <HeldItem item="brick" />
      </g>
    ))}
  </g>
);

export const Tilly: React.FC<{ t: number; s?: number; mood?: Mood; talk?: number; walk?: number; barrow?: boolean; bricks?: number; glowBricks?: number }> = ({ t, s = 1, mood = "happy", talk = 0, walk, barrow = false, bricks = 3, glowBricks = 0 }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const open = blink(t, 41);
  const step = walk === undefined ? 0 : Math.sin(walk);
  return (
    <g transform={`scale(${s})`} filter={POP}>
      <PopDefs />
      {shadowEl(120)}
      {barrow && <g transform="translate(330 0)"><Wheelbarrow bricks={bricks} glow={glowBricks} t={t} /></g>}
      {/* far legs (darker) */}
      {[-60, 60].map((x, i) => <rect key={x} x={x - 4 - step * 6 * (i ? 1 : -1)} y={-50} width={36} height={50} rx={14} fill={ink(G.turtle, 0.85)} {...ol(G.turtle)} />)}
      {/* neck + head (pushing forward to the right) */}
      <path d="M 70 -84 Q 130 -124 172 -142 L 182 -100 Q 132 -74 86 -48 Z" fill={G.turtle} {...ol(G.turtle)} />
      <g transform="translate(212 -150) scale(1.6)">
        <ellipse cx={0} cy={0} rx={48} ry={40} fill={G.turtle} {...ol(G.turtle)} />
        {/* flowery headscarf over the top and back of her head, knot behind (the eye stays clear) */}
        <path d="M -46 -2 Q -44 -50 4 -44 Q 34 -40 40 -26 Q 0 -30 -26 -10 Q -34 6 -46 -2 Z" fill={G.scarfTilly} {...ol(G.scarfTilly)} />
        {[[-24, -30], [-6, -36], [14, -34], [-34, -14]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.6} fill="#ffffff" />)}
        <path d="M -44 -6 L -66 -2 L -56 10 Z M -44 -6 L -62 -20 L -66 -6 Z" fill={G.scarfTilly} {...ol(G.scarfTilly, 2)} />
        <Eye x={14} y={-4} r={11} open={open} look={[0.6, 0]} happy={mood === "laugh"} lash />
        <ellipse cx={24} cy={16} rx={9} ry={6} fill={P.cheek} opacity={0.6} />
        <Mouth x={32} y={22} w={22} mood={mood} talk={talk} />
      </g>
      {/* shell */}
      <path d="M -130 -46 Q -120 -186 0 -192 Q 120 -186 130 -46 Z" fill={G.shell} {...ol(G.shell)} />
      {[[-62, -110], [0, -150], [62, -110], [-30, -76], [30, -76], [0, -100]].map(([x, y], i) => (
        <path key={i} d={`M ${x - 20} ${y} L ${x - 10} ${y - 18} L ${x + 10} ${y - 18} L ${x + 20} ${y} L ${x + 10} ${y + 18} L ${x - 10} ${y + 18} Z`} fill={i % 2 ? G.shellTile : "#5fe08f"} {...ol(i % 2 ? G.shellTile : "#5fe08f", 2)} />
      ))}
      <path d="M -140 -46 Q 0 -30 140 -46 L 136 -32 Q 0 -16 -136 -32 Z" fill={G.shellTile} {...ol(G.shellTile)} />
      {/* near legs + little arm reaching to the barrow handles */}
      {[-80, 50].map((x, i) => <rect key={x} x={x + step * 6 * (i ? 1 : -1)} y={-46} width={40} height={48} rx={15} fill={G.turtle} {...ol(G.turtle)} />)}
      {barrow && <path d="M 100 -60 Q 140 -60 162 -66" fill="none" stroke={G.turtle} strokeWidth={18} strokeLinecap="round" />}
    </g>
  );
};
