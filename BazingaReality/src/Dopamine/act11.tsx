// Story 17.1 · ACT 11 = PART 11 ("You do not need an expensive ice bath…" → "…the seesaw is level again.")
// Claude, 2026-12-21. Part 10 ends on the press-the-pain-side seesaw (act10 `Pain`, which also plays this part's
// opening: NO ICE BATH NEEDED, exercise / labour / hard thinking, EFFORT → DOPAMINE). Then:
//  A  SEESAW (Pain) + PHASE 3 banner → DIVE through the Flow frame →
//  B  ELEVATOR LOBBY, DAY 12–14 (new set): the URGE gauge falls from FRANTIC to CALM; the elevator doors close and his
//     hand stays at his side (NO AUTOPILOT); NO MORE CHEAP SPIKES; Ethan's seesaw on the wall — the gremlins climb off;
//     RECEPTOR SENSITIVITY bar rises; the doors open on "day fifteen" → DIVE through them →
//  C  PARK, DAY 15 (new set): Ethan on a bench with a paperback (35 MIN, Flow s34; MOLASSES ✗); a walk without a
//     podcast — a lightbulb idea (Flow s35 + clip); "Why?" — the DEFAULT MODE NETWORK card (daydreaming, memory,
//     self-reflection, creative problem-solving), dimmed by every 30-second phone gap; host right → DIVE into the bulb →
//  D  CAFÉ, DAY 18 (new set): coffee (Flow s36), a friend (Flow s37), full attention; BASELINE above the water;
//     PHASE 4 banner; Ethan's seesaw level again.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT10_END, Pain, T11A } from "./act10";
import { MINI_TILT, ORDER, SLOTS } from "./act7";
import { Pill, Screen } from "./lib/actui";
import { ActCard, Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, O, PAL, Phone, Toon } from "./lib/cast";
import { DayChip, Glow, Mug, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { BrainSide, Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { Gremlin, SAW, Seesaw, beamAt } from "./lib/sets6";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT10_END;
export const T11 = {
  ...T11A,
  days1120: at("Days Eleven Through Twenty", a0),
  day12: at("Around day twelve to day fourteen", a0),
  shifts: at("something subtle shifts", a0),
  urge: at("The frantic, itchy urge", a0),
  quiet: at("begins to quiet down", a0),
  pocket: at("He is no longer reaching into his pocket", a0),
  elevator: at("every time an elevator door closes", a0),
  clinical: at("In clinical observations", a0),
  notBack: at("is not coming back", a0),
  climb: at("begin to climb off the pain side", a0),
  receptor: at("Dopamine receptor sensitivity starts to recover", a0),
  day15: at("Around day fifteen", a0),
  paperback: at("He sits down with a paperback book", a0),
  thirtyFive: at("reads for thirty five minutes straight", a0),
  molasses: at("do not feel like molasses anymore", a0),
  walkNo: at("He goes for a walk without a podcast", a0),
  idea: at("an actual original idea", a0),
  why: at("Why", at("pops into his head", a0)),
  flood: at("when you constantly flood your brain", a0),
  dmn: at("the Default Mode Network", a0),
  daydream: at("daydreaming", a0),
  memory: at("memory consolidation", a0),
  reflect: at("self reflection", a0),
  creative: at("creative problem solving", a0),
  gap: at("Every time you filled a thirty second gap", a0),
  starving: at("starving the exact network", a0),
  day18: at("By day eighteen", a0),
  coffee: at("A cup of coffee in the morning", a0),
  friend: at("A conversation with a friend", a0),
  wrist: at("glancing at his wrist", a0),
  above: at("His baseline is rising back above water", a0),
  phase4: at("Phase Four", a0),
  level: at("By the fourth week, the seesaw is level again", a0),
};
export const ACT11_END = mid("the seesaw is level again", "For the first time in a long time", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const ST: readonly CamKey[] = [[0, 1, 960, 540]];

// ------------------------------------------------------------------ travels
const DA = { from: T11.day12 - 0.75, to: T11.day12 + 0.15 }; // through the Flow frame (after "…Days Eleven Through Twenty.")
const DB = { from: T11.day15 + 0.15, to: T11.day15 + 1.05 }; // through the open elevator doors
const DC = { from: T11.day18 - 0.55, to: T11.day18 + 0.35 }; // into the lightbulb

/** Ethan's seesaw in a wall frame: 12 gremlins climb off between t0 and t1 (to the right), the beam comes level. */
const SawPic: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly t0: number; readonly t1: number; readonly sky?: string }> = ({ now, x, y, w, h, t0, t1, sky = "#bfe6ff" }) => {
  const step = (t1 - t0) / ORDER.length;
  const lk = (k: number) => ease(now, t0 + k * step, t0 + k * step + 0.6);
  const gone = ORDER.reduce<number>((n, _i, k) => n + lk(k), 0) / ORDER.length;
  const tilt = MINI_TILT * (1 - gone);
  return (
    <svg x={x - w / 2} y={y - h / 2} width={w} height={h} viewBox="260 300 1360 765" preserveAspectRatio="xMidYMid slice" overflow="hidden">
      <rect x={0} y={0} width={1920} height={1080} fill={sky} />
      <path d={`M -100 ${FEET - 40} Q 200 600 600 640 Q 900 560 1200 630 Q 1600 600 2020 ${FEET - 60} L 2020 1200 L -100 1200 Z`} fill="#f7b8cc" stroke={INK} strokeWidth={4} />
      <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
      {ORDER.map((i, k) => {
        const l = lk(k);
        if (l >= 0.999) return null;
        const s = SLOTS[i];
        const b = beamAt(s.d, tilt, s.lift);
        const gx = b.x + l * 520;
        const gy = lerp(b.y, FEET, l) - Math.sin(l * Math.PI) * 160;
        return (
          <g key={i} transform={`rotate(${tilt * (1 - l)} ${gx} ${gy})`}>
            <Gremlin x={gx} y={gy} s={0.85} facing={l > 0.01 ? 1 : -1} o={1 - ease(l, 0.7, 1)} />
          </g>
        );
      })}
    </svg>
  );
};

// ================================================================== B · ELEVATOR LOBBY
const LOB = { doors: { x: 1200, w: 380, top: 380 }, gauge: { x: 330, y: 330 }, pic: { x: 1690, y: 320, w: 360, h: 203 }, ethanX: 760 } as const;
const lobNeon = [
  rectProp("lob-doors", LOB.doors.x - LOB.doors.w / 2 - 30, LOB.doors.top - 30, LOB.doors.w + 60, FEET - LOB.doors.top + 30, 16, NEO.gold),
  rectProp("lob-pic", LOB.pic.x - LOB.pic.w / 2 - 24, LOB.pic.y - LOB.pic.h / 2 - 24, LOB.pic.w + 48, LOB.pic.h + 48, 20, NEO.cyan),
];
/** doors: 0 = closed, 1 = open */
const LobbyBack: React.FC<{ readonly open: number; readonly floor: string }> = ({ open, floor }) => {
  const d = LOB.doors;
  const half = (d.w / 2) * (1 - 0.92 * clamp01(open));
  return (
    <g>
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#dcecfb" />
        <rect x={-100} y={FEET} width={2120} height={300} fill="#b9c4d6" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M ${-100 + i * 190} ${FEET} L ${-160 + i * 190} 1200`} stroke="#a3afc4" strokeWidth={3} />
        ))}
        <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
        {/* elevator: frame, inside light, doors */}
        <g {...O} strokeWidth={2.6}>
          <rect x={d.x - d.w / 2 - 22} y={d.top - 22} width={d.w + 44} height={FEET - d.top + 22} fill="#8d99ae" />
          <rect x={d.x - d.w / 2} y={d.top} width={d.w} height={FEET - d.top} fill="#fff3c4" />
          <rect x={d.x - d.w / 2} y={d.top} width={half} height={FEET - d.top} fill="#c9d3e0" />
          <rect x={d.x + d.w / 2 - half} y={d.top} width={half} height={FEET - d.top} fill="#c9d3e0" />
          <rect x={d.x - 70} y={d.top - 100} width={140} height={58} rx={10} fill="#2d2f45" />
          <rect x={d.x + d.w / 2 + 40} y={d.top + 240} width={36} height={70} rx={8} fill="#fffaf0" />
          <circle cx={d.x + d.w / 2 + 58} cy={d.top + 262} r={8} fill="#ffd23f" />
          <circle cx={d.x + d.w / 2 + 58} cy={d.top + 290} r={8} fill="#ffffff" />
        </g>
        <T x={d.x} y={d.top - 58} t={floor} size={36} c="#ff8a3d" />
        {/* the picture frame (right) */}
        <rect x={LOB.pic.x - LOB.pic.w / 2 - 12} y={LOB.pic.y - LOB.pic.h / 2 - 12} width={LOB.pic.w + 24} height={LOB.pic.h + 24} rx={12} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
      </L>
      <NeonGroup props={lobNeon} />
    </g>
  );
};
const Gauge: React.FC<{ readonly v: number; readonly p: number }> = ({ v, p }) => {
  if (p <= 0.01) return null;
  const g = LOB.gauge;
  const a = Math.PI * (1 - v); // v 1 = frantic (right) … 0 = calm (left)
  return (
    <L kind="overlay">
      <g transform={`translate(${g.x} ${g.y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
        <rect x={-200} y={-160} width={400} height={250} rx={22} fill="#fffaf0" />
        <path d="M -140 40 A 140 140 0 0 1 -40 -94" fill="none" stroke={PAL.good} strokeWidth={22} />
        <path d="M -40 -94 A 140 140 0 0 1 60 -88" fill="none" stroke="#f2a541" strokeWidth={22} />
        <path d="M 60 -88 A 140 140 0 0 1 140 40" fill="none" stroke={PAL.bad} strokeWidth={22} />
        <path d={`M 0 40 L ${Math.cos(a) * 118} ${40 - Math.sin(a) * 118}`} strokeWidth={7} />
        <circle cx={0} cy={40} r={12} fill={INK} />
        <T x={0} y={-118} t="THE URGE" size={30} c={PAL.navy} />
        <T x={-130} y={80} t="CALM" size={24} c={PAL.good} />
        <T x={130} y={80} t="FRANTIC" size={24} c={PAL.bad} />
      </g>
    </L>
  );
};
const Lobby: React.FC<{ readonly now: number }> = ({ now }) => {
  const open = ease(now, T11.day15 - 0.6, T11.day15 + 0.1) + (now < T11.elevator ? 1 - ease(now, T11.pocket, T11.elevator + 0.3) : 0);
  const shut = now > T11.elevator - 0.2 && now < T11.day15 - 0.6;
  const v = now < T11.urge ? 0.9 + 0.08 * Math.sin(now * 9) : lerp(0.9 + 0.08 * Math.sin(now * 9), 0.12, ease(now, T11.quiet, T11.quiet + 1.4));
  const floor = now < T11.shifts ? "12" : now < T11.urge + 2 ? "13" : "14";
  const sens = ease(now, T11.receptor, T11.receptor + 2.5);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-lobby">
        <LobbyBack open={shut ? 0 : clamp01(open)} floor={floor} />
        <SawPic now={now} x={LOB.pic.x} y={LOB.pic.y} w={LOB.pic.w} h={LOB.pic.h} t0={T11.climb} t1={T11.receptor + 1.5} />
        <Gauge v={v} p={box(now, T11.urge - 0.3, T11.climb - 0.3)} />
        <Ethan x={LOB.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now > T11.quiet ? "happy" : "neutral"} />
        {now > T11.elevator + 0.4 && now < T11.clinical + 0.5 && (
          <L kind="overlay">
            <g opacity={box(now, T11.elevator + 0.4, T11.clinical)}>
              <Mark x={LOB.ethanX - 280} y={FEET - 400} kind="tick" r={34} />
              <T x={LOB.ethanX - 280} y={FEET - 330} t="NO REACH" size={30} c={PAL.navy} />
            </g>
          </L>
        )}
        <Stamp now={now} at={T11.notBack - 0.2} x={1190} y={150} t="NO MORE CHEAP SPIKES" out={T11.climb - 0.3} size={42} />
        {/* receptor sensitivity bar under the picture */}
        {now > T11.receptor - 0.2 && (
          <L kind="overlay">
            <g opacity={box(now, T11.receptor - 0.2)} {...O} strokeWidth={2.4}>
              <rect x={LOB.pic.x - 200} y={LOB.pic.y + 150} width={400} height={110} rx={18} fill="#fffaf0" />
              <T x={LOB.pic.x} y={LOB.pic.y + 192} t="RECEPTOR SENSITIVITY" size={26} c={PAL.navy} />
              <rect x={LOB.pic.x - 170} y={LOB.pic.y + 212} width={340} height={30} rx={12} fill="#eef1f6" />
              <rect x={LOB.pic.x - 170} y={LOB.pic.y + 212} width={340 * (0.25 + 0.6 * sens)} height={30} rx={12} fill={PAL.teal} />
            </g>
          </L>
        )}
      </SafeShot>
      <Screen>
        <DayChip t={now < T11.urge + 2 ? "DAY 12" : "DAY 14"} p={box(now, DA.to - 0.1)} />
        <Pill x={960} y={1005} t="SOMETHING SUBTLE SHIFTS" p={box(now, T11.shifts, T11.urge - 0.1)} size={40} />
        <Pill x={960} y={1005} t="THE URGE QUIETS DOWN" p={box(now, T11.quiet, T11.pocket - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="NO AUTOPILOT REACH" p={box(now, T11.pocket, T11.clinical - 0.1)} size={40} />
        <Pill x={960} y={1005} t="THE TURNING POINT" p={box(now, T11.clinical, T11.climb - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="THE GREMLINS CLIMB OFF" p={box(now, T11.climb, T11.receptor - 0.1)} size={40} />
        <Pill x={960} y={1005} t="SENSITIVITY STARTS TO RECOVER" p={box(now, T11.receptor, DB.from)} size={38} />
      </Screen>
    </>
  );
};

// ================================================================== C · PARK
export const PARK = { bench: { x: 640, seat: FEET - 98 * CAST_S }, board: { x: 1450, y: 300, w: 520, h: 293 }, walkTo: 1020 } as const;
const parkNeon = [rectProp("park-board", PARK.board.x - PARK.board.w / 2 - 26, PARK.board.y - PARK.board.h / 2 - 26, PARK.board.w + 52, PARK.board.h + 52, 22, NEO.pink)];
export const ParkBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={1300} fill="#a8dcff" />
      <path d="M -100 640 Q 500 560 1000 620 Q 1500 680 2020 600 L 2020 1200 L -100 1200 Z" fill="#8fd18b" stroke={INK} strokeWidth={2.4} />
      <path d={`M -100 ${FEET + 30} Q 900 ${FEET - 30} 2020 ${FEET + 20} L 2020 ${FEET + 110} Q 900 ${FEET + 50} -100 ${FEET + 120} Z`} fill="#e8d3a8" stroke={INK} strokeWidth={2.4} />
      {/* tree */}
      <g {...O} strokeWidth={2.4}>
        <rect x={190} y={420} width={50} height={FEET - 420} fill="#8a5a3c" />
        <circle cx={215} cy={380} r={140} fill="#5bc06b" />
        <circle cx={120} cy={440} r={80} fill="#4fae62" />
        <circle cx={310} cy={440} r={86} fill="#4fae62" />
      </g>
      {/* bench */}
      <g {...O} strokeWidth={2.4}>
        <rect x={PARK.bench.x - 150} y={PARK.bench.seat - 150} width={300} height={26} rx={8} fill="#c98b5c" />
        <rect x={PARK.bench.x - 150} y={PARK.bench.seat - 110} width={300} height={26} rx={8} fill="#c98b5c" />
        <rect x={PARK.bench.x - 160} y={PARK.bench.seat} width={320} height={22} rx={8} fill="#c98b5c" />
        <rect x={PARK.bench.x - 140} y={PARK.bench.seat + 22} width={18} height={FEET - PARK.bench.seat - 22} fill="#5b6070" />
        <rect x={PARK.bench.x + 122} y={PARK.bench.seat + 22} width={18} height={FEET - PARK.bench.seat - 22} fill="#5b6070" />
      </g>
      {/* the notice board on a post */}
      <g {...O} strokeWidth={2.4}>
        <rect x={PARK.board.x - 14} y={PARK.board.y + PARK.board.h / 2} width={28} height={FEET - PARK.board.y - PARK.board.h / 2} fill="#8a5a3c" />
        <rect x={PARK.board.x - PARK.board.w / 2 - 14} y={PARK.board.y - PARK.board.h / 2 - 14} width={PARK.board.w + 28} height={PARK.board.h + 28} rx={12} fill="#ffffff" />
      </g>
    </L>
    <NeonGroup props={parkNeon} />
  </g>
);
/** A paperback held open (Toon hold). */
const Paperback: React.FC = () => (
  <g {...O} strokeWidth={1.4}>
    <path d="M -24 -16 L 0 -12 L 0 16 L -24 12 Z" fill="#fffaf0" />
    <path d="M 24 -16 L 0 -12 L 0 16 L 24 12 Z" fill="#fffaf0" />
    <path d="M -24 12 L 0 16 L 24 12 L 24 16 L 0 20 L -24 16 Z" fill="#3d7dd8" />
  </g>
);
const Bulb: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={clamp01(p * 1.6)}>
        <circle cx={0} cy={0} r={70 + 6 * Math.sin(now * 5)} fill="#fff1a8" opacity={0.6} stroke="none" />
        <path d="M -26 10 Q -40 -10 -36 -26 Q -30 -54 0 -56 Q 30 -54 36 -26 Q 40 -10 26 10 L 22 26 L -22 26 Z" fill="#ffd23f" stroke={INK} strokeWidth={2.4} />
        <rect x={-20} y={26} width={40} height={20} rx={5} fill="#9aa6b8" stroke={INK} strokeWidth={2.4} />
      </g>
    </L>
  );
const DMN_LABELS = [
  { t: "DAYDREAMING", at: T11.daydream, x: -170, y: -170 },
  { t: "MEMORY", at: T11.memory, x: 170, y: -170 },
  { t: "SELF-REFLECTION", at: T11.reflect, x: -150, y: 170 },
  { t: "CREATIVE IDEAS", at: T11.creative, x: 160, y: 170 },
];
const DmnCard: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const starve = ease(now, T11.gap + 0.4, T11.starving + 0.6);
  const lit = ease(now, T11.dmn, T11.dmn + 0.6) * (1 - 0.75 * starve);
  return (
    <L kind="overlay">
      <g transform={`translate(500 330) scale(${Math.min(1.04, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-360} y={-250} width={720} height={500} rx={24} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <BrainSide x={0} y={10} s={0.62} dmn={lit} pulse={Math.sin(now * 3)} />
        <T x={0} y={-205} t="DEFAULT MODE NETWORK" size={34} c={PAL.navy} o={ease(now, T11.dmn, T11.dmn + 0.3)} />
        {DMN_LABELS.map((l) => (
          <g key={l.t} opacity={ease(now, l.at, l.at + 0.3) * (1 - 0.5 * starve)}>
            <T x={l.x} y={l.y + 12} t={l.t} size={24} c={PAL.blue} />
          </g>
        ))}
        {now > T11.gap && (
          <g opacity={ease(now, T11.gap, T11.gap + 0.3)}>
            <Phone x={250} y={20} s={1.8} glow={1} />
            <T x={250} y={100} t="30 S" size={26} c={PAL.bad} />
          </g>
        )}
      </g>
    </L>
  );
};
const Park: React.FC<{ readonly now: number }> = ({ now }) => {
  const reading = now < T11.walkNo;
  const w = walk(now, T11.walkNo + 0.2, T11.idea, PARK.bench.x + 140, PARK.walkTo);
  const s34 = box(now, DB.to - 0.3);
  const s35 = ease(now, T11.walkNo, T11.walkNo + 0.4);
  const head = { x: w.x, y: FEET + CAST_S * -270 };
  const bulbP = box(now, T11.idea + 0.4);
  const hostO = ease(now, T11.why - 0.3, T11.why + 0.2);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-park">
        <ParkBack />
        {s34 > 0.01 && (
          <g opacity={clamp01(s34 * 1.6) * (1 - s35)}>
            <FlowPic n={34} now={now} at={DB.to} shape={{ kind: "rect", x: PARK.board.x, y: PARK.board.y, w: PARK.board.w, h: PARK.board.h, rx: 8 }} />
          </g>
        )}
        {s35 > 0.01 && (
          <g opacity={s35}>
            <FlowPic n={35} now={now} at={T11.walkNo} shape={{ kind: "rect", x: PARK.board.x, y: PARK.board.y, w: PARK.board.w, h: PARK.board.h, rx: 8 }} />
          </g>
        )}
        {reading ? (
          <Ethan x={PARK.bench.x} y={FEET} scale={CAST_S} facing={1} sitting expression={now > T11.molasses ? "happy" : "neutral"} hold={now > T11.paperback + 0.2 ? <Paperback /> : undefined} />
        ) : (
          <Ethan x={w.x} y={FEET} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression={now > T11.idea ? "grin" : "happy"} />
        )}
        <Bulb x={head.x} y={head.y - 290} p={bulbP} now={now} />
        <Pill x={PARK.bench.x - 200} y={300} t="35 MIN" p={box(now, T11.thirtyFive, T11.walkNo - 0.2)} size={40} fill="#fff2a8" />
        <Pill x={PARK.bench.x + 120} y={190} t="LIKE MOLASSES" p={box(now, T11.molasses - 0.1, T11.walkNo - 0.2)} size={34} strike={now > T11.molasses + 0.8} />
        <DmnCard now={now} p={box(now, T11.flood)} />
        {hostO > 0.01 && <HostLive now={now} x={1810} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="DAY 15" p={box(now, DB.to - 0.1, T11.flood - 0.3)} />
        <Pill x={960} y={1005} t="SOMETHING HE HASN'T FELT IN YEARS" p={box(now, T11.day15 + 1.2, T11.paperback - 0.1)} size={36} />
        <Pill x={960} y={1005} t="A REAL, SLOW, UN-GAMIFIED BOOK" p={box(now, T11.paperback, T11.thirtyFive - 0.1)} size={36} />
        <Pill x={960} y={1005} t="WITHOUT CHECKING THE TIME" p={box(now, T11.thirtyFive, T11.walkNo - 0.1)} size={38} />
        <Pill x={960} y={1005} t="A WALK · NO PODCAST" p={box(now, T11.walkNo, T11.idea - 0.1)} size={40} />
        <Pill x={960} y={1005} t="AN ORIGINAL IDEA" p={box(now, T11.idea, T11.why - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="CONSTANT INPUT SUPPRESSES IT" p={box(now, T11.flood, T11.dmn - 0.1)} size={38} />
        <Pill x={960} y={1005} t="EVERY 30-SECOND GAP FILLED = STARVED" p={box(now, T11.gap, DC.from)} size={36} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== D · CAFÉ
const CAFE = { table: { x: 960, top: 700 }, ethanX: 640, friendX: 1280, f36: { x: 470, y: 180, w: 380, h: 214 }, f37: { x: 1450, y: 180, w: 380, h: 214 } } as const;
const cafeNeon = [
  rectProp("cafe-a", CAFE.f36.x - CAFE.f36.w / 2 - 24, CAFE.f36.y - CAFE.f36.h / 2 - 24, CAFE.f36.w + 48, CAFE.f36.h + 48, 20, NEO.gold),
  rectProp("cafe-b", CAFE.f37.x - CAFE.f37.w / 2 - 24, CAFE.f37.y - CAFE.f37.h / 2 - 24, CAFE.f37.w + 48, CAFE.f37.h + 48, 20, NEO.pink),
];
const CafeBack: React.FC = () => (
  <g>
    <L kind="bg">
      <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#ffe3cf" />
      <rect x={-100} y={FEET} width={2120} height={300} fill="#b98a66" />
      <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
      {[CAFE.f36, CAFE.f37].map((f, i) => (
        <rect key={i} x={f.x - f.w / 2 - 12} y={f.y - f.h / 2 - 12} width={f.w + 24} height={f.h + 24} rx={12} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
      ))}
      <Glow x={960} y={130} r={220} o={0.4} c="#fff1b8" />
      <g {...O} strokeWidth={2.4}>
        <path d="M 960 -100 L 960 70" />
        <path d="M 910 70 L 1010 70 L 990 120 L 930 120 Z" fill="#ffd77a" />
        {/* table */}
        <rect x={CAFE.table.x - 200} y={CAFE.table.top} width={400} height={24} rx={8} fill="#8a5a3c" />
        <rect x={CAFE.table.x - 12} y={CAFE.table.top + 24} width={24} height={FEET - CAFE.table.top - 24} fill="#6e4630" />
        <rect x={CAFE.table.x - 90} y={FEET - 14} width={180} height={14} rx={6} fill="#6e4630" />
      </g>
    </L>
    <NeonGroup props={cafeNeon} />
  </g>
);
const Chair: React.FC<{ readonly x: number; readonly facing: 1 | -1 }> = ({ x, facing }) => {
  const top = FEET - 98 * CAST_S;
  return (
    <L kind="bg">
      <g {...O} strokeWidth={2.2} transform={`translate(${x} 0) scale(${facing} 1)`}>
        <rect x={-80} y={top - 130} width={22} height={FEET - top + 130} rx={6} fill="#3d7dd8" />
        <rect x={-80} y={top} width={150} height={20} rx={6} fill="#3d7dd8" />
        <rect x={50} y={top + 20} width={18} height={FEET - top - 20} fill="#3d7dd8" />
      </g>
    </L>
  );
};
export const Cafe: React.FC<{ readonly now: number }> = ({ now }) => {
  const s36 = box(now, DC.to - 0.3);
  const s37 = box(now, DC.to);
  const card = box(now, T11.above - 0.2);
  const water = ease(now, T11.above, T11.above + 1.8);
  const lvl = ease(now, T11.level, T11.level + 0.6);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-cafe">
        <CafeBack />
        <FlowPic n={36} now={now} at={DC.to} shape={{ kind: "rect", ...CAFE.f36, rx: 8 }} p={s36} />
        <FlowPic n={37} now={now} at={DC.to} shape={{ kind: "rect", ...CAFE.f37, rx: 8 }} p={s37} />
        <Chair x={CAFE.ethanX} facing={1} />
        <Chair x={CAFE.friendX} facing={-1} />
        <Ethan x={CAFE.ethanX} y={FEET} scale={CAST_S} facing={1} sitting expression={now > T11.coffee ? "happy" : "neutral"} rightArm={-50} leftArm={20} />
        <Toon x={CAFE.friendX} y={FEET} scale={CAST_S} facing={-1} sitting body="dress" color="#3fb3a6" hair="curlybob" hairColor="#3b2a20" headShape="oval" expression={now > T11.friend ? "happy" : "neutral"} rightArm={-50} leftArm={20} />
        <Mug x={CAFE.table.x - 110} y={CAFE.table.top - 30} s={1.2} steam={1} />
        <Mug x={CAFE.table.x + 110} y={CAFE.table.top - 30} s={1.2} steam={0.6} />
        {/* the baseline above the water, then the seesaw level */}
        {card > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(card * 1.6)} {...O} strokeWidth={2.6}>
              <rect x={760} y={240} width={400} height={250} rx={20} fill="#fffaf0" />
              <g opacity={1 - lvl}>
                <rect x={780} y={lerp(330, 440, water)} width={360} height={lerp(140, 30, water)} fill="#4cc3f0" opacity={0.75} strokeWidth={1.6} />
                <path d="M 780 380 L 1140 380" strokeDasharray="16 10" strokeWidth={4} stroke={PAL.navy} />
                <T x={960} y={366} t="BASELINE" size={26} c={PAL.navy} />
                <T x={960} y={290} t="ABOVE WATER" size={30} c={PAL.teal} o={water} />
              </g>
            </g>
          </L>
        )}
        {lvl > 0.01 && (
          <g opacity={lvl}>
            <SawPic now={now} x={960} y={365} w={360} h={203} t0={-10} t1={-5} />
          </g>
        )}
        {now > T11.level + 0.3 &&
          [0, 1, 2, 3].map((k) => <Sparkle key={k} x={960 + [-200, 200, -190, 200][k]} y={365 + [-110, -100, 110, 110][k]} r={24} p={pop(now, T11.level + 0.3 + k * 0.12)} c="#ffd23f" />)}
      </SafeShot>
      <Screen>
        <DayChip t={now < T11.phase4 ? "DAY 18" : "DAY 21-30"} p={box(now, DC.to - 0.1)} />
        <Pill x={960} y={1005} t="ORDINARY PLEASURES TASTE RICH AGAIN" p={box(now, T11.day18 + 0.3, T11.coffee - 0.1)} size={36} />
        <Pill x={960} y={1005} t="COFFEE FEELS GOOD" p={box(now, T11.coffee, T11.friend - 0.1)} size={40} />
        <Pill x={960} y={1005} t="FULL ATTENTION · NO GLANCING" p={box(now, T11.friend, T11.above - 0.1)} size={38} />
        <Pill x={960} y={1005} t="HIS BASELINE IS RISING" p={box(now, T11.above, T11.phase4 - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="THE SEESAW IS LEVEL AGAIN" p={box(now, T11.level, ACT11_END + 4)} size={40} fill="#fff2a8" />
        <ActCard now={now} at={T11.phase4} out={T11.level - 0.2} n="PHASE 4 · DAYS 21-30" title="RECALIBRATION" color={PAL.teal} />
      </Screen>
    </>
  );
};

/** Part 11's opening on the seesaw: Pain + the PHASE 3 banner. */
const Pain11: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <Pain now={now} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <ActCard now={now} at={T11.phase3} out={DA.from + 0.4} n="PHASE 3 · DAYS 11-20" title="FLATLINE & FIRST LIGHT" color={PAL.plum} />
    </svg>
  </>
);

// ------------------------------------------------------------------ scene list
const framePortal = gateRect(ST, DA.from, 1920, SAW.frame.x - SAW.frame.w / 2, SAW.frame.y - SAW.frame.h / 2, SAW.frame.w, SAW.frame.h, 12);
const doorPortal = gateRect(ST, DB.from, 1920, LOB.doors.x - LOB.doors.w / 2, LOB.doors.top, LOB.doors.w, FEET - LOB.doors.top, 4);
const bulbPortal = gateCircle(ST, DC.from, 1920, PARK.walkTo, FEET + CAST_S * -270 - 290, 56);

export const ACT11_SCENES = [
  mkScene("rd-pain11", a0, DA.from, Pain11),
  crossScene("rd-dive-frame11", DA.from, DA.to, { outer: Pain11, inner: Lobby, portal: framePortal, innerBg: "#dcecfb" }),
  mkScene("rd-lobby", DA.to, DB.from, Lobby),
  crossScene("rd-dive-doors", DB.from, DB.to, { outer: Lobby, inner: Park, portal: doorPortal, innerBg: "#a8dcff" }),
  mkScene("rd-park", DB.to, DC.from, Park),
  crossScene("rd-dive-bulb", DC.from, DC.to, { outer: Park, inner: Cafe, portal: bulbPortal, innerBg: "#ffe3cf" }),
  mkScene("rd-cafe", DC.to, ACT11_END, Cafe),
];

export const ACT11_SFX: SfxCue[] = [
  cue(T11.iceBath + 0.3, "pop"),
  cue(T11.vigorous, "pop-small"),
  cue(T11.labor, "pop-small"),
  cue(T11.cognitive, "pop-small"),
  cue(T11.effortSide + 0.6, "clank", 0.4),
  cue(T11.after, "ding", 0.4),
  cue(T11.phase3, "whoosh-soft"),
  cue(DA.from + 0.05, "whoosh"),
  cue(T11.urge, "neuron-zap", 0.4),
  cue(T11.quiet, "whoosh-soft"),
  cue(T11.elevator, "deskbell", 0.4),
  cue(T11.elevator + 0.5, "pop"),
  cue(T11.notBack - 0.2, "pop"),
  cue(T11.climb + 0.3, "boing", 0.5),
  cue(T11.receptor, "pop-small"),
  cue(DB.from + 0.05, "whoosh"),
  cue(T11.paperback, "camera-shutter", 0.6),
  cue(T11.thirtyFive, "clock-tick", 0.6),
  cue(T11.molasses + 0.8, "marker"),
  cue(T11.walkNo, "footsteps", 0.4),
  cue(T11.idea + 0.4, "sparkle-twinkle", 0.4),
  cue(T11.flood, "pop"),
  cue(T11.dmn, "neuron-zap", 0.4),
  cue(T11.daydream, "pop-small"),
  cue(T11.memory, "pop-small"),
  cue(T11.reflect, "pop-small"),
  cue(T11.creative, "pop-small"),
  cue(T11.gap, "notification", 0.5),
  cue(T11.starving, "power-down", 0.4),
  cue(DC.from + 0.05, "whoosh"),
  cue(T11.coffee, "pop"),
  cue(T11.friend, "pop"),
  cue(T11.above, "pop-small"),
  cue(T11.phase4, "whoosh-soft"),
  cue(T11.level + 0.3, "ding", 0.4),
];
