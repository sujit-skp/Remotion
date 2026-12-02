// Story 16 · ACT 7 = PART 7 ("And here is the sneakiest twist…" → "…your spine conforms to the sag.") — Claude, 2026-12-02.
//  A  FOAM LAB (continues Part 6's bed shot: DIVE into the 4-inch pillow) (host): SENSORS — ultra-soft foam spreads the
//     pressure evenly, the skin sensors go numb, no roll-over cue · hop → TRENCH — memory foam molds like wet sand, a
//     body-shaped trench, climbing out takes conscious effort; not every 20 minutes but frozen half-twisted for hours · hop →
//     STUDY (2021) — overnight video in people's homes (Flow s27 on the monitor), waking-pain vs pain-free sleepers:
//     more time in rotated postures, longer frozen stretches (relative bars, no numbers), poorer sleep, morning stiffness →
//     DIVE into the monitor →
//  B  TETLEY world (host): JOURNAL — British Medical Journal 2000, Michael Tetley, wild primates + ground-dwelling nomads,
//     no mattresses, no lofty pillows · hop → NEST — a mountain gorilla, head on its forearm (Flow s28), NO down pillow;
//     lower rates of chronic back degeneration (relative) · hop → FLOOR — firm flat ground (Flow s29), a ground sleeper
//     seen from above: cheek on forearm, shoulder forward, neck in mild traction, bent hips + knees · ribs: on the floor
//     every inhale pushes back into the thoracic spine vs on soft foam the ribs sink, nothing mobilizes.
//     Part 8 continues on this FLOOR station shot ("And twisting your skeleton isn't even the only price…").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, BED_HEAD, PIL_KEYS, PillowScene } from "./act6";
import { Pill } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { NoSign, T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CapsuleBody, PIL_W, Timer } from "./lib/sets6";
import { DownPillow, FOAM, FOAM_W, FoamLab, FoamTrench, GorillaNest, GroundSleeper, JournalCard, NightCam, RelBars, RibsOnSurface, SkinSensors, TET, TET_W, TetleyWorld } from "./lib/sets7";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT6_END;
export const T7 = {
  twist: at("the sneakiest twist", a0),
  morning: at("morning back pain", a0),
  ultra: at("ultra soft foam spreads pressure", a0),
  evenly: at("so evenly", a0),
  numbs: at("it numbs the skin sensors", a0),
  roll: at("cue you to roll over", a0),
  worse: at("Worse viscoelastic foam", a0),
  sand: at("like wet sand", a0),
  effort: at("forcing conscious effort", a0),
  trench: at("body shaped trench", a0),
  twenty: at("shifting every twenty minutes", a0),
  frozen: at("stay frozen in a half twisted posture", a0),
  hours: at("posture for hours", a0),
  y2021: at("In 2021 researchers", a0),
  homes: at("in peoples homes", a0),
  video: at("overnight video monitoring", a0),
  compare: at("to compare adults", a0),
  painFree: at("pain free sleepers", a0),
  suffering: at("People suffering from waking", a0),
  trapped: at("far more time trapped", a0),
  rotated: at("provocative rotated postures", a0),
  rigid: at("rigid immobility", a0),
  poorer: at("poorer sleep quality", a0),
  stiffness: at("morning stiffness", a0),
  contrast: at("Contrast that with", a0),
  tetley: at("Michael Tetley", a0),
  bmj: at("British Medical Journal", a0),
  y2000: at("Journal in 2000", a0),
  decades: at("Tetley spent decades", a0),
  clinics: at("rarely seen in spine clinics", a0),
  primates: at("wild primates and traditional", a0),
  nomads: at("ground dwelling nomadic societies", a0),
  never: at("who never used mattresses", a0),
  gorilla: at("mountain gorilla", a0),
  downPillow: at("a down pillow", a0),
  neither: at("Neither had Tetley", a0),
  reported: at("Yet Tetley reported", a0),
  lower: at("strikingly lower rates", a0),
  industrial: at("industrialized populations", a0),
  firm: at("On firm flat ground", a0),
  settles: at("settles instinctively", a0),
  side: at("Lying on their side sleepers", a0),
  cheek: at("rest their cheek on a rotated forearm", a0),
  shoulder: at("tuck the lower shoulder forward", a0),
  traction: at("mild traction", a0),
  hips: at("bent hips and knees", a0),
  ribcage: at("what happens to your ribcage", a0),
  inhale: at("every inhale presses", a0),
  counter: at("rhythmic counter pressure", a0),
  thoracic: at("thoracic vertebrae", a0),
  hundreds: at("hundreds of times a night", a0),
  mobilizes: at("the floor gently mobilizes", a0),
  tissue: at("connective tissue", a0),
  softFoam: at("On soft foam your ribs sink", a0),
  zero: at("zero pushback", a0),
  nothing: at("Nothing mobilizes", a0),
  suspended: at("suspended in stagnant foam", a0),
  sag: at("conforms to the sag", a0),
};
export const ACT7_END = mid("conforms to the sag", "And twisting your skeleton", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_TWIST = { from: ACT6_END, to: ACT6_END + 1.0 };
const D_SCREEN = { from: T7.contrast - 0.5, to: T7.contrast + 0.5 };
const SCREEN = { x: FOAM.study - 250, y: 220, w: 500, h: 300 } as const;
const PILLOW_GATE = { x: BED_HEAD.x + (-250 - 92) * 1.2 - 120, y: 528, w: 240, h: 120 } as const;

// ================================================================== A · FOAM LAB
const FOAM_KEYS: readonly CamKey[] = [
  [D_TWIST.to, 1.1, FOAM.sensors, 520],
  [T7.worse - 0.4, 1.1, FOAM.sensors, 520],
  [T7.worse + 0.3, 1.0, (FOAM.sensors + FOAM.trench) / 2, 540],
  [T7.worse + 1.0, 1.1, FOAM.trench, 520],
  [T7.y2021 - 0.4, 1.1, FOAM.trench, 520],
  [T7.y2021 + 0.3, 1.0, (FOAM.trench + FOAM.study) / 2, 540],
  [T7.y2021 + 1.0, 1.1, FOAM.study, 520],
  [D_SCREEN.from - 0.7, 1.1, FOAM.study, 520],
  [D_SCREEN.from - 0.1, 1.7, FOAM.study, SCREEN.y + SCREEN.h / 2 + 10],
  [D_SCREEN.from, 1.7, FOAM.study, SCREEN.y + SCREEN.h / 2 + 10],
];
const TWIST_PTS = (k: number) =>
  [
    [-250, -58 - 30 * k],
    [-130, -60 - 24 * k],
    [-10, -52 + 10 * k],
    [90, -54 + 34 * k],
    [290, -60 + 10 * k],
    [470, -48 - 20 * k],
  ] as const;
const FoamBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s27 = FLOW.s27;
  const even = ease(now, T7.evenly, T7.evenly + 0.8);
  const numb = ease(now, T7.numbs, T7.numbs + 0.6);
  const depth = ease(now, T7.worse, T7.sand + 0.8);
  const twist = ease(now, T7.frozen, T7.frozen + 0.8);
  const tx = FOAM.trench - 60;
  const hostO = HOST_IN(now, D_TWIST.to - 0.2, T7.worse - 0.2);
  return (
    <SafeShot now={now} keys={FOAM_KEYS} worldW={FOAM_W} shot="bd-foam7">
      <FoamLab>
        {/* ---------------- SENSORS */}
        <T x={FOAM.sensors} y={220} t={now > T7.ultra ? "ULTRA-SOFT FOAM: EVEN PRESSURE" : "THE SNEAKIEST TWIST"} size={42} c={PAL.navy} />
        <SkinSensors x={FOAM.sensors + 60} y={470} numb={numb} even={even} now={now} />
        <T x={FOAM.sensors - 430} y={505} t="SKIN SENSORS" size={28} c={PAL.navy} anchor="end" o={ease(now, T7.ultra, T7.ultra + 0.4)} />
        <T x={FOAM.sensors + 60} y={760} t={now > T7.numbs ? "SENSORS GO NUMB" : ""} size={36} c="#e0601f" />
        {now > T7.roll && (
          <g opacity={ease(now, T7.roll, T7.roll + 0.3)}>
            <T x={FOAM.sensors + 60} y={310} t="ROLL-OVER CUE" size={34} c={PAL.navy} />
            <NoSign x={FOAM.sensors + 340} y={298} r={44} p={pop(now, T7.roll + 0.3)} />
          </g>
        )}
        {/* ---------------- TRENCH */}
        <T x={FOAM.trench} y={220} t={now > T7.sand ? "MEMORY FOAM = WET SAND" : "VISCOELASTIC FOAM"} size={44} c={PAL.navy} o={ease(now, T7.worse, T7.worse + 0.4)} />
        <CapsuleBody x={tx} y={560 + 60 * depth} s={1.0} pts={TWIST_PTS(twist)} c="#6f7fd0" spine={twist} bad={ease(now, T7.hours, T7.hours + 0.3)} />
        <FoamTrench x={FOAM.trench} y={560} depth={depth} />
        {now > T7.effort && now < T7.twenty && (
          <g opacity={ease(now, T7.effort, T7.effort + 0.3) * (1 - ease(now, T7.twenty - 0.4, T7.twenty))}>
            <path d={`M ${tx + 60} 470 L ${tx + 60} 330`} stroke="#e0601f" strokeWidth={12} strokeLinecap="round" />
            <path d={`M ${tx + 30} 360 L ${tx + 60} 320 L ${tx + 90} 360`} stroke="#e0601f" strokeWidth={12} fill="none" strokeLinecap="round" />
            <T x={tx + 60} y={300} t="CLIMB OUT = EFFORT" size={34} c="#e0601f" />
          </g>
        )}
        <T x={FOAM.trench} y={800} t={now > T7.trench ? "A BODY-SHAPED TRENCH" : ""} size={34} c={PAL.navy} o={1 - ease(now, T7.twenty - 0.4, T7.twenty)} />
        <Timer x={FOAM.trench + 560} y={300} p={box(now, T7.twenty, T7.y2021)} t={now > T7.frozen ? "FOR HOURS" : "EVERY 20 MIN"} hand={clamp01((now - T7.twenty) / 4) * 3} />
        {now > T7.frozen && <Mark x={FOAM.trench + 640} y={220} kind="cross" r={30 * Math.min(1, pop(now, T7.frozen))} />}
        <T x={FOAM.trench - 120} y={330} t={now > T7.frozen ? "FROZEN, HALF-TWISTED" : ""} size={36} c="#e0301e" />
        {/* ---------------- STUDY (2021) */}
        <T x={FOAM.study} y={196} t={now > T7.homes ? "2021 · SLEEP IN PEOPLE'S HOMES" : "2021"} size={34} c={PAL.navy} o={ease(now, T7.y2021, T7.y2021 + 0.4)} />
        {s27 && now > T7.y2021 + 0.6 && <MaskedClip now={now} at={T7.y2021 + 0.8} src={s27} p={pop(now, T7.y2021 + 0.6)} shape={{ kind: "rect", x: FOAM.study, y: SCREEN.y + SCREEN.h / 2, w: SCREEN.w - 24, h: SCREEN.h - 24, rx: 10 }} rim={PAL.paper} />}
        <NightCam x={FOAM.study - 560} y={420} p={pop(now, T7.video)} now={now} />
        <T x={FOAM.study - 560} y={340} t={now > T7.video ? "OVERNIGHT VIDEO" : ""} size={30} c={PAL.navy} />
        {now > T7.compare && (
          <g opacity={ease(now, T7.compare, T7.compare + 0.4)}>
            <rect x={FOAM.study + 330} y={280} width={34} height={34} rx={6} fill="#e0601f" stroke="#1f1a17" strokeWidth={2.4} />
            <T x={FOAM.study + 380} y={308} t="WAKING PAIN" size={28} c={PAL.navy} anchor="start" />
            <rect x={FOAM.study + 330} y={340} width={34} height={34} rx={6} fill={PAL.blue} stroke="#1f1a17" strokeWidth={2.4} opacity={ease(now, T7.painFree, T7.painFree + 0.3)} />
            <T x={FOAM.study + 380} y={368} t={now > T7.painFree ? "PAIN-FREE" : ""} size={28} c={PAL.navy} anchor="start" />
          </g>
        )}
        <RelBars x={FOAM.study} y={600} t="TIME IN TWISTED POSTURES" a={0.85 * ease(now, T7.trapped, T7.trapped + 0.8)} b={0.35 * ease(now, T7.trapped, T7.trapped + 0.8)} p={pop(now, T7.trapped)} />
        <RelBars x={FOAM.study} y={720} t="FROZEN STRETCHES" a={0.8 * ease(now, T7.rigid, T7.rigid + 0.8)} b={0.3 * ease(now, T7.rigid, T7.rigid + 0.8)} p={pop(now, T7.rigid)} />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={FOAM.sensors - 600} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </FoamLab>
    </SafeShot>
  );
};
const FoamScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <FoamBody now={now} />
    <Pill x={960} y={1000} t="NOT EVERY 20 MINUTES" p={box(now, T7.twenty, T7.frozen)} fill="#fff1d6" />
    <Pill x={960} y={1000} t="+ POORER SLEEP · MORNING STIFFNESS" p={box(now, T7.poorer, D_SCREEN.from - 0.6)} size={36} fill="#ffe1dc" />
  </>
);

