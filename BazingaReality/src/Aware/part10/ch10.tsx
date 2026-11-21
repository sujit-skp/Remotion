// Story 08 · Part 10: "In 2015, Andrea Goldstein-Piekarski" → "Move two. Name it, in the third person." (PART9_END 1594.63 →
// PART10_END 1763.43). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 562–620). Ch 7 → Ch 8.
//  A  BERKELEY 2015: Goldstein-Piekarski name card (no free photo), Matthew Walker REAL PHOTO (Commons CC BY-SA 4.0); a row of
//     faces from friendly (blue) to threatening (orange); 18 YOUNG ADULTS; FULL NIGHT'S SLEEP vs 24 H AWAKE; the card; the
//     middle faces turn grey-orange: LOOKS LIKE A THREAT.
//  B  A tired radar invents: a neutral face on the radar screen grows a frown. MISSES THINGS → INVENTS THINGS.
//  C  The late party (clock 10:30): a friend yawns; Ethan's battery is low.
//  D  SKIT 7 (bubbles): the Brain in a detective cap at a corkboard: the yawn photo, her cat, APRIL 2022, red yarn.
//  E  REAL vs INVENTED: Sarah's "2 DAYS LATER" text with ✓ REAL; then a radar with two identical dots: REAL? INVENTED?
//  F  "k." · "ok" · a friend glancing at the door, each yarn-threaded to the corkboard; the padlocked dial at MAX;
//     THE STORY FEELS TRUE.
//  G  THE WHOLE MACHINE: the four doors light up and open one by one with what each does.
//  H  CAN YOU TURN IT DOWN? The padlocked dial at MAX, a hand reaching for it.
//  I  Ch 8 · THE GOOD NEWS: Ethan calm at the party, a small steady radar; a friend's bad night ✓ · a hidden pattern · a good
//     idea; CARSON 2003 · ZABELINA 2015.
//  J  A VOLUME KNOB replaces the padlocked dial; three move cards fan out: 1 · 2 · 3.
//  K  MOVE 1 · NOT MY WEATHER (couch): a small cloud over Sarah, sun over Ethan; knot; NOTICED ✓ vs MINE TO FIX? ✗;
//     the thermostat switches OFF.
//  L  Klimecki, Leiberg, Ricard & Singer 2014 (Singer's photo ran in Part 4 → name card): empathy training → negative
//     feelings ↑; then compassion training → negative ↓, positive ↑ (bars: illustration).
//  M  CARE, DON'T CARRY: Ethan hands Sarah a glass of water and sits back; her cloud stays hers. MOVE 2 card.
// Facts (review.md): Goldstein-Piekarski et al. 2015 J Neurosci (24 h awake; brain + heart); Klimecki et al. 2014 SCAN.
// Bazi in every scene.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART9_END, Part9End } from "../part9/ch9";
import { Dish } from "../part7/ch7";
import { Chip, NameTagPop, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, ETHAN, Ethan, Guest, Hand, Mark, PAL, Sarah } from "../lib/cast";
import { HostLive } from "../lib/host";
import { DoorIcon, FourDoors, RadarDial } from "../lib/panels";
import { FEET, PARTY_W, Party, Phone } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const seatHead = (s: number) => FEET - 248 * s;
const mix = (a: string, b: string, k: number) => {
  const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [p(a), p(b)];
  return `rgb(${x.map((v, i) => Math.round(lerp(v, y[i], k))).join(",")})`;
};

export const PART10_START = PART9_END;
const A0 = PART10_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 7)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  y2015: at("In 2015", A0),
  andrea: at("Andrea Goldstein-Piekarski", A0),
  walker: at("Matthew Walker", A0),
  eighteen: at("showed eighteen young adults", A0),
  ranged: at("ranged from friendly to threatening", A0),
  fullNight: at("after a full night's sleep", A0),
  awake: at("awake for twenty-four hours", A0),
  afterNo: at("After no sleep", A0),
  worse: at("were worse at telling", A0),
  threat: at("More faces started to look like a threat", A0),
  tiredRadar: at("A tired radar doesn't just miss things", A0),
  invents: at("It invents things", A0),
  imagine: at("So imagine Ethan", A0),
  late: at("it's late", A0),
  landed: at("the bill has landed", A0),
  yawns: at("and a friend yawns", A0),
  aware: at("This is where being aware turns against you", A0),
  awareEnd: endOf("This is where being aware turns against you", A0),
  best: at("At its best the radar is accurate", A0),
  caught: at("It caught Sarah's bad night", A0),
  mixes: at("But a tired radar mixes real signals", A0),
  cantTell: at("it can't tell you which is which", A0),
  shortText: at("A short text", A0),
  k: at("A k", A0),
  looksAway: at("A friend who looks away", A0),
  story: at("Each one gets a whole story", A0),
  rightBefore: at("because you've been right before", A0),
  feelsTrue: at("the story feels true", A0),
  machine: at("So now you've seen the whole machine", A0),
  gate: at("An open gate that lets everything in", A0),
  mirror: at("A mirror that copies", A0),
  alarm: at("An old alarm tuned for danger", A0),
  heart: at("in at your own heartbeat", A0),
  bill: at("And a bill that arrives three hours late", A0),
  question: at("Which leaves one question", A0),
  turnDown: at("Can you turn it down", A0),
  goodNews: at("First the good news", A0),
  ripOut: at("You don't want to rip the radar out", A0),
  equipment: at("It's the same equipment", A0),
  friendNight: at("a friend's bad night", A0),
  pattern: at("a hidden pattern", A0),
  idea: at("a good idea nobody else saw", A0),
  carson: at("Carson's creative achievers", A0),
  zabelina: at("So did Zabelina's", A0),
  knob: at("What you want is a volume knob", A0),
  threeMoves: at("Here are three moves", A0),
  moveOne: at("Move one", A0),
  weather: at("Not my weather", A0),
  chest: at("When your chest tightens", A0),
  split: at("split the moment in two", A0),
  whatNotice: at("What did I notice", A0),
  mineToFix: at("is it mine to fix", A0),
  iNoticed: at("I noticed Sarah is stressed", A0),
  soFix: at("So I have to fix her mood", A0),
  usuallyNot: at("usually isn't", A0),
  singer: at("Tania Singer's team", A0),
  empathy: at("trained in plain empathy", A0),
  negUp: at("their negative feelings went up", A0),
  compassion: at("When they then trained compassion", A0),
  steady: at("from a steady place", A0),
  steadyEnd: endOf("from a steady place", A0),
  reversed: at("that rise reversed", A0),
  positive: at("positive feelings grew", A0),
  stillCare: at("You can still care", A0),
  carry: at("You just don't have to carry it", A0),
  moveTwo: at("Move two", A0),
  nameIt: at("Name it in the third person", A0),
  nameItEnd: endOf("Name it in the third person", A0),
  next: at("In 2007", A0),
};
export const PART10_END = (T.nameItEnd + T.next) / 2;

