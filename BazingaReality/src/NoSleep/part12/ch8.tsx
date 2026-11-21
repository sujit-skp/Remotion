// Story 10 · Part 12: Ch 8 "tonight", from "And here's the honest part." (PART11_END) to "…four simple habits, all backed by
// studies, that help you get that sleep." (PART12_END; Part 13 opens the four doors).
//  A  Brain city: the tide stops, "?"; Nature Neuroscience 2024 (Miao et al., mice, Imperial College): two arrows
//     FASTER IN SLEEP (2013) vs SLOWER IN SLEEP (2024); SCIENCE IN REAL TIME.
//  B  PNAS 2018 (Shokri-Kojori et al., NIH, 20 people): two brains, ≈ +5 % BETA-AMYLOID in the memory area + the thalamus;
//     ONE NIGHT ≠ A DISEASE.
//  C  Recap: the HOURS AWAKE clock + strip 24 · 36 · 48 · 72+ with what each took; the good news: SLEEP GIVES MOST OF IT
//     BACK (Randy, 14 h).
//  D  An ordinary week: Ethan at his desk, alarm 6:00; Sleep 2003 (Van Dongen, Dinges et al.): 14 nights of 6 H = scores like
//     2 NIGHTS AWAKE, and they barely felt it (the FINE speedometer returns); Scientific Reports 2016 (Kitamura et al.):
//     1 hour of debt ≈ 4 days to recover.
//  E  Night shift: a nurse, a driver, a factory worker under street lamps; IARC GROUP 2A · PROBABLY CARCINOGENIC (2007,
//     2019) · HAZARD, NOT A RISK SIZE.
//  F  Neuron 2002 (Walker et al.): a finger-tapping sequence 4-1-3-2-4; SLEEP ≈ 20 % FASTER vs SAME HOURS AWAKE, NO REAL
//     GAIN; a dream hand keeps practising.
//  G  Four doors pop up: CUP · SHOWER · NAP · SUN.
// Facts: review.md (Miao 2024; Shokri-Kojori 2018; Van Dongen 2003; Kitamura 2016; IARC; Walker 2002).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Slide } from "../part3/ch2";
import { PART11_END } from "../part11/ch7";
import { Chip, Svg, win } from "../lib/bits";
import { Ethan, PAL, Person } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O } from "../lib/places";
import { APT_W, Apartment, CITY, CITY_W, CellCity, ROAD, ROAD_W, NightRoad } from "../lib/sets";
import { LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART11_END;
const T = {
  honest: at("And here's the honest part", A0),
  notEvery: at("Not every lab agrees", A0),
  y2024: at("In 2024, a team at Imperial College", A0),
  slower: at("found it slower during sleep", A0),
  worked: at("still being worked out", A0),
  realTime: at("science happening in real time", A0),
  clue: at("But there's a clue from people", A0),
  y2018: at("In 2018, scientists at the U.S", A0),
  twenty: at("scanned twenty adults", A0),
  five: at("up by about five percent", A0),
  disease: at("One night doesn't cause a disease", A0),
  cleaning: at("sleep is when some of the cleaning gets done", A0),
  back: at("let's go back to the question", A0),
  h24: at("At hour twenty-four, you test", A0),
  h36: at("At thirty-six, the brake", A0),
  h48: at("By forty-eight, parts of your brain", A0),
  after: at("After that, the clean-up crew", A0),
  good: at("And the good news", A0),
  gives: at("sleep gives most of it back", A0),
  randy: at("Randy Gardner slept for fourteen hours", A0),
  record: at("you don't need a world record", A0),
  dongen: at("In 2003, David Dinges and Hans", A0),
  sixHours: at("six hours in bed a night", A0),
  twoNights: at("two whole nights without any sleep", A0),
  scary: at("And here's the scary part", A0),
  unaware: at("largely unaware", A0),
  paying: at("Paying it back takes longer", A0),
  japan: at("In a 2016 study in Japan", A0),
  fourDays: at("about four days of free sleep", A0),
  shift: at("Some people can't choose their hours", A0),
  nurses: at("Nurses, drivers, factory workers", A0),
  who: at("The World Health Organization's", A0),
  limited: at("The human evidence is still limited", A0),
  improves: at("Sleep doesn't only repair", A0),
  y2002: at("In 2002, Matthew Walker's", A0),
  faster: at("about twenty percent faster", A0),
  noGain: at("gave no real gain", A0),
  keeps: at("Your brain keeps practising", A0),
  habits: at("So here are four simple habits", A0),
  habitsEnd: endOf("help you get that sleep", A0),
};
export const PART12_END = (T.habitsEnd + at("Give caffeine a cut-off", A0) - 0.7) / 2;

const B = {
  people: T.clue - 0.3,
  recap: T.back - 0.3,
  week: T.record - 0.3,
  shift: T.shift - 0.3,
  tap: T.improves - 0.3,
  doors: T.habits - 0.3,
};

// ================================================================ A · the city, the debate
const CT_KEYS: readonly CamKey[] = [[A0, 1, 1500, 540]];
const CityDebate: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={CT_KEYS} worldW={CITY_W}>
    <CellCity wash={1} dim={0.6}>
      <rect x={1100} y={CITY.street} width={600} height={300} fill="#7fc6e6" opacity={0.35} stroke="none" />
      {now > T.notEvery && <Txt x={1400} y={300} t="?" size={160} color={PAL.navy} />}
      <HostLive now={now} x={760} y={CITY.street} scale={0.66} facing={1} mood="thinking" />
    </CellCity>
  </SafeShot>
);
const Arrows: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) =>
  p > 0.01 ? (
    <g opacity={p}>
      <rect x={1060} y={340} width={760} height={330} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M 1180 450 L 1700 450 M 1660 425 L 1700 450 L 1660 475" stroke={PAL.blue} strokeWidth={10} fill="none" />
      <Txt x={1440} y={420} t="FASTER IN SLEEP · 2013" size={28} color={PAL.blue} />
      <g opacity={popAt(now, T.slower)}>
        <path d="M 1700 580 L 1180 580 M 1220 555 L 1180 580 L 1220 605" stroke={PAL.orange} strokeWidth={10} fill="none" />
        <Txt x={1440} y={640} t="SLOWER IN SLEEP · 2024" size={28} color={PAL.orange} />
      </g>
    </g>
  ) : null;

