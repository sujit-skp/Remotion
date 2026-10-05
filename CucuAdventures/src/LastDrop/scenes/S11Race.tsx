import React from "react";
import { random } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { GiantToothbrush, RaceArena, SINKS, Tap, W as K } from "../places";
import { Bucket, Burst, Confetti, CountNumber, Pointer, Sparkles, Toothbrush, WaterDrop, Word } from "../props";
import { Actors, Cam, Opts, camAt, drift, stage, walker } from "../stage";
import { FONT, P, bump, clamp01, hold, ol, pop, ramp } from "../theme";
import { L, Name, S, W } from "../timing";
import { SceneProps } from "./types";

// 11. The Toothbrush Race — giant toothbrushes, two lamp-post sinks, the countdown join-in, Max's tap runs SHHHH,
// Emma wins, the rule, a whole bucket wasted, and "the tap sleeps while I brush!" (a sleepy tap in a nightcap)
const T0 = S(11).start;
const STRANGE = L(198, "NARRATOR");
const RACE = L(199, "WALLY");
const WHAT = L(200, "MAX");
const BR = [W(201, "toothbrush"), W(201, "another", 0), W(201, "another", 1)];
const POPPED = W(201, "popped");
const TALL = W(201, "tall");
const SILLY = L(202, "EMMA");
const READY = L(203, "WALLY");
const READY2 = L(204, "KIDS");
const COUNT = L(205, "NARRATOR");
const NUMS: [number, number][] = [
  [3, W(205, "three")],
  [2, W(205, "two")],
  [1, W(205, "one")],
];
const GO = L(206, "WALLY");
const SCRUBS = [W(207, "scrub", 0), W(207, "scrub", 1), W(207, "scrub", 2)];
const STARTED = W(207, "started");
const RUNNING = W(207, "tap");
const SHH = W(207, "splash", 0);
const MAXCALL = L(208, "EMMA");
const WHAT2 = L(209, "MAX");
const OFF = L(210, "EMMA");
const LOOKED = L(211, "NARRATOR");
const OH = L(212, "MAX");
const TURNED = W(213, "turned");
const KEPT = W(213, "kept");
const FINISHED = W(213, "finished");
const WIN = L(214, "EMMA");
const FAIR = L(215, "MAX");
const RULE = L(216, "EMMA");
const WRULE = L(217, "MAX");
const RULE2 = L(218, "EMMA");
const EXACT = L(219, "WALLY");
const BUCKET = W(219, "bucket");
const RUNTAP = W(219, "running");
const GRIN = L(220, "NARRATOR");
const SWORD = W(220, "sword");
const HELD = W(220, "held");
const FINE = L(221, "MAX");
const SLEEPS = W(221, "sleeps");
const LAUGH = L(222, "NARRATOR");
const WILL = W(222, "will");
const HUSH = W(222, "night", 0);
const SLEEPY = W(222, "sleepy");
const END = S(11).end;

const FLOOR = 990;
const LS = SINKS[0];
const HANDLE_L: [number, number] = [LS.handle[0] - LS.dir * 46, LS.handle[1]]; // where the left handle is drawn
const TAP_ON = GO.start + 0.25;
const TAP_OFF = TURNED + 0.35;
const METER = { x: 805, y0: 560, y1: 900 };
const DEMO = { tap: [850, 600] as [number, number], s: 1.3, bucket: [936, 992] as [number, number] };
const FACE_AT: [number, number] = [LS.spout[0], 300]; // the sleepy face on the left tap's neck

// ---------------------------------------------------------------- local pieces
// A tall pastel puff cloud hiding a sink until it goes POOF (u 0 → 1)
const PoofCloud: React.FC<{ readonly x: number; readonly t: number; readonly u: number; readonly seed: number }> = ({ x, t, u, seed }) => {
  if (u >= 1) return null;
  const cols = ["#ffffff", K.pinkLight, K.aquaLight, K.lilacLight];
  const pts: [number, number, number][] = [];
  for (let r = 0; r < 7; r++) for (let k = 0; k < 4; k++) pts.push([-150 + k * 100 + (r % 2) * 18 - 9, 205 + r * 115, 92 + random(`pc${seed}-${r}-${k}`) * 26]);
  return (
    <g opacity={1 - u * u}>
      {pts.map(([dx, y, r], i) => {
        const fly = u * (220 + random(`pf${seed}${i}`) * 200);
        const a = Math.atan2(y - 560, dx || 1);
        const cx = x + dx + Math.cos(a) * fly + Math.sin(t * 1.3 + i) * 6;
        const cy = y + Math.sin(a) * fly + Math.cos(t * 1.1 + i) * 5;
        const col = cols[i % 4];
        return <circle key={i} cx={cx} cy={cy} r={r * (1 + u * 0.5)} fill={col} {...ol(col, 2.4)} />;
      })}
      <Sparkles x={x} y={540} t={t} r={260} n={8} s={1 - u} />
    </g>
  );
};

