// Story 10 · Part 10: end of Ch 6 "the record" + skit 6, from "And yet, some things barely changed." (PART9_END) to "…learn
// from a very rare illness." (PART10_END; Part 11 opens Ch 7 in Bologna). Script: script-beats.md (CHAPTER 6).
//  A  DEN: pinball — Randy keeps winning, Trump keeps score; dashboard PRACTISED SKILLS (lit) · HOLD A THOUGHT (flickers);
//     serial sevens 100 → 65, frozen; FORGOT WHAT HE WAS DOING.
//  B  JAN 8 1964 · 264 HOURS ≈ 11 DAYS; 1964 photo of Randy asleep (public domain); ≈ 14 H SLEEP; wakes fine ✓.
//  C  Archives of General Psychiatry 1966 card (Gulevich, Dement & Johnson); DEEP SLEEP bars after ≈ 100 h vs after 264 h,
//     about the same (schematic); 11 nights → one pillow; BOUNCE BACK.
//  D  Decades later: an older Randy awake in bed, "karmic payback" (NPR 2017); a record book closes: NO LONGER ACCEPTED;
//     PLEASE DON'T TRY.
//  E  SKIT 6 (voiced, no mouths): Ethan at the pinball machine counting down; the numbers float away at 65; Brain flips.
//  F  Split: Tripp's booth (stimulants, flames, "?") | Randy's den (NO DRUGS, 65, moon ✓) → a puzzle-piece brain coming apart
//     → a STOP door Randy could open → it locks, the key vanishes → Ethan nods off: the brain takes sleep anyway.
// Facts: review.md (Ross 1965; Gulevich et al. 1966 modest rebound; NPR 2017 "karmic payback"; Guinness).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { Slide } from "../part3/ch2";
import { PART9_END } from "../part9/ch5b";
import { Chip, Svg, win } from "../lib/bits";
import { Brain, Dement, Ethan, Gardner, PAL, Tripp } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O } from "../lib/places";
import { DEN, DEN_W, Den } from "../lib/sets";
import { ArchivePhoto, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART9_END;
const T = {
  barely: at("some things barely changed", A0),
  pinball: at("Dement played pinball against Randy", A0),
  winning: at("Randy kept winning", A0),
  practised: at("Well-practised skills held up", A0),
  crumbled: at("What crumbled was holding a thought", A0),
  backwards: at("count backwards from one hundred", A0),
  sixtyFive: at("He got to sixty-five", A0),
  forgotten: at("he'd forgotten what he was doing", A0),
  jan8: at("On January the eighth, 1964", A0),
  eleven: at("About eleven days", A0),
  fourteen: at("slept for about fourteen hours", A0),
  fine: at("he seemed fine", A0),
  normal: at("his sleep went back to normal", A0),
  surprise: at("And here's the surprise", A0),
  recorded: at("Dement's team recorded", A0),
  modest: at("The rise in deep sleep was modest", A0),
  hundred: at("No bigger than after about a hundred hours", A0),
  payBack: at("pay back eleven days of sleep", A0),
  needs: at("recover what it needs most", A0),
  bounce: at("a healthy brain can bounce back", A0),
  differently: at("Randy himself saw it differently", A0),
  insomnia: at("struggled with insomnia for years", A0),
  karmic: at("karmic payback", A0),
  karmicEnd: endOf("karmic payback", A0),
  guinness: at("Guinness World Records", A0),
  dont: at("Please don't try to beat it", A0),
  skit: at("Okay, one hundred", A0),
  s65: at("Sixty-five", at("Okay, one hundred", A0)),
  andThen: at("And then", at("Okay, one hundred", A0)),
  letsPlay: at("Let's play pinball", A0),
  side: at("Put the two records side by side", A0),
  trippStim: at("Tripp, on stimulants", A0),
  randyNo: at("Randy, with no drugs at all", A0),
  thread: at("lost the thread of a simple sum", A0),
  cameBack: at("when he slept, he came back", A0),
  both: at("Both of them show the same thing", A0),
  pieces: at("starts to come apart in pieces", A0),
  chose: at("Randy chose to stay awake", A0),
  stop: at("he could stop whenever he wanted", A0),
  imagine: at("Now imagine a brain that loses that choice", A0),
  nothing: at("nothing can switch it back", A0),
  ethan: at("Ethan can't go much further", A0),
  takes: at("the brain takes sleep anyway", A0),
  rare: at("learn from a very rare illness", A0),
  rareEnd: endOf("learn from a very rare illness", A0),
};
export const PART10_END = (T.rareEnd + at("In 1986, Elio Lugaresi", A0)) / 2;

const B = {
  sevens: T.backwards - 0.3,
  jan: T.jan8 - 0.3,
  gul: T.surprise - 0.3,
  karmic: T.differently - 0.3,
  skit: T.skit - 0.25,
  split: T.side - 0.3,
  puzzle: T.both - 0.25,
  door: T.chose - 0.3,
  ethan: T.ethan - 0.3,
};

// ================================================================ A · the den: pinball
const PB_KEYS: readonly CamKey[] = [
  [A0, 1.1, 1060, 520],
  [T.pinball - 0.2, 1.1, 1060, 520],
  [T.pinball + 0.9, 1.15, 2700, 520],
];
const score = (now: number) => {
  const k = clamp01((now - T.pinball) / 6);
  return `RANDY ${Math.round(3200 * k)} · DEMENT ${Math.round(1900 * k)}`;
};
const Pinball: React.FC<{ readonly now: number; readonly skit?: boolean }> = ({ now, skit }) => (
  <SafeShot now={now} keys={skit ? [[B.skit, 1.15, 2700, 520]] : PB_KEYS} worldW={DEN_W}>
    <Den time="night" score={skit ? "BRAIN 9999 · ETHAN 0" : score(now)}>
      {skit ? (
        <g>
          <Ethan x={DEN.pinball - 330} y={FEET} scale={1.45} facing={1} tired={1} outfit="sweater" expression={now > T.andThen ? "worried" : "neutral"} leftArm={40} rightArm={60} />
          <Brain x={DEN.pinball + 330} y={FEET} scale={0.75} mood="happy" leftArm={60 + 50 * Math.max(0, Math.sin(now * 9))} rightArm={60 + 50 * Math.max(0, Math.sin(now * 9 + 1.5))} />
        </g>
      ) : (
        <g>
          <Gardner x={DEN.pinball - 330} y={FEET} scale={1.4} expression="happy" leftArm={50} rightArm={60} />
          <Dement x={DEN.pinball + 340} y={FEET} scale={1.3} expression={now > T.winning ? "worried" : "neutral"} leftArm={14} rightArm={14} />
        </g>
      )}
      <HostLive now={now} x={DEN.pinball - 700} y={FEET} scale={0.6} facing={1} mood={skit ? "wink" : "happy"} pointer="point" />
    </Den>
  </SafeShot>
);
const Dashboard: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const flick = now > T.crumbled ? (Math.sin(now * 13) > 0.2 ? 1 : 0.25) : 1;
  return (
    <g opacity={p}>
      <rect x={460} y={110} width={1000} height={230} rx={22} fill="#1d2433" {...O} strokeWidth={3} />
      {[
        { x: 700, l: "PRACTISED SKILLS", on: 1 },
        { x: 1220, l: "HOLD A THOUGHT", on: flick },
      ].map((d) => (
        <g key={d.l}>
          <circle cx={d.x} cy={200} r={60} fill="#ffe58a" opacity={0.3 * d.on} stroke="none" />
          <circle cx={d.x} cy={200} r={36} fill={d.on > 0.5 ? "#ffe58a" : "#3a4258"} stroke={PAL.paper} strokeWidth={3} />
          <Txt x={d.x} y={300} t={d.l} size={28} color={PAL.paper} />
        </g>
      ))}
    </g>
  );
};

