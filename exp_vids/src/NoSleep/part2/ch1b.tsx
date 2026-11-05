// Story 10 · Part 2: end of Ch 1 + skit 1 + the start of Ch 2, from "Then, around sunrise" (CH1_END) to "…before you've had
// time to think." (PART2_END, in the pause; Part 3 picks up in the same head-room shot). Script: script-beats.md.
//  G  OFFICE, sunrise: Ethan at his desk, the window warms; SECOND WIND sparkles → Trump's whiteboard: SLEEP PRESSURE line
//     climbs, BODY CLOCK wave; inset "≈ 20,000 cells above the optic-nerve crossing"; MORNING PUSH; the HIDDEN band.
//  H  OFFICE, memory: a coworker's bubble dissolves before it reaches Ethan → Matthew Walker's real photo (CC BY-SA 4.0,
//     credited) → Nature Neuroscience 2007 card → cards fly into a HIPPOCAMPUS filing cabinet, one in five bounces off,
//     ≈ 19 % LESS REMEMBERED, the lamp dims, the drawer jams.
//  I  OFFICE, appetite: Ethan at the vending machine; Annals 2004 card (12 men, 4 h × 2 nights); leptin/ghrelin seesaw
//     (−18 % / +28 %); Brain fishes out candy; TUESDAY 3:30 PM, NEXT: HOUR 36.
//  J  SKIT 1 at the whiteboard (voiced, no mouths): mug upside down, Brain in the cone hat sees two steering wheels, 0.10 %,
//     NO DRIVING.
//  K  HEAD ROOM, brake area: the cable from the front-brain desk to the alarm frays (Hour 36).
//  L  LAB SCANNER, 2007: Yoo + Walker (name tags), Current Biology card, two rows (SLEPT / ≈ 35 H AWAKE), 100 pictures strip
//     → through the scanner bore into the head room's AMYGDALA smoke alarm, which blinks at a passing shadow.
// Facts: review.md (Yoo et al. 2007 Nat Neurosci 10:385 ≈ 19 %; Spiegel 2004 Ann Intern Med; Yoo et al. 2007 Curr Biol;
// SCN ≈ 20,000 cells for the pair).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { CH1_END } from "../part1/ch1";
import { Chip, NameTagPop, Svg, win } from "../lib/bits";
import { Brain, BrainGear, DrGrey, Ethan, PAL, Person, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O, Sign } from "../lib/places";
import { HEAD_W, HeadRoom, LAB, LAB_W, Lab, OFFICE, OFFICE_W, Office } from "../lib/sets";
import { HeadDive, PortalZoom } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, headOf, useSid, walk } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const qx = (a: number, c: number, b: number, k: number) => (1 - k) * (1 - k) * a + 2 * (1 - k) * k * c + k * k * b;

const A0 = CH1_END;
const T = {
  sunrise: at("Then, around sunrise", A0),
  awake: at("suddenly feels more awake", A0),
  second: at("A second wind", A0),
  secondEnd: endOf("A second wind", A0),
  two: at("two systems control", A0),
  pressure: at("One is sleep pressure", A0),
  clock: at("The other is your body clock", A0),
  pair: at("A pair of tiny clusters", A0),
  optic: endOf("optic nerves cross", A0),
  checks: at("doesn't check whether", A0),
  pushes: at("it pushes you awake", A0),
  covers: at("morning boost covers", A0),
  remove: at("doesn't remove any", A0),
  memory: at("some of the damage is already", A0),
  walker: at("a team led by Matthew Walker", A0),
  pictures: at("learn new pictures", A0),
  nineteen: at("nineteen percent less", A0),
  hippo: at("their hippocampus", A0),
  quieter: at("noticeably quieter", A0),
  files: at("Sleep is when the brain files", A0),
  full: at("inbox stays full", A0),
  appetite: at("His appetite is changing", A0),
  study2004: at("In a 2004 study", A0),
  fullHormone: at("hormone that says you're full", A0),
  hungry: at("one that says you're hungry", A0),
  sweet: at("craved sweet", A0),
  afternoon: at("By the afternoon of day two", A0),
  line: at("most important line", A0),
  skit: 270.42,
  sharp: at("I feel sharp", A0),
  wheels: at("two steering wheels", A0),
  drunk: at("Are we drunk", A0),
  pointOne: at("we're at point one", A0),
  drive: at("nobody let us drive", A0),
  skitEnd: endOf("nobody let us drive", A0),
  hour36: at("Because at Hour thirty-six", A0),
  grip: at("losing its grip", A0),
  y2007: at("In 2007, Seung-Schik Yoo", A0),
  yoo: at("Seung-Schik Yoo", A0),
  mwalker: at("and Matthew Walker put", A0),
  scanner: at("inside a brain scanner", A0),
  twentysix: at("Twenty-six young adults", A0),
  half: at("Half slept normally", A0),
  other: at("The other half stayed awake", A0),
  thirtyfive: at("About thirty-five hours", A0),
  hundred: at("same hundred pictures", A0),
  upsetting: at("deeply upsetting", A0),
  oneArea: at("watched one small area", A0),
  amygdala: at("The amygdala", A0),
  smoke: at("brain's smoke alarm", A0),
  sounds: at("sounds the alarm", A0),
  think: endOf("had time to think", A0),
};
export const PART2_END = (T.think + at("Normally, the front of your brain", A0)) / 2;

