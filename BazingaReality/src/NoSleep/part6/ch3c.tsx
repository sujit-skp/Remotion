// Story 10 · Part 6: end of Ch 3 + skit 3 + Ch 4 opening, from "The Triple A Foundation…" (PART5_END) to "…as if the brain
// was gearing up for a fight." (PART6_END; Part 7 continues in the same brain-city shot). Script: script-beats.md.
//  A  NIGHT HIGHWAY (continues Part 5): AAA Foundation 2014 card, five road signs, one orange ≈ 21 % OF FATAL CRASHES →
//     a 2D dashcam frame, DASHCAM STUDY 2018 ≈ 9.5 %, ≈ 8× OFFICIAL REPORTS.
//  B  THE LAPSE TEST (PVT): a handheld tester, a dot flashes, a thumb presses; > 0.5 s = LAPSE; tally RESTED I vs NO SLEEP
//     IIII IIII IIII → brain-energy heads 24 / 48 / 72 h dimming (Thomas et al. 2000/2003).
//  C  SKIT 3 (voiced, no mouths): split screen — the sandwich counter (Ethan leaning) | the head-room breaker panel, Brain
//     switches off TALK, then LEFT LEG.
//  D  LIVING ROOM, THURSDAY 7 AM (72 h): the CLEAN-UP CREW door opens a crack; three vignette cards SNAPS / BUMPS /
//     SAME LINE ×4; clipboard MOODY · CLUMSY · CAN'T FOCUS (Ross 1965).
//  E  BRAIN CITY (dive in): towers + helper cells; ASTROCYTES (overalls) · MICROGLIA (security caps); a frayed wire end
//     into a bin; J Neurosci 2017 card + MICE · NOT PEOPLE; microscope grid; bars SLEPT ≈ 6 % · ≈ 5 DAYS SHORT ≈ 13.5 %,
//     MORE THAN DOUBLE; Bellesi's quote; the microglia light up and gather.
// Facts: review.md (Tefft 2014; AAA 2018 dashcam; PVT ≥ 500 ms; Thomas 2000/2003; Ross 1965; Bellesi et al. 2017).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { Slide } from "../part3/ch2";
import { CH3B_HIGHWAY_START, PART5_END } from "../part5/ch3b";
import { Chip, Svg, win } from "../lib/bits";
import { Astrocyte, Brain, BrainGear, Ethan, Microglia, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, O, Sign } from "../lib/places";
import { APT, APT_W, Apartment, CITY, CITY_W, Car, CellCity, HEAD, HEAD_W, HeadRoom, NightRoad, ROAD, ROAD_W } from "../lib/sets";
import { HeadDive } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, headOf, useSid } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART5_END;
const T = {
  aaa: at("The Triple A Foundation", A0),
  fiveFatal: at("one in five fatal crashes", A0),
  dashcam: at("studied dashcam video", A0),
  oneInTen: at("about one crash in ten", A0),
  eight: at("Nearly eight times", A0),
  labs: at("Labs measure this", A0),
  light: at("A light appears on a screen", A0),
  half: at("slower than half a second", A0),
  rested: at("Rested people barely have any", A0),
  pile: at("they pile up", A0),
  scans: at("Brain scans tell the same story", A0),
  longer: at("people kept awake for two and three days", A0),
  focus: at("areas for focus and attention", A0),
  skit: 846.12,
  sandwich: at("turtle sandwich", A0),
  talking: at("switched off the talking department", A0),
  leftLeg: at("And the left leg", A0),
  leaning: at("Is that why I'm leaning", A0),
  eyes: at("The eyes are still on", A0),
  oneOf: at("One of them", A0),
  thursday: at("By Thursday morning", A0),
  horror: at("sounds like a horror movie", A0),
  stranger: at("the truth is stranger", A0),
  check: at("Let's check on Ethan", A0),
  snapping: at("He's snapping at people", A0),
  bumps: at("He bumps into the door frame", A0),
  reads: at("reads the same line", A0),
  doctors: at("what doctors wrote down", A0),
  moody: at("Moody by day three", A0),
  clumsy: at("Clumsy", at("Moody by day three", A0)),
  struggling: at("Struggling to focus", A0),
  quieter: at("the change is quieter", A0),
  helper: at("full of helper cells", A0),
  astro: at("called astrocytes", A0),
  micro: at("called microglia", A0),
  cleaning: at("Part of their job is cleaning up", A0),
  trimming: at("Trimming worn-out bits", A0),
  bellesi: at("In 2017, Michele Bellesi", A0),
  electron: at("under an electron microscope", A0),
  six: at("about six percent", A0),
  thirteen: at("thirteen and a half percent", A0),
  double: at("More than double", A0),
  quote: at("literally eaten by astrocytes", A0),
  quoteEnd: endOf("because of sleep loss", A0),
  switched: at("the microglia were switched on", A0),
  fight: endOf("gearing up for a fight", A0),
};
export const PART6_END = (T.fight + at("So does a tired brain eat itself", A0)) / 2;

