// Story 18.1 — places used in more than one part: SHAFT (the tall ladder of seven levels, a vertical world), MIND (the
// Pink Brain's office inside Ethan's skull) and BEDROOM (Ethan's room, day or night).
import React from "react";
import { Brain, INK, O, PAL } from "./cast";
import { Glow, T } from "./common";
import { Door, FEET, Fl, Fr, Now, Room, frNeon } from "./base";
import { NEO, NeonGroup, rectProp } from "./neon";
import { L } from "./qa";

// ================================================================== SHAFT (1920 × 5660): level 1 at the bottom, 7 at the top
const STEP = 760;
export const SHAFT = { w: 1920, h: 5660, doorX: 760, doorW: 220, ladderX: 330, flow: { x: 1450, w: 533, h: 300, up: 408 } } as const;
/** floor y of level i (0 = Level 1) */
export const fl = (i: number) => 5460 - STEP * i;
/** camera focus y that puts level i's floor at the usual FEET line */
export const camY = (i: number) => fl(i) - (FEET - 540);
export const LEVEL_C = ["#ffd23f", "#ff9f45", "#ff7f7f", "#f07bc4", "#a78bfa", "#5b9cf5", "#2ec4c6"] as const;
const LEVEL_BG = ["#fff3c4", "#ffe2bf", "#ffd3cd", "#fbd3ef", "#e2d8ff", "#cfe2ff", "#c8f3ef"] as const;
export const doorRect = (i: number): Fr => ({ x: SHAFT.doorX - SHAFT.doorW / 2, y: fl(i) - 440, w: SHAFT.doorW, h: 440 });
const shaftNeon = [
  ...LEVEL_C.map((_, i) => rectProp(`shaft-door${i + 1}`, SHAFT.doorX - SHAFT.doorW / 2 - 34, fl(i) - 474, SHAFT.doorW + 68, 464, 18, [NEO.orange, NEO.pink, NEO.cyan, NEO.purple, NEO.blue, NEO.gold, NEO.pink][i])),
  frNeon("shaft-flow", { ...SHAFT.flow, y: fl(0) - SHAFT.flow.up }, NEO.purple),
];
export const ShaftBack: React.FC<Now & { readonly open?: (i: number) => number; readonly flow?: boolean }> = ({ now, open = () => 0, flow = true }) => (
  <g>
    <L kind="bg">
      {LEVEL_BG.map((c, i) => <rect key={c} x={-100} y={fl(i) - (i === 6 ? STEP + 400 : STEP)} width={2120} height={STEP + (i === 6 ? 400 : 0)} fill={c} />)}
      <rect x={-100} y={fl(0)} width={2120} height={500} fill="#e9b872" />
      {LEVEL_C.map((c, i) => (
        <g key={c} {...O} strokeWidth={2.6}>
          <rect x={-100} y={fl(i)} width={2120} height={34} fill={c} />
          <rect x={-100} y={fl(i)} width={2120} height={10} fill="#ffffff" opacity={0.5} stroke="none" />
        </g>
      ))}
    </L>
    <L kind="props">
      {/* the ladder, through a hatch in every floor */}
      <g {...O} strokeWidth={2.6}>
        {LEVEL_C.slice(1).map((_, i) => <rect key={i} x={SHAFT.ladderX - 100} y={fl(i + 1) - 4} width={200} height={42} rx={8} fill="#5b4a7d" />)}
        {Array.from({ length: Math.floor((fl(0) - fl(6) + 210) / 62) }, (_, i) => <rect key={i} x={SHAFT.ladderX - 58} y={fl(0) - 58 - i * 62} width={116} height={15} rx={7} fill="#d99a5b" />)}
        {[-1, 1].map((s) => <rect key={s} x={SHAFT.ladderX + s * 66 - 11} y={fl(6) - 230} width={22} height={fl(0) - fl(6) + 230} rx={10} fill="#b87842" />)}
      </g>
      {LEVEL_C.map((c, i) => <Door key={c} x={SHAFT.doorX} top={fl(i) - 440} w={SHAFT.doorW} c={c} t={String(i + 1)} feet={fl(i)} open={open(i)} />)}
    </L>
    <NeonGroup props={flow ? shaftNeon : shaftNeon.slice(0, 7)} />
    {flow && <Fl now={now} n={7} f={{ ...SHAFT.flow, y: fl(0) - SHAFT.flow.up }} />}
  </g>
);

