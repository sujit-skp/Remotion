// Story 16 · ACT 11 = PART 11 ("Around Night Four or Five…" → "…protecting circulation without waking you.") — Claude, 2026-12-02.
//  A  (continues Part 10's road shot) → DIVE into the NIGHTS 4–5 brain marker →
//  B  MEND world: BRAIN (host) — the vigilant left hemisphere; an energy miser: the watch burns fuel + builds slow-wave
//     pressure; nothing attacks, floor sounds fade, the map updates → the night watch stands down, both halves back in sync ·
//     hop → REBOUND — a mild deep-sleep debt → slow-wave rebound around the end of Week 1 / start of Week 2: dense,
//     dream-rich sleep (Flow s39), waking clear-headed, fog wiped off the windshield (Flow s40) · hop → BODY — Week 3:
//     hip + shoulder soreness fades; not fragile ceramic but adaptive tissue (guitar fingertips, Flow s41); fascia + padding
//     adapt; weight spread on the broad flat surfaces; 50 shifts (Day 3) → a quiet turn every 30–40 minutes. The wall clock
//     on the BODY station is the gateway Part 12 dives into.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT10_END, BRAIN_MARK, CURVE_KEYS, CurveScene } from "./act10";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, PAL, Theo } from "./lib/cast";
import { MaskedClip } from "./lib/clip";
import { T } from "./lib/common";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { CURVE_W, Battery, Gauge, MEND_W, MND, MendWorld, Vase, Windshield } from "./lib/sets10";
import { WaveBrain } from "./lib/sets2";
import { CapsuleBody, Timer, bodyPts } from "./lib/sets6";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT10_END;
export const T11 = {
  nights45: at("Around Night Four or Five", a0),
  skull: at("happens inside your skull", a0),
  remember: at("Remember that vigilant left hemisphere", a0),
  miser: at("Your brain is an energy miser", a0),
  burns: at("on watch burns fuel", a0),
  pressure: at("silent slow wave sleep pressure", a0),
  several: at("After several nights on the floor", a0),
  attacks: at("once nothing attacks you", a0),
  acoustics: at("floor level acoustics fade", a0),
  hippo: at("your hippocampus updates", a0),
  standsDown: at("the night watch stands down", a0),
  sync: at("drops back into deep synchrony", a0),
  because: at("Because those first fragmented nights", a0),
  debt: at("a mild debt of deep sleep", a0),
  rebound: at("triggers slow wave rebound", a0),
  week1: at("Around the end of Week One", a0),
  dense: at("shockingly dense", a0),
  clear: at("waking strangely clear headed", a0),
  fog: at("wiped fog off your windshield", a0),
  below: at("Below your neck", a0),
  week3: at("By Week Three soreness", a0),
  ceramic: at("fragile ceramic", a0),
  adaptive: at("adaptive living tissue", a0),
  guitar: at("fingertips toughen on guitar strings", a0),
  fascia: at("the deep fascia and soft padding", a0),
  choreo: at("refines its subconscious sleeping choreography", a0),
  spread: at("spread weight across your broadest flat surfaces", a0),
  upperBack: at("upper back shoulder blades", a0),
  glutes: at("glutes and thighs", a0),
  fifty: at("tossing fifty times a night", a0),
  quiet: at("quiet turns every thirty to forty minutes", a0),
  protecting: at("protecting circulation without waking you", a0),
};
export const ACT11_END = mid("protecting circulation without waking you", "By Week Six", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));
const D_MARK = { from: ACT10_END, to: ACT10_END + 1.0 };
const BR = { x: MND.brain - 160, y: 480 } as const;

