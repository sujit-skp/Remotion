// Story 10 · Part 3: Ch 2 "Hour 24–36, the brake snaps", from "Normally, the front of your brain…" (PART2_END) to "…useful
// that was to the people asking the questions." (PART3_END). Script: script-beats.md (CHAPTER 2). Shot plan: plan.md.
//  M  HEAD ROOM: brake desk (FRONT BRAIN) keeps the alarm in check — traffic → alarm flash → lever → TUESDAY calendar with a
//     tiny tiger; split screen SLEPT vs ≈ 35 H AWAKE (+60 %); the cable goes slack; a new wire lights FIGHT OR FLIGHT;
//     a pendulum ALARM ↔ REWARD (J Neurosci 2011, Gujar et al.).
//  N  KITCHEN at dusk: toast on the floor (frown) → laughing at the ceiling fan, ≈ 3 MINUTES.
//  O  LIVING desk as a game table: Sleep 2007 card (Venkatraman, Chuah, Huettel & Chee); Ethan pushes all his chips (RISK),
//     the LOSS WARNING bulb dims.
//  P  OFFICE: three coworkers wave; J Neurosci 2015 card + a row of 70-face scale (smile → frown); blue haze, they look
//     threatening, then friendly again → J Neurosci 2019 (Krause): Ethan stubs his toe, a big zigzag; PAIN SIGNAL ↑ /
//     PAIN CONTROL ↓ dials.
//  Q  NIGHT: Trump on a crescent moon (why one night?) → sleep lab: a sleeper, DREAM SLEEP (R.E.M.), the stress tap closes
//     (NORADRENALINE OFF), film reels replay red → blue, "overnight therapy" → Ethan's head room: tap wide open, orange puddle.
//  R  The room darkens → Flow still of an empty interrogation room ("Illustration · AI image"), SOVIET PRISONS · 1940s
//     (MEMOIRS) → a framed Story 07 thumbnail: HOW BRAINWASHING ACTUALLY WORKS.
// Facts: review.md (Yoo 2007 Curr Biol; Gujar 2011; Venkatraman 2007; Goldstein-Piekarski 2015; Krause 2019; HRW 2005).
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { PART2_END } from "../part2/ch1b";
import { Chip, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, PAL, Person } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O, Sign } from "../lib/places";
import { APT, APT_W, Apartment, HEAD, HEAD_W, HeadRoom, LAB, LAB_W, Lab, OFFICE_W, Office } from "../lib/sets";
import { ArchivePhoto, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART2_END;
const T = {
  normally: at("Normally, the front of your brain", A0),
  traffic: at("cuts you off in traffic", A0),
  alarmOff: at("The alarm goes off", A0),
  relax: at("relax, it's not a tiger", A0),
  tuesday: at("it's a Tuesday", A0),
  slept: at("In the people who had slept", A0),
  hadnt: at("In the people who hadn't", A0),
  sixty: at("more than sixty percent", A0),
  weaker: at("front brain was weaker", A0),
  slack: at("had gone slack", A0),
  brainstem: at("an older area in the brainstem", A0),
  fight: at("fight-or-flight response", A0),
  swing: at("Walker's team found the opposite", A0),
  y2011: at("In 2011, they showed", A0),
  pleasant: at("Pleasant pictures felt", A0),
  snapping: at("Which is why, after a night up", A0),
  laughing: at("laughing at nothing", A0),
  three: at("about three minutes", A0),
  decisions: at("That swing shows up in decisions", A0),
  huettel: at("In 2007, Scott Huettel", A0),
  risky: at("fired harder for risky", A0),
  losses: at("react to losses went quieter", A0),
  faces: at("And then there are faces", A0),
  y2015: at("In 2015, Walker's lab", A0),
  seventy: at("seventy faces", A0),
  trouble: at("had trouble telling them apart", A0),
  threat: at("leaned toward seeing a threat", A0),
  pain: at("Even pain gets louder", A0),
  y2019: at("In 2019, the same lab", A0),
  sooner: at("felt pain sooner", A0),
  registers: at("The brain area that registers pain", A0),
  turnDown: at("help turn pain down", A0),
  why: at("Why does one night do so much", A0),
  rem: at("points to dream sleep", A0),
  noradr: at("switches off one of its main stress chemicals", A0),
  therapy: at("Walker calls it overnight therapy", A0),
  therapyEnd: endOf("overnight therapy", A0),
  replayed: at("get replayed without the stress", A0),
  skipped: at("Ethan skipped that", A0),
  tap: at("His stress tap has been running", A0),
  beyond: at("far beyond a bad mood", A0),
  tool: at("Sleep deprivation is an old interrogation tool", A0),
  soviet: at("Prisoners of Soviet jails", A0),
  sign: at("until they would sign anything", A0),
  brainwash: at("If you watched our film on brainwashing", A0),
  asking: endOf("the people asking the questions", A0),
};
export const PART3_END = (T.asking + at("In 2016, Elizabeth Loftus", A0)) / 2;

const B = {
  kitchen: T.snapping - 0.3,
  game: T.decisions - 0.3,
  office: T.faces - 0.3,
  moon: T.why - 0.3,
  lab: T.rem - 0.2,
  tapRoom: T.skipped - 0.3,
  photo: T.tool - 0.3,
};

/** Slide transition: the new view comes in from the right while the old one leaves left. */
export const Slide: React.FC<{ readonly now: number; readonly at: number; readonly from: React.ReactNode; readonly to: React.ReactNode; readonly dur?: number }> = ({ now, at: t, from, to, dur = 0.7 }) => {
  const k = smooth(ramp(now, t, t + dur));
  if (k <= 0) return <g>{from}</g>;
  if (k >= 1) return <g>{to}</g>;
  return (
    <g>
      <g transform={`translate(${-1920 * k} 0)`}>{from}</g>
      <g transform={`translate(${1920 * (1 - k)} 0)`}>{to}</g>
    </g>
  );
};

// ================================================================ M · head room: brake, alarm, pendulum
const HM_KEYS: readonly CamKey[] = [
  [A0, 1.25, 3200, 470],
  [T.normally + 0.2, 1.25, 3200, 470],
  [T.normally + 1.2, 1.15, 2550, 470],
  [T.swing - 0.3, 1.15, 2550, 470],
  [T.swing + 0.7, 1.15, 3450, 470],
  [B.kitchen + 0.2, 1.15, 3450, 470],
];
const PEND = { x: 3640, top: 120, len: 380 };
const Pendulum: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = smooth(ramp(now, T.swing, T.swing + 0.5));
  if (p <= 0.01) return null;
  const bias = 22 * smooth(ramp(now, T.y2011, T.pleasant));
  const a = (1 - bias / 40) * 28 * Math.sin((now - T.swing) * 3.2) + bias;
  const rad = (a * Math.PI) / 180;
  const bx = PEND.x + Math.sin(rad) * PEND.len;
  const by = PEND.top + Math.cos(rad) * PEND.len;
  return (
    <g opacity={p}>
      <path d={`M ${PEND.x} ${PEND.top} L ${bx} ${by}`} stroke={INK} strokeWidth={6} />
      <circle cx={PEND.x} cy={PEND.top} r={12} fill="#9aa3ad" {...O} />
      <circle cx={bx} cy={by} r={46} fill={a > 0 ? PAL.orange : PAL.blue} {...O} />
      <g transform={`translate(${PEND.x - 230} ${PEND.top + PEND.len + 90})`}>
        <rect x={-90} y={-30} width={180} height={52} rx={12} fill="#bfe0f5" {...O} />
        <Txt x={0} y={8} t="ALARM" size={28} color={PAL.navy} />
      </g>
      <g transform={`translate(${PEND.x + 230} ${PEND.top + PEND.len + 90})`}>
        <rect x={-100} y={-30} width={200} height={52} rx={12} fill="#f9d2a8" {...O} />
        <Txt x={0} y={8} t="REWARD" size={28} color={PAL.navy} />
      </g>
    </g>
  );
};
const Calendar: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g transform={`translate(2300 360) scale(${Math.min(1.08, p)})`} {...O}>
      <rect x={-90} y={-80} width={180} height={170} rx={10} fill={PAL.paper} />
      <rect x={-90} y={-80} width={180} height={40} rx={10} fill={PAL.coral} />
      <Txt x={0} y={-50} t="TUESDAY" size={24} color={PAL.paper} />
      {/* a tiny, unthreatening tiger */}
      <ellipse cx={0} cy={36} rx={44} ry={30} fill={PAL.orange} />
      <circle cx={30} cy={8} r={22} fill={PAL.orange} />
      <path d="M -20 14 l 0 40 M -2 10 l 0 46 M 16 18 l 0 34" stroke={INK} strokeWidth={4} />
      <circle cx={36} cy={4} r={3} fill={INK} />
    </g>
  ) : null;
