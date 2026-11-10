// "The Ant and the Grasshopper: 100 Golden Berries" (Cucu Adventures, story 8). One film timed to the voiceover;
// parts are windows of it (render-parts.mjs cuts on scene boundaries). Camera rules (user, 2026-11-10): the camera TRAVELS
// from one place to the next (no cuts between places), and whoever is talking gets the focus.
// Built so far: part 1 (voice 0:00–2:14 — the hook, then Good Morning, Cozy Hill).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { type Cam, type CamKey, Shot, camAt, holdKeys } from "../Pigs/cam";
import { AntPopDefs, Berry, Bramble, Milo, Ollie, Pebble, Rosie, Sunny } from "./cast";
import { BAKERY, BROOK2, Bakery, BerryLeaves, BerryTree, BrookSide, ForegroundBush, MEADOW, Meadow, NightHill, SHIVER2, SHIVER_ANG, ShiverPath, TREE, Wagon, brookFeet, meadowFeet, rockH, shiverFeet } from "./sets";
import { TITLE_FONT } from "./theme";
import { FPS, LINES, VO_DURATION, lineAt, lineEnd, sectionCut, talkOf, wordAt } from "./timing";

// ---------------------------------------------------------------- helpers
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (k: number) => {
  const c = clamp01(k);
  return c * c * (3 - 2 * c);
};
const ramp = (now: number, a: number, b: number) => ease((now - a) / Math.max(0.001, b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const at = (x: number, y: number, el: React.ReactNode, extra = "") => <g transform={`translate(${x} ${y})${extra}`}>{el}</g>;
/** move: smooth camera change to framing f over d seconds starting at t (holds in between = still shots) */
const mv = (t: number, f: readonly [number, number, number], d = 0.8) => [t, d, f] as const;
const rot = (px: number, py: number, cx: number, cy: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  return [cx + (px - cx) * Math.cos(a) - (py - cy) * Math.sin(a), cy + (px - cx) * Math.sin(a) + (py - cy) * Math.cos(a)];
};
/** Milo's right hand in world space (he holds the checklist / wagon rope there). */
const miloHandR = (x: number, feet: number, s: number, armR: number): [number, number] => {
  const [px, py] = rot(648, 540, 440, 505, -armR);
  const k = (s * 400) / 820;
  return [x + (px - 370) * k, feet + (py - 915) * k];
};
const miloHandL = (x: number, feet: number, s: number, armL: number): [number, number] => {
  const [px, py] = rot(92, 540, 300, 505, armL);
  const k = (s * 400) / 820;
  return [x + (px - 370) * k, feet + (py - 915) * k];
};

// sizes (world px tall at these scales: Milo 440, Pebble 288, Rosie 280, Sunny 520)
const MILO_S = 1.1;
const PEB_S = 0.72;
const ROSIE_S = 0.7;
const SUNNY_S = 1.3;

export const PART1_END = sectionCut(3); // the gap before "Whoa! Look up in the sky!"
export const PART2_END = sectionCut(4); // the gap before "Shh! Tiptoe, everyone" (Part 3 travels on to the brook)
export const PART3_END = lineAt(45) - 0.06; // after "La, la, hee hee!" + its join-in pause, before Ollie wakes
export const PART4_END = sectionCut(5); // the gap before "Whoa! Look at the Giant Honey-Berry Tree!"
export const PART5_END = sectionCut(6); // the gap before "But oh, look at Sunny" (Part 6: the super jump)
export const PART6_END = sectionCut(8); // the gap before ROSIE "Oh, wonderful!" (Part 7: inside Cozy Hill)
export const PART7_END = sectionCut(9); // the gap before "Look how cosy everyone is now" (Part 8: the cosy night + goodnight)

// ---------------------------------------------------------------- the hook (0 – 7.7): first snow at the berry tree
const HOOK_SWIRL = 7.7; // the rewind swirl back to the autumn morning
const JUMP_A = 0.8;
const JUMP_B = 2.2;
// Sunny reaches with his fiddle arm (armR 60): that hand sits +68, -279 from his feet at s = 1, so it lands on the berry
const PEAK: [number, number] = [TREE.top[0] + 30 - 68, TREE.top[1] + 30 + 279];
const PAD: [number, number] = [400, 975];
const sunnyHook = (now: number): { x: number; y: number; crouch: number; air: number } => {
  if (now < JUMP_A) return { x: PAD[0], y: PAD[1], crouch: ramp(now, 0.2, JUMP_A), air: 0 };
  const k = ease((now - JUMP_A) / (JUMP_B - JUMP_A));
  const x = lerp(PAD[0], PEAK[0], k);
  const y = lerp(PAD[1], PEAK[1], k) - Math.sin(Math.min(1, (now - JUMP_A) / (JUMP_B - JUMP_A)) * Math.PI) * 160;
  return { x, y: now < JUMP_B ? y : PEAK[1] + Math.sin(now * 2.2) * 8, crouch: 0, air: 1 };
};
const HOOK_TREE_KEYS: CamKey[] = [
  [0, 1, 960, 540],
  [1.0, 1, 960, 540],
  [2.3, 1.08, 960, 540], // a gentle push only: Milo and Pebble at the foot of the tree stay fully in
  [HOOK_SWIRL, 1.1, 960, 540],
];

// ---------------------------------------------------------------- the hook, part 2 (7.7 – 23.9): the autumn path by Sunny's stage
const ST = MEADOW.stump;
const STAGE_TOP = MEADOW.groundY - 150 + 4; // Sunny's feet on the stump
const miloHookX = (now: number) => lerp(1700, 1950, ramp(now, 7.9, 12.4));
const sunnyHop = (now: number): [number, number] => {
  // on the stump, then three bouncy hops toward Milo and back during his line, landing back on the stump at 17.4
  if (now < 12.9 || now > 17.4) return [ST, STAGE_TOP];
  const k = (now - 12.9) / 4.5;
  const hop = Math.abs(Math.sin(k * Math.PI * 3));
  const x = lerp(ST, 2280, Math.sin(k * Math.PI));
  const ground = lerp(STAGE_TOP, 1000, Math.sin(k * Math.PI) > 0.35 ? 1 : Math.sin(k * Math.PI) / 0.35);
  return [x, ground - hop * 170];
};
const HOOK_PATH_KEYS = holdKeys([1.72, 1830, 720], [mv(12.7, [1.15, 2150, 610], 0.7), mv(17.45, [1, 2200, 540], 0.8)]);

// ---------------------------------------------------------------- section 2 (24 – 133.6): Good Morning, Cozy Hill
const DOOR: [number, number] = [MEADOW.hill, 905];
// everyone stands to the RIGHT of the door, so the doorway stays clear for the dive into the pantry
const MILO_X = 900;
const PEB_X = 560;
const ROSIE_X = 1300;
const ROSIE_FEET = 870;
const WAGON_X = 1680;
const DOORWAY: [number, number] = [MEADOW.hill, MEADOW.groundY - 100 * 0.85];
const T_DOOR = 35.4;
const T_MILO_OUT: [number, number] = [35.6, 39.0];
const T_PEB_OUT: [number, number] = [45.6, 50.6];
const T_ROSIE_OUT: [number, number] = [64.0, 67.0];
const T_JAR_IN: [number, number] = [wordAt(11, "jar") + 0.2, lineEnd(11) + 0.1];
const T_JAR_OUT: [number, number] = [lineEnd(14) + 0.05, lineAt(15) + 0.55];
const T_WAGON: [number, number] = [lineAt(15) + 0.4, lineAt(15) + 2.4];
const T_LIST = wordAt(16, "checklist");
const T_TO_WAGON: [number, number] = [wordAt(16, "wagon") + 0.1, wordAt(16, "wagon") + 2.8];
const T_ROSIE_HOME: [number, number] = [lineEnd(15) + 0.6, lineEnd(15) + 3.4];
const T_MARCH = wordAt(16, "march");
const MILO_AT_WAGON = WAGON_X + 300;
const ROSIE_FLY = 380; // her flight arcs high over the others' heads

// ---------------------------------------------------------------- section 3 (133.6 – 268.6): Sunny's dandelion stage
// x-extents at these sizes: Sunny on the stump 2434–2766 (top 234, feet 754) · on the ground top 470 · Milo stops at 3700
// (3585–3815, top 550) · wagon 3400 (3304–3496) · Pebble stops at 1750 (1680–1820), later 2150 (2080–2220).
const MILO_STOP = 3700;
const PEB_STOP = 1750;
const PEB_COUNT_X = 2150;
const SUNNY_GROUND_X = 2150;
const T_SUNNY_UP = lineAt(17) + 1.8; // springs up from behind the dandelion at 2390 once Milo has walked past it (his left edge > 2566)
const T_SUNNY_PEAK = T_SUNNY_UP + 1.5;
const T_SUNNY_HOP = T_SUNNY_PEAK + 1.6; // hops over to the stump
const T_SUNNY_LAND = lineAt(18) - 0.25;
const T_MUSH = wordAt(19, "mushrooms");
const T_HOP_DOWN = wordAt(22, "hop");
const T_HOP_UP = lineAt(24) + 0.1; // back up on the stump, clearing the ground for Pebble
const T_PEB_TO_COUNT: [number, number] = [lineAt(24) + 0.3, lineAt(24) + 3.3];
const T_GLOW = wordAt(24, "leaves");
const T_LIFT = ["one", "two", "three", "four", "five"].map((w) => wordAt(26, w));
const T_KIDS = ["one", "two", "three", "four", "five"].map((w) => wordAt(27, w));
const FLY = 0.9; // a berry's flight from its leaf into the wagon
const T_LIST2 = wordAt(34, "looked");
const T_MARCH2 = wordAt(34, "marched");
const MILO_WALK = 140; // px/s
const PEB_WALK = 140;
const leafX = (i: number) => MEADOW.stump - 200 + i * 95;
const leafY = (i: number) => MEADOW.groundY + 70 + (i % 2) * 14;
const WAGON_TOP = (x: number) => meadowFeet(x) - 70;

// ---------------------------------------------------------------- section 4a (268.6 – 354.9): Giggle Brook, Ollie asleep
// x-extents: Pebble 4870 (4800–4940, top 702) · Sunny on the bank 5180 (5014–5346, top 470), on the log 6110 (5944–6276, top 465)
// · wagon 5430 (5334–5526, handle to 5614) · Milo on the bank 5730 (arms 5588–5872, top 550), pushing at 6300 · Ollie s 1.15 at 6650 (6380–6920, top 529).
const OLLIE_S = 1.15;
const PEB_BANK_X = 4700;
const SUNNY_BANK_X = 5020; // 4854–5186: out of PEB_BANK (to 4820) and of BRIDGE (from 5279)
const SUNNY_LOG_X = 6110;
const WAGON_BANK_X = 5430;
const MILO_BANK_X = 5730; // his arms reach 5588–5872 (QC of Part3-4K v1: at 5770 they touched the BRIDGE edge and showed in SUNNY_LOG)
const MILO_PUSH_X = 6230; // his hand on Ollie's side, his head clear of the wing even when he leans
const T_LEAVE: [number, number] = [wordAt(36, "i'll"), wordAt(36, "i'll") + 2.1]; // onto the log to push
const T_BACK: [number, number] = [lineAt(39) + 0.4, lineAt(39) + 2.8]; // back to the bank, slumped
const T_SUNNY_TO_LOG: [number, number] = [lineAt(40) + 0.1, lineAt(40) + 1.1];
const T_TWIG = wordAt(42, "put");
const T_FIDDLE_UP = wordAt(42, "this");
const T_NOTES = lineAt(44);
const groundFeet = (x: number) => (x < BROOK2.x0 ? meadowFeet(x) : x < SHIVER2.x0 ? brookFeet(x) : shiverFeet(x));
/** Milo after Part 2: speeds up through the plant wipe, tiptoes to the bank, onto the log to push, back to the bank. */
const miloBrookX = (now: number) => {
  const x0 = MILO_STOP + (PART2_END - T_MARCH2) * MILO_WALK;
  const tau = Math.min(now - PART2_END, 3.94);
  let x = x0 + 140 * tau + 15 * tau * tau;
  if (now > PART2_END + 3.94) x = Math.min(MILO_BANK_X, x + 165 * (now - PART2_END - 3.94));
  x = lerp(x, MILO_PUSH_X, ramp(now, T_LEAVE[0], T_LEAVE[1]));
  x = lerp(x, MILO_BANK_X, ramp(now, T_BACK[0], T_BACK[1]));
  if (now > T_CROSS) x = miloCrossX(now);
  return x;
};
// ---------------------------------------------------------------- section 4b (354.9 – 423.8): Ollie wakes, 2 berries, the crossing
const T_EYE: [number, number] = [wordAt(45, "hoo") + 0.05, wordAt(45, "hoo", 2) + 0.05];
const T_WING: [number, number] = [wordAt(47, "look") - 0.1, wordAt(47, "look") + 0.5];
const T_ROLL: [number, number] = [lineAt(48) + 0.1, lineAt(48) + 1.0];
const T_B2 = [wordAt(50, "ninety-six"), wordAt(50, "ninety-seven")];
const FLY2 = 1.1;
const T_OLLIE_OFF: [number, number] = [lineEnd(50) + 0.1, lineEnd(50) + 3.0];
const T_CROSS = lineAt(51) + 0.7; // "The bridge is clear!…" — everyone crosses the log
const T_TAP: [number, number] = [wordAt(54, "milo's") - 0.4, wordAt(54, "one") + 0.3];
const CROSS_WALK = 110; // px/s
const miloCrossBase = (now: number) => MILO_BANK_X + CROSS_WALK * (Math.min(now, T_TAP[0]) - T_CROSS) + (now > T_TAP[1] - 0.5 ? CROSS_WALK * (now - T_TAP[1] + 0.5) : 0);
/** Milo on the crossing; after Part 4 he walks on at 160 px/s to the berry tree and stops at `MILO_TREE_X`. */
const miloCrossX = (now: number) => (now <= PART4_END ? miloCrossBase(now) : now <= PART5_END ? Math.min(MILO_TREE_X, miloCrossBase(PART4_END) + 160 * (now - PART4_END)) : milo6X(now));
/** standing still at the tree (Part 5 + the start of Part 6); from `T_GO` to the top of Shiver Hill his feet keep going (they spin on the frost) */
const arrived = (now: number) => now > PART4_END && !(now > T_GO && now < T_TOP) && (now >= T_GO || miloCrossX(now) >= MILO_TREE_X - 1);
const tapOf = (now: number) => (now > T_TAP[0] + 0.6 && now < T_TAP[1] - 0.8 ? Math.max(0, Math.sin((now - T_TAP[0]) * 9)) : 0);
const miloBrookWalking = (now: number) => (now > PART2_END && miloBrookX(now) < MILO_BANK_X - 1 && now < T_LEAVE[0]) || (now > T_LEAVE[0] && now < T_LEAVE[1]) || (now > T_BACK[0] && now < T_BACK[1]) || (now > T_CROSS && (now < T_TAP[0] || now > T_TAP[1] - 0.5) && !arrived(now));

// ---------------------------------------------------------------- section 6 (423.8 – 559.6): the Giant Honey-Berry Tree
// The tree set (1920 wide, the hook's set) sits at world x + 8400; its sky covers the brook's last 80 px, so frames start at 8440.
// x-extents: Pebble 8914 (8844–8984, top 702) · wagon 9160 (9064–9256) · Milo 9460 (arms 9318–9602, top 550)
// · Sunny 10060 (9894–10226, top 470) · Bramble s 0.55 on the right fork 9490 / 310 (9407–9538, top 90).
// The low branch's blue · golden · red berries: 8980 / 9070 / 9160, y 630 (r 30); the middle-branch berry 9650 / 480;
// the 100th berry on the top twig 9390 / 280.
const TX = 8400;
const MILO_TREE_X = 9460;
const SUNNY_TREE_X = 10060;
const BRAMBLE_XY: [number, number] = [TX + 1090, 310];
const T_BANANA = wordAt(56, "banana");
const T_AHA = wordAt(58, "aha");
const T_B3 = [wordAt(65, "ninety-eight"), wordAt(65, "ninety-nine")]; // the two golden berries land in the wagon (98, 99)
const SLIDE_T = 1.6; // seconds down the leaf slide
const T_SNOW: [number, number] = [wordAt(69, "sky"), wordAt(69, "snowflakes") + 0.5];
const LOOK_UP: [number, number] = [wordAt(66, "where"), lineEnd(68) + 0.3];
// the leaf slide: a curly green ribbon from the golden berry down into the wagon (cubic bezier)
const SLIDE: [number, number][] = [[TX + 670, 650], [TX + 560, 760], [TX + 860, 740], [TX + 760, 846]];
const bez = (k: number): [number, number] => {
  const [p0, p1, p2, p3] = SLIDE;
  const u = 1 - k;
  return [0, 1].map((j) => u * u * u * p0[j] + 3 * u * u * k * p1[j] + 3 * u * k * k * p2[j] + k * k * k * p3[j]) as [number, number];
};
// ---------------------------------------------------------------- sections 7–8a (559.6 – 701.3): the super jump, then Shiver Hill
// The jump replays the cold open (crouch on the count, BOING, the fiddle-arm reach to the 100th berry), from Sunny's spot.
// Sunny's fiddle hand with armR 60 sits at +88, −363 from his feet (s 1.3), so the peak puts that hand on the top berry.
const T_JUMP = lineAt(76) + 0.1; // "Super boing!"
const T_PEAK = T_JUMP + 1.4;
const T_GRAB = T_PEAK;
const T_LAND = T_PEAK + 1.0;
const T100 = T_LAND + 0.75; // the 100th berry lands in the wagon, just before PEBBLE "One hundred!"
const PEAK6: [number, number] = [TX + 990 - 88, 280 + 363];
const T_GO = lineEnd(78) + 0.2; // "…before the snow gets too deep!" — off to Shiver Hill
const T_SLIP = lineAt(80); // "Uh oh!… sliding backward!"
const T_CLIMB = lineAt(83); // "It's working!" — up the hill on Sunny's beat
const T_TOP = lineAt(88) - 0.3; // "They made it!"
const T_DOOR6 = lineAt(88) + 0.3; // Rosie flings Cozy Hill's door open
const BEAT = 0.6; // the music's beat (100 bpm): one pull per beat
const SLIP_BACK = 160;
const MILO_TOP_X = 13560;
const SUNNY_END_X = 14540;
const ROSIE6: [number, number] = [14060, 650];
const T_FROST = T_GO + (SHIVER2.frost - 9460) / 165;
const milo6X = (now: number) => {
  if (now < T_GO) return 9460;
  if (now < T_SLIP) return Math.min(SHIVER2.frost, 9460 + 165 * (now - T_GO));
  if (now < T_CLIMB) return SHIVER2.frost - SLIP_BACK * ramp(now, T_SLIP, T_SLIP + 2.4);
  const n = Math.floor((T_TOP - T_CLIMB) / BEAT);
  const k = Math.min(n, (now - T_CLIMB) / BEAT);
  const steps = Math.floor(k) + ease(k - Math.floor(k));
  return SHIVER2.frost - SLIP_BACK + (MILO_TOP_X - SHIVER2.frost + SLIP_BACK) * (steps / n);
};
const sunny6X = (now: number) => {
  const mx = milo6X(now);
  if (now < T_SLIP) return Math.max(10060, mx + 450);
  if (now < T_CLIMB) return lerp(SHIVER2.frost + 450, SHIVER2.rock, ramp(now, T_SLIP, T_SLIP + 1.2)); // hops on ahead to his flat rock
  return Math.min(SUNNY_END_X, Math.max(SHIVER2.rock, mx + 450) + (SUNNY_END_X - MILO_TOP_X - 450) * ramp(now, T_TOP - 3, T_TOP - 1));
};
const sunny6 = (now: number) => {
  let x = 10060;
  let y = 990;
  let armR = 0;
  let flip = 1;
  let play = 0;
  const crouch = ramp(now, wordAt(75, "one"), wordAt(75, "three", 2) + 0.4) * (1 - ramp(now, T_JUMP, T_JUMP + 0.15));
  if (now >= T_JUMP && now < T_LAND) {
    if (now < T_PEAK) {
      const k = (now - T_JUMP) / (T_PEAK - T_JUMP);
      x = lerp(10060, PEAK6[0], ease(k));
      y = lerp(990, PEAK6[1], ease(k)) - Math.sin(k * Math.PI) * 160;
    } else if (now < T_PEAK + 0.25) [x, y] = [PEAK6[0], PEAK6[1] + Math.sin((now - T_PEAK) * 6) * 6];
    else [x, y] = arc(now, T_PEAK + 0.25, T_LAND, PEAK6, [10060, 990], 40);
    armR = 60;
  } else if (now >= T_GO) {
    x = sunny6X(now);
    const moving = Math.abs(sunny6X(now) - sunny6X(now - 0.05)) > 0.4;
    y = groundFeet(x) - rockH(x) - (moving ? Math.abs(Math.sin(now * 5)) * 60 : 0);
    flip = now > lineAt(82) - 0.3 && now < T_CLIMB ? -1 : 1; // turns to call down to Milo
    play = now > lineEnd(82) - 0.2 && now < T_TOP + 1 ? 1 : 0; // plays the beat all the way up
  }
  if (now < T_JUMP) x += Math.sin(now * 47) * 2.5; // still shivering
  return { on: true, x, y, play, flip, tilt: 0, sq: 1 - 0.14 * crouch, armR };
};
const fy6 = (x: number) => Math.max(470, Math.min(610, groundFeet(x) - 180));

const env = (now: number, a: number, d: number) => (now < a || now > a + d ? 0 : Math.min(1, 3 * Math.sin(((now - a) / d) * Math.PI)));

const WIDE: readonly [number, number, number] = [1, 960, 540];
// every framing keeps each character fully in or fully out (Pebble 490–630, Milo 750–1050, Rosie 1116–1484, wagon 1584–1864)
const MILO_OUT: readonly [number, number, number] = [1.45, 700, 640];
const PEB_FOCUS: readonly [number, number, number] = [1.75, 548, 700]; // Pebble + Milo, Rosie out
const ROSIE_OUT: readonly [number, number, number] = [1.25, 800, 620]; // all three
const ROSIE_FOCUS: readonly [number, number, number] = [1.75, 1190, 700]; // Rosie + Milo, Pebble out
const DOOR_IN: readonly [number, number, number] = [24, DOORWAY[0], DOORWAY[1]];
const GROUP: readonly [number, number, number] = [1.05, 1000, 560]; // everyone + the wagon
const MILO_TALK: readonly [number, number, number] = [1.6, 1310, 700]; // Milo + wagon (Rosie flies home), Pebble out
const MILO_WAGON: readonly [number, number, number] = [1.6, 1850, 700];
const MARCH_ON: readonly [number, number, number] = [1.3, 2200, 640];
const ENTRANCE: readonly [number, number, number] = [1.0, 2620, 540]; // 1660–3580
const SUNNY_CU: readonly [number, number, number] = [1.8, 2403, 495]; // 1870–2937 / 195–795 (antenna tips ≥ 60 px from the top)
const STAGE_WIDE: readonly [number, number, number] = [1.0, 2600, 540]; // 1640–3560 (Milo out)
const PEB_CU: readonly [number, number, number] = [2.2, 1750, 760]; // 1314–2186 / 515–1005
const MILO_CU: readonly [number, number, number] = [1.93, 3557, 730]; // 3060–4055 / 450–1010: Milo + the whole wagon and pole, Sunny out
const COUNT: readonly [number, number, number] = [1.25, 2778, 632]; // 2010–3546 / 200–1064: Pebble, Sunny, leaves, whole wagon; Milo out
const SUNNY_CU2: readonly [number, number, number] = [1.8, 2764, 495]; // 2230–3297 / 195–795
const PEB_CU2: readonly [number, number, number] = [2.2, 1991, 760]; // 1555–2428
const STAGE_ALL: readonly [number, number, number] = [1.0, 2980, 540]; // 2020–3940: everyone, Pebble (2080) and Milo's checklist (to 3875) ≥ 60 px from the edges
const MARCH_TO_BROOK: readonly [number, number, number] = [1.6, 4300, 700];
const BRIDGE: readonly [number, number, number] = [1.132, 6127, 603]; // 5279–6975 / 126–1080 (feet ~107 px above the bottom, the log in view): the parked wagon (whole, with its handle), Milo, Sunny on the log, Ollie; Pebble out
const PUSH: readonly [number, number, number] = [1.93, 6560, 740]; // 6062–7057 / 460–1020: Milo pushing + Ollie
const PEB_BANK: readonly [number, number, number] = [2.2, 4384, 760]; // 3948–4820 / 515–1006: Pebble (4630–4770), Sunny (4854) out
const SUNNY_LOG: readonly [number, number, number] = [1.65, 6485, 705]; // 5903–7067 / 378–1032: Sunny (5944) + Ollie; Milo's arms (to 5872) out
const OLLIE_CU: readonly [number, number, number] = [1.86, 6806, 759]; // 6290–7322 / 469–1049: Ollie (+ the berries by his wing), Sunny (6276) out
const COUNT2: readonly [number, number, number] = [1.087, 6197, 583]; // 5314–7080 / 86–1080: wagon, Milo, Sunny, Ollie + the berries' flight; Pebble out
const TREE_WIDE: readonly [number, number, number] = [1, TX + 1000, 540]; // 8440–10360: the whole tree, everyone, Bramble
const BRAMBLE_CU: readonly [number, number, number] = [2.6, 9480, 230]; // 9111–9849 / 22–438: Bramble + the top berry; the ground cast out (tops ≥ 470)
const PEB_TREE: readonly [number, number, number] = [2.0, 9223, 740]; // 8743–9703 / 470–1010: Pebble, wagon, Milo (antennae 160 px below the top, clear of the counter); Sunny out
const MILO_TREE: readonly [number, number, number] = [2.0, 9280, 740]; // 8800–9760 / 470–1010: Milo (+ Pebble, wagon); Sunny out
const SUNNY_TREE: readonly [number, number, number] = [1.5, 9660, 720]; // 9020–10300 / 360–1080 (Sunny's fiddle reaches ~10250): Sunny, Milo, wagon; Pebble out
const BERRY_CU: readonly [number, number, number] = [3.5, 9070, 535]; // 8796–9344 / 381–690: the three low-branch berries; Milo + Pebble out
const SLIDE_SHOT: readonly [number, number, number] = [1.6, 9280, 730]; // 8680–9880 / 392–1067: both golden berries' paths, the wagon, Pebble, Milo; Sunny out
const TOP_CU: readonly [number, number, number] = [2.2, 9390, 290]; // 8954–9826 / 45–535: the 100th berry on its twig + Bramble; the ground cast out
const SUNNY_COLD: readonly [number, number, number] = [1.85, 9789, 728]; // 9270–10308 / 436–1020: Sunny (antennae ≥ 60 px down) + Milo; wagon out
const SLIP: readonly [number, number, number] = [1.6, 10990, 742]; // 10390–11590 / 405–1080: Milo (frost 11350 / slid back 11190), wagon, Pebble; Sunny out
const SUNNY_ROCK: readonly [number, number, number] = [1.8, 12112, 560]; // 11578–12645 / 260–860 (Sunny top 295, feet 815): Sunny on his rock; Milo out
const TOP_WIDE: readonly [number, number, number] = [1, 13820, 540]; // 12860–14780: Pebble, wagon, Milo, the door + Rosie, Sunny
const MILO_SMILE: readonly [number, number, number] = [2.0, 13840, 545]; // 13360–14320 / 275–815 (Milo top 320, feet 760): Milo smiling, the open door + Rosie; wagon + Sunny out
const MILO_TAP: readonly [number, number, number] = [1.6, 7739, 712]; // 7139–8339 / 375–1050: Milo (centre) + the whole wagon (from 7207) + Sunny (antennae ~200 px below the top, clear of the counter); Pebble out

const S2_KEYS = holdKeys(WIDE, [
  mv(lineAt(5) - 0.2, MILO_OUT), // "Out of Cozy Hill marched little Milo!"
  mv(lineAt(6) - 0.2, PEB_FOCUS), // "Behind him came… Pebble"
  mv(lineAt(8) - 0.2, ROSIE_OUT), // "And buzzing out last came Queen Rosie"
  mv(lineAt(9) - 0.2, ROSIE_FOCUS), // ROSIE
  mv(lineAt(10) - 0.15, PEB_FOCUS, 0.5), // PEBBLE "The first snowflake! Ooh!"
  mv(lineAt(11) - 0.15, ROSIE_OUT, 0.6), // ROSIE: the winter pantry (wide, the door in view for the dive)
  [T_JAR_IN[0], 0.001, ROSIE_OUT] as const, // (the dive in/out is drawn by diveCam below)
  [T_JAR_OUT[1], 0.001, GROUP] as const, // back out: Rosie rolls out the wagon
  mv(lineAt(16) - 0.15, MILO_TALK, 0.7), // MILO "Rest? No time for resting…"
  [T_TO_WAGON[0], T_TO_WAGON[1] - T_TO_WAGON[0], MILO_WAGON] as const, // he walks over to the wagon
  [T_MARCH, PART1_END + 1.2 - T_MARCH, MARCH_ON] as const, // "March, march, march!" — the camera travels on with them
  // ---- part 2
  mv(PART1_END + 1.2, ENTRANCE, 0.9), // "Whoa! Look up in the sky!"
  mv(lineAt(18) - 0.18, SUNNY_CU, 0.7), // SUNNY "Boing-a-de-boing!"
  mv(T_MUSH - 0.1, STAGE_WIDE, 0.7), // "…even the mushrooms wiggled!"
  mv(lineAt(20) - 0.15, PEB_CU, 0.6), // PEBBLE
  mv(lineAt(21) - 0.15, MILO_CU, 0.7), // MILO
  mv(lineAt(22) - 0.15, SUNNY_CU, 0.7), // SUNNY "Tonight?…"
  mv(T_HOP_DOWN - 0.2, STAGE_WIDE, 0.7), // he hops down to the ground
  mv(lineAt(23) - 0.15, MILO_CU, 0.7), // MILO "I can't hop…"
  mv(wordAt(24, "stump") - 0.2, COUNT, 0.8), // "…past the stump! Look under those five leaves"
  mv(lineAt(29) - 0.15, SUNNY_CU2, 0.7), // SUNNY "Here's a song for the road!"
  mv(lineAt(30) - 0.15, PEB_CU2, 0.6), // PEBBLE "Again, Sunny!"
  mv(lineAt(31) - 0.15, STAGE_ALL, 0.8), // sing it with Sunny (Milo in view, not singing)
  mv(wordAt(34, "but") - 0.15, MILO_CU, 0.7), // "But Milo didn't sing…"
  [T_MARCH2, PART2_END + 1.5 - T_MARCH2, MARCH_TO_BROOK] as const, // "…and marched on" — travelling on toward the brook
  // ---- part 3: follow Milo through the plant wipe, then the bridge
  mv(PART2_END + 1.5, [1.4, 4345, 700], 1.44),
  mv(PART2_END + 2.94, [1.4, 4738, 700], 1.9),
  mv(wordAt(35, "look"), BRIDGE, 1.0), // "Look who is sitting on the log bridge"
  mv(lineAt(37) - 0.2, PUSH, 0.6), // "Push! Push!"
  mv(lineAt(38) - 0.18, PEB_BANK, 0.7), // PEBBLE "as big as ten pumpkins"
  mv(lineAt(39) - 0.18, BRIDGE, 0.7), // MILO "Oh no…" (walks back)
  mv(T_SUNNY_TO_LOG[1] - 0.1, SUNNY_LOG, 0.7), // SUNNY "Pushing hard doesn't wake up a sleepy owl…"
  mv(lineAt(41) - 0.18, BRIDGE, 0.6), // MILO "A song?"
  mv(lineAt(42) - 0.18, SUNNY_LOG, 0.6), // SUNNY "Let's find out!…"
  mv(lineAt(43) - 0.18, PEB_BANK, 0.7), // "Have you got your pretend fiddle ready?" (Pebble with her twig)
  mv(wordAt(43, "when"), BRIDGE, 0.8), // the count + "La, la, hee hee!"
  // ---- part 4
  mv(lineAt(45) - 0.15, OLLIE_CU, 0.6), // OLLIE wakes
  mv(lineAt(46) - 0.15, SUNNY_LOG, 0.6), // SUNNY "Good afternoon, Ollie!"
  mv(lineAt(47) - 0.15, OLLIE_CU, 0.6), // OLLIE "Oh, silly me!… look what I found"
  mv(lineAt(49) - 0.15, BRIDGE, 0.7), // MILO "Two whole berries?…"
  mv(lineAt(50) - 0.15, COUNT2, 0.8), // "Ninety-six! Ninety-seven!" (+ Ollie flies off)
  // the crossing: the camera travels with Milo (frame centred 100 px behind him, z 1.15: Pebble, wagon, Milo and Sunny all in)
  ...[0, 2.5, 5, 7.5, 10, 12.5, 15].map((d) => mv(T_CROSS + d, [1.15, Math.min(8400 - 835, miloCrossX(T_CROSS + d + 2.5) - 100), 600] as const, 2.5)),
  mv(T_TAP[0], MILO_TAP, 0.7), // "Milo's foot gave a tiny little tap"
  // ---- part 5: travel on to the berry tree (a giant leaf wipes the seam), then cut to whoever talks
  mv(lineAt(55) - 0.4, TREE_WIDE, 1.8), // "Whoa! Look at the Giant Honey-Berry Tree!" (the friends walk in from the left)
  mv(wordAt(55, "look", 2) - 0.1, BRAMBLE_CU, 0.9), // "And look who is sitting up there…"
  mv(wordAt(56, "are") - 0.15, TREE_WIDE, 0.7), // "Are you two little pinecones and a green banana?" (Sunny's banana pose, Pebble giggles over)
  mv(T_BANANA + 1.45, PEB_TREE, 0.5), // (after Pebble's giggle-fall, which plays in the wide shot) PEBBLE "Your glasses are on top of your head!"
  mv(lineAt(58) - 0.15, BRAMBLE_CU, 0.6), // BRAMBLE "Aha!…"
  mv(lineAt(59) - 0.15, MILO_TREE, 0.6), // MILO "ninety-seven… three more"
  mv(lineAt(60) - 0.15, BRAMBLE_CU, 0.6), // BRAMBLE "Three golden ones…"
  mv(wordAt(60, "low") - 0.2, BERRY_CU, 0.9), // "…this low branch first" → the colour game
  mv(lineAt(64) - 0.15, SLIDE_SHOT, 0.8), // BRAMBLE "Coming down the leaf slide" + PEBBLE "Ninety-eight! Ninety-nine!"
  mv(lineAt(66) - 0.15, MILO_TREE, 0.6), // MILO "where is berry number one hundred?"
  mv(lineAt(67) - 0.15, TOP_CU, 1.2), // "Look up, all the way to the top!"
  mv(lineAt(68) - 0.15, BRAMBLE_CU, 0.6), // BRAMBLE "That twig would snap…"
  mv(lineAt(69) - 0.15, TREE_WIDE, 1.0), // the sky turns to snowy twilight
  mv(lineAt(70) - 0.15, MILO_TREE, 0.6), // MILO "The snow is coming…"
  mv(lineAt(71) - 0.15, SUNNY_TREE, 0.6), // SUNNY "…Jumping!"
  // ---- part 6: the super jump at the tree
  mv(lineAt(72) - 0.15, SUNNY_COLD, 0.7), // "But oh, look at Sunny…"
  mv(lineAt(73) - 0.15, MILO_TREE, 0.6), // MILO "Sunny, you're shivering!"
  mv(lineAt(74) - 0.15, SUNNY_COLD, 0.6), // SUNNY "…power up my springy legs!"
  mv(lineAt(75) - 0.15, TREE_WIDE, 0.8), // the cheer, the count, the jump
  mv(lineAt(77) - 0.15, PEB_TREE, 0.6), // PEBBLE "One hundred!"
  mv(lineAt(78) - 0.15, MILO_TREE, 0.6), // MILO "We did it!… up Shiver Hill"
  // ---- off to Shiver Hill: the camera travels with Milo (a giant leaf wipes the seam), then the slip, the rock, the climb
  ...[0, 2.5, 5, 7.5, 10].map((d) => mv(T_GO + d, [1.15, Math.min(SHIVER2.W - 835, milo6X(T_GO + d + 2.5) - 100), fy6(milo6X(T_GO + d + 2.5))] as const, 2.5)),
  mv(T_SLIP - 0.2, SLIP, 1.0), // "Uh oh!" + MILO "We're slipping!"
  mv(lineAt(82) - 0.15, SUNNY_ROCK, 0.7), // SUNNY "pull together, on the beat!"
  // the climb at zoom 1 (the whole height: chant pills top-left stay clear of everyone); never left of 10420 (the tree seam), Sunny on his rock fully in
  ...[0, 2.5, 5, 7.5, 10, 12.5, 15, 17.5, 20, 22.5, 25].map((d) => mv(T_CLIMB + d, [1, Math.max(11380, Math.min(SHIVER2.W - 960, milo6X(T_CLIMB + d + 2.5) - 100)), 540] as const, 2.5)),
  mv(lineAt(88) - 0.15, TOP_WIDE, 1.0), // "They made it!"
  mv(wordAt(88, "face") - 0.6, MILO_SMILE, 0.7), // "…did you see Milo's face? … Milo was smiling."
]);

// The dive through the open door: zoom about the doorway's point on screen (the world point under it stays put), drifting
// that point to the centre, so the camera goes straight in and never sweeps across the characters standing beside the door.
const diveCam = (from: readonly [number, number, number], k: number) => {
  const [z0, fx0, fy0] = from;
  const c = camAt(0, [[0, z0, fx0, fy0]], MEADOW.W);
  const px0 = (DOORWAY[0] - c.fx) * c.z + 960;
  const py0 = (DOORWAY[1] - c.fy) * c.z + 540;
  const e = k * k * (3 - 2 * k);
  const z = c.z * Math.pow(DOOR_IN[0] / c.z, e);
  const px = lerp(px0, 960, e);
  const py = lerp(py0, 540, e);
  return { z, fx: DOORWAY[0] - (px - 960) / z, fy: DOORWAY[1] - (py - 540) / z };
};
const camS2 = (now: number) => {
  if (now >= T_JAR_IN[0] && now <= T_JAR_OUT[1]) {
    if (now <= T_JAR_IN[1]) return diveCam(ROSIE_OUT, (now - T_JAR_IN[0]) / (T_JAR_IN[1] - T_JAR_IN[0]));
    if (now < T_JAR_OUT[0]) return diveCam(ROSIE_OUT, 1);
    return diveCam(GROUP, 1 - (now - T_JAR_OUT[0]) / (T_JAR_OUT[1] - T_JAR_OUT[0]));
  }
  if (now >= PART6_END) return diveTo(MILO_SMILE, DOOR_PT, (now - PART6_END) / DIVE, SHIVER2.W); // into Cozy Hill's door
  return camAt(now, S2_KEYS, SHIVER2.W); // the world so far: meadow + brook + the berry tree (the edge clamp must allow all of it)
};

/** Sunny in section 3: springs up from behind a dandelion, hangs over the trees, hops onto the stump, spins, bows,
 * hops down to dance on the ground (making room nowhere near Pebble), and back up for the berries and the song. */
const arc = (now: number, a: number, b: number, from: [number, number], to: [number, number], up: number): [number, number] => {
  const k = ease((now - a) / (b - a));
  return [lerp(from[0], to[0], k), lerp(from[1], to[1], k) - Math.sin(k * Math.PI) * up];
};
type SunState = { on: boolean; x: number; y: number; play: number; flip: number; tilt: number; sq?: number; armR?: number };
const sunnyStage = (now: number): SunState => {
  if (now > PART5_END) return sunny6(now);
  const off = { on: false, x: ST, y: STAGE_TOP, play: 0, flip: 1, tilt: 0 };
  if (now < T_SUNNY_UP) return off;
  const talking = talkOf(now, "SUNNY") > 0 || LINES.some((l) => (l.speaker === "SUNNY" || l.speaker === "SUNNY & PEBBLE") && now >= l.start && now <= l.end);
  const sings = (now > lineAt(29) && now < lineEnd(29)) || (now > lineAt(32) && now < lineEnd(32));
  const play = sings ? 1 : talking ? 0 : 1;
  const PEAK2: [number, number] = [2340, 617];
  let x: number;
  let y: number;
  let flip = 1;
  let tilt = 0;
  if (now < T_SUNNY_PEAK) [x, y] = [lerp(2330, PEAK2[0], ease((now - T_SUNNY_UP) / (T_SUNNY_PEAK - T_SUNNY_UP))), lerp(1000, PEAK2[1], 1 - Math.pow(1 - clamp01((now - T_SUNNY_UP) / (T_SUNNY_PEAK - T_SUNNY_UP)), 2))];
  else if (now < T_SUNNY_HOP) {
    [x, y] = [PEAK2[0], PEAK2[1] + Math.sin((now - T_SUNNY_PEAK) * 3) * 12];
    flip = Math.cos((now - T_SUNNY_PEAK) * Math.PI * 2 * 0.7);
  } else if (now < T_SUNNY_LAND) [x, y] = arc(now, T_SUNNY_HOP, T_SUNNY_LAND, PEAK2, [ST, STAGE_TOP], 60);
  else if (now < T_HOP_DOWN) {
    [x, y] = [ST, STAGE_TOP - (now > lineAt(18) && now < lineEnd(18) ? Math.abs(Math.sin((now - lineAt(18)) * 4)) * 40 : 0)];
    if (now < T_SUNNY_LAND + 0.7) flip = Math.cos(((now - T_SUNNY_LAND) / 0.7) * Math.PI * 2);
    tilt = now > lineAt(19) && now < lineAt(19) + 1.4 ? Math.sin(((now - lineAt(19)) / 1.4) * Math.PI) * 14 : 0;
  } else if (now < T_HOP_DOWN + 1.0) [x, y] = arc(now, T_HOP_DOWN, T_HOP_DOWN + 1.0, [ST, STAGE_TOP], [SUNNY_GROUND_X, 990], 120);
  else if (now < T_HOP_UP) [x, y] = [SUNNY_GROUND_X, 990 - Math.abs(Math.sin((now - T_HOP_DOWN) * 5)) * 45];
  else if (now < T_HOP_UP + 0.9) [x, y] = arc(now, T_HOP_UP, T_HOP_UP + 0.9, [SUNNY_GROUND_X, 990], [ST, STAGE_TOP], 140);
  else if (now <= PART2_END) [x, y] = [ST, STAGE_TOP - (sings ? Math.abs(Math.sin(now * 6)) * 26 : 0)];
  else if (now < T_SUNNY_TO_LOG[0]) {
    // hops after the others (behind the wagon, off-screen most of the way) and waits on the bank
    const k = ramp(now, PART2_END + 0.15, PART2_END + 10.9);
    x = lerp(ST, SUNNY_BANK_X, k);
    const hopping = k > 0 && k < 1;
    y = (now < PART2_END + 0.9 ? lerp(STAGE_TOP, 990, ramp(now, PART2_END + 0.15, PART2_END + 0.9)) : 990) - (hopping ? Math.abs(Math.sin((now - PART2_END) * 5)) * 120 : 0);
  } else if (now < T_SUNNY_TO_LOG[1]) [x, y] = arc(now, T_SUNNY_TO_LOG[0], T_SUNNY_TO_LOG[1], [SUNNY_BANK_X, 990], [SUNNY_LOG_X, BROOK2.logTop], 300);
  else if (now < T_CROSS) [x, y] = [SUNNY_LOG_X, BROOK2.logTop];
  else {
    x = Math.max(SUNNY_LOG_X, miloCrossX(now) + 450 + (SUNNY_TREE_X - MILO_TREE_X - 450) * ramp(now, PART4_END, PART4_END + 3));
    const moving = x > SUNNY_LOG_X + 1 && (now < T_TAP[0] || now > T_TAP[1] - 0.5) && !arrived(now);
    if (now > T_SNOW[0]) x += Math.sin(now * 47) * 2.5 * ramp(now, T_SNOW[0], T_SNOW[1]); // shivering
    tilt = -24 * env(now, T_BANANA - 0.1, 1.8); // "…and a green banana?" — he curves like one
    y = groundFeet(x) - (moving || (now > lineAt(52) && now < lineEnd(52)) ? Math.abs(Math.sin(now * 5)) * 60 : 0);
  }
  const p4play = (now > wordAt(43, "one") && now < PART3_END + 0.3) || (now > lineAt(52) - 0.3 && now < lineEnd(53) + 2.3);
  return { on: true, x, y, play: now > PART2_END ? (p4play || (now > T_FIDDLE_UP && now < lineEnd(42) + 0.3) ? 1 : 0) : play, flip: Math.abs(flip) < 0.15 ? Math.sign(flip || 1) * 0.15 : flip, tilt };
};

const pushing = (now: number) => now > lineAt(37) - 0.1 && now < lineEnd(37) + 0.3;

/** Ollie on the log (asleep until line 45), his Zzz, the big snore word, and the tickle-tune notes swirling to his ears. */
const BrookAsleep: React.FC<{ now: number; wx: number }> = ({ now, wx }) => {
  const ox = BROOK2.ollie;
  const oy = BROOK2.logTop + 4;
  const k = (OLLIE_S * 400) / 1450; // Ollie's ref px -> world
  const tufts: [number, number][] = [[ox + (590 - 965) * k, oy + (300 - 1700) * k], [ox + (1340 - 965) * k, oy + (300 - 1700) * k]];
  const fiddle: [number, number] = [SUNNY_LOG_X + 120, BROOK2.logTop - 240];
  return (
    <g>
      {now < T_OLLIE_OFF[1] &&
        at(
          ox + (now > T_OLLIE_OFF[0] ? Math.pow(now - T_OLLIE_OFF[0], 2) * 120 : 0),
          oy - (now > T_OLLIE_OFF[0] ? (now - T_OLLIE_OFF[0]) * 420 : 0),
          <Ollie
            s={OLLIE_S}
            t={now}
            eyes={[now > T_EYE[0] ? 1 : 0, now > T_EYE[1] ? 1 : 0]}
            breathe={now < T_EYE[0] ? 1 : 0}
            talk={talkOf(now, "OLLIE")}
            tuft={ramp(now, T_NOTES + 0.6, T_NOTES + 1.0) * (1 - ramp(now, T_EYE[1] + 1.5, T_EYE[1] + 2.0))}
            wingUp={ramp(now, T_WING[0], T_WING[1]) * 35 * (1 - ramp(now, lineEnd(48), lineEnd(48) + 0.5))}
            flap={now > T_OLLIE_OFF[0] - 0.4 ? 1 : 0}
          />,
        )}
      {/* the two berries: out of his feathers, onto the log, then into the wagon on "Ninety-six! Ninety-seven!" */}
      {T_B2.map((t, i) => {
        if (now < T_ROLL[0] || now > t + FLY2) return null;
        const restX = ox + 180 + i * 60; // by his right foot (6830, 6890): inside BRIDGE (to 6975)
        const restY = BROOK2.logTop - 26;
        const kr = ramp(now, T_ROLL[0] + i * 0.2, T_ROLL[1] + i * 0.2);
        let x = lerp(ox + 230, restX, kr);
        let y = lerp(oy - 260, restY, kr) - Math.sin(kr * Math.PI) * 40;
        if (now > t) {
          const k = (now - t) / FLY2;
          x = lerp(restX, wx, k);
          y = lerp(restY, groundFeet(wx) - 70, k) - Math.sin(k * Math.PI) * 520;
        }
        return <g key={i}>{at(x, y, <Berry r={26} glow={1} />)}</g>;
      })}
      {/* Zzz */}
      {now < T_EYE[0] && [0, 1, 2].map((i) => {
        const kk = ((now * 0.35 + i / 3) % 1);
        return (
          <text key={i} x={ox - 190 - kk * 110} y={oy - 470 - kk * 110} fontFamily={TITLE_FONT} fontWeight={800} fontSize={44 + kk * 30} fill="#7a6ad8" opacity={Math.max(0, 1 - kk * 1.25)} stroke="#ffffff" strokeWidth={5} paintOrder="stroke">
            z
          </text>
        );
      })}
      {/* the big snore, on screen (not spoken) */}
      {now > wordAt(35, "it's") + 0.2 && now < wordAt(35, "it's") + 2.4 && (
        <g transform={`translate(${ox - 130} ${oy - 560}) scale(${0.6 + 0.4 * ramp(now, wordAt(35, "it's") + 0.2, wordAt(35, "it's") + 0.5)})`} opacity={1 - ramp(now, wordAt(35, "it's") + 2.0, wordAt(35, "it's") + 2.4)}>
          <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={84} fill="#9b8cff" stroke="#ffffff" strokeWidth={10} paintOrder="stroke">
            HONK-mimimi!
          </text>
        </g>
      )}
      {/* golden notes from Sunny's fiddle to Ollie's ear tufts */}
      {now > T_NOTES &&
        [0, 1, 2, 3, 4, 5].map((i) => {
          const kk = ((now - T_NOTES) * 0.6 + i / 6) % 1;
          const [tx, ty] = tufts[i % 2];
          const x = lerp(fiddle[0], tx, kk) + Math.sin(kk * Math.PI * 2 + i) * 30;
          const y = lerp(fiddle[1], ty, kk) - Math.sin(kk * Math.PI) * 120;
          return (
            <text key={i} x={x} y={y} fontSize={52} fontFamily={TITLE_FONT} fill={i % 2 ? "#ffd84a" : "#ffb52e"} stroke="#ffffff" strokeWidth={4} paintOrder="stroke" opacity={Math.min(1, (now - T_NOTES) * 3) * (1 - kk * 0.4)}>
              ♪
            </text>
          );
        })}
    </g>
  );
};

/** Seeds puffing off the five dandelions when Sunny lands on the stump. */
const DandelionSeeds: React.FC<{ now: number }> = ({ now }) => {
  const a = T_SUNNY_LAND;
  if (now < a || now > a + 4.5) return null;
  const heads: [number, number][] = [[2390, 330], [2500, 230], [2740, 250], [2850, 330], [2930, 410]];
  return (
    <g>
      {heads.flatMap(([hx, hy], j) =>
        Array.from({ length: 5 }, (_, i) => {
          const k = (now - a) / 4.5;
          const ang = ((i * 72 + j * 30) * Math.PI) / 180;
          const x = hx + Math.cos(ang) * 60 + k * (120 + i * 25) + Math.sin(now * 2 + i) * 15;
          const y = hy + Math.sin(ang) * 50 - k * 120 + Math.sin(now * 3 + j) * 10;
          return <circle key={`${j}-${i}`} cx={x} cy={y} r={7} fill="#ffffff" stroke="#d8e6f0" strokeWidth={2} opacity={1 - k} />;
        }),
      )}
    </g>
  );
};

/** Big counting numbers over the five leaves (world space): Pebble's count, then the kids' count. */
const CountNumbers: React.FC<{ now: number }> = ({ now }) => (
  <g>
    {[T_LIFT, T_KIDS].flatMap((times, set) =>
      times.map((t, i) => {
        if (now < t || now > t + 1.3) return null;
        const k = clamp01((now - t) / 0.3);
        const sc = 0.4 + 0.6 * k + Math.sin(k * Math.PI) * 0.2;
        const op = 1 - ramp(now, t + 1.0, t + 1.3);
        return (
          <g key={`${set}-${i}`} transform={`translate(${leafX(i)} ${set ? 870 : 845}) scale(${sc})`} opacity={op}>
            <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={96} fill={set ? "#4fb3ff" : "#ffc21f"} stroke="#ffffff" strokeWidth={10} paintOrder="stroke">
              {i + 1}
            </text>
          </g>
        );
      }),
    )}
  </g>
);

/** Screen-space join-in pills and the chant lines (each placed where no character stands in that shot, and clear of the
 * counter box at the top right: x 1520–1860, y 40–144). */
const Part2Overlays: React.FC<{ now: number }> = ({ now }) => {
  const pills: [number, number, number, number, string, string, number][] = [
    // [from, to, x, y, text, colour, size]
    [lineAt(27), lineEnd(27) + 2.2, 1460, 250, "Count with me!", "#2f8cff", 54],
    [wordAt(29, "step"), lineEnd(29) + 0.3, 1440, 230, "Step and a hop, together we go!", "#2fa84f", 42],
    [wordAt(29, "one"), lineEnd(29) + 0.3, 1440, 340, "One little berry makes kindness grow!", "#e8541f", 42],
    [lineAt(31) + 1.0, lineEnd(31), 1420, 250, "Pat your knees!", "#b45ad8", 50],
    [lineAt(32), lineEnd(33) + 2.3, 1420, 250, "Step and a hop, together we go!", "#2fa84f", 42],
    [wordAt(32, "one"), lineEnd(33) + 2.3, 1420, 345, "One little berry makes kindness grow!", "#e8541f", 42],
    [lineAt(33), lineEnd(33) + 2.3, 1420, 450, "Your turn!", "#2f8cff", 54],
    // part 3 (BRIDGE shot: the sky above everyone, y < 400)
    [wordAt(43, "one"), wordAt(43, "two"), 960, 170, "One…", "#e8541f", 60],
    [wordAt(43, "two"), wordAt(43, "three"), 960, 170, "Two…", "#e8541f", 60],
    [wordAt(43, "three"), lineAt(44), 960, 170, "Three!", "#e8541f", 60],
    [lineAt(44), PART3_END, 960, 170, "La, la, hee hee!", "#b45ad8", 60],
    // part 4 (crossing: characters' tops ≥ screen y 380)
    [wordAt(52, "step"), lineEnd(53) + 2.3, 960, 150, "Step and a hop, together we go!", "#2fa84f", 42],
    [wordAt(52, "one"), lineEnd(53) + 2.3, 960, 245, "One little berry makes kindness grow!", "#e8541f", 42],
    [lineAt(53), lineEnd(53) + 2.3, 960, 330, "Sing it with them!", "#2f8cff", 50],
    // part 5 (BERRY_CU: the berries sit at screen y ≈ 870, the leaves above them are clear)
    [wordAt(61, "point"), lineAt(62), 960, 200, "Point and say its colour!", "#2f8cff", 54],
    [lineAt(62), lineAt(63), 960, 200, "Which one?", "#e8541f", 72],
    [lineAt(63), lineEnd(63), 960, 200, "Golden!", "#e0a800", 72],
    // part 6 — the cheer (TREE_WIDE: right of Bramble, below the counter, above Sunny)
    [wordAt(75, "clap"), wordAt(75, "ready"), 1480, 250, "Clap your hands!", "#2f8cff", 54],
    [wordAt(75, "one"), wordAt(75, "two"), 1480, 250, "One!", "#2fa84f", 72],
    [wordAt(75, "two"), wordAt(75, "three", 2), 1480, 250, "Two!", "#e0a800", 72],
    [wordAt(75, "three", 2), lineAt(76), 1480, 250, "Three!", "#e8541f", 72],
    [lineAt(76), T100, 300, 640, "Super boing!", "#b45ad8", 64], // left, under the canopy + above Pebble: clear of Sunny's jump path
    // the climb (follow shot: the sky above Pebble and the wagon, left of Milo)
    [wordAt(83, "pat"), lineAt(84), 600, 190, "Pat your knees!", "#b45ad8", 50],
    [wordAt(84, "step"), lineEnd(84) + 0.3, 600, 110, "Step and a hop, together we go!", "#2fa84f", 40],
    [wordAt(84, "one"), lineEnd(84) + 0.3, 600, 190, "One little berry makes kindness grow!", "#e8541f", 40],
    [wordAt(86, "step"), lineEnd(86) + 0.3, 600, 110, "Step and a hop, together we go!", "#2fa84f", 40],
    [wordAt(86, "one"), lineAt(88), 600, 190, "One little berry makes kindness grow!", "#e8541f", 40],
    [lineAt(87), lineAt(88), 600, 270, "Your turn!", "#2f8cff", 50],
    // part 7 (IN_WIDE: above everyone, left of Rosie)
    [wordAt(94, "say"), lineAt(95), 960, 260, "Say: Yes, share!", "#2fa84f", 60],
    [lineAt(95), lineAt(96), 960, 260, "Say it!", "#e8541f", 72],
    // part 8, the night (soft colours; the sky above Cozy Hill)
    [wordAt(104, "in"), wordAt(104, "blow"), 760, 200, "Breathe in…", "#7a8cff", 54],
    [wordAt(104, "blow"), lineAt(105), 760, 200, "…and blow out", "#7a8cff", 54],
    [lineAt(105), lineAt(106), 760, 200, "Breathe with me.", "#b45ad8", 60],
    [wordAt(106, "step"), lineEnd(106) + 0.4, 760, 150, "Step and a hop, together we go.", "#7a8cff", 40],
    [wordAt(106, "one", 2), lineEnd(106) + 0.4, 760, 230, "One little berry makes kindness grow.", "#b45ad8", 40],
    [wordAt(107, "subscribe") - 0.3, FILM_SEC, 960, 1015, "Subscribe to Cucu Adventures!", "#e8541f", 48],
  ];
  return (
    <g>
      {pills.map(([a, b, x, y, text, col, size], i) =>
        now >= a && now <= b ? <Pill key={i} x={x} y={y} text={text} size={size} col={col} sc={0.7 + 0.3 * ramp(now, a, a + 0.25)} op={1 - ramp(now, b - 0.3, b)} /> : null,
      )}
    </g>
  );
};

// ---------------------------------------------------------------- overlays
const Pill: React.FC<{ x: number; y: number; text: string; size?: number; op?: number; col?: string; sc?: number }> = ({ x, y, text, size = 64, op = 1, col = "#ff6a2a", sc = 1 }) => {
  const w = text.length * size * 0.56 + size * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={op}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.5} rx={size * 0.6} fill="#ffffff" stroke={col} strokeWidth={6} />
      <text x={0} y={size * 0.25} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={col}>
        {text}
      </text>
    </g>
  );
};

