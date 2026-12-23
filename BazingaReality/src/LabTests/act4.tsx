// Story 17.2 · ACT 4 = PART 4 ("Now pause and ask yourself…" → "…the failure rate climbed past eighty percent.")
// Claude, 2026-12-21. Part 1–3 lessons kept (no wink, nothing on heads, ≥ 60 px edges, centred gateways, no-flash tall
// gateways, FlowPic stills popped in with p, cue levels measured).
//  A  CLOSE-UP (Part 3's last place, in act3: confirmation bias on the cards) → push onto card 7 → DIVE through it →
//  B  FEED — a giant phone: ten "PROVES YOU WRONG" posts scroll by, the one gold "AGREES WITH YOU" post locks in; Flow s13;
//     mini 7 (avoided) and 4 (feels right); +1 POINT; you beat 9 in 10 → PULL BACK into the hall frame →
//  C  HALL (TEST 3 door) — shake it off; confidence starts to crack; TEST 3 · THE QUICK-MATH TRAP → DIVE through the door →
//  D  OFFICE 2005 — SHANE FREDERICK (no free photo: plain figure + tag), the journal, the COGNITIVE REFLECTION TEST sheet;
//     no calculator, nothing written down → push onto the sheet → DIVE →
//  E  SHOP — the bat and the ball, $1.10 / $1.00 MORE / BALL = ?; LOCK IN 3-2-1; Ethan: "10 CENTS!"; Flow s14 → s15;
//     over 50 % at Harvard, Princeton and MIT; past 80 % elsewhere.  (Part 5 continues here: the slow maths.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT3_END, CLO_KEYS, Close, DF } from "./act3";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, Toon } from "./lib/cast";
import { Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, Trophy } from "./lib/sets1";
import { HALL, HALL_DOOR, HALL_FRAME, HallBack, TrophyCrack } from "./lib/sets2";
import { CLO, Card, Chip } from "./lib/sets3";
import { Ball, Bat, FEED, FeedBack, MathCard, OFF, OFF_SHEET, OfficeBack, Post, PriceTag, SHOP, ShopBack } from "./lib/sets4";
import { crossScene, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A3 = ACT3_END;
const bb = at("A baseball bat and a ball cost", A3);
export const T4 = {
  everyday: at("In everyday life", A3),
  scroll: at("scroll through ten pieces of evidence", A3),
  locking: at("while locking onto the one headline", A3),
  not7: at("Your brain does not want to flip the 7", A3),
  wants4: at("It wants to flip the 4", A3),
  gotE7: at("If you got E and 7 on the first try", A3),
  beat: at("You just beat nine out of ten people", A3),
  shake: at("Now shake it off", A3),
  crack: at("really starts to crack", A3),
  test3: at("Test Number Three", A3 + 60),
  y2005: at("In two thousand and five", A3),
  fred: at("Shane Frederick", A3),
  journal: at("Journal of Economic Perspectives", A3),
  crt: at("Cognitive Reflection Test", A3),
  three: at("a three question test", A3),
  check: at("whether you actually check your", A3),
  run: at("We are going to run", A3),
  calc: at("Do not use a calculator", A3),
  write: at("Do not write anything down", A3),
  listen: at("Just listen and notice", A3),
  problem: at("Here is the problem", A3),
  bb,
  total: at("one dollar and ten cents in total", bb),
  more: at("The bat costs one dollar more", bb),
  howMuch: at("How much does the ball cost", bb),
  take3: at("Take three seconds", bb),
  lock: at("Lock in your answer", bb),
  lockEnd: endOf("Lock in your answer", bb),
  tenC: at("If the number ten cents", bb),
  company: at("very good company", bb),
  gave: at("When Shane Frederick gave", bb),
  schools: at("Harvard Princeton and MIT", bb),
  fifty: at("over fifty percent", bb),
  less: at("At less selective universities", bb),
};
export const ACT4_END = mid("climbed past eighty percent", "And ten cents is completely wrong", T4.less);
/** Part 5 opens in this shop (the slow maths), then the camera pushes onto the maths card and dives through it (DJ). */
const A4 = ACT4_END;
export const T4B = {
  wrong: at("And ten cents is completely wrong", A4),
  slowly: at("Do the math slowly", A4),
  if10: at("If the ball costs ten cents", A4),
  bat110: at("then the bat must cost", A4),
  add: at("Add them together", A4),
  tooHigh: at("Too high", A4),
  five: at("The correct answer is five cents", A4),
  if5: at("If the ball costs five cents", A4),
  sum: at("One dollar and five cents plus five cents", A4),
  why: at("Now why did half of Harvard", A4),
};
export const DJ = { from: T4B.why - 0.25, to: T4B.why + 0.95 } as const;

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const DG = { from: T4.shake - 0.55, to: T4.shake + 0.65 }; // pull back out of the feed into the hall frame
const DH = { from: endOf("The Quick Math Trap", A3) - 0.1, to: endOf("The Quick Math Trap", A3) + 1.1 }; // TEST 3 door
const DI = { from: T4.problem - 0.25, to: T4.problem + 0.95 }; // into the CRT sheet

// ================================================================== B · FEED
const FEED_KEYS: readonly CamKey[] = [[DF.to, 1.0, 960, 540]];
const POST_H = 110;
const SCROLL = 10 * POST_H - 220; // the gold post (index 10, first at y + 880) stops at the screen centre
const Feed: React.FC<{ readonly now: number }> = ({ now }) => {
  const S = FEED.screen;
  const top = S.y - S.h / 2;
  const bottom = S.y + S.h / 2;
  const k = ease(now, T4.scroll, T4.locking + 0.3);
  const scroll = SCROLL * k;
  const locked = ease(now, T4.locking + 0.3, T4.locking + 0.7);
  const ethanMood = now > T4.gotE7 ? "happy" : now > T4.locking ? "smug" : "neutral";
  return (
    <>
      <SafeShot now={now} keys={FEED_KEYS} worldW={1920} shot="lt-feed">
        <FeedBack />
        {Array.from({ length: 11 }, (_, i) => {
          const y = S.y - 220 + i * POST_H - scroll;
          const edge = clamp01((y - (top + 46)) / 40) * clamp01((bottom - 46 - y) / 40);
          const gold = i === 10;
          return <Post key={i} x={S.x} y={y} gold={gold} o={edge * (gold ? 1 : 1 - 0.45 * locked)} s={gold ? 1 + 0.12 * locked : 1} />;
        })}
        <FlowPic n={13} now={now} at={T4.locking - 0.2} shape={{ kind: "rect", x: FEED.pic.x, y: FEED.pic.y, w: FEED.pic.w, h: FEED.pic.h, rx: 12 }} p={pop(now, T4.locking - 0.2)} />
        <Card x={FEED.mini7.x} y={FEED.mini7.y} w={110} h={160} face="7" s={Math.min(1, pop(now, T4.not7))} dim={0} ring="#e0312b" />
        <Card x={FEED.mini4.x} y={FEED.mini4.y} w={110} h={160} face="4" s={Math.min(1, pop(now, T4.wants4))} dim={0} ring="#ffb800" />
        <Chip x={FEED.mini7.x} y={FEED.mini7.y + 122} t="AVOIDED" fill="#e0312b" p={box(now, T4.not7 + 0.3)} size={24} />
        <Chip x={FEED.mini4.x} y={FEED.mini4.y + 122} t="FEELS RIGHT" fill="#d98e00" p={box(now, T4.wants4 + 0.3)} size={24} />
        <HostLive now={now} x={FEED.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        <Ethan x={FEED.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={ethanMood} />
        {now > T4.gotE7 &&
          [0, 1, 2, 3].map((j) => (
            <Sparkle key={j} x={FEED.phone.x + [-300, 300, -290, 290][j]} y={[200, 230, 640, 610][j]} r={26} p={box(now, T4.gotE7 + 0.3 + j * 0.12, T4.beat + 1.6)} c="#ffd23f" />
          ))}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="IN EVERYDAY LIFE" p={box(now, DF.to - 0.05, T4.scroll - 0.1)} size={42} />
        <Pill x={960} y={1000} t="10 POSTS PROVE YOU WRONG" p={box(now, T4.scroll, T4.locking - 0.1)} size={42} />
        <Pill x={960} y={1000} t="1 HEADLINE AGREES: LOCKED IN" p={box(now, T4.locking, T4.not7 - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="IT WON'T FLIP THE 7" p={box(now, T4.not7, T4.wants4 - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="IT FLIPS THE 4 TO FEEL RIGHT" p={box(now, T4.wants4, T4.gotE7 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="E AND 7 FIRST TRY? +1 POINT" p={box(now, T4.gotE7, T4.beat - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YOU BEAT 9 OUT OF 10" p={box(now, T4.beat, DG.from - 0.35)} size={44} fill="#d8f5e6" />
      </Screen>
    </>
  );
};

// ================================================================== C · HALL (TEST 3)
const HALL3_KEYS: readonly CamKey[] = [
  [DG.to, 1.0, 960, 540],
  [T4.test3 - 0.6, 1.0, 960, 540],
  [DH.from, 1.2, HALL.door.x, 600], // the TEST 3 door CENTRED before the dive; Ethan beside it
];
const HALL_ETHAN_DOOR = HALL.door.x - HALL.door.w / 2 - 190;
const MiniCards: React.FC = () => (
  <g>
    {["E", "K", "4", "7"].map((f, i) => (
      <Card key={f} x={HALL.frame.x - 210 + i * 140} y={HALL.frame.y} w={110} h={160} face={f} ring={i === 0 || i === 3 ? "#16a34a" : null} dim={i === 1 || i === 2 ? 0.6 : 0} />
    ))}
  </g>
);
const Hall3: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T4.test3 - 0.3, DH.from - 0.3, HALL.ethanX, HALL_ETHAN_DOOR);
  const wob = now > T4.crack && now < T4.crack + 1.0 ? 6 * Math.sin((now - T4.crack) * 22) * (1 - clamp01((now - T4.crack) / 1.0)) : 0;
  return (
    <>
      <SafeShot now={now} keys={HALL3_KEYS} worldW={HALL.w} shot="lt-hall3">
        <HallBack door={{ label: "TEST 3", color: "#f08a24" }} frameArt={<MiniCards />} />
        <L kind="props">
          <Trophy x={HALL.shelf.x} y={HALL.shelf.y} s={1} wob={wob} />
          <TrophyCrack x={HALL.shelf.x} y={HALL.shelf.y} s={1} p={1} />
        </L>
        <L kind="overlay">
          <T x={HALL.board.x} y={HALL.board.y - 6} t="TESTS 1 + 2" size={34} c="#ffd23f" />
          <T x={HALL.board.x} y={HALL.board.y + 96} t="? / 2" size={92} c="#ffffff" />
        </L>
        <Ethan x={w.x} y={FEET} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression="worried" sweat={1} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="SHAKE IT OFF" p={box(now, DG.to - 0.1, T4.crack - 0.1)} size={44} />
        <Pill x={960} y={1000} t="WHERE CONFIDENCE STARTS TO CRACK" p={box(now, T4.crack, T4.test3 - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="TEST 3 · THE QUICK-MATH TRAP" p={box(now, T4.test3, DH.from - 0.4)} size={46} fill="#ffe2c4" />
      </Screen>
    </>
  );
};

// ================================================================== D · OFFICE 2005 (Shane Frederick)
const OFF_KEYS: readonly CamKey[] = [
  [DH.to, 1.0, 960, 540],
  [DI.from - 1.4, 1.0, 960, 540],
  [DI.from, 1.3, OFF.sheet.x, OFF.sheet.y], // the sheet centred (camera limits keep it within ~50 px of centre)
];
const FRED_TAG = { x: OFF.fredX + 260, y: 270 }; // beside his head, clear of the 2005 badge
const Office: React.FC<{ readonly now: number }> = ({ now }) => {
  const fredO = pop(now, T4.fred - 0.2);
  return (
    <>
      <SafeShot now={now} keys={OFF_KEYS} worldW={1920} shot="lt-office">
        <OfficeBack q1={ease(now, T4.run, T4.run + 0.4)} />
        {fredO > 0.01 && (
          <g opacity={Math.min(1, fredO)}>
            <Toon x={OFF.fredX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#5b7db1" trousers="#3d405b" hair="short" hairColor="#6b5440" expression="neutral" rightArm={40} />
            <NameTag x={FRED_TAG.x} y={FRED_TAG.y} name="SHANE FREDERICK" sub="MIT RESEARCHER" />
          </g>
        )}
        <L kind="overlay">
          {now > T4.calc + 0.4 && <Mark x={OFF.calc.x + 44} y={OFF.calc.y - 44} kind="cross" r={34 * Math.min(1, pop(now, T4.calc + 0.4))} />}
          {now > T4.write + 0.4 && <Mark x={OFF.pencil.x + 80} y={OFF.pencil.y - 40} kind="cross" r={34 * Math.min(1, pop(now, T4.write + 0.4))} />}
        </L>
      </SafeShot>
      <Screen>
        <EraBadge text="2005" pop={box(now, T4.y2005 - 0.1, DI.from - 1.6)} />
        <Pill x={960} y={1000} t="JOURNAL OF ECONOMIC PERSPECTIVES" p={box(now, T4.journal, T4.crt - 0.1)} size={38} />
        <Pill x={960} y={1000} t="THE COGNITIVE REFLECTION TEST" p={box(now, T4.crt, T4.three - 0.1)} size={42} fill="#e4dbff" />
        <Pill x={960} y={1000} t="THREE QUESTIONS" p={box(now, T4.three, T4.check - 0.1)} size={42} />
        <Pill x={960} y={1000} t="DO YOU CHECK YOUR FIRST INSTINCT?" p={box(now, T4.check, T4.run - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THE MOST FAMOUS QUESTION" p={box(now, T4.run, T4.calc - 0.1)} size={42} />
        <Pill x={960} y={1000} t="NO CALCULATOR" p={box(now, T4.calc, T4.write - 0.1)} size={44} />
        <Pill x={960} y={1000} t="NOTHING WRITTEN DOWN" p={box(now, T4.write, T4.listen - 0.1)} size={44} />
        <Pill x={960} y={1000} t="NOTICE YOUR FIRST NUMBER" p={box(now, T4.listen, DI.from - 1.5)} size={44} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ================================================================== E · SHOP (bat and ball)
export const SHOP_KEYS: readonly CamKey[] = [
  [DI.to, 1.0, 960, 540],
  [DJ.from - 1.4, 1.0, 960, 540],
  [DJ.from, 1.6, SHOP.pic.x, SHOP.pic.y], // the maths card CENTRED (camera limits keep it within ~80 px) before the dive (Part 5)
];
const ETHAN_SHOUT = { x: 1700, y: 122, tx: SHOP.ethanX - 10, ty: 189, size: 36 } as const; // above his hair, clear of the tags
export const Shop: React.FC<{ readonly now: number }> = ({ now }) => {
  const s15 = ease(now, T4.gave - 0.1, T4.gave + 0.4) * (1 - ease(now, T4B.wrong - 0.2, T4B.wrong + 0.2));
  const math = ease(now, T4B.wrong - 0.2, T4B.wrong + 0.2);
  const right = now >= T4B.five; // after "The correct answer is five cents"
  const ballTag = now < T4B.if10 ? { t: "BALL = ?", f: "#ffd9d2" } : right ? { t: "BALL = 5¢", f: "#c9f2d6" } : { t: "BALL = 10¢?", f: "#ffd9d2" };
  const batTag = now >= T4B.if5 + 1.5 ? { t: "BAT = $1.05", f: "#c9f2d6" } : now >= T4B.bat110 && !right ? { t: "BAT = $1.10", f: "#ffd9d2" } : null;
  const PIC = { kind: "rect" as const, x: SHOP.pic.x, y: SHOP.pic.y, w: SHOP.pic.w, h: SHOP.pic.h, rx: 12 };
  return (
    <>
      <SafeShot now={now} keys={SHOP_KEYS} worldW={1920} shot="lt-shop">
        <ShopBack />
        <g opacity={(1 - ease(now, T4.gave - 0.1, T4.gave + 0.4)) * (1 - math)}>
          <FlowPic n={14} now={now} at={DI.from + 0.3} shape={PIC} />
        </g>
        {s15 > 0.01 && (
          <g opacity={s15}>
            <FlowPic n={15} now={now} at={T4.gave - 0.1} shape={PIC} />
          </g>
        )}
        <Bat x={SHOP.bat.x} y={SHOP.bat.y} />
        <Ball x={SHOP.ball.x} y={SHOP.ball.y} />
        <PriceTag x={SHOP.tag1.x} y={SHOP.tag1.y} t="BAT + BALL = $1.10" p={pop(now, T4.total)} />
        <PriceTag x={SHOP.tag2.x} y={SHOP.tag2.y} t="BAT = BALL + $1.00" p={pop(now, T4.more)} fill="#fff2a8" />
        <PriceTag key={ballTag.t} x={SHOP.ball.x} y={470} t={ballTag.t} p={pop(now, ballTag.t === "BALL = ?" ? T4.howMuch : right ? T4B.five : T4B.if10)} fill={ballTag.f} size={40} />
        {batTag && <PriceTag key={batTag.t} x={950} y={520} t={batTag.t} p={pop(now, batTag.t === "BAT = $1.10" ? T4B.bat110 : T4B.if5 + 1.5)} fill={batTag.f} size={40} />}
        <MathCard
          p={math}
          lines={
            right
              ? [
                  { t: "BALL = 5¢", c: "#16a34a", p: pop(now, T4B.five) },
                  { t: "BAT = $1.05", c: "#16a34a", p: pop(now, T4B.if5 + 1.5) },
                  { t: "$1.05 + $0.05 = $1.10", c: "#16a34a", p: pop(now, T4B.sum) },
                ]
              : [
                  { t: "BALL 10¢ → BAT $1.10", c: "#e0312b", p: pop(now, T4B.if10) },
                  { t: "$1.10 + $0.10 = $1.20", c: "#e0312b", p: pop(now, T4B.add) },
                ]
          }
        />
        {now > T4B.tooHigh && !right && <Chip x={SHOP.pic.x} y={SHOP.pic.y + 140} t="TOO HIGH" fill="#e0312b" p={pop(now, T4B.tooHigh)} size={30} />}
        <HostLive now={now} x={SHOP.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        <Ethan x={SHOP.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={now > T4B.five && now < T4B.five + 1.5 ? "shock" : now > T4B.wrong ? "worried" : now > T4.tenC ? "smug" : "neutral"} sweat={now > T4B.wrong ? 1 : 0} />
        <Speech x={ETHAN_SHOUT.x} y={ETHAN_SHOUT.y} lines={["10 CENTS!"]} tx={ETHAN_SHOUT.tx} ty={ETHAN_SHOUT.ty} p={box(now, T4.tenC + 0.4, T4.gave - 0.2)} size={ETHAN_SHOUT.size} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="TOTAL: $1.10" p={box(now, T4.total, T4.more - 0.1)} size={46} />
        <Pill x={960} y={1000} t="THE BAT COSTS $1.00 MORE" p={box(now, T4.more, T4.howMuch - 0.1)} size={44} />
        <Pill x={960} y={1000} t="HOW MUCH IS THE BALL?" p={box(now, T4.howMuch, T4.take3 - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="TAKE THREE SECONDS" p={box(now, T4.take3, T4.lock - 0.1)} size={42} />
        <Pill x={960} y={1000} t="LOCK IN YOUR ANSWER" p={box(now, T4.lock, T4.lockEnd - 0.05)} size={44} fill="#ffd9d2" />
        {[0, 1, 2].map((k) => (
          <Pill key={k} x={960} y={1000} t={String(3 - k)} p={box(now, T4.lockEnd + 0.4 + k * 0.85, k === 2 ? T4.tenC - 0.15 : T4.lockEnd + 0.4 + k * 0.85 + 0.45)} size={60} fill="#ffd9d2" />
        ))}
        <Pill x={960} y={1000} t="10 CENTS?" p={box(now, T4.tenC, T4.company - 0.1)} size={50} />
        <Pill x={960} y={1000} t="YOU'RE IN VERY GOOD COMPANY" p={box(now, T4.company, T4.schools - 0.1)} size={42} />
        <Pill x={960} y={1000} t="HARVARD · PRINCETON · MIT" p={box(now, T4.schools, T4.fifty - 0.1)} size={44} />
        <Pill x={960} y={1000} t="OVER 50% WROTE 10 CENTS" p={box(now, T4.fifty, T4.less - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="LESS SELECTIVE SCHOOLS: PAST 80%" p={box(now, T4.less, T4B.wrong - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="10 CENTS IS WRONG" p={box(now, T4B.wrong, T4B.slowly - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="DO THE MATH SLOWLY" p={box(now, T4B.slowly, T4B.if10 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="IF THE BALL IS 10¢, THE BAT IS $1.10" p={box(now, T4B.if10, T4B.add - 0.1)} size={40} />
        <Pill x={960} y={1000} t="TOGETHER: $1.20" p={box(now, T4B.add, T4B.tooHigh - 0.1)} size={44} />
        <Pill x={960} y={1000} t="TOO HIGH" p={box(now, T4B.tooHigh, T4B.five - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="THE ANSWER: 5 CENTS" p={box(now, T4B.five, T4B.if5 - 0.1)} size={48} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="BALL 5¢ + BAT $1.05" p={box(now, T4B.if5, T4B.sum - 0.1)} size={44} />
        <Pill x={960} y={1000} t="TOTAL $1.10 · CORRECT" p={box(now, T4B.sum, DJ.from - 1.5)} size={50} fill="#d8f5e6" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const card7Portal = gateRect(CLO_KEYS, DF.from, 1920, CLO.cardX(3) - CLO.cardW / 2, CLO.cardY - CLO.cardH / 2, CLO.cardW, CLO.cardH, 18);
const hallFrame3 = gateRect(HALL3_KEYS, DG.to, HALL.w, HALL_FRAME.x, HALL_FRAME.y, HALL_FRAME.w, HALL_FRAME.h, 6);
const test3Portal = gateRect(HALL3_KEYS, DH.from, HALL.w, HALL_DOOR.x, HALL_DOOR.y, HALL_DOOR.w, HALL_DOOR.h, 6);
const sheetPortal = gateRect(OFF_KEYS, DI.from, 1920, OFF_SHEET.x, OFF_SHEET.y, OFF_SHEET.w, OFF_SHEET.h, 14);

export const ACT4_SCENES = [
  mkScene("lt-close-b", A3, DF.from, Close),
  crossScene("lt-dive-seven", DF.from, DF.to, { outer: Close, inner: Feed, portal: card7Portal, openAt: 0.6, flash: null }), // portrait card: slow opening
  mkScene("lt-feed", DF.to, DG.from, Feed),
  crossScene("lt-pull-frame3", DG.from, DG.to, { outer: Hall3, inner: Feed, portal: hallFrame3, reverse: true, flash: null }),
  mkScene("lt-hall3", DG.to, DH.from, Hall3),
  crossScene("lt-dive-test3", DH.from, DH.to, { outer: Hall3, inner: Office, portal: test3Portal, openAt: 0.6, flash: null }),
  mkScene("lt-office", DH.to, DI.from, Office),
  crossScene("lt-dive-sheet", DI.from, DI.to, { outer: Office, inner: Shop, portal: sheetPortal, openAt: 0.7, flash: null }),
  mkScene("lt-shop", DI.to, ACT4_END, Shop),
];

export const ACT4_SFX: SfxCue[] = [
  // close-up (act3 drawing): confirmation bias beats
  cue(at("Now pause and ask yourself", A3), "pop-small"),
  cue(at("It is wired for confirmation bias", A3), "pop"),
  cue(at("When your brain hears", A3) + 0.3, "marker"),
  cue(at("It almost never instinctively looks", A3) + 0.3, "marker"),
  cue(DF.from - 1.4, "whoosh-soft"),
  cue(DF.from + 0.05, "whoosh", 0.7),
  // feed
  cue(T4.scroll, "swipe"),
  cue(T4.locking + 0.3, "notification", 0.5),
  cue(T4.not7, "pop-small"),
  cue(T4.wants4, "pop-small"),
  cue(T4.gotE7 + 0.3, "sparkle-twinkle", 0.55),
  cue(T4.beat, "pop"),
  cue(DG.from + 0.05, "whoosh", 0.7),
  // hall
  cue(T4.crack, "boing", 0.35),
  cue(T4.test3 - 0.6, "whoosh-soft"),
  cue(T4.test3, "pop"),
  cue(DH.from + 0.05, "whoosh", 0.7),
  // office
  cue(T4.y2005 - 0.1, "pop"),
  cue(T4.fred - 0.2, "pop-small"),
  cue(T4.journal, "click"),
  cue(T4.crt, "pop"),
  cue(T4.run, "marker"),
  cue(T4.calc + 0.4, "swipe"),
  cue(T4.write + 0.4, "swipe"),
  cue(DI.from - 1.4, "whoosh-soft"),
  cue(DI.from + 0.05, "whoosh", 0.7),
  // shop
  cue(T4.total, "pop"),
  cue(T4.more, "pop"),
  cue(T4.howMuch, "pop-small"),
  cue(T4.lock, "pop"),
  cue(T4.lockEnd + 0.4, "clock-tick", 0.7),
  cue(T4.lockEnd + 1.25, "clock-tick", 0.7),
  cue(T4.lockEnd + 2.1, "clock-tick", 0.7),
  cue(T4.tenC + 0.4, "pop"),
  cue(T4.gave - 0.1, "camera-shutter", 0.6),
  cue(T4.fifty, "marker"),
  cue(T4.less, "pop-small"),
];
