// Story 18.1 · ACT 4 = PART 4 (dive through the Pink Brain's monitor → "…needed to survive the next day.")
//  A  SHAFT — up to LEVEL 3, the Believer → through door 3 →
//  B  HOME — the hallway is a grocery store (Flow s20), the dog drives a forklift (Flow s21), "completely normal" →
//  C  TWO VERDICTS — the same plot asleep and awake →
//  D  BRAIN MAP — PET + MRI: amygdala, hippocampus, visual cortex light up; the dorsolateral prefrontal cortex goes dark →
//  E  FACT-CHECKER — his office (Flow s22), three jobs, off duty, "100% REAL" →
//  F  DREAM REPORTS — bad feelings and situations stack up against pure bliss (Flow s23) →
//  G  REVONSUO 2000 — Threat Simulation Theory: not static, a simulator → H  CAVE — the ancestor rehearses (Flow s24).
// Regions on the brain drawing are a simplified side view (said on screen). The theory is always shown as a theory.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT3_END, REPLAY_GATE, Replay } from "./act3";
import { Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Room, Tick, box, frNeon, frRect, tallGate, vis } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Lying, NameTag, O, PAL, Researcher, Toon, lyingHead } from "./lib/cast";
import { Cloud, Glow, T, ZZZ } from "./lib/common";
import { HostLive } from "./lib/host";
import { BrainSide, clamp01, ease, lerp, pop } from "./lib/kit";
import { Lift } from "./lib/lift";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT3_END;
export const T4 = {
  once: at("Once you cross that border", A), sink: at("sink deeper into", A), l3: at("Level Three", A), bel: at("the Believer", A), belEnd: endOf("the Believer", A), classic: at("This is the classic", A), classicEnd: endOf("immersive REM dream", A),
  home: at("the level where you", A), hall: at("except the hallway", A), dog: at("your dog is driving", A), accept: at("and you accept every", A), normal: at("undeniably normal", A), normEnd: endOf("undeniably normal", A),
  why: at("Why do we fall for", A), absurd: at("so absurd that", A), laugh: at("laugh them off", A), awakeEnd: endOf("half a second while awake", A),
  scan: at("Brain imaging studies", A), pet: at("PET", at("Brain imaging studies", A)), mri: at("MRI", A), clueEnd: endOf("a strong clue", A), rem: at("During REM sleep the emotional", A), amy: at("especially the amygdala", A), hippo: at("the hippocampus and the visual", A), vis: at("the visual association", A), light: at("light up with intense", A), more: at("sometimes even more active", A),
  same: at("At the exact same time", A), quiet: at("goes conspicuously quiet", A), dl: at("the dorsolateral", A), dlEnd: endOf("dorsolateral prefrontal cortex", A),
  tuck: at("That region tucked", A), chief: at("your brains chief", A), logic: at("logical reasoning", A), wm: at("working memory", A), test: at("and reality testing", A), power: at("When it powers down", A), wait: at("Wait a minute dogs", A), licEnd: endOf("commercial drivers licenses", A), off: at("is simply off duty", A), without: at("Without your fact", A), story: at("story it generates", A), hundred: at("one hundred percent real", A), hunEnd: endOf("one hundred percent real", A),
  notice: at("And notice what kind", A), surveys: at("Surveys of thousands", A), bad: at("bad feelings and", A), fear: at("like fear", A), frus: at("frustration", A), chased: at("being chased", A), exam: at("or failing an exam", A), often: at("show up in dreams", A), bliss: at("pure bliss", A), blissEnd: endOf("pure bliss", A),
  y2000: at("In 2000 Finnish", A), antti: at("Antti Revonsuo", A), evo: at("an influential evolutionary", A), tst: at("the Threat Simulation", A), tstEnd: endOf("Threat Simulation Theory", A), stat: at("random mental static", A), statEnd: endOf("random mental static", A), vr: at("an ancient virtual reality", A), vrEnd: endOf("virtual reality simulator", A),
  anc: at("For our ancestors", A), pred: at("recognize a predator", A), amb: at("escape an ambush", A), social: at("navigate a social", A), safe: at("safely asleep", A), risk: at("almost no physical", A), sharp: at("and may have sharpened", A), end: endOf("survive the next day", A),
};
export const ACT4_END = T4.end + 0.12;
const D0 = { from: ACT3_END, to: ACT3_END + 1.0 };
const D1 = { from: T4.classicEnd - 0.05, to: T4.classicEnd + 1.0 };
const D2 = { from: T4.normEnd - 0.05, to: T4.normEnd + 0.95 };
const D3 = { from: T4.awakeEnd - 0.05, to: T4.awakeEnd + 0.95 };
const D4 = { from: T4.dlEnd - 0.05, to: T4.dlEnd + 0.95 };
const D5 = { from: T4.hunEnd - 0.05, to: T4.hunEnd + 0.95 };
const D6 = { from: T4.blissEnd - 0.05, to: T4.blissEnd + 0.95 };
const D7 = { from: T4.vrEnd - 0.05, to: T4.vrEnd + 0.95 };
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };

// ================================================================== A · SHAFT level 3
const SH_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, camY(1)], [T4.sink, 1.0, 960, camY(1)], [T4.l3 - 0.3, 1.0, 960, camY(2)], [D1.from - 0.75, 1.0, 960, camY(2)], [D1.from, 1.35, SHAFT.doorX, fl(2) - 260]];
const Shaft3: React.FC<Now> = ({ now }) => {
  return (
    <>
      <SafeShot now={now} keys={SH_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft3">
        <ShaftBack now={now} flow={false} open={(i) => (i < 2 ? 1 : i === 2 ? ease(now, T4.classic, T4.classic + 0.5) : 0)} />
        <Lift now={now} keys={SH_KEYS} until={D1.from - 0.75} arm={now > T4.bel ? 48 : 14} />
        <Bubble x={1430} y={fl(2) - 560} t="Seems legit!" p={box(now, T4.bel + 0.2, D1.from - 0.7)} tx={1160} ty={fl(2) - 470} size={54} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.once + 0.7, T4.l3 - 0.1, "CROSSING THE BORDER"], [T4.l3, T4.classic, "LEVEL 3 · THE BELIEVER", "#ff9d9d", undefined, 46], [T4.classic, D1.from - 0.3, "THE CLASSIC REM DREAM", C_KEY]]} /></Screen>
    </>
  );
};
const SHAFT_GATE3 = tallGate(SH_KEYS, D1.from, SHAFT.w, SHAFT.h, doorRect(2));

// ================================================================== B · HOME
const HO = { fl: { x: 1010, y: 380, w: 880, h: 495 }, eth: 270, host: 1730 } as const;
const hoNeon = [frNeon("home-flow", HO.fl, NEO.pink)];
const HO_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.15, HO.fl.x, 460]];
const Home: React.FC<Now> = ({ now }) => {
  const sw = ease(now, T4.dog - 0.15, T4.dog + 0.35);
  return (
    <>
      <SafeShot now={now} keys={HO_KEYS} worldW={1920} shot="sd-home">
        <Room w={1920} wall="#ffe0a8" floor="#b98fe0" />
        <NeonGroup props={hoNeon} />
        <Ethan x={HO.eth} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T4.accept ? 30 : 14} walkPhase={now < T4.hall ? now * 1.1 : undefined} />
        <Fl now={now} n={20} f={HO.fl} />
        {sw > 0.01 && <g opacity={sw}><Fl now={now} n={21} f={HO.fl} /></g>}
        <Icon x={900} y={790} p={box(now, T4.normal - 0.7)}><rect x={-250} y={-48} width={500} height={96} rx={22} fill="#5fd08a" /><T x={0} y={17} t="100% NORMAL" size={54} c="#ffffff" /></Icon>
        <Host now={now} x={HO.host} wow={now > T4.dog} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.home, T4.hall, "YOUR CHILDHOOD HOME…"], [T4.hall, T4.dog, "…IS NOW A GROCERY STORE", C_KEY], [T4.dog, T4.accept, "THE DOG DRIVES A FORKLIFT", C_KEY], [T4.accept, D2.from - 0.3, "AND YOU ACCEPT ALL OF IT", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · TWO VERDICTS
const VE = { x: 1010, y: 400, w: 960, h: 580, eth: 240, host: 1740 } as const;
const veNeon = [rectProp("verdict-board", VE.x - VE.w / 2 - 22, VE.y - VE.h / 2 - 22, VE.w + 44, VE.h + 44, 30, NEO.blue)];
const VE_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.15, VE.x, 460]];
/** little dog on a forklift (own drawing), centre origin, about 260 × 200 */
const DogLift: React.FC = () => (
  <g {...O} strokeWidth={3}>
    <path d="M -96 50 L -96 -92 L 44 -92 L 58 50" fill="none" strokeWidth={9} stroke="#5b6070" />
    <path d="M -112 8 L 66 8 Q 78 8 78 20 L 78 62 L -112 62 Z" fill="#ffc72e" />
    <path d="M 92 70 L 92 -84 M 92 62 L 140 62" fill="none" strokeWidth={9} stroke="#5b6070" />
    <circle cx={-72} cy={68} r={24} fill="#3a3f55" /><circle cx={-72} cy={68} r={9} fill="#c0c7d4" /><circle cx={44} cy={68} r={24} fill="#3a3f55" /><circle cx={44} cy={68} r={9} fill="#c0c7d4" />
    <path d="M -50 8 Q -56 -28 -28 -32 L 0 -32 Q 18 -24 16 8 Z" fill="#e0a04a" />
    <circle cx={-10} cy={-48} r={30} fill="#f0b35c" /><path d="M -34 -66 Q -56 -56 -46 -24 Q -30 -28 -28 -52 Z" fill="#b87842" /><path d="M 10 -70 Q 30 -62 24 -34 Q 12 -34 8 -54 Z" fill="#b87842" />
    <circle cx={-16} cy={-54} r={4} fill="#2b2b3a" stroke="none" /><circle cx={2} cy={-54} r={4} fill="#2b2b3a" stroke="none" /><ellipse cx={-6} cy={-42} rx={7} ry={5} fill="#2b2b3a" stroke="none" /><path d="M -14 -34 Q -6 -26 2 -34" fill="none" strokeWidth={3} />
    <path d="M 44 8 L 32 -20" strokeWidth={9} /><path d="M 44 8 L 32 -20" strokeWidth={4} stroke="#c0c7d4" /><path d="M 22 -34 L 42 -8" strokeWidth={12} /><path d="M 22 -34 L 42 -8" strokeWidth={6} stroke="#ff6b6b" /><path d="M 4 -8 Q 18 -10 30 -20" fill="none" strokeWidth={13} /><path d="M 4 -8 Q 18 -10 30 -20" fill="none" strokeWidth={8} stroke="#f0b35c" />
  </g>
);
const Verdict: React.FC<Now> = ({ now }) => {
  const awake = now > T4.laugh - 0.1;
  return (
    <>
      <SafeShot now={now} keys={VE_KEYS} worldW={1920} shot="sd-verdict">
        <Room w={1920} wall="#ffd3df" floor="#8fc7e8" />
        <NeonGroup props={veNeon} />
        <L kind="props">
          <g transform={`translate(${VE.x} ${VE.y})`} {...O} strokeWidth={2.8}>
            <rect x={-VE.w / 2} y={-VE.h / 2} width={VE.w} height={VE.h} rx={22} fill="#ffffff" />
            <path d={`M 0 -290 L -458 -290 Q -480 -290 -480 -268 L -480 268 Q -480 290 -458 290 L 0 290 Z`} fill="#4a5cc4" /><path d={`M 0 -290 L 458 -290 Q 480 -290 480 -268 L 480 268 Q 480 290 458 290 L 0 290 Z`} fill="#ffe27a" />
            <T x={-240} y={-214} t="ASLEEP" size={60} c="#ffffff" /><T x={240} y={-214} t="AWAKE" size={60} c={PAL.navy} />
            <g transform="translate(-240 -20) scale(1.25)"><DogLift /></g><g transform="translate(240 -20) scale(1.25)"><DogLift /></g>
          </g>
        </L>
        <Icon x={VE.x - 240} y={VE.y + 190} p={box(now, T4.why + 0.7)}><rect x={-190} y={-50} width={380} height={100} rx={22} fill="#5fd08a" /><T x={0} y={17} t="SURE. FINE." size={50} c="#ffffff" /></Icon>
        <Icon x={VE.x + 240} y={VE.y + 190} p={box(now, T4.laugh)}><rect x={-190} y={-50} width={380} height={100} rx={22} fill="#ff6b6b" /><T x={0} y={17} t="HA! NO WAY." size={50} c="#ffffff" /></Icon>
        <Ethan x={VE.eth} y={FEET} scale={CAST_S} facing={1} expression={awake ? "shock" : "asleep"} rightArm={awake ? 32 : 14} />
        <Host now={now} x={VE.host} wow={awake} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.why, T4.absurd, "WHY DO WE FALL FOR IT?", C_KEY], [T4.laugh, D3.from - 0.2, "HALF A SECOND TO LAUGH IT OFF"]]} /></Screen>
    </>
  );
};

