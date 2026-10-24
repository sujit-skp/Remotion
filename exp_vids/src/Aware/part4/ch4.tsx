// Story 08 · Part 4: "So when your brain copies a stranger's tension" → "…an area called the temporoparietal junction."
// (PART3_END 535.38 → PART4_END 713.33). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 208–268).
//  A  FEELINGS DESK (HQ pinks): two chutes, MINE and COPIED FROM SARAH, drop into one FEELINGS tray; a parcel "FROM: SARAH"
//     arrives, its label blows away, only TIGHT CHEST is left; the Brain stamps it MINE?
//  B  COUCH: the thread from Sarah to Ethan pulses; Sarah keeps scrolling; Ethan holds his stomach.
//  C  2014 · SAN FRANCISCO (wide 3600): a mother speaks in front of two judges → reunited with her baby, both with heart
//     stickers; two heart traces, the baby's follows the mother's; Waters, West & Mendes card (69 mothers & babies).
//  D  HOME KITCHEN: Nora shuts a cupboard hard, breathes out; "Hey, is everything okay?" / "I'm fine."; an inset of Mark
//     shrugging at his toaster; EARS: FINE vs FACE + BODY: NOT FINE collide over Ethan.
//  E  SKIT 2 (speech bubbles): the Brain in a hazmat hood runs the MIRROR SIPHON 3000 from Sarah into Ethan's stomach.
//  F  FORK IN THE ROAD: Singer's real photo (CC BY-SA 4.0); I SEE YOUR PAIN · I STAY STEADY vs I'M DROWNING IN IT WITH
//     YOU = EMPATHIC DISTRESS; Ethan and a sad guest blur together.
//  G  FLOOR PLAN: top-down party, Ethan tracks all eight; eight mood threads run back into him.
//  H  THERMOSTAT (party): the joke, the change of subject, the smoothed sting — a battery drains one cell each;
//     EASYGOING ETHAN sign in front of a nearly empty battery.
//  I  SILANI 2013: the right supramarginal gyrus glows next to the TPJ; card; a railway switch MY / YOUR FEELINGS.
// Facts (review.md): Waters, West & Mendes 2014 (Psychological Science; 69 mothers; infants' heart responses tracked their
// mothers' stress); Singer & Klimecki 2014 (empathic distress); Silani, Lamm, Ruff & Singer 2013 (J. Neurosci.; right SMG).
// Mood words in the floor plan are illustrative. Bazi is in every scene (user, 2026-10-24), placed where each shot has room.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { BrainSide, PART3_END, Part3End } from "../part3/ch3";
import { Chip, NameTagPop, Speech, Svg, ThoughtCloud, win } from "../lib/bits";
import { Brain, BrainGear, DrGrey, DrMan, Ethan, Guest, Kevin, Mark, NameTag, Nora, PAL, Sarah } from "../lib/cast";
import { HostLive } from "../lib/host";
import { Chair, Desk, FEET, HOME, HomeKitchen, Monitor, PARTY_W, Party, SkitSet, Table } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, walk } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const frac = (v: number) => v - Math.floor(v);
const seatHead = (s: number) => FEET - 248 * s;
const headY = (s: number) => FEET - 318 * s;

export const PART4_START = PART3_END;
const A0 = PART4_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 2)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  copies: at("So when your brain copies", A0),
  samePlace: at("the same place your own feelings do", A0),
  catch: at("And here's the catch", A0),
  noLabel: at("doesn't arrive with a label", A0),
  whose: at("says whose it was", A0),
  reads: at("Your brain just reads your own body", A0),
  anxious: at("I feel anxious", A0),
  anxiousEnd: endOf("I feel anxious", A0),
  fewMin: at("In a few minutes", A0),
  crossed: at("crossed the gap", A0),
  yours: at("turned into yours", A0),
  researchers: at("Researchers have watched this happen", A0),
  y2014: at("In a 2014 study, Sara Waters", A0),
  waters: at("Sara Waters", A0),
  west: at("Tessa West", A0),
  mendes: at("Wendy Berry Mendes", A0),
  mothers: at("sixty-nine mothers", A0),
  judges: at("a stressful task in front of judges", A0),
  calm: at("or a calm one", A0),
  reunited: at("then reunited them with their babies", A0),
  reacted: at("The babies' bodies reacted too", A0),
  tracked: at("Their heart responses tracked", A0),
  nobody: at("Nobody explained anything", A0),
  traveled: at("The stress just traveled", A0),
  heavier: at("It gets heavier", A0),
  think: at("Think about this", A0),
  cupboard: at("closes a cupboard", A0),
  breathes: at("breathes out through their nose", A0),
  hey: at("Hey, is everything okay", A0),
  fine: at("I'm fine", A0),
  strong: at("Someone with a strong filter hears", A0),
  shrugs: at("shrugs", A0),
  toast: at("making toast", A0),
  stuck: at("stuck between two messages", A0),
  wordsFine: at("The words say fine", A0),
  notFine: at("Everything else says not fine", A0),
  joke: at("That joke points", A0),
  singer: at("Tania Singer and her team", A0),
  understanding: at("Understanding someone's pain", A0),
  drowning: at("Drowning in it with them", A0),
  distress: at("empathic distress", A0),
  distressEnd: endOf("empathic distress", A0),
  line: at("When the line between you", A0),
  blurry: at("goes blurry", A0),
  living: at("Your body is living it", A0),
  chapters: at("Now put Chapter One", A0),
  gateOpen: at("Because the gate is open, Ethan", A0),
  allEight: at("tracking all eight", A0),
  mirrorStrong: at("because the mirror is strong", A0),
  copyEight: at("copy a little of all eight", A0),
  soWhat: at("So what does a person like that do", A0),
  thermostat: at("the room's thermostat", A0),
  fastest: at("the fastest fix is to fix them", A0),
  jokeBreak: at("A joke to break a silence", A0),
  subject: at("A change of subject", A0),
  sting: at("Smoothing a small sting", A0),
  noticed: at("before anyone else noticed", A0),
  everyone: at("To everyone else, Ethan looks", A0),
  working: at("Nobody sees him working", A0),
  scientists: at("Scientists have even found areas", A0),
  apart: at("other people's feelings apart", A0),
  y2013: at("In a 2013 study, Giorgia Silani", A0),
  silani: at("Giorgia Silani", A0),
  smg: at("right supramarginal gyrus", A0),
  tpj: at("temporoparietal junction", A0),
  tpjEnd: endOf("temporoparietal junction", A0),
  next: at("When they briefly disrupted", A0),
};
export const PART4_END = (T.tpjEnd + T.next) / 2;

// Scene windows (each boundary in a pause)
const B1 = T.fewMin - 0.3; // couch thread
const B2 = T.researchers - 0.3; // Waters
const B3 = T.heavier - 0.3; // kitchen
const B4 = SKIT.start - 0.3; // skit 2
const B5 = SKIT.end + 0.27; // fork
const B6 = T.chapters - 0.3; // floor plan
const B7 = T.soWhat - 0.3; // thermostat
const B8 = T.scientists - 0.3; // Silani

/** Colour wipe: a disc fills the frame from (x, y) (0.4 s), then shrinks into the top band onto the next scene (0.5 s). */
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

