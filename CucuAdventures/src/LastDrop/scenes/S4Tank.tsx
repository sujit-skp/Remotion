import React from "react";
import { AbsoluteFill } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { Cup, Dust, DropFall, NameTag, Pointer, Sparkles, SpeechBurst, Thought, Toothbrush, Word, Burst, Hose } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, bump, clamp01, ease, mix, ol, pop, ramp, track } from "../theme";
import { L, Name, W, WE } from "../timing";
import { Backyard, Bathroom, KITCHEN, Kitchen, SINK, SPOT, TankPeek, Town, WaterTank, ladderAt, townS } from "../town";
import { SceneProps } from "./types";

// 4. The Empty Tank — the kids run down to the kitchen (Mom with an empty glass), Dad rushes in wearing one sock, no water
// anywhere (kitchen tap, bathroom, garden hose), up the ladder to the big blue tank: only a puddle left. Then the neighbours
// come running down the street — everyone talks at once and the water tower looks worried.

const fade = (t: number, a: number, b: number, d = 0.4) => pop(t, a, d) * (1 - ramp(t, b, b + 0.3));

// ---------------------------------------------------------------- timings (all from the voiceover)
const RAN = W(46, "ran");
const MOTHER = W(46, "mother");
const HOLDING = W(46, "holding");
const EMPTY_GL = W(46, "empty");
const MOM_LINE = L(47, "MAX");
const RUSH = W(48, "rushing");
const SOCK = W(48, "only");
const WHAT = L(49, "DAD");
const NOWATER = L(50, "EMMA");
const WALKED = W(51, "walked");
const TURNED = W(51, "turned");
const NOTH1 = W(51, "Nothing", 0);
const BATH = W(51, "He", 0);
const CHECK1 = W(51, "checked", 0);
const NOTH2 = W(51, "Nothing", 1);
const HOSE_T = W(51, "He", 1);
const SQUEEZE = W(51, "garden");
const NOTH3 = W(51, "Nothing", 2);
const ALL = W(51, "all");
const WENT = W(52, "went");
const TANK_W = W(52, "tank");
const CLIMB = W(52, "climbed");
const PEEK = W(52, "peeked");
const PEEK_CUT = L(53, "NARRATOR").start;
const EMPTY_T = W(53, "empty");
const PUDDLE = W(53, "puddle");
const BOTTOM = W(53, "bottom");
const YESTERDAY = L(54, "MOM");
const FULL = W(54, "full");
const SENSE = L(55, "DAD");
const STREET = L(56, "NARRATOR").start;
const RUNNING = W(56, "running");
const LADY = L(57, "LADY");
const GRANDPA = L(58, "GRANDPA");
const BOY = L(59, "BOY");
const TALK = W(60, "Everyone");
const SUNNY = W(60, "Sunnyville");
const BIG = W(60, "big");
const NOONE = W(60, "And");
const GONE = W(60, "gone");

// shot boundaries
const BATH_CUT = BATH - 0.15;
const HOSE_CUT = HOSE_T - 0.12;
const END = L(60).end + 0.5;

// ---------------------------------------------------------------- 1. KITCHEN
const MOM_X = 1480;
const DAD_TAP_X = 975;
const TAP_KNOB: [number, number] = [KITCHEN.spout[0] - 66, 507];

const KitchenShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [RAN - 0.6, { x: 760, y: 600, z: 1.0 }],
      [MOTHER - 0.2, { x: 960, y: 590, z: 1.0 }],
      [HOLDING, { x: 1470, y: 570, z: 1.9 }],
      [MOM_LINE.start - 0.3, { x: 1470, y: 570, z: 1.9 }],
      [MOM_LINE.start + 0.2, { x: 1120, y: 600, z: 1.05 }],
      [SOCK - 0.4, { x: 1240, y: 600, z: 1.05 }],
      [SOCK + 0.1, { x: 1760, y: 860, z: 2.2 }],
      [WHAT.start - 0.15, { x: 1760, y: 860, z: 2.2 }],
      [WHAT.start + 0.25, { x: 1180, y: 600, z: 1.0 }],
      [WALKED + 0.6, { x: 1150, y: 590, z: 1.05 }],
      [TURNED - 0.3, { x: 1150, y: 540, z: 1.6 }],
      [NOTH1 + 1.2, { x: 1170, y: 545, z: 1.7 }],
    ]),
    t,
    0.8,
  );
  const mx = walker(t, [
    [RAN - 0.1, -260],
    [RAN + 1.4, 690],
  ]);
  const ex = walker(t, [
    [RAN + 0.1, -420],
    [RAN + 1.7, 840],
  ]);
  const dx = walker(
    t,
    [
      [RUSH - 0.25, 2380],
      [RUSH + 0.65, 1760],
      [WALKED, 1760],
      [WALKED + 1.05, DAD_TAP_X],
    ],
    40,
  );
  const momX = walker(t, [
    [WALKED - 0.2, MOM_X],
    [WALKED + 0.6, 1720],
  ]);
  const running = (w: { walk: number }) => w.walk;
  const glassRot = track(t, [
    [EMPTY_GL - 0.1, 0],
    [EMPTY_GL + 0.35, 180],
    [MOM_LINE.start + 0.2, 180],
    [MOM_LINE.start + 0.6, 0],
  ]);
  const turn = track(t, [
    [TURNED, 0],
    [TURNED + 0.45, 120],
    [NOTH1 - 0.5, 120],
    [NOTH1 - 0.2, 200],
  ]);
  const atTap = t > WALKED + 1.0;
  const reach = atTap ? ramp(t, WALKED + 1.0, TURNED - 0.05) : 0;
  const shrug = ramp(t, NOTH1 + 0.2, NOTH1 + 0.5);
  const sockLook = t > SOCK - 0.1 && t < WHAT.start;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      985,
      {
        outfit: "pj",
        face: 1,
        walk: running(mx),
        phase: mx.phase * 1.4,
        hop: mx.walk * Math.abs(Math.sin(mx.phase * 1.4)) * 14,
        lean: mx.walk * 8,
        armL: mx.walk > 0.2 ? 40 + Math.sin(mx.phase * 1.4) * 30 : undefined,
        armR: mx.walk > 0.2 ? 40 - Math.sin(mx.phase * 1.4) * 30 : undefined,
        lookAt: sockLook ? { at: [1760, 960] } : t > NOTH1 ? "DAD" : undefined,
        wide: t > SOCK && t < WHAT.end ? 0.7 : undefined,
        expr: t > SOCK && t < WHAT.start ? "grin" : t > NOWATER.start ? "worried" : undefined,
        slant: t > NOWATER.end ? 0.6 : undefined,
      },
    ],
    [
      "EMMA",
      ex.x,
      995,
      {
        outfit: "pj",
        face: 1,
        walk: running(ex),
        phase: ex.phase * 1.4,
        hop: ex.walk * Math.abs(Math.sin(ex.phase * 1.4 + 1)) * 14,
        lean: ex.walk * 8,
        armL: ex.walk > 0.2 ? 40 + Math.sin(ex.phase * 1.4) * 30 : undefined,
        armR: ex.walk > 0.2 ? 40 - Math.sin(ex.phase * 1.4) * 30 : undefined,
        lookAt: sockLook ? { at: [1760, 960] } : t > NOTH1 ? "DAD" : undefined,
        blush: t > SOCK && t < WHAT.start ? 0.6 : undefined,
        happy: t > SOCK + 0.2 && t < WHAT.start - 0.1 ? true : undefined,
        expr: t > NOWATER.end ? "worried" : undefined,
        slant: t > NOWATER.end ? 0.7 : undefined,
      },
    ],
    [
      "MOM",
      momX.x,
      975,
      {
        outfit: "pj",
        face: momX.walk > 0.1 ? 1 : -1,
        walk: momX.walk,
        phase: momX.phase,
        armR: 38,
        elbowR: 78,
        holdR: (
          // held in the fist: the glass turns around the grip (its middle), so turned upside down it stays in her hand
          <g transform={`translate(12 0) rotate(${glassRot})`}>
            <Cup s={0.85} y={34} glass t={t} />
          </g>
        ),
        expr: t < MOM_LINE.start ? "worried" : t > NOWATER.start ? "worried" : undefined,
        slant: 0.7,
        lookAt: t > HOLDING && t < MOM_LINE.start ? { at: [MOM_X - 120, 560] } : t > TURNED ? "DAD" : undefined,
        wide: t > SOCK && t < WHAT.start ? 0.6 : undefined,
      },
    ],
  ];
  if (t > RUSH - 0.3)
    list.push([
      "DAD",
      dx.x,
      1000,
      {
        sock: true,
        face: atTap ? 1 : -1,
        walk: dx.walk,
        phase: dx.phase,
        hop: t < RUSH + 0.8 ? dx.walk * Math.abs(Math.sin(dx.phase)) * 16 : 0,
        lean: t < RUSH + 0.8 ? dx.walk * 10 : 0,
        armR: atTap ? mix(10, 98, reach) * (1 - shrug) + shrug * 70 : undefined,
        elbowR: atTap ? mix(10, 8, reach) * (1 - shrug) + shrug * -50 : undefined,
        armL: shrug > 0 ? 70 * shrug : undefined,
        elbowL: shrug > 0 ? -50 * shrug : undefined,
        lookAt: atTap && t < NOTH1 + 0.3 ? { at: TAP_KNOB } : shrug > 0.5 ? "cam" : t > RUSH + 0.7 && t < WHAT.start ? "cam" : undefined,
        wide: t > SOCK && t < WHAT.start ? 0.5 : shrug > 0.5 ? 0.8 : undefined,
        expr: t > SOCK && t < WHAT.start ? "grin" : shrug > 0.5 ? "o" : undefined,
        blush: t > SOCK && t < WHAT.start ? 0.7 : undefined,
        brow: shrug > 0.5 ? 1 : undefined,
      },
    ]);
  const cast = stage(t, list);
  return (
    <Kitchen
      t={t}
      cam={cam}
      turn={turn}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Word x={1260} y={430} s={fade(t, EMPTY_GL + 0.2, MOM_LINE.start - 0.2)} text="Empty!" size={84} color="#7fd6ff" t={t} />
          {/* the sock gag */}
          <Pointer x={1760} y={915} t={t} s={fade(t, SOCK + 0.2, WHAT.start - 0.3) * 0.7} />
          <Word x={1985} y={720} s={fade(t, W(48, "sock") - 0.05, WHAT.start - 0.3)} text="One sock!" size={60} color="#ff8fc8" rot={6} t={t} />
          <Word x={1150} y={215} s={fade(t, W(50, "no"), WALKED - 0.2)} text="NO WATER!" size={110} color="#5cc6ff" t={t} />
          {/* the dry tap */}
          <Burst x={TAP_KNOB[0]} y={TAP_KNOB[1] - 10} t={t} at={TURNED + 0.3} s={0.5} />
          <Dust x={KITCHEN.spout[0]} y={KITCHEN.spout[1] + 6} t={t} at={NOTH1 - 0.15} s={0.45} color="#fff3d6" />
          <Word x={1340} y={385} s={fade(t, NOTH1, BATH_CUT)} text="Nothing!" size={70} color="#ffb84a" rot={-6} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 2. BATHROOM (quick)
const BathShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [BATH_CUT, { x: 930, y: 580, z: 1.3 }],
      [HOSE_CUT, { x: 960, y: 560, z: 1.48 }],
    ]),
    t,
  );
  const d = walker(t, [
    [BATH_CUT, 560],
    [CHECK1 + 0.15, 800],
  ]);
  const reach = ramp(t, CHECK1 + 0.1, CHECK1 + 0.4);
  const shrug = ramp(t, NOTH2 + 0.1, NOTH2 + 0.45);
  const turn = track(t, [
    [CHECK1 + 0.4, 0],
    [CHECK1 + 0.8, 120],
  ]);
  const cast = stage(t, [
    [
      "DAD",
      d.x,
      1000,
      {
        sock: true,
        face: 1,
        walk: d.walk,
        phase: d.phase,
        armR: mix(10, 96, reach) * (1 - shrug) + shrug * 70,
        elbowR: mix(10, 8, reach) * (1 - shrug) - shrug * 50,
        armL: shrug * 70,
        elbowL: -shrug * 50,
        lookAt: shrug > 0.5 ? "cam" : { at: [SINK.spout[0] - 60, SINK.spout[1] - 90] },
        wide: shrug > 0.5 ? 0.8 : undefined,
        expr: shrug > 0.5 ? "o" : "worried",
        brow: shrug > 0.5 ? 1 : undefined,
      },
    ],
  ]);
  return (
    <Bathroom
      t={t}
      cam={cam}
      turn={turn}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Dust x={SINK.spout[0]} y={SINK.spout[1] + 6} t={t} at={NOTH2 - 0.15} s={0.45} color="#fff3d6" />
          <Word x={1290} y={330} s={fade(t, NOTH2, HOSE_CUT)} text="Nothing!" size={84} color="#ffb84a" rot={5} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 3. BACKYARD: hose → tank → ladder; later the memory
const LADDER_U = 0.33; // Dad's feet on the ladder when he peeks over the rim
const climbU = (t: number) => track(t, [
  [CLIMB, 0],
  [PEEK - 0.05, LADDER_U],
]);

const YardShot: React.FC<SceneProps> = ({ t }) => {
  const memory = t >= PEEK_CUT;
  const cam = drift(
    memory
      ? camAt(t, [
          [YESTERDAY.start - 0.4, { x: 1000, y: 560, z: 0.86 }],
          [STREET, { x: 980, y: 570, z: 0.9 }],
        ])
      : camAt(t, [
          [HOSE_CUT, { x: 1060, y: 650, z: 1.45 }],
          [WENT, { x: 1060, y: 640, z: 1.5 }],
          [TANK_W, { x: 1340, y: 570, z: 0.95 }],
          [CLIMB - 0.2, { x: 1300, y: 480, z: 1.1 }],
          [PEEK, { x: 1320, y: 330, z: 1.65 }],
          [PEEK_CUT, { x: 1330, y: 320, z: 1.75 }],
        ]),
    t,
    0.8,
  );
  const lid = memory ? 1 : ramp(t, PEEK - 0.1, PEEK + 0.35);
  let dadX: number;
  let dadY: number;
  let opts: Opts;
  if (!memory) {
    const w = walker(t, [
      [HOSE_CUT, 900],
      [WENT + 0.2, 900],
      [CLIMB - 0.15, 1096],
    ]);
    const u = climbU(t);
    const onLadder = t > CLIMB - 0.15;
    const [lx, ly] = ladderAt(u);
    dadX = onLadder ? lx - 34 : w.x;
    dadY = onLadder ? ly : 995;
    const squeeze = bump(t, SQUEEZE + 0.3, SQUEEZE + 0.6) + bump(t, NOTH3 - 0.6, NOTH3 - 0.3);
    const hasHose = t < WENT + 0.15;
    const climbing = t > CLIMB && t < PEEK;
    const peek = ramp(t, PEEK - 0.1, PEEK + 0.3);
    opts = {
      sock: true,
      face: 1,
      walk: onLadder ? (climbing ? 1 : 0) : w.walk,
      phase: onLadder ? (t - CLIMB) * 9 : w.phase,
      armR: hasHose ? 46 + squeeze * 6 : onLadder ? (climbing ? 140 + Math.sin((t - CLIMB) * 9) * 25 : 120) : undefined,
      elbowR: hasHose ? 54 : onLadder ? 20 : undefined,
      armL: onLadder ? (climbing ? 140 - Math.sin((t - CLIMB) * 9) * 25 : 125) : t > NOTH3 && hasHose ? 50 : undefined,
      elbowL: onLadder ? 20 : t > NOTH3 && hasHose ? -40 : undefined,
      holdR: hasHose ? (
        <g>
          <Hose s={0.9} t={t} aim={-6} len={34} wiggle={0} />
          <DropFall x={50} y0={-2} y1={260} t={t} t0={NOTH3 - 0.4} t1={NOTH3 + 0.5} s={0.8} ring={false} />
        </g>
      ) : undefined,
      lean: peek * 14,
      lookAt: hasHose ? { at: [1150, 900] } : peek > 0.3 ? { at: [1420, 300] } : { at: [1420, 400] },
      wide: t > NOTH3 && hasHose ? 0.8 : peek > 0.5 ? 0.6 : undefined,
      expr: t > NOTH3 && hasHose ? "sad" : t > TANK_W ? "worried" : undefined,
      slant: t > NOTH3 && hasHose ? 0.9 : undefined,
    };
  } else {
    const [lx, ly] = ladderAt(LADDER_U);
    dadX = lx - 34;
    dadY = ly;
    const scratch = ramp(t, SENSE.start, SENSE.start + 0.3);
    opts = {
      sock: true,
      face: -1,
      armL: 125,
      elbowL: 20,
      armR: scratch > 0 ? 150 * scratch : 30,
      elbowR: scratch > 0 ? 110 * scratch : 40,
      tilt: scratch * 10,
      lookAt: t < SENSE.start ? "MOM" : "cam",
      expr: "worried",
      slant: 0.8,
      brow: scratch,
    };
  }
  const list: [Name, number, number, Opts][] = [["DAD", dadX, dadY, { ...opts, shadow: !memory && t < CLIMB }]];
  if (memory) {
    list.push(
      ["MOM", 860, 990, { outfit: "pj", face: 1, lookAt: t < SENSE.start ? "DAD" : "DAD", armL: 30, armR: t < SENSE.start ? undefined : 20, expr: t > YESTERDAY.end ? "worried" : undefined, slant: 0.6 }],
      ["MAX", 560, 1000, { outfit: "pj", face: 1, lookAt: "DAD", expr: "worried", slant: 0.5 }],
      ["EMMA", 700, 1010, { outfit: "pj", face: 1, lookAt: t < YESTERDAY.end ? "MOM" : "DAD", expr: "worried", slant: 0.6 }],
    );
  }
  const cast = stage(t, list);
  const qs = fade(t, SENSE.start + 0.2, STREET - 0.1);
  return (
    <Backyard
      t={t}
      cam={cam}
      tank={0.05}
      lid={lid}
      backDoor={memory ? 1 : 0}
      behind={
        // the garden hose comes out from behind the tank's stand, across the grass, up to the nozzle in Dad's hand
        !memory && t < WENT + 0.15 ? (
          <path d={`M1330 900 C1290 990 1180 1000 1120 985 C1060 970 1080 760 ${dadX + 186} ${dadY - 372}`} stroke="#3fbf5a" strokeWidth={14} fill="none" strokeLinecap="round" />
        ) : null
      }
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          {!memory && <Word x={1400} y={420} s={fade(t, NOTH3 + 0.1, WENT)} text="Nothing at all!" size={62} color="#ffb84a" rot={-5} t={t} />}
          {!memory && <Sparkles x={1420} y={540} t={t} on={win(t, TANK_W - 0.3, TANK_W + 0.2, CLIMB - 0.6, CLIMB - 0.2)} r={260} n={7} color="#bff6ff" />}
          {memory && (
            <Thought x={540} y={300} s={fade(t, YESTERDAY.start + 0.1, SENSE.start + 0.3, 0.5)} w={380} h={290} tx={820} ty={330} t={t}>
              <g transform="translate(0 112) scale(0.36)">
                <WaterTank t={t} level={1} />
              </g>
              <Sparkles x={0} y={-40} t={t} r={130} n={6} color="#ffe14d" />
              <text x={0} y={-104} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#ffd23f" stroke="#e08a00" strokeWidth={3} paintOrder="stroke">
                Yesterday
              </text>
              <g opacity={pop(t, FULL, 0.3)}>
                <text x={118} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#38b6ff" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
                  FULL!
                </text>
              </g>
            </Thought>
          )}
          {memory && (
            <g>
              <Word x={960} y={150} s={qs} text="?" size={110} color="#ff7ab0" rot={-12} t={t} />
              <Word x={1340} y={110} s={fade(t, SENSE.start + 0.45, STREET - 0.1)} text="?" size={90} color="#ffd23f" rot={10} t={t} />
            </g>
          )}
        </g>
      }
    />
  );
};
const win = (t: number, a: number, b: number, c2: number, d: number) => clamp01(ramp(t, a, b)) * (1 - clamp01(ramp(t, c2, d)));

