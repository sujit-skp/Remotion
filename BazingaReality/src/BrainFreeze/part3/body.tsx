// Part 3 · Switch 2 — the contract (~3:47 → before "So far, the brain" ~5:33).
// K1 kitchen (dinner party, evening): gift → CONTRACT, SWITCH 2 tag; Sam bites the cake, "BEST CAKE EVER!"; a spark of pride;
//    the Brain's inset with a clipboard; the crossbar ratchets LEVEL 1 → 50 → 99.
// W  Waterloo study room: study card, a couple on the sofa, the compliment lands (high self-esteem) / bounces off (low);
//    FEAR OF POSITIVE EVALUATION (Weeks); judged well ⚠ / judged badly ⚠; trophy → bill "DUE: NEXT TIME".
// K2 kitchen: the pedestal grows under Ethan; "Oh, stop, I just used a box mix" → he yanks the bar back down; SWITCH 2 ✓.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrWoman, Ethan, NameTag, PAL, Sam, Toon, toonHand } from "../lib/cast";
import { BAR, Cam04, Clipboard, COUNTER, Crossbar, GiftBox, GOLD, Kitchen, Label, O, SOFA, Stage04, StudyCard, StudyRoom, Trophy } from "../lib/places";
import { Bubble, IconScroll, Note } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART2_END } from "../part2/body";

export const PART3_START = PART2_END;
export const PART3_END = (endOf("human next time") + at("So far, the brain")) / 2;

const T = {
  wait: at("But wait", PART3_START),
  knows: at("Ethan knows", PART3_START),
  trusts: at("someone he trusts", PART3_START),
  drops: at("stomach still drops", PART3_START),
  two: at("That's switch two", PART3_START),
  gift: at("from a gift", PART3_START),
  contract: at("into a contract", PART3_START),
  imagine: at("Imagine Ethan bakes", PART3_START),
  party: at("dinner party", PART3_START),
  sam: at("His friend Sam", PART3_START),
  bite: at("one bite", PART3_START),
  best: at("This is the best", PART3_START),
  half: at("For about half a second", PART3_START),
  spark: at("spark of pride", PART3_START),
  clipboard: at("pulls out a clipboard", PART3_START),
  math: at("scary math", PART3_START),
  ohNo: at("Oh no", PART3_START),
  guy: at("the guy who makes", PART3_START),
  month: at("next month", PART3_START),
  dry: at("comes out dry", PART3_START),
  fluke: at("today was a fluke", PART3_START),
  researchers: at("Researchers at the University of Waterloo", PART3_START),
  wood: at("Joanne Wood", PART3_START),
  relationships: at("real relationships", PART3_START),
  remember: at("They asked people to remember", PART3_START),
  measured: at("measured how they felt", PART3_START),
  high: at("People with high self-esteem", PART3_START),
  warmer: at("felt warmer", PART3_START),
  low: at("But people with low", PART3_START),
  barely: at("It barely landed", PART3_START),
  weeks: at("Justin Weeks", PART3_START),
  fear: at("Fear of positive evaluation", PART3_START),
  judgedWell: at("judged well", PART3_START),
  badly: at("Not just badly", PART3_START),
  anxiety: at("social anxiety", PART3_START),
  withFear: at("With this fear", PART3_START),
  trophy: at("like a trophy", PART3_START),
  bill: at("like a bill", PART3_START),
  higher: at("And the higher", PART3_START),
  pedestal: at("builds your pedestal", PART3_START),
  fall: at("farther you can fall", PART3_START),
  says: at("So when Ethan says", PART3_START),
  boxMix: at("I just used a box mix", PART3_START),
  insulting: at("isn't insulting", PART3_START),
  managing: at("managing expectations", PART3_START),
  yanking: at("yanking that bar", PART3_START),
  human: at("allowed to be human", PART3_START),
  humanEnd: endOf("human next time", PART3_START),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const W0 = T.researchers; // kitchen → study room
const K2 = T.higher; // study room → kitchen
const EX = (BAR.x1 + BAR.x2) / 2; // Ethan under the bar
const SX = COUNTER.x + 330; // Sam

// The Brain's little inset window (top-left, over the dusk window): clipboard + scary math.
const BrainInset: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.clipboard);
  const out = 1 - ramp(now, W0 - 0.5, W0);
  if (s < 0.01 || out <= 0) return null;
  const lines = [T.guy, T.month, T.dry].map((t) => ramp(now, t, t + 0.4));
  return (
    <g transform={`translate(490 320) scale(${s * 0.92})`} opacity={out}>
      <rect x={-260} y={-190} width={520} height={360} rx={26} fill="#f7d6e4" {...O} strokeWidth={3} />
      <Label x={0} y={-140} text="INSIDE ETHAN'S HEAD" size={30} color={PAL.navy} />
      <Brain x={-120} y={150} scale={0.55} mood={now > T.ohNo ? "scared" : "worried"} leftArm={20} rightArm={70} />
      <g transform="translate(-40 60)">
        <Clipboard s={1.1} />
      </g>
      <g>
        {["+1 CAKE", "NEXT MONTH?", "DRY = FLUKE"].map((t, i) => (
          <g key={t} opacity={lines[i]}>
            <Label x={130} y={-70 + i * 60} text={t} size={30} color={i === 2 ? PAL.bad : PAL.navy} font={HAND_FONT} />
          </g>
        ))}
      </g>
    </g>
  );
};

