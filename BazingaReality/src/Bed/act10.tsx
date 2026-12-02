// Story 16 · ACT 10 = PART 10 ("Wrist monitors and climate sensors…" → "…between Week Three and Month Three.") — Claude, 2026-12-02.
//  A  (continues Part 9's FIELD station) → DIVE into the camp photo (Flow s35) →
//  B  CURVE world: SENSORS (host) — wrist monitors + climate sensors; chronic insomnia virtually absent; no native word for
//     it (San, Tsimane) · hop → CURVE board — not just sunset: the nighttime temperature drop; asleep as the air cools,
//     sleep down the curve, wake near the coldest pre-dawn trough (Flow s36); modern bedrooms flatten it + heat-trapping
//     foam · hop → HQ (host) — stimulus control: phone, email, shows, snacks, worries → the bed becomes a headquarters for
//     rumination (Flow s37); on a floor mat you won't; two weeks → reset; only when the eyes are heavy (Flow s38); DOWN
//     MEANS OFF · hop → CTA (host) — like + subscribe; the road ahead: Night 1 → Week 1 → Week 3 → Month 3, with a small
//     brain marker at Nights 4–5 = the gateway Part 11 dives into.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT9_END, FLOOR_KEYS, FloorScene9 } from "./act9";
import { Pill } from "./lib/actui";
import { Stamp, cue, mid } from "./lib/cards";
import { HOST_S, PAL } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { NoSign, T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CRV, CURVE_W, ClimateSensor, CurveWorld, LikeSub, MailIcon, NightCurve, PhoneIcon, ROAD, Road, SimpleBed, SnackIcon, TvIcon, WristBand, chartX } from "./lib/sets10";
import { FLOOR_W, FLR } from "./lib/sets9";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT9_END;
export const T10 = {
  wrist: at("Wrist monitors and climate sensors", a0),
  insomnia: at("Chronic insomnia was virtually absent", a0),
  word: at("didnt even have a native word", a0),
  anchored: at("what tightly anchored their sleep", a0),
  sunset: at("wasnt just sunset", a0),
  drop: at("steady nighttime temperature drop", a0),
  fell: at("They fell asleep reliably", a0),
  down: at("slept cleanly down the cooling curve", a0),
  woke: at("woke near the coldest pre dawn trough", a0),
  modern: at("Modern bedrooms flattened that cooling slope", a0),
  wrapping: at("wrapping our bodies in heat trapping foam", a0),
  force: at("One more psychological force", a0),
  stimulus: at("stimulus control", a0),
  think: at("Think about everything you do in bed", a0),
  scrolling: at("scrolling answering emails", a0),
  emails: at("answering emails streaming", a0),
  streaming: at("streaming shows", a0),
  snacking: at("snacking rehearsing", a0),
  worries: at("rehearsing tomorrows worries", a0),
  repeat: at("Repeat screens dopamine hits", a0),
  rewrites: at("your brain rewrites what bed means", a0),
  hq: at("cozy headquarters", a0),
  tryMat: at("Try answering emails and snacking", a0),
  wont: at("You wont", a0),
  refuses: at("A floor mat refuses", a0),
  twoWeeks: at("Within two weeks of abandoning", a0),
  heavy: at("eyes are truly heavy", a0),
  downOff: at("down means off", a0),
  cta: at("If that link between trapped heat", a0),
  trapped: at("trapped heat foam insulation", a0),
  foamIns: at("foam insulation and your", a0),
  switches: at("brains sleep switches", a0),
  like: at("tap like and subscribe", a0),
  subscribe: at("and subscribe so you never miss", a0),
  because: at("Because once you survive", a0),
  firstWeek: at("the bruised first week", a0),
  profound: at("something far more profound", a0),
  week3: at("between Week Three and Month Three", a0),
};
export const ACT10_END = mid("Week Three and Month Three", "Around Night Four or Five", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_PHOTO = { from: ACT9_END, to: ACT9_END + 1.0 };
/** the brain marker on the road (Part 11 dives into it) */
export const BRAIN_MARK = { x: lerp(ROAD.x0, ROAD.x1, 0.15), y: ROAD.y - 110, r: 50 } as const;

// ================================================================== CURVE world
export const CURVE_KEYS: readonly CamKey[] = [
  [D_PHOTO.to, 1.1, CRV.sensors, 520],
  [T10.anchored - 0.4, 1.1, CRV.sensors, 520],
  [T10.anchored + 0.3, 1.0, (CRV.sensors + CRV.curve) / 2, 540],
  [T10.anchored + 1.0, 1.05, CRV.curve, 540],
  [T10.force - 0.4, 1.05, CRV.curve, 540],
  [T10.force + 0.3, 1.0, (CRV.curve + CRV.hq) / 2, 540],
  [T10.force + 1.0, 1.1, CRV.hq, 520],
  [T10.cta - 0.4, 1.1, CRV.hq, 520],
  [T10.cta + 0.3, 1.0, (CRV.hq + CRV.cta) / 2, 540],
  [T10.cta + 1.0, 1.1, CRV.cta, 520],
  [ACT10_END, 1.1, CRV.cta, 520],
];
const BED_X = CRV.hq - 200; // clear of the host's wand (he stands at hq − 720)
const MAT_X = CRV.hq + 470;
export const CurveBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s36 = FLOW.s36;
  const s37 = FLOW.s37;
  const s38 = FLOW.s38;
  const icons = (t: number) => box(now, t, T10.hq - 0.2);
  const hostO = now < T10.anchored ? HOST_IN(now, D_PHOTO.to + 0.2, T10.anchored - 0.2) : now < T10.force ? 0 : now < T10.cta ? HOST_IN(now, T10.force + 1.0, T10.cta - 0.2) : HOST_IN(now, T10.cta + 1.0, 1e9);
  const hostX = now < T10.anchored ? CRV.sensors + 780 : now < T10.cta ? CRV.hq - 720 : CRV.cta - 600;
  return (
    <SafeShot now={now} keys={CURVE_KEYS} worldW={CURVE_W} shot="bd-curve10">
      <CurveWorld>
        {/* ---------------- SENSORS */}
        <T x={CRV.sensors} y={220} t="WRIST MONITORS + CLIMATE SENSORS" size={40} c={PAL.navy} />
        <WristBand x={CRV.sensors - 380} y={500} p={pop(now, T10.wrist)} now={now} />
        <ClimateSensor x={CRV.sensors - 60} y={500} p={pop(now, T10.wrist + 0.5)} />
        <T x={CRV.sensors + 360} y={360} t={now > T10.insomnia ? "CHRONIC INSOMNIA:" : ""} size={34} c={PAL.navy} />
        <T x={CRV.sensors + 360} y={420} t={now > T10.insomnia ? "VIRTUALLY ABSENT" : ""} size={40} c="#2f8f4e" />
        {now > T10.word && (
          <g opacity={ease(now, T10.word, T10.word + 0.3)}>
            <rect x={CRV.sensors + 200} y={520} width={320} height={110} rx={50} fill="#ffffff" stroke="#1f1a17" strokeWidth={2.6} />
            <T x={CRV.sensors + 360} y={590} t="INSOMNIA?" size={38} c={PAL.navy} />
            <NoSign x={CRV.sensors + 360} y={575} r={66} p={pop(now, T10.word + 0.4)} />
            <T x={CRV.sensors + 320} y={690} t="NO NATIVE WORD (SAN · TSIMANE)" size={30} c="#c2560f" />
          </g>
        )}
        {/* ---------------- CURVE */}
        <T x={CRV.curve - 200} y={220} t="THE COOLING CURVE" size={42} c="#ffffff" o={ease(now, T10.anchored + 0.6, T10.anchored + 1.0)} />
        <NightCurve p={ease(now, T10.drop - 0.4, T10.woke + 1.0)} sleep={ease(now, T10.fell, T10.down + 0.6)} flat={ease(now, T10.modern, T10.modern + 1.4)} />
        <T x={chartX(0.25)} y={590} t={now > T10.fell ? "ASLEEP AS IT COOLS" : ""} size={28} c="#c9d6ff" />
        <T x={chartX(0.8)} y={695} t={now > T10.woke ? "WAKE AT THE COLDEST" : ""} size={28} c="#7fd1ff" />
        <T x={CRV.curve} y={800} t={now > T10.wrapping ? "MODERN ROOMS: FLAT + HEAT-TRAPPING FOAM" : now > T10.modern ? "MODERN ROOMS: ONE STATIC TEMPERATURE" : ""} size={28} c="#ffb48a" />
        {s36 && now > T10.woke - 0.3 && <MaskedClip now={now} at={T10.woke - 0.3} src={s36} p={box(now, T10.woke - 0.3, T10.force - 0.5)} shape={{ kind: "rect", x: CRV.curve + 480, y: 280, w: 340, h: 191, rx: 12 }} rim={PAL.paper} />}
        {/* ---------------- HQ */}
        <T x={CRV.hq} y={220} t={now > T10.stimulus ? "STIMULUS CONTROL" : "ONE MORE FORCE"} size={44} c={PAL.navy} o={ease(now, T10.force + 0.6, T10.force + 1.0)} />
        <SimpleBed x={BED_X} floor={820} />
        <PhoneIcon x={BED_X - 220} y={380} p={icons(T10.scrolling)} />
        <MailIcon x={BED_X - 60} y={350} p={icons(T10.emails)} />
        <TvIcon x={BED_X + 110} y={360} p={icons(T10.streaming)} />
        <SnackIcon x={BED_X + 260} y={400} p={icons(T10.snacking)} />
        <T x={BED_X} y={480} t={now > T10.worries && now < T10.hq - 0.2 ? "+ TOMORROW'S WORRIES" : ""} size={28} c="#c2560f" />
        {s37 && now > T10.hq - 0.3 && <MaskedClip now={now} at={T10.hq - 0.3} src={s37} p={box(now, T10.hq - 0.3, T10.cta - 0.4)} shape={{ kind: "rect", x: BED_X, y: 380, w: 420, h: 236, rx: 12 }} rim={PAL.paper} />}
        <rect x={MAT_X - 260} y={804} width={520} height={16} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
        {now > T10.tryMat && now < T10.refuses + 0.4 && (
          <g opacity={ease(now, T10.tryMat, T10.tryMat + 0.3) * (1 - ease(now, T10.refuses, T10.refuses + 0.4))}>
            <MailIcon x={MAT_X - 110} y={700} p={1} />
            <SnackIcon x={MAT_X + 110} y={690} p={1} />
            <NoSign x={MAT_X} y={690} r={150} p={pop(now, T10.wont)} />
          </g>
        )}
        <T x={MAT_X} y={560} t={now > T10.refuses && now < T10.heavy ? "NOT A COUCH. NOT AN OFFICE." : ""} size={32} c={PAL.navy} />
        <T x={MAT_X} y={640} t={now > T10.twoWeeks && now < T10.heavy ? "2 WEEKS → RESET" : ""} size={36} c="#2f8f4e" />
        {s38 && now > T10.heavy - 0.3 && <MaskedClip now={now} at={T10.heavy - 0.3} src={s38} p={box(now, T10.heavy - 0.3, T10.cta - 0.4)} shape={{ kind: "rect", x: MAT_X, y: 520, w: 420, h: 236, rx: 12 }} rim={PAL.paper} />}
        {/* ---------------- CTA + the road ahead */}
        {/* recap chips on the CTA line, gone before like + subscribe pop */}
        {[
          { t: T10.trapped, s: "TRAPPED HEAT", x: CRV.cta - 460, w: 300, c: "#ffe1dc" },
          { t: T10.foamIns, s: "FOAM INSULATION", x: CRV.cta - 90, w: 360, c: "#fff1d6" },
          { t: T10.switches, s: "BRAIN'S SLEEP SWITCHES", x: CRV.cta + 370, w: 480, c: "#eaf2ff" },
        ].map((c) =>
          now > c.t && now < T10.like ? (
            <g key={c.s} opacity={ease(now, c.t, c.t + 0.3) * (1 - ease(now, T10.like - 0.4, T10.like))}>
              <rect x={c.x - c.w / 2} y={330} width={c.w} height={90} rx={28} fill={c.c} stroke="#1f1a17" strokeWidth={2.6} />
              <T x={c.x} y={388} t={c.s} size={32} c={PAL.navy} />
            </g>
          ) : null,
        )}
        <LikeSub x={CRV.cta + 120} y={360} like={pop(now, T10.like)} sub={pop(now, T10.subscribe)} />
        <T x={CRV.cta + 120} y={500} t={now > T10.subscribe + 0.8 && now < T10.because ? "NEVER MISS THE NEXT DEEP DIVE" : ""} size={30} c={PAL.navy} />
        <Road p={ease(now, T10.because, T10.because + 0.5)} lit={2 + 2 * ease(now, T10.week3, T10.week3 + 1.2)} />
        <T x={CRV.cta + 120} y={520} t={now > T10.profound ? "SOMETHING FAR MORE PROFOUND" : ""} size={32} c="#2f8f4e" />
        {now > T10.week3 + 0.6 && (
          <g opacity={ease(now, T10.week3 + 0.6, T10.week3 + 1.0)}>
            <circle cx={BRAIN_MARK.x} cy={BRAIN_MARK.y} r={BRAIN_MARK.r} fill="#f6b6c8" stroke="#1f1a17" strokeWidth={3} />
            <path d={`M ${BRAIN_MARK.x} ${BRAIN_MARK.y - 40} L ${BRAIN_MARK.x} ${BRAIN_MARK.y + 40}`} stroke="#d77fa0" strokeWidth={4} />
            <T x={BRAIN_MARK.x} y={BRAIN_MARK.y - 66} t="NIGHTS 4–5" size={28} c={PAL.navy} />
          </g>
        )}
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} facing={now < T10.anchored ? -1 : 1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </CurveWorld>
    </SafeShot>
  );
};
export const CurveScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <CurveBody now={now} />
    <Pill x={960} y={1000} t="NOT JUST SUNSET: THE TEMPERATURE DROP" p={box(now, T10.sunset, T10.fell)} size={34} fill="#eaf2ff" />
    <Pill x={960} y={1000} t="SCREENS · DOPAMINE · ANXIETY" p={box(now, T10.repeat, T10.hq)} fill="#ffe1dc" />
    <Pill x={960} y={1000} t="A COZY HQ FOR RUMINATION" p={box(now, T10.hq, T10.tryMat)} fill="#ffe1dc" />
    <Stamp now={now} at={T10.downOff} x={960} y={960} t="DOWN MEANS OFF" size={50} rot={-4} c="#2a9d8f" out={T10.cta - 0.4} />
  </>
);

