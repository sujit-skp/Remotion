// Story 17.3 · Part 4 sets (Claude, 2026-12-22). Bright worlds, 2–4 props each, own neon tubes.
//   PLAZA  a town wall: a loudspeaker on a pole (round gateway: its horn) repeating one false claim at Ethan.
//   LAB77  3100-px world, 1977: Hasher, Goldstein & Toppino (plain figures), the journal cover, Flow s20 → the board of
//          60 statements (half true / half false), the FEELS-TRUE meter, the lamp that dims (round gateway).
//   LAZY   inside the head: the Brain on a sofa, the fluency slide (a claim sliding faster each time), FAMILIAR = TRUE
//          (gateway: the MUST BE TRUE card).
//   ROOM   3800-px world: the TV (Flow s21, jingles), Ethan + the partner (Flow s22), the LEVEL 5 door (off-screen first).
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

// ================================================================== PLAZA (1920)
export const PLAZA = {
  ethanX: 520,
  horn: { x: 1110, y: 306, r: 80 }, // the loudspeaker's mouth (gateway)
  poleX: 1290,
  hostX: 1760,
  bubble: { x: 840, y: 150 },
  think: { x: 290, y: 160, w: 300, h: 150 }, // ≥ 60 px under the top edge, clear of his head
} as const;
const plazaNeon = [circleProp("plaza-horn", PLAZA.horn.x, PLAZA.horn.y, PLAZA.horn.r + 30, NEO.cyan)];
export const PlazaBack: React.FC = () => {
  const { horn, poleX } = PLAZA;
  return (
    <g>
      <L kind="bg">
        <Floor w={1920} wall="#ffe9d6" floor="#cfd8e3" />
        <Glow x={horn.x} y={horn.y} r={420} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={poleX - 14} y={horn.y} width={28} height={FEET - horn.y - 20} fill="#9aa3b5" />
          <rect x={poleX - 70} y={FEET - 30} width={140} height={22} rx={8} fill="#9aa3b5" />
          {/* the horn: narrow at the pole, wide mouth to the left */}
          <path d={`M ${poleX - 10} ${horn.y - 30} L ${horn.x + 10} ${horn.y - horn.r} L ${horn.x + 10} ${horn.y + horn.r} L ${poleX - 10} ${horn.y + 30} Z`} fill="#e9b949" />
          <rect x={poleX - 20} y={horn.y - 38} width={46} height={76} rx={10} fill="#4a4e69" />
          <ellipse cx={horn.x} cy={horn.y} rx={26} ry={horn.r} fill="#ffd23f" />
          <ellipse cx={horn.x + 2} cy={horn.y} rx={12} ry={horn.r * 0.55} fill="#4a4e69" />
        </g>
      </L>
      <NeonGroup props={plazaNeon} />
    </g>
  );
};
export const PLAZA_GATE = PLAZA.horn;

