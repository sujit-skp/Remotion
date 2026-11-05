// Story 10 · Part 4: end of Ch 2 + skit 2 + the start of Ch 3, from "In 2016, Elizabeth Loftus…" (PART3_END) to "…the
// dolphin even keeps one eye open." (PART4_END). Script: script-beats.md. Shot plan: plan.md (PART 4 PREPARED).
//  A  LAB, false confessions: Loftus real photo (CC BY-SA 3.0, credited) → PNAS 2016 card → a student at a monitor, a big
//     glowing ESC key with DON'T PRESS → NOBODY PRESSED IT → the confession paper "I PRESSED ESCAPE." → bars RESTED 18 % /
//     UP ALL NIGHT 50 % → a hand-drawn ring round the 50 %.
//  B  SKIT 2 in the kitchen (voiced, no mouths): toast on the floor, Ethan teary; Brain in the toy army helmet with giant
//     scissors by a cut BRAKE cable, a siren light blinks; a framed frog, Ethan laughs; PANIC / GIGGLE.
//  C  LIVING at sunset: TUESDAY · 7 PM, Ethan forces his eyes wide, Trump shakes his head → into Ethan's eye: a grid of
//     lights, a few blink out.
//  D  Ch 3 opener: Flow night-highway still + era badge → the giant AWAKE / ASLEEP wall switch.
//  E  EEG cap in the sleep lab → the stadium: one microphone over the crowd, a few seat patches go quiet, the roar meter
//     doesn't move.
//  F  2011 MADISON: three name-tagged scientists, Nature 2011 card, RATS · NOT PEOPLE → a rat with toys under a grid of
//     lights; patches blink off; the counter climbs; it misses the sugar pellet as MOVE blinks off; "local sleep".
//  G  OCEAN: Trump on a float ring; a dolphin with a split-brain icon (dark half + moon, lit half + sun); DOLPHINS · 1970s.
// Facts: review.md (Frenda et al. 2016 PNAS; Vyazovskiy et al. 2011 Nature — rats; Mukhametov & Supin 1970s dolphins).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HoursChip } from "../hook";
import { PART3_END, Slide } from "../part3/ch2";
import { Chip, NameTagPop, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Dolphin, DrWoman2, Ethan, PAL, Person, Rat, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, FEET, O, Sign } from "../lib/places";
import { APT, APT_W, Apartment, FloatRing, LAB, LAB_W, Lab, OCEAN, OCEAN_W, Ocean } from "../lib/sets";
import { PortalZoom } from "../lib/transitions";
import { ArchivePhoto, EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const A0 = PART3_END;
const T = {
  loftus: at("In 2016, Elizabeth Loftus", A0),
  eightyEight: at("Eighty-eight students", A0),
  escape: at("never to press the escape key", A0),
  nobody: at("Nobody pressed", A0),
  signAsk: at("asked to sign a statement", A0),
  eighteen: at("Eighteen percent of the rested", A0),
  fifty: at("fifty percent signed", A0),
  half: at("Half of them confessed", A0),
  never: at("they never did", A0),
  neverEnd: endOf("they never did", A0),
  skit: 509.55,
  toast: at("My toast fell", A0),
  attacked: at("That toast attacked us", A0),
  raising: at("I'm raising the alarm", A0),
  frog: at("picture of a frog", A0),
  panic: at("Panic over breakfast", A0),
  giggle: at("giggling at frogs", A0),
  pick: endOf("Pick one", A0),
  seven: at("It's seven PM on Tuesday", A0),
  sunDown: at("sun is going down", A0),
  tells: at("He tells himself", A0),
  wrong: at("He's wrong", A0),
  pieces: at("pieces of his brain start switching off", A0),
  standing: endOf("still standing up", A0),
  bigSwitch: at("one big switch", A0),
  either: at("Either the whole brain", A0),
  eeg: at("a cap of electrodes", A0),
  outside: at("scalp electrodes sit outside", A0),
  stadium: at("microphone hanging over a stadium", A0),
  cheering: at("most of the crowd is cheering", A0),
  quiet: at("few seats that went quiet", A0),
  y2011: at("In 2011, at the University of Wisconsin", A0),
  vyaz: at("Vladyslav Vyazovskiy", A0),
  tononi: at("Giulio Tononi", A0),
  cirelli: at("Chiara Cirelli", A0),
  tiny: at("tiny electrodes inside the brains of rats", A0),
  moving: at("The rats were up and moving", A0),
  silent: at("would briefly go silent", A0),
  nextTo: at("not in the one next to it", A0),
  longer: at("The longer the rats stayed awake", A0),
  wrongPlace: at("in the wrong place", A0),
  pellet: at("reaching for a sugar pellet", A0),
  local: at("called it local sleep", A0),
  localWord: at("local sleep", at("called it local sleep", A0)),
  localEnd: endOf("local sleep", at("called it local sleep", A0)),
  superpower: at("turned it into a superpower", A0),
  dolphin: at("A dolphin has to keep swimming", A0),
  half2: at("lets one half of its brain sleep", A0),
  seventies: at("nineteen seventies", A0),
  oneSide: at("One side in deep sleep", A0),
  eye: at("keeps one eye open", A0),
  eyeEnd: endOf("keeps one eye open", A0),
};
export const PART4_END = (T.eyeEnd + at("Then there's the great frigatebird", A0)) / 2;

const B = {
  skit: T.skit - 0.25,
  living: T.seven - 0.3,
  eyeIn: T.pieces - 0.2,
  opener: T.bigSwitch - 0.5,
  lab: T.eeg - 0.3,
  madison: T.y2011 - 0.3,
  rats: T.tiny - 0.3,
  ocean: T.superpower - 0.3,
};

// ================================================================ A · the lab: false confessions
const LA_KEYS: readonly CamKey[] = [[A0, 1.15, 840, 520]];
const STUDENT = 350;
const LabConfess: React.FC<{ readonly now: number }> = ({ now }) => {
  const key = win(now, T.escape - 0.1, T.signAsk, 0.3, 0.4);
  const glow = 0.5 + 0.5 * Math.sin(now * 5);
  return (
    <SafeShot now={now} keys={LA_KEYS} worldW={LAB_W}>
      <Lab>
        <Chair x={STUDENT} facing={1} />
        <Person n={2} x={STUDENT} y={FEET} scale={1.3} sitting expression={now > T.signAsk ? "worried" : "neutral"} leftArm={10} rightArm={64} />
        {key > 0.01 && (
          <g opacity={key} transform={`translate(900 400) scale(${0.85 + 0.1 * key})`}>
            <circle cx={0} cy={0} r={150} fill="#bfe0f5" opacity={0.35 * glow} stroke="none" />
            <rect x={-110} y={-90} width={220} height={180} rx={26} fill="#eef2f6" {...O} strokeWidth={4} />
            <rect x={-90} y={-74} width={180} height={140} rx={18} fill={PAL.paper} {...O} />
            <Txt x={0} y={14} t="ESC" size={64} color={PAL.navy} />
          </g>
        )}
        {key > 0.01 && (
          <g opacity={key}>
            <Sign x={900} y={200} t="DON'T PRESS" c="#f9d2a8" size={34} />
          </g>
        )}
        <HostLive now={now} x={1560} y={FEET} scale={0.66} facing={-1} mood={now > T.half ? "worried" : "thinking"} />
      </Lab>
    </SafeShot>
  );
};
const Confession: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.signAsk, T.eighteen - 0.2, 0.5, 0.35);
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${1060 + (1 - smooth(clamp01(p))) * 500} 560) rotate(-3)`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-250} y={-170} width={500} height={340} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={0} y={-80} t="STATEMENT" size={30} color="#6b7280" />
      <Txt x={0} y={0} t="I PRESSED ESCAPE." size={44} color={PAL.navy} />
      <path d="M -170 100 L 170 100" stroke={INK} strokeWidth={3} strokeDasharray="10 8" />
      <Txt x={-170} y={136} t="signature" size={22} color="#6b7280" anchor="start" font="'Patrick Hand', cursive" />
      <g transform="translate(200 90) rotate(35)" {...O}>
        <rect x={-8} y={-70} width={16} height={110} rx={6} fill={PAL.navy} />
        <path d="M -8 40 L 0 60 L 8 40 Z" fill="#c9ced6" />
      </g>
    </g>
  );
};
const Bars: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.eighteen - 0.1, B.skit - 0.4, 0.35, 0.35);
  if (p <= 0.01) return null;
  const a = smooth(ramp(now, T.eighteen, T.eighteen + 0.8));
  const b = smooth(ramp(now, T.fifty - 0.6, T.fifty + 0.4));
  const base = 820;
  const h = (v: number) => 560 * v;
  const ring = ramp(now, T.half, T.half + 1);
  return (
    <g opacity={p}>
      <rect x={760} y={150} width={760} height={800} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={1140} y={215} t="SIGNED A FALSE CONFESSION" size={34} color={PAL.navy} />
      <path d={`M 840 ${base} L 1440 ${base}`} stroke={INK} strokeWidth={4} />
      <rect x={900} y={base - h(0.18) * a} width={180} height={h(0.18) * a} fill={PAL.blue} {...O} />
      <rect x={1200} y={base - h(0.5) * b} width={180} height={h(0.5) * b} fill={PAL.orange} {...O} />
      {a > 0.5 && <Txt x={990} y={base - h(0.18) - 20} t="18 %" size={44} color={PAL.blue} />}
      {b > 0.5 && <Txt x={1290} y={base - h(0.5) - 20} t="50 %" size={44} color={PAL.orange} />}
      <Txt x={990} y={base + 50} t="RESTED" size={28} color={PAL.navy} />
      <Txt x={1290} y={base + 50} t="UP ALL NIGHT" size={28} color={PAL.navy} />
      {ring > 0 && (
        <ellipse cx={1290} cy={base - h(0.5) / 2 - 20} rx={150} ry={210} fill="none" stroke={PAL.coral} strokeWidth={8} pathLength={1000} strokeDasharray="1000" strokeDashoffset={1000 * (1 - ring)} transform={`rotate(-6 1290 ${base - h(0.5) / 2})`} />
      )}
    </g>
  );
};

// ================================================================ B · skit 2 in the kitchen
const SK_KEYS: readonly CamKey[] = [[B.skit, 1.2, 2700, 520]];
const SK = { ethan: 2560, brain: 2940, cable: 3060, frog: 2150, host: 3250 };
const Scissors: React.FC<{ readonly x: number; readonly y: number; readonly open: number }> = ({ x, y, open }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <g transform={`rotate(${-12 * open})`}>
      <path d="M 0 0 L 150 -10 L 150 4 Z" fill="#c9ced6" />
      <circle cx={-26} cy={-14} r={20} fill="none" stroke={PAL.coral} strokeWidth={9} />
    </g>
    <g transform={`rotate(${12 * open})`}>
      <path d="M 0 0 L 150 10 L 150 -4 Z" fill="#c9ced6" />
      <circle cx={-26} cy={14} r={20} fill="none" stroke={PAL.coral} strokeWidth={9} />
    </g>
    <circle cx={0} cy={0} r={6} fill={INK} />
  </g>
);
const Skit2: React.FC<{ readonly now: number }> = ({ now }) => {
  const laugh = now > T.frog;
  const frogP = popAt(now, T.frog - 0.2);
  const siren = now > T.raising && now < T.frog ? (Math.sin(now * 14) > 0 ? 1 : 0.3) : 0;
  return (
    <SafeShot now={now} keys={SK_KEYS} worldW={APT_W}>
      <Apartment time="dusk" clockH={6} clockM={50} alarmText="6:50">
        {/* toast, butter side down */}
        <g {...O}>
          <rect x={APT.espresso + 10} y={FEET - 26} width={110} height={24} rx={8} fill="#d9a35e" />
          <path d={`M ${APT.espresso + 18} ${FEET - 2} L ${APT.espresso + 112} ${FEET - 2}`} stroke="#ffe58a" strokeWidth={6} />
        </g>
        {/* the cut BRAKE cable hanging from the ceiling */}
        <g>
          <path d={`M ${SK.cable} -80 L ${SK.cable} 360`} stroke={INK} strokeWidth={14} />
          <path d={`M ${SK.cable} -80 L ${SK.cable} 360`} stroke={PAL.blue} strokeWidth={9} />
          <path d={`M ${SK.cable} 420 L ${SK.cable + 6} 560`} stroke={INK} strokeWidth={14} />
          <path d={`M ${SK.cable} 420 L ${SK.cable + 6} 560`} stroke={PAL.blue} strokeWidth={9} />
          <path d={`M ${SK.cable - 8} 362 l -6 14 M ${SK.cable + 6} 362 l 8 12 M ${SK.cable - 6} 418 l -8 -12 M ${SK.cable + 8} 418 l 6 -14`} stroke={INK} strokeWidth={3} />
        </g>
        <Sign x={SK.cable} y={250} t="BRAKE" c="#bfe0f5" size={28} />
        {/* a framed frog */}
        {frogP > 0.01 && (
          <g transform={`translate(${SK.frog} 300) scale(${Math.min(1.06, frogP)})`} {...O}>
            <rect x={-110} y={-90} width={220} height={180} rx={8} fill={PAL.wood} strokeWidth={4} />
            <rect x={-92} y={-72} width={184} height={144} fill="#dff3e4" />
            <ellipse cx={0} cy={30} rx={56} ry={34} fill="#6fb07f" />
            <circle cx={-26} cy={-6} r={18} fill="#6fb07f" />
            <circle cx={26} cy={-6} r={18} fill="#6fb07f" />
            <circle cx={-26} cy={-8} r={9} fill={PAL.paper} />
            <circle cx={26} cy={-8} r={9} fill={PAL.paper} />
            <circle cx={-24} cy={-8} r={4} fill={INK} />
            <circle cx={28} cy={-8} r={4} fill={INK} />
            <path d="M -24 30 Q 0 46 24 30" fill="none" strokeWidth={3} />
          </g>
        )}
        <Ethan x={SK.ethan} y={FEET} scale={1.5} facing={-1} tired={0.9} expression={laugh ? "grin" : "sad"} leftArm={laugh ? 40 : 14} rightArm={laugh ? 40 : 14} />
        {/* a tear before the frog */}
        {!laugh && <path d={`M ${SK.ethan - 34} ${FEET - 395} q -6 14 0 20 q 6 -6 0 -20`} fill="#7fc6e6" {...O} opacity={win(now, T.skit + 0.6, T.frog - 0.3, 0.3, 0.3)} />}
        <Brain x={SK.brain} y={FEET} scale={0.75} mood={now > T.attacked && !laugh ? "scared" : "happy"} leftArm={30} rightArm={80} />
        <BrainGear x={SK.brain} y={FEET} scale={0.75} kit="army" />
        {siren > 0 && (
          <g>
            <circle cx={SK.brain} cy={FEET - 270} r={40} fill={PAL.orange} opacity={0.35 * siren} stroke="none" />
            <rect x={SK.brain - 14} y={FEET - 284} width={28} height={22} rx={8} fill={siren > 0.5 ? PAL.orange : "#f6c27a"} {...O} />
          </g>
        )}
        <Scissors x={SK.brain + 70} y={FEET - 130} open={0.5 + 0.5 * Math.sin(now * 3)} />
        <HostLive now={now} x={SK.host} y={FEET} scale={0.66} facing={-1} mood={laugh ? "wink" : "surprised"} />
      </Apartment>
    </SafeShot>
  );
};

// ================================================================ C · living room at sunset → into the eye
const LV_KEYS: readonly CamKey[] = [[B.living, 1.15, 4150, 520]];
const ETHAN_L = { x: 4250, y: FEET, scale: 1.5 };
const Living: React.FC<{ readonly now: number }> = ({ now }) => {
  const shake = now > T.wrong ? Math.sin(now * 9) * 6 * win(now, T.wrong, T.pieces + 0.6, 0.2, 0.3) : 0;
  return (
    <SafeShot now={now} keys={LV_KEYS} worldW={APT_W}>
      <Apartment time="dusk" clockH={7} clockM={0} alarmText="7:00">
        <Ethan x={ETHAN_L.x} y={FEET} scale={1.5} facing={-1} tired={0.9} expression={now > T.tells ? "shock" : "neutral"} leftArm={now > T.tells ? 150 : 14} rightArm={now > T.tells ? 150 : 14} />
        <HostLive now={now} x={4780} y={FEET} scale={0.66} facing={-1} mood="worried" tilt={shake} />
      </Apartment>
    </SafeShot>
  );
};
const GRID = { x0: 360, y0: 230, cols: 9, rows: 5, dx: 150, dy: 140, r: 34 };
type GridGeo = { readonly y0: number; readonly dy: number; readonly r: number };
/** Brain lights grid (screen space). `off(i)` 0–1 how dark tile i is; `label` tiles get names. */
const LightGrid: React.FC<{ readonly off: (i: number) => number; readonly bg?: string; readonly labels?: Record<number, string>; readonly geo?: GridGeo }> = ({ off, bg = "#1d2433", labels = {}, geo = GRID }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill={bg} stroke="none" />
    {Array.from({ length: GRID.cols * GRID.rows }, (_, i) => {
      const x = GRID.x0 + (i % GRID.cols) * GRID.dx;
      const y = geo.y0 + Math.floor(i / GRID.cols) * geo.dy;
      const d = clamp01(off(i));
      return (
        <g key={i}>
          <circle cx={x} cy={y} r={geo.r * 1.65} fill="#ffe58a" opacity={0.28 * (1 - d)} stroke="none" />
          <circle cx={x} cy={y} r={geo.r} fill={d > 0.5 ? "#3a4258" : "#ffe58a"} stroke={PAL.paper} strokeWidth={3} />
          {labels[i] && <Txt x={x} y={y + geo.r + 30} t={labels[i]} size={22} color={PAL.paper} />}
        </g>
      );
    })}
  </g>
);
const EYE_OFF = [4, 13, 29, 37];
const eyeGridOff = (now: number) => (i: number) => {
  const k = EYE_OFF.indexOf(i);
  if (k < 0) return 0;
  return win(now, T.pieces + 0.8 + k * 0.5, T.standing + 0.4 + k * 0.2, 0.15, 0.25);
};

// ================================================================ D · Ch 3 opener + the big switch
const BigSwitch: React.FC<{ readonly now: number }> = ({ now }) => {
  const asleep = Math.floor((now - T.either) / 1.0) % 2 === 1 && now > T.either;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#f1e9dc" stroke="none" />
      <rect x={0} y={880} width={1920} height={200} fill="#d9c7aa" stroke="none" />
      <g {...O}>
        <rect x={560} y={240} width={320} height={480} rx={30} fill={PAL.paper} strokeWidth={4} />
        <rect x={660} y={330} width={120} height={300} rx={20} fill="#c9ced6" />
        <rect x={672} y={asleep ? 480 : 342} width={96} height={136} rx={16} fill={asleep ? PAL.navy : PAL.mustard} />
      </g>
      <Txt x={720} y={300} t="AWAKE" size={34} color={PAL.navy} />
      <Txt x={720} y={690} t="ASLEEP" size={34} color={PAL.navy} />
      <g opacity={asleep ? 0.35 : 1}>
        <Brain x={1240} y={880} scale={1} mood={asleep ? "neutral" : "happy"} leftArm={30} rightArm={30} />
      </g>
      {asleep && <rect x={1080} y={560} width={320} height={330} fill="#1d2433" opacity={0.25} stroke="none" />}
      <HostLive now={now} x={1650} y={880} scale={0.7} facing={-1} mood="thinking" pointer="point" />
    </g>
  );
};

// ================================================================ E · EEG cap + the stadium
const EG_KEYS: readonly CamKey[] = [[B.lab, 1.15, 4560, 520]];
const EegLab: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={EG_KEYS} worldW={LAB_W}>
    <Lab penWaves={16}>
      <Person n={3} x={4620} y={FEET} scale={1.4} expression="neutral" leftArm={14} rightArm={14} />
      {/* electrode cap: dots + wires to the EEG cart */}
      <g {...O}>
        {[-40, -14, 14, 40, -26, 0, 26].map((dx, i) => (
          <circle key={i} cx={4620 + dx * 1.4} cy={FEET - 1.4 * (i < 4 ? 352 : 330)} r={7} fill={PAL.orange} />
        ))}
        <path d={`M 4660 ${FEET - 470} Q 4820 ${FEET - 520} ${LAB.eeg - 130} ${FEET - 380}`} fill="none" strokeWidth={3} />
        <path d={`M 4600 ${FEET - 480} Q 4800 ${FEET - 560} ${LAB.eeg - 130} ${FEET - 360}`} fill="none" strokeWidth={3} />
      </g>
      <HostLive now={now} x={3950} y={FEET} scale={0.66} facing={1} mood="happy" />
    </Lab>
  </SafeShot>
);
const Stadium: React.FC<{ readonly now: number }> = ({ now }) => {
  const dark = smooth(ramp(now, T.cheering + 1.2, T.quiet + 0.4));
  const isDark = (r: number, c: number) => (r >= 2 && r <= 5 && c >= 3 && c <= 7) || (r >= 1 && r <= 4 && c >= 14 && c <= 17);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#bfe6f5" stroke="none" />
      <ellipse cx={900} cy={760} rx={800} ry={300} fill="#8d949c" {...O} strokeWidth={3} />
      <ellipse cx={900} cy={790} rx={560} ry={170} fill="#6fb07f" {...O} />
      {Array.from({ length: 6 }, (_, r) =>
        Array.from({ length: 22 }, (_, c) => {
          const a = Math.PI + (c / 21) * Math.PI;
          const rx = 640 + r * 26;
          const ry = 200 + r * 16;
          const x = 900 + Math.cos(a) * rx;
          const y = 760 + Math.sin(a) * ry;
          const d = isDark(r, c) ? dark : 0;
          return <circle key={`${r}-${c}`} cx={x} cy={y} r={13} fill={d > 0.5 ? "#3a4258" : ["#e9b949", "#e07a5f", "#5aa9d6", "#81b29a"][(r + c) % 4]} stroke={INK} strokeWidth={1.4} />;
        }),
      )}
      {/* the one microphone over it all */}
      <path d="M 900 -10 L 900 300" stroke={INK} strokeWidth={4} />
      <g {...O}>
        <rect x={870} y={300} width={60} height={110} rx={28} fill="#5c6672" />
        <path d="M 878 330 L 922 330 M 878 350 L 922 350 M 878 370 L 922 370" stroke="#c9ced6" strokeWidth={3} />
      </g>
      {/* roar meter */}
      <g {...O}>
        <rect x={1660} y={240} width={80} height={440} rx={20} fill={PAL.paper} strokeWidth={3} />
        <rect x={1672} y={300} width={56} height={368} rx={14} fill={PAL.orange} />
      </g>
      <Txt x={1700} y={720} t="ROAR" size={30} color={PAL.navy} />
      <Txt x={1700} y={225} t="SAME" size={26} color={PAL.navy} />
    </g>
  );
};

// ================================================================ F · Madison 2011: rats + local sleep
const MD_KEYS: readonly CamKey[] = [[B.madison, 1, 1150, 540]];
const SCI = { v: 1250, t: 1420, c: 1600 };
const Madison: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={MD_KEYS} worldW={LAB_W}>
    <Lab>
      <Toon body="shirt" labcoat color={PAL.teal} trousers="#3d4a5c" hair="short" hairColor="#3a2a20" headShape="square" x={SCI.v} y={FEET} scale={1.3} expression="neutral" leftArm={14} rightArm={30} />
      <Toon body="shirt" labcoat color={PAL.sage} trousers={PAL.navy} hair="curly" hairColor="#8c8c8c" glasses headShape="round" x={SCI.t} y={FEET} scale={1.3} expression="happy" leftArm={14} rightArm={14} />
      <DrWoman2 x={SCI.c} y={FEET} scale={1.3} expression="happy" leftArm={30} rightArm={14} />
      <NameTagPop now={now} at={T.vyaz} x={SCI.v - 60} y={290} name="VLADYSLAV VYAZOVSKIY" />
      <NameTagPop now={now} at={T.tononi} x={SCI.t + 60} y={375} name="GIULIO TONONI" />
      <NameTagPop now={now} at={T.cirelli} x={SCI.c + 20} y={205} name="CHIARA CIRELLI" />
      <HostLive now={now} x={500} y={FEET} scale={0.66} facing={1} mood="happy" />
    </Lab>
  </SafeShot>
);
const MOVE_TILE = 22;
const RAT_GEO: GridGeo = { y0: 130, dy: 108, r: 28 };
const RAT_OFF = [3, 10, 17, 24, 31, 38, 6, 40, 15, 28];
const ratGridOff = (now: number) => (i: number) => {
  if (i === MOVE_TILE) return win(now, T.pellet - 0.2, T.pellet + 0.9, 0.1, 0.2);
  if (i === 12 && now > T.nextTo && now < T.longer) return 1;
  const k = RAT_OFF.indexOf(i);
  if (k < 0 || now < T.silent) return 0;
  const rate = now > T.longer ? 1.4 : 2.6; // blinks get more frequent the longer they stay awake
  const ph = ((now - T.silent + k * 0.73) % rate) / rate;
  return ph < 0.18 ? 1 : 0;
};
const RatScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const reach = smooth(ramp(now, T.pellet - 0.3, T.pellet + 0.4)) * (1 - smooth(ramp(now, T.pellet + 1, T.local)));
  const count = Math.floor(clamp01((now - T.longer) / (T.wrongPlace - T.longer)) * 14) + (now > T.longer ? 3 : 0);
  return (
    <g>
      <LightGrid off={ratGridOff(now)} bg="#243049" labels={{ [MOVE_TILE]: "MOVE" }} geo={RAT_GEO} />
      <rect x={0} y={700} width={1920} height={380} fill="#e3d6c2" stroke="none" />
      <path d="M 0 700 L 1920 700" stroke={INK} strokeWidth={3} />
      {/* toys + the pellet */}
      <g {...O}>
        <circle cx={380} cy={860} r={46} fill={PAL.coral} />
        <path d="M 520 900 Q 600 780 700 900 Z" fill={PAL.mustard} />
        {now < T.local && <circle cx={1150} cy={892} r={14} fill="#fff3b0" />}
      </g>
      <Rat x={960} y={905} s={1.8} reach={reach} />
      {reach > 0.5 && <Txt x={1190} y={820} t="miss" size={30} color={PAL.coral} font="'Patrick Hand', cursive" />}
      {now > T.longer && (
        <g>
          <rect x={1240} y={760} width={360} height={110} rx={18} fill={PAL.paper} {...O} />
          <Txt x={1420} y={808} t="DARK BLINKS" size={26} color={PAL.navy} />
          <Txt x={1420} y={850} t={`${count}`} size={34} color={PAL.coral} />
        </g>
      )}
      {now > T.nextTo && now < T.longer && (
        <g>
          <rect x={GRID.x0 + 2 * GRID.dx - 65} y={RAT_GEO.y0 + RAT_GEO.dy - 50} width={130} height={100} rx={14} fill="none" stroke={PAL.orange} strokeWidth={5} />
          <rect x={GRID.x0 + 3 * GRID.dx - 65} y={RAT_GEO.y0 + RAT_GEO.dy - 50} width={130} height={100} rx={14} fill="none" stroke={PAL.blue} strokeWidth={5} />
        </g>
      )}
      <HostLive now={now} x={1780} y={1060} scale={0.55} facing={-1} mood="thinking" rim />
    </g>
  );
};

// ================================================================ G · the ocean: dolphins
const OC_KEYS: readonly CamKey[] = [[B.ocean, 1, 1100, 540]];
const OceanView: React.FC<{ readonly now: number }> = ({ now }) => {
  const glide = Math.sin(now * 0.9) * 30;
  const eyeOpen = Math.sin(now * 3) > -0.6;
  return (
    <SafeShot now={now} keys={OC_KEYS} worldW={OCEAN_W}>
      <Ocean t={now}>
        <Dolphin x={OCEAN.dolphin + glide} y={780} s={1.4} eyeOpen={eyeOpen} />
        <g transform={`translate(0 ${Math.sin(now * 1.6) * 8})`}>
          <FloatRing x={1760} y={700} s={0.9} />
          <HostLive now={now} x={1760} y={690} scale={0.6} facing={-1} mood="happy" />
        </g>
      </Ocean>
    </SafeShot>
  );
};
const SplitBrain: React.FC<{ readonly p: number }> = ({ p }) =>
  p > 0.01 ? (
    <g opacity={p} transform={`translate(1100 230) scale(${Math.min(1.05, p)})`}>
      <path d="M 0 -130 Q -170 -140 -180 0 Q -170 130 0 130 Z" fill="#3a4258" stroke={INK} strokeWidth={3} />
      <path d="M 0 -130 Q 170 -140 180 0 Q 170 130 0 130 Z" fill="#f6b8c6" stroke={INK} strokeWidth={3} />
      <path d="M 0 -130 L 0 130" stroke={INK} strokeWidth={4} />
      <circle cx={-80} cy={-10} r={34} fill="#f6f1d3" stroke={INK} strokeWidth={2} />
      <circle cx={-66} cy={-20} r={30} fill="#3a4258" stroke="none" />
      <circle cx={84} cy={-10} r={34} fill="#ffd75e" stroke={INK} strokeWidth={2} />
      <Txt x={-90} y={100} t="ASLEEP" size={24} color={PAL.paper} />
      <Txt x={90} y={100} t="AWAKE" size={24} color={PAL.navy} />
    </g>
  ) : null;

// ================================================================ scenes
const ConfessScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photoOut = 1 - smooth(ramp(now, A0, A0 + 0.6));
  const card = win(now, T.loftus + 3.4, T.escape - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <LabConfess now={now} />
      </Svg>
      {photoOut > 0.01 && (
        <AbsoluteFill style={{ opacity: photoOut }}>
          <ArchivePhoto src="nosleep/flow/interrogation-room.png" p={1} from={{ z: 1.12, x: -20, y: -10 }} to={{ z: 1.12, x: -20, y: -10 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      <Svg>
        <PersonIntro now={now} at={T.loftus + 0.1} dur={3.2} src="nosleep/archival/loftus-portrait.jpg" name="ELIZABETH LOFTUS" sub="MEMORY SCIENTIST" credit="Photo: BDEngler · CC BY-SA 3.0 · Wikimedia Commons" />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="PNAS · 2016 · FRENDA, BERKOWITZ, LOFTUS & FENN" title="88 STUDENTS" line="never press the escape key" w={1080} />
          </g>
        )}
        <Chip x={1060} y={650} t="NOBODY PRESSED IT" p={popAt(now, T.nobody) * (1 - smooth(ramp(now, T.signAsk - 0.2, T.signAsk + 0.1)))} size={34} tick />
        <Confession now={now} />
        <Bars now={now} />
        <HandCaption now={now} text="never did it" start={T.never} end={T.neverEnd} hide={B.skit - 0.3} x={560} y={240} size={58} light={false} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.skit} from={<LabConfess now={now} />} to={<Skit2 now={now} />} />
        <Chip x={700} y={160} t="PANIC" p={popAt(now, T.panic) * (1 - smooth(ramp(now, B.living - 0.3, B.living)))} size={44} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1100} y={160} t="GIGGLE" p={popAt(now, T.giggle) * (1 - smooth(ramp(now, B.living - 0.3, B.living)))} size={44} color={PAL.paper} fill={PAL.blue} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const LivingScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = circleOnScreen(LV_KEYS, now, { x: ETHAN_L.x - 14, y: FEET - 1.5 * 270, r: 36 }, APT_W);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide
          now={now}
          at={B.living}
          from={<Skit2 now={now} />}
          to={
            <PortalZoom
              now={now}
              start={B.eyeIn}
              dur={1.0}
              portal={{ kind: "circle", ...head }}
              outer={<Living now={now} />}
              inner={<LightGrid off={eyeGridOff(now)} />}
              innerBg="#1d2433"
              fadeIn={[0.05, 0.3]}
              flash="#ffffff"
            />
          }
        />
        <Chip x={560} y={170} t="TUESDAY · 7 PM" p={popAt(now, T.seven + 0.2) * (1 - smooth(ramp(now, B.eyeIn - 0.3, B.eyeIn)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={265} t="EYES OPEN = AWAKE?" p={popAt(now, T.tells + 0.6) * (1 - smooth(ramp(now, B.eyeIn - 0.3, B.eyeIn)))} size={32} />
        <Chip x={960} y={1000} t="PIECES SWITCHING OFF" p={popAt(now, T.pieces + 1.4)} size={34} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const OpenerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo = win(now, B.opener, T.either - 0.5, 0.4, 0.5);
  return (
    <AbsoluteFill>
      <Svg>
        <BigSwitch now={now} />
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/flow/opener-ch3-night-highway.png" p={clamp01((now - B.opener) / 4)} from={{ z: 1.02, x: 0, y: 0 }} to={{ z: 1.1, x: -30, y: 0 }} caption="Illustration · AI image" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="HOUR 36–72 · PARTS OF YOU SWITCH OFF" pop={smooth(ramp(now, B.opener + 0.3, B.opener + 0.8)) * (1 - smooth(ramp(now, B.lab - 0.5, B.lab)))} />
        <Chip x={720} y={820} t="ONE BIG SWITCH?" p={popAt(now, T.either - 0.2)} size={36} color={PAL.paper} fill={PAL.navy} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const EegScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toStadium = T.outside + 2.6;
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.lab} from={<BigSwitch now={now} />} to={<Slide now={now} at={toStadium} from={<EegLab now={now} />} to={<Stadium now={now} />} />} />
        <Chip x={560} y={170} t="EEG · ELECTRODES ON THE SCALP" p={popAt(now, T.eeg + 0.6) * (1 - smooth(ramp(now, toStadium - 0.3, toStadium)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={260} t="OUTSIDE THE SKULL" p={popAt(now, T.outside) * (1 - smooth(ramp(now, toStadium - 0.3, toStadium)))} size={30} />
        <Chip x={560} y={140} t="ONE MIC · MILLIONS OF CELLS" p={popAt(now, T.stadium) * (1 - smooth(ramp(now, B.madison - 0.3, B.madison)))} size={30} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={230} t="A FEW SEATS WENT QUIET" p={popAt(now, T.quiet) * (1 - smooth(ramp(now, B.madison - 0.3, B.madison)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const MadisonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.tiny - 0.3, T.moving - 0.2, 0.3, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.madison} from={<Stadium now={now} />} to={<Slide now={now} at={B.rats + 2.6} from={<Madison now={now} />} to={<RatScene now={now} />} />} />
        <EraBadge text="2011 · MADISON, WISCONSIN" pop={smooth(ramp(now, T.y2011 + 0.2, T.y2011 + 0.7)) * (1 - smooth(ramp(now, T.tiny - 0.6, T.tiny - 0.2)))} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={110} badge="NATURE · 2011 · VYAZOVSKIY, TONONI, CIRELLI ET AL." title="ELECTRODES AMONG THE CELLS" line="rats kept awake" w={1140} />
          </g>
        )}
        <Chip x={1700} y={180} t="RATS · NOT PEOPLE" p={popAt(now, T.tiny + 0.5)} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1440} y={640} t="EYES OPEN · PATCHES ASLEEP" p={popAt(now, T.silent + 0.4) * (1 - smooth(ramp(now, T.nextTo - 0.3, T.nextTo)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <HandCaption now={now} text="local sleep" start={T.localWord} end={T.localEnd} hide={B.ocean - 0.2} x={1500} y={630} size={72} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

const OceanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Slide now={now} at={B.ocean} from={<RatScene now={now} />} to={<OceanView now={now} />} />
        <Chip x={560} y={170} t="A SUPERPOWER" p={popAt(now, T.superpower + 0.4) * (1 - smooth(ramp(now, T.dolphin - 0.2, T.dolphin + 0.1)))} size={38} color={PAL.paper} fill={PAL.teal} />
        <SplitBrain p={popAt(now, T.half2)} />
        <Chip x={560} y={170} t="DOLPHINS · 1970s RECORDINGS" p={popAt(now, T.seventies)} size={30} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={260} t="ONE EYE OPEN" p={popAt(now, T.eye)} size={30} />
        <HoursChip p={1} h={36} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH3_SCENES: SceneDef[] = [
  { from: A0, to: B.skit, C: ConfessScene },
  { from: B.skit, to: B.living, C: SkitScene },
  { from: B.living, to: B.opener, C: LivingScene },
  { from: B.opener, to: B.lab, C: OpenerScene },
  { from: B.lab, to: B.madison, C: EegScene },
  { from: B.madison, to: B.ocean, C: MadisonScene },
  { from: B.ocean, to: PART4_END, C: OceanScene },
];
export const CH3_OCEAN_START = B.ocean;

export const CH3_SFX: SfxCue[] = [
  { at: T.loftus + 0.1, name: "camera-shutter" },
  { at: T.loftus + 3.4, name: "swipe" },
  { at: T.escape, name: "pop" },
  { at: T.nobody, name: "ding", gain: 0.7 },
  { at: T.signAsk, name: "whoosh-soft" },
  { at: T.eighteen, name: "pop-small" },
  { at: T.fifty, name: "pop" },
  { at: T.half, name: "marker" },
  { at: B.skit, name: "swipe" },
  { at: T.raising, name: "neuron-zap", gain: 0.2 },
  { at: T.frog - 0.2, name: "pop" },
  { at: T.panic, name: "pop-small" },
  { at: T.giggle, name: "pop-small" },
  { at: B.living, name: "swipe" },
  { at: T.seven + 0.2, name: "clock-tick" },
  { at: B.eyeIn, name: "whoosh" },
  { at: T.pieces + 0.8, name: "click" },
  { at: T.pieces + 1.8, name: "click" },
  { at: B.opener, name: "whoosh-soft" },
  { at: T.either, name: "click" },
  { at: T.either + 1, name: "click" },
  { at: B.lab, name: "swipe" },
  { at: T.outside + 2.6, name: "swipe" },
  { at: T.quiet, name: "power-down", gain: 0.1 },
  { at: B.madison, name: "swipe" },
  { at: T.vyaz, name: "pop-small" },
  { at: T.tononi, name: "pop-small" },
  { at: T.cirelli, name: "pop-small" },
  { at: T.tiny - 0.3, name: "camera-shutter" },
  { at: B.rats + 2.6, name: "whoosh-soft" },
  { at: T.silent + 0.4, name: "click" },
  { at: T.pellet + 0.2, name: "pop-small" },
  { at: T.localWord, name: "marker" },
  { at: B.ocean, name: "sea-waves-synth", gain: 0.4 },
  { at: T.half2, name: "pop" },
  { at: T.seventies, name: "camera-shutter" },
  { at: T.eye, name: "sparkle-twinkle", gain: 0.7 },
];
