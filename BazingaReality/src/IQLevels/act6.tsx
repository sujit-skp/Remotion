// Story 18.2 · ACT 6 = PART 6 ("In everyday life…" → "…someone who doesn't see it yet.") — IQ 130 in real life + the Curse of Knowledge.
//  A  MEETING — the bonus everyone applauds, and month three (Flow s30) → through the board →
//  B  DOMINOES — closed early, opened again, volume up, agents quit (Flow s31) → through the still →
//  C  CAREERS — a superpower? The Swedish men, a link and not a cause, social friction → through the board →
//  D  STANFORD, 1990 — Elizabeth Newton (campus photo + Flow s32) → through the still →
//  E  TAP LAB — tapper, listener, "about fifty percent" (Flow s33) → through the still →
//  F  THE RESULT — 3 of 120 songs, random Morse code (Morse key photo) → through the board →
//  G  THE CURSE — 1989, once you see the star (Flow s34). Part 7 opens with the dive into the still.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { PAT_GATE, PAT_KEYS, PAT_OUT, PatternF } from "./act5";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { CAST_S, Ethan, NameTag, Newton, O, PAL, Vol } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { ease, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { Note, TAP, TapLab, TapTable } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 637;
export const T6 = {
  daily: at("In everyday life", A), second: at("seeing second", A), third: at("and third", A), before: at("before other people", A), imagine: at("Imagine a company", A), bonus: at("new bonus policy", A), reward: at("rewarding employees", A), tickets: at("closing customer support", A), fast: at("as fast as possible", A), applaud: at("While the room", A), mind: at("the mind at one hundred", A), domino: at("invisible dominoes", A), months: at("three months down", A), roadEnd: endOf("down the road", A),
  close: at("employees will start", A), metric: at("to hit the metric", A), dup: at("angry customers", A), vol: at("total volume", A), sky: at("will skyrocket", A), agents: at("the best agents", A), quitEnd: endOf("burn out and quit", A),
  superp: at("That sounds like", 673), careers: at("many analytical careers", 673), itIs: at("it is", 677), study: at("In one study", 678), million: at("a million Swedish", 678), higher: at("higher scores", 678), visits: at("fewer hospital visits", 678), link: at("That is a link", 686), cause: at("not proof", 686), but: at("But here is the part", 689), hidden: at("seeing the hidden", 692), friction: at("quiet social friction", 692), frictionEnd: endOf("quiet social friction", 692),
  y1990: at("In 1990", 696), newton: at("Elizabeth Newton", 696), exper: at("psychology experiment", 696), experEnd: endOf("psychology experiment", 696),
  paired: at("She paired", 704), tapper: at("to be a tapper", 704), listener: at("to be a listener", 704), picked: at("The tapper picked", 704), happy: at("Happy Birthday", 704), banner: at("or The Star", 712), tapped: at("and tapped the rhythm", 712), guess: at("The listener had to guess", 712), before2: at("Before the listeners", 720), asked: at("Newton asked", 720), fifty: at("about fifty percent", 720), after: at("After all", 728), boom: at("booming crystal", 728), headsEnd: endOf("inside their own heads", 728),
  real: at("In reality", 733), songs: at("out of one hundred twenty", 733), three: at("guessed just three", 733), pct: at("two and a half", 737), listen: at("To the listener", 740), morse: at("random Morse", 740), morseEnd: endOf("random Morse code", 740),
  curse: at("called the Curse", 744), econ: at("three economists", 744), y1989: at("in 1989", 744), once: at("Once your brain", 750), deeply: at("a pattern deeply", 750), unknow: at("to un", 752), imagine2: at("and imagine what", 752), someone: at("to someone who", 752), yetEnd: endOf("see it yet", 752),
};
/** Part 7 opens with the dive into the river still. */
export const CURSE_OUT = { from: T6.yetEnd + 0.03, to: T6.yetEnd + 0.71 };
export const ACT6_END = CURSE_OUT.from;

const DA = { from: T6.roadEnd + 0.02, to: T6.roadEnd + 0.64 };
const DB = { from: T6.quitEnd + 0.03, to: T6.quitEnd + 0.75 };
const DC = { from: T6.frictionEnd + 0.03, to: T6.frictionEnd + 0.73 };
const DD = { from: T6.experEnd + 0.02, to: T6.experEnd + 0.62 };
const DE = { from: T6.headsEnd + 0.02, to: T6.headsEnd + 0.62 };
const DF = { from: T6.morseEnd + 0.02, to: T6.morseEnd + 0.62 };

const W2 = 2.8;
const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = W2 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
const mid = (b: Fr): Fr => ({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h });
const bNeon = (id: string, b: Fr, c: string) => rectProp(id, b.x - 18, b.y - 18, b.w + 36, b.h + 36, 26, c);
const phNeon = (id: string, f: Fr, c: string) => rectProp(id, f.x - f.w / 2 - 34, f.y - f.h / 2 - 34, f.w + 68, f.h + 108, 22, c);
/** on from a to b, quick fades (board pages) */
const page = (now: number, a: number, b = 1e9) => ease(now, a - 0.15, a + 0.05) * (1 - ease(now, b - 0.35, b - 0.18));
const CUBES = ["#ff7f6e", "#ffd23f", "#4fc07f", "#4d92f0", "#a06bf0"] as const;
/** a support ticket (centre) */
const Ticket: React.FC<{ readonly c: string; readonly ok?: boolean }> = ({ c, ok }) => <><path d="M -62 -38 L 62 -38 L 62 -13 A 13 13 0 0 0 62 13 L 62 38 L -62 38 L -62 13 A 13 13 0 0 0 -62 -13 Z" fill={c} />{ok ? <path d="M -20 0 L -5 16 L 24 -17" fill="none" strokeWidth={9} /> : <path d="M -34 -11 L 34 -11 M -34 12 L 14 12" strokeWidth={6} />}</>;

