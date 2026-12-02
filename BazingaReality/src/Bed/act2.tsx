// Story 16 · ACT 2 = PART 2 "Hour One: The Night Watch" ("It is eleven at night." → "…partially awake on sentry duty.")
// Claude, 2026-12-02. Story 15 pattern: every line its own picture on its words; places change through gateways.
//  join  Part 1 ends on the nerve figure (explainer wall) → DIVE into its glowing head →
//  A  BEDROOM 11 PM: 11:00 · same walls / locked door · streetlamp light (Flow s9 clip) · SAFE · 4 FT from last night's bed
//     · eyes shut, POWER DOWN? · hard floor? chill? ✓✓ · a comfy mat in a new spot → same trick → THE FIRST-NIGHT EFFECT →
//     DIVE through the window →
//  B  SLEEP LAB, station A: FOR DECADES: A NUISANCE · Night One sheet into the bin · monitor rows (slower to sleep, wakes
//     more, less deep sleep, dreams delayed) · SIMPLE NERVES? (Flow s10) scalp wires / strange room / technician →
//     hop out-in → station B (2016 board): Tamaki + Sasaki (name tags), BROWN UNIVERSITY, Night One data KEPT, look inside
//     the brain · 35 volunteers · 2 sessions, 1 week apart · MEG / MRI / PSG (Flow s11 in the board frame) · slow waves →
//     DIVE into the scanner frame →
//  C  BRAIN STAGE (host): THE SCANS · your own bed: both halves in sync, turn the world down / repair / clear waste / save
//     memories · NIGHT ONE: out of sync · right half deep · left half's DEFAULT MODE NETWORK (monitoring, awareness)
//     shallow (meters + Flow s12 clip) · ON SENTRY DUTY.  Part 3 continues on this stage.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT1_END, NERVE_HEAD, ProtocolLast, WALL_KEYS } from "./act1";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Lying, NameTag, O, PAL, Sasaki, Tamaki, Theo, Volunteer } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { Cloud, DayChip, T, textW } from "./lib/common";
import { FLOW, flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BedroomWorld, MAT_Y, ROOM, ROOM_W, WALL_W } from "./lib/sets";
import { BOARD, BRAIN_C, BRAIN_W, BrainStage, DataSheet, DepthMeter, LAB, LAB_W, LabWorld, MON, PANEL, SCAN_FRAME, WaveBrain } from "./lib/sets2";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";
// tags left of the brain ring: kept ≥ 60 px inside the frame at the scan-zoom camera (P2 v1 had MONITORING on the edge)
const TAG_X = 200;

const a0 = ACT1_END;
export const T2 = {
  eleven: at("It is eleven at night", a0),
  inside: at("inside your own bedroom", a0),
  walls: at("Same walls", a0),
  locked: at("Locked door", a0),
  lamp: at("Same streetlamp", a0),
  ceiling: at("across your ceiling", a0),
  safe: at("completely safe", a0),
  feet: at("four feet", a0),
  lieFlat: at("lie flat on the floor", a0),
  shut: at("shut your eyes", a0),
  power: at("power down", a0),
  blame: at("You might blame", a0),
  boards: at("hard floorboards", a0),
  chill: at("floor level chill", a0),
  matter: at("Those matter", a0),
  slid: at("shockingly comfortable mat", a0),
  newSpot: at("brand new sleeping spot", a0),
  trick: at("exact same trick", a0),
  fne: at("call it the First Night Effect", a0),
  decades: at("For decades", a0),
  nuisance: at("a nuisance", a0),
  throwing: at("routinely throwing away", a0),
  unfamiliar: at("In an unfamiliar room", a0),
  longer: at("takes longer to fall asleep", a0),
  wakes: at("wakes more often", a0),
  loses: at("loses deep sleep", a0),
  dreaming: at("delays dreaming", a0),
  nerves: at("simple nerves", a0),
  wires: at("scalp wires", a0),
  strange: at("a strange room", a0),
  tech: at("a technician down the hall", a0),
  y2016: at("In 2016", a0),
  brown: at("Brown University", a0),
  tamaki: at("Masako Tamaki", a0),
  sasaki: at("Yuka Sasaki", a0),
  stopped: at("stopped throwing away", a0),
  looked: at("looked directly inside", a0),
  brought: at("They brought", a0),
  n35: at("35 healthy", a0),
  sessions: at("two sessions", a0),
  week: at("a week apart", a0),
  meg: at("magnetoencephalography", a0),
  mri: at("structural MRI", a0),
  psg: at("polysomnography", a0),
  mapped: at("mapped electrical", a0),
  scans: at("What appeared on the scans", a0),
  familiar: at("In your familiar bed", a0),
  sync: at("synchronize into slow", a0),
  turns: at("turns down the outside world", a0),
  repair: at("repair cells", a0),
  waste: at("clear metabolic waste", a0),
  memories: at("consolidate memories", a0),
  night1: at("On Night One in a novel setting", a0),
  outSync: at("fell out of sync", a0),
  right: at("The right hemisphere sank", a0),
  dmn: at("Default Mode Network", a0),
  monitoring: at("internal monitoring", a0),
  awareness: at("situational awareness", a0),
  refused: at("refused to drop", a0),
  shallower: at("measurably shallower", a0),
  plain: at("In plain English", a0),
  sentry: at("sentry duty", a0),
};
export const ACT2_END = mid("sentry duty", "Tamaki and Sasaki tested", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const J_HEAD = { from: ACT1_END, to: ACT1_END + 1.15 };
const D_WIN = { from: T2.decades - 0.55, to: T2.decades + 0.55 };
const D_SCAN = { from: T2.scans - 0.6, to: T2.scans + 0.5 };
const WIN = { x: ROOM.window - 160, y: 180, w: 320, h: 320 };

const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly p: number; readonly rot?: number; readonly c?: string }> = ({ x, y, t, size, p, rot = -6, c = "#d8342c" }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 70;
  const k = p < 1 ? 1.6 - 0.6 * p : 1;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp01(p * 2)}>
        <rect x={-w / 2} y={-size * 0.82} width={w} height={size * 1.42} rx={14} fill="#fff4f2" opacity={0.92} stroke={c} strokeWidth={8} />
        <T x={0} y={size * 0.34} t={t} size={size} c={c} />
      </g>
    </L>
  );
};

