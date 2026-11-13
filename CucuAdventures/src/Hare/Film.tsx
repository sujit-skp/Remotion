// "The Tortoise and the Hare: 3 Naps and the Golden Berry Cup" (Cucu Adventures, story 9). One film timed to the
// voiceover; parts are windows of it. Camera (CucuAdventures/CLAUDE.md): still shots of a place joined by cuts, focus on
// whoever talks, and the camera TRAVELS along the path from one place to the next. The cast is the shared Story 8 cast
// (src/characters/cast.tsx) + Dash (src/characters/Dash.tsx); the world is src/Hare/sets.tsx.
// Built so far: Part 1 (voice 0:00–2:20 — the hook, then the Sunny Meadow start line up to the "hop like Dash" game).
import React from "react";
import {
  AbsoluteFill,
  Html5Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { withWatermark } from "../brand/Watermark";
import {
  AntPopDefs,
  Berry,
  Bramble,
  Milo,
  Ollie,
  Pebble,
  Rosie,
} from "../characters/cast";
import { Stars } from "../Ants/sets";
import { Dash } from "../characters/Dash";
import { TITLE_FONT } from "../characters/theme";
import { type CamKey, Shot, camAt, frameOn, holdKeys } from "../Pigs/cam";
import {
  Cup,
  HILL,
  HollowLogFront,
  PATH_Y,
  PLACE,
  SPOT,
  World,
  pathY,
} from "./sets";
import {
  FPS,
  LINES,
  VO_DURATION,
  gapBefore,
  lineAt,
  lineEnd,
  sectionCut,
  talkOf,
  wordAt,
} from "./timing";

// ---------------------------------------------------------------- helpers
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (k: number) => {
  const c = clamp01(k);
  return c * c * (3 - 2 * c);
};
const ramp = (now: number, a: number, b: number) =>
  ease((now - a) / Math.max(0.001, b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const at = (x: number, y: number, el: React.ReactNode, extra = "") => (
  <g transform={`translate(${x} ${y})${extra}`}>{el}</g>
);
/** a CUT to framing f at time t (still shots joined by cuts) */
const cut = (t: number, f: readonly [number, number, number]) =>
  [t, 0.02, f] as const;
const inWin = (now: number, a: number, b: number) => now >= a && now < b;
const speakerAt = (now: number): string | null =>
  LINES.find((l) => now >= l.start - 0.15 && now <= l.end + 0.15)?.speaker ??
  null;

// ---------------------------------------------------------------- part boundaries (each a quiet gap between lines)
export const PART_ENDS = [
  gapBefore(17), // 1: …"Wow, you are an amazing bouncy bunny!"
  sectionCut(3), // 2: …Pebble's first steps, off to the woods
  gapBefore(45), // 3: woods, Nap Number One, Rosie's counting question
  sectionCut(4), // 4: the count game, Dash wakes up
  gapBefore(78), // 5: the bridge, the acorn game, Nap Number Two
  sectionCut(5), // 6: the colour stones, Dash wakes again
  gapBefore(109), // 7: the hill, Nap Number Three, Ollie's pep talk
  sectionCut(6), // 8: the clap chant, the cheering, Dash runs
  sectionCut(7), // 9: the finish line, sharing the cup, the moral
];
export const FILM_SEC = VO_DURATION + 2;

// ---------------------------------------------------------------- sizes + spots
const DASH_S = 1.25; // 500 px tall
const PEB_S = 0.95; // 380 px tall
const PEB_H = 380;
const DASH_X = SPOT.startLine - 400; // 420
const PEB_X = SPOT.startLine - 110; // 710
const DASH_FEET = PATH_Y + 30;
const PEB_FEET = PATH_Y + 10;
const ROSIE_XY: [number, number] = [1470, 600];
const BRAMBLE_XY: [number, number] = [1640, 700];

// ---------------------------------------------------------------- the hook (0 – 7.25): Nap Number Three on Big Berry Hill
const HOOK_SWIRL = (lineEnd(0) + lineAt(1)) / 2;
const HOOK_KEYS: CamKey[] = [
  [0, 1.2, 11420, 470],
  [HOOK_SWIRL, 1.28, 11420, 470],
];
const DASH_ROCK: [number, number] = [HILL.rock + 150, HILL.topY - 175];
const pebHookX = (now: number) => lerp(11120, 11330, ramp(now, 0.3, 6.8));

const HookHill: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, HOOK_KEYS, PLACE.W);
  const px = pebHookX(now);
  const step = Math.abs(Math.sin(now * 3.2)); // slow, careful tiptoe steps
  return (
    <Shot cam={cam}>
      <World t={now} only="hill" />
      {at(
        DASH_ROCK[0],
        DASH_ROCK[1] + Math.sin(now * 1.6) * 3,
        <Dash s={0.95} t={now} sleep berry={1} droop={1} />,
        " rotate(-84)",
      )}
      <Zzz x={DASH_ROCK[0] - 330} y={DASH_ROCK[1] - 90} now={now} />
      {at(
        px,
        pathY(px) + 20 - step * 10,
        <Pebble s={PEB_S} t={now} look={[0.9, -0.3]} />,
        ` rotate(${Math.sin(now * 3.2) * 3})`,
      )}
    </Shot>
  );
};

/** Sleepy Z's floating up from a sleeper's head (world space). */
const Zzz: React.FC<{ x: number; y: number; now: number; s?: number }> = ({
  x,
  y,
  now,
  s = 1,
}) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = (((now * 0.45 + i / 3) % 1) + 1) % 1;
      return (
        <text
          key={i}
          x={x - k * 90 * s}
          y={y - k * 220 * s}
          fontFamily={TITLE_FONT}
          fontWeight={800}
          fontSize={(46 + i * 14) * s}
          fill="#5a8cff"
          stroke="#ffffff"
          strokeWidth={6 * s}
          paintOrder="stroke"
          opacity={Math.sin(k * Math.PI)}
        >
          Z
        </text>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- the hook, part 2 (7.25 – 27.9): the start line
const WIPE_AT = lineEnd(3) + 0.1;
const TWO_SHOT: [number, number, number] = [1.5, 640, 600]; // x 0–1280: the watching friends (from 1310) stay fully out
const DASH_CU: [number, number, number] = [1.45, 600, 590]; // x 0–1324, room above his ears for the hops
const PEB_CU = frameOn(PEB_X, PEB_FEET, PEB_H, 0.6);
const PEB_MED: [number, number, number] = [1.5, 710, 680]; // x 70–1350: room for the memory bubble, friends out
const WIDE: [number, number, number] = [1, 960, 540];
const GAME: [number, number, number] = [1.5, 640, 600];
const SONG: [number, number, number] = [1.5, 640, 560]; // Dash's ears stay below the song card

// ---------------------------------------------------------------- section 2 (28.8 – 140): Sunny Meadow
const T_MAP = lineAt(4) + 2.2;
const T_MEMORY: [number, number] = [wordAt(5, "remember"), lineEnd(5) + 0.4];
const T_ARRIVE: [number, number] = [lineAt(7) + 0.2, lineEnd(7) - 0.2];
const T_ICONS = [wordAt(9, "shiny"), wordAt(9, "yummy"), wordAt(9, "cosy")];
const T_BUTTERFLY = wordAt(10, "butterfly");
const T_CARROT = wordAt(10, "carrot");
const T_SONG: [number, number] = [lineAt(13) - 0.2, lineEnd(14) + 0.3];
const T_HOP_PILL: [number, number] = [wordAt(15, "hop"), lineAt(16) + 0.2];
const BOINGS = [
  wordAt(15, "boing"),
  wordAt(15, "boing", 2),
  wordAt(15, "boing", 3),
  lineEnd(15) + 0.45,
  lineEnd(15) + 1.15,
  lineEnd(15) + 1.85,
  wordAt(16, "boing"),
  wordAt(16, "boing", 2),
  wordAt(16, "boing", 3),
];
const HOP_WIN: [number, number][] = [
  [wordAt(8, "hop") - 0.1, wordAt(8, "bounce") + 0.5],
  [wordAt(15, "boing") - 0.2, lineEnd(16) + 0.3],
];

// ---------------------------------------------------------------- part 2 (140 – 239): march game, Ollie, GO!, first steps
const OLLIE_XY: [number, number] = [1090, PATH_Y + 20];
const OLLIE_S = 0.65;
const T_MARCH_PILL: [number, number] = [wordAt(17, "march"), lineEnd(18) + 0.2];
const STEPS = [
  wordAt(17, "step"),
  wordAt(17, "step", 2),
  wordAt(17, "step", 3),
  lineEnd(17) + 0.45,
  lineEnd(17) + 1.15,
  lineEnd(17) + 1.85,
  wordAt(18, "step"),
  wordAt(18, "step", 2),
  wordAt(18, "step", 3),
];
const MARCH_WIN: [number, number] = [
  wordAt(17, "step") - 0.2,
  lineEnd(18) + 0.3,
];
const T_FLY: [number, number] = [lineAt(19) + 0.3, lineAt(19) + 3.8];
const T_RULES = [
  wordAt(20, "follow"),
  wordAt(20, "woods"),
  wordAt(20, "bridge"),
  wordAt(20, "hill"),
  wordAt(20, "line"),
];
const T_SWELL: [number, number] = [lineAt(20) + 0.2, lineEnd(20) + 0.2];
const T_MARKS = wordAt(23, "marks");
const T_GO = wordAt(23, "go");
const RUN = 7; // Dash's five giant hops, start line -> into the woods
const T_FIRST = wordAt(26, "step");
const T_SONG2: [number, number] = [lineAt(27) - 0.2, lineEnd(27) + 0.2];
const T_WALK = lineAt(28);
const PEB_WALK = 110; // px/s
const OLLIE3: [number, number, number] = [1.5, 684, 620]; // x 44-1324: Dash, Pebble and Ollie in, the watching friends out
const RIGHT: [number, number, number] = [1, 2800, 540]; // x 1840-3760: Dash hopping off into the woods, the friends out
const WALK_START: [number, number, number] = [1.2, 1000, 600]; // x 200-1800: everyone in
const INTO_WOODS: [number, number, number] = [1, 3900, 540];
const pebX = (now: number) => {
  if (now < T_FIRST) return PEB_X;
  const stepped = lerp(PEB_X, PEB_X + 60, ramp(now, T_FIRST, T_FIRST + 0.9));
  return now < T_WALK ? stepped : stepped + PEB_WALK * (now - T_WALK);
};
// GO: Dash springs straight up out of the top of the frame (0.3 s), then — after the cut to the far side of the
// meadow — bounds in from the left and hops off into the woods. He never crosses Pebble or Ollie.
const LAUNCH = 0.3;
const dashRun = (now: number): { x: number; y: number; on: boolean } => {
  const t = now - T_GO;
  if (t < LAUNCH)
    return { x: DASH_X, y: DASH_FEET - ease(t / LAUNCH) * 480, on: true };
  const k = clamp01((t - LAUNCH) / (RUN - LAUNCH));
  return {
    x: 1700 + 1920 * k,
    y: DASH_FEET - Math.abs(Math.sin(k * Math.PI * 4)) * 320,
    on: k < 1,
  };
};
// Ollie flies in for the start, and flies off ahead (to wait further along the race) once Pebble has sung her song
const T_OLLIE_OFF: [number, number] = [lineEnd(27) + 0.1, lineEnd(27) + 2.3];
const ollieAt = (now: number): [number, number] | null => {
  if (now < T_FLY[0] || now > T_OLLIE_OFF[1]) return null;
  if (now > T_OLLIE_OFF[0]) {
    const k = ease((now - T_OLLIE_OFF[0]) / (T_OLLIE_OFF[1] - T_OLLIE_OFF[0]));
    return [lerp(OLLIE_XY[0], 1500, k), lerp(OLLIE_XY[1], -360, Math.sqrt(k))];
  }
  const k = ease((now - T_FLY[0]) / (T_FLY[1] - T_FLY[0]));
  return [
    lerp(1950, OLLIE_XY[0], k),
    lerp(-260, OLLIE_XY[1], k) - Math.sin(k * Math.PI) * 120,
  ];
};

const MEADOW_KEYS: CamKey[] = holdKeys(TWO_SHOT, [
  cut(HOOK_SWIRL, DASH_CU),
  cut(lineAt(2) - 0.15, PEB_CU),
  cut(lineAt(3) - 0.15, TWO_SHOT),
  cut(WIPE_AT + 0.6, WIDE),
  cut(lineAt(5) - 0.1, PEB_MED),
  cut(lineAt(6) - 0.15, PEB_CU),
  cut(lineAt(7) - 0.1, WIDE),
  cut(lineAt(8) - 0.1, DASH_CU),
  cut(lineAt(9) - 0.1, TWO_SHOT),
  cut(lineAt(10) - 0.1, TWO_SHOT),
  cut(lineAt(11) - 0.15, PEB_CU),
  cut(lineAt(12) - 0.15, DASH_CU),
  cut(lineAt(13) - 0.15, SONG),
  cut(lineAt(15) - 0.1, GAME),
  cut(lineAt(16) - 0.1, DASH_CU),
  // part 2
  cut(lineAt(17) - 0.1, GAME),
  cut(lineAt(18) - 0.15, PEB_CU),
  cut(lineAt(19) - 0.1, WIDE),
  cut(lineAt(20) - 0.1, OLLIE3),
  cut(lineAt(21) - 0.1, DASH_CU),
  cut(lineAt(22) - 0.15, PEB_CU),
  cut(lineAt(23) - 0.1, OLLIE3),
  cut(T_GO + LAUNCH, RIGHT),
  cut(lineAt(25) - 0.1, WIDE),
  cut(lineAt(26) - 0.1, PEB_MED),
  cut(lineAt(28) - 0.1, WALK_START),
  [T_WALK + 3.0, 8, INTO_WOODS],
]);

/** Dash's feet position: in the hook he is already at the line; in the story he bounces in over the hills at T_ARRIVE. */
const dashPos = (now: number): { x: number; y: number; on: boolean } => {
  if (now < WIPE_AT + 0.6) return { x: DASH_X, y: DASH_FEET, on: true };
  if (now < T_ARRIVE[0]) return { x: -400, y: DASH_FEET, on: false };
  if (now < T_ARRIVE[1]) {
    const k = (now - T_ARRIVE[0]) / (T_ARRIVE[1] - T_ARRIVE[0]);
    const x = lerp(-300, DASH_X, ease(k));
    const base = lerp(560, DASH_FEET, ease(k));
    return {
      x,
      y: base - Math.abs(Math.sin(k * Math.PI * 4)) * 240 * (1 - k * 0.5),
      on: true,
    };
  }
  if (now >= T_GO) return dashRun(now);
  return { x: DASH_X, y: DASH_FEET, on: true };
};
const hopOf = (now: number) =>
  HOP_WIN.some(([a, b]) => inWin(now, a, b))
    ? Math.abs(Math.sin(now * 6.5)) * 120
    : Math.abs(Math.sin(now * 4)) * 8;

const Meadow: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, MEADOW_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const d = dashPos(now);
  const running = now >= T_GO;
  const crouch = inWin(now, T_MARKS, T_GO) ? 1 : 0;
  const hop = running
    ? 0
    : d.on && now > T_ARRIVE[1]
      ? hopOf(now) - crouch * 16
      : now < WIPE_AT
        ? Math.abs(Math.sin(now * 5)) * 30 * (sp === "DASH" ? 1 : 0.3)
        : 0;
  const hopping = HOP_WIN.some(([a, b]) => inWin(now, a, b)) || running;
  const dashLook: [number, number] = inWin(
    now,
    T_BUTTERFLY - 0.1,
    T_BUTTERFLY + 2.2,
  )
    ? [0.9, -0.7]
    : inWin(now, T_CARROT - 0.1, lineEnd(10))
      ? [0.2, -1]
      : sp === "PEBBLE"
        ? [0.8, 0]
        : [0.1, 0.1];
  const ol = ollieAt(now);
  const lookRight = inWin(now, T_GO + 0.5, lineAt(26) - 0.2); // everyone watches Dash zoom away
  const pebLook: [number, number] = lookRight
    ? [1, -0.2]
    : sp === "DASH" && d.on
      ? [-0.8, -0.2]
      : sp === "OLLIE"
        ? [0.8, -0.1]
        : [0.1, 0.1];
  const px = pebX(now);
  const marching = inWin(now, MARCH_WIN[0], MARCH_WIN[1]);
  const walking = now > T_WALK;
  const dashEl = at(
    d.x,
    d.y - hop,
    <Dash
      s={DASH_S}
      t={now}
      talk={talkOf(now, "DASH")}
      look={running ? [1, 0] : sp === "OLLIE" ? [0.9, -0.1] : dashLook}
      armL={
        hopping ? 55 * Math.abs(Math.sin(now * 6.5)) : sp === "DASH" ? 25 : 0
      }
      armR={
        hopping
          ? 55 * Math.abs(Math.sin(now * 6.5))
          : sp === "DASH"
            ? 45 + Math.sin(now * 6) * 15
            : 0
      }
      stride={
        (now > T_ARRIVE[0] && now < T_ARRIVE[1]) || running
          ? Math.sin(now * 12)
          : marching
            ? Math.sin(now * 5) * 0.6
            : 0
      }
    />,
  );
  const story = now > WIPE_AT + 0.6;
  const pebHop =
    sp === "PEBBLE" &&
    LINES.find((l) => now >= l.start && now <= l.end)?.style === "cheerful"
      ? Math.abs(Math.sin(now * 7)) * 14
      : 0;
  return (
    <Shot cam={cam}>
      <World t={now} only={now > T_GO ? ["meadow", "woods"] : "meadow"} />
      {/* the carrot cloud Dash spots */}
      {inWin(now, T_CARROT - 0.3, lineEnd(10) + 1) && (
        <CarrotCloud
          x={1000}
          y={300}
          k={
            ramp(now, T_CARROT - 0.3, T_CARROT + 0.3) *
            (1 - ramp(now, lineEnd(10) + 0.5, lineEnd(10) + 1))
          }
        />
      )}
      {story &&
        at(
          ROSIE_XY[0],
          ROSIE_XY[1] +
            Math.sin(now * (lookRight ? 6 : 2)) * (lookRight ? 16 : 8),
          <Rosie
            s={0.6}
            t={now}
            talk={talkOf(now, "ROSIE")}
            look={lookRight ? [1, -0.2] : [-0.7, 0.2]}
          />,
        )}
      {story &&
        at(
          BRAMBLE_XY[0],
          BRAMBLE_XY[1] - (lookRight ? Math.abs(Math.sin(now * 7)) * 18 : 0),
          <Bramble
            s={0.72}
            berry={false}
            talk={talkOf(now, "BRAMBLE")}
            look={lookRight ? [1, -0.2] : [-0.7, 0.2]}
          />,
        )}
      {d.on && running && dashEl}
      {ol &&
        at(
          ol[0],
          ol[1],
          <Ollie
            s={OLLIE_S}
            t={now}
            talk={talkOf(now, "OLLIE")}
            flap={now < T_FLY[1] || now > T_OLLIE_OFF[0] ? 1 : 0}
            wingUp={inWin(now, T_GO - 0.1, T_GO + 2.2) ? 70 : 0}
          />,
        )}
      {at(
        px,
        PEB_FEET -
          pebHop -
          (marching
            ? Math.abs(Math.sin(now * 5)) * 16
            : walking
              ? Math.abs(Math.sin(now * 8)) * 8
              : 0) +
          crouch * 8,
        <Pebble
          s={PEB_S}
          t={now}
          talk={talkOf(now, "PEBBLE")}
          look={pebLook}
        />,
        marching || walking
          ? ` rotate(${Math.sin(now * (walking ? 8 : 5)) * 5})`
          : "",
      )}
      {d.on && !running && dashEl}
      {inWin(now, T_BUTTERFLY - 0.6, lineEnd(10) + 0.5) && (
        <Butterfly now={now} t0={T_BUTTERFLY - 0.6} />
      )}
      {inWin(now, T_MEMORY[0], T_MEMORY[1]) && <Memory now={now} />}
    </Shot>
  );
};

// ---------------------------------------------------------------- part 3 (239 – 343): Whispering Twig Woods, Nap Number One
const P2_END = PART_ENDS[1];
const T_SKID: [number, number] = [lineAt(29) - 0.3, lineAt(29) + 0.9];
const DASH_W_X = 3940;
const ROSIE_S = 0.7;
const ROSIE_FROM: [number, number] = [5440, 430]; // out from behind the hive (low and left of it, clear of the race map)
const ROSIE_W: [number, number] = [4250, 620]; // beside Dash, left of the log
const ROSIE_HIVE: [number, number] = [5520, 520]; // busy at her hive while Dash naps
const ROSIE_PEB: [number, number] = [3860, 540]; // on Pebble's left (the log and its Z's stay clear)
const ROSIE_LEAF: [number, number] = [5300, 560]; // over the five clover leaves
const T_ROSIE_OUT: [number, number] = [lineAt(30) - 0.2, lineAt(30) + 3.4];
const T_ROSIE_HOME: [number, number] = [lineAt(36) + 0.2, lineAt(36) + 2.6];
const T_ROSIE_BACK: [number, number] = [lineAt(40) + 0.6, lineAt(40) + 3.0];
const T_ROSIE_LEAF: [number, number] = [lineAt(43) + 0.2, lineAt(43) + 2.0];
const T_DROP: [number, number] = [wordAt(34, "shared"), wordAt(34, "nose")];
const T_LICK = wordAt(35, "yummy") + 0.4;
const T_YAWN: [number, number] = [lineAt(36) - 0.1, lineEnd(36) + 0.3];
const T_NAP1 = lineAt(38) - 0.1;
const T_PEB_IN: [number, number] = [lineAt(39) + 0.1, lineAt(39) + 3.4];
const PEB_W_X = 4100;
const T_LEAF_GLOW = wordAt(43, "five");
const LOG_SLEEP: [number, number] = [4620, 706]; // Dash's feet inside the log; his head (s 0.75) sits in the opening at 4453
const NOSE: [number, number] = [DASH_W_X, DASH_FEET - 255]; // the tip of his nose at s 1.25

const DASH_W: [number, number, number] = [1.45, 4100, 590]; // x 3438-4762: Dash + Rosie (Rosie clear of the race map)
const HIVE: [number, number, number] = [1.3, 5150, 450]; // x 4412-5888: the hive, Rosie flying out
const TWO_W: [number, number, number] = [1.4, 4100, 600]; // x 3414-4786: Dash + Rosie
const LOG_CU: [number, number, number] = [1.6, 4560, 700]; // x 3960-5160: Dash asleep in the log
const WOODS_W: [number, number, number] = [1, 4400, 540]; // x 3440-5360: Pebble marches in
const TWO_PR: [number, number, number] = [1.4, 4250, 600]; // x 3564-4936: Pebble + Rosie + the log
const LEAVES: [number, number, number] = [1.2, 5050, 630]; // x 4250-5850: the five honey leaves, Rosie above them

// ---------------------------------------------------------------- part 4 (343 – 426): the count game, Dash wakes up
const ROSIE_COUNT: [number, number] = [5300, 420];
const T_SETTLE: [number, number] = [lineEnd(54) + 0.1, lineEnd(54) + 0.9]; // back down beside Pebble after the count // above the leaves, high enough that Pebble walks under her
const T_RISE: [number, number] = [lineAt(45) - 0.1, lineAt(45) + 0.7];
// Pebble passes the log (and Dash's head) during the Rosie close-up, then walks along the leaves without stopping
const LEAF_T = [
  lineAt(45) + 2.9,
  wordAt(47, "two"),
  wordAt(49, "three"),
  wordAt(51, "four"),
  wordAt(53, "five"),
];
const SAY_T = [lineAt(46), lineAt(48), lineAt(50), lineAt(52), lineAt(54)]; // Pebble says each number
const T_COUNT_PILL: [number, number] = [lineAt(45) + 0.3, lineEnd(54)];
const T_OFF: [number, number] = [wordAt(56, "see") - 0.2, lineEnd(56) + 1.5]; // Pebble walks off round the bend
const T_TAP = wordAt(57, "tap");
const T_UP = lineAt(58) - 0.1; // Dash out of the log (on the cut), standing and shocked
const DASH_UP_X = 4250;
const T_ZOOM = wordAt(60, "zoom");
const ZOOM_DUR = 0.9;
const ROSIE_CU: [number, number, number] = [1.8, 5350, 470]; // x 4817-5883: Rosie alone (Pebble passes the log off-camera)
const COUNT: [number, number, number] = [1.1, 5400, 589]; // x 4527-6273: the leaves, Pebble, Rosie; Dash's head out
const TWO_RP: [number, number, number] = [1.4, 5500, 600]; // x 4814-6186: Rosie + Pebble at the last leaf
const LOG_CU2: [number, number, number] = [1.6, 4500, 700]; // x 3900-5100: the log again, Rosie (from 5150) fully out
const DASH_W2: [number, number, number] = [1.45, 4300, 590]; // x 3638-4962: Dash out of the log
const ROSIE_CU2: [number, number, number] = [1.6, 5250, 440]; // x 4650-5850: Rosie answers (Dash out)
const pebCountX = (now: number) => {
  if (now < T_RISE[0]) return PEB_W_X;
  if (now < LEAF_T[0])
    return lerp(
      PEB_W_X,
      SPOT.leaves[0],
      ease((now - T_RISE[0]) / (LEAF_T[0] - T_RISE[0])),
    );
  for (let i = 0; i < 4; i++)
    if (now < LEAF_T[i + 1])
      return lerp(
        SPOT.leaves[i],
        SPOT.leaves[i + 1],
        (now - LEAF_T[i]) / (LEAF_T[i + 1] - LEAF_T[i]),
      );
  if (now < T_OFF[0]) return SPOT.leaves[4];
  return lerp(
    SPOT.leaves[4],
    6700,
    clamp01((now - T_OFF[0]) / (T_OFF[1] - T_OFF[0])),
  );
};
const dashZoomX = (now: number) =>
  lerp(DASH_UP_X, 6600, clamp01((now - T_ZOOM) / ZOOM_DUR) ** 1.5);

const WOODS_KEYS: CamKey[] = holdKeys(INTO_WOODS, [
  cut(T_SKID[1], DASH_W),
  cut(lineAt(30) - 0.1, HIVE),
  cut(lineAt(31) - 0.1, TWO_W),
  cut(lineAt(33) - 0.1, DASH_W),
  cut(lineAt(34) - 0.1, TWO_W),
  cut(lineAt(35) - 0.1, DASH_W),
  cut(T_NAP1, LOG_CU),
  cut(lineAt(39) - 0.1, WOODS_W),
  cut(T_ROSIE_BACK[1] - 0.1, TWO_PR),
  cut(lineAt(43) - 0.1, LEAVES),
  cut(lineAt(44) - 0.15, TWO_PR),
  // part 4
  cut(lineAt(45) - 0.1, ROSIE_CU),
  cut(LEAF_T[0] - 0.05, COUNT),
  cut(lineAt(55) - 0.1, TWO_RP),
  cut(lineAt(57) - 0.1, LOG_CU2),
  cut(T_UP, DASH_W2),
  cut(lineAt(59) - 0.1, ROSIE_CU2),
  cut(lineAt(60) - 0.1, DASH_W2),
]);

const arc = (
  a: [number, number],
  b: [number, number],
  k: number,
  lift = 120,
): [number, number] => [
  lerp(a[0], b[0], ease(k)),
  lerp(a[1], b[1], ease(k)) - Math.sin(clamp01(k) * Math.PI) * lift,
];
const rosieWoods = (now: number): [number, number] | null => {
  if (now < T_ROSIE_OUT[0]) return null;
  const k = (w: [number, number]) => (now - w[0]) / (w[1] - w[0]);
  if (now < T_ROSIE_OUT[1]) return arc(ROSIE_FROM, ROSIE_W, k(T_ROSIE_OUT));
  if (now < T_ROSIE_HOME[0]) return ROSIE_W;
  if (now < T_ROSIE_HOME[1])
    return arc(ROSIE_W, ROSIE_HIVE, k(T_ROSIE_HOME), -60); // dips low, under the race map
  if (now < T_ROSIE_BACK[0]) return ROSIE_HIVE;
  if (now < T_ROSIE_BACK[1])
    return arc(ROSIE_HIVE, ROSIE_PEB, k(T_ROSIE_BACK), -60); // low, under the race map and nap counter
  if (now < T_ROSIE_LEAF[0]) return ROSIE_PEB;
  if (now < T_ROSIE_LEAF[1])
    return arc(ROSIE_PEB, ROSIE_LEAF, k(T_ROSIE_LEAF), 150); // up and over Pebble
  if (now < T_RISE[0]) return ROSIE_LEAF;
  if (now < T_RISE[1])
    return [
      ROSIE_LEAF[0],
      lerp(ROSIE_LEAF[1], ROSIE_COUNT[1], ease(k(T_RISE))),
    ];
  if (now < T_SETTLE[0]) return ROSIE_COUNT;
  if (now < T_SETTLE[1])
    return [
      ROSIE_LEAF[0],
      lerp(ROSIE_COUNT[1], ROSIE_LEAF[1], ease(k(T_SETTLE))),
    ];
  return ROSIE_LEAF;
};
const dashWoodsX = (now: number) =>
  lerp(
    2700,
    DASH_W_X,
    1 - (1 - clamp01((now - T_SKID[0]) / (T_SKID[1] - T_SKID[0]))) ** 2,
  );
const pebWoodsX = (now: number) =>
  now >= T_RISE[0]
    ? pebCountX(now)
    : lerp(
        3280,
        PEB_W_X,
        ease((now - T_PEB_IN[0]) / (T_PEB_IN[1] - T_PEB_IN[0])),
      );

const Woods: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, WOODS_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const ro = rosieWoods(now);
  const asleep = now >= T_NAP1 && now < T_UP;
  const awake = now >= T_UP;
  const zooming = now >= T_ZOOM;
  const counting = inWin(now, LEAF_T[0], T_OFF[0]);
  const walkingOff = inWin(now, T_OFF[0], T_OFF[1]);
  const yawn = inWin(now, T_YAWN[0], T_YAWN[1]);
  const skidding = inWin(now, T_SKID[0], T_SKID[1]);
  const dx = dashWoodsX(now);
  const dashLook: [number, number] =
    sp === "ROSIE"
      ? [0.8, -0.5]
      : inWin(now, T_DROP[1], T_LICK)
        ? [0, 0.9]
        : inWin(now, wordAt(35, "look"), lineEnd(35))
          ? [1, 0.2]
          : [0.3, 0];
  const pebOn = now >= T_PEB_IN[0];
  const px = pebWoodsX(now);
  const pebLook: [number, number] =
    sp === "ROSIE"
      ? [0.8, -0.6]
      : inWin(now, lineAt(41), lineEnd(42))
        ? [1, 0.1]
        : [0.3, 0];
  const marching =
    inWin(now, T_PEB_IN[0], T_PEB_IN[1]) || counting || walkingOff;
  const cheer = inWin(now, lineAt(54), lineEnd(54) + 0.3)
    ? Math.abs(Math.sin(now * 8)) * 26
    : 0;
  return (
    <Shot cam={cam}>
      <World t={now} only={now < T_SKID[1] ? ["meadow", "woods"] : "woods"} />
      {/* the five honey leaves glow while Rosie talks about them */}
      {now > T_LEAF_GLOW &&
        now < lineEnd(54) + 1 &&
        SPOT.leaves.map((x, i) => (
          <circle
            key={i}
            cx={x}
            cy={PATH_Y + 104}
            r={46 + Math.sin(now * 5 + i) * 5}
            fill="none"
            stroke="#fff3a0"
            strokeWidth={8}
            opacity={
              0.85 *
              ramp(now, T_LEAF_GLOW + i * 0.15, T_LEAF_GLOW + i * 0.15 + 0.3)
            }
          />
        ))}
      {/* Dash: skids in round the mossy oak, then naps inside the hollow log */}
      {now >= T_SKID[0] &&
        now < T_NAP1 &&
        at(
          dx,
          DASH_FEET -
            (sp === "DASH" && !yawn ? Math.abs(Math.sin(now * 5)) * 12 : 0),
          <Dash
            s={DASH_S}
            t={now}
            talk={yawn ? 0.9 : talkOf(now, "DASH")}
            sleep={yawn}
            look={dashLook}
            armL={yawn ? 100 : skidding ? 50 : sp === "DASH" ? 20 : 0}
            armR={
              yawn
                ? 100
                : skidding
                  ? -6
                  : sp === "DASH"
                    ? 40 + Math.sin(now * 6) * 12
                    : 0
            }
            stride={skidding ? Math.sin(now * 14) : 0}
          />,
          skidding
            ? ` rotate(${-10 * (1 - ramp(now, T_SKID[1] - 0.4, T_SKID[1]))})`
            : "",
        )}
      {asleep && (
        <>
          {at(
            LOG_SLEEP[0],
            LOG_SLEEP[1] + Math.sin(now * 1.6) * 2,
            <Dash
              s={0.75}
              t={now}
              sleep={now < T_TAP}
              shock={now >= T_TAP ? 1 : 0}
              droop={now < T_TAP ? 1 : 0}
            />,
            " rotate(-84)",
          )}
          <HollowLogFront x={SPOT.log} y={PATH_Y - 70} s={1.35} />
          {now < T_TAP && <Zzz x={4420} y={590} now={now} s={0.8} />}
        </>
      )}
      {/* awake: out of the log, shocked; then he zooms off to the right (out of the shot before he reaches Rosie) */}
      {awake &&
        !(zooming && now > T_ZOOM + ZOOM_DUR) &&
        at(
          zooming ? dashZoomX(now) : DASH_UP_X,
          DASH_FEET - (sp === "DASH" ? Math.abs(Math.sin(now * 6)) * 14 : 0),
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            shock={inWin(now, T_UP, lineEnd(58)) ? 1 : 0}
            look={sp === "ROSIE" ? [0.9, -0.4] : [0.4, 0]}
            armL={zooming ? 50 : sp === "DASH" ? 60 : 20}
            armR={zooming ? -6 : sp === "DASH" ? 70 : 20}
            stride={zooming ? Math.sin(now * 16) : 0}
          />,
          zooming ? " rotate(10)" : "",
        )}
      {zooming && (
        <DustPuffs
          now={now}
          t0={T_ZOOM}
          x={DASH_UP_X + 100}
          y={DASH_FEET - 20}
        />
      )}
      {/* the pinecone drops onto the log: tap! */}
      {inWin(now, T_TAP - 0.7, T_TAP + 1.2) &&
        (() => {
          const fall = clamp01((now - (T_TAP - 0.7)) / 0.7);
          const after = Math.max(0, now - T_TAP);
          const x = 4800 + after * 160;
          const y =
            now < T_TAP
              ? lerp(150, 575, fall * fall)
              : 575 -
                Math.sin(Math.min(1, after / 0.5) * Math.PI) * 60 +
                Math.max(0, after - 0.5) * 120;
          return <Pinecone x={x} y={y} r={now * 200} />;
        })()}
      {/* each counted leaf gets its number */}
      {SAY_T.map(
        (t, i) =>
          now >= t - 0.1 &&
          now < lineAt(57) - 0.1 && (
            <LeafNumber
              key={i}
              x={SPOT.leaves[i]}
              y={PATH_Y + 104}
              n={i + 1}
              k={
                ramp(now, t - 0.1, t + 0.25) *
                (1 - ramp(now, lineAt(57) - 0.7, lineAt(57) - 0.15))
              }
            />
          ),
      )}
      {inWin(now, lineAt(54), lineAt(54) + 1.6) && (
        <Burst now={now} t0={lineAt(54)} x={SPOT.leaves[4]} y={PATH_Y - 200} />
      )}
      {/* the honey drop flies from Rosie's dipper onto the tip of Dash's nose, and stays there until he licks it */}
      {inWin(now, T_DROP[0], T_DROP[1]) &&
        (() => {
          const [x, y] = arc(
            [ROSIE_W[0] + 70, ROSIE_W[1] - 150],
            NOSE,
            (now - T_DROP[0]) / (T_DROP[1] - T_DROP[0]),
            90,
          );
          return (
            <circle
              cx={x}
              cy={y}
              r={14}
              fill="#ffc21f"
              stroke="#e8961a"
              strokeWidth={3}
            />
          );
        })()}
      {inWin(now, T_DROP[1], T_LICK) && (
        <ellipse
          cx={NOSE[0]}
          cy={NOSE[1] - 4}
          rx={16}
          ry={12}
          fill="#ffc21f"
          stroke="#e8961a"
          strokeWidth={3}
        />
      )}
      {pebOn &&
        px < 6650 &&
        at(
          px,
          PEB_FEET - cheer - (marching ? Math.abs(Math.sin(now * 8)) * 10 : 0),
          <Pebble
            s={PEB_S}
            t={now}
            talk={talkOf(now, "PEBBLE")}
            look={counting ? [0.2, 0.8] : pebLook}
          />,
          marching ? ` rotate(${Math.sin(now * 8) * 5})` : "",
        )}
      {ro &&
        at(
          ro[0],
          ro[1] + Math.sin(now * 3) * 8,
          <Rosie
            s={ROSIE_S}
            t={now}
            talk={talkOf(now, "ROSIE")}
            look={
              now > T_UP
                ? [-0.9, 0.3]
                : now > T_RISE[0]
                  ? [0.2, 0.9]
                  : sp === "DASH"
                    ? [-0.8, 0.3]
                    : sp === "PEBBLE"
                      ? [-0.6, 0.4]
                      : now > T_ROSIE_LEAF[0]
                        ? [-0.2, 0.9]
                        : [-0.5, 0.3]
            }
          />,
        )}
    </Shot>
  );
};

