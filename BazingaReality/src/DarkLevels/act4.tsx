// Story 17.3 · ACT 4 = PART 4 ("The counter-move for Level Three…" → "…Level Five: The Borrowed Costume.")
// Claude, 2026-12-22. Opens in act3's FENCE (counter-move: the cage lifts, the fence moves back, the lifetime contract
// tears; LEVEL 4 door, centred), then:
//  A  dive through the door → PLAZA: a loudspeaker repeats one obvious lie at Ethan (✗ FALSE, annoyed… "TRUE?")
//     → dive into the horn →
//  B  LAB 1977: Hasher, Goldstein & Toppino (plain figures: no Commons portrait found / not searched, see archive.ts), the journal cover, Flow s20, the board of 60
//     statements (half true / half false, ×3 repeats), the FEELS-TRUE meter rising, THE ILLUSORY TRUTH EFFECT, the lamp
//     that dims when warned (never off) → dive into the lamp →
//  C  LAZY: the Brain by its sofa (zzz), the claim sliding faster on each repeat (processing fluency), FEELS FAMILIAR =
//     MUST BE TRUE → dive into the MUST BE TRUE card →
//  D  ROOM: the TV (Flow s21, jingles); the partner's three lines (Flow s22), absorbed; COUNTER-MOVE: evidence or just
//     repeated?; LEVEL 5 door, centred. Part 5 opens with the dive through it.
import React from "react";
import { ACT3_END, FENCE_KEYS, FENCE_OUT, FenceScene } from "./act3";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, T, ZZZ } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, STEP_C, Shield } from "./lib/sets1";
import { FENCE, FENCE_DOOR } from "./lib/sets3";
import {
  DimLamp,
  LAB77,
  LAB77_GATE,
  LAZY,
  LAZY_GATE,
  Lab77Back,
  LazyBack,
  MeterFill,
  Notes,
  PLAZA,
  PLAZA_GATE,
  PlazaBack,
  ROOM,
  RoomBack,
  ShortcutCards,
  Slide,
  SlideCard,
  StatementBoard,
} from "./lib/sets4";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 460; // every lookup anchored after the Part 3 cut
export const T4 = {
  obvious: at("something obviously false", A),
  reject: at("your logical brain will reject it", A),
  keepRep: at("keep repeating it", A),
  annoyed: at("just get annoyed", A),
  opposite: at("Psychology says the exact opposite", A),
  y1977: at("nineteen seventy-seven", A),
  hasher: at("Lynn Hasher", A),
  goldstein: at("David Goldstein", A),
  toppino: at("Thomas Toppino", A),
  published: at("published a study", A),
  sixty: at("sixty plausible-sounding", A),
  halfTrue: at("half true", A),
  sessions: at("three sessions", A),
  someRep: at("Some statements were repeated", A),
  each: at("Each time a statement was repeated", A),
  signif: at("significantly more true", A),
  evenFalse: at("even when it was completely false", A),
  subsequent: at("Subsequent studies", A),
  illusory: at("Illusory Truth Effect", A),
  knowFact: at("already know the correct fact", A),
  warning: at("warning people", A),
  switchOff: at("without switching it off", A),
  why: at("Why", 530),
  lazy: at("Because your brain is lazy", A),
  fourth: at("fourth or fifth time", A),
  fluency: at("processing fluency", A),
  fatal: at("fatal shortcut", A),
  familiar: at("this feels familiar", A),
  mustBe: at("this must be true", A),
  propaganda: at("Think about how propaganda", A),
  someone: at("If someone in your life", A),
  sensitive: at("always too sensitive", A),
  nobody: at("Nobody else would put up", A),
  everyone: at("Everyone at the office", A),
  stopsTesting: at("stops testing the claim", A),
  absorbing: at("starts absorbing it", A),
  counter4: at("The counter-move for Level Four", A),
  evidence: at("independent evidence", A),
  heavier: at("heavier territory", A),
  level5: at("Level Five", A),
  costumeEnd: endOf("The Borrowed Costume", A),
};
/** Part 5 opens with the dive through the LEVEL 5 door. */
export const ROOM_OUT = { from: T4.costumeEnd - 0.1, to: T4.costumeEnd + 1.0 };
export const ACT4_END = ROOM_OUT.from;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = FENCE_OUT; // through the LEVEL 4 door
const D2 = { from: T4.y1977 - 0.55, to: T4.y1977 + 0.55 }; // into the loudspeaker's horn
const D3 = { from: T4.lazy - 0.55, to: T4.lazy + 0.55 }; // into the lamp
const D4 = { from: T4.propaganda - 0.55, to: T4.propaganda + 0.55 }; // into the MUST BE TRUE card

