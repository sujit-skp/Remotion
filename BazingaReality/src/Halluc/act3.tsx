// Story 18.3 · ACT 3 = PART 3, LEVEL TWO: the sleep-wake border ("Level Two happens when…" → "…the border of sleep.")
//  A  SWITCHYARD — switches in order, then one flips early: awake meets dream (Flow s15) → through the DREAM sign →
//  B  BEDROOM — hypnagogic / hypnopompic cards, the spider that is not there, the voice (Flow s16, s17) → into the lamp's light →
//  C  BIG PILLOW — exploding head syndrome: BANG (Flow s18) → DIVE into the sleeping head →
//  D  BRAINSTEM — cells firing all at once instead of powering down → through one bright cell →
//  E  BEDROOM — Ethan bolts upright, the brain under a tiny blanket (Flow s19) → through the picture →
//  F  VIOLET BEDROOM — sleep paralysis, the figure in the corner (Flow s20, Fuseli). Part 4 opens with the dive into the moon.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { DIAL_GATE, DIAL_KEYS, DIAL_OUT, DialE } from "./act2";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Quilt, Room, Tick, box, frNeon } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Lying, PAL, Shade, lyingHead } from "./lib/cast";
import { Glow, T, ZZZ } from "./lib/common";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = DIAL_OUT.from; // look every phrase up from here on
const a3 = (p: string, k = S) => at(p, k);
const e3 = (p: string, k = S) => endOf(p, k);
export const T3 = {
  two: a3("Level Two happens"), cross: a3("cross the threshold"), border: a3("sleep wake border"), night: a3("Every night"), yard: a3("railway switchyard"), smooth: a3("smoothly transitioning"), wake: a3("waking awareness"), deep: a3("deep sleep"), rem: a3("REM dreaming"), most: a3("Most nights"), right: a3("in the right order"),
  some: a3("But sometimes"), one: a3("one switch flips"), late: a3("too late"), coll: a3("collides"), head: a3("head on with"), dreamEnd: e3("dream imagery"),
  asleep: a3("falling asleep"), gogic: a3("hypnagogic"), waking: a3("waking up"), pompic: a3("hypnopompic"), might: a3("You might see"), spider: a3("spider"), van: a3("vanishes"), lamp: a3("flip on the lamp"), voice: a3("hear someone"), name: a3("call your name"), empty: a3("empty apartment"), emptyEnd: e3("empty apartment"),
  drama: a3("One of the most dramatic"), ehs: a3("Exploding Head Syndrome"), pain: a3("usually painless"), harm: a3("considered harmless"), drift: a3("Right as you"), hear: a3("deafening"), bang: a3("phantom bang"), gun: a3("a gunshot"), door: a3("a slammed door"), cym: a3("cymbal crash"), beside: a3("right beside your"), pillowEnd: e3("beside your pillow"),
  idea: a3("The leading idea"), fire: a3("brainstem fire"), once: a3("all at once"), instead: a3("instead of powering"), gradEnd: e3("powering down gradually"),
  bolt: a3("Ethan bolts"), yell: a3("yelling"), meteor: a3("Did a meteor"), garEnd: e3("hit the garage"), peek: a3("Pink Brain peeks"), blanket: a3("tiny blanket"), no: a3("No, I just"), cable: a3("audio cable"), night2: e3("for the night"), back: a3("Go back to sleep"), backEnd: e3("Go back to sleep"),
  rem2: a3("And when REM"), para: a3("muscle paralysis"), linger: a3("lingers"), eyes: a3("eyes open"), sp: a3("sleep paralysis"), move: a3("unable to move"), half: a3("half dreaming"), shade: a3("shadowy intruder"), corner: a3("in the corner"), terr: a3("It is terrifying"), folk: a3("inspired folklore"), demons: a3("night demons"), yet: a3("yet at its core"), glitch: a3("timing glitch"), end: e3("the border of sleep"),
};
/** Part 4 opens with the dive into the moon. */
export const MOON_OUT = { from: T3.end + 0.05, to: T3.end + 0.95 };
export const ACT3_END = MOON_OUT.from;
const DA = DIAL_OUT, DB = D(T3.dreamEnd), DC = D(T3.emptyEnd), DD = D(T3.pillowEnd), DE = D(T3.gradEnd, 0.6), DF = D(T3.backEnd);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
/** picture swap: a small pop each time the still changes */
const picPop = (now: number, t: number) => (now < t ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t)));

