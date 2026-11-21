// Story 08 · Part 3: "Moments like that teach your brain a lesson" → "…turn into feelings you can notice."
// (PART2_END 355.55 → PART3_END 535.38). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 152–207).
//  A  LOOP: SCAN → SPOT IT → PROVEN RIGHT → KEEP SCANNING (a dot runs round); the RADAR dial at MAX gets a padlock.
//  B  SKIT 1 (voices only, speech bubbles): Ethan with a tiny napkin vs the Brain in a radar headset at the
//     OPERATION GUACAMOLE corkboard. Bazi watches from the side (narrator silent → mouth shut).
//  C  COUCH (wide Party set): Ethan walks from the loud kitchen group to the quiet couch next to Sarah; QUIET ✓, the INSIDE
//     needle drifts down, then a knot in his stomach and the needle creeps back up; THE MIRROR door lights.
//  D  PARMA 1992: Rizzolatti's real photo (CC BY-SA 2.0) → 2D lab: the monkey grabs a raisin → spike; a person grabs it,
//     the monkey only watches → the same spike → MIRROR NEURONS; humans: a brain with a "MIRROR SYSTEM (from scans)" glow.
//  E  COUCH, close: Sarah's pinched brow + short breaths; faint copies on Ethan's face, throat, chest; a dotted thread.
//  F  SCANNER 2014: Acevedo + Aron (name cards: no free photos), 18 people, partner/stranger faces; the study card
//     (insula · IFG · premotor area); strongest for the partner's happy face; the mirror works both ways.
//  G  INSULA: the temporal lobe folds back, the insula glows; lines down to heart, lungs, stomach.
// Facts (review.md): di Pellegrino … Rizzolatti 1992 (monkeys; the human mirror system inferred from scans); Acevedo, Aron et
// al. 2014, Brain and Behavior (18 people; insula, IFG, premotor; strongest for the partner's face, especially happy).
// Bazi is in every scene (user, 2026-10-24), placed where each shot has room — not only on the right.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART2_END, Part2End } from "../part2/ch2";
import { Chip, NameTagPop, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, DrWoman, Ethan, Guest, Kevin, Macaque, Mark, PAL, Sarah } from "../lib/cast";
import { HostLive } from "../lib/host";
import { DoorIcon, InsidePanel, RadarDial } from "../lib/panels";
import { FEET, LAB, Lab, PARTY_W, Party, SCAN, ScannerRoom, SkitSet } from "../lib/places";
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

export const PART3_START = PART2_END;
const A0 = PART3_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 1)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  moments: at("Moments like that teach", A0),
  radarCatches: at("the radar catches", A0),
  real: at("something real", A0),
  nobodySaw: at("nobody else saw", A0),
  alert: at("being on alert", A0),
  dial: at("So the dial stays at maximum", A0),
  notBecause: at("Not because the room is dangerous", A0),
  once: at("Because once, it was right", A0),
  onceEnd: endOf("Because once, it was right", A0),
  escape: at("So Ethan tries the classic escape", A0),
  leaves: at("He leaves the loud group", A0),
  sits: at("sits down on a quiet couch", A0),
  nextTo: at("Next to him sits Sarah", A0),
  scrolling: at("She's just scrolling", A0),
  quiet: at("A quiet person", A0),
  brk: at("It should feel like a break", A0),
  fewMin: at("But a few minutes later", A0),
  knot: at("a heavy knot", A0),
  whyDoes: at("Why does sitting next to someone", A0),
  understand: at("To understand that", A0),
  parma: at("a lab in Parma", A0),
  rizz: at("Giacomo Rizzolatti's team", A0),
  reaching: at("like reaching for food", A0),
  noticed: at("And they noticed", A0),
  grabbed: at("grabbed food itself", A0),
  watched: at("just watched a person grab it", A0),
  called: at("They called them mirror neurons", A0),
  actOut: at("Cells that seemed to act out", A0),
  humans: at("In humans, scientists", A0),
  scans: at("pieced together from brain scans", A0),
  simulates: at("quietly simulates them", A0),
  soWhen: at("So when your radar spots", A0),
  pinch: at("a tiny pinch", A0),
  breath: at("a catch in their breath", A0),
  copy: at("It plays a small copy", A0),
  face: at("Your face, your throat", A0),
  throat: at("your throat", A0),
  chest: at("your chest", at("Your face, your throat", A0)),
  y2014: at("In 2014, Bianca Acevedo", A0),
  acevedo: at("Bianca Acevedo", A0),
  aron: at("Elaine Aron", A0),
  scanner: at("inside a brain scanner", A0),
  eighteen: at("They scanned eighteen people", A0),
  partner: at("photos of their own partner", A0),
  strangers: at("and of strangers", A0),
  smiling: at("smiling, sad, or neutral", A0),
  scored: at("The people who scored higher", A0),
  insulaA: at("including the insula", A0),
  region: at("a region that helps plan actions", A0),
  strongest: at("And the strongest effects", A0),
  partnerFace: at("They were for the partner's face", A0),
  happy: at("Especially when the partner was happy", A0),
  happyEnd: endOf("Especially when the partner was happy", A0),
  matters: at("That matters", A0),
  joy: at("It catches joy too", A0),
  both: at("The mirror works both ways", A0),
  third: at("Now, about that third area", A0),
  insula: at("The insula", at("Now, about that third area", A0)),
  deep: at("It sits deep inside", A0),
  heartbeat: at("like your heartbeat", A0),
  stomach: at("and your stomach", A0),
  turnInto: at("turn into feelings you can notice", A0),
  turnIntoEnd: endOf("turn into feelings you can notice", A0),
  next: at("So when your brain copies", A0),
};
export const PART3_END = (T.turnIntoEnd + T.next) / 2;

// Scene windows (each boundary in a pause)
const B1 = SKIT.start - 0.3; // skit
const B2 = SKIT.end + 0.27; // couch
const B3 = T.understand - 0.3; // Parma
const B4 = T.soWhen - 0.3; // couch close
const B5 = T.y2014 - 0.3; // scanner
const B6 = T.third - 0.3; // insula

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

