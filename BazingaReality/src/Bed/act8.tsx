// Story 16 · ACT 8 = PART 8 ("And twisting your skeleton…" → "…it rebounds straight back against your skin.") — Claude, 2026-12-02.
//  A  (continues Part 7's FLOOR station) → DIVE into the soft-foam block at "two in the morning" →
//  B  SLEEP world (host): ATTACK — the mattress glows hot at 2 AM, a thermal attack; the brain's hidden thermometer · hop →
//     CYCLE board — the 90-minute cycle drawn as a hypnogram: light → N2 (heart slows, spindles lock in skills) → N3 deep
//     slow-wave (growth hormone, immunity, glymphatic flush) → REM (dreams link ideas, emotional sting stripped) · hop →
//     TEMP — the key: core temperature must drop ~1 °C (≈2 °F); heat pumped from the torso out through hands, feet, skin
//     (distal vasodilation, Flow s30) → DIVE into the thermometer bulb →
//  C  HEAT world (host): a thick memory-foam bed + plush pads + heavy comforter; foam softens with body heat, seals the
//     sleeper in an airless hug within 20 minutes · hop → INSULATION: house walls + picnic coolers (Flow s31), chokes
//     airflow · hop back → the heat has nowhere to go, rebounds against the skin (Flow s32).
//     Part 9 continues on this bed shot ("At 10:30 PM, crisp sheets feel inviting.").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT7_END, TET_KEYS, TetScene } from "./act7";
import { Pill } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CapsuleBody, Timer, bodyPts } from "./lib/sets6";
import { TET, TET_W } from "./lib/sets7";
import { Cooler, DreamLinks, Flush, FoamStack, HEAT, HEAT_W, HeartIcon, HeatBody, HeatWorld, HotMattress, Hypnogram, SLEEP_W, SLP, SleepWorld, Shield, Spindle, Thermo, hypX } from "./lib/sets8";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT7_END;
export const T8 = {
  price: at("isnt even the only price", a0),
  two: at("Right around two in the morning", a0),
  attack: at("launches a thermal attack", a0),
  architecture: at("your sleep architecture itself", a0),
  deepen: at("can deepen your sleep", a0),
  thermometer: at("the hidden thermometer", a0),
  flat: at("Sleep isnt flat unconsciousness", a0),
  cycle: at("choreographed ninety minute cycle", a0),
  light: at("You drop from light sleep", a0),
  n2: at("into Stage N two", a0),
  heart: at("your heart slows", a0),
  spindles: at("electrical sleep spindles", a0),
  skills: at("newly learned skills", a0),
  n3: at("Next comes Stage N three", a0),
  gh: at("growth hormone pulses", a0),
  immunity: at("immunity rebuilds", a0),
  glymph: at("glymphatic system flushes", a0),
  later: at("Later in each cycle", a0),
  remS: at("you rise into rem sleep", a0),
  dreams: at("dreams forge creative links", a0),
  sting: at("emotional sting", a0),
  key: at("The biological key", a0),
  drop: at("is a temperature drop", a0),
  smoothly: at("To fall asleep smoothly", a0),
  core: at("your core body temperature must drop", a0),
  celsius: at("one degree Celsius", a0),
  fahr: at("two degrees Fahrenheit", a0),
  pump: at("pumping heat out of", a0),
  room: at("venting it into the room", a0),
  hour: at("About an hour before bedtime", a0),
  hands: at("blood vessels in your hands", a0),
  distal: at("distal vasodilation", a0),
  surface: at("warm blood to the surface", a0),
  cools: at("your core cools", a0),
  watch: at("Now watch what happens", a0),
  pads: at("plush pads", a0),
  comforters: at("heavy synthetic comforters", a0),
  sensitive: at("temperature sensitive polyurethane", a0),
  soften: at("relies on body heat to soften", a0),
  within: at("Within twenty minutes", a0),
  hug: at("an airless hug", a0),
  insulator: at("Polyurethane foam is an insulator", a0),
  walls: at("lining house walls", a0),
  coolers: at("picnic coolers", a0),
  chokes: at("It chokes airflow", a0),
  heat: at("The heat your body is desperately", a0),
  nowhere: at("has nowhere to go", a0),
  rebounds: at("it rebounds straight back", a0),
};
export const ACT8_END = mid("straight back against your skin", "At 10 30 PM crisp sheets", a0);

