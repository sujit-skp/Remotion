// Story 16 · ACT 15 = PART 15 ("That is why, across cultures…" → "…or Raynaud's phenomenon.") — Claude, 2026-12-02.
//  (continues Part 14's SPINE station) DIVE into the bare board → TRADITIONS world: JAPAN (almost nobody slept on bare wood;
//  a shikibuton ~3 in of cotton on tatami: woven rush straw with micro-give, Flow s51; firm · breathable · no nerve pinching)
//  · hop → KOREA (ondol: a firm padded yo, warmed from beneath in winter, Flow s52) · hop → MOISTURE (3 hazards around
//  Month 6; 1 · up to ~a pint of vapor a night, slats dry it, a mat on tile → condensation + hidden mold, Flow s53; fold + air
//  it every morning) · hop → DUST (2 · mites, dander, pollen, grime settle in the lowest 12 in; a mat 4 in off the floor,
//  Flow s54; keep the floor clean) · hop → COLD (3 · cool air deepens sleep, icy drafts under doors chill joints, vessels
//  constrict; osteoarthritis · poor circulation · Raynaud's). Part 16 continues on the COLD station (the door = its gateway).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT14_END, BOARD14, CLINIC_KEYS, CLINIC_W, ClinicScene } from "./act14";
import { Stamp, cue, mid } from "./lib/cards";
import { HOST_S } from "./lib/cast";
import { FLOW } from "./lib/flow";
import { HostLive } from "./lib/host";
import { Mark, ease } from "./lib/kit";
import { FEET } from "./lib/places";
import { mkScene } from "./lib/scene";
import { Beat, Beats, DraftDoor, DustBand, MoldMat, Ondol, Station, StationWorld, Tatami, hopKeys, sx, worldW } from "./lib/sets13";
import { crossScene, gateRect } from "./lib/travel";
import { SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT14_END;
export const T15 = {
  cultures: at("That is why across cultures", a0),
  nobody: at("almost nobody voluntarily slept on bare wood", a0),
  japan: at("Look at traditional Japanese sleep engineering", a0),
  shiki: at("A shee kee boo ton a firm breathable cotton mattress", a0),
  three: at("roughly three inches thick", a0),
  rests: at("It rests on tatami mats", a0),
  woven: at("tightly woven rush straw panels", a0),
  together: at("Together tatami and", a0),
  free: at("keep hips and shoulders free", a0),
  korea: at("Look at traditional Korean ondol rooms", a0),
  yo: at("a firm padded cotton mat called a yoh", a0),
  warmed: at("warmed gently from beneath during winter", a0),
  drafts: at("so cold floor drafts never chill the joints", a0),
  hazards: at("And floor setups carry three unglamorous hazards", a0),
  first: at("First moisture and mold", a0),
  pint: at("sheds up to about a pint of warm vapor", a0),
  slatted: at("On a slatted frame", a0),
  lay: at("Lay a cotton mat straight onto laminate", a0),
  condenses: at("vapor condenses beneath you", a0),
  breeding: at("breeding hidden mold", a0),
  fold: at("unless you fold and air the mat every morning", a0),
  second: at("Second settled dust and allergens", a0),
  gravity: at("Gravity pulls dust mites", a0),
  lowest: at("lowest twelve inches of any room", a0),
  four: at("Sleeping four inches off the floorboards", a0),
  clean: at("unless your floor stays relentlessly clean", a0),
  third: at("Third cold drafts and stiff joints", a0),
  cool: at("Cool air deepens sleep", a0),
  icy: at("icy winter drafts creeping under doors", a0),
  constricting: at("constricting blood vessels", a0),
  ifYou: at("if you have osteoarthritis", a0),
};
export const ACT15_END = mid("or Raynauds phenomenon", "And be candid about who should skip", a0);

const ST: readonly Station[] = [
  { id: "japan15", fill: "#fbf7ea", neon: "#2fbf71" },
  { id: "korea15", fill: "#fff4ec", neon: "#ff9d3a" },
  { id: "moist15", fill: "#f2f8fc", neon: "#4d8dff" },
  { id: "dust15", fill: "#fbf8f1", neon: "#c79a3a" },
  { id: "cold15", fill: "#f1f6fb", neon: "#6fb7e8" },
];
export const TRAD_W = worldW(ST.length);
const X = [0, 1, 2, 3, 4].map(sx);
const D_BOARD = { from: ACT14_END, to: ACT14_END + 1.0 };
export const TRAD_KEYS = hopKeys(D_BOARD.to, ACT15_END, 0, [
  [T15.korea, 1],
  [T15.hazards, 2],
  [T15.second, 3],
  [T15.third, 4],
]);
/** the door on the COLD station = the gateway into Part 16 */
export const DOOR15 = { x: X[4] - 480, y: 800 } as const;
const HOST_IN = (now: number, a: number, b: number) => ease(now, a, a + 0.4) * (1 - ease(now, b - 0.4, b));

const BEATS: readonly Beat[] = [
  // JAPAN
  { k: "text", t: D_BOARD.to, out: T15.japan, x: X[0], y: 220, s: "ACROSS FLOOR-SLEEPING CULTURES", size: 42 },
  { k: "text", t: T15.japan + 0.35, x: X[0], y: 220, s: "JAPAN · SLEEP ENGINEERING", size: 44 },
  // before Japan: bare wood, crossed out
  { k: "el", t: T15.nobody - 0.4, out: T15.japan - 0.3, x: X[0] - 330, y: 620, pop: true, el: () => <rect x={-260} y={-22} width={520} height={44} rx={6} fill="#b8895f" stroke="#1f1a17" strokeWidth={3} /> },
  { k: "text", t: T15.nobody - 0.4, out: T15.japan - 0.3, x: X[0] - 330, y: 520, s: "BARE WOOD", size: 40, c: "#7a5a3a" },
  { k: "el", t: T15.nobody, out: T15.japan - 0.3, x: X[0] - 80, y: 560, el: () => <Mark x={0} y={0} kind="cross" r={46} /> },
  { k: "el", t: T15.shiki - 0.3, x: X[0] - 330, y: 700, el: (now) => <Tatami w={620} futon={ease(now, T15.shiki, T15.shiki + 0.6)} /> },
  { k: "text", t: T15.shiki, x: X[0] - 330, y: 560, s: "SHIKIBUTON · FIRM COTTON", size: 32 },
  { k: "text", t: T15.three, x: X[0] - 330, y: 610, s: "≈ 3 INCHES THICK", size: 30, c: "#1f6fb2" },
  { k: "text", t: T15.rests, x: X[0] - 330, y: 800, s: "ON TATAMI: WOVEN RUSH STRAW", size: 30, c: "#3a5f4a" },
  { k: "clip", t: D_BOARD.to + 0.4, src: FLOW.s51, x: X[0] + 380, y: 430, w: 480, h: 270 },
  { k: "chip", t: T15.together, x: X[0] + 380, y: 660, s: "FIRM · BREATHABLE · MICRO-GIVE", size: 30, fill: "#eaf7ee" },
  { k: "chip", t: T15.free, x: X[0] + 380, y: 750, s: "NO NERVE PINCHING · NO BURSITIS", size: 28, fill: "#eaf2ff" },
  // KOREA
  { k: "text", t: T15.korea + 0.6, x: X[1], y: 220, s: "KOREA · ONDOL ROOMS", size: 44 },
  { k: "el", t: T15.korea + 0.6, x: X[1] - 300, y: 660, el: (now) => <Ondol w={640} heat={ease(now, T15.warmed, T15.warmed + 0.6)} now={now} /> },
  { k: "text", t: T15.yo, x: X[1] - 300, y: 560, s: "YO · A FIRM PADDED COTTON MAT", size: 30 },
  { k: "text", t: T15.warmed, x: X[1] - 300, y: 820, s: "WARMED FROM BENEATH IN WINTER", size: 30, c: "#e0601f" },
  { k: "clip", t: T15.korea + 0.6, src: FLOW.s52, x: X[1] + 380, y: 430, w: 480, h: 270 },
  { k: "chip", t: T15.drafts, x: X[1] + 380, y: 660, s: "NO COLD DRAFTS ON THE JOINTS", size: 30, fill: "#fff1d6" },
  // MOISTURE
  { k: "text", t: T15.hazards + 0.6, out: T15.first, x: X[2], y: 220, s: "3 HAZARDS AROUND MONTH 6", size: 44, c: "#c0392b" },
  { k: "text", t: T15.first + 0.35, x: X[2], y: 220, s: "1 · MOISTURE + MOLD", size: 44, c: "#1f6fb2" },
  ...(
    [
      ["1 · MOISTURE + MOLD", -480, "#eaf2ff"],
      ["2 · DUST", 0, "#fbf1de"],
      ["3 · COLD DRAFTS", 440, "#eef6fb"],
    ] as const
  ).map(([s, dx, fill], i): Beat => ({ k: "chip", t: T15.hazards + 0.8 + i * 0.4, out: T15.first - 0.2, x: X[2] + dx, y: 470, s, size: 36, fill })),
  { k: "el", t: T15.first, x: X[2] - 250, y: 700, el: (now) => <MoldMat w={600} vapor={ease(now, T15.pint, T15.pint + 0.6)} mold={ease(now, T15.breeding, T15.breeding + 1.0)} now={now} /> },
  { k: "chip", t: T15.pint, x: X[2] - 250, y: 380, s: "UP TO ≈ A PINT OF VAPOR A NIGHT", size: 30, fill: "#eaf2ff" },
  { k: "chip", t: T15.slatted, x: X[2] + 400, y: 320, s: "ON SLATS: AIR DRIES IT ✓", size: 30, fill: "#eaf7ee" },
  { k: "chip", t: T15.lay, x: X[2] + 400, y: 410, s: "ON TILE: IT CONDENSES ✗", size: 30, fill: "#ffe1dc" },
  { k: "clip", t: T15.lay + 0.4, src: FLOW.s53, x: X[2] + 400, y: 590, w: 400, h: 225 },
  { k: "chip", t: T15.fold, x: X[2] - 250, y: 800, s: "FOLD + AIR IT EVERY MORNING", size: 28, fill: "#fff1d6" },
  // DUST
  { k: "text", t: T15.second + 0.6, x: X[3], y: 220, s: "2 · SETTLED DUST + ALLERGENS", size: 44, c: "#8a6d45" },
  { k: "el", t: T15.gravity, x: X[3] - 220, y: 790, el: (now) => <DustBand w={900} band={ease(now, T15.gravity, T15.gravity + 0.8)} now={now} pxPerIn={22} /> },
  { k: "chip", t: T15.gravity, x: X[3] - 220, y: 330, s: "MITES · DANDER · POLLEN · GRIME", size: 30, fill: "#fbf1de" },
  { k: "text", t: T15.lowest, x: X[3] - 220, y: 440, s: "THE LOWEST 12 INCHES", size: 36, c: "#8a6d45" },
  { k: "text", t: T15.four, x: X[3] - 380, y: 680, s: "A MAT 4 IN OFF THE FLOOR", size: 28 },
  { k: "clip", t: T15.second + 0.8, src: FLOW.s54, x: X[3] + 470, y: 430, w: 400, h: 225 },
  { k: "chip", t: T15.clean, x: X[3] + 470, y: 640, s: "KEEP THE FLOOR CLEAN", size: 30, fill: "#eaf7ee" },
  // COLD
  { k: "text", t: T15.third + 0.6, x: X[4], y: 220, s: "3 · COLD DRAFTS + STIFF JOINTS", size: 44, c: "#1f6fb2" },
  { k: "el", t: T15.third + 0.6, x: DOOR15.x, y: DOOR15.y, el: (now) => <DraftDoor k={ease(now, T15.icy, T15.icy + 0.6)} now={now} /> },
  { k: "chip", t: T15.cool, x: X[4] + 250, y: 330, s: "COOL AIR DEEPENS SLEEP ✓", size: 30, fill: "#eaf7ee" },
  { k: "chip", t: T15.icy, x: X[4] + 250, y: 420, s: "ICY DRAFTS CHILL JOINTS ✗", size: 30, fill: "#ffe1dc" },
  { k: "text", t: T15.constricting, x: X[4] + 250, y: 520, s: "VESSELS CONSTRICT · STIFFER MORNINGS", size: 30, c: "#c2560f" },
  {
    k: "card",
    t: T15.ifYou,
    x: X[4] + 250,
    y: 660,
    w: 760,
    h: 140,
    fill: "#fff1d6",
    lines: [
      { s: "IF YOU HAVE", size: 28 },
      { s: "OSTEOARTHRITIS · POOR CIRCULATION · RAYNAUD'S", size: 28, c: "#b23a2a" },
    ],
  },
];

export const TradBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const hostO = now < T15.hazards ? 0 : now < T15.second ? HOST_IN(now, T15.hazards + 1.0, T15.second - 0.2) : 0;
  return (
    <SafeShot now={now} keys={TRAD_KEYS} worldW={TRAD_W} shot="bd-trad15">
      <StationWorld stations={ST} wall="#eef3ef" floor="#cfdccf">
        <Beats now={now} beats={BEATS} />
        {hostO > 0.01 && (
          <g opacity={hostO}>
            <HostLive now={now} x={X[2] - 760} y={FEET} scale={HOST_S} pose="free" rightArm={112} pointer="point" />
          </g>
        )}
      </StationWorld>
    </SafeShot>
  );
};
export const TradScene: React.FC<{ readonly now: number }> = ({ now }) => (
  <>
    <TradBody now={now} />
    <Stamp now={now} at={T15.nobody} x={960} y={965} t="ALMOST NOBODY SLEPT ON BARE WOOD" size={40} rot={-4} c="#2a9d8f" out={T15.korea - 0.3} />
  </>
);