const B = {
  pvt: T.labs - 0.3,
  scans: T.scans - 0.25,
  skit: T.skit - 0.25,
  living: T.thursday - 0.3,
  dive: T.quieter + 0.3,
};

// ================================================================ A · the highway (same camera and car as Part 5)
const HW_KEYS: readonly CamKey[] = [[CH3B_HIGHWAY_START, 1.1, 1500, 560]];
const Highway: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={HW_KEYS} worldW={ROAD_W}>
    <NightRoad>
      <Car x={900 + (now - CH3B_HIGHWAY_START) * 180} y={ROAD.car} s={1.4} c={PAL.teal} />
      <HostLive now={now} x={2050} y={ROAD.road - 8} scale={0.58} facing={-1} mood="thinking" rim />
    </NightRoad>
  </SafeShot>
);
const RoadSigns: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const orange = smooth(ramp(now, T.fiveFatal, T.fiveFatal + 0.6));
  return (
    <g opacity={p}>
      <rect x={420} y={120} width={1080} height={330} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 560 + i * 200;
        const isO = i === 2 && orange > 0.5;
        return (
          <g key={i} {...O}>
            <path d={`M ${x} 340 L ${x} 400`} strokeWidth={8} />
            <path d={`M ${x} 180 L ${x + 70} 260 L ${x} 340 L ${x - 70} 260 Z`} fill={isO ? PAL.orange : "#c9ced6"} strokeWidth={3} />
            <Txt x={x} y={272} t={isO ? "!" : ""} size={50} color={PAL.paper} />
          </g>
        );
      })}
      <Txt x={960} y={440} t="1 IN 5 FATAL CRASHES · A DROWSY DRIVER" size={28} color={PAL.navy} />
    </g>
  );
};
const Dashcam: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const lid = 0.5 + 0.45 * Math.max(0, Math.sin(now * 1.4));
  return (
    <g opacity={p}>
      <rect x={480} y={140} width={960} height={540} rx={22} fill="#1d2433" {...O} strokeWidth={4} />
      <path d="M 520 520 Q 960 420 1400 520 L 1400 660 L 520 660 Z" fill="#2d2f45" stroke="none" />
      <rect x={760} y={190} width={400} height={140} rx={30} fill="#3a4258" stroke={PAL.paper} strokeWidth={3} />
      {/* eyes in the mirror */}
      {[880, 1040].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy={262} rx={44} ry={22} fill={PAL.paper} />
          <circle cx={x} cy={264} r={11} fill={INK} />
          <rect x={x - 46} y={238} width={92} height={24 * lid + 2} fill="#d9b48f" stroke={INK} strokeWidth={2} />
        </g>
      ))}
      <circle cx={1380} cy={180} r={10} fill={PAL.coral} opacity={0.5 + 0.5 * Math.sin(now * 6)} />
      <Txt x={1360} y={186} t="REC" size={22} color={PAL.paper} anchor="end" />
    </g>
  );
};

