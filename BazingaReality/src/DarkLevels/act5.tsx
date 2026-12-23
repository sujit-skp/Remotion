// Story 17.3 · ACT 5 = PART 5 (the LEVEL 5 door dive → "…agreed with the group.")
// Claude, 2026-12-22. Opens with act4's dive through the LEVEL 5 door, then:
//  A  BROOKLYN 1974: Bickman (plain figure), Flow s23, the odd orders (paper bag, bus stop, a dime at a parking meter);
//     the actor in civilian clothes (33 %) → the same actor in a guard uniform (89 %), the pedestrian pays the meter;
//     Flow s24 → s25 → dive into that frame →
//  B  COSTUME: the rack of authority symbols (title, lab coat, uniform, jargon, 100 % sure, suit), Flow s26; the
//     manipulator borrows the lab coat; his three lines; Ethan's "they sound sure… so I must be wrong" (Flow s27);
//     COUNTER-MOVE: the coat comes off, check the logic; certificate of truth ✗; LEVEL 6 door → dive →
//  C  RECAP: the five resisted levels ✓, then the crowd around Ethan; the Asch line card → dive →
//  D  ASCH 1951: seven actors + the real participant, the card, Asch (plain figure), Flow s28 (+ clip); seven wrong
//     answers, the participant's turn, 75 %. (Part 6 continues here: "Years later, in two thousand and five…")
import React from "react";
import { ACT4_END, ROOM_KEYS, ROOM_OUT, Room } from "./act4";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Brain, CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, Glow, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, STEP_C, Shield } from "./lib/sets1";
import { ROOM, ROOM_DOOR } from "./lib/sets4";
import {
  ASCH,
  AschBack,
  AschTable,
  BROOK,
  BROOK_GATE,
  Badge,
  BrookBack,
  COST,
  COST_DOOR,
  Coin,
  CostumeBack,
  LineCard,
  Orders,
  RECAP,
  RECAP_GATE,
  Rack,
  RecapBack,
  RecapIcons,
  WallCard,
} from "./lib/sets5";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 590;
export const T5 = {
  bickman: at("Leonard Bickman", A),
  brooklyn: at("streets of Brooklyn", A),
  journal: at("Journal of Applied Social Psychology", A),
  hired: at("He hired actors", A),
  bizarre: at("bizarre orders", A),
  bag: at("paper bag", A),
  bus: at("away from a bus stop", A),
  dime: at("handing a dime", A),
  civilian: at("ordinary civilian clothes", A),
  p33: at("thirty-three percent", A),
  same: at("exact same actor", A),
  guard: at("security guard uniform", A),
  legal: at("no real legal authority", A),
  police: at("no police power", A),
  justUni: at("just the uniform", A),
  p89: at("eighty-nine percent", A),
  coins: at("handed over their own coins", A),
  humans: at("Humans are wired", A),
  titles: at("titles", 645),
  labcoats: at("lab coats", A),
  uniforms: at("uniforms, jargon", A),
  jargon: at("jargon", 651),
  confidence: at("confidence, and expensive suits", A),
  suits: at("expensive suits", A),
  complex: at("complex society", A),
  exploit: at("Dark manipulators exploit", A),
  substance: at("without the substance", A),
  certainty: at("absolute certainty", A),
  techJargon: at("technical jargon", A),
  actLike: at("They act like questioning them", A),
  ethanHears: at("When Ethan hears", A),
  pinkBrain: at("his pink brain automatically", A),
  counter5: at("The counter-move for Level Five", A),
  strip: at("strip away the uniform", A),
  logic: at("logic of the request", A),
  perf: at("Confidence is a performance style", A),
  cert: at("certificate of truth", A),
  level6: at("Now we reach Level Six", A),
  crowdEnd: endOf("The Manufactured Crowd", A),
  resists: at("Even if Ethan resists", A),
  gift: at("a free gift", A),
  anchor: at("a rigged anchor", A),
  tinyYes: at("a tiny yes, a repeated lie", A),
  lie: at("a repeated lie", A),
  uniform: at("a fake uniform", A),
  breaks: at("breaks almost everyone", A),
  alone: at("standing alone against a room", A),
  y1951: at("nineteen fifty-one", A),
  asch: at("Solomon Asch", A),
  seven: at("seven actors", A),
  lines: at("three lines", A),
  oneByOne: at("One by one", A),
  turn: at("real participant's turn", A),
  p75: at("seventy-five percent", A),
};
export const ACT5_END = mid("agreed with the group", "Years later", 740);
/** Part 6 opens in the Asch room: "Years later…" → the camera centres the line card → dive into the 2005 MRI lab. */
export const T5B = { years: at("Years later", 740), berns: at("Gregory Berns", 740) };
export const ASCH_OUT = { from: T5B.berns - 0.8, to: T5B.berns + 0.2 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D0 = ROOM_OUT; // through the LEVEL 5 door
const D1 = { from: T5.humans - 0.55, to: T5.humans + 0.55 }; // into the guard photo
const D2 = { from: T5.crowdEnd - 0.1, to: T5.crowdEnd + 1.0 }; // through the LEVEL 6 door
const D3 = { from: T5.y1951 - 0.55, to: T5.y1951 + 0.55 }; // into the Asch card

// ================================================================== A · BROOKLYN
const BROOK_KEYS: readonly CamKey[] = [
  [D0.to, 1.0, 960, 540],
  [T5.dime - 0.4, 1.0, 960, 540],
  [T5.dime + 1.0, 1.0, BROOK.camB, 540],
  [T5.coins + 2.2, 1.0, BROOK.camB, 540],
  [D1.from, 1.35, BROOK.frameB.x, 320], // the guard photo centred for the dive
];
const PED_GO = { t0: T5.coins - 0.3, t1: T5.coins + 1.4 };
const Brooklyn: React.FC<{ readonly now: number }> = ({ now }) => {
  const guardK = ease(now, T5.same, T5.same + 0.6);
  const sB = ease(now, T5.guard, T5.guard + 0.6);
  const frameP = ease(now, T5.dime + 0.4, T5.dime + 1.0);
  const w = walk(now, PED_GO.t0, PED_GO.t1, BROOK.pedX, BROOK.meterX + 150);
  const pedMood = now < T5.p33 ? "neutral" : now < T5.same ? "angry" : now < T5.p89 ? "worried" : "neutral";
  const coinK = clamp01((now - (PED_GO.t1 + 0.1)) / 0.6);
  return (
    <>
      <SafeShot now={now} keys={BROOK_KEYS} worldW={BROOK.w} shot="dl-brook">
        <BrookBack />
        <FlowPic n={23} now={now} at={D0.to} shape={{ kind: "rect", x: BROOK.frameA.x, y: BROOK.frameA.y, w: BROOK.frameA.w, h: BROOK.frameA.h, rx: 12 }} />
        <g opacity={frameP * (1 - sB)}>
          <FlowPic n={24} now={now} at={T5.dime} shape={{ kind: "rect", x: BROOK.frameB.x, y: BROOK.frameB.y, w: BROOK.frameB.w, h: BROOK.frameB.h, rx: 12 }} />
        </g>
        {sB > 0.01 && (
          <g opacity={sB}>
            <FlowPic n={25} now={now} at={T5.guard} shape={{ kind: "rect", x: BROOK.frameB.x, y: BROOK.frameB.y, w: BROOK.frameB.w, h: BROOK.frameB.h, rx: 12 }} />
          </g>
        )}
        <Orders bag={pop(now, T5.bag)} bus={pop(now, T5.bus)} />
        <Toon x={BROOK.bickmanX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#9ad0ec" trousers="#4a4e69" hair="short" hairColor="#5b3a29" glasses headShape="oval" expression="happy" rightArm={30} blinkOffset={17} />
        {now > T5.bickman - 0.1 && now < T5.dime && <NameTag x={BROOK.bickmanX + 40} y={130} name="LEONARD BICKMAN" sub="PSYCHOLOGIST · 1974" />}
        <Toon x={BROOK.strangerX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#c39bef" trousers="#4a4e69" hair="messy" hairColor="#3b2a1e" headShape="wide" expression="neutral" opacity={ease(now, T5.dime - 0.2, T5.dime + 0.4)} blinkOffset={29} />
        {/* the actor: civilian, then the same man in a guard uniform */}
        <Toon x={BROOK.actorX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#8d6e63" trousers="#4a4e69" hair="short" hairColor="#2f241c" headShape="square" expression="neutral" rightArm={58} opacity={ease(now, T5.hired - 0.2, T5.hired + 0.4) * (1 - guardK)} blinkOffset={52} />
        {guardK > 0.01 && <Toon x={BROOK.actorX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#3d5a80" trousers="#24344d" hair="short" hairColor="#2f241c" cap="#24344d" headShape="square" expression="smug" rightArm={58} opacity={guardK} blinkOffset={52} />}
        <Badge x={BROOK.actorX + 30} y={FEET - 440} o={guardK} /> {/* on the chest, under the collar */}
        <Toon x={w.x} y={FEET} scale={CAST_S} facing={-1} body="dress" color="#ffb86b" hair="bob" hairColor="#6b4b35" headShape="round" expression={pedMood} walkPhase={w.walkPhase} opacity={ease(now, T5.hired, T5.hired + 0.5)} blinkOffset={8} />
        <Coin k={coinK} from={{ x: BROOK.meterX + 120, y: FEET - 420 }} />
        {now > T5.p33 && now < T5.p89 && <NameTag x={BROOK.actorX} y={140} name="33% OBEYED" c="#8a1c1c" />}
        {now > T5.p89 && <NameTag x={BROOK.actorX} y={140} name="89% OBEYED" c="#1f6f63" />}
        <HostLive now={now} x={BROOK.busX + 230} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={1 - ease(now, T5.dime - 0.4, T5.dime)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="JOURNAL OF APPLIED SOCIAL PSYCHOLOGY" p={box(now, T5.journal, T5.hired - 0.1)} size={40} />
        <Pill x={960} y={1000} t="ACTORS GAVE BIZARRE ORDERS" p={box(now, T5.hired, T5.bag - 0.1)} size={44} />
        <Pill x={960} y={1000} t="PICK UP A PAPER BAG" p={box(now, T5.bag, T5.bus - 0.1)} size={44} />
        <Pill x={960} y={1000} t="STEP AWAY FROM A BUS STOP" p={box(now, T5.bus, T5.dime - 0.1)} size={44} />
        <Pill x={960} y={1000} t="A DIME FOR A STRANGER'S PARKING METER" p={box(now, T5.dime, T5.civilian - 0.1)} size={40} />
        <Pill x={960} y={1000} t="CIVILIAN CLOTHES: JACKET AND TIE" p={box(now, T5.civilian, T5.p33 - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ONLY 33% OBEYED" p={box(now, T5.p33, T5.same - 0.1)} size={46} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="THE SAME ACTOR, IN A GUARD UNIFORM" p={box(now, T5.same, T5.legal - 0.1)} size={42} />
        <Pill x={960} y={1000} t="NO LEGAL AUTHORITY · NO POLICE POWER" p={box(now, T5.legal, T5.justUni - 0.1)} size={40} />
        <Pill x={960} y={1000} t="JUST THE UNIFORM" p={box(now, T5.justUni, T5.p89 - 0.1)} size={46} fill="#fff2a8" />
        <Pill x={960} y={1000} t="89% OBEYED" p={box(now, T5.p89, T5.coins - 0.1)} size={50} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="THEY PAID A STRANGER'S METER" p={box(now, T5.coins, D1.from - 0.45)} size={44} />
      </Screen>
    </>
  );
};

// ================================================================== B · COSTUME
const COST_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T5.exploit - 0.3, 1.0, 960, 540],
  [T5.exploit + 1.1, 1.0, COST.camB, 540],
  [T5.level6 - 0.1, 1.0, COST.camB, 540],
  [D2.from, 1.25, COST.door.x, 600], // the LEVEL 6 door centred; nobody in front of it
];
const Costume: React.FC<{ readonly now: number }> = ({ now }) => {
  const rackP = [T5.titles, T5.labcoats, T5.uniforms + 0.4, T5.jargon, T5.confidence, T5.suits].map((t) => pop(now, t - 0.1));
  const coat = now > T5.exploit + 1.6 && now < T5.strip + 0.4;
  const mood = now < T5.pinkBrain ? "neutral" : now < T5.counter5 ? "worried" : "smug";
  return (
    <>
      <SafeShot now={now} keys={COST_KEYS} worldW={COST.w} shot="dl-costume">
        <CostumeBack />
        <Rack p={rackP} />
        <FlowPic n={26} now={now} at={D1.to} shape={{ kind: "rect", x: COST.frame.x, y: COST.frame.y, w: COST.frame.w, h: COST.frame.h, rx: 12 }} />
        <HostLive now={now} x={COST.hostX} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" opacity={1 - ease(now, T5.exploit - 0.3, T5.exploit + 0.2)} />
        <FlowPic n={27} now={now} at={T5.ethanHears} p={box(now, T5.ethanHears, T5.counter5)} shape={{ kind: "rect", x: COST.frameB.x, y: COST.frameB.y, w: COST.frameB.w, h: COST.frameB.h, rx: 12 }} />
        <Toon x={COST.manipX} y={FEET} scale={CAST_S} facing={1} body="shirt" color="#6b4f8a" trousers="#2b2d42" hair="spiky" hairColor="#1f1f1f" headShape="square" labcoat={coat} glasses={coat} expression={now < T5.strip ? "smug" : "worried"} rightArm={40} blinkOffset={23} />
        <Ethan x={COST.ethanX} y={FEET} scale={CAST_S} facing={-1} expression={mood} crossedArms={now > T5.perf} />
        <Shield x={COST.ethanX + 180} y={330} p={box(now, T5.counter5 + 0.2, T5.level6 - 0.3)} s={0.9} />
        <Speech x={COST.manipX} y={125} lines={["Trust me.", "I'm 100% certain."]} tx={COST.manipX + 10} ty={226} p={box(now, T5.certainty - 0.4, T5.techJargon - 0.5)} size={30} />
        <Speech x={COST.manipX} y={125} lines={["It's a neuro-quantum", "optimization protocol."]} tx={COST.manipX + 10} ty={226} p={box(now, T5.techJargon - 0.5, T5.actLike - 0.1)} size={30} />
        <Speech x={COST.manipX} y={125} lines={["Only an amateur", "would ask that."]} tx={COST.manipX + 10} ty={226} p={box(now, T5.actLike, T5.ethanHears + 0.6)} size={30} />
        <Cloud x={3040} y={182} w={440} h={170} p={box(now, T5.pinkBrain, T5.counter5 - 0.1)} from={{ x: COST.ethanX + 40, y: 250 }}>
          <Brain x={2870} y={218} scale={0.38} mood="worried" />
          <T x={3080} y={172} t="THEY SOUND SURE…" size={28} c={PAL.navy} />
          <T x={3080} y={212} t="I MUST BE WRONG." size={28} c={PAL.coral} />
        </Cloud>
        <WallCard x={COST.frameB.x} y={178} lines={["THE REQUEST:", "DOES IT MAKE SENSE?"]} p={box(now, T5.logic - 0.6, T5.perf - 0.1)} lens />
        <WallCard x={COST.frameB.x} y={178} lines={["CERTIFICATE", "OF TRUTH"]} p={box(now, T5.cert - 0.3, T5.level6 - 0.2)} cross />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="WIRED TO DEFER TO SYMBOLS OF AUTHORITY" p={box(now, D1.to, T5.complex - 0.1)} size={40} />
        <Pill x={960} y={1000} t="TRUSTING EXPERTS SAVES TIME" p={box(now, T5.complex, T5.exploit - 0.1)} size={44} />
        <Pill x={960} y={1000} t="THE COSTUME, WITHOUT THE SUBSTANCE" p={box(now, T5.exploit, T5.certainty - 0.5)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="ABSOLUTE CERTAINTY · JARGON · NO QUESTIONS" p={box(now, T5.certainty, T5.ethanHears - 0.1)} size={38} />
        <Pill x={960} y={1000} t={'"THEY SOUND SURE, SO I MUST BE WRONG"'} p={box(now, T5.ethanHears, T5.counter5 - 0.1)} size={38} />
        <Pill x={960} y={1000} t="COUNTER-MOVE: STRIP THE COSTUME, CHECK THE LOGIC" p={box(now, T5.counter5, T5.perf - 0.1)} size={36} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="CONFIDENCE IS A PERFORMANCE, NOT PROOF" p={box(now, T5.perf, T5.level6 - 0.1)} size={40} />
        <Pill x={960} y={1000} t="LEVEL 6 · THE MANUFACTURED CROWD" p={box(now, T5.level6, D2.from - 0.45)} size={46} fill={STEP_C[5]} />
      </Screen>
    </>
  );
};

// ================================================================== C · RECAP
const RECAP_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T5.alone + 0.4, 1.0, 960, 540],
  [D3.from, 1.35, RECAP.card.x, RECAP.card.y], // the line card centred for the dive
];
const Recap: React.FC<{ readonly now: number }> = ({ now }) => {
  const iconT = [T5.gift, T5.anchor, T5.tinyYes, T5.lie, T5.uniform];
  const crowdO = ease(now, T5.breaks, T5.breaks + 0.8);
  return (
    <>
      <SafeShot now={now} keys={RECAP_KEYS} worldW={2400} shot="dl-recap">
        <RecapBack />
        <LineCard x={RECAP.card.x} y={RECAP.card.y} w={RECAP.card.w} h={RECAP.card.h} year />
        <Ethan x={RECAP.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now < T5.breaks ? "smug" : "worried"} sweat={now > T5.alone ? 1 : 0} />
        <RecapIcons p={iconT.map((t) => pop(now, t))} o={1 - ease(now, T5.breaks - 0.3, T5.breaks + 0.3)} />
        {crowdO > 0.01 &&
          RECAP.crowd.map((x, i) => (
            <Toon key={x} x={x} y={FEET} scale={CAST_S} facing={x < RECAP.ethanX ? 1 : -1} body="shirt" color="#9aa3b5" trousers="#7a8296" hair={(["short", "bun", "messy"] as const)[i]} hairColor="#6b7280" headShape={(["square", "round", "oval"] as const)[i]} expression="angry" crossedArms opacity={crowdO} blinkOffset={11 + i * 19} />
          ))}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="EVEN IF ETHAN RESISTS ALL FIVE…" p={box(now, D2.to, T5.breaks - 0.1)} size={44} />
        <Pill x={960} y={1000} t="ONE PRESSURE BREAKS ALMOST EVERYONE" p={box(now, T5.breaks, T5.alone - 0.1)} size={40} />
        <Pill x={960} y={100} t="STANDING ALONE AGAINST A ROOM" p={box(now, T5.alone, D3.from - 0.45)} size={44} fill="#ffd9d2" /> {/* top: the push into the card brings the crowd's legs to the caption slot */}
      </Screen>
    </>
  );
};

// ================================================================== D · ASCH 1951
export const ASCH_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, ASCH.cam, 540],
  [T5B.years + 0.2, 1.0, ASCH.cam, 540], // held: the participant gets a spotlight instead of a crop-in
  [ASCH_OUT.from, 1.35, ASCH.easel.x, ASCH.easel.y], // (Part 6) the line card centred for the dive
];
const ACTOR_C = ["#8d99ae", "#7ed3c3", "#c39bef", "#ff9f6b", "#6aa8ff", "#d9a35f", "#ff8fa3"] as const;
const ACTOR_H = ["short", "curly", "bun", "spiky", "bald", "messy", "bob"] as const;
export const Asch: React.FC<{ readonly now: number }> = ({ now }) => {
  const said = (i: number) => T5.oneByOne + i * 0.62;
  return (
    <>
      <SafeShot now={now} keys={ASCH_KEYS} worldW={ASCH.w} shot="dl-asch">
        <AschBack />
        <FlowPic n={28} now={now} at={D3.to} shape={{ kind: "rect", x: ASCH.frame.x, y: ASCH.frame.y, w: ASCH.frame.w, h: ASCH.frame.h, rx: 12 }} />
        {ASCH.seats.map((x, i) =>
          i < 7 ? (
            <Toon key={x} x={x} y={FEET} scale={ASCH.seatS} facing={1} sitting body={ACTOR_H[i] === "bun" || ACTOR_H[i] === "bob" ? "dress" : "shirt"} color={ACTOR_C[i]} trousers="#4a4e69" hair={ACTOR_H[i]} hairColor="#3b2a1e" expression={now > said(i) ? "smug" : "neutral"} rightArm={now > said(i) ? 165 : 20} /* a raised hand, clear of the neighbour */ blinkOffset={i * 13} />
          ) : (
            <Toon key={x} x={x} y={FEET} scale={ASCH.seatS} facing={1} sitting body="shirt" color="#ffd166" trousers="#33415c" hair="swoop" hairColor="#a4471f" headShape="oval" expression={now < T5.oneByOne ? "neutral" : now < T5.turn ? "worried" : "shock"} sweat={now > said(4) ? 1 : 0} blinkOffset={90} />
          ),
        )}
        {now > T5.turn - 0.2 && <Glow x={ASCH.seats[7]} y={560} r={230} o={0.5 * ease(now, T5.turn - 0.2, T5.turn + 0.5)} c="#fff1b8" />}
        <AschTable />
        <Toon x={ASCH.aschX} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T5.asch - 0.2))} facing={-1} body="shirt" color="#a3c4f3" trousers="#4a4e69" hair="short" hairColor="#6b7280" glasses headShape="oval" expression="neutral" blinkOffset={66} />
        {now > T5.asch - 0.1 && now < T5.lines && <NameTag x={ASCH.aschX - 30} y={130} name="SOLOMON ASCH" sub="1951" />}
        <L kind="overlay">
          {ASCH.seats.slice(0, 7).map((x, i) =>
            now > said(i) && now < T5.turn + 2 ? (
              <g key={x} transform={`translate(${x} ${430}) scale(${Math.min(1.08, pop(now, said(i)))})`}>
                <circle r={30} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.6} />
                <T x={0} y={11} t="B" size={32} c="#d8342c" />
              </g>
            ) : null,
          )}
          {now > T5.turn + 0.6 && (
            <g transform={`translate(${ASCH.seats[7]} ${430}) scale(${Math.min(1.08, pop(now, T5.turn + 0.6))})`}>
              <circle r={34} fill="#fff2a8" stroke={PAL.ink} strokeWidth={2.6} />
              <T x={0} y={11} t="B…?" size={28} c={PAL.navy} />
            </g>
          )}
        </L>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="ONE REAL PARTICIPANT, SEVEN ACTORS" p={box(now, T5.seven, T5.lines - 0.1)} size={42} />
        <Pill x={960} y={1000} t="THREE LINES, OBVIOUSLY DIFFERENT" p={box(now, T5.lines, T5.oneByOne - 0.1)} size={42} />
        <Pill x={960} y={1000} t="ONE BY ONE: THE WRONG LINE" p={box(now, T5.oneByOne, T5.p75 - 0.1)} size={44} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="75% DENIED THEIR OWN EYES AT LEAST ONCE" p={box(now, T5.p75, T5B.years + 0.1)} size={38} fill="#fff2a8" />
        <Pill x={960} y={100} t="2005 · ASCH'S TEST IN A BRAIN SCANNER" p={box(now, T5B.years + 0.2, ASCH_OUT.from - 0.3)} size={40} fill="#d8ecff" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const doorPortal = gateRect(ROOM_KEYS, D0.from, ROOM.w, ROOM_DOOR.x, ROOM_DOOR.y, ROOM_DOOR.w, ROOM_DOOR.h, 6);
const photoPortal = gateRect(BROOK_KEYS, D1.from, BROOK.w, BROOK_GATE.x, BROOK_GATE.y, BROOK_GATE.w, BROOK_GATE.h, 12);
const door6Portal = gateRect(COST_KEYS, D2.from, COST.w, COST_DOOR.x, COST_DOOR.y, COST_DOOR.w, COST_DOOR.h, 6);
const cardPortal = gateRect(RECAP_KEYS, D3.from, 2400, RECAP_GATE.x, RECAP_GATE.y, RECAP_GATE.w, RECAP_GATE.h, 12);

export const ACT5_SCENES = [
  crossScene("dl-dive-level5", D0.from, D0.to, { outer: Room, inner: Brooklyn, portal: doorPortal, openAt: 0.6, flash: null }),
  mkScene("dl-brook", D0.to, D1.from, Brooklyn),
  crossScene("dl-dive-guard", D1.from, D1.to, { outer: Brooklyn, inner: Costume, portal: photoPortal }),
  mkScene("dl-costume", D1.to, D2.from, Costume),
  crossScene("dl-dive-level6", D2.from, D2.to, { outer: Costume, inner: Recap, portal: door6Portal, openAt: 0.6, flash: null }),
  mkScene("dl-recap", D2.to, D3.from, Recap),
  crossScene("dl-dive-card", D3.from, D3.to, { outer: Recap, inner: Asch, portal: cardPortal }),
  mkScene("dl-asch", D3.to, ACT5_END, Asch),
];
void ACT4_END;

export const ACT5_SFX: SfxCue[] = [
  cue(D0.from + 0.05, "whoosh"),
  cue(T5.bickman - 0.1, "pop-small"),
  cue(T5.journal, "camera-shutter", 0.55),
  cue(T5.hired, "pop"),
  cue(T5.bag, "pop-small"),
  cue(T5.bus, "pop-small"),
  cue(T5.dime + 0.1, "whoosh-soft"),
  cue(T5.civilian, "pop"),
  cue(T5.p33, "boing", 0.5),
  cue(T5.same, "swipe"),
  cue(T5.guard, "camera-shutter", 0.55),
  cue(T5.legal, "click"),
  cue(T5.police, "click"),
  cue(T5.p89, "ding", 0.55),
  cue(PED_GO.t0, "footsteps", 0.5),
  cue(PED_GO.t1 + 0.6, "clink", 0.6),
  cue(D1.from + 0.05, "whoosh"),
  cue(T5.titles - 0.1, "pop-small"),
  cue(T5.labcoats - 0.1, "pop-small"),
  cue(T5.uniforms + 0.3, "pop-small"),
  cue(T5.jargon - 0.1, "pop-small"),
  cue(T5.confidence - 0.1, "pop-small"),
  cue(T5.suits - 0.1, "pop"),
  cue(T5.complex, "clock-tick", 0.6),
  cue(T5.exploit + 0.1, "whoosh-soft"),
  cue(T5.certainty - 0.4, "pop"),
  cue(T5.techJargon - 0.5, "pop"),
  cue(T5.actLike, "pop"),
  cue(T5.pinkBrain, "pop-small"),
  cue(T5.counter5 + 0.2, "ding", 0.55),
  cue(T5.strip + 0.4, "swipe"),
  cue(T5.cert - 0.3, "marker"),
  cue(T5.level6, "pop"),
  cue(D2.from + 0.05, "whoosh", 0.3), // on speech: Part 5 QC at 48 kHz measured it 1 dB ABOVE the voice (703.4 s)
  cue(T5.gift, "pop-small"),
  cue(T5.anchor, "pop-small"),
  cue(T5.tinyYes, "pop-small"),
  cue(T5.lie, "pop-small"),
  cue(T5.uniform, "pop"),
  cue(T5.breaks, "slam", 0.45),
  cue(D3.from + 0.05, "whoosh-soft"),
  cue(T5.asch - 0.2, "pop-small"),
  cue(T5.oneByOne, "click"),
  cue(T5.oneByOne + 0.62 * 2, "click"),
  cue(T5.oneByOne + 0.62 * 4, "click"),
  cue(T5.oneByOne + 0.62 * 6, "click"),
  cue(T5.turn + 0.6, "pop"),
  cue(T5.p75, "ding", 0.55),
];