const Pinecone: React.FC<{ x: number; y: number; r: number }> = ({
  x,
  y,
  r,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r})`}>
    <ellipse rx={22} ry={32} fill="#a8642e" stroke="#6a3a18" strokeWidth={4} />
    {[-14, 0, 14].map((dy) => (
      <path
        key={dy}
        d={`M -18 ${dy} Q 0 ${dy + 10} 18 ${dy}`}
        fill="none"
        stroke="#6a3a18"
        strokeWidth={3}
      />
    ))}
  </g>
);
/** A counted leaf: its number in a white badge on top of the leaf. */
const LeafNumber: React.FC<{ x: number; y: number; n: number; k: number }> = ({
  x,
  y,
  n,
  k,
}) => (
  <g
    transform={`translate(${x} ${y - 12}) scale(${0.4 + 0.6 * k * (1 + Math.sin(k * Math.PI) * 0.3)})`}
  >
    <circle r={34} fill="#ffffff" stroke="#ffb81a" strokeWidth={6} />
    <text
      y={17}
      textAnchor="middle"
      fontFamily={TITLE_FONT}
      fontWeight={800}
      fontSize={48}
      fill="#e8541f"
    >
      {n}
    </text>
  </g>
);
/** A burst of coloured dots (a celebration), world space. */
const Burst: React.FC<{ now: number; t0: number; x: number; y: number }> = ({
  now,
  t0,
  x,
  y,
}) => {
  const k = clamp01((now - t0) / 1.4);
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <circle
            key={i}
            cx={x + Math.cos(a) * 260 * k}
            cy={y + Math.sin(a) * 200 * k - 60 * k}
            r={12}
            fill={["#ffd21f", "#ff6fae", "#4fb3ff", "#7ed957"][i % 4]}
            opacity={1 - k}
          />
        );
      })}
    </g>
  );
};
/** Little dust clouds left behind when Dash zooms off. */
const DustPuffs: React.FC<{
  now: number;
  t0: number;
  x: number;
  y: number;
}> = ({ now, t0, x, y }) => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const k = clamp01((now - t0 - i * 0.12) / 1.6);
      if (k <= 0 || k >= 1) return null;
      return (
        <circle
          key={i}
          cx={x + i * 90 + k * 40}
          cy={y - k * 50}
          r={30 + k * 50}
          fill="#e8d0a8"
          opacity={0.75 * (1 - k)}
        />
      );
    })}
  </g>
);

// ---------------------------------------------------------------- part 5 (426 – 546): Muddy Puddle Bridge, Nap Number Two
const P4_END = PART_ENDS[3];
const BRAMBLE_S = 0.8;
const BUSH_XY: [number, number] = [SPOT.hazel, PATH_Y - 260]; // Bramble up in the hazel bush
const BANK_XY: [number, number] = [6990, PATH_Y + 20]; // Bramble beside Pebble at the mud's edge (left of her)
const PEB_MUD_X = 7400;
const DASH_B_X = 8560;
const HAY_SLEEP: [number, number] = [9150, 630]; // Dash's feet on the hay bale, lying head-right (rotate 84)
const T_TRAVEL5: [number, number] = [lineAt(61) + 0.3, lineAt(61) + 5.0];
const T_BEEP = lineAt(63) - 0.2;
const RUN5 = 0.55; // along the far edge of the path, behind Pebble
const LEAP5 = 0.9; // over the mud and the bridge
const T_GAME5: [number, number] = [
  wordAt(68, "balanced") - 0.2,
  lineEnd(69) + 0.3,
];
const T_TO_HAY: [number, number] = [
  wordAt(71, "rest") - 0.2,
  lineEnd(71) - 0.1,
];
const T_NAP2 = lineAt(72) - 0.1;
const T_BRAMBLE_DOWN: [number, number] = [lineAt(73) - 0.5, lineAt(73) + 1.4];
const T_STONES = wordAt(75, "stepping");
const BRIDGE_A: [number, number, number] = [1, 8150, 540]; // x 7190-9110: Bramble in his bush, the bridge, the mud
const BRAMBLE_CU: [number, number, number] = [1.6, 8900, 520]; // x 8300-9500: Bramble (+ Dash on the bank when he is there)
const WIDE_B: [number, number, number] = [1, 7790, 540]; // x 6830-8750: Pebble, the mud, the bridge, Dash lands (Bramble out)
const PEB_B: [number, number, number] = [1.6, 7350, 680]; // x 6750-7950: Pebble
const DASH_B: [number, number, number] = [1.45, 8700, 590]; // x 8038-9362: Dash + Bramble
const HAY_SHOT: [number, number, number] = [1.45, 9330, 620]; // x 8668-9992: Dash asleep on the hay, Bramble in the bush
const BANK: [number, number, number] = [1.25, 7550, 640]; // x 6782-8318: Bramble + Pebble at the mud, the stones
const STONES_SHOT: [number, number, number] = [1.4, 7850, 694]; // x 7164-8536: the five stones + Pebble (Bramble out)

// ---------------------------------------------------------------- part 6 (546 – 645): the colour stones, Dash wakes again
const STONE_T = [
  wordAt(78, "red"),
  wordAt(80, "yellow"),
  wordAt(82, "blue"),
  wordAt(84, "green"),
  wordAt(86, "purple"),
];
const COLOUR_SAY = [lineAt(79), lineAt(81), lineAt(83), lineAt(85), lineAt(87)];
const COLOUR_NAMES = ["RED!", "YELLOW!", "BLUE!", "GREEN!", "PURPLE!"];
const COLOUR_COLS = ["#ff4a4a", "#ffd21f", "#3a8cff", "#3fcf5a", "#a85cf0"];
const T_COLOUR_PILL: [number, number] = [lineAt(78) - 0.1, lineEnd(87)];
const T_BANK_UP = lineEnd(87) - 0.4; // last hop, off the purple stone onto the far bank
const PEB_BANK_R = 8350;
const T_BRAMBLE_BACK: [number, number] = [lineAt(90) - 0.05, lineAt(90) + 1.3]; // hops back into his bush at the start of the hay shot (out of Pebble's shot)
const T_PEB_ON: [number, number] = [lineAt(89) + 2.5, lineEnd(89) - 0.2]; // she walks on, out of the shot, before the hay shot
const T_ACORN: [number, number] = [
  Math.max(lineAt(90) + 2.2, wordAt(90, "ear") - 2.4),
  wordAt(90, "ear"),
];
const T_WAKE2 = wordAt(90, "ear");
const T_UP2 = lineAt(91) - 0.1;
const DASH_UP2_X = 9300;
const T_ZOOM2 = wordAt(93, "zooming");
const T_TRAVEL6: [number, number] = [lineAt(94) + 0.1, lineAt(94) + 4.2];
const HOP = 0.45;
const STONES_SHOT6: [number, number, number] = [1.4, 7850, 694];
const WIDE_B2: [number, number, number] = [1.1, 7700, 600]; // x 6827-8573: Bramble on the left bank, Pebble on the right bank
const PEB_R: [number, number, number] = [1.6, 8180, 680]; // x 7580-8780: Pebble on the far bank, Bramble's bush out
const HAY_SHOT6: [number, number, number] = [1.45, 9330, 600]; // as HAY_SHOT, a little more headroom for Bramble in his bush
const DASH_HAY: [number, number, number] = [1.45, 9250, 590]; // x 8588-9912: Dash up by the hay, Bramble in his bush
const HILL_FOOT: [number, number, number] = [1, 10300, 540]; // x 9340-11260: the foot of Big Berry Hill
const pebStoneAt = (now: number): { x: number; y: number; on: number } => {
  const stoneFeet = (i: number): [number, number] => [
    SPOT.stones[i][0],
    SPOT.stones[i][1] - 18,
  ];
  const hopTo = (
    a: [number, number],
    b: [number, number],
    k: number,
  ): [number, number] => [
    lerp(a[0], b[0], ease(k)),
    lerp(a[1], b[1], ease(k)) - Math.sin(clamp01(k) * Math.PI) * 60,
  ];
  let pos: [number, number] = [PEB_MUD_X, PEB_FEET];
  let on = -1;
  for (let i = 0; i < 5; i++) {
    if (now < STONE_T[i]) break;
    const prev: [number, number] =
      i === 0 ? [PEB_MUD_X, PEB_FEET] : stoneFeet(i - 1);
    pos =
      now < STONE_T[i] + HOP
        ? hopTo(prev, stoneFeet(i), (now - STONE_T[i]) / HOP)
        : stoneFeet(i);
    on = i;
  }
  if (now >= T_BANK_UP) {
    pos =
      now < T_BANK_UP + HOP
        ? hopTo(stoneFeet(4), [PEB_BANK_R, PEB_FEET], (now - T_BANK_UP) / HOP)
        : [PEB_BANK_R, PEB_FEET];
    on = -1;
  }
  if (now >= T_PEB_ON[0]) {
    const x = lerp(
      PEB_BANK_R,
      9050,
      clamp01((now - T_PEB_ON[0]) / (T_PEB_ON[1] - T_PEB_ON[0])),
    );
    if (now < T_PEB_ON[1]) return { x, y: PEB_FEET, on: -1 };
    // off-screen she walks on past the hay and up the path; at the end of the part she is on the lower slope
    const xx = lerp(
      10200,
      10650,
      clamp01((now - T_PEB_ON[1]) / (sectionCut(5) - T_PEB_ON[1])),
    );
    return { x: xx, y: pathY(xx) + 10, on: -1 };
  }
  return { x: pos[0], y: pos[1], on };
};

const BRIDGE_KEYS: CamKey[] = holdKeys(DASH_W2, [
  [T_TRAVEL5[0], T_TRAVEL5[1] - T_TRAVEL5[0], BRIDGE_A],
  cut(lineAt(62) - 0.1, BRAMBLE_CU),
  cut(lineAt(63) - 0.4, WIDE_B),
  cut(lineAt(64) - 0.1, PEB_B),
  cut(lineAt(65) - 0.1, DASH_B),
  cut(lineAt(66) - 0.1, BRAMBLE_CU),
  cut(lineAt(67) - 0.1, DASH_B),
  cut(T_NAP2, HAY_SHOT),
  cut(lineAt(73) + 0.6, BANK),
  cut(lineAt(75) - 0.1, STONES_SHOT),
  cut(lineAt(76) - 0.1, BANK),
  // part 6
  cut(lineAt(78) - 0.1, STONES_SHOT6),
  cut(lineAt(88) - 0.1, WIDE_B2),
  cut(lineAt(89) - 0.15, PEB_R),
  cut(lineAt(90) - 0.1, HAY_SHOT6),
  cut(T_UP2, DASH_HAY),
  [T_TRAVEL6[0], T_TRAVEL6[1] - T_TRAVEL6[0], HILL_FOOT],
]);

// she walks in during the travel and is fully in the wide shot (x >= 7000) before Dash zooms past
const pebBridgeX = (now: number) =>
  now < T_BEEP - 0.5
    ? lerp(6700, 7250, clamp01((now - P4_END) / (T_BEEP - 0.5 - P4_END)))
    : lerp(
        7250,
        PEB_MUD_X,
        clamp01((now - T_BEEP + 0.5) / (lineAt(73) - T_BEEP + 0.5)),
      );
const dashBridge = (
  now: number,
): { x: number; y: number; on: boolean; behind: boolean } => {
  if (now < T_BEEP) return { x: 6200, y: DASH_FEET, on: false, behind: true };
  const t = now - T_BEEP;
  if (t < RUN5)
    return {
      x: lerp(6500, 7650, t / RUN5),
      y: DASH_FEET - 40,
      on: true,
      behind: true,
    };
  if (t < RUN5 + LEAP5) {
    const k = (t - RUN5) / LEAP5;
    return {
      x: lerp(7650, DASH_B_X, ease(k)),
      y: lerp(DASH_FEET - 40, DASH_FEET, k) - Math.sin(k * Math.PI) * 210,
      on: true,
      behind: false,
    };
  }
  if (now < T_TO_HAY[0])
    return { x: DASH_B_X, y: DASH_FEET, on: true, behind: false };
  if (now < T_NAP2)
    return {
      x: lerp(DASH_B_X, 8900, ramp(now, T_TO_HAY[0], T_TO_HAY[1])),
      y: DASH_FEET,
      on: true,
      behind: false,
    };
  return { x: HAY_SLEEP[0], y: HAY_SLEEP[1], on: true, behind: false };
};
const brambleAt = (now: number): [number, number] => {
  if (now >= T_BRAMBLE_BACK[0]) {
    if (now >= T_BRAMBLE_BACK[1]) return BUSH_XY;
    const k =
      (now - T_BRAMBLE_BACK[0]) / (T_BRAMBLE_BACK[1] - T_BRAMBLE_BACK[0]);
    const mid: [number, number] = [8100, PATH_Y - 130];
    return k < 0.5
      ? arc(BANK_XY, mid, k * 2, 220)
      : arc(mid, BUSH_XY, (k - 0.5) * 2, 200);
  }
  if (now < T_BRAMBLE_DOWN[0]) return BUSH_XY;
  if (now > T_BRAMBLE_DOWN[1]) return BANK_XY;
  // two big squirrel hops: onto the top of the bridge, then down beside Pebble
  const k = (now - T_BRAMBLE_DOWN[0]) / (T_BRAMBLE_DOWN[1] - T_BRAMBLE_DOWN[0]);
  const mid: [number, number] = [8100, PATH_Y - 130];
  if (k < 0.5) return arc(BUSH_XY, mid, k * 2, 160);
  return arc(mid, BANK_XY, (k - 0.5) * 2, 200);
};

const Acorn: React.FC<{ x: number; y: number; s?: number; r?: number }> = ({
  x,
  y,
  s = 1,
  r = 0,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse
      cx={0}
      cy={6}
      rx={17}
      ry={21}
      fill="#c9864a"
      stroke="#7a4a20"
      strokeWidth={3}
    />
    <path
      d="M -20 -2 Q 0 -22 20 -2 Q 0 4 -20 -2 Z"
      fill="#7a5a2a"
      stroke="#4a3010"
      strokeWidth={3}
    />
    <line
      x1={0}
      y1={-14}
      x2={3}
      y2={-24}
      stroke="#4a3010"
      strokeWidth={4}
      strokeLinecap="round"
    />
  </g>
);
/** Mud splotches along the bridge deck (the quadratic deck curve of the set's Bridge). */
const DeckMud: React.FC = () => {
  const [x0, x1] = SPOT.bridge;
  const y0 = PATH_Y - 20;
  return (
    <g>
      {[0.14, 0.33, 0.52, 0.7, 0.86].map((u, i) => (
        <ellipse
          key={i}
          cx={x0 + (x1 - x0) * u}
          cy={y0 - 360 * u * (1 - u) + 4}
          rx={48 + (i % 2) * 14}
          ry={13}
          fill="#8a5a30"
          stroke="#6a4020"
          strokeWidth={3}
        />
      ))}
    </g>
  );
};

const BridgeScene: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, BRIDGE_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const d = dashBridge(now);
  const asleep = now >= T_NAP2 && now < T_UP2;
  const up2 = now >= T_UP2;
  const zoom2 = now >= T_ZOOM2;
  const game = inWin(now, T_GAME5[0], T_GAME5[1]);
  const [bx, by] = brambleAt(now);
  const bramFlying =
    inWin(now, T_BRAMBLE_DOWN[0], T_BRAMBLE_DOWN[1]) ||
    inWin(now, T_BRAMBLE_BACK[0], T_BRAMBLE_BACK[1]);
  const ps =
    now >= STONE_T[0] - 0.01
      ? pebStoneAt(now)
      : { x: pebBridgeX(now), y: PEB_FEET, on: -1 };
  const px = ps.x;
  const pebWalking =
    (now < lineAt(73) && px < PEB_MUD_X - 1) ||
    inWin(now, T_PEB_ON[0], T_PEB_ON[1]) ||
    now > T_PEB_ON[1];
  const juggle = now < T_BRAMBLE_DOWN[0] || now > T_BRAMBLE_BACK[1] + 0.3;
  const dashLook: [number, number] = up2
    ? [0.5, 0]
    : sp === "BRAMBLE"
      ? [0.8, -0.5]
      : sp === "PEBBLE"
        ? [-0.9, 0]
        : game
          ? [0, -0.6]
          : [0.3, 0];
  const nose: [number, number] = [d.x, d.y - 255];
  const hop = game
    ? Math.abs(Math.sin(now * 7)) * 30
    : sp === "DASH"
      ? Math.abs(Math.sin(now * 6)) * 12
      : 0;
  const dashEl =
    d.on &&
    now < T_NAP2 &&
    at(
      d.x,
      d.y - hop,
      <Dash
        s={DASH_S}
        t={now}
        talk={talkOf(now, "DASH")}
        look={dashLook}
        armL={
          game ? 70 : now < T_BEEP + RUN5 + LEAP5 ? 50 : sp === "DASH" ? 30 : 0
        }
        armR={
          game
            ? 70
            : now < T_BEEP + RUN5 + LEAP5
              ? -6
              : sp === "DASH"
                ? 50 + Math.sin(now * 6) * 12
                : 0
        }
        stride={
          now < T_BEEP + RUN5 + LEAP5 || inWin(now, T_TO_HAY[0], T_NAP2)
            ? Math.sin(now * 14)
            : game
              ? Math.sin(now * 3.5) > 0
                ? 1
                : -1
              : 0
        }
      />,
      now < T_BEEP + RUN5 ? " rotate(10)" : "",
    );
  return (
    <Shot cam={cam}>
      <World
        t={now}
        only={
          now < T_TRAVEL5[1]
            ? ["woods", "bridge"]
            : now > T_TRAVEL6[0] - 0.5
              ? ["bridge", "hill"]
              : "bridge"
        }
        stoneGlow={ps.on}
      />
      <DeckMud />
      {/* the five stones twinkle when the narrator spots them */}
      {now > T_STONES &&
        now < lineEnd(77) + 0.5 &&
        SPOT.stones.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y - 12}
            r={80 + Math.sin(now * 5 + i) * 6}
            fill="none"
            stroke="#fff6b0"
            strokeWidth={7}
            opacity={
              0.8 * ramp(now, T_STONES + i * 0.18, T_STONES + i * 0.18 + 0.3)
            }
          />
        ))}
      {d.behind && dashEl}
      {now > P4_END &&
        !(now > T_PEB_ON[1] && now < T_TRAVEL6[0]) &&
        at(
          px,
          ps.y - (pebWalking ? Math.abs(Math.sin(now * 8)) * 8 : 0),
          <Pebble
            s={PEB_S}
            t={now}
            talk={talkOf(now, "PEBBLE")}
            look={
              sp === "DASH"
                ? [1, -0.2]
                : sp === "BRAMBLE"
                  ? bx < px
                    ? [-0.8, -0.2]
                    : [1, -0.5]
                  : now > T_STONES
                    ? [0.6, 0.8]
                    : [0.4, 0]
            }
          />,
          pebWalking ? ` rotate(${Math.sin(now * 8) * 5})` : "",
        )}
      {/* Bramble: juggling in the hazel bush, then two hops down to Pebble */}
      {at(
        bx,
        by,
        <Bramble
          s={BRAMBLE_S}
          berry={false}
          talk={talkOf(now, "BRAMBLE")}
          look={
            sp === "DASH"
              ? [-0.8, 0.3]
              : bx < 8000
                ? [0.8, 0.2]
                : juggle
                  ? [0, -0.6]
                  : [-0.6, 0.3]
          }
        />,
        bramFlying ? ` rotate(${Math.sin(now * 12) * 10})` : "",
      )}
      {juggle &&
        [0, 1, 2].map((i) => {
          const a = now * 4 + (i * Math.PI * 2) / 3;
          return (
            <Acorn
              key={i}
              x={bx + 10 + Math.cos(a) * 62}
              y={by - 190 + Math.sin(a) * 50}
              r={now * 300 + i * 90}
              s={0.9}
            />
          );
        })}
      {!d.behind && dashEl}
      {/* the acorn on Dash's nose during the game */}
      {game && (
        <Acorn
          x={nose[0] + Math.sin(now * 7) * 8}
          y={nose[1] - hop - 24}
          r={Math.sin(now * 7) * 20}
        />
      )}
      {/* awake again: up by the hay, then off up the hill */}
      {up2 &&
        !(zoom2 && now > T_ZOOM2 + 0.9) &&
        at(
          zoom2
            ? lerp(DASH_UP2_X, 10300, clamp01((now - T_ZOOM2) / 0.9) ** 1.5)
            : DASH_UP2_X,
          DASH_FEET - (sp === "DASH" ? Math.abs(Math.sin(now * 6)) * 14 : 0),
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            shock={inWin(now, T_UP2, lineEnd(91)) ? 1 : 0}
            look={sp === "BRAMBLE" ? [-0.9, -0.3] : [0.5, 0]}
            armL={zoom2 ? 50 : sp === "DASH" ? 60 : 20}
            armR={zoom2 ? -6 : sp === "DASH" ? 70 : 20}
            stride={zoom2 ? Math.sin(now * 16) : 0}
          />,
          zoom2 ? " rotate(10)" : "",
        )}
      {zoom2 && (
        <DustPuffs
          now={now}
          t0={T_ZOOM2}
          x={DASH_UP2_X + 100}
          y={DASH_FEET - 20}
        />
      )}
      {/* the juggled acorn bounces off a branch and lands on Dash's ear */}
      {inWin(now, T_ACORN[0], T_ACORN[1] + 0.8) &&
        (() => {
          const k = clamp01((now - T_ACORN[0]) / (T_ACORN[1] - T_ACORN[0]));
          const [x, y] =
            k < 0.55
              ? arc(
                  [BUSH_XY[0] + 60, BUSH_XY[1] - 220],
                  [9330, 330],
                  k / 0.55,
                  140,
                )
              : arc([9330, 330], [9480, 560], (k - 0.55) / 0.45, 40);
          const after = Math.max(0, now - T_ACORN[1]);
          return (
            <Acorn
              x={x + after * 120}
              y={
                y -
                Math.sin(Math.min(1, after / 0.4) * Math.PI) * 50 +
                Math.max(0, after - 0.4) * 300
              }
              r={now * 400}
            />
          );
        })()}
      {/* Nap Number Two on the hay bale */}
      {asleep && (
        <>
          {at(
            HAY_SLEEP[0],
            HAY_SLEEP[1] + Math.sin(now * 1.6) * 2,
            <Dash
              s={0.95}
              t={now}
              sleep={now < T_WAKE2}
              shock={now >= T_WAKE2 ? 1 : 0}
              droop={now < T_WAKE2 ? 1 : 0}
            />,
            " rotate(84)",
          )}
          {now < T_WAKE2 && <Zzz x={9500} y={500} now={now} s={0.9} />}
        </>
      )}
    </Shot>
  );
};

// ---------------------------------------------------------------- part 7 (645 – 741): Big Berry Hill, Nap Number Three, Ollie
const P6_END = PART_ENDS[5];
const PEB_HALF_X = 11010; // halfway up, beside Ollie's fence post (10750)
const T_POGO: [number, number] = [lineAt(95) - 0.2, lineAt(95) + 3.4];
const POGO_TO = 11080;
const T_LEAPS: [number, number] = [lineAt(97) + 0.3, lineAt(97) + 4.0];
const DASH_TOP_X = 11450;
const T_BERRIES = [wordAt(99, "one"), wordAt(99, "two"), wordAt(99, "five")];
const T_THINK: [number, number] = [lineAt(101) - 0.1, lineEnd(102) - 0.4];
const T_TO_ROCK: [number, number] = [lineEnd(102) - 0.4, lineAt(103) - 0.15];
const T_NAP3 = lineAt(103) - 0.1;
const DASH_ROCK2: [number, number] = [HILL.rock + 150, HILL.topY - 175]; // the hook's pose
const T_OLLIE_IN: [number, number] = [lineAt(106) - 1.6, lineAt(106) + 0.6];
const OLLIE_POST: [number, number] = [HILL.post, pathY(HILL.post) - 240 + 2];
const OLLIE_S2 = 0.55;
const T_DONE = [
  wordAt(106, "meadow"),
  wordAt(106, "woods"),
  wordAt(106, "bridge"),
];
const HILLTOP: [number, number, number] = [1, 11850, 450]; // x 10890-12810 (Pebble, still low on the slope, stays out): the top, bushes, rock
const DASH_TOP: [number, number, number] = [1.45, 11800, 470]; // x 11138-12462 (Pebble out; the thought cloud clear of the race map): Dash at the bushes + the rock
const ROCK_CU: [number, number, number] = [1.3, 11880, 480]; // x 11142-12618 (Pebble, below on the slope, stays out): asleep on the rock
const PEB_HALF: [number, number, number] = [1.5, 10860, 560]; // x 10220-11500: Pebble + Ollie's post
const PEB_TIRED: [number, number, number] = [1.8, 11010, 520];
const VALLEY: [number, number, number] = [1, 10300, 540]; // x 9340-11260: looking back down the valley (bridge + hay), Ollie + Pebble small on the right // x 10427-11493: Pebble alone

// ---------------------------------------------------------------- part 8 (741 – 834): the clap chant, cheering, Dash runs
const CHANTS = [110, 112, 114];
const CHANT_X = [11180, 11330, 11420]; // Pebble climbs a stretch with each chant; the last stop is "right beside Dash's mossy rock"
const PROMPTS: [number, number][] = [
  [lineAt(109) + 2.6, lineEnd(110) + 0.2],
  [lineAt(111), lineEnd(112) + 0.2],
  [lineAt(113), lineEnd(114) + 0.2],
];
const CLAPS = CHANTS.flatMap((id) =>
  [0, 2, 4, 6, 8, 10, 12].map(
    (w) => LINES[id].words[Math.min(w, LINES[id].words.length - 1)].s,
  ),
);
const OLLIE_GROUND: [number, number] = [11110, 0];
const T_OLLIE_UP: [number, number] = [lineAt(113) + 0.2, lineAt(113) + 2.2]; // flies up beside Pebble for the last chant
const T_OLLIE_GO: [number, number] = [lineEnd(115) + 0.1, lineEnd(115) + 1.6]; // flies off ahead to the finish line
const T_FIN = lineAt(116) - 0.1;
const ROSIE_FIN: [number, number] = [13540, 560];
const BRAMBLE_FIN: [number, number] = [13900, PATH_Y + 30];
const T_EARS = wordAt(119, "popped");
const T_UP3 = lineAt(120) - 0.1;
const DASH_UP3_X = 11700;
const T_RUN3: [number, number] = [lineAt(121) - 0.1, lineEnd(121) + 0.5];
const DASH_RUN3_TO = 12650;
const PEB_P8: [number, number] = [12600, 13050]; // where Pebble is (off-camera) when the friends cheer, and at the end of the part
const CLIMB: [number, number, number] = [1.25, 11300, 450]; // x 10532-12068: Ollie's post, Pebble's climb, Dash asleep on the rock
const TOP_TWO: [number, number, number] = [1.35, 11470, 480]; // x 10759-12181: Ollie + Pebble beside the rock, Dash asleep on it (whole)
const FINISH_W: [number, number, number] = [1, 14000, 540]; // x 13040-14960: the finish line, Rosie + Bramble cheering
const FIN_FRIENDS: [number, number, number] = [1.5, 13700, 600]; // x 13060-14340
const ROCK_CU2: [number, number, number] = [1.4, 11800, 470]; // x 11114-12486
const DASH_TOP2: [number, number, number] = [1.45, 11750, 470]; // x 11088-12412
const DOWNHILL: [number, number, number] = [1, 12400, 470]; // x 11440-13360 (Rosie at the finish stays out): Dash runs down, Pebble ahead
const pebP8X = (now: number) => {
  let x = PEB_HALF_X;
  for (let i = 0; i < 3; i++) {
    const id = CHANTS[i];
    if (now >= lineAt(id))
      x = lerp(
        i ? CHANT_X[i - 1] : PEB_HALF_X,
        CHANT_X[i],
        clamp01((now - lineAt(id)) / (lineEnd(id) - lineAt(id))),
      );
  }
  if (now >= T_FIN)
    x = lerp(
      CHANT_X[2],
      PEB_P8[0],
      clamp01((now - T_FIN) / (lineEnd(118) - T_FIN)),
    );
  if (now >= lineEnd(118))
    x = lerp(
      PEB_P8[0],
      PEB_P8[1],
      clamp01((now - lineEnd(118)) / (PART_ENDS[7] - lineEnd(118))),
    );
  return x;
};

const HILL_KEYS: CamKey[] = holdKeys(HILL_FOOT, [
  cut(lineAt(96) - 0.15, PEB_TIRED),
  cut(lineAt(97) - 0.1, HILLTOP),
  cut(lineAt(98) - 0.1, DASH_TOP),
  cut(T_NAP3, ROCK_CU),
  cut(lineAt(104) - 0.1, PEB_HALF),
  cut(lineAt(105) - 0.15, PEB_TIRED),
  cut(T_OLLIE_IN[0], PEB_HALF),
  cut(wordAt(106, "look") - 0.05, VALLEY),
  cut(lineAt(107) - 0.15, PEB_HALF),
  // part 8
  cut(lineAt(109) - 0.1, CLIMB),
  cut(lineAt(115) - 0.1, TOP_TWO),
  cut(T_FIN, FINISH_W),
  cut(lineAt(117) - 0.1, FIN_FRIENDS),
  cut(lineAt(119) - 0.1, ROCK_CU2),
  cut(T_UP3, DASH_TOP2),
  cut(T_RUN3[0] + 0.6, DOWNHILL),
]);

const pebHillX = (now: number) =>
  now >= lineAt(109)
    ? pebP8X(now)
    : lerp(10650, PEB_HALF_X, clamp01((now - P6_END) / (lineAt(104) - P6_END)));
const dashHillX = (now: number) => {
  if (now < T_POGO[0]) return 9200;
  if (now < T_POGO[1])
    return lerp(9200, POGO_TO, (now - T_POGO[0]) / (T_POGO[1] - T_POGO[0]));
  if (now < T_LEAPS[0]) return POGO_TO;
  if (now < T_LEAPS[1])
    return lerp(
      POGO_TO,
      DASH_TOP_X,
      (now - T_LEAPS[0]) / (T_LEAPS[1] - T_LEAPS[0]),
    );
  if (now < T_TO_ROCK[0]) return DASH_TOP_X;
  return lerp(DASH_TOP_X, 11800, ramp(now, T_TO_ROCK[0], T_TO_ROCK[1]));
};
const ollieHill = (now: number): [number, number] | null => {
  if (now < T_OLLIE_IN[0] || now > T_OLLIE_GO[1]) return null;
  const ground: [number, number] = [
    OLLIE_GROUND[0],
    pathY(OLLIE_GROUND[0]) + 12,
  ];
  if (now > T_OLLIE_GO[0])
    return arc(
      ground,
      [12300, -300],
      (now - T_OLLIE_GO[0]) / (T_OLLIE_GO[1] - T_OLLIE_GO[0]),
      0,
    );
  if (now > T_OLLIE_UP[0])
    return arc(
      OLLIE_POST,
      ground,
      clamp01((now - T_OLLIE_UP[0]) / (T_OLLIE_UP[1] - T_OLLIE_UP[0])),
      120,
    );
  return arc(
    [11450, -120],
    OLLIE_POST,
    clamp01((now - T_OLLIE_IN[0]) / (T_OLLIE_IN[1] - T_OLLIE_IN[0])),
    -80,
  );
};

/** A thought cloud (world space) with Dash's idea in it: the mossy rock and a nap. */
const ThinkNap: React.FC<{ now: number; x: number; y: number; k: number }> = ({
  now,
  x,
  y,
  k,
}) => (
  <g opacity={k}>
    {[0, 1, 2].map((i) => (
      <circle
        key={i}
        cx={x - 150 + i * 40}
        cy={y + 170 - i * 50}
        r={10 + i * 6}
        fill="#ffffff"
        stroke="#9fc8ff"
        strokeWidth={4}
      />
    ))}
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`}>
      <ellipse
        rx={150}
        ry={100}
        fill="#ffffff"
        stroke="#9fc8ff"
        strokeWidth={6}
      />
      <path
        d="M -80 40 Q -86 -20 -20 -28 Q 60 -34 84 20 L 86 40 Z"
        fill="#9aa8a0"
        stroke="#6a7870"
        strokeWidth={4}
      />
      <path
        d="M -72 6 Q -66 -24 -20 -26 Q 50 -30 76 6 Q 40 -8 10 0 Q -30 -12 -72 6 Z"
        fill="#7cc84a"
      />
      <text
        x={40}
        y={-36 - Math.sin(now * 3) * 6}
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={46}
        fill="#5a8cff"
      >
        Zz
      </text>
    </g>
  </g>
);

