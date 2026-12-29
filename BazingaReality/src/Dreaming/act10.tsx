// Story 18.1 · ACT 10 = PART 10 (dive through the tightrope picture → "…keeps running on its own.")
//  A  SHAFT — LEVEL 7, the Waking Dream (Flow s45) → B  LLINÁS — real photo; 1991, awake vs dreaming → C  LOOPS — thalamus ↔ cortex, one
//  kind of process → D  SKULL — no camera, no light, no sound: only pulses (Flow s46) → E  SIMULATION — the brain paints the world →
//  F  SUM — dream + senses = awake → G  LEASH — the tethered dream, then free (Flow s47, s48).
// "On this view" stays on screen: it is Llinás and Paré's argument, not a settled fact. Brains and traces are simplified drawings.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT9_END, BALANCE_GATE, Balance } from "./act9";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Room, Tick, Trace, box, fastWave, frNeon, frRect, tallGate } from "./lib/base";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, O, PAL, Researcher } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { BrainSide, clamp01, ease, lerp } from "./lib/kit";
import { Lift } from "./lib/lift";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { MIND, MindBack, PinkBrain, SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT9_END;
export const T10 = {
  top: at("at the top of the ladder", A), strange: at("the strangest realization", A), l7: at("Level Seven", A), waking: at("the Waking Dream", A), wait: at("Wait how can", A), waitEnd: endOf("a level of dreaming", A),
  ask: at("Ask Colombian", A), llinas: at("Rodolfo", A), pion: at("one of the pioneers", A), y1991: at("In 1991", A), pub: at("published an unsettling", A), dreamB: at("the dreaming brain and", A), wakeB: at("and the waking brain", A), wakeEnd: endOf("and the waking brain", A),
  loops: at("the thalamocortical loops", A), circ: at("the rhythmic electrical", A), thal: at("between the thalamus", A), cort: at("the cerebral cortex", A), argued: at("they argued", A), waky: at("waking consciousness and REM", A), same: at("the same kind of process", A), sameEnd: endOf("the same kind of process", A),
  record: at("Your brain does not", A), cam: at("like a video camera", A), skull: at("Your skull", A), black: at("is pitch black", A), silent: at("completely silent", A), all: at("All your brain", A), pulses: at("tiny electrical pulses", A), eyes: at("from your eyes", A), ears: at("ears and skin", A), skin: at("skin", A + 40), skinEnd: endOf("ears and skin", A),
  sparse: at("From those sparse", A), gen: at("constantly generates", A), three: at("three dimensional", A), color: at("color rendered", A), real: at("simulation of reality", A), inside: at("from the inside out", A), insEnd: endOf("from the inside out", A),
  other: at("In other words", A), view: at("on this view", A), dream: at("is essentially a dream", A), constr: at("constrained and corrected", A), data: at("incoming sensory data", A), dataEnd: endOf("incoming sensory data", A),
  awake: at("When you are awake", A), leash: at("on a tight leash", A), asleep: at("When you fall asleep", A), gates: at("close the sensory gates", A), off: at("the leash comes off", A), exact: at("the exact same simulation", A), own: at("keeps running on its own", A), end: endOf("keeps running on its own", A),
};
export const ACT10_END = T10.end + 0.12;
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT9_END, to: ACT9_END + 1.0 };
const D1 = D(T10.waitEnd);
const D2 = D(T10.wakeEnd);
const D3 = D(T10.sameEnd);
const D4 = D(T10.skinEnd);
const D5 = D(T10.insEnd);
const D6 = D(T10.dataEnd);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
type R4 = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const gr = (keys: readonly CamKey[], t: number, r: R4, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<R4 & { readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <L kind="props"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} /></L>;
const pn = (id: string, r: R4, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);
/** a little landscape (house, tree, hill, sun) in a w × h window, centre origin; `line` = wire only, `col` = colour 0–1 */
const World: React.FC<{ readonly line: number; readonly col: number }> = ({ line, col }) => (
  <g>
    {line > 0.01 && <g opacity={line} fill="none" stroke="#7cf2c3" strokeWidth={5} strokeLinejoin="round"><path d="M -290 96 Q -120 20 40 78 Q 180 30 290 84" /><path d="M -90 80 L -90 -28 L 0 -92 L 90 -28 L 90 80 Z M -90 -28 L 90 -28 M 90 -28 L 142 -56 L 142 56 L 90 80 M 0 -92 L 54 -116 L 142 -56" /><path d="M -190 92 L -190 6" /><circle cx={-190} cy={-34} r={50} /><circle cx={226} cy={-70} r={36} /></g>}
    {col > 0.01 && <g opacity={col} {...O} strokeWidth={2.8}><rect x={-302} y={-120} width={604} height={300} fill="#a9e4ff" stroke="none" /><circle cx={226} cy={-70} r={36} fill="#ffd23f" /><path d="M -302 96 Q -120 20 40 78 Q 180 30 302 84 L 302 182 L -302 182 Z" fill="#7ecb74" /><path d="M 90 -28 L 142 -56 L 142 56 L 90 80 Z" fill="#e0a05a" /><path d="M 0 -92 L 54 -116 L 142 -56 L 90 -28 Z" fill="#c9443f" /><rect x={-90} y={-28} width={180} height={108} fill="#ffe2a8" /><path d="M -90 -28 L 0 -92 L 90 -28 Z" fill="#ff7f6e" /><rect x={-22} y={18} width={44} height={62} fill="#8a5a35" /><rect x={-70} y={-6} width={34} height={34} fill="#cfefff" /><rect x={36} y={-6} width={34} height={34} fill="#cfefff" /><path d="M -198 94 L -198 6 L -182 6 L -182 94 Z" fill="#8a5a35" /><circle cx={-190} cy={-34} r={50} fill="#4fb06a" /></g>}
  </g>
);

// ================================================================== A · SHAFT level 7
const S7: R4 = { x: 1500, y: fl(6) - 530, w: 533, h: 300 };
const s7Neon = [frNeon("shaft-s45", S7, NEO.gold)];
const SH_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, camY(5)], [T10.top - 0.1, 1.0, 960, camY(5)], [T10.top + 1.2, 1.0, 960, camY(6)], [D1.from - 0.55, 1.0, 960, camY(6)], [D1.from, 1.35, SHAFT.doorX, fl(6) - 260]];
const Shaft7: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={SH_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft7">
      <ShaftBack now={now} flow={false} open={(i) => (i < 6 ? 1 : ease(now, T10.waking, T10.waking + 0.5))} />
      <NeonGroup props={s7Neon} />
      <Fl now={now} n={45} f={S7} />
      <Lift now={now} keys={SH_KEYS} until={D1.from - 0.55} arm={now > T10.l7 ? 40 : 14} expression={now > T10.wait ? "neutral" : "happy"} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T10.top, T10.l7 - 0.1, "THE TOP OF THE LADDER"], [T10.l7, T10.wait - 0.1, "LEVEL 7 · THE WAKING DREAM", "#c8f3ef", undefined, 46], [T10.wait, D1.from - 0.02, "BEING AWAKE IS A DREAM?", C_KEY]]} /></Screen>
  </>
);
const SHAFT_GATE7 = tallGate(SH_KEYS, D1.from, SHAFT.w, SHAFT.h, doorRect(6));