export const MEND_KEYS: readonly CamKey[] = [
  [D_MARK.to, 1.1, MND.brain, 520],
  [T11.because - 0.4, 1.1, MND.brain, 520],
  [T11.because + 0.3, 1.0, (MND.brain + MND.rebound) / 2, 540],
  [T11.because + 1.0, 1.1, MND.rebound, 520],
  [T11.below - 0.4, 1.1, MND.rebound, 520],
  [T11.below + 0.3, 1.0, (MND.rebound + MND.body) / 2, 540],
  [T11.below + 1.0, 1.1, MND.body, 520],
  [ACT11_END, 1.1, MND.body, 520],
];
export const MendBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const s39 = FLOW.s39;
  const s40 = FLOW.s40;
  const s41 = FLOW.s41;
  const down = ease(now, T11.standsDown, T11.sync + 0.8);
  const fuel = 1 - 0.7 * ease(now, T11.burns, T11.burns + 1.5);
  const press = ease(now, T11.pressure, T11.pressure + 1.2);
  const debt = 1 - ease(now, T11.rebound, T11.dense + 1.0);
  const pain = 1 - ease(now, T11.week3 + 0.5, T11.week3 + 2.0);
  const ph2 = box(now, T11.choreo, 1e9);
  const ph1 = 1 - ph2;
  const hostO = HOST_IN(now, D_MARK.to + 0.2, T11.because - 0.2);
  const tick = (t: number, s: string, y: number) =>
    now > t ? (
      <g opacity={ease(now, t, t + 0.3)}>
        <Mark x={MND.brain + 150} y={y - 12} kind="tick" r={20} />
        <T x={MND.brain + 190} y={y} t={s} size={28} c={PAL.navy} anchor="start" />
      </g>
    ) : null;
  return (
    <SafeShot now={now} keys={MEND_KEYS} worldW={MEND_W} shot="bd-mend11">
      <MendWorld>
        {/* ---------------- BRAIN */}
        <WaveBrain x={BR.x} y={BR.y} s={0.8} now={now} lc={down > 0.5 ? "rgb(120,140,230)" : "#ffc44a"} rc="rgb(120,140,230)" la={lerp(10, 22, down)} ra={22} lf={lerp(1.4, 0.3, down)} rf={0.3} eye={1 - down} />
        <T x={BR.x} y={790} t={now > T11.sync ? "BACK IN SYNC" : now > T11.remember ? "THE LEFT HALF ON WATCH" : ""} size={32} c={now > T11.sync ? "#2f8f4e" : "#c2560f"} />
        <Battery x={MND.brain + 220} y={290} level={fuel} p={pop(now, T11.miser)} />
        <T x={MND.brain + 220} y={370} t={now > T11.burns ? "BURNS FUEL" : now > T11.miser ? "AN ENERGY MISER" : ""} size={30} c={PAL.navy} />
        <Gauge x={MND.brain + 520} y={290} v={press} p={pop(now, T11.pressure)} />
        <T x={MND.brain + 520} y={370} t={now > T11.pressure ? "SLOW-WAVE PRESSURE" : ""} size={28} c={PAL.navy} />
        {tick(T11.attacks, "NOTHING ATTACKS", 470)}
        {tick(T11.acoustics, "FLOOR SOUNDS FADE", 530)}
        {tick(T11.hippo, "THE MAP UPDATES", 590)}
        <T x={MND.brain + 300} y={690} t={now > T11.standsDown ? "THE NIGHT WATCH STANDS DOWN" : ""} size={30} c="#2f8f4e" />
        {/* ---------------- REBOUND */}
        <T x={MND.rebound} y={220} t={now > T11.rebound ? "SLOW-WAVE REBOUND" : "A MILD DEEP-SLEEP DEBT"} size={44} c={PAL.navy} o={ease(now, T11.because + 0.6, T11.because + 1.0)} />
        <g opacity={ease(now, T11.debt, T11.debt + 0.3)}>
          <T x={MND.rebound - 300} y={310} t="DEEP-SLEEP DEBT" size={32} c={PAL.navy} />
          <rect x={MND.rebound - 640} y={335} width={680} height={64} rx={16} fill="#eef1f7" stroke="#1f1a17" strokeWidth={2.6} />
          <rect x={MND.rebound - 635} y={340} width={670 * debt} height={54} rx={13} fill="#e0601f" stroke="none" />
        </g>
        <T x={MND.rebound - 300} y={460} t={now > T11.week1 ? "END OF WEEK 1 · START OF WEEK 2" : ""} size={30} c={PAL.blue} />
        <Windshield x={MND.rebound - 380} y={640} wipe={ease(now, T11.fog, T11.fog + 1.0)} p={pop(now, T11.clear)} />
        {s39 && now > T11.dense - 0.3 && <MaskedClip now={now} at={T11.dense - 0.3} src={s39} p={box(now, T11.dense - 0.3, T11.clear)} shape={{ kind: "rect", x: MND.rebound + 340, y: 440, w: 480, h: 270, rx: 12 }} rim={PAL.paper} />}
        {s40 && now > T11.clear - 0.1 && <MaskedClip now={now} at={T11.clear} src={s40} p={box(now, T11.clear, T11.below - 0.3)} shape={{ kind: "rect", x: MND.rebound + 340, y: 440, w: 480, h: 270, rx: 12 }} rim={PAL.paper} />}
        <T x={MND.rebound + 340} y={680} t={now > T11.clear ? "CLEAR-HEADED" : now > T11.dense ? "DENSE, DREAM-RICH SLEEP" : ""} size={32} c="#2f8f4e" />
        {/* ---------------- BODY */}
        <T x={MND.body} y={220} t={now > T11.choreo ? "A NEW SLEEPING CHOREOGRAPHY" : "WEEK 3: SORENESS FADES"} size={42} c={PAL.navy} o={ease(now, T11.below + 0.6, T11.below + 1.0)} />
        <g opacity={ph1}>
          <Theo x={MND.body - 420} y={FEET} scale={CAST_S * 0.92} pj expression={pain > 0.5 ? "tired" : "happy"} />
          <circle cx={MND.body - 380} cy={FEET - 150 * CAST_S * 0.92} r={40} fill="#ff6b5b" opacity={0.45 * pain} stroke="none" />
          <circle cx={MND.body - 360} cy={FEET - 268 * CAST_S * 0.92} r={30} fill="#8d6a9f" opacity={0.55 * pain} stroke="none" />
          {now < T11.guitar && <Vase x={MND.body + 280} y={420} p={pop(now, T11.ceramic)} />}
          {now > T11.ceramic + 0.4 && now < T11.guitar && <Mark x={MND.body + 340} y={330} kind="cross" r={34} />}
          <T x={MND.body + 280} y={570} t={now > T11.adaptive && now < T11.guitar - 0.35 ? "ADAPTIVE LIVING TISSUE" : now > T11.ceramic && now < T11.guitar - 0.35 ? "NOT FRAGILE CERAMIC" : ""} size={30} c={PAL.navy} />
          {s41 && now > T11.guitar - 0.2 && <MaskedClip now={now} at={T11.guitar - 0.2} src={s41} p={box(now, T11.guitar - 0.2, T11.choreo - 0.2)} shape={{ kind: "rect", x: MND.body + 280, y: 420, w: 440, h: 248, rx: 12 }} rim={PAL.paper} />}
          <T x={MND.body + 280} y={640} t={now > T11.fascia ? "FASCIA + PADDING ADAPT" : now > T11.guitar ? "LIKE GUITAR FINGERTIPS" : ""} size={30} c="#2f8f4e" />
        </g>
        <g opacity={ph2}>
          <rect x={MND.body - 560} y={700} width={1000} height={20} rx={6} fill="#7fc8b6" stroke="#1f1a17" strokeWidth={2.4} />
          <CapsuleBody x={MND.body - 140} y={700} s={1.0} pts={bodyPts()} c="#6f7fd0" />
          {[
            { t: T11.upperBack, x: MND.body - 330, s: "UPPER BACK" },
            { t: T11.upperBack + 0.4, x: MND.body - 230, s: "SHOULDER BLADES", lift: 60 },
            { t: T11.glutes, x: MND.body - 40, s: "GLUTES" },
            { t: T11.glutes + 0.3, x: MND.body + 180, s: "THIGHS", lift: 60 },
          ].map((z) => (
            <g key={z.s} opacity={ease(now, z.t, z.t + 0.3)}>
              <ellipse cx={z.x} cy={700} rx={60} ry={14} fill="#7cc68a" opacity={0.8} stroke="none" />
              <T x={z.x} y={540 - (z.lift ?? 0)} t={z.s} size={28} c="#2f8f4e" />
            </g>
          ))}
          <Timer x={MND.body + 520} y={420} p={pop(now, T11.fifty)} t={now > T11.quiet ? "30–40 MIN" : "50 SHIFTS"} hand={clamp01((now - T11.fifty) / 3)} />
          <T x={MND.body} y={800} t={now > T11.quiet ? "A QUIET TURN EVERY 30–40 MINUTES" : now > T11.fifty ? "DAY 3: FIFTY SHIFTS A NIGHT" : ""} size={30} c={PAL.navy} />
        </g>
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={MND.brain + 760} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </MendWorld>
    </SafeShot>
  );
};
export const MendScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <MendBody now={now} />
    <Pill x={960} y={96} t="NIGHTS 4–5 · INSIDE YOUR SKULL" p={box(now, T11.nights45, T11.miser)} fill="#f3ecff" />
    <Pill x={960} y={96} t="BELOW YOUR NECK: REMODELING" p={box(now, T11.below, T11.week3 + 1.0)} fill="#fff1d6" />
    <Pill x={960} y={1000} t="NO WAKING NEEDED" p={box(now, T11.protecting, 1e9)} fill="#eaf7ee" />
  </>
);