// ================================================================ A · the loop that keeps the dial at MAX
const LOOP_BG = "#efe8fb";
const LOOP = { x: 760, y: 500, r: 270 };
const NODES = [
  { t: "SCAN", a: -90, at: T.radarCatches, fill: PAL.skyLight },
  { t: "SPOT IT", a: 0, at: T.real, fill: "#fde3c8" },
  { t: "PROVEN RIGHT", a: 90, at: T.nobodySaw, fill: PAL.mustard },
  { t: "KEEP SCANNING", a: 180, at: T.alert, fill: PAL.skyLight },
] as const;
const DIAL = { x: 1500, y: 420 };
const LoopView: React.FC<{ readonly now: number }> = ({ now }) => {
  const ring = smooth(ramp(now, T.radarCatches - 0.2, T.alert + 0.6));
  const run = now >= T.alert + 0.4 ? frac((now - T.alert) * 0.45) : -1;
  const dialIn = popAt(now, T.dial);
  const lock = smooth(ramp(now, T.once + 0.2, T.once + 0.7));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={LOOP_BG} stroke="none" />
      <rect x={-20} y={FEET} width={1960} height={200} fill="#ddd2f3" stroke="none" />
      <path d={`M -20 ${FEET} L 1940 ${FEET}`} {...O} />
      {/* the loop ring + arrowheads between the nodes */}
      <circle cx={LOOP.x} cy={LOOP.y} r={LOOP.r} fill="none" stroke={PAL.lavender} strokeWidth={14} strokeDasharray={`${ring * 1700} 2000`} transform={`rotate(-90 ${LOOP.x} ${LOOP.y})`} />
      {ring > 0.95 &&
        [-45, 45, 135, 225].map((a) => {
          const r = (a * Math.PI) / 180;
          const x = LOOP.x + Math.cos(r) * LOOP.r;
          const y = LOOP.y + Math.sin(r) * LOOP.r;
          return <path key={a} transform={`translate(${x} ${y}) rotate(${a + 90})`} d="M -16 -14 L 10 0 L -16 14 Z" fill={PAL.plum} {...O} />;
        })}
      {run >= 0 && (
        <circle
          cx={LOOP.x + Math.cos((run * 360 - 90) * (Math.PI / 180)) * LOOP.r}
          cy={LOOP.y + Math.sin((run * 360 - 90) * (Math.PI / 180)) * LOOP.r}
          r={16}
          fill="#7fe0b0"
          stroke={INK}
          strokeWidth={2.4}
        />
      )}
      {NODES.map((n) => {
        const r = (n.a * Math.PI) / 180;
        return <Chip key={n.t} x={LOOP.x + Math.cos(r) * LOOP.r} y={LOOP.y + Math.sin(r) * LOOP.r} t={n.t} p={popAt(now, n.at)} size={32} fill={n.fill} />;
      })}
      {/* the RADAR dial stuck at MAX, then padlocked */}
      {dialIn > 0.01 && (
        <g transform={`translate(${DIAL.x} ${DIAL.y}) scale(${Math.min(1.08, dialIn)}) translate(${-DIAL.x} ${-DIAL.y})`} opacity={Math.min(1, dialIn * 1.5)}>
          <RadarDial x={DIAL.x} y={DIAL.y} v={1} lock={lock} s={1.15} />
        </g>
      )}
      <Chip x={DIAL.x} y={660} t="THE ROOM IS SAFE" p={popAt(now, T.notBecause + 0.2) * (1 - smooth(ramp(now, T.once - 0.2, T.once + 0.1)))} size={28} tick />
      <Brain x={1780} y={FEET} scale={0.62} mood={now >= T.once ? "worried" : "neutral"} leftArm={now >= T.once ? 120 : 30} rightArm={30} opacity={smooth(ramp(now, T.dial, T.dial + 0.4))} />
      <HostLive
        now={now}
        x={200}
        y={FEET}
        scale={0.66}
        facing={1}
        pose={now >= T.radarCatches && now < T.dial ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.radarCatches && now < T.dial ? 100 : 30}
        pointer="up"
        mood={now >= T.once ? "thinking" : "happy"}
      />
    </g>
  );
};
const LoopScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={1460} y={470} color={LOOP_BG} from={<Part2End now={A0} />} to={<LoopView now={now} />} />
        <HandCaption now={now} text="because once, it was right" start={T.once} end={T.onceEnd} x={1500} y={760} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Skit 1: Operation Guacamole
