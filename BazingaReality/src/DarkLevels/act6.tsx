// Story 17.3 · ACT 6 = PART 6 ("Years later, in two thousand and five…" → "…a neurological slot machine.")
// Claude, 2026-12-22. Opens in act5's Asch room (the camera centres the line card), then:
//  A  dive into the card → MRI 2005: the scanner, rotated shapes, Berns (plain figure, photo not searched), Flow s29,
//     the amygdala lights up, THREAT → dive into the brain display →
//  B  CROWD FACTORY: the manipulator props up cardboard people; "Everybody has been saying…", "Nobody else has a problem
//     with this."; the phone of fake reviews / bots / likes (Flow s30); COUNTER-MOVE: one person breaks away (an ally
//     beside Ethan, Flow s31), conformity drops ~80 %; hold on, check outside; LEVEL 7 door → dive →
//  C  FRIEND: the friend treated badly 80 % of the time, "why don't they just leave?" (Flow s32), not weakness — biology;
//     Dutton & Painter (plain figures), ABUSE ↔ AFFECTION, TRAUMATIC BONDING → dive into the board →
//  D  SLOT: B. F. Skinner's variable-ratio schedule — kind every day (calm), cruel every day (leave), unpredictable
//     (the slot machine), Flow s33 (+ clip). (Part 7 continues here: "During the cold phase…")
import React from "react";
import { ASCH_KEYS, ASCH_OUT, ACT5_END, Asch } from "./act5";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Pill, Screen } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { CAST_S, Ethan, HOST_S, NameTag, PAL, Toon } from "./lib/cast";
import { Cloud, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, STEP_C, Shield } from "./lib/sets1";
import { ASCH } from "./lib/sets5";
import {
  BadGoodBar,
  BrainDisplay,
  CROWDF,
  CROWDF_DOOR,
  CrowdBack,
  Cutout,
  FRIEND,
  FRIEND_GATE,
  FakePhone,
  FriendBack,
  Glyph,
  Lever,
  MRI,
  MRI_GATE,
  MriBack,
  Reels,
  SLOT,
  SlotBack,
  StressGauge,
  SwingBoard,
} from "./lib/sets6";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A = 740;
export const T6 = {
  berns: at("Gregory Berns", A),
  mri: at("MRI scanner", A),
  rotated: at("rotated shapes", A),
  stood: at("stood up against the group", A),
  amygdala: at("amygdala", A),
  tribe: at("Standing alone against the tribe", A),
  threat: at("as a threat", A),
  know: at("Manipulators know this", A),
  oneOnOne: at("argue with you one-on-one", A),
  manufacture: at("manufacture a crowd", A),
  everybody: at("Everybody has been saying", A),
  nobody: at("Nobody else has a problem", A),
  online: at("Online", 778),
  reviews: at("fake reviews", A),
  bots: at("bot comments", A),
  likes: at("inflated likes", A),
  counter6: at("The counter-move for Level Six", A),
  brokeAway: at("broke away", A),
  p80: at("roughly eighty percent", A),
  wholeRoom: at("You do not need the whole room", A),
  holdOn: at("hold onto your own reality", A),
  outside: at("check the facts outside the room", A),
  deepest: at("deepest, darkest end", A),
  level7: at("Level Seven", A),
  bondEnd: endOf("The Intermittent Bond", A),
  friend: at("smart, capable friend", A),
  toxic: at("toxic relationship", A),
  p80time: at("eighty percent of the time", A),
  leave: at("Why don't they just leave", A),
  weakness: at("not weakness", A),
  biology: at("It is biology", A),
  y1981: at("nineteen eighty-one", A),
  dutton: at("Donald Dutton", A),
  painter: at("Susan Painter", A),
  alternating: at("alternating abuse and affection", A),
  attach: at("strong attachments", A),
  trauma: at("Traumatic Bonding", A),
  calledIt: at("They called it Traumatic", A),
  skinner: at("Think of B", A),
  variable: at("variable-ratio schedule", A),
  kindly: at("kindly every single day", A),
  terribly: at("terribly every single day", A),
  walkOut: at("walk out the door", A),
  unpredict: at("alternates unpredictably", A),
  warmth: at("intense warmth", A),
  neuroSlot: at("neurological slot machine", A),
};
export const ACT6_END = mid("neurological slot machine", "During the cold phase", 875);
/** Part 7 opens at the slot machine: the cold phase, the scrap of warmth, hooked on the cycle → dive into the reels. */
export const T6B = {
  cold: at("During the cold phase", 880),
  spike: at("spike", 885),
  desperate: at("desperate to figure out", 880),
  warmth: at("scrap of warmth", 880),
  relief: at("reward system fires with relief", 880),
  endPain: at("end of pain with deep love", 880),
  bonded: at("not be bonded", 880),
  hooked: at("hooked on the cycle", 880),
  counter7: at("The counter-move for Level Seven", 880),
};
export const SLOT_OUT = { from: T6B.counter7 - 0.55, to: T6B.counter7 + 0.55 };

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travel windows
const D1 = ASCH_OUT; // into the line card
const D2 = { from: T6.know - 0.55, to: T6.know + 0.55 }; // into the brain display
const D3 = { from: T6.bondEnd - 0.1, to: T6.bondEnd + 1.0 }; // through the LEVEL 7 door
const D4 = { from: T6.skinner - 0.55, to: T6.skinner + 0.55 }; // into the ABUSE ↔ AFFECTION board

