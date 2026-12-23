// Story 17.3 · Part 6 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   MRI     2400-px world, 2005: the scanner (feet out), the rotated-shapes monitor, Berns (plain figure), Flow s29, the
//           brain display with the amygdala (round gateway).
//   CROWDF  4800-px world: Ethan alone vs the manipulator + cardboard people; the phone of fake reviews/likes (Flow s30);
//           Flow s31 (one person breaks away); the LEVEL 7 door (off-screen first).
//   FRIEND  3600-px world: the friend (80 % bad / 20 % good), Ethan "why don't they just leave?", Flow s32; Dutton &
//           Painter (plain figures) and the ABUSE ↔ AFFECTION board (gateway).
//   SLOT    the slot machine with three reels (hearts / frowns / snowflakes), Flow s33 (+ clip).
import React from "react";
import { Glow, T } from "./common";
import { INK, O, PAL } from "./cast";
import { L } from "./qa";
import { NEO, NeonGroup, circleProp, rectProp } from "./neon";
import { FEET, STEP_C } from "./sets1";

const Floor: React.FC<{ readonly w: number; readonly wall: string; readonly floor: string }> = ({ w, wall, floor }) => (
  <>
    <rect x={-100} y={-100} width={w + 200} height={FEET + 100} fill={wall} />
    <rect x={-100} y={FEET} width={w + 200} height={300} fill={floor} />
    <path d={`M -100 ${FEET} L ${w + 100} ${FEET}`} stroke={INK} strokeWidth={2.4} />
    <rect x={-100} y={FEET - 24} width={w + 200} height={24} fill="#f8f3e6" stroke={INK} strokeWidth={2.2} />
  </>
);

