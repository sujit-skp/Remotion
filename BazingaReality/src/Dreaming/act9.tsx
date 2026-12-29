// Story 18.1 · ACT 9 = PART 9 (dive through the needle picture → "…you wake up entirely.")
//  A  LABERGE — Stanford repeats and expands it → B  SCAN — 2012 case study: the fact-checker comes back on →
//  C  FOUR LABS — 2021: questions go IN → D  ASK — sound, light, touch (Flow s42) → E  GRID — 158 trials, drawn one square each →
//  F  SHELVES — from fiction to science → G  WISH — fly, visit Mars (Flow s43) → H  MIND — awake in four seconds →
//  I  SURVEY — about half once, fewer than one in four monthly → J  BALANCE — staying lucid (Flow s44).
// GRID uses the paper's own counts (Konkoly 2021: 18.4 % correct, 3.2 % wrong, 17.7 % ambiguous, 60.8 % no response of 158 = 29 + 5 + 28 + 96).
// LaBerge is a plain figure (no free photo found).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END, NEEDLE_GATE, Needle } from "./act8";
import { Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Quilt, Room, Trace, box, frNeon, frRect } from "./lib/base";
import { cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Konkoly, Lying, NameTag, O, PAL, Researcher, Sleeper, Toon, Vol } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { BrainSide, ease, lerp } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { MIND, MindBack, PinkBrain } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT8_END;
export const T9 = {
  few: at("A few years later", A), laberge: at("Stephen LaBerge", A), repl: at("independently replicated", A), exp: at("expanded this work", A), pubs: at("publishing studies", A), conv: at("helped convince", A), real: at("is real and measurable", A), measEnd: endOf("real and measurable", A),
  y2012: at("Then in 2012", A), scan: at("a small brain scan", A), during: at("during lucid dreaming areas", A), dl: at("fact checking dorsolateral", A), quiet: at("that goes quiet at", A), active: at("became more active", A), rem: at("while the dreamer stayed", A), remEnd: endOf("stayed in REM sleep", A),
  brings: at("And that brings us", A), y2021: at("astonishing 2021", A), konk: at("Karen Konkoly", A), four: at("across four labs", A), out: at("to send signals out", A), inn: at("they sent questions in", A), inEnd: endOf("sent questions in", A),
  verified: at("While verified", A), math: at("simple math problems", A), audio: at("spoken audio", A), light: at("flashing lights", A), taps: at("gentle taps", A), handEnd: endOf("on the sleepers hand", A),
  across: at("Across 158", A), correct: at("gave correct answers", A), eyes: at("with their eyes", A), e18: at("eighteen percent of", A), wrong: at("clearly wrong", A), three: at("three percent of", A), rest: at("The rest were", A), silent: at("or simply silent", A), silEnd: endOf("or simply silent", A),
  modest: at("might sound modest", A), two: at("a real two way", A), used: at("used to belong", A), fic: at("to science fiction", A), ficEnd: endOf("to science fiction", A),
  listens: at("Ethan listens", A), wait: at("Wait so if", A), fly: at("I can fly", A), mars: at("visit Mars", A), talk: at("talk to scientists", A), talkEnd: endOf("talk to scientists", A),
  stat: at("Statistically Ethan", A), second: at("the second you realize", A), heart: at("your heart rate", A), wake: at("wake you up in", A), tryn: at("Try not to", A), hardEnd: endOf("celebrate too hard", A),
  surveys: at("surveys suggest", A), half: at("roughly half of all", A), once: at("at least one spontaneous", A), fewer: at("fewer than one in four", A), month: at("once a month", A), monthEnd: endOf("even once a month", A),
  stay: at("And staying there", A), bal: at("a delicate balancing", A), lose: at("Lose focus", A), l3: at("Level Three belief", A), exc: at("Get too excited", A), wakeUp: at("you wake up entirely", A), end: endOf("you wake up entirely", A),
};
export const ACT9_END = T9.end + 0.12;
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT8_END, to: ACT8_END + 1.0 };
const D1 = D(T9.measEnd);
const D2 = D(T9.remEnd);
const D3 = D(T9.inEnd);
const D4 = D(T9.handEnd);
const D5 = D(T9.silEnd, 0.85);
const D6 = D(T9.ficEnd);
const D7 = D(T9.talkEnd, 0.8);
const D8 = D(T9.hardEnd, 0.85);
const D9 = D(T9.monthEnd, 0.85);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
type R4 = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const gr = (keys: readonly CamKey[], t: number, r: R4, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<R4 & { readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <L kind="props"><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} /></L>;
const pn = (id: string, r: R4, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);
/** small person bust in a tile, centre origin, tile 2·hw wide */
const Bust: React.FC<{ readonly tile: string; readonly shirt: string; readonly smile?: boolean; readonly hw?: number }> = ({ tile, shirt, smile, hw = 38 }) => (
  <g {...O} strokeWidth={2.6}><rect x={-hw} y={-66} width={hw * 2} height={132} rx={14} fill={tile} /><path d="M -29 50 Q -29 8 0 8 Q 29 8 29 50 Z" fill={shirt} /><circle cy={-22} r={25} fill="#ffffff" /><path d="M -9 -25 l 0.1 0 M 9 -25 l 0.1 0" strokeWidth={7} /><path d={smile ? "M -10 -14 Q 0 -4 10 -14" : "M -8 -11 L 8 -11"} fill="none" strokeWidth={3.4} /></g>
);
const SHIRTS = ["#ff9f45", "#7ed0a7", "#5fc4c9", "#ff7f9f", "#6aa8ff", "#e08a80", "#c9a6ff"] as const;

// ================================================================== A · LABERGE
const LA = { l: 235, bd: { x: 790, y: 390, w: 620, h: 480 }, a: 1290, b: 1505, host: 1800 } as const;
const laNeon = [pn("laberge-board", LA.bd, NEO.cyan)];
const LA_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, 540], [D1.from - 0.65, 1.0, 960, 540], [D1.from, 1.18, LA.bd.x + 60, 440]];
const LaBerge: React.FC<Now> = ({ now }) => {
  const { x, y } = LA.bd;
  const won = now > T9.conv;
  return (
    <>
      <SafeShot now={now} keys={LA_KEYS} worldW={1920} shot="sd-laberge">
        <Room w={1920} wall="#ffd6cf" floor="#93c7a6" />
        <NeonGroup props={laNeon} />
        <Panel {...LA.bd} c="#eef4ff" />
        <L kind="props">
          <T x={x} y={y - 170} t="EARLY 1980s" size={52} c={PAL.navy} />
          {([T9.repl, T9.exp, T9.pubs] as const).map((q, i) => {
            const k = Math.min(1.04, box(now, q));
            return (
              <g key={q} transform={`translate(${x - 190 + i * 190} ${y - 8})`} {...O} strokeWidth={2.8}>
                <rect x={-80} y={-112} width={160} height={224} rx={10} fill="none" stroke="#a9b8dd" strokeDasharray="12 10" />
                {k > 0.02 && <g transform={`scale(${k})`}><rect x={-82} y={-114} width={164} height={228} rx={8} fill="#ffffff" /><rect x={-60} y={-94} width={120} height={22} rx={5} fill={["#ff9f45", "#5b9cf5", "#5fd08a"][i]} stroke="none" /><path d="M -60 -10 l 12 -34 l 20 60 l 20 -60 l 20 60 l 20 -60 l 20 60 l 8 -26" fill="none" stroke="#d8342c" strokeWidth={5} /><path d="M -60 46 L 60 46 M -60 66 L 60 66 M -60 86 L 24 86" stroke="#b4bdd2" strokeWidth={6} /></g>}
              </g>
            );
          })}
        </L>
        <Icon x={x} y={y + 172} p={box(now, T9.real - 0.1)}><rect x={-255} y={-42} width={510} height={84} rx={18} fill="#5fd08a" /><T x={0} y={15} t="REAL + MEASURABLE" size={42} c="#ffffff" /></Icon>
        <Toon x={LA.l} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#5fc4c9" trousers="#4a4e69" hair="swoop" hairColor="#8a5a2b" headShape="oval" shoes="#3a2c22" expression="happy" rightArm={now > T9.repl ? 22 : 16} />
        <NameTag x={LA.l + 14} y={150} name="STEPHEN LABERGE" sub="STANFORD" p={box(now, T9.laberge)} />
        <Toon x={LA.a} y={FEET} scale={1.6} facing={-1} body="shirt" labcoat color="#ffb347" trousers="#5b4636" hair="bald" hairColor="#b9b9c2" glasses headShape="wide" expression={won ? "happy" : "neutral"} leftArm={won ? 26 : 14} rightArm={5} />
        <Toon x={LA.b} y={FEET} scale={1.6} facing={-1} body="dress" labcoat color="#c9a6ff" hair="curlybob" hairColor="#3d281a" headShape="round" expression={won ? "happy" : "neutral"} blinkOffset={33} leftArm={5} rightArm={8} />
        <Host now={now} x={LA.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.few, T9.repl - 0.1, "A FEW YEARS LATER"], [T9.repl, T9.conv - 0.1, "THE SIGNAL, AGAIN AND AGAIN", C_KEY], [T9.conv, D1.from - 0.2, "MAINSTREAM SCIENCE COMES ROUND", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== B · SCAN
const SC = { r: 205, a: { x: 640, y: 400, w: 500, h: 520 }, b: { x: 1230, y: 400, w: 500, h: 520 }, host: 1755 } as const;
const scNeon = [pn("scan-rem", SC.a, NEO.blue), pn("scan-lucid", SC.b, NEO.gold)];
const SC_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.2, SC.b.x - 60, 450]];
const Scan: React.FC<Now> = ({ now }) => {
  const s = 0.74;
  const on = ease(now, T9.active - 0.1, T9.active + 0.6);
  const sweep = ease(now, T9.scan - 0.2, T9.scan + 0.2) * (1 - ease(now, T9.dl - 0.3, T9.dl));
  const seen = ease(now, T9.dl - 0.1, T9.dl + 0.4);
  const brain = (r: R4, title: string, k: number, line: string, c: string) => {
    const px = r.x - 166 * s;
    const py = r.y - 6 - 96 * s;
    return (
      <L kind="props">
        <T x={r.x} y={r.y - 196} t={title} size={48} c={PAL.navy} />
        <BrainSide x={r.x} y={r.y - 6} s={s} />
        {sweep > 0.01 && <rect x={r.x - 205 + 410 * (0.5 - 0.5 * Math.cos((now - T9.y2012) * 1.7)) - 5} y={r.y - 172} width={10} height={352} rx={5} fill="#2ec4c6" stroke="none" opacity={0.8 * sweep} />}
        {seen > 0.01 && <g opacity={seen}>{k > 0.01 && <circle cx={px} cy={py} r={58 + 7 * Math.sin(now * 6)} fill="#ffd23f" opacity={0.5 * k} stroke="none" />}<circle cx={px} cy={py} r={36} fill="#3a3558" {...O} strokeWidth={2.8} /><circle cx={px} cy={py} r={36} fill="#7cf2c3" opacity={k} {...O} strokeWidth={2.8} /></g>}
        <T x={r.x} y={r.y + 224} t={line} size={38} c={c} />
      </L>
    );
  };
  return (
    <>
      <SafeShot now={now} keys={SC_KEYS} worldW={1920} shot="sd-scan">
        <Room w={1920} wall="#d3f3d9" floor="#d7a9e0" />
        <NeonGroup props={scNeon} />
        <Panel {...SC.a} /><Panel {...SC.b} c="#fff8dc" />
        {brain(SC.a, "NORMAL REM", 0, now > T9.quiet - 0.1 ? "FACT-CHECKER: QUIET" : "LEVEL 3", "#5b6070")}
        {brain(SC.b, "LUCID REM", on, on > 0.4 ? "MORE ACTIVE AGAIN" : "LEVEL 6", on > 0.4 ? "#2f8f5b" : "#5b6070")}
        <Researcher x={SC.r} y={FEET} scale={1.7} facing={1} expression={on > 0.5 ? "shock" : "neutral"} rightArm={16} />
        <Host now={now} x={SC.host} wow={on > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.y2012, T9.during - 0.1, "2012 · ONE SMALL CASE STUDY"], [T9.during, T9.dl - 0.1, "A LUCID DREAM, SEEN FROM OUTSIDE"], [T9.dl, T9.quiet - 0.1, "THE FACT-CHECKING REGION", C_KEY], [T9.quiet, T9.active - 0.1, "USUALLY ASLEEP ON THE JOB", C_WARN], [T9.active, T9.rem - 0.1, "THE FACT-CHECKER IS BACK", C_GOOD], [T9.rem, D2.from - 0.15, "AND STILL IN REM SLEEP", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · FOUR LABS
const FL4 = { k: 235, bd: { x: 960, y: 390, w: 920, h: 500 }, host: 1745 } as const;
const f4Neon = [pn("labs-board", FL4.bd, NEO.purple)];
const F4_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.65, 1.0, 960, 540], [D3.from, 1.18, FL4.bd.x + 60, 440]];
const FourLabs: React.FC<Now> = ({ now }) => {
  const { x, y } = FL4.bd;
  const inn = now > T9.inn - 0.1;
  const go = inn || now > T9.out - 0.1;
  const u = (now * 0.9) % 1;
  return (
    <>
      <SafeShot now={now} keys={F4_KEYS} worldW={1920} shot="sd-fourlabs">
        <Room w={1920} wall="#ffe6bf" floor="#8fc0e6" />
        <NeonGroup props={f4Neon} />
        <Panel {...FL4.bd} c={inn ? "#efe6ff" : "#ffffff"} />
        <L kind="props">
          <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.8}>
            <T x={0} y={-176} t={inn ? "QUESTIONS IN" : go ? "SIGNALS OUT" : "CURRENT BIOLOGY · 2021"} size={inn || go ? 62 : 46} c={inn ? "#6a4fd0" : PAL.navy} />
            {["#ff8a6b", "#5b9cf5", "#5fd08a", "#ffc72e"].map((c, i) => <g key={c} transform={`translate(${-350 + (i % 2) * 150} ${-58 + Math.floor(i / 2) * 142 - 20 * Math.sin(Math.PI * ease(now, T9.four + i * 0.16, T9.four + 0.5 + i * 0.16))})`}><path d="M -54 54 L -54 -18 L 0 -58 L 54 -18 L 54 54 Z" fill={c} /><rect x={-15} y={12} width={30} height={42} fill="#ffffff" /><circle cy={-16} r={13} fill="#ffffff" /></g>)}
            <T x={-275} y={204} t="FOUR LABS" size={40} c={PAL.navy} />
            <circle cx={296} cy={14} r={118} fill="#8f9bff" /><path d="M 236 2 Q 254 18 272 2 M 320 2 Q 338 18 356 2 M 272 62 Q 296 78 320 62" fill="none" strokeWidth={7} />
            <T x={296} y={204} t="LUCID DREAMER" size={36} c={PAL.navy} />
            {go && <g transform={`translate(10 14) scale(${inn ? 1 : -1} 1)`}><path d="M -110 0 L 104 0 M 66 -34 L 108 0 L 66 34" fill="none" stroke={inn ? "#7a3fd0" : "#ff7f3f"} strokeWidth={17} /><circle cx={lerp(-104, 84, u)} r={19} fill="#ffffff" /></g>}
            {inn && [0, 1, 2].map((i) => <T key={i} x={-60 + i * 66} y={-54 + (i % 2) * 14} t="?" size={56} c="#7a3fd0" />)}
          </g>
        </L>
        <Konkoly x={FL4.k} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T9.inn ? 28 : 16} />
        <NameTag x={FL4.k} y={150} name="KAREN KONKOLY" sub="+ FOUR LABS" p={box(now, T9.konk)} />
        <Host now={now} x={FL4.host} wow={inn} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.brings, T9.konk - 0.1, "BACK TO THE STUDY WE OPENED WITH"], [T9.four, T9.out - 0.1, "FOUR LABS, FOUR COUNTRIES"], [T9.out, T9.inn - 0.1, "NOT JUST LISTENING…"], [T9.inn, D3.from - 0.15, "…BUT ASKING", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · ASK
const AS = { bed: 640, fl: { x: 1430, y: 320, w: 620, h: 349 }, host: 1700 } as const;
const asNeon = [frNeon("ask-s42", AS.fl, NEO.cyan)];
const AS_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.2, AS.fl.x - 120, 430]];
const Ask: React.FC<Now> = ({ now }) => {
  const flash = now > T9.light && Math.sin(now * 14) > 0;
  const tap = now > T9.taps ? 9 * Math.max(0, Math.sin(now * 9)) : 0;
  const card = (cx: number, q: number, t: string, c: string, art: React.ReactNode) => (
    <Icon key={t} x={cx} y={270} p={box(now, q)}><rect x={-128} y={-140} width={256} height={280} rx={24} fill={c} />{art}<T x={0} y={116} t={t} size={42} c={PAL.navy} /></Icon>
  );
  return (
    <>
      <SafeShot now={now} keys={AS_KEYS} worldW={1920} shot="sd-ask">
        <Room w={1920} wall="#bcc8fa" floor="#d8a07c" />
        <NeonGroup props={asNeon} />
        <Bed x={AS.bed} c="#8a6f5c" />
        <Lying x={AS.bed} floor={BED_TOP + 4}>{(p) => <Sleeper {...p} expression="asleep" />}</Lying>
        <Quilt now={now} x={AS.bed} c="#5fc4c9" c2="#a9e6e6" />
        {([[230, T9.audio], [516, T9.light], [802, T9.taps]] as const).map(([cx, q]) => <Slot key={cx} x={cx} y={270} w={250} h={274} on={now < q + 0.15} s={110} />)}
        {card(230, T9.audio - 0.1, "SOUND", "#ffe27a", <><path d="M -76 -52 L -40 -52 L 0 -86 L 0 32 L -40 -4 L -76 -4 Z" fill="#ff7f6e" />{[0, 1].map((i) => <path key={i} d={`M ${22 + i * 26} ${-56 - i * 14} Q ${44 + i * 32} -28 ${22 + i * 26} ${2 + i * 14}`} fill="none" strokeWidth={8} opacity={0.35 + 0.65 * Math.abs(Math.sin(now * 5 - i))} />)}<T x={0} y={72} t="8 − 6 = ?" size={38} c={PAL.navy} /></>)}
        {card(516, T9.light - 0.1, "LIGHT", "#c9f5d8", <><path d="M -44 -20 Q -66 -92 0 -104 Q 66 -92 44 -20 Q 32 -2 32 18 L -32 18 Q -32 -2 -44 -20 Z" fill={flash ? "#ffd23f" : "#ffffff"} /><path d="M -26 34 L 26 34 M -20 50 L 20 50" strokeWidth={9} />{flash && [-150, -115, -65, -30].map((a) => { const r = (a * Math.PI) / 180; return <path key={a} d={`M ${Math.cos(r) * 74} ${-34 + Math.sin(r) * 74} L ${Math.cos(r) * 94} ${-34 + Math.sin(r) * 94}`} strokeWidth={8} />; })}</>)}
        {card(802, T9.taps - 0.1, "TOUCH", "#ffc9e6", <><rect x={-92} y={26} width={184} height={34} rx={17} fill="#ffffff" /><g transform={`translate(0 ${-tap})`}><path d="M -18 -100 L 18 -100 L 18 2 Q 18 20 0 20 Q -18 20 -18 2 Z" fill="#ffffff" /><path d="M -11 4 Q 0 -8 11 4" fill="none" strokeWidth={4} /><rect x={-30} y={-112} width={60} height={34} rx={8} fill="#5b9cf5" /></g>{tap < 2 && now > T9.taps && <path d="M -50 8 L -66 -8 M 50 8 L 66 -8" strokeWidth={7} />}</>)}
        <Fl now={now} n={42} f={AS.fl} />
        <Host now={now} x={AS.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.verified, T9.math - 0.1, "THE DREAMERS STAY IN REM"], [T9.math, T9.audio - 0.1, "SIMPLE MATH PROBLEMS", C_KEY], [T9.audio, D4.from - 0.15, "THREE WAYS INTO A DREAM"]]} /></Screen>
    </>
  );
};

