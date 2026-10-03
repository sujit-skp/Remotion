import React from "react";
import { Sparkle } from "../../GaneshRace/shapes";
import { ol } from "../cast";
import { Cue, c, v } from "../cues";
import { Burst, Coin, CoinBag, NameTag, Question, Thought, Twinkles, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, G, bump, ease, hold, mix, pop, ramp, track, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { FARM_S, Farm, SKY, SPOT } from "../world";
import { BigTractor, WallBit } from "./S6Again";
import { SceneProps } from "./S1Hook";

// 7. A Very Special Goose — Emma, Noah and Lily walk past the changed farm, wonder about treasure, run to the wall;
// Jack tells them his "little secret", Goldie waddles out ("A goose?"), the kids giggle, Jack only smiles.
const INTRO = L(66, "NARRATOR");
const WOW = L(67, "EMMA");
const TRACTOR_L = L(68, "NOAH");
const SHINY = W(68, "shiny");
const TREASURE = L(69, "LILY");
const RAN = W(70, "ran");
const HELLO = L(71, "EMMA");
const HI_KIDS = L(72, "JACK");
const HOW = L(73, "NOAH");
const SECRET = L(74, "JACK");
const A_SECRET = L(75, "KIDS");
const LEANED = W(76, "leaned");
const POINTED = W(76, "pointed");
const WHISPER = L(77, "JACK");
const GOLDIE_OUT = W(78, "Goldie");
const HONK = L(79, "GOLDIE");
const A_GOOSE = L(80, "LILY");
const VERY = L(81, "JACK");
const SPECIAL = W(81, "special");
const GIGGLED = W(82, "giggled");
const HOW_COULD = W(82, "goose", 0);
const RICH = W(82, "rich");
const BUT = W(82, "But");
const SMILED = W(82, "smiled");
const END = L(82).end + 0.5;

const TRACTOR_AT: [number, number] = [2350, 1000];
const POLISH_X = 2690;
const JACK_X = 1610;
const KID_DX = [0, 130, 260];
const KIDS: Name[] = ["EMMA", "NOAH", "LILY"];
const GOOSE_TO: [number, number] = [1840, 975];
// is one of the kids talking (then they look at each other, set by stage); else they watch Jack
const isKid = (t: number) => [L(71), L(73), L(75), L(80)].some((l) => t > l.start && t < l.end);

const TreasureChest: React.FC = () => (
  <g>
    <rect x={-70} y={-60} width={140} height={70} rx={10} fill="#b5733a" {...ol("#b5733a")} />
    <path d="M-70 -60 Q0 -120 70 -60Z" fill="#c98a4a" {...ol("#c98a4a")} />
    {[-50, 50].map((x) => (
      <rect key={x} x={x - 7} y={-96} width={14} height={106} fill={G.gold} {...ol(G.gold, 1.6)} />
    ))}
    <rect x={-14} y={-66} width={28} height={30} rx={6} fill={G.gold} {...ol(G.gold, 1.6)} />
    {[-40, -10, 22, 46].map((x, i) => (
      <circle key={x} cx={x} cy={-76 - (i % 2) * 14} r={14} fill={G.gold} {...ol(G.gold, 1.6)} />
    ))}
  </g>
);
const Rag: React.FC = () => <path d="M-22 -10 Q0 -26 22 -8 L18 20 Q0 10 -20 18Z" fill="#7fc6ff" {...ol("#7fc6ff", 2)} />;
// A tiny white goose for the "how could a goose…?" thought
const MiniGoose: React.FC = () => (
  <g>
    <ellipse cx={0} cy={-30} rx={46} ry={30} fill="#ffffff" {...ol("#e6e4ef", 2.4)} />
    <path d="M30 -44 Q40 -90 56 -96 Q70 -98 66 -80 Q50 -70 50 -40Z" fill="#ffffff" {...ol("#e6e4ef", 2.4)} />
    <path d="M64 -92 L84 -86 L64 -80Z" fill={G.bill} {...ol(G.bill, 1.6)} />
    <circle cx={58} cy={-90} r={3.5} fill="#3a2a2a" />
    <path d="M-8 -2 L-8 8 M10 -2 L10 8" stroke={G.bill} strokeWidth={5} strokeLinecap="round" />
  </g>
);

const CAM: [number, Cam][] = [
  [INTRO.start - 0.6, { x: 1680, y: 600, z: 1.25 }],
  [W(66, "farm") + 0.3, { x: 1280, y: 600, z: 1.3 }],
  [WOW.start + 0.4, { x: 1280, y: 600, z: 1.3 }],
  [W(67, "farm") + 0.2, { x: 900, y: 520, z: 0.64 }],
  [WOW.end, { x: 920, y: 520, z: 0.66 }],
  [TRACTOR_L.start + 0.6, { x: 1900, y: 640, z: 0.9 }],
  [SHINY - 0.4, { x: 2330, y: 700, z: 1.35 }],
  [TREASURE.start - 0.1, { x: 2330, y: 700, z: 1.38 }],
  [TREASURE.start + 0.5, { x: 1300, y: 580, z: 1.5 }],
  [RAN, { x: 1350, y: 600, z: 1.4 }],
  [HELLO.start + 0.3, { x: 1900, y: 650, z: 0.9 }],
  [HI_KIDS.start + 0.2, { x: 1420, y: 640, z: 1.45 }],
  [SECRET.start, { x: 1440, y: 630, z: 1.55 }],
  [LEANED - 0.2, { x: 1430, y: 610, z: 1.85 }],
  [POINTED - 0.3, { x: 1430, y: 610, z: 1.85 }],
  [POINTED + 0.4, { x: 1700, y: 620, z: 1.15 }],
  [WHISPER.start - 0.1, { x: 1450, y: 600, z: 1.9 }],
  [L(78).start + 0.3, { x: 1500, y: 620, z: 1.6 }],
  [GOLDIE_OUT, { x: 1650, y: 640, z: 1.2 }],
  [VERY.start + 0.3, { x: 1560, y: 650, z: 1.35 }],
  [GIGGLED - 0.2, { x: 1350, y: 600, z: 1.55 }],
  [HOW_COULD, { x: 1360, y: 540, z: 1.3 }],
  [BUT - 0.1, { x: 1400, y: 560, z: 1.25 }],
  [SMILED, { x: JACK_X + 20, y: 700, z: 2.4 }],
  [END, { x: JACK_X + 20, y: 700, z: 2.5 }],
];

export const S7Special: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.7);

  // Jack: polishing the tractor, jogs over when Emma calls, tells the secret, points at the barn
  const jw = walker(t, [
    [HELLO.start + 0.5, POLISH_X],
    [HI_KIDS.start + 0.3, JACK_X],
  ]);
  const jy = track(t, [
    [HELLO.start + 0.5, 1000],
    [HI_KIDS.start + 0.3, 965],
  ]);
  // the kids: walk along the lane behind the wall (right → left), then run up to the wall and lean on it
  const lane = walker(t, [
    [INTRO.start - 0.6, 1900],
    [W(66, "farm") + 0.3, 1080],
  ]);
  const runU = ease(ramp(t, RAN - 0.1, RAN + 0.9));
  const running = runU > 0 && runU < 1;
  const atWall = runU >= 1;
  const lookTractor = t > TRACTOR_L.start - 0.2 && t < TREASURE.start + 0.6;
  const giggle = t > GIGGLED - 0.1 && t < HOW_COULD;
  const lean = hold(t, LEANED - 0.1, LEANED + 0.4, POINTED - 0.2, POINTED + 0.2);
  const pointing = t > POINTED - 0.1 && t < WHISPER.start - 0.1;
  const goose = t > GOLDIE_OUT - 0.3;
  const kidList: [Name, number, number, Opts][] = KIDS.map((name, i) => {
    const x = mix(lane.x + KID_DX[i], 1150 + KID_DX[i], runU);
    const y = mix(775, 800, runU);
    const s = mix(0.5, FARM_S[name], runU);
    const hop = (running ? Math.abs(Math.sin((t - RAN) * 10 + i)) * 26 : 0) + (giggle ? Math.abs(Math.sin((t - GIGGLED) * 9 + i * 1.3)) * 22 : 0) + bump(t, A_SECRET.start + i * 0.08, A_SECRET.start + 0.4 + i * 0.08) * 24;
    const faceKid = t < TRACTOR_L.start - 0.2 ? (lane.walk > 0.1 ? -1 : 1) : 1;
    const o: Opts = {
      s,
      shadow: false,
      face: faceKid,
      walk: running ? 1 : lane.walk,
      phase: running ? t * 14 : lane.phase,
      hop,
      lean: lean * 14 + (running ? 8 : 0),
      armL: atWall && !giggle ? 55 : undefined,
      armR: name === "NOAH" && lookTractor && t < TRACTOR_L.end ? 95 : name === "EMMA" && t > HELLO.start && t < HELLO.end ? 150 + Math.sin(t * 12) * 20 : atWall && !giggle ? 55 : undefined,
      elbowL: atWall && !giggle ? 50 : undefined,
      elbowR: atWall && !giggle && !(name === "EMMA" && t > HELLO.start && t < HELLO.end) ? 50 : undefined,
      happy: giggle && Math.sin(t * 9 + i) > -0.3 ? true : undefined,
      wide: t > A_SECRET.start && t < A_SECRET.end + 0.6 ? 0.8 : t > SHINY && t < SHINY + 0.8 ? 0.6 : undefined,
      tilt: name === "LILY" && t > A_GOOSE.start && t < A_GOOSE.end + 0.6 ? -14 : undefined,
      lookAt: lookTractor ? { at: [TRACTOR_AT[0], 800] } : pointing ? { at: [SPOT.barn, 640] } : t > L(78).start && t < HONK.end + 0.3 ? { at: [GOOSE_TO[0], GOOSE_TO[1] - 120] } : t > W(67, "Jack's") && t < WOW.end ? [0.3, -0.5] : t > HELLO.start + 0.3 && !isKid(t) ? { at: [jw.x, jy - 220] } : undefined,
    };
    return [name, x, y, o];
  });
  const kids = stage(t, kidList);
  const kx = (i: number) => kidList[i][1];
  const ky = (i: number) => kidList[i][2];

  const polishing = t < HELLO.start + 0.4;
  const waving = t > HI_KIDS.start - 0.1 && t < HI_KIDS.end + 0.2;
  const whisper = t > WHISPER.start - 0.2 && t < WHISPER.end + 0.2;
  const present = t > VERY.start && t < VERY.end + 0.3;
  const smile = t > BUT;
  const jackFace = polishing ? -1 : pointing || present ? 1 : jw.walk > 0.1 ? jw.face : -1;
  const goU = ease(ramp(t, GOLDIE_OUT - 0.2, L(78).end));
  const gx = mix(SPOT.barn, GOOSE_TO[0], goU);
  const gy = mix(880, GOOSE_TO[1], goU);
  const cast = stage(t, [
    [
      "JACK",
      jw.x,
      jy,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: jackFace,
        walk: jw.walk,
        phase: jw.phase,
        hop: jw.walk * Math.abs(Math.sin(jw.phase)) * 10,
        armR: polishing ? 80 + Math.sin(t * 7) * 22 : waving ? 150 + Math.sin(t * 12) * 18 : pointing ? 100 : whisper ? -20 : present ? 70 : undefined,
        elbowR: polishing ? 20 : pointing ? 4 : whisper ? -120 : present ? 10 : undefined,
        holdR: polishing ? <Rag /> : undefined,
        lean: whisper ? 10 : t > SECRET.start && t < SECRET.end ? 6 : polishing ? 8 : 0,
        tilt: t > SECRET.start && t < SECRET.end ? -8 : undefined,
        happy: (t > HI_KIDS.start && t < HI_KIDS.end) || (smile && t > SMILED - 0.2) ? true : undefined,
        brow: smile ? 0.5 : undefined,
        lookAt: polishing ? { at: [TRACTOR_AT[0] + 200, 800] } : pointing ? { at: [SPOT.barn, 640] } : present ? "GOLDIE" : smile ? "cam" : t > L(78).start && t < HONK.end + 0.3 ? "GOLDIE" : t > HELLO.start + 0.4 ? { at: [kx(1), ky(1) - 140] } : undefined,
      },
    ],
    ...(goose
      ? ([
          [
            "GOLDIE",
            gx,
            gy,
            {
              s: FARM_S.GOLDIE,
              face: goU < 1 ? -1 : -1,
              walk: goU > 0 && goU < 1 ? 1 : 0,
              phase: t * 9,
              puff: hold(t, SPECIAL - 0.2, SPECIAL + 0.2, VERY.end + 0.4, VERY.end + 0.8),
              happy: present || smile ? true : undefined,
              lookAt: smile ? "cam" : undefined,
            },
          ],
        ] satisfies [Name, number, number, Opts][])
      : []),
  ]);

  const tagS = (at: number) => hold(t, at - 0.1, at + 0.25, WOW.start + 0.2, WOW.start + 0.5);
  const headY = (i: number) => ky(i) - 300 * (kidList[i][3].s ?? 0.55) - 70;

  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.day}
      fixed={1}
      rich={1}
      tractor={false}
      barnDoor={hold(t, GOLDIE_OUT - 0.8, GOLDIE_OUT - 0.3, END, END + 1)}
      behind={
        <g>
          <Actors list={kids} t={t} />
          <WallBit x0={950} x1={1950} />
        </g>
      }
      children={
        <>
          <BigTractor t={t} x={TRACTOR_AT[0]} y={TRACTOR_AT[1]} />
          <Twinkles x={TRACTOR_AT[0]} y={TRACTOR_AT[1] - 260} t={t} r={220} n={5} s={hold(t, SHINY - 0.3, SHINY + 0.1, TREASURE.start, TREASURE.start + 0.3)} />
          <Sparkle x={TRACTOR_AT[0] + 150} y={TRACTOR_AT[1] - 200} s={hold(t, SHINY - 0.2, SHINY + 0.1, TREASURE.start, TREASURE.start + 0.3)} rot={t * 140} />
          <Burst x={TRACTOR_AT[0] - 40} y={TRACTOR_AT[1] - 300} t={t} at={SHINY} s={1} />
          {polishing && <Twinkles x={POLISH_X - 80} y={TRACTOR_AT[1] - 160} t={t} r={60} n={3} s={0.6} />}
          <Actors list={cast} t={t} />
          <Twinkles x={gx} y={gy - 120} t={t} r={110} n={5} s={hold(t, SPECIAL - 0.3, SPECIAL, VERY.end + 0.3, VERY.end + 0.7)} />
          <Sparkle x={jw.x + 50} y={jy - 270} s={window4(t, SMILED - 0.1, SMILED + 0.15, END, END + 0.5) * 0.9} rot={t * 160} />
        </>
      }
      front={
        <g>
          {KIDS.map((n, i) => (
            <NameTag key={n} x={kx(i)} y={headY(i) - 30 - i * 14} s={tagS(W(66, ["Emma", "Noah", "Lily"][i]))} text={["Emma", "Noah", "Lily"][i]} color={["#ffc0cf", "#bfe3ff", "#d9cbff"][i]} />
          ))}
          <Word x={kx(0) + 20} y={headY(0)} s={pop(t, WOW.start, 0.3) * (1 - ramp(t, W(67, "farm"), W(67, "farm") + 0.3))} text="Wow!" size={60} color="#ff8fa8" rot={-8} />
          {/* "Do you think Jack found a treasure?" */}
          <Thought x={kx(2) + 120} y={headY(2) - 170} s={hold(t, W(69, "found") - 0.2, W(69, "found") + 0.2, RAN - 0.4, RAN)} w={280} h={190} tx={kx(2) + 20} ty={headY(2) + 30}>
            <g transform="translate(0 50) scale(0.95)">
              <TreasureChest />
            </g>
            <text x={100} y={-30} fontFamily={FONT} fontWeight={800} fontSize={64} fill="#ffcf3f" stroke="#c9963a" strokeWidth={3} paintOrder="stroke" textAnchor="middle">
              ?
            </text>
          </Thought>
          <Word x={jw.x + 10} y={jy - 330} s={pop(t, HI_KIDS.start, 0.3) * (1 - ramp(t, HOW.start, HOW.start + 0.3))} text="Hello, kids!" size={46} color="#fff6c0" rot={-4} />
          <Word x={kx(1)} y={headY(1) - 40} s={pop(t, A_SECRET.start, 0.3) * (1 - ramp(t, A_SECRET.end + 0.4, A_SECRET.end + 0.7))} text="A secret?" size={54} color="#ffd23f" rot={-6} />
          <Word x={jw.x - 30} y={jy - 320} s={pop(t, WHISPER.start, 0.3) * (1 - ramp(t, WHISPER.end, WHISPER.end + 0.3))} text="psst…" size={40} color="#ffffff" rot={6} />
          <Word x={gx + 20} y={gy - 190} s={pop(t, HONK.start, 0.3) * (1 - ramp(t, HONK.end + 0.4, HONK.end + 0.7))} text="Honk!" size={56} color="#fff6c0" rot={8} />
          <Question x={kx(2) + 10} y={headY(2) - 10} s={hold(t, A_GOOSE.start, A_GOOSE.start + 0.25, VERY.start + 0.5, VERY.start + 0.8) * 0.6} t={t} />
          {[0, 1, 2].map((i) => (
            <Word key={i} x={kx(i) + (i - 1) * 20} y={headY(i) - 10 - (i % 2) * 30} s={pop(t, GIGGLED + i * 0.18, 0.3) * (1 - ramp(t, HOW_COULD - 0.3, HOW_COULD))} text={i === 1 ? "hee hee!" : "hee!"} size={40} color={["#ff8fa8", "#7fd3ff", "#c9b3ff"][i]} rot={(i - 1) * 10} />
          ))}
          {/* "How could a goose make anyone rich?" */}
          <Thought x={kx(1)} y={headY(1) - 200} s={hold(t, HOW_COULD - 0.1, HOW_COULD + 0.3, BUT - 0.3, BUT + 0.1)} w={420} h={210} tx={kx(1)} ty={headY(1) + 20}>
            <g transform="translate(-120 40) scale(1.1)">
              <MiniGoose />
            </g>
            <text x={10} y={10} fontFamily={FONT} fontWeight={800} fontSize={70} fill="#5a3a22" textAnchor="middle">
              →
            </text>
            <g transform={`translate(120 ${10}) scale(${0.6 + pop(t, RICH, 0.3) * 0.2})`}>
              <CoinBag s={1} />
            </g>
            <g transform="translate(70 -50) scale(0.6)">
              <Coin s={1} spin={t * 4} />
            </g>
            <text x={170} y={-40} fontFamily={FONT} fontWeight={800} fontSize={70} fill="#ff6b6b" stroke="#c94545" strokeWidth={3} paintOrder="stroke" textAnchor="middle">
              ?
            </text>
          </Thought>
        </g>
      }
    />
  );
};

