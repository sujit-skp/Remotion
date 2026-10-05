import React from "react";
import { important } from "../../GoldenGoose/hide";
import { P } from "../theme";
import { Cue, c, each, v } from "../cues";
import { BUCKET_SPOT, CASTLE, Castle, CastleBath, TUB } from "../places";
import { Bubbles, Bucket, Burst, Dust, Hearts, NameTag, Sparkles, Splash, Steam, Thought, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { Pt, bump, clamp01, easeOut, hold, ink, mix, ol, pop, qbez, ramp, track } from "../theme";
import { L, Name, W, WE } from "../timing";
import { SceneProps } from "./types";

// 10. The Bathroom Monster — splash splash splash + singing from a bathtub castle; inside, an overflowing tub and the
// Bath Monster in his rubber-duck hat. He turns off the tap (squeak), fills a small bucket instead, jumps out,
// "I saved water!" and gives Max a hug that is a bit too big.

const START = L(170, "NARRATOR").start - 0.45;
const CASTLE_W = W(170, "castle");
const HEAR = W(170, "hear");
const SPLASHES = [W(170, "splash", 0), W(170, "splash", 1), W(170, "splash", 2)];
const SINGING = W(170, "singing");
const LALA = L(171, "MONSTER");
const BATHROOM = L(172, "MAX");
const OPENED = W(173, "opened");
const DOOR = W(173, "door");
const INSIDE = W(173, "inside") - 0.12;
const OVERFLOW = W(173, "overflowing");
const SPILLING = W(173, "spilling");
const SITTING = W(174, "sitting");
const MONSTER_W = W(174, "monster");
const DUCK = W(174, "rubber");
const WELCOME = L(175, "MONSTER");
const YOURS = L(176, "MAX");
const DOWN = L(177, "NARRATOR");
const WARMER = L(178, "MONSTER");
const EMMA_TURN = L(179, "EMMA");
const COULD = L(180, "MONSTER");
const YES = L(181, "KIDS");
const TURNED = W(182, "turned");
const OFF = W(182, "off");
const SQUEAK = W(182, "squeak");
const SILENCE = W(182, "silence");
const EASY = L(183, "MONSTER");
const GIANT = L(184, "MAX");
const LOVE = L(185, "MONSTER");
const STILL = L(186, "WALLY");
const WASTE = L(187, "EMMA");
const THOUGHT = W(188, "thought", 0);
const HARD = W(188, "thought", 1);
const HMM = W(188, "hmmmm");
const IDEA = W(188, "then");
const GRABBED = W(188, "grabbed");
const BUCKET_W = W(188, "bucket");
const USE = L(189, "MONSTER");
const FILLED = W(190, "filled");
const WASH = W(190, "wash");
const RIM = W(190, "and");
const FLOOR_W = W(190, "bathroom");
const STOPPED = WE(190, "flooding");
const JUMP0 = W(191, "jumped");
const JUMP1 = JUMP0 + 0.85;
const SAVED = L(192, "MONSTER");
const GREAT = L(193, "MAX");
const COME = L(194, "MONSTER");
const GAVE = W(195, "gave");
const HUG = W(195, "hug");
const TOO = [W(195, "too", 0), W(195, "too", 1)];
const OOF = L(196, "MAX");
const LAUGH = L(197, "NARRATOR");
const END = LAUGH.end + 0.6;

// ---------------------------------------------------------------- outside
const EXT = { kid: 0.6, wally: 0.6, feet: 950, doorFeet: 890 };
const EXT_CAM: [number, Cam][] = [
  [START, { x: 960, y: 520, z: 0.98 }],
  [CASTLE_W + 0.3, { x: 1020, y: 510, z: 1.0 }],
  [HEAR - 0.3, { x: 1040, y: 500, z: 1.02 }],
  [SPLASHES[1], { x: 1100, y: 505, z: 1.1 }],
  [LALA.end, { x: 1100, y: 500, z: 1.1 }],
  [BATHROOM.start + 0.1, { x: 770, y: 700, z: 1.45 }],
  [OPENED - 0.15, { x: 780, y: 690, z: 1.4 }],
  [DOOR + 0.3, { x: 1060, y: 640, z: 1.25 }],
  [INSIDE, { x: 1100, y: 640, z: 1.35 }],
];

// an eighth note (origin at the note head), colour c
const NoteArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c: string; readonly rot?: number; readonly two?: boolean }> = ({ x, y, s, c: col, rot = 0, two = false }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {two ? (
        <>
          <path d="M8 -4 L8 -78 L58 -92 L58 -18" stroke={ink(col)} strokeWidth={9} fill="none" strokeLinejoin="round" />
          <path d="M8 -78 L58 -92 L58 -72 L8 -58Z" fill={col} {...ol(col, 2)} />
          <ellipse cx={-6} cy={0} rx={18} ry={13} transform="rotate(-20 -6 0)" fill={col} {...ol(col)} />
          <ellipse cx={44} cy={-14} rx={18} ry={13} transform="rotate(-20 44 -14)" fill={col} {...ol(col)} />
        </>
      ) : (
        <>
          <path d="M10 -4 L10 -80 Q34 -66 36 -40" stroke={ink(col)} strokeWidth={9} fill="none" strokeLinecap="round" />
          <path d="M10 -4 L10 -80 Q34 -66 36 -40" stroke={col} strokeWidth={5} fill="none" strokeLinecap="round" />
          <ellipse cx={-4} cy={0} rx={18} ry={13} transform="rotate(-20 -4 0)" fill={col} {...ol(col)} />
        </>
      )}
    </g>
  );