// ================================================================ B · the lapse test + brain energy
const Tester: React.FC<{ readonly now: number }> = ({ now }) => {
  const ph = (now * 0.7) % 1;
  const dot = ph > 0.55 && ph < 0.8;
  const press = ph > 0.66 && ph < 0.8;
  const restedN = now > T.rested ? 1 : 0;
  const tired = Math.floor(clamp01((now - T.pile) / 2.5) * 14);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#e3f0ee" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#c4d3d0" stroke="none" />
      <g {...O}>
        <rect x={360} y={250} width={560} height={600} rx={60} fill="#9aa8b8" strokeWidth={4} />
        <rect x={420} y={310} width={440} height={260} rx={20} fill="#1f2b3a" />
        {dot && <circle cx={640} cy={440} r={40} fill={PAL.orange} />}
        <circle cx={640} cy={720} r={70} fill={press ? "#c9634c" : PAL.coral} strokeWidth={4} />
      </g>
      <Txt x={640} y={410} t={dot ? "" : "WAIT…"} size={36} color={PAL.skyLight} />
      {/* thumb */}
      <g transform={`translate(${press ? 700 : 730} ${press ? 690 : 650}) rotate(-35)`} {...O}>
        <rect x={-30} y={-26} width={150} height={56} rx={28} fill={PAL.paper} />
        <rect x={-24} y={-18} width={34} height={36} rx={10} fill="#f4dcd6" />
      </g>
      {/* tallies */}
      <g transform="translate(1000 250)">
        <rect x={0} y={0} width={620} height={200} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={30} y={60} t="RESTED" size={30} color={PAL.blue} anchor="start" />
        {restedN > 0 && <path d="M 300 30 L 300 80" stroke={INK} strokeWidth={6} />}
        <Txt x={30} y={160} t="NO SLEEP" size={30} color={PAL.orange} anchor="start" />
        {Array.from({ length: tired }, (_, i) => {
          const x = 260 + i * 22 + Math.floor(i / 5) * 18;
          return i % 5 === 4 ? <path key={i} d={`M ${x - 100} 160 L ${x} 120`} stroke={INK} strokeWidth={5} /> : <path key={i} d={`M ${x} 120 L ${x} 175`} stroke={INK} strokeWidth={5} />;
        })}
      </g>
      <HostLive now={now} x={1650} y={880} scale={0.66} facing={-1} mood={now > T.pile ? "worried" : "thinking"} />
    </g>
  );
};
const EnergyHeads: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" stroke="none" />
    {[0, 1, 2].map((i) => {
      const p = popAt(now, T.longer + i * 0.9);
      const warm = 1 - i * 0.38;
      const x = 380 + i * 560;
      return (
        <g key={i} opacity={Math.min(1, p * 1.4)} transform={`translate(${x} 520) scale(${Math.min(1.05, p)})`}>
          <path d="M -170 60 Q -190 -150 0 -170 Q 180 -170 190 -30 Q 200 40 160 60 L 150 140 L 40 150 L 30 200 L -120 200 Z" fill="#3a4258" stroke={PAL.paper} strokeWidth={3} />
          <ellipse cx={90} cy={-60} rx={80} ry={60} fill={warm > 0.6 ? PAL.orange : warm > 0.3 ? PAL.mustard : PAL.blue} opacity={0.85} />
          <ellipse cx={-20} cy={-20} rx={60} ry={50} fill={warm > 0.6 ? PAL.orange : warm > 0.3 ? PAL.mustard : PAL.blue} opacity={0.7} />
          <ellipse cx={-110} cy={20} rx={50} ry={40} fill={PAL.mustard} opacity={0.6} />
          <Txt x={0} y={280} t={["24 H", "48 H", "72 H"][i]} size={40} color={PAL.paper} />
        </g>
      );
    })}
    <Txt x={960} y={140} t="BRAIN ENERGY USE · FRONT + CENTRE DROP FURTHEST" size={32} color={PAL.paper} />
    <HostLive now={now} x={1780} y={1060} scale={0.5} facing={-1} mood="worried" rim />
  </g>
);

