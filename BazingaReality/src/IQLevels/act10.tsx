// Story 18.2 · ACT 10 = PART 10, the last ("Why did scores rise…" → "…completely without drugs.") — what changed, what intelligence is, and
// the two habits to keep.
//  A  WHY — not DNA → through the board →
//  B  THE CAUSES — food, school, health, puzzles (Flow s48) → through the still →
//  C  NORWAY — the rise went into reverse → through the chart →
//  D  NOT A STONE — biology and the world you grow up in (Flow s49) → through the still →
//  E  TWO HABITS — bin the number, keep two habits → through the board →
//  F  HABIT ONE — press pause before you judge → through the pause board →
//  G  THE MISSING STEPS — are you tapping "Happy Birthday"? (Flow s50) → through the still →
//  H  HABIT TWO — too much at once; Cowan's four → through the board →
//  I  THE DESK — onto paper, slower, smaller (Flow s51, approved set) → through the still →
//  J  ONE ROOM — two people, two realities → through the "?" panel →
//  K  THE FILTER — the brain starts inventing things (Flow s52) → through the still →
//  L  NEXT — eight levels of hallucination; the last 2 s fade to black (compositions FadeOut).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { Card, D, Legs, P, bNeon, dive, g, hold, mid, page } from "./act8";
import { TUNE_GATE, TUNE_KEYS, TUNE_OUT, TuneN } from "./act9";
import { Helix, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Room, Tick, box, frNeon } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { Brain, CAST_S, Cowan, Doctor, Ethan, NameTag, Nora, PAL, Vol } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup } from "./lib/neon";
import { CUBE, Cube, DESK, Desk, DeskTop, TapTable } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 1136;
export const T10 = {
  why: at("Why did scores", A), few: at("in just a few", A), dna: at("Not because human", A), mut: at("mutated overnight", A), mutEnd: endOf("mutated overnight", A),
  lead: at("The leading", 1143), food: at("better nutrition", 1143), school: at("more schooling", 1146), sick: at("less childhood", 1147), modern: at("and a modern", 1149), puzzle: at("abstract symbols", 1150), puzEnd: endOf("visual puzzles", 1150),
  norway: at("like Norway", 1154), rev: at("into reverse", 1156), envir: at("and researchers point", 1158), there: at("environment there too", 1159), thereEnd: endOf("environment there too", 1159),
  fe: at("The Flynn Effect", 1161), stone: at("rigid stone", 1163), living: at("It is a living", 1166), bio: at("between biology", 1167), world: at("the world you grow", 1169), growEnd: endOf("grow up in", 1169),
  so: at("So what do you", 1171), obsess: at("You dont need", 1174), num: at("a number on", 1175), instead: at("Instead", 1177), two: at("two practical", 1178), think: at("clearer thinker", 1181), comm: at("better communicator", 1183), commEnd: endOf("better communicator", 1183),
  first: at("First", 1185), obvious: at("feels obvious", 1187), pause: at("pause before", 1189), care: at("careless", 1191), stub: at("or stubborn", 1192), stubEnd: endOf("or stubborn", 1192),
  ask: at("Ask yourself", 1193), tap: at("tapping", 1194), skip: at("skipping the", 1196), steps: at("invisible steps", 1197), clear: at("pattern clear", 1198), clearEnd: endOf("pattern clear", 1198),
  second: at("Second", 1200), over: at("overwhelmed", 1201), sys: at("complex system", 1202), form: at("a dense form", 1204), fast: at("fast conversation", 1205), rem: at("remember Nelson", 1207), four: at("four chunk", 1208), limEnd: endOf("chunk limit", 1208),
  dont: at("Dont try to juggle", 1210), off: at("offload it", 1212), slow: at("slow the pace", 1214), shrink: at("and shrink", 1215), fits: at("fits comfortably", 1217), benchEnd: endOf("your workbench", 1218),
  once: at("Because once", 1220), same: at("two people", 1221), diff: at("completely different", 1223), filt: at("brains filter", 1226), wild: at("an even wilder", 1228), upEnd: endOf("pops up", 1230),
  what: at("what happens when", 1231), stops: at("stops filtering", 1232), inv: at("starts inventing", 1235), arent: at("that arent even", 1237), roomEnd: endOf("in the room", 1238),
  next: at("Next", 1239), eight: at("eight levels", 1240), hall: at("of hallucination", 1241), drugs: at("without drugs", 1244), end: endOf("without drugs", 1244),
};
export const ACT10_END = T10.end + 2.4;
const DA = D(T10.mutEnd), DB = D(T10.puzEnd), DC = D(T10.thereEnd), DD = D(T10.growEnd), DE = D(T10.commEnd), DF = D(T10.stubEnd), DG = D(T10.clearEnd), DH = D(T10.limEnd), DI = D(T10.benchEnd), DJ = D(T10.upEnd), DK = D(T10.roomEnd, 0.5);
const on = (now: number, a: number, d = 0.2) => ease(now, a - 0.05, a - 0.05 + d);
const idle = (now: number, k = 1.6) => 14 + 3 * Math.sin(now * k);