const BigWord: React.FC<{ now: number; a: number; b: number; x: number; y: number; text: string; col?: string }> = ({ now, a, b, x, y, text, col = "#ffd21f" }) => {
  if (now < a || now > b) return null;
  const k = clamp01((now - a) / 0.35);
  const sc = 0.3 + 0.7 * (1 + Math.sin(k * Math.PI) * 0.25) * k;
  const op = 1 - ramp(now, b - 0.3, b);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(-6)`} opacity={op}>
      <text x={0} y={0} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={150} fill={col} stroke="#8a3a10" strokeWidth={10} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

const TitleCard: React.FC<{ now: number }> = ({ now }) => {
  const a = lineAt(3) + 0.4;
  const b = lineEnd(3) + 0.3;
  if (now < a || now > b) return null;
  const op = ramp(now, a, a + 0.5) * (1 - ramp(now, b - 0.4, b));
  const sc = 0.85 + 0.15 * ramp(now, a, a + 0.6);
  return (
    <g transform={`translate(610 185) scale(${sc})`} opacity={op}>
      <rect x={-450} y={-110} width={900} height={220} rx={50} fill="#ffffff" opacity={0.96} stroke="#ff9a1f" strokeWidth={7} />
      <text x={0} y={-18} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={62} fill="#e8541f">
        The Ant and the Grasshopper
      </text>
      <g transform="translate(-235 52)">
        <Berry r={24} glow={0} />
      </g>
      <text x={20} y={70} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={48} fill="#3a7a1f">
        100 Golden Berries
      </text>
    </g>
  );
};

/** Puffy white clouds roll in from both sides and away again: the storybook "once upon a time" opening. */
const CloudWipe: React.FC<{ now: number; a: number }> = ({ now, a }) => {
  const k = now < a + 0.6 ? ramp(now, a, a + 0.6) : 1 - ramp(now, a + 0.75, a + 1.4);
  if (k <= 0) return null;
  const puffs = [0, 1, 2, 3, 4, 5];
  return (
    <g>
      {puffs.map((i) => {
        const y = 90 + i * 190;
        const xl = lerp(-700, 520 + (i % 2) * 80, k);
        const xr = lerp(2620, 1400 - (i % 2) * 80, k);
        return (
          <g key={i}>
            <ellipse cx={xl} cy={y} rx={640} ry={170} fill="#ffffff" />
            <ellipse cx={xr} cy={y + 60} rx={640} ry={170} fill="#fffaf0" />
          </g>
        );
      })}
      <rect x={0} y={0} width={1920} height={1080} fill="#ffffff" opacity={clamp01((k - 0.85) / 0.15)} />
    </g>
  );
};

/** The rewind swirl from the snowy flash-forward back to the sunny autumn morning. */
const Swirl: React.FC<{ now: number; at0: number }> = ({ now, at0 }) => {
  const k = now < at0 ? ramp(now, at0 - 0.45, at0) : 1 - ramp(now, at0, at0 + 0.45);
  if (k <= 0) return null;
  const spin = (now - at0) * 400;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#fff7e0" opacity={k} />
      <g transform={`translate(960 540) rotate(${spin})`} opacity={k}>
        {Array.from({ length: 10 }, (_, i) => (
          <path key={i} transform={`rotate(${i * 36})`} d="M 0 0 Q 180 -60 420 40" fill="none" stroke={i % 2 ? "#ffc21f" : "#7fdcff"} strokeWidth={26} strokeLinecap="round" />
        ))}
      </g>
    </g>
  );
};

/** The winter berry counter, top right (watermark is top left). */
const Counter: React.FC<{ now: number; n: number; flash?: boolean }> = ({ now, n, flash = false }) => {
  const a = wordAt(12, "ten");
  if (now < a || now > PART7_END + 0.6) return null;
  const op = ramp(now, a, a + 0.4) * (1 - ramp(now, PART7_END, PART7_END + 0.6)); // gone for the cosy night
  return (
    <g transform={`translate(1690 92) scale(${flash ? 1.15 : 1})`} opacity={op}>
      <rect x={-170} y={-52} width={340} height={104} rx={52} fill="#ffffff" opacity={0.95} stroke="#f5a623" strokeWidth={5} />
      <g transform="translate(-112 0)">
        <Berry r={30} glow={0} />
      </g>
      <text x={40} y={20} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={56} fill="#b8641a">
        {n} / 100
      </text>
    </g>
  );
};

/** Inside the round window: the big pantry jar of golden berries (screen space). */
const JarView: React.FC<{ now: number }> = ({ now }) => {
  const shine = 0.85 + 0.15 * Math.sin(now * 3);
  const rows = [6, 7, 7, 7, 6];
  const say = lineAt(13);
  const yay = lineAt(14);
  return (
    <g>
      <defs>
        <radialGradient id="jar-bg" cx="50%" cy="45%" r="75%">
          <stop offset="0%" stopColor="#fff6cf" />
          <stop offset="100%" stopColor="#ffd98a" />
        </radialGradient>
      </defs>
      <rect x={0} y={0} width={1920} height={1080} fill="url(#jar-bg)" />
      {/* shelf */}
      <rect x={300} y={900} width={1320} height={36} rx={10} fill="#c9864a" stroke="#8a5a2a" strokeWidth={4} />
      <circle cx={900} cy={560} r={420} fill="#fff3b0" opacity={0.45 * shine} />
      {/* the jar */}
      <rect x={720} y={240} width={360} height={60} rx={20} fill="#ff9a1f" stroke="#b8641a" strokeWidth={6} />
      <path d="M 640 320 Q 640 300 680 300 L 1120 300 Q 1160 300 1160 320 L 1160 860 Q 1160 900 1120 900 L 680 900 Q 640 900 640 860 Z" fill="#eaf7ff" opacity={0.75} stroke="#8ab8d8" strokeWidth={8} />
      <g>
        {rows.map((n, r) =>
          Array.from({ length: n }, (_, i) => {
            const x = 900 - ((n - 1) * 70) / 2 + i * 70;
            const y = 850 - r * 72;
            return (
              <g key={`${r}-${i}`} transform={`translate(${x} ${y})`}>
                <Berry r={32} glow={0} />
              </g>
            );
          }),
        )}
      </g>
      <path d="M 680 340 Q 670 600 690 840" fill="none" stroke="#ffffff" strokeWidth={18} strokeLinecap="round" opacity={0.7} />
      {/* label */}
      <rect x={700} y={420} width={400} height={110} rx={24} fill="#ffffff" stroke="#f5a623" strokeWidth={6} />
      <text x={900} y={468} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={34} fill="#b8641a">
        WINTER BERRIES
      </text>
      <text x={900} y={515} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={44} fill="#e8541f">
        90 / 100
      </text>
      {/* join-in: "Say yes!" */}
      {now > say && now < yay + 0.4 && <Pill x={1500} y={400} text="Say YES!" size={72} sc={0.7 + 0.3 * ramp(now, say, say + 0.3)} op={1 - ramp(now, yay, yay + 0.4)} col="#2fa84f" />}
      {now > yay &&
        Array.from({ length: 14 }, (_, i) => {
          const k = clamp01((now - yay) / 1.4);
          const a = (i / 14) * Math.PI * 2;
          return <circle key={i} cx={900 + Math.cos(a) * 520 * k} cy={560 + Math.sin(a) * 380 * k - 60 * k} r={14} fill={["#ffd21f", "#ff6fae", "#4fb3ff", "#7ed957"][i % 4]} opacity={1 - k} />;
        })}
    </g>
  );
};

// ---------------------------------------------------------------- sound: [voice s, sfx/norm name, volume, seconds (default 3)]
const SFX: ([number, string, number] | [number, string, number, number])[] = [
  [JUMP_A - 0.05, "boing-synth", 0.29],
  [JUMP_A + 0.2, "whoosh-soft", 0.3],
  [JUMP_B, "sparkle-twinkle", 0.18],
  [3.2, "fiddle-synth", 0.3],
  [HOOK_SWIRL - 0.45, "whoosh-synth", 0.35],
  [HOOK_SWIRL + 0.3, "tweet", 0.3],
  [8.2, "tap-run", 0.3],
  [12.95, "boing-synth1", 0.32],
  [14.4, "boing-synth2", 0.35],
  [15.9, "fiddle-synth1", 0.3],
  [lineAt(3) + 0.4, "sparkle-twinkle1", 0.18],
  [lineEnd(3) + 0.2, "whoosh-soft-synth", 0.3],
  [27.0, "wind-synth", 0.25],
  [T_DOOR, "door-light", 0.4],
  [T_MILO_OUT[0] + 0.3, "footsteps", 0.6],
  [T_PEB_OUT[0] + 0.2, "pop-small", 0.35],
  [T_PEB_OUT[0] + 2.4, "pop-small-synth", 0.3],
  [lineAt(7) + 0.1, "squeak", 0.3],
  [T_ROSIE_OUT[0], "flies-synth", 0.3],
  [lineAt(9) + 4.0, "wind-synth1", 0.22],
  [lineAt(10) + 0.1, "sparkle-twinkle2", 0.19],
  [T_JAR_IN[0], "whoosh-soft-synth1", 0.35],
  [T_JAR_IN[1], "heavenly-shimmer", 0.15],
  [lineAt(12) + 0.1, "ding", 0.21],
  [lineAt(13), "pop", 0.35],
  [lineAt(14), "cheer", 0.3],
  [T_JAR_OUT[0], "whoosh-soft-synth2", 0.35],
  [T_WAGON[0], "creak", 0.3],
  [T_LIST, "swipe", 0.35],
  [T_TO_WAGON[0], "tap-run", 0.3],
  [T_MARCH, "footsteps", 0.6],
  // ---- part 2
  [T_SUNNY_UP, "boing-synth", 0.29],
  [T_SUNNY_UP + 0.3, "whoosh-soft-synth", 0.3],
  [T_SUNNY_PEAK, "fiddle-synth", 0.3],
  [T_SUNNY_LAND, "boing-synth1", 0.32],
  [T_SUNNY_LAND + 0.2, "sparkle-twinkle", 0.18],
  [lineAt(18) + 4.5, "fiddle-synth1", 0.28],
  [lineAt(19) + 0.3, "pop-small", 0.3],
  [T_MUSH, "squeak1", 0.3],
  [lineAt(20) + 0.2, "tap-run", 0.3],
  [lineAt(22) + 1.2, "fiddle-synth2", 0.28],
  [T_HOP_DOWN, "boing-synth2", 0.35],
  [T_HOP_UP, "boing", 0.25],
  [T_PEB_TO_COUNT[0] + 0.2, "footsteps", 0.6],
  [T_GLOW, "sparkle-twinkle1", 0.18],
  [wordAt(24, "golden"), "heavenly-shimmer-synth", 0.15],
  ...T_LIFT.map((t, i) => [t, ["pop-synth", "pop-small-synth", "pop-synth1", "pop-small-synth1", "pop-synth2"][i], 0.3] as [number, string, number]),
  ...T_LIFT.map((t, i) => [t + FLY, ["ding", "ding-synth", "ding-synth1", "ding-synth2", "dingdong"][i], [0.2, 0.12, 0.1, 0.11, 0.12][i]] as [number, string, number]),
  ...T_KIDS.map((t, i) => [t, ["pop-small-synth2", "pop-small", "pop", "pop-small-synth", "pop-synth"][i], 0.25] as [number, string, number]),
  [lineAt(28), "cheer1", 0.3],
  [lineAt(28) + 0.4, "sparkle-twinkle2", 0.18],
  [lineAt(29) + 0.2, "fiddle-synth", 0.28],
  [lineAt(30), "boing-synth", 0.29],
  [lineAt(32), "fiddle-synth1", 0.28],
  [lineAt(33), "pop", 0.3],
  [T_LIST2, "swipe", 0.35],
  [T_MARCH2, "footsteps", 0.6],
  // ---- part 3
  [PART2_END + 2.6, "whoosh-soft-synth1", 0.3],
  [lineAt(35) + 0.3, "ollie-snore", 0.25, lineAt(45) - 0.3 - lineAt(35)], // a long, quiet snore until he wakes
  [wordAt(35, "tiptoe") + 0.1, "tap-run", 0.25],
  [T_LEAVE[0], "tap-run", 0.25],
  [lineAt(37), "squeak", 0.3],
  [wordAt(37, "slipping"), "squeak1", 0.3],
  [lineAt(37) + 2.0, "whoosh-soft", 0.22],
  [lineAt(38) + 2.4, "pop-small-synth1", 0.25],
  [T_SUNNY_TO_LOG[0], "boing-synth", 0.29],
  [T_SUNNY_TO_LOG[1], "thud-synth", 0.3],
  [T_FIDDLE_UP, "fiddle-synth2", 0.28],
  [T_TWIG, "pop-synth1", 0.25],
  [wordAt(43, "one"), "pop-small", 0.25],
  [wordAt(43, "two"), "pop-small-synth2", 0.25],
  [wordAt(43, "three"), "pop", 0.25],
  [T_NOTES, "fiddle-synth", 0.28],
  [T_NOTES + 0.5, "heavenly-shimmer-synth1", 0.14],
  [T_NOTES + 1.3, "sparkle-twinkle", 0.18],
  // ---- part 4
  [lineAt(45), "owl-synth", 0.3],
  [T_EYE[0], "click-synth", 0.3],
  [T_EYE[1], "click-synth1", 0.3],
  [wordAt(45, "tickles"), "sparkle-twinkle1", 0.18],
  [T_WING[0], "swipe-synth", 0.3],
  [T_ROLL[0], "sparkle-twinkle2", 0.18],
  [T_B2[0], "pop-small-synth", 0.25],
  [T_B2[0] + FLY2, "ding", 0.2],
  [T_B2[1], "pop-synth", 0.25],
  [T_B2[1] + FLY2, "ding-synth", 0.12],
  [T_OLLIE_OFF[0], "whoosh-synth", 0.35],
  [T_CROSS, "footsteps", 0.6],
  [T_CROSS + 0.4, "creak1", 0.25],
  [lineAt(52), "fiddle-synth1", 0.28],
  [lineAt(53), "pop-synth2", 0.25],
  [T_TAP[0] + 0.7, "tap-run", 0.25],
  // ---- part 5
  [lineAt(55) - 0.4, "whoosh-soft-synth2", 0.3],
  [T_BANANA, "boing-synth1", 0.29],
  [T_AHA + 0.3, "pop-small-synth1", 0.25],
  [wordAt(61, "blue"), "pop-small", 0.25],
  [wordAt(61, "golden"), "pop-small-synth2", 0.25],
  [wordAt(61, "red"), "pop", 0.25],
  [lineAt(63), "sparkle-twinkle", 0.18],
  [wordAt(64, "slide"), "whoosh-soft", 0.22],
  [T_B3[0], "ding-synth1", 0.1],
  [T_B3[1] - FLY2, "pop-synth1", 0.25],
  [T_B3[1], "ding-synth2", 0.11],
  [lineAt(67), "heavenly-shimmer-synth1", 0.14],
  [T_SNOW[0], "wind-synth", 0.2, 9],
  // ---- part 6
  [wordAt(72, "rumble"), "rumble-synth", 0.2],
  [wordAt(75, "one"), "pop-v", 0.25],
  [wordAt(75, "two"), "pop-v1", 0.25],
  [wordAt(75, "three", 2), "pop-v2", 0.25],
  [T_JUMP - 0.05, "boing-synth2", 0.29],
  [T_JUMP + 0.15, "whoosh-synth1", 0.35],
  [T_GRAB, "sparkle-twinkle1", 0.18],
  [T100, "dingdong-synth", 0.12],
  [T100 + 0.2, "cheer", 0.2],
  [T_GO + 0.3, "footsteps-synth", 0.5],
  [T_FROST, "squeak-synth", 0.3],
  [T_SLIP, "whoosh-soft-synth", 0.25],
  [lineEnd(82) - 0.2, "fiddle-synth2", 0.28],
  [lineAt(84), "fiddle-synth", 0.28],
  [lineAt(86), "fiddle-synth1", 0.28],
  [T_DOOR6, "creak1", 0.25],
  [T_TOP + 0.4, "sparkle-twinkle2", 0.18],
  // ---- part 7
  [PART6_END + 0.1, "whoosh-soft-synth1", 0.3],
  [wordAt(94, "say"), "pop-small-v", 0.25],
  [lineAt(95), "pop-small-v1", 0.25],
  [lineAt(96), "footsteps", 0.6],
  [lineAt(96) + 0.6, "whoosh-soft-synth2", 0.3], // T_OUT7 (declared later)
  [wordAt(98, "half"), "sparkle-twinkle", 0.18],
  // ---- part 8
  [PART7_END + 0.1, "whoosh-soft", 0.22],
  [lineAt(100) + 0.3, "fiddle-synth2", 0.2],
  [wordAt(103, "both"), "heavenly-shimmer-synth2", 0.14],
  [lineAt(104) - 1.4, "whoosh-synth2", 0.3], // T_WIN8 (declared later)
  [wordAt(107, "subscribe") - 0.3, "pop-synth", 0.25],
];

// ---------------------------------------------------------------- the film
/** Who is speaking now (for everyone else's look direction). */
const speakerAt = (now: number) => LINES.find((l) => now >= l.start - 0.2 && now <= l.end + 0.2)?.speaker ?? "NARRATOR";
const look = (from: number, to: number | null): [number, number] => (to === null ? [0, 0.15] : [Math.max(-1, Math.min(1, (to - from) / 300)), 0.1]);

const HookTree: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, HOOK_TREE_KEYS, 1920);
  const sh = sunnyHook(now);
  const notes = sh.air > 0 && now > JUMP_A;
  return (
    <>
      <Shot cam={cam}>
        <BerryTree t={now} snow={1} topTaken={now >= JUMP_B} />
        {at(720, 1000, <Wagon x={0} y={0} s={0.8} berries={9} />)}
        {at(1300, 990, <Milo s={1.0} t={now} look={[-0.1, -1]} armL={-30} armR={-30} />)}
        {at(1480, 1005, <Pebble s={0.65} t={now} look={[-0.2, -1]} />)}
        {notes &&
          [0, 1, 2, 3, 4].map((i) => {
            const tt = Math.max(JUMP_A, now - 0.25 * (i + 1));
            const p = sunnyHook(tt);
            return (
              <text key={i} x={p.x - 60} y={p.y - 200} fontSize={56} fill={i % 2 ? "#ffd84a" : "#ff8fd0"} opacity={1 - i * 0.18} fontFamily={TITLE_FONT}>
                ♪
              </text>
            );
          })}
        {at(sh.x, sh.y, <Sunny s={1.0} t={now} armR={sh.air ? 60 : 0} look={[0.4, -0.7]} />, ` scale(1 ${1 - 0.14 * sh.crouch})`)}
        {now >= JUMP_B && at(sh.x + 68, sh.y - 279 - 34, <Berry r={40} glow={1} />)}
      </Shot>
      <BigWord now={now} a={JUMP_A} b={JUMP_A + 1.8} x={560} y={520} text="BOING!" />
    </>
  );
};

const HookPath: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, HOOK_PATH_KEYS, MEADOW.W);
  const mx = miloHookX(now);
  const walking = now > 7.9 && now < 12.4;
  const [sx, sy] = sunnyHop(now);
  const sp = speakerAt(now);
  return (
    <Shot cam={cam}>
      <Meadow t={now} />
      <BerryLeaves />
      {at(mx, 990, <Milo s={MILO_S} t={now} walk={walking ? now * 9 : undefined} talk={talkOf(now, "MILO")} armL={-30} armR={10} look={look(mx, sp === "SUNNY" ? sx : null)} />)}
      {at(sx, sy, <Sunny s={SUNNY_S} t={now} play={sp === "SUNNY" ? 0 : 1} talk={talkOf(now, "SUNNY")} look={look(sx, sp === "MILO" ? mx : null)} />)}
    </Shot>
  );
};

/** Part 5, on the tree: rings round each berry as the narrator names it, the golden burst on "Yes!", and the leaf slide. */
const TreeGame: React.FC<{ now: number }> = ({ now }) => {
  if (now > lineAt(67) && now < lineEnd(68)) {
    // "There it is, the biggest berry of all": a gold ring pulses round the 100th berry
    const k = ramp(now, lineAt(67) + 0.8, lineAt(67) + 1.3) * (1 - ramp(now, lineEnd(68) - 0.4, lineEnd(68)));
    return <circle cx={TX + 960} cy={280} r={62 + 6 * Math.sin(now * 6)} fill="none" stroke="#ffd21f" strokeWidth={9} opacity={k} />;
  }
  if (now < lineAt(61) || now > T_B3[0] + 1.5) return null;
  const named: [number, string, number][] = [
    [wordAt(61, "blue"), "#4fb3ff", TX + 580],
    [wordAt(61, "golden"), "#ffc21f", TX + 670],
    [wordAt(61, "red"), "#ff4f5e", TX + 760],
  ];
  const y = 630;
  const yes = lineAt(63);
  const grow = ramp(now, wordAt(64, "slide") - 0.3, wordAt(64, "slide") + 0.4);
  const fade = 1 - ramp(now, T_B3[0] + 0.8, T_B3[0] + 1.5);
  return (
    <g>
      {named.map(([t, c, x]) =>
        now > t && now < (x === TX + 670 ? lineAt(62) : t + 2.2) ? (
          <circle key={x} cx={x} cy={y} r={46 + 4 * Math.sin(now * 8)} fill="none" stroke={c} strokeWidth={7} opacity={1 - ramp(now, t + 1.8, t + 2.2) * (x === TX + 670 ? 0 : 1)} />
        ) : null,
      )}
      {now > yes && now < yes + 1.4 &&
        Array.from({ length: 10 }, (_, i) => {
          const k = clamp01((now - yes) / 1.4);
          const a = (i / 10) * Math.PI * 2;
          return <circle key={i} cx={TX + 670 + Math.cos(a) * 110 * k} cy={y + Math.sin(a) * 110 * k} r={7} fill="#ffd21f" opacity={1 - k} />;
        })}
      {now > yes && now < T_B3[0] - SLIDE_T && <circle cx={TX + 670} cy={y} r={50 + 5 * Math.sin(now * 6)} fill="none" stroke="#ffd21f" strokeWidth={8} />}
      {grow > 0 && (
        <g opacity={fade}>
          <path d={`M ${SLIDE[0][0]} ${SLIDE[0][1]} C ${SLIDE[1][0]} ${SLIDE[1][1]} ${SLIDE[2][0]} ${SLIDE[2][1]} ${SLIDE[3][0]} ${SLIDE[3][1]}`} fill="none" stroke="#2f9a4a" strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${grow} 1`} />
          <path d={`M ${SLIDE[0][0]} ${SLIDE[0][1]} C ${SLIDE[1][0]} ${SLIDE[1][1]} ${SLIDE[2][0]} ${SLIDE[2][1]} ${SLIDE[3][0]} ${SLIDE[3][1]}`} fill="none" stroke="#7fe07a" strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={`${grow} 1`} />
        </g>
      )}
    </g>
  );
};

