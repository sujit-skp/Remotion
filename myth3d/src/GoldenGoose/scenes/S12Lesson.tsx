import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { Burst, CoinBag, GoldenEgg, Hearts, Question, Thought, Twinkles, VegBasket, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, Pt, bump, easeOut, hold, pop, ramp, window4 } from "../theme";
import { L, Name, S, W } from "../timing";
import { Bench, FARM_S, Farm, House, NestBack, NestFront, SKY, SPOT, skyAt } from "../world";
import { SceneProps } from "./S1Hook";

// 12. Henry's Lesson — a cloudy day outside the barn; Henry comes with his walking stick and sits with Jack on the bench,
// Jack tells him everything (a thought-bubble replay of that night), Henry points to all Jack already had (food, a home,
// friends, Goldie), the sun comes out on "being rich means being thankful", and Jack finally understands: one egg a day.
const START = S(12).start;
const END = S(12).end;
const LATER = L(146, "NARRATOR");
const FOUND = W(146, "found");
const WRONG = L(147, "HENRY");
const MISTAKE = L(148, "JACK");
const SAT = W(149, "sat");
const TOLD = W(149, "told");
const FINISHED = W(149, "When");
const QUIET = W(149, "quiet");
const SORRY = L(150, "HENRY");
const LISTENED = L(151, "JACK");
const ALL = L(152, "HENRY");
const IMPORTANT = W(152, "important");
const LEARN = L(153, "JACK");
const THIS = W(153, "this");
const POINTED = W(154, "pointed");
const LIFE = W(155, "wonderful");
const FOOD = W(155, "food");
const NODDED = W(156, "nodded");
const HOME = W(157, "home");
const FRIENDS = W(157, "friends");
const GOLDIE = W(157, "Goldie");
const LOOKED = L(158, "NARRATOR");
const RICH = L(159, "HENRY");
const GOLD = W(159, "gold");
const THANKFUL = W(159, "thankful");
const THOUGHT = L(160, "NARRATOR");
const FINALLY = W(160, "finally");
const UNDERSTOOD = W(160, "understood");
const NEVER = W(160, "never");
const HUNDREDS = W(160, "hundreds");
const EGGS = W(160, "eggs");
const ONLY = W(160, "He", 2);
const THANKFUL2 = W(160, "thankful");
const ONE = W(160, "one");

// the bench in front of the barn (scaled down to farm size), who sits where
const BK = FARM_S.JACK / 0.9;
const BX = 2232;
const BY = 990;
const JACK_AT: Pt = [BX - 78, BY + 2];
const HENRY_SEAT: Pt = [BX + 80, BY + 2];
const HENRY_STAND = 2480;
const DOOR: Pt = [1985, 806];
const GOLDIE_END: Pt = [2015, 990];

// a grey, cloudy morning that clears on "Being rich…"
const CLOUDY = { top: "#9fb1c2", mid: "#d5dde2", bot: "#ece7da", sun: 0.55, night: 0, warm: 0 };
const CLEAR0 = RICH.start - 0.1;
const CLEAR1 = RICH.start + 3.4;

const CAM: [number, Cam][] = [
  [START, { x: 2420, y: 640, z: 1.0 }],
  [FOUND - 0.3, { x: 2330, y: 760, z: 1.4 }],
  [WRONG.start, { x: 2320, y: 790, z: 1.7 }],
  [SAT - 0.2, { x: 2300, y: 800, z: 1.75 }],
  [SAT + 0.7, { x: 2240, y: 800, z: 1.9 }],
  [ALL.start, { x: 2235, y: 795, z: 1.85 }],
  [LEARN.end, { x: 2235, y: 795, z: 1.9 }],
  [POINTED + 0.6, { x: 1920, y: 600, z: 1.0 }],
  [CLEAR0, { x: 1960, y: 590, z: 1.02 }],
  [CLEAR0 + 2, { x: 2040, y: 560, z: 0.92 }],
  [THANKFUL - 0.4, { x: 2150, y: 700, z: 1.35 }],
  [THOUGHT.start + 1, { x: 2170, y: 770, z: 1.8 }],
  [UNDERSTOOD, { x: 2150, y: 750, z: 1.95 }],
  [ONLY, { x: 2110, y: 770, z: 1.75 }],
  [END, { x: 2100, y: 770, z: 1.8 }],
];