// ================================================================ B · counting down / Jan 8 / asleep
const Sevens: React.FC<{ readonly now: number }> = ({ now }) => {
  const nums = [100, 93, 86, 79, 72, 65];
  const k = Math.min(nums.length, Math.floor(clamp01((now - T.backwards - 1.2) / 3) * nums.length) + 1);
  const cloud = smooth(ramp(now, T.forgotten, T.forgotten + 1.5));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#f7e7c8" stroke="none" />
      {nums.slice(0, k).map((n, i) => (
        <g key={n} transform={`translate(${260 + i * 280} 520)`}>
          <rect x={-110} y={-90} width={220} height={180} rx={22} fill={i === 5 ? "#f9d2a8" : PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={30} t={`${n}`} size={90} color={i === 5 ? PAL.orange : PAL.navy} />
        </g>
      ))}
      {now > T.sixtyFive + 0.6 && <Txt x={1680} y={560} t="… ?" size={90} color={PAL.navy} />}
      {cloud > 0.01 && (
        <g opacity={cloud} transform={`translate(${1660 - 160 * cloud} ${420})`}>
          <ellipse cx={0} cy={0} rx={130} ry={60} fill="#e8eef5" {...O} />
          <ellipse cx={-50} cy={-30} rx={60} ry={44} fill="#e8eef5" stroke="none" />
        </g>
      )}
      <HostLive now={now} x={1750} y={1040} scale={0.55} facing={-1} mood="worried" rim />
    </g>
  );
};
const Jan8: React.FC<{ readonly now: number }> = ({ now }) => {
  const stamp = popAt(now, T.eleven - 0.3);
  const sun = win(now, T.fine - 0.2, B.gul + 1, 0.5, 0.5);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={sun > 0.5 ? "#fbe9c4" : "#e9dfcc"} stroke="none" />
      <g transform="translate(560 470)" {...O}>
        <rect x={-210} y={-220} width={420} height={420} rx={20} fill={PAL.paper} strokeWidth={4} />
        <rect x={-210} y={-220} width={420} height={90} rx={20} fill={PAL.coral} />
      </g>
      <Txt x={560} y={315} t="JANUARY 1964" size={36} color={PAL.paper} />
      <Txt x={560} y={530} t="8" size={200} color={PAL.navy} />
      {stamp > 0.01 && (
        <g transform={`translate(1240 330) rotate(-8) scale(${Math.min(1.1, stamp)})`}>
          <rect x={-330} y={-90} width={660} height={180} rx={20} fill="none" stroke={PAL.coral} strokeWidth={10} />
          <Txt x={0} y={-10} t="264 HOURS" size={70} color={PAL.coral} />
          <Txt x={0} y={60} t="≈ 11 DAYS" size={44} color={PAL.coral} />
        </g>
      )}
      {sun > 0.01 && (
        <g opacity={sun}>
          <Gardner x={1240} y={1000} scale={1.1} expression="happy" leftArm={150} rightArm={150} />
          <circle cx={1480} cy={700} r={34} fill={PAL.blue} {...O} />
          <path d="M 1464 700 L 1476 714 L 1498 686" stroke={PAL.paper} strokeWidth={6} fill="none" />
        </g>
      )}
      <HostLive now={now} x={1780} y={1040} scale={0.55} facing={-1} mood="happy" rim />
    </g>
  );
};