const HeadM: React.FC<{ readonly now: number }> = ({ now }) => {
  const cable = Math.min(smooth(ramp(now, T.normally, T.normally + 1.2)) * 0.65 + 0.35, 1 - 0.8 * smooth(ramp(now, T.weaker, T.slack + 0.6)));
  const flash = win(now, T.alarmOff - 0.1, T.relax + 0.4, 0.15, 0.6);
  const glow = Math.max(flash, 0.75 * smooth(ramp(now, T.hadnt, T.sixty + 0.4)) * (1 - smooth(ramp(now, T.swing, T.swing + 0.6))));
  const pull = win(now, T.relax - 0.2, T.slept - 0.3, 0.3, 0.4);
  const stem = smooth(ramp(now, T.brainstem, T.fight)) * (1 - smooth(ramp(now, T.swing + 0.6, T.swing + 1.2)));
  return (
    <SafeShot now={now} keys={HM_KEYS} worldW={HEAD_W}>
      <HeadRoom tank={0.75} lamps={0.35} cable={cable} alarmGlow={glow}>
        {stem > 0.01 && (
          <g opacity={stem}>
            <rect x={HEAD.stem - 170} y={FEET - 320} width={340} height={210} rx={26} fill={PAL.orange} opacity={0.35} stroke="none" />
            <path d={`M ${HEAD.stem} ${FEET - 464} L ${HEAD.stem} ${FEET - 300}`} stroke={PAL.orange} strokeWidth={12} />
          </g>
        )}
        <Calendar p={popAt(now, T.tuesday) * (1 - smooth(ramp(now, T.slept - 0.3, T.slept)))} />
        <Pendulum now={now} />
        <Brain x={2000} y={FEET} scale={0.9} mood={now > T.slack ? "worried" : flash > 0.3 ? "shock" : "happy"} leftArm={30} rightArm={60 + 80 * pull} />
        <BrainGear x={2000} y={FEET} scale={0.9} kit="headset" />
        <HostLive now={now} x={2850} y={FEET} scale={0.66} facing={now > T.swing ? 1 : -1} mood={now > T.slack ? "worried" : "happy"} />
        <Chip x={2300} y={230} t="FRONT BRAIN" p={popAt(now, T.normally + 1) * (1 - smooth(ramp(now, T.slept - 0.3, T.slept)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <Chip x={2300} y={230} t="BRAKE CABLE SLACK" p={popAt(now, T.slack) * (1 - smooth(ramp(now, T.swing - 0.3, T.swing)))} size={30} color={PAL.paper} fill={PAL.coral} />
      </HeadRoom>
    </SafeShot>
  );
};
/** Split screen SLEPT vs ≈ 35 H AWAKE: the same alarm, two glow sizes. Screen space. */
const Split: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.slept - 0.1, T.weaker - 0.3, 0.35, 0.35);
  if (p <= 0.01) return null;
  const big = smooth(ramp(now, T.hadnt + 0.3, T.sixty + 0.6));
  const Alarm: React.FC<{ readonly x: number; readonly g: number }> = ({ x, g }) => (
    <g>
      <circle cx={x} cy={560} r={120 + 120 * g} fill={PAL.orange} opacity={0.18 + 0.25 * g} stroke="none" />
      <g {...O}>
        <ellipse cx={x} cy={560} rx={130} ry={96} fill={PAL.paper} />
        <ellipse cx={x - 44} cy={560} rx={34} ry={52} fill={PAL.orange} transform={`rotate(-18 ${x - 44} 560)`} />
        <ellipse cx={x + 44} cy={560} rx={34} ry={52} fill={PAL.orange} transform={`rotate(18 ${x + 44} 560)`} />
      </g>
    </g>
  );
  return (
    <g opacity={p}>
      <rect x={0} y={0} width={960} height={1080} fill="#e3f0f7" stroke="none" />
      <rect x={960} y={0} width={960} height={1080} fill="#fbe7d6" stroke="none" />
      <path d="M 960 0 L 960 1080" stroke={INK} strokeWidth={4} />
      <Chip x={480} y={200} t="SLEPT" p={1} size={40} color={PAL.paper} fill={PAL.blue} />
      <Chip x={1440} y={200} t="≈ 35 H AWAKE" p={popAt(now, T.hadnt)} size={40} color={PAL.paper} fill={PAL.orange} />
      <Alarm x={480} g={0.15} />
      {now > T.hadnt && <Alarm x={1440} g={0.15 + 0.85 * big} />}
      <Chip x={1440} y={900} t="+60 %" p={popAt(now, T.sixty)} size={64} color={PAL.paper} fill={PAL.coral} />
      <Txt x={480} y={900} t="the way it should" size={40} color={PAL.navy} font="'Patrick Hand', cursive" />
    </g>
  );
};

// ================================================================ N · kitchen at dusk
const KN_KEYS: readonly CamKey[] = [[B.kitchen, 1.25, 2600, 520]];
const ETHAN_K = 2600;
const Kitchen: React.FC<{ readonly now: number }> = ({ now }) => {
  const laugh = now > T.laughing - 0.2;
  const spin = (now * 260) % 360;
  return (
    <SafeShot now={now} keys={KN_KEYS} worldW={APT_W}>
      <Apartment time="dusk" clockH={6} clockM={30} alarmText="6:30">
        {/* ceiling fan */}
        <g {...O}>
          <path d={`M ${ETHAN_K + 60} -80 L ${ETHAN_K + 60} 150`} strokeWidth={6} />
          <g transform={`translate(${ETHAN_K + 60} 160) scale(1 0.32) rotate(${spin})`}>
            {[0, 90, 180, 270].map((r) => (
              <ellipse key={r} cx={0} cy={-120} rx={34} ry={110} fill={PAL.wood} transform={`rotate(${r})`} />
            ))}
          </g>
          <circle cx={ETHAN_K + 60} cy={160} r={22} fill="#9aa3ad" />
        </g>
        {/* the toast, butter side down */}
        <g {...O}>
          <rect x={APT.espresso + 10} y={FEET - 26} width={110} height={24} rx={8} fill="#d9a35e" />
          <path d={`M ${APT.espresso + 18} ${FEET - 2} L ${APT.espresso + 112} ${FEET - 2}`} stroke="#ffe58a" strokeWidth={6} />
        </g>
        <Ethan x={ETHAN_K} y={FEET} scale={1.5} facing={laugh ? 1 : -1} tired={0.8} expression={laugh ? "grin" : "angry"} leftArm={laugh ? 40 : 14} rightArm={laugh ? 40 : 14} />
        <HostLive now={now} x={3130} y={FEET} scale={0.66} facing={-1} mood={laugh ? "wink" : "surprised"} />
      </Apartment>
    </SafeShot>
  );
};

// ================================================================ O · living desk as a game table
const GO_KEYS: readonly CamKey[] = [[B.game, 1.1, 4150, 490]];
const Game: React.FC<{ readonly now: number }> = ({ now }) => {
  const push = smooth(ramp(now, T.risky, T.risky + 0.8));
  const bulb = 1 - smooth(ramp(now, T.losses, T.losses + 0.6));
  const cx = 3912 + 80 * push;
  return (
    <SafeShot now={now} keys={GO_KEYS} worldW={APT_W}>
      <Apartment time="dusk" clockH={6} clockM={45} alarmText="6:45">
        <Chair x={3880} facing={1} />
        <Ethan x={3880} y={FEET} scale={1.5} sitting tired={0.8} expression={push > 0.5 ? "grin" : "smug"} leftArm={10} rightArm={52 + 14 * push} />
        {/* chip stacks */}
        {[0, 1, 2].map((s) => (
          <g key={s} {...O}>
            {[0, 1, 2, 3, 4].map((i) => (
              <ellipse key={i} cx={cx + s * 46} cy={FEET - 312 - i * 10} rx={20} ry={7} fill={[PAL.coral, PAL.mustard, PAL.blue][s]} />
            ))}
          </g>
        ))}
        {/* LOSS WARNING bulb */}
        <g {...O}>
          <path d={`M 4475 ${FEET - 300} L 4475 ${FEET - 400}`} strokeWidth={5} />
          {bulb > 0.05 && <circle cx={4475} cy={FEET - 424} r={44} fill="#fff3b0" opacity={0.6 * bulb} stroke="none" />}
          <circle cx={4475} cy={FEET - 424} r={22} fill={bulb > 0.5 ? "#ffe58a" : "#bdb7a6"} />
        </g>
        <Sign x={4440} y={FEET - 500} t="LOSS WARNING" size={22} />
        <HostLive now={now} x={4640} y={FEET} scale={0.66} facing={-1} mood={push > 0.5 ? "worried" : "thinking"} />
      </Apartment>
    </SafeShot>
  );
};

// ================================================================ P · office: faces + pain
const OF_KEYS: readonly CamKey[] = [[B.office, 1.1, 1950, 520]];
const PEOPLE = [1790, 1990, 2190];
const OfficeFP: React.FC<{ readonly now: number }> = ({ now }) => {
  const threat = win(now, T.threat - 0.2, T.pain - 0.4, 0.3, 0.4);
  const ouch = now > T.sooner;
  return (
    <SafeShot now={now} keys={OF_KEYS} worldW={OFFICE_W}>
      <Office>
        {PEOPLE.map((x, i) => (
          <Person key={x} n={[0, 2, 5][i]} x={x} y={FEET} scale={1.3} facing={-1} expression={threat > 0.5 ? "angry" : "happy"} leftArm={14} rightArm={now < T.trouble ? 140 + 15 * Math.sin(now * 8 + i) : 14} />
        ))}
        <Ethan x={1350} y={FEET} scale={1.5} facing={1} tired={0.85} expression={ouch && now < T.why ? "shock" : threat > 0.5 ? "worried" : "neutral"} leftArm={14} rightArm={14} />
        {ouch && now < T.registers + 1 && (
          <path d={`M 1400 ${FEET - 10} L 1440 ${FEET - 120} L 1400 ${FEET - 160} L 1450 ${FEET - 300} L 1410 ${FEET - 340} L 1470 ${FEET - 480}`} fill="none" stroke={PAL.orange} strokeWidth={14} strokeLinejoin="round" opacity={win(now, T.sooner, T.registers + 0.6, 0.1, 0.4)} />
        )}
        <HostLive now={now} x={2600} y={FEET} scale={0.66} facing={-1} mood={threat > 0.5 ? "worried" : "thinking"} />
      </Office>
    </SafeShot>
  );
};
const FaceRow: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g opacity={p}>
      <rect x={360} y={130} width={1200} height={200} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {Array.from({ length: 7 }, (_, i) => {
        const x = 460 + i * 166;
        const m = 1 - i / 3; // +1 smile → −1 frown
        return (
          <g key={i} {...O}>
            <circle cx={x} cy={220} r={50} fill={i < 3 ? "#fde7a8" : i === 3 ? "#eee" : "#f9c7b0"} />
            <circle cx={x - 16} cy={208} r={5} fill={INK} />
            <circle cx={x + 16} cy={208} r={5} fill={INK} />
            <path d={`M ${x - 20} ${240 - 6 * m} Q ${x} ${240 + 18 * m} ${x + 20} ${240 - 6 * m}`} fill="none" strokeWidth={4} />
            {i > 3 && <path d={`M ${x - 26} 194 L ${x - 8} 200 M ${x + 26} 194 L ${x + 8} 200`} strokeWidth={4} />}
          </g>
        );
      })}
      <Txt x={460} y={310} t="FRIENDLY" size={22} color={PAL.blue} />
      <Txt x={1456} y={310} t="THREATENING" size={22} color={PAL.orange} />
    </g>
  ) : null;