// ================================================================== LAB 1977 (3100)
export const LAB77 = {
  w: 3100,
  people: [220, 440, 660] as const, // Hasher, Goldstein, Toppino
  journal: { x: 1040, y: 400, w: 330, h: 420 }, // off-screen in the board shot
  frame: { x: 1600, y: 300, w: 440, h: 248 }, // Flow s20
  hostX: 1310,
  board: { x: 2380, y: 360, w: 820, h: 440 }, // its neon stays off-screen in the opening shot
  meter: { x: 2960, top: 200, h: 440 }, // its label clear of the board's neon
  lamp: { x: 2500, y: 720, r: 52 }, // the dimmer lamp (gateway into the lazy brain)
  cam: 2220,
} as const;
const lab77Neon = [
  rectProp("lab77-frame", LAB77.frame.x - LAB77.frame.w / 2 - 24, LAB77.frame.y - LAB77.frame.h / 2 - 24, LAB77.frame.w + 48, LAB77.frame.h + 48, 20, NEO.purple),
  rectProp("lab77-board", LAB77.board.x - LAB77.board.w / 2 - 26, LAB77.board.y - LAB77.board.h / 2 - 26, LAB77.board.w + 52, LAB77.board.h + 52, 22, NEO.gold),
  circleProp("lab77-lamp", LAB77.lamp.x, LAB77.lamp.y, LAB77.lamp.r + 34, NEO.orange),
];
export const Lab77Back: React.FC = () => {
  const { journal: j, board: b, meter: m } = LAB77;
  return (
    <g>
      <L kind="bg">
        <Floor w={LAB77.w} wall="#e8f7ec" floor="#d9a66b" />
        <Glow x={b.x} y={b.y} r={620} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        {/* the journal cover, framed on the wall */}
        <g {...O} strokeWidth={2.8}>
          <rect x={j.x - j.w / 2 - 12} y={j.y - j.h / 2 - 12} width={j.w + 24} height={j.h + 24} rx={10} fill="#c98b5c" />
          <rect x={j.x - j.w / 2} y={j.y - j.h / 2} width={j.w} height={j.h} rx={6} fill="#3d5a80" />
          <rect x={j.x - j.w / 2 + 24} y={j.y - j.h / 2 + 30} width={j.w - 48} height={150} rx={6} fill="#f4f1ea" />
        </g>
        <T x={j.x} y={j.y - j.h / 2 + 72} t="JOURNAL OF" size={26} c={PAL.navy} />
        <T x={j.x} y={j.y - j.h / 2 + 110} t="VERBAL LEARNING &" size={26} c={PAL.navy} />
        <T x={j.x} y={j.y - j.h / 2 + 148} t="VERBAL BEHAVIOR" size={26} c={PAL.navy} />
        <T x={j.x} y={j.y + 80} t="1977" size={56} c="#ffd23f" />
        <T x={j.x} y={j.y + 150} t="VOL. 16" size={30} c="#f4f1ea" />
        {/* the board */}
        <g {...O} strokeWidth={2.8}>
          <rect x={b.x - b.w / 2 - 14} y={b.y - b.h / 2 - 14} width={b.w + 28} height={b.h + 28} rx={18} fill="#9aa3b5" />
          <rect x={b.x - b.w / 2} y={b.y - b.h / 2} width={b.w} height={b.h} rx={10} fill="#ffffff" />
        </g>
        {/* the meter: a tube with a bulb */}
        <g {...O} strokeWidth={2.8}>
          <rect x={m.x - 34} y={m.top} width={68} height={m.h} rx={34} fill="#ffffff" />
          <circle cx={m.x} cy={m.top + m.h + 30} r={52} fill="#ff6b6b" />
        </g>
        <T x={m.x} y={m.top - 30} t="FEELS TRUE" size={30} c={PAL.navy} />
      </L>
      <NeonGroup props={lab77Neon} />
    </g>
  );
};
/** The 60 statement cards (10 × 6). `p` 0–1 deals them, `tf` 0–1 colours them true / false, `rep` 0–1 marks the
 *  repeated ones (every third card) with ×3. */