// ================================================================== E · GRID
const GR = { k: 215, bd: { x: 850, y: 400, w: 900, h: 550 }, host: 1755 } as const;
const grNeon = [pn("trials-board", GR.bd, NEO.pink)];
const GR_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.15, GR.bd.x + 60, 450]];
const N_OK = 29;
const N_BAD = 5;
const N_AMB = 28;
const Grid: React.FC<Now> = ({ now }) => {
  const { x, y } = GR.bd;
  return (
    <>
      <SafeShot now={now} keys={GR_KEYS} worldW={1920} shot="sd-grid">
        <Room w={1920} wall="#d9e6ff" floor="#f0b9a0" />
        <NeonGroup props={grNeon} />
        <Panel {...GR.bd} />
        <L kind="props">
          <T x={x} y={y - 204} t="158 TRIALS" size={54} c={PAL.navy} />
          {Array.from({ length: 158 }, (_, i) => {
            const c = i % 20;
            const r = Math.floor(i / 20);
            const ok = i < N_OK && now > T9.e18 + i * 0.03;
            const bad = i >= N_OK && i < N_OK + N_BAD && now > T9.three + (i - N_OK) * 0.08;
            const amb = i >= N_OK + N_BAD && i < N_OK + N_BAD + N_AMB && now > T9.rest + 0.5;
            const sil = i >= N_OK + N_BAD + N_AMB && now > T9.silent;
            return <rect key={i} x={x - 409 + c * 41.4} y={y - 170 + r * 43} width={34} height={36} rx={8} fill={ok ? "#2fc27a" : bad ? "#ff5d5d" : amb ? "#ffd23f" : sil ? "#aeb8cc" : "#e6ebf5"} {...O} strokeWidth={2} />;
          })}
          {([["CORRECT", "#2fc27a", T9.e18, -330], ["WRONG", "#ff5d5d", T9.three, -100], ["UNCLEAR", "#ffd23f", T9.rest + 0.5, 110], ["SILENT", "#aeb8cc", T9.silent, 320]] as const).map(([t, c, q, dx]) => <g key={t} opacity={ease(now, q, q + 0.3)}><rect x={x + dx - 86} y={y + 206} width={30} height={30} rx={7} fill={c} {...O} strokeWidth={2.2} /><T x={x + dx - 46} y={y + 232} t={t} size={31} c={PAL.navy} anchor="start" /></g>)}
        </L>
        {([T9.e18, T9.three] as const).map((q, i) => <Slot key={q} x={1510} y={220 + i * 220} w={266} h={180} on={now < q + 0.25} s={96} />)}
        {([["18%", "CORRECT", T9.e18, "#c9f5d8", "#2f8f5b"], ["3%", "WRONG", T9.three, "#ffd9d2", "#c9343f"]] as const).map(([a, b, q, c, tc], i) => (
          <Icon key={b} x={1510} y={220 + i * 220} p={box(now, q)}><rect x={-135} y={-92} width={270} height={184} rx={24} fill={c} /><T x={0} y={14} t={a} size={88} c={tc} /><T x={0} y={66} t={b} size={38} c={PAL.navy} /></Icon>
        ))}
        <Konkoly x={GR.k} y={FEET} scale={1.75} facing={1} expression={now > T9.e18 ? "happy" : "neutral"} rightArm={16} />
        <Host now={now} x={GR.host} wow={now > T9.e18 && now < T9.wrong} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.across, T9.correct - 0.1, "ONE SQUARE = ONE QUESTION"], [T9.correct, T9.e18 - 0.1, "ANSWERED WITH EYES OR FACE", C_KEY], [T9.e18, T9.wrong - 0.1, "18%: CORRECT, WHILE ASLEEP", C_GOOD], [T9.wrong, T9.rest - 0.1, "ONLY 3%: CLEARLY WRONG", C_WARN], [T9.rest, D5.from - 0.15, "THE REST: UNCLEAR OR SILENT"]]} /></Screen>
    </>
  );
};

