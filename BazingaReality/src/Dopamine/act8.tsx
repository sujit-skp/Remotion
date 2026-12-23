// Story 17.1 · ACT 8 = PART 8 ("If Ethan did not know about the seesaw…" → "…between yourself and your compulsive
// trigger.") Claude, 2026-12-21. Part 7 ends in the desk room (act7 `Desk7`, which also plays this part's opening:
// the thought cloud, the cave on day three, the phone back, the CRAVE/HIT/RELIEF loop). Then:
//  A  DESK ROOM (Desk7) → DIVE into the glowing phone in his hands →
//  B  PLAN WALL (one wide 3840 world, lib/sets8): left room — Lembke's real photo (Commons, CC BY 3.0), the 30-DAY
//     calendar (24 H: NOT ENOUGH; 30 days ticked), Ethan's seesaw board (the 12 gremlins climb off, level, BASELINE
//     RESET), host right; camera slide (the one slide of the part) → right room — Flow s24 (the cabin) + NOT NEEDED;
//     2027: WORK · MAPS · BANKING · FAMILY; the big board: A REAL RESET (not zero tech / a blank wall; CUT supernormal
//     stimuli · bottomless feeds · variable-ratio traps; KEEP healthy effort-based dopamine), then THE 30-DAY PROTOCOL
//     road map (4 phases); PHASE 1 banner → DIVE into the DAY 0 dot →
//  C  HALLWAY (Phase One, Day Zero; continues in Part 9): the plan board — WILLPOWER ✗, a brain with the prefrontal
//     cortex lit, a battery that runs down, 2 PM; SELF-BINDING (Lembke): PHYSICAL · CHRONOLOGICAL · CATEGORICAL.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ARCHIVE } from "./archive";
import { ACT7_END, Desk7, ORDER, SLOTS, MINI_TILT, T8A } from "./act7";
import { Framed, Pill, Screen } from "./lib/actui";
import { ActCard, Stamp, cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, INK, O, PAL, Phone } from "./lib/cast";
import { AlarmClock, Cloud, DayChip, Sparkle, T } from "./lib/common";
import { Speech } from "./lib/bits";
import { AppIcon } from "./lib/sets1";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { BrainSide, Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { DESK, FEET } from "./lib/sets1";
import { Gremlin, Seesaw, beamAt } from "./lib/sets6";
import { CAL_CELL, HALL, HallBack, NeedArt, PLAN, PLAN_W, PlanBack } from "./lib/sets8";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT7_END;
const tk = at("It takes roughly four weeks", a0);
const lu = at("Lembke uses for creating", a0);
const p1 = at("Phase One", a0);
export const T8 = {
  ...T8A,
  lembke: at("Lembke found", a0),
  overstim: at("digital overstimulation", a0),
  hours24: at("twenty four hours is nowhere near", a0),
  recal: at("to recalibrate", a0),
  takes: tk,
  thirty: at("thirty days", tk),
  climb: at("climb off the pain side", a0),
  reset: at("natural baseline to reset", a0),
  panic: at("before you panic", a0),
  cabin: at("wooden cabin", a0),
  realistic: at("completely realistic", a0),
  y2027: at("You live in twenty twenty seven", a0),
  computer: at("You probably need a computer", a0),
  maps: at("maps", a0),
  banking: at("banking", a0),
  family: at("and family", a0),
  realReset: at("A real, science backed dopamine reset", a0),
  eliminating: at("eliminating all technology", a0),
  blankWall: at("staring at a blank wall", a0),
  cutting: at("It is about cutting off", a0),
  supernormal: at("supernormal stimuli", a0),
  bottomless: at("bottomless", a0),
  variable: at("variable ratio traps", a0),
  keeping: at("while keeping", a0),
  effort: at("effort based dopamine circuits", a0),
  walk: at("Let us walk through", a0),
  weekByWeek: at("week by week", a0),
  fourRules: at("four specific rules", a0),
  phase1: p1,
  dayZero: at("Day Zero", p1),
  before: at("Before Ethan starts day one", a0),
  willpower: at("does not rely on willpower", a0),
  lives: at("Willpower lives", a0),
  tired: at("gets tired", a0),
  two: at("two oclock in the afternoon", a0),
  instead: at("Instead, he builds self binding", a0),
  physical: at("physical", lu),
  chrono: at("chronological", lu),
  categorical: at("categorical", lu),
  trigger: at("compulsive trigger", a0),
};
export const ACT8_END = mid("compulsive trigger", "First, Ethan identifies his exact", a0);
const cu = at("the culprit is not", a0);
/** Part 9 opens in this same hallway (Hall keeps playing until the dive through the bedroom door). */
export const T9A = {
  first: at("First, Ethan identifies his exact", a0),
  internet: at("the internet", cu),
  infinite: at("It is infinite scroll", a0),
  algo: at("algorithmic recommendation", a0),
  news: at("compulsive news refreshing", a0),
  gaming: at("late night gaming", a0),
  river: at("does not throw his phone in a river", a0),
  deletes: at("He deletes the infinite scroll apps", a0),
  logs: at("He logs out of them", a0),
  blocker: at("site blocker", a0),
  password: at("twenty character random password", a0),
  another: at("stored in another room", a0),
  importantly: at("Most importantly", a0),
  clock: at("ten dollar physical alarm clock", a0),
  plugs: at("plugs his phone in outside his bedroom", a0),
  inside: at("Inside his head", a0),
  wait: at("Wait a minute", a0),
  emergency: at("emergency at two in the morning", a0),
  tallest: at("tallest building", a0),
  ignores: at("Ethan ignores the pink brain", a0),
  goal: at("The goal of Day Zero", a0),
  sixty: at("sixty seconds of awkward", a0),
  sixty2: at("Sixty seconds is long enough", a0),
  catchHand: at("catch your hand", a0),
  phase2: at("Phase Two", a0),
  days110: at("Days One Through Ten", a0),
};
/** The dive through the bedroom door (Part 9). */
export const D9A = { from: T9A.days110 + 0.6, to: T9A.days110 + 1.5 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travels
const DA = { from: T8.clinical - 0.4, to: T8.clinical + 0.55 }; // into the phone in his hands
const DB = { from: T8.dayZero + 0.25, to: T8.dayZero + 1.15 }; // into the DAY 0 dot
const PHONE_SEAT = { x: DESK.chairX, y: FEET + CAST_S * (70 - 218) } as const;

// ================================================================== B · PLAN WALL
/** Ethan's seesaw on the board: the 12 gremlins climb off one by one (to the right), the beam comes back to level. */
const LEAVE_STEP = 0.42;
const leaveK = (now: number, i: number) => ease(now, T8.climb + i * LEAVE_STEP, T8.climb + i * LEAVE_STEP + 0.6);
const SawBoard: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = PLAN.saw;
  const gone = ORDER.reduce<number>((n, _i, k) => n + leaveK(now, k), 0) / ORDER.length;
  const tilt = MINI_TILT * (1 - gone);
  return (
    <svg x={f.x - f.w / 2} y={f.y - f.h / 2} width={f.w} height={f.h} viewBox="260 300 1360 765" preserveAspectRatio="xMidYMid slice" overflow="hidden">
      <rect x={0} y={0} width={1920} height={1080} fill="#bfe6ff" />
      <path d={`M -100 ${FEET - 40} Q 200 600 600 640 Q 900 560 1200 630 Q 1600 600 2020 ${FEET - 60} L 2020 1200 L -100 1200 Z`} fill="#f7b8cc" stroke={INK} strokeWidth={4} />
      <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
      {ORDER.map((i, k) => {
        const lk = leaveK(now, k);
        if (lk >= 0.999) return null;
        const s = SLOTS[i];
        const b = beamAt(s.d, tilt, s.lift);
        const x = b.x + lk * 520;
        const y = lerp(b.y, FEET, lk) - Math.sin(lk * Math.PI) * 160;
        return (
          <g key={i} transform={`rotate(${tilt * (1 - lk)} ${x} ${y})`}>
            <Gremlin x={x} y={y} s={0.85} facing={lk > 0.01 ? 1 : -1} mood="grin" o={1 - ease(lk, 0.7, 1)} />
          </g>
        );
      })}
    </svg>
  );
};

const NEEDS = [
  { k: 0 as const, t: "WORK · SCHOOL", at: T8.computer },
  { k: 1 as const, t: "MAPS", at: T8.maps },
  { k: 2 as const, t: "BANKING", at: T8.banking },
  { k: 3 as const, t: "FAMILY", at: T8.family },
];
const B = PLAN.board;
const CutKeep: React.FC<{ readonly now: number; readonly o: number }> = ({ now, o }) => {
  if (o <= 0.01) return null;
  const cut = [
    { l: ["SUPERNORMAL", "STIMULI"], at: T8.supernormal },
    { l: ["BOTTOMLESS", "FEEDS"], at: T8.bottomless },
    { l: ["VARIABLE-RATIO", "TRAPS"], at: T8.variable },
  ];
  const keep = [
    { l: ["HEALTHY", "CIRCUITS"], at: T8.keeping + 0.3 },
    { l: ["EFFORT-BASED", "DOPAMINE"], at: T8.effort },
  ];
  const colL = B.x + 200;
  const colR = B.x + B.w - 190;
  return (
    <L kind="overlay">
      <g opacity={o}>
        <T x={B.x + B.w / 2} y={B.y + 74} t="A REAL RESET" size={50} c={PAL.navy} o={ease(now, T8.realReset, T8.realReset + 0.3)} />
        <T x={B.x + B.w / 2} y={B.y + 190} t="IT IS NOT…" size={36} c={PAL.blue} o={ease(now, T8.eliminating - 0.2, T8.eliminating + 0.1) * (1 - ease(now, T8.cutting - 0.3, T8.cutting))} />
        <Pill x={B.x + B.w / 2} y={B.y + 300} t="ZERO TECH" p={box(now, T8.eliminating, T8.cutting - 0.3)} size={48} strike={now > T8.eliminating + 0.7} />
        <Pill x={B.x + B.w / 2} y={B.y + 430} t="A BLANK WALL" p={box(now, T8.blankWall, T8.cutting - 0.3)} size={48} strike={now > T8.blankWall + 0.7} />
        {now > T8.cutting - 0.1 && (
          <g opacity={ease(now, T8.cutting - 0.1, T8.cutting + 0.3)}>
            <path d={`M ${B.x + B.w / 2} ${B.y + 140} L ${B.x + B.w / 2} ${B.y + B.h - 30}`} stroke="#c9b8a0" strokeWidth={4} />
            <T x={colL} y={B.y + 190} t="CUT" size={50} c={PAL.bad} />
            <T x={colR} y={B.y + 190} t="KEEP" size={50} c={PAL.teal} />
          </g>
        )}
        {cut.map((c, i) => {
          const p = box(now, c.at);
          if (p <= 0.01) return null;
          const y = B.y + 290 + i * 130;
          return (
            <g key={c.l[0]} opacity={clamp01(p * 1.6)}>
              <Mark x={colL - 150} y={y} kind="cross" r={22} />
              <T x={colL + 24} y={y - 6} t={c.l[0]} size={32} c={INK} />
              <T x={colL + 24} y={y + 32} t={c.l[1]} size={32} c={INK} />
            </g>
          );
        })}
        {keep.map((c, i) => {
          const p = box(now, c.at);
          if (p <= 0.01) return null;
          const y = B.y + 290 + i * 130;
          return (
            <g key={c.l[0]} opacity={clamp01(p * 1.6)}>
              <Mark x={colR - 150} y={y} kind="tick" r={22} />
              <T x={colR + 24} y={y - 6} t={c.l[0]} size={32} c={INK} />
              <T x={colR + 24} y={y + 32} t={c.l[1]} size={32} c={INK} />
            </g>
          );
        })}
      </g>
    </L>
  );
};
const ROAD = [
  { n: "1", a: "DAY 0", b: "AUDIT" },
  { n: "2", a: "DAYS 1-10", b: "WITHDRAWAL" },
  { n: "3", a: "DAYS 11-20", b: "FIRST LIGHT" },
  { n: "4", a: "DAYS 21-30", b: "RECALIBRATE" },
];
const ROAD_Y = B.y + 290;
const roadX = (i: number) => B.x + 100 + i * 187;
const RoadMap: React.FC<{ readonly now: number; readonly o: number }> = ({ now, o }) => {
  if (o <= 0.01) return null;
  const line = ease(now, T8.walk + 0.2, T8.walk + 1.6);
  return (
    <L kind="overlay">
      <g opacity={o}>
        <T x={B.x + B.w / 2} y={B.y + 74} t="THE 30-DAY PROTOCOL" size={46} c={PAL.navy} o={1 - ease(now, T8.phase1 - 0.3, T8.phase1)} />
        <path d={`M ${roadX(0)} ${ROAD_Y} L ${lerp(roadX(0), roadX(3), line)} ${ROAD_Y}`} stroke={PAL.navy} strokeWidth={8} strokeLinecap="round" />
        {ROAD.map((r, i) => {
          const p = box(now, T8.walk + 0.4 + i * 0.35);
          if (p <= 0.01) return null;
          const x = roadX(i);
          const lit = i === 0 && now > T8.phase1;
          const pulse = lit ? 1 + 0.08 * Math.sin(now * 8) : 1;
          return (
            <g key={r.n} opacity={clamp01(p * 1.6)}>
              {lit && <circle cx={x} cy={ROAD_Y} r={70} fill="#ffd23f" opacity={0.45} stroke="none" />}
              <circle cx={x} cy={ROAD_Y} r={46 * pulse} fill={lit ? "#ffd23f" : "#ffffff"} {...O} strokeWidth={2.6} />
              <T x={x} y={ROAD_Y + 14} t={r.n} size={40} c={PAL.navy} />
              <T x={x} y={ROAD_Y + 102} t={r.a} size={28} c={PAL.navy} />
              <T x={x} y={ROAD_Y + 140} t={r.b} size={26} c={PAL.blue} />
            </g>
          );
        })}
        <T x={B.x + B.w / 2} y={B.y + 540} t="WEEK BY WEEK" size={40} c={PAL.coral} o={ease(now, T8.weekByWeek, T8.weekByWeek + 0.3)} />
      </g>
    </L>
  );
};

const PLAN_KEYS: readonly CamKey[] = [
  [0, 1, 960, 540],
  [T8.panic - 0.1, 1, 960, 540],
  [T8.panic + 1.0, 1, 2880, 540],
];
const PLAN_HOST_X2 = 2010;
export const Plan: React.FC<{ readonly now: number }> = ({ now }) => {
  const photo = box(now, DA.to + 0.15);
  const roadO = ease(now, T8.walk - 0.3, T8.walk);
  const cutO = ease(now, T8.realReset - 0.3, T8.realReset) * (1 - roadO);
  const needO = ease(now, T8.panic + 0.9, T8.panic + 1.3) * (1 - ease(now, T8.realReset - 0.3, T8.realReset));
  const host1 = ease(now, DA.to, DA.to + 0.4) * (1 - ease(now, T8.panic - 0.2, T8.panic + 0.2));
  const host2 = ease(now, T8.panic + 0.8, T8.panic + 1.2);
  const ticks = Math.floor(clamp01((now - (T8.thirty + 0.2)) / (T8.climb - T8.thirty - 0.4)) * 30);
  return (
    <>
      <SafeShot now={now} keys={PLAN_KEYS} worldW={PLAN_W} shot={now < T8.panic ? "rd-plan-a" : "rd-plan-b"}>
        <PlanBack />
        <Framed item={ARCHIVE.lembke} x={PLAN.photo.x} y={PLAN.photo.y} w={PLAN.photo.w} h={PLAN.photo.h} p={photo} t={(now - DA.to) / 8} label="DR. ANNA LEMBKE (REAL)" />
        <SawBoard now={now} />
        {/* the calendar: day 1 = the 24-hour detox; then 30 days ticked */}
        {now > T8.hours24 && (
          <L kind="overlay">
            {(() => {
              const c = CAL_CELL(0);
              const p = box(now, T8.hours24, T8.takes);
              return p > 0.01 ? (
                <g opacity={clamp01(p * 1.6)}>
                  <rect x={c.x - 40} y={c.y - 40} width={80} height={80} rx={10} fill="#fff2a8" stroke={INK} strokeWidth={2.4} />
                  <T x={c.x} y={c.y + 12} t="24 H" size={28} c={PAL.navy} />
                </g>
              ) : null;
            })()}
          </L>
        )}
        <Stamp now={now} at={T8.recal - 0.3} x={PLAN.cal.x + PLAN.cal.w / 2 + 40} y={PLAN.cal.y + 250} t="NOT ENOUGH" out={T8.takes - 0.2} size={50} />
        {ticks > 0 && (
          <L kind="overlay">
            {Array.from({ length: ticks }, (_, i) => {
              const c = CAL_CELL(i);
              return <Mark key={i} x={c.x + 14} y={c.y + 14} kind="tick" r={17} />;
            })}
          </L>
        )}
        {now > T8.reset &&
          [0, 1, 2, 3].map((k) => <Sparkle key={k} x={PLAN.saw.x + [-170, 170, -150, 160][k]} y={PLAN.saw.y + [-90, -80, 90, 100][k]} r={22} p={pop(now, T8.reset + k * 0.12) * (1 - ease(now, T8.panic, T8.panic + 0.4))} c="#ffd23f" />)}
        <Pill x={PLAN.saw.x} y={PLAN.saw.y + 170} t="BASELINE RESET" p={box(now, T8.reset + 0.2)} size={34} fill="#fff2a8" />
        {host1 > 0.01 && <HostLive now={now} x={PLAN.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={host1} />}
        {/* right room */}
        <FlowPic n={24} now={now} at={T8.panic + 0.5} shape={{ kind: "rect", x: PLAN.frame.x, y: PLAN.frame.y, w: PLAN.frame.w, h: PLAN.frame.h, rx: 12 }} p={box(now, T8.panic + 0.5)} />
        <Stamp now={now} at={T8.realistic} x={PLAN.frame.x} y={PLAN.frame.y} t="NOT NEEDED" size={52} />
        {/* the big board before A REAL RESET: BEFORE YOU PANIC… → BE REALISTIC · 2027 + the four things you still need */}
        {needO > 0.01 && (
          <L kind="overlay">
            <g opacity={needO}>
              <T x={B.x + B.w / 2} y={B.y + 84} t={now > T8.realistic ? "BE REALISTIC" : "BEFORE YOU PANIC\u2026"} size={50} c={PAL.navy} />
              <T x={B.x + B.w / 2} y={B.y + 200} t="2027" size={84} c={PAL.coral} o={ease(now, T8.y2027, T8.y2027 + 0.3)} />
              {NEEDS.map((n, i) => {
                const p = box(now, n.at);
                if (p <= 0.01) return null;
                return (
                  <g key={n.t} transform={`translate(${B.x + 130 + i * 170} ${B.y + 360}) scale(${0.85 * Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                    <circle cx={0} cy={0} r={74} fill="#ffffff" {...O} strokeWidth={2.6} />
                    <NeedArt k={n.k} />
                    <T x={0} y={128} t={n.t} size={28} c={PAL.navy} />
                  </g>
                );
              })}
            </g>
          </L>
        )}
        <CutKeep now={now} o={cutO} />
        <RoadMap now={now} o={roadO} />
        {host2 > 0.01 && <HostLive now={now} x={PLAN_HOST_X2} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T8.realReset ? "happy" : "wink"} opacity={host2} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="IN CLINICAL PRACTICE" p={box(now, DA.to, T8.overstim - 0.1)} size={40} />
        <Pill x={960} y={1005} t="HEAVY DIGITAL OVERSTIMULATION" p={box(now, T8.overstim, T8.hours24 - 0.1)} size={38} />
        <Pill x={960} y={1005} t="24 HOURS: NOWHERE NEAR ENOUGH" p={box(now, T8.hours24, T8.takes - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="ABOUT 4 WEEKS · 30 DAYS" p={box(now, T8.takes, T8.climb - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="THE GREMLINS CLIMB OFF" p={box(now, T8.climb, T8.reset - 0.1)} size={40} />
        <Pill x={960} y={1005} t="YOUR BASELINE RESETS" p={box(now, T8.reset, T8.panic - 0.1)} size={40} />
        <Pill x={960} y={1005} t="BE REALISTIC" p={box(now, T8.realistic, T8.y2027 - 0.1)} size={40} />
        <DayChip t="2027" p={box(now, T8.y2027, T8.realReset - 0.2)} />
        <Pill x={960} y={1005} t="YOU STILL NEED TECH" p={box(now, T8.computer, T8.realReset - 0.1)} size={40} />
        <Pill x={960} y={1005} t="CUT THE TRAPS · KEEP THE EFFORT" p={box(now, T8.cutting, T8.walk - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="+ THE RULES AGAINST A RELAPSE" p={box(now, T8.fourRules, T8.phase1 - 0.1)} size={38} />
        <ActCard now={now} at={T8.phase1} out={T8.willpower - 0.6} n="PHASE 1 · DAY 0" title="THE AUDIT & THE FRICTION WALL" />
      </Screen>
    </>
  );
};

// ================================================================== C · HALLWAY (Phase One, Day Zero)
const BR = { x: HALL.board.x + 260, y: HALL.board.y + 270 } as const; // the brain on the board
const BRS = 0.62;
/** Battery that runs down from `tired` to `two`. */
const Battery: React.FC<{ readonly x: number; readonly y: number; readonly lvl: number; readonly p: number }> = ({ x, y, lvl, p }) => {
  if (p <= 0.01) return null;
  const c = lvl > 0.5 ? PAL.good : lvl > 0.25 ? "#f2a541" : PAL.bad;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={-80} y={-40} width={160} height={80} rx={14} fill="#ffffff" />
      <rect x={80} y={-16} width={14} height={32} rx={4} fill={INK} />
      <rect x={-70} y={-30} width={140 * Math.max(0.06, lvl)} height={60} rx={8} fill={c} />
    </g>
  );
};
const BARRIERS = [
  { t: "PHYSICAL", at: T8.physical, icon: "lock" as const },
  { t: "CHRONOLOGICAL", at: T8.chrono, icon: "clock" as const },
  { t: "CATEGORICAL", at: T8.categorical, icon: "list" as const },
];
const BarrierIcon: React.FC<{ readonly k: "lock" | "clock" | "list" }> = ({ k }) =>
  k === "lock" ? (
    <g {...O} strokeWidth={2.6}>
      <path d="M -20 -10 L -20 -34 Q -20 -56 0 -56 Q 20 -56 20 -34 L 20 -10" fill="none" strokeWidth={9} stroke="#5b6070" />
      <rect x={-34} y={-12} width={68} height={54} rx={10} fill="#ffd23f" />
      <circle cx={0} cy={12} r={7} fill={INK} />
    </g>
  ) : k === "clock" ? (
    <g {...O} strokeWidth={2.6}>
      <circle cx={0} cy={0} r={46} fill="#ffffff" />
      <path d="M 0 0 L 0 -30 M 0 0 L 22 10" strokeWidth={6} />
    </g>
  ) : (
    <g {...O} strokeWidth={2.6}>
      <rect x={-38} y={-48} width={76} height={96} rx={8} fill="#ffffff" />
      {[-24, 0, 24].map((y) => (
        <path key={y} d={`M -22 ${y} L 24 ${y}`} strokeWidth={5} stroke={y === 0 ? PAL.bad : INK} />
      ))}
      <path d="M -26 -6 L 28 6" stroke={PAL.bad} strokeWidth={5} />
    </g>
  );
const HALL_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
// ---- Part 9 bits in the hallway
const HB = HALL.board;
const CULPRITS = [
  { l: ["INFINITE", "SCROLL"], at: T9A.infinite },
  { l: ["\u201cFOR YOU\u201d", "HOMEPAGES"], at: T9A.algo },
  { l: ["NEWS", "REFRESHING"], at: T9A.news },
  { l: ["LATE-NIGHT", "GAMING"], at: T9A.gaming },
];
const HEAD9 = { x: HALL.ethanX, y: FEET + CAST_S * -270 } as const;
const HAND9 = { x: HALL.ethanX, y: FEET + CAST_S * (70 - 218) - 40 } as const;
const TABLE_PHONE = { x: HALL.table.x + 150, y: HALL.table.top - 8 } as const;
const BOARD_PIC = { kind: "rect" as const, x: HB.x + HB.w / 2, y: HB.y + 220, w: 560, h: 315, rx: 10 };
const BRAIN9 = { x: 975, s: 1.3 } as const;
/** A stopwatch (centre x, y) that sweeps 60 s from `t0`. */
const Stopwatch: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly t0: number; readonly p: number }> = ({ x, y, now, t0, p }) => {
  if (p <= 0.01) return null;
  const a = (clamp01((now - t0) / 6) * 360 * Math.PI) / 180;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      <rect x={-14} y={-96} width={28} height={20} rx={5} fill="#5b6070" />
      <circle cx={0} cy={0} r={78} fill="#ffffff" />
      <path d={`M 0 0 L 0 -78 A 78 78 0 ${a > Math.PI ? 1 : 0} 1 ${Math.sin(a) * 78} ${-Math.cos(a) * 78} Z`} fill="#ffe08a" opacity={0.8} />
      <path d={`M 0 0 L ${Math.sin(a) * 62} ${-Math.cos(a) * 62}`} strokeWidth={6} />
      <T x={0} y={44} t="60 S" size={30} c={PAL.navy} />
    </g>
  );
};
export const Hall: React.FC<{ readonly now: number }> = ({ now }) => {
  const willO = box(now, T8.willpower, T8.instead - 0.3);
  const brainO = box(now, T8.lives, T8.instead - 0.3);
  const pfc = ease(now, T8.lives + 0.6, T8.lives + 1.2);
  const lvl = 1 - ease(now, T8.tired, T8.two + 1.0);
  const bindO = box(now, T8.instead, T9A.first - 0.3);
  const hostO = ease(now, DB.to, DB.to + 0.4);
  // Part 9
  const slotsO = box(now, T9A.first, T9A.logs - 0.3);
  const holdPhone = now > T9A.river - 0.2 && now < T9A.plugs + 0.6;
  const toTable = ease(now, T9A.plugs + 0.6, T9A.plugs + 1.3);
  const appsGone = ease(now, T9A.deletes + 1.0, T9A.deletes + 1.45);
  const laptopO = box(now, T9A.logs, T9A.importantly - 0.3);
  const note = ease(now, T9A.another, T9A.another + 0.9);
  const s25 = box(now, T9A.importantly, T9A.wait - 0.3);
  const s26 = ease(now, T9A.clock, T9A.clock + 0.4);
  const pinkO = ease(now, T9A.inside, T9A.inside + 0.4) * (1 - ease(now, T9A.ignores + 0.9, T9A.ignores + 1.4));
  const s27 = box(now, T9A.goal, T9A.sixty2 - 0.3);
  const pfc2 = box(now, T9A.sixty2, D9A.from);
  return (
    <>
      <SafeShot now={now} keys={HALL_KEYS} worldW={1920} shot={now < T9A.inside ? "rd-hall" : "rd-hall-b"}>
        <HallBack />
        {/* DAY 0 (after the dive, before "willpower") */}
        {now < T8.willpower + 0.2 && (
          <L kind="overlay">
            <g opacity={box(now, DB.to - 0.2, T8.willpower - 0.2)}>
              <T x={HALL.board.x + HALL.board.w / 2} y={HALL.board.y + 330} t="DAY 0" size={110} c={PAL.coral} />
              <T x={HALL.board.x + HALL.board.w / 2} y={HALL.board.y + 410} t="BEFORE DAY ONE" size={38} c={PAL.navy} />
            </g>
          </L>
        )}
        {/* willpower ✗ */}
        {willO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(willO * 1.6)}>
              <T x={HALL.board.x + HALL.board.w / 2} y={HALL.board.y + 76} t="WILLPOWER?" size={48} c={PAL.navy} />
              {now > T8.willpower + 0.6 && <Mark x={HALL.board.x + HALL.board.w / 2 + 190} y={HALL.board.y + 60} kind="cross" r={30} />}
            </g>
          </L>
        )}
        {brainO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(brainO * 1.6)}>
              <BrainSide x={BR.x} y={BR.y} s={BRS} />
              {pfc > 0.01 && (
                <g opacity={pfc}>
                  <circle cx={BR.x - 175 * BRS} cy={BR.y - 70 * BRS} r={70 * BRS * 1.5} fill="#7fb3e8" opacity={0.35} stroke="none" />
                  <circle cx={BR.x - 175 * BRS} cy={BR.y - 70 * BRS} r={58 * BRS} fill="#7fb3e8" stroke={INK} strokeWidth={2} opacity={0.9} />
                </g>
              )}
              <T x={BR.x} y={HALL.board.y + HALL.board.h - 40} t="PREFRONTAL CORTEX" size={32} c={PAL.navy} o={pfc} />
              <Battery x={HALL.board.x + 540} y={HALL.board.y + 210} lvl={lvl} p={box(now, T8.tired - 0.2)} />
              {now > T8.two - 0.1 && <AlarmClock x={HALL.board.x + 540} y={HALL.board.y + 360} t="2:00 PM" red s={1.0} />}
            </g>
          </L>
        )}
        {bindO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(bindO * 1.6)}>
              <T x={HALL.board.x + HALL.board.w / 2} y={HALL.board.y + 80} t="SELF-BINDING" size={52} c={PAL.navy} />
              <T x={HALL.board.x + HALL.board.w / 2} y={HALL.board.y + 124} t="DR. ANNA LEMBKE" size={28} c={PAL.blue} />
              {/* a wall between Ethan and the phone, until the three kinds pop in */}
              <g opacity={ease(now, T8.instead + 0.4, T8.instead + 0.8) * (1 - ease(now, T8.physical - 0.4, T8.physical - 0.1))} {...O} strokeWidth={2.4}>
                {Array.from({ length: 4 }, (_, r) =>
                  Array.from({ length: 3 }, (_, c) => (
                    <rect key={`${r}-${c}`} x={HALL.board.x + 290 + c * 40 + (r % 2) * 20 - 10} y={HALL.board.y + 210 + r * 50} width={40} height={50} fill="#d9694a" strokeWidth={1.8} />
                  )),
                )}
                <g transform={`translate(${HALL.board.x + 520} ${HALL.board.y + 300}) scale(2.2)`}>
                  <Phone x={0} y={0} s={1} glow={1} />
                </g>
                <g transform={`translate(${HALL.board.x + 170} ${HALL.board.y + 300})`}>
                  <circle cx={0} cy={-40} r={34} fill="#ffffff" />
                  <path d="M -30 70 Q -30 10 0 10 Q 30 10 30 70 Z" fill="#e3a72f" />
                  <T x={0} y={110} t="ETHAN" size={28} c={PAL.navy} />
                </g>
              </g>
              {BARRIERS.map((b, i) => {
                const p = box(now, b.at);
                if (p <= 0.01) return null;
                const x = HALL.board.x + 120 + i * 230;
                const y = HALL.board.y + 300;
                return (
                  <g key={b.t} transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                    <rect x={-108} y={-130} width={216} height={250} rx={18} fill="#fffaf0" {...O} strokeWidth={2.6} />
                    <g transform="translate(0 -30)">
                      <BarrierIcon k={b.icon} />
                    </g>
                    <T x={0} y={86} t={b.t} size={b.t.length > 10 ? 23 : 30} c={PAL.navy} />
                  </g>
                );
              })}
            </g>
          </L>
        )}
        {/* Part 9: his slot machines */}
        {slotsO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(slotsO * 1.6)}>
              <T x={HB.x + HB.w / 2} y={HB.y + 78} t="HIS SLOT MACHINES" size={48} c={PAL.navy} />
              {now < T9A.infinite + 0.2 && (
                <g opacity={1 - ease(now, T9A.infinite - 0.3, T9A.infinite)} transform={`translate(${HB.x + HB.w / 2} ${HB.y + 300})`} {...O} strokeWidth={2.6}>
                  <rect x={-170} y={-110} width={340} height={210} rx={24} fill={PAL.coral} />
                  {[-100, 0, 100].map((x, k) => (
                    <g key={x}>
                      <rect x={x - 42} y={-72} width={84} height={110} rx={10} fill="#ffffff" />
                      <g transform={`translate(${x} ${-17 + Math.sin(now * 14 + k) * (now < T9A.internet ? 14 : 0)})`}>
                        <Phone x={0} y={0} s={1.1} glow={1} />
                      </g>
                    </g>
                  ))}
                  <path d="M 170 -60 L 210 -60 L 210 -110" fill="none" strokeWidth={8} />
                  <circle cx={210} cy={-122} r={16} fill="#ffd23f" />
                </g>
              )}
              <Pill x={HB.x + HB.w / 2} y={HB.y + 146} t="NOT “THE INTERNET”" p={box(now, T9A.internet)} size={30} strike={now > T9A.internet + 0.8} />
              {CULPRITS.map((c, i) => {
                const p = box(now, c.at);
                if (p <= 0.01) return null;
                const x = HB.x + 190 + (i % 2) * 320;
                const y = HB.y + 260 + Math.floor(i / 2) * 140;
                return (
                  <g key={c.l[1]} transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                    <rect x={-140} y={-56} width={280} height={112} rx={16} fill="#fffaf0" {...O} strokeWidth={2.4} />
                    <T x={0} y={-8} t={c.l[0]} size={30} c={PAL.coral} />
                    <T x={0} y={32} t={c.l[1]} size={30} c={PAL.navy} />
                  </g>
                );
              })}
            </g>
          </L>
        )}
        {/* the site blocker on a laptop; the password note flies off to another room */}
        {laptopO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(laptopO * 1.6)} {...O} strokeWidth={2.6}>
              <rect x={HB.x + 150} y={HB.y + 70} width={400} height={250} rx={14} fill="#2d2f45" />
              <rect x={HB.x + 166} y={HB.y + 86} width={368} height={218} rx={8} fill="#ffe1dc" />
              <path d={`M ${HB.x + 110} ${HB.y + 320} L ${HB.x + 590} ${HB.y + 320} L ${HB.x + 560} ${HB.y + 350} L ${HB.x + 140} ${HB.y + 350} Z`} fill="#8d99ae" />
              <T x={HB.x + 350} y={HB.y + 160} t="SITE BLOCKED" size={36} c={PAL.bad} />
              <rect x={HB.x + 196} y={HB.y + 196} width={308} height={52} rx={10} fill="#ffffff" strokeWidth={2} />
              <T x={HB.x + 350} y={HB.y + 232} t={"\u2022".repeat(Math.round(20 * ease(now, T9A.password, T9A.password + 1.2)))} size={24} c={INK} />
              <T x={HB.x + 350} y={HB.y + 410} t="20-CHARACTER PASSWORD" size={30} c={PAL.navy} o={ease(now, T9A.password, T9A.password + 0.3)} />
            </g>
          </L>
        )}
        {now > T9A.another - 0.4 && note < 1 && (
          <L kind="overlay">
            {(() => {
              const x = lerp(HB.x + 560, HALL.door.x + 150, note);
              const y = lerp(HB.y + 420, HALL.door.y + 260, note) - Math.sin(note * Math.PI) * 120;
              return (
                <g transform={`translate(${x} ${y}) rotate(${-8 + note * 30}) scale(${1 - 0.4 * note})`} {...O} strokeWidth={2}>
                  <rect x={-60} y={-44} width={120} height={88} rx={6} fill="#fff2a8" />
                  <T x={0} y={-6} t="PASSWORD" size={22} c={PAL.navy} />
                  <T x={0} y={24} t="Q7#v…" size={22} c={PAL.navy} />
                </g>
              );
            })()}
          </L>
        )}
        {/* Flow s25 → s26 on the board, then s27 + a stopwatch, then the prefrontal cortex catching the hand */}
        {s25 > 0.01 && (
          <g opacity={clamp01(s25 * 1.6) * (1 - s26)}>
            <FlowPic n={25} now={now} at={T9A.importantly} shape={BOARD_PIC} capScale={1.1} />
          </g>
        )}
        {s25 > 0.01 && s26 > 0.01 && (
          <g opacity={clamp01(s25 * 1.6) * s26}>
            <FlowPic n={26} now={now} at={T9A.clock} shape={BOARD_PIC} capScale={1.1} />
          </g>
        )}
        {s27 > 0.01 && (
          <g opacity={clamp01(s27 * 1.6)}>
            <FlowPic n={27} now={now} at={T9A.goal} shape={{ ...BOARD_PIC, x: HB.x + 230, w: 420, h: 236 }} capScale={1.1} />
            <Stopwatch x={HB.x + 560} y={HB.y + 230} now={now} t0={T9A.sixty} p={box(now, T9A.sixty - 0.2)} />
          </g>
        )}
        <Stamp now={now} at={T9A.ignores + 0.2} x={HB.x + HB.w / 2} y={HB.y + 240} t="IGNORED" out={T9A.goal - 0.2} size={80} />
        {pfc2 > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(pfc2 * 1.6)}>
              <BrainSide x={BR.x} y={BR.y - 20} s={BRS} />
              <circle cx={BR.x - 175 * BRS} cy={BR.y - 20 - 70 * BRS} r={58 * BRS} fill="#7fb3e8" stroke={INK} strokeWidth={2} opacity={0.4 + 0.5 * Math.abs(Math.sin(now * 3))} />
              <g transform={`translate(${HB.x + 540} ${HB.y + 250})`} {...O} strokeWidth={2.6}>
                <path d="M -40 60 L -40 -10 Q -40 -26 -28 -26 L -28 -60 Q -28 -72 -16 -72 Q -4 -72 -4 -60 L -4 -70 Q -4 -82 8 -82 Q 20 -82 20 -70 L 20 -62 Q 20 -74 32 -74 Q 44 -74 44 -62 L 44 30 Q 44 60 20 70 L -20 70 Q -40 70 -40 60 Z" fill="#f6d2b8" />
              </g>
              <T x={HB.x + 540} y={HB.y + 380} t="STOP!" size={40} c={PAL.bad} />
              <T x={BR.x} y={HB.y + HB.h - 40} t="PREFRONTAL CORTEX" size={32} c={PAL.navy} />
            </g>
          </L>
        )}
        <Ethan
          x={HALL.ethanX}
          y={FEET}
          scale={CAST_S}
          facing={-1}
          expression={now > T9A.ignores ? "smug" : now > T9A.inside ? "neutral" : now > T8.instead ? "smug" : now > T8.tired ? "worried" : "neutral"}
          hold={holdPhone ? <Phone x={0} y={0} s={1} glow={1} /> : undefined}
        />
        {/* the phone goes onto the hallway table to charge */}
        {now > T9A.plugs + 0.6 && (
          <L kind="props">
            <g>
              {toTable >= 1 && <path d={`M ${TABLE_PHONE.x + 16} ${TABLE_PHONE.y + 6} Q ${TABLE_PHONE.x + 80} ${TABLE_PHONE.y + 120} ${HALL.table.x + HALL.table.w - 60} ${FEET - 100}`} fill="none" stroke={INK} strokeWidth={4} />}
              <Phone x={lerp(HAND9.x, TABLE_PHONE.x, toTable)} y={lerp(HAND9.y, TABLE_PHONE.y - 20, toTable) - Math.sin(toTable * Math.PI) * 80} s={CAST_S * 0.6} rot={toTable * 90} glow={toTable >= 1 ? 0.6 : 1} />
            </g>
          </L>
        )}
        {/* the alarm clock goes on the bed (through the door) */}
        {now > T9A.clock && (
          <L kind="props">
            <g opacity={ease(now, T9A.clock, T9A.clock + 0.4)}>
              <AlarmClock x={HALL.door.x + 200} y={FEET - 196} t="7:00" s={0.75} />
              <Pill x={HALL.door.x + 200} y={FEET - 280} t="$10" p={box(now, T9A.clock + 0.3, T9A.plugs)} size={30} fill="#fff2a8" />
            </g>
          </L>
        )}
        {/* "not in a river" */}
        <Cloud x={1720} y={180} w={360} h={200} p={box(now, T9A.river, T9A.deletes - 0.2)} from={{ x: HEAD9.x + 40, y: HEAD9.y - 60 }}>
          <path d="M 1580 220 Q 1620 200 1660 220 Q 1700 240 1740 220 Q 1780 200 1820 220 Q 1840 230 1860 220 L 1860 260 L 1580 260 Z" fill="#7cc6f2" stroke={INK} strokeWidth={2} />
          <Phone x={1700} y={175} s={1.4} rot={-30} glow={0} />
          <Mark x={1800} y={140} kind="cross" r={26} />
        </Cloud>
        {/* apps deleted */}
        {([0, 1] as const).map((k) => (
          <AppIcon key={k} x={1560 + k * 130} y={300} k={k} s={pop(now, T9A.deletes + 0.1 + k * 0.2) * (1 - appsGone)} o={1 - appsGone} />
        ))}
        {appsGone > 0.01 && appsGone < 1 && (
          <L kind="overlay">
            {[0, 1].map((k) => (
              <g key={k} opacity={1 - appsGone}>
                {[0, 60, 120, 180, 240, 300].map((a) => (
                  <circle key={a} cx={1560 + k * 130 + Math.cos((a * Math.PI) / 180) * 60 * appsGone} cy={300 + Math.sin((a * Math.PI) / 180) * 60 * appsGone} r={8} fill="#fff2a8" stroke={INK} strokeWidth={1.6} />
                ))}
              </g>
            ))}
          </L>
        )}
        {/* the pink brain protests */}
        {pinkO > 0.01 && <Brain x={BRAIN9.x} y={FEET} scale={BRAIN9.s} mood={now > T9A.ignores ? "shock" : "worried"} leftArm={now > T9A.wait && now < T9A.ignores ? -120 : 20} rightArm={now > T9A.wait && now < T9A.ignores ? -120 : 20} opacity={pinkO} />}
        {(() => {
          const lines = now > T9A.tallest - 0.3 ? ["THE TALLEST BUILDING", "IN 1934?!"] : now > T9A.emergency - 0.4 ? ["AN EMERGENCY", "AT 2 AM?!"] : ["WAIT A MINUTE!"];
          return <Speech x={BRAIN9.x} y={330} lines={lines} tx={BRAIN9.x} ty={FEET - 290 * BRAIN9.s} p={box(now, T9A.wait, T9A.ignores)} size={40} />;
        })()}
        {hostO > 0.01 && <HostLive now={now} x={HALL.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T8.tired && now < T8.instead ? "thinking" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="NOT WILLPOWER" p={box(now, T8.willpower + 0.3, T8.lives - 0.1)} size={40} />
        <Pill x={960} y={1005} t="WILLPOWER = PREFRONTAL CORTEX" p={box(now, T8.lives + 0.5, T8.tired - 0.1)} size={38} />
        <Pill x={960} y={1005} t="IT GETS TIRED BY 2 PM" p={box(now, T8.tired, T8.instead - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="BARRIERS BETWEEN YOU AND THE TRIGGER" p={box(now, T8.trigger - 0.6, T9A.first + 0.1)} size={36} fill="#fff2a8" />
        <Pill x={960} y={1005} t="NOT IN A RIVER" p={box(now, T9A.river + 0.3, T9A.deletes - 0.1)} size={40} />
        <Pill x={960} y={1005} t="DELETE THE INFINITE-SCROLL APPS" p={box(now, T9A.deletes, T9A.logs - 0.1)} size={38} />
        <Pill x={960} y={1005} t="LOG OUT · BLOCK · HIDE THE PASSWORD" p={box(now, T9A.logs, T9A.importantly - 0.1)} size={36} />
        <Pill x={960} y={1005} t="A $10 ALARM CLOCK" p={box(now, T9A.clock, T9A.plugs - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="PHONE CHARGES OUTSIDE THE BEDROOM" p={box(now, T9A.plugs, T9A.inside - 0.1)} size={36} />
        <Pill x={960} y={1005} t="THE PINK BRAIN PROTESTS" p={box(now, T9A.inside, T9A.ignores - 0.1)} size={38} />
        <Pill x={960} y={1005} t="ETHAN IGNORES IT" p={box(now, T9A.ignores, T9A.goal - 0.1)} size={40} />
        <Pill x={960} y={1005} t="RELAPSE = 60 S OF AWKWARD EFFORT" p={box(now, T9A.sixty, T9A.sixty2 - 0.1)} size={36} fill="#fff2a8" />
        <Pill x={960} y={1005} t="TIME FOR THE PREFRONTAL CORTEX TO WAKE UP" p={box(now, T9A.sixty2 + 0.3, T9A.phase2 - 0.1)} size={34} />
        <ActCard now={now} at={T9A.phase2} out={D9A.to + 2.5} n="PHASE 2 · DAYS 1-10" title="THE WITHDRAWAL DIP" color={PAL.coral} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const phonePortal = gateCircle([[0, 1, 960, 540]], DA.from, 1920, PHONE_SEAT.x, PHONE_SEAT.y, 46);
const dotPortal = gateCircle(PLAN_KEYS, DB.from, PLAN_W, roadX(0), ROAD_Y, 46);

export const ACT8_SCENES = [
  mkScene("rd-desk8", a0, DA.from, Desk7),
  crossScene("rd-dive-phone8", DA.from, DA.to, { outer: Desk7, inner: Plan, portal: phonePortal, innerBg: "#cdeedd" }),
  mkScene("rd-plan", DA.to, DB.from, Plan),
  crossScene("rd-dive-dot", DB.from, DB.to, { outer: Plan, inner: Hall, portal: dotPortal, innerBg: "#d6ecff" }),
  mkScene("rd-hall", DB.to, ACT8_END, Hall),
];

export const ACT8_SFX: SfxCue[] = [
  cue(T8.know, "whoosh-soft"),
  cue(T8.depressed - 0.2, "pop-small"),
  cue(T8.broken, "pop-small"),
  cue(T8.caves + 0.5, "click"),
  cue(T8.caves + 1.4, "notification", 0.5),
  cue(T8.relief, "sparkle-twinkle", 0.45),
  cue(T8.reinforces, "whoosh-soft"),
  cue(DA.from + 0.05, "whoosh"),
  cue(DA.to + 0.15, "camera-shutter", 0.6),
  cue(T8.overstim, "pop-small"),
  cue(T8.hours24, "pop"),
  cue(T8.recal - 0.3, "pop"),
  cue(T8.thirty + 0.2, "marker"),
  cue(T8.climb + 0.3, "boing", 0.5),
  cue(T8.climb + 2.5, "boing", 0.5),
  cue(T8.reset, "ding", 0.45),
  cue(T8.panic, "whoosh"),
  cue(T8.cabin, "click"),
  cue(T8.realistic, "pop"),
  cue(T8.y2027, "click"),
  cue(T8.computer, "pop-small"),
  cue(T8.maps, "pop-small"),
  cue(T8.banking, "pop-small"),
  cue(T8.family, "pop-small"),
  cue(T8.eliminating + 0.7, "marker"),
  cue(T8.blankWall + 0.7, "marker"),
  cue(T8.supernormal, "pop-small"),
  cue(T8.bottomless, "pop-small"),
  cue(T8.variable, "pop-small"),
  cue(T8.effort, "ding", 0.45),
  cue(T8.walk + 0.2, "whoosh-soft"),
  cue(T8.walk + 0.5, "click"),
  cue(T8.walk + 1.2, "pop-small"),
  cue(T8.phase1, "pop"),
  cue(DB.from + 0.05, "whoosh"),
  cue(T8.willpower + 0.6, "pop"),
  cue(T8.lives + 0.6, "neuron-zap", 0.4),
  cue(T8.tired, "power-down", 0.4),
  cue(T8.two - 0.1, "clock-tick", 0.6),
  cue(T8.instead, "whoosh-soft"),
  cue(T8.physical, "pop"),
  cue(T8.chrono, "pop"),
  cue(T8.categorical, "pop"),
  // Part 9, still in the hallway
  cue(T9A.first, "whoosh-soft"),
  cue(T9A.internet + 0.8, "marker"),
  cue(T9A.infinite, "pop-small"),
  cue(T9A.algo, "pop-small"),
  cue(T9A.news, "pop-small"),
  cue(T9A.gaming, "pop-small"),
  cue(T9A.river, "pop"),
  cue(T9A.deletes + 1.0, "pop"),
  cue(T9A.logs, "click"),
  cue(T9A.password, "click"),
  cue(T9A.another, "whoosh-soft"),
  cue(T9A.importantly, "camera-shutter", 0.6),
  cue(T9A.clock, "pop"),
  cue(T9A.plugs + 1.3, "click"),
  cue(T9A.inside, "pop"),
  cue(T9A.wait, "squeak", 0.4),
  cue(T9A.emergency - 0.4, "pop-small"),
  cue(T9A.tallest - 0.3, "pop-small"),
  cue(T9A.ignores, "whoosh-soft"),
  cue(T9A.goal, "camera-shutter", 0.6),
  cue(T9A.sixty, "clock-tick", 0.6),
  cue(T9A.sixty2, "neuron-zap", 0.4),
  cue(T9A.catchHand, "pop"),
  cue(T9A.phase2, "pop"),
];