// The "water wasted" meter beside Max's sink: a glass tube that fills while his tap runs
const MeterArt: React.FC<{ readonly t: number; readonly fill: number; readonly s: number }> = ({ t, fill, s }) => {
  if (s <= 0.01) return null;
  const { x, y0, y1 } = METER;
  const h = y1 - y0;
  const top = y1 - h * fill;
  return (
    <g transform={`translate(${x} ${y1}) scale(${s}) translate(${-x} ${-y1})`}>
      <rect x={x - 46} y={y0 - 92} width={92} height={70} rx={18} fill={K.coral} {...ol(K.coral)} />
      <text x={x} y={y0 - 64} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#ffffff">
        WATER
      </text>
      <text x={x} y={y0 - 38} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={22} fill="#ffffff">
        WASTED
      </text>
      <rect x={x - 30} y={y0} width={60} height={h} rx={28} fill="#eef9ff" {...ol("#cfe4ff", 3)} />
      {fill > 0.01 && (
        <g>
          <rect x={x - 24} y={top} width={48} height={y1 - top - 4} rx={22} fill={P.water} {...ol(P.water, 2)} />
          <ellipse cx={x} cy={top + 4} rx={22} ry={5 + Math.sin(t * 6) * 1.5} fill={P.waterLight} />
          {[0, 1, 2].map((i) => {
            const u = (t * 0.8 + i / 3) % 1;
            return <circle key={i} cx={x - 10 + i * 10} cy={y1 - 10 - u * (y1 - top - 20)} r={4} fill="#ffffff" opacity={0.7 * (1 - u)} />;
          })}
        </g>
      )}
      {[0.25, 0.5, 0.75].map((k) => (
        <path key={k} d={`M${x + 8} ${y1 - h * k} L${x + 24} ${y1 - h * k}`} stroke={K.blue} strokeWidth={4} strokeLinecap="round" />
      ))}
      <path d={`M${x - 18} ${y0 + 20} L${x - 18} ${y1 - 30}`} stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
      <ellipse cx={x} cy={y1 + 14} rx={50} ry={14} fill={K.lilac} {...ol(K.lilac)} />
    </g>
  );
};
const Meter = important(MeterArt);

// The rule card that pops up over the countdown ring
const RuleCardArt: React.FC<{ readonly t: number; readonly s: number }> = ({ t, s }) => {
  if (s <= 0.01) return null;
  return (
    <g transform={`translate(960 400) scale(${s}) rotate(${Math.sin(t * 2) * 1.5})`}>
      <rect x={-300} y={-130} width={600} height={260} rx={40} fill={K.sunnyLight} {...ol(K.sunny, 4)} />
      <rect x={-284} y={-114} width={568} height={228} rx={30} fill="none" stroke="#ffffff" strokeWidth={4} strokeDasharray="14 10" />
      <g transform="translate(-200 -6)">
        <TapIcon t={t} />
      </g>
      <text x={60} y={-22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill={K.pinkDeep} stroke="#ffffff" strokeWidth={8} paintOrder="stroke">
        TAP OFF
      </text>
      <text x={60} y={42} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={K.blue} stroke="#ffffff" strokeWidth={7} paintOrder="stroke">
        while you brush!
      </text>
      <g transform="translate(60 88)">
        <Toothbrush x={-60} y={0} s={0.9} t={t} color="#ff5fa2" paste={1} />
      </g>
    </g>
  );
};
const RuleCard = important(RuleCardArt);

// A little sleeping tap icon (closed eyes, Zzz) for the rule card
const TapIcon: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M-50 -30 L30 -30 Q60 -30 60 0 L60 40 L36 40 L36 10 Q36 -6 20 -6 L-50 -6Z" fill="#cfe4ff" {...ol("#9cbde4", 3)} />
    <rect x={-20} y={-58} width={22} height={30} fill="#9cbde4" />
    <rect x={-50} y={-66} width={82} height={16} rx={8} fill={K.coral} {...ol(K.coral, 2)} />
    <path d="M-30 -18 q6 5 12 0 M-6 -18 q6 5 12 0" stroke={P.waterDeep} strokeWidth={3} fill="none" strokeLinecap="round" />
    <text x={70} y={-50 - Math.sin(t * 3) * 4} fontFamily={FONT} fontWeight={800} fontSize={30} fill={K.lilacDeep}>
      Zz
    </text>
  </g>
);