// ================================================================== F · SHELVES
const SF = { eth: 235, bd: { x: 860, y: 400, w: 820, h: 560 }, v: 1490, host: 1800 } as const;
const sfNeon = [pn("shelf-frame", SF.bd, NEO.orange)];
const SF_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.18, SF.bd.x + 60, 450]];
const Shelves: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = SF.bd;
  const k = ease(now, T9.used, T9.used + 0.9);
  const lift = Math.sin(k * Math.PI) * 60;
  const books = (bx: number, by: number, cs: readonly string[]) => cs.map((c, i) => <rect key={i} x={bx + i * 46} y={by - 128 - (i % 3) * 16} width={42} height={128 + (i % 3) * 16} rx={5} fill={c} {...O} strokeWidth={2.6} />);
  return (
    <>
      <SafeShot now={now} keys={SF_KEYS} worldW={1920} shot="sd-shelves">
        <Room w={1920} wall="#c8f0ee" floor="#c99ad8" />
        <NeonGroup props={sfNeon} />
        <Panel x={x} y={y} w={w} h={h} c="#f3d3a4" />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={x - w / 2 + 24} y={y - h / 2 + 24} width={w - 48} height={226} rx={8} fill="#a8703f" /><rect x={x - w / 2 + 24} y={y + 26} width={w - 48} height={226} rx={8} fill="#a8703f" />
            {books(x - 370, y - 30, ["#ff8a6b", "#5b9cf5", "#ffd23f", "#7ed0a7"])}{books(x + 188, y - 30, ["#c9a6ff", "#ff7f9f", "#5fc4c9", "#ff9f45"])}
            {books(x - 370, y + 252, ["#5fd08a", "#ffb35c", "#8fb8ff", "#ff8fa3"])}{books(x + 188, y + 252, ["#ffd23f", "#6aa8ff", "#e08a80", "#7ed0a7"])}
            <rect x={x - 150} y={y - h / 2 - 8} width={300} height={56} rx={12} fill="#ffffff" /><rect x={x - 150} y={y - 6} width={300} height={56} rx={12} fill="#ffffff" />
          </g>
          <T x={x} y={y - h / 2 + 34} t="FICTION" size={42} c="#c9343f" /><T x={x} y={y + 36} t="SCIENCE" size={42} c="#2f8f5b" />
          {now > T9.two - 0.2 && (
            <g transform={`translate(${x + lift * 0.4} ${lerp(y - 112, y + 172, k)}) rotate(${lift * 0.12}) scale(${Math.min(1.04, box(now, T9.two - 0.2))})`} {...O} strokeWidth={3}>
              <rect x={-150} y={-76} width={300} height={152} rx={10} fill="#6a4fd0" /><path d="M -132 -76 L -132 76" strokeWidth={5} />
              <T x={10} y={-18} t="TALKING WITH" size={34} c="#ffffff" /><T x={10} y={24} t="A DREAMER" size={34} c="#ffd23f" /><path d="M -60 50 L 80 50" stroke="#c9b6ff" strokeWidth={6} />
            </g>
          )}
        </L>
        <Ethan x={SF.eth} y={FEET} scale={CAST_S} facing={1} expression={k > 0.5 ? "shock" : "neutral"} rightArm={now > T9.two && k < 0.5 ? 20 : 16} />
        <Vol n={3} x={SF.v} y={FEET} scale={1.7} facing={-1} expression={k > 0.5 ? "happy" : "neutral"} leftArm={k > 0.5 ? 34 : 14} rightArm={8} />
        <Host now={now} x={SF.host} wow={k > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[D5.to, T9.two - 0.1, "ONLY 18 PERCENT?"], [T9.two, T9.used - 0.1, "A REAL TWO-WAY CONVERSATION", C_KEY], [T9.used, D6.from - 0.15, "IT USED TO BE SCIENCE FICTION", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · WISH
const WI = { eth: 245, fl: { x: 1390, y: 330, w: 680, h: 383 }, host: 1710 } as const;
const wiNeon = [frNeon("mars-s43", WI.fl, NEO.orange)];
const WI_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.6, 1.0, 960, 540], [D7.from, 1.2, WI.fl.x - 120, 430]];
const Wish: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={WI_KEYS} worldW={1920} shot="sd-wish">
      <Room w={1920} wall="#ffe0ef" floor="#9fc3ef" />
      <NeonGroup props={wiNeon} />
      <Fl now={now} n={43} f={WI.fl} />
      <Ethan x={WI.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T9.fly ? "happy" : "shock"} rightArm={now > T9.fly ? 28 : 16} />
      <Bubble x={656} y={165} t="Wait… if I become lucid,|what could I do?" p={box(now, T9.wait - 0.1)} tx={352} ty={310} size={38} />
      {([T9.fly, T9.mars, T9.talk] as const).map((q, i) => <Slot key={q} x={730} y={400 + i * 124} w={476} h={92} on={now < q + 0.25} />)}
      {([["FLY", T9.fly, "#a9e4ff"], ["VISIT MARS", T9.mars, "#ffb8a8"], ["CALL A SCIENTIST", T9.talk, "#c9f5d8"]] as const).map(([t, q, c], i) => (
        <Icon key={t} x={730} y={400 + i * 124} p={box(now, q)}><rect x={-240} y={-48} width={480} height={96} rx={20} fill={c} /><circle cx={-190} r={28} fill="#ffffff" /><path d="M -204 1 L -193 13 L -174 -12" fill="none" strokeWidth={7} stroke="#2f8f5b" /><T x={38} y={14} t={t} size={38} c={PAL.navy} /></Icon>
      ))}
      <Host now={now} x={WI.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T9.listens, T9.wait - 0.1, "ETHAN IS WIDE-EYED"], [T9.fly, D7.from - 0.15, "ETHAN'S LUCID TO-DO LIST", C_KEY]]} /></Screen>
  </>
);