// ================================================================ C · Gulevich: modest rebound
const Gulevich: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = smooth(ramp(now, T.modest, T.modest + 1));
  const b = smooth(ramp(now, T.hundred, T.hundred + 1));
  const shrink = smooth(ramp(now, T.payBack + 0.5, T.needs + 1));
  const tick = popAt(now, T.bounce);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#e3f0ee" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#c4d3d0" stroke="none" />
      <g opacity={1 - smooth(ramp(now, T.payBack - 0.3, T.payBack))}>
        <rect x={360} y={380} width={720} height={440} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={720} y={440} t="DEEP SLEEP IN RECOVERY" size={30} color={PAL.navy} />
        <path d="M 420 760 L 1020 760" stroke={INK} strokeWidth={4} />
        <rect x={480} y={760 - 220 * b} width={160} height={220 * b} fill={PAL.blue} {...O} />
        <rect x={800} y={760 - 235 * a} width={160} height={235 * a} fill={PAL.orange} {...O} />
        <Txt x={560} y={800} t="AFTER ≈ 100 H" size={24} color={PAL.navy} />
        <Txt x={880} y={800} t="AFTER 264 H" size={24} color={PAL.navy} />
        <Txt x={1060} y={810} t="schematic" size={18} color="#6b7280" anchor="end" />
      </g>
      {now > T.payBack - 0.3 && (
        <g>
          {Array.from({ length: 11 }, (_, i) => (
            <rect key={i} x={400} y={800 - i * 44 * (1 - shrink) - 40} width={320} height={38} rx={14} fill={i % 2 ? "#9fc8e8" : "#cfe0f2"} {...O} opacity={1 - shrink} />
          ))}
          {shrink > 0.5 && (
            <g opacity={shrink}>
              <rect x={400} y={720} width={320} height={110} rx={50} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={560} y={790} t="ONE GOOD SLEEP" size={30} color={PAL.navy} />
            </g>
          )}
          <Txt x={560} y={330} t="11 NIGHTS LOST" size={34} color={PAL.coral} />
        </g>
      )}
      {tick > 0.01 && (
        <g transform={`translate(1240 560) scale(${Math.min(1.1, tick)})`}>
          <circle cx={0} cy={0} r={90} fill={PAL.blue} {...O} strokeWidth={3} />
          <path d="M -44 0 L -10 34 L 50 -36" stroke={PAL.paper} strokeWidth={16} fill="none" strokeLinecap="round" />
          <Txt x={0} y={160} t="A HEALTHY BRAIN BOUNCES BACK" size={30} color={PAL.navy} />
        </g>
      )}
      <HostLive now={now} x={1650} y={900} scale={0.62} facing={-1} mood="happy" pointer={tick > 0.5 ? "point" : "up"} />
    </g>
  );
};