// ================================================================ C · skit 3: split counter | breaker panel
const ShopHalf: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={[[B.skit, 1.25, 2520, 520]]} worldW={APT_W}>
    <Apartment time="day" glass={false} alarmText="8:00">
      <Sign x={APT.counter} y={200} t="SANDWICHES" c="#f9d2a8" size={34} />
      <g transform={`rotate(${now > T.leftLeg ? -8 : 0} 2520 ${FEET})`}>
        <Ethan x={2520} y={FEET} scale={1.5} facing={-1} tired={1} expression={now > T.eyes ? "worried" : "neutral"} leftArm={14} rightArm={now > T.leftLeg ? 60 : 14} />
      </g>
    </Apartment>
  </SafeShot>
);
const PanelHalf: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={[[B.skit, 1.3, HEAD.panel, 470]]} worldW={HEAD_W}>
    <HeadRoom tank={0.9} lamps={0.25} cable={0.2} tap={1} breakers={[now < T.talking + 0.4, true, now < T.leftLeg + 0.3, true]}>
      <Brain x={HEAD.panel - 120} y={FEET} scale={0.8} mood="happy" leftArm={30} rightArm={now > T.talking ? 130 : 40} />
      <BrainGear x={HEAD.panel - 120} y={FEET} scale={0.8} kit="headset" />
    </HeadRoom>
  </SafeShot>
);
const Skit3: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = useSid();
  return (
    <g>
      <defs>
        <clipPath id={`l${id}`}>
          <rect x={0} y={0} width={958} height={1080} />
        </clipPath>
        <clipPath id={`r${id}`}>
          <rect x={962} y={0} width={958} height={1080} />
        </clipPath>
      </defs>
      <g clipPath={`url(#l${id})`}>
        <g transform="translate(-480 0)">
          <ShopHalf now={now} />
        </g>
      </g>
      <g clipPath={`url(#r${id})`}>
        <g transform="translate(480 0)">
          <PanelHalf now={now} />
        </g>
      </g>
      <rect x={956} y={0} width={8} height={1080} fill={INK} />
    </g>
  );
};