// ================================================================== A · THE MEETING
const MT = { ethan: 222, board: { x: 420, y: 92, w: 590, h: 520 }, flow: { x: 1560, y: 240, w: 460, h: 259 } } as const;
const mtNeon = [bNeon("mt-board", MT.board, NEO.orange), frNeon("mt-flow", MT.flow, NEO.cyan)];
const mtGate = mid(MT.board);
const MT_OUT: CamKey = [DA.from, 1.35, mtGate.x, mtGate.y];
const MeetA: React.FC<Now> = ({ now }) => {
  const c0 = mtGate.x;
  const p1 = page(now, PAT_OUT.from - 1, T6.imagine);
  const p2 = page(now, T6.imagine, T6.mind);
  const p3 = page(now, T6.mind);
  const claps = now > T6.applaud - 0.1;
  const rows = [["1ST", "THE NEWS", T6.daily + 0.5, "#d5e6ff"], ["2ND", "WHAT IT CAUSES", T6.second, "#ffe3a8"], ["3RD", "WHAT THAT CAUSES", T6.third, "#ffd0dc"]] as const;
  const dom = (i: number) => 26 * ease(now, T6.domino - 0.2 + i * 0.17, T6.domino + 0.1 + i * 0.17);
  return (
    <>
      <SafeShot now={now} keys={[[PAT_OUT.to, 1.0, 960, 540], [DA.from - 0.65, 1.0, 960, 540], MT_OUT]} worldW={1920} shot="iq-meet">
        <Room w={1920} wall="#ffe9c9" floor="#8fb8e0" />
        <L kind="bg"><Glow x={MT.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={mtNeon} />
        <Fl now={now} n={30} f={MT.flow} />
        <P>
          <rect x={MT.board.x} y={MT.board.y} width={MT.board.w} height={MT.board.h} rx={20} fill="#ffffff" />
          <path d={`M 540 630 L 512 ${FEET - 4} M 890 630 L 918 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={170} t="CONSEQUENCES" size={52} c={PAL.navy} />
            {rows.map(([n, t, a, c], i) => { const on = now > a - 0.05; const y = 262 + i * 126; return <g key={n}>{i > 0 && <path d={`M ${c0 - 196} ${y - 74} L ${c0 - 196} ${y - 56}`} strokeWidth={9} />}<rect x={c0 - 264} y={y - 52} width={528} height={104} rx={18} fill={on ? c : "#eef1f9"} /><circle cx={c0 - 196} cy={y} r={44} fill="#ffffff" /><T x={c0 - 196} y={y + 13} t={n} size={35} c={PAL.navy} /><T x={c0 + 54} y={y + 14} t={on ? t : "?"} size={on ? 36 : 56} c={on ? PAL.navy : "#a9b3cf"} /></g>; })}</g>}
          {p2 > 0.01 && <g opacity={p2}><rect x={c0 - 262} y={118} width={524} height={96} rx={18} fill="#ffd23f" /><T x={c0} y={186} t={now > T6.bonus - 0.1 ? "NEW BONUS" : "NEWS"} size={62} c={PAL.navy} />
            {now < T6.reward + 0.2 && <g transform={`translate(${c0} 392) scale(${Math.max(0.01, 1.5 * box(now, T6.imagine + 0.1, T6.reward - 0.2))}) rotate(${-8 + 3 * Math.sin(now * 5)})`}><path d="M -70 -24 L -24 -24 L 52 -66 L 52 66 L -24 24 L -70 24 Z" fill="#ff7f6e" /><path d="M -46 24 L -36 72 L -10 72 L -18 27" fill="#4a5377" /><path d="M 72 -34 L 96 -48 M 78 0 L 106 0 M 72 34 L 96 48" strokeWidth={8} stroke="#ffb52e" /></g>}
            <g opacity={now > T6.tickets + 0.03 ? 1 : 0} transform={`translate(${c0 - 128} 350) scale(${1.55 * Math.max(0.01, pop(now, T6.tickets))})`}><Ticket c="#d6f2dd" ok /></g>
            <g opacity={now > T6.reward + 0.03 ? 1 : 0} transform={`translate(${c0 + 142} 350) scale(${Math.max(0.01, pop(now, T6.reward))})`}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${62 - i * 34})`}><ellipse rx={78} ry={30} fill="#ffb52e" /><ellipse cy={-10} rx={78} ry={30} fill="#ffe27a" /></g>)}<T x={0} y={0} t="$" size={48} c={PAL.navy} /></g>
            <T x={c0} y={532} t="CLOSE TICKETS" size={48} c={PAL.navy} o={ease(now, T6.tickets, T6.tickets + 0.2)} /><T x={c0} y={584} t="AS FAST AS POSSIBLE" size={36} c="#d8342c" o={ease(now, T6.fast - 0.05, T6.fast + 0.15)} /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={170} t={now > T6.domino - 0.1 ? "THREE MONTHS LATER" : "WHAT COMES NEXT?"} size={43} c={PAL.navy} />
            {[0, 1, 2].map((i) => { const on = now > T6.domino + i * 0.5; return <g key={i} transform={`translate(${c0 + (i - 1) * 176} 278)`}><rect x={-80} y={-62} width={160} height={128} rx={14} fill={on ? ["#d5e6ff", "#ffe3a8", "#ffd0dc"][i] : "#eef1f9"} /><rect x={-80} y={-62} width={160} height={36} rx={12} fill="#ff7f6e" /><T x={0} y={13} t="MONTH" size={32} c={PAL.navy} /><T x={0} y={56} t={String(i + 1)} size={44} c={PAL.navy} /></g>; })}
            <path d={`M ${c0 - 262} 562 L ${c0 + 262} 562`} strokeWidth={8} />
            {Array.from({ length: 9 }, (_, i) => <g key={i} transform={`translate(${c0 - 218 + i * 52} 558) rotate(${dom(i)})`}><rect x={-20} y={-122} width={20} height={122} rx={4} fill={CUBES[i % 5]} /></g>)}</g>}
        </P>
        <Ethan x={MT.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T6.mind ? "worried" : now > T6.imagine ? "neutral" : "happy"} sweat={now > T6.domino ? 1 : 0} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        {[1, 0, 4].map((n, i) => <Vol key={n} n={n} x={1138 + i * 178} y={FEET} scale={1.1} facing={-1} expression={claps ? "happy" : now > T6.second && now < T6.imagine ? "shock" : now > T6.reward ? "happy" : "neutral"} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.8 + i)} hold={claps ? <g /> : undefined} holdSpan={claps ? 12 + 15 * Math.abs(Math.sin(now * 11 + i * 0.9)) : undefined} />)}
        <HostR now={now} x={1830} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.second, T6.before - 0.1, "TWO AND THREE STEPS AHEAD", C_KEY], [T6.before, T6.imagine - 0.1, "OTHERS ARE STILL AT STEP ONE", undefined], [T6.applaud, T6.mind - 0.1, "EVERYONE APPLAUDS", C_GOOD], [T6.domino, DA.from - 0.45, "INVISIBLE DOMINOES", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE DOMINOES
const DM = { w: 180, h: 400, x0: 400, step: 280, screen: { x: 330, y: 92, w: 860, h: 320 }, flow: { x: 1560, y: 240, w: 460, h: 259 } } as const;
const dmNeon = [bNeon("dm-screen", DM.screen, NEO.cyan), frNeon("dm-flow", DM.flow, NEO.pink)];
const DM_OUT: CamKey = [DB.from, 1.4, DM.flow.x, DM.flow.y];
const BARS = [150, 112, 74, 42, 78, 112, 146, 176, 204, 232, 256, 280] as const;
const DominoB: React.FC<Now> = ({ now }) => {
  const hits = [T6.close + 0.5, T6.dup + 0.4, T6.vol + 0.3, T6.agents + 0.5];
  const barAt = (i: number) => (i === 0 ? DA.from - 1 : i < 4 ? T6.close + 0.3 + i * 0.7 : i < 7 ? T6.dup + 0.3 + (i - 4) * 0.55 : T6.vol + 0.3 + (i - 7) * 0.28);
  const quit = ease(now, T6.agents + 0.9, T6.agents + 2.2);
  const cards = [["CLOSED", "EARLY", "#d6f2dd"], ["OPENED", "AGAIN", "#ffe3a8"], ["VOLUME", "UP", "#ffd0dc"], ["AGENTS", "QUIT", "#d5e6ff"]] as const;
  const state = now > T6.vol ? ["SKY HIGH", "#ff9c93"] : now > T6.dup ? ["GROWING AGAIN", "#ffe27a"] : ["LOOKS GREAT!", "#8ff0b4"];
  return (
    <>
      <SafeShot now={now} keys={[[DA.to, 1.0, 960, 540], [DB.from - 0.65, 1.0, 960, 540], DM_OUT]} worldW={1920} shot="iq-domino">
        <Room w={1920} wall="#d3f0ea" floor="#f3bd93" />
        <NeonGroup props={dmNeon} />
        <Fl now={now} n={31} f={DM.flow} />
        <P>
          <rect x={DM.screen.x} y={DM.screen.y} width={DM.screen.w} height={DM.screen.h} rx={20} fill="#2b3566" />
          <T x={364} y={154} t="OPEN TICKETS" size={42} c="#ffffff" anchor="start" /><T x={364} y={202} t={state[0]} size={34} c={state[1]} anchor="start" />
          <path d="M 364 392 L 1160 392" stroke="#ffffff" strokeWidth={5} />
          {BARS.map((b, i) => { const k = ease(now, barAt(i), barAt(i) + 0.35); return k > 0.01 ? <rect key={i} x={370 + i * 66} y={390 - b * k * (i < 4 ? 0.9 : 1)} width={48} height={b * k * (i < 4 ? 0.9 : 1)} rx={5} fill={i < 4 ? "#4fc07f" : i < 7 ? "#ffd23f" : "#ff6b5e"} strokeWidth={2} /> : null; })}
          {/* the support desk that stops the last domino */}
          <rect x={1500} y={722} width={118} height={FEET - 726} fill="#ffe3a8" /><rect x={1476} y={700} width={166} height={24} rx={7} fill="#c98b5c" /><path d={`M 1500 784 L 1618 784 M 1500 844 L 1618 844 M 1546 754 L 1572 754 M 1546 815 L 1572 815`} strokeWidth={5} /><path d="M 1574 672 L 1574 698 M 1550 698 L 1598 698" strokeWidth={9} /><rect x={1520} y={602} width={108} height={72} rx={8} fill="#4a5377" /><rect x={1530} y={612} width={88} height={52} rx={4} fill={now > T6.vol ? "#ff9c93" : "#bfe6ff"} />
          {cards.map(([a, b, c], i) => {
            const x = DM.x0 + i * DM.step;
            const k = ease(now, hits[i], hits[i] + 0.4);
            const on = now > hits[i] - 0.4;
            return (
              <g key={a} transform={`rotate(${14.2 * k} ${x + DM.w} ${FEET - 4})`}>
                <rect x={x} y={FEET - 4 - DM.h} width={DM.w} height={DM.h} rx={16} fill={on ? c : "#ffffff"} />
                <path d={`M ${x + 20} ${FEET - 190} L ${x + DM.w - 20} ${FEET - 190}`} strokeWidth={5} />
                <T x={x + DM.w / 2} y={FEET - 122} t={on ? a : "?"} size={on ? 36 : 74} c={on ? PAL.navy : "#a9b3cf"} />{on && <T x={x + DM.w / 2} y={FEET - 74} t={b} size={36} c={PAL.navy} />}
                <g transform={`translate(${x + DM.w / 2} ${FEET - 296})`}>
                  {!on && <circle r={17} fill={PAL.ink} />}
                  {on && i === 0 && <Ticket c="#ffffff" ok />}
                  {on && i === 1 && <><g transform="translate(-6 -34) rotate(-6)"><Ticket c="#ffffff" /></g><g transform="translate(6 32) rotate(5)"><Ticket c="#ff9c93" /></g></>}
                  {on && i === 2 && <path d="M 0 -72 L 54 -10 L 22 -10 L 22 66 L -22 66 L -22 -10 L -54 -10 Z" fill="#ff6b5e" />}
                  {on && i === 3 && <><rect x={-36} y={-66} width={72} height={126} rx={6} fill="#c98b5c" /><path d="M -36 -66 L 6 -48 L 6 78 L -36 60 Z" fill="#ffe3a8" /><circle cx={-6} cy={14} r={5} fill={PAL.ink} /></>}
                </g>
              </g>
            );
          })}
        </P>
        <Vol n={0} x={1738 + 20 * quit} y={FEET} scale={1.1} facing={quit > 0.3 ? 1 : -1} expression={now > T6.dup ? "worried" : "neutral"} sweat={now > T6.vol ? 2 : now > T6.dup ? 1 : 0} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.8)} hold={quit > 0.02 ? <g {...O} strokeWidth={2.4}><rect x={-38} y={-30} width={76} height={56} rx={5} fill="#e0a468" /><path d="M -38 -8 L 38 -8" strokeWidth={3} /><path d="M 14 -30 L 14 -52 M 14 -46 Q 32 -60 28 -40 M 14 -42 Q -4 -58 0 -36" stroke="#3f9d6b" strokeWidth={5} fill="none" /></g> : undefined} holdSpan={40} />
        <HostR now={now} x={116} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.metric - 0.4, T6.dup - 0.1, "THE METRIC LOOKS PERFECT", C_GOOD], [T6.dup + 0.3, T6.vol - 0.1, "SAME PROBLEM, NEW TICKET", C_KEY], [T6.agents, DB.from - 0.5, "THE BEST AGENTS LEAVE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== C · CAREERS, SWEDEN, FRICTION
const CA = { ethan: 232, board: { x: 430, y: 92, w: 580, h: 520 } } as const;
const caNeon = [bNeon("ca-board", CA.board, NEO.purple), ...[0, 1, 2].map((i) => rectProp(`ca-p${i}`, 1182 + i * 208 - 88, 84, 176, 204, 18, [NEO.green, NEO.gold, NEO.pink][i]))];
const caGate = mid(CA.board);
const CA_OUT: CamKey = [DC.from, 1.35, caGate.x, caGate.y];
const Gear: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly a: number; readonly c: string }> = ({ x, y, r, a, c }) => <g transform={`translate(${x} ${y}) rotate(${a})`}>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-13} y={-r - 20} width={26} height={34} rx={5} fill={c} transform={`rotate(${i * 36})`} />)}<circle r={r} fill={c} /><circle r={r * 0.34} fill="#ffffff" /></g>;
const CareerC: React.FC<Now> = ({ now }) => {
  const c0 = caGate.x;
  const p1 = page(now, DB.from - 1, T6.study);
  const p2 = page(now, T6.study, T6.link);
  const p3 = page(now, T6.link, T6.but);
  const p4 = page(now, T6.but);
  const res = ease(now, T6.higher - 0.15, T6.higher + 0.05);
  const rub = now > T6.friction - 0.2;
  const posters = [["DATA", "#d6f2dd"], ["CODE", "#ffe3a8"], ["LAW", "#ffd0dc"]] as const;
  return (
    <>
      <SafeShot now={now} keys={[[DB.to, 1.0, 960, 540], [DC.from - 0.65, 1.0, 960, 540], CA_OUT]} worldW={1920} shot="iq-career">
        <Room w={1920} wall="#dfe3ff" floor="#f2c48f" />
        <L kind="bg"><Glow x={CA.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={caNeon} />
        <P>
          {posters.map(([t, c], i) => <g key={t} transform={`translate(${1182 + i * 208} 186)`}><rect x={-74} y={-88} width={148} height={176} rx={12} fill={c} /><T x={0} y={68} t={t} size={36} c={PAL.navy} />
            {i === 0 && <>{[34, 62, 90].map((h, j) => <rect key={h} x={-48 + j * 34} y={22 - h} width={26} height={h} fill={["#4d92f0", "#ffd23f", "#ff7f6e"][j]} />)}</>}
            {i === 1 && <path d="M -26 -56 L -54 -22 L -26 12 M 26 -56 L 54 -22 L 26 12 M 9 -64 L -9 20" fill="none" strokeWidth={10} />}
            {i === 2 && <><path d="M 0 -66 L 0 14 M -46 -52 L 46 -52 M -28 18 L 28 18" strokeWidth={8} /><path d="M -70 -14 L -46 -52 L -22 -14 Q -46 10 -70 -14 Z M 22 -14 L 46 -52 L 70 -14 Q 46 10 22 -14 Z" fill="#ffd23f" /></>}</g>)}
          <rect x={CA.board.x} y={CA.board.y} width={CA.board.w} height={CA.board.h} rx={20} fill="#ffffff" />
          <path d={`M 550 630 L 522 ${FEET - 4} M 890 630 L 918 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={172} t="SUPERPOWER?" size={58} c={PAL.navy} />
            <g transform={`translate(${c0} 352) scale(${1 + 0.03 * Math.sin(now * 4)})`}><path d="M 0 -140 L 128 -92 Q 128 62 0 142 Q -128 62 -128 -92 Z" fill="#4d92f0" /><path d="M 20 -98 L -52 14 L -8 14 L -24 96 L 54 -24 L 8 -24 Z" fill="#ffe27a" /></g>
            <T x={c0} y={574} t="AT WORK: OFTEN YES" size={42} c="#2f8f5b" o={ease(now, T6.careers + 0.4, T6.careers + 0.6)} /></g>}
          {p2 > 0.01 && <g opacity={p2}>
            <g transform={`translate(${c0 - 196} 156)`}><rect x={-60} y={-38} width={120} height={76} rx={6} fill="#2f7fd0" /><path d="M -60 0 L 60 0 M -22 -38 L -22 38" stroke="#ffd23f" strokeWidth={17} strokeLinecap="butt" /><rect x={-60} y={-38} width={120} height={76} rx={6} fill="none" /></g>
            <T x={c0 + 66} y={152} t="SWEDEN" size={50} c={PAL.navy} /><T x={c0 + 66} y={194} t="1,000,000+ MEN" size={34} c="#2f6fd0" o={ease(now, T6.million - 0.1, T6.million + 0.1)} />
            {res < 0.99 && <g opacity={1 - res}>{Array.from({ length: 40 }, (_, i) => { const k = pop(now, T6.study + 0.2 + i * 0.035); return k > 0.01 ? <g key={i} transform={`translate(${c0 - 234 + (i % 10) * 52} ${276 + Math.floor(i / 10) * 86}) scale(${Math.min(1.05, k)})`}><path d="M -17 38 Q -17 2 0 2 Q 17 2 17 38 Z" fill={CUBES[(i * 3) % 5]} strokeWidth={2} /><circle cy={-10} r={13} fill="#ffe8d8" strokeWidth={2} /></g> : null; })}</g>}
            {res > 0.01 && <g opacity={res}>{([[-134, "HIGHER", "SCORES", "#d6f2dd", "#4fc07f", 1, T6.higher], [134, "FEWER", "ACCIDENT VISITS", "#d5e6ff", "#4d92f0", -1, T6.visits]] as const).map(([dx, a, b, c, ac, d, t0]) => { const on = now > t0 - 0.1; return <g key={a} transform={`translate(${c0 + dx} 404)`}><rect x={-124} y={-174} width={248} height={348} rx={18} fill={on ? c : "#eef1f9"} />{on ? <><path transform={`translate(0 ${-62 - d * 5 * Math.sin(now * 4)}) scale(1.05 ${d})`} d="M 0 -84 L 62 -14 L 26 -14 L 26 76 L -26 76 L -26 -14 L -62 -14 Z" fill={ac} /><T x={0} y={84} t={a} size={40} c={PAL.navy} />{b.split(" ").map((q, j) => <T key={q} x={0} y={124 + j * 34} t={q} size={33} c={PAL.navy} />)}</> : <T x={0} y={34} t="?" size={100} c="#a9b3cf" />}</g>; })}</g>}
          </g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={186} t="A LINK" size={64} c="#2f6fd0" />
            {[-1, 1].map((d) => <rect key={d} x={c0 + d * 52 - 86} y={262} width={172} height={88} rx={44} fill="none" strokeWidth={34} />)}{[-1, 1].map((d) => <rect key={d} x={c0 + d * 52 - 86} y={262} width={172} height={88} rx={44} fill="none" stroke={d < 0 ? "#8fcaf2" : "#ffd23f"} strokeWidth={25} />)}
            <g opacity={ease(now, T6.cause - 0.1, T6.cause + 0.1)}><path d={`M ${c0 - 46} 424 L ${c0 + 46} 424 M ${c0 - 46} 452 L ${c0 + 46} 452 M ${c0 + 26} 398 L ${c0 - 26} 478`} strokeWidth={11} stroke="#d8342c" /><T x={c0} y={562} t="PROOF OF A CAUSE" size={46} c="#d8342c" /></g></g>}
          {p4 > 0.01 && <g opacity={p4}><T x={c0} y={172} t={rub ? "SOCIAL FRICTION" : "THE QUIET PART"} size={50} c={rub ? "#d8342c" : PAL.navy} />
            <Gear x={c0 - 112} y={366} r={92} a={now * 95} c="#4d92f0" /><Gear x={c0 + 128} y={366} r={92} a={18 - now * 14 + (rub ? 3 * Math.sin(now * 40) : 0)} c="#ffb52e" />
            {rub && [0, 1, 2].map((i) => <path key={i} transform={`translate(${c0 + 8} 304) rotate(${-90 + (i - 1) * 30})`} d={`M ${30 + 5 * Math.sin(now * 23 + i)} 0 L 60 0`} strokeWidth={9} stroke="#ff6b5e" />)}
            <T x={c0 - 112} y={562} t="FAST MIND" size={37} c="#2f6fd0" /><T x={c0 + 128} y={562} t="THE ROOM" size={37} c="#b8720a" /></g>}
        </P>
        {[0, 1, 2].map((i) => <Tick key={i} x={1182 + i * 208 + 66} y={112} ok p={box(now, T6.careers + 0.5 + i * 0.35, T6.study - 0.2)} s={0.62} />)}
        <Ethan x={CA.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T6.but ? "worried" : now > T6.link ? "neutral" : "happy"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <Vol n={2} x={1210} y={FEET} scale={1.45} facing={-1} expression={now > T6.hidden ? "worried" : "happy"} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.9)} />
        <Vol n={3} x={1486} y={FEET} scale={1.45} facing={-1} expression={now > T6.hidden ? "neutral" : "happy"} leftArm={13 + 3 * Math.sin(now * 1.5)} rightArm={13} />
        <HostR now={now} x={1822} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.careers, T6.study - 0.1, "ANALYTICAL JOBS", C_GOOD], [T6.visits, T6.link - 0.1, "THEY WENT TOGETHER", C_KEY], [T6.cause, T6.but - 0.1, "NOT A CAUSE", C_WARN], [T6.but + 0.4, T6.hidden - 0.1, "RARELY TALKED ABOUT", undefined]]} /></Screen>
    </>
  );
};

// ================================================================== D · STANFORD, 1990
const SF = { photo: { x: 440, y: 304, w: 540, h: 416 }, newton: 968, flow: { x: 1590, y: 250, w: 470, h: 264 } } as const;
const sfNeon = [phNeon("sf-photo", SF.photo, NEO.gold), frNeon("sf-flow", SF.flow, NEO.green)];
const SF_OUT: CamKey = [DD.from, 1.4, SF.flow.x, SF.flow.y];
const StanfordD: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[DC.to, 1.0, 960, 540], [DD.from - 0.6, 1.0, 960, 540], SF_OUT]} worldW={1920} shot="iq-stanford">
      <Room w={1920} wall="#ffd8c2" floor="#94c7b4" />
      <L kind="bg"><Glow x={SF.newton} y={460} r={420} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={sfNeon} />
      <Framed item={ARCHIVE.stanford} {...SF.photo} p={1} t={0} label="STANFORD UNIVERSITY" />
      <Fl now={now} n={32} f={SF.flow} />
      <P>
        <rect x={150} y={744} width={580} height={26} rx={8} fill="#e0a468" /><path d={`M 200 770 L 200 ${FEET - 4} M 680 770 L 680 ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
        {["#ff7f6e", "#4d92f0", "#ffd23f"].map((c, i) => <rect key={c} x={210 + i * 5} y={720 - i * 24} width={190 - i * 14} height={24} rx={4} fill={c} />)}
        <rect x={470} y={728} width={170} height={16} rx={3} fill="#ffffff" /><path d="M 560 722 L 640 700" strokeWidth={10} stroke="#ffb52e" />
      </P>
      <Newton x={SF.newton} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={13} rightArm={22 + 5 * Math.sin(now * 1.8)} />
      <NameTag x={SF.newton} y={112} name="ELIZABETH NEWTON" sub="GRADUATE STUDENT" p={box(now, T6.newton)} />
      <Icon x={1208} y={250} p={box(now, T6.y1990)}><rect x={-88} y={-54} width={176} height={108} rx={18} fill="#ffe27a" /><T x={0} y={22} t="1990" size={62} c={PAL.navy} /></Icon>
      <HostR now={now} x={1800} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T6.exper - 1.2, DD.from - 0.35, "ONE SIMPLE EXPERIMENT", C_KEY]]} /></Screen>
  </>
);

