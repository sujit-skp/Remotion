// Story 10 · Part 8: Ch 5 "the glass booth", from "January, 1959. New York." (end of the Part 7 recap scene) to "…the brain
// really does fight for its dreams." (PART8_END). Part 8 itself starts at PART7_END (the recap plays first). Script:
// script-beats.md (CHAPTER 5). Peter Tripp has no free photo → a drawn figure + name tag; nothing gory, hallucinations light.
//  A  Times Square 1952 photo (LOC, no known restrictions) → Flow still of a booth on a 1950s square (Illustration · AI
//     image) → the 2D booth: PETER TRIPP · RADIO DJ, FOR THE MARCH OF DIMES, counter 0 / 200 H, ON THE AIR, a crowd, white
//     coats with clipboards; records + music notes.
//  B  The little things (72 H): irritable; then web lines on his shoe, a mouse and a kitten flicker, a drawer with soft
//     flames, a dotted line to a clipboard "?", a mirror with a blank face (180 H).
//  C  Trump: ONE MORE THING → STIMULANTS · LAST 66 HOURS; William Dement name tag; 201 H, asleep under a moon; a generic
//     newspaper DJs AND PAYOLA + gavel.
//  D  Why the visions: close on Tripp, a projector glows in a thought cloud; local-sleep lights blink; dream images
//     (clouds, a kitten) on the booth glass over the real street.
// Facts: review.md (West et al. 1962; Tripp: 201 h, stimulants in the last days (66 h per reports), Dement on the drug,
// payola conviction; Dement 1960 is in Part 9).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { CH4B_END } from "../part7/ch4";
import { Chip, NameTagPop, Svg, ThoughtCloud, win } from "../lib/bits";
import { DrGrey, DrMan, PAL, Person, Tripp } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O } from "../lib/places";
import { SQUARE, SQUARE_W, TimesSquare } from "../lib/sets";
import { ArchivePhoto, EraBadge, HandCaption, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = CH4B_END;
const T = {
  jan: at("January, 1959", A0 - 1),
  tripp: at("Peter Tripp was one of", A0),
  dimes: at("the March of Dimes", A0),
  twoHundred: at("stay awake for two hundred hours", A0),
  onAir: at("On the air", A0),
  watch: at("anyone walking past could watch", A0),
  doctors: at("Doctors and scientists came", A0),
  fine: at("The first days went fine", A0),
  little: at("Then the little things began", A0),
  irritable: at("He got irritable", A0),
  seeing: at("Then he started seeing things", A0),
  cobwebs: at("cobwebs and spiders in his shoes", A0),
  mice: at("mice and kittens running", A0),
  drawer: at("opened a drawer", A0),
  trick: at("the fire was a trick", A0),
  lastDays: at("By the last days", A0),
  doubt: at("doubt that he was really Peter Tripp", A0),
  alone: at("Was this what sleep loss alone", A0),
  stim: at("given stimulant drugs", A0),
  sixtySix: at("last sixty-six hours", A0),
  dement: at("William Dement, one of the founders", A0),
  blamed: at("later blamed the drug", A0),
  reached: at("he reached two hundred and one hours", A0),
  slept: at("Then, at last, he slept", A0),
  papers: at("his name was in the papers", A0),
  payola: at("the payola scandal", A0),
  why: at("So why did his brain start making things up", A0),
  local: at("Remember local sleep", A0),
  leaking: at("dream machinery start leaking", A0),
  needs: at("The brain needs its dreams", A0),
  anyway: at("start having them anyway", A0),
  old: at("There's an old experiment", A0),
  fight: endOf("fight for its dreams", A0),
};
export const PART8_END = (T.fight + at("In 1960, William Dement watched", A0)) / 2;

const B = {
  photo: A0,
  flow: T.tripp - 0.9,
  booth: T.tripp + 2.2,
  why: T.why - 0.25,
};

// ================================================================ the booth
const BT_KEYS: readonly CamKey[] = [
  [B.booth, 1.1, 1800, 520],
  [T.seeing - 0.3, 1.1, 1800, 520],
  [T.seeing + 0.6, 1.35, 1800, 560],
  [T.alone - 0.3, 1.35, 1800, 560],
  [T.alone + 0.6, 1.1, 1800, 520],
  [B.why, 1.1, 1800, 520],
  [B.why + 1, 1.6, 1660, 470],
  [T.leaking - 0.3, 1.6, 1660, 470],
  [T.leaking + 0.6, 1.1, 1800, 520],
];
const TRIPP_X = SQUARE.booth - 160;
const hoursText = (now: number) => (now > T.reached ? "201 H" : now > T.lastDays ? "180 H" : now > T.little ? "72 H" : "0 / 200 H");
const Booth: React.FC<{ readonly now: number }> = ({ now }) => {
  const b = SQUARE.booth;
  const lightsDip = win(now, T.seeing, T.alone, 0.4, 0.6);
  const web = win(now, T.cobwebs, T.mice + 1, 0.3, 0.4);
  const critters = now > T.mice && now < T.drawer + 0.3 ? (Math.sin(now * 5) > 0 ? 1 : 0.25) : 0;
  const drawer = smooth(ramp(now, T.drawer + 0.3, T.drawer + 0.9)) * (1 - smooth(ramp(now, T.trick + 2, T.trick + 2.6)));
  const flames = win(now, T.drawer + 0.8, T.trick, 0.2, 0.4);
  const mirror = win(now, T.lastDays, T.alone, 0.3, 0.4);
  const asleep = now > T.slept;
  const record = (now * 120) % 360;
  const notes = win(now, T.fine, T.little, 0.3, 0.4);
  const dreams = win(now, T.leaking + 0.4, PART8_END + 2, 0.5, 0.5);
  return (
    <SafeShot now={now} keys={BT_KEYS} worldW={SQUARE_W}>
      <TimesSquare hours={hoursText(now)} fog={0}>
        {lightsDip > 0.01 && <rect x={b - SQUARE.boothW / 2} y={FEET - 560} width={SQUARE.boothW} height={560} fill="#2a3566" opacity={0.3 * lightsDip} stroke="none" />}
        {/* spinning record on the turntable */}
        <g transform={`rotate(${record} ${b + 190} ${FEET - 312})`}>
          <path d={`M ${b + 150} ${FEET - 312} L ${b + 230} ${FEET - 312}`} stroke={PAL.coral} strokeWidth={4} />
        </g>
        {notes > 0.01 &&
          [0, 1, 2].map((i) => (
            <Txt key={i} x={b + 120 + i * 140} y={FEET - 480 - ((now * 60 + i * 50) % 160)} t="♪" size={52} color={PAL.mustard} />
          ))}
        {/* hallucinations — light, cartoon */}
        {web > 0.01 && (
          <g opacity={web} stroke={PAL.paper} strokeWidth={2} fill="none">
            <path d={`M ${TRIPP_X - 70} ${FEET - 4} L ${TRIPP_X - 20} ${FEET - 60} M ${TRIPP_X - 20} ${FEET - 4} L ${TRIPP_X - 70} ${FEET - 60} M ${TRIPP_X - 80} ${FEET - 32} L ${TRIPP_X - 10} ${FEET - 32}`} />
            <circle cx={TRIPP_X - 45} cy={FEET - 32} r={14} />
            <circle cx={TRIPP_X - 45} cy={FEET - 32} r={26} />
          </g>
        )}
        {critters > 0 && (
          <g opacity={critters} {...O}>
            <ellipse cx={b + 230} cy={FEET - 24} rx={30} ry={18} fill="#c9ced6" />
            <circle cx={b + 258} cy={FEET - 34} r={12} fill="#c9ced6" />
            <ellipse cx={b - 300} cy={FEET - 30} rx={36} ry={24} fill={PAL.mustard} />
            <circle cx={b - 270} cy={FEET - 54} r={20} fill={PAL.mustard} />
            <path d={`M ${b - 282} ${FEET - 72} l 4 -14 l 6 12 M ${b - 264} ${FEET - 72} l 4 -14 l 6 12`} fill={PAL.mustard} />
          </g>
        )}
        {drawer > 0.01 && (
          <g {...O}>
            <rect x={b - 20 + 60 * drawer} y={FEET - 220} width={160} height={50} rx={6} fill={PAL.woodDark} />
            {flames > 0.01 &&
              [0, 1, 2].map((i) => (
                <path key={i} d={`M ${b + 100 + i * 34} ${FEET - 222} q -16 -40 ${4 + Math.sin(now * 9 + i) * 6} -${70 + i * 10} q 22 40 ${-4} ${70 + i * 10} Z`} fill={i === 1 ? "#ffd75e" : PAL.orange} opacity={flames * 0.9} />
              ))}
          </g>
        )}
        {mirror > 0.01 && (
          <g opacity={mirror} {...O}>
            <ellipse cx={b + 260} cy={FEET - 430} rx={70} ry={90} fill="#e8f3fa" strokeWidth={4} />
            <circle cx={b + 260} cy={FEET - 450} r={34} fill="none" strokeDasharray="8 8" />
            <Txt x={b + 260} y={FEET - 438} t="?" size={44} color={PAL.navy} />
          </g>
        )}
        {/* dream images on the glass */}
        {dreams > 0.01 && (
          <g opacity={0.7 * dreams}>
            <ellipse cx={b - 220} cy={FEET - 420} rx={90} ry={44} fill={PAL.paper} />
            <ellipse cx={b + 280} cy={FEET - 470} rx={70} ry={36} fill="#f6d7f2" />
            <circle cx={b + 30} cy={FEET - 470} r={30} fill={PAL.mustard} />
            <path d={`M ${b + 8} ${FEET - 494} l 6 -18 l 8 16 M ${b + 34} ${FEET - 494} l 6 -18 l 8 16`} fill={PAL.mustard} stroke={INK} strokeWidth={2} />
          </g>
        )}
        <Tripp x={TRIPP_X} y={FEET} scale={1.35} headphones expression={asleep ? "asleep" : now > T.irritable ? "worried" : "happy"} leftArm={now > T.drawer + 0.8 && now < T.trick ? 120 : 14} rightArm={now < T.little ? 70 : 30} />
        {asleep && (
          <g transform={`translate(${b + 260} ${FEET - 760})`}>
            <circle cx={0} cy={0} r={34} fill="#f6f1d3" {...O} />
            <circle cx={14} cy={-8} r={28} fill="#4a5a8c" stroke="none" />
          </g>
        )}
        {/* the white coats + the crowd */}
        <DrMan x={2300} y={FEET} scale={1.25} expression="neutral" leftArm={14} rightArm={50} />
        <DrGrey x={2420} y={FEET} scale={1.25} expression={now > T.trick && now < T.lastDays ? "worried" : "neutral"} leftArm={50} rightArm={14} />
        <Person n={0} x={1050} y={FEET} scale={1.25} expression="happy" leftArm={14} rightArm={14} />
        <Person n={5} x={1135} y={FEET} scale={1.2} expression="neutral" leftArm={14} rightArm={14} />
        <HostLive now={now} x={1330} y={FEET} scale={0.62} facing={1} mood={now > T.alone && now < T.dement ? "surprised" : "worried"} pointer={now > T.alone && now < T.stim + 1 ? "point" : "up"} />
      </TimesSquare>
    </SafeShot>
  );
};

const Stimulants: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const bar = smooth(ramp(now, T.sixtySix, T.sixtySix + 1.2));
  return (
    <g opacity={p}>
      <rect x={460} y={120} width={1000} height={250} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <g transform="translate(580 245)" {...O}>
        <rect x={-34} y={-50} width={68} height={100} rx={12} fill="#f9d2a8" />
        <rect x={-40} y={-66} width={80} height={24} rx={6} fill={PAL.navy} />
        <rect x={-24} y={-14} width={48} height={34} rx={4} fill={PAL.paper} />
      </g>
      <rect x={700} y={220} width={680} height={50} rx={14} fill="#eef2f6" {...O} />
      <rect x={700 + 680 * (1 - 66 / 201)} y={220} width={680 * (66 / 201) * bar} height={50} rx={14} fill={PAL.orange} {...O} />
      <Txt x={1040} y={200} t="201 HOURS AWAKE" size={26} color={PAL.navy} />
      <Txt x={1380} y={320} t="LAST 66 HOURS" size={28} color={PAL.orange} anchor="end" />
    </g>
  );
};

