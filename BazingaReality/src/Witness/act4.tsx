// Story 17 · ACT 4 = PART 4 ("When you remember, you can use clues…" → "…the picture in your head stays exactly the same.")
// Claude, 2026-12-09.
//  join  Part 3 ends in the living room (OUTSIDE VIEW ≠ PROOF) → DIVE into the TV →
//  A  CLUES WALL: a framed memory (the bakery street) · TEXTURE / VOICE / EFFORT · USUALLY SERVE YOU WELL · the overlap
//     (REAL ∩ IMAGINED) · PICTURED ×20 vs a faint REAL MOMENT → DIVE into the memory frame ("In our bakery") →
//  B  SOURCES WALL: 1 THROUGH THE WINDOW (the master frame as you saw it: no phone anywhere) · 2 RUTH, AFTERWARDS
//     (her "…phone AGAIN?") · EASY TO SEPARATE · + A WEEK / CONVERSATIONS / A CONVINCING DRAWING (a phone drawn ALONE
//     on paper) → the frames slide together, titles turn to "?" · the cab window card: NO PHONE WAS EVER SHOWN · "?" →
//     DIVE through the cab window →
//  C  PAVEMENT (chapter: A single word gets a speedometer): Ruth asks Bea "how fast … SMASHED into my car?" · Neil:
//     SMASHED?! → TAPPED. → INTRODUCED ITSELF. · TAPPED vs SMASHED · the SMASHED chip → DIVE into the word →
//  D  1974 LAB: Elizabeth Loftus (real photo, Commons CC BY-SA 3.0, credited) + John Palmer plaque · films of accidents
//     · Flow s15 (students) · Flow s16 (the questionnaire) · HOW FAST … ___ EACH OTHER? verbs · speedometer ≈32 → ≈41
//     · Flow s17 (the needle) · the objection: nobody's memory changed? / speed is hard / round up / ANSWER ≠ PICTURE.
// Story rules: no phone in Neil's hand anywhere; the phone drawing is a drawing on paper, nobody holds it.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT3_END, ROOM_KEYS, RoomScene } from "./act3";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Bea, HOST_S, INK, Neil, O, PAL, Ruth } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NeonGroup } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { ROOM_W, TV } from "./lib/sets3";
import { BOARD4, CLUES_HOST, CLUES_W, ClueTag, CluesWall, LAB_HOST, LAB_W, Lab, MEM, PORT, SCR, SRC1, SRC2, SRC_HOST, SRC_W, SourceFrame, SourcesWall, Speedo } from "./lib/sets4";
import { AFTER, MASTER, PEOPLE_S, STREET_SIGNS, STREET_W, Street, Y, streetNeon, vanFront } from "./lib/street";
import { crossScene, gateRect } from "./lib/travel";
import { SvgImg } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT3_END;
export const T4 = {
  clues: at("When you remember, you can use clues", a0),
  texture: at("A certain texture", a0),
  voice: at("A familiar voice", a0),
  effort: at("The effort you remember", a0),
  serve: at("Those clues usually serve", a0),
  overlap: at("They can also overlap", a0),
  story20: at("A story you've pictured", a0),
  real: at("a real moment you barely noticed", a0),
  bakery: at("In our bakery", a0),
  src1: at("One is the original image", a0),
  src2: at("The other is Ruth", a0),
  separate: at("Right now you can probably separate", a0),
  week: at("Give it a week", a0),
  conv: at("a few conversations", a0),
  drawing: at("a very convincing drawing", a0),
  harder: at("that job gets harder", a0),
  notShown: at("Which is why I haven't shown", a0),
  anyway: at("Did you picture one anyway", a0),
  pavement: at("Back on the pavement", a0),
  asks: at("She asks Bee how fast", a0),
  smashed: at("smashed into her car", a0),
  objects: at("Neil objects", a0),
  forms: at("filling in forms", a0),
  tapped: at("He would prefer tapped", a0),
  introduced: at("introduced itself", a0),
  disagree: at("They have a real disagreement", a0),
  reason: at("a surprisingly good reason", a0),
  verb: at("fight over the verb", a0),
  y1974: at("In nineteen seventy-four", a0),
  loftus: at("Elizabeth Loftus", a0),
  palmer: at("John Palmer", a0),
  films: at("films of traffic accidents", a0),
  first45: at("In the first, forty-five students", a0),
  tucked: at("Tucked into those questions", a0),
  changed: at("The researchers changed a word", a0),
  smashing: at("cars smashing into each other", a0),
  others: at("Others got hitting", a0),
  gentlest: at("the gentlest sounding version", a0),
  mph32: at("thirty-two miles an hour", a0),
  smashed41: at("For smashed, the average", a0),
  speedo: at("Imagine a speedometer", a0),
  objection: at("a perfectly sensible objection", a0),
  nobody: at("Maybe nobody's memory changed", a0),
  hard: at("Estimating speed from a film is hard", a0),
  roundup: at("round your guess up", a0),
  wording: at("The wording could change", a0),
  same: at("stays exactly the same", a0),
};
export const ACT4_END = mid("stays exactly the same", "So the researchers", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const GRAPHITE = "#4f5563";
const RED = "#e0402f";

// ------------------------------------------------------------------ travel windows
const K0 = { from: ACT3_END, to: ACT3_END + 0.9 }; // into the TV → the clues wall
const K1 = { from: T4.bakery - 0.35, to: T4.bakery + 0.55 }; // into the memory frame → the sources wall
const K2 = { from: T4.pavement - 0.4, to: T4.pavement + 0.5 }; // through the cab window → the pavement
const K3 = { from: T4.verb + 0.35, to: T4.verb + 1.25 }; // into the word SMASHED → 1974

// ================================================================== A · CLUES
const CLUES_KEYS: readonly CamKey[] = [[K0.to, 1.0, 960, 540]];
const MemoryPic: React.FC = () => <Street s={MASTER(2.4)} now={0} />;
const VENN = { x: 1230, y: 440, r: 190, d: 125 } as const;

const IconTexture: React.FC = () => (
  <g>
    <rect x={-22} y={-22} width={44} height={44} rx={6} fill="#f4a261" stroke={INK} strokeWidth={2} />
    <path d="M -22 -8 L -8 -22 M -22 6 L 6 -22 M -22 20 L 20 -22 M -8 22 L 22 -8 M 6 22 L 22 6" stroke={INK} strokeWidth={2} />
  </g>
);
const IconVoice: React.FC = () => (
  <g>
    <path d="M -20 -8 L -8 -8 L 6 -20 L 6 20 L -8 8 L -20 8 Z" fill="#3b6fd8" stroke={INK} strokeWidth={2} />
    <path d="M 12 -10 Q 20 0 12 10 M 18 -18 Q 32 0 18 18" fill="none" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
  </g>
);
const IconEffort: React.FC = () => (
  <g>
    <path d="M -14 18 L 10 -22 L 20 -16 L -4 24 Z" fill="#ffd166" stroke={INK} strokeWidth={2} />
    <path d="M -22 -6 Q -28 4 -22 10 Q -16 4 -22 -6 Z" fill="#7fd1f5" stroke={INK} strokeWidth={1.6} />
  </g>
);

const CluesScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const tagsO = 1 - ease(now, T4.overlap - 0.2, T4.overlap + 0.2);
  const venn = box(now, T4.overlap, T4.story20 - 0.1);
  const slide = ease(now, T4.overlap + 0.3, T4.overlap + 1.1);
  const big = box(now, T4.story20 + 0.3, 1e9);
  const faint = box(now, T4.real, 1e9);
  return (
    <>
      <SafeShot now={now} keys={CLUES_KEYS} worldW={CLUES_W} shot="tw-clues">
        <CluesWall memory={<MemoryPic />}>
          <ClueTag x={900} y={300} t="TEXTURE" p={pop(now, T4.texture)} o={tagsO} icon={<IconTexture />} />
          <ClueTag x={900} y={440} t="A FAMILIAR VOICE" p={pop(now, T4.voice)} o={tagsO} icon={<IconVoice />} />
          <ClueTag x={900} y={580} t="EFFORT" p={pop(now, T4.effort)} o={tagsO} icon={<IconEffort />} />
          {venn > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, venn * 1.6)}>
                <circle cx={VENN.x - lerp(260, VENN.d, slide)} cy={VENN.y} r={VENN.r} fill="#3b6fd8" opacity={0.55} stroke={INK} strokeWidth={3} />
                <circle cx={VENN.x + lerp(260, VENN.d, slide)} cy={VENN.y} r={VENN.r} fill="#f4a261" opacity={0.6} stroke={INK} strokeWidth={3} />
                <T x={VENN.x - lerp(260, VENN.d, slide) - 60} y={VENN.y + 12} t="REAL" size={36} c={PAL.navy} />
                <T x={VENN.x + lerp(260, VENN.d, slide) + 60} y={VENN.y + 12} t="IMAGINED" size={34} c={PAL.navy} />
                <T x={VENN.x} y={VENN.y + 22} t="?" size={64} c="#ffffff" o={slide} />
              </g>
            </L>
          )}
          {big > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(1120 430) scale(${Math.min(1.04, big)})`} opacity={Math.min(1, big * 1.6)}>
                <rect x={-230} y={-190} width={460} height={340} rx={22} fill="#fffaf0" {...O} strokeWidth={3} />
                <rect x={-200} y={-160} width={400} height={230} rx={14} fill="#bfe3f5" stroke={INK} strokeWidth={2} />
                <rect x={-150} y={-60} width={210} height={110} rx={12} fill="#3b6fd8" {...O} strokeWidth={2.4} />
                <path d="M 60 50 L 60 -40 L 120 -40 L 150 10 L 150 50 Z" fill="#3b6fd8" {...O} strokeWidth={2.4} />
                <circle cx={-100} cy={52} r={22} fill="#2b2d33" />
                <circle cx={110} cy={52} r={22} fill="#2b2d33" />
                <T x={0} y={122} t="PICTURED 20 TIMES" size={34} c={PAL.navy} />
                <circle cx={190} cy={-170} r={44} fill="#e0601f" stroke={INK} strokeWidth={2.4} />
                <T x={190} y={-158} t="×20" size={34} c="#ffffff" />
              </g>
            </L>
          )}
          {faint > 0.01 && (
            <L kind="overlay">
              <g transform="translate(1560 470)" opacity={Math.min(1, faint * 1.6) * 0.75}>
                <rect x={-130} y={-120} width={260} height={230} rx={16} fill="#ffffff" stroke="#9aa3ad" strokeWidth={2.4} strokeDasharray="10 8" />
                <rect x={-100} y={-90} width={200} height={110} rx={8} fill="#e6eef3" stroke="#b9c2cc" strokeWidth={2} />
                <circle cx={0} cy={-35} r={18} fill="#cfd8df" stroke="none" />
                <T x={0} y={62} t="REAL MOMENT" size={30} c="#7b8794" />
                <T x={0} y={96} t="(BARELY NOTICED)" size={24} c="#7b8794" />
              </g>
            </L>
          )}
          <HostLive now={now} x={CLUES_HOST.x} y={CLUES_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" />
        </CluesWall>
      </SafeShot>
      <Pill x={960} y={96} t="CLUES" p={box(now, T4.clues + 0.2, T4.serve)} size={46} fill="#eef7ee" />
      <Pill x={960} y={1000} t="USUALLY THEY SERVE YOU WELL" p={box(now, T4.serve, T4.overlap)} fill="#dde8f7" />
      <Pill x={960} y={96} t="THEY CAN OVERLAP" p={box(now, T4.overlap + 0.2, T4.story20)} fill="#fff1d6" />
      <Pill x={960} y={96} t="EASIER TO RECALL: THE ONE YOU PICTURED" p={box(now, T4.real + 0.4, K1.from)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== B · SOURCES
const SRC_KEYS: readonly CamKey[] = [[K1.to, 1.0, 960, 540]];
const CABCARD = { x: 680, y: 210, w: 560, h: 360 } as const; // the cab window card (top-left)
const SRC1_IN = K1.to - 0.1; // the first frame is up as we arrive (no empty wall)
const T_SRC = 3.0; // master time of the original glimpse (the van passing the bakery window, before anything happens)
const CHIPS4 = [
  { x: 380, t: "+ 1 WEEK", at: T4.week },
  { x: 900, t: "CONVERSATIONS", at: T4.conv },
  { x: 1420, t: "A CONVINCING DRAWING", at: T4.drawing },
] as const;

const IconCalendar: React.FC = () => (
  <g>
    <rect x={-24} y={-20} width={48} height={44} rx={6} fill="#ffffff" stroke={INK} strokeWidth={2} />
    <rect x={-24} y={-20} width={48} height={14} rx={6} fill={RED} stroke={INK} strokeWidth={2} />
    <T x={0} y={18} t="7" size={22} c={PAL.navy} />
  </g>
);
const IconBubbles: React.FC = () => (
  <g>
    <rect x={-28} y={-22} width={36} height={24} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2} />
    <rect x={-6} y={-4} width={36} height={24} rx={8} fill="#fff1d6" stroke={INK} strokeWidth={2} />
  </g>
);
/** A phone drawn on paper — nobody holds it. */
const PhoneSketch: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-26} y={-26} width={52} height={52} rx={4} fill="#fffaf0" stroke="#c9ccd2" strokeWidth={1.6} />
    <rect x={-11} y={-20} width={22} height={40} rx={5} fill="none" stroke={GRAPHITE} strokeWidth={2.6} />
    <path d="M -6 -14 L 6 -14 M -6 -8 L 4 -8" stroke={GRAPHITE} strokeWidth={1.8} />
    <circle cx={0} cy={14} r={2.4} fill={GRAPHITE} />
  </g>
);

const SourcesScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = ease(now, T4.harder - 0.2, T4.harder + 1.0);
  const framesO = 1 - ease(now, T4.notShown - 0.2, T4.notShown + 0.2);
  const cab = box(now, T4.notShown, 1e9);
  const vf = vanFront(T_SRC);
  return (
    <>
      <SafeShot now={now} keys={SRC_KEYS} worldW={SRC_W} shot="tw-sources">
        <SourcesWall neon1={Math.min(pop(now, SRC1_IN), framesO)} neon2={Math.min(pop(now, T4.src2), framesO)}>
          {framesO > 0.01 && (
            <g opacity={framesO}>
              <SourceFrame r={SRC1} title="1 · THROUGH THE WINDOW" c="#3b6fd8" p={pop(now, SRC1_IN)} dx={230 * k} titleO={1 - k}>
                <svg x={SRC1.x} y={SRC1.y} width={SRC1.w} height={SRC1.h} viewBox={`${vf - 560} 400 ${1.684 * 470} 470`} preserveAspectRatio="xMidYMid slice">
                  <Street s={MASTER(T_SRC)} now={0} />
                </svg>
              </SourceFrame>
              <SourceFrame r={SRC2} title="2 · RUTH, AFTERWARDS" c="#e0601f" p={pop(now, T4.src2)} dx={-230 * k} titleO={1 - k}>
                <rect x={SRC2.x} y={SRC2.y} width={SRC2.w} height={SRC2.h} fill="#dfeee6" stroke="none" />
                <Ruth x={SRC2.x + 170} y={SRC2.y + SRC2.h + 40} scale={1.05} facing={1} expression="angry" />
                <Speech x={SRC2.x + 430} y={SRC2.y + 110} lines={["…phone AGAIN?"]} tx={SRC2.x + 230} ty={SRC2.y + 150} p={1} size={36} />
              </SourceFrame>
            </g>
          )}
          {/* a week, conversations, a convincing drawing */}
          {CHIPS4.map((c, i) => {
            const p = box(now, c.at, T4.notShown);
            return p > 0.01 ? (
              <L key={c.t} kind="overlay">
                <g transform={`translate(${c.x} 730) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.6)}>
                  <rect x={-230} y={-44} width={460} height={88} rx={18} fill="#ffffff" {...O} strokeWidth={2.6} />
                  <g transform="translate(-180 0)">{i === 0 ? <IconCalendar /> : i === 1 ? <IconBubbles /> : <PhoneSketch s={1.2} />}</g>
                  <T x={-130} y={12} t={c.t} size={i === 2 ? 30 : 34} c={PAL.navy} anchor="start" />
                </g>
              </L>
            ) : null;
          })}
          {/* the cab window as the cartoon showed it: tinted silhouette, no phone ever shown */}
          {cab > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${CABCARD.x + CABCARD.w / 2} ${CABCARD.y + CABCARD.h / 2}) scale(${Math.min(1.04, cab)}) translate(${-(CABCARD.x + CABCARD.w / 2)} ${-(CABCARD.y + CABCARD.h / 2)})`} opacity={Math.min(1, cab * 1.6)}>
                <rect x={CABCARD.x - 16} y={CABCARD.y - 16} width={CABCARD.w + 32} height={CABCARD.h + 32} rx={18} fill="#3b6fd8" {...O} strokeWidth={3} />
                <rect x={CABCARD.x} y={CABCARD.y} width={CABCARD.w} height={CABCARD.h} rx={12} fill="#a9cfe6" stroke={INK} strokeWidth={2.4} />
                <g opacity={0.6}>
                  <circle cx={CABCARD.x + 280} cy={CABCARD.y + 170} r={92} fill="#33415c" />
                  <path d={`M ${CABCARD.x + 180} ${CABCARD.y + 120} Q ${CABCARD.x + 280} ${CABCARD.y + 20} ${CABCARD.x + 380} ${CABCARD.y + 120} Z`} fill="#22304a" />
                  <path d={`M ${CABCARD.x + 140} ${CABCARD.y + CABCARD.h} Q ${CABCARD.x + 280} ${CABCARD.y + 250} ${CABCARD.x + 420} ${CABCARD.y + CABCARD.h} Z`} fill="#33415c" />
                </g>
                <path d={`M ${CABCARD.x + 30} ${CABCARD.y + 60} L ${CABCARD.x + 180} ${CABCARD.y + 34} M ${CABCARD.x + 40} ${CABCARD.y + 100} L ${CABCARD.x + 250} ${CABCARD.y + 64}`} stroke="#ffffff" strokeWidth={8} opacity={0.55} strokeLinecap="round" />
                {now > T4.anyway - 0.1 && (
                  <g opacity={ease(now, T4.anyway - 0.1, T4.anyway + 0.3)}>
                    <circle cx={CABCARD.x + CABCARD.w - 70} cy={CABCARD.y + 70} r={50} fill="#ffffff" stroke="#e0601f" strokeWidth={5} />
                    <T x={CABCARD.x + CABCARD.w - 70} y={CABCARD.y + 96} t="?" size={72} c="#e0601f" />
                  </g>
                )}
              </g>
            </L>
          )}
          <HostLive now={now} x={SRC_HOST.x} y={SRC_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T4.anyway ? "surprised" : "happy"} />
        </SourcesWall>
      </SafeShot>
      <Pill x={960} y={96} t="TWO SOURCES FOR “PHONE”" p={box(now, K1.to, T4.separate)} fill="#fff1d6" />
      <Pill x={960} y={96} t="EASY TO SEPARATE — TODAY" p={box(now, T4.separate + 0.2, T4.week)} fill="#eef7ee" />
      <Pill x={960} y={96} t="THE JOB GETS HARDER" p={box(now, T4.harder, T4.notShown)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="NO PHONE WAS EVER SHOWN" p={box(now, T4.notShown + 0.3, T4.anyway)} fill="#dde8f7" />
      <Pill x={960} y={96} t="DID YOU PICTURE ONE ANYWAY?" p={box(now, T4.anyway + 0.2, K2.from)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== C · THE PAVEMENT (chapter)
const PAVE_KEYS: readonly CamKey[] = [[K2.to, 1.0, 960, 540]];
const P_RUTH = 1150;
const P_BEA = 1290;
const P_NEIL = 540;
const STREET4_NEON = streetNeon(STREET_SIGNS);
const VS = { tapped: { x: 640, y: 130 }, smashed: { x: 1280, y: 130 } } as const; // in the sky band (clear of everyone)
const CHIP_SMASH = { w: 420, h: 120 } as const;

const PavementScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const neilLine = now < T4.tapped ? ["SMASHED?!"] : now < T4.introduced ? ["TAPPED."] : ["INTRODUCED ITSELF."];
  const neilP = box(now, T4.objects, T4.disagree);
  const vs = box(now, T4.disagree + 0.35, 1e9); // after Neil's bubble has gone
  const toCentre = ease(now, T4.reason, T4.reason + 0.8);
  const smashX = lerp(VS.smashed.x, 960, toCentre);
  const people = (
    <>
      <Ruth x={P_RUTH} y={Y.pave + 30} scale={PEOPLE_S} facing={1} expression={now > T4.objects ? "angry" : "worried"} />
      <Bea x={P_BEA} y={Y.pave + 30} scale={PEOPLE_S} facing={-1} expression="worried" />
    </>
  );
  return (
    <>
      <SafeShot now={now} keys={PAVE_KEYS} worldW={STREET_W} shot="tw-pavement">
        <Street
          s={AFTER}
          now={now}
          o={{ neon: false, bea: false, vic: null, pave: people, van: { driver: false }, front: <Neil x={P_NEIL} y={Y.near + 30} scale={0.9} facing={1} expression={now > T4.objects ? "shock" : "worried"} /> }}
        />
        <NeonGroup props={STREET4_NEON} />
        <Speech x={1330} y={160} lines={["How fast was it going when", "it SMASHED into my car?"]} tx={P_RUTH + 20} ty={Y.pave - 0.8 * 300} p={box(now, T4.asks, T4.objects + 0.3)} size={32} />
        <Speech x={790} y={170} lines={neilLine} tx={P_NEIL + 30} ty={Y.near + 30 - 0.9 * 330} p={neilP} size={40} />
        {vs > 0.01 && (
          <L kind="overlay">
            <g opacity={Math.min(1, vs * 1.6)}>
              <g opacity={1 - toCentre}>
                <rect x={VS.tapped.x - 170} y={VS.tapped.y - 50} width={340} height={100} rx={20} fill="#dde8f7" stroke="#3b6fd8" strokeWidth={4} />
                <T x={VS.tapped.x} y={VS.tapped.y + 16} t="TAPPED" size={50} c="#2f5bb5" />
                <T x={960} y={VS.tapped.y + 16} t="VS" size={44} c={PAL.navy} />
              </g>
              <rect x={smashX - CHIP_SMASH.w / 2} y={VS.smashed.y - CHIP_SMASH.h / 2} width={CHIP_SMASH.w} height={CHIP_SMASH.h} rx={22} fill="#ffe1dc" stroke={RED} strokeWidth={5} />
              <T x={smashX} y={VS.smashed.y + 22} t="SMASHED" size={64} c="#c0392b" />
            </g>
          </L>
        )}
      </SafeShot>
      <Pill x={960} y={96} t="BACK ON THE PAVEMENT" p={box(now, K2.to, T4.asks)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="AN AFTERNOON OF FORMS" p={box(now, T4.forms, T4.tapped)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="A REAL DISAGREEMENT" p={box(now, T4.disagree + 0.3, T4.reason)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="A GOOD REASON TO FIGHT OVER A VERB" p={box(now, T4.reason + 0.3, K3.from)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== D · 1974
export const LAB_KEYS: readonly CamKey[] = [
  [K3.to, 1.0, 960, 540],
  [T4.first45 - 0.4, 1.0, 960, 540],
  [T4.first45 + 0.5, 1.7, 960, 360], // the screen alone (portrait, board, host out of frame)
  [T4.changed - 0.3, 1.7, 960, 360],
  [T4.changed + 0.5, 1.0, 960, 540],
  [T4.gentlest - 0.3, 1.0, 960, 540],
  [T4.gentlest + 0.5, 1.7, 960, 360],
  [T4.objection - 0.3, 1.7, 960, 360],
  [T4.objection + 0.5, 1.0, 960, 540],
  [T4.nobody - 0.2, 1.0, 960, 540],
  [T4.nobody + 0.6, 1.7, 960, 360],
];
const FLOW_STUDENTS = flowMedia(15);
const FLOW_FORM = flowMedia(16);
const FLOW_NEEDLE = flowMedia(17);
const LOFTUS = "archive/tw/loftus-tam9-2011.jpg";
const VERBS = [
  { t: "SMASHED", at: T4.smashing },
  { t: "HIT", at: T4.others },
  { t: "COLLIDED", at: T4.others + 0.5 },
  { t: "BUMPED", at: T4.others + 1.0 },
  { t: "CONTACTED", at: T4.others + 1.5 },
] as const;
const SCX = SCR.x + SCR.w / 2;
const SCY = SCR.y + SCR.h / 2;
const scrShape = { kind: "rect" as const, x: SCX, y: SCY, w: SCR.w, h: SCR.h, rx: 2 };

export const LabScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const zoomed = (a: number, b: number) => ease(now, a - 0.3, a + 0.2) * (1 - ease(now, b - 0.3, b + 0.2));
  const hostO = 1 - Math.max(zoomed(T4.first45 + 0.2, T4.changed + 0.2), zoomed(T4.gentlest + 0.2, T4.objection + 0.2), ease(now, T4.nobody, T4.nobody + 0.4));
  const blankVerb = now < T4.smashing ? "______" : VERBS.reduce((v, x) => (now >= x.at ? x.t : v), "SMASHED");
  // needle: 0 → ≈32 (contacted) → ≈41 (smashed)
  const mph = lerp(0, 32, ease(now, T4.mph32 - 0.6, T4.mph32 + 0.4)) + 9 * ease(now, T4.smashed41 + 0.4, T4.smashed41 + 1.4);
  const clipEnd = Math.min(T4.objection - 0.1, T4.speedo - 0.2 + 7.3);
  let screen: React.ReactNode = null;
  if (now < T4.first45 - 0.3) {
    screen = (
      <g>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#ffffff" stroke="none" />
        <T x={SCX} y={SCR.y + 110} t="1974" size={56} c="#c0501a" />
        <T x={SCX} y={SCR.y + 190} t="LOFTUS & PALMER" size={50} c={PAL.navy} o={ease(now, T4.loftus, T4.loftus + 0.4)} />
        <T x={SCX} y={SCR.y + 270} t="FILMS OF TRAFFIC ACCIDENTS" size={36} c={GRAPHITE} o={ease(now, T4.films, T4.films + 0.4)} />
      </g>
    );
  } else if (FLOW_STUDENTS && now > T4.first45 - 0.3 && now < T4.tucked + 0.2) {
    screen = <MaskedClip now={now} at={T4.first45} src={FLOW_STUDENTS} shape={scrShape} rim="#ffffff" capScale={1.4} p={box(now, T4.first45 - 0.3, T4.tucked - 0.1)} />;
  } else if (FLOW_FORM && now > T4.tucked - 0.2 && now < T4.changed + 0.2) {
    screen = <MaskedClip now={now} at={T4.tucked} src={FLOW_FORM} shape={scrShape} rim="#ffffff" capScale={1.4} p={box(now, T4.tucked - 0.2, T4.changed - 0.1)} />;
  } else if (now > T4.changed - 0.1 && now < T4.gentlest + 0.2) {
    screen = (
      <g opacity={ease(now, T4.changed - 0.1, T4.changed + 0.3) * (1 - ease(now, T4.gentlest - 0.1, T4.gentlest + 0.2))}>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#ffffff" stroke="none" />
        <T x={SCX} y={SCR.y + 110} t="HOW FAST WERE THE CARS" size={40} c={PAL.navy} />
        <T x={SCX} y={SCR.y + 170} t="GOING WHEN THEY" size={40} c={PAL.navy} />
        <rect x={SCX - 170} y={SCR.y + 195} width={340} height={70} rx={12} fill={now >= T4.smashing ? "#ffe1dc" : "#f1f3f5"} stroke={now >= T4.smashing ? RED : "#9aa3ad"} strokeWidth={3} />
        <T x={SCX} y={SCR.y + 245} t={blankVerb} size={44} c={now >= T4.smashing ? "#c0392b" : GRAPHITE} />
        <T x={SCX} y={SCR.y + 320} t="EACH OTHER?" size={40} c={PAL.navy} />
      </g>
    );
  } else if (now > T4.gentlest - 0.2 && now < T4.speedo + 0.2) {
    screen = (
      <g opacity={ease(now, T4.gentlest - 0.2, T4.gentlest + 0.2)}>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#ffffff" stroke="none" />
        <Speedo
          x={SCX}
          y={SCY + 14}
          r={140}
          mph={mph}
          marks={[
            { v: 32, t: "c", c: "#3b6fd8", o: ease(now, T4.mph32, T4.mph32 + 0.3) },
            { v: 41, t: "s", c: RED, o: ease(now, T4.smashed41 + 0.8, T4.smashed41 + 1.1) },
          ]}
        />
        <g opacity={ease(now, T4.mph32, T4.mph32 + 0.3)}>
          <T x={SCR.x + 85} y={SCR.y + 150} t="CONTACTED" size={28} c="#2f5bb5" />
          <T x={SCR.x + 85} y={SCR.y + 200} t="≈ 32" size={44} c="#2f5bb5" />
        </g>
        <g opacity={ease(now, T4.smashed41 + 0.8, T4.smashed41 + 1.1)}>
          <T x={SCR.x + SCR.w - 85} y={SCR.y + 150} t="SMASHED" size={28} c="#c0392b" />
          <T x={SCR.x + SCR.w - 85} y={SCR.y + 200} t="≈ 41" size={44} c="#c0392b" />
        </g>
      </g>
    );
  } else if (FLOW_NEEDLE && now > T4.speedo - 0.3 && now < clipEnd + 0.15) {
    screen = <MaskedClip now={now} at={T4.speedo - 0.2} src={FLOW_NEEDLE} shape={scrShape} rim="#ffffff" capScale={1.4} p={box(now, T4.speedo - 0.3, clipEnd - 0.2)} />;
  } else if (now > clipEnd && now < T4.nobody - 0.2) {
    screen = (
      <g>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#ffffff" stroke="none" />
        <T x={SCX} y={SCY + 20} t="AN OBJECTION?" size={60} c={PAL.navy} o={ease(now, clipEnd, clipEnd + 0.3)} />
      </g>
    );
  } else if (now > T4.nobody - 0.2) {
    const rows = [
      { t: "NOBODY'S MEMORY CHANGED?", at: T4.nobody },
      { t: "SPEED IS HARD TO JUDGE", at: T4.hard },
      { t: "SO YOU ROUND UP A BIT", at: T4.roundup },
    ];
    const two = ease(now, T4.wording - 0.1, T4.wording + 0.4);
    screen = (
      <g>
        <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#ffffff" stroke="none" />
        <g opacity={1 - two}>
          {rows.map((r, i) =>
            now > r.at - 0.1 ? (
              <g key={r.t} opacity={ease(now, r.at - 0.1, r.at + 0.3)}>
                <circle cx={SCR.x + 60} cy={SCR.y + 90 + i * 100} r={20} fill="#e0601f" stroke={INK} strokeWidth={2} />
                <T x={SCR.x + 60} y={SCR.y + 99 + i * 100} t={String(i + 1)} size={24} c="#ffffff" />
                <T x={SCR.x + 100} y={SCR.y + 102 + i * 100} t={r.t} size={36} c={PAL.navy} anchor="start" />
              </g>
            ) : null,
          )}
        </g>
        {two > 0.01 && (
          <g opacity={two}>
            <T x={SCR.x + 160} y={SCR.y + 70} t="THE ANSWER" size={34} c={PAL.navy} />
            <T x={SCR.x + 160} y={SCR.y + 200} t="32 → 41" size={56} c="#c0392b" />
            <T x={SCR.x + SCR.w - 160} y={SCR.y + 70} t="THE PICTURE" size={34} c={PAL.navy} />
            <rect x={SCR.x + SCR.w - 270} y={SCR.y + 110} width={220} height={140} rx={10} fill="#bfe3f5" stroke={INK} strokeWidth={2} />
            <rect x={SCR.x + SCR.w - 240} y={SCR.y + 170} width={110} height={56} rx={8} fill="#3b6fd8" stroke={INK} strokeWidth={2} />
            <rect x={SCR.x + SCR.w - 125} y={SCR.y + 188} width={60} height={38} rx={8} fill="#c7ccd4" stroke={INK} strokeWidth={2} />
            <T x={SCR.x + SCR.w - 160} y={SCR.y + 305} t="EXACTLY THE SAME?" size={30} c={GRAPHITE} o={ease(now, T4.same - 0.1, T4.same + 0.3)} />
            <path d={`M ${SCX} ${SCR.y + 60} L ${SCX} ${SCR.y + SCR.h - 40}`} stroke="#c9ccd2" strokeWidth={3} />
          </g>
        )}
      </g>
    );
  }
  const portrait = <SvgImg src={LOFTUS} x={PORT.x} y={PORT.y} w={PORT.w} h={PORT.h} fit="slice" />;
  const board = (
    <g>
      {VERBS.map((v, i) =>
        now > v.at - 0.1 ? (
          <g key={v.t} opacity={ease(now, v.at - 0.1, v.at + 0.25)}>
            <T x={BOARD4.x + BOARD4.w / 2} y={BOARD4.y + 70 + i * 78} t={v.t} size={34} c={i === 0 ? "#ffd0c8" : i === 4 ? "#cfe0ff" : "#f1f3f5"} />
          </g>
        ) : null,
      )}
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={LAB_KEYS} worldW={LAB_W} shot="tw-lab">
        <Lab portrait={portrait} screen={screen} board={board}>
          {/* name plates + the photo credit (real photo first: Commons, CC BY-SA 3.0) */}
          <g opacity={ease(now, T4.loftus - 0.1, T4.loftus + 0.3)}>
            <rect x={PORT.x - 40} y={PORT.y + PORT.h + 30} width={PORT.w + 80} height={56} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
            <T x={PORT.x + PORT.w / 2} y={PORT.y + PORT.h + 70} t="ELIZABETH LOFTUS" size={30} c={PAL.navy} />
            <T x={PORT.x + PORT.w / 2} y={PORT.y + PORT.h + 112} t="Photo: BDEngler, CC BY-SA 3.0" size={22} c={GRAPHITE} />
            <T x={PORT.x + PORT.w / 2} y={PORT.y + PORT.h + 136} t="Wikimedia Commons (2011)" size={22} c={GRAPHITE} />
          </g>
          <g opacity={ease(now, T4.palmer - 0.1, T4.palmer + 0.3)}>
            <rect x={PORT.x - 40} y={PORT.y + PORT.h + 160} width={PORT.w + 80} height={56} rx={10} fill="#fffaf0" stroke={INK} strokeWidth={2} />
            <T x={PORT.x + PORT.w / 2} y={PORT.y + PORT.h + 200} t="& JOHN PALMER" size={30} c={PAL.navy} />
          </g>
          <HostLive now={now} x={LAB_HOST.x + 140} y={LAB_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T4.objection && now < T4.nobody ? "surprised" : "happy"} opacity={hostO} />
        </Lab>
      </SafeShot>
      <Pill x={960} y={96} t="45 STUDENTS · FILMS OF CRASHES" p={box(now, T4.first45 + 0.4, T4.tucked)} fill="#fff1d6" />
      <Pill x={960} y={96} t="A SPEED QUESTION, TUCKED IN" p={box(now, T4.tucked + 0.3, T4.changed)} fill="#eef7ee" />
      <Pill x={960} y={80} t="ONE WORD CHANGED" p={box(now, T4.changed + 0.3, T4.gentlest)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="ONE WORD · ≈ 9 MPH" p={box(now, T4.speedo + 0.3, T4.objection)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="A SENSIBLE OBJECTION" p={box(now, T4.objection + 0.2, T4.nobody + 0.4)} fill="#e9def5" />
      <Pill x={960} y={96} t="THE ANSWER ≠ THE PICTURE?" p={box(now, T4.wording + 0.4, 1e9)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const tvPortal = gateRect(ROOM_KEYS, K0.from, ROOM_W, TV.x, TV.y, TV.w, TV.h, 14);
const memPortal = gateRect(CLUES_KEYS, K1.from, CLUES_W, MEM.x, MEM.y, MEM.w, MEM.h);
const cabPortal = gateRect(SRC_KEYS, K2.from, SRC_W, CABCARD.x, CABCARD.y, CABCARD.w, CABCARD.h, 12);
const wordPortal = gateRect(PAVE_KEYS, K3.from, STREET_W, 960 - CHIP_SMASH.w / 2, VS.smashed.y - CHIP_SMASH.h / 2, CHIP_SMASH.w, CHIP_SMASH.h, 22);

export const ACT4_SCENES = [
  crossScene("tw-dive-tv", K0.from, K0.to, { outer: RoomScene, inner: CluesScene, portal: tvPortal }),
  mkScene("tw-clues", K0.to, K1.from, CluesScene),
  crossScene("tw-dive-memory", K1.from, K1.to, { outer: CluesScene, inner: SourcesScene, portal: memPortal }),
  mkScene("tw-sources", K1.to, K2.from, SourcesScene),
  crossScene("tw-dive-cab", K2.from, K2.to, { outer: SourcesScene, inner: PavementScene, portal: cabPortal }),
  mkScene("tw-pavement", K2.to, K3.from, PavementScene),
  crossScene("tw-dive-word", K3.from, K3.to, { outer: PavementScene, inner: LabScene, portal: wordPortal }),
  mkScene("tw-lab", K3.to, ACT4_END, LabScene),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5), other cues at file level
export const ACT4_SFX: SfxCue[] = [
  cue(K0.from + 0.1, "whoosh"),
  cue(T4.texture, "pop-small"),
  cue(T4.voice, "pop-small"),
  cue(T4.effort, "pop-small"),
  cue(T4.serve, "ding", 0.35),
  cue(T4.overlap + 0.3, "swipe"),
  cue(T4.story20 + 0.3, "pop"),
  cue(T4.real, "click"),
  cue(K1.from + 0.1, "whoosh"),
  cue(T4.src1, "pop"),
  cue(T4.src2, "pop"),
  cue(T4.separate, "ding", 0.35),
  cue(T4.week, "click"),
  cue(T4.conv, "pop-small"),
  cue(T4.drawing, "marker"),
  cue(T4.harder, "swipe"),
  cue(T4.notShown, "pop"),
  cue(T4.anyway, "pop-small"),
  cue(K2.from + 0.1, "whoosh"),
  cue(T4.pavement, "swipe"),
  cue(T4.asks, "pop"),
  cue(T4.objects, "pop"),
  cue(T4.forms, "click"),
  cue(T4.tapped, "pop-small"),
  cue(T4.introduced, "pop-small"),
  cue(T4.disagree, "swipe"),
  cue(T4.reason, "ding", 0.35),
  cue(K3.from + 0.1, "whoosh"),
  cue(T4.y1974, "pop"),
  cue(T4.loftus, "click"),
  cue(T4.palmer, "click"),
  cue(T4.first45, "whoosh-soft"),
  cue(T4.tucked, "swipe"),
  cue(T4.changed, "pop"),
  cue(T4.smashing, "pop"),
  cue(T4.others, "click"),
  cue(T4.others + 1.0, "click"),
  cue(T4.gentlest, "whoosh-soft"),
  cue(T4.mph32, "ding", 0.35),
  cue(T4.smashed41 + 0.4, "swipe"),
  cue(T4.speedo, "sparkle-twinkle", 0.5),
  cue(T4.objection, "pop"),
  cue(T4.nobody + 0.3, "marker"),
  cue(T4.hard, "marker"),
  cue(T4.roundup, "marker"),
  cue(T4.wording, "swipe"),
];

