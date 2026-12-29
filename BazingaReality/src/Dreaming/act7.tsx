// Story 18.1 · ACT 7 = PART 7 (dive through the therapist's monitor → "…can suddenly unlock after a night of sleep.")
//  A  SHAFT — LEVEL 5, the Problem Solver → B  STORIES — some are legends; Otto Loewi (real photo): sparks or chemicals? →
//  C  THE NOTE — two nights, one unreadable scrap (Flow s32) → D  THE LAB — 3 AM, two frog hearts (Flow s33) →
//  E  NOBEL 1936 — shared with Henry Dale (real photo) → F  LUCKY FLUKES? — 2010, Wamsley + Stickgold →
//  G  MAZE — 99 volunteers, awake or nap (Flow s34, s35), test again → H  RESULTS — 4 dreamers, a clue, not a law →
//  I  BAT CAVES — not a replay (Flow s36) → J  LINKS — hyper-associativity; the bricked problem unlocks. Part 8 opens with its dive.
// The Loewi story is told as his own account. Bars and hearts are drawings ("picture only" on screen); 99, 90 min, 5 h, 4, ×10 are spoken facts.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, THERAPIST_GATE, Therapist } from "./act6";
import { ARCHIVE } from "./archive";
import { Framed, Screen } from "./lib/actui";
import { Bed, C_GOOD, C_KEY, C_WARN, Caps, FEET, Fl, Icon, Now, Quilt, Room, Tick, box, frNeon, frRect, tallGate } from "./lib/base";
import { Stamp, cue } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, Lying, NameTag, O, PAL, Toon, Vol } from "./lib/cast";
import { T } from "./lib/common";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp } from "./lib/kit";
import { Lift } from "./lib/lift";
import { NEO, NeonGroup, circleProp, rectProp } from "./lib/neon";
import { SHAFT, ShaftBack, camY, doorRect, fl } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Clover, DreamIdea, MysteryWinner, Slot } from "./lib/slots";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = ACT6_END;
export const T7 = {
  once: at("Once your brain has", A), rarer: at("an even rarer gear", A), l5: at("Level Five", A), solver: at("the Problem Solver", A), solvEnd: endOf("the Problem Solver", A),
  hist: at("History is full", A), legends: at("romanticized legends", A), aston: at("one of the most astonishing", A), nobelw: at("Nobel Prize winner's", A), y1920: at("Around 1920", A), loewi: at("named Otto Loewi", A), debate: at("one of the biggest debates", A), sparks: at("purely through electrical", A), chem: at("or through chemical", A), noidea: at("He had no idea", A), proveEnd: endOf("how to prove it", A),
  night: at("One night Loewi", A), design: at("an experimental design", A), scrib: at("He scribbled", A), back: at("and went back to sleep", A), morn: at("The next morning he couldn't", A), handEnd: endOf("his own handwriting", A), dream2: at("That night the dream", A), returned: endOf("the dream returned", A),
  risk: at("This time Loewi", A), three: at("At three in the morning", A), hearts: at("two beating frog hearts", A), vagus: at("stimulating the vagus", A), slow: at("to slow it down", A), fluid: at("then transferring the fluid", A), second: at("to the second heart", A), slow2: at("which immediately slowed", A), slowEnd: endOf("slowed down too", A),
  born: at("That dream born", A), prove: at("nerves speak in chemicals", A), y1936: at("and in 1936", A), shared: at("shared the Nobel", A), medEnd: endOf("Physiology or Medicine", A),
  decades: at("For decades scientists", A), flukes: at("lucky flukes", A), y2010: at("Then in 2010", A), wams: at("Erin Wamsley", A), stick: at("Robert Stickgold", A), test: at("put Level Five to the", A), curr: at("published in Current Biology", A), currEnd: endOf("published in Current Biology", A),
  asked: at("They asked", A), n99: at("ninety nine volunteers", A), maze: at("three dimensional virtual maze", A), after: at("Afterward half", A), nap: at("while the other half took", A), five: at("Five hours after", A), again: at("tested on the maze", A), againEnd: endOf("on the maze again", A),
  awake: at("The people who stayed awake", A), none: at("showed almost no", A), napped: at("The people who napped", A), modest: at("improved modestly", A), tiny: at("But a tiny group", A), four: at("just four people", A), ten: at("roughly ten times more", A), small: at("Four people is a small", A), clue: at("as a clue", A), lawEnd: endOf("not a law", A),
  notice: at("Notice what they", A), exact: at("They weren't replaying", A), video: at("like a video recording", A), bats: at("exploring bat caves", A), music: at("maze's background music", A), check: at("seeing people at", A), checkEnd: endOf("people at checkpoints", A),
  inDreams: at("In dreams your brain", A), rigid: at("the rigid linear rules", A), link: at("and begin linking", A), hyper: at("a process called hyper", A), hypEnd: endOf("hyper associativity", A), why: at("That may be why", A), brick: at("completely bricked", A), pm: at("at four in the afternoon", A), unlock: at("can suddenly unlock", A), end: endOf("after a night of sleep", A),
};
export const ACT7_END = T7.end + 0.12;
const D = (e: number, len = 0.95) => ({ from: e - 0.05, to: e + len });
const D0 = { from: ACT6_END, to: ACT6_END + 1.0 };
const D1 = D(T7.solvEnd);
const D2 = D(T7.proveEnd);
const D3 = D(T7.returned, 0.85);
const D4 = D(T7.slowEnd);
const D5 = D(T7.medEnd);
const D6 = D(T7.currEnd);
const D7 = D(T7.againEnd);
const D8 = D(T7.lawEnd);
const D9 = D(T7.checkEnd);
const Host: React.FC<Now & { readonly x: number; readonly y?: number; readonly f?: 1 | -1; readonly wow?: boolean }> = ({ now, x, y = FEET, f = -1, wow }) => (
  <HostLive now={now} x={x} y={y} scale={HOST_S} facing={f} pose="free" rightArm={112} leftArm={22} pointer="point" mood={wow ? "surprised" : "happy"} />
);
const gr = (keys: readonly CamKey[], t: number, r: { x: number; y: number; w: number; h: number }, w = 1920) => { const q = frRect(r); return gateRect(keys, t, w, q.x, q.y, q.w, q.h, 12); };
const Panel: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly c?: string }> = ({ x, y, w, h, c = "#ffffff" }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill={c} {...O} strokeWidth={2.8} />;
const pn = (id: string, r: { x: number; y: number; w: number; h: number }, c: string) => rectProp(id, r.x - r.w / 2 - 22, r.y - r.h / 2 - 22, r.w + 44, r.h + 44, 28, c);
/** Loewi as a plain figure (his real photo is shown first). */
const Loewi: React.FC<Pick<React.ComponentProps<typeof Toon>, "x" | "y" | "scale" | "facing" | "expression" | "rightArm" | "leftArm"> & { readonly coat?: boolean }> = ({ coat, ...p }) => (
  <Toon body="shirt" labcoat={coat} color="#8a94b8" trousers="#4a4e69" hair="swoop" hairColor="#4a2f1c" glasses headShape="oval" shoes="#3a2c22" {...p} />
);

// ================================================================== A · SHAFT level 5
const SH_KEYS: readonly CamKey[] = [[D0.to, 1.0, 960, camY(3)], [T7.rarer - 0.6, 1.0, 960, camY(3)], [T7.l5 - 0.2, 1.0, 960, camY(4)], [D1.from - 0.55, 1.0, 960, camY(4)], [D1.from, 1.35, SHAFT.doorX, fl(4) - 260]];
const Shaft5: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={SH_KEYS} worldW={SHAFT.w} worldH={SHAFT.h} shot="sd-shaft5">
      <ShaftBack now={now} flow={false} open={(i) => (i < 4 ? 1 : i === 4 ? ease(now, T7.solver, T7.solver + 0.5) : 0)} />
      <Lift now={now} keys={SH_KEYS} until={D1.from - 0.55} arm={now > T7.l5 ? 44 : 14} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T7.once, T7.rarer - 0.3, "LEVEL 4 HAS CLEARED THE STATIC"], [T7.l5, D1.from - 0.1, "LEVEL 5 · THE PROBLEM SOLVER", "#cdbcff", undefined, 46]]} /></Screen>
  </>
);
const SHAFT_GATE5 = tallGate(SH_KEYS, D1.from, SHAFT.w, SHAFT.h, doorRect(4));

