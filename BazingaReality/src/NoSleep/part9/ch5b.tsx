// Story 10 · Part 9: end of Ch 5 + skit 5 + Ch 6 opening, from "In 1960, William Dement watched volunteers sleep." (PART8_END)
// to "…published in a medical journal." (PART9_END; Part 10 continues in the same den). Script: script-beats.md.
//  A  SLEEP LAB, 1960: Science 1960 card (Dement); a sleeper woken by a bell at every dream; UP TO 30 WAKINGS; then dream
//     clouds pile up (DREAM REBOUND); WOKEN OUTSIDE DREAMS · NO REBOUND; THE BRAIN CHASES ITS DREAMS; TRIPP? A HYPOTHESIS.
//  B  1896 · IOWA (sepia): Psychological Review card (Patrick & Gilbert), 3 MEN · 90 HOURS, a reaction dial sinks and
//     springs back after a moon.
//  C  Kleitman at a desk with a candle burning down, 180 HOURS (name tag; no free photo).
//  D  The glowing booth: 60 YEARS ON, MUCH FURTHER.
//  E  SKIT 5 (voiced, no mouths): Ethan as a 1950s DJ at the booth mic; cobwebs, a toy-flame drawer; Brain in a beret.
//  F  The booth glass fogs → 1964 newspaper photo (public domain; not pinned to a person) → the San Diego den: Randy
//     Gardner (name tag), the science-fair board, DEC 28 1963, NO COFFEE · NO PILLS, friends, John Ross + William Dement
//     arrive; Dement wonders; DAY 3 moody + clumsy; DAY 5 a lamppost looks like a person; Archives of Neurology 1965 card.
// Facts: review.md (Dement 1960 Science; Patrick & Gilbert 1896; Kleitman 180 h (no date); Gardner: 17, San Diego, science
// fair, from Dec 28 1963, no stimulants, Ross + Dement, day 3 / day 5 (Ross 1965)).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { Slide } from "../part3/ch2";
import { PART8_END } from "../part8/ch5";
import { Chip, NameTagPop, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, Dement, Ethan, Gardner, Kleitman, PAL, Person, Ross } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, Desk, FEET, O } from "../lib/places";
import { DEN, DEN_W, Den, LAB, LAB_W, Lab, SQUARE, SQUARE_W, TimesSquare } from "../lib/sets";
import { ArchivePhoto, EraBadge, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART8_END;
const T = {
  dement: at("In 1960, William Dement watched", A0),
  woke: at("he woke them straight away", A0),
  sooner: at("dreaming sooner and more often", A0),
  thirty: at("up to thirty times", A0),
  alone: at("finally left alone", A0),
  catching: at("catching up on what they had missed", A0),
  outside: at("but outside their dreams", A0),
  chase: at("and will chase", A0),
  prove: at("nobody can prove", A0),
  hypo: at("It's still a hypothesis", A0),
  oldest: at("oldest sleep experiments", A0),
  iowa: at("In 1896, at the University of Iowa", A0),
  ninety: at("three young men awake for ninety hours", A0),
  first: at("among the first sleep deprivation", A0),
  worse: at("the worse their reactions and memory got", A0),
  bounced: at("they bounced back", A0),
  father: at("Even the father figure", A0),
  kleitman: at("Nathaniel Kleitman", A0),
  oneEighty: at("a hundred and eighty hours", A0),
  further: at("showed how much further it can go", A0),
  skit: 1349.75,
  spiders: at("why is my shoe full of spiders", A0),
  cobwebs: at("They're cobwebs", A0),
  fire: at("why is the drawer on fire", A0),
  creative: at("I'm in my creative period", A0),
  cupboard: at("Please don't open the cupboard", A0),
  record: at("Tripp's record didn't last long", A0),
  teenager: at("a teenager in California", A0),
  randy: at("Randy Gardner was seventeen", A0),
  fair: at("school science fair project", A0),
  dec28: at("December the twenty-eighth", A0),
  noCoffee: at("No coffee, no pills", A0),
  friends: at("friends taking turns", A0),
  ross: at("A navy doctor, John Ross", A0),
  dementS: at("William Dement came down from Stanford", A0),
  oneThing: at("Dement wanted to know one thing", A0),
  day3: at("By day three", A0),
  day5: at("By day five", A0),
  rossWrote: at("Ross wrote down what he saw", A0),
  journal: endOf("published in a medical journal", A0),
};
export const PART9_END = (T.journal + at("And yet, some things barely changed", A0)) / 2;

const B = {
  iowa: T.oldest - 0.3,
  kleitman: T.father - 0.3,
  booth: T.further - 3.4,
  skit: T.skit - 0.25,
  fog: T.record - 0.2,
  photo: T.randy - 0.2,
  den: T.fair - 0.3,
};

// ================================================================ A · the 1960 sleep lab
const DL_KEYS: readonly CamKey[] = [[A0, 1.15, 4560, 520]];
const WAKES = Array.from({ length: 7 }, (_, i) => T.woke + 0.4 + i * 1.9);
const DementLab: React.FC<{ readonly now: number }> = ({ now }) => {
  const lift = Math.max(0, ...WAKES.map((t) => win(now, t, t + 0.7, 0.15, 0.3)));
  const ring = Math.max(0, ...WAKES.map((t) => win(now, t - 0.1, t + 0.4, 0.05, 0.2)));
  const clouds = smooth(ramp(now, T.alone, T.catching)) * (1 - smooth(ramp(now, T.outside, T.outside + 0.8)));
  const x = LAB.sleepBed;
  return (
    <SafeShot now={now} keys={DL_KEYS} worldW={LAB_W}>
      <Lab penWaves={now < T.alone ? 7 : 5}>
        {/* the sleeper (lifts at each waking) */}
        <g {...O}>
          <ellipse cx={x - 290} cy={FEET - 176} rx={70} ry={20} fill={PAL.paper} />
          <path d={`M ${x - 240} ${FEET - 165} Q ${x + 40} ${FEET - 245} ${x + 350} ${FEET - 165} Z`} fill="#6c8ec9" />
          <g transform={`translate(0 ${-46 * lift})`}>
            <circle cx={x - 290} cy={FEET - 212} r={44} fill={PAL.paper} />
            <path d={`M ${x - 330} ${FEET - 227} Q ${x - 290} ${FEET - 272} ${x - 250} ${FEET - 227}`} fill="#5a4030" />
            {lift > 0.4 ? (
              <g>
                <circle cx={x - 302} cy={FEET - 206} r={5} fill={INK} />
                <circle cx={x - 278} cy={FEET - 206} r={5} fill={INK} />
              </g>
            ) : (
              <path d={`M ${x - 304} ${FEET - 207} q 8 6 16 0 M ${x - 280} ${FEET - 207} q 8 6 16 0`} fill="none" />
            )}
          </g>
        </g>
        {/* the bell */}
        <g transform={`translate(4700 270) rotate(${ring * 18 * Math.sin(now * 40)})`} {...O}>
          <path d="M -40 30 Q -40 -40 0 -44 Q 40 -40 40 30 Z" fill={PAL.mustard} />
          <circle cx={0} cy={36} r={9} fill={PAL.woodDark} />
        </g>
        {clouds > 0.01 &&
          [0, 1, 2, 3].map((i) => (
            <g key={i} opacity={clouds} transform={`translate(${x - 220 + i * 140} ${FEET - 420 - (i % 2) * 70 - 8 * Math.sin(now * 2 + i)})`}>
              <ellipse cx={0} cy={0} rx={70} ry={38} fill="#f6d7f2" {...O} />
              <ellipse cx={-30} cy={-18} rx={34} ry={26} fill="#f6d7f2" stroke="none" />
            </g>
          ))}
        <Dement x={3880} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={now > T.woke && now < T.alone ? 60 : 14} />
        <HostLive now={now} x={5250} y={FEET} scale={0.62} facing={-1} mood="thinking" />
      </Lab>
    </SafeShot>
  );
};

// ================================================================ B · Iowa 1896 (sepia)
const Iowa: React.FC<{ readonly now: number }> = ({ now }) => {
  const sink = smooth(ramp(now, T.worse, T.worse + 2.5)) * (1 - smooth(ramp(now, T.bounced + 0.4, T.bounced + 1.2)));
  const moon = win(now, T.bounced - 0.1, T.father - 0.2, 0.3, 0.3);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#efe2c4" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#d9c49c" stroke="none" />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={0.85}>
          <Person n={[1, 3, 4][i]} x={380 + i * 220} y={880} scale={1.25} expression={sink > 0.5 ? "worried" : "neutral"} leftArm={14} rightArm={14} />
        </g>
      ))}
      <rect x={0} y={0} width={1920} height={1080} fill="#b08d57" opacity={0.18} stroke="none" />
      {/* reaction dial */}
      <g transform="translate(1320 560)">
        <path d="M -200 0 A 200 200 0 0 1 200 0" fill={PAL.paper} {...O} strokeWidth={4} />
        <path d={`M 0 0 L ${-Math.cos((0.15 + 0.7 * (1 - sink)) * Math.PI) * 170} ${-Math.sin((0.15 + 0.7 * (1 - sink)) * Math.PI) * 170}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={0} r={12} fill={INK} />
        <Txt x={0} y={60} t="REACTIONS · MEMORY" size={30} color="#6b4a2a" />
      </g>
      {moon > 0.01 && (
        <g opacity={moon} transform="translate(1620 300)">
          <circle cx={0} cy={0} r={40} fill="#f6f1d3" {...O} />
          <circle cx={16} cy={-10} r={34} fill="#efe2c4" stroke="none" />
        </g>
      )}
      <HostLive now={now} x={1700} y={880} scale={0.6} facing={-1} mood="thinking" />
    </g>
  );
};

// ================================================================ C · Kleitman
const KleitmanRoom: React.FC<{ readonly now: number }> = ({ now }) => {
  const burn = ramp(now, T.kleitman, T.further);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#e8dfcf" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#b9946a" stroke="none" />
      <g transform="translate(0 -25)">
        <Desk x={1000} w={520} top={605} feet={905} />
      </g>
      <Chair x={760} facing={1} feet={880} />
      <Kleitman x={760} y={880} scale={1.4} sitting expression="neutral" leftArm={10} rightArm={66} />
      {/* candle burning down */}
      <g {...O}>
        <rect x={1150} y={580 - 140 * (1 - burn)} width={36} height={140 * (1 - burn) + 4} rx={6} fill={PAL.paper} />
        <path d={`M 1168 ${570 - 140 * (1 - burn)} q -12 -18 0 -40 q 12 22 0 40 Z`} fill={PAL.orange} />
      </g>
      <HostLive now={now} x={1650} y={880} scale={0.62} facing={-1} mood="happy" />
    </g>
  );
};

// ================================================================ D/E · the booth (glow + skit 5)
const BS_KEYS: readonly CamKey[] = [[B.booth, 1.2, SQUARE.booth, 540]];
const BoothSkit: React.FC<{ readonly now: number; readonly fog?: number }> = ({ now, fog = 0 }) => {
  const b = SQUARE.booth;
  const skit = now > B.skit;
  return (
    <SafeShot now={now} keys={BS_KEYS} worldW={SQUARE_W}>
      <TimesSquare hours={skit ? "ON AIR" : "201 H"} fog={fog}>
        {!skit && <circle cx={b} cy={FEET - 300} r={380} fill="#fff3b0" opacity={0.2 + 0.08 * Math.sin(now * 3)} stroke="none" />}
        {skit && (
          <g>
            <g stroke={PAL.paper} strokeWidth={2} fill="none" opacity={now > T.spiders ? 1 : 0}>
              <path d={`M ${b - 230} ${FEET - 4} L ${b - 180} ${FEET - 60} M ${b - 180} ${FEET - 4} L ${b - 230} ${FEET - 60}`} />
              <circle cx={b - 205} cy={FEET - 32} r={16} />
            </g>
            {now > T.fire && (
              <g {...O}>
                <rect x={b + 40} y={FEET - 220} width={160} height={50} rx={6} fill={PAL.woodDark} />
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M ${b + 100 + i * 34} ${FEET - 222} q -16 -40 ${4 + Math.sin(now * 9 + i) * 6} -${60 + i * 10} q 22 40 -4 ${60 + i * 10} Z`} fill={i === 1 ? "#ffd75e" : PAL.orange} />
                ))}
              </g>
            )}
            <Ethan x={b - 170} y={FEET} scale={1.35} outfit="dj" headphones tired={1} expression={now > T.fire ? "shock" : "happy"} leftArm={14} rightArm={now < T.spiders ? 70 : 20} />
            <Brain x={b + 250} y={FEET} scale={0.62} mood="happy" leftArm={30} rightArm={110} />
            <BrainGear x={b + 250} y={FEET} scale={0.62} kit="beret" />
            {/* paintbrush */}
            <path d={`M ${b + 330} ${FEET - 200} L ${b + 380} ${FEET - 290}`} stroke={PAL.woodDark} strokeWidth={6} />
            <path d={`M ${b + 374} ${FEET - 292} l 14 -22 l 8 6 l -10 22 Z`} fill={PAL.coral} {...O} />
          </g>
        )}
        <HostLive now={now} x={b - 560} y={FEET} scale={0.62} facing={1} mood={skit ? "wink" : "thinking"} />
      </TimesSquare>
    </SafeShot>
  );
};