// ================================================================== A · SWITCHYARD
const YD = { board: { x: 102, y: 102, w: 676, h: 440 } as Fr, sign: { x: 672, y: 450, w: 172, h: 88 } as Fr, brain: 1160, lever: 757 } as const;
const yardNeon = [frNeon("yard2-flow", FLOW_R, NEO.purple), bNeon("yard2-board", YD.board, NEO.gold)];
const YD_OUT: CamKey = [DB.from, 1.7, YD.sign.x, YD.sign.y];
const Train: React.FC<{ readonly x: number; readonly y: number; readonly r?: number }> = ({ x, y, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`}><rect x={-75} y={-74} width={150} height={74} rx={14} fill="#ff6f61" /><rect x={-58} y={-58} width={42} height={30} rx={5} fill="#cfeaff" /><rect x={-4} y={-58} width={42} height={30} rx={5} fill="#cfeaff" />{[-42, 42].map((d) => <circle key={d} cx={d} cy={4} r={15} fill="#33415c" />)}</g>;
const STOPS = [[214, "AWAKE", "#ffe27a"], [440, "DEEP", "#bfe0ff"], [666, "DREAM", "#cfc4ff"]] as const;
const YardA: React.FC<Now> = ({ now }) => {
  const p1 = page(now, S - 1, T3.some + 0.1), p2 = page(now, T3.some + 0.1);
  const tx = lerp(214, 440, ease(now, T3.smooth, T3.deep + 0.2)) + 226 * ease(now, T3.rem - 0.4, T3.rem + 0.8);
  const flip = ease(now, T3.one - 0.05, T3.one + 0.3), hit = pop(now, T3.coll);
  const grab = ease(now, T3.one + 0.5, T3.one + 1.0);
  const shake = now > T3.coll && now < T3.coll + 0.6 ? 7 * Math.sin(now * 60) : 0;
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, YD_OUT)} worldW={1920} shot="hl-yard">
        <Room w={1920} wall="#e2d6ff" floor="#a9b7e0" />
        <NeonGroup props={yardNeon} />
        <P>
          <rect x={YD.board.x} y={YD.board.y} width={YD.board.w} height={YD.board.h} rx={22} fill="#fffaf0" />
          {p1 > 0.01 && (
            <g opacity={p1}>
              <T x={440} y={178} t="A NORMAL NIGHT" size={46} c={PAL.navy} />
              <path d="M 140 372 L 740 372" strokeWidth={26} /><path d="M 140 372 L 740 372" stroke="#8a93ab" strokeWidth={18} />
              {STOPS.map(([x, t, c], i) => { const on = now > [T3.wake, T3.deep, T3.rem][i] - 0.1; return <g key={t}><rect x={x - 80} y={420} width={160} height={76} rx={16} fill={on ? c : "#eef0f6"} /><T x={x} y={472} t={t} size={36} c={PAL.navy} /></g>; })}
              <Train x={tx} y={344} />
            </g>
          )}
          {p2 > 0.01 && (
            <g opacity={p2}>
              <path d="M 150 330 L 380 330" strokeWidth={30} /><path d="M 150 330 L 380 330" stroke="#8a93ab" strokeWidth={22} />
              {[["M 380 330 C 480 330 490 194 590 194", "#ffb52e"], ["M 380 330 C 480 330 490 450 590 450", "#8b7bf0"]].map(([d, c]) => <g key={c}><path d={d} fill="none" strokeWidth={30} /><path d={d} fill="none" stroke={c} strokeWidth={22} /></g>)}
              <rect x={586} y={150} width={172} height={88} rx={16} fill="#ffe27a" /><T x={672} y={208} t="AWAKE" size={38} c={PAL.navy} /><rect x={586} y={406} width={172} height={88} rx={16} fill="#cfc4ff" /><T x={672} y={464} t="DREAM" size={38} c={PAL.navy} />
              <Train x={lerp(224, 306, ease(now, T3.some + 0.2, T3.coll)) + shake} y={302} />
              {hit > 0.01 && <g transform={`translate(452 330) scale(${Math.min(1.15, hit) * (1.1 + 0.08 * Math.sin(now * 9))})`}><path d="M 0 -54 L 14 -18 L 50 -24 L 24 4 L 42 38 L 6 24 L -18 52 L -20 14 L -54 6 L -20 -12 Z" fill="#ffd23f" /></g>}
            </g>
          )}
          <rect x={YD.lever - 66} y={FEET - 64} width={132} height={58} rx={12} fill="#5a6488" />
          <g transform={`translate(${YD.lever} ${FEET - 60}) rotate(${-18 + 55 * flip})`}><path d="M 0 0 L 0 -196" strokeWidth={22} /><path d="M 0 0 L 0 -196" stroke="#c0c7d4" strokeWidth={15} /><circle cy={-206} r={27} fill="#ff6f61" /></g>
        </P>
        <Fl now={now} n={15} f={FLOW_R} />
        <Brain x={YD.brain} y={FEET} scale={1.45} mood={now > T3.one ? "scared" : now > T3.yard ? "happy" : "neutral"} leftArm={22 + 56 * grab} rightArm={now > T3.one ? 40 : 22} />
        <HostR now={now} x={1690} wow={now > T3.coll} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.cross - 0.2, T3.border - 0.1, "LEVEL 2: THE EDGE OF SLEEP", C_KEY], [T3.border, T3.night - 0.2, "SLEEP-WAKE BORDER", C_KEY], [T3.yard, T3.smooth - 0.1, "LIKE A SWITCHYARD"], [T3.right, T3.some - 0.1, "RIGHT ORDER", C_GOOD], [T3.one + 0.1, T3.coll - 0.1, "TOO EARLY OR TOO LATE", C_WARN], [T3.head, DB.from - 0.45, "AWAKE + DREAMING", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B + E + F · THE BEDROOM
const BX = 610, WIN = { x: 784, y: 228, w: 196, h: 236 } as Fr, LAMP = { x: 1034, y: 236, r: 44 };
const MOON = { x: 834, y: 170, r: 32 };
const bedNeon = (id: string) => [frNeon(`${id}-flow`, FLOW_R, NEO.cyan), rectProp(`${id}-window`, 652, 76, 264, 304, 16, NEO.gold)];
const Bed2: React.FC<Now & { readonly id: string; readonly wall: string; readonly n: number; readonly picP?: number; readonly on?: number; readonly pendant?: boolean }> = ({ now, id, wall, n, picP = 1, on = 0, pendant = true }) => (
  <g>
    <Room w={1920} wall={wall} floor="#d9b48c" />
    {on > 0.01 && <Glow x={LAMP.x} y={LAMP.y + 60} r={430} o={0.75 * on} c="#fff4c4" />}
    <NeonGroup props={bedNeon(id)} />
    <P>
      <rect x={WIN.x - 114} y={WIN.y - 134} width={228} height={268} rx={10} fill="#fffaf0" /><rect x={WIN.x - 98} y={WIN.y - 118} width={196} height={236} fill="#4c5bb0" /><circle cx={MOON.x} cy={MOON.y} r={MOON.r} fill="#ffe9a8" />{[[716, 150], [734, 236], [850, 262], [822, 312]].map(([x, y], i) => <circle key={x} cx={x} cy={y} r={4 + Math.sin(now * 2 + i)} fill="#ffffff" stroke="none" />)}<path d="M 784 110 L 784 346" stroke="#fffaf0" strokeWidth={9} />
      {pendant && <><path d={`M ${LAMP.x} -20 L ${LAMP.x} 120`} strokeWidth={7} /><circle cx={LAMP.x} cy={LAMP.y} r={LAMP.r} fill={on > 0.5 ? "#fff6cf" : "#e8ecf6"} /><path d={`M ${LAMP.x - 26} 118 L ${LAMP.x + 26} 118 L ${LAMP.x + 76} 226 L ${LAMP.x - 76} 226 Z`} fill="#ff9f45" /></>}
    </P>
    <Fl now={now} n={n} f={FLOW_R} p={picP} />
    <Bed x={BX} />
  </g>
);
const Sleeper: React.FC<Now & { readonly e: "asleep" | "shock" | "neutral" }> = ({ now, e }) => (
  <><Lying x={BX - 20} floor={BED_TOP}>{(p) => <Ethan {...p} leftArm={-10} rightArm={-10} facing={1} expression={e} />}</Lying><Quilt now={now} x={BX} top={BED_TOP - 16} /></>
);
const Spider: React.FC = () => <g>{[-1, 1].map((s) => [[-22, -46], [-6, -18], [8, 16], [22, 48]].map(([a, b]) => <path key={`${s}${a}`} d={`M ${s * 14} ${a * 0.6} L ${s * 52} ${a - 22} L ${s * 78} ${b + 16}`} fill="none" strokeWidth={8} />))}<ellipse cy={18} rx={32} ry={38} fill="#5b3f8f" /><circle cy={-28} r={21} fill="#7a5bb5" />{[-8, 8].map((x) => <circle key={x} cx={x} cy={-32} r={6} fill="#ffffff" strokeWidth={2} />)}</g>;
const CARD1: Fr = { x: 78, y: 86, w: 530, h: 172 }, CARD2: Fr = { x: 78, y: 290, w: 530, h: 172 };
const BD_OUT: CamKey = [DC.from, 1.7, LAMP.x, 330];
const BedB: React.FC<Now> = ({ now }) => {
  const n = now < T3.spider - 0.2 ? 15 : now < T3.voice - 0.1 ? 16 : 17;
  const cards = 1 - ease(now, T3.might - 0.35, T3.might - 0.05);
  const gone = ease(now, T3.van, T3.van + 0.5);
  const on = ease(now, T3.lamp + 0.15, T3.lamp + 0.3);
  const c = (f: Fr, t: number, t2: number, a: string, b: string, col: string) => { const m = mid(f), q = pop(now, t); return q > 0.01 && cards > 0.01 ? <g key={a} opacity={cards} transform={`translate(${m.x} ${m.y}) scale(${Math.min(1.04, q)}) translate(${-m.x} ${-m.y})`}><Card b={f} /><T x={m.x} y={f.y + 62} t={a} size={40} c={PAL.navy} /><T x={m.x} y={f.y + 134} t={b} size={54} c={col} o={ease(now, t2 - 0.05, t2 + 0.2)} /></g> : null; };
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, BD_OUT)} worldW={1920} shot="hl-bedroom">
        <Bed2 now={now} id="bedb" wall="#9db4f5" n={n} picP={picPop(now, n === 16 ? T3.spider - 0.2 : n === 17 ? T3.voice - 0.1 : 1e9)} on={on} />
        <P>
          {c(CARD1, T3.asleep - 0.1, T3.gogic, "FALLING ASLEEP", "HYPNAGOGIC", "#5a4fcf")}
          {c(CARD2, T3.waking - 0.1, T3.pompic, "WAKING UP", "HYPNOPOMPIC", "#c2571a")}
          {now > T3.spider - 0.3 && gone < 0.99 && <g opacity={Math.min(1, pop(now, T3.spider - 0.2) * 1.5) * (1 - gone)}><path d={`M 400 -20 L 400 ${lerp(150, 380, ease(now, T3.spider, T3.van)) - 40}`} strokeWidth={4} stroke="#f4f7ff" /><g transform={`translate(${400 + 4 * Math.sin(now * 9)} ${lerp(150, 380, ease(now, T3.spider, T3.van))}) scale(${1 + 0.5 * gone})`}><Spider /></g></g>}
        </P>
        {now > T3.name - 0.4 && <Shade line x={1180} y={FEET + 4} scale={1.75} o={ease(now, T3.name - 0.3, T3.name + 0.1)} c="#4b3f86" />}
        <Bubble x={985} y={446} t="Ethan!" p={box(now, T3.name, DC.from - 0.5)} tx={1130} ty={362} size={46} />
        <Sleeper now={now} e={now > T3.asleep + 0.9 && now < T3.waking ? "asleep" : now > T3.spider && now < T3.van + 0.6 ? "shock" : now > T3.name ? "shock" : "neutral"} />
        <HostR now={now} x={HOST_X} wow={now > T3.spider && now < T3.van} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.lamp, T3.voice - 0.2, "NO SPIDER", C_GOOD], [T3.empty - 0.1, DC.from - 0.4, "NOBODY THERE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE BIG PILLOW: exploding head syndrome
const PS = 3, PX = 930, PFLOOR = 898;
const PH = lyingHead(PX, PFLOOR, PS);
const bigNeon = [frNeon("pil-flow", FLOW_R, NEO.gold), bNeon("pil-title", { x: 96, y: 92, w: 1150, h: 150 }, NEO.pink)];
const PI_OUT: CamKey = [DD.from, 1.7, PH.x + 60, PH.y - 60];
const ICON_X = [240, 670, 1100] as const;
const Pistol: React.FC = () => <g><path d="M -104 -46 L 84 -46 L 84 -6 L -30 -6 L -46 76 L -96 76 L -84 -4 L -104 -12 Z" fill="#5a6488" /><path d="M -28 -4 Q -26 30 4 26 L 10 -4" fill="none" strokeWidth={9} /><path d="M 100 -60 L 126 -84 M 106 -26 L 142 -26 M 100 8 L 126 32" stroke="#ff9f45" strokeWidth={11} /></g>;
const SlamDoor: React.FC = () => <g><rect x={-62} y={-92} width={124} height={184} rx={8} fill="#fffaf0" /><path d="M -50 -80 L 38 -66 L 38 92 L -50 92 Z" fill="#c97b4a" /><circle cx={20} cy={14} r={9} fill="#ffd23f" /><path d="M 78 -56 L 108 -72 M 80 0 L 116 0 M 78 54 L 108 70" stroke="#ff9f45" strokeWidth={11} /></g>;
const Cymbals: React.FC<{ readonly k: number }> = ({ k }) => <g>{[-1, 1].map((s) => <g key={s} transform={`translate(${s * (22 + 26 * k)} 0) rotate(${s * 16})`}><ellipse rx={26} ry={88} fill="#ffd23f" /><ellipse cx={s * 12} rx={11} ry={26} fill="#e0a02e" /><path d={`M ${s * 22} 0 L ${s * 46} 0`} strokeWidth={12} /></g>)}<path d="M 0 -116 L 0 -92 M -34 -122 L -26 -98 M 34 -122 L 26 -98" stroke="#ff9f45" strokeWidth={10} /></g>;
const PillowC: React.FC<Now> = ({ now }) => {
  const boom = clamp01(1 - Math.abs(now - T3.bang - 0.55) / 0.75) * (now > T3.bang - 0.1 ? 1 : 0);
  const quiver = now > T3.bang && now < T3.bang + 0.8 ? 5 * Math.sin(now * 70) : 0;
  const chips = box(now, T3.pain - 0.1, T3.drift - 0.1), chip2 = box(now, T3.harm - 0.1, T3.drift - 0.1);
  const awake = now > T3.bang + 0.1;
  const ic = (i: number, t: number, label: string, ch: React.ReactNode) => { const q = pop(now, t); return q > 0.01 ? <g key={label} transform={`translate(${ICON_X[i]} 400) scale(${Math.min(1.05, q) * 0.86})`}><rect x={-178} y={-138} width={356} height={286} rx={22} fill="#ffffff" /><g transform="translate(-10 -26)">{ch}</g><T x={0} y={124} t={label} size={34} c={PAL.navy} /></g> : null; };
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, PI_OUT)} worldW={1920} shot="hl-pillow">
        <L kind="bg"><rect x={-100} y={-100} width={2120} height={1300} fill="#a8e6df" /></L>
        <NeonGroup props={bigNeon} />
        <P><Card b={{ x: 96, y: 92, w: 1150, h: 150 }} fill="#fff2a8" /><T x={671} y={194} t="?" size={90} c="#d9b84a" o={1 - ease(now, T3.ehs - 0.3, T3.ehs - 0.1)} /><T x={671} y={192} t="EXPLODING HEAD SYNDROME" size={fitTitle} c={PAL.navy} o={ease(now, T3.ehs - 0.1, T3.ehs + 0.15)} /></P>
        <P>
          <path d={`M -120 ${PFLOOR - 6} L 1400 ${PFLOOR - 6} Q 1440 ${PFLOOR} 1440 ${PFLOOR + 40} L 1440 1300 L -120 1300 Z`} fill="#ffffff" />
          <path d={`M 90 ${PFLOOR - 4} Q 60 ${PFLOOR - 170} 170 ${PFLOOR - 176} Q 420 ${PFLOOR - 60} 640 ${PFLOOR - 44} Q 690 ${PFLOOR + 26} 620 ${PFLOOR + 34} L 160 ${PFLOOR + 40} Q 96 ${PFLOOR + 40} 90 ${PFLOOR - 4} Z`} fill="#dfe9ff" />
        </P>
        <L kind="cast"><g transform={`translate(${quiver} 0)`}><Lying x={PX} floor={PFLOOR} scale={PS}>{(p) => <Ethan {...p} leftArm={-10} rightArm={-10} facing={1} expression={awake ? "shock" : now > T3.drift ? "asleep" : "neutral"} />}</Lying></g></L>
        <P><path d={`M 672 1300 L 672 ${PFLOOR - 220} Q 690 ${PFLOOR - 336} 800 ${PFLOOR - 340} Q 1080 ${PFLOOR - 352} 1360 ${PFLOOR - 338} Q 1466 ${PFLOOR - 320} 1470 ${PFLOOR - 40} L 1470 1300 Z`} fill="#ff9f45" /><path d={`M 672 1300 L 672 ${PFLOOR - 220} Q 690 ${PFLOOR - 336} 776 ${PFLOOR - 339} Q 756 ${PFLOOR - 100} 768 1300 Z`} fill="#ffd0a0" /></P>
        <Icon x={370} y={392} p={chips}><rect x={-255} y={-44} width={510} height={88} rx={20} fill="#d8f5e6" /><T x={34} y={15} t="USUALLY PAINLESS" size={40} c={PAL.navy} /></Icon><Tick x={164} y={392} p={chips} s={0.72} ok />
        <Icon x={960} y={392} p={chip2}><rect x={-255} y={-44} width={510} height={88} rx={20} fill="#d8f5e6" /><T x={34} y={15} t="SEEN AS HARMLESS" size={40} c={PAL.navy} /></Icon><Tick x={754} y={392} p={chip2} s={0.72} ok />
        <ZZZ x={470} y={590} p={box(now, T3.drift + 0.5, T3.hear - 0.1)} />
        <P>
          {ic(0, T3.gun - 0.05, "GUNSHOT", <Pistol />)}
          {ic(1, T3.door - 0.05, "SLAMMED DOOR", <SlamDoor />)}
          {ic(2, T3.cym - 0.05, "CYMBAL CRASH", <Cymbals k={clamp01((now - T3.cym) * 3)} />)}
        </P>
        {boom > 0.01 && <L kind="overlay"><g transform={`translate(671 414) scale(${0.7 + 0.5 * boom}) rotate(${3 * Math.sin(now * 30)})`} opacity={Math.min(1, boom * 2)} stroke={PAL.ink} strokeWidth={3} strokeLinejoin="round"><path d={Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, r = i % 2 ? 1 : 0.68; return `${i ? "L" : "M"} ${(330 * r * Math.sin(a)).toFixed(0)} ${(-112 * r * Math.cos(a)).toFixed(0)}`; }).join(" ") + " Z"} fill="#ff6f61" /><T x={0} y={29} t="BANG!" size={82} c="#ffffff" /></g></L>}
        <Fl now={now} n={18} f={FLOW_R} />
        <HostR now={now} x={HOST_X} wow={awake} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.gun + 0.6, T3.door - 0.1, "NO REAL SOUND", C_KEY, 1665]]} /></Screen>
    </>
  );
};
const fitTitle = 68;

// ================================================================== D · BRAINSTEM: all at once
const ST = { board: { x: 84, y: 92, w: 1010, h: 700 } as Fr, brain: 1350, host: 1800 } as const;
const stNeon = [bNeon("stem-board", ST.board, NEO.orange)];
const CELL = (i: number) => ({ x: 162 + i * 122, y: 0 });
const GATE_CELL = { x: CELL(3).x, y: 316, r: 44 };
const ST_OUT: CamKey = [DE.from, 1.7, GATE_CELL.x + 40, GATE_CELL.y + 40];
const Cell: React.FC<{ readonly x: number; readonly y: number; readonly k: number }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`}>{[30, 90, 150, 210, 270, 330].map((d) => <path key={d} d={`M ${44 * Math.cos((d * Math.PI) / 180)} ${44 * Math.sin((d * Math.PI) / 180)} L ${62 * Math.cos((d * Math.PI) / 180)} ${62 * Math.sin((d * Math.PI) / 180)}`} strokeWidth={9} />)}<circle r={44} fill="#e3e8f2" /><circle r={44} fill="#ffd23f" opacity={k} /></g>;
const StemD: React.FC<Now> = ({ now }) => {
  const fire = ease(now, T3.once - 0.1, T3.once + 0.12);
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, ST_OUT, 0.5)} worldW={1920} shot="hl-stem">
        <Room w={1920} wall="#ffe3c2" floor="#a7c8ea" />
        <NeonGroup props={stNeon} />
        <P>
          <Card b={ST.board} />
          <T x={mid(ST.board).x} y={184} t="ALL AT ONCE" size={56} c="#d8342c" o={0.25 + 0.75 * fire} />
          {Array.from({ length: 8 }, (_, i) => <Cell key={i} x={CELL(i).x} y={316} k={fire * (0.85 + 0.15 * Math.sin(now * 26 + i))} />)}
          <path d="M 130 442 L 1048 442" stroke="#c9d1e0" strokeWidth={4} />
          <T x={mid(ST.board).x} y={526} t="POWERING DOWN GRADUALLY" size={46} c={PAL.navy} o={0.25 + 0.75 * ease(now, T3.instead - 0.1, T3.instead + 0.2)} />
          {Array.from({ length: 8 }, (_, i) => <Cell key={i} x={CELL(i).x} y={654} k={1 - ease(now, T3.instead + i * 0.16, T3.instead + i * 0.16 + 0.4)} />)}
        </P>
        <Brain x={ST.brain} y={FEET} scale={1.3} mood={fire > 0.5 ? "shock" : "neutral"} leftArm={fire > 0.5 ? 38 : 20} rightArm={fire > 0.5 ? 38 : 20} />
        <HostR now={now} x={ST.host} wow={fire > 0.5} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.idea + 0.1, T3.once - 0.3, "THE LEADING IDEA", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E · ETHAN BOLTS UPRIGHT
