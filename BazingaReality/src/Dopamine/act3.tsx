// Story 17.1 · ACT 3 = PART 3 ("Fast forward to the late nineteen eighties…" → "…Open the fridge again.")
// Claude, 2026-12-20. Part 2 ends in the 1954 lab; this part opens on that frame (the first scene dives from it).
//  A  1954 LAB → DIVE into the wall clock (time travel) →
//  B  MICHIGAN, 1990s — Berridge (name tag only: no free photo); the whiteboard WANTING | LIKING; Flow s9 cookie;
//     hedonic hotspots · OPIOIDS + ENDOCANNABINOIDS; Flow s10 baby; RELAXED LIPS · TONGUE · SATISFIED ✓;
//     DOPAMINE ✗ under LIKING; the frame turns to Flow s11 → DIVE into it →
//  C  THE CAGE — zero dopamine: WANTING 0, the mouse doesn't walk to the food (INCHES AWAY), sugar water → bliss face,
//     LIKING still full; "Berridge flipped the experiment" → lever appears, Flow s12, WANTING max, the mouse races
//     food ↔ lever, LIKING unchanged → DIVE into the WANTING dial →
//  D  BEDROOM 11:45 — NOT HAPPINESS · CRAVING · ANTICIPATION · PURSUIT; the brain in the cloud whispers the four lines.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CLOUD, EthanInBed, FRAME_SHAPE, HEAD } from "./act1";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Brain, HOST_S, INK, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BedroomBack, Blanket, FEET } from "./lib/sets1";
import { Rat } from "./lib/sets2";
import { CAGE, CageBack, Dropper, HotspotBrain, MICH, MichBack } from "./lib/sets3";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";
import { ACT2_END, Lab } from "./act2";

