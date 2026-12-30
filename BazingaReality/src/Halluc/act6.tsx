// Story 18.3 · ACT 6 = PART 6, LEVEL FIVE explained: Olaf Blanke ("For a long time…" → "…the space behind your neck.")
//  A  LAUSANNE — a pure mystery until 2006 (Blanke + EPFL photos, Flow s35) → through the EPFL photo →
//  B  CLINIC — the current and the TPJ (labelled brain photo, Flow s50) → into the red ring on the brain →
//  C  WARD — the switch that calls the shadow (Flow s36) → through the switch board →
//  D  ROBOT LAB, 2014 — in sync = me, half a second late = somebody else (Flow s37, s38) → into the half-second clock →
//  E  BODY MAP — a phantom copy, slightly out of sync (Flow s35, s39). Part 7 opens with the dive through the map board.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { FOURTH_GATE, FOURTH_KEYS, FOURTH_OUT, RidgeH } from "./act5";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { BED_TOP, Bed, Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, box, frNeon, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Doctor, Ethan, Lying, PAL, Patient, Shade, Toon, Wear } from "./lib/cast";
import { T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp } from "./lib/neon";
import { Armchair, LAB, Robots, handOf } from "./lib/places";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page, phNeon } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = FOURTH_OUT.from;
const a6 = (p: string, k = S) => at(p, k);
const e6 = (p: string, k = S) => endOf(p, k);
export const T6 = {
  long: a6("For a long time"), myst: a6("a pure mystery"), y2006: a6("in 2006"), olaf: a6("Olaf Blanke"), swiss: a6("Swiss Federal Institute"), laus: a6("in Lausanne"), report: a6("a startling case report"), nature: a6("the journal Nature"), natureEnd: e6("the journal Nature"),
  map: a6("While mapping"), epi: a6("undergoing evaluation"), cur: a6("a tiny electrical current"), spot: a6("a specific spot"), left: a6("on the left side"), tpj: a6("temporoparietal junction"), touch: a6("integrating touch"), bal: a6("balance and"), space: a6("spatial awareness"), body: a6("your own body begins"), endsEnd: e6("body begins and ends"),
  on: a6("When the current turned on"), shadow: a6("a shadowy"), behind: a6("right behind her"), almost: a6("almost touching"), sat: a6("When she sat up"), sat2: a6("the shadow sat up"), wrap: a6("wrapped its arms"), read: a6("When she tried to read"), away: a6("take it away"), back: a6("bring the ghost back"), again: a6("again and again"), sameEnd: e6("stimulating the same spot"),
  eight: a6("Eight years later"), y2014: a6("in 2014"), curbio: a6("Current Biology"), surg: a6("even need brain surgery"), blind: a6("They blindfolded"), lever: a6("move a robotic lever"), arm: a6("a second robotic arm"), poke: a6("gently poked them"), sync: a6("in exact sync"), self: a6("recognized it as themselves"), but: a6("But the moment"), half: a6("half second delay"), fail: a6("failed to recognize"), sev: a6("several of them suddenly"), invis: a6("an invisible person"), two: a6("Two were so disturbed"), stop: a6("asked to stop"), stopEnd: e6("they asked to stop"),
  so: a6("So Level Five"), spirit: a6("a spirit in the room"), looks: a6("It looks like"), bmap: a6("own body map"), out: a6("slightly out of sync"), copy: a6("a phantom copy"), end: e6("the space behind your neck"),
};
/** Part 7 opens with the dive through the body-map board. */
export const MAP_OUT = { from: T6.end + 0.05, to: T6.end + 0.95 };
export const ACT6_END = MAP_OUT.from;
const DA = FOURTH_OUT, DB = D(T6.natureEnd), DC = D(T6.endsEnd), DD = D(T6.sameEnd), DE = D(T6.stopEnd);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
const picPop = (now: number, t: number) => (now < t ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t)));
const Bolt: React.FC = () => <path d="M 10 -52 L -30 8 L -4 8 L -14 52 L 30 -12 L 4 -12 Z" fill="#ffd23f" />;