// ================================================================== B · TETLEY world
export const TET_KEYS: readonly CamKey[] = [
  [D_SCREEN.to, 1.1, TET.journal, 520],
  [T7.gorilla - 0.6, 1.1, TET.journal, 520],
  [T7.gorilla + 0.1, 1.0, (TET.journal + TET.nest) / 2, 540],
  [T7.gorilla + 0.8, 1.1, TET.nest, 520],
  [T7.firm - 0.5, 1.1, TET.nest, 520],
  [T7.firm + 0.2, 1.0, (TET.nest + TET.floor) / 2, 540],
  [T7.firm + 0.9, 1.1, TET.floor, 520],
  [ACT7_END, 1.1, TET.floor, 520],
];
export const TetBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s28 = FLOW.s28;
  const s29 = FLOW.s29;
  const breath = 0.5 + 0.5 * Math.sin(now * 2.2);
  const phPose = box(now, T7.side, T7.ribcage);
  const phRibs = box(now, T7.ribcage, 1e9);
  const hostO = now < T7.gorilla ? HOST_IN(now, D_SCREEN.to + 0.2, T7.gorilla - 0.5) : now < T7.firm ? 0 : HOST_IN(now, T7.side + 0.3, 1e9);
  const hostX = now < T7.gorilla ? TET.journal - 600 : TET.floor - 730; // left of the floor board, clear of the soft-foam side
  return (
    <SafeShot now={now} keys={TET_KEYS} worldW={TET_W} shot="bd-tetley7">
      <TetleyWorld>
        {/* ---------------- JOURNAL */}
        <JournalCard x={TET.journal - 220} y={480} p={pop(now, T7.bmj)} />
        {now > T7.tetley && (
          <g opacity={ease(now, T7.tetley, T7.tetley + 0.4)}>
            <rect x={TET.journal + 40} y={220} width={560} height={140} rx={18} fill="#fff1d6" stroke="#1f1a17" strokeWidth={2.6} />
            <T x={TET.journal + 320} y={282} t="MICHAEL TETLEY" size={42} c={PAL.navy} />
            <T x={TET.journal + 320} y={334} t="BRITISH PHYSIOTHERAPIST" size={28} c="#c2560f" />
          </g>
        )}
        <T x={TET.journal + 320} y={430} t={now > T7.clinics ? "RARELY IN SPINE CLINICS:" : ""} size={30} c={PAL.navy} />
        {now > T7.primates && (
          <g opacity={ease(now, T7.primates, T7.primates + 0.3)}>
            <circle cx={TET.journal + 180} cy={530} r={52} fill="#3b3a3f" stroke="#1f1a17" strokeWidth={2.6} />
            <ellipse cx={TET.journal + 170} cy={544} rx={32} ry={26} fill="#8a7d74" stroke="#1f1a17" strokeWidth={2} />
            <T x={TET.journal + 180} y={630} t="WILD PRIMATES" size={28} c={PAL.navy} />
          </g>
        )}
        {now > T7.nomads && (
          <g opacity={ease(now, T7.nomads, T7.nomads + 0.3)}>
            <rect x={TET.journal + 370} y={540} width={180} height={40} rx={10} fill="#e9d8b4" stroke="#1f1a17" strokeWidth={2.6} />
            <path d={`M ${TET.journal + 360} 520 L ${TET.journal + 460} 470 L ${TET.journal + 560} 520`} fill="none" stroke="#7a5a3a" strokeWidth={8} strokeLinejoin="round" />
            <T x={TET.journal + 460} y={630} t="GROUND SLEEPERS" size={28} c={PAL.navy} />
          </g>
        )}
        <T x={TET.journal + 320} y={760} t={now > T7.never ? "NO MATTRESSES · NO LOFTY PILLOWS" : ""} size={30} c="#e0301e" />
        {/* ---------------- NEST */}
        <GorillaNest x={TET.nest} y={640} now={now} />
        {s28 && now > T7.gorilla + 0.6 && <MaskedClip now={now} at={T7.gorilla + 0.6} src={s28} p={box(now, T7.gorilla + 0.6, T7.reported)} shape={{ kind: "rect", x: TET.nest - 280, y: 300, w: 360, h: 203, rx: 12 }} rim={PAL.paper} />}
        <DownPillow x={TET.nest + 330} y={430} p={box(now, T7.downPillow, T7.reported)} />
        {now > T7.neither && now < T7.reported + 0.4 && <Mark x={TET.nest + 330} y={430} kind="cross" r={50 * Math.min(1, pop(now, T7.neither)) * (1 - ease(now, T7.reported, T7.reported + 0.35))} />}
        {now > T7.reported && (
          <g opacity={ease(now, T7.reported, T7.reported + 0.4)}>
            {/* high + narrow: clear of the gorilla's head and the moon */}
            <rect x={TET.nest - 520} y={170} width={940} height={260} rx={20} fill="#ffffff" stroke="#1f1a17" strokeWidth={2.6} opacity={0.95} />
            <T x={TET.nest - 300} y={286} t="GROUND SLEEPERS" size={26} c={PAL.navy} anchor="end" />
            <T x={TET.nest - 300} y={332} t="INDUSTRIALIZED" size={26} c={PAL.navy} anchor="end" />
            <RelBars x={TET.nest + 30} y={238} t="CHRONIC BACK DEGENERATION" a={0.25 * ease(now, T7.lower, T7.lower + 0.8)} b={0.85 * ease(now, T7.industrial, T7.industrial + 0.8)} p={1} />
            <T x={TET.nest - 50} y={400} t={now > T7.lower ? "STRIKINGLY LOWER (TETLEY'S REPORT)" : ""} size={26} c="#c2560f" />
          </g>
        )}
        {/* ---------------- FLOOR */}
        <T x={TET.floor} y={220} t={now > T7.ribcage ? "" : "FIRM, FLAT GROUND · NO PILLOW"} size={42} c={PAL.navy} o={ease(now, T7.firm, T7.firm + 0.4)} />
        {s29 && now > T7.firm + 0.6 && <MaskedClip now={now} at={T7.firm + 0.6} src={s29} p={box(now, T7.firm + 0.6, T7.side)} shape={{ kind: "rect", x: TET.floor, y: 500, w: 560, h: 315, rx: 14 }} rim={PAL.paper} />}
        <g opacity={phPose}>
          <GroundSleeper x={TET.floor} y={540} now={now} />
          <T x={TET.floor - 360} y={330} t={now > T7.cheek ? "CHEEK ON FOREARM" : ""} size={30} c="#c2560f" />
          <T x={TET.floor + 300} y={330} t={now > T7.hips ? "BENT HIPS + KNEES" : ""} size={30} c="#c2560f" />
          <T x={TET.floor} y={770} t={now > T7.traction ? "SHOULDER FORWARD · NECK IN MILD TRACTION" : now > T7.shoulder ? "LOWER SHOULDER FORWARD" : ""} size={30} c={PAL.navy} />
          <T x={TET.floor} y={810} t="(SEEN FROM ABOVE)" size={22} c="#7a7f8f" o={ease(now, T7.side, T7.side + 0.4)} />
        </g>
        <g opacity={phRibs}>
          <T x={TET.floor - 230} y={230} t="FIRM FLOOR" size={42} c={PAL.navy} />
          <RibsOnSurface x={TET.floor - 230} y={640} soft={false} breath={breath} arrows={ease(now, T7.counter, T7.counter + 0.5)} />
          <T x={TET.floor - 230} y={310} t={now > T7.inhale ? "EVERY INHALE PUSHES BACK" : ""} size={28} c={PAL.blue} />
          <T x={TET.floor - 230} y={355} t={now > T7.thoracic ? "INTO THE THORACIC SPINE" : ""} size={28} c={PAL.blue} />
          <T x={TET.floor - 230} y={780} t={now > T7.mobilizes ? "MID-BACK MOBILIZED" : ""} size={32} c="#2f8f4e" />
          {/* the soft-foam side waits dimmed (no half-empty board), lights up on its line */}
          <g opacity={0.3 + 0.7 * ease(now, T7.softFoam, T7.softFoam + 0.4)}>
            <T x={TET.floor + 440} y={230} t="SOFT FOAM" size={42} c={PAL.navy} />
            <RibsOnSurface x={TET.floor + 440} y={620} soft breath={breath} arrows={0} />
            <T x={TET.floor + 440} y={310} t={now > T7.zero ? "ZERO PUSHBACK" : ""} size={30} c="#e0301e" />
            <T x={TET.floor + 440} y={355} t={now > T7.nothing ? "NOTHING MOBILIZES" : ""} size={30} c="#e0301e" />
            <T x={TET.floor + 440} y={810} t={now > T7.sag ? "THE SPINE CONFORMS TO THE SAG" : ""} size={28} c={PAL.navy} />
          </g>
        </g>
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={hostX > TET.floor ? -1 : 1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </TetleyWorld>
    </SafeShot>
  );
};
export const TetScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <TetBody now={now} />
    <Pill x={960} y={96} t="SELF-CORRECTING POSTURES" p={box(now, T7.settles, T7.ribcage)} fill="#eaf7ee" />
    <Pill x={960} y={1000} t="HUNDREDS OF TIMES A NIGHT" p={box(now, T7.hundreds, T7.softFoam)} fill="#eaf2ff" />
    <Stamp now={now} at={T7.suspended} x={960} y={965} t="SUSPENDED IN STAGNANT FOAM" size={42} rot={-4} c="#7b3fa0" />
  </>
);