// ================================================================ D · living room, Thursday 7 AM
const LV_KEYS: readonly CamKey[] = [
  [B.living, 1.1, 4150, 490],
  [B.dive - 1.2, 1.1, 4150, 490],
];
const ETHAN_L = { x: 4250, y: FEET, scale: 1.5 };
const Living: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={LV_KEYS} worldW={APT_W}>
    <Apartment time="dawn" clockH={7} clockM={0} alarmText="7:00">
      <Ethan x={ETHAN_L.x} y={FEET} scale={1.5} facing={-1} tired={1} expression={now > T.snapping && now < T.reads ? "angry" : "worried"} leftArm={14} rightArm={14} />
      <HostLive now={now} x={4780} y={FEET} scale={0.66} facing={-1} mood="worried" />
    </Apartment>
  </SafeShot>
);
const Door: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const open = smooth(ramp(now, T.stranger, T.stranger + 1.2));
  return (
    <g opacity={p}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.6} stroke="none" />
      <g {...O}>
        <rect x={760} y={230} width={400} height={640} fill="#3a2a20" strokeWidth={4} />
        <path d={`M 780 250 L 1140 250 L 1140 850 L 780 850 Z`} fill="#fff3b0" opacity={open} stroke="none" />
        <path d={`M 780 250 L ${1140 - 300 * open} ${250 + 30 * open} L ${1140 - 300 * open} ${850 - 30 * open} L 780 850 Z`} fill={PAL.wood} strokeWidth={3} />
      </g>
      <Sign x={960} y={190} t="CLEAN-UP CREW" c="#bfe0f5" size={34} />
    </g>
  );
};
const Vignettes: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const cards = [
    { t: T.snapping, title: "SNAPS", draw: <g {...O}><rect x={-40} y={-40} width={80} height={60} rx={10} fill={PAL.navy} /><path d="M -60 -50 L -44 -36 M 60 -50 L 44 -36 M 0 -70 L 0 -54" strokeWidth={4} /></g> },
    { t: T.bumps, title: "BUMPS", draw: <g {...O}><rect x={-50} y={-70} width={30} height={120} fill={PAL.wood} /><path d="M 0 -30 L 14 -10 L 36 -16 L 22 4 L 34 24 L 10 16 L 0 36 L -6 14" fill={PAL.mustard} /></g> },
    { t: T.reads, title: "SAME LINE ×4", draw: <g {...O}><rect x={-60} y={-60} width={120} height={100} rx={8} fill={PAL.paper} />{[0, 1, 2, 3].map((r) => <rect key={r} x={-48} y={-48 + r * 22} width={96} height={10} rx={4} fill={r === 1 ? PAL.mustard : "#c9ced6"} stroke="none" />)}</g> },
  ];
  return (
    <g opacity={p}>
      {cards.map((c, i) => {
        const q = popAt(now, c.t);
        if (q <= 0.01) return null;
        const x = 470 + i * 490;
        return (
          <g key={c.title} transform={`translate(${x} 260) scale(${Math.min(1.06, q)})`}>
            <rect x={-190} y={-130} width={380} height={260} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
            <g transform="translate(0 -10)">{c.draw}</g>
            <Txt x={0} y={100} t={c.title} size={32} color={PAL.coral} />
          </g>
        );
      })}
    </g>
  );
};
const Clipboard: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) =>
  p > 0.01 ? (
    <g opacity={p} transform={`translate(560 360) scale(${Math.min(1.05, p)}) rotate(-2)`}>
      <rect x={-210} y={-230} width={420} height={480} rx={18} fill={PAL.wood} {...O} strokeWidth={3} />
      <rect x={-180} y={-190} width={360} height={410} fill={PAL.paper} {...O} />
      <rect x={-60} y={-250} width={120} height={50} rx={10} fill="#9aa3ad" {...O} />
      {["MOODY", "CLUMSY", "CAN'T FOCUS"].map((w, i) => {
        const on = now > [T.moody, T.clumsy, T.struggling][i];
        return (
          <g key={w}>
            <rect x={-150} y={-140 + i * 90} width={40} height={40} rx={6} fill={PAL.paper} {...O} />
            {on && <path d={`M -144 ${-120 + i * 90} L -132 ${-106 + i * 90} L -112 ${-136 + i * 90}`} stroke={PAL.blue} strokeWidth={6} fill="none" />}
            <Txt x={-90} y={-108 + i * 90} t={w} size={32} color={PAL.navy} anchor="start" />
          </g>
        );
      })}
      <Txt x={0} y={190} t="same as Ross, 1965 (Chapter 6)" size={24} color="#6b7280" font="'Patrick Hand', cursive" />
    </g>
  ) : null;

