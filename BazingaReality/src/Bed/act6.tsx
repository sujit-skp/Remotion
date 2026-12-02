// Story 16 · ACT 6 = PART 6 ("In a showroom…" → "…an eighteen-hour marathon.") — Claude, 2026-12-02.
//  A  SHOWROOM (continues Part 5's pillow-top tower: DIVE into it): a plush showroom bed, Theo sinks in blissfully, 90-second
//     stopwatch, Flow s23 on the store wall · zoom out-in hop → the same bed at night: 7 HOURS, unconscious gravity →
//     DIVE into the mattress →
//  B  MECHANICS wall (host): WEIGHT station — pelvis + upper ribcage carry nearly half the mass (kettlebells), waist + legs
//     light (feathers) · hop → HAMMOCK station — soft foam: hips plunge, waist + legs float (Flow s24) → THE HAMMOCK EFFECT ·
//     hop → POSITIONS station: back (flexion) · stomach (hyperextension) · side (a drooping bridge) · hop → NIGHT station:
//     chair slouch (40 min, muscles burn → straighten) · muscle tone off in REM · ligaments, capsules, discs take the
//     7-hour hang · THE THICK PILLOW → DIVE into it →
//  C  PILLOW world (host): commuters, heads jutting forward over phones (Flow s25), front neck short / upper back tight ·
//     slide → bed: a 4-inch pillow, chin tucked, the same curve as the desk (Flow s26) → AN 18-HOUR MARATHON.
//     Part 7 continues on this bed shot ("And here is the sneakiest twist…").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, HIST_KEYS, HistBody } from "./act5";
import { Pill } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, Lying, O, PAL, Theo } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { ERA, HIST_W } from "./lib/sets5";
import {
  CapsuleBody,
  Commuter,
  FatPillow,
  Feather,
  Hammock,
  MECH,
  MECH_W,
  MechWorld,
  MuscleSwitch,
  PIL,
  PIL_W,
  PLUSH,
  POS_CARDS,
  PillowWorld,
  PlushBed,
  PosCard,
  SHOW,
  SHOW_W,
  ShowroomWorld,
  SlouchChair,
  SoftMattress,
  Timer,
  Weight,
  bodyPts,
} from "./lib/sets6";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT5_END;
export const T6 = {
  showroom: at("In a showroom", a0),
  plush: at("sinking into a plush cloud", a0),
  ninety: at("for ninety seconds", a0),
  heavenly: at("feels heavenly", a0),
  bright: at("in a bright store", a0),
  seven: at("seven hours of unconscious gravity", a0),
  gravity: at("unconscious gravity", a0),
  mech: at("Here is the mechanical trap", a0),
  soft: at("overly soft or aging mattress", a0),
  evenly: at("isnt distributed evenly", a0),
  half: at("Nearly half your mass", a0),
  zones: at("two dense zones", a0),
  pelvis: at("your pelvis and upper ribcage", a0),
  ribcage: at("upper ribcage", a0),
  waist: at("Your waist and legs are far lighter", a0),
  sink: at("Sink into soft foam", a0),
  springs: at("sagging springs", a0),
  plunge: at("heavy hips plunge deepest", a0),
  float: at("legs float higher", a0),
  biomech: at("Biomechanists call this", a0),
  hammock: at("the hammock effect", a0),
  back: at("Lie on your back", a0),
  drops: at("pelvis drops two or three inches", a0),
  curve: at("loses its gentle inward curve", a0),
  flexion: at("sustained flexion", a0),
  stomach: at("Lie on your stomach", a0),
  hipsSink: at("your hips sink while your chest", a0),
  propped: at("chest stays propped up", a0),
  facet: at("lumbar facet joints", a0),
  hyper: at("into hyperextension", a0),
  side: at("Lie on your side", a0),
  pit: at("drops into a pit", a0),
  bridge: at("like a drooping bridge", a0),
  slouch: at("Slouch sideways in a chair", a0),
  forty: at("for forty minutes", a0),
  burn: at("your muscles burn", a0),
  straighten: at("straighten up", a0),
  night: at("At night muscle tone drops", a0),
  rem: at("during rem sleep", a0),
  brainstem: at("brainstem shuts off", a0),
  dreams: at("act out dreams", a0),
  bracing: at("Without muscular bracing", a0),
  ligaments: at("passive ligaments", a0),
  capsules: at("joint capsules", a0),
  discs: at("and discs absorb", a0),
  hang: at("seven hour hang", a0),
  second: at("the second half of the trap", a0),
  pillow: at("the thick pillow", a0),
  office: at("Look around any office or train", a0),
  juts: at("head juts forward", a0),
  fhp: at("forward head posture", a0),
  front: at("shortening front neck muscles", a0),
  upper: at("stretching the upper back tight", a0),
  climb: at("Then you climb into bed", a0),
  fourInch: at("four inch pillow", a0),
  chin: at("Your chin tucks", a0),
  same: at("exact same forward flexed", a0),
  desk: at("at your desk for ten hours", a0),
  neutral: at("Instead of neutral decompression", a0),
  tenHour: at("ten hour daytime slouch", a0),
  eighteen: at("eighteen hour marathon", a0),
};
export const ACT6_END = mid("eighteen hour marathon", "And here is the sneakiest twist", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const D_TOWER = { from: ACT5_END, to: ACT5_END + 1.0 };
const D_MAT = { from: T6.mech - 0.45, to: T6.mech + 0.55 };
const PILLOW_G = { x: MECH.night, y: 470, r: 150 };
const D_PIL = { from: T6.office - 0.5, to: T6.office + 0.5 };
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));