// ================================================================== A · LAUSANNE
const LB: Fr = { x: 84, y: 92, w: 580, h: 480 };
const EP: Fr = { x: 976, y: 246, w: 460, h: 250 };
const lauNeon = [bNeon("lau-board", LB, NEO.cyan), phNeon("lau-epfl", EP, NEO.gold), frNeon("lau-flow", FLOW_R, NEO.pink)];
const LA_OUT: CamKey = [DB.from, 1.5, EP.x, EP.y + 110];
const LausanneA: React.FC<Now> = ({ now }) => {
  const c = mid(LB), p1 = page(now, DA.from - 1, T6.y2006 - 0.1), p2 = page(now, T6.y2006 - 0.1);
  const qe = pop(now, T6.swiss - 0.1);
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, LA_OUT)} worldW={1920} shot="hl-lausanne">
        <Room w={1920} wall="#ffe0d6" floor="#9fc3e8" />
        <NeonGroup props={lauNeon} />
        <P>
          <path d={`M 230 590 L 200 ${FEET - 4} M 520 590 L 550 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" /><Card b={LB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={196} t="THE THIRD MAN" size={56} c={PAL.navy} /><T x={c.x} y={420} t="?" size={220} c="#8fd8e6" /><T x={c.x} y={524} t="A PURE MYSTERY" size={50} c="#5a4fcf" o={ease(now, T6.myst - 0.1, T6.myst + 0.2)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={522} y={206} t="2006" size={92} c={PAL.navy} /><T x={522} y={412} t="?" size={180} c="#8fd8e6" o={1 - ease(now, T6.report - 0.3, T6.report - 0.1)} /><g opacity={ease(now, T6.report - 0.1, T6.report + 0.2)}><T x={522} y={284} t="CASE REPORT" size={40} c="#5a4fcf" /></g><g opacity={ease(now, T6.nature - 0.1, T6.nature + 0.2)}><rect x={404} y={336} width={236} height={150} rx={14} fill="#fff2a8" /><T x={522} y={394} t="JOURNAL" size={38} c="#5a6488" /><T x={522} y={456} t="NATURE" size={58} c={PAL.navy} /></g></g>}
          {qe < 0.9 && <><rect x={EP.x - EP.w / 2 - 14} y={EP.y - EP.h / 2 - 14} width={EP.w + 28} height={EP.h + 68} rx={8} fill="#ffffff" /><T x={EP.x} y={EP.y + 72} t="?" size={150} c="#ffc9b8" /></>}
        </P>
        {p2 > 0.01 && <g opacity={p2}><Framed item={ARCHIVE.blanke} x={246} y={312} w={256} h={336} p={pop(now, T6.olaf - 0.1)} t={0} label="OLAF BLANKE" />{now < T6.olaf && <P><rect x={104} y={130} width={284} height={364} rx={8} fill="#f1f6fb" /><T x={246} y={364} t="?" size={150} c="#8fd8e6" /></P>}</g>}
        <Framed item={ARCHIVE.epfl} {...EP} p={qe} t={0} label="EPFL CAMPUS" />
        <Fl now={now} n={33} f={FLOW_R} />
        <Brain x={976} y={FEET} scale={1.12} mood={now > T6.report ? "shock" : now > T6.y2006 ? "happy" : "neutral"} leftArm={now > T6.olaf && now < T6.swiss ? 70 : 18} rightArm={18} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.swiss + 0.5, T6.report - 0.1, "LAUSANNE, SWITZERLAND", C_KEY], [T6.report, DB.from - 0.4, "A STARTLING CASE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B · CLINIC
const TP: Fr = { x: 366, y: 286, w: 520, h: 366 };
const TC: Fr = { x: 84, y: 628, w: 564, h: 218 };
const cliNeon = [phNeon("cli-brain", TP, NEO.pink), bNeon("cli-card", TC, NEO.cyan), frNeon("cli-flow", FLOW_R, NEO.gold)];
export const TPJ_RING = { x: TP.x - TP.w / 2 + 0.652 * TP.w, y: TP.y - TP.h / 2 + 0.58 * TP.h, r: 40 };
const CL_OUT: CamKey = [DC.from, 1.8, TPJ_RING.x + 80, TPJ_RING.y];
const ClinicB: React.FC<Now> = ({ now }) => {
  const chip = (x: number, t: number, label: string, ch: React.ReactNode) => { const k = ease(now, t - 0.1, t + 0.1); return <g key={label} transform={`translate(${x} ${TC.y + lerp(109, 76, k)})`}><circle r={48} fill={k > 0.5 ? "#fff2a8" : "#eef0f6"} />{k > 0.5 ? ch : <T x={0} y={18} t="?" size={52} c="#b9c0d2" />}<T x={0} y={106} t={label} size={36} c={PAL.navy} o={k} /></g>; };
  const zap = vis(now, T6.cur - 0.1, DC.from - 0.5, 0.2);
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, CL_OUT)} worldW={1920} shot="hl-clinic">
        <Room w={1920} wall="#d9ecff" floor="#c9d8b8" />
        <NeonGroup props={cliNeon} />
        <Framed item={ARCHIVE.tpj} {...TP} p={1} t={0} meet label="THE HUMAN BRAIN" />
        <P>
          {now > T6.spot && now < DC.from && <circle cx={TPJ_RING.x} cy={TPJ_RING.y} r={52 + 7 * Math.sin(now * 7)} fill="none" stroke="#ffffff" strokeWidth={9} opacity={vis(now, T6.spot - 0.1, DC.from - 0.5, 0.3)} />}
          <Card b={TC} />{chip(180, T6.touch, "TOUCH", <><path d="M -20 30 L -20 -10 Q -20 -16 -15 -16 Q -10 -16 -10 -10 L -10 -22 Q -10 -28 -5 -28 Q 0 -28 0 -22 L 0 -24 Q 0 -30 5 -30 Q 10 -30 10 -24 L 10 -16 Q 10 -21 15 -21 Q 20 -21 20 -15 L 20 8 L 28 0 Q 34 -4 36 2 L 20 30 Z M -10 -10 L -10 2 M 0 -22 L 0 2 M 10 -16 L 10 2" fill="#ffd9c2" strokeWidth={3} /></>)}{chip(366, T6.bal, "BALANCE", <><path d="M 0 -30 L 0 26 M -30 -16 L 30 -16 M -18 28 L 18 28" strokeWidth={6} /><path d="M -42 6 Q -30 20 -18 6 Z M 18 6 Q 30 20 42 6 Z" fill="#8fd0f5" /></>)}{chip(552, T6.space, "SPACE", <><path d="M -28 0 L 28 0 M 0 -28 L 0 28" strokeWidth={6} /><path d="M -34 0 L -22 -9 L -22 9 Z M 34 0 L 22 -9 L 22 9 Z M 0 -34 L -9 -22 L 9 -22 Z M 0 34 L -9 22 L 9 22 Z" fill="#5fc980" /></>)}
        </P>
        <Doctor x={836} y={FEET} scale={CAST_S} facing={1} expression="neutral" leftArm={14} rightArm={14} />
        <Armchair x={1146} c="#7fb7e8" c2="#aed3f3" />
        <Patient x={1146} y={FEET} scale={CAST_S} sitting facing={1} expression={zap > 0.5 ? "shock" : "neutral"} />
        <Icon x={1146} y={272} p={zap}><circle r={62} fill="#ffffff" /><g transform={`scale(${0.9 + 0.08 * Math.sin(now * 14)})`}><Bolt /></g></Icon>
        <Fl now={now} n={50} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.map + 0.4, T6.cur - 0.2, "CHECKED FOR EPILEPSY"], [T6.cur, T6.left - 0.2, "A TINY CURRENT", C_KEY], [T6.left, T6.tpj - 0.2, "LEFT SIDE OF HER BRAIN"], [T6.tpj, T6.body - 0.3, "TEMPOROPARIETAL JUNCTION", C_KEY], [T6.body, DC.from - 0.4, "WHERE YOUR BODY ENDS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · WARD, the switch
const SW: Fr = { x: 84, y: 92, w: 400, h: 400 };
const warNeon = [bNeon("war-board", SW, NEO.pink), frNeon("war-flow", FLOW_R, NEO.cyan)];
const WA_OUT: CamKey = [DD.from, 1.5, mid(SW).x + 240, mid(SW).y + 60];
const SIT_Y = FEET + 70 * CAST_S;
const WardC: React.FC<Now> = ({ now }) => {
  const c = mid(SW);
  // again and again: the switch flips and the shadow comes and goes with it
  const flips = now > T6.back - 0.1 && now < DD.from - 0.7 ? (Math.sin((now - T6.back) * 4.2 + 2.2) > -0.25 ? 1 : 0) : 1;
  const on = now < T6.on + 0.5 ? 0 : flips;
  const o = now < T6.shadow - 0.1 ? 0 : now < T6.back - 0.1 ? ease(now, T6.shadow - 0.1, T6.shadow + 0.5) : flips;
  const up = now > T6.sat - 0.1, sh2 = now > T6.sat2 - 0.1;
  const px = 960, reading = now > T6.read - 0.1 && now < T6.back - 0.1;
  const h = handOf(px, 1, 58, CAST_S, true, SIT_Y);
  const arms = ease(now, T6.wrap - 0.1, T6.wrap + 0.4) * (1 - ease(now, T6.read - 0.3, T6.read)), grab = reading ? ease(now, T6.away - 0.9, T6.away - 0.2) : 0;
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, WA_OUT)} worldW={1920} shot="hl-ward">
        <Room w={1920} wall="#fff0b8" floor="#a9d8c6" />
        <NeonGroup props={warNeon} />
        <P>
          <Card b={SW} /><T x={c.x} y={156} t="CURRENT" size={50} c={PAL.navy} />
          <rect x={c.x - 70} y={190} width={140} height={196} rx={24} fill="#eef0f6" /><rect x={c.x - 46} y={on ? 206 : 290} width={92} height={80} rx={16} fill={on ? "#5fc980" : "#c0c7d4"} />
          <T x={c.x} y={456} t={on ? "ON" : "OFF"} size={64} c={on ? "#1f7a4d" : "#8a93ab"} />
        </P>
        <Bed x={px} narrow c="#7f9bb8" />
        {!sh2 && o > 0.01 && <Lying x={px - 20} floor={BED_TOP - 92}>{(p) => <Shade x={p.x} y={p.y} scale={p.scale} o={0.75 * o} />}</Lying>}
        {!up && <Lying x={px - 20} floor={BED_TOP}>{(p) => <Patient {...p} leftArm={6} rightArm={6} facing={1} expression={now > T6.shadow ? "shock" : "neutral"} />}</Lying>}
        <defs><clipPath id="hl-ward-sit"><rect x={-100} y={-200} width={2100} height={BED_TOP + 200} /></clipPath></defs>
        {sh2 && o > 0.01 && <g clipPath="url(#hl-ward-sit)"><Shade x={px - 128} y={FEET} scale={CAST_S} sitting o={0.85 * o} /></g>}
        {reading && <P><g transform={`translate(${h.x + 36} ${h.y - 40}) rotate(8)`}><rect x={-50} y={-66} width={100} height={128} rx={10} fill="#ffffff" />{[-40, -16, 8].map((y) => <path key={y} d={`M -30 ${y} L 32 ${y}`} strokeWidth={5} stroke="#8a93ab" />)}</g></P>}
        {up && <Patient x={px} y={FEET} scale={CAST_S} sitting facing={1} expression="shock" rightArm={reading ? 58 : 12} leftArm={12} />}
        {up && arms > 0.01 && <P><path d={`M ${px - 118} 584 Q ${px - 30} 640 ${lerp(px - 80, px + 44, arms)} ${lerp(612, 592, arms)}`} fill="none" stroke="#4b3f86" strokeWidth={26} opacity={0.9 * o} /><path d={`M ${px - 118} 640 Q ${px - 30} 676 ${lerp(px - 80, px + 40, arms)} ${lerp(660, 640, arms)}`} fill="none" stroke="#4b3f86" strokeWidth={26} opacity={0.9 * o} /></P>}
        {reading && <P>{grab > 0.01 && <path d={`M ${px - 118} 610 Q ${px + 10} 590 ${lerp(px - 20, h.x - 6, grab)} ${lerp(600, h.y - 76, grab)}`} fill="none" stroke="#4b3f86" strokeWidth={28} opacity={0.9} />}</P>}
        <Fl now={now} n={36} f={FLOW_R} />
        <HostR now={now} x={HOST_X} wow={now > T6.shadow} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.shadow, T6.behind - 0.1, "A SILENT SHADOW", C_WARN], [T6.behind, T6.sat - 0.2, "RIGHT BEHIND HER", C_WARN], [T6.sat, T6.sat2 - 0.1, "SHE SITS UP"], [T6.sat2, T6.wrap - 0.1, "THE SHADOW SITS UP TOO", C_WARN], [T6.wrap, T6.read - 0.2, "IT HOLDS HER", C_WARN], [T6.away - 0.3, T6.back - 0.2, "IT WANTS THE CARD", C_WARN], [T6.back, DD.from - 0.4, "SAME SPOT, SAME GHOST", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · ROBOT LAB, 2014
const RB: Fr = { x: 84, y: 92, w: 420, h: 308 };
const CK = { x: 1150, y: 218, r: 86 };
const robNeon = [bNeon("rob-board", RB, NEO.gold), circleProp("rob-clock", CK.x, CK.y, CK.r + 18, NEO.pink), frNeon("rob-flow", FLOW_R, NEO.cyan)];
const RB_OUT: CamKey = [DE.from, 1.7, CK.x, CK.y + 100];
const pulse = (t: number) => Math.max(0, Math.sin(t * 3.6)) ** 3;
const RobotD: React.FC<Now> = ({ now }) => {
  const c = mid(RB);
  const p1 = page(now, DD.from - 1, T6.blind - 0.1), p2 = page(now, T6.blind - 0.1, T6.two - 0.1), p3 = page(now, T6.two - 0.1);
  const kc = ease(now, T6.curbio - 0.5, T6.curbio - 0.1);
  const run = now > T6.lever - 0.1, late = now > T6.but ? 0.5 * ease(now, T6.half - 0.3, T6.half + 0.2) : 0;
  const mv = run ? pulse(now) : 0, pk = now > T6.arm ? pulse(now - late) : 0;
  const trace = (y: number, d: number, col: string) => { const x0 = 220, x1 = 480, n = 90; return <path d={Array.from({ length: n + 1 }, (_, i) => `${i ? "L" : "M"} ${(lerp(x0, x1, i / n)).toFixed(1)} ${(y - 48 * pulse(now - 3 * (1 - i / n) - d)).toFixed(1)}`).join(" ")} fill="none" stroke={col} strokeWidth={8} />; };
  const ghost = ease(now, T6.sev - 0.1, T6.invis + 0.3);
  const spooked = now > T6.sev;
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, RB_OUT)} worldW={1920} shot="hl-robots">
        <Room w={1920} wall="#c9f3ee" floor="#b9c7ea" />
        <NeonGroup props={robNeon} />
        <P>
          <Card b={RB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={304} t="?" size={170} c="#8fd8cd" o={1 - ease(now, T6.y2014 - 0.3, T6.y2014 - 0.1)} /><T x={c.x} y={lerp(296, 172, kc)} t="2014" size={lerp(140, 80, kc)} c={PAL.navy} o={ease(now, T6.y2014 - 0.1, T6.y2014 + 0.1)} /><g opacity={ease(now, T6.curbio - 0.1, T6.curbio + 0.2)}><T x={c.x} y={240} t="CURRENT BIOLOGY" size={42} c="#5a4fcf" /></g><g opacity={ease(now, T6.surg - 0.1, T6.surg + 0.2)}><T x={c.x} y={310} t="NO SURGERY" size={50} c="#1f7a4d" /><T x={c.x} y={364} t="NEEDED" size={50} c="#1f7a4d" /></g></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={150} y={176} t="HAND" size={38} c={PAL.navy} /><T x={150} y={262} t="POKE" size={38} c={PAL.navy} />{run ? trace(180, 0, "#4d92f0") : <path d="M 220 180 L 480 180" stroke="#c9d1e0" strokeWidth={8} />}{now > T6.arm ? trace(266, late, "#ff7f50") : <path d="M 220 266 L 480 266" stroke="#c9d1e0" strokeWidth={8} />}<path d="M 112 292 L 476 292" stroke="#c9d1e0" strokeWidth={4} /><T x={c.x} y={372} t="?" size={72} c="#8fd8cd" o={now < T6.self - 0.1 || (now > T6.but && now < T6.half) ? 1 : 0} />{now > T6.self - 0.1 && now < T6.but && <T x={c.x} y={368} t="= ME" size={64} c="#1f7a4d" o={ease(now, T6.self - 0.1, T6.self + 0.2)} />}{now > T6.half && <T x={c.x} y={364} t={now > T6.fail ? "= NOT ME" : "HALF A SECOND LATE"} size={now > T6.fail ? 60 : 38} c="#d8342c" />}</g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c.x} y={222} t="2" size={130} c="#d8342c" /><T x={c.x} y={290} t="VOLUNTEERS" size={46} c={PAL.navy} /><T x={c.x} y={360} t="ASKED TO STOP" size={48} c="#d8342c" o={ease(now, T6.stop - 0.1, T6.stop + 0.1)} /></g>}
          <rect x={CK.x - 16} y={CK.y - 112} width={32} height={30} rx={6} fill="#c0c7d4" /><circle cx={CK.x} cy={CK.y} r={CK.r} fill="#ffffff" />{now > T6.half - 0.1 ? <><path d={`M ${CK.x} ${CK.y} L ${CK.x} ${CK.y - 62} A 62 62 0 0 1 ${CK.x} ${CK.y + 62} Z`} fill="#ffb0a5" stroke="none" /><T x={CK.x} y={CK.y + 17} t="0.5 s" size={48} c={PAL.navy} /></> : <T x={CK.x} y={CK.y + 17} t="0.0 s" size={48} c="#8a93ab" />}
        </P>
        {ghost > 0.01 && <Shade x={LAB.ghost - 6} y={FEET} scale={CAST_S} o={0.8 * ghost} />}
        <Robots poke={pk} swing={7 * mv} />
        <Toon x={LAB.man} y={FEET} scale={CAST_S} body="hoodie" color="#5fb58a" trousers="#4a4e69" hair="curlybob" hairColor="#5b2f1a" headShape="round" blinkOffset={31} facing={1} expression={spooked ? "shock" : now > T6.self && now < T6.but ? "happy" : "neutral"} rightArm={62 + 7 * mv} leftArm={10} />
        <Wear x={LAB.man} y={FEET} kind="blindfold" />
        <Bubble x={1168} y={388} t="Please stop!" p={box(now, T6.two + 0.7, DE.from - 0.3)} tx={950} ty={362} size={32} />
        <Fl now={now} n={now < T6.arm - 0.1 ? 37 : 38} f={FLOW_R} p={picPop(now, T6.arm - 0.1)} />
        <HostR now={now} x={HOST_X} wow={spooked} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.eight + 0.1, T6.y2014 - 0.2, "EIGHT YEARS LATER"], [T6.blind, T6.lever - 0.2, "BLINDFOLDED"], [T6.lever, T6.arm - 0.1, "THE HAND MOVES A LEVER"], [T6.arm, T6.sync - 0.4, "A ROBOT POKES THE BACK", C_KEY], [T6.sync, T6.but - 0.2, "IN EXACT SYNC", C_GOOD], [T6.half, T6.fail - 0.3, "HALF-SECOND DELAY", C_WARN], [T6.invis - 0.1, T6.two - 0.2, "SOMEBODY IS THERE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== E · THE BODY MAP
const BM: Fr = { x: 84, y: 92, w: 400, h: 500 };
const mapNeon = [bNeon("map-board", BM, NEO.purple), frNeon("map-flow", FLOW_R, NEO.gold)];
export const MAP_KEYS: readonly CamKey[] = [[DE.to, 1.0, 960, 540], [MAP_OUT.from - 0.6, 1.0, 960, 540], [MAP_OUT.from, 1.4, mid(BM).x + 300, mid(BM).y + 60]];
export const MAP_GATE: Fr = mid(BM);
const Figure: React.FC<{ readonly c: string; readonly fill: string }> = ({ c, fill }) => <g stroke={c} fill={fill} strokeWidth={7}><circle cy={-104} r={36} /><path d="M -34 -58 Q 0 -72 34 -58 L 58 30 L 40 38 L 26 -14 L 26 120 L 4 120 L 0 40 L -4 120 L -26 120 L -26 -14 L -40 38 L -58 30 Z" /></g>;
export const BodyMapE: React.FC<Now> = ({ now }) => {
  const c = mid(BM), k = ease(now, T6.out - 0.1, T6.out + 0.7), g = ease(now, T6.copy - 0.1, T6.copy + 0.9), map = ease(now, T6.bmap - 0.1, T6.bmap + 0.3);
  const ex = 960;
  return (
    <>
      <SafeShot now={now} keys={MAP_KEYS} worldW={1920} shot="hl-bodymap">
        <Room w={1920} wall="#dcd6ff" floor="#f0b9a0" />
        <NeonGroup props={mapNeon} />
        <P>
          <path d={`M 190 610 L 164 ${FEET - 4} M 378 610 L 404 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" /><Card b={BM} />
          <g opacity={1 - map}><T x={c.x} y={176} t="A SPIRIT" size={56} c={PAL.navy} o={ease(now, T6.spirit - 0.1, T6.spirit + 0.1)} /><T x={c.x} y={440} t="?" size={230} c="#c5b8f5" /></g>
          <g opacity={map}><T x={c.x} y={164} t="BODY MAP" size={56} c={PAL.navy} />{k > 0.01 && <g transform={`translate(${c.x - 66 * k} 362) scale(1.2)`} opacity={k}><Figure c="#6a4fc0" fill="#d9ccff" /></g>}<g transform={`translate(${c.x + 38 * k} 362) scale(1.2)`}><Figure c={PAL.ink} fill="#ffffff" /></g><T x={c.x} y={562} t="OUT OF SYNC" size={50} c="#d8342c" o={k} /></g>
        </P>
        {g > 0.01 && <g opacity={0.45 * g}><Ethan x={lerp(ex, ex - 268, g)} y={FEET} scale={CAST_S} facing={1} expression="neutral" leftArm={12} rightArm={12} /></g>}
        <Ethan x={ex} y={FEET} scale={CAST_S} facing={1} expression={now > T6.copy ? "shock" : "neutral"} leftArm={12} rightArm={12} />
        <Fl now={now} n={now < T6.copy - 0.1 ? 35 : 39} f={FLOW_R} p={picPop(now, T6.copy - 0.1)} />
        <Brain x={1290} y={FEET} scale={0.95} mood={now > T6.out ? "worried" : "neutral"} leftArm={16} rightArm={16} />
        <HostR now={now} x={HOST_X} wow={now > T6.copy} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T6.so + 0.2, T6.spirit - 0.1, "LEVEL 5, EXPLAINED", C_KEY], [T6.spirit, T6.looks - 0.1, "MAYBE NOT A SPIRIT"], [T6.copy, MAP_OUT.from - 0.4, "A PHANTOM COPY OF YOU", C_WARN]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT6_SCENES = [
  crossScene("hl-dive-fourth", DA.from, DA.to, { outer: RidgeH, inner: LausanneA, portal: gateCircle(FOURTH_KEYS, DA.from, 1920, FOURTH_GATE.x, FOURTH_GATE.y, FOURTH_GATE.r), flash: null }),
  mkScene("hl-lausanne", DA.to, DB.from, LausanneA),
  crossScene("hl-dive-epfl", DB.from, DB.to, { outer: LausanneA, inner: ClinicB, portal: gr([LA_OUT], DB.from, EP), flash: null }),
  mkScene("hl-clinic", DB.to, DC.from, ClinicB),
  crossScene("hl-dive-tpj", DC.from, DC.to, { outer: ClinicB, inner: WardC, portal: gateCircle([CL_OUT], DC.from, 1920, TPJ_RING.x, TPJ_RING.y, TPJ_RING.r), flash: null }),
  mkScene("hl-ward", DC.to, DD.from, WardC),
  crossScene("hl-dive-switch", DD.from, DD.to, { outer: WardC, inner: RobotD, portal: gr([WA_OUT], DD.from, mid(SW), 18), flash: null }),
  mkScene("hl-robots", DD.to, DE.from, RobotD),
  crossScene("hl-dive-clock", DE.from, DE.to, { outer: RobotD, inner: BodyMapE, portal: gateCircle([RB_OUT], DE.from, 1920, CK.x, CK.y, CK.r), flash: null }),
  mkScene("hl-bodymap", DE.to, MAP_OUT.from, BodyMapE),
];

