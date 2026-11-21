// Story 08 · Part 9: "Hard mental control seems to leave…" → "…to slide that way on a bad night." (PART8_END 1414.04 →
// PART9_END 1594.63). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 510–575). Ch 6 → Ch 7.
//  A  BROOM: glutamate dots in the front of the brain; "leaves something behind" → a little broom sweeps them: NEEDS CLEARING.
//  B  THE RECEIPT FILLS (party, evening): SORTING THE ROOM · 8 MOODS COPIED · SMALL REPAIRS · SMILING ANYWAY.
//  C  SURFACE ACTING: Ethan raises a smiling mask on a stick in front of his tired face; Hülsheger & Schewe 2011 card
//     (95 studies; name cards — no free photos on Commons/Wikipedia, searched 2026-10-25); EMOTIONAL EXHAUSTION.
//  D  The receipt again: every item glows gold (the glutamate colour): QUIET, INVISIBLE, SELF-CONTROL WORK.
//  E  SKIT 6 (bubbles): Ethan on a couch in socks; the Brain hands him a very long receipt.
//  F  IT ARRIVES LATER: a clock spins forward; 2017 · HELSINKI, Leikas + Ilmarinen name cards (no free photos), card
//     48 people · 12 days · 5 check-ins a day; a volunteer's phone pings a two-question survey.
//  G  THE GRAPH (illustration): mood ↑ / tiredness ↓ now, tiredness ↑ about 3 h later; "happy now, tired later";
//     Leikas 2020 follow-up card (2–3 h); INTROVERT and EXTRAVERT with the same delayed dip.
//  H  ETHAN'S EVENING: 8:00 PM party · 10:00 PM car · 10:30 PM bed — the receipt drops on his chest.
//  I  THE RADAR ROOM (inside his head, its own one-screen set): lights dim, the sweep wobbles, ghost dots: STILL ON · LESS ACCURATE · SEES THINGS…
//  J  RADAR ANGELS callback: the 1945 IWM photo (as in the hook), then a 2D radar screen: BIRDS + NOT A PLANE.
//  K  A NEUTRAL FACE on an easel; the Brain draws angry eyebrows on it with a marker.
//  L  HYPER-MENTALIZING card; 2006 · MASC TEST; Isabel Dziobek REAL PHOTO (Commons CC BY-SA 4.0); the Dziobek 2006 card.
//  M  THE FILM TEST: a film that pauses, WHAT IS SHE THINKING? TOO LITTLE · JUST RIGHT · TOO MUCH; "secret insult?".
//  N  SHARP 2011 (name card — no free photo): card 111 teens; TOO MUCH answers rise with traits (illustration);
//     "over-reading"; A CLINICAL GROUP; Ethan slides from READING toward OVER-READING with a low battery.
// Facts (review.md): Wiehler et al. 2022; Hülsheger & Schewe 2011 (J. Occup. Health Psychol., 95 studies); Leikas &
// Ilmarinen 2017 (J. Personality: 48 people, 12 days, 5/day) + Leikas 2020 Heliyon (2–3 h); Dziobek et al. 2006 (MASC);
// Sharp et al. 2011 (JAACAP, 111 teen inpatients). Bazi in every scene.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART8_END, Part8End } from "../part8/ch8";
import { LIE, LyingEthan } from "../part7/ch7";
import { BrainSide } from "../part3/ch3";
import { Chip, NameTagPop, Speech, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, Guest, Mark, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Bedroom, Couch, FEET, PARTY_W, Party, Phone, SkitSet } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { ArchivePhoto, EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, walk } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const GLU = "#f2c14e";

export const PART9_START = PART8_END;
const A0 = PART9_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 6)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  hardControl: at("Hard mental control", A0),
  leave: at("leave something behind", A0),
  clearing: at("needs clearing", A0),
  thinkBack: at("Now think back to the party", A0),
  filtering: at("filtering the room by hand", A0),
  copying: at("Copying eight moods", A0),
  fixing: at("Fixing the conversation", A0),
  smiling: at("Smiling while his chest was tight", A0),
  lastOne: at("That last one has its own research", A0),
  showing: at("Showing a feeling you don't have", A0),
  hiding: at("or hiding one you do", A0),
  surface: at("call it surface acting", A0) + 0.35,
  surfaceEnd: endOf("call it surface acting", A0),
  review: at("A big 2011 review", A0),
  ninety: at("ninety-five studies", A0),
  hulsheger: at("Ute Hülsheger", A0),
  schewe: at("Anna Schewe", A0),
  worse: at("goes with worse well-being", A0),
  exhaustion: at("emotional exhaustion", A0),
  every: at("Every item on that list", A0),
  quiet: at("Quiet invisible", A0),
  selfWork: at("self-control work", A0),
  strangest: at("strangest part of the bill", A0),
  later: at("It arrives later", A0),
  laterEnd: endOf("It arrives later", A0),
  y2017: at("In 2017", A0),
  leikas: at("Sointu Leikas", A0),
  ilmarinen: at("Ville-Juhani Ilmarinen", A0),
  fortyEight: at("forty-eight people", A0),
  fiveTimes: at("five times a day", A0),
  reported: at("people reported how", A0),
  outgoing: at("When people acted outgoing", A0),
  better: at("felt better in the moment", A0),
  lessTired: at("and less tired", A0),
  threeHours: at("about three hours later", A0),
  moreTired: at("they felt more tired", A0),
  moreTiredEnd: endOf("they felt more tired", A0),
  followUp: at("A follow-up study", A0),
  introverts: at("introverts or extraverts", A0),
  ethanLaughs: at("So Ethan laughs at the party", A0),
  car: at("Feels fine in the car", A0),
  halfPast: at("at half past ten", A0),
  lands: at("the bill lands all at once", A0),
  landsEnd: endOf("the bill lands all at once", A0),
  whenLands: at("And when the bill lands", A0),
  notOff: at("It doesn't switch off", A0),
  lessAcc: at("It gets less accurate", A0),
  seeing: at("starts seeing things that aren't there", A0),
  angels: at("Remember the radar angels", A0),
  birds: at("Sometimes they were birds", A0),
  screenShowed: at("And sometimes the screen showed", A0),
  notPlanes: at("weren't planes at all", A0),
  tiredRadar: at("A tired overloaded social radar", A0),
  faces: at("reading meaning into faces", A0),
  facesEnd: endOf("reading meaning into faces", A0),
  psych: at("Psychologists have a name for reading", A0),
  hyper: at("Hyper-mentalizing", A0),
  filmTest: at("One way to measure it", A0),
  dziobek: at("Isabel Dziobek", A0),
  masc: at("the Movie for the Assessment", A0),
  watch: at("You watch a short film", A0),
  stops: at("it stops now and then", A0),
  tooLittle: at("read too little into people", A0),
  tooMuch: at("But some read too much", A0),
  insult: at("becomes a secret insult", A0),
  insultEnd: endOf("becomes a secret insult", A0),
  y2011: at("In 2011", A0),
  sharp: at("Carla Sharp", A0),
  borderline: at("borderline personality traits", A0),
  tooMuchAns: at("too much answers", A0),
  missing: at("They weren't missing", A0),
  overReading: at("They were over-reading them", A0),
  overReadingEnd: endOf("They were over-reading them", A0),
  clinical: at("That was a clinical group", A0),
  diagnosis: at("you don't need a diagnosis", A0),
  badNight: at("on a bad night", A0),
  badNightEnd: endOf("on a bad night", A0),
  next: at("In 2015", A0),
};
export const PART9_END = (T.badNightEnd + T.next) / 2;

const B1 = T.thinkBack - 0.3; // the receipt fills (party)
const B2 = T.lastOne - 0.3; // surface acting
const B3 = T.every - 0.3; // the receipt glows
const B4 = SKIT.start - 0.3; // skit 6
const B5 = SKIT.end + 0.25; // it arrives later · Leikas 2017
const B6 = T.outgoing - 0.3; // the graph
const B7 = T.ethanLaughs - 0.3; // 8:00 · 10:00 · 10:30
const B8 = T.whenLands - 0.3; // the radar room
const B9 = T.angels - 0.3; // radar angels
const B10 = T.tiredRadar - 0.3; // the face on the easel
const B11 = T.psych - 0.3; // hyper-mentalizing · Dziobek
const B12 = T.watch - 0.3; // the film test
const B13 = T.y2011 - 0.3; // Sharp 2011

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
/** Bazi's two stances (as Parts 2–8): presenting = staff upright + the open arm on the side he faces; else at rest. */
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
/** A plain room: wall + floor. */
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