const KitchenShot: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  // crossbar level: K1 ratchets 0 → 0.45 → 0.9 ; K2 stays high, then is yanked back down
  const level = second
    ? lerp(0.9, 0.05, ease(ramp(now, T.yanking, T.yanking + 0.8)))
    : (now > T.ohNo ? 0.08 : 0) + (now > T.month ? 0.4 : 0) + (now > T.fluke ? 0.42 : 0);
  const barText = second
    ? now > T.yanking + 0.6
      ? "LEVEL 1: NORMAL HUMAN"
      : "LEVEL 99: MASTER BAKER"
    : now > T.fluke
      ? "LEVEL 99: MASTER BAKER"
      : now > T.month
        ? "LEVEL 50: GREAT BAKER"
        : now > T.ohNo
          ? "LEVEL 1: NORMAL HUMAN"
          : undefined;
  const barOn = second || now > T.ohNo;
  // pedestal (K2): grows under Ethan, then drops when he pulls the bar down
  const ped = second ? ease(ramp(now, T.pedestal, T.pedestal + 0.8)) * (1 - ease(ramp(now, T.yanking, T.yanking + 0.8))) : 0;
  const lift = ped * 150;
  const pulling = second && now > T.managing;
  const hand = toonHand(EX, 905 - lift, 1.4, -1, 160);
  const by = 400 - level * 260;
  const bite = second || now > T.bite + 0.2;
  const gift = !second ? popAt(now, T.gift) * (1 - ramp(now, T.contract, T.contract + 0.3)) : 0;
  const scroll = !second ? popAt(now, T.contract) * (1 - ramp(now, T.imagine, T.imagine + 0.4)) : 0;
  const ethanExpr = second ? (now > T.human ? "happy" : now > T.fall ? "worried" : "neutral") : now < T.spark ? "neutral" : now < T.half + 1.6 ? "happy" : "worried";
  const samIn = second ? 1 : ease(ramp(now, T.sam - 0.6, T.sam + 0.4));
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [K2, 1.1, 1240, 520],
              [T.says, 1.0, 960, 540],
              [PART3_END, 1.0, 960, 540],
            ]
          : [
              [PART3_START, 1.2, 1150, 560],
              [T.two, 1.2, 1150, 560],
              [T.imagine, 1.0, 960, 540],
              [T.clipboard, 1.0, 960, 540],
              [T.fluke + 0.6, 1.08, 1250, 480],
              [W0, 1.08, 1250, 480],
            ]
      }
    >
      <Kitchen bite={bite}>
        {barOn && <Crossbar x1={BAR.x1} x2={BAR.x2} level={level} text={barText} />}
        {/* pedestal */}
        {ped > 0.01 && (
          <g {...O}>
            <rect x={EX - 110} y={905 - lift} width={220} height={lift} fill={PAL.lavender} />
            <rect x={EX - 125} y={905 - lift - 14} width={250} height={18} rx={6} fill={PAL.plum} />
          </g>
        )}
        <Sam x={lerp(-150, SX, samIn)} y={905} scale={1.4} expression={now > T.best ? "happy" : "neutral"} facing={1} walkPhase={samIn > 0 && samIn < 1 ? now * 8 : undefined} leftArm={15} rightArm={15} />
        <Ethan x={EX} y={905 - lift} scale={1.4} facing={-1} badge={false} expression={ethanExpr} blush={second && now > T.says && now < T.yanking ? 0.7 : 0} leftArm={pulling ? 160 : 12} rightArm={pulling ? 30 : 12} />
        {pulling && <path d={`M ${EX - 30} ${by + 9} Q ${EX - 60} ${(by + hand.y) / 2} ${hand.x} ${hand.y}`} stroke="#c9a46a" strokeWidth={7} fill="none" />}
        {pulling && <Note x={EX - 420} y={300} text="JUST A BOX MIX" s={popAt(now, T.managing)} color={PAL.woodDark} />}
        {/* gift → contract */}
        {gift > 0.01 && <GiftBox x={EX + 240} y={420} s={gift * 1.2} label="COMPLIMENT" />}
        {scroll > 0.01 && (
          <g>
            <IconScroll x={EX + 240} y={340} s={scroll * 1.5} />
            <Label x={EX + 240} y={460} text="CONTRACT" size={40} color={PAL.navy} />
          </g>
        )}
        {!second && now > T.trusts && now < T.two + 0.2 && <Note x={EX} y={300} text="STOMACH DROPS" s={popAt(now, T.drops)} color={PAL.bad} />}
        {!second && now > T.best - 0.2 && now < T.clipboard && <Bubble x={SX - 30} y={250} text="BEST CAKE EVER!" tx={SX} ty={360} s={popAt(now, T.best - 0.2)} />}
        {!second && now > T.spark && now < T.clipboard + 0.3 && (
          <g transform={`translate(${EX + 60} 330) scale(${popAt(now, T.spark)}) rotate(${now * 60})`}>
            <path d="M 0 -40 L 10 -10 L 40 0 L 10 10 L 0 40 L -10 10 L -40 0 L -10 -10 Z" fill={GOLD} {...O} />
          </g>
        )}
        {second && now > T.boxMix - 0.3 && now < T.managing && <Bubble x={EX - 420} y={270} text={`"OH, STOP. JUST A BOX MIX"`} tx={EX - 60} ty={905 - lift - 400} s={popAt(now, T.boxMix - 0.3)} size={32} />}
        {second && now > T.fall && now < T.says && <Note x={EX - 430} y={250} text="FARTHER TO FALL" s={popAt(now, T.fall)} color={PAL.bad} />}
      </Kitchen>
      {!second && <BrainInset now={now} />}
    </Cam04>
  );
};

