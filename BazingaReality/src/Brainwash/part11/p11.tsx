// Part 11 (29:10 "Before that night, the group had avoided reporters" → 32:10, before "But the most widespread use"):
//  1 NO PRESS → CALL US!; belief goes up, not down        2 alone at home they let it go; together they glowed
//  3 the book's first line → COGNITIVE DISSONANCE         4 two grinding blocks; the Brain swaps one: "we saved the world"
//  5 1959 Stanford: $1 vs $20                              6 callbacks: the tiny prize, 300 volts — the more you put in…
//  7 1959: Aronson & Mills — the hard door                 8 Skit 7 (clap for the galaxy)
//  9 Lifton's signs of thought reform                     10 love bombing → the pull away → small commitments
// 11 1978: Guyana (night map), Jim Jones (real photo first), November 18th — quiet; the four doors were all there
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Person } from "../lib/cast";
import { DoorRoom, FEET, LivingRoom54, ShockPanel, SkitSet, Stage04 } from "../lib/places";
import { Gauge, Plum } from "../lib/props";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, PersonIntro, SvgImg, Txt, mapXY } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly hide?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, hide = 1 }) =>
  p > 0.01 && hide > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`} opacity={hide}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;
const Bar: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly v: number; readonly label: string; readonly c?: string }> = ({ x, y, w, v, label, c = PAL.orange }) => (
  <g>
    <rect x={x} y={y} width={w} height={70} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
    <rect x={x + 6} y={y + 6} width={Math.max(0, (w - 12) * v)} height={58} rx={10} fill={c} stroke="none" />
    <Txt x={x} y={y - 18} t={label} size={30} anchor="start" />
  </g>
);

const P11 = at("Before that night, the group had avoided reporters");
const a = (phrase: string) => at(phrase, P11);
const e = (phrase: string) => endOf(phrase, P11);
const SK = skit(7);
const T = {
  start: P11,
  calling: a("Now they started calling the newspapers"),
  failed: a("The prophecy failed, and many of them"),
  strongerEnd: e("believed more strongly, not less"),
  noticed: a("Festinger noticed something else"),
  aloneHome: a("The believers who spent that night alone"),
  letGo: a("mostly let the belief go"),
  book: a("Festinger's book opens with a line"),
  quote: a("A man with a conviction"),
  quoteEnd: e("is a hard man to change"),
  famous: a("His explanation became one of the most famous"),
  dissonance: a("Cognitive dissonance."),
  quit: a("If you've quit your job"),
  hurts: a("hurts too much"),
  otherWay: a("So the brain finds the other way out"),
  notNothing: a("It wasn't for nothing"),
  saved: a("We saved the world"),
  lab: a("Festinger tested the same idea in the lab"),
  boring: a("students did a boring task"),
  fun: a("tell the next person it was fun"),
  twenty: a("Some got twenty dollars"),
  one: a("Some got one dollar"),
  afterwards: a("Afterwards, the ones paid a single dollar"),
  reason: a("A dollar wasn't a good enough reason"),
  decided: a("So they quietly decided"),
  prize: a("Just like the prisoner with his tiny prize"),
  volts: a("Just like the teacher at 300 volts"),
  more: a("The more you put in"),
  moreEnd: e("the harder it is to walk away"),
  aronson: a("In 1959, another study found"),
  embarrassing: a("an embarrassing test"),
  interesting: a("rated that group as more interesting"),
  dull: a("deliberately dull"),
  skit: SK.start,
  lifton: a("Robert Jay Lifton, who studied"),
  eight: a("a list of eight signs"),
  recognize: a("You'll recognize most of them"),
  control: a("Control what people hear"),
  language: a("A special language"),
  confession: a("Constant confession"),
  doctrine: a("And the idea that the group's doctrine"),
  modern: a("Modern high-control groups add a warm welcome"),
  attention: a("Lots of attention, lots of love"),
  love: a("Some call it love bombing"),
  pull: a("Then the slow pull away"),
  small: a("Then the small commitments"),
  weekend: a("A weekend."),
  donation: a("A donation."),
  bigger: a("Then a bigger one."),
  eachYes: a("Each yes makes the next one easier"),
  eachYesEnd: e("and walking away harder"),
  y1978: a("In 1978, members of a group called the Peoples Temple"),
  jones: a("Jim Jones"),
  guyana: a("to a remote settlement in Guyana"),
  nov18: a("On November 18th"),
  every: a("Every one of the four backdoors was there"),
  isolation: a("Isolation and exhaustion"),
  tribe: a("A tribe that was everything"),
  steps: a("Small steps that became huge ones"),
  end: a("But the most widespread use"),
};
export const PART11_START = P11;
export const PART11_END = T.end;

const Phone: React.FC<{ readonly x: number; readonly y: number; readonly ring?: boolean; readonly now: number }> = ({ x, y, ring, now }) => (
  <g transform={`translate(${x} ${y}) rotate(${ring ? 6 * Math.sin(now * 40) : 0})`} {...O} strokeWidth={3}>
    <path d="M -70 30 L -50 -20 L 50 -20 L 70 30 Z" fill="#2d2f45" />
    <circle cx={0} cy={6} r={20} fill={PAL.paper} />
    <path d="M -80 -30 Q 0 -70 80 -30 L 70 -16 Q 0 -46 -70 -16 Z" fill="#2d2f45" />
  </g>
);

// ---------- 1: NO PRESS → CALL US!
const PressScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flip = now >= T.calling;
  const belief = 0.5 + 0.45 * ramp(now, T.failed, T.failed + 2.4);
  return (
    <AbsoluteFill>
      <Stage04>
        <LivingRoom54 clock={0.2}>
          <rect x={440} y={700} width={360} height={24} rx={6} fill={PAL.wood} {...O} />
          <path d="M 470 724 L 470 905 M 770 724 L 770 905" stroke={PAL.woodDark} strokeWidth={10} />
          <Phone x={620} y={680} ring={flip} now={now} />
          <Person x={1000} y={FEET} n={2} expression="happy" leftArm={20} rightArm={20} />
          <Person x={1240} y={FEET} n={5} expression="happy" leftArm={20} rightArm={20} />
        </LivingRoom54>
      </Stage04>
      <Svg>
        <EraBadge text="DEC 21, 1954 · AFTER DAWN" />
        <g transform={`translate(260 420) rotate(-4) scale(${1 + 0.15 * popAt(now, T.calling)})`}>
          <rect x={-140} y={-50} width={280} height={100} rx={10} fill={flip ? GOLD : PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={14} t={flip ? "CALL US!" : "NO PRESS"} size={44} color={flip ? INK : PAL.coral} />
        </g>
        {flip &&
          [0, 1, 2].map((k) => (
            <g key={k} transform={`translate(${1500 + k * 60} ${300 + k * 90}) rotate(${-8 + k * 8}) scale(${popAt(now, T.calling + 0.4 + k * 0.4)})`} {...O} strokeWidth={2.4}>
              <rect x={-150} y={-60} width={300} height={120} fill={PAL.paper} />
              <Txt x={0} y={-14} t="SAUCER GROUP" size={26} />
              <Txt x={0} y={22} t="SPEAKS OUT" size={26} />
            </g>
          ))}
        {now >= T.failed && <Gauge x={1660} y={760} v={belief} label="BELIEF" s={0.8} />}
        <HandCaption now={now} text="believed more strongly, not less" start={T.failed + 1.4} end={T.strongerEnd} x={900} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: alone at home vs together
const AloneScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#5c4a3c" stroke="none" />
        <rect x={956} y={0} width={8} height={1080} fill={PAL.paper} />
        {/* left: alone at a window, an empty sky */}
        <rect x={200} y={180} width={360} height={300} fill="#1f2440" {...O} strokeWidth={6} stroke="#d2b48c" />
        <Person x={600} y={FEET} n={3} expression={now >= T.letGo ? "neutral" : "worried"} leftArm={now >= T.letGo ? 40 : 20} rightArm={now >= T.letGo ? 40 : 20} />
        {/* right: the group, glowing */}
        <ellipse cx={1440} cy={700} rx={420} ry={300} fill="#ffe08a" opacity={0.25} stroke="none" />
        {[1200, 1380, 1560, 1740].map((x, k) => (
          <Person key={x} x={x} y={FEET} n={k + 4} expression="happy" leftArm={20} rightArm={150} />
        ))}
      </Stage04>
      <Svg>
        <Chip x={480} y={110} t="ALONE AT HOME" p={popAt(now, T.aloneHome)} size={36} fill="#c9ccd3" />
        <Chip x={1440} y={110} t="WITH THE GROUP" p={popAt(now, t0 + 0.3)} size={36} fill={GOLD} />
        <Chip x={480} y={1000} t="MOSTLY LET IT GO" p={popAt(now, T.letGo)} size={36} />
        <Chip x={1440} y={1000} t="BELIEVED MORE" p={popAt(now, t0 + 1)} size={36} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the book's first line → cognitive dissonance
const BookScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Svg>
        <g transform="translate(960 520)" {...O} strokeWidth={4}>
          <path d="M -640 -300 Q -320 -340 0 -300 L 0 320 Q -320 280 -640 320 Z" fill={PAL.paper} />
          <path d="M 640 -300 Q 320 -340 0 -300 L 0 320 Q 320 280 640 320 Z" fill={PAL.paper} />
          <Txt x={-320} y={-200} t="WHEN PROPHECY FAILS" size={40} color={PAL.plum} />
          <Txt x={-320} y={-150} t="1956" size={30} />
          {[-60, 0, 60, 120, 180].map((y) => (
            <path key={y} d={`M 80 ${y} L 560 ${y}`} stroke="#d8d2c4" strokeWidth={10} />
          ))}
        </g>
        <HandCaption now={now} text="“A man with a conviction" start={T.quote} end={T.quote + 1.4} x={1280} y={330} size={46} light={false} />
        <HandCaption now={now} text="is a hard man to change.”" start={T.quote + 1.4} end={T.quoteEnd} x={1280} y={400} size={46} light={false} />
        <Chip x={960} y={980} t="COGNITIVE DISSONANCE" p={popAt(now, T.dissonance)} size={52} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: two grinding blocks
const BlocksScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const swap = ramp(now, T.otherWay + 0.4, T.notNothing + 0.4);
  const grind = swap < 0.5 ? 6 * Math.sin(now * 30) : 0;
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        <rect x={0} y={880} width={1920} height={200} fill="#f2b5d1" stroke="none" />
        <path d="M 0 880 L 1920 880" {...O} />
        <g transform={`translate(${620 + grind} 420)`}>
          <rect x={-300} y={-100} width={600} height={200} rx={16} fill={PAL.orange} {...O} strokeWidth={4} />
          <Txt x={0} y={-14} t="I GAVE UP" size={44} />
          <Txt x={0} y={44} t="EVERYTHING" size={44} />
        </g>
        <g transform={`translate(${1300 - grind} ${420 - swap * 700})`} opacity={1 - swap}>
          <rect x={-300} y={-100} width={600} height={200} rx={16} fill="#c9ccd3" {...O} strokeWidth={4} />
          <Txt x={0} y={-14} t="IT WAS ALL" size={44} />
          <Txt x={0} y={44} t="FOR NOTHING" size={44} />
        </g>
        {swap > 0.01 && (
          <g transform={`translate(1300 ${420 + (1 - swap) * 500})`} opacity={swap}>
            <rect x={-300} y={-100} width={600} height={200} rx={16} fill={GOLD} {...O} strokeWidth={4} />
            <Txt x={0} y={-14} t="WE SAVED" size={44} />
            <Txt x={0} y={44} t="THE WORLD" size={44} />
          </g>
        )}
        {swap < 0.5 && now >= T.hurts && <Chip x={960} y={180} t="TOO PAINFUL" p={popAt(now, T.hurts)} size={40} fill={PAL.coral} />}
        <Brain x={960} y={1040} scale={0.85} mood={swap > 0.9 ? "happy" : "worried"} leftArm={swap > 0 && swap < 1 ? 150 : 30} rightArm={30} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: $1 vs $20
const DollarScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bars = now >= T.afterwards;
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {!bars && (
          <>
            <rect x={300} y={660} width={460} height={24} rx={6} fill={PAL.wood} {...O} />
            <path d="M 330 684 L 330 905 M 730 684 L 730 905" stroke={PAL.woodDark} strokeWidth={10} />
            <rect x={400} y={610} width={240} height={50} rx={6} fill="#c9a46b" {...O} />
            {[430, 480, 530, 580].map((x) => (
              <circle key={x} cx={x} cy={624} r={9} fill={PAL.woodDark} {...O} strokeWidth={1.4} />
            ))}
            <Ethan x={520} y={FEET} era="student" sitting expression={now >= T.fun ? "smug" : "asleep"} />
            <Person x={1300} y={FEET} n={4} men expression="neutral" facing={-1} opacity={ramp(now, T.fun, T.fun + 0.3)} />
          </>
        )}
      </Stage04>
      <Svg>
        <EraBadge text="1959 · STANFORD" />
        {!bars && (
          <g>
            <Chip x={520} y={300} t="A BORING TASK" p={popAt(now, T.boring + 0.4)} size={36} hide={now >= T.fun ? 0 : 1} />
            {now >= T.fun && (
              <g transform={`translate(860 330) scale(${popAt(now, T.fun + 0.3)})`}>
                <rect x={-180} y={-50} width={360} height={100} rx={40} fill={PAL.paper} {...O} strokeWidth={3} />
                <Txt x={0} y={14} t="“IT WAS FUN!”" size={40} />
              </g>
            )}
            {[
              { t: "$20", at: T.twenty, x: 1500 },
              { t: "$1", at: T.one, x: 1720 },
            ].map((env) => (
              <g key={env.t} transform={`translate(${env.x} 260) scale(${popAt(now, env.at)})`} {...O}>
                <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#f2e6c4" strokeWidth={3} />
                <path d="M -80 -50 L 0 6 L 80 -50" fill="none" strokeWidth={2} />
                <Txt x={0} y={36} t={env.t} size={40} color={PAL.sage} />
              </g>
            ))}
          </g>
        )}
        {bars && (
          <g>
            <Chip x={960} y={150} t="HOW FUN WAS THE TASK, REALLY?" p={popAt(now, T.afterwards)} size={38} />
            <Bar x={360} y={330} w={1200} v={0.3 * ramp(now, T.afterwards, T.afterwards + 1)} label="PAID $20" c="#c9ccd3" />
            <Bar x={360} y={520} w={1200} v={0.62 * ramp(now, T.afterwards + 0.4, T.afterwards + 1.4)} label="PAID $1" />
            <HandCaption now={now} text="not a good enough reason to lie" start={T.reason} end={T.reason + 1.8} hide={T.decided} x={960} y={800} size={56} light={false} />
            <HandCaption now={now} text="…they hadn't been lying" start={T.decided + 0.8} end={T.decided + 2.4} x={960} y={800} size={56} light={false} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: callbacks
const CallbackScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Svg>
        <g opacity={ramp(now, t0, t0 + 0.4)}>
          <rect x={120} y={200} width={760} height={460} rx={20} fill={PAL.paper} {...O} strokeWidth={4} />
          <Plum x={500} y={420} s={2.4} />
          <Txt x={500} y={620} t="KOREA · A TINY PRIZE" size={36} />
        </g>
        <g opacity={ramp(now, T.volts, T.volts + 0.4)}>
          <rect x={1040} y={200} width={760} height={460} rx={20} fill={PAL.paper} {...O} strokeWidth={4} />
          <ShockPanel x={1420} y={300} s={0.55} on={20} />
          <Txt x={1420} y={620} t="YALE · 300 VOLTS" size={36} />
        </g>
        <HandCaption now={now} text="the more you put in, the harder it is to walk away" start={T.more} end={T.moreEnd} x={960} y={860} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: Aronson & Mills — the hard door
const InitiationScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glow = ramp(now, T.interesting, T.interesting + 0.6);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {glow > 0 && <ellipse cx={560} cy={560} rx={320} ry={260} fill="#ffe08a" opacity={0.35 * glow} stroke="none" />}
        <g {...O} strokeWidth={4}>
          <rect x={420} y={300} width={280} height={480} fill="#6d4a32" />
          <rect x={1220} y={300} width={280} height={480} fill={PAL.sky} />
          <rect x={530} y={520} width={60} height={70} rx={8} fill={GOLD} />
          <path d="M 540 520 Q 560 480 580 520" fill="none" strokeWidth={6} />
        </g>
        <Ethan x={760} y={FEET} era="student" expression={now >= T.interesting ? "happy" : "worried"} sweat={now >= T.embarrassing && now < T.interesting ? 1 : 0} facing={-1} />
        <Person x={1580} y={FEET} n={3} men expression="neutral" facing={-1} />
      </Stage04>
      <Svg>
        <EraBadge text="1959 · ARONSON & MILLS" />
        <Chip x={560} y={230} t="AN EMBARRASSING TEST" p={popAt(now, T.embarrassing)} size={30} fill={PAL.coral} />
        <Chip x={1360} y={230} t="JOINED EASILY" p={popAt(now, T.embarrassing + 0.6)} size={30} />
        <Chip x={560} y={1000} t="“MORE INTERESTING”" p={popAt(now, T.interesting)} size={36} fill={GOLD} />
        <Chip x={1360} y={1000} t="THE DISCUSSION: DELIBERATELY DULL" p={popAt(now, T.dull)} size={28} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: Skit 7 — clap for the galaxy
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 560;
  const bx = 1260;
  const clap = now >= (SK.lines[SK.lines.length - 1]?.start ?? SK.end) + 1.2;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <rect x={1460} y={180} width={360} height={260} fill="#2d2f45" {...O} strokeWidth={6} stroke="#d2b48c" />
          <Ethan x={ex} y={FEET} era="believer" expression="neutral" leftArm={20} rightArm={20} />
          <Brain x={bx} y={FEET} scale={1.0} mood="happy" leftArm={clap ? 100 + 20 * Math.sin(now * 20) : 30} rightArm={clap ? 100 + 20 * Math.sin(now * 20) : 30} />
        </SkitSet>
      </Stage04>
      <Svg>
        <g transform="translate(1640 520)">
          <rect x={-120} y={-40} width={240} height={80} rx={12} fill={PAL.paper} {...O} />
          <Txt x={0} y={12} t="12:30 A.M." size={34} />
        </g>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 560, y: 210, tx: ex, ty: 400, w: 640 },
            BRAIN: { x: 1160, y: 200, tx: bx, ty: 560, w: 780 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: Lifton's signs
const SIGNS = [
  { t: "CONTROL WHAT YOU HEAR, WHO YOU TALK TO", at: () => T.control },
  { t: "A SPECIAL LANGUAGE", at: () => T.language },
  { t: "CONSTANT CONFESSION", at: () => T.confession },
  { t: "THE DOCTRINE MATTERS MORE THAN THE PERSON", at: () => T.doctrine },
];
const LiftonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Svg>
        <g transform="translate(260 300)">
          <rect x={-150} y={-130} width={300} height={260} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
          <SvgImg src="brainwash/archival/person-lifton.jpg" x={-130} y={-110} w={260} h={190} />
          <Txt x={0} y={115} t="ROBERT JAY LIFTON" size={24} />
        </g>
        <Txt x={260} y={500} t="Mark Bunker · CC BY-SA 3.0" size={18} />
        <g transform={`translate(260 700) scale(${popAt(now, T.eight)})`}>
          <rect x={-180} y={-90} width={360} height={180} rx={16} fill={GOLD} {...O} strokeWidth={3} />
          <Txt x={0} y={-14} t="8 SIGNS OF" size={38} />
          <Txt x={0} y={40} t="THOUGHT REFORM" size={38} />
        </g>
        {SIGNS.map((sg, k) => (
          <g key={k} transform={`translate(1160 ${220 + k * 190}) scale(${popAt(now, sg.at())})`}>
            <rect x={-560} y={-60} width={1120} height={120} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
            <circle cx={-490} cy={0} r={34} fill={PAL.coral} {...O} />
            <Txt x={-490} y={12} t={`${k + 1}`} size={34} color={PAL.paper} />
            <Txt x={40} y={12} t={sg.t} size={sg.t.length > 30 ? 30 : 38} />
          </g>
        ))}
        <HandCaption now={now} text="you'll recognize most of them" start={T.recognize} end={T.recognize + 1.2} hide={T.control} x={1160} y={540} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: love bombing → the pull away → small commitments
const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 20 C -40 -10 -30 -40 0 -24 C 30 -40 40 -10 0 20 Z" fill={PAL.coral} {...O} />
);
const GroupScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pull = ramp(now, T.pull, T.pull + 2.4);
  const stairs = now >= T.small;
  return (
    <AbsoluteFill style={{ background: "#f3e6cf" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9b79a" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {!stairs && (
          <>
            {/* old friends drift away on the left */}
            {[160, 330].map((x, k) => (
              <Person key={x} x={x - pull * 100} y={FEET} n={k + 2} expression="sad" opacity={1 - pull} />
            ))}
            <Ethan x={760} y={FEET} era="today" expression="happy" />
            {[1060, 1240, 1420, 1600].map((x, k) => (
              <Person key={x} x={x} y={FEET} n={k + 5} expression="happy" facing={-1} leftArm={k === 0 ? 60 : 20} rightArm={20} opacity={ramp(now, T.modern + k * 0.3, T.modern + k * 0.3 + 0.4)} />
            ))}
          </>
        )}
        {stairs &&
          [0, 1, 2, 3].map((k) => <rect key={k} x={360 + k * 300} y={780 - k * 110} width={300} height={300 + k * 110} fill={k === 3 ? "#e0b8a8" : "#d8cfc0"} {...O} strokeWidth={3} />)}
        {stairs && <Ethan x={510 + Math.min(3, Math.floor(ramp(now, T.weekend, T.eachYes, 0, 3.99))) * 300} y={780 - Math.min(3, Math.floor(ramp(now, T.weekend, T.eachYes, 0, 3.99))) * 110} scale={0.8} era="today" expression="neutral" />}
      </Stage04>
      <Svg>
        {!stairs && now >= T.attention && [0, 1, 2, 3, 4].map((k) => <Heart key={k} x={820 + k * 80} y={260 - ((now * 60 + k * 40) % 120)} s={1.2} />)}
        {!stairs && <Chip x={1330} y={220} t="LOVE BOMBING" p={popAt(now, T.love)} size={40} fill={GOLD} />}
        {!stairs && <Chip x={300} y={220} t="OLD FRIENDS" p={popAt(now, T.pull)} size={32} />}
        {stairs &&
          [
            { t: "A WEEKEND", at: T.weekend, k: 1 },
            { t: "A DONATION", at: T.donation, k: 2 },
            { t: "A BIGGER ONE", at: T.bigger, k: 3 },
          ].map((c) => <Chip key={c.t} x={510 + c.k * 300} y={780 - c.k * 110 + 80} t={c.t} p={popAt(now, c.at)} size={28} />)}
        <HandCaption now={now} text="each yes makes the next one easier" start={T.eachYes} end={T.eachYesEnd} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11: Jonestown, 1978 — quiet
const JonesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const g = mapXY(-59.9, 7.7);
  const memorial = now >= T.nov18;
  const doors = now >= T.every;
  if (!memorial)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/archival/hook-night-map-4k.jpg" p={0} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1, x: 0, y: 0 }} caption={now >= T.jones && now < T.jones + 3.2 ? undefined : "NASA Earth Observatory · public domain"} grade={false} />
        <Svg>
          <EraBadge text="1978 · THE PEOPLES TEMPLE" />
          {now >= T.guyana && (
            <g>
              <circle cx={g.x} cy={g.y} r={12} fill={PAL.orange} {...O} />
              <circle cx={g.x} cy={g.y} r={12 + 30 * ((now - T.guyana) % 1.4)} fill="none" stroke={PAL.orange} strokeWidth={3} opacity={Math.max(0, 1 - ((now - T.guyana) % 1.4) / 1.4)} />
              <Chip x={g.x + 220} y={g.y + 10} t="GUYANA" p={popAt(now, T.guyana)} size={32} />
            </g>
          )}
          <PersonIntro now={now} at={T.jones} src="brainwash/archival/person-jones.jpg" name="Jim Jones" sub="leader of the Peoples Temple" credit="Jim Jones · Nancy Wong · CC BY-SA 3.0" />
        </Svg>
      </AbsoluteFill>
    );
  if (!doors)
    return (
      <AbsoluteFill style={{ background: "#1f2440" }}>
        <Svg>
          <g transform="translate(960 520)" {...O} strokeWidth={3}>
            <rect x={-30} y={-40} width={60} height={160} rx={8} fill={PAL.paper} />
            <path d={`M 0 -44 Q ${-14 + 4 * Math.sin(now * 6)} -80 0 -110 Q 14 -80 0 -44 Z`} fill="#ffd166" />
          </g>
          <Txt x={960} y={800} t="NOVEMBER 18, 1978" size={44} color={PAL.paper} />
          <Txt x={960} y={870} t="more than 900 people died" size={40} color="#c9ccd3" />
        </Svg>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={[0.6, ramp(now, T.isolation, T.isolation + 0.4), ramp(now, T.tribe, T.tribe + 0.4), ramp(now, T.steps, T.steps + 0.4)]} />
      </Stage04>
      <Svg>
        <HandCaption now={now} text="every one of the four backdoors" start={T.every} end={T.every + 1.6} hide={T.isolation} x={960} y={110} size={58} light={false} />
        <Chip x={680} y={200} t="ISOLATION & EXHAUSTION" p={popAt(now, T.isolation)} size={28} />
        <Chip x={1060} y={130} t="A TRIBE THAT WAS EVERYTHING" p={popAt(now, T.tribe)} size={28} />
        <Chip x={1420} y={200} t="SMALL STEPS → HUGE ONES" p={popAt(now, T.steps)} size={28} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P11_SCENES = [
  { from: T.start, to: T.noticed, C: PressScene },
  { from: T.noticed, to: T.book, C: AloneScene },
  { from: T.book, to: T.quit, C: BookScene },
  { from: T.quit, to: T.lab, C: BlocksScene },
  { from: T.lab, to: T.prize, C: DollarScene },
  { from: T.prize, to: T.aronson, C: CallbackScene },
  { from: T.aronson, to: T.skit, C: InitiationScene },
  { from: T.skit, to: T.lifton, C: SkitScene },
  { from: T.lifton, to: T.modern, C: LiftonScene },
  { from: T.modern, to: T.y1978, C: GroupScene },
  { from: T.y1978, to: T.end, C: JonesScene },
];

export const P11_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.calling, name: "dingdong", gain: 0.45 },
  { at: T.calling + 0.4, name: "pop-small" },
  { at: T.failed + 0.4, name: "pop" },
  { at: T.noticed, name: "whoosh-soft" },
  { at: T.letGo, name: "pop-small" },
  { at: T.book, name: "swipe" },
  { at: T.dissonance, name: "ding" },
  { at: T.quit, name: "whoosh-soft" },
  { at: T.hurts, name: "scrub" },
  { at: T.otherWay + 0.4, name: "swipe" },
  { at: T.saved, name: "sparkle-twinkle" },
  { at: T.lab, name: "whoosh" },
  { at: T.fun, name: "pop" },
  { at: T.twenty, name: "pop-small" },
  { at: T.one, name: "pop-small" },
  { at: T.afterwards, name: "click" },
  { at: T.prize, name: "whoosh-soft" },
  { at: T.volts, name: "pop" },
  { at: T.aronson, name: "whoosh-soft" },
  { at: T.interesting, name: "ding" },
  { at: T.skit, name: "whoosh" },
  { at: T.lifton, name: "whoosh-soft" },
  { at: T.control, name: "pop-small" },
  { at: T.language, name: "pop-small" },
  { at: T.confession, name: "pop-small" },
  { at: T.doctrine, name: "pop-small" },
  { at: T.modern, name: "whoosh-soft" },
  { at: T.love, name: "pop" },
  { at: T.pull, name: "swipe" },
  { at: T.weekend, name: "click" },
  { at: T.donation, name: "click" },
  { at: T.bigger, name: "click" },
  { at: T.y1978, name: "whoosh-soft" },
  { at: T.jones, name: "camera-shutter" },
  // November 18th: silence
  { at: T.every, name: "whoosh-soft" },
];