export const StatementBoard: React.FC<{ readonly p: number; readonly tf: number; readonly rep: number; readonly hot: number }> = ({ p, tf, rep, hot }) => {
  const { x, y, w, h } = LAB77.board;
  const cw = 64;
  const ch = 50;
  const gx = (w - 60 - cw * 10) / 9;
  const gy = (h - 60 - ch * 6) / 5;
  const shown = Math.round(60 * Math.min(1, p));
  return (
    <L kind="props">
      {Array.from({ length: shown }, (_, i) => {
        const c = i % 10;
        const r = Math.floor(i / 10);
        const cx = x - w / 2 + 30 + c * (cw + gx);
        const cy = y - h / 2 + 30 + r * (ch + gy);
        const isTrue = (i * 37) % 60 < 30; // exactly 30 true / 30 false, scattered (37 is coprime with 60)
        const fill = tf > 0.01 ? (isTrue ? "#cfe3ff" : "#ffd9c2") : "#f4f1ea";
        const isHot = i === 8 && hot > 0.01; // a FALSE card that was repeated (×3)
        return (
          <g key={i}>
            <rect x={cx} y={cy} width={cw} height={ch} rx={6} fill={fill} {...O} strokeWidth={isHot ? 5 : 2} stroke={isHot ? "#e0312b" : INK} />
            {tf > 0.01 && <T x={cx + cw / 2} y={cy + 34} t={isTrue ? "T" : "F"} size={26} c={isTrue ? "#2563eb" : "#d9480f"} />}
            {rep > 0.01 && i % 3 === 2 && (
              <g opacity={Math.min(1, rep)}>
                <circle cx={cx + cw - 4} cy={cy + 4} r={14} fill="#ffd23f" {...O} strokeWidth={1.8} />
                <T x={cx + cw - 4} y={cy + 11} t="×3" size={16} c={PAL.navy} />
              </g>
            )}
          </g>
        );
      })}
    </L>
  );
};
/** The FEELS-TRUE level in the meter, `k` 0–1. */
export const MeterFill: React.FC<{ readonly k: number }> = ({ k }) => {
  const { x, top, h } = LAB77.meter;
  const fh = (h - 20) * Math.min(1, k);
  return (
    <L kind="props">
      <rect x={x - 22} y={top + h - 10 - fh} width={44} height={fh + 40} rx={22} fill="#ff6b6b" stroke="none" />
      {[0.25, 0.5, 0.75].map((t) => (
        <path key={t} d={`M ${x + 34} ${top + h - (h - 20) * t} L ${x + 54} ${top + h - (h - 20) * t}`} stroke={INK} strokeWidth={3} />
      ))}
    </L>
  );
};
/** The lamp on a dimmer: `glow` 0–1 (warned → dimmer, never off). */
export const DimLamp: React.FC<{ readonly glow: number; readonly label: number }> = ({ glow, label }) => {
  const { x, y, r } = LAB77.lamp;
  return (
    <L kind="props">
      <Glow x={x} y={y} r={170} o={0.55 * glow} c="#fff1b8" />
      <g {...O} strokeWidth={2.8}>
        <rect x={x - 8} y={y + r - 6} width={16} height={FEET - y - r - 14} fill="#9aa3b5" />
        <rect x={x - 70} y={FEET - 30} width={140} height={22} rx={8} fill="#9aa3b5" />
        <circle cx={x} cy={y} r={r} fill={`rgb(255, ${Math.round(200 + 40 * glow)}, ${Math.round(90 + 60 * glow)})`} />
        <path d={`M ${x - 16} ${y + 10} q 16 -26 32 0`} fill="none" strokeWidth={3} />
      </g>
      {label > 0.01 && (
        <g opacity={Math.min(1, label)}>
          <T x={x - 210} y={y - 10} t="WARNED:" size={30} c={PAL.navy} />
          <T x={x - 210} y={y + 28} t="DIMMER, NOT OFF" size={30} c="#d9480f" />
        </g>
      )}
    </L>
  );
};
export const LAB77_GATE = LAB77.lamp;

