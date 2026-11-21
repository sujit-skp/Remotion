// Part 6 · What it costs + the three-step fix (~8:54 → before "So why does a compliment make you freeze" ~11:11).
// L  living room: Sam brings a glowing gift "I SEE YOUR EFFORT"; Ethan bats it away (confetti), Sam steps back;
//    COST 1 card (the map gets NO NEW DATA); COST 2 (Sam's thought: gift ✗); 2021 Zhao & Epley card; Sam walks away.
// D  SWITCH IT OFF board: the mirror myth (10/10 sticky falls ✗), three slots; step 1 + FAST ALARM vs SLOW THINKING.
// O  office: Rachel offers the trophy again, Ethan breathes for two seconds (stopwatch); the Brain's hand stops over PANIC.
// D2 board: step 2 — "I'M A GENIUS" ✗ → "THANK YOU, THAT MEANS A LOT" ✓; the map takes one new ink line, no alarm.
// M  meeting room: step 3 — the spotlight lands on Ethan, then widens over Sarah and Mike.
// B  board: BONUS (Waterloo) — think about the bigger picture (a zoom-out frame).
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Mike, PAL, Rachel, Sam, Sarah, toonHand } from "../lib/cast";
import { Cam04, CONSOLE, ControlRoom, Dashboard, GiftBox, GOLD, Label, LivingRoom, MeetingRoom, O, Office, SelfMap, SpotCone, Stage04, StudyCard, Trophy } from "../lib/places";
import { Bubble, EyeView, Note, Stopwatch, Thought } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART5_END } from "../part5/body";

export const PART6_START = PART5_END;
export const PART6_END = (endOf("and more secure", PART5_END) + at("So why does a compliment", PART5_END)) / 2;