// ================================================================ E · brain city: the clean-up crew
const CT_KEYS: readonly CamKey[] = [
  [B.dive, 1, 1200, 540],
  [T.cleaning - 0.3, 1, 1200, 540],
  [T.cleaning + 0.6, 1.25, 1500, 560],
  [T.bellesi - 0.3, 1.25, 1500, 560],
  [T.bellesi + 0.6, 1, 1500, 540],
];
const City: React.FC<{ readonly now: number }> = ({ now }) => {
  const patrol = Math.sin(now * 0.8) * 60;
  const munch = now > T.quote - 0.3 ? 0.5 + 0.5 * Math.sin(now * 10) : 0;
  const alert = smooth(ramp(now, T.switched, T.switched + 0.8));
  const snip = ramp(now, T.trimming + 0.2, T.trimming + 1.4);
  return (
    <SafeShot now={now} keys={CT_KEYS} worldW={CITY_W}>
      <CellCity>
        {/* the bin */}
        <g {...O}>
          <path d={`M 1660 ${CITY.street} L 1640 ${CITY.street - 120} L 1760 ${CITY.street - 120} L 1740 ${CITY.street} Z`} fill="#9aa3ad" />
          <path d={`M 1630 ${CITY.street - 120} L 1770 ${CITY.street - 120}`} strokeWidth={6} />
        </g>
        {snip > 0 && snip < 1 && <path d={`M ${1560 + 140 * snip} ${CITY.street - 260 + 140 * snip * snip} l 30 -10`} stroke={INK} strokeWidth={6} />}
        <Astrocyte x={1500} y={CITY.street} s={1} munch={munch} />
        <Astrocyte x={2250 + patrol * 0.3} y={CITY.street} s={0.85} broom />
        <Microglia x={700 + patrol + (alert * (1150 - 700))} y={CITY.street} s={1} alert={alert} />
        <Microglia x={2700 - patrol - alert * 500} y={CITY.street} s={0.9} alert={alert} />
        <Microglia x={3000 - alert * 600} y={CITY.street} s={0.8} alert={alert} />
        <HostLive now={now} x={400} y={CITY.street} scale={0.66} facing={1} mood={alert > 0.5 ? "worried" : "happy"} />
      </CellCity>
    </SafeShot>
  );
};
const BellesiBars: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const a = smooth(ramp(now, T.six, T.six + 0.8));
  const b = smooth(ramp(now, T.thirteen, T.thirteen + 1));
  const H = 380 / 0.15;
  return (
    <g opacity={p}>
      <rect x={1080} y={150} width={720} height={620} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={1440} y={210} t="CONNECTIONS BEING EATEN" size={30} color={PAL.navy} />
      <path d="M 1140 690 L 1740 690" stroke={INK} strokeWidth={4} />
      <rect x={1200} y={690 - H * 0.057 * a} width={160} height={H * 0.057 * a} fill={PAL.blue} {...O} />
      <rect x={1520} y={690 - H * 0.135 * b} width={160} height={H * 0.135 * b} fill={PAL.orange} {...O} />
      {a > 0.5 && <Txt x={1280} y={690 - H * 0.057 - 16} t="≈ 6 %" size={36} color={PAL.blue} />}
      {b > 0.5 && <Txt x={1600} y={690 - H * 0.135 - 16} t="≈ 13.5 %" size={36} color={PAL.orange} />}
      <Txt x={1280} y={735} t="SLEPT" size={26} color={PAL.navy} />
      <Txt x={1600} y={735} t="≈ 5 DAYS SHORT" size={26} color={PAL.navy} />
    </g>
  );
};
const Microscope: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  return (
    <g opacity={p}>
      <rect x={560} y={150} width={800} height={500} rx={22} fill="#1d2433" {...O} strokeWidth={3} />
      {Array.from({ length: 48 }, (_, i) => {
        const x = 640 + (i % 12) * 58;
        const y = 220 + Math.floor(i / 12) * 100;
        const hot = [5, 17, 30, 41].includes(i) && Math.sin(now * 3 + i) > 0;
        return <circle key={i} cx={x} cy={y} r={14} fill={hot ? PAL.orange : "#9fd3ef"} />;
      })}
      <Txt x={960} y={620} t="ELECTRON MICROSCOPE · CONNECTION BY CONNECTION" size={26} color={PAL.paper} />
    </g>
  );
};

