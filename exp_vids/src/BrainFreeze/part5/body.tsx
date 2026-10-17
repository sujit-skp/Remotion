// Part 5 · Switch 4 — the ambush + inflated praise (~7:06 → before "So, what does this reflex" ~8:54).
// C1 control room: SWITCH 4; a golden bun "YOU'RE SO SMART..." floats in; the Brain puts on a helmet and braces for "BUT".
// K1 childhood kitchen (flashback): Young Ethan + report card; "SO SMART..." → "...BUT THIS GRADE".
// O  office flashback: a manager, "GREAT WORK LATELY..." → "...BUT WE NEED TO TALK".
// C2 control room: the compliment sandwich stacks up; Pavlov's bell → food; NICE WORDS → the BUT anvil drops; a hook.
// K2 childhood kitchen: 2014 Brummelman card, "INCREDIBLY BEAUTIFUL!", EASY / HARD doors (he picks easy);
//    1998 Mueller & Dweck card; the GENIUS badge cracks.
// E  office today: Ethan, one half scanning for the "but", the other looking up at the bar; SWITCH 4 ✓.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Parent, Toon, YoungEthan } from "../lib/cast";
import { BrainHelmet, Cam04, ChildKitchen, ControlRoom, GOLD, KID_TABLE, Label, O, Office, SelfMap, Stage04, StudyCard } from "../lib/places";
import { Bubble, EyeView, Note } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART4_END } from "../part4/body";

export const PART5_START = PART4_END;
export const PART5_END = (endOf("live up to it", PART4_END) + at("So, what does this reflex", PART4_END)) / 2;

