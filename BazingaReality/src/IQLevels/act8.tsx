// Story 18.2 · ACT 8 = PART 8 ("Consider the twentieth-century mathematician…" → "…attorney for its own blind spots.") — the extreme edge,
// and why a faster brain is not a fairer one.
//  A  THE STUDY — John von Neumann, real photo; no real IQ score found → through his photo →
//  B  THE PRINCETON JOKE — a demigod studying humans → through the "perfect copy" card →
//  C  THE LEGENDS — eight-digit division at six, a page at a glance (Flow s39) → through the still →
//  D  THE RACE — him against his own computer (real photo) → through the scoreboard →
//  E  SOLITUDE — the rock in the sea (Flow s40), empty chairs → through the still →
//  F  THREE PILLARS — 40, 100, 160: the same gap twice → through the 160 plate →
//  G  FINDING A PEER — one gold dot → through the screen →
//  H  THE PODIUM — top of the scale, still human; no vaccine against bias → through the germ card →
//  J  YALE — Dan Kahan (real photo), identity-protective cognition → through the board →
//  K  TWO TEAMS — data that threatens a side (Flow s41) → through the still →
//  L  THE BALANCE — mixed results, keep the warning → through the card →
//  M  THE COURTROOM — the brain as its own defense attorney (Flow s42). Part 9 opens with the dive through that still.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { HALL_GATE, HALL_KEYS, HALL_OUT, HallI } from "./act7";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, O, PAL, Toon, Vol } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { ease, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { STUDY, Study } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 885.2;
export const T8 = {
  who: at("John von Neumann", A), comp: at("modern computing", A), game: at("game theory", A), quant: at("quantum mechanics", A), score: at("We could not find", 895), extreme: at("as an extreme mind", 898), number: at("not as a number", 900), numberEnd: endOf("not as a number", 900),
  joke: at("The joke around Princeton", 901), wasnt: at("wasnt human at all", 901), demi: at("just a demigod", 906), studied: at("studied humans", 906), imitate: at("imitate them", 909), perfEnd: endOf("imitate them perfectly", 909),
  legend: at("The legends say", 911), divide: at("divide two", 911), head: at("in his head", 911), six: at("age of six", 911), phone: at("and memorize", 915), glance: at("at a glance", 915), glanceEnd: endOf("at a glance", 915),
  race: at("They say he once raced", 920), computer: at("electronic computer", 920), first: at("and finished first", 922), firstEnd: endOf("and finished first", 922),
  edge: at("Living at that extreme edge", 926), solitude: at("structural solitude", 926), solEnd: endOf("solitude of thought", 926),
  gap: at("The gap between", 932), g160: at("one hundred sixty", 932), g100: at("the average of", 932), sixty: at("is sixty points", 936), same: at("the exact same", 938), avg: at("an average score", 938), forty: at("a score of forty", 938), fortyEnd: endOf("a score of forty", 938),
  peers: at("Finding peers", 944), short: at("conversational shorthand", 944), rare: at("extraordinarily rare", 948), rareEnd: endOf("extraordinarily rare", 948),
  humbling: at("the most humbling", 951), top: at("even at the very top", 955), stubborn: at("still deeply", 958), human: at("stubbornly human", 958), immun: at("High IQ does not", 961.8), bias: at("against bias", 962), biasEnd: endOf("against bias", 962),
  yale: at("Yale Law professor", 965), numbers: at("very good with numbers", 965), pointed: at("and pointed to", 971), cog: at("identity protective cognition", 971), cogEnd: endOf("identity protective cognition", 971),
  shown: at("were shown data", 975), threat: at("that threatened", 975), tribal: at("tribal identity", 975), object: at("more objective", 980), instead: at("Instead", 983), reason: at("their reasoning power", 984), defend: at("to defend", 984), believeEnd: endOf("wanted to believe", 984),
  later: at("Later studies", 988), mixed: at("mixed results", 988), size: at("so the size", 988), argued: at("still argued over", 988), warning: at("But the warning", 994), keepEnd: endOf("worth keeping", 994),
  faster: at("A faster brain", 996), fairer: at("a fairer brain", 996), sometimes: at("sometimes it is just", 1000), attorney: at("defense attorney", 1000), blind: at("blind spots", 1000), blindEnd: endOf("blind spots", 1000),
};
/** Part 9 opens with the dive through the courtroom still. */
export const COURT_OUT = { from: T8.blindEnd + 0.03, to: T8.blindEnd + 0.63 };
export const ACT8_END = COURT_OUT.from;

export const D = (e: number, d = 0.6) => ({ from: e + 0.02, to: e + 0.02 + d });
const DA = D(T8.numberEnd), DB = D(T8.perfEnd), DC = D(T8.glanceEnd), DD = D(T8.firstEnd, 0.7), DE = D(T8.solEnd), DF = D(T8.fortyEnd), DG = D(T8.rareEnd), DH = D(T8.biasEnd), DJ = D(T8.cogEnd), DK = D(T8.believeEnd), DL = D(T8.keepEnd);

