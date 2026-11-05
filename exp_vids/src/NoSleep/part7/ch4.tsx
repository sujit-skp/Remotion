// Story 10 · Part 7: Ch 4 continued + skit 4 + the Hour-120 recap, from "So does a tired brain eat itself?" (PART6_END) to
// "Five days." (PART7_END). The recap scene runs on to "…people who did it to themselves." (Part 8 opens Ch 5).
//  A  BRAIN CITY: Trump says WAIT; an astrocyte sweeps (NORMAL UPKEEP); the crew keeps going while the lamps dim, a "?".
//  B  THE LAB STAGE: a curtain opens → Flow lab-rats still (Illustration · AI image) + era badge 1983–1989 · CHICAGO → the
//     disc-over-water diagram (one rat asleep, one stepping), ONLY THE SLEEP-DEPRIVED GOT SICK; Sleep 1989 card; icons: more
//     food + weight down, ×2 ENERGY, sores, temperature down; 11–32 DAYS; a "?" over the empty disc. Gentle, no gore.
//  C  FLIES: Cell 2020 card (Vaccaro, Rogulja et al.); a fruit fly's gut sparks (REACTIVE OXYGEN SPECIES) → antioxidant drops,
//     still awake, NORMAL LIFESPAN → a mouse with the same glowing gut, "?", FLIES + MICE · NOT PEOPLE.
//  D  COLDS: Ethan on the sofa with tissues; Sleep 2015 card (Prather et al., 164 people); nose drops, 5 DAYS; ≤ 6 H vs > 7 H,
//     ≈ 4× AS LIKELY.
//  E  The stage curtain closes and opens on a glowing glass box at night (Times Square set).
//  F  SKIT 4 in the office (voiced, no mouths): astrocytes in overalls nibble cables; Brain with a clipboard.
//  G  RECAP, Saturday 7 AM (120 h): the HOURS clock and the strip 24 · 36 · 48 · 72 with their icons; the next stop is a
//     glowing glass box.
// Facts: review.md (Everson/Rechtschaffen 1989; Vaccaro … Rogulja 2020 Cell; Prather 2015 Sleep).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { Slide } from "../part3/ch2";
import { PART6_END } from "../part6/ch3c";
import { Chip, Svg, win } from "../lib/bits";
import { Astrocyte, Brain, BrainGear, Ethan, Fly, Microglia, PAL, Rat } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O } from "../lib/places";
import { APT_W, Apartment, CITY, CITY_W, CellCity, OFFICE_W, Office, SQUARE, SQUARE_W, TimesSquare } from "../lib/sets";
import { ArchivePhoto, EraBadge, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART6_END;
const T = {
  eat: at("So does a tired brain eat itself", A0),
  notQuite: at("Not quite", A0),
  useful: at("may be useful", A0),
  worry: at("The worry is what happens", A0),
  dontKnow: at("Scientists don't know yet", A0),
  weeks: at("kept from sleeping completely, for weeks", A0),
  eighties: at("In the nineteen eighties", A0),
  platform: at("Rats lived on a small platform", A0),
  turned: at("the platform turned", A0),
  partners: at("Their partners on the same platform", A0),
  sick: at("Only the sleep-deprived rats got sick", A0),
  ate: at("They ate more than usual", A0),
  energy: at("burned energy at more than twice", A0),
  sores: at("Sores appeared", A0),
  temp: at("body temperature fell", A0),
  within: at("Within eleven to thirty-two days", A0),
  decades: at("For decades, nobody could say", A0),
  y2020: at("Then, in 2020", A0),
  gut: at("In the gut", A0),
  flies: at("They kept fruit flies from sleeping", A0),
  ros: at("reactive oxygen species", A0),
  antiox: at("gave the flies antioxidants", A0),
  stillNot: at("the flies still didn't sleep", A0),
  normal: at("lived a normal lifespan", A0),
  mice: at("Sleep-deprived mice showed", A0),
  why: at("Why the gut", A0),
  foggy: at("People don't just get foggy", A0),
  prather: at("In 2015, Aric Prather", A0),
  drops: at("nose drops with a cold virus", A0),
  sixOrLess: at("six hours a night or less", A0),
  fourTimes: at("four times as likely", A0),
  cant: at("People can't be studied like that", A0),
  pushed: at("pushed themselves much further", A0),
  times: at("in the middle of Times Square", A0),
  skit: 1097.55,
  chewing: at("why is that one chewing a cable", A0),
  overtime: at("they're working overtime", A0),
  password: at("my bank password", A0),
  locker: at("high school locker number", A0),
  quick: at("Quick check of the clock", A0),
  saturday: at("It's Saturday morning", A0),
  five: at("Five days", at("It's Saturday morning", A0)),
  fiveEnd: endOf("Five days", at("It's Saturday morning", A0)),
  r24: at("At twenty-four, Ethan tested", A0),
  r36: at("At thirty-six, his emotional brake", A0),
  r48: at("By forty-eight, small parts", A0),
  r72: at("the clean-up crew is working overtime", A0),
  ethically: at("nobody can ethically run", A0),
  themselves: endOf("people who did it to themselves", A0),
};
export const PART7_END = (T.fiveEnd + T.r24) / 2;

const B = {
  stage: T.weeks - 0.3,
  flies: T.y2020 - 0.3,
  colds: T.foggy - 0.3,
  curtain: T.cant - 0.2,
  skit: T.skit - 0.25,
  recap: T.quick - 0.2,
  recapEnd: T.themselves + 0.3,
};

// ================================================================ A · brain city
const CT_KEYS: readonly CamKey[] = [[A0, 1, 1500, 540]];
const CityB: React.FC<{ readonly now: number }> = ({ now }) => {
  const dim = smooth(ramp(now, T.worry, T.dontKnow + 0.6));
  const patrol = Math.sin(now * 0.8) * 60;
  return (
    <SafeShot now={now} keys={CT_KEYS} worldW={CITY_W}>
      <CellCity dim={dim}>
        <g {...O}>
          <path d={`M 1660 ${CITY.street} L 1640 ${CITY.street - 120} L 1760 ${CITY.street - 120} L 1740 ${CITY.street} Z`} fill="#9aa3ad" />
        </g>
        <Astrocyte x={1500} y={CITY.street} s={1} broom={now > T.useful} munch={now > T.worry ? 0.5 + 0.5 * Math.sin(now * 10) : 0} />
        <Astrocyte x={2250 + patrol * 0.3} y={CITY.street} s={0.85} broom />
        <Microglia x={1150} y={CITY.street} s={1} alert={1} />
        <Microglia x={2200} y={CITY.street} s={0.9} alert={1} />
        <Microglia x={2400} y={CITY.street} s={0.8} alert={1} />
        <HostLive now={now} x={950} y={CITY.street} scale={0.66} facing={1} mood="thinking" leftArm={now > T.notQuite && now < T.useful + 1 ? 150 : undefined} pose={now > T.notQuite && now < T.useful + 1 ? "free" : undefined} />
        {dim > 0.3 && <Txt x={1700} y={300} t="?" size={160} color={PAL.navy} />}
      </CellCity>
    </SafeShot>
  );
};

// ================================================================ B · the lab stage (Rechtschaffen, gentle diagram)
const Stage: React.FC<{ readonly now: number; readonly open: number; readonly children?: React.ReactNode }> = ({ open, children }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#f1e9dc" stroke="none" />
    <rect x={0} y={900} width={1920} height={180} fill="#c9a97a" stroke="none" />
    {children}
    {/* curtains */}
    <g {...O}>
      <path d={`M -10 -10 L ${970 - 960 * open} -10 Q ${930 - 900 * open} 540 ${970 - 960 * open} 1090 L -10 1090 Z`} fill="#b5473a" strokeWidth={3} />
      <path d={`M 1930 -10 L ${950 + 960 * open} -10 Q ${990 + 900 * open} 540 ${950 + 960 * open} 1090 L 1930 1090 Z`} fill="#b5473a" strokeWidth={3} />
    </g>
    <rect x={-10} y={-10} width={1940} height={70} fill="#8a3329" stroke={INK} strokeWidth={3} />
  </g>
);
const Disc: React.FC<{ readonly now: number }> = ({ now }) => {
  const turn = now > T.turned ? (now - T.turned) * 40 : 0;
  const ill = smooth(ramp(now, T.ate, T.within));
  const fade = 1 - smooth(ramp(now, T.within + 1, T.within + 3));
  const empty = now > T.decades;
  return (
    <g>
      {/* tray of water + pole + disc */}
      <ellipse cx={900} cy={820} rx={520} ry={70} fill="#9fd3ef" stroke={INK} strokeWidth={3} />
      <path d="M 900 820 L 900 720" stroke={INK} strokeWidth={10} />
      <ellipse cx={900} cy={712} rx={300} ry={40} fill="#c9ced6" stroke={INK} strokeWidth={3} />
      {[0, 1, 2, 3].map((k) => {
        const a = ((turn + k * 90) * Math.PI) / 180;
        return <circle key={k} cx={900 + Math.cos(a) * 250} cy={712 + Math.sin(a) * 30} r={6} fill={INK} />;
      })}
      {!empty && (
        <g>
          {/* the partner, asleep under a moon */}
          <Rat x={760} y={706} s={1.1} asleep />
          <g transform="translate(740 560)">
            <circle cx={0} cy={0} r={22} fill="#f6f1d3" {...O} />
            <circle cx={9} cy={-6} r={18} fill="#f1e9dc" stroke="none" />
          </g>
          {/* the one kept awake, stepping */}
          <g opacity={fade}>
            <Rat x={1060} y={706 + Math.sin(now * 8) * 3} s={1.1} facing={-1} c={ill > 0.5 ? "#e9e1d8" : "#f1ece6"} />
            <g transform="translate(1060 560)">
              <circle cx={0} cy={0} r={22} fill={PAL.paper} {...O} />
              <path d="M 0 0 L 0 -14 M 0 0 L 10 6" stroke={INK} strokeWidth={3} />
            </g>
          </g>
        </g>
      )}
      {empty && <Txt x={900} y={640} t="?" size={140} color={PAL.navy} />}
      {/* sleep-wave monitor */}
      <g {...O}>
        <rect x={1460} y={560} width={260} height={180} rx={14} fill="#1f2b3a" />
        <path d={`M 1480 650 ${Array.from({ length: 12 }, (_, i) => `L ${1490 + i * 19} ${650 + (i % 2 ? -26 : 26) * (now > T.turned ? 0.4 : 1)}`).join(" ")}`} fill="none" stroke="#7fe0b0" strokeWidth={3} />
      </g>
    </g>
  );
};
const Icons: React.FC<{ readonly now: number }> = ({ now }) => {
  const items = [
    { t: T.ate, label: "MORE FOOD · WEIGHT DOWN", draw: <g {...O}><path d="M -40 -10 Q 0 30 40 -10 Z" fill={PAL.mustard} /><path d="M 0 30 L 0 60 M -14 46 L 0 60 L 14 46" stroke={PAL.blue} strokeWidth={6} /></g> },
    { t: T.energy, label: "× 2 ENERGY USE", draw: <path d="M 0 -40 Q 30 0 10 30 Q 0 10 -10 30 Q -30 0 0 -40 Z" fill={PAL.orange} {...O} /> },
    { t: T.sores, label: "SORES", draw: <g {...O}><rect x={-40} y={-14} width={80} height={28} rx={12} fill="#f4dcd6" /><path d="M -10 -14 L -10 14 M 10 -14 L 10 14" /></g> },
    { t: T.temp, label: "TEMPERATURE DOWN", draw: <g {...O}><rect x={-10} y={-40} width={20} height={60} rx={10} fill={PAL.paper} /><circle cx={0} cy={30} r={16} fill={PAL.blue} /><path d="M 30 -20 L 30 20 M 20 10 L 30 20 L 40 10" stroke={PAL.blue} strokeWidth={5} /></g> },
  ];
  return (
    <g>
      {items.map((it, i) => {
        const p = popAt(now, it.t) * (1 - smooth(ramp(now, T.within + 2, T.within + 2.5)));
        if (p <= 0.01) return null;
        const x = 300 + i * 410;
        return (
          <g key={it.label} transform={`translate(${x} 260) scale(${Math.min(1.06, p)})`}>
            <rect x={-180} y={-90} width={360} height={190} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
            <g transform="translate(0 -20)">{it.draw}</g>
            <Txt x={0} y={78} t={it.label} size={24} color={PAL.navy} />
          </g>
        );
      })}
    </g>
  );
};

// ================================================================ C · flies + a mouse
const FlyView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sparks = smooth(ramp(now, T.ros, T.ros + 1)) * (1 - smooth(ramp(now, T.antiox + 1, T.stillNot + 1)));
  const drops = win(now, T.antiox, T.normal, 0.3, 0.4);
  const mouse = popAt(now, T.mice);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#eaf4e4" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#cfe2c4" stroke="none" />
      <g opacity={1 - 0.5 * smooth(ramp(now, T.mice - 0.3, T.mice + 0.3))}>
        <Fly x={760} y={560} s={2.4} gut={sparks} wing={Math.sin(now * 30)} />
      </g>
      {drops > 0.01 &&
        [0, 1, 2, 3, 4].map((i) => {
          const y = 260 + ((now * 260 + i * 70) % 300);
          return <path key={i} d={`M ${700 + i * 30} ${y} q 10 16 0 22 q -10 -6 0 -22`} fill={PAL.blue} opacity={drops} {...O} />;
        })}
      {mouse > 0.01 && (
        <g opacity={Math.min(1, mouse * 1.4)}>
          <Rat x={1370} y={880} s={1.6} c="#e8e2dc" />
          <ellipse cx={1340} cy={835} rx={80} ry={30} fill={PAL.orange} opacity={0.45 + 0.2 * Math.sin(now * 6)} stroke="none" />
          <Txt x={1400} y={640} t="?" size={110} color={PAL.navy} />
        </g>
      )}
      <HostLive now={now} x={1760} y={900} scale={0.62} facing={-1} mood={now > T.normal ? "happy" : "worried"} />
    </g>
  );
};