const T = {
  last: at("There's one last switch", PART5_START),
  deepest: at("the deepest one", PART5_START),
  sweet: at("something sweet", PART5_START),
  tensed: at("tensed up", PART5_START),
  but: at("waited for the word", PART5_START),
  think: at("Think back to growing up", PART5_START),
  job: at("first tough job", PART5_START),
  criticize: at("wanted to criticize", PART5_START),
  favor: at("big favor", PART5_START),
  start: at("how did they often start", PART5_START),
  withC: at("With a compliment", PART5_START),
  smartKid: at("such a smart kid", PART5_START),
  disappointed: at("so disappointed", PART5_START),
  great: at("You've been doing great work", PART5_START),
  talk: at("we need to talk", PART5_START),
  managers: at("Managers even have a name", PART5_START),
  sandwich: at("The compliment sandwich", PART5_START),
  often: at("Do that often enough", PART5_START),
  rule: at("a simple rule", PART5_START),
  pavlov: at("Pavlov's dogs", PART5_START),
  bell: at("the bell meant food", PART5_START),
  kind: at("Kind words mean", PART5_START),
  bad: at("something bad is coming", PART5_START),
  never: at("Praise was never free", PART5_START),
  hook: at("hook inside", PART5_START),
  even: at("And even praise", PART5_START),
  y2014: at("In 2014", PART5_START),
  adults: at("adults tend to give", PART5_START),
  lowest: at("the lowest self-esteem", PART5_START),
  drawing: at("incredibly beautiful drawing", PART5_START),
  backfired: at("it backfired", PART5_START),
  after: at("After inflated praise", PART5_START),
  challenging: at("challenging task", PART5_START),
  fits: at("It fits a classic", PART5_START),
  mueller: at("Claudia Mueller", PART5_START),
  praised: at("Kids praised for being smart", PART5_START),
  easier: at("choosing easier problems", PART5_START),
  gaveUp: at("gave up sooner", PART5_START),
  fib: at("fib about their scores", PART5_START),
  brilliant: at("praised for being brilliant", PART5_START),
  struggle: at("every struggle", PART5_START),
  adult: at("So as an adult", PART5_START),
  scanning: at("scanning for the hidden", PART5_START),
  otherHalf: at("The other half", PART5_START),
  liveUp: at("live up to it", PART5_START),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const K1 = T.think;
const O1 = T.great;
const C2 = T.managers;
const K2 = T.even;
const E1 = T.adult;

// ---------------- small drawings ----------------
const Bun: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly top?: boolean; readonly text?: string }> = ({ x, y, s = 1, top = true, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d={top ? "M -160 20 Q -160 -70 0 -76 Q 160 -70 160 20 Z" : "M -160 -10 L 160 -10 Q 160 30 120 34 L -120 34 Q -160 30 -160 -10 Z"} fill="#e9b85c" />
    {top && [-80, -20, 50, 100].map((sx, i) => <ellipse key={i} cx={sx} cy={-40 + (i % 2) * 14} rx={7} ry={4} fill={PAL.paper} strokeWidth={1} />)}
    {text && <Label x={0} y={top ? 0 : 16} text={text} size={text.length > 12 ? 24 : 30} color={PAL.navy} />}
  </g>
);
const Anvil: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -130 -60 L 110 -60 Q 150 -60 160 -36 L 60 -30 L 50 0 L 90 40 L -90 40 L -50 0 L -60 -30 L -130 -30 Z" fill="#6d6875" />
    <Label x={0} y={-36} text="BUT" size={34} color={PAL.paper} />
  </g>
);
const Hook: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" strokeLinecap="round">
    <path d="M 0 -60 L 0 20 Q 0 50 -30 50 Q -56 50 -56 24 L -44 34" stroke={PAL.ink} strokeWidth={12} />
    <path d="M 0 -60 L 0 20 Q 0 50 -30 50 Q -56 50 -56 24 L -44 34" stroke="#c3ccd8" strokeWidth={7} />
  </g>
);
const ReportCard: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={2} strokeLinejoin="round" transform="translate(0 -46)">
    <rect x={-46} y={-36} width={92} height={70} rx={4} fill={PAL.paper} />
    <path d="M -34 -20 L 20 -20 M -34 -4 L 10 -4" strokeWidth={2} />
    <text x={22} y={26} fontFamily={HAND_FONT} fontSize={30} fill={PAL.bad} stroke="none">
      C
    </text>
  </g>
);
const Drawing: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={2} strokeLinejoin="round" transform="translate(0 -46)">
    <rect x={-46} y={-36} width={92} height={70} rx={4} fill={PAL.paper} />
    <path d="M -30 24 L -30 0 L -14 -14 L 2 0 L 2 24 Z" fill={PAL.coral} strokeWidth={1.6} />
    <circle cx={26} cy={-14} r={10} fill={PAL.mustard} strokeWidth={1.6} />
  </g>
);
const Manager: React.FC<{ readonly x: number; readonly expr: "happy" | "neutral" | "angry" }> = ({ x, expr }) => (
  <Toon x={x} y={905} scale={1.45} body="shirt" color="#6c7a89" trousers="#3d405b" hair="none" hairColor="#3a2a1e" glasses facing={-1} expression={expr} leftArm={40} />
);