// ================================================================ F · the San Diego den
const DN_KEYS: readonly CamKey[] = [[B.den, 1.1, 1060, 520]];
const RANDY = 860;
const DenView: React.FC<{ readonly now: number }> = ({ now }) => {
  const rossIn = smooth(ramp(now, T.ross, T.ross + 1.2));
  const dementIn = smooth(ramp(now, T.dementS, T.dementS + 1.2));
  const bump = now > T.day3 + 0.6 && now < T.day3 + 1.4 ? Math.sin(now * 40) * 6 : 0;
  const ghost = now > T.day5 + 0.4 && now < T.rossWrote ? (Math.sin(now * 3) > 0 ? 1 : 0) : 0;
  return (
    <SafeShot now={now} keys={DN_KEYS} worldW={DEN_W}>
      <Den time="day">
        {/* the window's lamppost briefly looks like a person */}
        {ghost > 0 && (
          <g opacity={0.8} {...O}>
            <circle cx={DEN.win - 160} cy={300} r={22} fill="#3a4258" />
            <path d={`M ${DEN.win - 180} 330 L ${DEN.win - 140} 330 L ${DEN.win - 146} 460 L ${DEN.win - 174} 460 Z`} fill="#3a4258" />
          </g>
        )}
        <g transform={`translate(${bump} 0)`}>
          <Gardner x={RANDY} y={FEET} scale={1.4} expression={now > T.day3 ? "worried" : "happy"} leftArm={14} rightArm={now > T.fair && now < T.dec28 ? 60 : 14} />
        </g>
        <Person n={1} x={1120} y={FEET} scale={1.3} expression="happy" leftArm={14} rightArm={40} />
        <Person n={4} x={1260} y={FEET} scale={1.25} expression="happy" leftArm={40} rightArm={14} />
        <g opacity={rossIn} transform={`translate(${(1 - rossIn) * 300} 0)`}>
          <Ross x={1440} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={40} />
        </g>
        <g opacity={dementIn} transform={`translate(${(1 - dementIn) * 300} 0)`}>
          <Dement x={1580} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={14} />
        </g>
        <HostLive now={now} x={1810} y={FEET} scale={0.6} facing={-1} mood="happy" />
      </Den>
    </SafeShot>
  );
};

