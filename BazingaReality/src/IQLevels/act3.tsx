// Story 18.2 · ACT 3 = PART 3 ("An IQ of seventy sits…" → "…before step five is even spoken.") — IQ 70, the amber world.
//  H  STREET — two steps below average, about 2 in 100, not a diagnosis, nothing missing, hidden friction (Flow s11) → into Ethan's head →
//  I  BENCH — working memory = a workbench: hold it while you use it (Flow s12) → through the middle block →
//  J  COWAN — Nelson Cowan, 2001: about four chunks at a time (Flow s13) → through the still →
//  K  SMALL — a smaller bench, new pieces arrive slowly (Flow s14 misses the beat, so it is drawn) → through the form icon →
//  L  FORM — three ordinary errands and one form (Flow s15) → through the portal that times out →
//  M  WALL — annoying for one person, a brick wall for another (Flow s16) → through the wall →
//  N  DOCTOR — fast talk, medical words (Flow s17) → through the eye chart →
//  O  WAREHOUSE — five steps, three hidden assumptions, two steps gone (Flow s18). Part 4 opens with the dive out of here.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CURVE_GATE, CURVE_KEYS, CURVE_OUT, CurveG } from "./act2";
import { HostR } from "./act1";
import { Pill, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Bubble, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Boss, Brain, CAST_S, Cowan, Doctor, Ethan, NameTag, Nora, O, PAL } from "./lib/cast";
import { Glow, NoSign, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { BenchW, CUBE, Cube } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 246;
export const T3 = {
  sits: at("sits two standard", A), below: at("below the statistical", A), roughly: at("roughly the second", A), pop: at("of the population", A), number: at("The number alone", A), diag: at("a diagnosis", A), spec: at("Specialists also", A), manages: at("manages everyday", A), life: at("life", 260), lifeEnd: endOf("manages everyday life", A), and: at("And that life", A), feeling: at("feeling humor", A), humor: at("humor or", A), humanity: at("humanity but", A), hidden: at("hidden friction", A), hiddenEnd: endOf("hidden friction", A),
  concepts: at("concepts in cognitive", A), wm: at("working memory", 275), think: at("Think of working", A), bench: at("mental workbench", 278), small: at("the small temporary", A), hold: at("hold information", A), manip: at("manipulate it", A), manipEnd: endOf("manipulate it", A),
  y2001: at("In 2001", A), nelson: at("Nelson Cowan", A), published: at("published a landmark", A), avg: at("average adults core", A), surpr: at("surprisingly small", A), four: at("about four meaningful", A), timeEnd: endOf("of information at a time", A),
  around: at("At an IQ around", A), smaller: at("smaller on average", A), pieces: at("new pieces", A), sorted: at("sorted onto", A), slowEnd: endOf("more slowly", A), imagine: at("Now imagine walking", A), modern: at("modern twenty", A), withS: at("with a smaller mental", A), withEnd: endOf("a smaller mental workbench", A),
  world: at("The world is not", A), designed: at("designed for you", A), ordinary: at("Think about something", A), licence: at("drivers license", A), health: at("health insurance", A), lease: at("signing a lease", A), form: at("A single government", A), line: at("line four", A), para: at("with an exception", A), calc: at("calculate a monthly", A), pdf: at("a PDF under", A), portal: at("a portal that", A), ten: at("after ten minutes", A), tenEnd: endOf("after ten minutes", A),
  avgP: at("For someone with", A), annoy: at("annoying", 340), him: at("For someone at", A), brick: at("a brick wall", A), brickEnd: endOf("a brick wall", A),
  paper: at("isnt just on", A), woven: at("It is woven", A), doctor: at("When a doctor", A), quickly: at("quickly using", A), jargon: at("medical jargon", A), jargonEnd: endOf("medical jargon", A),
  boss: at("or a boss", A), five: at("a five step", A), three: at("three unspoken", A), s1: at("Just finish", A), s2: at("unless Sarah", A), s3: at("in which case", A), s4: at("before the truck", A), first: at("the first two", 366), off: at("off the workbench", 366), step5: at("step five", 368), end: endOf("is even spoken", 368),
};
/** Part 4 opens with the dive out of the warehouse. */
export const WARE_OUT = { from: T3.end + 0.03, to: T3.end + 0.98 };
export const ACT3_END = WARE_OUT.from;

const DH = { from: T3.hiddenEnd + 0.03, to: T3.hiddenEnd + 0.98 };
const DI = { from: T3.manipEnd + 0.03, to: T3.manipEnd + 0.98 };
const DJ = { from: T3.timeEnd + 0.03, to: T3.timeEnd + 0.98 };
const DK = { from: T3.withEnd + 0.03, to: T3.withEnd + 0.98 };
const DL = { from: T3.tenEnd + 0.02, to: T3.tenEnd + 0.97 };
const DM = { from: T3.brickEnd + 0.02, to: T3.brickEnd + 0.97 };
const DN = { from: T3.jargonEnd + 0.02, to: T3.jargonEnd + 0.97 };

const HEAD_Y = FEET - 318 * CAST_S;
const W2 = 2.8;
const HEART = "M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z";
const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = W2 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
/** a block with a word on it (origin = middle of its bottom edge) */
const Word: React.FC<{ readonly x: number; readonly y: number; readonly n: number; readonly t: string; readonly s?: number; readonly size?: number; readonly rot?: number }> = ({ x, y, n, t, s = 110, size = 36, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}><rect x={-s / 2} y={-s} width={s} height={s} rx={13} fill={CUBE[n % 5]} /><rect x={-s / 2 + 9} y={-s * 0.72} width={s - 18} height={s * 0.44} rx={8} fill="#ffffff" strokeWidth={2} /><T x={0} y={-s * 0.5 + size * 0.36} t={t} size={size} c={PAL.navy} /></g>
);
const FormIcon: React.FC = () => <><rect x={-38} y={-50} width={76} height={100} rx={7} fill="#ffffff" /><path d="M -20 -24 L 20 -24 M -20 0 L 20 0 M -20 24 L 8 24" stroke="#4d92f0" strokeWidth={6} /></>;
const ClockIcon: React.FC = () => <><circle r={48} fill="#ffe27a" /><path d="M 0 -28 L 0 0 L 22 12" fill="none" strokeWidth={7} /></>;

// ================================================================== H · STREET
const ST = { ethan: 222, board: { x: 400, y: 92, w: 740, h: 520 }, flow: { x: 1500, y: 270, w: 520, h: 293 } } as const;
const stNeon = [rectProp("st-board", ST.board.x - 18, ST.board.y - 18, ST.board.w + 36, ST.board.h + 36, 28, NEO.orange), frNeon("st-flow", ST.flow, NEO.cyan)];
const ST_OUT: CamKey = [DH.from, 1.5, ST.ethan, HEAD_Y];
const ST_KEYS: readonly CamKey[] = [[CURVE_OUT.to, 1.0, 960, 540], [DH.from - 0.5, 1.0, 960, 540], ST_OUT];
const HOUSES = [[-90, 330, 470, "#ffd9a0"], [240, 330, 610, "#ffc9ba"], [570, 380, 540, "#d6ebb8"], [950, 300, 640, "#ffe08a"], [1250, 400, 560, "#d9ccff"], [1650, 360, 650, "#ffd0dc"]] as const;
const hx = (q: number) => 770 + (q - 100) * 6.5;
const hy = (q: number) => 486 - 250 * Math.exp(-((q - 100) ** 2) / 450);
const hillD = (a: number, b: number) => Array.from({ length: 49 }, (_, i) => { const q = a + ((b - a) * i) / 48; return `${i ? "L" : "M"} ${hx(q).toFixed(1)} ${hy(q).toFixed(1)}`; }).join(" ");
const HILL = hillD(52, 148);
const StreetH: React.FC<Now> = ({ now }) => {
  const pg = (a: number, b: number) => vis(now, a + 0.06, b - 0.2, 0.2);
  const s1 = ease(now, T3.sits + 0.3, T3.sits + 0.9);
  const s2 = ease(now, T3.sits + 1.0, T3.sits + 1.6);
  const mood = now > T3.hidden - 0.4 ? "worried" : now > T3.and ? "happy" : "neutral";
  return (
    <>
      <SafeShot now={now} keys={ST_KEYS} worldW={1920} shot="iq-street">
        <Room w={1920} wall="#c9edff" floor="#e8d5b0" />
        <L kind="bg">
          <g {...O} strokeWidth={2.4}>
            {HOUSES.map(([x, w, h, c]) => (
              <g key={x}>
                <rect x={x} y={FEET - 24 - h} width={w} height={h} fill={c} />
                {Array.from({ length: Math.floor(h / 150) }, (_, r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={x + w * (0.16 + k * 0.27)} y={FEET - h + 20 + r * 146} width={w * 0.15} height={74} rx={5} fill="#ffffff" fillOpacity={0.75} stroke="none" />))}
              </g>
            ))}
            <rect x={-100} y={FEET - 24} width={2120} height={24} fill="#fffaf0" />
          </g>
        </L>
        <P>{[480, 1060].map((x) => <rect key={x} x={x - 13} y={600} width={26} height={FEET - 604} fill="#c98b5c" />)}{[480, 1060].map((x) => <path key={x} d={`M ${x - 74} ${FEET - 2} Q ${x - 84} ${FEET - 48} ${x - 40} ${FEET - 46} Q ${x - 20} ${FEET - 82} ${x + 16} ${FEET - 58} Q ${x + 62} ${FEET - 66} ${x + 66} ${FEET - 2} Z`} fill="#7ccf86" />)}</P>
        <NeonGroup props={stNeon} />
        <Fl now={now} n={11} f={ST.flow} />
        <L kind="props">
          <rect x={ST.board.x} y={ST.board.y} width={ST.board.w} height={ST.board.h} rx={20} fill="#ffffff" {...O} strokeWidth={W2} />
          {/* 1 · two steps below the average */}
          <g opacity={1 - ease(now, T3.roughly - 0.3, T3.roughly - 0.1)} {...O} strokeWidth={3}>
            <T x={770} y={160} t="TWO STEPS DOWN" size={50} c={PAL.navy} />
            <path d="M 440 486 L 1100 486" strokeWidth={5} />
            <path d={HILL} fill="none" stroke="#2f7fe0" strokeWidth={12} />
            {[70, 85, 100].map((q) => <g key={q}><path d={`M ${hx(q)} 478 L ${hx(q)} 496`} strokeWidth={5} /><T x={hx(q)} y={544} t={String(q)} size={q === 85 ? 38 : 46} c={q === 70 ? "#e07b00" : PAL.navy} /></g>)}
            {([[100, 85, s1], [85, 70, s2]] as const).map(([a, b, k]) => k > 0.05 ? <g key={a}><path d={`M ${hx(a)} 452 L ${lerp(hx(a), hx(b), k)} 452`} stroke="#ff8a1f" strokeWidth={13} fill="none" /><path d={`M ${lerp(hx(a), hx(b), k) + 20} 430 L ${lerp(hx(a), hx(b), k)} 452 L ${lerp(hx(a), hx(b), k) + 20} 474`} stroke="#ff8a1f" strokeWidth={11} fill="none" /></g> : null)}
            <circle cx={hx(70)} cy={hy(70)} r={15 * Math.min(1.1, pop(now, T3.sits + 1.5))} fill="#ffb52e" />
          </g>
          {/* 2 · about 2 in 100 */}
          <g opacity={pg(T3.roughly - 0.15, T3.number)} {...O} strokeWidth={2.2}>
            <T x={770} y={166} t="ABOUT 2 IN 100" size={54} c={PAL.navy} />
            {Array.from({ length: 100 }, (_, i) => {
              const on = i < 2 && now > T3.roughly + 0.7;
              const k = on ? 1.12 + 0.08 * Math.sin(now * 7) : 1;
              return <g key={i} transform={`translate(${442 + (i % 20) * 34.5} ${238 + Math.floor(i / 20) * 72}) scale(${k})`}><path d="M -13 30 Q -13 8 0 8 Q 13 8 13 30 Z" fill={on ? "#ffb52e" : "#dfe6f5"} /><circle cy={-4} r={11} fill={on ? "#ffb52e" : "#dfe6f5"} /></g>;
            })}
          </g>
          {/* 3 · a number is not a diagnosis */}
          <g opacity={pg(T3.number - 0.15, T3.and)} {...O} strokeWidth={W2}>
            <circle cx={520} cy={222} r={88} fill="#ffe3a8" /><T x={520} y={256} t="70" size={96} c={PAL.navy} />
            {now > T3.diag - 0.9 && <path d="M 644 202 L 726 202 M 644 242 L 726 242 M 710 172 L 660 272" stroke="#d8342c" strokeWidth={14} fill="none" />}
            <g opacity={ease(now, T3.diag - 0.2, T3.diag + 0.1)}><rect x={756} y={166} width={350} height={112} rx={18} fill={C_WARN} /><T x={931} y={241} t="DIAGNOSIS" size={54} c={PAL.navy} /></g>
            <T x={770} y={366} t="EVERYDAY LIFE" size={46} c={PAL.navy} o={ease(now, T3.spec, T3.spec + 0.3)} />
            {[0, 1, 2].map((i) => { const k = pop(now, T3.manages - 0.9 + i * 0.5); return (
              <g key={i} transform={`translate(${550 + i * 220} 486)`}>
                <rect x={-96} y={-86} width={192} height={172} rx={18} fill={["#ffe0c2", "#d6f2dd", "#d5e6ff"][i]} />
                {k < 0.6 && <T x={0} y={28} t="?" size={78} c="#a9b3cf" />}
                {k >= 0.6 && <g transform={`scale(${Math.min(1.06, k)})`}>
                  {i === 0 && <><rect x={-46} y={-14} width={92} height={54} rx={10} fill="#ff7f6e" /><path d="M -46 2 L -68 2 M 46 2 L 68 2" strokeWidth={10} /><path d="M -20 -28 q -10 -14 0 -28 M 16 -28 q -10 -14 0 -28" fill="none" stroke="#8b93a7" strokeWidth={6} /></>}
                  {i === 1 && <><ellipse cx={0} cy={36} rx={50} ry={16} fill="#ffc72e" /><ellipse cx={0} cy={18} rx={50} ry={16} fill="#ffc72e" /><ellipse cx={0} cy={0} rx={50} ry={16} fill="#ffd75e" /><T x={0} y={-26} t="$" size={48} c="#2f8f5b" /></>}
                  {i === 2 && <><rect x={-62} y={-42} width={124} height={74} rx={12} fill="#ffd23f" /><rect x={-50} y={-30} width={28} height={28} rx={4} fill="#ffffff" /><rect x={-14} y={-30} width={28} height={28} rx={4} fill="#ffffff" /><rect x={22} y={-30} width={28} height={28} rx={4} fill="#ffffff" /><circle cx={-32} cy={34} r={14} fill="#4a5377" /><circle cx={32} cy={34} r={14} fill="#4a5377" /></>}
                </g>}
              </g>); })}
          </g>
          {/* 4 · nothing human is missing */}
          <g opacity={ease(now, T3.and - 0.1, T3.and + 0.1)} {...O} strokeWidth={W2}>
            <T x={770} y={176} t="NOTHING MISSING" size={54} c={PAL.navy} />
            {([["FEELING", T3.feeling, "#ffd0dc"], ["HUMOR", T3.humor, "#fff0a8"], ["HUMANITY", T3.humanity, "#d6f2dd"]] as const).map(([t, a, c], i) => {
              const on = now > a - 0.05;
              return (
                <g key={t} transform={`translate(${536 + i * 234} 386) scale(${1 + 0.05 * vis(now, a, a + 0.6, 0.15)})`}>
                  <rect x={-108} y={-140} width={216} height={280} rx={20} fill={on ? c : "#eef1f9"} />
                  {!on && <T x={0} y={26} t="?" size={100} c="#a9b3cf" />}
                  {on && <><g transform="translate(0 -42)">
                    {i === 0 && <path d={HEART} fill="#ff4d7a" transform={`scale(${1.3 + 0.06 * Math.sin(now * 6)})`} />}
                    {i === 1 && <><circle r={62} fill="#ffd23f" /><path d="M -34 -10 q 12 -18 24 0 M 10 -10 q 12 -18 24 0" fill="none" strokeWidth={7} /><path d="M -34 12 Q 0 58 34 12 Z" fill="#ffffff" /></>}
                    {i === 2 && <>{[-34, 34].map((d) => <g key={d} transform={`translate(${d} 4)`}><path d="M -30 58 Q -30 12 0 12 Q 30 12 30 58 Z" fill={d < 0 ? "#ff8a5c" : "#4d92f0"} /><circle cy={-20} r={25} fill="#ffffff" /></g>)}</>}
                  </g><T x={0} y={106} t={t} size={36} c={PAL.navy} /></>}
                </g>
              );
            })}
          </g>
        </L>
        {[<FormIcon key="f" />, <ClockIcon key="c" />, <g key="s"><path d="M 0 -52 L 50 0 L 0 52 L -50 0 Z" fill="#ffd9d2" /><T x={0} y={24} t="!" size={66} c="#d8342c" /></g>].map((ic, i) => (
          <Icon key={i} x={610 + i * 160} y={748} p={box(now, T3.hidden - 0.72 + i * 0.2)} s={1.2}><g opacity={0.62} strokeDasharray="12 8">{ic}</g></Icon>
        ))}
        <Ethan x={ST.ethan} y={FEET} scale={CAST_S} facing={1} expression={mood} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={14 + 3 * Math.sin(now * 1.9)} />
        <HostR now={now} x={1780} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.sits, T3.roughly - 0.1, "15 + 15 POINTS BELOW AVERAGE", C_KEY], [T3.diag, T3.spec - 0.1, "A NUMBER IS NOT A DIAGNOSIS", C_WARN], [T3.feeling, T3.hidden - 0.5, "A FULL HUMAN LIFE", C_GOOD], [T3.hidden - 0.3, DH.from - 0.05, "HIDDEN FRICTION", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== I · BENCH (inside the mind)
const BN = { brain: 285, x: 800, y: 692, flow: { x: 1480, y: 280, w: 560, h: 315 } } as const;
const bnNeon = [rectProp("bn-board", 512, 78, 576, 374, 26, NEO.pink), frNeon("bn-flow", BN.flow, NEO.gold)];
const bnGate: Fr = { x: BN.x, y: BN.y - 55, w: 110, h: 110 };
const BN_OUT: CamKey = [DI.from, 1.6, BN.x, BN.y - 60];
const BenchI: React.FC<Now> = ({ now }) => {
  const m = ease(now, T3.manip - 0.35, T3.manip + 0.55);
  const lift = Math.sin(m * Math.PI) * 116;
  const drop = (t: number) => { const p = pop(now, t); return { y: BN.y - 170 * Math.max(0, 1 - p), o: Math.min(1, p * 2) }; };
  const b = [drop(T3.think + 0.7), drop(T3.bench), drop(T3.small + 0.6)];
  return (
    <>
      <SafeShot now={now} keys={[[DH.to, 1.0, 960, 540], [DI.from - 0.75, 1.0, 960, 540], BN_OUT]} worldW={1920} shot="iq-bench">
        <Room w={1920} wall="#ffd9e8" floor="#8fd3cf" />
        <L kind="bg"><path d={`M -100 ${FEET - 24} L -100 330 Q 60 -60 960 -70 Q 1860 -60 2020 330 L 2020 ${FEET - 24} Z`} fill="#fff0f6" stroke="#f3a9c3" strokeWidth={10} /><Glow x={BN.x} y={560} r={520} o={0.8} c="#fff3b8" /></L>
        <NeonGroup props={bnNeon} />
        <Fl now={now} n={12} f={BN.flow} />
        <P>
          <rect x={530} y={96} width={540} height={338} rx={18} fill="#ffffff" />
          <g opacity={1 - ease(now, T3.wm - 0.25, T3.wm - 0.05)}><T x={800} y={166} t="COGNITIVE" size={48} c={PAL.navy} /><T x={800} y={220} t="PSYCHOLOGY" size={48} c={PAL.navy} /><T x={800} y={384} t="?" size={150} c="#ff7fae" /></g>
          <g opacity={ease(now, T3.wm - 0.05, T3.wm + 0.15)}>
            <T x={800} y={164} t="WORKING MEMORY" size={50} c={PAL.navy} />
            {([["HOLD IT", T3.hold, "#ffe3a8"], ["USE IT", T3.manip, "#d5e6ff"]] as const).map(([t, a, c], i) => {
              const on = now > a - 0.1;
              return (
                <g key={t} transform={`translate(${672 + i * 256} 302) scale(${1 + 0.05 * vis(now, a, a + 0.7, 0.15)})`}>
                  <rect x={-114} y={-102} width={228} height={204} rx={18} fill={on ? c : "#eef1f9"} />
                  {!on && <T x={0} y={30} t="?" size={90} c="#a9b3cf" />}
                  {on && i === 0 && <g transform="translate(0 -26)"><rect x={-26} y={-52} width={52} height={52} rx={8} fill={CUBE[0]} /><path d="M -66 4 L 66 4 L 56 32 L -56 32 Z" fill="#e0a468" /></g>}
                  {on && i === 1 && <g transform="translate(0 -26)"><rect x={-66} y={-20} width={46} height={46} rx={8} fill={CUBE[0]} /><rect x={20} y={-20} width={46} height={46} rx={8} fill={CUBE[1]} /><path d="M -42 -34 Q 0 -66 40 -34 M 22 -36 L 42 -32 L 40 -54" fill="none" strokeWidth={8} stroke="#d8342c" /></g>}
                  {on && <T x={0} y={76} t={t} size={40} c={PAL.navy} />}
                </g>
              );
            })}
          </g>
        </P>
        <BenchW x={BN.x} w={540} y={BN.y} />
        {[0, 1, 2].map((i) => <Slot key={i} x={BN.x - 160 + i * 160} y={BN.y - 55} w={108} h={106} on={b[i].o < 0.02} s={54} />)}
        <P>
          {b[1].o > 0.02 && <g opacity={b[1].o}><Word x={BN.x + 160 * m} y={b[1].y - lift} n={1} t="LEFT" /></g>}
          {b[0].o > 0.02 && <g opacity={b[0].o}><Word x={BN.x - 160} y={b[0].y} n={0} t="3 PM" /></g>}
          {b[2].o > 0.02 && <g opacity={b[2].o}><Word x={BN.x + 160 - 160 * m} y={b[2].y} n={2} t="MILK" /></g>}
        </P>
        <Brain x={BN.brain} y={FEET} scale={1.5} mood="happy" leftArm={22 + 3 * Math.sin(now * 1.8)} rightArm={now > T3.think ? 78 + 5 * Math.sin(now * 3.2) : 24} />
        <HostR now={now} x={1760} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.bench, T3.small - 0.1, "YOUR MENTAL WORKBENCH", C_KEY], [T3.small, DI.from - 0.5, "SMALL AND TEMPORARY", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== J · COWAN, 2001
const CO = { x: 270, bench: 1015, y: 660, flow: { x: 1560, y: 270, w: 480, h: 270 }, j: { x: 600, y: 322, w: 290, h: 400 } } as const;
const coNeon = [rectProp("co-journal", CO.j.x - CO.j.w / 2 - 18, CO.j.y - CO.j.h / 2 - 18, CO.j.w + 36, CO.j.h + 36, 20, NEO.blue), frNeon("co-flow", CO.flow, NEO.purple)];
const CO_OUT: CamKey = [DJ.from, 1.35, CO.flow.x, CO.flow.y];
const CowanJ: React.FC<Now> = ({ now }) => {
  const jp = pop(now, T3.published);
  const ghosts = vis(now, T3.avg - 0.1, T3.surpr - 0.1, 0.35);
  const card = pop(now, T3.surpr);
  return (
    <>
      <SafeShot now={now} keys={[[DI.to, 1.0, 960, 540], [DJ.from - 0.7, 1.0, 960, 540], CO_OUT]} worldW={1920} shot="iq-cowan">
        <Room w={1920} wall="#d9ccff" floor="#f0c08c" />
        <L kind="bg"><Glow x={CO.bench} y={460} r={480} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={coNeon} />
        <Fl now={now} n={13} f={CO.flow} />
        <Slot x={CO.j.x} y={CO.j.y} w={CO.j.w} h={CO.j.h} on={jp <= 0.01} s={150} />
        {jp > 0.01 && <P><g transform={`translate(${CO.j.x} ${CO.j.y}) scale(${Math.min(1.04, jp)})`}><rect x={-145} y={-200} width={290} height={400} rx={12} fill="#2f6fd0" /><rect x={-145} y={-200} width={26} height={400} rx={8} fill="#2457a8" /><T x={12} y={-122} t="BEHAVIORAL" size={34} c="#ffffff" /><T x={12} y={-78} t="AND BRAIN" size={34} c="#ffffff" /><T x={12} y={-34} t="SCIENCES" size={34} c="#ffffff" /><rect x={-86} y={4} width={196} height={100} rx={12} fill="#ffe27a" /><T x={12} y={74} t="2001" size={62} c={PAL.navy} /><T x={12} y={158} t="REVIEW" size={38} c="#ffe27a" /></g></P>}
        <BenchW x={CO.bench} w={560} y={CO.y} />
        <Slot x={CO.bench} y={300} w={330} h={330} on={now < T3.avg - 0.1} s={150} />
        {ghosts > 0.01 && <P><g opacity={ghosts}>{Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${CO.bench - 165 + (i % 4) * 110} ${206 + Math.floor(i / 4) * 116 + 8 * Math.sin(now * 2.4 + i * 1.3)}) rotate(${8 * Math.sin(now * 1.7 + i)})`}><rect x={-39} y={-39} width={78} height={78} rx={11} fill={CUBE[i % 5]} fillOpacity={0.5} strokeDasharray="12 8" /></g>)}</g></P>}
        {card > 0.01 && <P><g transform={`translate(${CO.bench} 292) scale(${Math.min(1.04, card)})`}><rect x={-190} y={-180} width={380} height={330} rx={24} fill="#ffffff" /><T x={0} y={-104} t={now > T3.four ? "ABOUT" : "ONLY"} size={52} c={PAL.navy} />{now > T3.four ? <T x={0} y={106} t="4" size={220} c="#d8342c" /> : <T x={0} y={84} t="?" size={170} c="#a9b3cf" />}</g></P>}
        {[0, 1, 2, 3].map((i) => <Slot key={i} x={CO.bench - 189 + i * 126} y={CO.y - 52} w={100} h={100} on={pop(now, T3.four + 0.1 + i * 0.42) <= 0.01} s={50} />)}
        <P>{[0, 1, 2, 3].map((i) => { const p = pop(now, T3.four + 0.1 + i * 0.42); return p > 0.01 ? <g key={i} opacity={Math.min(1, p * 2)} transform={`translate(0 ${-110 * Math.max(0, 1 - p)})`}><Cube x={CO.bench - 189 + i * 126} y={CO.y} s={104} n={i} /><T x={CO.bench - 189 + i * 126} y={CO.y - 26} t={String(i + 1)} size={62} c="#ffffff" /></g> : null; })}</P>
        <Cowan x={CO.x} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={12 + 3 * Math.sin(now * 1.9)} />
        <NameTag x={CO.x} y={118} name="NELSON COWAN" sub="PSYCHOLOGIST" p={box(now, T3.nelson)} />
        <HostR now={now} x={1770} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.y2001, T3.avg - 0.1, "2001: A LANDMARK REVIEW", C_KEY], [T3.avg, T3.surpr - 0.1, "THE AVERAGE ADULT", undefined], [T3.surpr, T3.four - 0.05, "SURPRISINGLY SMALL", C_WARN], [T3.four, DJ.from - 0.5, "FOUR CHUNKS AT A TIME", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== K · SMALL bench | the average one
const KS = { small: 480, ethan: 850, big: 1335, y: 650, belt: 470, board: { x: 1050, y: 92, w: 570, h: 400 } } as const;
const ksNeon = [rectProp("ks-board", KS.board.x - 18, KS.board.y - 18, KS.board.w + 36, KS.board.h + 36, 26, NEO.cyan), rectProp("ks-tools", 102, 88, 516, 262, 22, NEO.orange)];
const tile = (i: number) => ({ x: 1150 + (i % 3) * 185, y: 262 + Math.floor(i / 3) * 148 });
const ksGate: Fr = { ...tile(0), w: 150, h: 130 };
const KS_OUT: CamKey = [DK.from, 1.6, tile(0).x, tile(0).y];
const SmallK: React.FC<Now> = ({ now }) => {
  // belt cubes: the first one creeps along and drops onto the bench, the second does the same and pushes one off
  const go = (a: number, b: number) => Math.min(1, Math.max(0, (now - a) / (b - a)));
  const a1 = go(DJ.to, T3.slowEnd - 0.1);
  const f1 = ease(now, T3.slowEnd - 0.1, T3.slowEnd + 0.3);
  const a2 = go(T3.slowEnd, T3.withS + 0.2);
  const f2 = ease(now, T3.withS + 0.2, T3.withS + 0.6);
  const off = ease(now, T3.withS + 0.5, T3.withS + 1.05);
  const belt = (k0: number, k: number, f: number) => ({ x: lerp(lerp(k0, 292, k), 424, f), y: lerp(KS.belt, KS.y, f * f), r: 0 });
  const c1 = belt(208, a1, f1);
  const c2 = belt(104, a2, f2);
  return (
    <>
      <SafeShot now={now} keys={[[DJ.to, 1.0, 960, 540], [DK.from - 0.75, 1.0, 960, 540], KS_OUT]} worldW={1920} shot="iq-small">
        <Room w={1920} wall="#ffe0b8" floor="#a9c8e8" />
        <L kind="bg"><Glow x={KS.small} y={600} r={420} o={0.8} c="#fff6cf" /></L>
        <NeonGroup props={ksNeon} />
        <P>
          <rect x={120} y={106} width={480} height={226} rx={14} fill="#7fc4b8" />
          <g transform="translate(210 218)"><rect x={-10} y={-34} width={20} height={106} rx={7} fill="#c98b5c" /><path d="M -44 -62 L 40 -62 Q 58 -54 40 -30 L -44 -30 Z" fill="#c0c7d4" /></g>
          <g transform="translate(360 218)"><path d="M -24 -66 L 24 -66 L 14 72 L -14 72 Z" fill="#c0c7d4" /><rect x={-20} y={-76} width={40} height={52} rx={10} fill="#ff7f6e" /></g>
          <g transform="translate(505 218)"><circle cy={-40} r={24} fill="none" strokeWidth={17} /><circle cy={-40} r={24} fill="none" stroke="#c0c7d4" strokeWidth={11} /><rect x={-10} y={-18} width={20} height={92} rx={8} fill="#c0c7d4" /></g>
          <path d={`M 94 ${KS.belt + 34} L 94 ${FEET - 4} M 270 ${KS.belt + 34} L 270 ${FEET - 4}`} strokeWidth={22} stroke="#8ea0bb" />
          <rect x={52} y={KS.belt} width={288} height={36} rx={18} fill="#4a5377" />{[76, 136, 196, 256, 316].map((x) => <g key={x} transform={`translate(${x} ${KS.belt + 18}) rotate(${now * 60})`}><circle r={11} fill="#c0c7d4" strokeWidth={2} /><path d="M -7 0 L 7 0" strokeWidth={2.4} /></g>)}
        </P>
        <BenchW x={KS.small} w={270} y={KS.y} />
        <BenchW x={KS.big} w={540} y={KS.y} />
        <P>
          <g transform={`translate(${536 + 112 * f2 + 26 * off} ${lerp(KS.y, FEET + 4, off * off) - 46}) rotate(${90 * off})`}><Cube x={0} y={46} s={92} n={0} /></g>
          <Cube x={c1.x + 112 * f2} y={c1.y} s={92} n={1} />
          <Cube x={c2.x} y={c2.y} s={92} n={2} />
          {[0, 1, 2, 3].map((i) => <Cube key={i} x={KS.big - 186 + i * 124} y={KS.y} s={92} n={i} />)}
          <rect x={KS.board.x} y={KS.board.y} width={KS.board.w} height={KS.board.h} rx={20} fill="#ffffff" />
          <T x={KS.board.x + KS.board.w / 2} y={158} t="TODAY'S WORLD" size={50} c={PAL.navy} />
          {Array.from({ length: 6 }, (_, i) => {
            const p = pop(now, T3.imagine + 0.5 + i * 0.48);
            const q = tile(i);
            return (
              <g key={i} transform={`translate(${q.x} ${q.y})`}>
                <rect x={-75} y={-65} width={150} height={130} rx={16} fill={p > 0.3 ? ["#d5e6ff", "#ffe3a8", "#d6f2dd", "#ffd0c6", "#e2d5ff", "#fff0a8"][i] : "#eef1f9"} />
                {p <= 0.3 && <T x={0} y={24} t="?" size={66} c="#a9b3cf" />}
                {p > 0.3 && <g transform={`scale(${Math.min(1.06, p)})`}>
                  {i === 0 && <FormIcon />}
                  {i === 1 && <><T x={0} y={-6} t="PIN" size={42} c={PAL.navy} />{[-42, -14, 14, 42].map((d) => <circle key={d} cx={d} cy={26} r={9} fill={PAL.navy} />)}</>}
                  {i === 2 && <><rect x={-44} y={-44} width={88} height={88} rx={6} fill="#ffffff" />{([[-34, -34], [10, -34], [-34, 10]] as const).map(([x, y]) => <g key={`${x}${y}`}><rect x={x} y={y} width={24} height={24} fill={PAL.navy} /><rect x={x + 8} y={y + 8} width={8} height={8} fill="#ffffff" stroke="none" /></g>)}{([[10, 10], [24, 10], [10, 24], [24, 24]] as const).map(([x, y], k) => k % 3 ? null : <rect key={`${x}${y}`} x={x} y={y} width={12} height={12} fill={PAL.navy} stroke="none" />)}</>}
                  {i === 3 && <><rect x={-28} y={-50} width={56} height={100} rx={10} fill="#4a5377" /><rect x={-21} y={-38} width={42} height={70} rx={4} fill="#8fd0ff" /><circle cx={30} cy={-44} r={17} fill="#ff4d5e" /><T x={30} y={-35} t="9" size={26} c="#ffffff" /></>}
                  {i === 4 && <g transform="scale(0.95)"><ClockIcon /></g>}
                  {i === 5 && <><path d="M -58 -32 L 58 -32 L 58 -12 Q 42 0 58 12 L 58 32 L -58 32 L -58 12 Q -42 0 -58 -12 Z" fill="#ffffff" /><T x={0} y={15} t="B 47" size={38} c={PAL.navy} /></>}
                </g>}
              </g>
            );
          })}
        </P>
        <Pill x={KS.small} y={780} t="IQ 70" size={32} p={box(now, T3.around + 0.6)} fill={C_KEY} />
        <Pill x={KS.big} y={780} t="AVERAGE" size={40} p={box(now, T3.smaller)} fill="#ffffff" />
        <Ethan x={KS.ethan} y={FEET} scale={CAST_S} facing={now > T3.imagine ? 1 : -1} expression={now > T3.withS ? "worried" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={14 + 6 * vis(now, T3.imagine, T3.withS, 0.5)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.smaller, T3.pieces - 0.1, "SMALLER, ON AVERAGE", C_KEY], [T3.pieces, T3.imagine - 0.1, "NEW PIECES ARRIVE SLOWLY", undefined], [T3.modern, T3.withS - 0.1, "THE 21ST CENTURY", C_WARN], [T3.withS, DK.from - 0.45, "SOMETHING FALLS OFF", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== L · ONE FORM
const FO = { ethan: 235, form: { x: 430, y: 84, w: 670, h: 770 }, flow: { x: 1470, y: 250, w: 480, h: 270 }, pc: { x: 1440, y: 590, w: 330, h: 208 } } as const;
const foNeon = [rectProp("fo-form", FO.form.x - 18, FO.form.y - 18, FO.form.w + 36, FO.form.h + 36, 26, NEO.pink), frNeon("fo-flow", FO.flow, NEO.orange)];
const foGate: Fr = { x: FO.pc.x, y: FO.pc.y, w: FO.pc.w - 32, h: FO.pc.h - 32 };
const FO_OUT: CamKey = [DL.from, 1.5, FO.pc.x, FO.pc.y];
const FormL: React.FC<Now> = ({ now }) => {
  const pg = (a: number, b: number) => vis(now, a + 0.04, b - 0.18, 0.18);
  const bump = 26 * Math.abs(Math.sin((now - T3.world) * 3.2));
  const left = Math.max(0, 600 * (1 - ease(now, T3.portal, T3.ten + 0.5)));
  const clock = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(Math.floor(left % 60)).padStart(2, "0")}`;
  const dead = left < 1;
  const cxF = FO.form.x + FO.form.w / 2;
  const hot = (t: number) => ease(now, t - 0.05, t + 0.2);
  return (
    <>
      <SafeShot now={now} keys={[[DK.to, 1.0, 960, 540], [DL.from - 0.7, 1.0, 960, 540], FO_OUT]} worldW={1920} shot="iq-form">
        <Room w={1920} wall="#d5ecff" floor="#f0c9a0" />
        <L kind="bg"><Glow x={FO.ethan} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={foNeon} />
        <Fl now={now} n={15} f={FO.flow} />
        <P>
          <rect x={FO.form.x} y={FO.form.y} width={FO.form.w} height={FO.form.h} rx={18} fill="#ffffff" />
          {/* 1 · a square block, a round hole */}
          <g opacity={1 - ease(now, T3.ordinary - 0.25, T3.ordinary - 0.05)}>
            <T x={cxF} y={186} t="NOT MADE FOR YOU" size={54} c={PAL.navy} />
            <rect x={cxF - 260} y={290} width={250} height={380} rx={20} fill="#ffcf85" /><circle cx={cxF - 135} cy={480} r={80} fill="#4a3a63" />
            <g transform={`translate(${cxF + 150 - bump} 480) rotate(${-3 + bump * 0.2})`}><rect x={-92} y={-92} width={184} height={184} rx={14} fill="#4d92f0" /><path d="M -58 -58 L 12 -58" stroke="#ffffff" strokeWidth={12} /></g>
          </g>
          {/* 2 · three ordinary errands */}
          <g opacity={pg(T3.ordinary - 0.05, T3.form)}>
            <T x={cxF} y={186} t="ORDINARY THINGS" size={54} c={PAL.navy} />
            {([["DRIVER'S LICENSE", T3.licence, "#ffe3a8"], ["HEALTH INSURANCE", T3.health, "#d6f2dd"], ["A LEASE", T3.lease, "#ffd0dc"]] as const).map(([t, a, c], i) => {
              const on = now > a - 0.1;
              return (
                <g key={t} transform={`translate(${cxF} ${322 + i * 184}) scale(${1 + 0.03 * vis(now, a, a + 0.6, 0.15)})`}>
                  <rect x={-300} y={-76} width={600} height={152} rx={20} fill={on ? c : "#eef1f9"} />
                  {!on && <T x={0} y={28} t="?" size={80} c="#a9b3cf" />}
                  {on && <><g transform="translate(-214 0)">
                    {i === 0 && <><rect x={-58} y={-40} width={116} height={80} rx={10} fill="#ffffff" /><circle cx={-28} cy={-8} r={15} fill="#ffb52e" /><path d="M -50 28 Q -50 10 -28 10 Q -6 10 -6 28 Z" fill="#ffb52e" /><path d="M 8 -18 L 44 -18 M 8 4 L 44 4" stroke="#8b93a7" strokeWidth={8} /></>}
                    {i === 1 && <><path d="M 0 -54 L 46 -38 Q 48 26 0 54 Q -48 26 -46 -38 Z" fill="#4fc07f" /><path d="M 0 -24 L 0 24 M -24 0 L 24 0" stroke="#ffffff" strokeWidth={14} /></>}
                    {i === 2 && <><path d="M -54 4 L 0 -48 L 54 4 Z" fill="#ff7f6e" /><rect x={-40} y={4} width={80} height={46} fill="#ffffff" /><rect x={-12} y={16} width={24} height={34} fill="#c98b5c" /></>}
                  </g><T x={68} y={16} t={t} size={t.length > 12 ? 40 : 54} c={PAL.navy} /></>}
                </g>
              );
            })}
          </g>
          {/* 3 · the form itself */}
          <g opacity={ease(now, T3.form - 0.12, T3.form + 0.1)}>
            <rect x={FO.form.x + 24} y={FO.form.y + 24} width={FO.form.w - 48} height={92} rx={12} fill="#2b3566" /><T x={cxF} y={172} t="ONE GOVERNMENT FORM" size={46} c="#ffffff" />
            {([[232, 176, T3.line], [432, 176, T3.calc], [632, 176, T3.pdf]] as const).map(([y, h, a], i) => <rect key={y} x={FO.form.x + 24} y={y} width={FO.form.w - 48} height={h} rx={16} fill={now > a - 0.1 ? ["#fff0a8", "#d6f2dd", "#d5e6ff"][i] : "#f4f6fb"} />)}
            {/* row 1: line 4B ↔ paragraph 9 */}
            {now < T3.line - 0.1 && <path d="M 490 290 L 1040 290 M 490 340 L 900 340" stroke="#c9d0e0" strokeWidth={16} />}
            <g opacity={hot(T3.line)}><rect x={476} y={262} width={208} height={116} rx={14} fill="#ffffff" /><T x={580} y={338} t="4B" size={64} c="#d8342c" /></g>
            <g opacity={hot(T3.para)}><path d="M 704 320 L 786 320 M 766 298 L 790 320 L 766 342" fill="none" stroke="#d8342c" strokeWidth={11} /><rect x={806} y={262} width={248} height={116} rx={14} fill="#ffffff" /><T x={930} y={310} t="PARAGRAPH 9" size={33} c={PAL.navy} /><T x={930} y={356} t="EXCEPTION" size={33} c="#d8342c" /></g>
            {/* row 2: the monthly average */}
            {now < T3.calc - 0.1 && <path d="M 490 490 L 1040 490 M 490 540 L 820 540" stroke="#c9d0e0" strokeWidth={16} />}
            <g opacity={hot(T3.calc)}>{[54, 92, 38, 76, 60].map((h, i) => <rect key={i} x={484 + i * 42} y={586 - h * 1.25} width={32} height={h * 1.25} rx={4} fill={CUBE[i]} />)}<path d="M 474 512 L 700 512" stroke="#d8342c" strokeWidth={6} strokeDasharray="14 10" /><T x={882} y={506} t="MONTHLY AVERAGE" size={34} c={PAL.navy} /><T x={882} y={568} t="= ?" size={56} c="#d8342c" /></g>
            {/* row 3: the upload */}
            {now < T3.pdf - 0.1 && <path d="M 490 690 L 1040 690 M 490 740 L 760 740" stroke="#c9d0e0" strokeWidth={16} />}
            <g opacity={hot(T3.pdf)}><g transform="translate(556 720)"><path d="M -48 -64 L 22 -64 L 48 -36 L 48 64 L -48 64 Z" fill="#ffffff" /><rect x={-60} y={-8} width={120} height={46} rx={8} fill="#d8342c" /><T x={0} y={29} t="PDF" size={38} c="#ffffff" /></g><path d="M 690 762 L 690 682 M 662 708 L 690 680 L 718 708" fill="none" stroke="#2f7fe0" strokeWidth={13} /><T x={900} y={742} t="UNDER 2 MB" size={48} c={PAL.navy} /></g>
          </g>
        </P>
        <P>
          <rect x={1250} y={736} width={390} height={28} rx={9} fill="#e0a468" /><path d={`M 1288 764 L 1288 ${FEET - 4} M 1602 764 L 1602 ${FEET - 4}`} strokeWidth={22} stroke="#8a5a35" />
          <rect x={FO.pc.x - 20} y={690} width={40} height={42} fill="#8ea0bb" /><rect x={FO.pc.x - 70} y={724} width={140} height={14} rx={6} fill="#8ea0bb" />
          <rect x={FO.pc.x - FO.pc.w / 2} y={FO.pc.y - FO.pc.h / 2} width={FO.pc.w} height={FO.pc.h} rx={14} fill="#4a5377" /><rect x={FO.pc.x - FO.pc.w / 2 + 16} y={FO.pc.y - FO.pc.h / 2 + 16} width={FO.pc.w - 32} height={FO.pc.h - 32} rx={6} fill={dead ? "#ffd9d2" : "#eaf6ff"} />
          <T x={FO.pc.x} y={550} t={dead ? "TIMED OUT" : "UPLOAD"} size={dead ? 42 : 40} c={dead ? "#d8342c" : PAL.navy} />
          <rect x={FO.pc.x - 120} y={572} width={240} height={26} rx={13} fill="#ffffff" />{!dead && <rect x={FO.pc.x - 120} y={572} width={Math.max(26, 84 + 30 * Math.sin(now * 2))} height={26} rx={13} fill="#4fc07f" />}
          <T x={FO.pc.x} y={654} t={clock} size={50} c={left < 180 ? "#d8342c" : PAL.navy} />
        </P>
        <Tick x={830} y={690} p={box(now, T3.designed, T3.ordinary - 0.3)} s={1.2} />
        <Ethan x={FO.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T3.calc ? "worried" : "neutral"} sweat={now > T3.portal ? 2 : 0} leftArm={14 + 3 * Math.sin(now * 1.7)} rightArm={12 + 2 * Math.sin(now * 1.9)} />
        <HostR now={now} x={1800} wow={now > T3.portal} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.world + 0.2, T3.ordinary - 0.1, "BUILT FOR SOMEBODY ELSE", C_WARN], [T3.line, T3.para - 0.05, "CROSS-REFERENCE LINE 4B", C_KEY], [T3.para, T3.calc - 0.05, "WITH THE EXCEPTION", C_KEY], [T3.calc, T3.pdf - 0.1, "WORK OUT THE AVERAGE", C_KEY], [T3.pdf, T3.portal - 0.05, "UPLOAD THE FILE", C_KEY], [T3.portal, DL.from - 0.4, "BEFORE THE CLOCK RUNS OUT", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== M · THE BRICK WALL
const WA = { ethan: 400, wall: 790, nora: 1190, flow: { x: 1620, y: 250, w: 430, h: 242 } } as const;
const waNeon = [rectProp("wa-queue", 44, 96, 232, 146, 20, NEO.orange), frNeon("wa-flow", WA.flow, NEO.pink)];
const ROWS = 14;
const waGate: Fr = { x: WA.wall, y: 470, w: 210, h: 116 };
const WA_OUT: CamKey = [DM.from, 1.6, WA.wall, 470];
const Bricks: React.FC<{ readonly k: number }> = ({ k }) => (
  <L kind="props">
    <g {...O} strokeWidth={2.6}>
      {Array.from({ length: Math.min(ROWS, Math.ceil(ROWS * k)) }, (_, r) => {
        const y = FEET - 58 * (r + 1);
        const drop = Math.max(0, r + 1 - ROWS * k);
        const cuts = r % 2 ? [-160, -54, 52, 160] : [-160, -107, 0, 107, 160];
        return cuts.slice(0, -1).map((c, i) => <rect key={`${r}${i}`} x={WA.wall + c} y={y - 26 * drop} width={cuts[i + 1] - c} height={58} fill={(r + i) % 3 ? "#e0694f" : "#ef8468"} opacity={1 - drop * 0.6} />);
      })}
    </g>
  </L>
);
const WallM: React.FC<Now> = ({ now }) => {
  const k = ease(now, T3.him + 0.3, T3.brick + 0.35);
  return (
    <>
      <SafeShot now={now} keys={[[DL.to, 1.0, 960, 540], [DM.from - 0.7, 1.0, 960, 540], WA_OUT]} worldW={1920} shot="iq-wall">
        <Room w={1920} wall="#fff0c9" floor="#b9d3ee" />
        <NeonGroup props={waNeon} />
        <Fl now={now} n={16} f={WA.flow} />
        <P>
          <rect x={60} y={112} width={200} height={114} rx={14} fill="#2b3566" /><T x={160} y={190} t="B 47" size={62} c="#ffd23f" />
          <rect x={1370} y={640} width={330} height={FEET - 644} rx={8} fill="#7fb7e8" /><rect x={1346} y={612} width={378} height={34} rx={10} fill="#fffaf0" />
          <rect x={1408} y={700} width={230} height={90} rx={12} fill="#ffffff" /><T x={1523} y={762} t="FORMS" size={48} c={PAL.navy} />
          <g transform="translate(1530 612)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-74 + (i % 2 ? 7 : -6)} y={-17 - i * 17} width={148} height={17} rx={3} fill={i % 2 ? "#ffffff" : "#eaf1ff"} />)}</g>
        </P>
        {k < 0.99 && <P><path d={`M ${WA.wall - 160} ${FEET - 4} L ${WA.wall - 160} 330 M ${WA.wall + 160} ${FEET - 4} L ${WA.wall + 160} 330`} stroke="#c9b98a" strokeWidth={5} strokeDasharray="18 14" fill="none" opacity={1 - k} /><g opacity={1 - ease(now, T3.him, T3.him + 0.3)} transform={`translate(${WA.wall} 560) scale(2.1)`}><FormIcon /></g></P>}
        <Bricks k={k} />
        <Nora x={WA.nora} y={FEET} scale={CAST_S} facing={-1} expression={now > T3.annoy - 0.3 && now < T3.brick ? "angry" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={now > T3.avgP + 1 && now < T3.him ? 30 : 14} />
        <Pill x={WA.nora} y={124} t="ANNOYING" size={46} p={box(now, T3.annoy - 0.1)} fill={C_KEY} />
        <Ethan x={WA.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T3.him + 0.8 ? "shock" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.7)} rightArm={14 + 28 * vis(now, T3.him + 0.8, 1e9, 0.4)} />
        <HostR now={now} x={1856} wow={now > T3.brick} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.avgP, T3.him - 0.1, "AVERAGE WORKING MEMORY", C_GOOD, 1190], [T3.him + 0.3, DM.from - 0.4, "SAME FORM · A BRICK WALL", C_WARN, 700]]} /></Screen>
    </>
  );
};

// ================================================================== N · THE DOCTOR
const DR = { ethan: 300, doc: 900, flow: { x: 1500, y: 280, w: 540, h: 304 } } as const;
const drNeon = [frNeon("dr-flow", DR.flow, NEO.green), rectProp("dr-chart", 474, 446, 252, 258, 18, NEO.cyan)];
const JARGON = [["IDIOPATHIC", 0, 420, 130], ["BILATERAL", 0.45, 800, 118], ["PROPHYLAXIS", 0.9, 600, 214], ["CONTRAINDICATED", 1.4, 600, 330]] as const;
const DR_OUT: CamKey = [DN.from, 1.5, 600, 560];
const drGate: Fr = { x: 600, y: 575, w: 220, h: 226 };
const DoctorN: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[DM.to, 1.0, 960, 540], [DN.from - 0.55, 1.0, 960, 540], DR_OUT]} worldW={1920} shot="iq-doctor">
      <Room w={1920} wall="#cdf0e6" floor="#e9c39a" />
      <L kind="bg"><Glow x={600} y={420} r={520} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={drNeon} />
      <Fl now={now} n={17} f={DR.flow} />
      <P>
        <rect x={490} y={462} width={220} height={226} rx={10} fill="#ffffff" />
        {([["E", 74, 540], ["F P", 48, 598], ["T O Z", 36, 648]] as const).map(([t, s, y]) => <T key={t} x={600} y={y} t={t} size={s} c={PAL.navy} />)}
        {/* examination couch under the still */}
        <rect x={1250} y={740} width={400} height={48} rx={20} fill="#5bb8f0" /><rect x={1250} y={704} width={112} height={44} rx={18} fill="#ffffff" /><path d={`M 1290 788 L 1290 ${FEET - 4} M 1610 788 L 1610 ${FEET - 4}`} strokeWidth={20} stroke="#8ea0bb" />
      </P>
      <Icon x={600} y={250} p={box(now, T3.paper - 0.3, T3.woven - 0.15)} s={1.5}><FormIcon /></Icon>
      <NoSign x={600} y={250} r={118} p={box(now, T3.paper + 0.35, T3.woven - 0.15)} />
      {[0, 1].map((i) => <Icon key={i} x={490 + i * 214} y={232 + i * 34} p={box(now, T3.woven + 0.1 + i * 0.5, T3.doctor + 0.05)} s={1.05}><path d={i ? "M -72 -46 L 72 -46 Q 86 -46 86 -32 L 86 26 Q 86 40 72 40 L 56 40 L 66 74 L 24 40 L -72 40 Q -86 40 -86 26 L -86 -32 Q -86 -46 -72 -46 Z" : "M -72 -46 L 72 -46 Q 86 -46 86 -32 L 86 26 Q 86 40 72 40 L -24 40 L -66 74 L -56 40 L -72 40 Q -86 40 -86 26 L -86 -32 Q -86 -46 -72 -46 Z"} fill={i ? "#d5e6ff" : "#fff0a8"} />{[-38, 0, 38].map((d, j) => <circle key={d} cx={d} cy={-3 - 8 * Math.max(0, Math.sin(now * 6 - j * 0.9))} r={10} fill={PAL.navy} />)}</Icon>)}
      {JARGON.map(([t, d, x, y]) => <Pill key={t} x={x} y={y} t={t} size={d === 1.4 ? 35 : 40} p={box(now, T3.quickly - 0.5 + d)} fill={d === 1.4 ? "#ffcf85" : "#ffffff"} />)}
      <Ethan x={DR.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T3.quickly ? "worried" : "neutral"} sweat={now > T3.jargon ? 2 : 0} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={14} />
      <Doctor x={DR.doc} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={13} rightArm={14 + (30 + 15 * Math.sin(now * 7)) * vis(now, T3.doctor, 1e9, 0.3)} />
      <HostR now={now} x={1770} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T3.paper, T3.woven - 0.1, "NOT JUST ON PAPER", C_WARN], [T3.woven, T3.doctor - 0.05, "EVERYDAY CONVERSATION", C_KEY], [T3.doctor + 0.3, DN.from - 0.35, "TOO FAST, TOO MUCH", C_WARN]]} /></Screen>
  </>
);

