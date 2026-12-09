// Story 17 · ACT 3 = PART 3 ("Think about everything you knew about the van…" → "…whether the sandwich incident really
// happened."). Claude, 2026-12-09. Story 16 pattern: every line its own picture on its words; places change through gateways.
//  join  Part 2 ends on blank cream paper with only the cab window + door of the impact frame showing, a pencil drawing
//        the top of a steering wheel on the door → the same frame continues:
//  A  PAPER CUTAWAY: pull back; the pencil completes what you know without seeing it — steering wheel, seat under the
//     driver silhouette, brake pedal (cream lines on the door), the bonnet (graphite on the paper) → Flow s9 (six men
//     turning a crank) · INFERRED tags · YOU FILL IN THE GAPS (host) · the two-second glimpse: Flow s10 in a frame where
//     the bakery window is ✓ "delivery driver slowing down" ✗ "blue rectangle getting bigger" → DIVE into the glimpse →
//  B  ROOM (home tonight): TV shows Flow s11 (telling the story) · ORDER: three cards 1 OBJECT → 2 REACTION → 3 COLLISION
//     · MAKES SENSE · the JUMP (arrow 1→2) · DID NEIL SEE IT? · ALL YOU SAW: TIMING (strip: object moved, van slowed) ·
//     the driver's head (tinted silhouette, no face) → DIVE into the head →
//  C  HEAD: whiteboard: A USEFUL DISTINCTION — WHAT HAPPENED ✓ / HOW YOU KNOW ✗ · THE CARTOON (tinted window) vs YOUR
//     MEMORY (eyes following the umbrella) — NEVER SHOWN · SOURCE MONITORING, drawers SAW / HEARD / INFERRED / IMAGINED
//     · "much older": the OLD STORIES drawer slides out → DIVE into it →
//  B  ROOM again: the picture frame plays Flow s12 (the family story) · the TV plays Flow s13 (sandwich in the video
//     player) + a drawn slice sticking out of the VCR · rows DOING IT / BEING TOLD / OUTSIDE VIEW · the camera crew ·
//     PHOTO (Flow s14 in the frame) / RETELLING / MENTAL PICTURE → ANY COMBINATION → OUTSIDE VIEW ≠ PROOF.
// Story rules kept: the master street under the paper is the untouched impact frame; no hands, no phone, no face on the
// driver (tinted silhouette only); the eyes card is the viewer's MEMORY, stamped NEVER SHOWN.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT2_END, DOOR, T2, WIN } from "./act2";
import { Pill } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { HOST_S, INK, O, PAL, PENCIL, Toon } from "./lib/cast";
import { DayChip, T, textW } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { NEO, NeonGroup, rectProp } from "./lib/neon";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { DRAWERS, HEAD_HOST, HEAD_W, HeadRoom, PIC, ROOM_HOST, ROOM_W, Room, StoryCard, TV, VCR, drawerRect } from "./lib/sets3";
import { M, MASTER, STREET_W, Street, Umbrella } from "./lib/street";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT2_END;
export const T3 = {
  think: at("Think about everything you knew", a0),
  wheel: at("probably a steering wheel", a0),
  seat: at("a seat under Neil", a0),
  brake: at("brake pedal", a0),
  bonnet: at("opened the bonnet", a0),
  men: at("six exhausted men", a0),
  fill: at("You fill in missing pieces", a0),
  good: at("spectacularly good", a0),
  glimpse: at("two second glimpse", a0),
  slowing: at("delivery driver slowing down", a0),
  rect: at("blue rectangle getting bigger", a0),
  home: at("Now imagine getting home tonight", a0),
  order: at("give it an order", a0),
  c1: at("An object rolled out", a0),
  c2: at("The driver reacted", a0),
  c3: at("There was a collision", a0),
  sense: at("It makes sense", a0),
  follow: at("can follow along", a0),
  jump: at("the tiny jump", a0),
  did: at("Did Neil actually see", a0),
  timing: at("All you saw was timing", a0),
  moved: at("The object moved", a0),
  slowed: at("The van slowed", a0),
  getFrom: at("To get from there", a0),
  trip: at("a short trip inside", a0),
  head: at("somebody else's head", a0),
  distinction: at("a useful distinction", a0),
  right: at("You can be right", a0),
  wrong: at("still be wrong", a0),
  maybe: at("Maybe Neil really did", a0),
  eyes: at("seeing his eyes follow it", a0),
  never: at("our cartoon never gave you", a0),
  psych: at("Psychologists use the term", a0),
  sm: at("source monitoring", a0),
  older: at("something much older", a0),
  family: at("a story your family tells", a0),
  embarrass: at("Something embarrassing", a0),
  sandwich: at("put a sandwich", a0),
  q1: at("Can you remember doing it", a0),
  q2: at("Can you remember somebody telling", a0),
  q3: at("Can you see yourself from the outside", a0),
  last: at("That last one is interesting", a0),
  crew: at("camera crew", a0),
  help: at("had some help", a0),
  photo: at("A photograph", a0),
  retelling: at("a retelling", a0),
  mental: at("a mental picture", a0),
  combo: at("Any combination", a0),
  outside: at("An outside view alone", a0),
};
export const ACT3_END = mid("sandwich incident really happened", "When you", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const CREAM = "#fdf8ee";
const GRAPHITE = "#4f5563";

// ------------------------------------------------------------------ travel windows
const J1 = { from: T3.home - 0.3, to: T3.home + 0.6 }; // dive into the glimpse frame → the room
const J2 = { from: T3.head - 0.45, to: T3.head + 0.45 }; // dive into the driver's head
const J3 = { from: T3.older + 0.45, to: T3.older + 1.35 }; // dive into the OLD STORIES drawer → the room

// ================================================================== A · PAPER CUTAWAY (world = the street)
const DOOR_CX = DOOR.x + DOOR.w / 2;
const A_KEYS: readonly CamKey[] = [
  [ACT2_END, 2.6, DOOR_CX, 720],
  [T3.think + 0.15, 2.6, DOOR_CX, 720],
  [T3.think + 1.3, 2.0, 640, 700], // the cab fills the frame: door, drawings, tags, the bonnet + its callout
  [T3.fill - 0.3, 2.0, 640, 700],
  [T3.fill + 0.6, 1.4, 700, 620], // the whole sketch + where the bakery window is; host right
];
// steering wheel = the arc Part 2 started on the door (centre, radius)
const WHEEL = { x: DOOR.x + 64, y: DOOR.y + 190, r: 34 };
const BONNET = { x: 716, y: 716, w: 44, h: 90 }; // engine bay outline at the van's front (graphite, on the paper)
const S9 = { x: 930, y: 590, w: 260, h: 146 }; // Flow s9 callout (centre)
const GLIMPSE = { x: 80, y: 392, w: 400, h: 268 }; // where the bakery window is (top-left)
const FLOW_MEN = flowMedia(9);
const FLOW_GLIMPSE = flowMedia(10);
const GLIMPSE_NEON = [rectProp("glimpse", GLIMPSE.x - 24, GLIMPSE.y - 24, GLIMPSE.w + 48, GLIMPSE.h + 48, 12, NEO.cyan, 3.4)];

/** Pencil tip over time: rests where Part 2 left it, then follows each drawing. */
const pencilTip = (now: number): { x: number; y: number } => {
  const rest = { x: DOOR.x + 74, y: DOOR.y + 120 };
  if (now < T3.wheel) return rest;
  if (now < T3.wheel + 0.8) {
    const a = Math.PI * ease(now, T3.wheel, T3.wheel + 0.8); // lower half, right → left
    return { x: WHEEL.x + WHEEL.r * Math.cos(a), y: WHEEL.y + WHEEL.r * Math.sin(a) };
  }
  if (now < T3.seat) return { x: WHEEL.x, y: WHEEL.y + 34 };
  if (now < T3.seat + 0.9) {
    const k = ease(now, T3.seat, T3.seat + 0.9);
    return k < 0.6 ? { x: 612, y: lerp(692, 790, k / 0.6) } : { x: lerp(612, 690, (k - 0.6) / 0.4), y: 790 };
  }
  if (now < T3.brake) return { x: 690, y: 790 };
  if (now < T3.brake + 0.7) return { x: lerp(694, 706, ease(now, T3.brake, T3.brake + 0.7)), y: lerp(770, 808, ease(now, T3.brake, T3.brake + 0.7)) };
  return { x: 706, y: 808 };
};

/** One INFERRED tag on the paper (centre x, y) with a leader to (tx, ty). */
const Inferred: React.FC<{ readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly p: number }> = ({ x, y, tx, ty, p }) =>
  p <= 0.01 ? null : (
    <g opacity={Math.min(1, p * 1.6)}>
      <path d={`M ${x + 90} ${y} L ${tx} ${ty}`} stroke={GRAPHITE} strokeWidth={2.4} strokeDasharray="7 6" fill="none" />
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)}) rotate(-3)`}>
        <rect x={-90} y={-22} width={180} height={44} rx={8} fill="#fff1d6" stroke="#e0601f" strokeWidth={3} />
        <T x={0} y={10} t="INFERRED" size={26} c="#c0501a" />
      </g>
    </g>
  );

/** A label card for the glimpse beat (centre x, y): a ✓ / ✗ badge + the quoted reading. */
const Reading: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly ok: boolean; readonly p: number; readonly now: number }> = ({ x, y, t, ok, p, now }) => {
  if (p <= 0.01) return null;
  const w = textW(t, 26) + 150;
  const grow = 0.55 + 0.45 * ((now * 0.8) % 1);
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={-w / 2} y={-38} width={w} height={76} rx={14} fill="#ffffff" {...O} strokeWidth={2.4} />
        <circle cx={-w / 2 + 44} cy={0} r={24} fill={ok ? "#3b6fd8" : "#e0601f"} stroke={INK} strokeWidth={2} />
        <T x={-w / 2 + 44} y={10} t={ok ? "✓" : "✗"} size={28} c="#ffffff" />
        <T x={-w / 2 + 84} y={9} t={t} size={26} c={PAL.navy} anchor="start" />
        {!ok && <rect x={w / 2 - 50 - 22 * grow} y={-14 * grow} width={44 * grow} height={28 * grow} rx={4} fill="#3b6fd8" stroke={INK} strokeWidth={2} />}
      </g>
    </L>
  );
};

const Paper3: React.FC<{ readonly now: number }> = ({ now }) => {
  const coverO = lerp(0.88, 1, ease(now, T3.think, T3.think + 0.8));
  const outline = ease(now, T3.think + 0.4, T3.think + 1.4);
  const tip = pencilTip(now);
  const pencilO = 1 - ease(now, T3.fill - 0.2, T3.fill + 0.3);
  const lower = ease(now, T3.wheel, T3.wheel + 0.8);
  const spokes = ease(now, T3.wheel + 0.8, T3.wheel + 1.2);
  const seatK = ease(now, T3.seat, T3.seat + 0.9);
  const pedal = ease(now, T3.brake, T3.brake + 0.7);
  const hatch = ease(now, T3.bonnet - 0.2, T3.bonnet + 0.3);
  const lid = ease(now, T3.bonnet + 0.2, T3.bonnet + 0.9);
  const tagsOut = T3.glimpse - 0.2;
  const lidA = (lid * 125 * Math.PI) / 180;
  return (
    <>
      <SafeShot now={now} keys={A_KEYS} worldW={STREET_W} shot="tw-cutaway">
        {/* the untouched impact frame of the master, under the paper (exactly as Part 2 ends) */}
        <Street s={MASTER(M.impact)} now={now} />
        <path
          d={`M -200 -200 H ${STREET_W + 200} V 1300 H -200 Z M ${WIN.x} ${WIN.y} h ${WIN.w} v ${DOOR.y + DOOR.h - WIN.y} h ${-WIN.w} Z`}
          fill={PENCIL.paper}
          fillRule="evenodd"
          opacity={coverO}
          stroke="none"
        />
        {/* the van's outline, sketched in graphite on the paper (what you know is there) */}
        {outline > 0.001 && (
          <g fill="none" stroke={GRAPHITE} strokeWidth={4} strokeDasharray="14 10" strokeLinecap="round" strokeLinejoin="round" opacity={outline}>
            <rect x={160} y={522} width={425} height={300} rx={16} />
            <path d={`M 585 822 L 585 582 Q 585 566 601 566 L 690 566 L 754 712 L 760 822 Z`} />
            <circle cx={270} cy={820} r={42} />
            <circle cx={650} cy={820} r={42} />
          </g>
        )}
        {/* what you know without seeing it, in cream pencil on the door */}
        <path d={`M ${DOOR.x + 30} ${DOOR.y + 190} a 34 34 0 1 1 68 0`} fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round" strokeDasharray="220 999" />
        {lower > 0.001 && <path d={`M ${WHEEL.x + WHEEL.r} ${WHEEL.y} a 34 34 0 0 1 -68 0`} fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round" strokeDasharray={`${110 * lower} 999`} />}
        {spokes > 0.001 && (
          <g stroke={CREAM} strokeWidth={5} strokeLinecap="round" opacity={spokes}>
            <circle cx={WHEEL.x} cy={WHEEL.y} r={8} fill={CREAM} stroke="none" />
            <path d={`M ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x} ${WHEEL.y + WHEEL.r} M ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x - 30} ${WHEEL.y - 14} M ${WHEEL.x} ${WHEEL.y} L ${WHEEL.x + 30} ${WHEEL.y - 14}`} />
          </g>
        )}
        {seatK > 0.001 && <path d="M 612 692 L 612 790 L 690 790 M 652 790 L 652 814" fill="none" stroke={CREAM} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={`${300 * seatK} 999`} />}
        {pedal > 0.001 && (
          <g opacity={pedal} stroke={CREAM} strokeWidth={5} strokeLinecap="round" fill="none">
            <path d="M 694 770 L 704 804" />
            <path d="M 692 812 L 714 804" strokeWidth={8} />
          </g>
        )}
        {/* the bonnet: graphite on the paper, the lid swings open */}
        {hatch > 0.001 && (
          <g opacity={hatch} fill="none" stroke={GRAPHITE} strokeWidth={4} strokeLinecap="round">
            <rect x={BONNET.x} y={BONNET.y} width={BONNET.w} height={BONNET.h} rx={6} strokeDasharray="10 8" />
            <path d={`M ${BONNET.x + BONNET.w} ${BONNET.y} L ${BONNET.x + BONNET.w + 90 * Math.sin(lidA)} ${BONNET.y + 90 * Math.cos(lidA)}`} strokeWidth={6} />
          </g>
        )}
        {/* the pencil */}
        {pencilO > 0.01 && <path d={`M ${tip.x} ${tip.y} l 26 -60 l 12 6 l -26 60 Z`} fill={PAL.mustard} stroke={INK} strokeWidth={2} opacity={pencilO} />}
        {/* INFERRED tags */}
        <Inferred x={490} y={724} tx={WHEEL.x - WHEEL.r} ty={WHEEL.y} p={box(now, T3.wheel + 0.9, tagsOut)} />
        <Inferred x={490} y={800} tx={612} ty={770} p={box(now, T3.seat + 0.9, tagsOut)} />
        <Inferred x={490} y={876} tx={694} ty={806} p={box(now, T3.brake + 0.7, tagsOut)} />
        <Inferred x={900} y={850} tx={BONNET.x + BONNET.w + 4} ty={BONNET.y + 70} p={box(now, T3.bonnet + 0.9, tagsOut)} />
        {/* six exhausted men under the bonnet (Flow s9) */}
        {now > T3.bonnet + 0.3 && now < T3.fill + 0.2 && (
          <g opacity={1 - ease(now, T3.fill - 0.3, T3.fill)}>
            <path d={`M ${BONNET.x + BONNET.w + 10} ${BONNET.y + 10} L ${S9.x - S9.w / 2 - 14} ${S9.y + S9.h / 2 - 10}`} stroke={GRAPHITE} strokeWidth={3} strokeDasharray="8 7" fill="none" opacity={ease(now, T3.bonnet + 0.3, T3.bonnet + 0.6)} />
            <MaskedClip now={now} at={T3.bonnet} src={FLOW_MEN} shape={{ kind: "rect", ...S9, rx: 12 }} rim="#ffffff" capScale={1.4} p={pop(now, T3.bonnet + 0.4)} />
          </g>
        )}
        {/* the two-second glimpse (Flow s10) where the bakery window is — the gateway home */}
        {now > T3.glimpse - 0.1 && (
          <>
            <g opacity={ease(now, T3.glimpse - 0.1, T3.glimpse + 0.3)}>
              <NeonGroup props={GLIMPSE_NEON} />
            </g>
            <MaskedClip now={now} at={T3.glimpse} src={FLOW_GLIMPSE} shape={{ kind: "rect", x: GLIMPSE.x + GLIMPSE.w / 2, y: GLIMPSE.y + GLIMPSE.h / 2, w: GLIMPSE.w, h: GLIMPSE.h, rx: 10 }} rim="#ffffff" capScale={1.4} p={pop(now, T3.glimpse)} />
          </>
        )}
        <Reading x={1010} y={380} t="“DELIVERY DRIVER SLOWING DOWN”" ok p={pop(now, T3.slowing)} now={now} />
        <Reading x={1010} y={474} t="“BLUE RECTANGLE GETTING BIGGER”" ok={false} p={pop(now, T3.rect)} now={now} />
        <HostLive now={now} x={1250} y={900} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood="happy" opacity={ease(now, T3.fill + 0.4, T3.fill + 0.8)} />
      </SafeShot>
      <Pill x={960} y={96} t="WHERE DID THE MATERIAL COME FROM?" p={box(now, T2.material, T3.think + 0.1)} fill="#fff8c9" />
      <Pill x={960} y={96} t="WHAT YOU KNOW WITHOUT SEEING IT" p={box(now, T3.think + 0.6, T3.bonnet)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="SIX EXHAUSTED MEN?" p={box(now, T3.men, T3.fill)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="YOU FILL IN THE GAPS" p={box(now, T3.fill + 0.4, T3.glimpse)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="SPECTACULARLY GOOD AT IT" p={box(now, T3.good, T3.glimpse)} fill="#dde8f7" />
      <Pill x={960} y={96} t="A TWO-SECOND GLIMPSE" p={box(now, T3.glimpse + 0.3, J1.from)} fill="#d7eef0" />
    </>
  );
};

// ================================================================== B · THE ROOM (home tonight; again after the head)
// framings chosen so no neighbour shows as an edge sliver: TV (1.55: sofa arm out), picture (1.5: TV out)
export const ROOM_KEYS: readonly CamKey[] = [
  [J1.to, 1.55, 1301, 580],
  [T3.order - 0.4, 1.55, 1301, 580],
  [T3.order + 0.5, 1.0, 960, 540],
  [J2.from, 1.0, 960, 540],
  [J3.to, 1.5, 640, 400],
  [T3.sandwich - 0.4, 1.5, 640, 400],
  [T3.sandwich + 0.5, 1.55, 1301, 580],
  [T3.q1 - 0.3, 1.55, 1301, 580],
  [T3.q1 + 0.6, 1.0, 960, 540],
];
// after "that last one": rows 1–2 fade, OUTSIDE VIEW moves up, the sources stack under it as a list
const SRC_Y = [350, 455, 560] as const;
const FLOW_TELL = flowMedia(11);
const FLOW_FAMILY = flowMedia(12);
const FLOW_SANDWICH = flowMedia(13);
const FLOW_ALBUM = flowMedia(14);
const CARD_X = [760, 990, 1220] as const;
const CARD_Y = 160;
const STRIP_Y = 520;
const HEAD3 = { x: 990, y: 330, r: 110 }; // the driver's head (tinted silhouette) — gateway into C
const ROWS = [
  { t: "DOING IT", at: T3.q1 },
  { t: "BEING TOLD", at: T3.q2 },
  { t: "OUTSIDE VIEW", at: T3.q3 },
] as const;
const ROW_Y = [230, 350, 470] as const;


/** Small icons for the cards / rows / chips (centre x, y). */
const IconVan: React.FC<{ readonly x: number; readonly y: number; readonly brake?: boolean }> = ({ x, y, brake }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-60} y={-34} width={84} height={56} rx={6} fill="#3b6fd8" {...O} strokeWidth={2.4} />
    <path d="M 24 22 L 24 -20 L 46 -20 L 58 2 L 58 22 Z" fill="#3b6fd8" {...O} strokeWidth={2.4} />
    <rect x={30} y={-14} width={16} height={14} rx={2} fill="#a9cfe6" stroke={INK} strokeWidth={1.6} />
    <circle cx={-36} cy={24} r={11} fill="#2b2d33" stroke={INK} strokeWidth={1.6} />
    <circle cx={36} cy={24} r={11} fill="#2b2d33" stroke={INK} strokeWidth={1.6} />
    {brake && <path d="M -78 -18 L -96 -18 M -76 0 L -100 0 M -78 18 L -96 18" stroke={INK} strokeWidth={3} strokeLinecap="round" />}
  </g>
);
const IconBump: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <IconVan x={-30} y={0} />
    <rect x={30} y={-12} width={60} height={34} rx={10} fill="#c7ccd4" {...O} strokeWidth={2.4} />
    <path d="M 28 -40 l 6 14 l 14 -6 l -6 14 l 14 6 l -14 6 l 6 14 l -14 -6 l -6 14 l -6 -14 l -14 6 l 6 -14 l -14 -6 l 14 -6 l -6 -14 l 14 6 Z" fill="#ffd166" stroke={INK} strokeWidth={1.8} />
  </g>
);
const IconEye: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -30 0 Q 0 -26 30 0 Q 0 26 -30 0 Z" fill="#ffffff" stroke={INK} strokeWidth={2.4} />
    <circle cx={0} cy={0} r={10} fill="#3b6fd8" stroke={INK} strokeWidth={1.6} />
    <circle cx={0} cy={0} r={4} fill={INK} stroke="none" />
  </g>
);
const IconTalk: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -32 -22 H 32 Q 40 -22 40 -14 V 10 Q 40 18 32 18 H -6 L -20 32 L -18 18 H -32 Q -40 18 -40 10 V -14 Q -40 -22 -32 -22 Z" fill="#ffffff" stroke={INK} strokeWidth={2.4} />
    <path d="M -22 -6 H 22 M -22 6 H 10" stroke={GRAPHITE} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const IconFrameKid: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-34} y={-28} width={68} height={56} rx={4} fill="#bfe3f5" stroke={INK} strokeWidth={2.4} />
    <circle cx={-4} cy={-8} r={8} fill="#f5d0b5" stroke={INK} strokeWidth={1.6} />
    <path d="M -4 0 L -4 16 M -4 6 L 8 4 M -4 16 L -10 26 M -4 16 L 2 26" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    <rect x={8} y={-2} width={14} height={10} rx={2} fill="#e9c46a" stroke={INK} strokeWidth={1.4} />
  </g>
);
const IconPhoto: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-26} y={-18} width={52} height={36} rx={6} fill="#3d405b" stroke={INK} strokeWidth={2} />
    <circle cx={0} cy={0} r={11} fill="#a9cfe6" stroke={INK} strokeWidth={2} />
    <rect x={-20} y={-24} width={14} height={7} rx={2} fill="#3d405b" stroke={INK} strokeWidth={1.6} />
  </g>
);
const IconCloud: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -28 12 Q -40 12 -38 0 Q -40 -16 -22 -14 Q -16 -28 0 -24 Q 14 -30 22 -16 Q 40 -16 38 0 Q 40 14 26 12 Z" fill="#ffffff" stroke={INK} strokeWidth={2.2} />
    <circle cx={-30} cy={24} r={4} fill="#ffffff" stroke={INK} strokeWidth={1.6} />
  </g>
);

/** A question row on the room wall (centre y): checkbox with "?" + icon + label. */
const QRow: React.FC<{ readonly y: number; readonly t: string; readonly icon: React.ReactNode; readonly p: number; readonly dim: number; readonly hi: number }> = ({ y, t, icon, p, dim, hi }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g opacity={Math.min(1, p * 1.6) * (1 - dim)} transform={`translate(990 ${y}) scale(${Math.min(1.04, p)}) translate(-990 ${-y})`}>
        {hi > 0.01 && <rect x={700} y={y - 58} width={580} height={116} rx={22} fill="#ffd23f" opacity={0.5 * hi} stroke="none" />}
        <rect x={710} y={y - 48} width={560} height={96} rx={18} fill="#fffaf0" {...O} strokeWidth={2.6} />
        <rect x={732} y={y - 22} width={44} height={44} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
        <T x={754} y={y + 12} t="?" size={30} c="#e0601f" />
        {icon}
        <T x={880} y={y + 12} t={t} size={34} c={PAL.navy} anchor="start" />
      </g>
    </L>
  );

/** A source in the list under OUTSIDE VIEW (centre y). */
const Src3: React.FC<{ readonly y: number; readonly t: string; readonly icon: React.ReactNode; readonly p: number }> = ({ y, t, icon, p }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g transform={`translate(1010 ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.6)}>
        <rect x={-220} y={-38} width={440} height={76} rx={16} fill="#ffffff" {...O} strokeWidth={2.4} />
        <g transform="translate(-170 0)">{icon}</g>
        <T x={-110} y={11} t={t} size={30} c={PAL.navy} anchor="start" />
      </g>
    </L>
  );

