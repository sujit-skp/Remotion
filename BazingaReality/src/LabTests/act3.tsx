// Story 17.2 · ACT 3 = PART 3 ("Listen carefully. Picture four cards…" → "…The correct answer is E and 7.")
// Claude, 2026-12-21. Part 1/2 lessons kept: no host wink, nothing on heads, bubbles clear of hair, ≥ 60 px edges,
// gateways centred by the camera, tall/odd gateways openAt 0.6 + no flash, FlowPic stills popped in with p.
//  A  LECTURE (Part 2's last place) — the camera pushes onto the chalkboard → DIVE through it →
//  B  TABLE — Flow s10 (four blank cards), then the four drawn cards E K 4 7 pop on their words; the RULE banner; the
//     question; LOCK IN 3-2-1; Flow s11 (Ethan slams the table, Veo clip) + "EASY!"; his picks E and 4 ringed; FAILED stamp;
//     Flow s12 (a card mid-flip) → DIVE into it →
//  C  CLOSE-UP — big cards flip: E → 3 (rule broken: must flip E); 4 → B, then A (rule fine both times: useless); 7 → A
//     (vowel + odd: the rule is shattered); the answer: E and 7.  (Part 4 continues: confirmation bias.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT2_END, DD, LEC_KEYS, LEC_W, Lecture } from "./act2";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S } from "./lib/cast";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { mkScene } from "./lib/scene";
import { FEET } from "./lib/sets1";
import { LEC } from "./lib/sets2";
import { CLO, Card, CardStand, Chip, CloseBack, FACES, RuleBanner, TAB, TableBack } from "./lib/sets3";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A2 = ACT2_END;
const q = at("Picture four cards", A2 - 1);
export const T3 = {
  picture: q,
  every: at("Every card has a letter", q),
  rightNow: at("looking at the top faces", q),
  card1: at("Card one", q),
  card2: at("Card two", q),
  card3: at("Card three", q),
  card4: at("Card four", q),
  soYour: at("So your four cards are", q),
  rule: at("here is the rule I want you to test", q),
  ifCard: at("If a card has a vowel on one side", q),
  question: at("Which two cards and only two cards", q),
  five: at("Take five full seconds", q),
  look: at("Look at the four cards in your mind", q),
  ruleAgain: at("If there is a vowel on one side", q),
  which2: at("Which two cards do you flip", q),
  lock: at("Lock in your answer right now", q),
  lockEnd: endOf("Lock in your answer right now", q),
  slam: at("Ethan slams his hand", q),
  flipE: at("I flip E", q),
  flip4: at("and I flip 4", q),
  picked: at("If you picked E and 4", q),
  failed: at("failed Test Number Two", q),
  why: at("Here is why", q),
  eCorrect: at("Flipping E is correct", q),
  eVowel: at("E is a vowel", q),
  odd3: at("find an odd number like 3", q),
  mustE: at("So you must flip E", q),
  look4: at("Now look at the 4", q),
  useless: at("Why is flipping 4 completely useless", q),
  readAgain: at("Read the rule again carefully", q),
  notSay: at("Notice what the rule does not say", q),
  onlyV: at("It does not say that only vowels", q),
  consB: at("find a consonant like B", q),
  vowelA: at("If you find a vowel like A", q),
  nothing: at("Either way flipping the 4 tells you nothing", q),
  second7: at("The second card you actually needed to flip is the 7", q),
  why7: at("Because 7 is an odd number", q),
  flip7: at("If you flip the 7 over", q),
  find7: at("find a vowel like A or U", q),
  shattered: at("The rule is shattered", q),
  answer: at("The correct answer is E and 7", q),
};
const ek47 = (after: number) => {
  const s = at("E K 4", after);
  return [s, at("K", s), at("4", s), at("7", s)] as const;
};
const SO_LETTERS = ek47(T3.soYour);
const LOOK_LETTERS = ek47(T3.look);
export const ACT3_END = mid("The correct answer is E and 7", "Now pause and ask yourself", T3.answer - 1);
/** Part 4 opens on this close-up (confirmation bias), then the camera pushes onto card 7 and dives through it (DF). */
const A3 = ACT3_END;
export const T3B = {
  pause: at("Now pause and ask yourself", A3),
  truth: at("not wired to search for truth", A3),
  bias: at("It is wired for confirmation bias", A3),
  hears: at("When your brain hears", A3),
  never: at("It almost never instinctively looks", A3),
  everyday: at("In everyday life", A3),
};
export const DF = { from: T3B.everyday - 0.2, to: T3B.everyday + 1.0 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const bump = (now: number, t: number) => (now > t && now < t + 0.45 ? Math.sin(((now - t) / 0.45) * Math.PI) : 0);

// ------------------------------------------------------------------ travel windows
const DE = { from: T3.why + 0.45, to: T3.why + 1.65 }; // dive into Flow s12 (centred, landscape)

// ================================================================== B · TABLE (the puzzle)
const TAB_KEYS: readonly CamKey[] = [[DD.to, 1.0, 960, 540]];
const PIC = { kind: "rect" as const, x: TAB.pic.x, y: TAB.pic.y, w: TAB.pic.w, h: TAB.pic.h, rx: 12 };
const CARD_AT = [T3.card1, T3.card2, T3.card3, T3.card4];
const ETHAN_BUBBLE = { x: TAB.ethanX - 20, y: 122, tx: TAB.ethanX - 10, ty: 189, size: 40 } as const; // above his hair, ≥ 60 px from the edges
const TableWide: React.FC<{ readonly now: number }> = ({ now }) => {
  const shake = now > T3.slam && now < T3.slam + 0.45 ? 6 * Math.sin((now - T3.slam) * 60) : 0;
  const s10 = pop(now, DD.from + 0.3) * (1 - ease(now, T3.card1 - 0.6, T3.card1 - 0.2));
  const s11 = pop(now, T3.slam) * (1 - ease(now, T3.slam + 7.2, T3.slam + 7.6));
  const s12 = pop(now, T3.why - 0.05);
  const under = 1 - Math.max(s11, s12); // banner + cards hide while a Flow frame covers them (no slivers at its sides)
  const bannerP = pop(now, T3.ifCard - 0.2);
  const ethanMood = now > T3.failed && now < T3.failed + 2.2 ? "shock" : now > T3.failed ? "worried" : now > T3.slam - 0.2 ? "smug" : "neutral";
  return (
    <>
      <SafeShot now={now} keys={TAB_KEYS} worldW={1920} shot="lt-table">
        <TableBack shake={shake} neonO={Math.min(1, bannerP) * under} />
        <HostLive now={now} x={TAB.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T3.failed && now < T3.failed + 1.2 ? "surprised" : "happy"} />
        <Ethan x={TAB.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={ethanMood} sweat={now > T3.failed ? 1 : 0} />
        <g opacity={under}>
          <RuleBanner x={TAB.banner.x} y={TAB.banner.y} w={TAB.banner.w} h={TAB.banner.h} p={bannerP} size={44} />
        {FACES.map((f, i) => {
          const lift = 22 * (bump(now, SO_LETTERS[i]) + bump(now, LOOK_LETTERS[i]));
          const picked = now > T3.picked && (i === 0 || i === 2);
          return (
            <g key={f} transform={`translate(0 ${shake.toFixed(1)})`}>
              {pop(now, CARD_AT[i]) > 0.01 && <CardStand x={TAB.cardX(i)} y={TAB.cardBottom} />}
              <Card x={TAB.cardX(i)} y={TAB.cardBottom - TAB.cardH / 2} w={TAB.cardW} h={TAB.cardH} face={f} s={Math.min(1, pop(now, CARD_AT[i]))} lift={lift} ring={picked ? "#ffb800" : null} />
              <Chip x={TAB.cardX(i)} y={680} t={`CARD ${i + 1}`} fill="#4a4e69" p={box(now, CARD_AT[i], T3.picked - 0.1)} size={24} />
              {(i === 0 || i === 2) && <Chip x={TAB.cardX(i)} y={680} t="ETHAN'S PICK" fill="#d98e00" p={box(now, T3.picked, DE.from - 0.3)} size={24} />}
            </g>
          );
        })}
        </g>
        {s10 > 0.01 && <FlowPic n={10} now={now} at={DD.from + 0.3} shape={PIC} p={s10} />}
        {s11 > 0.01 && <FlowPic n={11} now={now} at={T3.slam} shape={PIC} p={s11} />}
        <Stamp now={now} at={T3.failed + 0.4} x={960} y={455} t="FAILED" rot={-8} size={90} out={T3.why - 0.1} />
        {s12 > 0.01 && <FlowPic n={12} now={now} at={T3.why - 0.05} shape={PIC} p={s12} />}
        <Speech x={ETHAN_BUBBLE.x} y={ETHAN_BUBBLE.y} lines={["EASY!"]} tx={ETHAN_BUBBLE.tx} ty={ETHAN_BUBBLE.ty} p={box(now, T3.slam + 0.4, T3.slam + 2.8)} size={ETHAN_BUBBLE.size} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="FOUR CARDS ON A TABLE" p={box(now, DD.to - 0.1, T3.every - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A LETTER ON ONE SIDE · A NUMBER ON THE OTHER" p={box(now, T3.every, T3.rightNow - 0.1)} size={38} />
        <Pill x={960} y={1000} t="THE TOP FACES" p={box(now, T3.rightNow, T3.card1 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="E · K · 4 · 7" p={box(now, T3.soYour, T3.rule - 0.1)} size={50} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THE RULE TO TEST" p={box(now, T3.rule, T3.question - 0.1)} size={42} />
        <Pill x={960} y={1000} t="WHICH TWO CARDS MUST YOU FLIP?" p={box(now, T3.question, T3.five - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="TAKE FIVE SECONDS" p={box(now, T3.five, T3.look - 0.1)} size={42} />
        <Pill x={960} y={1000} t="E · K · 4 · 7" p={box(now, T3.look, T3.ruleAgain - 0.1)} size={50} />
        <Pill x={960} y={1000} t="VOWEL → EVEN NUMBER" p={box(now, T3.ruleAgain, T3.which2 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="WHICH TWO DO YOU FLIP?" p={box(now, T3.which2, T3.lock - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="LOCK IN YOUR ANSWER" p={box(now, T3.lock, T3.lockEnd - 0.05)} size={44} fill="#ffd9d2" />
        {[0, 1, 2].map((k) => (
          <Pill key={k} x={960} y={1000} t={String(3 - k)} p={box(now, T3.lockEnd + 0.4 + k * 0.85, k === 2 ? T3.slam - 0.15 : T3.lockEnd + 0.4 + k * 0.85 + 0.45)} size={60} fill="#ffd9d2" />
        ))}
        <Pill x={960} y={1000} t="FLIP E → EVEN ON THE BACK?" p={box(now, T3.flipE, T3.flip4 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="FLIP 4 → VOWEL ON THE BACK?" p={box(now, T3.flip4, T3.picked - 0.1)} size={42} />
        <Pill x={960} y={1000} t="PICKED E AND 4?" p={box(now, T3.picked, T3.failed - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="TEST 2: FAILED" p={box(now, T3.failed, DE.from - 0.35)} size={46} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== C · CLOSE-UP (the explanation)
export const CLO_KEYS: readonly CamKey[] = [
  [DE.to, 1.0, 960, 540],
  [DF.from - 1.4, 1.0, 960, 540],
  [DF.from, 1.8, CLO.cardX(3), 520], // card 7 CENTRED before the dive (Part 4)
];
const tw = (now: number, t: number) => ease(now, t, t + 0.4); // one half-turn of a card
type Side = { readonly t: string; readonly back: boolean; readonly c?: string };
const RED = "#e0312b";
const GREEN = "#16a34a";
/** A big card that can turn over several times: `turns` = half-turns so far (0 = face up; continuous while turning).
 *  Side shown = sides[round(turns)]; the squash is |cos(π · turns)| (flat at every half-way point). */
const BigCard: React.FC<{ readonly i: number; readonly sides: readonly Side[]; readonly turns: number; readonly dim: number; readonly ring: string | null }> = ({ i, sides, turns, dim, ring }) => {
  const k = Math.max(0, Math.min(sides.length - 1, Math.round(turns)));
  const side = sides[k];
  const a = Math.acos(Math.min(1, Math.abs(Math.cos(Math.PI * turns)))) / Math.PI; // 0 … 0.5
  return (
    <Card
      x={CLO.cardX(i)}
      y={CLO.cardY}
      w={CLO.cardW}
      h={CLO.cardH}
      face={side.back ? "" : side.t}
      back={side.back ? side.t : ""}
      backC={side.c ?? RED}
      flip={side.back ? 1 - a : a}
      dim={dim}
      ring={ring}
    />
  );
};
export const Close: React.FC<{ readonly now: number }> = ({ now }) => {
  const focus = now >= T3.eCorrect && now < T3.look4 ? 0 : now >= T3.look4 && now < T3.second7 ? 2 : now >= T3.second7 && now < T3.answer ? 3 : -1;
  const matchPhase = now >= T3B.hears && now < T3B.never; // Part 4: the brain hunts for matches (E and 4)
  const sevenPhase = now >= T3B.never; // Part 4: the card that could disprove it (7)
  const dimOf = (i: number) =>
    matchPhase
      ? i === 0 || i === 2
        ? 0
        : 1
      : sevenPhase
        ? i === 3
          ? 0
          : 1
        : focus >= 0
          ? i === focus
            ? 0
            : ease(now, T3.eCorrect - 0.2, T3.eCorrect + 0.2)
          : now > T3.answer && (i === 1 || i === 2)
            ? ease(now, T3.answer, T3.answer + 0.4)
            : 0;
  // half-turn counts
  const tE = tw(now, T3.odd3 + 0.6) + tw(now, T3.mustE);
  const t4 = tw(now, T3.consB + 0.4) + tw(now, T3.vowelA + 0.6) + tw(now, T3.nothing + 0.3);
  const t7 = tw(now, T3.find7 + 0.3) + tw(now, T3.answer + 0.2);
  const ringE = matchPhase ? "#ffb800" : sevenPhase ? null : now > T3.mustE ? GREEN : null;
  const ring7 = sevenPhase ? RED : now > T3.answer ? GREEN : now > T3.second7 ? "#ffb800" : null;
  const ring4 = matchPhase ? "#ffb800" : now > T3.nothing && now < T3.second7 ? "#9aa3b5" : null;
  const crack = ease(now, T3.shattered, T3.shattered + 0.5);
  const pulse = 1 + 0.04 * bump(now, T3.readAgain);
  return (
    <>
      <SafeShot now={now} keys={CLO_KEYS} worldW={1920} shot="lt-close">
        <CloseBack />
        <RuleBanner x={CLO.banner.x} y={CLO.banner.y} w={CLO.banner.w * pulse} h={CLO.banner.h} p={1} crack={crack} size={46} />
        <HostLive now={now} x={CLO.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T3.shattered && now < T3.shattered + 1.2 ? "surprised" : "happy"} />
        <BigCard i={0} sides={[{ t: "E", back: false }, { t: "3", back: true }, { t: "E", back: false }]} turns={tE} dim={dimOf(0)} ring={ringE} />
        <BigCard i={1} sides={[{ t: "K", back: false }]} turns={0} dim={dimOf(1)} ring={null} />
        <BigCard
          i={2}
          sides={[{ t: "4", back: false }, { t: "B", back: true, c: "#2563eb" }, { t: "A", back: true, c: "#2563eb" }, { t: "4", back: false }]}
          turns={t4}
          dim={dimOf(2)}
          ring={ring4}
        />
        <BigCard i={3} sides={[{ t: "7", back: false }, { t: "A", back: true }, { t: "7", back: false }]} turns={t7} dim={dimOf(3)} ring={ring7} />
        {/* status chips under the cards */}
        <Chip x={CLO.cardX(0)} y={CLO.chipY} t="RULE BROKEN" fill={RED} p={box(now, T3.odd3 + 1.0, T3.mustE - 0.05)} />
        <Chip x={CLO.cardX(0)} y={CLO.chipY} t="MUST FLIP" fill={GREEN} p={box(now, T3.mustE + 0.2, T3B.hears - 0.05)} />
        <Chip x={CLO.cardX(0)} y={CLO.chipY} t="MATCHES 'VOWEL'" fill="#d98e00" p={box(now, T3B.hears + 0.3, T3B.never - 0.05)} />
        <Chip x={CLO.cardX(2)} y={CLO.chipY} t="MATCHES 'EVEN'" fill="#d98e00" p={box(now, T3B.hears + 0.6, T3B.never - 0.05)} />
        <Chip x={CLO.cardX(2)} y={CLO.chipY} t="RULE OK" fill="#2563eb" p={box(now, T3.consB + 0.8, T3.nothing - 0.05)} />
        <Chip x={CLO.cardX(2)} y={CLO.chipY} t="TELLS YOU NOTHING" fill="#6b7280" p={box(now, T3.nothing + 0.4, T3.answer - 0.1)} />
        <Chip x={CLO.cardX(3)} y={CLO.chipY} t="ODD" fill="#7c3aed" p={box(now, T3.why7, T3.find7 + 0.6)} />
        <Chip x={CLO.cardX(3)} y={CLO.chipY} t="VOWEL + ODD" fill={RED} p={box(now, T3.find7 + 0.7, T3.shattered - 0.05)} />
        <Chip x={CLO.cardX(3)} y={CLO.chipY} t="RULE BROKEN" fill={RED} p={box(now, T3.shattered, T3.answer - 0.05)} />
        <Chip x={CLO.cardX(3)} y={CLO.chipY} t="MUST FLIP" fill={GREEN} p={box(now, T3.answer + 0.2, T3B.never - 0.05)} />
        <Chip x={CLO.cardX(3)} y={CLO.chipY} t="COULD DISPROVE IT" fill={RED} p={box(now, T3B.never + 0.3, DF.from - 1.4)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="FLIPPING E IS CORRECT" p={box(now, Math.max(DE.to - 0.05, T3.eCorrect), T3.eVowel - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="E IS A VOWEL" p={box(now, T3.eVowel, T3.odd3 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="ODD ON THE BACK = RULE BROKEN" p={box(now, T3.odd3, T3.mustE - 0.1)} size={42} />
        <Pill x={960} y={1000} t="SO YOU MUST FLIP E" p={box(now, T3.mustE, T3.look4 - 0.1)} size={44} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="NOW THE 4" p={box(now, T3.look4, T3.useless - 0.1)} size={44} />
        <Pill x={960} y={1000} t="WHY IS FLIPPING 4 USELESS?" p={box(now, T3.useless, T3.readAgain - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="READ THE RULE AGAIN" p={box(now, T3.readAgain, T3.notSay - 0.1)} size={42} />
        <Pill x={960} y={1000} t="WHAT THE RULE DOESN'T SAY" p={box(now, T3.notSay, T3.onlyV - 0.1)} size={42} />
        <Pill x={960} y={1000} t="NOT: ONLY VOWELS GET EVEN NUMBERS" p={box(now, T3.onlyV, T3.consB - 0.1)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="B ON THE BACK: RULE NOT BROKEN" p={box(now, T3.consB, T3.vowelA - 0.1)} size={40} />
        <Pill x={960} y={1000} t="A ON THE BACK: RULE NOT BROKEN" p={box(now, T3.vowelA, T3.nothing - 0.1)} size={40} />
        <Pill x={960} y={1000} t="THE 4 TELLS YOU NOTHING" p={box(now, T3.nothing, T3.second7 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THE CARD YOU NEEDED: 7" p={box(now, T3.second7, T3.why7 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="7 IS AN ODD NUMBER" p={box(now, T3.why7, T3.flip7 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A VOWEL ON THE BACK?" p={box(now, T3.flip7, T3.shattered - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE RULE IS SHATTERED" p={box(now, T3.shattered, T3.answer - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="THE ANSWER: E AND 7" p={box(now, T3.answer, T3B.pause - 0.1)} size={50} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="WHY DO SMART PEOPLE PICK E AND 4?" p={box(now, T3B.pause, T3B.truth - 0.1)} size={40} />
        <Pill x={960} y={1000} t="NOT WIRED TO SEARCH FOR TRUTH" p={box(now, T3B.truth, T3B.bias - 0.1)} size={42} />
        <Pill x={960} y={1000} t="CONFIRMATION BIAS" p={box(now, T3B.bias, T3B.hears - 0.1)} size={54} fill="#fff2a8" />
        <Pill x={960} y={1000} t="IT HUNTS FOR MATCHES: E AND 4" p={box(now, T3B.hears, T3B.never - 0.1)} size={42} />
        <Pill x={960} y={1000} t="IT NEVER LOOKS AT THE 7" p={box(now, T3B.never, DF.from - 1.5)} size={44} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const chalkPortal = gateRect(LEC_KEYS, DD.from, LEC_W, LEC.chalk.x - LEC.chalk.w / 2, LEC.chalk.y - LEC.chalk.h / 2, LEC.chalk.w, LEC.chalk.h, 4);
const picPortal = gateRect(TAB_KEYS, DE.from, 1920, TAB.pic.x - TAB.pic.w / 2, TAB.pic.y - TAB.pic.h / 2, TAB.pic.w, TAB.pic.h, 12);

export const ACT3_SCENES = [
  mkScene("lt-lecture-b", A2, DD.from, Lecture),
  crossScene("lt-dive-chalk", DD.from, DD.to, { outer: Lecture, inner: TableWide, portal: chalkPortal, openAt: 0.6, flash: null }), // very wide gateway: slow opening
  mkScene("lt-table", DD.to, DE.from, TableWide),
  crossScene("lt-dive-flip", DE.from, DE.to, { outer: TableWide, inner: Close, portal: picPortal, flash: null }),
  mkScene("lt-close", DE.to, ACT3_END, Close),
];

export const ACT3_SFX: SfxCue[] = [
  cue(DD.from + 0.05, "whoosh"),
  cue(DD.to - 0.1, "camera-shutter", 0.6),
  cue(T3.every, "click"),
  cue(T3.card1, "pop-small"),
  cue(T3.card2, "pop-small"),
  cue(T3.card3, "pop-small"),
  cue(T3.card4, "pop-small"),
  cue(T3.soYour, "marker"),
  cue(T3.ifCard - 0.2, "pop"),
  cue(T3.question, "click"),
  cue(T3.five, "pop-small"),
  cue(T3.ruleAgain, "pop-small"),
  cue(T3.lock, "pop"),
  cue(T3.lockEnd + 0.4, "clock-tick", 0.7),
  cue(T3.lockEnd + 1.25, "clock-tick", 0.7),
  cue(T3.lockEnd + 2.1, "clock-tick", 0.7),
  cue(T3.slam, "slam", 0.4),
  cue(T3.slam + 0.4, "pop"),
  cue(T3.flipE, "pop-small"),
  cue(T3.flip4, "pop-small"),
  cue(T3.picked, "marker"),
  cue(T3.failed + 0.4, "power-down", 0.6),
  cue(T3.why - 0.05, "camera-shutter", 0.6),
  cue(DE.from + 0.05, "whoosh", 0.7),
  cue(T3.odd3 + 0.6, "swipe"),
  cue(T3.odd3 + 1.0, "marker"),
  cue(T3.mustE, "swipe"),
  cue(T3.mustE + 0.2, "pop"),
  cue(T3.readAgain, "click"),
  cue(T3.consB + 0.4, "swipe"),
  cue(T3.vowelA + 0.6, "swipe"),
  cue(T3.nothing + 0.3, "swipe"),
  cue(T3.second7, "pop"),
  cue(T3.why7, "pop-small"),
  cue(T3.find7 + 0.3, "swipe"),
  cue(T3.shattered, "glass-shatter", 0.12), // 0.35 measured only 7 dB under the voice
  cue(T3.answer + 0.2, "sparkle-twinkle", 0.55),
];