// ---------------- control room (C1 / C2) ----------------
const Room: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const helmet = second ? 1 : popAt(now, T.tensed);
  const brace = !second && now > T.tensed ? Math.sin(now * 30) * 3 * (1 - ramp(now, T.tensed, T.tensed + 0.6)) : 0;
  const bunIn = second ? 0 : ease(ramp(now, T.last + 0.2, T.deepest + 0.6));
  // C2: the sandwich stacks (top bun / criticism slab / bottom bun), then Pavlov, then the anvil + hook
  const stack = second ? [T.sandwich, T.sandwich + 0.35, T.sandwich + 0.7].map((t) => ease(ramp(now, t, t + 0.4))) : [0, 0, 0];
  const sandOut = second ? 1 - ramp(now, T.pavlov - 0.4, T.pavlov) : 0;
  const pav = second ? popAt(now, T.pavlov) * (1 - ramp(now, T.kind - 0.3, T.kind)) : 0;
  const anvil = second ? ease(ramp(now, T.bad - 0.2, T.bad + 0.25)) : 0;
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [C2, 1.0, 960, 540],
              [K2, 1.0, 960, 540],
            ]
          : [
              [PART5_START, 1.2, 960, 620],
              [T.sweet, 1.0, 960, 540],
              [K1, 1.0, 960, 540],
            ]
      }
    >
      <ControlRoom view={<EyeView glow={0} />} alarm={!second && now > T.but ? 0.4 : 0} map={<SelfMap x={1240} y={450} value={5} />}>
        <g transform={`translate(${brace} 0)`}>
          <Brain x={860} y={905} scale={1.15} mood={now > T.tensed || second ? "scared" : "neutral"} leftArm={second ? 25 : 40} rightArm={second ? 25 : 40} />
          {helmet > 0.01 && (
            <g transform={`translate(860 ${905 - (1 - helmet) * 200}) scale(1.15)`} opacity={Math.min(1, helmet * 2)}>
              <BrainHelmet />
            </g>
          )}
        </g>
        {!second && bunIn > 0 && <Bun x={960} y={lerp(-120, 520, bunIn) + Math.sin(now * 2) * 6} s={1} text="YOU'RE SO SMART..." />}
        {!second && now > T.but && (
          <g transform={`translate(560 520) scale(${popAt(now, T.but + 0.4)})`} {...O}>
            <rect x={-130} y={-56} width={260} height={112} rx={20} fill={PAL.paper} stroke={PAL.bad} strokeWidth={5} />
            <Label x={0} y={22} text="BUT...?" size={64} color={PAL.bad} />
          </g>
        )}
        {second && sandOut > 0 && (
          <g opacity={sandOut}>
            <Bun x={960} y={lerp(-100, 240, stack[0])} s={0.9} text="PRAISE" />
            <g transform={`translate(960 ${lerp(-100, 300, stack[1])})`} {...O}>
              <rect x={-150} y={-24} width={300} height={48} rx={10} fill="#a6574b" />
              <Label x={0} y={12} text="CRITICISM" size={32} color={PAL.paper} />
            </g>
            <Bun x={960} y={lerp(-100, 350, stack[2])} s={0.9} top={false} text="PRAISE" />
            {now > T.sandwich && <Label x={960} y={460} text="THE COMPLIMENT SANDWICH" size={40} color={PAL.navy} />}
          </g>
        )}
        {pav > 0.01 && (
          <g transform={`translate(960 300) scale(${pav})`} {...O}>
            <rect x={-360} y={-140} width={720} height={260} rx={24} fill={PAL.paper} strokeWidth={3} />
            <Label x={0} y={-90} text="PAVLOV" size={36} color={PAL.navy} />
            {/* bell → bowl */}
            <path d="M -230 40 Q -230 -40 -180 -50 Q -130 -40 -130 40 Z" fill={GOLD} />
            <circle cx={-180} cy={50} r={10} fill={GOLD} />
            <Label x={-30} y={20} text="➜" size={60} color={PAL.navy} />
            <path d="M 100 20 L 260 20 Q 250 70 180 70 Q 110 70 100 20 Z" fill={PAL.coral} />
            <circle cx={150} cy={10} r={12} fill={PAL.wood} />
            <circle cx={185} cy={6} r={12} fill={PAL.wood} />
            <circle cx={215} cy={12} r={12} fill={PAL.wood} />
          </g>
        )}
        {second && now > T.kind && now < K2 && (
          <g>
            <Bun x={960} y={360} s={0.9} text="NICE WORDS" />
            {anvil > 0 && <Anvil x={960} y={lerp(-200, 300, anvil)} s={1} />}
            {now > T.hook && <Hook x={1140} y={420} s={popAt(now, T.hook)} />}
            {now > T.never && <Note x={960} y={140} text="PRAISE WAS NEVER FREE" s={popAt(now, T.never)} color={PAL.bad} />}
          </g>
        )}
      </ControlRoom>
    </Cam04>
  );
};