// ================================================================== A · MRI 2005
const MRI_KEYS: readonly CamKey[] = [
  [D1.to, 1.0, 960, 540],
  [T6.threat - 0.6, 1.0, 960, 540],
  [D2.from, 1.4, MRI.brain.x, MRI.brain.y], // the brain display centred for the dive
];
const Mri: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <SafeShot now={now} keys={MRI_KEYS} worldW={MRI.w} shot="dl-mri">
      <MriBack />
      <FlowPic n={29} now={now} at={D1.to} shape={{ kind: "rect", x: MRI.frame.x, y: MRI.frame.y, w: MRI.frame.w, h: MRI.frame.h, rx: 12 }} />
      <Toon x={MRI.bernsX} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T6.berns - 0.4))} facing={1} body="shirt" color="#9ad0ec" trousers="#33415c" hair="short" hairColor="#3b2a1e" headShape="oval" expression="neutral" labcoat blinkOffset={14} />
      {now > T6.berns - 0.2 && now < T6.stood && <NameTag x={MRI.bernsX} y={130} name="GREGORY BERNS" sub="NEUROSCIENTIST · 2005" />}
      <BrainDisplay hot={ease(now, T6.amygdala - 0.2, T6.amygdala + 0.4)} alarm={pop(now, T6.threat - 0.2)} />
    </SafeShot>
    <Screen>
      <Pill x={960} y={1000} t="AN MRI SCANNER · ROTATED SHAPES" p={box(now, T6.mri, T6.stood - 0.1)} size={42} />
      <Pill x={960} y={1000} t="STANDING UP TO THE GROUP…" p={box(now, T6.stood, T6.amygdala - 0.1)} size={44} />
      <Pill x={960} y={1000} t="THE AMYGDALA LIT UP: FEAR, THREAT" p={box(now, T6.amygdala, T6.tribe - 0.1)} size={42} fill="#ffd9d2" />
      <Pill x={960} y={100} t="ALONE AGAINST THE TRIBE = A THREAT" p={box(now, T6.tribe, D2.from - 0.45)} size={42} />
    </Screen>
  </>
);

