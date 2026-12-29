// Story 18.2 · ACT 7 = PART 7 ("At an IQ of one hundred thirty, the Curse…" → "…the far edge of the human spectrum looks like.") — the price of
// IQ 130, the climb to 160, and why the ruler breaks there.
//  A  STEPPING STONES — from A straight to E → through the sign →
//  B  NO WAY OUT — explain it or skip it → through the "skip" card →
//  C  GAME NIGHT — endgame first (Flow s35), the brain on its stool → through the still →
//  D  TEN FUTURES — fast engine, no steering; overthinking (Flow s36) → through the still →
//  E  HILL — thirty more points → through door 160 →
//  F  THE EDGE — 4 SD, 1 in 30,000, the ruler breaks (Flow s38) → through the still →
//  G  THE SAMPLE — thousands in the middle, nobody in the tail → through the board →
//  H  THE ONLINE TEST — "IQ 178" → through the screen →
//  I  THE HALL — the outliers of history. Part 8 opens with the dive through the curtain frame.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { CURSE_GATE, CURSE_KEYS, CURSE_OUT, CurseG } from "./act6";
import { Pill, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, O, PAL, Vol } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { Curve, EDGE, Edge, GAME, GameNight, GameTable, cx, cy, doorRect } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 759.5;
export const T7 = {
  mini: at("can happen in miniature", A), allDay: at("all day long", A), jump: at("You jump", A), toE: at("straight to Step E", A), bcd: at("because Steps", A), half: at("in half a second", A), headEnd: endOf("inside your head", A),
  share: at("When you share", 773), dinner: at("or a dinner", 773), stare: at("people stare", 773), arrogant: at("being arrogant", 773), slow: at("If you slow down", 782), worry: at("you worry", 782), cond: at("sound condescending", 782), skip: at("If you skip them", 788), nobody: at("nobody understands", 788), nobodyEnd: endOf("nobody understands you", 788),
  game: at("Ethan tries to explain", 792), endgame: at("the endgame strategy", 792), dice: at("roll the dice", 792), silence: at("Everyone stares", 800), sighs: at("His Pink Brain", 802), tapping: at("tapping Happy Birthday", 804), knock: at("They just hear", 807), knockEnd: endOf("just hear knocking", 807),
  catch: at("And there is another catch", 809), engine: at("a faster engine", 809), steer: at("automatically steer", 809), happy: at("toward happiness", 809), ten: at("Because your mind", 815), futures: at("ten possible futures", 815), conv: at("a conversation", 819), rel: at("a relationship", 819), career: at("or a career", 819), wrong: at("horribly wrong", 819), over: at("Overthinking", 825), inward: at("aimed inward", 825), worriesEnd: endOf("your own worries", 825),
  now160: at("what happens if we push", 830), to160: at("all the way to an IQ", 833), to160End: endOf("all the way to an IQ of one hundred sixty", 833),
  honesty: at("a crucial dose", 837), at160: at("At an IQ of one hundred sixty", 840), four: at("four standard deviations", 840), rare: at("one in thirty thousand", 844), ruler: at("the statistical ruler", 847), breaks: at("starts to break", 847), breakEnd: endOf("to break down", 847),
  normed: at("Standard IQ tests", 851), thousands: at("on thousands", 851), middle: at("the middle of the curve", 851), tail: at("At the extreme right", 856), few: at("arent enough", 856), s155: at("one hundred fifty five", 860), s165: at("and one hundred sixty five", 860), s165End: endOf("and one hundred sixty five", 860),
  brag: at("Anyone bragging", 866), online: at("precise online", 866), s178: at("one hundred seventy eight", 866), quoting: at("is almost certainly", 866), verify: at("cannot verify", 870), verifyEnd: endOf("cannot verify", 870),
  still: at("Still", 875.2), outliers: at("extreme cognitive outliers", 875), lives: at("and their lives", 878), speed: at("processing speed", 878), edge: at("at the far edge", 878), looksEnd: endOf("human spectrum looks like", 878),
};
/** Part 8 opens with the dive through the curtain frame. */
export const HALL_OUT = { from: T7.looksEnd + 0.03, to: T7.looksEnd + 0.73 };
export const ACT7_END = HALL_OUT.from;

const DA = { from: T7.headEnd + 0.02, to: T7.headEnd + 0.62 };
const DB = { from: T7.nobodyEnd + 0.03, to: T7.nobodyEnd + 0.75 };
const DC = { from: T7.knockEnd + 0.03, to: T7.knockEnd + 0.75 };
const DD = { from: T7.worriesEnd + 0.02, to: T7.worriesEnd + 0.62 };
const DE = { from: T7.to160End + 0.02, to: T7.to160End + 0.72 };
const DF = { from: T7.breakEnd + 0.02, to: T7.breakEnd + 0.62 };
const DG = { from: T7.s165End + 0.02, to: T7.s165End + 0.62 };
const DH = { from: T7.verifyEnd + 0.03, to: T7.verifyEnd + 0.75 };