// ================================================================ A · something left behind: sweep it up
const BROOM_BG = "#fff3e3";
const BRN = { x: 860, y: 560, s: 1.3 };
const DOTS = Array.from({ length: 14 }, (_, i) => ({ x: BRN.x + (-200 + (i % 5) * 30 + (Math.floor(i / 5) % 2) * 14) * BRN.s, y: BRN.y + (-120 + Math.floor(i / 5) * 30) * BRN.s }));
const BroomView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sweep = ramp(now, T.clearing - 0.3, T.clearing + 2.4);
  const bx = lerp(DOTS[0].x - 40, DOTS[4].x + 60, (Math.sin(sweep * Math.PI * 3 - Math.PI / 2) + 1) / 2);
  const by = BRN.y - 20;
  const broom = smooth(ramp(now, T.clearing - 0.6, T.clearing - 0.2));
  return (
    <g>
      <Room wall={BROOM_BG} floor="#ecd9b5" />
      <BrainSide x={BRN.x} y={BRN.y} s={BRN.s} now={now} />
      {DOTS.map((d, i) => {
        const gone = smooth(ramp(sweep, i / 16, i / 16 + 0.12));
        return gone < 0.99 ? <circle key={i} cx={d.x + gone * 40} cy={d.y + gone * 10} r={11} fill={GLU} stroke={INK} strokeWidth={1.6} opacity={1 - gone} /> : null;
      })}
      {broom > 0.01 && (
        <g opacity={broom} {...O}>
          <path d={`M ${bx + 70} ${by - 150} L ${bx} ${by}`} stroke={PAL.woodDark} strokeWidth={9} />
          <path d={`M ${bx - 34} ${by - 4} L ${bx + 26} ${by - 4} L ${bx + 44} ${by + 44} L ${bx - 44} ${by + 44} Z`} fill={PAL.mustard} />
          <path d={`M ${bx - 26} ${by + 10} L ${bx - 32} ${by + 40} M ${bx} ${by + 10} L ${bx} ${by + 40} M ${bx + 24} ${by + 10} L ${bx + 30} ${by + 40}`} strokeWidth={1.8} />
        </g>
      )}
      <Txt x={DOTS[0].x - 20} y={BRN.y - 300} t="← FRONT" size={26} color="#7d8796" />
      <Chip x={BRN.x} y={990} t="SOMETHING LEFT BEHIND" p={popAt(now, T.leave) * (1 - ramp(now, T.clearing - 0.3, T.clearing))} size={28} fill={GLU} />
      <Chip x={BRN.x} y={990} t="NEEDS CLEARING" p={popAt(now, T.clearing)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      <Bazi now={now} x={1660} facing={-1} on={now >= T.leave} mood={now >= T.clearing ? "happy" : "thinking"} />
    </g>
  );
};
const BroomScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={500} y={500} color={BROOM_BG} from={<Part8End now={A0} />} to={<BroomView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B/D · the party, and the bill's line items
const P_KEYS: CamKey[] = [
  [B1, 1.0, 2300, 540],
  [B4, 1.0, 2300, 540],
];
const P_ETHAN = 2230;
const ITEMS = [
  { t: "SORTING THE ROOM", k: 0 },
  { t: "8 MOODS COPIED", k: 1 },
  { t: "SMALL REPAIRS", k: 2 },
  { t: "SMILING ANYWAY", k: 3 },
] as const;
const REC = { x: 1660, w: 440, top: -12, len: 720 };
/** Tiny icons on the bill: 0 a funnel, 1 a hand mirror, 2 a plaster, 3 a smile. Centre (x, y). */
const ItemIcon: React.FC<{ readonly k: number; readonly x: number; readonly y: number }> = ({ k, x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    {k === 0 && <path d="M -18 -14 L 18 -14 L 4 2 L 4 16 L -4 16 L -4 2 Z" fill={PAL.sky} />}
    {k === 1 && (
      <g>
        <circle cx={0} cy={-4} r={13} fill={PAL.skyLight} />
        <path d="M 0 9 L 0 20" strokeWidth={5} />
      </g>
    )}
    {k === 2 && (
      <g transform="rotate(-30)">
        <rect x={-20} y={-8} width={40} height={16} rx={8} fill={PAL.sand} />
        <rect x={-6} y={-6} width={12} height={12} rx={2} fill="#e9c9a0" />
      </g>
    )}
    {k === 3 && (
      <g>
        <circle cx={0} cy={0} r={16} fill={GLU} />
        <path d="M -8 3 Q 0 10 8 3" fill="none" />
      </g>
    )}
  </g>
);
const ListReceipt: React.FC<{ readonly now: number; readonly glow: number }> = ({ now, glow }) => {
  const at4 = [T.filtering, T.copying, T.fixing, T.smiling];
  const bot = REC.top + REC.len;
  const zig = Array.from({ length: 11 }, (_, i) => `L ${REC.x + REC.w / 2 - (i + 1) * (REC.w / 11)} ${bot + (i % 2 === 0 ? 12 : 0)}`).join(" ");
  return (
    <g>
      <path d={`M ${REC.x - REC.w / 2} ${REC.top} L ${REC.x + REC.w / 2} ${REC.top} L ${REC.x + REC.w / 2} ${bot} ${zig} Z`} fill={PAL.paper} {...O} strokeWidth={2.6} />
      <Txt x={REC.x} y={74} t="THE BILL" size={40} color={PAL.navy} />
      <path d={`M ${REC.x - REC.w / 2 + 30} 104 L ${REC.x + REC.w / 2 - 30} 104`} stroke="#c3c8d0" strokeWidth={3} strokeDasharray="8 8" />
      {ITEMS.map((it, i) => {
        const p = popAt(now, at4[i]);
        if (p <= 0.01) return null;
        const y = 180 + i * 120;
        const g = smooth(ramp(glow, i * 0.15, i * 0.15 + 0.4));
        return (
          <g key={it.t} opacity={Math.min(1, p * 1.5)}>
            {g > 0.01 && <rect x={REC.x - REC.w / 2 + 14} y={y - 46} width={REC.w - 28} height={80} rx={14} fill={GLU} opacity={0.55 * g} stroke="none" />}
            <ItemIcon k={it.k} x={REC.x - REC.w / 2 + 52} y={y - 6} />
            <Txt x={REC.x - REC.w / 2 + 90} y={y + 4} t={it.t} size={32} color={PAL.navy} anchor="start" />
            {g > 0.01 && <circle cx={REC.x + REC.w / 2 - 34} cy={y - 6} r={11} fill={GLU} stroke={INK} strokeWidth={1.6} opacity={g} />}
          </g>
        );
      })}
    </g>
  );
};
/** A small dark scribble knot (tight chest), centre (x, y). */
const Knot: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p * (1 + 0.06 * Math.sin(now * 6))})`}>
      <circle cx={0} cy={0} r={26} fill={PAL.bad} opacity={0.22} stroke="none" />
      <path d="M -14 -4 C -9 -18 12 -16 12 -2 C 12 12 -10 14 -10 2 C -10 -8 7 -8 7 0" fill="none" stroke="#5a2430" strokeWidth={4.5} strokeLinecap="round" />
    </g>
  ) : null;
const PartyListView: React.FC<{ readonly now: number; readonly glow?: number }> = ({ now, glow = 0 }) => {
  const f = useCurrentFrame();
  const tight = now >= T.smiling;
  return (
    <g>
      <SafeShot now={now} keys={P_KEYS} worldW={PARTY_W}>
        <Party steam={0.6 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <Guest n={0} x={1960} y={FEET} scale={1.3} facing={1} expression="happy" leftArm={14} rightArm={14} />
          <Ethan x={P_ETHAN} y={FEET} scale={1.4} facing={1} expression="grin" sweat={tight ? 1 : 0} leftArm={14} rightArm={14} />
          <Mark x={2560} y={FEET} scale={1.3} facing={-1} expression="grin" leftArm={14} rightArm={14} />
          <Knot x={P_ETHAN} y={FEET - 225 * 1.4 / 1.3} p={smooth(ramp(now, T.smiling + 0.4, T.smiling + 0.9))} now={now} />
          <Bazi now={now} x={1650} facing={1} on={now >= T.thinkBack + 0.3} mood={glow > 0 ? "thinking" : "happy"} />
        </Party>
      </SafeShot>
      <ListReceipt now={now} glow={glow} />
    </g>
  );
};
const ListScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={BRN.x} y={BRN.y} color="#ffe3c2" from={<BroomView now={B1} />} to={<PartyListView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};
const GlowScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glow = ramp(now, T.every + 0.4, T.every + 2.0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={MASK.x} y={FEET - 318 * MASK.s} color="#ffe3c2" from={<MaskView now={B3} />} to={<PartyListView now={now} glow={glow} />} />
        <Chip x={760} y={110} t="QUIET, INVISIBLE, SELF-CONTROL WORK" p={popAt(now, T.quiet)} size={28} fill={GLU} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · surface acting: the smiling mask
const MASK_BG = "#f6eef8";
const MASK = { x: 520, s: 1.9 };
/** A smiling mask on a stick, held in both hands (origin between the hands); `k` 0 lowered → 1 in front of the face. */
const SmileMask: React.FC<{ readonly k: number; readonly face?: boolean; readonly stick?: boolean }> = ({ k, face = true, stick = true }) => {
  const my = lerp(-26, -100, k);
  return (
    <g {...O}>
      {stick && <path d={`M 0 14 L 0 ${my + 40}`} stroke={PAL.woodDark} strokeWidth={6} />}
      {face && (
        <g>
      <ellipse cx={0} cy={my} rx={46} ry={54} fill="#fff6e8" strokeWidth={2.4} />
      <path d={`M -26 ${my - 10} Q -17 ${my - 20} -8 ${my - 10} M 8 ${my - 10} Q 17 ${my - 20} 26 ${my - 10}`} fill="none" strokeWidth={3} />
      <path d={`M -24 ${my + 14} Q 0 ${my + 40} 24 ${my + 14}`} fill="none" strokeWidth={3.4} />
      <circle cx={-30} cy={my + 6} r={7} fill="#f7b6b0" stroke="none" />
      <circle cx={30} cy={my + 6} r={7} fill="#f7b6b0" stroke="none" />
        </g>
      )}
    </g>
  );
};
const MaskView: React.FC<{ readonly now: number }> = ({ now }) => {
  const up = smooth(ramp(now, T.showing, T.showing + 0.7));
  const drain = ramp(now, T.worse, T.exhaustion + 0.8);
  const cells = Math.max(1, 4 - Math.floor(drain * 3.99));
  return (
    <g>
      <Room wall={MASK_BG} floor="#e3d6ea" />
      <Ethan x={MASK.x} y={FEET} scale={MASK.s} facing={1} expression="worried" sweat={1} hold={<SmileMask k={up} face={up < 0.5} />} />
      {/* raised: the mask face goes in front of his head (inside the hold it would sit behind it) */}
      {up >= 0.5 && (
        <g transform={`translate(${MASK.x} ${FEET - 218 * MASK.s}) scale(${MASK.s})`}>
          <SmileMask k={up} stick={false} />
        </g>
      )}
      {now >= T.worse && <Battery x={MASK.x} y={FEET - 318 * MASK.s - 170} cells={cells} />}
      <HandCaption now={now} text="surface acting" start={T.surface} end={T.surfaceEnd} hide={T.review - 0.1} x={1240} y={480} size={72} light={false} />
      <Chip x={1240} y={600} t="EMOTIONAL EXHAUSTION" p={popAt(now, T.exhaustion)} size={30} color={PAL.paper} fill={PAL.bad} />
      <Bazi now={now} x={1760} facing={-1} on={now >= T.lastOne + 0.3} mood={now >= T.exhaustion ? "worried" : "thinking"} />
    </g>
  );
};
const MaskScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.review - 0.1, B3 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={REC.x} y={540} color={MASK_BG} from={<PartyListView now={B2} />} to={<MaskView now={now} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={1240} y={40} w={1100} badge="HÜLSHEGER & SCHEWE 2011 · J. OCCUPATIONAL HEALTH PSYCHOLOGY" title="95 studies: faking feelings → more strain" line="worse well-being, incl. emotional exhaustion" accent={PAL.plum} />
          </g>
        )}
        <g opacity={1 - smooth(ramp(now, T.exhaustion - 0.4, T.exhaustion))}>
          <NameTagPop now={now} at={T.hulsheger} x={1020} y={380} name="Ute Hülsheger" />
          <NameTagPop now={now} at={T.schewe} x={1460} y={380} name="Anna Schewe" />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · Skit 6: the itemized bill
const SK = { ethan: 470, brain: 1360 };
const SK_BS = 1.2;
const brainHand = (arm: number, side: 1 | -1) => {
  const a = (Math.max(arm, 5) * Math.PI) / 180;
  return { x: SK.brain + side * (104 + Math.sin(a) * 80) * SK_BS, y: FEET + (-170 + Math.cos(a) * 80) * SK_BS };
};
const LongBill: React.FC<{ readonly now: number }> = ({ now }) => {
  const h = brainHand(60, -1);
  const out = smooth(ramp(now, (SKIT_LINES[1]?.start ?? SKIT.start) + 0.2, (SKIT_LINES[1]?.start ?? SKIT.start) + 2.2));
  const floorX = lerp(h.x, 820, out);
  return (
    <g {...O}>
      {/* down from the Brain's hand to the floor, then along the floor toward the couch */}
      <rect x={h.x - 34} y={h.y - 10} width={68} height={FEET + 6 - (h.y - 10)} fill={PAL.paper} />
      {out > 0.01 && <rect x={floorX} y={FEET - 16} width={h.x + 34 - floorX} height={34} fill={PAL.paper} />}
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M ${h.x - 20} ${h.y + 24 + i * 22} L ${h.x + 18 - (i % 3) * 8} ${h.y + 24 + i * 22}`} stroke="#c3c8d0" strokeWidth={4} />
      ))}
      {out > 0.05 &&
        Array.from({ length: Math.floor(((h.x - floorX) / 60) * 1) }, (_, i) => (
          <path key={i} d={`M ${h.x - 60 - i * 60} ${FEET + 1} L ${h.x - 90 - i * 60} ${FEET + 1}`} stroke="#c3c8d0" strokeWidth={4} />
        ))}
    </g>
  );
};
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const l1 = SKIT_LINES[1]?.start ?? SKIT.end;
  const l3 = SKIT_LINES[3]?.start ?? SKIT.end;
  return (
    <SkitSet>
      <Couch x={SK.ethan + 70} w={560} c="#5b7fb8" />
      <Ethan x={SK.ethan} y={FEET} scale={1.4} sitting facing={1} shoes="#e9e3d6" expression={now >= l3 ? "shock" : now >= l1 ? "worried" : "neutral"} leftArm={14} rightArm={14} />
      <LongBill now={now} />
      <Brain x={SK.brain} y={FEET} scale={SK_BS} mood="happy" leftArm={60} rightArm={now >= l3 ? 70 : 24} />
      <Bazi now={now} x={1760} facing={-1} on={false} mood={now >= l3 ? "wink" : "surprised"} mute />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={REC.x} y={300} color="#c9ccd3" from={<PartyListView now={B4} glow={1} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B4 + 0.9)
          const p = popAt(now, Math.max(l.start, B4 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 560 : 1220} y={isE ? 210 : 200} lines={wrap(l.text)} tx={isE ? SK.ethan + 30 : SK.brain - 20} ty={isE ? FEET - 248 * 1.4 - 110 : FEET - 268 * SK_BS - 20} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · it arrives later: Leikas & Ilmarinen 2017
const LATE_BG = "#eef6ff";
const CLOCK = { x: 1480, y: 300, r: 118 };
const VOLX = 960;
const WallClock: React.FC<{ readonly now: number }> = ({ now }) => {
  const fast = ramp(now, B5 + 0.6, T.y2017);
  const spin = fast > 0 && fast < 1 ? (now - B5) * 2.2 : now >= T.y2017 ? (T.y2017 - B5) * 2.2 : 0;
  const a = spin * 360;
  return (
    <g transform={`translate(${CLOCK.x} ${CLOCK.y})`} {...O}>
      <circle cx={0} cy={0} r={CLOCK.r} fill={PAL.paper} strokeWidth={5} />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} transform={`rotate(${i * 30})`} d={`M 0 ${-CLOCK.r + 12} L 0 ${-CLOCK.r + (i % 3 === 0 ? 34 : 24)}`} strokeWidth={i % 3 === 0 ? 5 : 3} />
      ))}
      <path transform={`rotate(${240 + a / 12})`} d="M 0 8 L 0 -60" strokeWidth={9} />
      <path transform={`rotate(${a})`} d="M 0 10 L 0 -92" strokeWidth={5} />
      <circle cx={0} cy={0} r={8} fill={INK} />
    </g>
  );
};
const LaterView: React.FC<{ readonly now: number }> = ({ now }) => {
  const ping = now >= T.fiveTimes ? (now - T.fiveTimes) % 1.6 : -1;
  const hy = FEET - 218 * 1.3; // the phone between her hands
  return (
    <g>
      <Room wall={LATE_BG} floor="#cfdbe6" />
      <WallClock now={now} />
      <Guest n={2} x={VOLX} y={FEET} scale={1.3} facing={1} expression="neutral" hold={<Phone x={0} y={0} s={1} glow={ping >= 0} />} />
      {ping >= 0 &&
        [0, 1].map((k) => {
          const u = Math.min(1, (ping + k * 0.25) / 0.9);
          return u < 1 ? <circle key={k} cx={VOLX} cy={hy} r={40 + u * 90} fill="none" stroke={PAL.blue} strokeWidth={4} opacity={1 - u} /> : null;
        })}
      {popAt(now, T.reported) > 0.01 && (
        <g transform={`translate(1430 640) scale(${Math.min(1.06, popAt(now, T.reported))})`} opacity={Math.min(1, popAt(now, T.reported) * 1.5)}>
          <rect x={-230} y={-90} width={460} height={180} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <Txt x={-200} y={-30} t="How were you acting?" size={30} color={PAL.navy} anchor="start" font={HAND_FONT} />
          <Txt x={-200} y={40} t="How do you feel?" size={30} color={PAL.navy} anchor="start" font={HAND_FONT} />
          {[-40, 30].map((y) => (
            <rect key={y} x={160} y={y - 22} width={32} height={32} rx={6} fill={PAL.skyLight} {...O} />
          ))}
        </g>
      )}
      <Bazi now={now} x={300} facing={1} on={now >= T.strangest} mood={now >= T.later && now < T.y2017 ? "surprised" : "happy"} />
    </g>
  );
};
const LaterScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.fortyEight - 0.1, B6 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={SK.brain} y={FEET - 300} color={LATE_BG} from={<SkitView now={B5} />} to={<LaterView now={now} />} />
        <HandCaption now={now} text="it arrives later" start={T.later} end={T.laterEnd} hide={T.y2017 - 0.1} x={760} y={260} size={64} light={false} />
        <EraBadge text="2017 · HELSINKI" pop={win(now, T.y2017 + 0.4, T.fortyEight - 0.4, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.fortyEight - 0.4, T.fortyEight - 0.1))}>
          <NameTagPop now={now} at={T.leikas} x={620} y={230} name="Sointu Leikas" sub="University of Helsinki" />
          <NameTagPop now={now} at={T.ilmarinen} x={1080} y={330} name="Ville-Juhani Ilmarinen" sub="University of Helsinki" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={720} y={40} w={1000} badge="LEIKAS & ILMARINEN 2017 · JOURNAL OF PERSONALITY" title="48 people · 12 days · 5 a day" line="how they acted, and how they felt" accent={PAL.teal} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the graph: happy now, tired later (illustration)
