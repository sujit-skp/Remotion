// Part 8 (20:30 "Asch showed that a group" → 23:27, before "Then Milgram changed the setup"):
//  1 Asch's bridge: a young psychologist leaves with a box; the frightening question
//  2 Yale (real photo) + Stanley Milgram (real photo first)      3 the real 1961 newspaper ad
//  4 ordinary men: mailmen, teachers, salesmen, factory workers  5 the rigged draw; Mr Wallace was an actor
//  6 the two rooms + lab card 5                                    7 the machine: Flow image → 30 switches, XXX
//  8 a 45-volt sample — it hurt      9 wrong answer → one switch higher     10 the staircase: the Small Yes again
// 11 300 V: pounding on the wall; after 315, silence      12 the experimenter's four phrases; sweating, begging
// 13 the psychiatrists' prediction (≈ 1 in 1,000)          14 26 of 40 — 65%; Mr Wallace was fine
// 15 Skit 5 (the steering wheel, the clipboard)            16 the agentic state: his experiment, his decision, your hands
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrMid, DrOld, DrSuit, DrWoman, Ethan, Experimenter, NameTag, PAL, Person, Toon, Wallace, toonHandAt } from "../lib/cast";
import { Classroom, DoorRoom, FEET, MILGRAM, MilgramLab, ShockPanel, SkitSet, Stage04 } from "../lib/places";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);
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

const P8 = at("Asch showed that a group");
const a = (phrase: string) => at(phrase, P8);
const e = (phrase: string) => endOf(phrase, P8);
const SK = skit(5);
const T = {
  start: P8,
  bendEnd: e("bend what you say you see"),
  tenYears: a("Ten years later"),
  whatWill: a("What will a person do"),
  whatWillEnd: e("someone in charge tells them to"),
  y1961: a("In 1961, a young Yale"),
  milgram: a("Stanley Milgram"),
  ad: a("put an ad in the local newspaper"),
  people: a("People needed for a study"),
  four: a("Four dollars for one hour"),
  mailmen: a("Mailmen"),
  teachers: a("teachers, salesmen"),
  salesmen: a("salesmen, factory"),
  factory: a("factory workers"),
  ordinary: a("Ordinary men from New Haven"),
  ordinaryEnd: e("Ordinary men from New Haven"),
  met: a("Each one met a friendly"),
  wallace: a("Mr Wallace, and they drew"),
  drew: a("they drew slips of paper"),
  rigged: a("It was rigged"),
  always: a("The volunteer was always the teacher"),
  actor: a("Mr Wallace was an actor"),
  strapped: a("The learner was strapped"),
  wrist: a("an electrode on his wrist"),
  machine: a("The teacher sat in front of a machine"),
  thirty: a("Thirty switches"),
  labels: a("The labels went from slight shock"),
  xxx: a("X, X, X"),
  sample: a("To make it feel real"),
  hurt: a("It hurt"),
  every: a("Every time the learner got an answer wrong"),
  notice: a("Notice how it's built"),
  fifteen: a("Fifteen volts is nothing"),
  ninety: a("And if 90 was okay"),
  never: a("There's never a clear line"),
  neverEnd: e("where yes turns into no"),
  smallYes: a("That's the Small Yes again"),
  camps: a("The same staircase the prison camps used"),
  v300: a("At 300 volts"),
  v315: a("After 315, he went silent"),
  noMore: a("No more answers"),
  hesitated: a("When teachers hesitated"),
  prod1: a("Please continue"),
  prod2: a("The experiment requires that you continue"),
  prod3: a("It is absolutely essential that you continue"),
  prod4: a("You have no other choice"),
  sweated: a("Many teachers sweated"),
  begged: a("Some begged him to check"),
  before: a("Before the study, Milgram asked"),
  guessed: a("They guessed only about one in a thousand"),
  fact: a("In fact, 26 of the 40 men"),
  pct: a("Sixty-five percent"),
  remember: a("And remember, no one was actually shocked"),
  fine: a("Mr Wallace was fine"),
  skit: SK.start,
  agentic: a("Milgram called it the agentic state"),
  once: a("Once you feel you're only carrying out"),
  his: a("It's his experiment"),
  decision: a("His decision"),
  hands: a("You're just the hands"),
  handsEnd: e("You're just the hands"),
  end: a("Then Milgram changed the setup"),
};
export const PART8_START = P8;
export const PART8_END = T.end;