// Henry's walking stick: hangs from the hand down to the ground (origin at the hand)
const Cane: React.FC<{ readonly len: number }> = ({ len }) => (
  <g>
    <path d={`M-6 -8 Q-8 -40 18 -40 Q40 -38 34 -16`} stroke="#7a4f32" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d={`M-6 -8 Q-8 -40 18 -40 Q40 -38 34 -16`} stroke="#a8743f" strokeWidth={8} fill="none" strokeLinecap="round" />
    <path d={`M-6 -14 L2 ${len}`} stroke="#7a4f32" strokeWidth={14} strokeLinecap="round" />
    <path d={`M-6 -14 L2 ${len}`} stroke="#a8743f" strokeWidth={8} strokeLinecap="round" />
    <rect x={-6} y={len - 12} width={14} height={14} rx={4} fill="#5a3a22" />
  </g>
);
// A round picture badge with a label (screen space)
const Badge: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly label: string; readonly color: string; readonly children: React.ReactNode }> = ({ x, y, s, label, color, children }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r={128} fill={color} {...ol(color, 4)} />
      <circle r={112} fill="#fffaf0" {...ol("#fffaf0", 2.5)} />
      <clipPath id={`s12b${label}`}>
        <circle r={110} />
      </clipPath>
      <g clipPath={`url(#s12b${label})`}>{children}</g>
      <g transform="translate(0 132)">
        <rect x={-label.length * 17 - 26} y={-30} width={label.length * 34 + 52} height={60} rx={24} fill={color} {...ol(color, 3)} />
        <text y={16} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#5a3a22">
          {label}
        </text>
      </g>
    </g>
  );
// A grey cloud puff (world)
const GreyCloud: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly o: number }> = ({ x, y, s, o }) =>
  o <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
      {[
        [-110, 10, 70],
        [-30, -30, 95],
        [70, -10, 80],
        [140, 20, 60],
      ].map(([cx, cy, r], i) => (
        <circle key={i} cx={cx} cy={cy} r={r} fill="#b9c3cc" {...ol("#b9c3cc", 3)} />
      ))}
      <rect x={-170} y={10} width={360} height={70} rx={35} fill="#b9c3cc" />
      <rect x={-160} y={40} width={340} height={40} rx={20} fill="#a7b2bd" />
    </g>
  );