const A = (p: string) => at(p, PART6_START);
const T = {
  cost: A("So, what does this reflex"),
  watch: A("Watch. A friend"),
  autopilot: A("on autopilot"),
  bats: A("bats it away"),
  one: A("Cost number one"),
  swat: A("swat away praise"),
  starve: A("You starve your brain"),
  two: A("Cost number two"),
  gift: A("a small gift"),
  saw: A("I saw your effort"),
  value: A("I value you"),
  argue: A("When you argue with it"),
  wrong: A("judgment is wrong"),
  givers: A("And givers already hold back"),
  zhao: A("Xuan Zhao"),
  underestimate: A("underestimate how good"),
  overestimate: A("overestimate how awkward"),
  every: A("So every deflection"),
  worth: A("not worth trying"),
  how: A("So how do you switch off"),
  mirror: A("staring in the mirror"),
  ten: A("you're a ten"),
  rejects: A("self-verification rejects"),
  instead: A("Instead, try three small steps"),
  s1: A("Step one"),
  fast: A("Your deflection fires fast"),
  slower: A("The slower, thinking part"),
  next: A("So the next time someone compliments you"),
  breath: A("one slow breath"),
  heat: A("Feel the heat"),
  hang: A("let the compliment hang"),
  s2: A("Step two"),
  panics: A("Your brain panics"),
  genius: A("I agree, I'm a genius"),
  score: A("take the score off the table"),
  thank: A("thank them for noticing"),
  means: A("Thank you, that really means"),
  even: A("Even a five-out-of-ten map"),
  noClash: A("No clash"),
  s3: A("Step three"),
  team: A("If it really was a team effort"),
  shield: A("human shield"),
  land: A("Let the thank you land first"),
  widen: A("Then widen the light"),
  proud: A("I'm really proud"),
  bonus: A("And one bonus"),
  bigger: A("in a bigger sense"),
  better: A("they felt better"),
  secure: endOf("and more secure", PART6_START),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const D1 = T.how;
const O1 = T.next;
const D2 = T.s2;
const M1 = T.s3;
const B1 = T.bonus;

// ---------------- L · living room ----------------
const Confetti: React.FC<{ readonly x: number; readonly y: number; readonly k: number }> = ({ x, y, k }) => (
  <g opacity={1 - ramp(k, 0.6, 1)}>
    {Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const r = 40 + k * 220;
      const c = [PAL.sky, PAL.mustard, PAL.coral, PAL.blue][i % 4];
      return <rect key={i} x={x + Math.cos(a) * r} y={y + Math.sin(a) * r + k * k * 160} width={18} height={10} fill={c} transform={`rotate(${i * 40 + k * 300} ${x + Math.cos(a) * r} ${y + Math.sin(a) * r})`} />;
    })}
  </g>
);
const Bat: React.FC<{ readonly x: number; readonly y: number; readonly rot: number }> = ({ x, y, rot }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} {...O}>
    <path d="M -8 0 L 8 0 L 22 -190 Q 0 -215 -22 -190 Z" fill={PAL.orange} />
    <Label x={0} y={-110} text="NO" size={26} color={PAL.navy} />
  </g>
);
const Living: React.FC<{ readonly now: number }> = ({ now }) => {
  const samWalk = ease(ramp(now, PART6_START - 0.2, T.watch));
  const samX = lerp(1750, 1300, samWalk);
  const swing = ease(ramp(now, T.bats - 0.3, T.bats + 0.1));
  const pop = ramp(now, T.bats + 0.05, T.bats + 1.2);
  const gone = now > T.bats + 0.05;
  const stepBack = ease(ramp(now, T.bats + 0.2, T.bats + 0.9)) * 120;
  const leave = ease(ramp(now, T.every, T.worth + 1));
  const sx = samX + stepBack + leave * 800;
  const giftHand = toonHand(sx, 905, 1.45, -1, 50);
  const ethanArm = gone ? 20 : lerp(30, 120, swing);
  const hand = toonHand(760, 905, 1.45, 1, ethanArm);
  const mapCard = popAt(now, T.one + 0.2) * (1 - ramp(now, T.two - 0.3, T.two));
  const zhao = popAt(now, T.zhao - 0.6) * (1 - ramp(now, T.every - 0.3, T.every));
  return (
    <Cam04
      now={now}
      keys={[
        [PART6_START, 1.0, 960, 540],
        [T.autopilot, 1.15, 1020, 560],
        [T.bats + 0.8, 1.0, 960, 540],
        [D1, 1.0, 960, 540],
      ]}
    >
      <LivingRoom>
        <Ethan x={760} y={905} scale={1.45} badge={false} expression={now > T.bats + 0.5 ? "worried" : now > T.watch ? "neutral" : "happy"} leftArm={15} rightArm={ethanArm} />
        {now > T.watch - 0.4 && now < T.bats + 0.4 && <Bat x={hand.x} y={hand.y} rot={lerp(-20, 70, swing)} />}
        <Sam x={sx} y={905} scale={1.45} facing={-1} expression={now > T.bats + 0.3 ? "sad" : "happy"} walkPhase={(samWalk > 0 && samWalk < 1) || (leave > 0 && leave < 1) ? now * 8 : undefined} leftArm={gone ? 15 : 50} rightArm={15} />
        {!gone && <GiftBox x={giftHand.x - 10} y={giftHand.y + 40} s={1} label="I SEE YOUR EFFORT" />}
        {gone && pop < 1 && <Confetti x={1180} y={640} k={pop} />}
        {/* cost 2: the gift outline fades from Sam's hands; his thought: gift ✗ */}
        {now > T.gift && now < T.argue && <g opacity={0.35 * (1 - ramp(now, T.value, T.argue))}><GiftBox x={giftHand.x - 10} y={giftHand.y + 40} s={1} glow={0} /></g>}
        {now > T.argue && now < T.givers + 0.3 && (
          <Thought x={1300} y={260} tx={sx - 20} ty={905 - 318 * 1.45 - 30} w={300} s={popAt(now, T.argue)}>
            <g transform="translate(1260 300) scale(0.7)">
              <GiftBox x={0} y={0} s={1} glow={0} />
            </g>
            <Label x={1360} y={280} text="✗" size={70} color={PAL.bad} />
          </Thought>
        )}
        {now > T.wrong && now < T.givers + 0.3 && <Note x={1000} y={130} text="YOUR JUDGMENT IS WRONG" s={popAt(now, T.wrong)} color={PAL.coral} />}
      </LivingRoom>
      {mapCard > 0.01 && (
        <g transform={`translate(1030 195) scale(${mapCard * 0.75})`} {...O}>
          <rect x={-330} y={-230} width={660} height={460} rx={26} fill="#f7d6e4" strokeWidth={3} />
          <Label x={0} y={-180} text="COST 1 · THE MAP STAYS STUCK" size={30} color={PAL.navy} />
          <g transform="translate(-260 -150) scale(0.75)">
            <SelfMap x={0} y={0} value={5} />
          </g>
          {now > T.starve && (
            <g transform="translate(150 170) rotate(-8)">
              <rect x={-150} y={-34} width={300} height={68} rx={8} fill="none" stroke={PAL.bad} strokeWidth={5} />
              <Label x={0} y={12} text="NO NEW DATA" size={34} color={PAL.bad} />
            </g>
          )}
        </g>
      )}
      {now > T.two && now < T.argue && <Note x={1030} y={150} text="COST 2 · THE OTHER PERSON" s={popAt(now, T.two)} color={PAL.navy} />}
      {zhao > 0.01 && (
        <g transform={`translate(960 40) scale(${zhao}) translate(-960 -40)`}>
          <StudyCard x={960} y={30} badge="2021 · ZHAO & EPLEY" title="GIVERS UNDERESTIMATE" line={now > T.overestimate ? "…and overestimate the awkwardness" : undefined} w={900} accent={PAL.teal} />
          {now > T.underestimate && (
            <g {...O} opacity={1 - ramp(now, T.overestimate - 0.3, T.overestimate)}>
              {[
                ["GIVER'S GUESS", 0.35, PAL.orange],
                ["HOW IT REALLY FEELS", 0.9, PAL.good],
              ].map(([lab, v, c], i) => (
                <g key={lab as string} transform={`translate(${720 + i * 480} 320)`}>
                  <rect x={-170} y={-22} width={340} height={44} rx={14} fill={PAL.paper} />
                  <rect x={-170} y={-22} width={340 * (v as number) * ease(ramp(now, T.underestimate, T.underestimate + 0.8))} height={44} rx={14} fill={c as string} />
                  <Label x={0} y={-34} text={lab as string} size={26} color={PAL.navy} />
                </g>
              ))}
            </g>
          )}
        </g>
      )}
    </Cam04>
  );
};