const Note = important(NoteArt);
const NOTE_C = ["#ff5fa2", "#3fb4ff", "#ffb02e", "#a05cff", "#2fd6c9"];
const WINDOWS: Pt[] = [
  [1150, 330],
  [920, 400],
  [1380, 400],
  [800, 560],
  [1500, 560],
];

const Outside: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(camAt(t, EXT_CAM), t, 0.8);
  const mxw = walker(t, [
    [START, -200],
    [CASTLE_W + 0.4, 650],
    [OPENED - 0.1, 650],
    [DOOR + 0.5, 1040],
  ]);
  const exw = walker(t, [
    [START, -380],
    [CASTLE_W + 0.6, 480],
    [OPENED, 480],
    [DOOR + 0.7, 900],
  ]);
  const wx = track(t, [
    [START, -60],
    [CASTLE_W + 0.5, 800],
    [OPENED, 800],
    [DOOR + 0.6, 1180],
  ]);
  const fy = (a: number) => track(t, [[OPENED - 0.1 + a, EXT.feet], [DOOR + 0.5 + a, EXT.doorFeet]]);
  const hearing = t > HEAR && t < LALA.end + 0.3;
  const lookCastle: Opts = hearing ? { lookAt: { at: [1150, 380] }, wide: 0.5, brow: 0.6 } : {};
  const deadpan = t > BATHROOM.start && t < BATHROOM.end + 0.3;
  const cast = stage(t, [
    ["MAX", mxw.x, fy(0), { s: EXT.kid, walk: mxw.walk, phase: mxw.phase, face: mxw.face, ...lookCastle, ...(deadpan ? { lookAt: "cam", expr: "flat", slant: -0.3, brow: 0.2, wide: 0 } : {}) }],
    ["EMMA", exw.x, fy(0.2) + 8, { s: EXT.kid, walk: exw.walk, phase: exw.phase, face: exw.face, ...lookCastle, ...(deadpan ? { lookAt: "MAX", happy: true, expr: "grin" } : {}), hop: hearing ? bump(t, SPLASHES[0], SPLASHES[0] + 0.4) * 14 : undefined }],
    ["WALLY", wx, fy(0.1) - 190, { s: EXT.wally, ...lookCastle, ...(deadpan ? { lookAt: "MAX", happy: true } : {}) }],
  ]);
  const doorU = easeOut(ramp(t, OPENED, DOOR + 0.2));
  const [dx, dy] = CASTLE.door;
  const arch = `M${dx - 80} ${dy} L${dx - 80} ${dy - 150} Q${dx - 80} ${dy - 230} ${dx} ${dy - 230} Q${dx + 80} ${dy - 230} ${dx + 80} ${dy - 150} L${dx + 80} ${dy}Z`;
  const singing = clamp01(ramp(t, SINGING - 0.2, SINGING + 0.3) * (1 - ramp(t, BATHROOM.end, BATHROOM.end + 0.5)));
  const word = (at: number, out: number, k = 0.3) => pop(t, at, k) * (1 - ramp(t, out, out + 0.25));
  return (
    <Castle
      t={t}
      cam={cam}
      splash={0.5 + 0.5 * Math.max(0, ...SPLASHES.map((k) => bump(t, k - 0.1, k + 0.6)))}
      children={
        <>
          {/* the door swings open on a warm, bubbly bathroom glow */}
          {doorU > 0 && (
            <g>
              <path d={arch} fill="#fff3b0" {...ol("#ffd23f", 3)} opacity={doorU} />
              <path d={`M${dx - 80} ${dy} L${dx - 80} ${dy - 150} Q${dx - 80} ${dy - 230} ${dx - 80 + 160 * (1 - doorU * 0.82)} ${dy - 230} L${dx - 80 + 160 * (1 - doorU * 0.82)} ${dy}Z`} fill="#16c4c9" {...ol("#16c4c9")} />
              <Bubbles x={dx} y={dy - 60} t={t} on={doorU} n={8} w={140} h={260} seed="door" />
            </g>
          )}
          <Actors list={cast} t={t} />
        </>
      }
      front={
        <g>
          {SPLASHES.map((k, i) => (
            <Word key={i} x={[780, 1150, 1520][i]} y={[330, 300, 330][i]} s={word(k, SINGING - 0.2, 0.25) * 0.75} text="SPLASH!" size={84} color={["#5fd0ff", "#7cf2b6", "#3fb4ff"][i]} rot={[-10, 4, 10][i]} t={t} />
          ))}
          {SPLASHES.map((k, i) => (
            <Splash key={`s${i}`} x={[780, 1150, 1520][i]} y={410} t={t} at={k} s={1.3} />
          ))}
          {singing > 0 &&
            WINDOWS.map(([x, y], i) =>
              [0, 1].map((j) => {
                const u = (t * 0.45 + i * 0.21 + j * 0.5) % 1;
                return <Note key={`${i}${j}`} x={x + Math.sin(u * 7 + i) * 34 + (i % 2 ? 1 : -1) * u * 60} y={y - u * 260} s={singing * 0.8 * Math.min(1, u * 6, (1 - u) * 4)} c={NOTE_C[(i + j) % 5]} rot={Math.sin(u * 6 + j) * 18} two={(i + j) % 2 === 1} />;
              }),
            )}
          <Word x={1150} y={215} s={word(LALA.start, LALA.end + 0.3) * 0.7} text="La la la laaa!" size={84} color="#ff7fc8" rot={-4} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- inside
const KID_S = 0.9;
const MAX_AT: Pt = [430, 985];
const EMMA_AT: Pt = [215, 992];
const WALLY_AT: Pt = [318, 540];
const MON: Pt = [1300, 800]; // seated in the tub (face −1, toward the kids)
const LAND: Pt = [745, 985];
const MS = 1;
const RIM_SPOT: Pt = [1590, 574];
const HUG_X = 728;

const BATH_CAM: [number, Cam][] = [
  [INSIDE, { x: 1250, y: 600, z: 1.35 }],
  [OVERFLOW + 0.4, { x: 1250, y: 620, z: 1.42 }],
  [SPILLING - 0.3, { x: 1150, y: 680, z: 1.3 }],
  [SPILLING + 0.6, { x: 1020, y: 740, z: 1.1 }],
  [SITTING - 0.2, { x: 1020, y: 740, z: 1.1 }],
  [SITTING + 0.6, { x: 1320, y: 480, z: 1.15 }],
  [DUCK + 0.6, { x: 1320, y: 470, z: 1.18 }],
  [WELCOME.start + 0.1, { x: 1010, y: 540, z: 0.97 }],
  [YOURS.start, { x: 960, y: 560, z: 1.02 }],
  [DOWN.start + 0.2, { x: 1060, y: 600, z: 1.05 }],
  [WARMER.end, { x: 1100, y: 540, z: 1.05 }],
  [EMMA_TURN.start + 0.2, { x: 980, y: 550, z: 1.0 }],
  [TURNED - 0.5, { x: 1000, y: 550, z: 1.0 }],
  [TURNED + 0.3, { x: 1420, y: 480, z: 1.35 }],
  [SQUEAK + 0.8, { x: 1420, y: 480, z: 1.35 }],
  [SILENCE + 0.2, { x: 1010, y: 540, z: 0.97 }],
  [GIANT.start + 0.2, { x: 920, y: 560, z: 1.03 }],
  [LOVE.start, { x: 1000, y: 540, z: 1.0 }],
  [STILL.start + 0.1, { x: 900, y: 540, z: 1.0 }],
  [THOUGHT, { x: 1000, y: 530, z: 1.0 }],
  [GRABBED - 0.3, { x: 1010, y: 530, z: 1.02 }],
  [GRABBED + 0.3, { x: 1390, y: 560, z: 1.1 }],
  [USE.start + 0.2, { x: 1380, y: 500, z: 1.1 }],
  [FILLED, { x: 1500, y: 480, z: 1.4 }],
  [WASH + 0.4, { x: 1500, y: 490, z: 1.4 }],
  [FLOOR_W + 0.4, { x: 1010, y: 560, z: 0.97 }],
  [SAVED.start, { x: 960, y: 550, z: 0.98 }],
  [COME.start, { x: 780, y: 570, z: 1.1 }],
  [HUG, { x: 720, y: 585, z: 1.2 }],
  [OOF.end + 0.2, { x: 720, y: 585, z: 1.22 }],
  [LAUGH.start + 0.3, { x: 900, y: 560, z: 1.0 }],
];

const rad = (d: number) => (d * Math.PI) / 180;
// The monster's left mitt in the world (he faces −1, so his left arm reaches toward +x)
const monHandL = (x: number, y: number, a: number, e: number, seat: number): Pt => {
  const A = a + 14;
  const el: Pt = [-214 - Math.sin(rad(A)) * 120, -420 + Math.cos(rad(A)) * 120];
  const h: Pt = [el[0] - Math.sin(rad(A + e)) * 108, el[1] + Math.cos(rad(A + e)) * 108];
  return [x - h[0] * MS, y + (h[1] + seat * 70) * MS];
};

// a thick furry arm drawn over Max for the hug (shoulder → mitt)
const HugArm: React.FC<{ readonly from: Pt; readonly ctrl: Pt; readonly to: Pt }> = ({ from, ctrl, to }) => {
  const col = P.monster;
  const d = `M${from[0]} ${from[1]} Q${ctrl[0]} ${ctrl[1]} ${to[0]} ${to[1]}`;
  return (
    <g>
      <path d={d} stroke={ink(col)} strokeWidth={66} fill="none" strokeLinecap="round" />
      <path d={d} stroke={col} strokeWidth={60} fill="none" strokeLinecap="round" />
      <circle cx={to[0]} cy={to[1]} r={42} fill={col} {...ol(col)} />
      {[-22, 0, 22].map((dx) => (
        <circle key={dx} cx={to[0] + dx} cy={to[1] + 32} r={12} fill={col} {...ol(col)} />
      ))}
    </g>
  );
};

const Inside: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = drift(camAt(t, BATH_CAM), t, 0.7);
  const tap = 1 - ramp(t, TURNED, OFF + 0.25);
  const overflow = t < TURNED ? 1 : t < RIM ? mix(1, 0.32, ramp(t, OFF, SILENCE + 0.2)) : 0.32 * (1 - ramp(t, FLOOR_W, STOPPED + 0.2));
  // the monster: hidden under the foam, pops up on "sitting"
  const rise = easeOut(ramp(t, SITTING - 0.1, SITTING + 0.5));
  const jumping = t >= JUMP0;
  const ju = ramp(t, JUMP0, JUMP1);
  const seat = jumping ? 1 - ramp(t, JUMP0 + 0.55, JUMP0 + 0.8) : 1;
  const monX = jumping ? mix(MON[0], LAND[0], ju) : MON[0];
  const monY = jumping ? mix(MON[1], LAND[1], ju) - Math.sin(Math.PI * ju) * 160 : MON[1] + (1 - rise) * 470;
  const hugU = hold(t, GAVE + 0.1, HUG, LAUGH.start - 0.1, LAUGH.start + 0.3);
  const squeeze = hugU * (0.55 + 0.45 * Math.sin((t - HUG) * 9));

  // monster arm poses
  const reachTap = hold(t, TURNED - 0.3, TURNED + 0.05, SQUEAK + 0.3, SQUEAK + 0.7);
  const thinking = t > THOUGHT && t < GRABBED - 0.15;
  const reach = t > GRABBED - 0.2 && t < BUCKET_W + 0.35;
  const holdUp = t >= BUCKET_W + 0.35 && t < FILLED - 0.2;
  const filling = t >= FILLED - 0.2 && t < RIM + 0.1;
  const placing = t >= RIM + 0.1 && t < RIM + 0.6;
  let armL: number | undefined;
  let elbowL: number | undefined;
  let armR: number | undefined;
  let elbowR: number | undefined;
  if (reachTap > 0) [armL, elbowL] = [mix(10, 50, reachTap), mix(8, 20, reachTap) + Math.sin(t * 10) * 4 * reachTap];
  if (reach) [armL, elbowL] = [60, 10];
  if (holdUp) [armL, elbowL] = [150, 10];
  if (filling) [armL, elbowL] = [10, 60];
  if (placing) [armL, elbowL] = [38, 22];
  if (thinking) [armR, elbowR] = [138, 102];
  const welcome = t > WELCOME.start && t < WELCOME.end + 0.2;
  const yay = (t > EASY.start && t < EASY.end + 0.2) || (t > SAVED.start && t < SAVED.end + 0.3) || (t > COME.start && t < GAVE);
  if (welcome || yay) {
    armL = 130 + Math.sin(t * 5) * 14;
    armR = 130 + Math.sin(t * 5 + 1) * 14;
    elbowL = 10;
    elbowR = 10;
  }
  if (hugU > 0.05) [armL, elbowL, armR, elbowR] = [-40, -70, -40, -70];
  const handL = monHandL(monX, monY, armL ?? 10, elbowL ?? 8, seat);

  // the small bucket: on its stool → flies to his mitt → held up → under the spout → onto the rim
  const bucketWater = 0.75 * easeOut(ramp(t, FILLED, WASH));
  let bucketAt: Pt = [BUCKET_SPOT.x, BUCKET_SPOT.y];
  if (t > GRABBED - 0.05 && t < BUCKET_W + 0.35) {
    const u = easeOut(ramp(t, GRABBED - 0.05, BUCKET_W + 0.2));
    const end: Pt = [handL[0], handL[1] + 100];
    bucketAt = qbez([BUCKET_SPOT.x, BUCKET_SPOT.y], [mix(BUCKET_SPOT.x, end[0], 0.5) + 40, Math.min(BUCKET_SPOT.y, end[1]) - 220], end, u);
  } else if (t >= BUCKET_W + 0.35 && t < RIM + 0.1) bucketAt = [filling ? 1645 : handL[0], handL[1] + 100];
  else if (t >= RIM + 0.1) bucketAt = [mix(1645, RIM_SPOT[0], ramp(t, RIM + 0.1, RIM + 0.5)), mix(handL[1] + 100, RIM_SPOT[1], ramp(t, RIM + 0.1, RIM + 0.5))];
  if (t >= RIM + 0.6) bucketAt = RIM_SPOT;
  const bucket = <Bucket x={bucketAt[0]} y={bucketAt[1]} s={0.8} water={bucketWater} t={t} color="#ff5a8a" />;

  // the kids
  const pointing = t > YOURS.start && t < YOURS.end + 0.2;
  const wag = t > GIANT.start && t < GIANT.end;
  const thumbs = t > GREAT.start && t < GREAT.end + 0.4;
  const laughing = t > LAUGH.start - 0.1;
  const maxX = track(t, [
    [GAVE, MAX_AT[0]],
    [HUG, HUG_X],
    [LAUGH.start - 0.1, HUG_X],
    [LAUGH.start + 0.5, MAX_AT[0] + 60],
  ]);
  const maxHop = hugU * 70;
  const kidsLookMon = t > SITTING && t < LAUGH.start ? { at: [jumping ? monX : MON[0] - 10, (jumping ? monY : MON[1]) - 420] as Pt } : undefined;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      maxX,
      MAX_AT[1],
      {
        s: KID_S,
        z: hugU > 0 ? 2000 : MAX_AT[1],
        lookAt: hugU > 0.2 ? "cam" : laughing ? "EMMA" : kidsLookMon,
        armR: pointing ? 92 : wag ? 120 + Math.sin(t * 12) * 12 : thumbs ? 165 : hugU > 0.2 ? 70 + Math.sin(t * 13) * 22 : laughing ? 60 : undefined,
        elbowR: pointing ? 4 : wag ? 70 : thumbs ? 4 : hugU > 0.2 ? 20 : undefined,
        armL: hugU > 0.2 ? 70 + Math.sin(t * 13 + 1) * 22 : laughing ? 30 : undefined,
        elbowL: hugU > 0.2 ? 20 : laughing ? 80 : undefined,
        hop: maxHop + (laughing ? Math.abs(Math.sin(t * 8)) * 10 : 0),
        wide: hugU > 0.2 ? 1 : t > SITTING + 0.2 && t < WELCOME.start ? 0.8 : undefined,
        big: hugU > 0.2 ? 0.7 : undefined,
        expr: hugU > 0.2 ? "o" : t > SITTING + 0.2 && t < WELCOME.start ? "o" : laughing ? "grin" : undefined,
        happy: laughing && t > LAUGH.start + 0.4 ? true : undefined,
        tilt: laughing ? Math.sin(t * 6) * 10 : undefined,
      },
    ],
    [
      "EMMA",
      EMMA_AT[0],
      EMMA_AT[1],
      {
        s: KID_S,
        lookAt: laughing ? "MAX" : t > HUG - 0.5 ? "MAX" : kidsLookMon,
        armR: t > EMMA_TURN.start && t < EMMA_TURN.end + 0.2 ? 95 : t > WASTE.start && t < WASTE.end ? 115 + Math.sin(t * 12) * 10 : laughing ? 40 : undefined,
        elbowR: t > EMMA_TURN.start && t < EMMA_TURN.end + 0.2 ? 4 : t > WASTE.start && t < WASTE.end ? 70 : laughing ? 90 : undefined,
        armL: laughing ? 40 : undefined,
        elbowL: laughing ? 90 : undefined,
        wide: t > SITTING + 0.2 && t < WELCOME.start ? 0.8 : undefined,
        happy: laughing || (t > EASY.start && t < EASY.end) ? true : undefined,
        hop: laughing ? Math.abs(Math.sin(t * 8 + 1)) * 16 : undefined,
        expr: laughing ? "grin" : undefined,
      },
    ],
    [
      "WALLY",
      WALLY_AT[0] + (hugU > 0 ? -40 * hugU : 0),
      WALLY_AT[1] - (hugU > 0 ? 70 * hugU : 0),
      {
        s: 0.95,
        lookAt: laughing ? "MAX" : kidsLookMon,
        happy: laughing || (t > STILL.start && t < STILL.end) ? true : undefined,
        hop: laughing ? Math.abs(Math.sin(t * 8 + 2)) * 24 : undefined,
        squash: laughing ? Math.sin(t * 16) * 0.12 : undefined,
      },
    ],
    [
      "MONSTER",
      monX,
      monY,
      {
        s: MS,
        face: -1,
        seat,
        z: jumping ? 1900 : 0,
        shadow: jumping && ju > 0.6,
        armL,
        elbowL,
        armR,
        elbowR,
        lookAt:
          t > DOWN.start && t < DOWN.end + 0.6
            ? { at: [900, 1050] }
            : reachTap > 0.3
              ? { at: TUB.handle }
              : thinking
                ? [0.3, -0.9]
                : reach || filling
                  ? { at: [bucketAt[0], bucketAt[1] - 40] }
                  : hugU > 0.2
                    ? "cam"
                    : t > SITTING + 0.4 && t < WELCOME.start
                      ? "cam"
                      : undefined,
        tilt: t > COULD.start && t < COULD.end + 0.4 ? -14 : thinking ? Math.sin(t * 2) * 8 : undefined,
        brow: t > COULD.start && t < COULD.end + 0.4 ? 0.9 : thinking ? 0.5 : undefined,
        expr: t > COULD.start && t < COULD.end + 0.4 ? "o" : thinking ? "flat" : t > TURNED && t < SILENCE + 0.6 ? "o" : undefined,
        droop: t > LOVE.start && t < STILL.start + 0.3 ? 0.6 : undefined,
        happy: hugU > 0.15 || (laughing && t > LAUGH.start + 0.3) || (t > STILL.end - 0.3 && t < WASTE.end + 0.4) ? true : undefined,
        wet: jumping ? 1 : t > SITTING ? 0.6 : 0,
        hop: t > SAVED.start && t < SAVED.end ? bump(t, SAVED.start, SAVED.start + 0.4) * 30 : laughing ? Math.abs(Math.sin(t * 7)) * 12 : undefined,
        lean: reach ? -12 : undefined,
      },
    ],
  ];
  const cast = stage(t, list);
  const monA = cast.find((a) => a.name === "MONSTER");
  const maxA = cast.find((a) => a.name === "MAX");
  // clipped above the tub's bottom so he never peeks out between the clawfeet while hidden under the foam
  const monInTub =
    monA && !jumping ? (
      <g>
        <defs>
          <clipPath id="ld-s10-tub">
            <rect x={-2000} y={-2000} width={6000} height={2000 + TUB.rim + TUB.rimRy + 40} />
          </clipPath>
        </defs>
        <g clipPath="url(#ld-s10-tub)">
          <Actors list={[monA]} t={t} />
        </g>
      </g>
    ) : null;

  // Max squashed in the hug: squeezed about his feet
  const sx = 1 + 0.16 * squeeze;
  const sy = 1 - 0.11 * squeeze;
  const maxNode = maxA ? (
    <g transform={`translate(${maxA.x} ${maxA.y}) scale(${sx} ${sy}) translate(${-maxA.x} ${-maxA.y})`}>
      <Actors list={[maxA]} t={t} />
    </g>
  ) : null;
  const sh: [Pt, Pt] = [
    [LAND[0] + 214, LAND[1] - 420],
    [LAND[0] - 214, LAND[1] - 420],
  ];
  const torsoY = MAX_AT[1] - maxHop - 180 * KID_S;
  const hugSpread = 64 * sx;
  const word = (at: number, out: number, k = 0.3) => pop(t, at, k) * (1 - ramp(t, out, out + 0.25));
  const thought = hold(t, HARD - 0.2, HARD + 0.3, GRABBED - 0.3, GRABBED);
  const headMon: Pt = [monX - 10, monY + 70 - 470];

  return (
    <CastleBath
      t={t}
      cam={cam}
      tap={tap}
      overflow={overflow}
      bubbles={1}
      inTub={
        <>
          {monInTub}
          <Splash x={MON[0]} y={TUB.water} t={t} at={SITTING - 0.05} s={2.2} />
          <Splash x={MON[0] - 100} y={TUB.water} t={t} at={JUMP0} s={1.8} />
        </>
      }
      children={
        <>
          {/* the small bucket */}
          {bucket}
          {/* a thin careful stream from the spout into the bucket */}
          {t > FILLED - 0.05 && t < RIM && (
            <path
              d={`M${TUB.tap[0]} ${TUB.tap[1] + 8} Q${TUB.tap[0] + 4} ${(TUB.tap[1] + bucketAt[1] - 70) / 2} ${bucketAt[0]} ${bucketAt[1] - 66}`}
              stroke={P.water}
              strokeWidth={10 * hold(t, FILLED - 0.05, FILLED + 0.2, WASH, RIM)}
              fill="none"
              strokeLinecap="round"
              opacity={0.9}
            />
          )}
          <Bubbles x={bucketAt[0]} y={bucketAt[1] - 70} t={t} on={ramp(t, FILLED + 0.6, WASH)} n={6} w={70} h={120} seed="bk" />
          <Actors list={cast} t={t} only={(a) => a.name !== "MONSTER" && a.name !== "MAX"} />
          {jumping && monA && <Actors list={[monA]} t={t} />}
          {maxNode}
          {hugU > 0.05 && (
            <g opacity={clamp01(hugU * 3)}>
              <HugArm from={sh[1]} ctrl={[HUG_X - 260, torsoY - 40]} to={[HUG_X - hugSpread * 0.2, torsoY + 10]} />
              <HugArm from={sh[0]} ctrl={[HUG_X + 260, torsoY - 30]} to={[HUG_X + hugSpread * 0.5, torsoY + 30]} />
            </g>
          )}
          <Dust x={LAND[0]} y={LAND[1]} t={t} at={JUMP1 - 0.05} s={1.4} color="#c8f4ff" />
          <Splash x={LAND[0]} y={LAND[1]} t={t} at={JUMP1 - 0.05} s={1.6} />
        </>
      }
      front={
        <g>
          <Steam x={TUB.x + 40} y={TUB.rim - 20} t={t} on={hold(t, WARMER.start + 0.6, WARMER.start + 1.2, WARMER.end + 0.4, WARMER.end + 1)} n={5} h={200} w={300} />
          {/* "Overflowing!" */}
          <Word x={980} y={380} s={word(OVERFLOW, SPILLING, 0.3) * 0.75} text="SPLOOSH!" size={90} color="#5fd0ff" rot={-8} t={t} />
          {/* the Bath Monster */}
          <NameTag x={860} y={210} s={pop(t, MONSTER_W, 0.4) * (1 - ramp(t, WELCOME.start + 0.6, WELCOME.start + 0.9))} name="The Bath Monster" color="#7cf2b6" textColor="#1f86e0" />
          <Sparkles x={1270} y={220} t={t} on={hold(t, DUCK, DUCK + 0.3, WELCOME.start, WELCOME.start + 0.3)} r={120} n={7} />
          <Burst x={1270} y={200} t={t} at={W(174, "duck")} s={0.9} />
          <Word x={1150} y={300} s={word(WELCOME.start, WELCOME.end + 0.2) * 0.7} text="WELCOME!" size={90} color="#ffd23f" rot={-5} t={t} />
          {/* squeak + silence */}
          <Word x={1790} y={360} s={word(SQUEAK, SQUEAK + 1.2, 0.22) * 0.75} text="SQUEAK!" size={80} color="#ff7fc8" rot={8} t={t} />
          <Burst x={TUB.handle[0]} y={TUB.handle[1]} t={t} at={SQUEAK} s={0.8} />
          <Word x={1570} y={250} s={word(SILENCE, EASY.start, 0.3) * 0.6} text="..." size={110} color="#b58cff" rot={0} t={t} />
          <Word x={1500} y={230} s={word(EASY.start, EASY.end + 0.3) * 0.65} text="Easy!" size={90} color="#7cf2b6" rot={6} t={t} />
          {/* "But I love bubbles!" / "You can still have bubbles!" */}
          <Bubbles x={WALLY_AT[0]} y={WALLY_AT[1] - 60} t={t} on={hold(t, STILL.start, STILL.start + 0.3, WASTE.end, WASTE.end + 0.4)} n={8} w={220} h={300} seed="wb" />
          <Hearts x={1180} y={300} t={t} on={hold(t, STILL.end, STILL.end + 0.3, WASTE.end, WASTE.end + 0.4)} s={0.9} />
          {/* "He thought very, very hard. Hmmmm." */}
          <Thought x={800} y={240} s={thought} w={400} h={240} tx={headMon[0] - 160} ty={headMon[1] - 40} t={t}>
            <Word x={0} y={30} s={1} text={t > HMM ? "Hmmmm..." : "Hmm..."} size={68} color="#a05cff" rot={-3} t={t} />
          </Thought>
          <Word x={headMon[0] - 210} y={headMon[1] - 160} s={word(IDEA, GRABBED + 0.2, 0.25) * 0.8} text="!" size={130} color="#ffd23f" rot={8} t={t} />
          <Sparkles x={bucketAt[0]} y={bucketAt[1] - 50} t={t} on={hold(t, GRABBED, GRABBED + 0.3, USE.end, USE.end + 0.3)} r={80} n={6} />
          <Sparkles x={1000} y={900} t={t} on={hold(t, STOPPED - 0.4, STOPPED, JUMP0, JUMP0 + 0.3)} r={260} n={10} />
          {/* "I saved water!" */}
          <Word x={LAND[0] + 330} y={330} s={word(SAVED.start, SAVED.end + 0.5) * 0.75} text="I SAVED WATER!" size={80} color="#3fb4ff" rot={-5} t={t} />
          <Burst x={LAND[0]} y={LAND[1] - 760} t={t} at={W(192, "saved")} s={1.3} />
          <Word x={MAX_AT[0] - 40} y={MAX_AT[1] - 500} s={word(GREAT.start, GREAT.end + 0.3) * 0.6} text="Great job!" size={80} color="#ffd23f" rot={-6} t={t} />
          {/* the too-big hug */}
          <Hearts x={LAND[0] + 120} y={LAND[1] - 700} t={t} on={hugU} s={1.2} />
          {TOO.map((k, i) => (
            <Word key={k} x={[1080, 1130][i]} y={[420, 560][i]} s={word(k, OOF.start - 0.1, 0.25) * 0.55} text="SQUEEZE!" size={80} color={["#ff7fc8", "#ffa53d"][i]} rot={[8, -6][i]} t={t} />
          ))}
          <Word x={370} y={380} s={word(OOF.start, LAUGH.start + 0.6, 0.22) * 0.85} text="OOOOF!" size={100} color="#ff5c5c" rot={-8} t={t} />
          <Word x={1120} y={340} s={word(LAUGH.start + 0.1, END + 1) * 0.75} text="HA HA HA!" size={90} color="#ffd23f" rot={5} t={t} />
        </g>
      }
    />
  );
};