// ================================================================== D · BRAIN MAP
const BM = { x: 860, y: 430, s: 1.25, res: 240, host: 1760, lab: 1470 } as const;
const bp = (x: number, y: number) => ({ x: BM.x + x * BM.s, y: BM.y + y * BM.s });
const P_AMY = bp(-62, 78);
const P_HIP = bp(28, 66);
const P_VIS = bp(196, -56);
const P_DL = bp(-166, -96);
const bmNeon = [rectProp("map-visual", BM.lab - 208, 172, 416, 126, 26, NEO.cyan), rectProp("map-hippo", BM.lab - 208, 332, 416, 106, 26, NEO.gold), rectProp("map-amy", BM.lab - 208, 472, 416, 106, 26, NEO.pink)];
const BM_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.8, 1.0, 960, 540], [D4.from, 1.45, P_DL.x, P_DL.y]];
const BrainMap: React.FC<Now> = ({ now }) => {
  const spot = (p: { x: number; y: number }, r: number, c: string, t: number) => {
    const k = Math.min(1, pop(now, t));
    const g = now > T4.light ? 1 + 0.1 * Math.sin(now * 7) : 1;
    return k > 0.01 ? <g opacity={k}><circle cx={p.x} cy={p.y} r={r * 1.55 * g} fill={c} opacity={0.35} stroke="none" /><circle cx={p.x} cy={p.y} r={r * g} fill={c} {...O} strokeWidth={2.6} /></g> : null;
  };
  const label = (y: number, h: number, a: string, b: string | null, c: string, t: number, p: { x: number; y: number }, dip = 0) => (
    <g>
      {now > t && <path d={`M ${p.x} ${p.y} Q ${(p.x + BM.lab - 190) / 2} ${(p.y + y) / 2 + dip} ${BM.lab - 190} ${y}`} fill="none" {...O} strokeWidth={4} pathLength={1} strokeDasharray={`${ease(now, t, t + 0.5)} 1`} />}
      <rect x={BM.lab - 190} y={y - h / 2} width={380} height={h} rx={18} fill={now > t ? c : "#ffffff"} {...O} strokeWidth={2.8} />
      {now > t ? (b ? <><T x={BM.lab} y={y - 8} t={a} size={36} c={PAL.navy} /><T x={BM.lab} y={y + 32} t={b} size={36} c={PAL.navy} /></> : <T x={BM.lab} y={y + 13} t={a} size={38} c={PAL.navy} />) : <T x={BM.lab} y={y + 18} t="?" size={52} c="#b9a8e8" />}
    </g>
  );
  const dark = ease(now, T4.quiet, T4.quiet + 1.1);
  return (
    <>
      <SafeShot now={now} keys={BM_KEYS} worldW={1920} shot="sd-brainmap">
        <Room w={1920} wall="#cdeffb" floor="#ffc48a" />
        <L kind="bg"><Glow x={BM.x} y={BM.y} r={560} o={0.6} c="#ffffff" /></L>
        <NeonGroup props={bmNeon} />
        <L kind="props">
          <BrainSide x={BM.x} y={BM.y} s={BM.s} />
          {label(235, 90, "VISUAL", "ASSOCIATION CORTEX", "#a7ecff", T4.vis, P_VIS)}
          {label(385, 70, "HIPPOCAMPUS", null, "#ffe27a", T4.hippo, P_HIP)}
          {label(525, 70, "AMYGDALA", null, "#ffb3c8", T4.amy + 0.3, P_AMY, 150)}
          {spot(P_VIS, 44, "#35c5e8", T4.vis)}{spot(P_HIP, 30, "#ffc72e", T4.hippo)}{spot(P_AMY, 26, "#ff5d7a", T4.amy + 0.3)}
          {now > T4.same && (
            <g opacity={vis(now, T4.same)}>
              <circle cx={P_DL.x} cy={P_DL.y} r={52} fill="#7cf2c3" {...O} strokeWidth={2.8} />
              <circle cx={P_DL.x} cy={P_DL.y} r={52} fill="#3a3558" opacity={dark} {...O} strokeWidth={2.8} />
            </g>
          )}
          <T x={BM.x - 60} y={796} t="SIMPLIFIED SIDE VIEW" size={28} c="#6a7390" />
        </L>
        <Icon x={260} y={260} p={box(now, T4.pet, T4.same - 0.2)}><rect x={-160} y={-52} width={320} height={104} rx={22} fill="#ffffff" /><T x={0} y={18} t={now > T4.mri ? "PET + MRI" : "PET"} size={52} c={PAL.navy} /></Icon>
        <Icon x={270} y={260} p={box(now, T4.dl)}><rect x={-205} y={-66} width={410} height={132} rx={22} fill="#3a3558" /><T x={0} y={-10} t="DORSOLATERAL" size={42} c="#ffffff" /><T x={0} y={40} t="PREFRONTAL CORTEX" size={36} c="#ffffff" /></Icon>
        <Researcher x={BM.res} y={FEET} scale={1.45} facing={1} expression={now > T4.quiet ? "shock" : "neutral"} rightArm={now > T4.rem && now < T4.more ? 58 : 22} />
        <Host now={now} x={BM.host} wow={now > T4.more} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.scan, T4.rem, "WHAT THE SCANS SHOWED"], [T4.rem, T4.light, "EMOTION + VISION CENTERS", C_KEY], [T4.light, T4.more, "INTENSE ACTIVITY", C_KEY], [T4.more, T4.same, "SOMETIMES MORE THAN AWAKE", C_KEY], [T4.same, T4.quiet - 0.1, "BUT ONE REGION…"], [T4.quiet, D4.from - 0.3, "…GOES QUIET", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · FACT-CHECKER
const FC = { x: 300, cx: 775, fl: { x: 1400, y: 320, w: 700, h: 394 }, host: 1700 } as const;
const fcNeon = [frNeon("checker-s22", FC.fl, NEO.blue)];
const FC_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.18, FC.fl.x - 100, 430]];
const JOBS = [["LOGIC", T4.logic, "#9fdcff"], ["WORKING MEMORY", T4.wm, "#ffe27a"], ["REALITY TEST", T4.test, "#b6f0cb"]] as const;
const Checker: React.FC<Now> = ({ now }) => {
  const off = now > T4.power + 0.6;
  const grey = ease(now, T4.power + 0.4, T4.power + 1.4);
  return (
    <>
      <SafeShot now={now} keys={FC_KEYS} worldW={1920} shot="sd-checker">
        <Room w={1920} wall="#d3f3dc" floor="#e8a98f" />
        <NeonGroup props={fcNeon} />
        <Seat x={FC.x} s={CAST_S} c="#7a6cf0" />
        <Toon x={FC.x} y={FEET} scale={CAST_S} sitting facing={1} body="shirt" color="#ff9f45" trousers="#4a4e69" hair="swoop" hairColor="#6b7086" glasses headShape="wide" expression={off ? "asleep" : "neutral"} />
        <L kind="props">{JOBS.map(([t], i) => <g key={t}><rect x={FC.cx - 215} y={348 + i * 140} width={430} height={104} rx={22} fill="#ffffff" {...O} strokeWidth={2.8} strokeDasharray="14 11" /><T x={FC.cx} y={420 + i * 140} t="?" size={56} c="#9fcfb0" /></g>)}</L>
        <Icon x={540} y={180} p={box(now, T4.chief - 0.05, T4.power + 0.2)}><rect x={-230} y={-58} width={460} height={116} rx={24} fill="#ffd23f" /><T x={0} y={18} t="FACT-CHECKER" size={52} c={PAL.navy} /></Icon>
        <Icon x={540} y={180} p={box(now, T4.tuck + 0.3, T4.chief - 0.35)}><rect x={-230} y={-58} width={460} height={116} rx={24} fill="#ffffff" /><g transform="translate(-160 4)"><circle r={44} fill="#ffffff" strokeWidth={3} /><path d="M 14 -36 a 13 13 0 1 0 0.1 0" fill="#7cf2c3" strokeWidth={3} /><circle cx={27} cy={8} r={4} fill="#2b2b3a" /></g><T x={52} y={16} t="IT SITS HERE" size={42} c={PAL.navy} /></Icon>
        {JOBS.map(([t, q, c], i) => (
          <Icon key={t} x={FC.cx} y={400 + i * 140} p={box(now, q - 0.05)}>
            <rect x={-215} y={-52} width={430} height={104} rx={22} fill={c} /><rect x={-215} y={-52} width={430} height={104} rx={22} fill="#c9ccd8" opacity={grey} />
            <circle cx={-168} r={20} fill={grey > 0.5 ? "#8b93a7" : "#2ec48a"} /><T x={26} y={13} t={t} size={38} c={PAL.navy} />
          </Icon>
        ))}
        <Fl now={now} n={22} f={FC.fl} />
        <ZZZ x={FC.x + 110} y={420} p={vis(now, T4.power + 1.2, T4.wait - 0.5)} />
        <Bubble x={500} y={180} t="Wait a minute, dogs don't have|commercial driver's licenses." p={box(now, T4.wait - 0.1, T4.off + 0.1)} tx={FC.x + 10} ty={332} size={36} fill="#e9ebf5" />
        <Icon x={540} y={180} p={box(now, T4.off + 0.4, T4.without + 0.2)}><rect x={-230} y={-58} width={460} height={116} rx={24} fill="#ff6b6b" /><T x={0} y={20} t="OFF DUTY" size={62} c="#ffffff" /></Icon>
        <Icon x={540} y={180} p={box(now, T4.without + 0.7, T4.hundred - 0.45)}><rect x={-150} y={-92} width={300} height={184} rx={20} fill="#ffffff" /><g transform="translate(-6 0) scale(0.78)"><DogLift /></g></Icon>
        <Icon x={540} y={180} p={box(now, T4.hundred - 0.1)}><rect x={-240} y={-62} width={480} height={124} rx={24} fill="#5fd08a" /><T x={0} y={23} t="100% REAL" size={70} c="#ffffff" /></Icon>
        <Host now={now} x={FC.host} wow={off} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.tuck, T4.chief, "RIGHT BEHIND YOUR FOREHEAD"], [T4.chief, T4.logic - 0.2, "THE BRAIN'S FACT-CHECKER", C_KEY], [T4.logic - 0.1, T4.power, "HIS THREE JOBS"], [T4.power, T4.wait - 0.1, "IN REM HE POWERS DOWN", C_WARN], [T4.without, D5.from - 0.3, "THE BRAIN ACCEPTS THE STORY", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · DREAM REPORTS
const RP = { eth: 250, x: 775, y: 420, w: 570, h: 620, fl: { x: 1430, y: 300, w: 580, h: 326 }, host: 1690 } as const;
const rpNeon = [rectProp("reports-board", RP.x - RP.w / 2 - 22, RP.y - RP.h / 2 - 22, RP.w + 44, RP.h + 44, 28, NEO.orange), frNeon("reports-s23", RP.fl, NEO.cyan)];
const RP_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.2, RP.fl.x - 120, 420]];
const BADS = [["FEAR", T4.fear, "#ff8a8a"], ["FRUSTRATION", T4.frus, "#ffab6b"], ["CHASED", T4.chased, "#c79bf2"], ["EXAM PANIC", T4.exam, "#7fb7f5"]] as const;
const Reports: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={RP_KEYS} worldW={1920} shot="sd-reports">
      <Room w={1920} wall="#e2dcff" floor="#f2c46a" />
      <NeonGroup props={rpNeon} />
      <L kind="props">
        <g transform={`translate(${RP.x} ${RP.y})`}>
          <rect x={-RP.w / 2} y={-RP.h / 2} width={RP.w} height={RP.h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <T x={0} y={-242} t="DREAM REPORTS" size={52} c={PAL.navy} />
          <path d="M -256 200 L 256 200" {...O} strokeWidth={5} />
          <T x={-126} y={246} t="BAD ONES" size={36} c="#c9434f" /><T x={150} y={246} t="PURE BLISS" size={34} c="#2f8f5b" />
          <T x={0} y={288} t="picture only, not to scale" size={30} c="#8b93a7" hand />
          {BADS.map(([t], i) => <rect key={t} x={-252} y={114 - i * 90} width={252} height={84} rx={12} fill="#f3f1ff" stroke="#b9a8e8" strokeWidth={4} strokeDasharray="13 10" />)}{now < T4.fear && <T x={-126} y={44} t="?" size={120} c="#b9a8e8" />}<rect x={64} y={144} width={172} height={54} rx={12} fill="#eefaf2" stroke="#8fd3ad" strokeWidth={4} strokeDasharray="13 10" />
          {Array.from({ length: 7 }, (_, i) => { const u = (now - T4.surveys - i * 0.4) / 0.9; return u > 0 && u < 1 ? <g key={i} transform={`translate(${lerp(230 - (i % 3) * 60, -126 + (i % 3) * 14, ease(u, 0, 1))} ${lerp(-150, 90 - i * 16, ease(u, 0, 1))}) rotate(${(i % 2 ? 1 : -1) * 16 * (1 - u)})`} opacity={Math.min(1, u * 6, (1 - u) * 5)} {...O} strokeWidth={2.6}><rect x={-46} y={-58} width={92} height={116} rx={7} fill="#fff6dc" /><path d="M -28 -32 L 28 -32 M -28 -10 L 28 -10 M -28 12 L 28 12 M -28 34 L 8 34" stroke="#8b93a7" strokeWidth={6} /></g> : null; })}
          {BADS.map(([t, q, c], i) => { const k = pop(now, q); const y = 156 - i * 90; return k > 0.01 ? <g key={t} transform={`translate(-126 ${lerp(-220, y, clamp01((now - q) / 0.35))})`} opacity={Math.min(1, k * 2)}><rect x={-126} y={-42} width={252} height={84} rx={12} fill={c} {...O} strokeWidth={2.6} /><T x={0} y={12} t={t} size={34} c={PAL.navy} /></g> : null; })}
          {now > T4.bliss - 0.6 && <g opacity={vis(now, T4.bliss - 0.6)}><rect x={64} y={144} width={172} height={54} rx={12} fill="#8fe3b0" {...O} strokeWidth={2.6} /><path d="M 138 168 a 5 5 0 1 0 0.1 0 M 162 168 a 5 5 0 1 0 0.1 0" fill="#2b2b3a" stroke="none" /><path d="M 134 180 Q 150 192 166 180" fill="none" {...O} strokeWidth={3} /></g>}
        </g>
      </L>
      <Ethan x={RP.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T4.bad ? "worried" : "neutral"} rightArm={now > T4.bad && now < T4.often ? 24 : 14} />
      <Fl now={now} n={23} f={RP.fl} />
      <Host now={now} x={RP.host} wow={now > T4.exam} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T4.notice, T4.surveys, "WHAT DOES LEVEL 3 LOVE?"], [T4.surveys, T4.bad, "THOUSANDS OF DREAM REPORTS", C_KEY], [T4.bad, T4.often, "BAD FEELINGS + BAD SITUATIONS", C_WARN], [T4.often, D6.from - 0.3, "MORE OFTEN THAN PURE BLISS", C_KEY]]} /></Screen>
  </>
);