// ---------------------------------------------------------------- sections 8b–10 (701.3 – end): inside Cozy Hill, outside in the snow, the night
// Places are joined by dives: into Cozy Hill's door (outside → inside), out through it (inside → outside), and the last
// pull-back out through the round window to the snowy night. A warm flash covers each switch.
/** zoom about a world point's screen position (the point drifts to the centre), so the camera goes straight through it */
const diveTo = (from: readonly [number, number, number], pt: [number, number], k: number, worldW: number): Cam => {
  const c = camAt(0, [[0, from[0], from[1], from[2]]], worldW);
  const px0 = (pt[0] - c.fx) * c.z + 960;
  const py0 = (pt[1] - c.fy) * c.z + 540;
  const e = ease(k);
  const z = c.z * Math.pow(24 / c.z, e);
  return { z, fx: pt[0] - (lerp(px0, 960, e) - 960) / z, fy: pt[1] - (lerp(py0, 540, e) - 540) / z };
};
const DOOR_PT: [number, number] = [SHIVER2.door, SHIVER2.topY - 80]; // Cozy Hill's doorway, outside (world)
const IN_DOOR_PT: [number, number] = [BAKERY.door, BAKERY.floorY - 130]; // the same door, inside
const IN_WIN_PT: [number, number] = [BAKERY.window, 420];
const NIGHT_WIN_PT: [number, number] = [960 - 250 * 1.05, 930 - 170 * 1.05]; // Cozy Hill's left round window on the night set
const DIVE = 1.2;
const T_IN7 = PART6_END + DIVE; // inside the bakery
const T_RUN7: [number, number] = [lineAt(96), lineAt(96) + 1.3]; // "Sunny! Wait!" — Milo runs to the door
const T_OUT7 = lineAt(96) + 0.6; // dive out through the door…
const T_OUT7B = T_OUT7 + 0.9; // …to the snowy hilltop
const T_IN8 = PART7_END + DIVE; // back inside for the cosy night
const T_WIN8 = lineAt(104) - 1.4; // the pull-back out through the round window…
const T_NIGHT = T_WIN8 + 1.0; // …to the snowy night
const flashAt = (now: number) => Math.max(...[T_IN7, T_OUT7B, T_IN8, T_NIGHT].map((t) => 1 - Math.abs(now - t) / 0.35)).valueOf();