// ================================================================== A · SHOWROOM | the same bed at night
const SHOW_KEYS: readonly CamKey[] = [
  [D_TOWER.to, 1.1, SHOW.store, 520],
  [T6.bright - 0.2, 1.1, SHOW.store, 520],
  [T6.bright + 0.5, 1.0, (SHOW.store + SHOW.night) / 2, 540],
  [T6.bright + 1.2, 1.1, SHOW.night, 520],
  [D_MAT.from - 0.7, 1.1, SHOW.night, 520],
  [D_MAT.from - 0.1, 1.6, SHOW.night, PLUSH.top + 10],
  [D_MAT.from, 1.6, SHOW.night, PLUSH.top + 10],
];
const ShowBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s23 = FLOW.s23;
  const sinkStore = 26 * ease(now, T6.plush, T6.plush + 0.8);
  const sinkNight = 26 + 34 * ease(now, T6.gravity, T6.gravity + 1.0);
  const sec = clamp01((now - T6.ninety) / 5);
  return (
    <SafeShot now={now} keys={SHOW_KEYS} worldW={SHOW_W} shot="bd-show6">
      <ShowroomWorld night={1}>
        {/* store: Theo sinks into the plush bed */}
        <PlushBed x={SHOW.store} sink={sinkStore} />
        <Lying x={SHOW.store + 40} floor={PLUSH.top - 40 + sinkStore * 0.8} scale={CAST_S} head={-1}>
          {(p) => <Theo x={p.x} y={p.y} scale={p.scale} expression={now > T6.heavenly - 0.3 ? "blissful" : "happy"} />}
        </Lying>
        {s23 && now > T6.showroom + 0.6 && <MaskedClip now={now} at={T6.showroom + 0.6} src={s23} p={pop(now, T6.showroom + 0.6)} shape={{ kind: "rect", x: SHOW.store - 600, y: 430, w: 360, h: 203, rx: 12 }} rim={PAL.paper} />}
        <Timer x={SHOW.store + 600} y={420} p={pop(now, T6.ninety)} t="90 SECONDS" hand={sec} />
        <T x={SHOW.store + 600} y={650} t={now > T6.heavenly ? "HEAVENLY" : ""} size={40} c="#c2185b" />
        {/* night: the same bed, 7 hours of gravity */}
        <PlushBed x={SHOW.night} sink={sinkNight} />
        <Lying x={SHOW.night + 40} floor={PLUSH.top - 40 + sinkNight * 0.8} scale={CAST_S} head={-1}>
          {(p) => <Theo x={p.x} y={p.y} scale={p.scale} pj expression="asleep" />}
        </Lying>
        <Timer x={SHOW.night - 600} y={420} p={pop(now, T6.seven)} t="7 HOURS" hand={clamp01((now - T6.seven) / 3) * 7} c="#e3e7ff" />
        {now > T6.gravity && (
          <g opacity={ease(now, T6.gravity, T6.gravity + 0.4)} {...O} strokeWidth={3}>
            <path d={`M ${SHOW.night + 130} 230 L ${SHOW.night + 130} 400`} stroke="#7b3fa0" strokeWidth={14} strokeLinecap="round" />
            <path d={`M ${SHOW.night + 96} 370 L ${SHOW.night + 130} 420 L ${SHOW.night + 164} 370`} stroke="#7b3fa0" strokeWidth={14} fill="none" strokeLinecap="round" />
            <T x={SHOW.night + 130} y={200} t="GRAVITY" size={40} c="#7b3fa0" />
          </g>
        )}
      </ShowroomWorld>
    </SafeShot>
  );
};
const ShowScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <ShowBody now={now} />
    <Pill x={960} y={1000} t="90 SECONDS ≠ 7 HOURS" p={box(now, T6.seven, D_MAT.from - 0.5)} fill="#fff1d6" />
  </>
);

