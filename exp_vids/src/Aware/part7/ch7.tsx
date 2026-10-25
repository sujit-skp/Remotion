// Story 08 · Part 7: "Robert Freedman, Lawrence Adler" → "…Others are way off."
// (PART6_END 1055.11 → PART7_END 1239.18). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 390–455).
//  A  GATE HISTORY (same P50 lab as Part 6's end, no cut): Freedman + Adler name cards (no free photos on Commons, searched
//     2026-10-24), EARLY 1980s · COLORADO, the Adler/Freedman card, second peak stays tall; an animal-studies board:
//     HIPPOCAMPUS + ALPHA-7 NICOTINIC RECEPTOR; "you don't need a diagnosis" → the second peak creeps up a little.
//  B  ZABELINA 2015 (lab, new volunteer, a shelf of creative work): name card, card, the second peak rises, gold ideas leak out.
//  C  BALANCE (Part 2 callback): gold constellation vs grey noise on one LEAKY GATE beam; SAME GIFT · SAME PRICE wobble.
//  D  ICE WATER 1993 (Lab ice): hand in the bucket, 2 MIN, card 9 OF 10, peak rises then sinks halfway (≈30 MIN).
//  E  RESTAURANT: Ethan's battery drops while the sound rings round him grow; "opens wider when you need it closed".
//  F  SKIT 4 (bubbles): Ethan at a table vs the Brain at a mixing desk in studio headphones; CROUTON fader goes up.
//  G  MISOPHONIA: chewing · pen click · breathing icons, 2017 · NEWCASTLE & UCL, Kumar + Griffiths name cards, card 20 vs 22.
//  H  INSULA: brain with the anterior insula glowing, heart + sweat icons rise; couch-thread callback; FACES · SOUNDS · BODY.
//  I  BEDROOM: GATE OPEN · MIRROR ON · ALARM: DANGER, Ethan home → lamp off → in bed; radar dish turns to point at his chest;
//     OLD ALARM door: PART 2: INSIDE; close-up: HEART · STOMACH · BREATH light one by one.
//  J  INTEROCEPTION card; two people, one with a faint heart, one with a bright one.
//  K  HEARTBEAT COUNTING: a volunteer counts silently, hidden monitor, YOUR COUNT 31 · REAL 40 (example) → a row of five
//     people with accuracy bars (illustration).
// Facts (review.md): Adler, Freedman et al. 1982; Freedman et al. 1987 (schizophrenia, P50); hippocampus (animal studies) +
// α7 nicotinic receptor as background; Zabelina et al. 2015 Neuropsychologia (real-world creative achievement ↔ leakier P50
// gating); Johnson & Adler 1993 Biological Psychiatry (2 min ice water, 9 of 10 weaker, partly back within ~30 min);
// Kumar et al. 2017 Current Biology (20 vs 22; anterior insula, heart rate, skin response). Bazi in every scene.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART6_END } from "../part6/ch6";
import { BrainSide } from "../part3/ch3";
import { Chip, NameTagPop, Speech, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, Guest, Lena, PAL, Sarah } from "../lib/cast";
import { HostLive } from "../lib/host";
import { DoorIcon, InsidePanel } from "../lib/panels";
import { BEDROOM, Bedroom, Chair, Couch, Desk, EegCap, FEET, LAB, Lab, Monitor, REST, REST_W, Restaurant, SkitSet, Table } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const seatHead = (s: number) => FEET - 248 * s;
const headY = (s: number) => FEET - 318 * s;

export const PART7_START = PART6_END;
const A0 = PART7_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 4)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  freedman: at("Robert Freedman", A0),
  adler: at("Lawrence Adler", A0),
  early80s: at("from the early 1980s", A0),
  schizo: at("people with schizophrenia", A0),
  staysBig: at("often stays big", A0),
  animal: at("Animal studies traced", A0),
  hippo: at("to the hippocampus", A0),
  nicotine: at("responds to nicotine", A0),
  matters: at("But here's what matters", A0),
  diagnosis: at("You don't need a diagnosis", A0),
  leak: at("to leak a little", A0),
  y2015: at("In 2015", A0),
  zabelina: at("Darya Zabelina", A0),
  creativity: at("compared it with their creativity", A0),
  achieve: at("more real-world creative achievements", A0),
  leakier: at("had leakier gates", A0),
  through: at("More of the second click got through", A0),
  authors: at("The authors suggest", A0),
  outside: at("outside the focus of attention", A0),
  carson: at("Carson's open filter", A0),
  gift: at("Same gift", A0),
  price: at("Same price", A0),
  stress: at("And stress makes the gate leak more", A0),
  y1993: at("In 1993", A0),
  johnson: at("Johnson and Adler", A0),
  ice: at("hold a hand in ice water", A0),
  painful: at("Painful, and stressful", A0),
  afterwards: at("Afterwards, the gating got weaker", A0),
  nine: at("nine of the ten", A0),
  partly: at("It came partly back", A0),
  noisy: at("a noisy room feels louder", A0),
  tired: at("when you're tired", A0),
  wider: at("opens wider exactly", A0),
  closed: at("when you need it closed", A0),
  sounds: at("certain sounds go even further", A0),
  y2017: at("In 2017", A0),
  kumar: at("Sukhbinder Kumar", A0),
  griffiths: at("Tim Griffiths", A0),
  miso: at("scanned people with misophonia", A0),
  chewing: at("like chewing or breathing", A0),
  trigger: at("When they heard their trigger sounds", A0),
  fired: at("anterior insula fired", A0),
  heart: at("Their heart rate and sweating", A0),
  again: at("The anterior insula again", A0),
  sarah: at("turned Sarah's mood", A0),
  notEvery: at("Not every aware person", A0),
  thread: at("the common thread", A0),
  bigDeal: at("as if they were a big deal", A0),
  gateOpen: at("So the gate is open", A0),
  mirrorOn: at("the mirror is on", A0),
  alarmTuned: at("the alarm is tuned for danger", A0),
  home: at("Ethan finally gets home", A0),
  lights: at("turns off the lights", A0),
  bed: at("lies in bed", A0),
  silence: at("Silence", A0),
  turns: at("the radar turns around", A0),
  pointsAt: at("points at him", A0),
  lying: at("Lying there", A0),
  heartbeat: at("notices his heartbeat", A0),
  flutter: at("a flutter in his stomach", A0),
  breathing: at("Then his breathing", A0),
  noticing: at("Noticing what's going on inside", A0),
  interoception: at("Interoception", A0),
  better: at("much better at it than others", A0),
  classic: at("a classic way to test it", A0),
  sitStill: at("Sit still", A0),
  count: at("count your heartbeats in your head", A0),
  compare: at("compare with the real number", A0),
  close: at("Some people get remarkably close", A0),
  wayOff: at("Others are way off", A0),
  wayOffEnd: endOf("Others are way off", A0),
  next: at("In 2004", A0),
};
export const PART7_END = (T.wayOffEnd + T.next) / 2;

const B1 = T.y2015 - 0.3; // Zabelina lab
const B2 = T.authors - 0.3; // balance
const B3 = T.stress - 0.3; // ice water
const B4 = T.noisy - 0.3; // restaurant
const B5 = SKIT.start - 0.3; // skit 4
const B6 = SKIT.end + 0.25; // misophonia sounds
const B7 = T.trigger - 0.3; // insula
const B8 = T.gateOpen - 0.3; // bedroom
const B9 = T.noticing - 0.3; // interoception
const B10 = T.classic - 0.3; // heartbeat counting
const B11 = T.close - 0.3; // five people

