import React from "react";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { BigSign, Bird, Burst, DropFall, Hearts, Puppy, Sign, Sparkles, Toothbrush, WaterDrop, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, useView } from "../stage";
import { FEAT, P, bump, clamp01, ease, hold, mix, ol, pop, ramp } from "../theme";
import { L, Name, W, WE } from "../timing";
import { Bathroom, LollyTree, MIRROR, SINK, SPOT, Town } from "../town";
import { SceneProps } from "./types";

// 16. Wally's Message — bedtime in the bathroom: Emma turns off the tap, drip… drip, Wally appears in the mirror, "Water belongs
// to all of us" (icons pop beside the mirror), three tiny signs, the giant EVERY DROP COUNTS sign, three shouts, then the whole
// town shouts it from its lit windows.
const BED = L(320, "NARRATOR");
const BRUSHED = W(320, "brushed");
const TURNED = W(320, "turned");
const OFF = W(320, "off");
const REM1 = L(321, "MAX");
const REM2 = L(322, "EMMA");
const SUDDEN = L(323, "NARRATOR");
const DRIP1 = W(323, "drip");
const FROZE = W(323, "froze");
const DRIP2 = W(323, "drip", 1);
const APPEAR = W(324, "appeared");
const EYES = W(324, "eyes");
const SMILE = W(324, "smile");
const ITWAS = W(324, "Wally");
const HI = L(325, "WALLY");
const MAXW = L(326, "MAX");
const BELONG = L(333, "WALLY");
const ICON_T = [W(333, "people"), W(333, "animals"), W(333, "trees"), W(333, "flowers"), W(333, "birds")];
const EVERYTHING = W(333, "everything");
const WHATDO = L(334, "EMMA");
const SIGNS = L(335, "NARRATOR");
const SIGN_T = [W(335, "sign"), W(335, "sign", 1), W(335, "another", 1) + 0.2];
const SIGN_READ = [W(335, "save"), W(335, "waste") - 0.25, W(335, "keep")];
const BIGGEST = W(336, "biggest");
const EDC = W(336, "every");
const SHOUT = [L(337, "MAX"), L(338, "EMMA"), L(339, "WALLY")];
const TOWN_LINE = L(340, "NARRATOR");
const TOWN_SHOUT = L(341, "TOWN");
const CUT = TOWN_LINE.start - 0.08;

const STOOL = { x: 830, top: 800 };
const EMMA_AT: [number, number] = [STOOL.x, STOOL.top];
const MAX_AT: [number, number] = [1205, 990];
const WALLY_AT: [number, number] = [1000, 498];
const SPOUT = SINK.spout;

// ---------------------------------------------------------------- little local pieces
// A tall two-step stool so Emma can reach the tap (origin at the top step's centre)
const Stool: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => {
  const a = "#2ed3c6";
  const b = "#ff8fc7";
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((k) => (
        <path key={k} d={`M${k * 58} 6 L${k * 74} 190 L${k * 54} 190 L${k * 42} 6Z`} fill={a} {...ol(a)} />
      ))}
      <rect x={-72} y={88} width={144} height={18} rx={8} fill={b} {...ol(b)} />
      <rect x={-80} y={-8} width={160} height={24} rx={10} fill={b} {...ol(b)} />
      <circle cx={-40} cy={4} r={5} fill="#ffffff" opacity={0.8} />
      <circle cx={0} cy={4} r={5} fill="#ffffff" opacity={0.8} />
      <circle cx={40} cy={4} r={5} fill="#ffffff" opacity={0.8} />
    </g>
  );
};