// ================================================================ B · two brains (Shokri-Kojori 2018)
const TwoBrains: React.FC<{ readonly now: number }> = ({ now }) => {
  const glow = smooth(ramp(now, T.five, T.five + 1));
  const Br: React.FC<{ readonly x: number; readonly g: number; readonly label: string }> = ({ x, g, label }) => (
    <g transform={`translate(${x} 560)`}>
      <path d="M -220 40 Q -240 -180 0 -200 Q 230 -190 230 20 Q 220 160 0 170 Q -210 170 -220 40 Z" fill="#f6b8c6" stroke={INK} strokeWidth={3} />
      <ellipse cx={-10} cy={10} rx={50} ry={34} fill={PAL.orange} opacity={0.25 + 0.6 * g} stroke={INK} strokeWidth={2} />
      <ellipse cx={-90} cy={70} rx={46} ry={24} fill={PAL.orange} opacity={0.25 + 0.6 * g} stroke={INK} strokeWidth={2} />
      <Txt x={0} y={240} t={label} size={32} color={PAL.navy} />
    </g>
  );
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#e3f0ee" stroke="none" />
      <Br x={560} g={0} label="AFTER SLEEP" />
      <Br x={1260} g={glow} label="AFTER A NIGHT AWAKE" />
      {glow > 0.3 && <Txt x={1420} y={420} t="≈ +5 %" size={56} color={PAL.coral} />}
      <Txt x={1170} y={580} t="THALAMUS" size={20} color={PAL.navy} />
      <Txt x={1170} y={680} t="MEMORY AREA" size={20} color={PAL.navy} />
      <HostLive now={now} x={1780} y={1040} scale={0.55} facing={-1} mood="thinking" />
    </g>
  );
};