const PeekArt = important<{ readonly t: number }>(({ t }) => <TankPeek t={t} level={0.06} r={380} />);

// ---------------------------------------------------------------- 4. INSIDE THE TANK (looking down, echo)
const PeekShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const z = mix(1.25, 1.8, ease(ramp(t, PUDDLE - 0.6, BOTTOM + 0.2)));
  const cam: Cam = drift({ x: 960, y: 540 + mix(0, 40, ramp(t, PUDDLE - 0.6, BOTTOM)), z }, t, 0.6);
  const echo = (i: number) => fade(t, EMPTY_T + i * 0.45, YESTERDAY.start - 0.6 + i * 0.1, 0.5) * (1 - i * 0.22);
  return (
    <AbsoluteFill style={{ backgroundColor: "#5aa8ff" }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <linearGradient id="ldWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fd6ff" />
            <stop offset="1" stopColor="#2a9cff" />
          </linearGradient>
        </defs>
        <Layer cam={cam} p={1}>
          <rect x={-2400} y={-2400} width={6720} height={5880} fill="#5aa8ff" />
          {/* rivets on the tank top */}
          {Array.from({ length: 16 }, (_, i) => {
            const a = (i / 16) * Math.PI * 2;
            return <circle key={i} cx={960 + Math.cos(a) * 470} cy={540 + Math.sin(a) * 470} r={11} fill="#8fd0ff" {...ol("#8fd0ff", 2)} />;
          })}
          <g transform="translate(960 540)">
            <PeekArt t={t} />
          </g>
          {/* a single drop from the rim plips into the puddle */}
          <DropFall x={980} y0={180} y1={575} t={t} t0={PUDDLE - 0.9} t1={PUDDLE + 0.1} s={0.9} />
          {[0, 1, 2].map((i) => (
            <Word key={i} x={960 + (i - 1) * 250} y={330 - i * 40} s={echo(i) * (1 - i * 0.18)} text="empty…" size={70 - i * 12} color="#bff0ff" rot={-6 + i * 6} t={t} />
          ))}
          <Pointer x={1000} y={540} t={t} s={fade(t, PUDDLE, YESTERDAY.start - 0.5) * 0.8} color="#ffd23f" />
          <Word x={1240} y={690} s={fade(t, W(53, "tiny"), YESTERDAY.start - 0.5)} text="tiny puddle" size={46} color="#ffd23f" rot={-4} t={t} />
        </Layer>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 5. THE STREET: the neighbours come running
const LADY_Y = 945;
const GRAN_Y = 930;
const BOY_Y = 965;
const FAM = { MOM: [120, 885], MAX: [270, 905], EMMA: [395, 920], DAD: [530, 892] } as const;

const StreetShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [STREET, { x: 400, y: 690, z: 1.35 }],
      [RUNNING, { x: 520, y: 700, z: 1.25 }],
      [LADY.start + 0.3, { x: 560, y: 700, z: 1.22 }],
      [GRANDPA.start - 0.3, { x: 420, y: 700, z: 1.14 }],
      [BOY.start, { x: 470, y: 700, z: 1.06 }],
      [TALK, { x: 470, y: 690, z: 1.1 }],
      [SUNNY - 0.3, { x: 470, y: 690, z: 1.12 }],
      [SUNNY + 0.6, { x: 950, y: 600, z: 0.66 }],
      [BIG - 0.3, { x: 1000, y: 600, z: 0.68 }],
      [BIG + 0.15, { x: SPOT.tower, y: 330, z: 1.25 }],
      [NOONE - 0.3, { x: SPOT.tower, y: 330, z: 1.28 }],
      [NOONE + 0.3, { x: 470, y: 690, z: 1.06 }],
      [END, { x: 480, y: 680, z: 1.1 }],
    ]),
    t,
  );
  const lady = walker(
    t,
    [
      [RUNNING - 0.4, 1350],
      [LADY.start - 0.1, 700],
    ],
    44,
  );
  const gran = walker(
    t,
    [
      [GRANDPA.start - 1.4, -560],
      [GRANDPA.start + 0.2, 10],
    ],
    30,
  );
  const boy = walker(
    t,
    [
      [BOY.start - 1.4, 1500],
      [BOY.start + 0.1, 880],
    ],
    40,
  );
  const chatter = t > TALK && t < SUNNY + 0.4;
  const confused = t > NOONE;
  const shake = (seed: number) => (chatter ? Math.sin(t * 7 + seed) * 30 + 20 : 0);
  const fam = (name: "MOM" | "MAX" | "EMMA" | "DAD", seed: number): [Name, number, number, Opts] => [
    name,
    FAM[name][0],
    FAM[name][1],
    {
      s: townS(FAM[name][1]),
      outfit: name === "DAD" ? "day" : "pj",
      sock: name === "DAD",
      face: 1,
      armR: chatter ? 50 + shake(seed) : confused ? 60 : undefined,
      elbowR: chatter ? 40 : confused ? -40 : undefined,
      armL: confused ? 60 : undefined,
      elbowL: confused ? -40 : undefined,
      mouth: chatter ? 0.3 + 0.6 * Math.abs(Math.sin(t * 9 + seed)) : undefined,
      expr: chatter ? "o" : "worried",
      slant: 0.6,
      lookAt: chatter ? undefined : confused ? "cam" : undefined,
    },
  ];
  const list: [Name, number, number, Opts][] = [fam("MOM", 1), fam("MAX", 2), fam("EMMA", 3), fam("DAD", 4)];
  if (t > RUNNING - 0.5)
    list.push([
      "LADY",
      lady.x,
      LADY_Y,
      {
        s: townS(LADY_Y),
        face: lady.walk > 0.1 ? -1 : -1,
        walk: lady.walk,
        phase: lady.phase * 1.3,
        hop: lady.walk * Math.abs(Math.sin(lady.phase * 1.3)) * 18,
        lean: lady.walk * 10,
        armL: lady.walk > 0.2 ? 130 : chatter ? 60 + shake(5) : confused ? 60 : undefined,
        armR: lady.walk > 0.2 ? 130 : confused ? 60 : undefined,
        elbowL: lady.walk > 0.2 ? 40 : confused ? -40 : undefined,
        elbowR: lady.walk > 0.2 ? 40 : confused ? -40 : undefined,
        mouth: chatter ? 0.3 + 0.6 * Math.abs(Math.sin(t * 8 + 5)) : undefined,
        wide: 0.7,
        expr: lady.walk > 0.2 || chatter ? "o" : undefined,
      },
    ]);
  if (t > GRANDPA.start - 1.5)
    list.push([
      "GRANDPA",
      gran.x,
      GRAN_Y,
      {
        s: townS(GRAN_Y),
        face: 1,
        walk: gran.walk,
        phase: gran.phase,
        hop: gran.walk * Math.abs(Math.sin(gran.phase)) * 8,
        armR: 70 + (chatter ? shake(6) : 0),
        elbowR: 60,
        holdR: <Toothbrush s={1} rot={-70} t={t} paste={1} color="#3fd0ff" />,
        mouth: chatter ? 0.3 + 0.6 * Math.abs(Math.sin(t * 8 + 6)) : undefined,
        expr: chatter ? "o" : "worried",
        slant: 0.5,
      },
    ]);
  if (t > BOY.start - 1.5)
    list.push([
      "BOY",
      boy.x,
      BOY_Y,
      {
        s: townS(BOY_Y) * 1.05,
        face: -1,
        walk: boy.walk,
        phase: boy.phase * 1.4,
        hop: boy.walk * Math.abs(Math.sin(boy.phase * 1.4)) * 16,
        lean: boy.walk * 8,
        armL: chatter ? 140 + shake(7) * 0.5 : confused ? 60 : undefined,
        armR: chatter ? 140 - shake(7) * 0.5 : confused ? 60 : undefined,
        elbowL: confused ? -40 : undefined,
        elbowR: confused ? -40 : undefined,
        mouth: chatter ? 0.3 + 0.6 * Math.abs(Math.sin(t * 10 + 7)) : undefined,
        expr: chatter ? "o" : undefined,
      },
    ]);
  const cast = stage(t, list);
  // everyone talking at once: little bubbles above the heads, side by side
  const heads: [number, number, string, string][] = [
    [gran.x, GRAN_Y - 572 * townS(GRAN_Y) - 70, "?!", "#ffe14d"],
    [FAM.MOM[0], FAM.MOM[1] - 658 * townS(FAM.MOM[1]) - 60, "?", "#9fe0ff"],
    [FAM.MAX[0], FAM.MAX[1] - 490 * townS(FAM.MAX[1]) - 120, "!", "#ff9ad0"],
    [FAM.EMMA[0], FAM.EMMA[1] - 396 * townS(FAM.EMMA[1]) - 70, "?", "#b8ff9a"],
    [FAM.DAD[0], FAM.DAD[1] - 648 * townS(FAM.DAD[1]) - 70, "!!", "#ffd23f"],
    [lady.x, LADY_Y - 664 * townS(LADY_Y) - 110, "?!", "#ff9ad0"],
    [boy.x, BOY_Y - 362 * townS(BOY_Y) - 80, "!", "#9fe0ff"],
  ];
  return (
    <Town
      t={t}
      cam={cam}
      dry={0.15}
      level={0.08}
      fountain={0}
      homeDoor={1}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <NameTag x={lady.x + 150} y={LADY_Y - 664 * townS(LADY_Y) - 70} s={fade(t, LADY.start, GRANDPA.start - 0.2, 0.5) * 0.62} name="Neighbour" sub="no bath water!" color="#ffd23f" />
          {heads.map(([x, y, txt, col], i) => (
            <SpeechBurst key={i} x={x} y={y + Math.sin(t * 6 + i) * 5} s={fade(t, TALK + i * 0.18, SUNNY + 0.2) * 0.5} text={txt} color={col} textColor="#ff3d6e" size={56} rot={(i % 2 ? 6 : -6) + Math.sin(t * 8 + i) * 3} t={t} />
          ))}
          <Word x={SPOT.tower + 260} y={110} s={fade(t, BIG + 0.1, NOONE - 0.2)} text="A BIG problem!" size={70} color="#ff6b6b" rot={6} t={t} />
          {[0, 1, 2].map((i) => (
            <Word key={i} x={[150, 400, 660][i]} y={[470, 500, 470][i]} s={fade(t, W(60, "knew") + i * 0.2, END) * 0.9} text="?" size={80} color={["#ff7ab0", "#ffd23f", "#7fd6ff"][i]} rot={(i - 1) * 10} t={t} />
          ))}
        </g>
      }
    />
  );
};

