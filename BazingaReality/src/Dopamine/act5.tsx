// Story 17.1 · ACT 5 = PART 5 ("Now look at the device sitting in your pocket." → "…her book Dopamine Nation.")
// Claude, 2026-12-20. Part 4 ends on the RPE board (Rpe); this part continues it (same component), then:
//  A  RPE board + a phone turned sideways pops in front of it → DIVE into its screen →
//  B  SKINNER, 1957 — his real photo framed on the wall (Commons, CC BY 3.0); the pigeon box: 1 PECK = 1 PELLET, full →
//     stops (A PREDICTABLE REWARD); the dial turns to VARIABLE: NOTHING · A CRUMB · JACKPOT; haywire pecking
//     (OVERDRIVE); Flow s14 (+ clip) then s15 (+ clip) in the frame; the box becomes a phone-shaped slot machine:
//     FEED · PULL-TO-REFRESH · SHORT VIDEO · BUILT ON REWARD PREDICTION ERROR → DIVE into the middle reel →
//  C  LIVING ROOM — Ethan on the sofa swiping; Flow s16 framed; the board plots ETHAN'S DOPAMINE: boring ↓, annoying ↓↓,
//     hilarious ↑↑, boring ↓; frantic; NOT RELAXING · 2,000 / HOUR; the phone goes down, 10 MIN, back to normal …
//     "So why doesn't that happen?" — the itch; book / walk / talk greyed (SLOW · LIFELESS); the host; Lembke's real
//     photo (Commons, CC BY 3.0) + DOPAMINE NATION.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ARCHIVE } from "./archive";
import { ACT4_END, Rpe } from "./act4";
import { Framed, Pill, Screen } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, INK, PAL, Phone } from "./lib/cast";
import { DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { BookCover, DopaGraph, LIV, LivingBack, Pigeon, SK, SLOT_SCREEN, SkinnerBack, SlowIcons, SofaFront } from "./lib/sets5";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT4_END;
export const T5 = {
  device: at("Now look at the device sitting in your pocket", a0),
  y1957: at("In nineteen fifty-seven", a0),
  skinner: at("Skinner demonstrated", a0),
  pigeon: at("put a pigeon in a box", a0),
  pellet: at("give it a food pellet every single time", a0),
  steadily: at("it pecks steadily when hungry", a0),
  full: at("stops when full", a0),
  predictable: at("That is a predictable reward", a0),
  switchTo: at("But if you switch the machine", a0),
  variable: at("variable-ratio schedule", a0),
  nothing: at("deliver nothing", a0),
  crumb: at("a tiny crumb", a0),
  jackpot: at("a massive jackpot", a0),
  haywire: at("goes completely haywire", a0),
  compulsively: at("It pecks compulsively", a0),
  overdrive: at("permanent overdrive", a0),
  feed: at("Every modern social media feed", a0),
  refresh: at("every pull-to-refresh inbox", a0),
  shortForm: at("every short-form video algorithm", a0),
  slotMachine: at("variable-ratio slot machine", a0),
  builtOn: at("built directly on top", a0),
  swipes: at("When Ethan swipes up on his phone", a0),
  boring1: at("the first video is boring", a0),
  dips: at("Dopamine dips", a0),
  swipeA: at("Swipe", at("Dopamine dips", a0)),
  annoying: at("The second video is annoying", a0),
  lower: at("Dopamine dips lower", a0),
  swipeB: at("Swipe", at("Dopamine dips lower", a0)),
  hilarious: at("The third video is hilarious", a0),
  rockets: at("Dopamine rockets above baseline", a0),
  swipeC: at("Swipe", at("Dopamine rockets", a0)),
  boring2: at("Boring again", a0),
  never: at("Because Ethan's brain never knows", a0),
  frantic: at("frantic anticipation", a0),
  notRelax: at("He is not relaxing", a0),
  lever: at("He is pulling a lever", a0),
  ended: at("Now if the story ended there", a0),
  putDown: at("You would just put the phone down", a0),
  tenMin: at("feel bored for ten minutes", a0),
  normal: at("go back to normal", a0),
  why: at("So why doesn't that happen", a0),
  skin: at("crawling out of your own skin", a0),
  book: at("Why does a regular book", a0),
  walkQ: at("a quiet walk", a0),
  talk: at("a real conversation", a0),
  lifeless: at("painfully slow and lifeless", a0),
  understand: at("To understand that", a0),
  model: at("single most important model", a0),
  stanford: at("Stanford psychiatrist", a0),
  lembke: at("Anna Lembke", a0),
  nation: at("Dopamine Nation", a0),
};
export const ACT5_END = mid("Dopamine Nation", "Imagine that inside your brain", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: T5.y1957 - 0.45, to: T5.y1957 + 0.45 }; // dive into the sideways phone's screen
const D2 = { from: T5.swipes - 0.45, to: T5.swipes + 0.45 }; // dive into the middle reel

// ================================================================== A · RPE board + the phone in your pocket
const PH = { x: 960, y: 560, w: 560, h: 315 } as const; // the sideways phone's screen (centre + size)
const RpePhone: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = box(now, T5.device + 0.2);
  return (
    <>
      <Rpe now={now} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        {p > 0.01 && (
          <L kind="props">
            <g transform={`translate(${PH.x} ${PH.y}) scale(${Math.min(1.05, 0.6 + 0.4 * p)})`} opacity={clamp01(p * 1.6)}>
              <rect x={-PH.w / 2 - 50} y={-PH.h / 2 - 24} width={PH.w + 100} height={PH.h + 48} rx={46} fill="#2d2f45" stroke={INK} strokeWidth={2.8} />
              <rect x={-PH.w / 2} y={-PH.h / 2} width={PH.w} height={PH.h} rx={16} fill="#c9f1ff" stroke={INK} strokeWidth={2.4} />
              <circle cx={PH.w / 2 + 26} cy={0} r={9} fill="#5b6070" />
              <T x={0} y={20} t="YOUR PHONE" size={56} c={PAL.navy} />
            </g>
          </L>
        )}
      </svg>
    </>
  );
};