// ================================================================== A · BEDROOM, 11 PM
const ROOM2_KEYS: readonly CamKey[] = [
  [J_HEAD.to, 1.22, 3250, 600],
  [T2.inside, 1.22, 3250, 600],
  [T2.walls, 1.0, 2600, 590],
  [T2.feet + 1.6, 1.0, 2600, 590],
  [T2.lieFlat + 0.2, 1.22, 3200, 590],
  [T2.slid + 0.4, 1.22, 3200, 590],
  [T2.fne, 1.15, 3220, 560],
  [D_WIN.from, 1.15, 3220, 560],
];
const POWER_C = { x: 2700, y: 330 };

const Bedroom2: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = { dark: 1, layers: 1, quilt: 1, pillows: 3, island: 0, mat: 1, clock: "11:00" };
  const eyes = now < T2.shut ? "wired" : now < T2.power + 0.4 ? "asleep" : "wired";
  const comfy = ease(now, T2.slid, T2.slid + 0.7);
  const ceil = flowMedia("s9c", "s9");
  return (
    <>
      <SafeShot now={now} keys={ROOM2_KEYS} worldW={ROOM_W} shot="bd-room2">
        <BedroomWorld s={s} now={now}>
          {/* the comfy mat: puffs up under Theo */}
          {comfy > 0.01 && (
            <g opacity={comfy}>
              <rect x={ROOM.matL - 10} y={MAT_Y - 40 * comfy} width={ROOM.matR - ROOM.matL + 20} height={36 + 40 * comfy} rx={26} fill="#f6e7ff" {...O} strokeWidth={2.6} />
              {[0, 1, 2, 3].map((i) => (
                <path key={i} d={`M ${ROOM.matL + 120 + i * 200} ${MAT_Y - 30} l 14 -14 l 14 14 l -14 14 Z`} fill="#ffd23f" stroke={INK} strokeWidth={1.6} opacity={0.5 + 0.5 * Math.sin(now * 5 + i)} />
              ))}
            </g>
          )}
          <Lying x={3170} floor={MAT_Y - 40 * comfy} scale={CAST_S} head={-1}>
            {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression={eyes} />}
          </Lying>
          {/* amber streetlamp light across the wall/ceiling */}
          {now > T2.lamp - 0.2 && (
            <path d="M 2200 60 L 2760 20 L 2980 300 L 2420 340 Z" fill="#ffcf73" opacity={0.5 * ease(now, T2.lamp - 0.2, T2.lamp + 0.6)} stroke="none" />
          )}
          {ceil && now > T2.ceiling - 0.3 && now < T2.feet + 1.2 && (
            <MaskedClip now={now} at={T2.ceiling - 0.3} src={ceil} p={box(now, T2.ceiling - 0.3, T2.feet + 0.8)} shape={{ kind: "rect", x: 1950, y: 300, w: 440, h: 248, rx: 14 }} rim={PAL.paper} />
          )}
          {/* 4 FT: last night's bed → tonight's mat */}
          {now > T2.feet - 0.1 && (
            <g opacity={ease(now, T2.feet - 0.1, T2.feet + 0.3) * (1 - ease(now, T2.lieFlat, T2.lieFlat + 0.4))}>
              <path d={`M ${ROOM.bedR + 40} ${FEET + 40} L ${ROOM.matL - 20} ${FEET + 40}`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${ROOM.bedR + 60} ${FEET + 24} L ${ROOM.bedR + 40} ${FEET + 40} L ${ROOM.bedR + 60} ${FEET + 56} M ${ROOM.matL - 40} ${FEET + 24} L ${ROOM.matL - 20} ${FEET + 40} L ${ROOM.matL - 40} ${FEET + 56}`} stroke={PAL.coral} strokeWidth={8} fill="none" strokeLinecap="round" />
              <T x={(ROOM.bedR + ROOM.matL) / 2} y={FEET + 112} t="4 FT" size={64} c={PAL.coral} />
            </g>
          )}
          {/* hard floor + chill under his shoulder blades */}
          {now > T2.boards - 0.1 && now < T2.slid + 0.3 && (
            <g opacity={ease(now, T2.boards - 0.1, T2.boards + 0.3) * (1 - ease(now, T2.slid - 0.2, T2.slid + 0.3))}>
              <rect x={2880} y={MAT_Y + 8} width={420} height={26} rx={10} fill="#ffd23f" opacity={0.55} stroke="none" />
              {now > T2.chill - 0.1 &&
                [0, 1, 2].map((i) => (
                  <path key={i} d={`M ${2860 + i * 260 + ((now * 60) % 80)} ${MAT_Y + 60} q 30 -16 60 0 q 30 16 60 0`} fill="none" stroke="#5aa9e6" strokeWidth={6} strokeLinecap="round" opacity={ease(now, T2.chill - 0.1, T2.chill + 0.4)} />
                ))}
            </g>
          )}
          {now > T2.matter && now < T2.slid + 0.3 && (
            <g opacity={1 - ease(now, T2.slid - 0.2, T2.slid + 0.3)}>
              <Mark x={2880} y={MAT_Y + 100} kind="tick" r={30 * Math.min(1, pop(now, T2.matter))} />
              <Mark x={3420} y={MAT_Y + 100} kind="tick" r={30 * Math.min(1, pop(now, T2.matter + 0.2))} />
            </g>
          )}
        </BedroomWorld>
        {/* POWER DOWN? → ! (same trick) */}
        <Cloud x={POWER_C.x} y={POWER_C.y} w={360} h={230} p={box(now, T2.power - 0.2, T2.blame)} from={{ x: 2950, y: MAT_Y - 150 }}>
          <circle cx={POWER_C.x} cy={POWER_C.y - 10} r={54} fill="none" stroke={now % 0.6 < 0.3 ? "#e0601f" : "#ffb347"} strokeWidth={12} />
          <path d={`M ${POWER_C.x} ${POWER_C.y - 80} L ${POWER_C.x} ${POWER_C.y - 20}`} stroke={now % 0.6 < 0.3 ? "#e0601f" : "#ffb347"} strokeWidth={12} strokeLinecap="round" />
        </Cloud>
        <Cloud x={POWER_C.x} y={POWER_C.y} w={300} h={210} p={box(now, T2.trick, T2.fne + 0.2)} from={{ x: 2950, y: MAT_Y - 150 }}>
          <T x={POWER_C.x} y={POWER_C.y + 40} t="!" size={130} c="#e0601f" />
        </Cloud>
      </SafeShot>
      <DayChip t="HOUR ONE · THE NIGHT WATCH" p={box(now, J_HEAD.to - 0.1, T2.inside + 0.4)} />
      <Pill x={1440} y={96} t="11:00 PM" p={box(now, T2.eleven + 0.3, T2.walls)} size={46} />
      <Pill x={560} y={96} t="SAME WALLS" p={box(now, T2.walls, T2.lamp)} />
      <Pill x={1000} y={96} t="LOCKED DOOR" p={box(now, T2.locked, T2.lamp)} />
      <Pill x={1440} y={96} t="SAME STREETLAMP" p={box(now, T2.lamp, T2.safe)} fill="#fff1d6" />
      <Pill x={1440} y={96} t="100% SAFE" p={box(now, T2.safe, T2.lieFlat)} fill="#eef7ee" />
      <Pill x={960} y={96} t="POWER DOWN?" p={box(now, T2.power, T2.blame)} size={46} />
      <Pill x={560} y={96} t="HARD FLOOR?" p={box(now, T2.boards, T2.slid)} />
      <Pill x={960} y={96} t="FLOOR CHILL?" p={box(now, T2.chill, T2.slid)} />
      <Pill x={560} y={96} t="COMFY MAT" p={box(now, T2.slid + 0.3, T2.fne)} fill="#f6e7ff" />
      <Pill x={960} y={96} t="NEW SPOT" p={box(now, T2.newSpot, T2.fne)} />
      <Pill x={1360} y={96} t="SAME TRICK" p={box(now, T2.trick, T2.fne)} fill="#ffe1dc" />
      <Stamp x={1250} y={600} t="THE FIRST-NIGHT EFFECT" size={56} p={box(now, T2.fne + 0.6, D_WIN.from + 0.1)} rot={-4} c="#7b3fa0" />
    </>
  );
};

// ================================================================== B · SLEEP LAB
const LAB_KEYS: readonly CamKey[] = [
  [D_WIN.to, 1.08, 1060, 560],
  [T2.unfamiliar - 0.4, 1.08, 1060, 560],
  [T2.unfamiliar + 0.4, 1.45, MON.x + MON.w / 2, 430],
  [T2.nerves - 0.4, 1.45, MON.x + MON.w / 2, 430],
  [T2.nerves + 0.4, 1.08, 1060, 560],
  [T2.y2016 - 0.5, 1.08, 1060, 560],
  [T2.y2016 + 0.2, 1.0, 2150, 540],
  [T2.y2016 + 0.9, 1.0, 3180, 540],
  [T2.meg - 0.3, 1.0, 3180, 540],
  [T2.meg + 0.5, 1.2, 3560, 520],
  [D_SCAN.from, 1.2, 3560, 520],
];

const MonRow: React.FC<{ readonly i: number; readonly t: string; readonly p: number }> = ({ i, t, p }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${MON.x + 30} ${MON.y + 104 + i * 56})`}>
      <circle cx={18} cy={-10} r={16} fill={PAL.coral} {...O} strokeWidth={2} />
      <T x={50} y={2} t={t} size={32} c={PAL.navy} anchor="start" />
    </g>
  );

const LabBody: React.FC<{ readonly now: number }> = ({ now }) => {
  // the Night One sheet: desk → bin (throwing away), later bin → board (KEPT)
  const throwK = ease(now, T2.throwing + 0.2, T2.throwing + 1.2);
  const sheetX = lerp(LAB.desk + 160, LAB.bin, throwK);
  const sheetY = lerp(FEET - 340, FEET - 150, throwK) - Math.sin(throwK * Math.PI) * 220;
  const wiresP = ease(now, T2.wires, T2.wires + 0.4);
  const s10 = FLOW.s10;
  const s11 = FLOW.s11;
  const hostA = now < T2.y2016 ? pop(now, D_WIN.to + 0.2) * (1 - ease(now, T2.y2016 - 0.5, T2.y2016 - 0.2)) : 0;
  const hostB = now > T2.y2016 + 0.9 ? ease(now, T2.y2016 + 0.9, T2.y2016 + 1.3) * (1 - ease(now, T2.meg - 0.3, T2.meg + 0.1)) : 0;
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB_W} shot="bd-lab">
        <LabWorld>
          {/* volunteer asleep (badly) in the lab bed, wires to the box */}
          <Lying x={600} floor={FEET - 250} scale={1.55} head={-1}>
            {(p) => <Volunteer x={p.x} y={p.y} scale={p.scale} n={1} expression={now < T2.nerves ? "worried" : "neutral"} />}
          </Lying>
          {wiresP > 0.01 &&
            [0, 1, 2, 3].map((i) => (
              <path key={i} d={`M ${300 + i * 10} ${FEET - 360 + i * 8} Q ${560} ${FEET - 520 - i * 20} ${LAB.bed + 360 + i * 8} ${FEET - 300}`} fill="none" stroke={[PAL.coral, PAL.blue, PAL.mustard, PAL.teal][i]} strokeWidth={4} opacity={wiresP} />
            ))}
          {/* monitor: the four Night One symptoms */}
          <T x={MON.x + MON.w / 2} y={MON.y + 40} t="NIGHT 1" size={30} c={PAL.coral} o={ease(now, D_WIN.to, D_WIN.to + 0.4)} />
          <MonRow i={0} t="SLOWER TO SLEEP" p={pop(now, T2.longer)} />
          <MonRow i={1} t="WAKES MORE" p={pop(now, T2.wakes)} />
          <MonRow i={2} t="LESS DEEP SLEEP" p={pop(now, T2.loses)} />
          <MonRow i={3} t="DREAMS DELAYED" p={pop(now, T2.dreaming)} />
          {/* the Night One sheet flies into the bin */}
          {now > T2.throwing && now < T2.y2016 && <DataSheet x={sheetX} y={sheetY} rot={throwK * 140} s={0.9 - throwK * 0.3} o={1 - ease(now, T2.throwing + 1.1, T2.throwing + 1.3)} />}
          {/* "simple nerves?": Flow photo (s10) above the lab bed */}
          {s10 && now > T2.nerves - 0.3 && now < T2.y2016 && (
            <MaskedClip now={now} at={T2.nerves - 0.3} src={s10} p={box(now, T2.nerves - 0.3, T2.y2016 - 0.4)} shape={{ kind: "rect", x: 600, y: 300, w: 400, h: 225, rx: 14 }} rim={PAL.paper} />
          )}
          {[
            { t: T2.wires, s: "SCALP WIRES", x: 330, y: 470 },
            { t: T2.strange, s: "STRANGE ROOM", x: 1000, y: 690 },
            { t: T2.tech, s: "TECHNICIAN", x: MON.x + MON.w / 2, y: MON.y + MON.h + 70 },
          ].map((c) => (
            <g key={c.s} opacity={box(now, c.t, T2.y2016 - 0.4)}>
              <rect x={c.x - textW(c.s, 30) / 2 - 18} y={c.y - 34} width={textW(c.s, 30) + 36} height={48} rx={14} fill="#fff1d6" {...O} strokeWidth={2.2} />
              <T x={c.x} y={c.y} t={c.s} size={30} c={PAL.navy} />
            </g>
          ))}
          {/* ---------- station B: the 2016 board */}
          <T x={LAB.board} y={210} t="2016 · BROWN UNIVERSITY" size={52} c={PAL.navy} o={ease(now, T2.brown - 0.2, T2.brown + 0.3)} />
          <Tamaki x={LAB.tamaki} y={FEET} scale={CAST_S} expression="happy" opacity={ease(now, T2.y2016 + 0.6, T2.y2016 + 1.0)} />
          <Sasaki x={LAB.sasaki} y={FEET} scale={CAST_S} expression="neutral" facing={-1} opacity={ease(now, T2.y2016 + 0.6, T2.y2016 + 1.0)} />
          {now > T2.tamaki - 0.1 && now < T2.meg && (
            <g opacity={1 - ease(now, T2.meg - 0.5, T2.meg - 0.1)}>
              <NameTag x={BOARD.x + 185} y={280} name="MASAKO TAMAKI" />
              {now > T2.sasaki - 0.1 && <NameTag x={BOARD.x + 185} y={345} name="YUKA SASAKI" />}
            </g>
          )}
          {/* Night One data KEPT + a look inside the sleeping brain */}
          {now > T2.stopped && now < T2.meg && (
            <g opacity={ease(now, T2.stopped, T2.stopped + 0.4) * (1 - ease(now, T2.meg - 0.5, T2.meg - 0.1))}>
              <DataSheet x={BOARD.x + 150} y={480} s={0.9} rot={-6} />
              <Mark x={BOARD.x + 205} y={420} kind="tick" r={28} />
              <T x={BOARD.x + 150} y={590} t="KEPT" size={36} c={PAL.blue} />
            </g>
          )}
          {now > T2.looked && now < T2.meg && (
            <g opacity={ease(now, T2.looked, T2.looked + 0.4) * (1 - ease(now, T2.meg - 0.4, T2.meg))} transform={`translate(${LAB.board + 360} 360)`}>
              <WaveBrain x={0} y={0} s={0.5} now={now} lc="#f0b0c4" rc="#f0b0c4" la={14} ra={14} lf={0.5} rf={0.5} />
              <circle cx={40} cy={-20} r={90} fill="#eaf6ff" opacity={0.35} stroke={INK} strokeWidth={6} />
              <path d="M 104 44 L 170 110" stroke={INK} strokeWidth={16} strokeLinecap="round" />
            </g>
          )}
          {/* 35 volunteers, 2 sessions 1 week apart */}
          {Array.from({ length: 35 }, (_, i) => {
            const p = pop(now, T2.n35 + i * 0.025);
            const cx = BOARD.x + 350 + (i % 7) * 46;
            const cy = 300 + Math.floor(i / 7) * 46;
            return p > 0.01 ? <circle key={i} cx={cx} cy={cy} r={15 * Math.min(1, p)} fill={[PAL.coral, PAL.blue, PAL.teal, PAL.mustard, PAL.plum][i % 5]} stroke={INK} strokeWidth={2} /> : null;
          })}
          <T x={BOARD.x + 488} y={560} t="35 VOLUNTEERS" size={38} c={PAL.navy} o={ease(now, T2.n35, T2.n35 + 0.4)} />
          {[0, 1].map((k) => {
            const p = pop(now, T2.sessions + k * 0.3);
            return p > 0.01 ? (
              <g key={k} opacity={clamp01(p * 1.6)} transform={`translate(${BOARD.x + 300 + k * 380} 680)`}>
                <rect x={-80} y={-50} width={160} height={110} rx={12} fill={PAL.paper} {...O} strokeWidth={2.4} />
                <rect x={-80} y={-50} width={160} height={30} rx={12} fill={PAL.coral} {...O} strokeWidth={2.4} />
                <T x={0} y={40} t={`NIGHT ${k ? "B" : "A"}`} size={34} c={PAL.navy} />
              </g>
            ) : null;
          })}
          {now > T2.week && (
            <g opacity={ease(now, T2.week, T2.week + 0.4)}>
              <path d={`M ${BOARD.x + 395} 680 L ${BOARD.x + 585} 680`} stroke={PAL.navy} strokeWidth={6} strokeLinecap="round" />
              <path d={`M ${BOARD.x + 565} 666 L ${BOARD.x + 585} 680 L ${BOARD.x + 565} 694`} stroke={PAL.navy} strokeWidth={6} fill="none" strokeLinecap="round" />
              <T x={BOARD.x + 490} y={650} t="+1 WEEK" size={30} c={PAL.navy} />
            </g>
          )}
          {/* MEG / MRI / PSG tiles + the scanner photo (gateway) */}
          {[
            { t: T2.meg, s: "MEG" },
            { t: T2.mri, s: "MRI" },
            { t: T2.psg, s: "PSG" },
          ].map((c, i) => {
            const p = pop(now, c.t);
            return p > 0.01 ? (
              <g key={c.s} opacity={clamp01(p * 1.6)} transform={`translate(${LAB.board + 160 + i * 200} 340) scale(${Math.min(1.06, p)})`}>
                <rect x={-80} y={-60} width={160} height={120} rx={18} fill={[PAL.sky, PAL.sageLight, PAL.lavender][i]} {...O} strokeWidth={2.4} />
                <T x={0} y={18} t={c.s} size={48} c={PAL.navy} />
              </g>
            ) : null;
          })}
          {s11 ? (
            <MaskedClip now={now} at={T2.meg} src={s11} p={pop(now, T2.meg - 0.2)} shape={{ kind: "rect", x: SCAN_FRAME.x, y: SCAN_FRAME.y, w: SCAN_FRAME.w, h: SCAN_FRAME.h, rx: 10 }} rim={PAL.paper} />
          ) : (
            now > T2.meg - 0.2 && (
              <g opacity={ease(now, T2.meg - 0.2, T2.meg + 0.2)} transform={`translate(${SCAN_FRAME.x} ${SCAN_FRAME.y})`} {...O} strokeWidth={2.4}>
                <rect x={-SCAN_FRAME.w / 2} y={-SCAN_FRAME.h / 2} width={SCAN_FRAME.w} height={SCAN_FRAME.h} rx={10} fill="#dfe9fb" />
                <path d="M -60 -40 Q 0 -100 60 -40 L 60 30 L -60 30 Z" fill="#ffffff" />
                <rect x={-150} y={30} width={300} height={40} rx={14} fill="#c9d3dd" />
              </g>
            )
          )}
          {now > T2.mapped && (
            <path
              d={`M ${SCAN_FRAME.x - 200} 760 ${Array.from({ length: 24 }, (_, i) => `L ${SCAN_FRAME.x - 200 + (i + 1) * 17} ${760 + Math.sin(i * 0.9 - now * 3) * 18}`).join(" ")}`}
              fill="none"
              stroke={PAL.blue}
              strokeWidth={5}
              opacity={ease(now, T2.mapped, T2.mapped + 0.4)}
            />
          )}
          {/* host */}
          {hostA > 0.01 && (
            <g opacity={clamp01(hostA * 1.5)}>
              <HostLive now={now} x={LAB.host} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={110} pointer="point" />
            </g>
          )}
          {hostB > 0.01 && (
            <g opacity={hostB}>
              <HostLive now={now} x={BOARD.x + BOARD.w - 60} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
            </g>
          )}
        </LabWorld>
      </SafeShot>
      <Pill x={960} y={96} t="FOR DECADES: A NUISANCE" p={box(now, T2.nuisance, T2.unfamiliar)} />
      <Pill x={960} y={1000} t="NIGHT 1 DATA → BIN" p={box(now, T2.throwing + 0.3, T2.unfamiliar)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="SIMPLE NERVES?" p={box(now, T2.nerves + 0.2, T2.y2016 - 0.4)} size={46} />
      <Pill x={960} y={1000} t="TWO SESSIONS, ONE WEEK APART" p={box(now, T2.sessions, T2.meg - 0.3)} />
      <Pill x={960} y={1000} t="SLOW WAVES, BOTH HALVES" p={box(now, T2.mapped, D_SCAN.from)} />
    </>
  );
};

// ================================================================== C · BRAIN STAGE
const BRAIN_KEYS: readonly CamKey[] = [
  [D_SCAN.to, 1.0, 960, 540],
  [T2.night1, 1.0, 960, 540],
  [T2.right + 0.5, 1.04, 960, 540],
  [ACT2_END, 1.04, 960, 540],
];

const PanelRow: React.FC<{ readonly i: number; readonly t: string; readonly p: number; readonly o: number; readonly icon: React.ReactNode }> = ({ i, t, p, o, icon }) =>
  p <= 0.01 || o <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6) * o} transform={`translate(${PANEL.x + 70} ${PANEL.y + 230 + i * 100})`}>
      <circle cx={0} cy={-12} r={34} fill="#eef1f7" {...O} strokeWidth={2.2} />
      <g transform="translate(0 -12)">{icon}</g>
      <T x={60} y={2} t={t} size={36} c={PAL.navy} anchor="start" />
    </g>
  );

