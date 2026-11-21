// Short 3 — "Why praise from someone you love feels like pressure" (user's spec Short03ExpectationTrap; Kille et al. 2017).
// Study room: a partner's "YOU'RE AMAZING" gift turns into a CONTRACT, PRESSURE? → Waterloo card, high vs low self-esteem meters
// → kitchen: FEAR OF POSITIVE EVALUATION, the trophy turns into a bill, the crossbar ratchets up → Ethan yanks it back down
// ("I JUST GOT LUCKY") → bigger-picture zoom-out frames → end pill.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Ethan, PAL, Sam, Toon, toonHand } from "../lib/cast";
import { BAR, Crossbar, GiftBox, GOLD, Kitchen, O, SOFA, StudyCard, StudyRoom, Trophy } from "../lib/places";
import { Bubble, IconScroll } from "../lib/props";
import data from "./vo3.json";
import { CX, Captions, END_TAG, EndPill, SetView, ShortShell, Stamp, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  pressure: W.at("feel like pressure"),
  waterloo: W.at("A 2017 Waterloo"),
  cost: W.at("What does it cost"),
  researchers: W.at("Researchers asked"),
  high: W.at("People with high"),
  warmer: W.at("felt warmer"),
  low: W.at("People with low"),
  less: W.at("much less"),
  psych: W.at("Psychologists call"),
  fear: W.at("fear of positive"),
  trophy: W.at("like a trophy"),
  bill: W.at("like a bill"),
  higher: W.at("the bar is higher"),
  say: W.at("So you say"),
  lucky: W.at("I just got lucky"),
  yanking: W.at("yanking the bar"),
  human: W.at("be human"),
  same: W.at("The same team"),
  think: W.at("Think about what"),
  bigger: W.at("bigger picture"),
  tap: W.at("Tap the related"),
};
export const S3_END = W.last + END_TAG;
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Couple: React.FC<{ readonly now: number; readonly study: boolean }> = ({ now, study }) => {
  const lowPhase = study && now > T.low;
  const meter = study ? (lowPhase ? 0.12 : ease(ramp(now, T.warmer, T.warmer + 0.9))) : 0;
  const gift = !study ? popAt(now, 0.3) * (1 - ramp(now, T.pressure - 0.1, T.pressure + 0.2)) : 0;
  const scroll = !study ? popAt(now, T.pressure) : 0;
  return (
    <>
      <SetView fx={900} top="#d3e8f7" floor="#a99c8c" zoom={1.55}>
        <StudyRoom>
          <Sam x={SOFA.seats[0]} y={905} scale={1.25} sitting facing={1} expression="happy" />
          <Toon x={SOFA.seats[1]} y={905} scale={1.25} body="dress" color={PAL.lavender} hair="bob" hairColor="#5a3a22" sitting facing={-1} expression={lowPhase ? "worried" : study && now > T.high ? "happy" : "neutral"} blush={!study ? 0.6 : 0} />
          {study && meter > 0.01 && !lowPhase && <circle cx={SOFA.seats[1]} cy={680} r={150} fill="#fff1b8" opacity={0.6 * meter} />}
        </StudyRoom>
      </SetView>
      {!study && <Bubble x={CX - 120} y={250} text="YOU'RE AMAZING!" tx={CX - 180} ty={420} s={popAt(now, 0.2)} size={52} />}
      {gift > 0.01 && <GiftBox x={CX + 230} y={560} s={gift * 1.6} />}
      {scroll > 0.01 && (
        <g>
          <IconScroll x={CX + 230} y={480} s={scroll * 1.8} />
          <Txt x={CX + 230} y={620} t="CONTRACT" size={50} />
        </g>
      )}
      {!study && now > T.cost && <Stamp x={CX} y={760} t="PRESSURE?" s={popAt(now, T.cost)} size={80} />}
      {!study && now > T.waterloo && <Txt x={CX} y={130} t="2017 · WATERLOO" size={56} c={PAL.navy} />}
      {study && (
        <g transform={`translate(${CX} 140) scale(${popAt(now, T.researchers + 0.2) * 0.95}) translate(${-CX} -140)`}>
          <StudyCard x={CX} y={140} badge="2017 · UNIV. OF WATERLOO" title="PARTNER COMPLIMENTS" line="Kille, Eibach, Wood & Holmes" w={860} />
        </g>
      )}
      {study && now > T.high && (
        <g {...O} strokeWidth={3}>
          <rect x={CX - 330} y={460} width={660} height={170} rx={24} fill={PAL.paper} />
          <Txt x={CX} y={515} t={lowPhase ? "LOW SELF-ESTEEM" : "HIGH SELF-ESTEEM"} size={42} c={lowPhase ? PAL.coral : PAL.blue} />
          <rect x={CX - 280} y={545} width={560} height={44} rx={14} fill={PAL.cream} />
          <rect x={CX - 280} y={545} width={Math.max(14, 560 * meter)} height={44} rx={14} fill={PAL.good} />
          <Txt x={CX} y={622} t={lowPhase && now > T.less ? "BARELY LANDS" : "FEELS SECURE"} size={30} />
        </g>
      )}
    </>
  );
};