const a0 = ACT2_END;
export const T3 = {
  fast: at("Fast forward to the late", a0),
  berridge: at("Kent Berridge", a0),
  separated: at("separated two things", a0),
  wanting: at("wanting and liking", a0),
  liking: at("liking", at("wanting and liking", a0) + 0.3),
  eat: at("When you eat something delicious", a0),
  cookie: at("warm chocolate chip cookie", a0),
  pleasure: at("actual pleasure response", a0),
  hotspots: at("tiny hedonic hotspots", a0),
  opioids: at("natural opioids", a0),
  measure: at("You can actually measure", a0),
  babies: at("both babies and lab animals", a0),
  lips: at("relaxed lips", a0),
  tongue: at("rhythmic tongue protrusions", a0),
  satisfied: at("a visible look of satisfaction", a0),
  notCreate: at("Dopamine does not create that feeling", a0),
  researchers: at("When researchers", a0),
  zero: at("virtually zero dopamine", a0),
  shocking: at("something shocking happened", a0),
  food: at("If you put food across the cage", a0),
  notWalk: at("would not walk over to get it", a0),
  starve: at("They would literally starve", a0),
  inches: at("inches away from a pile of food", a0),
  offline: at("system was completely offline", a0),
  sugar: at("drop of sugar water", a0),
  lit: at("their faces lit up", a0),
  enjoyed: at("They still enjoyed the taste", a0),
  zeroMot: at("They just had zero motivation", a0),
  flipped: at("Then Berridge flipped the experiment", a0),
  spiked: at("artificially spiked dopamine", a0),
  frantic: at("frantically chased food", a0),
  levers: at("pressed levers", a0),
  faces: at("yet their facial expressions", a0),
  zeroInc: at("zero increase in actual enjoyment", a0),
  someCases: at("In some cases", a0),
  think: at("Think about what that means for Ethan", a0),
  notHappy: at("Dopamine is not the molecule of happiness", a0),
  craving: at("molecule of craving", a0),
  voice: at("It is the chemical voice", a0),
  dontStop: at("Don't stop yet", a0),
  nextSwipe: at("The next swipe might be the good one", a0),
  inbox: at("Check the inbox again", a0),
  fridge: at("Open the fridge again", a0),
};
export const ACT3_END = mid("Open the fridge again", "That is why you can scroll", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = { from: a0, to: a0 + 0.95 }; // dive into the 1954 wall clock
const D2 = { from: T3.researchers - 0.5, to: T3.researchers + 0.4 }; // dive into the frame (Flow s11)
const D3 = { from: T3.think - 0.45, to: T3.think + 0.45 }; // dive into the WANTING dial

// ================================================================== B · MICHIGAN
const MICH_FRAME = { kind: "rect" as const, x: MICH.frame.x, y: MICH.frame.y, w: MICH.frame.w, h: MICH.frame.h, rx: 12 };
const BB = MICH.board;
const ROWS = [
  { t: "RELAXED LIPS", at: T3.lips },
  { t: "TONGUE OUT", at: T3.tongue },
  { t: "SATISFIED", at: T3.satisfied },
];
const Mich: React.FC<{ readonly now: number }> = ({ now }) => {
  const cookie = ease(now, T3.cookie - 0.4, T3.cookie);
  const baby = ease(now, T3.measure, T3.measure + 0.4);
  const s11 = ease(now, T3.notCreate + 1.0, T3.notCreate + 1.4);
  const heads = ease(now, T3.separated + 0.4, T3.separated + 0.8);
  const hostO = ease(now, D1.to, D1.to + 0.4);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-mich">
        <MichBack heads={heads} />
        {/* the wall frame: cookie → baby → the zero-dopamine mouse */}
        <g opacity={cookie * (1 - baby)}>
          <FlowPic n={9} now={now} at={-100} shape={MICH_FRAME} clip={false} />
        </g>
        <g opacity={baby * (1 - s11)}>
          <FlowPic n={10} now={now} at={-100} shape={MICH_FRAME} clip={false} />
        </g>
        <g opacity={s11}>
          <FlowPic n={11} now={now} at={-100} shape={MICH_FRAME} clip={false} />
        </g>
        {cookie < 0.01 && (
          <L kind="props">
            <rect x={MICH.frame.x - MICH.frame.w / 2 - 14} y={MICH.frame.y - MICH.frame.h / 2 - 14} width={MICH.frame.w + 28} height={MICH.frame.h + 28} rx={22} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
            <T x={MICH.frame.x} y={MICH.frame.y + 22} t="1990s" size={72} c={PAL.navy} />
          </L>
        )}
        {/* before the columns: what were the animals actually feeling? */}
        {now < T3.separated + 0.5 && (
          <L kind="props">
            <g opacity={ease(now, T3.fast + 1.5, T3.fast + 1.9) * (1 - ease(now, T3.separated + 0.1, T3.separated + 0.5))}>
              <T x={BB.x + BB.w / 2} y={BB.y + 110} t="WHAT WERE THE ANIMALS" size={50} c={PAL.navy} />
              <T x={BB.x + BB.w / 2} y={BB.y + 172} t="ACTUALLY FEELING?" size={50} c={PAL.coral} />
              <Rat x={BB.x + BB.w / 2 - 20} y={BB.y + 440} s={1.3} />
              <T x={BB.x + BB.w / 2 + 170} y={BB.y + 330} t="?" size={110} c={PAL.blue} />
            </g>
          </L>
        )}
        {/* WANTING column: the drive to get it */}
        <L kind="props">
          <g opacity={ease(now, T3.wanting, T3.wanting + 0.4)}>
            <g transform={`translate(${MICH.colW} ${BB.y + 260})`} fill="none" stroke={PAL.blue} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">
              <path d="M -110 0 L 90 0 M 40 -50 L 100 0 L 40 50" />
            </g>
            <T x={MICH.colW} y={BB.y + 380} t="THE DRIVE" size={44} c={PAL.navy} />
            <T x={MICH.colW} y={BB.y + 430} t="TO GET IT" size={44} c={PAL.navy} />
          </g>
          {/* LIKING column: the pleasure itself */}
          <g opacity={ease(now, T3.liking, T3.liking + 0.4)}>
            {now < T3.lips - 0.2 ? (
              <g>
                <HotspotBrain x={MICH.colL} y={BB.y + 250} glow={ease(now, T3.hotspots, T3.hotspots + 0.5)} s={1.1} />
                <T x={MICH.colL} y={BB.y + 400} t={now > T3.hotspots ? "HEDONIC HOTSPOTS" : "THE PLEASURE"} size={38} c={PAL.navy} />
                <T x={MICH.colL} y={BB.y + 450} t="OPIOIDS + ENDOCANNABINOIDS" size={31} c={PAL.coral} o={ease(now, T3.opioids, T3.opioids + 0.3)} />
              </g>
            ) : (
              ROWS.map((r, i) => {
                const k = ease(now, r.at, r.at + 0.3);
                return (
                  <g key={r.t} opacity={k}>
                    <T x={MICH.colL - 40} y={BB.y + 210 + i * 80} t={r.t} size={38} c={PAL.navy} />
                    <Mark x={MICH.colL + 160} y={BB.y + 198 + i * 80} kind="tick" r={24} />
                  </g>
                );
              })
            )}
            {now > T3.notCreate - 0.1 && (
              <g opacity={ease(now, T3.notCreate - 0.1, T3.notCreate + 0.3)}>
                <rect x={MICH.colL - 180} y={BB.y + 440} width={360} height={70} rx={16} fill="#ffe1dc" stroke={INK} strokeWidth={2.4} />
                <T x={MICH.colL - 20} y={BB.y + 488} t="DOPAMINE" size={40} c="#b23a2a" />
                <Mark x={MICH.colL + 130} y={BB.y + 474} kind="cross" r={24} />
              </g>
            )}
          </g>
        </L>
        <Toon x={MICH.berridgeX} y={FEET} scale={1.6} body="shirt" labcoat color="#7a9fc7" trousers="#3d405b" hair="short" hairColor="#5a4636" glasses beard headShape="oval" facing={-1} expression="happy" />
        {now > T3.berridge - 0.1 && now < T3.cookie && <NameTag x={MICH.berridgeX} y={318} name="BERRIDGE" sub="MICHIGAN" />}
        {hostO > 0.01 && <HostLive now={now} x={MICH.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
      </SafeShot>
      <Screen>
        <DayChip t="LATE 1980s–1990s" p={box(now, D1.to - 0.1, T3.separated)} />
        <Pill x={960} y={1000} t="A WARM CHOCOLATE CHIP COOKIE" p={box(now, T3.cookie, T3.pleasure)} size={40} />
        <Pill x={960} y={1000} t="BABIES + LAB ANIMALS" p={box(now, T3.babies, T3.lips - 0.1)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== C · THE CAGE
const CAGE_FRAME = { kind: "rect" as const, x: CAGE.frame.x, y: CAGE.frame.y, w: CAGE.frame.w, h: CAGE.frame.h, rx: 12 };
const FLIP = { from: T3.flipped - 0.1, to: T3.flipped + 0.5 };
/** The mouse x: sits at home (zero dopamine); after the flip it races food ↔ lever. */
const mouseX = (now: number) => {
  if (now < T3.frantic - 0.3) return CAGE.mouseHome;
  const k = (now - (T3.frantic - 0.3)) * 0.9;
  const ph = k % 2 < 1 ? k % 1 : 1 - (k % 1);
  return lerp(CAGE.mouseHome + 200, CAGE.food - 120, ph * ph * (3 - 2 * ph));
};
const Cage: React.FC<{ readonly now: number }> = ({ now }) => {
  const after = ease(now, FLIP.from, FLIP.to);
  const gw = now < FLIP.from ? 0.05 : lerp(0.05, 0.98, ease(now, T3.spiked, T3.spiked + 0.8));
  const gl = 0.6 + 0.03 * Math.sin(now * 2);
  const drop = clamp01((now - (T3.sugar + 0.4)) / 0.5);
  const bliss = now > T3.lit - 0.1 && now < T3.zeroMot + 0.4 ? 1 : 0;
  const moving = now > T3.frantic - 0.3;
  const dir = moving && Math.floor((now - (T3.frantic - 0.3)) * 0.9) % 2 === 1 ? -1 : 1;
  const flipRot = now > FLIP.from && now < FLIP.to ? Math.sin(((now - FLIP.from) / (FLIP.to - FLIP.from)) * Math.PI) * 8 : 0;
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-cage">
        <g transform={`rotate(${flipRot} 840 650)`}>
          <CageBack gw={gw} gl={gl} lever={after} food={1} />
          <g opacity={1 - after}>
            <FlowPic n={11} now={now} at={-100} shape={CAGE_FRAME} clip={false} />
          </g>
          <g opacity={after}>
            <FlowPic n={12} now={now} at={FLIP.to} shape={CAGE_FRAME} />
          </g>
          {/* "would not walk over": a dotted path with ✗ */}
          {now > T3.notWalk && now < T3.sugar && (
            <L kind="overlay">
              <path d={`M ${CAGE.mouseHome + 120} ${CAGE.floor - 30} L ${CAGE.food - 70} ${CAGE.floor - 30}`} stroke={PAL.navy} strokeWidth={6} strokeDasharray="6 22" strokeLinecap="round" opacity={ease(now, T3.notWalk, T3.notWalk + 0.4)} />
              {now > T3.notWalk + 0.6 && <Mark x={(CAGE.mouseHome + CAGE.food) / 2} y={CAGE.floor - 80} kind="cross" r={34 * Math.min(1, pop(now, T3.notWalk + 0.6))} />}
            </L>
          )}
          <Rat x={mouseX(now)} y={CAGE.floor} s={0.85} facing={dir as 1 | -1} bliss={bliss} rear={moving && mouseX(now) > CAGE.food - 160 ? 0.6 : 0} />
          <Dropper x={CAGE.mouseHome + 85} y={CAGE.floor - 70} p={box(now, T3.sugar, T3.enjoyed)} drop={drop} />
          {bliss > 0 && (
            <L kind="overlay">
              {[0, 1].map((i) => (
                <path key={i} d={`M ${CAGE.mouseHome + 40 + i * 70} ${CAGE.floor - 170 - i * 20} c -14 -16 -34 -4 -20 14 l 20 18 l 20 -18 c 14 -18 -6 -30 -20 -14 Z`} fill="#ff6f91" stroke={INK} strokeWidth={2} opacity={ease(now, T3.lit, T3.lit + 0.4)} />
              ))}
            </L>
          )}
        </g>
      </SafeShot>
      <Screen>
        <DayChip t="ZERO DOPAMINE" p={box(now, D2.to - 0.1, FLIP.from)} />
        <DayChip t="SPIKED DOPAMINE" p={box(now, T3.spiked)} />
        <Pill x={960} y={1000} t="INCHES AWAY" p={box(now, T3.inches, T3.offline - 0.1)} size={42} />
        <Pill x={960} y={1000} t="WANTING: OFFLINE" p={box(now, T3.offline, T3.sugar - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="LIKING: STILL ON" p={box(now, T3.enjoyed, T3.flipped - 0.2)} size={42} />
        <Pill x={960} y={1000} t="MORE WANTING · NO MORE LIKING" p={box(now, T3.zeroInc - 0.3, D3.from)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== D · BEDROOM 11:45
const LINES = [
  { at: T3.dontStop, t: ["DON'T STOP YET."] },
  { at: T3.nextSwipe, t: ["THE NEXT SWIPE MIGHT", "BE THE GOOD ONE."] },
  { at: T3.inbox, t: ["CHECK THE", "INBOX AGAIN."] },
  { at: T3.fridge, t: ["OPEN THE", "FRIDGE AGAIN."] },
];
export const Bed3: React.FC<{ readonly now: number }> = ({ now }) => {
  const cur = [...LINES].reverse().find((l) => now >= l.at - 0.1);
  const cloudP = box(now, T3.voice - 0.1);
  return (
    <>
      <SafeShot now={now} keys={[[0, 1, 960, 540]]} worldW={1920} shot="rd-bed3">
        <BedroomBack clock="11:45" />
        <FlowPic n={1} now={now} at={-100} shape={FRAME_SHAPE} clip={false} />
        <EthanInBed now={now} second={false} />
        <Blanket />
        <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={cloudP} from={{ x: HEAD.x + 30, y: HEAD.y - 80 }}>
          <Brain x={CLOUD.x} y={CLOUD.y + 100} scale={0.62} mood="happy" />
        </Cloud>
        {cur && <Speech x={1280} y={640} lines={cur.t} tx={CLOUD.x + 150} ty={CLOUD.y + 80} p={box(now, cur.at - 0.1)} size={40} />}
      </SafeShot>
      <Screen>
        <DayChip t="11:45 PM" p={box(now, D3.to - 0.1, T3.voice)} />
        <Pill x={960} y={1000} t="NOT HAPPINESS" p={box(now, T3.notHappy + 0.1, T3.craving - 0.1)} size={42} strike={now > T3.notHappy + 1.2} />
        <Pill x={960} y={1000} t="CRAVING · ANTICIPATION · PURSUIT" p={box(now, T3.craving, T3.voice - 0.1)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const clockPortal = gateCircle([[0, 1, 960, 540]], D1.from, 1920, 200, 200, 70);
const framePortal = gateRect([[0, 1, 960, 540]], D2.from, 1920, MICH.frame.x - MICH.frame.w / 2, MICH.frame.y - MICH.frame.h / 2, MICH.frame.w, MICH.frame.h, 12);
const dialPortal = gateCircle([[0, 1, 960, 540]], D3.from, 1920, CAGE.gW.x, CAGE.gW.y, 100);

export const ACT3_SCENES = [
  crossScene("rd-dive-clock", D1.from, D1.to, { outer: Lab, inner: Mich, portal: clockPortal, innerBg: "#cfe8f7" }),
  mkScene("rd-mich", D1.to, D2.from, Mich),
  crossScene("rd-dive-s11", D2.from, D2.to, { outer: Mich, inner: Cage, portal: framePortal }),
  mkScene("rd-cage", D2.to, D3.from, Cage),
  crossScene("rd-dive-dial", D3.from, D3.to, { outer: Cage, inner: Bed3, portal: dialPortal, innerBg: "#7378cc" }),
  mkScene("rd-bed3", D3.to, ACT3_END, Bed3),
];

export const ACT3_SFX: SfxCue[] = [
  cue(D1.from + 0.05, "whoosh"),
  cue(T3.berridge, "pop-small"),
  cue(T3.separated + 0.4, "marker"),
  cue(T3.wanting, "pop"),
  cue(T3.liking, "pop"),
  cue(T3.cookie - 0.4, "camera-shutter", 0.6),
  cue(T3.hotspots, "sparkle-twinkle", 0.6),
  cue(T3.opioids, "marker"),
  cue(T3.measure, "camera-shutter", 0.6),
  cue(T3.lips, "click"),
  cue(T3.tongue, "click"),
  cue(T3.satisfied, "click"),
  cue(T3.notCreate - 0.1, "slam", 0.5),
  cue(D2.from + 0.05, "whoosh-soft"),
  cue(T3.notWalk, "marker"),
  cue(T3.notWalk + 0.6, "pop-small"),
  cue(T3.inches, "pop-small"),
  cue(T3.offline, "power-down", 0.5),
  cue(T3.sugar + 0.4, "drip", 0.6),
  cue(T3.lit, "sparkle-twinkle", 0.6),
  cue(T3.flipped - 0.1, "boing", 0.6),
  cue(T3.spiked, "neuron-zap", 0.5),
  cue(T3.frantic, "footsteps", 0.5),
  cue(T3.levers, "click"),
  cue(T3.zeroInc - 0.3, "pop"),
  cue(D3.from + 0.05, "whoosh"),
  cue(T3.notHappy + 0.1, "pop-small"),
  cue(T3.notHappy + 1.2, "marker"),
  cue(T3.craving, "pop"),
  cue(T3.voice - 0.1, "pop"),
  cue(T3.dontStop, "notification", 0.6),
  cue(T3.nextSwipe, "swipe"),
  cue(T3.inbox, "notification", 0.6),
  cue(T3.fridge, "pop-small"),
];