// ---------------- childhood kitchen (K1 / K2) ----------------
const DOORS = { easy: 1420, hard: 1700 };
const Kid: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const doorsOn = second ? ramp(now, T.after - 0.3, T.after + 0.3) : 0;
  const walk = second ? ease(ramp(now, T.challenging, T.challenging + 1.6)) : 0;
  const kidX = second ? lerp(KID_TABLE.x - 120, DOORS.easy - 190, walk) : KID_TABLE.x - 120;
  const adultOn = second ? 1 - ramp(now, T.after - 0.3, T.after + 0.3) : 1;
  const holdUp = second ? now > T.drawing - 1 && now < T.after : now > T.withC - 0.5;
  const kidExpr = second ? (now > T.backfired ? "worried" : now > T.drawing ? "happy" : "neutral") : now > T.disappointed ? "sad" : now > T.smartKid ? "happy" : "neutral";
  const brum = second ? popAt(now, T.y2014) * (1 - ramp(now, T.drawing - 0.5, T.drawing - 0.1)) : 0;
  const md = second ? popAt(now, T.fits) * (1 - ramp(now, T.brilliant - 0.3, T.brilliant)) : 0;
  const badge = second ? popAt(now, T.brilliant) : 0;
  const crack = second ? ramp(now, T.struggle, T.struggle + 0.4) : 0;
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [K2, 1.0, 960, 540],
              [E1, 1.0, 960, 540],
            ]
          : [
              [K1, 1.15, 1000, 560],
              [T.withC, 1.0, 960, 540],
              [O1, 1.0, 960, 540],
            ]
      }
    >
      <ChildKitchen>
        {doorsOn > 0.01 && (
          <g opacity={doorsOn} {...O}>
            <rect x={DOORS.easy - 90} y={560} width={180} height={345} rx={10} fill={PAL.sky} />
            <circle cx={DOORS.easy + 60} cy={740} r={8} fill={PAL.navy} />
            <rect x={DOORS.hard - 90} y={460} width={180} height={445} rx={10} fill={PAL.orange} />
            <circle cx={DOORS.hard + 60} cy={700} r={8} fill={PAL.navy} />
          </g>
        )}
        {doorsOn > 0.01 && <Label x={DOORS.easy} y={530} text="EASY" size={36} color={PAL.blue} />}
        {doorsOn > 0.01 && <Label x={DOORS.hard} y={430} text="HARD" size={36} color={PAL.coral} />}
        {adultOn > 0.01 && (
          <g opacity={adultOn}>
            <Parent x={KID_TABLE.x + 420} y={905} scale={1.45} expression={second ? "happy" : now > T.disappointed ? "angry" : "happy"} facing={-1} leftArm={40} />
          </g>
        )}
        <YoungEthan
          x={kidX}
          y={905}
          scale={1.25}
          expression={kidExpr}
          facing={1}
          walkPhase={walk > 0 && walk < 1 ? now * 8 : undefined}
          rightArm={holdUp ? 140 : 15}
          rightItem={holdUp ? second ? <Drawing /> : <ReportCard /> : undefined}
        />
        {!second && now > T.smartKid && now < T.disappointed && <Bubble x={KID_TABLE.x + 420} y={230} text="SO SMART..." tx={KID_TABLE.x + 400} ty={340} s={popAt(now, T.smartKid)} />}
        {!second && now > T.disappointed && now < O1 && <Bubble x={KID_TABLE.x + 380} y={230} text="...BUT THIS GRADE" tx={KID_TABLE.x + 400} ty={340} s={popAt(now, T.disappointed)} color={PAL.coral} />}
        {second && now > T.drawing && now < T.after && <Bubble x={KID_TABLE.x + 420} y={230} text="INCREDIBLY BEAUTIFUL!" tx={KID_TABLE.x + 400} ty={340} s={popAt(now, T.drawing)} />}
        {badge > 0.01 && (
          <g transform={`translate(${kidX} 330) scale(${badge})`} {...O}>
            <circle r={70} fill={GOLD} />
            <Label x={0} y={12} text="GENIUS" size={30} color={PAL.navy} />
            {crack > 0 && <path d="M -10 -70 L 8 -24 L -12 6 L 10 40 L -4 70" stroke={PAL.ink} strokeWidth={4} fill="none" opacity={crack} />}
          </g>
        )}
      </ChildKitchen>
      {brum > 0.01 && (
        <g transform={`translate(960 70) scale(${brum}) translate(-960 -70)`}>
          <StudyCard x={960} y={70} badge="2014 · PNAS · BRUMMELMAN ET AL." title="INFLATED PRAISE" line={now > T.lowest ? "most given to kids with low self-esteem" : undefined} w={940} accent={PAL.plum} />
        </g>
      )}
      {md > 0.01 && (
        <g transform={`translate(760 220) scale(${md})`} {...O}>
          <rect x={-420} y={-170} width={840} height={340} rx={26} fill={PAL.paper} strokeWidth={3} />
          <Label x={0} y={-118} text="1998 · MUELLER & DWECK" size={36} color={PAL.navy} />
          <Label x={-200} y={-60} text="“YOU'RE SMART”" size={34} color={PAL.coral} />
          <Label x={200} y={-60} text="“YOU WORKED HARD”" size={34} color={PAL.blue} />
          {[
            [T.easier, "EASIER PROBLEMS"],
            [T.gaveUp, "GAVE UP SOONER"],
            [T.fib, "FIBBED ABOUT SCORES"],
          ].map(([t, txt], i) => (
            <g key={txt as string} opacity={ramp(now, t as number, (t as number) + 0.3)}>
              <Label x={-200} y={-2 + i * 56} text={txt as string} size={32} color={PAL.navy} />
            </g>
          ))}
          {now > T.easier && <Label x={200} y={54} text="KEPT TRYING ✓" size={34} color={PAL.blue} />}
        </g>
      )}
    </Cam04>
  );
};

