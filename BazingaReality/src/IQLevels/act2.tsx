// Story 18.2 · ACT 2 = PART 2 ("In 1905…" → "…starting at an IQ of seventy.")
//  A  PARIS, 1905 — Binet, Simon, the test objects; not a podium, not a fixed essence → through the classroom still →
//  B  CLASS — one child in a row is struggling: find that child, then teach them → through the blackboard →
//  C  SNAPSHOT — present state only: a photo, not a crystal ball, not a stamp (Flow s7) → through the photo →
//  D  BELL — a century of refining, Wechsler, the curve centred on 100, 15 points a step (Flow s8) → through the chart →
//  E  SKILLS — the four things it does measure, and what they go along with → through the pattern card →
//  F  NOT — what it does not measure (Flow s9); 70 is not hollow, 160 is no guarantee → through the still →
//  G  CURVE — the hill with four doors (Flow s10). Part 3 opens with the dive through door 70.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ARCHIVE } from "./archive";
import { ACT1_END, HostR, Ring, STAGE_GATE, STAGE_KEYS, STAGE_OUT, Stage } from "./act1";
import { Framed, Pill, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Padlock, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Doctor, Ethan, O, PAL, Vol } from "./lib/cast";
import { Glow, Mug, NoSign, Sparkle, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { BenchW, CUBE, Curve, DOORS, PARIS, Paris, cx, cy, doorRect } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T2 = {
  binet: at("psychologist Alfred Binet"), simon: at("Théodore Simon created"), first: at("the first practical"), test: at("practical intelligence test"),
  rank: at("They were not trying"), worth: at("hierarchy of worth"), nor: at("nor were they"), essence: at("unchangeable essence"), soulEnd: endOf("essence of the soul"),
  gov: at("government commission simply"), identify: at("identify schoolchildren"), struggle: at("struggling in standard"), taught: at("so they could be taught"), special: at("special classes"), classEnd: endOf("special classes"),
  himself: at("Binet himself wrote"), present: at("present state"), snap: at("rough snapshot"), notPred: at("not a prediction"), notStamp: at("not a permanent stamp"), childEnd: endOf("on a child's value"),
  century: at("Over the next century"), refined: at("refined those tests"), modern: at("modern standardized scales"), wechsler: at("the Wechsler Adult"), plot: at("plotted along"), bell: at("bell curve centered"), hundred: at("average score of one hundred"), sd: at("a standard deviation of"), fifteen: at("fifteen points"), bellEnd: endOf("of fifteen points"),
  today: at("Today, we know"), real: at("a real, specific"), wm: at("working memory", 180), ps: at("processing speed"), vc: at("verbal comprehension"), pr: at("abstract pattern"), corr: at("They correlate"), school: at("academic performance"), hard: at("complex problem-solving"), hardEnd: endOf("complex problem-solving"),
  notM: at("What they do not measure"), equal: at("is equally important"), kind: at("kindness, moral"), moral: at("moral courage"), emo: at("emotional wisdom"), art: at("artistic soul"), street: at("practical street smarts"), human: at("or a person's worth"), seventy: at("A score of seventy"), hollow: at("a hollow life"), top: at("a score of one hundred sixty"), wise: at("a happy or wise"), wiseEnd: endOf("happy or wise one"),
  still: at("Still, because modern"), hidden: at("invisible cognitive"), d70: at("from seventy to one"), d100: at("one hundred", 225), d130: at("to one hundred thirty"), d160: at("extreme edge of"), texture: at("the texture of daily"), noScore: at("No score can tell"), tour: at("guided tour"), diag: at("not a diagnosis"), step: at("Let's step inside"), four: at("four worlds"), start: at("starting at an IQ"), end: endOf("an IQ of seventy", 243),
};
/** Part 3 opens with the dive through door 70. */
export const CURVE_OUT = { from: T2.end + 0.05, to: T2.end + 1.0 };
export const ACT2_END = CURVE_OUT.from;

const DA = { from: T2.soulEnd + 0.02, to: T2.soulEnd + 0.97 };
const DB = { from: T2.classEnd + 0.02, to: T2.classEnd + 0.97 };
const DC = { from: T2.childEnd + 0.05, to: T2.childEnd + 1.05 };
const DD = { from: T2.bellEnd + 0.05, to: T2.bellEnd + 1.0 };
const DE = { from: T2.hardEnd + 0.05, to: T2.hardEnd + 1.05 };
const DF = { from: T2.wiseEnd + 0.02, to: T2.wiseEnd + 0.97 };

const Face: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly sad?: boolean; readonly fill?: string }> = ({ x, y, r, sad, fill = "#ffffff" }) => (
  <g transform={`translate(${x} ${y})`} {...O} strokeWidth={2.8}><circle r={r} fill={fill} /><circle cx={-r * 0.34} cy={-r * 0.12} r={r * 0.1} fill={PAL.ink} /><circle cx={r * 0.34} cy={-r * 0.12} r={r * 0.1} fill={PAL.ink} /><path d={sad ? `M ${-r * 0.36} ${r * 0.5} Q 0 ${r * 0.18} ${r * 0.36} ${r * 0.5}` : `M ${-r * 0.36} ${r * 0.3} Q 0 ${r * 0.62} ${r * 0.36} ${r * 0.3}`} fill="none" /></g>
);
const HEART = "M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z";