// ================================================================== MRI 2005 (2400)
export const MRI = {
  w: 2400,
  ring: { x: 470, y: 560, r: 250 },
  bed: { x0: 560, x1: 980, y: 640 },
  bernsX: 1060,
  monitor: { x: 1290, y: 520, w: 300, h: 200 },
  frame: { x: 470, y: 165, w: 300, h: 169 }, // Flow s29, above the scanner (clear of Berns's head)
  brain: { x: 1640, y: 360, r: 130 }, // the brain display (gateway)
} as const;
const mriNeon = [
  circleProp("mri-ring", MRI.ring.x, MRI.ring.y, MRI.ring.r + 26, NEO.cyan),
  circleProp("mri-brain", MRI.brain.x, MRI.brain.y, MRI.brain.r + 30, NEO.pink),
];
export const MriBack: React.FC = () => {
  const { ring, bed, monitor: m } = MRI;
  return (
    <g>
      <L kind="bg">
        <Floor w={MRI.w} wall="#e4f1fb" floor="#c9d6e8" />
        <Glow x={MRI.brain.x} y={MRI.brain.y} r={420} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <circle cx={ring.x} cy={ring.y} r={ring.r} fill="#f4f6fb" />
          <circle cx={ring.x} cy={ring.y} r={ring.r - 110} fill="#4a4e69" />
          <rect x={ring.x - 120} y={FEET - 60} width={240} height={36} rx={10} fill="#9aa3b5" />
          {/* the bed, sliding out to the right, with a pair of feet */}
          <rect x={ring.x - 40} y={bed.y} width={bed.x1 - ring.x + 40} height={30} rx={10} fill="#dfe8f5" />
          <rect x={bed.x1 - 60} y={bed.y + 30} width={24} height={FEET - bed.y - 54} fill="#9aa3b5" />
          <path d={`M ${bed.x1 - 130} ${bed.y} q 6 -46 22 -46 q 14 0 12 46 Z M ${bed.x1 - 95} ${bed.y} q 6 -40 20 -40 q 14 0 12 40 Z`} fill="#4a3b33" />
          {/* monitor on a stand */}
          <rect x={m.x - 10} y={m.y + m.h / 2} width={20} height={FEET - m.y - m.h / 2 - 24} fill="#9aa3b5" />
          <rect x={m.x - m.w / 2} y={m.y - m.h / 2} width={m.w} height={m.h} rx={12} fill="#2b2d42" />
          <rect x={m.x - m.w / 2 + 14} y={m.y - m.h / 2 + 14} width={m.w - 28} height={m.h - 28} rx={6} fill="#dff3ff" />
          {/* two rotated L-shapes */}
          <path d={`M ${m.x - 100} ${m.y + 40} l 0 -70 l 24 0 l 0 46 l 36 0 l 0 24 Z`} fill="#6aa8ff" transform={`rotate(-20 ${m.x - 80} ${m.y + 10})`} />
          <path d={`M ${m.x + 40} ${m.y + 40} l 0 -70 l 24 0 l 0 46 l 36 0 l 0 24 Z`} fill="#6aa8ff" transform={`rotate(70 ${m.x + 60} ${m.y + 10})`} />
        </g>
        <T x={m.x} y={m.y + 78} t="SAME?" size={26} c={PAL.navy} />
      </L>
      <NeonGroup props={mriNeon} />
    </g>
  );
};
/** The brain display: a side-view brain with the amygdala; `hot` 0–1 lights it, `alarm` adds the THREAT label. */
export const BrainDisplay: React.FC<{ readonly hot: number; readonly alarm: number }> = ({ hot, alarm }) => {
  const { x, y, r } = MRI.brain;
  return (
    <L kind="props">
      <circle cx={x} cy={y} r={r} fill="#ffffff" {...O} strokeWidth={3} />
      <path d={`M ${x - 90} ${y + 20} q -10 -80 60 -95 q 70 -20 110 30 q 30 50 -10 80 q -30 20 -60 10 q -10 40 -40 30 q -10 -30 -30 -30 q -40 0 -30 -25 Z`} fill="#ffc7d8" {...O} strokeWidth={2.4} />
      {hot > 0.01 && (
        <>
          <Glow x={x + 8} y={y + 22} r={60} o={0.7 * hot} c="#ff4d4d" />
          <circle cx={x + 8} cy={y + 22} r={14} fill="#e0312b" opacity={Math.min(1, hot)} {...O} strokeWidth={2} />
        </>
      )}
      {hot > 0.01 && (
        <g opacity={Math.min(1, hot)}>
          <T x={x} y={y + r + 46} t="AMYGDALA" size={32} c="#b23a2a" />
          <T x={x} y={y + r + 82} t="FEAR · THREAT" size={26} c={PAL.navy} />
        </g>
      )}
      {alarm > 0.01 && (
        <g opacity={Math.min(1, alarm)} transform={`translate(${x + r - 10} ${y - r + 10})`}>
          <path d="M 0 -34 L 32 24 L -32 24 Z" fill="#ffd23f" {...O} strokeWidth={2.6} />
          <T x={0} y={18} t="!" size={34} c={INK} />
        </g>
      )}
    </L>
  );
};
export const MRI_GATE = MRI.brain;