// ================================================================== A · PLAZA
const PLAZA_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T4.opposite + 1.35, 1.0, 960, 540],
  [D2.from, 1.4, PLAZA.horn.x, 306], // the horn centred for the dive
];
const repeats = (now: number) => (now < T4.keepRep ? 1 : Math.min(5, 2 + Math.floor((now - T4.keepRep) / 0.55)));
const Plaza: React.FC<{ readonly now: number }> = ({ now }) => {
  const { think: th, bubble: bb } = PLAZA;
  const flip = now > T4.opposite + 0.5;
  const mood = now < T4.reject ? "neutral" : now < T4.annoyed ? "smug" : now < T4.opposite ? "angry" : "worried";
  const bubP = box(now, T4.obvious - 0.2, D2.from - 0.5);
  return (
    <>
      <SafeShot now={now} keys={PLAZA_KEYS} worldW={1920} shot="dl-plaza">
        <PlazaBack />
        <Ethan x={PLAZA.ethanX} y={FEET} scale={CAST_S} facing={1} expression={mood} />
        <HostLive now={now} x={PLAZA.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T4.opposite ? "surprised" : "happy"} />
        <Speech x={bb.x} y={bb.y} lines={["The sky is green."]} tx={PLAZA.horn.x - 50} ty={PLAZA.horn.y - 40} p={bubP} size={32} />
        {bubP > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, bubP * 1.5)}>
              <circle cx={bb.x + 230} cy={bb.y - 40} r={36} fill="#ffd23f" stroke={PAL.ink} strokeWidth={2.6} />
              <T x={bb.x + 230} y={bb.y - 28} t={`×${repeats(now)}`} size={32} c={PAL.navy} />
            </g>
          </L>
        )}
        <Cloud x={th.x} y={th.y} w={th.w} h={th.h} p={box(now, T4.reject, D2.from - 0.5)} from={{ x: PLAZA.ethanX - 30, y: 250 }}>
          {!flip ? (
            <>
              <Mark x={th.x - 80} y={th.y} kind="cross" r={30} />
              <T x={th.x + 40} y={th.y + 12} t="FALSE!" size={36} c="#d8342c" />
            </>
          ) : (
            <T x={th.x} y={th.y + 12} t="…TRUE?" size={40} c={PAL.navy} />
          )}
        </Cloud>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="YOU MIGHT THINK…" p={box(now, D1.to, T4.reject - 0.1)} size={44} />
        <Pill x={960} y={1000} t="AN OBVIOUS LIE? YOUR BRAIN REJECTS IT…" p={box(now, T4.reject, T4.keepRep - 0.1)} size={40} />
        <Pill x={960} y={1000} t="REPEATED? YOU JUST GET ANNOYED…" p={box(now, T4.keepRep, T4.opposite - 0.1)} size={42} />
        <Pill x={960} y={1000} t="PSYCHOLOGY SAYS: THE EXACT OPPOSITE" p={box(now, T4.opposite, T4.opposite + 1.0)} size={42} fill="#ffd9d2" /> {/* gone before the push into the horn brings Ethan's legs down */}
      </Screen>
    </>
  );
};