// A round full-colour medallion for "people, animals, trees, flowers, birds" (origin at its centre, r ≈ 70)
const Medal: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly ring: string; readonly t: number; readonly children: React.ReactNode }> = ({ x, y, s, ring, t, children }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 2.4 + x) * 5}) scale(${s})`}>
      <circle r={74} fill={ring} {...ol(ring, 3)} />
      <circle r={62} fill="#ffffff" {...ol("#ffffff", 2)} />
      {children}
    </g>
  );
const MedalArt = important(Medal);

const Face: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly skin: string; readonly hair: string; readonly bunches?: boolean }> = ({ x, y, r, skin, hair, bunches }) => (
  <g transform={`translate(${x} ${y})`}>
    {bunches && [-1, 1].map((k) => <circle key={k} cx={k * r * 1.05} cy={-r * 0.3} r={r * 0.45} fill={hair} {...ol(hair, 2)} />)}
    <circle r={r} fill={skin} {...ol(skin, 2)} />
    <path d={`M${-r} ${-r * 0.1} Q${-r} ${-r * 1.15} 0 ${-r * 1.05} Q${r} ${-r * 1.15} ${r} ${-r * 0.1} Q${r * 0.4} ${-r * 0.6} ${-r} ${-r * 0.1}Z`} fill={hair} {...ol(hair, 2)} />
    <circle cx={-r * 0.35} cy={r * 0.1} r={r * 0.12} fill={FEAT} />
    <circle cx={r * 0.35} cy={r * 0.1} r={r * 0.12} fill={FEAT} />
    <path d={`M${-r * 0.3} ${r * 0.42} Q0 ${r * 0.7} ${r * 0.3} ${r * 0.42}`} stroke={FEAT} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <circle cx={-r * 0.6} cy={r * 0.35} r={r * 0.14} fill={P.cheek} opacity={0.7} />
    <circle cx={r * 0.6} cy={r * 0.35} r={r * 0.14} fill={P.cheek} opacity={0.7} />
  </g>
);

const FlowerIcon: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t * 2) * 6} 0 40)`}>
    <path d="M0 40 Q-4 10 0 -4" stroke="#3fbf5a" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M0 26 Q-24 14 -28 28 Q-14 38 0 30Z" fill="#5fd65a" {...ol("#5fd65a", 2)} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <circle key={i} cx={Math.cos((i / 6) * Math.PI * 2) * 18} cy={-14 + Math.sin((i / 6) * Math.PI * 2) * 18} r={13} fill="#ff6fb1" {...ol("#ff6fb1", 2)} />
    ))}
    <circle cy={-14} r={12} fill="#ffd23f" {...ol("#ffd23f", 2)} />
  </g>
);

const HeartDrop: React.FC<{ readonly t: number }> = ({ t }) => {
  const k = 1 + Math.sin(t * 6) * 0.06;
  return (
    <g transform={`scale(${k})`}>
      <path d="M0 34 C-50 2 -46 -40 -18 -40 C-6 -40 0 -30 0 -22 C0 -30 6 -40 18 -40 C46 -40 50 2 0 34Z" fill="#ff5c8a" {...ol("#ff5c8a", 2.4)} />
      <WaterDrop y={-4} r={13} face color={P.water} />
    </g>
  );
};