// The sleepy face on Max's giant tap: closed eyes, a nightcap and floating Zzz
const SleepyFaceArt: React.FC<{ readonly t: number; readonly s: number; readonly snore: number }> = ({ t, s, snore }) => {
  if (s <= 0.01) return null;
  const [x, y] = FACE_AT;
  const breathe = 1 + Math.sin(t * 2.4) * 0.03;
  const cap = K.lilacDeep;
  return (
    <g transform={`translate(${x} ${y}) scale(${1.7 * s * breathe})`}>
      <circle r={46} fill="#e6f3ff" {...ol("#9cbde4", 3)} />
      <ellipse cx={-26} cy={14} rx={9} ry={6} fill={P.cheek} opacity={0.75} />
      <ellipse cx={26} cy={14} rx={9} ry={6} fill={P.cheek} opacity={0.75} />
      <path d="M-24 -2 q8 8 16 0 M8 -2 q8 8 16 0" stroke="#3a2232" strokeWidth={4} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={22} rx={6 + snore * 3} ry={4 + snore * 4 + Math.sin(t * 2.4) * 2} fill={P.mouth} {...ol(P.mouth, 1.6)} />
      {/* nightcap, flopping to the right */}
      <g transform={`rotate(${Math.sin(t * 1.6) * 5} 0 -30)`}>
        <path d="M-46 -24 Q-40 -70 0 -84 Q50 -92 86 -40 Q70 -60 40 -54 Q20 -40 46 -24Z" fill={cap} {...ol(cap)} />
        <circle cx={-10} cy={-58} r={6} fill="#ffffff" opacity={0.8} />
        <circle cx={26} cy={-66} r={5} fill="#ffffff" opacity={0.8} />
        <path d="M-52 -22 Q0 -36 52 -22 L50 -8 Q0 -22 -50 -8Z" fill="#ffffff" {...ol("#ffffff")} />
        <circle cx={90} cy={-36} r={15} fill={K.sunny} {...ol(K.sunny)} />
      </g>
      {/* Zzz drifting up and right */}
      {[0, 1, 2].map((i) => {
        const u = (t * 0.45 + i / 3) % 1;
        const sz = 26 + i * 8 + snore * 14;
        return (
          <text key={i} x={70 + u * 120} y={-60 - u * 150} fontFamily={FONT} fontWeight={800} fontSize={sz} fill={K.blue} stroke="#ffffff" strokeWidth={5} paintOrder="stroke" opacity={Math.sin(u * Math.PI)}>
            Z
          </text>
        );
      })}
    </g>
  );
};
const SleepyFace = important(SleepyFaceArt);

// A swirl of water spinning down the drain, with splashing drops
const DrainSwirl: React.FC<{ readonly t: number; readonly on: number }> = ({ t, on }) => {
  if (on <= 0.01) return null;
  const x = LS.x;
  const y = LS.rim + 6;
  return (
    <g opacity={on}>
      {[0, 1, 2, 3].map((i) => (
        <ellipse key={i} cx={x} cy={y} rx={40 + i * 30} ry={6 + i * 4} fill="none" stroke={i % 2 ? "#ffffff" : P.waterDeep} strokeWidth={4} strokeDasharray="30 22" strokeDashoffset={-t * 200 * (i % 2 ? 1 : -1)} />
      ))}
      {[0, 1, 2, 3, 4].map((i) => {
        const u = (t * 1.6 + i / 5) % 1;
        const dx = (i - 2) * 60;
        return <WaterDrop key={i} x={x + dx * (0.5 + u)} y={y - 10 - Math.sin(u * Math.PI) * 90} r={9} alpha={1 - u} />;
      })}
    </g>
  );
};

// Toothbrush held in the hand for brushing: the head sits at the mouth, scrubbing side to side
const brushInMouth = (t: number, scrub: number, foam: number, color: string) => (
  <g transform={`translate(${66 + Math.sin(t * 22) * 9 * scrub} 4)`}>
    <Toothbrush rot={180} s={0.75} t={t} foam={foam} color={color} />
  </g>
);
const brushInHand = (t: number, color: string, foam = 0) => <Toothbrush rot={-70} s={0.85} t={t} foam={foam} color={color} />;
const finger = (
  <g>
    <rect x={-6} y={-34} width={12} height={34} rx={6} fill={P.skin} {...ol(P.skin, 2)} />
  </g>
);

const CAM: [number, Cam][] = [
  [T0, { x: 900, y: 600, z: 1.0 }],
  [RACE.start - 0.2, { x: 940, y: 580, z: 1.12 }],
  [RACE.end, { x: 900, y: 590, z: 1.2 }],
  [WHAT.start - 0.1, { x: 800, y: 610, z: 1.28 }],
  [BR[0] - 0.4, { x: 960, y: 540, z: 1.0 }],
  [TALL - 0.4, { x: 960, y: 540, z: 1.0 }],
  [TALL + 0.6, { x: 470, y: 560, z: 1.15 }],
  [SILLY.start - 0.1, { x: 1450, y: 580, z: 1.15 }],
  [READY.start, { x: 960, y: 560, z: 1.0 }],
  [GO.end, { x: 960, y: 560, z: 1.0 }],
  [STARTED + 0.6, { x: 540, y: 610, z: 1.3 }],
  [MAXCALL.start - 0.2, { x: 560, y: 610, z: 1.3 }],
  [MAXCALL.start + 0.15, { x: 960, y: 560, z: 1.0 }],
  [OFF.end, { x: 960, y: 560, z: 1.0 }],
  [LOOKED.start + 0.6, { x: 560, y: 615, z: 1.3 }],
  [FINISHED - 0.7, { x: 520, y: 610, z: 1.3 }],
  [FINISHED, { x: 1420, y: 600, z: 1.25 }],
  [WIN.end, { x: 1360, y: 600, z: 1.2 }],
  [FAIR.start + 0.3, { x: 960, y: 570, z: 1.15 }],
  [EXACT.start, { x: 960, y: 570, z: 1.15 }],
  [RUNTAP, { x: 960, y: 580, z: 1.2 }],
  [GRIN.start, { x: 740, y: 570, z: 1.15 }],
  [FINE.end, { x: 680, y: 560, z: 1.15 }],
  [LAUGH.start + 0.6, { x: 960, y: 560, z: 1.05 }],
  [END, { x: 960, y: 560, z: 1.1 }],
];

