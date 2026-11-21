// v3 sequence windows + the BOUNDARY CONTRACT between neighbouring sequences.
//
// CROP RULE (mandatory, judged ON SCREEN after the camera, not in the set): every label, title, stamp, bubble, card and
// character stays >= 60 px inside the 1920x1080 frame for its whole visible life, at that moment's zoom and focus.
// Check with screenPos()/inView() and place riding labels with keepInView() (./view). See renders/v3/plan.md "Quality gates".
//
// Times are ABSOLUTE voice seconds (the v2 voiceover, audio/trick-brain-voice.wav). No time map, no TimeWarp.
// Every boundary is a whole frame inside the pause between two lines (previous line end <= boundary <= next line start):
//   S1|S2 29.033 (28.158 "time." / 29.056 "But")      S2|S3 68.367 (67.391 / 68.397 "Let's")
//   S3|S4 116.600 (116.025 / 116.615 "Here's")        S4|S5 167.533 (166.882 / 167.562 "Trick number one")
//   S5|S6 271.333 (270.673 / 271.359 "Trick number two") S6|S7 370.867 (370.196 / 370.881 "Trick number three")
//   S7|S8 472.200 (471.462 / 472.216 "Trick number four") S8|S9 575.667 (574.784 / 575.693 "So,")
//   end   640.900 (last word ends 637.385, + 3.5 s)
//
// HANDOFF: the last frame of a sequence must equal the first frame of the next. Both neighbours import the HANDOFF entry
// below and use exactly its camera ([zoom, fx, fy], held still for >= 0.3 s on each side of the boundary), set props and
// character poses, so the join is invisible. A sequence may move away from the handoff right after its first frames.
import { FLOOR_Y } from "../ExtremeWealth/lib/theme";
import { CANDY } from "./palette";
import { APT_VIEW, LIVING, OFFICE } from "./sets/Apartment";
import type { ApartmentProps } from "./sets/Apartment";
import { HQ_X } from "./sets/HQ";
import type { HQProps } from "./sets/HQ";

const fr = (frames: number) => frames / 30;

export type SeqId = "S1" | "S2" | "S3" | "S4" | "S5" | "S6" | "S7" | "S8" | "S9";
export interface SeqWindow {
  readonly id: SeqId;
  readonly from: number;
  readonly to: number;
  readonly name: string;
}

export const SEQS: readonly SeqWindow[] = [
  { id: "S1", from: 0, to: fr(871), name: "Cold open + the desk" },
  { id: "S2", from: fr(871), to: fr(2051), name: "Not lazy -> the plan" },
  { id: "S3", from: fr(2051), to: fr(3498), name: "Your brain is cheap" },
  { id: "S4", from: fr(3498), to: fr(5026), name: "The science" },
  { id: "S5", from: fr(5026), to: fr(8140), name: "Trick 1: the 2-Minute Gateway" },
  { id: "S6", from: fr(8140), to: fr(11126), name: "Trick 2: Temptation Bundling" },
  { id: "S7", from: fr(11126), to: fr(14166), name: "Trick 3: Engineer your environment" },
  { id: "S8", from: fr(14166), to: fr(17270), name: "Trick 4: Strategic laziness" },
  { id: "S9", from: fr(17270), to: fr(19227), name: "Recap + close" },
];
export const seq = (id: SeqId) => SEQS.find((s) => s.id === id) as SeqWindow;
export const FILM_END = SEQS[SEQS.length - 1].to;

export type Cam3 = readonly [number, number, number];
export interface Pose {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
  readonly facing?: 1 | -1;
  readonly sitting?: boolean;
  readonly expression?: "neutral" | "happy" | "grin" | "worried" | "shock" | "smug";
  readonly mood?: "happy" | "neutral" | "shock" | "worried";
}

// Shared HQ state at the S2..S5 joins (cards: #1–3 face up, #4 still "?!", neon title lit)
const HQ_PLAN: Partial<HQProps> = { neon: "HOW TO TRICK\nYOUR BRAIN", neonOn: 1, energy: 0.55, coins: 0.6, alarm: 0, escapeLever: 0 };