// ================================================================== B · CROWD FACTORY
const CF_KEYS: readonly CamKey[] = [
  [D2.to, 1.0, 960, 540],
  [T6.online - 0.3, 1.0, 960, 540],
  [T6.online + 1.0, 1.0, CROWDF.camB, 540],
  [T6.counter6 - 0.3, 1.0, CROWDF.camB, 540],
  [T6.counter6 + 1.0, 1.0, 960, 540],
  [T6.deepest - 0.2, 1.0, 960, 540],
  [D3.from, 1.25, CROWDF.door.x, 600], // the LEVEL 7 door centred; nobody in front of it
];
const likesAt = (now: number) => {
  const k = clamp01((now - T6.likes) / 1.4);
  const n = Math.round(12 + k * 48188);
  return n >= 1000 ? `${(n / 1000).toFixed(1)}K` : String(n);
};
const CrowdFactory: React.FC<{ readonly now: number }> = ({ now }) => {
  const allyO = ease(now, T6.brokeAway - 0.2, T6.brokeAway + 0.4);
  const cutO = 1 - 0.65 * ease(now, T6.p80, T6.p80 + 0.6); // the fake crowd fades when the spell breaks
  const mood = now < T6.everybody ? "neutral" : now < T6.counter6 ? "worried" : "smug";
  return (
    <>
      <SafeShot now={now} keys={CF_KEYS} worldW={CROWDF.w} shot="dl-crowdf">
        <CrowdBack />
        {CROWDF.cutouts.map((x, i) => (
          <Cutout key={x} x={x} p={ease(now, T6.manufacture + i * 0.3, T6.manufacture + i * 0.3 + 0.5)} o={i === 0 ? cutO * (1 - allyO) : cutO} />
        ))}
        <FlowPic n={31} now={now} at={T6.brokeAway} p={box(now, T6.brokeAway, T6.deepest - 0.4)} shape={{ kind: "rect", x: CROWDF.frameA.x, y: CROWDF.frameA.y, w: CROWDF.frameA.w, h: CROWDF.frameA.h, rx: 12 }} />
        <Ethan x={CROWDF.ethanX} y={FEET} scale={CAST_S} facing={1} expression={mood} sweat={now > T6.everybody && now < T6.counter6 ? 1 : 0} crossedArms={now > T6.holdOn} />
        {allyO > 0.01 && <Toon x={CROWDF.allyX} y={FEET} scale={CAST_S} facing={1} body="dress" color="#4fc3b0" hair="curlybob" hairColor="#5b3a29" headShape="round" expression="happy" opacity={allyO} blinkOffset={37} />}
        <Toon x={CROWDF.manipX} y={FEET} scale={CAST_S} facing={-1} body="shirt" color="#6b4f8a" trousers="#2b2d42" hair="spiky" hairColor="#1f1f1f" headShape="square" expression={now < T6.p80 ? "smug" : "worried"} rightArm={30} blinkOffset={23} />
        <Shield x={CROWDF.ethanX} y={150} p={box(now, T6.holdOn, T6.deepest - 0.3)} s={0.9} /> {/* above his head: the photo is on his left, the ally on his right */}
        <FakePhone k={ease(now, T6.reviews - 0.3, T6.reviews + 0.9)} likes={likesAt(now)} bots={ease(now, T6.bots, T6.bots + 0.4)} />
        <FlowPic n={30} now={now} at={T6.online} shape={{ kind: "rect", x: CROWDF.frameB.x, y: CROWDF.frameB.y, w: CROWDF.frameB.w, h: CROWDF.frameB.h, rx: 12 }} />
        <Speech x={CROWDF.manipX} y={125} lines={["Everybody has", "been saying…"]} tx={CROWDF.manipX - 10} ty={226} p={box(now, T6.everybody - 0.6, T6.nobody - 0.1)} size={30} />
        <Speech x={CROWDF.manipX} y={125} lines={["Nobody else has a", "problem with this."]} tx={CROWDF.manipX - 10} ty={226} p={box(now, T6.nobody, T6.online - 0.2)} size={30} />
        {allyO > 0.01 && now < T6.wholeRoom + 1 && (
          <L kind="overlay">
            <g transform={`translate(${CROWDF.allyX + 60} 140) scale(${Math.min(1.08, pop(now, T6.brokeAway + 0.6))})`} opacity={Math.min(1, pop(now, T6.brokeAway + 0.6))}>
              <circle r={38} fill="#d8f5e6" stroke={PAL.ink} strokeWidth={2.6} />
              <T x={0} y={12} t="C" size={36} c="#1f6f63" />
            </g>
          </L>
        )}
        {now > T6.p80 && now < T6.deepest - 0.3 && (
          <L kind="overlay">
            <g transform={`translate(${CROWDF.cutouts[1]} 170) scale(${Math.min(1.08, pop(now, T6.p80))})`}>
              <rect x={-180} y={-40} width={360} height={80} rx={18} fill="#d8f5e6" stroke={PAL.ink} strokeWidth={2.6} />
              <T x={0} y={14} t="CONFORMITY ↓ ~80%" size={34} c="#1f6f63" />
            </g>
          </L>
        )}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="NO ONE-ON-ONE: THEY MANUFACTURE A CROWD" p={box(now, D2.to, T6.everybody - 0.7)} size={38} />
        <Pill x={960} y={1000} t={'"EVERYBODY" · "NOBODY ELSE"'} p={box(now, T6.everybody, T6.online - 0.1)} size={44} />
        <Pill x={960} y={1000} t="FAKE REVIEWS · BOTS · INFLATED LIKES" p={box(now, T6.online, T6.counter6 - 0.1)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="COUNTER-MOVE: ONE PERSON BREAKS AWAY…" p={box(now, T6.counter6, T6.p80 - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="…AND CONFORMITY DROPS ROUGHLY 80%" p={box(now, T6.p80, T6.wholeRoom - 0.1)} size={40} fill="#d8f5e6" />
        <Pill x={960} y={1000} t="YOU DON'T NEED THE WHOLE ROOM" p={box(now, T6.wholeRoom, T6.holdOn - 0.1)} size={44} />
        <Pill x={960} y={1000} t="HOLD ON · CHECK THE FACTS OUTSIDE" p={box(now, T6.holdOn, T6.deepest - 0.1)} size={42} />
        <Pill x={960} y={1000} t="LEVEL 7 · THE INTERMITTENT BOND" p={box(now, T6.level7 - 0.3, D3.from - 0.45)} size={46} fill={STEP_C[6]} />
      </Screen>
    </>
  );
};

// ================================================================== C · FRIEND
const FRIEND_KEYS: readonly CamKey[] = [
  [D3.to, 1.0, 960, 540],
  [T6.y1981 - 0.3, 1.0, 960, 540],
  [T6.y1981 + 1.1, 1.0, FRIEND.camB, 540],
  [T6.trauma + 0.6, 1.0, FRIEND.camB, 540],
  [D4.from, 1.35, FRIEND.board.x, FRIEND.board.y], // the board centred for the dive
];
const Friend: React.FC<{ readonly now: number }> = ({ now }) => {
  const s32 = box(now, T6.leave - 0.4, T6.y1981 - 0.3);
  return (
    <>
      <SafeShot now={now} keys={FRIEND_KEYS} worldW={FRIEND.w} shot="dl-friend">
        <FriendBack />
        <BadGoodBar p={ease(now, T6.p80time - 0.2, T6.p80time + 0.8)} />
        <FlowPic n={32} now={now} at={T6.leave} p={s32} shape={{ kind: "rect", x: FRIEND.frameA.x, y: FRIEND.frameA.y, w: FRIEND.frameA.w, h: FRIEND.frameA.h, rx: 12 }} />
        <Ethan x={FRIEND.ethanX} y={FEET} scale={CAST_S} facing={1} expression={now < T6.biology ? "worried" : "neutral"} />
        <Toon x={FRIEND.friendX} y={FEET} scale={CAST_S} facing={-1} body="dress" color="#7ed3c3" hair="long" hairColor="#3b2a1e" headShape="oval" earrings="#ffd23f" expression="sad" blinkOffset={41} />
        <Cloud x={760} y={175} w={400} h={150} p={box(now, T6.leave - 0.3, T6.y1981 - 0.4)} from={{ x: FRIEND.ethanX + 60, y: 250 }}>
          <T x={760} y={166} t="WHY DON'T THEY" size={30} c={PAL.navy} />
          <T x={760} y={206} t="JUST LEAVE?" size={30} c={PAL.navy} />
        </Cloud>
        <Toon x={FRIEND.dutton} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T6.dutton - 0.2))} facing={1} body="shirt" color="#a3c4f3" trousers="#4a4e69" hair="short" hairColor="#5b4636" headShape="square" expression="neutral" blinkOffset={7} />
        <Toon x={FRIEND.painter} y={FEET} scale={CAST_S * Math.min(1.04, pop(now, T6.painter - 0.2))} facing={1} body="dress" color="#ffb86b" hair="bob" hairColor="#3b2a1e" glasses headShape="oval" expression="neutral" blinkOffset={58} />
        {now > T6.dutton - 0.1 && now < T6.trauma && <NameTag x={(FRIEND.dutton + FRIEND.painter) / 2} y={130} name="DUTTON & PAINTER" sub="1981 · 1993" />}
        <SwingBoard k={ease(now, T6.alternating, T6.alternating + 1.8)} />
        {now > T6.weakness && now < T6.y1981 - 0.3 && (
          <L kind="overlay">
            <g opacity={1 - ease(now, T6.y1981 - 0.8, T6.y1981 - 0.3)}>
              <Mark x={FRIEND.friendX + 220} y={300} kind={now < T6.biology ? "cross" : "tick"} r={40} />
            </g>
          </L>
        )}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="A SMART, CAPABLE FRIEND…" p={box(now, D3.to, T6.toxic - 0.1)} size={44} />
        <Pill x={960} y={1000} t="TOXIC RELATIONSHIP · TOXIC WORKPLACE" p={box(now, T6.toxic, T6.leave - 0.1)} size={40} />
        <Pill x={960} y={1000} t={'"WHY DON\'T THEY JUST LEAVE?"'} p={box(now, T6.leave, T6.weakness - 0.1)} size={44} />
        <Pill x={960} y={1000} t="USUALLY NOT WEAKNESS…" p={box(now, T6.weakness, T6.biology - 0.1)} size={44} />
        <Pill x={960} y={1000} t="…IT IS BIOLOGY" p={box(now, T6.biology, T6.y1981 - 0.1)} size={46} fill="#d8ecff" />
        <Pill x={960} y={1000} t="ABUSE AND AFFECTION, ALTERNATING" p={box(now, T6.alternating, T6.attach - 0.1)} size={42} />
        <Pill x={960} y={1000} t="STRONG ATTACHMENT TO THE ONE HURTING THEM" p={box(now, T6.attach, T6.calledIt - 0.1)} size={38} fill="#ffd9d2" />
        <Pill x={960} y={112} t="TRAUMATIC BONDING" p={box(now, T6.calledIt, D4.from - 0.45)} size={50} fill={STEP_C[6]} />
      </Screen>
    </>
  );
};