// ================================================================ scenes
const DementScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.dement - 0.1, T.woke - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <DementLab now={now} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="SCIENCE · 1960 · DEMENT" title="WOKEN AT EVERY DREAM" w={1000} />
          </g>
        )}
        <Chip x={720} y={170} t="DREAMING SOONER, MORE OFTEN" p={popAt(now, T.sooner) * (1 - smooth(ramp(now, T.thirty - 0.2, T.thirty)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={720} y={170} t="LAST NIGHT · UP TO 30 WAKINGS" p={popAt(now, T.thirty + 0.3) * (1 - smooth(ramp(now, T.alone - 0.2, T.alone)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={720} y={170} t="DREAM REBOUND" p={popAt(now, T.catching) * (1 - smooth(ramp(now, T.outside - 0.2, T.outside)))} size={36} color={PAL.paper} fill={PAL.plum} />
        <Chip x={720} y={170} t="WOKEN OUTSIDE DREAMS · NO REBOUND" p={popAt(now, T.outside + 0.6) * (1 - smooth(ramp(now, T.chase - 0.3, T.chase)))} size={30} />
        <Chip x={720} y={170} t="THE BRAIN CHASES ITS DREAMS" p={popAt(now, T.chase) * (1 - smooth(ramp(now, T.prove - 0.2, T.prove)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <Chip x={720} y={170} t="TRIPP? STILL A HYPOTHESIS" p={popAt(now, T.prove + 0.4) * (1 - smooth(ramp(now, B.iowa - 0.3, B.iowa)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={120} />
      </Svg>
    </AbsoluteFill>
  );
};

const PastScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.iowa - 0.1, T.worse - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.iowa} from={<DementLab now={now} />} to={<Slide now={now} at={B.kleitman} from={<Iowa now={now} />} to={<KleitmanRoom now={now} />} />} />
        <EraBadge text="1896 · IOWA" pop={smooth(ramp(now, T.iowa + 0.2, T.iowa + 0.7)) * (1 - smooth(ramp(now, B.kleitman - 0.4, B.kleitman)))} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="PSYCHOLOGICAL REVIEW · 1896 · PATRICK & GILBERT" title="3 YOUNG MEN · 90 HOURS" line="among the first experiments on people" w={1120} />
          </g>
        )}
        <Chip x={1320} y={300} t="AFTER SLEEP: BACK TO NORMAL" p={popAt(now, T.bounced + 0.4) * (1 - smooth(ramp(now, B.kleitman - 0.3, B.kleitman)))} size={30} color={PAL.paper} fill={PAL.blue} />
        {now > B.kleitman && (
          <g opacity={1 - smooth(ramp(now, B.booth - 0.3, B.booth))}>
            <NameTagPop now={now} at={T.kleitman} x={760} y={200} name="NATHANIEL KLEITMAN" sub="UNIVERSITY OF CHICAGO" />
          </g>
        )}
        <Chip x={1200} y={330} t="180 HOURS ON HIMSELF" p={popAt(now, T.oneEighty) * (1 - smooth(ramp(now, B.booth - 0.3, B.booth)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={120} />
      </Svg>
    </AbsoluteFill>
  );
};

const BoothScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.booth} from={<KleitmanRoom now={now} />} to={<BoothSkit now={now} />} />
        <Chip x={960} y={1010} t="60 YEARS ON · MUCH FURTHER" p={popAt(now, T.further) * (1 - smooth(ramp(now, B.skit - 0.3, B.skit)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={170} t="“IN MY CREATIVE PERIOD”" p={popAt(now, T.creative) * (1 - smooth(ramp(now, B.fog - 0.3, B.fog)))} size={32} color={PAL.paper} fill={PAL.plum} />
        <HoursChip p={1} h={120} />
      </Svg>
    </AbsoluteFill>
  );
};

const GardnerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fog = smooth(ramp(now, B.fog, B.fog + 1.4));
  const photo = win(now, B.photo, B.den, 0.5, 0.5);
  const card = win(now, T.rossWrote - 0.1, PART9_END + 2, 0.3, 0.3);
  const dHead = screenPos(DN_KEYS, now, 1580, FEET - 1.3 * 270, DEN_W);
  return (
    <AbsoluteFill>
      <Svg>
        {now < B.den ? <BoothSkit now={now} fog={fog} /> : <DenView now={now} />}
        {now < B.den && <rect x={0} y={0} width={1920} height={1080} fill="#fff6d8" opacity={0.75 * smooth(ramp(now, B.fog + 1, B.photo))} stroke="none" />}
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/archival/gardner-tuning-fork.jpg" fit="contain" bg="#2b2b2b" p={clamp01((now - B.photo) / 5)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.06, x: 0, y: -10 }} caption="From the attempt, San Diego, January 1964 · newspaper photo, public domain" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="HOUR 201–264 · THE RECORD · 1964" pop={smooth(ramp(now, T.teenager, T.teenager + 0.5)) * (1 - smooth(ramp(now, T.dec28 - 0.4, T.dec28)))} />
        <g opacity={1 - smooth(ramp(now, T.noCoffee - 0.3, T.noCoffee))}>
          <NameTagPop now={now} at={B.den + 0.3} x={860} y={230} name="RANDY GARDNER" sub="17 · SAN DIEGO" />
        </g>
        <Chip x={1400} y={210} t="DEC 28, 1963" p={popAt(now, T.dec28) * (1 - smooth(ramp(now, T.ross - 0.3, T.ross)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1400} y={300} t="NO COFFEE" p={popAt(now, T.noCoffee) * (1 - smooth(ramp(now, T.ross - 0.3, T.ross)))} size={30} tick />
        <Chip x={1400} y={380} t="NO PILLS" p={popAt(now, T.noCoffee + 0.6) * (1 - smooth(ramp(now, T.ross - 0.3, T.ross)))} size={30} tick />
        <g opacity={1 - smooth(ramp(now, T.oneThing - 0.3, T.oneThing))}>
          <NameTagPop now={now} at={T.ross + 0.8} x={1300} y={230} name="JOHN ROSS" sub="NAVY DOCTOR" />
          <NameTagPop now={now} at={T.dementS + 0.8} x={1640} y={330} name="WILLIAM DEMENT" sub="STANFORD" />
        </g>
        <ThoughtCloud x={dHead.x - 60} y={270} from={{ x: dHead.x - 20, y: dHead.y - 60 }} p={win(now, T.oneThing, T.day3 - 0.2, 0.3, 0.3)}>
          <Txt x={dHead.x - 60} y={290} t="BRAIN OK?" size={34} color={PAL.navy} />
        </ThoughtCloud>
        <Chip x={1300} y={210} t="DAY 3 · MOODY · CLUMSY" p={popAt(now, T.day3 + 0.3) * (1 - smooth(ramp(now, T.day5 - 0.2, T.day5)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1300} y={210} t="DAY 5 · SEEING THINGS" p={popAt(now, T.day5 + 0.3) * (1 - smooth(ramp(now, T.rossWrote - 0.2, T.rossWrote)))} size={30} color={PAL.paper} fill={PAL.plum} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="ARCHIVES OF NEUROLOGY · 1965 · ROSS" title="DAY BY DAY NOTES" w={1000} />
          </g>
        )}
        <HoursChip p={1} h={now > B.photo ? 201 : 120} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH5B_SCENES: SceneDef[] = [
  { from: A0, to: B.iowa, C: DementScene },
  { from: B.iowa, to: B.booth, C: PastScene },
  { from: B.booth, to: B.fog, C: BoothScene },
  { from: B.fog, to: PART9_END, C: GardnerScene },
];
export const DEN_KEYS9 = DN_KEYS;

export const CH5B_SFX: SfxCue[] = [
  { at: T.dement - 0.1, name: "camera-shutter" },
  ...WAKES.filter((_, i) => i % 2 === 0).map((t) => ({ at: t - 0.1, name: "ding" as const, gain: 0.5 })),
  { at: T.thirty + 0.3, name: "pop" },
  { at: T.catching, name: "sparkle-twinkle", gain: 0.6 },
  { at: T.outside + 0.6, name: "pop-small" },
  { at: T.prove + 0.4, name: "click" },
  { at: B.iowa, name: "swipe" },
  { at: T.iowa - 0.1, name: "camera-shutter" },
  { at: T.bounced + 0.4, name: "pop" },
  { at: B.kleitman, name: "swipe" },
  { at: T.kleitman, name: "pop-small" },
  { at: T.oneEighty, name: "clock-tick" },
  { at: B.booth, name: "swipe" },
  { at: T.spiders, name: "pop-small" },
  { at: T.fire, name: "whoosh-soft" },
  { at: B.fog, name: "whoosh-soft" },
  { at: B.photo, name: "camera-shutter" },
  { at: B.den, name: "swipe" },
  { at: T.dec28, name: "clock-tick" },
  { at: T.noCoffee, name: "pop-small" },
  { at: T.ross + 0.8, name: "pop-small" },
  { at: T.dementS + 0.8, name: "pop-small" },
  { at: T.day3 + 0.6, name: "click" },
  { at: T.day5 + 0.4, name: "marker" },
  { at: T.rossWrote - 0.1, name: "camera-shutter" },
];
