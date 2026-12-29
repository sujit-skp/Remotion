// Story 18.1 · ACT 5 = PART 5 (dive through the cave picture → "It may be time spent in REM sleep.")
//  A  WALL — without a lock he would run into his bedroom wall →
//  B  SAFETY SWITCH — REM atonia: brainstem → spine → muscles off; heart, diaphragm and eyes stay on →
//  C  CEMENT — the legs in wet cement (Flow s25) → D  NO REPLY — "Run!" goes down, nothing comes back →
//  E  STAPLER — Ethan and the giant stapler → his skull: the Pink Brain holds the PARALYSIS button →
//  F  DEBATE — still debated: mundane memories + people too → G  not a replay, simulations →
//  H  SHAFT — LEVEL 4, the Night Therapist → I  FURIOUS — to bed with a sharp memory, awake with a smooth one (Flow s26) →
//  J  WALKER — "time heals all wounds" → time spent in REM sleep (real photo). Part 6 opens with its dive.
// "why the legs feel heavy" and Walker's idea are told as "may". The body map is a simplified drawing (said on screen).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT4_END, CAVE_GATE, Cave } from "./act4";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Room, Tick, box, frNeon, frRect, tallGate, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Lying, O, PAL, Researcher, Toon, Vol, lyingHead } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { HostLive } from "./lib/host";
import { BrainSide, clamp01, ease, lerp } from "./lib/kit";
import { Lift } from "./lib/lift";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { MIND, MindBack, PinkBrain, SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT4_END;
export const T5 = {
  course: at("Of course if your brain", A), chase: at("a full body chase", A), danger: at("one obvious danger", A), leap: at("leap out of bed", A), sprint: at("and sprint into", A), wallEnd: endOf("your bedroom wall", A),
  prevent: at("To prevent that", A), stem: at("your brainstem flips", A), flip: at("a safety switch", A), atonia: at("REM atonia", A), pons: at("Specialized neurons", A), signal: at("send inhibitory signals", A), para: at("temporarily paralyzing", A), heart: at("Your heart keeps", A), dia: at("your diaphragm keeps", A), eyes: at("and your eyes stay", A), moveEnd: endOf("stay free to move", A),
  lock: at("That safety lock", A), legs: at("your legs so often", A), cement: at("wading through wet cement", A), cemEnd: endOf("through wet cement", A),
  motor: at("Your motor cortex", A), run: at("Run but no feedback", A), noback: at("no feedback comes", A), repEnd: endOf("that they are moving", A),
  sprinting: at("Ethan is sprinting", A), stapler: at("a giant stapler", A), molasses: at("his feet stuck", A), why: at("Why can't I run faster", A), whyEnd: endOf("Why can't I run faster", A),
  inside: at("Inside his skull", A), holds: at("holds down a big", A), label: at("labeled paralysis", A), because: at("Because if I let go", A), kick: at("you're going to kick", A), dryEnd: endOf("the drywall again", A),
  tst: at("Threat Simulation Theory", at("the drywall again", A)), many: at("Many researchers point", A), mundane: at("mundane memories", A), social: at("social relationships", A), notjust: at("not just mortal", A), thrEnd: endOf("not just mortal threats", A),
  profound: at("But Level Three does", A), passive: at("Your sleeping brain is not", A), past: endOf("replaying the past", A), seems: at("It seems to be actively", A), simEnd: endOf("actively running simulations", A),
  l4: at("Which brings us to Level Four", A), ther: at("the Night Therapist", A), therEnd: endOf("the Night Therapist", A),
  ever: at("If you have ever gone", A), furious: at("furious", A), heartb: at("heartbroken", A), humil: at("or humiliated", A), woken: at("and woken up", A), calm: at("strangely calmer", A), sharp: at("like the sharp edges", A), sanded: at("sanded down", A), expEnd: endOf("you have experienced Level Four", A),
  saying: at("We have a common", A), heals: at("time heals all wounds", A), walker: at("neuroscientist Matthew Walker", A), notjt: at("it may not be just time", A), rem: at("time spent in REM", A), end: endOf("time spent in REM sleep", A),
};
export const ACT5_END = T5.end + 0.12;
const D0 = { from: ACT4_END, to: ACT4_END + 1.0 };
const D1 = { from: T5.wallEnd - 0.05, to: T5.wallEnd + 0.95 };
const D2 = { from: T5.moveEnd - 0.05, to: T5.moveEnd + 0.95 };
const D3 = { from: T5.cemEnd - 0.05, to: T5.cemEnd + 0.95 };
const D4 = { from: T5.repEnd - 0.05, to: T5.repEnd + 0.95 };
const D5 = { from: T5.whyEnd - 0.05, to: T5.whyEnd + 0.9 };
const D6 = { from: T5.dryEnd - 0.05, to: T5.dryEnd + 0.9 };
const D7 = { from: T5.thrEnd - 0.05, to: T5.thrEnd + 0.95 };
const D8 = { from: T5.simEnd - 0.05, to: T5.simEnd + 0.75 };
const D9 = { from: T5.therEnd - 0.05, to: T5.therEnd + 0.95 };
const D10 = { from: T5.expEnd - 0.05, to: T5.expEnd + 0.95 };
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };

/** The giant stapler, jaws open by k (0–1), nose to the right; centre at the hinge line, about 400 × 230. */
const Stapler: React.FC<{ readonly k: number }> = ({ k }) => (
  <g {...O} strokeWidth={3}>
    <path d="M -190 92 L 196 92 Q 212 92 212 76 L 206 62 L -190 62 Q -208 62 -208 78 Q -206 92 -190 92 Z" fill="#c9343f" />
    <rect x={150} y={48} width={44} height={16} rx={4} fill="#c0c7d4" />
    <g transform={`rotate(${-20 * k} -170 40)`}>
      <path d="M -170 52 L 190 40 L 190 14 L -170 14 Z" fill="#c0c7d4" />
      {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-120 + i * 24} 18 L ${-120 + i * 24} 44`} strokeWidth={2.4} stroke="#7d8598" />)}
      <path d="M -206 34 Q -214 -46 -130 -50 L 150 -44 Q 208 -40 206 20 L -170 24 Z" fill="#ff5d5d" />
      <path d="M -120 -26 L 110 -22" stroke="#ffb3b3" strokeWidth={11} />
      <circle cx={122} cy={-6} r={21} fill="#ffffff" /><circle cx={130} cy={-3} r={8} fill="#2b2b3a" stroke="none" /><path d="M 94 -34 L 142 -22" strokeWidth={8} />
    </g>
    <circle cx={-172} cy={48} r={17} fill="#8b93a7" />
  </g>
);

// ================================================================== A · WALL
const WA = { bed: 600, wall: 1390, ww: 150, host: 1740, hit: 1205 } as const;
const WF = 719;
const waNeon = [rectProp("wall-window", 926, 92, 150, 196, 20, NEO.gold)];
const waHead = { x: WA.hit, y: FEET - 318 * 1.6, r: 78 };
const WA_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, 540], [D1.from - 0.7, 1.0, 960, 540], [D1.from, 1.45, waHead.x, waHead.y]];
const Wall: React.FC<Now> = ({ now }) => {
  const h = lyingHead(WA.bed, WF);
  const up = now > T5.leap - 0.05;
  const run = clamp01((now - T5.leap - 0.35) / (D1.from - 0.95 - T5.leap - 0.35));
  const hit = run >= 1;
  const x = lerp(880, WA.hit, run);
  const jump = up && now < T5.leap + 0.35 ? Math.sin(((now - T5.leap + 0.05) / 0.4) * Math.PI) * 60 : 0;
  return (
    <>
      <SafeShot now={now} keys={WA_KEYS} worldW={1920} shot="sd-wall">
        <Room w={1920} wall="#c9d6ff" floor="#e6b98a" />
        <NeonGroup props={waNeon} />
        <L kind="props">
          <rect x={944} y={110} width={114} height={160} rx={10} fill="#4456b8" {...O} strokeWidth={2.8} /><circle cx={1029} cy={148} r={20} fill="#fff1b8" {...O} strokeWidth={2.4} /><path d="M 1001 110 L 1001 270 M 944 192 L 1058 192" {...O} strokeWidth={5} />
          <g {...O} strokeWidth={2.8}>
            <rect x={WA.wall - WA.ww / 2} y={90} width={WA.ww} height={FEET - 96} fill="#e58a6a" />
            {Array.from({ length: 16 }, (_, r) => <path key={r} d={`M ${WA.wall - WA.ww / 2} ${90 + r * 50} l ${WA.ww} 0 M ${WA.wall + (r % 2 ? 0 : -38)} ${90 + r * 50} l 0 50`} strokeWidth={3} stroke="#a5523a" />)}
            {hit && <path d={`M ${WA.wall - 75} 400 l 44 -34 l -10 40 l 52 6 M ${WA.wall - 75} 440 l 38 32 l -6 26`} fill="none" strokeWidth={5} />}
          </g>
        </L>
        <Bed x={WA.bed} c="#8a6fd0" />
        {!up && <Lying x={WA.bed} floor={WF}>{(p) => <Ethan {...p} expression="asleep" />}</Lying>}
        {up && <Ethan x={x} y={FEET - jump} scale={1.6} facing={1} expression={hit ? "shock" : "asleep"} leftArm={hit ? 40 : 60} rightArm={hit ? 60 : 78} walkPhase={hit ? undefined : now * 13} />}
        <Cloud x={600} y={270} w={600} h={250} p={box(now, T5.chase - 0.1, T5.leap - 0.4)} from={{ x: h.x + 40, y: h.y - 100 }} />
        <Icon x={600} y={250} p={box(now, T5.chase + 0.15, T5.leap - 0.4)}>
          <g transform={`translate(-104 14) scale(0.62)`}><Stapler k={0.5 + 0.5 * Math.sin(now * 9)} /></g>
          <g strokeWidth={9} fill="none" transform="translate(132 22)"><path d={`M 0 -30 L -30 ${-8 + 12 * Math.sin(now * 11)} M 0 -30 L 34 ${-16 - 12 * Math.sin(now * 11)} M 0 8 L ${28 * Math.sin(now * 11)} 62 M 0 8 L ${-28 * Math.sin(now * 11)} 62`} /><path d="M 0 -40 L 0 10" stroke="#2f4b8f" strokeWidth={20} /><circle cy={-66} r={23} fill="#ffffff" strokeWidth={3} /></g>
        </Icon>
        <Icon x={1232} y={158} p={box(now, D1.from - 0.95, D1.from + 0.3)} s={0.9}><path d="M 0 -84 L 26 -46 L 82 -66 L 66 -20 L 132 0 L 66 20 L 82 66 L 26 46 L 0 84 L -26 46 L -82 66 L -66 20 L -132 0 L -66 -20 L -82 -66 L -26 -46 Z" fill="#ffd23f" /><T x={0} y={19} t="BONK!" size={50} c="#c9343f" /></Icon>
        <Host now={now} x={WA.host} wow={hit} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.course + 0.5, T5.danger, "A FULL-BODY CHASE…"], [T5.danger, T5.leap, "ONE OBVIOUS DANGER", C_WARN], [T5.leap, D1.from - 0.2, "WHAT IF THE BODY JOINED IN?", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · SAFETY SWITCH
const SW = { res: 190, lev: { x: 500, y: 390 }, b: { x: 905, y: 430, w: 440, h: 660 }, card: 1410, host: 1770 } as const;
const swNeon = [rectProp("lock-body", SW.b.x - SW.b.w / 2 - 22, SW.b.y - SW.b.h / 2 - 22, SW.b.w + 44, SW.b.h + 44, 28, NEO.cyan), rectProp("lock-lever", SW.lev.x - 122, SW.lev.y - 192, 244, 384, 26, NEO.pink)];
const legGate = { x: SW.b.x + 44, y: SW.b.y + 190, r: 56 };
const SW_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.8, 1.0, 960, 540], [D2.from, 1.45, legGate.x, legGate.y]];
const Switch: React.FC<Now> = ({ now }) => {
  const on = ease(now, T5.flip, T5.flip + 0.35);
  const off = ease(now, T5.para, T5.para + 1.6);
  const { x, y, w, h } = SW.b;
  const keep = (yy: number, a: string, b: string, q: number, c: string, art: React.ReactNode) => (
    <Icon key={a} x={SW.card} y={yy} p={box(now, q)}><rect x={-225} y={-62} width={450} height={124} rx={22} fill={c} /><g transform="translate(-160 0)">{art}</g><T x={52} y={-6} t={a} size={36} c={PAL.navy} /><T x={52} y={36} t={b} size={30} c="#2f8f5b" /></Icon>
  );
  const beat = 1 + 0.14 * Math.max(0, Math.sin(now * 7));
  return (
    <>
      <SafeShot now={now} keys={SW_KEYS} worldW={1920} shot="sd-switch">
        <Room w={1920} wall="#ffe6b0" floor="#8fcfe0" />
        <NeonGroup props={swNeon} />
        <L kind="props">
          <g transform={`translate(${SW.lev.x} ${SW.lev.y})`} {...O} strokeWidth={2.8}>
            <rect x={-100} y={-170} width={200} height={340} rx={20} fill="#ffffff" />
            <T x={0} y={-122} t="SAFETY" size={38} c={PAL.navy} /><T x={0} y={-84} t="SWITCH" size={38} c={PAL.navy} />
            <rect x={-26} y={-58} width={52} height={150} rx={22} fill="#4a4e69" />
            <path d={`M 0 17 L 0 ${lerp(-34, 68, on)}`} strokeWidth={20} /><path d={`M 0 17 L 0 ${lerp(-34, 68, on)}`} stroke="#c0c7d4" strokeWidth={13} /><circle cy={lerp(-34, 68, on)} r={27} fill="#ff5d5d" />
            <rect x={-60} y={106} width={120} height={48} rx={14} fill={on > 0.5 ? "#5fd08a" : "#d5d9e6"} /><T x={0} y={142} t={on > 0.5 ? "ON" : "OFF"} size={34} c={on > 0.5 ? "#ffffff" : PAL.navy} />
          </g>
          <g transform={`translate(${x} ${y})`}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
            <g transform="translate(0 20)">
              {["#ffd9c2", "#8fa3d8"].map((c, i) => (
                <g key={c} opacity={i ? off : 1} fill={c} {...O} strokeWidth={3}>
                  <path d="M -30 -90 L -30 -64 Q -112 -52 -120 20 L -132 170 Q -134 196 -112 196 Q -94 196 -92 172 L -78 60 L -74 270 L -12 270 L 0 150 L 12 270 L 74 270 L 78 60 L 92 172 Q 94 196 112 196 Q 134 196 132 170 L 120 20 Q 112 -52 30 -64 L 30 -90 Z" />
                </g>
              ))}
              <circle cy={-180} r={98} fill="#ffd9c2" {...O} strokeWidth={3} />
              <path d="M -62 -196 Q -70 -262 -6 -262 Q 64 -266 66 -204 Q 64 -170 24 -168 L -28 -168 Q -60 -170 -62 -196 Z" fill="#ff9fc0" {...O} strokeWidth={3} /><path d="M -34 -226 q 14 -14 28 0 q 14 14 30 -2 M -28 -196 q 16 -12 30 0" fill="none" {...O} strokeWidth={3} />
              <path d="M 0 -138 L 0 120" stroke="#ffffff" strokeWidth={17} strokeLinecap="round" /><path d="M 0 -138 L 0 120" stroke="#7a6cf0" strokeWidth={9} strokeLinecap="round" strokeDasharray="12 9" />
              <circle cy={-150} r={on > 0.3 ? 19 + 2 * Math.sin(now * 9) : 16} fill={on > 0.3 ? "#2ec48a" : "#7a6cf0"} {...O} strokeWidth={3} />
              {now > T5.signal && [0, 1, 2, 3].map((i) => { const u = ((now - T5.signal) * 0.75 + i / 4) % 1; return <circle key={i} cy={lerp(-130, 118, u)} r={9} fill="#35c5e8" {...O} strokeWidth={2.4} opacity={Math.min(1, u * 6, (1 - u) * 6)} />; })}
              {now > T5.heart && <g transform={`translate(34 -14) scale(${0.62 * beat})`}><path d="M 0 34 C -60 -6 -40 -46 0 -18 C 40 -46 60 -6 0 34 Z" fill="#ff3f6c" {...O} strokeWidth={4} /></g>}
              {now > T5.dia && <path d={`M -72 ${46} Q 0 ${14 + 12 * Math.sin(now * 2.4)} 72 46`} fill="none" stroke="#ff9f1c" strokeWidth={12} strokeLinecap="round" />}
              {off > 0.5 && [[-106, 120], [106, 120], [-42, 220], [42, 220]].map(([px, py], i) => <g key={i} transform={`translate(${px} ${py})`} opacity={(off - 0.5) * 2}><path d="M -9 -4 L -9 -13 A 9 9 0 0 1 9 -13 L 9 -4" fill="none" {...O} strokeWidth={5} /><rect x={-15} y={-5} width={30} height={25} rx={5} fill="#ffc72e" {...O} strokeWidth={2.6} /></g>)}
            </g>
            <T x={0} y={318} t="simplified drawing" size={26} c="#8b93a7" hand />
          </g>
        </L>
        <L kind="props">
          <T x={SW.card} y={132} t="WHAT STAYS ON?" size={44} c={PAL.navy} />
          {([[235, T5.heart], [395, T5.dia], [555, T5.eyes]] as const).map(([yy, q]) => now < q + 0.3 && <g key={yy} transform={`translate(${SW.card} ${yy})`}><rect x={-223} y={-60} width={446} height={120} rx={22} fill="#fff6dc" stroke="#b08a4a" strokeWidth={4} strokeDasharray="18 13" /><T x={0} y={24} t="?" size={68} c="#b08a4a" /></g>)}
        </L>
        {keep(235, "HEART", "KEEPS BEATING", T5.heart, "#ffe0e7", <path d="M 0 40 C -66 -6 -44 -52 0 -20 C 44 -52 66 -6 0 40 Z" fill="#ff3f6c" transform={`scale(${beat})`} />)}
        {keep(395, "DIAPHRAGM", "KEEPS BREATHING", T5.dia, "#fff0c9", <><path d="M -6 -36 Q -44 -30 -44 26 Q -24 34 -6 18 Z M 6 -36 Q 44 -30 44 26 Q 24 34 6 18 Z" fill="#ff9fc0" /><path d={`M -46 40 Q 0 ${20 + 8 * Math.sin(now * 2.4)} 46 40`} fill="none" stroke="#ff9f1c" strokeWidth={9} /></>)}
        {keep(555, "EYES", "FREE TO MOVE", T5.eyes, "#d8f5e6", <><path d="M -48 0 Q 0 -44 48 0 Q 0 44 -48 0 Z" fill="#ffffff" /><circle cx={18 * Math.sin(now * 6)} r={16} fill="#3f7fe0" /><circle cx={18 * Math.sin(now * 6)} r={7} fill="#2b2b3a" stroke="none" /></>)}
        <Researcher x={SW.res} y={FEET} scale={1.5} facing={1} expression={now > T5.para && now < T5.heart ? "shock" : "neutral"} rightArm={now > T5.stem && now < T5.pons ? 32 : 18} />
        <Host now={now} x={SW.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.prevent, T5.atonia - 0.1, "THE BRAIN'S SAFETY SWITCH"], [T5.atonia, T5.pons, "REM ATONIA", C_KEY, undefined, 50], [T5.pons, T5.signal, "NEURONS IN THE PONS"], [T5.signal, T5.para, "…SEND “STOP” DOWN THE SPINE", C_KEY], [T5.para, T5.heart, "ALMOST ALL VOLUNTARY MUSCLES OFF", C_WARN], [T5.heart, D2.from - 0.2, "THE VITAL PARTS STAY ON", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · CEMENT
const CE = { fl: { x: 1010, y: 380, w: 880, h: 495 }, eth: 280, host: 1735 } as const;
const ceNeon = [frNeon("cement-s25", CE.fl, NEO.blue)];
const CE_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.15, CE.fl.x, 460]];
/** wet stuff over the feet: x centre, half-width w, colours */
const Goo: React.FC<Now & { readonly x: number; readonly w: number; readonly c: string; readonly hi: string }> = ({ now, x, w, c, hi }) => (
  <L kind="props">
    <path d={`M ${x - w} ${FEET + 30} Q ${x - w - 20} ${FEET - 46} ${x - w * 0.55} ${FEET - 62} Q ${x} ${FEET - 84 - 5 * Math.sin(now * 3)} ${x + w * 0.55} ${FEET - 60} Q ${x + w + 24} ${FEET - 44} ${x + w} ${FEET + 30} Z`} fill={c} {...O} strokeWidth={2.8} />
    <path d={`M ${x - w * 0.6} ${FEET - 30} q ${w * 0.25} -16 ${w * 0.5} 0 M ${x + w * 0.1} ${FEET - 8} q ${w * 0.25} -14 ${w * 0.5} 0`} fill="none" stroke={hi} strokeWidth={8} strokeLinecap="round" />
  </L>
);
const Cement: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={CE_KEYS} worldW={1920} shot="sd-cement">
      <Room w={1920} wall="#ffd0c2" floor="#a9d8a0" />
      <NeonGroup props={ceNeon} />
      <Ethan x={CE.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T5.legs ? "worried" : "neutral"} leftArm={18 + 7 * Math.sin(now * 5)} rightArm={24 - 7 * Math.sin(now * 5)} walkPhase={now * 1.6} />
      <Goo now={now} x={CE.eth} w={190} c="#a3a9b8" hi="#d5d9e6" />
      <Fl now={now} n={25} f={CE.fl} />
      <Host now={now} x={CE.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T5.lock, T5.legs, "THIS MAY ALSO BE WHY…"], [T5.legs, D3.from - 0.2, "DREAM LEGS FEEL SO HEAVY", C_KEY]]} /></Screen>
  </>
);

// ================================================================== D · NO REPLY
const NR = { b: { x: 700, y: 330 }, legs: { x: 1330, y: 400, w: 400, h: 560 }, eth: 230, host: 1785 } as const;
const nrNeon = [rectProp("reply-legs", NR.legs.x - NR.legs.w / 2 - 22, NR.legs.y - NR.legs.h / 2 - 22, NR.legs.w + 44, NR.legs.h + 44, 28, NEO.purple)];
const NR_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.2, NR.legs.x, 430]];
const Reply: React.FC<Now> = ({ now }) => {
  const shout = now > T5.run - 0.1;
  return (
    <>
      <SafeShot now={now} keys={NR_KEYS} worldW={1920} shot="sd-reply">
        <Room w={1920} wall="#d5f0ff" floor="#f0c97a" />
        <NeonGroup props={nrNeon} />
        <L kind="props">
          <BrainSide x={NR.b.x} y={NR.b.y} s={0.85} />
          <circle cx={NR.b.x - 10} cy={NR.b.y - 118} r={shout ? 28 + 4 * Math.sin(now * 14) : 24} fill="#ff5d5d" {...O} strokeWidth={2.8} />
          <T x={NR.b.x - 75} y={NR.b.y + 212} t="MOTOR CORTEX" size={42} c={PAL.navy} />
          <g transform={`translate(${NR.legs.x} ${NR.legs.y})`}>
            <rect x={-NR.legs.w / 2} y={-NR.legs.h / 2} width={NR.legs.w} height={NR.legs.h} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
            <g {...O} strokeWidth={3}><path d="M -92 -190 L 92 -190 L 96 -60 L 88 130 L 22 130 L 6 -40 L -6 -40 L -22 130 L -88 130 L -96 -60 Z" fill="#8b93a7" /><path d="M -88 130 L -22 130 L -18 176 L -128 176 Q -132 150 -88 146 Z M 88 130 L 22 130 L 18 176 L 128 176 Q 132 150 88 146 Z" fill="#5b4636" /></g>
            {[-54, 54].map((lx) => <g key={lx} transform={`translate(${lx} 20)`}><path d="M -14 -6 L -14 -20 A 14 14 0 0 1 14 -20 L 14 -6" fill="none" {...O} strokeWidth={7} /><rect x={-23} y={-8} width={46} height={38} rx={7} fill="#ffc72e" {...O} strokeWidth={2.8} /></g>)}
            <T x={0} y={236} t="LEGS: LOCKED" size={42} c={PAL.navy} />
          </g>
          {shout && [0, 1, 2].map((i) => { const u = ((now - T5.run) * 0.9 + i / 3) % 1; return <path key={i} d={`M ${lerp(920, 1060, u)} 218 l 30 24 l -30 24`} fill="none" stroke="#ff5d5d" strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={Math.min(1, u * 5, (1 - u) * 5)} />; })}
          {now > T5.noback && <path d="M 1090 470 L 930 470 M 962 442 L 930 470 L 962 498" fill="none" stroke="#8b93a7" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="22 18" opacity={vis(now, T5.noback)} />}
        </L>
        <Bubble x={320} y={150} t="RUN!" p={box(now, T5.run - 0.1, D4.from - 0.95)} tx={508} ty={222} size={72} fill="#ffe27a" />
        <Tick x={1010} y={470} p={box(now, T5.noback + 0.7)} s={0.9} />
        <Icon x={985} y={560} p={box(now, T5.noback + 0.9)}><T x={0} y={14} t="NO REPLY" size={40} c="#c9343f" /></Icon>
        <Ethan x={NR.eth} y={FEET} scale={1.6} facing={1} expression={now > T5.noback ? "worried" : "neutral"} rightArm={24} />
        <Host now={now} x={NR.host} wow={now > T5.noback + 0.7} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.motor, T5.noback - 0.1, "THE ORDER GOES OUT"], [T5.noback, D4.from - 0.2, "NOTHING SAYS “WE ARE MOVING”", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E1 · STAPLER
const ST = { eth: 1130, st: 440, host: 1730 } as const;
const stNeon = [circleProp("stapler-moon", 850, 190, 104, NEO.purple)];
const stHead = { x: ST.eth, y: FEET - 318 * CAST_S, r: 84 };
const ST_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.7, 1.0, 960, 540], [D5.from, 1.5, stHead.x, stHead.y]];
const StaplerChase: React.FC<Now> = ({ now }) => {
  const k = 0.5 + 0.5 * Math.sin(now * 7);
  const hop = Math.abs(Math.sin(now * 3.5)) * 24;
  return (
    <>
      <SafeShot now={now} keys={ST_KEYS} worldW={1920} shot="sd-stapler">
        <Room w={1920} wall="#c3b5ff" floor="#ffb86b" />
        <NeonGroup props={stNeon} />
        <L kind="bg"><circle cx={850} cy={190} r={88} fill="#fff1b8" {...O} strokeWidth={2.8} />{[[180, 170], [420, 110], [630, 210], [1690, 330], [1770, 130]].map(([a, b]) => <path key={a} d={`M ${a} ${b - 16} L ${a + 5} ${b - 5} L ${a + 16} ${b} L ${a + 5} ${b + 5} L ${a} ${b + 16} L ${a - 5} ${b + 5} L ${a - 16} ${b} L ${a - 5} ${b - 5} Z`} fill="#ffffff" />)}</L>
        <L kind="props"><g transform={`translate(${ST.st + 16 * Math.sin(now * 1.7)} ${650 - hop}) scale(1.55)`}><Stapler k={k} /></g></L>
        <Ethan x={ST.eth} y={FEET} scale={CAST_S} facing={1} expression="shock" leftArm={46 + 12 * Math.sin(now * 9)} rightArm={52 - 14 * Math.sin(now * 9)} walkPhase={now * 2.2} />
        <Goo now={now} x={ST.eth} w={210} c="#8a4f1f" hi="#c98b4a" />
        <Bubble x={1455} y={190} t="Why can't I|run faster?" p={box(now, T5.why - 0.1, D5.from - 0.8)} tx={1246} ty={345} size={44} />
        <Host now={now} x={ST.host} wow />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.sprinting, T5.molasses, "CHASED BY A GIANT STAPLER"], [T5.molasses, D5.from - 0.3, "FEET STUCK IN MOLASSES", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E2 · THE BUTTON
const miGate = { ...MIND.screen };
const MI_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.2, MIND.screen.x, 430]];
const BTN = 822;
const Button: React.FC<Now> = ({ now }) => {
  const press = ease(now, T5.holds - 0.1, T5.holds + 0.25);
  return (
    <>
      <SafeShot now={now} keys={MI_KEYS} worldW={1920} shot="sd-button">
        <MindBack>
          <svg x={-320} y={-200} width={640} height={400} viewBox="-320 -200 640 400" overflow="hidden">
            <rect x={-320} y={-200} width={640} height={400} fill="#c3b5ff" /><rect x={-320} y={110} width={640} height={90} fill="#ffb86b" />
            <g transform={`translate(${-150 + 8 * Math.sin(now * 1.7)} ${46 - 10 * Math.abs(Math.sin(now * 3.5))}) scale(0.62)`}><Stapler k={0.5 + 0.5 * Math.sin(now * 7)} /></g>
            <Toon x={130} y={140} scale={0.78} facing={1} body="hoodie" color="#2f4b8f" trousers="#8b93a7" hair="messy" hairColor="#3d281a" headShape="oval" expression="shock" leftArm={58 + 18 * Math.sin(now * 9)} rightArm={62 - 18 * Math.sin(now * 9)} walkPhase={now * 2.2} />
            <path d="M 40 170 Q 40 116 90 112 Q 130 100 170 112 Q 222 116 220 170 Z" fill="#8a4f1f" {...O} strokeWidth={2.6} />
          </svg>
        </MindBack>
        <L kind="props">
          <g transform={`translate(${BTN} 0)`} {...O} strokeWidth={2.8}>
            <rect x={-64} y={724} width={128} height={FEET - 728} rx={8} fill="#ffc72e" /><rect x={-78} y={700} width={156} height={30} rx={10} fill="#ffffff" />
            <path d={`M -58 700 L -58 ${lerp(672, 688, press)} Q -58 ${lerp(652, 670, press)} 0 ${lerp(650, 668, press)} Q 58 ${lerp(652, 670, press)} 58 ${lerp(672, 688, press)} L 58 700 Z`} fill="#ff3f3f" />
          </g>
        </L>
        <PinkBrain mood="neutral" ra={lerp(80, 57, press)} la={20} />
        <Icon x={BTN} y={800} p={box(now, T5.label)}><rect x={-88} y={-28} width={176} height={56} rx={12} fill="#ffffff" /><T x={0} y={10} t="PARALYSIS" size={28} c="#c9343f" /></Icon>
        <Bubble x={450} y={185} t={now < T5.kick - 0.1 ? "Because if I let go|of this button…" : "…you're going to kick a hole|through the drywall again."} p={now < T5.kick - 0.1 ? box(now, T5.because - 0.1, T5.kick - 0.45) : box(now, T5.kick - 0.1, D6.from - 0.9)} tx={480} ty={350} size={36} />
        <Host now={now} x={MIND.hostX} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.inside + 0.6, T5.because - 0.2, "MEANWHILE, IN HIS SKULL"]]} /></Screen>
    </>
  );
};

// ================================================================== F · DEBATE
const DB = { a: 250, b: 1610, bd: { x: 930, y: 395, w: 860, h: 540 }, host: 1800 } as const;
const dbNeon = [rectProp("debate-board", DB.bd.x - DB.bd.w / 2 - 22, DB.bd.y - DB.bd.h / 2 - 22, DB.bd.w + 44, DB.bd.h + 44, 28, NEO.orange)];
const DB_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.15, DB.bd.x, 450]];
const Debate: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = DB.bd;
  const tile = (i: number, q: number, t1: string, t2: string, c: string, art: React.ReactNode) => (
    <Icon key={t1} x={x - 272 + i * 272} y={y + 62} p={box(now, q)}>
      <rect x={-124} y={-158} width={248} height={316} rx={20} fill={c} /><g transform="translate(0 -52)">{art}</g><T x={0} y={92} t={t1} size={36} c={PAL.navy} /><T x={0} y={132} t={t2} size={30} c={PAL.navy} />
    </Icon>
  );
  return (
    <>
      <SafeShot now={now} keys={DB_KEYS} worldW={1920} shot="sd-debate">
        <Room w={1920} wall="#c8f0d8" floor="#e0a0b8" />
        <NeonGroup props={dbNeon} />
        <L kind="props"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} /><T x={x} y={y - 196} t="WHAT ARE DREAMS ABOUT?" size={50} c={PAL.navy} /><T x={x} y={y - 134} t="still actively debated" size={38} c="#c9343f" hand /></L>
        <L kind="props">{([T5.tst + 0.5, T5.mundane - 0.05, T5.social - 0.05] as const).map((q, i) => now < q + 0.3 && <g key={i} transform={`translate(${x - 272 + i * 272} ${y + 62})`}><rect x={-122} y={-156} width={244} height={312} rx={20} fill="#f4f6fd" stroke="#a9b3cf" strokeWidth={4} strokeDasharray="18 13" /><T x={0} y={34} t="?" size={110} c="#a9b3cf" /></g>)}</L>
        {tile(0, T5.tst + 0.5, "THREATS", "the theory", "#ffd0d8", <><path d="M -72 46 Q -74 -44 -14 -46 Q 16 -76 48 -36 Q 80 -12 70 46 Z" fill="#2f6f4f" />{[-24, 24].map((e) => <g key={e}><ellipse cx={e} cy={8} rx={15} ry={11} fill="#ffd23f" /><ellipse cx={e} cy={8} rx={4} ry={10} fill="#2b2b3a" stroke="none" /></g>)}</>)}
        {tile(1, T5.mundane - 0.05, "EVERYDAY", "memories", "#ffe9a8", <><path d="M -50 -34 L 40 -34 L 34 50 L -44 50 Z" fill="#ffffff" /><path d="M 38 -18 Q 76 -18 70 10 Q 62 32 36 30" fill="none" strokeWidth={8} /><ellipse cx={-5} cy={-34} rx={45} ry={11} fill="#b87842" /><path d="M -22 -58 q -10 -12 0 -24 M 10 -58 q -10 -12 0 -24" fill="none" stroke="#a7afbd" strokeWidth={6} /></>)}
        {tile(2, T5.social - 0.05, "PEOPLE", "you know", "#c9f0ff", <>{[[-38, "#ff9f45"], [38, "#7a6cf0"]].map(([a, c]) => <g key={String(a)} transform={`translate(${a} 0)`}><path d="M -32 54 Q -32 14 0 14 Q 32 14 32 54 Z" fill={String(c)} /><circle cy={-16} r={27} fill="#ffffff" /><path d="M -9 -18 l 0.1 0 M 9 -18 l 0.1 0" strokeWidth={7} /><path d="M -9 -4 Q 0 5 9 -4" fill="none" strokeWidth={3.4} /></g>)}</>)}
        <Vol n={4} x={DB.a} y={FEET} scale={CAST_S} facing={1} expression="neutral" rightArm={now < T5.many ? 25 + 5 * Math.sin(now * 4) : 16} />
        <Vol n={3} x={DB.b} y={FEET} scale={CAST_S} facing={-1} expression="happy" rightArm={now > T5.many ? 25 + 5 * Math.sin(now * 4) : 16} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.tst, T5.many, "STILL A THEORY"], [T5.many, T5.notjust, "DREAMS ALSO REPLAY…", C_KEY], [T5.notjust, D7.from - 0.2, "NOT JUST MORTAL THREATS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · NOT A REPLAY
const NP = { eth: 250, a: 720, b: 1240, y: 400, w: 440, h: 420, host: 1730 } as const;
const npNeon = [rectProp("replay-a", NP.a - NP.w / 2 - 22, NP.y - NP.h / 2 - 22, NP.w + 44, NP.h + 44, 28, NEO.pink), rectProp("replay-b", NP.b - NP.w / 2 - 22, NP.y - NP.h / 2 - 22, NP.w + 44, NP.h + 44, 28, NEO.cyan)];
const NP_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.2, NP.b, 450]];
const NotReplay: React.FC<Now> = ({ now }) => {
  const spin = now * 90;
  const go = ease(now, T5.seems, T5.seems + 0.4);
  return (
    <>
      <SafeShot now={now} keys={NP_KEYS} worldW={1920} shot="sd-notreplay">
        <Room w={1920} wall="#ffdca8" floor="#9fb4f0" />
        <NeonGroup props={npNeon} />
        <L kind="props">
          <g transform={`translate(${NP.a} ${NP.y})`} {...O} strokeWidth={2.8}>
            <rect x={-NP.w / 2} y={-NP.h / 2} width={NP.w} height={NP.h} rx={20} fill="#ffffff" />
            <rect x={-160} y={-150} width={320} height={210} rx={18} fill="#4a5cc4" /><rect x={-124} y={-112} width={248} height={108} rx={14} fill="#ffe9a8" />
            {[-66, 66].map((r) => <g key={r} transform={`translate(${r} -58) rotate(${spin})`}><circle r={36} fill="#ffffff" />{[0, 60, 120].map((g) => <path key={g} d="M 0 -30 L 0 30" transform={`rotate(${g})`} strokeWidth={5} />)}</g>)}
            <T x={0} y={40} t="THE PAST" size={32} c="#ffffff" /><T x={0} y={142} t="JUST A REPLAY" size={46} c={PAL.navy} />
          </g>
          <g transform={`translate(${NP.b} ${NP.y})`} {...O} strokeWidth={2.8}>
            <rect x={-NP.w / 2} y={-NP.h / 2} width={NP.w} height={NP.h} rx={20} fill="#ffffff" /><rect x={-170} y={-160} width={340} height={230} rx={16} fill="#6fc3e8" />
            <g opacity={1 - go}><T x={0} y={10} t="?" size={170} c="#ffffff" /></g>
            {go > 0.01 && <g opacity={go}><path d="M -170 24 Q -80 -40 20 20 Q 100 -34 170 6 L 170 54 Q 170 70 154 70 L -154 70 Q -170 70 -170 54 Z" fill="#5fb98a" />
              {[0, 1, 2].map((i) => { const u = ((now - T5.seems) * 0.4 + i / 3) % 1; return <path key={i} d={`M -110 40 Q ${-20 + i * 14} ${-60 - i * 34} ${120} ${-100 + i * 58}`} fill="none" stroke={["#ff5d7a", "#ffc72e", "#ffffff"][i]} strokeWidth={9} strokeDasharray={`${60 + 260 * u} 600`} />; })}
              <circle cx={-110} cy={40} r={20} fill="#2f4b8f" />{[-100, -42, 16].map((q, i) => <circle key={q} cx={122} cy={q} r={17} fill={["#ff5d7a", "#ffc72e", "#ffffff"][i]} />)}</g>}
            <T x={0} y={142} t="SIMULATIONS" size={52} c={PAL.navy} />
          </g>
        </L>
        <Tick x={NP.a + 176} y={NP.y - 172} p={box(now, T5.past - 0.6)} s={1.1} />
        <Tick x={NP.b + 176} y={NP.y - 172} p={box(now, T5.seems + 0.8)} s={1.1} ok />
        <Ethan x={NP.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T5.seems ? "happy" : "neutral"} rightArm={now > T5.passive ? 25 : 16} />
        <Host now={now} x={NP.host} wow={now > T5.seems} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.profound, T5.passive, "WHAT LEVEL 3 REVEALS"], [T5.passive, T5.seems, "NOT JUST REPLAYING THE PAST", C_WARN], [T5.seems, D8.from - 0.2, "IT SEEMS TO RUN SIMULATIONS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== H · SHAFT level 4
const SH_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, camY(2)], [D8.to + 0.05, 1.0, 960, camY(2)], [T5.ther - 0.15, 1.0, 960, camY(3)], [D9.from - 0.5, 1.0, 960, camY(3)], [D9.from, 1.35, SHAFT.doorX, fl(3) - 260]];
const Shaft4: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={SH_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft4">
      <ShaftBack now={now} flow={false} open={(i) => (i < 3 ? 1 : i === 3 ? ease(now, T5.ther, T5.ther + 0.5) : 0)} />
      <Lift now={now} keys={SH_KEYS} until={D9.from - 0.5} arm={now > T5.ther ? 40 : 14} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T5.ther - 0.3, D9.from - 0.05, "LEVEL 4 · THE NIGHT THERAPIST", "#ffb8e4", undefined, 44]]} /></Screen>
  </>
);
const SHAFT_GATE4 = tallGate(SH_KEYS, D9.from, SHAFT.w, SHAFT.h, doorRect(3));

// ================================================================== I · FURIOUS
const FU = { bed: 600, fl: { x: 1440, y: 300, w: 620, h: 349 }, rock: { x: 830, y: 290 }, host: 1690 } as const;
const fuNeon = [frNeon("furious-s26", FU.fl, NEO.cyan), circleProp("furious-rock", FU.rock.x, FU.rock.y, 156, NEO.pink)];
const FU_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [D10.from - 0.65, 1.0, 960, 540], [D10.from, 1.3, FU.rock.x, 400]];
const Furious: React.FC<Now> = ({ now }) => {
  const day = ease(now, T5.woken - 0.2, T5.woken + 1.0);
  const sm = ease(now, T5.sharp + 0.2, T5.sanded + 0.9);
  const pts = Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2; const saw = Math.abs(((i % 8) - 4) / 4); const r = lerp(58 + 58 * saw, 84, sm); return `${i ? "L" : "M"} ${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`; }).join(" ") + " Z";
  const mood = day > 0.5 ? "happy" : now > T5.humil ? "sad" : "worried";
  return (
    <>
      <SafeShot now={now} keys={FU_KEYS} worldW={1920} shot="sd-furious">
        <Room w={1920} wall="#b9c3f7" floor="#c9a0dc" />
        {day > 0.01 && <g opacity={day}><Room w={1920} wall="#fff0b5" floor="#f0b98a" /></g>}
        <NeonGroup props={fuNeon} />
        <Bed x={FU.bed} c="#c98b5c" />
        <Lying x={FU.bed} floor={719}>{(p) => <Ethan {...p} expression={mood} />}</Lying>
        <Fl now={now} n={26} f={FU.fl} />
        <L kind="props">
          <circle cx={FU.rock.x} cy={FU.rock.y} r={140} fill="#ffffff" {...O} strokeWidth={2.8} />
          <g transform={`translate(${FU.rock.x} ${FU.rock.y}) rotate(${6 * Math.sin(now * 2) * (1 - sm)})`}><path d={pts} fill="#ff5d5d" {...O} strokeWidth={3} /><path d={pts} fill="#8fd9b0" opacity={sm} {...O} strokeWidth={3} />
            {[-20, 20].map((e) => <circle key={e} cx={e} cy={-8} r={6} fill="#2b2b3a" />)}<path d={sm > 0.5 ? "M -20 16 Q 0 32 20 16" : "M -20 26 Q 0 8 20 26"} fill="none" {...O} strokeWidth={5} />{sm <= 0.5 && <path d="M -34 -30 L -10 -20 M 34 -30 L 10 -20" {...O} strokeWidth={5} />}</g>
        </L>
        {([[T5.furious, "FURIOUS", "#ff8a8a", 130], [T5.heartb, "HEARTBROKEN", "#ffb8e4", 230], [T5.humil, "HUMILIATED", "#ffd08a", 330]] as const).map(([q, t, c, y]) => <Icon key={t} x={330} y={y} p={box(now, q - 0.05, T5.woken - 0.3)}><rect x={-180} y={-40} width={360} height={80} rx={20} fill={c} /><T x={0} y={14} t={t} size={40} c={PAL.navy} /></Icon>)}
        <Icon x={330} y={250} p={box(now, T5.woken + 0.6)}><circle r={62} fill="#ffd23f" />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M 0 -78 L 0 -102" transform={`rotate(${i * 36 + now * 12})`} stroke="#ff9f1c" strokeWidth={10} />)}</Icon>
        <Host now={now} x={FU.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.ever, T5.furious, "EVER GONE TO BED…"], [T5.woken, T5.sharp, "…AND WOKEN UP CALMER?", C_KEY], [T5.sharp, T5.expEnd - 1.9, "THE SHARP EDGES, SANDED DOWN", C_GOOD], [T5.expEnd - 1.8, D10.from - 0.2, "THAT IS LEVEL 4", "#ffb8e4"]]} /></Screen>
    </>
  );
};

// ================================================================== J · WALKER
const WK = { eth: 250, card: { x: 740, y: 360, w: 520, h: 470 }, ph: { x: 1290, y: 345, w: 330, h: 440 }, host: 1700 } as const;
const wkNeon = [rectProp("saying-card", WK.card.x - WK.card.w / 2 - 22, WK.card.y - WK.card.h / 2 - 22, WK.card.w + 44, WK.card.h + 44, 28, NEO.gold)];
const WK_KEYS: readonly CamKey[] = [[D10.to, 1.0, 960, 540], [ACT5_END, 1.0, 960, 540]];
export const Walker: React.FC<Now> = ({ now }) => {
  const f = ease(now, T5.rem - 0.35, T5.rem + 0.15);
  const { x, y, w, h } = WK.card;
  return (
    <>
      <SafeShot now={now} keys={WK_KEYS} worldW={1920} shot="sd-walker">
        <Room w={1920} wall="#c9ecff" floor="#ffc08a" />
        <NeonGroup props={wkNeon} />
        <L kind="props">
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <g transform={`translate(${x} ${y - 90})`} {...O} strokeWidth={3}><circle r={98} fill="#fff6d8" />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M 0 -84 L 0 -72" transform={`rotate(${i * 30})`} strokeWidth={5} />)}<path d="M 0 0 L 0 -62" transform={`rotate(${now * 50})`} strokeWidth={7} /><path d="M 0 0 L 0 -42" transform={`rotate(${now * 9})`} strokeWidth={9} /><circle r={8} fill={PAL.ink} /></g>
          <g opacity={1 - f}><T x={x} y={y + 100} t={now > T5.heals - 0.1 ? "“TIME HEALS" : "THEY SAY…"} size={58} c={PAL.navy} />{now > T5.heals + 0.3 && <T x={x} y={y + 170} t="ALL WOUNDS”" size={58} c={PAL.navy} />}</g>
          {f > 0.01 && <g opacity={f}><T x={x} y={y + 100} t="TIME SPENT" size={58} c={PAL.navy} /><T x={x} y={y + 170} t="IN REM SLEEP?" size={58} c="#7a4fd0" /></g>}
        </L>
        <Icon x={WK.ph.x} y={WK.ph.y} p={box(now, D10.to - 0.9, T5.walker - 0.35)} s={2.1}><path d="M 0 74 C -120 -8 -84 -92 0 -36 C 84 -92 120 -8 0 74 Z" fill="#ff7d95" /><g transform="translate(2 4) rotate(-28)"><rect x={-62} y={-17} width={124} height={34} rx={17} fill="#ffe0b8" /><rect x={-18} y={-17} width={36} height={34} fill="#fff3df" /></g></Icon>
        {now > T5.walker - 0.15 && <Framed item={ARCHIVE.walker} x={WK.ph.x} y={WK.ph.y} w={WK.ph.w} h={WK.ph.h} p={box(now, T5.walker - 0.1)} t={(now - T5.walker) / 10} label="MATTHEW WALKER" />}
        <Ethan x={WK.eth} y={FEET} scale={CAST_S} facing={1} expression={f > 0.5 ? "happy" : "neutral"} rightArm={now > T5.saying && now < T5.walker ? 26 : 16} />
        <Host now={now} x={WK.host} wow={f > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.saying, T5.walker - 0.2, "THE OLD SAYING"], [T5.walker, T5.notjt - 0.1, "NEUROSCIENTIST, UC BERKELEY", C_KEY], [T5.notjt, T5.rem - 0.4, "MAYBE NOT JUST TIME…", C_WARN], [T5.rem - 0.3, ACT5_END - 0.05, "…BUT TIME IN REM SLEEP", C_GOOD]]} /></Screen>
    </>
  );
};

export const WALKER_GATE = gr(WK_KEYS, ACT5_END, WK.card);

// ------------------------------------------------------------------ scene list
export const ACT5_SCENES = [
  crossScene("sd-dive-cave", D0.from, D0.to, { outer: Cave, inner: Wall, portal: CAVE_GATE, flash: null }),
  mkScene("sd-wall", D0.to, D1.from, Wall),
  crossScene("sd-dive-bonk", D1.from, D1.to, { outer: Wall, inner: Switch, portal: gateCircle(WA_KEYS, D1.from, 1920, waHead.x, waHead.y, waHead.r) }),
  mkScene("sd-switch", D1.to, D2.from, Switch),
  crossScene("sd-dive-leg", D2.from, D2.to, { outer: Switch, inner: Cement, portal: gateCircle(SW_KEYS, D2.from, 1920, legGate.x, legGate.y, legGate.r) }),
  mkScene("sd-cement", D2.to, D3.from, Cement),
  crossScene("sd-dive-cement", D3.from, D3.to, { outer: Cement, inner: Reply, portal: gr(CE_KEYS, D3.from, CE.fl), flash: null }),
  mkScene("sd-reply", D3.to, D4.from, Reply),
  crossScene("sd-dive-legs", D4.from, D4.to, { outer: Reply, inner: StaplerChase, portal: gr(NR_KEYS, D4.from, NR.legs), flash: null }),
  mkScene("sd-stapler", D4.to, D5.from, StaplerChase),
  crossScene("sd-dive-skull5", D5.from, D5.to, { outer: StaplerChase, inner: Button, portal: gateCircle(ST_KEYS, D5.from, 1920, stHead.x, stHead.y, stHead.r) }),
  mkScene("sd-button", D5.to, D6.from, Button),
  crossScene("sd-dive-monitor5", D6.from, D6.to, { outer: Button, inner: Debate, portal: gr(MI_KEYS, D6.from, miGate), flash: null }),
  mkScene("sd-debate", D6.to, D7.from, Debate),
  crossScene("sd-dive-debate", D7.from, D7.to, { outer: Debate, inner: NotReplay, portal: gr(DB_KEYS, D7.from, DB.bd), flash: null }),
  mkScene("sd-notreplay", D7.to, D8.from, NotReplay),
  crossScene("sd-dive-shaft4", D8.from, D8.to, { outer: NotReplay, inner: Shaft4, portal: gr(NP_KEYS, D8.from, { x: NP.b, y: NP.y, w: NP.w, h: NP.h }), flash: null }),
  mkScene("sd-shaft4", D8.to, D9.from, Shaft4),
  crossScene("sd-door4", D9.from, D9.to, { outer: Shaft4, inner: Furious, portal: SHAFT_GATE4, openAt: 0.6, flash: null }),
  mkScene("sd-furious", D9.to, D10.from, Furious),
  crossScene("sd-dive-rock", D10.from, D10.to, { outer: Furious, inner: Walker, portal: gateCircle(FU_KEYS, D10.from, 1920, FU.rock.x, FU.rock.y, 140) }),
  mkScene("sd-walker", D10.to, ACT5_END, Walker),
];

export const ACT5_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T5.chase - 0.1, "whoosh-soft"), cue(T5.danger, "pop-small"), cue(T5.leap, "boing", 0.45), cue(T5.sprint, "footsteps", 0.45), cue(D1.from - 0.95, "slam", 0.4), cue(D1.from, "whoosh"),
  cue(T5.stem, "pop-small"), cue(T5.flip, "knock", 0.5), cue(T5.atonia, "ding", 0.45), cue(T5.signal, "neuron-zap", 0.5), cue(T5.para, "power-down", 0.6), cue(T5.heart, "pop"), cue(T5.dia, "pop", 0.8), cue(T5.eyes, "pop"), cue(D2.from, "whoosh"),
  cue(T5.lock + 0.5, "click"), cue(T5.legs, "footsteps", 0.35), cue(D3.from, "whoosh"),
  cue(T5.motor + 0.3, "pop-small"), cue(T5.run - 0.1, "pop"), cue(T5.noback, "swipe", 0.5), cue(T5.noback + 0.7, "click"), cue(D4.from, "whoosh"),
  cue(T5.stapler, "knock", 0.5), cue(T5.molasses, "footsteps", 0.35), cue(T5.why - 0.1, "pop"), cue(D5.from, "whoosh"),
  cue(T5.holds, "knock", 0.5), cue(T5.label, "pop-small"), cue(T5.because - 0.1, "pop"), cue(T5.kick - 0.1, "pop", 0.8), cue(D6.from, "whoosh"),
  cue(T5.tst + 0.5, "pop"), cue(T5.many, "click"), cue(T5.mundane, "pop"), cue(T5.social, "pop", 0.8), cue(T5.notjust, "pop-small"), cue(D7.from, "whoosh"),
  cue(T5.passive, "click"), cue(T5.past - 0.6, "swipe", 0.5), cue(T5.seems, "notification", 0.45), cue(T5.seems + 0.8, "ding", 0.45), cue(D8.from, "whoosh"), cue(D8.to + 0.1, "whoosh-soft"), cue(T5.ther, "stone-grind", 0.35), cue(D9.from, "whoosh"),
  cue(T5.furious, "pop"), cue(T5.heartb, "pop", 0.8), cue(T5.humil, "pop"), cue(T5.woken, "sparkle-twinkle", 0.4), cue(T5.calm, "pop-small"), cue(T5.sharp + 0.2, "marker", 0.4), cue(T5.sanded + 0.9, "ding", 0.4), cue(D10.from, "whoosh"),
  cue(T5.heals, "click"), cue(T5.walker - 0.1, "camera-shutter", 0.45), cue(T5.notjt, "pop-small"), cue(T5.rem - 0.3, "swipe", 0.5),
];