// ================================================================ scenes
const HighwayScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.aaa - 0.1, T.fiveFatal - 0.3, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Highway now={now} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="AAA FOUNDATION FOR TRAFFIC SAFETY · 2014 · TEFFT" title="DROWSY DRIVING" w={1100} />
          </g>
        )}
        <RoadSigns now={now} p={win(now, T.fiveFatal - 0.2, T.dashcam - 0.2, 0.3, 0.3)} />
        <Chip x={960} y={520} t="≈ 21 % OF FATAL CRASHES" p={popAt(now, T.fiveFatal + 0.6) * (1 - smooth(ramp(now, T.dashcam - 0.3, T.dashcam)))} size={36} color={PAL.paper} fill={PAL.orange} />
        <Dashcam now={now} p={win(now, T.dashcam, B.pvt - 0.3, 0.3, 0.3)} />
        <Chip x={960} y={740} t="DASHCAM STUDY · 2018 · ≈ 9.5 % OF CRASHES" p={popAt(now, T.oneInTen) * (1 - smooth(ramp(now, B.pvt - 0.3, B.pvt)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={830} t="≈ 8× WHAT REPORTS COUNTED" p={popAt(now, T.eight) * (1 - smooth(ramp(now, B.pvt - 0.3, B.pvt)))} size={30} />
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

const PvtScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.pvt} from={<Highway now={now} />} to={<Slide now={now} at={B.scans} from={<Tester now={now} />} to={<EnergyHeads now={now} />} />} />
        <Chip x={1330} y={170} t="THE LAPSE TEST" p={popAt(now, T.labs + 0.2) * (1 - smooth(ramp(now, B.scans - 0.3, B.scans)))} size={36} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1260} y={580} t="SLOWER THAN 0.5 s = A LAPSE" p={popAt(now, T.half) * (1 - smooth(ramp(now, B.scans - 0.3, B.scans)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={970} t="THOMAS ET AL. · 2000 · 2003" p={popAt(now, T.longer) * (1 - smooth(ramp(now, B.skit - 0.3, B.skit)))} size={26} />
        <HoursChip p={1} h={48} />
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<EnergyHeads now={now} />} to={<Skit3 now={now} />} />
        <Chip x={480} y={150} t="TURKEY? TURTLE?" p={popAt(now, T.sandwich) * (1 - smooth(ramp(now, T.talking - 0.2, T.talking + 0.1)))} size={32} />
        <HoursChip p={1} h={60} />
      </Svg>
    </AbsoluteFill>
  );
};

const LivingScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = circleOnScreen(LV_KEYS, now, headOf(ETHAN_L), APT_W);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide
          now={now}
          at={B.living}
          from={<Skit3 now={now} />}
          to={<HeadDive now={now} start={B.dive} dur={1.0} head={head} outside={<Living now={now} />} inside={<City now={now} />} />}
        />
        <EraBadge text="HOUR 72–120 · THE CLEAN-UP CREW" pop={smooth(ramp(now, T.thursday + 0.3, T.thursday + 0.8)) * (1 - smooth(ramp(now, T.horror + 0.6, T.horror + 1)))} />
        <Chip x={560} y={170} t="THURSDAY · 7 AM" p={popAt(now, T.thursday + 1.2) * (1 - smooth(ramp(now, T.stranger - 0.3, T.stranger)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <Door now={now} p={win(now, T.stranger - 0.1, T.check - 0.1, 0.3, 0.3)} />
        <Vignettes now={now} p={win(now, T.snapping - 0.2, T.doctors - 0.2, 0.3, 0.3)} />
        <Clipboard now={now} p={win(now, T.doctors, B.dive - 0.3, 0.3, 0.3)} />
        <HoursChip p={1} h={72} />
      </Svg>
    </AbsoluteFill>
  );
};

const CityScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.bellesi - 0.1, T.electron - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <City now={now} />
        <Chip x={1500} y={300} t="ASTROCYTES" p={popAt(now, T.astro + 0.3) * (1 - smooth(ramp(now, T.cleaning - 0.3, T.cleaning)))} size={34} color={PAL.paper} fill={PAL.plum} />
        <Chip x={700} y={420} t="MICROGLIA · IMMUNE CELLS" p={popAt(now, T.micro + 0.3) * (1 - smooth(ramp(now, T.cleaning - 0.3, T.cleaning)))} size={30} color={PAL.paper} fill={PAL.sage} />
        <Chip x={960} y={150} t="TRIM · CLEAR WASTE" p={popAt(now, T.trimming) * (1 - smooth(ramp(now, T.bellesi - 0.3, T.bellesi)))} size={34} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="J NEUROSCIENCE · 2017 · BELLESI, CIRELLI, TONONI ET AL." title="THE CLEAN-UP CREW, WITHOUT SLEEP" w={1180} />
          </g>
        )}
        <Chip x={300} y={170} t="MICE · NOT PEOPLE" p={popAt(now, T.bellesi + 0.6)} size={28} color={PAL.paper} fill={PAL.coral} />
        <Microscope now={now} p={win(now, T.electron - 0.1, T.six - 0.2, 0.3, 0.3)} />
        <BellesiBars now={now} p={win(now, T.six - 0.1, T.quote - 0.3, 0.3, 0.3)} />
        <Chip x={1440} y={830} t="MORE THAN DOUBLE" p={popAt(now, T.double) * (1 - smooth(ramp(now, T.quote - 0.3, T.quote)))} size={34} color={PAL.paper} fill={PAL.orange} />
        <HandCaption now={now} text="“literally eaten by astrocytes”" start={T.quote} end={T.quoteEnd - 1.2} hide={T.switched - 0.2} x={960} y={200} size={56} light={false} />
        <Txt x={960} y={262} t={now > T.quote + 0.5 && now < T.switched - 0.2 ? "— Michele Bellesi" : ""} size={30} color={PAL.navy} font="'Patrick Hand', cursive" />
        <Chip x={960} y={180} t="MICROGLIA SWITCHED ON" p={popAt(now, T.switched + 0.4)} size={34} color={PAL.paper} fill={PAL.orange} />
        <HoursChip p={1} h={72} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH4_SCENES: SceneDef[] = [
  { from: A0, to: B.pvt, C: HighwayScene },
  { from: B.pvt, to: B.skit, C: PvtScene },
  { from: B.skit, to: B.living, C: SkitScene },
  { from: B.living, to: B.dive + 1.0, C: LivingScene },
  { from: B.dive + 1.0, to: PART6_END, C: CityScene },
];
export const CITY_KEYS_END = CT_KEYS;

