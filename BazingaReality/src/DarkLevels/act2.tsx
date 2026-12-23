// Story 17.3 · ACT 2 = PART 2 ("For the other half of the subjects…" → "…had silently hijacked their judgment.")
// Claude, 2026-12-22. The part opens in act1's 1971 lab (other half: nothing; raffle tickets 25¢; "staggering"), then:
//  A  dive into the raffle-ticket photo → RESULTS: tickets bought (Coke 2× vs nothing), liking barely mattered, more than
//     the soda was worth, THE RECIPROCITY TRAP → dive into the wall clock ("one of the oldest rules") →
//  B  CAVE: a campfire, meat shared today / tomorrow, the freeloader; Flow s10 (+ clip) → dive into the fire →
//  C  COUNTER: the balance (a small gift vs a huge ask), the string between them cut (separate the gift from the ask),
//     the price tag, a sales tactic, zero debt; LEVEL 2 door, centred → dive →
//  D  SHOP: Ethan with a laptop, the listing ($400 struck, $190 red), his pink brain "WHOA! SAVING $210!" struck;
//     Flow s11 → s12 → dive into the listing →
//  E  LAB 1974: Tversky (plain figure: no confirmed free photo) + Kahneman's real photo, Flow s13 (+ clip), SCIENCE,
//     THE ANCHORING EFFECT → pan to the rigged wheel (10 / 65), the UN question + Flow s14, 25 % vs 45 %, the hijack.
//     (Part 3 continues here: "Manipulators use anchoring everywhere…")
import React from "react";
import { ARCHIVE } from "./archive";
import { LAB_DIVE, LAB_KEYS, Lab } from "./act1";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Framed, Pill, Screen } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, LAB71, STEP_C, Shield } from "./lib/sets1";
import {
  Balance,
  CAVE,
  CTR,
  CTR_DOOR,
  Campfire,
  CaveBack,
  CounterBack,
  Gift,
  LAB74,
  Lab74Back,
  Laptop,
  Listing,
  Meat,
  RES,
  ResultsBack,
  RiggedWheel,
  SHOP,
  SHOP_CARD,
  Sack,
  ShopBack,
  TicketBar,
  WallClock,
  wheelAt,
} from "./lib/sets2";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { EraBadge } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 150; // every lookup anchored after the Part 1 cut
export const T2 = {
  received: at("The people who received", A),
  twice: at("twice as many raffle tickets", A),
  nothing: at("people who got nothing", A),
  mattered: at("barely mattered", A),
  spent: at("They spent far more money", A),
  owing: at("discomfort of owing him", A),
  call: at("Psychologists call this", A),
  trap: at("Reciprocity Trap", A),
  oldest: at("oldest rules", A),
  history: at("For most of our history", A),
  today: at("shared meat with you today", A),
  tomorrow: at("shared with them tomorrow", A),
  freeload: at("people who never paid back", A),
  freeloaders: at("freeloaders", A),
  hijack: at("Manipulators hijack", A),
  small: at("something small you never asked for", A),
  huge: at("collect something huge", A),
  counter: at("The counter-move for Level One", A),
  separate: at("separate the gift from the ask", A),
  attaches: at("attaches a price tag", A),
  neverGift: at("it was never a gift", A),
  tactic: at("sales tactic", A),
  zero: at("You owe zero debt", A),
  level2: at("Now let us climb to Level Two", A),
  anchorEnd: endOf("The Rigged Anchor", A),
  shopping: at("Ethan is shopping online", A),
  clicks: at("He clicks on a listing", A),
  original: at("The original price", A),
  p400: at("four hundred dollars", A),
  nextTo: at("Next to it", A),
  p190: at("one hundred and ninety dollars", A),
  pink: at("Ethan's pink brain", A),
  whoa: at("Whoa", A),
  free: at("practically free money", A),
  didNot: at("Ethan did not just save", A),
  justSpent: at("He just spent", A),
  neverWorth: at("never worth four hundred", A),
  y1974: at("nineteen seventy-four", A),
  tversky: at("Amos Tversky", A),
  kahneman: at("Daniel Kahneman", A),
  science: at("landmark study in Science", A),
  effect: at("Anchoring Effect", A),
  brought: at("They brought participants", A),
  rigged: at("rigged wheel of fortune", A),
  ten: at("10 or 65", A),
  sixtyfive: endOf("10 or 65", A) - 0.35,
  after: at("After spinning the wheel", A),
  what: at("What percentage of the nations", A),
  even: at("Even though the wheel", A),
  spun10: at("who spun 10", A),
  g25: at("twenty-five percent", 280),
  spun65: at("who spun 65", A),
  g45: at("forty-five percent", A),
  meaningless: at("A completely meaningless number", A),
  // Part 3 opens in this lab
  everywhere: at("Manipulators use anchoring", 300),
  someone: at("If someone wants you", 300),
};
export const ACT2_END = mid("hijacked their judgment", "Manipulators use anchoring", 290);
/** Part 3's first travel: into the globe frame (Flow s14) → the office, on "If someone wants you…". */
export const LAB74_OUT = { from: T2.someone - 0.45, to: T2.someone + 0.55 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D2 = { from: T2.oldest - 0.25, to: T2.oldest + 0.95 }; // into the wall clock
const D3 = { from: T2.hijack - 0.55, to: T2.hijack + 0.55 }; // into the fire
const D4 = { from: T2.anchorEnd - 0.1, to: T2.anchorEnd + 1.0 }; // through the LEVEL 2 door
const D5 = { from: T2.y1974 - 0.55, to: T2.y1974 + 0.55 }; // into the listing

// ================================================================== A · RESULTS
const RES_KEYS: readonly CamKey[] = [
  [LAB_DIVE.to, 1.0, 960, 540],
  [D2.from - 0.8, 1.0, 960, 540],
  [D2.from, 1.4, RES.clock.x, 306], // the clock centred (as far as the set allows) before the dive
];
const Results: React.FC<{ readonly now: number }> = ({ now }) => {
  const trapOn = now > T2.trap - 0.1;
  return (
    <>
      <SafeShot now={now} keys={RES_KEYS} worldW={RES.w} shot="dl-results">
        <ResultsBack />
        <WallClock spin={now * 0.6} />
        <L kind="overlay">
          <T x={RES.board.x} y={RES.board.y - RES.board.h / 2 + 70} t={trapOn ? "THE RECIPROCITY TRAP" : "RAFFLE TICKETS BOUGHT"} size={trapOn ? 58 : 48} c={trapOn ? PAL.coral : PAL.navy} />
        </L>
        <TicketBar x={RES.board.x + 220} n={4} k={ease(now, T2.nothing, T2.nothing + 0.8)} c="#9aa3b5" />
        <TicketBar x={RES.board.x - 220} n={8} k={ease(now, T2.twice, T2.twice + 1.2)} c="#e0414f" />
        <L kind="overlay">
          <g opacity={ease(now, T2.received, T2.received + 0.4)}>
            <T x={RES.board.x - 220} y={RES.board.y + 270} t="GOT A FREE COKE" size={34} c={PAL.navy} />
          </g>
          <g opacity={ease(now, T2.nothing, T2.nothing + 0.4)}>
            <T x={RES.board.x + 220} y={RES.board.y + 270} t="GOT NOTHING" size={34} c={PAL.navy} />
          </g>
          <g opacity={ease(now, T2.twice + 1.2, T2.twice + 1.6)}>
            <T x={RES.board.x} y={RES.board.y - 40} t="2×" size={110} c="#e0414f" />
          </g>
        </L>
        <HostLive now={now} x={RES.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.trap ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="TWICE AS MANY TICKETS" p={box(now, T2.twice + 0.6, T2.mattered - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="LIKED JOE OR NOT: IT BARELY MATTERED" p={box(now, T2.mattered, T2.spent - 0.1)} size={40} />
        <Pill x={960} y={1000} t="MORE MONEY THAN THE SODA WAS WORTH" p={box(now, T2.spent, T2.owing - 0.1)} size={40} />
        <Pill x={960} y={1000} t="JUST TO STOP OWING HIM" p={box(now, T2.owing, T2.call - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="ONE OF THE OLDEST RULES OF HUMAN LIFE" p={box(now, T2.oldest - 1.4, D2.from - 0.45)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== B · CAVE
const CAVE_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [D3.from - 0.8, 1.0, 960, 540],
  [D3.from, 1.4, CAVE.fire.x, 774],
];
const Cave: React.FC<{ readonly now: number }> = ({ now }) => {
  const toB = T2.today + 1.0;
  const toA = T2.tomorrow + 1.0;
  const aHolds = now < toB || now > toA;
  const cO = Math.min(1, pop(now, T2.freeload - 0.2));
  return (
    <>
      <SafeShot now={now} keys={CAVE_KEYS} worldW={1920} shot="dl-cave">
        <CaveBack />
        <FlowPic n={10} now={now} at={T2.history} shape={{ kind: "rect", x: CAVE.frame.x, y: CAVE.frame.y, w: CAVE.frame.w, h: CAVE.frame.h, rx: 12 }} />
        <Toon x={CAVE.aX} y={FEET} scale={CAST_S} facing={1} body="hide" color="#b5835a" trousers="#6b4b35" hair="messy" hairColor="#4a3326" beard beardStyle="full" expression="happy" hold={aHolds ? <Meat /> : undefined} holdSpan={16} />
        <Toon x={CAVE.bX} y={FEET} scale={CAST_S} facing={-1} body="hide" color="#c9a36a" trousers="#5b4636" hair="curly" hairColor="#2f241c" headShape="wide" expression="happy" hold={!aHolds ? <Meat /> : undefined} holdSpan={16} blinkOffset={31} />
        {cO > 0.01 && <Toon x={CAVE.cX} y={FEET} scale={CAST_S} facing={-1} body="hide" color="#9aa3b5" trousers="#4a4e69" hair="bald" hairColor="#2f241c" headShape="square" expression="smug" crossedArms opacity={cO} blinkOffset={63} />}
        {now > T2.freeloaders && now < D3.from - 0.5 && <NameTag x={CAVE.cX} y={150} name="FREELOADER?" c={PAL.coral} />}
        <Campfire now={now} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="FOR MOST OF HUMAN HISTORY" p={box(now, T2.history, T2.today - 0.1)} size={42} />
        <Pill x={960} y={1000} t="TODAY: THEY SHARE WITH YOU" p={box(now, T2.today, T2.tomorrow - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="TOMORROW: YOU SHARE WITH THEM" p={box(now, T2.tomorrow, T2.freeload - 0.1)} size={42} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="NEVER PAY BACK = FREELOADER" p={box(now, T2.freeload, D3.from - 0.45)} size={42} fill="#ffd9d2" />
      </Screen>
    </>
  );
};

// ================================================================== C · COUNTER (the balance)
const CTR_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T2.level2 - 0.1, 1.0, 960, 540],
  [D4.from, 1.25, CTR.door.x, 600], // the LEVEL 2 door centred; nobody in front of it
];
const PriceFlag: React.FC = () => (
  <g transform="translate(40 -70) rotate(16)" stroke={PAL.ink} strokeWidth={2.4} strokeLinejoin="round">
    <path d="M 0 0 L 22 -16 L 96 -16 L 96 16 L 22 16 Z" fill="#fff2a8" />
    <circle cx={20} cy={0} r={5} fill="#ffffff" />
    <T x={60} y={12} t="$$$" size={26} c={PAL.coral} />
  </g>
);
const Counter: React.FC<{ readonly now: number }> = ({ now }) => {
  const giftP = pop(now, T2.small);
  const sackP = pop(now, T2.huge);
  const tilt = -6 * ease(now, T2.small, T2.small + 0.6) + 26 * ease(now, T2.huge, T2.huge + 0.8);
  const link = ease(now, T2.counter, T2.counter + 0.5) * (1 - ease(now, T2.zero, T2.zero + 0.4));
  const cut = ease(now, T2.separate + 0.4, T2.separate + 0.9);
  const tag = now > T2.attaches + 0.2;
  const mood = now < T2.counter ? "worried" : now < T2.zero ? "happy" : "smug";
  return (
    <>
      <SafeShot now={now} keys={CTR_KEYS} worldW={CTR.w} shot="dl-counter">
        <CounterBack />
        <Balance
          tilt={tilt}
          link={link}
          cut={cut}
          left={giftP > 0.01 ? <g transform={`scale(${Math.min(1.06, giftP)})`}><Gift s={1.2} />{tag && <PriceFlag />}</g> : undefined}
          right={sackP > 0.01 ? <g transform={`scale(${Math.min(1.06, sackP)})`}><Sack /></g> : undefined}
        />
        <Ethan x={CTR.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={mood} crossedArms={now > T2.zero} sweat={now > T2.huge && now < T2.counter ? 1 : 0} />
        <Shield x={CTR.ethanX + 230} y={330} p={box(now, T2.counter + 0.2, T2.level2 - 0.3)} />
        <HostLive now={now} x={CTR.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="A SMALL GIFT YOU NEVER ASKED FOR…" p={box(now, T2.small, T2.huge - 0.1)} size={40} />
        <Pill x={960} y={1000} t="…FOR A HUGE THING YOU NEVER WANTED TO GIVE" p={box(now, T2.huge, T2.counter - 0.1)} size={38} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="COUNTER-MOVE: SEPARATE THE GIFT FROM THE ASK" p={box(now, T2.counter, T2.attaches - 0.1)} size={38} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="A FAVOR WITH A PRICE TAG…" p={box(now, T2.attaches, T2.neverGift - 0.1)} size={42} />
        <Pill x={960} y={1000} t="…WAS NEVER A GIFT. IT WAS A SALES TACTIC." p={box(now, T2.neverGift, T2.zero - 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={1000} t="YOU OWE ZERO DEBT TO A TRAP" p={box(now, T2.zero, T2.level2 - 0.1)} size={44} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="LEVEL 2 · THE RIGGED ANCHOR" p={box(now, T2.level2, D4.from - 0.45)} size={50} fill={STEP_C[1]} />
      </Screen>
    </>
  );
};

// ================================================================== D · SHOP (the listing)
const SHOP_KEYS: readonly CamKey[] = [
  [D4.to, 1.0, 960, 540],
  [D5.from - 0.7, 1.0, 960, 540],
  [D5.from, 1.3, SHOP.card.x, SHOP.card.y],
];
const THINK = { x: 1060, y: 140, w: 560, h: 150 } as const; // above the listing, ≥ 60 px under the top edge
const F_SHAPE = { kind: "rect" as const, x: SHOP.frame.x, y: SHOP.frame.y, w: SHOP.frame.w, h: SHOP.frame.h, rx: 12 };
const Shop: React.FC<{ readonly now: number }> = ({ now }) => {
  const s12 = ease(now, T2.justSpent, T2.justSpent + 0.6);
  const cloudP = box(now, T2.pink, D5.from - 0.5);
  const struck = ease(now, T2.didNot, T2.didNot + 0.4);
  const mood = now < T2.pink ? "neutral" : now < T2.didNot ? "grin" : "worried";
  return (
    <>
      <SafeShot now={now} keys={SHOP_KEYS} worldW={1920} shot="dl-shop">
        <ShopBack />
        <g opacity={1 - s12}>
          <FlowPic n={11} now={now} at={D4.to} shape={F_SHAPE} />
        </g>
        {s12 > 0.01 && (
          <g opacity={s12}>
            <FlowPic n={12} now={now} at={T2.justSpent} shape={F_SHAPE} />
          </g>
        )}
        <Listing p={1} old={ease(now, T2.original, T2.original + 0.4)} strike={ease(now, T2.p400, T2.p400 + 0.4)} sale={pop(now, T2.p190)} q={now > T2.neverWorth + 0.3 ? 1 : 0} />
        <Ethan x={SHOP.ethanX} y={FEET} scale={CAST_S} facing={1} expression={mood} hold={<Laptop />} holdSpan={40} />
        <Cloud x={THINK.x} y={THINK.y} w={THINK.w} h={THINK.h} p={cloudP} from={{ x: SHOP.ethanX + 120, y: 250 }}>
          <Brain x={THINK.x - 200} y={THINK.y + 58} scale={0.42} mood="happy" />
          <T x={THINK.x + 50} y={THINK.y + 14} t="WHOA! SAVING $210!" size={36} c={PAL.navy} />
          {struck > 0.01 && <path d={`M ${THINK.x - 120} ${THINK.y + 4} L ${THINK.x - 120 + 340 * struck} ${THINK.y - 8}`} stroke="#e0312b" strokeWidth={8} strokeLinecap="round" />}
        </Cloud>
        <HostLive now={now} x={SHOP.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T2.didNot ? "surprised" : "happy"} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="SHOPPING ONLINE FOR A JACKET" p={box(now, T2.shopping, T2.original - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ORIGINAL PRICE: CROSSED OUT" p={box(now, T2.original, T2.nextTo - 0.1)} size={42} />
        <Pill x={960} y={1000} t="SALE PRICE, IN BRIGHT RED" p={box(now, T2.nextTo, T2.pink - 0.1)} size={42} fill="#ffd9d2" c="#e0312b" />
        <Pill x={960} y={1000} t="PRACTICALLY FREE MONEY!" p={box(now, T2.free, T2.didNot - 0.1)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="HE DIDN'T SAVE $210" p={box(now, T2.didNot, T2.justSpent - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="HE SPENT $190 — IT WAS NEVER WORTH $400" p={box(now, T2.justSpent, D5.from - 0.45)} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== E · LAB 1974 (anchoring)
const LAB74_KEYS: readonly CamKey[] = [
  [D5.to, 1.0, 960, 540],
  [T2.brought - 0.2, 1.0, 960, 540],
  [T2.brought + 1.3, 1.0, 2700, 540],
  // Part 3 (after the cut; Part 2 frames unchanged): hold, then centre the globe frame (Flow s14) for the dive into the office
  [T2.everywhere + 3.9, 1.0, 2700, 540],
  [LAB74_OUT.from, 1.35, LAB74.globe.x, LAB74.globe.y],
];
const TV_TAG = { x: LAB74.tverskyX + 250, y: 300 }; // beside his head
/** Wheel angle over time: four eased spins (land on 10, on 65, back to 10, to 65) on their words. */
const SPINS: readonly (readonly [number, number, number])[] = [
  [T2.rigged, T2.ten - 0.05, wheelAt(0, 3)],
  [T2.ten + 0.15, T2.sixtyfive, wheelAt(1, 4)],
  [T2.spun10 - 0.6, T2.spun10 + 0.4, wheelAt(0, 5)],
  [T2.spun65 - 0.6, T2.spun65 + 0.4, wheelAt(1, 6)],
];
const wheelRot = (now: number) => {
  let r = 0;
  for (const [a, b, to] of SPINS) {
    if (now <= a) return r;
    if (now < b) return r + (to - r) * ease(now, a, b);
    r = to;
  }
  return r;
};
const CardText: React.FC<{ readonly now: number }> = ({ now }) => {
  const { x, y, w, h } = LAB74.card;
  const q = box(now, T2.what - 0.1, T2.even - 0.2);
  const r1 = pop(now, T2.g25 - 0.1);
  const r2 = pop(now, T2.g45 - 0.1);
  const showCard = Math.max(q, Math.min(1, r1));
  if (showCard <= 0.01) return null;
  return (
    <L kind="overlay">
      <g opacity={Math.min(1, showCard * 1.5)}>
        <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={18} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
        {q > 0.01 && (
          <g opacity={q}>
            <T x={x} y={y - 20} t="WHAT % OF UN NATIONS" size={44} c={PAL.navy} />
            <T x={x} y={y + 44} t="ARE IN AFRICA?" size={44} c={PAL.navy} />
          </g>
        )}
        {r1 > 0.01 && (
          <g opacity={Math.min(1, r1)}>
            <T x={x} y={y - 30} t="10 → TYPICAL GUESS 25%" size={42} c="#e0312b" />
          </g>
        )}
        {r2 > 0.01 && (
          <g opacity={Math.min(1, r2)}>
            <T x={x} y={y + 50} t="65 → TYPICAL GUESS 45%" size={42} c="#2563eb" />
          </g>
        )}
      </g>
    </L>
  );
};
export const Lab74: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = 1 - ease(now, T2.brought - 0.3, T2.brought + 0.2);
  const arrow = ease(now, T2.meaningless, T2.meaningless + 0.8);
  return (
    <>
      <SafeShot now={now} keys={LAB74_KEYS} worldW={LAB74.w} shot="dl-lab74">
        <Lab74Back />
        <FlowPic n={13} now={now} at={T2.science} shape={{ kind: "rect", x: LAB74.frame.x, y: LAB74.frame.y, w: LAB74.frame.w, h: LAB74.frame.h, rx: 12 }} />
        <Toon x={LAB74.tverskyX} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T2.tversky - 0.2))} facing={1} body="shirt" color="#7ed3c3" trousers="#4a4e69" hair="curly" hairColor="#3b2a1e" headShape="oval" expression="neutral" rightArm={40} />
        {now > T2.tversky && now < T2.brought && <NameTag x={TV_TAG.x} y={TV_TAG.y} name="AMOS TVERSKY" sub="PSYCHOLOGIST" />}
        <Framed item={ARCHIVE.kahneman} x={LAB74.photo.x} y={LAB74.photo.y} w={LAB74.photo.w} h={LAB74.photo.h} p={pop(now, T2.kahneman - 0.2)} t={(now - T2.kahneman) / 8} label="DANIEL KAHNEMAN (REAL)" />
        {hostO > 0.01 && <HostLive now={now} x={LAB74.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={hostO} />}
        {/* the wheel station */}
        <RiggedWheel rot={wheelRot(now)} />
        <FlowPic n={14} now={now} at={T2.what} shape={{ kind: "rect", x: LAB74.globe.x, y: LAB74.globe.y, w: LAB74.globe.w, h: LAB74.globe.h, rx: 12 }} />
        <CardText now={now} />
        {arrow > 0.01 && (
          <L kind="overlay">
            <path d={`M ${LAB74.wheel.x + 250} ${LAB74.wheel.y - 120} Q ${LAB74.wheel.x + 380} ${LAB74.card.y + 40} ${LAB74.wheel.x + 250 + 220 * arrow} ${LAB74.card.y + 20}`} fill="none" stroke="#e0312b" strokeWidth={8} strokeDasharray="16 10" strokeLinecap="round" />
          </L>
        )}
      </SafeShot>
      <Screen>
        <EraBadge text="1974" pop={box(now, T2.y1974 - 0.1, T2.brought)} />
        <Pill x={960} y={1000} t="PUBLISHED IN SCIENCE" p={box(now, T2.science, T2.effect - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THE ANCHORING EFFECT" p={box(now, T2.effect, T2.brought + 0.4)} size={50} fill={STEP_C[1]} />
        <Pill x={960} y={1000} t="A RIGGED WHEEL: ONLY 10 OR 65" p={box(now, T2.rigged, T2.after - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1000} t="A COMPLETELY UNRELATED QUESTION" p={box(now, T2.after, T2.even - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THE WHEEL WAS OBVIOUSLY RANDOM…" p={box(now, T2.even, T2.spun10 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A MEANINGLESS NUMBER HIJACKED THEIR JUDGMENT" p={box(now, T2.meaningless, T2.everywhere)} size={38} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="ANCHORS: PRICES, NEGOTIATIONS, REQUESTS" p={box(now, T2.everywhere + 0.3, LAB74_OUT.from - 0.45)} size={40} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const ticketsPortal = gateRect(LAB_KEYS, LAB_DIVE.from, LAB71.w, LAB71.frameB.x - LAB71.frameB.w / 2, LAB71.frameB.y - LAB71.frameB.h / 2, LAB71.frameB.w, LAB71.frameB.h, 12);
const clockPortal = gateCircle(RES_KEYS, D2.from, RES.w, RES.clock.x, RES.clock.y, RES.clock.r);
const firePortal = gateCircle(CAVE_KEYS, D3.from, 1920, CAVE.fire.x, CAVE.fire.y - 30, 130);
const doorPortal = gateRect(CTR_KEYS, D4.from, CTR.w, CTR_DOOR.x, CTR_DOOR.y, CTR_DOOR.w, CTR_DOOR.h, 6);
const cardPortal = gateRect(SHOP_KEYS, D5.from, 1920, SHOP_CARD.x, SHOP_CARD.y, SHOP_CARD.w, SHOP_CARD.h, 18);

export const ACT2_SCENES = [
  crossScene("dl-dive-tickets", LAB_DIVE.from, LAB_DIVE.to, { outer: Lab, inner: Results, portal: ticketsPortal }),
  mkScene("dl-results", LAB_DIVE.to, D2.from, Results),
  crossScene("dl-dive-clock", D2.from, D2.to, { outer: Results, inner: Cave, portal: clockPortal }),
  mkScene("dl-cave", D2.to, D3.from, Cave),
  crossScene("dl-dive-fire", D3.from, D3.to, { outer: Cave, inner: Counter, portal: firePortal }),
  mkScene("dl-counter", D3.to, D4.from, Counter),
  crossScene("dl-dive-level2", D4.from, D4.to, { outer: Counter, inner: Shop, portal: doorPortal, openAt: 0.6, flash: null }),
  mkScene("dl-shop", D4.to, D5.from, Shop),
  crossScene("dl-dive-listing", D5.from, D5.to, { outer: Shop, inner: Lab74, portal: cardPortal }),
  mkScene("dl-lab74", D5.to, ACT2_END, Lab74),
];

export const ACT2_SFX: SfxCue[] = [
  cue(T2.received, "pop-small"),
  cue(T2.nothing, "click"),
  cue(T2.twice, "pop"),
  cue(T2.twice + 1.2, "ding", 0.55),
  cue(T2.mattered, "pop-small"),
  cue(T2.spent, "pop"),
  cue(T2.owing, "pop-small"),
  cue(T2.trap - 0.1, "slam", 0.45),
  cue(D2.from + 0.05, "whoosh"),
  cue(T2.history, "camera-shutter", 0.55),
  cue(T2.today + 1.0, "swipe"),
  cue(T2.tomorrow + 1.0, "swipe"),
  cue(T2.freeload - 0.2, "pop"),
  cue(T2.freeloaders, "boing", 0.5),
  cue(D3.from + 0.05, "whoosh-soft"),
  cue(T2.small, "pop"),
  cue(T2.huge, "clank", 0.5),
  cue(T2.counter + 0.2, "ding", 0.55),
  cue(T2.separate + 0.4, "swipe"),
  cue(T2.attaches + 0.2, "pop-small"),
  cue(T2.neverGift, "pop"),
  cue(T2.zero, "sparkle-twinkle", 0.5),
  cue(T2.level2, "pop"),
  cue(D4.from + 0.05, "whoosh"),
  cue(T2.clicks, "click"), // the listing is on the wall from the start; the click opens its prices
  cue(T2.original, "pop-small"),
  cue(T2.p400, "marker"),
  cue(T2.p190, "pop"),
  cue(T2.pink, "pop"),
  cue(T2.whoa, "sparkle-twinkle", 0.5),
  cue(T2.didNot, "marker"),
  cue(T2.justSpent, "camera-shutter", 0.55),
  cue(D5.from + 0.05, "whoosh"),
  cue(T2.y1974 + 0.4, "pop"),
  cue(T2.tversky - 0.2, "pop-small"),
  cue(T2.kahneman - 0.2, "camera-shutter", 0.55),
  cue(T2.effect, "ding", 0.55),
  cue(T2.brought + 0.1, "whoosh-soft"),
  cue(T2.rigged, "clock-tick", 0.6),
  cue(T2.ten + 0.15, "clock-tick", 0.6),
  cue(T2.what - 0.3, "pop"),
  cue(T2.even, "pop-small"),
  cue(T2.spun10 - 0.6, "clock-tick", 0.6),
  cue(T2.g25, "ding", 0.55),
  cue(T2.spun65 - 0.6, "clock-tick", 0.6),
  cue(T2.g45, "ding", 0.55),
  cue(T2.meaningless, "marker"),
];