const B = {
  office: A0,
  skit: T.skit - 0.25,
  head: T.hour36 - 0.2,
  lab: T.y2007 - 0.3,
  bore: T.oneArea + 0.1,
};
const DIVE = 1.0;

// ================================================================ G–J · the office (one wide set, one camera)
const ETHAN_SEAT = 1190;
const COWORKER = 2660;
const CABINET = { x: 160, top: FEET - 400 };
const VEND_SPOT = 2960;
const SKIT = { ethan: 760, brain: 1110, host: 400 };
const OFF_KEYS: readonly CamKey[] = [
  [B.office, 1.2, 1700, 520],
  [T.two - 0.2, 1.2, 1700, 520],
  [T.two + 0.7, 1.3, 760, 520],
  [T.memory - 0.2, 1.3, 760, 520],
  [T.memory + 0.8, 1.1, 1900, 520],
  [T.nineteen - 1.4, 1.1, 1900, 520],
  [T.nineteen - 0.6, 1.25, 770, 520],
  [T.appetite - 0.1, 1.25, 770, 520],
  [T.appetite + 1.2, 1.2, 3000, 520],
  [B.skit - 0.05, 1.2, 3000, 520],
  [B.skit + 0.45, 1.15, 860, 520],
  [B.head + 0.2, 1.15, 860, 520],
];
/** Ethan's place in the office: at his desk → walks to the vending machine → at the whiteboard for the skit. */
const ethanAt = (now: number) => {
  if (now >= B.skit + 0.2) return { x: SKIT.ethan, sitting: false, walking: false };
  if (now < T.appetite) return { x: ETHAN_SEAT, sitting: true, walking: false };
  const w = walk(now, T.appetite, T.appetite + 1.4, ETHAN_SEAT + 60, VEND_SPOT);
  return { x: w.x, sitting: false, walking: now < T.appetite + 1.4 };
};
const Star: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) =>
  s > 0.01 ? <path d={`M ${x} ${y - 22 * s} L ${x + 6 * s} ${y - 6 * s} L ${x + 22 * s} ${y} L ${x + 6 * s} ${y + 6 * s} L ${x} ${y + 22 * s} L ${x - 6 * s} ${y + 6 * s} L ${x - 22 * s} ${y} L ${x - 6 * s} ${y - 6 * s} Z`} fill="#ffe58a" {...O} /> : null;
