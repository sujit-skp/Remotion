// Story 18.3 · ACT 4 = PART 4, LEVEL THREE (the void) + LEVEL FOUR set-up ("Now let's step away…" → "…two or three days.")
//  A  THE BLANK WALL — Metzger 1930, no edges, no shadows, no contrast, then fog (Flow s2, s21, s22) → through the fog →
//  B  THE RED ROOM — the ping-pong version again: flashes, mist, shapes (Flow s3, s4, s5) → into the red lamp →
//  C  CONTRAST LAB — a cortex built for change; the signal runs dry (Flow s3) → through the empty graph →
//  D  THE GAIN KNOB — radio between stations, noise turned up into shapes, motion, voices (Flow s23) → into the knob →
//  E  THE CLIMB — ten minutes … or days? → DIVE into step 4 →
//  F  McGILL — Hebb + Heron, twenty dollars a day (campus photo, Flow s24) → through the picture →
//  G  THE CUBICLE — goggles, gloves, cuffs, hum (Flow s25). Part 5 opens with the dive into the goggles.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { MOON_GATE, MOON_KEYS, MOON_OUT, ParaF } from "./act3";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { BED_TOP, Bed, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, box, frNeon, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Hebb, Heron, Lying, Metzger, NameTag, PAL, Student, Toon, Wear, lyingHead } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp } from "./lib/neon";
import { Armchair, CLIMB, Climb, LivingRoom, ROOM, stepTop, stepX } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page, phNeon } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = MOON_OUT.from; // look every phrase up from here on
const a4 = (p: string, k = S) => at(p, k);
const e4 = (p: string, k = S) => endOf(p, k);
export const T4 = {
  now: a4("Now let's step"), three: a4("Level Three"), seeing: a4("seeing in the void"), ganz: a4("the Ganzfeld"), opened: a4("we opened with"), y1930: a4("in 1930"), gest: a4("Gestalt"), wolf: a4("Wolfgang"), stare: a4("volunteers stare"), uni: a4("uniform, featureless"), edges: a4("no edges"), shad: a4("no shadows"), contr: a4("no contrast"), flat: a4("The flat surface"), diss: a4("dissolve"), depth: a4("no clear depth"), depthEnd: e4("no clear depth"),
  later: a4("Later researchers"), balls: a4("ping pong balls"), red: a4("the red light"), stat: a4("and the static"), flash: a4("flashes of color"), mist: a4("drifting mist"), phan: a4("phantom shapes"), phanEnd: e4("phantom shapes"),
  why: a4("Why does a uniform"), because: a4("Because your visual"), detect: a4("detect contrast"), change: a4("and change"), when: a4("When you stare"), field: a4("field of red light"), noise: a4("white noise"), adapt: a4("your senses adapt"), less: a4("less and less"), through: a4("gets through"), starved: a4("starved of"), dataEnd: e4("incoming data"),
  resp: a4("In response"), think: a4("researchers think"), crank: a4("cranks up"), gain: a4("internal gain"), vol: a4("volume knob"), allway: a4("all the way up"), radio: a4("a radio tuned"), soon: a4("Soon, the"), chat: a4("electrical chatter"), amp: a4("amplified"), interp: a4("interpret that"), shapes: a4("real shapes"), motion: a4("motion, and"), voices: a4("and voices"), voicesEnd: e4("motion, and voices"),
  ten: a4("If ten minutes"), paint: a4("painting on"), cut: a4("cut off sensory"), days: a4("for days"), brings: a4("That brings us"), four: a4("Level Four"), starv: a4("sensory starvation"), starvEnd: e4("sensory starvation"),
  fifties: a4("In the 1950s"), hebb: a4("Donald Hebb"), heron: a4("Woodburn Heron"), mcgill: a4("McGill University"), famous: a4("most famous isolation"), hired: a4("They hired"), stud: a4("college students"), twenty: a4("twenty dollars"), sum: a4("generous sum"), nothing: a4("absolutely nothing"), nothingEnd: e4("absolutely nothing"),
  lay: a4("The volunteers lay"), sound: a4("soundproof cubicle"), gog: a4("translucent goggles"), light: a4("diffused light"), blocked: a4("blocked all"), glov: a4("cotton gloves"), cuffs: a4("cardboard cuffs"), touch: a4("sense of touch"), hum: a4("steady hum"), signed: a4("signed up"), sleep: a4("catch up on sleep"), money: a4("easy money"), many: a4("Many of them"), two: a4("only two or"), end: e4("two or three days"),
};
/** Part 5 opens with the dive into the goggles. */
export const GOG_OUT = { from: T4.end + 0.05, to: T4.end + 0.95 };
export const ACT4_END = GOG_OUT.from;
const DA = MOON_OUT, DB = D(T4.depthEnd, 0.8), DC = D(T4.phanEnd), DD = D(T4.dataEnd), DE = D(T4.voicesEnd), DF = D(T4.starvEnd), DG = D(T4.nothingEnd);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
const picPop = (now: number, t: number) => (now < t ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t)));
/** newest picture whose time has come: [still, from] */
const picAt = (now: number, rows: readonly (readonly [number, number])[]) => { const r = [...rows].reverse().find(([, t]) => now >= t) ?? rows[0]; return { n: r[0], p: r === rows[0] ? 1 : picPop(now, r[1]) }; };

