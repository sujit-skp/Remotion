// Story 18.1 · ACT 8 = PART 8 (dive through the links board → "…confirmed he was deep in REM sleep.")
//  A  INCUBATE — Barrett: pick a problem, 15 minutes, sleep (Flow s37) → B  STUDENTS — half dreamed it, half of those got an answer →
//  C  ETHAN TRIES — the ceiling, then the raccoon (Flow s38) → D  MIND — "I gave you a barter economy" →
//  E  CABIN — only a passenger → F  SHAFT — LEVEL 6, the Lucid Dreamer (Flow s39) → G  ARGUE — a contradiction? →
//  H  HULL — 1975, Keith Hearne (campus photo, Flow s40) → I  EYES — the body is off, the eyes are not →
//  J  PACT — a code with Alan Worsley → K  SIGNAL — left, right, again and again → L  NEEDLE — April 12, 1975 (Flow s41).
// Barrett, Hearne and Worsley are plain figures (no free photo found). Traces and the 12 students are drawings ("picture only").
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT7_END, LINKS_GATE, Links } from "./act7";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Lid, Now, Padlock, Quilt, Room, Trace, box, fastWave, frNeon, frRect, tallGate } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Lying, NameTag, O, PAL, Sleeper, Toon, Vol, lyingHead } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { ease, lerp } from "./lib/kit";
import { Lift } from "./lib/lift";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { MIND, MindBack, Page, PinkBrain, SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT7_END;
export const T8 = {
  harvard: at("Harvard psychologist", A), nudge: at("intentionally nudge", A), incub: at("dream incubation", A), asked: at("she asked them", A), pick: at("to pick a specific", A), think: at("think about it for", A), fall: at("right before falling", A), fallEnd: endOf("before falling asleep", A),
  week: at("Within a week", A), half: at("roughly half", A), chosen: at("their chosen problem", A), half2: at("around half of those", A), answer: at("given them an answer", A), answerEnd: endOf("given them an answer", A),
  tries: at("Ethan tries this", A), okay: at("Okay tonight", A), budget: at("fix my budget", A), nextM: at("The next morning he wakes", A), rac: at("I dreamed I was", A), spoons: at("shiny spoons for", A), rentEnd: endOf("spoons for rent", A),
  glasses: at("adjusts its glasses", A), hey: at("Hey I gave", A), barter: at("a barter economy", A), fault: at("Its not my fault", A), lateral: at("lateral thinking", A), latEnd: endOf("lateral thinking", A),
  still: at("Still at Level Five", A), pass: at("a passenger watching", A), dont: at("You dont realize", A), wakeEnd: endOf("until you wake up", A),
  six: at("Level Six is", A), cockpit: at("into the cockpit", A), grabs: at("grabs the controls", A), lucid: at("the Lucid Dreamer", A), lucidEnd: endOf("the Lucid Dreamer", A),
  cent: at("For centuries philosophers", A), argued: at("argued that lucid", A), knowing: at("knowing you are dreaming", A), contra: at("a contradiction in terms", A), micro: at("a brief micro", A), how: at("After all how", A), whileEnd: endOf("conscious while asleep", A),
  y1975: at("In 1975", A), hearne: at("named Keith Hearne", A), hull: at("University of Hull", A), devised: at("devised a brilliant", A), objEnd: endOf("prove it objectively", A),
  quirk: at("one crucial quirk", A), rest: at("while the rest of the body", A), eyesNot: at("the eye muscles", A), notEnd: endOf("the eye muscles are not", A),
  gifted: at("a gifted lucid", A), worsley: at("named Alan Worsley", A), code: at("agreed on a code", A), codeEnd: endOf("a code beforehand", A),
  once: at("Once Worsley", A), lab: at("inside the lab", A), move: at("deliberately move his eyes", A), again: at("again and again in a pattern", A), noOrd: at("no ordinary dream", A), makeEnd: endOf("dream would make", A),
  april: at("On the morning of April", A), needle: at("the electrooculogram needle", A), sweeps: at("those deliberate left", A), waves: at("brain waves confirmed", A), rem: at("deep in REM", A), end: endOf("deep in REM sleep", A),
};
export const ACT8_END = T8.end + 0.12;
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT7_END, to: ACT7_END + 1.0 };
const D1 = D(T8.fallEnd, 0.85);
const D2 = D(T8.answerEnd);
const D3 = D(T8.rentEnd);
const D4 = D(T8.latEnd);
const D5 = D(T8.wakeEnd);
const D6 = D(T8.lucidEnd);
const D7 = D(T8.whileEnd);
const D8 = D(T8.objEnd);
const D9 = D(T8.notEnd);
const D10 = D(T8.codeEnd);
const D11 = D(T8.makeEnd);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
type R4 = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const gr = (keys: readonly CamKey[], t: number, r: R4, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<R4 & { readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <L kind="props"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} /></L>;
const pn = (id: string, r: R4, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);
type Fig = Pick<React.ComponentProps<typeof Toon>, "x" | "y" | "scale" | "facing" | "expression" | "rightArm" | "leftArm" | "blinkOffset">;
const Barrett: React.FC<Fig> = (p) => <Toon body="dress" color="#a78bfa" hair="long" hairColor="#c98b3c" headShape="oval" shoes="#5b3f8a" {...p} />;
const Hearne: React.FC<Fig> = (p) => <Toon body="hoodie" color="#d9743f" trousers="#5b4636" hair="short" hairColor="#7a4a2a" headShape="wide" shoes="#3a2c22" {...p} />;
const Worsley: React.FC<Fig> = (p) => <Toon body="hoodie" color="#35b5a6" trousers="#5b6b8c" hair="swoop" hairColor="#1f1a1c" headShape="round" {...p} />;
const Arrow: React.FC<{ readonly x: number; readonly y: number; readonly d: 1 | -1; readonly on: number; readonly s?: number }> = ({ x, y, d, on, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${d * s * (1 + 0.12 * on)} ${s * (1 + 0.12 * on)})`} {...O} strokeWidth={2.8 / s}><path d="M -44 -17 L 6 -17 L 6 -42 L 48 0 L 6 42 L 6 17 L -44 17 Z" fill={on > 0.5 ? "#ffd23f" : "#dfe4f2"} /></g>
);

// ================================================================== A · INCUBATE
const IN = { b: 255, bd: { x: 770, y: 390, w: 550, h: 500 }, fl: { x: 1450, y: 320, w: 590, h: 332 }, host: 1700 } as const;
const inNeon = [frNeon("incubate-s37", IN.fl, NEO.orange), pn("incubate-board", IN.bd, NEO.purple)];
const IN_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, 540], [D1.from - 0.6, 1.0, 960, 540], [D1.from, 1.18, IN.bd.x + 80, 440]];
const Incubate: React.FC<Now> = ({ now }) => {
  const { x, y } = IN.bd;
  const st = now > T8.asked - 0.15;
  return (
    <>
      <SafeShot now={now} keys={IN_KEYS} worldW={1920} shot="sd-incubate">
        <Room w={1920} wall="#ffe1ea" floor="#a9cdb0" />
        <NeonGroup props={inNeon} />
        <Panel {...IN.bd} />
        <L kind="props">
          <T x={x} y={y - 176} t={now > T8.incub - 0.1 ? "DREAM INCUBATION" : "CAN YOU NUDGE A DREAM?"} size={now > T8.incub - 0.1 ? 46 : 35} c={now > T8.incub - 0.1 ? "#6a4fd0" : PAL.navy} />
          {!st && (
            <g transform={`translate(${x} ${y + 60})`} {...O} strokeWidth={3}>
              <g transform={`rotate(${now > T8.nudge ? 7 * Math.sin((now - T8.nudge) * 6) : 0} 0 70)`}>
                <path d="M 0 -140 C 78 -140 104 -30 92 24 C 80 84 -80 84 -92 24 C -104 -30 -78 -140 0 -140 Z" fill="#dcd3ff" />
                <path d="M 26 -76 A 46 46 0 1 0 40 6 A 38 38 0 1 1 26 -76 Z" fill="#ffd23f" strokeWidth={2.4} />
                {[[-44, -84], [56, -52], [-58, 22]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={8} fill="#a78bfa" stroke="none" />)}
              </g>
              <path d="M -170 48 Q -150 142 0 146 Q 150 142 170 48 Q 90 86 0 86 Q -90 86 -170 48 Z" fill="#c98b5c" />
              {[-120, -70, -16, 40, 96].map((a, i) => <path key={a} d={`M ${a} ${92 + (i % 2) * 14} l 38 ${i % 2 ? -14 : 14}`} stroke="#7a4a2a" strokeWidth={5} />)}
            </g>
          )}
        </L>
        {([T8.pick, T8.think, T8.fall] as const).map((q, i) => <Slot key={q} x={x} y={y - 78 + i * 122} w={476} h={96} on={st && now < q + 0.25} />)}
        {([["PICK ONE PROBLEM", T8.pick, "#ffe27a"], ["THINK: 15 MINUTES", T8.think, "#ffc9e6"], ["FALL ASLEEP", T8.fall, "#c9d3ff"]] as const).map(([t, q, c], i) => (
          <Icon key={t} x={x} y={y - 78 + i * 122} p={box(now, q - 0.05)}><rect x={-240} y={-50} width={480} height={100} rx={20} fill={c} /><circle cx={-186} r={33} fill="#ffffff" /><T x={-186} y={15} t={String(i + 1)} size={42} c={PAL.navy} /><T x={42} y={13} t={t} size={36} c={PAL.navy} /></Icon>
        ))}
        <Fl now={now} n={37} f={IN.fl} />
        <Barrett x={IN.b} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T8.incub ? 26 : 16} />
        <NameTag x={IN.b} y={150} name="DEIRDRE BARRETT" sub="PSYCHOLOGIST" p={box(now, T8.harvard + 0.5)} />
        <Host now={now} x={IN.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.harvard, T8.incub - 0.1, "CAN YOU ASK FOR A LEVEL 5 DREAM?"], [T8.incub, T8.asked - 0.6, "DREAM INCUBATION", C_KEY], [T8.asked, T8.think - 0.1, "THE STUDENTS' RECIPE"], [T8.think, D1.from - 0.15, "15 MINUTES, RIGHT BEFORE SLEEP", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · STUDENTS
const ST = { v: 205, bd: { x: 860, y: 400, w: 860, h: 540 }, host: 1750 } as const;
const stNeon = [pn("students-board", ST.bd, NEO.cyan)];
const ST_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.18, ST.bd.x + 60, 450]];
const Students: React.FC<Now> = ({ now }) => {
  const { x, y } = ST.bd;
  return (
    <>
      <SafeShot now={now} keys={ST_KEYS} worldW={1920} shot="sd-students">
        <Room w={1920} wall="#ffedc2" floor="#a9b8f0" />
        <NeonGroup props={stNeon} />
        <Panel {...ST.bd} />
        <L kind="props">
          <T x={x} y={y - 200} t="WITHIN ONE WEEK" size={50} c={PAL.navy} />
          {Array.from({ length: 12 }, (_, i) => {
            const c = i % 6;
            const r = Math.floor(i / 6);
            const dreamed = c < 3 && now > T8.half + 0.1 + c * 0.14;
            const got = c * 2 + r < 3 && now > T8.half2 + 0.2 + c * 0.2;
            return (
              <g key={i} transform={`translate(${x - 325 + c * 130} ${y - 72 + r * 184})`} {...O} strokeWidth={2.8}>
                <rect x={-56} y={-84} width={112} height={166} rx={18} fill={got ? "#ffd23f" : dreamed ? "#c9b6ff" : "#eceff6"} />
                <path d="M -38 62 Q -38 8 0 8 Q 38 8 38 62 Z" fill={["#ff9f45", "#7ed0a7", "#5fc4c9", "#ff7f9f", "#6aa8ff", "#e08a80"][(c + r * 2) % 6]} />
                <circle cy={-28} r={32} fill="#ffffff" /><path d="M -11 -32 l 0.1 0 M 11 -32 l 0.1 0" strokeWidth={8} /><path d={got ? "M -13 -18 Q 0 -4 13 -18" : "M -10 -14 L 10 -14"} fill="none" strokeWidth={4} />
              </g>
            );
          })}
          <T x={x} y={y + 246} t="picture only: 12 students stand for the group" size={27} c="#8b93a7" hand />
        </L>
        {([T8.half, T8.half2] as const).map((q, i) => <Slot key={q} x={1500} y={230 + i * 200} w={326} h={148} on={now < q + 0.25} />)}
        {([["ABOUT HALF", "DREAMED OF IT", T8.half, "#c9b6ff"], ["HALF OF THOSE", "GOT AN ANSWER", T8.half2, "#ffd23f"]] as const).map(([a, b, q, c], i) => (
          <Icon key={a} x={1500} y={230 + i * 200} p={box(now, q)}><rect x={-165} y={-76} width={330} height={152} rx={22} fill={c} /><T x={0} y={-12} t={a} size={36} c={PAL.navy} /><T x={0} y={42} t={b} size={34} c={PAL.navy} /></Icon>
        ))}
        <Vol n={1} x={ST.v} y={FEET} scale={CAST_S} facing={1} expression={now > T8.half2 ? "happy" : "neutral"} rightArm={now > T8.half ? 20 : 14} />
        <Host now={now} x={ST.host} wow={now > T8.answer} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.half, T8.half2 - 0.1, "THE PROBLEM TURNED UP IN DREAMS", C_KEY], [T8.half2, D2.from - 0.15, "SOME DREAMS FELT LIKE ANSWERS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · ETHAN TRIES
const TR = { bed: 600, fl: { x: 1430, y: 330, w: 640, h: 360 }, host: 1700 } as const;
const trNeon = [frNeon("raccoon-s38", TR.fl, NEO.pink)];
const TR_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.6, 1.0, 960, 540], [D3.from, 1.2, TR.fl.x - 120, 430]];
const Try: React.FC<Now> = ({ now }) => {
  const day = ease(now, T8.nextM - 0.25, T8.nextM + 0.5);
  const rac = ease(now, T8.rac - 0.2, T8.rac + 0.3);
  const { x, y, w, h } = TR.fl;
  return (
    <>
      <SafeShot now={now} keys={TR_KEYS} worldW={1920} shot="sd-try">
        <Room w={1920} wall="#aebcf7" floor="#8f88d8" />
        {day > 0.01 && <g opacity={day}><Room w={1920} wall="#fff0b8" floor="#dfb285" /></g>}
        <NeonGroup props={trNeon} />
        <Bed x={TR.bed} c="#b87842" />
        <Lying x={TR.bed} floor={BED_TOP}>{(p) => <Ethan {...p} expression={now > T8.budget + 0.8 && now < T8.nextM + 0.5 ? "asleep" : now > T8.nextM ? "worried" : "neutral"} />}</Lying>
        <Quilt now={now} x={TR.bed} c="#5b9cf5" c2="#a9cdfb" />
        {rac < 1 && (
          <L kind="props">
            <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.8}>
              <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={14} fill="#ffffff" />
              <T x={0} y={-112} t="MY BUDGET" size={52} c={PAL.navy} /><path d="M -270 -84 L 270 -84" strokeWidth={4} />
              {([["RENT", 0.86, "#ff8a8a"], ["FOOD", 0.6, "#ffb35c"], ["SAVINGS", 0.06, "#5fd08a"]] as const).map(([t, v, c], i) => <g key={t}><T x={-60} y={-24 + i * 74} t={t} size={36} c={PAL.navy} anchor="end" /><rect x={-36} y={-54 + i * 74} width={300} height={42} rx={10} fill="#eceff6" /><rect x={-36} y={-54 + i * 74} width={300 * v} height={42} rx={10} fill={c} /></g>)}
            </g>
          </L>
        )}
        {rac > 0.01 && <g opacity={rac}><Fl now={now} n={38} f={TR.fl} /></g>}
        <Bubble x={560} y={330} t="Tonight I'll dream about|fixing my budget." p={box(now, T8.okay - 0.1, T8.budget + 0.7)} tx={330} ty={520} size={40} />
        <Bubble x={560} y={330} t="I was a raccoon, trading|shiny spoons for rent." p={box(now, T8.rac - 0.1)} tx={330} ty={520} size={40} />
        <Host now={now} x={TR.host} wow={now > T8.rac} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.tries, T8.okay - 0.1, "ETHAN TRIES IT"], [T8.okay, T8.nextM - 0.1, "PROBLEM CHOSEN: MONEY", C_KEY], [T8.nextM, T8.rac - 0.1, "THE NEXT MORNING…"], [T8.rac, D3.from - 0.15, "NOT QUITE A FINANCIAL PLAN", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== D · MIND
const MD_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.22, MIND.screen.x - 80, 430]];
const Spoon: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`} {...O} strokeWidth={2.6}><path d="M -6 0 L 6 0 L 8 84 Q 0 94 -8 84 Z" fill="#dfe6f2" /><ellipse cy={-24} rx={21} ry={30} fill="#f4f8ff" /><path d="M -9 -36 Q -12 -22 -5 -12" fill="none" stroke="#ffffff" strokeWidth={5} /></g>
);
const Barter: React.FC<Now> = ({ now }) => {
  const u = ((now - D3.to) * 0.5) % 1;
  const gl = 6 * (1 - ease(now, T8.glasses, T8.glasses + 0.5));
  return (
    <>
      <SafeShot now={now} keys={MD_KEYS} worldW={1920} shot="sd-barter">
        <MindBack>
          <rect x={-320} y={-200} width={640} height={74} rx={12} fill="#ff9f45" /><T x={0} y={-146} t={now > T8.lateral - 0.1 ? "LATERAL THINKING" : "RACCOON BANK"} size={46} c="#ffffff" />
          <g transform="translate(-196 30)">{[-44, 0, 44].map((a, i) => <Spoon key={a} x={a} y={i === 1 ? -26 : -10} r={a * 0.4} />)}</g>
          <g transform="translate(196 24)" {...O} strokeWidth={2.8}><rect x={-72} y={-30} width={144} height={112} fill="#ffe27a" /><path d="M -96 -26 L 0 -104 L 96 -26 Z" fill="#ff6b6b" /><rect x={-20} y={18} width={40} height={64} fill="#8a5a35" /><rect x={-58} y={-8} width={28} height={28} fill="#9fdcff" /><rect x={30} y={-8} width={28} height={28} fill="#9fdcff" /></g>
          {[1, -1].map((d) => <g key={d} transform={`translate(0 ${d * 28 - 4}) scale(${d} 1)`}><path d="M -66 0 L 58 0 M 38 -16 L 60 0 L 38 16" fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" /><circle cx={lerp(-60, 50, u)} r={8} fill="#ffd23f" {...O} strokeWidth={2} /></g>)}
          <T x={0} y={164} t="SPOONS FOR RENT" size={46} c="#ffd23f" />
        </MindBack>
        <PinkBrain mood="neutral" ra={now > T8.hey ? 44 + 5 * Math.sin(now * 5) : 20} la={20} />
        <L kind="cast"><g transform={`translate(${MIND.brainX} ${548 + gl})`} {...O} strokeWidth={4}><circle cx={-37} r={29} fill="#ffffff" fillOpacity={0.25} /><circle cx={37} r={29} fill="#ffffff" fillOpacity={0.25} /><path d="M -8 -2 Q 0 -8 8 -2 M -66 -2 L -92 -12 M 66 -2 L 92 -12" fill="none" /></g></L>
        <Bubble x={450} y={185} t={now < T8.fault - 0.1 ? "Hey, I gave you|a barter economy." : "It's not my fault you don't|appreciate lateral thinking."} p={now < T8.fault - 0.1 ? box(now, T8.hey - 0.1, T8.fault - 0.45) : box(now, T8.fault - 0.1)} tx={480} ty={350} size={40} />
        <Host now={now} x={MIND.hostX + 20} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.hey, D4.from - 0.2, "THE DREAM DEPARTMENT RESPONDS", "#ffb8e4"]]} /></Screen>
    </>
  );
};