const SX = 390;
const BE_OUT: CamKey = [DF.from, 1.4, FLOW_R.x - 160, FLOW_R.y + 100];
const BoltE: React.FC<Now> = ({ now }) => {
  const up = ease(now, T3.bolt + 0.1, T3.bolt + 0.55);
  const pk = ease(now, T3.peek - 0.1, T3.peek + 0.6);
  const calm = now > T3.no;
  const top = lerp(582, 772, pk), bx = 1170;
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, BE_OUT)} worldW={1920} shot="hl-bolt">
        <Bed2 now={now} id="bede" wall="#8fd3d0" n={19} pendant={false} />
        <defs><clipPath id="hl-sit"><rect x={-100} y={-200} width={1200} height={952} /></clipPath></defs>
        <g clipPath="url(#hl-sit)"><g transform={`translate(0 ${(1 - up) * 330})`}><Ethan sitting x={SX} y={FEET - 4} scale={CAST_S} facing={1} expression={calm ? "neutral" : "shock"} leftArm={calm ? 11 : 163 + 2 * Math.sin(now * 14)} rightArm={calm ? 11 : 163 - 2 * Math.sin(now * 14)} /></g></g>
        <P>
          <path d={`M 236 ${BED_TOP + 62} L 236 ${BED_TOP - 24} Q 250 ${BED_TOP - 86} 340 ${BED_TOP - 84} Q 640 ${BED_TOP - 118} 860 ${BED_TOP - 104} Q 942 ${BED_TOP - 92} 942 ${BED_TOP - 20} L 940 ${BED_TOP + 62} Z`} fill="#8f9bff" />
          <path d={`M 236 ${BED_TOP + 62} L 236 ${BED_TOP - 24} Q 250 ${BED_TOP - 86} 340 ${BED_TOP - 84} L 860 ${BED_TOP - 104} Q 900 ${BED_TOP - 100} 918 ${BED_TOP - 82} L 330 ${BED_TOP - 44} Q 296 ${BED_TOP - 40} 294 ${BED_TOP + 62} Z`} fill="#b9c1ff" />
          {/* the cable the brain tripped over */}
          <path d={`M ${bx + 150} ${FEET + 4} Q 1360 ${FEET + 60} 1440 ${FEET + 6} T 1560 ${FEET + 22}`} fill="none" strokeWidth={13} /><path d={`M ${bx + 150} ${FEET + 4} Q 1360 ${FEET + 60} 1440 ${FEET + 6} T 1560 ${FEET + 22}`} fill="none" stroke="#ff6f61" strokeWidth={7} /><rect x={1556} y={FEET + 8} width={44} height={28} rx={6} fill="#c0c7d4" /><path d={`M 1600 ${FEET + 22} L 1624 ${FEET + 22}`} strokeWidth={9} />
        </P>
        <Brain x={bx} y={FEET} scale={1.1} mood={calm ? "happy" : "scared"} leftArm={8} rightArm={8} />
        <P><path d={`M ${bx - 196} ${FEET + 2} Q ${bx - 206} ${top + 90} ${bx - 168} ${top + 26} Q ${bx - 90} ${top - 14 + 10 * pk} ${bx} ${top + 6 * pk} Q ${bx + 90} ${top - 14 + 10 * pk} ${bx + 168} ${top + 26} Q ${bx + 206} ${top + 90} ${bx + 196} ${FEET + 2} Q ${bx} ${FEET + 16} ${bx - 196} ${FEET + 2} Z`} fill="#ffd23f" />{[-110, 0, 110].map((d) => <circle key={d} cx={bx + d} cy={lerp(top + 120, 852, pk)} r={17} fill="#ffffff" strokeWidth={2} />)}</P>
        <Bubble x={334} y={176} t="Did a meteor just|hit the garage?" p={box(now, T3.meteor, T3.peek + 1.2)} tx={410} ty={330} size={40} />
        <Bubble x={1010} y={466} t="No, I just tripped|over the audio cable." p={box(now, T3.no, T3.night2)} tx={1160} ty={600} size={36} />
        <Bubble x={1040} y={476} t="Go back to sleep." p={box(now, T3.back - 0.05, DF.from - 0.5)} tx={1160} ty={600} size={38} />
        <HostR now={now} x={HOST_X} wow={now < T3.peek} />
      </SafeShot>
    </>
  );
};