const Dials: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const up = smooth(ramp(now, T.registers + 0.4, T.registers + 1.4));
  const down = smooth(ramp(now, T.turnDown, T.turnDown + 1));
  const Dial: React.FC<{ readonly x: number; readonly v: number; readonly label: string; readonly c: string }> = ({ x, v, label, c }) => {
    const a = (-80 + 160 * v) * (Math.PI / 180);
    return (
      <g>
        <path d={`M ${x - 120} 260 A 120 120 0 0 1 ${x + 120} 260`} fill={PAL.paper} {...O} strokeWidth={4} />
        <path d={`M ${x} 260 L ${x + Math.sin(a) * 100} ${260 - Math.cos(a) * 100}`} stroke={c} strokeWidth={9} strokeLinecap="round" />
        <circle cx={x} cy={260} r={10} fill={INK} />
        <Txt x={x} y={310} t={label} size={26} color={c} />
      </g>
    );
  };
  return (
    <g opacity={p}>
      <rect x={560} y={100} width={800} height={240} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <Dial x={760} v={0.35 + 0.55 * up} label="PAIN SIGNAL" c={PAL.orange} />
      <Dial x={1160} v={0.65 - 0.5 * down} label="PAIN CONTROL" c={PAL.blue} />
    </g>
  );
};