// inside (the bakery set, 1920 wide). Part 7: Milo 820 (678–962, top 520), Pebble 560 (490–630, top 672),
// Rosie 1470 (1330–1610; feet 800, rising to 560 on "achoo"). Part 8: Sunny in the armchair 620 (s 1: 490–750, top 480),
// Pebble on a leaf pillow 950 (880–1020), Milo in a nightcap 1500 (1358–1642, top ≈ 490 with the cap); Rosie has gone to bed.
const IN_WIDE: readonly [number, number, number] = [1, 960, 540];
const ROSIE_IN: readonly [number, number, number] = [2.2, 1460, 700]; // 1024–1896 / 455–945: Rosie by the pantry; Milo out
const DOOR_CU: readonly [number, number, number] = [2.6, 1551, 790]; // 1182–1920 / 582–998: the open door + Sunny outside; Rosie (risen) out
const PEB_IN: readonly [number, number, number] = [1.9, 720, 740]; // 215–1225 / 456–1024: Pebble + Milo; Rosie out
const MILO_IN: readonly [number, number, number] = [2.0, 820, 735]; // 340–1300 / 465–1005: Milo (+ Pebble); Rosie out
const WINDOW_CU: readonly [number, number, number] = [3.5, 1060, 430]; // 786–1334 / 276–584: the round window, snow falling
const SUNNY_IN: readonly [number, number, number] = [2.0, 640, 720]; // 160–1120 / 450–990: Sunny in the chair (+ Pebble, feet in); Milo out
const MILO_IN8: readonly [number, number, number] = [1.75, 1371, 688]; // 823–1920 / 380–997: Milo + the whole nightcap (+ Pebble); Sunny out
const IN7_KEYS = holdKeys([2.4, 1650, 800], [
  mv(T_IN7, ROSIE_IN, 0.9), // ROSIE "Oh, wonderful!…"
  mv(lineAt(90) - 0.15, DOOR_CU, 0.6), // SUNNY "achoo!" — seen through the open door
  mv(wordAt(91, "remembered") - 0.2, IN_WIDE, 0.9),
  mv(lineAt(92) - 0.15, PEB_IN, 0.6), // PEBBLE "why is Sunny walking out into the cold snow?"
  mv(lineAt(94) - 0.15, MILO_IN, 0.6), // "Little friends, what do you think?…"
  mv(wordAt(94, "should") - 0.2, IN_WIDE, 0.7), // "Should Milo share with Sunny? Say, yes, share!"
]);
const IN8_KEYS = holdKeys([2.4, 1650, 800], [
  mv(T_IN8, IN_WIDE, 1.0), // "Look how cosy everyone is now."
  mv(wordAt(100, "window") - 0.3, WINDOW_CU, 1.0), // "Outside the little round window, the snowflakes drift down…"
  mv(wordAt(100, "inside") - 0.2, IN_WIDE, 1.0),
  mv(lineAt(101) - 0.15, SUNNY_IN, 0.6), // SUNNY "Thank you, for sharing your home with me"
  mv(lineAt(102) - 0.15, MILO_IN8, 0.6), // MILO "Thank you for sharing your music…"
  mv(lineAt(103) - 0.15, IN_WIDE, 0.8), // "…Both of them!"
]);
const insideCam = (now: number): Cam => {
  if (now < PART7_END) {
    if (now >= T_OUT7) return diveTo(IN_WIDE, IN_DOOR_PT, (now - T_OUT7) / (T_OUT7B - T_OUT7), 1920);
    return camAt(now, IN7_KEYS, 1920);
  }
  if (now >= T_WIN8) return diveTo(IN_WIDE, IN_WIN_PT, (now - T_WIN8) / (T_NIGHT - T_WIN8), 1920);
  return camAt(now, IN8_KEYS, 1920);
};