/** The whiteboard graph (world coords, board 300–900 × 170–550). */
const BoardGraph: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = ramp(now, T.pressure, T.pressure + 1.6);
  const c = ramp(now, T.clock, T.clock + 1.6);
  const x0 = 340;
  const x1 = 870;
  const sY = (x: number) => 500 - ((x - x0) / (x1 - x0)) * 250;
  const cY = (x: number) => 380 - 90 * Math.sin(((x - x0) / (x1 - x0)) * Math.PI * 2 - 0.4);
  const cPts = Array.from({ length: 41 }, (_, i) => {
    const x = x0 + ((x1 - x0) * i) / 40;
    return `${i ? "L" : "M"} ${x} ${cY(x)}`;
  }).join(" ");
  const hidden = smooth(ramp(now, T.covers, T.covers + 0.8)) * (1 - smooth(ramp(now, T.memory, T.memory + 0.4)));
  const bandPts = Array.from({ length: 21 }, (_, i) => {
    const x = 640 + (230 * i) / 20;
    return `${x} ${Math.min(sY(x), cY(x))}`;
  });
  const bandBack = Array.from({ length: 21 }, (_, i) => {
    const x = 870 - (230 * i) / 20;
    return `${x} ${Math.max(sY(x), cY(x))}`;
  });
  const push = popAt(now, T.pushes);
  return (
    <g>
      <path d={`M ${x0} 200 L ${x0} 520 L ${x1 + 10} 520`} fill="none" {...O} strokeWidth={4} />
      {hidden > 0.01 && <polygon points={[...bandPts, ...bandBack].join(" ")} fill={PAL.coral} opacity={0.25 * hidden} stroke="none" />}
      <path d={`M ${x0} ${sY(x0)} L ${x1} ${sY(x1)}`} stroke={PAL.plum} strokeWidth={7} strokeLinecap="round" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - s)} fill="none" />
      <path d={cPts} stroke={PAL.blue} strokeWidth={7} strokeLinecap="round" fill="none" pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - c)} />
      {s > 0.9 && <Txt x={700} y={250} t="SLEEP PRESSURE" size={24} color={PAL.plum} />}
      {c > 0.9 && <Txt x={470} y={262} t="BODY CLOCK" size={24} color={PAL.blue} />}
      <Txt x={605} y={548} t="HOURS AWAKE" size={20} color={INK} />
      {push > 0.01 && (
        <g transform={`translate(560 210) scale(${Math.min(1.08, push)})`}>
          <circle cx={0} cy={0} r={20} fill="#ffd75e" {...O} />
        </g>
      )}
      {hidden > 0.3 && <Txt x={800} y={392} t="HIDDEN" size={22} color={PAL.coral} />}
    </g>
  );
};
const FilingCabinet: React.FC<{ readonly lamp: number; readonly jam: number }> = ({ lamp, jam }) => (
  <g {...O}>
    <rect x={CABINET.x - 100} y={CABINET.top} width={200} height={FEET - CABINET.top} rx={10} fill="#9aa8b8" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect x={CABINET.x - 84} y={CABINET.top + 20 + i * 126} width={168} height={110} rx={8} fill="#c9d3de" />
        <rect x={CABINET.x - 24} y={CABINET.top + 60 + i * 126} width={48} height={12} rx={5} fill="#5c6672" />
      </g>
    ))}
    {jam > 0.01 &&
      [-50, -10, 30].map((dx, i) => (
        <rect key={dx} x={CABINET.x + dx} y={CABINET.top + 4 - 40 * jam - i * 6} width={44} height={60} rx={3} fill={PAL.paper} transform={`rotate(${-12 + i * 12} ${CABINET.x + dx + 22} ${CABINET.top + 30})`} />
      ))}
    <path d={`M ${CABINET.x} ${CABINET.top} L ${CABINET.x} ${CABINET.top - 40}`} />
    <circle cx={CABINET.x} cy={CABINET.top - 52} r={34} fill="#fff3b0" opacity={0.6 * lamp} stroke="none" />
    <circle cx={CABINET.x} cy={CABINET.top - 52} r={16} fill={lamp > 0.5 ? "#ffe58a" : "#bdb7a6"} />
  </g>
);
const Candy: React.FC = () => (
  <g {...O}>
    <rect x={-30} y={-14} width={60} height={22} rx={6} fill={PAL.coral} />
    <rect x={-22} y={-10} width={44} height={14} rx={4} fill="#6b3e22" />
  </g>
);
const Mug: React.FC<{ readonly flipped: boolean }> = ({ flipped }) => (
  <g {...O} transform={flipped ? "rotate(180 0 -20)" : undefined}>
    <path d="M -16 -40 L 16 -40 L 13 -2 L -13 -2 Z" fill={PAL.teal} />
    <path d="M 16 -32 Q 28 -26 14 -12" fill="none" strokeWidth={3} />
  </g>
);
const OfficeView: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = useSid();
  const e = ethanAt(now);
  const warm = 1 - smooth(ramp(now, T.awake + 1, T.two));
  const sunY = 480 - 255 * smooth(ramp(now, T.sunrise, T.awake + 1));
  const up = smooth(ramp(now, T.awake, T.awake + 0.6));
  const sparkle = (k: number) => win(now, T.second + k * 0.15, T.two - 0.2, 0.25, 0.4);
  const bubble = ramp(now, T.memory + 0.6, T.memory + 2.4);
  const cards = [0, 1, 2, 3, 4].map((i) => ({ t: T.pictures + 0.2 + i * 0.5, bounce: i === 3 }));
  const lamp = 1 - smooth(ramp(now, T.quieter, T.quieter + 0.5));
  const jam = smooth(ramp(now, T.full, T.full + 0.5));
  const skit = now >= B.skit;
  const ethan = (
    <Ethan
      x={e.x}
      y={FEET}
      scale={1.5}
      sitting={e.sitting}
      walkPhase={e.walking ? now * 7 : undefined}
      tired={skit ? 0.7 : 0.5 - 0.3 * up * (1 - smooth(ramp(now, T.afternoon, T.afternoon + 1)))}
      expression={skit ? (now > T.drunk ? "shock" : "smug") : now > T.afternoon ? "worried" : now > T.appetite ? "neutral" : up > 0.5 ? "happy" : "neutral"}
      leftArm={e.sitting ? 10 + 120 * up * win(now, T.awake, T.second + 1.2, 0.3, 0.4) : 14}
      rightArm={skit ? 70 : e.sitting ? 70 : now > T.sweet + 0.8 ? 60 : 14}
      rightItem={skit ? <Mug flipped /> : now > T.sweet + 0.8 && !e.walking ? <Candy /> : undefined}
    />
  );
  return (
    <SafeShot now={now} keys={OFF_KEYS} worldW={OFFICE_W}>
      <Office>
        {/* sunrise in the window */}
        <defs>
          <clipPath id={`ow${id}`}>
            <rect x={OFFICE.win - 260} y={150} width={520} height={300} />
          </clipPath>
        </defs>
        {warm > 0.01 && (
          <g clipPath={`url(#ow${id})`}>
            <rect x={OFFICE.win - 260} y={150} width={520} height={300} fill="#ffcf8f" opacity={warm} stroke="none" />
            {sunY > 228 && <circle cx={OFFICE.win - 104} cy={225} r={33} fill="#ffcf8f" stroke="none" />}
            <circle cx={OFFICE.win - 104} cy={sunY} r={30} fill="#ffd75e" {...O} />
          </g>
        )}
        <BoardGraph now={now} />
        <FilingCabinet lamp={lamp} jam={jam} />
        <g opacity={smooth(ramp(now, T.pictures - 0.4, T.pictures))}>
          <Sign x={CABINET.x} y={CABINET.top - 110} t="HIPPOCAMPUS" size={24} />
        </g>
        {/* coworker at the next desk */}
        <Chair x={COWORKER} facing={-1} />
        <Person n={4} x={COWORKER} y={FEET} scale={1.4} sitting facing={-1} expression="happy" leftArm={14} rightArm={14} />
        <Chair x={ETHAN_SEAT} facing={1} />
        {ethan}
        {[0, 1, 2, 3].map((k) => {
          const a = (k / 4) * Math.PI * 2 + 0.6;
          return <Star key={k} x={ETHAN_SEAT + 150 * Math.cos(a)} y={560 + 120 * Math.sin(a)} s={sparkle(k)} />;
        })}
        {/* the coworker's message dissolves on its way */}
        {bubble > 0 && bubble < 1 && (
          <g opacity={1 - smooth(ramp(bubble, 0.55, 1))}>
            {bubble < 0.5 ? (
              <g>
                <rect x={COWORKER - 470} y={200} width={380} height={80} rx={18} fill={PAL.paper} {...O} />
                <path d={`M ${COWORKER - 120} 280 L ${COWORKER - 60} 330 L ${COWORKER - 160} 280 Z`} fill={PAL.paper} {...O} />
                <Txt x={COWORKER - 280} y={252} t="SEND THE FILE BY 3" size={30} />
              </g>
            ) : (
              [0, 1, 2, 3, 4, 5, 6, 7].map((i) => <circle key={i} cx={COWORKER - 470 + i * 50 - (bubble - 0.5) * 500} cy={240 + 20 * Math.sin(i + now * 6)} r={9} fill={INK} />)
            )}
          </g>
        )}
        {/* picture cards fly into the cabinet; one in five bounces off */}
        {cards.map(({ t, bounce }) => {
          const u = ramp(now, t, t + 0.7);
          if (u <= 0) return null;
          if (!bounce && u >= 1) return null;
          const x = qx(1100, 600, CABINET.x, Math.min(1, u));
          const y = qx(150, 60, CABINET.top + 60, Math.min(1, u));
          const b = ramp(now, t + 0.7, t + 1.5);
          if (bounce && b >= 1) return null;
          return (
            <g key={t} transform={`translate(${x + 220 * b} ${y - 120 * Math.sin(Math.PI * b) + 300 * b * b}) rotate(${-10 + 300 * b})`} opacity={1 - b}>
              <rect x={-34} y={-26} width={68} height={52} rx={6} fill={PAL.paper} {...O} />
              <circle cx={-10} cy={-6} r={8} fill={PAL.mustard} stroke="none" />
              <path d="M -26 18 L -6 -2 L 8 10 L 26 -10 L 26 18 Z" fill={PAL.sage} stroke="none" />
            </g>
          );
        })}
        {/* Brain: fishes candy at the machine, then the skit in the cone hat */}
        {skit && (
          <g>
            <Brain x={SKIT.brain} y={FEET} scale={0.75} mood={now > T.pointOne ? "worried" : "happy"} leftArm={30} rightArm={40} />
            <BrainGear x={SKIT.brain} y={FEET} scale={0.75} kit="cone" />
          </g>
        )}
        {/* skit gags */}
        {skit && now > T.wheels && (
          <g opacity={win(now, T.wheels, T.pointOne, 0.2, 0.3)}>
            {[0, 1].map((k) => (
              <g key={k} transform={`translate(${SKIT.brain + (k ? 34 : -34) + Math.sin(now * 5) * 6 * (k ? 1 : -1)} 330)`} opacity={k ? 0.55 : 0.85}>
                <circle cx={0} cy={0} r={56} fill="none" stroke={INK} strokeWidth={12} />
                <path d="M -50 0 L 50 0 M 0 0 L 0 50" stroke={INK} strokeWidth={10} />
              </g>
            ))}
          </g>
        )}
        <HostLive
          now={now}
          x={skit ? SKIT.host : now > T.appetite ? 3620 : now > T.memory || now < T.two ? 1960 : 990}
          y={FEET}
          scale={0.66}
          facing={skit ? 1 : now > T.appetite ? -1 : -1}
          mood={skit ? "wink" : now > T.afternoon ? "worried" : "happy"}
          pointer={!skit && now > T.pressure && now < T.memory ? "point" : "up"}
        />
      </Office>
    </SafeShot>
  );
};

