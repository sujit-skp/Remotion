// Story 18.3 · ACT 2 = PART 2, LEVEL ONE: faces in static ("Level One is so common…" → "…just a little too high.")
//  A  FACE STREET — car, outlet, cloud all look back (Flow s10, s11, s12) → DIVE into the cloud →
//  B  MARS — Viking 1 (1976 photo), aliens, the sharper photo → through the sharper photo →
//  C  FACE LAB — rock / toast / outlet, MEG scanner photo, fusiform cortex at about 165 ms (Flow s13) → through the board →
//  D  JUNGLE — a missed face costs a life, a false one costs nothing (Flow s14) → DIVE into the eye in the leaves →
//  E  FACE LAB — the sensitivity dial, a little too high (Flow s10). Part 3 opens with the dive through the dial.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CLIMB_GATE, CLIMB_KEYS, CLIMB_OUT, ClimbG } from "./act1";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Room, box, frNeon, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Gent, Hadjikhani, Hunter, Lady, NameTag, PAL } from "./lib/cast";
import { T } from "./lib/common";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp } from "./lib/neon";
import { MARS, Mars, STREET, Street, handOf } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, Ring, bNeon, gr, hold, mid, page } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = CLIMB_OUT.from; // look every phrase up from here on
const a2 = (p: string, k = S) => at(p, k);
const e2 = (p: string, k = S) => endOf(p, k);
export const T2 = {
  one: a2("Level One is"), common: a2("so common"), faces: a2("faces in static"), pareid: a2("pareidolia"), know: a2("You know the feeling"),
  car: a2("front bumper"), scowl: a2("angry scowl"), outlet: a2("electrical outlet"), shocked: a2("shocked face"), cloud: a2("passing cloud"), back: a2("profile staring"), backEnd: e2("profile staring back"),
  y1976: a2("In 1976"), snap: a2("snapped a photograph"), cyd: a2("Cydonia"), sun: a2("angle of the sun"), formed: a2("shadows formed"), face: a2("carved human face"), decades: a2("For decades"), alien: a2("ancient alien"), sharper: a2("higher resolution"), ordinary: a2("an ordinary eroded"), hillEnd: e2("eroded Martian hill"),
  why: a2("Why does the human brain jump"), rocks: a2("faces in rocks"), toast: a2("toast and power"), power: a2("power outlets"), y2009: a2("In 2009"), nou: a2("Nouchine"), neuro: a2("NeuroReport"), meg: a2("magnetoencephalography"), watch: a2("to watch what happens"),
  found: a2("They found that"), fusi: a2("fusiform cortex"), ms: a2("one hundred sixty five"), same: a2("at nearly the same"), real: a2("real human face"), realEnd: e2("for a real human face"),
  popular: a2("One popular explanation"), anc: a2("For our ancestors"), miss: a2("missing a real face"), pred: a2("a predator or"), fatal: a2("could be fatal"), leaves: a2("harmless arrangement"), cost: a2("cost you almost"), wired: a2("So your brain seems"), missesEnd: e2("over fatal misses"),
  det: a2("pattern detector"), dial: a2("sensitivity dial"), high: a2("too high"), highEnd: e2("too high"),
};
/** Part 3 opens with the dive through the dial. */
export const DIAL_OUT = { from: T2.highEnd + 0.05, to: T2.highEnd + 0.95 };
export const ACT2_END = DIAL_OUT.from;
const DA = CLIMB_OUT, DB = D(T2.backEnd), DC = D(T2.hillEnd), DD = D(T2.realEnd), DE = D(T2.missesEnd);