/** Milo's knitted nightcap (Part 8), drawn on his head (feet at x, y; s = MILO_S). */
const NightCap: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y - 400})`}>
    <path d="M -86 20 Q -60 -60 10 -110 Q 70 -150 120 -110 Q 70 -90 50 -40 Q 40 0 86 20 Z" fill="#4fb3ff" stroke="#2f7fc8" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -60 -40 Q 0 -30 60 -50 M -30 -85 Q 20 -80 60 -95" fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" />
    <rect x={-92} y={8} width={184} height={30} rx={15} fill="#ffffff" stroke="#c8d8f0" strokeWidth={3} />
    <circle cx={124} cy={-112} r={20} fill="#ffffff" stroke="#c8d8f0" strokeWidth={3} />
  </g>
);
/** The big knitted blanket round Sunny's shoulders (below his face); s = his scale. */
const Blanket: React.FC<{ x: number; y: number; s: number; k?: number }> = ({ x, y, s, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(0 ${(1 - k) * -60})`} opacity={k}>
    <path d="M -120 -300 Q 0 -340 120 -300 L 140 -120 Q 0 -90 -140 -120 Z" fill="#ff6a5a" stroke="#c8443a" strokeWidth={5} strokeLinejoin="round" />
    {[-100, -60, -20, 20, 60, 100].map((dx) => (
      <path key={dx} d={`M ${dx} -310 L ${dx * 1.15} -112`} stroke="#ffd0c8" strokeWidth={6} strokeDasharray="12 10" />
    ))}
    <path d="M -132 -170 Q 0 -150 132 -170" fill="none" stroke="#ffe14a" strokeWidth={10} />
  </g>
);
const Mug: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-20} y={-34} width={40} height={36} rx={8} fill="#ffffff" stroke="#c9864a" strokeWidth={4} />
    <path d="M 20 -24 q 16 6 0 18" fill="none" stroke="#c9864a" strokeWidth={4} />
    <path d={`M -6 -40 q ${6 + Math.sin(t * 3) * 3} -12 0 -24 M 8 -40 q ${6 + Math.sin(t * 3 + 1) * 3} -12 0 -24`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.9} />
  </g>
);