// ================================================================== H · MIND
const MH_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.22, MIND.screen.x - 80, 430]];
/** heartbeat phase: calm, then racing from `heart` (integral of the rate, so the trace never jumps) */
const hb = (t: number) => (t < T9.heart ? t * 6 : T9.heart * 6 + (t - T9.heart) * 15);
const pulse = (t: number) => { const s = Math.sin(hb(t)); return (t < T9.heart ? 0.5 : 0.95) * (s > 0.75 ? (s - 0.75) * 4 : s < -0.9 ? (s + 0.9) * 4 : 0); };
const HeartMind: React.FC<Now> = ({ now }) => {
  const up = now > T9.wake + 0.3;
  const sec = Math.min(4, Math.max(0, Math.floor((now - T9.second) / 1.25) + 1));
  const b = now < T9.heart - 0.1 ? 0 : now < T9.tryn - 0.1 ? 1 : 2;
  return (
    <>
      <SafeShot now={now} keys={MH_KEYS} worldW={1920} shot="sd-heartmind">
        <MindBack>
          <rect x={-320} y={-200} width={640} height={74} rx={12} fill={up ? "#ff6b6b" : "#5b9cf5"} /><T x={0} y={-146} t={up ? "ETHAN: AWAKE" : "ETHAN: LUCID"} size={48} c="#ffffff" />
          <Trace now={now} x={-290} y={-14} w={580} a={76} c={now > T9.heart ? "#ff8a8a" : "#7cf2c3"} f={pulse} span={4} sw={6} />
          <T x={-270} y={150} t="HEART RATE" size={36} c="#ffffff" anchor="start" />
          <rect x={90} y={88} width={196} height={86} rx={16} fill="#ffd23f" {...O} strokeWidth={2.8} /><T x={188} y={149} t={up ? "4 SEC" : `${sec} SEC`} size={48} c={PAL.navy} />
        </MindBack>
        <PinkBrain mood="neutral" ra={36} la={20} />
        <Bubble x={450} y={185} t={["Statistically? You'll get|so excited that…", "…your heart races and|you're up in 4 seconds.", "Try not to celebrate|too hard."][b]} p={b === 0 ? box(now, T9.stat - 0.1, T9.heart - 0.45) : b === 1 ? box(now, T9.heart - 0.1, T9.tryn - 0.45) : box(now, T9.tryn - 0.1)} tx={480} ty={350} size={40} />
        <Host now={now} x={MIND.hostX + 20} wow={up} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.heart, T9.tryn - 0.1, "TOO MUCH JOY = GOOD MORNING", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== I · SURVEY
const SU = { v: 215, bd: { x: 860, y: 400, w: 900, h: 500 }, host: 1755 } as const;
const suNeon = [pn("survey-board", SU.bd, NEO.gold)];
const SU_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.65, 1.0, 960, 540], [D9.from, 1.18, SU.bd.x + 60, 450]];
const Survey: React.FC<Now> = ({ now }) => {
  const { x, y } = SU.bd;
  return (
    <>
      <SafeShot now={now} keys={SU_KEYS} worldW={1920} shot="sd-survey">
        <Room w={1920} wall="#e9dcff" floor="#a5d3a0" />
        <NeonGroup props={suNeon} />
        <Panel {...SU.bd} />
        <L kind="props">
          <T x={x} y={y - 180} t="WHO HAS LUCID DREAMS?" size={50} c={PAL.navy} />
          {Array.from({ length: 20 }, (_, i) => {
            const c = i % 10;
            const r = Math.floor(i / 10);
            const one = c < 5 && now > T9.half + 0.15 + c * 0.1;
            const mon = c < 2 && now > T9.fewer + 0.2 + c * 0.12;
            return <g key={i} transform={`translate(${x - 387 + c * 86} ${y - 72 + r * 148})`}><Bust tile={mon ? "#ffd23f" : one ? "#c9b6ff" : "#eceff6"} shirt={SHIRTS[(c * 3 + r) % 7]} smile={one || mon} /></g>;
          })}
          <T x={x} y={y + 202} t="picture only: surveys, rounded" size={28} c="#8b93a7" hand />
        </L>
        {([T9.half, T9.fewer] as const).map((q, i) => <Slot key={q} x={1530} y={230 + i * 200} w={332} h={148} on={now < q + 0.25} s={80} />)}
        {([["ABOUT HALF", "AT LEAST ONCE", T9.half, "#c9b6ff"], ["UNDER 1 IN 4", "ONCE A MONTH", T9.fewer, "#ffd23f"]] as const).map(([a, b, q, c], i) => (
          <Icon key={a} x={1530} y={230 + i * 200} p={box(now, q)}><rect x={-168} y={-76} width={336} height={152} rx={22} fill={c} /><T x={0} y={-12} t={a} size={38} c={PAL.navy} /><T x={0} y={42} t={b} size={33} c={PAL.navy} /></Icon>
        ))}
        <Vol n={4} x={SU.v} y={FEET} scale={1.75} facing={1} expression={now > T9.fewer ? "worried" : "happy"} rightArm={16} />
        <Host now={now} x={SU.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.surveys, T9.half - 0.1, "WHAT SURVEYS SUGGEST"], [T9.half, T9.fewer - 0.1, "AT LEAST ONCE: ABOUT HALF", C_KEY], [T9.fewer, D9.from - 0.15, "EVEN MONTHLY: RARE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== J · BALANCE
const BA = { eth: 325, dial: { x: 774, y: 500, r: 214 }, fl: { x: 1410, y: 320, w: 640, h: 360 }, host: 1710 } as const;
const baNeon = [frNeon("rope-s44", BA.fl, NEO.blue)];
const BA_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [ACT9_END, 1.0, 960, 540]];
const arc = (r: number, a0: number, a1: number) => { const p = (a: number) => `${(Math.cos((a * Math.PI) / 180) * r).toFixed(1)} ${(-Math.sin((a * Math.PI) / 180) * r).toFixed(1)}`; return `M 0 0 L ${p(a0)} A ${r} ${r} 0 0 1 ${p(a1)} Z`; };
export const Balance: React.FC<Now> = ({ now }) => {
  const { x, y, r } = BA.dial;
  const l = ease(now, T9.lose, T9.l3 + 0.2) * (1 - ease(now, T9.exc - 0.3, T9.exc + 0.2));
  const e = ease(now, T9.exc + 0.1, T9.wakeUp + 0.2);
  const ang = 90 + 62 * l - 62 * e + 6 * Math.sin(now * 2.6) * (1 - l) * (1 - e);
  const tilt = (90 - ang) * 0.09;
  return (
    <>
      <SafeShot now={now} keys={BA_KEYS} worldW={1920} shot="sd-balance">
        <Room w={1920} wall="#ffe9b0" floor="#96a6ea" />
        <NeonGroup props={baNeon} />
        <L kind="props">
          <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
            <path d={`M ${-r - 26} 26 A ${r + 26} ${r + 26} 0 0 1 ${r + 26} 26 Z`} fill="#ffffff" />
            <path d={arc(r, 180, 122)} fill="#ff9d9d" /><path d={arc(r, 122, 58)} fill="#8fd4ff" /><path d={arc(r, 58, 0)} fill="#ffc46b" />
            <T x={0} y={-146} t="LUCID" size={42} c={PAL.navy} />
            <path d={`M 0 0 L ${Math.cos((ang * Math.PI) / 180) * (r - 88)} ${-Math.sin((ang * Math.PI) / 180) * (r - 88)}`} strokeWidth={17} /><circle r={24} fill="#2b2f4a" />
          </g>
        </L>
        {([["LOSE FOCUS", "BACK TO LEVEL 3", -168, T9.lose, "#ffb8b8"], ["TOO EXCITED", "WIDE AWAKE", 168, T9.exc, "#ffd9a0"]] as const).map(([a, b, dx, q, c]) => (
          <Icon key={a} x={x + dx} y={y + 250} p={box(now, q)}><rect x={-158} y={-62} width={316} height={124} rx={20} fill={c} /><T x={0} y={-8} t={a} size={36} c={PAL.navy} /><T x={0} y={38} t={b} size={30} c={PAL.navy} /></Icon>
        ))}
        <g transform={`rotate(${tilt} ${BA.eth} ${FEET})`}><Ethan x={BA.eth} y={FEET} scale={CAST_S} facing={1} expression={e > 0.5 ? "shock" : l > 0.5 ? "worried" : "neutral"} rightArm={38} leftArm={38} /></g>
        <Fl now={now} n={44} f={BA.fl} />
        <Host now={now} x={BA.host} wow={e > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.stay, T9.lose - 0.1, "STAYING LUCID IS A BALANCING ACT", C_KEY], [T9.lose, T9.exc - 0.1, "TOO DREAMY: YOU BELIEVE IT AGAIN", C_WARN], [T9.exc, ACT9_END - 0.05, "TOO THRILLED: YOU WAKE UP", C_WARN]]} /></Screen>
    </>
  );
};
export const BALANCE_GATE = gr(BA_KEYS, ACT9_END, BA.fl);

