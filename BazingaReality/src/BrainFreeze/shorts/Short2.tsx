// Short 2 — "The compliment sandwich" (user's spec Short02ComplimentSandwich; Brummelman 2014).
// Control room: the "YOU'RE SO SMART…" bun floats in, the Brain straps on its helmet, BUT…? → childhood kitchen flashback:
// "SO SMART…" → "…BUT THIS GRADE" → control room: the sandwich stacks, NICE WORDS → the BUT anvil drops → kitchen: 2014 card,
// the kid walks to the EASY door → office today: "GREAT JOB." with no but, helmet off, NO BUT ✓ → end pill.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Parent, Rachel, YoungEthan } from "../lib/cast";
import { BrainHelmet, ChildKitchen, ControlRoom, KID_TABLE, O, Office, StudyCard } from "../lib/places";
import { Bubble } from "../lib/props";
import data from "./vo2.json";
import { CX, Captions, END_TAG, EndPill, SetView, ShortShell, Stamp, Txt, Word, captionChunks, makeWords } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const CHUNKS = captionChunks(WORDS);
const T = {
  flinch: W.at("flinch"),
  waiting: W.at("is waiting"),
  but: W.at("the but"),
  growing: W.at("Growing up"),
  criticize: W.at("criticize you"),
  withC: W.at("With a compliment"),
  smart: W.at("such a smart kid"),
  grade: W.at("but this grade"),
  managers: W.at("Managers even"),
  sandwich: W.at("compliment sandwich"),
  often: W.at("Do that often"),
  kind: W.at("Kind words mean"),
  bad: W.at("something bad"),
  y2014: W.at("And a 2014"),
  backfire: W.at("can backfire"),
  kids: W.at("Kids with low"),
  avoided: W.at("avoided challenges"),
  next: W.at("Next time"),
  land: W.at("compliment land"),
  noBut: W.at("no but attached"),
  tap: W.at("Tap the related"),
};
export const S2_END = W.last + END_TAG;
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const Bun: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly top?: boolean; readonly text?: string }> = ({ x, y, s = 1, top = true, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={3}>
    <path d={top ? "M -200 26 Q -200 -90 0 -96 Q 200 -90 200 26 Z" : "M -200 -12 L 200 -12 Q 200 36 150 42 L -150 42 Q -200 36 -200 -12 Z"} fill="#e9b85c" />
    {text && <Txt y={top ? 4 : 22} t={text} size={text.length > 12 ? 30 : 38} />}
  </g>
);
const Anvil: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(1.5)`} {...O} strokeWidth={2.4}>
    <path d="M -130 -60 L 110 -60 Q 150 -60 160 -36 L 60 -30 L 50 0 L 90 40 L -90 40 L -50 0 L -60 -30 L -130 -30 Z" fill="#6d6875" />
    <Txt y={-36} t="BUT" size={34} c={PAL.paper} />
  </g>
);

const Room: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const helmet = second ? 1 : popAt(now, T.waiting);
  const bunIn = second ? 1 : ease(ramp(now, 0.2, 1.4));
  const stack = second ? [T.sandwich - 0.4, T.sandwich - 0.1, T.sandwich + 0.2].map((t) => ease(ramp(now, t, t + 0.35))) : [0, 0, 0];
  const anvil = second ? ease(ramp(now, T.bad - 0.2, T.bad + 0.2)) : 0;
  const nice = second && now > T.kind;
  return (
    <>
      <SetView fx={860} top="#f7d6e4" floor="#d9a7bf" zoom={1.5}>
        <ControlRoom alarm={!second && now > T.but ? 0.5 : 0}>
          <Brain x={860} y={905} scale={1.15} mood={now > T.flinch ? "scared" : "worried"} leftArm={25} rightArm={25} />
          <g transform={`translate(860 ${905 - (1 - helmet) * 200}) scale(1.15)`} opacity={Math.min(1, helmet * 2)}>
            <BrainHelmet />
          </g>
        </ControlRoom>
      </SetView>
      {!second && <Bun x={CX} y={lerp(-120, 400, bunIn) + Math.sin(now * 2) * 6} s={1.5} text="YOU'RE SO SMART..." />}
      {!second && now > T.but && <Stamp x={CX} y={660} t="BUT...?" s={popAt(now, T.but)} size={90} />}
      {second && !nice && (
        <>
          <Bun x={CX} y={lerp(-120, 300, stack[0])} text="PRAISE" />
          <g transform={`translate(${CX} ${lerp(-120, 370, stack[1])})`} {...O} strokeWidth={3}>
            <rect x={-200} y={-32} width={400} height={64} rx={14} fill="#a6574b" />
            <Txt y={14} t="CRITICISM" size={40} c={PAL.paper} />
          </g>
          <Bun x={CX} y={lerp(-120, 430, stack[2])} top={false} text="PRAISE" />
          {now > T.sandwich && <Txt x={CX} y={560} t="THE COMPLIMENT SANDWICH" size={50} />}
        </>
      )}
      {nice && (
        <>
          <Bun x={CX} y={460} text="NICE WORDS" />
          {anvil > 0 && <Anvil x={CX} y={lerp(-200, 380, anvil)} />}
          {now > T.bad + 0.3 && <Txt x={CX} y={640} t="= SOMETHING BAD" size={56} c={PAL.bad} />}
        </>
      )}
    </>
  );
};

const DOOR = { easy: 1110, hard: 1330 };
const Kid: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const walk = second ? ease(ramp(now, T.avoided - 0.4, T.avoided + 1.0)) : 0;
  const kx = lerp(second ? 860 : KID_TABLE.x - 120, DOOR.easy - 160, walk);
  return (
    <>
      <SetView fx={second ? 1110 : 1050} top="#fdebc8" floor="#d4b48c" zoom={1.15}>
        <ChildKitchen frame={0}>
          {second && (
            <g {...O}>
              <rect x={DOOR.easy - 90} y={560} width={180} height={345} rx={10} fill={PAL.sky} />
              <rect x={DOOR.hard - 90} y={460} width={180} height={445} rx={10} fill={PAL.orange} />
            </g>
          )}
          {!second && <Parent x={KID_TABLE.x + 420} y={905} scale={1.45} facing={-1} expression={now > T.grade ? "angry" : "happy"} leftArm={40} />}
          <YoungEthan x={kx} y={905} scale={1.3} expression={second ? "worried" : now > T.grade ? "sad" : now > T.smart ? "happy" : "neutral"} walkPhase={walk > 0 && walk < 1 ? now * 8 : undefined} />
        </ChildKitchen>
      </SetView>
      {!second && now > T.smart && now < T.grade && <Bubble x={CX + 140} y={520} text="SO SMART..." tx={CX + 270} ty={650} s={popAt(now, T.smart)} size={50} />}
      {!second && now > T.grade && <Bubble x={CX + 100} y={520} text="...BUT THIS GRADE" tx={CX + 270} ty={650} s={popAt(now, T.grade)} size={50} color={PAL.coral} />}
      {!second && <Txt x={CX} y={150} t="FLASHBACK" size={46} c={PAL.plum} />}
      {second && (
        <g transform={`translate(${CX} 170) scale(${popAt(now, T.y2014 + 0.3) * 0.95}) translate(${-CX} -170)`}>
          <StudyCard x={CX} y={170} badge="2014 · PNAS · BRUMMELMAN" title="INFLATED PRAISE" line={now > T.kids ? "low self-esteem kids avoided challenges" : undefined} w={860} accent={PAL.plum} />
        </g>
      )}
      {second && now > T.avoided && (
        <>
          <Txt x={500} y={880} t="EASY" size={58} c={PAL.blue} />
          <Txt x={753} y={765} t="HARD" size={58} c={PAL.coral} />
        </>
      )}
    </>
  );
};

const Today: React.FC<{ readonly now: number }> = ({ now }) => {
  return (
    <>
      <SetView fx={1120} top="#cfeee0" floor="#b9a58c" zoom={1.55}>
        <Office slide="Q3 PLAN" ticks={12}>
          <Rachel x={1330} y={905} scale={1.45} facing={-1} expression="happy" leftArm={30} />
          <Ethan x={900} y={905} scale={1.45} expression={now > T.land ? "happy" : "neutral"} />
        </Office>
      </SetView>
      <Bubble x={CX + 140} y={210} text="GREAT JOB." tx={CX + 220} ty={380} s={popAt(now, T.next)} size={60} />
      {now > T.noBut && <Stamp x={CX - 120} y={420} t="NO BUT ✓" s={popAt(now, T.noBut)} size={74} color={PAL.blue} />}
    </>
  );
};

export const Short2: React.FC = () => (
  <ShortShell voice="audio/bf-short2.wav" cues={S2_SFX} bg="#f7d6e4">
    {(now) => {
      const flash = Math.max(0, ...[T.growing, T.managers, T.y2014, T.next].map((c) => 1 - Math.abs(now - c) / 0.18)) * 0.8;
      return (
        <>
          {now < T.growing ? <Room now={now} second={false} /> : now < T.managers ? <Kid now={now} second={false} /> : now < T.y2014 ? <Room now={now} second /> : now < T.next ? <Kid now={now} second /> : <Today now={now} />}
          {flash > 0 && <rect width={1080} height={1920} fill={PAL.paper} opacity={flash} stroke="none" />}
          <EndPill now={now} from={T.tap + 0.3} text="SWITCH THE ALARM OFF" color={PAL.teal} />
          <Captions now={now} words={WORDS} chunks={CHUNKS} stopAt={T.tap + 0.3} />
        </>
      );
    }}
  </ShortShell>
);

export const S2_SFX: SfxCue[] = [
  { at: 0.2, name: "heavenly-shimmer" },
  { at: T.waiting, name: "clank" },
  { at: T.but, name: "thud-synth" },
  { at: T.growing, name: "whoosh" },
  { at: T.smart, name: "pop" },
  { at: T.grade, name: "pop-small" },
  { at: T.managers, name: "whoosh" },
  { at: T.sandwich - 0.4, name: "pop" },
  { at: T.sandwich - 0.1, name: "pop-small" },
  { at: T.sandwich + 0.2, name: "pop" },
  { at: T.kind, name: "pop" },
  { at: T.bad + 0.15, name: "slam" },
  { at: T.y2014, name: "whoosh" },
  { at: T.y2014 + 0.3, name: "swipe" },
  { at: T.kids, name: "ding" },
  { at: T.avoided - 0.4, name: "footsteps", len: 1.2 },
  { at: T.next, name: "whoosh" },
  { at: T.next + 0.1, name: "pop" },
  { at: T.noBut, name: "heavenly-shimmer" },
  { at: T.noBut + 0.2, name: "whoosh-soft" },
  { at: T.tap + 0.3, name: "ding" },
  { at: T.tap + 0.6, name: "pop" },
];