const Inside: React.FC<{ now: number }> = ({ now }) => {
  const cam = insideCam(now);
  const sp = speakerAt(now);
  const p7 = now < PART7_END;
  const lk = (x: number, to: number | null): [number, number] => look(x, to);
  // Part 7
  const runK = ramp(now, T_RUN7[0], T_RUN7[1]);
  const mx7 = lerp(820, 1720, runK);
  const px7 = lerp(560, 1240, ramp(now, T_RUN7[0] + 0.4, T_RUN7[1] + 0.6));
  const rRise = ramp(now, lineEnd(89) + 0.1, lineEnd(89) + 1.0);
  const rx = 1470;
  const ry = lerp(800, 560, rRise) + Math.sin(now * 3) * 10;
  // Sunny glimpsed outside the open door: sneezes, waves, turns and walks away into the snow
  const sOut = now > lineAt(90) - 0.6 && now < wordAt(91, "remembered") + 1;
  const sx = BAKERY.door + 10 + 260 * ramp(now, lineAt(91) + 0.6, wordAt(91, "remembered") + 0.6);
  const sneeze = Math.max(0, Math.sin(clamp01((now - wordAt(90, "achoo")) / 0.5) * Math.PI));
  return (
    <Shot cam={cam}>
      <Bakery t={now} />
      {p7 && sOut && (
        <g clipPath="url(#door-open)">
          <defs>
            <clipPath id="door-open">
              <path d={`M ${BAKERY.door - 108} ${BAKERY.floorY} L ${BAKERY.door - 108} ${BAKERY.floorY - 200} A 108 108 0 0 1 ${BAKERY.door + 108} ${BAKERY.floorY - 200} L ${BAKERY.door + 108} ${BAKERY.floorY} Z`} />
            </clipPath>
          </defs>
          {at(sx, BAKERY.floorY - 30, <Sunny s={0.55} t={now} talk={talkOf(now, "SUNNY")} armL={now > lineEnd(90) && now < lineAt(91) + 0.6 ? 70 : 0} look={[-0.6, 0.1]} />, ` scale(${now > lineAt(91) + 0.5 ? 1 : -1} ${1 + sneeze * 0.08})`)}
        </g>
      )}
      {p7 && (
        <>
          {at(rx, ry, <Rosie s={0.7} t={now} talk={talkOf(now, "ROSIE")} look={lk(rx, sp === "ROSIE" ? null : 820)} />)}
          {at(px7, BAKERY.floorY, <Pebble s={PEB_S} t={now} talk={talkOf(now, "PEBBLE")} look={sp === "PEBBLE" ? [0.5, -0.4] : lk(px7, mx7)} />, ` rotate(${now > T_RUN7[0] + 0.4 ? Math.sin(now * 10) * 5 : 0})`)}
          {at(mx7, BAKERY.floorY, <Milo s={MILO_S} t={now} walk={runK > 0 && runK < 1 ? now * 14 : undefined} talk={talkOf(now, "MILO")} armL={-30} armR={now > lineAt(96) && now < lineAt(96) + 0.8 ? 40 : -30} look={sp === "PEBBLE" ? lk(mx7, 560) : now > lineAt(90) - 0.3 && now < wordAt(91, "remembered") ? [1, 0.1] : lk(mx7, null)} />)}
        </>
      )}
      {!p7 && (
        <>
          {/* Pebble's leaf pillow, Sunny in the armchair with the blanket, Milo in his nightcap */}
          <path d="M 810 990 Q 950 930 1090 990 Q 950 1030 810 990 Z" fill="#6fdc4a" stroke="#3faa3a" strokeWidth={4} />
          <path d="M 825 990 L 1075 990" stroke="#3faa3a" strokeWidth={4} />
          {at(950, 985, <Pebble s={PEB_S} t={now} talk={talkOf(now, "PEBBLE")} look={sp === "SUNNY" ? [-0.6, 0] : [0.2, 0]} seed={9} />)}
          {at(BAKERY.chair, 880, <Sunny s={1.0} t={now} play={now > lineAt(100) + 0.3 && now < lineEnd(100) ? 0.5 : 0} talk={talkOf(now, "SUNNY")} look={sp === "MILO" ? [1, 0] : [0.3, 0.1]} />)}
          <Blanket x={BAKERY.chair} y={880} s={1.0 / 1.3} />
          {at(1500, BAKERY.floorY, <Milo s={MILO_S} t={now} talk={talkOf(now, "MILO")} armL={-30} armR={-30} look={sp === "SUNNY" ? [-1, 0] : [-0.4, 0.1]} />)}
          <NightCap x={1500} y={BAKERY.floorY} />
        </>
      )}
    </Shot>
  );
};