// ================================================================== LAZY (1920): inside the head
export const LAZY = {
  sofa: { x: 400, seat: 760 },
  ramp: { x0: 780, y0: 300, x1: 1600, y1: 720 },
  familiar: { x: 840, y: 540, w: 360, h: 110 },
  trueCard: { x: 1290, y: 540, w: 320, h: 110 }, // gateway into the room
} as const;
const lazyNeon = [rectProp("lazy-sofa", LAZY.sofa.x - 250, LAZY.sofa.seat - 170, 500, 260, 26, NEO.cyan)];
export const LazyBack: React.FC = () => {
  const { sofa: s } = LAZY;
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={1300} fill="#efe6ff" />
        <Glow x={1100} y={500} r={700} o={0.3} c="#ffffff" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <rect x={s.x - 200} y={s.seat - 140} width={400} height={150} rx={30} fill="#ff9f6b" />
          <rect x={s.x - 220} y={s.seat - 10} width={440} height={70} rx={22} fill="#ffb98a" />
          <rect x={s.x - 240} y={s.seat - 70} width={60} height={140} rx={24} fill="#ff9f6b" />
          <rect x={s.x + 180} y={s.seat - 70} width={60} height={140} rx={24} fill="#ff9f6b" />
        </g>
      </L>
      <NeonGroup props={lazyNeon} />
    </g>
  );
};
/** The fluency slide (fades out when the shortcut cards come). */
export const Slide: React.FC<{ readonly o: number }> = ({ o }) => {
  if (o <= 0.01) return null;
  const r = LAZY.ramp;
  return (
    <L kind="props">
      <g opacity={Math.min(1, o)} {...O} strokeWidth={2.8}>
        <path d={`M ${r.x0} ${r.y0} L ${r.x1} ${r.y1} L ${r.x1} ${r.y1 + 26} L ${r.x0} ${r.y0 + 26} Z`} fill="#6aa8ff" />
        <rect x={r.x0 - 20} y={r.y0 + 26} width={22} height={FEET - r.y0 - 26} fill="#9aa3b5" />
        <rect x={r.x1 - 10} y={r.y1 + 26} width={22} height={FEET - r.y1 - 26} fill="#9aa3b5" />
      </g>
    </L>
  );
};
/** The claim card sliding down the slide: `k` 0–1 along it; the ×n counter above the top. */
export const SlideCard: React.FC<{ readonly k: number; readonly n: number; readonly o: number }> = ({ k, n, o }) => {
  if (o <= 0.01) return null;
  const { x0, y0, x1, y1 } = LAZY.ramp;
  const x = x0 + (x1 - x0) * k;
  const y = y0 + (y1 - y0) * k - 40;
  const ang = (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) rotate(${ang})`} opacity={Math.min(1, o)}>
        <rect x={-150} y={-36} width={300} height={66} rx={14} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <T x={0} y={10} t="THE SKY IS GREEN" size={30} c={PAL.navy} />
      </g>
      <g opacity={Math.min(1, o)}>
        <circle cx={x0 + 20} cy={y0 - 130} r={44} fill="#ffd23f" {...O} strokeWidth={2.6} />
        <T x={x0 + 20} y={y0 - 117} t={`×${n}`} size={36} c={PAL.navy} />
      </g>
    </L>
  );
};
/** FEELS FAMILIAR = MUST BE TRUE; `p` shows them, `x` 0–1 strikes the "=" (the fatal shortcut). */
export const ShortcutCards: React.FC<{ readonly p: number; readonly q: number }> = ({ p, q }) => {
  if (p <= 0.01) return null;
  const card = (c: { x: number; y: number; w: number; h: number }, t: string, fill: string, k: number) =>
    k > 0.01 ? (
      <g transform={`translate(${c.x} ${c.y}) scale(${Math.min(1.06, k)})`} opacity={Math.min(1, k * 1.5)}>
        <rect x={-c.w / 2} y={-c.h / 2} width={c.w} height={c.h} rx={16} fill={fill} {...O} strokeWidth={2.8} />
        <T x={0} y={14} t={t} size={38} c={PAL.navy} />
      </g>
    ) : null;
  const ex = (LAZY.familiar.x + LAZY.familiar.w / 2 + LAZY.trueCard.x - LAZY.trueCard.w / 2) / 2;
  return (
    <L kind="props">
      {card(LAZY.familiar, "FEELS FAMILIAR", "#fff2a8", p)}
      {p > 0.5 && <T x={ex} y={LAZY.familiar.y + 22} t="=" size={64} c={PAL.navy} />}
      {card(LAZY.trueCard, "MUST BE TRUE", "#ffd9d2", q)}
    </L>
  );
};
export const LAZY_GATE = { x: LAZY.trueCard.x - LAZY.trueCard.w / 2, y: LAZY.trueCard.y - LAZY.trueCard.h / 2, w: LAZY.trueCard.w, h: LAZY.trueCard.h } as const;

// ================================================================== ROOM (3350)
export const ROOM = {
  w: 3800,
  tv: { x: 760, y: 400, w: 440, h: 248 }, // Flow s21 on the TV (≥ 60 px inside at both camera stops)
  hostX: 1040,
  ethanX: 1250,
  partnerX: 1650,
  frame: { x: 2050, y: 270, w: 340, h: 191 }, // Flow s22: fades in when the camera arrives (no tube: no empty neon)
  door: { x: 3100, top: 360, w: 260 }, // Flow s22 stays off-screen in the held door shot
  camB: 1400, // the partner beat: TV, Ethan, partner and Flow s22 in one frame
} as const;
export const ROOM_DOOR = { x: ROOM.door.x - ROOM.door.w / 2, y: ROOM.door.top, w: ROOM.door.w, h: FEET - ROOM.door.top } as const;
const roomNeon = [
  rectProp("room-tv", ROOM.tv.x - ROOM.tv.w / 2 - 40, ROOM.tv.y - ROOM.tv.h / 2 - 40, ROOM.tv.w + 80, ROOM.tv.h + 80, 22, NEO.cyan),
  rectProp("room-door", ROOM.door.x - ROOM.door.w / 2 - 34, ROOM.door.top - 34, ROOM.door.w + 68, FEET - ROOM.door.top + 10, 18, NEO.gold),
];
export const RoomBack: React.FC = () => {
  const { tv, door } = ROOM;
  return (
    <g>
      <L kind="bg">
        <Floor w={ROOM.w} wall="#fff3c4" floor="#b9a3d9" />
      </L>
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          {/* the TV set + stand */}
          <rect x={tv.x - tv.w / 2 - 22} y={tv.y - tv.h / 2 - 22} width={tv.w + 44} height={tv.h + 44} rx={18} fill="#4a4e69" />
          <rect x={tv.x - 12} y={tv.y + tv.h / 2 + 22} width={24} height={60} fill="#4a4e69" />
          <rect x={tv.x - 200} y={tv.y + tv.h / 2 + 80} width={400} height={FEET - tv.y - tv.h / 2 - 80} rx={10} fill="#c98b5c" />
          {/* the LEVEL 5 door */}
          <rect x={door.x - door.w / 2 - 18} y={door.top - 18} width={door.w + 36} height={FEET - door.top + 18} rx={10} fill="#f8f3e6" />
          <rect x={door.x - door.w / 2} y={door.top} width={door.w} height={FEET - door.top} rx={6} fill={STEP_C[4]} />
          <rect x={door.x - 90} y={door.top + 36} width={180} height={84} rx={12} fill="#ffffff" />
          <circle cx={door.x - door.w / 2 + 36} cy={door.top + 320} r={13} fill={PAL.mustard} />
        </g>
        <T x={door.x} y={door.top + 94} t="LEVEL 5" size={36} c={PAL.navy} />
      </L>
      <NeonGroup props={roomNeon} />
    </g>
  );
};
/** Little music notes rising from the TV (the jingles), `o` 0–1. */
export const Notes: React.FC<{ readonly now: number; readonly o: number }> = ({ now, o }) => {
  if (o <= 0.01) return null;
  const { tv } = ROOM;
  return (
    <L kind="props">
      <g opacity={Math.min(1, o)}>
        {[0, 1, 2].map((i) => {
          const ph = (now * 0.6 + i / 3) % 1;
          const x = tv.x + tv.w / 2 + 40 + i * 50 + Math.sin(ph * 6) * 12;
          const y = tv.y - 40 - ph * 160;
          return (
            <g key={i} opacity={1 - ph} {...O} strokeWidth={2.4}>
              <circle cx={x} cy={y} r={12} fill={["#ff6b9a", "#6aa8ff", "#ffd23f"][i]} />
              <path d={`M ${x + 11} ${y} L ${x + 11} ${y - 40} L ${x + 30} ${y - 32}`} fill="none" strokeWidth={4} />
            </g>
          );
        })}
      </g>
    </L>
  );
};