// ---------------- office flashback (O) + office today (E) ----------------
const OfficeShot: React.FC<{ readonly now: number; readonly today: boolean }> = ({ now, today }) => {
  const split = today ? ramp(now, T.scanning - 0.3, T.scanning + 0.3) : 0;
  const other = today ? ramp(now, T.otherHalf, T.otherHalf + 0.4) : 0;
  return (
    <Cam04
      now={now}
      keys={
        today
          ? [
              [E1, 1.0, 960, 540],
              [T.scanning, 1.2, 1000, 520],
              [PART5_END, 1.2, 1000, 520],
            ]
          : [
              [O1, 1.0, 960, 540],
              [C2, 1.0, 960, 540],
            ]
      }
    >
      <Office slide={today ? "Q3 PLAN" : "WEEKLY"} ticks={today ? 12 : 0}>
        {!today && <Manager x={1420} expr={now > T.talk ? "angry" : "happy"} />}
        <Ethan x={today ? 1000 : 1040} y={905} scale={1.45} expression={today ? (other > 0.5 ? "worried" : "neutral") : now > T.talk ? "worried" : "happy"} />
        {!today && now > T.great && now < T.talk && <Bubble x={1340} y={230} text="GREAT WORK LATELY..." tx={1400} ty={360} s={popAt(now, T.great)} />}
        {!today && now > T.talk && <Bubble x={1300} y={230} text="...BUT WE NEED TO TALK" tx={1400} ty={360} s={popAt(now, T.talk)} color={PAL.coral} />}
        {today && split > 0.01 && (
          <>
            <Note x={640} y={260} text="SCANNING FOR THE BUT" s={split} color={PAL.coral} />
            {/* magnifier on the left */}
            <g transform={`translate(640 380) scale(${split})`} {...O}>
              <circle cx={0} cy={0} r={46} fill="#e9f5fb" strokeWidth={6} />
              <path d="M 32 32 L 80 80" strokeWidth={14} />
            </g>
          </>
        )}
        {today && other > 0.01 && (
          <>
            <Note x={1330} y={300} text="CAN I LIVE UP TO IT?" s={other} color={PAL.blue} />
            <g transform={`translate(1330 190) scale(${other})`} {...O}>
              <rect x={-180} y={-9} width={360} height={18} rx={9} fill={PAL.coral} />
              <rect x={-190} y={-30} width={14} height={60} fill="#aab4c4" />
              <rect x={176} y={-30} width={14} height={60} fill="#aab4c4" />
            </g>
          </>
        )}
      </Office>
    </Cam04>
  );
};

