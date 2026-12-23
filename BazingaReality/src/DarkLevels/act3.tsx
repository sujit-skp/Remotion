// Story 17.3 · ACT 3 = PART 3 ("Manipulators use anchoring everywhere…" → "…a cage you helped build.")
// Claude, 2026-12-22. Opens in act2's LAB 1974 (anchors everywhere), then:
//  A  dive into the globe frame (Flow s14) → OFFICE: Ethan at his desk, the boss; 3 hours wanted, the whole weekend
//     asked (calendar + bubble, Flow s15), "No.", the "compromise" to 3 hours, relief; COUNTER-MOVE: the anchors (65, $400,
//     the whole weekend) erased, "what is it really worth?"; LEVEL 3 door, centred → dive →
//  B  FLIP: the board (Level 2 big → small, Level 3 small → big), the mirror: Ethan's reflection on a string (identity)
//     → dive into the mirror →
//  C  STREET 1966: Freedman & Fraser (plain figures: no Commons portrait found / not searched, see archive.ts), billboard Flow s16 → s17, house A + the ghost
//     DRIVE CAREFULLY sign: 83 % no / 17 %; house B two weeks earlier: the 3-inch sticker (Flow s18 + a magnifier),
//     almost everyone yes; two weeks later the real sign, 76 %, more than 4×, FOOT-IN-THE-DOOR → push in on homeowner B
//     → dive into his head →
//  D  MIND: the Brain, his SELF-IMAGE file gets the new line (typed as spoken), the padlock shuts, "NO" bounces off
//     → dive into the padlock →
//  E  FENCE: Ethan in a meadow; "just…" requests, the fence closes in step by step → a cage (Flow s19).
//     (Part 4 continues here: "The counter-move for Level Three…")
import React from "react";
import { ACT2_END, LAB74_OUT, Lab74 } from "./act2";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, STEP_C, Shield } from "./lib/sets1";
import { LAB74 } from "./lib/sets2";
import {
  AnchorChip,
  DriveSign,
  Eraser,
  FENCE,
  FLIP,
  FLIP_GATE,
  Fence,
  FenceBack,
  FlipBack,
  FlipBoard,
  MIND,
  MIND_GATE,
  MindBack,
  OFF,
  OFF_DOOR,
  OfficeBack,
  ST,
  SelfImage,
  Sticker,
  StreetBack,
  WeekendCal,
  Contract,
  signTop,
} from "./lib/sets3";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 300; // every lookup anchored after the Part 2 cut
export const T3 = {
  everywhere: at("Manipulators use anchoring", A),
  extra: at("three extra hours", A),
  notAsk: at("they do not ask", A),
  anchor: at("outrageous anchor", A),
  cover: at("cover the entire weekend", A),
  recoil: at("When you recoil", A),
  compromise: at("compromise", A),
  down3: at("down to three hours", A),
  suddenly: at("Suddenly, three hours", A),
  counter: at("The counter-move for Level Two", A),
  firstNum: at("first number", A),
  crossed: at("crossed-out price", A),
  extreme: at("extreme demand", A),
  erase: at("mentally erase it", A),
  question: at("ask one question", A),
  ifNever: at("If I had never heard", A),
  level3: at("Now we step up to Level Three", A),
  tinyEnd: endOf("The Tiny Yes", A),
  startsBig: at("starts big and drops small", A),
  opposite: at("exact opposite", A),
  dangerous: at("even more dangerous", A),
  identity: at("your own identity against you", A),
  y1966: at("nineteen sixty-six", A),
  freedman: at("Jonathan Freedman", A),
  doorToDoor: at("went door to door", A),
  ridiculous: at("ridiculous favor", A),
  hugeSign: at("huge, badly lettered sign", A),
  no83: at("eighty-three percent", A),
  only17: at("Only seventeen percent", A),
  different: at("Then the researchers tried", A),
  earlier: at("Two weeks earlier", A),
  tiny: at("tiny, effortless favor", A),
  sticker: at("three-inch sticker", A),
  almost: at("Almost everyone said yes", A),
  later: at("Two weeks later", A),
  ugly: at("huge, ugly sign", A),
  yes76: at("seventy-six percent", A),
  quadrupled: at("more than quadrupled", A),
  called: at("Freedman and Fraser called", A),
  fitd: at("Foot-in-the-Door Technique", A),
  why: at("Why did a three-inch", A),
  because: at("Because once you say yes", A),
  iGuess: at("I guess", 420),
  helpsEnd: endOf("helps out", 420),
  locked: at("Once that identity is locked in", A),
  sayNo: at("saying no to the bigger", A),
  contradict: at("contradicting yourself", A),
  manip: at("Manipulators, from scammers", A),
  massive: at("massive boundary violation", A),
  tinyYes: at("They start with a tiny", A),
  just1: at("Just stay ten minutes late", A),
  just2: at("Just lend me twenty dollars", A),
  just3: at("Just tell me your phone password", A),
  each: at("Each tiny yes", A),
  inch: at("one inch closer", A),
  cage: at("a cage you helped build", A),
};
export const ACT3_END = mid("a cage you helped build", "The counter-move for Level Three", 450);
/** Part 4 opens in the fence scene (counter-move for Level 3, then the LEVEL 4 door). */
export const T3B = {
  counter3: at("The counter-move for Level Three", A),
  evaluate: at("evaluate every new request", A),
  separate: at("completely separate", A),
  sayingYes: at("Saying yes once", A),
  lifetime: at("lifetime contract", A),
  level4: at("Now we climb to Level Four", A),
  repEnd: endOf("The Repeated Lie", A),
};
/** Part 4's first travel: through the LEVEL 4 door in the meadow. */
export const FENCE_OUT = { from: T3B.repEnd - 0.1, to: T3B.repEnd + 1.0 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = LAB74_OUT; // into the globe frame → the office
const D2 = { from: T3.tinyEnd - 0.1, to: T3.tinyEnd + 1.0 }; // through the LEVEL 3 door
const D3 = { from: T3.y1966 - 0.55, to: T3.y1966 + 0.55 }; // into the mirror
const D4 = { from: T3.because - 0.55, to: T3.because + 0.55 }; // into homeowner B's head
const D5 = { from: T3.manip - 0.55, to: T3.manip + 0.55 }; // into the padlock

// ================================================================== A · OFFICE
const OFF_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T3.level3 - 0.1, 1.0, 960, 540],
  [D2.from, 1.25, OFF.door.x, 600], // the LEVEL 3 door centred; nobody in front of it
];
const CHIPS = [
  { y: 240, t: "65", fill: "#ffd23f", at: () => T3.firstNum, strike: false, size: 60 },
  { y: 370, t: "$400", fill: "#ffffff", at: () => T3.crossed, strike: true, size: 60 },
  { y: 500, t: "THE WHOLE WEEKEND", fill: "#ff8c8c", at: () => T3.extreme, strike: false, size: 48 },
] as const;
const Office: React.FC<{ readonly now: number }> = ({ now }) => {
  const bossO = 1 - ease(now, T3.counter, T3.counter + 0.5);
  const calGone = ease(now, T3.down3, T3.down3 + 0.5);
  const mood =
    now < T3.anchor ? "neutral" : now < T3.recoil ? "worried" : now < T3.down3 ? "shock" : now < T3.counter ? "happy" : now < T3.ifNever ? "smug" : now < T3.level3 ? "neutral" : "happy";
  const eraseK = (i: number) => ease(now, T3.erase + 0.28 * i, T3.erase + 0.28 * i + 0.3);
  const eraserT = clamp01((now - T3.erase) / 0.9);
  return (
    <>
      <SafeShot now={now} keys={OFF_KEYS} worldW={OFF.w} shot="dl-office">
        <OfficeBack />
        <FlowPic n={15} now={now} at={D1.to} shape={{ kind: "rect", x: OFF.frame.x, y: OFF.frame.y, w: OFF.frame.w, h: OFF.frame.h, rx: 12 }} />
        <WeekendCal ask={ease(now, T3.cover - 0.2, T3.cover + 0.4)} cross={ease(now, T3.recoil + 0.3, T3.recoil + 0.8)} three={pop(now, T3.down3 + 0.2)} erase={calGone} />
        <Ethan x={OFF.ethanX} y={FEET} scale={CAST_S} facing={1} sitting expression={mood} sweat={now > T3.recoil && now < T3.down3 ? 1 : 0} leftArm={20} rightArm={26} />
        {bossO > 0.01 && (
          <Toon x={OFF.bossX} y={FEET} scale={CAST_S} facing={-1} body="shirt" color="#7b8494" trousers="#4b5563" shoes="#2f2f38" hair="short" hairColor="#b8bcc4" headShape="square" expression={now < T3.recoil ? "happy" : now < T3.compromise ? "smug" : "happy"} rightArm={30} leftArm={14} opacity={bossO} blinkOffset={47} />
        )}
        {now > D1.to && now < T3.anchor - 0.2 && <NameTag x={OFF.bossX + 175} y={300} name="THE BOSS" />}
        {CHIPS.map((c, i) => (
          <AnchorChip key={c.t} x={OFF.bossX} y={c.y} t={c.t} p={pop(now, c.at()) * (1 - eraseK(i))} fill={c.fill} strike={c.strike} size={c.size} />
        ))}
        <Eraser x={OFF.bossX + Math.sin(eraserT * Math.PI * 3) * 150} y={lerp(CHIPS[0].y, CHIPS[2].y, eraserT) + 4} o={box(now, T3.erase - 0.15, T3.erase + 0.95)} />
        <Shield x={OFF.ethanX - 175} y={430} p={box(now, T3.counter + 0.2, T3.level3 - 0.3)} s={0.9} />
        <HostLive now={now} x={OFF.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T3.recoil && now < T3.down3 ? "surprised" : "happy"} />
        <Speech x={1200} y={128} lines={["Can you cover", "the entire weekend?"]} tx={OFF.bossX - 20} ty={225} p={box(now, T3.cover - 0.3, T3.recoil + 0.6)} size={30} />
        <Speech x={430} y={300} lines={["No."]} tx={OFF.ethanX + 10} ty={372} p={box(now, T3.recoil + 0.2, T3.compromise - 0.1)} size={38} />
        <Speech x={1200} y={128} lines={["Fine… just", "three hours?"]} tx={OFF.bossX - 20} ty={225} p={box(now, T3.compromise, T3.suddenly + 0.6)} size={30} />
        <Cloud x={1195} y={330} w={466} h={260} p={box(now, T3.ifNever - 0.2, T3.level3 - 0.2)} from={{ x: OFF.ethanX + 70, y: 380 }}>
          <T x={1195} y={278} t="IF I'D NEVER HEARD" size={29} c={PAL.navy} />
          <T x={1195} y={322} t="THAT FIRST NUMBER…" size={29} c={PAL.navy} />
          <T x={1195} y={378} t="WHAT'S IT WORTH?" size={33} c={PAL.coral} />
        </Cloud>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="WHAT THEY WANT: 3 EXTRA HOURS ON SATURDAY" p={box(now, D1.to + 0.1, T3.notAsk - 0.1)} size={38} />
        <Pill x={960} y={1000} t="…BUT THEY DON'T ASK FOR 3 HOURS" p={box(now, T3.notAsk, T3.anchor - 0.1)} size={42} />
        <Pill x={960} y={1000} t="FIRST: AN OUTRAGEOUS ANCHOR" p={box(now, T3.anchor, T3.recoil - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="YOU SAY NO…" p={box(now, T3.recoil, T3.compromise - 0.1)} size={44} />
        <Pill x={960} y={1000} t={'…SO THEY "COMPROMISE": 3 HOURS'} p={box(now, T3.compromise, T3.suddenly - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="3 HOURS NOW FEELS LIKE A RELIEF" p={box(now, T3.suddenly, T3.counter - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="COUNTER-MOVE: ERASE THE FIRST NUMBER" p={box(now, T3.counter, T3.question - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THEN ASK: WHAT IS IT REALLY WORTH?" p={box(now, T3.question, T3.level3 - 0.1)} size={40} />
        <Pill x={960} y={1000} t="LEVEL 3 · THE TINY YES" p={box(now, T3.level3, D2.from - 0.45)} size={50} fill={STEP_C[2]} />
      </Screen>
    </>
  );
};

// ================================================================== B · FLIP (board + mirror)
const FLIP_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 1020, 540],
  [T3.identity - 0.4, 1.0, 1020, 540],
  [T3.identity + 0.8, 1.3, 1640, 420],
  [D3.from, 1.45, FLIP.mirror.x, FLIP.mirror.y], // the mirror centred for the dive
];
const Mirror: React.FC<{ readonly now: number }> = ({ now }) => {
  const { x, y, r } = FLIP.mirror;
  const str = ease(now, T3.identity, T3.identity + 0.7);
  return (
    <L kind="props">
      <defs>
        <clipPath id="dl-mirror-clip">
          <circle cx={x} cy={y} r={r} />
        </clipPath>
      </defs>
      <circle cx={x} cy={y} r={r} fill="#d9f1ff" stroke={PAL.ink} strokeWidth={3} />
      <g clipPath="url(#dl-mirror-clip)">
        <path d={`M ${x - r} ${y - r * 0.2} L ${x - r * 0.2} ${y - r}`} stroke="#ffffff" strokeWidth={16} opacity={0.7} />
        <Ethan x={x + 8} y={y + 418} scale={1.5} facing={-1} expression={now > T3.identity ? "worried" : "neutral"} blinkOffset={9} />
        {str > 0.01 && (
          <g opacity={Math.min(1, str * 1.4)}>
            <path d={`M ${x + 76} ${y - r} L ${x + 76} ${lerp(y - r, y + 56, str)}`} stroke={PAL.ink} strokeWidth={2.4} />
            <rect x={x - 84} y={y + 56} width={168} height={48} rx={8} fill="#fff2a8" stroke={PAL.ink} strokeWidth={2.2} />
            <T x={x} y={y + 90} t="WHO I AM" size={30} c={PAL.navy} />
          </g>
        )}
      </g>
    </L>
  );
};
const Flip: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = 1 - ease(now, T3.identity - 0.3, T3.identity + 0.2);
  return (
    <>
      <SafeShot now={now} keys={FLIP_KEYS} worldW={FLIP.w} shot="dl-flip">
        <FlipBack />
        <FlipBoard r2={ease(now, T3.startsBig - 0.1, T3.startsBig + 2.0)} r3={ease(now, T3.opposite - 0.2, T3.opposite + 1.6)} />
        <Mirror now={now} />
        <Ethan x={FLIP.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now > T3.identity ? "worried" : now > T3.dangerous ? "neutral" : "happy"} />
        {hostO > 0.01 && <HostLive now={now} x={FLIP.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T3.dangerous ? "surprised" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="LEVEL 2: START BIG, DROP SMALL" p={box(now, T3.startsBig, T3.opposite - 0.1)} size={42} fill={STEP_C[1]} />
        <Pill x={960} y={1000} t="LEVEL 3: THE EXACT OPPOSITE" p={box(now, T3.opposite, T3.dangerous - 0.1)} size={42} fill={STEP_C[2]} />
        <Pill x={960} y={1000} t="…AND EVEN MORE DANGEROUS" p={box(now, T3.dangerous, T3.identity - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={100} t="IT USES YOUR OWN IDENTITY AGAINST YOU" p={box(now, T3.identity, D3.from - 0.45)} size={40} /> {/* top: the push into the mirror brings Ethan's legs down to the caption slot */}
      </Screen>
    </>
  );
};

// ================================================================== C · STREET 1966
const ST_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T3.different - 0.2, 1.0, 960, 540],
  [T3.different + 1.4, 1.0, ST.camB, 540],
  [T3.why + 0.2, 1.0, ST.camB, 540],
  [D4.from, 1.6, ST.houseB.door, 318], // homeowner B's head centred for the dive
];
const FRASER_GO = { t0: T3.doorToDoor - 0.1, t1: T3.doorToDoor + 1.9 };
const Researcher: React.FC<{ readonly x: number; readonly walkPhase?: number; readonly o?: number; readonly mood?: "neutral" | "happy" }> = ({ x, walkPhase, o = 1, mood = "neutral" }) => (
  <Toon x={x} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#f4a261" trousers="#4a4e69" hair="messy" hairColor="#5b3a29" headShape="oval" expression={mood} walkPhase={walkPhase} opacity={o} blinkOffset={21} />
);
const Street: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, FRASER_GO.t0, FRASER_GO.t1, ST.fraserX, ST.fraserDoorX);
  const ownerA = ease(now, T3.ridiculous - 1.2, T3.ridiculous - 0.6) * (1 - ease(now, T3.only17 + 1.2, T3.only17 + 1.7));
  const volO = ease(now, T3.earlier, T3.earlier + 0.5) * (1 - ease(now, T3.later - 0.6, T3.later - 0.1));
  const fraserB = ease(now, T3.later, T3.later + 0.5);
  const ownerB = ease(now, T3.earlier + 2.0, T3.earlier + 2.6);
  const s17 = ease(now, T3.hugeSign, T3.hugeSign + 0.6);
  const signB = pop(now, T3.ugly);
  const solidB = now > T3.yes76;
  return (
    <>
      <SafeShot now={now} keys={ST_KEYS} worldW={ST.w} shot="dl-street">
        <StreetBack doorA={ownerA} doorB={ownerB} />
        <g opacity={1 - s17}>
          <FlowPic n={16} now={now} at={D3.to} shape={{ kind: "rect", x: ST.bbA.x, y: ST.bbA.y, w: ST.bbA.w, h: ST.bbA.h, rx: 10 }} />
        </g>
        {s17 > 0.01 && (
          <g opacity={s17}>
            <FlowPic n={17} now={now} at={T3.hugeSign} shape={{ kind: "rect", x: ST.bbA.x, y: ST.bbA.y, w: ST.bbA.w, h: ST.bbA.h, rx: 10 }} />
          </g>
        )}
        <FlowPic n={18} now={now} at={T3.different + 1.4} shape={{ kind: "rect", x: ST.bbB.x, y: ST.bbB.y, w: ST.bbB.w, h: ST.bbB.h, rx: 10 }} />
        {/* house A: the ghost sign, the stamp, 17 % */}
        <DriveSign x={ST.signA.x} w={ST.signA.w} h={ST.signA.h} p={pop(now, T3.hugeSign + 0.3) * (1 - ease(now, T3.different + 0.2, T3.different + 0.7))} ghost />
        {now > T3.no83 && now < T3.different + 0.7 && (
          <L kind="overlay">
            <g opacity={1 - ease(now, T3.different + 0.2, T3.different + 0.7)}>
              <Mark x={ST.signA.x + 135} y={signTop(ST.signA.h) + 10} kind="cross" r={62 * Math.min(1.08, pop(now, T3.no83))} />
            </g>
          </L>
        )}
        <AnchorChip x={ST.signA.x - 60} y={signTop(ST.signA.h) - 20} t="17% YES" p={pop(now, T3.only17) * (1 - ease(now, T3.different + 0.2, T3.different + 0.7))} fill="#ffffff" />
        {/* house B: the sticker (+ magnifier), the real sign, 76 % */}
        <Sticker p={pop(now, T3.sticker)} lens={box(now, T3.sticker + 0.3, T3.later)} />
        <DriveSign x={ST.signB.x} w={ST.signB.w} h={ST.signB.h} p={signB} ghost={!solidB} />
        <AnchorChip x={ST.signB.x} y={signTop(ST.signB.h) - 20} t="76% YES" p={pop(now, T3.yes76)} fill="#d8f5e6" />
        {/* people */}
        <Toon x={ST.freedmanX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#a3c4f3" trousers="#33415c" hair="short" hairColor="#3b2a1e" glasses headShape="square" expression="neutral" rightArm={20} blinkOffset={33} />
        <Researcher x={w.x} walkPhase={w.walkPhase} o={1 - ease(now, T3.different + 0.4, T3.different + 0.9)} mood={now > T3.no83 ? "neutral" : "happy"} />
        {ownerA > 0.01 && <Toon x={ST.houseA.door} y={FEET} scale={CAST_S} facing={-1} body="dress" color="#ff9fb2" hair="curlybob" hairColor="#6b4b35" headShape="round" expression={now > T3.no83 ? "angry" : "neutral"} crossedArms={now > T3.no83} opacity={ownerA} blinkOffset={55} />}
        {volO > 0.01 && <Toon x={ST.volunteerX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#ffd166" trousers="#4a4e69" hair="short" hairColor="#c08a4a" headShape="wide" cap="#e76f51" expression="happy" opacity={volO} blinkOffset={12} />}
        {fraserB > 0.01 && <Researcher x={ST.volunteerX} o={fraserB} mood="happy" />}
        {ownerB > 0.01 && <Toon x={ST.houseB.door} y={FEET} scale={CAST_S} facing={-1} body="shirt" color="#9ad0ec" trousers="#5b4636" hair="curly" hairColor="#3b2a1e" headShape="wide" expression={now > T3.why ? "neutral" : "happy"} opacity={ownerB} blinkOffset={70} />}
        {now > T3.almost && now < T3.later && (
          <L kind="overlay">
            <Mark x={ST.houseB.door + 235} y={300} kind="tick" r={48 * Math.min(1.08, pop(now, T3.almost))} />
          </L>
        )}
        {now > T3.freedman - 0.1 && now < T3.ridiculous && <NameTag x={(ST.freedmanX + ST.fraserX) / 2} y={130} name="FREEDMAN & FRASER" sub="STANFORD · 1966" />}
        {now > T3.different + 1.2 && <HostLive now={now} x={ST.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T3.yes76 ? "surprised" : "happy"} opacity={1 - ease(now, T3.why, T3.why + 0.5)} />}
        <Speech x={1010} y={118} lines={["Can we put a huge", "sign on your lawn?"]} tx={ST.fraserDoorX + 10} ty={226} p={box(now, T3.ridiculous + 0.6, T3.no83 - 0.2)} size={28} />
        <Speech x={2440} y={118} lines={["A little sticker", "for your window?"]} tx={ST.volunteerX + 10} ty={226} p={box(now, T3.tiny + 0.6, T3.almost - 0.1)} size={28} />
      </SafeShot>
      <Screen>
        <EraBadge text="1966" pop={box(now, T3.ridiculous, T3.different)} /> {/* after the name tag (it said 1966) */}
        <Pill x={960} y={1000} t="DOOR TO DOOR IN CALIFORNIA" p={box(now, T3.doorToDoor, T3.ridiculous - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A RIDICULOUS FAVOR" p={box(now, T3.ridiculous, T3.no83 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="83% SAID NO" p={box(now, T3.no83, T3.only17 - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="ONLY 17% AGREED" p={box(now, T3.only17, T3.different - 0.1)} size={46} />
        <Pill x={960} y={1000} t="A DIFFERENT GROUP OF HOMES" p={box(now, T3.different, T3.earlier - 0.1)} size={42} />
        <Pill x={960} y={1000} t="TWO WEEKS EARLIER: A TINY, EFFORTLESS FAVOR" p={box(now, T3.earlier, T3.almost - 0.1)} size={38} />
        <Pill x={960} y={1000} t="ALMOST EVERYONE SAID YES" p={box(now, T3.almost, T3.later - 0.1)} size={44} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="TWO WEEKS LATER: THE HUGE, UGLY SIGN" p={box(now, T3.later, T3.yes76 - 0.1)} size={40} />
        <Pill x={960} y={1000} t="76% AGREED" p={box(now, T3.yes76, T3.quadrupled - 0.1)} size={46} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="17% → 76%: MORE THAN FOUR TIMES" p={box(now, T3.quadrupled, T3.called - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THE FOOT-IN-THE-DOOR TECHNIQUE" p={box(now, T3.called, T3.why - 0.1)} size={46} fill={STEP_C[2]} />
        <Pill x={960} y={1000} t="WHY RUIN YOUR OWN FRONT YARD?" p={box(now, T3.why, D4.from - 0.45)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== D · MIND
const MIND_KEYS: readonly CamKey[] = [
  [D4.to, 1.0, 960, 540],
  [T3.contradict + 0.2, 1.0, 960, 540],
  [D5.from, 1.4, MIND_GATE.x, MIND_GATE.y], // the padlock centred for the dive
];
const Mind: React.FC<{ readonly now: number }> = ({ now }) => {
  const noP = box(now, T3.sayNo + 0.2, T3.contradict + 1.1);
  const hit = ease(now, T3.sayNo + 0.4, T3.contradict);
  const back = ease(now, T3.contradict, T3.contradict + 0.5);
  const noX = 1720 - 200 * hit + 220 * back;
  return (
    <>
      <SafeShot now={now} keys={MIND_KEYS} worldW={1920} shot="dl-mind">
        <MindBack />
        <SelfImage typed={ease(now, T3.iGuess, T3.helpsEnd)} lock={ease(now, T3.locked + 0.5, T3.locked + 0.9)} shake={clamp01((now - T3.contradict) / 0.6)} />
        <AnchorChip x={noX} y={MIND.card.y} t="NO" p={noP} fill="#ff8c8c" c="#8a1c1c" size={64} />
        <Brain x={MIND.brain.x} y={MIND.brain.y} scale={2.0} mood={now < T3.iGuess ? "neutral" : now < T3.sayNo ? "happy" : "worried"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="YOUR BRAIN UPDATES YOUR SELF-IMAGE" p={box(now, D4.to + 0.1, T3.locked - 0.1)} size={40} />
        <Pill x={960} y={1000} t="IDENTITY: LOCKED IN" p={box(now, T3.locked, T3.sayNo - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="SAYING NO NOW = CONTRADICTING YOURSELF" p={box(now, T3.sayNo, D5.from - 0.45)} size={40} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== E · FENCE
export const FENCE_KEYS: readonly CamKey[] = [
  [D5.to, 1.0, 960, 540],
  [T3B.level4 - 0.1, 1.0, 960, 540], // (Part 4) then the LEVEL 4 door centred; nobody in front of it
  [FENCE_OUT.from, 1.25, FENCE.door.x, 600],
];
/** The fence's half-gap over time: each tiny yes moves it in a step. */
const STEPS: readonly (readonly [number, number])[] = [
  [T3.just1, 470],
  [T3.just2, 390],
  [T3.just3, 310],
  [T3.each, 250],
  [T3.inch, 200],
];
const gapAt = (now: number) => {
  let d = 560;
  for (const [t, to] of STEPS) {
    if (now <= t) return d;
    if (now < t + 0.45) return lerp(d, to, ease(now, t, t + 0.45));
    d = to;
  }
  // Part 4: the counter-move moves the fence back out
  return lerp(d, 560, ease(now, T3B.separate, T3B.separate + 1.2));
};
export const FenceScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const cage = ease(now, T3.cage, T3.cage + 1.0) * (1 - ease(now, T3B.evaluate, T3B.evaluate + 1.0));
  const bub = (t: number) => box(now, t, T3.each + 0.6);
  return (
    <>
      <SafeShot now={now} keys={FENCE_KEYS} worldW={FENCE.w} shot="dl-fence">
        <FenceBack />
        <FlowPic n={19} now={now} at={T3.cage} p={ease(now, T3.cage - 0.3, T3.cage + 0.3)} shape={{ kind: "rect", x: FENCE.frame.x, y: FENCE.frame.y, w: FENCE.frame.w, h: FENCE.frame.h, rx: 12 }} />
        <Ethan x={FENCE.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now < T3.tinyYes ? "neutral" : now < T3.each ? "happy" : now < T3.cage ? "worried" : now < T3B.counter3 ? "shock" : "smug"} sweat={now > T3.cage && now < T3B.counter3 ? 1 : 0} crossedArms={now > T3B.sayingYes} />
        <Shield x={1190} y={340} p={box(now, T3B.counter3 + 0.2, T3B.level4 - 0.3)} s={0.9} />
        <Contract x={470} y={330} p={box(now, T3B.lifetime - 0.7, T3B.level4)} tear={ease(now, T3B.lifetime + 0.5, T3B.lifetime + 1.3)} />
        <Fence d={gapAt(now)} cage={cage} />
        <Speech x={420} y={150} lines={["Just stay", "10 minutes late."]} tx={120} ty={330} p={bub(T3.just1)} size={30} />
        <Speech x={1560} y={160} lines={["Just lend me", "$20."]} tx={1820} ty={330} p={bub(T3.just2)} size={30} />
        <Speech x={420} y={330} lines={["Just tell me your", "phone password…"]} tx={120} ty={520} p={bub(T3.just3)} size={30} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="SCAMMERS · TOXIC BOSSES · ABUSIVE PARTNERS" p={box(now, D5.to, T3.massive - 0.1)} size={38} />
        <Pill x={960} y={1000} t="NEVER A BIG VIOLATION FIRST" p={box(now, T3.massive, T3.tinyYes - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THEY START WITH A TINY YES" p={box(now, T3.tinyYes, T3.each - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EACH TINY YES MOVES THE FENCE CLOSER" p={box(now, T3.each, T3.cage - 0.1)} size={40} />
        <Pill x={960} y={1000} t="…UNTIL IT'S A CAGE YOU HELPED BUILD" p={box(now, T3.cage, T3B.counter3)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="COUNTER-MOVE: JUDGE EACH REQUEST ON ITS OWN" p={box(now, T3B.counter3 + 0.2, T3B.sayingYes - 0.1)} size={38} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="ONE YES IS NOT A LIFETIME CONTRACT" p={box(now, T3B.sayingYes, T3B.level4 - 0.1)} size={40} />
        <Pill x={960} y={1000} t="LEVEL 4 · THE REPEATED LIE" p={box(now, T3B.level4, FENCE_OUT.from - 0.45)} size={50} fill={STEP_C[3]} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
// act2's Lab74 camera ends on this key at D1.from (its keys live in act2)
const globePortal = gateRect(
  [[D1.from, 1.35, LAB74.globe.x, LAB74.globe.y]],
  D1.from,
  LAB74.w,
  LAB74.globe.x - LAB74.globe.w / 2,
  LAB74.globe.y - LAB74.globe.h / 2,
  LAB74.globe.w,
  LAB74.globe.h,
  12,
);
const doorPortal = gateRect(OFF_KEYS, D2.from, OFF.w, OFF_DOOR.x, OFF_DOOR.y, OFF_DOOR.w, OFF_DOOR.h, 6);
const mirrorPortal = gateCircle(FLIP_KEYS, D3.from, FLIP.w, FLIP_GATE.x, FLIP_GATE.y, FLIP_GATE.r);
const headPortal = gateCircle(ST_KEYS, D4.from, ST.w, ST.houseB.door, 318, 105);
const lockPortal = gateCircle(MIND_KEYS, D5.from, 1920, MIND_GATE.x, MIND_GATE.y, MIND_GATE.r);

export const ACT3_SCENES = [
  mkScene("dl-lab74b", ACT2_END, D1.from, Lab74), // act2's lab continues after the cut
  crossScene("dl-dive-globe", D1.from, D1.to, { outer: Lab74, inner: Office, portal: globePortal }),
  mkScene("dl-office", D1.to, D2.from, Office),
  crossScene("dl-dive-level3", D2.from, D2.to, { outer: Office, inner: Flip, portal: doorPortal, openAt: 0.6, flash: null }),
  mkScene("dl-flip", D2.to, D3.from, Flip),
  crossScene("dl-dive-mirror", D3.from, D3.to, { outer: Flip, inner: Street, portal: mirrorPortal }),
  mkScene("dl-street", D3.to, D4.from, Street),
  crossScene("dl-dive-head", D4.from, D4.to, { outer: Street, inner: Mind, portal: headPortal }),
  mkScene("dl-mind", D4.to, D5.from, Mind),
  crossScene("dl-dive-lock", D5.from, D5.to, { outer: Mind, inner: FenceScene, portal: lockPortal }),
  mkScene("dl-fence", D5.to, ACT3_END, FenceScene),
];

export const ACT3_SFX: SfxCue[] = [
  cue(T3.everywhere + 0.3, "pop-small"),
  cue(D1.from + 0.05, "whoosh"),
  cue(T3.extra, "pop"),
  cue(T3.notAsk, "click"),
  cue(T3.anchor, "pop"),
  cue(T3.cover - 0.2, "swipe"),
  cue(T3.recoil + 0.3, "marker"),
  cue(T3.compromise, "pop-small"),
  cue(T3.down3 + 0.2, "ding", 0.55),
  cue(T3.suddenly, "sparkle-twinkle", 0.5),
  cue(T3.counter + 0.2, "ding", 0.55),
  cue(T3.firstNum, "pop-small"),
  cue(T3.crossed, "pop-small"),
  cue(T3.extreme, "pop"),
  cue(T3.erase, "scrub", 0.6),
  cue(T3.ifNever - 0.2, "pop"),
  cue(T3.level3, "pop"),
  cue(D2.from + 0.05, "whoosh"),
  cue(T3.startsBig, "pop-small"),
  cue(T3.opposite, "pop"),
  cue(T3.dangerous, "boing", 0.5),
  cue(T3.identity, "pop-small"),
  cue(D3.from + 0.05, "whoosh-soft"),
  cue(T3.y1966 + 0.4, "pop"),
  cue(T3.freedman - 0.1, "pop-small"),
  cue(FRASER_GO.t0, "footsteps", 0.5),
  cue(FRASER_GO.t1 + 0.1, "knock", 0.7),
  cue(T3.hugeSign + 0.3, "pop"),
  cue(T3.no83, "slam", 0.45),
  cue(T3.only17, "pop-small"),
  cue(T3.different + 0.1, "whoosh-soft"),
  cue(T3.earlier + 0.6, "knock", 0.7),
  cue(T3.sticker, "pop-small"),
  cue(T3.almost, "ding", 0.55),
  cue(T3.later + 0.4, "knock", 0.7),
  cue(T3.ugly, "pop"),
  cue(T3.yes76, "sparkle-twinkle", 0.5),
  cue(T3.quadrupled, "pop"),
  cue(T3.fitd, "clank", 0.5),
  cue(T3.why + 0.2, "whoosh-soft"),
  cue(D4.from + 0.05, "whoosh"),
  cue(T3.iGuess, "marker"),
  cue(T3.locked + 0.5, "clank", 0.5),
  cue(T3.contradict, "boing", 0.5),
  cue(D5.from + 0.05, "whoosh"),
  cue(T3.massive, "pop"),
  cue(T3.tinyYes, "pop-small"),
  cue(T3.just1, "notification", 0.6),
  cue(T3.just2, "notification", 0.6),
  cue(T3.just3, "notification", 0.6),
  cue(T3.each, "clank", 0.5),
  cue(T3.inch, "click"),
  cue(T3.cage, "slam", 0.45),
];