// ================================================================== B · SKINNER, 1957
const SK_FRAME = { kind: "rect" as const, x: SK.frame.x, y: SK.frame.y, w: SK.frame.w, h: SK.frame.h, rx: 12 };
/** Pecks: steady (one per 0.9 s) from `pigeon` to `full`; none until `switchTo`; frantic (3 / s) from `haywire`. */
const peckAt = (now: number) => {
  if (now > T5.pigeon && now < T5.full + 0.3) return Math.max(0, Math.sin(((now - T5.pigeon) / 0.9) * Math.PI * 2));
  if (now > T5.nothing - 0.2 && now < T5.haywire) return Math.max(0, Math.sin(((now - T5.nothing) / 1.0) * Math.PI * 2));
  if (now > T5.haywire && now < T5.feed - 0.3) return Math.max(0, Math.sin((now - T5.haywire) * Math.PI * 6));
  return 0;
};
const OUTCOMES = [
  { t: "NOTHING", at: T5.nothing },
  { t: "A CRUMB", at: T5.crumb },
  { t: "JACKPOT!", at: T5.jackpot },
];
const Skinner: React.FC<{ readonly now: number }> = ({ now }) => {
  const peck = peckAt(now);
  const variable = ease(now, T5.variable - 0.2, T5.variable + 0.4);
  const pellets = now < T5.switchTo ? Math.min(6, Math.max(0, (now - T5.pellet) / 0.9)) : 0;
  const slot = ease(now, T5.feed - 0.2, T5.feed + 0.5);
  const s15 = ease(now, T5.feed, T5.feed + 0.4);
  const photo = box(now, T5.y1957 + 0.3);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-skinner">
        <SkinnerBack variable={variable} keyLit={peck > 0.5 ? 1 : 0} pellets={pellets} slot={slot} />
        <Framed item={ARCHIVE.skinner} x={SK.photo.x} y={SK.photo.y} w={SK.photo.w} h={SK.photo.h} p={photo} t={(now - T5.y1957) / 8} label="B. F. SKINNER (REAL)" />
        <g opacity={1 - s15}>
          <FlowPic n={14} now={now} at={T5.pigeon} shape={SK_FRAME} />
        </g>
        {s15 > 0.01 && (
          <g opacity={s15}>
            <FlowPic n={15} now={now} at={T5.feed} shape={SK_FRAME} />
          </g>
        )}
        {slot < 0.99 && (
          <g opacity={1 - slot}>
            <Pigeon x={SK.pigeonX} y={SK.box.y + SK.box.h - 50} s={1.15} peck={peck} full={ease(now, T5.full - 0.3, T5.full + 0.3) * (now < T5.switchTo ? 1 : 0)} />
          </g>
        )}
        {/* outcomes of the variable schedule */}
        {now > T5.nothing - 0.1 && now < T5.feed - 0.3 && (
          <L kind="overlay">
            {OUTCOMES.map((o, i) => {
              const p = box(now, o.at + 0.1);
              if (p <= 0.01) return null;
              return (
                <g key={o.t} opacity={clamp01(p * 1.6)} transform={`translate(${SK.box.x + 120 + i * 200} ${SK.box.y - 70}) scale(${Math.min(1.05, p)})`}>
                  <rect x={-90} y={-36} width={180} height={64} rx={14} fill={i === 2 ? "#fff2a8" : "#ffffff"} stroke={INK} strokeWidth={2.4} />
                  <T x={0} y={8} t={o.t} size={i === 2 ? 34 : 30} c={i === 2 ? PAL.coral : PAL.navy} />
                </g>
              );
            })}
          </L>
        )}
        {/* the slot machine labels */}
        {slot > 0.5 && (
          <L kind="overlay">
            {[
              { t: "FEED", at: T5.feed + 0.3 },
              { t: "PULL TO REFRESH", at: T5.refresh },
              { t: "SHORT VIDEO", at: T5.shortForm },
            ].map((c, i) => {
              const p = box(now, c.at);
              if (p <= 0.01) return null;
              const w = c.t.length * 22 + 60;
              return (
                <g key={c.t} opacity={clamp01(p * 1.6)} transform={`translate(${1560} ${520 + i * 100})`}>
                  <rect x={-w / 2} y={-36} width={w} height={64} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
                  <T x={0} y={8} t={c.t} size={32} c={PAL.navy} />
                </g>
              );
            })}
          </L>
        )}
      </SafeShot>
      <Screen>
        <DayChip t="1957" p={box(now, D1.to - 0.1, T5.pigeon)} />
        <Pill x={960} y={1000} t="1 PECK = 1 PELLET" p={box(now, T5.pellet, T5.full - 0.1)} size={42} />
        <Pill x={960} y={1000} t="FULL → STOPS" p={box(now, T5.full + 0.1, T5.predictable - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A PREDICTABLE REWARD" p={box(now, T5.predictable, T5.switchTo - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="VARIABLE-RATIO SCHEDULE" p={box(now, T5.variable + 0.2, T5.haywire - 0.1)} size={42} />
        <Pill x={960} y={1000} t="HAYWIRE · PERMANENT OVERDRIVE" p={box(now, T5.compulsively, T5.feed - 0.2)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="A VARIABLE-RATIO SLOT MACHINE" p={box(now, T5.slotMachine, T5.builtOn - 0.1)} size={40} />
        <Pill x={960} y={1000} t="BUILT ON REWARD PREDICTION ERROR" p={box(now, T5.builtOn, D2.from)} size={38} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · LIVING ROOM
const ETHAN_Y = FEET;
const HOLD = { x: LIV.ethanX, y: ETHAN_Y + CAST_S * (70 - 218) } as const;
const GRAPH: readonly (readonly [number, number])[] = (() => {
  const P: [number, number][] = [
    [T5.swipes + 0.3, 0],
    [T5.dips - 0.3, 0],
    [T5.dips + 0.6, -0.35],
    [T5.annoying, -0.35],
    [T5.lower + 0.6, -0.7],
    [T5.hilarious, -0.7],
    [T5.rockets + 0.7, 1.0],
    [T5.swipeC, 0.9],
    [T5.boring2 + 0.5, -0.4],
  ];
  // frantic anticipation: quick up/down jitter
  for (let t = T5.boring2 + 1.0; t < T5.notRelax; t += 0.55) P.push([t, Math.sin(t * 7.3) * 0.75 + Math.sin(t * 2.1) * 0.2]);
  return P;
})();
const VIDS = [
  { t: "BORING", at: T5.boring1 },
  { t: "ANNOYING", at: T5.annoying },
  { t: "HILARIOUS!", at: T5.hilarious },
  { t: "BORING", at: T5.boring2 },
];
export const Living: React.FC<{ readonly now: number }> = ({ now }) => {
  const phoneDown = now > T5.putDown + 0.3 && now < T5.why;
  const graphO = ease(now, D2.to, D2.to + 0.4) * (1 - ease(now, T5.book - 0.4, T5.book));
  const itch = now > T5.skin && now < T5.book + 0.6 ? 1 : 0;
  const slowP = [box(now, T5.book + 0.2), box(now, T5.walkQ), box(now, T5.talk)];
  const slowO = 1 - ease(now, T5.stanford - 0.6, T5.stanford - 0.2);
  const lembke = box(now, T5.lembke - 0.2);
  const hostO = ease(now, T5.understand - 0.4, T5.understand);
  const vid = [...VIDS].reverse().find((v) => now >= v.at - 0.1 && now < T5.never);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-living">
        <LivingBack />
        <FlowPic n={16} now={now} at={D2.to} shape={{ kind: "rect", x: LIV.frame.x, y: LIV.frame.y, w: LIV.frame.w, h: LIV.frame.h, rx: 12 }} />
        <Ethan
          x={LIV.ethanX}
          y={ETHAN_Y}
          scale={CAST_S}
          facing={1}
          sitting
          expression={now > T5.hilarious && now < T5.boring2 ? "grin" : now > T5.normal && now < T5.why ? "happy" : now > T5.skin ? "worried" : "neutral"}
          sweat={itch ? 1 : 0}
          hold={phoneDown ? undefined : <Phone x={0} y={0} s={1} glow={1} />}
          rightArm={phoneDown ? -50 : undefined}
          leftArm={phoneDown ? 20 : undefined}
        />
        <SofaFront />
        {phoneDown && (
          <L kind="props">
            <Phone x={LIV.table.x + 12} y={FEET - 184} s={1.0} rot={90} down glow={0} />
          </L>
        )}
        {itch > 0 && (
          <L kind="overlay">
            <g fill="none" stroke="#e63946" strokeWidth={5} strokeLinecap="round">
              {[0, 1, 2].map((i) => {
                const y = HOLD.y - 40 - i * 40 - ((now * 50) % 40);
                return <path key={i} d={`M ${LIV.ethanX - 150} ${y} q 12 -14 24 0 q 12 14 24 0 q 12 -14 24 0`} />;
              })}
            </g>
          </L>
        )}
        {/* swipe arrows on each "Swipe." */}
        {[T5.swipeA, T5.swipeB, T5.swipeC].map((t) =>
          now > t && now < t + 0.8 ? (
            <L kind="overlay" key={t}>
              <path transform={`translate(${HOLD.x + 90} ${HOLD.y - 40 - (now - t) * 120})`} d="M 0 -30 L -20 -6 L -7 -6 L -7 26 L 7 26 L 7 -6 L 20 -6 Z" fill="#ffffff" stroke={INK} strokeWidth={2.4} opacity={1 - (now - t) / 0.8} />
            </L>
          ) : null,
        )}
        {vid && (
          <L kind="overlay">
            <g transform={`translate(${LIV.ethanX + 230} ${HOLD.y - 150})`}>
              <rect x={-130} y={-40} width={260} height={70} rx={16} fill={vid.t === "HILARIOUS!" ? "#fff2a8" : "#ffffff"} stroke={INK} strokeWidth={2.4} />
              <T x={0} y={8} t={vid.t} size={34} c={vid.t === "HILARIOUS!" ? PAL.coral : PAL.navy} />
            </g>
          </L>
        )}
        <DopaGraph now={now} pts={GRAPH} t0={T5.swipes} t1={T5.notRelax} o={graphO} />
        {/* the slow, ordinary things */}
        {now > T5.book && slowO > 0.01 && (
          <L kind="props">
            <g opacity={slowO}>
              <T x={LIV.board.x + LIV.board.w / 2} y={LIV.board.y + 80} t="AFTER A WEEK OF SCROLLING" size={40} c={PAL.navy} />
              <SlowIcons x={LIV.board.x + LIV.board.w / 2} y={LIV.board.y + 260} p={slowP} grey={now > T5.lifeless ? 1 : 0} />
              <T x={LIV.board.x + LIV.board.w / 2} y={LIV.board.y + 450} t="SLOW · LIFELESS" size={44} c={PAL.coral} o={ease(now, T5.lifeless, T5.lifeless + 0.3)} />
            </g>
          </L>
        )}
        {lembke > 0.01 && <Framed item={ARCHIVE.lembke} x={LIV.board.x + 230} y={LIV.board.y + 240} w={300} h={338} p={lembke} t={(now - T5.lembke) / 6} label="DR. ANNA LEMBKE (REAL)" />}
        {now > T5.lembke && <BookCover x={LIV.board.x + 560} y={LIV.board.y + 250} p={box(now, T5.nation - 0.2)} />}
        {hostO > 0.01 && <HostLive now={now} x={LIV.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="NOT RELAXING" p={box(now, T5.notRelax, T5.lever - 0.1)} size={42} strike={false} />
        <Pill x={960} y={1000} t="PULLING A LEVER · 2,000 / HOUR" p={box(now, T5.lever, T5.ended - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="PHONE DOWN · 10 MIN · NORMAL?" p={box(now, T5.tenMin, T5.why - 0.1)} size={40} />
        <Pill x={960} y={1000} t="SO WHY DOESN'T THAT HAPPEN?" p={box(now, T5.why, T5.book - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="STANFORD PSYCHIATRIST" p={box(now, T5.stanford, T5.nation - 0.2)} size={40} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const phonePortal = gateRect([[0, 1, 960, 540]], D1.from, 1920, PH.x - PH.w / 2, PH.y - PH.h / 2, PH.w, PH.h, 16);
const reelPortal = gateCircle([[0, 1, 960, 540]], D2.from, 1920, SLOT_SCREEN.x + 240, SLOT_SCREEN.y + SLOT_SCREEN.h / 2, 60);

export const ACT5_SCENES = [
  mkScene("rd-rpe5", a0, D1.from, RpePhone),
  crossScene("rd-dive-phone5", D1.from, D1.to, { outer: RpePhone, inner: Skinner, portal: phonePortal }),
  mkScene("rd-skinner", D1.to, D2.from, Skinner),
  crossScene("rd-dive-reel", D2.from, D2.to, { outer: Skinner, inner: Living, portal: reelPortal, innerBg: "#f6c2a8" }),
  mkScene("rd-living", D2.to, ACT5_END, Living),
];

export const ACT5_SFX: SfxCue[] = [
  cue(T5.device + 0.2, "notification", 0.6),
  cue(D1.from + 0.05, "whoosh"),
  cue(T5.y1957 + 0.3, "camera-shutter", 0.6),
  cue(T5.pellet, "pop-small"),
  cue(T5.full + 0.1, "pop"),
  cue(T5.predictable, "ding", 0.6),
  cue(T5.variable - 0.2, "click"),
  cue(T5.nothing + 0.1, "pop-small"),
  cue(T5.crumb + 0.1, "pop-small"),
  cue(T5.jackpot + 0.1, "sparkle-twinkle", 0.6),
  cue(T5.haywire, "neuron-zap", 0.45),
  cue(T5.feed - 0.2, "whoosh-soft"),
  cue(T5.refresh, "pop"),
  cue(T5.shortForm, "pop"),
  cue(T5.slotMachine, "clink", 0.6),
  cue(D2.from + 0.05, "whoosh"),
  cue(T5.dips, "pop-small"),
  cue(T5.swipeA, "swipe"),
  cue(T5.lower, "pop-small"),
  cue(T5.swipeB, "swipe"),
  cue(T5.rockets, "sparkle-twinkle", 0.6),
  cue(T5.swipeC, "swipe"),
  cue(T5.boring2, "pop-small"),
  cue(T5.notRelax, "marker"),
  cue(T5.lever, "clank", 0.5),
  cue(T5.putDown + 0.3, "click"),
  cue(T5.normal, "ding", 0.6),
  cue(T5.why, "pop"),
  cue(T5.skin, "squeak", 0.45),
  cue(T5.book + 0.2, "pop-small"),
  cue(T5.walkQ, "pop-small"),
  cue(T5.talk, "pop-small"),
  cue(T5.lifeless, "power-down", 0.45),
  cue(T5.lembke - 0.2, "camera-shutter", 0.6),
  cue(T5.nation - 0.2, "pop"),
];
