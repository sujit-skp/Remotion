// Story 13 · ACT IV — THE FIVE LAWS (SEG 12–19), CH3_END → "…Neither the cheer nor the boo moves the thermostat."
//  THE DOJO (one long glide, a station per law; the floor rings light as each law is learned):
//  0  the spark: not a robot (✗); Amy's half-second spark; gasoline ✗; the gap bracket widens; "five laws".
//  1  THE 90-SECOND GAP (timer): three triggers; adrenaline + norepinephrine; Jill Bolte Taylor (real photo first) and her
//     ~90 s; "replay" is you pressing your own button; Amy drives while Pat buckles up; the PAUSE: Gary's verbal grenade
//     hangs in the silent air, Pat names it (bait / insecurity / bad manners), the heat bounces back onto Gary.
//  2  NAME THE MECHANISM (instrument panel): "calm down!" rebounds; Lieberman 2007 (name tag; his photo was shown in Act I);
//     angry + scared faces, labels; rVLPFC up, amygdala down; venting (drama) vs labelling (four dials); the blender;
//     "my approval hook just got tugged".
//  3  FLY ON THE WALL (argument corner): the tight first-person zoom; Mischkowski · Kross · Bushman 2012 + the fly; the
//     immersed vs fly-on-the-wall bars; third-person self-talk card; pull back to the ceiling corner, the planet; 90 % tiny.
//  4  BOUNCE-BACK (open floor): the "it must be about me" rule ✗; Marco snaps — his breakfast / review / 20 years; loose
//     luggage; Signal vs Noise funnel; the porch and the storm; the jagged bubble bounces off and falls flat; Marco carries
//     his luggage home.
//  5  THE THERMOSTAT (wall): Rotter 1966 (name tag); thermometer vs thermostat; applause → private non-negotiables; three
//     questions; the KEPT PROMISE coin; the blue wall called green; the praise/criticism leash; 21° holds.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HAND_FONT } from "../ExtremeWealth/lib/theme";
import { CH3_END } from "./ch3";
import { win } from "./lib/bits";
import { ActCard, ListRows, Strike } from "./lib/beats";
import { Amy, Gary, Kai, Marco, NameTag, PAL, Pat, Rex, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Bars, Src, ease, lerp, pop } from "./lib/kit";
import { Jagged, Remote, Sparks, ricochet } from "./lib/props";
import { mkScene } from "./lib/scene";
import { DOJO_W, Dojo, LAWS } from "./lib/sets";
import { HandCaption, LabCard, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = CH3_END - 1;
export const T4 = {
  goal: at("Your goal is not to become a robot", A0),
  remember: at("Remember Joseph LeDoux's Low Road", A0),
  spark: at("first half-second spark", A0),
  notStop: at("Detachment is not stopping the spark", A0),
  gas: at("refusing to pour gasoline on it", A0),
  widen: at("the discipline of widening the gap", A0),
  fiveL: at("Here are the five laws", A0),
  l1: at("Law One. Master", A0),
  trig: at("When a sharp emotional trigger hits", A0),
  email: at("an insulting email", A0),
  dinner: at("a biting remark at dinner", A0),
  cancel: at("a sudden cancellation", A0),
  chem: at("adrenaline and norepinephrine", A0),
  jill: at("Jill Bolte Taylor", A0),
  lifespan: at("pure physiological lifespan", A0),
  roughly: at("is roughly ninety seconds", A0),
  again: at("Read that again", A0),
  ninety: at("Ninety seconds.", A0),
  after: at("After ninety seconds", A0),
  twenty: at("twenty minutes later, three hours later", A0),
  noLonger: at("it is no longer the event", A0),
  replay: at("manually pressing the replay button", A0),
  most: at("Most people lose their power", A0),
  drive: at("They let the Low Road drive the car", A0),
  seatbelt: at("buckling its seatbelt", A0),
  simple: at("Law One is brutally simple", A0),
  pause: at("install a mandatory pause", A0),
  inPerson: at("In person, that pause", A0),
  exhale: at("while you exhale through your nose", A0),
  shoulders: at("drop your shoulders an inch", A0),
  watch: at("Watch what happens when you hold", A0),
  grenade: at("throws a verbal grenade", A0),
  first: at("First, your High Road catches up", A0),
  online: at("comes back online", A0),
  bait: at("bait, insecurity, or bad manners", A0),
  alarm5: at("five-alarm emergency", A0),
  second: at("Second, something fascinating", A0),
  hangs: at("hangs awkwardly in the silent air", A0),
  heat: at("the heat bounces straight back", A0),
  small: at("how ridiculous or small", A0),
  silence: at("Silence is not weakness", A0),
  loudest: at("Unhurried silence is the loudest", A0),
  l2: at("Law Two. Name the Mechanism", A0),
  calmDown: at("Don't be angry, calm down", A0),
  harder: at("your brain usually fights back harder", A0),
  y2007: at("In 2007, UCLA neuroscientist", A0),
  words: at("Putting Feelings Into Words", A0),
  faces: at("participants were shown emotionally provocative faces", A0),
  lit: at("Naturally, their amygdalas lit up", A0),
  tiny: at("do one tiny thing", A0),
  angry: at("such as \"angry\" or \"scared\"", A0),
  instant: at("The instant they put neutral words", A0),
  affect: at("affect labeling", A0),
  rvlpfc: at("right ventrolateral prefrontal cortex", A0),
  dropped: at("activity in the amygdala visibly dropped", A0),
  diffV: at("Now notice the crucial difference", A0),
  venting: at("Venting sounds like", A0),
  drama: at("That is drama", A0),
  fuel: at("Drama pours fuel", A0),
  labeling: at("Labeling sounds like a scientist", A0),
  spike: at("Noticeable anger spike", A0),
  ego: at("Ego feels poked", A0),
  heart: at("Heart rate is up", A0),
  impulse: at("Impulse to defend myself", A0),
  youAre: at("In the first sentence, you are the anger", A0),
  blender: at("You are inside the blender", A0),
  observer: at("you are the observer", A0),
  callOut: at("Call out the mechanism", A0),
  tugged: at("My approval hook just got tugged", A0),
  wire: at("The moment you name the wire", A0),
  l3: at("Law Three. Shift to the Fly-on-the-Wall", A0),
  crosses: at("When someone genuinely crosses you", A0),
  immersed: at("self-immersed perspective", A0),
  obsession: at("gasoline for obsession", A0),
  y2012: at("In 2012, psychologists", A0),
  flies: at("Flies on the Wall Are Less Aggressive", A0),
  provoked: at("They deliberately provoked participants", A0),
  results: at("The results were dramatic", A0),
  fewer: at("significantly fewer aggressive thoughts", A0),
  research: at("Research from Kross's lab", A0),
  alex: at("Okay, Alex", A0),
  advice: at("giving advice to a close friend", A0),
  home3: at("Law Three brings that distance home", A0),
  ceiling: at("pull the camera back ten feet", A0),
  planet: at("on a spinning planet", A0),
  ask: at("Ask yourself: What would I advise", A0),
  ninetyP: at("Ninety percent of the nonsense", A0),
  l4: at("Law Four. The Bounce-Back Frame", A0),
  rule: at("Most of us walk through the world", A0),
  aboutMe: at("it must be about me", A0),
  coworker: at("When a stressed coworker snaps", A0),
  font: at("about the font size", A0),
  spouse: at("their spouse at breakfast", A0),
  review: at("failing an upcoming review", A0),
  years: at("twenty years of never learning", A0),
  frame: at("Here is the Bounce-Back Frame", A0),
  packages: at("are not packages addressed to you", A0),
  luggage: at("They are loose luggage", A0),
  handle: at("grab the handle", A0),
  filter: at("a two-second filter called Signal versus Noise", A0),
  signal: at("Signal is useful", A0),
  deadline: at("Maybe you really did miss a deadline", A0),
  blind: at("blind spot in your plan", A0),
  tenP: at("You take the ten percent", A0),
  noise: at("Noise is projection", A0),
  magic: at("Here is where the magic happens", A0),
  porch: at("watching a thunderstorm from a porch", A0),
  oh: at("You think, Oh", A0),
  nothing: at("That has nothing to do with me", A0),
  weather: at("That is just their weather", A0),
  see: at("See their words as a bright", A0),
  swallow: at("Don't swallow it", A0),
  pockets: at("leave your hands in your pockets", A0),
  floor: at("fall flat on the floor", A0),
  refuse: at("If you refuse to pick up", A0),
  l5: at("Law Five. Build an Internal Thermostat", A0),
  structural: at("Law Five is structural", A0),
  rotter: at("Julian Rotter", A0),
  locus: at("Internal versus External Locus of Control", A0),
  ext: at("People with an external locus", A0),
  thermometer: at("A thermometer does not generate", A0),
  outsourced: at("permanently outsourced", A0),
  int: at("People with an internal locus", A0),
  thermostat: at("A thermostat sets its own baseline", A0),
  cannot: at("You cannot become genuinely unbothered", A0),
  replace: at("You replace external applause", A0),
  three: at("Ask yourself three quiet questions", A0),
  q1: at("What are the standards of conduct", A0),
  q2: at("What is the work, craft, or mission", A0),
  q3: at("Where does my self-respect actually come from", A0),
  borrowed: at("self-respect cannot be borrowed", A0),
  minted: at("only minted through kept promises", A0),
  insults: at("Insults stop landing", A0),
  green: at("a blue wall green", A0),
  data: at("It is simply inaccurate data", A0),
  flattery: at("flattery stops intoxicating you", A0),
  praise: at("If someone's praise can inflate you", A0),
  basement: at("bury you in the basement", A0),
  leash: at("two ends of the exact same leash", A0),
  cheer: at("Neither the cheer nor the boo", A0),
};
const T = T4;
export const CH4_END = endOf("Neither the cheer nor the boo moves the thermostat.", A0) + 0.4;

// ================================================================= camera + Kai's walk
const FX = (i: number) => LAWS[i] + 220;
const ARRIVE = [T.l1, T.l2, T.l3, T.l4, T.l5] as const;
const KEYS: CamKey[] = [
  [CH3_END, 1.0, 960, 540],
  [T.l1 - 0.6, 1.0, 960, 540],
  [T.l1 + 0.8, 1.0, FX(0), 540],
];
for (let i = 1; i < 5; i++) {
  KEYS.push([ARRIVE[i] - 0.8, 1.0, FX(i - 1), 540], [ARRIVE[i] + 0.9, 1.0, FX(i), 540]);
}
// law 3: the tight first-person zoom, then the pull back to the ceiling corner
const L3_KEYS: CamKey[] = [
  [T.crosses - 0.2, 1.0, FX(2), 540],
  [T.crosses + 0.8, 1.35, LAWS[2] - 120, 560],
  [T.y2012 - 0.4, 1.35, LAWS[2] - 120, 560],
  [T.y2012 + 0.6, 1.0, FX(2), 540],
  [T.ceiling - 0.2, 1.0, FX(2), 540],
];
const ALL_KEYS: readonly CamKey[] = [...KEYS, ...L3_KEYS].sort((a, b) => a[0] - b[0]);
const KAI_SPOT = LAWS.map((x) => x - 120);
const kaiAt = (now: number) => {
  if (now < T.l1 + 0.8) return { x: lerp(720, KAI_SPOT[0], ease(now, T.l1 - 0.6, T.l1 + 0.8)), walk: now > T.l1 - 0.6 && now < T.l1 + 0.8 };
  for (let i = 1; i < 5; i++) {
    const a = ARRIVE[i] - 0.8;
    const b = ARRIVE[i] + 0.9;
    if (now < a) return { x: KAI_SPOT[i - 1], walk: false };
    if (now < b) return { x: lerp(KAI_SPOT[i - 1], KAI_SPOT[i], ease(now, a, b)), walk: true };
  }
  return { x: KAI_SPOT[4], walk: false };
};
const lawAt = (now: number) => ARRIVE.filter((a) => now >= a).length; // 0..5

// ================================================================= station props (world)
const Timer: React.FC<{ readonly now: number }> = ({ now }) => {
  const x = LAWS[0] - 520;
  const y = 905 - 420;
  const run = Math.max(0, now - T.roughly);
  const sec = now < T.roughly ? 90 : now >= T.most ? 3 : Math.max(0, 90 - Math.floor(run * 6));
  const k = sec / 90;
  return (
    <g>
      <rect x={x - 14} y={y + 170} width={28} height={905 - y - 170} fill="#7a4e32" stroke={PAL.ink} strokeWidth={2.2} />
      <circle cx={x} cy={y} r={180} fill={PAL.paper} stroke={PAL.ink} strokeWidth={4} />
      <path d={`M ${x} ${y} L ${x} ${y - 160} A 160 160 0 ${k > 0.5 ? 1 : 0} 1 ${x + Math.sin(k * 2 * Math.PI) * 160} ${y - Math.cos(k * 2 * Math.PI) * 160} Z`} fill="#3fc7dd" opacity={0.45} stroke="none" />
      <rect x={x - 30} y={y - 220} width={60} height={34} rx={8} fill={PAL.navy} stroke={PAL.ink} strokeWidth={2.2} />
      <Txt x={x} y={y + 40} t={`${sec}`} size={120} color={PAL.navy} />
      <Txt x={x} y={y + 100} t="seconds" size={34} color={PAL.navy} />
    </g>
  );
};
const Dials: React.FC<{ readonly now: number }> = ({ now }) => {
  const x0 = LAWS[1] - 720;
  const y0 = 905 - 560;
  const vals = [
    { l: "ANGER", v: 0.8, at: T.spike },
    { l: "EGO", v: 0.6, at: T.ego },
    { l: "HEART", v: 0.7, at: T.heart },
    { l: "DEFEND", v: 0.85, at: T.impulse },
  ];
  // a law-2 prop: it would sit cut off at the right edge, under the law-1 cards, so it appears as the camera glides over
  const show = ease(now, T.l2 - 0.8, T.l2 - 0.2);
  if (show <= 0.01) return null;
  return (
    <g opacity={show}>
      <rect x={x0} y={y0} width={440} height={400} rx={20} fill="#5c6672" stroke={PAL.ink} strokeWidth={3} />
      <rect x={x0 + 180} y={y0 + 400} width={80} height={905 - y0 - 400} fill="#4a4e69" stroke={PAL.ink} strokeWidth={2.2} />
      {vals.map((d, i) => {
        const cx = x0 + 115 + (i % 2) * 210;
        const cy = y0 + 120 + Math.floor(i / 2) * 180;
        const on = ease(now, d.at, d.at + 0.6);
        const a = Math.PI * (1 - d.v * on);
        return (
          <g key={d.l}>
            <path d={`M ${cx - 70} ${cy} A 70 70 0 0 1 ${cx + 70} ${cy} Z`} fill="#eaf4fb" stroke={PAL.ink} strokeWidth={2.2} />
            <path d={`M ${cx} ${cy} L ${cx + Math.cos(a) * 58} ${cy - Math.sin(a) * 58}`} stroke={on > 0.5 ? PAL.bad : PAL.ink} strokeWidth={5} strokeLinecap="round" />
            <Txt x={cx} y={cy + 46} t={d.l} size={30} color="#fdf6e3" />
          </g>
        );
      })}
    </g>
  );
};
/** The argument corner: a small room box seen from above-left (two tiny people), the fly on the wall. */
const Corner: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly s?: number; readonly fly?: number }> = ({ now, x, y, s = 1, fly = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 -40 L 0 -170 L 260 -40 L 0 90 Z" fill="#f2dfb4" stroke={PAL.ink} strokeWidth={2.6} />
    <path d="M -260 -40 L -260 -260 L 0 -390 L 0 -170 Z" fill="#d7eef0" stroke={PAL.ink} strokeWidth={2.6} />
    <path d="M 0 -170 L 0 -390 L 260 -260 L 260 -40 Z" fill="#cfd8ee" stroke={PAL.ink} strokeWidth={2.6} />
    {[-50, 50].map((dx, i) => (
      <g key={dx}>
        <circle cx={dx} cy={-70} r={16} fill={i ? "#e9c46a" : "#3b4256"} stroke={PAL.ink} strokeWidth={2} />
        <path d={`M ${dx - 18} -20 Q ${dx} -60 ${dx + 18} -20 Z`} fill={i ? PAL.mustard : "#3b4256"} stroke={PAL.ink} strokeWidth={2} />
      </g>
    ))}
    {fly > 0.01 && (
      <g transform={`translate(${-150 + Math.sin(now * 3) * 8} ${-300 + Math.cos(now * 4) * 6})`} opacity={fly}>
        <ellipse rx={10} ry={7} fill={PAL.ink} />
        <ellipse cx={-8} cy={-8} rx={9} ry={5} fill="#d7eef0" stroke={PAL.ink} strokeWidth={1.4} />
        <ellipse cx={8} cy={-8} rx={9} ry={5} fill="#d7eef0" stroke={PAL.ink} strokeWidth={1.4} />
      </g>
    )}
  </g>
);
const Luggage: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly label?: string }> = ({ x, y, s = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -30 -110 L -30 -140 L 30 -140 L 30 -110" stroke={PAL.ink} strokeWidth={8} fill="none" strokeLinejoin="round" />
    <rect x={-90} y={-112} width={180} height={112} rx={14} fill="#c0496a" stroke={PAL.ink} strokeWidth={2.6} />
    {label && <Txt x={0} y={-44} t={label} size={26} color={PAL.paper} />}
  </g>
);
const Thermo: React.FC<{ readonly now: number }> = ({ now }) => {
  const x = LAWS[4] - 560;
  const swing = ease(now, T.thermometer, T.thermometer + 0.5) * (1 - ease(now, T.int, T.int + 0.5));
  const level = 0.5 + 0.38 * Math.sin(now * 1.6) * swing;
  const stat = ease(now, T.int, T.int + 0.6);
  return (
    <g>
      {/* thermometer */}
      <g opacity={ease(now, T.ext - 0.3, T.ext + 0.3)}>
        <rect x={x - 34} y={905 - 640} width={68} height={460} rx={34} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.6} />
        <rect x={x - 16} y={905 - 200 - 400 * level} width={32} height={400 * level + 20} rx={16} fill={PAL.bad} stroke="none" />
        <circle cx={x} cy={905 - 170} r={52} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.6} />
        <Txt x={x} y={905 - 680} t="THERMOMETER" size={30} color={PAL.navy} />
      </g>
      {/* thermostat */}
      <g opacity={stat} transform={`translate(${x + 880} ${905 - 260})`}>
        <rect x={-130} y={-150} width={260} height={300} rx={40} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
        <circle r={95} fill="#d7eef0" stroke={PAL.ink} strokeWidth={2.6} />
        <Txt x={0} y={26} t="21°" size={80} color={PAL.teal} />
        <Txt x={0} y={-180} t="THERMOSTAT" size={30} color={PAL.navy} />
      </g>
    </g>
  );
};