const B1 = T.tiredRadar - 0.3; // the radar invents
const B2 = T.imagine - 0.3; // the late party: a yawn
const B3 = SKIT.start - 0.3; // skit 7
const B4 = SKIT.end + 0.25; // real vs invented
const B5 = T.shortText - 0.3; // k. · ok · a glance → yarn
const B6 = T.machine - 0.3; // the whole machine
const B7 = T.question - 0.3; // can you turn it down?
const B8 = T.goodNews - 0.3; // Ch 8: the good news
const B9 = T.knob - 0.3; // the volume knob, three moves
const B10 = T.moveOne - 0.3; // move 1 on the couch
const B11 = T.singer - 0.3; // empathy vs compassion training
const B12 = T.stillCare - 0.3; // care, don't carry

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
const wrap = (text: string, n = 24) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= n) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
/** Bazi's two stances (as Parts 2–9): presenting = staff upright + the open arm on the side he faces; else at rest. */
const Bazi: React.FC<{ readonly now: number; readonly x: number; readonly facing: 1 | -1; readonly on: boolean; readonly mood: "happy" | "surprised" | "thinking" | "worried" | "wink"; readonly scale?: number; readonly mute?: boolean }> = ({
  now,
  x,
  facing,
  on,
  mood,
  scale = 0.6,
  mute,
}) => (
  <HostLive
    now={now}
    x={x}
    y={FEET}
    scale={scale}
    facing={facing}
    pose={on ? "free" : "hips"}
    rightArm={facing === -1 ? (on ? 100 : 30) : 28}
    leftArm={facing === 1 ? (on ? 100 : 30) : 28}
    pointer="up"
    mood={mood}
    mute={mute}
  />
);
const Room: React.FC<{ readonly wall: string; readonly floor: string }> = ({ wall, floor }) => (
  <g>
    <rect x={-20} y={-20} width={1960} height={800} fill={wall} stroke="none" />
    <rect x={-20} y={780} width={1960} height={320} fill={floor} stroke="none" />
    <path d="M -20 780 L 1940 780" {...O} />
  </g>
);
const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number; readonly s?: number }> = ({ x, y, cells, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-70} y={-26} width={140} height={52} rx={10} fill={PAL.paper} strokeWidth={3} />
    <rect x={70} y={-10} width={10} height={20} rx={3} fill={INK} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-62 + i * 32} y={-18} width={26} height={36} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
    ))}
  </g>
);
/** A round face on a disc: `k` 0 friendly → 1 threatening; `grey` 0–1 washes it toward a muddy grey-orange. */
const FaceDisc: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly k: number; readonly grey?: number }> = ({ x, y, r, k, grey = 0 }) => {
  const base = mix("#cfe6f7", "#ffcfa8", k);
  const fill = grey > 0.01 ? mix(k < 0.5 ? "#cfe6f7" : "#ffcfa8", "#d8c6b6", grey) : base;
  const s = r / 64;
  const brow = lerp(-6, 14, k); // inner ends drop as it turns hostile
  const mouth = lerp(16, -14, k); // smile → frown
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O} strokeWidth={2.4 / s}>
      {grey > 0.01 ? <circle cx={0} cy={0} r={64} fill={base} /> : null}
      <circle cx={0} cy={0} r={64} fill={fill} />
      <path d={`M -34 ${-22 - 0} L -10 ${-22 + brow} M 34 -22 L 10 ${-22 + brow}`} strokeWidth={4.5 / s} />
      <circle cx={-20} cy={-4} r={6} fill={INK} stroke="none" />
      <circle cx={20} cy={-4} r={6} fill={INK} stroke="none" />
      <path d={`M -22 26 Q 0 ${26 + mouth} 22 26`} fill="none" strokeWidth={4 / s} />
    </g>
  );
};
const Clock: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly h: number; readonly m: number }> = ({ x, y, r, h, m }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <circle cx={0} cy={0} r={r} fill={PAL.paper} strokeWidth={4} />
    {Array.from({ length: 12 }, (_, i) => (
      <path key={i} transform={`rotate(${i * 30})`} d={`M 0 ${-r + 8} L 0 ${-r + (i % 3 === 0 ? 22 : 15)}`} strokeWidth={i % 3 === 0 ? 4 : 2.4} />
    ))}
    <path transform={`rotate(${(h % 12) * 30 + m * 0.5})`} d={`M 0 6 L 0 ${-r * 0.5}`} strokeWidth={7} />
    <path transform={`rotate(${m * 6})`} d={`M 0 8 L 0 ${-r * 0.78}`} strokeWidth={4} />
    <circle cx={0} cy={0} r={6} fill={INK} />
  </g>
);

// ================================================================ A · Berkeley 2015: friendly ↔ threatening, after no sleep
const FACE_BG = "#f0f4fb";
const ROW = { x0: 420, dx: 180, y: 470, r: 62 };
const FacesView: React.FC<{ readonly now: number }> = ({ now }) => {
  const grey = smooth(ramp(now, T.worse, T.worse + 1.0));
  return (
    <g>
      <Room wall={FACE_BG} floor="#d3dbe8" />
      {Array.from({ length: 7 }, (_, i) => {
        const p = popAt(now, T.ranged + i * 0.15);
        if (p <= 0.01) return null;
        const mid = i >= 2 && i <= 4;
        return (
          <g key={i} transform={`translate(${ROW.x0 + i * ROW.dx} ${ROW.y}) scale(${Math.min(1.08, p)}) translate(${-(ROW.x0 + i * ROW.dx)} ${-ROW.y})`} opacity={Math.min(1, p * 1.5)}>
            <FaceDisc x={ROW.x0 + i * ROW.dx} y={ROW.y} r={ROW.r} k={i / 6} grey={mid ? grey : 0} />
          </g>
        );
      })}
      <Chip x={ROW.x0} y={ROW.y + 110} t="FRIENDLY" p={popAt(now, T.ranged + 0.2)} size={24} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={ROW.x0 + 6 * ROW.dx} y={ROW.y + 110} t="THREATENING" p={popAt(now, T.ranged + 1.0)} size={24} fill={PAL.orange} />
      <Chip x={ROW.x0 + 3 * ROW.dx} y={ROW.y - 120} t="LOOKS LIKE A THREAT?" p={popAt(now, T.threat)} size={26} color={PAL.paper} fill={PAL.bad} />
      {/* a full night in bed vs 24 hours awake */}
      {popAt(now, T.fullNight) > 0.01 && (
        <g opacity={Math.min(1, popAt(now, T.fullNight) * 1.5)}>
          <g {...O}>
            <rect x={520} y={780} width={36} height={110} rx={8} fill={PAL.woodDark} />
            <rect x={520} y={830} width={240} height={50} rx={10} fill={PAL.paper} />
            <rect x={556} y={818} width={204} height={30} rx={12} fill={PAL.sky} />
            <rect x={560} y={800} width={70} height={26} rx={12} fill={PAL.paper} />
          </g>
          <Chip x={640} y={960} t="FULL NIGHT'S SLEEP" p={1} size={24} fill={PAL.paper} />
        </g>
      )}
      {popAt(now, T.awake) > 0.01 && (
        <g opacity={Math.min(1, popAt(now, T.awake) * 1.5)}>
          <Clock x={1280} y={840} r={58} h={3} m={0} />
          <Chip x={1280} y={960} t="24 H AWAKE" p={1} size={24} fill={PAL.orange} />
        </g>
      )}
      <Bazi now={now} x={1770} facing={-1} on={now >= T.ranged} mood={now >= T.threat ? "worried" : "happy"} />
    </g>
  );
};
const FacesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.afterNo - 0.1, B1 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={960} y={400} color={FACE_BG} from={<Part9End now={A0} />} to={<FacesView now={now} />} />
        <EraBadge text="2015 · UC BERKELEY" pop={win(now, T.y2015 + 0.5, T.ranged - 0.3, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.walker - 0.3, T.walker))}>
          <NameTagPop now={now} at={T.andrea} x={960} y={260} name="Andrea Goldstein-Piekarski" sub="UC Berkeley" />
        </g>
        <Chip x={960} y={250} t="18 YOUNG ADULTS" p={popAt(now, T.eighteen) * (1 - ramp(now, T.afterNo - 0.4, T.afterNo - 0.1))} size={30} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={940} y={30} w={1200} badge="GOLDSTEIN-PIEKARSKI ET AL. 2015 · J. NEUROSCIENCE" title="No sleep: friendly vs threat harder to tell" line="in the brain, and in the heart" accent={PAL.blue} />
          </g>
        )}
        <PersonIntro now={now} at={T.walker} dur={3.0} src="aware/people/walker-2018.jpg" name="Matthew Walker" sub="sleep scientist" credit="Photo: Remdreamer · CC BY-SA 4.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · a tired radar invents things