// ================================================================== B · LAB 1977
const LAB77_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T4.sixty - 0.3, 1.0, 960, 540],
  [T4.sixty + 1.3, 1.0, LAB77.cam, 540],
  [T4.switchOff + 0.2, 1.0, LAB77.cam, 540],
  [D3.from, 1.5, LAB77.lamp.x, LAB77.lamp.y], // the lamp centred for the dive
];
const Lab77: React.FC<{ readonly now: number }> = ({ now }) => {
  const [hx, gx, tx] = LAB77.people;
  const meter = now < T4.sixty ? 0 : 0.15 + 0.22 * ease(now, T4.each, T4.each + 0.5) + 0.22 * ease(now, T4.each + 1.3, T4.each + 1.8) + 0.28 * ease(now, T4.signif, T4.signif + 0.6);
  const hostO = 1 - ease(now, T4.sixty - 0.2, T4.sixty + 0.3);
  return (
    <>
      <SafeShot now={now} keys={LAB77_KEYS} worldW={LAB77.w} shot="dl-lab77">
        <Lab77Back />
        <FlowPic n={20} now={now} at={D2.to} shape={{ kind: "rect", x: LAB77.frame.x, y: LAB77.frame.y, w: LAB77.frame.w, h: LAB77.frame.h, rx: 12 }} />
        <Toon x={hx} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T4.hasher - 0.2))} facing={1} body="dress" color="#c39bef" hair="lowpony" hairColor="#5b3a29" glasses headShape="oval" expression="happy" blinkOffset={5} />
        <Toon x={gx} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T4.goldstein - 0.2))} facing={1} body="shirt" color="#7ed3c3" trousers="#4a4e69" hair="bald" hairColor="#3b2a1e" beard beardStyle="full" headShape="round" expression="neutral" blinkOffset={38} />
        <Toon x={tx} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T4.toppino - 0.2))} facing={1} body="shirt" color="#ffb86b" trousers="#33415c" hair="curly" hairColor="#2f241c" headShape="square" expression="happy" blinkOffset={61} />
        {now > T4.hasher - 0.1 && now < T4.sixty + 0.6 && <NameTag x={hx + (tx - hx) / 2} y={130} name="HASHER · GOLDSTEIN · TOPPINO" sub="PSYCHOLOGISTS · 1977" />}
        {hostO > 0.01 && <HostLive now={now} x={LAB77.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
        <StatementBoard p={ease(now, T4.sixty, T4.sixty + 1.5)} tf={ease(now, T4.halfTrue, T4.halfTrue + 0.6)} rep={ease(now, T4.someRep, T4.someRep + 0.6)} hot={now > T4.evenFalse ? 1 : 0} />
        <MeterFill k={meter} />
        <DimLamp glow={1 - 0.6 * ease(now, T4.warning, T4.warning + 1.0)} label={pop(now, T4.switchOff)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="JOURNAL OF VERBAL LEARNING AND VERBAL BEHAVIOR" p={box(now, T4.published, T4.sixty - 0.1)} size={36} />
        <Pill x={960} y={1000} t="60 TRIVIA STATEMENTS" p={box(now, T4.sixty, T4.halfTrue - 0.1)} size={46} />
        <Pill x={960} y={1000} t="HALF TRUE, HALF FALSE" p={box(now, T4.halfTrue, T4.sessions - 0.1)} size={46} />
        <Pill x={960} y={1000} t="3 SESSIONS, 2 WEEKS APART" p={box(now, T4.sessions, T4.someRep - 0.1)} size={44} />
        <Pill x={960} y={1000} t="SOME REPEATED, SOME HEARD ONCE" p={box(now, T4.someRep, T4.each - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EACH REPEAT: RATED MORE TRUE" p={box(now, T4.each, T4.evenFalse - 0.1)} size={44} />
        <Pill x={960} y={1000} t="…EVEN WHEN IT WAS COMPLETELY FALSE" p={box(now, T4.evenFalse, T4.subsequent - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="LATER STUDIES: EVEN WILDER" p={box(now, T4.subsequent, T4.illusory - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE ILLUSORY TRUTH EFFECT" p={box(now, T4.illusory, T4.knowFact - 0.1)} size={50} fill={STEP_C[3]} />
        <Pill x={960} y={1000} t="IT WORKS EVEN IF YOU KNOW THE FACT" p={box(now, T4.knowFact, T4.warning - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A WARNING WEAKENS IT, NOT SWITCHES IT OFF" p={box(now, T4.warning, T4.why - 0.1)} size={38} />
        <Pill x={960} y={1000} t="WHY?" p={box(now, T4.why, D3.from - 0.45)} size={50} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== C · LAZY (inside the head)
const LAZY_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T4.mustBe + 0.4, 1.0, 960, 540],
  [D4.from, 1.35, LAZY.trueCard.x, LAZY.trueCard.y], // the MUST BE TRUE card centred for the dive
];
/** Five runs down the slide, each faster (the 4th and 5th land on "faster and more easily"). */
const RUNS: readonly (readonly [number, number])[] = [
  [T4.lazy + 1.4, 1.6],
  [T4.lazy + 3.2, 1.1],
  [T4.lazy + 4.6, 0.75],
  [T4.lazy + 5.6, 0.5],
  [T4.lazy + 6.3, 0.35],
];
const runAt = (now: number): { k: number; n: number; o: number } => {
  let last = { k: 0, n: 0, o: 0 };
  RUNS.forEach(([t, d], i) => {
    if (now >= t) last = { k: Math.min(1, (now - t) / d), n: i + 1, o: 1 };
  });
  return last;
};
const Lazy: React.FC<{ readonly now: number }> = ({ now }) => {
  const gone = 1 - ease(now, T4.fatal - 0.3, T4.fatal + 0.2);
  const r = runAt(now);
  return (
    <>
      <SafeShot now={now} keys={LAZY_KEYS} worldW={1920} shot="dl-lazy">
        <LazyBack />
        <Slide o={gone} />
        <SlideCard k={r.k} n={r.n} o={r.o * gone} />
        <ShortcutCards p={pop(now, T4.familiar)} q={pop(now, T4.mustBe)} />
        <Brain x={LAZY.sofa.x} y={LAZY.sofa.seat + 120} scale={1.6} mood={now < T4.fluency ? "neutral" : "happy"} />
        <ZZZ x={LAZY.sofa.x + 170} y={LAZY.sofa.seat - 380} p={box(now, D3.to, T4.fourth - 0.3)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="YOUR BRAIN IS LAZY" p={box(now, D3.to, T4.fourth - 0.4)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="4TH, 5TH TIME: FASTER, EASIER" p={box(now, T4.fourth, T4.fluency - 0.1)} size={44} />
        <Pill x={960} y={1000} t="PROCESSING FLUENCY" p={box(now, T4.fluency, T4.fatal - 0.1)} size={50} fill={STEP_C[3]} />
        <Pill x={960} y={1000} t="A FATAL SHORTCUT" p={box(now, T4.fatal, D4.from - 0.45)} size={46} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== D · ROOM
const ROOM_KEYS: readonly CamKey[] = [
  [D4.to, 1.0, 960, 540],
  [T4.someone - 0.3, 1.0, 960, 540],
  [T4.someone + 1.1, 1.0, ROOM.camB, 540],
  [T4.heavier - 0.1, 1.0, ROOM.camB, 540],
  [ROOM_OUT.from, 1.25, ROOM.door.x, 600], // the LEVEL 5 door centred; nobody in front of it
];
const LINES = ["TOO SENSITIVE", "NOBODY ELSE", "EVERYONE AGREES"] as const;
export const Room: React.FC<{ readonly now: number }> = ({ now }) => {
  const partnerO = ease(now, T4.someone + 0.2, T4.someone + 0.8) * (1 - ease(now, T4.counter4, T4.counter4 + 0.5));
  const fly = ease(now, T4.absorbing, T4.absorbing + 1.0);
  const mood = now < T4.sensitive ? "neutral" : now < T4.absorbing ? "worried" : now < T4.counter4 ? "sad" : "smug";
  const headY = FEET - 330 * CAST_S;
  return (
    <>
      <SafeShot now={now} keys={ROOM_KEYS} worldW={ROOM.w} shot="dl-room">
        <RoomBack />
        <FlowPic n={21} now={now} at={D4.to} shape={{ kind: "rect", x: ROOM.tv.x, y: ROOM.tv.y, w: ROOM.tv.w, h: ROOM.tv.h, rx: 8 }} />
        <Notes now={now} o={box(now, D4.to, T4.someone)} />
        <FlowPic n={22} now={now} at={T4.someone} p={ease(now, T4.someone + 0.4, T4.someone + 1.0)} shape={{ kind: "rect", x: ROOM.frame.x, y: ROOM.frame.y, w: ROOM.frame.w, h: ROOM.frame.h, rx: 12 }} />
        <Ethan x={ROOM.ethanX} y={FEET} scale={CAST_S} facing={1} expression={mood} crossedArms={now > T4.evidence} />
        {partnerO > 0.01 && <Toon x={ROOM.partnerX} y={FEET} scale={CAST_S} facing={-1} body="dress" color="#5b8def" hair="long" hairColor="#2f241c" headShape="oval" earrings="#ffd23f" expression="smug" opacity={partnerO} blinkOffset={44} />}
        <Shield x={ROOM.ethanX - 185} y={330} p={box(now, T4.counter4 + 0.2, T4.heavier - 0.3)} s={0.9} />
        <HostLive now={now} x={ROOM.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T4.absorbing && now < T4.counter4 ? "surprised" : "happy"} />
        <Speech x={ROOM.partnerX} y={125} lines={["You're always", "too sensitive."]} tx={ROOM.partnerX - 10} ty={228} p={box(now, T4.sensitive - 0.5, T4.nobody - 0.1)} size={30} />
        <Speech x={ROOM.partnerX} y={125} lines={["Nobody else would", "put up with you."]} tx={ROOM.partnerX - 10} ty={228} p={box(now, T4.nobody, T4.everyone - 0.1)} size={30} />
        <Speech x={ROOM.partnerX} y={125} lines={["Everyone at the office", "agrees with me."]} tx={ROOM.partnerX - 10} ty={228} p={box(now, T4.everyone, T4.stopsTesting + 0.4)} size={30} />
        {now > T4.stopsTesting + 0.4 && fly < 1 && (
          <L kind="overlay">
            {LINES.map((t, i) => {
              const x0 = ROOM.partnerX - 30 + (i - 1) * 10;
              const y0 = 92 + i * 46; // ≥ 60 px under the top edge, above her head (top ≈ 235)
              const x = lerp(x0, ROOM.ethanX, fly);
              const y = lerp(y0, headY, fly);
              const sc = 1 - 0.85 * fly;
              return (
                <g key={t} transform={`translate(${x} ${y}) scale(${sc})`} opacity={Math.min(1, pop(now, T4.stopsTesting + 0.4 + i * 0.25)) * (1 - Math.max(0, fly - 0.7) / 0.3)}>
                  <rect x={-150} y={-26} width={300} height={50} rx={14} fill="#ffd9d2" stroke={PAL.ink} strokeWidth={2.4} />
                  <T x={0} y={10} t={t} size={28} c={PAL.navy} />
                </g>
              );
            })}
          </L>
        )}
        <Cloud x={1620} y={212} w={460} h={200} p={box(now, T4.evidence - 0.4, T4.heavier - 0.2)} from={{ x: ROOM.ethanX + 70, y: 280 }}>
          <T x={1620} y={198} t="EVIDENCE?" size={38} c={PAL.navy} />
          <T x={1620} y={244} t="OR JUST REPEATED?" size={30} c={PAL.coral} />
        </Cloud>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="PROPAGANDA · JINGLES · MANIPULATORS" p={box(now, D4.to, T4.someone - 0.1)} size={40} />
        <Pill x={960} y={1000} t="THE SAME SUBTLE LIE, AGAIN AND AGAIN" p={box(now, T4.someone, T4.stopsTesting - 0.1)} size={40} />
        <Pill x={960} y={1000} t="YOUR BRAIN STOPS CHECKING…" p={box(now, T4.stopsTesting, T4.absorbing - 0.1)} size={44} />
        <Pill x={960} y={1000} t="…AND STARTS ABSORBING IT" p={box(now, T4.absorbing, T4.counter4 - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="COUNTER-MOVE: ASK FOR INDEPENDENT EVIDENCE" p={box(now, T4.counter4, T4.heavier - 0.1)} size={38} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="NOW: HEAVIER TERRITORY" p={box(now, T4.heavier, T4.level5 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="LEVEL 5 · THE BORROWED COSTUME" p={box(now, T4.level5, ROOM_OUT.from - 0.45)} size={48} fill={STEP_C[4]} />
      </Screen>
    </>
  );
};
export { ROOM_KEYS };

// ------------------------------------------------------------------ scene list
const doorPortal = gateRect(FENCE_KEYS, D1.from, FENCE.w, FENCE_DOOR.x, FENCE_DOOR.y, FENCE_DOOR.w, FENCE_DOOR.h, 6);
const hornPortal = gateCircle(PLAZA_KEYS, D2.from, 1920, PLAZA_GATE.x, PLAZA_GATE.y, PLAZA_GATE.r);
const lampPortal = gateCircle(LAB77_KEYS, D3.from, LAB77.w, LAB77_GATE.x, LAB77_GATE.y, LAB77_GATE.r);
const truePortal = gateRect(LAZY_KEYS, D4.from, 1920, LAZY_GATE.x, LAZY_GATE.y, LAZY_GATE.w, LAZY_GATE.h, 16);

export const ACT4_SCENES = [
  mkScene("dl-fence-b", ACT3_END, D1.from, FenceScene), // act3's meadow continues after the cut
  crossScene("dl-dive-level4", D1.from, D1.to, { outer: FenceScene, inner: Plaza, portal: doorPortal, openAt: 0.6, flash: null }),
  mkScene("dl-plaza", D1.to, D2.from, Plaza),
  crossScene("dl-dive-horn", D2.from, D2.to, { outer: Plaza, inner: Lab77, portal: hornPortal }),
  mkScene("dl-lab77", D2.to, D3.from, Lab77),
  crossScene("dl-dive-lamp", D3.from, D3.to, { outer: Lab77, inner: Lazy, portal: lampPortal }),
  mkScene("dl-lazy", D3.to, D4.from, Lazy),
  crossScene("dl-dive-true", D4.from, D4.to, { outer: Lazy, inner: Room, portal: truePortal }),
  mkScene("dl-room", D4.to, ACT4_END, Room),
];

export const ACT4_SFX: SfxCue[] = [
  cue(T4.obvious - 0.2, "pop"),
  cue(T4.reject, "marker"),
  cue(T4.keepRep, "pop-small"),
  cue(T4.keepRep + 0.55, "pop-small"),
  cue(T4.keepRep + 1.1, "click"),
  cue(T4.annoyed, "boing", 0.5),
  cue(T4.opposite + 0.5, "pop"),
  cue(D2.from + 0.05, "whoosh", 0.45), // lands on speech (Part 4 QC at 48 kHz: 7 dB under the voice)
  cue(T4.hasher - 0.2, "pop-small"),
  cue(T4.goldstein - 0.2, "pop-small"),
  cue(T4.toppino - 0.2, "pop-small"),
  cue(T4.published, "camera-shutter", 0.55),
  cue(T4.sixty + 0.1, "whoosh-soft"),
  cue(T4.halfTrue, "pop"),
  cue(T4.sessions, "clock-tick", 0.6),
  cue(T4.someRep, "pop-small"),
  cue(T4.each, "ding", 0.55),
  cue(T4.each + 1.3, "ding", 0.55),
  cue(T4.signif, "ding", 0.55),
  cue(T4.evenFalse, "slam", 0.45),
  cue(T4.illusory, "sparkle-twinkle", 0.5),
  cue(T4.knowFact, "pop"),
  cue(T4.warning, "power-down", 0.5),
  cue(T4.switchOff, "pop-small"),
  cue(D3.from + 0.05, "whoosh"),
  cue(RUNS[0][0], "swipe", 0.45), // 7.4 dB under the voice at 537.3 s
  cue(RUNS[1][0], "swipe"),
  cue(RUNS[2][0], "swipe"),
  cue(RUNS[3][0], "whoosh-soft"),
  cue(RUNS[4][0], "whoosh-soft"),
  cue(T4.fluency, "ding", 0.55),
  cue(T4.fatal, "boing", 0.3), // 7.6 dB under the voice at 549.3 s
  cue(T4.familiar, "pop"),
  cue(T4.mustBe, "pop"),
  cue(D4.from + 0.05, "whoosh", 0.5), // 8.9 dB under the voice at 556.9 s
  cue(T4.someone + 0.3, "whoosh-soft", 0.55), // 9.5 dB under the voice at 564.1 s
  cue(T4.sensitive - 0.5, "pop-small"),
  cue(T4.nobody, "pop-small"),
  cue(T4.everyone, "pop-small"),
  cue(T4.absorbing, "neuron-zap", 0.5),
  cue(T4.counter4 + 0.2, "ding", 0.55),
  cue(T4.evidence - 0.4, "pop"),
  cue(T4.level5, "pop"),
];