// the pillow-world pieces the dive starts from (part 6's last shot)
const pillowGate = gateRect(PIL_KEYS, D_TWIST.from, PIL_W, PILLOW_GATE.x, PILLOW_GATE.y, PILLOW_GATE.w, PILLOW_GATE.h, 30);

// ================================================================== scenes
export const ACT7_SCENES = [
  crossScene("B7-PillowDive", D_TWIST.from, D_TWIST.to, { outer: PillowScene, inner: FoamScene, portal: pillowGate, innerBg: "#fdf3e7" }),
  mkScene("B7-FoamLab", D_TWIST.to, D_SCREEN.from, FoamScene),
  crossScene("B7-ScreenDive", D_SCREEN.from, D_SCREEN.to, {
    outer: FoamBody,
    inner: TetScene,
    portal: gateRect(FOAM_KEYS, D_SCREEN.from, FOAM_W, SCREEN.x, SCREEN.y, SCREEN.w, SCREEN.h, 16),
    innerBg: "#f4efe6",
  }),
  mkScene("B7-Tetley", D_SCREEN.to, ACT7_END, TetScene),
];

export const ACT7_SFX: SfxCue[] = [
  cue(D_TWIST.from + 0.05, "whoosh"),
  cue(T7.twist + 0.4, "ding"),
  cue(T7.ultra, "pop-small"),
  cue(T7.evenly, "swipe"),
  cue(T7.numbs, "power-down", 0.5),
  cue(T7.roll + 0.3, "click"),
  cue(T7.worse + 0.3, "whoosh-soft"),
  cue(T7.sand, "boing"),
  cue(T7.effort, "pop-small"),
  cue(T7.trench, "pop-small"),
  cue(T7.twenty, "clock-tick"),
  cue(T7.frozen, "click"),
  cue(T7.hours, "pop"),
  cue(T7.y2021 + 0.3, "whoosh-soft"),
  cue(T7.video, "click"),
  cue(T7.compare, "pop-small"),
  cue(T7.painFree, "pop-small"),
  cue(T7.trapped, "swipe"),
  cue(T7.rigid, "swipe"),
  cue(T7.poorer, "pop-small"),
  cue(D_SCREEN.from + 0.05, "whoosh"),
  cue(T7.bmj, "pop"),
  cue(T7.tetley, "ding"),
  cue(T7.primates, "pop-small"),
  cue(T7.nomads, "pop-small"),
  cue(T7.never, "click"),
  cue(T7.gorilla + 0.1, "whoosh-soft"),
  cue(T7.downPillow, "pop"),
  cue(T7.neither, "click"),
  cue(T7.reported, "pop-small"),
  cue(T7.lower, "swipe"),
  cue(T7.firm + 0.2, "whoosh-soft"),
  cue(T7.settles, "ding"),
  cue(T7.side, "pop-small"),
  cue(T7.cheek, "pop-small"),
  cue(T7.traction, "pop-small"),
  cue(T7.hips, "pop-small"),
  cue(T7.ribcage, "swipe"),
  cue(T7.counter, "pop-small"),
  cue(T7.hundreds, "ding"),
  cue(T7.softFoam, "boing"),
  cue(T7.nothing, "click"),
  cue(T7.suspended, "slam", 0.35),
];