// ---------------- D · the SWITCH IT OFF board ----------------
const SLOTS = [
  { n: 1, t: "THE 2-SECOND PAUSE", c: PAL.teal },
  { n: 2, t: "THE BRIDGE STATEMENT", c: PAL.blue },
  { n: 3, t: "TAKE IT, THEN SHARE", c: PAL.orange },
];
const Board: React.FC<{ readonly now: number; readonly phase: 1 | 2 | 3 }> = ({ now, phase }) => {
  const mirror = phase === 1 ? popAt(now, T.mirror) * (1 - ramp(now, T.instead - 0.3, T.instead)) : 0;
  const stickyFall = ease(ramp(now, T.rejects - 0.2, T.rejects + 0.6));
  const slotsIn = phase === 1 ? [T.instead, T.instead + 0.25, T.instead + 0.5].map((t) => popAt(now, t)) : [1, 1, 1];
  const active = phase === 1 ? (now > T.s1 ? 0 : -1) : phase === 2 ? 1 : 2;
  const bubble2 = ramp(now, T.score, T.score + 0.4);
  return (
    <Cam04
      now={now}
      keys={[
        [phase === 1 ? D1 : phase === 2 ? D2 : B1, 1.0, 960, 540],
        [phase === 1 ? O1 : phase === 2 ? M1 : PART6_END, 1.0, 960, 540],
      ]}
    >
      <Dashboard>
        <Label x={960} y={130} text="SWITCH IT OFF" size={72} color={PAL.navy} />
        {mirror > 0.01 && (
          <g transform={`translate(960 560) scale(${mirror})`} {...O}>
            <ellipse cx={0} cy={0} rx={190} ry={260} fill="#dcecf5" strokeWidth={8} stroke={PAL.wood} />
            <path d="M -90 -150 L -40 -200 M -120 -80 L -20 -180" stroke={PAL.paper} strokeWidth={10} />
            <g transform={`translate(0 ${-60 + stickyFall * 360}) rotate(${stickyFall * 40})`} opacity={1 - ramp(stickyFall, 0.8, 1)}>
              <rect x={-90} y={-50} width={180} height={100} fill="#ffe98a" />
              <Label x={0} y={16} text="10/10!" size={48} color={PAL.navy} />
            </g>
            {now > T.rejects && <Label x={150} y={-200} text="✗" size={90} color={PAL.bad} />}
          </g>
        )}
        {phase !== 3 &&
          SLOTS.map((sl, i) => {
            const x = 400 + i * 560;
            const on = i === active;
            return (
              <g key={sl.n} transform={`translate(${x} 520) scale(${slotsIn[i] * (on ? 1.04 : 1)})`} opacity={active >= 0 && !on ? 0.55 : 1} {...O}>
                <rect x={-250} y={-280} width={500} height={560} rx={30} fill={PAL.paper} strokeWidth={on ? 5 : 2.2} stroke={on ? sl.c : PAL.ink} />
                <circle cx={0} cy={-190} r={46} fill={sl.c} />
                <Label x={0} y={-172} text={`${sl.n}`} size={50} color={PAL.paper} />
                <Label x={0} y={-90} text={sl.t} size={34} color={PAL.navy} />
              </g>
            );
          })}
        {/* slot contents */}
        {phase === 1 && now > T.s1 && (
          <>
            <Stopwatch x={400} y={560} s={popAt(now, T.s1) * 1.3} k={ramp(now, T.s1 + 0.4, T.s1 + 2.4)} />
            {now > T.fast && (
              <g transform="translate(400 700)">
                <path d="M -180 0 L 180 0" stroke={PAL.bad} strokeWidth={10} strokeLinecap="round" opacity={ramp(now, T.fast, T.fast + 0.3)} />
                <Label x={0} y={-16} text="FAST ALARM" size={26} color={PAL.bad} />
                <path d="M -180 70 L 180 70" stroke={PAL.cream} strokeWidth={10} strokeLinecap="round" />
                <path d={`M -180 70 L ${-180 + 360 * ease(ramp(now, T.slower, T.slower + 3))} 70`} stroke={PAL.good} strokeWidth={10} strokeLinecap="round" />
                <Label x={0} y={54} text="SLOW THINKING" size={26} color={PAL.blue} />
              </g>
            )}
          </>
        )}
        {phase === 2 && (
          <g>
            <g transform={`translate(960 560) scale(${1 - bubble2 * 0.15})`} opacity={1 - bubble2}>
              <Bubble x={0} y={0} text={`"I'M A GENIUS"`} tx={0} ty={110} s={popAt(now, T.genius) * 1.25} />
              {now > T.genius + 0.3 && <Label x={170} y={-40} text="✗" size={70} color={PAL.bad} />}
            </g>
            <g opacity={bubble2}>
              <Bubble x={960} y={500} text={`"THANK YOU, THAT MEANS A LOT"`} tx={960} ty={610} s={popAt(now, T.means - 0.3) * 1.15} size={32} />
              {now > T.means && <Label x={1290} y={520} text="✓" size={70} color={PAL.good} />}
            </g>
            {now > T.even && (
              <g transform={`translate(960 760) scale(${popAt(now, T.even) * 0.5})`}>
                <SelfMap x={-260} y={-210} value={5} ink={ramp(now, T.even + 0.6, T.even + 1.4)} />
              </g>
            )}
            {now > T.noClash && <Note x={1250} y={900} text="NO CLASH · NO ALARM" s={popAt(now, T.noClash)} color={PAL.blue} />}
          </g>
        )}
        {phase === 3 && (
          <>
            <g transform={`translate(960 40) scale(${popAt(now, B1)}) translate(-960 -40)`}>
              <StudyCard x={960} y={200} badge="BONUS · KILLE ET AL. 2017" title="THINK BIGGER PICTURE" line={now > T.better ? "felt better, and more secure ✓" : undefined} w={900} accent={PAL.plum} />
            </g>
            {/* zoom-out frame: one moment → the wider picture */}
            <g transform={`translate(960 680) scale(${popAt(now, T.bigger) * 1.5})`} {...O}>
              {[0.45, 0.7, 1].map((k, i) => {
                const g = ease(ramp(now, T.bigger + i * 0.35, T.bigger + i * 0.35 + 0.4));
                return <rect key={k} x={-300 * k} y={-140 * k} width={600 * k} height={280 * k} rx={16} fill="none" stroke={[PAL.coral, PAL.mustard, PAL.blue][i]} strokeWidth={6} opacity={g} />;
              })}
              <circle cx={0} cy={0} r={24} fill={GOLD} />
              <Label x={0} y={-80} text="WHAT IT SAYS ABOUT YOU" size={26} color={PAL.navy} />
            </g>
          </>
        )}
      </Dashboard>
    </Cam04>
  );
};