/** Piecewise-linear map of `now` through the times `ts` onto the values `vs` (clamped at both ends). */
const interp = (now: number, ts: readonly number[], vs: readonly number[]) => {
  if (now <= ts[0]) return vs[0];
  for (let i = 1; i < ts.length; i++) if (now < ts[i]) return vs[i - 1] + ((vs[i] - vs[i - 1]) * (now - ts[i - 1])) / (ts[i] - ts[i - 1]);
  return vs[vs.length - 1];
};
const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_FOAM = { from: T8.two - 0.6, to: T8.two + 0.4 };
const BULB = { x: SLP.temp - 560, y: 700, r: 56 } as const;
const D_BULB = { from: T8.watch - 0.5, to: T8.watch + 0.5 };

// ================================================================== B · SLEEP world
const SLEEP_KEYS: readonly CamKey[] = [
  [D_FOAM.to, 1.1, SLP.attack, 520],
  [T8.flat - 0.4, 1.1, SLP.attack, 520],
  [T8.flat + 0.3, 1.0, (SLP.attack + SLP.cycle) / 2, 540],
  [T8.flat + 1.0, 1.0, SLP.cycle, 540],
  [T8.key - 0.4, 1.0, SLP.cycle, 540],
  [T8.key + 0.3, 1.0, (SLP.cycle + SLP.temp) / 2, 540],
  [T8.key + 1.0, 1.1, SLP.temp, 520],
  [D_BULB.from - 0.7, 1.1, SLP.temp, 520],
  [D_BULB.from - 0.1, 1.8, BULB.x + 40, BULB.y - 60],
  [D_BULB.from, 1.8, BULB.x + 40, BULB.y - 60],
];
const SleepBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s30 = FLOW.s30;
  const hot = ease(now, T8.attack, T8.attack + 1.2);
  const hp = interp(now, [T8.cycle, T8.light, T8.n3 - 0.4, T8.n3 + 0.4, T8.later, T8.remS + 0.3, T8.remS + 1.6], [0, 0.1, 0.34, 0.38, 0.62, 0.8, 1]);
  const level = 0.8 - 0.25 * ease(now, T8.core, T8.core + 1.6);
  const vent = ease(now, T8.hands, T8.hands + 0.8);
  const coreC = 1 - ease(now, T8.cools, T8.cools + 0.8);
  const hostO = now < T8.flat ? HOST_IN(now, D_FOAM.to - 0.2, T8.flat - 0.2) : now < T8.key ? HOST_IN(now, T8.flat + 1.0, T8.key - 0.1) : 0;
  const hostX = now < T8.flat ? SLP.attack - 640 : SLP.cycle + 860;
  return (
    <SafeShot now={now} keys={SLEEP_KEYS} worldW={SLEEP_W} shot="bd-sleep8">
      <SleepWorld>
        {/* ---------------- ATTACK */}
        <T x={SLP.attack} y={220} t={now > T8.thermometer ? "THE HIDDEN THERMOMETER" : now > T8.attack ? "A THERMAL ATTACK" : "2:00 AM"} size={46} c={now > T8.attack && now < T8.thermometer ? "#e0301e" : PAL.navy} />
        <g>
          <rect x={SLP.attack - 560} y={290} width={230} height={100} rx={16} fill="#2a2f40" stroke="#1f1a17" strokeWidth={2.6} />
          <T x={SLP.attack - 445} y={360} t="2:00" size={56} c="#7cf2c3" />
        </g>
        <HotMattress x={SLP.attack + 20} y={600} w={1000} hot={hot} now={now} />
        {now > T8.thermometer - 0.2 && (
          <g opacity={ease(now, T8.thermometer - 0.2, T8.thermometer + 0.3)}>
            <ellipse cx={SLP.attack + 380} cy={400} rx={150} ry={110} fill="#f6b6c8" stroke="#1f1a17" strokeWidth={3} />
            <path d={`M ${SLP.attack + 380} 300 L ${SLP.attack + 380} 500`} stroke="#d77fa0" strokeWidth={5} />
            <Thermo x={SLP.attack + 380} y={430} h={200} level={0.7} s={0.6} />
          </g>
        )}
        {/* ---------------- CYCLE board */}
        <T x={SLP.cycle} y={220} t="THE 90-MINUTE CYCLE" size={46} c="#ffffff" o={ease(now, T8.cycle - 0.2, T8.cycle + 0.3)} />
        <g opacity={ease(now, T8.cycle - 0.2, T8.cycle + 0.3)}>
          <Hypnogram p={hp} />
        </g>
        {now > T8.heart && (
          <g opacity={ease(now, T8.heart, T8.heart + 0.3)}>
            <HeartIcon x={hypX(0.24) - 70} y={660} beat={Math.max(0, Math.sin(now * 3.4))} />
          </g>
        )}
        {now > T8.spindles && (
          <g opacity={ease(now, T8.spindles, T8.spindles + 0.3)}>
            <Spindle x={hypX(0.24) + 70} y={660} />
          </g>
        )}
        <T x={hypX(0.24)} y={760} t={now > T8.skills ? "SKILLS LOCKED IN" : ""} size={30} c="#c9d6ff" />
        {now > T8.gh && (
          <g opacity={ease(now, T8.gh, T8.gh + 0.3)}>
            <circle cx={hypX(0.5) - 110} cy={660} r={36} fill="#ffd23f" stroke="#1f1a17" strokeWidth={2.4} />
            <T x={hypX(0.5) - 110} y={672} t="GH" size={28} c={PAL.navy} />
          </g>
        )}
        {now > T8.immunity && (
          <g opacity={ease(now, T8.immunity, T8.immunity + 0.3)}>
            <Shield x={hypX(0.5)} y={660} />
          </g>
        )}
        {now > T8.glymph && (
          <g opacity={ease(now, T8.glymph, T8.glymph + 0.3)}>
            <Flush x={hypX(0.5) + 120} y={650} now={now} />
          </g>
        )}
        <T x={hypX(0.5)} y={760} t={now > T8.glymph ? "GROWTH · IMMUNITY · FLUSH" : now > T8.gh ? "DEEP REPAIR" : ""} size={30} c="#c9d6ff" />
        {now > T8.dreams && (
          <g opacity={ease(now, T8.dreams, T8.dreams + 0.3)}>
            <DreamLinks x={hypX(0.9)} y={660} />
          </g>
        )}
        <T x={hypX(0.9)} y={760} t={now > T8.sting ? "DREAMS · LESS STING" : ""} size={30} c="#c9d6ff" />
        {/* ---------------- TEMP */}
        <T x={SLP.temp - 300} y={220} t={now > T8.drop ? "THE KEY: A TEMPERATURE DROP" : ""} size={44} c={PAL.navy} />
        <Thermo x={BULB.x} y={BULB.y - 20} h={380} level={level} />
        <T x={BULB.x} y={810} t="CORE TEMP" size={28} c={PAL.navy} o={ease(now, T8.key + 0.6, T8.key + 1.0)} />
        <T x={SLP.temp - 200} y={330} t={now > T8.fahr ? "−1 °C  (≈ −2 °F)" : now > T8.celsius ? "−1 °C" : ""} size={36} c={PAL.blue} />
        <T x={SLP.temp - 200} y={400} t={now > T8.pump ? "HEAT OUT OF THE TORSO" : ""} size={26} c={PAL.navy} />
        <T x={SLP.temp - 200} y={450} t={now > T8.hands ? "HANDS · FEET · SKIN" : ""} size={26} c="#e0601f" />
        <T x={SLP.temp - 200} y={500} t={now > T8.distal ? "DISTAL VASODILATION" : ""} size={26} c="#e0601f" />
        <HeatBody x={SLP.temp + 150} y={800} vent={vent} core={coreC} now={now} />
        <T x={SLP.temp + 520} y={640} t={now > T8.cools ? "THE CORE COOLS" : ""} size={30} c={PAL.blue} />
        {s30 && now > T8.distal && <MaskedClip now={now} at={T8.distal} src={s30} p={pop(now, T8.distal)} shape={{ kind: "rect", x: SLP.temp + 540, y: 330, w: 340, h: 191, rx: 12 }} rim={PAL.paper} />}
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={hostX > SLP.cycle ? -1 : 1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </SleepWorld>
    </SafeShot>
  );
};
const SleepScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SleepBody now={now} />
    <Pill x={960} y={1000} t="ON YOUR SLEEP ARCHITECTURE ITSELF" p={box(now, T8.architecture, T8.flat - 0.4)} size={36} fill="#ffe1dc" />
    <Pill x={960} y={1000} t="NOT FLAT UNCONSCIOUSNESS" p={box(now, T8.flat + 0.6, T8.light)} fill="#eaf2ff" />
    <Pill x={960} y={1000} t="TO FALL ASLEEP + GO DEEP" p={box(now, T8.smoothly, T8.pump)} fill="#eaf2ff" />
  </>
);