// ================================================================ C · recap strip
const STOPS = [
  { h: "24 H", t: () => T.h24, label: "TESTS LIKE DRUNK" },
  { h: "36 H", t: () => T.h36, label: "BRAKE GOES SLACK" },
  { h: "48 H", t: () => T.h48, label: "PATCHES SWITCH OFF" },
  { h: "72 H +", t: () => T.after, label: "CREW · VISIONS · ONE THOUGHT" },
] as const;
const Recap: React.FC<{ readonly now: number }> = ({ now }) => {
  const moon = smooth(ramp(now, T.gives, T.gives + 1.5));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
      {moon > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#3b4a7a" opacity={moon} stroke="none" />}
      {moon > 0.01 && (
        <g opacity={moon} transform="translate(960 260)">
          <circle cx={0} cy={0} r={90} fill="#f6f1d3" {...O} />
          <circle cx={34} cy={-20} r={78} fill="#3b4a7a" stroke="none" />
        </g>
      )}
      <path d="M 180 640 L 1740 640" stroke={moon > 0.5 ? "#ffe58a" : PAL.paper} strokeWidth={6} strokeDasharray="20 14" />
      {STOPS.map((s, i) => {
        const p = popAt(now, s.t());
        const x = 260 + i * 400;
        return (
          <g key={s.h}>
            <circle cx={x} cy={640} r={26} fill={p > 0.5 ? (moon > 0.5 ? "#ffe58a" : PAL.orange) : "#5c6672"} {...O} />
            <Txt x={x} y={710} t={s.h} size={34} color={PAL.paper} />
            {p > 0.01 && <Chip x={x} y={560} t={s.label} p={p} size={s.label.length > 18 ? 22 : 26} />}
          </g>
        );
      })}
      <HostLive now={now} x={1780} y={1040} scale={0.5} facing={-1} mood={moon > 0.5 ? "happy" : "thinking"} rim />
    </g>
  );
};

// ================================================================ D · an ordinary week
const WK_KEYS: readonly CamKey[] = [[B.week, 1.1, 4150, 490]];
const Week: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={WK_KEYS} worldW={APT_W}>
    <Apartment time="day" clockH={6} clockM={0} alarmText="6:00">
      <Chair x={3880} facing={1} />
      <Ethan x={3880} y={FEET} scale={1.5} sitting tired={0.5} expression="neutral" leftArm={10} rightArm={66} />
      <HostLive now={now} x={4640} y={FEET} scale={0.66} facing={-1} mood="thinking" />
    </Apartment>
  </SafeShot>
);
const Calendar14: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const n = Math.min(14, Math.floor(clamp01((now - T.sixHours) / 2.5) * 14) + 1);
  const bars = smooth(ramp(now, T.twoNights, T.twoNights + 1));
  return (
    <g opacity={p}>
      <rect x={260} y={110} width={1400} height={430} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`translate(${330 + (i % 7) * 110} ${160 + Math.floor(i / 7) * 110})`}>
          <rect x={0} y={0} width={90} height={90} rx={10} fill={i < n ? "#bfe0f5" : "#eef2f6"} {...O} />
          {i < n && <Txt x={45} y={58} t="6 H" size={26} color={PAL.navy} />}
        </g>
      ))}
      {bars > 0.01 && (
        <g opacity={bars}>
          <rect x={1170} y={420 - 230 * bars} width={90} height={230 * bars} fill={PAL.blue} {...O} />
          <rect x={1340} y={420 - 230 * bars} width={90} height={230 * bars} fill={PAL.orange} {...O} />
          <Txt x={1215} y={470} t="6 H × 14" size={22} color={PAL.navy} />
          <Txt x={1385} y={470} t="2 NIGHTS AWAKE" size={20} color={PAL.navy} />
          <Txt x={1300} y={170} t="SAME SCORE DROP" size={26} color={PAL.coral} />
        </g>
      )}
    </g>
  );
};
const MiniSpeedo: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g opacity={p} transform="translate(1150 340)">
      <circle cx={0} cy={0} r={150} fill="#2d2f45" {...O} />
      <circle cx={0} cy={0} r={130} fill="#eef4f8" {...O} />
      <Txt x={-50} y={10} t="FINE" size={34} color={PAL.blue} />
      <path d="M 0 0 L -86 -60" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d="M 20 -110 l -20 50 l 30 30 l -14 60" stroke={INK} strokeWidth={3} fill="none" />
      <Txt x={0} y={-170} t="THEY BARELY FELT IT" size={30} color={PAL.navy} />
    </g>
  ) : null;