const KitchenBar: React.FC<{ readonly now: number; readonly pull: boolean }> = ({ now, pull }) => {
  const level = pull ? lerp(0.9, 0.05, ease(ramp(now, T.yanking, T.yanking + 0.8))) : (now > T.trophy ? 0.35 : 0.1) + (now > T.bill ? 0.25 : 0) + (now > T.higher ? 0.3 : 0);
  const text = pull ? (now > T.yanking + 0.6 ? "LEVEL 1: NORMAL" : "LEVEL 99") : now > T.higher ? "LEVEL 99" : now > T.bill ? "LEVEL 50" : "LEVEL 1";
  const ex = (BAR.x1 + BAR.x2) / 2;
  const hand = toonHand(ex, 905, 1.4, -1, 160);
  const by = 400 - level * 260;
  const morph = ramp(now, T.bill, T.bill + 0.4);
  return (
    <>
      <SetView fx={ex - 120} top="#ffe2c2" floor="#c2a07c" zoom={1.5}>
        <Kitchen>
          <Crossbar x1={BAR.x1} x2={BAR.x2} level={level} text={!pull && now < T.trophy ? undefined : text} />
          <Ethan x={ex} y={905} scale={1.4} facing={-1} badge={false} expression={pull ? (now > T.human ? "happy" : "neutral") : "worried"} leftArm={pull && now > T.lucky ? 160 : 12} />
          {pull && now > T.lucky && <path d={`M ${ex - 30} ${by + 9} Q ${ex - 60} ${(by + hand.y) / 2} ${hand.x} ${hand.y}`} stroke="#c9a46a" strokeWidth={7} fill="none" />}
        </Kitchen>
      </SetView>
      {!pull && (
        <g transform={`translate(${CX} 40) scale(${popAt(now, T.fear) * 0.9 * (1 - ramp(now, T.trophy - 0.3, T.trophy))}) translate(${-CX} -40)`}>
          <StudyCard x={CX} y={40} badge="WEEKS ET AL. 2008" title="FEAR OF POSITIVE EVALUATION" w={900} accent={PAL.coral} />
        </g>
      )}
      {!pull && now > T.trophy && (
        <g transform="translate(250 620)">
          <g opacity={1 - morph}>
            <Trophy x={0} y={80} s={1.5} label="PRAISE" shine={0.6} />
          </g>
          <g opacity={morph} {...O} strokeWidth={3}>
            <rect x={-120} y={-120} width={240} height={250} rx={8} fill={PAL.paper} />
            <Txt y={-66} t="BILL" size={50} />
            <path d="M -80 -30 L 80 -30 M -80 10 L 80 10 M -80 50 L 30 50" strokeWidth={3} />
            <Txt y={110} t="DUE: NEXT TIME" size={28} c={PAL.bad} />
          </g>
        </g>
      )}
      {pull && now > T.lucky - 0.3 && now < T.human && <Bubble x={CX - 140} y={330} text={`"I JUST GOT LUCKY"`} tx={CX - 20} ty={560} s={popAt(now, T.lucky - 0.3)} size={50} />}
      {pull && now > T.human && <Stamp x={CX} y={330} t="ALLOWED TO BE HUMAN" s={popAt(now, T.human)} size={50} color={PAL.blue} />}
    </>
  );
};