// ================================================================== C · HEAT world
export const HEAT_KEYS: readonly CamKey[] = [
  [D_BULB.to, 1.1, HEAT.bed, 520],
  [T8.insulator - 0.4, 1.1, HEAT.bed, 520],
  [T8.insulator + 0.3, 1.0, (HEAT.bed + HEAT.ins) / 2, 540],
  [T8.insulator + 1.0, 1.1, HEAT.ins, 520],
  [T8.heat - 0.4, 1.1, HEAT.ins, 520],
  [T8.heat + 0.3, 1.0, (HEAT.bed + HEAT.ins) / 2, 540],
  [T8.heat + 1.0, 1.1, HEAT.bed, 520],
  [ACT8_END, 1.1, HEAT.bed, 520],
];
const BED_TOP = 600;
export const HeatBody8: React.FC<{ readonly now: number }> = ({ now }) => {
  const s31 = FLOW.s31;
  const s32 = FLOW.s32;
  const seal = ease(now, T8.within, T8.hug + 0.6);
  const warm = ease(now, T8.soften, T8.soften + 1.2);
  const bounce = ease(now, T8.nowhere, T8.nowhere + 0.6);
  const hostO = now < T8.insulator ? HOST_IN(now, D_BULB.to + 0.2, T8.insulator - 0.2) : now < T8.heat ? HOST_IN(now, T8.insulator + 1.0, T8.heat - 0.2) : HOST_IN(now, T8.heat + 1.0, 1e9);
  const hostX = now > T8.insulator && now < T8.heat ? HEAT.ins + 740 : HEAT.bed + 740;
  return (
    <SafeShot now={now} keys={HEAT_KEYS} worldW={HEAT_W} shot="bd-heat8">
      <HeatWorld>
        {/* ---------------- BED */}
        <CapsuleBody x={HEAT.bed + 40} y={BED_TOP - 34 + 16 * warm} s={1.0} pts={bodyPts()} c="#6f7fd0" />
        <FoamStack x={HEAT.bed} top={BED_TOP} w={1180} seal={seal} heat={Math.max(warm * 0.6, bounce)} now={now} />
        <T x={HEAT.bed} y={250} t={now > T8.sensitive ? "MEMORY FOAM: SOFTENS WITH BODY HEAT" : "THICK FOAM · PLUSH PADS · HEAVY COMFORTER"} size={34} c={PAL.navy} o={ease(now, D_BULB.to, D_BULB.to + 0.4)} />
        <Timer x={HEAT.bed + 700} y={330} p={box(now, T8.within, T8.insulator)} t="20 MIN" hand={clamp01((now - T8.within) / 2) * 0.33} />
        <T x={HEAT.bed - 140} y={380} t={now > T8.hug ? "AN AIRLESS HUG" : ""} size={40} c="#e0601f" />
        {/* heat trying to leave, bouncing back off the comforter */}
        {bounce > 0.01 &&
          [-300, -60, 180].map((dx, i) => (
            <g key={dx} opacity={bounce}>
              <path d={`M ${HEAT.bed + dx} ${BED_TOP - 60} Q ${HEAT.bed + dx + 40} ${BED_TOP - 170 - 10 * Math.sin(now * 4 + i)} ${HEAT.bed + dx + 80} ${BED_TOP - 60}`} fill="none" stroke="#ff4d2e" strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${HEAT.bed + dx + 64} ${BED_TOP - 84} L ${HEAT.bed + dx + 82} ${BED_TOP - 56} L ${HEAT.bed + dx + 98} ${BED_TOP - 86}`} fill="none" stroke="#ff4d2e" strokeWidth={8} strokeLinecap="round" />
            </g>
          ))}
        {s32 && now > T8.rebounds - 0.2 && <MaskedClip now={now} at={T8.rebounds} src={s32} p={pop(now, T8.rebounds - 0.2)} shape={{ kind: "rect", x: HEAT.bed + 560, y: 360, w: 360, h: 203, rx: 12 }} rim={PAL.paper} />}
        {/* ---------------- INSULATION */}
        <T x={HEAT.ins - 380} y={820} t={now > T8.walls ? "HOUSE WALLS" : ""} size={32} c={PAL.navy} />
        <Cooler x={HEAT.ins + 300} y={640} p={pop(now, T8.coolers)} />
        <T x={HEAT.ins + 300} y={820} t={now > T8.coolers ? "PICNIC COOLERS" : ""} size={32} c={PAL.navy} />
        {s31 && now > T8.insulator + 0.8 && <MaskedClip now={now} at={T8.insulator + 0.8} src={s31} p={box(now, T8.insulator + 0.8, T8.heat - 0.3)} shape={{ kind: "rect", x: HEAT.ins + 300, y: 290, w: 360, h: 203, rx: 12 }} rim={PAL.paper} />}
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </HeatWorld>
    </SafeShot>
  );
};
export const HeatScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <HeatBody8 now={now} />
    <Pill x={960} y={96} t="POLYURETHANE FOAM = AN INSULATOR" p={box(now, T8.insulator, T8.chokes)} fill="#fff1d6" />
    <Pill x={960} y={96} t="IT CHOKES AIRFLOW" p={box(now, T8.chokes, T8.heat)} fill="#ffe1dc" />
    <Pill x={960} y={96} t="THE HEAT HAS NOWHERE TO GO" p={box(now, T8.nowhere, T8.rebounds + 0.8)} fill="#ffe1dc" />
    <Stamp now={now} at={T8.rebounds + 0.6} x={960} y={965} t="IT BOUNCES BACK ONTO YOUR SKIN" size={40} rot={-4} c="#e0301e" />
  </>
);

// ================================================================== scenes
const FOAM_GATE = { x: TET.floor + 440 - 300, y: 600, w: 600, h: 170 } as const;
export const ACT8_SCENES = [
  mkScene("B8-Price", ACT7_END, D_FOAM.from, TetScene),
  crossScene("B8-FoamDive", D_FOAM.from, D_FOAM.to, {
    outer: TetScene,
    inner: SleepScene,
    portal: gateRect(TET_KEYS, D_FOAM.from, TET_W, FOAM_GATE.x, FOAM_GATE.y, FOAM_GATE.w, FOAM_GATE.h, 20),
    innerBg: "#e9eefb",
  }),
  mkScene("B8-Sleep", D_FOAM.to, D_BULB.from, SleepScene),
  crossScene("B8-BulbDive", D_BULB.from, D_BULB.to, {
    outer: SleepBody,
    inner: HeatScene,
    portal: gateCircle(SLEEP_KEYS, D_BULB.from, SLEEP_W, BULB.x, BULB.y, BULB.r),
    rim: "#ff6b3d",
    flash: "#fff3e2",
    innerBg: "#e6e1f5",
    lines: true,
  }),
  mkScene("B8-Heat", D_BULB.to, ACT8_END, HeatScene),
];

export const ACT8_SFX: SfxCue[] = [
  cue(T8.price, "pop-small"),
  cue(D_FOAM.from + 0.05, "whoosh"),
  cue(T8.attack, "neuron-zap", 0.4),
  cue(T8.architecture, "pop-small"),
  cue(T8.thermometer, "ding"),
  cue(T8.flat + 0.3, "whoosh-soft"),
  cue(T8.cycle, "sparkle-twinkle"),
  cue(T8.light, "click"),
  cue(T8.n2, "pop-small"),
  cue(T8.heart, "pop-small"),
  cue(T8.spindles, "click"),
  cue(T8.n3, "pop-small"),
  cue(T8.gh, "pop-small"),
  cue(T8.immunity, "pop-small"),
  cue(T8.glymph, "drip"),
  cue(T8.remS, "pop-small"),
  cue(T8.dreams, "sparkle-twinkle"),
  cue(T8.key + 0.3, "whoosh-soft"),
  cue(T8.drop, "ding"),
  cue(T8.core, "swipe"),
  cue(T8.celsius, "pop-small"),
  cue(T8.pump, "click"),
  cue(T8.hands, "pop-small"),
  cue(T8.distal, "pop"),
  cue(T8.cools, "ding"),
  cue(D_BULB.from + 0.05, "whoosh"),
  cue(T8.pads, "pop-small"),
  cue(T8.comforters, "swipe"),
  cue(T8.sensitive, "click"),
  cue(T8.within, "clock-tick"),
  cue(T8.hug, "boing"),
  cue(T8.insulator + 0.3, "whoosh-soft"),
  cue(T8.walls, "pop-small"),
  cue(T8.coolers, "pop"),
  cue(T8.chokes, "click"),
  cue(T8.heat + 0.3, "whoosh-soft"),
  cue(T8.nowhere, "boing"),
  cue(T8.rebounds + 0.6, "slam", 0.35),
];