export const BrainBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const fam = now >= T2.familiar - 0.2 && now < T2.night1 + 0.3;
  const famO = ease(now, T2.familiar - 0.2, T2.familiar + 0.3) * (1 - ease(now, T2.night1 - 0.1, T2.night1 + 0.3));
  const n1O = ease(now, T2.night1, T2.night1 + 0.4);
  const desync = ease(now, T2.outSync, T2.outSync + 1.0);
  const deep = ease(now, T2.right, T2.right + 1.2);
  const watch = ease(now, T2.dmn, T2.dmn + 1.0);
  const lc = `rgb(${Math.round(lerp(240, 255, watch))},${Math.round(lerp(176, 196, watch))},${Math.round(lerp(196, 80, watch))})`;
  const rc = `rgb(${Math.round(lerp(240, 120, deep))},${Math.round(lerp(176, 140, deep))},${Math.round(lerp(196, 230, deep))})`;
  const clip = flowMedia("s12c", "s12");
  return (
    <>
      <SafeShot now={now} keys={BRAIN_KEYS} worldW={BRAIN_W} shot="bd-brain">
        <BrainStage>
          <WaveBrain
            x={BRAIN_C.x}
            y={BRAIN_C.y}
            s={BRAIN_C.s}
            now={now}
            lc={lc}
            rc={rc}
            la={lerp(28, 14, desync)}
            ra={lerp(28, 44, desync)}
            lf={lerp(0.45, 1.5, desync)}
            rf={lerp(0.45, 0.3, desync)}
            eye={ease(now, T2.sentry - 0.4, T2.sentry + 0.3)}
            zz={deep}
          />
          {/* DMN nodes on the left half */}
          {watch > 0.01 &&
            [[-150, -40], [-90, -120], [-60, 30], [-150, 70], [-110, -10]].map(([dx, dy], i, arr) => (
              <g key={i} opacity={watch}>
                {i > 0 && <path d={`M ${BRAIN_C.x + arr[i - 1][0] * BRAIN_C.s} ${BRAIN_C.y + arr[i - 1][1] * BRAIN_C.s} L ${BRAIN_C.x + dx * BRAIN_C.s} ${BRAIN_C.y + dy * BRAIN_C.s}`} stroke="#c2560f" strokeWidth={5} />}
                <circle cx={BRAIN_C.x + dx * BRAIN_C.s} cy={BRAIN_C.y + dy * BRAIN_C.s} r={12 + 3 * Math.sin(now * 6 + i)} fill="#ffd23f" stroke={INK} strokeWidth={2.4} />
              </g>
            ))}
          <T x={BRAIN_C.x} y={980} t={now < T2.dmn ? "" : "DEFAULT MODE NETWORK (LEFT)"} size={40} c="#c2560f" o={watch} />
          {/* side panel: phase A (your own bed) */}
          {fam && (
            <g opacity={famO}>
              <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="YOUR OWN BED" size={48} c={PAL.navy} />
              <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 140} t={now > T2.sync ? "BOTH HALVES IN SYNC" : ""} size={34} c={PAL.blue} />
            </g>
          )}
          <PanelRow i={0} t="WORLD TURNED DOWN" p={pop(now, T2.turns)} o={famO} icon={<path d="M -16 8 L -16 -8 L -4 -8 L 10 -20 L 10 20 L -4 8 Z" fill={PAL.navy} stroke="none" />} />
          <PanelRow i={1} t="REPAIR CELLS" p={pop(now, T2.repair)} o={famO} icon={<path d="M -14 14 L 8 -8 M 4 -18 Q 18 -16 16 -2" stroke={PAL.navy} strokeWidth={7} fill="none" strokeLinecap="round" />} />
          <PanelRow i={2} t="CLEAR WASTE" p={pop(now, T2.waste)} o={famO} icon={<path d="M -12 -14 L 12 -14 L 9 16 L -9 16 Z M -16 -14 L 16 -14" stroke={PAL.navy} strokeWidth={4} fill="#c9d3dd" />} />
          <PanelRow i={3} t="SAVE MEMORIES" p={pop(now, T2.memories)} o={famO} icon={<path d="M 0 -18 L 5 -5 L 18 -5 L 8 4 L 12 18 L 0 9 L -12 18 L -8 4 L -18 -5 L -5 -5 Z" fill="#ffd23f" stroke={INK} strokeWidth={2} />} />
          {/* side panel: phase B (Night One) */}
          {n1O > 0.01 && (
            <g opacity={n1O}>
              <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 80} t="NIGHT ONE · NEW PLACE" size={44} c={PAL.coral} />
              <T x={PANEL.x + PANEL.w / 2} y={PANEL.y + 140} t={now > T2.outSync ? "OUT OF SYNC" : ""} size={36} c={PAL.coral} />
            </g>
          )}
          <DepthMeter x={PANEL.x + 50} y={PANEL.y + 220} w={PANEL.w - 100} v={0.9 * deep} c="#5b74d6" label="RIGHT HALF · DEEP" o={n1O * ease(now, T2.right, T2.right + 0.4)} />
          <DepthMeter x={PANEL.x + 50} y={PANEL.y + 340} w={PANEL.w - 100} v={0.35 * ease(now, T2.refused, T2.refused + 0.8) + 0.05} c="#f08a24" label="LEFT HALF · SHALLOW" o={n1O * ease(now, T2.dmn, T2.dmn + 0.4)} />
          {clip && now > T2.shallower - 0.3 && <MaskedClip now={now} at={T2.shallower - 0.3} src={clip} p={pop(now, T2.shallower - 0.3)} shape={{ kind: "rect", x: PANEL.x + PANEL.w / 2, y: PANEL.y + 520, w: 380, h: 214, rx: 12 }} rim={PAL.paper} />}
          {/* tags beside the left half */}
          {[
            { t: T2.monitoring, s: "MONITORING", y: 380 },
            { t: T2.awareness, s: "AWARENESS", y: 460 },
          ].map((c) => (
            <g key={c.s} opacity={box(now, c.t, T2.plain)}>
              <rect x={TAG_X - textW(c.s, 26) / 2 - 14} y={c.y - 31} width={textW(c.s, 26) + 28} height={44} rx={13} fill="#fff1d6" {...O} strokeWidth={2.2} />
              <T x={TAG_X} y={c.y} t={c.s} size={26} c={PAL.navy} />
            </g>
          ))}
          {/* host between the brain and the panel */}
          {now > D_SCAN.to && (
            <g opacity={ease(now, D_SCAN.to, D_SCAN.to + 0.4)}>
              <HostLive now={now} x={1135} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={115} pointer="point" />
            </g>
          )}
        </BrainStage>
      </SafeShot>
      <Pill x={960} y={96} t="WHAT THE SCANS SHOWED" p={box(now, T2.scans + 0.4, T2.familiar)} size={46} />
      <Stamp x={700} y={150} t="ON SENTRY DUTY" size={60} p={pop(now, T2.sentry)} rot={-5} c="#c2560f" />
    </>
  );
};