const HillScene: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, HILL_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const px = pebHillX(now);
  const chanting = CHANTS.some((id) => inWin(now, lineAt(id), lineEnd(id)));
  const tired = now >= lineAt(104) && now < lineAt(109);
  const pebMoving = (!tired && now < lineAt(109)) || chanting || now > T_FIN;
  const dx = dashHillX(now);
  const pogo = inWin(now, T_POGO[0], T_POGO[1]);
  const leaping = inWin(now, T_LEAPS[0], T_LEAPS[1]);
  const asleep = now >= T_NAP3 && now < T_UP3;
  const up3 = now >= T_UP3;
  const run3 = now >= T_RUN3[0];
  const d3x = run3
    ? lerp(
        DASH_UP3_X,
        DASH_RUN3_TO,
        clamp01((now - T_RUN3[0]) / (T_RUN3[1] - T_RUN3[0])),
      )
    : DASH_UP3_X;
  const bounce = pogo
    ? Math.abs(
        Math.sin(((now - T_POGO[0]) / (T_POGO[1] - T_POGO[0])) * Math.PI * 4),
      ) * 260
    : leaping
      ? Math.abs(
          Math.sin(
            ((now - T_LEAPS[0]) / (T_LEAPS[1] - T_LEAPS[0])) * Math.PI * 10,
          ),
        ) * 120
      : sp === "DASH"
        ? Math.abs(Math.sin(now * 6)) * 12
        : 0;
  const berryK = T_BERRIES.filter((t) => now >= t + 0.3).length / 3;
  const eating = T_BERRIES.some((t) => inWin(now, t - 0.3, t + 0.5));
  const ol = ollieHill(now);
  const dashLook: [number, number] = inWin(
    now,
    wordAt(100, "look"),
    lineEnd(100),
  )
    ? [1, 0.2]
    : sp === "PEBBLE"
      ? [-0.9, 0.3]
      : inWin(now, lineAt(98), lineEnd(98))
        ? [0.8, 0]
        : [0.5, 0];
  return (
    <Shot cam={cam}>
      <World
        t={now}
        only={now > T_FIN - 0.5 ? ["hill", "finish"] : ["bridge", "hill"]}
      />
      {/* Dash: pogo up the lower slope (behind Pebble), ten leaps to the top, berries, then Nap Number Three on the rock */}
      {now < T_NAP3 &&
        dx > 9300 &&
        at(
          dx,
          pathY(dx) + 30 - bounce,
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            look={dashLook}
            berry={berryK}
            armL={pogo || leaping ? 55 : eating ? 20 : sp === "DASH" ? 30 : 0}
            armR={
              pogo || leaping
                ? -6
                : eating
                  ? 110
                  : sp === "DASH"
                    ? 50 + Math.sin(now * 6) * 12
                    : 0
            }
            stride={
              pogo || leaping || inWin(now, T_TO_ROCK[0], T_TO_ROCK[1])
                ? Math.sin(now * 14)
                : 0
            }
          />,
        )}
      {T_BERRIES.map(
        (t, i) =>
          inWin(now, t - 0.3, t + 0.15) &&
          (() => {
            const k = clamp01((now - t + 0.3) / 0.45);
            const [bx, by] = arc(
              [HILL.bushes[0] + 30, HILL.topY - 220],
              [DASH_TOP_X, pathY(DASH_TOP_X) + 30 - 250],
              k,
              70,
            );
            return (
              <circle
                key={i}
                cx={bx}
                cy={by}
                r={15}
                fill={i % 2 ? "#7a3ab0" : "#d8344a"}
                stroke="#5a2a4a"
                strokeWidth={3}
              />
            );
          })(),
      )}
      {inWin(now, T_THINK[0], T_THINK[1]) && (
        <ThinkNap
          now={now}
          x={11930}
          y={245}
          k={
            ramp(now, T_THINK[0], T_THINK[0] + 0.4) *
            (1 - ramp(now, T_THINK[1] - 0.3, T_THINK[1]))
          }
        />
      )}
      {asleep && (
        <>
          {at(
            DASH_ROCK2[0],
            DASH_ROCK2[1] + Math.sin(now * 1.6) * 3,
            <Dash
              s={0.95}
              t={now}
              sleep={now < T_EARS}
              shock={now >= T_EARS ? 1 : 0}
              berry={1}
              droop={now < T_EARS ? 1 : 1 - ramp(now, T_EARS, T_EARS + 0.25)}
            />,
            " rotate(-84)",
          )}
          {now < T_EARS && (
            <Zzz x={DASH_ROCK2[0] - 330} y={DASH_ROCK2[1] - 90} now={now} />
          )}
        </>
      )}
      {/* awake: up off the rock, then he runs down the hill as fast as he can */}
      {up3 &&
        at(
          d3x,
          pathY(d3x) + 30 - (run3 ? Math.abs(Math.sin(now * 7)) * 120 : 0),
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            berry={1}
            shock={now < lineEnd(120) ? 1 : 0}
            look={[0.9, 0.1]}
            armL={run3 ? 50 : 70}
            armR={run3 ? -6 : 80}
            stride={run3 ? Math.sin(now * 16) : 0}
          />,
          run3 ? " rotate(10)" : "",
        )}
      {run3 && (
        <DustPuffs
          now={now}
          t0={T_RUN3[0]}
          x={DASH_UP3_X + 100}
          y={pathY(DASH_UP3_X) + 10}
        />
      )}
      {/* the friends at the finish line, cheering */}
      {now > T_FIN - 0.5 && (
        <>
          {at(
            ROSIE_FIN[0],
            ROSIE_FIN[1] + Math.sin(now * 7) * 16,
            <Rosie
              s={0.7}
              t={now}
              talk={talkOf(now, "ROSIE")}
              look={[-0.9, -0.2]}
            />,
          )}
          {at(
            BRAMBLE_FIN[0],
            BRAMBLE_FIN[1] - Math.abs(Math.sin(now * 6)) * 30,
            <Bramble
              s={0.9}
              berry={false}
              talk={talkOf(now, "BRAMBLE")}
              look={[-0.9, -0.2]}
            />,
          )}
        </>
      )}
      {ol &&
        at(
          ol[0],
          ol[1],
          <Ollie
            s={OLLIE_S2}
            t={now}
            talk={talkOf(now, "OLLIE")}
            flap={now < T_OLLIE_IN[1] ? 1 : 0}
            wingUp={sp === "OLLIE" ? 6 + Math.sin(now * 3) * 6 : 0}
          />,
        )}
      {at(
        px,
        pathY(px) + 10 - (pebMoving ? Math.abs(Math.sin(now * 8)) * 8 : 0),
        <Pebble
          s={PEB_S}
          t={now}
          talk={talkOf(now, "PEBBLE")}
          look={
            now > lineAt(109)
              ? sp === "OLLIE"
                ? [-0.8, -0.3]
                : [0.8, -0.3]
              : sp === "OLLIE"
                ? [-0.9, -0.6]
                : pogo
                  ? [1, -0.3]
                  : sp === "DASH"
                    ? [1, -0.4]
                    : tired
                      ? [0.2, 0.7]
                      : [0.6, -0.1]
          }
        />,
        pebMoving
          ? ` rotate(${Math.sin(now * 8) * 5})`
          : tired
            ? " rotate(-4)"
            : "",
      )}
      {/* chant: Pebble's hands keep the beat with little clap sparks over her head */}
      {chanting &&
        CLAPS.filter((t) => inWin(now, t, t + 0.35)).map((t) => (
          <circle
            key={t}
            cx={px}
            cy={pathY(px) - 420}
            r={20 + (now - t) * 120}
            fill="none"
            stroke="#ffd21f"
            strokeWidth={6}
            opacity={1 - (now - t) / 0.35}
          />
        ))}
      {/* tired: a little sweat drop */}
      {inWin(now, lineAt(104), lineAt(106)) && (
        <path
          d={`M ${px + 92} ${pathY(px) - 300} q 12 22 0 30 q -12 -8 0 -30 Z`}
          fill="#8fd8ff"
          stroke="#3a8cff"
          strokeWidth={3}
        />
      )}
    </Shot>
  );
};

