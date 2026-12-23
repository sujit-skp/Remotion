// Story 17.1 · ACT 9 = PART 9 ("First, Ethan identifies his exact slot machines." → "…a sharp dip below baseline.")
// Claude, 2026-12-21. Part 8 ends in the hallway (act8 `Hall`, which also plays this part's hallway beats: his slot
// machines, not in a river, apps deleted, site blocker + the password note, $10 alarm clock, phone charging on the
// hallway table (Flow s25, s26), the pink brain protests, ignored, 60 s of awkward effort (Flow s27 + stopwatch), the
// prefrontal cortex catches the hand, PHASE 2 banner). Then:
//  A  HALLWAY (Hall) → DIVE through the bedroom door →
//  B  BEDROOM, DAY 2, 7:00 AM (act1 bedroom, morning look): Ethan sits up with no phone; Flow s28 framed; THE DANGER
//     ZONE; no 45-second video blast (cloud); quiet, almost heavy; host right → DIVE into the alarm clock →
//  C  THE FRICTION STRIP: three moments in frames on one wall — waiting for coffee (Flow s29), a page loading, an email
//     done; under them a dopamine line with the SCHEDULED HITS it expects; Schultz (name only: no free photo);
//     every time: the hand reaches → nothing → the line dips below BASELINE. (Part 10 continues here.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT8_END, D9A, Hall } from "./act8";
import { Pill, Screen } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { Ethan, HOST_S, INK, O, PAL, Phone } from "./lib/cast";
import { Cloud, DayChip, T } from "./lib/common";
import { FlowPic } from "./lib/flowpic";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { mkScene } from "./lib/scene";
import { BED, BedroomBack, Blanket, ETHAN_BED_Y, FEET } from "./lib/sets1";
import { HALL } from "./lib/sets8";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT8_END;
export const T9 = {
  danger: at("This is the danger zone", a0),
  survive: at("If you survive these ten days", a0),
  hardest: at("the hardest part", a0),
  day2: at("On day two, Ethan wakes up", a0),
  blasting: at("blasting his visual cortex", a0),
  instead: at("Instead of a sudden dopamine spike", a0),
  quiet: at("strangely quiet", a0),
  heavy: at("almost heavy", a0),
  firstWeek: at("During the first week", a0),
  scheduled: at("scheduled hits", a0),
  schultz: at("Wolfram Schultz's", a0),
  friction: at("tiny moment of friction", a0),
  coffee: at("waiting in line for coffee", a0),
  webpage: at("waiting for a webpage to load", a0),
  email: at("finishing an email", a0),
  reaches: at("automatically reaches for the phone", a0),
  nothing: at("finds nothing", a0),
  dip: at("registers a sharp dip below baseline", a0),
};
export const ACT9_END = mid("below baseline", "He feels restless", a0);
/** Part 10 opens on this strip. */
export const T10A = {
  restless: at("He feels restless", a0),
  annoyed: at("strangely annoyed at small things", a0),
  sneaky: at("His brain will try a sneaky trick", a0),
};

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));

// ------------------------------------------------------------------ travels
const CLOCK = { x: 410, y: 676, r: 54 } as const; // the bedside alarm clock (BedroomBack)
const DC = { from: T9.firstWeek - 0.45, to: T9.firstWeek + 0.5 };