export const HANDOFF = {
  // S1 -> S2 (29.033): OUTSIDE, the office. Hero sits at the desk, worried; camera medium on the desk.
  s1s2: {
    at: fr(871),
    world: "apartment",
    cam: APT_VIEW.officeDesk as Cam3,
    apartment: { clock: 10, iconsOrder: 1 } satisfies Partial<ApartmentProps>,
    hero: { x: OFFICE.heroX, y: FLOOR_Y, scale: 1.6, sitting: true, facing: 1, expression: "worried" } satisfies Pose,
  },
  // S2 -> S3 (68.367): INSIDE HQ, wide on the planning board with the neon title lit; the Brain stands right of the board.
  s2s3: {
    at: fr(2051),
    world: "hq",
    cam: [1.15, 780, 510] as Cam3,
    hq: HQ_PLAN,
    brain: { x: 1130, y: FLOOR_Y, scale: 1.0, mood: "happy" } satisfies Pose,
  },
  // S3 -> S4 (116.600): INSIDE HQ at the negotiation table in front of the big screen (table centre HQ_X.table, top y 760;
  // cake plate on the left half, soggy broccoli on the right). The Brain stands behind the right end of the table.
  s3s4: {
    at: fr(3498),
    world: "hq",
    cam: [1.3, HQ_X.table, 600] as Cam3,
    hq: HQ_PLAN,
    table: { x: HQ_X.table, top: 760, w: 520 },
    brain: { x: 1560, y: FLOOR_Y, scale: 0.9, mood: "worried" } satisfies Pose,
  },
  // S4 -> S5 (167.533): INSIDE HQ near the planning board: the Brain and a mini-Hero (Hero scale 0.9) shake hands.
  s4s5: {
    at: fr(5026),
    world: "hq",
    cam: [1.3, 760, 600] as Cam3,
    hq: HQ_PLAN,
    brain: { x: 1010, y: FLOOR_Y, scale: 1.0, mood: "happy" } satisfies Pose,
    miniHero: { x: 1190, y: FLOOR_Y, scale: 0.9, facing: -1, expression: "happy" } satisfies Pose,
  },
  // S5 -> S6 (271.333): the frame is ONE flat colour (MatchFill "fill" ends on it, MatchFill "reveal" starts from it).
  s5s6: { at: fr(8140), world: "colour", color: CANDY },
  // S6 -> S7 (370.867): OUTSIDE, apartment at zoom 1 centred on the kitchen; furniture rearranged (rearrange = 1);
  // a "ZERO MOTIVATION" StormCloud (props2, label) over the kitchen; Hero standing in the kitchen facing right.
  s6s7: {
    at: fr(11126),
    world: "apartment",
    cam: [1, 4910, 540] as Cam3,
    apartment: { rearrange: 1 } satisfies Partial<ApartmentProps>,
    cloud: { x: 4910, y: 230, s: 0.9, label: "ZERO MOTIVATION" },
    hero: { x: 4660, y: FLOOR_Y, scale: 1.7, facing: 1, expression: "neutral" } satisfies Pose,
  },
  // S7 -> S8 (472.200): OUTSIDE, living room; sofa glowing; the "?!" card (TrickCard i=3, faceUp 0, s 1.2) floats above
  // the sofa; Hero at the left doorway looking at it. rearrange stays 1 (sofa at LIVING.sofaX - 160).
  s7s8: {
    at: fr(14166),
    world: "apartment",
    cam: APT_VIEW.living as Cam3,
    apartment: { rearrange: 1, sofaGlow: 1 } satisfies Partial<ApartmentProps>,
    card: { x: LIVING.sofaX - 160, y: 330, s: 1.2, rot: -6 },
    hero: { x: 5590, y: FLOOR_Y, scale: 1.7, facing: 1, expression: "shock" } satisfies Pose,
  },
  // S8 -> S9 (575.667): OUTSIDE, the park; Hero walks LEFT at 110 px/s (heroX(t)), walkPhase = t * 9, facing -1.
  // S9 may ease him to a stop after its first ~0.5 s.
  s8s9: {
    at: fr(17270),
    world: "apartment",
    cam: [1.45, 640, 640] as Cam3,
    apartment: { frontDoor: 0 } satisfies Partial<ApartmentProps>,
    hero: { x: 780, y: FLOOR_Y, scale: 1.7, facing: -1, expression: "happy" } satisfies Pose,
    heroX: (t: number) => 780 - 110 * (t - fr(17270)),
    walkPhase: (t: number) => t * 9,
  },
} as const;

// The S5 -> S6 MATCH colour (the dopamine candy)
export const MATCH_COLOR = CANDY;