// ================================================================== A · PARIS, 1905
const PARIS_KEYS: readonly CamKey[] = [[STAGE_OUT.to, 1.0, 960, 540], [DA.from - 0.75, 1.0, 960, 540], [DA.from, 1.35, 1300, 430]];
const ParisA: React.FC<Now> = ({ now }) => {
  const podium = pop(now, T2.rank + 0.3) * (1 - ease(now, T2.nor - 0.15, T2.nor + 0.15));
  const orb = pop(now, T2.nor + 0.35);
  return (
    <>
      <SafeShot now={now} keys={PARIS_KEYS} worldW={1920} shot="iq-paris">
        <Paris now={now} binet={box(now, T2.binet)} simon={box(now, T2.simon)} objects={now < T2.first ? 2 : Math.min(6, 3 + Math.floor((now - T2.first) / 0.3))} test={pop(now, T2.test)} />
        <Slot x={287} y={300} w={262} h={336} on={now < T2.binet} s={120} />
        <Slot x={700} y={300} w={262} h={336} on={now < T2.simon} s={120} />
        {podium > 0.01 && (
          <L kind="props">
            <g transform={`translate(330 ${FEET}) scale(${Math.min(1.04, podium)})`} {...O} strokeWidth={2.8}>
              {([[-190, 130, "2", "#8fd0ff"], [-63, 190, "1", "#ffd23f"], [64, 90, "3", "#ff9f7a"]] as const).map(([x, h, t, c]) => <g key={t}><rect x={x} y={-h} width={127} height={h} fill={c} /><T x={x + 63} y={-h + 66} t={t} size={54} c={PAL.navy} /><Face x={x + 63} y={-h - 40} r={36} sad={t === "3"} /></g>)}
            </g>
          </L>
        )}
        <NoSign x={330} y={760} r={128} p={box(now, T2.worth, T2.nor - 0.3)} />
        {orb > 0.01 && (
          <L kind="props">
            <g transform={`translate(330 ${FEET - 8}) scale(${Math.min(1.04, orb)})`} {...O} strokeWidth={2.8}>
              <rect x={-120} y={-34} width={240} height={34} rx={10} fill="#c98b5c" />
              <path d="M -96 -34 L -96 -170 Q -96 -276 0 -276 Q 96 -276 96 -170 L 96 -34 Z" fill="#e2f6ff" fillOpacity={0.75} />
              <path d={HEART} transform={`translate(0 -160) scale(${1 + 0.05 * Math.sin(now * 5)})`} fill="#ffd23f" />
              <path d="M -72 -80 L -72 -170 Q -70 -214 -44 -232" fill="none" stroke="#ffffff" strokeWidth={9} />
            </g>
          </L>
        )}
        <Padlock x={330} y={FEET - 58} p={box(now, T2.nor + 0.9)} />
        <NoSign x={330} y={FEET - 160} r={128} p={box(now, T2.essence + 0.2)} />
        <HostR now={now} x={760} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[STAGE_OUT.to - 0.2, T2.binet - 0.1, "PARIS, 1905", C_KEY], [T2.first, T2.rank - 0.1, "THE FIRST PRACTICAL TEST", C_GOOD], [T2.rank + 0.3, T2.nor - 0.1, "NOT A RANKING OF PEOPLE", C_WARN], [T2.nor + 0.35, DA.from - 0.55, "NOT A FIXED ESSENCE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== B · CLASS
const CL = { child: 470, s: 1.5, teacher: 1440, board: { x: 760, y: 104, w: 520, h: 330 }, photo: { x: 330, y: 226, w: 400, h: 236 } } as const;
const clNeon = [rectProp("class-board", CL.board.x - 18, CL.board.y - 18, CL.board.w + 36, CL.board.h + 36, 24, NEO.gold)];
const clGate: Fr = { x: CL.board.x + CL.board.w / 2, y: CL.board.y + CL.board.h / 2, w: CL.board.w, h: CL.board.h };
const CL_OUT: CamKey = [DB.from, 1.35, 1010, 400];
const ClassB: React.FC<Now> = ({ now }) => {
  const m = ease(now, T2.gov + 0.3, T2.identify + 0.5);
  const helped = now > T2.special;
  const y = 712;
  return (
    <>
      <SafeShot now={now} keys={[[DA.to, 1.0, 960, 540], [DB.from - 0.7, 1.0, 960, 540], CL_OUT]} worldW={1920} shot="iq-class">
        <Room w={1920} wall="#c8ecdd" floor="#e0b084" />
        <L kind="bg"><Glow x={620} y={500} r={620} o={0.7} c="#ffffff" /></L>
        <NeonGroup props={clNeon} />
        <Framed item={ARCHIVE.oldClassroom} {...CL.photo} p={1} t={0} label="AN OLD CLASSROOM" />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <rect x={CL.board.x} y={CL.board.y} width={CL.board.w} height={CL.board.h} rx={14} fill="#2f6b55" stroke="#c98b5c" strokeWidth={14} />
            <T x={1020} y={190} t="ONE CLASSROOM" size={46} c="#ffe9b0" />
            {[0, 1, 2, 3, 4].map((i) => <Face key={i} x={836 + i * 92} y={282} r={38} sad={i === 3 && !helped} fill={i === 3 ? (helped ? "#bff3cf" : now > T2.struggle ? "#ffc2b5" : "#ffffff") : "#ffffff"} />)}
            <g transform={`translate(${lerp(836, 1112, m)} ${282 + 4 * Math.sin(now * 4)}) rotate(45)`}><path d="M 38 42 L 78 96" strokeWidth={24} /><path d="M 38 42 L 78 96" stroke="#ffb52e" strokeWidth={17} /><circle r={54} fill="#d9f3ff" fillOpacity={0.22} strokeWidth={17} /><circle r={54} fill="none" stroke="#ffd23f" strokeWidth={11} /></g>
          </g>
        </L>
        <L kind="bg"><g {...O} strokeWidth={2.4}><rect x={CL.child - 68} y={FEET - 98 * CL.s - 108} width={18} height={98 * CL.s + 108} rx={6} fill="#a86f42" /><rect x={CL.child - 68} y={FEET - 98 * CL.s} width={124} height={17} rx={6} fill="#a86f42" /></g></L>
        <Vol n={1} x={CL.child} y={FEET} scale={CL.s} sitting facing={1} expression={helped ? "happy" : "worried"} rightArm={72 + 2 * Math.sin(now * 3)} leftArm={16} />
        <L kind="props">
          <g {...O} strokeWidth={2.8}>
            <path d={`M 590 ${y + 26} L 590 ${FEET - 4} M 838 ${y + 26} L 838 ${FEET - 4}`} strokeWidth={22} stroke="#8a5a35" /><rect x={560} y={y} width={310} height={28} rx={9} fill="#e0a468" />
            <path d={`M 700 ${y} L 716 ${y - 14} L 832 ${y - 14} L 840 ${y} Z`} fill="#ffffff" />
            {helped && <g transform={`translate(772 ${y - 14}) scale(${Math.min(1.05, pop(now, T2.special))})`}><rect x={-62} y={-28} width={124} height={28} rx={5} fill="#4d92f0" /><rect x={-54} y={-54} width={112} height={26} rx={5} fill="#ffb52e" /></g>}
          </g>
        </L>
        <Icon x={630} y={520} p={box(now, T2.struggle, T2.taught)}><T x={0} y={34} t="?" size={110} c="#d8342c" /></Icon>
        <Tick x={630} y={520} ok p={box(now, T2.special + 0.2)} s={1.3} />
        <Vol n={2} x={CL.teacher} y={FEET} scale={CAST_S} facing={-1} expression={helped ? "happy" : "neutral"} leftArm={14 + 26 * vis(now, T2.identify, T2.taught, 0.5) + 3 * Math.sin(now * 1.6)} rightArm={14} />
        <HostR now={now} x={1825} wow={now < T2.taught} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.gov, T2.struggle - 0.1, "WHO NEEDS EXTRA HELP?", C_KEY], [T2.taught, DB.from - 0.5, "SPECIAL CLASSES", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== C · SNAPSHOT
const SN = { child: 610, cam: 250, photo: { x: 1000, y: 640, w: 270, h: 300 }, flow: { x: 1500, y: 262, w: 500, h: 281 } } as const;
const snNeon = [frNeon("snap-flow", SN.flow, NEO.cyan)];
const snGate: Fr = { x: SN.photo.x, y: SN.photo.y - 20, w: 230, h: 210 };
const SN_OUT: CamKey = [DC.from, 1.7, 1000, 610];
const SnapC: React.FC<Now> = ({ now }) => {
  const flash = now > T2.snap ? 1 - ease(now, T2.snap, T2.snap + 0.4) : 0;
  const p = pop(now, T2.snap + 0.3);
  return (
    <>
      <SafeShot now={now} keys={[[DB.to, 1.0, 960, 540], [DC.from - 0.8, 1.0, 960, 540], SN_OUT]} worldW={1920} shot="iq-snap">
        <Room w={1920} wall="#ffd3e2" floor="#a9bdf0" />
        <L kind="bg"><rect x={400} y={96} width={420} height={FEET - 120} rx={10} fill="#8fd0ff" {...O} strokeWidth={2.8} /><rect x={380} y={80} width={460} height={26} rx={13} fill="#c98b5c" {...O} strokeWidth={2.6} /><Glow x={610} y={440} r={300} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={snNeon} />
        <Fl now={now} n={7} f={SN.flow} />
        <Vol n={1} x={SN.child} y={FEET} scale={1.65} facing={-1} expression="happy" rightArm={14 + 3 * Math.sin(now * 1.6)} leftArm={14 + 126 * vis(now, T2.present, T2.notPred, 0.4)} />
        <L kind="props">
          <g transform={`translate(${SN.cam} 0)`} {...O} strokeWidth={2.8}>
            <path d={`M 0 560 L -84 ${FEET - 6} M 0 560 L 84 ${FEET - 6} M 0 560 L 0 ${FEET - 6}`} strokeWidth={17} /><path d={`M 0 560 L -84 ${FEET - 6} M 0 560 L 84 ${FEET - 6} M 0 560 L 0 ${FEET - 6}`} stroke="#c98b5c" strokeWidth={11} />
            <rect x={-92} y={428} width={150} height={132} rx={14} fill="#4a5377" /><rect x={58} y={458} width={54} height={72} rx={8} fill="#8ea0bb" /><circle cx={-18} cy={494} r={30} fill="#8fd0ff" /><rect x={-60} y={392} width={84} height={36} rx={8} fill="#ffd23f" />
          </g>
          {flash > 0.01 && <g opacity={flash}><circle cx={SN.cam + 10} cy={400} r={150} fill="#ffffff" opacity={0.75} /><circle cx={SN.cam + 10} cy={400} r={70} fill="#fff6c9" /></g>}
          {p > 0.01 && (
            <g transform={`translate(${SN.photo.x} ${SN.photo.y}) rotate(${-5 * (1 - ease(now, T2.childEnd - 0.7, T2.childEnd))}) scale(${Math.min(1.05, p)})`} {...O} strokeWidth={2.8}>
              <rect x={-135} y={-150} width={270} height={300} rx={8} fill="#ffffff" />
              <rect x={-115} y={-125} width={230} height={210} fill="#8fd0ff" />
              <g opacity={ease(now, T2.snap + 0.6, T2.snap + 1.5)}><path d="M -76 85 Q -76 34 0 30 Q 76 34 76 85 Z" fill="#ffd23f" /><Face x={0} y={-30} r={52} /><path d="M -50 -44 L -40 -92 L -20 -72 L 0 -98 L 20 -72 L 40 -92 L 50 -44 Q 0 -80 -50 -44 Z" fill="#c98b3c" /></g>
              <T x={0} y={130} t="TODAY" size={38} c={PAL.navy} />
            </g>
          )}
        </L>
        <Icon x={1262} y={690} p={box(now, T2.notPred - 0.25)}><path d="M -56 82 L 56 82 L 38 52 L -38 52 Z" fill="#c98b5c" /><circle r={64} fill="#cdbcff" /><path d="M -34 -14 Q -24 -40 2 -44" fill="none" stroke="#ffffff" strokeWidth={9} /><T x={4} y={24} t="?" size={62} c={PAL.navy} /></Icon>
        <NoSign x={1262} y={690} r={92} p={box(now, T2.notPred + 0.25)} />
        <Icon x={1462} y={690} p={box(now, T2.notStamp - 0.1)}><rect x={-62} y={24} width={124} height={34} rx={6} fill="#c98b5c" /><path d="M -26 24 Q -8 -10 -20 -34 Q -24 -70 0 -72 Q 24 -70 20 -34 Q 8 -10 26 24 Z" fill="#ff7f6e" /><rect x={-54} y={58} width={108} height={14} rx={4} fill="#d8342c" /></Icon>
        <NoSign x={1462} y={690} r={92} p={box(now, T2.notStamp + 0.45)} />
        <HostR now={now} x={1765} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.present - 0.6, T2.snap - 0.1, "ONLY THE PRESENT STATE", C_KEY], [T2.snap, T2.notPred - 0.1, "A ROUGH SNAPSHOT", C_GOOD], [T2.notPred, T2.notStamp - 0.1, "NOT A PREDICTION", C_WARN], [T2.notStamp, DC.from - 0.65, "NOT A PERMANENT STAMP", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== D · BELL
const BE = { photo: { x: 230, y: 256, w: 262, h: 270 }, board: { x: 420, y: 92, w: 750, h: 520 }, doc: 1345, flow: { x: 1680, y: 256, w: 370, h: 208 } } as const;
const beNeon = [rectProp("bell-board", BE.board.x - 18, BE.board.y - 18, BE.board.w + 36, BE.board.h + 36, 28, NEO.blue), frNeon("bell-flow", BE.flow, NEO.orange)];
const beGate: Fr = { x: BE.board.x + BE.board.w / 2, y: BE.board.y + BE.board.h / 2, w: BE.board.w, h: BE.board.h };
const BE_OUT: CamKey = [DD.from, 1.25, 840, 430];
const bx = (iq: number) => 815 + (iq - 100) * 7.1;
const by = (iq: number) => 512 - 300 * Math.exp(-((iq - 100) ** 2) / 450);
const curveD = (a: number, b: number) => Array.from({ length: 61 }, (_, i) => { const q = a + ((b - a) * i) / 60; return `${i ? "L" : "M"} ${bx(q).toFixed(1)} ${by(q).toFixed(1)}`; }).join(" ");
const BELL = curveD(54, 146);
const BAND = `${curveD(85, 115)} L ${bx(115)} 512 L ${bx(85)} 512 Z`;
const BellD: React.FC<Now> = ({ now }) => {
  const old = 1 - ease(now, T2.plot - 0.3, T2.plot);
  const draw = ease(now, T2.plot, T2.bell + 0.3);
  const mean = ease(now, T2.hundred, T2.hundred + 0.4);
  const band = ease(now, T2.sd, T2.sd + 0.5);
  const wais = pop(now, T2.wechsler);
  return (
    <>
      <SafeShot now={now} keys={[[DC.to, 1.0, 960, 540], [DD.from - 0.75, 1.0, 960, 540], BE_OUT]} worldW={1920} shot="iq-bell">
        <Room w={1920} wall="#d3e3ff" floor="#ffc98f" />
        <NeonGroup props={beNeon} />
        <Fl now={now} n={8} f={BE.flow} />
        <Framed item={ARCHIVE.wechsler} {...BE.photo} p={wais} t={0} label="DAVID WECHSLER" />
        <Slot x={BE.photo.x} y={BE.photo.y} w={BE.photo.w} h={BE.photo.h} on={wais <= 0.01} s={110} />
        <BenchW x={230} w={290} y={740} />
        <L kind="props"><g transform="translate(230 740)" {...O} strokeWidth={2.8}><rect x={-96} y={-38} width={192} height={38} rx={6} fill="#5bb8f0" /><rect x={-84} y={-76} width={176} height={38} rx={6} fill="#ffd23f" /></g></L>
        {wais > 0.01 && <L kind="props"><g transform={`translate(230 ${740 - 120 * Math.max(0, 1 - wais)})`} opacity={Math.min(1, wais * 2)} {...O} strokeWidth={2.8}><rect x={-98} y={-142} width={190} height={66} rx={6} fill="#ff7f6e" /><T x={-3} y={-92} t="WAIS" size={48} c="#ffffff" /></g></L>}
        <L kind="props">
          <rect x={BE.board.x} y={BE.board.y} width={BE.board.w} height={BE.board.h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <g transform="translate(-20 0)">
          {old > 0.01 && (
            <g opacity={old} {...O} strokeWidth={2.8}>
              <g transform="translate(570 330)"><rect x={-58} y={-8} width={56} height={56} fill="#ff8a5c" /><rect x={-2} y={-8} width={56} height={56} fill="#5bb8f0" /><rect x={-30} y={-64} width={56} height={56} fill="#ffd23f" /></g>
              {[[655, 740, T2.century + 0.5], [890, 975, T2.refined + 0.6]].map(([a, b, t]) => { const k = ease(now, t, t + 0.5); return k > 0.05 ? <g key={a}><path d={`M ${a} 330 L ${lerp(a, b, k)} 330`} strokeWidth={15} stroke="#2ec48a" fill="none" /><path d={`M ${lerp(a, b, k) - 20} 304 L ${lerp(a, b, k) + 10} 330 L ${lerp(a, b, k) - 20} 356`} fill="none" stroke="#2ec48a" strokeWidth={13} /></g> : null; })}
              <g transform={`translate(815 324) scale(${Math.min(1.05, pop(now, T2.century + 0.9))})`}><rect x={-46} y={-62} width={92} height={124} rx={8} fill="#fff2cf" /><path d="M -26 -34 L 26 -34 M -26 -8 L 26 -8 M -26 18 L 10 18" stroke="#b08a4a" strokeWidth={8} /></g>
              <g transform={`translate(1065 324) scale(${Math.min(1.05, pop(now, T2.modern - 0.2))})`}><rect x={-60} y={-74} width={120} height={148} rx={10} fill="#4d92f0" /><rect x={-46} y={-60} width={92} height={120} rx={6} fill="#ffffff" />{[-34, 0, 34].map((d) => <g key={d}><path d={`M -34 ${d} l 9 10 l 16 -20`} fill="none" stroke="#2ec48a" strokeWidth={8} /><path d={`M 4 ${d} L 34 ${d}`} stroke="#8b93a7" strokeWidth={8} /></g>)}</g>
              <T x={570} y={470} t="1905" size={56} c={PAL.navy} /><T x={1065} y={470} t="TODAY" size={56} c={PAL.navy} o={ease(now, T2.modern - 0.2, T2.modern + 0.1)} />
              <T x={815} y={172} t="THE TESTS GROW UP" size={46} c={PAL.navy} />
            </g>
          )}
          {now > T2.plot - 0.05 && (
            <g opacity={ease(now, T2.plot - 0.05, T2.plot + 0.2)} {...O} strokeWidth={3}>
              <path d={BAND} fill="#bfe3ff" stroke="none" opacity={band} />
              <path d="M 480 512 L 1150 512" strokeWidth={5} />
              <path d={BELL} fill="none" stroke="#2f7fe0" strokeWidth={13} strokeDasharray={1010} strokeDashoffset={1010 * (1 - draw)} />
              {[70, 85, 100, 115, 130].map((q) => <g key={q}><path d={`M ${bx(q)} 504 L ${bx(q)} 522`} strokeWidth={5} /><T x={bx(q)} y={566} t={String(q)} size={q === 100 ? 46 : 38} c={q === 100 ? "#d8342c" : PAL.navy} /></g>)}
              {mean > 0.01 && <><path d={`M 815 512 L 815 ${lerp(512, 212, mean)}`} stroke="#d8342c" strokeWidth={8} strokeDasharray="16 13" /><g opacity={mean}><T x={815} y={172} t="AVERAGE = 100" size={48} c="#d8342c" /></g></>}
              {band > 0.01 && <g opacity={band}>{[-1, 1].map((d) => <g key={d}><path d={`M ${815 + d * 10} 432 L ${815 + d * 98} 432 M ${815 + d * 80} 416 L ${815 + d * 100} 432 L ${815 + d * 80} 448`} fill="none" strokeWidth={6} /><T x={815 + d * 54} y={408} t="15" size={44} c={PAL.navy} /></g>)}</g>}
            </g>
          )}
          </g>
        </L>
        <Doctor x={BE.doc} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={14 + 6 * vis(now, T2.plot, T2.fifteen, 0.5) + 3 * Math.sin(now * 1.5)} rightArm={14} />
        <HostR now={now} x={1740} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.refined, T2.wechsler - 0.1, "A CENTURY OF REFINING", undefined], [T2.wechsler, T2.plot - 0.1, "WECHSLER ADULT INTELLIGENCE SCALE", C_KEY], [T2.bell, T2.sd - 0.1, "THE BELL CURVE", C_GOOD], [T2.sd, DD.from - 0.55, "ONE STEP = 15 POINTS", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== E · SKILLS
const SK = { brain: 860, host: 1835, lx: 300, rx: 1420, y1: 230, y2: 590, w: 400, h: 296 } as const;
const SKILLS = [[SK.lx, SK.y1, "WORKING", "MEMORY", "#ffe3a8"], [SK.lx, SK.y2, "PROCESSING", "SPEED", "#ffd0c6"], [SK.rx, SK.y1, "VERBAL", "COMPREHENSION", "#c4f0d6"], [SK.rx, SK.y2, "PATTERN", "RECOGNITION", "#cfe0ff"]] as const;
const skT = [T2.wm, T2.ps, T2.vc, T2.pr] as const;
const skNeon = SKILLS.map(([x, y], i) => rectProp(`skill-${i}`, x - SK.w / 2 - 16, y - SK.h / 2 - 16, SK.w + 32, SK.h + 32, 28, [NEO.gold, NEO.pink, NEO.green, NEO.cyan][i]));
const skGate: Fr = { x: SK.rx, y: SK.y2, w: SK.w, h: SK.h };
const SK_OUT: CamKey = [DE.from, 1.4, 1300, 600];
const SkillIcon: React.FC<Now & { readonly n: number }> = ({ now, n }) => {
  if (n === 0) return <>{[-110, -37, 37, 110].map((x, i) => <rect key={x} x={x - 32} y={-34 - 7 * Math.abs(Math.sin(now * 2.4 + i * 0.8))} width={64} height={64} rx={9} fill={CUBE[i]} />)}<rect x={-160} y={34} width={320} height={15} rx={6} fill="#c98b5c" /></>;
  if (n === 1) return <><rect x={-11} y={-78} width={22} height={22} fill="#c0c7d4" /><circle r={56} fill="#ffffff" /><path d={`M 0 0 L ${40 * Math.sin(now * 5)} ${-40 * Math.cos(now * 5)}`} strokeWidth={9} stroke="#d8342c" /><circle r={7} fill={PAL.ink} />{[-22, 4, 30].map((d, i) => <path key={d} d={`M -86 ${d} L ${-126 - i * 12} ${d}`} strokeWidth={8} />)}</>;
  if (n === 2) return <><path d="M -112 -64 L 60 -64 Q 82 -64 82 -42 L 82 12 Q 82 34 60 34 L -40 34 L -74 64 L -70 34 L -112 34 Q -132 34 -132 12 L -132 -42 Q -132 -64 -112 -64 Z" fill="#ffffff" /><T x={-26} y={8} t="WORDS" size={44} c={PAL.navy} /><circle cx={122} cy={-8} r={30} fill="#ffd23f" /><path d="M 112 28 L 132 28" strokeWidth={8} /></>;
  return <><circle cx={-116} r={32} fill="#ff7f6e" /><rect x={-68} y={-32} width={64} height={64} fill="#ffd23f" /><circle cx={44} r={32} fill="#ff7f6e" /><rect x={92} y={-32} width={64} height={64} rx={8} fill="#ffffff" strokeDasharray="13 10" /><T x={124} y={18} t="?" size={48} c={PAL.navy} /></>;
};
const DOTS = [[-84, 48], [-60, 66], [-42, 8], [-18, 44], [2, -16], [24, 26], [44, -46], [64, 2], [88, -34]] as const;
const SkillsE: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[DD.to, 1.0, 960, 540], [DE.from - 0.8, 1.0, 960, 540], SK_OUT]} worldW={1920} shot="iq-skills">
      <Room w={1920} wall="#dccdff" floor="#8ad3c9" />
      <L kind="bg"><Glow x={SK.brain} y={620} r={560} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={skNeon} />
      {SKILLS.map(([x, y, a, b, c], i) => {
        const on = ease(now, skT[i] - 0.05, skT[i] + 0.25);
        const k = 1 + 0.05 * vis(now, skT[i], skT[i] + 0.9, 0.2);
        return (
          <L kind="props" key={a}>
            <g transform={`translate(${x} ${y}) scale(${k})`} {...O} strokeWidth={2.8}>
              <rect x={-SK.w / 2} y={-SK.h / 2} width={SK.w} height={SK.h} rx={20} fill={on > 0.5 ? c : "#ffffff"} />
              {on < 0.99 && <T x={0} y={50} t="?" size={140} c="#c9d0e0" o={1 - on} />}
              {on > 0.01 && <g opacity={on}><g transform="translate(0 -54)"><SkillIcon now={now} n={i} /></g><T x={0} y={74} t={a} size={40} c={PAL.navy} /><T x={0} y={120} t={b} size={40} c={PAL.navy} /></g>}
            </g>
          </L>
        );
      })}
      {([[708, "SCHOOL", T2.school, "#5bb8f0"], [1012, "PROBLEMS", T2.hard, "#ff9f45"]] as const).map(([x, t, a, c]) => {
        const p = box(now, T2.corr + (t === "SCHOOL" ? 0.1 : 0.35));
        return p > 0.01 ? (
          <L kind="props" key={t}>
            <g transform={`translate(${x} 262) scale(${Math.min(1.04, p)})`} {...O} strokeWidth={2.8}>
              <rect x={-138} y={-150} width={276} height={300} rx={18} fill="#ffffff" />
              <path d="M -104 -112 L -104 74 L 110 74" fill="none" strokeWidth={6} />
              {DOTS.map(([dx, dy], i) => { const q = pop(now, a - 0.3 + i * 0.07); return q > 0.01 ? <circle key={dx} cx={dx} cy={dy - 16} r={10 * Math.min(1.1, q)} fill={c} strokeWidth={2.2} /> : null; })}
              <path d="M -90 48 L 96 -64" stroke="#d8342c" strokeWidth={7} strokeDasharray={220} strokeDashoffset={220 * (1 - ease(now, a + 0.3, a + 0.8))} />
              <T x={0} y={124} t={t} size={40} c={PAL.navy} />
            </g>
          </L>
        ) : null;
      })}
      <Pill x={SK.brain} y={170} t="WHAT IQ MEASURES" size={48} p={box(now, T2.today + 0.4, T2.corr - 0.35)} fill={C_KEY} />
      <Brain x={SK.brain} y={FEET} scale={1.5} mood="happy" leftArm={now > T2.wm && now < T2.vc ? 118 + 6 * Math.sin(now * 5) : 24} rightArm={now > T2.vc && now < T2.corr ? 118 + 6 * Math.sin(now * 5) : 24} />
      <HostR now={now} x={SK.host} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T2.real, T2.wm - 0.1, "REAL, SPECIFIC SKILLS", C_GOOD, SK.brain], [T2.corr + 0.2, T2.hard - 0.1, "A MEANINGFUL LINK", C_KEY, SK.brain], [T2.hard, DE.from - 0.6, "NOT A PERFECT ONE", undefined, SK.brain]]} /></Screen>
  </>
);

// ================================================================== F · NOT MEASURED
const NM = { ethan: 225, flow: { x: 1490, y: 296, w: 600, h: 338 } } as const;
const TILES = [["KINDNESS", "", T2.kind, "#ffd0dc"], ["MORAL", "COURAGE", T2.moral, "#ffe3a8"], ["EMOTIONAL", "WISDOM", T2.emo, "#c8e6ff"], ["ARTISTIC", "SOUL", T2.art, "#e2d5ff"], ["STREET", "SMARTS", T2.street, "#c4f0d6"], ["HUMAN", "WORTH", T2.human, "#fff2a8"]] as const;
const nmNeon = [frNeon("not-flow", NM.flow, NEO.gold), rectProp("not-grid", 412, 74, 716, 502, 28, NEO.pink)];
const NM_OUT: CamKey = [DF.from, 1.3, 1380, 420];
const TileIcon: React.FC<{ readonly n: number }> = ({ n }) => {
  if (n === 0) return <path d={HEART} fill="#ff4d7a" />;
  if (n === 1) return <><path d="M 0 -50 L 42 -34 Q 44 24 0 50 Q -44 24 -42 -34 Z" fill="#ffb52e" /><path d="M -16 0 L -4 14 L 19 -14" fill="none" stroke="#ffffff" strokeWidth={9} /></>;
  if (n === 2) return <><circle r={42} fill="#ffffff" /><path d="M -22 -6 q 8 -10 16 0 M 6 -6 q 8 -10 16 0 M -16 14 Q 0 28 16 14" fill="none" strokeWidth={5} /></>;
  if (n === 3) return <><path d="M 2 -44 Q 52 -42 48 2 Q 44 22 22 14 Q 4 10 6 28 Q 6 46 -12 42 Q -52 32 -48 -8 Q -42 -44 2 -44 Z" fill="#fffaf0" />{([[-24, -14, "#ff4d5e"], [0, -26, "#ffd23f"], [25, -14, "#4d92f0"], [-24, 14, "#4fc07f"]] as const).map(([x, y, c]) => <circle key={c} cx={x} cy={y} r={8.5} fill={c} strokeWidth={2} />)}</>;
  if (n === 4) return <><circle r={44} fill="#ffffff" /><path d="M 0 -32 L 11 0 L 0 32 L -11 0 Z" fill="#d8342c" transform="rotate(28)" /><circle r={5} fill={PAL.ink} /></>;
  return <><circle cy={-22} r={23} fill="#ffffff" /><path d="M -40 46 Q -40 8 0 8 Q 40 8 40 46 Z" fill="#ff8a5c" /></>;
};
const NotF: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={[[DE.to, 1.0, 960, 540], [DF.from - 0.75, 1.0, 960, 540], NM_OUT]} worldW={1920} shot="iq-not">
      <Room w={1920} wall="#ffe0cf" floor="#9fd6b4" />
      <L kind="bg"><Glow x={NM.ethan} y={440} r={420} o={0.9} c="#ffffff" /></L>
      <NeonGroup props={nmNeon} />
      <Fl now={now} n={9} f={NM.flow} />
      <L kind="props">
        <rect x={430} y={92} width={680} height={466} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
        {TILES.map(([a, b, t, c], i) => {
          const on = ease(now, t - 0.05, t + 0.25);
          return (
            <g key={a} transform={`translate(${604 + (i % 2) * 332} ${174 + Math.floor(i / 2) * 151}) scale(${1 + 0.05 * vis(now, t, t + 0.8, 0.2)})`} {...O} strokeWidth={2.6}>
              <rect x={-156} y={-66} width={312} height={132} rx={16} fill={on > 0.5 ? c : "#f1f3f9"} />
              {on < 0.99 && <T x={0} y={28} t="?" size={80} c="#c9d0e0" o={1 - on} />}
              {on > 0.01 && <g opacity={on}><g transform="translate(-100 0)"><TileIcon n={i} /></g>{b ? <><T x={46} y={-6} t={a} size={33} c={PAL.navy} /><T x={46} y={34} t={b} size={33} c={PAL.navy} /></> : <T x={46} y={13} t={a} size={35} c={PAL.navy} />}</g>}
            </g>
          );
        })}
      </L>
      {([[590, "70", T2.seventy, T2.hollow, "NOT HOLLOW", "#ffcf85"], [976, "160", T2.top, T2.wise, "NO GUARANTEE", "#d3bcff"]] as const).map(([x, n, a, b, t, c]) => {
        const p = box(now, a);
        return p > 0.01 ? (
          <L kind="props" key={n}>
            <g transform={`translate(${x} 744) scale(${Math.min(1.04, p)})`} {...O} strokeWidth={2.8}>
              <rect x={-178} y={-122} width={356} height={244} rx={20} fill={c} />
              <T x={-78} y={12} t={n} size={92} c={PAL.navy} />
              <g transform={`translate(92 -28) scale(${n === "70" ? 1.15 + 0.07 * Math.sin(now * 6) : 1.15})`}>{n === "70" ? <path d={HEART} fill="#ff4d7a" /> : <><circle r={46} fill="#ffffff" /><T x={0} y={24} t="?" size={66} c="#d8342c" /></>}</g>
              <T x={0} y={92} t={t} size={40} c={PAL.navy} o={ease(now, b - 0.1, b + 0.2)} />
            </g>
          </L>
        ) : null;
      })}
      <Ethan x={NM.ethan} y={FEET} scale={CAST_S} facing={1} expression={now > T2.kind ? "happy" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.7)} rightArm={12 + 8 * vis(now, T2.equal, T2.seventy, 0.5)} />
      <HostR now={now} x={1745} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T2.notM + 0.2, T2.human - 0.1, "WHAT IQ DOES NOT MEASURE", C_WARN], [T2.human, T2.seventy - 0.1, "A PERSON'S WORTH", C_GOOD], [T2.seventy, T2.top - 0.1, "70 CAN BE A FULL LIFE", C_GOOD], [T2.top, DF.from - 0.6, "160 PROMISES NOTHING", C_WARN]]} /></Screen>
  </>
);