// ================================================================== G · REVONSUO
const RV = { x: 290, bd: { x: 1050, y: 380, w: 880, h: 540 }, host: 1745 } as const;
const rvNeon = [frNeon("threat-board", RV.bd, NEO.purple)];
const RV_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.15, RV.bd.x, 460]];
const Runner: React.FC<Now> = ({ now }) => {
  const s = Math.sin(now * 11);
  return (
    <g {...O} strokeWidth={9} fill="none">
      <path d={`M 0 -44 L ${-34 - 6 * s} ${-20 + 14 * s} M 0 -44 L ${36 - 6 * s} ${-26 - 12 * s} M -4 0 L ${30 * s} 34 L ${30 * s - 16} 66 M -4 0 L ${-30 * s} 34 L ${-30 * s - 16} 66`} />
      <path d="M 2 -56 L -4 2" strokeWidth={22} stroke="#ff9f45" /><circle cx={8} cy={-86} r={25} fill="#ffffff" strokeWidth={3} /><path d="M -16 -88 Q -14 -114 10 -112 Q 32 -108 32 -90 Q 8 -98 -16 -88 Z" fill="#6b3a1f" strokeWidth={3} />
    </g>
  );
};
const Threat: React.FC<Now> = ({ now }) => {
  const st = now < T4.tst - 0.15 ? 0 : now < T4.stat - 1.4 ? 1 : now < T4.vr - 0.35 ? 2 : 3;
  const { x, y, w, h } = RV.bd;
  const eye = 1 - Math.max(0, Math.sin(now * 1.9) - 0.96) * 25;
  return (
    <>
      <SafeShot now={now} keys={RV_KEYS} worldW={1920} shot="sd-threat">
        <Room w={1920} wall="#bfe9e2" floor="#d49be8" />
        <NeonGroup props={rvNeon} />
        <L kind="props">
          <g transform={`translate(${x} ${y})`}>
            <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} />
            <svg x={-w / 2} y={-h / 2} width={w} height={h} viewBox={`${-w / 2} ${-h / 2} ${w} ${h}`} overflow="hidden">
              <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={st === 3 ? "#6fc3e8" : "#3b3f9c"} />
              {st === 0 && <><T x={0} y={44} t="2000" size={230} c="#ffd23f" /><T x={0} y={150} t={now > T4.evo ? "AN EVOLUTIONARY IDEA" : "FINLAND"} size={52} c="#ffffff" /></>}
              {st === 1 && <><T x={0} y={-60} t="THREAT" size={130} c="#ffd23f" /><T x={0} y={50} t="SIMULATION" size={104} c="#ffffff" /><T x={0} y={160} t="THEORY" size={90} c="#9fdcff" /></>}
              {st === 2 && <>{Array.from({ length: 22 * 14 }, (_, i) => { const q = Math.sin((i + 1) * 12.9898 + Math.floor(now * 9) * 78.233) * 43758.5453; const v = q - Math.floor(q); return <rect key={i} x={-w / 2 + (i % 22) * 40} y={-h / 2 + Math.floor(i / 22) * 40} width={41} height={41} fill={v > 0.66 ? "#ffffff" : v > 0.33 ? "#a9b0c8" : "#6a7090"} />; })}<rect x={-330} y={-64} width={660} height={128} rx={24} fill="#ffffff" {...O} strokeWidth={3} /><T x={0} y={24} t="RANDOM STATIC?" size={70} c={PAL.navy} /></>}
              {st === 3 && (
                <g>
                  <circle cx={300} cy={-160} r={52} fill="#ffe27a" {...O} strokeWidth={3} />
                  <path d="M -460 90 Q -260 -60 -60 70 Q 160 -90 460 60 L 460 290 L -460 290 Z" fill="#5fb98a" {...O} strokeWidth={3} /><rect x={-460} y={150} width={920} height={140} fill="#f0c27a" {...O} strokeWidth={3} />
                  {/* two eyes in the bush */}
                  <path d="M -430 160 Q -440 40 -350 30 Q -320 -40 -250 0 Q -170 -10 -170 70 Q -120 100 -140 160 Z" fill="#2f6f4f" {...O} strokeWidth={3} />
                  {[-306, -238].map((ex) => <ellipse key={ex} cx={ex} cy={84} rx={20} ry={14 * clamp01(eye)} fill="#ffd23f" {...O} strokeWidth={3} />)}{[-306, -238].map((ex) => <ellipse key={ex} cx={ex} cy={84} rx={5} ry={12 * clamp01(eye)} fill="#2b2b3a" stroke="none" />)}
                  <g transform={`translate(${lerp(-20, 240, clamp01((now - T4.vr) / 4.2))} 150) scale(1.3)`}><Runner now={now} /></g>
                  <rect x={-420} y={-242} width={360} height={74} rx={18} fill="#ffffff" {...O} strokeWidth={2.8} /><T x={-240} y={-190} t="SIMULATOR" size={48} c={PAL.navy} />
                </g>
              )}
            </svg>
          </g>
        </L>
        <Tick x={x + 300} y={y + 150} p={box(now, T4.statEnd - 0.4, T4.vr - 0.5)} s={1.7} />
        <Toon x={RV.x} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#5fc48a" trousers="#4a4e69" hair="short" hairColor="#a07848" headShape="oval" expression={st === 3 ? "happy" : "neutral"} rightArm={st === 1 || st === 3 ? 38 : 16} />
        <NameTag x={RV.x} y={152} name="ANTTI REVONSUO" sub="NEUROSCIENTIST" p={box(now, T4.antti)} />
        <Host now={now} x={RV.host} wow={st === 3} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.y2000, T4.evo, "FINLAND · 2000"], [T4.evo, T4.tst, "WHY DID DREAMING EVOLVE?", C_KEY], [T4.tst, T4.stat - 1.5, "A THEORY, STILL TESTED"], [T4.stat, T4.vr - 0.4, "NOT RANDOM STATIC", C_WARN], [T4.vr, D7.from - 0.2, "AN ANCIENT SIMULATOR", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== H · CAVE
const CV = { x: 620, fl: { x: 1430, y: 300, w: 620, h: 349 }, host: 1680, cl: { x: 545, y: 300 } } as const;
const CVF = FEET - 44;
const CVH = lyingHead(CV.x, CVF);
const cvNeon = [frNeon("cave-s24", CV.fl, NEO.orange), circleProp("cave-c1", CV.cl.x - 240, CV.cl.y - 24, 92, NEO.pink), circleProp("cave-c2", CV.cl.x, CV.cl.y - 24, 92, NEO.gold), circleProp("cave-c3", CV.cl.x + 240, CV.cl.y - 24, 92, NEO.cyan)];
const CV_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [ACT4_END, 1.0, 960, 540]];
const DRILLS = [["PREDATOR", T4.pred, "#ffd0d8"], ["AMBUSH", T4.amb, "#ffe9a8"], ["SOCIAL CRISIS", T4.social, "#c9f0ff"]] as const;
export const Cave: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={CV_KEYS} worldW={1920} shot="sd-cave">
      <Room w={1920} wall="#ffd9b0" floor="#c79a6b" />
      <L kind="bg"><path d={`M -100 ${FEET - 24} L -100 -100 L 2020 -100 L 2020 ${FEET - 24} L 1900 ${FEET - 24} Q 1960 60 960 40 Q -40 60 30 ${FEET - 24} Z`} fill="#e0a878" stroke="#b87842" strokeWidth={8} /></L>
      <Cloud x={CV.cl.x} y={CV.cl.y} w={840} h={360} p={box(now, T4.anc + 0.5)} from={{ x: CVH.x, y: CVH.y - 90 }} />
      {now > T4.anc + 1.15 && <NeonGroup props={cvNeon} />}
      {now <= T4.anc + 1.15 && <NeonGroup props={cvNeon.slice(0, 1)} />}
      {DRILLS.map(([t, q, c], i) => {
        const cx = CV.cl.x - 240 + i * 240;
        const cy = CV.cl.y - 24;
        return (
          <g key={t}>
            <Icon x={cx} y={cy} p={box(now, T4.anc + 0.7)}><circle r={78} fill="#ffffff" />{now < q && <T x={0} y={26} t="?" size={76} c="#c9b8a0" />}</Icon>
            <Icon x={cx} y={cy} p={box(now, q - 0.05)}>
              <circle r={78} fill={c} />
              {i === 0 && <><path d="M -58 34 Q -60 -34 -10 -36 Q 14 -62 40 -28 Q 66 -10 56 34 Z" fill="#2f6f4f" />{[-20, 20].map((e) => <g key={e}><ellipse cx={e} cy={6} rx={12} ry={9} fill="#ffd23f" /><ellipse cx={e} cy={6} rx={3} ry={8} fill="#2b2b3a" stroke="none" /></g>)}</>}
              {i === 1 && <g transform="translate(-4 14) scale(0.72)"><Runner now={now} /></g>}
              {i === 2 && <>{[-1, 1].map((s) => <g key={s}><circle cx={s * 34} cy={16} r={26} fill="#ffffff" /><circle cx={s * 34 - s * 8} cy={12} r={3.4} fill="#2b2b3a" stroke="none" /><path d={`M ${s * 34 - s * 18} 0 l ${s * 14} -6`} strokeWidth={4} /><path d={`M ${s * 34 - 8} 28 q 8 -8 16 0`} fill="none" strokeWidth={3.4} /></g>)}<path d="M -6 -50 L 6 -50 L 3 -22 L -3 -22 Z M 0 -12 a 4 4 0 1 0 0.1 0" fill="#ff5d7a" /></>}
            </Icon>
            <Icon x={cx} y={cy + 124} p={box(now, q)}><T x={0} y={12} t={t} size={30} c={PAL.navy} /></Icon>
          </g>
        );
      })}
      <L kind="props">
        <g {...O} strokeWidth={2.8}>
          <path d={`M ${CV.x - 470} ${FEET - 2} Q ${CV.x - 500} ${CVF - 34} ${CV.x - 400} ${CVF - 40} Q ${CV.x - 280} ${CVF - 14} ${CV.x - 100} ${CVF - 6} L ${CV.x + 330} ${CVF - 10} Q ${CV.x + 400} ${CVF} ${CV.x + 390} ${FEET - 2} Z`} fill="#a8794f" />
          {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${CV.x - 430 + i * 92} ${FEET - 8} l 12 -20 l 12 20`} fill="none" stroke="#7d5433" strokeWidth={5} />)}
        </g>
      </L>
      <Lying x={CV.x} floor={CVF}>{(p) => <Toon {...p} body="hide" color="#e0a04a" trousers="#9a6a42" shoes="#6b4226" hair="messy" hairColor="#4a2f1c" beard beardStyle="full" headShape="round" expression="asleep" />}</Lying>
      <Fl now={now} n={24} f={CV.fl} />
      <Icon x={1180} y={660} p={box(now, T4.safe)}><rect x={-190} y={-56} width={380} height={112} rx={24} fill="#d8f5e6" /><path d="M -140 -34 L -104 -44 L -68 -34 L -68 -2 Q -70 26 -104 40 Q -138 26 -140 -2 Z" fill="#2ec48a" /><path d="M -120 -2 L -108 12 L -86 -18" fill="none" stroke="#ffffff" strokeWidth={7} /><T x={60} y={13} t="SAFELY ASLEEP" size={33} c={PAL.navy} /></Icon>
      <Host now={now} x={CV.host} wow={now > T4.sharp} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T4.anc, T4.pred, "FOR OUR ANCESTORS…"], [T4.pred, T4.safe, "A NIGHTLY DRILL", C_KEY], [T4.risk, T4.sharp, "ALMOST NO PHYSICAL RISK", C_GOOD], [T4.sharp, ACT4_END - 0.05, "MAY HAVE SHARPENED SURVIVAL SKILLS", C_KEY]]} /></Screen>
  </>
);

export const CAVE_GATE = gr(CV_KEYS, ACT4_END, CV.fl);

// ------------------------------------------------------------------ scene list
export const ACT4_SCENES = [
  crossScene("sd-dive-shaft3", D0.from, D0.to, { outer: Replay, inner: Shaft3, portal: REPLAY_GATE, flash: null }),
  mkScene("sd-shaft3", D0.to, D1.from, Shaft3),
  crossScene("sd-door3", D1.from, D1.to, { outer: Shaft3, inner: Home, portal: SHAFT_GATE3, openAt: 0.6, flash: null }),
  mkScene("sd-home", D1.to, D2.from, Home),
  crossScene("sd-dive-dog", D2.from, D2.to, { outer: Home, inner: Verdict, portal: gr(HO_KEYS, D2.from, HO.fl), flash: null }),
  mkScene("sd-verdict", D2.to, D3.from, Verdict),
  crossScene("sd-dive-verdict", D3.from, D3.to, { outer: Verdict, inner: BrainMap, portal: gr(VE_KEYS, D3.from, VE), flash: null }),
  mkScene("sd-brainmap", D3.to, D4.from, BrainMap),
  crossScene("sd-dive-dlpfc", D4.from, D4.to, { outer: BrainMap, inner: Checker, portal: gateCircle(BM_KEYS, D4.from, 1920, P_DL.x, P_DL.y, 52) }),
  mkScene("sd-checker", D4.to, D5.from, Checker),
  crossScene("sd-dive-office", D5.from, D5.to, { outer: Checker, inner: Reports, portal: gr(FC_KEYS, D5.from, FC.fl), flash: null }),
  mkScene("sd-reports", D5.to, D6.from, Reports),
  crossScene("sd-dive-exam", D6.from, D6.to, { outer: Reports, inner: Threat, portal: gr(RP_KEYS, D6.from, RP.fl), flash: null }),
  mkScene("sd-threat", D6.to, D7.from, Threat),
  crossScene("sd-dive-sim", D7.from, D7.to, { outer: Threat, inner: Cave, portal: gr(RV_KEYS, D7.from, RV.bd), flash: null }),
  mkScene("sd-cave", D7.to, ACT4_END, Cave),
];

export const ACT4_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T4.sink + 0.2, "whoosh-soft"), cue(T4.l3, "ding", 0.5), cue(T4.bel + 0.2, "pop"), cue(T4.classic, "stone-grind", 0.35), cue(D1.from, "whoosh"),
  cue(T4.home + 0.6, "footsteps", 0.4), cue(T4.hall, "camera-shutter", 0.45), cue(T4.dog - 0.1, "swipe", 0.6), cue(T4.accept, "pop-small"), cue(T4.normal - 0.7, "pop"), cue(D2.from, "whoosh"),
  cue(T4.why + 0.7, "pop-small"), cue(T4.laugh, "boing", 0.45), cue(D3.from, "whoosh"),
  cue(T4.pet, "pop"), cue(T4.mri, "click"), cue(T4.amy + 0.3, "neuron-zap", 0.5), cue(T4.hippo, "pop"), cue(T4.vis, "sparkle-twinkle", 0.4), cue(T4.light, "neuron-zap", 0.5), cue(T4.more, "pop-small"), cue(T4.same, "click"), cue(T4.quiet, "power-down", 0.6), cue(T4.dl, "pop"), cue(D4.from, "whoosh"),
  cue(T4.chief, "ding", 0.45), ...JOBS.map(([, q]) => cue(q, "pop-small")), cue(T4.power + 0.5, "power-down", 0.6), cue(T4.wait - 0.1, "pop"), cue(T4.off + 0.4, "slam", 0.35), cue(T4.without + 0.6, "whoosh-soft"), cue(T4.hundred - 0.1, "deskbell", 0.35), cue(D5.from, "whoosh"),
  cue(T4.surveys, "marker", 0.45), ...BADS.map(([, q], i) => cue(q, i % 2 ? "click" : "knock", 0.45)), cue(T4.often, "pop-small"), cue(T4.bliss - 0.6, "sparkle-twinkle", 0.35), cue(D6.from, "whoosh"),
  cue(T4.antti, "pop"), cue(T4.evo, "click"), cue(T4.tst - 0.1, "ding", 0.45), cue(T4.stat - 1.4, "swipe", 0.6), cue(T4.statEnd - 0.4, "pop"), cue(T4.vr - 0.35, "notification", 0.45), cue(T4.vr + 1.2, "footsteps", 0.4), cue(D7.from, "whoosh"),
  cue(T4.anc + 0.5, "whoosh-soft"), ...DRILLS.map(([, q]) => cue(q, "pop", 0.8)), cue(T4.safe, "pop-small"), cue(T4.risk + 0.4, "click"), cue(T4.sharp, "ding", 0.45), cue(T4.sharp + 2.0, "pop-small"),
];