/** The crew's film camera on a tripod (feet at x, y). */
const FilmCamera: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M 0 -150 L -40 0 M 0 -150 L 40 0 M 0 -150 L 0 0" stroke="#4a4e5a" strokeWidth={6} strokeLinecap="round" />
    <rect x={-46} y={-206} width={92} height={60} rx={8} fill="#2b2d33" {...O} strokeWidth={2.4} />
    <circle cx={-22} cy={-224} r={20} fill="#3d405b" {...O} strokeWidth={2} />
    <circle cx={22} cy={-224} r={20} fill="#3d405b" {...O} strokeWidth={2} />
    <rect x={46} y={-192} width={30} height={30} rx={4} fill="#3d405b" {...O} strokeWidth={2} />
    <circle cx={86} cy={-177} r={10} fill="#a9cfe6" stroke={INK} strokeWidth={2} />
  </g>
);
const Clapper: React.FC = () => (
  <g>
    <rect x={-26} y={-16} width={52} height={34} rx={3} fill="#2b2d33" stroke={INK} strokeWidth={2} />
    <path d="M -26 -16 L 26 -26 L 26 -18 L -26 -8 Z" fill="#ffffff" stroke={INK} strokeWidth={1.6} />
    <path d="M -14 -18 L -8 -10 M 2 -20 L 8 -12 M 16 -22 L 20 -15" stroke={INK} strokeWidth={3} />
  </g>
);