// ================================================================== B · STORIES + LOEWI
const LG = { eth: 240, bd: { x: 740, y: 380, w: 520, h: 480 }, ph: { x: 1300, y: 345, w: 330, h: 440 }, host: 1720 } as const;
const lgNeon = [pn("legend-board", LG.bd, NEO.gold)];
const LG_KEYS: readonly CamKey[] = [[D1.to, 1.0, 960, 540], [D2.from - 0.65, 1.0, 960, 540], [D2.from, 1.18, LG.bd.x + 80, 440]];
/** nerve cell pointing right: body at 0, arm to +150 */
const Nerve: React.FC<{ readonly c: string; readonly f?: 1 | -1 }> = ({ c, f = 1 }) => (
  <g transform={`scale(${f} 1)`} {...O} strokeWidth={2.8}>
    <path d="M -50 -8 L -92 -46 M -54 2 L -104 4 M -48 14 L -86 50 M -20 -40 L -30 -78" fill="none" strokeWidth={15} /><path d="M -50 -8 L -92 -46 M -54 2 L -104 4 M -48 14 L -86 50 M -20 -40 L -30 -78" fill="none" stroke={c} strokeWidth={9} />
    <path d="M 36 -13 L 108 -11 Q 118 -34 136 -26 L 136 26 Q 118 34 108 11 L 36 13 Z" fill={c} /><circle r={48} fill={c} /><circle r={17} fill="#ffffff" />
  </g>
);
const Legends: React.FC<Now> = ({ now }) => {
  const { x, y } = LG.bd;
  const st = now > T7.debate - 0.2;
  const sp = now > T7.sparks && now < T7.chem;
  const ch = now > T7.chem;
  return (
    <>
      <SafeShot now={now} keys={LG_KEYS} worldW={1920} shot="sd-legends">
        <Room w={1920} wall="#ffe0c4" floor="#94c9b4" />
        <NeonGroup props={lgNeon} />
        <L kind="props">
          <Panel {...LG.bd} />
          <g transform={`translate(${x} ${y})`}>
            {!st && (
              <g {...O} strokeWidth={3}>
                <path d="M 0 -112 Q -110 -150 -216 -112 L -216 92 Q -110 54 0 92 Z" fill="#fff6dc" /><path d="M 0 -112 Q 110 -150 216 -112 L 216 92 Q 110 54 0 92 Z" fill="#fff6dc" />
                {[-160, 56].map((a) => [0, 1, 2, 3].map((r) => <path key={`${a}${r}`} d={`M ${a - 20} ${-66 + r * 34} l 124 ${a < 0 ? -6 : 4}`} stroke="#c0b48c" strokeWidth={6} />))}
                <T x={0} y={174} t="DREAM DISCOVERIES" size={42} c={PAL.navy} />
              </g>
            )}
            {st && (
              <g>
                <T x={0} y={-168} t="HOW DO NERVES TALK?" size={40} c={PAL.navy} />
                <g transform="translate(-142 -20)"><Nerve c="#ff9fb8" /></g><g transform="translate(142 -20)"><Nerve c="#8fc4f7" f={-1} /></g>
                {sp && [0, 1].map((k) => <path key={k} d={`M ${-3 + 4 * Math.sin(now * 40 + k)} ${-62 + k * 56} l -13 24 l 13 0 l -9 22 l 24 -30 l -13 0 l 9 -16 Z`} fill="#ffd23f" {...O} strokeWidth={2.4} />)}
                {ch && Array.from({ length: 7 }, (_, k) => { const u = ((now - T7.chem) * 0.9 + k / 7) % 1; return <circle key={k} cx={lerp(-10, 12, u)} cy={-52 + k * 11} r={6} fill="#5fd08a" {...O} strokeWidth={2} />; })}
                {([["SPARKS?", -118, T7.sparks, "#ffe27a"], ["CHEMICALS?", 118, T7.chem, "#c9f5d8"]] as const).map(([t, tx, q, c]) => now > q - 0.05 && <g key={t}><rect x={tx - 112} y={112} width={224} height={74} rx={16} fill={c} {...O} strokeWidth={2.6} /><T x={tx} y={162} t={t} size={33} c={PAL.navy} /></g>)}
              </g>
            )}
          </g>
        </L>
        <Stamp now={now} at={T7.legends} out={T7.aston + 1.0} x={x + 20} y={y - 10} t="SOME: LEGENDS" size={42} />
        <Icon x={LG.ph.x} y={LG.ph.y} p={box(now, D1.to - 1.2, T7.aston - 0.3)}><DreamIdea /></Icon>
        <Icon x={LG.ph.x} y={LG.ph.y} p={box(now, T7.aston, T7.loewi - 0.4)}><MysteryWinner /></Icon>
        {now > T7.loewi - 0.2 && <Framed item={ARCHIVE.loewiPortrait} x={LG.ph.x} y={LG.ph.y} w={LG.ph.w} h={LG.ph.h} p={box(now, T7.loewi - 0.15)} t={(now - T7.loewi) / 14} label="OTTO LOEWI" />}
        <Ethan x={LG.eth} y={FEET} scale={CAST_S} facing={1} expression={now > T7.noidea ? "worried" : now > T7.aston ? "happy" : "neutral"} rightArm={now > T7.hist && now < T7.legends ? 25 : 16} />
        <Host now={now} x={LG.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.hist, T7.legends - 0.1, "BREAKTHROUGHS FROM DREAMS"], [T7.aston, T7.y1920 - 0.1, "BUT ONE COMES FROM A NOBEL WINNER", C_KEY], [T7.y1920, T7.debate - 0.1, "AROUND 1920"], [T7.debate, T7.noidea - 0.1, "THE BIG DEBATE"], [T7.noidea, D2.from - 0.2, "HOW DO YOU PROVE IT?", C_KEY]]} /></Screen>
    </>
  );
};

