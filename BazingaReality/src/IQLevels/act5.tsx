// Story 18.2 · ACT 5 = PART 5 ("In fact, one of the quiet advantages…" → "…patterns tend to jump out faster.") — the end of IQ 100, the climb to 130.
//  A  PARK — social fluency: two minds at the same pace (Flow s25) → through the board →
//  B  COUCH — "custom-built for my brain?" / "Pretty much." (Flow s26) → through the still →
//  C  BLIND SPOT — easy for me = easy for everyone? (Flow s27) → through the board →
//  D  HILL — thirty more points: two steps above the average, 2 in 100 → through door 130 →
//  E  RAVEN — no words, no trivia, no school facts: one square missing (Flow s28 + Raven's photo) → through the matrix →
//  F  PATTERN ROOM — the hidden architecture, a longer bench (Flow s29). Part 6 opens with the dive into the still.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { CR, CRY_KEYS, CRY_OUT, CrystalW } from "./act4";
import { ARCHIVE } from "./archive";
import { Framed, Pill, Screen } from "./lib/actui";
import { C_GOOD, C_KEY, C_WARN, Bubble, Caps, FEET, Fl, Fr, Icon, Now, Room, Tick, box, frNeon, frRect, vis } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, Nora, O, PAL, Vol } from "./lib/cast";
import { Glow, NoSign, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { CUBE, Cube, Curve, PAT, PatternRoom, cx, cy, doorRect } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 515;
export const T5 = {
  fact: at("In fact", A), fluency: at("social fluency", A), flow: at("Conversation tends", A), similar: at("a similar mental", A), sprint: at("constantly sprinting", A), brakes: at("constantly hitting", A), waitEnd: endOf("the brakes to wait", A), hundred: at("At one hundred", A), neigh: at("your neighborhood", A), work: at("your workplace", A), family: at("and your family", A), speed: at("roughly your speed", A), speak: at("You speak the same", A), dialectEnd: endOf("same cognitive dialect", A),
  leans: at("Ethan leans back", A), so: at("So being average", A), brainEnd: endOf("built for my brain", A), thumb: at("tiny thumbs up", A), pretty: at("Pretty much", A), ui: at("Every user interface", A), sitcom: at("sitcom joke", A), ikea: at("and IKEA manual", A), aimed: at("aimed directly", A), enjoy: at("Enjoy the VIP", A), vipEnd: endOf("the VIP treatment", A),
  yet: at("Yet even here", A), blind: at("a hidden blind spot", A), because: at("Because the world", A), assume: at("it is very easy to assume", A), universal: at("is universal", A), ifEasy: at("that if something is easy", A), easyAll: at("it must be easy", A), ifImp: at("and if something feels", A), impAll: at("it must be impossible", A), breaks: at("That assumption breaks", A), climb: at("we climb another", A), to130: at("to an IQ of one hundred thirty", A), to130End: endOf("to an IQ of one hundred thirty", A),
  sits: at("sits two standard", 590), above: at("above the mean", 590), top: at("the top two percent", 590), popEnd: endOf("of the population", 595),
  underst: at("To understand how", 595), tests: at("best known tests", 595), raven: at("Ravens Progressive", 595), words: at("There are no words", 600), trivia: at("no trivia", 600), school: at("no school facts", 600), grid: at("just a grid", 600), missing: at("with one square", 600), deduce: at("and you have to deduce", 600), rotate: at("the shapes rotate", 600), merge: at("merge", 615), transf: at("and transform", 615), colsEnd: endOf("rows and columns", 615),
  at130: at("At an IQ of one hundred thirty", 620), objects: at("individual objects", 620), quick: at("It is quick to see", 620), hidden: at("the hidden architecture", 620), archEnd: endOf("architecture connecting them", 620), wm: at("Working memory tends", 625), more: at("hold more variables", 625), jump: at("jump out faster", 625), fasterEnd: endOf("jump out faster", 625),
};
/** Part 6 opens with the dive into the still of the pattern room. */
export const PAT_OUT = { from: T5.fasterEnd + 0.03, to: T5.fasterEnd + 0.71 };
export const ACT5_END = PAT_OUT.from;

const DA = { from: T5.dialectEnd + 0.03, to: T5.dialectEnd + 0.75 };
const DB = { from: T5.vipEnd + 0.02, to: T5.vipEnd + 0.62 };
const DC = { from: T5.to130End - 1.62, to: T5.to130End - 0.92 };
const DD = { from: T5.popEnd + 0.02, to: T5.popEnd + 0.66 };
const DE = { from: T5.colsEnd + 0.02, to: T5.colsEnd + 0.72 };

const W2 = 2.8;
const P: React.FC<{ readonly children: React.ReactNode; readonly w?: number }> = ({ children, w = W2 }) => <L kind="props"><g {...O} strokeWidth={w}>{children}</g></L>;
const HEART = "M 0 48 C -84 -4 -40 -64 0 -24 C 40 -64 84 -4 0 48 Z";
const Home: React.FC = () => <><path d="M -58 -2 L 0 -54 L 58 -2 Z" fill="#ff7f6e" /><rect x={-42} y={-2} width={84} height={52} fill="#ffffff" /><rect x={-13} y={12} width={26} height={38} fill="#c98b5c" /></>;
const Work: React.FC = () => <><rect x={-44} y={-52} width={88} height={104} rx={6} fill="#8fb9f0" />{[-28, 0, 28].map((x) => [-32, -6].map((y) => <rect key={`${x}${y}`} x={x - 9} y={y - 9} width={18} height={18} fill="#ffffff" strokeWidth={2} />))}<rect x={-12} y={18} width={24} height={34} fill="#ffd23f" /></>;

// ================================================================== A · PARK: two minds at one pace
const PK = { ethan: 225, nora: 1140, board: { x: 412, y: 96, w: 560, h: 470 }, flow: { x: 1565, y: 262, w: 480, h: 270 } } as const;
const pkNeon = [rectProp("pk-board", PK.board.x - 18, PK.board.y - 18, PK.board.w + 36, PK.board.h + 36, 26, NEO.gold), frNeon("pk-flow", PK.flow, NEO.green)];
const pkGate: Fr = { x: PK.board.x + PK.board.w / 2, y: PK.board.y + PK.board.h / 2, w: PK.board.w, h: PK.board.h };
const PK_OUT: CamKey = [DA.from, 1.35, pkGate.x, pkGate.y];
const Tree: React.FC<{ readonly x: number; readonly s: number }> = ({ x, s }) => <g transform={`translate(${x} ${FEET - 6}) scale(${s})`} {...O} strokeWidth={2.4}><path d="M -16 0 L -12 -190 L 12 -190 L 16 0 Z" fill="#b07a4a" /><path d="M 0 -430 C 90 -430 130 -350 104 -300 C 150 -240 100 -160 40 -168 C 10 -150 -30 -150 -48 -168 C -110 -160 -150 -240 -104 -300 C -130 -350 -90 -430 0 -430 Z" fill="#8fd694" /></g>;
const ParkA: React.FC<Now> = ({ now }) => {
  const c0 = pkGate.x;
  const run = 1 - ease(now, T5.hundred - 0.35, T5.hundred - 0.1);
  const lanes = ease(now, T5.flow - 0.15, T5.flow + 0.1) * run;
  const first = 1 - ease(now, T5.flow - 0.25, T5.flow - 0.05);
  const tiles = ease(now, T5.hundred - 0.1, T5.hundred + 0.1) * (1 - ease(now, T5.speak - 0.25, T5.speak - 0.05));
  const dial = ease(now, T5.speak - 0.05, T5.speak + 0.15);
  // the two discs: side by side → one behind, running → one ahead, waiting
  const behind = vis(now, T5.sprint - 0.2, T5.brakes - 0.5, 0.45);
  const ahead = ease(now, T5.brakes - 0.4, T5.brakes + 0.2);
  const wob = 10 * Math.sin(now * 3);
  const you = c0 + 20 + wob - 120 * behind + 130 * ahead;
  const them = c0 + 20 + wob * (1 - ahead) + 120 * behind - 120 * ahead;
  const mode = now < T5.sprint - 0.2 ? ["SIMILAR PACE", PAL.good] : now < T5.brakes - 0.3 ? ["RUNNING TO KEEP UP", "#d8342c"] : ["BRAKING TO WAIT", "#d8342c"];
  return (
    <>
      <SafeShot now={now} keys={[[CRY_OUT.to, 1.0, 960, 540], [DA.from - 0.65, 1.0, 960, 540], PK_OUT]} worldW={1920} shot="iq-park">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1100} fill="#cdeeff" />
          <path d={`M -100 760 Q 260 640 640 740 Q 1060 650 1420 730 Q 1760 660 2020 740 L 2020 ${FEET} L -100 ${FEET} Z`} fill="#bfe8b4" />
          <rect x={-100} y={FEET - 14} width={2120} height={300} fill="#8fd18a" /><path d={`M -100 ${FEET - 14} L 2020 ${FEET - 14}`} stroke={PAL.ink} strokeWidth={2.2} />
          <rect x={-100} y={FEET + 26} width={2120} height={96} fill="#f3dcae" /><path d={`M -100 ${FEET + 26} L 2020 ${FEET + 26} M -100 ${FEET + 122} L 2020 ${FEET + 122}`} stroke={PAL.ink} strokeWidth={2} />
          <Tree x={690} s={0.62} /><Tree x={1430} s={0.86} />
        </L>
        <NeonGroup props={pkNeon} />
        <Fl now={now} n={25} f={PK.flow} />
        <P>
          <rect x={PK.board.x} y={PK.board.y} width={PK.board.w} height={PK.board.h} rx={20} fill="#ffffff" />
          {first > 0.01 && <g opacity={first}><T x={c0} y={186} t="A QUIET ADVANTAGE" size={46} c={PAL.navy} />
            {[-1, 1].map((d) => <g key={d} transform={`translate(${c0 + d * 112} 330)`}><path d={`M -92 -56 L 92 -56 Q 104 -56 104 -44 L 104 34 Q 104 46 92 46 L ${d * -20} 46 L ${d * -46} 80 L ${d * -52} 46 L -92 46 Q -104 46 -104 34 L -104 -44 Q -104 -56 -92 -56 Z`} fill={d < 0 ? "#d5e6ff" : "#ffe3a8"} />{[-44, 0, 44].map((x) => <circle key={x} cx={x} cy={-5} r={12} fill={d < 0 ? "#4d92f0" : "#ffb52e"} strokeWidth={2} />)}</g>)}
            <T x={c0} y={506} t="SOCIAL FLUENCY" size={52} c={PAL.good} o={ease(now, T5.fluency - 0.1, T5.fluency + 0.15)} /></g>}
          {lanes > 0.01 && <g opacity={lanes}>
            <T x={c0} y={176} t={mode[0]} size={44} c={mode[1]} />
            {[284, 424].map((y, i) => <g key={y}><rect x={c0 - 248} y={y - 54} width={496} height={108} rx={16} fill={i ? "#fff2d6" : "#e2eeff"} /><path d={`M ${c0 - 226} ${y} L ${c0 + 226} ${y}`} stroke="#ffffff" strokeWidth={7} strokeDasharray="26 20" strokeDashoffset={now * 120 * (i === 0 ? 1 - ahead : 1)} /></g>)}
            {behind > 0.05 && [0, 1, 2].map((i) => <path key={i} d={`M ${you - 54 - i * 8} ${268 + i * 14} l -20 0`} strokeWidth={6} stroke="#4d92f0" opacity={behind} />)}
            <circle cx={you} cy={284} r={44} fill="#4d92f0" /><T x={you} y={297} t="YOU" size={34} c="#ffffff" />
            <circle cx={them} cy={424} r={44} fill="#ffb52e" /><T x={them} y={436} t="THEM" size={29} c={PAL.navy} />
          </g>}
          {tiles > 0.01 && <g opacity={tiles}>
            <T x={c0} y={176} t="AT ONE HUNDRED" size={48} c={PAL.navy} />
            {([[<Home key="h" />, "NEIGHBORS", T5.neigh, "#d6f2dd"], [<Work key="w" />, "WORK", T5.work, "#d5e6ff"], [<path key="f" d={HEART} fill="#ff4d7a" transform="scale(1.05)" />, "FAMILY", T5.family, "#ffd0dc"]] as const).map(([ic, t, a, c], i) => { const on = now > a - 0.05; return <g key={t} transform={`translate(${c0 - 176 + i * 176} 316) scale(${1 + 0.04 * vis(now, a, a + 0.5, 0.12)})`}><rect x={-82} y={-94} width={164} height={188} rx={18} fill={on ? c : "#eef1f9"} />{on ? <><g transform="translate(0 -18)">{ic}</g><T x={0} y={74} t={t} size={t.length > 6 ? 25 : 32} c={PAL.navy} /></> : <T x={0} y={30} t="?" size={84} c="#a9b3cf" />}</g>; })}
            <T x={c0} y={506} t="ROUGHLY YOUR SPEED" size={42} c={PAL.good} o={ease(now, T5.speed - 0.1, T5.speed + 0.15)} />
          </g>}
          {dial > 0.01 && <g opacity={dial}>
            <T x={c0} y={176} t="THE SAME" size={48} c={PAL.navy} /><T x={c0} y={506} t="MENTAL DIALECT" size={52} c={PAL.good} />
            {[-1, 1].map((d) => <g key={d} transform={`translate(${c0 + d * 124} 320)`}><rect x={-108} y={-78} width={216} height={156} rx={22} fill={d < 0 ? "#d5e6ff" : "#ffe3a8"} /><circle cx={-58} r={26} fill="#ff7f6e" /><rect x={-22} y={-24} width={48} height={48} rx={6} fill="#4fc07f" /><path d="M 62 -28 L 92 24 L 34 24 Z" fill="#a06bf0" /></g>)}
          </g>}
        </P>
        <Ethan x={PK.ethan} y={FEET} scale={CAST_S} facing={1} expression={behind > 0.5 ? "worried" : "happy"} sweat={behind > 0.5 ? 2 : 0} leftArm={14 + 3 * Math.sin(now * 1.7)} rightArm={12} />
        <Nora x={PK.nora} y={FEET} scale={CAST_S} facing={-1} expression={ahead > 0.5 && now < T5.hundred ? "neutral" : "happy"} leftArm={12} rightArm={14 + 3 * Math.sin(now * 1.5)} />
        <HostR now={now} x={1800} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.fluency, T5.flow - 0.1, "EASY CONVERSATION", C_GOOD], [T5.sprint, T5.brakes - 0.4, "NOBODY SPRINTS", C_KEY], [T5.brakes, T5.hundred - 0.1, "NOBODY WAITS", C_KEY], [T5.neigh, T5.speak - 0.1, "MOST PEOPLE YOU MEET", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== B · COUCH: custom-built
const CO = { ethan: 410, s: 1.7, brain: 1055, flow: { x: 1580, y: 262, w: 450, h: 253 } } as const;
const coNeon = [frNeon("co-flow", CO.flow, NEO.pink), rectProp("co-tv", 1286, 560, 268, 176, 14, NEO.cyan)];
const CO_OUT: CamKey = [DB.from, 1.4, CO.flow.x, CO.flow.y];
const Thumb: React.FC = () => <><circle r={62} fill="#ffe27a" /><path d="M -14 34 L -14 -2 L 4 -40 Q 20 -40 16 -22 L 12 -8 L 34 -8 Q 44 -6 40 4 L 34 30 Q 32 36 24 36 Z" fill="#ffffff" /><rect x={-34} y={-4} width={18} height={40} rx={4} fill="#ff7fb0" /></>;
const CouchB: React.FC<Now> = ({ now }) => {
  const seat = FEET - 98 * CO.s;
  const vip = ease(now, T5.enjoy - 0.1, T5.enjoy + 0.7);
  return (
    <>
      <SafeShot now={now} keys={[[DA.to, 1.0, 960, 540], [DB.from - 0.6, 1.0, 960, 540], CO_OUT]} worldW={1920} shot="iq-couch">
        <Room w={1920} wall="#ffdfe6" floor="#dcae7e" />
        <L kind="bg"><Glow x={CO.ethan} y={460} r={520} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={coNeon} />
        <Fl now={now} n={26} f={CO.flow} />
        <P>
          <path d={`M ${CO.ethan - 300} ${seat + 40} L ${CO.ethan - 300} ${seat - 170} Q ${CO.ethan - 300} ${seat - 222} ${CO.ethan - 246} ${seat - 222} L ${CO.ethan + 246} ${seat - 222} Q ${CO.ethan + 300} ${seat - 222} ${CO.ethan + 300} ${seat - 170} L ${CO.ethan + 300} ${seat + 40} Z`} fill="#6fb6e8" />
          <rect x={CO.ethan - 318} y={seat} width={636} height={104} rx={24} fill="#8fcaf2" /><rect x={CO.ethan - 340} y={seat - 78} width={66} height={182} rx={28} fill="#5aa5dc" /><rect x={CO.ethan + 274} y={seat - 78} width={66} height={182} rx={28} fill="#5aa5dc" />
          <path d={`M ${CO.ethan - 290} ${seat + 104} L ${CO.ethan - 290} ${FEET - 4} M ${CO.ethan + 290} ${seat + 104} L ${CO.ethan + 290} ${FEET - 4}`} strokeWidth={20} stroke="#8a5a35" />
          <rect x={CO.ethan + 158} y={seat - 98} width={96} height={98} rx={24} fill="#ffd23f" />
          {/* television on a low stand */}
          <rect x={1300} y={574} width={240} height={148} rx={12} fill="#4a5377" /><rect x={1314} y={588} width={212} height={120} rx={6} fill="#bfe6ff" /><path d="M 1420 722 L 1420 756" strokeWidth={14} />
          <rect x={1290} y={756} width={260} height={FEET - 760} rx={10} fill="#c98b5c" /><path d={`M 1290 826 L 1550 826`} strokeWidth={5} />
          <circle cx={1384} cy={640} r={20} fill="#ffffff" /><path d="M 1356 700 Q 1356 664 1384 664 Q 1412 664 1412 700 Z" fill="#ff8a5c" /><circle cx={1458} cy={640} r={20} fill="#ffffff" /><path d="M 1430 700 Q 1430 664 1458 664 Q 1486 664 1486 700 Z" fill="#4fc07f" />
          {/* the carpet rolls out */}
          {vip > 0.01 && <g><rect x={70} y={FEET + 34} width={Math.max(60, 1050 * vip)} height={92} rx={8} fill="#e2404f" /><path d={`M 80 ${FEET + 50} L ${60 + Math.max(60, 1050 * vip)} ${FEET + 50} M 80 ${FEET + 110} L ${60 + Math.max(60, 1050 * vip)} ${FEET + 110}`} stroke="#ffd23f" strokeWidth={6} />{vip < 0.98 && <circle cx={70 + 1050 * vip} cy={FEET + 74} r={50 * (1 - 0.6 * vip)} fill="#c42f3f" />}</g>}
        </P>
        <Ethan x={CO.ethan} y={FEET} scale={CO.s} sitting facing={1} expression={now > T5.so ? "happy" : "neutral"} leftArm={36 + 3 * Math.sin(now * 1.4)} rightArm={now > T5.so && now < T5.brainEnd ? 52 + 6 * Math.sin(now * 3) : 30} />
        <Bubble x={470} y={196} t={"So being average basically means|the entire planet was|custom-built for my brain?"} p={box(now, T5.so, T5.pretty - 0.4)} tx={440} ty={366} size={37} />
        {([["APPS", T5.ui, "#d5e6ff"], ["SITCOMS", T5.sitcom, "#ffe3a8"], ["MANUALS", T5.ikea, "#d6f2dd"]] as const).map(([t, a, c], i) => (
          <Icon key={t} x={186 + i * 224} y={210} p={box(now, a, DB.from - 0.6)}><rect x={-100} y={-112} width={200} height={224} rx={20} fill={c} /><g transform="translate(0 -28)">
            {i === 0 && <><rect x={-34} y={-58} width={68} height={116} rx={12} fill="#4a5377" /><rect x={-26} y={-44} width={52} height={84} rx={4} fill="#ffffff" />{[-28, 2].map((y) => [-13, 13].map((x) => <rect key={`${x}${y}`} x={x - 9} y={y - 9} width={18} height={18} rx={4} fill={x < 0 ? "#4d92f0" : "#ff7f6e"} strokeWidth={1.6} />))}</>}
            {i === 1 && <><rect x={-62} y={-44} width={124} height={84} rx={12} fill="#4a5377" /><rect x={-52} y={-34} width={104} height={64} rx={6} fill="#fff6dc" /><circle cx={-18} cy={-10} r={6} fill={PAL.ink} /><circle cx={18} cy={-10} r={6} fill={PAL.ink} /><path d="M -26 4 Q 0 32 26 4 Z" fill="#ff5d5d" /><path d="M -26 40 L -34 54 M 26 40 L 34 54" strokeWidth={8} /></>}
            {i === 2 && <><rect x={-50} y={-58} width={100} height={116} rx={8} fill="#ffffff" /><rect x={-30} y={-38} width={60} height={76} rx={3} fill="#ffe3a8" strokeWidth={4} /><path d="M -30 -13 L 30 -13 M -30 13 L 30 13" strokeWidth={4} /><path d="M -14 -13 L -14 -28 M -4 -13 L -4 -28 M 10 13 L 10 -2" strokeWidth={6} stroke="#4d92f0" /></>}
          </g><T x={0} y={90} t={t} size={34} c={PAL.navy} /></Icon>
        ))}
        <Brain x={CO.brain} y={FEET} scale={1.35} mood="happy" leftArm={lerp(24, 72, vis(now, T5.thumb - 0.2, T5.ui + 0.3, 0.3))} rightArm={24 + 3 * Math.sin(now * 1.8)} />
        <Icon x={836} y={470} p={box(now, T5.thumb, T5.pretty - 0.15)} s={0.95}><Thumb /></Icon>
        <Bubble x={1030} y={330} t={"Pretty much."} p={box(now, T5.pretty, T5.ui + 0.6)} tx={1070} ty={490} size={46} fill="#ffe3ee" />
        <HostR now={now} x={1800} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.aimed, T5.enjoy - 0.1, "AIMED DIRECTLY AT YOU", C_GOOD, 960], [T5.enjoy + 0.15, DB.from - 0.35, "VIP TREATMENT", C_KEY, 1440]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE BLIND SPOT
const BS = { vol: 320, ethan: 778, board: { x: 990, y: 92, w: 570, h: 520 }, flow: { x: 360, y: 250, w: 460, h: 259 } } as const;
const bsNeon = [rectProp("bs-board", BS.board.x - 18, BS.board.y - 18, BS.board.w + 36, BS.board.h + 36, 26, NEO.purple), frNeon("bs-flow", BS.flow, NEO.cyan)];
const bsGate: Fr = { x: BS.board.x + BS.board.w / 2, y: BS.board.y + BS.board.h / 2, w: BS.board.w, h: BS.board.h };
const BS_OUT: CamKey = [DC.from, 1.35, bsGate.x, bsGate.y];
const Puzzle: React.FC<{ readonly x: number; readonly y: number; readonly solved: boolean }> = ({ x, y, solved }) => <g transform={`translate(${x} ${y})`}><rect x={-48} y={-96} width={96} height={96} rx={8} fill="#4a5377" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-42 + (i % 3) * 29} y={-90 + Math.floor(i / 3) * 29} width={26} height={26} rx={4} fill={solved ? "#4fc07f" : CUBE[(i * 7 + 3) % 5]} strokeWidth={1.6} />)}</g>;
const BlindC: React.FC<Now> = ({ now }) => {
  const c0 = bsGate.x;
  const p1 = 1 - ease(now, T5.ifEasy - 0.35, T5.ifEasy - 0.15);
  const p2 = ease(now, T5.ifEasy - 0.15, T5.ifEasy + 0.05);
  const broke = now > T5.breaks + 0.5;
  const row = (y: number, a: string, b: string, t0: number, t1: number, c: string) => (
    <g key={y}>
      <rect x={c0 - 262} y={y - 58} width={228} height={116} rx={18} fill={now > t0 - 0.05 ? c : "#eef1f9"} /><T x={c0 - 148} y={now > t0 - 0.05 ? y - 4 : y + 15}  t={now > t0 - 0.05 ? a : "?"} size={a.length > 7 ? 32 : 46} c={PAL.navy} /><T x={c0 - 148} y={y + 38} t="FOR ME" size={32} c={PAL.navy} o={now > t0 - 0.05 ? 1 : 0} />
      <path d={`M ${c0 - 20} ${y} L ${c0 + 22} ${y} M ${c0 + 6} ${y - 15} L ${c0 + 23} ${y} L ${c0 + 6} ${y + 15}`} strokeWidth={9} fill="none" />
      <rect x={c0 + 38} y={y - 58} width={228} height={116} rx={18} fill={now > t1 - 0.05 ? c : "#eef1f9"} /><T x={c0 + 152} y={now > t1 - 0.05 ? y - 4 : y + 15}  t={now > t1 - 0.05 ? a : "?"} size={a.length > 7 ? 32 : 46} c={PAL.navy} /><T x={c0 + 152} y={y + 38} t={b} size={32} c={PAL.navy} o={now > t1 - 0.05 ? 1 : 0} />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={[[DB.to, 1.0, 960, 540], [DC.from - 0.65, 1.0, 960, 540], BS_OUT]} worldW={1920} shot="iq-blind">
        <Room w={1920} wall="#d9ecff" floor="#ffc4a3" />
        <L kind="bg"><Glow x={BS.ethan} y={460} r={460} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={bsNeon} />
        <Fl now={now} n={27} f={BS.flow} />
        <P>
          <rect x={BS.board.x} y={BS.board.y} width={BS.board.w} height={BS.board.h} rx={20} fill="#ffffff" />
          {p1 > 0.01 && <g opacity={p1}>
            <T x={c0} y={176} t={now > T5.assume - 0.1 ? "MY EXPERIENCE" : "A HIDDEN"} size={50} c={PAL.navy} />
            <g transform={`translate(${c0} 340)`}><path d="M -170 0 Q 0 -140 170 0 Q 0 140 -170 0 Z" fill="#f4f8ff" strokeWidth={5} /><circle r={62} fill="#5bb8f0" /><circle r={28} fill={PAL.ink} /><circle cx={16} cy={-20} r={11} fill="#ffffff" stroke="none" />
              <circle cx={94} cy={4} r={36 * ease(now, T5.blind - 0.1, T5.blind + 0.3)} fill="#6b7390" /></g>
            <T x={c0} y={544} t={now > T5.assume - 0.1 ? (now > T5.universal - 0.1 ? "= EVERYONE'S?" : "= ?") : "BLIND SPOT"} size={56} c="#d8342c" o={ease(now, T5.blind - 0.1, T5.blind + 0.15)} />
          </g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={172} t="THE ASSUMPTION" size={48} c={PAL.navy} />{row(286, "EASY", "FOR ALL", T5.ifEasy, T5.easyAll, "#d6f2dd")}{row(436, "IMPOSSIBLE", "FOR ALL", T5.ifImp, T5.impAll, "#ffd9d2")}<T x={c0} y={572} t={broke ? "BREAKS DOWN" : "?"} size={50} c={broke ? "#d8342c" : "#a9b3cf"} /></g>}
          {/* the same puzzle on two stands */}
          <rect x={462} y={770} width={140} height={22} rx={8} fill="#c98b5c" /><path d={`M 532 792 L 532 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" /><Puzzle x={532} y={770} solved={false} />
          <rect x={1180} y={770} width={150} height={22} rx={8} fill="#c98b5c" /><path d={`M 1255 792 L 1255 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" /><Puzzle x={1255} y={770} solved={now > T5.ifEasy + 0.5} />
        </P>
        {[286, 436].map((y, i) => <Tick key={y} x={c0 + 2} y={y} ok={false} p={box(now, T5.breaks + 0.5 + i * 0.3)} s={0.74} />)}
        <Vol n={1} x={BS.vol} y={FEET} scale={1.12} facing={1} expression={now > T5.ifEasy ? "worried" : "neutral"} sweat={now > T5.easyAll ? 2 : 0} leftArm={14} rightArm={14 + 3 * Math.sin(now * 2)} />
        <Ethan x={BS.ethan} y={FEET} scale={CAST_S} facing={1} expression={broke ? "shock" : now > T5.assume ? "happy" : "neutral"} leftArm={12} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1800} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.because, T5.assume - 0.1, "THE WORLD FITS SMOOTHLY", C_GOOD], [T5.assume + 0.3, T5.ifEasy - 0.1, "EASY TO ASSUME", C_WARN], [T5.breaks, DC.from - 0.5, "NOT TRUE FOR EVERYONE", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE HILL, thirty more points
const d130 = doorRect(2);
const hlGate: Fr = { x: d130.x + d130.w / 2, y: d130.y + d130.h / 2, w: d130.w, h: d130.h };
const HL_KEYS: readonly CamKey[] = [[DC.to, 1.0, 960, 540], [DD.from - 0.65, 1.0, 960, 540], [DD.from, 1.7, hlGate.x, hlGate.y]];
const HillD: React.FC<Now> = ({ now }) => {
  const k = ease(now, DC.to + 0.1, T5.sits + 0.9);
  const iq = lerp(109, 118.4, k);
  const moving = k > 0.01 && k < 0.99;
  const step = (i: number) => ease(now, T5.sits + 0.3 + i * 0.7, T5.sits + 0.8 + i * 0.7);
  return (
    <>
      <SafeShot now={now} keys={HL_KEYS} worldW={1920} shot="iq-hill2">
        <Curve now={now} />
        <P>
          <g opacity={ease(now, T5.sits, T5.sits + 0.3)}>
            {[100, 115, 130].map((q, i) => <g key={q} opacity={i === 0 ? 1 : step(i - 1)}><path d={`M ${cx(q)} 884 L ${cx(q)} 924`} strokeWidth={7} /><T x={cx(q)} y={972} t={String(q)} size={42} c={PAL.navy} /></g>)}
            {[0, 1].map((i) => <g key={i} opacity={step(i)}><path d={`M ${cx(100 + i * 15)} 904 L ${lerp(cx(100 + i * 15), cx(115 + i * 15), step(i))} 904`} strokeWidth={9} stroke="#ffd23f" /><T x={cx(107.5 + i * 15)} y={880} t="+15" size={40} c={PAL.navy} /></g>)}
          </g>
          <g opacity={ease(now, T5.top - 0.1, T5.top + 0.2)}><T x={cx(100)} y={640} t="2" size={170} c={PAL.navy} /><T x={cx(100)} y={712} t="IN EVERY 100" size={42} c={PAL.navy} /><T x={cx(100)} y={760} t="PEOPLE" size={42} c={PAL.navy} /></g>
        </P>
        <Ethan x={cx(iq)} y={cy(iq) + 6} scale={0.62} facing={1} expression="happy" walkPhase={moving ? now * 9 : undefined} leftArm={14} rightArm={14} />
        <Icon x={262} y={420} p={box(now, DC.to + 0.05, T5.top - 0.2)} s={1.1}><rect x={-120} y={-58} width={240} height={116} rx={20} fill="#ffffff" /><T x={0} y={26} t="+ 30" size={78} c="#2f8f5b" /></Icon>
        <Icon x={262} y={420} p={box(now, T5.top)} s={1.05}><rect x={-150} y={-58} width={300} height={116} rx={20} fill="#ffffff" /><T x={0} y={24} t="TOP 2 %" size={66} c="#2f6fd0" /></Icon>
        <HostR now={now} x={130} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.sits + 0.2, T5.top - 0.1, "TWO STEPS ABOVE AVERAGE", C_KEY, 430, 38]]} /></Screen>
    </>
  );
};