export const RoomScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const b2 = now > J3.from;
  // ---- B1: the order of the story
  const dimCards = ease(now, T3.getFrom, T3.getFrom + 0.6) * 0.75;
  const jumpK = ease(now, T3.jump, T3.jump + 0.5);
  const jumpOut = 1 - ease(now, T3.did + 1.4, T3.did + 1.8);
  const strip = box(now, T3.timing, 1e9);
  const headP = pop(now, T3.getFrom + 0.3);
  // ---- B2: the family story
  const lastK = ease(now, T3.last, T3.last + 0.5);
  const rowsGone = ease(now, T3.last + 0.6, T3.last + 1.0);
  const row3Y = lerp(ROW_Y[2], ROW_Y[0], ease(now, T3.last + 0.8, T3.last + 1.4));
  const crewIn = walk(now, T3.crew - 1.4, T3.crew + 0.2, -260, 360);
  const crewO = 1 - ease(now, T3.help + 0.6, T3.help + 1.0);
  const tellClip = FLOW_TELL && now < T3.c1 + 0.2 ? <MaskedClip now={now} at={J1.from} src={FLOW_TELL} shape={{ kind: "rect", x: TV.x + TV.w / 2, y: TV.y + TV.h / 2, w: TV.w, h: TV.h, rx: 14 }} rim="#3d405b" capScale={1.4} captionAt="above" p={box(now, J1.from, T3.c1 - 0.2)} /> : null;
  const sandHide = Math.min(T3.q2, T3.sandwich - 0.2 + 7.3);
  const sandClip = FLOW_SANDWICH && b2 && now > T3.sandwich - 0.4 && now < sandHide + 0.4 ? <MaskedClip now={now} at={T3.sandwich - 0.2} src={FLOW_SANDWICH} shape={{ kind: "rect", x: TV.x + TV.w / 2, y: TV.y + TV.h / 2, w: TV.w, h: TV.h, rx: 14 }} rim="#3d405b" capScale={1.4} captionAt="above" p={box(now, T3.sandwich - 0.3, sandHide)} /> : null;
  const famHide = Math.min(T3.sandwich - 0.3, J3.to - 0.2 + 7.3);
  const famClip = FLOW_FAMILY && b2 && now < famHide + 0.4 ? <MaskedClip now={now} at={J3.to - 0.2} src={FLOW_FAMILY} shape={{ kind: "rect", x: PIC.x + PIC.w / 2, y: PIC.y + PIC.h / 2, w: PIC.w, h: PIC.h, rx: 4 }} rim="#8d5a3b" capScale={1.4} p={box(now, J3.from, famHide)} /> : null;
  const albumPic = FLOW_ALBUM && b2 && now > T3.photo - 0.2 ? <MaskedClip now={now} at={T3.photo} src={FLOW_ALBUM} shape={{ kind: "rect", x: PIC.x + PIC.w / 2, y: PIC.y + PIC.h / 2, w: PIC.w, h: PIC.h, rx: 4 }} rim="#8d5a3b" capScale={1.4} p={pop(now, T3.photo - 0.2)} /> : null;
  const wall = !b2 ? (
    <g>
      {/* the order: 1 → 2 → 3 */}
      {[
        { t: "OBJECT", at: T3.c1, icon: <Umbrella x={0} y={0} rot={-30} /> },
        { t: "REACTION", at: T3.c2, icon: <IconVan x={0} y={0} brake /> },
        { t: "COLLISION", at: T3.c3, icon: <IconBump x={0} y={0} /> },
      ].map((c, i) => (
        <StoryCard key={c.t} x={CARD_X[i]} y={CARD_Y} n={i + 1} t={c.t} p={pop(now, c.at)} dim={dimCards}>
          <g transform={`translate(${CARD_X[i] + (i === 2 ? -14 : 10)} ${CARD_Y + 120}) scale(${i === 0 ? 0.9 : 1})`}>{c.icon}</g>
        </StoryCard>
      ))}
      {[0, 1].map((i) => {
        const p = ease(now, [T3.c2, T3.c3][i] - 0.2, [T3.c2, T3.c3][i] + 0.1) * (1 - dimCards);
        const red = i === 0 ? jumpK : 0;
        const x0 = CARD_X[i] + 102;
        const x1 = CARD_X[i + 1] - 102;
        return p > 0.01 ? (
          <g key={i} opacity={p}>
            <path d={`M ${x0} 290 L ${x1 - 8} 290`} stroke={red > 0.5 ? "#e0601f" : INK} strokeWidth={4 + 3 * red} strokeLinecap="round" />
            <path d={`M ${x1 - 14} 280 L ${x1} 290 L ${x1 - 14} 300`} fill="none" stroke={red > 0.5 ? "#e0601f" : INK} strokeWidth={4 + 3 * red} strokeLinecap="round" />
          </g>
        ) : null;
      })}
      {/* the tiny jump */}
      {jumpK > 0.01 && jumpOut > 0.01 && (
        <g opacity={Math.min(jumpK, jumpOut) * (1 - dimCards)}>
          <path d={`M ${CARD_X[0] + 60} ${CARD_Y - 6} Q ${(CARD_X[0] + CARD_X[1]) / 2} ${CARD_Y - 70} ${CARD_X[1] - 60} ${CARD_Y - 6}`} fill="none" stroke="#e0601f" strokeWidth={5} strokeDasharray={`${300 * jumpK} 999`} strokeLinecap="round" />
          <rect x={(CARD_X[0] + CARD_X[1]) / 2 - 56} y={CARD_Y - 92} width={112} height={40} rx={10} fill="#ffe1dc" stroke="#e0601f" strokeWidth={2.4} />
          <T x={(CARD_X[0] + CARD_X[1]) / 2} y={CARD_Y - 62} t="JUMP" size={28} c="#c0501a" />
        </g>
      )}
      {/* did Neil see it? */}
      {now > T3.did - 0.1 && (
        <g opacity={ease(now, T3.did - 0.1, T3.did + 0.3) * (1 - dimCards)}>
          <circle cx={CARD_X[1]} cy={CARD_Y + 110} r={46} fill="#ffffff" stroke="#e0601f" strokeWidth={4} />
          <T x={CARD_X[1]} y={CARD_Y + 132} t="?" size={64} c="#e0601f" />
        </g>
      )}
      {/* all you saw was timing */}
      {strip > 0.01 && (
        <L kind="overlay">
          <g opacity={Math.min(1, strip * 1.6) * (1 - dimCards * 0.6)}>
            <rect x={680} y={STRIP_Y - 60} width={640} height={130} rx={16} fill="#fffaf0" {...O} strokeWidth={2.4} />
            <T x={704} y={STRIP_Y - 24} t="TIMING ONLY" size={28} c={GRAPHITE} anchor="start" />
            <path d={`M 712 ${STRIP_Y + 4} L 1290 ${STRIP_Y + 4}`} stroke={INK} strokeWidth={3} />
            {[
              { x: 900, t: "OBJECT MOVED", at: T3.moved },
              { x: 1130, t: "VAN SLOWED", at: T3.slowed },
            ].map((m) =>
              now > m.at - 0.1 ? (
                <g key={m.t} opacity={ease(now, m.at - 0.1, m.at + 0.2)}>
                  <circle cx={m.x} cy={STRIP_Y + 4} r={10} fill="#e0601f" stroke={INK} strokeWidth={2} />
                  <T x={m.x} y={STRIP_Y + 50} t={m.t} size={30} c={PAL.navy} />
                </g>
              ) : null,
            )}
          </g>
        </L>
      )}
      {/* a short trip inside somebody else's head: the driver as the cartoon showed him (tinted, no face) */}
      {headP > 0.01 && (
        <L kind="overlay">
          <g transform={`translate(${HEAD3.x} ${HEAD3.y}) scale(${Math.min(1.05, headP)})`} opacity={Math.min(1, headP * 1.6)}>
            <path d={`M ${-90} ${STRIP_Y - HEAD3.y - 40} Q -150 60 -96 40`} fill="none" stroke={GRAPHITE} strokeWidth={3} strokeDasharray="8 7" />
            <circle r={HEAD3.r + 10} fill="#d7eef0" {...O} strokeWidth={3} />
            <circle cy={14} r={HEAD3.r - 26} fill="#33415c" stroke="none" opacity={0.85} />
            <path d={`M ${-HEAD3.r + 24} -20 Q 0 ${-HEAD3.r - 10} ${HEAD3.r - 24} -20 Z`} fill="#22304a" stroke="none" />
          </g>
        </L>
      )}
    </g>
  ) : (
    <g>
      {ROWS.map((r, i) => (
        <QRow
          key={r.t}
          y={i === 2 ? row3Y : ROW_Y[i]}
          t={r.t}
          p={pop(now, r.at)}
          dim={i < 2 ? Math.max(0.6 * lastK, rowsGone) : 0}
          hi={i === 2 ? lastK : 0}
          icon={i === 0 ? <IconEye x={820} y={ROW_Y[i]} /> : i === 1 ? <IconTalk x={820} y={ROW_Y[i]} /> : <IconFrameKid x={820} y={row3Y} />}
        />
      ))}
      <Src3 y={SRC_Y[0]} t="PHOTOGRAPH" icon={<IconPhoto x={0} y={0} />} p={pop(now, T3.photo)} />
      <Src3 y={SRC_Y[1]} t="RETELLING" icon={<IconTalk x={0} y={0} />} p={pop(now, T3.retelling)} />
      <Src3 y={SRC_Y[2]} t="MENTAL PICTURE" icon={<IconCloud x={0} y={0} />} p={pop(now, T3.mental)} />
      {/* any combination: each source feeds the outside view (arrows up the left side) */}
      {now > T3.combo - 0.1 &&
        SRC_Y.map((y, i) => (
          <path key={y} d={`M 790 ${y} C ${740 - i * 14} ${y} ${740 - i * 14} ${ROW_Y[0] + 30} 706 ${ROW_Y[0] + 30}`} stroke="#e0601f" strokeWidth={4} strokeDasharray={`${400 * ease(now, T3.combo - 0.1 + i * 0.12, T3.combo + 0.5 + i * 0.12)} 999`} strokeLinecap="round" fill="none" />
        ))}
      {now > T3.outside - 0.1 && (
        <g opacity={ease(now, T3.outside - 0.1, T3.outside + 0.3)}>
          <circle cx={1210} cy={ROW_Y[0]} r={36} fill="#ffffff" stroke="#e0601f" strokeWidth={4} />
          <T x={1210} y={ROW_Y[0] + 18} t="?" size={50} c="#e0601f" />
        </g>
      )}
      {/* the sandwich left in the video player */}
      {now > T3.sandwich + 0.8 && (
        <g opacity={ease(now, T3.sandwich + 0.8, T3.sandwich + 1.2)}>
          <rect x={VCR.x + 46} y={VCR.y + 2} width={76} height={24} rx={6} fill="#f1d9a8" stroke="#b98a3a" strokeWidth={4} transform={`rotate(-8 ${VCR.x + 84} ${VCR.y + 14})`} />
        </g>
      )}
    </g>
  );
  const crew =
    b2 && now > T3.crew - 1.4 && crewO > 0.01 ? (
      <g opacity={crewO}>
        <FilmCamera x={crewIn.x + 170} y={905} />
        <Toon x={crewIn.x + 90} y={905} scale={0.6} body="shirt" color="#3fae5a" trousers="#3d405b" hair="spiky" hairColor="#3b2a20" cap="#2f8a46" facing={1} walkPhase={crewIn.walkPhase} expression="happy" />
        <Toon x={crewIn.x - 40} y={905} scale={0.6} body="dress" color="#9b5de5" hair="bun" hairColor="#1f1a17" facing={1} walkPhase={crewIn.walkPhase} expression="happy" hold={<Clapper />} holdSpan={30} />
      </g>
    ) : null;
  return (
    <>
      <SafeShot now={now} keys={ROOM_KEYS} worldW={ROOM_W} shot="tw-room">
        <Room now={now} pic={famClip ?? albumPic ?? undefined} screen={sandClip ?? tellClip ?? undefined} wall={wall} front={crew} />
        <HostLive now={now} x={ROOM_HOST.x} y={ROOM_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T3.did && now < J2.from ? "surprised" : "happy"} opacity={b2 ? ease(now, T3.q1 + 0.2, T3.q1 + 0.7) : 1} />
      </SafeShot>
      {/* pills (screen) */}
      <Pill x={960} y={96} t="TELLING IT TONIGHT" p={box(now, J1.to, T3.order)} fill="#fff1d6" />
      <Pill x={960} y={96} t="YOU GIVE IT AN ORDER" p={box(now, T3.order + 0.4, T3.sense)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="IT MAKES SENSE ✓" p={box(now, T3.sense, T3.jump)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="DID NEIL SEE IT ROLL OUT?" p={box(now, T3.did, T3.timing)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="ALL YOU SAW: TIMING" p={box(now, T3.timing + 0.3, T3.getFrom)} fill="#d7eef0" />
      <Pill x={960} y={96} t="A TRIP INSIDE HIS HEAD" p={box(now, T3.trip, J2.from)} fill="#fff8c9" />
      <Pill x={960} y={96} t="A FAMILY STORY ABOUT YOU" p={box(now, T3.family, T3.embarrass)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="SOMETHING EMBARRASSING" p={box(now, T3.embarrass, T3.sandwich)} fill="#ffe1dc" />
      <Pill x={960} y={96} t="A SANDWICH IN THE VIDEO PLAYER" p={box(now, T3.sandwich + 0.5, T3.q1)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="THAT LAST ONE" p={box(now, T3.last + 0.2, T3.crew - 0.6)} fill="#fff8c9" />
      <Pill x={960} y={96} t="AN AMBITIOUS CAMERA CREW?" p={box(now, T3.crew, T3.help)} fill="#e9def5" />
      <Pill x={960} y={96} t="YOUR VIEW HAD SOME HELP" p={box(now, T3.help + 0.2, T3.combo)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="ANY COMBINATION" p={box(now, T3.combo + 0.3, T3.outside)} fill="#dde8f7" />
      <Pill x={960} y={96} t="AN OUTSIDE VIEW ≠ PROOF" p={box(now, T3.outside + 0.3, 1e9)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== C · INSIDE THE HEAD
const HEAD_KEYS: readonly CamKey[] = [
  [J2.to, 1.0, 960, 540],
  [T3.maybe - 0.4, 1.0, 960, 540],
  [T3.maybe + 0.5, 1.62, 593, 400], // the board alone (cabinet, its neon and the host out of frame)
  [T3.psych - 0.3, 1.62, 593, 400],
  [T3.psych + 0.5, 1.0, 960, 540],
];
const BX = 600; // board centre x

const HeadScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const labels = DRAWERS.map((_, i) => (i < 4 ? pop(now, T3.sm + 0.4 + i * 0.35) : pop(now, T3.older - 0.3)));
  const open = ease(now, T3.older, T3.older + 0.45);
  const distO = box(now, T3.distinction, T3.maybe - 0.2);
  const eyesO = box(now, T3.maybe, T3.psych - 0.2);
  const smO = pop(now, T3.sm);
  const board = (
    <L kind="overlay">
      <g>
        {distO > 0.01 && (
          <g opacity={Math.min(1, distO * 1.6)}>
            <T x={BX} y={210} t="A USEFUL DISTINCTION" size={44} c={PAL.navy} />
            <path d={`M ${BX} 250 L ${BX} 540`} stroke="#c9ccd2" strokeWidth={3} />
            {now > T3.right - 0.1 && (
              <g opacity={ease(now, T3.right - 0.1, T3.right + 0.3)}>
                <T x={BX - 220} y={310} t="WHAT HAPPENED" size={34} c={PAL.navy} />
                <circle cx={BX - 220} cy={430} r={62} fill="#3b6fd8" stroke={INK} strokeWidth={2.4} />
                <T x={BX - 220} y={456} t="✓" size={76} c="#ffffff" />
              </g>
            )}
            {now > T3.wrong - 0.1 && (
              <g opacity={ease(now, T3.wrong - 0.1, T3.wrong + 0.3)}>
                <T x={BX + 220} y={310} t="HOW YOU KNOW" size={34} c={PAL.navy} />
                <circle cx={BX + 220} cy={430} r={62} fill="#e0601f" stroke={INK} strokeWidth={2.4} />
                <T x={BX + 220} y={456} t="✗" size={76} c="#ffffff" />
              </g>
            )}
          </g>
        )}
        {eyesO > 0.01 && (
          <g opacity={Math.min(1, eyesO * 1.6)}>
            {/* what the cartoon showed: the tinted window */}
            <T x={BX - 220} y={196} t="THE CARTOON" size={32} c={PAL.navy} />
            <rect x={BX - 330} y={226} width={220} height={190} rx={14} fill="#a9cfe6" stroke={INK} strokeWidth={2.4} />
            <g opacity={0.6}>
              <circle cx={BX - 220} cy={318} r={44} fill="#33415c" stroke="none" />
              <path d={`M ${BX - 268} 296 Q ${BX - 220} 248 ${BX - 172} 296 Z`} fill="#22304a" stroke="none" />
              <path d={`M ${BX - 284} 416 Q ${BX - 220} 370 ${BX - 156} 416 Z`} fill="#33415c" stroke="none" />
            </g>
            <T x={BX - 220} y={470} t="NO EYES, NO VIEW" size={30} c={GRAPHITE} />
            {/* your memory: eyes following the umbrella */}
            {now > T3.eyes - 0.1 && (
              <g opacity={ease(now, T3.eyes - 0.1, T3.eyes + 0.3)}>
                <T x={BX + 220} y={196} t="YOUR MEMORY" size={32} c={PAL.navy} />
                <rect x={BX + 110} y={226} width={220} height={190} rx={14} fill="#fff8ea" stroke={INK} strokeWidth={2.4} />
                {[BX + 180, BX + 250].map((ex) => {
                  const k = ease(now, T3.eyes + 0.3, T3.eyes + 1.6);
                  return (
                    <g key={ex}>
                      <ellipse cx={ex} cy={290} rx={28} ry={20} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
                      <circle cx={ex + 8 + 8 * k} cy={294 + 6 * k} r={9} fill={INK} stroke="none" />
                    </g>
                  );
                })}
                <path d={`M ${BX + 240} 312 L ${BX + 290} 380`} stroke={GRAPHITE} strokeWidth={3} strokeDasharray="7 6" />
                <g transform={`translate(${BX + 290} 392) scale(0.5)`}>
                  <Umbrella x={0} y={0} rot={-20} />
                </g>
                <T x={BX + 220} y={470} t="EYES FOLLOWING IT" size={30} c={GRAPHITE} />
              </g>
            )}
            {now > T3.never - 0.1 && (
              <g transform={`translate(${BX + 220} 330) rotate(-10)`} opacity={ease(now, T3.never - 0.1, T3.never + 0.2)}>
                <rect x={-150} y={-34} width={300} height={68} rx={10} fill="#fff1d6" stroke="#e0601f" strokeWidth={5} />
                <T x={0} y={14} t="NEVER SHOWN" size={40} c="#c0501a" />
              </g>
            )}
          </g>
        )}
        {smO > 0.01 && (
          <g opacity={Math.min(1, smO * 1.6)}>
            <T x={BX} y={300} t="SOURCE MONITORING" size={60} c={PAL.navy} />
            <T x={BX} y={400} t="WHERE DID THIS COME FROM?" size={36} c={GRAPHITE} o={ease(now, T3.sm + 0.8, T3.sm + 1.2)} />
          </g>
        )}
      </g>
    </L>
  );
  return (
    <>
      <SafeShot now={now} keys={HEAD_KEYS} worldW={HEAD_W} shot="tw-head">
        <HeadRoom labels={labels} open={open} board={board}>
          <HostLive now={now} x={HEAD_HOST.x} y={HEAD_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T3.never ? "surprised" : "happy"} />
        </HeadRoom>
      </SafeShot>
      <Pill x={960} y={1000} t="RIGHT ABOUT WHAT · WRONG ABOUT HOW" p={box(now, T3.wrong + 0.4, T3.maybe)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="A VIEW YOU NEVER HAD" p={box(now, T3.never + 0.3, T3.psych)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="SOMETHING MUCH OLDER" p={box(now, T3.older, J3.from)} fill="#fff1d6" />
      <DayChip t="INSIDE HIS HEAD" p={box(now, J2.to, T3.distinction)} />
    </>
  );
};

// ================================================================== scenes + sound
const glimpsePortal = gateRect(A_KEYS, J1.from, STREET_W, GLIMPSE.x, GLIMPSE.y, GLIMPSE.w, GLIMPSE.h, 10);
const headPortal = gateCircle(ROOM_KEYS, J2.from, ROOM_W, HEAD3.x, HEAD3.y, HEAD3.r);
const drawerPortal = (() => {
  const r = drawerRect(4);
  return gateRect(HEAD_KEYS, J3.from, HEAD_W, r.x - 60, r.y, r.w, r.h, 8);
})();

export const ACT3_SCENES = [
  mkScene("tw-cutaway", ACT2_END, J1.from, Paper3),
  crossScene("tw-dive-home", J1.from, J1.to, { outer: Paper3, inner: RoomScene, portal: glimpsePortal }),
  mkScene("tw-room1", J1.to, J2.from, RoomScene),
  crossScene("tw-dive-head", J2.from, J2.to, { outer: RoomScene, inner: HeadScene, portal: headPortal, innerBg: "#efe0f5" }),
  mkScene("tw-head", J2.to, J3.from, HeadScene),
  crossScene("tw-dive-drawer", J3.from, J3.to, { outer: HeadScene, inner: RoomScene, portal: drawerPortal }),
  mkScene("tw-room2", J3.to, ACT3_END, RoomScene),
];

// bells/chimes start ≥ 18 dB under the voice (Part 2 measured dings 10–17 dB under at full level)
export const ACT3_SFX: SfxCue[] = [
  cue(T3.think + 0.2, "whoosh-soft"),
  cue(T3.wheel, "marker"),
  cue(T3.seat, "marker"),
  cue(T3.brake, "marker"),
  cue(T3.bonnet + 0.2, "swipe"),
  cue(T3.bonnet + 0.4, "pop"),
  cue(T3.men, "ding", 0.35),
  cue(T3.fill, "whoosh-soft"),
  cue(T3.good, "sparkle-twinkle", 0.5),
  cue(T3.glimpse, "pop"),
  cue(T3.slowing, "ding", 0.35),
  cue(T3.rect, "pop-small"),
  cue(J1.from + 0.1, "whoosh"),
  cue(T3.order, "swipe"),
  cue(T3.c1, "pop"),
  cue(T3.c2, "pop"),
  cue(T3.c3, "pop-small"),
  cue(T3.sense, "ding", 0.35),
  cue(T3.jump, "boing"),
  cue(T3.did, "pop"),
  cue(T3.timing, "clock-tick", 0.7),
  cue(T3.moved, "click"),
  cue(T3.slowed, "click"),
  cue(T3.getFrom + 0.3, "whoosh-soft"),
  cue(J2.from + 0.1, "whoosh"),
  cue(T3.distinction, "marker"),
  cue(T3.right, "ding", 0.35),
  cue(T3.wrong, "pop"),
  cue(T3.maybe, "swipe"),
  cue(T3.eyes, "pop-small"),
  cue(T3.never, "pop"),
  cue(T3.psych, "swipe"),
  cue(T3.sm, "ding", 0.35),
  cue(T3.sm + 0.75, "click"),
  cue(T3.older, "swipe"),
  cue(J3.from + 0.1, "whoosh"),
  cue(T3.family, "pop-small"),
  cue(T3.embarrass, "pop"),
  cue(T3.sandwich, "swipe"),
  cue(T3.q1, "marker"),
  cue(T3.q2, "marker"),
  cue(T3.q3, "marker"),
  cue(T3.last, "ding", 0.35),
  cue(T3.crew - 1.2, "footsteps", 0.6),
  cue(T3.help, "pop"),
  cue(T3.photo, "click"),
  cue(T3.retelling, "pop-small"),
  cue(T3.mental, "sparkle-twinkle", 0.5),
  cue(T3.combo, "whoosh-soft"),
  cue(T3.outside, "pop"),
];