// ================================================================== F · SLEEP PARALYSIS
const BAR: Fr = { x: 78, y: 86, w: 530, h: 376 };
const FUS: Fr = { x: 343, y: 250, w: 420, h: 300 };
export const MOON_KEYS: readonly CamKey[] = [[DF.to, 1.0, 960, 540], [MOON_OUT.from - 0.6, 1.0, 960, 540], [MOON_OUT.from, 1.9, MOON.x, MOON.y + 100]];
export const MOON_GATE = MOON;
export const ParaF: React.FC<Now> = ({ now }) => {
  const chart = page(now, DF.from - 1, T3.folk - 0.2);
  const sh = ease(now, T3.shade - 0.3, T3.shade + 0.8) * (1 - ease(now, T3.glitch - 0.1, T3.glitch + 0.9));
  const m = ease(now, T3.rem2 + 0.4, T3.para), lin = ease(now, T3.linger, T3.eyes + 0.3), op = ease(now, T3.eyes - 0.1, T3.eyes + 0.4);
  return (
    <>
      <SafeShot now={now} keys={MOON_KEYS} worldW={1920} shot="hl-paralysis">
        <Bed2 now={now} id="bedf" wall="#c3b2f7" n={20} pendant={false} />
        <P>
          {chart > 0.01 && (
            <g opacity={chart}>
              <Card b={BAR} />
              <T x={114} y={140} t="MUSCLES SWITCHED OFF" size={34} c={PAL.navy} anchor="start" /><rect x={114} y={166} width={458} height={56} rx={12} fill="#eef0f6" />{m > 0.02 && <rect x={114} y={166} width={300 * m + 124 * lin} height={56} rx={12} fill="#8b7bf0" />}
              <T x={114} y={288} t="EYES OPEN" size={34} c={PAL.navy} anchor="start" /><rect x={114} y={308} width={458} height={56} rx={12} fill="#eef0f6" />{op > 0.02 && <rect x={414} y={308} width={158 * op} height={56} rx={12} fill="#ffb52e" />}
              {op > 0.02 && <g opacity={op}><rect x={414} y={160} width={124} height={210} rx={10} fill="none" stroke="#ff2e6e" strokeWidth={7} /><T x={343} y={424} t="STUCK FOR SECONDS" size={36} c="#c21f5b" /></g>}
            </g>
          )}
        </P>
        <Framed item={ARCHIVE.fuseliNightmare} {...FUS} p={now > T3.folk ? pop(now, T3.folk) : 0} t={0} label="FUSELI, THE NIGHTMARE" />
        {sh > 0.01 && <Shade x={1150} y={FEET + 4} scale={1.9} o={0.82 * sh} />}
        <Sleeper now={now} e={now > T3.eyes ? "shock" : "asleep"} />
        <HostR now={now} x={HOST_X} wow={now > T3.shade && now < T3.yet} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T3.sp, T3.move - 0.1, "SLEEP PARALYSIS", C_KEY], [T3.move, T3.half - 0.1, "WIDE AWAKE, CAN'T MOVE", C_WARN], [T3.shade + 0.1, T3.terr - 0.1, "NOT REALLY THERE", C_WARN], [T3.demons, T3.yet - 0.1, "NIGHT DEMONS", C_KEY], [T3.glitch - 0.1, MOON_OUT.from - 0.4, "A TIMING GLITCH", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT3_SCENES = [
  crossScene("hl-dive-dial", DA.from, DA.to, { outer: DialE, inner: YardA, portal: gateCircle(DIAL_KEYS, DA.from, 1920, DIAL_GATE.x, DIAL_GATE.y, DIAL_GATE.r), flash: null }),
  mkScene("hl-yard", DA.to, DB.from, YardA),
  crossScene("hl-dive-sign", DB.from, DB.to, { outer: YardA, inner: BedB, portal: gr([YD_OUT], DB.from, YD.sign, 16), flash: null }),
  mkScene("hl-bedroom", DB.to, DC.from, BedB),
  crossScene("hl-dive-lamp", DC.from, DC.to, { outer: BedB, inner: PillowC, portal: gateCircle([BD_OUT], DC.from, 1920, LAMP.x, LAMP.y, LAMP.r), flash: null }),
  mkScene("hl-pillow", DC.to, DD.from, PillowC),
  crossScene("hl-dive-head", DD.from, DD.to, { outer: PillowC, inner: StemD, portal: gateCircle([PI_OUT], DD.from, 1920, PH.x, PH.y, PH.r * 0.8), flash: null }),
  mkScene("hl-stem", DD.to, DE.from, StemD),
  crossScene("hl-dive-cell", DE.from, DE.to, { outer: StemD, inner: BoltE, portal: gateCircle([ST_OUT], DE.from, 1920, GATE_CELL.x, GATE_CELL.y, GATE_CELL.r), flash: null }),
  mkScene("hl-bolt", DE.to, DF.from, BoltE),
  crossScene("hl-dive-photo2", DF.from, DF.to, { outer: BoltE, inner: ParaF, portal: gr([BE_OUT], DF.from, FLOW_R), flash: null }),
  mkScene("hl-paralysis", DF.to, MOON_OUT.from, ParaF),
];

export const ACT3_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.78), cue(T3.cross - 0.2, "ding", 0.45), cue(T3.border, "pop-small"), cue(T3.night, "click"), cue(T3.yard, "pop"), cue(T3.smooth, "whoosh-soft"), cue(T3.deep, "pop-small"), cue(T3.rem, "pop-small"), cue(T3.most, "click"), cue(T3.right, "ding", 0.4), cue(T3.some + 0.1, "swipe", 0.6), cue(T3.one, "clank", 0.4), cue(T3.late, "click"), cue(T3.coll, "pop"), cue(T3.head, "notification", 0.45), cue(DB.from, "whoosh", 0.78),
  cue(T3.asleep - 0.1, "pop"), cue(T3.gogic, "marker", 0.5), cue(T3.waking - 0.1, "pop"), cue(T3.pompic, "marker", 0.5), cue(T3.might - 0.3, "swipe", 0.5), cue(T3.spider - 0.2, "pop"), cue(T3.van, "sparkle-twinkle", 0.4), cue(T3.lamp + 0.15, "click"), cue(T3.voice - 0.1, "camera-shutter", 0.35), cue(T3.name, "pop"), cue(T3.empty, "pop-small"), cue(DC.from, "whoosh", 0.78),
  cue(T3.ehs, "pop"), cue(T3.pain - 0.1, "pop-small"), cue(T3.harm - 0.1, "ding", 0.4), cue(T3.drift + 0.5, "whoosh-soft"), cue(T3.bang + 0.1, "boom"), cue(T3.gun - 0.05, "pop"), cue(T3.door - 0.05, "pop"), cue(T3.cym - 0.05, "pop"), cue(T3.beside, "click"), cue(DD.from, "whoosh", 0.78),
  cue(T3.idea + 0.1, "pop-small"), cue(T3.fire, "neuron-zap", 0.35), cue(T3.once, "neuron-zap", 0.5), cue(T3.instead, "power-down", 0.8), cue(DE.from, "whoosh-soft"),
  cue(T3.bolt + 0.1, "boing", 0.4), cue(T3.meteor, "pop"), cue(T3.peek - 0.1, "swipe", 0.5), cue(T3.blanket, "pop-small"), cue(T3.no, "pop"), cue(T3.cable, "click"), cue(T3.back - 0.05, "pop"), cue(DF.from, "whoosh", 0.78),
  cue(T3.rem2 + 0.4, "whoosh-soft"), cue(T3.linger, "marker", 0.45), cue(T3.eyes, "pop-small"), cue(T3.sp, "ding", 0.4), cue(T3.move, "click"), cue(T3.half, "pop-small"), cue(T3.shade - 0.2, "aura-hum", 0.3), cue(T3.corner, "click"), cue(T3.terr, "pop-small"), cue(T3.folk, "pop"), cue(T3.demons, "pop-small"), cue(T3.yet, "click"), cue(T3.glitch, "sparkle-twinkle", 0.4),
];
