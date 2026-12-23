// Story 17.1 · ACT 12 = PART 12 ("For the first time in a long time…" → "…Keep three simple rules locked in after day
// thirty.") Claude, 2026-12-21. Part 11 ends in the café (act11 `Cafe`, the level seesaw card on the wall). Then:
//  A  CAFÉ (Cafe + a caption: HIS WANTING SYSTEM WORKS FOR HIM) → DIVE into the level-seesaw card →
//  B  DESK ROOM, DAY 25 (act1/act2 desk set, a laptop on the desk): 5 MINUTES OF RESISTANCE (a push), then PROGRESS →
//     REWARD (Flow s38); a big card over the wall: HIGH PERFORMERS — SUPERHUMAN DISCIPLINE ✗ / PROTECT THEIR BASELINE ✓;
//     then WRECKED BASELINE (a boulder uphill in the dark) vs CLEAN BASELINE (curiosity · momentum) → DIVE into the
//     laptop screen →
//  C  LIVING ROOM, DAY 31 (act5 set): FOCUS · SLEEP · ANXIETY on the board; the pink brain: "WE'RE CURED!" / "JUST 15
//     MINUTES A DAY…" (Flow s39); DON'T FALL FOR IT; the highway diagram (app icon → craving): receptors ~30 days ✓,
//     the highways stay, DORMANT (Flow s40), light back up IN DAYS; three gremlins sprint back across the floor;
//     NOT A PUNISHMENT ✗ / A PERMANENT UPGRADE ✓; 3 RULES, locked in. Host right.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT11_END, Cafe } from "./act11";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { Stamp, cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, INK, O, PAL } from "./lib/cast";
import { DayChip, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { AppIcon, DESK, DeskBack, DeskFront, FEET, Notebook } from "./lib/sets1";
import { LIV, LivingBack, SofaFront } from "./lib/sets5";
import { Gremlin } from "./lib/sets6";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT11_END;
export const T12 = {
  wanting: at("system is working for him", a0),
  work: at("When he sits down to work on a hard project", a0),
  resistance: at("five minutes of resistance", a0),
  push: at("effort always requires a small push", a0),
  moving: at("once he gets moving", a0),
  rewards: at("actually rewards him for making progress", a0),
  secret: at("This is the secret of high performers", a0),
  discipline: at("superhuman discipline", a0),
  protect: at("They simply protect their dopamine baseline", a0),
  meaningful: at("normal, meaningful work", a0),
  wrecked: at("If your baseline is wrecked", a0),
  report: at("writing a report", a0),
  boulder: at("dragging a boulder uphill", a0),
  clean: at("When your baseline is clean", a0),
  curiosity: at("genuine curiosity and momentum", a0),
  trap: at("here is the final trap", a0),
  day31: at("day thirty one", at("here is the final trap", a0)),
  amazing: at("Ethan feels amazing", a0),
  focus: at("His focus is sharp", a0),
  sleep: at("His sleep is deep", a0),
  anxiety: at("His anxiety has dropped", a0),
  voice: at("And a quiet voice in his head says", a0),
  cured: at("Hey, we're cured", a0),
  download: at("We can download the short form app again", a0),
  fifteen: at("fifteen minutes a day", a0),
  dont: at("Do not fall for it", a0),
  neuro: at("Addiction neuroscience shows", a0),
  recovers: at("receptor sensitivity recovers", a0),
  highways: at("the well worn highways", a0),
  disappear: at("do not disappear", a0),
  dormant: at("They merely go dormant", a0),
  stepBack: at("The moment you step back", a0),
  lightUp: at("those highways light back up", a0),
  days: at("in days, not months", a0),
  sprint: at("the gremlins sprint right back", a0),
  upgradeLine: at("So as you step into twenty twenty seven", a0),
  punishment: at("not as a temporary punishment", a0),
  upgrade: at("a permanent upgrade", a0),
  rules: at("Keep three simple rules", a0),
};
export const ACT12_END = mid("locked in after day thirty", "First: Protect the first sixty minutes", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const ST: readonly CamKey[] = [[0, 1, 960, 540]];

// ------------------------------------------------------------------ travels
const DA = { from: T12.work - 0.35, to: T12.work + 0.6 }; // into the level-seesaw card in the café
const DB = { from: T12.trap - 0.45, to: T12.trap + 0.5 }; // into the laptop screen

// ================================================================== A · CAFÉ (+ caption)
const Cafe12: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <Cafe now={now} />
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <Pill x={960} y={1005} t="HIS WANTING SYSTEM WORKS FOR HIM" p={box(now, T12.wanting - 0.2, DA.from)} size={38} fill="#fff2a8" />
    </svg>
  </>
);

// ================================================================== B · DESK ROOM, DAY 25
const LAPTOP = { x: 1120, y: DESK.top, w: 260, h: 160 } as const; // base centre on the desk top
const SCREEN = { x: LAPTOP.x - 116, y: LAPTOP.y - 150, w: 232, h: 132 } as const;
const CARD = { x: 700, y: 40, w: 960, h: 540 } as const;
const Laptop: React.FC<{ readonly prog: number; readonly glow: number }> = ({ prog, glow }) => (
  <L kind="props">
    <g {...O} strokeWidth={2.4}>
      <path d={`M ${LAPTOP.x - 150} ${LAPTOP.y} L ${LAPTOP.x + 150} ${LAPTOP.y} L ${LAPTOP.x + 136} ${LAPTOP.y - 12} L ${LAPTOP.x - 136} ${LAPTOP.y - 12} Z`} fill="#8d99ae" />
      <rect x={LAPTOP.x - 130} y={LAPTOP.y - 164} width={260} height={154} rx={12} fill="#2d2f45" />
      <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} rx={6} fill={glow > 0.5 ? "#e8fff4" : "#ffffff"} />
      <T x={LAPTOP.x} y={SCREEN.y + 44} t="PROJECT" size={26} c={PAL.navy} />
      <rect x={SCREEN.x + 20} y={SCREEN.y + 76} width={SCREEN.w - 40} height={24} rx={10} fill="#eef1f6" strokeWidth={1.8} />
      <rect x={SCREEN.x + 20} y={SCREEN.y + 76} width={(SCREEN.w - 40) * Math.max(0.04, prog)} height={24} rx={10} fill={PAL.teal} strokeWidth={1.8} />
    </g>
  </L>
);
/** Card: HIGH PERFORMERS, then WRECKED vs CLEAN baseline. */
const BigCard: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const split = ease(now, T12.wrecked - 0.3, T12.wrecked + 0.2);
  const cx = CARD.x + CARD.w / 2;
  const roll = (now - T12.boulder) * 0.6;
  return (
    <L kind="overlay">
      <g transform={`translate(${cx} ${CARD.y + CARD.h / 2}) scale(${0.6 + 0.4 * Math.min(1.03, p)}) translate(${-cx} ${-CARD.y - CARD.h / 2})`} opacity={clamp01(p * 1.6)}>
        <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={24} fill="#fffaf0" {...O} strokeWidth={2.8} />
        {split < 0.99 && (
          <g opacity={1 - split}>
            <T x={cx} y={CARD.y + 96} t="HIGH PERFORMERS" size={60} c={PAL.navy} />
            <g opacity={ease(now, T12.secret + 0.8, T12.secret + 1.1)}>
              {now > T12.discipline && <Mark x={CARD.x + 150} y={CARD.y + 230} kind="cross" r={34} />}
              <T x={CARD.x + 210} y={CARD.y + 244} t="SUPERHUMAN DISCIPLINE" size={44} c={INK} anchor="start" />
              {now > T12.discipline + 0.6 && <path d={`M ${CARD.x + 200} ${CARD.y + 230} L ${CARD.x + 840} ${CARD.y + 230}`} stroke={PAL.bad} strokeWidth={7} strokeLinecap="round" />}
            </g>
            <g opacity={ease(now, T12.protect, T12.protect + 0.3)}>
              <Mark x={CARD.x + 150} y={CARD.y + 350} kind="tick" r={34} />
              <T x={CARD.x + 210} y={CARD.y + 364} t="PROTECT THE BASELINE" size={44} c={INK} anchor="start" />
            </g>
            <T x={cx} y={CARD.y + 470} t="MEANINGFUL WORK STILL FEELS REWARDING" size={32} c={PAL.teal} o={ease(now, T12.meaningful, T12.meaningful + 0.3)} />
          </g>
        )}
        {split > 0.01 && (
          <g opacity={split}>
            {/* left: wrecked — a boulder uphill in the dark */}
            <rect x={CARD.x + 20} y={CARD.y + 20} width={450} height={CARD.h - 40} rx={16} fill="#2c3577" stroke={INK} strokeWidth={2.4} />
            <path d={`M ${CARD.x + 20} ${CARD.y + 460} L ${CARD.x + 470} ${CARD.y + 230} L ${CARD.x + 470} ${CARD.y + 520} L ${CARD.x + 20} ${CARD.y + 520} Z`} fill="#4a4e69" stroke={INK} strokeWidth={2.4} />
            {(() => {
              const k = 0.35 + 0.05 * Math.sin(roll * 2);
              const bx = CARD.x + 20 + 450 * k;
              const by = CARD.y + 460 - 230 * k;
              return (
                <g>
                  <circle cx={bx + 30} cy={by - 52} r={50} fill="#8d99ae" stroke={INK} strokeWidth={2.4} />
                  <g transform={`rotate(-27 ${bx - 40} ${by + 18})`}>
                    <circle cx={bx - 40} cy={by - 70} r={16} fill="#ffffff" stroke={INK} strokeWidth={2.2} />
                    <path d={`M ${bx - 40} ${by - 54} L ${bx - 40} ${by - 10} M ${bx - 40} ${by - 10} L ${bx - 56} ${by + 18} M ${bx - 40} ${by - 10} L ${bx - 22} ${by + 18} M ${bx - 40} ${by - 40} L ${bx - 6} ${by - 44}`} stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />
                  </g>
                </g>
              );
            })()}
            <T x={CARD.x + 245} y={CARD.y + 80} t="WRECKED BASELINE" size={36} c="#fffaf0" />
            {now > T12.report - 0.1 && (
              <g opacity={ease(now, T12.report - 0.1, T12.report + 0.3)}>
                <T x={CARD.x + 245} y={CARD.y + 128} t="REPORT · LANGUAGE · BUSINESS" size={22} c="#c9d3ff" />
              </g>
            )}
            {/* right: clean */}
            <g opacity={0.35 + 0.65 * ease(now, T12.clean - 0.2, T12.clean + 0.3)}>
              <rect x={CARD.x + 490} y={CARD.y + 20} width={450} height={CARD.h - 40} rx={16} fill="#d8f3ff" stroke={INK} strokeWidth={2.4} />
              <circle cx={CARD.x + 860} cy={CARD.y + 110} r={40} fill="#ffe27a" stroke={INK} strokeWidth={2.2} />
              <path d={`M ${CARD.x + 490} ${CARD.y + 460} L ${CARD.x + 940} ${CARD.y + 300} L ${CARD.x + 940} ${CARD.y + 520} L ${CARD.x + 490} ${CARD.y + 520} Z`} fill="#8fd18b" stroke={INK} strokeWidth={2.4} />
              <path d={`M ${CARD.x + 560} ${CARD.y + 380} L ${CARD.x + 860} ${CARD.y + 270} M ${CARD.x + 830} ${CARD.y + 256} L ${CARD.x + 866} ${CARD.y + 268} L ${CARD.x + 842} ${CARD.y + 298}`} fill="none" stroke={PAL.coral} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
              <T x={CARD.x + 715} y={CARD.y + 80} t="CLEAN BASELINE" size={36} c={PAL.navy} />
              <T x={CARD.x + 715} y={CARD.y + 168} t="CURIOSITY · MOMENTUM" size={28} c={PAL.teal} o={ease(now, T12.curiosity, T12.curiosity + 0.3)} />
            </g>
          </g>
        )}
      </g>
    </L>
  );
};
const PROG_T0 = T12.moving + 0.3;
const Desk25: React.FC<{ readonly now: number }> = ({ now }) => {
  const prog = now < PROG_T0 ? 0.06 + 0.04 * ease(now, T12.resistance, T12.push + 1) : lerp(0.1, 0.92, ease(now, PROG_T0, T12.rewards + 2.5));
  const pushing = now > T12.resistance && now < PROG_T0;
  const reward = now > T12.rewards - 0.2;
  const s38 = box(now, DA.to - 0.3);
  const card = box(now, T12.secret, DB.from - 0.6);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot="rd-desk25">
        <DeskBack />
        <FlowPic n={38} now={now} at={DA.to} shape={{ kind: "rect", x: DESK.frame.x, y: DESK.frame.y, w: DESK.frame.w, h: DESK.frame.h, rx: 12 }} p={s38} />
        <g transform={`translate(${pushing ? 6 * Math.sin(now * 16) : 0} 0)`}>
          <Ethan x={DESK.chairX} y={FEET} scale={CAST_S} facing={1} sitting expression={reward ? "grin" : pushing ? "worried" : "neutral"} rightArm={-50} leftArm={20} sweat={pushing ? 1 : 0} />
        </g>
        <DeskFront drawerOpen={0} />
        <Notebook x={660} y={DESK.top + 2} p={1} />
        <Laptop prog={prog} glow={reward ? 1 : 0} />
        {reward &&
          [0, 1, 2, 3].map((k) => <Sparkle key={k} x={LAPTOP.x + [-170, 170, -150, 160][k]} y={SCREEN.y + [-30, -20, 110, 120][k]} r={22} p={pop(now, T12.rewards + k * 0.12) * (1 - ease(now, T12.secret - 0.3, T12.secret))} c="#ffd23f" />)}
        <BigCard now={now} p={card} />
      </SafeShot>
      <Screen>
        <DayChip t="DAY 25" p={box(now, DA.to - 0.1, DB.from)} />
        <Pill x={960} y={1005} t="5 MINUTES OF RESISTANCE" p={box(now, T12.resistance, T12.moving - 0.1)} size={40} />
        <Pill x={960} y={1005} t="PROGRESS → REWARD" p={box(now, T12.moving, T12.secret - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="THE SECRET NOBODY TALKS ABOUT" p={box(now, T12.secret, T12.wrecked - 0.1)} size={38} />
        <Pill x={960} y={1005} t="SAME WORK · DIFFERENT BASELINE" p={box(now, T12.wrecked, DB.from)} size={38} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · LIVING ROOM, DAY 31
const B = LIV.board;
const HWY = { x0: B.x + 130, x1: B.x + B.w - 130, y: B.y + 300 } as const;
const Highway: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const dormant = ease(now, T12.dormant, T12.dormant + 0.6) * (1 - ease(now, T12.lightUp, T12.lightUp + 0.5));
  const lit = ease(now, T12.lightUp, T12.lightUp + 0.5);
  return (
    <L kind="overlay">
      <g opacity={clamp01(p * 1.6)}>
        <T x={B.x + B.w / 2} y={B.y + 76} t="THE HIGHWAYS" size={46} c={PAL.navy} />
        <AppIcon x={HWY.x0 - 30} y={HWY.y} k={1} s={0.9} />
        <path d={`M ${HWY.x0 + 30} ${HWY.y} L ${HWY.x1 - 40} ${HWY.y}`} stroke={dormant > 0.5 ? "#c9ced8" : "#6b7790"} strokeWidth={46} strokeLinecap="round" />
        <path d={`M ${HWY.x0 + 40} ${HWY.y} L ${HWY.x1 - 50} ${HWY.y}`} stroke={lit > 0.01 ? "#ffd23f" : "#ffffff"} strokeWidth={lit > 0.01 ? 10 + 6 * lit : 5} strokeDasharray={dormant > 0.5 ? "10 18" : "26 18"} opacity={lit > 0.01 ? 1 : 0.9} />
        {lit > 0.01 && <path d={`M ${HWY.x0 + 30} ${HWY.y} L ${HWY.x1 - 40} ${HWY.y}`} stroke="#ffd23f" strokeWidth={80} opacity={0.25 * lit} strokeLinecap="round" />}
        {/* the craving: a swiping hand */}
        <g transform={`translate(${HWY.x1 + 10} ${HWY.y})`} {...O} strokeWidth={2.4}>
          <circle cx={0} cy={0} r={46} fill="#ffffff" />
          <path d="M -12 26 L -12 -4 Q -12 -14 -4 -14 L -4 -30 Q -4 -38 4 -38 Q 12 -38 12 -30 L 12 -6 L 22 -4 Q 28 -2 26 8 L 22 26 Z" fill="#f6d2b8" />
        </g>
        <T x={HWY.x0 - 30} y={HWY.y + 84} t="CUE" size={28} c={PAL.navy} />
        <T x={HWY.x1 + 10} y={HWY.y + 84} t="CRAVING" size={28} c={PAL.navy} />
        <g opacity={ease(now, T12.recovers, T12.recovers + 0.3)}>
          <Mark x={B.x + 90} y={B.y + 430} kind="tick" r={24} />
          <T x={B.x + 130} y={B.y + 440} t="RECEPTORS: ~30 DAYS" size={30} c={INK} anchor="start" />
        </g>
        {now > T12.disappear && (
          <T x={B.x + B.w / 2} y={B.y + 200} t={now > T12.lightUp ? "LIT AGAIN — IN DAYS" : now > T12.dormant ? "DORMANT, NOT GONE" : "THE ROADS STAY"} size={34} c={now > T12.lightUp ? PAL.coral : PAL.blue} o={ease(now, T12.disappear, T12.disappear + 0.3)} />
        )}
      </g>
    </L>
  );
};
const FEELS = [
  { t: "FOCUS: SHARP", at: T12.focus },
  { t: "SLEEP: DEEP", at: T12.sleep },
  { t: "ANXIETY: DOWN", at: T12.anxiety },
];
const LIV_BRAIN = { x: 125, s: 0.85 } as const;
export const Day31: React.FC<{ readonly now: number }> = ({ now }) => {
  const feelsO = box(now, DB.to - 0.2, T12.dont - 0.3);
  const brainO = ease(now, T12.voice, T12.voice + 0.4) * (1 - ease(now, T12.dont + 0.6, T12.dont + 1.1));
  const hwyO = box(now, T12.neuro, T12.upgradeLine - 0.3);
  const upO = box(now, T12.upgradeLine, 1e9);
  const s39 = box(now, DB.to - 0.3);
  const s40 = ease(now, T12.dormant, T12.dormant + 0.4);
  const hostO = ease(now, T12.dont - 0.2, T12.dont + 0.2);
  const run = clamp01((now - (T12.sprint + 0.1)) / 1.6);
  return (
    <>
      <SafeShot now={now} keys={ST} worldW={1920} shot={now < T12.neuro ? "rd-day31" : "rd-day31b"}>
        <LivingBack />
        {s39 > 0.01 && (
          <g opacity={clamp01(s39 * 1.6) * (1 - s40)}>
            <FlowPic n={39} now={now} at={DB.to} shape={{ kind: "rect", x: LIV.frame.x, y: LIV.frame.y, w: LIV.frame.w, h: LIV.frame.h, rx: 12 }} />
          </g>
        )}
        {s40 > 0.01 && (
          <g opacity={s40}>
            <FlowPic n={40} now={now} at={T12.dormant} shape={{ kind: "rect", x: LIV.frame.x, y: LIV.frame.y, w: LIV.frame.w, h: LIV.frame.h, rx: 12 }} />
          </g>
        )}
        <Ethan x={LIV.ethanX} y={FEET} scale={CAST_S} facing={1} sitting expression={now > T12.upgrade ? "happy" : now > T12.recovers ? "neutral" : now > T12.dont ? "shock" : now > T12.amazing ? "grin" : "happy"} rightArm={-50} leftArm={20} />
        <SofaFront />
        {now > T12.amazing &&
          [0, 1, 2, 3].map((k) => <Sparkle key={k} x={LIV.ethanX + [-150, 150, -130, 160][k]} y={[300, 320, 470, 480][k]} r={22} p={pop(now, T12.amazing + k * 0.12) * (1 - ease(now, T12.voice - 0.3, T12.voice))} c="#ffd23f" />)}
        {/* the board: how he feels → the highways → the upgrade */}
        {feelsO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(feelsO * 1.6)}>
              <T x={B.x + B.w / 2} y={B.y + 80} t="DAY 31" size={52} c={PAL.navy} />
              {FEELS.map((f, i) => (
                <g key={f.t} opacity={ease(now, f.at, f.at + 0.3)}>
                  <Mark x={B.x + 150} y={B.y + 190 + i * 110} kind="tick" r={30} />
                  <T x={B.x + 210} y={B.y + 204 + i * 110} t={f.t} size={44} c={INK} anchor="start" />
                </g>
              ))}
            </g>
          </L>
        )}
        <Highway now={now} p={hwyO} />
        {upO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(upO * 1.6)}>
              <T x={B.x + B.w / 2} y={B.y + 80} t="2027" size={56} c={PAL.coral} />
              <g opacity={ease(now, T12.upgradeLine + 0.8, T12.upgradeLine + 1.1)}>
                {now > T12.punishment && <Mark x={B.x + 110} y={B.y + 190} kind="cross" r={28} />}
                <T x={B.x + 160} y={B.y + 203} t="A TEMPORARY PUNISHMENT" size={34} c={INK} anchor="start" />
              </g>
              <g opacity={ease(now, T12.upgrade, T12.upgrade + 0.3)}>
                <Mark x={B.x + 110} y={B.y + 290} kind="tick" r={28} />
                <T x={B.x + 160} y={B.y + 303} t="A PERMANENT UPGRADE" size={34} c={INK} anchor="start" />
              </g>
              <g opacity={ease(now, T12.rules, T12.rules + 0.3)} transform={`translate(${B.x + B.w / 2} ${B.y + 410})`} {...O} strokeWidth={2.4}>
                <rect x={-200} y={-46} width={400} height={92} rx={20} fill="#fff2a8" />
                <T x={-30} y={16} t="3 RULES" size={46} c={PAL.navy} />
                <path d="M 104 -6 L 104 -20 Q 104 -36 120 -36 Q 136 -36 136 -20 L 136 -6" fill="none" strokeWidth={6} stroke="#5b6070" />
                <rect x={94} y={-8} width={52} height={40} rx={8} fill="#ffd23f" />
              </g>
            </g>
          </L>
        )}
        <Stamp now={now} at={T12.dont} x={B.x + B.w / 2} y={B.y + B.h / 2} t="DON'T FALL FOR IT" out={T12.neuro - 0.2} size={56} />
        {/* the pink brain's quiet voice */}
        {brainO > 0.01 && <Brain x={LIV_BRAIN.x} y={FEET} scale={LIV_BRAIN.s} mood={now > T12.dont ? "shock" : "happy"} leftArm={-100} rightArm={20} opacity={brainO} />}
        <Speech x={360} y={240} lines={now > T12.download - 0.2 ? ["JUST 15 MINUTES", "A DAY…"] : ["HEY, WE'RE CURED!"]} tx={LIV_BRAIN.x + 40} ty={FEET - 260 * LIV_BRAIN.s} p={box(now, T12.cured - 0.1, T12.dont)} size={38} />
        {/* the gremlins sprint back */}
        {run > 0 && run < 1 &&
          [0, 1, 2].map((i) => (
            <Gremlin key={i} x={lerp(2000 + i * 110, 1020 + i * 110, run)} y={FEET} s={0.8} hop={(now * 3 + i * 0.3) % 1} facing={-1} mood="grin" o={1 - ease(run, 0.8, 1)} />
          ))}
        {hostO > 0.01 && <HostLive now={now} x={LIV.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now < T12.neuro ? "worried" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="DAY 31" p={box(now, DB.to - 0.1)} />
        <Pill x={960} y={1005} t="THE FINAL TRAP" p={box(now, DB.to, T12.amazing - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="HE FEELS AMAZING" p={box(now, T12.amazing, T12.voice - 0.1)} size={42} />
        <Pill x={960} y={1005} t="RECEPTORS RECOVER · THE ROADS STAY" p={box(now, T12.recovers, T12.dormant - 0.1)} size={36} />
        <Pill x={960} y={1005} t="DORMANT, NOT GONE" p={box(now, T12.dormant, T12.stepBack - 0.1)} size={40} />
        <Pill x={960} y={1005} t="BACK IN DAYS, NOT MONTHS" p={box(now, T12.days, T12.upgradeLine - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1005} t="A PERMANENT UPGRADE TO YOUR ATTENTION" p={box(now, T12.upgrade, T12.rules - 0.1)} size={34} />
        <Pill x={960} y={1005} t="3 RULES AFTER DAY 30" p={box(now, T12.rules, ACT12_END + 3)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const cardPortal = gateRect(ST, DA.from, 1920, 760, 240, 400, 250, 20);
const screenPortal = gateRect(ST, DB.from, 1920, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 6);

export const ACT12_SCENES = [
  mkScene("rd-cafe12", a0, DA.from, Cafe12),
  crossScene("rd-dive-card12", DA.from, DA.to, { outer: Cafe12, inner: Desk25, portal: cardPortal, innerBg: "#fbe3a6" }),
  mkScene("rd-desk25", DA.to, DB.from, Desk25),
  crossScene("rd-dive-laptop", DB.from, DB.to, { outer: Desk25, inner: Day31, portal: screenPortal, innerBg: "#f6c2a8" }),
  mkScene("rd-day31", DB.to, ACT12_END, Day31),
];

export const ACT12_SFX: SfxCue[] = [
  cue(T12.wanting, "pop"),
  cue(DA.from + 0.05, "whoosh"),
  cue(T12.resistance, "pop-small"),
  cue(T12.push, "squeak", 0.4),
  cue(T12.moving + 0.3, "click"),
  cue(T12.rewards, "sparkle-twinkle", 0.4),
  cue(T12.secret, "pop"),
  cue(T12.discipline + 0.6, "marker"),
  cue(T12.protect, "ding", 0.4),
  cue(T12.wrecked, "whoosh-soft"),
  cue(T12.boulder, "rumble-low", 0.3),
  cue(T12.clean, "pop"),
  cue(DB.from + 0.05, "whoosh"),
  cue(T12.amazing, "sparkle-twinkle", 0.4),
  cue(T12.focus, "pop-small"),
  cue(T12.sleep, "pop-small"),
  cue(T12.anxiety, "pop-small"),
  cue(T12.cured - 0.1, "pop"),
  cue(T12.download, "notification", 0.5),
  cue(T12.dont, "pop"),
  cue(T12.neuro, "whoosh-soft"),
  cue(T12.recovers, "pop-small"),
  cue(T12.dormant, "power-down", 0.4),
  cue(T12.lightUp, "neuron-zap", 0.4),
  cue(T12.sprint + 0.1, "footsteps", 0.4),
  cue(T12.punishment, "marker"),
  cue(T12.upgrade, "ding", 0.4),
  cue(T12.rules, "clink", 0.6),
];
