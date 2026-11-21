// Story 08 · Part 11 (last): "In 2007, Matthew Lieberman" → "…every week." + end card (PART10_END 1763.43 → PART11_END,
// the voice's end + 1.6 s; the composition fades the last 2 s to black). Master script: script-beats.md (lines 620–700). Ch 8.
//  A  NAME IT · LIEBERMAN 2007 (REAL PHOTO, Commons CC BY 2.0): a brain seen from the right; a face card labelled ANGRY /
//     SCARED; the amygdala's alarm light dims; RIGHT VENTROLATERAL PREFRONTAL CORTEX lights; a brake pedal presses.
//  B  KROSS 2014 (name card: no free photo): Ethan at a podium; "I'm freaking out" ✗ vs "Ethan, you can do this." ✓;
//     RATED BETTER · LESS DISTRESS.
//  C  In the moment: Ethan calm at the party with the line in a thought panel; the INSIDE needle eases down.
//  D  SKIT 8 (bubbles): the Brain at a desk with a big red alarm button; a plush brake pad lowers onto it; CREATIVE RADAR badge.
//  E  MOVE 3 · QUIET REFILL: Ethan pockets his phone; NO FACES · NO VOICES · NO FEEDS.
//  F  BERMAN, JONIDES & KAPLAN 2008 (name cards: no free photos; Wikipedia's "Marc Berman" image is a politician): a split
//     path, arboretum vs downtown; the digit test 7 2 9 4 1 → 1 4 9 2 7 (example); TREES ✓ · CITY: NO HELP.
//  G  The park: Ethan walks under trees; the radar dish slows, then rests. GENTLE ATTENTION · FORCED FOCUS GETS A BREAK.
//  H  After the party: THE LONG WAY HOME · LIGHTS LOW · SLEEP panels; "a tired radar invents things".
//  I  Back to the question: the hook's Flow still with the MOUTH ONLY ring.
//  J  The four doors close softly as each is named.
//  K  Ethan calm at the party, a soft glow; dots drift past without sticking.
//  L  Cards 1 · 2 · 3 stack into Ethan's pocket; the RADAR dial turns from MAX to the middle (padlock off).
//  M  The note: talk it through with a doctor or a therapist · For education, not medical advice.
//  N  End card: the "Why one ignored text feels like dying" tile (Maya, Seen 3:14 PM) · logo · SUBSCRIBE; Ethan + Brain wave.
// Facts (review.md): Lieberman et al. 2007 Psych Sci; Kross et al. 2014 JPSP (7 studies); Berman, Jonides & Kaplan 2008 Psych
// Sci. Bazi in every scene.
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART10_END, Part10End } from "../part10/ch10";
import { Dish, Heart } from "../part7/ch7";
import { BrainSide } from "../part3/ch3";
import { Chip, NameTagPop, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, Guest, Maya, Mark, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { DoorIcon, FourDoors, InsidePanel, RadarDial, TargetRing } from "../lib/panels";
import { Bedroom, Chair, FEET, PARTY_W, Park, Party, Phone, SkitSet } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { ArchivePhoto, EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, walk } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const RED = "#e0483e";
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const PART11_START = PART10_END;
const A0 = PART11_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { duration: number; skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 8)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T0 = {
  y2007: at("In 2007", A0),
  lieberman: at("Matthew Lieberman", A0),
  scanned: at("scanned people looking at emotional faces", A0),
  putName: at("When people put a name to the feeling", A0),
  angry: at("like angry or scared", A0),
  calmed: at("the amygdala calmed down", A0),
  front: at("And an area at the front of the brain", A0),
  rvlpfc: at("right ventrolateral prefrontal cortex", A0),
  active: at("became more active", A0),
  brakes: at("compared it to hitting the brakes", A0),
  y2014: at("In 2014", A0),
  kross: at("Ethan Kross", A0),
  seven: at("In seven studies", A0),
  ownName: at("using their own name", A0),
  handled: at("handled stressful moments better", A0),
  rated: at("Their speeches were rated better", A0),
  lessDistress: at("they felt less distress", A0),
  tryThis: at("So in the moment try something like", A0),
  ethansRadar: at("Ethan's radar is picking up a lot", A0),
  dataNot: at("That's data not danger", A0),
  moveThree: at("Move three", A0),
  refill: at("A quiet refill", A0),
  crowded: at("After a crowded room", A0),
  easy: at("give the gate something easy to do", A0),
  noFaces: at("No faces", A0),
  noVoices: at("No voices", A0),
  noFeeds: at("No feeds", A0),
  y2008: at("In 2008", A0),
  berman: at("Marc Berman", A0),
  jonides: at("John Jonides", A0),
  kaplan: at("Stephen Kaplan", A0),
  walk: at("sent people on a walk", A0),
  downtown: at("busy downtown streets", A0),
  arboretum: at("a quiet arboretum", A0),
  afterwards: at("Afterwards people who walked among the trees", A0),
  attention: at("a demanding attention test", A0),
  backwards: at("repeating strings of numbers backwards", A0),
  cityNo: at("The city walk didn't help", A0),
  idea: at("Their idea is that nature catches", A0),
  gently: at("your attention gently", A0),
  forcing: at("forcing focus all day", A0),
  aBreak: at("gets a break", A0),
  longWay: at("walk the long way home", A0),
  green: at("Sit somewhere green", A0),
  quietRoom: at("sit in a quiet room with the lights low", A0),
  sleep: at("And if you can sleep", A0),
  asWeSaw: at("As we saw", A0),
  invents: endOf("the one that invents things", A0),
  backQ: at("So let's go back to the question", A0),
  whyStop: at("Why can't your brain stop", A0),
  because: at("Because for some brains", A0),
  gateWider: at("the gate that filters the world", A0),
  mirrorStronger: at("The mirror that copies other people", A0),
  alarmHarder: at("The alarm was tuned for a harder place", A0),
  billLater: at("And the bill for all that quiet work", A0),
  notSensitive: at("It's not that you're too sensitive", A0),
  runsThrough: at("more of the world runs through you", A0),
  runsEnd: endOf("than most people ever notice", A0),
  nmw: at("Not my weather", A0),
  keepRadar: at("You keep the radar", A0),
  knobBack: at("You just get the volume knob back", A0),
  doctor: at("And if the alarm never seems to switch off", A0),
  therapist: at("a doctor or a therapist", A0),
  watchNext: at("If you want to see what happens", A0),
  ignoredText: at("why one ignored text", A0),
  onScreen: at("It's right here on screen", A0),
  subscribe: at("subscribe to Bazinga Reality", A0),
  real: at("real science and ridiculous drawings", A0),
  end: endOf("every week", A0),
};
const T = {
  ...T0,
  nameIt2: at("Name it", T0.nmw),
  quietRefill2: at("Quiet refill", T0.nmw),
};
/** The film ends 1.6 s after the last word; the composition fades the last 2 s to black. */
export const PART11_END = Math.max(T.end, VO.duration) + 1.6;

const B1 = T.y2014 - 0.3; // Kross: the podium
const B2 = T.tryThis - 0.3; // the line, at the party
const B3 = SKIT.start - 0.3; // skit 8
const B4 = SKIT.end + 0.25; // move 3: quiet refill
const B5 = T.y2008 - 0.3; // Berman: arboretum vs downtown
const B6 = T.idea - 0.3; // the park, gently
const B7 = T.longWay - 0.3; // after the party
const B8 = T.backQ - 0.3; // back to the question (Flow still)
const B9 = T.because - 0.3; // the doors close
const B10 = T.notSensitive - 0.3; // calm at the party
const B11 = T.nmw - 0.3; // cards into the pocket, dial to the middle
const B12 = T.doctor - 0.3; // the note
const B13 = T.watchNext - 0.3; // end card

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
/** Bazi's two stances (as Parts 2–10): presenting = staff upright + the open arm on the side he faces; else at rest. */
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
const MoveCard: React.FC<{ readonly n: number; readonly t: string; readonly sub?: string; readonly x: number; readonly y: number; readonly p: number; readonly s?: number }> = ({ n, t, sub, x, y, p, s = 1 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p) * s})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-260} y={-60} width={520} height={sub ? 150 : 120} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <circle cx={-200} cy={0} r={38} fill={[PAL.skyLight, PAL.lavender, PAL.mustard][n - 1]} {...O} />
      <Txt x={-200} y={16} t={String(n)} size={46} color={PAL.navy} />
      <Txt x={50} y={14} t={t} size={36} color={PAL.navy} />
      {sub && <Txt x={50} y={66} t={sub} size={30} color={PAL.coral} font={HAND_FONT} />}
    </g>
  ) : null;