// ================================================================== B · MECHANICS wall
const MECH_KEYS: readonly CamKey[] = [
  [D_MAT.to, 1.1, MECH.weight, 520],
  [T6.sink - 0.4, 1.1, MECH.weight, 520],
  [T6.sink + 0.2, 1.0, (MECH.weight + MECH.hammock) / 2, 540],
  [T6.sink + 0.9, 1.1, MECH.hammock, 520],
  [T6.back - 0.5, 1.1, MECH.hammock, 520],
  [T6.back + 0.1, 1.0, (MECH.hammock + MECH.pos) / 2, 540],
  [T6.back + 0.8, 1.0, MECH.pos, 540],
  [T6.slouch - 0.4, 1.0, MECH.pos, 540],
  [T6.slouch + 0.2, 1.0, (MECH.pos + MECH.night) / 2, 540],
  [T6.slouch + 0.9, 1.1, MECH.night, 520],
  [D_PIL.from - 0.7, 1.1, MECH.night, 520],
  [D_PIL.from - 0.1, 1.5, PILLOW_G.x, PILLOW_G.y + 20],
  [D_PIL.from, 1.5, PILLOW_G.x, PILLOW_G.y + 20],
];
const SIDE_PTS = (k: number) =>
  [
    [-250, -58],
    [-130, -60 + 10 * k],
    [-10, -52 + 46 * k],
    [90, -54 + 40 * k],
    [290, -60],
    [470, -48],
  ] as const;
const MechBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s24 = FLOW.s24;
  // weight station
  const wx = MECH.weight - 60;
  const ws = 1.25;
  const heavy = ease(now, T6.pelvis, T6.pelvis + 0.5);
  // hammock station
  const dip = 90 * ease(now, T6.plunge - 0.2, T6.plunge + 0.8);
  const hx = MECH.hammock - 60;
  // positions station: the active card (others dim)
  const act = now < T6.stomach ? 0 : now < T6.side ? 1 : 2;
  const dim = (i: number) => (now < T6.back ? 1 : i === act ? 1 : 0.35);
  const backK = ease(now, T6.drops, T6.drops + 0.8);
  const stomK = ease(now, T6.hipsSink, T6.hipsSink + 0.8);
  const sideK = ease(now, T6.pit, T6.pit + 0.8);
  // night station phases
  const ph1 = box(now, T6.slouch - 0.2, T6.second);
  const ph3 = box(now, T6.second + 0.35, 1e9); // after ph1 has faded (no two text sets on top of each other)
  const lean = now < T6.straighten ? -14 * ease(now, T6.slouch + 0.6, T6.slouch + 1.6) : -14 * (1 - ease(now, T6.straighten, T6.straighten + 0.5));
  const hostO =
    now < T6.sink
      ? HOST_IN(now, D_MAT.to - 0.2, T6.sink)
      : now < T6.back
        ? HOST_IN(now, T6.sink + 0.9, T6.back - 0.1)
        : now < T6.slouch
          ? 0
          : HOST_IN(now, T6.second + 0.6, D_PIL.from - 0.7);
  const hostX = now < T6.sink ? MECH.weight - 680 : now < T6.back ? MECH.hammock - 640 : MECH.night + 640;
  return (
    <SafeShot now={now} keys={MECH_KEYS} worldW={MECH_W} shot="bd-mech6">
      <MechWorld>
        {/* ---------------- WEIGHT */}
        <T x={MECH.weight} y={220} t="WHERE YOUR WEIGHT SITS" size={44} c={PAL.navy} />
        <rect x={MECH.weight - 600} y={600} width={1200} height={30} rx={10} fill="#c49d72" {...O} strokeWidth={2.6} />
        <CapsuleBody x={wx} y={600} s={ws} pts={bodyPts()} />
        <Weight x={wx - 130 * ws} y={360} p={pop(now, T6.pelvis + 0.5)} t="HEAVY" />
        <Weight x={wx + 90 * ws} y={360} p={pop(now, T6.pelvis)} t="HEAVY" />
        <Feather x={wx - 10 * ws} y={380} p={pop(now, T6.waist)} />
        <Feather x={wx + 380 * ws} y={400} p={pop(now, T6.waist + 0.4)} rot={20} />
        <T x={wx - 30} y={730} t={now > T6.pelvis ? "PELVIS + UPPER RIBCAGE" : ""} size={34} c="#e0601f" o={heavy} />
        <T x={wx + 520} y={730} t={now > T6.waist ? "WAIST + LEGS: LIGHTER" : ""} size={34} c={PAL.blue} />
        {/* ---------------- HAMMOCK */}
        <T x={MECH.hammock} y={220} t={now > T6.hammock ? "THE HAMMOCK EFFECT" : "SOFT FOAM · SAGGING SPRINGS"} size={44} c={now > T6.hammock ? "#7b3fa0" : PAL.navy} />
        <SoftMattress x={MECH.hammock} y={640} w={1100} h={140} dip={dip} dipX={hx + 90 * ws - MECH.hammock} />
        <CapsuleBody x={hx} y={640} s={ws} pts={bodyPts(dip / ws, 0, 0)} spine={ease(now, T6.float, T6.float + 0.4)} />
        {now > T6.float && <path d={`M ${hx - 250 * ws} ${640 - 58 * ws} L ${hx + 90 * ws} ${640 - 58 * ws}`} stroke={PAL.blue} strokeWidth={5} strokeDasharray="14 12" opacity={ease(now, T6.float, T6.float + 0.4)} />}
        <T x={hx + 90 * ws} y={470} t={now > T6.plunge ? "HIPS PLUNGE" : ""} size={34} c="#e0301e" />
        <T x={hx + 400 * ws} y={470} t={now > T6.float ? "LEGS FLOAT" : ""} size={34} c={PAL.blue} />
        {s24 && now > T6.sink - 0.2 && <MaskedClip now={now} at={T6.sink} src={s24} p={box(now, T6.sink - 0.2, T6.hammock - 0.3)} shape={{ kind: "rect", x: MECH.hammock - 520, y: 310, w: 280, h: 158, rx: 12 }} rim={PAL.paper} />}
        <Hammock x={MECH.hammock + 380} y={340} p={pop(now, T6.hammock)} />
        {/* ---------------- POSITIONS */}
        <g opacity={dim(0)}>
          <PosCard x={POS_CARDS.back} title="ON YOUR BACK" verdict="SUSTAINED FLEXION" p={pop(now, T6.back)} v={ease(now, T6.flexion, T6.flexion + 0.3)}>
            <SoftMattress x={POS_CARDS.back} y={560} w={480} h={90} dip={40 * backK} dipX={10} />
            <CapsuleBody x={POS_CARDS.back - 20} y={560} s={0.55} pts={bodyPts(70 * backK, 0, 0)} spine={ease(now, T6.curve, T6.curve + 0.4)} bad={ease(now, T6.flexion, T6.flexion + 0.3)} />
            <T x={POS_CARDS.back} y={400} t={now > T6.drops ? "PELVIS DROPS 2–3 IN" : ""} size={28} c={PAL.navy} />
          </PosCard>
        </g>
        <g opacity={dim(1)}>
          <PosCard x={POS_CARDS.stomach} title="ON YOUR STOMACH" verdict="HYPEREXTENSION" p={pop(now, T6.back + 0.25)} v={ease(now, T6.hyper, T6.hyper + 0.3)}>
            <SoftMattress x={POS_CARDS.stomach} y={560} w={480} h={90} dip={40 * stomK} dipX={10} />
            <CapsuleBody x={POS_CARDS.stomach - 20} y={560} s={0.55} pts={bodyPts(70 * stomK, 40 * stomK, 0)} spine={ease(now, T6.facet, T6.facet + 0.4)} bad={ease(now, T6.hyper, T6.hyper + 0.3)} c="#f5b971" />
            <T x={POS_CARDS.stomach} y={400} t={now > T6.facet ? "FACET JOINTS CRANKED" : now > T6.propped ? "CHEST PROPPED UP" : ""} size={28} c={PAL.navy} />
          </PosCard>
        </g>
        <g opacity={dim(2)}>
          <PosCard x={POS_CARDS.side} title="ON YOUR SIDE" verdict="A DROOPING BRIDGE" p={pop(now, T6.back + 0.5)} v={ease(now, T6.bridge, T6.bridge + 0.3)}>
            <SoftMattress x={POS_CARDS.side} y={560} w={480} h={90} dip={40 * sideK} dipX={-40} />
            <CapsuleBody x={POS_CARDS.side - 20} y={560} s={0.55} pts={SIDE_PTS(sideK)} spine={ease(now, T6.pit, T6.pit + 0.4)} bad={ease(now, T6.bridge, T6.bridge + 0.3)} c="#9fd8c4" />
            <T x={POS_CARDS.side} y={400} t={now > T6.pit ? "PELVIS INTO A PIT" : ""} size={28} c={PAL.navy} />
          </PosCard>
        </g>
        {/* ---------------- NIGHT: the chair slouch, REM, the 7-hour hang */}
        <g opacity={ph1}>
          <SlouchChair x={MECH.night - 380} y={FEET - 10} lean={lean} burn={ease(now, T6.burn, T6.burn + 0.3) * (1 - ease(now, T6.straighten, T6.straighten + 0.4))} now={now} />
          <Timer x={MECH.night - 600} y={330} p={pop(now, T6.forty)} t="40 MIN" hand={clamp01((now - T6.forty) / 2) * 0.66} />
          <T x={MECH.night - 330} y={220} t={now > T6.burn ? (now > T6.straighten ? "YOU STRAIGHTEN UP" : "MUSCLES BURN") : "AWAKE"} size={40} c={now > T6.burn && now < T6.straighten ? "#e0601f" : PAL.navy} />
          <T x={MECH.night + 380} y={220} t={now > T6.night ? "ASLEEP" : ""} size={40} c={PAL.navy} />
          <MuscleSwitch x={MECH.night + 140} y={420} p={pop(now, T6.night)} off={ease(now, T6.brainstem, T6.brainstem + 0.3)} />
          <T x={MECH.night + 140} y={640} t={now > T6.rem ? "REM: MUSCLES" : ""} size={28} c={PAL.navy} />
          <SoftMattress x={MECH.night + 470} y={700} w={420} h={70} dip={36 * ease(now, T6.bracing, T6.bracing + 0.8)} dipX={-10} />
          <CapsuleBody x={MECH.night + 460} y={700} s={0.42} pts={bodyPts(80 * ease(now, T6.bracing, T6.bracing + 0.8), 0, 0)} spine={ease(now, T6.bracing, T6.bracing + 0.4)} bad={ease(now, T6.hang, T6.hang + 0.3)} />
          {[
            { t: T6.ligaments, s: "LIGAMENTS" },
            { t: T6.capsules, s: "JOINT CAPSULES" },
            { t: T6.discs, s: "DISCS" },
          ].map((e, i) => (
            <T key={e.s} x={MECH.night + 470} y={340 + i * 60} t={e.s} size={32} c="#c2560f" o={ease(now, e.t, e.t + 0.3)} />
          ))}
          <T x={MECH.night + 470} y={560} t={now > T6.hang ? "A 7-HOUR HANG" : ""} size={36} c="#e0301e" />
        </g>
        <g opacity={ph3}>
          <T x={MECH.night} y={240} t="PART TWO OF THE TRAP" size={46} c={PAL.navy} />
          <FatPillow x={PILLOW_G.x} y={PILLOW_G.y} s={1.4} p={pop(now, T6.pillow)} />
          <T x={MECH.night} y={680} t={now > T6.pillow ? "THE THICK PILLOW" : ""} size={44} c="#7b3fa0" />
        </g>
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={hostX < (now < T6.sink ? MECH.weight : now < T6.back ? MECH.hammock : MECH.night) ? 1 : -1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </MechWorld>
    </SafeShot>
  );
};
const MechScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <MechBody now={now} />
    <Pill x={960} y={96} t="NOT EVENLY SPREAD" p={box(now, T6.evenly, T6.half)} fill="#fff1d6" />
    <Pill x={960} y={96} t="NEARLY HALF YOUR MASS IN TWO ZONES" p={box(now, T6.half, T6.sink - 0.4)} fill="#ffe1dc" />
    <Pill x={960} y={1000} t="REM: THE BRAINSTEM SWITCHES MUSCLES OFF" p={box(now, T6.brainstem, T6.bracing)} size={34} fill="#eaf2ff" />
    <Pill x={960} y={1000} t="NO MUSCLES BRACING YOU" p={box(now, T6.bracing, T6.second - 0.3)} size={36} />
  </>
);