/** Part 7 outside: the snowy hilltop by Cozy Hill's open door (world coords). Sunny 14450 (14280–14640, top 240), Milo comes
 * out to 14080 (13938–14222), Pebble peeks out to 13650 (13580–13720), Rosie in the doorway with two mugs on line 99. */
const SUNNY_OUT: readonly [number, number, number] = [1.85, 14281, 500]; // 13762–14800 / 208–792: Sunny + Milo (+ the door); Pebble out
const OUT_WIDE: readonly [number, number, number] = [1.3, 14062, 600]; // 13324–14800 / 185–1015: everyone + Rosie in the doorway
const OUT_KEYS = holdKeys(SUNNY_OUT, [mv(lineAt(99) - 0.15, OUT_WIDE, 0.8)]);
const outsideCam = (now: number): Cam => {
  if (now < T_OUT7B + 1.3) return diveTo(SUNNY_OUT, DOOR_PT, 1 - clamp01((now - T_OUT7B) / 1.3), SHIVER2.W);
  if (now >= PART7_END) return diveTo(OUT_WIDE, DOOR_PT, (now - PART7_END) / DIVE, SHIVER2.W);
  return camAt(now, OUT_KEYS, SHIVER2.W);
};
const Outside: React.FC<{ now: number }> = ({ now }) => {
  const cam = outsideCam(now);
  const sp = speakerAt(now);
  const d = SHIVER2.door;
  const top = SHIVER2.topY;
  const kM = ramp(now, T_OUT7B, T_OUT7B + 1.2);
  const kP = ramp(now, T_OUT7B + 0.8, T_OUT7B + 2.0);
  const mx = lerp(d, 14080, kM);
  const px = lerp(d, 13650, kP);
  const sx = lerp(14400, 14450, ramp(now, T_OUT7B - 0.5, T_OUT7B + 0.4));
  const turned = now > T_OUT7B + 0.5;
  const wrap = ramp(now, wordAt(98, "half") - 0.2, wordAt(98, "half") + 0.5);
  const kR = ramp(now, lineAt(99) - 0.6, lineAt(99) + 0.2);
  return (
    <Shot cam={cam}>
      <ShiverPath t={now} />
      <g transform={`translate(${d} ${top}) scale(0.85)`}>
        <path d="M -105 0 L -105 -120 A 105 105 0 0 1 105 -120 L 105 0 Z" fill="#5a3a2a" stroke="#8a5a2a" strokeWidth={14} />
        <ellipse cx={0} cy={-90} rx={80} ry={70} fill="#ffcf6a" opacity={0.75} />
        <g transform="translate(-105 0) scale(0.15 1)">
          <path d="M 0 0 L 0 -120 A 105 105 0 0 1 210 -120 L 210 0 Z" fill="#c9763a" stroke="#8a4a1e" strokeWidth={3} />
        </g>
      </g>
      {kR > 0 && (
        <g>
          {at(d, top - 40 + Math.sin(now * 3) * 6, <Rosie s={lerp(0.4, 0.6, kR)} t={now} talk={talkOf(now, "ROSIE")} look={[0.6, 0.1]} />)}
          <Mug x={d - 70} y={top - 70} t={now} />
          <Mug x={d + 70} y={top - 70} t={now} />
        </g>
      )}
      {now > T_OUT7B + 0.8 && at(px, shiverFeet(px), <Pebble s={PEB_S * lerp(0.82, 1, kP)} t={now} talk={talkOf(now, "PEBBLE")} look={[1, 0.1]} />)}
      {at(sx, shiverFeet(sx), <Sunny s={SUNNY_S} t={now} talk={talkOf(now, "SUNNY")} look={sp === "MILO" || turned ? [-0.8, 0.1] : [0.6, 0.1]} />, ` translate(${Math.sin(now * 47) * 2 * (1 - wrap)} 0) scale(${turned ? -1 : 1} 1)`)}
      {wrap > 0 && <Blanket x={sx} y={shiverFeet(sx)} s={1} k={wrap} />}
      {now > T_OUT7B && at(mx, shiverFeet(mx), <Milo s={MILO_S * lerp(0.82, 1, kM)} t={now} walk={kM > 0 && kM < 1 ? now * 12 : undefined} talk={talkOf(now, "MILO")} armL={-30} armR={wrap > 0 && wrap < 1 ? 60 : -30} look={[1, 0.1]} />)}
    </Shot>
  );
};

/** Part 8 night: pulled back out of the round window to the snowy night over Cozy Hill; breathing, the whispered song, goodnight. */
const NIGHT_KEYS = holdKeys([1, 960, 540], []);
const NightEnd: React.FC<{ now: number }> = ({ now }) => {
  const cam = now < T_NIGHT + 2.6 ? diveTo([1, 960, 540], NIGHT_WIN_PT, 1 - clamp01((now - T_NIGHT) / 2.6), 1920) : camAt(now, NIGHT_KEYS, 1920);
  const breathe = now > wordAt(104, "in") && now < lineAt(106) ? (now < wordAt(104, "blow") ? ramp(now, wordAt(104, "in"), wordAt(104, "blow")) : 1 - ramp(now, wordAt(104, "blow"), wordAt(104, "blow") + 3)) : 0;
  return (
    <Shot cam={cam}>
      <NightHill t={now} dim={ramp(now, lineAt(106), lineAt(106) + 6)} />
      {breathe > 0 && <circle cx={1600} cy={190} r={110 + 120 * breathe} fill="#fff6b0" opacity={0.18 + 0.12 * breathe} />}
    </Shot>
  );
};

/** Part 6 extras: Sunny's jump-power meter + breath puffs at the tree, golden beat ripples under the team on the climb,
 * and Cozy Hill's door flung open with Rosie at the top. */
const Shiver6: React.FC<{ now: number; mx: number; wx: number; px: number }> = ({ now, mx, wx, px }) => {
  const meterOn = now > wordAt(75, "clap") && now < T_JUMP + 0.6;
  const lit = [wordAt(75, "one"), wordAt(75, "two"), wordAt(75, "three", 2)].filter((t) => now >= t).length;
  const open = ramp(now, T_DOOR6, T_DOOR6 + 0.6);
  const kR = ramp(now, T_DOOR6 + 0.3, T_DOOR6 + 1.3);
  const door = SHIVER2.door;
  return (
    <g>
      {meterOn && (
        <g opacity={ramp(now, wordAt(75, "clap"), wordAt(75, "clap") + 0.3) * (1 - ramp(now, T_JUMP + 0.3, T_JUMP + 0.6))}>
          <rect x={9726} y={600} width={68} height={300} rx={34} fill="#ffffff" stroke="#b45ad8" strokeWidth={6} />
          {["#2fa84f", "#ffc21f", "#e8541f"].map((c, i) => (
            <rect key={c} x={9738} y={812 - i * 92} width={44} height={76} rx={20} fill={i < lit ? c : "#e8e4f0"} />
          ))}
          {now > lineAt(76) && <rect x={9714} y={588} width={92} height={324} rx={46} fill="none" stroke="#ffd21f" strokeWidth={10} opacity={0.6 + 0.4 * Math.sin(now * 20)} />}
        </g>
      )}
      {/* breath puffs while Sunny is cold at the tree */}
      {now > PART5_END && now < T_JUMP &&
        [0, 1].map((i) => {
          const k = ((now + i * 0.9) % 1.8) / 1.8;
          return <circle key={i} cx={10060 - 70 - k * 60} cy={990 - 405 - k * 40} r={10 + k * 18} fill="#ffffff" opacity={0.75 * (1 - k)} />;
        })}
      {/* the 100th berry's golden burst at the wagon */}
      {now > T100 && now < T100 + 1.4 &&
        Array.from({ length: 14 }, (_, i) => {
          const k = clamp01((now - T100) / 1.4);
          const a = (i / 14) * Math.PI * 2;
          return <circle key={i} cx={wx + Math.cos(a) * 200 * k} cy={WAGON_TOP(wx) - 40 + Math.sin(a) * 160 * k} r={10} fill={["#ffd21f", "#ffe680", "#ffb52e"][i % 3]} opacity={1 - k} />;
        })}
      {/* golden ripples under their feet on every beat of the climb */}
      {now > T_CLIMB && now < T_TOP &&
        [mx, wx, px].map((x, j) => {
          const k = ((now - T_CLIMB) % BEAT) / BEAT;
          return <ellipse key={j} cx={x} cy={groundFeet(x) + 4} rx={40 + k * 110} ry={8 + k * 16} fill="none" stroke="#ffd21f" strokeWidth={6} opacity={0.9 * (1 - k)} />;
        })}
      {/* Cozy Hill's door flung open (drawn over the set's closed door) + Rosie */}
      {open > 0 && (
        <g transform={`translate(${door} ${SHIVER2.topY}) scale(0.85)`}>
          <path d="M -105 0 L -105 -120 A 105 105 0 0 1 105 -120 L 105 0 Z" fill="#5a3a2a" stroke="#8a5a2a" strokeWidth={14} />
          <ellipse cx={0} cy={-90} rx={80} ry={70} fill="#ffcf6a" opacity={0.75} />
          <g transform={`translate(-105 0) scale(${1 - open * 0.85} 1)`}>
            <path d="M 0 0 L 0 -120 A 105 105 0 0 1 210 -120 L 210 0 Z" fill="#c9763a" stroke="#8a4a1e" strokeWidth={3} />
          </g>
        </g>
      )}
      {kR > 0 && at(lerp(door, ROSIE6[0], kR), lerp(SHIVER2.topY - 20, ROSIE6[1], kR) - Math.sin(kR * Math.PI) * 60 + Math.sin(now * 3) * 8, <Rosie s={lerp(0.4, 0.6, kR)} t={now} talk={talkOf(now, "ROSIE")} look={[-0.6, 0.2]} />)}
    </g>
  );
};