// ================================================================== C · THE NOTE
const NT = { bed: 600, fl: { x: 1440, y: 310, w: 640, h: 360 }, note: { x: 780, y: 270 }, host: 1690 } as const;
const ntNeon = [frNeon("note-s32", NT.fl, NEO.orange)];
const NT_KEYS: readonly CamKey[] = [[D2.to, 1.0, 960, 540], [D3.from - 0.6, 1.0, 960, 540], [D3.from, 1.2, NT.fl.x - 120, 430]];
const Note: React.FC<Now> = ({ now }) => {
  const day = ease(now, T7.morn - 0.3, T7.morn + 0.5) * (1 - ease(now, T7.dream2 - 0.2, T7.dream2 + 0.5));
  const awake = (now > T7.night + 0.8 && now < T7.back) || (now > T7.morn && now < T7.dream2 - 0.1);
  const pen = ease(now, T7.scrib, T7.back - 0.1);
  return (
    <>
      <SafeShot now={now} keys={NT_KEYS} worldW={1920} shot="sd-note">
        <Room w={1920} wall="#b8c0f5" floor="#caa07a" />
        {day > 0.01 && <g opacity={day}><Room w={1920} wall="#fff0b8" floor="#dfb285" /></g>}
        <NeonGroup props={ntNeon} />
        <Bed x={NT.bed} c="#8a5a35" />
        <Lying x={NT.bed} floor={719}>{(p) => <Loewi {...p} expression={!awake ? "asleep" : now > T7.morn ? "shock" : "happy"} />}</Lying>
        <Quilt now={now} x={NT.bed} c="#b5524f" c2="#e08a80" />
        <Fl now={now} n={32} f={NT.fl} />
        <Icon x={420} y={250} p={box(now, T7.design - 0.2, T7.scrib - 0.2)}><path d="M -46 10 Q -72 -70 0 -84 Q 72 -70 46 10 Q 34 26 34 44 L -34 44 Q -34 26 -46 10 Z" fill="#ffe27a" /><path d="M -30 56 L 30 56 M -24 72 L 24 72" strokeWidth={9} /><path d="M -14 4 L 0 -24 L 14 4" fill="none" strokeWidth={5} /></Icon>
        <Icon x={420} y={250} p={box(now, T7.dream2 + 0.5)}><path d="M -46 10 Q -72 -70 0 -84 Q 72 -70 46 10 Q 34 26 34 44 L -34 44 Q -34 26 -46 10 Z" fill="#ffe27a" /><path d="M -30 56 L 30 56 M -24 72 L 24 72" strokeWidth={9} /><path d="M -14 4 L 0 -24 L 14 4" fill="none" strokeWidth={5} /></Icon>
        <Icon x={NT.note.x} y={NT.note.y} p={box(now, T7.scrib - 0.1, T7.dream2 - 0.1)}>
          <path d="M -160 -92 L -60 -104 L 40 -94 L 156 -100 L 166 -10 L 152 96 L 30 88 L -70 100 L -164 88 L -154 0 Z" fill="#fff6dc" />
          {[0, 1, 2, 3].map((r) => { const k = clamp01(pen * 4 - r); return k > 0.02 ? <path key={r} d={Array.from({ length: Math.max(2, Math.round(34 * k)) }, (_, j) => `${j ? "L" : "M"} ${-124 + j * 7.4} ${(-56 + r * 38 + 13 * Math.sin(j * 2.1 + r) * Math.cos(j * 0.9 + r * 2)).toFixed(1)}`).join(" ")} fill="none" strokeWidth={4.4} stroke="#3a3f6e" /> : null; })}
        </Icon>
        <Icon x={NT.note.x + 150} y={NT.note.y - 90} p={box(now, T7.morn + 1.2, T7.dream2 - 0.1)}><circle r={46} fill="#ff6b6b" /><T x={0} y={24} t="?" size={68} c="#ffffff" /></Icon>
        <Host now={now} x={NT.host} wow={now > T7.morn && now < T7.dream2} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.night, T7.design - 0.1, "ONE NIGHT…"], [T7.design, T7.scrib - 0.1, "THE EXPERIMENT, CRYSTAL CLEAR", C_KEY], [T7.scrib, T7.back - 0.1, "A FEW FRANTIC NOTES"], [T7.morn, T7.dream2 - 0.1, "HE COULDN'T READ A WORD", C_WARN], [T7.dream2, D3.from - 0.15, "THE DREAM CAME BACK", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== D · THE LAB
const LB = { v: 200, a: 560, b: 940, top: 640, fl: { x: 1460, y: 300, w: 560, h: 315 }, host: 1720 } as const;
const lbNeon = [frNeon("lab-s33", LB.fl, NEO.cyan)];
const LB_KEYS: readonly CamKey[] = [[D3.to, 1.0, 960, 540], [D4.from - 0.65, 1.0, 960, 540], [D4.from, 1.18, LB.fl.x - 140, 430]];
/** integral of the beat rate that drops from fast to slow at q, so the beat never jumps */
const beatPhase = (now: number, q: number) => { const fast = 9; const slow = 2.6; const d = Math.max(0, now - q); return now < q ? now * fast : q * fast + d * slow; };
const Jar: React.FC<Now & { readonly x: number; readonly q: number; readonly n: string }> = ({ now, x, q, n }) => {
  const b = 1 + 0.13 * Math.max(0, Math.sin(beatPhase(now, q)));
  const slow = now > q;
  return (
    <g transform={`translate(${x} ${LB.top})`} {...O} strokeWidth={2.8}>
      <path d="M -104 -236 L -104 -16 Q -104 0 -88 0 L 88 0 Q 104 0 104 -16 L 104 -236" fill="#ffffff" fillOpacity={0.6} /><path d="M -101 -186 Q -50 -196 0 -186 Q 50 -176 101 -186 L 101 -16 Q 101 -3 88 -3 L -88 -3 Q -101 -3 -101 -16 Z" fill="#bfe8ff" stroke="none" />
      <g transform={`translate(0 -92) scale(${b})`}><path d="M 0 54 C -86 -4 -62 -72 0 -32 C 62 -72 86 -4 0 54 Z" fill={slow ? "#c98aa0" : "#ff4f6d"} /><path d="M -14 -46 L -18 -74 M 12 -46 L 18 -72" strokeWidth={10} /></g>
      <rect x={-84} y={14} width={168} height={46} rx={10} fill="#ffffff" /><T x={0} y={47} t={n} size={30} c={PAL.navy} />
    </g>
  );
};
const Lab: React.FC<Now> = ({ now }) => {
  const k = ease(now, T7.fluid, T7.second + 0.3);
  const px = lerp(LB.a + 64, LB.b - 40, ease(now, T7.fluid + 0.6, T7.second));
  const lift = Math.sin(clamp01(k) * Math.PI) * 70;
  return (
    <>
      <SafeShot now={now} keys={LB_KEYS} worldW={1920} shot="sd-lab">
        <Room w={1920} wall="#cdd6ff" floor="#e3a77d" />
        <NeonGroup props={lbNeon} />
        <L kind="props"><g {...O} strokeWidth={2.8}><path d={`M 420 ${LB.top + 94} L 420 ${FEET - 4} M 1080 ${LB.top + 94} L 1080 ${FEET - 4}`} strokeWidth={22} stroke="#8a5a35" /><rect x={380} y={LB.top + 66} width={740} height={32} rx={8} fill="#b87842" /><rect x={400} y={LB.top} width={700} height={68} rx={8} fill="#d99a5b" /></g></L>
        <L kind="props">
          <Jar now={now} x={LB.a} q={T7.slow} n="HEART 1" /><Jar now={now} x={LB.b} q={T7.slow2 + 0.1} n="HEART 2" />
          {now > T7.vagus - 0.1 && <g {...O} strokeWidth={2.8}><path d={`M ${LB.a - 14} ${LB.top - 168} Q ${LB.a - 20} ${LB.top - 330} ${LB.a - 70} ${LB.top - 372}`} fill="none" strokeWidth={8} stroke="#ffb800" /><rect x={LB.a - 250} y={LB.top - 436} width={252} height={68} rx={14} fill="#ffe27a" /><T x={LB.a - 124} y={LB.top - 391} t="VAGUS NERVE" size={31} c={PAL.navy} />{now < T7.fluid && Math.sin(now * 16) > 0 && <path d={`M ${LB.a + 24} ${LB.top - 330} l -16 28 l 15 0 l -10 26 l 28 -35 l -15 0 l 10 -19 Z`} fill="#ffd23f" />}</g>}
          {now > T7.fluid - 0.1 && now < T7.slow2 + 1.2 && <g transform={`translate(${px} ${LB.top - 250 - lift})`} {...O} strokeWidth={2.6}><path d="M -11 -96 Q -26 -150 0 -154 Q 26 -150 11 -96 Z" fill="#ff7f6e" /><path d="M -10 -96 L -10 18 L 0 50 L 10 18 L 10 -96 Z" fill="#ffffff" /><path d="M -7 -46 L -7 17 L 0 38 L 7 17 L 7 -46 Z" fill="#6fc3f0" stroke="none" /></g>}
        </L>
        <Icon x={760} y={130} p={box(now, T7.three)}><rect x={-140} y={-52} width={280} height={104} rx={18} fill="#2b2f4a" /><T x={0} y={20} t="3:00 AM" size={58} c="#ffd23f" /></Icon>
        <Loewi x={LB.v} y={FEET} scale={1.7} coat facing={1} expression={now > T7.slow2 ? "shock" : "neutral"} rightArm={now > T7.vagus && now < T7.fluid ? 74 : 26} />
        <Fl now={now} n={33} f={LB.fl} />
        <Host now={now} x={LB.host} wow={now > T7.slow2} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.risk, T7.three - 0.1, "NO GOING BACK TO BED"], [T7.three, T7.hearts - 0.1, "STRAIGHT TO THE LAB"], [T7.hearts, T7.vagus - 0.1, "TWO BEATING FROG HEARTS", C_KEY], [T7.vagus, T7.fluid - 0.1, "THE NERVE SLOWS HEART 1"], [T7.fluid, T7.slow2 - 0.1, "ONLY THE FLUID MOVES OVER", C_KEY], [T7.slow2, D4.from - 0.15, "HEART 2 SLOWS DOWN TOO!", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== E · NOBEL
const NB = { eth: 240, md: { x: 740, y: 400 }, ph: { x: 1290, y: 340, w: 340, h: 440 }, host: 1720 } as const;
const nbNeon = [circleProp("nobel-medal", NB.md.x, NB.md.y, 218, NEO.gold)];
const NB_KEYS: readonly CamKey[] = [[D4.to, 1.0, 960, 540], [D5.from - 0.65, 1.0, 960, 540], [D5.from, 1.2, NB.md.x + 60, 450]];
const Nobel: React.FC<Now> = ({ now }) => (
  <>
    <SafeShot now={now} keys={NB_KEYS} worldW={1920} shot="sd-nobel">
      <Room w={1920} wall="#ffd0dc" floor="#8fb8e8" />
      <NeonGroup props={nbNeon} />
      <L kind="props">
        <g transform={`translate(${NB.md.x} ${NB.md.y})`} {...O} strokeWidth={3}>
          <circle r={198} fill="#ffd23f" /><circle r={168} fill="#ffe88a" />
          {now < T7.y1936 - 0.1 ? <><g transform="translate(-70 -40) scale(0.62)"><Nerve c="#ff9fb8" /></g><g transform="translate(70 -40) scale(0.62)"><Nerve c="#8fc4f7" f={-1} /></g>{Array.from({ length: 5 }, (_, k) => <circle key={k} cx={4 * Math.sin(now * 5 + k)} cy={-60 + k * 10} r={4.6} fill="#5fd08a" strokeWidth={2} />)}<T x={0} y={58} t="NERVES SPEAK IN" size={28} c={PAL.navy} /><T x={0} y={102} t="CHEMICALS" size={44} c="#2f8f5b" /></> : <><T x={0} y={-30} t="NOBEL PRIZE" size={42} c={PAL.navy} /><T x={0} y={62} t="1936" size={92} c="#c9343f" /></>}
        </g>
      </L>
      <Icon x={NB.ph.x} y={NB.ph.y} p={box(now, D4.to - 1.2, T7.y1936 - 0.35)}><DreamIdea /></Icon>
      {now > T7.y1936 - 0.1 && <Framed item={ARCHIVE.loewiDale1936} x={NB.ph.x} y={NB.ph.y} w={NB.ph.w} h={NB.ph.h} p={box(now, T7.y1936)} t={(now - T7.y1936) / 10} label="DALE + LOEWI, 1936" />}
      <Ethan x={NB.eth} y={FEET} scale={CAST_S} facing={1} expression="happy" rightArm={now > T7.prove - 0.3 ? 46 : 16} />
      <Host now={now} x={NB.host} wow={now > T7.y1936} />
    </SafeShot>
    <Screen><Caps now={now} rows={[[T7.born, T7.prove - 0.1, "AN EXPERIMENT BORN IN A DREAM"], [T7.prove, T7.y1936 - 0.1, "NERVES SPEAK IN CHEMICALS", C_GOOD], [T7.shared, D5.from - 0.2, "SHARED WITH HENRY DALE", C_KEY]]} /></Screen>
  </>
);

// ================================================================== F · LUCKY FLUKES?
const FK = { w: 250, bd: { x: 780, y: 380, w: 480, h: 470 }, ph: { x: 1330, y: 330, w: 370, h: 370 }, host: 1730 } as const;
const fkNeon = [pn("fluke-board", FK.bd, NEO.purple)];
const FK_KEYS: readonly CamKey[] = [[D5.to, 1.0, 960, 540], [D6.from - 0.65, 1.0, 960, 540], [D6.from, 1.18, FK.bd.x + 60, 440]];
const Fluke: React.FC<Now> = ({ now }) => {
  const { x, y } = FK.bd;
  const yr = now > T7.y2010 - 0.1;
  const roll = now < T7.flukes ? now * 140 : T7.flukes * 140;
  return (
    <>
      <SafeShot now={now} keys={FK_KEYS} worldW={1920} shot="sd-fluke">
        <Room w={1920} wall="#c9f0e6" floor="#f0b0a0" />
        <NeonGroup props={fkNeon} />
        <L kind="props">
          <Panel {...FK.bd} />
          <g transform={`translate(${x} ${y})`} {...O} strokeWidth={3}>
            {!yr ? <><g transform={`translate(-88 -40) rotate(${roll})`}><rect x={-64} y={-64} width={128} height={128} rx={22} fill="#ff6b6b" />{[[-30, -30], [30, 30], [0, 0], [30, -30], [-30, 30]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={11} fill="#ffffff" stroke="none" />)}</g><g transform={`translate(96 -10) rotate(${-roll * 0.8})`}><rect x={-58} y={-58} width={116} height={116} rx={20} fill="#5b9cf5" />{[[-26, -26], [26, 26], [0, 0]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={11} fill="#ffffff" stroke="none" />)}</g><T x={0} y={172} t="JUST LUCK?" size={62} c={PAL.navy} /></>
              : <><T x={0} y={-60} t="2010" size={136} c="#6a4fd0" /><path d="M -170 -20 L 170 -20" strokeWidth={5} /><T x={0} y={56} t="LEVEL 5," size={58} c={PAL.navy} /><T x={0} y={122} t="ON TRIAL" size={58} c={PAL.navy} />{now > T7.curr - 0.1 && <T x={0} y={190} t="CURRENT BIOLOGY" size={38} c="#2f8f5b" />}</>}
          </g>
        </L>
        {!yr && <Ethan x={FK.w} y={FEET} scale={CAST_S} facing={1} expression="neutral" />}
        {yr && <Toon x={FK.w} y={FEET} scale={CAST_S} facing={1} body="dress" labcoat color="#7ed0a7" hair="bob" hairColor="#7a4a2a" headShape="oval" shoes="#4a4e69" expression="happy" rightArm={now > T7.test ? 30 : 16} />}
        <NameTag x={FK.w} y={152} name="ERIN WAMSLEY" sub="HARVARD" p={box(now, T7.wams)} />
        <Icon x={FK.ph.x} y={FK.ph.y} p={box(now, D5.to - 1.2, T7.stick - 0.4)}><Clover /></Icon>
        {now > T7.stick - 0.2 && <Framed item={ARCHIVE.stickgold} x={FK.ph.x} y={FK.ph.y} w={FK.ph.w} h={FK.ph.h} p={box(now, T7.stick - 0.1)} t={(now - T7.stick) / 12} label="ROBERT STICKGOLD" />}
        <Host now={now} x={FK.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.decades, T7.flukes - 0.1, "WAS LOEWI JUST LUCKY?"], [T7.y2010, T7.test - 0.1, "HARVARD, 2010", C_KEY], [T7.test, D6.from - 0.2, "A CONTROLLED STUDY", C_GOOD]]} /></Screen>
    </>
  );
};

// ================================================================== G · MAZE
const MZ = { fl: { x: 1410, y: 320, w: 680, h: 383 }, scr: { x: 700, y: 330, w: 460, h: 380 }, host: 1700 } as const;
const mzNeon = [frNeon("maze-s34", MZ.fl, NEO.pink), pn("maze-screen", MZ.scr, NEO.blue)];
const MZ_KEYS: readonly CamKey[] = [[D6.to, 1.0, 960, 540], [D7.from - 0.65, 1.0, 960, 540], [D7.from, 1.18, MZ.scr.x + 80, 430]];
const WALLS = "M -160 -120 L 160 -120 L 160 120 L -160 120 L -160 -70 M -110 -120 L -110 -20 M -110 30 L -110 70 L -20 70 M -60 -70 L 60 -70 L 60 20 M -60 -70 L -60 20 L 10 20 M 110 -120 L 110 -20 M 110 30 L 110 120 M 60 70 L 110 70 M 10 -30 L 10 20";
const PATHP: readonly (readonly [number, number])[] = [[-135, -96], [-135, 96], [36, 96], [36, 45], [85, 45], [85, -96], [-86, -96], [-86, 45], [-140, 5]];
const alongPath = (k: number) => { const n = PATHP.length - 2; const u = clamp01(k) * n; const i = Math.min(n - 1, Math.floor(u)); const f = u - i; return { x: lerp(PATHP[i][0], PATHP[i + 1][0], f), y: lerp(PATHP[i][1], PATHP[i + 1][1], f) }; };
const Maze: React.FC<Now> = ({ now }) => {
  const { x, y, w, h } = MZ.scr;
  const nap = ease(now, T7.nap - 0.15, T7.nap + 0.35) * (1 - ease(now, T7.five - 0.1, T7.five + 0.4));
  const st = now < T7.after - 0.15 ? 0 : now < T7.five - 0.15 ? 1 : 2;
  const p = alongPath(st === 2 ? (now - T7.five) / 4 : ((now - D6.to) * 0.16) % 1);
  return (
    <>
      <SafeShot now={now} keys={MZ_KEYS} worldW={1920} shot="sd-maze">
        <Room w={1920} wall="#ffe9b5" floor="#a8b4f0" />
        <NeonGroup props={mzNeon} />
        <L kind="props">
          <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={20} fill="#ffffff" {...O} strokeWidth={2.8} />
          <path d={`M ${x - 60} ${y + h / 2 + 24} L ${x - 80} 640 L ${x + 80} 640 L ${x + 60} ${y + h / 2 + 24} Z`} fill="#c0c7d4" {...O} strokeWidth={2.8} />
          <rect x={x - 260} y={640} width={520} height={28} rx={8} fill="#ffffff" {...O} strokeWidth={2.8} /><path d={`M ${x - 230} 668 L ${x - 230} ${FEET - 4} M ${x + 230} 668 L ${x + 230} ${FEET - 4}`} {...O} strokeWidth={16} />
          <g transform={`translate(${x} ${y})`}>
            <rect x={-w / 2 + 20} y={-h / 2 + 20} width={w - 40} height={h - 40} rx={12} fill={st === 1 ? "#4a5cc4" : "#24305e"} {...O} strokeWidth={2.4} />
            {st !== 1 && <g transform="translate(0 10)"><path d={WALLS} fill="none" stroke="#7cf2c3" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /><circle cx={p.x} cy={p.y} r={12} fill="#ffd23f" {...O} strokeWidth={2.6} /></g>}
            {st === 1 && <><T x={0} y={-60} t="90 MINUTES" size={62} c="#ffd23f" /><T x={0} y={20} t="HALF: AWAKE" size={46} c="#ffffff" />{now > T7.nap - 0.1 && <T x={0} y={92} t="HALF: NAP" size={46} c="#a9d8ff" />}</>}
          </g>
        </L>
        <Vol n={3} x={230} y={FEET} scale={CAST_S} facing={1} expression={nap > 0.5 ? "asleep" : "happy"} rightArm={st === 1 ? 14 : 24} />
        <Fl now={now} n={34} f={MZ.fl} />
        {nap > 0.01 && <g opacity={nap}><Fl now={now} n={35} f={MZ.fl} /></g>}
        <Icon x={1230} y={680} p={box(now, T7.n99, T7.after)}><rect x={-230} y={-52} width={460} height={104} rx={22} fill="#ffd23f" /><T x={0} y={17} t="99 VOLUNTEERS" size={52} c={PAL.navy} /></Icon>
        <Icon x={1230} y={680} p={box(now, T7.five)}><rect x={-230} y={-52} width={460} height={104} rx={22} fill="#7cf2c3" /><T x={0} y={17} t="5 HOURS LATER" size={52} c={PAL.navy} /></Icon>
        <Host now={now} x={MZ.host} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.asked, T7.maze - 0.1, "THE TASK…"], [T7.maze, T7.after - 0.1, "LEARN A VIRTUAL 3D MAZE", C_KEY], [T7.after, T7.nap - 0.1, "THEN: STAY AWAKE…"], [T7.nap, T7.five - 0.1, "…OR TAKE A NAP", C_KEY], [T7.again, D7.from - 0.15, "TESTED AGAIN"]]} /></Screen>
    </>
  );
};