// ---------------- O · office practice (step 1) ----------------
const Practice: React.FC<{ readonly now: number }> = ({ now }) => {
  const rWalk = ease(ramp(now, O1 - 0.2, O1 + 1.0));
  const rx = lerp(2100, 1580, rWalk);
  const hand = toonHand(rx, 905, 1.45, -1, 60, true);
  const breathe = now > T.breath ? 1 + 0.03 * Math.sin((now - T.breath) * 3) : 1;
  return (
    <Cam04
      now={now}
      keys={[
        [O1, 1.0, 960, 540],
        [T.breath, 1.15, 1150, 540],
        [D2, 1.15, 1150, 540],
      ]}
    >
      <Office slide="Q3 PLAN" ticks={12}>
        <Rachel x={rx} y={905} scale={1.45} facing={-1} expression="happy" walkPhase={rWalk > 0 && rWalk < 1 ? now * 8 : undefined} leftArm={60} rightArm={15} />
        <Trophy x={hand.x - 6} y={hand.y + 6} s={1} />
        <g transform={`translate(990 905) scale(1 ${breathe}) translate(-990 -905)`}>
          <Ethan x={990} y={905} scale={1.45} expression={now > T.breath + 1.5 ? "happy" : "neutral"} blush={now > T.heat && now < T.hang + 1 ? 0.8 : 0} />
        </g>
        {now > T.breath && <Stopwatch x={1000} y={200} s={popAt(now, T.breath)} k={ramp(now, T.breath, T.breath + 2)} text="2 s" />}
        {now > T.breath && <Label x={1000} y={330} text="breathe in..." size={36} color={PAL.blue} font={HAND_FONT} />}
        {now > T.hang && <Note x={1300} y={170} text="LET IT HANG THERE" s={popAt(now, T.hang)} color={PAL.blue} />}
      </Office>
    </Cam04>
  );
};
// The Brain's inset in the practice shot: the hand stops just above PANIC.
const PracticeInset: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.heat) * (1 - ramp(now, D2 - 0.3, D2));
  if (s < 0.01) return null;
  const hover = lerp(150, 132, ease(ramp(now, T.heat, T.hang)));
  return (
    <g transform={`translate(430 340) scale(${s * 0.32})`}>
      <clipPath id="bf6-inset">
        <rect x={0} y={0} width={1920} height={1080} rx={60} />
      </clipPath>
      <g clipPath="url(#bf6-inset)" transform="translate(-960 -540)">
        <ControlRoom view={<EyeView />} pressed={0}>
          <Brain x={CONSOLE.x + 380} y={905} scale={1.15} mood="worried" leftArm={hover} rightArm={20} />
        </ControlRoom>
      </g>
      <rect x={-960} y={-540} width={1920} height={1080} rx={60} fill="none" stroke={PAL.ink} strokeWidth={8} />
    </g>
  );
};