const CozyMorning: React.FC<{ now: number }> = ({ now }) => {
  const cam = camS2(now);
  const sp = speakerAt(now);
  const open = ramp(now, T_DOOR, T_DOOR + 0.6);
  // Milo: out of the door, then over to the wagon, then marching on
  const kOut = ramp(now, T_MILO_OUT[0], T_MILO_OUT[1]);
  let mx = lerp(DOOR[0], MILO_X, kOut);
  mx = lerp(mx, MILO_AT_WAGON, ramp(now, T_TO_WAGON[0], T_TO_WAGON[1]));
  if (now > T_MARCH) mx = Math.min(MILO_STOP, MILO_AT_WAGON + (now - T_MARCH) * MILO_WALK);
  if (now > T_MARCH2) mx = now <= PART2_END ? MILO_STOP + (now - T_MARCH2) * MILO_WALK : miloBrookX(now);
  const mStopped = now > T_MARCH && mx >= MILO_STOP && now < T_MARCH2;
  const my = now < T_MILO_OUT[1] ? lerp(DOOR[1], 990, kOut) : groundFeet(mx);
  const mWalk = (now > T_MILO_OUT[0] && now < T_MILO_OUT[1]) || (now > T_TO_WAGON[0] && now < T_TO_WAGON[1]) || (now > T_MARCH && !mStopped && now <= PART2_END) || miloBrookWalking(now);
  const mS = MILO_S * (now < T_MILO_OUT[1] ? lerp(0.82, 1, kOut) : 1);
  // Pebble
  const kP = ramp(now, T_PEB_OUT[0], T_PEB_OUT[1]);
  let px = now > T_MARCH + 0.6 ? Math.min(PEB_STOP, PEB_X + (now - T_MARCH - 0.6) * PEB_WALK) : lerp(DOOR[0], PEB_X, kP);
  px = lerp(px, PEB_COUNT_X, ramp(now, T_PEB_TO_COUNT[0], T_PEB_TO_COUNT[1]));
  if (now > PART2_END) px = Math.min(PEB_BANK_X, PEB_COUNT_X + (now - PART2_END) * PEB_WALK);
  if (now > T_CROSS + 0.5) px = Math.max(PEB_BANK_X, Math.min(PEB_BANK_X + (now - T_CROSS - 0.5) * CROSS_WALK, mx - 300 - 96 - 150));
  if (now > PART4_END) {
    // she was a little behind at Part 4's end (her own 110 px/s): catch up smoothly, then keep 546 px behind Milo (no pop at the join)
    const p0 = Math.max(PEB_BANK_X, Math.min(PEB_BANK_X + (PART4_END - T_CROSS - 0.5) * CROSS_WALK, miloCrossX(PART4_END) - 546));
    px = Math.min(mx - 546, p0 + 200 * (now - PART4_END));
  }
  if (now > T_GO) px = mx - 546 + 71 * ramp(now, T_GO, T_GO + 1); // right behind the wagon, pushing
  const py = now < T_PEB_OUT[1] ? lerp(DOOR[1], 990, kP) : groundFeet(px);
  const pWalk = (now > T_PEB_OUT[0] && now < T_PEB_OUT[1]) || (now > T_MARCH + 0.6 && px < PEB_STOP - 1) || (now > T_PEB_TO_COUNT[0] && now < T_PEB_TO_COUNT[1]) || (now > PART2_END && px < PEB_BANK_X - 1) || (now > T_CROSS + 0.5 && (now < T_TAP[0] || now > T_TAP[1] - 0.5) && !arrived(now));
  const pS = PEB_S * (now < T_PEB_OUT[1] ? lerp(0.82, 1, kP) : 1);
  // Rosie flies out and hovers to the left of the door
  const kR = ramp(now, T_ROSIE_OUT[0], T_ROSIE_OUT[1]);
  const kH = ramp(now, T_ROSIE_HOME[0], T_ROSIE_HOME[1]);
  const rx = lerp(lerp(DOOR[0], ROSIE_X, kR), DOOR[0], kH);
  const ry = lerp(lerp(DOOR[1] - 10, ROSIE_FEET, kR), DOOR[1] - 10, kH) - Math.sqrt(Math.sin(kR * Math.PI)) * ROSIE_FLY - Math.sqrt(Math.sin(kH * Math.PI)) * ROSIE_FLY + Math.sin(now * 3) * 10;
  const rS = ROSIE_S * lerp(0.8, 1, kR) * lerp(1, 0.75, kH);
  // the wagon rolls out from behind the hill; then Milo pulls it
  const wx = now > T_CROSS - 0.5 ? mx - 300 : now > T_LEAVE[0] ? WAGON_BANK_X : now > T_MARCH ? mx - 300 : lerp(2300, WAGON_X, ramp(now, T_WAGON[0], T_WAGON[1]));
  const wagonOn = now > T_WAGON[0];
  const wAng = wx > SHIVER2.foot && wx < SHIVER2.topX ? SHIVER_ANG : 0;
  const stuck = now > T_FROST && now < T_CLIMB;
  const wxs = wx + (stuck ? Math.sin(now * 31) * 3 : 0);
  const pole = rot(wxs + 92, groundFeet(wxs) - 44, wxs, groundFeet(wxs) + 6, wAng);
  const wRolling = (now > T_WAGON[0] && now < T_WAGON[1]) || (now > T_MARCH && !mStopped && now < T_LEAVE[0]) || (now > T_CROSS && (now < T_TAP[0] || now > T_TAP[1] - 0.5) && !arrived(now));
  // the checklist: out of his hand on "checklist", rolled up again when he takes the wagon rope
  const list2 = ramp(now, lineAt(32) - 0.3, lineAt(32) + 0.3) * (1 - ramp(now, T_MARCH2 - 0.2, T_MARCH2 + 0.3));
  const listLen = Math.max(ramp(now, T_LIST, T_LIST + 0.6) * (1 - ramp(now, T_TO_WAGON[0], T_TO_WAGON[0] + 0.5)), list2) * 210;
  const armR = (now > T_LIST - 0.4 && now < T_TO_WAGON[0] + 0.5) || list2 > 0.02 ? 15 : -30;
  const pulling = (now > T_TO_WAGON[1] - 0.2 && now < T_LEAVE[0]) || now > T_CROSS - 0.5;
  const armL = pulling ? -45 : -30;
  const [hx, hy] = miloHandR(mx, my, mS, armR);
  const [lx, ly] = miloHandL(mx, my, mS, armL);
  const sun = sunnyStage(now);
  const xOf: Record<string, number> = { MILO: mx, PEBBLE: px, ROSIE: rx, SUNNY: sun.x };
  const target = sp in xOf ? xOf[sp] : null;
  const tapping = now > lineAt(20) && now < lineEnd(20) + 0.4;
  const pWaddle = pWalk ? Math.sin(now * 10) * 5 : tapping ? Math.sin(now * 16) * 6 : 0;
  const pHop = tapping || (now > lineAt(30) && now < lineEnd(30)) || (now > lineAt(32) && now < lineEnd(32)) ? Math.abs(Math.sin(now * 8)) * 18 : 0;
  const landed = T_LIFT.filter((t) => now >= t + FLY).length + T_B2.filter((t) => now >= t + FLY2).length + T_B3.filter((t) => now >= t).length + (now >= T100 ? 1 : 0);
  // everyone looks up at Bramble while he talks, and up at the 100th berry
  const lookUp = (x: number, self: number): [number, number] =>
    sp === "BRAMBLE" ? [Math.max(-1, Math.min(1, (BRAMBLE_XY[0] - x) / 500)), -0.85] : now > LOOK_UP[0] && now < LOOK_UP[1] ? [Math.max(-1, Math.min(1, (TX + 990 - x) / 500)), -1] : look(x, target === self ? null : target);
  const pFall = 82 * env(now, T_BANANA, 1.4); // Pebble topples over giggling and rolls back up
  const snowK = ramp(now, T_SNOW[0], T_SNOW[1]);
  return (
    <Shot cam={cam}>
      <Meadow t={now} farTree={!(now > wordAt(35, "look") + 1.05 && now < PART4_END)} wiggle={ramp(now, T_MUSH, T_MUSH + 0.3) * (1 - ramp(now, T_MUSH + 2.5, T_MUSH + 3))} />
      {now > T_MARCH2 && <BrookSide t={now} />}
      {now > T_MARCH2 && <BrookAsleep now={now} wx={wx} />}
      {now > T_CROSS && (
        <g transform={`translate(${TX} 0)`}>
          <BerryTree t={now} goldTaken={now > T_B3[0] - SLIDE_T} midTaken={now > T_B3[1] - FLY2} topTaken={now >= T_GRAB} />
          {snowK > 0 && (
            <g opacity={snowK}>
              <BerryTree t={now} snow={1} goldTaken={now > T_B3[0] - SLIDE_T} midTaken={now > T_B3[1] - FLY2} topTaken={now >= T_GRAB} />
            </g>
          )}
        </g>
      )}
      {now > T_CROSS && at(BRAMBLE_XY[0], BRAMBLE_XY[1], <Bramble s={0.55} berry={false} glasses={now < T_AHA ? 0 : Math.min(1, ramp(now, T_AHA, T_AHA + 0.35) + Math.sin(ramp(now, T_AHA + 0.35, T_AHA + 0.8) * Math.PI) * 0.06)} talk={talkOf(now, "BRAMBLE")} look={sp === "BRAMBLE" ? [-0.3, 0.6] : now > LOOK_UP[0] && now < LOOK_UP[1] ? [-0.6, -0.6] : [-0.2, 0.5]} />)}
      <TreeGame now={now} />
      {now > T_GO - 1 && <ShiverPath t={now} />}
      {now > PART5_END && <Shiver6 now={now} mx={mx} wx={wxs} px={px} />}
      {/* door opening (drawn over the set's closed door) */}
      {open > 0 && (
        <g transform={`translate(${MEADOW.hill} ${MEADOW.groundY}) scale(0.85)`}>
          <path d="M -105 0 L -105 -120 A 105 105 0 0 1 105 -120 L 105 0 Z" fill="#5a3a2a" stroke="#8a5a2a" strokeWidth={14} />
          <ellipse cx={0} cy={-90} rx={80} ry={70} fill="#ffcf6a" opacity={0.55} />
          <g transform={`translate(-105 0) scale(${1 - open * 0.85} 1)`}>
            <path d="M 0 0 L 0 -120 A 105 105 0 0 1 210 -120 L 210 0 Z" fill="#c9763a" stroke="#8a4a1e" strokeWidth={3} />
          </g>
        </g>
      )}
      <BerryLeaves lift={T_LIFT.map((t) => ramp(now, t - 0.1, t + 0.3))} glow={now > T_GLOW && now < T_LIFT[4] + 0.6} />
      <DandelionSeeds now={now} />
      {wagonOn && (
        <>
          {pulling && (
            <g>
              <line x1={pole[0]} y1={pole[1]} x2={lx} y2={ly} stroke="#8a5a2a" strokeWidth={13} strokeLinecap="round" />
              <line x1={pole[0]} y1={pole[1]} x2={lx} y2={ly} stroke="#c9864a" strokeWidth={7} strokeLinecap="round" />
            </g>
          )}
          <Wagon x={wxs} y={groundFeet(wxs) + 6} s={0.8} berries={landed} t={wRolling ? now : 0} handle={!pulling} rot={wAng} />
        </>
      )}
      {now > T_ROSIE_OUT[0] && now < T_ROSIE_HOME[1] && at(rx, ry, <Rosie s={rS} t={now} talk={talkOf(now, "ROSIE")} look={look(rx, target === rx ? null : target)} />)}
      {now > T_PEB_OUT[0] && at(px, py - pHop, <Pebble s={pS} t={now} talk={talkOf(now, "PEBBLE")} look={lookUp(px, px)} />, ` rotate(${pWaddle - pFall})`)}
      {now > T_TWIG && now < PART3_END + 40 && (
        <g>
          <line x1={px + 67} y1={py - 54} x2={px + 100} y2={py - 130} stroke="#8a5a2a" strokeWidth={9} strokeLinecap="round" />
          <line x1={px + 67} y1={py - 54} x2={px + 100} y2={py - 130} stroke="#c9864a" strokeWidth={4} strokeLinecap="round" />
        </g>
      )}
      {sun.on && at(sun.x, sun.y, <Sunny s={SUNNY_S} t={now} play={sun.play} talk={talkOf(now, "SUNNY")} armR={sun.armR ?? (now > wordAt(40, "pushing") && now < wordAt(40, "do") ? 55 : 0)} look={now > wordAt(42, "hey") && now < T_TWIG ? [0, 0.05] : lookUp(sun.x, sun.x)} />, ` scale(${sun.flip} ${sun.sq ?? 1}) rotate(${sun.tilt})`)}
      {now >= T_GRAB && now < T_LAND && at(sun.x + 88, sun.y - 407, <Berry r={36} glow={1} />)}
      {now >= T_LAND && now < T100 && at(lerp(10060 + 88, wx, (now - T_LAND) / (T100 - T_LAND)), lerp(990 - 407, WAGON_TOP(wx), (now - T_LAND) / (T100 - T_LAND)) - Math.sin(((now - T_LAND) / (T100 - T_LAND)) * Math.PI) * 160, <Berry r={34} glow={1} />)}
      <CountNumbers now={now} />
      {now > PART2_END && now < PART2_END + 6.5 && <ForegroundBush x={BROOK2.x0 + 20} />}
      {T_B3.map((t, i) => {
        const a = t - (i ? FLY2 : SLIDE_T);
        if (now < a || now > t) return null;
        const k = (now - a) / (t - a);
        let p: [number, number];
        if (i === 0) p = bez(k * k); // speeds up down the slide
        else p = [lerp(TX + 1250, wx, k), lerp(480, WAGON_TOP(wx), k) - Math.sin(k * Math.PI) * 300];
        return <g key={i}>{at(p[0], p[1], <Berry r={28} glow={1} />)}</g>;
      })}
      {/* berries flying from the leaves into the wagon */}
      {T_LIFT.map((t, i) => {
        if (now < t || now > t + FLY) return null;
        const k = (now - t) / FLY;
        const x = lerp(leafX(i), wx, k);
        const y = lerp(leafY(i) - 20, WAGON_TOP(wx), k) - Math.sin(k * Math.PI) * 260;
        return <g key={i}>{at(x, y, <Berry r={24} glow={1} />)}</g>;
      })}
      {now > lineAt(55) - 0.4 && now < lineAt(55) + 1.6 && <ForegroundBush x={TX + 30} />}
      {now > T_GO && now < T_SLIP && <ForegroundBush x={SHIVER2.x0 + 20} />}
      {now > T_MILO_OUT[0] && (
        <>
          {at(mx, my, <Milo s={mS} t={now} walk={mWalk ? now * 9 : undefined} talk={talkOf(now, "MILO")} armL={armL} armR={armR} look={list2 > 0.5 ? [0.35, 0.75] : now > lineAt(24) && now < wordAt(24, "stump") + 0.5 ? [-0.9, 0.1] : lookUp(mx, mx)} tap={tapOf(now)} />, pushing(now) ? ` rotate(${12 + Math.sin(now * 18) * 2}) translate(${Math.sin(now * 23) * 6} 0)` : now > T_GO && now < T_TOP && mx > SHIVER2.foot ? ` rotate(${-7 + (stuck ? Math.sin(now * 14) * 3 : 0)})` : "")}
          {listLen > 2 && (
            <g>
              <rect x={hx - 26} y={hy - 8} width={52} height={listLen} rx={6} fill="#fffaf0" stroke="#c9a070" strokeWidth={3} />
              {Array.from({ length: Math.floor(listLen / 28) }, (_, i) => (
                <g key={i}>
                  <path d={`M ${hx - 16} ${hy + 14 + i * 28} l 6 6 l 10 -12`} fill="none" stroke="#2fa84f" strokeWidth={3} strokeLinecap="round" />
                  <line x1={hx + 4} y1={hy + 16 + i * 28} x2={hx + 18} y2={hy + 16 + i * 28} stroke="#9a8a7a" strokeWidth={3} />
                </g>
              ))}
              <rect x={hx - 30} y={hy - 14} width={60} height={14} rx={7} fill="#e8d8b8" stroke="#c9a070" strokeWidth={3} />
            </g>
          )}
        </>
      )}
    </Shot>
  );
};

/** `still` hides the counter + pills (for Pinterest pin art) */
export const AntFilm: React.FC<{ from?: number; still?: boolean }> = ({ from = 0, still = false }) => {
  const frame = useCurrentFrame();
  const now = from + frame / FPS;
  const wipeAt = lineEnd(3) + 0.1;
  const jarK = now >= T_JAR_IN[1] - 0.35 && now <= T_JAR_OUT[0] + 0.4 ? Math.min(ramp(now, T_JAR_IN[1] - 0.35, T_JAR_IN[1]), 1 - ramp(now, T_JAR_OUT[0], T_JAR_OUT[0] + 0.4)) : 0;
  const counterN = 90 + T_LIFT.filter((t) => now >= t + FLY).length + T_B2.filter((t) => now >= t + FLY2).length + T_B3.filter((t) => now >= t).length + (now >= T100 ? 1 : 0);
  return (
    <AbsoluteFill style={{ background: "#8fd8ff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <AntPopDefs />
        {now < HOOK_SWIRL && <HookTree now={now} />}
        {now >= HOOK_SWIRL && now < wipeAt + 0.68 && (
          <>
            <HookPath now={now} />
            <TitleCard now={now} />
          </>
        )}
        {now >= wipeAt + 0.68 && now < T_IN7 && <CozyMorning now={now} />}
        {((now >= T_IN7 && now < T_OUT7B) || (now >= T_IN8 && now < T_NIGHT)) && <Inside now={now} />}
        {now >= T_OUT7B && now < T_IN8 && <Outside now={now} />}
        {now >= T_NIGHT && <NightEnd now={now} />}
        {flashAt(now) > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fff0c8" opacity={flashAt(now)} />}
        {jarK > 0 && (
          <g>
            <rect x={0} y={0} width={1920} height={1080} fill="#fff0a0" opacity={Math.min(1, jarK * 1.5)} />
            <g opacity={jarK}>
              <JarView now={now} />
            </g>
          </g>
        )}
        {!still && <Counter now={now} n={counterN} flash={[...T_LIFT.map((t) => t + FLY), ...T_B2.map((t) => t + FLY2), ...T_B3, T100, T100 + 0.5, T100 + 1].some((t) => now > t && now < t + 0.4) || (now > lineAt(28) && now < lineAt(28) + 1)} />}
        {!still && <Part2Overlays now={now} />}
        <Swirl now={now} at0={HOOK_SWIRL} />
        <CloudWipe now={now} a={wipeAt} />
      </svg>

      <Html5Audio src={staticFile("ants/voiceover.wav")} trimBefore={Math.round(from * FPS)} volume={(f) => endFade(from + f / FPS)} />
      {/* music: ducked under every line, eased so it never pumps */}
      <Html5Audio
        src={staticFile("ants/music.mp3")}
        trimBefore={Math.round(from * FPS)}
        volume={(f) => {
          const sec = from + f / FPS;
          const gap = LINES.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.08 * Math.min(1, gap / 0.4)) * endFade(sec);
        }}
      />
      {SFX.filter(([t, , , d]) => t + (d ?? 3) >= from).map(([t, name, v, d], i) => (
        <Sequence key={i} from={Math.round((t - from) * FPS)} durationInFrames={Math.round((d ?? 3) * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={(f) => v * Math.min(1, ((d ?? 3) * FPS - f) / 12) * endFade(t + f / FPS)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const FILM_SEC = VO_DURATION + 2;
/** the last 2 s: picture, watermark, voice, music and SFX all fade to black together */
const endFade = (sec: number) => 1 - ease(ramp(sec, FILM_SEC - 2, FILM_SEC - 0.05));
const AntFilmWM = withWatermark(AntFilm);
const EndBlack: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const o = 1 - endFade(from + useCurrentFrame() / FPS);
  return o > 0 ? <AbsoluteFill style={{ backgroundColor: "#000000", opacity: o }} /> : null;
};
export const AntFilmW: React.FC<{ from?: number }> = (p) => (
  <AbsoluteFill>
    <AntFilmWM {...p} />
    <EndBlack {...p} />
  </AbsoluteFill>
);
