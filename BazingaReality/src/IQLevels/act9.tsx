// Story 18.2 · ACT 9 = PART 9 ("Ethan blinks at that…" → "…just to keep the average at one hundred.") — fooling yourself in HD, what a
// high IQ does not include, and the three discoveries.
//  A  THE MIRROR — self-deception in ultra HD (Flow s43) → through the still →
//  B  THE KIT — wisdom not included; orbits are easy, sorry is hard (Flow s44) → through the still →
//  C  FOUR DOORS — 70, 100, 130, 160 → through door 160 →
//  D  THE GALLERY — three discoveries, three photos → through Lee Ross's photo →
//  E  FALSE CONSENSUS — Ross, 1977 → through the board →
//  F  DEFAULT SETTING — everyone's own world (Flow s45) → through the still →
//  G  CORNELL — Dunning (photo) and Kruger (plain figure), 1999 → through the board →
//  H  ONE KEY — doing it and judging it need the same skill → through the second lock →
//  I  TWO HILLS — the beginner and the expert (Flow s46) → through the still →
//  J  THE DEBATE — real, or a statistical illusion? → through the chart →
//  K  FLYNN — the test records → through the archive card →
//  M  RISING — three points per decade (Flow s47) → through the still →
//  N  RECENTER — the needle goes back to 100. Part 10 opens with the dive through the "new test" card.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HostR } from "./act1";
import { COURT_GATE, COURT_KEYS, COURT_OUT, Card, CourtM, D, Legs, P, bNeon, dive, g, hold, mid, page, phNeon } from "./act8";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Icon, Now, Padlock, Room, Tick, box, frNeon } from "./lib/base";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Doctor, Ethan, Kruger, NameTag, PAL, Vol } from "./lib/cast";
import { Glow, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { GAL, Gallery } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { crossScene } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 1004.8;
export const T9 = {
  wait: at("Wait", A), genius: at("so being a genius", A), fool: at("fool yourself", A), hd: at("higher definition", A), nods: at("His Pink Brain nods", 1011), ultra: at("Ultra high definition", 1013), crisp: at("Very crisp", 1016), crispEnd: endOf("Very crisp", 1016),
  notAuto: at("does not automatically", 1018), wisdom: at("wisdom", 1018), emo: at("emotional maturity", 1022), peace: at("or peace of mind", 1023), orbit: at("You can calculate", 1025), struggle: at("and still struggle", 1027), hurt: at("when you hurt", 1027), loveEnd: endOf("someone you love", 1027),
  back: at("When you step back", 1031), d70: at("from seventy", 1034), d100: at("to one hundred", 1035), d130: at("to one hundred thirty", 1036), d160: at("to one hundred sixty", 1037), d160End: endOf("to one hundred sixty", 1037),
  three: at("three classic", 1039), tie: at("tie the whole picture", 1039), togEnd: endOf("picture together", 1039),
  fce: at("False Consensus Effect", 1044), ross: at("Lee Ross", 1046), y1977: at("in 1977", 1046), over: at("tend to overestimate", 1052), think: at("other people think", 1052), same: at("the exact same way", 1052), sameEnd: endOf("same way we do", 1052),
  w70: at("Whether you are at seventy", 1060), w100: at("one hundred", 1061.5), w130: at("one hundred thirty", 1062.5), own: at("your own mind", 1064), dflt: at("default setting", 1064), uniEnd: endOf("of the universe", 1064),
  dke: at("Dunning Kruger Effect", 1068), dunning: at("David Dunning", 1070.5), kruger: at("Justin Kruger", 1071), cornell: at("Cornell University", 1071), y1999: at("in 1999", 1071), y1999End: endOf("in 1999", 1071),
  because: at("Because the very skills", 1076), excel: at("needed to excel", 1076), often: at("are often the same", 1076), evaluate: at("needed to evaluate", 1076), doingEnd: endOf("you are doing", 1080),
  little: at("people who know very little", 1085), mastery: at("overestimate their mastery", 1085), experts: at("while true experts", 1090), aware: at("acutely aware", 1090), under: at("often underestimate", 1090), insightEnd: endOf("insight really is", 1090),
  argue: at("Some researchers argue", 1099), illusion: at("statistical illusion", 1099), debate: at("and that debate", 1099), goingEnd: endOf("still going", 1099),
  third: at("And third", 1106), hope: at("most hopeful", 1106), fe: at("the Flynn Effect", 1110), flynn: at("James Flynn", 1111), looked: at("when he looked", 1115), records: at("test records", 1115), centEnd: endOf("twentieth century", 1115),
  raw: at("Raw IQ scores", 1120), gen: at("generation after generation", 1123), pts: at("roughly three points", 1125), many: at("across many countries", 1125), manyEnd: endOf("across many countries", 1125),
  somuch: at("so much so", 1129), recal: at("periodically recalibrate", 1130), keep: at("just to keep", 1133), avg100: at("average at one hundred", 1133), endAt: endOf("average at one hundred", 1133),
};
/** Part 10 opens with the dive through the "new test" card. */
export const TUNE_OUT = { from: T9.endAt + 0.03, to: T9.endAt + 0.63 };
export const ACT9_END = TUNE_OUT.from;
const DA = D(T9.crispEnd), DB = D(T9.loveEnd), DC = D(T9.d160End), DD = D(T9.togEnd), DE = D(T9.sameEnd), DF = D(T9.uniEnd), DG = D(T9.y1999End), DH = D(T9.doingEnd), DI = D(T9.insightEnd), DJ = D(T9.goingEnd), DK = D(T9.centEnd), DM = D(T9.manyEnd);
const on = (now: number, a: number, d = 0.2) => ease(now, a - 0.05, a - 0.05 + d);

// ================================================================== A · THE MIRROR
const MI = { board: { x: 880, y: 92, w: 400, h: 480 }, flow: { x: 1592, y: 250, w: 440, h: 248 } } as const;
const miNeon = [bNeon("mi-board", MI.board, NEO.pink), frNeon("mi-flow", MI.flow, NEO.cyan)];
const MI_OUT: CamKey = [DA.from, 1.4, MI.flow.x - 50, MI.flow.y + 60];
const MirrorA: React.FC<Now> = ({ now }) => {
  const c0 = MI.board.x + MI.board.w / 2;
  const lv = now > T9.ultra ? 2 : now > T9.hd ? 1 : 0;
  return (
    <>
      <SafeShot now={now} keys={hold(COURT_OUT.to, DA.from, MI_OUT)} worldW={1920} shot="iq-mirror">
        <Room w={1920} wall="#d3f1ee" floor="#b7c6e6" />
        <L kind="bg">{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${40 + i * 190} 660 L ${40 + i * 190} 876`} stroke="#b4e0dc" strokeWidth={5} />)}{[660, 768].map((y) => <path key={y} d={`M -60 ${y} L 1980 ${y}`} stroke="#b4e0dc" strokeWidth={5} />)}</L>
        <NeonGroup props={miNeon} />
        <Fl now={now} n={43} f={MI.flow} />
        <P>
          <Card b={MI.board} /><T x={c0} y={158} t="MY SELF-IMAGE" size={42} c={PAL.navy} />
          <rect x={c0 - 150} y={190} width={300} height={280} rx={14} fill="#cfe4ff" />
          {lv === 0 ? Array.from({ length: 35 }, (_, i) => { const u = i % 7; const v = Math.floor(i / 7); const face = u > 0 && u < 6 && v > 1; return <rect key={i} x={c0 - 143.5 + u * 41} y={196 + v * 53.6} width={41.5} height={54} fill={v === 1 && u > 0 && u < 6 ? "#ffd23f" : face ? (v === 2 && (u === 2 || u === 4) ? "#7b7f99" : "#ffffff") : "#a9cbf5"} stroke="none" />; })
            : <g transform={`translate(${c0} 366)`}><circle r={82} fill="#ffffff" strokeWidth={5} /><circle cx={-28} cy={-6} r={9} fill={PAL.ink} stroke="none" /><circle cx={28} cy={-6} r={9} fill={PAL.ink} stroke="none" /><path d="M -34 26 Q 0 62 34 26" fill="none" strokeWidth={7} /><path d="M -66 -62 L -74 -136 L -34 -100 L 0 -150 L 34 -100 L 74 -136 L 66 -62 Q 0 -84 -66 -62 Z" fill="#ffd23f" />{lv === 2 && [[-74, -136], [0, -150], [74, -136]].map(([x, y]) => <circle key={x} cx={x} cy={y} r={10} fill="#ff6b8a" />)}{lv === 2 && [[-112, -30], [114, -60], [106, 52]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${1 + 0.25 * Math.sin(now * 6 + i * 2)})`} d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z" fill="#ffffff" strokeWidth={2} />)}</g>}
          <T x={c0} y={538} t={["BLURRY", "HIGH DEFINITION", "ULTRA HD"][lv]} size={lv === 1 ? 36 : 46} c={["#8a93b5", "#2f6fd0", "#d8342c"][lv]} />
          <path d={`M 990 590 L 966 ${FEET - 4} M 1170 590 L 1194 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
          <rect x={548} y={758} width={150} height={28} rx={9} fill="#c98b5c" /><path d={`M 574 786 L 558 ${FEET - 4} M 672 786 L 688 ${FEET - 4}`} strokeWidth={16} stroke="#8a5a35" />
        </P>
        <Brain x={623} y={760} scale={1} mood="happy" leftArm={22} rightArm={now > T9.ultra ? 34 + 7 * Math.sin(now * 5) : 22} />
        <Ethan x={232} y={FEET} scale={CAST_S} facing={1} expression={now > T9.genius ? "worried" : "shock"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <Bubble x={500} y={120} t="Wait..." p={box(now, T9.wait - 0.6, T9.genius - 0.3)} tx={330} ty={236} size={42} />
        <Bubble x={550} y={132} t={"So a genius can fool|himself in HD?"} p={box(now, T9.genius, T9.nods - 0.3)} tx={330} ty={250} size={34} />
        <Bubble x={623} y={300} t={"Ultra HD|self-deception."} p={box(now, T9.ultra - 0.1, T9.crisp - 0.35)} tx={623} ty={470} size={36} fill="#ffe3ee" />
        <Bubble x={623} y={318} t="Very crisp." p={box(now, T9.crisp, DA.from - 0.35)} tx={623} ty={470} size={40} fill="#ffe3ee" />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.fool, T9.nods - 0.1, "FOOLED BY YOUR OWN MIND", C_WARN], [T9.ultra, DA.from - 0.4, "SHARPER PICTURE, SAME CROWN", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · THE KIT
const KI = { board: { x: 444, y: 84, w: 740, h: 520 }, flow: { x: 1540, y: 250, w: 500, h: 281 } } as const;
const kiNeon = [bNeon("ki-board", KI.board, NEO.orange), frNeon("ki-flow", KI.flow, NEO.green)];
const KI_OUT: CamKey = [DB.from, 1.4, KI.flow.x - 20, KI.flow.y + 60];
const KitB: React.FC<Now> = ({ now }) => {
  const c0 = KI.board.x + KI.board.w / 2;
  const p1 = page(now, DA.from - 1, T9.orbit);
  const p2 = page(now, T9.orbit);
  const rows: readonly (readonly [string, number, string])[] = [["WISDOM", T9.wisdom, "#ffe3a8"], ["EMOTIONAL MATURITY", T9.emo, "#ffd0dc"], ["PEACE OF MIND", T9.peace, "#d5e6ff"]];
  const a = now * 1.4;
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, KI_OUT)} worldW={1920} shot="iq-kit">
        <Room w={1920} wall="#ffe9c7" floor="#7fb8a4" />
        <L kind="bg"><Glow x={234} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={kiNeon} />
        <Fl now={now} n={44} f={KI.flow} />
        <P>
          <Card b={KI.board} /><Legs b={KI.board} />
          {p1 > 0.01 && <g opacity={p1}><T x={c0} y={158} t="WHAT HIGH IQ INCLUDES" size={46} c={PAL.navy} />{rows.map(([t, q, c], i) => { const no = now > q + 0.25; return <g key={t} transform={`translate(${c0} ${252 + i * 122})`}><rect x={-320} y={-50} width={640} height={100} rx={18} fill={no ? "#eceff7" : c} /><T x={-286} y={14} t={t} size={42} c={no ? "#8a93b5" : PAL.navy} anchor="start" />{no && <g transform={`translate(256 0) scale(${Math.min(1.05, pop(now, q + 0.25))})`}><circle r={34} fill="#ff6b5e" /><path d="M -13 -13 L 13 13 M 13 -13 L -13 13" stroke="#ffffff" strokeWidth={8} /></g>}</g>; })}</g>}
          {p2 > 0.01 && <g opacity={p2}>
            <rect x={474} y={114} width={332} height={460} rx={18} fill="#27305c" /><rect x={822} y={114} width={332} height={460} rx={18} fill="#fff1f4" />
            <g transform="translate(640 316)"><ellipse rx={132} ry={76} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="12 10" /><circle r={38} fill="#ffd23f" /><circle cx={132 * Math.cos(a)} cy={76 * Math.sin(a)} r={18} fill="#6aa8ff" /></g>
            <T x={640} y={172} t="ORBITS" size={46} c="#ffffff" /><T x={640} y={532} t="EASY" size={56} c="#8edb9a" />
            <T x={988} y={172} t="ONE WORD" size={46} c={PAL.navy} /><rect x={866} y={248} width={244} height={128} rx={26} fill="#ffffff" /><path d="M 924 372 L 902 420 L 968 374 Z" fill="#ffffff" /><path d="M 922 373 L 968 373" stroke="#ffffff" strokeWidth={6} /><T x={988} y={332} t={now > T9.struggle + 0.6 ? "S... S..." : "SORRY"} size={52} c="#d8342c" /><T x={988} y={532} t="HARD" size={56} c="#d8342c" o={on(now, T9.struggle)} />
          </g>}
        </P>
        <Ethan x={234} y={FEET} scale={CAST_S} facing={1} expression={now > T9.struggle ? "worried" : now > T9.orbit ? "happy" : now > T9.wisdom ? "worried" : "neutral"} sweat={now > T9.struggle ? 2 : 0} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.notAuto, T9.emo - 0.1, "SOLD SEPARATELY", C_WARN], [T9.orbit, T9.struggle - 0.1, "ORBITAL MECHANICS: DONE", C_GOOD], [T9.hurt, DB.from - 0.4, "THE HARD PART IS STILL SORRY", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · FOUR DOORS
const DX = [210, 500, 790, 1080] as const;
const DC4 = ["#ffb52e", "#4fc07f", "#4d92f0", "#a06bf0"] as const;
const doNeon = DX.map((x, i) => rectProp(`do-${i}`, x - 122, 428, 244, 476, 20, [NEO.orange, NEO.green, NEO.blue, NEO.purple][i]));
const doGate: Fr = { x: DX[3], y: 666, w: 204, h: 440 };
const DO_OUT: CamKey = [DC.from, 1.35, DX[3], 640];
const DoorsC: React.FC<Now> = ({ now }) => {
  const t = [T9.d70, T9.d100, T9.d130, T9.d160];
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, DO_OUT)} worldW={1920} shot="iq-doors">
        <Room w={1920} wall="#dff0ff" floor="#e5b58c" />
        <L kind="bg">{["#ff8a7c", "#ffd23f", "#8edb9a", "#8fb9f0", "#c3a6f7"].map((c, i) => <path key={c} d={`M ${70 + i * 28} 392 Q 645 ${-88 + i * 56} ${1220 - i * 28} 392`} fill="none" stroke={c} strokeWidth={26} strokeDasharray="1500" strokeDashoffset={1500 * (1 - ease(now, DB.to + i * 0.12, DB.to + 1.6 + i * 0.12))} />)}</L>
        <NeonGroup props={doNeon} />
        <P>{DX.map((x, i) => { const k = pop(now, t[i] - 0.05); const lit = k > 0.05; return <g key={x}><rect x={x - 102} y={446} width={204} height={456} rx={10} fill={lit ? DC4[i] : "#cfd6ea"} /><rect x={x - 78} y={640} width={156} height={226} rx={8} fill="none" strokeWidth={4} /><circle cx={x + 74} cy={618} r={9} fill="#ffd23f" /><circle cx={x} cy={536} r={66 * (lit ? 0.94 + 0.06 * Math.min(1.4, k) : 0.94)} fill="#ffffff" /><T x={x} y={556} t={["70", "100", "130", "160"][i]} size={52} c={PAL.navy} /></g>; })}</P>
        <Ethan x={1380} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.back, T9.d70 - 0.1, "THE WHOLE SPECTRUM", C_KEY], [T9.d70, DC.from - 0.4, "FOUR DOORS, ONE PICTURE", undefined]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE GALLERY
const gaGate: Fr = { x: GAL.ross, y: 258, w: 232, h: 290 };
const GA_OUT: CamKey = [DD.from, 1.45, GAL.ross + 260, 380];
const GalleryD: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={hold(DC.to, DD.from, GA_OUT)} worldW={1920} shot="iq-gallery">
      <Gallery now={now} />
      {[0, 1, 2].map((i) => <Icon key={i} x={330 + i * 630} y={652} p={box(now, T9.three + i * 0.45)}><circle r={48} fill="#ffd23f" /><T x={0} y={26} t={String(i + 1)} size={74} c={PAL.navy} /></Icon>)}
      <P>{now > T9.tie - 0.1 && <path d={`M 386 652 L ${lerp(386, 902, on(now, T9.tie, 0.5))} 652 M 1016 652 L ${lerp(1016, 1530, on(now, T9.tie + 0.4, 0.5))} 652`} strokeWidth={13} stroke="#ff6b5e" />}</P>
      <Brain x={645} y={FEET} scale={0.62} mood="happy" leftArm={24} rightArm={24 + 5 * Math.sin(now * 4)} />
      <HostR now={now} x={1836} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T9.three, DD.from - 0.4, "THREE CLASSIC DISCOVERIES", C_KEY]]} /></Screen>
  </>
);

// ================================================================== E · FALSE CONSENSUS
const FC = { photo: { x: 262, y: 264, w: 236, h: 296 }, board: { x: 500, y: 84, w: 720, h: 530 }, ethan: 1424 } as const;
const fcNeon = [phNeon("fc-photo", FC.photo, NEO.orange), bNeon("fc-board", FC.board, NEO.cyan)];
const fcGate = mid(FC.board);
const FC_OUT: CamKey = [DE.from, 1.3, fcGate.x, fcGate.y];
const ConsensusE: React.FC<Now> = ({ now }) => {
  const c0 = fcGate.x;
  const p1 = page(now, DD.from - 1, T9.over - 0.8);
  const p2 = page(now, T9.over - 0.8);
  const guess = ease(now, T9.over, T9.over + 0.9);
  const mine = now > T9.think - 0.1;
  return (
    <>
      <SafeShot now={now} keys={hold(DD.to, DE.from, FC_OUT)} worldW={1920} shot="iq-consensus">
        <Room w={1920} wall="#ffe1d3" floor="#8db7dd" />
        <L kind="bg"><Glow x={FC.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={fcNeon} />
        <Framed item={ARCHIVE.ross} {...FC.photo} p={1} t={0} label="LEE ROSS" />
        <P>
          <Card b={FC.board} /><Legs b={FC.board} />
          {p1 > 0.01 && <g opacity={p1}><circle cx={c0} cy={176} r={56} fill="#ffd23f" /><T x={c0} y={202} t="1" size={74} c={PAL.navy} /><T x={c0} y={318} t="FALSE CONSENSUS" size={62} c={PAL.navy} /><T x={c0} y={394} t="EFFECT" size={62} c={PAL.navy} /><T x={c0} y={496} t={"\"SURELY EVERYONE AGREES\""} size={38} c="#8a93b5" o={1 - on(now, T9.ross - 0.2)} /><T x={c0} y={496} t="STANFORD, 1977" size={48} c="#2f6fd0" o={on(now, T9.ross)} /><path d={`M ${c0 - 200} 528 L ${c0 + 200} 528`} strokeWidth={7} stroke="#2f6fd0" opacity={on(now, T9.y1977)} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c0} y={150} t="HOW MANY SEE IT MY WAY?" size={42} c={PAL.navy} />
            {([["MY GUESS", guess, "#ff8a5c", 0.94], ["REALITY", ease(now, T9.over + 0.5, T9.over + 1.4), "#4fc07f", 0.5]] as const).map(([t, k, c, m], i) => <g key={t}><T x={536} y={218 + i * 88} t={t} size={34} c={PAL.navy} anchor="start" /><rect x={768} y={186 + i * 88} width={416} height={48} rx={24} fill="#eef1f9" /><rect x={768} y={186 + i * 88} width={Math.max(48, 416 * m * k)} height={48} rx={24} fill={c} /></g>)}
            {Array.from({ length: 6 }, (_, i) => { const x = 566 + i * 118; const same = now < T9.same - 0.1 || i % 2 === 0; return <g key={i} transform={`translate(${x} 470)`}><path d="M -40 108 Q -40 46 0 46 Q 40 46 40 108 Z" fill={["#ff7f6e", "#ffd23f", "#7ed0a7", "#9d8cf2", "#6aa8ff", "#ffb52e"][i]} /><circle r={42} fill="#ffffff" /><circle cx={-14} cy={0} r={5} fill={PAL.ink} stroke="none" /><circle cx={14} cy={0} r={5} fill={PAL.ink} stroke="none" /><path d="M -13 17 Q 0 26 13 17" fill="none" strokeWidth={4.5} />{mine && <g transform="translate(0 -84)"><rect x={-36} y={-26} width={72} height={50} rx={18} fill={same ? "#fff2a8" : ["", "#d5e6ff", "", "#ffd0dc", "", "#d8f5e6"][i]} />{same ? <path d="M 0 -17 L 5 -5 L 17 -3 L 8 5 L 11 17 L 0 11 L -11 17 L -8 5 L -17 -3 L -5 -5 Z" fill="#ffb52e" strokeWidth={2.4} /> : i === 1 ? <circle r={13} fill="#4d92f0" /> : i === 3 ? <rect x={-12} y={-13} width={24} height={24} fill="#ff6b8a" /> : <path d="M 0 -15 L 16 12 L -16 12 Z" fill="#4fc07f" />}</g>}</g>; })}</g>}
        </P>
        <Ethan x={FC.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T9.same ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.fce, T9.ross - 0.1, "DISCOVERY ONE", C_KEY], [T9.over, T9.think - 0.1, "WE OVERESTIMATE", C_WARN], [T9.same, DE.from - 0.4, "NOT EVERYONE SEES IT YOUR WAY", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== F · DEFAULT SETTING
const DS = { flow: { x: 448, y: 292, w: 704, h: 396 }, board: { x: 868, y: 84, w: 400, h: 470 }, ethan: 1454 } as const;
const dsNeon = [frNeon("ds-flow", DS.flow, NEO.purple), bNeon("ds-board", DS.board, NEO.green)];
const DS_OUT: CamKey = [DF.from, 1.35, DS.flow.x + 60, DS.flow.y + 40];
const DefaultF: React.FC<Now> = ({ now }) => {
  const c0 = DS.board.x + DS.board.w / 2;
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, DS_OUT)} worldW={1920} shot="iq-default">
        <Room w={1920} wall="#e4dcfb" floor="#a7b4c9" />
        <L kind="bg"><Glow x={DS.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={dsNeon} />
        <Fl now={now} n={45} f={DS.flow} />
        <P>
          <rect x={130} y={672} width={636} height={88} rx={20} fill="#ff8a7c" /><rect x={116} y={764} width={664} height={56} rx={16} fill="#ff8a7c" /><path d={`M 180 820 L 180 ${FEET - 4} M 716 820 L 716 ${FEET - 4}`} strokeWidth={19} stroke="#6b7699" /><path d="M 342 676 L 342 818 M 554 676 L 554 818" strokeWidth={4} />
          <Card b={DS.board} /><T x={c0} y={150} t="MY MIND IS" size={44} c={PAL.navy} /><T x={c0} y={204} t="THE DEFAULT" size={44} c="#2f8f5b" o={0.25 + 0.75 * on(now, T9.dflt)} />
          {([["70", T9.w70, "#ffb52e"], ["100", T9.w100, "#4fc07f"], ["130", T9.w130, "#4d92f0"]] as const).map(([t, a, c], i) => { const k = on(now, a, 0.35); const y = 288 + i * 96; return <g key={t}><T x={904} y={y + 18} t={`IQ ${t}`} size={48} c={PAL.navy} anchor="start" /><rect x={1112} y={y - 30} width={122} height={60} rx={30} fill={k > 0.5 ? c : "#dfe5f5"} /><circle cx={1142 + 62 * k} cy={y} r={23} fill="#ffffff" /></g>; })}
          <path d={`M 960 572 L 936 ${FEET - 4} M 1176 572 L 1200 ${FEET - 4}`} strokeWidth={17} stroke="#8a5a35" />
        </P>
        <Ethan x={DS.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T9.own ? "worried" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.w70, T9.own - 0.1, "PICK ANY NUMBER", undefined], [T9.own, DF.from - 0.4, "EVERYONE FEELS NORMAL INSIDE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== G · CORNELL
const CR = { photo: { x: 250, y: 264, w: 236, h: 296 }, board: { x: 482, y: 92, w: 490, h: 440 }, kruger: 1176, uni: { x: 1590, y: 236, w: 400, h: 267 } } as const;
const crNeon = [phNeon("cr-photo", CR.photo, NEO.cyan), bNeon("cr-board", CR.board, NEO.pink), phNeon("cr-uni", CR.uni, NEO.gold)];
const crGate = mid(CR.board);
const CR_OUT: CamKey = [DG.from, 1.35, crGate.x, crGate.y];
const CornellG: React.FC<Now> = ({ now }) => {
  const c0 = crGate.x;
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, CR_OUT)} worldW={1920} shot="iq-cornell">
        <Room w={1920} wall="#e2f4d4" floor="#cf9b78" />
        <L kind="bg"><Glow x={CR.kruger} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={crNeon} />
        <Framed item={ARCHIVE.dunning} {...CR.photo} p={1} t={0} label="DAVID DUNNING" />
        <Framed item={ARCHIVE.cornellUris} {...CR.uni} p={1} t={0} label="CORNELL UNIVERSITY" />
        <P>
          <Card b={CR.board} /><Legs b={CR.board} />
          <circle cx={c0} cy={170} r={52} fill="#ffd23f" /><T x={c0} y={195} t="2" size={70} c={PAL.navy} />
          <T x={c0} y={302} t="DUNNING-KRUGER" size={48} c={PAL.navy} /><T x={c0} y={366} t="EFFECT" size={52} c={PAL.navy} />
          <T x={c0} y={476} t={now > T9.y1999 - 0.1 ? "1999" : "WHO FOUND IT?"} size={now > T9.y1999 - 0.1 ? 84 : 42} c="#2f6fd0" />
          <rect x={104} y={756} width={296} height={26} rx={8} fill="#b87842" /><path d={`M 134 782 L 134 ${FEET - 4} M 370 782 L 370 ${FEET - 4}`} strokeWidth={19} stroke="#8a5a35" />
          {[["#ff8a7c", 0], ["#8fb9f0", 1], ["#ffe27a", 2]].map(([c, i]) => <rect key={String(i)} x={156 + Number(i) * 10} y={732 - Number(i) * 25} width={180} height={25} rx={4} fill={String(c)} />)}
        </P>
        <Kruger x={CR.kruger} y={FEET} scale={CAST_S} facing={-1} expression="happy" leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <NameTag x={CR.kruger} y={122} name="JUSTIN KRUGER" p={box(now, T9.kruger)} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.dke, T9.dunning - 0.1, "DISCOVERY TWO", C_KEY], [T9.cornell, T9.y1999 - 0.05, "TWO PSYCHOLOGISTS, ONE IDEA", undefined]]} /></Screen>
    </>
  );
};

// ================================================================== H · ONE KEY
const KE = { l: { x: 420, y: 92, w: 350, h: 440 }, r: { x: 890, y: 92, w: 350, h: 440 }, ethan: 220 } as const;
const keNeon = [bNeon("ke-l", KE.l, NEO.orange), bNeon("ke-r", KE.r, NEO.blue)];
const keGate = mid(KE.r);
const KE_OUT: CamKey = [DH.from, 1.35, keGate.x, keGate.y];
const KeyH: React.FC<Now> = ({ now }) => {
  const open1 = now > T9.excel - 0.1; const open2 = now > T9.evaluate - 0.1;
  const k = ease(now, T9.often, T9.evaluate - 0.1);
  const kx = lerp(595, 1065, k); const ky = 656;
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, KE_OUT)} worldW={1920} shot="iq-key">
        <Room w={1920} wall="#fff1bf" floor="#93a9e0" />
        <L kind="bg"><Glow x={KE.ethan} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={keNeon} />
        <P>
          {([[KE.l, "DO THE TASK", open1], [KE.r, "JUDGE YOUR WORK", open2]] as const).map(([b, t, o]) => <g key={t}><Card b={b} fill={o ? "#e6f9ec" : "#ffffff"} /><T x={b.x + b.w / 2} y={164} t={t} size={t.length > 12 ? 33 : 42} c={PAL.navy} /><T x={b.x + b.w / 2} y={490} t={o ? "UNLOCKED" : "LOCKED"} size={44} c={o ? "#2f8f5b" : "#8a93b5"} /></g>)}
          <rect x={420} y={758} width={820} height={30} rx={9} fill="#c98b5c" /><path d={`M 470 788 L 470 ${FEET - 4} M 1190 788 L 1190 ${FEET - 4}`} strokeWidth={22} stroke="#8a5a35" />
          <g transform={`translate(${kx} ${ky}) rotate(${-90 + 8 * Math.sin(now * 2)})`}><circle cx={-54} r={42} fill="#ffd23f" /><circle cx={-54} r={17} fill="#fff1bf" /><path d="M -12 0 L 84 0 M 58 0 L 58 28 M 80 0 L 80 28" stroke={PAL.ink} strokeWidth={24} /><path d="M -12 0 L 84 0 M 58 0 L 58 28 M 80 0 L 80 28" stroke="#ffd23f" strokeWidth={16} /></g>
        </P>
        <Padlock x={595} y={328} p={open1 ? 0 : 1} s={1.7} /><Padlock x={1065} y={328} p={open2 ? 0 : 1} s={1.7} />
        <Tick x={595} y={328} ok p={box(now, T9.excel - 0.1)} s={2} /><Tick x={1065} y={328} ok p={box(now, T9.evaluate - 0.1)} s={2} />
        <Vol n={3} x={1450} y={FEET} scale={CAST_S} facing={-1} expression={open2 ? "happy" : "neutral"} leftArm={14 + 3 * Math.sin(now * 1.8)} rightArm={13} />
        <Ethan x={KE.ethan} y={FEET} scale={CAST_S} facing={1} expression={open2 ? "shock" : "neutral"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.excel, T9.often - 0.1, "THE SKILL TO DO IT WELL", undefined], [T9.often, DH.from - 0.4, "ONE KEY OPENS BOTH", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== I · TWO HILLS
const HI = { flow: { x: 330, y: 252, w: 470, h: 264 }, a: { x: 790, y: 838 }, b: { x: 1330, y: 748 } } as const;
const hiNeon = [frNeon("hi-flow", HI.flow, NEO.green), rectProp("hi-a", 790 - 168, 852, 336, 76, 18, NEO.orange), rectProp("hi-b", 1330 - 158, 810, 316, 76, 18, NEO.blue)];
const HI_OUT: CamKey = [DI.from, 1.45, HI.flow.x + 40, HI.flow.y + 60];
const HillsI: React.FC<Now> = ({ now }) => {
  const over = ease(now, T9.mastery - 0.1, T9.mastery + 0.5); const ex = ease(now, T9.under, T9.under + 0.6);
  const bar = (x: number, y: number, real: number, think: number, p: number) => <Icon x={x} y={y} p={p}><rect x={-100} y={-122} width={200} height={244} rx={18} fill="#ffffff" />{([["SKILL", real, "#4fc07f"], ["THINKS", think, "#ff8a5c"]] as const).map(([t, k, c], i) => <g key={t}><rect x={-72 + i * 82} y={74 - 172 * k} width={58} height={Math.max(4, 172 * k)} rx={6} fill={c} /><T x={-43 + i * 82} y={106} t={t} size={24} c={PAL.navy} /></g>)}</Icon>;
  return (
    <>
      <SafeShot now={now} keys={hold(DH.to, DI.from, HI_OUT)} worldW={1920} shot="iq-hills">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={1300} fill="#c9ecff" /><Glow x={1330} y={330} r={460} o={0.9} c="#fff3b8" />
          <path d="M 940 1200 L 1130 800 Q 1180 744 1330 744 Q 1480 744 1530 800 L 1720 1200 Z" fill="#a9b6cf" stroke={PAL.ink} strokeWidth={2.6} />
          <path d={`M -100 ${FEET - 6} L 540 ${FEET - 6} Q 640 834 790 834 Q 940 834 1040 ${FEET - 6} L 2020 ${FEET - 6} L 2020 1200 L -100 1200 Z`} fill="#8fd18a" stroke={PAL.ink} strokeWidth={2.6} />
        </L>
        <NeonGroup props={hiNeon} />
        <Fl now={now} n={46} f={HI.flow} />
        <P><rect x={790 - 152} y={866} width={304} height={48} rx={12} fill="#fff2a8" /><T x={790} y={901} t="KNOWS A LITTLE" size={29} c={PAL.navy} /><rect x={1330 - 142} y={824} width={284} height={48} rx={12} fill="#d5e6ff" /><T x={1330} y={859} t="TRUE EXPERT" size={33} c={PAL.navy} /></P>
        <Vol n={1} x={HI.a.x} y={HI.a.y} scale={1.3} facing={1} expression="happy" leftArm={now > T9.mastery - 0.2 && now < T9.experts ? 150 + 6 * Math.sin(now * 7) : 14} rightArm={now > T9.mastery - 0.2 && now < T9.experts ? 150 - 6 * Math.sin(now * 7) : 14} />
        <Vol n={2} x={HI.b.x} y={HI.b.y} scale={1.3} facing={-1} expression={now > T9.experts ? "worried" : "neutral"} leftArm={14} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <Bubble x={790} y={174} t="Mastered it!" p={box(now, T9.mastery - 0.4, T9.experts + 1.4)} tx={790} ty={308} size={36} />
        <Bubble x={1330} y={112} t={"So much I|don't know..."} p={box(now, T9.aware, DI.from - 0.4)} tx={1330} ty={238} size={34} />
        {bar(1062, 520, 0.22, 0.22 + 0.7 * over, box(now, T9.little + 0.8))}
        {bar(1610, 420, 0.92, 0.92 - 0.36 * ex, box(now, T9.experts + 0.4))}
        <HostR now={now} x={240} f={1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.mastery, T9.experts - 0.1, "TOP OF A VERY SMALL HILL", C_WARN], [T9.under, DI.from - 0.4, "EXPERTS SELL THEMSELVES SHORT", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== J · THE DEBATE
const DB9 = { board: { x: 520, y: 84, w: 700, h: 530 }, doc: 284, vol: 1452 } as const;
const dbNeon = [bNeon("db-board", DB9.board, NEO.purple)];
const dbGate = mid(DB9.board);
const DB_OUT: CamKey = [DJ.from, 1.3, dbGate.x, dbGate.y];
const DebateJ: React.FC<Now> = ({ now }) => {
  const k = ease(now, DI.to, DI.to + 1.2);
  return (
    <>
      <SafeShot now={now} keys={hold(DI.to, DJ.from, DB_OUT)} worldW={1920} shot="iq-debate">
        <Room w={1920} wall="#d8e6fb" floor="#d8a47f" />
        <L kind="bg"><Glow x={DB9.doc} y={460} r={400} o={0.9} c="#ffffff" /><Glow x={DB9.vol} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={dbNeon} />
        <P>
          <Card b={DB9.board} /><Legs b={DB9.board} />
          <T x={870} y={150} t="REAL, OR AN ILLUSION?" size={46} c={PAL.navy} />
          <path d="M 600 196 L 600 532 L 1150 532" fill="none" strokeWidth={7} />
          <path d={`M 624 504 L ${lerp(624, 1126, k)} ${lerp(504, 226, k)}`} strokeWidth={13} stroke="#4fc07f" /><path d={`M 624 330 L ${lerp(624, 1126, k)} ${lerp(330, 262, k)}`} strokeWidth={13} stroke="#ff8a5c" />
          <T x={700} y={288} t="SELF-RATING" size={30} c="#d9622b" /><T x={1010} y={446} t="REAL SCORE" size={30} c="#2f8f5b" />
          <T x={870} y={586} t="LOW SKILL TO HIGH SKILL" size={30} c={PAL.navy} />
        </P>
        <Doctor x={DB9.doc} y={FEET} scale={CAST_S} facing={1} expression="neutral" leftArm={13} rightArm={14 + 3 * Math.sin(now * 2)} />
        <Vol n={2} x={DB9.vol} y={FEET} scale={CAST_S} facing={-1} expression="worried" leftArm={14 + 3 * Math.sin(now * 2 + 1)} rightArm={13} />
        <Bubble x={270} y={104} t="It's real." p={box(now, T9.argue + 0.4, DJ.from - 0.4)} tx={284} ty={194} size={38} />
        <Bubble x={1540} y={104} t="Partly statistics." p={box(now, T9.illusion - 0.2, DJ.from - 0.4)} tx={1470} ty={194} size={36} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.argue, T9.debate - 0.1, "SCIENTISTS DISAGREE", undefined], [T9.debate, DJ.from - 0.4, "THE DEBATE IS STILL GOING", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== K · FLYNN
const FY = { photo: { x: 270, y: 266, w: 270, h: 296 }, board: { x: 500, y: 84, w: 640, h: 500 }, ethan: 1340, card: { x: 1560, y: 92, w: 270, h: 380 } } as const;
const fyNeon = [phNeon("fy-photo", FY.photo, NEO.purple), bNeon("fy-board", FY.board, NEO.gold), bNeon("fy-card", FY.card, NEO.cyan)];
const fyGate = mid(FY.card);
const FY_OUT: CamKey = [DK.from, 1.4, fyGate.x - 60, fyGate.y + 40];
const FlynnK: React.FC<Now> = ({ now }) => {
  const c0 = FY.board.x + FY.board.w / 2; const kx = fyGate.x;
  const p1 = page(now, DJ.from - 1, T9.fe - 0.15); const p2 = page(now, T9.fe - 0.15, T9.looked); const p3 = page(now, T9.looked);
  const sun = (r: number) => <><circle r={r} fill="#ffd23f" />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M 0 ${-r * 1.22} L 0 ${-r * 1.56}`} transform={`rotate(${i * 36 + now * 14})`} strokeWidth={r * 0.15} stroke="#ffb52e" />)}</>;
  return (
    <>
      <SafeShot now={now} keys={hold(DJ.to, DK.from, FY_OUT)} worldW={1920} shot="iq-flynn">
        <Room w={1920} wall="#ffe7dc" floor="#7fc2b4" />
        <L kind="bg"><Glow x={FY.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={fyNeon} />
        <Framed item={ARCHIVE.flynn2001} {...FY.photo} p={1} t={0} label="JAMES FLYNN" />
        <P>
          <Card b={FY.board} /><Legs b={FY.board} />
          {p1 > 0.01 && <g opacity={p1}><g transform={`translate(${c0} 270)`}>{sun(74)}</g><T x={c0} y={462} t="A HOPEFUL" size={58} c={PAL.navy} /><T x={c0} y={530} t="DISCOVERY" size={58} c="#2f8f5b" /></g>}
          {p2 > 0.01 && <g opacity={p2}><circle cx={c0} cy={184} r={56} fill="#ffd23f" /><T x={c0} y={210} t="3" size={74} c={PAL.navy} /><T x={c0} y={344} t="THE FLYNN" size={70} c={PAL.navy} /><T x={c0} y={424} t="EFFECT" size={70} c={PAL.navy} /><T x={c0} y={520} t="1980S" size={48} c="#2f6fd0" o={on(now, T9.fe + 1.1)} /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c0} y={150} t="DECADES OF TESTS" size={48} c={PAL.navy} />{Array.from({ length: 8 }, (_, i) => { const q = pop(now, T9.looked - 0.1 + i * 0.14); return q > 0.02 ? <g key={i} transform={`translate(${c0 - 216 + (i % 4) * 144} ${270 + Math.floor(i / 4) * 184}) scale(${Math.min(1.04, q)})`}><path d="M -58 -56 L -20 -56 L -8 -40 L 58 -40 L 58 64 L -58 64 Z" fill={["#ffe3a8", "#d5e6ff", "#d8f5e6", "#ffd0dc"][i % 4]} /><T x={0} y={24} t={`${1910 + i * 10}S`} size={30} c={PAL.navy} /></g> : null; })}</g>}
          <Card b={FY.card} fill="#fffaf0" /><T x={kx} y={148} t="RECORDS" size={42} c={PAL.navy} />
          {[0, 1, 2].map((i) => <g key={i}><rect x={kx - 104} y={174 + i * 92} width={208} height={80} rx={8} fill="#c9a27a" /><rect x={kx - 44} y={188 + i * 92} width={88} height={28} rx={5} fill="#ffffff" /><path d={`M ${kx - 24} ${236 + i * 92} L ${kx + 24} ${236 + i * 92}`} strokeWidth={9} /></g>)}
        </P>
        <Ethan x={FY.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T9.looked ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1816} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.third, T9.fe - 0.1, "DISCOVERY THREE", C_KEY], [T9.flynn, T9.looked - 0.1, "A POLITICAL SCIENTIST", undefined], [T9.records, DK.from - 0.4, "HE FOLLOWED THE RECORDS", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== M · RISING
const RI = { flow: { x: 336, y: 256, w: 490, h: 276 }, board: { x: 676, y: 84, w: 580, h: 530 }, ethan: 1454 } as const;
const riNeon = [frNeon("ri-flow", RI.flow, NEO.gold), bNeon("ri-board", RI.board, NEO.green)];
const RI_OUT: CamKey = [DM.from, 1.45, RI.flow.x + 40, RI.flow.y + 60];
const RiseM: React.FC<Now> = ({ now }) => {
  const c0 = RI.board.x + RI.board.w / 2;
  return (
    <>
      <SafeShot now={now} keys={hold(DK.to, DM.from, RI_OUT)} worldW={1920} shot="iq-rise">
        <Room w={1920} wall="#dcefff" floor="#a5c987" />
        <L kind="bg"><Glow x={RI.ethan} y={460} r={420} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={riNeon} />
        <Fl now={now} n={47} f={RI.flow} />
        <P>
          <Card b={RI.board} /><Legs b={RI.board} /><T x={c0} y={150} t="RAW SCORES" size={46} c={PAL.navy} />
          <path d="M 716 546 L 1216 546" strokeWidth={7} />
          {Array.from({ length: 6 }, (_, i) => { const k = ease(now, T9.raw + i * 0.4, T9.raw + 0.4 + i * 0.4); const h = 90 + i * 48; const p = pop(now, T9.pts + i * 0.16); return <g key={i}><rect x={728 + i * 82} y={543 - h * k} width={66} height={Math.max(1, h * k)} rx={6} fill={["#8fb9f0", "#7fcfc4", "#8edb9a", "#c6df77", "#ffd23f", "#ffb52e"][i]} />{p > 0.02 && i > 0 && <T x={761 + i * 82} y={526 - h + 46} t="+3" size={36 * Math.min(1.05, p)} c={PAL.navy} />}</g>; })}
          <T x={c0} y={594} t="DECADE AFTER DECADE" size={34} c="#2f6fd0" o={on(now, T9.gen)} />
          <rect x={110} y={756} width={450} height={26} rx={9} fill="#c98b5c" /><path d={`M 150 782 L 150 ${FEET - 4} M 520 782 L 520 ${FEET - 4}`} strokeWidth={19} stroke="#8a5a35" />
          <g transform="translate(336 688)"><circle r={56} fill="#8fd3f4" /><path d="M -46 -20 Q -18 -44 6 -26 Q 14 -4 -12 2 Q -30 12 -44 -2 Z M 10 16 Q 34 -2 46 12 Q 38 40 14 40 Q 2 30 10 16 Z" fill="#7ccf72" strokeWidth={2} /><path d="M 0 56 L 0 66 M -34 68 L 34 68" strokeWidth={10} stroke="#8a5a35" /></g>
        </P>
        <Ethan x={RI.ethan} y={FEET} scale={CAST_S} facing={-1} expression={now > T9.pts ? "shock" : "happy"} leftArm={14 + 3 * Math.sin(now * 1.6)} rightArm={13} />
        <HostR now={now} x={1820} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.gen, T9.pts - 0.1, "GENERATION AFTER GENERATION", undefined], [T9.pts, DM.from - 0.4, "ABOUT 3 POINTS PER DECADE", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== N · RECENTER
const TU = { ethan: 226, board: { x: 440, y: 84, w: 760, h: 530 }, card: { x: 1470, y: 92, w: 350, h: 360 } } as const;
const tuNeon = [bNeon("tu-board", TU.board, NEO.cyan), bNeon("tu-card", TU.card, NEO.orange)];
export const TUNE_GATE: Fr = mid(TU.card);
export const TUNE_KEYS: readonly CamKey[] = [[DM.to, 1.0, 960, 540], [TUNE_OUT.from - 0.6, 1.0, 960, 540], [TUNE_OUT.from, 1.4, TUNE_GATE.x - 60, TUNE_GATE.y + 40]];
export const TuneN: React.FC<Now> = ({ now }) => {
  const c0 = TU.board.x + TU.board.w / 2; const kx = TUNE_GATE.x;
  const back = ease(now, T9.recal, T9.recal + 0.7);
  const v = lerp(0, 24, ease(now, DM.to - 0.3, T9.recal - 0.3)) * (1 - back);
  const done = back > 0.6;
  return (
    <>
      <SafeShot now={now} keys={TUNE_KEYS} worldW={1920} shot="iq-tune">
        <Room w={1920} wall="#f0e4ff" floor="#e0a78a" />
        <L kind="bg"><Glow x={TU.ethan} y={460} r={400} o={0.9} c="#ffffff" /></L>
        <NeonGroup props={tuNeon} />
        <P>
          <Card b={TU.board} /><Legs b={TU.board} />
          <T x={c0} y={146} t={done ? "BACK TO THE MIDDLE" : "THE AVERAGE DRIFTS UP"} size={44} c={done ? "#2f8f5b" : "#d8342c"} />
          <g transform={`translate(${c0} 480)`}>
            <path d="M -270 0 A 270 270 0 0 1 270 0 Z" fill="#f7f9ff" strokeWidth={5} />
            <path d="M -40 -222 A 226 226 0 0 1 40 -222" fill="none" stroke="#4fc07f" strokeWidth={36} strokeLinecap="butt" />
            {[-60, -30, 0, 30, 60].map((d) => <path key={d} d="M 0 -262 L 0 -232" transform={`rotate(${d})`} strokeWidth={8} />)}
            {([["70", -60], ["85", -30], ["100", 0], ["115", 30], ["130", 60]] as const).map(([t, d]) => <T key={t} x={178 * Math.sin((d * Math.PI) / 180)} y={-178 * Math.cos((d * Math.PI) / 180) + 14} t={t} size={36} c={PAL.navy} />)}
            <g transform={`rotate(${v + 0.8 * Math.sin(now * 9)})`}><path d="M -11 0 L 0 -140 L 11 0 Z" fill="#ff5d5d" /></g><circle r={24} fill={PAL.ink} />
          </g>
          <rect x={c0 - 130} y={520} width={260} height={66} rx={18} fill={done ? "#8edb9a" : "#ffd23f"} /><T x={c0} y={565} t="RECALIBRATE" size={31} c={PAL.navy} />
          <Card b={TU.card} fill="#ffffff" /><T x={kx} y={158} t="THE TEST" size={46} c={PAL.navy} />
          <rect x={kx - 118} y={186} width={236} height={150} rx={10} fill={done ? "#d8f5e6" : "#eef1f9"} />{[0, 1, 2].map((i) => <g key={i}><rect x={kx - 96} y={206 + i * 42} width={26} height={26} rx={5} fill={done ? "#4fc07f" : "#ffffff"} /><path d={`M ${kx - 50} ${219 + i * 42} L ${kx + 94} ${219 + i * 42}`} strokeWidth={9} stroke="#8a93b5" /></g>)}
          <T x={kx} y={388} t={done ? "MADE HARDER" : "TOO EASY NOW"} size={36} c={done ? "#2f8f5b" : "#d8342c"} /><T x={kx} y={432} t="AVERAGE = 100" size={34} c="#2f6fd0" o={on(now, T9.avg100)} />
        </P>
        <Ethan x={TU.ethan} y={FEET} scale={CAST_S} facing={1} expression={done ? "happy" : "worried"} leftArm={13} rightArm={14 + 3 * Math.sin(now * 1.6)} />
        <HostR now={now} x={1812} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.somuch, T9.recal - 0.1, "THE SCALE KEEPS SLIPPING", C_WARN], [T9.keep, TUNE_OUT.from - 0.4, "HARDER TEST, SAME 100", C_KEY]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
export const ACT9_SCENES = [
  crossScene("iq-dive-lawyer", COURT_OUT.from, COURT_OUT.to, { outer: CourtM, inner: MirrorA, portal: g(COURT_KEYS, COURT_OUT.from, COURT_GATE), flash: null }),
  mkScene("iq-mirror", COURT_OUT.to, DA.from, MirrorA),
  dive("iq-dive-crown", DA, MirrorA, KitB, MI_OUT, MI.flow), mkScene("iq-kit", DA.to, DB.from, KitB),
  dive("iq-dive-porch", DB, KitB, DoorsC, KI_OUT, KI.flow), mkScene("iq-doors", DB.to, DC.from, DoorsC),
  dive("iq-dive-door", DC, DoorsC, GalleryD, DO_OUT, doGate), mkScene("iq-gallery", DC.to, DD.from, GalleryD),
  dive("iq-dive-ross", DD, GalleryD, ConsensusE, GA_OUT, gaGate), mkScene("iq-consensus", DD.to, DE.from, ConsensusE),
  dive("iq-dive-crowd", DE, ConsensusE, DefaultF, FC_OUT, fcGate), mkScene("iq-default", DE.to, DF.from, DefaultF),
  dive("iq-dive-train", DF, DefaultF, CornellG, DS_OUT, DS.flow), mkScene("iq-cornell", DF.to, DG.from, CornellG),
  dive("iq-dive-1999", DG, CornellG, KeyH, CR_OUT, crGate), mkScene("iq-key", DG.to, DH.from, KeyH),
  dive("iq-dive-lock", DH, KeyH, HillsI, KE_OUT, keGate), mkScene("iq-hills", DH.to, DI.from, HillsI),
  dive("iq-dive-peak", DI, HillsI, DebateJ, HI_OUT, HI.flow), mkScene("iq-debate", DI.to, DJ.from, DebateJ),
  dive("iq-dive-chart", DJ, DebateJ, FlynnK, DB_OUT, dbGate), mkScene("iq-flynn", DJ.to, DK.from, FlynnK),
  dive("iq-dive-records", DK, FlynnK, RiseM, FY_OUT, fyGate), mkScene("iq-rise", DK.to, DM.from, RiseM),
  dive("iq-dive-family", DM, RiseM, TuneN, RI_OUT, RI.flow), mkScene("iq-tune", DM.to, TUNE_OUT.from, TuneN),
];

export const ACT9_SFX: SfxCue[] = [
  cue(COURT_OUT.from, "whoosh"), cue(T9.wait - 0.6, "pop"), cue(T9.genius, "pop-small"), cue(T9.hd, "camera-shutter", 0.4), cue(T9.ultra, "sparkle-twinkle", 0.35), cue(T9.crisp, "pop"), cue(DA.from, "whoosh"),
  cue(T9.wisdom + 0.25, "click"), cue(T9.emo + 0.25, "pop-small"), cue(T9.peace + 0.25, "pop"), cue(T9.orbit, "swipe", 0.45), cue(T9.struggle, "power-down", 0.4), cue(T9.hurt, "knock", 0.35), cue(DB.from, "whoosh"),
  cue(T9.back + 0.3, "swipe", 0.4), cue(T9.d70, "pop"), cue(T9.d100, "pop-small"), cue(T9.d130, "pop"), cue(T9.d160, "ding", 0.4), cue(DC.from, "whoosh"),
  ...[0, 1, 2].map((i) => cue(T9.three + i * 0.45, i % 2 ? "pop-small" : "pop")), cue(T9.tie, "swipe", 0.4), cue(DD.from, "whoosh"),
  cue(T9.fce, "pop"), cue(T9.ross, "click"), cue(T9.y1977, "marker", 0.4), cue(T9.over - 0.8, "swipe", 0.4), cue(T9.think, "pop-small"), cue(T9.same, "boing", 0.35), cue(DE.from, "whoosh"),
  cue(T9.w70, "click"), cue(T9.w100, "click"), cue(T9.w130, "click"), cue(T9.dflt, "ding", 0.4), cue(DF.from, "whoosh"),
  cue(T9.dke, "pop"), cue(T9.dunning, "camera-shutter", 0.4), cue(T9.kruger, "pop-small"), cue(T9.y1999, "marker", 0.4), cue(DG.from, "whoosh"),
  cue(T9.excel - 0.1, "clink", 0.4), cue(T9.often, "swipe", 0.4), cue(T9.evaluate - 0.1, "clink", 0.4), cue(T9.evaluate + 0.4, "pop"), cue(DH.from, "whoosh"),
  cue(T9.little + 0.8, "pop-small"), cue(T9.mastery - 0.4, "pop"), cue(T9.mastery + 0.2, "swipe", 0.35), cue(T9.experts + 0.4, "click"), cue(T9.aware, "pop"), cue(T9.under, "power-down", 0.35), cue(DI.from, "whoosh"),
  cue(T9.argue + 0.4, "pop"), cue(T9.illusion - 0.2, "pop-small"), cue(T9.debate, "click"), cue(DJ.from, "whoosh"),
  cue(T9.hope, "heavenly-shimmer", 0.3), cue(T9.fe, "pop"), cue(T9.flynn, "camera-shutter", 0.4), cue(T9.looked, "swipe", 0.4), ...[1, 3, 5].map((i) => cue(T9.looked - 0.1 + i * 0.14, i % 4 === 1 ? "pop-small" : "click")), cue(DK.from, "whoosh"),
  cue(T9.raw + 0.2, "pop-small"), cue(T9.raw + 1.2, "pop"), cue(T9.gen, "swipe", 0.35), cue(T9.pts, "ding", 0.4), cue(T9.many, "pop-small"), cue(DM.from, "whoosh"),
  cue(T9.somuch + 0.2, "squeak", 0.3), cue(T9.recal, "clank", 0.4), cue(T9.recal + 0.6, "click"), cue(T9.avg100, "pop"),
];