// ================================================================== MIND (1920)
export const MIND = { brainX: 490, brainS: 1.95, screen: { x: 1270, y: 400, w: 640, h: 400 }, hostX: 1800 } as const;
/** where the Brain's hand is (side −1 left, +1 right) */
export const brainHand = (x: number, y: number, s: number, side: 1 | -1, ang: number) => {
  const a = (Math.max(ang, 5) * Math.PI) / 180;
  return { x: x + side * s * (104 + Math.sin(a) * 80), y: y + s * (-170 + Math.cos(a) * 80) };
};
const mindNeon = [
  rectProp("mind-screen", MIND.screen.x - MIND.screen.w / 2 - 34, MIND.screen.y - MIND.screen.h / 2 - 34, MIND.screen.w + 68, MIND.screen.h + 68, 28, NEO.purple),
];
/** The office: skull-pink walls, a desk with the dream computer. `children` = what is on the screen (centre origin). */
export const MindBack: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => {
  const { x, y, w, h } = MIND.screen;
  return (
    <g>
      <Room w={1920} wall="#ffd6e4" floor="#c9a6f2" />
      <L kind="bg">
        <path d={`M -100 ${FEET - 24} L -100 330 Q 60 -60 960 -70 Q 1860 -60 2020 330 L 2020 ${FEET - 24} Z`} fill="#ffe9f0" stroke="#f3a9c3" strokeWidth={10} />
        <Glow x={x} y={y} r={620} o={0.45} c="#fff7d6" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={x - w / 2 - 40} y={690} width={w + 80} height={30} rx={8} fill="#ffffff" />
          <path d={`M ${x - w / 2 - 10} 720 L ${x - w / 2 - 10} ${FEET - 4} M ${x + w / 2 + 10} 720 L ${x + w / 2 + 10} ${FEET - 4}`} strokeWidth={16} stroke="#8a5fbf" />
          <path d={`M ${x - 50} ${y + h / 2 + 8} L ${x - 70} 690 L ${x + 70} 690 L ${x + 50} ${y + h / 2 + 8} Z`} fill="#c0c7d4" />
          <rect x={x - w / 2 - 18} y={y - h / 2 - 18} width={w + 36} height={h + 36} rx={24} fill="#f4f7ff" />
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={12} fill="#2b2f73" />
        </g>
      </L>
      <NeonGroup props={mindNeon} />
      <L kind="props"><g transform={`translate(${x} ${y})`}>{children}</g></L>
    </g>
  );
};
export const PinkBrain: React.FC<{ readonly mood?: "happy" | "neutral" | "shock" | "worried" | "sad" | "scared"; readonly la?: number; readonly ra?: number; readonly rh?: React.ReactNode; readonly lh?: React.ReactNode; readonly look?: number }> = ({ mood = "neutral", la = 20, ra = 20, rh, lh }) => {
  const { brainX: x, brainS: s } = MIND;
  const r = brainHand(x, FEET, s, 1, ra);
  const l = brainHand(x, FEET, s, -1, la);
  return (
    <g>
      <Brain x={x} y={FEET} scale={s} mood={mood} leftArm={la} rightArm={ra} />
      {rh && <L kind="props"><g transform={`translate(${r.x} ${r.y})`}>{rh}</g></L>}
      {lh && <L kind="props"><g transform={`translate(${l.x} ${l.y})`}>{lh}</g></L>}
    </g>
  );
};
export const Clipboard: React.FC = () => (
  <g {...O} strokeWidth={2.6} transform="translate(20 -16) rotate(8)">
    <rect x={-46} y={-70} width={104} height={134} rx={8} fill="#b87842" />
    <rect x={-36} y={-54} width={84} height={110} rx={3} fill="#ffffff" />
    <rect x={-16} y={-80} width={44} height={22} rx={6} fill="#c0c7d4" />
    <path d="M -24 -32 L 36 -32 M -24 -12 L 30 -12 M -24 8 L 36 8 M -24 28 L 14 28" stroke="#8b93a7" strokeWidth={5} />
  </g>
);