export const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = 2.8 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
export const mid = (b: Fr): Fr => ({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h });
export const bNeon = (id: string, b: Fr, c: string) => rectProp(id, b.x - 18, b.y - 18, b.w + 36, b.h + 36, 26, c);
export const phNeon = (id: string, f: Fr, c: string) => rectProp(id, f.x - f.w / 2 - 34, f.y - f.h / 2 - 34, f.w + 68, f.h + 108, 22, c);
export const page = (now: number, a: number, b = 1e9) => ease(now, a - 0.15, a + 0.05) * (1 - ease(now, b - 0.35, b - 0.18));
export const Card: React.FC<{ readonly b: Fr; readonly fill?: string }> = ({ b, fill = "#ffffff" }) => <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={18} fill={fill} />;
export const Legs: React.FC<{ readonly b: Fr }> = ({ b }) => <path d={`M ${b.x + 110} ${b.y + b.h + 20} L ${b.x + 84} ${FEET - 4} M ${b.x + b.w - 110} ${b.y + b.h + 20} L ${b.x + b.w - 84} ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />;
export const hold = (from: number, out: number, k: CamKey, back = 0.6): readonly CamKey[] => [[from, 1.0, 960, 540], [out - back, 1.0, 960, 540], k];
const SHIELD = "M 0 -62 Q 30 -44 58 -44 Q 62 34 0 72 Q -62 34 -58 -44 Q -30 -44 0 -62 Z";
const Germ: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly now: number; readonly c?: string }> = ({ x, y, r, now, c = "#a6e36b" }) => (
  <g transform={`translate(${x} ${y}) rotate(${6 * Math.sin(now * 3 + x)})`}>
    {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i} transform={`rotate(${i * 45})`}><path d={`M 0 ${-r} L 0 ${-r * 1.32}`} strokeWidth={r * 0.13} /><circle cy={-r * 1.4} r={r * 0.13} fill={c} /></g>)}
    <circle r={r} fill={c} /><circle cx={-r * 0.34} cy={-r * 0.14} r={r * 0.12} fill={PAL.ink} stroke="none" /><circle cx={r * 0.34} cy={-r * 0.14} r={r * 0.12} fill={PAL.ink} stroke="none" /><path d={`M ${-r * 0.42} ${r * 0.24} Q 0 ${r * 0.74} ${r * 0.42} ${r * 0.24}`} fill="none" strokeWidth={r * 0.1} />
  </g>
);

// ================================================================== A · THE STUDY
const stGate = STUDY.photo;
const ST_OUT: CamKey = [DA.from, 1.5, stGate.x + 60, stGate.y + 20];
const StudyA: React.FC<Now> = ({ now }) => {
  const rows: readonly (readonly [string, number, string, React.ReactNode])[] = [
    ["MODERN COMPUTING", T8.comp, "#d5e6ff", <g key="c"><rect x={-30} y={-28} width={60} height={42} rx={6} fill="#4a5377" /><path d="M -14 26 L 14 26 M 0 14 L 0 26" strokeWidth={6} /><path d="M -18 -12 L -8 -5 L -18 2" fill="none" stroke="#8edb9a" strokeWidth={5} /></g>],
    ["GAME THEORY", T8.game, "#ffe3a8", <g key="g"><rect x={-28} y={-28} width={56} height={56} rx={11} fill="#ffffff" />{[[-13, -13], [13, 13], [0, 0], [13, -13], [-13, 13]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={5.5} fill={PAL.ink} stroke="none" />)}</g>],
    ["QUANTUM MECHANICS", T8.quant, "#e2d5ff", <g key="q">{[0, 60, 120].map((r) => <ellipse key={r} rx={34} ry={12} fill="none" strokeWidth={4} transform={`rotate(${r + now * 24})`} />)}<circle r={8} fill="#ff7f6e" /></g>],
  ];
  const out = 1 - ease(now, T8.score - 0.35, T8.score - 0.15);
  const p2 = box(now, T8.score - 0.2, T8.extreme - 0.35);
  const p3 = box(now, T8.extreme);
  const no = ease(now, T8.number, T8.number + 0.2);
  return (
    <>
      <SafeShot now={now} keys={hold(HALL_OUT.to, DA.from, ST_OUT)} worldW={1920} shot="iq-study">
        <Study now={now} />
        <Icon x={858} y={272} p={box(now, HALL_OUT.to - 0.1, T8.comp - 0.4)}><rect x={-262} y={-140} width={524} height={280} rx={26} fill="#ffffff" /><T x={0} y={-52} t="MATHEMATICIAN" size={52} c={PAL.navy} />{["+", "÷", "=", "%"].map((q, i) => <g key={q} transform={`translate(${-162 + i * 108} 48)`}><circle r={44} fill={["#d5e6ff", "#ffe3a8", "#d8f5e6", "#ffd0dc"][i]} /><T x={0} y={22} t={q} size={60} c={PAL.navy} /></g>)}</Icon>
        {rows.map(([t, a, c, ic], i) => <Icon key={t} x={858} y={158 + i * 118} p={pop(now, a) * out}><rect x={-268} y={-50} width={536} height={100} rx={20} fill={c} /><g transform="translate(-214 0)">{ic}</g><T x={34} y={14} t={t} size={38} c={PAL.navy} /></Icon>)}
        <Icon x={858} y={272} p={p2}><rect x={-262} y={-140} width={524} height={280} rx={26} fill="#ffffff" /><T x={0} y={-62} t="REAL IQ SCORE" size={46} c={PAL.navy} /><rect x={-190} y={-26} width={380} height={128} rx={16} fill="#f1f3fa" strokeDasharray="15 11" /><T x={0} y={58} t="NOT FOUND" size={54} c="#d8342c" /></Icon>
        <Icon x={858} y={272} p={p3}><rect x={-262} y={-140} width={524} height={280} rx={26} fill="#fff2a8" /><T x={0} y={-46} t="AN EXTREME" size={62} c={PAL.navy} /><T x={0} y={24} t="MIND" size={62} c={PAL.navy} /><T x={0} y={100} t="NOT A NUMBER" size={46} c="#d8342c" o={no} /></Icon>
        <Ethan x={1730} y={FEET} scale={CAST_S} facing={-1} expression={now > T8.score ? "neutral" : now > T8.comp ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={590} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.who, T8.comp - 0.1, "A TWENTIETH-CENTURY GIANT", C_KEY], [T8.comp, T8.quant - 0.1, "RIGHT: HIS COMPUTER'S ENGINEER", undefined], [T8.quant + 0.2, T8.score - 0.1, "ONE PERSON, THREE FIELDS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE PRINCETON JOKE
const OL = { board: { x: 84, y: 92, w: 500, h: 500 }, demi: 800, human: 1236, card: { x: 1510, y: 92, w: 310, h: 350 } } as const;
const olNeon = [bNeon("ol-board", OL.board, NEO.purple), bNeon("ol-card", OL.card, NEO.gold)];
const olGate = mid(OL.card);
const OL_OUT: CamKey = [DB.from, 1.4, olGate.x, olGate.y];
const Puff: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M -120 30 Q -160 -20 -100 -40 Q -80 -92 -20 -72 Q 26 -112 70 -66 Q 132 -66 128 -14 Q 158 30 110 30 Z" fill="#ffffff" stroke="none" />;
const OlympusB: React.FC<Now> = ({ now }) => {
  const lines = ["SAY HELLO", "DRINK COFFEE", "HATE MONDAYS"];
  const copy = now > T8.imitate - 0.1;
  const wave = 150 + 10 * Math.sin(now * 7);
  const kx = olGate.x;
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, OL_OUT)} worldW={1920} shot="iq-olympus">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1300} fill="#bfe4ff" />
          <Glow x={1020} y={360} r={620} o={0.9} c="#fff3c4" />
          {[[1016, 130, 0.72], [1524, 620, 0.55]].map(([x, y, s], i) => <Puff key={x} x={x + 14 * Math.sin(now * 0.4 + i)} y={y} s={s} />)}
          <path d={`M -100 ${FEET - 14} Q 60 ${FEET - 44} 240 ${FEET - 14} T 600 ${FEET - 14} T 960 ${FEET - 14} T 1320 ${FEET - 14} T 1680 ${FEET - 14} T 2040 ${FEET - 14} L 2040 1200 L -100 1200 Z`} fill="#f4f9ff" {...O} strokeWidth={2.4} />
        </L>
        <NeonGroup props={olNeon} />
        <P>
          <Card b={OL.board} fill="#fffaf0" /><T x={334} y={164} t="HOW TO BE HUMAN" size={46} c={PAL.navy} />
          <path d="M 120 190 L 548 190" strokeWidth={5} />
          {lines.map((t, i) => { const a = T8.demi + 0.3 + i * 0.75; return <g key={t}><rect x={124} y={228 + i * 112} width={58} height={58} rx={10} fill="#ffffff" />{now > a + 0.35 && <path d={`M 136 ${258 + i * 112} l 14 16 l 28 -36`} fill="none" strokeWidth={10} stroke="#2f9e5b" />}<T x={208} y={272 + i * 112} t={t} size={41} c={PAL.navy} anchor="start" o={0.35 + 0.65 * ease(now, a, a + 0.2)} /></g>; })}
          <Legs b={OL.board} />
          {/* a short column with a cup on it */}
          <rect x={968} y={748} width={102} height={24} rx={6} fill="#ffffff" /><rect x={980} y={772} width={78} height={112} fill="#f0f3fb" />{[996, 1019, 1042].map((x) => <path key={x} d={`M ${x} 778 L ${x} 880`} strokeWidth={3} />)}<rect x={964} y={882} width={110} height={24} rx={6} fill="#ffffff" />
          <path d="M 996 706 L 1040 706 L 1035 748 L 1001 748 Z" fill="#ff8a5c" /><path d="M 1040 716 q 20 4 -3 22" fill="none" strokeWidth={6} />
          <Card b={OL.card} fill={copy ? "#d8f5e6" : "#ffffff"} />
          <g transform={`translate(${kx} 224)`}><circle r={76} fill="#ffffff" strokeWidth={4} /><circle cx={-26} cy={-10} r={8} fill={PAL.ink} stroke="none" /><circle cx={26} cy={-10} r={8} fill={PAL.ink} stroke="none" /><path d={copy ? "M -32 22 Q 0 54 32 22" : "M -26 30 L 26 30"} fill="none" strokeWidth={7} /></g>
          <T x={kx} y={362} t={copy ? "PERFECT" : "HUMAN"} size={48} c={copy ? "#2f8f5b" : PAL.navy} /><T x={kx} y={414} t={copy ? "COPY" : "AT ALL?"} size={48} c={copy ? "#2f8f5b" : "#d8342c"} />
        </P>
        <Toon x={OL.demi} y={FEET} scale={CAST_S} body="tunic" color="#fffdf4" hair="curly" hairColor="#d9a93a" beard beardStyle="full" headShape="oval" shoes="#c98b3c" facing={now > T8.studied + 0.6 ? 1 : -1} expression={copy ? "happy" : "neutral"} leftArm={14} rightArm={copy ? wave : 14 + 3 * Math.sin(now * 1.6)} />
        <Vol n={4} x={OL.human} y={FEET} scale={CAST_S} facing={-1} expression={copy ? "happy" : "neutral"} leftArm={13} rightArm={now > T8.studied ? wave : 13} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.joke, T8.demi - 0.1, "A JOKE AROUND PRINCETON", C_KEY], [T8.demi, T8.imitate - 0.1, "JUST A DEMIGOD, TAKING NOTES", undefined], [T8.imitate, DB.from - 0.4, "SPOT THE DIFFERENCE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE LEGENDS
const LG = { board: { x: 84, y: 92, w: 600, h: 440 }, kid: 830, flow: { x: 1330, y: 280, w: 660, h: 371 } } as const;
const lgNeon = [bNeon("lg-board", LG.board, NEO.green), frNeon("lg-flow", LG.flow, NEO.orange)];
const LG_OUT: CamKey = [DC.from, 1.35, LG.flow.x, LG.flow.y];
const LegendC: React.FC<Now> = ({ now }) => {
  const type = (t: string, a: number, d: number) => t.slice(0, Math.round(t.length * ease(now, a, a + d)));
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, LG_OUT)} worldW={1920} shot="iq-legend">
        <Room w={1920} wall="#ffe9cf" floor="#c9946a" />
        <L kind="bg"><Glow x={LG.kid} y={680} r={340} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={lgNeon} />
        <Fl now={now} n={39} f={LG.flow} />
        <P>
          <rect x={LG.board.x} y={LG.board.y} width={LG.board.w} height={LG.board.h} rx={16} fill="#2f5d50" strokeWidth={9} stroke="#8a5a35" />
          <Legs b={LG.board} />
          <T x={384} y={160} t="THE LEGEND SAYS" size={42} c="#ffd75e" />
          <T x={384} y={262} t={type("73,915,286", T8.legend + 0.5, 0.7)} size={68} c="#fdf6e3" /><T x={384} y={346} t={type("÷ 18,240,637", T8.divide, 0.8)} size={68} c="#fdf6e3" />
          <path d="M 156 378 L 612 378" stroke="#fdf6e3" strokeWidth={6} opacity={ease(now, T8.head - 0.3, T8.head - 0.1)} />
          <T x={384} y={468} t={now > T8.head ? "= 4.0522..." : "= ?"} size={68} c="#8edb9a" />
          {/* phone book on a low table */}
          <rect x={1080} y={752} width={500} height={28} rx={9} fill="#e0a468" /><path d={`M 1124 780 L 1124 ${FEET - 4} M 1536 780 L 1536 ${FEET - 4}`} strokeWidth={20} stroke="#a86f42" />
          <path d="M 1330 742 Q 1250 706 1150 726 L 1150 750 L 1510 750 L 1510 726 Q 1410 706 1330 742 Z" fill="#fff2a8" /><path d="M 1330 742 L 1330 750" />
          {now > T8.phone - 0.1 && (() => { const k = (now * 2.2) % 1; return <path d={`M 1330 740 Q ${1330 + 90 * Math.cos(Math.PI * k)} ${700 - 60 * Math.sin(Math.PI * k)} ${1330 + 176 * Math.cos(Math.PI * k)} ${726 - 96 * Math.sin(Math.PI * k)}`} fill="none" strokeWidth={17} />; })()}{now > T8.phone - 0.1 && (() => { const k = (now * 2.2) % 1; return <path d={`M 1330 740 Q ${1330 + 90 * Math.cos(Math.PI * k)} ${700 - 60 * Math.sin(Math.PI * k)} ${1330 + 176 * Math.cos(Math.PI * k)} ${726 - 96 * Math.sin(Math.PI * k)}`} fill="none" strokeWidth={12} stroke="#fff8d0" />; })()}
          <rect x={1190} y={796} width={280} height={60} rx={12} fill="#fffaf0" /><T x={1330} y={838} t="PHONE BOOK" size={36} c={PAL.navy} />
        </P>
        <Toon x={LG.kid} y={FEET} scale={1.12} body="shirt" color="#6aa8ff" trousers="#5b4636" hair="short" hairColor="#5a3a22" headShape="round" facing={now > T8.phone ? 1 : -1} expression="happy" leftArm={14} rightArm={14 + 3 * Math.sin(now * 2)} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.legend, T8.head - 0.1, "TWO EIGHT-DIGIT NUMBERS", undefined], [T8.head, T8.phone - 0.1, "IN HIS HEAD, AT SIX", C_GOOD], [T8.phone, DC.from - 0.4, "WHOLE PAGES AT A GLANCE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE RACE
const RC = { photo: { x: 336, y: 270, w: 480, h: 285 }, board: { x: 682, y: 92, w: 556, h: 440 }, ethan: 1446 } as const;
const rcNeon = [phNeon("rc-photo", RC.photo, NEO.cyan), bNeon("rc-board", RC.board, NEO.pink)];
const rcGate = mid(RC.board);
const RC_OUT: CamKey = [DD.from, 1.35, rcGate.x, rcGate.y];
const RaceD: React.FC<Now> = ({ now }) => {
  const won = now > T8.first + 0.35;
  const k1 = ease(now, T8.race + 0.6, T8.first + 0.35);
  const k2 = 0.72 * ease(now, T8.race + 0.6, T8.firstEnd + 0.4);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, RC_OUT)} worldW={1920} shot="iq-race">
        <Room w={1920} wall="#d9ecff" floor="#e3b0c4" />
        <L kind="bg"><Glow x={RC.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={rcNeon} />
        <Framed item={ARCHIVE.vonNeumannOppenheimer} {...RC.photo} p={1} t={0} label="VON NEUMANN (RIGHT)" />
        <P>
          <Card b={RC.board} /><T x={960} y={160} t="THE TEST PROBLEM" size={44} c={PAL.navy} />
          {([["HIM", 214, k1, "#4fc07f"], ["HIS COMPUTER", 356, k2, "#ff8a5c"]] as const).map(([t, y, k, c]) => <g key={t}><T x={722} y={y + 26} t={t} size={36} c={PAL.navy} anchor="start" /><rect x={722} y={y + 46} width={476} height={50} rx={25} fill="#eef1f9" /><rect x={722} y={y + 46} width={Math.max(50, 476 * k)} height={50} rx={25} fill={c} /></g>)}
          <T x={960} y={502} t={won ? "HE FINISHED FIRST" : "GO!"} size={42} c={won ? "#2f8f5b" : "#b8720a"} />
          {/* the machine */}
          <rect x={742} y={612} width={436} height={290} rx={12} fill="#6b7699" /><rect x={766} y={636} width={388} height={112} rx={8} fill="#2b3350" />
          {Array.from({ length: 21 }, (_, i) => <circle key={i} cx={796 + (i % 7) * 55} cy={662 + Math.floor(i / 7) * 30} r={9} fill={Math.sin(now * 9 + i * 2.7) > 0 ? "#ffd23f" : "#55608a"} strokeWidth={1.6} />)}
          {[830, 960, 1090].map((x) => <g key={x} transform={`translate(${x} 826) rotate(${now * 220})`}><circle r={46} fill="#dfe5f5" /><circle r={12} fill="#6b7699" />{[0, 120, 240].map((r) => <circle key={r} cx={28 * Math.cos((r * Math.PI) / 180)} cy={28 * Math.sin((r * Math.PI) / 180)} r={8} fill="#6b7699" />)}</g>)}
          {/* a paper pile on a small table under the photo */}
          <rect x={150} y={748} width={372} height={26} rx={9} fill="#c98b5c" /><path d={`M 190 774 L 190 ${FEET - 4} M 482 774 L 482 ${FEET - 4}`} strokeWidth={19} stroke="#8a5a35" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={246 + (i % 2) * 8} y={732 - i * 16} width={180} height={16} rx={2} fill={i % 2 ? "#fff6dc" : "#ffffff"} />)}
          <g transform="translate(452 746) rotate(18)"><rect x={-6} y={-84} width={12} height={66} fill="#ffd23f" /><path d="M -6 -18 L 6 -18 L 0 0 Z" fill="#fff6dc" /></g>
        </P>
        <Ethan x={RC.ethan} y={FEET} scale={CAST_S} facing={-1} expression={won ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} wow={won} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.race, T8.first - 0.1, "HUMAN VS MACHINE", C_KEY], [T8.first, DD.from - 0.4, "OR SO THE STORY GOES", undefined]]} /></Screen>
    </>
  );
};

// ================================================================== E · SOLITUDE
const SO = { flow: { x: 640, y: 342, w: 900, h: 506 }, ethan: 1376 } as const;
const soNeon = [frNeon("so-flow", SO.flow, NEO.blue)];
const SO_OUT: CamKey = [DE.from, 1.3, SO.flow.x, SO.flow.y];
const SolitudeE: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={hold(DD.to, DE.from, SO_OUT)} worldW={1920} shot="iq-solitude">
      <Room w={1920} wall="#dcd9fb" floor="#8fb7d9" />
      <L kind="bg"><Glow x={SO.ethan} y={460} r={440} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={soNeon} />
      <Fl now={now} n={40} f={SO.flow} />
      <P>{[400, 640, 880].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d={`M -48 812 L -54 ${FEET - 4} M 48 812 L 54 ${FEET - 4}`} strokeWidth={13} stroke="#8a5a35" /><rect x={-62} y={676} width={124} height={96} rx={16} fill={["#ff8a7c", "#ffd23f", "#7ed0a7"][i]} /><rect x={-68} y={786} width={136} height={30} rx={10} fill={["#ff8a7c", "#ffd23f", "#7ed0a7"][i]} /><path d="M -44 772 L -44 786 M 44 772 L 44 786" strokeWidth={11} stroke="#8a5a35" /></g>)}</P>
      <Ethan x={SO.ethan} y={FEET} scale={CAST_S} facing={-1} expression="worried" leftArm={13} rightArm={13 + 2 * Math.sin(now * 1.3)} />
      <HostR now={now} x={1816} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T8.edge, T8.solitude - 0.1, "LIFE AT THE EXTREME EDGE", undefined], [T8.solitude, DE.from - 0.4, "A SOLITUDE OF THOUGHT", C_KEY]]} /></Screen>
  </>
);

// ================================================================== F · THREE PILLARS
const PI = { top: 700, xs: [300, 860, 1420], w: 300 } as const;
const plate = (i: number): Fr => ({ x: PI.xs[i], y: 812, w: 208, h: 116 });
const piNeon = [0, 1, 2].map((i) => rectProp(`pi-${i}`, PI.xs[i] - 122, 736, 244, 152, 22, [NEO.purple, NEO.green, NEO.orange][i]));
const PI_OUT: CamKey = [DF.from, 1.7, 1420, 780];
const Gap: React.FC<{ readonly x: number; readonly p: number; readonly c: string }> = ({ x, p, c }) => <Icon x={x} y={470} p={p}><T x={0} y={-24} t="60" size={108} c={c} /><T x={0} y={30} t="POINTS" size={42} c={PAL.navy} /><path d="M -124 74 L 124 74 M -96 48 L -124 74 L -96 100 M 96 48 L 124 74 L 96 100" fill="none" strokeWidth={13} stroke={c} /></Icon>;
const PillarF: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={hold(DE.to, DF.from, PI_OUT)} worldW={1920} shot="iq-pillars">
      <L kind="bg">
        <rect x={-100} y={-100} width={2120} height={1300} fill="#cdeefb" />
        <Glow x={1420} y={300} r={420} o={0.9} c="#fff3b8" />
        <path d="M -100 760 L 120 520 L 330 700 L 560 470 L 800 720 L 1060 500 L 1300 720 L 1560 540 L 1800 700 L 2020 560 L 2020 1200 L -100 1200 Z" fill="#b9d9c4" />
        <rect x={-100} y={1000} width={2120} height={200} fill="#6fc0ee" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${80 + ((i * 331 + now * 30) % 1700)} ${1030 + (i % 2) * 24} q 24 -13 48 0 q 24 13 48 0`} fill="none" stroke="#ffffff" strokeWidth={5} />)}
        {PI.xs.map((x, i) => <g key={x} {...O} strokeWidth={2.6}><path d={`M ${x - 150} ${PI.top} L ${x + 150} ${PI.top} L ${x + 132} 1200 L ${x - 132} 1200 Z`} fill={["#dcb78f", "#e3c19a", "#e9b98a"][i]} /><rect x={x - 158} y={PI.top - 8} width={316} height={26} rx={12} fill="#8fd18a" /></g>)}
        <path d={`M 1660 ${FEET - 6} L 2020 ${FEET - 6} L 2020 1200 L 1690 1200 Z`} fill="#8fd18a" {...O} strokeWidth={2.6} />
      </L>
      <NeonGroup props={piNeon} />
      <P>{["40", "100", "160"].map((t, i) => { const a = [T8.forty, T8.g100, T8.g160][i]; return <g key={t}><rect x={PI.xs[i] - 104} y={754} width={208} height={116} rx={14} fill={now > a - 0.1 ? "#fff2a8" : "#ffffff"} /><T x={PI.xs[i]} y={840} t={t} size={78} c={PAL.navy} /></g>; })}</P>
      <Gap x={1140} p={box(now, T8.sixty)} c="#d8342c" />
      <Gap x={580} p={box(now, T8.same + 0.4)} c="#d8342c" />
      <Vol n={2} x={860} y={PI.top} scale={1.35} facing={now > T8.forty ? -1 : 1} expression={now > T8.sixty ? "worried" : "neutral"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
      <Ethan x={1420} y={PI.top} scale={1.35} facing={-1} expression={now > T8.sixty ? "worried" : "neutral"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.9)} />
      <HostR now={now} x={1816} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T8.gap, T8.sixty - 0.1, "FROM AVERAGE TO 160", undefined], [T8.same, DF.from - 0.4, "THE EXACT SAME DISTANCE", C_KEY]]} /></Screen>
  </>
);