// ---------------- M · meeting room (step 3) ----------------
const Meeting3: React.FC<{ readonly now: number }> = ({ now }) => {
  const widen = ease(ramp(now, T.widen, T.widen + 1.0));
  return (
    <Cam04
      now={now}
      keys={[
        [M1, 1.0, 960, 540],
        [B1, 1.0, 960, 540],
      ]}
    >
      <MeetingRoom dim={0.55} spot={<SpotCone x={960} top={-20} w={lerp(170, 560, widen)} a={now > T.land - 0.3 ? 1 : 0.0} />}>
        <Sarah x={600} y={905} scale={1.35} expression="happy" />
        <Ethan x={960} y={905} scale={1.35} expression={now > T.land ? "happy" : "neutral"} leftArm={now > T.proud ? 70 : 14} rightArm={now > T.proud ? 70 : 14} />
        <Mike x={1320} y={905} scale={1.35} expression="happy" />
        <Rachel x={1700} y={905} scale={1.35} facing={-1} expression="happy" />
      </MeetingRoom>
      {now > T.shield && now < T.land && <Note x={960} y={140} text="NOT A HUMAN SHIELD" s={popAt(now, T.shield)} color={PAL.coral} />}
      {now > T.land && now < T.widen && <Bubble x={960} y={160} text={`"THANK YOU."`} tx={960} ty={330} s={popAt(now, T.land)} />}
      {now > T.proud && <Bubble x={960} y={160} text={`"PROUD OF HOW OUR TEAM PULLED THIS TOGETHER"`} tx={960} ty={330} s={popAt(now, T.proud)} size={30} />}
    </Cam04>
  );
};