// ================================================================ Q · night: moon → sleep lab → Ethan's tap
const MoonSeat: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
    {[[200, 160], [420, 300], [1500, 140], [1700, 380], [300, 780], [1620, 820], [900, 120]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r={5 + (i % 3)} fill="#f6f1d3" opacity={0.6 + 0.4 * Math.sin(now * 3 + i)} />
    ))}
    <g {...O}>
      <path d="M 960 220 A 330 330 0 1 0 1160 820 A 270 270 0 1 1 960 220 Z" fill="#f6e7a6" strokeWidth={4} />
    </g>
    <HostLive now={now} x={870} y={800} scale={0.8} facing={1} mood="thinking" pointer="point" rim />
    <path d="M 1010 520 Q 1250 600 1240 880" fill="none" stroke="#eef2fa" strokeWidth={3} strokeDasharray="10 8" />
  </g>
);
const LQ_KEYS: readonly CamKey[] = [[B.lab, 1.15, 4500, 520]];
const Reel: React.FC<{ readonly x: number; readonly y: number; readonly calm: number }> = ({ x, y, calm }) => (
  <g {...O}>
    <circle cx={x} cy={y} r={46} fill={PAL.paper} stroke={calm > 0.5 ? PAL.blue : PAL.coral} strokeWidth={8} />
    {[0, 72, 144, 216, 288].map((r) => (
      <circle key={r} cx={x + Math.sin((r * Math.PI) / 180) * 26} cy={y - Math.cos((r * Math.PI) / 180) * 26} r={9} fill="#c9ced6" />
    ))}
    <circle cx={x} cy={y} r={7} fill={INK} />
  </g>
);
const SleepLab: React.FC<{ readonly now: number }> = ({ now }) => {
  const reels = smooth(ramp(now, T.therapy - 0.2, T.therapy + 0.4)) * (1 - smooth(ramp(now, T.skipped - 0.4, T.skipped)));
  const calm = smooth(ramp(now, T.replayed, T.replayed + 2));
  return (
    <SafeShot now={now} keys={LQ_KEYS} worldW={LAB_W}>
      <Lab penWaves={5}>
        <rect x={3600} y={-80} width={1880} height={1240} fill="#3b4a7a" opacity={0.25} stroke="none" />
        {/* the sleeper: head on the pillow, a blanket hump */}
        <g {...O}>
          <ellipse cx={LAB.sleepBed - 290} cy={FEET - 176} rx={70} ry={20} fill={PAL.paper} />
          <path d={`M ${LAB.sleepBed - 240} ${FEET - 165} Q ${LAB.sleepBed + 40} ${FEET - 245} ${LAB.sleepBed + 350} ${FEET - 165} Z`} fill="#6c8ec9" />
          <circle cx={LAB.sleepBed - 290} cy={FEET - 212} r={44} fill={PAL.paper} />
          <path d={`M ${LAB.sleepBed - 330} ${FEET - 227} Q ${LAB.sleepBed - 290} ${FEET - 272} ${LAB.sleepBed - 250} ${FEET - 227}`} fill="#3a2416" />
          <path d={`M ${LAB.sleepBed - 304} ${FEET - 207} q 8 6 16 0 M ${LAB.sleepBed - 280} ${FEET - 207} q 8 6 16 0`} fill="none" />
        </g>
        <Txt x={LAB.sleepBed - 150} y={FEET - 340 - 12 * Math.sin(now * 2)} t="z z" size={40} color={PAL.navy} />
        {reels > 0.01 && (
          <g opacity={reels}>
            {[0, 1, 2].map((i) => (
              <Reel key={i} x={LAB.sleepBed - 200 + i * 170} y={FEET - 560 + 18 * Math.sin(now * 2 + i)} calm={calm > (i + 1) / 4 ? 1 : 0} />
            ))}
          </g>
        )}
        <HostLive now={now} x={3880} y={FEET} scale={0.66} facing={1} mood="happy" />
      </Lab>
    </SafeShot>
  );
};
/** The stress tap closing (inset in a thought cloud over the sleeper): `close` 0–1. */
const TapIcon: React.FC<{ readonly x: number; readonly y: number; readonly close: number; readonly now: number }> = ({ x, y, close, now }) => (
  <g {...O}>
    <path d={`M ${x - 70} ${y - 20} L ${x + 10} ${y - 20} L ${x + 10} ${y + 10}`} fill="none" strokeWidth={22} stroke={INK} />
    <path d={`M ${x - 70} ${y - 20} L ${x + 10} ${y - 20} L ${x + 10} ${y + 10}`} fill="none" strokeWidth={16} stroke="#9aa3ad" />
    <rect x={x - 26} y={y - 52} width={60} height={16} rx={6} fill={PAL.coral} transform={`rotate(${80 * (1 - close)} ${x + 4} ${y - 44})`} />
    {close < 0.95 && <circle cx={x + 10} cy={y + 26 + ((now * 120) % 30)} r={7 * (1 - close)} fill={PAL.orange} />}
  </g>
);
const TR_KEYS: readonly CamKey[] = [[B.tapRoom, 1.2, 4600, 470]];
const TapRoom: React.FC<{ readonly now: number }> = ({ now }) => {
  const puddle = smooth(ramp(now, T.tap, T.tap + 1.5));
  return (
    <SafeShot now={now} keys={TR_KEYS} worldW={HEAD_W}>
      <HeadRoom tank={0.8} lamps={0.3} cable={0.2} tap={1} alarmGlow={0.4}>
        <ellipse cx={HEAD.tap} cy={FEET - 6} rx={60 + 160 * puddle} ry={12 + 16 * puddle} fill={PAL.orange} opacity={0.75} {...O} />
        <HostLive now={now} x={4720} y={FEET} scale={0.66} facing={1} mood="worried" />
      </HeadRoom>
    </SafeShot>
  );
};