const GRAPH_BG = "#fffaf0";
const G = { x0: 520, x1: 1280, y0: 760, now: 640, later: 1180 };
const GraphView: React.FC<{ readonly now: number }> = ({ now }) => {
  const m1 = smooth(ramp(now, T.better, T.better + 0.8));
  const t1 = smooth(ramp(now, T.lessTired, T.lessTired + 0.8));
  const seg2 = smooth(ramp(now, T.threeHours, T.moreTired + 0.6));
  const line = (pts: readonly (readonly [number, number])[]) => `M ${pts.map(([x, y]) => `${x} ${y}`).join(" L ")}`;
  // mood: up now, back to baseline; tiredness: down now, up about 3 h later
  const mood = [[G.x0 + 20, 560] as const, [lerp(G.x0 + 20, G.now, m1), lerp(560, 430, m1)] as const];
  const mood2 = [[G.now, 430] as const, [lerp(G.now, G.later, seg2), lerp(430, 560, seg2)] as const];
  const tired = [[G.x0 + 20, 620] as const, [lerp(G.x0 + 20, G.now, t1), lerp(620, 700, t1)] as const];
  const tired2 = [[G.now, 700] as const, [lerp(G.now, G.later, seg2), lerp(700, 380, seg2)] as const];
  const fu = popAt(now, T.followUp);
  const both = popAt(now, T.introverts);
  return (
    <g>
      <Room wall={GRAPH_BG} floor="#ecd9b5" />
      <g {...O} strokeWidth={4}>
        <path d={`M ${G.x0} 300 L ${G.x0} ${G.y0} L ${G.x1} ${G.y0}`} fill="none" />
        <path d={`M ${G.x1 - 14} ${G.y0 - 10} L ${G.x1 + 4} ${G.y0} L ${G.x1 - 14} ${G.y0 + 10}`} fill="none" />
        <path d={`M ${G.now} ${G.y0 - 10} L ${G.now} ${G.y0 + 10} M ${G.later} ${G.y0 - 10} L ${G.later} ${G.y0 + 10}`} />
      </g>
      <Txt x={G.now} y={G.y0 + 50} t="NOW" size={30} color={PAL.navy} />
      <Txt x={G.later} y={G.y0 + 50} t="≈ 3 H LATER" size={30} color={PAL.navy} />
      {m1 > 0.01 && <path d={line(mood)} fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
      {t1 > 0.01 && <path d={line(tired)} fill="none" stroke={PAL.orange} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
      {seg2 > 0.01 && <path d={line(mood2)} fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
      {seg2 > 0.01 && <path d={line(tired2)} fill="none" stroke={PAL.orange} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />}
      <Chip x={700} y={880} t="MOOD" p={popAt(now, T.better)} size={26} fill={PAL.blue} color={PAL.paper} />
      <Chip x={960} y={880} t="TIREDNESS" p={popAt(now, T.lessTired)} size={26} fill={PAL.orange} />
      <Txt x={1200} y={890} t="(illustration)" size={24} color="#7d8796" font={HAND_FONT} />
      <Chip x={G.now} y={300} t="OUTGOING + SOCIABLE" p={popAt(now, T.outgoing + 0.2) * (1 - ramp(now, T.threeHours - 0.3, T.threeHours))} size={24} fill={PAL.skyLight} color={PAL.navy} />
      {/* the follow-up and the same dip for introverts and extraverts */}
      {fu > 0.01 && (
        <g opacity={Math.min(1, fu * 1.5)}>
          <LabCard x={1640} y={60} w={480} badge="LEIKAS 2020 · HELIYON" title="2–3 h later" line="the same delayed dip" accent={PAL.orange} />
        </g>
      )}
      {both > 0.01 &&
        [
          { x: 1520, t: "INTROVERT", n: 1 },
          { x: 1780, t: "EXTRAVERT", n: 6 },
        ].map((p) => (
          <g key={p.t} opacity={Math.min(1, both * 1.5)}>
            <Guest n={p.n} x={p.x} y={FEET} scale={0.95} facing={p.x < 1600 ? 1 : -1} expression="worried" leftArm={14} rightArm={14} />
            <rect x={p.x - 80} y={400} width={160} height={90} rx={14} fill={PAL.paper} {...O} />
            <path d={`M ${p.x - 60} 470 L ${p.x - 30} 470 Q ${p.x + 10} 470 ${p.x + 20} 440 Q ${p.x + 35} 412 ${p.x + 60} 418`} fill="none" stroke={PAL.orange} strokeWidth={6} strokeLinecap="round" />
            <Chip x={p.x} y={990} t={p.t} p={1} size={24} />
          </g>
        ))}
      <Bazi now={now} x={250} facing={1} on={now >= T.outgoing + 0.3} mood={now >= T.moreTired ? "worried" : "happy"} />
    </g>
  );
};
const GraphScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={1430} y={640} color={GRAPH_BG} from={<LaterView now={B6} />} to={<GraphView now={now} />} />
        <HandCaption now={now} text="happy now, tired later" start={T.moreTired} end={T.moreTiredEnd + 0.4} hide={T.followUp + 0.3} x={900} y={230} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · Ethan's evening: 8:00 · 10:00 · 10:30
const EVE_BG = "#f3f0fb";
const PANEL = { w: 500, h: 281, y: 170 };
const PX = [360, 960, 1560];
const PS = PANEL.w / 1920;
const Panel: React.FC<{ readonly i: number; readonly p: number; readonly children: React.ReactNode }> = ({ i, p, children }) => {
  if (p <= 0.01) return null;
  const x = PX[i] - PANEL.w / 2;
  return (
    <g transform={`translate(${PX[i]} ${PANEL.y + PANEL.h / 2}) scale(${Math.min(1.05, p)}) translate(${-PX[i]} ${-(PANEL.y + PANEL.h / 2)})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id={`p9panel${i}`}>
          <rect x={x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={18} />
        </clipPath>
      </defs>
      <g clipPath={`url(#p9panel${i})`}>{children}</g>
      <rect x={x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={18} fill="none" {...O} strokeWidth={4} />
    </g>
  );
};
const CarPanel: React.FC<{ readonly x: number }> = ({ x }) => {
  const y0 = PANEL.y;
  return (
    <g>
      <rect x={x - 260} y={y0 - 10} width={520} height={300} fill="#3d4570" stroke="none" />
      <circle cx={x + 170} cy={y0 + 50} r={20} fill="#fff3b0" stroke="none" />
      <rect x={x - 260} y={y0 + 225} width={520} height={70} fill="#5c6672" stroke="none" />
      <path d={`M ${x - 260} ${y0 + 258} L ${x + 260} ${y0 + 258}`} stroke="#ffe58a" strokeWidth={5} strokeDasharray="30 24" />
      <g transform={`translate(${x - 10} ${y0 + 215}) scale(0.42)`}>
        <Ethan x={0} y={0} scale={1.0} sitting facing={1} expression="happy" leftArm={14} rightArm={14} />
      </g>
      <g {...O} strokeWidth={3}>
        {/* the car body over his lap; the roof is only a frame, so his face shows through the open window */}
        <path d={`M ${x - 150} ${y0 + 150} L ${x - 110} ${y0 + 90} L ${x + 80} ${y0 + 90} L ${x + 130} ${y0 + 150}`} fill="none" strokeWidth={5} />
        <rect x={x - 190} y={y0 + 150} width={380} height={70} rx={26} fill={PAL.coral} />
        <circle cx={x - 110} cy={y0 + 222} r={26} fill="#2d2f45" />
        <circle cx={x + 110} cy={y0 + 222} r={26} fill="#2d2f45" />
        <circle cx={x + 180} cy={y0 + 172} r={9} fill="#ffe58a" />
      </g>
    </g>
  );
};
const EveningView: React.FC<{ readonly now: number }> = ({ now }) => {
  const drop = smooth(ramp(now, T.lands, T.lands + 0.9));
  const LBL = ["8:00 PM · PARTY", "10:00 PM · CAR", "10:30 PM · BED"];
  const pT = [T.ethanLaughs + 0.2, T.car, T.halfPast];
  return (
    <g>
      <Room wall={EVE_BG} floor="#ddd6ea" />
      <Panel i={0} p={popAt(now, pT[0])}>
        <g transform={`translate(${PX[0] - PANEL.w / 2} ${PANEL.y}) scale(${PS}) translate(${-(2200 - 960)} 0)`}>
          <Party>
            <Guest n={0} x={1960} y={FEET} scale={1.3} facing={1} expression="grin" leftArm={14} rightArm={14} />
            <Ethan x={2230} y={FEET} scale={1.4} facing={1} expression="grin" leftArm={14} rightArm={14} />
            <Mark x={2520} y={FEET} scale={1.3} facing={-1} expression="grin" leftArm={14} rightArm={14} />
          </Party>
        </g>
      </Panel>
      <Panel i={1} p={popAt(now, pT[1])}>
        <CarPanel x={PX[1]} />
      </Panel>
      <Panel i={2} p={popAt(now, pT[2])}>
        <g transform={`translate(${PX[2] - PANEL.w / 2} ${PANEL.y}) scale(${PS})`}>
          <Bedroom time="10:30">
            <LyingEthan now={now} />
            {drop > 0.01 && (
              <g transform={`translate(${LIE.x + 260} ${lerp(-200, LIE.y - 150, drop)}) rotate(${(1 - drop) * 30})`} {...O}>
                <rect x={-110} y={-40} width={220} height={80} rx={6} fill={PAL.paper} strokeWidth={4} />
                <path d="M -80 -12 L 70 -12 M -80 12 L 40 12" stroke="#c3c8d0" strokeWidth={8} />
              </g>
            )}
          </Bedroom>
        </g>
      </Panel>
      {LBL.map((l, i) => (
        <Chip key={l} x={PX[i]} y={120} t={l} p={popAt(now, pT[i])} size={28} fill={i === 2 ? PAL.orange : PAL.paper} color={INK} />
      ))}
      <HandCaption now={now} text="the bill lands" start={T.lands} end={T.landsEnd} x={PX[2]} y={560} size={60} light={false} />
      <Bazi now={now} x={960} facing={1} on={now >= T.ethanLaughs + 0.3} mood={now >= T.lands ? "worried" : "happy"} />
    </g>
  );
};
const EveningScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B7} x={1180} y={380} color={EVE_BG} from={<GraphView now={B7} />} to={<EveningView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · the radar room: tired, it starts inventing
const RR = { x: 960, y: 450, r: 300 };
const GHOSTS = [
  [118, 0.62],
  [235, 0.45],
  [300, 0.7],
] as const;
const RadarRoomView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const wob = now >= T.lessAcc ? 0.04 * Math.sin(now * 23) : 0;
  const dim = smooth(ramp(now, T.whenLands + 0.3, T.whenLands + 1.0)) * (0.28 + (Math.floor(f / 3) % 7 === 0 ? 0.08 : 0));
  const sw = ((now * 0.45) % 1) + wob;
  return (
    <g>
      <Room wall="#ffe1ef" floor="#f2b5d1" />
      <g {...O}>
        <circle cx={RR.x} cy={RR.y} r={RR.r + 36} fill={PAL.navy} strokeWidth={3} />
        <circle cx={RR.x} cy={RR.y} r={RR.r} fill="#163a2e" />
        {[0.33, 0.66].map((k) => (
          <circle key={k} cx={RR.x} cy={RR.y} r={RR.r * k} fill="none" stroke="#3f8f6a" strokeWidth={2} />
        ))}
        <path d={`M ${RR.x - RR.r} ${RR.y} L ${RR.x + RR.r} ${RR.y} M ${RR.x} ${RR.y - RR.r} L ${RR.x} ${RR.y + RR.r}`} stroke="#3f8f6a" strokeWidth={2} />
      </g>
      <g transform={`rotate(${sw * 360} ${RR.x} ${RR.y})`}>
        <path d={`M ${RR.x} ${RR.y} L ${RR.x} ${RR.y - RR.r} A ${RR.r} ${RR.r} 0 0 0 ${RR.x - RR.r * Math.sin(0.7)} ${RR.y - RR.r * Math.cos(0.7)} Z`} fill="#7fe0b0" opacity={0.28} stroke="none" />
        <path d={`M ${RR.x} ${RR.y} L ${RR.x} ${RR.y - RR.r}`} stroke="#7fe0b0" strokeWidth={5} />
      </g>
      <circle cx={RR.x + 0.5 * RR.r * Math.sin(0.7)} cy={RR.y - 0.5 * RR.r * Math.cos(0.7)} r={10} fill="#b7ffd9" opacity={0.6 + 0.4 * Math.sin(f / 6)} stroke="none" />
      {GHOSTS.map(([deg, rr], k) => {
        const p = popAt(now, T.seeing + 0.2 + k * 0.5);
        if (p <= 0.01) return null;
        const t = (deg * Math.PI) / 180;
        const gx = RR.x + Math.sin(t) * rr * RR.r;
        const gy = RR.y - Math.cos(t) * rr * RR.r;
        return (
          <g key={k} opacity={Math.min(1, p * 1.5) * (0.65 + 0.35 * Math.sin(now * 5 + k))}>
            <circle cx={gx} cy={gy} r={14} fill="#e9f7ff" stroke="none" opacity={0.8} />
            <circle cx={gx} cy={gy} r={26} fill="none" stroke="#e9f7ff" strokeWidth={3} strokeDasharray="6 6" />
          </g>
        );
      })}
      <Brain x={1500} y={FEET} scale={0.9} mood={now >= T.seeing ? "scared" : "worried"} leftArm={30} rightArm={30} />
      <BrainGear x={1500} y={FEET} scale={0.9} kit="headset" />
      <Bazi now={now} x={330} facing={1} on={now >= T.notOff} mood={now >= T.seeing ? "worried" : "thinking"} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#1d2140" opacity={dim} stroke="none" />
      <Chip x={330} y={150} t="STILL ON" p={popAt(now, T.notOff)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={330} y={230} t="LESS ACCURATE" p={popAt(now, T.lessAcc)} size={28} fill={PAL.orange} />
      <Chip x={330} y={310} t="SEES THINGS THAT AREN'T THERE" p={popAt(now, T.seeing)} size={24} color={PAL.paper} fill={PAL.bad} />
    </g>
  );
};
const RadarRoomScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B8} x={PX[2]} y={300} color="#ffe1ef" from={<EveningView now={B8} />} to={<RadarRoomView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ J · the radar angels again (the hook's 1945 photo)
const ANG_BG = "#e8eef6";
const SCR = { x: 900, y: 500, r: 330 };
const RadarScreenView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sw = (now * 0.45) % 1;
  const bird = popAt(now, T.screenShowed - 0.1);
  const ghost = popAt(now, T.notPlanes);
  return (
    <g>
      <Room wall={ANG_BG} floor="#c9d3df" />
      <g {...O}>
        <circle cx={SCR.x} cy={SCR.y} r={SCR.r + 36} fill={PAL.navy} strokeWidth={3} />
        <circle cx={SCR.x} cy={SCR.y} r={SCR.r} fill="#163a2e" />
        {[0.33, 0.66].map((k) => (
          <circle key={k} cx={SCR.x} cy={SCR.y} r={SCR.r * k} fill="none" stroke="#3f8f6a" strokeWidth={2} />
        ))}
      </g>
      <g transform={`rotate(${sw * 360} ${SCR.x} ${SCR.y})`}>
        <path d={`M ${SCR.x} ${SCR.y} L ${SCR.x} ${SCR.y - SCR.r}`} stroke="#7fe0b0" strokeWidth={5} />
      </g>
      {bird > 0.01 && (
        <g opacity={Math.min(1, bird * 1.5)}>
          <path d={`M ${SCR.x - 170} ${SCR.y - 120} q 14 -16 28 0 q 14 -16 28 0`} fill="none" stroke="#b7ffd9" strokeWidth={5} strokeLinecap="round" />
          <Chip x={SCR.x - 140} y={SCR.y - 50} t="BIRDS" p={bird} size={24} fill="#b7ffd9" />
        </g>
      )}
      {ghost > 0.01 && (
        <g opacity={Math.min(1, ghost * 1.5)}>
          <circle cx={SCR.x + 140} cy={SCR.y + 90} r={16} fill="#e9f7ff" stroke="none" />
          <circle cx={SCR.x + 140} cy={SCR.y + 90} r={30} fill="none" stroke="#e9f7ff" strokeWidth={3} strokeDasharray="6 6" />
          <Chip x={SCR.x + 140} y={SCR.y + 170} t="NOT A PLANE" p={ghost} size={24} fill={PAL.paper} />
        </g>
      )}
      <Bazi now={now} x={1660} facing={-1} on={now >= T.screenShowed} mood="thinking" />
    </g>
  );
};
const PHOTO_END = T.screenShowed - 0.2;
const AngelsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photoIn = smooth(ramp(now, B9 + 0.4, B9 + 0.8));
  const screenIn = smooth(ramp(now, PHOTO_END, PHOTO_END + 0.5));
  return (
    <AbsoluteFill>
      <Svg>
        <MatchFill now={now} start={B9} dur={0.4} x={RR.x} y={RR.y} r0={60} color="#1d1d1f" from={<RadarRoomView now={B9} />} />
      </Svg>
      {now >= B9 + 0.4 && screenIn < 1 && (
        <AbsoluteFill style={{ opacity: photoIn }}>
          <ArchivePhoto
            src="aware/archival/hook-radar-operator-1945.jpg"
            p={(now - B9) / (PHOTO_END + 0.5 - B9)}
            from={{ z: 1.0, x: 0, y: 0 }}
            to={{ z: 1.08, x: 0, y: 0 }}
            caption="RAF photo, 1945 · Imperial War Museums · public domain"
          />
          <Svg>
            <EraBadge text="WWII · BRITISH COAST" pop={1} />
            <HandCaption now={now} text="“angels”" start={T.angels + 0.6} end={T.angels + 1.4} x={1400} y={300} size={72} />
          </Svg>
        </AbsoluteFill>
      )}
      {screenIn > 0.01 && (
        <AbsoluteFill style={{ opacity: screenIn }}>
          <Svg>
            <RadarScreenView now={now} />
          </Svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ================================================================ K · a neutral face, and the Brain's marker
const FACE_BG = "#fdf3e7";
const CARD = { x: 1150, y: 560 };
const BR = { x: 700, s: 1.6 };
const FaceCardView: React.FC<{ readonly now: number }> = ({ now }) => {
  const draw = smooth(ramp(now, T.faces, T.faces + 1.2));
  const reach = smooth(ramp(now, T.faces - 0.5, T.faces));
  const arm = lerp(30, 140, reach);
  const a = (arm * Math.PI) / 180;
  const hx = BR.x + (104 + Math.sin(a) * 80) * BR.s;
  const hy = FEET + (-170 + Math.cos(a) * 80) * BR.s;
  // the marker tip travels along the left brow, then the right
  const tip = draw < 0.5 ? { x: lerp(1085, 1130, draw * 2), y: lerp(488, 503, draw * 2) } : { x: lerp(1170, 1215, (draw - 0.5) * 2), y: lerp(503, 488, (draw - 0.5) * 2) };
  const mk = reach > 0.5 ? tip : { x: hx + 30, y: hy - 30 };
  return (
    <g>
      <Room wall={FACE_BG} floor="#e9d6bd" />
      {/* the easel and the face card */}
      <g {...O}>
        <path d={`M ${CARD.x - 120} ${FEET} L ${CARD.x - 40} ${CARD.y + 200} M ${CARD.x + 120} ${FEET} L ${CARD.x + 40} ${CARD.y + 200} M ${CARD.x} ${FEET - 20} L ${CARD.x} ${CARD.y + 200}`} stroke={PAL.woodDark} strokeWidth={10} />
        <rect x={CARD.x - 180} y={CARD.y - 210} width={360} height={420} rx={10} fill={PAL.paper} strokeWidth={3} />
        <path d={`M ${CARD.x - 120} ${CARD.y + 150} Q ${CARD.x} ${CARD.y + 60} ${CARD.x + 120} ${CARD.y + 150} L ${CARD.x + 120} ${CARD.y + 196} L ${CARD.x - 120} ${CARD.y + 196} Z`} fill={PAL.sage} />
        <circle cx={CARD.x} cy={CARD.y - 20} r={120} fill="#fff" strokeWidth={3} />
        <path d={`M ${CARD.x - 118} ${CARD.y - 40} Q ${CARD.x - 110} ${CARD.y - 150} ${CARD.x} ${CARD.y - 142} Q ${CARD.x + 110} ${CARD.y - 150} ${CARD.x + 118} ${CARD.y - 40} Q ${CARD.x + 60} ${CARD.y - 110} ${CARD.x - 118} ${CARD.y - 40} Z`} fill="#2b1d18" />
        <circle cx={CARD.x - 40} cy={CARD.y - 2} r={8} fill={INK} stroke="none" />
        <circle cx={CARD.x + 40} cy={CARD.y - 2} r={8} fill={INK} stroke="none" />
        <path d={`M ${CARD.x - 26} ${CARD.y + 52} L ${CARD.x + 26} ${CARD.y + 52}`} strokeWidth={4} />
      </g>
      {/* angry brows, drawn in marker */}
      {draw > 0.01 && (
        <g stroke={PAL.bad} strokeWidth={10} strokeLinecap="round" fill="none">
          <path d={`M 1085 488 L ${draw < 0.5 ? tip.x : 1130} ${draw < 0.5 ? tip.y : 503}`} />
          {draw > 0.5 && <path d={`M 1170 503 L ${tip.x} ${tip.y}`} />}
        </g>
      )}
      <Brain x={BR.x} y={FEET} scale={BR.s} mood="happy" leftArm={30} rightArm={arm} />
      {/* the marker, from the Brain's hand to the tip */}
      <g {...O}>
        <path d={`M ${hx} ${hy} L ${mk.x} ${mk.y}`} stroke={INK} strokeWidth={16} strokeLinecap="round" />
        <path d={`M ${hx} ${hy} L ${mk.x} ${mk.y}`} stroke={PAL.bad} strokeWidth={11} strokeLinecap="round" />
      </g>
      <Chip x={CARD.x} y={300} t="A NEUTRAL FACE" p={popAt(now, T.tiredRadar + 0.6) * (1 - ramp(now, T.faces + 1.2, T.faces + 1.5))} size={26} />
      <Chip x={CARD.x} y={300} t="+ MEANING THAT ISN'T THERE" p={popAt(now, T.faces + 1.3)} size={26} color={PAL.paper} fill={PAL.bad} />
      <Bazi now={now} x={1700} facing={-1} on={now >= T.tiredRadar + 0.3} mood={now >= T.faces + 1.0 ? "worried" : "thinking"} />
    </g>
  );
};
const FaceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B10} x={SCR.x + 140} y={SCR.y + 90} color={FACE_BG} from={<RadarScreenView now={B10} />} to={<FaceCardView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ L · hyper-mentalizing; Dziobek's film test
const HYP_BG = "#eef6f0";
const HyperView: React.FC<{ readonly now: number }> = ({ now }) => {
  const title = win(now, T.psych + 0.5, T.dziobek - 0.2, 0.4, 0.3);
  const word = smooth(ramp(now, T.hyper - 0.1, T.hyper + 0.3));
  return (
    <g>
      <Room wall={HYP_BG} floor="#cfdccf" />
      <Guest n={4} x={560} y={FEET} scale={1.3} facing={1} expression="neutral" leftArm={14} rightArm={14} />
      <Guest n={1} x={960} y={FEET} scale={1.3} facing={-1} expression="worried" leftArm={14} rightArm={14} />
      <ThoughtCloud x={1220} y={420} from={{ x: 1000, y: FEET - 318 * 1.3 - 50 }} p={popAt(now, T.psych + 0.4)}>
        <Txt x={1220} y={440} t="?! ?! ?!" size={46} color={PAL.bad} />
      </ThoughtCloud>
      {title > 0.01 && (
        <g opacity={title}>
          <rect x={360} y={60} width={1200} height={200} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
          <g opacity={word}>
            <Txt x={960} y={150} t="HYPER-MENTALIZING" size={64} color={PAL.teal} />
          </g>
          <Txt x={960} y={215} t="reading more into people than is there" size={36} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      <Bazi now={now} x={1720} facing={-1} on={now >= T.psych + 0.3} mood="happy" />
    </g>
  );
};
const HyperScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.masc - 0.1, B12 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B11} x={CARD.x} y={CARD.y - 20} color={HYP_BG} from={<FaceCardView now={B11} />} to={<HyperView now={now} />} />
        <EraBadge text="2006 · MASC TEST" pop={win(now, T.filmTest + 0.3, T.masc - 0.3, 0.4, 0.3)} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={40} w={1100} badge="DZIOBEK ET AL. 2006 · J. AUTISM DEV. DISORD." title="MASC: a film that stops to ask" line="what is someone thinking or feeling?" accent={PAL.teal} />
          </g>
        )}
        <PersonIntro now={now} at={T.dziobek} dur={3.0} src="aware/people/dziobek-2024.jpg" name="Isabel Dziobek" sub="psychologist" credit="Photo: Marlenski.peters · CC BY-SA 4.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ M · the film that stops: too little · just right · too much
const FILM_BG = "#f2f0fa";
const SCREEN = { x: 380, y: 160, w: 860, h: 480 };
const FilmView: React.FC<{ readonly now: number }> = ({ now }) => {
  const paused = now >= T.stops;
  const ask = popAt(now, T.stops + 0.4);
  const OPTS = [
    { t: "TOO LITTLE", at: T.tooLittle, c: PAL.skyLight },
    { t: "JUST RIGHT", at: T.tooLittle + 0.5, c: PAL.paper },
    { t: "TOO MUCH", at: T.tooMuch, c: PAL.orange },
  ];
  const insult = popAt(now, T.insult);
  return (
    <g>
      <Room wall={FILM_BG} floor="#ddd6ea" />
      <defs>
        <clipPath id="p9film">
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} />
        </clipPath>
      </defs>
      {/* the film frame with sprocket holes */}
      <rect x={SCREEN.x - 30} y={SCREEN.y - 50} width={SCREEN.w + 60} height={SCREEN.h + 100} rx={10} fill="#2d2f45" {...O} />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}>
          <rect x={SCREEN.x + 10 + i * 72} y={SCREEN.y - 38} width={34} height={24} rx={4} fill={FILM_BG} stroke="none" />
          <rect x={SCREEN.x + 10 + i * 72} y={SCREEN.y + SCREEN.h + 14} width={34} height={24} rx={4} fill={FILM_BG} stroke="none" />
        </g>
      ))}
      <g clipPath="url(#p9film)">
        <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="#ffe3c2" stroke="none" />
        <rect x={SCREEN.x} y={SCREEN.y + 380} width={SCREEN.w} height={100} fill="#c99a6c" stroke="none" />
        <Guest n={4} x={SCREEN.x + 300} y={SCREEN.y + 440} scale={0.95} facing={1} expression={now >= T.insult - 0.4 ? "asleep" : "neutral"} leftArm={14} rightArm={14} />
        <Guest n={1} x={SCREEN.x + 580} y={SCREEN.y + 440} scale={0.95} facing={-1} expression={now >= T.insult ? "worried" : "happy"} leftArm={14} rightArm={paused ? 14 : 30} />
      </g>
      {paused && (
        <g transform={`translate(${SCREEN.x + SCREEN.w - 70} ${SCREEN.y + 60})`}>
          <circle cx={0} cy={0} r={38} fill={PAL.paper} opacity={0.9} {...O} />
          <rect x={-14} y={-18} width={10} height={36} rx={3} fill={INK} />
          <rect x={4} y={-18} width={10} height={36} rx={3} fill={INK} />
        </g>
      )}
      {ask > 0.01 && (
        <g opacity={Math.min(1, ask * 1.5)}>
          <rect x={1340} y={170} width={440} height={370} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={1560} y={232} t="WHAT IS SHE THINKING?" size={28} color={PAL.navy} />
          {OPTS.map((o, i) => {
            const lit = popAt(now, o.at);
            const hot = i === 2 ? smooth(ramp(now, T.tooMuch, T.tooMuch + 0.5)) : 0;
            return (
              <g key={o.t}>
                {hot > 0.01 && <rect x={1366} y={276 + i * 84} width={388} height={76} rx={16} fill={PAL.orange} opacity={0.35 * hot * (0.8 + 0.2 * Math.sin(now * 6))} stroke="none" />}
                <rect x={1376} y={286 + i * 84} width={368} height={56} rx={12} fill={lit > 0.5 ? o.c : "#eef0f4"} {...O} />
                <Txt x={1560} y={325 + i * 84} t={o.t} size={28} color={INK} />
              </g>
            );
          })}
        </g>
      )}
      {insult > 0.01 && (
        <g transform={`translate(${SCREEN.x + 300} ${SCREEN.y + 38}) rotate(-4) scale(${Math.min(1.08, insult)})`} opacity={Math.min(1, insult * 1.5)}>
          <rect x={-140} y={-30} width={280} height={60} rx={12} fill={PAL.bad} {...O} />
          <Txt x={0} y={11} t="SECRET INSULT?" size={30} color={PAL.paper} />
        </g>
      )}
      <Bazi now={now} x={190} facing={1} on={now >= T.watch + 0.3} mood={now >= T.insult ? "surprised" : "happy"} scale={0.55} />
    </g>
  );
};
const FilmScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B12} x={960} y={400} color={FILM_BG} from={<HyperView now={B12} />} to={<FilmView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ N · Sharp 2011: over-reading; sliding that way on a bad night
const SHARP_BG = "#fbeee6";
const BARS = [0.25, 0.45, 0.7] as const;
const SLIDE = { x0: 560, x1: 1320, y: 400 };
const SharpView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bars = 1 - smooth(ramp(now, T.clinical + 1.0, T.clinical + 1.5));
  const slider = smooth(ramp(now, T.diagnosis - 0.2, T.diagnosis + 0.3));
  const e = walk(now, T.diagnosis + 0.4, T.badNight + 0.4, SLIDE.x0 + 60, SLIDE.x0 + (SLIDE.x1 - SLIDE.x0) * 0.72);
  return (
    <g>
      <Room wall={SHARP_BG} floor="#ecd2c2" />
      {bars > 0.01 && (
        <g opacity={bars}>
          {BARS.map((h, i) => {
            const k = smooth(ramp(now, T.tooMuchAns + i * 0.3, T.tooMuchAns + i * 0.3 + 0.6));
            const x = 620 + i * 230;
            return <rect key={i} x={x - 70} y={760 - 380 * h * k} width={140} height={380 * h * k} rx={8} fill={PAL.orange} {...O} />;
          })}
          <path d="M 500 760 L 1260 760" {...O} strokeWidth={4} />
          <Txt x={880} y={815} t="FEWER TRAITS  →  MORE TRAITS" size={28} color={PAL.navy} />
          <Chip x={880} y={360} t="“TOO MUCH” ANSWERS (illustration)" p={popAt(now, T.tooMuchAns)} size={24} fill={PAL.paper} />
          <Chip x={880} y={900} t="A CLINICAL GROUP" p={popAt(now, T.clinical)} size={28} fill={PAL.skyLight} color={PAL.navy} />
        </g>
      )}
      {slider > 0.01 && (
        <g opacity={slider}>
          <rect x={SLIDE.x0} y={SLIDE.y - 14} width={SLIDE.x1 - SLIDE.x0} height={28} rx={14} fill="#e3e8ef" {...O} />
          <rect x={SLIDE.x0} y={SLIDE.y - 14} width={(e.x - SLIDE.x0) + 10} height={28} rx={14} fill={PAL.orange} {...O} />
          <circle cx={e.x} cy={SLIDE.y} r={26} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={SLIDE.x0} y={SLIDE.y - 44} t="READING" size={30} color={PAL.navy} anchor="start" />
          <Txt x={SLIDE.x1} y={SLIDE.y - 44} t="OVER-READING" size={30} color={PAL.bad} anchor="end" />
          <Ethan x={e.x} y={FEET} scale={1.1} facing={1} walkPhase={e.walkPhase} expression="worried" sweat={1} leftArm={14} rightArm={14} />
          <Battery x={e.x + 140} y={FEET - 318 * 1.1} cells={1} s={0.7} />
        </g>
      )}
      <Bazi now={now} x={1720} facing={-1} on={now >= T.y2011 + 0.3} mood={now >= T.diagnosis ? "worried" : "thinking"} />
    </g>
  );
};
const SharpScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.borderline - 0.1, T.clinical - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B13} x={1560} y={556} color={SHARP_BG} from={<FilmView now={B13} />} to={<SharpView now={now} />} />
        <EraBadge text="2011 · TEEN STUDY" pop={win(now, T.y2011 + 0.4, T.borderline - 0.3, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.borderline - 0.4, T.borderline - 0.1))}>
          <NameTagPop now={now} at={T.sharp} x={960} y={260} name="Carla Sharp" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={900} y={40} w={1160} badge="SHARP ET AL. 2011 · J. AM. ACAD. CHILD ADOLESC. PSYCHIATRY" title="111 teens: more traits → more “too much”" line="not missing minds — over-reading them" accent={PAL.coral} />
          </g>
        )}
        <HandCaption now={now} text="over-reading" start={T.overReading + 0.6} end={T.overReadingEnd} hide={T.clinical + 1.0} x={1400} y={600} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 9's last frame (the READING → OVER-READING slider): Part 10 opens on it. */