/** Inset: the body clock (two dots just above the optic-nerve crossing). Screen space. */
const ClockInset: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p * 1.4)}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.35} stroke="none" />
      <g transform={`translate(960 520) scale(${Math.min(1.05, p)}) translate(-960 -520)`}>
        <rect x={600} y={250} width={720} height={540} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={960} y={312} t="YOUR BODY CLOCK" size={38} color={PAL.navy} />
        {/* eyes + optic nerves crossing (seen from below) */}
        <g {...O}>
          <circle cx={800} cy={420} r={40} fill="#eef6fa" />
          <circle cx={1120} cy={420} r={40} fill="#eef6fa" />
          <circle cx={812} cy={428} r={14} fill={PAL.navy} />
          <circle cx={1108} cy={428} r={14} fill={PAL.navy} />
        </g>
        <path d="M 820 455 Q 900 560 960 600 Q 1020 640 1060 720" fill="none" stroke="#f0b48a" strokeWidth={22} strokeLinecap="round" />
        <path d="M 1100 455 Q 1020 560 960 600 Q 900 640 860 720" fill="none" stroke="#f0b48a" strokeWidth={22} strokeLinecap="round" />
        <path d="M 820 455 Q 900 560 960 600 Q 1020 640 1060 720" fill="none" stroke={INK} strokeWidth={2.2} />
        <path d="M 1100 455 Q 1020 560 960 600 Q 900 640 860 720" fill="none" stroke={INK} strokeWidth={2.2} />
        <circle cx={944} cy={560} r={26} fill="#fff3b0" opacity={0.7} stroke="none" />
        <circle cx={976} cy={560} r={26} fill="#fff3b0" opacity={0.7} stroke="none" />
        <circle cx={944} cy={560} r={11} fill={PAL.orange} {...O} />
        <circle cx={976} cy={560} r={11} fill={PAL.orange} {...O} />
        <Chip x={960} y={750} t="≈ 20,000 CELLS IN ALL" p={1} size={30} color={PAL.paper} fill={PAL.orange} />
        <Txt x={1160} y={575} t="optic nerves cross" size={24} color="#6b7280" font="'Patrick Hand', cursive" anchor="start" />
      </g>
    </g>
  ) : null;