// ================================================================== CROWD FACTORY (4800)
export const CROWDF = {
  w: 5000,
  ethanX: 450,
  allyX: 700,
  manipX: 1150,
  cutouts: [1400, 1560, 1720] as const,
  frameA: { x: 225, y: 175, w: 280, h: 158 }, // Flow s31 (fades in on the counter-move, no tube), clear of Ethan's hair
  phone: { x: 2700, y: 480, w: 420, h: 640 },
  frameB: { x: 3150, y: 300, w: 340, h: 191 }, // Flow s30
  door: { x: 4300, top: 360, w: 260 }, // Flow s30 stays off-screen in the held door shot
  camB: 2800, // the cardboard crowd stays off-screen on the left
} as const;
export const CROWDF_DOOR = { x: CROWDF.door.x - CROWDF.door.w / 2, y: CROWDF.door.top, w: CROWDF.door.w, h: FEET - CROWDF.door.top } as const;
const crowdNeon = [
  rectProp("cf-phone", CROWDF.phone.x - CROWDF.phone.w / 2 - 26, CROWDF.phone.y - CROWDF.phone.h / 2 - 26, CROWDF.phone.w + 52, CROWDF.phone.h + 52, 40, NEO.cyan),
  rectProp("cf-frameB", CROWDF.frameB.x - CROWDF.frameB.w / 2 - 22, CROWDF.frameB.y - CROWDF.frameB.h / 2 - 22, CROWDF.frameB.w + 44, CROWDF.frameB.h + 44, 18, NEO.purple),
  rectProp("cf-door", CROWDF.door.x - CROWDF.door.w / 2 - 34, CROWDF.door.top - 34, CROWDF.door.w + 68, FEET - CROWDF.door.top + 10, 18, NEO.gold),
];
export const CrowdBack: React.FC = () => {
  const { door } = CROWDF;
  return (
    <g>
      <L kind="bg">
        <Floor w={CROWDF.w} wall="#fff4d6" floor="#b6cfe8" />
        {/* the far end gets darker: "the deepest, darkest end" */}
        <rect x={3900} y={-100} width={1200} height={FEET + 100} fill="#e3dcf5" /> {/* starts beyond the phone shot (view ends 3760) */}
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={door.x - door.w / 2 - 18} y={door.top - 18} width={door.w + 36} height={FEET - door.top + 18} rx={10} fill="#f8f3e6" />
          <rect x={door.x - door.w / 2} y={door.top} width={door.w} height={FEET - door.top} rx={6} fill={STEP_C[6]} />
          <rect x={door.x - 90} y={door.top + 36} width={180} height={84} rx={12} fill="#ffffff" />
          <circle cx={door.x - door.w / 2 + 36} cy={door.top + 320} r={13} fill={PAL.mustard} />
        </g>
        <T x={door.x} y={door.top + 94} t="LEVEL 7" size={36} c={PAL.navy} />
      </L>
      <NeonGroup props={crowdNeon} />
    </g>
  );
};
/** A flat cardboard person on a wooden foot (a manufactured crowd member); `p` raises it, `o` fades it. */
export const Cutout: React.FC<{ readonly x: number; readonly p: number; readonly o?: number }> = ({ x, p, o = 1 }) => {
  if (p <= 0.01 || o <= 0.01) return null;
  const h = 600 * Math.min(1, p);
  const top = FEET - 30 - h;
  return (
    <L kind="props">
      <g opacity={Math.min(1, o)} {...O} strokeWidth={2.6}>
        <path d={`M ${x - 60} ${FEET - 4} L ${x} ${FEET - 34} L ${x + 60} ${FEET - 4} Z`} fill="#a86b42" />
        {p > 0.3 && (
          <path d={`M ${x - 22} ${top + 120} q -10 -100 22 -116 q 34 14 22 116 L ${x + 70} ${top + 160} L ${x + 64} ${top + 380} L ${x + 30} ${top + 380} L ${x + 26} ${FEET - 34} L ${x - 26} ${FEET - 34} L ${x - 30} ${top + 380} L ${x - 64} ${top + 380} L ${x - 70} ${top + 160} Z`} fill="#c9b18a" />
        )}
        {p > 0.3 && <circle cx={x} cy={top + 60} r={48} fill="#d8c29b" />}
        {p > 0.3 && <path d={`M ${x - 16} ${top + 70} q 16 12 32 0`} fill="none" strokeWidth={3} />}
      </g>
    </L>
  );
};
/** The phone: five-star rows marked BOT, a like counter, `k` 0–1 fills it, `likes` the number shown. */
export const FakePhone: React.FC<{ readonly k: number; readonly likes: string; readonly bots: number }> = ({ k, likes, bots }) => {
  const { x, y, w, h } = CROWDF.phone;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const rows = Math.round(4 * Math.min(1, k));
  const star = (cx: number, cy: number, r: number) =>
    `M ${cx} ${cy - r} ${Array.from({ length: 9 }, (_, i) => {
      const a = ((i + 1) * Math.PI) / 5 - Math.PI / 2;
      const rr = i % 2 === 0 ? r * 0.45 : r;
      return `L ${cx + Math.cos(a) * rr} ${cy + Math.sin(a) * rr}`;
    }).join(" ")} Z`;
  return (
    <L kind="props">
      <g {...O} strokeWidth={3}>
        <rect x={x0} y={y0} width={w} height={h} rx={48} fill="#2b2d42" />
        <rect x={x0 + 20} y={y0 + 50} width={w - 40} height={h - 100} rx={20} fill="#ffffff" />
      </g>
      {Array.from({ length: rows }, (_, r) => (
        <g key={r}>
          {Array.from({ length: 5 }, (_, i) => (
            <path key={i} d={star(x0 + 70 + i * 46, y0 + 120 + r * 92, 18)} fill="#ffd23f" {...O} strokeWidth={1.8} />
          ))}
          {bots > 0.01 && (
            <g opacity={Math.min(1, bots)}>
              <rect x={x0 + 300} y={y0 + 102 + r * 92} width={70} height={36} rx={8} fill="#ff8c8c" {...O} strokeWidth={2} />
              <T x={x0 + 335} y={y0 + 128 + r * 92} t="BOT" size={22} c="#ffffff" />
            </g>
          )}
        </g>
      ))}
      {k > 0.5 && (
        <g>
          <path d={`M ${x - 110} ${y0 + h - 120} c -24 -26 -2 -52 22 -36 c 24 -16 46 10 22 36 l -22 22 Z`} fill="#ff6b9a" {...O} strokeWidth={2} />
          <T x={x + 30} y={y0 + h - 104} t={likes} size={40} c={PAL.navy} />
        </g>
      )}
    </L>
  );
};