// ================================================================ D · colds
const SF_KEYS: readonly CamKey[] = [[B.colds, 1.15, 4560, 520]];
const Tissues: React.FC = () => (
  <g {...O}>
    <rect x={-30} y={-20} width={60} height={34} rx={4} fill="#bfe0f5" />
    <path d="M -10 -20 Q 0 -44 10 -20" fill={PAL.paper} />
  </g>
);
const SofaView: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={SF_KEYS} worldW={APT_W}>
    <Apartment time="day" clockH={11} clockM={0} alarmText="11:00">
      <Ethan x={4880} y={FEET - 60} scale={1.4} sitting tired={1} expression="worried" leftArm={14} rightArm={60} rightItem={<Tissues />} />
      <circle cx={4880 + 1.4 * 4} cy={FEET - 60 + 1.4 * (-270 + 42) + 1.4 * 12} r={9} fill={PAL.coral} {...O} />
      <HostLive now={now} x={4380} y={FEET} scale={0.66} facing={1} mood="thinking" />
    </Apartment>
  </SafeShot>
);
const Groups: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const four = popAt(now, T.fourTimes);
  return (
    <g opacity={p}>
      <rect x={300} y={130} width={1320} height={400} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {[0, 1].map((g) => (
        <g key={g}>
          <Txt x={g ? 1290 : 630} y={200} t={g ? "≤ 6 H A NIGHT" : "> 7 H A NIGHT"} size={34} color={g ? PAL.orange : PAL.blue} />
          {[0, 1, 2, 3, 4].map((i) => {
            const x = (g ? 1050 : 390) + i * 120;
            return (
              <g key={i} {...O}>
                <circle cx={x} cy={300} r={26} fill={PAL.paper} />
                <path d={`M ${x - 34} 430 Q ${x} 330 ${x + 34} 430 Z`} fill={g ? PAL.orange : PAL.blue} />
              </g>
            );
          })}
        </g>
      ))}
      {four > 0.01 && (
        <g transform={`translate(1290 480) scale(${Math.min(1.08, four)})`}>
          <rect x={-250} y={-32} width={500} height={64} rx={16} fill={PAL.coral} {...O} />
          <Txt x={0} y={12} t="≈ 4× AS LIKELY TO CATCH IT" size={30} color={PAL.paper} />
        </g>
      )}
    </g>
  );
};