/** Leptin / ghrelin seesaw panel (screen space). */
const Seesaw: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const tilt = 14 * smooth(ramp(now, T.fullHormone, T.hungry + 0.6));
  return (
    <g opacity={Math.min(1, p * 1.4)} transform={`translate(560 240) scale(${Math.min(1.05, p)}) translate(-560 -240)`}>
      <rect x={180} y={70} width={760} height={350} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M 560 370 L 520 410 L 600 410 Z" fill="#9aa3ad" {...O} />
      <g transform={`rotate(${-tilt} 560 360)`}>
        <rect x={260} y={350} width={600} height={18} rx={8} fill={PAL.wood} {...O} />
        <g transform="translate(330 350)">
          <rect x={-70} y={-110} width={140} height={110} rx={14} fill="#bfe0f5" {...O} />
          <Txt x={0} y={-66} t="LEPTIN" size={26} color={PAL.navy} />
          <Txt x={0} y={-30} t="FULL" size={22} color={PAL.blue} />
        </g>
        <g transform="translate(790 350)">
          <rect x={-70} y={-110} width={140} height={110} rx={14} fill="#f9d2a8" {...O} />
          <Txt x={0} y={-66} t="GHRELIN" size={26} color={PAL.navy} />
          <Txt x={0} y={-30} t="HUNGRY" size={22} color={PAL.orange} />
        </g>
      </g>
      <Chip x={330} y={130} t="−18 %" p={popAt(now, T.fullHormone + 0.6)} size={30} color={PAL.paper} fill={PAL.blue} />
      <Chip x={790} y={130} t="+28 %" p={popAt(now, T.hungry + 0.6)} size={30} color={PAL.paper} fill={PAL.orange} />
    </g>
  );
};

// ================================================================ K · head room, the brake cable frays
const ETHAN_SKIT = { x: SKIT.ethan, y: FEET, scale: 1.5 };
const HK_KEYS: readonly CamKey[] = [[B.head, 1.15, 2550, 470]];
const HeadBrake: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={HK_KEYS} worldW={HEAD_W}>
    <HeadRoom tank={0.75} lamps={0.35} cable={1 - 0.65 * smooth(ramp(now, T.hour36 + 1, T.grip + 0.8))}>
      <Brain x={2000} y={FEET} scale={0.9} mood={now > T.grip ? "scared" : "worried"} leftArm={30} rightArm={60} />
      <BrainGear x={2000} y={FEET} scale={0.9} kit="headset" />
      <HostLive now={now} x={2850} y={FEET} scale={0.66} facing={1} mood="worried" />
    </HeadRoom>
  </SafeShot>
);