// ================================================================== H · RESULTS
const RZ = { v: 210, bd: { x: 850, y: 400, w: 860, h: 580 }, host: 1740 } as const;
const rzNeon = [pn("maze-results", RZ.bd, NEO.cyan)];
const RZ_KEYS: readonly CamKey[] = [[D7.to, 1.0, 960, 540], [D8.from - 0.65, 1.0, 960, 540], [D8.from, 1.15, RZ.bd.x + 80, 450]];
const MazeBars: React.FC<Now> = ({ now }) => {
  const { x, y } = RZ.bd;
  const bar = (bx: number, h: number, q: number, c: string, t1: string, t2: string) => { const k = ease(now, q, q + 0.8); return <g>{k > 0.02 && <rect x={bx - 80} y={140 - h * k} width={160} height={h * k} rx={8} fill={c} {...O} strokeWidth={2.8} />}<T x={bx} y={182} t={t1} size={36} c={PAL.navy} /><T x={bx} y={218} t={t2} size={28} c="#6a7390" /></g>; };
  return (
    <>
      <SafeShot now={now} keys={RZ_KEYS} worldW={1920} shot="sd-mazebars">
        <Room w={1920} wall="#dcd3ff" floor="#9fd6a8" />
        <NeonGroup props={rzNeon} />
        <L kind="props">
          <Panel {...RZ.bd} />
          <g transform={`translate(${x} ${y})`}>
            <T x={0} y={-226} t="HOW MUCH BETTER?" size={52} c={PAL.navy} /><path d="M -400 140 L 400 140" {...O} strokeWidth={5} />
            {bar(-270, 5, T7.none, "#ff8a8a", "STAYED AWAKE", "almost nothing")}{bar(0, 28, T7.modest, "#8fc4f7", "NAPPED", "no maze dream")}{now > T7.tiny - 0.1 && bar(270, 280, T7.ten, "#5fd08a", "DREAMED OF IT", "just 4 people")}
            {now > T7.ten + 0.5 && <T x={270} y={20} t="× 10" size={66} c="#ffffff" />}
            {([[-270, T7.none], [0, T7.modest], [270, T7.ten]] as const).map(([bx, q]) => <Slot key={bx} x={bx} y={18} w={170} h={220} on={now < q + 0.1} />)}
            {now > T7.ten && <T x={0} y={266} t="picture only: “roughly ten times more”" size={26} c="#8b93a7" hand />}
          </g>
          <T x={1485} y={120} t="WHO DID BEST?" size={42} c={PAL.navy} />
          {[0, 1, 2, 3].map((i) => <Slot key={i} x={1420 + (i % 2) * 130} y={233 + Math.floor(i / 2) * 170} w={104} h={136} on={now < T7.four + i * 0.14 + 0.15} />)}
          {now > T7.four - 0.1 && [0, 1, 2, 3].map((i) => { const k = box(now, T7.four + i * 0.14); return <g key={i} transform={`translate(${1420 + (i % 2) * 130} ${230 + Math.floor(i / 2) * 170}) scale(${k})`} {...O} strokeWidth={3}><path d="M -40 62 Q -40 8 0 8 Q 40 8 40 62 Z" fill={["#ff9f45", "#7a6cf0", "#5fc4c9", "#ff7f9f"][i]} /><circle cy={-24} r={32} fill="#ffffff" /><path d="M -11 -26 l 0.1 0 M 11 -26 l 0.1 0" strokeWidth={8} /><path d="M -11 -10 Q 0 1 11 -10" fill="none" strokeWidth={4} /></g>; })}
        </L>
        <Stamp now={now} at={T7.clue} x={1490} y={560} t="A CLUE" size={56} />
        <Vol n={0} x={RZ.v} y={FEET} scale={1.6} facing={1} expression={now > T7.ten ? "shock" : "neutral"} rightArm={now > T7.ten ? 26 : 16} />
        <Host now={now} x={RZ.host} wow={now > T7.ten} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.awake, T7.none - 0.1, "EVEN THINKING ABOUT THE MAZE…"], [T7.none, T7.napped - 0.1, "…BARELY HELPED", C_WARN], [T7.napped, T7.tiny - 0.1, "A NAP HELPED A LITTLE"], [T7.tiny, T7.ten - 0.1, "BUT FOUR DREAMED OF THE MAZE", C_KEY], [T7.ten, T7.small - 0.1, "ROUGHLY 10× THE IMPROVEMENT", C_GOOD], [T7.small, D8.from - 0.2, "FOUR PEOPLE: A CLUE, NOT A LAW", C_WARN]]} /></Screen>
    </>
  );
};