// ================================================================== E · CABIN
const CB = { eth: 330, scr: { x: 850, y: 385, w: 600, h: 380 }, door: { x: 1400, y: 650, w: 230, h: 510 }, host: 1745 } as const;
const cbNeon = [pn("cabin-screen", CB.scr, NEO.blue)];
const CB_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.7, 1.0, 960, 540], [D5.from, 1.25, CB.door.x, 600]];
const Cabin: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = CB.scr;
  const u = now - D4.from;
  return (
    <SafeShot now={now} keys={CB_KEYS} worldW={1920} shot="sd-cabin">
      <Room w={1920} wall="#d8ecff" floor="#8fa3d9" />
      <L kind="bg">
        {[130, 300, 1590, 1760].map((a, i) => (
          <g key={a} {...O} strokeWidth={3}>
            <rect x={a - 62} y={96} width={124} height={176} rx={54} fill="#ffffff" />
            <clipPath id={`sdcab${i}`}><rect x={a - 46} y={112} width={92} height={144} rx={42} /></clipPath>
            <g clipPath={`url(#sdcab${i})`}><rect x={a - 46} y={112} width={92} height={144} fill="#6f8df0" stroke="none" />{[0, 1].map((k) => { const cx = a + 110 - ((u * 34 + k * 110 + i * 37) % 220); return <g key={k} fill="#ffffff" stroke="none"><circle cx={cx} cy={206 + k * 22} r={19} /><circle cx={cx + 24} cy={212 + k * 22} r={24} /></g>; })}</g>
            <rect x={a - 46} y={112} width={92} height={144} rx={42} fill="none" />
          </g>
        ))}
      </L>
      <NeonGroup props={cbNeon} />
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <path d={`M ${x} ${y + h / 2} L ${x} ${FEET - 26}`} strokeWidth={26} /><path d={`M ${x} ${y + h / 2} L ${x} ${FEET - 26}`} strokeWidth={20} stroke="#c0c7d4" />
          <rect x={x - 130} y={FEET - 34} width={260} height={30} rx={10} fill="#7a86b8" />
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill="#ffffff" />
          <clipPath id="sdcabscr"><rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={h - 36} rx={10} /></clipPath>
          <g clipPath="url(#sdcabscr)">
            <rect x={x - w / 2} y={y - h / 2} width={w} height={h} fill="#4a3f9f" stroke="none" />
            <circle cx={x + 180} cy={y - 96} r={42} fill="#fff3c4" />
            {[[-220, -120], [-90, -70], [40, -132], [-160, -20], [90, -40]].map(([a, b]) => <circle key={a} cx={x + a} cy={y + b} r={5} fill="#ffffff" stroke="none" />)}
            <g transform={`translate(${x - 60 + 40 * Math.sin(u * 0.7)} ${y + 78 + 7 * Math.sin(u * 2.2)}) rotate(${4 * Math.sin(u * 2.2)})`}><path d="M -84 0 L 84 0 L 56 48 L -56 48 Z" fill="#ff7f6e" /><path d="M 0 0 L 0 -112" strokeWidth={8} /><path d="M 6 -110 L 6 -16 L 74 -16 Z" fill="#ffffff" /><path d="M -6 -94 L -6 -16 L -56 -16 Z" fill="#ffe27a" /></g>
            <path d={`M ${x - 320} ${y + 116} ${Array.from({ length: 9 }, (_, i) => `Q ${x - 320 + i * 72 + 18 - ((u * 30) % 72)} ${y + 96} ${x - 320 + i * 72 + 36 - ((u * 30) % 72)} ${y + 116} T ${x - 320 + (i + 1) * 72 - ((u * 30) % 72)} ${y + 116}`).join(" ")} L ${x + 330} ${y + 220} L ${x - 320} ${y + 220} Z`} fill="#5fc4e8" />
          </g>
          <rect x={x - w / 2 + 18} y={y - h / 2 + 18} width={w - 36} height={h - 36} rx={10} fill="none" />
          <rect x={CB.door.x - 137} y={CB.door.y - CB.door.h / 2 - 22} width={274} height={CB.door.h + 22} rx={26} fill="#ffffff" />
          <rect x={CB.door.x - 115} y={CB.door.y - CB.door.h / 2} width={230} height={CB.door.h} rx={16} fill="#5b9cf5" />
          <circle cx={CB.door.x} cy={CB.door.y - 130} r={48} fill="#cfe2ff" /><circle cx={CB.door.x + 82} cy={CB.door.y + 30} r={12} fill={PAL.mustard} />
          <rect x={CB.door.x - 125} y={294} width={250} height={64} rx={14} fill="#ffd23f" /><T x={CB.door.x} y={339} t="COCKPIT" size={42} c={PAL.navy} />
        </g>
      </L>
      <Seat x={CB.eth} s={CAST_S} facing={1} c="#ff9f45" />
      <Ethan x={CB.eth} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T8.dont ? "neutral" : "happy"} />
      <Host now={now} x={CB.host} />
    </SafeShot>
  );
};
const CabinS: React.FC<Now> = ({ now }) => (
  <>
    <Cabin now={now} />
    <Screen><Caps now={now} rows={[[T8.still, T8.dont - 0.1, "LEVEL 5: ONLY A PASSENGER"], [T8.dont, D5.from - 0.1, "YOU FIND OUT WHEN YOU WAKE", C_KEY]]} /></Screen>
  </>
);