const INV_BG = "#e8eef6";
const RS = { x: 900, y: 470, r: 300 };
const RadarFrame: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly now: number }> = ({ x, y, r, now }) => (
  <g>
    <g {...O}>
      <circle cx={x} cy={y} r={r + 34} fill={PAL.navy} strokeWidth={3} />
      <circle cx={x} cy={y} r={r} fill="#163a2e" />
      {[0.33, 0.66].map((k) => (
        <circle key={k} cx={x} cy={y} r={r * k} fill="none" stroke="#3f8f6a" strokeWidth={2} />
      ))}
    </g>
    <g transform={`rotate(${((now * 0.45) % 1) * 360} ${x} ${y})`}>
      <path d={`M ${x} ${y} L ${x} ${y - r}`} stroke="#7fe0b0" strokeWidth={5} />
    </g>
  </g>
);
const InventView: React.FC<{ readonly now: number }> = ({ now }) => {
  const frown = smooth(ramp(now, T.invents, T.invents + 0.8));
  return (
    <g>
      <Room wall={INV_BG} floor="#c9d3df" />
      <RadarFrame x={RS.x} y={RS.y} r={RS.r} now={now} />
      <FaceDisc x={RS.x} y={RS.y} r={110} k={lerp(0.5, 1, frown)} />
      <Chip x={RS.x} y={80} t="MISSES THINGS?" p={popAt(now, T.tiredRadar) * (1 - ramp(now, T.invents - 0.3, T.invents))} size={30} fill="#d9dde3" color="#5c6672" />
      <Chip x={RS.x} y={80} t="INVENTS THINGS" p={popAt(now, T.invents)} size={32} color={PAL.paper} fill={PAL.bad} />
      <Bazi now={now} x={1640} facing={-1} on={now >= T.tiredRadar + 0.3} mood={now >= T.invents ? "worried" : "thinking"} />
    </g>
  );
};
const InventScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={ROW.x0 + 3 * ROW.dx} y={ROW.y} color={INV_BG} from={<FacesView now={B1} />} to={<InventView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · late at the party: a friend yawns
const Y_KEYS: CamKey[] = [
  [B2, 1.0, 2300, 540],
  [B3, 1.0, 2300, 540],
];
const Y_OFF = 2300 - 960;
const YE = { ethan: 2230, friend: 2520 };
const YawnView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const yawn = now >= T.yawns && now < T.yawns + 2.2;
  return (
    <g>
      <SafeShot now={now} keys={Y_KEYS} worldW={PARTY_W}>
        <Party steam={0.4 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <g transform="translate(2660 250)">
            <Clock x={0} y={0} r={56} h={10} m={30} />
          </g>
          <Mark x={1960} y={FEET} scale={1.3} facing={1} expression="happy" leftArm={14} rightArm={14} />
          <Ethan x={YE.ethan} y={FEET} scale={1.4} facing={1} expression={now >= T.yawns + 0.3 ? "worried" : "neutral"} sweat={1} leftArm={14} rightArm={14} />
          <Guest n={0} x={YE.friend} y={FEET} scale={1.3} facing={-1} expression={yawn ? "shock" : "neutral"} leftArm={14} rightArm={14} />
          <Bazi now={now} x={1650} facing={1} on={now >= T.imagine + 0.3} mood={now >= T.yawns ? "surprised" : "thinking"} />
        </Party>
      </SafeShot>
      <Battery x={YE.ethan - Y_OFF + 150} y={FEET - 318 * 1.4 - 20} cells={1} s={0.8} />
      <Chip x={YE.friend - Y_OFF + 150} y={FEET - 318 * 1.3 - 60} t="*yawn*" p={popAt(now, T.yawns) * (now < T.yawns + 2.4 ? 1 : 0)} size={28} />
      <HandCaption now={now} text="it's late" start={T.late} end={T.late + 0.6} hide={T.yawns} x={960} y={110} size={60} light={false} />
    </g>
  );
};
const YawnScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={RS.x} y={RS.y} color="#ffe3c2" from={<InventView now={B2} />} to={<YawnView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Skit 7: follow the yarn
const SK = { ethan: 420, brain: 1050 };
const BOARD = { x: 1180, y: 200, w: 560, h: 440 };
const PINS = [
  { x: 1250, y: 270 },
  { x: 1400, y: 330 },
  { x: 1560, y: 260 },
  { x: 1690, y: 380 },
  { x: 1500, y: 470 },
  { x: 1300, y: 560 },
  { x: 1620, y: 580 },
] as const;
const Corkboard: React.FC<{ readonly now: number; readonly yarnFrom: number; readonly extra?: React.ReactNode }> = ({ now, yarnFrom, extra }) => {
  const yarn = ramp(now, yarnFrom, yarnFrom + 2.5);
  const segs = PINS.length - 1;
  return (
    <g>
      <g {...O}>
        <rect x={BOARD.x - 14} y={BOARD.y - 14} width={BOARD.w + 28} height={BOARD.h + 28} rx={10} fill={PAL.woodDark} strokeWidth={3} />
        <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={4} fill="#d9a066" />
      </g>
      {/* the yawn photo, her cat, the date */}
      <g transform="translate(1210 236) rotate(-5)" {...O}>
        <rect x={0} y={0} width={130} height={150} fill={PAL.paper} />
        <rect x={12} y={12} width={106} height={100} fill="#ffe3c2" />
        <circle cx={65} cy={60} r={30} fill="#fff" />
        <ellipse cx={65} cy={72} rx={9} ry={11} fill="#7a3030" />
        <path d="M 40 32 Q 65 10 90 32 Q 92 44 88 50 Q 65 30 42 50 Q 38 44 40 32 Z" fill="#2b1d18" />
        <Txt x={65} y={136} t="10:30" size={20} color={INK} font={HAND_FONT} />
      </g>
      <g transform="translate(1600 470) rotate(6)" {...O}>
        <rect x={0} y={0} width={120} height={130} fill={PAL.paper} />
        <rect x={10} y={10} width={100} height={84} fill={PAL.skyLight} />
        <path d="M 38 80 Q 30 40 46 30 L 52 44 L 68 44 L 74 30 Q 90 40 82 80 Z" fill="#c9a46a" />
        <path d="M 50 60 L 56 56 M 64 56 L 70 60" strokeWidth={3} />
        <Txt x={60} y={118} t="HER CAT" size={18} color={INK} />
      </g>
      <g transform="translate(1440 300) rotate(-3)" {...O}>
        <rect x={0} y={0} width={150} height={70} fill="#fff7a8" />
        <Txt x={75} y={44} t="APRIL 2022" size={22} color={INK} />
      </g>
      {/* the red yarn, pin to pin */}
      {yarn > 0.001 &&
        PINS.slice(0, -1).map((p, i) => {
          const k = Math.min(1, Math.max(0, yarn * segs - i));
          if (k <= 0) return null;
          const q = PINS[i + 1];
          return <path key={i} d={`M ${p.x} ${p.y} L ${lerp(p.x, q.x, k)} ${lerp(p.y, q.y, k)}`} stroke={PAL.bad} strokeWidth={5} strokeLinecap="round" />;
        })}
      {PINS.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={9} fill={i % 2 ? PAL.blue : PAL.bad} {...O} />
      ))}
      {extra}
    </g>
  );
};
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const l1 = SKIT_LINES[1]?.start ?? SKIT.end;
  const l2 = SKIT_LINES[2]?.start ?? SKIT.end;
  const l4 = SKIT_LINES[4]?.start ?? SKIT.end;
  return (
    <g>
      <rect x={-80} y={-80} width={2080} height={1240} fill="#c9ccd3" stroke="none" />
      <rect x={-80} y={780} width={2080} height={380} fill="#b8bec7" stroke="none" />
      <path d="M -80 780 L 2000 780" {...O} strokeWidth={1.6} />
      <Corkboard now={now} yarnFrom={l2} extra={popAt(now, (SKIT_LINES[2]?.end ?? SKIT.end) - 0.6) > 0.01 ? <Chip x={1460} y={620} t="REVENGE?" p={popAt(now, (SKIT_LINES[2]?.end ?? SKIT.end) - 0.6)} size={26} color={PAL.paper} fill={PAL.bad} /> : null} />
      <Ethan x={SK.ethan} y={FEET} scale={1.4} facing={1} expression={now >= l4 ? "smug" : now >= l1 ? "smug" : "neutral"} leftArm={14} rightArm={14} />
      <Bazi now={now} x={720} facing={1} on={false} mood={now >= l4 ? "wink" : "surprised"} mute />
      <Brain x={SK.brain} y={FEET} scale={1.2} mood={now >= l4 ? "happy" : "shock"} leftArm={24} rightArm={now >= l2 ? 120 : 30} />
      <BrainGear x={SK.brain} y={FEET} scale={1.2} kit="detective" />
    </g>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={YE.friend - Y_OFF} y={FEET - 400} color="#c9ccd3" from={<YawnView now={B3} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B3 + 0.9)
          const p = popAt(now, Math.max(l.start, B3 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 470 : 840} y={isE ? 220 : 200} lines={wrap(l.text)} tx={isE ? SK.ethan + 20 : SK.brain - 30} ty={isE ? FEET - 318 * 1.4 - 92 : FEET - 268 * 1.2 - 70} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · at its best it's accurate; tired, it can't tell
const REAL_BG = "#f4f1e8";
const PH = { x: 470, y: 150, s: 0.9 };
const SarahPhone: React.FC = () => (
  <g transform={`translate(${PH.x} ${PH.y}) scale(${PH.s})`} {...O}>
    <rect x={-180} y={0} width={360} height={640} rx={44} fill={PAL.navy} strokeWidth={3} />
    <rect x={-158} y={34} width={316} height={572} rx={24} fill={PAL.paper} />
    <Txt x={0} y={86} t="Sarah" size={30} color={PAL.navy} />
    <path d="M -158 108 L 158 108" strokeWidth={1.6} />
    <rect x={-138} y={140} width={260} height={110} rx={22} fill="#e3e8ef" />
    <text x={-120} y={185} fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
      honestly that party
    </text>
    <text x={-120} y={225} fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
      was rough for me.
    </text>
  </g>
);
const RR = { x: 1330, y: 470, r: 250 };
const RealView: React.FC<{ readonly now: number }> = ({ now }) => {
  const dots = popAt(now, T.mixes + 0.3);
  const q = popAt(now, T.cantTell);
  return (
    <g>
      <Room wall={REAL_BG} floor="#e2dccb" />
      <SarahPhone />
      <Chip x={PH.x} y={100} t="2 DAYS LATER" p={1} size={30} fill={PAL.mustard} />
      <Chip x={PH.x} y={PH.y + 640 * PH.s + 70} t="REAL" p={popAt(now, T.caught)} size={30} tick />
      <RadarFrame x={RR.x} y={RR.y} r={RR.r} now={now} />
      {dots > 0.01 &&
        [
          [RR.x - 90, RR.y - 70],
          [RR.x + 100, RR.y + 60],
        ].map(([x, y], i) => (
          <g key={i} opacity={Math.min(1, dots * 1.5)}>
            <circle cx={x} cy={y} r={14} fill="#b7ffd9" stroke="none" opacity={0.85 + 0.15 * Math.sin(now * 5 + i)} />
            <Chip x={x} y={y - 46} t={i === 0 ? "REAL?" : "INVENTED?"} p={q} size={22} />
          </g>
        ))}
      <Bazi now={now} x={860} facing={1} on={now >= T.best} mood={now >= T.mixes ? "worried" : "happy"} />
    </g>
  );
};
const RealScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={BOARD.x + BOARD.w / 2} y={BOARD.y + 200} color={REAL_BG} from={<SkitView now={B4} />} to={<RealView now={now} />} />
        <HandCaption now={now} text="it turns against you" start={T.aware + 1.0} end={T.awareEnd} hide={T.mixes} x={1330} y={110} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · "k." · "ok" · a glance → a whole story
const YARN_BG = "#f6efe6";
const ITEMS_Y = [250, 440, 640];
const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly t: string }> = ({ x, y, t }) => (
  <g {...O}>
    <Phone x={x - 110} y={y} s={1.4} />
    <rect x={x - 60} y={y - 40} width={170} height={80} rx={30} fill="#e3e8ef" />
    <path d={`M ${x - 52} ${y + 20} L ${x - 76} ${y + 36} L ${x - 40} ${y + 30}`} fill="#e3e8ef" />
    <text x={x + 25} y={y + 14} textAnchor="middle" fontFamily={HAND_FONT} fontSize={44} fill={INK} stroke="none">
      {t}
    </text>
  </g>
);
const YarnView: React.FC<{ readonly now: number }> = ({ now }) => {
  const at3 = [T.k, T.k + 0.8, T.looksAway];
  const thread = ramp(now, T.story, T.story + 1.4);
  const dial = popAt(now, T.rightBefore);
  return (
    <g>
      <Room wall={YARN_BG} floor="#e2d6c4" />
      <Corkboard now={now} yarnFrom={B5 - 10} />
      {/* yarn from each small thing to the board */}
      {thread > 0.001 &&
        ITEMS_Y.map((y, i) => {
          const k = Math.min(1, Math.max(0, thread * 3 - i));
          const to = PINS[[0, 4, 5][i]];
          const fx = 560;
          return k > 0 ? <path key={i} d={`M ${fx} ${y} Q ${lerp(fx, to.x, 0.5)} ${y - 120} ${lerp(fx, to.x, k)} ${lerp(y, to.y, k)}`} fill="none" stroke={PAL.bad} strokeWidth={4} strokeDasharray="2 0" /> : null;
        })}
      {[0, 1].map((i) => {
        const p = popAt(now, at3[i]);
        return p > 0.01 ? (
          <g key={i} transform={`translate(400 ${ITEMS_Y[i]}) scale(${Math.min(1.08, p)}) translate(-400 ${-ITEMS_Y[i]})`} opacity={Math.min(1, p * 1.5)}>
            <Bubble x={400} y={ITEMS_Y[i]} t={i === 0 ? "k." : "ok"} />
          </g>
        ) : null;
      })}
      {popAt(now, at3[2]) > 0.01 && (
        <g opacity={Math.min(1, popAt(now, at3[2]) * 1.5)}>
          <rect x={250} y={ITEMS_Y[2] - 90} width={310} height={180} rx={18} fill={PAL.paper} {...O} />
          <g transform={`translate(330 ${ITEMS_Y[2] + 75}) scale(0.5)`}>
            <Guest n={3} x={0} y={0} scale={1} facing={1} expression="neutral" leftArm={14} rightArm={14} />
          </g>
          <g {...O}>
            <rect x={450} y={ITEMS_Y[2] - 70} width={80} height={145} rx={4} fill="#a9744f" />
            <circle cx={466} cy={ITEMS_Y[2]} r={5} fill={PAL.mustard} />
          </g>
          <path d={`M 360 ${ITEMS_Y[2] - 70} Q 400 ${ITEMS_Y[2] - 90} 440 ${ITEMS_Y[2] - 60}`} fill="none" stroke={PAL.blue} strokeWidth={3} strokeDasharray="6 6" />
        </g>
      )}
      {dial > 0.01 && (
        <g transform={`translate(1000 560) scale(${Math.min(1.06, dial)}) translate(-1000 -560)`} opacity={Math.min(1, dial * 1.5)}>
          <RadarDial x={1000} y={560} v={1} lock={1} s={0.85} />
        </g>
      )}
      <Chip x={1000} y={840} t="THE STORY FEELS TRUE" p={popAt(now, T.feelsTrue)} size={28} color={PAL.paper} fill={PAL.bad} />
      <Bazi now={now} x={700} facing={1} on={now >= T.shortText + 0.3} mood={now >= T.feelsTrue ? "worried" : "thinking"} scale={0.56} />
    </g>
  );
};
const YarnScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={RR.x} y={RR.y} color={YARN_BG} from={<RealView now={B5} />} to={<YarnView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the whole machine: four doors
const MACH_BG = "#eef0fa";
const DOORS_AT = { x: 900, y: 880, s: 0.9 };
const DX = (i: number) => DOORS_AT.x + (i - 1.5) * 330 * DOORS_AT.s;
const MACH_LINES = [
  ["LETS", "EVERYTHING IN"],
  ["COPIES EVERYONE'S", "WEATHER"],
  ["OUT AT FACES,", "IN AT YOUR HEART"],
  ["ARRIVES ~3 H LATE,", "RADAR INVENTS"],
] as const;
const MachineView: React.FC<{ readonly now: number }> = ({ now }) => {
  const lit = [0, 1, 2, 3].map((i) => smooth(ramp(now, T.machine + i * 0.25, T.machine + i * 0.25 + 0.4)));
  const openT = [T.gate, T.mirror, T.alarm, T.bill];
  const open = openT.map((t, i) => smooth(ramp(now, t, t + 0.5)) * (1 - smooth(ramp(now, (openT[i + 1] ?? T.question) - 0.2, (openT[i + 1] ?? T.question) + 0.3))) * 0.9 + 0.1 * smooth(ramp(now, t, t + 0.5)));
  return (
    <g>
      <Room wall={MACH_BG} floor="#d6d9ea" />
      <FourDoors x={DOORS_AT.x} y={DOORS_AT.y} lit={lit} open={open} s={DOORS_AT.s} />
      {MACH_LINES.map((ls, i) => {
        const p = popAt(now, openT[i]);
        if (p <= 0.01) return null;
        const x = DX(i);
        const second = i === 2 ? popAt(now, T.heart) : 1;
        return (
          <g key={i} transform={`translate(${x} 200) scale(${Math.min(1.06, p)}) translate(${-x} -200)`} opacity={Math.min(1, p * 1.5)}>
            <rect x={x - 140} y={80} width={280} height={240} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
            <DoorIcon i={i} x={x} y={150} s={1.0} />
            <Txt x={x} y={240} t={ls[0]} size={23} color={PAL.navy} />
            <g opacity={second}>
              <Txt x={x} y={278} t={ls[1]} size={23} color={i === 3 ? PAL.bad : PAL.navy} />
            </g>
          </g>
        );
      })}
      <Bazi now={now} x={1750} facing={-1} on={now >= T.machine + 0.3} mood="thinking" />
    </g>
  );
};
const MachineScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={900} y={560} color={MACH_BG} from={<YarnView now={B6} />} to={<MachineView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · can you turn it down?
const TURN_BG = "#fdeee6";
const DIAL = { x: 960, y: 500, s: 1.6 };
const TurnView: React.FC<{ readonly now: number }> = ({ now }) => {
  const reach = smooth(ramp(now, T.turnDown, T.turnDown + 1.0));
  const hx = lerp(2000, DIAL.x + 230, reach);
  const hy = DIAL.y + 40;
  return (
    <g>
      <Room wall={TURN_BG} floor="#ecd2c2" />
      <RadarDial x={DIAL.x} y={DIAL.y} v={1} lock={1} s={DIAL.s} />
      {reach > 0.01 && (
        <g>
          <path d={`M 2000 ${hy + 30} L ${hx + 40} ${hy}`} stroke={INK} strokeWidth={40} strokeLinecap="round" />
          <path d={`M 2000 ${hy + 30} L ${hx + 40} ${hy}`} stroke={ETHAN.shirt} strokeWidth={34} strokeLinecap="round" />
          <Hand x={hx + 30} y={hy} dir={-90} side={1} k={2.2} sw={2.4} />
        </g>
      )}
      <Chip x={DIAL.x} y={100} t="ONE QUESTION" p={popAt(now, T.question)} size={30} />
      <HandCaption now={now} text="can you turn it down?" start={T.turnDown} end={T.turnDown + 1.2} x={DIAL.x} y={900} size={64} light={false} />
      <Bazi now={now} x={300} facing={1} on={now >= T.question + 0.2} mood="thinking" />
    </g>
  );
};
const TurnScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B7} x={DX(3)} y={500} color={TURN_BG} from={<MachineView now={B7} />} to={<TurnView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · Ch 8: the good news — keep the radar
const C_KEYS: CamKey[] = [
  [B8, 1.0, 1330, 540],
  [B10 + 30, 1.0, 1330, 540],
];
const C_OFF = 1330 - 960;
const GOOD_E = 1180;
const CALLS = [
  { x: 1050, k: 0, t: T.friendNight },
  { x: 1340, k: 1, t: T.pattern },
  { x: 1630, k: 2, t: T.idea },
] as const;
const CallIcon: React.FC<{ readonly k: number; readonly x: number; readonly y: number }> = ({ k, x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <circle cx={0} cy={0} r={86} fill={PAL.paper} strokeWidth={3} />
    {k === 0 && (
      <g>
        <rect x={-30} y={-52} width={60} height={104} rx={12} fill={PAL.navy} />
        <rect x={-24} y={-42} width={48} height={80} rx={6} fill={PAL.skyLight} />
        <circle cx={30} cy={34} r={20} fill={PAL.blue} />
        <path d="M 20 34 L 28 42 L 42 26" fill="none" stroke={PAL.paper} strokeWidth={4} />
      </g>
    )}
    {k === 1 &&
      [[-44, 10], [-14, -30], [20, -6], [46, -40], [10, 34]].map(([dx, dy], i, arr) => (
        <g key={i}>
          {i > 0 && <path d={`M ${arr[i - 1][0]} ${arr[i - 1][1]} L ${dx} ${dy}`} stroke="#e9b949" strokeWidth={4} />}
          <circle cx={dx} cy={dy} r={9} fill="#f2c14e" strokeWidth={1.6} />
        </g>
      ))}
    {k === 2 && (
      <g>
        <circle cx={0} cy={-12} r={34} fill="#ffe58a" />
        <rect x={-14} y={20} width={28} height={22} rx={4} fill="#9aa3ad" />
        <path d="M -48 -40 L -60 -50 M 48 -40 L 60 -50 M 0 -58 L 0 -72" strokeWidth={4} />
      </g>
    )}
  </g>
);
const GoodView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const head = FEET - 318 * 1.4;
  return (
    <g>
      <SafeShot now={now} keys={C_KEYS} worldW={PARTY_W}>
        <Party steam={0.4 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <Ethan x={GOOD_E} y={FEET} scale={1.4} facing={1} expression="happy" leftArm={14} rightArm={14} />
          <g>
            <path d={`M ${GOOD_E + 10} ${head - 60} L ${GOOD_E + 26} ${head - 110}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
            <Dish x={GOOD_E + 26} y={head - 110} aim={20} s={0.75} stem={false} />
          </g>
          <Bazi now={now} x={760} facing={1} on={now >= T.goodNews + 0.3} mood="happy" />
        </Party>
      </SafeShot>
      {CALLS.map((c) => {
        const p = popAt(now, c.t);
        return p > 0.01 ? (
          <g key={c.k} transform={`translate(${c.x} 230) scale(${Math.min(1.08, p)}) translate(${-c.x} -230)`} opacity={Math.min(1, p * 1.5)}>
            <CallIcon k={c.k} x={c.x} y={230} />
          </g>
        ) : null;
      })}
      <Chip x={GOOD_E - C_OFF} y={140} t="KEEP THE RADAR" p={popAt(now, T.ripOut)} size={28} tick />
      <Chip x={CALLS[1].x} y={370} t="CARSON 2003" p={popAt(now, T.carson)} size={24} fill={PAL.mustard} />
      <Chip x={CALLS[2].x} y={370} t="ZABELINA 2015" p={popAt(now, T.zabelina)} size={24} fill={PAL.mustard} />
    </g>
  );
};
const GoodScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B8} x={DIAL.x} y={DIAL.y} color="#f6d9b8" from={<TurnView now={B8} />} to={<GoodView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ J · a volume knob, three moves
const KNOB_BG = "#eef6f0";
const KN = { x: 700, y: 500 };
const VolumeKnob: React.FC<{ readonly x: number; readonly y: number; readonly v: number; readonly s?: number }> = ({ x, y, v, s = 1 }) => {
  const a = -135 + 270 * v;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
      {Array.from({ length: 11 }, (_, k) => {
        const t = ((-135 + k * 27) * Math.PI) / 180;
        return <path key={k} d={`M ${Math.sin(t) * 168} ${-Math.cos(t) * 168} L ${Math.sin(t) * 186} ${-Math.cos(t) * 186}`} strokeWidth={4} />;
      })}
      <circle cx={0} cy={0} r={150} fill="#5c6672" strokeWidth={3} />
      {Array.from({ length: 24 }, (_, k) => (
        <path key={k} transform={`rotate(${k * 15})`} d="M 0 -150 L 0 -138" stroke="#2d2f45" strokeWidth={4} />
      ))}
      <circle cx={0} cy={0} r={120} fill="#8d949c" />
      <g transform={`rotate(${a})`}>
        <rect x={-8} y={-112} width={16} height={56} rx={8} fill={PAL.paper} />
      </g>
    </g>
  );
};
const KnobView: React.FC<{ readonly now: number }> = ({ now }) => {
  const swap = smooth(ramp(now, T.knob + 0.3, T.knob + 1.1));
  const v = lerp(1, 0.55, smooth(ramp(now, T.knob + 1.2, T.knob + 2.4)));
  return (
    <g>
      <Room wall={KNOB_BG} floor="#cfdccf" />
      {swap < 0.99 && (
        <g opacity={1 - swap}>
          <RadarDial x={KN.x} y={KN.y} v={1} lock={1 - swap} s={1.3} />
        </g>
      )}
      {swap > 0.01 && (
        <g opacity={swap}>
          <VolumeKnob x={KN.x} y={KN.y} v={v} s={1.3} />
          <Txt x={KN.x} y={KN.y + 300} t="VOLUME" size={36} color={PAL.navy} />
          <Txt x={KN.x - 230} y={KN.y + 230} t="LOW" size={28} color={PAL.blue} />
          <Txt x={KN.x + 230} y={KN.y + 230} t="HIGH" size={28} color={PAL.bad} />
        </g>
      )}
      {[0, 1, 2].map((i) => {
        const p = popAt(now, T.threeMoves + 0.3 + i * 0.3);
        if (p <= 0.01) return null;
        const x = 1180 + i * 170;
        return (
          <g key={i} transform={`translate(${x} 470) rotate(${(i - 1) * 8 * p}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
            <rect x={-90} y={-130} width={180} height={260} rx={18} fill={[PAL.skyLight, PAL.lavender, PAL.mustard][i]} {...O} strokeWidth={3} />
            <Txt x={0} y={30} t={String(i + 1)} size={110} color={PAL.navy} />
          </g>
        );
      })}
      <Chip x={1350} y={180} t="EACH ONE BACKED BY RESEARCH" p={popAt(now, T.threeMoves + 1.2)} size={26} />
      <Bazi now={now} x={1790} facing={-1} on={now >= T.knob + 0.3} mood="happy" />
    </g>
  );
};
const KnobScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B9} x={CALLS[1].x} y={230} color={KNOB_BG} from={<GoodView now={B9} />} to={<KnobView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K/M · move 1 on the couch: not my weather; care, don't carry
const COUCH = { ethan: 1215, sarah: 1490 };
const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = "#b8bec7" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {[[-40, 6, 34], [0, -14, 42], [40, 4, 34], [0, 18, 34]].map(([dx, dy, r], i) => (
      <circle key={i} cx={dx} cy={dy} r={r} fill={c} />
    ))}
    <ellipse cx={0} cy={6} rx={66} ry={30} fill={c} stroke="none" />
  </g>
);
const Sun: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g transform={`translate(${x} ${y}) rotate(${now * 10})`} {...O}>
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} transform={`rotate(${i * 45})`} d="M 0 -48 L 0 -64" strokeWidth={5} stroke={PAL.orange} />
    ))}
    <circle cx={0} cy={0} r={36} fill="#ffd56a" />
  </g>
);
const Thermostat: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly off: number }> = ({ x, y, p, off }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <rect x={-56} y={-56} width={112} height={112} rx={18} fill={PAL.paper} strokeWidth={3} />
      <circle cx={0} cy={0} r={38} fill="#e3e8ef" />
      <path d="M -28 18 A 34 34 0 1 1 28 18" fill="none" stroke={off > 0.5 ? "#b8bec7" : PAL.orange} strokeWidth={6} />
      <path d={off > 0.5 ? "M 0 0 L -22 10" : "M 0 0 L 18 -20"} strokeWidth={4} />
      <circle cx={0} cy={0} r={6} fill={INK} />
      {off > 0.01 && <Txt x={0} y={88} t="OFF" size={28} color="#5c6672" />}
    </g>
  ) : null;