const Bigger: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <rect width={1080} height={1920} fill="#e6f2ec" stroke="none" />
    <Txt x={CX} y={220} t="THE FIX" size={90} c={PAL.navy} />
    <Txt x={CX} y={320} t="THINK BIGGER PICTURE" size={60} c={PAL.plum} />
    <g transform={`translate(${CX} 800)`} {...O}>
      {[0.4, 0.7, 1].map((k, i) => {
        const g = ease(ramp(now, T.think + i * 0.4, T.think + i * 0.4 + 0.4));
        return <rect key={k} x={-400 * k} y={-300 * k} width={800 * k} height={600 * k} rx={20} fill="none" stroke={[PAL.coral, PAL.mustard, PAL.blue][i]} strokeWidth={10} opacity={g} />;
      })}
      <circle r={36} fill={GOLD} />
    </g>
    <Txt x={CX} y={1200} t="WHAT DOES IT SAY ABOUT YOU?" size={44} />
  </>
);

export const Short3: React.FC = () => (
  <ShortShell voice="audio/bf-short3.wav" cues={S3_SFX} bg="#d3e8f7">
    {(now) => {
      const flash = Math.max(0, ...[T.researchers, T.psych, T.say, T.same].map((c) => 1 - Math.abs(now - c) / 0.18)) * 0.8;
      return (
        <>
          {now < T.researchers ? <Couple now={now} study={false} /> : now < T.psych ? <Couple now={now} study /> : now < T.say ? <KitchenBar now={now} pull={false} /> : now < T.same ? <KitchenBar now={now} pull /> : <Bigger now={now} />}
          {flash > 0 && <rect width={1080} height={1920} fill={PAL.paper} opacity={flash} stroke="none" />}
          <EndPill now={now} from={T.tap + 0.3} text="THE 2-SECOND TRICK" color={PAL.blue} />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} />
        </>
      );
    }}
  </ShortShell>
);

export const S3_SFX: SfxCue[] = [
  { at: 0.2, name: "pop" },
  { at: 0.3, name: "sparkle-synth" },
  { at: T.pressure, name: "swipe" },
  { at: T.waterloo, name: "pop-small" },
  { at: T.cost, name: "thud-synth" },
  { at: T.researchers, name: "whoosh" },
  { at: T.researchers + 0.2, name: "swipe" },
  { at: T.warmer, name: "heavenly-shimmer" },
  { at: T.low, name: "pop-small" },
  { at: T.less, name: "boing", gain: 0.5 },
  { at: T.psych, name: "whoosh" },
  { at: T.fear, name: "swipe" },
  { at: T.trophy, name: "clank" },
  { at: T.bill, name: "cash-register", gain: 0.6, len: 1.0 },
  { at: T.higher, name: "clank" },
  { at: T.say, name: "whoosh" },
  { at: T.lucky - 0.3, name: "pop" },
  { at: T.yanking, name: "whoosh" },
  { at: T.yanking + 0.8, name: "thud-synth" },
  { at: T.human, name: "ding" },
  { at: T.same, name: "whoosh" },
  { at: T.think, name: "pop-small" },
  { at: T.think + 0.4, name: "pop-small" },
  { at: T.think + 0.8, name: "pop-small" },
  { at: T.bigger, name: "heavenly-shimmer" },
  { at: T.tap + 0.3, name: "ding" },
  { at: T.tap + 0.6, name: "pop" },
];