// ================================================================== F · SHAFT level 6
const S6: R4 = { x: 1500, y: fl(5) - 530, w: 533, h: 300 };
const s6Neon = [frNeon("shaft-s39", S6, NEO.orange)];
const SH_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, camY(4)], [T8.six + 0.5, 1.0, 960, camY(4)], [T8.six + 1.5, 1.0, 960, camY(5)], [D6.from - 0.5, 1.0, 960, camY(5)], [D6.from, 1.35, SHAFT.doorX, fl(5) - 260]];
const Shaft6: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={SH_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft6">
      <ShaftBack now={now} flow={false} open={(i) => (i < 5 ? 1 : i === 5 ? ease(now, T8.lucid - 0.1, T8.lucid + 0.4) : 0)} />
      <NeonGroup props={s6Neon} />
      <Fl now={now} n={39} f={S6} />
      <Lift now={now} keys={SH_KEYS} until={D6.from - 0.5} arm={now > T8.grabs ? 42 : 14} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T8.six, T8.lucid - 0.25, "THE PASSENGER TAKES THE CONTROLS"], [T8.lucid, D6.from - 0.02, "LEVEL 6 · THE LUCID DREAMER", "#cfe2ff", undefined, 46]]} /></Screen>
  </>
);
const SHAFT_GATE6 = tallGate(SH_KEYS, D6.from, SHAFT.w, SHAFT.h, doorRect(5));