const DojoView: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = kaiAt(now);
  const law = lawAt(now);
  const lit = Math.max(law - 1 + ease(now, ARRIVE[Math.max(0, law - 1)] + 0.4, ARRIVE[Math.max(0, law - 1)] + 1.2), law === 0 ? 5 * ease(now, T.fiveL, T.fiveL + 1.5) * (1 - ease(now, T.l1 - 0.6, T.l1)) : 0);
  // law 1
  const garyOn = now > T.inPerson - 0.4 && now < T.l2 - 0.6;
  const gr = { start: T.grenade + 0.1, stop: T.grenade + 1.0 };
  const hang = now > gr.stop && now < T.heat + 0.2;
  const back = ease(now, T.heat, T.heat + 0.9);
  const gx = hang ? lerp(KAI_SPOT[0] + 400, KAI_SPOT[0] + 330, 0) : lerp(KAI_SPOT[0] + 620, KAI_SPOT[0] + 330, ease(now, gr.start, gr.stop));
  const breath = win(now, T.exhale, T.watch, 0.2, 0.3);
  const replay = win(now, T.replay - 0.3, T.most + 0.3, 0.3, 0.3);
  // law 3
  const rexOn = now > T.provoked - 0.4 && now < T.results;
  // law 4
  const marcoOn = now > T.coworker - 0.4 && now < T.l5 - 0.6;
  const offer = win(now, T.luggage, T.refuse, 0.4, 0.4);
  const home = ease(now, T.refuse + 0.4, T.refuse + 2.6);
  const jab = ricochet(now, T.see + 0.4, T.see + 1.4, LAWS[3] + 450, 905 - 1.45 * 340, KAI_SPOT[3], 905 - 1.5 * 300, 280, 1);
  const fall = ease(now, T.floor - 0.2, T.floor + 0.5);
  const kaiExpr =
    law <= 1 ? (now > T.grenade && now < T.first ? "neutral" : now > T.trig && now < T.simple ? "worried" : "neutral")
      : law === 2 ? (now > T.venting && now < T.labeling ? "angry" : "neutral")
        : law === 3 ? (now > T.crosses && now < T.y2012 ? "angry" : "neutral")
          : law === 4 ? (now > T.coworker && now < T.frame ? "worried" : "happy")
            : "happy";
  return (
    <SafeShot now={now} keys={ALL_KEYS} worldW={DOJO_W}>
      <Dojo lit={lit}>
        {/* 0: the spark area (left of law 1) */}
        <Timer now={now} />
        <Dials now={now} />
        {/* law-3 prop: it would sit under the law-2 cards, so it appears as the camera glides to law 3 */}
        {now > T.l3 - 0.8 && (
          <g opacity={ease(now, T.l3 - 0.8, T.l3 - 0.2)}>
            <Corner now={now} x={LAWS[2] - 480} y={905 - 240} s={0.75} fly={ease(now, T.flies, T.flies + 0.6)} />
          </g>
        )}
        {now > T.l5 - 0.8 && (
          <g opacity={ease(now, T.l5 - 0.8, T.l5 - 0.2)}>
            <Thermo now={now} />
          </g>
        )}
        {/* law 1: Amy at the wheel while Pat buckles up */}
        {now > T.drive - 0.3 && now < T.simple && (
          <g opacity={win(now, T.drive - 0.3, T.simple - 0.3, 0.3, 0.3)}>
            <rect x={LAWS[0] + 300} y={905 - 150} width={460} height={110} rx={40} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.6} />
            <circle cx={LAWS[0] + 380} cy={905 - 30} r={34} fill={PAL.ink} />
            <circle cx={LAWS[0] + 680} cy={905 - 30} r={34} fill={PAL.ink} />
            <Amy x={LAWS[0] + 420} y={905 - 130} s={0.7} mood="alarm" light={1} arms={80} />
            <Pat x={LAWS[0] + 620} y={905 - 130} s={0.7} mood="busy" />
            <path d={`M ${LAWS[0] + 575} ${905 - 260} L ${LAWS[0] + 575 + 80 * ease(now, T.seatbelt, T.seatbelt + 1.5)} ${905 - 170}`} stroke={PAL.mustard} strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
        <Gary x={KAI_SPOT[0] + 680} y={905} scale={1.4} facing={-1} expression={back > 0.4 ? "worried" : "angry"} leftArm={14} rightArm={now > gr.start - 0.4 && now < gr.stop ? 110 : 14} sweat={back > 0.4 ? 2 : 0} opacity={garyOn ? 1 : 0} />
        {garyOn && now > gr.start && now < T.small + 1.5 && (
          <Jagged x={lerp(gx, KAI_SPOT[0] + 640, back)} y={905 - 1.5 * 430 + Math.sin(now * 2) * 6} t="You always mess this up!" size={30} rot={-4} o={1 - ease(now, T.small + 0.6, T.small + 1.4)} color={back > 0.3 ? "#f4a261" : "#e76f51"} />
        )}
        {breath > 0.01 &&
          [0, 1, 2].map((i) => {
            const u = (now * 0.8 + i / 3) % 1;
            return <circle key={i} cx={KAI_SPOT[0] + 70 + u * 60} cy={905 - 1.5 * 300 + 20} r={10 + u * 18} fill="#d7eef0" opacity={breath * (1 - u)} stroke="none" />;
          })}
        {replay > 0.01 && (
          <g opacity={replay}>
            <Remote x={KAI_SPOT[0] + 120} y={905 - 1.5 * 200} s={0.6} lit={now > T.replay + 0.3 ? 1 : -1} rot={-20} />
          </g>
        )}
        {/* law 3: Rex provokes */}
        <Rex x={KAI_SPOT[2] + 600} y={905} scale={1.4} facing={-1} expression="angry" leftArm={14} rightArm={100} opacity={rexOn ? 1 : 0} />
        {/* law 4: Marco + his luggage */}
        <Marco x={lerp(KAI_SPOT[3] + 380, KAI_SPOT[3] + 1500, home)} y={905} scale={1.4} facing={home > 0.01 ? 1 : -1} expression={now > T.coworker && now < T.frame ? "angry" : "worried"} rightArm={offer > 0.3 ? 70 : 14} walkPhase={home > 0.01 && home < 0.99 ? now * 7 : undefined} opacity={marcoOn ? 1 : 0} rightItem={offer > 0.3 || home > 0.01 ? <Luggage x={0} y={140} s={0.9} label="ANGER" /> : undefined} />
        {jab && jab.o > 0.01 && now < T.refuse && <Jagged x={jab.x} y={lerp(jab.y, 890, fall)} t="Unprofessional!" rot={lerp(jab.rot, 90, fall)} o={Math.max(jab.o, fall > 0.01 ? 1 - ease(now, T.refuse - 0.6, T.refuse) : 0)} s={jab.s} size={30} />}
        <Sparks now={now} t={T.see + 1.4} x={KAI_SPOT[3] + 250} y={905 - 1.5 * 300} />
        {/* Kai */}
        <Kai x={k.x} y={905} scale={1.5} expression={kaiExpr} walkPhase={k.walk ? now * 7 : undefined} field={law >= 4 ? ease(now, T.frame, T.frame + 1) : law >= 1 && now > T.first ? 0.5 : 0} fieldPulse={now} leftArm={law === 4 && now > T.pockets - 0.3 ? 8 : 14} rightArm={law === 4 && now > T.pockets - 0.3 ? 8 : 14} />
        {/* law 2: Lieberman, law 3: the trio, law 5: Rotter (name-tagged figures) */}
        {now > T.y2007 - 0.3 && now < T.faces && (
          <g opacity={win(now, T.y2007 - 0.3, T.faces - 0.3, 0.3, 0.3)}>
            <Scientist who="lieberman" x={KAI_SPOT[1] + 520} y={905} scale={1.35} expression="happy" rightArm={60} />
            <NameTag x={KAI_SPOT[1] + 520} y={905 - 1.35 * 470} name="MATTHEW LIEBERMAN" sub="UCLA · 2007" />
          </g>
        )}
        {now > T.y2012 - 0.3 && now < T.provoked - 0.4 && (
          <g opacity={win(now, T.y2012 - 0.3, T.provoked - 0.6, 0.3, 0.3)}>
            {(["mischkowski", "kross", "bushman"] as const).map((w, i) => (
              <Scientist key={w} who={w} x={KAI_SPOT[2] + 360 + i * 220} y={905} scale={1.2} expression="happy" />
            ))}
          </g>
        )}
        {now > T.rotter - 0.3 && now < T.ext && (
          <g opacity={win(now, T.rotter - 0.3, T.ext - 0.3, 0.3, 0.3)}>
            <Scientist who="rotter" x={KAI_SPOT[4] + 520} y={905} scale={1.35} expression="happy" rightArm={60} />
            <NameTag x={KAI_SPOT[4] + 520} y={905 - 1.35 * 470} name="JULIAN ROTTER" sub="psychologist · 1966" />
          </g>
        )}
        <HostLive now={now} x={law === 0 ? 1500 : law === 5 ? LAWS[4] + 640 : -999} y={905} scale={0.66} pose={law === 5 ? "rest" : "free"} leftArm={20} rightArm={115} pointer={law === 5 ? "up" : "point"} facing={-1} mood="happy" opacity={law === 0 || (law === 5 && now > T.cannot) ? 1 : 0} />
      </Dojo>
    </SafeShot>
  );
};