// ================================================================== scenes
export const ACT2_SCENES = [
  crossScene("B2-HeadDive", J_HEAD.from, J_HEAD.to, {
    outer: ProtocolLast,
    inner: Bedroom2,
    portal: gateCircle(WALL_KEYS, J_HEAD.from, WALL_W, NERVE_HEAD.x, NERVE_HEAD.y, NERVE_HEAD.r),
    rim: "#ffb800",
    flash: "#fff4d6",
    innerBg: "#2f3f7a",
    lines: true,
  }),
  mkScene("B2-Room", J_HEAD.to, D_WIN.from, Bedroom2),
  crossScene("B2-WindowDive", D_WIN.from, D_WIN.to, { outer: Bedroom2, inner: LabBody, portal: gateRect(ROOM2_KEYS, D_WIN.from, ROOM_W, WIN.x, WIN.y, WIN.w, WIN.h, 6), innerBg: "#d8ecf2" }),
  mkScene("B2-Lab", D_WIN.to, D_SCAN.from, LabBody),
  crossScene("B2-ScanDive", D_SCAN.from, D_SCAN.to, {
    outer: LabBody,
    inner: BrainBody,
    portal: gateRect(LAB_KEYS, D_SCAN.from, LAB_W, SCAN_FRAME.x - SCAN_FRAME.w / 2, SCAN_FRAME.y - SCAN_FRAME.h / 2, SCAN_FRAME.w, SCAN_FRAME.h, 10),
    innerBg: "#ece7ff",
  }),
  mkScene("B2-Brain", D_SCAN.to, ACT2_END, BrainBody),
];