// ================================================================ A · the FEELINGS tray
const DESK_BG = "#ffe1ef";
const TRAY = { x: 1000, y: FEET - 300 };
const CHUTES = [
  { x: 820, label: "MINE", lx: 700, c: "#ffd27a" },
  { x: 1180, label: "COPIED FROM SARAH", lx: 1330, c: "#ffd27a" },
] as const;
const DeskView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const drop = (cx: number, k: number) => ({ x: lerp(cx, TRAY.x + (cx < TRAY.x ? -40 : 40), smooth(Math.max(0, (k - 0.6) / 0.4))), y: lerp(170, TRAY.y - 40, Math.min(1, k / 0.6)) });
  const parcelK = smooth(ramp(now, T.catch, T.catch + 1.1));
  const p = drop(CHUTES[1].x, parcelK);
  const tagOff = smooth(ramp(now, T.noLabel + 0.2, T.whose + 0.6));
  const stamp = popAt(now, T.anxious + 0.3);
  const glow = smooth(ramp(now, T.samePlace, T.samePlace + 0.6));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={DESK_BG} stroke="none" />
      <path d="M -20 0 Q 960 120 1940 0 L 1940 -20 L -20 -20 Z" fill="#f7c4dc" stroke="none" />
      <rect x={-20} y={FEET} width={1960} height={200} fill="#f2b5d1" stroke="none" />
      <path d={`M -20 ${FEET} L 1940 ${FEET}`} {...O} />
      {/* chutes from the ceiling */}
      {CHUTES.map((c) => (
        <g key={c.label}>
          <g {...O}>
            <rect x={c.x - 46} y={-30} width={92} height={190} fill="#9aa3ad" />
            <path d={`M ${c.x - 70} 150 L ${c.x + 70} 150 L ${c.x + 46} 180 L ${c.x - 46} 180 Z`} fill="#8d949c" />
          </g>
          <Chip x={c.lx} y={110} t={c.label} p={popAt(now, c.x < 1000 ? T.copies + 0.3 : T.copies + 0.9)} size={c.label.length > 6 ? 24 : 28} fill={c.x < 1000 ? PAL.paper : PAL.lavender} />
        </g>
      ))}
      {/* both streams land in the same tray */}
      {Array.from({ length: 16 }, (_, k) => {
        const c = CHUTES[k % 2];
        const u = frac(f / 30 * 0.5 + k / 16);
        const q = drop(c.x, u);
        return now < T.catch ? <circle key={k} cx={q.x} cy={q.y} r={9} fill={c.c} stroke={INK} strokeWidth={1.4} opacity={Math.min(1, u * 8) * (1 - smooth(ramp(u, 0.92, 1)))} /> : null;
      })}
      <Desk x={TRAY.x} w={640} top={FEET - 300} c={PAL.wood} />
      {glow > 0.01 && <ellipse cx={TRAY.x} cy={TRAY.y - 24} rx={170} ry={44} fill="#ffcf6b" opacity={0.5 * glow} stroke="none" />}
      <g {...O}>
        <path d={`M ${TRAY.x - 130} ${TRAY.y - 50} L ${TRAY.x + 130} ${TRAY.y - 50} L ${TRAY.x + 110} ${TRAY.y} L ${TRAY.x - 110} ${TRAY.y} Z`} fill={PAL.orange} />
      </g>
      <Txt x={TRAY.x} y={TRAY.y - 15} t="FEELINGS" size={26} color={PAL.paper} />
      {/* the parcel */}
      {parcelK > 0.01 && (
        <g transform={`translate(${p.x} ${p.y - 30})`}>
          <rect x={-70} y={-46} width={140} height={92} rx={8} fill="#c99a6c" {...O} />
          <path d="M -70 -10 L 70 -10 M 0 -46 L 0 46" stroke="#8a6a4a" strokeWidth={3} />
          {now >= T.whose - 0.3 && (
            <g transform={`translate(0 -92) scale(${Math.min(1.1, popAt(now, T.whose - 0.3))})`}>
              <rect x={-110} y={-26} width={220} height={52} rx={10} fill={PAL.paper} {...O} />
              <Txt x={0} y={10} t="TIGHT CHEST" size={26} color={PAL.bad} />
            </g>
          )}
        </g>
      )}
      {/* the FROM: SARAH tag peels off and blows away */}
      {parcelK > 0.5 && tagOff < 1 && (
        <g transform={`translate(${p.x + 40 + tagOff * 700} ${p.y - 30 - tagOff * 380}) rotate(${-12 + tagOff * 260})`} opacity={1 - smooth(ramp(tagOff, 0.7, 1))}>
          <rect x={-80} y={-20} width={160} height={40} rx={6} fill="#fde68a" {...O} />
          <Txt x={0} y={9} t="FROM: SARAH" size={22} color={PAL.navy} />
        </g>
      )}
      {stamp > 0.01 && (
        <g transform={`translate(${TRAY.x + 170} ${TRAY.y - 150}) rotate(-12) scale(${Math.min(1.15, stamp)})`} opacity={Math.min(1, stamp * 1.5)}>
          <rect x={-90} y={-38} width={180} height={76} rx={10} fill="none" stroke={PAL.bad} strokeWidth={6} />
          <Txt x={0} y={16} t="MINE?" size={46} color={PAL.bad} />
        </g>
      )}
      <Brain x={1460} y={FEET} scale={0.7} mood={now >= T.reads ? "worried" : "neutral"} leftArm={now >= T.anxious ? 120 : 30} rightArm={30} />
      <HostLive
        now={now}
        x={260}
        y={FEET}
        scale={0.68}
        facing={1}
        pose={now >= T.samePlace && now < T.reads ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.samePlace && now < T.reads ? 100 : 30}
        pointer="up"
        mood={now >= T.noLabel && now < T.reads ? "surprised" : "happy"}
      />
    </g>
  );
};
const DeskScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={860} y={330} color={DESK_BG} from={<Part3End now={A0} />} to={<DeskView now={now} />} />
        <HandCaption now={now} text="“I feel anxious.”" start={T.anxious} end={T.anxiousEnd} x={1460} y={360} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · the thread on the couch
const COUCH = { ethan: 1215, sarah: 1490 };
const S_G = 1.3;
const SmallPhone: React.FC = () => (
  <g {...O}>
    <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} />
    <rect x={-10} y={-19} width={20} height={36} rx={3} fill={PAL.skyLight} />
  </g>
);
const CouchView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const eh = seatHead(1.4);
  const sh = seatHead(S_G);
  const pulse = 0.5 + 0.5 * Math.sin((now - T.crossed) * 6);
  return (
    <SafeShot now={now} keys={[[B1, 1.3, 1330, 520], [B2 + 2, 1.3, 1330, 520]]} worldW={PARTY_W}>
      <Party steam={0.6 + 0.3 * Math.sin(f / 9)} flicker>
        <Sarah x={COUCH.sarah} y={FEET} scale={S_G} sitting facing={-1} expression="neutral" leftArm={30} rightArm={14} hold={<SmallPhone />} />
        <Ethan x={COUCH.ethan} y={FEET} scale={1.4} sitting facing={-1} expression="worried" sweat={0.5} leftArm={14} rightArm={14} />
        {/* the thread: Sarah → Ethan, a bright pulse runs along it */}
        <path d={`M ${COUCH.sarah - 40} ${sh + 20} Q ${(COUCH.sarah + COUCH.ethan) / 2} ${sh - 90} ${COUCH.ethan + 40} ${eh + 20}`} fill="none" stroke={PAL.lavender} strokeWidth={6 + 4 * (now >= T.crossed ? pulse : 0)} strokeDasharray="4 12" strokeLinecap="round" />
        {now >= T.crossed && (
          <circle
            cx={lerp(COUCH.sarah - 40, COUCH.ethan + 40, frac((now - T.crossed) * 0.7))}
            cy={sh + 20 - Math.sin(frac((now - T.crossed) * 0.7) * Math.PI) * 55}
            r={12}
            fill="#b79fd0"
            stroke={INK}
            strokeWidth={2}
          />
        )}
        {/* the knot, now Ethan's */}
        <g transform={`translate(${COUCH.ethan} ${FEET - 225}) scale(${1 + 0.06 * Math.sin(now * 6)})`}>
          <circle cx={0} cy={0} r={30} fill={PAL.bad} opacity={0.25} stroke="none" />
          <path d="M -16 -4 C -10 -20 14 -18 14 -2 C 14 14 -12 16 -12 2 C -12 -10 8 -10 8 0 C 8 8 -4 8 -4 2" fill="none" stroke="#5a2430" strokeWidth={5} strokeLinecap="round" />
        </g>
        <HostLive now={now} x={800} y={FEET} scale={0.55} facing={1} pose={now >= T.crossed ? "free" : "hips"} rightArm={28} leftArm={now >= T.crossed ? 100 : 30} pointer="up" mood="worried" />
      </Party>
    </SafeShot>
  );
};
const CouchScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={TRAY.x} y={TRAY.y - 80} color="#ffe3c2" from={<DeskView now={B1} />} to={<CouchView now={now} />} />
        <Chip x={1220} y={120} t="SARAH'S MOOD → YOURS" p={popAt(now, T.yours)} size={30} fill={PAL.lavender} color={PAL.navy} />
        <Chip x={1640} y={240} t="(she has no idea)" p={popAt(now, T.crossed + 0.6)} size={22} color="#5c6672" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · 2014: mothers and babies