// ================================================================== G · CURVE: the hill with four doors
const door0 = doorRect(0);
export const CURVE_KEYS: readonly CamKey[] = [[DF.to, 1.0, 960, 540], [CURVE_OUT.from - 0.9, 1.0, 960, 540], [CURVE_OUT.from, 1.6, door0.x + door0.w / 2, door0.y + door0.h / 2]];
const FLOW10 = { x: 1430, y: 250, w: 480, h: 270 } as const;
const PN = { x: 1430, y: 262 } as const;
const doorT = [T2.d70, T2.d100, T2.d130, T2.d160] as const;
export const CurveG: React.FC<Now> = ({ now }) => {
  const pic = pop(now, T2.step + 0.2);
  const card = pop(now, T2.texture - 0.5) * (1 - ease(now, T2.step - 0.2, T2.step + 0.1));
  const pg = (a: number, b: number) => vis(now, a + 0.08, b - 0.16, 0.2);
  return (
    <>
      <SafeShot now={now} keys={CURVE_KEYS} worldW={1920} shot="iq-curve">
        <Curve now={now} sky={1 - ease(now, T2.texture - 0.9, T2.texture - 0.5)} />
        {[[322, "form"], [482, "clock"], [640, "sign"]].map(([x, k], i) => (
          <Icon key={k} x={Number(x)} y={376} p={box(now, T2.hidden - 0.3 + i * 0.3, T2.d70 - 0.3)} s={1.25}>
            <g strokeDasharray="13 9" stroke="#4a6fae" strokeWidth={5}>
              {k === "form" && <><rect x={-38} y={-50} width={76} height={100} rx={7} fill="#ffffff" fillOpacity={0.7} /><path d="M -20 -24 L 20 -24 M -20 0 L 20 0 M -20 24 L 8 24" /></>}
              {k === "clock" && <><circle r={48} fill="#ffffff" fillOpacity={0.7} /><path d="M 0 -28 L 0 0 L 22 12" fill="none" /></>}
              {k === "sign" && <><path d="M 0 -52 L 50 0 L 0 52 L -50 0 Z" fill="#ffffff" fillOpacity={0.7} /><path d="M -18 0 L 18 0 M 6 -12 L 18 0 L 6 12" fill="none" /></>}
            </g>
          </Icon>
        ))}
        {DOORS.map((d, i) => { const r = doorRect(i); return <Ring key={d.iq} now={now} r={{ x: r.x - 6, y: r.y - 6, w: r.w + 12, h: r.h + 24 }} p={Math.max(vis(now, doorT[i], doorT[i] + 1.0, 0.2), i === 0 ? vis(now, T2.start, 1e9, 0.3) : 0)} />; })}
        {DOORS.map((d, i) => <Sparkle key={d.iq} x={cx(d.iq) + 92} y={cy(d.iq) - 250} r={30} p={box(now, T2.four + i * 0.14, CURVE_OUT.from - 0.8)} c="#fff6a8" />)}
        {card > 0.01 && (
          <L kind="props">
            <g transform={`translate(${PN.x} ${PN.y}) scale(${Math.min(1.03, card)})`} {...O} strokeWidth={2.8}>
              <rect x={-270} y={-160} width={540} height={320} rx={24} fill="#ffffff" />
              <g opacity={pg(T2.texture - 0.5, T2.noScore)}>
                <T x={0} y={-96} t="DAILY LIFE" size={48} c={PAL.navy} />
                <Mug x={-186} y={24} s={1.35} />
                <g transform="translate(-62 14)"><rect x={-36} y={-48} width={72} height={96} rx={7} fill="#eaf1ff" /><path d="M -20 -24 L 20 -24 M -20 -2 L 20 -2 M -20 20 L 6 20" strokeWidth={6} stroke="#4d92f0" /></g>
                <g transform="translate(66 14)"><circle r={46} fill="#ffe27a" /><path d="M 0 -26 L 0 0 L 20 11" fill="none" strokeWidth={7} /></g>
                <g transform="translate(190 12)"><Face x={-24} y={-6} r={32} /><Face x={24} y={14} r={32} fill="#ffd9c7" /></g>
                <path d={`M -224 108 ${Array.from({ length: 28 }, (_, i) => `Q ${-216 + i * 16} ${108 + (i % 2 ? 18 : -18) * Math.sin(now * 2 + i * 0.5)} ${-208 + i * 16} 108`).join(" ")}`} fill="none" stroke="#a06bf0" strokeWidth={8} />
              </g>
              <g opacity={pg(T2.noScore, T2.tour)}>
                <T x={-150} y={30} t="IQ" size={130} c="#ff4d7a" />
                <path d="M -42 -28 L 42 -28 M -42 14 L 42 14 M 26 -58 L -26 44" stroke="#d8342c" strokeWidth={15} fill="none" />
                <g transform={`translate(150 -8) scale(${1.5 + 0.08 * Math.sin(now * 5)})`}><path d={HEART} fill="#ff8a5c" /></g>
                <T x={0} y={122} t="HOW A LIFE FEELS" size={42} c={PAL.navy} />
              </g>
              <g opacity={pg(T2.tour, 1e9)}>
                <rect x={-220} y={-116} width={440} height={96} rx={16} fill={C_GOOD} /><T x={-34} y={-50} t="GUIDED TOUR" size={48} c={PAL.navy} /><g transform="translate(178 -68)"><circle r={27} fill={PAL.good} /><path d="M -12 1 L -3 11 L 14 -10" fill="none" stroke="#ffffff" strokeWidth={7} /></g>
                {now > T2.diag - 0.1 && <g><rect x={-220} y={20} width={440} height={96} rx={16} fill={C_WARN} /><T x={-34} y={86} t="DIAGNOSIS" size={48} c={PAL.navy} /><g transform="translate(178 68)"><circle r={27} fill={PAL.bad} /><path d="M -10 -10 L 10 10 M 10 -10 L -10 10" fill="none" stroke="#ffffff" strokeWidth={7} /></g></g>}
              </g>
            </g>
          </L>
        )}
        {pic > 0.01 && <Fl now={now} n={10} f={FLOW10} p={Math.min(1, pic)} />}
        <Ethan x={150} y={1010} scale={1.5} facing={1} expression={now > T2.step ? "happy" : now > T2.hidden && now < T2.d70 ? "worried" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.5)} rightArm={14 + 34 * vis(now, T2.step, CURVE_OUT.from - 0.5, 0.5)} />
        <HostR now={now} x={760} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T2.hidden - 0.2, T2.d70 - 0.1, "HIDDEN MENTAL DEMANDS", C_WARN], [T2.d70, T2.texture - 0.6, "FOUR POINTS ON THE CURVE", C_KEY], [T2.four, CURVE_OUT.from - 0.7, "FOUR WORLDS", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT2_SCENES = [
  crossScene("iq-dive-stage", ACT1_END, STAGE_OUT.to, { outer: Stage, inner: ParisA, portal: g(STAGE_KEYS, ACT1_END, STAGE_GATE), flash: null }),
  mkScene("iq-paris", STAGE_OUT.to, DA.from, ParisA),
  crossScene("iq-dive-class", DA.from, DA.to, { outer: ParisA, inner: ClassB, portal: g(PARIS_KEYS, DA.from, PARIS.flow), flash: null }),
  mkScene("iq-class", DA.to, DB.from, ClassB),
  crossScene("iq-dive-slate", DB.from, DB.to, { outer: ClassB, inner: SnapC, portal: g([CL_OUT], DB.from, clGate), flash: null }),
  mkScene("iq-snap", DB.to, DC.from, SnapC),
  crossScene("iq-dive-photo", DC.from, DC.to, { outer: SnapC, inner: BellD, portal: g([SN_OUT], DC.from, snGate), flash: null }),
  mkScene("iq-bell", DC.to, DD.from, BellD),
  crossScene("iq-dive-chart", DD.from, DD.to, { outer: BellD, inner: SkillsE, portal: g([BE_OUT], DD.from, beGate), flash: null }),
  mkScene("iq-skills", DD.to, DE.from, SkillsE),
  crossScene("iq-dive-card", DE.from, DE.to, { outer: SkillsE, inner: NotF, portal: g([SK_OUT], DE.from, skGate), flash: null }),
  mkScene("iq-not", DE.to, DF.from, NotF),
  crossScene("iq-dive-rain", DF.from, DF.to, { outer: NotF, inner: CurveG, portal: g([NM_OUT], DF.from, NM.flow), flash: null }),
  mkScene("iq-curve", DF.to, CURVE_OUT.from, CurveG),
];

export const ACT2_SFX: SfxCue[] = [
  cue(ACT1_END, "whoosh"), cue(T2.binet, "camera-shutter", 0.45), cue(T2.simon, "camera-shutter", 0.4), ...[0, 1, 2, 3].map((i) => cue(T2.first + i * 0.3, i % 2 ? "click" : "pop-small")), cue(T2.test, "pop"),
  cue(T2.rank + 0.3, "pop"), cue(T2.worth, "marker", 0.5), cue(T2.nor + 0.35, "sparkle-twinkle", 0.4), cue(T2.nor + 0.9, "click"), cue(T2.essence + 0.2, "marker", 0.5), cue(DA.from, "whoosh"),
  cue(T2.gov, "pop-small"), cue(T2.identify + 0.3, "ding", 0.4), cue(T2.struggle, "pop"), cue(T2.taught, "swipe", 0.5), cue(T2.special, "ding", 0.45), cue(DB.from, "whoosh"),
  cue(T2.himself + 1.6, "pop-small"), cue(T2.present - 0.6, "pop-small"), cue(T2.snap, "camera-shutter", 0.6), cue(T2.snap + 0.9, "sparkle-twinkle", 0.35), cue(T2.notPred, "pop"), cue(T2.notStamp - 0.1, "pop"), cue(T2.notStamp + 0.45, "marker", 0.5), cue(DC.from, "whoosh"),
  cue(T2.century + 0.5, "swipe", 0.5), cue(T2.refined + 0.6, "swipe", 0.5), cue(T2.modern - 0.2, "pop-small"), cue(T2.wechsler, "camera-shutter", 0.45), cue(T2.plot, "marker", 0.5), cue(T2.bell, "pop-small"), cue(T2.hundred, "ding", 0.45), cue(T2.sd, "pop"), cue(T2.fifteen, "click"), cue(DD.from, "whoosh"),
  cue(T2.today + 0.4, "pop"), cue(T2.real, "pop-small"), ...skT.map((t) => cue(t, "pop")), cue(T2.corr + 0.1, "swipe", 0.5), cue(T2.school, "clink", 0.35), cue(T2.hard, "clink", 0.35), cue(DE.from, "whoosh"),
  cue(T2.notM + 0.2, "pop-small"), cue(T2.kind, "heartbeat", 0.45), ...TILES.slice(1).map(([, , t], i) => cue(t, i % 2 ? "pop-small" : "pop")), cue(T2.seventy, "pop"), cue(T2.hollow, "heartbeat", 0.45), cue(T2.top, "pop-small"), cue(T2.wise, "click"), cue(DF.from, "whoosh"),
  ...[0, 1, 2].map((i) => cue(T2.hidden - 0.3 + i * 0.3, "click")), ...doorT.map((t) => cue(t, "ding", 0.4)), cue(T2.texture - 0.5, "swipe", 0.5), cue(T2.noScore, "pop-small"), cue(T2.tour, "pop"), cue(T2.diag, "marker", 0.5), cue(T2.step + 0.2, "camera-shutter", 0.45), cue(T2.four, "sparkle-twinkle", 0.4), cue(T2.start, "pop-small"),
];

/** used by Part 3's opening dive */
export const CURVE_GATE = { x: door0.x + door0.w / 2, y: door0.y + door0.h / 2, w: door0.w, h: door0.h } as const satisfies Fr;