// ================================================================== B · BEDROOM, DAY 2
const BED_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const HEADB = { x: BED.ex, y: ETHAN_BED_Y + BED.s * (-270 + 42) } as const;
const FRAME28 = { kind: "rect" as const, x: BED.frame.x, y: BED.frame.y, w: BED.frame.w, h: BED.frame.h, rx: 12 };
export const Bed9: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = ease(now, T9.danger, T9.danger + 0.4);
  const sitUp = ease(now, T9.day2 + 0.2, T9.day2 + 1.0);
  return (
    <>
      <SafeShot now={now} keys={BED_KEYS} worldW={1920} shot="rd-bed9">
        <BedroomBack clock="7:00" morning />
        <FlowPic n={28} now={now} at={D9A.to} shape={FRAME28} p={box(now, D9A.to - 0.3)} />
        <g transform={`translate(0 ${lerp(26, 0, sitUp)})`}>
          <Ethan x={BED.ex} y={ETHAN_BED_Y} scale={BED.s} sitting facing={1} expression={now > T9.quiet ? "neutral" : sitUp < 0.5 ? "asleep" : "neutral"} rightArm={-30} leftArm={20} />
        </g>
        <Blanket />
        <Cloud x={990} y={185} w={330} h={200} p={box(now, T9.blasting, T9.instead + 0.6)} from={{ x: HEADB.x + 60, y: HEADB.y - 90 }}>
          <Phone x={930} y={180} s={1.5} glow={1} />
          <T x={1045} y={172} t="45 S" size={42} c={PAL.navy} />
          <T x={1045} y={212} t="VIDEO" size={28} c={PAL.navy} />
          <Mark x={1100} y={110} kind="cross" r={24} />
        </Cloud>
        {hostO > 0.01 && <HostLive now={now} x={1780} y={FEET} scale={HOST_S} facing={-1} pose="free" rightArm={112} leftArm={22} pointer="point" mood={now > T9.quiet ? "thinking" : "happy"} opacity={hostO} />}
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="THE DANGER ZONE" p={box(now, T9.danger, T9.survive - 0.1)} size={42} fill="#fff2a8" />
        <Pill x={960} y={1005} t="SURVIVE 10 DAYS = THE HARDEST PART DONE" p={box(now, T9.survive, T9.day2 - 0.1)} size={36} />
        <DayChip t="DAY 2 · 7:00 AM" p={box(now, T9.day2)} />
        <Pill x={960} y={1005} t="NO 45-SECOND VIDEO BLAST" p={box(now, T9.blasting, T9.instead - 0.1)} size={38} />
        <Pill x={960} y={1005} t="NO SPIKE IN BED" p={box(now, T9.instead, T9.quiet - 0.1)} size={40} />
        <Pill x={960} y={1005} t="STRANGELY QUIET · ALMOST HEAVY" p={box(now, T9.quiet, DC.from)} size={38} />
      </Screen>
    </>
  );
};