export const ACT15_SCENES = [
  crossScene("B15-BoardDive", D_BOARD.from, D_BOARD.to, {
    outer: ClinicScene,
    inner: TradScene,
    portal: gateRect(CLINIC_KEYS, D_BOARD.from, CLINIC_W, BOARD14.x - BOARD14.w / 2, BOARD14.y - 190, BOARD14.w, BOARD14.h + 190, 8),
    innerBg: "#eef3ef",
  }),
  mkScene("B15-Trad", D_BOARD.to, ACT15_END, TradScene),
];

export const ACT15_SFX: SfxCue[] = [
  cue(D_BOARD.from + 0.05, "whoosh"),
  cue(T15.nobody, "slam", 0.35),
  cue(T15.japan, "ding"),
  cue(T15.shiki, "pop"),
  cue(T15.three, "click"),
  cue(T15.rests, "swipe"),
  cue(T15.together, "pop-small"),
  cue(T15.free, "click"),
  cue(T15.korea + 0.3, "whoosh-soft"),
  cue(T15.yo, "pop"),
  cue(T15.warmed, "sparkle-twinkle"),
  cue(T15.drafts, "click"),
  cue(T15.hazards + 0.3, "whoosh-soft"),
  cue(T15.first, "ding"),
  cue(T15.pint, "drip"),
  cue(T15.slatted, "pop-small"),
  cue(T15.lay, "click"),
  cue(T15.breeding, "swipe"),
  cue(T15.fold, "pop"),
  cue(T15.second + 0.3, "whoosh-soft"),
  cue(T15.gravity, "swipe"),
  cue(T15.lowest, "click"),
  cue(T15.four, "pop-small"),
  cue(T15.clean, "ding"),
  cue(T15.third + 0.3, "whoosh-soft"),
  cue(T15.cool, "pop"),
  cue(T15.icy, "swipe"),
  cue(T15.constricting, "click"),
  cue(T15.ifYou, "pop-small"),
];
