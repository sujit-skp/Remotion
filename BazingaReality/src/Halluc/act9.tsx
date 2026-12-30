// Story 18.3 · ACT 9 = PART 9, LEVEL EIGHT and the end ("Which brings us to the summit…" → "…the levels of dark manipulation.")
//  A  THE SUMMIT — everything you experience is a controlled hallucination → through the door →
//  B  ANIL SETH — an older phrase, the person who made it famous (photo) → through the book →
//  C  THE VAULT — no sun, no music, no rain, only impulses → into the brain →
//  D  THE PREDICTION MACHINE — top-down best guesses, corrected by the senses (Flow s51) → through the projection →
//  F  THE BALLOON — a guess tied to the senses, then it breaks loose (the five causes of this film) → through the board →
//  G  CONTROLLED / UNCONTROLLED — Seth's pair (photo) →
//  H  THE MUG — Ethan pokes it, the Pink Brain sips (Flow s52) →
//  I  THE WORLD IS REAL — mug, floor, people; a collaboration (Flow s53) →
//  J  A GROUNDED NOTE — what is common → L  THE DOCTOR — what is worth talking over (Flow s54) →
//  M  TWO MORE RIDES — steered, or off the leash (Flow s55) → N  THE TWO VIDEOS (end screen).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { BOOK, HEART, Row, STORY_KEYS, STORY_OUT, StoryJ } from "./act8";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bubble, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Fr, Now, Room, Tick, box, frNeon } from "./lib/base";
import { Seat, cue } from "./lib/cards";
import { Brain, CAST_S, Doctor, Ethan, PAL, Toon } from "./lib/cast";
import { Mug, T } from "./lib/common";
import { ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, circleProp, pathProp } from "./lib/neon";
import { CLIMB, Climb, LV, MUG, MugRoom, MugTable, VAULT, Vault, stepTop, stepX } from "./lib/places";
import { mkScene } from "./lib/scene";
import { Card, D, HostR, P, bNeon, gr, hold, mid, page, phNeon } from "./lib/stage";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const S = STORY_OUT.from;
const a9 = (p: string, k = S) => at(p, k);
const e9 = (p: string, k = S) => endOf(p, k);
const T9 = {
  sum: a9("the summit"), eight: a9("Level Eight"), ties: a9("ties all"), every: a9("everything you"), contr: a9("a controlled hallucination"), contrEnd: e9("a controlled hallucination"),
  phrase: a9("The phrase itself"), older: a9("older, but"), famous: a9("made it famous"), brit: a9("British neuroscientist"), seth: a9("Anil Seth"), y2021: a9("the 2021 book"), being: a9("Being You"), pp: a9("predictive processing"), ppEnd: e9("predictive processing"),
  stop: a9("Stop and think"), seal: a9("It is sealed"), vault: a9("bony vault"), sun: a9("a ray of"), music: a9("a note of"), rain: a9("a drop of"), all: a9("All it ever"), bill: a9("billions of"), amb: a9("ambiguous electrical"), nerves: a9("sensory nerves"), nervesEnd: e9("sensory nerves"),
  sense: a9("To make sense"), mach: a9("prediction machine"), inst: a9("Instead of"), bot: a9("from the bottom"), top: a9("projects top"), guess: a9("best guesses"), then: a9("and then uses"), corr: a9("correct its"), mistEnd: e9("its mistakes"),
  tight: a9("are tightly"), anch: a9("anchored and"), sig: a9("sensory signals"), norm: a9("normal perception"), loose: a9("break loose"), red: a9("a red ping"), sw: a9("a sleep switch"), cort: a9("a starved"), rob: a9("a delayed"), grief: a9("or the ache"), hall: a9("a hallucination", a9("or the ache")), hallEnd: e9("a hallucination", a9("or the ache")),
  puts: a9("As Seth puts"), p1: a9("perception is simply"), p1c: a9("a controlled", a9("perception is simply")), p2: a9("and hallucination is"), p2u: a9("uncontrolled perception"), p2End: e9("uncontrolled perception"),
  stares: a9("Ethan stares"), pokes: a9("slowly pokes"), wait: a9("Wait. So"), sip: a9("sips from"), acc: a9("A very accurate"), drop: a9("Please dont drop"), hot: a9("hot coffee"), lapEnd: e9("is also very accurate"),
  real: a9("That doesnt mean"), mug: a9("The mug is"), floor: a9("the floor beneath"), ppl: a9("and the people"), means: a9("What it means"), coll: a9("living collaboration"), there: a9("what is out there", a9("living collaboration")), exp: a9("what your brain expects"), findEnd: e9("expects to find"),
  note: a9("One important"), edge: a9("sleep edge"), par: a9("pareidolia, and"), gp: a9("grief presences"), comm: a9("common parts"), commEnd: e9("normal human neuroscience"),
  any: a9("any hallucination"), pers: a9("persistent, frightening"), fri: a9("frightening, or"), inter: a9("interfering with"), worth: a9("always worth"), brok: a9("not because you"), organ: a9("a physical organ"), treat: a9("very treatable"), treatEnd: e9("very treatable"),
  see: a9("And if you"), eyes: a9("fooling your"), steer: a9("deliberately steered"), leash: a9("completely off"), sleep: a9("the leash during"), sleepEnd: e9("leash during sleep"), two: a9("two more videos"), dream: a9("the seven levels"), dark: a9("the levels of dark"), end: e9("dark manipulation"),
};
export const ACT9_END = T9.end + 2.6;
const DA = STORY_OUT, DB = D(T9.contrEnd), DC = D(T9.ppEnd), DE = D(T9.nervesEnd), DF = D(T9.mistEnd), DG = D(T9.hallEnd), DH = D(T9.p2End), DI = D(T9.lapEnd), DJ = D(T9.findEnd), DL = D(T9.commEnd), DM = D(T9.treatEnd), DN = D(T9.sleepEnd, 0.75);

const FLOW_R: Fr = { x: 1590, y: 262, w: 480, h: 270 };
const HOST_X = 1770;
const FLOW_OUT = (t: number): CamKey => [t, 1.5, FLOW_R.x - 160, FLOW_R.y + 110];