// ================================================================== C · PILLOW world
export const PIL_KEYS: readonly CamKey[] = [
  [D_PIL.to, 1.0, PIL.train, 540],
  [T6.climb - 0.4, 1.0, PIL.train, 540],
  [T6.climb + 0.6, 1.1, PIL.bed, 520],
  [ACT6_END, 1.1, PIL.bed, 520],
];
const COMMUTERS = [
  { x: PIL.train - 600, shirt: "#e07a5f", hair: "#3b2a20" },
  { x: PIL.train - 160, shirt: "#81b29a", hair: "#7a4b2a" },
  { x: PIL.train + 280, shirt: "#6c8ae4", hair: "#1f1a17" },
] as const;
export const BED_HEAD = { x: PIL.bed - 60, y: 640 } as const;
export const PillowBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s25 = FLOW.s25;
  const s26 = FLOW.s26;
  const fwd = 0.35 + 0.65 * ease(now, T6.juts, T6.juts + 0.8);
  const neck = ease(now, T6.front, T6.front + 0.4);
  const lift = 96 * ease(now, T6.fourInch - 0.2, T6.fourInch + 0.6);
  const bs = 1.2;
  const headX = BED_HEAD.x + (-250 - 92) * bs;
  const hostO = now < T6.climb ? HOST_IN(now, D_PIL.to + 0.2, T6.climb - 0.2) : HOST_IN(now, T6.climb + 0.8, 1e9);
  return (
    <SafeShot now={now} keys={PIL_KEYS} worldW={PIL_W} shot="bd-pillow6">
      <PillowWorld>
        {/* TRAIN: heads jut forward over screens */}
        {s25 && now > T6.office + 0.6 && <MaskedClip now={now} at={T6.office + 0.6} src={s25} p={box(now, T6.office + 0.6, T6.climb - 0.4)} shape={{ kind: "rect", x: PIL.train + 550, y: 290, w: 300, h: 169, rx: 12 }} rim={PAL.paper} />}
        {COMMUTERS.map((c) => (
          <Commuter key={c.x} x={c.x} y={700} fwd={fwd} shirt={c.shirt} hair={c.hair} neck={neck} now={now} />
        ))}
        {now > T6.upper && (
          <g opacity={ease(now, T6.upper, T6.upper + 0.4)}>
            {COMMUTERS.map((c) => (
              <path key={c.x} d={`M ${c.x - 46} ${700 - 40} Q ${c.x - 56} ${700 - 170} ${c.x - 4 + 20 * fwd} ${700 - 286}`} fill="none" stroke={PAL.blue} strokeWidth={9} strokeLinecap="round" strokeDasharray="16 10" />
            ))}
          </g>
        )}
        {/* on the floor band under the bench: clear of every commuter */}
        <T x={PIL.train - 380} y={965} t={now > T6.front ? "FRONT NECK: SHORT" : ""} size={34} c="#e0601f" />
        <T x={PIL.train + 340} y={965} t={now > T6.upper ? "UPPER BACK: TIGHT" : ""} size={34} c={PAL.blue} />
        {/* BED: a 4-inch pillow, chin tucked */}
        <FatPillow x={headX} y={590} s={0.8} p={pop(now, T6.fourInch - 0.3)} />
        <CapsuleBody x={BED_HEAD.x} y={BED_HEAD.y} s={bs} pts={bodyPts()} headLift={lift} c="#6f7fd0" />
        {now > T6.chin && (
          <path
            d={`M ${headX + 60} ${BED_HEAD.y - (64 + lift) * bs + 10} Q ${headX + 120} ${BED_HEAD.y - 100 * bs} ${BED_HEAD.x - 220 * bs} ${BED_HEAD.y - 58 * bs}`}
            fill="none"
            stroke="#e0601f"
            strokeWidth={10}
            strokeLinecap="round"
            opacity={ease(now, T6.chin, T6.chin + 0.4)}
          />
        )}
        <T x={headX + 20} y={330} t={now > T6.fourInch ? "4-INCH PILLOW" : ""} size={36} c={PAL.navy} />
        <T x={PIL.bed + 180} y={500} t={now > T6.chin ? "CHIN TUCKED" : ""} size={34} c="#e0601f" />
        {/* the desk curve beside it: the same shape */}
        {now > T6.same && (
          <g opacity={ease(now, T6.same, T6.same + 0.4)}>
            <path d={`M ${PIL.bed - 120} 470 Q ${PIL.bed - 60} 380 ${PIL.bed + 40} 360`} fill="none" stroke="#e0601f" strokeWidth={10} strokeLinecap="round" strokeDasharray="18 12" />
            <T x={PIL.bed + 40} y={330} t="SAME CURVE" size={34} c="#e0601f" />
          </g>
        )}
        {s26 && now > T6.climb + 0.8 && <MaskedClip now={now} at={T6.climb + 0.8} src={s26} p={box(now, T6.climb + 0.8, T6.neutral)} shape={{ kind: "rect", x: PIL.bed + 420, y: 300, w: 400, h: 225, rx: 12 }} rim={PAL.paper} />}
        {now > T6.neutral && (
          <g opacity={ease(now, T6.neutral, T6.neutral + 0.4)}>
            <T x={PIL.bed + 420} y={300} t="NEUTRAL NECK?" size={40} c={PAL.navy} />
            <Mark x={PIL.bed + 600} y={290} kind="cross" r={30} />
          </g>
        )}
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={now < T6.climb ? PIL.train + 690 : PIL.bed + 720} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </PillowWorld>
    </SafeShot>
  );
};
export const PillowScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <PillowBody now={now} />
    <Pill x={960} y={96} t="FORWARD HEAD POSTURE" p={box(now, T6.fhp, T6.climb)} fill="#fff1d6" />
    <Pill x={960} y={96} t="THE SAME CURVE AS AT YOUR DESK" p={box(now, T6.same, T6.neutral)} size={36} />
    <Pill x={960} y={1000} t="10 H AT THE DESK + 8 H IN BED" p={box(now, T6.tenHour, T6.eighteen)} fill="#fff1d6" />
    <Stamp now={now} at={T6.eighteen} x={960} y={960} t="AN 18-HOUR MARATHON" size={50} rot={-4} c="#7b3fa0" />
  </>
);