const W_W = 3600;
const W_KEYS: CamKey[] = [
  [B2, 1.0, 900, 540],
  [T.reunited - 0.2, 1.0, 900, 540],
  [T.reunited + 1.3, 1.0, 2700, 540],
  [B3 + 2, 1.0, 2700, 540],
];
const MOM_A = 1180;
const MOM_B = 2330;
const BABY = { x: 2600, y: FEET };
const MON_X = 3200;
/** A one-year-old in a bouncy seat (feet at x, y). `look` turns the head toward the mother. */
const BabySeat: React.FC<{ readonly x: number; readonly y: number; readonly mood: number }> = ({ x, y, mood }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <path d="M -90 0 L -70 -40 L 90 -40 L 110 0 Z" fill="#9aa3ad" />
    <path d="M -70 -40 Q -80 -150 0 -170 Q 40 -140 60 -40 Z" fill={PAL.sky} />
    {/* body + legs */}
    <ellipse cx={10} cy={-80} rx={38} ry={46} fill="#ffd6a5" />
    <path d="M 30 -50 Q 70 -46 86 -60 M 26 -40 Q 60 -26 84 -36" strokeWidth={10} stroke={INK} />
    <path d="M 30 -50 Q 70 -46 86 -60 M 26 -40 Q 60 -26 84 -36" strokeWidth={7} stroke="#fffaf0" />
    {/* head */}
    <circle cx={6} cy={-158} r={40} fill="#fffaf0" />
    <path d="M -20 -192 Q 6 -206 30 -190" fill="none" stroke="#8a5a2b" strokeWidth={5} />
    <circle cx={-8} cy={-160} r={4} fill={INK} stroke="none" />
    <circle cx={16} cy={-160} r={4} fill={INK} stroke="none" />
    <path d={mood > 0.5 ? "M -4 -140 Q 4 -146 12 -140" : "M -4 -142 Q 4 -134 12 -142"} fill="none" />
    {/* heart sensor */}
    <path transform="translate(10 -86) scale(0.6)" d="M 0 10 C -16 -2 -9 -16 0 -8 C 9 -16 16 -2 0 10 Z" fill={PAL.coral} />
  </g>
);
/** Two heart traces on a monitor (local 0..w × 0..h): mother (orange) and baby (blue); `sync` 0–1 makes the baby's follow. */
const Traces: React.FC<{ readonly w: number; readonly h: number; readonly now: number; readonly stress: number; readonly sync: number }> = ({ w, h, now, stress, sync }) => {
  const line = (yMid: number, amp: number, phase: number, color: string) => {
    const pts: string[] = [];
    for (let k = 0; k <= 60; k++) {
      const u = k / 60;
      const y = yMid - amp * Math.sin(u * 22 + phase) * (0.6 + 0.4 * Math.sin(u * 5 + phase * 0.3));
      pts.push(`${(u * (w - 30) + 15).toFixed(1)} ${y.toFixed(1)}`);
    }
    return <path d={`M ${pts.join(" L ")}`} fill="none" stroke={color} strokeWidth={4} strokeLinejoin="round" />;
  };
  return (
    <g>
      {line(h * 0.3, 10 + 22 * stress, now * 6, PAL.orange)}
      {line(h * 0.72, 8 + 20 * stress * sync, now * 6 + (1 - sync) * 2.4, PAL.skyLight)}
      <Txt x={w - 22} y={h * 0.3 - 26} t="MOM" size={20} color={PAL.orange} anchor="end" />
      <Txt x={w - 22} y={h * 0.72 - 26} t="BABY" size={20} color={PAL.skyLight} anchor="end" />
    </g>
  );
};
const MomView: React.FC<{ readonly now: number }> = ({ now }) => {
  const mw = walk(now, T.reunited - 0.1, T.reunited + 1.3, MOM_A, MOM_B);
  const seated = now >= T.reunited + 1.35;
  const speaking = now >= T.judges - 0.3 && now < T.reunited;
  const sync = smooth(ramp(now, T.tracked - 0.2, T.tracked + 1.4));
  const thread = smooth(ramp(now, T.traveled, T.traveled + 0.8));
  const momHead = { x: MOM_B + 4, y: seatHead(1.3) + 10 };
  return (
    <g>
      {/* left: the judging room; right: the reunion room */}
      <rect x={-80} y={-80} width={1900} height={860} fill="#e6eefb" stroke="none" />
      <rect x={1820} y={-80} width={1860} height={860} fill="#fdeedd" stroke="none" />
      <rect x={-80} y={780} width={3760} height={380} fill="#c9ced8" stroke="none" />
      <path d="M -80 780 L 3680 780" {...O} />
      <rect x={1798} y={-80} width={44} height={862} fill="#e9dcc4" {...O} />
      {/* two judges behind a panel table with clipboards */}
      <DrMan x={380} y={FEET} scale={1.2} facing={1} expression="neutral" leftArm={14} rightArm={14} />
      <DrGrey x={640} y={FEET} scale={1.2} facing={1} expression={speaking ? "neutral" : "neutral"} leftArm={14} rightArm={14} />
      <Table x={510} top={FEET - 290} w={620} cloth="#5b6f8c" />
      <g {...O}>
        <rect x={330} y={FEET - 320} width={70} height={36} rx={4} fill={PAL.paper} transform={`rotate(-8 365 ${FEET - 302})`} />
        <rect x={600} y={FEET - 320} width={70} height={36} rx={4} fill={PAL.paper} transform={`rotate(6 635 ${FEET - 302})`} />
      </g>
      <Chip x={510} y={270} t="JUDGES" p={popAt(now, T.judges + 0.3)} size={28} />
      {/* the mother: speaks to the judges, then walks to the reunion room and sits with her baby */}
      {!seated ? (
        <Guest n={2} x={mw.x} y={FEET} scale={1.3} facing={mw.walkPhase !== undefined ? 1 : -1} walkPhase={mw.walkPhase} expression={speaking ? "worried" : "neutral"} leftArm={speaking ? 60 : 14} rightArm={14} sweat={speaking ? 0.6 : 0} />
      ) : (
        <g>
          <Chair x={MOM_B} facing={1} c="#8a6a4a" />
          <Guest n={2} x={MOM_B} y={FEET} scale={1.3} sitting facing={1} expression={now >= T.reacted ? "worried" : "neutral"} leftArm={14} rightArm={40} />
        </g>
      )}
      <Chip x={MOM_A} y={330} t="STRESSFUL TASK" p={popAt(now, T.judges + 0.2) * (1 - smooth(ramp(now, T.calm - 0.1, T.calm + 0.2)))} size={26} color={PAL.bad} />
      <Chip x={MOM_A} y={330} t="(or a calm one)" p={popAt(now, T.calm) * (1 - smooth(ramp(now, T.reunited - 0.3, T.reunited)))} size={26} color={PAL.blue} />
      <BabySeat x={BABY.x} y={BABY.y} mood={now >= T.reacted ? 0 : 1} />
      {seated && <path transform={`translate(${MOM_B + 10} ${FEET - 270}) scale(0.7)`} d="M 0 10 C -16 -2 -9 -16 0 -8 C 9 -16 16 -2 0 10 Z" fill={PAL.coral} {...O} />}
      {thread > 0.01 && (
        <path d={`M ${momHead.x + 40} ${momHead.y} Q ${(momHead.x + BABY.x) / 2} ${momHead.y - 120} ${lerp(momHead.x + 40, BABY.x - 10, thread)} ${lerp(momHead.y, BABY.y - 200, thread)}`} fill="none" stroke={PAL.lavender} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" />
      )}
      {/* the heart monitor */}
      <Desk x={MON_X} w={460} top={FEET - 300} />
      <Monitor x={MON_X} y={FEET - 300} w={380} h={230}>
        <Traces w={380} h={230} now={now} stress={now >= T.reacted - 0.5 ? 1 : 0.2} sync={sync} />
      </Monitor>
      <HostLive
        now={now}
        x={seated ? 2000 : 1530}
        y={FEET}
        scale={0.62}
        facing={seated ? 1 : -1}
        pose={(now >= T.judges && now < T.reunited) || now >= T.tracked ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.judges && now < T.reunited) || now >= T.tracked ? 100 : 30}
        pointer="up"
        mood={now >= T.reacted ? "surprised" : "happy"}
        opacity={Math.min(1, Math.abs(now - (T.reunited + 1.35)) / 0.2)}
      />
    </g>
  );
};
const MomScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.tracked - 0.1, B3 - 0.4, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B2}
          x={1220}
          y={120}
          color="#e6eefb"
          from={<CouchView now={B2} />}
          to={
            <SafeShot now={now} keys={W_KEYS} worldW={W_W}>
              <MomView now={now} />
            </SafeShot>
          }
        />
        <EraBadge text="2014 · SAN FRANCISCO" pop={win(now, T.y2014, T.reunited, 0.5, 0.4)} />
        {now >= T.waters - 0.05 && now < T.judges && (
          <g opacity={1 - smooth(ramp(now, T.judges - 0.4, T.judges))}>
            <NameTagPop now={now} at={T.waters} x={760} y={200} name="Sara Waters" sub="psychologist" />
            <NameTagPop now={now} at={T.west} x={1110} y={200} name="Tessa West" sub="psychologist" />
            <NameTagPop now={now} at={T.mendes} x={1500} y={200} name="Wendy Berry Mendes" sub="psychologist" />
          </g>
        )}
        <Chip x={960} y={140} t="69 MOTHERS" p={win(now, T.mothers, T.reunited, 0.3, 0.3)} size={32} fill={PAL.mustard} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={720} y={60} w={940} badge="WATERS, WEST & MENDES · 2014 · PSYCHOL. SCIENCE" title="Stress traveled to the baby" line="69 mothers & babies" accent={PAL.coral} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · the home kitchen: "I'm fine."