// ================================================================== E · RAVEN'S PROGRESSIVE MATRICES
const RV = { photo: { x: 230, y: 290, w: 270, h: 370 }, board: { x: 430, y: 84, w: 610, h: 640 }, ethan: 1238, flow: { x: 1630, y: 256, w: 420, h: 236 } } as const;
const rvNeon = [rectProp("rv-board", RV.board.x - 18, RV.board.y - 18, RV.board.w + 36, RV.board.h + 36, 26, NEO.blue), frNeon("rv-flow", RV.flow, NEO.gold)];
const rvGate: Fr = { x: RV.board.x + RV.board.w / 2, y: RV.board.y + RV.board.h / 2, w: RV.board.w, h: RV.board.h };
const RV_OUT: CamKey = [DE.from, 1.3, rvGate.x, rvGate.y];
const RavenE: React.FC<Now> = ({ now }) => {
  const c0 = rvGate.x;
  const p1 = 1 - ease(now, T5.words - 0.4, T5.words - 0.2);
  const p2 = ease(now, T5.words - 0.2, T5.words) * (1 - ease(now, T5.grid - 0.25, T5.grid - 0.05));
  const p3 = ease(now, T5.grid - 0.05, T5.grid + 0.15);
  const rule = now > T5.transf - 0.05 ? 2 : now > T5.merge - 0.05 ? 1 : now > T5.rotate - 0.05 ? 0 : -1;
  const cell = (r: number, c: number) => ({ x: c0 + (c - 1) * 172, y: 294 + r * 158 });
  return (
    <>
      <SafeShot now={now} keys={[[DD.to, 1.0, 960, 540], [DE.from - 0.65, 1.0, 960, 540], RV_OUT]} worldW={1920} shot="iq-raven">
        <Room w={1920} wall="#ffe4c4" floor="#9ecbe0" />
        <L kind="bg"><Glow x={RV.ethan} y={460} r={440} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={rvNeon} />
        <Fl now={now} n={28} f={RV.flow} />
        <Framed item={ARCHIVE.raven} {...RV.photo} p={1} t={0} label="JOHN C. RAVEN" />
        <P>
          <rect x={90} y={764} width={280} height={24} rx={8} fill="#e0a468" /><path d={`M 124 788 L 124 ${FEET - 4} M 336 788 L 336 ${FEET - 4}`} strokeWidth={18} stroke="#8a5a35" />
          <rect x={140} y={738} width={150} height={26} rx={5} fill="#ffffff" /><path d="M 152 751 L 278 751" strokeWidth={3} stroke="#aab4c8" /><path d="M 304 760 L 346 744" strokeWidth={11} stroke="#ffb52e" />
          <rect x={RV.board.x} y={RV.board.y} width={RV.board.w} height={RV.board.h} rx={20} fill="#ffffff" />
          {p1 > 0.01 && <g opacity={p1}>
            <T x={c0} y={176} t="ABSTRACT REASONING" size={44} c={PAL.navy} />
            <rect x={c0 - 170} y={226} width={340} height={440} rx={14} fill={now > T5.raven - 0.1 ? "#2f6fd0" : "#eef1f9"} />
            {now > T5.raven - 0.1 ? <><T x={c0} y={302} t="RAVEN'S" size={44} c="#ffffff" /><T x={c0} y={356} t="PROGRESSIVE" size={38} c="#ffffff" /><T x={c0} y={408} t="MATRICES" size={42} c="#ffe27a" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={c0 - 84 + (i % 3) * 58} y={452 + Math.floor(i / 3) * 58} width={50} height={50} rx={6} fill={i === 8 ? "#ffe27a" : "#ffffff"} />)}</> : <T x={c0} y={500} t="?" size={160} c="#a9b3cf" />}
          </g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={176} t="WHAT YOU DON'T NEED" size={43} c={PAL.navy} />{(["WORDS", "TRIVIA", "SCHOOL FACTS"] as const).map((t, i) => { const on = now > [T5.words + 0.35, T5.trivia + 0.1, T5.school + 0.1][i]; return <g key={t} transform={`translate(${c0} ${288 + i * 148})`}><rect x={-240} y={-60} width={480} height={120} rx={20} fill={on ? ["#ffe3a8", "#d6f2dd", "#d5e6ff"][i] : "#eef1f9"} /><T x={on ? -46 : 0} y={18} t={on ? t : "?"} size={on ? 46 : 60} c={on ? PAL.navy : "#a9b3cf"} /></g>; })}</g>}
          {p3 > 0.01 && <g opacity={p3}>
            <T x={c0} y={172} t={rule < 0 ? (now > T5.deduce ? "FIND THE HIDDEN RULE" : "ONE SQUARE MISSING") : ["ROTATE", "MERGE", "TRANSFORM"][rule]} size={rule < 0 ? 42 : 56} c={rule < 0 ? PAL.navy : "#2f6fd0"} />
            {rule >= 0 && <rect x={c0 - 268} y={294 + rule * 158 - 77} width={536} height={154} rx={20} fill="#fff2a8" strokeWidth={4} />}
            {Array.from({ length: 9 }, (_, i) => {
              const r = Math.floor(i / 3);
              const c = i % 3;
              const q = cell(r, c);
              const last = i === 8;
              return (
                <g key={i} transform={`translate(${q.x} ${q.y})`}>
                  <rect x={-76} y={-67} width={152} height={134} rx={12} fill={last ? "#ffe27a" : "#f7f9ff"} strokeDasharray={last ? "15 11" : undefined} />
                  {last && <T x={0} y={32} t="?" size={92 * (1 + 0.08 * Math.sin(now * 5))} c={PAL.navy} />}
                  {r === 0 && <g transform={`rotate(${c * 90 + (rule === 0 ? 8 * Math.sin(now * 6) : 0)})`}><path d="M 0 -44 L 34 -4 L 13 -4 L 13 42 L -13 42 L -13 -4 L -34 -4 Z" fill="#4d92f0" /></g>}
                  {r === 1 && c !== 1 && <rect x={-40} y={-40} width={80} height={80} rx={6} fill="#ffb52e" />}
                  {r === 1 && c !== 0 && <circle r={c === 2 ? 27 : 40} fill="#ff7f6e" />}
                  {r === 2 && !last && <path d={c === 0 ? "M 0 -38 L 42 34 L -42 34 Z" : "M 0 -44 L 44 0 L 0 44 L -44 0 Z"} fill="#4fc07f" />}
                </g>
              );
            })}
          </g>}
          {/* a small table under the still: loose shapes */}
          <rect x={1390} y={764} width={210} height={24} rx={8} fill="#e0a468" /><path d={`M 1420 788 L 1420 ${FEET - 4} M 1570 788 L 1570 ${FEET - 4}`} strokeWidth={18} stroke="#8a5a35" /><rect x={1406} y={708} width={56} height={56} rx={5} fill="#ffb52e" /><circle cx={1504} cy={735} r={28} fill="#ff7f6e" /><path d="M 1566 708 L 1594 763 L 1538 763 Z" fill="#4fc07f" />
        </P>
        {[T5.words + 0.55, T5.trivia + 0.3, T5.school + 0.3].map((a, i) => <NoSign key={i} x={c0 + 184} y={288 + i * 148} r={42} p={box(now, a, T5.grid - 0.3)} />)}
        <Ethan x={RV.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T5.deduce && now < T5.transf ? "neutral" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={12} />
        <HostR now={now} x={1810} wow={now > T5.raven && now < T5.words} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.tests, T5.raven - 0.1, "ONE OF THE BEST-KNOWN TESTS", C_KEY], [T5.missing, T5.deduce - 0.1, "ONE SQUARE IS MISSING", C_KEY], [T5.deduce + 0.2, DE.from - 0.6, "ACROSS ROWS AND COLUMNS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE PATTERN ROOM
export const PAT_GATE: Fr = PAT.flow;
export const PAT_KEYS: readonly CamKey[] = [[DE.to, 1.0, 960, 540], [PAT_OUT.from - 0.65, 1.0, 960, 540], [PAT_OUT.from, 1.4, PAT.flow.x, PAT.flow.y]];
export const PatternF: React.FC<Now> = ({ now }) => {
  const { x, y, s, g } = PAT.b;
  const net = ease(now, T5.hidden - 0.3, T5.hidden) * (1 - ease(now, T5.wm - 0.2, T5.wm + 0.1));
  const solved = now > T5.quick ? 1 : 0;
  return (
    <>
      <SafeShot now={now} keys={PAT_KEYS} worldW={1920} shot="iq-pattern">
        <PatternRoom now={now} solved={solved} />
        <P>
          {net > 0.01 && <g fill="none" stroke="#a06bf0" strokeWidth={8}>
            {[0, 1, 2].map((i) => <rect key={`r${i}`} x={x - 7} y={y + i * (s + g) - 7} width={3 * s + 2 * g + 14} height={s + 14} rx={16} opacity={net * ease(now, T5.hidden - 0.3 + i * 0.2, T5.hidden - 0.05 + i * 0.2) * (1 - ease(now, T5.hidden + 0.95, T5.hidden + 1.15))} />)}
            {[0, 1, 2].map((i) => <rect key={`c${i}`} x={x + i * (s + g) - 7} y={y - 7} width={s + 14} height={3 * s + 2 * g + 14} rx={16} opacity={net * ease(now, T5.hidden + 1.0 + i * 0.2, T5.hidden + 1.25 + i * 0.2)} />)}
          </g>}
          {/* the long bench: more pieces at once */}
          <rect x={120} y={850} width={660} height={24} rx={8} fill="#e0a468" /><path d={`M 160 874 L 160 ${FEET - 2} M 740 874 L 740 ${FEET - 2}`} strokeWidth={20} stroke="#8a5a35" />
          {[0, 1, 2, 3, 4, 5].map((i) => { const k = i < 4 ? 1 : pop(now, T5.more + 0.1 + (i - 4) * 0.45); return k > 0.01 ? <g key={i} transform={`translate(${198 + i * 101} 850) scale(${Math.min(1.05, k)})`}><Cube x={0} y={0} s={82} n={i} /></g> : null; })}
        </P>
        <Ethan x={PAT.ethan} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={lerp(14, 92, ease(now, T5.quick, T5.quick + 0.5) * (1 - ease(now, T5.wm - 0.1, T5.wm + 0.4)))} rightArm={13 + 3 * Math.sin(now * 1.7)} />
        <Pill x={990} y={100} t="PATTERN!" size={44} p={box(now, T5.jump - 0.2, PAT_OUT.from - 0.6)} fill={C_KEY} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T5.objects, T5.quick - 0.1, "NOT JUST THE PIECES", undefined], [T5.hidden, T5.wm - 0.1, "THE HIDDEN ARCHITECTURE", C_KEY], [T5.more, T5.jump - 0.5, "MORE PIECES AT ONCE", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const g = (keys: readonly CamKey[], t: number, f: Fr) => { const r = frRect(f); return gateRect(keys, t, 1920, r.x, r.y, r.w, r.h, 12); };
export const ACT5_SCENES = [
  crossScene("iq-dive-crystal", CRY_OUT.from, CRY_OUT.to, { outer: CrystalW, inner: ParkA, portal: gateCircle([...CRY_KEYS], CRY_OUT.from, 1920, CR.x, 560, 104), flash: null }),
  mkScene("iq-park", CRY_OUT.to, DA.from, ParkA),
  crossScene("iq-dive-dialect", DA.from, DA.to, { outer: ParkA, inner: CouchB, portal: g([PK_OUT], DA.from, pkGate), flash: null }),
  mkScene("iq-couch", DA.to, DB.from, CouchB),
  crossScene("iq-dive-vip", DB.from, DB.to, { outer: CouchB, inner: BlindC, portal: g([CO_OUT], DB.from, CO.flow), flash: null }),
  mkScene("iq-blind", DB.to, DC.from, BlindC),
  crossScene("iq-dive-blind", DC.from, DC.to, { outer: BlindC, inner: HillD, portal: g([BS_OUT], DC.from, bsGate), flash: null }),
  mkScene("iq-hill2", DC.to, DD.from, HillD),
  crossScene("iq-dive-door130", DD.from, DD.to, { outer: HillD, inner: RavenE, portal: g(HL_KEYS, DD.from, hlGate), flash: null }),
  mkScene("iq-raven", DD.to, DE.from, RavenE),
  crossScene("iq-dive-matrix", DE.from, DE.to, { outer: RavenE, inner: PatternF, portal: g([RV_OUT], DE.from, rvGate), flash: null }),
  mkScene("iq-pattern", DE.to, PAT_OUT.from, PatternF),
];

export const ACT5_SFX: SfxCue[] = [
  cue(CRY_OUT.from, "whoosh"), cue(T5.fact + 0.8, "pop-small"), cue(T5.fluency, "ding", 0.4), cue(T5.flow, "swipe", 0.5), cue(T5.similar, "pop"), cue(T5.sprint - 0.1, "footsteps", 0.4), cue(T5.brakes, "stone-grind", 0.35), cue(T5.hundred, "swipe", 0.45), cue(T5.neigh, "pop"), cue(T5.work, "pop-small"), cue(T5.family, "pop"), cue(T5.speed, "click"), cue(T5.speak, "pop-small"), cue(DA.from, "whoosh"),
  cue(T5.leans + 0.4, "swipe", 0.4), cue(T5.so, "pop"), cue(T5.so + 2.4, "pop-small"), cue(T5.thumb, "clink", 0.4), cue(T5.pretty, "pop"), cue(T5.ui, "pop-small"), cue(T5.sitcom, "pop"), cue(T5.ikea, "pop-small"), cue(T5.aimed, "click"), cue(T5.enjoy, "swipe", 0.5), cue(T5.enjoy + 0.6, "sparkle-twinkle", 0.4), cue(DB.from, "whoosh"),
  cue(T5.blind, "power-down", 0.5), cue(T5.because, "pop-small"), cue(T5.assume, "pop"), cue(T5.universal, "click"), cue(T5.ifEasy, "swipe", 0.45), cue(T5.ifEasy + 0.5, "clink", 0.4), cue(T5.easyAll, "pop"), cue(T5.ifImp, "pop-small"), cue(T5.impAll, "pop"), cue(T5.breaks + 0.5, "marker", 0.5), cue(T5.breaks + 0.8, "knock", 0.4), cue(DC.from, "whoosh"),
  cue(DC.to + 0.2, "footsteps", 0.35), cue(T5.sits + 0.3, "click"), cue(T5.sits + 1, "click"), cue(T5.top, "pop"), cue(T5.top + 0.5, "ding", 0.4), cue(DD.from, "whoosh"),
  cue(T5.underst + 0.4, "pop-small"), cue(T5.tests, "clock-tick", 0.35), cue(T5.raven, "swipe", 0.5), ...[T5.words + 0.55, T5.trivia + 0.3, T5.school + 0.3].map((a, i) => cue(a, i % 2 ? "click" : "pop-small")), cue(T5.grid, "swipe", 0.45), cue(T5.missing + 0.3, "pop"), cue(T5.deduce, "pop-small"), cue(T5.rotate, "click"), cue(T5.merge, "pop"), cue(T5.transf, "pop-small"), cue(DE.from, "whoosh"),
  cue(T5.objects, "pop-small"), cue(T5.quick, "clink", 0.4), cue(T5.hidden, "sparkle-twinkle", 0.4), cue(T5.wm, "swipe", 0.4), cue(T5.more + 0.1, "pop"), cue(T5.more + 0.55, "pop-small"), cue(T5.jump - 0.2, "ding", 0.4),
];