// ---------------------------------------------------------------- part 9 (834 – 936): the finish line, sharing the cup, the moral
const P8_END = PART_ENDS[7];
const T_FRIENDS_MOVE: [number, number] = [P8_END, P8_END + 2.4]; // Rosie + Bramble hop over to the far side of the ribbon
const ROSIE_F9: [number, number] = [15400, 600]; // above Ollie's head, below the race map / nap counter
const BRAMBLE_F9: [number, number] = [15200, PATH_Y + 30];
const OLLIE_F9: [number, number] = [15440, PATH_Y + 40];
const T_STRETCH = wordAt(123, "stretched");
const T_CROSS = wordAt(123, "stepped");
const PEB_LINE_X = 14260;
const PEB_PODIUM_X = 14640;
const T_PEB_TO_PODIUM: [number, number] = [lineAt(124) + 0.6, lineEnd(126)];
const T_DASH_IN: [number, number] = [lineAt(127) + 0.2, lineAt(127) + 2.0];
const DASH_TUMBLE: [number, number] = [14300, PATH_Y + 10];
const T_DROOP: [number, number] = [lineAt(129), wordAt(129, "then")];
const T_SMILE = wordAt(129, "smile");
const T_DASH_UP9 = lineAt(130) - 0.3;
const DASH_STAND9 = 14300;
const T_CUP = wordAt(131, "look");
const T_SHARE = lineAt(132) - 0.2;
const DASH_SHARE = 14300;
const CUP_X = 14470; // between Dash (14300) and Pebble (14640), at hand height — never over a face
const T_MORAL = [
  wordAt(134, "patience"),
  wordAt(134, "focus"),
  wordAt(134, "finishing"),
];
const RACE_W: [number, number, number] = [1, 13300, 520]; // x 12340-14260: Dash racing down, Pebble ahead, the ribbon
const RIBBON_CU: [number, number, number] = [1.5, 14150, 650]; // x 13510-14790: Pebble steps over the line
const WINNER: [number, number, number] = [1, 14680, 540]; // x 13720-15640: everyone at the finish
const FRIENDS9: [number, number, number] = [1.6, 15360, 590]; // x 14760-15960, y 252-927 (Pebble, walking to the podium, stays out): Rosie, Bramble, Ollie (+ Pebble walking in)
const SKID: [number, number, number] = [1.2, 14100, 600]; // x 13300-14900: Dash skids in and tumbles
const DASH_SAD: [number, number, number] = [1.7, 14320, 700]; // x 13755-14885
const TWO9: [number, number, number] = [1.5, 14400, 600]; // x 13760-15040: Dash + Pebble + the cup (Bramble, Rosie out)
const OLLIE9: [number, number, number] = [1.6, 15340, 620]; // x 14740-15940: Ollie, Bramble, Rosie (Pebble out): Ollie, Bramble, Rosie