// ================================================================ L · lab scanner, 2007 → into the amygdala
const LS_KEYS: readonly CamKey[] = [
  [B.lab, 1, 2700, 540],
  [B.bore - 0.1, 1.05, 2700, 520],
];
const BORE = { x: LAB.scanner, y: FEET - 400, r: 140 };
const PEOPLE = { yoo: 1960, walker: 2110, vol: 3200, host: 3440 };
const LabScan: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={LS_KEYS} worldW={LAB_W}>
    <Lab>
      <DrGrey x={PEOPLE.yoo} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={30} />
      <Toon body="shirt" labcoat color={PAL.blue} trousers="#3d4a5c" hair="short" hairColor="#8a6a4a" headShape="oval" x={PEOPLE.walker} y={FEET} scale={1.3} expression="happy" leftArm={30} rightArm={14} />
      <Person n={3} x={PEOPLE.vol} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={14} />
      <g opacity={1 - smooth(ramp(now, T.twentysix - 0.4, T.twentysix))}>
        <NameTagPop now={now} at={T.yoo} x={PEOPLE.yoo - 40} y={330} name="SEUNG-SCHIK YOO" />
        <NameTagPop now={now} at={T.mwalker} x={PEOPLE.walker + 60} y={440} name="MATTHEW WALKER" />
      </g>
      <HostLive now={now} x={PEOPLE.host} y={FEET} scale={0.62} facing={-1} mood="thinking" />
    </Lab>
  </SafeShot>
);
const HA_KEYS: readonly CamKey[] = [[B.bore, 1.25, 3200, 470]];
const HeadAlarm: React.FC<{ readonly now: number }> = ({ now }) => {
  const blink = win(now, T.sounds - 0.2, T.sounds + 0.6, 0.15, 0.4) + 0.35 * win(now, T.amygdala, T.smoke, 0.3, 0.3);
  const shadow = ramp(now, T.smoke + 0.3, T.sounds + 0.3);
  return (
    <SafeShot now={now} keys={HA_KEYS} worldW={HEAD_W}>
      <HeadRoom tank={0.75} lamps={0.35} cable={0.35} alarmGlow={Math.min(1, blink)}>
        {shadow > 0 && shadow < 1 && <ellipse cx={2600 + 1200 * shadow} cy={FEET - 30} rx={140} ry={26} fill={INK} opacity={0.25 * Math.sin(Math.PI * shadow)} stroke="none" />}
        <Brain x={2000} y={FEET} scale={0.9} mood="worried" leftArm={30} rightArm={60} />
        <BrainGear x={2000} y={FEET} scale={0.9} kit="headset" />
        <HostLive now={now} x={3700} y={FEET} scale={0.66} facing={-1} mood="thinking" pointer={now > T.smoke ? "point" : "up"} />
      </HeadRoom>
    </SafeShot>
  );
};
const PicStrip: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.hundred - 0.1, T.oneArea - 0.2, 0.3, 0.3);
  if (p <= 0.01) return null;
  const shift = 260 * ramp(now, T.hundred, T.oneArea);
  const icons = ["basket", "cup", "flower", "tree", "cloud", "rain", "storm", "storm2"];
  return (
    <g opacity={p}>
      <rect x={0} y={110} width={1920} height={190} fill={INK} opacity={0.75} stroke="none" />
      {icons.map((k, i) => {
        const x = 230 + i * 240 - shift;
        const dark = i / (icons.length - 1);
        return (
          <g key={k} transform={`translate(${x} 205)`}>
            <rect x={-95} y={-72} width={190} height={144} rx={10} fill={dark > 0.6 ? "#5c6672" : "#eef6fa"} {...O} stroke={PAL.paper} />
            {k === "basket" && <path d="M -40 -6 L 40 -6 L 30 34 L -30 34 Z M -30 -6 Q 0 -50 30 -6" fill={PAL.wood} {...O} />}
            {k === "cup" && <path d="M -26 -24 L 26 -24 L 20 30 L -20 30 Z" fill={PAL.teal} {...O} />}
            {k === "flower" && <g {...O}><path d="M 0 40 L 0 0" /><circle cx={0} cy={-6} r={22} fill={PAL.coral} /><circle cx={0} cy={-6} r={8} fill={PAL.mustard} /></g>}
            {k === "tree" && <g {...O}><rect x={-8} y={4} width={16} height={36} fill={PAL.woodDark} /><circle cx={0} cy={-14} r={34} fill={PAL.sage} /></g>}
            {(k === "cloud" || k === "rain" || k.startsWith("storm")) && (
              <g {...O}>
                <ellipse cx={0} cy={-6} rx={50} ry={26} fill={k === "cloud" ? PAL.paper : k === "rain" ? "#c9ced6" : "#3a4258"} />
                {k === "rain" && <path d="M -20 30 l -6 14 M 0 30 l -6 14 M 20 30 l -6 14" stroke={PAL.blue} strokeWidth={4} />}
                {k.startsWith("storm") && <path d="M 4 18 L -10 42 L 4 40 L -6 62" fill="none" stroke="#ffe58a" strokeWidth={6} />}
              </g>
            )}
          </g>
        );
      })}
      <Txt x={960} y={330} t="100 PICTURES · PLAIN → UPSETTING" size={28} color={PAL.navy} />
    </g>
  );
};
const TwoRows: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.half - 0.1, T.hundred - 0.3, 0.3, 0.3);
  if (p <= 0.01) return null;
  const awake = smooth(ramp(now, T.other, T.thirtyfive));
  return (
    <g opacity={p}>
      <rect x={360} y={110} width={1200} height={300} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      {[0, 1].map((row) => (
        <g key={row}>
          <Txt x={400} y={row ? 340 : 205} t={row ? "≈ 35 H AWAKE" : "SLEPT"} size={30} color={row ? PAL.orange : PAL.blue} anchor="start" />
          {Array.from({ length: 13 }, (_, i) => {
            const x = 700 + i * 62;
            const y = row ? 320 : 186;
            return (
              <g key={i} {...O}>
                <circle cx={x} cy={y - 26} r={13} fill={PAL.paper} />
                <path d={`M ${x - 16} ${y + 22} Q ${x} ${y - 16} ${x + 16} ${y + 22} Z`} fill={row ? PAL.orange : PAL.blue} />
              </g>
            );
          })}
          {row === 0 && <g transform="translate(1520 150)"><circle cx={0} cy={0} r={20} fill="#f6f1d3" {...O} /><circle cx={9} cy={-6} r={17} fill={PAL.paper} stroke="none" /></g>}
          {row === 1 && <rect x={700} y={358} width={(13 * 62 - 30) * awake} height={14} rx={7} fill={PAL.orange} {...O} />}
        </g>
      ))}
    </g>
  );
};