// ---------------- W · Waterloo study room ----------------
const Partner: React.FC<{ readonly x: number; readonly facing: 1 | -1; readonly expr: "happy" | "neutral" | "worried"; readonly glow?: number }> = ({ x, facing, expr, glow = 0 }) => (
  <>
    {glow > 0.01 && <circle cx={x} cy={680} r={150} fill="#fff1b8" opacity={0.7 * glow} />}
    <Toon x={x} y={905} scale={1.25} body="dress" color={PAL.lavender} hair="bob" hairColor="#5a3a22" earrings={PAL.plum} sitting facing={facing} expression={expr} />
  </>
);
const StudyShot: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = popAt(now, T.researchers + 0.3) * (1 - ramp(now, T.remember, T.remember + 0.4));
  const lowPhase = now > T.low;
  // compliment heart travels from him to her; low self-esteem: it bounces off a thin glass shield
  const fly = ease(ramp(now, T.remember + 0.6, T.remember + 1.6));
  const bounce = lowPhase ? ease(ramp(now, T.low + 0.8, T.low + 1.5)) : 0;
  const hx = lerp(SOFA.seats[0] + 60, SOFA.seats[1] - 70, lowPhase ? Math.min(1, ramp(now, T.low + 0.2, T.low + 0.8) * 1) - bounce * 0.7 : fly);
  const hy = 520 - Math.sin((lowPhase ? ramp(now, T.low + 0.2, T.low + 1.5) : fly) * Math.PI) * 60;
  const heartOn = now > T.remember + 0.6 && now < T.weeks;
  const meter = lowPhase ? 0.12 * ramp(now, T.low + 1.0, T.low + 1.6) : ease(ramp(now, T.warmer, T.warmer + 1.0));
  const fearCard = popAt(now, T.fear) * (1 - ramp(now, T.withFear, T.withFear + 0.4));
  const signs = [popAt(now, T.judgedWell), popAt(now, T.badly)];
  const morph = ramp(now, T.bill, T.bill + 0.5);
  return (
    <Cam04
      now={now}
      keys={[
        [W0, 1.0, 960, 540],
        [T.high, 1.0, 960, 540],
      ]}
    >
      <StudyRoom>
        <Toon x={SOFA.seats[0]} y={905} scale={1.25} body="shirt" color={PAL.orange} trousers="#4a4e69" hair="short" hairColor="#1f1a17" sitting facing={1} expression="happy" />
        <Partner x={SOFA.seats[1]} facing={-1} expr={lowPhase ? (now > T.barely ? "worried" : "neutral") : now > T.high ? "happy" : "neutral"} glow={!lowPhase ? meter : 0} />
        {lowPhase && now < T.weeks && (
          <path d={`M ${SOFA.seats[1] - 100} 420 Q ${SOFA.seats[1] - 130} 560 ${SOFA.seats[1] - 100} 700`} stroke={PAL.sky} strokeWidth={10} fill="none" opacity={0.8 * ramp(now, T.low, T.low + 0.4)} />
        )}
        {heartOn && (
          <g transform={`translate(${hx} ${hy})`}>
            <path d="M 0 22 C -44 -6 -30 -42 0 -20 C 30 -42 44 -6 0 22 Z" fill={PAL.coral} {...O} />
          </g>
        )}
        <DrWoman x={1720} y={905} scale={1.25} expression="happy" facing={-1} />
        <NameTag x={1720} y={380} name="JOANNE WOOD" font={HAND_FONT} />
        {/* meter: how secure the compliment made her feel */}
        {now > T.high && now < T.weeks && (
          <g {...O}>
            <rect x={1420} y={150} width={420} height={160} rx={20} fill={PAL.paper} />
            <Label x={1630} y={200} text={lowPhase ? "LOW SELF-ESTEEM" : "HIGH SELF-ESTEEM"} size={30} color={lowPhase ? PAL.coral : PAL.blue} />
            <rect x={1460} y={230} width={340} height={36} rx={12} fill={PAL.cream} />
            <rect x={1460} y={230} width={Math.max(12, 340 * meter)} height={36} rx={12} fill={PAL.good} />
            <Label x={1630} y={292} text="FEELS SECURE" size={26} color={PAL.navy} />
          </g>
        )}
      </StudyRoom>
      {card > 0.01 && (
        <g transform={`translate(960 70) scale(${card}) translate(-960 -70)`}>
          <StudyCard x={960} y={70} badge="2017 · UNIVERSITY OF WATERLOO" title="KILLE, EIBACH, WOOD & HOLMES" line="compliments from a partner" w={940} />
        </g>
      )}
      {now > T.remember && now < T.high && <Note x={1250} y={300} text="REMEMBER A COMPLIMENT" s={popAt(now, T.remember)} />}
      {fearCard > 0.01 && (
        <g transform={`translate(960 70) scale(${fearCard}) translate(-960 -70)`}>
          <StudyCard x={960} y={70} badge="2008 · JUSTIN WEEKS ET AL." title="FEAR OF POSITIVE EVALUATION" line={now > T.anxiety ? "linked to social anxiety" : undefined} w={940} accent={PAL.coral} />
        </g>
      )}
      {now > T.judgedWell && now < T.withFear + 0.4 && (
        <g opacity={1 - ramp(now, T.withFear, T.withFear + 0.4)}>
          {[0, 1].map((i) => (
            <g key={i} transform={`translate(${i ? 1270 : 500} 400) scale(${signs[i] * 0.8})`} {...O}>
              <path d="M -110 60 L 0 -90 L 110 60 Z" fill={PAL.mustard} />
              <Label x={0} y={30} text="!" size={70} color={PAL.ink} />
              <Label x={0} y={110} text={i === 0 ? "JUDGED WELL" : "JUDGED BADLY"} size={32} color={PAL.navy} />
            </g>
          ))}
        </g>
      )}
      {now > T.withFear && (
        <g transform={`translate(960 330) scale(${popAt(now, T.withFear)})`} {...O}>
          <rect x={-300} y={-200} width={600} height={400} rx={26} fill={PAL.paper} strokeWidth={3} />
          <g opacity={1 - morph}>
            <Trophy x={0} y={90} s={1.4} label="PRAISE" shine={0.6} />
            <Label x={0} y={160} text="A TROPHY?" size={38} color={PAL.blue} />
          </g>
          <g opacity={morph}>
            <rect x={-130} y={-150} width={260} height={250} rx={8} fill="#fffdf6" />
            <Label x={0} y={-100} text="BILL" size={44} color={PAL.navy} />
            <path d="M -90 -60 L 90 -60 M -90 -20 L 90 -20 M -90 20 L 40 20" strokeWidth={3} />
            <Label x={0} y={80} text="DUE: NEXT TIME" size={32} color={PAL.bad} />
            <Label x={0} y={160} text="A BILL" size={38} color={PAL.coral} />
          </g>
        </g>
      )}
    </Cam04>
  );
};