const FINISH_KEYS: CamKey[] = holdKeys(DOWNHILL, [
  cut(P8_END + 0.05, RACE_W),
  cut(lineAt(123) + 2.0, RIBBON_CU),
  cut(lineAt(124) - 0.1, WINNER),
  cut(lineAt(125) - 0.1, FRIENDS9),
  cut(lineAt(127) - 0.1, SKID),
  cut(lineAt(128) - 0.1, DASH_SAD),
  cut(lineAt(129) - 0.1, TWO9),
  cut(lineAt(133) - 0.1, WINNER),
  cut(lineAt(134) - 0.1, OLLIE9),
]);

const peb9X = (now: number) => {
  if (now < T_STRETCH)
    return lerp(
      PEB_P8[1],
      14000,
      clamp01((now - P8_END) / (T_STRETCH - P8_END)),
    );
  if (now < T_PEB_TO_PODIUM[0])
    return lerp(14000, PEB_LINE_X, ramp(now, T_STRETCH, T_CROSS + 0.6));
  return lerp(
    PEB_LINE_X,
    PEB_PODIUM_X,
    ramp(now, T_PEB_TO_PODIUM[0], T_PEB_TO_PODIUM[1]),
  );
};
const dash9X = (now: number) => {
  if (now < T_DASH_IN[0])
    return lerp(
      DASH_RUN3_TO,
      13350,
      clamp01((now - P8_END) / (lineEnd(123) - P8_END)),
    );
  if (now < T_DASH_IN[1])
    return lerp(
      13350,
      DASH_TUMBLE[0],
      1 - (1 - (now - T_DASH_IN[0]) / (T_DASH_IN[1] - T_DASH_IN[0])) ** 2,
    );
  if (now < T_DASH_UP9) return DASH_TUMBLE[0];
  if (now < T_SHARE)
    return lerp(
      DASH_TUMBLE[0],
      DASH_STAND9,
      ramp(now, T_DASH_UP9, T_DASH_UP9 + 0.6),
    );
  return lerp(DASH_STAND9, DASH_SHARE, ramp(now, T_SHARE, T_SHARE + 1.2));
};

/** Confetti falling over the finish (screen space). */
const Confetti: React.FC<{ now: number; t0: number; t1: number }> = ({
  now,
  t0,
  t1,
}) => {
  if (now < t0 || now > t1) return null;
  const op = ramp(now, t0, t0 + 0.3) * (1 - ramp(now, t1 - 0.6, t1));
  const cols = [
    "#ff4a4a",
    "#ffd21f",
    "#3a8cff",
    "#3fcf5a",
    "#a85cf0",
    "#ff8fb0",
  ];
  return (
    <g opacity={op}>
      {Array.from({ length: 46 }, (_, i) => {
        const x = (i * 211) % 1920;
        const y = (((now - t0) * (180 + (i % 5) * 40) + i * 97) % 1150) - 60;
        return (
          <rect
            key={i}
            x={x + Math.sin(now * 3 + i) * 30}
            y={y}
            width={18}
            height={10}
            rx={3}
            fill={cols[i % cols.length]}
            transform={`rotate(${now * 200 + i * 40} ${x} ${y})`}
          />
        );
      })}
    </g>
  );
};

const FinishScene: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, FINISH_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const px = peb9X(now);
  const pebWalking =
    now < T_CROSS + 0.6 || inWin(now, T_PEB_TO_PODIUM[0], T_PEB_TO_PODIUM[1]);
  const dx = dash9X(now);
  const running = now < T_DASH_IN[1];
  const tumbled = now >= T_DASH_IN[1] && now < T_DASH_UP9;
  const kF = clamp01(
    (now - T_FRIENDS_MOVE[0]) / (T_FRIENDS_MOVE[1] - T_FRIENDS_MOVE[0]),
  );
  const ro = arc(ROSIE_FIN, ROSIE_F9, kF, 120);
  const br = arc(BRAMBLE_FIN, BRAMBLE_F9, kF, 220);
  const won = now >= T_CROSS;
  const cheering =
    inWin(now, T_CROSS, lineEnd(126) + 0.5) || now >= lineAt(133);
  const holdCup = now >= T_CUP;
  const cupLift = ramp(now, T_SHARE + 0.6, T_SHARE + 1.6);
  const cupX = CUP_X;
  const cupY = PEB_FEET - 110 - cupLift * 120;
  const droop = inWin(now, T_DROOP[0], T_SMILE)
    ? ramp(now, T_DROOP[0], T_DROOP[0] + 0.8)
    : now < T_DROOP[0] && now >= T_DASH_IN[1]
      ? 0.6
      : now >= T_SMILE
        ? 1 - ramp(now, T_SMILE, T_SMILE + 0.8)
        : 0;
  const ribbon = now < T_CROSS ? 0 : ramp(now, T_CROSS, T_CROSS + 0.5);
  return (
    <Shot cam={cam}>
      <World
        t={now}
        only={now < lineAt(123) + 2.0 ? ["hill", "finish"] : "finish"}
        ribbonBroken={ribbon}
        cup={!holdCup}
      />
      {won && now < T_CROSS + 1.6 && (
        <Burst now={now} t0={T_CROSS} x={SPOT.ribbon} y={PATH_Y - 250} />
      )}
      {/* Ollie waits at the finish (he flew ahead), Rosie + Bramble hop over to the far side of the ribbon */}
      {at(
        OLLIE_F9[0],
        OLLIE_F9[1],
        <Ollie
          s={0.65}
          t={now}
          talk={talkOf(now, "OLLIE")}
          wingUp={
            sp === "OLLIE"
              ? 40 + Math.sin(now * 3) * 12
              : cheering
                ? 50 * Math.abs(Math.sin(now * 5))
                : 0
          }
        />,
      )}
      {at(
        br[0],
        br[1] - (cheering ? Math.abs(Math.sin(now * 6)) * 30 : 0),
        <Bramble
          s={0.9}
          berry={false}
          talk={talkOf(now, "BRAMBLE")}
          look={[-0.9, -0.1]}
        />,
      )}
      {/* Dash: racing down (bounding), skids over the line and tumbles into the clover, sad, then up and smiling */}
      {running &&
        at(
          dx,
          pathY(dx) + 30 - Math.abs(Math.sin(now * 7)) * 120,
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            berry={1}
            look={[1, 0]}
            armL={50}
            armR={-6}
            stride={Math.sin(now * 16)}
          />,
          " rotate(10)",
        )}
      {tumbled &&
        at(
          DASH_TUMBLE[0],
          DASH_TUMBLE[1],
          <Dash
            s={1.1}
            t={now}
            talk={talkOf(now, "DASH")}
            berry={1}
            sleep={inWin(now, T_DASH_IN[1], T_DASH_IN[1] + 1.2)}
            droop={Math.max(0.6, droop)}
            look={[0.4, -0.4]}
          />,
          " rotate(-78) translate(-60 -40)",
        )}
      {now >= T_DASH_UP9 &&
        at(
          dx,
          PATH_Y + 30 - (sp === "DASH" ? Math.abs(Math.sin(now * 6)) * 12 : 0),
          <Dash
            s={DASH_S}
            t={now}
            talk={talkOf(now, "DASH")}
            berry={1}
            droop={droop}
            look={[0.9, 0]}
            armL={cupLift > 0 ? 40 : sp === "DASH" ? 30 : 10}
            armR={
              cupLift > 0
                ? 100
                : sp === "DASH"
                  ? 60 + Math.sin(now * 6) * 12
                  : 10
            }
          />,
        )}
      {now >= T_CROSS && now < T_CROSS + 1.2 && (
        <DustPuffs now={now} t0={T_CROSS - 0.2} x={14100} y={PATH_Y} />
      )}
      {now >= T_DASH_IN[1] - 0.2 && now < T_DASH_IN[1] + 1.4 && (
        <DustPuffs
          now={now}
          t0={T_DASH_IN[1] - 0.2}
          x={DASH_TUMBLE[0] - 120}
          y={PATH_Y + 10}
        />
      )}
      {at(
        px,
        PEB_FEET -
          (pebWalking
            ? Math.abs(Math.sin(now * 8)) * 8
            : cheering && now < lineAt(133)
              ? Math.abs(Math.sin(now * 7)) * 18
              : 0),
        <Pebble
          s={PEB_S}
          t={now}
          talk={talkOf(now, "PEBBLE")}
          look={
            sp === "DASH" || inWin(now, lineAt(127), lineAt(130))
              ? [-0.9, 0.1]
              : sp === "OLLIE"
                ? [1, -0.2]
                : [0.4, 0]
          }
        />,
        pebWalking ? ` rotate(${Math.sin(now * 8) * 5})` : "",
      )}
      {holdCup && <Cup x={cupX} y={cupY} s={0.6} berries />}
      {at(
        ro[0],
        ro[1] + Math.sin(now * (cheering ? 7 : 3)) * (cheering ? 16 : 8),
        <Rosie
          s={0.7}
          t={now}
          talk={talkOf(now, "ROSIE")}
          look={[-0.9, 0.2]}
        />,
      )}
    </Shot>
  );
};