// The rainbow that arcs over everything on "and everything that lives"
const Rainbow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly u: number }> = ({ x, y, r, u }) => {
  if (u <= 0.01) return null;
  const cols = ["#ff5c5c", "#ff9f43", "#ffd23f", "#5fe08a", "#38b6ff", "#b47cff"];
  const a = Math.PI * clamp01(u);
  return (
    <g opacity={0.85}>
      {cols.map((col, i) => {
        const rr = r - i * 20;
        const ex = x - Math.cos(a) * rr;
        const ey = y - Math.sin(a) * rr;
        return <path key={i} d={`M${x - rr} ${y} A${rr} ${rr} 0 0 1 ${ex} ${ey}`} stroke={col} strokeWidth={20} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- the bathroom
const CAM: [number, Cam][] = [
  [BED.start - 0.6, { x: 1000, y: 600, z: 1.0 }],
  [BRUSHED - 0.3, { x: 960, y: 620, z: 1.22 }],
  [OFF + 0.2, { x: 940, y: 600, z: 1.3 }],
  [REM1.start, { x: 1020, y: 610, z: 1.22 }],
  [SUDDEN.start, { x: 990, y: 600, z: 1.28 }],
  [FROZE, { x: 990, y: 560, z: 1.45 }],
  [DRIP2 - 0.5, { x: 1000, y: 480, z: 1.5 }],
  [APPEAR + 0.2, { x: 1000, y: 470, z: 1.5 }],
  [HI.start, { x: 1000, y: 470, z: 1.45 }],
  [BELONG.start, { x: 1000, y: 470, z: 1.42 }],
  [ICON_T[0] - 0.4, { x: 1000, y: 410, z: 1.3 }],
  [WHATDO.end, { x: 1000, y: 410, z: 1.32 }],
  [SIGN_T[0] - 0.3, { x: 1000, y: 415, z: 1.6 }],
  [BIGGEST - 0.4, { x: 1000, y: 420, z: 1.62 }],
  [BIGGEST + 0.4, { x: 1000, y: 520, z: 0.95 }],
  [SHOUT[0].start, { x: 1040, y: 520, z: 1.0 }],
  [SHOUT[1].start, { x: 960, y: 520, z: 1.02 }],
  [SHOUT[2].start, { x: 1000, y: 500, z: 1.05 }],
  [CUT, { x: 1000, y: 520, z: 1.0 }],
];

const ICONS: { x: number; y: number; ring: string }[] = [
  { x: 610, y: 220, ring: "#ffb84d" },
  { x: 570, y: 420, ring: "#ff7aa8" },
  { x: 1390, y: 220, ring: "#5fd65a" },
  { x: 1430, y: 420, ring: "#b47cff" },
];

const BathShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const tapOff = ease(ramp(t, TURNED, OFF + 0.15));
  const flow = 1 - tapOff;
  const brushing = t < TURNED - 0.15 || (t > REM2.end && t < SUDDEN.start);
  const reach = hold(t, TURNED - 0.25, TURNED + 0.05, OFF + 0.3, OFF + 0.7);
  const frozen = hold(t, FROZE - 0.15, FROZE + 0.1, APPEAR + 0.2, APPEAR + 0.6);
  const wallyIn = ease(ramp(t, APPEAR - 0.3, APPEAR + 0.5));
  const signPhase = t > SIGN_T[0] - 0.4 && t < BIGGEST + 0.2;
  const shouting = (k: number) => t > SHOUT[k].start - 0.1 && t < SHOUT[k].end + 0.2;
  const mirrorPt: [number, number] = [WALLY_AT[0], WALLY_AT[1] - 80];
  const atMirror = t > DRIP2 - 0.6 && t < CUT;
  const brushWig = Math.sin(t * 24) * 7;

  const list: [Name, number, number, Opts][] = [
    [
      "EMMA",
      EMMA_AT[0],
      EMMA_AT[1],
      {
        outfit: "pj",
        face: 1,
        foam: hold(t, BRUSHED, BRUSHED + 0.4, REM2.end, REM2.end + 0.6) * 0.7,
        armR: reach > 0.01 ? mix(120, 128, reach) : brushing ? 120 + brushWig : shouting(1) ? 165 : undefined,
        elbowR: reach > 0.01 ? mix(125, 0, reach) : brushing ? 125 : shouting(1) ? 10 : undefined,
        armL: frozen > 0.1 ? 4 : shouting(1) ? 150 : undefined,
        holdR: <Toothbrush rot={brushing && reach < 0.3 ? 196 + brushWig * 0.6 : 250} s={0.72} t={t} foam={0.4} color="#ff5fa2" />,
        wide: frozen,
        big: hold(t, EYES - 0.2, EYES + 0.2, SMILE + 0.4, SMILE + 0.8) * 0.6,
        expr: frozen > 0.4 ? "o" : undefined,
        happy: t > ITWAS && t < HI.end + 0.6 ? true : undefined,
        lookAt: atMirror ? { at: mirrorPt } : t > DRIP1 - 0.2 && t < DRIP2 - 0.6 ? { at: [SPOUT[0], SPOUT[1] + 40] } : t < TURNED + 0.6 ? { at: [SPOUT[0], SPOUT[1]] } : undefined,
      },
    ],
    [
      "MAX",
      MAX_AT[0],
      MAX_AT[1],
      {
        outfit: "pj",
        face: -1,
        holdR: t < SUDDEN.start ? <Toothbrush rot={-70} s={0.75} t={t} color="#3fa9ff" /> : undefined,
        armR: t < SUDDEN.start && !(t > REM1.start && t < REM1.end) ? 40 : shouting(0) ? 165 : undefined,
        elbowR: t < SUDDEN.start && !(t > REM1.start && t < REM1.end) ? 60 : shouting(0) ? 10 : undefined,
        armL: frozen > 0.1 ? 4 : shouting(0) ? 150 : undefined,
        wide: frozen,
        big: hold(t, EYES - 0.2, EYES + 0.2, SMILE + 0.4, SMILE + 0.8) * 0.6,
        expr: frozen > 0.4 ? "o" : undefined,
        hop: t > MAXW.start && t < MAXW.end + 0.3 ? bump(t, MAXW.start, MAXW.start + 0.4) * 30 : undefined,
        happy: t > ITWAS && t < HI.end + 0.6 ? true : undefined,
        lookAt: atMirror ? { at: mirrorPt } : t > DRIP1 - 0.2 && t < DRIP2 - 0.6 ? { at: [SPOUT[0], SPOUT[1] + 40] } : t < REM1.start ? "EMMA" : undefined,
      },
    ],
    [
      "WALLY",
      WALLY_AT[0],
      WALLY_AT[1],
      {
        s: 0.9 * wallyIn,
        glow: 0.5 + 0.5 * ramp(t, ITWAS - 0.2, ITWAS + 0.3),
        armL: signPhase ? 160 : t > HI.start && t < HI.end + 0.5 ? 140 : undefined,
        armR: signPhase ? 160 : t > HI.start - 0.1 && t < HI.end + 0.8 ? 120 + Math.sin(t * 14) * 25 : shouting(2) ? 165 : undefined,
        elbowL: signPhase ? 0 : undefined,
        elbowR: signPhase ? 0 : undefined,
        happy: t > SMILE && t < HI.start ? true : undefined,
        big: hold(t, EYES - 0.1, EYES + 0.2, EYES + 0.9, EYES + 1.2) * 0.5,
        lookAt: t < WHATDO.end ? undefined : "cam",
      },
    ],
  ];
  const cast = stage(t, list);

  // the three tiny signs, one after another
  const signs = [
    { text: "SAVE WATER", color: "#ffd23f", tc: "#1f86e0" },
    { text: "DON'T WASTE IT", color: "#ff6fb1", tc: "#7a2fd0" },
    { text: "KEEP IT CLEAN", color: "#5fe08a", tc: "#1f86e0" },
  ];
  const signNode = signs.map((sg, i) => {
    const on = pop(t, SIGN_T[i], 0.45) * (1 - ease(ramp(t, (SIGN_T[i + 1] ?? BIGGEST) - 0.2, (SIGN_T[i + 1] ?? BIGGEST) + 0.05)));
    if (on <= 0.01) return null;
    const read = bump(t, SIGN_READ[i], SIGN_READ[i] + 0.4);
    return <Sign key={i} x={WALLY_AT[0]} y={WALLY_AT[1] - 100} s={0.55 * on * (1 + read * 0.08)} t={t} text={sg.text} color={sg.color} textColor={sg.tc} rot={(1 - on) * -20} />;
  });

  // the big sign drops in from the top of the frame on "biggest"
  const bigU = clamp01(ramp(t, BIGGEST - 0.1, BIGGEST + 0.55));
  const bigY = mix(-420, 0, ease(bigU)) + bump(t, BIGGEST + 0.45, BIGGEST + 0.75) * 14;
  const bigPulse = 1 + bump(t, EDC, EDC + 0.5) * 0.05 + (SHOUT.some((l) => t > l.start && t < l.start + 0.4) ? 0.025 : 0);

  return (
    <Bathroom
      t={t}
      cam={cam}
      night={1}
      tap={flow}
      turn={tapOff * 90}
      shine={hold(t, OFF, OFF + 0.2, OFF + 1, OFF + 1.4)}
      mirror={
        <g>
          {/* a drop runs down the glass on the second "drip" … and becomes Wally */}
          {t > DRIP2 - 0.8 && t < APPEAR + 0.2 && (
            <WaterDrop x={WALLY_AT[0] + Math.sin(t * 3) * 4} y={mix(190, 420, ease(ramp(t, DRIP2 - 0.8, DRIP2 + 0.3)))} r={mix(14, 22, ramp(t, W(324, "drop"), APPEAR))} color={P.wally} />
          )}
          {wallyIn > 0.01 && <Sparkles x={WALLY_AT[0]} y={WALLY_AT[1] - 90} t={t} r={140} n={7} on={wallyIn} color="#ffffff" />}
          {signPhase && signNode}
          <Actors list={cast} t={t} only={(a) => a.name === "WALLY"} />
          <Burst x={WALLY_AT[0]} y={WALLY_AT[1] - 90} t={t} at={APPEAR} s={1.1} color="#bdf0ff" />
          <Burst x={WALLY_AT[0]} y={WALLY_AT[1] - 90} t={t} at={ITWAS} s={1.3} />
        </g>
      }
      behind={
        <g>
          {/* the plip from the tap on the first "drip" */}
          <DropFall x={SPOUT[0]} y0={SPOUT[1] - 4} y1={SINK.rim + 10} t={t} t0={DRIP1 - 0.1} t1={DRIP1 + 0.18} hang={0.7} />
        </g>
      }
      children={
        <g>
          <Stool x={STOOL.x} y={STOOL.top} />
          <Actors list={cast} t={t} only={(a) => a.name !== "WALLY"} />
        </g>
      }
      front={
        <g>
          {/* people, animals, trees, flowers, birds… */}
          <MedalArt x={ICONS[0].x} y={ICONS[0].y} s={pop(t, ICON_T[0], 0.4) * (1 - ramp(t, WHATDO.end, WHATDO.end + 0.4))} ring={ICONS[0].ring} t={t}>
            <Face x={-22} y={4} r={24} skin="#e9ad84" hair="#4a2a1c" />
            <Face x={24} y={10} r={21} skin="#c98a5e" hair="#2f1a12" bunches />
          </MedalArt>
          <MedalArt x={ICONS[1].x} y={ICONS[1].y} s={pop(t, ICON_T[1], 0.4) * (1 - ramp(t, WHATDO.end, WHATDO.end + 0.4))} ring={ICONS[1].ring} t={t}>
            <Puppy x={-6} y={34} s={0.55} t={t} wag={1} happy />
          </MedalArt>
          <MedalArt x={ICONS[2].x} y={ICONS[2].y} s={pop(t, ICON_T[2], 0.4) * (1 - ramp(t, WHATDO.end, WHATDO.end + 0.4))} ring={ICONS[2].ring} t={t}>
            <LollyTree x={0} y={46} s={0.38} t={t} seed={1} />
          </MedalArt>
          <MedalArt x={ICONS[3].x} y={ICONS[3].y} s={pop(t, ICON_T[3], 0.4) * (1 - ramp(t, WHATDO.end, WHATDO.end + 0.4))} ring={ICONS[3].ring} t={t}>
            <FlowerIcon t={t} />
          </MedalArt>
          {/* birds fly in over the mirror */}
          {t > ICON_T[4] - 0.2 &&
            t < WHATDO.end + 0.6 &&
            [0, 1, 2].map((i) => {
              const u = ramp(t, ICON_T[4] - 0.2 + i * 0.12, ICON_T[4] + 4 + i * 0.12);
              return <Bird key={i} x={mix(620, 1380, u) + i * 60} y={70 + i * 34 + Math.sin(t * 3 + i) * 8} t={t + i} s={0.9} color={["#4fb3ff", "#ff9f43", "#ff6fb1"][i]} />;
            })}
          <Rainbow x={MIRROR.x} y={560} r={520} u={ease(ramp(t, EVERYTHING - 0.1, EVERYTHING + 0.8)) * (1 - ramp(t, WHATDO.end, WHATDO.end + 0.4))} />
          {t > EVERYTHING && t < WHATDO.end + 0.4 && (
            <g transform={`translate(${MIRROR.x} 70) scale(${pop(t, EVERYTHING + 0.3, 0.4) * 0.9})`}>
              <HeartDrop t={t} />
            </g>
          )}
          <Hearts x={MIRROR.x} y={120} t={t} on={hold(t, EVERYTHING, EVERYTHING + 0.3, WHATDO.start, WHATDO.end)} />

          {/* comic sounds */}
          <Word x={SPOUT[0] - 170} y={SINK.rim - 70} s={pop(t, DRIP1, 0.3) * (1 - ramp(t, DRIP1 + 1.2, DRIP1 + 1.5))} text="drip…" size={64} color="#7fd4ff" rot={-6} />
          <Word x={MIRROR.x + 250} y={MIRROR.y - 40} s={pop(t, DRIP2, 0.3) * (1 - ramp(t, DRIP2 + 1.1, DRIP2 + 1.4))} text="DRIP!" size={74} color="#38b6ff" rot={8} />
          <Word x={MIRROR.x + 300} y={MIRROR.y - 10} s={pop(t, HI.start, 0.3) * (1 - ramp(t, HI.end + 0.5, HI.end + 0.8))} text="Hi!" size={90} color="#ffd23f" rot={6} />
          <Word x={EMMA_AT[0] - 250} y={EMMA_AT[1] - 330} s={pop(t, REM1.start + 0.2, 0.3) * (1 - ramp(t, REM2.end, REM2.end + 0.3))} text="★" size={90} color="#ffd23f" rot={0} t={t} />

          {/* the biggest sign of all */}
          {bigU > 0 && (
            <g transform={`translate(${MIRROR.x} ${bigY + 140}) scale(${bigPulse}) translate(0 -140)`}>
              {[-1, 1].map((k) => (
                <path key={k} d={`M${k * 520} -900 L${k * 520} 30`} stroke="#ffd23f" strokeWidth={8} />
              ))}
              <BigSign x={0} y={275} t={t} text="EVERY DROP COUNTS!" w={1440} h={250} post={0} color="#1f86e0" />
            </g>
          )}
          {SHOUT.map((l, i) => {
            const at = W(l.id, "counts");
            const p = i === 0 ? [MAX_AT[0] + 150, MAX_AT[1] - 560] : i === 1 ? [EMMA_AT[0] - 170, EMMA_AT[1] - 470] : [WALLY_AT[0] + 220, WALLY_AT[1] - 150];
            return <Burst key={i} x={p[0]} y={p[1]} t={t} at={at} s={1.2} color={["#ffd23f", "#ff9ad5", "#9fe0ff"][i]} />;
          })}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- the whole town shouts from its windows
interface Win {
  x: number;
  y: number;
  r: number;
  k: number;
}
const houseWins = (x: number, w = 380, h = 290): Win[] => {
  const top = 770 - h;
  return [
    { x: x - w * 0.24, y: top + h * 0.3, r: 38, k: 0 },
    { x: x + w * 0.24, y: top + h * 0.3, r: 38, k: 1 },
    { x: x - w * 0.24, y: top + h * 0.72, r: 34, k: 2 },
  ];
};
const WINS: Win[] = [...houseWins(SPOT.blue), ...houseWins(SPOT.home, 420, 310), ...houseWins(SPOT.neighbour), ...houseWins(SPOT.green, 360)].map((w, i) => ({ ...w, k: i }));
const FOLK = [
  { skin: "#e9ad84", hair: "#4a2a1c", top: "#3d7bff" },
  { skin: "#c98a5e", hair: "#2f1a12", top: "#ff8fc7" },
  { skin: "#f2c39c", hair: "#ffcf3f", top: "#5fe08a" },
  { skin: "#a8724e", hair: "#1f120c", top: "#ffb84d" },
  { skin: "#e9ad84", hair: "#ffffff", top: "#b47cff" },
  { skin: "#f6cfae", hair: "#c4562a", top: "#2ed3c6" },
];

// A little person popping up in a lit round window, waving and shouting (clipped to the glass)
const WindowFolk: React.FC<{ readonly w: Win; readonly t: number; readonly on: number; readonly shout: number }> = ({ w, t, on, shout }) => {
  if (on <= 0.01) return null;
  const f = FOLK[w.k % FOLK.length];
  const r = w.r;
  const id = `s16win${w.k}`;
  const rise = (1 - on) * r * 1.4;
  const bob = Math.abs(Math.sin(t * 7 + w.k)) * r * 0.12 * shout;
  const wave = Math.sin(t * 12 + w.k) * 22;
  return (
    <g transform={`translate(${w.x} ${w.y})`}>
      <defs>
        <clipPath id={id}>
          <circle r={r} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <g transform={`translate(0 ${rise - bob})`}>
          <path d={`M${-r * 0.75} ${r * 1.1} Q${-r * 0.75} ${r * 0.45} 0 ${r * 0.45} Q${r * 0.75} ${r * 0.45} ${r * 0.75} ${r * 1.1}Z`} fill={f.top} {...ol(f.top, 1.6)} />
          <g transform={`rotate(${-30 - shout * 20 + wave * shout} ${r * 0.55} ${r * 0.55})`}>
            <path d={`M${r * 0.55} ${r * 0.55} L${r * 0.95} ${-r * 0.05}`} stroke={f.top} strokeWidth={r * 0.26} strokeLinecap="round" />
            <circle cx={r * 0.95} cy={-r * 0.1} r={r * 0.16} fill={f.skin} {...ol(f.skin, 1.4)} />
          </g>
          <circle cy={0} r={r * 0.42} fill={f.skin} {...ol(f.skin, 1.6)} />
          <path d={`M${-r * 0.42} ${-r * 0.05} Q${-r * 0.44} ${-r * 0.5} 0 ${-r * 0.46} Q${r * 0.44} ${-r * 0.5} ${r * 0.42} ${-r * 0.05} Q${r * 0.1} ${-r * 0.3} ${-r * 0.42} ${-r * 0.05}Z`} fill={f.hair} {...ol(f.hair, 1.4)} />
          <circle cx={-r * 0.15} cy={-r * 0.02} r={r * 0.06} fill={FEAT} />
          <circle cx={r * 0.17} cy={-r * 0.02} r={r * 0.06} fill={FEAT} />
          {shout > 0.1 ? <ellipse cx={0.02 * r} cy={r * 0.2} rx={r * 0.12} ry={r * 0.12 * (0.6 + 0.4 * Math.abs(Math.sin(t * 11 + w.k)))} fill={P.mouth} /> : <path d={`M${-r * 0.12} ${r * 0.16} Q0 ${r * 0.26} ${r * 0.14} ${r * 0.16}`} stroke={FEAT} strokeWidth={2} fill="none" strokeLinecap="round" />}
        </g>
      </g>
    </g>
  );
};

const TownShot: React.FC<SceneProps> = ({ t }) => {
  const v0 = useView();
  const cam = drift(
    camAt(t, [
      [CUT, { x: SPOT.home, y: 580, z: 1.9 }],
      [W(340, "town") + 0.6, { x: 430, y: 520, z: 0.95 }],
      [TOWN_SHOUT.start, { x: 430, y: 525, z: 0.97 }],
      [TOWN_SHOUT.end + 0.6, { x: 430, y: 520, z: 1.0 }],
    ]),
    t,
    0.6,
  );
  const shout = hold(t, TOWN_SHOUT.start - 0.1, TOWN_SHOUT.start + 0.1, TOWN_SHOUT.end + 0.2, TOWN_SHOUT.end + 0.5);
  // the order the windows light up: home first, then outward
  const order = [3, 4, 5, 6, 7, 8, 0, 1, 2, 9, 10, 11];
  return (
    <Town
      t={t}
      cam={cam}
      night={1}
      children={
        <g>
          {WINS.map((w) => {
            const at = W(340, "whole") + order.indexOf(w.k) * 0.13 - (w.k >= 3 && w.k <= 5 ? 0.6 : 0);
            return <WindowFolk key={w.k} w={w} t={t} on={ease(ramp(t, at, at + 0.35))} shout={shout} />;
          })}
          {/* the kids' bathroom window glows */}
          <Sparkles x={SPOT.home} y={420} t={t} r={260} n={6} on={ramp(t, CUT, CUT + 0.6) * (1 - shout * 0.3)} color="#fff6b0" />
        </g>
      }
      overlay={
        <g>
          <Word x={v0.w / 2} y={v0.h * 0.2 + 30} s={pop(t, TOWN_SHOUT.start, 0.4) * (0.75 + 0.05 * Math.sin(t * 8))} text="EVERY DROP COUNTS!" size={v0.w < 1200 ? 92 : 120} color="#ffd23f" rot={-4} t={t} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={`translate(${v0.w * (0.12 + i * 0.19)} ${v0.h * (0.08 + (i % 2) * 0.06)}) scale(${pop(t, TOWN_SHOUT.start + i * 0.08, 0.3) * (0.8 + 0.3 * Math.sin(t * 5 + i))})`}>
              <path d="M0 -18 L5 -5 L18 0 L5 5 L0 18 L-5 5 L-18 0 L-5 -5Z" fill="#fff6b0" />
            </g>
          ))}
        </g>
      }
    />
  );
};

export const S16Message: React.FC<SceneProps> = ({ t }) => (t < CUT ? <BathShot t={t} /> : <TownShot t={t} />);

// ---------------------------------------------------------------- sound
export const S16_CUES: Cue[] = [
  c(BED.start - 0.2, "crickets", 4, 0.35),
  c(BED.start + 0.3, "tap-run", 4, 0.55),
  c(BED.start + 4.3, "tap-run", OFF - BED.start - 4.2, 0.55),
  c(BRUSHED, "scrub", 1.2, 0.7),
  c(TURNED, v("squeak", 2), 0.6),
  c(WE(321, "remembered") - 0.2, "ding", 1.5, 0.5),
  c(WE(322, "too") - 0.2, "pop-small", 1, 0.6),
  c(SUDDEN.start, "tension-riser", 2.5, 0.35),
  c(DRIP1 + 0.18, v("drip", 3)),
  c(FROZE, "gasp", 1.2, 0.5),
  c(FROZE + 0.5, "heartbeat", 1.6, 0.45),
  c(DRIP2, v("drip", 3)),
  c(APPEAR, v("heavenly-shimmer", 3), 2.5, 0.7),
  c(EYES, "ding", 1.2, 0.35),
  c(SMILE, "pop-small", 1, 0.5),
  c(ITWAS, v("heavenly-shimmer", 3), 2, 0.6),
  c(HI.start, "boing", 1, 0.45),
  c(MAXW.start, "pop", 1, 0.6),
  c(W(327, "great"), "ding", 1.2, 0.4),
  c(L(328, "EMMA").start, "bubbles", 1.6, 0.3),
  c(L(329, "WALLY").start, "click", 0.6, 0.5),
  c(L(331, "WALLY").start, "whoosh-soft", 1, 0.4),
  c(L(332, "MAX").start, "boing", 0.8, 0.35),
  c(BELONG.start, "whoosh-soft", 1, 0.45),
  c(ICON_T[0], "pop"),
  c(ICON_T[1], v("woof", 2), 1, 0.6),
  c(ICON_T[2], "pop-small"),
  c(ICON_T[3], "pop"),
  c(ICON_T[4], "tweet", 1.6, 0.7),
  c(EVERYTHING, v("heavenly-shimmer", 3), 2, 0.6),
  c(WHATDO.start, "pop-small", 1, 0.5),
  c(SIGNS.start + 0.35, "swipe", 0.8, 0.6),
  ...each(SIGN_T, "pop", 1, 0.9),
  ...each(SIGN_READ, "ding", 1, 0.35),
  c(BIGGEST - 0.15, "whoosh", 1, 0.7),
  c(BIGGEST + 0.45, "slam", 1, 0.5),
  c(EDC, v("heavenly-shimmer", 3), 2.5, 0.6),
  ...SHOUT.map((l, i) => c(W(l.id, "counts"), i === 2 ? "ding" : "boing", 1, 0.5)),
  c(SHOUT[1].start, "pop", 1, 0.5),
  c(CUT + 0.05, "whoosh", 1, 0.6),
  c(CUT + 0.2, "crickets", 2.5, 0.3),
  c(W(340, "whole"), "pop-small", 0.6, 0.6),
  c(W(340, "whole") + 0.5, "pop-small", 0.6, 0.6),
  c(W(340, "whole") + 1.0, "pop", 0.6, 0.6),
  c(TOWN_SHOUT.start, "cheer", 2.5, 0.8),
  c(TOWN_SHOUT.start + 0.5, "cheer1", 2.2, 0.6),
];
