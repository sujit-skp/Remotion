// Story 17.3 · ACT 1 = PART 1 ("Right now, you probably believe…" → "…The Coke cost ten cents.")
// Claude, 2026-12-21. Story 17.2 pattern: every line its own picture on its words; places change through gateways.
//  A  STORE — Ethan + cart, Flow s1: MY DECISIONS / I WANTED IT / BEING KIND / MY FAULT / I'D SPOT IT → pan to the
//     EXIT door, centred → DIVE through it →
//  B  STAGE — "a villain twirling a mustache" (drawn villain in the right frame), "a hypnotist" (Flow s2, still: its Veo
//     clip has a sparkle effect in the corner), both struck; QUIET · POLITE (Flow s3 replaces the villain); FEELS
//     NATURAL; a heart on puppet strings (social instincts) → DIVE into the heart →
//  C  STAIRS — eight steps (LEVEL 1 … 8), Flow s4; the camera climbs to 8 and back; books (published research); the
//     box trap + the shield (counter-move); LEVEL 1 · THE INVISIBLE DEBT → DIVE through the step-1 door →
//  D  STAND — Ethan walks in; the promoter's sample stand; free sample (he holds the cup) / coffee / favour; "Oh, thanks!";
//     +5 MIN: the big product $$$; the knot in his chest; Flow s5 → s6; YES → DIVE into the frame →
//  E  LAB 1971 — Dennis Regan (no free photo: plain figure + tag), Flow s7; pan to the rating room: easels, the
//     subject, JOE (actually an actor); Joe steps out, returns with two colas (Flow s8 + clip); "…so I bought one for
//     you, too."; 10¢.  (Part 2 continues here: "For the other half of the subjects…")
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HEAD_UP, HOST_S, Joe, NameTag, PAL, Promoter, Regan, Subject } from "./lib/cast";
import { Cloud, DayChip, Sparkle, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import {
  BigProduct,
  Book,
  BoxTrap,
  Cart,
  ColaBottle,
  FEET,
  LAB71,
  Lab71Back,
  PriceTag,
  PuppetHeart,
  STAGE,
  STAIRS,
  STAIRS_DOOR,
  STAND,
  STEP_C,
  STORE,
  STORE_DOOR,
  SampleCup,
  Tickets,
  Shield,
  StageBack,
  StairsBack,
  StandBack,
  StandTable,
  StoreBack,
  VillainArt,
  stepTop,
  stepX,
} from "./lib/sets1";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

export const T1 = {
  decisions: at("decisions belong to you"),
  bought: at("bought that product"),
  favor: at("agreed to that favor"),
  kind: at("being kind"),
  walked: at("walked away from an argument"),
  guilty: at("feeling guilty"),
  wrong: at("must have done something wrong"),
  manipulate: at("tried to manipulate you"),
  spot: at("spot it immediately"),
  problem: at("Here is the problem"),
  problemEnd: endOf("Here is the problem"),
  villain: at("villain twirling"),
  hypnotist: at("hypnotist swinging"),
  watchEnd: endOf("swinging a pocket watch"),
  quiet: at("It is quiet"),
  polite: at("It is polite"),
  natural: at("feels completely natural"),
  fight: at("does not fight your psychology"),
  rides: at("It rides on top"),
  instincts: at("social instincts"),
  decent: at("decent human being"),
  decentEnd: endOf("decent human being"),
  twenty: at("Over the next twenty minutes"),
  climb: at("climb all eight levels"),
  starting: at("starting at Level One"),
  tiny: at("tiny everyday tricks"),
  grocery: at("grocery stores and offices"),
  allWay: at("all the way up to Level Eight"),
  eight: at("Level Eight"),
  warfare: at("psychological warfare"),
  doubt: at("doubt their own sanity"),
  every: at("Every single level is backed"),
  published: at("published psychology research"),
  watch: at("watch Ethan walk"),
  trap: at("into the trap"),
  counter: at("counter-move that breaks"),
  spell: at("breaks the spell"),
  ground: at("start at the ground floor"),
  level1: at("Level One: The Invisible Debt"),
  debt: at("The Invisible Debt"),
  debtEnd: endOf("The Invisible Debt"),
  store: at("walks into a store"),
  car: at("car dealership"),
  network: at("networking event"),
  before: at("Before anyone asks him"),
  stranger: at("friendly stranger"),
  sample: at("free sample"),
  coffee: at("buys him a coffee"),
  small: at("small, unsolicited favor"),
  smiles: at("Ethan smiles"),
  thanks: at("Oh, thanks"),
  didnt: at("You didn't have to do that"),
  didntEnd: endOf("You didn't have to do that"),
  five: at("Five minutes later"),
  bigger: at("much bigger favor"),
  pitches: at("pitches him a product"),
  buying: at("plan on buying"),
  suddenly: at("Suddenly, Ethan feels"),
  knot: at("uncomfortable knot"),
  saying: at("Saying no feels rude"),
  yes: at("So he says yes"),
  yesEnd: endOf("So he says yes"),
  y1971: at("nineteen seventy-one"),
  regan: at("Dennis Regan"),
  cornell: at("Cornell University"),
  tested: at("tested this exact reflex"),
  journal: at("Journal of Experimental Social Psychology"),
  participants: at("Participants were invited"),
  paintings: at("rate paintings"),
  joe: at("named Joe"),
  actor: at("actually an actor"),
  half: at("For half the subjects"),
  stepped: at("Joe stepped out"),
  returned: at("returned with two bottles"),
  handing: at("handing one to the subject"),
  saying2: at("and saying"),
  bought1: at("so I bought one for you"),
  quoteEnd: endOf("so I bought one for you, too"),
  cost: at("The Coke cost ten cents"),
  cents: at("ten cents", 149),
  // Part 2 opens in this lab (every change below happens after ACT1_END, so Part 1 pixels are unchanged)
  other: at("For the other half", 150),
  later: at("Later, Joe casually mentioned", 150),
  raffle: at("raffle tickets", 150),
  quarter: at("twenty-five cents each", 150),
  buyAny: at("wanted to buy any", 150),
  staggering: at("The result was staggering", 150),
  staggeringEnd: endOf("The result was staggering", 150),
};
export const ACT1_END = mid("ten cents", "For the other half", 149);
/** Part 2: the lab plays on until the dive into the raffle-ticket photo (act2 starts there). */
export const LAB_DIVE = { from: T1.staggeringEnd - 0.1, to: T1.staggeringEnd + 1.0 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows (each ~1.1–1.2 s, in a pause)
const D1 = { from: T1.problemEnd - 0.2, to: T1.problemEnd + 1.0 }; // through the EXIT door
const D2 = { from: T1.decentEnd + 0.05, to: T1.decentEnd + 1.05 }; // into the heart
const D3 = { from: T1.debtEnd - 0.1, to: T1.debtEnd + 0.95 }; // through the step-1 door
const D4 = { from: T1.yesEnd - 0.1, to: T1.yesEnd + 0.95 }; // into the Flow frame

// ================================================================== A · STORE
const STORE_KEYS: readonly CamKey[] = [
  [0, 1.0, 960, 540],
  [T1.spot + 0.4, 1.0, 960, 540],
  [D1.from, 1.25, STORE.door.x, 600], // the EXIT door CENTRED before the dive; nobody in front of it
];
const Store: React.FC<{ readonly now: number }> = ({ now }) => {
  const mood = now < T1.walked ? "happy" : now < T1.manipulate ? "worried" : "smug";
  return (
    <>
      <SafeShot now={now} keys={STORE_KEYS} worldW={STORE.w} shot="dl-store">
        <StoreBack />
        <FlowPic n={1} now={now} at={T1.decisions - 0.6} shape={{ kind: "rect", x: STORE.frame.x, y: STORE.frame.y, w: STORE.frame.w, h: STORE.frame.h, rx: 12 }} />
        <Cart x={STORE.cartX} box={ease(now, T1.bought + 0.3, T1.bought + 0.8)} />
        <Ethan x={STORE.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={mood} sweat={now > T1.guilty && now < T1.manipulate ? 1 : 0} crossedArms={now > T1.spot - 0.3} leftArm={now < T1.spot - 0.3 ? 30 : undefined} />
        <HostLive now={now} x={STORE.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T1.problem ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="MY DECISIONS. MINE." p={box(now, T1.decisions, T1.bought - 0.1)} size={44} />
        <Pill x={960} y={1000} t="I BOUGHT IT BECAUSE I WANTED IT" p={box(now, T1.bought, T1.favor - 0.1)} size={42} />
        <Pill x={960} y={1000} t="I SAID YES TO BE KIND" p={box(now, T1.favor, T1.walked - 0.1)} size={42} />
        <Pill x={960} y={1000} t="I FEEL GUILTY, SO IT WAS MY FAULT" p={box(now, T1.guilty, T1.manipulate - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="I'D SPOT A MANIPULATOR INSTANTLY" p={box(now, T1.manipulate + 0.3, T1.problem - 0.1)} size={42} />
        <Pill x={960} y={1000} t="HERE IS THE PROBLEM" p={box(now, T1.problem, D1.from - 0.45)} size={46} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== B · STAGE
const STAGE_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T1.rides, 1.0, 960, 540],
  [D2.from, 1.3, STAGE.heart.x, 740], // the heart centred before the dive
];
const R_SHAPE = { kind: "rect" as const, x: STAGE.frameR.x, y: STAGE.frameR.y, w: STAGE.frameR.w, h: STAGE.frameR.h, rx: 12 };
const Stage: React.FC<{ readonly now: number }> = ({ now }) => {
  const s3 = ease(now, T1.polite, T1.polite + 0.6);
  const struck = now > T1.watchEnd + 0.1;
  return (
    <>
      <SafeShot now={now} keys={STAGE_KEYS} worldW={1920} shot="dl-stage">
        <StageBack />
        {/* the hypnotist: STILL only (its Veo clip has a sparkle burst in the corner the cleaner blurred) */}
        <FlowPic n={2} now={now} at={T1.hypnotist - 0.2} clip={false} shape={{ kind: "rect", x: STAGE.frameL.x, y: STAGE.frameL.y, w: STAGE.frameL.w, h: STAGE.frameL.h, rx: 12 }} />
        {s3 < 0.99 && (
          <g opacity={1 - s3}>
            <FlowPic n={0} now={now} at={D1.to} clip={false} shape={R_SHAPE} fallback={<VillainArt />} />
          </g>
        )}
        {s3 > 0.01 && (
          <g opacity={s3}>
            <FlowPic n={3} now={now} at={T1.polite} shape={R_SHAPE} />
          </g>
        )}
        <PuppetHeart p={1} strings={ease(now, T1.instincts - 0.2, T1.instincts + 0.6)} pull={now > T1.instincts + 0.6 ? 0.5 + 0.5 * Math.sin((now - T1.instincts) * 5) : 0} />
        <HostLive now={now} x={STAGE.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={struck && now < T1.quiet + 0.5 ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={560} y={1000} t="A MOVIE VILLAIN?" p={box(now, T1.villain, T1.quiet - 0.1)} size={40} strike={struck} />
        <Pill x={1360} y={1000} t="A HYPNOTIST?" p={box(now, T1.hypnotist, T1.quiet - 0.1)} size={40} strike={struck} />
        <Pill x={760} y={1000} t="QUIET" p={box(now, T1.quiet, T1.natural - 0.1)} size={46} />
        <Pill x={1160} y={1000} t="POLITE" p={box(now, T1.polite, T1.natural - 0.1)} size={46} />
        <Pill x={960} y={1000} t="IT FEELS COMPLETELY NATURAL" p={box(now, T1.natural, T1.rides - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="IT RIDES ON YOUR DECENT INSTINCTS" p={box(now, T1.instincts, D2.from - 0.45)} size={42} />
      </Screen>
    </>
  );
};

// ================================================================== C · STAIRS (eight levels)
const MID = 2350; // the Flow s4 frame fully out of the held 'research' shot (at 1920 it was cut at the left edge)
const STAIRS_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T1.climb - 0.1, 1.0, 960, 540],
  [T1.climb + 1.6, 1.0, 2880, 540], // climb all eight
  [T1.starting - 0.1, 1.0, 2880, 540],
  [T1.starting + 1.0, 1.0, 960, 540], // back to Level One
  [T1.allWay, 1.0, 960, 540],
  [T1.eight + 0.9, 1.0, 2880, 540], // up to Level Eight
  [T1.every - 0.2, 1.0, 2880, 540],
  [T1.every + 0.8, 1.0, MID, 540], // the published research on every step
  [T1.watch - 0.4, 1.0, MID, 540],
  [T1.watch + 0.6, 1.0, 960, 540], // Ethan, the trap, the counter-move
  [T1.ground - 0.1, 1.0, 960, 540],
  [T1.level1, 1.25, 700, 500], // the open door + step 1; nothing tall left to crop
  [D3.from, 1.6, STAIRS.door.x, (STAIRS.door.top + stepTop(0)) / 2], // the step-1 door centred
];
// Ethan walks in through the step-1 door (gone before the dive: nobody in front of the gateway, no cropped head)
const ETHAN_GO = { t0: T1.ground + 0.1, t1: T1.ground + 1.5 };
const BOOK_C = ["#6aa8ff", "#ff6b6b", "#4fc3b0", "#ffb347", "#c39bef", "#7ed957", "#ff8fa3"] as const;
const QCLOUD = { x: stepX(7) + 210, y: 180, w: 300, h: 170 } as const;
const Stairs: React.FC<{ readonly now: number }> = ({ now }) => {
  const nums = (i: number) => (now < T1.climb ? 0 : pop(now, T1.climb + i * 0.2));
  const w = walk(now, ETHAN_GO.t0, ETHAN_GO.t1, STAIRS.ethanX, STAIRS.door.x);
  const ethanO = 1 - ease(now, ETHAN_GO.t1 - 0.35, ETHAN_GO.t1 + 0.1);
  const open = ease(now, ETHAN_GO.t0 + 0.5, ETHAN_GO.t0 + 0.9);
  const mood = now > T1.counter + 0.3 ? "happy" : now > T1.trap ? "worried" : "neutral";
  return (
    <>
      <SafeShot now={now} keys={STAIRS_KEYS} worldW={STAIRS.w} shot="dl-stairs">
        <StairsBack nums={nums} />
        <FlowPic n={4} now={now} at={D2.to - 0.1} shape={{ kind: "rect", x: STAIRS.frame.x, y: STAIRS.frame.y, w: STAIRS.frame.w, h: STAIRS.frame.h, rx: 12 }} />
        {[1, 2, 3, 4, 5, 6, 7].map((i) => (
          <Book key={i} x={stepX(i) + (i === 2 ? 120 : 330)} y={stepTop(i)} p={pop(now, T1.published + 0.1 + (i - 1) * 0.12)} c={BOOK_C[i - 1]} />
        ))}
        {open > 0.01 && (
          <L kind="props">
            <rect x={STAIRS_DOOR.x} y={STAIRS_DOOR.y} width={STAIRS_DOOR.w} height={STAIRS_DOOR.h} rx={6} fill="#3d2a4f" opacity={open} stroke="none" />
          </L>
        )}
        <BoxTrap x={STAIRS.trapX} y={stepTop(1)} p={pop(now, T1.trap - 0.1)} />
        {ethanO > 0.01 && <Ethan x={w.x} y={stepTop(0)} scale={CAST_S} facing={1} walkPhase={w.walkPhase} expression={mood} sweat={now > T1.trap && now < T1.counter + 0.3 ? 1 : 0} opacity={ethanO} />}
        <Shield x={STAIRS.door.x} y={270} p={box(now, T1.counter, T1.ground - 0.2)} />
        <HostLive now={now} x={STAIRS.hostX} y={stepTop(3)} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
        <Cloud x={QCLOUD.x} y={QCLOUD.y} w={QCLOUD.w} h={QCLOUD.h} p={box(now, T1.doubt - 0.1, T1.every - 0.3)}>
          <T x={QCLOUD.x} y={QCLOUD.y + 34} t="???" size={84} c={PAL.plum} />
        </Cloud>
        {[0, 1, 2].map((k) => (
          <Sparkle key={k} x={stepX(7) + [90, 330, 210][k]} y={stepTop(7) - [60, 40, 110][k]} r={22} p={box(now, T1.warfare + k * 0.15, T1.every - 0.3)} c={STEP_C[7]} />
        ))}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="20 MINUTES · 8 LEVELS" p={box(now, T1.twenty, T1.starting - 0.1)} size={44} />
        <Pill x={960} y={1000} t="LEVEL 1 · TINY EVERYDAY TRICKS" p={box(now, T1.starting + 0.4, T1.grocery - 0.1)} size={42} fill={STEP_C[0]} />
        <Pill x={960} y={1000} t="GROCERY STORES · OFFICES · BEFORE LUNCH" p={box(now, T1.grocery, T1.allWay - 0.1)} size={40} fill={STEP_C[0]} />
        <Pill x={960} y={1000} t="LEVEL 8 · PSYCHOLOGICAL WARFARE" p={box(now, T1.eight + 0.3, T1.doubt - 0.1)} size={42} fill={STEP_C[7]} c="#ffffff" />
        <Pill x={960} y={1000} t="DOUBTING YOUR OWN SANITY" p={box(now, T1.doubt, T1.every - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="EVERY LEVEL: REAL, PUBLISHED RESEARCH" p={box(now, T1.every + 0.3, T1.watch - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="ETHAN WALKS INTO THE TRAP" p={box(now, T1.watch + 0.3, T1.counter - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THEN: THE COUNTER-MOVE" p={box(now, T1.counter, T1.ground - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THE GROUND FLOOR" p={box(now, T1.ground + 0.3, T1.level1 - 0.1)} size={44} />
        <Pill x={960} y={1000} t="LEVEL 1 · THE INVISIBLE DEBT" p={box(now, T1.level1, D3.from - 0.45)} size={50} fill={STEP_C[0]} />
      </Screen>
    </>
  );
};

// ================================================================== D · STAND (Level 1 skit)
const STAND_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T1.yes - 0.2, 1.0, 960, 540],
  [D4.from, 1.3, STAND.frame.x, STAND.frame.y], // the frame as centred as the set allows (camera clamps at the top)
];
const ETHAN_IN = { t0: D3.to + 0.05, t1: D3.to + 1.5 };
const F_SHAPE = { kind: "rect" as const, x: STAND.frame.x, y: STAND.frame.y, w: STAND.frame.w, h: STAND.frame.h, rx: 12 };
const holdCup = (now: number) => now > T1.sample + 0.3 && now < T1.five;
const Stand: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, ETHAN_IN.t0, ETHAN_IN.t1, -160, STAND.ethanX);
  const promoP = Math.min(1.04, pop(now, T1.stranger - 0.15));
  const s6 = ease(now, T1.saying, T1.saying + 0.6);
  const mood = now < T1.smiles ? "neutral" : now < T1.five ? "happy" : now < T1.suddenly ? "neutral" : now < T1.yes ? "worried" : "grin";
  const knot = ease(now, T1.knot, T1.knot + 0.5) * (1 - ease(now, T1.yes, T1.yes + 0.3));
  // chest of a standing Toon at CAST_S: about 40 % down from the head top
  const chestY = FEET - HEAD_UP * CAST_S + 0.42 * HEAD_UP * CAST_S;
  return (
    <>
      <SafeShot now={now} keys={STAND_KEYS} worldW={1920} shot="dl-stand">
        <StandBack />
        <g opacity={1 - s6}>
          <FlowPic n={5} now={now} at={T1.sample - 0.2} shape={F_SHAPE} />
        </g>
        {s6 > 0.01 && (
          <g opacity={s6}>
            <FlowPic n={6} now={now} at={T1.saying} shape={F_SHAPE} />
          </g>
        )}
        {promoP > 0.01 && <Promoter x={STAND.promoX} y={FEET} scale={CAST_S * promoP} facing={-1} expression={now > T1.pitches ? "grin" : "happy"} leftArm={now > T1.sample - 0.2 && now < T1.smiles ? 60 : now > T1.pitches ? 38 : 10} />}
        <StandTable taken={now > T1.sample + 0.2} />
        <BigProduct p={pop(now, T1.pitches + 0.3)} />
        <Ethan
          x={w.x}
          y={FEET}
          scale={CAST_S}
          facing={1}
          walkPhase={w.walkPhase}
          expression={mood}
          sweat={now > T1.knot && now < T1.yes ? 2 : 0}
          hold={holdCup(now) ? <SampleCup x={0} y={17} s={1} /> : undefined}
          holdSpan={12}
        />
        {knot > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${STAND.ethanX} ${chestY}) scale(${knot})`} opacity={knot}>
              <path d="M -34 6 C -30 -30 24 -26 18 2 C 12 26 -26 20 -18 -4 C -10 -26 30 -14 30 10 C 30 26 6 30 -4 22" fill="none" stroke="#e0312b" strokeWidth={7} strokeLinecap="round" />
            </g>
          </L>
        )}
        <HostLive now={now} x={STAND.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T1.yes ? "worried" : "happy"} />
        <Speech x={470} y={128} lines={["Oh, thanks!", "You didn't have to do that."]} tx={STAND.ethanX + 30} ty={FEET - HEAD_UP * CAST_S - 28} p={box(now, T1.thanks - 0.2, T1.didntEnd + 0.4)} size={30} />
        <Speech x={470} y={105} lines={["…Yes."]} tx={STAND.ethanX + 20} ty={FEET - HEAD_UP * CAST_S - 45} p={box(now, T1.yes - 0.05, D4.from - 0.5)} size={38} /> {/* he says yes (bubble above his head: a stamp touched his shoulder in the push) */}
      </SafeShot>
      <Screen>
        <Pill x={420} y={1000} t="A STORE" p={box(now, T1.store + 0.2, T1.before - 0.1)} size={40} />
        <Pill x={960} y={1000} t="A CAR DEALERSHIP" p={box(now, T1.car, T1.before - 0.1)} size={40} />
        <Pill x={1500} y={1000} t="A NETWORKING EVENT" p={box(now, T1.network, T1.before - 0.1)} size={40} />
        <Pill x={960} y={1000} t="BEFORE HE ASKS FOR ANYTHING…" p={box(now, T1.before, T1.sample - 0.1)} size={42} />
        <Pill x={420} y={1000} t="A FREE SAMPLE" p={box(now, T1.sample, T1.smiles - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="A COFFEE" p={box(now, T1.coffee, T1.smiles - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={1500} y={1000} t="A SMALL FAVOR" p={box(now, T1.small, T1.smiles - 0.1)} size={40} fill="#d8f5e6" />
        <DayChip t="+5 MINUTES" p={box(now, T1.five, T1.suddenly - 0.1)} />
        <Pill x={960} y={1000} t="A MUCH BIGGER FAVOR" p={box(now, T1.bigger, T1.pitches - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="A PRODUCT HE NEVER PLANNED TO BUY" p={box(now, T1.pitches, T1.suddenly - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="A KNOT IN HIS CHEST" p={box(now, T1.knot, T1.saying - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="SAYING NO FEELS RUDE" p={box(now, T1.saying, T1.yes - 0.05)} size={42} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== E · LAB 1971
export const LAB_KEYS: readonly CamKey[] = [
  [D4.to, 1.0, 960, 540],
  [T1.participants - 0.2, 1.0, 960, 540],
  [T1.participants + 1.3, 1.0, 2740, 540], // pan to the rating room
  [T1.staggering - 0.2, 1.0, 2740, 540],
  [LAB_DIVE.from, 1.3, LAB71.frameB.x, 400], // Part 2: frame B (the raffle tickets) centred before the dive
];
const B_SHAPE = { kind: "rect" as const, x: LAB71.frameB.x, y: LAB71.frameB.y, w: LAB71.frameB.w, h: LAB71.frameB.h, rx: 12 };
const REGAN_TAG = { x: LAB71.reganX + 270, y: 300 }; // BESIDE his head (head top ≈ 235), clear of the 1971 badge and the frame
const JOE_TAG = { x: LAB71.joeX, y: 150 }; // ABOVE his hair
export const Lab: React.FC<{ readonly now: number }> = ({ now }) => {
  const joeIn = pop(now, T1.joe - 0.2);
  const joeOut = ease(now, T1.stepped + 0.2, T1.stepped + 0.7) * (1 - ease(now, T1.returned - 0.1, T1.returned + 0.3));
  const joeO = Math.min(1, joeIn) * (1 - joeOut);
  const joeHolds = now > T1.returned - 0.1 && now < T1.other + 0.3;
  const subjHolds = now > T1.handing + 0.4 && now < T1.other + 0.3;
  const joeTickets = now > T1.later + 0.5;
  const s9 = ease(now, T1.raffle, T1.raffle + 0.6);
  const hostO = 1 - ease(now, T1.participants - 0.3, T1.participants + 0.2);
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB71.w} shot="dl-lab71">
        <Lab71Back />
        <FlowPic n={7} now={now} at={T1.cornell} shape={{ kind: "rect", x: LAB71.frameA.x, y: LAB71.frameA.y, w: LAB71.frameA.w, h: LAB71.frameA.h, rx: 12 }} />
        <Regan x={LAB71.reganX} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T1.regan - 0.2))} facing={1} expression="neutral" rightArm={40} />
        {now > T1.regan && now < T1.participants && <NameTag x={REGAN_TAG.x} y={REGAN_TAG.y} name="DENNIS REGAN" sub="CORNELL · 1971" />}
        {hostO > 0.01 && <HostLive now={now} x={LAB71.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
        {/* the rating room */}
        <Subject x={LAB71.subjX} y={FEET} scale={CAST_S} facing={1} expression={subjHolds ? "happy" : "neutral"} hold={subjHolds ? <ColaBottle s={1} /> : undefined} holdSpan={14} />
        {joeO > 0.01 && (
          <Joe x={LAB71.joeX} y={FEET} scale={CAST_S} facing={-1} blinkOffset={47} expression="happy" opacity={joeO} hold={joeHolds ? <ColaBottle s={1} /> : joeTickets ? <Tickets /> : undefined} holdSpan={joeTickets ? 22 : 14} />
        )}
        {now > T1.joe && now < T1.half && (
          <g opacity={Math.min(1, pop(now, T1.joe))}>
            <NameTag x={JOE_TAG.x} y={JOE_TAG.y} name="JOE" sub={now < T1.actor ? "A 'PARTICIPANT'" : "ACTUALLY AN ACTOR"} c={now < T1.actor ? undefined : PAL.coral} />
          </g>
        )}
        <g opacity={1 - s9}>
          <FlowPic n={8} now={now} at={T1.returned} p={pop(now, T1.returned - 0.3)} shape={B_SHAPE} />
        </g>
        {s9 > 0.01 && (
          <g opacity={s9}>
            <FlowPic n={9} now={now} at={T1.raffle} shape={B_SHAPE} />
          </g>
        )}
        <Speech x={LAB71.joeX - 120} y={132} lines={["So I bought one for you, too!"]} tx={LAB71.joeX - 30} ty={FEET - HEAD_UP * CAST_S - 30} p={box(now, T1.bought1 - 0.1, T1.quoteEnd + 0.5)} size={30} />
        <PriceTag x={LAB71.subjX + 40} y={118} t="10¢" p={box(now, T1.cents, T1.other)} />
        <PriceTag x={LAB71.joeX + 40} y={118} t="25¢" p={box(now, T1.quarter, LAB_DIVE.from - 0.5)} />
      </SafeShot>
      <Screen>
        <EraBadge text="1971" pop={box(now, T1.y1971 - 0.1, T1.participants)} />
        <Pill x={960} y={1000} t="CORNELL UNIVERSITY" p={box(now, T1.cornell, T1.tested - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A REAL TEST OF THIS EXACT REFLEX" p={box(now, T1.tested, T1.journal - 0.1)} size={40} fill="#fff2a8" />
        <Pill x={960} y={1000} t="JOURNAL OF EXPERIMENTAL SOCIAL PSYCHOLOGY" p={box(now, T1.journal, T1.participants - 0.1)} size={36} />
        <Pill x={960} y={1000} t="THE TASK: RATE THE PAINTINGS" p={box(now, T1.paintings, T1.actor - 0.1)} size={42} />
        <Pill x={960} y={1000} t="JOE WORKS FOR THE RESEARCHER" p={box(now, T1.actor, T1.half - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="HALF THE SUBJECTS:" p={box(now, T1.half, T1.returned - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A FREE BOTTLE OF COKE" p={box(now, T1.returned, T1.bought1 - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="COST: TEN CENTS" p={box(now, T1.cost, T1.other - 0.05)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="THE OTHER HALF: NOTHING" p={box(now, T1.other + 0.1, T1.later - 0.1)} size={42} />
        <Pill x={960} y={1000} t="RAFFLE TICKETS · 25¢ EACH" p={box(now, T1.raffle, T1.buyAny - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="WANT TO BUY ANY?" p={box(now, T1.buyAny, T1.staggering - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE RESULT WAS STAGGERING" p={box(now, T1.staggering, LAB_DIVE.from - 0.45)} size={44} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const doorPortal = gateRect(STORE_KEYS, D1.from, STORE.w, STORE_DOOR.x, STORE_DOOR.y, STORE_DOOR.w, STORE_DOOR.h, 6);
const heartPortal = gateCircle(STAGE_KEYS, D2.from, 1920, STAGE.heart.x, STAGE.heart.y, STAGE.heart.r + 30);
const stepPortal = gateRect(STAIRS_KEYS, D3.from, STAIRS.w, STAIRS_DOOR.x, STAIRS_DOOR.y, STAIRS_DOOR.w, STAIRS_DOOR.h, 6);
const framePortal = gateRect(STAND_KEYS, D4.from, 1920, STAND.frame.x - STAND.frame.w / 2, STAND.frame.y - STAND.frame.h / 2, STAND.frame.w, STAND.frame.h, 12);

export const ACT1_SCENES = [
  mkScene("dl-store", 0, D1.from, Store),
  crossScene("dl-dive-exit", D1.from, D1.to, { outer: Store, inner: Stage, portal: doorPortal, openAt: 0.6, flash: null }), // tall door: slow opening, no flash
  mkScene("dl-stage", D1.to, D2.from, Stage),
  crossScene("dl-dive-heart", D2.from, D2.to, { outer: Stage, inner: Stairs, portal: heartPortal }),
  mkScene("dl-stairs", D2.to, D3.from, Stairs),
  crossScene("dl-dive-step1", D3.from, D3.to, { outer: Stairs, inner: Stand, portal: stepPortal, openAt: 0.6, flash: null }),
  mkScene("dl-stand", D3.to, D4.from, Stand),
  crossScene("dl-dive-frame", D4.from, D4.to, { outer: Stand, inner: Lab, portal: framePortal }),
  mkScene("dl-lab71", D4.to, LAB_DIVE.from, Lab), // runs on into Part 2 (a scene that spans a part edge plays in both)
];

export const ACT1_SFX: SfxCue[] = [
  cue(T1.decisions, "pop"),
  cue(T1.bought + 0.75, "pop-small"),
  cue(T1.favor, "pop"),
  cue(T1.guilty, "pop-small"),
  cue(T1.manipulate + 0.3, "pop"),
  cue(T1.problem, "ding", 0.55),
  cue(D1.from + 0.05, "whoosh"),
  cue(T1.villain, "pop"),
  cue(T1.hypnotist, "pop"),
  cue(T1.watchEnd + 0.1, "swipe"),
  cue(T1.quiet, "click"),
  cue(T1.polite, "pop-small"),
  cue(T1.natural, "pop"),
  cue(T1.rides, "pop"),
  cue(T1.instincts - 0.2, "squeak", 0.4),
  cue(D2.from + 0.05, "whoosh-soft"),
  cue(T1.twenty, "pop"),
  cue(T1.climb, "swipe"),
  cue(T1.climb + 0.1, "pop-small"),
  cue(T1.climb + 0.7, "pop-small"),
  cue(T1.climb + 1.3, "pop-small"),
  cue(T1.starting + 0.1, "whoosh-soft"),
  cue(T1.grocery, "click"),
  cue(T1.eight, "whoosh-soft"),
  cue(T1.warfare, "sparkle-twinkle", 0.5),
  cue(T1.doubt - 0.1, "pop"),
  cue(T1.every - 0.1, "swipe"),
  cue(T1.published + 0.1, "click"),
  cue(T1.published + 0.5, "click"),
  cue(T1.watch, "swipe"),
  cue(T1.trap - 0.1, "boing", 0.5),
  cue(T1.counter, "ding", 0.55),
  cue(T1.ground, "pop-small"),
  cue(T1.level1, "pop"),
  cue(D3.from + 0.05, "whoosh"),
  cue(ETHAN_IN.t0, "footsteps", 0.5),
  cue(T1.car, "pop-small"),
  cue(T1.network, "pop-small"),
  cue(T1.stranger - 0.15, "sparkle-twinkle", 0.5),
  cue(T1.sample, "pop"),
  cue(T1.coffee, "pop-small"),
  cue(T1.small, "pop-small"),
  cue(T1.thanks - 0.2, "pop"),
  cue(T1.five, "clock-tick", 0.6),
  cue(T1.pitches + 0.3, "pop"),
  cue(T1.knot, "heartbeat", 0.4),
  cue(T1.saying, "pop-small"),
  cue(T1.yes, "pop"),
  cue(D4.from + 0.05, "whoosh"),
  cue(T1.y1971 - 0.1, "pop"),
  cue(T1.regan - 0.2, "pop-small"),
  cue(T1.cornell, "camera-shutter", 0.55),
  cue(T1.journal, "click"),
  cue(T1.participants + 0.1, "whoosh-soft"),
  cue(T1.paintings, "pop-small"),
  cue(T1.joe - 0.2, "pop"),
  cue(T1.actor, "ding", 0.55),
  cue(T1.stepped + 0.2, "footsteps", 0.45),
  cue(T1.returned, "camera-shutter", 0.55),
  cue(T1.handing + 0.4, "clink", 0.55),
  cue(T1.bought1 - 0.1, "pop"),
  cue(T1.cents, "ding", 0.55),
  cue(T1.other + 0.1, "swipe"),
  cue(T1.later + 0.5, "pop-small"),
  cue(T1.raffle, "camera-shutter", 0.55),
  cue(T1.quarter, "pop"),
  cue(T1.buyAny, "pop-small"),
  cue(T1.staggering, "ding", 0.55),
  cue(LAB_DIVE.from + 0.05, "whoosh"),
];