// ================================================================== C · THE FRICTION STRIP
type Box = { readonly x: number; readonly y: number; readonly w: number; readonly h: number };
const PANELS: readonly Box[] = [
  { x: 110, y: 120, w: 520, h: 400 },
  { x: 700, y: 120, w: 520, h: 400 },
  { x: 1290, y: 120, w: 520, h: 400 },
];
const GRAPH = { x: 300, y: 596, w: 1320, h: 290 } as const;
const BASE = GRAPH.y + 170;
const hitX = (i: number) => GRAPH.x + GRAPH.w * [0.36, 0.62, 0.88][i];
const stripFrames = PANELS.map((p) => p);
const stripNeon = [rectProp("strip-a", PANELS[0].x - 26, PANELS[0].y - 26, PANELS[0].w + 52, PANELS[0].h + 52, 22, NEO.cyan), rectProp("strip-b", PANELS[1].x - 26, PANELS[1].y - 26, PANELS[1].w + 52, PANELS[1].h + 52, 22, NEO.gold), rectProp("strip-c", PANELS[2].x - 26, PANELS[2].y - 26, PANELS[2].w + 52, PANELS[2].h + 52, 22, NEO.pink)];
/** A small standing Ethan in a panel (panel coords), reaching for his pocket from `reach`. */
const MiniEthan: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly reach: number; readonly nothing: number }> = ({ x, y, now, reach, nothing }) => {
  const r = ease(now, reach, reach + 0.4);
  return (
    <g>
      <g transform={`translate(${now > T10A.annoyed && now < T10A.sneaky ? Math.sin(now * 30) * 2 : 0} 0)`}>
        <Ethan x={x} y={y} scale={0.95} facing={1} expression={now > T10A.annoyed ? "angry" : now > nothing ? "worried" : "neutral"} rightArm={lerp(20, -8, r)} leftArm={20} />
      </g>
      {r > 0.05 && (
        <g opacity={r * (now > nothing ? 0.5 : 1)}>
          <rect x={x + 14} y={y - 150} width={30} height={52} rx={6} fill="none" stroke={PAL.navy} strokeWidth={3} strokeDasharray="6 5" />
        </g>
      )}
      {now > nothing && <T x={x + 64} y={y - 160} t="?" size={56} c={PAL.bad} o={ease(now, nothing, nothing + 0.3)} />}
    </g>
  );
};
const PanelArt: React.FC<{ readonly i: 1 | 2; readonly now: number; readonly reach: number; readonly nothing: number }> = ({ i, now, reach, nothing }) => {
  const spin = (now * 300) % 360;
  return (
    <g>
      <rect x={0} y={0} width={520} height={400} fill={i === 1 ? "#e8ddff" : "#dff7e3"} />
      <rect x={0} y={340} width={520} height={60} fill={i === 1 ? "#b9a6e8" : "#9fd6a8"} />
      <g {...O} strokeWidth={2.4}>
        <rect x={250} y={262} width={240} height={18} rx={6} fill="#c98b5c" />
        <rect x={270} y={280} width={16} height={60} fill="#9a6440" />
        <rect x={454} y={280} width={16} height={60} fill="#9a6440" />
        <rect x={300} y={150} width={180} height={112} rx={10} fill="#2d2f45" />
        <rect x={310} y={160} width={160} height={92} rx={6} fill="#ffffff" />
      </g>
      {i === 1 ? (
        <g transform={`translate(390 206) rotate(${spin})`}>
          <path d="M 0 -26 A 26 26 0 1 1 -26 0" fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" />
        </g>
      ) : (
        <g {...O} strokeWidth={2.4}>
          <rect x={354} y={178} width={72} height={48} rx={4} fill="#fff2a8" />
          <path d="M 354 178 L 390 206 L 426 178" fill="none" />
          <T x={390} y={246} t="SENT" size={18} c={PAL.good} />
        </g>
      )}
      <MiniEthan x={150} y={340} now={now} reach={reach} nothing={nothing} />
    </g>
  );
};
const LABELS = ["WAITING FOR COFFEE", "PAGE LOADING\u2026", "EMAIL DONE"];
/** The dopamine line: flat on BASELINE; dashed "expected hit" bumps over each panel; at the dip the real line drops. */
const Graph: React.FC<{ readonly now: number; readonly p: number }> = ({ now, p }) => {
  if (p <= 0.01) return null;
  const exp = ease(now, T9.scheduled, T9.scheduled + 0.6);
  const dip = (i: number) => ease(now, T9.dip + i * 0.35, T9.dip + i * 0.35 + 0.5);
  const pts: string[] = [];
  for (let x = GRAPH.x + 40; x <= GRAPH.x + GRAPH.w - 40; x += 10) {
    let y = BASE;
    for (let i = 0; i < 3; i++) y += 90 * dip(i) * Math.exp(-(((x - hitX(i)) / 60) ** 2));
    pts.push(`${x},${y}`);
  }
  return (
    <L kind="overlay">
      <g opacity={clamp01(p * 1.6)}>
        <rect x={GRAPH.x} y={GRAPH.y} width={GRAPH.w} height={GRAPH.h} rx={22} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <T x={GRAPH.x + 40} y={GRAPH.y + 52} t="ETHAN'S DOPAMINE" size={32} c={PAL.navy} anchor="start" />
        <path d={`M ${GRAPH.x + 30} ${BASE} L ${GRAPH.x + GRAPH.w - 30} ${BASE}`} stroke="#8d99ae" strokeWidth={3} strokeDasharray="14 10" />
        <T x={GRAPH.x + 40} y={BASE - 14} t="BASELINE" size={24} c="#6b7790" anchor="start" />
        {exp > 0.01 &&
          [0, 1, 2].map((i) => (
            <g key={i} opacity={exp}>
              <path d={`M ${hitX(i) - 90} ${BASE} Q ${hitX(i)} ${BASE - 170} ${hitX(i) + 90} ${BASE}`} fill="none" stroke={PAL.teal} strokeWidth={4} strokeDasharray="10 8" />
              <T x={hitX(i)} y={BASE - 100} t="EXPECTED HIT" size={20} c={PAL.teal} />
            </g>
          ))}
        <polyline points={pts.join(" ")} fill="none" stroke={PAL.coral} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round" />
      </g>
    </L>
  );
};
const STRIP_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
export const Strip: React.FC<{ readonly now: number }> = ({ now }) => {
  const panelP = PANELS.map((_, i) => box(now, DC.to - 0.3 + i * 0.25));
  const labelP = PANELS.map((_, i) => box(now, [T9.coffee, T9.webpage, T9.email][i] - 0.2));
  const reach = T9.reaches;
  return (
    <>
      <SafeShot now={now} keys={STRIP_KEYS} worldW={1920} shot="rd-strip">
        <L kind="bg">
          <rect x={-100} y={-100} width={2120} height={FEET + 100} fill="#ffe9c7" />
          <rect x={-100} y={FEET} width={2120} height={300} fill="#e0b98c" />
          <path d={`M -100 ${FEET} L 2020 ${FEET}`} stroke={INK} strokeWidth={2.4} />
          {stripFrames.map((b, i) => (
            <rect key={i} x={b.x - 10} y={b.y - 10} width={b.w + 20} height={b.h + 20} rx={16} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
          ))}
        </L>
        <NeonGroup props={stripNeon} />
        {PANELS.map((b, i) => {
          const p = panelP[i];
          if (p <= 0.01) return null;
          return (
            <L kind="props" key={i}>
              <g opacity={clamp01(p * 1.6)}>
                {i === 0 ? (
                  <FlowPic n={29} now={now} at={DC.to - 0.3} shape={{ kind: "rect", x: b.x + b.w / 2, y: b.y + b.h / 2, w: b.w, h: b.h, rx: 6 }} capScale={1.1} captionAt="above" />
                ) : (
                  <svg x={b.x} y={b.y} width={b.w} height={b.h} viewBox="0 0 520 400" overflow="hidden">
                    <PanelArt i={i as 1 | 2} now={now} reach={reach + i * 0.25} nothing={T9.nothing + i * 0.2} />
                  </svg>
                )}
                <Pill x={b.x + b.w / 2} y={b.y + b.h + 36} t={LABELS[i]} p={labelP[i]} size={28} />
              </g>
            </L>
          );
        })}
        {now > T9.nothing && (
          <L kind="overlay">
            <T x={PANELS[0].x + PANELS[0].w / 2 + 150} y={PANELS[0].y + 120} t="?" size={80} c={PAL.bad} o={ease(now, T9.nothing, T9.nothing + 0.3)} />
          </L>
        )}
        <Graph now={now} p={box(now, T9.firstWeek + 0.6)} />
      </SafeShot>
      <Screen>
        <Pill x={960} y={1005} t="YOUR BRAIN EXPECTS ITS SCHEDULED HITS" p={box(now, T9.scheduled, T9.schultz - 0.1)} size={36} />
        <Pill x={960} y={1005} t="WOLFRAM SCHULTZ · REWARD PREDICTION ERROR" p={box(now, T9.schultz, T9.coffee - 0.1)} size={34} fill="#fff2a8" />
        <Pill x={960} y={1005} t="TINY MOMENTS OF FRICTION" p={box(now, T9.coffee, T9.reaches - 0.1)} size={38} />
        <Pill x={960} y={1005} t="REACHES FOR THE PHONE… NOTHING" p={box(now, T9.reaches, T9.dip - 0.1)} size={38} />
        <Pill x={960} y={1005} t="A SHARP DIP BELOW BASELINE" p={box(now, T9.dip, T10A.restless + 0.1)} size={40} fill="#fff2a8" />
        <Pill x={560} y={1005} t="RESTLESS" p={box(now, T10A.restless + 0.2, T10A.sneaky - 0.3)} size={42} />
        <Pill x={1110} y={1005} t="ANNOYED AT SMALL THINGS" p={box(now, T10A.annoyed, T10A.sneaky - 0.3)} size={38} fill="#fff2a8" />
      </Screen>
    </>
  );
};