// ================================================================== scenes
const PHOTO_GATE = { x: FLR.field - 380 - 240, y: 420 - 135, w: 480, h: 270 } as const;
export const ACT10_SCENES = [
  crossScene("B10-PhotoDive", D_PHOTO.from, D_PHOTO.to, {
    outer: FloorScene9,
    inner: CurveScene,
    portal: gateRect(FLOOR_KEYS, D_PHOTO.from, FLOOR_W, PHOTO_GATE.x, PHOTO_GATE.y, PHOTO_GATE.w, PHOTO_GATE.h, 12),
    innerBg: "#f3efe4",
  }),
  mkScene("B10-Curve", D_PHOTO.to, ACT10_END, CurveScene),
];

export const ACT10_SFX: SfxCue[] = [
  cue(D_PHOTO.from + 0.05, "whoosh"),
  cue(T10.wrist, "click"),
  cue(T10.insomnia, "ding"),
  cue(T10.word + 0.4, "pop"),
  cue(T10.anchored + 0.3, "whoosh-soft"),
  cue(T10.drop, "swipe"),
  cue(T10.fell, "pop-small"),
  cue(T10.woke, "sparkle-twinkle"),
  cue(T10.modern, "swipe"),
  cue(T10.wrapping, "boing"),
  cue(T10.force + 0.3, "whoosh-soft"),
  cue(T10.stimulus, "ding"),
  cue(T10.scrolling, "pop-small"),
  cue(T10.emails, "pop-small"),
  cue(T10.streaming, "pop-small"),
  cue(T10.snacking, "pop-small"),
  cue(T10.worries, "pop-small"),
  cue(T10.rewrites, "neuron-zap", 0.4),
  cue(T10.hq, "pop"),
  cue(T10.tryMat, "pop-small"),
  cue(T10.wont, "click"),
  cue(T10.refuses, "swipe"),
  cue(T10.twoWeeks, "clock-tick"),
  cue(T10.heavy, "pop-small"),
  cue(T10.downOff, "slam", 0.35),
  cue(T10.cta + 0.3, "whoosh-soft"),
  cue(T10.like, "pop"),
  cue(T10.subscribe, "ding"),
  cue(T10.because, "swipe"),
  cue(T10.profound, "sparkle-twinkle"),
  cue(T10.week3 + 0.6, "pop-small"),
];