export const S7_CUES: Cue[] = [
  c(INTRO.start, "footsteps", 4.5, 0.55),
  c(W(66, "Emma"), "pop-small", 0.8),
  c(W(66, "Noah"), "pop-small", 0.8),
  c(W(66, "Lily"), "pop-small", 0.8),
  c(WOW.start, "boing", 1, 0.6),
  c(W(67, "farm"), "whoosh", 1.2),
  c(W(67, "different") + 0.3, v("cluck", 2), 1.2, 0.6),
  c(TRACTOR_L.start + 0.3, "whoosh-soft", 1),
  c(SHINY, v("heavenly-shimmer", 3), 2),
  c(TREASURE.start + 0.5, "swipe", 0.8),
  c(W(69, "treasure"), "coins", 1.5, 0.7),
  c(RAN, "footsteps", 1.6),
  c(HELLO.start + 0.5, "footsteps", 2.2, 0.8),
  c(HI_KIDS.start + 0.3, "pop-small", 0.8),
  c(HOW.start + 0.3, "cash-register", 1.4, 0.5),
  c(W(74, "secret"), "ding", 1.2),
  c(A_SECRET.start, "boing", 1),
  c(LEANED, "whoosh-soft", 1),
  c(POINTED, "swipe", 0.8),
  c(WHISPER.start + 0.2, "pop-small", 0.8, 0.5),
  c(GOLDIE_OUT - 0.8, v("creak", 2), 1.5),
  c(W(78, "waddled"), "footsteps", 1.4, 0.5),
  c(A_GOOSE.start, "pop", 0.8),
  c(SPECIAL, v("heavenly-shimmer", 3), 2),
  c(GIGGLED, "boing", 1),
  c(GIGGLED + 0.4, "pop-small", 0.8),
  c(HOW_COULD, "swipe", 0.8),
  c(RICH, "coins", 1.2, 0.6),
  c(SMILED, "ding", 1.5),
];