// ================================================================== A · THE BLANK WALL
const VW: Fr = { x: 700, y: 102, w: 560, h: 440 };
const voidNeon = [frNeon("void3-flow", FLOW_R, NEO.gold), bNeon("void3-wall", VW, NEO.blue)];
const VO_OUT: CamKey = [DB.from, 1.5, mid(VW).x, mid(VW).y + 60];
const Crossed: React.FC<{ readonly y: number; readonly t: string; readonly p: number }> = ({ y, t, p }) => (
  <Icon x={980} y={y} p={p}><rect x={-210} y={-36} width={420} height={72} rx={16} fill="#fffaf0" /><circle cx={-166} r={24} fill={PAL.bad} /><path d="M -175 -9 L -157 9 M -157 -9 L -175 9" stroke="#ffffff" strokeWidth={6} /><T x={26} y={14} t={t} size={40} c={PAL.navy} /></Icon>
);
const VoidA: React.FC<Now> = ({ now }) => {
  const fog = ease(now, T4.flat + 0.4, T4.diss + 0.9);
  const pic = picAt(now, [[21, 0], [2, T4.ganz], [21, T4.stare], [22, T4.flat]]);
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, VO_OUT)} worldW={1920} shot="hl-void">
        <Room w={1920} wall="#f3fbd8" floor="#cfe3a4" />
        <NeonGroup props={voidNeon} />
        <P><rect x={VW.x} y={VW.y} width={VW.w} height={VW.h} rx={16} fill="#ffffff" /></P>
        <P><g opacity={1 - ease(now, T4.stare - 0.3, T4.stare)}>
          <T x={980} y={410} t="3" size={270} c="#5a4fcf" o={vis(now, T4.three - 0.1, T4.ganz - 0.2)} /><T x={980} y={390} t="?" size={200} c="#b9c6ea" o={1 - ease(now, T4.three - 0.3, T4.three - 0.1)} />
          <g opacity={vis(now, T4.ganz - 0.1, T4.y1930 - 0.2)}><Glow x={980} y={322} r={190} o={0.8 * ease(now, T4.opened - 0.1, T4.opened + 0.4)} c="#ff6f61" />{[870, 1090].map((x) => <g key={x}><circle cx={x} cy={322} r={84} fill="#fffaf0" /><path d={`M ${x - 52} 292 Q ${x - 34} 258 ${x + 2} 254`} fill="none" stroke="#c9d1e0" strokeWidth={8} /></g>)}</g>
          <T x={980} y={380} t="1930" size={170} c={PAL.navy} o={ease(now, T4.y1930 - 0.1, T4.y1930 + 0.1)} />
        </g></P>
        {fog > 0.01 && [[860, 260, "#ff9cc4"], [1090, 260, "#9cc0ff"], [980, 320, "#c9a8ff"], [860, 390, "#8fe0bd"], [1100, 390, "#ffc98a"]].map(([x, y, c], i) => <Glow key={i} x={Number(x) + 12 * Math.sin(now * 0.6 + i)} y={Number(y) + 6 * Math.cos(now * 0.5 + i)} r={146} o={0.75 * fog} c={String(c)} />)}
        <Fl now={now} n={pic.n} f={FLOW_R} p={pic.p} />
        <Metzger x={222} y={FEET} scale={CAST_S} facing={1} expression={now > T4.gest && now < T4.stare ? "happy" : "neutral"} rightArm={6} leftArm={10} />
        <NameTag x={222} y={142} name="W. METZGER" sub="PSYCHOLOGIST" p={box(now, T4.gest - 0.1, T4.edges - 0.4)} />
        <Toon x={546} y={FEET} scale={CAST_S} body="shirt" color="#ff8f6b" trousers="#5a6488" hair="swoop" hairColor="#e0b04a" headShape="round" blinkOffset={12} facing={1} expression={fog > 0.4 ? "shock" : "neutral"} leftArm={6} rightArm={6} />
        <Crossed y={630} t="NO EDGES" p={box(now, T4.edges, T4.flat + 0.2)} /><Crossed y={722} t="NO SHADOWS" p={box(now, T4.shad, T4.flat + 0.2)} /><Crossed y={814} t="NO CONTRAST" p={box(now, T4.contr, T4.flat + 0.2)} />
        <HostR now={now} x={HOST_X} wow={fog > 0.4} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.three, T4.ganz - 0.2, "LEVEL 3: SEEING IN THE VOID", C_KEY], [T4.ganz, T4.y1930 - 0.1, "THE GANZFELD EFFECT", C_KEY], [T4.y1930, T4.stare - 0.1, "INTRODUCED IN 1930"], [T4.diss, DB.from - 0.4, "FOG WITH NO DEPTH", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE RED ROOM
const GZ_OUT: CamKey = [DC.from, 1.7, ROOM.lamp + 40, 400];
const RedB: React.FC<Now> = ({ now }) => {
  const pic = picAt(now, [[2, 0], [3, T4.stat], [4, T4.flash - 0.1], [5, T4.mist - 0.1]]);
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, GZ_OUT)} worldW={1920} shot="hl-redroom">
        <LivingRoom now={now} red={ease(now, T4.red - 0.1, T4.red + 0.3)} left={false} right={false} pic={pic.n} picP={pic.p} />
        <Armchair x={ROOM.ethan} c="#5b9bd5" c2="#8fc1ee" />
        <Ethan x={ROOM.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T4.flash ? "shock" : "neutral"} />
        <Wear x={ROOM.ethan} y={FEET} sitting kind="balls" phones />
        <HostR now={now} x={HOST_X} wow={now > T4.flash} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.balls - 0.1, T4.flash - 0.2, "BALLS + RED LIGHT + STATIC", C_KEY], [T4.flash, T4.mist - 0.1, "FLASHES OF COLOR", C_WARN], [T4.mist, T4.phan - 0.1, "DRIFTING MIST", C_WARN], [T4.phan, DC.from - 0.3, "PHANTOM SHAPES", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== C · CONTRAST LAB
const CB: Fr = { x: 84, y: 92, w: 980, h: 620 };
const conNeon = [bNeon("con-board", CB, NEO.cyan), frNeon("con-flow", FLOW_R, NEO.pink)];
const CB_OUT: CamKey = [DD.from, 1.4, mid(CB).x + 120, mid(CB).y + 40];
const ContrastC: React.FC<Now> = ({ now }) => {
  const c = mid(CB);
  const p1 = page(now, DC.from - 1, T4.when - 0.1), p2 = page(now, T4.when - 0.1);
  const x0 = 150, x1 = 1000, yT = 320, yB = 600;
  const k = 0.26 * ease(now, T4.when, T4.adapt) + 0.74 * ease(now, T4.adapt - 0.2, T4.starved + 0.4);
  const cx = lerp(x0, x1, k);
  const f = (x: number) => { const u = (x - x0) / (x1 - x0); return lerp(yT, yB - 8, 1 - Math.exp(-4.6 * Math.max(0, u - 0.24))) + (1 - u) * 16 * Math.sin(u * 60); };
  const pts = Array.from({ length: 80 }, (_, i) => x0 + ((cx - x0) * i) / 79).map((x) => `${x.toFixed(1)} ${f(x).toFixed(1)}`);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, CB_OUT)} worldW={1920} shot="hl-contrast">
        <Room w={1920} wall="#c9f0ea" floor="#f0c69c" />
        <NeonGroup props={conNeon} />
        <P>
          <Card b={CB} />
          {p1 > 0.01 && (
            <g opacity={p1}>
              <T x={c.x} y={176} t="BUILT TO DETECT" size={56} c={PAL.navy} o={ease(now, T4.because, T4.because + 0.3)} /><T x={c.x} y={470} t="?" size={220} c="#8fd8cd" o={1 - ease(now, T4.detect - 0.35, T4.detect - 0.1)} />
              <g opacity={ease(now, T4.detect - 0.1, T4.detect + 0.2)}><rect x={134} y={230} width={400} height={340} rx={16} fill="#ffffff" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={134 + 40 + i * 64} y={266} width={32} height={268} fill={PAL.navy} strokeWidth={0} />)}<T x={334} y={636} t="CONTRAST" size={48} c={PAL.navy} /></g>
              <g opacity={ease(now, T4.change - 0.1, T4.change + 0.2)}><rect x={614} y={230} width={400} height={340} rx={16} fill="#fff2a8" /><circle cx={814 + 110 * Math.sin(now * 3.4)} cy={400} r={58} fill="#ff6f61" /><T x={814} y={636} t="CHANGE" size={48} c={PAL.navy} /></g>
            </g>
          )}
          {p2 > 0.01 && (
            <g opacity={p2}>
              <T x={c.x} y={176} t="NEW INFORMATION" size={56} c={PAL.navy} />
              <path d={`M ${x0} 230 L ${x0} ${yB + 14} L ${x1 + 10} ${yB + 14}`} fill="none" strokeWidth={8} stroke="#8a93ab" /><T x={940} y={666} t="TIME" size={34} c="#5a6488" />
              <path d={`M ${pts.join(" L ")}`} fill="none" strokeWidth={17} /><path d={`M ${pts.join(" L ")}`} fill="none" stroke="#ff6f61" strokeWidth={11} />
              <circle cx={cx} cy={f(cx)} r={17} fill="#ffd23f" />
              <T x={760} y={440} t="ALMOST NOTHING" size={46} c="#d8342c" o={ease(now, T4.through, T4.through + 0.3)} />
            </g>
          )}
        </P>
        <Fl now={now} n={now < T4.field - 0.1 ? 21 : 3} f={FLOW_R} p={picPop(now, T4.field - 0.1)} />
        <Brain x={1310} y={FEET} scale={1.25} mood={now > T4.starved - 0.2 ? "scared" : now > T4.adapt ? "neutral" : "happy"} leftArm={now > T4.starved ? 10 : 22} rightArm={now > T4.starved ? 10 : 22} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.why + 0.3, T4.because - 0.1, "WHY DOES IT WORK?", C_KEY], [T4.field, T4.adapt - 0.2, "SAME LIGHT, SAME NOISE"], [T4.adapt, T4.starved - 0.4, "SENSES ADAPT", C_KEY], [T4.starved, DD.from - 0.4, "STARVED OF DATA", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE GAIN KNOB
const GN = { scr: { x: 84, y: 92, w: 1130, h: 270 } as Fr, rx: 380, ry: 440, rw: 830, rh: 286, knob: { x: 1090, y: 590, r: 84 }, brain: 1405 } as const;
const gainNeon = [bNeon("gain-screen", GN.scr, NEO.orange), circleProp("gain-knob", GN.knob.x, GN.knob.y, GN.knob.r + 14, NEO.pink), frNeon("gain-flow", FLOW_R, NEO.cyan)];
const GN_OUT: CamKey = [DE.from, 1.7, GN.knob.x, GN.knob.y];
const GainD: React.FC<Now> = ({ now }) => {
  const g = ease(now, T4.crank - 0.1, T4.allway + 0.6);
  const a = lerp(-130, 130, g) + (g > 0.98 ? 3 * Math.sin(now * 22) : 0);
  const amp = 6 + 26 * g + 44 * ease(now, T4.chat, T4.amp + 0.8);
  const tr = 1 - ease(now, T4.shapes - 0.3, T4.shapes);
  const y = mid(GN.scr).y;
  const n = 220, noise = (i: number) => { const s = Math.floor(now * 15), h = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return (h - Math.floor(h)) * 2 - 1; };
  const d = Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"} ${124 + (1050 * i) / n} ${(y + amp * noise(i)).toFixed(1)}`).join(" ");
  const chip = (x: number, t: number, label: string, ch: React.ReactNode) => { const q = pop(now, t); return q > 0.01 ? <g key={label} transform={`translate(${x} ${y}) scale(${Math.min(1.04, q)})`}><g transform="translate(0 -26)">{ch}</g><T x={0} y={104} t={label} size={42} c="#ffffff" /></g> : null; };
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, GN_OUT)} worldW={1920} shot="hl-gain">
        <Room w={1920} wall="#ffe9a8" floor="#9db4f5" />
        <NeonGroup props={gainNeon} />
        <P>
          <Card b={GN.scr} fill="#232a5c" />
          {tr > 0.01 && <path d={d} fill="none" stroke="#7fe3ff" strokeWidth={5} opacity={tr} />}
          {chip(290, T4.shapes, "SHAPES", <><path d="M -76 44 L -30 -44 L 16 44 Z" fill="#ff8fa8" /><circle cx={56} cy={6} r={40} fill="#ffd23f" /></>)}
          {chip(650, T4.motion, "MOTION", <g transform={`translate(${14 * Math.sin(now * 5)} 0)`}><circle cx={44} r={42} fill="#5fc980" /><path d="M -10 -26 L -78 -26 M -10 0 L -100 0 M -10 26 L -78 26" stroke="#ffffff" strokeWidth={10} /></g>)}
          {chip(1010, T4.voices, "VOICES", <><path d="M -80 -44 L 80 -44 Q 98 -44 98 -26 L 98 20 Q 98 38 80 38 L -20 38 L -52 66 L -50 38 L -80 38 Q -98 38 -98 20 L -98 -26 Q -98 -44 -80 -44 Z" fill="#fffaf0" />{[-46, 0, 46].map((x, i) => <circle key={x} cx={x} cy={-4 + 5 * Math.sin(now * 8 + i)} r={12} fill={PAL.navy} />)}</>)}
          {/* the radio on its table */}
          <path d={`M 380 746 L 368 ${FEET - 4} M 1166 746 L 1178 ${FEET - 4}`} strokeWidth={24} /><path d={`M 380 746 L 368 ${FEET - 6} M 1166 746 L 1178 ${FEET - 6}`} strokeWidth={18} stroke="#a86f42" /><rect x={320} y={726} width={910} height={32} rx={9} fill="#d99a5b" />
          <rect x={GN.rx} y={GN.ry} width={GN.rw} height={GN.rh} rx={30} fill="#c97b4a" /><rect x={GN.rx + 30} y={GN.ry + 32} width={530} height={222} rx={16} fill="#ffe9c4" />
          <T x={GN.rx + 295} y={GN.ry + 92} t="BETWEEN STATIONS" size={42} c="#8a5a35" o={ease(now, T4.radio - 0.1, T4.radio + 0.2)} />
          <path d={`M ${GN.rx + 70} ${GN.ry + 150} L ${GN.rx + 520} ${GN.ry + 150}`} strokeWidth={6} stroke="#a86f42" />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${GN.rx + 70 + i * 45} ${GN.ry + 128} L ${GN.rx + 70 + i * 45} ${GN.ry + 172}`} strokeWidth={5} stroke="#a86f42" />)}<path d={`M ${GN.rx + 272 + 9 * Math.sin(now * 2.2)} ${GN.ry + 112} L ${GN.rx + 272 + 9 * Math.sin(now * 2.2)} ${GN.ry + 192}`} strokeWidth={10} stroke="#ff4d4d" />
          <T x={GN.knob.x} y={GN.ry + 46} t="GAIN" size={42} c="#fffaf0" /><circle cx={GN.knob.x} cy={GN.knob.y} r={GN.knob.r} fill="#fffaf0" /><g transform={`rotate(${a} ${GN.knob.x} ${GN.knob.y})`}><path d={`M ${GN.knob.x} ${GN.knob.y - 20} L ${GN.knob.x} ${GN.knob.y - 66}`} strokeWidth={15} stroke="#ff4d4d" /></g>
        </P>
        <Fl now={now} n={23} f={FLOW_R} />
        <Brain x={GN.brain} y={FEET} scale={1.25} mood={now > T4.amp ? "shock" : "happy"} leftArm={vis(now, T4.crank - 0.6, T4.soon - 0.2) > 0.5 ? 92 + 5 * Math.sin(now * 6) : 12} rightArm={12} />
        <HostR now={now} x={1800} wow={now > T4.amp} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.think - 0.1, T4.gain - 0.2, "THE LIKELY ANSWER"], [T4.gain, T4.radio - 0.2, "GAIN: ALL THE WAY UP", C_KEY], [T4.chat, T4.interp - 0.2, "NOISE, AMPLIFIED", C_WARN], [T4.shapes, DE.from - 0.4, "NOISE READ AS REAL", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE CLIMB, step 3 → 4
const CLK: readonly CamKey[] = [[DE.to, 1.0, 960, 540], [DF.from - 0.6, 1.0, 960, 540], [DF.from, 1.6, stepX(4), 700]];
const STEP4: Fr = { x: stepX(4), y: (stepTop(4) + FEET) / 2 + 4, w: CLIMB.w - 8, h: FEET - stepTop(4) - 24 };
const Clock: React.FC<{ readonly k: number }> = ({ k }) => <g><circle r={50} fill="#ffffff" /><path d={`M 0 0 L ${34 * Math.sin(k)} ${-34 * Math.cos(k)} M 0 0 L 0 -22`} strokeWidth={8} /><circle r={5} fill={PAL.navy} /></g>;
const ClimbE: React.FC<Now> = ({ now }) => {
  const hop = ease(now, T4.brings, T4.four);
  const x = lerp(stepX(3), stepX(3) - 8, hop);
  const q = pop(now, T4.ten - 0.1), r = pop(now, T4.cut - 0.1);
  return (
    <>
      <SafeShot now={now} keys={CLK} worldW={1920} shot="hl-climb4">
        <Climb now={now} lit={now > T4.four - 0.1 ? 4 : 3} on={now > T4.four - 0.1 ? 4 : 3} />
        <Ethan x={x} y={stepTop(3) - 4} scale={0.86} facing={1} expression={now > T4.cut ? "shock" : "happy"} rightArm={now > T4.brings ? 100 : 16} leftArm={14} />
        <P>
          {q > 0.01 && <g transform={`translate(330 200) scale(${Math.min(1.04, q)})`}><rect x={-250} y={-92} width={500} height={184} rx={20} fill="#ffffff" /><g transform="translate(-170 0)"><Clock k={now * 2} /></g><T x={64} y={-10} t="10 MINUTES" size={44} c={PAL.navy} /><T x={64} y={50} t="SHAPES" size={48} c="#5a4fcf" o={ease(now, T4.paint - 0.1, T4.paint + 0.2)} /></g>}
          {r > 0.01 && <g transform={`translate(860 200) scale(${Math.min(1.04, r)})`}><rect x={-250} y={-92} width={500} height={184} rx={20} fill="#fff2a8" /><g transform="translate(-170 0)"><Clock k={now * 9} /></g><T x={64} y={-10} t="DAYS" size={48} c={PAL.navy} o={ease(now, T4.days - 0.1, T4.days + 0.1)} /><T x={64} y={62} t="?" size={72} c="#d8342c" /></g>}
        </P>
        <HostR now={now} x={CLIMB.host} y={FEET + 20} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.four, DF.from - 0.35, "LEVEL 4: SENSORY STARVATION", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · McGILL, the 1950s
const MG = { photo: { x: 222, y: 262, w: 270, h: 300 } as Fr, hebb: 550, heron: 866, sign: { x: 1060, y: 106, w: 236, h: 306 } as Fr } as const;
const mgNeon = [phNeon("mg-photo", MG.photo, NEO.gold), frNeon("mg-flow", FLOW_R, NEO.purple)];
const MG_OUT: CamKey = [DG.from, 1.4, FLOW_R.x - 160, FLOW_R.y + 110];
const McGillF: React.FC<Now> = ({ now }) => {
  const s = pop(now, T4.hired - 0.1), m = mid(MG.sign);
  const pay = now > T4.twenty - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, MG_OUT)} worldW={1920} shot="hl-mcgill">
        <Room w={1920} wall="#cfe6b8" floor="#c98b5c" />
        <NeonGroup props={mgNeon} />
        <Framed item={ARCHIVE.mcgill} {...MG.photo} p={1} t={0} label="McGILL TODAY" />
        <P>{s > 0.01 && <g transform={`translate(${m.x} ${m.y}) scale(${Math.min(1.04, s)}) translate(${-m.x} ${-m.y})`}><Card b={MG.sign} fill="#fffaf0" /><T x={m.x} y={160} t="STUDENTS" size={40} c={PAL.navy} /><T x={m.x} y={206} t="WANTED" size={40} c={PAL.navy} /><path d={`M ${MG.sign.x + 28} 226 L ${MG.sign.x + MG.sign.w - 28} 226`} stroke="#c9d1e0" strokeWidth={4} /><T x={m.x} y={304} t={pay ? "$20" : "?"} size={80} c="#1f7a4d" /><T x={m.x} y={346} t="A DAY" size={36} c="#1f7a4d" o={pay ? 1 : 0} /><T x={m.x} y={392} t="DO NOTHING" size={33} c="#d8342c" o={ease(now, T4.nothing - 0.1, T4.nothing + 0.2)} /></g>}</P>
        <Fl now={now} n={24} f={FLOW_R} />
        <Hebb x={MG.hebb} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={14} rightArm={14} />
        <Heron x={MG.heron} y={FEET} scale={CAST_S} facing={1} expression="happy" leftArm={14} rightArm={now > T4.hired && now < T4.nothingEnd ? 80 + 3 * Math.sin(now * 2) : 14} />
        <NameTag x={MG.hebb} y={142} name="DONALD HEBB" p={box(now, T4.hebb - 0.05, DG.from - 0.5)} />
        <NameTag x={MG.heron} y={142} name="WOODBURN HERON" p={box(now, T4.heron - 0.05, DG.from - 0.5)} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.fifties + 0.1, T4.mcgill - 0.1, "MONTREAL, 1950s", C_KEY], [T4.famous, T4.hired - 0.1, "ISOLATION EXPERIMENT", C_KEY], [T4.sum, T4.nothing - 0.3, "GENEROUS PAY", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · THE CUBICLE
export const CB2 = { bed: 610, card: { x: 78, y: 86, w: 440, h: 380 } as Fr, heron: 1130 } as const;
const cubNeon = [bNeon("cub2-card", CB2.card, NEO.pink), frNeon("cub2-flow", FLOW_R, NEO.cyan)];
const HEAD = lyingHead(CB2.bed - 20, BED_TOP);
export const GOG_GATE = { x: HEAD.x - 5, y: HEAD.y - 7, r: 25 };
export const GOG_KEYS: readonly CamKey[] = [[DG.to, 1.0, 960, 540], [GOG_OUT.from - 0.6, 1.0, 960, 540], [GOG_OUT.from, 1.9, GOG_GATE.x + 200, GOG_GATE.y]];
const Row: React.FC<Now & { readonly y: number; readonly t: string; readonly at: number }> = ({ now, y, t, at: t0 }) => { const k = ease(now, t0, t0 + 0.2); return <g opacity={0.35 + 0.65 * k}><circle cx={134} cy={y - 13} r={24} fill={k > 0.5 ? PAL.good : "#eef0f6"} />{k > 0.5 && <path d={`M 123 ${y - 13} L 131 ${y - 4} L 146 ${y - 23}`} fill="none" stroke="#ffffff" strokeWidth={6} />}<T x={176} y={y} t={t} size={42} c={PAL.navy} anchor="start" /></g>; };
export const CubicleG: React.FC<Now> = ({ now }) => {
  const c = mid(CB2.card);
  const p1 = page(now, DG.from - 1, T4.signed - 0.3), p2 = page(now, T4.signed - 0.3);
  const gog = clamp01((now - T4.gog + 0.1) / 0.3), cf = clamp01((now - T4.cuffs + 0.1) / 0.3), hum = ease(now, T4.hum - 0.3, T4.hum + 0.2);
  return (
    <>
      <SafeShot now={now} keys={GOG_KEYS} worldW={1920} shot="hl-cubicle">
        <Room w={1920} wall="#ffeeb5" floor="#9fd4c4" />
        <L kind="bg">{Array.from({ length: 8 }, (_, i) => <path key={i} d={`M ${70 + i * 262} -20 L ${70 + i * 262} ${FEET - 24}`} stroke="#ecd48c" strokeWidth={5} />)}<path d="M -20 482 L 1940 482" stroke="#ecd48c" strokeWidth={5} /></L>
        <NeonGroup props={cubNeon} />
        <P>
          <Card b={CB2.card} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={146} t="SWITCHED OFF" size={46} c="#5a4fcf" /><Row now={now} y={222} t="SHAPES" at={T4.blocked} /><Row now={now} y={296} t="TOUCH" at={T4.touch} /><Row now={now} y={370} t="SOUND" at={T4.hum} /><T x={c.x} y={434} t="ONLY LIGHT + HUM" size={34} c="#5a6488" o={hum} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={146} t="THE PLAN" size={46} c="#1f7a4d" /><T x={c.x} y={204} t="SLEEP" size={42} c={PAL.navy} o={ease(now, T4.sleep, T4.sleep + 0.2)} /><T x={c.x} y={256} t="+ EASY MONEY" size={42} c={PAL.navy} o={ease(now, T4.money - 0.1, T4.money + 0.1)} /><path d="M 116 290 L 480 290" stroke="#c9d1e0" strokeWidth={4} /><g opacity={ease(now, T4.many - 0.1, T4.many + 0.2)}><T x={c.x} y={350} t="MANY LASTED" size={42} c="#d8342c" /><T x={c.x} y={420} t="2 OR 3 DAYS" size={54} c="#d8342c" o={ease(now, T4.two - 0.1, T4.two + 0.1)} /></g></g>}
          <rect x={640} y={100} width={250} height={120} rx={14} fill="#c0c7d4" />{[0, 1, 2, 3].map((i) => <path key={i} d={`M 662 ${126 + i * 22} L 868 ${126 + i * 22}`} strokeWidth={6} stroke="#8a93ab" />)}
          {hum > 0.01 && [0, 1, 2].map((i) => <path key={i} opacity={hum} d={`M ${705 + i * 60} ${244 + 4 * Math.sin(now * 8 + i)} q 14 14 0 28 q -14 14 0 28`} fill="none" stroke="#8a93ab" strokeWidth={7} />)}
        </P>
        <Bed x={CB2.bed} narrow c="#7f9bb8" />
        <Fl now={now} n={now < T4.gog - 0.1 ? 24 : 25} f={FLOW_R} p={picPop(now, T4.gog - 0.1)} />
        <Lying x={CB2.bed - 20} floor={BED_TOP}>{(p) => <><Student {...p} leftArm={8} rightArm={8} facing={1} expression={now > T4.many ? "neutral" : "happy"} />{gog > 0 && <g opacity={gog}><Wear x={p.x} y={p.y} scale={p.scale} kind="goggles" /></g>}{cf > 0 && <g opacity={cf}><Cuffs x={p.x} y={p.y} scale={p.scale} /></g>}</>}</Lying>
        <Heron x={CB2.heron} y={FEET} scale={CAST_S} facing={-1} expression="neutral" leftArm={now > T4.gog && now < T4.hum ? 28 : 14} rightArm={14} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T4.lay + 0.2, T4.gog - 0.2, "SOUNDPROOF CUBICLE", C_KEY], [T4.gog, T4.glov - 0.2, "TRANSLUCENT GOGGLES"], [T4.glov, T4.cuffs - 0.1, "COTTON GLOVES"], [T4.cuffs, T4.hum - 0.5, "CARDBOARD CUFFS"], [T4.hum, T4.signed - 0.5, "ONE STEADY HUM"]]} /></Screen>
    </>
  );
};
/** cuffs alone (Wear needs a face item): the blank kind draws nothing but the cuffs */
export const Cuffs: React.FC<{ readonly x: number; readonly y: number; readonly scale: number }> = (p) => <Wear {...p} kind="balls" only="none" cuffs={8} />;

// ------------------------------------------------------------------ scene list
export const ACT4_SCENES = [
  crossScene("hl-dive-moon", DA.from, DA.to, { outer: ParaF, inner: VoidA, portal: gateCircle(MOON_KEYS, DA.from, 1920, MOON_GATE.x, MOON_GATE.y, MOON_GATE.r), flash: null }),
  mkScene("hl-void", DA.to, DB.from, VoidA),
  crossScene("hl-dive-fog", DB.from, DB.to, { outer: VoidA, inner: RedB, portal: gr([VO_OUT], DB.from, mid(VW), 16), flash: null }),
  mkScene("hl-redroom", DB.to, DC.from, RedB),
  crossScene("hl-dive-redlamp", DC.from, DC.to, { outer: RedB, inner: ContrastC, portal: gateCircle([GZ_OUT], DC.from, 1920, ROOM.lamp, 286, 52), flash: null }),
  mkScene("hl-contrast", DC.to, DD.from, ContrastC),
  crossScene("hl-dive-graph", DD.from, DD.to, { outer: ContrastC, inner: GainD, portal: gr([CB_OUT], DD.from, mid(CB), 18), flash: null }),
  mkScene("hl-gain", DD.to, DE.from, GainD),
  crossScene("hl-dive-knob", DE.from, DE.to, { outer: GainD, inner: ClimbE, portal: gateCircle([GN_OUT], DE.from, 1920, GN.knob.x, GN.knob.y, GN.knob.r), flash: null }),
  mkScene("hl-climb4", DE.to, DF.from, ClimbE),
  crossScene("hl-dive-step4", DF.from, DF.to, { outer: ClimbE, inner: McGillF, portal: gr(CLK, DF.from, STEP4, 6), flash: null }),
  mkScene("hl-mcgill", DF.to, DG.from, McGillF),
  crossScene("hl-dive-cubpic", DG.from, DG.to, { outer: McGillF, inner: CubicleG, portal: gr([MG_OUT], DG.from, FLOW_R), flash: null }),
  mkScene("hl-cubicle", DG.to, GOG_OUT.from, CubicleG),
];

export const ACT4_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.78), cue(T4.three, "ding", 0.45), cue(T4.ganz, "pop"), cue(T4.opened, "click"), cue(T4.y1930, "pop-small"), cue(T4.gest - 0.1, "pop"), cue(T4.wolf, "click"), cue(T4.stare, "camera-shutter", 0.35), cue(T4.uni, "pop-small"), cue(T4.edges, "pop"), cue(T4.shad, "pop"), cue(T4.contr, "pop"), cue(T4.flat, "camera-shutter", 0.35), cue(T4.diss, "whoosh-soft"), cue(DB.from, "whoosh", 0.78),
  cue(T4.balls, "pop"), cue(T4.red, "click"), cue(T4.stat, "pop-small"), cue(T4.flash, "sparkle-twinkle", 0.4), cue(T4.mist, "whoosh-soft"), cue(T4.phan, "pop-small"), cue(DC.from, "whoosh", 0.78),
  cue(T4.why + 0.3, "pop-small"), cue(T4.because, "marker", 0.45), cue(T4.detect - 0.1, "pop"), cue(T4.change - 0.1, "pop"), cue(T4.when - 0.1, "swipe", 0.5), cue(T4.field - 0.1, "camera-shutter", 0.35), cue(T4.noise, "click"), cue(T4.adapt, "power-down", 0.7), cue(T4.through, "pop-small"), cue(T4.starved, "notification", 0.45), cue(DD.from, "whoosh", 0.66),
  cue(T4.think, "pop-small"), cue(T4.crank, "stone-grind", 0.3), cue(T4.gain, "pop"), cue(T4.vol, "click"), cue(T4.allway, "ding", 0.4), cue(T4.radio, "pop-small"), cue(T4.soon, "click"), cue(T4.chat, "neuron-zap", 0.35), cue(T4.amp, "neuron-zap", 0.5), cue(T4.interp - 0.2, "swipe", 0.5), cue(T4.shapes, "pop"), cue(T4.motion, "pop"), cue(T4.voices, "pop"), cue(DE.from, "whoosh", 0.78),
  cue(T4.ten - 0.1, "pop"), cue(T4.paint, "marker", 0.45), cue(T4.cut - 0.1, "pop"), cue(T4.days, "clock-tick", 0.5), cue(T4.brings, "whoosh-soft"), cue(T4.four, "ding", 0.45), cue(DF.from, "whoosh", 0.78),
  cue(T4.fifties, "pop-small"), cue(T4.hebb, "pop"), cue(T4.heron, "pop"), cue(T4.mcgill, "camera-shutter", 0.35), cue(T4.famous, "pop-small"), cue(T4.hired - 0.1, "pop"), cue(T4.stud, "click"), cue(T4.twenty, "ding", 0.4), cue(T4.sum, "clink", 0.4), cue(T4.nothing, "marker", 0.45), cue(DG.from, "whoosh", 0.78),
  cue(T4.lay + 0.2, "pop-small"), cue(T4.sound, "click"), cue(T4.gog, "pop"), cue(T4.light, "click"), cue(T4.blocked, "ding", 0.35), cue(T4.glov, "pop"), cue(T4.cuffs, "pop"), cue(T4.touch, "ding", 0.35), cue(T4.hum, "aura-hum", 0.3), cue(T4.signed - 0.3, "swipe", 0.4), cue(T4.sleep, "pop-small"), cue(T4.money, "clink", 0.4), cue(T4.many, "pop-small"), cue(T4.two, "notification", 0.45),
];
