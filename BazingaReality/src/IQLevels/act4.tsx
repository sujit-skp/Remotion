// Story 18.2 · ACT 4 = PART 4 ("Ethan tries to picture this…" → "…build up over a lifetime.") — the end of IQ 70, the start of IQ 100.
//  P  CHAIR — forty pages of terms (Flow s19): "my workbench is full" / "now imagine if your rent…" → through the paper card →
//  Q  LIFE — jobs, friendships, family, hands-on skills (Flow s20 + s21) → through the workshop still →
//  R  STEPS — not effort: a world of juggling, one giant step or four small ones (Flow s14) → through the board →
//  S  PEAK — up thirty points to door 100, 68 in 100 → through door 100 →
//  T  TUNED — signs, schoolbooks, films, software, all tuned to the typical mind (Flow s22) → through the dial →
//  U  CAFE — the load fits the bench (Flow s23) → through the still →
//  V  MACHINE — average is not dull (Flow s24) → through the last tile →
//  W  CRYSTAL — crystallized intelligence grows for decades. Part 5 opens with the dive into the crystal.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { WARE_GATE, WARE_KEYS, WARE_OUT, WareO } from "./act3";
import { Pill, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Bubble, Caps, FEET, Fl, Fr, Icon, Now, Padlock, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Barista, Brain, CAST_S, Ethan, Nora, O, PAL } from "./lib/cast";
import { Glow, NoSign, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { BenchW, CAFE, CUBE, Cafe, CafeCounter, Cube, Curve, cx, cy, doorRect } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 372;
export const T4 = {
  tries: at("Ethan tries to", A), forty: at("a forty page", A), honest: at("Honestly", A), feel: at("I feel like my", A), saidEnd: endOf("sentences of this", A), brain: at("His pink brain", A), rent: at("your rent", A), food: at("your groceries", A), job: at("and your job", A), decode: at("on decoding", A), everyone: at("while everyone", A), obvious: endOf("it was obvious", A),
  quiet: at("That is the quiet", A), people: at("People at an", A), jobs: at("hold jobs", A), friends: at("build deep friendships", A), family: at("love their families", A), skills: at("hands on skills", A), repeat: at("through repetition", A), structEnd: endOf("clear structure", A),
  struggle: at("The struggle", A), effort: at("about effort", A), living: at("It is about living", A), juggle: at("constantly demands", A), punish: at("and punishes anyone", A), broken: at("things broken down", A), oneStep: at("one clear step", A), stepEnd: endOf("one clear step at a time", A),
  up: at("Now lets step up", A), thirty: at("thirty points", A), welcome: at("Welcome to the", A), peak: at("the peak of", A), roughly: at("Roughly sixty", A), falls: at("falls between", A), hundred15: endOf("one hundred fifteen", A),
  signs: at("highway signs", A), books: at("high school textbooks", A), movies: at("movies reveal", A), soft: at("workplace software", A), answer: at("a big part", A), made: at("Things made for", A), tuned: at("tuned to the", A), tunedEnd: endOf("the typical mind", A),
  level: at("At this level", A), aligned: at("remarkably aligned", A), walks: at("When Ethan walks", A), menu: at("reads a menu", A), chats: at("chats with", A), tip: at("and calculates a tip", A), load: at("the cognitive load", A), seamEnd: endOf("almost seamlessly", A), unspoken: at("the unspoken rules", A), pace: at("by the pace", A), roomEnd: endOf("pace of the room", A),
  myth: at("There is a subtle", A), dull: at("means dull", A), truth: at("That couldnt be", A), brain100: at("the human brain", A), machine: at("astonishingly capable", A), trades: at("learn complex trades", A), biz: at("run businesses", A), fam: at("raise families", A), politics: at("navigate intricate", A), irony: at("appreciate irony", A), artEnd: endOf("irony and art", A),
  accum: at("and accumulate", A), decades: at("decades of what", A), cryst: at("crystallized intelligence", A), know: at("the knowledge and", A), skills2: at("skills you build", A), lifeEnd: endOf("over a lifetime", A),
};
/** Part 5 opens with the dive into the crystal. */
export const CRY_OUT = { from: T4.lifeEnd + 0.04, to: T4.lifeEnd + 0.64 };
export const ACT4_END = CRY_OUT.from;

const DP = { from: T4.obvious + 0.03, to: T4.obvious + 0.78 };
const DQ = { from: T4.structEnd + 0.02, to: T4.structEnd + 0.72 };
const DR = { from: T4.stepEnd + 0.03, to: T4.stepEnd + 0.78 };
const DS = { from: T4.hundred15 + 0.02, to: T4.hundred15 + 0.77 };
const DT = { from: T4.tunedEnd + 0.02, to: T4.tunedEnd + 0.82 };
const DU = { from: T4.roomEnd + 0.03, to: T4.roomEnd + 0.83 };
const DV = { from: T4.artEnd + 0.02, to: T4.artEnd + 0.77 };

const W2 = 2.8;
const HEART = "M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z";
const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = W2 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
const FormIcon: React.FC = () => <><rect x={-38} y={-50} width={76} height={100} rx={7} fill="#ffffff" /><path d="M -20 -24 L 20 -24 M -20 0 L 20 0 M -20 24 L 8 24" stroke="#4d92f0" strokeWidth={6} /></>;
const ClockIcon: React.FC = () => <><circle r={48} fill="#ffe27a" /><path d="M 0 -28 L 0 0 L 22 12" fill="none" strokeWidth={7} /></>;
const House: React.FC = () => <><path d="M -58 -2 L 0 -54 L 58 -2 Z" fill="#ff7f6e" /><rect x={-42} y={-2} width={84} height={52} fill="#ffffff" /><rect x={-13} y={12} width={26} height={38} fill="#c98b5c" /></>;
const Basket: React.FC = () => <><path d="M -34 -8 Q -28 -54 0 -54 Q 28 -54 34 -8" fill="none" strokeWidth={8} /><circle cx={-18} cy={-14} r={18} fill="#ff5d5d" /><circle cx={18} cy={-14} r={18} fill="#7ccf86" /><path d="M -54 -8 L 54 -8 L 42 48 L -42 48 Z" fill="#e0a468" /></>;
const Case: React.FC = () => <><path d="M -20 -28 L -20 -46 L 20 -46 L 20 -28" fill="none" strokeWidth={9} /><rect x={-56} y={-28} width={112} height={76} rx={10} fill="#c98b5c" /><path d="M -56 6 L 56 6" strokeWidth={5} /><rect x={-10} y={-4} width={20} height={20} rx={4} fill="#ffd23f" /></>;
const Friends: React.FC = () => <>{[-32, 32].map((d) => <g key={d} transform={`translate(${d} 0)`}><path d="M -28 50 Q -28 8 0 8 Q 28 8 28 50 Z" fill={d < 0 ? "#ff8a5c" : "#4d92f0"} /><circle cy={-20} r={23} fill="#ffffff" /></g>)}</>;
const Saw: React.FC = () => <><path d="M -62 -10 L 34 -30 L 34 18 L -62 22 L -54 14 L -44 22 L -34 12 L -24 21 L -14 11 L -4 20 L 6 10 L 16 19 L 26 9 L 34 18" fill="#d5dbe6" /><path d="M 34 -34 L 62 -34 Q 72 -4 58 26 L 34 26 Z" fill="#ff8a5c" /></>;

// ================================================================== P · CHAIR: forty pages of terms
const CH = { x: 380, s: 1.7, brain: 1020, flow: { x: 1560, y: 262, w: 460, h: 259 }, card: { x: 380, y: 200, w: 470, h: 210 } } as const;
const chNeon = [frNeon("ch-flow", CH.flow, NEO.orange), rectProp("ch-lamp", 640, 560, 128, 108, 20, NEO.gold)];
const CH_OUT: CamKey = [DP.from, 1.4, CH.flow.x, CH.flow.y];
const Paper: React.FC = () => <g><path d="M -46 -62 L 46 -62 L 46 66 Q 20 80 0 66 Q -22 54 -46 70 Z" fill="#ffffff" stroke={PAL.ink} strokeWidth={1.6} strokeLinejoin="round" />{[-44, -28, -12, 4, 20, 36].map((y, i) => <path key={y} d={`M -34 ${y} L ${i % 3 === 2 ? 12 : 34} ${y}`} stroke="#aab4c8" strokeWidth={4.5} strokeLinecap="round" />)}</g>;
const ChairP: React.FC<Now> = ({ now }) => {
  const seat = FEET - 98 * CH.s;
  const doc = pop(now, T4.tries + 0.8) * (1 - ease(now, T4.honest - 0.35, T4.honest - 0.1));
  const lock = (i: number) => box(now, T4.decode + i * 0.4);
  return (
    <>
      <SafeShot now={now} keys={[[WARE_OUT.to, 1.0, 960, 540], [DP.from - 0.6, 1.0, 960, 540], CH_OUT]} worldW={1920} shot="iq-chair">
        <Room w={1920} wall="#d9f0c9" floor="#e6b98c" />
        <L kind="bg"><Glow x={420} y={420} r={520} o={0.9} c="#ffffff" /><rect x={120} y={FEET + 20} width={860} height={86} rx={43} fill="#ff9f8f" {...O} strokeWidth={2.4} /></L>
        <NeonGroup props={chNeon} />
        <Fl now={now} n={19} f={CH.flow} />
        <P>
          {/* armchair in profile */}
          <rect x={CH.x - 158} y={seat - 210} width={92} height={FEET - seat + 186} rx={34} fill="#5bb8a8" />
          <rect x={CH.x - 128} y={seat} width={228} height={96} rx={22} fill="#6fcdbd" />
          <path d={`M ${CH.x - 120} ${FEET - 24} L ${CH.x - 120} ${FEET - 4} M ${CH.x + 72} ${seat + 96} L ${CH.x + 72} ${FEET - 4}`} strokeWidth={18} stroke="#8a5a35" />
          {/* side table with a lamp */}
          <path d={`M 704 776 L 704 ${FEET - 4} M 664 ${FEET - 4} L 744 ${FEET - 4}`} strokeWidth={15} stroke="#8a5a35" /><rect x={630} y={756} width={148} height={22} rx={8} fill="#c98b5c" />
          <path d="M 704 756 L 704 668" strokeWidth={10} /><path d="M 672 578 L 736 578 L 752 650 L 656 650 Z" fill="#ffd23f" />
          {/* the paper runs on over the floor */}
          <path d={`M 560 ${FEET + 28} Q 640 ${FEET + 6} 700 ${FEET + 36} Q 770 ${FEET + 66} 850 ${FEET + 34} L 850 ${FEET + 74} Q 770 ${FEET + 104} 700 ${FEET + 74} Q 640 ${FEET + 46} 560 ${FEET + 68} Z`} fill="#ffffff" />
          {[590, 650, 730, 800].map((x, i) => <path key={x} d={`M ${x} ${FEET + [42, 40, 72, 72][i]} l 34 ${[-3, 8, 5, -8][i]}`} stroke="#aab4c8" strokeWidth={6} />)}
        </P>
        {doc > 0.01 && <P><g transform={`translate(${CH.card.x} ${CH.card.y}) scale(${Math.min(1.04, doc)})`}><rect x={-235} y={-105} width={470} height={210} rx={20} fill="#ffffff" /><g transform="translate(-160 0) scale(1.35)"><FormIcon /></g><T x={58} y={-20} t="TERMS OF USE" size={42} c={PAL.navy} /><T x={58} y={54} t="40 PAGES" size={56} c="#d8342c" /></g></P>}
        <Ethan x={CH.x} y={FEET} scale={CH.s} sitting facing={1} expression={now > T4.honest ? "worried" : "shock"} hold={<Paper />} holdSpan={46} sweat={now > T4.feel && now < T4.brain ? 2 : 0} />
        <Bubble x={440} y={212} t={"Honestly, I feel like my|workbench is full after|three sentences of this."} p={box(now, T4.honest, T4.brain - 0.2)} tx={410} ty={364} size={40} />
        {([[<House key="h" />, "RENT", T4.rent, "#ffd9d2"], [<Basket key="b" />, "FOOD", T4.food, "#d6f2dd"], [<Case key="c" />, "JOB", T4.job, "#ffe9b0"]] as const).map(([ic, t, a, c], i) => (
          <Icon key={t} x={156 + i * 196} y={215} p={box(now, a)}><rect x={-88} y={-110} width={176} height={220} rx={20} fill={c} /><g transform="translate(0 -26)">{ic}</g><T x={0} y={86} t={t} size={42} c={PAL.navy} /></Icon>
        ))}
        {[0, 1, 2].map((i) => <Padlock key={i} x={224 + i * 196} y={126} p={lock(i)} s={0.7} />)}
        <Brain x={CH.brain} y={FEET} scale={1.4} mood="happy" leftArm={24 + 3 * Math.sin(now * 1.8)} rightArm={now > T4.rent && now < T4.decode ? 60 + 6 * Math.sin(now * 4) : 24} />
        <Bubble x={985} y={250} t={"Now imagine your whole|life depended on it."} p={box(now, T4.rent - 0.5, T4.everyone - 0.1)} tx={1035} ty={486} size={37} fill="#ffe3ee" />
        <Bubble x={985} y={250} t={"And everyone acts|like it is obvious."} p={box(now, T4.everyone + 0.1, DP.from - 0.45)} tx={1035} ty={486} size={37} fill="#ffe3ee" />
        <HostR now={now} x={1770} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.feel, T4.brain, "WORKBENCH: FULL", C_WARN, 1300], [T4.decode, DP.from - 0.5, "EVERY SINGLE DAY", C_WARN, 1300]]} /></Screen>
    </>
  );
};