// The light bulb of understanding
const Bulb: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number }> = ({ x, y, s, t }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g opacity={0.8}>
        {new Array(8).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 45 + Math.sin(t * 3) * 4})`} d="M0 -70 L0 -96" stroke="#ffd23f" strokeWidth={8} strokeLinecap="round" />
        ))}
      </g>
      <circle r={52} fill="#fff3a3" {...ol("#ffd23f", 3)} />
      <path d="M-14 6 Q-10 -18 0 -4 Q10 -18 14 6" stroke="#f5b82e" strokeWidth={4} fill="none" strokeLinecap="round" />
      <rect x={-22} y={40} width={44} height={30} rx={6} fill="#b8bec8" {...ol("#b8bec8", 2)} />
      <path d="M-22 50 L22 50 M-22 60 L22 60" stroke="#8a93a3" strokeWidth={3} />
    </g>
  );

export const S12Lesson: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.7);
  const clear = easeOut(ramp(t, CLEAR0, CLEAR1));
  const sky = skyAt(t, [
    [CLEAR0, CLOUDY],
    [CLEAR1, SKY.day],
  ]);

  // Henry: walks in from the right with his stick, stands, then sits beside Jack
  const h = walker(
    t,
    [
      [START, 2880],
      [WRONG.start - 0.2, HENRY_STAND],
      [SAT - 0.3, HENRY_STAND],
      [SAT + 0.4, HENRY_SEAT[0]],
    ],
    26,
  );
  const hSit = ramp(t, SAT + 0.3, SAT + 0.7);
  const pointing = hold(t, POINTED - 0.1, POINTED + 0.3, CLEAR0 + 0.2, CLEAR0 + 0.7);
  const pat = hold(t, SORRY.start - 0.2, SORRY.start + 0.2, SORRY.end + 0.6, SORRY.end + 1);
  const finger = hold(t, IMPORTANT - 0.2, IMPORTANT + 0.1, ALL.end, ALL.end + 0.3);
  const quiet = t > QUIET - 0.3 && t < SORRY.start - 0.1;
  const henry: Opts = {
    s: FARM_S.HENRY,
    face: -1,
    walk: hSit > 0 ? 0 : h.walk * 0.85,
    phase: h.phase,
    seat: hSit,
    lean: hSit > 0 ? 0 : 5,
    holdL: <Cane len={hSit > 0.5 ? 92 : 150} />,
    armL: 6,
    elbowL: 0,
    armR: pointing > 0 ? 20 + pointing * 85 : pat > 0 ? 15 + pat * 55 : finger > 0 ? 20 + finger * 130 : undefined,
    elbowR: pointing > 0 ? 10 - pointing * 15 : pat > 0 ? 10 + pat * 10 : finger > 0 ? 10 : undefined,
    lookAt: quiet ? [0.4, 0.7] : pointing > 0.5 && t < GOLDIE ? [1, -0.3] : t > LOOKED.start && t < RICH.start ? { at: [DOOR[0], DOOR[1] - 120] } : "JACK",
    expr: quiet ? "flat" : undefined,
    slant: quiet || (t > SORRY.start && t < SORRY.end + 0.5) ? 0.5 : 0,
  };

  // Jack: on the bench, head low; nods at each thing Henry names; looks at Goldie; thinks; understands
  const badgeAt = [FOOD, HOME, FRIENDS, GOLDIE];
  const nod = Math.max(...[...badgeAt, NODDED].map((a) => bump(t, a + 0.15, a + 0.75)));
  const lookGoose = t > LOOKED.start + 0.2 && t < RICH.start + 0.6;
  const thinking = t > THOUGHT.start && t < UNDERSTOOD;
  const got = ramp(t, FINALLY + 0.4, UNDERSTOOD + 0.4);
  const head = t < WRONG.start - 0.2 ? 1 : t > MISTAKE.start && t < SAT ? 0.6 : 0;
  const sadPart = t < POINTED;
  const jack: Opts = {
    s: FARM_S.JACK,
    face: lookGoose || t > ONLY ? -1 : 1,
    seat: 1,
    newBoots: true,
    tilt: head * 10 + nod * 9,
    lean: head * 5,
    slant: sadPart ? 0.9 : thinking ? 0.3 : 0,
    expr: sadPart ? "sad" : got > 0.5 ? "smile" : thinking ? "flat" : undefined,
    happy: t > THANKFUL2 && t < ONE + 0.6 ? true : undefined,
    armL: thinking ? -30 : 18,
    elbowL: thinking ? -70 : -50,
    armR: thinking ? -30 : t > MISTAKE.start && t < MISTAKE.end ? undefined : t > LISTENED.start && t < LISTENED.end ? undefined : t > LEARN.start && t < LEARN.end ? undefined : 18,
    elbowR: thinking ? -70 : t > MISTAKE.start && t < MISTAKE.end ? undefined : t > LISTENED.start && t < LISTENED.end ? undefined : t > LEARN.start && t < LEARN.end ? undefined : -50,
    lookAt: head > 0.5 ? [0.3, 0.9] : nod > 0.05 ? [0.5, 0.2 + nod * 0.6] : lookGoose ? "GOLDIE" : thinking ? [0.4, -0.8] : t > ONLY ? "GOLDIE" : t > LATER.end ? "HENRY" : [0.3, 0.9],
  };

  // Goldie: peeks out of the barn door when Henry says her name; at the end she comes over to Jack
  const peek = ramp(t, GOLDIE - 0.6, GOLDIE + 0.1);
  const come = easeOut(ramp(t, ONLY - 0.2, ONLY + 2.2));
  const gx = DOOR[0] + (GOLDIE_END[0] - DOOR[0]) * come;
  const gy = DOOR[1] + (GOLDIE_END[1] - DOOR[1]) * come;
  const list: [Name, number, number, Opts][] = [
    ["JACK", JACK_AT[0], JACK_AT[1], jack],
    ["HENRY", hSit > 0.5 ? HENRY_SEAT[0] : h.x, HENRY_SEAT[1], henry],
  ];
  if (peek > 0)
    list.push([
      "GOLDIE",
      gx,
      gy,
      { s: FARM_S.GOLDIE * (0.9 + 0.1 * come), face: 1, walk: come > 0 && come < 1 ? 1 : 0, phase: t * 9, neck: -0.3 + clear * 0.4, droop: 0.4 * (1 - clear), lookAt: "JACK", happy: t > ONE ? true : undefined },
    ]);
  const cast = stage(t, list);

  // the replay of that night, in a thought bubble over Jack
  const replay = hold(t, TOLD - 0.25, TOLD + 0.1, FINISHED + 0.1, FINISHED + 0.4);
  const run = easeOut(ramp(t, TOLD + 0.9, FINISHED));
  const shake = t < TOLD + 1.1 ? Math.sin(t * 34) * 4 : 0;
  const mini = stage(t, [
    ["JACK", -70 + shake, 78, { s: 0.2, armL: 150, armR: 150, elbowL: 10, elbowR: 10, slant: -0.8, brow: 0.5, expr: "o", newBoots: true, auto: false, shadow: false, still: true }],
    ["GOLDIE", 10 + run * 160, 82, { s: 0.22, face: 1, walk: run > 0 && run < 1 ? 1 : 0, phase: t * 14, flap: 1, wide: 1, slant: 0.8, auto: false, shadow: false, still: true }],
  ]);

  // the badges Henry points to
  const badgeOut = 1 - ramp(t, CLEAR0 - 0.2, CLEAR0 + 0.3);
  const bs = badgeAt.map((a) => pop(t, a - 0.05, 0.35) * badgeOut * 0.85);
  const kids = stage(t, [
    ["EMMA", -62, 92, { s: 0.36, armR: 150 + Math.sin(t * 9) * 20, elbowR: 10, happy: true, auto: false }],
    ["NOAH", 0, 102, { s: 0.36, armR: 150 + Math.sin(t * 9 + 1) * 20, elbowR: 10, expr: "grin", auto: false }],
    ["LILY", 62, 92, { s: 0.36, face: -1, armR: 150 + Math.sin(t * 9 + 2) * 20, elbowR: 10, happy: true, auto: false }],
  ]);
  const goldieB = stage(t, [["GOLDIE", -12, 96, { s: 0.62, happy: true, flap: 0.3, auto: false, shadow: false }]]);

  // the one golden egg
  const eggThought = hold(t, HUNDREDS - 0.4, HUNDREDS - 0.1, END - 0.6, END + 0.5);
  const lone = pop(t, ONLY - 0.3, 0.4);
  const jackHead: Pt = [JACK_AT[0] + 8, JACK_AT[1] - (432 - 66) * FARM_S.JACK];
  const cloudX = (x0: number, k: number) => x0 + (x0 - 2150) * clear * 1.1 + Math.sin(t * 0.2 + k) * 20 + (t - START) * 4;

  return (
    <Farm
      t={t}
      cam={cam}
      sky={sky}
      fixed={1}
      rich={1}
      barnDoor={ramp(t, GOLDIE - 0.9, GOLDIE - 0.3)}
      behind={
        <g>
          {[
            [1300, 230, 1.1],
            [1850, 160, 1.3],
            [2450, 250, 1.2],
            [3000, 180, 1.1],
            [2150, 360, 0.8],
            [900, 300, 0.9],
          ].map(([x, y, s], i) => (
            <GreyCloud key={i} x={cloudX(x, i)} y={y} s={s} o={1 - clear} />
          ))}
        </g>
      }
      children={
        <>
          <g transform={`translate(${BX} ${BY}) scale(${BK}) translate(${-BX} ${-BY})`}>
            <Bench x={BX} y={BY} w={540} />
          </g>
          {/* warm glow of understanding behind Jack */}
          <defs>
            <radialGradient id="s12Glow">
              <stop offset="0" stopColor="#fff3a3" stopOpacity="0.85" />
              <stop offset="0.5" stopColor="#ffd84d" stopOpacity="0.35" />
              <stop offset="1" stopColor="#ffd84d" stopOpacity="0" />
            </radialGradient>
          </defs>
          {got > 0.01 && <circle cx={jackHead[0]} cy={jackHead[1] + 40} r={230 * (1 + Math.sin(t * 3) * 0.04)} fill="url(#s12Glow)" opacity={got * (1 - ramp(t, ONLY, ONLY + 1.5) * 0.5)} />}
          <Actors list={cast} t={t} />
          <Hearts x={jackHead[0]} y={jackHead[1] - 20} t={t} on={window4(t, THANKFUL - 0.1, THANKFUL + 0.3, THOUGHT.start, THOUGHT.start + 0.4) + window4(t, ONE, ONE + 0.4, END, END + 1)} />
          <Hearts x={gx + 40} y={gy - 190} t={t + 0.5} on={window4(t, THANKFUL, THANKFUL + 0.4, THOUGHT.start, THOUGHT.start + 0.4)} />
        </>
      }
      front={
        <g>
          {/* "Jack told him everything": that night, replayed */}
          <Thought x={2045} y={650} s={replay} w={330} h={220} tx={jackHead[0] - 30} ty={jackHead[1] - 60}>
            <clipPath id="s12Night">
              <ellipse rx={148} ry={92} />
            </clipPath>
            <g clipPath="url(#s12Night)">
              <rect x={-160} y={-100} width={320} height={200} fill="#24335e" />
              <circle cx={100} cy={-50} r={20} fill="#fff6c4" />
              <circle cx={-110} cy={-40} r={3} fill="#ffffff" />
              <circle cx={-40} cy={-70} r={2.5} fill="#ffffff" />
              <circle cx={40} cy={-60} r={3} fill="#ffffff" />
              <rect x={-160} y={70} width={320} height={40} fill="#4a4268" />
              <g transform="translate(-10 70) scale(0.22)">
                <NestBack x={0} y={0} dark={0.5} />
                <NestFront x={0} y={0} dark={0.5} />
              </g>
              {[0, 1, 2, 3].map((i) => {
                const u = ((t - TOLD) * 1.6 + i / 4) % 1;
                return <path key={i} d={`M${-40 + i * 22 + u * (i - 1.5) * 40} ${50 - u * 70 + u * u * 50} l10 -6`} stroke="#ddb34e" strokeWidth={3} strokeLinecap="round" opacity={t < TOLD + 1.2 ? 1 - u : 0} />;
              })}
              <Actors list={mini} t={t} />
            </g>
          </Thought>
          <Word x={HENRY_SEAT[0] + 10} y={HENRY_SEAT[1] - 300} s={quiet ? pop(t, QUIET - 0.3, 0.3) : 0} text="..." size={70} color="#ffffff" rot={0} />
          <Question x={jackHead[0] + 10} y={jackHead[1] - 70} s={hold(t, THIS - 0.1, THIS + 0.2, POINTED - 0.2, POINTED + 0.1) * 0.7} t={t} />
          {/* the light bulb, then the thought of one golden egg */}
          {[0, 1, 2].map((i) => (
            <circle key={i} cx={jackHead[0] - 40 + i * 40} cy={jackHead[1] - 90 - i * 12} r={9 * window4(t, THOUGHT.start + 0.6 + i * 0.4, THOUGHT.start + 0.9 + i * 0.4, UNDERSTOOD - 0.3, UNDERSTOOD)} fill="#ffffff" {...ol("#ffffff", 2)} />
          ))}
          <Bulb x={jackHead[0] + 20} y={jackHead[1] - 120} s={pop(t, UNDERSTOOD, 0.35) * (1 - ramp(t, NEVER - 0.3, NEVER)) * 0.6} t={t} />
          <Burst x={jackHead[0] + 20} y={jackHead[1] - 120} t={t} at={UNDERSTOOD} s={0.6} />
          <Thought x={1985} y={600} s={eggThought} w={330} h={220} tx={jackHead[0] - 40} ty={jackHead[1] - 50}>
            {new Array(14).fill(true).map((_, i) => {
              const k = pop(t, HUNDREDS - 0.1 + i * 0.04, 0.3) * (1 - ramp(t, EGGS + 0.3 + i * 0.03, EGGS + 0.6 + i * 0.03));
              const row = Math.floor(i / 5);
              const col = i % 5;
              return k > 0.01 ? (
                <g key={i} transform={`translate(${-104 + col * 52 + (row % 2) * 26} ${-20 + row * 50}) scale(${k * 0.55})`}>
                  <GoldenEgg />
                </g>
              ) : null;
            })}
            {lone > 0.01 && (
              <g transform={`translate(0 52) scale(${lone * 1.1})`}>
                <GoldenEgg glow={0.4 + ramp(t, THANKFUL2, THANKFUL2 + 0.6) * 0.6} rays={window4(t, THANKFUL2 - 0.2, THANKFUL2 + 0.4, END, END + 1) * 0.8} t={t} />
              </g>
            )}
            <Twinkles x={0} y={10} t={t} r={80} n={4} s={ramp(t, ONLY, ONLY + 0.5)} />
          </Thought>
          {[0, 1, 2].map((i) => (
            <Sparkle key={i} x={1985 - 60 + i * 60} y={560 - (i % 2) * 30} s={hold(t, EGGS + 0.4 + i * 0.1, EGGS + 0.6 + i * 0.1, ONLY - 0.4, ONLY) * 0.5} rot={t * 120} />
          ))}
        </g>
      }
      overlay={
        <>
          {/* grey, dull light that lifts as the sun comes out; then warm sunbeams from the top right */}
          <rect x={0} y={0} width={1920} height={1080} fill="#8a96a8" opacity={0.22 * (1 - clear)} style={{ mixBlendMode: "multiply" }} />
          <defs>
            <radialGradient id="s12Sun" cx="1" cy="0" r="1.1">
              <stop offset="0" stopColor="#fff2b8" stopOpacity="0.9" />
              <stop offset="0.4" stopColor="#ffd98a" stopOpacity="0.3" />
              <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
            </radialGradient>
          </defs>
          {clear > 0.01 && (
            <g opacity={clear}>
              <rect x={0} y={0} width={1920} height={1080} fill="url(#s12Sun)" style={{ mixBlendMode: "screen" }} />
              {new Array(6).fill(true).map((_, i) => (
                <path key={i} transform={`translate(1920 0) rotate(${100 + i * 13 + Math.sin(t * 0.6 + i) * 2})`} d="M0 0 L-40 1500 L40 1500Z" fill="#fff6c8" opacity={0.12} />
              ))}
            </g>
          )}
          {/* what Jack already had */}
          <Badge x={330} y={200} s={bs[0]} label="Food" color="#ffcf7a">
            <g transform="translate(0 -40) scale(0.8)">
              <VegBasket />
            </g>
          </Badge>
          <Badge x={750} y={200} s={bs[1]} label="Home" color="#9fd6ff">
            <g transform={`translate(0 92) scale(0.4) translate(${-SPOT.house} -790)`}>
              <House t={t} fixed={1} />
            </g>
          </Badge>
          <Badge x={1170} y={200} s={bs[2]} label="Friends" color="#c3a6ff">
            <Actors list={kids} t={t} />
          </Badge>
          <Badge x={1590} y={200} s={bs[3]} label="Goldie" color="#fff0a0">
            <Actors list={goldieB} t={t} />
          </Badge>
          {/* "how much gold you have" — a bag of gold that shrinks away */}
          <g transform={`translate(1600 230) scale(${pop(t, GOLD - 0.1, 0.3) * (1 - ramp(t, W(159, "Sometimes") - 0.3, W(159, "Sometimes"))) * 1.2})`}>
            <CoinBag />
          </g>
          <Twinkles x={1600} y={230} t={t} r={90} n={4} s={window4(t, GOLD, GOLD + 0.2, W(159, "Sometimes") - 0.4, W(159, "Sometimes"))} />
        </>
      }
    />
  );
};

export const S12_CUES: Cue[] = [
  c(START + 0.2, "tunnel-wind", 4, 0.2),
  c(W(146, "Henry"), "footsteps", 3.5, 0.45),
  c(W(146, "Henry") + 0.1, "pop-small", 0.5, 0.5),
  c(FOUND - 0.3, "whoosh-soft", 0.8, 0.45),
  c(WRONG.start - 0.2, "pop-small", 0.5, 0.4),
  c(W(148, "terrible"), "whoosh-soft", 0.8, 0.3),
  c(SAT, v("creak", 2), 1.1, 0.55),
  c(TOLD - 0.2, "pop"),
  c(TOLD + 0.2, "whoosh", 0.6, 0.35),
  c(TOLD + 1, "whoosh-soft", 0.8, 0.45),
  c(FINISHED + 0.2, "pop-small", 0.5, 0.5),
  c(QUIET, "crickets", 2, 0.3),
  c(SORRY.start - 0.1, "whoosh-soft", 0.7, 0.3),
  c(W(152, "mistakes"), "pop-small", 0.5, 0.5),
  c(IMPORTANT, "ding", 1.2, 0.45),
  c(THIS, "pop"),
  c(POINTED, "swipe", 0.5, 0.6),
  c(POINTED + 0.5, "whoosh-soft", 1, 0.4),
  c(LIFE, "heavenly-shimmer", 3, 0.35),
  ...each([FOOD, HOME, FRIENDS, GOLDIE], "pop", 0.6, 0.9),
  c(NODDED, "pop-small", 0.5, 0.5),
  c(FRIENDS + 0.2, "notification", 0.8, 0.25),
  c(GOLDIE - 0.9, v("creak", 2), 1.1, 0.5),
  c(W(158, "goose"), "ding", 1, 0.35),
  c(RICH.start, "heavenly-shimmer1", 4, 0.6),
  c(GOLD, "coins", 1.2, 0.4),
  c(W(159, "Sometimes"), "whoosh-soft", 0.8, 0.35),
  c(THANKFUL, "heavenly-shimmer2", 3, 0.5),
  c(W(160, "thought"), "clock-tick", 2.4, 0.35),
  c(W(160, "time"), "whoosh-soft", 0.9, 0.35),
  c(UNDERSTOOD, "ding", 1.5, 0.8),
  c(UNDERSTOOD + 0.05, "pop"),
  c(HUNDREDS, "coins", 1, 0.35),
  c(EGGS + 0.35, "pop-small", 0.5, 0.6),
  c(EGGS + 0.6, "pop-small", 0.5, 0.5),
  c(ONLY - 0.3, "pop"),
  c(THANKFUL2, "heavenly-shimmer", 3, 0.55),
  c(ONE, "pop-small", 0.5, 0.6),
  c(W(160, "day"), "ding", 1, 0.35),
];