// ================================================================ A · name it: Lieberman 2007
const LAB_BG = "#eef3fa";
const BR = { x: 900, y: 600, s: 1.2 };
// mirrored brain (front to the right): the amygdala sits deep in the front of the temporal lobe; the right VLPFC low in front
const AMY = { x: BR.x + 110 * BR.s, y: BR.y + 62 * BR.s };
const VLPFC = { x: BR.x + 200 * BR.s, y: BR.y - 10 * BR.s };
const FACE = { x: 1560, y: 470 };
const AngryFace: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-150} y={-180} width={300} height={360} rx={14} fill={PAL.paper} strokeWidth={3} />
    <circle cx={0} cy={-30} r={100} fill="#ffcfa8" strokeWidth={3} />
    <path d="M -60 -66 L -18 -48 M 60 -66 L 18 -48" strokeWidth={7} />
    <circle cx={-32} cy={-30} r={9} fill={INK} stroke="none" />
    <circle cx={32} cy={-30} r={9} fill={INK} stroke="none" />
    <path d="M -36 30 Q 0 6 36 30" fill="none" strokeWidth={6} />
  </g>
);
const NameView: React.FC<{ readonly now: number }> = ({ now }) => {
  const calm = smooth(ramp(now, T.calmed, T.calmed + 1.0));
  const lit = smooth(ramp(now, T.active - 0.2, T.active + 0.6));
  const press = smooth(ramp(now, T.brakes + 0.3, T.brakes + 0.9));
  const alarm = (1 - calm) * (0.65 + 0.35 * Math.sin(now * 9)) + calm * 0.25;
  return (
    <g>
      <Room wall={LAB_BG} floor="#d3dbe8" />
      <g transform={`translate(${BR.x} ${BR.y}) scale(-1 1)`}>
        <BrainSide x={0} y={0} s={BR.s} now={now} />
      </g>
      {/* the amygdala's alarm light */}
      <circle cx={AMY.x} cy={AMY.y} r={46} fill={RED} opacity={0.3 * alarm} stroke="none" />
      <circle cx={AMY.x} cy={AMY.y} r={22} fill={calm > 0.5 ? "#f2b8b8" : RED} {...O} />
      {/* the right VLPFC lights up, a brake pedal by it */}
      {lit > 0.01 && <ellipse cx={VLPFC.x} cy={VLPFC.y} rx={58} ry={40} fill="#ffe58a" opacity={0.75 * lit} {...O} strokeWidth={2} />}
      {popAt(now, T.brakes) > 0.01 && (
        <g transform={`translate(${VLPFC.x + 150} ${VLPFC.y - 120}) scale(${Math.min(1.06, popAt(now, T.brakes))})`} {...O}>
          <path d="M -60 60 L 40 60" strokeWidth={6} />
          <g transform={`rotate(${-22 + 18 * press} -50 60)`}>
            <rect x={-56} y={-6} width={110} height={36} rx={10} fill="#5c6672" />
            <path d="M -40 2 L 40 2 M -40 12 L 40 12 M -40 22 L 40 22" stroke="#2d2f45" strokeWidth={3} />
          </g>
          <Txt x={0} y={100} t="BRAKES" size={26} color={PAL.navy} />
        </g>
      )}
      <Txt x={BR.x + 40} y={BR.y + 330} t="RIGHT SIDE · FRONT →" size={22} color="#7d8796" />
      <AngryFace x={FACE.x} y={FACE.y} />
      <Chip x={FACE.x - 70} y={FACE.y + 150} t="ANGRY" p={popAt(now, T.angry)} size={28} fill={PAL.orange} />
      <Chip x={FACE.x + 80} y={FACE.y + 150} t="SCARED" p={popAt(now, T.angry + 0.5)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={AMY.x - 120} y={980} t="AMYGDALA: CALMER" p={popAt(now, T.calmed)} size={26} fill="#f2b8b8" />
      <Chip x={VLPFC.x + 210} y={980} t="RIGHT VLPFC ↑" p={popAt(now, T.rvlpfc + 0.6)} size={26} fill="#ffe58a" />
      <Bazi now={now} x={230} facing={1} on={now >= T.putName} mood={now >= T.calmed ? "happy" : "thinking"} />
    </g>
  );
};
const NameScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.putName - 0.1, T.front - 0.3, 0.4, 0.3);
  const card2 = win(now, T.front, B1 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={600} y={400} color={LAB_BG} from={<Part10End now={A0} />} to={<NameView now={now} />} />
        <MoveCard n={2} t="NAME IT" sub="in the third person" x={330} y={110} p={1 - smooth(ramp(now, T.y2007 + 0.2, T.y2007 + 0.6))} />
        <EraBadge text="2007 · UCLA" pop={win(now, T.y2007 + 0.6, T.putName - 0.3, 0.4, 0.3)} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={900} y={30} w={1180} badge="LIEBERMAN ET AL. 2007 · PSYCHOLOGICAL SCIENCE" title="Name the feeling → the amygdala calms" line="putting feelings into words" accent={PAL.teal} />
          </g>
        )}
        {card2 > 0.01 && (
          <g opacity={card2}>
            <LabCard x={900} y={30} w={1180} badge="LIEBERMAN ET AL. 2007 · PSYCHOLOGICAL SCIENCE" title="Right ventrolateral PFC ↑" line="like hitting the brakes" accent={PAL.teal} />
          </g>
        )}
        <PersonIntro now={now} at={T.lieberman} dur={3.0} src="aware/people/lieberman-2013.jpg" name="Matthew Lieberman" sub="neuroscientist, UCLA" credit="Photo: TEDx StLouis · CC BY 2.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Kross 2014: talk to yourself by name