export const ACT6_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.7), cue(T6.myst, "pop-small"), cue(T6.y2006, "pop", 0.55), cue(T6.olaf - 0.1, "camera-shutter", 0.35), cue(T6.swiss - 0.1, "camera-shutter", 0.35), cue(T6.laus, "pop-small"), cue(T6.report, "marker", 0.45), cue(T6.nature, "ding", 0.4), cue(DB.from, "whoosh", 0.7),
  cue(T6.map + 0.4, "pop-small"), cue(T6.epi, "click"), cue(T6.cur - 0.1, "neuron-zap", 0.4), cue(T6.spot, "pop"), cue(T6.left, "pop-small"), cue(T6.tpj, "ding", 0.4), cue(T6.touch, "pop"), cue(T6.bal, "pop"), cue(T6.space, "pop"), cue(T6.body, "marker", 0.45), cue(DC.from, "whoosh", 0.7),
  cue(T6.on + 0.5, "click"), cue(T6.shadow - 0.1, "whoosh-soft"), cue(T6.behind, "pop-small"), cue(T6.sat, "swipe", 0.4), cue(T6.sat2, "whoosh-soft"), cue(T6.wrap, "pop"), cue(T6.read, "pop-small"), cue(T6.away - 0.5, "swipe", 0.4), cue(T6.back, "click"), cue(T6.again, "click"), cue(DD.from, "whoosh", 0.7),
  cue(T6.eight + 0.1, "pop-small"), cue(T6.y2014, "pop"), cue(T6.curbio, "marker", 0.45), cue(T6.surg, "ding", 0.4), cue(T6.blind, "swipe", 0.4), cue(T6.lever, "click"), cue(T6.arm, "camera-shutter", 0.35), cue(T6.poke, "pop-small"), cue(T6.sync, "ding", 0.4), cue(T6.self, "pop"), cue(T6.half, "clock-tick", 0.5), cue(T6.fail, "notification", 0.45), cue(T6.sev, "whoosh-soft"), cue(T6.invis, "pop"), cue(T6.two, "swipe", 0.4), cue(T6.stop - 0.1, "pop"), cue(DE.from, "whoosh", 0.7),
  cue(T6.so + 0.2, "pop-small"), cue(T6.spirit, "click"), cue(T6.bmap, "pop"), cue(T6.out, "whoosh-soft", 0.7), cue(T6.copy, "camera-shutter", 0.35),
];