// ---------------------------------------------------------------- part 10 (936 – end): sunset at the finish line, goodnight
const P9_END = PART_ENDS[8];
const T_DUSK: [number, number] = [
  lineAt(135) + 0.5,
  wordAt(135, "grass") + 0.5,
]; // the sky turns to twilight on the same set
const T_SIT: [number, number] = [lineAt(135) + 1.0, lineAt(135) + 3.0]; // everyone gathers round the cup
const T_BREATHE: [number, number] = [wordAt(136, "breathe"), lineAt(137) - 0.2];
const GN = {
  rosie: wordAt(138, "rosie"),
  bramble: wordAt(138, "bramble"),
  ollie: wordAt(138, "ollie"),
  dash: wordAt(140, "dash"),
  pebble: wordAt(142, "pebble"),
};
const T_SUB = lineAt(144);
// the friends gather close round the podium for the night
const N_POS = {
  dash: 14380,
  pebble: 14600,
  bramble: 15190,
  ollie: 15480,
  rosie: [15480, 560] as [number, number],
}; // Rosie hovers above Ollie
const GN_WIDE: [number, number, number] = [1.1, 14850, 560]; // x 13977-15723: everyone, the cup, the moon
const FRIENDS_N: [number, number, number] = [1.55, 15380, 560]; // x 14761-16000: Rosie, Bramble, Ollie (whole; Pebble out)
const TWO_N: [number, number, number] = [1.7, 14420, 610]; // x 13855-14985: Dash + Pebble (Bramble out)
const NIGHT_KEYS: CamKey[] = holdKeys(OLLIE9, [
  cut(P9_END + 0.05, GN_WIDE),
  cut(GN.rosie - 0.1, FRIENDS_N),
  cut(lineAt(139) - 0.1, GN_WIDE),
  cut(GN.dash - 0.4, TWO_N),
  cut(T_SUB - 0.1, GN_WIDE),
]);

const NightScene: React.FC<{ now: number }> = ({ now }) => {
  const cam = camAt(now, NIGHT_KEYS, PLACE.W);
  const sp = speakerAt(now);
  const dusk = ramp(now, T_DUSK[0], T_DUSK[1]);
  const g = ramp(now, T_SIT[0], T_SIT[1]);
  const dx = lerp(DASH_SHARE, N_POS.dash, g);
  const px = lerp(PEB_PODIUM_X, N_POS.pebble, g);
  const bx = lerp(BRAMBLE_F9[0], N_POS.bramble, g);
  const ox = lerp(OLLIE_F9[0], N_POS.ollie, g);
  const ro: [number, number] = [
    lerp(ROSIE_F9[0], N_POS.rosie[0], g),
    lerp(ROSIE_F9[1], N_POS.rosie[1], g),
  ];
  const breath = inWin(now, T_BREATHE[0], T_BREATHE[1])
    ? 0.5 - 0.5 * Math.cos(((now - T_BREATHE[0]) / 4.2) * Math.PI * 2)
    : 0;
  const asleep = (t: number) => now >= t + 1.0;
  const zz = (x: number, y: number, t: number, sc = 0.7) =>
    asleep(t) && <Zzz x={x} y={y} now={now} s={sc} />;
  return (
    <Shot cam={cam}>
      <World t={now} only="finish" cup />
      {dusk > 0 && (
        <g opacity={dusk}>
          <World t={now} only="finish" cup twilight />
          <Stars n={30} seed={11} t={now} />
        </g>
      )}
      {/* a warm glow round the friends, so they stay bright in the twilight */}
      {dusk > 0 && (
        <ellipse
          cx={14850}
          cy={PATH_Y - 120}
          rx={900}
          ry={420}
          fill="#fff3c8"
          opacity={0.22 * dusk}
        />
      )}
      {at(
        ox,
        PATH_Y + 40,
        <Ollie
          s={0.65}
          t={now}
          talk={talkOf(now, "OLLIE")}
          sleepy={asleep(GN.ollie)}
          breathe={1}
        />,
      )}
      {at(
        bx,
        PATH_Y + 30,
        <Bramble
          s={0.9}
          berry={false}
          talk={talkOf(now, "BRAMBLE")}
          look={[-0.6, 0.3]}
        />,
      )}
      {at(
        dx,
        PATH_Y + 30 - breath * 6,
        <Dash
          s={DASH_S}
          t={now}
          talk={talkOf(now, "DASH")}
          berry={1 - dusk}
          sleep={asleep(GN.dash + 4.6)}
          droop={asleep(GN.dash + 4.6) ? 0.5 : 0}
          look={[0.6, 0]}
          armL={breath * 30}
          armR={breath * 30}
        />,
        ` scale(${1 + breath * 0.03})`,
      )}
      {at(
        px,
        PEB_FEET - breath * 6,
        <Pebble
          s={PEB_S}
          t={now}
          talk={talkOf(now, "PEBBLE")}
          look={sp === "DASH" ? [-0.9, 0] : [0.2, -0.2]}
        />,
        ` scale(${1 + breath * 0.03})`,
      )}
      {at(
        ro[0],
        ro[1] + Math.sin(now * 2) * 6,
        <Rosie
          s={0.7}
          t={now}
          talk={talkOf(now, "ROSIE")}
          look={[-0.5, 0.3]}
        />,
      )}
      {zz(N_POS.rosie[0] + 130, N_POS.rosie[1] - 120, GN.rosie, 0.55)}
      {zz(N_POS.bramble + 60, PATH_Y - 320, GN.bramble)}
      {zz(N_POS.ollie + 80, PATH_Y - 230, GN.ollie)}
      {zz(N_POS.dash - 40, PATH_Y - 470, GN.dash + 4.6)}
      {zz(N_POS.pebble + 60, PATH_Y - 360, lineEnd(143))}
    </Shot>
  );
};

/** The breathing circle: grows on "breathe in", shrinks on "blow out" (screen space). */
const BreathCircle: React.FC<{ now: number }> = ({ now }) => {
  if (!inWin(now, T_BREATHE[0], T_BREATHE[1] + 0.4)) return null;
  const b = 0.5 - 0.5 * Math.cos(((now - T_BREATHE[0]) / 4.2) * Math.PI * 2);
  const op =
    ramp(now, T_BREATHE[0], T_BREATHE[0] + 0.4) *
    (1 - ramp(now, T_BREATHE[1], T_BREATHE[1] + 0.4));
  return (
    <g transform="translate(960 210)" opacity={op}>
      <circle r={70 + b * 90} fill="#bfe3ff" opacity={0.55} />
      <circle r={50 + b * 70} fill="#ffffff" opacity={0.7} />
      <text
        y={14}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={40}
        fill="#3a6ab8"
      >
        {b > 0.5 ? "in..." : "out..."}
      </text>
    </g>
  );
};

/** The subscribe card at the end (bottom centre, clear of everyone). */
const SubscribeCard: React.FC<{ now: number }> = ({ now }) => {
  if (now < T_SUB) return null;
  const k = ramp(now, T_SUB, T_SUB + 0.6);
  return (
    <g transform={`translate(960 975) scale(${0.7 + 0.3 * k})`} opacity={k}>
      <rect
        x={-470}
        y={-62}
        width={940}
        height={124}
        rx={62}
        fill="#ffffff"
        stroke="#ff4a4a"
        strokeWidth={7}
      />
      <rect x={-440} y={-40} width={170} height={80} rx={22} fill="#ff2a2a" />
      <path d="M -372 -18 L -332 0 L -372 18 Z" fill="#ffffff" />
      <text
        x={70}
        y={18}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={50}
        fill="#3a2a5a"
      >
        Subscribe to Cucu Adventures!
      </text>
    </g>
  );
};

/** Three big stars, one filling in with each chant (screen space, under the nap counter). */
const ClapStars: React.FC<{ now: number }> = ({ now }) => (
  <g transform="translate(1700 340)">
    {[0, 1, 2].map((i) => {
      const done = now >= lineEnd(CHANTS[i]);
      const pop = done
        ? 1 +
          0.3 * Math.sin(clamp01((now - lineEnd(CHANTS[i])) / 0.5) * Math.PI)
        : 1;
      return (
        <path
          key={i}
          transform={`translate(${(i - 1) * 78} 0) scale(${pop})`}
          d="M 0 -30 L 9 -9 L 31 -9 L 13 5 L 20 27 L 0 14 L -20 27 L -13 5 L -31 -9 L -9 -9 Z"
          fill={done ? "#ffd21f" : "#ffffff"}
          stroke="#e8a21a"
          strokeWidth={4}
          strokeLinejoin="round"
        />
      );
    })}
  </g>
);

/** The nap counter under the race map (from Nap Number One). */
export const napsAt = (now: number) =>
  now >= T_NAP3 ? 3 : now >= T_NAP2 ? 2 : now >= T_NAP1 ? 1 : 0;
const NapCounter: React.FC<{ now: number }> = ({ now }) => {
  const n = napsAt(now);
  if (n < 1 || now > P9_END + 1) return null;
  const k =
    ramp(now, T_NAP1, T_NAP1 + 0.4) * (1 - ramp(now, P9_END + 0.2, P9_END + 1));
  const tLast = n >= 3 ? T_NAP3 : n >= 2 ? T_NAP2 : T_NAP1;
  const pop = 1 + 0.25 * Math.sin(clamp01((now - tLast) / 0.5) * Math.PI);
  const wobble =
    n >= 3
      ? Math.sin(now * 9) * 6 * (1 - ramp(now, T_NAP3 + 2, T_NAP3 + 3))
      : 0;
  return (
    <g
      transform={`translate(1700 252) scale(${(0.6 + 0.4 * k) * pop}) rotate(${wobble})`}
      opacity={k}
    >
      <rect
        x={-125}
        y={-36}
        width={250}
        height={72}
        rx={36}
        fill="#ffffff"
        opacity={0.95}
        stroke="#5a8cff"
        strokeWidth={5}
      />
      <text
        x={-70}
        y={16}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={44}
        fill="#5a8cff"
      >
        Zz
      </text>
      <text
        x={35}
        y={16}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={42}
        fill="#3a4a8a"
      >
        {`Nap ${n}`}
      </text>
    </g>
  );
};