const POD_BG = "#f6eef8";
const POD = { x: 760 };
const Podium: React.FC = () => (
  <g {...O}>
    <path d={`M ${POD.x - 110} ${FEET} L ${POD.x - 90} ${FEET - 300} L ${POD.x + 90} ${FEET - 300} L ${POD.x + 110} ${FEET} Z`} fill={PAL.woodDark} strokeWidth={3} />
    <rect x={POD.x - 120} y={FEET - 320} width={240} height={30} rx={6} fill={PAL.wood} />
    <path d={`M ${POD.x + 70} ${FEET - 320} L ${POD.x + 84} ${FEET - 372}`} strokeWidth={5} />
    <ellipse cx={POD.x + 86} cy={FEET - 384} rx={11} ry={15} fill="#2d2f45" />
  </g>
);
const BubbleCard: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly ok: boolean; readonly p: number }> = ({ x, y, t, ok, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-250} y={-60} width={500} height={120} rx={40} fill={ok ? PAL.paper : "#e3e8ef"} {...O} strokeWidth={3} />
      <text x={-20} y={14} textAnchor="middle" fontFamily={HAND_FONT} fontSize={40} fill={ok ? INK : "#5c6672"} stroke="none">
        {t}
      </text>
      <circle cx={200} cy={0} r={28} fill={ok ? PAL.blue : PAL.bad} {...O} />
      <path d={ok ? "M 186 0 L 197 12 L 215 -12" : "M 188 -12 L 212 12 M 212 -12 L 188 12"} fill="none" stroke={PAL.paper} strokeWidth={5} strokeLinecap="round" />
    </g>
  ) : null;
const KrossView: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Room wall={POD_BG} floor="#e3d6ea" />
    <Ethan x={POD.x} y={FEET} scale={1.4} facing={1} expression={now >= T.handled ? "happy" : "worried"} sweat={now < T.handled ? 1 : 0} leftArm={14} rightArm={14} />
    <Podium />
    <BubbleCard x={430} y={300} t="I'm freaking out…" ok={false} p={popAt(now, T.rated - 0.2)} />
    <BubbleCard x={1180} y={300} t="Ethan, you can do this." ok p={popAt(now, T.rated + 0.4)} />
    <Chip x={1240} y={560} t="RATED BETTER" p={popAt(now, T.rated + 0.8)} size={28} fill={PAL.skyLight} color={PAL.navy} />
    <Chip x={1240} y={650} t="LESS DISTRESS" p={popAt(now, T.lessDistress)} size={28} fill={PAL.skyLight} color={PAL.navy} />
    <Bazi now={now} x={1720} facing={-1} on={now >= T.kross} mood="happy" />
  </g>
);
const KrossScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.seven - 0.1, T.rated - 0.4, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={VLPFC.x} y={VLPFC.y} color={POD_BG} from={<NameView now={B1} />} to={<KrossView now={now} />} />
        <EraBadge text="2014 · UNIVERSITY OF MICHIGAN" pop={win(now, T.y2014 + 0.4, T.seven - 0.3, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.seven - 0.4, T.seven - 0.1))}>
          <NameTagPop now={now} at={T.kross} x={1200} y={330} name="Ethan Kross" sub="University of Michigan" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={1000} y={30} w={1120} badge="KROSS ET AL. 2014 · J. PERSONALITY & SOCIAL PSYCHOLOGY" title="7 studies: your own name, not “I”" line="a speech with little time to prepare" accent={PAL.plum} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · in the moment: data, not danger