// ================================================================ E · the glowing glass box
const BX_KEYS: readonly CamKey[] = [[B.curtain, 1.1, SQUARE.booth, 540]];
const BoothNight: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={BX_KEYS} worldW={SQUARE_W}>
    <TimesSquare hours="">
      <circle cx={SQUARE.booth} cy={FEET - 300} r={380} fill="#fff3b0" opacity={0.2 + 0.08 * Math.sin(now * 3)} stroke="none" />
    </TimesSquare>
  </SafeShot>
);

// ================================================================ F · skit 4 in the office
const SK_KEYS: readonly CamKey[] = [[B.skit, 1.15, 1800, 520]];
const Skit4: React.FC<{ readonly now: number }> = ({ now }) => {
  const munch = 0.5 + 0.5 * Math.sin(now * 10);
  return (
    <SafeShot now={now} keys={SK_KEYS} worldW={OFFICE_W}>
      <Office>
        {[1950, 2200].map((x) => (
          <g key={x}>
            <path d={`M ${x} -80 L ${x} 520`} stroke={INK} strokeWidth={14} />
            <path d={`M ${x} -80 L ${x} 520`} stroke={PAL.blue} strokeWidth={9} />
          </g>
        ))}
        <Astrocyte x={1950} y={FEET} s={0.9} munch={munch} />
        <Astrocyte x={2200} y={FEET} s={0.8} munch={1 - munch} />
        <Ethan x={1420} y={FEET} scale={1.5} facing={1} tired={1} expression={now > T.password ? "worried" : "shock"} leftArm={14} rightArm={now > T.chewing && now < T.overtime + 1 ? 70 : 14} />
        <Brain x={2350} y={FEET} scale={0.75} mood="happy" leftArm={60} rightArm={30} />
        <BrainGear x={2350} y={FEET} scale={0.75} kit="clipboard" />
        <HostLive now={now} x={1150} y={FEET} scale={0.66} facing={1} mood="wink" />
      </Office>
    </SafeShot>
  );
};