export const Part9End: React.FC<{ readonly now: number }> = ({ now }) => <SharpView now={now} />;

export const CH9_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: BroomScene },
  { from: B1, to: B2, C: ListScene },
  { from: B2, to: B3, C: MaskScene },
  { from: B3, to: B4, C: GlowScene },
  { from: B4, to: B5, C: SkitScene },
  { from: B5, to: B6, C: LaterScene },
  { from: B6, to: B7, C: GraphScene },
  { from: B7, to: B8, C: EveningScene },
  { from: B8, to: B9, C: RadarRoomScene },
  { from: B9, to: B10, C: AngelsScene },
  { from: B10, to: B11, C: FaceScene },
  { from: B11, to: B12, C: HyperScene },
  { from: B12, to: B13, C: FilmScene },
  { from: B13, to: PART9_END + 1.5, C: SharpScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). One heavy-ish cue: thud-synth as the bill lands
// on Ethan's chest (Part 8's heartbeat was ~230 s earlier). One-off files: scrub (broom), thud-synth, glitch (ghost dots).
export const CH9_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh" },
  { at: T.leave, name: "pop-small" },
  { at: T.clearing - 0.2, name: "scrub", gain: 0.5, len: 2.2 },
  { at: T.clearing, name: "pop" },
  { at: B1 + 0.02, name: "whoosh-soft" },
  { at: T.filtering, name: "marker" },
  { at: T.copying, name: "marker" },
  { at: T.fixing, name: "marker" },
  { at: T.smiling, name: "marker" },
  { at: B2 + 0.02, name: "whoosh" },
  { at: T.showing, name: "swipe" },
  { at: T.surface, name: "pop-small" },
  { at: T.review - 0.1, name: "pop" },
  { at: T.hulsheger, name: "pop-small" },
  { at: T.schewe, name: "pop-small" },
  { at: T.exhaustion, name: "click" },
  { at: B3 + 0.02, name: "whoosh-soft" },
  { at: T.every + 0.4, name: "sparkle-twinkle" },
  { at: T.quiet, name: "pop" },
  { at: B4 + 0.02, name: "whoosh" },
  ...SKIT_LINES.map((l) => ({ at: Math.max(l.start, B4 + 0.9), name: "pop-small" as const })),
  { at: (SKIT_LINES[1]?.start ?? SKIT.start) + 0.2, name: "swipe" },
  { at: B5 + 0.02, name: "whoosh-soft" },
  { at: B5 + 0.6, name: "clock-tick" },
  { at: T.later, name: "marker" },
  { at: T.y2017 + 0.4, name: "swipe" },
  { at: T.leikas, name: "pop-small" },
  { at: T.ilmarinen, name: "pop-small" },
  { at: T.fortyEight - 0.1, name: "pop" },
  { at: T.fiveTimes, name: "ding" },
  { at: T.reported, name: "pop-small" },
  { at: B6 + 0.02, name: "whoosh" },
  { at: T.better, name: "swipe" },
  { at: T.lessTired, name: "swipe" },
  { at: T.threeHours, name: "click" },
  { at: T.moreTired, name: "marker" },
  { at: T.followUp, name: "pop" },
  { at: T.introverts, name: "pop-small" },
  { at: B7 + 0.02, name: "whoosh-soft" },
  { at: T.ethanLaughs + 0.2, name: "pop" },
  { at: T.car, name: "pop" },
  { at: T.halfPast, name: "pop" },
  { at: T.lands + 0.8, name: "thud-synth", gain: 0.5 },
  { at: B8 + 0.02, name: "whoosh" },
  { at: T.notOff, name: "click" },
  { at: T.lessAcc, name: "click" },
  { at: T.seeing + 0.2, name: "glitch", gain: 0.4, len: 1.2 },
  { at: B9 + 0.02, name: "whoosh-soft" },
  { at: T.screenShowed - 0.1, name: "ding" },
  { at: T.notPlanes, name: "pop-small" },
  { at: B10 + 0.02, name: "whoosh" },
  { at: T.tiredRadar + 0.6, name: "pop-small" },
  { at: T.faces, name: "marker" },
  { at: T.faces + 1.3, name: "pop" },
  { at: B11 + 0.02, name: "whoosh-soft" },
  { at: T.psych + 0.4, name: "pop-small" },
  { at: T.hyper - 0.1, name: "ding" },
  { at: T.filmTest + 0.3, name: "swipe" },
  { at: T.dziobek, name: "camera-shutter" },
  { at: T.masc - 0.1, name: "pop" },
  { at: B12 + 0.02, name: "whoosh" },
  { at: T.stops, name: "click" },
  { at: T.tooLittle, name: "pop-small" },
  { at: T.tooMuch, name: "pop" },
  { at: T.insult, name: "swipe" },
  { at: B13 + 0.02, name: "whoosh-soft" },
  { at: T.y2011 + 0.4, name: "swipe" },
  { at: T.sharp, name: "pop-small" },
  { at: T.borderline - 0.1, name: "pop" },
  { at: T.tooMuchAns, name: "click" },
  { at: T.overReading + 0.6, name: "marker" },
  { at: T.clinical, name: "pop-small" },
  { at: T.diagnosis, name: "swipe" },
];