const W2 = 2.8;
const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = W2 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
const mid = (b: Fr): Fr => ({ x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h });
const bNeon = (id: string, b: Fr, c: string) => rectProp(id, b.x - 18, b.y - 18, b.w + 36, b.h + 36, 26, c);
const page = (now: number, a: number, b = 1e9) => ease(now, a - 0.15, a + 0.05) * (1 - ease(now, b - 0.35, b - 0.18));
const HEART = "M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z";
/** half dial with a needle (centre of its flat edge); k 0–1 */
const Dial: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly k: number }> = ({ x, y, r, k }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0 Z`} fill="#f7f9ff" />
    {["#8edb9a", "#ffe27a", "#ff8a7c"].map((c, i) => { const a0 = Math.PI * (1 - i / 3); const a1 = Math.PI * (1 - (i + 1) / 3); const q = r * 0.8; return <path key={c} d={`M ${q * Math.cos(a0)} ${-q * Math.sin(a0)} A ${q} ${q} 0 0 1 ${q * Math.cos(a1)} ${-q * Math.sin(a1)}`} fill="none" stroke={c} strokeWidth={r * 0.2} strokeLinecap="butt" />; })}
    <path d={`M 0 0 L ${-r * 0.74} 0`} transform={`rotate(${k * 180})`} strokeWidth={9} /><circle r={r * 0.11} fill={PAL.ink} />
  </g>
);

// ================================================================== A · THE STEPPING STONES
const ST = { from: 560, to: 1318, s: 1.55, sign: { x: 1438, y: 100, w: 320, h: 256 } } as const;
const stNeon = [bNeon("st-sign", ST.sign, NEO.pink)];
const stGate = mid(ST.sign);
const ST_OUT: CamKey = [DA.from, 1.45, stGate.x, stGate.y];
const Stone: React.FC<{ readonly x: number; readonly t: string; readonly c: string; readonly dash?: boolean; readonly y?: number }> = ({ x, t, c, dash, y = 0 }) => <g transform={`translate(${x} ${FEET + 20 + y})`}><rect x={-64} y={-26} width={128} height={56} rx={22} fill={c} strokeDasharray={dash ? "13 10" : undefined} /><T x={0} y={17} t={t} size={46} c={dash ? "#7f9cc4" : PAL.navy} /></g>;
const StonesA: React.FC<Now> = ({ now }) => {
  const k = ease(now, T7.toE - 0.1, T7.toE + 0.8);
  const x = lerp(ST.from, ST.to, k);
  const y = FEET - 6 - 200 * 4 * k * (1 - k);
  const air = k > 0.02 && k < 0.98;
  const steps = [740, 925, 1110];
  return (
    <>
      <SafeShot now={now} keys={[[CURSE_OUT.to, 1.0, 960, 540], [DA.from - 0.6, 1.0, 960, 540], ST_OUT]} worldW={1920} shot="iq-stones">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1100} fill="#d2efff" />
          <path d={`M -100 720 Q 300 600 700 700 Q 1100 610 1500 700 Q 1760 640 2020 700 L 2020 ${FEET} L -100 ${FEET} Z`} fill="#c4ebb8" />
          <rect x={-100} y={FEET - 12} width={2120} height={320} fill="#6fc0ee" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${680 + ((i * 113 + now * 26) % 440)} ${FEET + 66 + i * 22} q 22 -12 44 0 q 22 12 44 0`} fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" />)}
          <path d={`M -100 ${FEET - 12} L 650 ${FEET - 12} Q 690 ${FEET + 80} 640 1200 L -100 1200 Z`} fill="#8fd18a" {...O} strokeWidth={2.4} />
          <path d={`M 2020 ${FEET - 12} L 1200 ${FEET - 12} Q 1160 ${FEET + 80} 1210 1200 L 2020 1200 Z`} fill="#8fd18a" {...O} strokeWidth={2.4} />
        </L>
        <NeonGroup props={stNeon} />
        <P>
          <path d={`M ${stGate.x} 370 L ${stGate.x} ${FEET - 14}`} strokeWidth={20} stroke="#8a5a35" />
          <rect x={ST.sign.x} y={ST.sign.y} width={ST.sign.w} height={ST.sign.h} rx={18} fill="#ffffff" />
          <T x={stGate.x} y={158} t="MINI CURSE" size={44} c="#d8342c" />
          <circle cx={stGate.x} cy={232} r={50} fill="#fff6dc" /><path d={`M ${stGate.x} 232 L ${stGate.x + 34 * Math.cos(now * 5)} ${232 + 34 * Math.sin(now * 5)} M ${stGate.x} 232 L ${stGate.x + 22 * Math.cos(now * 0.6)} ${232 + 22 * Math.sin(now * 0.6)}`} strokeWidth={7} />
          <T x={stGate.x} y={334} t={now > T7.allDay - 0.1 ? "ALL DAY LONG" : "AT IQ 130"} size={36} c={PAL.navy} />
          <Stone x={ST.from} t="A" c="#ffe27a" /><Stone x={ST.to} t="E" c={k > 0.95 ? "#8edb9a" : "#ffffff"} y={5 * ease(now, T7.toE + 0.75, T7.toE + 0.82) * (1 - ease(now, T7.toE + 0.82, T7.toE + 1.05))} />
          {steps.map((q, i) => { const on = now > T7.bcd + 0.45 + i * 0.4; return <Stone key={q} x={q} t={"BCD"[i]} c={on ? "#ffd0dc" : "#e4f4ff"} dash={!on} y={on ? 0 : 5 * Math.sin(now * 2 + i)} />; })}
        </P>
        <Icon x={925} y={330} p={box(now, T7.half - 0.05)}><circle r={92} fill="#ffffff" /><rect x={-14} y={-122} width={28} height={28} rx={6} fill="#ff7f6e" /><path d="M 0 -70 A 70 70 0 0 1 0 70 Z" fill="#ffe27a" stroke="none" /><T x={0} y={18} t="0.5 S" size={50} c={PAL.navy} /></Icon>
        <Vol n={4} x={128} y={FEET} scale={1.2} facing={1} expression={k > 0.4 ? "shock" : "neutral"} leftArm={13} rightArm={13 + 3 * Math.sin(now * 1.7)} />
        <Vol n={3} x={326} y={FEET} scale={1.2} facing={1} expression={k > 0.4 ? "worried" : "happy"} leftArm={13} rightArm={13} />
        <Ethan x={x} y={y} scale={ST.s} facing={1} expression="happy" leftArm={air ? 118 : 14} rightArm={air ? 118 : 14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen>{([[T7.mini, T7.jump - 0.1, "THE CURSE IN MINIATURE", C_KEY], [T7.jump, T7.bcd - 0.1, "FROM A STRAIGHT TO E", C_GOOD], [T7.bcd + 0.3, DA.from - 0.4, "NOBODY SAW B, C AND D", C_WARN]] as const).map(([a, b, t, c]) => <Pill key={t} x={925} y={1014} t={t} p={box(now, a, b - 0.35)} size={36} fill={c} />)}</Screen>
    </>
  );
};