const Wipe: React.FC<{ readonly now: number; readonly at: number; readonly x: number; readonly y: number; readonly color: string; readonly from: React.ReactNode; readonly to: React.ReactNode }> = ({
  now,
  at: t,
  x,
  y,
  color,
  from,
  to,
}) =>
  now < t + 0.4 ? (
    <MatchFill now={now} start={t} dur={0.4} x={x} y={y} r0={60} color={color} from={from} />
  ) : (
    <MatchFill now={now} start={t + 0.4} dur={0.5} x={960} y={60} r0={40} color={color} mode="reveal" to={to} />
  );
const wrap = (text: string) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= 24) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
/** The second P50 peak on the lab monitor, in frame coordinates (Lab eeg/ice: Monitor at LAB.monitor, w 420, h 250). */
const PEAK2 = { x: LAB.monitor - 210 + 270, y: FEET - 70 - 250 - 14 + 170 };
const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number }> = ({ x, y, cells }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-70} y={-26} width={140} height={52} rx={10} fill={PAL.paper} strokeWidth={3} />
    <rect x={70} y={-10} width={10} height={20} rx={3} fill={INK} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-62 + i * 32} y={-18} width={26} height={36} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
    ))}
  </g>
);
/** Small heart icon, centre (x, y). */
export const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly fill?: string; readonly opacity?: number }> = ({ x, y, s = 1, fill = PAL.bad, opacity = 1 }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 0 18 C -30 -4 -28 -26 -14 -28 C -6 -29 -1 -22 0 -16 C 1 -22 6 -29 14 -28 C 28 -26 30 -4 0 18 Z"
    fill={fill}
    opacity={opacity}
    {...O}
  />
);
const Drop: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -24 Q 18 0 14 10 Q 8 22 0 22 Q -8 22 -14 10 Q -18 0 0 -24 Z" fill={PAL.sky} {...O} />
);

// ================================================================ A · the gate's history (same lab as Part 6's end)
const VOL = LAB.chair;
const LAB_BG = "#e6eefb";
const HippoBoard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = win(now, T.animal - 0.1, T.matters - 0.3, 0.4, 0.4);
  if (p <= 0.01) return null;
  const glow = smooth(ramp(now, T.hippo, T.hippo + 0.6));
  const rec = popAt(now, T.nicotine);
  return (
    <g opacity={p}>
      <rect x={560} y={40} width={900} height={400} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
      <Txt x={1010} y={92} t="ANIMAL STUDIES" size={28} color="#7d8796" />
      {/* brain from the side, the hippocampus curled deep inside */}
      <g transform="translate(800 250)" {...O}>
        <path d="M -170 40 Q -190 -70 -90 -110 Q 0 -150 90 -110 Q 180 -70 170 20 Q 160 80 90 90 L 40 90 L 40 130 L 10 130 L 10 90 L -110 90 Q -165 80 -170 40 Z" fill="#f2b8c8" />
        <path d="M -110 -40 Q -60 -70 -20 -40 M 20 -80 Q 60 -50 110 -70 M -120 30 Q -70 10 -30 30" fill="none" stroke="#c07a8c" />
        {glow > 0.01 && <ellipse cx={10} cy={40} rx={70 + 10 * glow} ry={34 + 6 * glow} fill="#ffe58a" opacity={0.55 * glow} stroke="none" />}
        <path d="M -40 30 Q -10 10 30 22 Q 62 34 54 58 Q 44 76 22 64" fill="none" stroke={glow > 0.5 ? PAL.orange : "#c07a8c"} strokeWidth={14} />
      </g>
      <Chip x={800} y={400} t="HIPPOCAMPUS" p={popAt(now, T.hippo)} size={26} fill={PAL.mustard} />
      {/* a receptor in the cell's skin */}
      {rec > 0.01 && (
        <g opacity={Math.min(1, rec * 1.5)}>
          <path d="M 1010 250 L 1100 250" stroke={INK} strokeWidth={4} markerEnd="" />
          <path d="M 1092 240 L 1106 250 L 1092 260" fill="none" stroke={INK} strokeWidth={4} />
          <g transform={`translate(1240 250) scale(${Math.min(1.08, rec)})`} {...O}>
            <rect x={-110} y={10} width={220} height={36} fill="#f7d9b0" />
            <rect x={-46} y={-60} width={30} height={120} rx={12} fill={PAL.teal} />
            <rect x={16} y={-60} width={30} height={120} rx={12} fill={PAL.teal} />
            <circle cx={0} cy={-84} r={14} fill={PAL.mustard} />
          </g>
          <Txt x={1240} y={360} t="ALPHA-7 NICOTINIC" size={26} color={PAL.navy} />
          <Txt x={1240} y={396} t="RECEPTOR" size={26} color={PAL.navy} />
        </g>
      )}
    </g>
  );
};
const GateLabView: React.FC<{ readonly now: number }> = ({ now }) => {
  // second peak: Part 6's small one → stays tall (schizophrenia) → back down → creeps up a little (no diagnosis needed)
  const tall = smooth(ramp(now, T.staysBig - 0.2, T.staysBig + 0.6));
  const back = smooth(ramp(now, T.matters, T.matters + 0.6));
  const creep = smooth(ramp(now, T.leak, T.leak + 1.0));
  const second = lerp(lerp(0.3, 0.9, tall), 0.3, back) + 0.25 * creep;
  const hy = seatHead(1.35);
  const p6 = 1 - ramp(now, A0, A0 + 0.4); // Part 6's labels leave
  return (
    <g>
      <Lab mode="eeg" second={second} />
      <Guest n={2} x={VOL} y={FEET} scale={1.35} sitting facing={1} expression="neutral" leftArm={14} rightArm={14} />
      <EegCap hx={VOL} hy={hy} r={44 * 1.35} />
      <Chip x={LAB.monitor} y={420} t="P50 · ~50 ms after each click" p={p6} size={24} fill={PAL.mustard} />
      <Chip x={LAB.monitor} y={FEET + 70} t="2nd wave: much smaller" p={p6} size={24} color={PAL.blue} />
      <Chip x={LAB.monitor} y={FEET + 70} t="2nd wave often stays big" p={popAt(now, T.staysBig) * (1 - back)} size={24} color={PAL.bad} />
      <Chip x={LAB.monitor} y={FEET + 70} t="it can leak a little" p={popAt(now, T.leak)} size={24} color={PAL.orange} />
      <HostLive now={now} x={300} y={FEET} scale={0.6} facing={1} pose="free" rightArm={28} leftArm={100} pointer="up" mood={now >= T.diagnosis ? "happy" : "thinking"} />
    </g>
  );
};
const GateLabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tags = 1 - smooth(ramp(now, T.schizo - 0.5, T.schizo - 0.1));
  const card = win(now, T.schizo, T.animal - 0.3, 0.4, 0.4);
  return (
    <AbsoluteFill>
      <Svg>
        <GateLabView now={now} />
        {/* Part 6's last caption + chip, fading as Part 7 starts (same pixels at the seam) */}
        <HandCaption now={now} text="sensory gating" start={A0 - 5} end={A0 - 4} hide={A0 + 0.4} x={960} y={140} size={64} light={false} />
        <Chip x={960} y={220} t="A GATE THAT CLOSES ON REPEATS" p={1 - ramp(now, A0, A0 + 0.4)} size={28} fill={PAL.skyLight} color={PAL.navy} />
        <g opacity={tags}>
          <NameTagPop now={now} at={T.freedman} x={760} y={230} name="Robert Freedman" sub="Colorado" />
          <NameTagPop now={now} at={T.adler} x={1220} y={230} name="Lawrence Adler" sub="Colorado" />
        </g>
        <EraBadge text="EARLY 1980s · COLORADO" pop={win(now, T.early80s, T.animal - 0.3, 0.4, 0.4)} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={1100} y={150} w={1000} badge="ADLER, FREEDMAN ET AL. 1982 · FREEDMAN ET AL. 1987" title="P50 gating in schizophrenia" line="the second wave often stays big" accent={PAL.plum} />
          </g>
        )}
        <HippoBoard now={now} />
        <HandCaption now={now} text="no diagnosis needed" start={T.diagnosis + 0.3} end={T.diagnosis + 1.6} x={960} y={180} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Zabelina 2015: creative people, leakier gates