// ================================================================== Q · A FULL LIFE
const LI = { nora: 760, ethan: 1000, f1: { x: 350, y: 262, w: 500, h: 281 }, f2: { x: 1520, y: 262, w: 500, h: 281 } } as const;
const liNeon = [frNeon("li-one", LI.f1, NEO.gold), frNeon("li-two", LI.f2, NEO.green)];
const LI_OUT: CamKey = [DQ.from, 1.4, LI.f2.x, LI.f2.y];
const LifeQ: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[DP.to, 1.0, 960, 540], [DQ.from - 0.7, 1.0, 960, 540], LI_OUT]} worldW={1920} shot="iq-life">
      <Room w={1920} wall="#ffe6cc" floor="#9fd6c4" />
      <L kind="bg"><Glow x={880} y={460} r={560} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={liNeon} />
      <Fl now={now} n={20} f={LI.f1} />
      <Fl now={now} n={21} f={LI.f2} />
      <P>
        {([[<Case key="c" />, "JOB", T4.jobs, "#ffe3a8"], [<Friends key="f" />, "FRIENDS", T4.friends, "#d5e6ff"], [<path key="h" d={HEART} fill="#ff4d7a" transform="scale(1.1)" />, "FAMILY", T4.family, "#ffd0dc"], [<Saw key="s" />, "SKILLS", T4.skills - 0.6, "#d6f2dd"]] as const).map(([ic, t, a, c], i) => {
          const on = now > a - 0.05;
          return (
            <g key={t} transform={`translate(${206 + (i % 2) * 262} ${592 + Math.floor(i / 2) * 188}) scale(${1 + 0.05 * vis(now, a, a + 0.6, 0.15)})`}>
              <rect x={-120} y={-84} width={240} height={168} rx={18} fill={on ? c : "#fffaf0"} />
              {on ? <><g transform="translate(0 -24) scale(0.82)">{ic}</g><T x={0} y={66} t={t} size={36} c={PAL.navy} /></> : <T x={0} y={30} t="?" size={84} c="#b9bfd0" />}
            </g>
          );
        })}
        {/* hands-on work: a chair, built one step after another */}
        <rect x={1230} y={760} width={370} height={26} rx={8} fill="#e0a468" /><path d={`M 1266 786 L 1266 ${FEET - 4} M 1564 786 L 1564 ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
        <g opacity={0.35 + 0.65 * ease(now, T4.skills - 0.4, T4.skills)}><path d="M 1310 756 L 1310 690 L 1400 690 L 1400 756 M 1310 690 L 1310 586 M 1310 604 L 1310 640" fill="none" strokeWidth={17} /><path d="M 1310 756 L 1310 690 L 1400 690 L 1400 756 M 1310 690 L 1310 586" fill="none" stroke="#d99a5b" strokeWidth={11} /></g>
        {[0, 1, 2].map((i) => { const k = pop(now, T4.repeat + 0.1 + i * 0.45); return <g key={i} transform={`translate(${1460 + i * 52} 722)`}><rect x={-22} y={-32} width={44} height={64} rx={8} fill={k > 0.5 ? "#d6f2dd" : "#ffffff"} /><T x={0} y={14} t={String(i + 1)} size={40} c={k > 0.5 ? PAL.good : "#b9bfd0"} /></g>; })}
      </P>
      <Nora x={LI.nora} y={FEET} scale={CAST_S} facing={1} expression={now > T4.people ? "happy" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.5)} rightArm={12} />
      <Ethan x={LI.ethan} y={FEET} scale={CAST_S} facing={now > T4.friends && now < T4.skills - 0.6 ? -1 : 1} expression={now > T4.people ? "happy" : "sad"} leftArm={12} rightArm={14 + 3 * Math.sin(now * 1.7)} />
      <HostR now={now} x={1810} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T4.quiet + 0.4, T4.people - 0.1, "QUIET AND EXHAUSTING", C_WARN], [T4.jobs, T4.repeat - 0.1, "A FULL LIFE AT 70", C_GOOD], [T4.repeat, DQ.from - 0.62, "PRACTICE + CLEAR STRUCTURE", C_KEY]]} /></Screen>
  </>
);

// ================================================================== R · ONE STEP AT A TIME
const SP = { ethan: 330, s: 1.4, board: { x: 640, y: 92, w: 560, h: 380 }, flow: { x: 1540, y: 262, w: 460, h: 259 } } as const;
const spNeon = [rectProp("sp-board", SP.board.x - 18, SP.board.y - 18, SP.board.w + 36, SP.board.h + 36, 26, NEO.pink), frNeon("sp-flow", SP.flow, NEO.purple)];
const spGate: Fr = { x: SP.board.x + SP.board.w / 2, y: SP.board.y + SP.board.h / 2, w: SP.board.w, h: SP.board.h };
const SP_OUT: CamKey = [DR.from, 1.35, spGate.x, spGate.y];
const StepsR: React.FC<Now> = ({ now }) => {
  const jug = ease(now, T4.living, T4.living + 0.5) * (1 - ease(now, T4.broken, T4.broken + 0.6));
  const cxB = spGate.x;
  const pg = (a: number, b: number) => vis(now, a + 0.05, b - 0.18, 0.18);
  return (
    <>
      <SafeShot now={now} keys={[[DQ.to, 1.0, 960, 540], [DR.from - 0.65, 1.0, 960, 540], SP_OUT]} worldW={1920} shot="iq-steps">
        <Room w={1920} wall="#cfe3ff" floor="#f3c58f" />
        <L kind="bg"><Glow x={SP.ethan} y={460} r={480} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={spNeon} />
        <Fl now={now} n={14} f={SP.flow} />
        <P>
          <rect x={SP.board.x} y={SP.board.y} width={SP.board.w} height={SP.board.h} rx={20} fill="#ffffff" />
          <g opacity={1 - ease(now, T4.living - 0.2, T4.living)}>
            <T x={cxB} y={176} t="EFFORT" size={64} c={PAL.navy} /><rect x={cxB - 210} y={236} width={420} height={70} rx={35} fill="#eef1f9" /><rect x={cxB - 210} y={236} width={Math.max(70, 420 * ease(now, DQ.to, T4.effort + 0.3))} height={70} rx={35} fill="#4fc07f" /><T x={cxB} y={404} t="NOT THE PROBLEM" size={46} c={PAL.good} o={ease(now, T4.effort - 0.1, T4.effort + 0.2)} />
          </g>
          <g opacity={pg(T4.living - 0.05, T4.punish)}>
            <T x={cxB} y={166} t="TODAY'S WORLD" size={52} c={PAL.navy} />
            {["FAST", "FULL OF RULES", "ABSTRACT"].map((t, i) => { const a = [T4.living + 0.6, T4.living + 1.5, T4.juggle + 1][i]; const on = now > a; return <g key={t}><rect x={cxB - 230} y={196 + i * 88} width={460} height={74} rx={16} fill={on ? ["#ffd9d2", "#ffe9b0", "#e2d5ff"][i] : "#eef1f9"} /><T x={cxB} y={250 + i * 88} t={on ? t : "?"} size={44} c={on ? PAL.navy : "#a9b3cf"} /></g>; })}
          </g>
          <g opacity={ease(now, T4.punish - 0.05, T4.punish + 0.15)}><T x={cxB} y={196} t="ONE CLEAR STEP" size={56} c={PAL.navy} /><T x={cxB} y={266} t="AT A TIME" size={56} c={PAL.navy} />{[0, 1, 2, 3].map((i) => { const on = now > T4.broken + i * 0.45; return <g key={i} transform={`translate(${cxB - 168 + i * 112} 372)`}><circle r={42} fill={on ? CUBE[i] : "#eef1f9"} /><T x={0} y={18} t={String(i + 1)} size={50} c={on ? "#ffffff" : "#a9b3cf"} /></g>; })}</g>
          {/* below the board: one giant step beside four small ones */}
          <rect x={690} y={596} width={150} height={FEET - 600} fill="#ff9c8f" />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={920 + i * 70} y={FEET - 4 - (i + 1) * 74} width={70} height={(i + 1) * 74} fill={now > T4.broken + i * 0.45 ? CUBE[i] : "#dfe6f5"} />)}
        </P>
        <NoSign x={765} y={742} r={64} p={box(now, T4.punish + 0.3)} />
        <Tick x={1020} y={620} ok p={box(now, T4.oneStep + 0.3)} s={1.1} />
        <Ethan x={SP.ethan} y={FEET} scale={SP.s} facing={1} expression={now > T4.living && now < T4.oneStep ? "worried" : "happy"} sweat={now > T4.juggle && now < T4.broken ? 2 : 0} leftArm={lerp(14, 108 + 10 * Math.sin(now * 8), jug)} rightArm={lerp(14, 108 + 10 * Math.sin(now * 8 + 1.5), jug)} />
        {jug > 0.01 && <L kind="props"><g opacity={jug} {...O} strokeWidth={W2}>
          {[0, 1, 2, 3, 4].map((i) => {
            const u = (now * 0.42 + i / 5) % 1;
            const x = SP.ethan + 214 - 428 * u;
            const y = 520 - 4 * 372 * u * (1 - u);
            return <g key={i} transform={`translate(${x} ${y}) rotate(${40 * Math.sin(now * 2 + i)}) scale(0.72)`} opacity={Math.min(1, u * 9, (1 - u) * 9)}>
              {i === 0 && <FormIcon />}{i === 1 && <ClockIcon />}{i === 2 && <><rect x={-60} y={-38} width={120} height={76} rx={12} fill="#ffe3a8" /><T x={0} y={18} t="PIN" size={50} c={PAL.navy} /></>}{i === 3 && <><rect x={-30} y={-54} width={60} height={108} rx={11} fill="#4a5377" /><rect x={-22} y={-40} width={44} height={74} rx={4} fill="#8fd0ff" /></>}{i === 4 && <><path d="M -58 -32 L 58 -32 L 58 -12 Q 42 0 58 12 L 58 32 L -58 32 L -58 12 Q -42 0 -58 -12 Z" fill="#ffd0c6" /><T x={0} y={15} t="B 47" size={38} c={PAL.navy} /></>}
            </g>;
          })}
        </g></L>}
        <HostR now={now} x={1770} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.struggle, T4.living - 0.1, "RARELY ABOUT EFFORT", C_GOOD], [T4.juggle, T4.punish - 0.1, "CONSTANT JUGGLING", C_WARN], [T4.punish + 0.2, T4.oneStep - 0.1, "ONE GIANT STEP", C_WARN], [T4.oneStep, DR.from - 0.4, "OR SMALL ONES", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== S · THE PEAK
const d100 = doorRect(1);
const PK_OUT: CamKey = [DS.from, 1.7, d100.x + d100.w / 2, d100.y + d100.h / 2];
const PK_KEYS: readonly CamKey[] = [[DR.to, 1.0, 960, 540], [DS.from - 0.7, 1.0, 960, 540], PK_OUT];
const pkGate: Fr = { x: d100.x + d100.w / 2, y: d100.y + d100.h / 2, w: d100.w, h: d100.h };
const bandD = `${Array.from({ length: 31 }, (_, i) => `${i ? "L" : "M"} ${cx(85 + i).toFixed(1)} ${Math.max(cy(85 + i) + 5, 85 + i > 92 && 85 + i < 108 ? d100.y + d100.h + 26 : 0).toFixed(1)}`).join(" ")} L ${cx(115)} 1130 L ${cx(85)} 1130 Z`;
const PeakS: React.FC<Now> = ({ now }) => {
  const k = ease(now, T4.up + 0.4, T4.welcome + 0.2);
  const iq = lerp(79.5, 88.5, k);
  const moving = k > 0.01 && k < 0.99;
  const band = ease(now, T4.roughly, T4.roughly + 0.6);
  const n = Math.round(68 * ease(now, T4.roughly + 0.1, T4.roughly + 1.4));
  return (
    <>
      <SafeShot now={now} keys={PK_KEYS} worldW={1920} shot="iq-peak">
        <Curve now={now} />
        {band > 0.01 && <P><g opacity={band}><path d={bandD} fill="#ffd23f" stroke="none" opacity={0.85} /><path d={`M ${cx(85)} ${cy(85) + 5} L ${cx(85)} 1130 M ${cx(115)} ${cy(115) + 5} L ${cx(115)} 1130`} strokeWidth={5} strokeDasharray="18 13" fill="none" /><T x={cx(100)} y={690} t={String(n)} size={170} c={PAL.navy} /><T x={cx(100)} y={768} t="IN EVERY 100" size={44} c={PAL.navy} /><T x={cx(100)} y={816} t="PEOPLE" size={44} c={PAL.navy} /></g></P>}
        <Pill x={cx(85) + 62} y={880} t="85" size={42} p={box(now, T4.falls + 0.3)} fill="#ffffff" />
        <Pill x={cx(115) - 66} y={880} t="115" size={42} p={box(now, T4.falls + 1.4)} fill="#ffffff" />
        <Ethan x={cx(iq)} y={cy(iq) + 6} scale={0.68} facing={1} expression="happy" walkPhase={moving ? now * 9 : undefined} leftArm={14} rightArm={k > 0.99 ? 14 + 46 * vis(now, T4.welcome + 0.2, T4.roughly, 0.3) : 14} />
        <Icon x={262} y={420} p={box(now, T4.thirty - 0.1, T4.roughly - 0.1)} s={1.1}><rect x={-120} y={-58} width={240} height={116} rx={20} fill="#ffffff" /><T x={0} y={26} t="+ 30" size={78} c="#2f8f5b" /></Icon>
        <HostR now={now} x={130} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.peak, T4.roughly - 0.1, "THE PEAK OF THE BELL CURVE", C_GOOD, 1390], [T4.roughly + 0.2, DS.from - 0.7, "ABOUT 68 PERCENT", C_KEY, 1480]]} /></Screen>
    </>
  );
};

// ================================================================== T · TUNED TO THE TYPICAL MIND
const TU = { ethan: 225, board: { x: 420, y: 84, w: 700, h: 770 }, flow: { x: 1490, y: 262, w: 500, h: 281 } } as const;
const tuNeon = [rectProp("tu-board", TU.board.x - 18, TU.board.y - 18, TU.board.w + 36, TU.board.h + 36, 26, NEO.green), frNeon("tu-flow", TU.flow, NEO.gold)];
const DIAL = { x: 770, y: 560, r: 250 } as const;
const tuGate: Fr = { x: DIAL.x, y: 450, w: 440, h: 248 };
const TU_OUT: CamKey = [DT.from, 1.4, DIAL.x, 460];
const TunedT: React.FC<Now> = ({ now }) => {
  const list = 1 - ease(now, T4.answer - 0.2, T4.answer);
  const a = lerp(-70, 0, ease(now, T4.made + 0.2, T4.tuned + 0.2)) + 9 * Math.sin(now * 3) * (1 - ease(now, T4.tuned, T4.tuned + 0.4));
  const tuned = now > T4.tuned + 0.1;
  return (
    <>
      <SafeShot now={now} keys={[[DS.to, 1.0, 960, 540], [DT.from - 0.7, 1.0, 960, 540], TU_OUT]} worldW={1920} shot="iq-tuned">
        <Room w={1920} wall="#d5f3dc" floor="#d9b48c" />
        <L kind="bg"><Glow x={TU.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={tuNeon} />
        <Fl now={now} n={22} f={TU.flow} />
        <P>
          <rect x={TU.board.x} y={TU.board.y} width={TU.board.w} height={TU.board.h} rx={20} fill="#ffffff" />
          {list > 0.01 && <g opacity={list}>
            <T x={770} y={160} t="WHY LIKE THIS?" size={56} c={PAL.navy} />
            {([["ROAD SIGNS", T4.signs, "#d6f2dd"], ["SCHOOLBOOKS", T4.books, "#ffe3a8"], ["MOVIES", T4.movies, "#ffd0dc"], ["SOFTWARE", T4.soft, "#d5e6ff"]] as const).map(([t, q, c], i) => {
              const on = now > q - 0.05;
              return (
                <g key={t} transform={`translate(${604 + (i % 2) * 332} ${344 + Math.floor(i / 2) * 326}) scale(${1 + 0.04 * vis(now, q, q + 0.6, 0.15)})`}>
                  <rect x={-154} y={-150} width={308} height={300} rx={20} fill={on ? c : "#eef1f9"} />
                  {!on && <T x={0} y={40} t="?" size={120} c="#a9b3cf" />}
                  {on && <><g transform="translate(0 -36) scale(1.35)">
                    {i === 0 && <><path d="M -54 62 L -54 -30 M 54 62 L 54 -30" strokeWidth={9} /><rect x={-70} y={-56} width={140} height={74} rx={9} fill="#2f8f5b" /><path d="M -46 -20 L 34 -20 M 16 -38 L 36 -20 L 16 -2" fill="none" stroke="#ffffff" strokeWidth={9} /></>}
                    {i === 1 && <><path d="M 0 -34 Q -34 -56 -74 -44 L -74 44 Q -34 34 0 54 Q 34 34 74 44 L 74 -44 Q 34 -56 0 -34 Z" fill="#ffffff" /><path d="M 0 -34 L 0 54" strokeWidth={5} /><path d="M -56 -20 L -18 -14 M -56 4 L -18 10 M 18 -14 L 56 -20 M 18 10 L 56 4" stroke="#4d92f0" strokeWidth={6} /></>}
                    {i === 2 && <><rect x={-66} y={-22} width={132} height={76} rx={8} fill="#4a5377" /><path d="M -68 -30 L 62 -56 L 66 -34 L -64 -8 Z" fill="#ffffff" /><path d="M -36 -36 L -26 -18 M 0 -43 L 10 -25 M 36 -50 L 46 -32" strokeWidth={10} /><path d="M -14 2 L 22 18 L -14 36 Z" fill="#ffd23f" /></>}
                    {i === 3 && <><rect x={-74} y={-52} width={148} height={96} rx={10} fill="#4a5377" /><rect x={-64} y={-42} width={128} height={76} rx={4} fill="#ffffff" /><rect x={-64} y={-42} width={36} height={76} fill="#4d92f0" /><path d="M -14 -22 L 48 -22 M -14 -2 L 48 -2 M -14 18 L 24 18" stroke="#aab4c8" strokeWidth={7} /><path d="M -90 54 L 90 54" strokeWidth={11} /></>}
                  </g><T x={0} y={124} t={t} size={38} c={PAL.navy} /></>}
                </g>
              );
            })}
          </g>}
          {list < 0.99 && <g opacity={1 - list}>
            <T x={770} y={176} t="TUNED TO" size={64} c={PAL.navy} />
            <path d={`M ${DIAL.x - DIAL.r} ${DIAL.y} A ${DIAL.r} ${DIAL.r} 0 0 1 ${DIAL.x + DIAL.r} ${DIAL.y} Z`} fill="#fff6dc" strokeWidth={5} />
            {[70, 85, 100, 115, 130].map((q, i) => { const g = ((-70 + i * 35) * Math.PI) / 180; const hot = q === 100 && tuned; return <g key={q}><path d={`M ${DIAL.x + Math.sin(g) * 244} ${DIAL.y - Math.cos(g) * 244} L ${DIAL.x + Math.sin(g) * 216} ${DIAL.y - Math.cos(g) * 216}`} strokeWidth={8} /><T x={DIAL.x + Math.sin(g) * 178} y={DIAL.y - Math.cos(g) * 178 + 14} t={String(q)} size={hot ? 56 : 36} c={hot ? "#2f8f5b" : PAL.navy} /></g>; })}
            <path d={`M ${DIAL.x} ${DIAL.y - 14} L ${DIAL.x + Math.sin((a * Math.PI) / 180) * 128} ${DIAL.y - Math.cos((a * Math.PI) / 180) * 128}`} strokeWidth={13} stroke="#d8342c" /><circle cx={DIAL.x} cy={DIAL.y - 8} r={24} fill="#4a5377" />
            <rect x={530} y={640} width={480} height={150} rx={24} fill={tuned ? C_GOOD : "#eef1f9"} /><T x={770} y={738} t={tuned ? "THE TYPICAL MIND" : "?"} size={tuned ? 42 : 80} c={tuned ? PAL.navy : "#a9b3cf"} />
          </g>}
          {/* a radio on a table */}
          <rect x={1230} y={752} width={430} height={26} rx={8} fill="#e0a468" /><path d={`M 1270 778 L 1270 ${FEET - 4} M 1620 778 L 1620 ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
          <path d="M 1510 624 L 1566 548" strokeWidth={8} /><rect x={1300} y={622} width={250} height={128} rx={18} fill="#ff8a5c" /><rect x={1320} y={642} width={112} height={88} rx={10} fill="#fff6dc" />{[662, 686, 710].map((y) => <path key={y} d={`M 1334 ${y} L 1418 ${y}`} stroke="#c98b5c" strokeWidth={7} />)}<g transform={`translate(1492 686) rotate(${a})`}><circle r={34} fill="#ffffff" /><path d="M 0 -8 L 0 -26" strokeWidth={9} stroke="#d8342c" /></g>
        </P>
        <Ethan x={TU.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T4.tuned ? "happy" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={12} />
        <HostR now={now} x={1810} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.signs, T4.books - 0.1, "THE SPACING", undefined], [T4.books, T4.movies - 0.1, "THE PACE", undefined], [T4.movies, T4.soft - 0.3, "THE RHYTHM", undefined], [T4.soft, T4.answer - 0.1, "THE LAYOUT", undefined], [T4.made, DT.from - 0.45, "MADE FOR EVERYBODY", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== U · COFFEE SHOP
const CF = { card: { x: 890, y: 134 }, s: 1.66 } as const;
const CF_OUT: CamKey = [DU.from, 1.4, CAFE.flow.x, CAFE.flow.y];
const Card: React.FC<{ readonly p: number; readonly w?: number; readonly fill?: string; readonly children: React.ReactNode }> = ({ p, w = 620, fill = "#ffffff", children }) => p > 0.01 ? <L kind="overlay"><g transform={`translate(${CF.card.x} ${CF.card.y}) scale(${Math.min(1.03, p)})`} opacity={Math.min(1, p * 1.6)} {...O} strokeWidth={W2}><rect x={-w / 2} y={-80} width={w} height={160} rx={24} fill={fill} />{children}</g></L> : null;
const CafeU: React.FC<Now> = ({ now }) => {
  const fit = ease(now, T4.aligned - 0.5, T4.aligned + 0.2);
  return (
    <>
      <SafeShot now={now} keys={[[DT.to, 1.0, 960, 540], [DU.from - 0.7, 1.0, 960, 540], CF_OUT]} worldW={1920} shot="iq-cafe">
        <Cafe now={now} />
        <Barista x={CAFE.barista} y={FEET} scale={CF.s} facing={-1} expression="happy" leftArm={16 + 3 * Math.sin(now * 1.8)} />
        <CafeCounter />
        {/* a block that slides into a hole of its own shape */}
        <Card p={box(now, DT.to + 0.1, T4.walks - 0.1)}><g transform="translate(-150 0)"><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#4a3a63" /><g transform={`translate(${lerp(170, 0, fit)} 0)`}><rect x={-54} y={-54} width={108} height={108} rx={10} fill="#4fc07f" /></g></g><T x={150} y={18} t={fit > 0.9 ? "IT FITS" : "..."} size={56} c={fit > 0.9 ? PAL.good : "#a9b3cf"} /></Card>
        <Card p={box(now, T4.menu - 0.1, T4.chats - 0.2)} fill="#fff2a8"><T x={0} y={-10} t="12 OPTIONS" size={58} c={PAL.navy} /><T x={0} y={54} t="EASY" size={44} c={PAL.good} /></Card>
        <Card p={box(now, T4.chats + 0.1, T4.tip - 0.15)} fill="#d5f0ff"><circle cx={-150} cy={-8} r={34} fill="#ffd23f" />{Array.from({ length: 8 }, (_, i) => { const g = (i * Math.PI) / 4 + now * 0.5; return <path key={i} d={`M ${-150 + Math.cos(g) * 46} ${-8 + Math.sin(g) * 46} L ${-150 + Math.cos(g) * 60} ${-8 + Math.sin(g) * 60}`} strokeWidth={8} stroke="#ffb52e" />; })}<path d="M -20 40 Q -44 38 -40 12 Q -34 -12 -8 -8 Q 6 -46 48 -34 Q 82 -26 80 2 Q 106 6 100 28 Q 96 42 78 40 Z" fill="#ffffff" /><path d="M 170 -34 Q 206 14 196 34 Q 170 60 146 34 Q 136 14 170 -34 Z" fill="#5bb8f0" /></Card>
        <Card p={box(now, T4.tip, T4.load - 0.15)} fill="#d6f2dd"><T x={0} y={-14} t="$5 + $1 TIP" size={54} c={PAL.navy} /><T x={0} y={56} t={now > T4.tip + 0.9 ? "= $6" : "= ?"} size={58} c={PAL.good} /></Card>
        <Card p={box(now, T4.load + 0.1, T4.unspoken - 1.1)} fill="#ffffff"><rect x={-270} y={42} width={350} height={20} rx={8} fill="#e0a468" />{[0, 1, 2, 3].map((i) => { const q = pop(now, T4.load + 0.5 + i * 0.35); return q > 0.01 ? <g key={i} transform={`translate(${-222 + i * 85} 42) scale(${Math.min(1.05, q)})`}><Cube x={0} y={0} s={70} n={i} /></g> : null; })}<T x={186} y={18} t="IT FITS" size={44} c={PAL.good} /></Card>
        <Card p={box(now, T4.unspoken - 0.6, T4.pace - 1.3)} fill="#ffe3ee"><T x={-40} y={-10} t="UNSPOKEN RULES" size={48} c={PAL.navy} /><T x={-40} y={52} t="NO STRAIN" size={42} c={PAL.good} /></Card>
        <Card p={box(now, T4.pace - 0.9, DU.from - 0.5)} fill="#fff2a8"><T x={-40} y={-10} t="PACE OF THE ROOM" size={42} c={PAL.navy} /><T x={-40} y={52} t="JUST RIGHT" size={42} c={PAL.good} /></Card>
        <Tick x={1144} y={134} ok p={Math.max(box(now, T4.unspoken + 0.5, T4.pace - 1.3), box(now, T4.pace - 0.4, DU.from - 0.5))} s={1.05} />
        <Ethan x={CAFE.ethan} y={FEET} scale={CF.s} facing={1} expression="happy" leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={14 + 30 * vis(now, T4.chats, T4.load, 0.5) + 3 * Math.sin(now * 2.1)} />
        <HostR now={now} x={200} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.level, T4.walks - 0.1, "LIFE AT IQ 100", C_GOOD], [T4.walks, T4.menu - 0.05, "THE COFFEE SHOP", C_KEY], [T4.load, T4.unspoken - 1.1, "THE LOAD FITS HIS WORKBENCH", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== V · THE CAPABLE MACHINE
const MA = { flow: { x: 380, y: 250, w: 500, h: 281 }, brain: 530, board: { x: 760, y: 84, w: 740, h: 540 }, ethan: 1690 } as const;
const maNeon = [frNeon("ma-flow", MA.flow, NEO.orange), rectProp("ma-board", MA.board.x - 18, MA.board.y - 18, MA.board.w + 36, MA.board.h + 36, 26, NEO.blue)];
const tileV = (i: number) => ({ x: 892 + (i % 3) * 238, y: 288 + Math.floor(i / 3) * 218 });
const maGate: Fr = { ...tileV(5), w: 218, h: 200 };
const MA_OUT: CamKey = [DV.from, 1.5, tileV(5).x, tileV(5).y];
const MachineV: React.FC<Now> = ({ now }) => {
  const c0 = MA.board.x + MA.board.w / 2;
  const p1 = 1 - ease(now, T4.machine - 0.75, T4.machine - 0.45);
  return (
    <>
      <SafeShot now={now} keys={[[DU.to, 1.0, 960, 540], [DV.from - 0.65, 1.0, 960, 540], MA_OUT]} worldW={1920} shot="iq-machine">
        <Room w={1920} wall="#ffe9b8" floor="#9cc3e6" />
        <L kind="bg"><Glow x={MA.brain} y={620} r={460} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={maNeon} />
        <Fl now={now} n={24} f={MA.flow} />
        <P>
          <rect x={MA.board.x} y={MA.board.y} width={MA.board.w} height={MA.board.h} rx={20} fill="#ffffff" />
          {p1 > 0.01 && <g opacity={p1}>
            <T x={c0} y={170} t="THE MYTH" size={50} c="#8b93a7" />
            <rect x={c0 - 300} y={226} width={600} height={120} rx={20} fill={C_KEY} /><T x={c0} y={310} t="AVERAGE" size={76} c={PAL.navy} />
            <path d={`M ${c0 - 34} 382 L ${c0 + 34} 382 M ${c0 - 34} 408 L ${c0 + 34} 408`} strokeWidth={13} />
            <rect x={c0 - 300} y={442} width={600} height={120} rx={20} fill="#e3e7f0" /><T x={c0} y={526} t={now > T4.dull - 0.1 ? "DULL" : "?"} size={76} c="#8b93a7" />
          </g>}
          {p1 < 0.99 && <g opacity={1 - p1}>
            <T x={c0} y={156} t="ASTONISHINGLY CAPABLE" size={46} c={PAL.navy} />
            {([["TRADES", T4.trades, "#ffe3a8"], ["BUSINESS", T4.biz, "#d6f2dd"], ["FAMILY", T4.fam, "#ffd0dc"], ["SOCIAL", T4.politics, "#d5e6ff"], ["IRONY + ART", T4.irony, "#e2d5ff"], ["", 1e9, "#fff6dc"]] as const).map(([t, a, c], i) => {
              const on = now > a - 0.05;
              const q = tileV(i);
              return (
                <g key={i} transform={`translate(${q.x} ${q.y}) scale(${1 + 0.05 * vis(now, a, a + 0.5, 0.12)})`}>
                  <rect x={-109} y={-100} width={218} height={200} rx={18} fill={on || i === 5 ? c : "#eef1f9"} />
                  {!on && <T x={0} y={32} t="?" size={92} c="#a9b3cf" />}
                  {on && <><g transform="translate(0 -28)">
                    {i === 0 && <Saw />}
                    {i === 1 && <><rect x={-54} y={-10} width={108} height={58} fill="#ffffff" /><path d="M -62 -46 L 62 -46 L 70 -10 L -70 -10 Z" fill="#ff7f6e" /><path d="M -22 -46 L -24 -10 M 22 -46 L 24 -10" strokeWidth={5} /><rect x={8} y={8} width={28} height={40} fill="#c98b5c" /><rect x={-42} y={6} width={36} height={24} fill="#8fd0ff" /></>}
                    {i === 2 && <g transform="scale(0.95)"><path d={HEART} fill="#ff4d7a" /></g>}
                    {i === 3 && <><circle cx={-42} cy={-24} r={20} fill="#ffffff" /><circle cx={42} cy={-24} r={20} fill="#ffffff" /><circle cx={0} cy={30} r={20} fill="#ffffff" /><path d="M -20 -24 L 20 -24 M -32 -6 L -12 14 M 32 -6 L 12 14" strokeWidth={6} fill="none" /></>}
                    {i === 4 && <><path d="M 2 -48 Q 58 -46 52 2 Q 48 24 24 16 Q 4 10 6 30 Q 6 48 -14 44 Q -58 34 -52 -8 Q -46 -48 2 -48 Z" fill="#fffaf0" />{([[-26, -14, "#ff4d5e"], [0, -28, "#ffd23f"], [27, -14, "#4d92f0"], [-26, 16, "#4fc07f"]] as const).map(([x, y, k]) => <circle key={k} cx={x} cy={y} r={9.5} fill={k} strokeWidth={2} />)}</>}
                  </g><T x={0} y={78} t={t} size={t.length > 9 ? 27 : 33} c={PAL.navy} /></>}
                </g>
              );
            })}
          </g>}
        </P>
        <BenchW x={1130} w={620} y={776} />
        <P>
          {/* on the bench: a toolbox, a till, a family photo */}
          <path d="M 886 722 L 886 698 L 966 698 L 966 722" fill="none" strokeWidth={10} /><rect x={850} y={720} width={152} height={56} rx={8} fill="#ff7f6e" /><rect x={912} y={728} width={28} height={18} rx={4} fill="#ffd23f" />
          <path d="M 1070 776 L 1084 716 L 1184 716 L 1198 776 Z" fill="#8ea0bb" /><rect x={1094} y={676} width={80} height={40} rx={6} fill="#2b3566" /><T x={1134} y={706} t="$" size={32} c="#7cf2c3" />
          <rect x={1280} y={676} width={120} height={100} rx={8} fill="#c98b5c" /><rect x={1292} y={688} width={96} height={76} fill="#fff6dc" />{[1316, 1340, 1364].map((x, i) => <g key={x}><circle cx={x} cy={i === 1 ? 728 : 716} r={i === 1 ? 9 : 12} fill="#ffffff" strokeWidth={2} /><path d={`M ${x - 14} 764 Q ${x - 14} ${i === 1 ? 742 : 732} ${x} ${i === 1 ? 742 : 732} Q ${x + 14} ${i === 1 ? 742 : 732} ${x + 14} 764 Z`} fill={CUBE[i]} strokeWidth={2} /></g>)}
        </P>
        <NoSign x={c0} y={502} r={82} p={box(now, T4.truth, T4.machine - 0.8)} />
        <Brain x={MA.brain} y={FEET} scale={1.15} mood="happy" leftArm={24} rightArm={now > T4.machine ? 60 + 8 * Math.sin(now * 5) : 24} />
        <Ethan x={MA.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T4.truth ? "happy" : "neutral"} leftArm={14} rightArm={14 + 3 * Math.sin(now * 1.7)} />
        <HostR now={now} x={140} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.truth, T4.brain100 - 0.1, "NOT TRUE", C_WARN], [T4.brain100, T4.trades - 0.1, "A CAPABLE MACHINE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== W · CRYSTALLIZED INTELLIGENCE
export const CR = { x: 730, ethan: 232, card: 1390 } as const;
const crNeon = [rectProp("cr-card", CR.card - 288, 96, 576, 414, 28, NEO.purple)];
export const CRY_GATE: Fr = { x: CR.x, y: 560, w: 170, h: 300 };
export const CRY_KEYS: readonly CamKey[] = [[DV.to, 1.0, 960, 540], [CRY_OUT.from - 0.65, 1.0, 960, 540], [CRY_OUT.from, 1.4, CR.x, 560]];
const SHARD = (w: number, h: number) => `M ${-w} 0 L ${-w} ${-h + w * 0.9} L 0 ${-h} L ${w} ${-h + w * 0.9} L ${w} 0 Z`;
export const CrystalW: React.FC<Now> = ({ now }) => {
  const grow = [ease(now, DV.from + 0.2, DV.to + 0.6), ease(now, T4.decades, T4.decades + 0.7), ease(now, T4.cryst, T4.cryst + 0.7), ease(now, T4.know, T4.know + 0.7), ease(now, T4.skills2, T4.skills2 + 0.7)];
  const shards = [[0, 105, 640, "#b69cf5", "#d8c8ff", 0], [-128, 62, 380, "#5bb8f0", "#bfe6ff", -12], [128, 62, 420, "#4fc07f", "#bff3cf", 12], [-206, 44, 230, "#ffb52e", "#ffe3a8", -24], [206, 44, 250, "#ff7f6e", "#ffd0c6", 24]] as const;
  return (
    <>
      <SafeShot now={now} keys={CRY_KEYS} worldW={1920} shot="iq-crystal">
        <Room w={1920} wall="#e6dcff" floor="#8fd0c8" />
        <L kind="bg"><Glow x={CR.x} y={560} r={620} o={1} c="#ffffff" /></L>
        <NeonGroup props={crNeon} />
        <P>
          {[4, 3, 2, 1, 0].map((i) => { const [dx, w, h, c, c2, r] = shards[i]; const k = 0.25 + 0.75 * grow[i]; return <g key={i} transform={`translate(${CR.x + dx} ${FEET - 26}) rotate(${r}) scale(${0.5 + 0.5 * k} ${k})`}><path d={SHARD(w, h)} fill={c} /><path d={`M ${-w * 0.3} 0 L ${-w * 0.3} ${-h + w * 1.15} L 0 ${-h} L ${w * 0.42} ${-h + w * 1.15} L ${w * 0.42} 0 Z`} fill={c2} strokeWidth={2} /></g>; })}
          <ellipse cx={CR.x} cy={FEET - 14} rx={330} ry={34} fill="#c98b5c" />
          <rect x={CR.card - 270} y={114} width={540} height={378} rx={22} fill="#ffffff" />
          <T x={CR.card} y={190} t={now > T4.cryst - 0.1 ? "CRYSTALLIZED" : "DECADES OF"} size={54} c={PAL.navy} /><T x={CR.card} y={252} t={now > T4.cryst - 0.1 ? "INTELLIGENCE" : "?"} size={54} c={PAL.navy} />
          {([["KNOWLEDGE", T4.know, "#d5e6ff"], ["SKILLS", T4.skills2, "#d6f2dd"]] as const).map(([t, a, c], i) => { const on = now > a - 0.05; return <g key={t} transform={`translate(${CR.card - 129 + i * 258} 378)`}><rect x={-118} y={-84} width={236} height={168} rx={18} fill={on ? c : "#eef1f9"} />{on ? <><g transform="translate(0 -24) scale(0.8)">{i === 0 ? <path d="M 0 -34 Q -34 -56 -74 -44 L -74 44 Q -34 34 0 54 Q 34 34 74 44 L 74 -44 Q 34 -56 0 -34 Z M 0 -34 L 0 54" fill="#ffffff" /> : <Saw />}</g><T x={0} y={62} t={t} size={33} c={PAL.navy} /></> : <T x={0} y={30} t="?" size={84} c="#a9b3cf" />}</g>; })}
          {/* ages under the card */}
          <path d="M 1150 640 L 1520 640" strokeWidth={9} stroke="#8b93a7" />
          {[20, 40, 60].map((q, i) => { const on = now > T4.accum + 0.5 + i * 1.4; return <g key={q} transform={`translate(${1150 + i * 185} 640)`}><circle r={46} fill={on ? CUBE[i] : "#ffffff"} /><T x={0} y={16} t={String(q)} size={44} c={on ? "#ffffff" : "#a9b3cf"} /></g>; })}
          <T x={1335} y={742} t="YEARS OLD" size={40} c={PAL.navy} />
        </P>
        <Ethan x={CR.ethan} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={12} />
        <HostR now={now} x={1800} wow={now > T4.cryst && now < T4.know} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.decades, T4.know - 0.1, "IT KEEPS GROWING", C_KEY], [T4.know, CRY_OUT.from - 0.4, "BUILT OVER A LIFETIME", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT4_SCENES = [
  crossScene("iq-dive-truck", WARE_OUT.from, WARE_OUT.to, { outer: WareO, inner: ChairP, portal: g(WARE_KEYS, WARE_OUT.from, WARE_GATE), flash: null }),
  mkScene("iq-chair", WARE_OUT.to, DP.from, ChairP),
  crossScene("iq-dive-terms", DP.from, DP.to, { outer: ChairP, inner: LifeQ, portal: g([CH_OUT], DP.from, CH.flow), flash: null }),
  mkScene("iq-life", DP.to, DQ.from, LifeQ),
  crossScene("iq-dive-craft", DQ.from, DQ.to, { outer: LifeQ, inner: StepsR, portal: g([LI_OUT], DQ.from, LI.f2), flash: null }),
  mkScene("iq-steps", DQ.to, DR.from, StepsR),
  crossScene("iq-dive-stepboard", DR.from, DR.to, { outer: StepsR, inner: PeakS, portal: g([SP_OUT], DR.from, spGate), flash: null }),
  mkScene("iq-peak", DR.to, DS.from, PeakS),
  crossScene("iq-dive-door100", DS.from, DS.to, { outer: PeakS, inner: TunedT, portal: g(PK_KEYS, DS.from, pkGate), flash: null }),
  mkScene("iq-tuned", DS.to, DT.from, TunedT),
  crossScene("iq-dive-dial", DT.from, DT.to, { outer: TunedT, inner: CafeU, portal: g([TU_OUT], DT.from, tuGate), flash: null }),
  mkScene("iq-cafe", DT.to, DU.from, CafeU),
  crossScene("iq-dive-cafe", DU.from, DU.to, { outer: CafeU, inner: MachineV, portal: g([CF_OUT], DU.from, CAFE.flow), flash: null }),
  mkScene("iq-machine", DU.to, DV.from, MachineV),
  crossScene("iq-dive-lasttile", DV.from, DV.to, { outer: MachineV, inner: CrystalW, portal: g([MA_OUT], DV.from, maGate), flash: null }),
  mkScene("iq-crystal", DV.to, CRY_OUT.from, CrystalW),
];

export const ACT4_SFX: SfxCue[] = [
  cue(WARE_OUT.from, "whoosh"), cue(T4.tries + 0.8, "swipe", 0.5), cue(T4.forty, "pop-small"), cue(T4.honest, "pop"), cue(T4.feel, "pop-small"), cue(T4.brain, "click"), cue(T4.rent, "pop"), cue(T4.food, "pop"), cue(T4.job, "pop"), ...[0, 1, 2].map((i) => cue(T4.decode + i * 0.4, "click")), cue(T4.everyone + 0.1, "pop-small"), cue(DP.from, "whoosh"),
  cue(T4.quiet + 0.4, "pop-small"), cue(T4.jobs, "pop"), cue(T4.friends, "pop-small"), cue(T4.family, "heartbeat", 0.45), cue(T4.skills - 0.6, "pop"), ...[0, 1, 2].map((i) => cue(T4.repeat + 0.1 + i * 0.45, "knock", 0.35)), cue(DQ.from, "whoosh"),
  cue(T4.effort, "ding", 0.4), cue(T4.living, "swipe", 0.45), cue(T4.living + 0.6, "pop-small"), cue(T4.living + 1.5, "pop-small"), cue(T4.juggle + 1, "pop"), cue(T4.punish + 0.3, "marker", 0.5), ...[0, 1, 2, 3].map((i) => cue(T4.broken + i * 0.45, i % 2 ? "click" : "pop-small")), cue(DR.from, "whoosh"),
  cue(T4.up + 0.4, "footsteps", 0.4), cue(T4.thirty - 0.1, "pop"), cue(T4.welcome, "sparkle-twinkle", 0.4), cue(T4.roughly, "swipe", 0.5), cue(T4.roughly + 1.4, "ding", 0.4), cue(T4.falls + 0.3, "click"), cue(T4.falls + 1.4, "click"), cue(DS.from, "whoosh"),
  cue(T4.signs, "pop"), cue(T4.books, "pop-small"), cue(T4.movies, "pop"), cue(T4.soft, "pop-small"), cue(T4.answer, "swipe", 0.45), cue(T4.made + 0.4, "clock-tick", 0.4), cue(T4.tuned + 0.1, "ding", 0.45), cue(DT.from, "whoosh"),
  cue(DT.to + 0.1, "pop-small"), cue(T4.aligned + 0.1, "clink", 0.4), cue(T4.walks, "deskbell", 0.3), cue(T4.menu, "pop"), cue(T4.chats + 0.1, "pop-small"), cue(T4.tip, "pop"), cue(T4.tip + 0.9, "click"), ...[0, 1, 2, 3].map((i) => cue(T4.load + 0.5 + i * 0.35, i % 2 ? "pop-small" : "click")), cue(T4.unspoken - 0.6, "pop"), cue(T4.unspoken + 0.5, "click"), cue(T4.pace - 0.9, "swipe", 0.45), cue(T4.pace - 0.4, "pop-small"), cue(DU.from, "whoosh"),
  cue(T4.myth, "pop-small"), cue(T4.dull, "pop"), cue(T4.truth, "marker", 0.5), cue(T4.machine - 0.7, "swipe", 0.45), cue(T4.machine, "sparkle-twinkle", 0.4), cue(T4.trades, "pop"), cue(T4.biz, "pop-small"), cue(T4.fam, "pop"), cue(T4.politics, "pop-small"), cue(T4.irony, "pop"), cue(DV.from, "whoosh"),
  cue(T4.decades, "clink", 0.4), cue(T4.cryst, "clink", 0.4), cue(T4.know, "pop"), cue(T4.skills2, "pop-small"),
];