export const CH4_SFX: SfxCue[] = [
  { at: T.aaa - 0.1, name: "camera-shutter" },
  { at: T.fiveFatal + 0.6, name: "pop" },
  { at: T.dashcam, name: "swipe" },
  { at: T.oneInTen, name: "pop-small" },
  { at: T.eight, name: "pop-small" },
  { at: B.pvt, name: "swipe" },
  { at: T.half, name: "click" },
  { at: T.pile, name: "marker" },
  { at: B.scans, name: "whoosh-soft" },
  { at: T.longer, name: "pop-small" },
  { at: B.skit, name: "swipe" },
  { at: T.talking, name: "click" },
  { at: T.leftLeg, name: "click" },
  { at: T.leaning, name: "pop-small" },
  { at: B.living, name: "swipe" },
  { at: T.thursday + 1.2, name: "clock-tick" },
  { at: T.stranger, name: "creak", gain: 0.5 },
  { at: T.snapping, name: "pop" },
  { at: T.bumps, name: "pop-small" },
  { at: T.reads, name: "pop" },
  { at: T.moody, name: "marker" },
  { at: B.dive, name: "whoosh" },
  { at: T.astro + 0.3, name: "pop-small" },
  { at: T.micro + 0.3, name: "pop-small" },
  { at: T.trimming + 1.2, name: "click" },
  { at: T.bellesi - 0.1, name: "camera-shutter" },
  { at: T.electron, name: "whoosh-soft" },
  { at: T.six, name: "pop" },
  { at: T.thirteen, name: "pop" },
  { at: T.quote, name: "marker" },
  { at: T.switched + 0.4, name: "neuron-zap", gain: 0.2 },
];