// ================================================================ D · decades later
const Later: React.FC<{ readonly now: number }> = ({ now }) => {
  const book = smooth(ramp(now, T.guinness + 0.3, T.guinness + 1.2));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#3a4573" stroke="none" />
      {/* bed with an older Randy, awake */}
      <g {...O}>
        <rect x={300} y={700} width={760} height={110} rx={10} fill={PAL.paper} />
        <rect x={300} y={600} width={36} height={300} rx={8} fill={PAL.woodDark} />
        <ellipse cx={420} cy={690} rx={70} ry={20} fill={PAL.paper} />
        <path d="M 470 700 Q 760 620 1050 700 Z" fill="#6c8ec9" />
        <circle cx={420} cy={652} r={44} fill={PAL.paper} />
        <path d="M 380 640 Q 420 600 460 640" fill="#c9c9c9" />
        <circle cx={408} cy={656} r={5} fill={INK} />
        <circle cx={432} cy={656} r={5} fill={INK} />
        <rect x={300} y={810} width={24} height={70} fill={PAL.woodDark} />
        <rect x={1036} y={810} width={24} height={70} fill={PAL.woodDark} />
      </g>
      <Txt x={680} y={540} t="decades later" size={40} color={PAL.paper} font="'Patrick Hand', cursive" />
      {/* record book */}
      {book > 0.01 && (
        <g transform="translate(1400 640)" opacity={Math.min(1, book * 1.5)}>
          <rect x={-180} y={-120} width={180} height={240} rx={8} fill={PAL.navy} {...O} transform={`skewY(${-10 * (1 - book)})`} />
          <rect x={0} y={-120} width={180 * (1 - book)} height={240} rx={8} fill="#f3e8c8" {...O} />
          <Txt x={-90} y={-40} t="RECORDS" size={24} color={PAL.mustard} />
        </g>
      )}
      <HostLive now={now} x={1750} y={1000} scale={0.55} facing={-1} mood="worried" rim />
    </g>
  );
};