// ------------------------------------------------------------------ scene list
const doorPortal = gateRect([[0, 1, 960, 540]], D9A.from, 1920, HALL.door.x, HALL.door.y, HALL.door.w, HALL.door.h, 4);
const clockPortal = gateCircle(BED_KEYS, DC.from, 1920, CLOCK.x, CLOCK.y, CLOCK.r);

export const ACT9_SCENES = [
  mkScene("rd-hall9", a0, D9A.from, Hall),
  crossScene("rd-dive-door", D9A.from, D9A.to, { outer: Hall, inner: Bed9, portal: doorPortal }),
  mkScene("rd-bed9", D9A.to, DC.from, Bed9),
  crossScene("rd-dive-clock", DC.from, DC.to, { outer: Bed9, inner: Strip, portal: clockPortal, innerBg: "#ffe9c7" }),
  mkScene("rd-strip", DC.to, ACT9_END, Strip),
];

// (the hallway cues of this part live in act8's ACT8_SFX: they play inside Hall)
export const ACT9_SFX: SfxCue[] = [
  cue(D9A.from + 0.05, "whoosh"),
  cue(T9.danger, "pop"),
  cue(T9.survive, "pop-small"),
  cue(T9.day2, "ding", 0.4),
  cue(T9.blasting, "pop-small"),
  cue(T9.instead, "click"),
  cue(T9.quiet, "whoosh-soft"),
  cue(DC.from + 0.05, "whoosh"),
  cue(T9.scheduled, "pop-small"),
  cue(T9.schultz, "pop"),
  cue(T9.coffee - 0.2, "camera-shutter", 0.6),
  cue(T9.webpage - 0.2, "pop-small"),
  cue(T9.email - 0.2, "pop-small"),
  cue(T9.reaches + 0.1, "swipe"),
  cue(T9.nothing, "pop"),
  cue(T9.dip, "power-down", 0.45),
];