// ================================================================== G · ARGUE
const AR = { p: 270, q: 1420, bd: { x: 870, y: 400, w: 600, h: 440 }, host: 1765 } as const;
const arNeon = [pn("argue-board", AR.bd, NEO.gold)];
const AR_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.2, AR.bd.x + 60, 450]];
const Argue: React.FC<Now> = ({ now }) => {
  const { x, y } = AR.bd;
  const how = now > T8.how - 0.1;
  return (
    <>
      <SafeShot now={now} keys={AR_KEYS} worldW={1920} shot="sd-argue">
        <Room w={1920} wall="#d6f2c8" floor="#e0a07a" />
        <NeonGroup props={arNeon} />
        <Panel {...AR.bd} />
        <L kind="props">
          <g transform={`translate(${x} ${y})`}>
            {!how ? (
              <g>
                <T x={0} y={-140} t="LUCID DREAMING" size={56} c="#3f6fd8" />
                <g transform="translate(0 -8)" {...O} strokeWidth={3}><path d="M -150 40 Q -196 30 -188 -12 Q -184 -50 -142 -50 Q -122 -92 -72 -80 Q -36 -112 12 -90 Q 60 -112 92 -74 Q 146 -80 152 -36 Q 196 -22 178 18 Q 170 46 132 42 Q 92 72 50 52 Q 0 80 -48 54 Q -104 74 -150 40 Z" fill="#dcd3ff" /><Lid x={-52} y={-10} w={40} e={0} open /><Lid x={52} y={-10} w={40} e={0} open /></g>
                {now > T8.knowing - 0.1 ? <><T x={0} y={128} t="“I KNOW THIS IS" size={44} c={PAL.navy} /><T x={0} y={182} t="A DREAM.”" size={44} c={PAL.navy} /></> : <T x={0} y={152} t="IS IT REAL?" size={52} c={PAL.navy} />}
              </g>
            ) : (
              <g><T x={0} y={34} t="?" size={270} c="#ff6b6b" /><T x={0} y={128} t="HOW DO YOU" size={50} c={PAL.navy} /><T x={0} y={186} t="PROVE IT?" size={50} c={PAL.navy} /></g>
            )}
          </g>
        </L>
        <Toon x={AR.p} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#c98b5c" trousers="#6b4b35" hair="bald" hairColor="#b9b9c2" beard beardStyle="full" headShape="oval" shoes="#3a2c22" expression={how ? "worried" : "neutral"} rightArm={now > T8.contra && now < T8.micro ? 40 : 16} />
        <Toon x={AR.q} y={FEET} scale={CAST_S} facing={-1} body="dress" color="#ff8f6b" hair="bun" hairColor="#4a2f1c" glasses headShape="round" shoes="#7a3b2a" expression={how ? "worried" : "neutral"} blinkOffset={40} leftArm={now > T8.micro ? 34 : 16} />
        <Bubble x={296} y={108} t="A contradiction!" p={box(now, T8.contra - 0.05, T8.how - 0.4)} tx={270} ty={214} size={36} />
        <Bubble x={1500} y={104} t="Just a micro-awakening!" p={box(now, T8.micro - 0.05, T8.how - 0.4)} tx={1430} ty={172} size={32} />
        <Host now={now} x={AR.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.cent, T8.knowing - 0.1, "A VERY OLD ARGUMENT"], [T8.knowing, T8.contra - 0.1, "AWARE, WHILE STILL DREAMING", C_KEY], [T8.contra, T8.how - 0.2, "THE DOUBTERS"], [T8.how, D7.from - 0.2, "CONSCIOUS WHILE ASLEEP? PROVE IT.", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== H · HULL
const HU = { h: 250, ph: { x: 760, y: 345, w: 480, h: 360 }, fl: { x: 1420, y: 320, w: 620, h: 349 }, host: 1710 } as const;
const huNeon = [frNeon("hull-s40", HU.fl, NEO.cyan)];
const HU_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.6, 1.0, 960, 540], [D8.from, 1.2, HU.fl.x - 120, 430]];
const Hull: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={HU_KEYS} worldW={1920} shot="sd-hull">
      <Room w={1920} wall="#ffd9b8" floor="#8fc4b8" />
      <NeonGroup props={huNeon} />
      <Framed item={ARCHIVE.hullVenn} x={HU.ph.x} y={HU.ph.y} w={HU.ph.w} h={HU.ph.h} p={1} t={(now - D7.from) / 14} label="UNIVERSITY OF HULL CAMPUS" />
      <Fl now={now} n={40} f={HU.fl} />
      <Hearne x={HU.h} y={FEET} scale={CAST_S} facing={1} expression={now > T8.devised ? "happy" : "neutral"} rightArm={now > T8.devised ? 40 : 16} />
      <NameTag x={HU.h} y={150} name="KEITH HEARNE" sub="DOCTORAL RESEARCHER" p={box(now, T8.hearne)} />
      <Icon x={1130} y={700} p={box(now, T8.y1975)}><rect x={-125} y={-58} width={250} height={116} rx={22} fill="#ffd23f" /><T x={0} y={26} t="1975" size={78} c={PAL.navy} /></Icon>
      <Host now={now} x={HU.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T8.y1975, T8.devised - 0.1, "A BRITISH SLEEP LAB"], [T8.devised, D8.from - 0.2, "A WAY TO PROVE IT", C_GOOD]]} /></Screen>
  </>
);