// ================================================================ G · recap at Hour 120
const STOPS = [
  { h: "24 H", t: () => T.r24, icon: "BAC 0.10 %" },
  { h: "36 H", t: () => T.r36, icon: "BRAKE SLACK" },
  { h: "48 H", t: () => T.r48, icon: "LOCAL SLEEP" },
  { h: "72 H", t: () => T.r72, icon: "CLEAN-UP CREW" },
] as const;
const Recap: React.FC<{ readonly now: number }> = ({ now }) => {
  const box = popAt(now, T.ethically + 1.6);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#2a3566" stroke="none" />
      <g transform="translate(960 330)">
        <circle cx={0} cy={0} r={200} fill={PAL.paper} {...O} strokeWidth={6} />
        {Array.from({ length: 24 }, (_, k) => {
          const a = (k / 24) * 2 * Math.PI;
          return <path key={k} d={`M ${Math.sin(a) * 170} ${-Math.cos(a) * 170} L ${Math.sin(a) * 190} ${-Math.cos(a) * 190}`} stroke={INK} strokeWidth={k % 6 ? 3 : 6} />;
        })}
        <Txt x={0} y={70} t="HOURS AWAKE" size={28} color={PAL.navy} />
        <Txt x={0} y={140} t="120" size={60} color={PAL.coral} />
        <path d={`M 0 0 L ${Math.sin(Math.sin(now * 4) * 0.06) * 110} ${-Math.cos(Math.sin(now * 4) * 0.06) * 110}`} stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <circle cx={0} cy={0} r={12} fill={INK} />
      </g>
      <path d="M 200 760 L 1720 760" stroke={PAL.paper} strokeWidth={6} strokeDasharray="20 14" />
      {STOPS.map((s, i) => {
        const p = popAt(now, s.t());
        const x = 290 + i * 330;
        return (
          <g key={s.h}>
            <circle cx={x} cy={760} r={22} fill={p > 0.5 ? PAL.orange : "#5c6672"} {...O} />
            <Txt x={x} y={830} t={s.h} size={30} color={PAL.paper} />
            {p > 0.01 && <Chip x={x} y={690} t={s.icon} p={p} size={24} />}
          </g>
        );
      })}
      {/* the next stop: a glowing glass box */}
      <g transform="translate(1610 760)">
        <circle cx={0} cy={0} r={22} fill={box > 0.5 ? "#fff3b0" : "#5c6672"} {...O} />
        <Txt x={0} y={70} t="120 H+" size={30} color={PAL.paper} />
        {box > 0.01 && (
          <g transform={`translate(0 -120) scale(${Math.min(1.08, box)})`}>
            <circle cx={0} cy={0} r={70} fill="#fff3b0" opacity={0.4} stroke="none" />
            <rect x={-46} y={-56} width={92} height={100} rx={6} fill="#e8f7ff" opacity={0.85} {...O} />
          </g>
        )}
      </g>
      <HostLive now={now} x={1800} y={1050} scale={0.5} facing={-1} mood="thinking" rim />
    </g>
  );
};