// ------------------------------------------------------------------ scene list
export const ACT9_SCENES = [
  crossScene("sd-dive-needle", D0.from, D0.to, { outer: Needle, inner: LaBerge, portal: NEEDLE_GATE, flash: null }),
  mkScene("sd-laberge", D0.to, D1.from, LaBerge),
  crossScene("sd-dive-laberge", D1.from, D1.to, { outer: LaBerge, inner: Scan, portal: gr(LA_KEYS, D1.from, LA.bd), flash: null }),
  mkScene("sd-scan", D1.to, D2.from, Scan),
  crossScene("sd-dive-scan", D2.from, D2.to, { outer: Scan, inner: FourLabs, portal: gr(SC_KEYS, D2.from, SC.b), flash: null }),
  mkScene("sd-fourlabs", D2.to, D3.from, FourLabs),
  crossScene("sd-dive-fourlabs", D3.from, D3.to, { outer: FourLabs, inner: Ask, portal: gr(F4_KEYS, D3.from, FL4.bd), flash: null }),
  mkScene("sd-ask", D3.to, D4.from, Ask),
  crossScene("sd-dive-ask", D4.from, D4.to, { outer: Ask, inner: Grid, portal: gr(AS_KEYS, D4.from, AS.fl), flash: null }),
  mkScene("sd-grid", D4.to, D5.from, Grid),
  crossScene("sd-dive-grid", D5.from, D5.to, { outer: Grid, inner: Shelves, portal: gr(GR_KEYS, D5.from, GR.bd), flash: null }),
  mkScene("sd-shelves", D5.to, D6.from, Shelves),
  crossScene("sd-dive-shelves", D6.from, D6.to, { outer: Shelves, inner: Wish, portal: gr(SF_KEYS, D6.from, SF.bd), flash: null }),
  mkScene("sd-wish", D6.to, D7.from, Wish),
  crossScene("sd-dive-mars", D7.from, D7.to, { outer: Wish, inner: HeartMind, portal: gr(WI_KEYS, D7.from, WI.fl), flash: null }),
  mkScene("sd-heartmind", D7.to, D8.from, HeartMind),
  crossScene("sd-dive-heartmind", D8.from, D8.to, { outer: HeartMind, inner: Survey, portal: gr(MH_KEYS, D8.from, MIND.screen), flash: null }),
  mkScene("sd-survey", D8.to, D9.from, Survey),
  crossScene("sd-dive-survey", D9.from, D9.to, { outer: Survey, inner: Balance, portal: gr(SU_KEYS, D9.from, SU.bd), flash: null }),
  mkScene("sd-balance", D9.to, ACT9_END, Balance),
];