// ================================================================== B · LLINÁS
const LL = { eth: 235, bd: { x: 770, y: 390, w: 640, h: 480 }, ph: { x: 1360, y: 345, w: 330, h: 440 }, host: 1720 } as const;
const llNeon = [pn("llinas-board", LL.bd, NEO.cyan)];
const LL_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.18, LL.bd.x + 60, 440]];
const Llinas: React.FC<Now> = ({ now }) => {
  const { x, y } = LL.bd;
  const st = now > T10.y1991 - 0.1;
  const tr = (cy: number, c: string, sh: number) => <g><rect x={x - 280} y={cy - 56} width={560} height={112} rx={14} fill="#232a5c" {...O} strokeWidth={2.4} /><Trace now={now + sh} x={x - 264} y={cy} w={528} a={42} c={c} f={fastWave} span={3} sw={5} /></g>;
  return (
    <>
      <SafeShot now={now} keys={LL_KEYS} worldW={1920} shot="sd-llinas">
        <Room w={1920} wall="#ffe3c2" floor="#8fc9c2" />
        <NeonGroup props={llNeon} />
        <Panel {...LL.bd} />
        <L kind="props">
          <T x={x} y={y - 176} t={st ? "SPOT THE DIFFERENCE" : "BRAIN WAVES"} size={st ? 44 : 52} c={PAL.navy} />
          {!st && <>{tr(y - 50, "#7cf2c3", 0)}{tr(y + 90, "#ffd23f", 40)}<T x={x} y={y + 200} t="HIS LIFE'S WORK" size={38} c="#5b6070" /></>}
          {st && <>
            {now > T10.dreamB - 0.1 ? <>{tr(y - 82, "#b9a8ff", 0)}<T x={x} y={y + 12} t="DREAMING (REM)" size={36} c="#6a4fd0" /></> : <rect x={x - 280} y={y - 138} width={560} height={112} rx={14} fill="none" stroke="#a9b8dd" strokeWidth={3} strokeDasharray="14 10" />}
            {now > T10.wakeB - 0.1 ? <>{tr(y + 104, "#ffd23f", 40)}<T x={x} y={y + 200} t="AWAKE" size={36} c="#c98100" /></> : <rect x={x - 280} y={y + 48} width={560} height={112} rx={14} fill="none" stroke="#a9b8dd" strokeWidth={3} strokeDasharray="14 10" />}
          </>}
        </L>
        <Framed item={ARCHIVE.llinas} x={LL.ph.x} y={LL.ph.y} w={LL.ph.w} h={LL.ph.h} p={now < D1.to ? 1 : 1} t={(now - D1.from) / 14} label="RODOLFO LLINÁS" />
        <Icon x={LL.ph.x} y={694} p={box(now, T10.y1991 + 0.5)}><rect x={-170} y={-42} width={340} height={84} rx={18} fill="#ffd23f" /><T x={0} y={14} t="+ DENIS PARÉ" size={40} c={PAL.navy} /></Icon>
        <Ethan x={LL.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T10.wakeB ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={LL.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.ask, T10.y1991 - 0.1, "A PIONEER OF BRAIN-WAVE RESEARCH"], [T10.pub, D2.from - 0.15, "1991 · AN UNSETTLING COMPARISON", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · LOOPS
const LO = { r: 215, b: { x: 830, y: 390, s: 1.3 }, lab: 1470, host: 1765 } as const;
const loNeon = [rectProp("loop-cortex", LO.lab - 188, 142, 376, 116, 26, NEO.gold), rectProp("loop-thal", LO.lab - 188, 332, 376, 116, 26, NEO.pink)];
const LO_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.3, LO.b.x + 20, 420]];
const LOOP_TO: readonly (readonly [number, number])[] = [[-176, -84], [-30, -176], [130, -168], [218, -40]];
const Loops: React.FC<Now> = ({ now }) => {
  const { x, y, s } = LO.b;
  const p = (a: number, b: number) => ({ x: x + a * s, y: y + b * s });
  const th = p(22, 22);
  const run = ease(now, T10.loops, T10.loops + 0.6);
  const dreamy = now > T10.waky + 0.9;
  const c = dreamy ? "#8a6ff0" : "#ff9a2e";
  return (
    <>
      <SafeShot now={now} keys={LO_KEYS} worldW={1920} shot="sd-loops">
        <Room w={1920} wall="#d5e4ff" floor="#e6b38c" />
        <NeonGroup props={loNeon} />
        <L kind="props">
          <BrainSide x={x} y={y} s={s} />
          {LOOP_TO.map(([a, b], i) => {
            const q = p(a, b);
            const mx = (th.x + q.x) / 2;
            const my = (th.y + q.y) / 2;
            const nx = (q.y - th.y) * 0.24;
            const ny = -(q.x - th.x) * 0.24;
            const dot = (sg: number, off: number) => { const u = (now * 0.75 + off + i * 0.21) % 1; const v = 1 - u; const f = sg > 0 ? [th, q] : [q, th]; const m = { x: mx + sg * nx, y: my + sg * ny }; return <circle cx={v * v * f[0].x + 2 * v * u * m.x + u * u * f[1].x} cy={v * v * f[0].y + 2 * v * u * m.y + u * u * f[1].y} r={11} fill="#ffffff" {...O} strokeWidth={2.4} />; };
            return (
              <g key={a} opacity={run}>
                {[1, -1].map((sg) => <g key={sg}><path d={`M ${th.x} ${th.y} Q ${mx + sg * nx} ${my + sg * ny} ${q.x} ${q.y}`} fill="none" {...O} strokeWidth={13} /><path d={`M ${th.x} ${th.y} Q ${mx + sg * nx} ${my + sg * ny} ${q.x} ${q.y}`} fill="none" stroke={c} strokeWidth={8} /></g>)}
                <circle cx={q.x} cy={q.y} r={26} fill="#ffe27a" {...O} strokeWidth={2.8} />{dot(1, 0)}{dot(-1, 0.5)}
              </g>
            );
          })}
          <circle cx={th.x} cy={th.y} r={46} fill="#ff8fb3" {...O} strokeWidth={3} opacity={run} />
          {([[200, "CORTEX", "#ffe27a", T10.cort], [390, "THALAMUS", "#ffb3c8", T10.thal]] as const).map(([ly, t, f, q]) => <g key={t}><rect x={LO.lab - 170} y={ly - 40} width={340} height={80} rx={18} fill={now > q ? f : "#ffffff"} {...O} strokeWidth={2.8} /><T x={LO.lab} y={ly + 16} t={now > q ? t : "?"} size={46} c={now > q ? PAL.navy : "#a9b3cc"} /></g>)}
          {now > T10.thal && <path d={`M ${th.x + 48} ${th.y} Q ${(th.x + LO.lab) / 2} ${th.y + 60} ${LO.lab - 172} 390`} fill="none" {...O} strokeWidth={4} pathLength={1} strokeDasharray={`${ease(now, T10.thal, T10.thal + 0.5)} 1`} />}
          {now > T10.cort && <path d={`M ${p(218, -40).x + 28} ${p(218, -40).y} Q ${LO.lab - 230} ${p(218, -40).y - 30} ${LO.lab - 172} 200`} fill="none" {...O} strokeWidth={4} pathLength={1} strokeDasharray={`${ease(now, T10.cort, T10.cort + 0.5)} 1`} />}
          <T x={x} y={806} t="SIMPLIFIED SIDE VIEW" size={28} c="#6a7390" />
        </L>
        <Slot x={LO.lab} y={550} w={336} h={88} on={now < T10.waky + 0.15} s={56} />
        <Icon x={LO.lab} y={550} p={box(now, T10.waky)}><rect x={-170} y={-46} width={340} height={92} rx={20} fill={dreamy ? "#c9b6ff" : "#ffd9a0"} /><T x={0} y={16} t={dreamy ? "REM DREAM" : "AWAKE"} size={46} c={PAL.navy} /></Icon>
        <Researcher x={LO.r} y={FEET} scale={1.6} facing={1} expression={now > T10.same ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={LO.host} wow={now > T10.same} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.loops, T10.circ - 0.1, "THE THALAMOCORTICAL LOOPS", C_KEY], [T10.circ, T10.argued - 0.1, "RHYTHMS BOUNCING BACK AND FORTH"], [T10.argued, T10.same - 0.1, "THEIR ARGUMENT…"], [T10.same, D3.from - 0.15, "THE SAME KIND OF PROCESS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== D · SKULL
const SK = { eth: 220, hd: { x: 770, y: 400 }, fl: { x: 1430, y: 320, w: 620, h: 349 }, host: 1710 } as const;
const skNeon = [frNeon("pulses-s46", SK.fl, NEO.blue)];
const SK_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.2, SK.fl.x - 120, 430]];
const Skull: React.FC<Now> = ({ now }) => {
  const { x, y } = SK.hd;
  const st = now > T10.skull - 0.15;
  const feed = (q: number, d: string, c: string, x0: number, y0: number, x1: number, y1: number) => now > q && <g><path d={d} fill="none" {...O} strokeWidth={11} /><path d={d} fill="none" stroke={c} strokeWidth={6} />{[0, 0.33, 0.66].map((o) => { const u = (now * 1.1 + o) % 1; return <circle key={o} cx={lerp(x0, x1, u)} cy={lerp(y0, y1, u)} r={10} fill="#ffd23f" {...O} strokeWidth={2.4} />; })}</g>;
  return (
    <>
      <SafeShot now={now} keys={SK_KEYS} worldW={1920} shot="sd-skull">
        <Room w={1920} wall="#ffd8e2" floor="#9fb8ee" />
        <NeonGroup props={skNeon} />
        {!st && (
          <L kind="props">
            <g transform={`translate(${x} ${y + 20})`} {...O} strokeWidth={3.2}>
              <path d="M -60 130 L -150 440 M 60 130 L 150 440 M 0 130 L 0 440" strokeWidth={18} stroke="#5b6070" /><rect x={-190} y={-110} width={300} height={230} rx={24} fill="#5b6bd0" /><path d="M 110 -40 L 200 -92 L 200 100 L 110 48 Z" fill="#3a3f7a" /><circle cx={-110} cy={-150} r={54} fill="#8f9bff" /><circle cx={16} cy={-160} r={64} fill="#8f9bff" /><circle cx={-110} cy={-150} r={14} fill="#ffffff" /><circle cx={16} cy={-160} r={16} fill="#ffffff" /><circle cx={-140} cy={-66} r={13} fill="#ff5d5d" /><T x={-36} y={36} t="REC" size={54} c="#ffffff" />
            </g>
          </L>
        )}
        <Tick x={x - 20} y={y + 20} p={box(now, T10.cam, T10.skull - 0.4)} s={2.6} />
        {st && (
          <L kind="props">
            <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3.2}>
              <path d="M -90 330 L -96 210 Q -222 150 -222 -40 Q -210 -262 20 -266 Q 236 -258 240 -50 Q 240 0 262 46 Q 276 72 240 82 L 238 140 Q 236 196 170 192 L 118 190 L 122 330 Z" fill="#ffe9d6" />
              <path d="M -178 -40 Q -170 -224 20 -226 Q 200 -222 200 -52 Q 198 40 110 66 Q 0 100 -104 62 Q -180 24 -178 -40 Z" fill="#14162b" />
              {now > T10.black - 0.1 && now < T10.all && <T x={10} y={-86} t="NO LIGHT" size={48} c="#8f9bff" />}{now > T10.silent - 0.1 && now < T10.all && <T x={10} y={-14} t="NO SOUND" size={48} c="#8f9bff" />}
              {feed(T10.eyes - 0.05, "M 214 -20 L 60 -60", "#8fd4ff", 214, -20, 60, -60)}{feed(T10.ears - 0.05, "M -30 126 L 0 -30", "#ffb35c", -30, 126, 0, -30)}{feed(T10.skin - 0.05, "M 20 326 L 26 -30", "#ff9fb8", 20, 326, 26, -30)}
              {now > T10.pulses && [[-60, -120], [60, -150], [-110, -50], [110, -110], [20, -80]].map(([a, b], i) => <circle key={a} cx={a} cy={b} r={9 + 4 * Math.sin(now * 9 + i * 2)} fill="#ffd23f" stroke="none" opacity={0.5 + 0.5 * Math.sin(now * 7 + i)} />)}
              <ellipse cx={226} cy={-16} rx={24} ry={15} fill="#ffffff" /><circle cx={234} cy={-16} r={7} fill="#2b2b3a" stroke="none" /><path d="M -56 120 Q -66 92 -36 92 Q -4 94 -12 126 Q -20 158 -40 154 Q -52 148 -48 136" fill="#ffd3bf" />
            </g>
          </L>
        )}
        {([[600, T10.eyes], [700, T10.ears], [800, T10.skin]] as const).map(([b, q]) => <Slot key={b} x={1130} y={b} w={196} h={72} on={now > T10.pulses && now < q + 0.15} s={46} />)}
        {([["EYES", 1130, 600, T10.eyes, "#bfe4ff"], ["EARS", 1130, 700, T10.ears, "#ffd9a8"], ["SKIN", 1130, 800, T10.skin, "#ffc9d8"]] as const).map(([t, a, b, q, c]) => <Icon key={t} x={a} y={b} p={box(now, q)}><rect x={-100} y={-38} width={200} height={76} rx={18} fill={c} /><T x={0} y={15} t={t} size={42} c={PAL.navy} /></Icon>)}
        <Fl now={now} n={46} f={SK.fl} />
        <Ethan x={SK.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T10.black ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={SK.host} wow={now > T10.black && now < T10.all} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.record, T10.skull - 0.1, "YOUR BRAIN IS NOT A CAMERA"], [T10.skull, T10.all - 0.1, "PITCH BLACK. COMPLETELY SILENT.", C_KEY], [T10.all, D4.from - 0.15, "ONLY TINY ELECTRICAL PULSES", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E · SIMULATION
const SI_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.22, MIND.screen.x - 80, 430]];
const Simulate: React.FC<Now> = ({ now }) => {
  const line = ease(now, T10.gen - 0.1, T10.three + 0.4);
  const col = ease(now, T10.color - 0.1, T10.color + 0.7);
  return (
    <>
      <SafeShot now={now} keys={SI_KEYS} worldW={1920} shot="sd-simulate">
        <MindBack>
          <clipPath id="sdsim"><rect x={-302} y={-120} width={604} height={300} rx={8} /></clipPath>
          <rect x={-320} y={-200} width={640} height={62} rx={12} fill="#2ec4c6" /><T x={0} y={-154} t="REALITY, LIVE" size={42} c="#ffffff" />
          {line < 1 && Array.from({ length: 24 }, (_, i) => <circle key={i} cx={((i * 197) % 560) - 280} cy={((i * 83) % 250) - 90} r={7 + 3 * Math.sin(now * 8 + i)} fill="#ffd23f" opacity={(1 - line) * (0.4 + 0.6 * Math.abs(Math.sin(now * 4 + i)))} />)}
          <g clipPath="url(#sdsim)"><World line={line * (1 - col)} col={col} /></g>
        </MindBack>
        <PinkBrain mood={col > 0.5 ? "happy" : "neutral"} ra={now > T10.gen ? 46 + 7 * Math.sin(now * 6) : 20} la={20} />
        <Host now={now} x={MIND.hostX + 20} wow={col > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.sparse, T10.gen - 0.1, "FROM A FEW SPARSE SIGNALS…"], [T10.gen, T10.real - 0.1, "…A FULL 3D WORLD, IN COLOR", C_KEY], [T10.real, D5.from - 0.15, "BUILT FROM THE INSIDE OUT", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · SUM
const SM = { eth: 215, a: { x: 620, y: 400, w: 380, h: 420 }, b: { x: 1090, y: 400, w: 380, h: 420 }, c: { x: 1530, y: 330, w: 340, h: 330 }, host: 1765 } as const;
const SUM_AT = T10.constr + 0.95; // "corrected": the result card has ~2.7 s before the dive
const smNeon = [pn("sum-dream", SM.a, NEO.purple), pn("sum-senses", SM.b, NEO.cyan)];
const SM_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.2, SM.a.x + 60, 450]];
const Sum: React.FC<Now> = ({ now }) => {
  const fix = ease(now, T10.constr, T10.constr + 1.4);
  const wob = (1 - fix) * 9;
  return (
    <>
      <SafeShot now={now} keys={SM_KEYS} worldW={1920} shot="sd-sum">
        <Room w={1920} wall="#dff3c6" floor="#d3a6c9" />
        <NeonGroup props={smNeon} />
        <Panel {...SM.a} c="#efe6ff" /><Panel {...SM.b} c="#e3f7ff" />
        <L kind="props">
          <T x={SM.a.x} y={SM.a.y - 146} t="A DREAM" size={50} c="#6a4fd0" />
          <g transform={`translate(${SM.a.x} ${SM.a.y + 40}) skewX(${wob * Math.sin(now * 2.4)}) scale(0.56)`}><clipPath id="sdsum"><rect x={-302} y={-120} width={604} height={300} rx={34} /></clipPath><g clipPath="url(#sdsum)"><World line={0} col={1} /></g><rect x={-302} y={-120} width={604} height={300} rx={34} fill="none" {...O} strokeWidth={5} /></g>
          <T x={SM.a.x} y={SM.a.y + 184} t={fix > 0.5 ? "steady" : "wobbly"} size={40} c={PAL.navy} hand />
          <T x={SM.b.x} y={SM.b.y - 146} t="+ SENSES" size={50} c="#1f7fb8" />
          <g {...O} strokeWidth={3} opacity={now > T10.constr - 0.1 ? 1 : 0.35}>
            <g transform={`translate(${SM.b.x - 80} ${SM.b.y - 40})`}><path d="M -58 0 Q 0 -54 58 0 Q 0 54 -58 0 Z" fill="#ffffff" /><circle r={21} fill="#5b9cf5" /><circle r={9} fill="#2b2b3a" /></g>
            <g transform={`translate(${SM.b.x + 84} ${SM.b.y - 40})`}><path d="M -26 30 Q -44 -48 8 -52 Q 52 -48 40 0 Q 34 26 14 34 Q 6 58 -12 54 Q -26 48 -26 30 Z" fill="#ffd3bf" /><path d="M -8 -8 Q -2 -30 14 -26 Q 26 -18 12 0 Q 2 8 8 20" fill="none" strokeWidth={5} /></g>
            <g transform={`translate(${SM.b.x} ${SM.b.y + 90})`}><path d="M -46 54 L -46 6 Q -46 -4 -36 -4 L -30 -4 L -30 -44 Q -30 -54 -21 -54 Q -12 -54 -12 -44 L -12 -8 L -8 -8 L -8 -56 Q -8 -66 1 -66 Q 10 -66 10 -56 L 10 -8 L 14 -8 L 14 -48 Q 14 -58 23 -58 Q 32 -58 32 -48 L 32 4 L 50 -14 Q 60 -20 64 -10 L 40 40 Q 32 54 20 54 Z" fill="#ffd3bf" /></g>
          </g>
          {now > T10.constr && [0, 0.33, 0.66].map((o) => { const u = (now * 0.8 + o) % 1; return <circle key={o} cx={lerp(SM.b.x - 206, SM.a.x + 206, u)} cy={SM.a.y} r={12} fill="#ffd23f" {...O} strokeWidth={2.4} />; })}
        </L>
        <Slot x={SM.c.x} y={SM.c.y} w={296} h={256} on={now < SUM_AT + 0.25} s={120} />
        <Icon x={SM.c.x} y={SM.c.y} p={box(now, SUM_AT)}><rect x={-150} y={-130} width={300} height={260} rx={24} fill="#ffe27a" /><T x={0} y={-22} t="= BEING" size={52} c={PAL.navy} /><T x={0} y={46} t="AWAKE" size={62} c="#c9343f" /></Icon>
        <Ethan x={SM.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T10.data ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={SM.host} wow={now > T10.data} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.other, T10.dream - 0.1, "ON THIS VIEW…"], [T10.dream, T10.constr - 0.1, "BEING AWAKE IS A KIND OF DREAM", C_KEY], [T10.constr, D6.from - 0.15, "CORRECTED LIVE BY YOUR SENSES", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · LEASH
const LS = { eth: 240, peg: 760, fl: { x: 1400, y: 330, w: 660, h: 371 }, host: 1710 } as const;
const lsNeon = [frNeon("balloon-s47", LS.fl, NEO.orange)];
const LS_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [ACT10_END, 1.0, 960, 540]];
export const Leash: React.FC<Now> = ({ now }) => {
  const free = ease(now, T10.off, T10.off + 1.1);
  const sleep = now > T10.asleep + 0.6;
  const cx = LS.peg - 60 + (6 + 26 * free) * Math.sin((now - T10.awake) * (1.2 + 0.4 * free));
  const cy = lerp(400, 250, free) + 7 * Math.sin(now * 1.9);
  const slack = clamp01(free * 1.6);
  return (
    <>
      <SafeShot now={now} keys={LS_KEYS} worldW={1920} shot="sd-leash">
        <Room w={1920} wall="#c9ecff" floor="#8fcf9a" />
        <NeonGroup props={lsNeon} />
        <L kind="props">
          <g {...O} strokeWidth={3}>
            {free < 0.02 ? <><path d={`M ${LS.peg} 780 L ${cx} ${cy + 96}`} fill="none" strokeWidth={11} /><path d={`M ${LS.peg} 780 L ${cx} ${cy + 96}`} fill="none" stroke="#d99a5b" strokeWidth={6} /></> : <><path d={`M ${LS.peg} 780 Q ${LS.peg + 60 * slack} ${780 + 60 * slack} ${LS.peg + 130 * slack} ${lerp(500, 884, slack)}`} fill="none" strokeWidth={11} /><path d={`M ${LS.peg} 780 Q ${LS.peg + 60 * slack} ${780 + 60 * slack} ${LS.peg + 130 * slack} ${lerp(500, 884, slack)}`} fill="none" stroke="#d99a5b" strokeWidth={6} /></>}
            <path d={`M ${LS.peg - 16} 770 L ${LS.peg + 16} 770 L ${LS.peg + 16} ${FEET - 6} L ${LS.peg - 16} ${FEET - 6} Z`} fill="#a8703f" />
            <rect x={LS.peg - 120} y={796} width={240} height={66} rx={14} fill={sleep ? "#5f6b88" : "#2f9e62"} />
          </g>
          <T x={LS.peg} y={842} t="SENSES" size={42} c="#ffffff" />
          <g transform={`translate(${cx} ${cy}) rotate(${3 * free * Math.sin(now * 2)})`} {...O} strokeWidth={3}>
            <path d="M -166 62 Q -232 52 -220 -10 Q -216 -62 -152 -62 Q -122 -122 -50 -104 Q 6 -140 66 -104 Q 140 -118 160 -56 Q 226 -48 218 16 Q 212 66 150 64 Q 100 104 40 78 Q -20 108 -70 78 Q -122 98 -166 62 Z" fill="#dcd0ff" />
            <T x={0} y={-14} t="YOUR" size={44} c="#6a4fd0" /><T x={0} y={38} t="DREAM" size={52} c="#6a4fd0" />
          </g>
        </L>
        <Fl now={now} n={47} f={LS.fl} />
        {free > 0.01 && <g opacity={free}><Fl now={now} n={48} f={LS.fl} /></g>}
        <Ethan x={LS.eth} y={FEET} scale={CAST_S} facing={1} expression={sleep ? "asleep" : "happy"} rightArm={16} />
        <Host now={now} x={LS.host} wow={free > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.awake, T10.asleep - 0.1, "AWAKE: THE DREAM IS ON A LEASH", C_KEY], [T10.asleep, T10.off - 0.1, "ASLEEP: THE SENSES CLOSE"], [T10.off, T10.exact - 0.1, "THE LEASH COMES OFF", C_WARN], [T10.exact, ACT10_END - 0.05, "SAME ENGINE, RUNNING ON ITS OWN", C_KEY]]} /></Screen>
    </>
  );
};
export const LEASH_GATE = gr(LS_KEYS, ACT10_END, LS.fl);

// ------------------------------------------------------------------ scene list
export const ACT10_SCENES = [
  crossScene("sd-dive-rope", D0.from, D0.to, { outer: Balance, inner: Shaft7, portal: BALANCE_GATE, flash: null }),
  mkScene("sd-shaft7", D0.to, D1.from, Shaft7),
  crossScene("sd-door7", D1.from, D1.to, { outer: Shaft7, inner: Llinas, portal: SHAFT_GATE7, openAt: 0.6, flash: null }),
  mkScene("sd-llinas", D1.to, D2.from, Llinas),
  crossScene("sd-dive-llinas", D2.from, D2.to, { outer: Llinas, inner: Loops, portal: gr(LL_KEYS, D2.from, LL.bd), flash: null }),
  mkScene("sd-loops", D2.to, D3.from, Loops),
  crossScene("sd-dive-loops", D3.from, D3.to, { outer: Loops, inner: Skull, portal: gr(LO_KEYS, D3.from, { x: LO.b.x + 10, y: LO.b.y - 40, w: 420, h: 300 }), flash: null }),
  mkScene("sd-skull", D3.to, D4.from, Skull),
  crossScene("sd-dive-pulses", D4.from, D4.to, { outer: Skull, inner: Simulate, portal: gr(SK_KEYS, D4.from, SK.fl), flash: null }),
  mkScene("sd-simulate", D4.to, D5.from, Simulate),
  crossScene("sd-dive-simulate", D5.from, D5.to, { outer: Simulate, inner: Sum, portal: gr(SI_KEYS, D5.from, MIND.screen), flash: null }),
  mkScene("sd-sum", D5.to, D6.from, Sum),
  crossScene("sd-dive-sum", D6.from, D6.to, { outer: Sum, inner: Leash, portal: gr(SM_KEYS, D6.from, SM.a), flash: null }),
  mkScene("sd-leash", D6.to, ACT10_END, Leash),
];

export const ACT10_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T10.top, "whoosh-soft"), cue(T10.strange, "sparkle-twinkle", 0.4), cue(T10.l7, "ding", 0.45), cue(T10.waking, "stone-grind", 0.3), cue(T10.wait, "pop"), cue(D1.from, "whoosh"),
  cue(T10.ask + 0.6, "pop-small"), cue(T10.llinas, "camera-shutter", 0.45), cue(T10.pion, "click"), cue(T10.y1991 - 0.1, "swipe", 0.5), cue(T10.pub, "pop"), cue(T10.dreamB, "pop"), cue(T10.wakeB, "pop"), cue(D2.from, "whoosh"),
  cue(T10.loops, "neuron-zap", 0.45), cue(T10.circ, "click"), cue(T10.thal, "pop"), cue(T10.cort, "pop"), cue(T10.argued, "click"), cue(T10.waky, "pop"), cue(T10.waky + 0.9, "swipe", 0.45), cue(T10.same, "ding", 0.45), cue(D3.from, "whoosh"),
  cue(T10.record + 0.6, "click"), cue(T10.cam, "knock", 0.45), cue(T10.skull - 0.15, "whoosh-soft"), cue(T10.black, "power-down", 0.35), cue(T10.silent, "pop-small"), cue(T10.pulses, "neuron-zap", 0.45), cue(T10.eyes, "pop"), cue(T10.ears, "pop"), cue(T10.skin, "pop"), cue(D4.from, "whoosh"),
  cue(T10.sparse + 0.5, "pop-small"), cue(T10.gen, "marker", 0.45), cue(T10.three, "marker", 0.4), cue(T10.color, "sparkle-twinkle", 0.45), cue(T10.inside, "ding", 0.4), cue(D5.from, "whoosh"),
  cue(T10.view, "pop-small"), cue(T10.dream, "pop"), cue(T10.constr, "swipe", 0.5), cue(T10.constr + 1.3, "click"), cue(SUM_AT, "ding", 0.45), cue(D6.from, "whoosh"),
  cue(T10.awake + 0.5, "pop-small"), cue(T10.leash, "squeak", 0.3), cue(T10.asleep + 0.6, "whoosh-soft"), cue(T10.gates, "click"), cue(T10.off, "boing", 0.35), cue(T10.off + 0.3, "whoosh-soft"), cue(T10.exact, "pop-small"), cue(T10.own, "sparkle-twinkle", 0.4),
];