// ================================================================== scenes
export const ACT6_SCENES = [
  crossScene("B6-TowerDive", D_TOWER.from, D_TOWER.to, {
    outer: HistBody,
    inner: ShowScene,
    portal: gateRect(HIST_KEYS, D_TOWER.from, HIST_W, ERA.modern + 280 - 240, 270, 480, 330, 22),
    innerBg: "#fff4e0",
  }),
  mkScene("B6-Showroom", D_TOWER.to, D_MAT.from, ShowScene),
  crossScene("B6-MattressDive", D_MAT.from, D_MAT.to, {
    outer: ShowBody,
    inner: MechScene,
    portal: gateRect(SHOW_KEYS, D_MAT.from, SHOW_W, SHOW.night - PLUSH.w / 2, PLUSH.top - 40, PLUSH.w, 120, 20),
    innerBg: "#eaf1fb",
  }),
  mkScene("B6-Mechanics", D_MAT.to, D_PIL.from, MechScene),
  crossScene("B6-PillowDive", D_PIL.from, D_PIL.to, {
    outer: MechBody,
    inner: PillowScene,
    portal: gateCircle(MECH_KEYS, D_PIL.from, MECH_W, PILLOW_G.x, PILLOW_G.y, PILLOW_G.r),
    rim: "#9B4DFF",
    flash: "#ffffff",
    innerBg: "#dff1ee",
    lines: true,
  }),
  mkScene("B6-Pillow", D_PIL.to, ACT6_END, PillowScene),
];