// ================================================================== E · THE TAP LAB
const TP_OUT: CamKey = [DE.from, 1.4, TAP.flow.x, TAP.flow.y];
const TapE: React.FC<Now> = ({ now }) => {
  const taps = (now > T6.tapped && now < T6.guess - 0.1) || (now > T6.after && now < DE.from);
  const beat = taps ? Math.abs(Math.sin(now * 7.5)) : 0;
  const music = now > T6.after + 0.7;
  return (
    <>
      <SafeShot now={now} keys={[[DD.to, 1.0, 960, 540], [DE.from - 0.6, 1.0, 960, 540], TP_OUT]} worldW={1920} shot="iq-tap">
        <TapLab now={now} />
        <Seat x={TAP.a} s={CAST_S} facing={1} /><Seat x={TAP.b} s={CAST_S} facing={-1} />
        <Vol n={3} x={TAP.a} y={FEET} scale={CAST_S} sitting facing={1} expression="happy" rightArm={70 + 7 * beat} leftArm={22} />
        <Vol n={4} x={TAP.b} y={FEET} scale={CAST_S} sitting facing={-1} expression={now > T6.tapped ? "worried" : "neutral"} leftArm={68} rightArm={22} />
        <TapTable />
        {taps && beat < 0.55 && <L kind="props"><g {...O} fill="none" strokeWidth={6}><path d="M 724 646 L 746 634 M 728 662 L 752 660 M 716 628 L 732 612" /></g></L>}
        <Newton x={1424} y={FEET} scale={1.03} facing={-1} expression="happy" leftArm={now > T6.asked && now < T6.fifty ? 42 : 13} rightArm={13} />
        <NameTag x={TAP.a} y={238} name="TAPPER" p={box(now, T6.tapper, T6.happy - 0.5)} />
        <NameTag x={TAP.b} y={238} name="LISTENER" p={box(now, T6.listener, T6.guess - 0.4)} />
        <Icon x={392} y={176} p={box(now, T6.happy - 0.05, T6.before2 - 0.4)}>
          <rect x={-250} y={-86} width={500} height={172} rx={20} fill="#ffffff" />
          <circle cx={-206} cy={-40} r={24} fill="#ff7f6e" /><T x={-206} y={-28} t="♪" size={34} c="#ffffff" /><T x={-168} y={-27} t="HAPPY BIRTHDAY" size={36} c={PAL.navy} anchor="start" />
          <g opacity={ease(now, T6.banner, T6.banner + 0.2)}><circle cx={-206} cy={40} r={24} fill="#4d92f0" /><T x={-206} y={52} t="♪" size={34} c="#ffffff" /><T x={-168} y={51} t="STAR-SPANGLED BANNER" size={30} c={PAL.navy} anchor="start" /></g>
        </Icon>
        <Icon x={TAP.b} y={230} p={box(now, T6.guess, T6.asked - 0.3)}><circle r={58} fill="#ffe27a" /><T x={0} y={32} t="?" size={88} c={PAL.navy} /></Icon>
        <Icon x={392} y={176} p={box(now, T6.asked, T6.after + 0.35)}>
          <rect x={-250} y={-90} width={500} height={180} rx={20} fill="#ffffff" /><T x={0} y={-34} t="LISTENERS WILL GET IT" size={33} c={PAL.navy} />
          <rect x={-210} y={22} width={420} height={44} rx={22} fill="#eef1f9" /><rect x={-210} y={22} width={Math.max(44, 210 * ease(now, T6.fifty, T6.fifty + 0.5))} height={44} rx={22} fill={now > T6.fifty ? "#4fc07f" : "#cfd6ea"} /><T x={0} y={10} t={now > T6.fifty ? "50 % OF THE TIME" : "? % OF THE TIME"} size={32} c={now > T6.fifty ? PAL.good : "#8893b3"} />
        </Icon>
        {music && <L kind="overlay">{([[210, 236, "#ff7f6e", 1, 0], [332, 176, "#4d92f0", 1.1, 0.7], [470, 180, "#ffb52e", 1.15, 1.4], [574, 256, "#4fc07f", 0.9, 2.1]] as const).map(([x, y, c, s, d], i) => <Note key={x} x={x} y={y + 9 * Math.sin(now * 5 + d)} c={c} s={s * Math.max(0.01, Math.min(1.05, pop(now, T6.after + 0.75 + i * 0.2)))} />)}</L>}
        <HostR now={now} x={1800} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.tapped, T6.guess - 0.1, "TAPPED WITH THE KNUCKLES", undefined], [T6.guess + 0.2, T6.before2 - 0.1, "GUESS THE SONG", C_KEY], [T6.fifty, T6.after - 0.1, "ABOUT HALF, THEY THOUGHT", C_GOOD], [T6.boom, DE.from - 0.35, "CRYSTAL CLEAR IN THEIR HEADS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE RESULT: 3 of 120
const RS = { board: { x: 100, y: 84, w: 860, h: 556 }, vol: 1160, photo: { x: 1566, y: 230, w: 430, h: 201 } } as const;
const rsNeon = [bNeon("rs-board", RS.board, NEO.green), phNeon("rs-photo", RS.photo, NEO.orange)];
const rsGate = mid(RS.board);
const RS_OUT: CamKey = [DF.from, 1.25, rsGate.x, rsGate.y];
const HIT = [23, 67, 101] as const;
const ResultF: React.FC<Now> = ({ now }) => {
  const c0 = rsGate.x;
  const head = now > T6.pct - 0.1 ? ["2.5 %", "#d8342c"] : now > T6.three - 0.1 ? ["3 GUESSED RIGHT", "#2f8f5b"] : ["120 SONGS TAPPED", PAL.navy];
  const zoomed = vis(now, T6.three - 0.1, 1e9, 0.3);
  return (
    <>
      <SafeShot now={now} keys={[[DE.to, 1.0, 960, 540], [DF.from - 0.6, 1.0, 960, 540], RS_OUT]} worldW={1920} shot="iq-result">
        <Room w={1920} wall="#d2ecff" floor="#e9b4a0" />
        <NeonGroup props={rsNeon} />
        <Framed item={ARCHIVE.morseKeys} {...RS.photo} p={1} t={0} label="MORSE KEYS" />
        <P>
          <rect x={RS.board.x} y={RS.board.y} width={RS.board.w} height={RS.board.h} rx={20} fill="#ffffff" />
          <path d={`M 250 658 L 222 ${FEET - 4} M 810 658 L 838 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          <T x={c0} y={150} t={head[0]} size={56} c={head[1]} />
          {Array.from({ length: 120 }, (_, i) => {
            const k = pop(now, DE.from + 0.1 + i * 0.012);
            const h = HIT.indexOf(i as 23);
            const good = h >= 0 && now > T6.three + h * 0.25;
            return k > 0.01 ? <g key={i} transform={`translate(${c0 + ((i % 15) - 7) * 54} ${204 + Math.floor(i / 15) * 54}) scale(${Math.min(1.05, k) * (good ? 1.12 : 1)})`}><rect x={-22} y={-22} width={44} height={44} rx={8} fill={good ? "#4fc07f" : "#dfe5f5"} strokeWidth={good ? 4 : 1.8} opacity={good ? 1 : 1 - 0.35 * zoomed} />{good ? <path d="M -11 1 L -3 10 L 13 -9" fill="none" stroke="#ffffff" strokeWidth={6} /> : <T x={0} y={11} t="♪" size={30} c="#8d9bc4" />}</g> : null;
          })}
          {/* side table with a telegraph strip */}
          <rect x={1400} y={764} width={210} height={24} rx={8} fill="#e0a468" /><path d={`M 1430 788 L 1430 ${FEET - 4} M 1580 788 L 1580 ${FEET - 4}`} strokeWidth={18} stroke="#8a5a35" /><rect x={1424} y={738} width={130} height={26} rx={6} fill="#6b4b35" /><circle cx={1530} cy={724} r={15} fill="#2b3566" /><path d="M 1446 736 L 1530 728" strokeWidth={9} />
        </P>
        <Vol n={4} x={RS.vol} y={FEET} scale={CAST_S} facing={-1} expression={now > T6.listen ? "worried" : "neutral"} sweat={now > T6.listen ? 1 : 0} leftArm={14} rightArm={13 + 3 * Math.sin(now * 1.7)} />
        <Icon x={RS.vol} y={112} p={box(now, T6.listen + 0.3)}><rect x={-134} y={-42} width={268} height={84} rx={20} fill="#ffffff" />{[1, 0, 1, 1, 0].map((dot, i) => { const on = (Math.floor(now * 6) + i) % 5 !== 0; return dot ? <circle key={i} cx={-94 + i * 47} cy={0} r={11} fill={on ? PAL.navy : "#c5cde6"} strokeWidth={0} /> : <rect key={i} x={-94 + i * 47 - 19} y={-9} width={38} height={18} rx={8} fill={on ? PAL.navy : "#c5cde6"} strokeWidth={0} />; })}</Icon>
        <HostR now={now} x={1812} wow={now > T6.three && now < T6.listen} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.pct, T6.listen - 0.1, "THEY EXPECTED 50 %", C_WARN], [T6.morse - 0.1, DF.from - 0.3, "JUST RANDOM KNOCKING", undefined]]} /></Screen>
    </>
  );
};

// ================================================================== G · THE CURSE OF KNOWLEDGE
const CU = { page: { x: 76, y: 92, w: 290, h: 440 }, ethan: 562, board: { x: 742, y: 92, w: 500, h: 480 }, flow: { x: 1580, y: 244, w: 440, h: 248 } } as const;
const cuNeon = [bNeon("cu-page", CU.page, NEO.pink), bNeon("cu-board", CU.board, NEO.gold), frNeon("cu-flow", CU.flow, NEO.cyan)];
export const CURSE_GATE: Fr = CU.flow;
export const CURSE_KEYS: readonly CamKey[] = [[DF.to, 1.0, 960, 540], [CURSE_OUT.from - 0.65, 1.0, 960, 540], [CURSE_OUT.from, 1.4, CU.flow.x, CU.flow.y]];
const STAR = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5; const r = i % 2 ? 42 : 98; return [r * Math.cos(a), r * Math.sin(a)] as const; });
const STRAY = [[-92, -74], [90, -78], [-96, 66], [98, 74], [4, 96]] as const;
const Dots: React.FC<{ readonly k: number; readonly wob?: number }> = ({ k, wob = 0 }) => (
  <g transform={`rotate(${wob})`}>
    {k > 0.01 && <path d={`M ${STAR.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" L ")} Z`} fill="#ffe27a" fillOpacity={k} pathLength={1} strokeDasharray={`${k} 1`} strokeWidth={6} />}
    {STAR.map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill={PAL.navy} stroke="none" />)}
    {STRAY.map(([a, b]) => <circle key={`${a}`} cx={a} cy={b} r={9} fill={PAL.navy} stroke="none" opacity={1 - 0.75 * k} />)}
  </g>
);
export const CurseG: React.FC<Now> = ({ now }) => {
  const c0 = CU.board.x + CU.board.w / 2;
  const pg = CU.page.x + CU.page.w / 2;
  const seen = ease(now, T6.deeply - 0.3, T6.deeply + 0.6);
  const stuck = now > T6.unknow - 0.1;
  const other = now > T6.imagine2 - 0.1;
  return (
    <>
      <SafeShot now={now} keys={CURSE_KEYS} worldW={1920} shot="iq-curse">
        <Room w={1920} wall="#e6dbff" floor="#a9cf9f" />
        <L kind="bg"><Glow x={CU.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={cuNeon} />
        <Fl now={now} n={34} f={CU.flow} />
        <P>
          <rect x={CU.page.x} y={CU.page.y} width={CU.page.w} height={CU.page.h} rx={12} fill="#fffaf0" />
          <T x={pg} y={166} t="1989" size={62} c={now > T6.y1989 - 0.1 ? "#d8342c" : PAL.navy} />
          {[0, 1, 2].map((i) => { const k = 1 + 0.08 * vis(now, T6.econ + i * 0.2, T6.econ + i * 0.2 + 0.3, 0.12); return <g key={i} transform={`translate(${pg + (i - 1) * 84} 262) scale(${k})`}><path d="M -34 58 Q -34 8 0 8 Q 34 8 34 58 Z" fill={["#4d92f0", "#ffb52e", "#4fc07f"][i]} /><circle cy={-16} r={24} fill="#cfd6ea" /></g>; })}
          <T x={pg} y={372} t="3 ECONOMISTS" size={32} c={PAL.navy} />
          {[412, 440, 468, 496].map((y, i) => <path key={y} d={`M ${pg - 112} ${y} L ${pg + (i === 3 ? 30 : 112)} ${y}`} strokeWidth={8} stroke="#c9cfe0" />)}
          <rect x={CU.board.x} y={CU.board.y} width={CU.board.w} height={CU.board.h} rx={20} fill="#ffffff" />
          <path d={`M 860 590 L 836 ${FEET - 4} M 1124 590 L 1148 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {now > T6.curse + 0.1 ? <><T x={c0} y={140} t="THE CURSE" size={40} c="#d8342c" /><T x={c0} y={184} t="OF KNOWLEDGE" size={40} c="#d8342c" /></> : <T x={c0} y={164} t="THIS HAS A NAME" size={40} c={PAL.navy} />}
          {[-1, 1].map((d) => <g key={d} transform={`translate(${c0 + d * 121} 350)`}><rect x={-114} y={-148} width={228} height={346} rx={18} fill={d < 0 ? "#d5e6ff" : other ? "#ffe3a8" : "#eef1f9"} /><Dots k={d < 0 ? seen : 0} wob={d < 0 && stuck && !other ? 5 * Math.sin(now * 13) : 0} /><T x={0} y={150} t={d < 0 ? "YOU SEE" : "THEY SEE"} size={34} c={PAL.navy} /><T x={0} y={184} t={d < 0 ? (seen > 0.6 ? "A STAR" : "DOTS") : "DOTS"} size={30} c={d < 0 ? "#2f6fd0" : "#b8720a"} /></g>)}
        </P>
        <Ethan x={CU.ethan} y={FEET} scale={CAST_S} facing={1} expression={other ? "worried" : now > T6.deeply ? "happy" : "neutral"} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.6)} />
        <Vol n={1} x={1372} y={FEET} scale={1.1} facing={-1} expression={now > T6.someone ? "worried" : "neutral"} sweat={now > T6.someone ? 1 : 0} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.9)} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.y1989 - 0.5, T6.once - 0.1, "NAMED IN 1989", C_KEY], [T6.unknow, T6.imagine2 - 0.1, "YOU CAN'T UN-SEE IT", C_WARN], [T6.someone - 0.4, CURSE_OUT.from - 0.6, "THEY ONLY SEE DOTS", C_KEY]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT6_SCENES = [
  crossScene("iq-dive-pattern", PAT_OUT.from, PAT_OUT.to, { outer: PatternF, inner: MeetA, portal: g(PAT_KEYS, PAT_OUT.from, PAT_GATE), flash: null }),
  mkScene("iq-meet", PAT_OUT.to, DA.from, MeetA),
  crossScene("iq-dive-months", DA.from, DA.to, { outer: MeetA, inner: DominoB, portal: g([MT_OUT], DA.from, mtGate), flash: null }),
  mkScene("iq-domino", DA.to, DB.from, DominoB),
  crossScene("iq-dive-domino", DB.from, DB.to, { outer: DominoB, inner: CareerC, portal: g([DM_OUT], DB.from, DM.flow), flash: null }),
  mkScene("iq-career", DB.to, DC.from, CareerC),
  crossScene("iq-dive-friction", DC.from, DC.to, { outer: CareerC, inner: StanfordD, portal: g([CA_OUT], DC.from, caGate), flash: null }),
  mkScene("iq-stanford", DC.to, DD.from, StanfordD),
  crossScene("iq-dive-knuckles", DD.from, DD.to, { outer: StanfordD, inner: TapE, portal: g([SF_OUT], DD.from, SF.flow), flash: null }),
  mkScene("iq-tap", DD.to, DE.from, TapE),
  crossScene("iq-dive-melody", DE.from, DE.to, { outer: TapE, inner: ResultF, portal: g([TP_OUT], DE.from, TAP.flow), flash: null }),
  mkScene("iq-result", DE.to, DF.from, ResultF),
  crossScene("iq-dive-songs", DF.from, DF.to, { outer: ResultF, inner: CurseG, portal: g([RS_OUT], DF.from, rsGate), flash: null }),
  mkScene("iq-curse", DF.to, CURSE_OUT.from, CurseG),
];