/** A glass of water held at the grip point (origin), fingers wrapped round its side. */
const Glass: React.FC<{ readonly fingers?: boolean }> = ({ fingers = true }) => (
  <g {...O} transform="translate(0 30)">
    <path d="M -20 -70 L 20 -70 L 16 0 L -16 0 Z" fill="#e8f4fb" />
    <path d="M -18 -48 L 18 -48 L 16 0 L -16 0 Z" fill="#b9dcf2" stroke="none" />
    <path d="M -20 -70 L 20 -70 L 16 0 L -16 0 Z" fill="none" />
    {fingers &&
      [0, 1, 2].map((i) => <rect key={i} x={-28} y={-52 + i * 12} width={24} height={11} rx={5} fill="#fff" strokeWidth={2} />)}
  </g>
);
const CouchView: React.FC<{ readonly now: number; readonly phase: "one" | "care" }> = ({ now, phase }) => {
  const f = useCurrentFrame();
  const care = phase === "care";
  const offer = care ? smooth(ramp(now, T.stillCare, T.stillCare + 0.6)) * (1 - smooth(ramp(now, T.carry, T.carry + 0.4))) : 0;
  const handed = care && now >= T.carry + 0.2;
  const eh = seatHead(1.4);
  const tight = !care && now >= T.chest && now < T.usuallyNot + 0.6;
  return (
    <g>
      <SafeShot now={now} keys={C_KEYS} worldW={PARTY_W}>
        <Party steam={0.4 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <Sarah x={COUCH.sarah} y={FEET} scale={1.3} sitting facing={-1} expression={handed ? "neutral" : "worried"} leftArm={14} rightArm={14} hold={handed ? <Glass fingers={false} /> : undefined} />
          <Ethan
            x={COUCH.ethan}
            y={FEET}
            scale={1.4}
            sitting
            facing={1}
            expression={tight ? "worried" : "happy"}
            leftArm={14}
            rightArm={offer > 0.05 ? lerp(14, 70, offer) : 14}
            rightItem={offer > 0.3 ? <Glass /> : undefined}
          />
          {tight && (
            <g transform={`translate(${COUCH.ethan} ${FEET - 225}) scale(${1 + 0.06 * Math.sin(now * 6)})`}>
              <circle cx={0} cy={0} r={26} fill={PAL.bad} opacity={0.22} stroke="none" />
              <path d="M -14 -4 C -9 -18 12 -16 12 -2 C 12 12 -10 14 -10 2 C -10 -8 7 -8 7 0" fill="none" stroke="#5a2430" strokeWidth={4.5} strokeLinecap="round" />
            </g>
          )}
          <Bazi now={now} x={760} facing={1} on={care ? now >= T.stillCare : now >= T.moveOne + 0.3} mood={care ? "happy" : now >= T.usuallyNot ? "happy" : "thinking"} />
        </Party>
      </SafeShot>
      {/* her weather stays hers; his sky stays clear */}
      {(care || popAt(now, T.weather) > 0.01) && (
        <g opacity={care ? 1 : Math.min(1, popAt(now, T.weather) * 1.5)}>
          <Cloud x={COUCH.sarah - C_OFF + 10} y={seatHead(1.3) - 160} s={0.9} />
          <Sun x={COUCH.ethan - C_OFF - 10} y={eh - 160} now={now} />
        </g>
      )}
      {!care && (
        <g>
          <Thermostat x={640} y={300} p={popAt(now, T.iNoticed)} off={smooth(ramp(now, T.usuallyNot, T.usuallyNot + 0.4))} />
          {[
            { x: 1250, t: "WHAT DID I NOTICE?", at: T.whatNotice, ans: "Sarah is stressed", ok: true, ansAt: T.iNoticed + 0.4 },
            { x: 1660, t: "IS IT MINE TO FIX?", at: T.mineToFix, ans: "fix her mood?", ok: false, ansAt: T.soFix + 0.4 },
          ].map((b) => {
            const p = popAt(now, b.at);
            if (p <= 0.01) return null;
            const a = popAt(now, b.ansAt);
            return (
              <g key={b.t} opacity={Math.min(1, p * 1.5)}>
                <rect x={b.x - 190} y={90} width={380} height={180} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
                <Txt x={b.x} y={140} t={b.t} size={28} color={PAL.navy} />
                {a > 0.01 && (
                  <g opacity={Math.min(1, a * 1.5)}>
                    <Txt x={b.x - 26} y={215} t={b.ans} size={32} color={INK} font={HAND_FONT} />
                    <circle cx={b.x + 150} cy={205} r={22} fill={b.ok ? PAL.blue : PAL.bad} {...O} />
                    <path d={b.ok ? `M ${b.x + 140} 205 L ${b.x + 148} 214 L ${b.x + 162} 196` : `M ${b.x + 142} 197 L ${b.x + 158} 213 M ${b.x + 158} 197 L ${b.x + 142} 213`} fill="none" stroke={PAL.paper} strokeWidth={4} strokeLinecap="round" />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
      {care && (
        <g>
          <Chip x={1250} y={130} t="CARE" p={popAt(now, T.stillCare)} size={34} tick />
          <Chip x={1600} y={130} t="DON'T CARRY IT" p={popAt(now, T.carry)} size={34} fill={PAL.skyLight} color={PAL.navy} />
        </g>
      )}
      {/* move cards, top left */}
      <MoveCard n={1} t="NOT MY WEATHER" x={330} y={110} p={care ? 1 - smooth(ramp(now, T.moveTwo - 0.3, T.moveTwo)) : popAt(now, T.weather)} />
      {care && <MoveCard n={2} t="NAME IT" sub="in the third person" x={330} y={110} p={popAt(now, T.moveTwo)} />}
    </g>
  );
};
const MoveCard: React.FC<{ readonly n: number; readonly t: string; readonly sub?: string; readonly x: number; readonly y: number; readonly p: number }> = ({ n, t, sub, x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-260} y={-60} width={520} height={sub ? 150 : 120} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <circle cx={-200} cy={0} r={38} fill={n === 1 ? PAL.skyLight : PAL.lavender} {...O} />
      <Txt x={-200} y={16} t={String(n)} size={46} color={PAL.navy} />
      <Txt x={50} y={14} t={t} size={36} color={PAL.navy} />
      {sub && <Txt x={50} y={66} t={sub} size={30} color={PAL.coral} font={HAND_FONT} />}
    </g>
  ) : null;
const MoveOneScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B10} x={1180} y={470} color="#f6d9b8" from={<KnobView now={B10} />} to={<CouchView now={now} phase="one" />} />
        <HandCaption now={now} text="split the moment in two" start={T.split} end={T.split + 1.2} hide={T.whatNotice} x={1450} y={180} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ L · Klimecki, Leiberg, Ricard & Singer 2014
const SING_BG = "#f4effa";
const BARS = { y0: 800, h: 360, w: 150 };
const SingerView: React.FC<{ readonly now: number }> = ({ now }) => {
  const negUp = smooth(ramp(now, T.negUp, T.negUp + 0.8));
  const back = smooth(ramp(now, T.reversed, T.reversed + 0.8));
  const pos = smooth(ramp(now, T.positive, T.positive + 0.8));
  const neg = lerp(0.25, 0.85, negUp) - 0.6 * back;
  const groups = [
    { x: 620, t: "AFTER EMPATHY TRAINING", at: T.empathy },
    { x: 1180, t: "AFTER COMPASSION TRAINING", at: T.compassion },
  ];
  return (
    <g>
      <Room wall={SING_BG} floor="#ddd3ea" />
      <path d={`M 380 ${BARS.y0} L 1460 ${BARS.y0}`} {...O} strokeWidth={4} />
      {groups.map((g, gi) => {
        const p = popAt(now, g.at);
        if (p <= 0.01) return null;
        const nh = gi === 0 ? lerp(0.25, 0.85, negUp) : Math.max(0.25, neg);
        const ph = gi === 0 ? 0.3 : lerp(0.3, 0.75, pos);
        return (
          <g key={g.t} opacity={Math.min(1, p * 1.5)}>
            <rect x={g.x - BARS.w - 10} y={BARS.y0 - BARS.h * nh} width={BARS.w} height={BARS.h * nh} rx={8} fill={PAL.orange} {...O} />
            <rect x={g.x + 10} y={BARS.y0 - BARS.h * ph} width={BARS.w} height={BARS.h * ph} rx={8} fill={PAL.blue} {...O} />
            <Txt x={g.x} y={BARS.y0 + 50} t={g.t} size={26} color={PAL.navy} />
          </g>
        );
      })}
      <Chip x={600} y={960} t="NEGATIVE FEELINGS" p={popAt(now, T.negUp)} size={24} fill={PAL.orange} />
      <Chip x={960} y={960} t="POSITIVE FEELINGS" p={popAt(now, T.negUp + 0.4)} size={24} fill={PAL.blue} color={PAL.paper} />
      <Txt x={1280} y={970} t="(illustration)" size={24} color="#7d8796" font={HAND_FONT} />
      <Bazi now={now} x={1720} facing={-1} on={now >= T.singer + 0.3} mood={now >= T.reversed ? "happy" : "thinking"} />
    </g>
  );
};
const SingerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.singer + 0.6, B12 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B11} x={1450} y={180} color={SING_BG} from={<CouchView now={B11} phase="one" />} to={<SingerView now={now} />} />
        <g opacity={1 - smooth(ramp(now, T.singer + 0.3, T.singer + 0.6))}>
          <NameTagPop now={now} at={T.singer - 0.05} x={960} y={250} name="Tania Singer" sub="her team, 2014" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={920} y={30} w={1180} badge="KLIMECKI, LEIBERG, RICARD & SINGER 2014 · SCAN" title="Empathy training, then compassion training" line="feeling along vs caring from a steady place" accent={PAL.plum} />
          </g>
        )}
        <HandCaption now={now} text="from a steady place" start={T.steady} end={T.steadyEnd} x={1180} y={360} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};
const CareScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B12} x={1180} y={500} color="#f6d9b8" from={<SingerView now={B12} />} to={<CouchView now={now} phase="care" />} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 10's last frame (the couch, MOVE 2 · NAME IT card): Part 11 opens on it. */
export const Part10End: React.FC<{ readonly now: number }> = ({ now }) => <CouchView now={now} phase="care" />;

export const CH10_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: FacesScene },
  { from: B1, to: B2, C: InventScene },
  { from: B2, to: B3, C: YawnScene },
  { from: B3, to: B4, C: SkitScene },
  { from: B4, to: B5, C: RealScene },
  { from: B5, to: B6, C: YarnScene },
  { from: B6, to: B7, C: MachineScene },
  { from: B7, to: B8, C: TurnScene },
  { from: B8, to: B9, C: GoodScene },
  { from: B9, to: B10, C: KnobScene },
  { from: B10, to: B11, C: MoveOneScene },
  { from: B11, to: B12, C: SingerScene },
  { from: B12, to: PART10_END + 1.5, C: CareScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). No heavy cue in this part. One-off: clank (the
// padlock drops off as the dial becomes a volume knob).
export const CH10_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh" },
  { at: T.y2015 + 0.5, name: "swipe" },
  { at: T.andrea, name: "pop-small" },
  { at: T.walker, name: "camera-shutter" },
  { at: T.eighteen, name: "pop" },
  { at: T.ranged, name: "pop-small" },
  { at: T.ranged + 0.6, name: "pop-small" },
  { at: T.fullNight, name: "click" },
  { at: T.awake, name: "clock-tick" },
  { at: T.afterNo - 0.1, name: "pop" },
  { at: T.worse, name: "swipe" },
  { at: T.threat, name: "pop" },
  { at: B1 + 0.02, name: "whoosh-soft" },
  { at: T.invents, name: "marker" },
  { at: B2 + 0.02, name: "whoosh" },
  { at: T.yawns, name: "pop-small" },
  { at: B3 + 0.02, name: "whoosh-soft" },
  ...SKIT_LINES.map((l) => ({ at: Math.max(l.start, B3 + 0.9), name: "pop-small" as const })),
  { at: (SKIT_LINES[2]?.start ?? SKIT.start) + 0.1, name: "swipe" },
  { at: (SKIT_LINES[2]?.end ?? SKIT.end) - 0.6, name: "pop" },
  { at: B4 + 0.02, name: "whoosh" },
  { at: T.aware + 1.0, name: "marker" },
  { at: T.caught, name: "ding" },
  { at: T.mixes + 0.3, name: "pop-small" },
  { at: T.cantTell, name: "click" },
  { at: B5 + 0.02, name: "whoosh-soft" },
  { at: T.k, name: "pop" },
  { at: T.k + 0.8, name: "pop-small" },
  { at: T.looksAway, name: "pop" },
  { at: T.story, name: "swipe" },
  { at: T.rightBefore, name: "click" },
  { at: T.feelsTrue, name: "pop-small" },
  { at: B6 + 0.02, name: "whoosh" },
  { at: T.machine, name: "sparkle-twinkle" },
  { at: T.gate, name: "pop" },
  { at: T.mirror, name: "pop-small" },
  { at: T.alarm, name: "pop" },
  { at: T.bill, name: "pop-small" },
  { at: B7 + 0.02, name: "whoosh-soft" },
  { at: T.question, name: "ding" },
  { at: T.turnDown, name: "swipe" },
  { at: B8 + 0.02, name: "whoosh" },
  { at: T.ripOut, name: "pop" },
  { at: T.friendNight, name: "pop-small" },
  { at: T.pattern, name: "sparkle-twinkle" },
  { at: T.idea, name: "ding" },
  { at: T.carson, name: "pop-small" },
  { at: T.zabelina, name: "pop-small" },
  { at: B9 + 0.02, name: "whoosh-soft" },
  { at: T.knob + 0.3, name: "clank", gain: 0.5 },
  { at: T.knob + 1.2, name: "click" },
  { at: T.threeMoves + 0.3, name: "swipe" },
  { at: T.threeMoves + 0.9, name: "swipe" },
  { at: B10 + 0.02, name: "whoosh" },
  { at: T.weather, name: "pop" },
  { at: T.chest, name: "pop-small" },
  { at: T.split, name: "marker" },
  { at: T.whatNotice, name: "pop" },
  { at: T.mineToFix, name: "pop-small" },
  { at: T.iNoticed + 0.4, name: "click" },
  { at: T.soFix + 0.4, name: "click" },
  { at: T.usuallyNot, name: "click" },
  { at: B11 + 0.02, name: "whoosh-soft" },
  { at: T.singer, name: "pop-small" },
  { at: T.singer + 0.6, name: "pop" },
  { at: T.negUp, name: "swipe" },
  { at: T.compassion, name: "pop-small" },
  { at: T.steady, name: "marker" },
  { at: T.reversed, name: "swipe" },
  { at: T.positive, name: "sparkle-twinkle" },
  { at: B12 + 0.02, name: "whoosh" },
  { at: T.stillCare, name: "pop" },
  { at: T.carry, name: "ding" },
  { at: T.moveTwo, name: "pop" },
];