const SK = { ethan: 620, brain: 1250 };
const BOARD = { x: 1520, y: 150, w: 360, h: 380 };
const Napkin: React.FC = () => (
  <g {...O}>
    <path d="M -12 -12 L 12 -14 L 14 10 L -10 12 Z" fill="#ffffff" />
    <path d="M -12 -12 L 14 10" strokeWidth={1.2} />
  </g>
);
const Corkboard: React.FC<{ readonly now: number }> = ({ now }) => {
  const pins = [
    { x: BOARD.x + 90, y: BOARD.y + 130, t: "KEVIN", sub: "3 BLINKS", at: SKIT_LINES[1]?.start + 1.6 },
    { x: BOARD.x + 270, y: BOARD.y + 160, t: "KITCHEN", sub: "A SIGH", at: SKIT_LINES[1]?.start + 4.0 },
    { x: BOARD.x + 180, y: BOARD.y + 300, t: "ESPRESSO", sub: "ANGRY?", at: SKIT_LINES[3]?.start + 0.6 },
  ];
  const shown = pins.filter((p) => now >= p.at);
  return (
    <g>
      <g {...O}>
        <rect x={BOARD.x - 14} y={BOARD.y - 14} width={BOARD.w + 28} height={BOARD.h + 28} rx={10} fill={PAL.woodDark} />
        <rect x={BOARD.x} y={BOARD.y} width={BOARD.w} height={BOARD.h} rx={4} fill="#d9a066" />
      </g>
      <rect x={BOARD.x + 10} y={BOARD.y + 12} width={BOARD.w - 20} height={58} rx={6} fill={PAL.paper} {...O} />
      <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 39} t="OPERATION" size={22} color={PAL.navy} />
      <Txt x={BOARD.x + BOARD.w / 2} y={BOARD.y + 63} t="GUACAMOLE" size={22} color={PAL.coral} />
      {/* red yarn between the clues */}
      {shown.length > 1 &&
        shown.slice(1).map((p, i) => <path key={i} d={`M ${shown[i].x} ${shown[i].y} L ${p.x} ${p.y}`} stroke={PAL.bad} strokeWidth={4} />)}
      {pins.map((p) => {
        const k = popAt(now, p.at);
        if (k <= 0.01) return null;
        return (
          <g key={p.t} transform={`translate(${p.x} ${p.y}) scale(${Math.min(1.1, k)}) rotate(${p.t === "KITCHEN" ? 5 : -4})`}>
            <rect x={-70} y={-42} width={140} height={84} fill={PAL.paper} {...O} />
            <Txt x={0} y={-6} t={p.t} size={22} color={PAL.navy} />
            <Txt x={0} y={24} t={p.sub} size={20} color={PAL.bad} font={HAND_FONT} />
            <circle cx={0} cy={-40} r={7} fill={PAL.bad} {...O} />
          </g>
        );
      })}
    </g>
  );
};
/** Wraps a skit line into rows of ≤ 24 characters. */
const wrap = (text: string) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= 24) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hand = { x: SK.brain + 165 * 1.0, y: FEET - 221 };
  const brainTalking = SKIT_LINES.some((l) => l.speaker === "BRAIN" && now >= l.start && now < l.end);
  return (
    <SkitSet>
      <Corkboard now={now} />
      <Ethan x={SK.ethan} y={FEET} scale={1.5} facing={1} expression={now >= SKIT_LINES[2]?.start ? "smug" : now >= SKIT_LINES[1]?.start ? "worried" : "neutral"} leftArm={14} rightArm={40} hold={<Napkin />} />
      <Brain x={SK.brain} y={FEET} scale={1.0} mood={brainTalking ? "shock" : "worried"} leftArm={30} rightArm={130} />
      <BrainGear x={SK.brain} y={FEET} scale={1.0} kit="headset" />
      {/* the pointer stick from the Brain's hand to the board */}
      <path d={`M ${hand.x} ${hand.y} L ${BOARD.x + 40} ${BOARD.y + 250}`} stroke={PAL.woodDark} strokeWidth={6} strokeLinecap="round" />
      {/* Bazi watches from the side (no narration during the skit, so his mouth stays shut) */}
      <HostLive now={now} x={180} y={FEET} scale={0.6} facing={1} pose="hips" mood={now >= SKIT_LINES[3]?.start ? "wink" : "surprised"} mute />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={DIAL.x} y={DIAL.y} color="#c9ccd3" from={<LoopView now={B1} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          const p = popAt(now, l.start) * (now > next ? 0 : 1);
          return (
            <Speech
              key={i}
              x={isE ? 560 : 1000}
              y={isE ? 210 : 230}
              lines={wrap(l.text)}
              tx={isE ? SK.ethan + 30 : SK.brain - 30}
              ty={isE ? FEET - 318 * 1.5 - 70 : FEET - 300}
              p={p}
              size={34}
            />
          );
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the quiet couch
const COUCH = { ethan: 1215, sarah: 1490 };
const KITCHEN_X = 3600;
const C_KEYS: CamKey[] = [
  [B2, 1.0, 3500, 540],
  [T.leaves - 0.1, 1.0, 3500, 540],
  [T.sits + 0.6, 1.25, 1330, 500],
  [B3 + 2, 1.25, 1330, 500],
];
const S_G = 1.3;
const seatHead = (s: number) => FEET - 248 * s;
/** A dark scribble knot (stomach), centre (x, y). */
const Knot: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ x, y, p, now }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p * (1 + 0.06 * Math.sin(now * 6))})`}>
      <circle cx={0} cy={0} r={30} fill={PAL.bad} opacity={0.25} stroke="none" />
      <path d="M -16 -4 C -10 -20 14 -18 14 -2 C 14 14 -12 16 -12 2 C -12 -10 8 -10 8 0 C 8 8 -4 8 -4 2" fill="none" stroke="#5a2430" strokeWidth={5} strokeLinecap="round" />
    </g>
  ) : null;
/** The party, with Ethan either walking over (x from walk) or seated on the couch next to Sarah. */
const CouchParty: React.FC<{ readonly now: number; readonly over?: React.ReactNode; readonly copyLines?: number }> = ({ now, over, copyLines = 0 }) => {
  const f = useCurrentFrame();
  const w = walk(now, T.leaves + 0.2, T.sits + 0.5, KITCHEN_X, COUCH.ethan);
  const seated = now >= T.sits + 0.5;
  const knotting = now >= T.knot;
  return (
    <Party steam={0.6 + 0.3 * Math.sin(f / 9)} flicker>
      <Sarah x={COUCH.sarah} y={FEET} scale={S_G} sitting facing={-1} expression={now >= T.scrolling ? "worried" : "neutral"} leftArm={30} rightArm={14} hold={<PhoneProp />} />
      {/* the loud group by the kitchen */}
      <Kevin x={3360} y={FEET} scale={S_G} facing={1} expression="grin" leftArm={14} rightArm={14} />
      <Guest n={0} x={3820} y={FEET} scale={S_G} facing={-1} expression="grin" leftArm={14} rightArm={14} />
      <Mark x={4060} y={FEET} scale={S_G} facing={-1} expression="grin" leftArm={14} rightArm={14} />
      <Guest n={3} x={2560} y={FEET} scale={S_G} facing={1} expression="happy" leftArm={14} rightArm={40} />
      <Ethan
        x={seated ? COUCH.ethan : w.x}
        y={FEET}
        scale={1.4}
        sitting={seated}
        walkPhase={seated ? undefined : w.walkPhase}
        facing={-1}
        expression={knotting ? "worried" : seated ? "happy" : "neutral"}
        sweat={knotting ? 0.5 : 0}
        leftArm={14}
        rightArm={14}
      />
      <Knot x={COUCH.ethan} y={FEET - 225} p={smooth(ramp(now, T.knot, T.knot + 0.6)) * (now < B3 ? 1 : 0)} now={now} />
      {/* copies of Sarah's tension on Ethan (beat E) */}
      {copyLines > 0.01 && <CopyMarks now={now} k={copyLines} />}
      <HostLive
        now={now}
        x={now >= B4 ? 790 : 950}
        y={FEET}
        scale={0.55}
        facing={1}
        pose={(now >= T.quiet && now < T.fewMin) || now >= T.copy ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.quiet && now < T.fewMin) || now >= T.copy ? 100 : 30}
        pointer="up"
        mood={knotting && now < B4 ? "worried" : "happy"}
        opacity={smooth(ramp(now, T.sits - 0.4, T.sits + 0.2))}
      />
      {over}
    </Party>
  );
};
const PhoneProp: React.FC = () => (
  <g {...O}>
    <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} />
    <rect x={-10} y={-19} width={20} height={36} rx={3} fill={PAL.skyLight} />
  </g>
);
const CouchScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const needle =
    now < T.brk ? lerp(0.55, 0.25, smooth(ramp(now, T.quiet, T.brk))) : now < T.knot ? 0.25 : lerp(0.25, 0.72, smooth(ramp(now, T.knot, T.knot + 1.4)));
  const panel = win(now, T.quiet - 0.2, B3 - 0.4, 0.4, 0.3);
  const shot = (
    <SafeShot now={now} keys={C_KEYS} worldW={PARTY_W}>
      <CouchParty now={now} />
    </SafeShot>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={SK.brain} y={500} color="#ffe3c2" from={<SkitView now={B2} />} to={shot} />
        {panel > 0.01 && (
          <g opacity={panel}>
            <InsidePanel x={1420} y={60} outside="CALM" inside={needle} beat={now >= T.knot ? Math.pow(Math.abs(Math.sin((now - T.knot) * Math.PI * 1.8)), 6) : 0} />
          </g>
        )}
        <Chip x={1640} y={360} t="QUIET" p={popAt(now, T.quiet) * (1 - smooth(ramp(now, T.fewMin - 0.2, T.fewMin + 0.2)))} size={30} tick />
        {/* the second reason lights up: THE MIRROR */}
        {now >= T.whyDoes + 0.8 && (
          <g opacity={popAt(now, T.whyDoes + 0.8)} transform="translate(760 130)">
            <rect x={-170} y={-70} width={340} height={140} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
            <circle cx={-100} cy={0} r={48} fill={PAL.lavender} opacity={0.6} stroke="none" />
            <DoorIcon i={1} x={-100} y={0} s={0.9} />
            <Txt x={50} y={12} t="THE MIRROR" size={32} color={PAL.navy} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Parma, 1992: mirror neurons
const MONKEY = { x: LAB.chair, y: FEET - 330 };
const DISH = { x: 1030, y: FEET - 425 };
const RES_X = 1190;
const spikeAt = (now: number) => win(now, T.grabbed + 0.4, T.grabbed + 1.6, 0.1, 0.3) + win(now, T.watched + 1.0, T.watched + 2.2, 0.1, 0.3);
/** A side-view human brain (centre x, y, scale s). `flap` 0–1 folds the temporal lobe back to show the insula; `insula` 0–1
 *  glow; `mirror` 0–1 shows the mirror-system network. */
export const BrainSide: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly flap?: number; readonly insula?: number; readonly mirror?: number; readonly now: number }> = ({
  x,
  y,
  s = 1,
  flap = 0,
  insula = 0,
  mirror = 0,
  now,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g {...O} strokeWidth={2.6 / s}>
      {/* cerebellum + stem */}
      <path d="M 150 120 Q 210 120 220 170 Q 200 220 140 200 Q 110 170 150 120 Z" fill="#e8a3b6" />
      <path d="M 90 150 Q 100 210 92 270 L 60 270 Q 66 210 58 160 Z" fill="#e8a3b6" />
      {/* cerebrum */}
      <path d="M -250 40 Q -270 -110 -150 -170 Q -20 -220 120 -180 Q 250 -140 260 0 Q 268 90 200 120 Q 120 150 40 140 Q -40 150 -110 130 Q -230 120 -250 40 Z" fill="#f2b8c8" />
      {[
        "M -170 -120 Q -120 -60 -150 0",
        "M -60 -190 Q -40 -110 -80 -40",
        "M 40 -195 Q 30 -120 70 -60",
        "M 150 -150 Q 120 -80 170 -20",
        "M -210 20 Q -150 0 -100 30",
        "M 210 40 Q 160 30 120 70",
      ].map((d) => (
        <path key={d} d={d} fill="none" stroke="#c46f86" strokeWidth={3 / s} />
      ))}
    </g>
    {/* the insula, deep inside */}
    {insula > 0.01 && (
      <g opacity={insula}>
        <ellipse cx={-20} cy={40} rx={80} ry={46} fill="#ffcf6b" opacity={0.45 + 0.2 * Math.sin(now * 5)} stroke="none" />
        <ellipse cx={-20} cy={40} rx={56} ry={30} fill={PAL.orange} stroke={INK} strokeWidth={2.2 / s} />
        {[-50, -20, 10].map((dx) => (
          <path key={dx} d={`M ${dx - 4} 20 Q ${dx + 8} 40 ${dx - 4} 62`} fill="none" stroke="#b5532c" strokeWidth={2.4 / s} />
        ))}
      </g>
    )}
    {/* the temporal lobe (folds back) */}
    <g transform={`rotate(${38 * flap} -170 70)`} opacity={1 - 0.35 * flap}>
      <path d="M -190 40 Q -120 10 60 30 Q 150 50 120 110 Q 40 160 -80 140 Q -180 120 -190 40 Z" fill="#eea6bb" {...O} strokeWidth={2.6 / s} />
      <path d="M -150 90 Q -60 70 60 90" fill="none" stroke="#c46f86" strokeWidth={3 / s} />
    </g>
    {/* the mirror-system network (inferred from scans) */}
    {mirror > 0.01 && (
      <g opacity={mirror}>
        {[
          [-170, -60],
          [-90, -20],
          [10, -110],
          [90, -60],
          [-40, 60],
        ].map(([cx, cy], i, arr) => (
          <g key={i}>
            {i > 0 && <path d={`M ${arr[i - 1][0]} ${arr[i - 1][1]} L ${cx} ${cy}`} stroke="#ffcf6b" strokeWidth={6 / s} />}
            <circle cx={cx} cy={cy} r={22} fill="#ffcf6b" opacity={0.5 + 0.3 * Math.sin(now * 4 + i)} stroke="none" />
            <circle cx={cx} cy={cy} r={11} fill={PAL.orange} stroke={INK} strokeWidth={2 / s} />
          </g>
        ))}
      </g>
    )}
  </g>
);
const ParmaView: React.FC<{ readonly now: number }> = ({ now }) => {
  const reach = win(now, T.grabbed - 0.2, T.grabbed + 1.2, 0.5, 0.5);
  const resReach = win(now, T.watched + 0.3, T.watched + 2.2, 0.5, 0.5);
  const human = smooth(ramp(now, T.humans - 0.2, T.humans + 0.5));
  const spike = spikeAt(now);
  const raisin = now < T.grabbed + 0.6 || (now > T.grabbed + 1.6 && now < T.watched + 1.1);
  return (
    <g>
      <Lab mode="monkey" spike={spike > 0.5 ? 1 : 0} />
      {/* raisin dish on a small stand */}
      <g {...O}>
        <rect x={DISH.x - 8} y={DISH.y + 6} width={16} height={FEET - 330 - DISH.y - 6} fill="#9aa3ad" />
        <ellipse cx={DISH.x} cy={DISH.y} rx={46} ry={12} fill={PAL.paper} />
        {raisin && <circle cx={DISH.x} cy={DISH.y - 10} r={9} fill="#5a3a2a" />}
      </g>
      <Macaque x={MONKEY.x} y={MONKEY.y} s={1.25} reach={0.6 * reach} facing={1} />
      <DrWoman x={RES_X} y={FEET} scale={1.3} facing={-1} expression="happy" leftArm={14 + 136 * resReach} rightArm={14} />
      <Chip x={LAB.monitor} y={290} t="SPIKE!" p={spike > 0.5 ? 1 : 0} size={28} fill={PAL.mustard} />
      <Chip x={MONKEY.x + 60} y={300} t="MONKEY GRABS" p={popAt(now, T.grabbed) * (1 - smooth(ramp(now, T.watched - 0.3, T.watched)))} size={26} />
      <Chip x={MONKEY.x + 60} y={300} t="MONKEY ONLY WATCHES" p={popAt(now, T.watched) * (1 - smooth(ramp(now, T.called - 0.3, T.called)))} size={26} />
      <Chip x={1350} y={175} t="MIRROR NEURONS" p={popAt(now, T.called) * (1 - human)} size={40} fill={PAL.mustard} color={PAL.navy} />
      {/* humans: inferred from scans */}
      {human > 0.01 && (
        <g opacity={human}>
          <rect x={430} y={150} width={1060} height={640} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
          <BrainSide x={960} y={460} s={1.1} mirror={smooth(ramp(now, T.scans, T.scans + 0.8))} now={now} />
          <Chip x={960} y={730} t="MIRROR SYSTEM (from scans)" p={popAt(now, T.scans)} size={30} color={PAL.navy} />
          <Chip x={960} y={210} t="HUMANS" p={popAt(now, T.humans + 0.2)} size={30} />
        </g>
      )}
      <HostLive
        now={now}
        x={260}
        y={FEET}
        scale={0.66}
        facing={1}
        pose={now >= T.noticed ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.noticed ? 100 : 30}
        pointer="up"
        mood={now >= T.called && now < T.humans ? "surprised" : "happy"}
      />
    </g>
  );
};
const ParmaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B3}
          x={1620}
          y={930}
          color="#e3efe0"
          from={
            <SafeShot now={B3} keys={C_KEYS} worldW={PARTY_W}>
              <CouchParty now={B3} />
            </SafeShot>
          }
          to={<ParmaView now={now} />}
        />
        <EraBadge text="1992 · PARMA, ITALY" pop={win(now, T.parma, T.humans, 0.5, 0.4)} />
        <PersonIntro
          now={now}
          at={T.rizz}
          dur={3.2}
          src="aware/people/rizzolatti-2012-cirone-musi.jpg"
          name="Giacomo Rizzolatti"
          sub="neuroscientist, Parma"
          credit="Photo: Cirone-Musi / Festival della Scienza, 2012 · CC BY-SA 2.0"
        />
        <HandCaption now={now} text="mirror neurons" start={T.called + 0.6} end={T.called + 1.6} hide={T.humans - 0.2} x={1350} y={1000} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · back on the couch: the copy
const E_KEYS: CamKey[] = [
  [B4, 1.45, 1300, 560],
  [B5 + 2, 1.45, 1300, 560],
];
/** Pinch + short-breath marks on Sarah, faint copies on Ethan, and a dotted thread between them. `k` 0–1 fades them in. */
const CopyMarks: React.FC<{ readonly now: number; readonly k: number }> = ({ now, k }) => {
  const sh = seatHead(S_G);
  const eh = seatHead(1.4);
  const sarah = { x: COUCH.sarah, y: sh };
  const ethan = { x: COUCH.ethan, y: eh };
  const pinch = smooth(ramp(now, T.pinch, T.pinch + 0.4));
  const breath = smooth(ramp(now, T.breath, T.breath + 0.4));
  const thread = smooth(ramp(now, T.copy, T.copy + 0.9));
  const copies = [
    { at: T.face, x: ethan.x, y: ethan.y - 28, d: "M -12 0 L -4 6 M 12 0 L 4 6", label: "FACE" },
    { at: T.throat, x: ethan.x, y: ethan.y + 64, d: "M -10 0 Q 0 -6 10 0", label: "THROAT" },
    { at: T.chest, x: ethan.x, y: ethan.y + 130, d: "M -18 0 Q -9 -8 0 0 Q 9 8 18 0", label: "CHEST" },
  ];
  return (
    <g opacity={k}>
      {/* Sarah: pinched brow + short breaths */}
      <g opacity={pinch}>
        <path d={`M ${sarah.x - 12} ${sarah.y - 30} L ${sarah.x - 4} ${sarah.y - 22} M ${sarah.x + 12} ${sarah.y - 30} L ${sarah.x + 4} ${sarah.y - 22}`} stroke={PAL.bad} strokeWidth={4} strokeLinecap="round" />
      </g>
      <g opacity={breath}>
        {[0, 1, 2].map((i) => {
          const r = 14 + ((now * 40 + i * 12) % 36);
          return <path key={i} d={`M ${sarah.x + 50 + r * 0.3} ${sarah.y + 110 - r * 0.6} Q ${sarah.x + 50 + r} ${sarah.y + 110} ${sarah.x + 50 + r * 0.3} ${sarah.y + 110 + r * 0.6}`} fill="none" stroke={PAL.bad} strokeWidth={3} opacity={1 - (r - 14) / 40} />;
        })}
      </g>
      {/* the thread */}
      {thread > 0.01 && (
        <path
          d={`M ${sarah.x - 40} ${sarah.y + 20} Q ${(sarah.x + ethan.x) / 2} ${sarah.y - 90} ${lerp(sarah.x - 40, ethan.x + 40, thread)} ${lerp(sarah.y + 20, ethan.y + 20, thread)}`}
          fill="none"
          stroke={PAL.lavender}
          strokeWidth={6}
          strokeDasharray="4 12"
          strokeLinecap="round"
        />
      )}
      {copies.map((c) => {
        const p = smooth(ramp(now, c.at, c.at + 0.4));
        return p > 0.01 ? (
          <g key={c.label} opacity={p}>
            <path transform={`translate(${c.x} ${c.y})`} d={c.d} fill="none" stroke={PAL.bad} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
            <path d={`M ${c.x - 46} ${c.y} L ${c.x - 110} ${c.y}`} stroke={PAL.bad} strokeWidth={2} strokeDasharray="4 5" />
            <Chip x={c.x - 175} y={c.y} t={c.label} p={p} size={18} />
          </g>
        ) : null;
      })}
      <Chip x={sarah.x + 140} y={sarah.y - 40} t="PINCH" p={popAt(now, T.pinch + 0.2)} size={18} />
      <Chip x={sarah.x + 150} y={sarah.y + 160} t="SHORT BREATHS" p={popAt(now, T.breath + 0.2)} size={18} />
    </g>
  );
};
const CloseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const copyK = smooth(ramp(now, B4 + 0.9, B4 + 1.3));
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B4}
          x={960}
          y={460}
          color="#ffe3c2"
          from={<ParmaView now={B4} />}
          to={
            <SafeShot now={now} keys={E_KEYS} worldW={PARTY_W}>
              <CouchParty now={now} copyLines={copyK} />
            </SafeShot>
          }
        />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · the scanner, 2014
const FACES = [
  { t: "PARTNER", happy: true, x: 105, y: 68 },
  { t: "PARTNER", happy: false, x: 315, y: 68 },
  { t: "STRANGER", happy: true, x: 105, y: 192 },
  { t: "STRANGER", happy: false, x: 315, y: 192 },
] as const;
const FaceCard: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly happy: boolean; readonly glow: number; readonly p: number }> = ({ x, y, label, happy, glow, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      {glow > 0.01 && <rect x={-104} y={-62} width={208} height={124} rx={18} fill="#ffcf6b" opacity={0.8 * glow} stroke="none" />}
      <rect x={-92} y={-52} width={184} height={104} rx={12} fill={PAL.paper} {...O} />
      <g {...O}>
        <circle cx={-50} cy={0} r={30} fill={PAL.sand} />
        <circle cx={-60} cy={-6} r={3.5} fill={INK} stroke="none" />
        <circle cx={-40} cy={-6} r={3.5} fill={INK} stroke="none" />
        <path d={happy ? "M -64 8 Q -50 22 -36 8" : "M -64 16 Q -50 6 -36 16"} fill="none" />
      </g>
      <Txt x={30} y={9} t={label} size={20} color={PAL.navy} />
    </g>
  ) : null;
const ScanView: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = win(now, T.scored - 0.1, T.strongest - 0.2, 0.4, 0.3);
  const glow = smooth(ramp(now, T.partnerFace, T.partnerFace + 0.5));
  const happyGlow = smooth(ramp(now, T.happy, T.happy + 0.4));
  const bothK = smooth(ramp(now, T.matters, T.matters + 0.5));
  return (
    <g>
      <ScannerRoom
        screen={
          <g>
            {FACES.map((f, i) => (
              <FaceCard
                key={i}
                x={f.x}
                y={f.y}
                label={f.t}
                happy={f.happy}
                glow={f.t === "PARTNER" ? (f.happy ? Math.max(glow, happyGlow) : glow * (1 - happyGlow) * 0.6) : 0}
                p={popAt(now, (f.t === "PARTNER" ? T.partner : T.strangers) + (f.happy ? 0 : 0.3))}
              />
            ))}
          </g>
        }
      >
        {/* someone in the scanner: blanket + feet out of the bore */}
        <g {...O}>
          <rect x={SCAN.bore + 60} y={SCAN.bedTop - 34} width={330} height={40} rx={18} fill={PAL.sky} />
          <ellipse cx={SCAN.bore + 405} cy={SCAN.bedTop - 26} rx={16} ry={22} fill="#fffaf0" />
          <ellipse cx={SCAN.bore + 405} cy={SCAN.bedTop - 4} rx={16} ry={20} fill="#fffaf0" />
        </g>
      </ScannerRoom>
      <Chip x={SCAN.bore} y={290} t="18 PEOPLE" p={popAt(now, T.eighteen) * (now < T.scored ? 1 : 0)} size={30} fill={PAL.mustard} />
      {card > 0.01 && (
        <g opacity={card} transform={`translate(0 ${(1 - card) * 40})`}>
          <rect x={-20} y={-20} width={1960} height={1120} fill="#1d1d1f" opacity={0.25} stroke="none" />
          <LabCard x={960} y={150} w={1140} badge="ACEVEDO, ARON ET AL. · 2014 · BRAIN AND BEHAVIOR" title="More sensitive → more activity" line="insula · IFG · premotor area" accent={PAL.lavender} />
          <Chip x={960} y={470} t="AWARENESS + EMPATHY" p={popAt(now, T.scored + 1.4)} size={30} />
        </g>
      )}
      {/* the mirror works both ways */}
      {bothK > 0.01 && (
        <g opacity={bothK} transform="translate(860 108) scale(0.85)">
          <rect x={-300} y={-80} width={600} height={260} rx={26} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <g transform="translate(-160 15)">
            <circle cx={0} cy={0} r={52} fill="#ffcf6b" opacity={0.5 + 0.3 * Math.sin(now * 5) * smooth(ramp(now, T.joy, T.joy + 0.3))} stroke="none" />
            <path d="M 0 22 C -34 -2 -20 -32 0 -16 C 20 -32 34 -2 0 22 Z" fill={PAL.coral} {...O} />
            <Txt x={0} y={86} t="JOY" size={26} color={PAL.coral} />
          </g>
          <Txt x={0} y={22} t="⇄" size={56} color={PAL.navy} />
          <g transform="translate(160 15)">
            <circle cx={0} cy={0} r={52} fill={PAL.bad} opacity={0.18} stroke="none" />
            <path d="M -16 -4 C -10 -20 14 -18 14 -2 C 14 14 -12 16 -12 2 C -12 -10 8 -10 8 0 C 8 8 -4 8 -4 2" fill="none" stroke="#5a2430" strokeWidth={5} strokeLinecap="round" />
            <Txt x={0} y={86} t="STRESS" size={26} color={PAL.navy} />
          </g>
        </g>
      )}
      <HostLive
        now={now}
        x={190}
        y={FEET}
        scale={0.66}
        facing={1}
        pose={now >= T.eighteen && now < T.scored ? "free" : now >= T.matters ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.eighteen && now < T.scored) || now >= T.matters ? 100 : 30}
        pointer="up"
        mood={now >= T.happy && now < T.matters ? "surprised" : "happy"}
      />
    </g>
  );
};
const ScanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B5}
          x={COUCH.sarah}
          y={400}
          color="#e4f1f4"
          from={
            <SafeShot now={B5} keys={E_KEYS} worldW={PARTY_W}>
              <CouchParty now={B5} copyLines={1} />
            </SafeShot>
          }
          to={<ScanView now={now} />}
        />
        <EraBadge text="2014 · BRAIN SCANNER" pop={win(now, T.y2014, T.scored, 0.5, 0.3)} />
        {now >= T.acevedo - 0.05 && now < T.eighteen && (
          <g opacity={1 - smooth(ramp(now, T.eighteen - 0.4, T.eighteen))}>
            <NameTagPop now={now} at={T.acevedo} x={880} y={100} name="Bianca Acevedo" sub="psychologist" />
            <NameTagPop now={now} at={T.aron} x={1240} y={100} name="Elaine Aron" sub="psychologist" />
          </g>
        )}
        <HandCaption now={now} text="strongest: your partner's face" start={T.partnerFace} end={T.happyEnd} hide={T.matters} x={1260} y={1010} size={52} light={false} />
        <Chip x={860} y={232} t="THE MIRROR WORKS BOTH WAYS" p={popAt(now, T.both)} size={24} fill={PAL.lavender} color={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the insula
const INS_BG = "#fff1dc";
const BODY = { x: 860, headY: 300 };
const InsulaView: React.FC<{ readonly now: number }> = ({ now }) => {
  const flap = smooth(ramp(now, T.insula - 0.1, T.insula + 0.9));
  const ins = smooth(ramp(now, T.insula + 0.3, T.insula + 0.9));
  const body = smooth(ramp(now, T.deep, T.deep + 0.6));
  const toHeart = smooth(ramp(now, T.heartbeat, T.heartbeat + 0.6));
  const toStomach = smooth(ramp(now, T.stomach, T.stomach + 0.6));
  const up = now >= T.turnInto ? frac((now - T.turnInto) * 0.9) : -1;
  const iX = BODY.x - 22;
  const iY = BODY.headY + 44;
  const heart = { x: BODY.x - 30, y: 700 };
  const stomach = { x: BODY.x + 30, y: 830 };
  const lungs = [
    { x: BODY.x - 100, y: 690 },
    { x: BODY.x + 70, y: 690 },
  ];
  const line = (to: { x: number; y: number }, k: number, c: string) =>
    k > 0.01 ? <path d={`M ${iX} ${iY + 30} Q ${iX + 20} ${(iY + to.y) / 2} ${lerp(iX, to.x, k)} ${lerp(iY + 30, to.y, k)}`} fill="none" stroke={c} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" /> : null;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={INS_BG} stroke="none" />
      {/* a simple body outline under the brain */}
      <g opacity={body} {...O}>
        <path d={`M ${BODY.x - 60} 470 L ${BODY.x - 60} 540 Q ${BODY.x - 240} 560 ${BODY.x - 250} 700 L ${BODY.x - 240} 1000 L ${BODY.x + 240} 1000 L ${BODY.x + 250} 700 Q ${BODY.x + 240} 560 ${BODY.x + 60} 540 L ${BODY.x + 60} 470`} fill="#fde9d6" />
        {lungs.map((l, i) => (
          <ellipse key={i} cx={l.x + 15} cy={l.y} rx={62} ry={95} fill="#f6c1c9" />
        ))}
        <path transform={`translate(${heart.x} ${heart.y}) scale(${1 + 0.1 * Math.abs(Math.sin(now * 5))})`} d="M 0 28 C -46 -4 -26 -44 0 -22 C 26 -44 46 -4 0 28 Z" fill={PAL.bad} />
        <path d={`M ${stomach.x - 60} ${stomach.y - 30} Q ${stomach.x + 80} ${stomach.y - 60} ${stomach.x + 70} ${stomach.y + 20} Q ${stomach.x} ${stomach.y + 70} ${stomach.x - 60} ${stomach.y + 20} Z`} fill="#f2c14e" />
      </g>
      <BrainSide x={BODY.x} y={BODY.headY} s={0.9} flap={flap} insula={ins} now={now} />
      {line(heart, toHeart, PAL.bad)}
      {line(lungs[0], toHeart, "#d97b8f")}
      {line(stomach, toStomach, "#c9952e")}
      {up >= 0 && (
        <circle cx={lerp(stomach.x, iX, up)} cy={lerp(stomach.y, iY + 30, up)} r={12} fill="#ffcf6b" stroke={INK} strokeWidth={2} />
      )}
      <Chip x={BODY.x - 360} y={iY + 40} t="INSULA" p={popAt(now, T.insula + 0.4)} size={34} fill={PAL.orange} color={PAL.paper} />
      <path d={`M ${BODY.x - 290} ${iY + 40} L ${iX - 70} ${iY + 40}`} stroke={INK} strokeWidth={3} opacity={popAt(now, T.insula + 0.4) > 0.5 ? 1 : 0} />
      <Chip x={BODY.x + 470} y={700} t="HEARTBEAT" p={popAt(now, T.heartbeat + 0.3)} size={28} color={PAL.bad} />
      <Chip x={BODY.x + 470} y={830} t="STOMACH" p={popAt(now, T.stomach + 0.3)} size={28} color="#9a6d14" />
      <Chip x={BODY.x + 470} y={330} t="→ FEELINGS YOU NOTICE" p={popAt(now, T.turnInto + 0.3)} size={28} fill={PAL.mustard} color={PAL.navy} />
      <HostLive
        now={now}
        x={1660}
        y={1010}
        scale={0.66}
        facing={1}
        pose={now >= T.insula ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.insula ? 100 : 30}
        pointer="up"
        mood={now >= T.insula && now < T.deep ? "surprised" : "happy"}
      />
    </g>
  );
};
const InsulaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={560} y={180} color={INS_BG} from={<ScanView now={B6} />} to={<InsulaView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 3's last frame (the insula diagram): Part 4 opens on it. */
export const Part3End: React.FC<{ readonly now: number }> = ({ now }) => <InsulaView now={now} />;

export const CH3_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: LoopScene },
  { from: B1, to: B2, C: SkitScene },
  { from: B2, to: B3, C: CouchScene },
  { from: B3, to: B4, C: ParmaScene },
  { from: B4, to: B5, C: CloseScene },
  { from: B5, to: B6, C: ScanScene },
  { from: B6, to: PART3_END + 1.5, C: InsulaScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family); one heavy cue: the heartbeat at "heartbeat".
export const CH3_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh-soft" },
  { at: T.radarCatches, name: "pop" },
  { at: T.real, name: "pop" },
  { at: T.nobodySaw, name: "pop" },
  { at: T.alert, name: "pop" },
  { at: T.alert + 0.5, name: "swipe" },
  { at: T.dial, name: "pop-small" },
  { at: T.notBecause + 0.2, name: "click" },
  { at: T.once + 0.6, name: "click" },
  { at: B1 + 0.02, name: "whoosh" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: SKIT_LINES[1].start + 1.6, name: "click" },
  { at: SKIT_LINES[1].start + 4.0, name: "click" },
  { at: SKIT_LINES[3].start + 0.6, name: "click" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  { at: T.leaves + 0.3, name: "swipe" },
  { at: T.sits + 0.5, name: "pop-small" },
  { at: T.quiet, name: "ding" },
  { at: T.knot, name: "swipe" },
  { at: T.whyDoes + 0.8, name: "sparkle-twinkle" },
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.parma, name: "pop" },
  { at: T.rizz, name: "camera-shutter" },
  { at: T.grabbed + 0.4, name: "ding" },
  { at: T.watched, name: "pop-small" },
  { at: T.watched + 1.0, name: "ding" },
  { at: T.called, name: "sparkle-twinkle" },
  { at: T.called + 0.6, name: "marker" },
  { at: T.humans, name: "swipe" },
  { at: T.scans, name: "pop" },
  { at: B4 + 0.02, name: "whoosh-soft" },
  { at: T.pinch + 0.2, name: "pop-small" },
  { at: T.breath + 0.2, name: "pop-small" },
  { at: T.copy, name: "swipe" },
  { at: T.face, name: "click" },
  { at: T.throat, name: "click" },
  { at: T.chest, name: "click" },
  { at: B5 + 0.02, name: "whoosh" },
  { at: T.acevedo, name: "pop" },
  { at: T.aron, name: "pop" },
  { at: T.eighteen, name: "pop" },
  { at: T.partner, name: "pop-small" },
  { at: T.strangers, name: "pop-small" },
  { at: T.scored, name: "swipe" },
  { at: T.scored + 1.4, name: "pop" },
  { at: T.partnerFace, name: "ding" },
  { at: T.partnerFace + 0.1, name: "marker" },
  { at: T.happy, name: "sparkle-twinkle" },
  { at: T.matters, name: "swipe" },
  { at: T.both, name: "pop" },
  { at: B6 + 0.02, name: "whoosh-soft" },
  { at: T.insula, name: "swipe" },
  { at: T.insula + 0.4, name: "ding" },
  { at: T.heartbeat, name: "heartbeat", len: 2.2 },
  { at: T.stomach + 0.3, name: "pop" },
  { at: T.turnInto + 0.3, name: "sparkle-twinkle" },
];