// ================================================================== D · SLOT
export const SLOT_KEYS: readonly CamKey[] = [
  [D4.to, 1.0, 960, 540],
  [T6B.hooked + 0.6, 1.0, 960, 540], // (Part 7) then the reel window centred for the dive
  [SLOT_OUT.from, 1.4, SLOT.machine.x, SLOT.machine.y + 20],
];
const GLYPHS: readonly Glyph[] = ["heart", "snow", "frown", "heart", "snow", "heart", "frown"];
const reelsAt = (now: number): { g: readonly [Glyph, Glyph, Glyph]; spin: number } => {
  if (now >= T6B.warmth) return { g: ["heart", "heart", "heart"], spin: 0 }; // (Part 7) the scrap of warmth: a "win"
  if (now < T6.kindly) return { g: ["heart", "heart", "heart"], spin: 0 };
  if (now < T6.terribly) return { g: ["smile", "smile", "smile"], spin: 0 };
  if (now < T6.unpredict) return { g: ["frown", "frown", "frown"], spin: 0 };
  // unpredictable: short spins landing on mixed symbols
  const k = Math.floor((now - T6.unpredict) / 0.9);
  const ph = ((now - T6.unpredict) % 0.9) / 0.9;
  return { g: [GLYPHS[k % 7], GLYPHS[(k + 2) % 7], GLYPHS[(k + 4) % 7]], spin: ph < 0.35 ? 1 : 0 };
};
export const Slot: React.FC<{ readonly now: number }> = ({ now }) => {
  const r = reelsAt(now);
  const pull = now > T6.unpredict && now < T6B.warmth ? Math.max(0, Math.sin(((now - T6.unpredict) % 0.9) / 0.9 * Math.PI)) * (((now - T6.unpredict) % 0.9) / 0.9 < 0.35 ? 1 : 0) : 0;
  return (
    <>
      <SafeShot now={now} keys={SLOT_KEYS} worldW={1920} shot="dl-slot">
        <SlotBack />
        <Reels g={r.g} spin={r.spin} />
        <Lever pull={pull} />
        <g opacity={1 - ease(now, T6B.cold, T6B.cold + 0.6)}>
          <FlowPic n={33} now={now} at={T6.neuroSlot - 2} shape={{ kind: "rect", x: SLOT.frame.x, y: SLOT.frame.y, w: SLOT.frame.w, h: SLOT.frame.h, rx: 12 }} />
        </g>
        {now > T6B.cold && (
          <g opacity={ease(now, T6B.cold, T6B.cold + 0.6) * (1 - ease(now, T6B.warmth, T6B.warmth + 0.6))}>
            <FlowPic n={34} now={now} at={T6B.cold} shape={{ kind: "rect", x: SLOT.frame.x, y: SLOT.frame.y, w: SLOT.frame.w, h: SLOT.frame.h, rx: 12 }} />
          </g>
        )}
        {now > T6B.warmth && (
          <g opacity={ease(now, T6B.warmth, T6B.warmth + 0.6)}>
            <FlowPic n={35} now={now} at={T6B.warmth} shape={{ kind: "rect", x: SLOT.frame.x, y: SLOT.frame.y, w: SLOT.frame.w, h: SLOT.frame.h, rx: 12 }} />
          </g>
        )}
        <StressGauge k={ease(now, T6B.spike - 0.3, T6B.spike + 0.6) * (1 - 0.8 * ease(now, T6B.relief, T6B.relief + 1.0))} />
        {now > T6B.desperate && now < T6B.warmth + 0.3 && (
          <L kind="overlay">
            {[
              [600, 230],
              [1330, 260],
              [1380, 720],
            ].map(([qx, qy], i) => (
              <g key={qx} opacity={Math.min(1, pop(now, T6B.desperate + i * 0.25)) * (1 - ease(now, T6B.warmth, T6B.warmth + 0.3))}>
                <T x={qx} y={qy} t="?" size={80} c="#b23a2a" />
              </g>
            ))}
          </L>
        )}
        <HostLive now={now} x={SLOT.hostX} y={FEET} scale={HOST_S} facing={1} pose="free" rightArm={112} leftArm={22} pointer="point" mood="happy" />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="B. F. SKINNER: A VARIABLE-RATIO SCHEDULE" p={box(now, D4.to, T6.kindly - 0.1)} size={38} />
        <Pill x={960} y={1000} t="KIND EVERY DAY: SAFE AND CALM" p={box(now, T6.kindly, T6.terribly - 0.1)} size={42} fill="#d8ecff" />
        <Pill x={960} y={1000} t="TERRIBLE EVERY DAY: YOU WALK OUT" p={box(now, T6.terribly, T6.unpredict - 0.1)} size={42} />
        <Pill x={960} y={1000} t="COLD · CRUEL · …THEN SUDDENLY WARM" p={box(now, T6.unpredict, T6.neuroSlot - 0.1)} size={40} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="A NEUROLOGICAL SLOT MACHINE" p={box(now, T6.neuroSlot, T6B.cold)} size={44} fill="#fff2a8" />
        <Pill x={960} y={1000} t="COLD PHASE: CORTISOL + ADRENALINE SPIKE" p={box(now, T6B.cold + 0.1, T6B.desperate - 0.1)} size={38} fill="#d8ecff" />
        <Pill x={960} y={1000} t="DESPERATE: WHAT DID I DO WRONG?" p={box(now, T6B.desperate, T6B.warmth - 0.1)} size={42} />
        <Pill x={960} y={1000} t="A SCRAP OF WARMTH: RELIEF" p={box(now, T6B.warmth, T6B.endPain - 0.1)} size={44} fill="#ffd9e8" />
        <Pill x={960} y={1000} t="THE END OF PAIN FEELS LIKE LOVE" p={box(now, T6B.endPain, T6B.bonded - 0.1)} size={42} fill="#ffd9d2" />
        <Pill x={960} y={1000} t="HOOKED ON THE CYCLE: TENSION → RELIEF" p={box(now, T6B.bonded, SLOT_OUT.from - 0.45)} size={40} />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const cardPortal = gateRect(ASCH_KEYS, D1.from, ASCH.w, ASCH.easel.x - ASCH.easel.w / 2, ASCH.easel.y - ASCH.easel.h / 2, ASCH.easel.w, ASCH.easel.h, 12);
const brainPortal = gateCircle(MRI_KEYS, D2.from, MRI.w, MRI_GATE.x, MRI_GATE.y, MRI_GATE.r);
const door7Portal = gateRect(CF_KEYS, D3.from, CROWDF.w, CROWDF_DOOR.x, CROWDF_DOOR.y, CROWDF_DOOR.w, CROWDF_DOOR.h, 6);
const boardPortal = gateRect(FRIEND_KEYS, D4.from, FRIEND.w, FRIEND_GATE.x, FRIEND_GATE.y, FRIEND_GATE.w, FRIEND_GATE.h, 14);

export const ACT6_SCENES = [
  mkScene("dl-asch-b", ACT5_END, D1.from, Asch), // act5's room continues after the cut
  crossScene("dl-dive-card2", D1.from, D1.to, { outer: Asch, inner: Mri, portal: cardPortal }),
  mkScene("dl-mri", D1.to, D2.from, Mri),
  crossScene("dl-dive-brain", D2.from, D2.to, { outer: Mri, inner: CrowdFactory, portal: brainPortal }),
  mkScene("dl-crowdf", D2.to, D3.from, CrowdFactory),
  crossScene("dl-dive-level7", D3.from, D3.to, { outer: CrowdFactory, inner: Friend, portal: door7Portal, openAt: 0.6, flash: null }),
  mkScene("dl-friend", D3.to, D4.from, Friend),
  crossScene("dl-dive-board", D4.from, D4.to, { outer: Friend, inner: Slot, portal: boardPortal }),
  mkScene("dl-slot", D4.to, ACT6_END, Slot),
];

export const ACT6_SFX: SfxCue[] = [
  cue(D1.from + 0.05, "whoosh-soft"),
  cue(T6.berns - 0.4, "pop-small"),
  cue(T6.mri, "pop"),
  cue(T6.rotated, "click"),
  cue(T6.amygdala - 0.2, "neuron-zap", 0.45),
  cue(T6.threat - 0.2, "pop"),
  cue(D2.from + 0.05, "whoosh-soft"),
  cue(T6.manufacture, "pop-small"),
  cue(T6.manufacture + 0.3, "pop-small"),
  cue(T6.manufacture + 0.6, "pop-small"),
  cue(T6.everybody - 0.6, "pop"),
  cue(T6.nobody, "pop"),
  cue(T6.online + 0.1, "whoosh-soft", 0.6),
  cue(T6.reviews, "notification", 0.6),
  cue(T6.bots, "click"),
  cue(T6.likes, "sparkle-twinkle", 0.5),
  cue(T6.counter6 + 0.1, "whoosh-soft", 0.6),
  cue(T6.brokeAway, "pop"),
  cue(T6.p80, "ding", 0.55),
  cue(T6.holdOn, "pop-small"),
  cue(T6.level7 - 0.3, "pop"),
  cue(D3.from + 0.05, "whoosh-soft", 0.6),
  cue(T6.p80time - 0.2, "marker"),
  cue(T6.leave - 0.3, "pop"),
  cue(T6.weakness, "click"),
  cue(T6.biology, "ding", 0.55),
  cue(T6.y1981 + 0.1, "whoosh-soft", 0.6),
  cue(T6.dutton - 0.2, "pop-small"),
  cue(T6.painter - 0.2, "pop-small"),
  cue(T6.alternating, "marker"),
  cue(T6.trauma, "slam", 0.4),
  cue(D4.from + 0.05, "whoosh-soft", 0.6),
  cue(T6.kindly, "ding", 0.5),
  cue(T6.terribly, "boing", 0.35),
  cue(T6.unpredict, "clank", 0.45),
  cue(T6.unpredict + 1.8, "clank", 0.45),
  cue(T6.unpredict + 3.6, "clank", 0.45),
  cue(T6.warmth, "sparkle-twinkle", 0.45),
  cue(T6.neuroSlot, "pop"),
];