const Jar: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const moons = Math.min(4, Math.floor(clamp01((now - T.fourDays) / 2.4) * 4) + (now > T.fourDays ? 1 : 0));
  return (
    <g opacity={p}>
      <rect x={1060} y={150} width={640} height={400} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M 1180 240 L 1180 500 Q 1180 520 1200 520 L 1340 520 Q 1360 520 1360 500 L 1360 240" fill="#e8f3fa" {...O} />
      <circle cx={1270} cy={490} r={24} fill={PAL.mustard} {...O} />
      <Txt x={1270} y={498} t="1 H" size={18} color={PAL.navy} />
      {Array.from({ length: moons }, (_, i) => (
        <g key={i} transform={`translate(${1470 + (i % 2) * 110} ${270 + Math.floor(i / 2) * 120})`}>
          <circle cx={0} cy={0} r={34} fill="#f6f1d3" {...O} />
          <circle cx={14} cy={-8} r={28} fill={PAL.paper} stroke="none" />
          <Txt x={0} y={64} t={`DAY ${i + 1}`} size={20} color={PAL.navy} />
        </g>
      ))}
    </g>
  );
};

// ================================================================ E · night shift
const NS_KEYS: readonly CamKey[] = [[B.shift, 1.1, 1500, 560]];
const NightShift: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={NS_KEYS} worldW={ROAD_W}>
    <NightRoad>
      {[1250, 1500, 1750].map((x, i) => (
        <g key={x} transform={`translate(${Math.sin(now * 0.8 + i) * 10} 0)`}>
          <Person n={[2, 3, 5][i]} x={x} y={ROAD.road + 120} scale={1.2} expression="neutral" leftArm={14} rightArm={14} />
          <Txt x={x} y={ROAD.road + 190} t={["NURSE", "DRIVER", "FACTORY"][i]} size={24} color={PAL.paper} />
        </g>
      ))}
      <HostLive now={now} x={2100} y={ROAD.road + 120} scale={0.6} facing={-1} mood="worried" rim />
    </NightRoad>
  </SafeShot>
);

// ================================================================ F · finger tapping
const Tapping: React.FC<{ readonly now: number }> = ({ now }) => {
  const seq = [4, 1, 3, 2, 4];
  const k = Math.floor((now * 3) % 5);
  const asleep = now > T.keeps;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill={asleep ? "#b9c3e6" : "#f7e7c8"} stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill={asleep ? "#8f9bc8" : "#d9c49c"} stroke="none" />
      <Ethan x={520} y={880} scale={1.5} tired={0.2} expression={asleep ? "asleep" : "happy"} leftArm={60} rightArm={60} />
      <g {...O} transform="translate(980 640)">
        <rect x={-260} y={-60} width={520} height={120} rx={14} fill={PAL.paper} strokeWidth={3} />
        {[1, 2, 3, 4].map((n, i) => (
          <rect key={n} x={-240 + i * 125} y={-44} width={105} height={88} rx={10} fill={seq[k] === n ? PAL.mustard : "#eef2f6"} opacity={asleep ? 0.6 : 1} />
        ))}
      </g>
      <Txt x={980} y={520} t="4 · 1 · 3 · 2 · 4" size={48} color={PAL.navy} />
      <HostLive now={now} x={1780} y={880} scale={0.6} facing={-1} mood="happy" />
    </g>
  );
};
const TapBars: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const a = smooth(ramp(now, T.faster, T.faster + 1));
  return (
    <g opacity={p}>
      <rect x={1180} y={130} width={560} height={330} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <rect x={1260} y={400 - 150} width={150} height={150} fill={PAL.orange} {...O} />
      <rect x={1510} y={400 - 150 - 120 * a} width={150} height={150 + 120 * a} fill={PAL.blue} {...O} />
      <Txt x={1335} y={440} t="AWAKE" size={24} color={PAL.navy} />
      <Txt x={1585} y={440} t="SLEPT" size={24} color={PAL.navy} />
      {a > 0.5 && <Txt x={1585} y={115 + 140 - 120 * a + 100} t="≈ +20 %" size={34} color={PAL.blue} />}
    </g>
  );
};