export const S11Race: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  const mx = walker(t, [
    [T0, -380],
    [STRANGE.end - 0.2, 700],
    [POPPED + 0.3, 700],
    [TALL + 0.6, 270],
    [FAIR.start - 0.1, 270],
    [FAIR.start + 0.9, 640],
  ]);
  const ex = walker(t, [
    [T0, -80],
    [STRANGE.end, 990],
    [POPPED + 0.3, 990],
    [SILLY.start - 0.2, 1650],
    [WIN.end + 0.1, 1650],
    [WIN.end + 1.0, 1280],
  ]);
  const wx = walker(t, [
    [T0 + 0.6, -150],
    [RACE.start + 0.2, 860],
    [READY.start - 0.4, 860],
    [READY.start + 0.2, 960],
    [EXACT.start, 960],
    [EXACT.start + 0.6, 1075],
    [GRIN.start + 0.2, 1075],
    [GRIN.start + 0.8, 960],
  ]);

  // ---- Max
  const brush1 = t > STARTED && t < MAXCALL.start + 0.2;
  const brush2 = t > KEPT && t < FINISHED;
  const brushing = brush1 || brush2;
  const reachOn = hold(t, GO.start - 0.15, GO.start + 0.1, TAP_ON + 0.1, TAP_ON + 0.4);
  const reachOff = hold(t, TURNED - 0.3, TURNED - 0.05, TAP_OFF, TAP_OFF + 0.3);
  const reach = Math.max(reachOn, reachOff);
  const haveBrush = t > READY.start;
  const sword = hold(t, HELD - 0.1, W(220, "toothbrush"), FINE.end - 0.4, FINE.end);
  const shh = hold(t, HUSH - 0.4, HUSH, SLEEPY + 0.5, END);
  const laughing = t > W(222, "laughed") - 0.4 && t < WILL - 0.2;
  const maxFoam = clamp01(ramp(t, STARTED, STARTED + 2.5) * 0.9) * (1 - ramp(t, FAIR.end + 0.5, RULE.end));
  const brushFoam = clamp01(ramp(t, STARTED, STARTED + 2)) * (1 - ramp(t, FAIR.end, RULE.end));
  const mColor = "#3fa8ff";
  const eColor = "#ff5fa2";
  const scrub = brushing ? 1 : 0;
  let mArmR: number | undefined;
  let mElbowR: number | undefined;
  let mHoldR: React.ReactNode;
  let mHoldL: React.ReactNode;
  if (reach > 0.01) {
    mArmR = 10 + reach * 128;
    mElbowR = 8 - reach * 8;
    if (haveBrush) mHoldL = brushInHand(t, mColor, brushFoam);
  } else if (brushing || (t > MAXCALL.start && t < WHAT2.end + 0.2)) {
    mArmR = 150 + Math.sin(t * 22) * 4 * scrub;
    mElbowR = -240 + Math.sin(t * 22) * 6 * scrub;
    mHoldR = brushInMouth(t, scrub, brushFoam, mColor);
  } else if (sword > 0.01) {
    mArmR = 25 + sword * 140;
    mElbowR = 30 - sword * 26;
    mHoldR = (
      <g>
        <Toothbrush rot={-90 + (1 - sword) * 30} s={1.1} t={t} color={mColor} />
        <Sparkles x={0} y={-100} t={t} r={60} n={4} s={ramp(t, SWORD - 0.1, SWORD + 0.3)} />
      </g>
    );
  } else if (shh > 0.01) {
    mArmR = 25 + shh * 125;
    mElbowR = 30 - shh * 270;
    mHoldR = shh > 0.8 ? finger : undefined;
    mHoldL = brushInHand(t, mColor);
  } else if (haveBrush) {
    const up = hold(t, READY2.start - 0.2, READY2.start + 0.1, READY2.end + 0.3, READY2.end + 0.7);
    mArmR = 22 + up * 130;
    mElbowR = 30 - up * 26;
    mHoldR = <g transform={`scale(${pop(t, READY.start, 0.4)})`}>{brushInHand(t, mColor, brushFoam)}</g>;
  }
  const maxHop = reach * 100 + (laughing ? Math.abs(Math.sin(t * 9)) * 16 : 0) + bump(t, FAIR.start, FAIR.start + 0.3) * 20;
  const maxFace = t > TALL + 0.6 && t < FAIR.start - 0.1 ? 1 : mx.face;

  // ---- Emma
  const eBrush = t > STARTED - 0.3 && t < FINISHED && !(t > MAXCALL.start - 0.1 && t < OFF.end + 0.3);
  const ePoint = hold(t, OFF.start - 0.15, OFF.start + 0.1, OFF.end + 0.2, OFF.end + 0.5) + hold(t, MAXCALL.start - 0.1, MAXCALL.start + 0.1, MAXCALL.end, MAXCALL.end + 0.2) * 0.6;
  const eWin = hold(t, WIN.start - 0.1, WIN.start + 0.15, WIN.end + 0.3, WIN.end + 0.6);
  const eRaise = hold(t, FINISHED - 0.1, FINISHED + 0.2, WIN.start - 0.2, WIN.start);
  const eWag = hold(t, W(216, "most") - 0.2, W(216, "most"), RULE.end, RULE.end + 0.3);
  const akimbo = hold(t, SILLY.start - 0.1, SILLY.start + 0.2, SILLY.end, SILLY.end + 0.3) + hold(t, FAIR.start, FAIR.start + 0.2, FAIR.end, FAIR.end + 0.2);
  const eShh = shh;
  const emmaFoam = clamp01(ramp(t, STARTED, STARTED + 3) * 0.8) * (1 - ramp(t, FINISHED - 0.2, FINISHED + 0.2));
  const eFoamBrush = emmaFoam;
  let eArmR: number | undefined;
  let eElbowR: number | undefined;
  let eArmL: number | undefined;
  let eElbowL: number | undefined;
  let eHoldR: React.ReactNode;
  let eHoldL: React.ReactNode;
  if (eBrush) {
    eArmR = 150 + Math.sin(t * 16) * 3;
    eElbowR = -240 + Math.sin(t * 16) * 5;
    eHoldR = brushInMouth(t * 0.75, 0.7, eFoamBrush, eColor);
  } else if (ePoint > 0.01) {
    eArmR = 15 + ePoint * 80;
    eElbowR = 8 - ePoint * 10;
    eHoldL = brushInHand(t, eColor, eFoamBrush);
  } else if (eWin > 0.01) {
    eArmR = 20 + eWin * 140;
    eArmL = 20 + eWin * 140;
    eElbowR = 10;
    eElbowL = 10;
    eHoldR = brushInHand(t, eColor);
  } else if (eRaise > 0.01) {
    eArmR = 20 + eRaise * 135;
    eElbowR = 10;
    eHoldR = brushInHand(t, eColor);
  } else if (eWag > 0.01) {
    eArmR = 20 + eWag * 120;
    eElbowR = 10 + eWag * (40 + Math.sin(t * 12) * 18);
    eHoldL = brushInHand(t, eColor);
  } else if (akimbo > 0.01) {
    eArmR = 10 + akimbo * 35;
    eArmL = 10 + akimbo * 35;
    eElbowR = 8 - akimbo * 103;
    eElbowL = 8 - akimbo * 103;
  } else if (eShh > 0.01) {
    eArmR = 25 + eShh * 125;
    eElbowR = 30 - eShh * 270;
    eHoldR = eShh > 0.8 ? finger : undefined;
    eHoldL = brushInHand(t, eColor);
  } else if (haveBrush) {
    const up = hold(t, READY2.start - 0.2, READY2.start + 0.1, READY2.end + 0.3, READY2.end + 0.7);
    eArmR = 22 + up * 130;
    eElbowR = 30 - up * 26;
    eHoldR = <g transform={`scale(${pop(t, READY.start + 0.1, 0.4)})`}>{brushInHand(t, eColor)}</g>;
  }
  const emmaFace = t < STRANGE.end ? ex.face : t > POPPED + 0.3 && t < SILLY.start - 0.2 ? ex.face : -1;

  const camLook = (t > COUNT.start && t < GO.end + 0.2) || (t > WILL - 0.2 && t < END) ? ("cam" as const) : undefined;
  const lookTap = t > LOOKED.start && t < OH.end ? { at: [LS.x, LS.rim] as [number, number] } : undefined;
  const lookUp = t > TALL - 0.6 && t < SILLY.start ? { at: [460, 160] as [number, number] } : undefined;
  const lookFace = t > SLEEPS && t < LAUGH.start + 0.5 ? { at: FACE_AT } : undefined;

  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      FLOOR,
      {
        face: maxFace,
        walk: mx.walk,
        phase: mx.phase,
        hop: maxHop,
        foam: maxFoam,
        armR: mArmR,
        elbowR: mElbowR,
        holdR: mHoldR,
        holdL: mHoldL,
        lookAt: lookTap ?? lookUp ?? camLook ?? lookFace ?? (reach > 0.3 ? { at: HANDLE_L } : brushing && t < MAXCALL.start ? "cam" : undefined),
        wide: t > OH.start - 0.1 && t < TURNED ? 0.9 : t > POPPED && t < TALL + 1 ? 0.6 : undefined,
        expr: t > OH.start - 0.1 && t < TURNED ? "o" : laughing ? "grin" : t > FAIR.start && t < FAIR.end + 0.2 ? "flat" : sword > 0.3 ? "grin" : undefined,
        blush: hold(t, OH.start, OH.start + 0.3, KEPT, KEPT + 0.4),
        slant: t > FAIR.start && t < FAIR.end + 0.2 ? -0.8 : undefined,
        happy: laughing ? true : undefined,
        tilt: t > WHAT.start && t < WHAT.end + 0.5 ? -10 : t > WRULE.start && t < WRULE.end + 0.3 ? 10 : undefined,
        armL: t > WRULE.start && t < WRULE.end + 0.3 ? 60 : undefined,
        elbowL: t > WRULE.start && t < WRULE.end + 0.3 ? 70 : undefined,
      },
    ],
    [
      "EMMA",
      ex.x,
      FLOOR,
      {
        face: emmaFace,
        walk: ex.walk,
        phase: ex.phase,
        foam: emmaFoam,
        hop: eWin * Math.abs(Math.sin((t - WIN.start) * 8)) * 60 + (laughing ? Math.abs(Math.sin(t * 9 + 1)) * 14 : 0),
        armR: eArmR,
        elbowR: eElbowR,
        armL: eArmL,
        elbowL: eElbowL,
        holdR: eHoldR,
        holdL: eHoldL,
        tilt: akimbo > 0.3 && t < SILLY.end ? Math.sin(t * 12) * 7 : undefined,
        lookAt: camLook ?? lookUp ?? lookFace ?? (t > MAXCALL.start - 0.2 && t < OFF.end + 0.3 ? "MAX" : undefined),
        happy: laughing || (eWin > 0.4 && t > WIN.start) ? true : undefined,
        expr: eRaise > 0.3 ? "grin" : undefined,
      },
    ],
    [
      "WALLY",
      wx.x,
      t > EXACT.start - 0.3 && t < GRIN.start + 0.8 ? 760 : 800,
      { face: t > EXACT.start && t < GRIN.start + 0.3 ? -1 : wx.face, walk: wx.walk * 0.5, lookAt: camLook ?? lookFace, happy: laughing ? true : undefined, hop: laughing ? Math.abs(Math.sin(t * 8)) * 18 : undefined },
    ],
  ];
  const cast = stage(t, list);

  const leftFlow = ramp(t, TAP_ON, TAP_ON + 0.35) * (1 - ramp(t, TURNED - 0.05, TAP_OFF));
  const wasted = clamp01((Math.min(t, TAP_OFF) - TAP_ON) / (TAP_OFF - TAP_ON)) * 0.9;
  const meterS = pop(t, RUNNING - 0.2, 0.4) * (1 - ramp(t, EXACT.start - 0.4, EXACT.start));
  const poof = ramp(t, POPPED - 0.05, POPPED + 0.5);
  const countAt = NUMS.find(([, at], i) => t >= at && t < (NUMS[i + 1]?.[1] ?? GO.start));
  const ringCount = countAt ? String(countAt[0]) : t >= GO.start && t < STARTED + 1.5 ? "GO!" : undefined;
  const demo = pop(t, RUNTAP - 0.3, 0.4) * (1 - ramp(t, GRIN.start + 0.2, GRIN.start + 0.6));
  const demoFlow = ramp(t, RUNTAP, RUNTAP + 0.3) * (1 - ramp(t, EXACT.end, EXACT.end + 0.3));
  const bucketFill = clamp01(ramp(t, RUNTAP + 0.2, BUCKET + 0.9));
  const faceS = pop(t, SLEEPS - 0.1, 0.45);
  const snore = Math.max(bump(t, SLEEPY - 0.1, SLEEPY + 1.0), bump(t, W(222, "tonight") - 0.2, W(222, "tonight") + 0.9) * 0.6);

  const word = (text: string, x: number, y: number, a: number, b: number, color: string, size = 90, rot = -6) => <Word x={x} y={y} s={pop(t, a, 0.3) * (1 - ramp(t, b - 0.2, b))} text={text} color={color} size={size} rot={rot} t={t} />;

  return (
    <RaceArena
      t={t}
      cam={cam}
      brushes={false}
      taps={[leftFlow, 0]}
      count={ringCount}
      countPop={countAt ? pop(t, countAt[1], 0.3) : pop(t, GO.start, 0.3)}
      behind={
        <g>
          <GiantToothbrush x={90} y={480} t={t} s={1.05 * pop(t, BR[0], 0.45)} rot={-6 + Math.sin(t * 0.9) * 1.5 + (1 - ramp(t, BR[0], BR[0] + 0.45)) * -40} c={K.pink} />
          <GiantToothbrush x={1830} y={480} t={t} s={1.05 * pop(t, BR[1], 0.45)} rot={6 + Math.sin(t * 0.9 + 1) * 1.5 + (1 - ramp(t, BR[1], BR[1] + 0.45)) * 40} c={K.purple} flip />
          <GiantToothbrush x={960} y={290 + Math.sin(t * 1.4) * 8} t={t} s={0.8 * pop(t, BR[2], 0.5)} rot={90 + (1 - ramp(t, BR[2], BR[2] + 0.6)) * 360} c={K.aqua} foam={ramp(t, SCRUBS[0], SCRUBS[2])} />
          {t > BR[0] && <ellipse cx={90} cy={960} rx={80 * pop(t, BR[0], 0.45)} ry={16} fill={K.turq} opacity={0.5} />}
          {t > BR[1] && <ellipse cx={1830} cy={960} rx={80 * pop(t, BR[1], 0.45)} ry={16} fill={K.turq} opacity={0.5} />}
        </g>
      }
      children={
        <g>
          <DrainSwirl t={t} on={leftFlow * hold(t, RUNNING - 0.5, RUNNING, TAP_OFF, TAP_OFF + 0.3)} />
          <SleepyFace t={t} s={faceS} snore={snore} />
          <Meter t={t} fill={wasted} s={meterS} />
          <PoofCloud x={SINKS[0].x} t={t} u={poof} seed={1} />
          <PoofCloud x={SINKS[1].x} t={t} u={poof} seed={2} />
          {/* the bucket demo */}
          {demo > 0.01 && (
            <g>
              <Tap x={DEMO.tap[0]} y={DEMO.tap[1]} t={t} s={DEMO.s * demo} flow={demoFlow} fallTo={DEMO.bucket[1] - 100} />
              <Bucket x={DEMO.bucket[0]} y={DEMO.bucket[1]} s={1.3 * demo} t={t} water={bucketFill} />
              <Sparkles x={DEMO.bucket[0]} y={DEMO.bucket[1] - 80} t={t} r={110} n={5} s={ramp(t, BUCKET, BUCKET + 0.4)} />
            </g>
          )}
          <Actors list={cast} t={t} />
        </g>
      }
      front={
        <g>
          {/* comic words + effects, beside the characters */}
          {word("?", 520, 470, WHAT.start, WHAT.end + 0.8, K.sunny, 130, 10)}
          {word("?", 600, 420, STRANGE.start + 1, STRANGE.end, K.aqua, 100, -10)}
          <Burst x={960} y={140} t={t} at={W(199, "toothbrush")} s={1.6} />
          <Sparkles x={960} y={140} t={t} r={420} n={9} s={hold(t, RACE.start, RACE.start + 0.3, RACE.end + 0.5, RACE.end + 1)} />
          <Burst x={130} y={200} t={t} at={BR[0]} s={1.3} />
          <Burst x={1790} y={200} t={t} at={BR[1]} s={1.3} />
          <Burst x={960} y={290} t={t} at={BR[2]} s={1.4} />
          {word("POP!", 300, 260, BR[0], BR[1], K.pink, 90, -10)}
          {word("POP!", 1620, 260, BR[1], BR[2] + 0.3, K.purple, 90, 8)}
          {word("POP!", 960, 210, BR[2], POPPED - 0.3, K.aqua, 80, -4)}
          <Burst x={SINKS[0].x} y={480} t={t} at={POPPED} s={2} />
          <Burst x={SINKS[1].x} y={480} t={t} at={POPPED + 0.08} s={2} />
          {word("POOF!", 960, 640, POPPED, TALL, K.sunny, 110, -5)}
          <Sparkles x={460} y={200} t={t} r={90} n={5} s={hold(t, TALL - 0.3, TALL, SILLY.start, SILLY.start + 0.3)} />
          {word("WOW!", 150, 420, TALL + 0.2, SILLY.start, K.sunny, 80, -8)}
          {word("Ready?", 960, 340, READY.start, READY.end + 0.3, K.aqua, 80, -4)}
          {/* countdown join-in: big numbers over the ring */}
          {NUMS.map(([n, at], i) => {
            const end = NUMS[i + 1]?.[1] ?? GO.start;
            return t >= at && t < end + 0.1 ? <CountNumber key={n} x={960} y={470} s={1 - ramp(t, end - 0.06, end + 0.1)} t={t} n={n} at={at} size={190} color={[K.coral, K.sunny, K.mint][i]} /> : null;
          })}
          {word("Count with Wally!", 960, 230, W(205, "count"), NUMS[0][1] - 0.1, K.sunny, 70, -3)}
          {word("GO!", 960, 540, GO.start, STARTED + 1, K.mint, 170, -6)}
          <Burst x={960} y={470} t={t} at={GO.start} s={2.2} />
          {/* scrub, scrub, scrub */}
          {SCRUBS.map((at, i) => (
            <React.Fragment key={i}>{word("SCRUB!", [480, 430, 500][i], [440, 370, 300][i], at, at + 0.9, [K.aqua, K.pink, K.sunny][i], 70, [-8, 6, -4][i])}</React.Fragment>
          ))}
          <Pointer x={610} y={470} t={t} s={hold(t, RUNNING - 0.2, RUNNING + 0.1, SHH - 0.2, SHH)} rot={90} color={K.coral} />
          {word("SPLASH!", 790, 400, SHH, MAXCALL.start, P.water, 84, -4)}
          {word("GURGLE!", 760, 560, W(211, "splashing"), OH.start, K.aqua, 70, 6)}
          {word("SQUEAK!", 520, 520, TURNED, KEPT + 0.4, K.sunny, 60, -6)}
          <Burst x={1665} y={FLOOR - 255} t={t} at={FINISHED + 0.05} s={0.8} color="#ffffff" />
          <Sparkles x={1660} y={FLOOR - 270} t={t} r={70} n={4} s={hold(t, FINISHED, FINISHED + 0.2, WIN.end, WIN.end + 0.3)} />
          <Confetti t={t} at={WIN.start} x0={1000} y0={60} w={900} h={940} n={60} />
          {word("WINNER!", 1640, 470, WIN.start, FAIR.start + 0.4, K.sunny, 80, 6)}
          {word("?", 470, 450, WRULE.start, WRULE.end + 0.6, K.sunny, 110, -10)}
          <RuleCard t={t} s={pop(t, RULE2.start - 0.1, 0.4) * (1 - ramp(t, EXACT.start + 1.2, EXACT.start + 1.6))} />
          {word("A WHOLE BUCKET!", 960, 330, BUCKET - 0.1, GRIN.start, K.coral, 64, -3)}
          <Burst x={DEMO.bucket[0]} y={DEMO.bucket[1] - 120} t={t} at={BUCKET + 0.6} s={1} />
          {word("SHING!", 450, 330, SWORD, FINE.start + 0.5, "#ffffff", 64, -10)}
          <Burst x={FACE_AT[0]} y={FACE_AT[1]} t={t} at={SLEEPS - 0.1} s={1.2} />
          {word("Ha ha!", 960, 330, W(222, "laughed") - 0.2, WILL, K.sunny, 70, -4)}
          {word("Night night!", 960, 330, HUSH, END + 1, K.lilac, 90, -4)}
          {word("sleepy tap!", 820, 150, SLEEPY, END + 1, K.blue, 54, 4)}
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- sound
export const S11_CUES: Cue[] = [
  c(T0 + 0.4, "footsteps", 2.2, 0.6),
  c(W(198, "strange"), "boing", 1, 0.5),
  c(W(199, "toothbrush"), "ding"),
  c(W(199, "race"), v("heavenly-shimmer", 3), 2, 0.6),
  c(WHAT.start + 0.1, "record-scratch", 1, 0.5),
  ...BR.map((at) => c(at, v("pop-synth", 3), 1)),
  c(BR[2] + 0.1, "whoosh", 1, 0.6),
  c(POPPED, "pop", 1),
  c(POPPED + 0.08, "pop-small", 1),
  c(POPPED + 0.1, "whoosh-synth", 1, 0.7),
  c(POPPED + 0.4, "footsteps", 1.8, 0.6),
  c(TALL, v("heavenly-shimmer", 3), 2, 0.5),
  c(W(202, "ridiculous"), "boing", 1, 0.6),
  c(READY.start, "pop-small", 1),
  c(READY.start + 0.12, v("pop-synth", 3), 1),
  c(READY2.start, "ding-synth", 1, 0.6),
  c(COUNT.start, "tension-riser", 2.2, 0.35),
  ...NUMS.map(([, at], i) => c(at, ["ding", "ding-synth", "ding-synth1"][i], 1)),
  c(GO.start, "cheer", 2.2, 0.8),
  c(GO.start + 0.05, "whoosh"),
  c(TAP_ON - 0.15, v("squeak", 2), 1),
  c(TAP_ON, "splash", 1, 0.5),
  ...each([TAP_ON + 0.1, TAP_ON + 4, TAP_ON + 7.9, TAP_ON + 11.8, TAP_ON + 15.7], "tap-run", 4, 0.55),
  c(STARTED + 0.2, "scrub", 1, 0.6),
  ...each(SCRUBS, "scrub", 0.8),
  c(RUNNING, "pop-small", 1, 0.6),
  c(SHH, "splash1", 1.5, 0.7),
  c(SHH + 1, "scrub", 1, 0.4),
  c(MAXCALL.start, "gasp", 1, 0.5),
  c(OFF.end - 0.3, "boing", 1, 0.5),
  c(W(211, "splashing"), "gurgle", 2.5, 0.8),
  c(OH.start, "gasp", 1),
  c(TURNED - 0.2, "boing", 0.8, 0.5),
  c(TURNED, v("squeak", 2), 1),
  c(TAP_OFF + 0.3, v("drip", 3), 1),
  c(KEPT + 0.2, "scrub", 1, 0.6),
  c(FINISHED, "ding"),
  c(FINISHED + 0.1, v("heavenly-shimmer", 3), 1.5, 0.6),
  c(WIN.start, "cheer1", 2.2, 0.8),
  c(WIN.start + 0.05, "pop", 1),
  c(W(215, "fair"), "slam", 0.8, 0.4),
  c(W(216, "rule"), "ding-synth1", 1, 0.6),
  c(WRULE.start + 0.2, "boing", 1, 0.5),
  c(RULE2.start - 0.1, "whoosh-synth1", 1, 0.6),
  c(RULE2.start + 0.1, v("pop-synth", 3), 1),
  c(W(218, "brush"), "ding-synth2", 1, 0.6),
  c(EXACT.start, v("heavenly-shimmer", 3), 1.5, 0.5),
  c(RUNTAP - 0.3, "pop-small", 1),
  c(RUNTAP, "tap-run", 2.6, 0.6),
  c(BUCKET, "pour", 1.5, 0.6),
  c(BUCKET + 0.6, "ding", 1, 0.7),
  c(W(220, "grinned"), "pop-small", 1, 0.6),
  c(HELD, "whoosh-synth2", 1, 0.6),
  c(SWORD, "clink1", 1),
  c(FINE.start, "boing", 0.8, 0.4),
  c(SLEEPS - 0.1, "pop", 1),
  c(SLEEPS + 0.3, "snore-synth", 2.4, 0.7),
  c(W(222, "laughed") - 0.2, "cheer", 1.6, 0.5),
  c(W(222, "tonight"), "snore-synth", 1.6, 0.5),
  c(HUSH, "whoosh-soft", 1, 0.4),
  c(SLEEPY, "snore-synth", 2, 0.7),
  c(W(222, "tap", 1), "pop-small", 1, 0.6),
];