export const Body5: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, ...[K1, O1, C2, K2, E1].map((c) => 1 - Math.abs(now - c) / 0.2)) * 0.8;
  return (
    <Stage04>
      {now < K1 ? (
        <Room now={now} second={false} />
      ) : now < O1 ? (
        <Kid now={now} second={false} />
      ) : now < C2 ? (
        <OfficeShot now={now} today={false} />
      ) : now < K2 ? (
        <Room now={now} second />
      ) : now < E1 ? (
        <Kid now={now} second />
      ) : (
        <OfficeShot now={now} today />
      )}
      {/* flashback marker */}
      {now >= K1 && now < C2 && (
        <g transform="translate(1700 1000)" {...O}>
          <rect x={-150} y={-34} width={300} height={68} rx={18} fill={PAL.paper} />
          <Label x={0} y={12} text="FLASHBACK" size={34} color={PAL.plum} />
        </g>
      )}
      {now > T.last && now < T.sweet && (
        <g transform={`translate(960 110) scale(${popAt(now, T.last)})`} {...O}>
          <rect x={-180} y={-46} width={360} height={92} rx={20} fill={PAL.coral} />
          <Label x={0} y={16} text="SWITCH 4" size={48} color={PAL.paper} />
        </g>
      )}
      {now > T.liveUp && (
        <g transform={`translate(960 110) scale(${popAt(now, T.liveUp)})`} {...O}>
          <rect x={-200} y={-46} width={400} height={92} rx={20} fill={PAL.good} />
          <Label x={0} y={16} text="SWITCH 4 ✓" size={48} color={PAL.paper} />
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY5_SFX: SfxCue[] = [
  { at: T.last, name: "pop" },
  { at: T.last + 0.2, name: "heavenly-shimmer" },
  { at: T.tensed, name: "clank" },
  { at: T.but + 0.4, name: "pop" },
  { at: K1, name: "whoosh" },
  { at: T.withC - 0.5, name: "swipe" },
  { at: T.smartKid, name: "pop" },
  { at: T.disappointed, name: "pop-small" },
  { at: O1, name: "whoosh" },
  { at: T.great, name: "pop" },
  { at: T.talk, name: "pop-small" },
  { at: C2, name: "whoosh" },
  { at: T.sandwich, name: "pop" },
  { at: T.sandwich + 0.35, name: "pop-small" },
  { at: T.sandwich + 0.7, name: "pop" },
  { at: T.pavlov, name: "swipe" },
  { at: T.bell, name: "bell-synth", gain: 0.6 },
  { at: T.kind, name: "pop" },
  { at: T.bad + 0.2, name: "slam" },
  { at: T.hook, name: "click" },
  { at: K2, name: "whoosh" },
  { at: T.y2014, name: "swipe" },
  { at: T.drawing, name: "heavenly-shimmer" },
  { at: T.after, name: "creak", len: 0.8 },
  { at: T.challenging, name: "footsteps", len: 1.4 },
  { at: T.challenging + 1.6, name: "door-light", gain: 0.6 },
  { at: T.fits, name: "swipe" },
  { at: T.easier, name: "pop-small" },
  { at: T.gaveUp, name: "pop-small" },
  { at: T.fib, name: "pop-small" },
  { at: T.brilliant, name: "ding" },
  { at: T.struggle, name: "crunch-synth" },
  { at: E1, name: "whoosh" },
  { at: T.scanning, name: "pop" },
  { at: T.otherHalf, name: "pop" },
  { at: T.liveUp, name: "heavenly-shimmer" },
];