// ================================================================ F · split, puzzle, door, Ethan
const Split: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={960} height={1080} fill="#4a5a8c" stroke="none" />
    <rect x={960} y={0} width={960} height={1080} fill="#f7e7c8" stroke="none" />
    <path d="M 960 0 L 960 1080" stroke={INK} strokeWidth={6} />
    <Txt x={480} y={120} t="1959 · THE BOOTH" size={36} color={PAL.paper} />
    <Txt x={1440} y={120} t="1964 · THE DEN" size={36} color={PAL.navy} />
    <Tripp x={360} y={900} scale={1.3} headphones expression="worried" leftArm={14} rightArm={14} />
    <Gardner x={1320} y={900} scale={1.3} expression={now > T.cameBack ? "happy" : "neutral"} leftArm={14} rightArm={14} />
    {[
      { at: T.trippStim, x: 700, y: 330, t: "STIMULANTS" },
      { at: T.trippStim + 1.5, x: 700, y: 430, t: "FLAMES" },
      { at: T.trippStim + 2.6, x: 700, y: 530, t: "WHO AM I?" },
    ].map((c) => (
      <Chip key={c.t} x={c.x} y={c.y} t={c.t} p={popAt(now, c.at)} size={30} color={PAL.paper} fill={PAL.orange} />
    ))}
    {[
      { at: T.randyNo, x: 1660, y: 330, t: "NO DRUGS", tick: true },
      { at: T.thread, x: 1660, y: 430, t: "STUCK AT 65", tick: false },
      { at: T.cameBack, x: 1660, y: 530, t: "SLEPT · CAME BACK", tick: true },
    ].map((c) => (
      <Chip key={c.t} x={c.x} y={c.y} t={c.t} p={popAt(now, c.at)} size={30} tick={c.tick} />
    ))}
  </g>
);
const Puzzle: React.FC<{ readonly now: number }> = ({ now }) => {
  const lift = smooth(ramp(now, T.pieces - 0.5, T.pieces + 2.5));
  const pieces = [
    [-120, -80],
    [0, -100],
    [120, -80],
    [-140, 30],
    [-20, 20],
    [110, 40],
    [-60, 120],
    [70, 130],
  ];
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#fbe4ea" stroke="none" />
      <g transform="translate(960 520) scale(2)">
        {pieces.map(([x, y], i) => (
          <rect key={i} x={x - 58 + lift * (x / 3)} y={y - 50 + lift * (y / 3) - (i % 3 === 0 ? 20 * lift : 0)} width={116} height={100} rx={24} fill="#f2a7b8" stroke={INK} strokeWidth={2} transform={`rotate(${lift * (i % 2 ? 10 : -10)} ${x} ${y})`} />
        ))}
      </g>
      <Txt x={960} y={980} t="ONE SKILL AT A TIME" size={40} color={PAL.navy} />
      <HostLive now={now} x={1700} y={1040} scale={0.55} facing={-1} mood="worried" />
    </g>
  );
};
const StopDoor: React.FC<{ readonly now: number }> = ({ now }) => {
  const open = smooth(ramp(now, T.stop - 0.4, T.stop + 0.8)) * (1 - smooth(ramp(now, T.imagine, T.imagine + 0.8)));
  const locked = now > T.imagine + 0.8;
  const keyGone = smooth(ramp(now, T.nothing, T.nothing + 1));
  const walk = smooth(ramp(now, T.stop, T.imagine));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#efe6d6" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#cdb48e" stroke="none" />
      <g {...O}>
        <rect x={760} y={260} width={400} height={640} fill="#fff3c4" strokeWidth={4} />
        <path d={`M 760 260 L ${1160 - 380 * open} ${260 + 30 * open} L ${1160 - 380 * open} ${900 - 30 * open} L 760 900 Z`} fill={PAL.woodDark} strokeWidth={3} />
        {locked && <rect x={1080} y={560} width={40} height={60} rx={8} fill={PAL.mustard} />}
      </g>
      <Txt x={960} y={230} t="STOP" size={48} color={PAL.coral} />
      {!locked && <Gardner x={600 + 400 * walk} y={900} scale={1.25} expression="happy" leftArm={14} rightArm={14} opacity={1 - smooth(ramp(walk, 0.8, 1))} />}
      {keyGone < 1 && (
        <g opacity={1 - keyGone} transform={`translate(${1300 + 80 * keyGone} ${600 - 120 * keyGone})`} {...O}>
          <circle cx={0} cy={0} r={26} fill="none" stroke={PAL.mustard} strokeWidth={10} />
          <path d="M 26 0 L 100 0 M 80 0 L 80 20 M 96 0 L 96 18" stroke={PAL.mustard} strokeWidth={10} />
        </g>
      )}
      <HostLive now={now} x={1650} y={900} scale={0.62} facing={-1} mood={locked ? "worried" : "happy"} />
    </g>
  );
};
const EthanNod: React.FC<{ readonly now: number }> = ({ now }) => {
  const nod = smooth(ramp(now, T.takes - 0.2, T.takes + 1.2));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#b9c3e6" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#8f9bc8" stroke="none" />
      <g transform={`rotate(${-8 * nod} 760 880)`}>
        <Ethan x={760} y={880} scale={1.5} tired={1} expression={nod > 0.5 ? "asleep" : "worried"} leftArm={14} rightArm={14} />
      </g>
      {nod > 0.5 && <Txt x={900} y={380} t="z z" size={60} color={PAL.navy} />}
      <HostLive now={now} x={1500} y={880} scale={0.62} facing={-1} mood="worried" rim />
    </g>
  );
};