export const ACT2_SFX: SfxCue[] = [
  cue(J_HEAD.from + 0.05, "whoosh"),
  cue(T2.eleven + 0.3, "clock-tick"),
  cue(T2.walls, "pop-small"),
  cue(T2.locked, "click"),
  cue(T2.lamp, "sparkle-twinkle"),
  cue(T2.safe, "ding"),
  cue(T2.feet, "swipe"),
  cue(T2.shut, "pop-small"),
  cue(T2.power, "power-down", 0.6),
  cue(T2.boards, "click"),
  cue(T2.chill, "whoosh-soft"),
  cue(T2.matter, "ding"),
  cue(T2.slid, "boing"),
  cue(T2.newSpot, "pop-small"),
  cue(T2.trick, "pop"),
  cue(T2.fne + 0.6, "slam", 0.4),
  cue(D_WIN.from + 0.05, "whoosh-soft"),
  cue(T2.nuisance, "pop-small"),
  cue(T2.throwing + 0.2, "swipe"),
  cue(T2.throwing + 1.1, "clank", 0.5),
  cue(T2.longer, "click"),
  cue(T2.wakes, "click"),
  cue(T2.loses, "click"),
  cue(T2.dreaming, "click"),
  cue(T2.nerves, "pop"),
  cue(T2.wires, "pop-small"),
  cue(T2.strange, "pop-small"),
  cue(T2.tech, "pop-small"),
  cue(T2.y2016 + 0.2, "whoosh-soft"),
  cue(T2.brown, "ding"),
  cue(T2.tamaki, "pop"),
  cue(T2.sasaki, "pop"),
  cue(T2.stopped, "swipe"),
  cue(T2.looked, "sparkle-twinkle"),
  cue(T2.n35, "notification"),
  cue(T2.sessions, "pop-small"),
  cue(T2.week, "swipe"),
  cue(T2.meg, "click"),
  cue(T2.mri, "click"),
  cue(T2.psg, "click"),
  cue(T2.mapped, "aura-hum", 0.5),
  cue(D_SCAN.from + 0.05, "whoosh"),
  cue(T2.familiar, "ding"),
  cue(T2.sync, "whoosh-soft"),
  cue(T2.turns, "pop-small"),
  cue(T2.repair, "pop-small"),
  cue(T2.waste, "pop-small"),
  cue(T2.memories, "sparkle-twinkle"),
  cue(T2.night1, "swipe"),
  cue(T2.outSync, "boing"),
  cue(T2.right, "heavenly-shimmer", 0.5),
  cue(T2.dmn, "neuron-zap", 0.5),
  cue(T2.monitoring, "pop-small"),
  cue(T2.awareness, "pop-small"),
  cue(T2.shallower, "click"),
  cue(T2.sentry, "slam", 0.4),
];
