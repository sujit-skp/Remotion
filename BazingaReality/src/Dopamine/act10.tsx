// Story 17.1 · ACT 10 = PART 10 ("He feels restless." → "…It stayed raised for the whole hour.") Claude, 2026-12-21.
// Part 9 ends on the friction strip (act9 `Strip`, which also plays RESTLESS / ANNOYED here). Then:
//  A  STRIP → DIVE into the middle panel's Ethan (his head) →
//  B  THE SEESAW, CROSS-ADDICTION (act6/7 set, sign off): 12 gremlins on PAIN (+18); the pink brain on the left brings
//     substitutes: SHORT VIDEO struck, then PODCASTS · SHOPPING · SNACKS (+ EMAIL ×60) dropped on the pleasure seat;
//     the beam swings and never settles (a dashed LEVEL target it never holds); Flow s30 framed → DIVE through it →
//  C  THE URGE SURF (new set, sea + sky): DAY 4, a 10:00 timer, BORED ON PURPOSE (window / a walk, no headphones);
//     the craving as a wave — Ethan rides it on a surfboard: RISES · CRESTS · SUBSIDES; Flow s31 (+ clip) framed; a
//     brain card: the CUE → REWARD loop in the basal ganglia thins with each ride; host left → DIVE into the loop →
//  D  THE SEESAW, the other way round (no gremlins: a clean demo): press pleasure → pain pushes back; the reverse:
//     WALK · WEIGHTS · COLD WATER · DEEP WORK pressed on the PAIN seat (Flow s33 walk, s32 cold water); a slow, steady
//     rain of dopamine + endorphins on the pleasure side, ZERO CRASH; the study card: +250 % plasma dopamine,
//     1 h in 14 °C water (Šrámek et al., Eur J Appl Physiol, 2000), spike-and-crash vs stays raised.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT9_END, Strip, T10A } from "./act9";
import { FRAME6, HOST_X6, IconArt, IconKind } from "./act6";
import { ORDER, SLOTS } from "./act7";
import { Pill, Screen, SrcChip } from "./lib/actui";
import { StatCard, Stamp, cue, mid } from "./lib/cards";
import { Brain, Ethan, HOST_S, INK, O, PAL } from "./lib/cast";
import { DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { BrainSide, Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { Drops, Gremlin, SAW, Seesaw, SeesawBack, beamAt } from "./lib/sets6";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT9_END;
export const T10 = {
  ...T10A,
  crossAdd: at("called cross addiction", a0),
  takeAway: at("if you take away short form video", a0),
  podcast: at("endless podcast binging", a0),
  shopping: at("compulsive online shopping", a0),
  snacks: at("eating snacks every twenty minutes", a0),
  pressed: at("keep the pleasure side pressed down", a0),
  sabotage: at("This is where most people sabotage", a0),
  quit: at("They quit scrolling", a0),
  fourHours: at("four hours of mindless snacking", a0),
  email: at("refreshing their email sixty times", a0),
  never: at("The seesaw never gets a chance", a0),
  itch: at("So what should Ethan do when the itch hits", a0),
  surf: at("Ten Minute Urge Surf", a0),
  fighting: at("Instead of fighting the craving", a0),
  timer: at("sets a timer for ten minutes", a0),
  bored: at("simply lets himself be bored", a0),
  window: at("He looks out the window", a0),
  walks: at("He walks around the block", a0),
  neuro: at("Neuroscience shows that cravings", a0),
  wave: at("they behave like a wave", a0),
  crest: at("They crest after a few minutes", a0),
  subside: at("and then subside", a0),
  feed: at("if you do not feed them", a0),
  rides: at("Every single time Ethan rides out a craving", a0),
  loop: at("weakens the cue reward loop", a0),
  basal: at("basal ganglia", a0),
  shortcut: at("one biological shortcut", a0),
  pressing: at("pressing gently on the pain side", a0),
  remember: at("Remember how the seesaw works", a0),
  pressPl: at("When you press on the pleasure side", a0),
  pushes: at("the brain pushes back with pain", a0),
  reverse: at("But the reverse is also true", a0),
  voluntarily: at("When you voluntarily engage", a0),
  walk30: at("a brisk thirty minute walk", a0),
  weights: at("lifting weights", a0),
  cold: at("blast of cold water", a0),
  deepWork: at("twenty minutes of deep, focused work", a0),
  pressBriefly: at("you press briefly on the pain side", a0),
  restore: at("And how does your brain restore homeostasis", a0),
  slow: at("a slow, steady, sustainable wave", a0),
  zeroCrash: at("with zero crash afterward", a0),
  study: at("In a famous study", a0),
  fourteen: at("fourteen degrees Celsius", a0),
  pct: at("roughly two hundred and fifty percent", a0),
  unlike: at("unlike a phone scroll or sugar rush", a0),
  stayed: at("It stayed raised for the whole hour", a0),
};
export const ACT10_END = mid("It stayed raised for the whole hour", "You do not need an expensive ice bath", a0);
/** Part 11 opens on this seesaw (Pain keeps playing): no ice bath needed; effort first. */
export const T11A = {
  iceBath: at("You do not need an expensive ice bath", a0),
  vigorous: at("Vigorous exercise", a0),
  labor: at("hard physical labor", a0),
  cognitive: at("genuinely challenging cognitive task", a0),
  effortSide: at("press on the effort side", a0),
  teaching: at("teaching your brain", a0),
  after: at("dopamine comes after effort", a0),
  phase3: at("Phase Three", a0),
};

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const tl = (now: number, keys: readonly (readonly [number, number])[]) => {
  let v = keys[keys.length - 1][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, va] = keys[i];
    const [tb, vb] = keys[i + 1];
    if (now < ta) return i === 0 ? va : v;
    if (now < tb) return lerp(va, vb, ease(now, ta, tb));
    v = vb;
  }
  return v;
};

// ------------------------------------------------------------------ travels
const DA = { from: T10.sneaky - 0.45, to: T10.sneaky + 0.5 }; // into the middle panel's Ethan
const DB = { from: T10.itch + 0.2, to: T10.itch + 1.15 }; // through the Flow frame (s30)
const DC = { from: T10.shortcut - 0.5, to: T10.shortcut + 0.45 }; // into the basal-ganglia loop

// ================================================================== B · CROSS-ADDICTION
type SubKind = IconKind | "headphones" | "cart" | "mail" | "video";
const SubArt: React.FC<{ readonly k: SubKind; readonly now: number }> = ({ k, now }) => {
  switch (k) {
    case "headphones":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -36 12 L -36 -4 Q -36 -40 0 -40 Q 36 -40 36 -4 L 36 12" fill="none" strokeWidth={7} />
          <rect x={-48} y={0} width={24} height={36} rx={8} fill="#6c63ff" />
          <rect x={24} y={0} width={24} height={36} rx={8} fill="#6c63ff" />
        </g>
      );
    case "cart":
      return (
        <g {...O} strokeWidth={2.4}>
          <path d="M -50 -30 L -36 -30 L -22 18 L 34 18 L 44 -16 L -30 -16" fill="#ffd23f" strokeLinejoin="round" />
          <circle cx={-14} cy={32} r={8} fill={INK} />
          <circle cx={28} cy={32} r={8} fill={INK} />
        </g>
      );
    case "mail":
      return (
        <g {...O} strokeWidth={2.4}>
          <rect x={-46} y={-30} width={92} height={60} rx={8} fill="#ffffff" />
          <path d="M -46 -30 L 0 6 L 46 -30" fill="none" />
          <circle cx={36} cy={-30} r={16} fill={PAL.bad} />
          <T x={36} y={-22} t="60" size={20} c="#ffffff" />
        </g>
      );
    case "video":
      return (
        <g {...O} strokeWidth={2.4}>
          <rect x={-50} y={-34} width={100} height={68} rx={18} fill="#ff3b5c" />
          <path d="M -12 -18 L 20 0 L -12 18 Z" fill="#ffffff" />
        </g>
      );
    default:
      return <IconArt k={k} now={now} />;
  }
};
const SUBS: readonly { readonly k: SubKind; readonly l: string; readonly at: number; readonly x: number; readonly out?: number }[] = [
  { k: "video", l: "SHORT VIDEO", at: T10.takeAway, x: 240, out: T10.pressed },
  { k: "headphones", l: "PODCASTS", at: T10.podcast, x: 430, out: T10.sabotage - 0.3 },
  { k: "cart", l: "SHOPPING", at: T10.shopping, x: 620, out: T10.sabotage - 0.3 },
  { k: "snack", l: "SNACKS", at: T10.snacks, x: 810, out: T10.sabotage - 0.3 },
  { k: "snack", l: "4 HOURS", at: T10.fourHours, x: 430, out: T10.never + 1.5 },
  { k: "mail", l: "EMAIL ×60", at: T10.email, x: 620, out: T10.never + 1.5 },
];
const SUB_Y = 330;
const BRAIN_X = 175;
/** tilt: + = PAIN down. Starts pain-heavy (the 12 gremlins), each substitute presses the pleasure side; then it swings. */
const TILT_B: readonly (readonly [number, number])[] = [
  [0, 18],
  [T10.podcast + 0.4, 18],
  [T10.podcast + 1.0, 4],
  [T10.shopping + 0.4, 4],
  [T10.shopping + 1.0, -8],
  [T10.snacks + 0.4, -8],
  [T10.snacks + 1.0, -16],
  [T10.sabotage, -16],
];
const tiltB = (now: number) => {
  const v = tl(now, TILT_B);
  // "never gets a chance to level out": it swings past level and back, never resting at 0
  if (now > T10.sabotage) {
    const k = ease(now, T10.sabotage, T10.sabotage + 1.0);
    return lerp(v, -4 + 14 * Math.sin((now - T10.sabotage) * 1.3), k);
  }
  return v;
};
const Cross: React.FC<{ readonly now: number }> = ({ now }) => {
  const tilt = tiltB(now);
  const pl = beamAt(-SAW.seat, tilt, 40);
  const dropAt = [T10.podcast, T10.shopping, T10.snacks, T10.fourHours, T10.email].find((t) => now >= t + 0.1 && now < t + 1.4);
  const levelLine = box(now, T10.never - 0.2);
  const s30 = box(now, DA.to - 0.3);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-saw10a">
        <SeesawBack sign={0} />
        <FlowPic n={30} now={now} at={DA.to} shape={FRAME6} p={s30} />
        {levelLine > 0.01 && (
          <L kind="props">
            <g opacity={clamp01(levelLine)}>
              <path d={`M ${SAW.pivot.x - 600} ${SAW.pivot.y} L ${SAW.pivot.x + 600} ${SAW.pivot.y}`} stroke={PAL.teal} strokeWidth={5} strokeDasharray="20 14" />
              <T x={SAW.pivot.x + 680} y={SAW.pivot.y + 12} t="LEVEL?" size={34} c={PAL.teal} />
            </g>
          </L>
        )}
        <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
        {dropAt !== undefined && <Drops x={pl.x} y={pl.y} p={(now - dropAt - 0.1) / 1.3} />}
        {ORDER.map((i) => {
          const s = SLOTS[i];
          const b = beamAt(s.d, tilt, s.lift);
          return (
            <g key={i} transform={`rotate(${tilt} ${b.x} ${b.y})`}>
              <Gremlin x={b.x} y={b.y} s={0.85} facing={-1} mood="grin" />
            </g>
          );
        })}
        {SUBS.map((u) => {
          const p = box(now, u.at, u.out);
          if (p <= 0.01) return null;
          return (
            <L kind="overlay" key={u.l}>
              <g transform={`translate(${u.x} ${SUB_Y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                <circle cx={0} cy={0} r={74} fill="#ffffff" {...O} strokeWidth={2.6} />
                <SubArt k={u.k} now={now} />
                <T x={0} y={118} t={u.l} size={30} c={PAL.navy} />
                {u.k === "video" && now > u.at + 0.7 && <Mark x={52} y={-52} kind="cross" r={26} />}
              </g>
            </L>
          );
        })}
        <Brain x={BRAIN_X} y={FEET} scale={0.95} mood={now > T10.sabotage ? "worried" : "happy"} leftArm={now > T10.podcast && now < T10.sabotage ? -110 : 20} rightArm={20} opacity={ease(now, DA.to - 0.2, DA.to + 0.3)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="CROSS-ADDICTION" p={box(now, T10.crossAdd, T10.takeAway - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="TAKE AWAY SHORT VIDEO…" p={box(now, T10.takeAway, T10.podcast - 0.1)} size={40} />
        <Pill x={960} y={1005} t="…AND THE PINK BRAIN SWAPS IN SOMETHING ELSE" p={box(now, T10.podcast, T10.sabotage - 0.1)} size={34} />
        <Pill x={960} y={1005} t="HOW MOST PEOPLE SABOTAGE THE RESET" p={box(now, T10.sabotage, T10.never - 0.1)} size={36} fill="#fff2a8" />
        <Pill x={960} y={1005} t="IT NEVER LEVELS OUT" p={box(now, T10.never, DB.from)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== C · THE URGE SURF
const WAVE = { x0: 160, x1: 1300, base: 820, crestX: 730, crestY: 450 } as const;
const waveY = (x: number) => {
  const u = (x - WAVE.x0) / (WAVE.x1 - WAVE.x0);
  const c = (WAVE.crestX - WAVE.x0) / (WAVE.x1 - WAVE.x0);
  const k = u < c ? Math.sin((u / c) * (Math.PI / 2)) ** 2 : Math.cos(((u - c) / (1 - c)) * (Math.PI / 2)) ** 2;
  return WAVE.base - (WAVE.base - WAVE.crestY) * k;
};
const waveSlope = (x: number) => (Math.atan2(waveY(x + 6) - waveY(x - 6), 12) * 180) / Math.PI;
const rideX = (now: number) => lerp(WAVE.x0 + 140, WAVE.x1 - 100, ease(now, T10.wave - 0.4, T10.rides - 0.2));
const SurfBack: React.FC<{ readonly now: number; readonly wave: number }> = ({ now, wave }) => {
  const pts: string[] = [];
  for (let x = -100; x <= 2020; x += 20) {
    const inWave = x > WAVE.x0 && x < WAVE.x1;
    const y = inWave ? lerp(WAVE.base, waveY(x), wave) : WAVE.base;
    pts.push(`${x},${y + Math.sin(now * 2 + x * 0.02) * 5}`);
  }
  return (
    <L kind="bg">
      <defs>
        <linearGradient id="surfsky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8fd3ff" />
          <stop offset="100%" stopColor="#e6f7ff" />
        </linearGradient>
      </defs>
      <rect x={-100} y={-100} width={2120} height={1300} fill="url(#surfsky)" />
      <circle cx={1110} cy={150} r={70} fill="#ffe27a" stroke={INK} strokeWidth={2.4} />
      <path d={`M -100 1200 L ${pts.join(" L ")} L 2020 1200 Z`} fill="#2fa3e0" stroke={INK} strokeWidth={2.4} />
      <path d={`M -100 1200 L -100 ${WAVE.base + 70} ${Array.from({ length: 22 }, (_, i) => `L ${-100 + i * 100} ${WAVE.base + 70 + Math.sin(now * 1.6 + i) * 6}`).join(" ")} L 2020 1200 Z`} fill="#1f86c4" stroke="none" />
    </L>
  );
};
const Surfer: React.FC<{ readonly now: number; readonly x: number; readonly wave: number }> = ({ now, x, wave }) => {
  const y = lerp(WAVE.base, waveY(x), wave) + Math.sin(now * 2 + x * 0.02) * 5;
  const rot = Math.max(-22, Math.min(22, waveSlope(x) * 0.6)) * wave;
  return (
    <g transform={`rotate(${rot} ${x} ${y})`}>
      <path d={`M ${x - 90} ${y - 5} Q ${x} ${y - 24} ${x + 100} ${y - 8} Q ${x + 108} ${y} ${x + 92} ${y + 5} L ${x - 84} ${y + 5} Q ${x - 100} ${y} ${x - 90} ${y - 5} Z`} fill="#ff8a3d" stroke={INK} strokeWidth={2.4} />
      <Ethan x={x} y={y - 8} scale={0.75} facing={1} expression={now > T10.subside ? "happy" : now > T10.wave ? "shock" : "neutral"} leftArm={40} rightArm={40} />
    </g>
  );
};
const Timer: React.FC<{ readonly now: number; readonly t0: number; readonly p: number }> = ({ now, t0, p }) => {
  if (p <= 0.01) return null;
  const left = Math.max(0, 600 - Math.max(0, now - t0) * 14); // a sped-up countdown
  const mm = Math.floor(left / 60);
  const ss = Math.floor(left % 60);
  return (
    <L kind="overlay">
      <g transform={`translate(300 150) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
        <rect x={-170} y={-62} width={340} height={124} rx={24} fill="#fffaf0" />
        <T x={0} y={22} t={`${mm}:${String(ss).padStart(2, "0")}`} size={72} c={PAL.navy} />
      </g>
    </L>
  );
};
const LoopCard: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const thin = 1 - 0.75 * ease(now, T10.loop, T10.basal + 1.2);
  return (
    <L kind="overlay">
      <g transform={`translate(560 330) scale(${Math.min(1.04, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-300} y={-210} width={600} height={420} rx={24} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <BrainSide x={-30} y={10} s={0.7} />
        <circle cx={-30 + LOOP.dx} cy={10 + LOOP.dy} r={58} fill="none" stroke={PAL.coral} strokeWidth={16 * thin} strokeDasharray={thin < 0.5 ? "18 12" : undefined} opacity={0.4 + 0.6 * thin} />
        <T x={-30 + LOOP.dx} y={10 + LOOP.dy + 10} t="CUE → REWARD" size={22} c={PAL.navy} />
        <T x={0} y={180} t="BASAL GANGLIA" size={34} c={PAL.navy} o={ease(now, T10.basal, T10.basal + 0.3)} />
      </g>
    </L>
  );
};
const LOOP = { dx: 20, dy: 10 } as const;
const SURF_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const SURF_NEON = [rectProp("surf-frame", 1560 - 220 - 26, 300 - 124 - 26, 440 + 52, 248 + 52, 22, NEO.gold)];
const WAVE_LABELS = [
  { t: "RISES", at: T10.wave + 0.2, x: 470 },
  { t: "CRESTS", at: T10.crest, x: WAVE.crestX },
  { t: "SUBSIDES", at: T10.subside, x: 1010 },
];
const Surf: React.FC<{ readonly now: number }> = ({ now }) => {
  const wave = ease(now, T10.neuro, T10.wave + 0.6);
  const x = now < T10.wave - 0.4 ? WAVE.x0 + 140 : rideX(now);
  const hostO = ease(now, T10.crest, T10.crest + 0.4) * (1 - ease(now, T10.rides - 0.4, T10.rides));
  const topO = 1 - ease(now, T10.neuro - 0.3, T10.neuro);
  return (
    <>
      <SafeShot now={now} keys={SURF_KEYS} worldW={1920} shot="rd-surf">
        <SurfBack now={now} wave={wave} />
        <NeonGroup props={SURF_NEON} />
        <FlowPic n={31} now={now} at={DB.to} shape={{ kind: "rect", x: 1560, y: 300, w: 440, h: 248, rx: 12 }} p={box(now, DB.to - 0.3)} capScale={1.2} />
        <Timer now={now} t0={T10.timer} p={box(now, T10.timer, T10.neuro - 0.3)} />
        {[
          { t: "LOOK OUT THE WINDOW", at: T10.window, y: 250 },
          { t: "WALK · NO HEADPHONES", at: T10.walks, y: 330 },
        ].map((c) => (
          <Pill key={c.t} x={780} y={c.y} t={c.t} p={box(now, c.at) * topO} size={32} />
        ))}
        {WAVE_LABELS.map((w) => (
          <Pill key={w.t} x={w.x} y={900} t={w.t} p={box(now, w.at, T10.rides - 0.3)} size={36} fill={w.t === "CRESTS" ? "#fff2a8" : PAL.paper} />
        ))}
        <Surfer now={now} x={x} wave={wave} />
        <LoopCard now={now} p={box(now, T10.rides)} />
        {hostO > 0.01 && <HostLive now={now} x={110} y={WAVE.base - 10} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T10.crest ? "happy" : "surprised"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="DAY 4" p={box(now, DB.to - 0.1)} />
        <Pill x={960} y={1005} t="THE 10-MINUTE URGE SURF" p={box(now, T10.surf, T10.fighting - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="NO FIGHT · NO CHEAP HIT" p={box(now, T10.fighting, T10.timer - 0.1)} size={40} />
        <Pill x={960} y={1005} t="10 MINUTES OF BOREDOM, ON PURPOSE" p={box(now, T10.timer, T10.neuro - 0.1)} size={36} />
        <Pill x={960} y={1005} t="A CRAVING IS A WAVE" p={box(now, T10.wave, T10.feed - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="IF YOU DON'T FEED IT" p={box(now, T10.feed, T10.rides - 0.1)} size={42} />
        <Pill x={960} y={1005} t="EACH RIDE WEAKENS THE LOOP" p={box(now, T10.loop, DC.from)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== D · PRESS THE PAIN SIDE
const TILT_D: readonly (readonly [number, number])[] = [
  [0, 0],
  [T10.pressPl + 0.3, 0],
  [T10.pressPl + 1.0, -14],
  [T10.pushes, -14],
  [T10.pushes + 0.9, 8],
  [T10.reverse, 8],
  [T10.reverse + 0.8, 0],
  [T10.walk30, 0],
  [T10.walk30 + 0.8, 10], // pressed on the PAIN side
  [T10.slow, 10],
  [T10.slow + 4.0, 0], // a slow, steady wave brings it back
  [T11A.effortSide, 0],
  [T11A.effortSide + 0.8, 10],
  [T11A.teaching + 0.5, 10],
  [T11A.teaching + 4.0, 0],
];
const PAIN_ITEMS: readonly { readonly l: string; readonly at: number; readonly k: "walk" | "weights" | "cold" | "work" }[] = [
  { l: "BRISK WALK", at: T10.walk30, k: "walk" },
  { l: "WEIGHTS", at: T10.weights, k: "weights" },
  { l: "COLD WATER", at: T10.cold, k: "cold" },
  { l: "DEEP WORK", at: T10.deepWork, k: "work" },
];
const PainArt: React.FC<{ readonly k: "walk" | "weights" | "cold" | "work" }> = ({ k }) =>
  k === "walk" ? (
    <g {...O} strokeWidth={5} fill="none">
      <circle cx={0} cy={-34} r={12} fill="#f6d2b8" strokeWidth={2.4} />
      <path d="M 0 -20 L -4 10 M -4 10 L -22 36 M -4 10 L 14 36 M 0 -12 L -20 4 M 0 -12 L 22 -2" />
    </g>
  ) : k === "weights" ? (
    <IconArt k="gym" now={0} />
  ) : k === "cold" ? (
    <g {...O} strokeWidth={2.4}>
      <path d="M -30 -34 L 30 -34 L 22 -24 L -22 -24 Z" fill="#9aa6b8" />
      {[-16, 0, 16].map((x) => (
        <path key={x} d={`M ${x} -14 L ${x - 4} 4 M ${x + 2} 14 L ${x - 2} 30`} stroke="#3d8fd1" strokeWidth={5} />
      ))}
      <T x={0} y={44} t="30 S" size={20} c={PAL.navy} />
    </g>
  ) : (
    <g {...O} strokeWidth={2.4}>
      <rect x={-40} y={-30} width={80} height={52} rx={6} fill="#2d2f45" />
      <rect x={-34} y={-24} width={68} height={40} rx={3} fill="#c9f1ff" />
      <path d="M -50 22 L 50 22 L 44 32 L -44 32 Z" fill="#8d99ae" />
      <T x={0} y={4} t="20 MIN" size={16} c={PAL.navy} />
    </g>
  );
const ICON_Y = 360;
export const Pain: React.FC<{ readonly now: number }> = ({ now }) => {
  const tilt = tl(now, TILT_D);
  const pl = beamAt(-SAW.seat, tilt, 40);
  const pn = beamAt(SAW.seat, tilt, 40);
  const s33 = box(now, DC.to - 0.3);
  const s32 = ease(now, T10.cold, T10.cold + 0.4);
  const rain = (now > T10.slow && now < T10.study - 0.2) || (now > T11A.teaching && now < T11A.phase3);
  const cardP = box(now, T10.study, T11A.iceBath - 0.2);
  const effO = box(now, T11A.vigorous, T11A.phase3 + 3);
  const hostO = ease(now, DC.to, DC.to + 0.4) * (1 - ease(now, T10.study - 0.4, T10.study));
  const firstDrop = now > T10.pressPl && now < T10.pressPl + 1.3;
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot={now < T10.study ? "rd-saw10b" : "rd-saw10c"}>
        <SeesawBack sign={0} />
        {s33 > 0.01 && (
          <g opacity={(1 - s32) * clamp01(s33 * 1.6) * (1 - cardP)}>
            <FlowPic n={33} now={now} at={DC.to} shape={FRAME6} />
          </g>
        )}
        {s32 > 0.01 && (
          <g opacity={s32 * (1 - cardP)}>
            <FlowPic n={32} now={now} at={T10.cold} shape={FRAME6} />
          </g>
        )}
        <Seesaw tilt={tilt} labels={1} plDrop={Math.max(0, tilt - 6) * 5} />
        {firstDrop && <Drops x={pl.x} y={pl.y} p={(now - T10.pressPl) / 1.3} />}
        {/* the push-back: a red arrow down on the pain seat */}
        {now > T10.pushes && now < T10.reverse && (
          <L kind="overlay">
            <path transform={`translate(${pn.x} ${pn.y - 150})`} d="M -14 -60 L 14 -60 L 14 0 L 34 0 L 0 44 L -34 0 L -14 0 Z" fill={PAL.bad} stroke={INK} strokeWidth={2.4} opacity={ease(now, T10.pushes, T10.pushes + 0.3)} />
          </L>
        )}
        {/* the four kinds of healthy discomfort, top; each lands on the PAIN seat as a small weight */}
        {PAIN_ITEMS.map((it, i) => {
          const p = box(now, it.at, T10.restore - 0.3);
          if (p <= 0.01) return null;
          return (
            <L kind="overlay" key={it.l}>
              <g transform={`translate(${360 + i * 230} ${ICON_Y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                <circle cx={0} cy={0} r={70} fill="#ffffff" {...O} strokeWidth={2.6} />
                <PainArt k={it.k} />
                <T x={0} y={112} t={it.l} size={30} c={PAL.navy} />
              </g>
            </L>
          );
        })}
        {((now > T10.walk30 && now < T10.study) || (now > T11A.effortSide && now < T11A.phase3 + 3)) && (
          <L kind="props">
            <g transform={`rotate(${tilt} ${pn.x} ${pn.y})`} {...O} strokeWidth={2.4}>
              <rect x={pn.x - 50} y={pn.y - 56} width={100} height={56} rx={10} fill="#4a4e69" />
              <T x={pn.x} y={pn.y - 18} t="EFFORT" size={24} c="#ffffff" />
            </g>
          </L>
        )}
        {/* the slow, steady rain of dopamine + endorphins on the pleasure side */}
        {rain && (
          <L kind="overlay">
            {Array.from({ length: 8 }, (_, i) => {
              const ph = ((now - T10.slow) * 0.45 + i / 8) % 1;
              return <circle key={i} cx={pl.x - 70 + (i % 4) * 46} cy={pl.y - 360 + ph * 330} r={13} fill={i % 2 ? "#ffd23f" : "#ff9ec4"} stroke={INK} strokeWidth={1.8} opacity={Math.min(1, (1 - ph) * 4)} />;
            })}
          </L>
        )}
        {/* the study */}
        {cardP > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(cardP * 1.6)}>
              <rect x={1030} y={84} width={860} height={480} rx={24} fill="#fffaf0" {...O} strokeWidth={2.6} />
              <T x={1440} y={150} t="DOPAMINE OVER 1 HOUR" size={34} c={PAL.navy} />
              <path d="M 1100 480 L 1760 480 M 1100 480 L 1100 190" stroke={INK} strokeWidth={3} />
              <T x={1430} y={530} t="0 → 60 MIN" size={26} c="#6b7790" />
              {/* spike and crash */}
              {now > T10.unlike - 0.2 && (
                <path d={`M 1100 400 L 1150 400 L 1180 210 L 1230 470 L 1300 430 L ${lerp(1300, 1760, ease(now, T10.unlike, T10.unlike + 1))} 420`} fill="none" stroke={PAL.coral} strokeWidth={6} strokeLinejoin="round" opacity={ease(now, T10.unlike - 0.2, T10.unlike + 0.2)} />
              )}
              {now > T10.unlike + 0.3 && <T x={1330} y={230} t="PHONE · SUGAR" size={24} c={PAL.coral} anchor="start" />}
              {/* cold water: up and stays */}
              <path d={`M 1100 400 Q 1180 400 1220 290 L ${lerp(1220, 1760, ease(now, T10.fourteen, T10.stayed + 1.5))} 290`} fill="none" stroke={PAL.blue} strokeWidth={7} strokeLinejoin="round" opacity={ease(now, T10.fourteen - 0.2, T10.fourteen + 0.2)} />
              {now > T10.stayed && <T x={1640} y={270} t="14 °C WATER" size={24} c={PAL.blue} />}
            </g>
          </L>
        )}
        {/* before the number: the conditions of the study */}
        {now > T10.study && now < T10.pct + 0.3 && (
          <L kind="overlay">
            <g opacity={box(now, T10.study + 0.3, T10.pct - 0.2)} transform="translate(560 300)" {...O} strokeWidth={2.6}>
              <rect x={-300} y={-160} width={600} height={320} rx={24} fill="#fffaf0" />
              <rect x={-200} y={-110} width={36} height={170} rx={18} fill="#ffffff" />
              <circle cx={-182} cy={80} r={34} fill="#3d8fd1" />
              <rect x={-192} y={-20} width={20} height={100} fill="#3d8fd1" stroke="none" />
              <T x={60} y={-20} t="14 °C WATER" size={50} c={PAL.blue} />
              <T x={60} y={50} t="FOR 1 HOUR" size={44} c={PAL.navy} o={ease(now, T10.fourteen, T10.fourteen + 0.3)} />
            </g>
          </L>
        )}
        <StatCard now={now} at={T10.pct} x={560} y={300} count={250} prefix="+" suffix="%" cap="PLASMA DOPAMINE" sub="1 hour in 14 °C water" w={600} out={T11A.iceBath - 0.2} />
        <Stamp now={now} at={T11A.iceBath + 0.3} x={900} y={330} t="NO ICE BATH NEEDED" out={T11A.vigorous - 0.3} size={50} />
        {/* effort first: three kinds of effort on the PAIN side, then EFFORT → DOPAMINE */}
        {effO > 0.01 && (
          <L kind="overlay">
            <g opacity={clamp01(effO * 1.6)}>
              {[
                { l: "EXERCISE", at: T11A.vigorous, k: "weights" as const },
                { l: "HARD LABOR", at: T11A.labor, k: "walk" as const },
                { l: "HARD THINKING", at: T11A.cognitive, k: "work" as const },
              ].map((it, i) => {
                const p = box(now, it.at);
                if (p <= 0.01) return null;
                return (
                  <g key={it.l} transform={`translate(${420 + i * 260} ${ICON_Y}) scale(${Math.min(1.05, p)})`} opacity={clamp01(p * 1.6)}>
                    <circle cx={0} cy={0} r={70} fill="#ffffff" {...O} strokeWidth={2.6} />
                    <PainArt k={it.k} />
                    <T x={0} y={112} t={it.l} size={30} c={PAL.navy} />
                  </g>
                );
              })}
              {now > T11A.after - 0.2 && (
                <g opacity={ease(now, T11A.after - 0.2, T11A.after + 0.3) * (1 - ease(now, T11A.phase3 - 0.5, T11A.phase3 - 0.1))} transform="translate(960 150)" {...O} strokeWidth={2.6}>
                  <rect x={-330} y={-70} width={660} height={140} rx={24} fill="#fff2a8" />
                  <T x={-170} y={14} t="EFFORT" size={44} c={PAL.navy} />
                  <path d="M -50 0 L 40 0 M 20 -18 L 44 0 L 20 18" fill="none" strokeWidth={7} />
                  <T x={170} y={14} t="DOPAMINE" size={44} c={PAL.coral} />
                </g>
              )}
            </g>
          </L>
        )}
        {hostO > 0.01 && <HostLive now={now} x={HOST_X6} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="A SHORTCUT: PRESS THE PAIN SIDE" p={box(now, DC.to, T10.remember - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1005} t="PRESS PLEASURE → PAIN PUSHES BACK" p={box(now, T10.pressPl, T10.reverse - 0.1)} size={38} />
        <Pill x={960} y={1005} t="THE REVERSE IS TRUE TOO" p={box(now, T10.reverse, T10.walk30 - 0.1)} size={40} />
        <Pill x={960} y={1005} t="MILD, HEALTHY DISCOMFORT" p={box(now, T10.walk30, T10.restore - 0.1)} size={40} />
        <Pill x={960} y={1005} t="A SLOW, STEADY WAVE · ZERO CRASH" p={box(now, T10.slow, T10.study - 0.1)} size={38} fill="#fff2a8" />
        <SrcChip x={960} y={1005} t="ŠRÁMEK ET AL. · EUR J APPL PHYSIOL · 2000" p={box(now, T10.study, T11A.iceBath - 0.1)} />
        <Pill x={960} y={1005} t="PRESS THE EFFORT SIDE FIRST" p={box(now, T11A.effortSide, T11A.after - 0.1)} size={40} />
        <Pill x={960} y={1005} t="DOPAMINE AFTER EFFORT, NOT BEFORE" p={box(now, T11A.after, T11A.phase3 - 0.1)} size={38} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const headPortal = gateCircle([[0, 1, 960, 540]], DA.from, 1920, 850, 204, 50);
const framePortal = gateRect([[0, 1, 960, 540]], DB.from, 1920, SAW.frame.x - SAW.frame.w / 2, SAW.frame.y - SAW.frame.h / 2, SAW.frame.w, SAW.frame.h, 12);
const loopPortal = gateCircle(SURF_KEYS, DC.from, 1920, 560 - 30 + LOOP.dx, 330 + 10 + LOOP.dy, 58);

export const ACT10_SCENES = [
  mkScene("rd-strip10", a0, DA.from, Strip),
  crossScene("rd-dive-head10", DA.from, DA.to, { outer: Strip, inner: Cross, portal: headPortal, innerBg: "#8ecdf5" }),
  mkScene("rd-cross", DA.to, DB.from, Cross),
  crossScene("rd-dive-frame10", DB.from, DB.to, { outer: Cross, inner: Surf, portal: framePortal, innerBg: "#8fd3ff" }),
  mkScene("rd-surf", DB.to, DC.from, Surf),
  crossScene("rd-dive-loop", DC.from, DC.to, { outer: Surf, inner: Pain, portal: loopPortal, innerBg: "#8ecdf5" }),
  mkScene("rd-pain", DC.to, ACT10_END, Pain),
];

export const ACT10_SFX: SfxCue[] = [
  cue(T10.restless + 0.2, "pop-small"),
  cue(T10.annoyed, "squeak", 0.4),
  cue(DA.from + 0.05, "whoosh"),
  cue(T10.crossAdd, "camera-shutter", 0.6),
  cue(T10.takeAway, "pop-small"),
  cue(T10.takeAway + 0.7, "marker"),
  cue(T10.podcast, "pop"),
  cue(T10.shopping, "pop"),
  cue(T10.snacks, "pop"),
  cue(T10.snacks + 0.8, "drip", 0.6),
  cue(T10.sabotage + 0.5, "squeak", 0.4),
  cue(T10.fourHours, "pop-small"),
  cue(T10.email, "notification", 0.5),
  cue(T10.never, "clank", 0.4),
  cue(DB.from + 0.05, "whoosh"),
  cue(T10.surf, "pop"),
  cue(T10.timer, "clock-tick", 0.6),
  cue(T10.window, "pop-small"),
  cue(T10.walks, "pop-small"),
  cue(T10.neuro, "sea-waves", 0.35),
  cue(T10.crest, "pop"),
  cue(T10.subside, "whoosh-soft"),
  cue(T10.rides, "pop-small"),
  cue(T10.loop, "power-down", 0.4),
  cue(DC.from + 0.05, "whoosh"),
  cue(T10.pressPl + 0.4, "drip", 0.6),
  cue(T10.pushes + 0.3, "clank", 0.4),
  cue(T10.reverse, "pop"),
  cue(T10.walk30, "pop-small"),
  cue(T10.weights, "pop-small"),
  cue(T10.cold, "pop-small"),
  cue(T10.deepWork, "pop-small"),
  cue(T10.slow, "sparkle-twinkle", 0.4),
  cue(T10.zeroCrash, "pop"),
  cue(T10.study, "pop"),
  cue(T10.pct, "ding", 0.4),
  cue(T10.unlike, "pop-small"),
  cue(T10.stayed, "marker"),
];