// ================================================================== I · BAT CAVES
const BC = { v: 240, bd: { x: 740, y: 390, w: 500, h: 500 }, fl: { x: 1420, y: 320, w: 660, h: 371 }, host: 1690 } as const;
const bcNeon = [frNeon("bats-s36", BC.fl, NEO.blue), pn("bats-board", BC.bd, NEO.pink)];
const BC_KEYS: readonly CamKey[] = [[D8.to, 1.0, 960, 540], [D9.from - 0.65, 1.0, 960, 540], [D9.from, 1.18, BC.fl.x - 120, 430]];
const Bats: React.FC<Now> = ({ now }) => {
  const { x, y } = BC.bd;
  return (
    <>
      <SafeShot now={now} keys={BC_KEYS} worldW={1920} shot="sd-bats">
        <Room w={1920} wall="#c4e6ff" floor="#e8b56c" />
        <NeonGroup props={bcNeon} />
        <L kind="props"><Panel {...BC.bd} /><T x={x} y={y - 180} t="WHAT THEY DREAMED" size={42} c={PAL.navy} /></L>
        {([[-80, T7.exact], [46, T7.bats], [172, T7.music]] as const).map(([dy, q]) => <Slot key={dy} x={x} y={y + dy} w={436} h={100} on={now < q + 0.25} />)}
        {([[-80, T7.exact, "EXACT REPLAY", "#ffd0c9"], [46, T7.bats, "BAT CAVES", "#c9d3ff"], [172, T7.music, "THE MAZE'S MUSIC", "#c9f5d8"]] as const).map(([dy, q, t, c], i) => (
          <Icon key={t} x={x} y={y + dy} p={box(now, q - 0.05)}><rect x={-220} y={-52} width={440} height={104} rx={20} fill={c} /><T x={42} y={13} t={t} size={i === 2 ? 34 : 38} c={PAL.navy} />
            <g transform="translate(-166 0)">
              {i === 0 && <><rect x={-34} y={-26} width={68} height={46} rx={7} fill="#24305e" /><path d="M -10 -14 L 14 -3 L -10 8 Z" fill="#ffffff" /><path d="M -16 32 L 16 32" strokeWidth={6} /></>}
              {i === 1 && <path d={`M 0 -10 L 7 -24 L 12 -8 Q 28 ${-34 + 8 * Math.sin(now * 14)} 42 ${-14 + 10 * Math.sin(now * 14)} Q 28 -4 24 14 Q 12 4 0 22 Q -12 4 -24 14 Q -28 -4 -42 ${-14 + 10 * Math.sin(now * 14)} Q -28 ${-34 + 8 * Math.sin(now * 14)} -12 -8 L -7 -24 Z`} fill="#4a3f7a" />}
              {i === 2 && <><path d="M -14 22 L -14 -28 L 22 -36 L 22 14" fill="none" strokeWidth={7} /><ellipse cx={-23} cy={23} rx={13} ry={10} fill="#2b2b3a" /><ellipse cx={13} cy={15} rx={13} ry={10} fill="#2b2b3a" /></>}
            </g>
          </Icon>
        ))}
        <Tick x={x + 212} y={y - 124} p={box(now, T7.video)} s={0.8} />
        <Fl now={now} n={36} f={BC.fl} />
        <Vol n={0} x={BC.v} y={FEET} scale={CAST_S} facing={1} expression={now > T7.bats ? "happy" : "neutral"} rightArm={now > T7.bats ? 26 : 16} />
        <Host now={now} x={BC.host} wow={now > T7.bats} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.notice, T7.exact - 0.1, "NOTICE WHAT IS MISSING"], [T7.exact, T7.bats - 0.6, "NOT A VIDEO REPLAY", C_WARN], [T7.bats, T7.music - 0.1, "ONE EXPLORED BAT CAVES", C_KEY], [T7.music, T7.check - 0.1, "ONE HEARD THE MAZE'S MUSIC", C_KEY], [T7.check, D9.from - 0.2, "WITH PEOPLE AT CHECKPOINTS"]]} /></Screen>
    </>
  );
};