// ================================================================ G · four doors
const Doors: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#efe6d6" stroke="none" />
    <rect x={0} y={900} width={1920} height={180} fill="#cdb48e" stroke="none" />
    {["CUP", "SHOWER", "NAP", "SUN"].map((d, i) => {
      const p = popAt(now, T.habits + 1 + i * 0.5);
      const x = 300 + i * 400;
      return (
        <g key={d} opacity={Math.min(1, p * 1.4)} transform={`translate(${x} 900) scale(${Math.min(1.05, p)})`}>
          <rect x={-120} y={-460} width={240} height={460} rx={14} fill={[PAL.wood, PAL.teal, PAL.plum, PAL.mustard][i]} {...O} strokeWidth={3} />
          <circle cx={80} cy={-230} r={12} fill={PAL.paper} {...O} />
          <Txt x={0} y={-500} t={`${i + 1}`} size={40} color={PAL.navy} />
          <Txt x={0} y={-380} t={d} size={34} color={PAL.paper} />
        </g>
      );
    })}
    <HostLive now={now} x={1780} y={900} scale={0.6} facing={-1} mood="happy" pointer="point" />
  </g>
);

// ================================================================ scenes
const DebateScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2024 - 0.1, T.worked - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <CityDebate now={now} />
        <Chip x={960} y={170} t="THE HONEST PART" p={popAt(now, T.honest) * (1 - smooth(ramp(now, T.y2024 - 0.3, T.y2024)))} size={36} color={PAL.paper} fill={PAL.navy} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="NATURE NEUROSCIENCE · 2024 · MIAO, FRANKS, WISDEN ET AL." title="IMPERIAL COLLEGE · MICE" w={1160} />
          </g>
        )}
        <Arrows now={now} p={win(now, T.y2024 + 1, B.people - 0.3, 0.3, 0.3)} />
        <Chip x={960} y={170} t="SCIENCE IN REAL TIME" p={popAt(now, T.realTime) * (1 - smooth(ramp(now, B.people - 0.3, B.people)))} size={36} color={PAL.paper} fill={PAL.blue} />
      </Svg>
    </AbsoluteFill>
  );
};

const PeopleScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2018 - 0.1, T.five - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.people} from={<CityDebate now={now} />} to={<Slide now={now} at={B.recap} from={<TwoBrains now={now} />} to={<Recap now={now} />} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="PNAS · 2018 · SHOKRI-KOJORI ET AL. · NIH" title="20 ADULTS · SLEPT VS. A NIGHT AWAKE" w={1120} />
          </g>
        )}
        <Chip x={960} y={170} t="ONE NIGHT ≠ A DISEASE" p={popAt(now, T.disease) * (1 - smooth(ramp(now, T.cleaning - 0.2, T.cleaning)))} size={34} />
        <Chip x={960} y={170} t="SLEEP = CLEANING TIME" p={popAt(now, T.cleaning + 0.4) * (1 - smooth(ramp(now, B.recap - 0.3, B.recap)))} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={170} t="WHAT HAPPENS WITHOUT SLEEP?" p={popAt(now, T.back + 0.6) * (1 - smooth(ramp(now, T.h24 - 0.3, T.h24)))} size={36} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={900} t="SLEEP GIVES MOST OF IT BACK" p={popAt(now, T.gives) * (1 - smooth(ramp(now, B.week - 0.3, B.week)))} size={36} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={990} t="RANDY · 14 HOURS · BACK TO HIMSELF" p={popAt(now, T.randy) * (1 - smooth(ramp(now, B.week - 0.3, B.week)))} size={28} />
      </Svg>
    </AbsoluteFill>
  );
};

const WeekScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.dongen - 0.1, T.sixHours - 0.2, 0.3, 0.3);
  const card2 = win(now, T.japan - 0.1, T.fourDays - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.week} from={<Recap now={now} />} to={<Week now={now} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="SLEEP · 2003 · VAN DONGEN, DINGES ET AL." title="6 HOURS A NIGHT · 2 WEEKS" w={1060} />
          </g>
        )}
        <g transform="translate(0 -60)">
          <Calendar14 now={now} p={win(now, T.sixHours, T.scary - 0.2, 0.3, 0.3)} />
        </g>
        <MiniSpeedo p={win(now, T.scary, T.paying - 0.2, 0.3, 0.3)} />
        {card2 > 0.01 && (
          <g opacity={card2}>
            <LabCard x={960} y={110} badge="SCIENTIFIC REPORTS · 2016 · KITAMURA ET AL. · JAPAN" title="PAYING BACK SLEEP DEBT" w={1120} />
          </g>
        )}
        <Jar now={now} p={win(now, T.fourDays - 0.2, B.shift - 0.3, 0.3, 0.3)} />
        <Chip x={1380} y={600} t="1 H OF DEBT ≈ 4 DAYS TO RECOVER" p={popAt(now, T.fourDays + 1.5) * (1 - smooth(ramp(now, B.shift - 0.3, B.shift)))} size={28} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

const ShiftScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.who, B.tap - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.shift} from={<Week now={now} />} to={<Slide now={now} at={B.tap} from={<NightShift now={now} />} to={<Tapping now={now} />} />} />
        {card > 0.01 && now < B.tap && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="IARC (WHO) · NIGHT SHIFT WORK · 2007, 2019" title="GROUP 2A · PROBABLY CANCER-CAUSING" w={1180} />
          </g>
        )}
        <Chip x={960} y={1000} t="EVIDENCE LIMITED · A HAZARD, NOT A RISK SIZE" p={popAt(now, T.limited) * (1 - smooth(ramp(now, B.tap - 0.3, B.tap)))} size={28} color={PAL.paper} fill={PAL.navy} />
        <Chip x={980} y={300} t="SLEEP IMPROVES YOU" p={popAt(now, T.improves + 1) * (1 - smooth(ramp(now, T.y2002 - 0.2, T.y2002)))} size={36} color={PAL.paper} fill={PAL.blue} />
        {now > T.y2002 - 0.2 && (
          <g opacity={win(now, T.y2002 - 0.1, T.faster - 0.2, 0.3, 0.3)}>
            <LabCard x={960} y={110} badge="NEURON · 2002 · WALKER ET AL." title="A FINGER-TAPPING SEQUENCE" w={1000} />
          </g>
        )}
        <TapBars now={now} p={win(now, T.faster - 0.2, T.keeps - 0.2, 0.3, 0.3)} />
        <Chip x={980} y={300} t="THE BRAIN KEEPS PRACTISING" p={popAt(now, T.keeps + 0.3) * (1 - smooth(ramp(now, B.doors - 0.3, B.doors)))} size={34} color={PAL.paper} fill={PAL.plum} />
      </Svg>
    </AbsoluteFill>
  );
};

const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.doors} from={<Tapping now={now} />} to={<Doors now={now} />} />
        <Chip x={960} y={150} t="4 HABITS · BACKED BY STUDIES" p={popAt(now, T.habits + 0.4)} size={36} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH8_SCENES: SceneDef[] = [
  { from: A0, to: B.people, C: DebateScene },
  { from: B.people, to: B.week, C: PeopleScene },
  { from: B.week, to: B.shift, C: WeekScene },
  { from: B.shift, to: B.doors, C: ShiftScene },
  { from: B.doors, to: PART12_END, C: DoorsScene },
];

export const CH8_SFX: SfxCue[] = [
  { at: T.honest, name: "pop-small" },
  { at: T.y2024 - 0.1, name: "camera-shutter" },
  { at: T.slower, name: "swipe" },
  { at: T.realTime, name: "pop" },
  { at: B.people, name: "swipe" },
  { at: T.y2018 - 0.1, name: "camera-shutter" },
  { at: T.five, name: "pop" },
  { at: B.recap, name: "swipe" },
  { at: T.h24, name: "click" },
  { at: T.h36, name: "click" },
  { at: T.h48, name: "click" },
  { at: T.after, name: "click" },
  { at: T.gives, name: "sparkle-twinkle", gain: 0.6 },
  { at: B.week, name: "swipe" },
  { at: T.dongen - 0.1, name: "camera-shutter" },
  { at: T.twoNights, name: "pop" },
  { at: T.scary, name: "pop-small" },
  { at: T.japan - 0.1, name: "camera-shutter" },
  { at: T.fourDays, name: "clock-tick" },
  { at: B.shift, name: "swipe" },
  { at: T.who, name: "camera-shutter" },
  { at: B.tap, name: "swipe" },
  { at: T.y2002 - 0.1, name: "camera-shutter" },
  { at: T.faster, name: "pop" },
  { at: T.keeps, name: "sparkle-twinkle", gain: 0.6 },
  { at: B.doors, name: "swipe" },
  { at: T.habits + 1, name: "pop-small" },
  { at: T.habits + 2, name: "pop-small" },
];