// ================================================================ scenes
const CityScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <CityB now={now} />
        <Chip x={960} y={170} t="EATING ITSELF?" p={popAt(now, T.eat) * (1 - smooth(ramp(now, T.notQuite - 0.2, T.notQuite)))} size={40} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={170} t="WAIT · NOT QUITE" p={popAt(now, T.notQuite) * (1 - smooth(ramp(now, T.useful + 1, T.useful + 1.3)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={170} t="NORMAL UPKEEP" p={popAt(now, T.useful + 1.4) * (1 - smooth(ramp(now, T.worry - 0.2, T.worry)))} size={36} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={170} t="CREW ON TOO LONG = ?" p={popAt(now, T.worry + 0.3) * (1 - smooth(ramp(now, B.stage - 0.3, B.stage)))} size={36} color={PAL.paper} fill={PAL.orange} />
        <HoursChip p={1} h={72} />
      </Svg>
    </AbsoluteFill>
  );
};

const StageScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const open = smooth(ramp(now, T.weeks + 0.4, T.weeks + 2));
  const photo = win(now, T.eighties - 0.1, T.platform - 0.4, 0.4, 0.4);
  const card = win(now, T.ate + 0.2, T.within - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide
          now={now}
          at={B.stage}
          from={<CityB now={now} />}
          to={
            <Stage now={now} open={open}>
              <Disc now={now} />
              <HostLive now={now} x={260} y={900} scale={0.62} facing={1} mood="worried" />
            </Stage>
          }
        />
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/flow/opener-ch4-lab-rats.png" p={clamp01((now - T.eighties) / 7)} from={{ z: 1.04, x: 0, y: 0 }} to={{ z: 1.12, x: -30, y: 0 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="1983–1989 · CHICAGO" pop={smooth(ramp(now, T.eighties + 0.2, T.eighties + 0.7)) * (1 - smooth(ramp(now, T.partners - 0.4, T.partners)))} />
        <Chip x={960} y={980} t="ONE KEPT AWAKE · ONE ALLOWED TO SLEEP" p={popAt(now, T.partners) * (1 - smooth(ramp(now, T.sick - 0.2, T.sick)))} size={30} />
        <Chip x={960} y={980} t="ONLY THE SLEEP-DEPRIVED GOT SICK" p={popAt(now, T.sick) * (1 - smooth(ramp(now, T.ate - 0.2, T.ate)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Icons now={now} />
        {card > 0.01 && (
          <g opacity={card}>
            <Txt x={960} y={420} t="SLEEP · 1989 · EVERSON, RECHTSCHAFFEN ET AL." size={26} color={PAL.navy} />
          </g>
        )}
        <Chip x={960} y={980} t="11–32 DAYS" p={popAt(now, T.within + 0.6) * (1 - smooth(ramp(now, T.decades - 0.2, T.decades)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={980} t="WHAT KILLED THEM?" p={popAt(now, T.decades + 0.4) * (1 - smooth(ramp(now, B.flies - 0.3, B.flies)))} size={34} />
        <HoursChip p={1} h={72} />
      </Svg>
    </AbsoluteFill>
  );
};

const FliesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.y2020 - 0.1, T.flies + 0.6, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.flies} from={<Stage now={now} open={1}><Disc now={now} /></Stage>} to={<FlyView now={now} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="CELL · 2020 · VACCARO, ROGULJA ET AL. · HARVARD" title="NOT THE BRAIN · THE GUT" w={1120} />
          </g>
        )}
        <Chip x={1300} y={300} t="REACTIVE OXYGEN SPECIES" p={popAt(now, T.ros + 0.4) * (1 - smooth(ramp(now, T.antiox - 0.2, T.antiox)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1300} y={300} t="ANTIOXIDANTS" p={popAt(now, T.antiox + 0.2) * (1 - smooth(ramp(now, T.normal - 0.2, T.normal)))} size={30} color={PAL.paper} fill={PAL.blue} />
        <Chip x={1300} y={390} t="STILL AWAKE" p={popAt(now, T.stillNot + 0.4) * (1 - smooth(ramp(now, T.mice - 0.2, T.mice)))} size={28} />
        <Chip x={1300} y={300} t="NORMAL LIFESPAN" p={popAt(now, T.normal) * (1 - smooth(ramp(now, T.mice - 0.2, T.mice)))} size={32} color={PAL.paper} fill={PAL.blue} tick />
        <Chip x={960} y={170} t="FLIES + MICE · NOT PEOPLE" p={popAt(now, T.mice + 0.4) * (1 - smooth(ramp(now, B.colds - 0.3, B.colds)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={96} />
      </Svg>
    </AbsoluteFill>
  );
};

const ColdsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.prather - 0.1, T.drops + 1.5, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.colds} from={<FlyView now={now} />} to={<SofaView now={now} />} />
        <Chip x={560} y={170} t="DEFENCES SLIP" p={popAt(now, T.foggy + 1.5) * (1 - smooth(ramp(now, T.prather - 0.3, T.prather)))} size={36} color={PAL.paper} fill={PAL.navy} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="SLEEP · 2015 · PRATHER ET AL." title="164 HEALTHY ADULTS" line="cold-virus nose drops · watched for 5 days" w={1080} />
          </g>
        )}
        <g transform="translate(-60 -40)">
          <Groups now={now} p={win(now, T.sixOrLess - 0.2, B.curtain - 0.3, 0.3, 0.3)} />
        </g>
        <HoursChip p={1} h={96} />
      </Svg>
    </AbsoluteFill>
  );
};

const CurtainScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const close = smooth(ramp(now, T.cant, T.cant + 1.2));
  const reopen = smooth(ramp(now, T.times - 0.2, T.times + 1.4));
  return (
    <AbsoluteFill>
      <Svg>
        {reopen < 0.01 ? <SofaView now={now} /> : <BoothNight now={now} />}
        <Stage now={now} open={1 - close + reopen} />
        <Chip x={960} y={460} t="SOME PEOPLE WENT MUCH FURTHER" p={popAt(now, T.pushed) * (1 - smooth(ramp(now, T.times - 0.3, T.times)))} size={38} color={PAL.navy} />
        <HostLive now={now} x={960} y={1000} scale={0.6} facing={1} mood="thinking" rim />
        <HoursChip p={1} h={96} />
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<BoothNight now={now} />} to={<Skit4 now={now} />} />
        <Chip x={560} y={170} t="BANK PASSWORD?" p={popAt(now, T.password) * (1 - smooth(ramp(now, T.locker - 0.2, T.locker)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={560} y={170} t="LOCKER NUMBER · GONE" p={popAt(now, T.locker) * (1 - smooth(ramp(now, B.recap - 0.3, B.recap)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={110} />
      </Svg>
    </AbsoluteFill>
  );
};

const RecapScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.recap} from={<Skit4 now={now} />} to={<Recap now={now} />} />
        <Chip x={560} y={150} t="SATURDAY · 7 AM" p={popAt(now, T.saturday) * (1 - smooth(ramp(now, T.r24 - 0.2, T.r24)))} size={38} color={PAL.paper} fill={PAL.coral} />
        <Chip x={560} y={240} t="FIVE DAYS" p={popAt(now, T.five)} size={34} />
        <Chip x={960} y={960} t="NO LAB CAN GO FURTHER" p={popAt(now, T.ethically + 0.3)} size={34} color={PAL.navy} />
        <HoursChip p={1} h={120} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH4B_SCENES: SceneDef[] = [
  { from: A0, to: B.stage, C: CityScene },
  { from: B.stage, to: B.flies, C: StageScene },
  { from: B.flies, to: B.colds, C: FliesScene },
  { from: B.colds, to: B.curtain, C: ColdsScene },
  { from: B.curtain, to: B.skit, C: CurtainScene },
  { from: B.skit, to: B.recap, C: SkitScene },
  { from: B.recap, to: B.recapEnd, C: RecapScene },
];
export const CH4B_END = B.recapEnd;

export const CH4B_SFX: SfxCue[] = [
  { at: T.eat, name: "pop" },
  { at: T.notQuite, name: "click" },
  { at: T.useful + 1.4, name: "pop-small" },
  { at: T.worry, name: "power-down", gain: 0.1 },
  { at: B.stage, name: "swipe" },
  { at: T.weeks + 0.4, name: "whoosh-soft" },
  { at: T.eighties - 0.1, name: "camera-shutter" },
  { at: T.turned, name: "clock-tick" },
  { at: T.sick, name: "pop" },
  { at: T.ate, name: "pop-small" },
  { at: T.energy, name: "pop-small" },
  { at: T.sores, name: "pop-small" },
  { at: T.temp, name: "pop-small" },
  { at: T.within + 0.6, name: "marker" },
  { at: B.flies, name: "swipe" },
  { at: T.ros + 0.4, name: "neuron-zap", gain: 0.2 },
  { at: T.antiox, name: "pop" },
  { at: T.normal, name: "ding", gain: 0.6 },
  { at: T.mice, name: "pop-small" },
  { at: B.colds, name: "swipe" },
  { at: T.prather - 0.1, name: "camera-shutter" },
  { at: T.fourTimes, name: "pop" },
  { at: T.cant, name: "whoosh-soft" },
  { at: T.times, name: "sparkle-twinkle", gain: 0.7 },
  { at: B.skit, name: "swipe" },
  { at: T.chewing, name: "crunch-synth", gain: 0.4 },
  { at: T.password, name: "pop-small" },
  { at: B.recap, name: "whoosh" },
  { at: T.r24, name: "click" },
  { at: T.r36, name: "click" },
  { at: T.r48, name: "click" },
  { at: T.r72, name: "click" },
  { at: T.ethically + 1.6, name: "sparkle-twinkle", gain: 0.7 },
];