// ================================================================= overlays (screen space)
const card = (x: number, y: number, w: number, h: number) => <rect x={x} y={y} width={w} height={h} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />;
const DojoOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const intro = win(now, T.goal, T.notStop - 0.2, 0.3, 0.3);
  const gas = win(now, T.notStop, T.widen, 0.3, 0.3);
  const gap = win(now, T.widen, T.l1 - 0.4, 0.3, 0.3);
  const trig = win(now, T.email - 0.2, T.jill - 0.3, 0.3, 0.3);
  const after = win(now, T.after, T.most, 0.3, 0.3);
  const named = win(now, T.online, T.second, 0.3, 0.3);
  const calm = win(now, T.calmDown - 0.2, T.y2007 - 0.3, 0.3, 0.3);
  const study2 = win(now, T.y2007 + 1.5, T.diffV - 0.3, 0.3, 0.3);
  const vent = win(now, T.venting, T.labeling - 0.2, 0.3, 0.3);
  const blend = win(now, T.youAre, T.callOut - 0.2, 0.3, 0.3);
  const study3 = win(now, T.y2012 + 1.2, T.research - 0.3, 0.3, 0.3);
  const self = win(now, T.research, T.home3 - 0.2, 0.3, 0.3);
  const up = win(now, T.ceiling, T.l4 - 0.6, 0.4, 0.4);
  const rule = win(now, T.rule + 0.9, T.coworker - 0.2, 0.3, 0.3);
  const behind = win(now, T.font, T.frame - 0.2, 0.3, 0.3);
  const funnel = win(now, T.filter, T.magic - 0.2, 0.3, 0.3);
  const porch = win(now, T.porch - 0.3, T.see - 0.2, 0.3, 0.3);
  const study5 = win(now, T.locus - 0.3, T.ext - 0.3, 0.3, 0.3);
  const qs = win(now, T.three, T.borrowed - 0.2, 0.3, 0.3);
  const coin = win(now, T.borrowed, T.insults - 0.2, 0.3, 0.3);
  const wall = win(now, T.insults, T.flattery, 0.3, 0.3);
  const leash = win(now, T.praise, CH4_END, 0.3, 0.3);
  return (
    <g>
      {/* intro */}
      {intro > 0.01 && (
        <g opacity={intro}>
          {card(1180, 110, 640, 300)}
          <Txt x={1500} y={190} t="NOT A ROBOT" size={50} color={PAL.navy} />
          <Strike x0={1340} x1={1660} y={175} p={ease(now, T.goal + 1.2, T.goal + 1.8)} />
          <Amy x={1500} y={390} s={0.62} mood="alarm" light={pop(now, T.spark) > 0 ? 1 : 0} arms={40} o={pop(now, T.remember) > 0 ? 1 : 0} />
          <Sparks now={now} t={T.spark} x={1500} y={225} c={PAL.mustard} />
        </g>
      )}
      {gas > 0.01 && (
        <g opacity={gas}>
          {card(1180, 110, 640, 300)}
          <path d="M 1340 330 q -40 -60 0 -120 q 40 60 0 120 Z" fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2.6} />
          <Txt x={1340} y={380} t="the spark" size={34} color={PAL.navy} />
          <g transform={`translate(1640 260) rotate(${-30 * ease(now, T.gas, T.gas + 0.6)})`}>
            <rect x={-60} y={-80} width={120} height={150} rx={14} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.6} />
            <rect x={20} y={-110} width={30} height={36} fill="#5c6672" stroke={PAL.ink} strokeWidth={2.2} />
            <Txt x={0} y={10} t="GAS" size={34} color={PAL.paper} />
          </g>
          {now > T.gas + 0.4 && <path d="M 1560 160 L 1720 360 M 1720 160 L 1560 360" stroke={PAL.bad} strokeWidth={12} strokeLinecap="round" />}
        </g>
      )}
      {gap > 0.01 && (
        <g opacity={gap}>
          {card(1100, 110, 760, 260)}
          <Txt x={1230} y={300} t="HIT" size={40} color={PAL.bad} />
          <Txt x={1230 + 120 + 360 * ease(now, T.widen, T.widen + 3)} y={300} t="DECIDE" size={40} color={PAL.teal} anchor="start" />
          <path d={`M 1290 220 L 1290 200 L ${1340 + 360 * ease(now, T.widen, T.widen + 3)} 200 L ${1340 + 360 * ease(now, T.widen, T.widen + 3)} 220`} stroke={PAL.teal} strokeWidth={7} fill="none" strokeLinejoin="round" />
          <Txt x={1310 + 180 * ease(now, T.widen, T.widen + 3)} y={180} t="THE GAP" size={34} color={PAL.teal} />
        </g>
      )}
      <ActCard now={now} at={T.l1 - 0.1} out={T.trig + 0.3} n="LAW 1" title="THE 90-SECOND GAP" color={PAL.teal} />
      {trig > 0.01 && (
        <g opacity={trig}>
          {card(1180, 240, 640, 360)}
          <ListRows now={now} x={1260} y={330} gap={74} size={38} color={PAL.ink} hand rows={[
            { t: "an insulting email", at: T.email },
            { t: "a biting remark at dinner", at: T.dinner },
            { t: "a sudden cancellation", at: T.cancel },
          ]} />
          {now > T.chem && (
            <g>
              <Txt x={1500} y={560} t="adrenaline · norepinephrine" size={34} color={PAL.bad} />
            </g>
          )}
        </g>
      )}
      <PersonIntro now={now} at={T.jill - 0.1} dur={3.0} src="detach/taylor.jpg" name="JILL BOLTE TAYLOR" sub="neuroanatomist" credit="Photo: Steve Jurvetson, CC BY 2.0, via Wikimedia Commons" />
      {now > T.lifespan && now < T.after && (
        <g opacity={win(now, T.lifespan, T.after - 0.3, 0.3, 0.3)}>
          {card(1180, 250, 640, 180)}
          <Txt x={1500} y={330} t="her estimate: ~90 seconds" size={40} color={PAL.navy} />
          <Txt x={1500} y={390} t="(if you don't re-trigger it)" size={32} color={PAL.blue} font={HAND_FONT} />
        </g>
      )}
      {now > T.ninety && now < T.after && <HandCaption now={now} text="ninety seconds." start={T.ninety} end={T.ninety + 0.8} hide={T.after - 0.2} x={1500} y={560} size={80} light={false} />}
      {after > 0.01 && (
        <g opacity={after}>
          {card(1180, 240, 640, 330)}
          <ListRows now={now} x={1260} y={320} gap={70} size={38} color={PAL.ink} hand rows={[
            { t: "20 minutes later…", at: T.twenty },
            { t: "3 hours later…", at: T.twenty + 0.7 },
            { t: "3 days later…", at: T.twenty + 1.4 },
          ]} />
          {now > T.noLonger && <Txt x={1500} y={540} t="that's YOU pressing replay" size={36} color={PAL.bad} />}
        </g>
      )}
      <HandCaption now={now} text="the first three seconds" start={T.most + 0.6} end={T.most + 1.8} hide={T.simple - 0.2} x={960} y={160} size={58} light={false} />
      {now > T.pause - 0.2 && now < T.watch && (
        <g opacity={win(now, T.pause - 0.2, T.watch - 0.2, 0.3, 0.3)} transform="translate(1500 230)">
          <rect x={-170} y={-70} width={340} height={140} rx={70} fill={PAL.teal} stroke={PAL.ink} strokeWidth={3} />
          <rect x={-120} y={-36} width={22} height={72} rx={6} fill={PAL.paper} />
          <rect x={-86} y={-36} width={22} height={72} rx={6} fill={PAL.paper} />
          <Txt x={50} y={18} t="PAUSE" size={54} color={PAL.paper} />
          {now > T.inPerson && <Txt x={0} y={150} t={`${Math.min(3, 1 + Math.floor(Math.max(0, now - T.inPerson - 1) / 1.2))} …`} size={70} color={PAL.navy} />}
        </g>
      )}
      {named > 0.01 && (
        <g opacity={named}>
          {["bait", "insecurity", "bad manners"].map((w, i) => (
            <g key={w} opacity={pop(now, T.bait + i * 0.45) > 0 ? 1 : 0}>
              <rect x={700 + i * 330} y={60} width={300} height={64} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={850 + i * 330} y={104} t={w} size={36} color={PAL.navy} />
            </g>
          ))}
          {now > T.alarm5 && <Txt x={1180} y={180} t="not a five-alarm fire" size={36} color={PAL.teal} />}
          <Pat x={560} y={150} s={0.55} mood="happy" />
        </g>
      )}
      <HandCaption now={now} text="the heat bounces back" start={T.heat} end={T.heat + 1.2} hide={T.silence - 0.2} x={960} y={160} size={60} light={false} />
      <HandCaption now={now} text="unhurried silence = authority" start={T.loudest} end={T.loudest + 1.8} hide={T.l2 - 0.6} x={960} y={160} size={58} light={false} />
      <ActCard now={now} at={T.l2 - 0.1} out={T.calmDown - 0.2} n="LAW 2" title="NAME THE MECHANISM" color={PAL.blue} />
      {calm > 0.01 && (
        <g opacity={calm}>
          <g transform={`translate(1500 300) scale(${1 + 0.5 * ease(now, T.harder, T.harder + 1)})`}>
            <Jagged x={0} y={0} t="CALM DOWN!" size={38} />
          </g>
        </g>
      )}
      {study2 > 0.01 && (
        <g opacity={study2}>
          <rect x={0} y={0} width={1920} height={1080} fill="#2f3a56" opacity={0.92} stroke="none" />
          <LabCard x={960} y={60} badge="2007 · PSYCHOLOGICAL SCIENCE" title="“Putting Feelings Into Words”" line="Lieberman & colleagues · UCLA · f-MRI" w={1200} accent={PAL.blue} />
          {[
            { f: "angry", c: "#f3d8c8" },
            { f: "scared", c: "#d9cbe6" },
          ].map((c, i) => (
            <g key={c.f} opacity={pop(now, T.faces + 0.3 * i) > 0 ? 1 : 0} transform={`translate(${520 + i * 360} 520)`}>
              <rect x={-140} y={-140} width={280} height={280} rx={22} fill={c.c} stroke={PAL.ink} strokeWidth={3} />
              <circle r={80} fill="#fffaf0" stroke={PAL.ink} strokeWidth={2.6} />
              <circle cx={-26} cy={-12} r={8} fill={PAL.ink} />
              <circle cx={26} cy={-12} r={8} fill={PAL.ink} />
              {i ? <ellipse cx={0} cy={36} rx={14} ry={18} fill={PAL.ink} /> : <path d="M -30 44 Q 0 22 30 44" stroke={PAL.ink} strokeWidth={5} fill="none" />}
              <path d={i ? "M -42 -40 L -14 -30 M 42 -40 L 14 -30" : "M -42 -30 L -14 -40 M 42 -30 L 14 -40"} stroke={PAL.ink} strokeWidth={5} />
              {now > T.angry && (
                <g>
                  <rect x={-90} y={150} width={180} height={60} rx={18} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
                  <Txt x={0} y={192} t={`"${c.f}"`} size={34} color={PAL.navy} />
                </g>
              )}
            </g>
          ))}
          <Bars x={1250} y={820} h={360} bars={[
            { label: "label area", v: 0.15 + 0.8 * ease(now, T.rvlpfc, T.rvlpfc + 1.2), c: PAL.blue, tag: "rVLPFC" },
            { label: "amygdala", v: 0.9 - 0.55 * ease(now, T.dropped, T.dropped + 1.2), c: PAL.bad, tag: "alarm" },
          ]} p={[pop(now, T.lit), pop(now, T.lit)]} />
          <Src x={960} y={1030} t="Lieberman et al. · Psychological Science · 2007" p={pop(now, T.words)} />
        </g>
      )}
      {vent > 0.01 && (
        <g opacity={vent}>
          <Jagged x={1450} y={280} t="Who does he think he is?!" size={34} rot={-3} />
          {now > T.drama && <Txt x={1450} y={430} t="= DRAMA (fuel)" size={44} color={PAL.bad} />}
        </g>
      )}
      <HandCaption now={now} text="like a scientist reading an instrument panel" start={T.labeling + 0.3} end={T.labeling + 2.2} hide={T.youAre - 0.2} x={960} y={160} size={52} light={false} />
      {blend > 0.01 && (
        <g opacity={blend}>
          {card(1120, 110, 740, 420)}
          <g transform="translate(1300 360)">
            <path d="M -80 -170 L 80 -170 L 60 60 L -60 60 Z" fill="#d7eef0" stroke={PAL.ink} strokeWidth={3} opacity={0.9} />
            <rect x={-90} y={60} width={180} height={60} rx={12} fill="#5c6672" stroke={PAL.ink} strokeWidth={2.6} />
            <circle cx={0} cy={-60} r={30 + 6 * Math.sin(now * 12)} fill={PAL.bad} opacity={0.7} />
            <Txt x={0} y={160} t="inside it" size={34} color={PAL.bad} />
          </g>
          {now > T.observer && (
            <g transform="translate(1640 360)">
              <Pat x={0} y={60} s={0.75} mood="happy" />
              <Txt x={0} y={160} t="observing it" size={34} color={PAL.teal} />
            </g>
          )}
        </g>
      )}
      {now > T.tugged - 0.3 && now < T.l3 - 0.4 && (
        <g opacity={win(now, T.tugged - 0.3, T.l3 - 0.6, 0.3, 0.3)}>
          {card(1060, 120, 800, 130)}
          <Txt x={1460} y={202} t="“My approval hook just got tugged.”" size={40} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      <ActCard now={now} at={T.l3 - 0.1} out={T.crosses + 0.2} n="LAW 3" title="THE FLY ON THE WALL" color={PAL.plum} />
      <HandCaption now={now} text="gasoline for obsession" start={T.obsession} end={T.obsession + 1} hide={T.y2012} x={960} y={1010} size={58} light={false} />
      {study3 > 0.01 && (
        <g opacity={study3}>
          <rect x={0} y={0} width={1920} height={1080} fill="#2f3a56" opacity={0.92} stroke="none" />
          <LabCard x={960} y={60} badge="2012 · J. EXPERIMENTAL SOCIAL PSYCHOLOGY" title="“Flies on the Wall Are Less Aggressive”" line="Mischkowski · Kross · Bushman" w={1360} accent={PAL.plum} />
          <Bars x={760} y={860} h={380} bars={[
            { label: "immersed", v: 0.85, c: PAL.bad, tag: "anger" },
            { label: "fly on the wall", v: 0.85 - 0.4 * ease(now, T.fewer, T.fewer + 1.5), c: PAL.blue, tag: "anger" },
          ]} p={[pop(now, T.results), pop(now, T.results + 0.4)]} />
          {now > T.fewer && (
            <ListRows now={now} x={1180} y={500} gap={80} size={38} rows={[
              { t: "fewer aggressive thoughts", at: T.fewer, mark: "tick" },
              { t: "less intense anger", at: T.fewer + 1.3, mark: "tick" },
              { t: "less retaliation", at: T.fewer + 2.6, mark: "tick" },
            ]} />
          )}
        </g>
      )}
      {self > 0.01 && (
        <g opacity={self}>
          {card(1060, 110, 800, 300)}
          <Txt x={1460} y={180} t="THIRD-PERSON SELF-TALK" size={42} color={PAL.navy} />
          <Txt x={1460} y={260} t="“Okay, Alex, why is this" size={40} color={PAL.ink} font={HAND_FONT} />
          <Txt x={1460} y={316} t="bothering you?”" size={40} color={PAL.ink} font={HAND_FONT} />
          {now > T.advice && <Txt x={1460} y={380} t="≈ like advising a friend" size={34} color={PAL.teal} />}
        </g>
      )}
      {up > 0.01 && (
        <g opacity={up}>
          {card(1150, 110, 700, 520)}
          <Corner now={now} x={1500} y={480} s={0.75 - 0.25 * ease(now, T.planet - 0.4, T.planet + 1)} />
          {now > T.planet && (
            <g opacity={ease(now, T.planet, T.planet + 0.8)}>
              <circle cx={1500} cy={420} r={150} fill="#7fb3d5" stroke={PAL.ink} strokeWidth={2.6} opacity={0.35} transform={`rotate(${now * 20} 1500 420)`} />
            </g>
          )}
          {now > T.ninetyP && <Txt x={1500} y={600} t="90% looks tiny from up here" size={36} color={PAL.navy} />}
        </g>
      )}
      <HandCaption now={now} text="what would I advise a calm me?" start={T.ask + 0.6} end={T.ask + 2.2} hide={T.ninetyP} x={960} y={1010} size={52} light={false} />
      <ActCard now={now} at={T.l4 - 0.1} out={T.rule + 0.4} n="LAW 4" title="THE BOUNCE-BACK FRAME" color={PAL.coral} />
      {rule > 0.01 && (
        <g opacity={rule}>
          {card(1160, 110, 700, 180)}
          <Txt x={1510} y={190} t="“If it's aimed at me," size={40} color={PAL.ink} font={HAND_FONT} />
          <Txt x={1510} y={246} t="it must be about me.”" size={40} color={PAL.ink} font={HAND_FONT} />
          {now > T.aboutMe + 0.8 && <path d="M 1190 140 L 1830 270" stroke={PAL.bad} strokeWidth={10} strokeLinecap="round" />}
        </g>
      )}
      {behind > 0.01 && (
        <g opacity={behind}>
          {card(1160, 110, 700, 330)}
          <Txt x={1510} y={170} t="what's really in that tone?" size={36} color={PAL.navy} />
          <ListRows now={now} x={1230} y={240} gap={64} size={36} color={PAL.ink} hand rows={[
            { t: "the font size", at: T.font, mark: "cross", markAt: T.spouse },
            { t: "a fight at breakfast", at: T.spouse },
            { t: "fear of a review", at: T.review },
            { t: "20 years unregulated", at: T.years },
          ]} />
        </g>
      )}
      <HandCaption now={now} text="not a package addressed to you" start={T.packages - 0.4} end={T.packages + 0.8} hide={T.luggage} x={960} y={160} size={56} light={false} />
      <HandCaption now={now} text="loose luggage" start={T.luggage + 0.2} end={T.luggage + 1} hide={T.filter - 0.2} x={960} y={160} size={64} light={false} />
      {funnel > 0.01 && (
        <g opacity={funnel}>
          {card(1160, 100, 700, 520)}
          <Txt x={1510} y={170} t="SIGNAL vs NOISE" size={48} color={PAL.navy} />
          <path d="M 1340 220 L 1680 220 L 1560 400 L 1560 470 L 1460 470 L 1460 400 Z" fill="#d7eef0" stroke={PAL.ink} strokeWidth={3} />
          <ListRows now={now} x={1190} y={490} gap={56} size={32} color={PAL.blue} rows={[
            { t: "✓ missed deadline", at: T.deadline },
            { t: "✓ blind spot", at: T.blind },
          ]} />
          {now > T.tenP && <Txt x={1510} y={330} t="keep 10%" size={40} color={PAL.blue} />}
          <ListRows now={now} x={1530} y={490} gap={56} size={32} color={PAL.bad} rows={[
            { t: "✗ projection", at: T.noise },
            { t: "✗ bait · shame", at: T.noise + 0.8 },
          ]} />
        </g>
      )}
      {porch > 0.01 && (
        <g opacity={porch}>
          {card(1160, 110, 700, 420)}
          <rect x={1190} y={140} width={640} height={300} fill="#5d6fae" stroke="none" />
          <path d="M 1320 240 Q 1320 190 1380 196 Q 1410 150 1470 170 Q 1520 140 1560 190 Q 1610 190 1600 240 Z" fill="#7d8597" stroke={PAL.ink} strokeWidth={2.4} />
          <path d="M 1450 250 L 1430 300 L 1460 300 L 1440 350" stroke={PAL.mustard} strokeWidth={6} fill="none" opacity={0.5 + 0.5 * Math.abs(Math.sin(now * 9))} />
          <rect x={1190} y={440} width={640} height={60} fill="#c99a62" stroke={PAL.ink} strokeWidth={2.4} />
          <Txt x={1490} y={485} t="the porch" size={34} color={PAL.ink} />
          {now > T.nothing && <Txt x={1490} y={600} t="just their weather" size={48} color={PAL.teal} />}
        </g>
      )}
      <HandCaption now={now} text="hands in your pockets" start={T.pockets} end={T.pockets + 1} hide={T.refuse} x={960} y={160} size={60} light={false} />
      <HandCaption now={now} text="they carry it home" start={T.refuse + 1.2} end={T.refuse + 2.4} hide={T.l5 - 0.6} x={960} y={160} size={60} light={false} />
      <ActCard now={now} at={T.l5 - 0.1} out={T.structural + 1.2} n="LAW 5" title="AN INTERNAL THERMOSTAT" color={PAL.sage} />
      {study5 > 0.01 && (
        <g opacity={study5}>
          {card(640, 50, 640, 150)}
          <Txt x={960} y={112} t="LOCUS OF CONTROL" size={44} color={PAL.navy} />
          <Txt x={960} y={170} t="internal vs external · 1966" size={32} color={PAL.blue} />
        </g>
      )}
      <HandCaption now={now} text="outsourced" start={T.outsourced} end={T.outsourced + 0.8} hide={T.int} x={960} y={160} size={60} light={false} />
      {now > T.replace - 0.2 && now < T.three && (
        <g opacity={win(now, T.replace - 0.2, T.three - 0.2, 0.3, 0.3)}>
          {card(1180, 110, 660, 200)}
          <Txt x={1510} y={190} t="applause" size={44} color={PAL.bad} />
          <Strike x0={1420} x1={1600} y={176} p={ease(now, T.replace + 0.6, T.replace + 1.1)} />
          <Txt x={1510} y={260} t="→ private non-negotiables" size={38} color={PAL.teal} />
        </g>
      )}
      {qs > 0.01 && (
        <g opacity={qs}>
          {card(1200, 80, 660, 340)}
          <ListRows now={now} x={1230} y={160} gap={100} size={32} color={PAL.ink} hand rows={[
            { t: "1 · What standards do I keep?", at: T.q1 },
            { t: "2 · What am I building?", at: T.q2 },
            { t: "3 · Where does my self-respect come from?", at: T.q3 },
          ]} />
        </g>
      )}
      {coin > 0.01 && (
        <g opacity={coin} transform={`translate(1500 270) scale(${0.55 + 0.35 * ease(now, T.minted, T.minted + 0.6)})`}>
          <circle r={150} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={4} />
          <circle r={120} fill="none" stroke="#c9a23a" strokeWidth={6} />
          <Txt x={0} y={-10} t="KEPT" size={56} color={PAL.ink} />
          <Txt x={0} y={50} t="PROMISE" size={44} color={PAL.ink} />
        </g>
      )}
      {wall > 0.01 && (
        <g opacity={wall}>
          <rect x={1200} y={80} width={620} height={340} rx={20} fill="#457b9d" stroke={PAL.ink} strokeWidth={3} />
          <Jagged x={1510} y={220} t="That wall is GREEN!" size={34} rot={-4} />
          {now > T.data && <Txt x={1510} y={380} t="inaccurate data" size={40} color={PAL.paper} />}
        </g>
      )}
      {leash > 0.01 && (
        <g opacity={leash}>
          {card(1200, 110, 660, 300)}
          <rect x={1230} y={200} width={200} height={74} rx={24} fill={PAL.teal} stroke={PAL.ink} strokeWidth={2.6} />
          <Txt x={1330} y={250} t="PRAISE" size={40} color={PAL.paper} />
          <rect x={1630} y={200} width={200} height={74} rx={24} fill={PAL.bad} stroke={PAL.ink} strokeWidth={2.6} />
          <Txt x={1730} y={250} t="CRITICISM" size={36} color={PAL.paper} />
          {now > T.leash && <path d={`M 1430 237 Q 1530 ${300 + 20 * Math.sin(now * 3)} 1630 237`} stroke="#d63b2a" strokeWidth={8} fill="none" />}
          {now > T.leash && <Txt x={1530} y={370} t="one leash" size={44} color={PAL.navy} />}
        </g>
      )}
    </g>
  );
};
const viewDojo = (now: number) => (
  <g>
    <DojoView now={now} />
    <DojoOverlay now={now} />
  </g>
);