// ================================================================ scenes
const hoursAt = (now: number) => (now > T.hour36 ? 36 : now > T.afternoon ? 32 : now > T.appetite ? 29 : now > T.memory ? 27 : 25);

const OfficeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slide = smooth(ramp(now, B.office, B.office + 0.7));
  const card1 = win(now, T.walker + 3.4, T.nineteen - 0.7, 0.3, 0.3);
  const card2 = win(now, T.study2004 - 0.1, T.fullHormone - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <g transform={`translate(${1920 * (1 - slide)} 0)`}>
          <OfficeView now={now} />
        </g>
        {slide < 1 && <rect x={-1920 * slide} y={0} width={1920} height={1080} fill="#ffd9a8" stroke="none" />}
        <HandCaption now={now} text="a second wind" start={T.second} end={T.secondEnd} hide={T.two - 0.2} x={560} y={200} size={64} light={false} />
        <Chip x={1220} y={150} t="MORNING PUSH" p={popAt(now, T.pushes) * (1 - smooth(ramp(now, T.covers - 0.3, T.covers)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <ClockInset p={popAt(now, T.pair) * (1 - smooth(ramp(now, T.checks - 0.4, T.checks - 0.1)))} />
        <Chip x={1460} y={170} t="COVERS · DOESN'T REMOVE" p={popAt(now, T.remove) * (1 - smooth(ramp(now, T.memory - 0.3, T.memory)))} size={28} color={PAL.paper} fill={PAL.coral} />
        <PersonIntro now={now} at={T.walker + 0.1} dur={3.2} src="nosleep/archival/walker-portrait.jpg" name="MATTHEW WALKER" sub="SLEEP SCIENTIST" credit="Photo: Remdreamer · CC BY-SA 4.0 · Wikimedia Commons" />
        {card1 > 0.01 && (
          <g opacity={card1}>
            <LabCard x={960} y={140} badge="NATURE NEUROSCIENCE · 2007 · YOO, WALKER ET AL." title="A NIGHT AWAKE, THEN LEARN" line="new pictures to remember" w={1100} />
          </g>
        )}
        <Chip x={1400} y={170} t="≈ 19 % LESS REMEMBERED" p={popAt(now, T.nineteen) * (1 - smooth(ramp(now, T.appetite - 0.3, T.appetite)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1400} y={260} t="MEMORY INBOX QUIETER" p={popAt(now, T.quieter) * (1 - smooth(ramp(now, T.appetite - 0.3, T.appetite)))} size={28} />
        {card2 > 0.01 && (
          <g opacity={card2}>
            <LabCard x={700} y={110} badge="ANNALS OF INTERNAL MEDICINE · 2004 · SPIEGEL ET AL." title="12 YOUNG MEN" line="4 hours a night · 2 nights" w={1080} />
          </g>
        )}
        <Seesaw now={now} p={popAt(now, T.fullHormone - 0.1) * (1 - smooth(ramp(now, T.afternoon - 0.3, T.afternoon)))} />
        <Chip x={560} y={470} t="CRAVES SWEET + STARCHY" p={popAt(now, T.sweet + 0.2) * (1 - smooth(ramp(now, T.afternoon - 0.3, T.afternoon)))} size={30} color={PAL.paper} fill={PAL.plum} />
        <Chip x={560} y={170} t="TUESDAY · 3:30 PM" p={popAt(now, T.afternoon + 0.2) * (1 - smooth(ramp(now, B.skit - 0.3, B.skit)))} size={36} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={265} t="NEXT: HOUR 36" p={popAt(now, T.line) * (1 - smooth(ramp(now, B.skit - 0.3, B.skit)))} size={32} color={PAL.paper} fill={PAL.coral} />
        {/* skit 1 chips */}
        <Chip x={1450} y={210} t="0.10 %" p={popAt(now, T.pointOne + 0.4) * (1 - smooth(ramp(now, B.head - 0.3, B.head)))} size={44} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1450} y={320} t="NO DRIVING" p={popAt(now, T.drive) * (1 - smooth(ramp(now, B.head - 0.3, B.head)))} size={36} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={hoursAt(now)} />
      </Svg>
    </AbsoluteFill>
  );
};

const HeadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive now={now} start={B.head} dur={DIVE} head={circleOnScreen(OFF_KEYS, now, headOf(ETHAN_SKIT), OFFICE_W)} outside={<OfficeView now={now} />} inside={<HeadBrake now={now} />} />
        <Chip x={960} y={200} t="HOUR 36 · THE BRAKE SLIPS" p={popAt(now, T.hour36 + 0.9) * (1 - smooth(ramp(now, B.lab - 0.3, B.lab)))} size={36} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const LabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const slide = smooth(ramp(now, B.lab, B.lab + 0.7));
  const card = win(now, T.twentysix - 0.1, T.half - 0.2, 0.3, 0.25);
  return (
    <AbsoluteFill>
      <Svg>
        <PortalZoom
          now={now}
          start={B.bore}
          dur={1.1}
          portal={{ kind: "circle", ...circleOnScreen(LS_KEYS, now, BORE, LAB_W) }}
          outer={
            <g>
              <g transform={`translate(${1920 * (1 - slide)} 0)`}>
                <LabScan now={now} />
              </g>
              {slide < 1 && (
                <g transform={`translate(${-1920 * slide} 0)`}>
                  <HeadBrake now={now} />
                </g>
              )}
            </g>
          }
          inner={<HeadAlarm now={now} />}
          innerBg="#fbe4ea"
          fadeIn={[0.05, 0.35]}
          flash="#ffe3f1"
        />
        <EraBadge text="HOUR 24–36 · THE BRAKE SNAPS · 2007" pop={smooth(ramp(now, T.y2007 + 0.2, T.y2007 + 0.7)) * (1 - smooth(ramp(now, T.twentysix - 0.5, T.twentysix - 0.1)))} />
        <Chip x={960} y={200} t="≈ 35 HOURS AWAKE" p={popAt(now, T.scanner) * (1 - smooth(ramp(now, T.twentysix - 0.4, T.twentysix - 0.1)))} size={40} color={PAL.paper} fill={PAL.coral} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={150} badge="CURRENT BIOLOGY · 2007 · YOO, WALKER ET AL." title="26 YOUNG ADULTS" line="in a brain scanner" w={1060} />
          </g>
        )}
        <TwoRows now={now} />
        <PicStrip now={now} />
        <Chip x={960} y={980} t="AMYGDALA · THE SMOKE ALARM" p={popAt(now, T.smoke) * (1 - smooth(ramp(now, PART2_END + 1.5, PART2_END + 1.8)))} size={34} color={PAL.paper} fill={PAL.orange} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH1B_SCENES: SceneDef[] = [
  { from: B.office, to: B.head, C: OfficeScene },
  { from: B.head, to: B.lab, C: HeadScene },
  { from: B.lab, to: PART2_END, C: LabScene },
];
export const CH1B_END = PART2_END;

export const CH1B_SFX: SfxCue[] = [
  { at: B.office, name: "swipe" },
  { at: T.sunrise + 0.3, name: "sparkle-twinkle", gain: 0.7 },
  { at: T.second, name: "pop" },
  { at: T.second + 0.2, name: "marker" },
  { at: T.two, name: "whoosh-soft" },
  { at: T.pressure + 0.2, name: "marker" },
  { at: T.clock + 0.2, name: "marker" },
  { at: T.pair, name: "pop" },
  { at: T.pushes, name: "ding", gain: 0.7 },
  { at: T.remove, name: "pop-small" },
  { at: T.memory + 0.6, name: "pop-small" },
  { at: T.walker + 0.1, name: "camera-shutter" },
  { at: T.walker + 3.4, name: "swipe" },
  { at: T.pictures + 0.9, name: "click" },
  { at: T.pictures + 2.9, name: "click" },
  { at: T.nineteen, name: "pop" },
  { at: T.quieter, name: "power-down", gain: 0.1 },
  { at: T.full, name: "click" },
  { at: T.appetite, name: "whoosh-soft" },
  { at: T.study2004 - 0.1, name: "camera-shutter" },
  { at: T.fullHormone + 0.6, name: "pop-small" },
  { at: T.hungry + 0.6, name: "pop-small" },
  { at: T.sweet + 0.2, name: "pop" },
  { at: T.afternoon + 0.2, name: "clock-tick" },
  { at: T.line, name: "pop-small" },
  { at: B.skit, name: "whoosh" },
  { at: T.wheels, name: "swipe" },
  { at: T.pointOne + 0.4, name: "pop" },
  { at: T.drive, name: "click" },
  { at: B.head, name: "whoosh" },
  { at: T.grip, name: "stone-grind", gain: 0.5 },
  { at: B.lab, name: "swipe" },
  { at: T.yoo, name: "pop-small" },
  { at: T.mwalker, name: "pop-small" },
  { at: T.scanner, name: "pop" },
  { at: T.twentysix - 0.1, name: "camera-shutter" },
  { at: T.other, name: "clock-tick" },
  { at: T.hundred, name: "whoosh-soft" },
  { at: B.bore, name: "whoosh" },
  { at: T.smoke, name: "pop" },
  { at: T.sounds, name: "notification", gain: 0.6 },
];