export const ACT6_SFX: SfxCue[] = [
  cue(D_TOWER.from + 0.05, "whoosh"),
  cue(T6.plush, "boing"),
  cue(T6.ninety, "clock-tick"),
  cue(T6.heavenly, "sparkle-twinkle"),
  cue(T6.bright + 0.5, "whoosh-soft"),
  cue(T6.seven, "clock-tick"),
  cue(T6.gravity, "swipe"),
  cue(D_MAT.from + 0.05, "whoosh"),
  cue(T6.evenly, "pop-small"),
  cue(T6.half, "ding"),
  cue(T6.pelvis, "clank", 0.5),
  cue(T6.pelvis + 0.5, "clank", 0.5),
  cue(T6.waist, "pop-small"),
  cue(T6.sink + 0.2, "whoosh-soft"),
  cue(T6.plunge, "boing"),
  cue(T6.float, "pop-small"),
  cue(T6.hammock, "ding"),
  cue(T6.back + 0.1, "whoosh-soft"),
  cue(T6.drops, "pop-small"),
  cue(T6.flexion, "click"),
  cue(T6.stomach, "swipe"),
  cue(T6.propped, "pop-small"),
  cue(T6.hyper, "click"),
  cue(T6.side, "swipe"),
  cue(T6.pit, "pop-small"),
  cue(T6.bridge, "click"),
  cue(T6.slouch + 0.2, "whoosh-soft"),
  cue(T6.forty, "clock-tick"),
  cue(T6.burn, "neuron-zap", 0.4),
  cue(T6.straighten, "pop"),
  cue(T6.night, "pop-small"),
  cue(T6.brainstem, "power-down", 0.5),
  cue(T6.ligaments, "pop-small"),
  cue(T6.capsules, "pop-small"),
  cue(T6.discs, "pop-small"),
  cue(T6.hang, "slam", 0.35),
  cue(T6.pillow, "pop"),
  cue(D_PIL.from + 0.05, "whoosh"),
  cue(T6.juts, "swipe"),
  cue(T6.fhp, "ding"),
  cue(T6.front, "pop-small"),
  cue(T6.upper, "pop-small"),
  cue(T6.climb + 0.1, "whoosh-soft"),
  cue(T6.fourInch, "pop"),
  cue(T6.chin, "click"),
  cue(T6.same, "ding"),
  cue(T6.neutral, "pop-small"),
  cue(T6.tenHour, "pop-small"),
  cue(T6.eighteen, "slam", 0.35),
];