// ---------------------------------------------------------------- props + overlays
const CarrotCloud: React.FC<{ x: number; y: number; k: number }> = ({
  x,
  y,
  k,
}) => (
  <g
    transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k}) rotate(-20)`}
    opacity={k}
  >
    <path
      d="M -170 -30 Q -60 -70 130 -20 Q 150 0 130 20 Q -60 70 -170 30 Q -190 0 -170 -30 Z"
      fill="#ffb067"
      stroke="#ffffff"
      strokeWidth={10}
    />
    {[-110, -40, 30].map((cx) => (
      <path
        key={cx}
        d={`M ${cx} -28 q 8 28 0 56`}
        fill="none"
        stroke="#f08a3a"
        strokeWidth={6}
        strokeLinecap="round"
      />
    ))}
    <path
      d="M -170 0 q -40 -50 -90 -40 q 30 30 90 40 q -40 10 -80 50 q 50 0 80 -50"
      fill="#7fe07a"
      stroke="#ffffff"
      strokeWidth={8}
    />
  </g>
);

const Butterfly: React.FC<{ now: number; t0: number }> = ({ now, t0 }) => {
  const k = now - t0;
  const x = 980 - k * 120 + Math.sin(k * 2.2) * 90;
  const y = 360 + Math.sin(k * 3.1) * 70;
  const flap = Math.abs(Math.sin(now * 18));
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse
        cx={-22 * (0.3 + 0.7 * flap)}
        cy={-10}
        rx={26 * (0.3 + 0.7 * flap)}
        ry={30}
        fill="#ff6fae"
        stroke="#c93a7a"
        strokeWidth={3}
      />
      <ellipse
        cx={22 * (0.3 + 0.7 * flap)}
        cy={-10}
        rx={26 * (0.3 + 0.7 * flap)}
        ry={30}
        fill="#ff6fae"
        stroke="#c93a7a"
        strokeWidth={3}
      />
      <ellipse
        cx={-14 * (0.3 + 0.7 * flap)}
        cy={18}
        rx={16 * (0.3 + 0.7 * flap)}
        ry={18}
        fill="#ffd21f"
        stroke="#c9961a"
        strokeWidth={3}
      />
      <ellipse
        cx={14 * (0.3 + 0.7 * flap)}
        cy={18}
        rx={16 * (0.3 + 0.7 * flap)}
        ry={18}
        fill="#ffd21f"
        stroke="#c9961a"
        strokeWidth={3}
      />
      <rect x={-4} y={-30} width={8} height={56} rx={4} fill="#5a2a4a" />
    </g>
  );
};

/** "Remember Pebble?" — a full-colour memory bubble: Milo with the 100th golden berry (Story 8). */
const Memory: React.FC<{ now: number }> = ({ now }) => {
  const k =
    ramp(now, T_MEMORY[0], T_MEMORY[0] + 0.4) *
    (1 - ramp(now, T_MEMORY[1] - 0.4, T_MEMORY[1]));
  const cx = 960;
  const cy = 610;
  return (
    <g opacity={k}>
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          cx={PEB_X + 110 + i * 45}
          cy={PEB_FEET - 330 + i * 30 - i * i * 18}
          r={10 + i * 6}
          fill="#ffffff"
          stroke="#9fc8ff"
          strokeWidth={4}
        />
      ))}
      <g transform={`translate(${cx} ${cy}) scale(${0.6 + 0.4 * k})`}>
        <circle r={125} fill="#fff8dc" stroke="#9fc8ff" strokeWidth={8} />
        {at(-38, 70, <Milo s={0.32} t={now} armR={60} />)}
        {at(52, -10, <Berry r={34} glow={1} />)}
        <text
          x={52}
          y={70}
          textAnchor="middle"
          fontFamily={TITLE_FONT}
          fontWeight={800}
          fontSize={44}
          fill="#e8961a"
          stroke="#ffffff"
          strokeWidth={6}
          paintOrder="stroke"
        >
          100
        </text>
      </g>
    </g>
  );
};

/** The three things that distract Dash: something shiny, something yummy, something cosy. */
const Icon: React.FC<{
  i: number;
  x: number;
  y: number;
  k: number;
  op: number;
}> = ({ i, x, y, k, op }) => (
  <g
    transform={`translate(${x} ${y}) scale(${0.3 + 0.7 * k * (1 + Math.sin(k * Math.PI) * 0.25)})`}
    opacity={op}
  >
    <circle
      r={78}
      fill="#ffffff"
      stroke={["#ffc21f", "#ff8a3a", "#9a7cf0"][i]}
      strokeWidth={8}
    />
    {i === 0 && (
      <path
        d="M 0 -50 L 14 -14 L 50 0 L 14 14 L 0 50 L -14 14 L -50 0 L -14 -14 Z"
        fill="#ffd21f"
        stroke="#e8a21a"
        strokeWidth={5}
      />
    )}
    {i === 1 && (
      <g>
        <path
          d="M -38 -20 Q -40 40 0 46 Q 40 40 38 -20 Z"
          fill="#ffbe2e"
          stroke="#c9861a"
          strokeWidth={5}
        />
        <rect
          x={-44}
          y={-34}
          width={88}
          height={18}
          rx={8}
          fill="#c9864a"
          stroke="#8a5a2a"
          strokeWidth={4}
        />
        <path
          d="M -20 -16 q 4 20 -4 34"
          stroke="#fff3b0"
          strokeWidth={6}
          fill="none"
          strokeLinecap="round"
        />
      </g>
    )}
    {i === 2 && (
      <g>
        <path
          d="M -52 -24 Q 0 -44 52 -24 Q 62 0 52 24 Q 0 44 -52 24 Q -62 0 -52 -24 Z"
          fill="#c8b8ff"
          stroke="#8a6ae0"
          strokeWidth={5}
        />
        <path
          d="M -30 -6 q 30 14 60 0"
          fill="none"
          stroke="#8a6ae0"
          strokeWidth={4}
        />
      </g>
    )}
  </g>
);

const Pill: React.FC<{
  x: number;
  y: number;
  text: string;
  size?: number;
  op?: number;
  col?: string;
  sc?: number;
}> = ({ x, y, text, size = 64, op = 1, col = "#ff6a2a", sc = 1 }) => {
  const w = text.length * size * 0.56 + size * 1.2;
  return (
    <g transform={`translate(${x} ${y}) scale(${sc})`} opacity={op}>
      <rect
        x={-w / 2}
        y={-size * 0.9}
        width={w}
        height={size * 1.5}
        rx={size * 0.6}
        fill="#ffffff"
        stroke={col}
        strokeWidth={6}
      />
      <text
        x={0}
        y={size * 0.25}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={size}
        fill={col}
      >
        {text}
      </text>
    </g>
  );
};

const BigWord: React.FC<{
  now: number;
  a: number;
  b: number;
  x: number;
  y: number;
  text: string;
  col?: string;
  size?: number;
}> = ({ now, a, b, x, y, text, col = "#ffd21f", size = 150 }) => {
  if (now < a || now > b) return null;
  const k = clamp01((now - a) / 0.35);
  const sc = 0.3 + 0.7 * (1 + Math.sin(k * Math.PI) * 0.25) * k;
  const op = 1 - ramp(now, b - 0.3, b);
  return (
    <g transform={`translate(${x} ${y}) scale(${sc}) rotate(-6)`} opacity={op}>
      <text
        x={0}
        y={0}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={size}
        fill={col}
        stroke="#8a3a10"
        strokeWidth={size / 15}
        paintOrder="stroke"
        strokeLinejoin="round"
      >
        {text}
      </text>
    </g>
  );
};

const TitleCard: React.FC<{ now: number }> = ({ now }) => {
  const a = lineAt(3) + 0.3;
  const b = WIPE_AT + 0.2;
  if (now < a || now > b) return null;
  const op = ramp(now, a, a + 0.5) * (1 - ramp(now, b - 0.4, b));
  const sc = 0.85 + 0.15 * ramp(now, a, a + 0.6);
  return (
    <g transform={`translate(1300 170) scale(${sc})`} opacity={op}>
      <rect
        x={-470}
        y={-120}
        width={940}
        height={240}
        rx={50}
        fill="#ffffff"
        opacity={0.96}
        stroke="#ff9a1f"
        strokeWidth={7}
      />
      <text
        x={0}
        y={-22}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={64}
        fill="#2f9a4a"
      >
        The Tortoise and the Hare
      </text>
      <g transform="translate(-385 92)">
        <Cup x={0} y={0} s={0.42} />
      </g>
      <text
        x={45}
        y={70}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={46}
        fill="#e8541f"
      >
        3 Naps and the Golden Berry Cup
      </text>
    </g>
  );
};

/** The race map (screen, top right; the watermark is top left): 5 checkpoints, a turtle and a bunny token. */
const MAP_NODES: [number, number][] = [
  [-140, 30],
  [-70, -20],
  [0, 30],
  [70, -24],
  [140, 22],
];
// checkpoints 0..4 for each token (both at the start line in Part 1; later parts move them along)
const NODES_X = [
  SPOT.startLine,
  PLACE.woods,
  PLACE.bridge,
  PLACE.hill,
  SPOT.ribbon,
];
const progOf = (x: number) => {
  for (let i = 0; i < 4; i++)
    if (x < NODES_X[i + 1])
      return i + clamp01((x - NODES_X[i]) / (NODES_X[i + 1] - NODES_X[i]));
  return 4;
};
const early = (now: number): { peb: number; dash: number } => ({
  peb: clamp01((pebX(now) - PEB_X) / (PLACE.woods - PEB_X)),
  dash:
    now < T_GO
      ? 0
      : clamp01((dashRun(now).x - DASH_X) / (PLACE.woods - DASH_X)),
});
export const mapProgress = (now: number): { peb: number; dash: number } => {
  if (now < P2_END) return early(now);
  if (now >= P8_END)
    return {
      peb: now >= T_CROSS ? 4 : progOf(peb9X(now)),
      dash: now >= T_DASH_IN[1] ? 4 : progOf(Math.min(14150, dash9X(now))),
    };
  if (now >= T_UP3)
    return {
      peb: progOf(pebHillX(now)),
      dash: progOf(
        now >= T_RUN3[0]
          ? lerp(
              DASH_UP3_X,
              DASH_RUN3_TO,
              clamp01((now - T_RUN3[0]) / (T_RUN3[1] - T_RUN3[0])),
            )
          : DASH_UP3_X,
      ),
    };
  if (now >= P6_END)
    return {
      peb: progOf(pebHillX(now)),
      dash: progOf(Math.max(9950, dashHillX(now))),
    };
  if (now >= P4_END) {
    const d = dashBridge(now);
    const pebx = now >= STONE_T[0] ? pebStoneAt(now).x : pebBridgeX(now);
    const dx =
      now >= T_ZOOM2
        ? Math.min(
            9950,
            lerp(DASH_UP2_X, 10300, clamp01((now - T_ZOOM2) / 0.9)),
          )
        : now >= T_UP2
          ? DASH_UP2_X
          : d.x;
    return { peb: progOf(pebx), dash: progOf(Math.max(6600, dx)) };
  }
  const e = early(P2_END);
  return {
    peb:
      now < T_PEB_IN[0]
        ? lerp(e.peb, progOf(3280), ramp(now, P2_END, T_PEB_IN[0]))
        : progOf(pebWoodsX(now)),
    dash:
      now < T_SKID[0]
        ? 1
        : progOf(
            now >= T_ZOOM
              ? dashZoomX(now)
              : now >= T_UP
                ? DASH_UP_X
                : now >= T_NAP1
                  ? LOG_SLEEP[0] - 160
                  : dashWoodsX(now),
          ),
  };
};
const nodeAt = (p: number): [number, number] => {
  const i = Math.min(3, Math.floor(p));
  const f = p - i;
  return [
    lerp(MAP_NODES[i][0], MAP_NODES[i + 1][0], f),
    lerp(MAP_NODES[i][1], MAP_NODES[i + 1][1], f),
  ];
};
const RaceMap: React.FC<{ now: number }> = ({ now }) => {
  if (now < T_MAP || now > P9_END + 1) return null;
  const k =
    ramp(now, T_MAP, T_MAP + 0.5) * (1 - ramp(now, P9_END + 0.2, P9_END + 1));
  const { peb, dash } = mapProgress(now);
  const swellOf = (w: [number, number]) =>
    ramp(now, w[0], w[0] + 0.5) * (1 - ramp(now, w[1] - 0.3, w[1] + 0.3));
  const swDone = swellOf([wordAt(106, "look") + 0.2, lineEnd(106) + 0.2]);
  const sw = Math.max(swellOf(T_SWELL), swDone); // swells while Ollie names the route / the places crossed
  const swX = swDone > 0 ? 520 : 1500; // (on the left for Ollie's "look back": Ollie + Pebble are on the right)
  const swY = swDone > 0 ? 260 : 250;
  const [px, py] = nodeAt(peb);
  const [dx, dy] = nodeAt(dash);
  const icon = (i: number) =>
    [
      <g key={0}>
        <rect x={-3} y={-34} width={6} height={36} fill="#8a5a2a" />
        {[0, 1, 2].map((c) =>
          [0, 1].map((r) => (
            <rect
              key={`${c}${r}`}
              x={3 + c * 9}
              y={-34 + r * 9}
              width={9}
              height={9}
              fill={(c + r) % 2 ? "#ffffff" : "#222222"}
            />
          )),
        )}
      </g>,
      <g key={1}>
        <rect x={-5} y={-18} width={10} height={18} fill="#9a5a2e" />
        <circle cx={0} cy={-30} r={18} fill="#4aa246" />
      </g>,
      <path
        key={2}
        d="M -22 0 Q 0 -30 22 0"
        fill="none"
        stroke="#b8763e"
        strokeWidth={8}
        strokeLinecap="round"
      />,
      <g key={3}>
        <path
          d="M -24 0 Q 0 -40 24 0 Z"
          fill="#7cc84a"
          stroke="#4f9a3a"
          strokeWidth={3}
        />
        <circle cx={6} cy={-18} r={6} fill="#a2408e" />
      </g>,
      <g key={4} transform="translate(0 6)">
        <Cup x={0} y={0} s={0.26} />
      </g>,
    ][i];
  return (
    <g
      transform={`translate(${lerp(1700, swX, sw)} ${lerp(120, swY, sw)}) scale(${(0.6 + 0.4 * k) * (1 + 0.8 * sw)})`}
      opacity={k}
    >
      <rect
        x={-190}
        y={-80}
        width={380}
        height={160}
        rx={36}
        fill="#ffffff"
        opacity={0.95}
        stroke="#5cb85a"
        strokeWidth={5}
      />
      <path
        d={`M ${MAP_NODES.map(([x, y]) => `${x} ${y + 20}`).join(" L ")}`}
        fill="none"
        stroke="#e8c285"
        strokeWidth={14}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {MAP_NODES.map(([x, y], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y + 12}) scale(${1 + 0.35 * Math.sin(clamp01((now - T_RULES[i]) / 0.6) * Math.PI) + (i < 3 ? 0.35 * Math.sin(clamp01((now - T_DONE[i]) / 0.6) * Math.PI) : 0)})`}
        >
          {(inWin(now, T_RULES[i], T_RULES[i] + 1.3) ||
            (i < 3 && inWin(now, T_DONE[i], lineEnd(106) + 0.3))) && (
            <circle cx={0} cy={-14} r={30} fill="#fff3b0" opacity={0.9} />
          )}
          {icon(i)}
        </g>
      ))}
      {/* tokens: the bunny (cream face, two ears, red band) and the turtle (mint face, pink hat) */}
      <g transform={`translate(${dx - 14} ${dy + 34})`}>
        <ellipse
          cx={-7}
          cy={-26}
          rx={6}
          ry={14}
          fill="#f0c286"
          stroke="#a8743e"
          strokeWidth={2}
        />
        <ellipse
          cx={7}
          cy={-26}
          rx={6}
          ry={14}
          fill="#f0c286"
          stroke="#a8743e"
          strokeWidth={2}
        />
        <circle r={16} fill="#f0c286" stroke="#a8743e" strokeWidth={3} />
        <rect x={-15} y={-12} width={30} height={7} fill="#f2443e" />
      </g>
      <g transform={`translate(${px + 16} ${py + 38})`}>
        <circle r={16} fill="#8fe0b8" stroke="#4f9a7a" strokeWidth={3} />
        <path
          d="M -15 -6 Q -14 -26 0 -26 Q 14 -26 15 -6 Z"
          fill="#ff9fb2"
          stroke="#e0707f"
          strokeWidth={2}
        />
        <circle cx={0} cy={-28} r={5} fill="#fde6c8" />
      </g>
    </g>
  );
};

/** Pebble's walking song, each word lighting up as it is sung. */
const SongCard: React.FC<{
  now: number;
  id: number;
  win: [number, number];
}> = ({ now, id, win }) => {
  if (!inWin(now, win[0], win[1])) return null;
  const op =
    ramp(now, win[0], win[0] + 0.4) * (1 - ramp(now, win[1] - 0.4, win[1]));
  const words = LINES[id].words;
  const rows = [words.slice(0, 7), words.slice(7, 14)];
  return (
    <g transform="translate(900 150)" opacity={op}>
      <rect
        x={-560}
        y={-100}
        width={1120}
        height={210}
        rx={48}
        fill="#ffffff"
        opacity={0.95}
        stroke="#ff8fb0"
        strokeWidth={6}
      />
      {rows.map((ws, r) => {
        const total = ws.reduce((s, w) => s + w.w.length + 1, 0);
        let cx = -total * 13.5;
        return (
          <g key={r}>
            {ws.map((w, i) => {
              const lit = now >= w.s - 0.05;
              const pop = lit ? 1 + 0.15 * (1 - ramp(now, w.s, w.s + 0.3)) : 1;
              const x = cx + w.w.length * 13.5;
              cx += (w.w.length + 1) * 27;
              return (
                <text
                  key={i}
                  x={x}
                  y={-22 + r * 82}
                  textAnchor="middle"
                  fontFamily={TITLE_FONT}
                  fontWeight={800}
                  fontSize={50 * pop}
                  fill={lit ? (r ? "#2f9a6a" : "#e8547f") : "#c8c0c8"}
                >
                  {w.w}
                </text>
              );
            })}
          </g>
        );
      })}
    </g>
  );
};

/** Puffy white clouds roll in from both sides and away again: the storybook opening after the hook. */
const CloudWipe: React.FC<{ now: number; a: number }> = ({ now, a }) => {
  const k =
    now < a + 0.6 ? ramp(now, a, a + 0.6) : 1 - ramp(now, a + 0.75, a + 1.4);
  if (k <= 0) return null;
  return (
    <g>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 90 + i * 190;
        return (
          <g key={i}>
            <ellipse
              cx={lerp(-700, 520 + (i % 2) * 80, k)}
              cy={y}
              rx={640}
              ry={170}
              fill="#ffffff"
            />
            <ellipse
              cx={lerp(2620, 1400 - (i % 2) * 80, k)}
              cy={y + 60}
              rx={640}
              ry={170}
              fill="#fffaf0"
            />
          </g>
        );
      })}
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill="#ffffff"
        opacity={clamp01((k - 0.85) / 0.15)}
      />
    </g>
  );
};