export const ACT9_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T9.laberge, "pop"), cue(T9.repl, "swipe", 0.5), cue(T9.exp, "swipe", 0.5), cue(T9.pubs, "swipe", 0.5), cue(T9.conv, "click"), cue(T9.real - 0.1, "ding", 0.45), cue(D1.from, "whoosh"),
  cue(T9.y2012 + 0.5, "pop-small"), cue(T9.scan, "camera-shutter", 0.4), cue(T9.during, "click"), cue(T9.dl, "pop"), cue(T9.quiet, "power-down", 0.35), cue(T9.active, "neuron-zap", 0.5), cue(T9.active + 0.5, "ding", 0.4), cue(T9.rem, "pop-small"), cue(D2.from, "whoosh"),
  cue(T9.y2021, "click"), cue(T9.konk, "pop"), cue(T9.four, "pop-small"), cue(T9.out, "swipe", 0.5), cue(T9.inn, "notification", 0.45), cue(D3.from, "whoosh"),
  cue(T9.math, "click"), cue(T9.audio - 0.1, "pop"), cue(T9.light - 0.1, "pop"), cue(T9.taps - 0.1, "pop"), cue(T9.taps + 0.7, "knock", 0.3), cue(D4.from, "whoosh"),
  cue(T9.across + 0.8, "pop-small"), cue(T9.eyes, "click"), cue(T9.e18, "ding", 0.45), cue(T9.e18 + 0.4, "marker", 0.35), cue(T9.wrong, "click"), cue(T9.three, "pop"), cue(T9.rest + 0.5, "pop-small"), cue(T9.silent, "pop-small"), cue(D5.from, "whoosh"),
  cue(T9.modest, "click"), cue(T9.two - 0.2, "pop"), cue(T9.used, "swipe", 0.5), cue(T9.used + 0.85, "knock", 0.45), cue(T9.fic + 0.5, "sparkle-twinkle", 0.4), cue(D6.from, "whoosh"),
  cue(T9.wait - 0.1, "pop"), cue(T9.fly, "whoosh-soft"), cue(T9.mars, "pop"), cue(T9.talk, "pop"), cue(D7.from, "whoosh"),
  cue(T9.stat - 0.1, "pop"), cue(T9.second, "clock-tick", 0.5), cue(T9.heart - 0.1, "pop-small"), cue(T9.heart + 0.3, "heartbeat", 0.35), cue(T9.wake + 0.3, "deskbell", 0.35), cue(T9.tryn - 0.1, "pop"), cue(D8.from, "whoosh"),
  cue(T9.surveys + 0.4, "click"), cue(T9.half, "pop"), cue(T9.once, "click"), cue(T9.fewer, "pop"), cue(T9.month, "ding", 0.35), cue(D9.from, "whoosh"),
  cue(T9.bal, "squeak", 0.3), cue(T9.lose, "pop"), cue(T9.l3, "whoosh-soft"), cue(T9.exc, "pop"), cue(T9.wakeUp, "deskbell", 0.35),
];