export const S4Tank: React.FC<SceneProps> = ({ t }) => {
  if (t < BATH_CUT) return <KitchenShot t={t} />;
  if (t < HOSE_CUT) return <BathShot t={t} />;
  if (t < PEEK_CUT) return <YardShot t={t} />;
  if (t < YESTERDAY.start - 0.35) return <PeekShot t={t} />;
  if (t < STREET) return <YardShot t={t} />;
  return <StreetShot t={t} />;
};

// ---------------------------------------------------------------- sound
export const S4_CUES: Cue[] = [
  c(RAN, "footsteps", 1.8, 0.7),
  c(HOLDING, "whoosh-soft", 0.6, 0.5),
  c(EMPTY_GL + 0.1, v("clink", 2), 0.8, 0.7),
  c(EMPTY_GL + 0.45, "pop-small", 0.6),
  c(MOM_LINE.start, "pop", 0.6),
  c(RUSH - 0.2, "footsteps", 1.0, 0.8),
  c(SOCK, "record-scratch", 1.0, 0.7),
  c(W(48, "sock") + 0.1, "boing", 0.8, 0.7),
  c(WHAT.start - 0.1, "whoosh-soft", 0.5, 0.4),
  c(NOWATER.start, "gasp", 1.0, 0.8),
  c(W(50, "no"), "pop", 0.6, 0.7),
  c(WALKED, "footsteps", 1.1, 0.6),
  c(TURNED, v("squeak", 2), 0.7),
  c(TURNED + 0.45, v("squeak", 2), 0.7),
  c(NOTH1 - 0.15, "pop-small", 0.5, 0.6),
  c(NOTH1, "crickets", 1.5, 0.7),
  c(BATH_CUT, "swipe", 0.6, 0.6),
  c(CHECK1 + 0.4, v("squeak", 2), 0.7),
  c(NOTH2, "buzzer-wrong", 0.8, 0.5),
  c(HOSE_CUT, "swipe", 0.6, 0.6),
  c(SQUEEZE + 0.3, "click", 0.4),
  c(NOTH3 - 0.6, "click", 0.4),
  c(NOTH3 + 0.4, v("drip", 3), 0.8),
  c(ALL, "sad-trombone", 2.2, 0.6),
  c(WENT + 0.2, "footsteps", 1.6, 0.6),
  c(TANK_W - 0.2, "heavenly-shimmer", 1.4, 0.4),
  c(CLIMB, v("creak", 2), 0.8, 0.7),
  c(CLIMB + 0.5, v("creak", 2), 0.8, 0.7),
  c(PEEK - 0.05, v("creak", 2), 1.0, 0.8),
  c(PEEK_CUT, "whoosh-soft", 0.6, 0.5),
  ...each([EMPTY_T, EMPTY_T + 0.45, EMPTY_T + 0.9], "drip", 0.6, 0.5),
  c(PUDDLE + 0.05, v("drip", 3), 0.8),
  c(BOTTOM, "gurgle", 1.2, 0.4),
  c(YESTERDAY.start, "heavenly-shimmer1", 1.6, 0.5),
  c(FULL, "ding", 0.8, 0.6),
  c(SENSE.start + 0.2, "boing", 0.7, 0.6),
  c(STREET, "whoosh", 0.8, 0.6),
  c(RUNNING - 0.4, "footsteps", 1.8, 0.8),
  c(LADY.start, "pop", 0.5, 0.7),
  c(GRANDPA.start - 1.4, "footsteps", 1.4, 0.6),
  c(WE(58, "mine"), "pop-small", 0.5),
  c(BOY.start - 1.4, "footsteps", 1.4, 0.7),
  c(W(59, "park"), "pop-small", 0.5),
  ...each([TALK, TALK + 0.36, TALK + 0.72, TALK + 1.08], "pop-small", 0.4, 0.6),
  c(SUNNY, "whoosh-soft", 0.8, 0.5),
  c(BIG - 0.1, "whoosh", 0.6, 0.6),
  c(BIG + 0.3, "boom", 1.2, 0.45),
  c(NOONE, "whoosh-soft", 0.6, 0.4),
  ...each([W(60, "knew"), W(60, "knew") + 0.2, W(60, "knew") + 0.4], "pop-small", 0.4, 0.5),
  c(GONE, "crickets", 1.2, 0.4),
];