// the Pier ends without a fill: ch4 opens with a short cream veil over the dojo.
const Open: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = 1 - ease(now, CH3_END, CH3_END + 0.6);
  return (
    <g>
      {viewDojo(now)}
      {k > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#f7ecd6" opacity={k} />}
    </g>
  );
};
export const CH4_SCENES = [mkScene("Act4-Laws", CH3_END, CH4_END, Open)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH4_SFX: SfxCue[] = [
  t(CH3_END + 0.1, "whoosh-soft"),
  t(T.goal + 1.2, "marker"),
  t(T.spark, "neuron-zap"),
  t(T.notStop, "swipe"),
  t(T.gas + 0.4, "pop"),
  t(T.widen, "whoosh-soft"),
  t(T.fiveL, "sparkle-twinkle"),
  t(T.l1 - 0.6, "footsteps"),
  t(T.l1 - 0.1, "swipe"),
  t(T.email, "pop-small"),
  t(T.dinner, "pop-small"),
  t(T.cancel, "pop-small"),
  t(T.chem, "drip"),
  t(T.jill - 0.1, "camera-shutter"),
  t(T.roughly, "clock-tick"),
  t(T.ninety, "ding"),
  t(T.twenty, "click"),
  t(T.twenty + 0.7, "click"),
  t(T.twenty + 1.4, "click"),
  t(T.replay + 0.3, "click"),
  t(T.drive - 0.3, "car-zoom", 0.5),
  t(T.seatbelt, "click"),
  t(T.pause - 0.2, "pop"),
  t(T.exhale, "whoosh-soft"),
  t(T.grenade + 0.1, "whoosh"),
  t(T.online, "ding"),
  t(T.bait, "pop-small"),
  t(T.bait + 0.45, "pop-small"),
  t(T.bait + 0.9, "pop-small"),
  t(T.heat, "boing"),
  t(T.loudest, "marker"),
  t(T.l2 - 0.8, "footsteps"),
  t(T.l2 - 0.1, "swipe"),
  t(T.calmDown, "pop"),
  t(T.y2007 - 0.3, "pop-small"),
  t(T.y2007 + 1.5, "whoosh-soft"),
  t(T.faces, "pop-small"),
  t(T.lit, "neuron-zap"),
  t(T.angry, "click"),
  t(T.rvlpfc, "ding"),
  t(T.dropped, "power-down"),
  t(T.venting, "pop"),
  t(T.drama, "marker"),
  t(T.spike, "clock-tick"),
  t(T.ego, "clock-tick"),
  t(T.heart, "clock-tick"),
  t(T.impulse, "clock-tick"),
  t(T.youAre, "swipe"),
  t(T.observer, "sparkle-twinkle"),
  t(T.tugged, "marker"),
  t(T.l3 - 0.8, "footsteps"),
  t(T.l3 - 0.1, "swipe"),
  t(T.crosses + 0.2, "whoosh"),
  t(T.obsession, "marker"),
  t(T.y2012 + 1.2, "whoosh-soft"),
  t(T.flies, "pop-small"),
  t(T.results, "pop"),
  t(T.fewer, "click"),
  t(T.fewer + 1.3, "click"),
  t(T.fewer + 2.6, "click"),
  t(T.research, "swipe"),
  t(T.ceiling, "whoosh"),
  t(T.planet, "heavenly-shimmer"),
  t(T.ninetyP, "pop-small"),
  t(T.l4 - 0.8, "footsteps"),
  t(T.l4 - 0.1, "swipe"),
  t(T.aboutMe + 0.8, "pop"),
  t(T.coworker, "pop-small"),
  t(T.spouse, "click"),
  t(T.review, "click"),
  t(T.years, "click"),
  t(T.luggage, "clank"),
  t(T.filter, "swipe"),
  t(T.deadline, "ding"),
  t(T.noise, "pop-small"),
  t(T.porch - 0.3, "rain", 0.4),
  t(T.nothing, "sparkle-twinkle"),
  t(T.see + 0.4, "whoosh-soft"),
  t(T.see + 1.4, "pop"),
  t(T.floor, "splat"),
  t(T.refuse + 0.4, "footsteps"),
  t(T.l5 - 0.8, "footsteps"),
  t(T.l5 - 0.1, "swipe"),
  t(T.rotter - 0.3, "pop-small"),
  t(T.thermometer, "squeak"),
  t(T.int, "ding"),
  t(T.replace + 0.6, "marker"),
  t(T.q1, "pop-small"),
  t(T.q2, "pop-small"),
  t(T.q3, "pop-small"),
  t(T.minted, "clink"),
  t(T.insults, "swipe"),
  t(T.data, "pop"),
  t(T.praise, "swipe"),
  t(T.leash, "whoosh-soft"),
  t(T.cheer, "heavenly-shimmer"),
];
