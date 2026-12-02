// Story 16 · ACT 9 = PART 9 ("At 10:30 PM, crisp sheets feel inviting." → "…woven mats, or simple slats.") — Claude, 2026-12-02.
//  A  (continues Part 8's heat-world bed shot) → DIVE into the foam stack at "At 10:30 PM" →
//  B  MICRO world: POCKET — 10:30 PM crisp sheets → 1:30 AM a warm, humid pocket around half the body · hop → LAB (host) —
//     bed microclimates: even in a 65° room heart rate up, subtle sweating, deep + REM sleep suppressed; in REM the brain
//     blunts thermoregulation (no sweating, no shivering) → its only cooling lever: kick you out of REM → light, fragmented
//     sleep, micro-arousals · hop → MORNING — 7:00 after 8 hours in bed, foggy and drained (Flow s33); half the night
//     fighting an invisible heat trap → DIVE into the alarm-clock face at "Now step off that bed" →
//  C  FLOOR world: STRAT — a thin breathable mat (Flow s34); warm air rises, cool air pools on the floor: 6 inches off the
//     floor is cooler than 3 feet up · hop → ENGULF (host) — sunk 4 inches into insulating foam vs a firm mat with skin open
//     to the air; heat vents, the core drops · hop → FIELD — Yetish + Siegel's field research with three pre-industrial
//     societies (Hadza · Tanzania, San · Namibia, Tsimane · Bolivia; two continents), no memory foam; thin hides, woven mats,
//     simple slats (Flow s35). Part 10 continues on the FIELD station ("Wrist monitors and climate sensors…").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END, HEAT_KEYS, HeatScene } from "./act8";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { NoSign, T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CapsuleBody, SoftMattress, bodyPts } from "./lib/sets6";
import { HEAT, HEAT_W, HeartIcon, Thermo } from "./lib/sets8";
import { BrokenLine, ClockCard, Drops, FLOOR_W, FLR, FloorWorld, Hide, Lever, MIC, MICRO_W, MicroWorld, Slats, TallBed, TempTag, WovenMat } from "./lib/sets9";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT8_END;
export const T9 = {
  tenThirty: at("At 10 30 PM", a0),
  crisp: at("crisp sheets feel inviting", a0),
  oneThirty: at("By 1 30 AM", a0),
  soaked: at("soaked up hours of metabolic heat", a0),
  pocket: at("warm humid pocket", a0),
  half: at("hugging half your body", a0),
  lab: at("Lab studies on bed microclimates", a0),
  room65: at("sixty five degree room", a0),
  heartRate: at("raises heart rate", a0),
  sweating: at("sparks subtle sweating", a0),
  suppresses: at("suppresses Slow Wave and rem sleep", a0),
  worse: at("Worse your brain blunts thermoregulation", a0),
  sweat: at("ability to sweat or shiver", a0),
  overheats: at("When your bed overheats", a0),
  lever: at("only cooling lever", a0),
  kicking: at("kicking you out of rem", a0),
  fragmented: at("fragmented sleep or micro arousals", a0),
  rarely: at("You rarely remember", a0),
  seven: at("wake at seven after eight hours", a0),
  foggy: at("feeling foggy and drained", a0),
  halfNight: at("spent half the night fighting", a0),
  trap: at("invisible heat trap under your spine", a0),
  step: at("Now step off that bed", a0),
  mat: at("thin breathable mat", a0),
  laws: at("Two laws of physics", a0),
  first: at("First thermal stratification", a0),
  rises: at("Warm air rises toward the ceiling", a0),
  sinks: at("cooler air sinks and pools", a0),
  six: at("six inches off the floorboards", a0),
  threeFt: at("three feet up on a tall mattress", a0),
  second: at("Second minimal engulfment", a0),
  swallow: at("doesnt swallow you four inches", a0),
  skin: at("far more skin stays open", a0),
  vents: at("Heat vents cleanly", a0),
  stayLow: at("stay low where Slow Wave Sleep thrives", a0),
  mirrors: at("This mirrors how human sleep evolved", a0),
  landmark: at("In landmark field research", a0),
  yetish: at("Gandhi Yetish", a0),
  siegel: at("Jerome Siegel", a0),
  three: at("three pre industrial societies", a0),
  hadza: at("the Hadza of Tanzania", a0),
  san: at("the San of Namibia", a0),
  tsimane: at("the Tsimane of Bolivia", a0),
  none: at("None slept on memory foam", a0),
  ground: at("slept close to the ground", a0),
  hides: at("thin hides", a0),
  woven: at("woven mats", a0),
  slats: at("simple slats", a0),
};
export const ACT9_END = mid("or simple slats", "Wrist monitors and climate sensors", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_SHEETS = { from: ACT8_END, to: ACT8_END + 1.0 };
const ALARM = { x: MIC.morning - 380, y: 420, r: 120 } as const;
const D_ALARM = { from: T9.step - 0.5, to: T9.step + 0.5 };

// ================================================================== B · MICRO world
const MICRO_KEYS: readonly CamKey[] = [
  [D_SHEETS.to, 1.1, MIC.pocket, 520],
  [T9.lab - 0.4, 1.1, MIC.pocket, 520],
  [T9.lab + 0.3, 1.0, (MIC.pocket + MIC.lab) / 2, 540],
  [T9.lab + 1.0, 1.05, MIC.lab, 540],
  [T9.seven - 0.4, 1.05, MIC.lab, 540],
  [T9.seven + 0.3, 1.0, (MIC.lab + MIC.morning) / 2, 540],
  [T9.seven + 1.0, 1.1, MIC.morning, 520],
  [D_ALARM.from - 0.6, 1.1, MIC.morning, 520],
  [D_ALARM.from - 0.1, 1.9, ALARM.x, ALARM.y + 20],
  [D_ALARM.from, 1.9, ALARM.x, ALARM.y + 20],
];
const MicroBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s33 = FLOW.s33;
  const heat = ease(now, T9.soaked, T9.pocket + 0.8);
  const ph1 = box(now, T9.lab, T9.worse - 0.2);
  const ph2 = box(now, T9.worse, 1e9);
  const hostO = HOST_IN(now, T9.lab + 1.2, T9.seven - 0.2);
  const shrink = 1 - 0.55 * ease(now, T9.suppresses, T9.suppresses + 1.0);
  return (
    <SafeShot now={now} keys={MICRO_KEYS} worldW={MICRO_W} shot="bd-micro9">
      <MicroWorld>
        {/* ---------------- POCKET */}
        <T x={MIC.pocket + 120} y={230} t={now > T9.pocket ? "A WARM, HUMID POCKET" : "CRISP SHEETS"} size={44} c={now > T9.pocket ? "#e0601f" : PAL.blue} />
        <ClockCard x={MIC.pocket - 470} y={300} t={now > T9.oneThirty ? "1:30 AM" : "10:30 PM"} c={now > T9.oneThirty ? "#ffb48a" : "#7cf2c3"} />
        <ellipse cx={MIC.pocket + 140} cy={560} rx={360} ry={130} fill="#ff6b3d" opacity={0.35 * heat} stroke="none" />
        <CapsuleBody x={MIC.pocket - 20} y={600 + 20 * heat} s={1.0} pts={bodyPts()} c="#6f7fd0" />
        <SoftMattress x={MIC.pocket} y={600} w={1000} h={130} dip={40 * heat} dipX={100} c={heat > 0.5 ? "#ffd9c6" : "#eef4ff"} />
        <Drops x={MIC.pocket + 160} y={440} p={ease(now, T9.pocket, T9.pocket + 0.4)} now={now} />
        <T x={MIC.pocket} y={800} t={now > T9.half ? "HUGGING HALF YOUR BODY" : now > T9.soaked ? "HOURS OF SOAKED-UP HEAT" : ""} size={34} c={PAL.navy} />
        {/* ---------------- LAB */}
        <T x={MIC.lab} y={220} t="BED MICROCLIMATE STUDIES" size={44} c={PAL.navy} o={ease(now, T9.lab, T9.lab + 0.4)} />
        <g opacity={ph1}>
          <T x={MIC.lab - 640} y={310} t={now > T9.room65 ? "EVEN IN A 65° ROOM" : ""} size={32} c={PAL.blue} />
          <Thermo x={MIC.lab - 640} y={640} h={260} level={0.45} s={1.0} />
          {now > T9.heartRate && (
            <g opacity={ease(now, T9.heartRate, T9.heartRate + 0.3)}>
              <HeartIcon x={MIC.lab - 250} y={450} beat={Math.max(0, Math.sin(now * 7))} />
              <T x={MIC.lab - 250} y={560} t="HEART RATE ↑" size={30} c="#e0301e" />
            </g>
          )}
          {now > T9.sweating && (
            <g opacity={ease(now, T9.sweating, T9.sweating + 0.3)}>
              <Drops x={MIC.lab + 100} y={450} p={1} now={now} />
              <T x={MIC.lab + 100} y={560} t="SWEATING" size={30} c={PAL.blue} />
            </g>
          )}
          {now > T9.suppresses && (
            <g opacity={ease(now, T9.suppresses, T9.suppresses + 0.3)}>
              <rect x={MIC.lab + 400} y={500 - 120 * shrink} width={50} height={120 * shrink} rx={8} fill="#3d58c9" stroke="#1f1a17" strokeWidth={2.4} />
              <rect x={MIC.lab + 470} y={500 - 100 * shrink} width={50} height={100 * shrink} rx={8} fill="#9B4DFF" stroke="#1f1a17" strokeWidth={2.4} />
              <T x={MIC.lab + 460} y={560} t="DEEP + REM ↓" size={30} c={PAL.navy} />
            </g>
          )}
        </g>
        <g opacity={ph2}>
          <T x={MIC.lab - 260} y={320} t="IN REM: THERMOREGULATION BLUNTED" size={32} c={PAL.navy} />
          <T x={MIC.lab - 260} y={380} t={now > T9.sweat ? "NO SWEATING · NO SHIVERING" : ""} size={30} c="#e0601f" />
          <T x={MIC.lab + 560} y={350} t={now > T9.lever ? "THE ONLY LEVER" : ""} size={30} c="#e0301e" />
          <Lever x={MIC.lab + 560} y={560} pull={ease(now, T9.kicking - 0.2, T9.kicking + 0.3)} />
          <g opacity={ease(now, T9.kicking, T9.kicking + 0.3)}>
            <BrokenLine x={MIC.lab - 260} y={570} w={760} p={ease(now, T9.kicking, T9.fragmented + 1.0)} />
            <T x={MIC.lab - 260} y={720} t={now > T9.fragmented ? "LIGHT · FRAGMENTED · MICRO-AROUSALS" : "OUT OF REM"} size={32} c={PAL.navy} />
          </g>
        </g>
        {/* ---------------- MORNING */}
        {(() => {
          const ang = (h: number) => (h / 12) * Math.PI * 2;
          return (
            <g stroke="#1f1a17" strokeLinecap="round">
              <path d={`M ${ALARM.x} ${ALARM.y} L ${ALARM.x + 60 * Math.sin(ang(7))} ${ALARM.y - 60 * Math.cos(ang(7))}`} strokeWidth={10} />
              <path d={`M ${ALARM.x} ${ALARM.y} L ${ALARM.x} ${ALARM.y - 92}`} strokeWidth={7} />
            </g>
          );
        })()}
        <T x={ALARM.x} y={610} t="7:00 AM" size={44} c={PAL.navy} o={ease(now, T9.seven, T9.seven + 0.4)} />
        <T x={ALARM.x} y={670} t={now > T9.seven + 0.6 ? "8 HOURS IN BED" : ""} size={30} c={PAL.blue} />
        {s33 && now > T9.foggy - 0.3 && <MaskedClip now={now} at={T9.foggy - 0.3} src={s33} p={pop(now, T9.foggy - 0.3)} shape={{ kind: "rect", x: MIC.morning + 300, y: 420, w: 480, h: 270, rx: 12 }} rim={PAL.paper} />}
        <T x={MIC.morning + 300} y={680} t={now > T9.foggy ? "FOGGY · DRAINED" : ""} size={36} c="#e0601f" />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={MIC.lab + 790} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </MicroWorld>
    </SafeShot>
  );
};
const MicroScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <MicroBody now={now} />
    <Pill x={960} y={1000} t="YOU RARELY REMEMBER THEM" p={box(now, T9.rarely, T9.seven)} fill="#f3ecff" />
    <Pill x={960} y={1000} t="AN INVISIBLE HEAT TRAP UNDER YOUR SPINE" p={box(now, T9.trap, D_ALARM.from - 0.6)} size={34} fill="#ffe1dc" />
  </>
);