// ================================================================== FRIEND (3600)
export const FRIEND = {
  w: 3600,
  ethanX: 450,
  friendX: 1250,
  bar: { x: 1250, y: 150, w: 520, h: 64 },
  frameA: { x: 1680, y: 450, w: 300, h: 169 }, // Flow s32 (fades, no tube)
  dutton: 2200,
  painter: 2420,
  board: { x: 2860, y: 400, w: 440, h: 300 }, // ABUSE ↔ AFFECTION (gateway)
  camB: 2560,
} as const;
const friendNeon = [rectProp("fr-board", FRIEND.board.x - FRIEND.board.w / 2 - 24, FRIEND.board.y - FRIEND.board.h / 2 - 24, FRIEND.board.w + 48, FRIEND.board.h + 48, 20, NEO.pink)];
export const FriendBack: React.FC = () => (
  <g>
    <L kind="bg">
      <Floor w={FRIEND.w} wall="#ffe9ef" floor="#c7b9e8" />
    </L>
    <NeonGroup props={friendNeon} />
  </g>
);
/** 80 % bad / 20 % good bar (coral vs blue + labels: never colour alone). */
export const BadGoodBar: React.FC<{ readonly p: number }> = ({ p }) => {
  if (p <= 0.01) return null;
  const { x, y, w, h } = FRIEND.bar;
  const x0 = x - w / 2;
  return (
    <L kind="overlay">
      <g opacity={Math.min(1, p * 1.5)}>
        <rect x={x0} y={y - h / 2} width={w * 0.8 * Math.min(1, p)} height={h} rx={10} fill="#ff8c8c" {...O} strokeWidth={2.4} />
        <rect x={x0 + w * 0.8} y={y - h / 2} width={w * 0.2} height={h} rx={10} fill="#6aa8ff" opacity={p > 0.9 ? 1 : 0} {...O} strokeWidth={2.4} />
        <T x={x0 + w * 0.4} y={y + 11} t="80% TREATED BADLY" size={26} c="#5c1414" />
        {p > 0.9 && <T x={x0 + w * 0.9} y={y + 11} t="20%" size={26} c="#0b2a5c" />}
      </g>
    </L>
  );
};
/** The board: a line that zig-zags between ABUSE (low) and AFFECTION (high), drawn `k` 0–1. */
export const SwingBoard: React.FC<{ readonly k: number }> = ({ k }) => {
  const { x, y, w, h } = FRIEND.board;
  const x0 = x - w / 2;
  const y0 = y - h / 2;
  const pts = [0, 1, 0, 1, 0.1, 1, 0].map((v, i) => [x0 + 50 + i * ((w - 100) / 6), y0 + h - 70 - v * (h - 140)] as const);
  const n = Math.max(2, Math.round(pts.length * Math.min(1, k)));
  return (
    <L kind="props">
      <rect x={x0} y={y0} width={w} height={h} rx={14} fill="#ffffff" {...O} strokeWidth={2.8} />
      <T x={x0 + 24} y={y0 + 46} t="AFFECTION" size={24} c="#2563eb" anchor="start" />
      <T x={x0 + 24} y={y0 + h - 20} t="ABUSE" size={24} c="#b23a2a" anchor="start" />
      {k > 0.01 && <path d={pts.slice(0, n).map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ")} fill="none" stroke="#c34a8a" strokeWidth={8} strokeLinejoin="round" />}
    </L>
  );
};
export const FRIEND_GATE = { x: FRIEND.board.x - FRIEND.board.w / 2, y: FRIEND.board.y - FRIEND.board.h / 2, w: FRIEND.board.w, h: FRIEND.board.h } as const;

// ================================================================== SLOT (1920)
export const SLOT = {
  machine: { x: 960, y: 500, w: 560, h: 640 },
  frame: { x: 1610, y: 300, w: 380, h: 214 }, // Flow s33 (+ clip)
  hostX: 300,
} as const;
const slotNeon = [
  rectProp("slot-machine", SLOT.machine.x - SLOT.machine.w / 2 - 26, SLOT.machine.y - SLOT.machine.h / 2 - 26, SLOT.machine.w + 52, SLOT.machine.h + 52, 40, NEO.gold),
  rectProp("slot-frame", SLOT.frame.x - SLOT.frame.w / 2 - 24, SLOT.frame.y - SLOT.frame.h / 2 - 24, SLOT.frame.w + 48, SLOT.frame.h + 48, 20, NEO.purple),
];
export const SlotBack: React.FC = () => {
  const { x, y, w, h } = SLOT.machine;
  return (
    <g>
      <L kind="bg">
        <Floor w={1920} wall="#fdf0ff" floor="#e3b66b" />
        <Glow x={x} y={y} r={560} o={0.35} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={3}>
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={40} fill="#e0414f" />
          <rect x={x - w / 2 + 30} y={y - h / 2 + 30} width={w - 60} height={110} rx={20} fill="#ffd23f" />
          <rect x={x - w / 2 + 40} y={y - 80} width={w - 80} height={200} rx={16} fill="#2b2d42" />
          <rect x={x - 90} y={y + h / 2 - 150} width={180} height={60} rx={12} fill="#2b2d42" />
          <rect x={x - w / 2 - 20} y={y + h / 2 - 20} width={w + 40} height={30} rx={10} fill="#9aa3b5" />
          <rect x={x - 40} y={y + h / 2 + 10} width={80} height={FEET - y - h / 2 - 34} fill="#9aa3b5" />
        </g>
        <T x={x} y={y - h / 2 + 104} t="REWARD?" size={54} c="#b23a2a" />
      </L>
      <NeonGroup props={slotNeon} />
    </g>
  );
};
export type Glyph = "heart" | "frown" | "snow" | "smile";
const GlyphShape: React.FC<{ readonly g: Glyph; readonly x: number; readonly y: number }> = ({ g, x, y }) => {
  if (g === "heart") return <path d={`M ${x} ${y + 40} C ${x - 70} ${y - 10} ${x - 40} ${y - 60} ${x} ${y - 24} C ${x + 40} ${y - 60} ${x + 70} ${y - 10} ${x} ${y + 40} Z`} fill="#ff6b9a" {...O} strokeWidth={2.6} />;
  if (g === "snow")
    return (
      <g {...O} strokeWidth={6} stroke="#4fa3e0">
        {[0, 60, 120].map((a) => (
          <path key={a} d={`M ${x - 40} ${y} L ${x + 40} ${y}`} transform={`rotate(${a} ${x} ${y})`} />
        ))}
      </g>
    );
  return (
    <g {...O} strokeWidth={2.6}>
      <circle cx={x} cy={y} r={40} fill={g === "smile" ? "#ffe27a" : "#c9b6f2"} />
      <circle cx={x - 13} cy={y - 8} r={5} fill={INK} />
      <circle cx={x + 13} cy={y - 8} r={5} fill={INK} />
      <path d={g === "smile" ? `M ${x - 18} ${y + 10} q 18 16 36 0` : `M ${x - 18} ${y + 20} q 18 -16 36 0`} fill="none" strokeWidth={4} />
    </g>
  );
};
/** The three reel windows; each shows a glyph, `spin` blurs them (a spin in progress). */
export const Reels: React.FC<{ readonly g: readonly [Glyph, Glyph, Glyph]; readonly spin: number }> = ({ g, spin }) => {
  const { x, y } = SLOT.machine;
  return (
    <L kind="props">
      {[-1, 0, 1].map((i) => (
        <g key={i}>
          <rect x={x + i * 150 - 62} y={y - 64} width={124} height={168} rx={10} fill="#ffffff" {...O} strokeWidth={2.4} />
          <g opacity={spin > 0.5 ? 0.35 : 1}>
            <GlyphShape g={g[i + 1]} x={x + i * 150} y={y + 20} />
          </g>
          {spin > 0.5 && <path d={`M ${x + i * 150 - 50} ${y - 20} L ${x + i * 150 + 50} ${y - 20} M ${x + i * 150 - 50} ${y + 20} L ${x + i * 150 + 50} ${y + 20} M ${x + i * 150 - 50} ${y + 60} L ${x + i * 150 + 50} ${y + 60}`} stroke="#9aa3b5" strokeWidth={6} />}
        </g>
      ))}
    </L>
  );
};
/** The lever on the right side; `pull` 0–1 pulls it down. */
export const Lever: React.FC<{ readonly pull: number }> = ({ pull }) => {
  const { x, y, w } = SLOT.machine;
  const bx = x + w / 2 + 20;
  const a = -60 + 100 * pull;
  const ex = bx + Math.cos((a * Math.PI) / 180) * 160;
  const ey = y + Math.sin((a * Math.PI) / 180) * 160;
  return (
    <L kind="props">
      <g {...O} strokeWidth={2.8}>
        <rect x={bx - 10} y={y - 20} width={30} height={60} rx={10} fill="#9aa3b5" />
        <path d={`M ${bx + 5} ${y + 10} L ${ex} ${ey}`} strokeWidth={14} stroke="#9aa3b5" />
        <circle cx={ex} cy={ey} r={30} fill="#e0414f" />
      </g>
    </L>
  );
};

/** The stress gauge left of the machine (Part 7): CORTISOL + ADRENALINE, `k` 0–1. */
export const StressGauge: React.FC<{ readonly k: number }> = ({ k }) => {
  if (k <= 0.01) return null;
  const x = 470;
  const top = 250;
  const h = 330;
  return (
    <L kind="props">
      <g opacity={Math.min(1, k * 3)}>
        <rect x={x - 30} y={top} width={60} height={h} rx={30} fill="#ffffff" {...O} strokeWidth={2.8} />
        <rect x={x - 18} y={top + h - 12 - (h - 24) * Math.min(1, k)} width={36} height={(h - 24) * Math.min(1, k)} rx={18} fill="#ff6b6b" stroke="none" />
        <T x={x} y={top - 24} t="STRESS" size={28} c={PAL.navy} />
      </g>
    </L>
  );
};