// ================================================================ scenes
const HeadMScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2011 - 0.1, T.snapping - 0.4, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadM now={now} />
        <Split now={now} />
        <Chip x={960} y={180} t="FIGHT OR FLIGHT · LOUDER" p={popAt(now, T.fight) * (1 - smooth(ramp(now, T.swing - 0.3, T.swing)))} size={34} color={PAL.paper} fill={PAL.orange} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="J NEUROSCIENCE · 2011 · GUJAR ET AL." title="REWARD AREAS OVERREACT" line="pleasant pictures feel extra pleasant" w={1040} />
          </g>
        )}
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const KitchenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.kitchen} from={<HeadM now={now} />} to={<Kitchen now={now} />} />
        <Chip x={560} y={170} t="SNAP → LAUGH" p={popAt(now, T.laughing) * (1 - smooth(ramp(now, B.game - 0.3, B.game)))} size={36} color={PAL.paper} fill={PAL.plum} />
        <Chip x={560} y={260} t="≈ 3 MINUTES" p={popAt(now, T.three) * (1 - smooth(ramp(now, B.game - 0.3, B.game)))} size={32} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const GameScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.huettel - 0.1, T.risky - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.game} from={<Kitchen now={now} />} to={<Game now={now} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="SLEEP · 2007 · VENKATRAMAN, CHUAH, HUETTEL & CHEE" title="A NIGHT AWAKE, THEN BETS" line="a choice of safe and risky bets" w={1180} />
          </g>
        )}
        <Chip x={1150} y={230} t="REWARD AREA LOUDER" p={popAt(now, T.risky + 0.3) * (1 - smooth(ramp(now, B.office - 0.3, B.office)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1150} y={320} t="LOSS AREAS QUIETER" p={popAt(now, T.losses + 0.3) * (1 - smooth(ramp(now, B.office - 0.3, B.office)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const OfficeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card15 = win(now, T.y2015 - 0.1, T.seventy + 0.4, 0.3, 0.3);
  const card19 = win(now, T.y2019 - 0.1, T.registers - 0.3, 0.3, 0.3);
  const haze = win(now, T.trouble, T.pain - 0.4, 0.4, 0.4);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.office} from={<Game now={now} />} to={<OfficeFP now={now} />} />
        {haze > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#4a6fb0" opacity={0.28 * haze} stroke="none" />}
        {card15 > 0.01 && (
          <g opacity={card15}>
            <LabCard x={960} y={60} badge="J NEUROSCIENCE · 2015 · GOLDSTEIN-PIEKARSKI ET AL." title="70 FACES, AFTER A NIGHT AWAKE" w={1180} />
          </g>
        )}
        <FaceRow p={win(now, T.seventy + 0.6, T.trouble + 0.8, 0.3, 0.3)} />
        <Chip x={960} y={160} t="SEES MORE THREAT" p={popAt(now, T.threat) * (1 - smooth(ramp(now, T.pain - 0.4, T.pain)))} size={36} color={PAL.paper} fill={PAL.orange} />
        {card19 > 0.01 && (
          <g opacity={card19}>
            <LabCard x={960} y={60} badge="J NEUROSCIENCE · 2019 · KRAUSE ET AL." title="PAIN FELT SOONER" w={1000} />
          </g>
        )}
        <Dials now={now} p={win(now, T.registers, B.moon - 0.3, 0.3, 0.3)} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const NightScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const moonIn = smooth(ramp(now, B.moon, B.moon + 0.5));
  const labIn = smooth(ramp(now, B.lab, B.lab + 0.6));
  const toTap = smooth(ramp(now, B.tapRoom, B.tapRoom + 0.7));
  const close = smooth(ramp(now, T.noradr + 0.6, T.noradr + 2));
  const cloud = win(now, T.noradr - 0.2, T.therapy - 0.2, 0.3, 0.3);
  const sleeperHead = screenPos(LQ_KEYS, now, LAB.sleepBed - 290, FEET - 330, LAB_W);
  return (
    <AbsoluteFill>
      <Svg>
        {labIn < 1 && moonIn < 1 && <OfficeFP now={now} />}
        {labIn < 1 && (
          <g opacity={moonIn}>
            <MoonSeat now={now} />
          </g>
        )}
        {labIn > 0 && toTap < 1 && (
          <g opacity={labIn}>
            <SleepLab now={now} />
            <ThoughtCloud x={sleeperHead.x + 300} y={240} from={{ x: sleeperHead.x + 40, y: sleeperHead.y - 40 }} p={cloud}>
              <TapIcon x={sleeperHead.x + 300} y={250} close={close} now={now} />
            </ThoughtCloud>
            <HandCaption now={now} text="overnight therapy" start={T.therapy + 0.4} end={T.therapyEnd} hide={T.skipped - 0.3} x={1300} y={200} size={60} light={false} />
          </g>
        )}
        {toTap > 0 && (
          <g transform={`translate(${1920 * (1 - toTap)} 0)`}>
            <TapRoom now={now} />
          </g>
        )}
        <Chip x={960} y={980} t="WHY DOES ONE NIGHT DO SO MUCH?" p={popAt(now, T.why + 0.2) * (1 - smooth(ramp(now, B.lab - 0.3, B.lab)))} size={34} color={PAL.navy} />
        <Chip x={560} y={170} t="DREAM SLEEP · R.E.M." p={popAt(now, T.rem + 0.3) * (1 - smooth(ramp(now, T.noradr - 0.3, T.noradr)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1450} y={430} t="NORADRENALINE OFF" p={popAt(now, T.noradr + 1.4) * (1 - smooth(ramp(now, T.therapy - 0.3, T.therapy)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={180} t="ETHAN: TAP OPEN FOR 36 H" p={popAt(now, T.tap) * (1 - smooth(ramp(now, B.photo - 0.3, B.photo)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const PhotoScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dark = smooth(ramp(now, T.beyond, T.tool - 0.1));
  const photo = smooth(ramp(now, B.photo + 0.3, B.photo + 1));
  const frame = popAt(now, T.brainwash + 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <TapRoom now={now} />
      </Svg>
      <AbsoluteFill style={{ background: "#0d1018", opacity: dark * (1 - photo) }} />
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/flow/interrogation-room.png" p={clamp01((now - B.photo) / (PART3_END + 4 - B.photo))} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.12, x: -20, y: -10 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      <Svg>
        <Chip x={560} y={150} t="SOVIET PRISONS · 1940s" p={popAt(now, T.soviet) * (1 - smooth(ramp(now, T.brainwash - 0.3, T.brainwash)))} size={38} color={PAL.paper} fill={INK} />
        <Chip x={560} y={240} t="(PRISONERS' MEMOIRS)" p={popAt(now, T.soviet + 0.5) * (1 - smooth(ramp(now, T.brainwash - 0.3, T.brainwash)))} size={28} />
        <Chip x={560} y={330} t="KEPT AWAKE → SIGNED" p={popAt(now, T.sign) * (1 - smooth(ramp(now, T.brainwash - 0.3, T.brainwash)))} size={30} color={PAL.paper} fill={PAL.coral} />
        {frame > 0.01 && (
          <g transform={`translate(1380 360) scale(${Math.min(1.06, frame)}) rotate(-2)`} opacity={Math.min(1, frame * 1.5)}>
            <rect x={-262} y={-158} width={524} height={316} rx={8} fill={PAL.wood} {...O} strokeWidth={4} />
            <foreignObject x={-240} y={-136} width={480} height={270}>
              <Img src={staticFile("nosleep/story07-thumb.jpg")} style={{ width: 480, height: 270, objectFit: "cover" }} />
            </foreignObject>
            <rect x={-240} y={-136} width={480} height={270} fill="none" {...O} />
          </g>
        )}
        <Chip x={1380} y={600} t="OUR FILM: HOW BRAINWASHING ACTUALLY WORKS" p={popAt(now, T.brainwash + 0.6)} size={26} color={PAL.paper} fill={PAL.navy} />
        {photo > 0.5 && <HostLive now={now} x={250} y={1030} scale={0.6} facing={1} mood={now > T.brainwash ? "wink" : "worried"} pointer={now > T.brainwash ? "point" : "up"} rim />}
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH2_SCENES: SceneDef[] = [
  { from: A0, to: B.kitchen, C: HeadMScene },
  { from: B.kitchen, to: B.game, C: KitchenScene },
  { from: B.game, to: B.office, C: GameScene },
  { from: B.office, to: B.moon, C: OfficeScene },
  { from: B.moon, to: B.photo, C: NightScene },
  { from: B.photo, to: PART3_END, C: PhotoScene },
];

export const CH2_SFX: SfxCue[] = [
  { at: T.normally + 0.4, name: "whoosh-soft" },
  { at: T.normally + 1, name: "pop-small" },
  { at: T.alarmOff, name: "ding", gain: 0.7 },
  { at: T.relax, name: "click" },
  { at: T.tuesday, name: "pop" },
  { at: T.slept - 0.1, name: "swipe" },
  { at: T.sixty, name: "pop" },
  { at: T.slack, name: "stone-grind", gain: 0.5 },
  { at: T.fight, name: "neuron-zap", gain: 0.2 },
  { at: T.swing, name: "whoosh-soft" },
  { at: T.y2011 - 0.1, name: "camera-shutter" },
  { at: T.pleasant, name: "sparkle-twinkle", gain: 0.7 },
  { at: B.kitchen, name: "swipe" },
  { at: T.laughing, name: "pop-small" },
  { at: T.three, name: "clock-tick" },
  { at: B.game, name: "swipe" },
  { at: T.huettel - 0.1, name: "camera-shutter" },
  { at: T.risky, name: "click" },
  { at: T.losses, name: "power-down", gain: 0.1 },
  { at: B.office, name: "swipe" },
  { at: T.y2015 - 0.1, name: "camera-shutter" },
  { at: T.seventy, name: "pop-small" },
  { at: T.threat, name: "neuron-zap", gain: 0.2 },
  { at: T.y2019 - 0.1, name: "camera-shutter" },
  { at: T.sooner, name: "bonk", gain: 0.3 },
  { at: T.registers, name: "click" },
  { at: B.moon, name: "whoosh" },
  { at: T.why + 0.2, name: "sparkle-twinkle", gain: 0.7 },
  { at: B.lab, name: "whoosh-soft" },
  { at: T.noradr + 0.6, name: "click" },
  { at: T.therapy + 0.4, name: "marker" },
  { at: B.tapRoom, name: "swipe" },
  { at: T.tap, name: "bubbles", gain: 0.5 },
  { at: T.tool - 0.3, name: "whoosh-soft" },
  { at: T.soviet, name: "pop-small" },
  { at: T.sign, name: "click" },
  { at: T.brainwash + 0.3, name: "pop" },
];