const K_ETHAN = 560;
const K_NORA = 1220;
const DOOR = { x: 1310, y: HOME.counterTop + 40, w: 120, h: 240 };
const KitchenView: React.FC<{ readonly now: number }> = ({ now }) => {
  const slam = ramp(now, T.cupboard + 0.2, T.cupboard + 0.5);
  const doorOpen = now < T.cupboard + 0.2 ? 0.8 : 0.8 * (1 - slam);
  const lines = win(now, T.cupboard + 0.45, T.cupboard + 1.0, 0.05, 0.3);
  const puff = win(now, T.breathes + 0.3, T.breathes + 1.5, 0.2, 0.4);
  const cloud = popAt(now, T.fine + 0.3);
  const inset = win(now, T.strong, T.stuck - 0.2, 0.4, 0.3);
  const toastUp = smooth(ramp(now, T.toast - 0.3, T.toast + 0.1));
  const clash = smooth(ramp(now, T.wordsFine, T.notFine + 0.6));
  const nh = { x: K_NORA, y: headY(1.45) };
  const eh = { x: K_ETHAN, y: headY(1.5) };
  return (
    <HomeKitchen>
      {/* a lower cupboard door that Nora shuts a bit hard */}
      <g {...O}>
        <rect x={DOOR.x} y={DOOR.y} width={DOOR.w} height={DOOR.h} rx={6} fill="#d58f5f" />
        <g transform={`translate(${DOOR.x} ${DOOR.y}) skewY(${-18 * doorOpen}) scale(${1 - 0.55 * doorOpen} 1)`}>
          <rect x={0} y={0} width={DOOR.w} height={DOOR.h} rx={6} fill="#f2c39c" />
          <circle cx={DOOR.w - 18} cy={DOOR.h / 2} r={7} fill={PAL.woodDark} />
        </g>
      </g>
      {lines > 0.01 && (
        <g opacity={lines} stroke={INK} strokeWidth={4} strokeLinecap="round">
          <path d={`M ${DOOR.x + DOOR.w + 20} ${DOOR.y + 40} l 34 -14 M ${DOOR.x + DOOR.w + 24} ${DOOR.y + 110} l 40 0 M ${DOOR.x + DOOR.w + 20} ${DOOR.y + 180} l 34 14`} />
        </g>
      )}
      <Nora x={K_NORA} y={FEET} scale={1.45} facing={1} expression={now >= T.cupboard ? "angry" : "neutral"} leftArm={14} rightArm={now < T.cupboard + 0.6 ? 45 : 14} />
      {puff > 0.01 && (
        <g opacity={puff}>
          {[0, 1].map((i) => (
            <path key={i} d={`M ${nh.x + 50} ${nh.y + 20 + i * 10} q 30 ${-6 - i * 4} 60 0`} fill="none" stroke="#9aa3ad" strokeWidth={4} strokeLinecap="round" />
          ))}
        </g>
      )}
      <Ethan x={K_ETHAN} y={FEET} scale={1.5} facing={1} expression={now >= T.stuck ? "worried" : now >= T.hey ? "neutral" : "happy"} leftArm={14} rightArm={14} />
      {/* the grey cloud over Nora */}
      <ThoughtCloud x={nh.x + 30} y={nh.y - 170} from={{ x: nh.x + 10, y: nh.y - 60 }} p={cloud * (1 - smooth(ramp(now, T.strong - 0.3, T.strong)))}>
        <ellipse cx={nh.x + 30} cy={nh.y - 170} rx={70} ry={34} fill="#9aa3ad" stroke="none" />
      </ThoughtCloud>
      {/* Mark at his own counter: toast pops, he shrugs */}
      {inset > 0.01 && (
        <g opacity={inset} transform={`translate(1400 120)`}>
          <rect x={0} y={0} width={440} height={300} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
          <rect x={14} y={14} width={412} height={272} rx={10} fill="#e3efe0" stroke="none" />
          <g transform="translate(14 14) scale(0.4)">
            <rect x={460} y={420} width={540} height={260} fill="#9fc8b0" {...O} />
            <rect x={450} y={402} width={560} height={22} rx={6} fill="#e9e3d6" {...O} />
            <g {...O}>
              <rect x={700} y={310} width={140} height={92} rx={18} fill="#c0c6cf" />
              <rect x={725} y={302 - 50 * toastUp} width={40} height={50} rx={6} fill="#e9b47a" />
              <rect x={775} y={302 - 50 * toastUp} width={40} height={50} rx={6} fill="#e9b47a" />
            </g>
            <Mark x={300} y={680} scale={1.5} facing={1} expression="happy" leftArm={now >= T.shrugs ? 70 : 14} rightArm={now >= T.shrugs ? 70 : 14} />
          </g>
          <Txt x={300} y={52} t="a strong filter" size={26} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      {/* two messages collide over Ethan */}
      {clash > 0.01 && (
        <g>
          <path d={`M ${eh.x - 360} ${eh.y - 190} L ${lerp(eh.x - 360, eh.x - 26, clash)} ${eh.y - 190}`} stroke={PAL.blue} strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${eh.x + 360} ${eh.y - 190} L ${lerp(eh.x + 360, eh.x + 26, smooth(ramp(now, T.notFine, T.notFine + 0.6)))} ${eh.y - 190}`} stroke={PAL.orange} strokeWidth={14} strokeLinecap="round" />
          <Chip x={eh.x - 250} y={eh.y - 255} t="EARS: “FINE”" p={popAt(now, T.wordsFine)} size={26} color={PAL.blue} />
          <Chip x={eh.x + 250} y={eh.y - 255} t="FACE + BODY: NOT FINE" p={popAt(now, T.notFine)} size={24} color={PAL.orange} />
          {now >= T.notFine + 0.6 && (
            <path
              transform={`translate(${eh.x} ${eh.y - 190}) scale(${1 + 0.15 * Math.sin(now * 20)})`}
              d="M 0 -34 L 9 -10 L 34 -12 L 14 4 L 24 30 L 0 14 L -24 30 L -14 4 L -34 -12 L -9 -10 Z"
              fill={PAL.mustard}
              {...O}
            />
          )}
        </g>
      )}
      <HostLive
        now={now}
        x={200}
        y={FEET}
        scale={0.6}
        facing={1}
        pose={(now >= T.cupboard && now < T.hey) || now >= T.stuck ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.cupboard && now < T.hey) || now >= T.stuck ? 100 : 30}
        pointer="up"
        mood={now >= T.fine && now < T.strong ? "worried" : "happy"}
      />
    </HomeKitchen>
  );
};
const KitchenScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B3}
          x={960}
          y={140}
          color="#fde8c8"
          from={
            <SafeShot now={B3} keys={W_KEYS} worldW={W_W}>
              <MomView now={B3} />
            </SafeShot>
          }
          to={<KitchenView now={now} />}
        />
        <Speech x={560} y={190} lines={["Hey, is everything okay?"]} tx={K_ETHAN + 20} ty={headY(1.5) - 70} p={popAt(now, T.hey) * (1 - smooth(ramp(now, T.strong - 0.4, T.strong - 0.1)))} size={30} />
        <Speech x={1000} y={330} lines={["I'm fine."]} tx={K_NORA - 20} ty={headY(1.45) - 70} p={popAt(now, T.fine) * (1 - smooth(ramp(now, T.stuck - 0.5, T.stuck - 0.2)))} size={34} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · Skit 2: the Mirror Siphon 3000
const SK = { ethan: 560, brain: 960, sarah: 1640 };
const TANK = { x: 1310, y: FEET };
const wrap = (text: string) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= 24) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
const Stool: React.FC<{ readonly x: number }> = ({ x }) => (
  <g {...O}>
    <rect x={x - 22} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x + 8} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x - 70} y={FEET - 196} width={140} height={20} rx={8} fill="#5c6672" />
  </g>
);
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sh = seatHead(1.15);
  const nozzle = { x: SK.sarah - 140, y: sh + 40 };
  const belly = { x: SK.ethan + 40, y: FEET - 230 };
  const hoseIn = `M ${TANK.x + 70} ${TANK.y - 150} Q ${(TANK.x + nozzle.x) / 2 + 40} ${TANK.y - 60} ${nozzle.x} ${nozzle.y}`;
  const hoseOut = `M ${TANK.x - 70} ${TANK.y - 110} Q ${(TANK.x + belly.x) / 2} ${TANK.y + 10} ${belly.x} ${belly.y}`;
  const pumping = now >= SKIT_LINES[1]?.start;
  return (
    <SkitSet>
      <Stool x={SK.sarah} />
      <Sarah x={SK.sarah} y={FEET} scale={1.15} sitting facing={-1} expression="worried" leftArm={30} rightArm={14} hold={<SmallPhone />} />
      <Ethan x={SK.ethan} y={FEET} scale={1.5} facing={1} expression={now >= SKIT_LINES[2]?.start ? "angry" : "worried"} sweat={0.8} leftArm={14} rightArm={14} />
      {/* the siphon: a tank on wheels with a hose to Sarah and a hose into Ethan's stomach */}
      <path d={hoseIn} fill="none" stroke={INK} strokeWidth={16} />
      <path d={hoseIn} fill="none" stroke="#5c6672" strokeWidth={11} />
      <path d={hoseOut} fill="none" stroke={INK} strokeWidth={16} />
      <path d={hoseOut} fill="none" stroke="#5c6672" strokeWidth={11} />
      <g {...O}>
        <rect x={TANK.x - 90} y={TANK.y - 220} width={180} height={190} rx={30} fill="#f2d14b" />
        <circle cx={TANK.x - 50} cy={TANK.y - 16} r={16} fill="#5c6672" />
        <circle cx={TANK.x + 50} cy={TANK.y - 16} r={16} fill="#5c6672" />
        <path d={`M ${nozzle.x} ${nozzle.y} l -30 -22 l 0 44 Z`} fill="#5c6672" />
      </g>
      <Txt x={TANK.x} y={TANK.y - 150} t="MIRROR" size={24} color={PAL.navy} />
      <Txt x={TANK.x} y={TANK.y - 120} t="SIPHON" size={24} color={PAL.navy} />
      <Txt x={TANK.x} y={TANK.y - 88} t="3000" size={28} color={PAL.bad} />
      {/* grey mood clouds travelling along the hoses */}
      {pumping &&
        Array.from({ length: 6 }, (_, k) => {
          const u = frac(now * 0.45 + k / 6);
          const x = u < 0.5 ? lerp(nozzle.x, TANK.x + 70, u * 2) : lerp(TANK.x - 70, belly.x, (u - 0.5) * 2);
          const y = u < 0.5 ? lerp(nozzle.y, TANK.y - 150, u * 2) - Math.sin(u * 2 * Math.PI) * 40 : lerp(TANK.y - 110, belly.y, (u - 0.5) * 2) + Math.sin((u - 0.5) * 2 * Math.PI) * 40;
          return (
            <g key={k} transform={`translate(${x} ${y})`}>
              <circle cx={-10} cy={0} r={14} fill="#9aa3ad" stroke={INK} strokeWidth={1.6} />
              <circle cx={8} cy={-6} r={16} fill="#9aa3ad" stroke={INK} strokeWidth={1.6} />
              <circle cx={2} cy={4} r={12} fill="#9aa3ad" stroke="none" />
            </g>
          );
        })}
      <Brain x={SK.brain} y={FEET} scale={0.95} mood={now >= SKIT_LINES[3]?.start ? "happy" : "neutral"} leftArm={30} rightArm={110} />
      <BrainGear x={SK.brain} y={FEET} scale={0.95} kit="hazmat" />
      <HostLive now={now} x={180} y={FEET} scale={0.6} facing={1} pose="hips" mood={now >= SKIT_LINES[3]?.start ? "wink" : "surprised"} mute />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={K_ETHAN} y={headY(1.5) - 190} color="#c9ccd3" from={<KitchenView now={B4} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          const p = popAt(now, l.start) * (now > next ? 0 : 1);
          return (
            <Speech
              key={i}
              x={isE ? 560 : 1100}
              y={isE ? 200 : 230}
              lines={wrap(l.text)}
              tx={isE ? SK.ethan + 30 : SK.brain - 20}
              ty={isE ? headY(1.5) - 70 : FEET - 300}
              p={p}
              size={34}
            />
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · the fork: understanding vs drowning
const FORK_BG = "#dff1fb";
const ROAD = "#efe2c4";
const ForkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const merge = smooth(ramp(now, T.blurry - 0.2, T.blurry + 1.0));
  const blur = 6 * merge;
  const ex = lerp(1150, 1225, merge);
  const gx = lerp(1420, 1300, merge);
  return (
    <g>
      <defs>
        <filter id="aw-fork-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation={blur} />
        </filter>
      </defs>
      <rect x={-20} y={-20} width={1960} height={1120} fill={FORK_BG} stroke="none" />
      <rect x={-20} y={560} width={1960} height={540} fill="#a8d5a0" stroke="none" />
      <path d="M -20 560 L 1940 560" {...O} />
      {/* the road and its two branches */}
      <path d="M -20 820 L 700 820 Q 880 820 960 700 L 1940 470 L 1940 560 L 1000 760 Q 940 860 1000 900 L 1940 1000 L 1940 1100 L 960 990 Q 860 920 700 900 L -20 900 Z" fill={ROAD} {...O} />
      <path d="M 960 700 L 1940 470" stroke="#e9b949" strokeWidth={10} opacity={0.8 * smooth(ramp(now, T.understanding, T.understanding + 0.5))} />
      {/* signs */}
      {[
        { x: 1500, y: 300, t1: "I SEE YOUR PAIN.", t2: "I STAY STEADY.", fill: "#fde68a", at: T.understanding },
        { x: 1620, y: 760, t1: "I'M DROWNING IN IT", t2: "WITH YOU.", fill: "#f6c1a0", at: T.drowning },
      ].map((s) => {
        const p = popAt(now, s.at);
        return p > 0.01 ? (
          <g key={s.t1} transform={`translate(${s.x} ${s.y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
            <rect x={-8} y={40} width={16} height={130} fill={PAL.woodDark} {...O} />
            <rect x={-200} y={-50} width={400} height={100} rx={12} fill={s.fill} {...O} strokeWidth={2.6} />
            <Txt x={0} y={-8} t={s.t1} size={28} color={PAL.navy} />
            <Txt x={0} y={30} t={s.t2} size={28} color={PAL.navy} />
          </g>
        ) : null;
      })}
      <Chip x={1620} y={950} t="EMPATHIC DISTRESS" p={popAt(now, T.distress)} size={30} fill={PAL.orange} color={PAL.paper} />
      {/* Ethan and a sad guest on the lower path: they blur into one */}
      <g filter={blur > 0.2 ? "url(#aw-fork-blur)" : undefined}>
        <Guest n={4} x={gx} y={960} scale={1.0} facing={-1} expression="sad" leftArm={14} rightArm={14} />
        <Ethan x={ex} y={950} scale={1.05} facing={1} expression={now >= T.drowning ? "worried" : "neutral"} sweat={now >= T.living ? 0.8 : 0} leftArm={14} rightArm={14} />
      </g>
      <HostLive
        now={now}
        x={380}
        y={860}
        scale={0.62}
        facing={1}
        pose={now >= T.understanding ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.understanding ? 100 : 30}
        pointer="up"
        mood={now >= T.living ? "worried" : "happy"}
      />
    </g>
  );
};
const ForkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={TANK.x} y={TANK.y - 150} color={FORK_BG} from={<SkitView now={B5} />} to={<ForkView now={now} />} />
        <EraBadge text="MAX PLANCK · LEIPZIG" pop={win(now, T.singer, T.drowning, 0.5, 0.4)} />
        <PersonIntro
          now={now}
          at={T.singer}
          dur={3.0}
          src="aware/people/singer-2011.jpg"
          name="Tania Singer"
          sub="neuroscientist"
          credit="Photo: OfficeSocialNeuroscienceLab, 2011 · CC BY-SA 4.0"
        />
        <HandCaption now={now} text="empathic distress" start={T.distress} end={T.distressEnd} hide={T.line} x={700} y={300} size={62} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the floor plan: all eight at once
const PLAN = { x: 600, y: 170, w: 1180, h: 720 };
const CTR = { x: PLAN.x + PLAN.w / 2, y: PLAN.y + PLAN.h / 2 + 20 };
const EIGHT = [
  { x: 760, y: 300, hair: "#c9a46a", mood: "WORK WORRY", c: PAL.orange },
  { x: 1010, y: 250, hair: "#2b1d18", mood: "BORED", c: "#9aa3ad" },
  { x: 1450, y: 270, hair: "#8a3b22", mood: "UNSURE", c: PAL.lavender },
  { x: 1660, y: 430, hair: "#5a4030", mood: "ANNOYED", c: PAL.bad },
  { x: 1640, y: 720, hair: "#1f1a17", mood: "TIRED", c: PAL.sky },
  { x: 1320, y: 800, hair: "#b3b3b3", mood: "EXCITED", c: PAL.mustard },
  { x: 900, y: 790, hair: "#3b2a20", mood: "NERVOUS", c: PAL.coral },
  { x: 700, y: 600, hair: "#6b3e22", mood: "SAD", c: PAL.blue },
] as const;
const TopHead: React.FC<{ readonly x: number; readonly y: number; readonly hair: string; readonly r?: number; readonly fill?: string }> = ({ x, y, hair, r = 34, fill = "#fffaf0" }) => (
  <g {...O}>
    <ellipse cx={x} cy={y + 14} rx={r * 1.5} ry={r * 0.8} fill="#cfd9ec" />
    <circle cx={x} cy={y} r={r} fill={fill} />
    <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y} Q ${x} ${y - r * 0.3} ${x - r} ${y} Z`} fill={hair} />
  </g>
);
const PlanView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sweeps = smooth(ramp(now, T.allEight - 0.3, T.allEight + 0.8));
  const threads = smooth(ramp(now, T.copyEight - 0.2, T.copyEight + 1.4));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#f3eee4" stroke="none" />
      <rect x={-20} y={FEET} width={1960} height={200} fill="#e2d8c4" stroke="none" />
      {/* room from above: walls, couch, snack table, window */}
      <g {...O}>
        <rect x={PLAN.x} y={PLAN.y} width={PLAN.w} height={PLAN.h} rx={10} fill="#c99a6c" strokeWidth={8} />
        <rect x={PLAN.x + 30} y={PLAN.y + PLAN.h - 150} width={360} height={110} rx={20} fill="#5b7fb8" />
        <rect x={PLAN.x + PLAN.w - 330} y={PLAN.y + 40} width={280} height={110} rx={8} fill={PAL.sand} />
        <rect x={PLAN.x + 400} y={PLAN.y - 10} width={300} height={20} fill={PAL.skyLight} />
      </g>
      {EIGHT.map((g, i) => (
        <g key={i}>
          {sweeps > 0.01 && (
            <path d={`M ${CTR.x} ${CTR.y} L ${lerp(CTR.x, g.x, sweeps)} ${lerp(CTR.y, g.y, sweeps)}`} stroke={PAL.teal} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" opacity={1 - 0.6 * threads} />
          )}
          {threads > 0.01 && (
            <path
              d={`M ${g.x} ${g.y} Q ${(g.x + CTR.x) / 2 + (i % 2 ? 60 : -60)} ${(g.y + CTR.y) / 2} ${lerp(g.x, CTR.x, Math.min(1, threads * 1.2 - i * 0.02))} ${lerp(g.y, CTR.y, Math.min(1, threads * 1.2 - i * 0.02))}`}
              fill="none"
              stroke={g.c}
              strokeWidth={7}
              strokeLinecap="round"
            />
          )}
          <TopHead x={g.x} y={g.y} hair={g.hair} />
          <Chip x={g.x} y={g.y + (g.y < CTR.y ? -66 : 72)} t={g.mood} p={popAt(now, T.copyEight + 0.3 + i * 0.12)} size={20} color={PAL.navy} />
        </g>
      ))}
      <circle cx={CTR.x} cy={CTR.y} r={70} fill="#ffcf6b" opacity={0.35 + 0.3 * threads} stroke="none" />
      <TopHead x={CTR.x} y={CTR.y} hair="#8a4b2a" r={40} fill="#fffaf0" />
      <Chip x={CTR.x} y={CTR.y + 92} t="ETHAN" p={1} size={22} fill={PAL.plum} color={PAL.paper} />
      <Chip x={PLAN.x + PLAN.w / 2} y={PLAN.y - 50} t="ALL EIGHT AT ONCE" p={popAt(now, T.allEight)} size={30} fill={PAL.mustard} />
      <HostLive
        now={now}
        x={300}
        y={FEET}
        scale={0.66}
        facing={1}
        pose={now >= T.gateOpen ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.gateOpen ? 100 : 30}
        pointer="up"
        mood={now >= T.copyEight ? "surprised" : "happy"}
      />
    </g>
  );
};
const PlanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={1300} y={900} color="#f3eee4" from={<ForkView now={B6} />} to={<PlanView now={now} />} />
        <Chip x={1660} y={990} t="OPEN GATE + MIRROR" p={popAt(now, T.chapters + 0.3)} size={28} fill={PAL.lavender} color={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · the room's thermostat
const TH = { ethan: 1215, sarah: 1490, couple: [2100, 2330] as const };
const H_KEYS: CamKey[] = [
  [B7, 1.0, 1650, 540],
  [B8 + 2, 1.0, 1650, 540],
];
const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number; readonly p: number }> = ({ x, y, cells, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <rect x={-80} y={-30} width={160} height={60} rx={10} fill={PAL.paper} strokeWidth={3} />
      <rect x={80} y={-12} width={12} height={24} rx={3} fill={INK} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-70 + i * 37} y={-20} width={30} height={40} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
      ))}
    </g>
  ) : null;
const Thermostat: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <rect x={-56} y={-56} width={112} height={112} rx={18} fill={PAL.paper} strokeWidth={3} />
      <circle cx={0} cy={0} r={38} fill="#e3e8ef" />
      <path d="M -28 18 A 34 34 0 1 1 28 18" fill="none" stroke={PAL.orange} strokeWidth={6} />
      <path d="M 0 0 L 18 -20" strokeWidth={4} />
      <circle cx={0} cy={0} r={6} fill={INK} />
    </g>
  ) : null;
const ThermoView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const cells = now < T.jokeBreak + 0.6 ? 4 : now < T.subject + 0.4 ? 3 : now < T.sting + 0.8 ? 2 : 1;
  const coupleUpset = now >= T.sting - 0.3 && now < T.sting + 1.6;
  const signP = popAt(now, T.everyone + 0.3);
  const eh = seatHead(1.4);
  return (
    <Party steam={0.6 + 0.3 * Math.sin(f / 9)} flicker>
      <Sarah x={TH.sarah} y={FEET} scale={1.3} sitting facing={-1} expression={now >= T.jokeBreak + 0.6 ? "happy" : "neutral"} leftArm={30} rightArm={14} hold={<SmallPhone />} />
      <Ethan x={TH.ethan} y={FEET} scale={1.4} sitting facing={1} expression={now >= T.working ? "worried" : now >= T.thermostat ? "grin" : "neutral"} leftArm={14} rightArm={14} />
      <Guest n={4} x={TH.couple[0]} y={FEET} scale={1.3} facing={1} expression={coupleUpset ? "angry" : "happy"} leftArm={14} rightArm={14} />
      <Guest n={1} x={TH.couple[1]} y={FEET} scale={1.3} facing={-1} expression={coupleUpset ? "angry" : "happy"} crossedArms={coupleUpset} leftArm={14} rightArm={14} />
      <Kevin x={2620} y={FEET} scale={1.3} facing={-1} expression="happy" leftArm={14} rightArm={14} />
      <Thermostat x={TH.ethan - 190} y={eh - 40} p={popAt(now, T.thermostat)} />
      <Battery x={TH.ethan} y={eh - 160} cells={cells} p={popAt(now, T.fastest)} />
      {/* the three moves */}
      <Speech x={TH.ethan + 110} y={eh - 300} lines={["So get this…"]} tx={TH.ethan + 40} ty={eh - 80} p={popAt(now, T.jokeBreak) * (1 - smooth(ramp(now, T.subject - 0.2, T.subject + 0.1)))} size={30} />
      {now >= T.subject && now < T.sting && (
        <g transform={`translate(${TH.sarah - 50} ${eh - 260}) scale(${Math.min(1.08, popAt(now, T.subject))})`}>
          <rect x={-120} y={-50} width={240} height={100} rx={14} fill={PAL.paper} {...O} />
          <Txt x={-50} y={-6} t="WORK" size={26} color="#7d8796" />
          <path d="M -94 -14 L -6 -14" stroke={PAL.bad} strokeWidth={4} />
          <path d="M -30 14 Q 10 30 40 0" fill="none" stroke={PAL.blue} strokeWidth={5} strokeLinecap="round" />
          <path d="M 40 0 l -14 2 l 8 -12 Z" fill={PAL.blue} stroke="none" />
          <Txt x={70} y={34} t="MOVIES!" size={24} color={PAL.blue} />
        </g>
      )}
      {now >= T.sting && now < T.everyone && (
        <g opacity={smooth(ramp(now, T.sting, T.sting + 0.4))}>
          <path d={`M ${TH.ethan + 60} ${eh - 40} Q 1700 ${eh - 260} ${(TH.couple[0] + TH.couple[1]) / 2} ${headY(1.3) - 60}`} fill="none" stroke={PAL.teal} strokeWidth={5} strokeDasharray="4 12" strokeLinecap="round" />
          <g transform={`translate(${(TH.couple[0] + TH.couple[1]) / 2} ${headY(1.3) - 100}) scale(${Math.min(1.1, popAt(now, T.sting + 0.8))})`} {...O}>
            <rect x={-46} y={-16} width={92} height={32} rx={14} fill="#f6d5b8" transform="rotate(-20)" />
            <rect x={-12} y={-12} width={24} height={24} rx={4} fill="#e9b47a" transform="rotate(-20)" />
          </g>
        </g>
      )}
      {/* the easygoing sign in front of the low battery */}
      {signP > 0.01 && (
        <g transform={`translate(${TH.ethan + 60} ${eh - 130}) scale(${Math.min(1.08, signP)}) rotate(-4)`}>
          <rect x={-160} y={-36} width={320} height={72} rx={12} fill="#fde68a" {...O} strokeWidth={2.6} />
          <Txt x={0} y={12} t="EASYGOING ETHAN" size={30} color={PAL.navy} />
        </g>
      )}
      <HostLive
        now={now}
        x={880}
        y={FEET}
        scale={0.58}
        facing={1}
        pose={now >= T.thermostat && now < T.everyone ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.thermostat && now < T.everyone ? 100 : 30}
        pointer="up"
        mood={now >= T.working ? "worried" : "happy"}
      />
    </Party>
  );
};
const ThermoScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B7}
          x={CTR.x}
          y={CTR.y}
          color="#ffe3c2"
          from={<PlanView now={B7} />}
          to={
            <SafeShot now={now} keys={H_KEYS} worldW={PARTY_W}>
              <ThermoView now={now} />
            </SafeShot>
          }
        />
        <HandCaption now={now} text="the room's thermostat" start={T.thermostat} end={T.thermostat + 1.2} hide={T.jokeBreak} x={960} y={140} size={58} light={false} />
        <HandCaption now={now} text="nobody sees him working" start={T.working} end={T.working + 1.3} x={960} y={140} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · Silani 2013: keeping mine and yours apart
const SIL_BG = "#eef5ea";
const BR = { x: 720, y: 480, s: 1.15 };
const SMG = { x: BR.x + 100 * BR.s, y: BR.y - 50 * BR.s };
const TPJ = { x: BR.x + 160 * BR.s, y: BR.y + 10 * BR.s };
/** `merge` 0–1 jams the switch and pulls the two tracks into one (Part 5); 0 = Part 4 as rendered. */
export const SilaniView: React.FC<{ readonly now: number; readonly merge?: number }> = ({ now, merge = 0 }) => {
  const spot = smooth(ramp(now, T.apart, T.apart + 0.6));
  const smg = smooth(ramp(now, T.smg, T.smg + 0.5));
  const tpj = smooth(ramp(now, T.tpj, T.tpj + 0.5));
  const tracks = smooth(ramp(now, T.smg + 1.2, T.smg + 2.0));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={SIL_BG} stroke="none" />
      <BrainSide x={BR.x} y={BR.y} s={BR.s} now={now} />
      {/* behind and above the ear */}
      {spot > 0.01 && (
        <g opacity={spot}>
          <circle cx={SMG.x} cy={SMG.y} r={48} fill="#ffcf6b" opacity={0.45 + 0.25 * Math.sin(now * 5)} stroke="none" />
          <circle cx={SMG.x} cy={SMG.y} r={24} fill={PAL.teal} stroke={INK} strokeWidth={2.4} />
        </g>
      )}
      {tpj > 0.01 && <circle cx={TPJ.x} cy={TPJ.y} r={18} fill={PAL.lavender} stroke={INK} strokeWidth={2.2} opacity={tpj} />}
      <Chip x={640} y={SMG.y - 270} t="RIGHT SUPRAMARGINAL GYRUS" p={smg} size={26} fill={PAL.teal} color={PAL.paper} />
      <path d={`M ${700} ${SMG.y - 245} L ${SMG.x - 10} ${SMG.y - 30}`} stroke={INK} strokeWidth={3} opacity={smg} />
      <Chip x={TPJ.x + 120} y={TPJ.y + 240} t="TEMPOROPARIETAL JUNCTION" p={tpj} size={22} color={PAL.navy} />
      <path d={`M ${TPJ.x + 80} ${TPJ.y + 215} L ${TPJ.x + 6} ${TPJ.y + 18}`} stroke={INK} strokeWidth={2.4} opacity={tpj} />
      {/* the railway switch: two tracks kept apart */}
      {tracks > 0.01 && (
        <g opacity={tracks}>
          <path d={`M 1300 820 L 1500 820 Q 1580 820 1640 ${760 + 60 * merge} L 1860 ${760 + 60 * merge}`} fill="none" stroke="#5c6672" strokeWidth={12} />
          <path d={`M 1500 820 Q 1580 820 1640 ${880 - 60 * merge} L 1860 ${880 - 60 * merge}`} fill="none" stroke="#5c6672" strokeWidth={12} />
          <Chip x={1760} y={712} t="MY FEELINGS" p={tracks} size={22} fill={PAL.skyLight} color={PAL.navy} />
          <Chip x={1760} y={940} t="YOUR FEELINGS" p={tracks} size={22} fill="#fde3c8" color={PAL.navy} />
          <rect x={1480} y={800} width={40} height={40} rx={6} fill={PAL.mustard} {...O} />
        </g>
      )}
      <HostLive
        now={now}
        x={180}
        y={FEET}
        scale={0.66}
        facing={1}
        pose={now >= T.apart ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.apart ? 100 : 30}
        pointer="up"
        mood="happy"
      />
    </g>
  );
};
const SilaniScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = popAt(now, T.y2013 + 0.2);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B8}
          x={TH.ethan}
          y={200}
          color={SIL_BG}
          from={
            <SafeShot now={B8} keys={H_KEYS} worldW={PARTY_W}>
              <ThermoView now={B8} />
            </SafeShot>
          }
          to={<SilaniView now={now} />}
        />
        {card > 0.01 && (
          <g opacity={Math.min(1, card * 1.5)}>
            <LabCard x={1420} y={150} w={880} badge="SILANI, LAMM, RUFF & SINGER · 2013 · J. NEUROSCI." title="Keeping mine apart from yours" accent={PAL.teal} />
          </g>
        )}
        {now >= T.silani - 0.05 && <NameTagPop now={now} at={T.silani} x={1420} y={420} name="Giorgia Silani" sub="neuroscientist" />}
      </Svg>
    </AbsoluteFill>
  );
};

/** The study card + Silani's name tag as they stand at the end of Part 4 (Part 5 opens on them). */
export const SilaniOverlay: React.FC = () => (
  <g>
    <LabCard x={1420} y={150} w={880} badge="SILANI, LAMM, RUFF & SINGER · 2013 · J. NEUROSCI." title="Keeping mine apart from yours" accent={PAL.teal} />
    <NameTag x={1420} y={420} name="Giorgia Silani" sub="neuroscientist" />
  </g>
);

export const CH4_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: DeskScene },
  { from: B1, to: B2, C: CouchScene },
  { from: B2, to: B3, C: MomScene },
  { from: B3, to: B4, C: KitchenScene },
  { from: B4, to: B5, C: SkitScene },
  { from: B5, to: B6, C: ForkScene },
  { from: B6, to: B7, C: PlanScene },
  { from: B7, to: B8, C: ThermoScene },
  { from: B8, to: PART4_END + 1.5, C: SilaniScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). No heavy cues in Part 4.
export const CH4_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh-soft" },
  { at: T.copies + 0.3, name: "pop-small" },
  { at: T.copies + 0.9, name: "pop-small" },
  { at: T.samePlace, name: "ding" },
  { at: T.catch + 0.2, name: "swipe" },
  { at: T.noLabel + 0.2, name: "whoosh-soft" },
  { at: T.whose - 0.3, name: "pop" },
  { at: T.anxious + 0.3, name: "click" },
  { at: B1 + 0.02, name: "whoosh" },
  { at: T.crossed, name: "sparkle-twinkle" },
  { at: T.yours, name: "pop" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  { at: T.y2014, name: "pop" },
  { at: T.waters, name: "pop-small" },
  { at: T.west, name: "pop-small" },
  { at: T.mendes, name: "pop-small" },
  { at: T.mothers, name: "pop" },
  { at: T.judges + 0.2, name: "click" },
  { at: T.calm, name: "click" },
  { at: T.reunited, name: "swipe" },
  { at: T.tracked, name: "ding" },
  { at: T.tracked + 0.2, name: "swipe" },
  { at: T.traveled, name: "sparkle-twinkle" },
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.cupboard + 0.45, name: "click" },
  { at: T.hey, name: "pop" },
  { at: T.fine, name: "pop" },
  { at: T.fine + 0.3, name: "pop-small" },
  { at: T.strong, name: "swipe" },
  { at: T.toast, name: "pop-small" },
  { at: T.wordsFine, name: "swipe" },
  { at: T.notFine, name: "swipe" },
  { at: T.notFine + 0.6, name: "ding" },
  { at: B4 + 0.02, name: "whoosh-soft" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B5 + 0.02, name: "whoosh" },
  { at: T.singer, name: "camera-shutter" },
  { at: T.understanding, name: "pop" },
  { at: T.drowning, name: "pop" },
  { at: T.distress, name: "marker" },
  { at: T.blurry, name: "whoosh-soft" },
  { at: B6 + 0.02, name: "whoosh-soft" },
  { at: T.chapters + 0.3, name: "pop" },
  { at: T.allEight, name: "ding" },
  { at: T.copyEight + 0.3, name: "pop-small" },
  { at: T.copyEight + 0.9, name: "pop-small" },
  { at: B7 + 0.02, name: "whoosh" },
  { at: T.thermostat, name: "click" },
  { at: T.thermostat + 0.1, name: "marker" },
  { at: T.fastest, name: "pop" },
  { at: T.jokeBreak, name: "pop" },
  { at: T.jokeBreak + 0.6, name: "click" },
  { at: T.subject, name: "swipe" },
  { at: T.sting + 0.8, name: "pop-small" },
  { at: T.everyone + 0.3, name: "pop" },
  { at: T.working, name: "marker" },
  { at: B8 + 0.02, name: "whoosh-soft" },
  { at: T.apart, name: "ding" },
  { at: T.y2013 + 0.2, name: "swipe" },
  { at: T.silani, name: "pop-small" },
  { at: T.smg, name: "pop" },
  { at: T.tpj, name: "pop-small" },
  { at: T.smg + 1.2, name: "click" },
];