export const Body6: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, ...[D1, O1, D2, M1, B1].map((c) => 1 - Math.abs(now - c) / 0.2)) * 0.8;
  return (
    <Stage04>
      {now < D1 ? (
        <Living now={now} />
      ) : now < O1 ? (
        <Board now={now} phase={1} />
      ) : now < D2 ? (
        <>
          <Practice now={now} />
          <PracticeInset now={now} />
        </>
      ) : now < M1 ? (
        <Board now={now} phase={2} />
      ) : now < B1 ? (
        <Meeting3 now={now} />
      ) : (
        <Board now={now} phase={3} />
      )}
      {/* step badge on the practice / meeting shots */}
      {now >= O1 && now < D2 && (
        <g transform="translate(250 110)" {...O}>
          <rect x={-200} y={-40} width={400} height={80} rx={20} fill={PAL.teal} />
          <Label x={0} y={14} text="STEP 1 · PAUSE" size={38} color={PAL.paper} />
        </g>
      )}
      {now >= M1 && now < B1 && (
        <g transform="translate(250 110)" {...O}>
          <rect x={-200} y={-40} width={400} height={80} rx={20} fill={PAL.orange} />
          <Label x={0} y={14} text="STEP 3 · SHARE" size={38} color={PAL.ink} />
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY6_SFX: SfxCue[] = [
  { at: PART6_START, name: "footsteps", len: 1.2 },
  { at: T.watch, name: "sparkle-synth" },
  { at: T.bats - 0.3, name: "whoosh" },
  { at: T.bats + 0.05, name: "bonk" },
  { at: T.bats + 0.15, name: "pop" },
  { at: T.one + 0.2, name: "swipe" },
  { at: T.starve, name: "thud-synth" },
  { at: T.two, name: "pop-small" },
  { at: T.saw, name: "pop-small" },
  { at: T.argue, name: "pop" },
  { at: T.wrong, name: "pop-small" },
  { at: T.zhao - 0.6, name: "swipe" },
  { at: T.underestimate, name: "ding" },
  { at: T.every, name: "footsteps", len: 1.6 },
  { at: D1, name: "whoosh" },
  { at: T.mirror, name: "pop" },
  { at: T.rejects - 0.2, name: "whoosh-soft" },
  { at: T.rejects + 0.1, name: "pop-small" },
  { at: T.instead, name: "pop" },
  { at: T.instead + 0.25, name: "pop" },
  { at: T.instead + 0.5, name: "pop" },
  { at: T.s1, name: "ding" },
  { at: T.s1 + 0.4, name: "clock-tick", len: 2.0 },
  { at: T.fast, name: "whoosh-soft" },
  { at: T.slower, name: "swipe" },
  { at: O1, name: "whoosh" },
  { at: T.breath, name: "timer", len: 2.0 },
  { at: T.heat, name: "pop-small" },
  { at: T.hang, name: "heavenly-shimmer" },
  { at: D2, name: "whoosh" },
  { at: T.s2, name: "ding" },
  { at: T.genius, name: "pop" },
  { at: T.genius + 0.3, name: "pop-small" },
  { at: T.means - 0.3, name: "pop" },
  { at: T.means, name: "ding" },
  { at: T.even + 0.6, name: "marker", len: 0.7 },
  { at: T.noClash, name: "pop-small" },
  { at: M1, name: "whoosh" },
  { at: T.s3, name: "ding" },
  { at: T.shield, name: "pop-small" },
  { at: T.land - 0.3, name: "click" },
  { at: T.land, name: "pop" },
  { at: T.widen, name: "heavenly-shimmer" },
  { at: T.proud, name: "pop" },
  { at: B1, name: "swipe" },
  { at: T.bigger, name: "whoosh-soft" },
  { at: T.better, name: "ding" },
];