/** The rewind swirl from the flash-forward back to the morning. */
const Swirl: React.FC<{ now: number; at0: number }> = ({ now, at0 }) => {
  const k =
    now < at0 ? ramp(now, at0 - 0.45, at0) : 1 - ramp(now, at0, at0 + 0.45);
  if (k <= 0) return null;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#fff7e0" opacity={k} />
      <g
        transform={`translate(960 540) rotate(${(now - at0) * 400})`}
        opacity={k}
      >
        {Array.from({ length: 10 }, (_, i) => (
          <path
            key={i}
            transform={`rotate(${i * 36})`}
            d="M 0 0 Q 180 -60 420 40"
            fill="none"
            stroke={i % 2 ? "#ffc21f" : "#7fdcff"}
            strokeWidth={26}
            strokeLinecap="round"
          />
        ))}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- sound: [voice s, sfx/norm name, volume, seconds (default 3)]
const SFX: ([number, string, number] | [number, string, number, number])[] = [
  [0.2, "snore-synth", 0.24, 6.6],
  [1.0, "pop-small", 0.3],
  [HOOK_SWIRL - 0.45, "whoosh-synth", 0.35],
  [HOOK_SWIRL + 0.3, "tweet", 0.3],
  [lineAt(1) + 0.3, "boing-synth", 0.25],
  [lineAt(3) + 0.3, "sparkle-twinkle", 0.18],
  [WIPE_AT, "whoosh-soft", 0.3],
  [WIPE_AT + 1.0, "tweet", 0.25],
  [T_MAP, "pop-small-synth", 0.3],
  [T_MEMORY[0], "sparkle-twinkle1", 0.18],
  [T_ARRIVE[0], "boing", 0.28],
  [T_ARRIVE[0] + 1.1, "boing-synth1", 0.26],
  [T_ARRIVE[0] + 2.3, "boing-synth2", 0.28],
  [T_ARRIVE[1] - 0.1, "pop-synth", 0.3],
  [wordAt(8, "zoom"), "whoosh-soft-synth", 0.25],
  ...T_ICONS.map((t, i): [number, string, number] => [
    t,
    ["pop-small-v", "pop-small-v1", "pop-small-v2"][i],
    0.3,
  ]),
  [T_BUTTERFLY - 0.4, "sparkle-twinkle2", 0.16],
  [T_CARROT, "pop-small-synth1", 0.3],
  [T_SONG[0] + 0.3, "sparkle-synth", 0.16],
  [T_HOP_PILL[0], "pop-v", 0.3],
  ...BOINGS.map((t, i): [number, string, number] => [
    t,
    ["boing", "boing-synth", "boing-synth1", "boing-synth2"][i % 4],
    0.22,
  ]),
  [lineAt(16) + 3.0, "ding-synth", 0.1],
  // part 2
  [T_MARCH_PILL[0], "pop-v1", 0.3],
  ...STEPS.map((t, i): [number, string, number] => [
    t,
    ["pop-small-v3", "pop-small-v4", "pop-small-synth2"][i % 3],
    0.3,
  ]),
  [T_FLY[0], "whoosh-soft-synth1", 0.3],
  [T_FLY[1] - 0.2, "pop-small", 0.28],
  [T_SWELL[0], "sparkle-twinkle", 0.18],
  ...T_RULES.map((t, i): [number, string, number] => [
    t,
    ["pop-v2", "pop-v3", "pop-small-v", "pop-small-v1", "pop-small-v2"][i],
    0.28,
  ]),
  [T_GO, "dingdong-synth", 0.1],
  [T_GO + 0.1, "whoosh-synth1", 0.35],
  ...[0, 1, 2, 3, 4].map((i): [number, string, number] => [
    T_GO + (i * RUN) / 5,
    ["boing-synth", "boing-synth1", "boing-synth2", "boing", "boing-synth"][i],
    0.24,
  ]),
  [T_GO + 0.6, "cheer", 0.2, 4],
  [lineAt(25), "whoosh-synth2", 0.3],
  [T_FIRST, "pop-small-synth", 0.3],
  [T_SONG2[0] + 0.3, "sparkle-synth", 0.16],
  [T_OLLIE_OFF[0], "whoosh-soft", 0.28],
  // part 3
  [T_SKID[0] + 0.2, "whoosh-soft-synth2", 0.3],
  [T_SKID[1] - 0.5, "tap-run", 0.3],
  [T_ROSIE_OUT[0], "flies-synth", 0.3, 3.5],
  [T_DROP[1] - 0.1, "drip", 0.3],
  [T_LICK - 0.3, "pop-small-v3", 0.3],
  [T_NAP1, "pop-synth1", 0.3],
  [T_NAP1 + 0.3, "snore-synth", 0.24, 3],
  [T_PEB_IN[0], "footsteps-synth1", 0.3, 3.3],
  [T_ROSIE_BACK[0], "flies-synth", 0.28, 2.4],
  [T_LEAF_GLOW, "sparkle-twinkle2", 0.16],
  [T_ROSIE_LEAF[0], "whoosh-soft-synth", 0.25],
  // part 4
  [T_COUNT_PILL[0], "pop-v", 0.3],
  ...SAY_T.map((t, i): [number, string, number] => [
    t,
    [
      "pop-small-v1",
      "pop-small-v2",
      "pop-small-v4",
      "pop-small-synth",
      "pop-v2",
    ][i],
    0.3,
  ]),
  [lineAt(54) + 0.1, "sparkle-twinkle", 0.18],
  [lineAt(54) + 0.3, "cheer1", 0.2, 3],
  [T_OFF[0] + 0.3, "footsteps-synth2", 0.3, 3.5],
  [T_TAP - 0.1, "bonk", 0.3],
  [T_UP, "boing-synth2", 0.25],
  [T_ZOOM, "whoosh-synth", 0.35],
  [T_ZOOM + 0.1, "tap-run", 0.3],
  // part 5
  [T_TRAVEL5[0], "whoosh-soft-synth1", 0.25],
  [lineAt(62), "pop-small-v", 0.25],
  [lineAt(62) + 1.4, "pop-small-v3", 0.25],
  [T_BEEP, "whoosh-synth2", 0.35],
  [T_BEEP + RUN5, "boing-synth", 0.25],
  [T_BEEP + RUN5 + LEAP5, "pop-synth", 0.28],
  [wordAt(68, "nose"), "pop-small-synth1", 0.28],
  ...[0, 1, 2, 3].map((i): [number, string, number] => [
    T_GAME5[0] + 0.6 + i * 1.6,
    ["boing-synth1", "boing", "boing-synth2", "boing-synth"][i],
    0.22,
  ]),
  [T_STONES - 1.0, "sparkle-synth", 0.15],
  [T_NAP2, "pop-v3", 0.3],
  [T_NAP2 + 0.3, "ollie-snore", 0.24, 3],
  [T_BRAMBLE_DOWN[0], "whoosh-soft-synth2", 0.28],
  [T_BRAMBLE_DOWN[0] + 0.9, "pop-small-synth2", 0.28],
  [T_STONES, "sparkle-twinkle1", 0.17],
  // part 6
  [T_COLOUR_PILL[0], "pop-v1", 0.3],
  ...STONE_T.map((t, i): [number, string, number] => [
    t,
    [
      "pop-small-v",
      "pop-small-v1",
      "pop-small-v2",
      "pop-small-v3",
      "pop-small-v4",
    ][i],
    0.3,
  ]),
  ...COLOUR_SAY.map((t, i): [number, string, number] => [
    t,
    ["pop-v", "pop-v2", "pop-v3", "pop-synth", "pop-synth2"][i],
    0.26,
  ]),
  [T_BANK_UP, "boing-synth1", 0.22],
  [lineAt(87) + 0.2, "sparkle-twinkle", 0.18],
  [lineAt(87) + 0.4, "cheer", 0.18, 3],
  [T_BRAMBLE_BACK[0], "whoosh-soft-synth", 0.25],
  [T_PEB_ON[0], "footsteps-synth", 0.28, 3],
  [T_ACORN[1] - 0.6, "pop-small-synth", 0.25],
  [T_ACORN[1], "bonk", 0.28],
  [T_UP2, "boing", 0.25],
  [T_ZOOM2, "whoosh-synth1", 0.35],
  [T_ZOOM2 + 0.1, "tap-run", 0.3],
  [T_TRAVEL6[0], "whoosh-soft-synth2", 0.25],
  // part 7
  ...[0, 1, 2, 3].map((i): [number, string, number] => [
    T_POGO[0] + (i * (T_POGO[1] - T_POGO[0])) / 4,
    ["boing", "boing-synth", "boing-synth1", "boing-synth2"][i],
    0.22,
  ]),
  [T_LEAPS[0], "whoosh-soft", 0.25],
  ...T_BERRIES.map((t, i): [number, string, number] => [
    t + 0.1,
    ["crunch-synth", "crunch-synth1", "crunch-synth2"][i],
    0.26,
  ]),
  [T_THINK[0], "sparkle-twinkle2", 0.16],
  [T_NAP3, "pop-synth1", 0.3],
  [T_NAP3 + 0.3, "snore-synth", 0.24, 3],
  [T_OLLIE_IN[0], "whoosh-soft-synth", 0.26],
  [T_OLLIE_IN[1] - 0.1, "pop-small", 0.26],
  ...T_DONE.map((t, i): [number, string, number] => [
    t,
    ["ding-synth", "ding-synth1", "ding-synth2"][i],
    0.1,
  ]),
  // part 8
  ...PROMPTS.map(([a], i): [number, string, number] => [
    a,
    ["pop-v", "pop-v1", "pop-v2"][i],
    0.28,
  ]),
  ...CLAPS.map((t, i): [number, string, number] => [
    t,
    ["clap-synth", "clap-synth1", "clap-synth2"][i % 3],
    0.5,
  ]),
  ...CHANTS.map((id, i): [number, string, number] => [
    lineEnd(id) + 0.05,
    ["sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2"][i],
    0.17,
  ]),
  [T_OLLIE_UP[0], "whoosh-soft-synth1", 0.25],
  [lineAt(115) + 0.2, "claps", 0.3],
  [T_OLLIE_GO[0], "whoosh-soft", 0.26],
  [T_FIN + 0.2, "cheer1", 0.2, 4],
  [lineAt(117) - 0.1, "claps1", 0.28],
  [lineAt(118), "claps2", 0.28],
  [T_EARS, "boing-synth2", 0.25],
  [T_UP3, "pop-synth2", 0.28],
  [T_RUN3[0], "whoosh-synth2", 0.35],
  [T_RUN3[0] + 0.2, "tap-run", 0.3],
  // part 9
  [T_FRIENDS_MOVE[0] + 0.1, "whoosh-soft-synth", 0.24],
  [P8_END + 0.3, "footsteps-synth2", 0.28, 3],
  [T_CROSS, "dingdong-synth1", 0.1],
  [T_CROSS + 0.1, "sparkle-twinkle", 0.18],
  [T_CROSS + 0.4, "cheer", 0.22, 5],
  [lineAt(125), "claps2", 0.3],
  [T_DASH_IN[0], "whoosh-synth", 0.33],
  [T_DASH_IN[1] - 0.1, "bonk", 0.28],
  [T_DASH_IN[1] + 0.2, "boing-synth1", 0.2],
  [T_SMILE, "sparkle-synth", 0.15],
  [T_CUP, "pop-small-synth2", 0.28],
  [T_SHARE + 1.0, "sparkle-twinkle2", 0.17],
  [lineAt(132) + 4.2, "cheer1", 0.2, 4],
  ...T_MORAL.map((t, i): [number, string, number] => [
    t,
    ["ding-synth1", "ding-synth2", "ding-synth"][i],
    0.1,
  ]),
  // part 10
  [T_DUSK[0], "heavenly-shimmer-synth", 0.14, 4],
  [lineAt(136) + 0.2, "crickets", 0.12, 20],
  [GN.rosie, "sparkle-twinkle", 0.13],
  [GN.bramble, "sparkle-twinkle1", 0.13],
  [GN.ollie, "sparkle-twinkle2", 0.13],
  [GN.dash, "sparkle-synth", 0.12],
  [GN.pebble, "sparkle-twinkle", 0.13],
  [T_SUB + 0.1, "pop-small-v2", 0.26],
  [T_WALK, "footsteps-synth", 0.3, 10],
];

// ---------------------------------------------------------------- the film
/** `still` draws only the scene (no map, counters, words, pills) — for Pinterest pin art. */
export const HareFilm: React.FC<{ from?: number; still?: boolean }> = ({
  from = 0,
  still = false,
}) => {
  const frame = useCurrentFrame();
  const now = from + frame / FPS;
  return (
    <AbsoluteFill style={{ background: "#9fe0ff" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <AntPopDefs />
        {now < HOOK_SWIRL ? (
          <HookHill now={now} />
        ) : now < P2_END ? (
          <Meadow now={now} />
        ) : now < P4_END ? (
          <Woods now={now} />
        ) : now < P6_END ? (
          <BridgeScene now={now} />
        ) : now < P8_END ? (
          <HillScene now={now} />
        ) : now < P9_END ? (
          <FinishScene now={now} />
        ) : (
          <NightScene now={now} />
        )}
        {!still && (
          <>
            <BigWord
              now={now}
              a={0.9}
              b={HOOK_SWIRL - 0.3}
              x={960}
              y={190}
              text="NAP NUMBER 3?!"
              size={130}
            />
            <TitleCard now={now} />
            <RaceMap now={now} />
            <NapCounter now={now} />
            <SongCard now={now} id={13} win={T_SONG} />
            <SongCard now={now} id={27} win={T_SONG2} />
            {inWin(now, T_COUNT_PILL[0], T_COUNT_PILL[1]) && (
              <Pill
                x={1450}
                y={380}
                text="Count with Pebble!"
                size={60}
                sc={
                  0.7 + 0.3 * ramp(now, T_COUNT_PILL[0], T_COUNT_PILL[0] + 0.3)
                }
                op={1 - ramp(now, T_COUNT_PILL[1] - 0.3, T_COUNT_PILL[1])}
                col="#e8961a"
              />
            )}
            {SAY_T.map((t, i) => (
              <BigWord
                key={`n${i}`}
                now={now}
                a={t - 0.1}
                b={t + 1.3}
                x={470}
                y={300}
                text={`${i + 1}!`}
                size={150}
                col={["#ffd21f", "#7fdcff", "#ff8fb0", "#7fe0b8", "#ffb067"][i]}
              />
            ))}
            {inWin(now, T_COLOUR_PILL[0], T_COLOUR_PILL[1]) && (
              <Pill
                x={600}
                y={200}
                text="Say each colour!"
                size={58}
                sc={
                  0.7 +
                  0.3 * ramp(now, T_COLOUR_PILL[0], T_COLOUR_PILL[0] + 0.3)
                }
                op={1 - ramp(now, T_COLOUR_PILL[1] - 0.3, T_COLOUR_PILL[1])}
                col="#a85cf0"
              />
            )}
            {COLOUR_SAY.map((t, i) => (
              <BigWord
                key={`c${i}`}
                now={now}
                a={t - 0.1}
                b={t + 1.6}
                x={1100}
                y={250}
                text={COLOUR_NAMES[i]}
                size={120}
                col={COLOUR_COLS[i]}
              />
            ))}
            {PROMPTS.map(
              ([a], i) =>
                inWin(now, a, lineAt(CHANTS[i])) && (
                  <Pill
                    key={`cp${i}`}
                    x={560}
                    y={220}
                    text={
                      i === 0
                        ? "Clap and say it!"
                        : i === 1
                          ? "Again, brighter!"
                          : "One more big clap!"
                    }
                    size={58}
                    sc={0.7 + 0.3 * ramp(now, a, a + 0.3)}
                    col="#e8547f"
                  />
                ),
            )}
            {CHANTS.map((id) => (
              <SongCard
                key={`ch${id}`}
                now={now}
                id={id}
                win={[lineAt(id) - 0.2, lineEnd(id) + 0.3]}
              />
            ))}
            {inWin(now, lineAt(109), lineEnd(115)) && <ClapStars now={now} />}
            <BigWord
              now={now}
              a={lineAt(115)}
              b={lineAt(115) + 1.8}
              x={600}
              y={200}
              text="HOORAY!"
              size={120}
              col="#ffd21f"
            />
            <BigWord
              now={now}
              a={lineAt(117)}
              b={lineEnd(118) + 0.2}
              x={480}
              y={1000}
              text="GO, PEBBLE, GO!"
              size={96}
              col="#ff6fae"
            />
            <BigWord
              now={now}
              a={T_EARS}
              b={T_EARS + 1.2}
              x={760}
              y={220}
              text="!!"
              size={150}
              col="#ff6a2a"
            />
            <BreathCircle now={now} />
            <SubscribeCard now={now} />
            <BigWord
              now={now}
              a={T_CROSS}
              b={T_CROSS + 2.2}
              x={960}
              y={200}
              text="PEBBLE WINS!"
              size={130}
              col="#ffd21f"
            />
            <Confetti now={now} t0={T_CROSS} t1={lineEnd(126) + 0.6} />
            <Confetti now={now} t0={lineAt(132) + 4} t1={lineEnd(133)} />
            {T_MORAL.map(
              (t, i) =>
                inWin(now, t - 0.1, lineEnd(134) + 0.5) && (
                  <Pill
                    key={`m${i}`}
                    x={380}
                    y={110 + i * 85}
                    text={["Patience", "Focus", "Finish what you start"][i]}
                    size={44}
                    sc={0.7 + 0.3 * ramp(now, t - 0.1, t + 0.2)}
                    op={1 - ramp(now, lineEnd(134), lineEnd(134) + 0.5)}
                    col={["#2f9a6a", "#3a8cff", "#e8541f"][i]}
                  />
                ),
            )}
            {T_BERRIES.map((t, i) => (
              <BigWord
                key={`b${i}`}
                now={now}
                a={t}
                b={t + 1.1}
                x={1010}
                y={250}
                text={["1!", "2!", "5!"][i]}
                size={130}
                col={["#e8344a", "#7a3ab0", "#d8344a"][i]}
              />
            ))}
            <BigWord
              now={now}
              a={T_NAP3}
              b={T_NAP3 + 2.2}
              x={760}
              y={200}
              text="NAP NUMBER 3!"
              size={110}
            />
            <BigWord
              now={now}
              a={T_ZOOM2}
              b={lineEnd(93) + 0.3}
              x={1300}
              y={300}
              text="ZOOM!"
              size={130}
              col="#ff6a2a"
            />
            <BigWord
              now={now}
              a={T_TAP}
              b={T_TAP + 0.8}
              x={1100}
              y={330}
              text="TAP!"
              size={120}
              col="#c9864a"
            />
            <BigWord
              now={now}
              a={T_ZOOM}
              b={lineEnd(60) + 0.3}
              x={1300}
              y={300}
              text="ZOOM!"
              size={130}
              col="#ff6a2a"
            />
            {inWin(now, T_MARCH_PILL[0], T_MARCH_PILL[1]) && (
              <Pill
                x={1380}
                y={230}
                text="March like Pebble!"
                size={60}
                sc={
                  0.7 + 0.3 * ramp(now, T_MARCH_PILL[0], T_MARCH_PILL[0] + 0.3)
                }
                op={1 - ramp(now, T_MARCH_PILL[1] - 0.3, T_MARCH_PILL[1])}
                col="#2f9a6a"
              />
            )}
            {STEPS.map((t, i) => (
              <BigWord
                key={`st${i}`}
                now={now}
                a={t}
                b={t + 0.6}
                x={1380 + (i % 3) * 150}
                y={430 + (i % 2) * 70}
                text="STEP!"
                size={92}
                col={["#7fe0b8", "#ff9fb2", "#ffd21f"][i % 3]}
              />
            ))}
            <BigWord
              now={now}
              a={T_GO}
              b={T_GO + 1.2}
              x={1120}
              y={170}
              text="GO!"
              size={170}
              col="#ff6a2a"
            />
            <BigWord
              now={now}
              a={lineAt(25)}
              b={lineEnd(25) + 0.2}
              x={1640}
              y={300}
              text="Whee!"
              size={90}
              col="#ffd21f"
            />
            {T_ICONS.map(
              (t, i) =>
                inWin(now, t - 0.05, lineEnd(9) + 0.4) && (
                  <Icon
                    key={i}
                    i={i}
                    x={1000 + i * 200}
                    y={250}
                    k={ramp(now, t - 0.05, t + 0.3)}
                    op={1 - ramp(now, lineEnd(9), lineEnd(9) + 0.4)}
                  />
                ),
            )}
            {inWin(now, T_HOP_PILL[0], T_HOP_PILL[1]) && (
              <Pill
                x={1380}
                y={230}
                text="Hop like Dash!"
                size={66}
                sc={0.7 + 0.3 * ramp(now, T_HOP_PILL[0], T_HOP_PILL[0] + 0.3)}
                op={1 - ramp(now, T_HOP_PILL[1] - 0.3, T_HOP_PILL[1])}
                col="#e8541f"
              />
            )}
            {BOINGS.map((t, i) => (
              <BigWord
                key={i}
                now={now}
                a={t}
                b={t + 0.65}
                x={1380 + (i % 3) * 150}
                y={430 + (i % 2) * 70}
                text="BOING!"
                size={96}
                col={["#ffd21f", "#7fdcff", "#ff8fb0"][i % 3]}
              />
            ))}
          </>
        )}
        <Swirl now={now} at0={HOOK_SWIRL} />
        <CloudWipe now={now} a={WIPE_AT} />
      </svg>

      <Html5Audio
        src={staticFile("hare/voiceover.wav")}
        trimBefore={Math.round(from * FPS)}
        volume={(f) => endFade(from + f / FPS)}
      />
      {/* music: ducked under every line, eased so it never pumps */}
      <Html5Audio
        src={staticFile("hare/music.mp3")}
        trimBefore={Math.round(from * FPS)}
        volume={(f) => {
          const sec = from + f / FPS;
          const gap = LINES.reduce(
            (m, l) =>
              Math.min(
                m,
                sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0,
              ),
            99,
          );
          return (0.05 + 0.08 * Math.min(1, gap / 0.4)) * endFade(sec);
        }}
      />
      {SFX.filter(([t, , , d]) => t + (d ?? 3) >= from).map(
        ([t, name, v, d], i) => (
          <Sequence
            key={i}
            from={Math.round((t - from) * FPS)}
            durationInFrames={Math.round((d ?? 3) * FPS)}
          >
            <Html5Audio
              src={staticFile(`sfx/norm/${name}.mp3`)}
              volume={(f) =>
                v *
                Math.min(1, ((d ?? 3) * FPS - f) / 12) *
                endFade(t + f / FPS)
              }
            />
          </Sequence>
        ),
      )}
    </AbsoluteFill>
  );
};

/** the last 2 s: picture, watermark, voice, music and SFX all fade to black together */
const endFade = (sec: number) =>
  1 - ease(ramp(sec, FILM_SEC - 2, FILM_SEC - 0.05));
const HareFilmWM = withWatermark(HareFilm);
const EndBlack: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const o = 1 - endFade(from + useCurrentFrame() / FPS);
  return o > 0 ? (
    <AbsoluteFill style={{ backgroundColor: "#000000", opacity: o }} />
  ) : null;
};
export const HareFilmW: React.FC<{ from?: number }> = (p) => (
  <AbsoluteFill>
    <HareFilmWM {...p} />
    <EndBlack {...p} />
  </AbsoluteFill>
);