// ================================================================== I · EYES
const EY = { h: 230, bd: { x: 800, y: 400, w: 600, h: 540 }, eye: { x: 1430, y: 350, r: 212 }, host: 1745 } as const;
const eyNeon = [pn("muscle-board", EY.bd, NEO.blue), circleProp("eyes-free", EY.eye.x, EY.eye.y, EY.eye.r + 24, NEO.pink)];
const EY_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.65, 1.0, 960, 540], [D9.from, 1.2, EY.eye.x - 160, 430]];
const Eyes: React.FC<Now> = ({ now }) => {
  const { x, y } = EY.bd;
  const go = ease(now, T8.eyesNot, T8.eyesNot + 0.4);
  const e = go * Math.tanh(3 * Math.sin((now - T8.eyesNot) * 4));
  return (
    <>
      <SafeShot now={now} keys={EY_KEYS} worldW={1920} shot="sd-eyes">
        <Room w={1920} wall="#e4dcff" floor="#f0b48a" />
        <NeonGroup props={eyNeon} />
        <Panel {...EY.bd} />
        <L kind="props">
          <T x={x} y={y - 196} t={now > T8.rest - 0.1 ? "MUSCLES IN REM" : "YOUR MUSCLES"} size={50} c={PAL.navy} />
          {["ARMS", "LEGS", "BACK", "EYES"].map((t, i) => {
            const eye = i === 3;
            const off = eye ? 0 : ease(now, T8.rest + i * 0.3, T8.rest + 0.3 + i * 0.3);
            const on = eye ? go : 0;
            const cy = y - 108 + i * 104;
            return (
              <g key={t} transform={`translate(${x} ${cy})`} {...O} strokeWidth={2.6}>
                <rect x={-264} y={-42} width={528} height={84} rx={18} fill={on > 0.5 ? "#c9f5d8" : off > 0.5 ? "#e4e7ef" : "#fff6dc"} />
                <T x={-230} y={15} t={t} size={42} c={off > 0.5 ? "#8b93a7" : PAL.navy} anchor="start" />
                <rect x={-24} y={-25} width={104} height={50} rx={25} fill={off > 0.5 ? "#a3abbd" : "#5fd08a"} /><circle cx={lerp(54, 2, off)} r={20} fill="#ffffff" />
                <T x={172} y={14} t={off > 0.5 ? "OFF" : "ON"} size={40} c={off > 0.5 ? "#c9343f" : "#2f8f5b"} />
              </g>
            );
          })}
        </L>
        <L kind="props">
          <g {...O} strokeWidth={3.2}>
            <circle cx={EY.eye.x} cy={EY.eye.y} r={EY.eye.r} fill="#ffffff" />
            {[-1, 1].map((s) => <g key={s}><Lid x={EY.eye.x + s * 92} y={EY.eye.y + 6} w={72} e={e} /><path d={`M ${EY.eye.x + s * 92 - 56} ${EY.eye.y - 78} Q ${EY.eye.x + s * 92} ${EY.eye.y - 98} ${EY.eye.x + s * 92 + 56} ${EY.eye.y - 78}`} fill="none" strokeWidth={9} /></g>)}
          </g>
        </L>
        <Padlock x={EY.eye.x} y={EY.eye.y + 136} p={box(now, T8.quirk, T8.eyesNot - 0.1)} s={0.9} />
        <Hearne x={EY.h} y={FEET} scale={CAST_S} facing={1} expression={now > T8.eyesNot ? "happy" : "neutral"} rightArm={now > T8.quirk && now < T8.eyesNot ? 38 : 16} />
        <Host now={now} x={EY.host} wow={now > T8.eyesNot} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.quirk, T8.rest - 0.1, "ONE CRUCIAL QUIRK OF REM"], [T8.rest, T8.eyesNot - 0.1, "THE BODY IS SWITCHED OFF…", C_WARN], [T8.eyesNot, D9.from - 0.15, "…BUT THE EYES STILL MOVE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== J · PACT
const PC = { h: 280, w: 1400, bd: { x: 840, y: 380, w: 600, h: 420 }, host: 1755 } as const;
const pcNeon = [pn("pact-board", PC.bd, NEO.purple)];
const PC_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [D10.from - 0.6, 1.0, 960, 540], [D10.from, 1.2, PC.bd.x + 80, 440]];
const Pact: React.FC<Now> = ({ now }) => {
  const { x, y } = PC.bd;
  const k = Math.floor((now - T8.code) / 0.32);
  return (
    <>
      <SafeShot now={now} keys={PC_KEYS} worldW={1920} shot="sd-pact">
        <Room w={1920} wall="#c6f0ea" floor="#d9a5c4" />
        <NeonGroup props={pcNeon} />
        <Panel {...PC.bd} />
        <L kind="props">
          <T x={x} y={y - 118} t="THE SECRET CODE" size={50} c={PAL.navy} />
          {([-1, 1, -1, 1] as const).map((d, i) => <Arrow key={i} x={x - 198 + i * 132} y={y + 4} d={d} on={now > T8.code && k % 5 === i ? 1 : 0} s={1.15} />)}
          <T x={x} y={y + 138} t="EYES: LEFT, RIGHT…" size={44} c="#6a4fd0" />
        </L>
        <Hearne x={PC.h} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T8.code ? 38 : 16} />
        <Worsley x={PC.w} y={FEET} scale={CAST_S} facing={-1} expression="happy" blinkOffset={36} leftArm={now > T8.code ? 36 : 16} />
        <NameTag x={PC.h} y={150} name="KEITH HEARNE" p={1} />
        <NameTag x={PC.w} y={150} name="ALAN WORSLEY" sub="LUCID DREAMER" p={box(now, T8.worsley)} />
        <Host now={now} x={PC.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.gifted, T8.code - 0.1, "A GIFTED LUCID DREAMER"], [T8.code, D10.from - 0.15, "A CODE, AGREED BEFOREHAND", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== K · SIGNAL
const SG = { bed: 700, eye: { x: 1130, y: 300, r: 196 }, h: 1470, host: 1800 } as const;
const sgNeon = [circleProp("signal-eyes", SG.eye.x, SG.eye.y, SG.eye.r + 24, NEO.cyan)];
const SGH = lyingHead(SG.bed, BED_TOP + 4);
const SG_KEYS: readonly CamKey[] = [[D10.to, 1.0, 960, 540], [D11.from - 0.65, 1.0, 960, 540], [D11.from, 1.25, SG.eye.x, 430]];
/** deliberate sweep: −1 left … 1 right, one full left–right in 1.3 s, starting left at `move` */
const sweep = (t: number) => (t < T8.move ? 0 : -Math.tanh(3 * Math.sin(((t - T8.move) * 2 * Math.PI) / 1.3)));
const Signal: React.FC<Now> = ({ now }) => {
  const e = sweep(now);
  const { x, y, r } = SG.eye;
  return (
    <>
      <SafeShot now={now} keys={SG_KEYS} worldW={1920} shot="sd-signal">
        <Room w={1920} wall="#c3ccfb" floor="#d59bb4" />
        <NeonGroup props={sgNeon} />
        <Bed x={SG.bed} c="#8a6f5c" />
        <Lying x={SG.bed} floor={BED_TOP + 4}>{(p) => <Sleeper {...p} expression="asleep" />}</Lying>
        <Quilt now={now} x={SG.bed} c="#ff9f45" c2="#ffc58a" />
        <Icon x={470} y={250} p={box(now, T8.once + 0.6)}>
          <path d="M -250 60 Q -318 40 -296 -20 Q -290 -72 -226 -72 Q -190 -128 -110 -112 Q -50 -150 20 -120 Q 90 -150 142 -108 Q 226 -114 238 -54 Q 310 -30 282 30 Q 268 70 206 62 Q 146 104 76 76 Q 0 112 -74 80 Q -168 104 -250 60 Z" fill="#fffaf0" />
          <circle cx={(SGH.x + 60 - 470) * 0.55} cy={138} r={17} fill="#fffaf0" /><circle cx={(SGH.x + 60 - 470) * 0.8} cy={196} r={11} fill="#fffaf0" />
          <T x={0} y={-22} t="WAIT… THIS IS" size={46} c={PAL.navy} /><T x={0} y={36} t="A DREAM!" size={54} c="#6a4fd0" />
        </Icon>
        <L kind="props">
          <g {...O} strokeWidth={3.2}>
            <circle cx={x} cy={y} r={r} fill="#ffffff" />
            {[-1, 1].map((s) => <g key={s}><Lid x={x + s * 85} y={y - 14} w={66} e={e} /><path d={`M ${x + s * 85 - 52} ${y - 92} Q ${x + s * 85} ${y - 112} ${x + s * 85 + 52} ${y - 92}`} fill="none" strokeWidth={9} /></g>)}
            <Arrow x={x - 62} y={y + 106} d={-1} on={e < -0.4 ? 1 : 0} s={0.9} /><Arrow x={x + 62} y={y + 106} d={1} on={e > 0.4 ? 1 : 0} s={0.9} />
          </g>
        </L>
        <Hearne x={SG.h} y={FEET} scale={1.7} facing={-1} expression={now > T8.again ? "shock" : "neutral"} leftArm={10} rightArm={8} />
        <Host now={now} x={SG.host} wow={now > T8.again} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.once, T8.move - 0.1, "INSIDE THE DREAM…"], [T8.move, T8.again - 0.1, "LEFT. RIGHT. LEFT. RIGHT.", C_KEY], [T8.again, D11.from - 0.2, "NO ORDINARY DREAM DOES THIS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== L · NEEDLE
const ND = { h: 215, bd: { x: 750, y: 390, w: 640, h: 500 }, fl: { x: 1455, y: 300, w: 560, h: 315 }, cal: { x: 1250, y: 700 }, host: 1730 } as const;
const ndNeon = [frNeon("needle-s41", ND.fl, NEO.gold), pn("needle-chart", ND.bd, NEO.pink)];
const ND_KEYS: readonly CamKey[] = [[D11.to, 1.0, 960, 540], [ACT8_END, 1.0, 960, 540]];
const eog = (t: number) => { const k = ease(t, T8.needle, T8.needle + 0.3); return (1 - k) * 0.1 * Math.sin(t * 9) + k * Math.tanh(2.6 * Math.sin(((t - T8.needle) * 2 * Math.PI) / 1.3)); };
export const Needle: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = ND.bd;
  const x0 = x - w / 2 + 40;
  const tw = w - 160;
  const row = (cy: number, a: number, c: string, f: (t: number) => number) => (
    <g>
      <Trace now={now} x={x0} y={cy} w={tw} a={a} c={c} f={f} span={6} sw={5} />
      <g {...O} strokeWidth={2.6}><path d={`M ${x0 + tw} ${cy - a * f(now)} L ${x + w / 2 - 34} ${cy - 10}`} strokeWidth={11} /><path d={`M ${x0 + tw} ${cy - a * f(now)} L ${x + w / 2 - 34} ${cy - 10}`} strokeWidth={6} stroke="#c0c7d4" /><circle cx={x + w / 2 - 34} cy={cy - 10} r={15} fill="#7a86b8" /><circle cx={x0 + tw} cy={cy - a * f(now)} r={7} fill={c} /></g>
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={ND_KEYS} worldW={1920} shot="sd-needle">
        <Room w={1920} wall="#fff0b8" floor="#9fb4ea" />
        <NeonGroup props={ndNeon} />
        <Panel {...ND.bd} c="#fffdf4" />
        <L kind="props">
          {Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${x - w / 2 + 30 + i * 58} ${y - h / 2 + 90} L ${x - w / 2 + 30 + i * 58} ${y + h / 2 - 24}`} stroke="#f3dcd0" strokeWidth={2} />)}
          <T x={x0} y={y - 178} t="EYES" size={44} c="#c9343f" anchor="start" />
          {row(y - 74, 62, "#d8342c", eog)}
          {now > T8.waves - 0.6 && <><path d={`M ${x0} ${y + 44} L ${x + w / 2 - 40} ${y + 44}`} stroke="#d5cbb4" strokeWidth={3} /><T x={x0} y={y + 98} t="BRAIN: REM SLEEP" size={44} c="#3f6fd8" anchor="start" />{row(y + 166, 40, "#3f6fd8", fastWave)}</>}
          {now <= T8.waves - 0.6 && <T x={x} y={y + 150} t={now > T8.sweeps - 0.1 ? "LEFT · RIGHT · LEFT · RIGHT" : now > T8.needle + 0.2 ? "THE EYES ARE MOVING…" : "WAITING FOR THE CODE…"} size={36} c={PAL.navy} />}
          <T x={x + w / 2 - 34} y={y - 184} t="picture only" size={26} c="#8b93a7" hand anchor="end" />
        </L>
        <Fl now={now} n={41} f={ND.fl} />
        <L kind="props"><g transform={`translate(${ND.cal.x} ${ND.cal.y}) scale(0.92)`}><Page top="APRIL 1975" big="12" c="#ff6b6b" /></g></L>
        <Hearne x={ND.h} y={FEET} scale={1.75} facing={1} expression={now > T8.sweeps ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={ND.host} wow={now > T8.sweeps} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.april, T8.needle - 0.1, "APRIL 12, 1975"], [T8.needle, T8.sweeps - 0.1, "THE NEEDLE STARTS TO MOVE"], [T8.sweeps, T8.waves - 0.1, "A MESSAGE FROM INSIDE A DREAM", C_KEY], [T8.waves, ACT8_END - 0.05, "AND HE IS STILL IN REM SLEEP", C_GOOD]]} /></Screen>
    </>
  );
};
export const NEEDLE_GATE = gr(ND_KEYS, ACT8_END, ND.fl);

// ------------------------------------------------------------------ scene list
export const ACT8_SCENES = [
  crossScene("sd-dive-links", D0.from, D0.to, { outer: Links, inner: Incubate, portal: LINKS_GATE, flash: null }),
  mkScene("sd-incubate", D0.to, D1.from, Incubate),
  crossScene("sd-dive-incubate", D1.from, D1.to, { outer: Incubate, inner: Students, portal: gr(IN_KEYS, D1.from, IN.bd), flash: null }),
  mkScene("sd-students", D1.to, D2.from, Students),
  crossScene("sd-dive-students", D2.from, D2.to, { outer: Students, inner: Try, portal: gr(ST_KEYS, D2.from, ST.bd), flash: null }),
  mkScene("sd-try", D2.to, D3.from, Try),
  crossScene("sd-dive-raccoon", D3.from, D3.to, { outer: Try, inner: Barter, portal: gr(TR_KEYS, D3.from, TR.fl), flash: null }),
  mkScene("sd-barter", D3.to, D4.from, Barter),
  crossScene("sd-dive-barter", D4.from, D4.to, { outer: Barter, inner: CabinS, portal: gr(MD_KEYS, D4.from, MIND.screen), flash: null }),
  mkScene("sd-cabin", D4.to, D5.from, CabinS),
  crossScene("sd-door-cockpit", D5.from, D5.to, { outer: CabinS, inner: Shaft6, portal: gr(CB_KEYS, D5.from, CB.door), openAt: 0.6, flash: null }),
  mkScene("sd-shaft6", D5.to, D6.from, Shaft6),
  crossScene("sd-door6", D6.from, D6.to, { outer: Shaft6, inner: Argue, portal: SHAFT_GATE6, openAt: 0.6, flash: null }),
  mkScene("sd-argue", D6.to, D7.from, Argue),
  crossScene("sd-dive-argue", D7.from, D7.to, { outer: Argue, inner: Hull, portal: gr(AR_KEYS, D7.from, AR.bd), flash: null }),
  mkScene("sd-hull", D7.to, D8.from, Hull),
  crossScene("sd-dive-hull", D8.from, D8.to, { outer: Hull, inner: Eyes, portal: gr(HU_KEYS, D8.from, HU.fl), flash: null }),
  mkScene("sd-eyes", D8.to, D9.from, Eyes),
  crossScene("sd-dive-eyes", D9.from, D9.to, { outer: Eyes, inner: Pact, portal: gr(EY_KEYS, D9.from, { x: EY.eye.x, y: EY.eye.y, w: 330, h: 300 }), flash: null }),
  mkScene("sd-pact", D9.to, D10.from, Pact),
  crossScene("sd-dive-pact", D10.from, D10.to, { outer: Pact, inner: Signal, portal: gr(PC_KEYS, D10.from, PC.bd), flash: null }),
  mkScene("sd-signal", D10.to, D11.from, Signal),
  crossScene("sd-dive-signal", D11.from, D11.to, { outer: Signal, inner: Needle, portal: gr(SG_KEYS, D11.from, { x: SG.eye.x, y: SG.eye.y, w: 300, h: 270 }), flash: null }),
  mkScene("sd-needle", D11.to, ACT8_END, Needle),
];

export const ACT8_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T8.harvard + 0.5, "pop"), cue(T8.nudge, "boing", 0.35), cue(T8.incub, "ding", 0.4), cue(T8.asked - 0.15, "swipe", 0.5), cue(T8.pick, "pop"), cue(T8.think, "clock-tick", 0.5), cue(T8.think + 0.1, "pop", 0.8), cue(T8.fall, "pop"), cue(D1.from, "whoosh"),
  cue(T8.week + 0.6, "click"), cue(T8.half + 0.1, "pop-small"), cue(T8.half + 0.5, "pop-small"), cue(T8.chosen, "click"), cue(T8.half2 + 0.2, "ding", 0.4), cue(T8.answer, "sparkle-twinkle", 0.4), cue(D2.from, "whoosh"),
  cue(T8.tries + 0.7, "pop-small"), cue(T8.okay - 0.1, "pop"), cue(T8.budget, "marker", 0.4), cue(T8.budget + 1.0, "whoosh-soft"), cue(T8.nextM, "deskbell", 0.3), cue(T8.rac - 0.1, "pop"), cue(T8.spoons, "clank", 0.35), cue(D3.from, "whoosh"),
  cue(T8.glasses, "squeak", 0.3), cue(T8.hey - 0.1, "pop"), cue(T8.barter, "clank", 0.3), cue(T8.fault - 0.1, "pop"), cue(T8.lateral, "swipe", 0.5), cue(D4.from, "whoosh"),
  cue(T8.pass, "click"), cue(T8.dont, "pop-small"), cue(D5.from, "whoosh"),
  cue(T8.six + 0.5, "whoosh-soft"), cue(T8.cockpit, "click"), cue(T8.lucid, "ding", 0.45), cue(T8.lucid + 0.1, "stone-grind", 0.3), cue(D6.from, "whoosh"),
  cue(T8.cent + 0.8, "pop-small"), cue(T8.argued, "click"), cue(T8.knowing, "notification", 0.4), cue(T8.contra, "pop"), cue(T8.micro, "pop"), cue(T8.how, "knock", 0.45), cue(D7.from, "whoosh"),
  cue(T8.y1975, "pop"), cue(T8.hearne, "pop-small"), cue(T8.hull, "camera-shutter", 0.4), cue(T8.devised, "ding", 0.4), cue(D8.from, "whoosh"),
  cue(T8.quirk, "knock", 0.4), ...[0, 1, 2].map((i) => cue(T8.rest + i * 0.3, "click")), cue(T8.eyesNot, "ding", 0.4), cue(T8.eyesNot + 0.7, "swipe", 0.4), cue(D9.from, "whoosh"),
  cue(T8.worsley, "pop"), cue(T8.code, "click"), cue(T8.code + 0.64, "click", 0.8), cue(D10.from, "whoosh"),
  cue(T8.once + 0.6, "pop"), cue(T8.lab, "pop-small"), cue(T8.move, "swipe", 0.5), cue(T8.move + 0.65, "swipe", 0.5), cue(T8.move + 1.3, "swipe", 0.45), cue(T8.again, "notification", 0.4), cue(T8.noOrd, "click"), cue(D11.from, "whoosh"),
  cue(T8.april + 0.6, "pop"), cue(T8.needle, "marker", 0.45), cue(T8.needle + 1.3, "marker", 0.4), cue(T8.sweeps, "marker", 0.4), cue(T8.sweeps + 1.2, "ding", 0.4), cue(T8.waves - 0.6, "swipe", 0.45), cue(T8.rem, "sparkle-twinkle", 0.4),
];