const ArtShelf: React.FC = () => (
  <g {...O}>
    <rect x={330} y={FEET - 230} width={300} height={230} fill={PAL.wood} />
    <path d={`M 330 ${FEET - 120} L 630 ${FEET - 120}`} />
    {/* a painting on an easel-back, a book, a little trophy */}
    <rect x={350} y={FEET - 430} width={170} height={200} rx={6} fill={PAL.paper} strokeWidth={3} />
    <circle cx={400} cy={FEET - 370} r={26} fill={PAL.mustard} />
    <path d={`M 360 ${FEET - 250} L 420 ${FEET - 320} L 460 ${FEET - 280} L 510 ${FEET - 340} L 510 ${FEET - 250} Z`} fill={PAL.sage} />
    <rect x={540} y={FEET - 300} width={70} height={70} rx={4} fill={PAL.coral} />
    <path d={`M 575 ${FEET - 300} L 575 ${FEET - 230}`} />
    <path d={`M 380 ${FEET - 190} Q 380 ${FEET - 140} 420 ${FEET - 140} Q 460 ${FEET - 140} 460 ${FEET - 190} Z`} fill={PAL.mustard} />
    <rect x={408} y={FEET - 140} width={24} height={20} fill={PAL.mustard} />
    <rect x={500} y={FEET - 210} width={100} height={90} rx={4} fill={PAL.sky} />
    <path d={`M 520 ${FEET - 185} L 580 ${FEET - 185} M 520 ${FEET - 165} L 570 ${FEET - 165}`} />
  </g>
);
const ZabView: React.FC<{ readonly now: number }> = ({ now }) => {
  const second = lerp(0.3, 0.78, smooth(ramp(now, T.leakier - 0.1, T.leakier + 0.8)));
  const hy = seatHead(1.35);
  const ideas = ramp(now, T.through, T.through + 6);
  return (
    <g>
      <Lab mode="eeg" second={second} />
      <ArtShelf />
      <Guest n={4} x={VOL} y={FEET} scale={1.35} sitting facing={1} expression={now >= T.leakier ? "happy" : "neutral"} leftArm={14} rightArm={14} />
      <EegCap hx={VOL} hy={hy} r={44 * 1.35} />
      {/* gold ideas float out of the leaky second peak */}
      {ideas > 0.001 &&
        [0, 1, 2, 3, 4].map((k) => {
          const u = (ideas * 3 + k / 5) % 1;
          if (ideas * 3 < k / 5) return null;
          return <circle key={k} cx={PEAK2.x + Math.sin((u + k) * 5) * 30 - u * 120} cy={PEAK2.y - 130 - u * 220} r={12} fill="#f2c14e" stroke={INK} strokeWidth={1.6} opacity={1 - u} />;
        })}
      <Chip x={LAB.monitor} y={FEET + 70} t="more of click 2 gets through" p={popAt(now, T.through)} size={24} color={PAL.orange} />
      <HostLive now={now} x={1230} y={FEET} scale={0.55} facing={-1} pose={now >= T.creativity ? "free" : "hips"} rightArm={now >= T.creativity ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.leakier ? "surprised" : "happy"} />
    </g>
  );
};
const ZabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={960} y={300} color={LAB_BG} from={<GateLabView now={B1} />} to={<ZabView now={now} />} />
        <EraBadge text="2015 · NORTHWESTERN" pop={win(now, T.y2015 + 0.3, T.achieve - 0.3, 0.4, 0.4)} />
        <g opacity={1 - smooth(ramp(now, T.achieve - 0.5, T.achieve - 0.1))}>
          <NameTagPop now={now} at={T.zabelina} x={960} y={240} name="Darya Zabelina" sub="Northwestern University" />
        </g>
        {now >= T.achieve - 0.1 && (
          <g opacity={smooth(ramp(now, T.achieve - 0.1, T.achieve + 0.3))}>
            <LabCard x={1000} y={40} w={1060} badge="ZABELINA ET AL. 2015 · NEUROPSYCHOLOGIA" title="More creative achievement → leakier gate" line="things people actually made and were recognized for" accent={PAL.mustard} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the balance again: same gift, same price
const BAL_BG = "#fff1dc";
const BAL = { x: 960, y: 330, half: 380, chain: 260 };
const BalanceView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const wob = win(now, T.gift - 0.1, B3, 0.3, 0.3);
  const tilt = wob * 5 * Math.sin((now - T.gift) * 5);
  const tr = (tilt * Math.PI) / 180;
  const endL = { x: BAL.x - BAL.half * Math.cos(tr), y: BAL.y - BAL.half * Math.sin(tr) };
  const endR = { x: BAL.x + BAL.half * Math.cos(tr), y: BAL.y + BAL.half * Math.sin(tr) };
  const panL = { x: endL.x, y: endL.y + BAL.chain };
  const panR = { x: endR.x, y: endR.y + BAL.chain };
  const gold = smooth(ramp(now, T.outside - 0.2, T.outside + 1.0));
  const grey = smooth(ramp(now, T.carson, T.carson + 1.0));
  const STAR = [[-70, -40], [-30, -90], [20, -60], [70, -100], [10, -20], [60, -40]] as const;
  return (
    <g>
      <rect x={-80} y={-80} width={2080} height={860} fill={BAL_BG} stroke="none" />
      <rect x={-80} y={780} width={2080} height={380} fill="#e8c9a0" stroke="none" />
      <path d="M -80 780 L 2000 780" {...O} />
      <g {...O}>
        <path d={`M ${BAL.x - 120} ${FEET} L ${BAL.x + 120} ${FEET} L ${BAL.x + 60} ${FEET - 40} L ${BAL.x - 60} ${FEET - 40} Z`} fill={PAL.woodDark} />
        <rect x={BAL.x - 12} y={BAL.y} width={24} height={FEET - 40 - BAL.y} fill={PAL.wood} />
        <path d={`M ${endL.x} ${endL.y} L ${endR.x} ${endR.y}`} stroke={INK} strokeWidth={18} />
        <path d={`M ${endL.x} ${endL.y} L ${endR.x} ${endR.y}`} stroke={PAL.mustard} strokeWidth={13} />
        <circle cx={BAL.x} cy={BAL.y} r={18} fill={PAL.woodDark} />
        {[
          [endL, panL],
          [endR, panR],
        ].map(([e, p], i) => (
          <g key={i}>
            <path d={`M ${e.x} ${e.y} L ${p.x - 110} ${p.y} M ${e.x} ${e.y} L ${p.x + 110} ${p.y}`} strokeWidth={2.4} fill="none" />
            <path d={`M ${p.x - 140} ${p.y} Q ${p.x} ${p.y + 70} ${p.x + 140} ${p.y} Z`} fill="#c0c6cf" />
          </g>
        ))}
      </g>
      <Chip x={BAL.x} y={BAL.y - 70} t="LEAKY GATE" p={popAt(now, B2 + 0.9)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      {/* left pan: gold ideas from outside the focus */}
      {gold > 0.01 && (
        <g opacity={gold}>
          {STAR.map(([dx, dy], i) => (
            <g key={i}>
              {i > 0 && <path d={`M ${panL.x + STAR[i - 1][0]} ${panL.y + STAR[i - 1][1]} L ${panL.x + dx} ${panL.y + dy}`} stroke="#e9b949" strokeWidth={4} />}
              <circle cx={panL.x + dx} cy={panL.y + dy} r={11} fill="#f2c14e" stroke={INK} strokeWidth={1.6} />
            </g>
          ))}
        </g>
      )}
      <Chip x={panL.x} y={panL.y + 100} t="IDEAS FROM OUTSIDE THE FOCUS" p={popAt(now, T.outside)} size={24} fill={PAL.mustard} />
      {/* right pan: grey noise */}
      {grey > 0.01 &&
        Array.from({ length: 18 }, (_, i) => {
          const fall = Math.min(1, Math.max(0, grey * 1.5 - (i % 6) * 0.08));
          const tx = panR.x + ((i * 37) % 180) - 90;
          const ty = panR.y - 22 - Math.floor(i / 6) * 20 - ((i * 13) % 10);
          return <circle key={i} cx={tx + Math.sin(f / 5 + i) * 1.5} cy={lerp(ty - 200, ty, fall)} r={11} fill="#b8bec7" stroke={INK} strokeWidth={1.6} />;
        })}
      <Chip x={panR.x} y={panR.y + 100} t="NOISE" p={popAt(now, T.carson)} size={26} color="#5c6672" fill="#d9dde3" />
      <Chip x={panL.x} y={170} t="SAME GIFT" p={popAt(now, T.gift)} size={34} fill={PAL.mustard} />
      <Chip x={panR.x} y={170} t="SAME PRICE" p={popAt(now, T.price)} size={34} color={PAL.paper} fill={PAL.bad} />
      <Chip x={BAL.x} y={1010} t="CARSON 2003: AN OPEN FILTER" p={popAt(now, T.carson)} size={24} />
      <HostLive now={now} x={1760} y={FEET} scale={0.62} facing={-1} pose={now >= T.outside ? "free" : "hips"} rightArm={now >= T.outside ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.price ? "worried" : "happy"} />
    </g>
  );
};
const BalanceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={PEAK2.x} y={PEAK2.y} color={BAL_BG} from={<ZabView now={B2} />} to={<BalanceView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · ice water 1993
const IceView: React.FC<{ readonly now: number }> = ({ now }) => {
  const up = smooth(ramp(now, T.nine - 0.2, T.nine + 0.6));
  const down = smooth(ramp(now, T.partly, T.partly + 1.0));
  const second = lerp(0.3, 0.85, up) - 0.3 * down;
  const hy = seatHead(1.35);
  const hurt = now >= T.ice + 0.3 && now < T.afterwards;
  return (
    <g>
      <Lab mode="ice" second={second} />
      <Guest n={5} x={VOL} y={FEET} scale={1.35} sitting facing={1} expression={hurt ? "worried" : "neutral"} sweat={now >= T.painful ? 2 : 0} leftArm={14} rightArm={now >= T.ice + 0.3 ? 62 : 14} />
      <EegCap hx={VOL} hy={hy} r={44 * 1.35} />
      <g {...O}>
        <rect x={VOL + 180} y={FEET - 250} width={140} height={44} fill="#d7eef0" />
        {[0, 1, 2].map((k) => (
          <rect key={k} x={VOL + 196 + k * 38} y={FEET - 272 + (k % 2) * 8} width={30} height={30} rx={6} fill={PAL.paper} transform={`rotate(${k * 14 - 10} ${VOL + 211 + k * 38} ${FEET - 257})`} />
        ))}
      </g>
      <Chip x={VOL + 250} y={FEET - 330} t="2 MIN" p={win(now, T.ice + 0.5, T.afterwards - 0.2, 0.3, 0.3)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={LAB.monitor} y={FEET + 70} t="weaker gate" p={popAt(now, T.nine) * (1 - down)} size={24} color={PAL.bad} />
      <Chip x={LAB.monitor} y={FEET + 70} t="partly back · ≈30 min" p={popAt(now, T.partly)} size={24} color={PAL.teal} />
      <HostLive now={now} x={300} y={FEET} scale={0.6} facing={1} pose={now >= T.johnson ? "free" : "hips"} rightArm={28} leftArm={now >= T.johnson ? 100 : 30} pointer="up" mood={now >= T.painful && now < T.partly ? "worried" : "thinking"} />
    </g>
  );
};
const IceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={960} y={540} color={LAB_BG} from={<BalanceView now={B3} />} to={<IceView now={now} />} />
        <EraBadge text="1993 · COLORADO" pop={win(now, T.y1993, T.afterwards - 0.3, 0.4, 0.4)} />
        <g opacity={1 - smooth(ramp(now, T.ice + 1.6, T.ice + 2.0))}>
          <NameTagPop now={now} at={T.johnson} x={760} y={240} name="M. R. Johnson" />
          <NameTagPop now={now} at={T.johnson + 0.6} x={1160} y={240} name="Lawrence Adler" />
        </g>
        <HandCaption now={now} text="stressful" start={T.painful + 0.4} end={T.painful + 1.4} hide={T.afterwards - 0.2} x={960} y={200} size={60} light={false} />
        {now >= T.afterwards - 0.1 && (
          <g opacity={smooth(ramp(now, T.afterwards - 0.1, T.afterwards + 0.3))}>
            <LabCard x={1000} y={40} w={960} badge="JOHNSON & ADLER 1993 · BIOLOGICAL PSYCHIATRY" title="9 of 10: the gate got weaker" line="partly back within about half an hour" accent={PAL.blue} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · the noisy restaurant, tired
const R_KEYS: CamKey[] = [
  [B4, 1.15, 760, 520],
  [B5 + 2, 1.15, 760, 520],
];
const NoisyView: React.FC<{ readonly now: number }> = ({ now }) => {
  const drain = ramp(now, T.noisy, T.wider);
  const cells = Math.max(1, 4 - Math.floor(drain * 3.99));
  const big = 1 + 1.2 * drain;
  const eh = seatHead(1.3);
  return (
    <Restaurant steam={0.6}>
      <Ethan x={REST.date - 200} y={FEET} scale={1.3} sitting facing={1} expression={now >= T.tired ? "worried" : "neutral"} sweat={now >= T.wider ? 1 : 0} leftArm={14} rightArm={40} />
      <Lena x={REST.date + 200} y={FEET} scale={1.3} sitting facing={-1} expression="happy" leftArm={14} rightArm={40} />
      <Guest n={6} x={1220 - 170} y={FEET} scale={1.3} sitting facing={1} expression="neutral" leftArm={14} rightArm={50} />
      {/* the room's sound rings close in on Ethan's head, bigger as he tires */}
      {[0, 1, 2].map((k) => {
        const u = (now * 0.8 + k / 3) % 1;
        return <circle key={k} cx={REST.date - 200} cy={eh - 40} r={(150 + u * 110) * big} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={0.55 * (1 - u)} />;
      })}
      <Battery x={REST.date - 200} y={eh - 200} cells={cells} />
      <HostLive now={now} x={1460} y={FEET} scale={0.55} facing={-1} pose={now >= T.tired ? "free" : "hips"} rightArm={now >= T.tired ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.wider ? "worried" : "thinking"} />
    </Restaurant>
  );
};
const NoisyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={PEAK2.x} y={PEAK2.y} color="#f3c9a8" from={<IceView now={B4} />} to={
          <SafeShot now={now} keys={R_KEYS} worldW={REST_W}>
            <NoisyView now={now} />
          </SafeShot>
        } />
        <HandCaption now={now} text="opens wider when you need it closed" start={T.wider} end={T.closed + 1.0} x={1240} y={380} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · Skit 4: the mixing desk
const SK = { ethan: 520, brain: 1400 };
const DESK = { x: 1400, w: 640 };
const MixDesk: React.FC<{ readonly now: number }> = ({ now }) => {
  const crouton = lerp(0.55, 0.95, smooth(ramp(now, SKIT_LINES[1]?.start ?? SKIT.start, (SKIT_LINES[1]?.start ?? SKIT.start) + 0.8)));
  const up = lerp(crouton, 1.0, smooth(ramp(now, SKIT_LINES[3]?.start ?? SKIT.end, SKIT.end)));
  const faders = [
    { t: "DATE", v: 0.2, c: PAL.lavender },
    { t: "CROUTON", v: up, c: PAL.orange },
    { t: "FORK", v: 0.6, c: PAL.sky },
    { t: "TV", v: 0.5, c: PAL.sage },
  ];
  const x0 = DESK.x - DESK.w / 2;
  return (
    <g>
      <g {...O}>
        <path d={`M ${x0} ${FEET - 210} L ${x0 + DESK.w} ${FEET - 210} L ${x0 + DESK.w - 30} ${FEET - 300} L ${x0 + 30} ${FEET - 300} Z`} fill="#5c6672" />
        <rect x={x0} y={FEET - 210} width={DESK.w} height={210} rx={10} fill={PAL.navy} />
      </g>
      {faders.map((fd, i) => {
        const fx = x0 + 110 + i * 140;
        const top = FEET - 180;
        const len = 110;
        const ky = top + len - fd.v * len;
        return (
          <g key={fd.t}>
            <rect x={fx - 5} y={top} width={10} height={len} rx={5} fill="#2d2f45" />
            <rect x={fx - 26} y={ky - 12} width={52} height={24} rx={6} fill={fd.c} {...O} />
            <Txt x={fx} y={FEET - 30} t={fd.t} size={22} color={PAL.paper} />
          </g>
        );
      })}
    </g>
  );
};
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => (
  <SkitSet>
    <Table x={SK.ethan + 170} top={FEET - 250} w={300} cloth={PAL.paper} />
    <g {...O}>
      <ellipse cx={SK.ethan + 140} cy={FEET - 256} rx={46} ry={10} fill={PAL.paper} />
    </g>
    <Ethan x={SK.ethan} y={FEET} scale={1.4} sitting facing={1} expression={now >= (SKIT_LINES[2]?.start ?? SKIT.end) ? "angry" : "worried"} leftArm={14} rightArm={40} />
    <Brain x={SK.brain} y={FEET - 230} scale={0.85} mood={now >= (SKIT_LINES[3]?.start ?? SKIT.end) ? "happy" : "neutral"} leftArm={60} rightArm={60} />
    <BrainGear x={SK.brain} y={FEET - 230} scale={0.85} kit="mixer" />
    <MixDesk now={now} />
    <HostLive now={now} x={180} y={FEET} scale={0.6} facing={1} pose="hips" mood={now >= (SKIT_LINES[3]?.start ?? SKIT.end) ? "wink" : "surprised"} mute />
  </SkitSet>
);
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={REST.date - 200 + 50} y={420} color="#c9ccd3" from={
          <SafeShot now={B5} keys={R_KEYS} worldW={REST_W}>
            <NoisyView now={B5} />
          </SafeShot>
        } to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B5 + 0.9)
          const p = popAt(now, Math.max(l.start, B5 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 600 : 1180} y={isE ? 200 : 180} lines={wrap(l.text)} tx={isE ? SK.ethan + 30 : SK.brain - 40} ty={isE ? seatHead(1.4) - 70 : FEET - 560} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · misophonia: sounds that go further
const MISO_BG = "#f6ecf6";
const SoundIcon: React.FC<{ readonly x: number; readonly y: number; readonly i: number; readonly now: number; readonly p: number }> = ({ x, y, i, now, p }) => {
  if (p <= 0.01) return null;
  const chew = Math.abs(Math.sin(now * 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <circle cx={0} cy={0} r={130} fill={PAL.paper} {...O} strokeWidth={3} />
      {i === 0 && (
        // a chewing mouth
        <g {...O}>
          <path d={`M -70 -10 Q 0 ${-30 - 10 * chew} 70 -10 Q 0 ${40 + 30 * chew} -70 -10 Z`} fill="#b84a4a" />
          <path d="M -50 -14 L -50 -2 M -25 -18 L -25 -4 M 0 -20 L 0 -6 M 25 -18 L 25 -4 M 50 -14 L 50 -2" stroke={PAL.paper} strokeWidth={6} />
        </g>
      )}
      {i === 1 && (
        // a clicking pen
        <g {...O}>
          <g transform="rotate(-35)">
            <rect x={-14} y={-80} width={28} height={150} rx={10} fill={PAL.blue} />
            <rect x={-8} y={-100 + 8 * chew} width={16} height={24} rx={4} fill="#9aa3ad" />
            <path d="M -14 70 L 0 96 L 14 70 Z" fill={PAL.paper} />
          </g>
          <path d="M 50 -70 L 70 -90 M 62 -50 L 90 -58" strokeWidth={4} />
        </g>
      )}
      {i === 2 && (
        // breathing: a nose with puffs of air
        <g {...O}>
          <path d="M -40 -60 Q -10 -20 -30 30 Q -10 44 10 30" fill="none" strokeWidth={6} />
          {[0, 1, 2].map((k) => {
            const u = (now * 0.9 + k / 3) % 1;
            return <circle key={k} cx={30 + u * 60} cy={40 + u * 20} r={10 + u * 14} fill="#dfe8f5" opacity={1 - u} />;
          })}
        </g>
      )}
    </g>
  );
};
const MisoView: React.FC<{ readonly now: number }> = ({ now }) => {
  const icons = 1 - smooth(ramp(now, T.y2017 - 0.4, T.y2017));
  const low = smooth(ramp(now, T.y2017 - 0.4, T.y2017 + 0.2));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={MISO_BG} stroke="none" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(0 ${lerp(-60, 220, low)}) scale(1)`} opacity={lerp(1, 0.9, 1 - icons)}>
          <SoundIcon x={420 + i * 400} y={480} i={i} now={now} p={popAt(now, T.sounds + 0.2 + i * 0.6)} />
        </g>
      ))}
      <Chip x={420} y={lerp(670, 950, low)} t="chewing" p={popAt(now, T.sounds + 0.4)} size={26} />
      <Chip x={820} y={lerp(670, 950, low)} t="pen click" p={popAt(now, T.sounds + 1.0)} size={26} />
      <Chip x={1220} y={lerp(670, 950, low)} t="breathing" p={popAt(now, T.sounds + 1.6)} size={26} />
      <HostLive now={now} x={1720} y={FEET} scale={0.62} facing={-1} pose={now >= T.miso ? "free" : "hips"} rightArm={now >= T.miso ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.chewing ? "worried" : "thinking"} />
    </g>
  );
};
const MisoScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={SK.brain} y={FEET - 300} color={MISO_BG} from={<SkitView now={B6} />} to={<MisoView now={now} />} />
        <EraBadge text="2017 · NEWCASTLE & UCL" pop={win(now, T.y2017, T.trigger - 0.3, 0.4, 0.4)} />
        <g opacity={1 - smooth(ramp(now, T.miso + 0.5, T.miso + 0.9))}>
          <NameTagPop now={now} at={T.kumar} x={760} y={250} name="Sukhbinder Kumar" />
          <NameTagPop now={now} at={T.griffiths} x={1220} y={250} name="Tim Griffiths" />
        </g>
        {now >= T.miso + 0.6 && (
          <g opacity={smooth(ramp(now, T.miso + 0.6, T.miso + 1.0))}>
            <LabCard x={960} y={170} w={1120} badge="KUMAR ET AL. 2017 · CURRENT BIOLOGY" title="20 with misophonia vs 22 without" line="chewing or breathing → strong anger or distress" accent={PAL.plum} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · the anterior insula again
const INS_BG = "#fbeee6";
const MiniCouch: React.FC<{ readonly x: number; readonly y: number; readonly lit: number }> = ({ x, y, lit }) => (
  <g>
    <rect x={x - 230} y={y - 150} width={460} height={300} rx={18} fill="#efe8fb" {...O} strokeWidth={3} />
    <g transform={`translate(${x} ${y - 20}) scale(0.4) translate(-1350 -700)`}>
      <Couch x={1350} w={760} />
      <Ethan x={1215} y={FEET} scale={1.3} sitting facing={1} expression="worried" leftArm={14} rightArm={14} />
      <Sarah x={1490} y={FEET} scale={1.3} sitting facing={-1} expression="worried" leftArm={14} rightArm={14} />
    </g>
    <path d={`M ${x + 56} ${y - 70} Q ${x} ${y - 112} ${x - 54} ${y - 70}`} fill="none" stroke={PAL.bad} strokeWidth={4} strokeDasharray="8 8" opacity={0.4 + 0.6 * lit} />
    <Txt x={x} y={y + 120} t="SARAH → ETHAN" size={24} color={PAL.navy} />
  </g>
);
const InsulaView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hot = smooth(ramp(now, T.fired - 0.2, T.fired + 0.6));
  const pulse = 0.75 + 0.25 * Math.sin(now * 6);
  const icons = ramp(now, T.heart, T.heart + 2.5);
  const brain = 1 - smooth(ramp(now, T.notEvery - 0.3, T.notEvery + 0.3));
  const panels = smooth(ramp(now, T.notEvery + 0.2, T.notEvery + 0.8));
  const thread = smooth(ramp(now, T.thread, T.thread + 1.0));
  const back = smooth(ramp(now, T.again, T.again + 0.5));
  const PANELS = [
    { t: "FACES", x: 460 },
    { t: "SOUNDS", x: 900 },
    { t: "BODY", x: 1340 },
  ];
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={INS_BG} stroke="none" />
      {brain > 0.01 && (
        <g opacity={brain}>
          <g transform="translate(600 560)">
            <BrainSide x={0} y={0} s={1} flap={1} insula={hot * pulse} now={now} />
          </g>
          <Chip x={600} y={940} t="ANTERIOR INSULA ↑" p={popAt(now, T.fired)} size={32} color={PAL.paper} fill={PAL.bad} />
          {icons > 0.001 && (
            <g opacity={Math.min(1, icons * 3)}>
              <Heart x={980} y={560 - icons * 260} s={1.6} />
              <Drop x={1080} y={600 - icons * 220} s={1.5} />
              <Chip x={1030} y={640} t="heart rate + sweating ↑" p={popAt(now, T.heart + 0.3)} size={24} />
            </g>
          )}
          {back > 0.01 && (
            <g opacity={back}>
              <MiniCouch x={1340} y={330} lit={smooth(ramp(now, T.sarah, T.sarah + 0.6))} />
              <path d={`M 1110 380 Q 900 460 ${640} ${560}`} fill="none" stroke={PAL.bad} strokeWidth={4} strokeDasharray="10 10" opacity={smooth(ramp(now, T.sarah, T.sarah + 0.8))} />
            </g>
          )}
        </g>
      )}
      {panels > 0.01 && (
        <g opacity={panels}>
          {thread > 0.01 && <path d={`M 460 420 Q 680 ${420 - 80 * thread} 900 420 Q 1120 ${420 + 80 * thread} 1340 420`} fill="none" stroke={PAL.bad} strokeWidth={6} strokeDasharray="12 10" opacity={thread} />}
          {PANELS.map((pn, i) => (
            <g key={pn.t}>
              <rect x={pn.x - 170} y={260} width={340} height={320} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
              <g transform={`translate(${pn.x} 400)`} {...O}>
                {i === 0 && (
                  <g>
                    <circle cx={0} cy={0} r={70} fill="#f7d9b0" />
                    <circle cx={-24} cy={-10} r={7} fill={INK} />
                    <circle cx={24} cy={-10} r={7} fill={INK} />
                    <path d="M -26 34 Q 0 18 26 34" fill="none" strokeWidth={4} />
                  </g>
                )}
                {i === 1 && (
                  <g>
                    <path d="M -40 -30 L -10 -30 L 20 -60 L 20 60 L -10 30 L -40 30 Z" fill="#9aa3ad" />
                    <path d="M 40 -30 Q 60 0 40 30 M 56 -50 Q 90 0 56 50" fill="none" strokeWidth={5} stroke={PAL.orange} />
                  </g>
                )}
                {i === 2 && <Heart x={0} y={0} s={2.4} />}
              </g>
              <Txt x={pn.x} y={545} t={pn.t} size={34} color={PAL.navy} />
            </g>
          ))}
          <Chip x={900} y={720} t="SMALL SIGNAL → TREATED AS A BIG DEAL" p={popAt(now, T.bigDeal)} size={30} color={PAL.paper} fill={PAL.bad} />
        </g>
      )}
      <HostLive now={now} x={1760} y={FEET} scale={0.62} facing={-1} pose={now >= T.again ? "free" : "hips"} rightArm={now >= T.again ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.notEvery ? "happy" : "surprised"} />
    </g>
  );
};
const InsulaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B7} x={420} y={480} color={INS_BG} from={<MisoView now={B7} />} to={<InsulaView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · the bedroom: the radar turns inward
const BED_X = BEDROOM.bed;
export const LIE = { x: BED_X - 410 + 135, y: FEET - 200 }; // head on the pillow
const LIE_S = 1.2;
const B_KEYS: CamKey[] = [
  [B8, 1.0, 960, 540],
  [T.lying - 0.3, 1.0, 960, 540],
  [T.lying + 1.0, 1.6, 700, 640],
  [B9 + 2, 1.6, 700, 640],
];
/** A small radar dish; `aim` = degrees it points (0 = up). */
export const Dish: React.FC<{ readonly x: number; readonly y: number; readonly aim: number; readonly s?: number; readonly stem?: boolean }> = ({ x, y, aim, s = 1, stem = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${aim})`} {...O}>
    {stem && <path d="M 0 0 L 0 -40" strokeWidth={4} />}
    <g transform={stem ? undefined : "translate(0 40)"}>
      <path d={stem ? "M -36 -52 Q 0 -20 36 -52 Z" : "M -40 -56 A 40 40 0 0 0 40 -56 Z"} fill="#c9d3dc" />
      <circle cx={0} cy={stem ? -46 : -36} r={6} fill={PAL.bad} />
    </g>
  </g>
);
export const LyingEthan: React.FC<{ readonly now: number }> = ({ now }) => {
  const turn = smooth(ramp(now, T.turns, T.pointsAt + 0.6));
  const sweep = Math.sin(now * 2) * 35 * (1 - turn);
  // Ethan lies on his back, head on the pillow: the standing figure (feet at the origin, head 318·s above) turned −90°
  const tall = FEET - headY(LIE_S);
  return (
    <g>
      <g transform={`translate(${LIE.x + tall} ${LIE.y}) rotate(-90)`}>
        <Ethan x={0} y={0} scale={LIE_S} facing={1} pajamas expression="neutral" leftArm={10} rightArm={10} />
      </g>
      {/* the blanket over his body */}
      <rect x={LIE.x + 60} y={LIE.y - 100} width={580} height={180} rx={34} fill="#6f8fd0" {...O} />
      <g {...O}>
        <path d={`M ${LIE.x - 50} ${LIE.y - 20} L ${LIE.x - 112} ${LIE.y - 92}`} strokeWidth={5} />
      </g>
      <Dish x={LIE.x - 112} y={LIE.y - 92} aim={-40 + sweep + turn * 150} s={1.1} stem={false} />
      {/* once it has turned: signal arcs from the dish to his chest */}
      {turn > 0.6 &&
        [0, 1, 2].map((k) => {
          const u = (now * 1.2 + k / 3) % 1;
          const cx = lerp(LIE.x - 80, LIE.x + 140, u);
          const cy = lerp(LIE.y - 110, LIE.y - 60, u);
          return <path key={k} d={`M ${cx} ${cy - 26} Q ${cx + 18} ${cy} ${cx} ${cy + 26}`} fill="none" stroke={PAL.bad} strokeWidth={5} strokeLinecap="round" opacity={(1 - u) * Math.min(1, (turn - 0.6) * 4)} />;
        })}
    </g>
  );
};
const BedView: React.FC<{ readonly now: number }> = ({ now }) => {
  const inBed = smooth(ramp(now, T.bed - 0.3, T.bed + 0.2));
  const lamp = now < T.lights + 0.2;
  const mark = (t: number) => popAt(now, t);
  return (
    <Bedroom time="11:48">
      {/* bedside lamp on the nightstand */}
      <g {...O}>
        {lamp && (
          <g stroke="none">
            <circle cx={BEDROOM.clock + 50} cy={FEET - 328} r={72} fill="#5a5f86" />
            <circle cx={BEDROOM.clock + 50} cy={FEET - 328} r={54} fill="#7c7a8a" />
            <circle cx={BEDROOM.clock + 50} cy={FEET - 328} r={38} fill="#d9c98a" />
          </g>
        )}
        <rect x={BEDROOM.clock + 42} y={FEET - 290} width={16} height={42} fill="#9aa3ad" />
        <path d={`M ${BEDROOM.clock + 10} ${FEET - 290} L ${BEDROOM.clock + 90} ${FEET - 290} L ${BEDROOM.clock + 70} ${FEET - 360} L ${BEDROOM.clock + 30} ${FEET - 360} Z`} fill={lamp ? "#ffe58a" : "#8a8fb0"} />
      </g>
      {inBed < 0.99 && (
        <g opacity={1 - inBed}>
          <Ethan x={1180} y={FEET} scale={1.3} facing={-1} pajamas expression="neutral" leftArm={14} rightArm={14} />
        </g>
      )}
      {inBed > 0.01 && (
        <g opacity={inBed}>
          <LyingEthan now={now} />
        </g>
      )}
      {/* close-up markers: heart · stomach · breath */}
      <Chip x={LIE.x + 160} y={LIE.y - 130} t="HEART" p={mark(T.heartbeat)} size={22} color={PAL.paper} fill={PAL.bad} />
      {now >= T.heartbeat && <Heart x={LIE.x + 160} y={LIE.y - 40} s={0.9 + 0.12 * Math.max(0, Math.sin(now * 7))} />}
      <Chip x={LIE.x + 330} y={LIE.y - 130} t="STOMACH" p={mark(T.flutter)} size={22} color={PAL.paper} fill={PAL.orange} />
      {now >= T.flutter && <circle cx={LIE.x + 330} cy={LIE.y - 30} r={16 + 4 * Math.sin(now * 9)} fill={PAL.orange} {...O} />}
      <Chip x={LIE.x - 10} y={LIE.y - 200} t="BREATH" p={mark(T.breathing)} size={22} color={PAL.navy} fill={PAL.skyLight} />
      {now >= T.breathing &&
        [0, 1].map((k) => {
          const u = (now * 1.6 + k / 2) % 1;
          return <circle key={k} cx={LIE.x - 20 - u * 10} cy={LIE.y - 110 - u * 40} r={8 + u * 10} fill="#dfe8f5" opacity={1 - u} stroke="none" />;
        })}
      <HostLive now={now} x={1720} y={FEET} scale={0.6} facing={-1} pose={now >= T.turns && now < T.lying ? "free" : "hips"} rightArm={now >= T.turns && now < T.lying ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.pointsAt ? "worried" : "thinking"} />
    </Bedroom>
  );
};
const BedScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const DOOR_T = [T.gateOpen, T.mirrorOn, T.alarmTuned];
  const DOOR_L = ["GATE: OPEN", "MIRROR: ON", "ALARM: DANGER"];
  const doors = win(now, T.gateOpen, T.home - 0.2, 0.3, 0.4);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B8} x={900} y={420} color="#3e4470" from={<InsulaView now={B8} />} to={
          <SafeShot now={now} keys={B_KEYS} worldW={1920}>
            <BedView now={now} />
          </SafeShot>
        } />
        {doors > 0.01 && (
          <g opacity={doors}>
            {DOOR_T.map((t, i) => {
              const p = popAt(now, t);
              if (p <= 0.01) return null;
              const x = 560 + i * 400;
              return (
                <g key={i} opacity={Math.min(1, p * 1.5)}>
                  <rect x={x - 160} y={70} width={320} height={190} rx={20} fill={PAL.paper} {...O} strokeWidth={2.6} />
                  <DoorIcon i={i} x={x} y={140} s={1.1} />
                  <Txt x={x} y={238} t={DOOR_L[i]} size={26} color={i === 2 ? PAL.bad : PAL.navy} />
                </g>
              );
            })}
          </g>
        )}
        <g opacity={win(now, T.silence - 0.2, T.lying - 0.3, 0.4, 0.3)}>
          <InsidePanel x={1420} y={60} inside={0.12} s={0.9} />
        </g>
        {now >= T.pointsAt && (
          <g opacity={win(now, T.pointsAt, T.lying - 0.3, 0.3, 0.3)}>
            <rect x={250} y={60} width={440} height={200} rx={20} fill={PAL.paper} {...O} strokeWidth={2.6} />
            <DoorIcon i={2} x={360} y={160} s={1.2} />
            <Txt x={560} y={140} t="OLD ALARM" size={30} color={PAL.bad} />
            <Txt x={560} y={190} t="PART 2: INSIDE" size={28} color={PAL.navy} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ J · interoception
const INT_BG = "#eaf4ec";
const InteroView: React.FC<{ readonly now: number }> = ({ now }) => {
  const two = popAt(now, T.better);
  const beat = 1 + 0.1 * Math.max(0, Math.sin(now * 7));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={INT_BG} stroke="none" />
      {now >= T.interoception - 0.1 && (
        <g opacity={smooth(ramp(now, T.interoception - 0.1, T.interoception + 0.3))}>
          <rect x={360} y={70} width={1080} height={200} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={900} y={160} t="INTEROCEPTION" size={64} color={PAL.teal} />
          <Txt x={900} y={225} t="sensing your own body from the inside" size={34} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      {two > 0.01 && (
        <g opacity={Math.min(1, two * 1.5)}>
          <Guest n={1} x={620} y={FEET} scale={1.3} facing={1} expression="neutral" leftArm={14} rightArm={14} />
          <Heart x={620} y={FEET - 300} s={1.2} fill="none" opacity={0.35} />
          <Guest n={3} x={1180} y={FEET} scale={1.3} facing={-1} expression="worried" leftArm={14} rightArm={14} />
          <circle cx={1180} cy={FEET - 300} r={60} fill="#ffd0c8" opacity={0.7} stroke="none" />
          <Heart x={1180} y={FEET - 300} s={1.5 * beat} />
          <Chip x={620} y={FEET + 80} t="faint" p={popAt(now, T.better + 0.3)} size={26} />
          <Chip x={1180} y={FEET + 80} t="loud and clear" p={popAt(now, T.better + 0.6)} size={26} color={PAL.bad} />
        </g>
      )}
      <HostLive now={now} x={1700} y={FEET} scale={0.62} facing={-1} pose={now >= T.interoception ? "free" : "hips"} rightArm={now >= T.interoception ? 100 : 30} leftArm={28} pointer="up" mood="happy" />
    </g>
  );
};
const InteroScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B9} x={LIE.x + 160} y={LIE.y - 40} color={INT_BG} from={
          <SafeShot now={B9} keys={B_KEYS} worldW={1920}>
            <BedView now={B9} />
          </SafeShot>
        } to={<InteroView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K · count your heartbeats
const COUNT_BG = "#eef0fa";
const CountView: React.FC<{ readonly now: number }> = ({ now }) => {
  const counting = now >= T.count;
  const n = counting ? Math.floor(31 * Math.min(1, (now - T.count) / (T.compare - T.count))) : 0;
  const reveal = popAt(now, T.compare);
  const hy = seatHead(1.35);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={860} fill={COUNT_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={320} fill="#c9ced8" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      <Chair x={760} facing={-1} c="#5c6672" />
      <Guest n={0} x={760} y={FEET} scale={1.35} sitting facing={-1} expression={now >= T.sitStill ? "asleep" : "neutral"} leftArm={14} rightArm={14} />
      <ThoughtCloud x={560} y={260} from={{ x: 740, y: hy - 60 }} p={popAt(now, T.count)}>
        <Txt x={560} y={278} t={`${Math.max(1, n)}…`} size={56} color={PAL.navy} />
      </ThoughtCloud>
      {/* the true count, on a monitor the volunteer can't see */}
      <Desk x={1360} w={460} top={FEET - 140} />
      <Monitor x={1360} y={FEET - 140} w={360} h={220} screen="#1f2b3a">
        <path d="M 20 120 L 110 120 L 130 60 L 150 170 L 170 120 L 340 120" fill="none" stroke="#7fe0b0" strokeWidth={5} />
      </Monitor>
      <Chip x={1360} y={300} t="HIDDEN MONITOR" p={popAt(now, T.sitStill + 0.4)} size={24} color="#5c6672" />
      {reveal > 0.01 && (
        <g transform={`translate(960 140) scale(${Math.min(1.06, reveal)})`} opacity={Math.min(1, reveal * 1.5)}>
          <rect x={-330} y={-56} width={660} height={112} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <Txt x={0} y={-4} t="YOUR COUNT: 31 · REAL: 40" size={36} color={PAL.navy} />
          <Txt x={0} y={36} t="(example)" size={24} color="#7d8796" font={HAND_FONT} />
        </g>
      )}
      <HostLive now={now} x={1760} y={FEET} scale={0.6} facing={-1} pose={now >= T.classic ? "free" : "hips"} rightArm={now >= T.classic ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.compare ? "surprised" : "thinking"} />
    </g>
  );
};
const CountScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B10} x={1180} y={FEET - 300} color={COUNT_BG} from={<InteroView now={B10} />} to={<CountView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};
const ROW = [0.95, 0.35, 0.8, 0.15, 0.6] as const;
const RowView: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={-20} y={-20} width={1960} height={860} fill={COUNT_BG} stroke="none" />
    <rect x={-20} y={780} width={1960} height={320} fill="#c9ced8" stroke="none" />
    <path d="M -20 780 L 1940 780" {...O} />
    {ROW.map((acc, i) => {
      const x = 240 + i * 300;
      const p = popAt(now, T.close + 0.2 + i * 0.25);
      const fill = smooth(ramp(now, T.close + 0.4 + i * 0.25, T.close + 1.2 + i * 0.25));
      const off = acc < 0.5;
      return (
        <g key={i}>
          <Guest n={i + 1} x={x} y={FEET} scale={1.1} facing={1} expression={off && now >= T.wayOff ? "worried" : "neutral"} leftArm={14} rightArm={14} />
          {p > 0.01 && (
            <g opacity={Math.min(1, p * 1.5)} {...O}>
              <rect x={x - 90} y={430} width={180} height={34} rx={10} fill={PAL.paper} />
              <rect x={x - 90} y={430} width={180 * acc * fill} height={34} rx={10} fill={off ? PAL.bad : PAL.teal} />
            </g>
          )}
        </g>
      );
    })}
    <Chip x={840} y={340} t="HOW CLOSE EACH COUNT WAS (illustration)" p={popAt(now, T.close + 0.2)} size={26} color={PAL.navy} />
    <HostLive now={now} x={1760} y={FEET} scale={0.6} facing={-1} pose="free" rightArm={100} leftArm={28} pointer="up" mood={now >= T.wayOff ? "surprised" : "happy"} />
  </g>
);
const RowScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B11} x={960} y={140} color={COUNT_BG} from={<CountView now={B11} />} to={<RowView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 7's last frame (five people, accuracy bars): Part 8 opens on it. */
export const Part7End: React.FC<{ readonly now: number }> = ({ now }) => <RowView now={now} />;

export const CH7_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: GateLabScene },
  { from: B1, to: B2, C: ZabScene },
  { from: B2, to: B3, C: BalanceScene },
  { from: B3, to: B4, C: IceScene },
  { from: B4, to: B5, C: NoisyScene },
  { from: B5, to: B6, C: SkitScene },
  { from: B6, to: B7, C: MisoScene },
  { from: B7, to: B8, C: InsulaScene },
  { from: B8, to: B9, C: BedScene },
  { from: B9, to: B10, C: InteroScene },
  { from: B10, to: B11, C: CountScene },
  { from: B11, to: PART7_END + 1.5, C: RowScene },
];

export const CH7_SFX: SfxCue[] = [
  { at: T.freedman, name: "pop-small" },
  { at: T.adler, name: "pop-small" },
  { at: T.early80s, name: "swipe" },
  { at: T.schizo, name: "pop" },
  { at: T.staysBig, name: "swipe" },
  { at: T.animal - 0.1, name: "whoosh-soft" },
  { at: T.hippo, name: "sparkle-twinkle" },
  { at: T.nicotine, name: "pop" },
  { at: T.leak, name: "click" },
  { at: B1 + 0.02, name: "whoosh" },
  { at: T.zabelina, name: "pop-small" },
  { at: T.achieve - 0.1, name: "pop" },
  { at: T.through, name: "sparkle-twinkle" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  { at: T.outside, name: "pop" },
  { at: T.carson, name: "pop-small" },
  { at: T.gift, name: "ding" },
  { at: T.price, name: "click" },
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.y1993, name: "swipe" },
  { at: T.johnson, name: "pop-small" },
  { at: T.ice + 0.3, name: "splash" },
  { at: T.afterwards - 0.1, name: "pop" },
  { at: T.partly, name: "swipe" },
  { at: B4 + 0.02, name: "whoosh-soft" },
  { at: T.tired, name: "power-down", gain: 0.3 },
  { at: T.wider, name: "marker" },
  { at: B5 + 0.02, name: "whoosh" },
  ...SKIT_LINES.map((l) => ({ at: Math.max(l.start, B5 + 0.9), name: "pop-small" as const })),
  { at: (SKIT_LINES[1]?.start ?? SKIT.start) + 2.2, name: "crunch-synth" },
  { at: B6 + 0.02, name: "whoosh-soft" },
  { at: T.sounds + 0.2, name: "pop" },
  { at: T.sounds + 0.8, name: "click" },
  { at: T.sounds + 1.4, name: "pop-small" },
  { at: T.y2017, name: "swipe" },
  { at: T.kumar, name: "pop-small" },
  { at: T.miso + 0.6, name: "pop" },
  { at: B7 + 0.02, name: "whoosh" },
  { at: T.fired, name: "neuron-zap", gain: 0.3 },
  { at: T.heart, name: "pop-small" },
  { at: T.again, name: "ding" },
  { at: T.notEvery + 0.2, name: "swipe" },
  { at: T.bigDeal, name: "marker" },
  { at: B8 + 0.02, name: "whoosh-soft" },
  { at: T.gateOpen, name: "click" },
  { at: T.mirrorOn, name: "click" },
  { at: T.alarmTuned, name: "pop" },
  { at: T.lights + 0.2, name: "click" },
  { at: T.turns, name: "squeak" },
  { at: T.pointsAt, name: "pop" },
  { at: T.heartbeat, name: "heartbeat" },
  { at: T.flutter, name: "pop-small" },
  { at: T.breathing, name: "whoosh-soft" },
  { at: B9 + 0.02, name: "whoosh" },
  { at: T.interoception - 0.1, name: "ding" },
  { at: T.better, name: "pop" },
  { at: B10 + 0.02, name: "whoosh-soft" },
  { at: T.count, name: "clock-tick" },
  { at: T.compare, name: "pop" },
  { at: B11 + 0.02, name: "whoosh" },
  { at: T.close + 0.4, name: "swipe" },
  { at: T.wayOff, name: "pop-small" },
];