const C_KEYS: CamKey[] = [
  [B2, 1.0, 1330, 540],
  [B2 + 30, 1.0, 1330, 540],
];
const C_OFF = 1330 - 960;
const CE = 1180;
const LineView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const p = popAt(now, T.ethansRadar - 0.2);
  const eh = FEET - 318 * 1.4;
  return (
    <g>
      <SafeShot now={now} keys={C_KEYS} worldW={PARTY_W}>
        <Party steam={0.4 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <Ethan x={CE} y={FEET} scale={1.4} facing={1} expression="happy" leftArm={14} rightArm={14} />
          <Bazi now={now} x={760} facing={1} on={now >= T.tryThis + 0.2} mood="happy" />
        </Party>
      </SafeShot>
      {p > 0.01 && (
        <g transform={`translate(1300 230) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)}>
          {[0.25, 0.55, 0.85].map((k, i) => (
            <circle key={k} cx={lerp(CE - C_OFF + 40 - 1300, -300, k)} cy={lerp(eh - 60 - 230, 60, k)} r={8 + i * 5} fill={PAL.paper} {...O} />
          ))}
          <rect x={-330} y={-110} width={660} height={220} rx={90} fill={PAL.paper} {...O} strokeWidth={3} />
          <text x={0} y={-22} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={INK} stroke="none">
            Ethan's radar is picking up
          </text>
          <text x={0} y={22} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={INK} stroke="none">
            a lot right now.
          </text>
          <g opacity={smooth(ramp(now, T.dataNot, T.dataNot + 0.3))}>
            <text x={0} y={74} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.teal} stroke="none">
              That's data, not danger.
            </text>
          </g>
        </g>
      )}
      <g opacity={win(now, T.tryThis, B3 - 0.1, 0.4, 0.2)}>
        <InsidePanel x={1420} y={760} inside={lerp(0.85, 0.25, smooth(ramp(now, T.dataNot, T.dataNot + 1.6)))} s={0.75} />
      </g>
    </g>
  );
};
const LineScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={1180} y={300} color="#f6d9b8" from={<KrossView now={B2} />} to={<LineView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Skit 8: the big red button
const SK = { ethan: 430, brain: 1380 };
const BTN = { x: 1180, y: FEET - 220 };
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const l1 = SKIT_LINES[1]?.start ?? SKIT.end;
  const l2 = SKIT_LINES[2]?.start ?? SKIT.end;
  const l3 = SKIT_LINES[3]?.start ?? SKIT.end;
  const pad = smooth(ramp(now, l2 + 0.6, l2 + 1.6));
  return (
    <SkitSet>
      <Ethan x={SK.ethan} y={FEET} scale={1.4} facing={1} expression={now >= l2 ? "smug" : "happy"} leftArm={14} rightArm={14} />
      <Bazi now={now} x={760} facing={1} on={false} mood={now >= l3 ? "wink" : "surprised"} mute />
      {/* the desk + the big red button */}
      <g {...O}>
        <rect x={BTN.x - 200} y={BTN.y} width={560} height={26} rx={6} fill={PAL.wood} />
        <rect x={BTN.x - 180} y={BTN.y + 26} width={20} height={FEET - BTN.y - 26} fill={PAL.woodDark} />
        <rect x={BTN.x + 320} y={BTN.y + 26} width={20} height={FEET - BTN.y - 26} fill={PAL.woodDark} />
        <rect x={BTN.x - 60} y={BTN.y - 30} width={120} height={30} rx={6} fill="#5c6672" />
        <ellipse cx={BTN.x} cy={BTN.y - 34} rx={48} ry={18} fill={RED} />
      </g>
      {/* the soft brake pad lowers on it */}
      {pad > 0.01 && (
        <g {...O}>
          <path d={`M ${BTN.x} -20 L ${BTN.x} ${lerp(-20, BTN.y - 90, pad)}`} strokeWidth={3} />
          <rect x={BTN.x - 66} y={lerp(-120, BTN.y - 90, pad)} width={132} height={52} rx={24} fill="#f7c4dc" />
          <path d={`M ${BTN.x - 40} ${lerp(-94, BTN.y - 64, pad)} L ${BTN.x + 40} ${lerp(-94, BTN.y - 64, pad)}`} stroke="#d98aad" strokeWidth={3} />
        </g>
      )}
      <Brain x={SK.brain + 20} y={FEET} scale={1.2} mood={now >= l3 ? "happy" : now >= l1 ? "shock" : "neutral"} leftArm={now < l2 + 0.6 ? 120 : 30} rightArm={30} />
      <BrainGear x={SK.brain + 20} y={FEET} scale={1.2} kit={now >= l3 + 0.6 ? "badge" : "headset"} />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={1300} y={230} color="#c9ccd3" from={<LineView now={B3} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B3 + 0.9)
          const p = popAt(now, Math.max(l.start, B3 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 520 : 1300} y={isE ? 210 : 200} lines={wrap(l.text)} tx={isE ? SK.ethan + 20 : SK.brain} ty={isE ? FEET - 318 * 1.4 - 92 : FEET - 268 * 1.2 - 40} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · move 3: a quiet refill
const REF_BG = "#e8f0f6";
const QUIET = [
  { t: "NO FACES", at: T.noFaces, x: 1080 },
  { t: "NO VOICES", at: T.noVoices, x: 1330 },
  { t: "NO FEEDS", at: T.noFeeds, x: 1580 },
] as const;
const QuietIcon: React.FC<{ readonly i: number; readonly x: number; readonly y: number }> = ({ i, x, y }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <circle cx={0} cy={0} r={70} fill={PAL.paper} strokeWidth={3} />
    {i === 0 && (
      <g>
        <circle cx={-16} cy={-6} r={24} fill="#ffe0c2" />
        <circle cx={20} cy={8} r={24} fill="#cfe6f7" />
      </g>
    )}
    {i === 1 && (
      <g>
        <rect x={-14} y={-34} width={28} height={46} rx={14} fill="#5c6672" />
        <path d="M -26 0 Q -26 30 0 30 Q 26 30 26 0 M 0 30 L 0 44" fill="none" strokeWidth={4} />
      </g>
    )}
    {i === 2 && (
      <g>
        <rect x={-26} y={-44} width={52} height={88} rx={10} fill={PAL.navy} />
        <path d="M -16 -26 L 16 -26 M -16 -12 L 16 -12 M -16 2 L 10 2 M -16 16 L 16 16" stroke={PAL.skyLight} strokeWidth={5} />
      </g>
    )}
    <path d="M -50 -50 L 50 50" stroke={PAL.bad} strokeWidth={8} strokeLinecap="round" />
  </g>
);
const RefillView: React.FC<{ readonly now: number }> = ({ now }) => {
  const pocket = smooth(ramp(now, T.easy, T.easy + 0.8));
  return (
    <g>
      <Room wall={REF_BG} floor="#c9d3df" />
      <g {...O}>
        <rect x={240} y={FEET - 560} width={260} height={560} rx={8} fill="#7a5236" />
        <rect x={252} y={FEET - 548} width={236} height={548} rx={6} fill="#a9744f" />
        <circle cx={460} cy={FEET - 280} r={10} fill={PAL.mustard} />
      </g>
      <Ethan x={720} y={FEET} scale={1.5} facing={1} expression={pocket > 0.5 ? "happy" : "neutral"} leftArm={14} rightArm={14} hold={pocket < 0.5 ? <Phone x={0} y={0} s={1.1} /> : undefined} />
      {pocket >= 0.5 && pocket < 1 && <Phone x={720 + 40} y={lerp(FEET - 200, FEET - 150, pocket)} s={0.8} rot={20} />}
      {QUIET.map((q, i) => {
        const p = popAt(now, q.at);
        return p > 0.01 ? (
          <g key={q.t} opacity={Math.min(1, p * 1.5)}>
            <QuietIcon i={i} x={q.x} y={360} />
            <Chip x={q.x} y={490} t={q.t} p={p} size={26} />
          </g>
        ) : null;
      })}
      <MoveCard n={3} t="QUIET REFILL" x={1330} y={130} p={popAt(now, T.refill)} />
      <Bazi now={now} x={1760} facing={-1} on={now >= T.moveThree + 0.2} mood="happy" />
    </g>
  );
};
const RefillScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={BTN.x} y={BTN.y - 40} color={REF_BG} from={<SkitView now={B4} />} to={<RefillView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · Berman, Jonides & Kaplan 2008: trees vs traffic
const WALK_BG = "#eef6f0";
const TREE = (x: number, y: number, s: number, c = "#6fb07f") => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -10 0 L -6 -120 L 6 -120 L 10 0 Z" fill={PAL.woodDark} />
    <circle cx={0} cy={-170} r={70} fill={c} />
    <circle cx={-55} cy={-130} r={46} fill={c} />
    <circle cx={55} cy={-135} r={48} fill={c} />
  </g>
);
const WalkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const digits = popAt(now, T.backwards);
  const flip = smooth(ramp(now, T.backwards + 0.8, T.backwards + 1.6));
  const w1 = walk(now, T.walk, T.walk + 8, 140, 560);
  const w2 = walk(now, T.walk, T.walk + 8, 1780, 1360);
  return (
    <g>
      <rect x={-20} y={-20} width={980} height={1120} fill="#dff0dc" stroke="none" />
      <rect x={960} y={-20} width={980} height={1120} fill="#e3e6ec" stroke="none" />
      <rect x={-20} y={780} width={980} height={320} fill="#a8d5a0" stroke="none" />
      <rect x={960} y={780} width={980} height={320} fill="#9aa3ad" stroke="none" />
      <path d="M -20 780 L 1940 780 M 960 -20 L 960 1100" {...O} />
      {TREE(180, 780, 1.1)}
      {TREE(430, 780, 0.8, "#7fbf8a")}
      {TREE(760, 780, 1.2, "#5fa36f")}
      {/* downtown: blocks + a car */}
      <g {...O}>
        {[[1040, 300, 160], [1230, 220, 140], [1410, 340, 150], [1600, 260, 170], [1790, 330, 130]].map(([x, y, w]) => (
          <rect key={x} x={x} y={y} width={w} height={780 - y} fill={x % 2 ? "#b8bec7" : "#c9ced8"} />
        ))}
        <rect x={1480} y={830} width={200} height={60} rx={20} fill={PAL.coral} />
        <circle cx={1520} cy={895} r={18} fill="#2d2f45" />
        <circle cx={1640} cy={895} r={18} fill="#2d2f45" />
      </g>
      <Guest n={2} x={w1.x} y={FEET} scale={1.0} facing={1} walkPhase={w1.walkPhase} expression="happy" leftArm={14} rightArm={14} />
      <Guest n={5} x={w2.x} y={FEET} scale={1.0} facing={-1} walkPhase={w2.walkPhase} expression="neutral" leftArm={14} rightArm={14} />
      <Chip x={480} y={140} t="QUIET ARBORETUM" p={popAt(now, T.arboretum)} size={30} fill={PAL.sage} />
      <Chip x={1440} y={140} t="BUSY DOWNTOWN" p={popAt(now, T.downtown)} size={30} fill="#d9dde3" />
      {digits > 0.01 && (
        <g opacity={Math.min(1, digits * 1.5)}>
          <rect x={660} y={320} width={600} height={170} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
          {(flip > 0.5 ? "14927" : "72941").split("").map((d, i) => (
            <Txt key={i} x={960 + (i - 2) * 80} y={400} t={d} size={64} color={flip > 0.5 ? PAL.teal : PAL.navy} />
          ))}
          <Txt x={960} y={460} t={flip > 0.5 ? "backwards (example)" : "repeat it backwards (example)"} size={28} color="#7d8796" font={HAND_FONT} />
        </g>
      )}
      <Chip x={480} y={1010} t="BETTER AFTER ✓" p={popAt(now, T.afterwards + 0.4)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={1440} y={1010} t="DIDN'T HELP" p={popAt(now, T.cityNo)} size={30} fill="#d9dde3" color="#5c6672" />
      <Bazi now={now} x={960} facing={1} on={now >= T.walk} mood={now >= T.cityNo ? "happy" : "thinking"} scale={0.55} />
    </g>
  );
};
const WalkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.kaplan + 0.6, T.afterwards - 0.4, 0.4, 0.3);
  const tags = 1 - smooth(ramp(now, T.kaplan + 0.3, T.kaplan + 0.6));
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={1330} y={130} color={WALK_BG} from={<RefillView now={B5} />} to={<WalkView now={now} />} />
        <EraBadge text="2008 · ANN ARBOR" pop={win(now, T.y2008 + 0.4, T.kaplan, 0.4, 0.3)} />
        <g opacity={tags}>
          <NameTagPop now={now} at={T.berman} x={560} y={290} name="Marc Berman" />
          <NameTagPop now={now} at={T.jonides} x={960} y={290} name="John Jonides" />
          <NameTagPop now={now} at={T.kaplan} x={1360} y={290} name="Stephen Kaplan" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={230} w={1120} badge="BERMAN, JONIDES & KAPLAN 2008 · PSYCHOLOGICAL SCIENCE" title="A walk in the trees vs downtown" line="then an attention test" accent={PAL.sage} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the park: attention, gently
const P_KEYS: CamKey[] = [[B6, 1.0, 960, 540]];
const ParkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = walk(now, T.idea, T.longWay - 0.4, 500, 1080);
  const head = FEET - 318 * 1.4;
  const slow = smooth(ramp(now, T.gently, T.aBreak + 0.5));
  const aim = (1 - slow) * 40 * Math.sin(now * lerp(3, 0.6, slow));
  return (
    <SafeShot now={now} keys={P_KEYS} worldW={1920}>
      <Park>
        <Ethan x={w.x} y={FEET} scale={1.4} facing={1} walkPhase={w.walkPhase} expression="happy" leftArm={14} rightArm={14} />
        <path d={`M ${w.x + 10} ${head - 60} L ${w.x + 22} ${head - 110}`} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        <Dish x={w.x + 22} y={head - 110} aim={aim} s={0.75} stem={false} />
        <Chip x={960} y={120} t="GENTLE ATTENTION" p={popAt(now, T.gently)} size={30} fill={PAL.sage} />
        <Chip x={960} y={200} t="FORCED FOCUS GETS A BREAK" p={popAt(now, T.aBreak)} size={28} fill={PAL.skyLight} color={PAL.navy} />
        <Bazi now={now} x={1400} facing={-1} on={now >= T.idea + 0.3} mood="happy" />
      </Park>
    </SafeShot>
  );
};
const ParkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={480} y={680} color="#cfeaf4" from={<WalkView now={B6} />} to={<ParkView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · after the party: the long way home, lights low, sleep
const EVE_BG = "#f1eefa";
const PANEL = { w: 500, h: 281, y: 170 };
const PX = [360, 960, 1560];
const PS = PANEL.w / 1920;
const Panel: React.FC<{ readonly i: number; readonly p: number; readonly children: React.ReactNode }> = ({ i, p, children }) => {
  if (p <= 0.01) return null;
  const x = PX[i] - PANEL.w / 2;
  return (
    <g transform={`translate(${PX[i]} ${PANEL.y + PANEL.h / 2}) scale(${Math.min(1.05, p)}) translate(${-PX[i]} ${-(PANEL.y + PANEL.h / 2)})`} opacity={Math.min(1, p * 1.5)}>
      <defs>
        <clipPath id={`p11panel${i}`}>
          <rect x={x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={18} />
        </clipPath>
      </defs>
      <g clipPath={`url(#p11panel${i})`}>{children}</g>
      <rect x={x} y={PANEL.y} width={PANEL.w} height={PANEL.h} rx={18} fill="none" {...O} strokeWidth={4} />
    </g>
  );
};
const SleepingEthan: React.FC = () => {
  const s = 1.2;
  const tall = 318 * s;
  const x = 585;
  const y = FEET - 200;
  return (
    <g>
      <g transform={`translate(${x + tall} ${y}) rotate(-90)`}>
        <Ethan x={0} y={0} scale={s} facing={1} pajamas expression="asleep" leftArm={10} rightArm={10} />
      </g>
      <rect x={x + 60} y={y - 100} width={580} height={180} rx={34} fill="#6f8fd0" {...O} />
    </g>
  );
};
const EveView: React.FC<{ readonly now: number }> = ({ now }) => {
  const pT = [T.longWay, T.quietRoom, T.sleep];
  const LBL = ["THE LONG WAY HOME", "LIGHTS LOW", "SLEEP"];
  return (
    <g>
      <Room wall={EVE_BG} floor="#ddd6ea" />
      <Panel i={0} p={popAt(now, pT[0])}>
        <g transform={`translate(${PX[0] - PANEL.w / 2} ${PANEL.y}) scale(${PS})`}>
          <Park dusk>
            <Ethan x={900} y={FEET} scale={1.4} facing={1} walkPhase={now * 2} expression="happy" leftArm={14} rightArm={14} />
          </Park>
        </g>
      </Panel>
      <Panel i={1} p={popAt(now, pT[1])}>
        <g transform={`translate(${PX[1] - PANEL.w / 2} ${PANEL.y}) scale(${PS})`}>
          <rect x={-20} y={-20} width={1960} height={800} fill="#5a5f86" stroke="none" />
          <rect x={-20} y={780} width={1960} height={320} fill="#3e4470" stroke="none" />
          <circle cx={1300} cy={420} r={320} fill="#ffe9a8" opacity={0.35} stroke="none" />
          <g {...O}>
            <rect x={1280} y={560} width={40} height={345} fill="#9aa3ad" />
            <path d="M 1200 560 L 1400 560 L 1360 430 L 1240 430 Z" fill="#ffe58a" />
          </g>
          <Chair x={900} facing={1} c="#8a6a9f" />
          <Ethan x={900} y={FEET} scale={1.4} sitting facing={1} expression="blissful" leftArm={14} rightArm={14} />
        </g>
      </Panel>
      <Panel i={2} p={popAt(now, pT[2])}>
        <g transform={`translate(${PX[2] - PANEL.w / 2} ${PANEL.y}) scale(${PS})`}>
          <Bedroom time="11:15">
            <SleepingEthan />
            <path d="M 470 220 A 40 40 0 1 0 520 290 A 32 32 0 1 1 470 220 Z" fill="#fff3b0" stroke="none" />
          </Bedroom>
        </g>
      </Panel>
      {LBL.map((l, i) => (
        <Chip key={l} x={PX[i]} y={120} t={l} p={popAt(now, pT[i])} size={28} fill={PAL.paper} />
      ))}
      <Chip x={PX[0]} y={520} t="SOMEWHERE GREEN" p={popAt(now, T.green)} size={24} fill={PAL.sage} />
      <HandCaption now={now} text="a tired radar invents things" start={T.asWeSaw + 0.6} end={T.invents} x={960} y={620} size={56} light={false} />
      <Bazi now={now} x={1750} facing={-1} on={now >= T.longWay + 0.2} mood="happy" />
    </g>
  );
};
const EveScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B7} x={960} y={300} color={EVE_BG} from={<ParkView now={B7} />} to={<EveView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · back to the question (the hook's Flow still)
const FOCUS = { x: 1100, y: 420 };
const toward = (z: number) => ({ z, x: -(FOCUS.x - 960) * (z - 1), y: -(FOCUS.y - 540) * (z - 1) });
const onPhoto = (z: number, x: number, y: number) => ({ x: (x - 960) * z + 960 - (FOCUS.x - 960) * (z - 1), y: (y - 540) * z + 540 - (FOCUS.y - 540) * (z - 1) });
const QuestionScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const p = (now - t0) / (t1 - t0);
  const z = 1 + 0.06 * smooth(Math.min(1, Math.max(0, p)));
  const fadeIn = smooth(ramp(now, B8 + 0.4, B8 + 0.9));
  const ring = onPhoto(z, 797, 408);
  const lab = onPhoto(z, 470, 330);
  return (
    <AbsoluteFill>
      <Svg>
        <MatchFill now={now} start={B8} dur={0.4} x={960} y={400} color="#1d1d1f" from={<EveView now={B8} />} />
      </Svg>
      {now >= B8 + 0.4 && (
        <AbsoluteFill style={{ opacity: fadeIn }}>
          <ArchivePhoto src="aware/flow/flow1-party-pov-CLEAN.png" p={p} from={toward(1)} to={toward(1.06)} grade={false} caption="Illustration · AI image" />
          <Svg>
            <TargetRing x={ring.x} y={ring.y} r={72 * z} p={ramp(now, B8 + 0.9, B8 + 1.4)} spin={now * 30} />
            <Chip x={lab.x} y={lab.y} t="MOUTH ONLY" p={popAt(now, B8 + 1.3)} size={30} />
            <HandCaption now={now} text="why can't your brain stop?" start={T.whyStop} end={T.whyStop + 1.2} x={1480} y={140} size={62} />
          </Svg>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ================================================================ J · the four doors close, one by one
const DOORS_BG = "#eef0fa";
const DOORS_AT = { x: 900, y: 880, s: 0.9 };
const DX = (i: number) => DOORS_AT.x + (i - 1.5) * 330 * DOORS_AT.s;
const DoorsView: React.FC<{ readonly now: number }> = ({ now }) => {
  const closeT = [T.gateWider, T.mirrorStronger, T.alarmHarder, T.billLater];
  const open = closeT.map((t) => 1 - smooth(ramp(now, t + 0.8, t + 1.8)));
  const LBL = ["OPEN WIDER", "COPIES STRONGER", "TUNED FOR A HARDER PLACE", "COMES DUE HOURS LATER"];
  return (
    <g>
      <Room wall={DOORS_BG} floor="#d6d9ea" />
      <FourDoors x={DOORS_AT.x} y={DOORS_AT.y} lit={[1, 1, 1, 1]} open={open} s={DOORS_AT.s} />
      {LBL.map((l, i) => {
        const p = popAt(now, closeT[i]);
        if (p <= 0.01) return null;
        const words = l.split(" ");
        const half = Math.ceil(words.length / 2);
        return (
          <g key={l} opacity={Math.min(1, p * 1.5)}>
            <rect x={DX(i) - 140} y={110} width={280} height={150} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
            <DoorIcon i={i} x={DX(i)} y={160} s={0.8} />
            <Txt x={DX(i)} y={218} t={words.slice(0, half).join(" ")} size={22} color={PAL.navy} />
            <Txt x={DX(i)} y={246} t={words.slice(half).join(" ")} size={22} color={PAL.navy} />
          </g>
        );
      })}
      <Bazi now={now} x={1750} facing={-1} on={now >= T.because + 0.2} mood="thinking" />
    </g>
  );
};
const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <MatchFill now={now} start={B9} dur={0.5} x={960} y={60} r0={40} color={DOORS_BG} mode="reveal" to={<DoorsView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K · calm at the party: dots drift past
const K_KEYS: CamKey[] = [[B10, 1.0, 2300, 540]];
const K_OFF = 2300 - 960;
const KE = 2230;
const CalmView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const eh = FEET - 318 * 1.4;
  return (
    <g>
      <SafeShot now={now} keys={K_KEYS} worldW={PARTY_W}>
        <Party steam={0.4 + 0.3 * Math.sin(f / 9)} flicker={false}>
          <ellipse cx={KE} cy={FEET - 230} rx={170} ry={300} fill="#fff3c4" opacity={0.55} stroke="none" />
          <Mark x={1960} y={FEET} scale={1.3} facing={1} expression="happy" leftArm={14} rightArm={14} />
          <Ethan x={KE} y={FEET} scale={1.4} facing={1} expression="blissful" leftArm={14} rightArm={14} />
          <Guest n={0} x={2520} y={FEET} scale={1.3} facing={-1} expression="happy" leftArm={14} rightArm={14} />
          <Bazi now={now} x={1650} facing={1} on={now >= T.notSensitive + 0.2} mood="happy" />
        </Party>
      </SafeShot>
      {/* little dots drift across and slide round him without sticking */}
      {Array.from({ length: 9 }, (_, i) => {
        const u = ((now - B10) * 0.12 + i / 9) % 1;
        const x = lerp(-40, 1960, u);
        const ex = KE - K_OFF;
        const dy = Math.abs(x - ex) < 220 ? -Math.cos(((x - ex) / 220) * (Math.PI / 2)) * 120 * (i % 2 ? 1 : -1) : 0;
        const y = 200 + (i % 3) * 90 + dy;
        return <circle key={i} cx={x} cy={y < eh - 20 ? y : y} r={9} fill={["#f2c14e", PAL.sky, PAL.coral][i % 3]} stroke={INK} strokeWidth={1.4} opacity={0.85} />;
      })}
      <HandCaption now={now} text="more of the world runs through you" start={T.runsThrough} end={T.runsEnd} x={960} y={110} size={56} light={false} />
    </g>
  );
};
const CalmScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B10} x={DX(3)} y={500} color="#ffe3c2" from={<DoorsView now={B10} />} to={<CalmView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ L · the three moves into his pocket; the dial to the middle
const SUM_BG = "#eef6f0";
const SE = { x: 520 };
const SumView: React.FC<{ readonly now: number }> = ({ now }) => {
  const cT = [T.nmw, T.nameIt2, T.quietRefill2];
  const CARDS = [
    { n: 1, t: "NOT MY WEATHER" },
    { n: 2, t: "NAME IT" },
    { n: 3, t: "QUIET REFILL" },
  ];
  const stow = smooth(ramp(now, T.keepRadar, T.keepRadar + 1.0));
  const dial = smooth(ramp(now, T.knobBack, T.knobBack + 1.2));
  const pocket = { x: SE.x + 30, y: FEET - 150 };
  return (
    <g>
      <Room wall={SUM_BG} floor="#cfdccf" />
      <Ethan x={SE.x} y={FEET} scale={1.5} facing={1} expression="happy" leftArm={14} rightArm={14} />
      {CARDS.map((c, i) => {
        const p = popAt(now, cT[i]);
        const x = lerp(1000, pocket.x, stow);
        const y = lerp(180 + i * 150, pocket.y, stow);
        return <MoveCard key={c.n} n={c.n} t={c.t} x={x} y={y} p={p * (1 - smooth(ramp(now, T.keepRadar + 0.7, T.keepRadar + 1.0)))} s={lerp(0.85, 0.15, stow)} />;
      })}
      <g opacity={smooth(ramp(now, T.keepRadar + 0.4, T.keepRadar + 0.9))}>
        <RadarDial x={1360} y={520} v={lerp(1, 0.5, dial)} lock={1 - dial} s={1.15} />
        <Txt x={1360} y={760} t={dial > 0.5 ? "THE VOLUME IS YOURS" : "RADAR"} size={30} color={PAL.navy} />
      </g>
      <Bazi now={now} x={1760} facing={-1} on={now >= T.nmw} mood="happy" />
    </g>
  );
};
const SumScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B11} x={KE - K_OFF} y={400} color={SUM_BG} from={<CalmView now={B11} />} to={<SumView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ M · the note: a doctor or a therapist
const NOTE_BG = "#f6efe6";
const NoteView: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = popAt(now, T.doctor + 0.3);
  return (
    <g>
      <Room wall={NOTE_BG} floor="#e2d6c4" />
      {p > 0.01 && (
        <g transform={`translate(900 420) scale(${Math.min(1.04, p)})`} opacity={Math.min(1, p * 1.5)}>
          <rect x={-520} y={-200} width={1040} height={400} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
          <Heart x={-430} y={-110} s={1.3} fill={PAL.coral} />
          <Txt x={40} y={-100} t="If the alarm never seems to switch off," size={36} color={PAL.navy} />
          <Txt x={40} y={-46} t="even when you're safe and rested:" size={36} color={PAL.navy} />
          <Txt x={0} y={40} t="talk it through with a doctor or a therapist." size={40} color={PAL.teal} font={HAND_FONT} />
          <Txt x={0} y={150} t="For education, not medical advice." size={28} color="#7d8796" />
        </g>
      )}
      <Bazi now={now} x={1700} facing={-1} on={now >= T.doctor + 0.2} mood="happy" />
    </g>
  );
};
const NoteScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B12} x={1360} y={520} color={NOTE_BG} from={<SumView now={B12} />} to={<NoteView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ N · end card: watch next, subscribe
const END_BG = PAL.skyLight;
const EndView: React.FC<{ readonly now: number }> = ({ now }) => {
  const tile = popAt(now, B13 + 0.9);
  const logo = popAt(now, B13 + 1.3);
  const sub = popAt(now, T.subscribe);
  const wave = now >= T.subscribe ? 90 + 30 * Math.sin(now * 8) : 14;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={END_BG} stroke="none" />
      <circle cx={1430} cy={300} r={420} fill={PAL.sky} opacity={0.5} stroke="none" />
      {tile > 0.01 && (
        <g transform={`translate(640 395) scale(${tile})`}>
          <rect x={-380} y={-230} width={760} height={460} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
          <rect x={-350} y={-200} width={700} height={320} rx={18} fill="#ffe3c2" {...O} />
          <g transform="translate(-160 110) scale(0.62)">
            <Maya x={0} y={0} scale={1.4} facing={1} expression="worried" leftArm={14} rightArm={14} hold={<Phone x={0} y={0} s={1.1} />} />
          </g>
          <rect x={20} y={-150} width={260} height={160} rx={20} fill={PAL.paper} {...O} />
          <Txt x={150} y={-80} t="Seen" size={52} color={PAL.navy} font={HAND_FONT} />
          <Txt x={150} y={-22} t="3:14 PM" size={40} color={PAL.bad} font={HAND_FONT} />
          <text x={0} y={180} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={PAL.navy} stroke="none">
            WHY ONE IGNORED TEXT FEELS LIKE DYING
          </text>
        </g>
      )}
      <Chip x={640} y={100} t="WATCH NEXT ➜" p={popAt(now, T.onScreen)} size={40} fill={PAL.paper} />
      {logo > 0.01 && (
        <g transform={`translate(1430 300) scale(${logo})`}>
          <foreignObject x={-120} y={-120} width={240} height={240}>
            <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 240, height: 240 }} />
          </foreignObject>
          <text x={0} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.navy} stroke="none">
            BAZINGA REALITY
          </text>
        </g>
      )}
      {sub > 0.01 && (
        <g transform={`translate(1430 630) scale(${sub * (1 + 0.04 * Math.sin(now * 6))})`}>
          <rect x={-200} y={-50} width={400} height={100} rx={50} fill={RED} {...O} strokeWidth={3} />
          <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.paper} stroke="none">
            SUBSCRIBE
          </text>
        </g>
      )}
      <HandCaption now={now} text="real science · ridiculous drawings" start={T.real} end={T.real + 1.6} x={1430} y={750} size={40} light={false} />
      {/* Ethan and the Brain wave goodbye; Bazi presents */}
      <Ethan x={470} y={FEET + 60} scale={0.9} facing={1} expression="happy" leftArm={14} rightArm={wave} />
      <Brain x={1720} y={FEET + 60} scale={0.7} mood="happy" leftArm={wave} rightArm={30} />
      <Bazi now={now} x={150} facing={1} on={now >= T.watchNext} mood={now >= T.subscribe ? "wink" : "happy"} scale={0.5} />
    </g>
  );
};
const EndScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B13} x={900} y={420} color={END_BG} from={<NoteView now={B13} />} to={<EndView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH11_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: NameScene },
  { from: B1, to: B2, C: KrossScene },
  { from: B2, to: B3, C: LineScene },
  { from: B3, to: B4, C: SkitScene },
  { from: B4, to: B5, C: RefillScene },
  { from: B5, to: B6, C: WalkScene },
  { from: B6, to: B7, C: ParkScene },
  { from: B7, to: B8, C: EveScene },
  { from: B8, to: B9, C: QuestionScene },
  { from: B9, to: B10, C: DoorsScene },
  { from: B10, to: B11, C: CalmScene },
  { from: B11, to: B12, C: SumScene },
  { from: B12, to: B13, C: NoteScene },
  { from: B13, to: PART11_END + 0.5, C: EndScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). Calm ending: no heavy cues. One-off: footsteps
// (the park walk) is already used once in Part 8 → the walk gets soft whooshes instead.
export const CH11_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh" },
  { at: T.y2007 + 0.6, name: "swipe" },
  { at: T.lieberman, name: "camera-shutter" },
  { at: T.putName - 0.1, name: "pop" },
  { at: T.angry, name: "pop-small" },
  { at: T.angry + 0.5, name: "pop-small" },
  { at: T.calmed, name: "ding" },
  { at: T.front, name: "pop" },
  { at: T.rvlpfc + 0.6, name: "sparkle-twinkle" },
  { at: T.brakes, name: "click" },
  { at: B1 + 0.02, name: "whoosh-soft" },
  { at: T.y2014 + 0.4, name: "swipe" },
  { at: T.kross, name: "pop-small" },
  { at: T.seven - 0.1, name: "pop" },
  { at: T.rated - 0.2, name: "pop-small" },
  { at: T.rated + 0.4, name: "ding" },
  { at: T.lessDistress, name: "pop-small" },
  { at: B2 + 0.02, name: "whoosh" },
  { at: T.ethansRadar - 0.2, name: "pop" },
  { at: T.dataNot, name: "marker" },
  { at: B3 + 0.02, name: "whoosh-soft" },
  ...SKIT_LINES.map((l) => ({ at: Math.max(l.start, B3 + 0.9), name: "pop-small" as const })),
  { at: (SKIT_LINES[2]?.start ?? SKIT.start) + 1.6, name: "swipe" },
  { at: (SKIT_LINES[3]?.start ?? SKIT.start) + 0.6, name: "sparkle-twinkle" },
  { at: B4 + 0.02, name: "whoosh" },
  { at: T.refill, name: "pop" },
  { at: T.easy + 0.5, name: "click" },
  { at: T.noFaces, name: "pop-small" },
  { at: T.noVoices, name: "pop-small" },
  { at: T.noFeeds, name: "pop-small" },
  { at: B5 + 0.02, name: "whoosh-soft" },
  { at: T.y2008 + 0.4, name: "swipe" },
  { at: T.berman, name: "pop-small" },
  { at: T.jonides, name: "pop-small" },
  { at: T.kaplan, name: "pop-small" },
  { at: T.kaplan + 0.6, name: "pop" },
  { at: T.downtown, name: "click" },
  { at: T.arboretum, name: "click" },
  { at: T.backwards, name: "pop" },
  { at: T.backwards + 0.8, name: "swipe" },
  { at: T.afterwards + 0.4, name: "ding" },
  { at: T.cityNo, name: "pop-small" },
  { at: B6 + 0.02, name: "whoosh" },
  { at: T.gently, name: "pop" },
  { at: T.aBreak, name: "sparkle-twinkle" },
  { at: B7 + 0.02, name: "whoosh-soft" },
  { at: T.longWay, name: "pop" },
  { at: T.green, name: "pop-small" },
  { at: T.quietRoom, name: "pop" },
  { at: T.sleep, name: "pop-small" },
  { at: T.asWeSaw + 0.6, name: "marker" },
  { at: B8 + 0.02, name: "whoosh" },
  { at: B8 + 1.3, name: "click" },
  { at: T.whyStop, name: "marker" },
  { at: B9 + 0.02, name: "whoosh-soft" },
  { at: T.gateWider, name: "pop-small" },
  { at: T.mirrorStronger, name: "pop-small" },
  { at: T.alarmHarder, name: "pop-small" },
  { at: T.billLater, name: "pop-small" },
  { at: B10 + 0.02, name: "whoosh" },
  { at: T.runsThrough, name: "sparkle-twinkle" },
  { at: B11 + 0.02, name: "whoosh-soft" },
  { at: T.nmw, name: "pop" },
  { at: T.nameIt2, name: "pop" },
  { at: T.quietRefill2, name: "pop" },
  { at: T.keepRadar, name: "swipe" },
  { at: T.knobBack, name: "click" },
  { at: B12 + 0.02, name: "whoosh" },
  { at: T.doctor + 0.3, name: "pop" },
  { at: B13 + 0.02, name: "whoosh-soft" },
  { at: B13 + 0.9, name: "pop" },
  { at: T.onScreen, name: "ding" },
  { at: T.subscribe, name: "pop" },
];