// ================================================================== G · FINDING A PEER
const PE = { board: { x: 84, y: 84, w: 1130, h: 560 }, ethan: 1408, card: { x: 1592, y: 96, w: 244, h: 330 } } as const;
const peNeon = [bNeon("pe-board", PE.board, NEO.cyan), bNeon("pe-card", PE.card, NEO.pink)];
const peGate = mid(PE.board);
const PE_OUT: CamKey = [DG.from, 1.2, peGate.x, peGate.y];
const PeerG: React.FC<Now> = ({ now }) => {
  const rare = ease(now, T8.rare - 0.1, T8.rare + 0.4);
  const sweep = ease(now, T8.peers + 0.2, T8.rare);
  const kx = PE.card.x + PE.card.w / 2;
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, PE_OUT)} worldW={1920} shot="iq-peer">
        <Room w={1920} wall="#ffe0e6" floor="#94cdb9" />
        <L kind="bg"><Glow x={PE.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={peNeon} />
        <P>
          <Card b={PE.board} /><Legs b={PE.board} />
          <T x={649} y={154} t={rare > 0.5 ? "ONE MATCH" : "WHO THINKS LIKE YOU?"} size={50} c={rare > 0.5 ? "#b8720a" : PAL.navy} />
          {Array.from({ length: 144 }, (_, i) => {
            const x = 146 + (i % 18) * 59; const y = 222 + Math.floor(i / 18) * 52; const me = i === 85;
            const seen = sweep > (i % 18) / 18; const o = me ? 1 : 1 - 0.7 * rare;
            return <g key={i} transform={`translate(${x} ${y}) scale(${me ? 1 + 0.55 * rare : 1})`} opacity={o}><path d="M -16 22 Q -16 0 0 0 Q 16 0 16 22 Z" fill={me && rare > 0.3 ? "#ffd23f" : seen ? "#cfd6ea" : ["#8fb9f0", "#ffc9a3", "#a8e0bd"][i % 3]} strokeWidth={2} /><circle cy={-9} r={11} fill="#ffffff" strokeWidth={2} /></g>;
          })}
          {rare < 0.4 && <path d={`M ${118 + sweep * 1062} 184 L ${118 + sweep * 1062} 624`} stroke="#d8342c" strokeWidth={7} opacity={1 - rare} />}
          <Card b={PE.card} /><T x={kx} y={150} t="SHORTHAND" size={34} c={PAL.navy} />
          {["A", "E"].map((t, i) => <g key={t} transform={`translate(${kx - 62 + i * 124} 240)`}><rect x={-40} y={-44} width={80} height={88} rx={14} fill={i ? "#d8f5e6" : "#ffe27a"} /><T x={0} y={20} t={t} size={56} c={PAL.navy} /></g>)}
          <path d={`M ${kx - 14} 240 L ${kx + 14} 240 M ${kx + 2} 226 L ${kx + 16} 240 L ${kx + 2} 254`} fill="none" strokeWidth={7} />
          <T x={kx} y={344} t={rare > 0.5 ? "FEW GET IT" : "NO B, C, D"} size={34} c={rare > 0.5 ? "#d8342c" : "#2f6fd0"} />
          <g transform={`translate(${kx} 388)`}>{[-60, -20, 20, 60].map((d, i) => <circle key={d} cx={d} r={11} fill={rare > 0.5 && i ? "#ffffff" : "#ffb52e"} strokeWidth={2.4} />)}</g>
        </P>
        <Ethan x={PE.ethan} y={FEET} scale={CAST_S} facing={-1} expression={rare > 0.5 ? "worried" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.short, T8.rare - 0.5, "SOMEONE WHO SKIPS ALONG", undefined], [T8.rare, DG.from - 0.4, "EXTRAORDINARILY RARE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== H · THE PODIUM
const PO = { board: { x: 84, y: 92, w: 470, h: 520 }, brain: 800, ethan: 1230, card: { x: 1476, y: 92, w: 350, h: 360 } } as const;
const poNeon = [bNeon("po-board", PO.board, NEO.orange), bNeon("po-card", PO.card, NEO.green)];
const poGate = mid(PO.card);
const PO_OUT: CamKey = [DH.from, 1.4, poGate.x, poGate.y];
const PodiumH: React.FC<Now> = ({ now }) => {
  const c0 = PO.board.x + PO.board.w / 2;
  const p1 = page(now, DG.from - 1, T8.top);
  const p2 = page(now, T8.top, T8.immun);
  const p3 = page(now, T8.immun);
  const kx = poGate.x;
  const human = now > T8.stubborn - 0.1;
  const rows: readonly (readonly [string, React.ReactNode])[] = [
    ["LOSES KEYS", <g key="k"><circle cx={-16} r={17} fill="#ffd23f" /><circle cx={-16} r={6} fill="#ffffff" /><path d="M 2 0 L 36 0 M 26 0 L 26 13 M 35 0 L 35 13" strokeWidth={8} stroke="#c99a1c" /></g>],
    ["HOLDS GRUDGES", <g key="g"><circle r={30} fill="#ff8a7c" /><path d="M -18 -14 L -5 -7 M 18 -14 L 5 -7 M -13 15 Q 0 4 13 15" fill="none" strokeWidth={5} /></g>],
    ["SNACKS AT 2 AM", <g key="s"><path d="M -32 4 Q -32 -28 0 -28 Q 32 -28 32 4 Z" fill="#f2b05e" /><rect x={-34} y={2} width={68} height={10} rx={5} fill="#7ccf72" /><rect x={-32} y={12} width={64} height={14} rx={7} fill="#f2b05e" /></g>],
  ];
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, PO_OUT)} worldW={1920} shot="iq-podium">
        <Room w={1920} wall="#d7f3ea" floor="#e8a889" />
        <L kind="bg"><Glow x={PO.brain} y={440} r={480} o={1} c="#fff3b0" /></L>
        <NeonGroup props={poNeon} />
        <P>
          <Card b={PO.board} /><Legs b={PO.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={170} t="THE MOST" size={50} c={PAL.navy} /><T x={c0} y={232} t="HUMBLING TRUTH" size={46} c={PAL.navy} /><g transform={`translate(${c0} 420)`}><circle r={118} fill="#ffe27a" /><T x={0} y={62} t="?" size={176} c={PAL.navy} /></g></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={164} t={human ? "STILL HUMAN" : "IQ 160 BRAIN"} size={48} c={human ? "#d8342c" : PAL.navy} />{rows.map(([t, ic], i) => { const k = pop(now, T8.top + i * 0.7); return k > 0.02 ? <g key={t} transform={`translate(${c0} ${262 + i * 122}) scale(${Math.min(1.04, k)})`}><rect x={-206} y={-50} width={412} height={100} rx={18} fill={["#d5e6ff", "#ffd9d2", "#ffe3a8"][i]} /><g transform="translate(-152 0)">{ic}</g><T x={44} y={12} t={t} size={33} c={PAL.navy} /></g> : null; })}</g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={164} t="HIGH IQ SHOT" size={48} c={PAL.navy} />
            <g transform={`translate(${c0} 326) rotate(-24)`}><rect x={-110} y={-36} width={200} height={72} rx={12} fill="#ffffff" /><rect x={-110} y={-36} width={130} height={72} rx={12} fill="#ff9ec4" /><T x={-42} y={16} t="IQ" size={46} c={PAL.navy} /><path d="M 90 0 L 168 0" strokeWidth={7} /><path d="M -110 0 L -164 0 M -164 -32 L -164 32" strokeWidth={13} /></g>
            <T x={c0} y={500} t="PROTECTION" size={42} c={PAL.navy} /><T x={c0} y={564} t="AGAINST BIAS: 0" size={44} c="#d8342c" o={ease(now, T8.bias - 0.1, T8.bias + 0.1)} /></g>}
          {/* the podium */}
          <rect x={660} y={690} width={280} height={FEET - 694} rx={10} fill="#ffd23f" /><rect x={644} y={672} width={312} height={28} rx={9} fill="#ffb52e" /><T x={800} y={782} t="THE VERY" size={42} c={PAL.navy} /><T x={800} y={836} t="TOP" size={52} c={PAL.navy} />
          <Card b={PO.card} fill={p3 > 0.5 ? "#f0ffe0" : "#ffffff"} />
          {p3 < 0.5 ? <g><path d={`M ${kx - 62} 150 L ${kx + 62} 150 L ${kx + 50} 244 Q ${kx} 296 ${kx - 50} 244 Z`} fill="#ffd23f" /><path d={`M ${kx - 60} 168 Q ${kx - 112} 168 ${kx - 52} 230 M ${kx + 60} 168 Q ${kx + 112} 168 ${kx + 52} 230`} fill="none" strokeWidth={10} stroke="#c99a1c" /><path d={`M ${kx} 270 L ${kx} 308`} strokeWidth={17} stroke="#c99a1c" /><rect x={kx - 56} y={306} width={112} height={26} rx={6} fill="#8a5a35" /><T x={kx} y={398} t="FASTEST BRAIN" size={34} c={PAL.navy} /></g>
            : <g><Germ x={kx} y={232} r={70} now={now} /><T x={kx} y={398} t="HELLO, I'M BIAS" size={32} c="#d8342c" /></g>}
        </P>
        <Brain x={PO.brain} y={674} scale={1.1} mood={now > T8.immun ? "sad" : human ? "neutral" : "happy"} leftArm={human ? 20 : 34 + 6 * Math.sin(now * 5)} rightArm={human ? 20 + 3 * Math.sin(now * 1.8) : 34 + 6 * Math.sin(now * 5 + 1)} />
        <Ethan x={PO.ethan} y={FEET} scale={CAST_S} facing={p3 > 0.5 ? 1 : -1} expression={p3 > 0.5 ? "worried" : human ? "neutral" : "happy"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.top, T8.stubborn - 0.1, "TOP OF THE SCALE", C_KEY], [T8.human, T8.immun - 0.15, "STUBBORNLY HUMAN", C_WARN], [T8.immun, DH.from - 0.4, "NO VACCINE AGAINST BIAS", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== J · YALE
const YA = { photo: { x: 306, y: 262, w: 396, h: 264 }, board: { x: 632, y: 84, w: 620, h: 530 }, ethan: 1450 } as const;
const yaNeon = [phNeon("ya-photo", YA.photo, NEO.gold), bNeon("ya-board", YA.board, NEO.purple)];
const yaGate = mid(YA.board);
const YA_OUT: CamKey = [DJ.from, 1.3, yaGate.x, yaGate.y];
const YaleJ: React.FC<Now> = ({ now }) => {
  const c0 = yaGate.x;
  const p1 = page(now, DH.from - 1, T8.cog - 0.3);
  const p2 = page(now, T8.cog - 0.3);
  const qs: readonly (readonly [string, string])[] = [["12% OF 250", "30"], ["3/8 OR 2/5?", "2/5"], ["1 IN 20", "5%"]];
  return (
    <>
      <SafeShot now={now} keys={hold(DH.to, DJ.from, YA_OUT)} worldW={1920} shot="iq-yale">
        <Room w={1920} wall="#f3e3cb" floor="#7fa7d6" />
        <L kind="bg"><Glow x={YA.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={yaNeon} />
        <Framed item={ARCHIVE.kahan} {...YA.photo} p={1} t={0} label="DAN KAHAN, YALE" />
        <P>
          <Card b={YA.board} /><Legs b={YA.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={156} t="GOOD WITH NUMBERS" size={48} c={PAL.navy} />{qs.map(([q, r], i) => { const y = 252 + i * 118; const on = now > T8.numbers - 1.5 + i * 0.7; return <g key={q}><rect x={c0 - 270} y={y - 48} width={340} height={96} rx={16} fill="#eef3ff" /><T x={c0 - 100} y={y + 15} t={q} size={42} c={PAL.navy} /><rect x={c0 + 96} y={y - 48} width={174} height={96} rx={16} fill={on ? "#d8f5e6" : "#f4f5fa"} strokeDasharray={on ? undefined : "12 9"} /><T x={c0 + 183} y={y + 18} t={on ? r : "?"} size={52} c={on ? "#2f8f5b" : "#a9b3cf"} /></g>; })}</g>}
          {p2 > 0.01 && <g opacity={p2}>
            <g transform={`translate(${c0} 222) scale(1.5)`}><path d={SHIELD} fill="#8fb9f0" /><circle cx={0} cy={-14} r={15} fill="#ffffff" /><path d="M -26 30 Q -26 6 0 6 Q 26 6 26 30 Z" fill="#ffffff" /></g>
            {["IDENTITY-", "PROTECTIVE", "COGNITION"].map((t, i) => <T key={t} x={c0} y={410 + i * 76} t={t} size={66} c={i === 1 ? "#2f6fd0" : PAL.navy} o={ease(now, T8.cog + i * 0.45 - 0.1, T8.cog + i * 0.45 + 0.1)} />)}</g>}
          {/* law books on a low shelf */}
          <rect x={120} y={756} width={372} height={26} rx={8} fill="#b87842" /><path d={`M 150 782 L 150 ${FEET - 4} M 462 782 L 462 ${FEET - 4}`} strokeWidth={19} stroke="#8a5a35" />
          {[["#b0413e", 146], ["#2f6fd0", 160], ["#2f8f5b", 134], ["#b0413e", 152], ["#d99a2b", 140], ["#6a4fb0", 156]].map(([c, h], i) => <g key={i}><rect x={176 + i * 44} y={756 - Number(h) * 0.72} width={42} height={Number(h) * 0.72} rx={4} fill={String(c)} /><path d={`M ${184 + i * 44} ${776 - Number(h) * 0.72} L ${210 + i * 44} ${776 - Number(h) * 0.72}`} stroke="#ffe9a8" strokeWidth={5} /></g>)}
        </P>
        <Ethan x={YA.ethan} y={FEET} scale={CAST_S} facing={-1} expression={p2 > 0.5 ? "worried" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.numbers, T8.pointed - 0.1, "VERY GOOD WITH NUMBERS", C_GOOD], [T8.cog + 0.3, DJ.from - 0.4, "THE MIND GUARDS ITS TEAM", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== K · TWO TEAMS
const TR = { flow: { x: 346, y: 254, w: 500, h: 281 }, board: { x: 680, y: 84, w: 520, h: 520 } } as const;
const trNeon = [frNeon("tr-flow", TR.flow, NEO.cyan), bNeon("tr-board", TR.board, NEO.pink)];
const TR_OUT: CamKey = [DK.from, 1.45, TR.flow.x + 40, TR.flow.y + 60];
const shieldItem = (c: string) => <g transform="translate(0 44) scale(0.94)"><path d={SHIELD} fill={c} stroke={PAL.ink} strokeWidth={3} /><path d="M -22 2 L -6 20 L 26 -18" fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" /></g>;
const TribeK: React.FC<Now> = ({ now }) => {
  const c0 = TR.board.x + TR.board.w / 2;
  const p1 = page(now, DJ.from - 1, T8.object);
  const p2 = page(now, T8.object, T8.instead);
  const p3 = page(now, T8.instead);
  const threat = now > T8.threat - 0.1;
  const guard = now > T8.defend - 0.1;
  const bars = [230, 176, 128, 70];
  return (
    <>
      <SafeShot now={now} keys={hold(DJ.to, DK.from, TR_OUT)} worldW={1920} shot="iq-tribe">
        <Room w={1920} wall="#e6f5c9" floor="#b9a2e0" />
        <L kind="bg"><Glow x={1500} y={480} r={440} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={trNeon} />
        <Fl now={now} n={41} f={TR.flow} />
        <P>
          <Card b={TR.board} /><Legs b={TR.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={154} t={threat ? "YOUR SIDE IS WRONG" : "THE DATA"} size={threat ? 40 : 50} c={threat ? "#d8342c" : PAL.navy} />
            <path d={`M ${c0 - 200} 196 L ${c0 - 200} 510 L ${c0 + 210} 510`} fill="none" strokeWidth={7} />
            {bars.map((h, i) => { const k = ease(now, T8.shown + i * 0.15, T8.shown + 0.5 + i * 0.15); return <rect key={i} x={c0 - 176 + i * 96} y={507 - h * k} width={70} height={Math.max(1, h * k)} rx={6} fill={threat ? ["#ff8a7c", "#ff8a7c", "#ffb0a5", "#ffb0a5"][i] : ["#4d92f0", "#4fc07f", "#ffd23f", "#ff8a5c"][i]} />; })}
            <T x={c0} y={572} t={now > T8.tribal ? "NOT MY TEAM!" : "SAME CHART FOR ALL"} size={36} c={PAL.navy} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={190} t="GOOD WITH NUMBERS" size={40} c={PAL.navy} /><path d={`M ${c0} 220 L ${c0} 282 M ${c0 - 26} 256 L ${c0} 282 L ${c0 + 26} 256`} fill="none" strokeWidth={13} stroke="#4d92f0" /><T x={c0} y={362} t="MORE OBJECTIVE?" size={46} c={PAL.navy} /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={158} t="REASONING POWER" size={44} c={PAL.navy} />
            <g transform={`translate(${c0 - 130} 304) rotate(${now * 60})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((r) => <rect key={r} x={-13} y={-84} width={26} height={30} rx={5} fill="#ffb52e" transform={`rotate(${r})`} />)}<circle r={62} fill="#ffb52e" /><circle r={22} fill="#ffffff" /></g>
            <path d={`M ${c0 - 24} 304 L ${c0 + 32} 304 M ${c0 + 8} 280 L ${c0 + 32} 304 L ${c0 + 8} 328`} fill="none" strokeWidth={13} />
            <g transform={`translate(${c0 + 134} 300) scale(${1.25 * Math.max(0.01, box(now, T8.defend))})`}><path d={SHIELD} fill="#8edb9a" /><path d="M -22 2 L -6 20 L 26 -18" fill="none" strokeWidth={11} /></g>
            {!guard && <g><path transform={`translate(${c0 + 134} 300) scale(1.25)`} d={SHIELD} fill="#f1f3fa" strokeDasharray="10 8" /><T x={c0 + 134} y={332} t="?" size={84} c="#a9b3cf" /><T x={c0} y={476} t="TO FIND" size={44} c={PAL.navy} /><T x={c0} y={536} t="THE TRUTH?" size={44} c={PAL.navy} /></g>}
            <T x={c0} y={476} t="DEFENDS WHAT YOU" size={40} c="#d8342c" o={ease(now, T8.defend, T8.defend + 0.2)} /><T x={c0} y={536} t="ALREADY BELIEVE" size={40} c="#d8342c" o={ease(now, T8.defend + 0.6, T8.defend + 0.8)} /></g>}
        </P>
        <Tick x={c0} y={478} ok={false} p={box(now, T8.object + 0.5, T8.instead - 0.4)} s={1.6} />
        <Vol n={4} x={1376} y={FEET} scale={1.62} facing={1} expression={threat ? "worried" : "happy"} leftArm={14} rightArm={13} hold={guard ? shieldItem("#4d92f0") : undefined} holdSpan={guard ? 56 : undefined} />
        <Vol n={0} x={1690} y={FEET} scale={1.62} facing={-1} expression={threat ? "worried" : "happy"} leftArm={13} rightArm={14} hold={guard ? shieldItem("#ff8a5c") : undefined} holdSpan={guard ? 56 : undefined} />
        <Bubble x={1376} y={168} t={"Bad data!"} p={box(now, T8.tribal - 0.4, T8.object - 0.3)} tx={1376} ty={286} size={38} />
        <Bubble x={1690} y={168} t={"Rigged!"} p={box(now, T8.tribal, T8.object - 0.3)} tx={1690} ty={286} size={38} />
        <HostR now={now} x={250} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.shown, T8.threat - 0.1, "TWO TEAMS, ONE CHART", C_KEY], [T8.object, T8.instead - 0.15, "NOT MORE OBJECTIVE", C_WARN], [T8.defend, DK.from - 0.4, "BRAINS AS SHIELDS", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== L · THE BALANCE
const BA = { panel: { x: 84, y: 84, w: 900, h: 560 }, ethan: 1226, card: { x: 1476, y: 92, w: 350, h: 360 } } as const;
const baNeon = [bNeon("ba-panel", BA.panel, NEO.green), bNeon("ba-card", BA.card, NEO.orange)];
const baGate = mid(BA.card);
const BA_OUT: CamKey = [DL.from, 1.4, baGate.x, baGate.y];
const BalanceL: React.FC<Now> = ({ now }) => {
  const tilt = 9 * Math.sin((now - DK.to) * 2.1) * (1 - 0.6 * ease(now, T8.warning, T8.warning + 0.6));
  const r = (tilt * Math.PI) / 180;
  const kx = baGate.x;
  const warn = now > T8.warning - 0.1;
  const pan = (s: 1 | -1, t: string, c: string, a: number) => {
    const x = 534 + s * 270 * Math.cos(r); const y = 236 + s * 270 * Math.sin(r);
    return <g key={t}><path d={`M ${x} ${y} L ${x - 118} ${y + 226} M ${x} ${y} L ${x + 118} ${y + 226}`} strokeWidth={4} /><path d={`M ${x - 140} ${y + 226} L ${x + 140} ${y + 226} Q ${x + 100} ${y + 276} ${x} ${y + 276} Q ${x - 100} ${y + 276} ${x - 140} ${y + 226} Z`} fill="#ffd23f" />{[0, 1, 2].map((i) => { const k = pop(now, a + i * 0.22); return k > 0.02 ? <g key={i} transform={`translate(${x + (i % 2) * 8 - 4} ${y + 210 - i * 32}) scale(${Math.min(1.04, k)})`}><rect x={-78} y={-16} width={156} height={32} rx={5} fill={i % 2 ? "#ffffff" : c} /></g> : null; })}</g>;
  };
  return (
    <>
      <SafeShot now={now} keys={hold(DK.to, DL.from, BA_OUT)} worldW={1920} shot="iq-balance">
        <Room w={1920} wall="#ffe6d6" floor="#86c5c9" />
        <L kind="bg"><Glow x={BA.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={baNeon} />
        <P>
          <Card b={BA.panel} fill="#f7fbff" />
          <T x={534} y={148} t="LATER STUDIES" size={44} c={PAL.navy} />
          <path d="M 534 236 L 534 860" strokeWidth={22} stroke="#b87842" /><rect x={390} y={856} width={288} height={46} rx={12} fill="#b87842" />
          <path d={`M ${534 - 270 * Math.cos(r)} ${236 - 270 * Math.sin(r)} L ${534 + 270 * Math.cos(r)} ${236 + 270 * Math.sin(r)}`} strokeWidth={18} stroke="#b87842" /><circle cx={534} cy={236} r={24} fill="#ffd23f" />
          {pan(-1, "yes", "#8edb9a", T8.later + 0.2)}{pan(1, "no", "#ff9d90", T8.later + 0.5)}
          <T x={264} y={616} t="FOUND IT" size={38} c="#2f8f5b" /><T x={804} y={616} t="DID NOT" size={38} c="#d8342c" />
          <Card b={BA.card} fill={warn ? "#fff2a8" : "#ffffff"} />
          {warn ? <g><path d={`M ${kx} 136 L ${kx + 104} 316 L ${kx - 104} 316 Z`} fill="#ffb52e" strokeWidth={7} /><path d={`M ${kx} 194 L ${kx} 254`} strokeWidth={17} /><circle cx={kx} cy={286} r={10} fill={PAL.ink} /><T x={kx} y={374} t="WORTH" size={44} c={PAL.navy} /><T x={kx} y={424} t="KEEPING" size={44} c={PAL.navy} /></g>
            : <g><T x={kx} y={158} t="HOW BIG IS" size={42} c={PAL.navy} /><T x={kx} y={208} t="THE EFFECT?" size={42} c={PAL.navy} /><T x={kx} y={378} t="?" size={170} c="#d8342c" /><T x={kx} y={428} t="STILL ARGUED" size={34} c="#d8342c" o={ease(now, T8.argued - 0.2, T8.argued)} /></g>}
        </P>
        <Ethan x={BA.ethan} y={FEET} scale={CAST_S} facing={warn ? 1 : -1} expression={warn ? "happy" : "neutral"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.mixed, T8.size - 0.05, "MIXED RESULTS", C_WARN], [T8.size + 0.1, T8.warning - 0.15, "SCIENTISTS STILL ARGUE", undefined], [T8.warning, DL.from - 0.4, "KEEP THE WARNING", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== M · THE COURTROOM
const CO = { brain: 262, board: { x: 490, y: 84, w: 470, h: 470 }, ethan: 1156, flow: { x: 1580, y: 248, w: 460, h: 259 } } as const;
const coNeon = [bNeon("co-board", CO.board, NEO.gold), frNeon("co-flow", CO.flow, NEO.purple)];
export const COURT_GATE: Fr = CO.flow;
export const COURT_KEYS: readonly CamKey[] = [[DL.to, 1.0, 960, 540], [COURT_OUT.from - 0.6, 1.0, 960, 540], [COURT_OUT.from, 1.4, CO.flow.x - 40, CO.flow.y + 60]];
export const CourtM: React.FC<Now> = ({ now }) => {
  const c0 = CO.board.x + CO.board.w / 2;
  const p1 = page(now, DL.from - 1, T8.sometimes);
  const p2 = page(now, T8.sometimes);
  return (
    <>
      <SafeShot now={now} keys={COURT_KEYS} worldW={1920} shot="iq-court">
        <Room w={1920} wall="#f2d9b8" floor="#a65f4a" />
        <L kind="bg">{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-20 + i * 220} y={650} width={200} height={216} rx={8} fill="#e2bd8f" stroke="#c89a66" strokeWidth={5} />)}<Glow x={CO.ethan} y={440} r={420} o={0.8} c="#ffffff" /></L>
        <NeonGroup props={coNeon} />
        <Fl now={now} n={42} f={CO.flow} />
        <P>
          <Card b={CO.board} /><path d={`M 600 574 L 574 ${FEET - 4} M 850 574 L 876 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={172} t="FASTER BRAIN" size={50} c={PAL.navy} /><g transform={`translate(${c0} 308)`}><circle r={86} fill="#ffd9d2" /><path d="M -42 -18 L 42 -18 M -42 20 L 42 20" strokeWidth={14} /><path d="M 28 -56 L -28 58" strokeWidth={14} stroke="#d8342c" opacity={ease(now, T8.fairer - 0.5, T8.fairer - 0.3)} /></g><T x={c0} y={486} t="FAIRER BRAIN" size={50} c="#d8342c" o={0.25 + 0.75 * ease(now, T8.fairer - 0.1, T8.fairer + 0.1)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={160} t="THE CASE OF" size={42} c={PAL.navy} /><T x={c0} y={222} t="MY BLIND SPOTS" size={46} c="#d8342c" />
            <g transform={`translate(${c0} 340)`}><path d="M -96 0 Q 0 -84 96 0 Q 0 84 -96 0 Z" fill="#ffffff" strokeWidth={6} /><circle r={34} fill="#8fb9f0" /><circle r={15} fill={PAL.ink} /><path d="M -92 52 L 92 -56" strokeWidth={15} stroke="#d8342c" opacity={ease(now, T8.blind - 0.1, T8.blind + 0.1)} /></g>
            <T x={c0} y={468} t="DEFENSE LAWYER:" size={40} c={PAL.navy} o={ease(now, T8.sometimes + 0.2, T8.sometimes + 0.4)} /><T x={c0} y={522} t="MY OWN BRAIN" size={40} c="#2f8f5b" o={ease(now, T8.sometimes + 0.9, T8.sometimes + 1.1)} /></g>}
          {/* the box the brain stands on */}
          <rect x={132} y={758} width={260} height={FEET - 762} rx={8} fill="#8a4f33" /><rect x={118} y={740} width={288} height={28} rx={8} fill="#b87842" /><T x={262} y={842} t="DEFENSE" size={44} c="#ffe9a8" />
        </P>
        <Brain x={CO.brain} y={742} scale={1.02} mood="happy" leftArm={24 + 4 * Math.sin(now * 2.4)} rightArm={now > T8.sometimes ? 46 + 8 * Math.sin(now * 4) : 22} />
        <Bubble x={262} y={250} t={"My client is|never wrong!"} p={box(now, T8.attorney - 0.5, COURT_OUT.from - 0.35)} tx={262} ty={440} size={34} fill="#ffe3ee" />
        <Ethan x={CO.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T8.attorney ? "shock" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T8.fairer - 0.2, T8.sometimes - 0.1, "FASTER IS NOT FAIRER", C_KEY], [T8.attorney, COURT_OUT.from - 0.4, "A BRILLIANT DEFENSE", C_WARN]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export type D2 = { readonly from: number; readonly to: number };
export const dive = (id: string, d: D2, outer: React.FC<Now>, inner: React.FC<Now>, k: CamKey, f: Fr) => crossScene(id, d.from, d.to, { outer, inner, portal: g([k], d.from, f), flash: null });
export const ACT8_SCENES = [
  crossScene("iq-dive-curtain", HALL_OUT.from, HALL_OUT.to, { outer: HallI, inner: StudyA, portal: g(HALL_KEYS, HALL_OUT.from, HALL_GATE), flash: null }),
  mkScene("iq-study", HALL_OUT.to, DA.from, StudyA),
  dive("iq-dive-photo", DA, StudyA, OlympusB, ST_OUT, stGate), mkScene("iq-olympus", DA.to, DB.from, OlympusB),
  dive("iq-dive-copy", DB, OlympusB, LegendC, OL_OUT, olGate), mkScene("iq-legend", DB.to, DC.from, LegendC),
  dive("iq-dive-page", DC, LegendC, RaceD, LG_OUT, LG.flow), mkScene("iq-race", DC.to, DD.from, RaceD),
  dive("iq-dive-score", DD, RaceD, SolitudeE, RC_OUT, rcGate), mkScene("iq-solitude", DD.to, DE.from, SolitudeE),
  dive("iq-dive-rock", DE, SolitudeE, PillarF, SO_OUT, SO.flow), mkScene("iq-pillars", DE.to, DF.from, PillarF),
  dive("iq-dive-plate", DF, PillarF, PeerG, PI_OUT, plate(2)), mkScene("iq-peer", DF.to, DG.from, PeerG),
  dive("iq-dive-match", DG, PeerG, PodiumH, PE_OUT, peGate), mkScene("iq-podium", DG.to, DH.from, PodiumH),
  dive("iq-dive-germ", DH, PodiumH, YaleJ, PO_OUT, poGate), mkScene("iq-yale", DH.to, DJ.from, YaleJ),
  dive("iq-dive-shield", DJ, YaleJ, TribeK, YA_OUT, yaGate), mkScene("iq-tribe", DJ.to, DK.from, TribeK),
  dive("iq-dive-teams", DK, TribeK, BalanceL, TR_OUT, TR.flow), mkScene("iq-balance", DK.to, DL.from, BalanceL),
  dive("iq-dive-warning", DL, BalanceL, CourtM, BA_OUT, baGate), mkScene("iq-court", DL.to, COURT_OUT.from, CourtM),
];

export const ACT8_SFX: SfxCue[] = [
  cue(HALL_OUT.from, "whoosh"), cue(T8.who, "camera-shutter", 0.4), cue(T8.comp, "pop"), cue(T8.game, "pop-small"), cue(T8.quant, "pop"), cue(T8.score, "swipe", 0.45), cue(T8.extreme, "ding", 0.4), cue(T8.number, "marker", 0.4), cue(DA.from, "whoosh"),
  cue(T8.wasnt, "sparkle-twinkle", 0.35), ...[0, 1, 2].map((i) => cue(T8.demi + 0.65 + i * 0.75, i % 2 ? "pop-small" : "click")), cue(T8.imitate, "pop"), cue(DB.from, "whoosh"),
  cue(T8.legend + 0.5, "marker", 0.4), cue(T8.divide, "click"), cue(T8.head, "ding", 0.4), cue(T8.phone, "swipe", 0.45), cue(T8.glance, "pop-small"), cue(DC.from, "whoosh"),
  cue(T8.race + 0.6, "clock-tick", 0.35), cue(T8.computer, "neuron-zap", 0.3), cue(T8.first + 0.35, "deskbell", 0.35), cue(DD.from, "whoosh"),
  cue(T8.edge + 0.4, "drip", 0.35), cue(T8.solitude, "power-down", 0.4), cue(DE.from, "whoosh"),
  cue(T8.g160, "pop"), cue(T8.g100, "pop-small"), cue(T8.sixty, "swipe", 0.45), cue(T8.same + 0.4, "pop"), cue(T8.forty, "click"), cue(DF.from, "whoosh"),
  cue(T8.peers + 0.3, "swipe", 0.4), cue(T8.short, "pop-small"), cue(T8.rare, "ding", 0.4), cue(DG.from, "whoosh"),
  cue(T8.humbling, "pop"), ...[0, 1, 2].map((i) => cue(T8.top + i * 0.7, i % 2 ? "click" : "pop-small")), cue(T8.human, "boing", 0.35), cue(T8.immun, "swipe", 0.4), cue(T8.bias, "squeak", 0.3), cue(DH.from, "whoosh"),
  cue(T8.yale, "camera-shutter", 0.4), ...[0, 1, 2].map((i) => cue(T8.numbers - 1.5 + i * 0.7, i % 2 ? "pop-small" : "click")), cue(T8.cog - 0.4, "swipe", 0.4), cue(T8.cog, "pop"), cue(DJ.from, "whoosh"),
  cue(T8.shown, "pop-small"), cue(T8.threat, "knock", 0.4), cue(T8.tribal - 0.4, "pop"), cue(T8.tribal, "pop-small"), cue(T8.object + 0.5, "marker", 0.4), cue(T8.instead, "swipe", 0.4), cue(T8.defend, "clank", 0.35), cue(DK.from, "whoosh"),
  cue(T8.later + 0.3, "pop-small"), cue(T8.mixed, "pop"), cue(T8.argued, "click"), cue(T8.warning, "ding", 0.4), cue(DL.from, "whoosh"),
  cue(T8.faster, "pop"), cue(T8.fairer - 0.4, "marker", 0.4), cue(T8.sometimes, "swipe", 0.4), cue(T8.attorney - 0.5, "pop-small"), cue(T8.attorney + 0.5, "knock", 0.4), cue(T8.blind, "click"),
];