// ================================================================ scenes
const DenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.sevens} from={<Pinball now={now} />} to={<Sevens now={now} />} />
        <Chip x={1300} y={210} t="SOME THINGS BARELY CHANGED" p={popAt(now, T.barely + 0.3) * (1 - smooth(ramp(now, T.pinball - 0.2, T.pinball)))} size={30} />
        <Chip x={960} y={1010} t="RANDY KEPT WINNING" p={popAt(now, T.winning) * (1 - smooth(ramp(now, T.practised - 0.2, T.practised)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Dashboard now={now} p={win(now, T.practised - 0.1, B.sevens - 0.3, 0.3, 0.3)} />
        <Chip x={960} y={200} t="COUNT DOWN FROM 100 IN 7s" p={popAt(now, T.backwards + 0.3) * (1 - smooth(ramp(now, B.jan - 0.3, B.jan)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={860} t="“FORGOT WHAT I WAS DOING”" p={popAt(now, T.forgotten + 0.4) * (1 - smooth(ramp(now, B.jan - 0.3, B.jan)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={240} />
      </Svg>
    </AbsoluteFill>
  );
};

const RecordScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo = win(now, T.fourteen - 0.2, T.fine - 0.2, 0.4, 0.4);
  const card = win(now, T.recorded - 0.1, T.modest + 2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.jan} from={<Sevens now={now} />} to={<Slide now={now} at={B.gul} from={<Jan8 now={now} />} to={<Gulevich now={now} />} />} />
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/archival/gardner-sleeping.jpg" fit="contain" bg="#2b2b2b" p={clamp01((now - T.fourteen) / 3)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.06, x: 0, y: 0 }} caption="Randy Gardner asleep, January 1964 · newspaper photo, public domain" />
        </AbsoluteFill>
      )}
      <Svg>
        <Chip x={960} y={990} t="≈ 14 HOURS OF SLEEP" p={popAt(now, T.fourteen + 0.4) * (1 - smooth(ramp(now, T.fine - 0.3, T.fine)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={820} t="SEEMED FINE" p={popAt(now, T.fine + 0.2) * (1 - smooth(ramp(now, B.gul - 0.3, B.gul)))} size={34} tick />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="ARCHIVES OF GENERAL PSYCHIATRY · 1966 · GULEVICH, DEMENT & JOHNSON" title="THE RECOVERY SLEEP" w={1300} />
          </g>
        )}
        <Chip x={720} y={300} t="MODEST · LIKE AFTER ≈ 100 H" p={popAt(now, T.hundred + 0.5) * (1 - smooth(ramp(now, T.payBack - 0.3, T.payBack)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <HoursChip p={1} h={now > T.jan8 ? 264 : 240} />
      </Svg>
    </AbsoluteFill>
  );
};

const LaterScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.karmic} from={<Gulevich now={now} />} to={<Later now={now} />} />
        <Chip x={680} y={200} t="INSOMNIA FOR YEARS" p={popAt(now, T.insomnia) * (1 - smooth(ramp(now, T.karmic - 0.2, T.karmic)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <HandCaption now={now} text="“karmic payback”" start={T.karmic} end={T.karmicEnd + 0.3} hide={T.guinness - 0.2} x={680} y={300} size={70} />
        <Txt x={680} y={370} t={now > T.karmic + 0.6 && now < T.guinness - 0.2 ? "— Randy Gardner, NPR, 2017" : ""} size={28} color={PAL.paper} font="'Patrick Hand', cursive" />
        <Chip x={1400} y={930} t="NO LONGER ACCEPTED" p={popAt(now, T.guinness + 1.2)} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={680} y={200} t="PLEASE DON'T TRY TO BEAT IT" p={popAt(now, T.dont)} size={34} color={PAL.navy} />
        <HoursChip p={1} h={264} />
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const nums = Math.min(6, Math.floor(clamp01((now - T.skit) / (T.s65 + 0.4 - T.skit)) * 6) + 1);
  const away = smooth(ramp(now, T.andThen, T.andThen + 1.6));
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<Later now={now} />} to={<Pinball now={now} skit />} />
        <g opacity={1 - away} transform={`translate(${200 * away} ${-160 * away})`}>
          {[100, 93, 86, 79, 72, 65].slice(0, nums).map((n, i) => (
            <Txt key={n} x={520 + i * 150} y={200 - (i % 2) * 30} t={`${n}`} size={56} color={PAL.mustard} />
          ))}
        </g>
        <HoursChip p={1} h={264} />
      </Svg>
    </AbsoluteFill>
  );
};

const EndScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide
          now={now}
          at={B.split}
          from={<Pinball now={now} skit />}
          to={<Slide now={now} at={B.puzzle} from={<Split now={now} />} to={<Slide now={now} at={B.door} from={<Puzzle now={now} />} to={<Slide now={now} at={B.ethan} from={<StopDoor now={now} />} to={<EthanNod now={now} />} />} />} />}
        />
        <Chip x={960} y={1000} t="NO HEALTHY PERSON CAN GO FURTHER" p={popAt(now, T.ethan + 1.4) * (1 - smooth(ramp(now, T.takes - 0.2, T.takes)))} size={32} color={PAL.navy} />
        <Chip x={960} y={1000} t="THE BRAIN TAKES SLEEP ANYWAY" p={popAt(now, T.takes + 0.4) * (1 - smooth(ramp(now, T.rare - 0.2, T.rare)))} size={32} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={1000} t="A VERY RARE ILLNESS" p={popAt(now, T.rare + 0.4)} size={34} color={PAL.paper} fill={PAL.plum} />
        <HoursChip p={1} h={264} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH6_SCENES: SceneDef[] = [
  { from: A0, to: B.jan, C: DenScene },
  { from: B.jan, to: B.karmic, C: RecordScene },
  { from: B.karmic, to: B.skit, C: LaterScene },
  { from: B.skit, to: B.split, C: SkitScene },
  { from: B.split, to: PART10_END, C: EndScene },
];

export const CH6_SFX: SfxCue[] = [
  { at: T.pinball, name: "whoosh-soft" },
  { at: T.winning, name: "ding", gain: 0.6 },
  { at: T.practised, name: "click" },
  { at: T.crumbled, name: "power-down", gain: 0.1 },
  { at: B.sevens, name: "swipe" },
  { at: T.sixtyFive, name: "pop" },
  { at: T.forgotten + 0.4, name: "marker" },
  { at: B.jan, name: "swipe" },
  { at: T.eleven - 0.3, name: "stone-grind", gain: 0.5 },
  { at: T.fourteen - 0.2, name: "camera-shutter" },
  { at: T.fine + 0.2, name: "sparkle-twinkle", gain: 0.6 },
  { at: B.gul, name: "swipe" },
  { at: T.recorded - 0.1, name: "camera-shutter" },
  { at: T.modest, name: "pop-small" },
  { at: T.hundred, name: "pop-small" },
  { at: T.bounce, name: "pop" },
  { at: B.karmic, name: "whoosh-soft" },
  { at: T.karmic, name: "marker" },
  { at: T.guinness + 0.3, name: "click" },
  { at: B.skit, name: "swipe" },
  { at: T.s65, name: "pop-small" },
  { at: T.letsPlay, name: "ding", gain: 0.6 },
  { at: B.split, name: "swipe" },
  { at: T.trippStim, name: "pop-small" },
  { at: T.randyNo, name: "pop-small" },
  { at: T.cameBack, name: "pop" },
  { at: B.puzzle, name: "swipe" },
  { at: T.pieces, name: "clank-synth", gain: 0.4 },
  { at: B.door, name: "swipe" },
  { at: T.stop, name: "whoosh-soft" },
  { at: T.imagine + 0.8, name: "click" },
  { at: B.ethan, name: "whoosh-soft" },
  { at: T.takes, name: "power-down", gain: 0.1 },
];