// ================================================================== J · LINKS
const LK = { eth: 240, bd: { x: 990, y: 400, w: 1020, h: 570 }, host: 1745 } as const;
const lkNeon = [pn("links-board", LK.bd, NEO.purple)];
const LK_KEYS: readonly CamKey[] = [[D9.to, 1.0, 960, 540], [ACT7_END, 1.0, 960, 540]];
const NODES: readonly (readonly [number, number, string, string])[] = [[-400, -90, "WORK", "#ffb8a8"], [-200, 40, "A SONG", "#ffe27a"], [0, -110, "THE BEACH", "#a9e4ff"], [200, 40, "GRANDMA", "#ffc9e6"], [400, -90, "A MAZE", "#b6f0cb"]];
const LINKS: readonly (readonly [number, number])[] = [[0, 4], [1, 3], [0, 2], [2, 4], [0, 3], [1, 4]];
export const Links: React.FC<Now> = ({ now }) => {
  const { x, y } = LK.bd;
  const wall = now > T7.why - 0.15;
  const lin = ease(now, T7.rigid - 0.2, T7.rigid + 0.8) * (1 - ease(now, T7.link - 0.3, T7.link + 0.2));
  const open = ease(now, T7.unlock, T7.unlock + 0.7);
  return (
    <>
      <SafeShot now={now} keys={LK_KEYS} worldW={1920} shot="sd-links">
        <Room w={1920} wall="#ffd9c0" floor="#a5c8f0" />
        <NeonGroup props={lkNeon} />
        <L kind="props">
          <Panel {...LK.bd} c={wall ? "#fff6dc" : "#2f3580"} />
          <g transform={`translate(${x} ${y})`}>
            {!wall && (
              <g>
                {lin > 0.01 && [0, 1, 2, 3].map((i) => <path key={i} d={`M ${NODES[i][0]} ${NODES[i][1]} L ${NODES[i + 1][0]} ${NODES[i + 1][1]}`} stroke="#ffffff" strokeWidth={8} opacity={lin} />)}
                {LINKS.map(([a, b], i) => { const k = ease(now, T7.link + i * 0.5, T7.link + 0.7 + i * 0.5); const m = { x: (NODES[a][0] + NODES[b][0]) / 2, y: (NODES[a][1] + NODES[b][1]) / 2 + (i % 2 ? 150 : -120) }; return k > 0.01 ? <path key={i} d={`M ${NODES[a][0]} ${NODES[a][1]} Q ${m.x} ${m.y} ${NODES[b][0]} ${NODES[b][1]}`} fill="none" stroke={["#ffd23f", "#7cf2c3", "#ff8fb3", "#8fd4ff", "#ffb35c", "#c9a6ff"][i]} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1`} /> : null; })}
                {NODES.map(([nx, ny, t, c]) => <g key={t}><rect x={nx - 90} y={ny - 40} width={180} height={80} rx={40} fill={c} {...O} strokeWidth={2.8} /><T x={nx} y={ny + 11} t={t} size={29} c={PAL.navy} /></g>)}
                <T x={0} y={236} t={now > T7.hyper + 0.6 ? "HYPER-ASSOCIATIVITY" : now > T7.link - 0.1 ? "DREAMING: FAR LINKS" : "AWAKE: STEP BY STEP"} size={56} c="#ffd23f" />
              </g>
            )}
            {wall && (
              <g {...O} strokeWidth={2.8}>
                <rect x={-330} y={-240} width={660} height={400} rx={8} fill="#e07f63" />
                {Array.from({ length: 8 }, (_, r) => <path key={r} d={`M -330 ${-240 + r * 50} L 330 ${-240 + r * 50} ${Array.from({ length: 6 }, (_, c) => `M ${-330 + 55 + c * 110 + (r % 2 ? 55 : 0)} ${-240 + r * 50} l 0 50`).slice(0, r % 2 ? 5 : 6).join(" ")}`} stroke="#a5523a" strokeWidth={4} fill="none" />)}
                {open > 0.01 && <g opacity={Math.min(1, open * 2)}><rect x={-100} y={-180} width={200} height={340} fill="#fff3b0" /><path d={`M -100 -180 L ${lerp(100, -30, open)} ${lerp(-180, -206, open)} L ${lerp(100, -30, open)} ${lerp(160, 186, open)} L -100 160 Z`} fill="#7a6cf0" /><circle cx={lerp(76, -46, open)} cy={0} r={9} fill="#ffd23f" /></g>}
                <T x={0} y={246} t={now > T7.unlock ? "AFTER A NIGHT OF SLEEP" : "THE PROBLEM, 4 PM"} size={54} c={now > T7.unlock ? "#2f8f5b" : "#c9343f"} />
              </g>
            )}
          </g>
        </L>
        <Ethan x={LK.eth} y={FEET} scale={CAST_S} facing={1} expression={wall ? (now > T7.unlock ? "happy" : "worried") : now > T7.link ? "happy" : "neutral"} rightArm={now > T7.link && !wall ? 25 : now > T7.unlock ? 28 : 16} />
        <Host now={now} x={LK.host} wow={now > T7.unlock} />
      </SafeShot>
      <Screen><Caps now={now} rows={[[T7.inDreams, T7.link - 0.1, "THE RULES GET LOOSER"], [T7.link, T7.hyper - 0.1, "DISTANT MEMORIES CONNECT", C_KEY], [T7.why, T7.unlock - 0.1, "THAT MAY BE WHY…"], [T7.unlock, ACT7_END - 0.05, "…IT CAN SUDDENLY UNLOCK", C_GOOD]]} /></Screen>
    </>
  );
};
export const LINKS_GATE = gr(LK_KEYS, ACT7_END, LK.bd);

// ------------------------------------------------------------------ scene list
export const ACT7_SCENES = [
  crossScene("sd-dive-shaft5", D0.from, D0.to, { outer: Therapist, inner: Shaft5, portal: THERAPIST_GATE, flash: null }),
  mkScene("sd-shaft5", D0.to, D1.from, Shaft5),
  crossScene("sd-door5", D1.from, D1.to, { outer: Shaft5, inner: Legends, portal: SHAFT_GATE5, openAt: 0.6, flash: null }),
  mkScene("sd-legends", D1.to, D2.from, Legends),
  crossScene("sd-dive-legends", D2.from, D2.to, { outer: Legends, inner: Note, portal: gr(LG_KEYS, D2.from, LG.bd), flash: null }),
  mkScene("sd-note", D2.to, D3.from, Note),
  crossScene("sd-dive-note", D3.from, D3.to, { outer: Note, inner: Lab, portal: gr(NT_KEYS, D3.from, NT.fl), flash: null }),
  mkScene("sd-lab", D3.to, D4.from, Lab),
  crossScene("sd-dive-lab", D4.from, D4.to, { outer: Lab, inner: Nobel, portal: gr(LB_KEYS, D4.from, LB.fl), flash: null }),
  mkScene("sd-nobel", D4.to, D5.from, Nobel),
  crossScene("sd-dive-medal", D5.from, D5.to, { outer: Nobel, inner: Fluke, portal: gr(NB_KEYS, D5.from, { x: NB.md.x, y: NB.md.y, w: 330, h: 300 }), flash: null }),
  mkScene("sd-fluke", D5.to, D6.from, Fluke),
  crossScene("sd-dive-fluke", D6.from, D6.to, { outer: Fluke, inner: Maze, portal: gr(FK_KEYS, D6.from, FK.bd), flash: null }),
  mkScene("sd-maze", D6.to, D7.from, Maze),
  crossScene("sd-dive-maze", D7.from, D7.to, { outer: Maze, inner: MazeBars, portal: gr(MZ_KEYS, D7.from, MZ.scr), flash: null }),
  mkScene("sd-mazebars", D7.to, D8.from, MazeBars),
  crossScene("sd-dive-bars", D8.from, D8.to, { outer: MazeBars, inner: Bats, portal: gr(RZ_KEYS, D8.from, RZ.bd), flash: null }),
  mkScene("sd-bats", D8.to, D9.from, Bats),
  crossScene("sd-dive-bats", D9.from, D9.to, { outer: Bats, inner: Links, portal: gr(BC_KEYS, D9.from, BC.fl), flash: null }),
  mkScene("sd-links", D9.to, ACT7_END, Links),
];

export const ACT7_SFX: SfxCue[] = [
  cue(D0.from, "whoosh"), cue(T7.rarer - 0.4, "whoosh-soft"), cue(T7.l5, "ding", 0.45), cue(T7.solver, "stone-grind", 0.35), cue(D1.from, "whoosh"),
  cue(T7.hist + 0.4, "pop-small"), cue(T7.legends, "knock", 0.45), cue(T7.nobelw, "click"), cue(T7.loewi - 0.15, "camera-shutter", 0.45), cue(T7.debate - 0.2, "swipe", 0.5), cue(T7.sparks, "neuron-zap", 0.5), cue(T7.chem, "pop"), cue(D2.from, "whoosh"),
  cue(T7.design - 0.2, "sparkle-twinkle", 0.4), cue(T7.scrib, "marker", 0.45), cue(T7.scrib + 1.0, "marker", 0.4), cue(T7.morn, "pop-small"), cue(T7.morn + 1.2, "pop"), cue(T7.dream2 + 0.5, "sparkle-twinkle", 0.4), cue(D3.from, "whoosh"),
  cue(T7.risk + 0.4, "footsteps", 0.4), cue(T7.three, "clock-tick", 0.5), cue(T7.hearts, "pop"), cue(T7.vagus, "neuron-zap", 0.5), cue(T7.slow, "click"), cue(T7.fluid, "swipe", 0.5), cue(T7.second, "pop"), cue(T7.slow2 + 0.1, "ding", 0.45), cue(D4.from, "whoosh"),
  cue(T7.prove - 0.3, "pop-small"), cue(T7.y1936, "camera-shutter", 0.45), cue(T7.shared, "ding", 0.4), cue(D5.from, "whoosh"),
  cue(T7.flukes, "knock", 0.45), cue(T7.y2010 - 0.1, "swipe", 0.5), cue(T7.wams, "pop"), cue(T7.stick - 0.1, "camera-shutter", 0.45), cue(T7.curr, "click"), cue(D6.from, "whoosh"),
  cue(T7.n99, "pop"), cue(T7.maze, "click"), cue(T7.after, "swipe", 0.5), cue(T7.nap, "whoosh-soft"), cue(T7.five, "pop"), cue(T7.again, "click"), cue(D7.from, "whoosh"),
  cue(T7.none, "marker", 0.4), cue(T7.modest, "marker", 0.4), cue(T7.four, "pop"), cue(T7.four + 0.28, "pop", 0.8), cue(T7.ten, "marker", 0.45), cue(T7.ten + 0.6, "ding", 0.45), cue(T7.clue, "knock", 0.45), cue(D8.from, "whoosh"),
  cue(T7.exact, "pop"), cue(T7.video, "click"), cue(T7.bats, "pop", 0.8), cue(T7.music, "pop"), cue(T7.check, "pop-small"), cue(D9.from, "whoosh"),
  cue(T7.rigid, "click"), ...LINKS.map((_, i) => cue(T7.link + i * 0.5, i % 2 ? "click" : "pop-small", 0.8)), cue(T7.hyper + 0.6, "notification", 0.45), cue(T7.why - 0.15, "swipe", 0.5), cue(T7.brick, "knock", 0.5), cue(T7.unlock, "stone-grind", 0.35), cue(T7.unlock + 0.7, "ding", 0.4),
];