// ================================================================== A · FACE STREET
const CLOUD = { x: 830, y: 205, r: 120 };
const ST_OUT: CamKey = [DB.from, 1.5, CLOUD.x, 380];
const Outlet: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-70} y={-82} width={140} height={164} rx={20} fill="#fffaf0" /><circle r={56} fill="#ffffff" strokeWidth={3} /><rect x={-28} y={-26} width={13} height={34} rx={3} fill={PAL.ink} /><rect x={15} y={-26} width={13} height={34} rx={3} fill={PAL.ink} /><ellipse cy={30} rx={11} ry={13} fill={PAL.ink} /></g>
);
const StreetA: React.FC<Now> = ({ now }) => {
  const n = now < T2.outlet - 0.1 ? 10 : now < T2.cloud - 0.1 ? 11 : 12;
  const t = n === 10 ? T2.car - 0.1 : n === 11 ? T2.outlet - 0.1 : T2.cloud - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, ST_OUT)} worldW={1920} shot="hl-street">
        <Street now={now} pic={n} picP={now < T2.car - 0.1 ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, t))} />
        <Ethan x={STREET.ethan} y={FEET + 30} scale={CAST_S} facing={now > T2.cloud ? -1 : 1} expression={now > T2.scowl ? "shock" : "happy"} leftArm={now > T2.car - 0.3 && now < T2.outlet ? 62 : 14} rightArm={14} />
        <P><rect x={538} y={470} width={16} height={FEET - 484} fill="#8a93ab" /><g transform={`translate(546 420) scale(${0.72 + 0.16 * vis(now, T2.outlet - 0.05, T2.cloud - 0.3, 0.3)})`}><Outlet /></g></P>
        <Ring now={now} r={{ x: 584, y: 500, w: 412, h: 372 }} p={box(now, T2.scowl, T2.outlet - 0.3)} />
        <Ring now={now} r={{ x: 640, y: 74, w: 360, h: 222 }} p={box(now, T2.back, DB.from - 0.55)} />
        <HostR now={now} x={STREET.host} y={FEET + 30} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.common, T2.pareid - 0.15, "LEVEL 1: FACES IN STATIC", C_KEY], [T2.pareid, T2.car - 0.2, "PAREIDOLIA", C_KEY], [T2.scowl, T2.outlet - 0.2, "ANGRY CAR", C_WARN], [T2.shocked, T2.cloud - 0.2, "SHOCKED OUTLET", C_KEY], [T2.back, DB.from - 0.5, "STARING CLOUD", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · MARS
const MA_OUT: CamKey = [DC.from, 1.4, MARS.b.x - 200, MARS.b.y + 90];
const MarsB: React.FC<Now> = ({ now }) => {
  const shot = clamp01(1 - Math.abs(now - T2.snap - 0.15) / 0.35);
  const face = ease(now, T2.formed - 0.1, T2.formed + 0.7) * (1 - ease(now, T2.ordinary - 0.2, T2.ordinary + 0.6));
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, MA_OUT)} worldW={1920} shot="hl-mars">
        <Mars now={now} first={pop(now, T2.snap + 0.25)} later={pop(now, T2.sharper - 0.1)} face={face} beam={shot} />
        <Icon x={672} y={520} p={box(now, T2.sun - 0.1, T2.decades - 0.2)}><circle r={40} fill="#ffd23f" />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M 54 0 L 72 0" transform={`rotate(${i * 45 + now * 14})`} stroke="#e08a1e" strokeWidth={8} />)}</Icon>
        <Ring now={now} r={{ x: 366, y: 172, w: 78, h: 80 }} p={box(now, T2.formed, T2.decades - 0.2)} />
        <Gent x={235} y={FEET + 50} scale={1.05} facing={1} expression={now > T2.ordinary ? "neutral" : now > T2.formed ? "shock" : "happy"} rightArm={14} leftArm={14} />
        <Lady x={455} y={FEET + 50} scale={1.05} facing={1} expression={now > T2.ordinary ? "neutral" : now > T2.formed ? "shock" : "happy"} rightArm={now > T2.alien && now < T2.sharper ? 96 : 14} leftArm={14} />
        <Bubble x={880} y={430} t="Ancient aliens!" p={box(now, T2.alien, T2.sharper - 0.3)} tx={530} ty={560} size={42} />
        <HostR now={now} x={MARS.host} y={FEET + 60} wow={now > T2.formed && now < T2.sharper} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.y1976 + 0.1, T2.snap, "MARS, 1976", C_KEY], [T2.cyd, T2.sun - 0.5, "CYDONIA REGION"], [T2.sun, T2.formed - 0.05, "LOW SUN, BLURRY CAMERA", C_KEY], [T2.face, T2.decades - 0.1, "A GIANT FACE?", C_WARN], [T2.sharper + 0.1, T2.ordinary - 0.1, "NEW ANGLE, SHARPER PHOTO", C_KEY], [T2.ordinary, DC.from - 0.45, "JUST A HILL", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C + E · FACE LAB
const FL = { board: { x: 84, y: 92, w: 700, h: 500 } as Fr, sci: 970, brain: 1290, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1720 } as const;
const flNeon = [bNeon("lab1-board", FL.board, NEO.pink), frNeon("lab1-flow", FL.flow, NEO.gold)];
const FL_OUT: CamKey = [DD.from, 1.3, mid(FL.board).x + 130, mid(FL.board).y + 60];
const DL = { x: 434, y: 372, r: 158 } as const;
export const DIAL_KEYS: readonly CamKey[] = [[DE.to, 1.0, 960, 540], [DIAL_OUT.from - 0.6, 1.0, 960, 540], [DIAL_OUT.from, 1.4, DL.x + 200, DL.y + 60]];
export const DIAL_GATE = { x: DL.x, y: DL.y, r: DL.r };
const LabSet: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => (
  <>
    <Room w={1920} wall="#ffe0ea" floor="#c7a4e0" />
    <NeonGroup props={flNeon} />
    <P><path d={`M 230 610 L 200 ${FEET - 4} M 640 610 L 670 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" /><Card b={FL.board} />{children}</P>
  </>
);
/** one row of the timing chart: a flat line that spikes at 165 ms */
const Wave: React.FC<{ readonly y: number; readonly k: number; readonly c: string; readonly t: string }> = ({ y, k, c, t }) => {
  const x0 = 380, x1 = 744, xp = 380 + 364 * 0.55, n = 60;
  const pts = Array.from({ length: n + 1 }, (_, i) => { const x = lerp(x0, x1, i / n); return `${x} ${y - 62 * Math.exp(-(((x - xp) / 26) ** 2))}`; }).slice(0, Math.max(2, Math.round((n + 1) * k)));
  return <><T x={236} y={y + 2} t={t} size={34} c={PAL.navy} /><path d={`M ${pts.join(" L ")}`} fill="none" strokeWidth={13} /><path d={`M ${pts.join(" L ")}`} fill="none" stroke={c} strokeWidth={8} /></>;
};
const LabC: React.FC<Now> = ({ now }) => {
  const c = mid(FL.board);
  const p1 = page(now, DC.from - 1, T2.y2009 - 0.1), p2 = page(now, T2.y2009 - 0.1, T2.found - 0.1), p3 = page(now, T2.found - 0.1);
  const glow = ease(now, T2.fusi - 0.1, T2.fusi + 0.4);
  const sayN = box(now, T2.nou - 0.1, T2.found - 0.2);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DD.from, FL_OUT)} worldW={1920} shot="hl-facelab">
        <LabSet>
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={176} t="WHY SO FAST?" size={58} c={PAL.navy} /><T x={c.x} y={430} t="?" size={200} c="#ffb3c8" o={1 - ease(now, T2.rocks - 0.3, T2.rocks - 0.1)} /><g transform={`translate(612 370) scale(${1.25 * Math.min(1.04, pop(now, T2.toast - 0.1))})`}><Outlet /></g></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={575} y={250} t="MEG" size={104} c={PAL.navy} o={ease(now, T2.y2009 - 0.2, T2.y2009 + 0.05)} /><T x={575} y={322} t="READS THE BRAIN'S" size={34} c="#6a5acd" o={ease(now, T2.meg, T2.meg + 0.3)} /><T x={575} y={366} t="MAGNETIC FIELDS" size={34} c="#6a5acd" o={ease(now, T2.meg, T2.meg + 0.3)} /><g opacity={ease(now, T2.neuro - 0.05, T2.neuro + 0.2)}><rect x={420} y={436} width={310} height={92} rx={14} fill="#fff2a8" /><T x={575} y={476} t="NEUROREPORT" size={36} c={PAL.navy} /><T x={575} y={514} t="2009" size={34} c={PAL.navy} /></g></g>}
          {p3 > 0.01 && (
            <g opacity={p3}>
              <g transform="translate(232 224)"><path d="M -92 14 Q -104 -44 -52 -68 Q -8 -100 44 -78 Q 98 -66 100 -10 Q 104 34 62 44 L 40 46 Q 34 70 8 66 L -2 48 Q -70 58 -92 14 Z" fill="#f4a3b8" /><path d="M -60 -30 Q -40 -48 -14 -34 M 8 -56 Q 34 -52 40 -30 M -40 8 Q -10 -8 18 10 M 52 -8 Q 72 -10 82 8" fill="none" strokeWidth={4} stroke="#c96a86" /><ellipse cx={26} cy={34} rx={40} ry={12} fill="#ffd23f" opacity={glow} transform={`scale(${1 + 0.03 * Math.sin(now * 8)})`} /></g>
              <g opacity={glow}><T x={560} y={196} t="FUSIFORM CORTEX" size={42} c={PAL.navy} /><T x={560} y={244} t="A KEY FACE AREA" size={34} c="#6a5acd" /></g>
              <path d="M 116 318 L 752 318" stroke="#c9d1e0" strokeWidth={4} />
              {now > T2.ms - 2.4 && <Wave y={424} k={ease(now, T2.ms - 2.4, T2.ms + 0.7)} c="#ff7f50" t="FACE-LIKE" />}
              {now > T2.real - 0.6 && <Wave y={516} k={ease(now, T2.real - 0.5, T2.real + 0.5)} c="#4d92f0" t="REAL FACE" />}
              <g opacity={ease(now, T2.ms, T2.ms + 0.3)}><path d="M 580 344 L 580 528" stroke={PAL.navy} strokeWidth={4} strokeDasharray="8 9" /><T x={580} y={568} t="ABOUT 165 MS" size={34} c={PAL.navy} /></g>
            </g>
          )}
        </LabSet>
        {p1 > 0.01 && <g opacity={p1}><Framed item={ARCHIVE.gozoRockFace} x={278} y={366} w={300} h={248} p={pop(now, T2.rocks - 0.1)} t={0} label="A REAL ROCK" /></g>}
        {p2 > 0.01 && <g opacity={p2}><Framed item={ARCHIVE.megScanner} x={236} y={326} w={228} h={344} p={pop(now, T2.y2009)} t={0} label="MEG SCANNER" /></g>}
        <Fl now={now} n={13} f={FL.flow} p={now < T2.toast ? 1 : 0.6 + 0.4 * Math.min(1, pop(now, T2.toast - 0.1))} />
        <Hadjikhani x={FL.sci} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={now > T2.nou && now < T2.realEnd ? 40 + 3 * Math.sin(now * 2) : 16} rightArm={14} />
        <NameTag x={FL.sci} y={142} name="N. HADJIKHANI" sub="NEUROSCIENTIST" p={sayN} />
        <Brain x={FL.brain} y={FEET} scale={1.1} mood={now > T2.ms ? "happy" : "neutral"} leftArm={24} rightArm={now > T2.ms ? 120 : 24} />
        <HostR now={now} x={FL.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.why + 0.2, T2.rocks - 0.1, "FACES EVERYWHERE", C_KEY, 1040], [T2.same, DD.from - 0.45, "ALMOST THE SAME", C_GOOD, 1040]]} /></Screen>
    </>
  );
};

// ================================================================== D · JUNGLE
const JG = { man: 300, bush: 880, flow: { x: 1590, y: 262, w: 480, h: 270 }, host: 1720, eye: { x: 812, y: 668, r: 40 } } as const;
const jgNeon = [frNeon("jungle-flow", JG.flow, NEO.gold), bNeon("jungle-card", { x: 560, y: 96, w: 350, h: 190 }, NEO.pink)];
const JG_OUT: CamKey = [DE.from, 1.8, JG.eye.x, JG.eye.y];
const JungleD: React.FC<Now> = ({ now }) => {
  const wild = ease(now, T2.pred - 0.1, T2.pred + 0.3) * (1 - ease(now, T2.leaves - 0.3, T2.leaves + 0.1));
  const sc = now > T2.miss && now < T2.leaves;
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, JG_OUT)} worldW={1920} shot="hl-jungle">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1300} fill="#d3f5c8" />
          <path d="M -100 620 Q 240 500 560 600 T 1240 560 T 2020 600 L 2020 1300 L -100 1300 Z" fill="#a4e0a0" />
          <rect x={-100} y={FEET - 10} width={2120} height={400} fill="#c8a06a" stroke={PAL.ink} strokeWidth={3} />
        </L>
        <P>
          {[42].map((x) => <g key={x}><path d={`M ${x - 32} ${FEET - 8} Q ${x - 14} 500 ${x - 30} -40 L ${x + 34} -40 Q ${x + 18} 500 ${x + 40} ${FEET - 8} Z`} fill="#a8713f" /></g>)}
        </P>
        <NeonGroup props={jgNeon} />
        <P>
          <Card b={{ x: 560, y: 96, w: 350, h: 190 }} /><T x={735} y={226} t="?" size={120} c="#b9c9b4" o={1 - ease(now, T2.miss - 0.3, T2.miss - 0.1)} /><T x={735} y={164} t="MISS A REAL FACE" size={36} c={PAL.navy} o={ease(now, T2.miss - 0.1, T2.miss + 0.2)} /><T x={735} y={246} t="FATAL" size={68} c="#d8342c" o={ease(now, T2.fatal, T2.fatal + 0.2)} />
          {now > T2.leaves - 0.2 && <g transform={`translate(1106 191) scale(${Math.min(1.04, pop(now, T2.leaves - 0.2))}) translate(-1106 -191)`}><Card b={{ x: 938, y: 96, w: 336, h: 190 }} /><T x={1106} y={164} t="FOOLED BY LEAVES" size={34} c={PAL.navy} /><T x={1106} y={240} t="ALMOST FREE" size={46} c="#1f7a4d" o={ease(now, T2.cost, T2.cost + 0.2)} /></g>}
          {/* the bush: gaps in the leaves that make a face */}
          <path d={`M 610 ${FEET - 4} Q 540 850 590 790 Q 530 720 610 670 Q 600 580 700 580 Q 740 500 840 526 Q 910 470 985 530 Q 1090 520 1120 610 Q 1210 650 1170 740 Q 1230 820 1150 ${FEET - 4} Z`} fill="#4fb56a" />
          {[[660, 640], [730, 760], [1040, 610], [1100, 800], [890, 570], [660, 850], [990, 850]].map(([x, y], i) => <path key={i} d={`M ${x - 26} ${y} Q ${x} ${y - 24} ${x + 26} ${y} Q ${x} ${y + 24} ${x - 26} ${y} Z`} fill="#7ed488" strokeWidth={2} />)}
          {[812, 948].map((x) => <g key={x}><ellipse cx={x} cy={668} rx={44} ry={32} fill="#1f5b3a" /><ellipse cx={x} cy={668} rx={34} ry={24} fill="#ffd23f" opacity={wild} stroke="none" /><ellipse cx={x} cy={668} rx={7} ry={21} fill={PAL.ink} opacity={wild} stroke="none" /></g>)}
          <path d="M 868 736 L 892 736 L 880 754 Z" fill="#1f5b3a" /><path d="M 790 790 Q 880 850 970 790 Q 880 812 790 790 Z" fill="#1f5b3a" />
        </P>
        <Fl now={now} n={14} f={JG.flow} />
        <Ancestor x={JG.man} now={now} scared={sc} />
        <HostR now={now} x={JG.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.popular + 0.1, T2.anc - 0.05, "ONE IDEA: EVOLUTION", C_KEY], [T2.pred, T2.fatal + 0.6, "PREDATOR? RIVAL?", C_WARN], [T2.leaves, T2.cost + 1.0, "JUST LEAVES", C_GOOD], [T2.wired + 0.2, DE.from - 0.5, "BETTER A FALSE ALARM", C_KEY]]} /></Screen>
    </>
  );
};
const Ancestor: React.FC<Now & { readonly x: number; readonly scared: boolean }> = ({ now, x, scared }) => {
  const h = handOf(x, 1, 52);
  return (
    <>
      <P><path d={`M ${h.x + 6} ${FEET - 6} L ${h.x + 6} 400`} strokeWidth={15} /><path d={`M ${h.x + 6} ${FEET - 6} L ${h.x + 6} 400`} strokeWidth={10} stroke="#a8713f" /><path d={`M ${h.x - 14} 402 L ${h.x + 6} 332 L ${h.x + 26} 402 Z`} fill="#8a93ab" /></P>
      <Hunter x={x} y={FEET} scale={CAST_S} facing={1} expression={scared ? "shock" : "neutral"} rightArm={52} leftArm={scared ? 27 + 3 * Math.sin(now * 9) : 14} />
    </>
  );
};

// ================================================================== E · FACE LAB, the dial
export const DialE: React.FC<Now> = ({ now }) => {
  const k = ease(now, T2.dial - 0.1, T2.high + 0.5);
  const a = lerp(-70, 62, k) + (k > 0.98 ? 3 * Math.sin(now * 20) : 0);
  const arc = (a0: number, a1: number, r: number) => { const q = (d: number) => `${DL.x + r * Math.sin((d * Math.PI) / 180)} ${DL.y - r * Math.cos((d * Math.PI) / 180)}`; return `M ${q(a0)} A ${r} ${r} 0 0 1 ${q(a1)}`; };
  return (
    <>
      <SafeShot now={now} keys={DIAL_KEYS} worldW={1920} shot="hl-dial">
        <LabSet>
          <T x={DL.x} y={172} t="FACE DETECTOR" size={56} c={PAL.navy} />
          <circle cx={DL.x} cy={DL.y} r={DL.r} fill="#eef2ff" />
          {[[-90, -34, "#8fd0f5"], [-30, 30, "#ffd23f"], [34, 90, "#ff6f61"]].map(([a0, a1, c]) => <path key={String(c)} d={arc(Number(a0), Number(a1), 122)} fill="none" stroke={String(c)} strokeWidth={34} strokeLinecap="butt" />)}
          <path d={`M ${DL.x} ${DL.y} L ${DL.x + 112 * Math.sin((a * Math.PI) / 180)} ${DL.y - 112 * Math.cos((a * Math.PI) / 180)}`} strokeWidth={14} /><circle cx={DL.x} cy={DL.y} r={20} fill={PAL.navy} />
          <T x={DL.x} y={DL.y + 90} t={k > 0.75 ? "TOO HIGH" : "SENSITIVITY"} size={k > 0.75 ? 46 : 34} c={k > 0.75 ? "#d8342c" : PAL.navy} />
        </LabSet>
        <Fl now={now} n={10} f={FL.flow} />
        <Ethan x={FL.sci} y={FEET} scale={CAST_S} facing={-1} expression={now > T2.dial ? "shock" : "neutral"} leftArm={now > T2.dial ? 60 : 14} rightArm={14} />
        <Brain x={FL.brain} y={FEET} scale={1.1} mood={now > T2.dial ? "happy" : "neutral"} leftArm={24} rightArm={now > T2.dial ? 120 : 24} />
        <HostR now={now} x={FL.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.det, T2.dial - 0.1, "PATTERN DETECTOR", C_KEY, 1040], [T2.high - 0.1, DIAL_OUT.from - 0.4, "A LITTLE TOO HIGH", C_WARN, 1040]]} /></Screen>
    </>
  );
};
export const DIAL_NEON = [circleProp("dial-ring", DL.x, DL.y, DL.r + 20, NEO.cyan)];

// ------------------------------------------------------------------ scene list
export const ACT2_SCENES = [
  crossScene("hl-dive-step1", DA.from, DA.to, { outer: ClimbG, inner: StreetA, portal: gr(CLIMB_KEYS, DA.from, CLIMB_GATE, 6), flash: null }),
  mkScene("hl-street", DA.to, DB.from, StreetA),
  crossScene("hl-dive-cloud", DB.from, DB.to, { outer: StreetA, inner: MarsB, portal: gateCircle([ST_OUT], DB.from, 1920, CLOUD.x, CLOUD.y, 82), flash: null }),
  mkScene("hl-mars", DB.to, DC.from, MarsB),
  crossScene("hl-dive-photo", DC.from, DC.to, { outer: MarsB, inner: LabC, portal: gr([MA_OUT], DC.from, MARS.b), flash: null }),
  mkScene("hl-facelab", DC.to, DD.from, LabC),
  crossScene("hl-dive-chart", DD.from, DD.to, { outer: LabC, inner: JungleD, portal: gr([FL_OUT], DD.from, mid(FL.board)), flash: null }),
  mkScene("hl-jungle", DD.to, DE.from, JungleD),
  crossScene("hl-dive-leaf-eye", DE.from, DE.to, { outer: JungleD, inner: DialE, portal: gateCircle([JG_OUT], DE.from, 1920, JG.eye.x, JG.eye.y, 30), flash: null }),
  mkScene("hl-dial", DE.to, DIAL_OUT.from, DialE),
];

export const ACT2_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.78), cue(T2.common, "pop-small"), cue(T2.faces, "ding", 0.45), cue(T2.pareid, "marker", 0.5), cue(T2.know, "pop-small"), cue(T2.car - 0.1, "camera-shutter", 0.4), cue(T2.scowl, "pop"), cue(T2.outlet - 0.05, "pop"), cue(T2.shocked, "neuron-zap", 0.4), cue(T2.cloud - 0.1, "camera-shutter", 0.4), cue(T2.back, "pop-small"), cue(DB.from, "whoosh", 0.78),
  cue(T2.y1976 + 0.1, "pop-small"), cue(T2.snap, "camera-shutter", 0.5), cue(T2.snap + 0.25, "pop"), cue(T2.cyd, "pop-small"), cue(T2.sun, "whoosh-soft"), cue(T2.formed, "sparkle-twinkle", 0.4), cue(T2.face, "pop"), cue(T2.alien, "pop"), cue(T2.sharper - 0.1, "camera-shutter", 0.5), cue(T2.ordinary, "ding", 0.45), cue(DC.from, "whoosh", 0.78),
  cue(T2.why + 0.2, "pop-small"), cue(T2.rocks - 0.1, "pop"), cue(T2.toast - 0.1, "pop"), cue(T2.power - 0.1, "pop"), cue(T2.y2009, "swipe", 0.6), cue(T2.nou - 0.1, "pop-small"), cue(T2.neuro, "marker", 0.5), cue(T2.meg, "ding", 0.4), cue(T2.watch, "pop-small"), cue(T2.found - 0.1, "swipe", 0.6), cue(T2.fusi, "sparkle-twinkle", 0.4), cue(T2.ms - 0.4, "neuron-zap", 0.45), cue(T2.same, "pop-small"), cue(T2.real - 0.5, "neuron-zap", 0.4), cue(DD.from, "whoosh", 0.78),
  cue(T2.popular + 0.1, "pop-small"), cue(T2.miss - 0.1, "pop"), cue(T2.pred, "notification", 0.45), cue(T2.fatal, "click"), cue(T2.leaves - 0.2, "pop"), cue(T2.cost, "ding", 0.45), cue(T2.wired + 0.2, "pop-small"), cue(DE.from, "whoosh", 0.78),
  cue(T2.det, "pop-small"), cue(T2.dial - 0.1, "whoosh-soft"), cue(T2.high, "notification", 0.45),
];