// ================================================================== O · THE WAREHOUSE
export const WH = { ethan: 232, bench: 660, y: 660, boss: 1120, flow: { x: 1580, y: 262, w: 460, h: 259 } } as const;
const whNeon = [frNeon("wh-flow", WH.flow, NEO.gold), rectProp("wh-door", 1340, 560, 300, 334, 16, NEO.cyan)];
export const WARE_GATE: Fr = { x: 1490, y: 727, w: 268, h: 302 };
export const WARE_KEYS: readonly CamKey[] = [[DN.to, 1.0, 960, 540], [WARE_OUT.from - 0.7, 1.0, 960, 540], [WARE_OUT.from, 1.6, 1490, 720]];
const STEPS = [["1", T3.s1], ["2", T3.s2], ["3", T3.s3], ["4", at("move the pallets", A)]] as const;
const SAY = [[T3.s1 - 0.1, T3.s2, "Just finish|the inventory"], [T3.s2, T3.s3, "unless Sarah already|logged the back room,"], [T3.s3, T3.s4, "in which case|move the pallets"], [T3.s4, T3.first - 0.1, "before the truck|gets here!"]] as const;
export const WareO: React.FC<Now> = ({ now }) => {
  // the row on the bench: every new block comes in at the right end and pushes the others one place to the left
  const s5 = T3.step5;
  const falls = [T3.first + 0.15, T3.off - 0.1];
  const push = falls[1] - 0.6; // the fifth step is on its way: everything moves up once more
  const place = (i: number) => {
    let x = WH.bench + 118 - 90 * ease(now, push, push + 0.45);
    for (let j = i + 1; j < 4; j++) x -= 90 * ease(now, STEPS[j][1] - 0.4, STEPS[j][1] - 0.05);
    return x;
  };
  return (
    <>
      <SafeShot now={now} keys={WARE_KEYS} worldW={1920} shot="iq-ware">
        <Room w={1920} wall="#ffe6bd" floor="#c3cbdc" />
        <L kind="bg"><Glow x={WH.bench} y={420} r={520} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={whNeon} />
        <Fl now={now} n={18} f={WH.flow} />
        <P>
          {/* loading door with the truck behind it */}
          <g transform="translate(-50 0)">
          <rect x={1406} y={576} width={268} height={FEET - 580} fill="#8fd0ff" />
          <rect x={1436} y={650} width={208} height={190} rx={8} fill="#ffffff" /><path d="M 1540 650 L 1540 840" strokeWidth={4} /><circle cx={1470} cy={856} r={24} fill="#4a5377" /><circle cx={1610} cy={856} r={24} fill="#4a5377" /><rect x={1430} y={834} width={220} height={16} rx={5} fill="#ff7f6e" />
          <path d="M 1406 604 L 1674 604 M 1406 628 L 1674 628" stroke="#7f8dab" strokeWidth={6} />
          </g>
        </P>
        <BenchW x={WH.bench} w={330} y={WH.y} />
        {[0, 1, 2].map((i) => <Slot key={i} x={WH.bench - 104 + i * 104} y={WH.y - 48} w={92} h={92} on={now < STEPS[0][1] - 0.12} s={46} />)}
        <P>
          {STEPS.map(([t, a], i) => {
            const p = pop(now, a - 0.1);
            if (p <= 0.01) return null;
            const f = i < 2 ? ease(now, falls[i], falls[i] + 0.7) : 0;
            // blocks 1 and 2 end in two different spots on the floor
            const x = lerp(place(i), i === 0 ? 388 : 474, Math.min(1, f * 1.7));
            const y = lerp(WH.y, FEET + 6, f * f) - 60 * Math.sin(Math.min(1, f) * Math.PI) - 170 * Math.max(0, 1 - p);
            return <g key={t} opacity={Math.min(1, p * 2)}><g transform={`translate(${x} ${y - 42}) rotate(${-90 * f})`}><rect x={-42} y={-42} width={84} height={84} rx={12} fill={CUBE[i]} /><T x={0} y={20} t={t} size={56} c="#ffffff" /></g></g>;
          })}
          {now > s5 - 0.1 && <g transform={`translate(${WH.bench + 118} ${WH.y - 42}) scale(${Math.min(1.05, pop(now, s5 - 0.1))})`}><rect x={-42} y={-42} width={84} height={84} rx={12} fill="#ffffff" strokeDasharray="12 8" /><T x={0} y={20} t="5" size={56} c={PAL.navy} /></g>}
        </P>
        <Pill x={WH.bench} y={180} t="5 STEPS" size={64} p={box(now, T3.five, T3.s1 - 0.25)} fill={C_KEY} />
        {[0, 1, 2].map((i) => <Icon key={i} x={WH.bench - 130 + i * 130} y={330} p={box(now, T3.three - 0.1 + i * 0.3, T3.s1 - 0.25)}><rect x={-52} y={-52} width={104} height={104} rx={18} fill="#ffffff" fillOpacity={0.8} strokeDasharray="13 9" stroke="#8b93a7" strokeWidth={5} /><T x={0} y={28} t="?" size={76} c="#8b93a7" /></Icon>)}
        {SAY.map(([a, b, t]) => <Bubble key={t} x={WH.bench} y={210} t={t} p={box(now, a, b - 0.32)} tx={1010} ty={330} size={42} />)}
        <Icon x={WH.bench} y={270} p={box(now, T3.first + 0.1)} s={1.1}><rect x={-240} y={-96} width={480} height={192} rx={22} fill="#ffffff" />{[1, 2, 3, 4, 5].map((n, i) => { const gone = (n === 1 && now > falls[0]) || (n === 2 && now > falls[1]); const on = n < 5 || now > s5; return <g key={n} transform={`translate(${-180 + i * 90} 0)`}><rect x={-36} y={-36} width={72} height={72} rx={11} fill={!on ? "#eef1f9" : gone ? "#e3e7f0" : CUBE[i]} strokeDasharray={on ? undefined : "11 8"} /><T x={0} y={18} t={String(n)} size={50} c={!on || gone ? "#8b93a7" : "#ffffff"} />{gone && <path d="M -29 -29 L 29 29 M 29 -29 L -29 29" stroke="#d8342c" strokeWidth={11} />}</g>; })}</Icon>
        <Ethan x={WH.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T3.s3 ? "worried" : "neutral"} sweat={now > T3.s4 ? 2 : 0} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={14} />
        <Boss x={WH.boss} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={now > T3.boss && now < T3.first ? 40 + 9 * Math.sin(now * 5) : 14} rightArm={14 + 3 * Math.sin(now * 1.8)} />
        <HostR now={now} x={1832} wow={now > T3.first} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.three, T3.s1 - 0.15, "3 THINGS LEFT UNSAID", C_WARN], [T3.first, T3.step5 - 0.1, "STEPS 1 AND 2: PUSHED OFF", C_WARN], [T3.step5, WARE_OUT.from - 0.35, "BEFORE STEP 5 IS EVEN SAID", C_WARN]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT3_SCENES = [
  crossScene("iq-dive-door70", CURVE_OUT.from, CURVE_OUT.to, { outer: CurveG, inner: StreetH, portal: g(CURVE_KEYS, CURVE_OUT.from, CURVE_GATE), flash: null }),
  mkScene("iq-street", CURVE_OUT.to, DH.from, StreetH),
  crossScene("iq-dive-mind70", DH.from, DH.to, { outer: StreetH, inner: BenchI, portal: gateCircle(ST_KEYS, DH.from, 1920, ST.ethan, HEAD_Y, 80) }),
  mkScene("iq-bench", DH.to, DI.from, BenchI),
  crossScene("iq-dive-block", DI.from, DI.to, { outer: BenchI, inner: CowanJ, portal: g([BN_OUT], DI.from, bnGate), flash: null }),
  mkScene("iq-cowan", DI.to, DJ.from, CowanJ),
  crossScene("iq-dive-four", DJ.from, DJ.to, { outer: CowanJ, inner: SmallK, portal: g([CO_OUT], DJ.from, CO.flow), flash: null }),
  mkScene("iq-small", DJ.to, DK.from, SmallK),
  crossScene("iq-dive-formicon", DK.from, DK.to, { outer: SmallK, inner: FormL, portal: g([KS_OUT], DK.from, ksGate), flash: null }),
  mkScene("iq-form", DK.to, DL.from, FormL),
  crossScene("iq-dive-portal", DL.from, DL.to, { outer: FormL, inner: WallM, portal: g([FO_OUT], DL.from, foGate), flash: null }),
  mkScene("iq-wall", DL.to, DM.from, WallM),
  crossScene("iq-dive-wall", DM.from, DM.to, { outer: WallM, inner: DoctorN, portal: g([WA_OUT], DM.from, waGate), flash: null }),
  mkScene("iq-doctor", DM.to, DN.from, DoctorN),
  crossScene("iq-dive-jargon", DN.from, DN.to, { outer: DoctorN, inner: WareO, portal: g([DR_OUT], DN.from, drGate), flash: null }),
  mkScene("iq-ware", DN.to, WARE_OUT.from, WareO),
];

export const ACT3_SFX: SfxCue[] = [
  cue(CURVE_OUT.from, "whoosh"), cue(T3.sits + 0.3, "swipe", 0.5), cue(T3.sits + 1.0, "swipe", 0.5), cue(T3.sits + 1.5, "pop-small"), cue(T3.roughly - 0.1, "pop"), cue(T3.roughly + 0.7, "clink", 0.4), cue(T3.number, "pop-small"), cue(T3.diag - 0.2, "marker", 0.5), cue(T3.spec, "click"), ...[0, 1, 2].map((i) => cue(T3.manages - 0.9 + i * 0.5, i % 2 ? "click" : "pop-small")),
  cue(T3.and, "swipe", 0.45), cue(T3.feeling, "heartbeat", 0.45), cue(T3.humor, "pop"), cue(T3.humanity, "pop"), cue(T3.hidden - 0.72, "click"), cue(T3.hidden - 0.3, "pop-small"), cue(DH.from, "whoosh"),
  cue(T3.concepts, "pop-small"), cue(T3.wm, "ding", 0.45), cue(T3.think + 0.75, "pop"), cue(T3.bench, "pop"), cue(T3.small + 0.6, "pop"), cue(T3.hold, "click"), cue(T3.manip - 0.35, "swipe", 0.5), cue(DI.from, "whoosh"),
  cue(T3.nelson, "pop-small"), cue(T3.published, "swipe", 0.5), cue(T3.avg, "sparkle-twinkle", 0.35), cue(T3.surpr, "pop"), ...[0, 1, 2, 3].map((i) => cue(T3.four + 0.1 + i * 0.42, i % 2 ? "click" : "pop-small")), cue(DJ.from, "whoosh"),
  cue(T3.around + 0.6, "pop-small"), cue(T3.smaller, "pop"), cue(T3.pieces, "swipe", 0.4), cue(T3.slowEnd + 0.2, "clink", 0.4), ...Array.from({ length: 6 }, (_, i) => cue(T3.imagine + 0.5 + i * 0.48, i % 2 ? "pop-small" : "click")), cue(T3.withS + 0.55, "clink", 0.4), cue(T3.withS + 1.05, "knock", 0.45), cue(DK.from, "whoosh"),
  cue(T3.world + 0.5, "knock", 0.4), cue(T3.designed, "marker", 0.5), cue(T3.ordinary, "swipe", 0.45), cue(T3.licence, "pop"), cue(T3.health, "pop"), cue(T3.lease, "pop"), cue(T3.form, "swipe", 0.5), cue(T3.line, "pop-small"), cue(T3.para, "pop"), cue(T3.calc, "click"), cue(T3.pdf, "pop-small"), cue(T3.portal, "clock-tick", 0.45), cue(T3.ten + 0.3, "power-down", 0.7), cue(DL.from, "whoosh"),
  cue(T3.avgP + 1, "pop-small"), cue(T3.annoy, "pop"), cue(T3.him + 0.4, "stone-grind", 0.45), cue(T3.brick, "knock", 0.5), cue(DM.from, "whoosh"),
  cue(T3.paper, "marker", 0.5), cue(T3.woven + 0.1, "pop-small"), cue(T3.woven + 0.6, "pop-small"), ...JARGON.map(([, d], i) => cue(T3.quickly - 0.5 + d, i % 2 ? "click" : "pop")), cue(DN.from, "whoosh"),
  cue(T3.boss, "pop-small"), cue(T3.five, "pop"), ...[0, 1, 2].map((i) => cue(T3.three - 0.1 + i * 0.3, "click")), ...STEPS.map(([, a], i) => cue(a, i % 2 ? "pop-small" : "pop")), cue(T3.s4, "click"), cue(T3.first + 0.2, "clink", 0.45), cue(T3.off, "clink", 0.45), cue(T3.off + 0.5, "knock", 0.4), cue(T3.step5, "ding", 0.4),
];