export const S10Monster: React.FC<SceneProps> = ({ t }) => (t < INSIDE ? <Outside t={t} /> : <Inside t={t} />);

export const S10_CUES: Cue[] = [
  c(START + 0.6, "footsteps", 2.4, 0.5),
  c(CASTLE_W, v("heavenly-shimmer", 3), 2, 0.45),
  c(HEAR, "whoosh-soft", 0.8, 0.4),
  ...SPLASHES.map((k, i) => c(k, i % 2 ? "splash1" : "splash", 1.2, 0.8)),
  c(SINGING - 0.2, "bubbles", 2.4, 0.5),
  c(LALA.start, "pop-small", 0.5, 0.5),
  c(LALA.end, "boing", 0.8, 0.4),
  c(BATHROOM.end, "record-scratch", 1, 0.4),
  c(OPENED, "creak", 1.4, 0.7),
  c(DOOR, "bubbles", 1.6, 0.5),
  c(INSIDE + 0.05, "tap-run", 4, 0.7),
  c(OVERFLOW, "splash", 1.2, 0.8),
  c(OVERFLOW + 1.2, "tap-run", 3, 0.5),
  c(SPILLING, "pour", 1.8, 0.7),
  c(SITTING, "splash1", 1.4, 1),
  c(SITTING + 0.1, "boing", 0.8, 0.6),
  c(MONSTER_W, "pop", 0.6, 0.6),
  c(DUCK, "honk", 0.8, 0.6),
  c(W(174, "hat"), "ding", 1, 0.5),
  c(WELCOME.start, "tap-run", 3.2, 0.4),
  c(YOURS.end - 0.4, "splash", 1, 0.5),
  c(DOWN.start + 0.6, "drip", 1, 0.8),
  c(DOWN.end, "drip1", 1, 0.8),
  c(WARMER.start + 0.8, "bubbles", 2, 0.5),
  c(EMMA_TURN.end - 0.4, "click", 0.5, 0.5),
  c(COULD.start, "boing", 0.8, 0.5),
  c(YES.start, "pop", 0.6, 0.6),
  c(TURNED, "squeak1", 0.8, 0.7),
  c(SQUEAK, "squeak", 1, 1),
  c(SQUEAK + 0.6, "gurgle", 1.6, 0.6),
  c(SILENCE, "crickets", 1.6, 0.6),
  c(EASY.start, "ding", 1, 0.6),
  c(GIANT.start + 0.4, "bubbles", 1.4, 0.4),
  c(LOVE.start, "sad-trombone", 1.6, 0.4),
  c(STILL.start, "bubbles", 2, 0.6),
  c(WASTE.start + 0.2, "pop-small", 0.5, 0.5),
  c(THOUGHT, "clock-tick", 2.4, 0.5),
  c(HARD, "clock-tick", 2.4, 0.5),
  c(HMM, "tension-riser", 1.4, 0.35),
  c(IDEA, "ding", 1, 0.7),
  c(GRABBED, "whoosh", 0.8, 0.6),
  c(BUCKET_W + 0.2, "clink", 0.6, 0.8),
  c(USE.start, "pop", 0.6, 0.6),
  c(FILLED, "pour", 2.4, 0.6),
  c(W(190, "bubbly"), "bubbles", 1.4, 0.6),
  c(RIM + 0.4, "clink1", 0.6, 0.6),
  c(FLOOR_W, "gurgle", 1.4, 0.6),
  c(STOPPED, v("heavenly-shimmer", 3), 1.8, 0.6),
  c(JUMP0, "boing", 0.8, 0.8),
  c(JUMP0 + 0.05, "splash", 1.2, 0.7),
  c(JUMP1 - 0.05, "slam", 0.8, 0.5),
  c(JUMP1, "splash1", 1, 0.6),
  c(SAVED.start + 0.1, "jackpot", 1.4, 0.5),
  c(GREAT.start, "pop", 0.6, 0.5),
  c(COME.start + 0.6, "footsteps", 1.2, 0.5),
  c(GAVE + 0.2, "whoosh", 0.8, 0.6),
  c(HUG, "bonk", 0.6, 0.5),
  ...each(TOO, "squeak", 0.6, 0.6),
  c(OOF.start, "boing", 0.8, 0.7),
  c(LAUGH.start, "cheer1", 2.2, 0.7),
];