const Newspaper: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const drop = smooth(ramp(now, T.papers, T.papers + 0.7));
  return (
    <g opacity={p} transform={`translate(960 ${-300 + 760 * drop}) rotate(${-6 + 4 * drop})`}>
      <rect x={-330} y={-220} width={660} height={440} rx={6} fill="#f4efe4" {...O} strokeWidth={3} />
      <Txt x={0} y={-140} t="THE DAILY NEWS-SHEET" size={30} color="#6b7280" />
      <path d="M -300 -116 L 300 -116" stroke={INK} strokeWidth={3} />
      <Txt x={0} y={-50} t="DJs AND PAYOLA" size={64} color={INK} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} d={`M -290 ${10 + i * 34} L ${i % 2 ? 120 : 290} ${10 + i * 34}`} stroke="#9aa3ad" strokeWidth={8} />
      ))}
      {now > T.payola + 2 && (
        <g transform="translate(220 140) rotate(-30)" {...O}>
          <rect x={-60} y={-24} width={120} height={48} rx={10} fill={PAL.woodDark} />
          <rect x={-10} y={20} width={20} height={90} rx={6} fill={PAL.wood} />
        </g>
      )}
    </g>
  );
};

// ================================================================ scenes
const BoothScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo1 = 1 - smooth(ramp(now, B.flow - 0.3, B.flow + 0.3));
  const photo2 = win(now, B.flow - 0.3, B.booth, 0.6, 0.6);
  const head = screenPos(BT_KEYS, now, TRIPP_X, FEET - 1.35 * 270, SQUARE_W);
  const cloud = win(now, B.why + 0.8, T.leaking + 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Booth now={now} />
      </Svg>
      {photo2 > 0.01 && (
        <AbsoluteFill style={{ opacity: photo2 }}>
          <ArchivePhoto src="nosleep/flow/booth-square-1959.png" p={clamp01((now - B.flow) / 4)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.12, x: 20, y: -10 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      {photo1 > 0.01 && (
        <AbsoluteFill style={{ opacity: photo1 }}>
          <ArchivePhoto src="nosleep/archival/times-square-1952.jpg" p={clamp01((now - B.photo) / 4)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.12, x: -30, y: -10 }} caption="Times Square, 1952 · Library of Congress (no known restrictions)" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="HOUR 120–201 · JANUARY 1959 · TIMES SQUARE" pop={smooth(ramp(now, T.jan + 0.2, T.jan + 0.7)) * (1 - smooth(ramp(now, T.watch - 0.4, T.watch)))} />
        <g opacity={1 - smooth(ramp(now, T.doctors - 0.3, T.doctors))}>
          <NameTagPop now={now} at={B.booth + 0.2} x={480} y={210} name="PETER TRIPP" sub="RADIO DJ · NEW YORK" />
        </g>
        <Chip x={960} y={1022} t="FOR THE MARCH OF DIMES" p={popAt(now, Math.max(T.dimes, B.booth + 0.4)) * (1 - smooth(ramp(now, T.twoHundred - 0.2, T.twoHundred)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={1022} t="ON THE AIR" p={popAt(now, T.onAir) * (1 - smooth(ramp(now, T.doctors - 0.3, T.doctors)))} size={34} color={PAL.paper} fill={PAL.orange} />
        <Chip x={960} y={1022} t="DOCTORS WATCHING" p={popAt(now, T.doctors + 0.3) * (1 - smooth(ramp(now, T.fine - 0.3, T.fine)))} size={30} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={1022} t="IRRITABLE" p={popAt(now, T.irritable) * (1 - smooth(ramp(now, T.seeing - 0.2, T.seeing)))} size={34} />
        <Chip x={440} y={150} t="COBWEBS · SPIDERS" p={popAt(now, T.cobwebs + 0.3) * (1 - smooth(ramp(now, T.mice - 0.2, T.mice)))} size={30} />
        <Chip x={440} y={150} t="MICE · KITTENS" p={popAt(now, T.mice + 0.3) * (1 - smooth(ramp(now, T.drawer - 0.2, T.drawer)))} size={30} />
        <Chip x={440} y={150} t="FLAMES IN A DRAWER" p={popAt(now, T.drawer + 0.6) * (1 - smooth(ramp(now, T.trick - 0.2, T.trick)))} size={30} />
        <Chip x={440} y={150} t="“A TRICK BY THE DOCTORS”" p={popAt(now, T.trick + 0.3) * (1 - smooth(ramp(now, T.lastDays - 0.2, T.lastDays)))} size={30} color={PAL.paper} fill={PAL.navy} />
        <Chip x={440} y={150} t="WHO AM I?" p={popAt(now, T.doubt) * (1 - smooth(ramp(now, T.alone - 0.2, T.alone)))} size={34} color={PAL.paper} fill={PAL.plum} />
        <Chip x={960} y={1022} t="SLEEP LOSS ALONE?" p={popAt(now, T.alone + 0.2) * (1 - smooth(ramp(now, T.stim - 0.2, T.stim)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Stimulants now={now} p={win(now, T.stim, T.dement - 0.2, 0.3, 0.3)} />
        <Chip x={960} y={1022} t="STIMULANTS" p={popAt(now, T.stim + 0.3) * (1 - smooth(ramp(now, T.dement - 0.3, T.dement)))} size={34} color={PAL.paper} fill={PAL.orange} />
        {now > T.dement - 0.1 && now < T.reached - 0.2 && (
          <g opacity={win(now, T.dement - 0.1, T.reached - 0.6, 0.3, 0.3)}>
            <NameTagPop now={now} at={T.dement} x={480} y={210} name="WILLIAM DEMENT" sub="SLEEP SCIENTIST" />
          </g>
        )}
        <Chip x={960} y={1022} t="BLAMED THE DRUG FOR MUCH OF IT" p={popAt(now, T.blamed) * (1 - smooth(ramp(now, T.reached - 0.3, T.reached)))} size={28} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={1022} t="201 HOURS" p={popAt(now, T.reached + 0.3) * (1 - smooth(ramp(now, T.papers - 0.3, T.papers)))} size={40} color={PAL.paper} fill={PAL.coral} />
        <Newspaper now={now} p={win(now, T.papers - 0.1, B.why - 0.3, 0.2, 0.3)} />
        <ThoughtCloud x={head.x + 360} y={480} from={{ x: head.x + 40, y: head.y - 70 }} p={cloud}>
          <g transform={`translate(${head.x + 330} 480)`} {...O}>
            <rect x={-46} y={-28} width={92} height={56} rx={10} fill="#5c6672" />
            <circle cx={-18} cy={-34} r={16} fill="#9aa3ad" />
            <circle cx={18} cy={-34} r={16} fill="#9aa3ad" />
            <path d="M 46 -10 L 90 -30 L 90 30 L 46 10 Z" fill="#fff3b0" opacity={0.8} />
          </g>
        </ThoughtCloud>
        <Chip x={440} y={150} t="LOCAL SLEEP, AGAIN" p={popAt(now, T.local) * (1 - smooth(ramp(now, T.leaking - 0.3, T.leaking)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <HandCaption now={now} text="dreams leaking into waking life" start={T.leaking + 1.2} end={T.leaking + 4} hide={T.needs + 0.2} x={960} y={160} size={52} light />
        <Chip x={960} y={160} t="THE BRAIN NEEDS ITS DREAMS" p={popAt(now, T.needs + 0.3)} size={34} color={PAL.paper} fill={PAL.plum} />
        <HoursChip p={1} h={120} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH5_SCENES: SceneDef[] = [{ from: A0, to: PART8_END, C: BoothScene }];

export const CH5_SFX: SfxCue[] = [
  { at: A0 + 0.1, name: "camera-shutter" },
  { at: B.flow, name: "whoosh-soft" },
  { at: B.booth, name: "whoosh-soft" },
  { at: T.dimes, name: "pop-small" },
  { at: T.onAir, name: "ding", gain: 0.6 },
  { at: T.doctors + 0.3, name: "pop-small" },
  { at: T.irritable, name: "pop" },
  { at: T.cobwebs, name: "marker" },
  { at: T.mice, name: "pop-small" },
  { at: T.drawer + 0.6, name: "whoosh-soft" },
  { at: T.trick, name: "click" },
  { at: T.lastDays, name: "clock-tick" },
  { at: T.alone, name: "pop" },
  { at: T.stim + 0.3, name: "click" },
  { at: T.dement, name: "pop-small" },
  { at: T.reached + 0.3, name: "sparkle-twinkle", gain: 0.7 },
  { at: T.papers, name: "swipe" },
  { at: T.payola + 2, name: "click" },
  { at: B.why + 0.8, name: "pop" },
  { at: T.local, name: "click" },
  { at: T.leaking + 0.4, name: "sparkle-twinkle", gain: 0.6 },
];