// ================================================================== A · WHY
const WY = { ethan: 240, board: { x: 480, y: 84, w: 760, h: 530 }, doc: 1450 } as const;
const wyNeon = [bNeon("wy-board", WY.board, NEO.orange)];
const wyGate = mid(WY.board);
const WY_OUT: CamKey = [DA.from, 1.3, wyGate.x, wyGate.y];
const WhyA: React.FC<Now> = ({ now }) => {
  const c0 = wyGate.x;
  const p1 = page(now, TUNE_OUT.from - 1, T10.dna - 0.05); const p2 = page(now, T10.dna - 0.05);
  const no = pop(now, T10.mut);
  return (
    <>
      <SafeShot now={now} keys={hold(TUNE_OUT.to, DA.from, WY_OUT)} worldW={1920} shot="iq-why">
        <Room w={1920} wall="#ffeec2" floor="#8fc0d8" />
        <L kind="bg"><Glow x={WY.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={WY.doc} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={wyNeon} />
        <P>
          <Card b={WY.board} /><Legs b={WY.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={152} t="WHY DID SCORES RISE?" size={48} c={PAL.navy} />
            <path d="M 540 560 L 1180 560" strokeWidth={7} />
            {["1", "2", "3", "4"].map((n, i) => { const k = ease(now, TUNE_OUT.to - 0.3 + i * 0.25, TUNE_OUT.to + 0.2 + i * 0.25); const h = 90 + i * 74; return <g key={n}><rect x={566 + i * 106} y={557 - h * k} width={88} height={Math.max(1, h * k)} rx={8} fill={["#8fb9f0", "#8edb9a", "#ffd23f", "#ffb52e"][i]} /></g>; })}
            <T x={1092} y={440} t="?" size={230} c="#ff6b5e" /><T x={c0} y={600} t="A FEW GENERATIONS" size={32} c="#2f6fd0" o={on(now, T10.few)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={152} t="NEW DNA OVERNIGHT?" size={48} c={PAL.navy} />
            {([["GRANDPARENTS", 676], ["YOU", 1044]] as const).map(([t, x], i) => <g key={t}><rect x={x - 156} y={186} width={312} height={318} rx={20} fill={i ? "#e4f6ff" : "#f3e8ff"} /><g transform={`translate(${x} 312) rotate(${5 * Math.sin(now * 1.8 + i)})`}><Helix x={0} y={0} s={1.7} /></g><T x={x} y={480} t={t} size={34} c={PAL.navy} /></g>)}
            {no > 0.02 && <g transform={`translate(${c0} 312) scale(${Math.min(1.05, no)})`}><circle r={46} fill="#8edb9a" /><path d="M -22 -10 L 22 -10 M -22 11 L 22 11" strokeWidth={10} /></g>}
            <T x={c0} y={572} t="SAME DNA" size={52} c="#2f8f5b" o={on(now, T10.mut)} /></g>}
        </P>
        <Ethan x={WY.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.mut ? "happy" : now > T10.dna ? "neutral" : "shock"} leftArm={13} rightArm={idle(now)} />
        <Doctor x={WY.doc} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={idle(now, 1.9)} rightArm={13} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.why, T10.dna - 0.1, "WHAT CHANGED SO FAST?", C_KEY], [T10.mut, DA.from - 0.35, "NOT OUR GENES", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE CAUSES
const CA = { ethan: 226, board: { x: 440, y: 84, w: 806, h: 530 }, flow: { x: 1570, y: 250, w: 500, h: 281 } } as const;
const caNeon = [bNeon("ca-board", CA.board, NEO.green), frNeon("ca-flow", CA.flow, NEO.pink)];
const CA_OUT: CamKey = [DB.from, 1.4, CA.flow.x - 40, CA.flow.y + 60];
const CausesB: React.FC<Now> = ({ now }) => {
  const c0 = CA.board.x + CA.board.w / 2;
  const tiles: readonly (readonly [string, number, string, React.ReactNode])[] = [
    ["BETTER FOOD", T10.food, "#ffe0dc", <g key="f"><path d="M 0 -34 Q -46 -58 -52 -8 Q -48 46 -14 46 Q 0 40 14 46 Q 48 46 52 -8 Q 46 -58 0 -34 Z" fill="#ff6b5e" /><path d="M 0 -34 L 5 -60" strokeWidth={8} stroke="#8a5a35" /><path d="M 8 -54 Q 30 -80 46 -62 Q 30 -42 8 -54 Z" fill="#7ccf72" /></g>],
    ["MORE SCHOOL", T10.school, "#ffeebc", <g key="s"><path d="M 0 -30 Q -38 -52 -84 -36 L -84 38 Q -38 24 0 44 Q 38 24 84 38 L 84 -36 Q 38 -52 0 -30 Z" fill="#ffffff" /><path d="M 0 -30 L 0 44 M -64 -16 Q -40 -24 -18 -14 M -64 8 Q -40 0 -18 10 M 18 -14 Q 40 -24 64 -16 M 18 10 Q 40 0 64 8" fill="none" strokeWidth={5} stroke="#4d92f0" /></g>],
    ["LESS DISEASE", T10.sick, "#d8f5e6", <g key="d"><path d="M 0 -60 Q 30 -42 56 -42 Q 60 32 0 62 Q -60 32 -56 -42 Q -30 -42 0 -60 Z" fill="#4fc07f" /><path d="M 0 -26 L 0 28 M -27 1 L 27 1" stroke="#ffffff" strokeWidth={16} /></g>],
    ["PUZZLES, SYMBOLS", T10.puzzle, "#e2ebff", <g key="p"><rect x={-86} y={-34} width={52} height={52} rx={8} fill="#4d92f0" /><circle r={29} cy={-8} fill="#ffd23f" /><path d="M 60 -40 L 92 18 L 28 18 Z" fill="#a06bf0" /><path d="M -80 40 L 80 40" strokeWidth={6} strokeDasharray="14 12" /></g>],
  ];
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, CA_OUT)} worldW={1920} shot="iq-causes">
        <Room w={1920} wall="#d5f3e4" floor="#eab989" />
        <L kind="bg"><Glow x={CA.ethan} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={caNeon} />
        <Fl now={now} n={48} f={CA.flow} />
        <P>
          <Card b={CA.board} /><Legs b={CA.board} /><T x={c0} y={144} t="LEADING EXPLANATIONS" size={44} c={PAL.navy} />
          {tiles.map(([t, a, c, ic], i) => { const x = 647 + (i % 2) * 392; const y = 270 + Math.floor(i / 2) * 214; const k = pop(now, a - 0.05); return <g key={t} transform={`translate(${x} ${y})`}><rect x={-186} y={-98} width={372} height={196} rx={20} fill={k > 0.05 ? c : "#eef1f9"} />{k > 0.05 ? <><g transform={`translate(0 -22) scale(${Math.min(1.05, k)})`}>{ic}</g><T x={0} y={80} t={t} size={t.length > 13 ? 31 : 36} c={PAL.navy} /></> : <T x={0} y={34} t="?" size={96} c="#a9b3cf" />}</g>; })}
        </P>
        <Ethan x={CA.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.puzzle ? "shock" : "happy"} leftArm={13} rightArm={idle(now)} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.lead, T10.modern - 0.1, "THE WORLD GOT BETTER FOR KIDS", C_GOOD], [T10.modern, DB.from - 0.35, "AND FULL OF PUZZLES", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · NORWAY
const NW = { board: { x: 120, y: 84, w: 800, h: 530 }, pole: 1010, doc: 1462 } as const;
const nwNeon = [bNeon("nw-board", NW.board, NEO.cyan)];
const nwGate = mid(NW.board);
const NW_OUT: CamKey = [DC.from, 1.3, nwGate.x + 60, nwGate.y + 20];
const NorwayC: React.FC<Now> = ({ now }) => {
  const c0 = nwGate.x;
  const up = ease(now, DB.to - 0.2, T10.norway + 0.3); const dn = ease(now, T10.rev - 0.5, T10.rev + 0.5);
  const cause = now > T10.envir;
  const wave = (x: number) => 7 * Math.sin(now * 3.4 - x * 0.02) * Math.min(1, x / 90);
  const band = (y0: number, y1: number, x0 = 0, x1 = 300) => { const xs = Array.from({ length: 11 }, (_, i) => x0 + ((x1 - x0) * i) / 10); return `M ${xs.map((x) => `${x} ${y0 + wave(x)}`).join(" L ")} L ${[...xs].reverse().map((x) => `${x} ${y1 + wave(x)}`).join(" L ")} Z`; };
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, NW_OUT)} worldW={1920} shot="iq-norway">
        <Room w={1920} wall="#d6ecff" floor="#c7b0e6" />
        <L kind="bg"><Glow x={NW.doc} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={nwNeon} />
        <P>
          <Card b={NW.board} /><Legs b={NW.board} />
          <T x={c0} y={148} t={now > T10.rev - 0.1 ? "THE RISE REVERSED" : "TEST SCORES IN NORWAY"} size={46} c={now > T10.rev - 0.1 ? "#d8342c" : PAL.navy} />
          <path d="M 180 186 L 180 556 L 866 556" fill="none" strokeWidth={7} />
          <path d="M 206 520 Q 380 420 520 236" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - up} fill="none" strokeWidth={15} stroke="#4fc07f" />
          {dn > 0.01 && <path d="M 520 236 Q 660 262 820 372" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - dn} fill="none" strokeWidth={15} stroke="#ff6b5e" />}
          {dn > 0.95 && <path d="M 848 392 L 802 386 L 830 344 Z" fill="#ff6b5e" />}
          <T x={520} y={596} t="YEAR OF BIRTH" size={30} c="#2f6fd0" />
          {cause && <g transform={`translate(560 470) scale(${Math.min(1.04, pop(now, T10.envir))})`}><rect x={-166} y={-56} width={332} height={112} rx={20} fill="#fff2a8" /><path d="M -138 34 L -138 -8 L -102 -38 L -66 -8 L -66 34 Z" fill="#ff9f7a" /><rect x={-112} y={6} width={20} height={28} fill="#8a5a35" /><T x={-48} y={-6} t="THE WORLD" size={30} c={PAL.navy} anchor="start" /><T x={-48} y={32} t="AROUND THEM" size={26} c="#2f8f5b" anchor="start" /></g>}
          <path d={`M ${NW.pole} 104 L ${NW.pole} ${FEET - 4}`} strokeWidth={17} stroke="#8a93b5" /><circle cx={NW.pole} cy={96} r={14} fill="#ffd23f" /><rect x={NW.pole - 60} y={FEET - 24} width={120} height={22} rx={8} fill="#8a93b5" />
          <g transform={`translate(${NW.pole + 9} 128)`}><path d={band(0, 208)} fill="#d8342c" /><path d={band(78, 130)} fill="#ffffff" stroke="none" /><path d={band(0, 208, 82, 134)} fill="#ffffff" stroke="none" /><path d={band(91, 117)} fill="#27408b" stroke="none" /><path d={band(0, 208, 95, 121)} fill="#27408b" stroke="none" /><path d={band(0, 208)} fill="none" /></g>
        </P>
        <Doctor x={NW.doc} y={FEET} scale={CAST_S} facing={-1} expression={now > T10.rev - 0.1 && !cause ? "worried" : "neutral"} leftArm={idle(now, 1.9)} rightArm={13} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.norway, T10.envir - 0.1, "IN SOME COUNTRIES, IT TURNED", C_WARN], [T10.there, DC.from - 0.35, "AGAIN, THE ENVIRONMENT", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · NOT A STONE
const ST = { flow: { x: 448, y: 288, w: 704, h: 396 }, board: { x: 868, y: 84, w: 420, h: 500 }, ethan: 1468 } as const;
const stNeon = [frNeon("st-flow", ST.flow, NEO.gold), bNeon("st-board", ST.board, NEO.purple)];
const ST_OUT: CamKey = [DD.from, 1.35, ST.flow.x + 60, ST.flow.y + 40];
const Pot: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number; readonly k: number }> = ({ x, y, s, now, k }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`translate(0 -62) scale(${0.35 + 0.65 * k}) rotate(${2.5 * Math.sin(now * 1.9 + x)})`}><path d="M 0 4 Q 6 -60 0 -122" fill="none" strokeWidth={11} stroke="#4fa85a" /><path d="M 2 -52 Q 34 -100 74 -78 Q 52 -36 2 -52 Z" fill="#7ccf72" /><path d="M 1 -74 Q -34 -118 -72 -94 Q -48 -56 1 -74 Z" fill="#8edb9a" /><path d="M 0 -118 Q -26 -156 0 -182 Q 26 -156 0 -118 Z" fill="#7ccf72" /></g>
    <path d="M -52 -66 L 52 -66 L 40 0 L -40 0 Z" fill="#ff9f6b" /><rect x={-58} y={-80} width={116} height={22} rx={7} fill="#ff8a5c" />
  </g>
);
const StoneD: React.FC<Now> = ({ now }) => {
  const c0 = ST.board.x + ST.board.w / 2;
  const p1 = page(now, DC.from - 1, T10.living - 0.05); const p2 = page(now, T10.living - 0.05);
  const no = pop(now, T10.stone + 0.5);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, ST_OUT)} worldW={1920} shot="iq-stone">
        <Room w={1920} wall="#ffe0ea" floor="#a3cfa0" />
        <L kind="bg"><Glow x={ST.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={stNeon} />
        <Fl now={now} n={49} f={ST.flow} />
        <P>
          <rect x={120} y={792} width={656} height={26} rx={9} fill="#c98b5c" /><path d={`M 164 818 L 164 ${FEET - 4} M 732 818 L 732 ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
          <Pot x={222} y={792} s={0.62} now={now} k={0.5} /><Pot x={448} y={792} s={0.62} now={now} k={0.75} /><Pot x={674} y={792} s={0.62} now={now} k={0.95} />
          <Card b={ST.board} /><path d={`M ${c0 - 110} 604 L ${c0 - 134} ${FEET - 4} M ${c0 + 110} 604 L ${c0 + 134} ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={150} t="A FIXED STONE?" size={40} c={PAL.navy} /><path d={`M ${c0 - 150} 508 L ${c0 - 150} 226 L ${c0 - 118} 206 L ${c0 + 96} 206 L ${c0 + 112} 232 L ${c0 + 150} 246 L ${c0 + 150} 508 L ${c0 + 60} 508 L ${c0 + 40} 494 L ${c0 + 14} 508 Z`} fill="#c3cada" /><path d={`M ${c0 - 150} 300 L ${c0 - 112} 318 L ${c0 - 122} 352 M ${c0 + 150} 420 L ${c0 + 118} 408`} fill="none" strokeWidth={5} stroke="#8a93b5" /><T x={c0} y={352} t="IQ" size={104} c="#5e6786" /><path d={`M ${c0 - 70} 400 L ${c0 + 70} 400 M ${c0 - 52} 436 L ${c0 + 52} 436`} strokeWidth={9} stroke="#8a93b5" />
            {no > 0.02 && <g transform={`translate(${c0 + 126} 490) scale(${Math.min(1.05, no)})`}><circle r={48} fill="#ff6b5e" /><path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke="#ffffff" strokeWidth={11} /></g>}</g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={150} t="ALIVE" size={56} c="#2f8f5b" /><Pot x={c0} y={474} s={1.12} now={now} k={0.45 + 0.55 * ease(now, T10.living, DD.from)} />
            <T x={c0} y={522} t="BIOLOGY" size={38} c="#d9622b" o={on(now, T10.bio)} /><T x={c0} y={564} t="+ YOUR WORLD" size={38} c="#2f6fd0" o={on(now, T10.world)} />
            <g transform={`translate(${ST.board.x + 66} 236)`} opacity={on(now, T10.world)}><circle r={30} fill="#ffd23f" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 0 -38 L 0 -48" transform={`rotate(${i * 45 + now * 16})`} strokeWidth={6} stroke="#ffb52e" />)}</g></g>}
        </P>
        <Ethan x={ST.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T10.living ? "happy" : "neutral"} leftArm={idle(now)} rightArm={13} />
        <HostR now={now} x={1824} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.stone, T10.living - 0.1, "NOT CARVED AT BIRTH", C_WARN], [T10.living, DD.from - 0.35, "IT GROWS WITH YOUR WORLD", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== E · TWO HABITS
const HB = { ethan: 226, board: { x: 440, y: 84, w: 760, h: 530 }, bin: 1262, nora: 1486 } as const;
const hbNeon = [bNeon("hb-board", HB.board, NEO.pink)];
const hbGate = mid(HB.board);
const HB_OUT: CamKey = [DE.from, 1.3, hbGate.x, hbGate.y];
const HabitsE: React.FC<Now> = ({ now }) => {
  const c0 = hbGate.x;
  const p1 = page(now, DD.from - 1, T10.obsess - 0.05); const p2 = page(now, T10.obsess - 0.05, T10.instead + 0.15); const p3 = page(now, T10.instead + 0.15);
  const f = ease(now, T10.instead + 0.05, T10.instead + 0.75);
  const cards = [["EXPLAIN BETTER", T10.comm, "#d8f5e6", 1], ["THINK CLEARER", T10.think, "#e2ebff", 2]] as const;
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, HB_OUT)} worldW={1920} shot="iq-habits">
        <Room w={1920} wall="#fff0cf" floor="#8ecbc0" />
        <L kind="bg"><Glow x={HB.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={HB.nora} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={hbNeon} />
        <P>
          <Card b={HB.board} /><Legs b={HB.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={164} t="SO WHAT DO YOU DO" size={52} c={PAL.navy} /><T x={c0} y={232} t="WITH ALL OF THIS?" size={52} c={PAL.navy} />{["70", "100", "130", "160"].map((n, i) => <g key={n} transform={`translate(${c0 - 255 + i * 170} ${420 + 9 * Math.sin(now * 3 + i)})`}><circle r={76} fill={["#ffb52e", "#4fc07f", "#4d92f0", "#a06bf0"][i]} /><T x={0} y={19} t={n} size={54} c="#ffffff" /></g>)}</g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={156} t="ONE NUMBER, ONE TEST" size={46} c={PAL.navy} /><g transform={`rotate(${1.6 * Math.sin(now * 5)} ${c0} 380)`}><rect x={c0 - 170} y={194} width={340} height={380} rx={14} fill="#fffbe9" /><T x={c0} y={262} t="YOUR SCORE" size={42} c={PAL.navy} /><circle cx={c0} cy={390} r={94} fill="none" strokeWidth={9} stroke="#ff6b5e" /><T x={c0} y={428} t="?" size={112} c={PAL.navy} /><path d={`M ${c0 - 120} 520 L ${c0 + 120} 520 M ${c0 - 120} 548 L ${c0 + 50} 548`} strokeWidth={9} stroke="#b9c2d8" /></g></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={156} t="2 PRACTICAL HABITS" size={50} c={PAL.navy} />
            {cards.map(([t, a, c, n], i) => { const k = on(now, a); const x = 634 + i * 372; return <g key={t} transform={`translate(${x} 386)`}><rect x={-170} y={-196} width={340} height={392} rx={22} fill={c} /><circle cx={-122} cy={-148} r={34} fill={i ? "#4d92f0" : "#ffb52e"} /><T x={-122} y={-132} t={String(n)} size={46} c="#ffffff" />
              {i === 1 ? <g transform="translate(0 -8)"><path d="M -34 58 Q -36 34 -58 8 Q -76 -56 -28 -86 Q 0 -102 28 -86 Q 76 -56 58 8 Q 36 34 34 58 Z" fill={k > 0.5 ? "#ffe03f" : "#ffffff"} /><path d="M -30 74 L 30 74 M -22 92 L 22 92" strokeWidth={12} /></g> : <g transform="translate(0 -6)"><path d="M -104 -66 L 50 -66 L 50 20 L -44 20 L -74 54 L -72 20 L -104 20 Z" fill={k > 0.5 ? "#ffffff" : "#eef1f9"} /><path d="M -76 -36 L 22 -36 M -76 -10 L -10 -10" strokeWidth={9} stroke="#4d92f0" /><path d="M 104 4 L -6 4 L -6 78 L 60 78 L 84 104 L 84 78 L 104 78 Z" fill={k > 0.5 ? "#ffe27a" : "#eef1f9"} /><path d="M 22 30 L 78 30 M 22 54 L 56 54" strokeWidth={9} stroke="#d9622b" /></g>}
              <T x={0} y={164} t={k > 0.3 ? t : `HABIT ${n}`} size={35} c={PAL.navy} /></g>; })}</g>}
          {f > 0.01 && f < 0.99 && <g transform={`translate(${lerp(c0, HB.bin, f)} ${lerp(384, 800, f * f) - 190 * Math.sin(f * Math.PI)}) rotate(${f * 420})`}><path d="M -44 -8 L -26 -42 L 12 -46 L 44 -18 L 38 22 L 8 46 L -34 32 Z" fill="#fffbe9" /><path d="M -22 -16 L 4 4 L 22 -18 M -10 22 L 4 4" fill="none" strokeWidth={5} stroke="#b9c2d8" /></g>}
          <path d={`M ${HB.bin - 58} 770 L ${HB.bin + 58} 770 L ${HB.bin + 44} ${FEET - 3} L ${HB.bin - 44} ${FEET - 3} Z`} fill="#8fb9f0" /><rect x={HB.bin - 66} y={752} width={132} height={22} rx={8} fill="#6aa8ff" /><path d={`M ${HB.bin - 22} 796 L ${HB.bin - 17} 880 M ${HB.bin + 22} 796 L ${HB.bin + 17} 880`} strokeWidth={6} stroke="#4d78c0" />
        </P>
        <Ethan x={HB.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.instead ? "happy" : now > T10.obsess ? "worried" : "neutral"} leftArm={13} rightArm={idle(now)} />
        <Nora x={HB.nora} y={FEET} scale={CAST_S} facing={-1} expression={now > T10.obsess ? "happy" : "neutral"} leftArm={idle(now, 1.8)} rightArm={13} />
        <HostR now={now} x={1836} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.obsess, T10.instead - 0.1, "DON'T OBSESS OVER THE SCORE", C_WARN], [T10.two, T10.think - 0.1, "TAKE THESE TWO INSTEAD", C_KEY], [T10.think, DE.from - 0.35, "USEFUL AT ANY SCORE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · HABIT ONE: press pause
const PA = { ethan: 236, board: { x: 470, y: 84, w: 640, h: 530 }, vol: 1360 } as const;
const paNeon = [bNeon("pa-board", PA.board, NEO.cyan)];
const paGate = mid(PA.board);
const PA_OUT: CamKey = [DF.from, 1.3, paGate.x, paGate.y];
const PauseF: React.FC<Now> = ({ now }) => {
  const c0 = paGate.x;
  const p1 = page(now, DE.from - 1, T10.pause - 0.05); const p2 = page(now, T10.pause - 0.05);
  const pr = pop(now, T10.pause);
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, PA_OUT)} worldW={1920} shot="iq-pause">
        <Room w={1920} wall="#dbe8ff" floor="#f0c39a" />
        <L kind="bg"><Glow x={PA.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={PA.vol} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={paNeon} />
        <P>
          <Card b={PA.board} /><Legs b={PA.board} />
          {p1 > 0.01 && <g opacity={p1}><circle cx={c0 - 178} cy={148} r={38} fill="#ffb52e" /><T x={c0 - 178} y={166} t="1" size={52} c="#ffffff" /><T x={c0 + 34} y={166} t="HABIT ONE" size={52} c={PAL.navy} />
            {([["A", 562, "#ffe3a8"], ["D", 1018, "#d8f5e6"]] as const).map(([t, x, c]) => <g key={t}><rect x={x - 62} y={238} width={124} height={124} rx={20} fill={c} /><T x={x} y={324} t={t} size={70} c={PAL.navy} /></g>)}
            <path d="M 642 300 L 914 300" strokeWidth={13} stroke="#ff6b5e" strokeDasharray="30 22" strokeDashoffset={-now * 60} /><path d="M 944 300 L 908 276 L 908 324 Z" fill="#ff6b5e" />
            <T x={c0} y={450} t="SO A MEANS D" size={52} c={PAL.navy} /><T x={c0} y={546} t={now > T10.obvious - 0.1 ? "\"IT'S OBVIOUS!\"" : "\"SEE?\""} size={50} c="#d9622b" /></g>}
          {p2 > 0.01 && <g opacity={p2}><circle cx={c0} cy={238} r={112 * Math.min(1.05, pr)} fill="#4d92f0" /><path d={`M ${c0 - 32} 190 L ${c0 - 32} 286 M ${c0 + 32} 190 L ${c0 + 32} 286`} strokeWidth={34} stroke="#ffffff" strokeLinecap="butt" />
            {([["CARELESS?", T10.care], ["STUBBORN?", T10.stub]] as const).map(([t, a], i) => { const k = now > a + 0.25; return <g key={t} transform={`translate(${c0} ${422 + i * 104})`}><rect x={-240} y={-42} width={480} height={86} rx={18} fill={k ? "#eceff7" : "#ffe1dc"} /><T x={-30} y={18} t={t} size={48} c={k ? "#8a93b5" : PAL.navy} /><circle cx={190} r={29} fill="#ffffff" stroke="#a9b3cf" strokeDasharray="9 8" />{k && <g transform={`translate(190 0) scale(${Math.min(1.05, pop(now, a + 0.25))})`}><circle r={30} fill="#ff6b5e" /><path d="M -11 -11 L 11 11 M 11 -11 L -11 11" stroke="#ffffff" strokeWidth={8} /></g>}</g>; })}</g>}
        </P>
        <Ethan x={PA.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.pause ? "neutral" : "happy"} leftArm={13} rightArm={idle(now)} />
        <Vol n={3} x={PA.vol} y={FEET} scale={CAST_S} facing={-1} expression="worried" leftArm={idle(now, 1.8)} rightArm={13} />
        <Icon x={1582} y={214} p={box(now, T10.first + 0.9)} s={1 + 0.04 * Math.sin(now * 4)}><circle r={62} fill="#ffe27a" /><T x={0} y={34} t="?" size={96} c={PAL.navy} /></Icon>
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.obvious, T10.pause - 0.1, "OBVIOUS TO YOU, NOT TO THEM", C_WARN], [T10.pause, DF.from - 0.35, "PAUSE BEFORE YOU JUDGE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== G · THE MISSING STEPS
const MS = { x: 400, board: { x: 640, y: 84, w: 600, h: 474 }, flow: { x: 1572, y: 250, w: 500, h: 281 } } as const;
const msNeon = [bNeon("ms-board", MS.board, NEO.orange), frNeon("ms-flow", MS.flow, NEO.green)];
const MS_OUT: CamKey = [DG.from, 1.4, MS.flow.x - 40, MS.flow.y + 60];
const StepsG: React.FC<Now> = ({ now }) => {
  const c0 = MS.board.x + MS.board.w / 2;
  const taps = now > T10.tap && now < T10.skip + 0.2; const beat = taps ? Math.abs(Math.sin(now * 7.5)) : 0;
  const full = now > T10.clear - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, MS_OUT)} worldW={1920} shot="iq-steps">
        <Room w={1920} wall="#ffe6d6" floor="#a5bdf0" />
        <L kind="bg"><Glow x={MS.x} y={560} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={msNeon} />
        <Fl now={now} n={50} f={MS.flow} />
        <P>
          <Card b={MS.board} /><T x={c0} y={146} t={full ? "NOW IT'S CLEAR" : "THE STEPS YOU SKIP"} size={42} c={full ? "#2f8f5b" : PAL.navy} />
          {[0, 1, 2, 3, 4].map((i) => { const solid = i === 0 || i === 4 ? 1 : on(now, T10.steps + (i - 1) * 0.3); const h = 90 + i * 68; const x = 666 + i * 111; return <g key={i}><rect x={x} y={538 - h} width={104} height={h} rx={12} fill="#f5f7fd" strokeDasharray="13 11" stroke="#a9b3cf" />{solid > 0.01 && <rect x={x} y={538 - h} width={104} height={h} rx={12} fill={CUBE[i]} opacity={solid} />}<T x={x + 52} y={538 - h + 62} t={solid > 0.5 ? String(i + 1) : "?"} size={52} c={solid > 0.5 ? "#ffffff" : "#a9b3cf"} /></g>; })}
        </P>
        <Seat x={MS.x} s={CAST_S} facing={1} />
        <Ethan x={MS.x} y={FEET} scale={CAST_S} sitting facing={1} expression={full ? "happy" : now > T10.skip ? "shock" : "happy"} rightArm={69 + 5 * beat} leftArm={22} />
        <TapTable />
        {taps && beat < 0.55 && <P w={6}><path d="M 724 646 L 746 634 M 728 662 L 752 660" fill="none" /></P>}
        <Icon x={330} y={164} p={box(now, T10.tap)}><rect x={-222} y={-62} width={444} height={124} rx={22} fill="#ffffff" /><circle cx={-172} cy={0} r={30} fill="#ff7f6e" /><T x={-172} y={15} t="♪" size={42} c="#ffffff" /><T x={34} y={-6} t="HAPPY" size={38} c={PAL.navy} /><T x={34} y={38} t="BIRTHDAY" size={38} c={PAL.navy} /></Icon>
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.tap, T10.skip - 0.1, "ONLY YOU CAN HEAR THE TUNE", C_WARN], [T10.steps, DG.from - 0.35, "SHOW THE MISSING STEPS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== H · HABIT TWO: too much at once
const OV = { ethan: 226, board: { x: 440, y: 84, w: 800, h: 530 }, cowan: 1450 } as const;
const ovNeon = [bNeon("ov-board", OV.board, NEO.purple)];
const ovGate = mid(OV.board);
const OV_OUT: CamKey = [DH.from, 1.3, ovGate.x, ovGate.y];
const Gear: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly a: number; readonly c: string }> = ({ x, y, r, a, c }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={-r * 0.19} y={-r * 1.28} width={r * 0.38} height={r * 0.5} rx={4} fill={c} transform={`rotate(${i * 45})`} />)}<circle r={r} fill={c} /><circle r={r * 0.36} fill="#ffffff" /></g>
);
const FourH: React.FC<Now> = ({ now }) => {
  const c0 = ovGate.x;
  const p1 = page(now, DG.from - 1, T10.rem - 0.05); const p2 = page(now, T10.rem - 0.05);
  const cols = [["SYSTEM", T10.sys, "#e2ebff"], ["FORM", T10.form, "#fff2cf"], ["CHAT", T10.fast, "#ffe3ee"]] as const;
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, OV_OUT)} worldW={1920} shot="iq-four">
        <Room w={1920} wall="#e3f7cf" floor="#d9a58a" />
        <L kind="bg"><Glow x={OV.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={OV.cowan} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={ovNeon} />
        <P>
          <Card b={OV.board} /><Legs b={OV.board} />
          {p1 > 0.01 && <g opacity={p1}><circle cx={c0 - 178} cy={146} r={36} fill="#4d92f0" /><T x={c0 - 178} y={163} t="2" size={48} c="#ffffff" /><T x={c0 + 34} y={164} t="HABIT TWO" size={50} c={PAL.navy} />
            {cols.map(([t, a, c], i) => { const x = 588 + i * 252; const k = pop(now, a - 0.05); const lit = k > 0.05; return <g key={t} transform={`translate(${x} 396)`}><rect x={-116} y={-196} width={232} height={392} rx={20} fill={lit ? c : "#eef1f9"} />{!lit && <T x={0} y={24} t="?" size={110} c="#a9b3cf" />}
              {lit && i === 0 && <><Gear x={-34} y={-104} r={42} a={now * 50} c="#4d92f0" /><Gear x={44} y={-30} r={42} a={-now * 50 + 22} c="#ffb52e" /><Gear x={-34} y={50} r={42} a={now * 50 + 10} c="#ff7f6e" /></>}
              {lit && i === 1 && <><rect x={-84} y={-164} width={168} height={270} rx={8} fill="#ffffff" />{Array.from({ length: 9 }, (_, j) => <path key={j} d={`M -66 ${-138 + j * 27} L ${j % 3 === 2 ? 18 : 66} ${-138 + j * 27}`} strokeWidth={9} stroke={j % 3 === 0 ? "#4a5377" : "#a9b3cf"} />)}</>}
              {lit && i === 2 && [0, 1, 2, 3].map((j) => { const q = (now * 0.9 + j * 0.25) % 1; const y = 78 - j * 62 ; return <g key={j} transform={`translate(${j % 2 ? 20 : -20} ${y}) scale(${0.94 + 0.08 * Math.sin(q * Math.PI * 2)})`}><rect x={-76} y={-24} width={152} height={48} rx={22} fill={["#ffffff", "#ffd23f", "#8edb9a", "#8fb9f0"][j]} />{[-34, 0, 34].map((d) => <circle key={d} cx={d} r={7} fill={PAL.ink} stroke="none" />)}</g>; })}
              <T x={0} y={164} t={t} size={40} c={PAL.navy} /></g>; })}</g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={156} t="YOUR MIND HOLDS ABOUT" size={44} c={PAL.navy} /><T x={c0} y={384} t="4" size={250} c="#d8342c" />
            <rect x={530} y={560} width={620} height={26} rx={8} fill="#e0a468" />{[0, 1, 2, 3].map((i) => { const k = pop(now, T10.rem + 0.35 + i * 0.32); return <g key={i}><rect x={c0 - 267 + i * 142} y={452} width={108} height={106} rx={12} fill="#f5f7fd" stroke="#a9b3cf" strokeDasharray="13 11" />{k > 0.02 && <g opacity={Math.min(1, k * 2)} transform={`translate(0 ${-40 * Math.max(0, 1 - k)})`}><Cube x={c0 - 213 + i * 142} y={559} s={108} n={i} /><T x={c0 - 213 + i * 142} y={534} t={String(i + 1)} size={62} c="#ffffff" /></g>}</g>; })}</g>}
        </P>
        <Ethan x={OV.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.rem ? "happy" : now > T10.form ? "shock" : "worried"} sweat={now > T10.over && now < T10.rem ? 3 : 0} leftArm={13} rightArm={idle(now)} />
        <Cowan x={OV.cowan} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={idle(now, 1.9)} rightArm={13} />
        <NameTag x={OV.cowan} y={118} name="NELSON COWAN" p={box(now, T10.rem)} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.over, T10.rem - 0.1, "TOO MUCH AT ONCE", C_WARN], [T10.four, DH.from - 0.35, "FOUR CHUNKS AT A TIME", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== I · THE DESK (approved set)
const DE_OUT: CamKey = [DI.from, 1.35, DESK.flow.x - 40, DESK.flow.y + 60];
const PG = { x: 806, y: 96, w: 312, h: 456 } as const;
const DeskI: React.FC<Now> = ({ now }) => {
  const one = now > T10.slow; const small = pop(now, T10.shrink + 0.2);
  return (
    <>
      <SafeShot now={now} keys={hold(DH.to, DI.from, DE_OUT)} worldW={1920} shot="iq-desk">
        <Desk now={now} />
        <Seat x={DESK.ethan} s={CAST_S} facing={1} />
        <Ethan x={DESK.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T10.off ? "happy" : "worried"} sweat={now < T10.off ? 2 : 0} rightArm={60 + (now > T10.off ? 5 * Math.sin(now * 4) : 0)} leftArm={16} />
        <DeskTop />
        <P>
          <rect x={PG.x} y={PG.y} width={PG.w} height={PG.h} rx={16} fill="#fffdf4" /><T x={PG.x + PG.w / 2} y={PG.y + 62} t="ON PAPER" size={42} c={PAL.navy} />
          {[0, 1, 2, 3, 4].map((i) => { const k = ease(now, T10.off + i * 0.14, T10.off + 0.5 + i * 0.14); const a = now * 2.4 + (i * Math.PI * 2) / 5; const ry = PG.y + 120 + i * 70; const x = lerp(620 + 122 * Math.cos(a), PG.x + 52, k); const y = lerp(160 + 46 * Math.sin(a), ry, k); const dim = one && i > 0; return <g key={i} opacity={dim ? 0.3 : 1}><rect x={PG.x + 90} y={ry - 13} width={[186, 150, 176, 132, 164][i]} height={26} rx={10} fill={one && i === 0 ? "#ffd23f" : "#dfe5f5"} stroke="none" /><g transform={`translate(${x} ${y}) rotate(${(1 - k) * 14 * Math.sin(now * 5 + i)})`}><Cube x={0} y={24} s={48} n={i} /></g></g>; })}
          {small > 0.02 && <g transform={`translate(0 ${-60 * Math.max(0, 1 - small)})`} opacity={Math.min(1, small * 2)}><Cube x={962} y={684} s={92} n={0} /><T x={962} y={662} t="1" size={56} c="#ffffff" /></g>}
        </P>
        <Tick x={1052} y={618} ok p={box(now, T10.fits)} s={0.9} />
        <HostR now={now} x={1790} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.dont, T10.off - 0.1, "DON'T JUGGLE IT ALL", C_WARN], [T10.off, T10.slow - 0.1, "PUT IT ON PAPER", C_GOOD], [T10.slow, T10.shrink - 0.1, "SLOW THE PACE", undefined], [T10.shrink, DI.from - 0.35, "ONE PIECE THAT FITS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== J · ONE ROOM, TWO REALITIES
const TW = { ethan: 214, l: { x: 400, y: 92, w: 420, h: 440 }, r: { x: 880, y: 92, w: 420, h: 440 }, nora: 1490 } as const;
const twNeon = [bNeon("tw-l", TW.l, NEO.orange), bNeon("tw-r", TW.r, NEO.blue)];
const twGate = mid(TW.r);
const TW_OUT: CamKey = [DJ.from, 1.35, twGate.x, twGate.y];
const TwoJ: React.FC<Now> = ({ now }) => {
  const p1 = page(now, DI.from - 1, T10.wild - 0.05); const p2 = page(now, T10.wild - 0.05);
  const d = ease(now, T10.diff - 0.1, T10.diff + 0.6);
  const pic = (b: typeof TW.l | typeof TW.r, hot: boolean) => (
    <g transform={`translate(${b.x} ${b.y})`}>
      <rect x={20} y={20} width={380} height={318} rx={14} fill={d > 0.02 ? (hot ? "#ffd9cc" : "#dcebff") : "#eef1f9"} /><rect x={20} y={262} width={380} height={76} rx={10} fill={d > 0.02 ? (hot ? "#f0a183" : "#9dbcf0") : "#cfd6ea"} />
      <rect x={52} y={48} width={104} height={104} rx={8} fill="#c9ecff" /><path d="M 104 48 L 104 152 M 52 100 L 156 100" strokeWidth={6} />
      <path d="M 122 224 L 298 224 M 146 224 L 146 304 M 274 224 L 274 304" strokeWidth={15} stroke="#8a5a35" /><rect x={186} y={168} width={48} height={50} rx={8} fill="#ff7f6e" /><path d="M 234 180 Q 258 192 234 206" fill="none" strokeWidth={8} />
      {hot && d > 0.02 && [[214, 74], [292, 62], [356, 106], [262, 122], [346, 186], [82, 192], [330, 246]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${22 * Math.sin(now * 8 + i * 2)}) scale(${d})`}><path d="M -20 8 L -6 -20 L 4 2 L 20 -10 L 6 20 L -4 0 Z" fill={["#ffd23f", "#ff6b5e", "#a06bf0"][i % 3]} /></g>)}
      {!hot && d > 0.02 && [0, 1, 2].map((i) => <g key={i} transform={`translate(${214 + i * 72} ${100}) scale(${d})`}><circle r={29} fill="#ffffff" /><T x={0} y={14} t={String(i + 1)} size={38} c="#2f6fd0" />{i < 2 && <path d="M 33 0 L 40 0" strokeWidth={7} />}</g>)}
      <T x={210} y={402} t={d > 0.5 ? (hot ? "NOISE" : "A CLEAR PLAN") : "THE ROOM"} size={46} c={d > 0.5 ? (hot ? "#d8342c" : "#2f6fd0") : PAL.navy} />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={hold(DI.to, DJ.from, TW_OUT)} worldW={1920} shot="iq-two">
        <Room w={1920} wall="#ffe9b8" floor="#b6a3e0" />
        <L kind="bg"><Glow x={TW.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={TW.nora} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={twNeon} />
        <P>
          <Card b={TW.l} /><Card b={TW.r} />
          {p1 > 0.01 && <g opacity={p1}>{pic(TW.l, true)}{pic(TW.r, false)}</g>}
          {p2 > 0.01 && <g opacity={p2}>{[TW.l, TW.r].map((b, i) => <g key={b.x}><rect x={b.x + 20} y={b.y + 20} width={380} height={400} rx={14} fill={i ? "#e2d5ff" : "#ffd6ea"} /><T x={b.x + 210} y={b.y + 312 + 7 * Math.sin(now * 4 + i)} t="?" size={270} c={i ? "#7b4fd6" : "#e0488f"} /></g>)}</g>}
          <rect x={470} y={640} width={760} height={122} rx={26} fill="#7ed0a7" /><rect x={444} y={748} width={812} height={76} rx={20} fill="#8edb9a" /><path d={`M 500 824 L 500 ${FEET - 4} M 1200 824 L 1200 ${FEET - 4}`} strokeWidth={21} stroke="#8a5a35" /><path d="M 723 646 L 723 822 M 977 646 L 977 822" strokeWidth={4} />
        </P>
        <Ethan x={TW.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T10.diff ? "worried" : "neutral"} sweat={now > T10.diff && now < T10.wild ? 2 : 0} leftArm={13} rightArm={idle(now)} />
        <Nora x={TW.nora} y={FEET} scale={CAST_S} facing={-1} expression={now > T10.wild ? "shock" : "happy"} leftArm={idle(now, 1.8)} rightArm={13} />
        <HostR now={now} x={1840} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.same, T10.diff - 0.1, "TWO PEOPLE, ONE ROOM", undefined], [T10.diff, T10.wild - 0.1, "TWO DIFFERENT REALITIES", C_KEY], [T10.wild, DJ.from - 0.35, "A WILDER QUESTION", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== K · THE FILTER
const FI = { brain: 266, board: { x: 510, y: 84, w: 720, h: 530 }, flow: { x: 1570, y: 250, w: 500, h: 281 } } as const;
const fiNeon = [bNeon("fi-board", FI.board, NEO.pink), frNeon("fi-flow", FI.flow, NEO.cyan)];
const FI_OUT: CamKey = [DK.from, 1.4, FI.flow.x - 40, FI.flow.y + 60];
const FilterK: React.FC<Now> = ({ now }) => {
  const off = ease(now, T10.stops, T10.stops + 0.35);
  const gh = (a: number, x: number, y: number, s: number, el: React.ReactNode) => { const k = pop(now, a); return k > 0.02 ? <g transform={`translate(${x} ${y + 7 * Math.sin(now * 2.6 + x)}) scale(${Math.min(1.05, k) * s})`} opacity={0.8 + 0.18 * Math.sin(now * 5 + x)}>{el}</g> : null; };
  const G = { stroke: "#b03fd0", strokeDasharray: "12 8", strokeWidth: 5, fill: "#f3d9ff" } as const;
  return (
    <>
      <SafeShot now={now} keys={hold(DJ.to, DK.from, FI_OUT, 0.5)} worldW={1920} shot="iq-filter">
        <Room w={1920} wall="#d9d3ff" floor="#f2b9a0" />
        <L kind="bg"><Glow x={FI.brain} y={620} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={fiNeon} />
        <Fl now={now} n={52} f={FI.flow} />
        <P>
          <Card b={FI.board} /><Legs b={FI.board} />
          <T x={690} y={146} t="REALITY FILTER" size={40} c={PAL.navy} /><rect x={1006} y={104} width={190} height={62} rx={31} fill={off > 0.5 ? "#ff6b5e" : "#4fc07f"} /><circle cx={1165 - 128 * off} cy={135} r={24} fill="#ffffff" /><T x={off > 0.5 ? 1118 : 1078} y={150} t={off > 0.5 ? "OFF" : "ON"} size={36} c="#ffffff" />
          <rect x={534} y={188} width={672} height={402} rx={14} fill="#fff6e3" /><rect x={534} y={506} width={672} height={84} rx={10} fill="#e0b48a" />
          <rect x={574} y={222} width={128} height={118} rx={8} fill="#c9ecff" /><path d="M 638 222 L 638 340 M 574 281 L 702 281" strokeWidth={6} />
          <path d="M 804 440 L 960 440 M 826 440 L 826 552 M 938 440 L 938 552" strokeWidth={16} stroke="#8a5a35" /><path d="M 640 390 L 640 464 L 716 464 M 648 464 L 648 552 M 708 464 L 708 552" fill="none" strokeWidth={15} stroke="#4d92f0" /><rect x={862} y={388} width={42} height={44} rx={7} fill="#ff7f6e" />
          {gh(T10.inv - 0.05, 1096, 420, 1, <><circle cy={-92} r={42} {...G} /><path d="M -58 118 L -58 10 Q -56 -42 0 -42 Q 56 -42 58 10 L 58 118 Z" {...G} /></>)}
          {gh(T10.inv + 0.5, 790, 292, 1, <><path d="M 0 0 Q -52 -54 -64 -10 Q -62 32 0 8 Q 62 32 64 -10 Q 52 -54 0 0 Z" {...G} /><path d="M 0 -20 L 0 26" stroke="#b03fd0" strokeWidth={9} /></>)}
          {gh(T10.arent, 940, 268, 1, <><path d="M 0 -48 L 13 -15 L 48 -13 L 21 9 L 30 44 L 0 25 L -30 44 L -21 9 L -48 -13 L -13 -15 Z" {...G} /></>)}
          {gh(T10.arent + 0.4, 770, 562, 0.68, <><path d="M -58 14 Q -58 -26 -8 -24 L 16 -24 L 20 -50 L 34 -34 L 50 -34 L 62 -50 L 64 -12 Q 62 8 40 10 L 40 24 L -50 24 Z" {...G} /></>)}
        </P>
        <Brain x={FI.brain} y={FEET} scale={1.55} mood={now > T10.inv ? "neutral" : off > 0.5 ? "sad" : "happy"} leftArm={22 + 3 * Math.sin(now * 1.8)} rightArm={now > T10.inv ? 36 + 5 * Math.sin(now * 4) : 24} />
        <Bubble x={266} y={258} t={now > T10.inv ? "Looks real|to me!" : "Filter off..."} p={box(now, T10.stops + 0.4)} tx={266} ty={452} size={38} fill="#ffe3ee" />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.stops, T10.inv - 0.1, "WHAT IF THE FILTER FAILS?", C_WARN], [T10.arent, DK.from - 0.35, "THINGS THAT AREN'T THERE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== L · NEXT
const NX = { ethan: 226, board: { x: 440, y: 84, w: 800, h: 530 }, nora: 1470 } as const;
const nxNeon = [bNeon("nx-board", NX.board, NEO.cyan)];
const NX_KEYS: readonly CamKey[] = [[DK.to, 1.0, 960, 540], [ACT10_END, 1.0, 960, 540]];
const NextL: React.FC<Now> = ({ now }) => {
  const c0 = NX.board.x + NX.board.w / 2;
  const wow = now > T10.hall;
  return (
    <>
      <SafeShot now={now} keys={NX_KEYS} worldW={1920} shot="iq-next">
        <Room w={1920} wall="#cfe6ff" floor="#f4c777" />
        <L kind="bg"><Glow x={NX.ethan} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={NX.nora} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={nxNeon} />
        <P>
          <rect x={NX.board.x} y={NX.board.y} width={NX.board.w} height={NX.board.h} rx={18} fill="#2b2f6b" /><Legs b={NX.board} />
          <T x={c0} y={156} t="NEXT STORY" size={50} c="#ffd23f" />
          <T x={590} y={436} t="8" size={320} c="#ff8fb3" />
          {Array.from({ length: 8 }, (_, i) => { const k = ease(now, T10.eight + i * 0.1, T10.eight + 0.25 + i * 0.1); const w = 170 + i * 42; return <g key={i}><rect x={716} y={410 - i * 31} width={w} height={24} rx={8} fill="none" stroke="#8f8ad0" strokeWidth={2.4} strokeDasharray="10 8" /><rect x={716} y={410 - i * 31} width={w * Math.max(0.02, k)} height={24} rx={8} opacity={k > 0.01 ? 1 : 0} fill={["#ffd23f", "#ffb52e", "#ff9f6b", "#ff7f6e", "#ff8fb3", "#c98bf0", "#8fb9f0", "#7fe0c4"][i]} /></g>; })}
          <T x={c0} y={506} t="LEVELS OF" size={44} c="#ffffff" /><T x={c0} y={572} t="HALLUCINATION" size={60} c="#ffffff" />
        </P>
        <Icon x={840} y={728} p={box(now, T10.drugs)}><rect x={-160} y={-48} width={320} height={96} rx={22} fill="#c9f5d8" /><T x={0} y={18} t="NO DRUGS" size={50} c="#2f8f5b" /></Icon>
        <Ethan x={NX.ethan} y={FEET} scale={CAST_S} facing={1} expression={wow ? "shock" : "happy"} leftArm={13} rightArm={idle(now)} />
        <Nora x={NX.nora} y={FEET} scale={CAST_S} facing={-1} expression={wow ? "shock" : "happy"} leftArm={idle(now, 1.8)} rightArm={13} />
        <HostR now={now} x={1830} wow={wow} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T10.next, T10.drugs - 0.1, "YOUR OWN BRAIN MAKES THEM", C_KEY], [T10.drugs, ACT10_END + 1, "SEE YOU IN THE NEXT ONE", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT10_SCENES = [
  crossScene("iq-dive-retest", TUNE_OUT.from, TUNE_OUT.to, { outer: TuneN, inner: WhyA, portal: g(TUNE_KEYS, TUNE_OUT.from, TUNE_GATE), flash: null }),
  mkScene("iq-why", TUNE_OUT.to, DA.from, WhyA),
  dive("iq-dive-dna", DA, WhyA, CausesB, WY_OUT, wyGate), mkScene("iq-causes", DA.to, DB.from, CausesB),
  dive("iq-dive-table", DB, CausesB, NorwayC, CA_OUT, CA.flow), mkScene("iq-norway", DB.to, DC.from, NorwayC),
  dive("iq-dive-reverse", DC, NorwayC, StoneD, NW_OUT, nwGate), mkScene("iq-stone", DC.to, DD.from, StoneD),
  dive("iq-dive-tree", DD, StoneD, HabitsE, ST_OUT, ST.flow), mkScene("iq-habits", DD.to, DE.from, HabitsE),
  dive("iq-dive-habits", DE, HabitsE, PauseF, HB_OUT, hbGate), mkScene("iq-pause", DE.to, DF.from, PauseF),
  dive("iq-dive-pause", DF, PauseF, StepsG, PA_OUT, paGate), mkScene("iq-steps", DF.to, DG.from, StepsG),
  dive("iq-dive-blocks", DG, StepsG, FourH, MS_OUT, MS.flow), mkScene("iq-four", DG.to, DH.from, FourH),
  dive("iq-dive-four", DH, FourH, DeskI, OV_OUT, ovGate), mkScene("iq-desk", DH.to, DI.from, DeskI),
  dive("iq-dive-paper", DI, DeskI, TwoJ, DE_OUT, DESK.flow), mkScene("iq-two", DI.to, DJ.from, TwoJ),
  dive("iq-dive-question", DJ, TwoJ, FilterK, TW_OUT, twGate), mkScene("iq-filter", DJ.to, DK.from, FilterK),
  dive("iq-dive-ghost", DK, FilterK, NextL, FI_OUT, FI.flow), mkScene("iq-next", DK.to, ACT10_END, NextL),
];

export const ACT10_SFX: SfxCue[] = [
  cue(TUNE_OUT.from, "whoosh"), cue(T10.why + 0.5, "pop-small"), cue(T10.few, "click"), cue(T10.dna, "swipe", 0.4), cue(T10.mut, "pop"), cue(DA.from, "whoosh"),
  cue(T10.food, "pop"), cue(T10.school, "pop-small"), cue(T10.sick, "pop"), cue(T10.puzzle, "click"), cue(DB.from, "whoosh"),
  cue(T10.norway, "pop-small"), cue(T10.rev - 0.4, "power-down", 0.35), cue(T10.envir, "pop"), cue(T10.there + 0.2, "click"), cue(DC.from, "whoosh"),
  cue(T10.fe, "pop-small"), cue(T10.stone + 0.5, "knock", 0.35), cue(T10.living, "swipe", 0.4), cue(T10.bio, "pop"), cue(T10.world, "pop-small"), cue(DD.from, "whoosh"),
  cue(T10.so + 0.3, "pop"), cue(T10.obsess, "swipe", 0.4), cue(T10.num, "pop-small"), cue(T10.instead + 0.05, "swipe", 0.4), cue(T10.instead + 0.75, "knock", 0.3), cue(T10.two, "pop"), cue(T10.think, "ding", 0.4), cue(T10.comm, "pop"), cue(DE.from, "whoosh"),
  cue(T10.first, "pop"), cue(T10.first + 0.9, "pop-small"), cue(T10.obvious, "click"), cue(T10.pause, "click"), cue(T10.care + 0.25, "pop"), cue(T10.stub + 0.25, "pop-small"), cue(DF.from, "whoosh"),
  cue(T10.ask + 0.2, "pop-small"), cue(T10.tap, "pop"), cue(T10.tap + 0.7, "knock", 0.25), cue(T10.steps, "click"), cue(T10.steps + 0.6, "click"), cue(T10.clear, "ding", 0.4), cue(DG.from, "whoosh"),
  cue(T10.second, "pop"), cue(T10.over, "pop-small"), cue(T10.sys, "pop"), cue(T10.form, "swipe", 0.4), cue(T10.fast, "notification", 0.35), cue(T10.rem, "pop"), cue(T10.rem + 0.67, "click"), cue(T10.rem + 1.31, "click"), cue(DH.from, "whoosh"),
  cue(T10.dont, "pop-small"), cue(T10.off, "swipe", 0.4), cue(T10.off + 0.5, "marker", 0.4), cue(T10.slow, "click"), cue(T10.shrink + 0.2, "pop"), cue(T10.fits, "ding", 0.4), cue(DI.from, "whoosh"),
  cue(T10.same, "pop-small"), cue(T10.diff, "swipe", 0.4), cue(T10.filt, "click"), cue(T10.wild, "pop"), cue(DJ.from, "whoosh"),
  cue(T10.stops, "power-down", 0.35), cue(T10.stops + 0.5, "pop-small"), cue(T10.inv, "sparkle-twinkle", 0.35), cue(T10.inv + 0.5, "pop"), cue(T10.arent, "pop-small"), cue(T10.arent + 0.4, "pop"), cue(DK.from, "whoosh"),
  cue(T10.next, "pop"), ...[0, 2, 4, 6].map((i) => cue(T10.eight + i * 0.1, i % 4 ? "click" : "pop-small", 0.7)), cue(T10.hall, "pop"), cue(T10.drugs, "ding", 0.4),
];