const Milgram: React.FC<React.ComponentProps<typeof Toon>> = (p) => <Toon body="shirt" color="#5b6e8c" trousers="#3d405b" hair="short" hairColor="#2b2420" {...p} />;
const Clipboard: React.FC<{ readonly x: number; readonly y: number; readonly rot?: number }> = ({ x, y, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} {...O} strokeWidth={2.4}>
    <rect x={-34} y={-50} width={68} height={92} rx={6} fill="#b08c55" />
    <rect x={-26} y={-38} width={52} height={72} fill={PAL.paper} />
    <rect x={-14} y={-56} width={28} height={12} rx={3} fill="#9aa3ad" />
    {[-22, -10, 2, 14].map((ly) => (
      <path key={ly} d={`M -18 ${ly} L 18 ${ly}`} strokeWidth={1.6} />
    ))}
  </g>
);

// ---------- 1: the bridge from Asch
const BridgeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, T.tenYears + 0.4, T.whatWill);
  const mx = 900 + walk * 760;
  const hand = toonHandAt(mx, FEET, 1.5, 1, 30);
  return (
    <AbsoluteFill>
      <Stage04>
        <Classroom hi="C">
          {now >= T.tenYears && (
            <>
              <Milgram x={mx} y={FEET} expression="neutral" facing={1} rightArm={30} leftArm={20} walkPhase={walk > 0 && walk < 1 ? now * 8 : undefined} />
              <rect x={hand.x - 40} y={hand.y - 62} width={100} height={76} rx={6} fill="#c9a46b" {...O} />
            </>
          )}
        </Classroom>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="a group can bend what you say you see" start={t0 + 0.2} end={T.bendEnd} hide={T.tenYears + 0.4} x={960} y={1010} size={54} />
        <HandCaption now={now} text="someone who had worked with Asch" start={T.tenYears + 0.6} end={T.tenYears + 2.4} hide={T.whatWill} x={960} y={1010} size={54} />
        {now >= T.whatWill && (
          <g opacity={ramp(now, T.whatWill, T.whatWill + 0.4)}>
            <rect x={0} y={0} width={1920} height={1080} fill="#2d2f45" opacity={0.75} />
            <HandCaption now={now} text="what will a person do," start={T.whatWill} end={T.whatWill + 1.2} x={960} y={480} size={74} />
            <HandCaption now={now} text="just because someone in charge tells them to?" start={T.whatWill + 1.2} end={T.whatWillEnd} x={960} y={600} size={60} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: Yale + Milgram (real photo first)
const YaleScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto
        src="brainwash/archival/ch5-yale-old-campus.jpg"
        p={prog(now, t0, t1)}
        from={{ z: 1.02, x: 0, y: 0 }}
        to={{ z: 1.15, x: -40, y: 0 }}
        caption={now >= T.milgram && now < T.milgram + 3.2 ? undefined : "Yale University, Old Campus · GK tramrunner229 · CC BY-SA 3.0"}
      />
      <Svg>
        <EraBadge text="1961 · YALE UNIVERSITY" />
        <PersonIntro now={now} at={T.milgram} src="brainwash/archival/ch5-milgram-portrait.jpg" name="Stanley Milgram" sub="psychologist · 1933–1984" credit="Stanley Milgram, 1974 · Dayton Daily News · public domain" />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the real ad
const AdScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch5-milgram-ad.png" fit="contain" p={prog(now, t0, t1)} from={{ z: 1.0, x: 0, y: 0 }} to={{ z: 1.6, x: 0, y: 420 }} caption="Milgram's newspaper ad, New Haven, 1961 · public domain" />
      <Svg>
        <Chip x={240} y={540} t="$4 FOR ONE HOUR" p={popAt(now, T.four)} size={28} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: ordinary men
const JobIcon: React.FC<{ readonly kind: number }> = ({ kind }) => (
  <g {...O} strokeWidth={3}>
    {kind === 0 && (
      <g>
        <rect x={-40} y={-30} width={80} height={60} rx={8} fill="#8b5a3c" />
        <path d="M -40 -10 L 40 -10" />
        <rect x={-14} y={-46} width={28} height={20} fill={PAL.paper} />
      </g>
    )}
    {kind === 1 && (
      <g>
        <rect x={-50} y={-34} width={100} height={68} rx={4} fill="#3f6b5a" />
        <path d="M -30 -10 L 20 -10 M -30 10 L 10 10" stroke={PAL.paper} strokeWidth={4} />
      </g>
    )}
    {kind === 2 && (
      <g>
        <rect x={-46} y={-26} width={92} height={60} rx={8} fill="#5a4a3c" />
        <path d="M -16 -26 L -16 -40 L 16 -40 L 16 -26" fill="none" strokeWidth={5} />
      </g>
    )}
    {kind === 3 && (
      <g transform="rotate(-35)">
        <rect x={-8} y={-10} width={16} height={70} rx={5} fill="#9aa3ad" />
        <path d="M -26 -40 Q -26 -10 0 -10 Q 26 -10 26 -40 L 12 -40 L 12 -26 L -12 -26 L -12 -40 Z" fill="#9aa3ad" />
      </g>
    )}
  </g>
);
const MenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const jobs = [
    { t: "MAILMAN", at: T.mailmen, x: 300, n: 1 },
    { t: "TEACHER", at: T.teachers, x: 640, n: 3 },
    { t: "SALESMAN", at: T.salesmen, x: 980, n: 5 },
    { t: "FACTORY", at: T.factory, x: 1320, n: 7 },
  ];
  return (
    <AbsoluteFill style={{ background: "#e9e2d2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#b9a58a" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        {jobs.map((j) => (
          <Person key={j.t} x={j.x} y={FEET} n={j.n} men scale={1.2} expression="neutral" opacity={ramp(now, j.at, j.at + 0.3)} />
        ))}
        <Ethan x={1660} y={FEET} era="teacher" scale={1.2} expression="neutral" opacity={ramp(now, T.ordinary, T.ordinary + 0.3)} />
      </Stage04>
      <Svg>
        <EraBadge text="1961 · NEW HAVEN" />
        {jobs.map((j) => (
          <g key={j.t} transform={`translate(${j.x} 250) scale(${popAt(now, j.at)})`}>
            <JobIcon kind={jobs.indexOf(j)} />
            <Txt x={0} y={90} t={j.t} size={28} />
          </g>
        ))}
        <HandCaption now={now} text="ordinary men from New Haven" start={T.ordinary} end={T.ordinaryEnd} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: the rigged draw
const DrawScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const peek = ramp(now, T.rigged, T.rigged + 0.5);
  const ex = 520;
  const wx = 1100;
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#8d8173" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <Ethan x={ex} y={FEET} era="teacher" expression={now >= T.always ? "neutral" : "happy"} leftArm={20} rightArm={50} />
        <Wallace x={wx} y={FEET} expression="happy" facing={-1} leftArm={50} rightArm={20} />
        <Experimenter x={1640} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
        {/* the hat with the slips, held out by the experimenter */}
        <rect x={700} y={580} width={220} height={22} rx={6} fill={PAL.wood} {...O} />
        <path d="M 720 602 L 720 905 M 900 602 L 900 905" stroke={PAL.woodDark} strokeWidth={10} />
        <g transform="translate(810 500)" {...O} strokeWidth={3}>
          <ellipse cx={0} cy={60} rx={110} ry={22} fill="#3d405b" />
          <path d="M -70 60 L -60 -20 Q 0 -36 60 -20 L 70 60 Z" fill="#3d405b" />
        </g>
      </Stage04>
      <Svg>
        {now >= T.wallace && <NameTag x={wx} y={300} name="Mr Wallace" sub={now >= T.actor ? "an actor" : "the other volunteer"} />}
        {/* two slips; the secret peek shows both say TEACHER */}
        {now >= T.drew &&
          [0, 1].map((k) => (
            <g key={k} transform={`translate(${640 + k * 190} ${400 - popAt(now, T.drew + k * 0.4) * 60}) rotate(${k ? 6 : -6})`}>
              <rect x={-80} y={-30} width={160} height={60} rx={6} fill={PAL.paper} {...O} strokeWidth={2.4} />
              <Txt x={0} y={10} t={peek > 0.5 ? "TEACHER" : "?"} size={peek > 0.5 ? 28 : 36} color={peek > 0.5 ? PAL.coral : INK} />
            </g>
          ))}
        <Chip x={810} y={190} t="IT WAS RIGGED" p={popAt(now, T.rigged)} size={40} fill={PAL.coral} />
        {now >= T.actor && (
          <g transform={`translate(${wx} 210) scale(${popAt(now, T.actor)})`}>
            <rect x={-70} y={-24} width={140} height={44} rx={10} fill={PAL.coral} {...O} />
            <Txt x={0} y={8} t="ACTOR" size={26} color={PAL.paper} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: the two rooms
const RoomsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const seated = now >= T.machine;
  return (
    <AbsoluteFill>
      <Stage04>
        <MilgramLab on={0}>
          <Wallace x={1600} y={FEET} sitting expression="neutral" />
          <rect x={1660} y={FEET - 150} width={40} height={18} rx={4} fill="#9aa3ad" {...O} />
          <path d="M 1700 750 Q 1760 700 1820 720" stroke="#3d405b" strokeWidth={4} fill="none" />
          {seated && <Ethan x={MILGRAM.panel - 120} y={FEET} era="teacher" sitting expression="neutral" />}
          <Experimenter x={MILGRAM.panel + 500} y={FEET} expression="neutral" facing={-1} leftArm={20} rightArm={20} />
        </MilgramLab>
      </Stage04>
      <Svg>
        <EraBadge text="1961 · YALE" />
        <Chip x={1580} y={140} t="THE LEARNER" p={popAt(now, T.strapped)} size={34} />
        <Chip x={1770} y={660} t="ELECTRODE" p={popAt(now, T.wrist)} size={26} fill={GOLD} />
        <Chip x={MILGRAM.panel} y={140} t="THE TEACHER" p={popAt(now, T.machine)} size={34} />
        {now >= T.machine + 0.6 && (
          <g opacity={ramp(now, T.machine + 0.6, T.machine + 1)}>
            <LabCard x={620} y={200} n={5} badge="1961–1963 · STANLEY MILGRAM" title="BEHAVIORAL STUDY OF OBEDIENCE" accent={PAL.coral} w={1000} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: the machine (Flow image → the panel up close)
const PanelScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flowEnd = T.thirty + 3.2;
  if (now < flowEnd)
    return (
      <AbsoluteFill>
        <ArchivePhoto src="brainwash/flow/flow2-switch-finger-CLEAN.png" p={prog(now, t0, flowEnd)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.14, x: -40, y: 0 }} caption="Illustration · AI image" />
        <Svg>
          <Chip x={960} y={150} t="30 SWITCHES · 15 TO 450 VOLTS" p={popAt(now, T.thirty + 0.3)} size={40} fill={GOLD} />
        </Svg>
      </AbsoluteFill>
    );
  const glow = now >= T.xxx ? 1 : 0;
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Svg>
        <ShockPanel x={960} y={300} s={1.4} on={0} glow={glow} />
        <HandCaption now={now} text="slight shock … danger … XXX" start={T.labels} end={T.labels + 3.6} x={960} y={860} size={56} light={false} />
        <Chip x={960} y={180} t="STEPS OF 15 VOLTS" p={popAt(now, flowEnd + 0.2)} size={38} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8: a sample shock
const SampleScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zap = now >= T.hurt - 0.6 && now < T.hurt + 0.4;
  const hand = toonHandAt(760, FEET, 1.5, 1, 30);
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#8d8173" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <Ethan x={760} y={FEET} era="teacher" expression={now >= T.hurt - 0.6 ? "shock" : "neutral"} rightArm={30} leftArm={20} />
        <rect x={hand.x - 22} y={hand.y - 34} width={44} height={20} rx={4} fill="#9aa3ad" {...O} />
        <Experimenter x={1300} y={FEET} expression="neutral" facing={-1} leftArm={30} rightArm={20} />
      </Stage04>
      <Svg>
        {zap && (
          <g transform={`translate(${hand.x} ${hand.y - 30})`} {...O} strokeWidth={3}>
            <path d="M 0 -70 L -26 -10 L 0 -10 L -14 50 L 34 -24 L 6 -24 L 22 -70 Z" fill={GOLD} />
          </g>
        )}
        <Chip x={960} y={180} t="SAMPLE SHOCK: 45 VOLTS" p={popAt(now, t0 + 1.2)} size={42} fill={GOLD} />
        <HandCaption now={now} text="it hurt" start={T.hurt} end={T.hurt + 0.6} x={960} y={1010} size={64} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 9: wrong answer → one switch higher
const ClimbScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const on = 1 + Math.min(3, Math.floor(ramp(now, t0 + 0.8, T.notice, 0, 3.99)));
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Svg>
        <ShockPanel x={960} y={520} s={1.4} on={on} />
        <g transform="translate(960 240)" {...O} strokeWidth={3}>
          <rect x={-300} y={-110} width={600} height={180} rx={14} fill={PAL.paper} />
          <Txt x={0} y={-50} t="BLUE: BOX · SKY · INK" size={36} />
          <Txt x={-120} y={30} t="ANSWER:" size={34} />
          <Txt x={60} y={30} t="✗" size={60} color={PAL.coral} />
        </g>
        <g transform="translate(1580 220)">
          <rect x={-110} y={-56} width={220} height={112} rx={14} fill="#2d2f45" {...O} />
          <Txt x={0} y={20} t={`${on * 15} V`} size={52} color={GOLD} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 10: the staircase
const StairScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const step = Math.min(9, Math.floor(ramp(now, T.fifteen, T.never + 1.5, 0, 9.99)));
  const sx = (k: number) => 220 + k * 140;
  const sy = (k: number) => 900 - k * 52;
  const camp = ramp(now, T.camps, T.camps + 0.6);
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        {Array.from({ length: 10 }, (_, k) => (
          <g key={k} {...O} strokeWidth={3}>
            <rect x={sx(k) - 60} y={sy(k)} width={140} height={1080 - sy(k)} fill={k === 0 ? PAL.sage : k >= 6 ? "#e0b8a8" : "#c7cdd6"} />
            <Txt x={sx(k) + 10} y={sy(k) + 44} t={`${(k + 1) * 15}`} size={26} />
          </g>
        ))}
        <Brain x={sx(step) + 10} y={sy(step)} scale={0.62} mood={step > 5 ? "worried" : "neutral"} leftArm={60 + 20 * Math.sin(now * 4)} rightArm={60 - 20 * Math.sin(now * 4)} />
        <Chip x={sx(0) + 40} y={sy(0) - 200} t="15 V: NOTHING" p={popAt(now, T.fifteen)} size={30} />
        <Chip x={sx(5) + 40} y={sy(5) - 220} t="90 OK → 105?" p={popAt(now, T.ninety)} size={30} />
        <HandCaption now={now} text="never a clear line where yes turns into no" start={T.never} end={T.neverEnd} hide={T.smallYes} x={960} y={140} size={52} light={false} />
        <g opacity={ramp(now, T.smallYes, T.smallYes + 0.5)}>
          <Chip x={1500} y={160} t="THE SMALL YES" p={1} size={44} fill={GOLD} />
        </g>
        {camp > 0.01 && (
          <g opacity={camp} transform="translate(560 300)">
            <rect x={-220} y={-50} width={440} height={100} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={0} y={-6} t="KOREA, 1951:" size={28} />
            <Txt x={0} y={32} t="the same staircase" size={30} color={PAL.coral} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11: 300 V — pounding; after 315, silence
const WallScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const pounding = now >= T.v300 && now < T.v315;
  const thump = pounding ? (Math.sin(now * 9) > 0.6 ? 1 : 0) : 0;
  const on = now >= T.v315 ? 21 : 20;
  return (
    <AbsoluteFill>
      <Stage04>
        <MilgramLab on={on} thump={thump}>
          <Wallace x={1600} y={FEET} sitting expression={pounding ? "angry" : "neutral"} leftArm={pounding ? 150 : 20} rightArm={20} />
          <Ethan x={MILGRAM.panel - 120} y={FEET} era="teacher" sitting expression="worried" sweat={1} />
          {/* the answer light */}
          <g transform={`translate(${MILGRAM.panel + 300} 330)`} {...O}>
            <rect x={-70} y={-40} width={140} height={80} rx={10} fill="#3d405b" />
            <circle cx={0} cy={0} r={20} fill={now >= T.v315 ? "#2d2f45" : "#ffd166"} />
          </g>
        </MilgramLab>
      </Stage04>
      <Svg>
        <Chip x={960} y={150} t={now >= T.v315 ? "315 V: SILENCE" : "300 V"} p={popAt(now, now >= T.v315 ? T.v315 : T.v300)} size={42} fill={now >= T.v315 ? "#c9ccd3" : GOLD} />
        <HandCaption now={now} text="no more answers" start={T.noMore} end={T.noMore + 0.9} x={960} y={1010} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 12: the four phrases; sweating, begging
const PRODS = [
  { t: "PLEASE CONTINUE.", at: () => T.prod1 },
  { t: "THE EXPERIMENT REQUIRES THAT YOU CONTINUE.", at: () => T.prod2 },
  { t: "IT IS ABSOLUTELY ESSENTIAL THAT YOU CONTINUE.", at: () => T.prod3 },
  { t: "YOU HAVE NO OTHER CHOICE, YOU MUST GO ON.", at: () => T.prod4 },
];
const ProdsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 420;
  const xx = 900;
  const hand = toonHandAt(xx, FEET, 1.5, -1, 30);
  const turned = now >= T.begged;
  const showProds = now < T.sweated;
  return (
    <AbsoluteFill style={{ background: "#e8e1d2" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#8d8173" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <Ethan x={ex} y={FEET} era="teacher" sitting expression={turned ? "worried" : now >= T.sweated ? "shock" : "worried"} sweat={now >= T.sweated ? 2 : 1} facing={1} leftArm={turned ? 140 : 20} rightArm={turned ? 140 : 20} />
        <Experimenter x={xx} y={FEET} expression="neutral" facing={-1} leftArm={30} rightArm={20} />
        <Clipboard x={hand.x - 10} y={hand.y - 20} rot={-10} />
        {now >= T.hesitated && now < T.hesitated + 3.2 && <NameTag x={xx} y={300} name="the experimenter" sub="grey lab coat" />}
      </Stage04>
      <Svg>
        {showProds &&
          PRODS.map((pr, k) => (
            <g key={k} transform={`translate(${1480} ${170 + k * 120}) scale(${popAt(now, pr.at())})`}>
              <rect x={-400} y={-44} width={800} height={88} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={-372} y={-8} t={`${k + 1}`} size={28} color={PAL.coral} anchor="start" />
              <Txt x={20} y={12} t={pr.t} size={pr.t.length > 30 ? 26 : 34} />
            </g>
          ))}
        {!showProds && (
          <g>
            <HandCaption now={now} text="sweated, trembled, argued" start={T.sweated} end={T.sweated + 2.2} hide={T.begged} x={960} y={1010} size={56} />
            <HandCaption now={now} text="check on the man next door" start={T.begged + 0.6} end={T.begged + 2.2} x={960} y={1010} size={56} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 13: the psychiatrists' prediction
const PredictScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Stage04>
        <rect x={0} y={780} width={1920} height={300} fill="#c9d6df" stroke="none" />
        <path d="M 0 780 L 1920 780" {...O} />
        <DrOld x={260} y={FEET} scale={1.2} expression="neutral" leftArm={20} rightArm={20} />
        <DrMid x={540} y={FEET} scale={1.2} expression="neutral" leftArm={20} rightArm={20} />
        <DrSuit x={1380} y={FEET} scale={1.2} expression="neutral" leftArm={20} rightArm={20} />
        <DrWoman x={1660} y={FEET} scale={1.2} expression="neutral" leftArm={20} rightArm={20} />
      </Stage04>
      <Svg>
        <Chip x={960} y={140} t="PSYCHIATRISTS' PREDICTION" p={popAt(now, T.before + 0.6)} size={40} />
        <g transform={`translate(960 420) scale(${popAt(now, T.guessed)})`}>
          <rect x={-230} y={-110} width={460} height={220} rx={20} fill={PAL.paper} {...O} strokeWidth={4} />
          <Txt x={0} y={-30} t="WILL GO ALL THE WAY:" size={28} />
          <Txt x={0} y={50} t="≈ 1 IN 1,000" size={64} color={PAL.blue} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 14: 26 of 40 — then Mr Wallace was fine
const ResultScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crack = ramp(now, t0, t0 + 0.5);
  const lit = Math.floor(ramp(now, T.fact + 0.6, T.pct, 0, 26.01));
  const fine = now >= T.remember;
  if (fine)
    return (
      <AbsoluteFill style={{ background: "#d9e2ea" }}>
        <Stage04>
          <rect x={0} y={780} width={1920} height={300} fill="#8d8173" stroke="none" />
          <path d="M 0 780 L 1920 780" {...O} />
          <Wallace x={960} y={FEET} scale={1.4} expression="happy" leftArm={20} rightArm={now >= T.fine ? 150 : 60} />
          <g transform={`translate(${toonHandAt(960, FEET, 1.4, -1, 20).x} ${toonHandAt(960, FEET, 1.4, -1, 20).y})`}>
            <path d="M -20 -40 L 20 -40 L 16 10 L -16 10 Z" fill={PAL.paper} {...O} strokeWidth={2.4} />
          </g>
        </Stage04>
        <Svg>
          <HandCaption now={now} text="no one was actually shocked" start={T.remember + 0.4} end={T.remember + 2.4} x={960} y={150} size={60} light={false} />
          <Chip x={960} y={1000} t="MR WALLACE WAS FINE" p={popAt(now, T.fine)} size={40} fill={PAL.sage} />
        </Svg>
      </AbsoluteFill>
    );
  return (
    <AbsoluteFill style={{ background: "#e6eef5" }}>
      <Svg>
        {/* the prediction card cracks and falls */}
        <g transform={`translate(${380} ${300 + crack * 40}) rotate(${-crack * 12})`} opacity={1 - crack * 0.6}>
          <rect x={-200} y={-90} width={400} height={180} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={20} t="≈ 1 IN 1,000" size={48} color={PAL.blue} />
          <path d="M -60 -90 L -20 -10 L -50 30 L 0 90" fill="none" stroke={INK} strokeWidth={4} />
        </g>
        {Array.from({ length: 40 }, (_, k) => {
          const x = 760 + (k % 10) * 100;
          const y = 300 + Math.floor(k / 10) * 150;
          const c = k < lit ? PAL.orange : "#c9ccd3";
          return (
            <g key={k} transform={`translate(${x} ${y})`} {...O} strokeWidth={2}>
              <circle cx={0} cy={-30} r={18} fill={c} />
              <path d="M -26 30 Q -26 -6 0 -6 Q 26 -6 26 30 Z" fill={c} />
            </g>
          );
        })}
        <g transform={`translate(380 720) scale(${popAt(now, T.fact + 0.3)})`}>
          <rect x={-220} y={-80} width={440} height={160} rx={18} fill="#2d2f45" {...O} />
          <Txt x={0} y={-6} t={`${lit} / 40`} size={62} color={GOLD} />
          <Txt x={0} y={52} t="WENT TO 450 V" size={28} color={PAL.paper} />
        </g>
        <Chip x={1210} y={960} t="65%" p={popAt(now, T.pct)} size={64} fill={PAL.orange} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 15: Skit 5 — the steering wheel
const Wheel: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={4}>
    <circle r={70} fill="none" stroke="#3d405b" strokeWidth={14} />
    <path d="M -64 0 L 64 0 M 0 0 L 0 64" stroke="#3d405b" strokeWidth={10} />
    <circle r={16} fill="#3d405b" />
    <rect x={-90} y={84} width={180} height={40} rx={10} fill={PAL.paper} strokeWidth={2} />
    <Txt x={0} y={112} t="MY CHOICES" size={24} />
  </g>
);
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const give = ramp(now, (SK.lines[1]?.start ?? t0) + 0.8, (SK.lines[1]?.start ?? t0) + 2);
  const ex = 560;
  const bx = 1000;
  const xx = 1560;
  const xh = toonHandAt(xx, FEET, 1.5, 1, 20);
  const to = toonHandAt(xx, FEET, 1.5, -1, 60);
  const wheelX = 1190 + give * (to.x - 1190);
  const wheelY = 620 + give * (to.y - 620);
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <rect x={60} y={560} width={330} height={110} rx={10} fill="#9aa3ad" {...O} />
          <Txt x={225} y={626} t="SHOCK PANEL" size={30} color={PAL.paper} />
          <Ethan x={ex} y={FEET} era="teacher" sitting expression={now >= (SK.lines[2]?.start ?? 0) ? "worried" : "neutral"} />
          <Brain x={bx} y={FEET} scale={1.0} mood="happy" leftArm={30} rightArm={give < 1 ? 80 : 30} />
          <Experimenter x={xx} y={FEET} expression="neutral" facing={-1} leftArm={60} rightArm={20} />
          <Clipboard x={xh.x + 6} y={xh.y - 20} rot={10} />
          <Wheel x={wheelX} y={wheelY} s={0.8} />
        </SkitSet>
      </Stage04>
      <Svg>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 520, y: 200, tx: ex, ty: 420, w: 640 },
            BRAIN: { x: 1120, y: 180, tx: bx, ty: 560, w: 860 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 16: the agentic state
const AgenticScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const handOver = ramp(now, T.once + 1, T.once + 2.6);
  const plugX = 900 + handOver * 520;
  return (
    <AbsoluteFill>
      <Stage04>
        <DoorRoom lit={[0.15, 0.15, 0.15, 0.6]}>
          <Brain x={760} y={985} scale={0.85} mood={now >= T.once + 2.6 ? "neutral" : "worried"} leftArm={30} rightArm={handOver < 1 ? 70 : 20} />
          <Experimenter x={1520} y={FEET + 70} expression="neutral" facing={-1} leftArm={50} rightArm={20} />
        </DoorRoom>
      </Stage04>
      <Svg>
        <Chip x={960} y={200} t="THE AGENTIC STATE" p={popAt(now, T.agentic)} size={48} fill={GOLD} hide={now >= T.his ? 0 : 1} />
        {/* the RESPONSIBILITY cable: from a socket by the Brain to the plug, handed over */}
        <path d={`M 560 860 Q 700 ${700 - handOver * 40} ${plugX} 700`} stroke="#3d405b" strokeWidth={6} fill="none" />
        <g transform={`translate(${plugX} 700)`} {...O}>
          <rect x={-30} y={-20} width={60} height={40} rx={6} fill="#5c6672" />
          <path d="M 30 -8 L 44 -8 M 30 8 L 44 8" strokeWidth={4} />
        </g>
        <g transform="translate(860 640)">
          <rect x={-150} y={-24} width={300} height={44} rx={10} fill={PAL.paper} {...O} />
          <Txt x={0} y={8} t="RESPONSIBILITY" size={26} />
        </g>
        <HandCaption now={now} text="his experiment" start={T.his} end={T.his + 0.9} hide={T.decision} x={960} y={140} size={60} light={false} />
        <HandCaption now={now} text="his decision" start={T.decision} end={T.decision + 0.8} hide={T.hands} x={960} y={140} size={60} light={false} />
        <HandCaption now={now} text="you're just the hands" start={T.hands} end={T.handsEnd} x={960} y={140} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P8_SCENES = [
  { from: T.start, to: T.y1961, C: BridgeScene },
  { from: T.y1961, to: T.people, C: YaleScene },
  { from: T.people, to: T.mailmen, C: AdScene },
  { from: T.mailmen, to: T.met, C: MenScene },
  { from: T.met, to: T.strapped, C: DrawScene },
  { from: T.strapped, to: T.thirty, C: RoomsScene },
  { from: T.thirty, to: T.sample, C: PanelScene },
  { from: T.sample, to: T.every, C: SampleScene },
  { from: T.every, to: T.notice, C: ClimbScene },
  { from: T.notice, to: T.v300, C: StairScene },
  { from: T.v300, to: T.hesitated, C: WallScene },
  { from: T.hesitated, to: T.before, C: ProdsScene },
  { from: T.before, to: T.fact, C: PredictScene },
  { from: T.fact, to: T.skit, C: ResultScene },
  { from: T.skit, to: T.agentic, C: SkitScene },
  { from: T.agentic, to: T.end, C: AgenticScene },
];

export const P8_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.tenYears + 0.4, name: "footsteps" },
  { at: T.whatWill, name: "whoosh" },
  { at: T.y1961, name: "camera-shutter" },
  { at: T.milgram, name: "camera-shutter" },
  { at: T.people, name: "whoosh-soft" },
  { at: T.four, name: "pop" },
  { at: T.mailmen, name: "pop-small" },
  { at: T.teachers, name: "pop-small" },
  { at: T.salesmen, name: "pop-small" },
  { at: T.factory, name: "pop-small" },
  { at: T.met, name: "whoosh-soft" },
  { at: T.drew, name: "swipe" },
  { at: T.rigged, name: "click" },
  { at: T.actor, name: "pop" },
  { at: T.strapped, name: "whoosh-soft" },
  { at: T.strapped + 0.6, name: "clank" },
  { at: T.machine + 0.6, name: "pop" },
  { at: T.thirty, name: "camera-shutter" },
  { at: T.thirty + 3.2, name: "whoosh-soft" },
  { at: T.xxx, name: "ding" },
  { at: T.sample, name: "whoosh-soft" },
  { at: T.hurt - 0.6, name: "neuron-zap", gain: 0.6, len: 0.6 },
  { at: T.every, name: "click" },
  { at: T.every + 1.5, name: "click" },
  { at: T.every + 3, name: "click" },
  { at: T.notice, name: "whoosh-soft" },
  { at: T.fifteen, name: "pop-small" },
  { at: T.ninety, name: "pop-small" },
  { at: T.smallYes, name: "ding" },
  { at: T.camps, name: "swipe" },
  { at: T.v300, name: "thud-synth" },
  { at: T.v315, name: "power-down" },
  { at: T.hesitated, name: "whoosh-soft" },
  { at: T.prod1, name: "marker" },
  { at: T.prod2, name: "marker" },
  { at: T.prod3, name: "marker" },
  { at: T.prod4, name: "marker" },
  { at: T.sweated, name: "heartbeat", gain: 0.6 },
  { at: T.before, name: "whoosh" },
  { at: T.guessed, name: "pop" },
  { at: T.fact, name: "crunch-synth" },
  { at: T.pct, name: "slam", gain: 0.7 },
  { at: T.remember, name: "whoosh-soft" },
  { at: T.fine, name: "sparkle-twinkle" },
  { at: T.skit, name: "whoosh" },
  { at: (SK.lines[1]?.start ?? T.skit) + 0.8, name: "swipe" },
  { at: T.agentic, name: "whoosh-soft" },
  { at: T.once + 1, name: "click" },
  { at: T.his, name: "pop-small" },
  { at: T.decision, name: "pop-small" },
  { at: T.hands, name: "pop" },
];