export const Body3: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, ...[W0, K2].map((c) => 1 - Math.abs(now - c) / 0.2)) * 0.8;
  return (
    <Stage04>
      {now < W0 ? <KitchenShot now={now} second={false} /> : now < K2 ? <StudyShot now={now} /> : <KitchenShot now={now} second />}
      {now > T.two && now < T.imagine && (
        <g transform={`translate(960 110) scale(${popAt(now, T.two)})`} {...O}>
          <rect x={-180} y={-46} width={360} height={92} rx={20} fill={PAL.coral} />
          <Label x={0} y={16} text="SWITCH 2" size={48} color={PAL.paper} />
        </g>
      )}
      {now > T.human && (
        <g transform={`translate(960 110) scale(${popAt(now, T.human)})`} {...O}>
          <rect x={-200} y={-46} width={400} height={92} rx={20} fill={PAL.good} />
          <Label x={0} y={16} text="SWITCH 2 ✓" size={48} color={PAL.paper} />
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY3_SFX: SfxCue[] = [
  { at: T.wait, name: "whoosh-soft" },
  { at: T.drops, name: "boing", gain: 0.5 },
  { at: T.two, name: "pop" },
  { at: T.gift, name: "sparkle-synth" },
  { at: T.contract, name: "swipe" },
  { at: T.imagine, name: "whoosh" },
  { at: T.sam - 0.6, name: "footsteps", len: 1.0 },
  { at: T.bite, name: "crunch-synth" },
  { at: T.best - 0.2, name: "pop" },
  { at: T.spark, name: "ding" },
  { at: T.clipboard, name: "pop" },
  { at: T.guy, name: "marker", len: 0.6 },
  { at: T.ohNo, name: "click" },
  { at: T.month, name: "click" },
  { at: T.month + 0.08, name: "clank" },
  { at: T.dry, name: "marker", len: 0.6 },
  { at: T.fluke, name: "click" },
  { at: T.fluke + 0.08, name: "clank" },
  { at: W0, name: "whoosh" },
  { at: T.researchers + 0.3, name: "swipe" },
  { at: T.wood, name: "pop-small" },
  { at: T.remember, name: "pop-small" },
  { at: T.remember + 0.6, name: "whoosh-soft" },
  { at: T.warmer, name: "heavenly-shimmer" },
  { at: T.low + 0.2, name: "whoosh-soft" },
  { at: T.low + 0.8, name: "boing", gain: 0.5 },
  { at: T.fear, name: "swipe" },
  { at: T.judgedWell, name: "pop" },
  { at: T.badly, name: "pop" },
  { at: T.anxiety, name: "pop-small" },
  { at: T.withFear, name: "swipe" },
  { at: T.bill, name: "cash-register", gain: 0.6, len: 1.0 },
  { at: K2, name: "whoosh" },
  { at: T.pedestal, name: "stone-grind", gain: 0.5, len: 0.9 },
  { at: T.fall, name: "pop-small" },
  { at: T.boxMix - 0.3, name: "pop" },
  { at: T.managing, name: "swipe" },
  { at: T.yanking, name: "whoosh" },
  { at: T.yanking + 0.8, name: "thud-synth" },
  { at: T.human, name: "heavenly-shimmer" },
];