// ================================================================== A · THE SUMMIT
const DOOR: Fr = { x: stepX(8), y: stepTop(8) - 104, w: 96, h: 208 };
const SU_OUT: CamKey = [DB.from, 1.8, DOOR.x - 60, DOOR.y + 60];
const EB: Fr = { x: 84, y: 84, w: 860, h: 250 };
const suNeon = [bNeon("su-board", EB, NEO.pink)];
const SummitA: React.FC<Now> = ({ now }) => {
  const c = mid(EB), up = ease(now, T9.eight + 0.1, T9.eight + 0.8), k = ease(now, T9.ties - 0.3, T9.every - 0.2) * 7;
  const x = lerp(stepX(7), stepX(8), up), y = lerp(stepTop(7), stepTop(8), up) - 4 - 34 * Math.sin(Math.PI * up);
  return (
    <>
      <SafeShot now={now} keys={hold(DA.to, DB.from, SU_OUT)} worldW={1920} shot="hl-summit">
        <Climb now={now} lit={now > T9.eight ? 8 : 7} on={now > T9.eight ? 8 : 0} cloud={false} />
        <NeonGroup props={suNeon} />
        <P>
          {Array.from({ length: 7 }, (_, i) => { const q = pop(now, T9.ties - 0.3 + i * 0.16); return q > 0.01 && <g key={i} transform={`translate(${stepX(i + 1)} ${stepTop(i + 1) - 46}) scale(${Math.min(1.05, q)})`}><circle r={29} fill={LV[i]} /><path d="M -12 1 L -3 11 L 14 -10" fill="none" stroke="#ffffff" strokeWidth={6} /></g>; })}
          <Card b={EB} />
          <T x={c.x} y={k < 0.05 && now < T9.every ? 238 : 178} t={now < T9.eight - 0.1 ? "THE SUMMIT" : now < T9.every - 0.1 ? "ONE IDEA TIES THEM ALL" : "EVERYTHING YOU EXPERIENCE"} size={now < T9.eight - 0.1 ? 80 : 50} c={PAL.navy} />
          {k > 0.05 && <T x={c.x} y={280} t="?" size={90} c="#ffb9d2" o={1 - ease(now, T9.contr - 0.15, T9.contr - 0.02)} />}
          <T x={c.x} y={274} t="= CONTROLLED HALLUCINATION" size={46} c="#d8346e" o={ease(now, T9.contr - 0.05, T9.contr + 0.12)} />
        </P>
        <Ethan x={x} y={y} scale={lerp(0.8, 0.56, up)} facing={1} expression={now > T9.contr ? "shock" : "happy"} rightArm={14} leftArm={14} />
        <HostR now={now} x={CLIMB.host} y={FEET + 20} wow={now > T9.contr} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.eight + 0.1, T9.ties - 0.2, "LEVEL 8", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== B · ANIL SETH
const PB: Fr = { x: 540, y: 84, w: 680, h: 270 };
const SP: Fr = { x: 270, y: 262, w: 300, h: 330 };
const BK: Fr = { x: 1580, y: 262, w: 250, h: 330 };
const seNeon = [phNeon("sb-photo", SP, NEO.gold), bNeon("sb-board", PB, NEO.cyan), bNeon("sb-book", { x: BK.x - BK.w / 2, y: BK.y - BK.h / 2, w: BK.w, h: BK.h }, NEO.pink)];
const SB_OUT: CamKey = [DC.from, 1.6, BK.x - 160, BK.y + 100];
const SethB: React.FC<Now> = ({ now }) => {
  const c = mid(PB), ph = pop(now, T9.seth - 0.1), bk = pop(now, T9.y2021 - 0.1);
  return (
    <>
      <SafeShot now={now} keys={hold(DB.to, DC.from, SB_OUT)} worldW={1920} shot="hl-seth">
        <Room w={1920} wall="#ffe0c2" floor="#8fb7e8" />
        <NeonGroup props={seNeon} />
        {ph > 0.01 && <Framed item={ARCHIVE.seth2019} {...SP} p={ph} t={0} label="ANIL SETH" />}
        <P>
          {now < T9.seth + 0.1 && <><rect x={SP.x - SP.w / 2 - 14} y={SP.y - SP.h / 2 - 14} width={SP.w + 28} height={SP.h + 72} rx={8} fill="#ffffff" /><T x={SP.x} y={SP.y + 78} t="?" size={170} c="#ffd98a" /></>}
          <Card b={PB} /><T x={c.x} y={160} t="CONTROLLED" size={58} c="#d8346e" /><T x={c.x} y={228} t="HALLUCINATION" size={58} c="#d8346e" />
          <Row now={now} x={c.x} y={318} t={now > T9.famous - 0.1 ? T9.famous : T9.older} label={now > T9.famous - 0.1 ? "MADE FAMOUS BY…" : "AN OLDER PHRASE"} size={46} />
          <rect x={BK.x - BK.w / 2} y={BK.y - BK.h / 2} width={BK.w} height={BK.h} rx={12} fill="#fffaf0" />
          {bk > 0.01 ? <g transform={`translate(${BK.x} ${BK.y}) scale(${Math.min(1.03, bk)})`}><rect x={-125} y={-165} width={250} height={330} rx={12} fill="#ff8f6b" /><rect x={-125} y={-165} width={30} height={330} rx={10} fill="#e0704c" /><T x={14} y={-70} t="BEING" size={50} c="#ffffff" /><T x={14} y={-14} t="YOU" size={62} c="#ffffff" /><T x={14} y={62} t="ANIL SETH" size={30} c={PAL.navy} /><T x={14} y={130} t="2021" size={44} c={PAL.navy} /></g> : <T x={BK.x} y={BK.y + 60} t="?" size={170} c="#ffb9d2" />}
        </P>
        <Brain x={720} y={FEET} scale={1.35} mood="happy" leftArm={18} rightArm={18} />
        <Ethan x={1110} y={FEET} scale={1.22} facing={now > T9.y2021 ? 1 : -1} expression={now > T9.seth ? "happy" : "neutral"} leftArm={12} rightArm={12} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.brit, T9.seth - 0.1, "A BRITISH NEUROSCIENTIST"]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE DARK, BONY VAULT
const SKULL = "M 120 905 L 120 470 Q 120 100 450 100 Q 780 100 780 470 L 780 905 Z";
const NO: readonly Fr[] = [{ x: 870, y: 84, w: 200, h: 220 }, { x: 1140, y: 84, w: 200, h: 220 }, { x: 1410, y: 84, w: 200, h: 220 }];
const vaNeon = [pathProp("va-skull", "M 104 890 L 104 470 Q 104 84 450 84 Q 796 84 796 470 L 796 890", [104, 84, 692, 806], 1900, NEO.gold), ...NO.map((b, i) => bNeon(`va-no${i}`, b, [NEO.orange, NEO.pink, NEO.cyan][i]))];
const VB = { x: 450, y: 690, r: 150 };
const VA_OUT: CamKey = [DE.from, 1.6, VB.x + 40, VB.y - 40];
const SENSE = [[970, "#4d92f0"], [1190, "#ffb52e"], [1410, "#ff8fa8"]] as const;
const VaultC: React.FC<Now> = ({ now }) => {
  const ts = [T9.sun, T9.music, T9.rain], fl = ease(now, T9.all - 0.1, T9.all + 0.7);
  return (
    <>
      <SafeShot now={now} keys={hold(DC.to, DE.from, VA_OUT)} worldW={1920} shot="hl-bony">
        <Room w={1920} wall="#d3f0e4" floor="#f0b98f" />
        <NeonGroup props={vaNeon} />
        <P>
          <path d={SKULL} fill="#fff3d9" strokeWidth={4} /><path d="M 172 905 L 172 480 Q 172 156 450 156 Q 728 156 728 480 L 728 905 Z" fill="#7d6bd6" strokeWidth={3.4} />
          <path d="M 140 330 l 20 14 l -8 22 l 22 16 M 758 330 l -20 14 l 8 22 l -22 16 M 440 106 l 12 14 l -10 12 l 14 16" fill="none" strokeWidth={4} stroke="#c9a56a" />
          {SENSE.map(([x, c], i) => { const Y = 700 + i * 62, d = `M ${x} 610 L ${x} ${Y - 30} Q ${x} ${Y} ${x - 30} ${Y} L 742 ${Y}`; return <g key={x}>
            <path d={d} fill="none" strokeWidth={20} /><path d={d} fill="none" stroke="#fffaf0" strokeWidth={14} />{fl > 0.01 && <path d={d} fill="none" stroke={c} strokeWidth={9} strokeDasharray="18 34" strokeDashoffset={-now * (150 + i * 24)} opacity={fl} />}
            <circle cx={x} cy={550} r={64} fill="#fffaf0" />
            <g transform={`translate(${x} 550)`}>{i === 0 ? <><path d="M -44 0 Q 0 -42 44 0 Q 0 42 -44 0 Z" fill="#ffffff" /><circle r={16} fill="#4d92f0" /><circle r={7} fill={PAL.ink} /></> : i === 1 ? <path d="M -22 -10 Q -26 -46 6 -46 Q 34 -42 28 -8 Q 24 10 10 20 Q 8 42 -10 42 Q -24 38 -20 24 M -6 -12 Q -4 -28 10 -24 Q 16 -10 2 4" fill="#ffe0cf" strokeWidth={5} /> : <path d="M -28 40 L -34 -2 Q -34 -12 -24 -10 L -18 8 L -20 -34 Q -12 -46 -6 -34 L -2 -4 L 2 -42 Q 10 -52 16 -40 L 14 -2 L 22 -30 Q 32 -36 34 -24 L 28 12 Q 28 34 16 42 Z" fill="#ffe0cf" />}</g></g>; })}
          {NO.map((b, i) => { const m = mid(b), on = now > ts[i] - 0.1, q = pop(now, ts[i] - 0.1); return <g key={b.x}><Card b={b} />{!on ? <T x={m.x} y={m.y + 46} t="?" size={130} c="#c9d2e6" /> : <g transform={`translate(${m.x} ${m.y - 22}) scale(${Math.min(1.05, q)})`}>
            {i === 0 ? <>{Array.from({ length: 8 }, (_, j) => <path key={j} d="M 0 -50 L 0 -68" transform={`rotate(${j * 45})`} strokeWidth={9} stroke="#ffb52e" />)}<circle r={36} fill="#ffd23f" /></> : i === 1 ? <path d="M -22 44 L -22 -44 L 40 -58 L 40 30" fill="none" strokeWidth={9} /> : <><path d="M -52 8 Q -64 -26 -32 -30 Q -18 -62 14 -44 Q 46 -54 50 -20 Q 70 -10 56 8 Z" fill="#dff0ff" />{[-30, 0, 30].map((d) => <path key={d} d={`M ${d} 24 q -11 18 0 26 q 11 -8 0 -26 Z`} fill="#4d92f0" strokeWidth={2} />)}</>}
            {i === 1 && <><ellipse cx={-34} cy={46} rx={17} ry={13} fill="#8b6fd0" /><ellipse cx={28} cy={32} rx={17} ry={13} fill="#8b6fd0" /></>}
          </g>}<T x={m.x} y={b.y + 200} t={["SUNLIGHT", "MUSIC", "RAIN"][i]} size={34} c={PAL.navy} o={on ? 1 : 0} /></g>; })}
        </P>
        <Brain x={VB.x} y={FEET} scale={1.45} mood={now > T9.amb ? "worried" : "neutral"} leftArm={18} rightArm={18} />
        {NO.map((b, i) => <Tick key={b.x} x={b.x + b.w - 26} y={b.y + 26} p={box(now, ts[i] + 0.35)} s={0.8} />)}
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[DC.to + 0.05, T9.vault - 0.9, "PREDICTIVE PROCESSING", C_KEY], [T9.vault - 0.8, T9.sun - 0.4, "A DARK, BONY VAULT"], [T9.bill, T9.nerves - 0.1, "BILLIONS OF ELECTRICAL IMPULSES", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE PREDICTION MACHINE
const GB: Fr = { x: 486, y: 84, w: 400, h: 256 };
const pmNeon = [bNeon("pm-board", GB, NEO.cyan)];
const PM_OUT: CamKey = [DF.from, 1.5, VAULT.flow.x, VAULT.flow.y + 60];
const MachineD: React.FC<Now> = ({ now }) => {
  const c = mid(GB), p0 = page(now, DE.from - 1, T9.inst - 0.1), p1 = page(now, T9.inst - 0.1, T9.top - 0.2), p2 = page(now, T9.top - 0.2, T9.then - 0.1), p3 = page(now, T9.then - 0.1);
  const arrow = (x: number, y: number, r: number, f: string) => <path d="M -20 40 L -20 -8 L -44 -8 L 0 -54 L 44 -8 L 20 -8 L 20 40 Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={f} />;
  return (
    <>
      <SafeShot now={now} keys={hold(DE.to, DF.from, PM_OUT)} worldW={1920} shot="hl-machine">
        <Vault now={now} />
        <NeonGroup props={pmNeon} />
        <P>
          <Card b={GB} />
          {p0 > 0.01 && <g opacity={p0}><T x={c.x} y={172} t="MAKE SENSE" size={46} c={PAL.navy} /><T x={c.x} y={228} t="OF THIS" size={46} c={PAL.navy} /><T x={c.x} y={314} t="?" size={84} c="#8fd8e6" /></g>}
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={142} t="BOTTOM-UP" size={48} c={PAL.navy} />{arrow(c.x, 226, 0, "#c3cbdd")}<T x={c.x} y={322} t="JUST WAITING" size={36} c="#b23a2a" /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={142} t="TOP-DOWN" size={52} c={PAL.navy} />{arrow(c.x, 212, 180, "#ffb52e")}<Row now={now} x={c.x} y={322} t={T9.guess} label="BEST GUESSES" size={42} c="#c25a12" /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c.x} y={142} t="CHECK + FIX" size={48} c={PAL.navy} />{arrow(c.x - 62, 216, 180, "#ffb52e")}{arrow(c.x + 62, 222, 0, "#5fc980")}<T x={c.x} y={322} t="GUESS / SENSES" size={36} c="#1f7a4d" /></g>}
        </P>
        <Brain x={VAULT.brain} y={FEET - 4} scale={1.75} mood={p1 > 0.5 ? "neutral" : now > T9.top ? "happy" : "worried"} leftArm={24} rightArm={now > T9.top ? 74 + 6 * Math.sin(now * 5) : 24} />
        <HostR now={now} x={1740} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.mach - 0.4, T9.inst - 0.1, "A RELENTLESS PREDICTION MACHINE", C_KEY], [T9.then, DF.from - 0.2, "THE SENSES CORRECT ITS MISTAKES", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== F · THE BALLOON
const BB: Fr = { x: 560, y: 84, w: 1040, h: 290 };
const baNeon = [bNeon("ba-board", BB, NEO.purple)];
const BA_OUT: CamKey = [DG.from, 1.5, 780, 370];
const BalloonF: React.FC<Now> = ({ now }) => {
  const c = mid(BB), brk = ease(now, T9.loose, T9.loose + 0.5), nrm = now > T9.norm - 0.1;
  const p1 = page(now, DF.from - 1, T9.loose - 0.35), p2 = page(now, T9.loose - 0.35, T9.red - 0.2), p3 = page(now, T9.red - 0.2);
  const bx = 310 + (6 + 30 * brk) * Math.sin(now * (1.4 + brk)), by = 330 - 90 * brk + 8 * Math.sin(now * 2);
  const icon = (i: number, t: number, label: string, el: React.ReactNode) => { const x = BB.x + 104 + i * 208, q = pop(now, t - 0.1); return <g key={label}>{q > 0.01 ? <g transform={`translate(${x} 160) scale(${Math.min(1.05, q)})`}>{el}</g> : <T x={x} y={188} t="?" size={80} c="#c5b8f5" />}<T x={x} y={258} t={label} size={30} c={PAL.navy} o={ease(now, t - 0.1, t + 0.1)} /></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DF.to, DG.from, BA_OUT)} worldW={1920} shot="hl-balloon">
        <Room w={1920} wall="#c9ecff" floor="#a5dfae" />
        <NeonGroup props={baNeon} />
        <P>
          <path d={brk < 0.02 ? `M ${bx} ${by + 158} Q ${bx + 10} 640 310 806` : `M ${bx} ${by + 158} q ${26 * Math.sin(now * 3)} 70 ${-14 * Math.sin(now * 2)} 150`} fill="none" strokeWidth={7} />
          {brk > 0.02 && <path d="M 310 806 q 10 -40 -14 -64 q -10 -22 10 -34" fill="none" strokeWidth={7} />}
          <path d={`M ${bx - 14} ${by + 160} L ${bx + 14} ${by + 160} L ${bx} ${by + 134} Z`} fill="#e0488f" /><ellipse cx={bx} cy={by} rx={126} ry={142} fill="#ff7fa8" /><path d={`M ${bx - 84} ${by - 52} Q ${bx - 64} ${by - 96} ${bx - 28} ${by - 108}`} fill="none" stroke="#ffffff" strokeWidth={13} />
          <T x={bx} y={by - 2} t="BEST" size={48} c="#ffffff" /><T x={bx} y={by + 52} t="GUESS" size={48} c="#ffffff" />
          <rect x={170} y={806} width={280} height={96} rx={14} fill="#5fb0e8" /><T x={310} y={872} t="SENSES" size={50} c="#ffffff" />
          <Card b={BB} />
          {p1 > 0.01 && <g opacity={p1}>{[[720, "BEST GUESS", "#ffd6e4"], [1440, "SENSES", "#cfe9ff"]].map(([x, t, f]) => <g key={t}><rect x={Number(x) - 128} y={124} width={256} height={96} rx={18} fill={String(f)} /><T x={Number(x)} y={186} t={String(t)} size={36} c={PAL.navy} /></g>)}<path d="M 862 172 L 1298 172" strokeWidth={13} stroke="#8b7bf0" strokeDasharray={now > T9.tight ? undefined : "4 30"} />
            {now > T9.anch - 0.1 && <g transform={`translate(1080 172) scale(${Math.min(1.05, pop(now, T9.anch - 0.1))})`}><circle r={46} fill="#ffffff" /><path d="M 0 -26 L 0 28 M -16 -12 L 16 -12 M -26 6 Q -24 28 0 30 Q 24 28 26 6" fill="none" strokeWidth={7} /><circle cy={-28} r={7} fill="#ffffff" /></g>}
            <T x={c.x} y={332} t={nrm ? "NORMAL PERCEPTION" : "?"} size={nrm ? 74 : 100} c={nrm ? "#1f7a4d" : "#c5b8f5"} /></g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={260} t="IT BREAKS LOOSE" size={90} c="#d8342c" /></g>}
          {p3 > 0.01 && <g opacity={p3}>
            {icon(0, T9.red, "RED BALL", <><circle r={50} fill="#ff6f61" /><path d="M -30 -14 Q -18 -34 6 -36" fill="none" stroke="#ffffff" strokeWidth={8} /></>)}
            {icon(1, T9.sw, "SLEEP SWITCH", <><rect x={-36} y={-54} width={72} height={108} rx={14} fill="#dfe5f0" /><rect x={-14} y={-34} width={28} height={68} rx={8} fill="#8a93ab" /><rect x={-20} y={2} width={40} height={32} rx={8} fill="#ff9f45" /></>)}
            {icon(2, T9.cort, "CORTEX", <><path d="M -56 6 Q -60 -40 -16 -44 Q 10 -60 34 -40 Q 62 -30 56 6 Q 60 36 22 38 Q -4 54 -28 38 Q -58 36 -56 6 Z" fill="#f2a7b8" /><path d="M -30 -14 Q -12 -30 4 -10 M 12 6 Q 28 -14 42 4 M -28 16 Q -8 8 0 24" fill="none" stroke="#c46f86" strokeWidth={5} /></>)}
            {icon(3, T9.rob, "ROBOT ARM", <><rect x={-54} y={32} width={56} height={22} rx={6} fill="#8a93ab" /><path d="M -26 32 L -26 -14 L 26 -40" fill="none" strokeWidth={22} /><path d="M -26 32 L -26 -14 L 26 -40" fill="none" stroke="#c3cbdd" strokeWidth={16} /><circle cx={-26} cy={-14} r={12} fill="#ffb52e" /><path d="M 26 -40 L 54 -50 M 26 -40 L 52 -22" strokeWidth={9} /></>)}
            {icon(4, T9.grief, "GRIEF", <><path d={HEART} transform="scale(1.7)" fill="#8b6fd0" strokeWidth={1.8} /></>)}
            <T x={c.x} y={342} t={now > T9.hall - 0.1 ? "HALLUCINATION" : "WE CALL IT…"} size={now > T9.hall - 0.1 ? 62 : 44} c={now > T9.hall - 0.1 ? "#d8342c" : "#8b7bf0"} /></g>}
        </P>
        <Ethan x={720} y={FEET} scale={1.2} facing={-1} expression={brk > 0.1 ? "shock" : "happy"} leftArm={12} rightArm={12} />
        <Brain x={1130} y={FEET} scale={1.35} mood={brk > 0.1 ? "shock" : "happy"} leftArm={18} rightArm={18} />
        <HostR now={now} x={HOST_X} wow={brk > 0.1} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.tight, T9.norm - 0.1, "TIED DOWN BY THE SENSES", C_GOOD], [T9.loose + 0.2, T9.red - 0.1, "NOTHING CORRECTS IT", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== G · CONTROLLED / UNCONTROLLED
const C1: Fr = { x: 84, y: 84, w: 530, h: 280 };
const C2: Fr = { x: 700, y: 84, w: 530, h: 280 };
const G3: Fr = { x: 1590, y: 262, w: 300, h: 320 };
const cuNeon = [bNeon("cu-a", C1, NEO.cyan), bNeon("cu-b", C2, NEO.pink), phNeon("cu-photo", G3, NEO.gold)];
const CU_OUT: CamKey = [DH.from, 1.5, mid(C2).x, mid(C2).y + 100];
const PairG: React.FC<Now> = ({ now }) => {
  const a = mid(C1), b = mid(C2), q1 = ease(now, T9.p1c - 0.1, T9.p1c + 0.1), q2 = ease(now, T9.p2u - 0.1, T9.p2u + 0.1), s2 = ease(now, T9.p2 - 0.1, T9.p2 + 0.15), un = now > T9.p2u;
  const wob = un ? 12 * Math.sin(now * 6) : 0;
  return (
    <>
      <SafeShot now={now} keys={hold(DG.to, DH.from, CU_OUT)} worldW={1920} shot="hl-pair">
        <Room w={1920} wall="#ffd3e4" floor="#9fd0c8" />
        <NeonGroup props={cuNeon} />
        <P>
          <Card b={C1} /><T x={a.x} y={156} t="PERCEPTION" size={58} c={PAL.navy} /><T x={a.x} y={296} t="?" size={110} c="#8fd8e6" o={1 - q1} /><T x={a.x} y={248} t="= CONTROLLED" size={50} c="#1f7a4d" o={q1} /><T x={a.x} y={324} t="HALLUCINATION" size={50} c="#1f7a4d" o={q1} />
          <Card b={C2} /><T x={b.x} y={264} t="?" size={150} c="#ffb9d2" o={1 - s2} /><T x={b.x} y={156} t="HALLUCINATION" size={54} c={PAL.navy} o={s2} /><T x={b.x} y={296} t="?" size={110} c="#ffb9d2" o={s2 * (1 - q2)} /><T x={b.x} y={248} t="= UNCONTROLLED" size={50} c="#d8342c" o={q2} /><T x={b.x} y={324} t="PERCEPTION" size={50} c="#d8342c" o={q2} />
          {/* the same balloon, tied and loose */}
          <path d="M 546 650 Q 552 760 546 836" fill="none" strokeWidth={6} /><rect x={476} y={836} width={140} height={66} rx={12} fill="#5fb0e8" /><T x={546} y={879} t="SENSES" size={29} c="#ffffff" /><ellipse cx={546} cy={572} rx={68} ry={78} fill="#7ed0a7" /><path d="M 504 540 Q 516 516 536 510" fill="none" stroke="#ffffff" strokeWidth={8} />
          <path d={`M ${1200 + wob} ${618} q ${14 * Math.sin(now * 4)} 40 0 92`} fill="none" strokeWidth={6} /><g transform={`rotate(${wob} ${1200 + wob} 540)`}><ellipse cx={1200 + wob} cy={540} rx={68} ry={78} fill="#ff7f6e" /><path d={`M ${1158 + wob} 508 Q ${1170 + wob} 484 ${1190 + wob} 478`} fill="none" stroke="#ffffff" strokeWidth={8} /></g>
        </P>
        <Brain x={246} y={FEET} scale={1.2} mood="happy" leftArm={18} rightArm={18} />
        <Brain x={880} y={FEET} scale={1.2} mood={un ? "shock" : "neutral"} leftArm={un ? 120 + 14 * Math.sin(now * 9) : 18} rightArm={un ? 100 - 14 * Math.sin(now * 9) : 18} />
        <Framed item={ARCHIVE.seth2019} {...G3} p={1} t={0} label="ANIL SETH" />
        <HostR now={now} x={HOST_X} wow={un} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.puts, T9.p1 - 0.05, "AS SETH PUTS IT"]]} /></Screen>
    </>
  );
};

// ================================================================== H · THE MUG
const MugH: React.FC<Now> = ({ now }) => {
  const k = ease(now, T9.pokes, T9.pokes + 0.5) * (1 - ease(now, T9.sip - 1.6, T9.sip - 1.1)), tap = k > 0.9 ? Math.max(0, Math.sin((now - T9.pokes) * 7)) : 0;
  const sip = ease(now, T9.sip - 0.2, T9.sip + 0.2) * (1 - 0.5 * ease(now, T9.acc - 0.2, T9.acc + 0.2)), ang = 40 + 92 * sip, r = (ang * Math.PI) / 180;
  const hx = MUG.brain + 1.15 * (104 + Math.sin(r) * 98), hy = 718 + 1.15 * (-170 + Math.cos(r) * 98), im = ease(now, T9.sip - 0.6, T9.sip - 0.1);
  return (
    <>
      <SafeShot now={now} keys={hold(DH.to, DI.from, FLOW_OUT(DI.from))} worldW={1920} shot="hl-mug">
        <MugRoom now={now} />
        <Seat x={MUG.ethan} s={CAST_S} facing={1} c="#d9825a" />
        <Ethan x={MUG.ethan} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T9.drop ? "shock" : now > T9.wait ? "worried" : "neutral"} leftArm={12} rightArm={lerp(53, 70 - 3 * tap, k)} />
        <MugTable />
        <Mug x={738 + 4 * tap} y={672} s={1.35} />
        <Brain x={MUG.brain} y={718} scale={1.15} mood="happy" leftArm={30} rightArm={ang} />
        {im > 0.01 && <P><g transform={`translate(${hx + 14} ${hy - 10}) rotate(${-16 * sip})`} opacity={im}><path d="M -21 -24 L 21 -24 L 18 22 Q 0 27 -18 22 Z" fill="#ffffff" fillOpacity={0.75} strokeDasharray="7 5" strokeWidth={3} stroke="#8b5bb0" /><path d="M 20 -14 Q 37 -14 35 0 Q 33 13 18 11" fill="none" strokeDasharray="7 5" strokeWidth={3} stroke="#8b5bb0" /></g></P>}
        <Bubble x={576} y={164} t="So this mug is|just my brain's|best guess?" p={box(now, T9.wait - 0.1, T9.sip - 0.9)} tx={470} ty={316} size={36} />
        <Bubble x={1050} y={258} t="A very accurate|guess, Ethan." p={box(now, T9.acc - 0.1, T9.drop - 0.3)} tx={1016} ty={382} size={34} fill="#ffe3ee" />
        <Bubble x={1050} y={258} t="Please don't|drop it." p={box(now, T9.drop - 0.05)} tx={1016} ty={382} size={34} fill="#ffe3ee" />
        <HostR now={now} x={MUG.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.pokes, T9.wait - 0.2, "POKE…"], [T9.sip - 0.4, T9.acc - 0.1, "A TINY IMAGINARY MUG", C_KEY], [T9.hot, DI.from - 0.3, "HOT COFFEE ON YOUR LAP", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== I · THE WORLD IS REAL
const RB: Fr = { x: 84, y: 84, w: 1140, h: 250 };
const rlNeon = [bNeon("rl-board", RB, NEO.cyan), frNeon("rl-flow", FLOW_R, NEO.gold)];
const RealI: React.FC<Now> = ({ now }) => {
  const c = mid(RB), p1 = page(now, DI.from - 1, T9.means - 0.1), p2 = page(now, T9.means - 0.1), ok = now > T9.exp;
  const cell = (i: number, t: number, label: string, el: React.ReactNode) => { const x = RB.x + 190 + i * 380, q = pop(now, t - 0.1); return <g key={label}>{i > 0 && <path d={`M ${x - 190} ${RB.y + 26} L ${x - 190} ${RB.y + RB.h - 26}`} stroke="#cfe3ee" strokeWidth={5} />}{q > 0.01 ? <g transform={`translate(${x} 180) scale(${Math.min(1.05, q)})`}>{el}</g> : <T x={x} y={214} t="?" size={96} c="#a9dbe6" />}<T x={x} y={304} t={label} size={40} c="#1f7a4d" o={ease(now, t - 0.1, t + 0.1)} /></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DI.to, DJ.from, FLOW_OUT(DJ.from))} worldW={1920} shot="hl-real">
        <Room w={1920} wall="#ffedb3" floor="#9fdc9a" />
        <NeonGroup props={rlNeon} />
        <P>
          <Card b={RB} />
          {p1 > 0.01 && <g opacity={p1}>
            {cell(0, T9.mug, "THE MUG IS REAL", <><path d="M -40 -48 L 40 -48 L 34 46 Q 0 56 -34 46 Z" fill={PAL.coral} /><path d="M 38 -28 Q 70 -28 66 2 Q 62 26 35 24" fill="none" strokeWidth={11} /><ellipse cy={-48} rx={40} ry={9} fill="#6b4226" /></>)}
            {cell(1, T9.floor, "THE FLOOR IS REAL", <><rect x={-110} y={16} width={220} height={36} rx={6} fill="#c98f66" /><path d="M -40 16 L -48 52 M 30 16 L 26 52" strokeWidth={4} />{[-34, 34].map((d) => <path key={d} d={`M ${d - 28} 14 Q ${d - 30} -14 ${d - 8} -16 L ${d + 12} -4 Q ${d + 32} 0 ${d + 30} 14 Z`} fill="#5b4636" />)}</>)}
            {cell(2, T9.ppl, "THEY ARE REAL", <>{[-46, 46].map((d, i) => <g key={d} transform={`translate(${d} 4)`}><circle cy={-28} r={25} fill={i ? "#ffd9a0" : "#ffc2d4"} /><path d="M -40 48 Q -40 2 0 2 Q 40 2 40 48 Z" fill={i ? "#4d6fb8" : "#6f9a6a"} /></g>)}<path d={HEART} transform="translate(0 -52) scale(0.62)" fill="#ff6f91" strokeWidth={3.4} /></>)}
          </g>}
          {p2 > 0.01 && <g opacity={p2}>
            <T x={c.x} y={150} t="YOUR EXPERIENCE" size={52} c={PAL.navy} />
            {[[330, T9.there, "WHAT IS OUT THERE", "#cfe9ff"], [978, T9.exp, "WHAT YOU EXPECT", "#ffd6e4"]].map(([x, t, l, f]) => <g key={String(l)}><rect x={Number(x) - 206} y={196} width={412} height={98} rx={20} fill={String(f)} /><Row now={now} x={Number(x)} y={260} t={Number(t)} label={String(l)} size={34} /></g>)}
            <g transform={`translate(${c.x} 245) scale(${ok ? 1 + 0.08 * Math.sin(now * 6) : 1})`}><circle r={44} fill={ok ? PAL.good : "#eef0f6"} /><path d="M -20 0 L 20 0 M 0 -20 L 0 20" stroke={ok ? "#ffffff" : "#b9c0d2"} strokeWidth={10} /></g>
          </g>}
        </P>
        <Toon x={330} y={FEET} scale={1.35} body="hoodie" color="#6f9a6a" trousers="#4a5a80" hair="bob" hairColor="#5b2f1a" headShape="round" blinkOffset={21} facing={1} expression="happy" leftArm={12} rightArm={12} />
        <Ethan x={650} y={FEET} scale={1.35} facing={1} expression="happy" leftArm={12} rightArm={12} />
        <Toon x={970} y={FEET} scale={1.35} body="shirt" color="#4d6fb8" trousers="#5b4b3f" hair="short" hairColor="#241a16" headShape="oval" blinkOffset={47} facing={-1} expression="happy" leftArm={12} rightArm={12} />
        <Fl now={now} n={53} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.real + 0.2, T9.mug - 0.1, "THE WORLD IS STILL REAL", C_GOOD], [T9.coll - 0.5, DJ.from - 0.3, "A LIVING COLLABORATION", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== J · A GROUNDED NOTE
const NB: Fr = { x: 84, y: 84, w: 1140, h: 290 };
const NP: Fr = { x: 1590, y: 262, w: 330, h: 300 };
const noNeon = [bNeon("no-board", NB, NEO.pink), bNeon("no-paper", { x: NP.x - NP.w / 2, y: NP.y - NP.h / 2, w: NP.w, h: NP.h }, NEO.orange)];
const NO_OUT: CamKey = [DL.from, 1.5, NP.x - 160, NP.y + 110];
const NoteJ: React.FC<Now> = ({ now }) => {
  const cell = (i: number, t: number, a: string, b: string, el: React.ReactNode) => { const x = NB.x + 190 + i * 380, q = pop(now, t - 0.1); return <g key={a}>{i > 0 && <path d={`M ${x - 190} ${NB.y + 26} L ${x - 190} ${NB.y + NB.h - 26}`} stroke="#f7d3e0" strokeWidth={5} />}{q > 0.01 ? <g transform={`translate(${x} 176) scale(${Math.min(1.05, q)})`}>{el}</g> : <T x={x} y={264} t="?" size={110} c="#ffb9d2" />}<g opacity={ease(now, t - 0.1, t + 0.1)}><T x={x} y={302} t={a} size={40} c={PAL.navy} /><T x={x} y={348} t={b} size={36} c="#5a6488" /></g></g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DJ.to, DL.from, NO_OUT)} worldW={1920} shot="hl-note">
        <Room w={1920} wall="#d5e6ff" floor="#f0c08a" />
        <NeonGroup props={noNeon} />
        <P>
          <Card b={NB} />
          {cell(0, T9.edge, "SLEEP-EDGE", "GLITCHES", <><path d="M 22 -52 A 54 54 0 1 0 50 34 A 46 46 0 1 1 22 -52 Z" fill="#ffd23f" /><T x={62} y={-14} t="Z" size={46} c="#5a4fcf" /><T x={92} y={-42} t="Z" size={34} c="#5a4fcf" /></>)}
          {cell(1, T9.par, "PAREIDOLIA", "FACES IN THINGS", <><rect x={-52} y={-60} width={104} height={118} rx={18} fill="#ffffff" /><rect x={-28} y={-32} width={13} height={32} rx={4} fill={PAL.ink} /><rect x={15} y={-32} width={13} height={32} rx={4} fill={PAL.ink} /><path d="M -15 36 Q -15 14 0 14 Q 15 14 15 36 Z" fill={PAL.ink} /></>)}
          {cell(2, T9.gp, "GRIEF", "PRESENCES", <><path d="M -70 56 L -76 -34 Q -76 -56 -52 -56 L 34 -56 Q 56 -56 56 -34 L 62 56 Z" fill="#e0a06f" /><ellipse cx={-10} cy={-32} rx={21} ry={25} fill="#8b6fd0" /><path d="M -48 34 Q -48 -4 -10 -4 Q 28 -4 28 34 Z" fill="#8b6fd0" /><rect x={-80} y={26} width={148} height={32} rx={12} fill="#f3c19c" /></>)}
          <rect x={NP.x - NP.w / 2} y={NP.y - NP.h / 2} width={NP.w} height={NP.h} rx={12} fill="#fffaf0" /><rect x={NP.x - 62} y={NP.y - NP.h / 2 - 2} width={124} height={34} rx={9} fill="#ff9f45" />
          <T x={NP.x} y={226} t="ONE" size={48} c={PAL.navy} /><T x={NP.x} y={282} t="GROUNDED" size={48} c={PAL.navy} /><T x={NP.x} y={338} t="NOTE" size={48} c={PAL.navy} />
        </P>
        <Ethan x={400} y={FEET} scale={1.2} facing={1} expression={now > T9.comm ? "happy" : "neutral"} leftArm={12} rightArm={12} />
        <Brain x={880} y={FEET} scale={1.35} mood="happy" leftArm={18} rightArm={18} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.comm, DL.from - 0.1, "COMMON PARTS OF NORMAL NEUROSCIENCE", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== L · THE DOCTOR
const HB: Fr = { x: 84, y: 84, w: 1140, h: 250 };
const doNeon = [bNeon("do-board", HB, NEO.purple), frNeon("do-flow", FLOW_R, NEO.cyan)];
const DoctorL: React.FC<Now> = ({ now }) => {
  const c = mid(HB), p1 = page(now, DL.from - 1, T9.worth - 0.2), p2 = page(now, T9.worth - 0.2, T9.brok - 0.1), p3 = page(now, T9.brok - 0.1, T9.treat - 0.6), p4 = page(now, T9.treat - 0.6);
  const chip = (i: number, t: number, a: string, b: string) => { const x = HB.x + 190 + i * 380, k = ease(now, t - 0.1, t + 0.1); return <g key={a}><rect x={x - 172} y={196} width={344} height={108} rx={18} fill={k > 0.5 ? "#ffe1dc" : "#f1eefb"} /><T x={x} y={272} t="?" size={64} c="#c5b8f5" o={1 - k} /><T x={x} y={b ? 244 : 264} t={a} size={36} c="#b23a2a" o={k} />{b && <T x={x} y={288} t={b} size={36} c="#b23a2a" o={k} />}</g>; };
  return (
    <>
      <SafeShot now={now} keys={hold(DL.to, DM.from, FLOW_OUT(DM.from))} worldW={1920} shot="hl-doctor">
        <Room w={1920} wall="#d2f2e6" floor="#a9b8ee" />
        <NeonGroup props={doNeon} />
        <P>
          <Card b={HB} />
          {p1 > 0.01 && <g opacity={p1}><T x={c.x} y={156} t="IF A HALLUCINATION IS…" size={46} c={PAL.navy} />{chip(0, T9.pers, "PERSISTENT", "")}{chip(1, T9.fri, "FRIGHTENING", "")}{chip(2, T9.inter, "IN THE WAY OF", "DAILY LIFE")}</g>}
          {p2 > 0.01 && <g opacity={p2}><T x={c.x} y={196} t="TALK IT OVER WITH" size={54} c={PAL.navy} /><T x={c.x} y={276} t="A QUALIFIED DOCTOR" size={66} c="#1f7a4d" /></g>}
          {p3 > 0.01 && <g opacity={p3}><T x={c.x} y={196} t="NOT BECAUSE YOU ARE BROKEN" size={50} c={PAL.navy} /><Row now={now} x={c.x} y={280} t={T9.organ} label="THE BRAIN IS A PHYSICAL ORGAN" size={50} c="#5a4fcf" /></g>}
          {p4 > 0.01 && <g opacity={p4}><T x={c.x} y={232} t="OFTEN VERY TREATABLE" size={72} c="#1f7a4d" /></g>}
        </P>
        <Ethan x={390} y={FEET} scale={1.26} facing={1} expression={now > T9.treat - 0.6 ? "happy" : now > T9.pers && now < T9.worth ? "worried" : "neutral"} leftArm={12} rightArm={now > T9.worth ? 34 : 12} />
        <Doctor x={920} y={FEET} scale={1.26} facing={-1} expression="happy" leftArm={now > T9.worth ? 34 : 12} rightArm={12} />
        <Fl now={now} n={54} f={FLOW_R} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
    </>
  );
};

// ================================================================== M · STEERED, OR OFF THE LEASH
const M1: Fr = { x: 84, y: 84, w: 530, h: 130 };
const M2: Fr = { x: 700, y: 84, w: 530, h: 130 };
const riNeon = [bNeon("ri-a", M1, NEO.cyan), bNeon("ri-b", M2, NEO.pink), frNeon("ri-flow", FLOW_R, NEO.gold)];
const RideM: React.FC<Now> = ({ now }) => {
  const st = now > T9.steer - 0.1, lo = now > T9.leash - 0.1, sw = 9 * Math.sin(now * 3.4), run = lo ? 40 * Math.sin(now * 2.6) : 0;
  const x1 = 349, x2 = 965 + run;
  const hand = (d: 1 | -1) => { const a = ((116 - d * sw * 1.6) * Math.PI) / 180; return { x: x1 + d * 1.3 * (104 + Math.sin(a) * 84), y: FEET + 1.3 * (-170 + Math.cos(a) * 84) - 8 }; };
  return (
    <>
      <SafeShot now={now} keys={hold(DM.to, DN.from, FLOW_OUT(DN.from), 0.5)} worldW={1920} shot="hl-ride">
        <Room w={1920} wall="#e3d6ff" floor="#f2b9a0" />
        <NeonGroup props={riNeon} />
        <P>
          <Card b={M1} /><Row now={now} x={mid(M1).x} y={170} t={T9.steer} label="STEERED BY SOMEONE ELSE" size={34} c="#b23a2a" />
          <Card b={M2} /><Row now={now} x={mid(M2).x} y={170} t={T9.leash} label="OFF THE LEASH" size={50} c="#5a4fcf" />
          {st && <g opacity={ease(now, T9.steer - 0.1, T9.steer + 0.3)}><g transform={`rotate(${sw * 0.6} ${x1} 300)`}><path d={`M ${x1 - 130} 300 L ${x1 + 130} 300 M ${x1} 270 L ${x1} 336`} strokeWidth={24} /><path d={`M ${x1 - 130} 300 L ${x1 + 130} 300 M ${x1} 270 L ${x1} 336`} strokeWidth={17} stroke="#c98f55" /></g>{([-1, 1] as const).map((d) => <path key={d} d={`M ${x1 + d * 126} ${302 + d * sw * 1.3} L ${hand(d).x} ${hand(d).y}`} strokeWidth={4.5} />)}</g>}
          {lo ? <><path d={`M ${x2 - 140} 760 q -40 30 -70 14 q -30 -16 -54 12`} fill="none" strokeWidth={9} stroke="#ff7f50" /><path d="M 690 880 q 24 -30 44 -10" fill="none" strokeWidth={9} stroke="#ff7f50" /></> : <path d="M 690 880 Q 740 760 830 760" fill="none" strokeWidth={9} stroke="#ff7f50" />}
          <rect x={672} y={840} width={24} height={64} rx={6} fill="#a86f42" />
        </P>
        <Brain x={x1} y={FEET} scale={1.3} mood={st ? "shock" : "neutral"} leftArm={st ? 116 + sw * 1.6 : 18} rightArm={st ? 116 - sw * 1.6 : 18} />
        <Brain x={x2} y={FEET} scale={1.3} mood={lo ? "happy" : "neutral"} leftArm={lo ? 118 : 18} rightArm={lo ? 118 : 18} walkPhase={lo ? now * 9 : undefined} />
        <Fl now={now} n={55} f={FLOW_R} />
        <HostR now={now} x={HOST_X} wow={st} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.see + 0.3, T9.steer - 0.2, "YOUR BRAIN'S PREDICTIVE ENGINE"], [T9.sleep, DN.from - 0.1, "WHILE YOU SLEEP", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== N · THE TWO VIDEOS (end screen: two 16:9 cards)
const V1: Fr = { x: 84, y: 100, w: 600, h: 338 };
const V2: Fr = { x: 790, y: 100, w: 600, h: 338 };
const enNeon = [bNeon("en-a", V1, NEO.cyan), bNeon("en-b", V2, NEO.pink), circleProp("en-star", 1690, 250, 118, NEO.gold)];
const EndN: React.FC<Now> = ({ now }) => {
  const a = mid(V1), b = mid(V2), q1 = ease(now, T9.dream - 0.2, T9.dream + 0.15), q2 = ease(now, T9.dark - 0.2, T9.dark + 0.15);
  return (
    <>
      <SafeShot now={now} keys={[[DN.to, 1.0, 960, 540], [ACT9_END, 1.0, 960, 540]]} worldW={1920} shot="hl-end">
        <Room w={1920} wall="#bfeaf2" floor="#ffd08a" />
        <NeonGroup props={enNeon} />
        <P>
          <rect x={V1.x} y={V1.y} width={V1.w} height={V1.h} rx={16} fill="#3f4aa8" /><rect x={V2.x} y={V2.y} width={V2.w} height={V2.h} rx={16} fill="#a8326a" />
          <g opacity={1 - q1}><T x={a.x} y={a.y + 74} t="1" size={210} c="#8f9bff" /></g><g opacity={1 - q2}><T x={b.x} y={b.y + 74} t="2" size={210} c="#ff9fc4" /></g>
          <g opacity={q1}><path d="M 236 186 A 66 66 0 1 0 270 292 A 56 56 0 1 1 236 186 Z" transform="translate(44 8) scale(0.72)" fill="#ffd23f" />{[[540, 160], [624, 236], [400, 150], [470, 236]].map(([x, y], i) => <path key={x} d="M 0 -15 L 4 -4 L 15 0 L 4 4 L 0 15 L -4 4 L -15 0 L -4 -4 Z" transform={`translate(${x} ${y}) scale(${1 + 0.25 * Math.sin(now * 4 + i)})`} fill="#ffffff" stroke="none" />)}<T x={a.x} y={336} t="SEVEN LEVELS" size={64} c="#ffffff" /><T x={a.x} y={410} t="OF DREAMING" size={64} c="#ffd23f" /></g>
          <g opacity={q2}><path d={`M ${b.x - 90} 134 L ${b.x + 90} 134`} strokeWidth={14} stroke="#ffd98a" />{[-80, 0, 80].map((d, i) => <g key={d}><path d={`M ${b.x + d} 136 L ${b.x + d + 7 * Math.sin(now * 2.4 + i)} 200`} stroke="#ffffff" strokeWidth={4} /><circle cx={b.x + d + 7 * Math.sin(now * 2.4 + i)} cy={220} r={20} fill="#ffffff" /><path d={`M ${b.x + d + 7 * Math.sin(now * 2.4 + i) - 26} 278 q 0 -36 26 -36 q 26 0 26 36 Z`} fill="#ffffff" /></g>)}<T x={b.x} y={344} t="LEVELS OF" size={56} c="#ffffff" /><T x={b.x} y={412} t="DARK MANIPULATION" size={50} c="#ffd23f" /></g>
          <circle cx={1690} cy={250} r={100} fill="#ffffff" /><path d="M -32 -46 L 52 0 L -32 46 Z" transform="translate(1690 250)" fill="#ff5a4d" strokeWidth={4} />
        </P>
        <Ethan x={400} y={FEET} scale={1.05} facing={1} expression="happy" leftArm={14} rightArm={128 + 12 * Math.sin(now * 7)} />
        <Brain x={1100} y={FEET} scale={1.2} mood="happy" leftArm={120 - 12 * Math.sin(now * 7)} rightArm={20} />
        <HostR now={now} x={HOST_X} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T9.two, T9.end + 0.3, "TWO MORE VIDEOS, WAITING FOR YOU", C_KEY], [T9.end + 0.4, ACT9_END + 1, "SEE YOU IN THE NEXT ONE", C_GOOD]]} /></Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const flowGate = (t: number) => gr([FLOW_OUT(t)], t, FLOW_R);
export const ACT9_SCENES = [
  crossScene("hl-dive-book", DA.from, DA.to, { outer: StoryJ, inner: SummitA, portal: gr(STORY_KEYS, DA.from, BOOK, 12), flash: null }),
  mkScene("hl-summit", DA.to, DB.from, SummitA),
  crossScene("hl-dive-summit", DB.from, DB.to, { outer: SummitA, inner: SethB, portal: gr([SU_OUT], DB.from, DOOR, 30), flash: null }),
  mkScene("hl-seth", DB.to, DC.from, SethB),
  crossScene("hl-dive-being", DC.from, DC.to, { outer: SethB, inner: VaultC, portal: gr([SB_OUT], DC.from, BK, 12), flash: null }),
  mkScene("hl-bony", DC.to, DE.from, VaultC),
  crossScene("hl-dive-vault", DE.from, DE.to, { outer: VaultC, inner: MachineD, portal: gateCircle([VA_OUT], DE.from, 1920, VB.x, VB.y, VB.r), flash: null }),
  mkScene("hl-machine", DE.to, DF.from, MachineD),
  crossScene("hl-dive-guess", DF.from, DF.to, { outer: MachineD, inner: BalloonF, portal: gr([PM_OUT], DF.from, VAULT.flow), flash: null }),
  mkScene("hl-balloon", DF.to, DG.from, BalloonF),
  crossScene("hl-dive-causes", DG.from, DG.to, { outer: BalloonF, inner: PairG, portal: gateCircle([BA_OUT], DG.from, 1920, BB.x + 104, 160, 50), flash: null }),
  mkScene("hl-pair", DG.to, DH.from, PairG),
  crossScene("hl-dive-pair", DH.from, DH.to, { outer: PairG, inner: MugH, portal: gr([CU_OUT], DH.from, mid(C2), 18), flash: null }),
  mkScene("hl-mug", DH.to, DI.from, MugH),
  crossScene("hl-dive-mug", DI.from, DI.to, { outer: MugH, inner: RealI, portal: flowGate(DI.from), flash: null }),
  mkScene("hl-real", DI.to, DJ.from, RealI),
  crossScene("hl-dive-friends", DJ.from, DJ.to, { outer: RealI, inner: NoteJ, portal: flowGate(DJ.from), flash: null }),
  mkScene("hl-note", DJ.to, DL.from, NoteJ),
  crossScene("hl-dive-note", DL.from, DL.to, { outer: NoteJ, inner: DoctorL, portal: gr([NO_OUT], DL.from, NP, 12), flash: null }),
  mkScene("hl-doctor", DL.to, DM.from, DoctorL),
  crossScene("hl-dive-doctor", DM.from, DM.to, { outer: DoctorL, inner: RideM, portal: flowGate(DM.from), flash: null }),
  mkScene("hl-ride", DM.to, DN.from, RideM),
  crossScene("hl-dive-strings", DN.from, DN.to, { outer: RideM, inner: EndN, portal: flowGate(DN.from), flash: null }),
  mkScene("hl-end", DN.to, ACT9_END, EndN),
];

export const ACT9_SFX: SfxCue[] = [
  cue(DA.from, "whoosh", 0.7), cue(T9.sum, "pop"), cue(T9.eight + 0.1, "ding", 0.3), cue(T9.ties - 0.3, "click"), cue(T9.ties + 0.2, "click"), cue(T9.ties + 0.6, "pop-small"), cue(T9.every, "swipe", 0.4), cue(T9.contr - 0.05, "marker", 0.45), cue(DB.from, "whoosh", 0.7),
  cue(T9.phrase, "pop-small"), cue(T9.older - 0.1, "marker", 0.4), cue(T9.famous - 0.1, "swipe", 0.4), cue(T9.brit, "click"), cue(T9.seth - 0.1, "camera-shutter", 0.26), cue(T9.y2021 - 0.1, "pop"), cue(T9.being, "click"), cue(T9.pp, "pop-small"), cue(DC.from, "whoosh", 0.7),
  cue(T9.stop, "pop-small"), cue(T9.seal, "click"), cue(T9.vault, "stone-grind", 0.3), cue(T9.sun - 0.1, "pop"), cue(T9.sun + 0.35, "click"), cue(T9.music - 0.1, "pop"), cue(T9.music + 0.35, "click"), cue(T9.rain - 0.1, "drip", 0.4), cue(T9.rain + 0.35, "click"), cue(T9.all, "neuron-zap", 0.3), cue(T9.bill, "pop-small"), cue(T9.amb, "neuron-zap", 0.25), cue(T9.nerves, "click"), cue(DE.from, "whoosh", 0.7),
  cue(T9.sense, "pop-small"), cue(T9.mach - 0.3, "ding", 0.3), cue(T9.inst - 0.1, "swipe", 0.4), cue(T9.bot, "click"), cue(T9.top - 0.2, "swipe", 0.4), cue(T9.guess - 0.1, "marker", 0.45), cue(T9.then - 0.1, "pop"), cue(T9.corr, "ding", 0.3), cue(DF.from, "whoosh", 0.7),
  cue(T9.tight, "squeak", 0.25), cue(T9.anch - 0.1, "clank", 0.22), cue(T9.sig, "pop-small"), cue(T9.norm - 0.1, "ding", 0.3), cue(T9.loose, "boing", 0.35), cue(T9.loose + 0.4, "whoosh-soft", 0.7), cue(T9.red - 0.1, "pop"), cue(T9.sw - 0.1, "click"), cue(T9.cort - 0.1, "pop"), cue(T9.rob - 0.1, "pop-small"), cue(T9.grief - 0.1, "pop"), cue(T9.hall - 0.1, "marker", 0.45), cue(DG.from, "whoosh", 0.7),
  cue(T9.puts, "pop-small"), cue(T9.p1, "click"), cue(T9.p1c - 0.1, "marker", 0.4), cue(T9.p2 - 0.1, "swipe", 0.4), cue(T9.p2u - 0.1, "marker", 0.4), cue(DH.from, "whoosh", 0.7),
  cue(T9.stares, "pop-small"), cue(T9.pokes + 0.5, "clink", 0.3), cue(T9.pokes + 1.4, "click"), cue(T9.wait - 0.1, "pop"), cue(T9.sip - 0.2, "sparkle-twinkle", 0.3), cue(T9.acc - 0.1, "pop"), cue(T9.drop - 0.05, "pop"), cue(T9.hot, "pop-small"), cue(DI.from, "whoosh", 0.7),
  cue(T9.real, "pop-small"), cue(T9.mug - 0.1, "clink", 0.3), cue(T9.floor - 0.1, "knock", 0.25), cue(T9.ppl - 0.1, "pop"), cue(T9.means - 0.1, "swipe", 0.4), cue(T9.coll, "ding", 0.3), cue(T9.there - 0.1, "pop"), cue(T9.exp - 0.1, "pop"), cue(DJ.from, "whoosh", 0.7),
  cue(T9.note, "pop-small"), cue(T9.edge - 0.1, "pop"), cue(T9.par - 0.1, "pop"), cue(T9.gp - 0.1, "pop"), cue(T9.comm, "ding", 0.3), cue(DL.from, "whoosh", 0.7),
  cue(T9.any, "click"), cue(T9.pers - 0.1, "pop"), cue(T9.fri - 0.1, "pop"), cue(T9.inter - 0.1, "click"), cue(T9.worth - 0.2, "swipe", 0.4), cue(T9.brok - 0.1, "swipe", 0.4), cue(T9.organ - 0.1, "marker", 0.4), cue(T9.treat - 0.6, "ding", 0.3), cue(DM.from, "whoosh", 0.7),
  cue(T9.see + 0.3, "pop-small"), cue(T9.eyes, "click"), cue(T9.steer - 0.1, "pop"), cue(T9.leash - 0.1, "boing", 0.35), cue(T9.sleep, "pop-small"), cue(DN.from, "whoosh", 0.7),
  cue(T9.two, "pop-small"), cue(T9.dream - 0.1, "sparkle-twinkle", 0.35), cue(T9.dark - 0.1, "pop"), cue(T9.end + 0.4, "ding", 0.3),
];