export const ACT6_SFX: SfxCue[] = [
  cue(PAT_OUT.from, "whoosh"), cue(T6.daily + 0.5, "pop-small"), cue(T6.second, "pop"), cue(T6.third, "pop-small"), cue(T6.before + 0.4, "clock-tick", 0.35), cue(T6.imagine, "swipe", 0.45), cue(T6.bonus, "notification", 0.4), cue(T6.reward, "clink", 0.4), cue(T6.tickets, "pop"), cue(T6.fast, "click"), cue(T6.applaud + 0.2, "claps", 0.4), cue(T6.mind, "swipe", 0.4), ...[0, 1, 2].map((i) => cue(T6.domino + i * 0.5, i % 2 ? "pop-small" : "click")), cue(DA.from, "whoosh"),
  cue(T6.close + 0.5, "knock", 0.4), cue(T6.metric, "ding", 0.4), cue(T6.dup, "pop-small"), cue(T6.dup + 0.5, "clank", 0.3), cue(T6.vol + 0.4, "knock", 0.4), cue(T6.sky, "swipe", 0.45), cue(T6.agents + 0.6, "stone-grind", 0.3), cue(T6.agents + 1.4, "footsteps", 0.35), cue(DB.from, "whoosh"),
  cue(T6.superp + 0.6, "sparkle-twinkle", 0.4), ...[0, 1, 2].map((i) => cue(T6.careers + 0.5 + i * 0.35, i % 2 ? "click" : "pop-small")), cue(T6.itIs + 0.2, "ding", 0.4), cue(T6.study, "swipe", 0.45), cue(T6.million, "pop"), cue(T6.higher, "pop-small"), cue(T6.visits, "pop"), cue(T6.link, "clink", 0.4), cue(T6.cause, "marker", 0.45), cue(T6.but, "swipe", 0.4), cue(T6.hidden, "pop-small"), cue(T6.friction, "squeak", 0.3), cue(DC.from, "whoosh"),
  cue(T6.y1990, "pop"), cue(T6.newton, "pop-small"), cue(T6.exper - 1.2, "click", 0.55), cue(DD.from, "whoosh-soft", 0.6),
  cue(T6.paired + 0.3, "swipe", 0.4), cue(T6.tapper, "pop"), cue(T6.listener, "pop-small"), cue(T6.picked + 0.6, "click"), cue(T6.happy, "pop"), cue(T6.banner, "pop-small"), cue(T6.tapped + 0.3, "knock", 0.45), cue(T6.guess, "boing", 0.35), cue(T6.asked, "swipe", 0.4), cue(T6.fifty, "ding", 0.4), cue(T6.after + 0.2, "sparkle-twinkle", 0.4), cue(T6.boom, "heavenly-shimmer", 0.3), cue(DE.from, "whoosh"),
  cue(T6.songs, "swipe", 0.4), ...[0, 1, 2].map((i) => cue(T6.three + i * 0.25, i % 2 ? "click" : "pop-small")), cue(T6.pct, "power-down", 0.5), cue(T6.listen + 0.3, "pop"), cue(T6.morse, "knock", 0.4), cue(DF.from, "whoosh"),
  cue(T6.curse, "pop"), cue(T6.econ, "pop-small"), cue(T6.y1989, "click"), cue(T6.once, "swipe", 0.4), cue(T6.deeply, "sparkle-twinkle", 0.35), cue(T6.unknow, "marker", 0.4), cue(T6.imagine2, "pop-small"), cue(T6.someone, "pop"),
];