// ================================================================== scenes
export const ACT11_SCENES = [
  crossScene("B11-MarkDive", D_MARK.from, D_MARK.to, {
    outer: CurveScene,
    inner: MendScene,
    portal: gateCircle(CURVE_KEYS, D_MARK.from, CURVE_W, BRAIN_MARK.x, BRAIN_MARK.y, BRAIN_MARK.r),
    rim: "#9B4DFF",
    flash: "#ffffff",
    innerBg: "#ece9fb",
    lines: true,
  }),
  mkScene("B11-Mend", D_MARK.to, ACT11_END, MendScene),
];

export const ACT11_SFX: SfxCue[] = [
  cue(D_MARK.from + 0.05, "whoosh"),
  cue(T11.remember, "pop-small"),
  cue(T11.miser, "click"),
  cue(T11.burns, "power-down", 0.5),
  cue(T11.pressure, "pop-small"),
  cue(T11.attacks, "pop-small"),
  cue(T11.acoustics, "pop-small"),
  cue(T11.hippo, "pop-small"),
  cue(T11.standsDown, "sparkle-twinkle"),
  cue(T11.sync, "ding"),
  cue(T11.because + 0.3, "whoosh-soft"),
  cue(T11.debt, "pop-small"),
  cue(T11.rebound, "swipe"),
  cue(T11.dense, "pop"),
  cue(T11.clear, "sparkle-twinkle"),
  cue(T11.fog, "swipe"),
  cue(T11.below + 0.3, "whoosh-soft"),
  cue(T11.week3, "ding"),
  cue(T11.ceramic + 0.4, "click"),
  cue(T11.adaptive, "pop-small"),
  cue(T11.guitar, "pop"),
  cue(T11.fascia, "pop-small"),
  cue(T11.choreo, "swipe"),
  cue(T11.upperBack, "pop-small"),
  cue(T11.glutes, "pop-small"),
  cue(T11.fifty, "clock-tick"),
  cue(T11.quiet, "ding"),
];