// ================================================================== BEDROOM (1920): the bed on the left seen from the side
/** Seated hips are 98 × scale above the floor. */
export const SEAT_Y = FEET - 181;
export const BEDROOM = { bedR: 700, sitX: 626, tableX: 912, flow: { x: 1370, y: 330, w: 680, h: 383 }, hostX: 1730 } as const;
const roomNeon = [frNeon("bed-flow", BEDROOM.flow, NEO.cyan), rectProp("bed-window", 122, 130, 316, 330, 18, NEO.gold)];
export const BedroomBack: React.FC<{ readonly night?: boolean; readonly clock?: React.ReactNode }> = ({ night, clock }) => (
  <g>
    <Room w={1920} wall={night ? "#b9c6ff" : "#ffe9c9"} floor={night ? "#8a86d8" : "#e0a56d"} />
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={140} y={148} width={280} height={294} rx={10} fill="#ffffff" />
        <rect x={156} y={164} width={248} height={262} fill={night ? "#3a4190" : "#9fdcff"} />
        <circle cx={330} cy={240} r={40} fill={night ? "#fff3c4" : "#ffd23f"} />
        <path d="M 280 164 L 280 426 M 156 296 L 404 296" stroke="#ffffff" strokeWidth={12} />
        {/* bed, side view */}
        <rect x={60} y={SEAT_Y - 190} width={34} height={FEET - SEAT_Y + 186} rx={12} fill="#b87842" />
        <rect x={84} y={SEAT_Y + 60} width={BEDROOM.bedR - 90} height={46} rx={8} fill="#c98b5c" />
        <rect x={BEDROOM.bedR - 50} y={SEAT_Y + 100} width={26} height={FEET - SEAT_Y - 104} fill="#b87842" />
        <rect x={84} y={SEAT_Y} width={BEDROOM.bedR - 84} height={66} rx={20} fill="#ffffff" />
        <path d={`M 98 ${SEAT_Y + 4} Q 84 ${SEAT_Y - 84} 150 ${SEAT_Y - 80} Q 250 ${SEAT_Y - 60} 262 ${SEAT_Y - 14} Q 262 ${SEAT_Y + 6} 240 ${SEAT_Y + 6} Z`} fill="#eaf1ff" />
        <path d={`M 250 ${SEAT_Y + 62} Q 240 ${SEAT_Y - 34} 330 ${SEAT_Y - 26} Q 430 ${SEAT_Y - 44} 520 ${SEAT_Y - 12} L 530 ${SEAT_Y + 62} Z`} fill="#8f9bff" />
        {/* night table */}
        <rect x={BEDROOM.tableX - 66} y={690} width={132} height={20} rx={6} fill="#c98b5c" />
        <rect x={BEDROOM.tableX - 54} y={710} width={108} height={FEET - 714} fill="#d99a5b" />
        <circle cx={BEDROOM.tableX} cy={790} r={8} fill={PAL.mustard} />
      </g>
    </L>
    <L kind="props"><g transform={`translate(${BEDROOM.tableX} 662)`}>{clock}</g></L>
    <NeonGroup props={roomNeon} />
  </g>
);
export const Page: React.FC<{ readonly top: string; readonly big: string; readonly c: string }> = ({ top, big, c }) => (
  <g {...O} strokeWidth={2.8}>
    <rect x={-120} y={-130} width={240} height={270} rx={14} fill="#ffffff" />
    <path d="M -120 -66 L -120 -116 Q -120 -130 -106 -130 L 106 -130 Q 120 -130 120 -116 L 120 -66 Z" fill={c} />
    <T x={0} y={-82} t={top} size={34} c="#ffffff" />
    <T x={0} y={60} t={big} size={92} c={PAL.navy} />
    <path d="M -60 -146 L -60 -114 M 60 -146 L 60 -114" strokeWidth={9} stroke={INK} />
  </g>
);