// ================================================================== B · NO WAY OUT
const NW = { ethan: 760, l: { x: 84, y: 92, w: 480, h: 480 }, r: { x: 956, y: 92, w: 480, h: 480 } } as const;
const nwNeon = [bNeon("nw-l", NW.l, NEO.cyan), bNeon("nw-r", NW.r, NEO.orange)];
const nwGate = mid(NW.r);
const NW_OUT: CamKey = [DB.from, 1.35, nwGate.x, nwGate.y];
const Face: React.FC<{ readonly x: number; readonly y: number; readonly c: string; readonly mood: 0 | 1 | 2 }> = ({ x, y, c, mood }) => <g transform={`translate(${x} ${y})`}><path d="M -52 96 Q -52 42 0 42 Q 52 42 52 96 Z" fill={c} /><circle r={50} fill="#ffffff" /><circle cx={-17} cy={-6} r={6} fill={PAL.ink} stroke="none" /><circle cx={17} cy={-6} r={6} fill={PAL.ink} stroke="none" /><path d={mood === 0 ? "M -16 20 Q 0 32 16 20" : mood === 1 ? "M -14 24 L 14 24" : "M -16 28 Q 0 14 16 28"} fill="none" strokeWidth={5} />{mood === 2 && <path d="M -30 -26 L -8 -17 M 30 -26 L 8 -17" strokeWidth={6} />}</g>;
const NoWinB: React.FC<Now> = ({ now }) => {
  const p1 = page(now, DA.from - 1, T7.slow);
  const p2 = page(now, T7.slow);
  const mood = now > T7.arrogant - 0.1 ? 2 : now > T7.stare - 0.1 ? 1 : 0;
  const lx = NW.l.x + NW.l.w / 2;
  const rx = nwGate.x;
  const mini = (x: number, c: string, t: string, a: number, on: boolean) => <g key={t} transform={`translate(${x} ${a})`}><rect x={-54} y={-54} width={108} height={108} rx={18} fill={on ? c : "#eef1f9"} /><T x={0} y={24} t={t} size={66} c={on ? PAL.navy : "#a9b3cf"} /></g>;
  return (
    <>
      <SafeShot now={now} keys={[[DA.to, 1.0, 960, 540], [DB.from - 0.65, 1.0, 960, 540], NW_OUT]} worldW={1920} shot="iq-nowin">
        <Room w={1920} wall="#fde2ee" floor="#8fcdb6" />
        <L kind="bg"><Glow x={NW.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={nwNeon} />
        <P>
          {[NW.l, NW.r].map((b) => <rect key={b.x} x={b.x} y={b.y} width={b.w} height={b.h} rx={20} fill="#ffffff" />)}
          {p1 > 0.01 && <g opacity={p1}>
            <T x={lx} y={166} t="THE MEETING" size={48} c={PAL.navy} /><T x={rx} y={166} t="THE DINNER" size={48} c={PAL.navy} />
            {[lx, rx].map((q, j) => [-1, 0, 1].map((d, i) => <Face key={`${j}${d}`} x={q + d * 146} y={304} c={["#ff7f6e", "#ffd23f", "#7ed0a7", "#9d8cf2", "#6aa8ff", "#ffb52e"][j * 3 + i]} mood={now > (j ? T7.dinner : T7.share) ? mood : 0} />))}
            {[lx, rx].map((q) => <g key={q}><rect x={q - 206} y={400} width={412} height={30} rx={10} fill="#e0a468" /><T x={q} y={520} t={mood === 2 ? "ARROGANT?" : mood === 1 ? "BLANK STARES" : "\"SO... E!\""} size={46} c={mood === 2 ? "#d8342c" : PAL.navy} /></g>)}
          </g>}
          {p2 > 0.01 && <g opacity={p2}>
            <T x={lx} y={166} t="EXPLAIN IT ALL" size={48} c="#2f6fd0" />{["B", "C", "D"].map((t, i) => mini(lx - 142 + i * 142, "#d5e6ff", t, 296, now > T7.slow + 1.3 + i * 0.3))}
            <T x={lx} y={428} t="YOU SOUND" size={40} c={PAL.navy} o={ease(now, T7.worry, T7.worry + 0.2)} /><T x={lx} y={496} t="CONDESCENDING" size={49} c="#d8342c" o={ease(now, T7.cond, T7.cond + 0.2)} />
            <T x={rx} y={166} t={now > T7.skip - 0.1 ? "SKIP THE STEPS" : "OR..."} size={48} c="#b8720a" />{now > T7.skip - 0.1 && <g><g>{mini(rx - 142, "#ffe3a8", "A", 296, true)}{mini(rx + 142, "#ffe3a8", "E", 296, true)}</g><path d={`M ${rx - 74} 296 L ${rx + 70} 296 M ${rx + 46} 276 L ${rx + 70} 296 L ${rx + 46} 316`} fill="none" strokeWidth={10} strokeDasharray="none" /></g>}
            {now <= T7.skip - 0.1 && <T x={rx} y={352} t="?" size={170} c="#a9b3cf" />}
            <T x={rx} y={428} t="NOBODY" size={40} c={PAL.navy} o={ease(now, T7.nobody, T7.nobody + 0.2)} /><T x={rx} y={496} t="UNDERSTANDS" size={49} c="#d8342c" o={ease(now, T7.nobody + 0.3, T7.nobody + 0.5)} />
          </g>}
          {/* a meeting table left, a dinner table right */}
          {[lx, rx].map((q, i) => <g key={q}><rect x={q - 210} y={758} width={420} height={28} rx={9} fill={i ? "#ffffff" : "#c98b5c"} /><path d={`M ${q - 170} 786 L ${q - 170} ${FEET - 4} M ${q + 170} 786 L ${q + 170} ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />{i === 0 ? <><path d={`M ${q - 120} 756 L ${q - 100} 700 L ${q - 10} 700 L ${q - 26} 756 Z`} fill="#8fb9f0" /><rect x={q + 60} y={742} width={100} height={16} rx={3} fill="#ffe3a8" /></> : <>{[-110, 110].map((d) => <g key={d}><ellipse cx={q + d} cy={752} rx={52} ry={10} fill="#d5e6ff" /><path d={`M ${q + d - 28} 744 Q ${q + d} 706 ${q + d + 28} 744 Z`} fill="#ff8a5c" /></g>)}<path d={`M ${q} 756 L ${q} 716`} strokeWidth={10} stroke="#ffd23f" /><path d={`M ${q} 712 q -11 -16 0 -30 q 11 14 0 30 Z`} fill="#ffb52e" /></>}</g>)}
        </P>
        <Ethan x={NW.ethan} y={FEET} scale={CAST_S} facing={now > T7.skip || (now > T7.dinner && now < T7.slow) ? 1 : -1} expression={now > T7.stare ? "worried" : "happy"} sweat={now > T7.arrogant && now < T7.slow ? 2 : now > T7.cond ? 1 : 0} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1802} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.stare, T7.arrogant - 0.1, "THEY STARE AT YOU BLANKLY", undefined], [T7.slow + 0.3, T7.worry - 0.1, "OPTION ONE: SLOW DOWN", C_KEY], [T7.skip, T7.nobody - 0.05, "OPTION TWO: SKIP THEM", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · GAME NIGHT
const GN_OUT: CamKey = [DC.from, 1.4, GAME.flow.x, GAME.flow.y];
const GameC: React.FC<Now> = ({ now }) => {
  const heads = [740, 975, 1210];
  const hush = now > T7.silence;
  return (
    <>
      <SafeShot now={now} keys={[[DB.to, 1.0, 960, 540], [DC.from - 0.65, 1.0, 960, 540], GN_OUT]} worldW={1920} shot="iq-game">
        <GameNight now={now} />
        {([0, 1, 4] as const).map((n, i) => <Vol key={n} n={n} x={heads[i]} y={FEET + 40} scale={1.55} facing={-1} blinkOffset={i * 30} expression={hush ? "neutral" : now > T7.endgame ? "worried" : "happy"} />)}
        <GameTable />
        <P><rect x={428} y={712} width={128} height={26} rx={9} fill="#c98b5c" /><path d={`M 452 738 L 436 ${FEET - 4} M 532 738 L 548 ${FEET - 4} M 445 826 L 539 826`} strokeWidth={15} stroke="#8a5a35" /></P>
        <Brain x={492} y={714} scale={0.84} mood={now > T7.sighs ? "sad" : "neutral"} leftArm={22} rightArm={22 + 3 * Math.sin(now * 1.8)} />
        <Ethan x={196} y={FEET} scale={CAST_S} facing={1} expression={hush ? "worried" : "happy"} sweat={hush ? 1 : 0} leftArm={14} rightArm={hush ? 14 : 13 + 3 * Math.sin(now * 5)} />
        <Bubble x={410} y={108} t={"Step one: the endgame!"} p={box(now, T7.endgame - 0.6, T7.silence - 0.2)} tx={236} ty={196} size={40} />
        {heads.map((x, i) => <Icon key={x} x={x} y={272} p={box(now, T7.dice - 0.8 + i * 0.2, T7.silence + 0.1)} s={0.8}><circle r={46} fill="#ffe27a" /><T x={0} y={26} t="?" size={72} c={PAL.navy} /></Icon>)}
        {heads.map((x, i) => <Icon key={`d${x}`} x={x} y={272} p={box(now, T7.silence + 0.4 + i * 0.25, T7.sighs + 0.2)} s={0.8}><rect x={-62} y={-32} width={124} height={64} rx={28} fill="#ffffff" />{[-30, 0, 30].map((d) => <circle key={d} cx={d} r={8} fill={PAL.ink} stroke="none" />)}</Icon>)}
        <Bubble x={636} y={252} t={"You're tapping Happy Birthday|on the table again, Ethan."} p={box(now, T7.tapping - 0.5, T7.knock - 0.35)} tx={520} ty={424} size={31} fill="#ffe3ee" />
        <Bubble x={606} y={262} t={"They just hear knocking."} p={box(now, T7.knock, DC.from - 0.4)} tx={520} ty={424} size={33} fill="#ffe3ee" />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.game + 1, T7.endgame - 0.2, "A VERY COMPLICATED GAME", undefined, 380, 34], [T7.dice - 0.6, T7.silence - 0.1, "HOW DO THE DICE WORK?", C_WARN, 380, 34]]} /></Screen>
    </>
  );
};

// ================================================================== D · TEN FUTURES
const FU = { ethan: 226, board: { x: 424, y: 84, w: 830, h: 540 }, flow: { x: 1572, y: 246, w: 440, h: 248 } } as const;
const fuNeon = [bNeon("fu-board", FU.board, NEO.gold), frNeon("fu-flow", FU.flow, NEO.purple)];
const FU_OUT: CamKey = [DD.from, 1.4, FU.flow.x, FU.flow.y];
const FutureD: React.FC<Now> = ({ now }) => {
  const c0 = FU.board.x + FU.board.w / 2;
  const p1 = page(now, DC.from - 1, T7.ten);
  const p2 = page(now, T7.ten, T7.over);
  const p3 = page(now, T7.over);
  const kinds = [T7.conv, T7.rel, T7.career];
  return (
    <>
      <SafeShot now={now} keys={[[DC.to, 1.0, 960, 540], [DD.from - 0.6, 1.0, 960, 540], FU_OUT]} worldW={1920} shot="iq-future">
        <Room w={1920} wall="#d6f1f5" floor="#e6b98f" />
        <L kind="bg"><Glow x={FU.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={fuNeon} />
        <Fl now={now} n={36} f={FU.flow} />
        <P>
          <rect x={FU.board.x} y={FU.board.y} width={FU.board.w} height={FU.board.h} rx={20} fill="#ffffff" />
          <path d={`M 560 642 L 532 ${FEET - 4} M 1118 642 L 1146 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={164} t={now > T7.engine - 0.1 ? "A FASTER ENGINE" : "ANOTHER CATCH"} size={52} c={PAL.navy} />
            <Dial x={c0 - 200} y={430} r={160} k={lerp(0.1, 0.93, ease(now, T7.engine, T7.engine + 0.7)) + 0.012 * Math.sin(now * 22)} /><T x={c0 - 200} y={512} t="SPEED" size={44} c={PAL.navy} /><T x={c0 - 200} y={566} t="MAXIMUM" size={38} c="#2f8f5b" o={ease(now, T7.engine + 0.5, T7.engine + 0.7)} />
            <g transform={`translate(${c0 + 200} 340)`}><circle r={124} fill="#fff6dc" strokeWidth={6} /><circle r={98} fill="#ffffff" /><g transform={`rotate(${now * 150 + 40 * Math.sin(now * 3)})`}><path d="M 0 -82 L 20 0 L -20 0 Z" fill="#ff5d5d" /><path d="M 0 82 L 20 0 L -20 0 Z" fill="#cfd6ea" /></g><circle r={11} fill={PAL.ink} /></g>
            <T x={c0 + 200} y={530} t="HAPPINESS" size={44} c={PAL.navy} o={ease(now, T7.steer - 0.2, T7.steer)} /><T x={c0 + 200} y={580} t="WHICH WAY?" size={36} c="#d8342c" o={ease(now, T7.happy - 0.2, T7.happy)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={150} t={now > T7.conv - 0.4 ? "TEN WAYS TO GO WRONG" : "TEN POSSIBLE FUTURES"} size={46} c={now > T7.conv - 0.4 ? "#d8342c" : PAL.navy} />
            {Array.from({ length: 10 }, (_, i) => {
              const bad = now > kinds[i % 3] + 0.1 + Math.floor(i / 3) * 0.14;
              const k = pop(now, T7.futures - 0.5 + i * 0.11);
              return k > 0.08 ? <g key={i} transform={`translate(${c0 + ((i % 5) - 2) * 158} ${282 + Math.floor(i / 5) * 214}) scale(${Math.min(1.05, k)})`}><rect x={-70} y={-96} width={140} height={192} rx={16} fill={bad ? "#dfe3f0" : ["#fff2a8", "#d6f2dd", "#d5e6ff", "#ffe3a8", "#ffd0dc"][i % 5]} />
                {!bad && <><circle cy={-22} r={28} fill="#ffd23f" />{[0, 1, 2, 3, 4, 5, 6, 7].map((a) => <path key={a} d="M 0 -38 L 0 -50" transform={`translate(0 -22) rotate(${a * 45})`} strokeWidth={6} />)}</>}
                {bad && i % 3 === 0 && <><path d="M -46 -62 L 46 -62 Q 54 -62 54 -54 L 54 2 Q 54 10 46 10 L 2 10 L -20 32 L -20 10 L -46 10 Q -54 10 -54 2 L -54 -54 Q -54 -62 -46 -62 Z" fill="#ffffff" /><path d="M -18 -42 L 18 -8 M 18 -42 L -18 -8" strokeWidth={9} stroke="#d8342c" /></>}
                {bad && i % 3 === 1 && <g transform="translate(0 -18)"><path d={HEART} fill="#ff6b8a" transform="scale(1.02)" /><path d="M 0 -26 L -12 -6 L 10 8 L -4 44" fill="none" strokeWidth={7} /></g>}
                {bad && i % 3 === 2 && <g transform="translate(0 -14) rotate(14)"><path d="M -18 -26 L -18 -42 L 18 -42 L 18 -26" fill="none" strokeWidth={8} /><rect x={-48} y={-26} width={96} height={64} rx={8} fill="#c98b5c" /><path d="M -48 2 L 48 2" strokeWidth={4} /></g>}
                <T x={0} y={78} t={String(i + 1)} size={38} c={PAL.navy} /></g> : null;
            })}</g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={164} t="OVERTHINKING" size={56} c={PAL.navy} />
            <g transform={`translate(${c0} 372)`}><path d="M -96 130 L -96 78 Q -150 40 -142 -34 Q -132 -146 -6 -148 Q 124 -146 128 -22 L 152 28 L 126 38 L 126 78 Q 124 98 96 96 L 62 94 L 62 130 Z" fill="#ffe3a8" />
              <path d={Array.from({ length: 60 }, (_, i) => { const a = i * 0.32 + now * 1.6; const q = 6 + i * 1.35; return `${i ? "L" : "M"} ${(-8 + q * Math.cos(a)).toFixed(1)} ${(-34 + q * Math.sin(a)).toFixed(1)}`; }).join(" ")} fill="none" strokeWidth={8} stroke="#a06bf0" />
              {now > T7.inward - 0.1 && [-1, 1].map((d) => { const s = 8 * Math.sin(now * 6); return <path key={d} d={`M ${d * (330 + s)} -20 L ${d * (206 + s)} -20 M ${d * (238 + s)} -48 L ${d * (206 + s)} -20 L ${d * (238 + s)} 8`} fill="none" strokeWidth={15} stroke="#d8342c" />; })}</g>
            <T x={c0} y={576} t="PATTERN SPOTTING, AIMED INWARD" size={36} c="#d8342c" o={ease(now, T7.inward - 0.1, T7.inward + 0.15)} /></g>}
        </P>
        <Ethan x={FU.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T7.conv ? "worried" : now > T7.ten ? "happy" : "neutral"} sweat={now > T7.rel ? 2 : 0} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.steer, T7.ten - 0.1, "IT DOESN'T STEER ITSELF", C_WARN], [T7.futures + 0.4, T7.conv - 0.4, "IN SECONDS", C_GOOD], [T7.wrong - 0.2, T7.over - 0.1, "HORRIBLY WRONG", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE HILL, to door 160
const d160 = doorRect(3);
const hdGate: Fr = { x: d160.x + d160.w / 2, y: d160.y + d160.h / 2, w: d160.w, h: d160.h };
const HD_KEYS: readonly CamKey[] = [[DD.to, 1.0, 960, 540], [DE.from - 0.65, 1.0, 960, 540], [DE.from, 1.7, hdGate.x, hdGate.y]];
const HillE: React.FC<Now> = ({ now }) => {
  const k = ease(now, DD.to + 0.1, T7.to160 + 1.1);
  const iq = lerp(141, 147.4, k);
  const moving = k > 0.01 && k < 0.99;
  return (
    <>
      <SafeShot now={now} keys={HD_KEYS} worldW={1920} shot="iq-hill3">
        <Curve now={now} />
        <Ethan x={cx(iq)} y={cy(iq) + 6} scale={0.58} facing={1} expression={now > T7.to160 ? "shock" : "happy"} walkPhase={moving ? now * 8 : undefined} leftArm={14} rightArm={14} />
        <Icon x={262} y={400} p={box(now, T7.now160)} s={1.1}><rect x={-120} y={-58} width={240} height={116} rx={20} fill="#ffffff" /><T x={0} y={26} t="+ 30" size={78} c="#2f8f5b" /></Icon>
        <HostR now={now} x={130} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.to160, DE.from - 0.5, "ALL THE WAY TO 160", C_KEY, 760]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE EDGE, where the ruler breaks
const ED_OUT: CamKey = [DF.from, 1.4, EDGE.flow.x, EDGE.flow.y];
const EdgeF: React.FC<Now> = ({ now }) => {
  const crack = ease(now, T7.breaks - 0.1, T7.breaks + 0.7);
  const cards: readonly (readonly [string, string, number, number, string])[] = [["SCIENTIFIC", "HONESTY", T7.honesty, T7.at160, "#ffffff"], ["IQ 160", "WHAT IT MEANS", T7.at160, T7.four - 0.05, "#ffffff"], ["4 STEPS", "ABOVE AVERAGE", T7.four, T7.rare - 0.1, "#fff2a8"], ["1 IN 30,000", "THAT IS RARE", T7.rare, T7.ruler + 0.2, "#d5e6ff"], ["THE RULER", "BREAKS DOWN", T7.ruler + 0.6, DF.from - 0.4, "#ffd9d2"]];
  return (
    <>
      <SafeShot now={now} keys={[[DE.to, 1.0, 960, 540], [DF.from - 0.6, 1.0, 960, 540], ED_OUT]} worldW={1920} shot="iq-edge">
        <Edge now={now} crack={crack} />
        {cards.map(([a, b, t0, t1, c]) => <Icon key={a} x={856} y={300} p={box(now, t0 - 0.05, t1 - 0.3)}><rect x={-262} y={-118} width={524} height={236} rx={26} fill={c} /><T x={0} y={-8} t={a} size={a.length > 9 ? 66 : 78} c={PAL.navy} /><T x={0} y={74} t={b} size={52} c="#2f6fd0" /></Icon>)}
        <Ethan x={EDGE.ethan} y={FEET} scale={CAST_S} facing={1} expression={crack > 0.2 ? "shock" : "neutral"} sweat={crack > 0.2 ? 1 : 0} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1800} wow={crack > 0.2} />
      </SafeShot>
    </>
  );
};

// ================================================================== G · THE SAMPLE
const SM = { board: { x: 84, y: 80, w: 1130, h: 570 }, ethan: 1408, card: { x: 1592, y: 96, w: 244, h: 330 } } as const;
const smNeon = [bNeon("sm-board", SM.board, NEO.blue), bNeon("sm-card", SM.card, NEO.gold)];
const smGate = mid(SM.board);
const SM_OUT: CamKey = [DG.from, 1.2, smGate.x, smGate.y];
const smX = (q: number) => 140 + ((q - 55) / 5) * 44;
const SampleG: React.FC<Now> = ({ now }) => {
  const tail = ease(now, T7.tail - 0.1, T7.tail + 0.3);
  const cols = Array.from({ length: 24 }, (_, i) => 55 + i * 5);
  const kx = SM.card.x + SM.card.w / 2;
  return (
    <>
      <SafeShot now={now} keys={[[DF.to, 1.0, 960, 540], [DG.from - 0.6, 1.0, 960, 540], SM_OUT]} worldW={1920} shot="iq-sample">
        <Room w={1920} wall="#ffeccf" floor="#9fc4e8" />
        <L kind="bg"><Glow x={SM.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={smNeon} />
        <P>
          <rect x={SM.board.x} y={SM.board.y} width={SM.board.w} height={SM.board.h} rx={20} fill="#ffffff" />
          <path d={`M 250 668 L 222 ${FEET - 4} M 1048 668 L 1076 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          {now > T7.middle - 0.1 && <rect x={smX(82)} y={168} width={smX(118) - smX(82)} height={420} rx={18} fill="#d8f5e6" strokeWidth={4} opacity={(1 - 0.75 * tail) * ease(now, T7.middle - 0.1, T7.middle + 0.2)} />}
          {tail > 0.01 && <rect x={smX(147)} y={430} width={smX(170) - smX(147) + 26} height={158} rx={18} fill="#ffe1dc" strokeWidth={4} strokeDasharray="16 11" opacity={tail} />}
          <T x={smGate.x - 260} y={144} t={tail > 0.5 ? "THE FAR RIGHT TAIL" : "TESTED ON THOUSANDS"} size={42} c={PAL.navy} />
          <path d="M 112 588 L 1186 588" strokeWidth={6} />
          {cols.map((q) => { const n = q === 160 ? 0 : Math.round(12 * Math.exp(-(((q - 100) / 15) ** 2) / 2)); return Array.from({ length: n }, (_, j) => { const k = pop(now, DF.from + 0.2 + j * 0.13 + Math.abs(q - 100) * 0.012); return k > 0.02 ? <circle key={`${q}${j}`} cx={smX(q)} cy={568 - j * 32} r={14.5 * Math.min(1.05, k)} fill={Math.abs(q - 100) < 17 ? "#4fc07f" : Math.abs(q - 100) < 32 ? "#ffd23f" : "#ff8a5c"} strokeWidth={2} opacity={1 - 0.5 * tail} /> : null; }); })}
          {[70, 100, 130, 160].map((q) => <T key={q} x={smX(q)} y={632} t={String(q)} size={38} c={PAL.navy} />)}
          {now > T7.few - 0.1 && <T x={smX(160)} y={548} t="?" size={104 * (1 + 0.05 * Math.sin(now * 5))} c="#d8342c" />}
          {tail < 0.99 && <g opacity={(1 - tail) * ease(now, T7.thousands, T7.thousands + 0.2)}><T x={990} y={262} t="MOST PEOPLE" size={40} c="#2f8f5b" /><T x={990} y={312} t="ARE HERE" size={40} c="#2f8f5b" /><path d="M 832 276 L 736 276 M 764 250 L 736 276 L 764 302" fill="none" strokeWidth={13} stroke="#4fc07f" /></g>}
          {tail > 0.01 && <g opacity={tail * (1 - ease(now, T7.s155 - 0.4, T7.s155 - 0.15))}><T x={1032} y={252} t="ALMOST" size={44} c="#d8342c" /><T x={1032} y={304} t="NOBODY" size={44} c="#d8342c" /><path d="M 1066 330 L 1066 408 M 1042 384 L 1066 408 L 1090 384" fill="none" strokeWidth={13} stroke="#ff8a7c" /></g>}
          {[["155", 878, T7.s155], ["165", 1106, T7.s165]].map(([t, x, a], i) => { const k = pop(now, Number(a)); return k > 0.02 ? <g key={t} transform={`translate(${x} 300) scale(${Math.min(1.05, k)})`}><rect x={-70} y={-52} width={140} height={104} rx={18} fill={i ? "#ffe3a8" : "#d5e6ff"} /><T x={0} y={22} t={String(t)} size={60} c={PAL.navy} /></g> : null; })}
          {now > T7.s165 + 0.3 && <T x={992} y={320} t="?" size={56} c="#d8342c" />}
          <rect x={SM.card.x} y={SM.card.y} width={SM.card.w} height={SM.card.h} rx={16} fill="#ffffff" /><T x={kx} y={152} t="THE SAMPLE" size={34} c={PAL.navy} />
          {Array.from({ length: 12 }, (_, i) => { const on = tail < 0.5; return <g key={i} transform={`translate(${kx - 78 + (i % 4) * 52} ${206 + Math.floor(i / 4) * 52})`} opacity={on ? 1 : 0.45}><path d="M -16 24 Q -16 0 0 0 Q 16 0 16 24 Z" fill={on ? ["#4d92f0", "#ffb52e", "#4fc07f"][i % 3] : "#dfe5f5"} strokeWidth={2} /><circle cy={-9} r={11} fill="#ffffff" strokeWidth={2} /></g>; })}
          <T x={kx} y={394} t={tail > 0.5 ? "NOT ENOUGH" : "THOUSANDS"} size={36} c={tail > 0.5 ? "#d8342c" : "#2f8f5b"} />
        </P>
        <Ethan x={SM.ethan} y={FEET} scale={CAST_S} facing={-1} expression={tail > 0.5 ? "worried" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.middle, T7.tail - 0.1, "GREAT IN THE MIDDLE", C_GOOD], [T7.few, T7.s155 - 0.1, "NOT ENOUGH PEOPLE", C_WARN], [T7.s165, DG.from - 0.4, "NO RELIABLE DIFFERENCE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== H · THE ONLINE TEST
const ON = { vol: 246, scr: { x: 456, y: 96, w: 640, h: 430 }, ethan: 1296, card: { x: 1512, y: 96, w: 316, h: 316 } } as const;
const onNeon = [bNeon("on-scr", ON.scr, NEO.cyan), bNeon("on-card", ON.card, NEO.green)];
const onGate = mid(ON.scr);
const ON_OUT: CamKey = [DH.from, 1.35, onGate.x, onGate.y];
const OnlineH: React.FC<Now> = ({ now }) => {
  const c0 = onGate.x;
  const no = ease(now, T7.verify - 0.1, T7.verify + 0.1);
  const kx = ON.card.x + ON.card.w / 2;
  return (
    <>
      <SafeShot now={now} keys={[[DG.to, 1.0, 960, 540], [DH.from - 0.65, 1.0, 960, 540], ON_OUT]} worldW={1920} shot="iq-online">
        <Room w={1920} wall="#e3f3d6" floor="#d9a9c9" />
        <NeonGroup props={onNeon} />
        <P>
          <rect x={ON.scr.x} y={ON.scr.y} width={ON.scr.w} height={ON.scr.h} rx={20} fill="#4a5377" /><rect x={ON.scr.x + 22} y={ON.scr.y + 22} width={ON.scr.w - 44} height={ON.scr.h - 44} rx={10} fill="#fff6dc" />
          <path d={`M ${c0} 546 L ${c0} 700 M ${c0 - 100} 706 L ${c0 + 100} 706`} strokeWidth={22} />
          <rect x={470} y={718} width={612} height={28} rx={9} fill="#e0a468" /><path d={`M 516 746 L 516 ${FEET - 4} M 1036 746 L 1036 ${FEET - 4}`} strokeWidth={22} stroke="#a86f42" />
          <T x={c0} y={180} t="FREE ONLINE IQ TEST" size={42} c="#2f6fd0" /><T x={c0} y={258} t="YOUR EXACT SCORE" size={42} c={PAL.navy} />
          <T x={c0} y={404} t={now > T7.s178 - 0.1 ? "178" : "???"} size={150} c={now > T7.s178 - 0.1 ? "#b8720a" : "#a9b3cf"} />
          {now > T7.s178 && no < 0.5 && Array.from({ length: 12 }, (_, i) => <rect key={i} x={i % 2 ? 510 + (i * 37) % 90 : 960 + (i * 29) % 90} y={290 + ((i * 53 + now * 60) % 130)} width={15} height={15} rx={3} fill={["#ff7f6e", "#4fc07f", "#4d92f0", "#ffd23f"][i % 4]} strokeWidth={1.6} />)}
          <T x={c0} y={474} t="CANNOT BE VERIFIED" size={46} c="#d8342c" o={no} />
          {/* what a real test can say */}
          <rect x={ON.card.x} y={ON.card.y} width={ON.card.w} height={ON.card.h} rx={16} fill="#ffffff" /><T x={kx} y={156} t="REAL TESTS" size={42} c={PAL.navy} />
          <rect x={kx - 128} y={204} width={190} height={62} rx={6} fill="#ffd98a" />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${kx - 112 + i * 32} 204 L ${kx - 112 + i * 32} ${i % 2 ? 222 : 232}`} strokeWidth={4} />)}
          <path d={`M ${kx + 78} 235 L ${kx + 130} 235`} strokeWidth={8} strokeDasharray="3 15" /><T x={kx} y={308} t="THE RULER ENDS" size={33} c="#2f8f5b" /><g opacity={ease(now, T7.quoting + 0.4, T7.quoting + 0.7)}><T x={kx} y={354} t="178 IS" size={33} c="#d8342c" /><T x={kx} y={394} t="OFF THE RULER" size={33} c="#d8342c" /></g>
        </P>
        <Tick x={c0 + 214} y={352} ok={false} p={box(now, T7.verify)} s={1.1} />
        <Vol n={1} x={ON.vol} y={FEET} scale={CAST_S} facing={1} expression={no > 0.5 ? "shock" : "happy"} sweat={no > 0.5 ? 1 : 0} leftArm={14} rightArm={no > 0.5 ? 14 : 20 + 5 * Math.sin(now * 5)} />
        <Ethan x={ON.ethan} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.brag, T7.online - 0.1, "BRAGGING ONLINE", undefined], [T7.quoting, T7.verify - 0.1, "JUST A NUMBER ON A SCREEN", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== I · THE HALL OF OUTLIERS
const HA = { frame: { x: 640, y: 100, w: 600, h: 430 }, ethan: 1424 } as const;
const haNeon = [bNeon("ha-frame", HA.frame, NEO.gold), ...[0, 1].map((i) => rectProp(`ha-s${i}`, 174 + i * 262 - 116, 108, 232, 316, 18, [NEO.pink, NEO.cyan][i]))];
export const HALL_GATE: Fr = mid(HA.frame);
export const HALL_KEYS: readonly CamKey[] = [[DH.to, 1.0, 960, 540], [HALL_OUT.from - 0.65, 1.0, 960, 540], [HALL_OUT.from, 1.35, HALL_GATE.x, HALL_GATE.y]];
export const HallI: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = HA.frame;
  const open = ease(now, T7.lives, T7.lives + 1.2);
  const cw = (w / 2) * (1 - 0.72 * open);
  return (
    <>
      <SafeShot now={now} keys={HALL_KEYS} worldW={1920} shot="iq-hall">
        <Room w={1920} wall="#f6dcd2" floor="#a99ae0" />
        <L kind="bg"><Glow x={HALL_GATE.x} y={330} r={620} o={0.8} c="#fff6d0" /></L>
        <NeonGroup props={haNeon} />
        <P>
          {[0, 1].map((i) => { const on = now > T7.outliers + 0.3 + i * 0.5; return <g key={i} transform={`translate(${174 + i * 262} 266)`}><rect x={-98} y={-140} width={196} height={280} rx={12} fill={on ? ["#ffe3a8", "#d5e6ff"][i] : "#ffffff"} /><path d="M -74 140 Q -74 42 0 42 Q 74 42 74 140 Z" fill="#6b7390" /><circle cy={-22} r={50} fill="#6b7390" /><T x={0} y={2} t="?" size={66} c="#ffffff" /></g>; })}
          <rect x={x} y={y} width={w} height={h} rx={14} fill="#fff6d0" />
          <circle cx={HALL_GATE.x} cy={HALL_GATE.y} r={150} fill="#ffe27a" stroke="none" opacity={0.7} /><T x={HALL_GATE.x} y={HALL_GATE.y + 74} t="?" size={210} c={PAL.navy} />
          {[0, 1].map((s) => <g key={s}><rect x={s ? x + w - cw : x} y={y} width={cw} height={h} rx={10} fill="#e2404f" />{[0.2, 0.4, 0.6, 0.8].map((q) => <path key={q} d={`M ${(s ? x + w - cw : x) + cw * q} ${y + 6} L ${(s ? x + w - cw : x) + cw * q} ${y + h - 6}`} strokeWidth={4} stroke="#b02a38" />)}</g>)}
          <rect x={x - 6} y={y - 6} width={w + 12} height={34} rx={8} fill="#ffd23f" />
          {/* the speed dial on its stand */}
          <path d={`M ${HALL_GATE.x} 740 L ${HALL_GATE.x} ${FEET - 6} M ${HALL_GATE.x - 90} ${FEET - 8} L ${HALL_GATE.x + 90} ${FEET - 8}`} strokeWidth={18} stroke="#8a5a35" />
          <Dial x={HALL_GATE.x} y={740} r={150} k={lerp(0.12, 0.96, ease(now, T7.speed, T7.speed + 0.9)) + 0.012 * Math.sin(now * 24)} />
          <rect x={90} y={742} width={446} height={26} rx={9} fill="#c98b5c" /><path d={`M 130 768 L 130 ${FEET - 4} M 496 768 L 496 ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
          <rect x={150} y={716} width={150} height={26} rx={4} fill="#4d92f0" /><rect x={160} y={690} width={130} height={26} rx={4} fill="#ffb52e" /><path d="M 420 706 Q 384 690 390 650 Q 424 660 420 706 Q 416 652 452 644 Q 464 686 420 706 Z" fill="#7ed0a7" /><path d="M 392 706 L 448 706 L 440 742 L 400 742 Z" fill="#ff8a5c" />
        </P>
        <Ethan x={HA.ethan} y={FEET} scale={CAST_S} facing={-1} expression={open > 0.3 ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1818} wow={now > T7.edge} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.outliers, T7.lives - 0.1, "BUT OUTLIERS ARE REAL", C_KEY], [T7.speed, HALL_OUT.from - 0.6, "SPEED AT THE FAR EDGE", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT7_SCENES = [
  crossScene("iq-dive-river", CURSE_OUT.from, CURSE_OUT.to, { outer: CurseG, inner: StonesA, portal: g(CURSE_KEYS, CURSE_OUT.from, CURSE_GATE), flash: null }),
  mkScene("iq-stones", CURSE_OUT.to, DA.from, StonesA),
  crossScene("iq-dive-sign", DA.from, DA.to, { outer: StonesA, inner: NoWinB, portal: g([ST_OUT], DA.from, stGate), flash: null }),
  mkScene("iq-nowin", DA.to, DB.from, NoWinB),
  crossScene("iq-dive-skip", DB.from, DB.to, { outer: NoWinB, inner: GameC, portal: g([NW_OUT], DB.from, nwGate), flash: null }),
  mkScene("iq-game", DB.to, DC.from, GameC),
  crossScene("iq-dive-game", DC.from, DC.to, { outer: GameC, inner: FutureD, portal: g([GN_OUT], DC.from, GAME.flow), flash: null }),
  mkScene("iq-future", DC.to, DD.from, FutureD),
  crossScene("iq-dive-future", DD.from, DD.to, { outer: FutureD, inner: HillE, portal: g([FU_OUT], DD.from, FU.flow), flash: null }),
  mkScene("iq-hill3", DD.to, DE.from, HillE),
  crossScene("iq-dive-door160", DE.from, DE.to, { outer: HillE, inner: EdgeF, portal: g(HD_KEYS, DE.from, hdGate), flash: null }),
  mkScene("iq-edge", DE.to, DF.from, EdgeF),
  crossScene("iq-dive-ruler", DF.from, DF.to, { outer: EdgeF, inner: SampleG, portal: g([ED_OUT], DF.from, EDGE.flow), flash: null }),
  mkScene("iq-sample", DF.to, DG.from, SampleG),
  crossScene("iq-dive-tail", DG.from, DG.to, { outer: SampleG, inner: OnlineH, portal: g([SM_OUT], DG.from, smGate), flash: null }),
  mkScene("iq-online", DG.to, DH.from, OnlineH),
  crossScene("iq-dive-online", DH.from, DH.to, { outer: OnlineH, inner: HallI, portal: g([ON_OUT], DH.from, onGate), flash: null }),
  mkScene("iq-hall", DH.to, HALL_OUT.from, HallI),
];

export const ACT7_SFX: SfxCue[] = [
  cue(CURSE_OUT.from, "whoosh"), cue(T7.mini, "pop-small"), cue(T7.allDay, "clock-tick", 0.35), cue(T7.jump, "pop"), cue(T7.toE, "boing", 0.4), cue(T7.toE + 0.8, "ding", 0.4), ...[0, 1, 2].map((i) => cue(T7.bcd + 0.45 + i * 0.4, i % 2 ? "click" : "pop-small")), cue(T7.half, "pop"), cue(DA.from, "whoosh"),
  cue(T7.share + 0.3, "swipe", 0.4), cue(T7.dinner, "pop-small"), cue(T7.stare, "power-down", 0.45), cue(T7.arrogant, "pop"), cue(T7.slow, "swipe", 0.45), ...[0, 1, 2].map((i) => cue(T7.slow + 1.3 + i * 0.3, i % 2 ? "click" : "pop-small")), cue(T7.cond, "marker", 0.4), cue(T7.skip, "pop"), cue(T7.nobody + 0.3, "knock", 0.35), cue(DB.from, "whoosh"),
  cue(T7.game + 0.8, "pop-small"), cue(T7.endgame - 0.6, "pop"), cue(T7.dice - 0.8, "clink", 0.4), cue(T7.dice - 0.4, "pop-small"), cue(T7.silence + 0.4, "clock-tick", 0.4), cue(T7.sighs, "swipe", 0.35), cue(T7.tapping - 0.5, "pop"), cue(T7.knock + 0.9, "knock", 0.45), cue(DC.from, "whoosh"),
  cue(T7.catch + 0.4, "pop-small"), cue(T7.engine, "swipe", 0.5), cue(T7.steer, "squeak", 0.3), cue(T7.happy, "pop"), cue(T7.futures - 0.5, "swipe", 0.4), cue(T7.futures + 0.1, "sparkle-twinkle", 0.35), cue(T7.conv, "pop-small"), cue(T7.rel, "pop"), cue(T7.career, "click"), cue(T7.wrong, "power-down", 0.45), cue(T7.over, "swipe", 0.4), cue(T7.inward, "pop"), cue(DD.from, "whoosh"),
  cue(T7.now160, "footsteps", 0.35), cue(T7.now160 + 1, "pop"), cue(T7.to160, "ding", 0.4), cue(DE.from, "whoosh"),
  cue(T7.honesty, "pop"), cue(T7.four, "pop-small"), cue(T7.rare, "pop"), cue(T7.ruler + 0.6, "click"), cue(T7.breaks, "clank", 0.4), cue(T7.breaks + 0.4, "stone-grind", 0.35), cue(DF.from, "whoosh"),
  cue(T7.thousands, "pop-small"), cue(T7.middle, "ding", 0.4), cue(T7.tail, "swipe", 0.45), cue(T7.few, "boing", 0.35), cue(T7.s155, "pop"), cue(T7.s165, "pop-small"), cue(DG.from, "whoosh"),
  cue(T7.brag, "pop"), cue(T7.online, "click"), cue(T7.s178, "notification", 0.4), cue(T7.quoting + 0.4, "pop-small"), cue(T7.verify, "marker", 0.45), cue(DH.from, "whoosh"),
  cue(T7.outliers + 0.3, "pop"), cue(T7.outliers + 0.8, "pop-small"), cue(T7.lives, "swipe", 0.5), cue(T7.speed, "heavenly-shimmer", 0.3), cue(T7.edge, "ding", 0.35),
];