// ================================================================== C · FLOOR world
export const FLOOR_KEYS: readonly CamKey[] = [
  [D_ALARM.to, 1.1, FLR.strat, 520],
  [T9.second - 0.4, 1.1, FLR.strat, 520],
  [T9.second + 0.3, 1.0, (FLR.strat + FLR.engulf) / 2, 540],
  [T9.second + 1.0, 1.1, FLR.engulf, 520],
  [T9.mirrors - 0.4, 1.1, FLR.engulf, 520],
  [T9.mirrors + 0.3, 1.0, (FLR.engulf + FLR.field) / 2, 540],
  [T9.mirrors + 1.0, 1.1, FLR.field, 520],
  [ACT9_END, 1.1, FLR.field, 520],
];
const ROOM_FLOOR = 840;
export const FloorBody9: React.FC<{ readonly now: number }> = ({ now }) => {
  const s34 = FLOW.s34;
  const s35 = FLOW.s35;
  const strat = ease(now, T9.first, T9.first + 1.0);
  const flow = (now * 60) % 120;
  const hostO = HOST_IN(now, T9.second + 1.0, T9.mirrors - 0.2);
  const ph1 = box(now, T9.landmark, T9.none);
  const ph2 = box(now, T9.none, 1e9);
  const L0 = FLR.engulf - 420;
  const R0 = FLR.engulf + 230; // left of the host (he stands at the board edge)
  return (
    <SafeShot now={now} keys={FLOOR_KEYS} worldW={FLOOR_W} shot="bd-floor9">
      <FloorWorld strat={strat}>
        {/* ---------------- STRAT: the room in cross-section */}
        <TallBed x={FLR.strat - 420} floor={ROOM_FLOOR} />
        <CapsuleBody x={FLR.strat - 400} y={ROOM_FLOOR - 220} s={0.6} pts={bodyPts()} c="#6f7fd0" />
        <rect x={FLR.strat + 120} y={ROOM_FLOOR - 16} width={560} height={16} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        <CapsuleBody x={FLR.strat + 380} y={ROOM_FLOOR - 16} s={0.6} pts={bodyPts()} c="#6f7fd0" />
        {now > T9.rises &&
          [0, 1, 2].map((i) => (
            <g key={i} opacity={ease(now, T9.rises, T9.rises + 0.4)}>
              <path d={`M ${FLR.strat - 80 + i * 90} ${560 - ((flow + i * 40) % 120)} l 0 -70`} stroke="#ff6b3d" strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${FLR.strat - 96 + i * 90} ${510 - ((flow + i * 40) % 120)} l 16 -24 l 16 24`} stroke="#ff6b3d" strokeWidth={8} fill="none" strokeLinecap="round" />
            </g>
          ))}
        {now > T9.sinks &&
          [0, 1, 2].map((i) => (
            <path key={`c${i}`} d={`M ${FLR.strat + 160 + i * 180 + ((flow + i * 30) % 60)} ${ROOM_FLOOR - 60} q 40 -16 80 0 q 40 16 80 0`} fill="none" stroke="#3d8fd6" strokeWidth={7} strokeLinecap="round" opacity={ease(now, T9.sinks, T9.sinks + 0.4)} />
          ))}
        <T x={FLR.strat} y={230} t={now > T9.rises ? "WARM AIR RISES" : ""} size={36} c="#e0601f" />
        <T x={FLR.strat + 400} y={ROOM_FLOOR - 110} t={now > T9.sinks ? "COOL AIR POOLS LOW" : ""} size={30} c="#1f6fb2" />
        <TempTag x={FLR.strat + 120} y={ROOM_FLOOR - 140} warm={0} t="6 IN: COOLER" p={pop(now, T9.six)} />
        <TempTag x={FLR.strat - 420} y={ROOM_FLOOR - 400} warm={1} t="3 FT: WARMER" p={pop(now, T9.threeFt)} />
        {s34 && now > T9.mat - 0.3 && now < T9.rises + 0.3 && <MaskedClip now={now} at={T9.mat - 0.3} src={s34} p={box(now, T9.mat - 0.3, T9.rises - 0.2)} shape={{ kind: "rect", x: FLR.strat + 280, y: 400, w: 440, h: 248, rx: 12 }} rim={PAL.paper} />}
        {/* ---------------- ENGULF */}
        <T x={L0} y={230} t="SOFT FOAM" size={40} c={PAL.navy} o={ease(now, T9.second, T9.second + 0.4)} />
        <T x={R0} y={230} t="FIRM MAT" size={40} c={PAL.navy} o={ease(now, T9.second, T9.second + 0.4)} />
        <CapsuleBody x={L0 - 30} y={640 + 50 * ease(now, T9.swallow, T9.swallow + 0.6)} s={0.7} pts={bodyPts()} c="#6f7fd0" />
        <SoftMattress x={L0} y={640} w={620} h={140} dip={60 * ease(now, T9.swallow, T9.swallow + 0.6)} dipX={0} c="#f2e3c6" />
        <T x={L0} y={360} t={now > T9.swallow ? "SUNK 4 INCHES IN" : ""} size={30} c="#e0601f" />
        <rect x={R0 - 300} y={690} width={600} height={20} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        <CapsuleBody x={R0 - 30} y={690} s={0.7} pts={bodyPts()} c="#6f7fd0" />
        {now > T9.skin &&
          [0, 1, 2, 3].map((i) => (
            <path key={i} d={`M ${R0 - 280 + i * 160} ${560 - ((flow + i * 30) % 60)} q 20 -30 0 -60`} fill="none" stroke="#ff8a3d" strokeWidth={7} strokeLinecap="round" opacity={ease(now, T9.skin, T9.skin + 0.4)} />
          ))}
        <T x={R0} y={360} t={now > T9.vents ? "HEAT VENTS CLEANLY" : now > T9.skin ? "SKIN OPEN TO THE AIR" : ""} size={30} c="#2f8f4e" />
        {/* ---------------- FIELD */}
        <T x={FLR.field} y={220} t={now > T9.three ? "THREE PRE-INDUSTRIAL SOCIETIES" : "FIELD RESEARCH"} size={42} c={PAL.navy} o={ease(now, T9.landmark, T9.landmark + 0.4)} />
        <g opacity={ph1}>
          {/* the two researchers: a big name card fills the board until the society cards arrive, then it shrinks to the pill */}
          {now > T9.yetish && now < T9.hadza && (
            <g opacity={ease(now, T9.yetish, T9.yetish + 0.3) * (1 - ease(now, T9.hadza - 0.4, T9.hadza))}>
              <rect x={FLR.field - 520} y={360} width={1040} height={250} rx={24} fill="#fff1d6" stroke="#1f1a17" strokeWidth={2.6} />
              <T x={FLR.field} y={460} t="GANDHI YETISH" size={56} c={PAL.navy} />
              <T x={FLR.field} y={550} t={now > T9.siegel ? "JEROME SIEGEL" : ""} size={56} c={PAL.navy} />
            </g>
          )}
          {now > T9.hadza - 0.4 && (
            <g opacity={ease(now, T9.hadza - 0.4, T9.hadza)}>
              <rect x={FLR.field - 420} y={260} width={840} height={70} rx={16} fill="#fff1d6" stroke="#1f1a17" strokeWidth={2.4} />
              <T x={FLR.field} y={308} t={now > T9.siegel ? "GANDHI YETISH · JEROME SIEGEL" : "GANDHI YETISH"} size={34} c={PAL.navy} />
            </g>
          )}
          {[
            { t: T9.hadza, a: "HADZA", b: "TANZANIA", x: FLR.field - 500 },
            { t: T9.san, a: "SAN", b: "NAMIBIA", x: FLR.field },
            { t: T9.tsimane, a: "TSIMANE", b: "BOLIVIA", x: FLR.field + 500 },
          ].map((c) =>
            now > c.t ? (
              <g key={c.a} opacity={ease(now, c.t, c.t + 0.3)}>
                <rect x={c.x - 200} y={420} width={400} height={170} rx={18} fill="#ffffff" stroke="#1f1a17" strokeWidth={2.6} />
                <T x={c.x} y={495} t={c.a} size={44} c="#c2560f" />
                <T x={c.x} y={555} t={c.b} size={30} c={PAL.navy} />
              </g>
            ) : null,
          )}
          <T x={FLR.field} y={680} t={now > T9.three ? "TWO CONTINENTS: AFRICA · SOUTH AMERICA" : ""} size={28} c={PAL.blue} />
        </g>
        <g opacity={ph2}>
          {s35 && <MaskedClip now={now} at={T9.none} src={s35} p={ph2} shape={{ kind: "rect", x: FLR.field - 380, y: 420, w: 480, h: 270, rx: 12 }} rim={PAL.paper} />}
          <g>
            <rect x={FLR.field + 200} y={300} width={400} height={80} rx={22} fill="#f7f0ff" stroke="#1f1a17" strokeWidth={2.6} />
            <T x={FLR.field + 400} y={352} t="MEMORY FOAM" size={30} c={PAL.navy} />
            <NoSign x={FLR.field + 400} y={340} r={70} p={pop(now, T9.none + 0.3)} />
          </g>
          {now > T9.hides && (
            <g opacity={ease(now, T9.hides, T9.hides + 0.3)}>
              <Hide x={FLR.field + 230} y={540} />
              <T x={FLR.field + 230} y={620} t="THIN HIDES" size={26} c={PAL.navy} />
            </g>
          )}
          {now > T9.woven && (
            <g opacity={ease(now, T9.woven, T9.woven + 0.3)}>
              <WovenMat x={FLR.field + 530} y={540} />
              <T x={FLR.field + 530} y={620} t="WOVEN MATS" size={26} c={PAL.navy} />
            </g>
          )}
          {now > T9.slats && (
            <g opacity={ease(now, T9.slats, T9.slats + 0.3)}>
              <Slats x={FLR.field + 380} y={700} />
              <T x={FLR.field + 380} y={800} t="SIMPLE SLATS" size={26} c={PAL.navy} />
            </g>
          )}
        </g>
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={FLR.engulf + 760} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </FloorWorld>
    </SafeShot>
  );
};
export const FloorScene9: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <FloorBody9 now={now} />
    <Pill x={960} y={96} t="TWO LAWS OF PHYSICS FLIP" p={box(now, T9.laws, T9.first)} fill="#eaf7ee" />
    <Pill x={960} y={96} t="1 · THERMAL STRATIFICATION" p={box(now, T9.first, T9.second)} fill="#eaf2ff" />
    <Pill x={960} y={96} t="2 · MINIMAL ENGULFMENT" p={box(now, T9.second, T9.mirrors)} fill="#eaf7ee" />
    <Pill x={960} y={1000} t="THE CORE DROPS · DEEP SLEEP THRIVES" p={box(now, T9.stayLow, T9.mirrors - 0.2)} size={34} fill="#eaf2ff" />
    <Pill x={960} y={1000} t="HOW HUMAN SLEEP EVOLVED" p={box(now, T9.mirrors, T9.landmark + 1.5)} fill="#fff1d6" />
  </>
);

// ================================================================== scenes
const FOAM_GATE9 = { x: HEAT.bed - 590, y: 560, w: 1180, h: 110 } as const;
export const ACT9_SCENES = [
  crossScene("B9-FoamDive", D_SHEETS.from, D_SHEETS.to, {
    outer: HeatScene,
    inner: MicroScene,
    portal: gateRect(HEAT_KEYS, D_SHEETS.from, HEAT_W, FOAM_GATE9.x, FOAM_GATE9.y, FOAM_GATE9.w, FOAM_GATE9.h, 20),
    innerBg: "#efe9fb",
  }),
  mkScene("B9-Micro", D_SHEETS.to, D_ALARM.from, MicroScene),
  crossScene("B9-AlarmDive", D_ALARM.from, D_ALARM.to, {
    outer: MicroBody,
    inner: FloorScene9,
    portal: gateCircle(MICRO_KEYS, D_ALARM.from, MICRO_W, ALARM.x, ALARM.y, ALARM.r),
    rim: "#ffd23f",
    flash: "#ffffff",
    innerBg: "#e8f4f1",
    lines: true,
  }),
  mkScene("B9-Floor", D_ALARM.to, ACT9_END, FloorScene9),
];

export const ACT9_SFX: SfxCue[] = [
  cue(D_SHEETS.from + 0.05, "whoosh"),
  cue(T9.crisp, "sparkle-twinkle"),
  cue(T9.oneThirty, "clock-tick"),
  cue(T9.pocket, "boing"),
  cue(T9.half, "pop-small"),
  cue(T9.lab + 0.3, "whoosh-soft"),
  cue(T9.room65, "pop-small"),
  cue(T9.heartRate, "pop-small"),
  cue(T9.sweating, "drip"),
  cue(T9.suppresses, "swipe"),
  cue(T9.worse, "ding"),
  cue(T9.sweat, "click"),
  cue(T9.lever, "pop"),
  cue(T9.kicking, "clank", 0.5),
  cue(T9.fragmented, "neuron-zap", 0.4),
  cue(T9.rarely, "pop-small"),
  cue(T9.seven + 0.3, "whoosh-soft"),
  cue(T9.foggy, "pop"),
  cue(T9.trap, "ding"),
  cue(D_ALARM.from + 0.05, "whoosh"),
  cue(T9.mat, "pop-small"),
  cue(T9.laws, "ding"),
  cue(T9.rises, "swipe"),
  cue(T9.sinks, "swipe"),
  cue(T9.six, "pop-small"),
  cue(T9.threeFt, "pop-small"),
  cue(T9.second + 0.3, "whoosh-soft"),
  cue(T9.swallow, "boing"),
  cue(T9.skin, "pop-small"),
  cue(T9.vents, "sparkle-twinkle"),
  cue(T9.mirrors + 0.3, "whoosh-soft"),
  cue(T9.yetish, "pop-small"),
  cue(T9.hadza, "pop-small"),
  cue(T9.san, "pop-small"),
  cue(T9.tsimane, "pop-small"),
  cue(T9.none + 0.3, "slam", 0.35),
  cue(T9.hides, "pop-small"),
  cue(T9.woven, "pop-small"),
  cue(T9.slats, "pop-small"),
];
