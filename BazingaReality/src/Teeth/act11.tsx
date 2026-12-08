// Story 15 v2 · ACT 11 (Part 11): "First stop: your arteries and your heart." → "…plaques in Alzheimer's disease." (Claude, 2026-12-01)
// Gateway-travel style (no sideways slides):
//  A  BODY HIGHWAY (continues Part 10's last frame) → dive into a bacterium riding the vessel → the HEART: real artery
//     plaque photo → dive into the plaque bulge →
//  B  ARTERY WALL close-up: oral-bacteria DNA inside the plaque (Haraszthy et al. 2000) · not a magic eraser: smoking,
//     blood pressure, cholesterol still matter · gasoline on vascular inflammation (AHA 2026: an independent link) →
//     pull back out of the plaque → hop (zoom out/in) north to a HEAD profile: teeth → a few inches → brain →
//  C  dive into the head's gum → a deep GUM POCKET: keystone pathogen P. gingivalis (real image), saboteur enzymes
//     disarm white cells, inflammation up → it slips into a capillary → dive →
//  A' BODY at the blood–brain barrier: "it could never cross" (bounce, padlock) → dive into the brain →
//  D  RESEARCH STUDY: Science Advances, Jan 2019, Dominy et al. · hop to the lens: post-mortem Alzheimer's tissue, DNA,
//     gingipains beside neurons, more gingipains ↔ more tau tangles (real photo) → dive into the lens →
//  E  MOUSE STUDY: infected mouth → brain colonised → neuroinflammation → hippocampus neurons die → amyloid-beta surge
//     (real plaque histology). Part 12 continues from this frame.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT10_END, BodyD } from "./act10";
import { ARCHIVE } from "./archive";
import { Chomper, Flame, Framed, Helix, Pill, RED, RED_BG, Screen, SrcChip } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { INK, Mouse, O, PAL } from "./lib/cast";
import { DayChip, NoSign, T } from "./lib/home";
import { BrainSide, clamp01, ease, lerp, pop } from "./lib/kit";
import { Cocci, Gingivalis, WhiteCell } from "./lib/microbes";
import { FEET } from "./lib/places";
import { ModernMicroscope } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BODY, BODY_W, BodyHighway, MOUTH, MOUTH_W, MicroscopeStudy, MouthWorld, STUDY, STUDY_FRAME, STUDY_LENS, STUDY_W } from "./lib/sets";
import { Travel, TravelShot, crossScene, gateCircle, travelEnd } from "./lib/travel";
import { CamKey, SafeShot, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT10_END;
export const T11 = {
  first: at("First stop", a0),
  arteries: at("your arteries and your heart", a0),
  strikingly: at("Even more strikingly", a0),
  dissected: at("dissected arterial plaques", a0),
  dna: at("detected DNA from oral pathogens", a0),
  walls: at("inside the artery walls", a0),
  treating: at("Treating gum disease", a0),
  erase: at("magically erase heart risk", a0),
  smoking: at("smoking", a0),
  pressure: at("blood pressure", a0),
  cholesterol: at("cholesterol", a0),
  matter: at("still matter enormously", a0),
  leaving: at("leaving your gums chronically infected", a0),
  gasoline: at("steady gasoline", a0),
  vascular: at("vascular inflammation", a0),
  vascEnd: endOf("vascular inflammation", a0),
  second: at("Second stop", a0),
  north: at("few inches north", a0),
  brain: at("your brain", a0),
  brainEnd: endOf("your brain", a0),
  deep: at("Deep inside the darkest", a0),
  keystone: at("keystone pathogen", a0),
  name: at("Its name is", a0),
  nameEnd: endOf("Its name is Porphyromonas gingivalis", a0),
  small: at("Even in small numbers", a0),
  saboteur: at("saboteur", a0),
  enzymes: at("specialized enzymes", a0),
  hijack: at("hijack and disarm", a0),
  paralyzing: at("paralyzing", a0),
  cranking: at("cranking up", a0),
  decades: at("For decades", a0),
  escaped: at("escaped into the bloodstream", a0),
  never: at("could never cross", a0),
  bbb: at("blood brain barrier", a0),
  wall: at("security wall", a0),
  toxins: at("microbes and toxins", a0),
  toxEnd: endOf("microbes and toxins", a0),
  jan: at("in January 2019", a0),
  dominy: at("Stephen Dominy", a0),
  sciAdv: at("Science Advances", a0),
  shock: at("sent shockwaves", a0),
  examined: at("When they examined", a0),
  postmortem: at("post mortem brain tissue", a0),
  traces: at("traces of", a0),
  signature: at("signature toxic", a0),
  gingipains: at("gingipains", a0),
  inside: at("sitting directly inside the brain", a0),
  neurons: at("alongside neurons", a0),
  concentration: at("the concentration", a0),
  tau: at("tau tangles", a0),
  damageEnd: endOf("neuronal damage", a0),
  test: at("To test how", a0),
  mice: at("healthy mice", a0),
  overTime: at("Over time", a0),
  colonized: at("colonized the", a0),
  neuroinf: at("neuroinflammation", a0),
  killed: at("killed neurons", a0),
  hippo: at("hippocampus", a0),
  surge: at("a surge in", a0),
  amyloid: at("amyloid beta", a0),
  sticky: at("sticky protein", a0),
};
export const ACT11_END = mid("plaques in Alzheimers disease", "Now lets be completely", a0);

const HEART = BODY.heart;
const PLAQUE = { x: HEART - 350, y: 486 } as const; // the yellow plaque bulge in the artery wall (BodyHighway)
const RIDER = { x: 1460, y: 400 } as const; // a bacterium riding the vessel (gateway → heart)
// head profile in the brain zone
const HEAD = { cx: 4860, brainX: 4840, brainY: 340, gumX: 5186, gumY: 584 } as const;
// gateways / travels
const H_RIDE: Travel = { kind: "circle", start: T11.first + 0.25, dur: 1.1, x: RIDER.x, y: RIDER.y, r: 34, rim: "#7a1f22", flash: "#ffe5ec", lines: true, innerBg: "#faece8" };
const XA0 = T11.dna - 0.25; // dive into the plaque → artery wall
const XA1 = XA0 + 1.1;
const XB0 = T11.vascEnd + 0.05; // pull back out of the plaque → heart
const XB1 = XB0 + 1.1;
const XC0 = T11.deep + 0.1; // dive into the head's gum → gum pocket
const XC1 = XC0 + 1.15;
const XD0 = T11.escaped - 0.1; // dive into the capillary → blood–brain barrier
const XD1 = XD0 + 1.1;
const XE0 = T11.jan - 0.35; // dive into the brain → the 2019 study
const XE1 = XE0 + 1.15;
const XF0 = T11.test - 0.3; // dive into the lens → the mouse study
const XF1 = XF0 + 1.2;

// ================================================================== A · BODY HIGHWAY (heart, head, BBB)
const BODY_KEYS: readonly CamKey[] = [
  [a0, 1.0, 960, 520],
  [H_RIDE.start, 1.0, 960, 520],
  [travelEnd(H_RIDE), 1.15, 2800, 470],
  [XB1, 1.15, 2800, 470],
  [XB1 + 0.9, 1.0, 3700, 500],
  [XB1 + 1.9, 1.2, 4600, 470],
  [XE0, 1.2, 4600, 470],
];
const Head: React.FC<{ readonly now: number }> = ({ now }) => {
  const o = ease(now, XB1 + 0.6, XB1 + 1.4);
  if (o <= 0.01) return null;
  const arrow = ease(now, T11.north, T11.north + 0.8);
  const brainP = pop(now, T11.brain);
  return (
    <g opacity={o}>
      <path
        d="M 4620 790 Q 4600 700 4560 620 Q 4500 470 4560 330 Q 4640 180 4860 172 Q 5080 170 5170 300 Q 5200 360 5196 420 L 5268 482 Q 5276 498 5256 504 L 5214 512 Q 5226 540 5214 552 Q 5226 566 5214 580 Q 5206 600 5214 622 Q 5220 690 5150 712 Q 5060 730 4990 720 Q 4960 760 4960 830"
        fill="#ffe3cf"
        stroke={INK}
        strokeWidth={3}
        opacity={0.95}
      />
      {/* lips + upper teeth (the gateway gum) */}
      <path d={`M ${HEAD.gumX - 40} 572 L ${HEAD.gumX + 26} 572 L ${HEAD.gumX + 26} 600 L ${HEAD.gumX - 40} 600 Z`} fill="#c7383a" stroke={INK} strokeWidth={2} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={HEAD.gumX - 36 + i * 20} y={580} width={18} height={16} rx={3} fill="#f4ecd6" stroke={INK} strokeWidth={1.4} />
      ))}
      <circle cx={5120} cy={380} r={9} fill={INK} />
      <g opacity={0.4 + 0.6 * brainP}>
        <BrainSide x={HEAD.brainX} y={HEAD.brainY} s={0.62} />
      </g>
      {arrow > 0.01 && (
        <g opacity={arrow} stroke="#2a6fb8" strokeWidth={7} fill="none" strokeLinecap="round" strokeDasharray="16 12">
          <path d={`M ${HEAD.gumX - 20} 556 Q ${HEAD.gumX - 60} ${lerp(556, 470, arrow)} ${lerp(HEAD.gumX - 20, 5020, arrow)} ${lerp(556, 440, arrow)}`} />
        </g>
      )}
    </g>
  );
};
const Body11: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, a0, H_RIDE.start);
  const plaqueK = lerp(0.6, 1, ease(now, T11.dissected, T11.dissected + 1.2));
  const bugs = now > T11.decades - 0.5;
  const bounce = (i: number) => {
    const ph = (now - T11.never) * 1.6 + i * 0.7;
    return now < T11.never ? lerp(3550, 3880, ease(now, XD1 + i * 0.2, XD1 + 1.4 + i * 0.2)) : 3880 + 110 * Math.abs(Math.sin(ph)) - 40;
  };
  const world = (ts: number) => (
    <BodyHighway plaque={plaqueK}>
      {/* rider bacterium (gateway to the heart) */}
      {ts < travelEnd(H_RIDE) && <Cocci x={RIDER.x + Math.sin(now * 2) * 4} y={RIDER.y} s={0.62} now={now} facing={1} opacity={ease(now, a0 - 0.2, a0 + 0.2)} />}
      {/* yellow-gold glow on the plaque while we look at it */}
      {now > T11.dissected - 0.2 && now < XA0 + 0.1 && <ellipse cx={PLAQUE.x} cy={PLAQUE.y} rx={150} ry={50} fill="none" stroke="#d8342c" strokeWidth={5} strokeDasharray="14 9" opacity={ease(now, T11.dissected, T11.dissected + 0.4)} />}
      <Framed item={ARCHIVE.atherosclerosisArteryCrossSection} x={2330} y={700} w={280} h={190} p={pop(now, T11.dissected + 0.2) * (1 - ease(now, XA0 - 0.3, XA0))} t={(now - T11.dissected) / 4} label="ARTERY PLAQUE (REAL)" />
      <Head now={now} />
      {/* P. gingivalis in the blood: bounce off the blood–brain barrier */}
      {bugs &&
        [0, 1, 2].map((i) => <Gingivalis key={i} x={bounce(i)} y={340 + i * 50} s={0.42} now={now} facing={1} opacity={ease(now, XD1, XD1 + 0.4) * (1 - ease(now, XE0 - 0.2, XE0))} />)}
      {now > T11.toxins - 0.1 &&
        [0, 1].map((i) => (
          <path key={i} transform={`translate(${3900 + 80 * Math.abs(Math.sin((now - T11.toxins) * 2 + i))} ${470 + i * 40})`} d="M 0 -14 Q 10 0 9 7 A 9 9 0 1 1 -9 7 Q -10 0 0 -14 Z" fill="#7cc35b" stroke={INK} strokeWidth={1.6} opacity={ease(now, T11.toxins - 0.1, T11.toxins + 0.3) * (1 - ease(now, XE0 - 0.2, XE0))} />
        ))}
      {now > T11.never - 0.1 && <NoSign x={BODY.bbb} y={470} r={120} p={pop(now, T11.never + 0.3) * (1 - ease(now, XE0 - 0.3, XE0))} />}
      {now > T11.wall - 0.1 && (
        <g transform="translate(3880 690)" opacity={ease(now, T11.wall - 0.1, T11.wall + 0.3) * (1 - ease(now, XE0 - 0.3, XE0))} {...O} strokeWidth={3}>
          <path d="M -34 -10 L -34 -40 Q -34 -74 0 -74 Q 34 -74 34 -40 L 34 -10" fill="none" stroke={INK} strokeWidth={12} />
          <path d="M -34 -10 L -34 -40 Q -34 -74 0 -74 Q 34 -74 34 -40 L 34 -10" fill="none" stroke="#c0c6ce" strokeWidth={6} />
          <rect x={-50} y={-14} width={100} height={84} rx={12} fill="#f4c542" />
          <circle cx={0} cy={22} r={10} fill={INK} />
        </g>
      )}
    </BodyHighway>
  );
  return (
    <>
      <TravelShot now={now} keys={BODY_KEYS} worldW={BODY_W} shot="body11" travels={[H_RIDE]} render={world} />
      {lead > 0.01 && <g opacity={lead}>{<BodyD now={now} />}</g>}
      <Screen>
        <Pill x={960} y={1000} t="FIRST STOP: YOUR ARTERIES + HEART" p={pop(now, T11.arteries) * (1 - ease(now, T11.strikingly - 0.2, T11.strikingly))} size={40} />
        <Pill x={960} y={1000} t="PLAQUES FROM DISEASED ARTERIES" p={pop(now, T11.dissected) * (1 - ease(now, XA0 - 0.2, XA0))} size={40} />
        <Pill x={960} y={1000} t="SECOND STOP: A FEW INCHES NORTH" p={pop(now, T11.north) * (1 - ease(now, T11.brain - 0.2, T11.brain))} size={40} />
        <Pill x={960} y={1000} t="YOUR BRAIN" p={pop(now, T11.brain) * (1 - ease(now, XC0 - 0.2, XC0))} size={46} fill="#f6e3ff" c="#6b3a8c" />
        <Pill x={960} y={1000} t="FOR DECADES: “IT CAN NEVER GET IN”" p={pop(now, XD1) * (1 - ease(now, T11.bbb - 0.2, T11.bbb))} size={38} />
        <Pill x={960} y={1000} t="THE BLOOD–BRAIN BARRIER" p={pop(now, T11.bbb) * (1 - ease(now, T11.wall - 0.2, T11.wall))} size={40} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={1000} t="A SEALED SECURITY WALL" p={pop(now, T11.wall) * (1 - ease(now, XE0 - 0.2, XE0))} size={40} fill="#dff1fb" c="#1f5f8b" />
      </Screen>
      <DayChip t="YEAR 1–5" p={1 - ease(now, XE0 - 0.3, XE0)} />
    </>
  );
};

// ================================================================== B · ARTERY WALL close-up
const ArteryWall: React.FC<{ readonly now: number }> = ({ now }) => {
  const dna = ease(now, T11.dna, T11.dna + 1.2);
  const fire = ease(now, T11.gasoline + 0.3, T11.vascular + 1.0);
  const pour = now > T11.gasoline - 0.3 ? ease(now, T11.gasoline - 0.3, T11.gasoline + 0.2) : 0;
  const risks = [
    { t: T11.smoking, s: "SMOKING", x: 520 },
    { t: T11.pressure, s: "BLOOD PRESSURE", x: 960 },
    { t: T11.cholesterol, s: "CHOLESTEROL", x: 1400 },
  ];
  const riskOut = 1 - ease(now, T11.leaving - 0.3, T11.leaving);
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#fbe9e4" />
      {/* lumen (blood flowing) */}
      <rect x={-20} y={420} width={1960} height={230} fill="#e46666" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => (
        <ellipse key={i} cx={((now * 160 + i * 240) % 2200) - 140} cy={470 + (i % 3) * 70} rx={34} ry={18} fill="#f59898" stroke={INK} strokeWidth={2} />
      ))}
      {/* artery wall (layers) with the plaque mound bulging into the lumen */}
      <path d="M -20 650 L 1960 650 L 1960 1100 L -20 1100 Z" fill="#f2b4b4" stroke={INK} strokeWidth={4} />
      <path d="M -20 760 L 1960 760" stroke="#d98b8b" strokeWidth={6} />
      <path d="M 560 652 Q 960 480 1360 652 Z" fill="#ecc95d" stroke={INK} strokeWidth={4} />
      <path d="M 560 652 Q 960 760 1360 652" fill="#ecc95d" stroke="none" />
      {[680, 820, 960, 1100, 1240].map((x, i) => (
        <Helix key={x} x={x} y={i % 2 ? 640 : 700} s={0.75} o={clamp01(dna * 5 - i * 0.6)} />
      ))}
      <Pill x={960} y={880} t="ORAL-BACTERIA DNA IN THE PLAQUE" p={pop(now, T11.dna + 0.4) * riskOut} size={38} fill="#f1e6ff" c="#5b3a8c" />
      <SrcChip x={960} y={970} t="HARASZTHY ET AL. · J PERIODONTOL · 2000" p={pop(now, T11.walls) * riskOut} />
      <Pill x={960} y={96} t="INSIDE THE ARTERY WALL" p={pop(now, XA1 - 0.2) * (1 - ease(now, T11.treating - 0.2, T11.treating))} size={40} />
      <Pill x={960} y={96} t="NOT A MAGIC ERASER" p={pop(now, T11.erase) * (1 - ease(now, T11.smoking - 0.2, T11.smoking))} size={42} />
      <Pill x={960} y={96} t="STILL MATTER ENORMOUSLY" p={pop(now, T11.matter) * (1 - ease(now, T11.leaving - 0.2, T11.leaving))} size={40} />
      {/* the other big risks */}
      {risks.map((r) => (
        <g key={r.s} opacity={clamp01(pop(now, r.t) * 1.6) * riskOut} transform={`translate(${r.x} 280)`}>
          <rect x={-170} y={-100} width={340} height={200} rx={22} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
          <T x={0} y={74} t={r.s} size={r.s.length > 12 ? 30 : 34} c={PAL.navy} />
          {r.s === "SMOKING" && (
            <g {...O} strokeWidth={2.4}>
              <rect x={-90} y={-30} width={150} height={26} rx={6} fill="#ffffff" />
              <rect x={60} y={-30} width={34} height={26} rx={4} fill="#e9a35b" />
              <path d="M -100 -40 Q -120 -60 -100 -78" fill="none" stroke="#9aa3ad" strokeWidth={5} />
            </g>
          )}
          {r.s === "BLOOD PRESSURE" && (
            <g {...O} strokeWidth={2.4}>
              <path d="M -70 0 A 70 70 0 0 1 70 0 Z" fill="#eaf4ff" />
              <path d="M 0 0 L 44 -48" stroke="#d8342c" strokeWidth={6} />
              <circle cx={0} cy={0} r={8} fill={INK} />
            </g>
          )}
          {r.s === "CHOLESTEROL" && <path d="M 0 -76 Q 40 -20 36 4 A 36 36 0 1 1 -36 4 Q -40 -20 0 -76 Z" fill="#ecc95d" stroke={INK} strokeWidth={2.6} />}
        </g>
      ))}
      {/* gasoline on the fire */}
      {pour > 0.01 && (
        <g transform={`translate(1500 330) rotate(${lerp(0, -32, pour)})`} opacity={pour} {...O} strokeWidth={3}>
          <rect x={-70} y={-80} width={140} height={160} rx={14} fill="#d8342c" />
          <path d="M -40 -80 L -40 -110 L 10 -110" fill="none" stroke={INK} strokeWidth={10} />
          <path d="M 70 -60 L 130 -100 L 140 -86 L 80 -44 Z" fill="#9aa3ad" />
          <T x={0} y={14} t="GAS" size={34} c="#ffffff" />
        </g>
      )}
      {pour > 0.5 &&
        [0, 1, 2, 3].map((i) => (
          <path key={i} transform={`translate(${1610 - i * 50 - ((now * 220 + i * 60) % 180)} ${300 + ((now * 260 + i * 80) % 260)})`} d="M 0 -10 Q 7 0 6 5 A 6 6 0 1 1 -6 5 Q -7 0 0 -10 Z" fill="#f4c542" stroke={INK} strokeWidth={1.4} />
        ))}
      {[620, 760, 900, 1040, 1180, 1300].map((x, i) => (
        <Flame key={x} x={x} y={640 - (i % 2) * 20} s={lerp(0.2, 1.1, fire) * Math.min(1, pop(now, T11.gasoline + 0.3 + i * 0.08))} now={now} />
      ))}
      <Pill x={960} y={96} t="GASOLINE ON VASCULAR INFLAMMATION" p={pop(now, T11.gasoline) * (1 - ease(now, XB0, XB0 + 0.3))} size={38} fill="#ffe8d4" c="#b2492a" />
      <SrcChip x={960} y={970} t="AHA SCIENTIFIC STATEMENT 2026: A REAL, INDEPENDENT LINK" p={pop(now, T11.vascular)} />
    </Screen>
  );
};

// ================================================================== C · GUM POCKET (P. gingivalis)
const TR = MOUTH.trench;
const CAP = { x: TR + 210, y: 860, r: 40 } as const; // capillary under the pocket (gateway → bloodstream)
const POCKET_KEYS: readonly CamKey[] = [
  [XC1, 1.5, TR, 760],
  [T11.small, 1.5, TR, 760],
  [T11.decades, 1.55, TR + 60, 780],
  [XD0, 1.55, TR + 60, 780],
];
const Pocket: React.FC<{ readonly now: number }> = ({ now }) => {
  const g = ease(now, T11.name, T11.name + 0.6);
  const zap = ease(now, T11.hijack, T11.paralyzing + 0.6);
  const fire = ease(now, T11.cranking, T11.cranking + 0.9);
  const slip = ease(now, T11.decades + 0.6, XD0);
  const gx = lerp(TR - 20, CAP.x, slip);
  const gy = lerp(720, CAP.y, slip);
  return (
    <>
      <SafeShot now={now} keys={POCKET_KEYS} worldW={MOUTH_W} shot="pocket11">
        <MouthWorld pellicle={1} biofilm={1} tartar={1} inflame={1} pocket={1} bone={1} now={now}>
          {/* capillary in the gum under the pocket */}
          <circle cx={CAP.x} cy={CAP.y} r={CAP.r + 10} fill="#b82d2d" stroke={INK} strokeWidth={3} />
          <circle cx={CAP.x} cy={CAP.y} r={CAP.r} fill="#e46666" stroke="none" />
          {/* the disarmed white cells */}
          {[-250, 230].map((dx) => (
            <g key={dx} opacity={ease(now, XC1, XC1 + 0.5)}>
              <g opacity={1 - 0.55 * zap}>
                <WhiteCell x={TR + dx} y={760} s={0.8} now={zap > 0.5 ? 0 : now} facing={dx < 0 ? 1 : -1} />
              </g>
              {zap > 0.5 && <T x={TR + dx + 40} y={700} t="z z" size={34} c="#5b6070" o={zap} />}
            </g>
          ))}
          {/* saboteur enzymes flying to the white cells */}
          {now > T11.enzymes - 0.2 && now < T11.decades &&
            [0, 1, 2, 3].map((i) => {
              const k = clamp01((now - T11.enzymes - i * 0.25) / 1.2);
              const tx = i % 2 ? TR + 230 : TR - 250;
              return <Chomper key={i} x={lerp(TR, tx, k)} y={lerp(700, 740, k) + Math.sin(now * 5 + i) * 8} s={0.95} now={now} facing={i % 2 ? 1 : -1} o={ease(now, T11.enzymes - 0.2, T11.enzymes + 0.2) * (1 - ease(now, T11.decades - 0.4, T11.decades))} />;
            })}
          {[-320, -160, 150, 320].map((dx, i) => (
            <Flame key={dx} x={TR + dx} y={860} s={0.8 * fire * Math.min(1, pop(now, T11.cranking + i * 0.08))} now={now} />
          ))}
          <Gingivalis x={gx} y={gy} s={lerp(1.1, 0.45, slip)} now={now} facing={1} opacity={g} />
        </MouthWorld>
      </SafeShot>
      <Screen>
        <rect x={0} y={0} width={1920} height={1080} fill="#1d1630" opacity={0.18 * (1 - ease(now, T11.small - 0.3, T11.small + 0.5))} stroke="none" />
        <Pill x={960} y={96} t="THE DARKEST, OXYGEN-STARVED POCKETS" p={pop(now, XC1 - 0.1) * (1 - ease(now, T11.keystone - 0.2, T11.keystone))} size={38} />
        <Pill x={960} y={96} t="A “KEYSTONE PATHOGEN”" p={pop(now, T11.keystone) * (1 - ease(now, T11.small - 0.2, T11.small))} size={42} fill={RED_BG} c={RED} />
        <Pill x={560} y={1000} t="PORPHYROMONAS GINGIVALIS" p={pop(now, T11.name + 0.2) * (1 - ease(now, T11.decades - 0.2, T11.decades))} size={36} fill="#f1e6ff" c="#5b3a8c" />
        <Framed item={ARCHIVE.porphyromonasGingivalis} x={1620} y={330} w={300} h={280} p={pop(now, T11.nameEnd) * (1 - ease(now, T11.decades - 0.3, T11.decades))} t={(now - T11.nameEnd) / 5} label="P. GINGIVALIS (REAL)" />
        <Pill x={960} y={96} t="EVEN IN SMALL NUMBERS: A SABOTEUR" p={pop(now, T11.saboteur) * (1 - ease(now, T11.hijack - 0.2, T11.hijack))} size={38} />
        <Pill x={960} y={96} t="ENZYMES DISARM YOUR IMMUNE CELLS" p={pop(now, T11.hijack) * (1 - ease(now, T11.cranking - 0.2, T11.cranking))} size={38} />
        <Pill x={960} y={96} t="...AND CRANK UP INFLAMMATION" p={pop(now, T11.cranking) * (1 - ease(now, T11.decades - 0.2, T11.decades))} size={40} fill="#ffe8d4" c="#b2492a" />
        <Pill x={960} y={96} t="ESCAPING INTO THE BLOODSTREAM" p={pop(now, T11.decades + 0.3) * (1 - ease(now, XD0, XD0 + 0.3))} size={38} />
      </Screen>
      <DayChip t="YEAR 1–5" p={1} />
    </>
  );
};

// ================================================================== D · THE 2019 STUDY (journal frame → lens)
const STUDY_KEYS: readonly CamKey[] = [
  [XE1, 1.25, STUDY.frame, 400],
  [T11.examined - 0.2, 1.25, STUDY.frame, 400],
  [T11.examined + 0.6, 1.0, 2350, 540],
  [T11.examined + 1.5, 1.15, STUDY_LENS.x, 470],
  [XF0, 1.15, STUDY_LENS.x, 470],
];
const NEURONS: readonly (readonly [number, number])[] = [
  [-180, -120],
  [120, -170],
  [210, 60],
  [-60, 140],
  [-230, 90],
];
const Neuron: React.FC<{ readonly x: number; readonly y: number; readonly tangle: number; readonly hl: number }> = ({ x, y, tangle, hl }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      return <path key={i} d={`M 0 0 Q ${Math.cos(a) * 40} ${Math.sin(a) * 30} ${Math.cos(a) * 70} ${Math.sin(a) * 70}`} fill="none" stroke="#8a4f9e" strokeWidth={6} strokeLinecap="round" />;
    })}
    <circle r={26} fill="#c79bd8" stroke={INK} strokeWidth={2.4} />
    {tangle > 0.01 && <path d="M -14 -6 Q -6 -18 2 -6 Q 10 6 16 -6 M -12 8 Q -2 -2 8 10" fill="none" stroke="#3a1c42" strokeWidth={4} strokeLinecap="round" opacity={tangle} />}
    {hl > 0.01 && <circle r={46} fill="none" stroke="#2a6fb8" strokeWidth={5} strokeDasharray="10 7" opacity={hl} />}
  </g>
);
const Study: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = `lens${useSid()}`;
  const L0 = STUDY_LENS;
  const tissue = ease(now, T11.postmortem, T11.postmortem + 0.8);
  const dna = ease(now, T11.traces, T11.traces + 0.8);
  const chomp = ease(now, T11.gingipains, T11.gingipains + 1.2);
  const tangle = ease(now, T11.tau - 0.3, T11.tau + 1.2);
  const hl = ease(now, T11.neurons - 0.1, T11.neurons + 0.3) * (1 - ease(now, T11.concentration, T11.concentration + 0.4));
  const journal = 1 - ease(now, T11.examined + 0.4, T11.examined + 1.0);
  return (
    <>
      <SafeShot now={now} keys={STUDY_KEYS} worldW={STUDY_W} shot="study11">
        <MicroscopeStudy>
          <ModernMicroscope x={STUDY.scope} y={FEET - 290} s={1.4} />
          {/* the journal page in the wall frame */}
          {journal > 0.01 && (
            <g opacity={journal}>
              <rect x={STUDY_FRAME.x + 20} y={STUDY_FRAME.y + 16} width={STUDY_FRAME.w - 40} height={STUDY_FRAME.h - 32} fill="#ffffff" stroke={INK} strokeWidth={2} />
              <rect x={STUDY_FRAME.x + 20} y={STUDY_FRAME.y + 16} width={STUDY_FRAME.w - 40} height={62} fill="#1f5f8b" stroke={INK} strokeWidth={2} />
              <T x={STUDY.frame} y={STUDY_FRAME.y + 58} t="SCIENCE ADVANCES" size={32} c="#ffffff" />
              <T x={STUDY.frame} y={STUDY_FRAME.y + 120} t="JANUARY 2019" size={30} c={PAL.navy} o={ease(now, XE1 - 0.2, XE1 + 0.3)} />
              <T x={STUDY.frame} y={STUDY_FRAME.y + 170} t="DOMINY ET AL." size={34} c={RED} o={ease(now, T11.dominy, T11.dominy + 0.3)} />
              {[0, 1, 2].map((i) => (
                <rect key={i} x={STUDY_FRAME.x + 60} y={STUDY_FRAME.y + 200 + i * 26} width={STUDY_FRAME.w - 120 - (i === 2 ? 90 : 0)} height={10} rx={4} fill="#c7ccd6" stroke="none" />
              ))}
            </g>
          )}
          {/* lens: post-mortem tissue */}
          <defs>
            <clipPath id={id}>
              <circle cx={L0.x} cy={L0.y} r={L0.r} />
            </clipPath>
          </defs>
          {tissue > 0.01 && (
            <g clipPath={`url(#${id})`} opacity={tissue}>
              <rect x={L0.x - L0.r} y={L0.y - L0.r} width={L0.r * 2} height={L0.r * 2} fill="#f7dbe6" stroke="none" />
              {NEURONS.map(([dx, dy], i) => (
                <Neuron key={i} x={L0.x + dx} y={L0.y + dy} tangle={tangle} hl={hl} />
              ))}
              {[
                [-60, -40],
                [70, 0],
                [-120, 30],
              ].map(([dx, dy], i) => (
                <Helix key={i} x={L0.x + dx} y={L0.y + dy} s={0.6} o={clamp01(dna * 3 - i * 0.7)} />
              ))}
              {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                <Chomper key={i} x={L0.x - 200 + i * 66 + Math.sin(now * 2 + i) * 10} y={L0.y + 230 - (i % 3) * 120 + Math.cos(now * 2 + i) * 8} s={0.8} now={now} facing={i % 2 ? 1 : -1} o={clamp01(chomp * 3 - i * 0.3)} />
              ))}
            </g>
          )}
        </MicroscopeStudy>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="JANUARY 2019 · AN INTERNATIONAL TEAM" p={pop(now, XE1 - 0.1) * (1 - ease(now, T11.shock - 0.2, T11.shock))} size={38} />
        <Pill x={960} y={96} t="SHOCKWAVES: DENTISTRY + NEUROLOGY" p={pop(now, T11.shock) * (1 - ease(now, T11.examined - 0.2, T11.examined))} size={38} fill="#fff6c8" />
        <Pill x={960} y={80} t="POST-MORTEM ALZHEIMER’S BRAIN TISSUE" p={pop(now, T11.postmortem) * (1 - ease(now, T11.traces - 0.2, T11.traces))} size={36} />
        <Pill x={960} y={80} t="TRACES OF P. GINGIVALIS DNA" p={pop(now, T11.traces) * (1 - ease(now, T11.signature - 0.2, T11.signature))} size={38} fill="#f1e6ff" c="#5b3a8c" />
        <Pill x={960} y={80} t="ITS TOXIC ENZYMES: GINGIPAINS" p={pop(now, T11.gingipains) * (1 - ease(now, T11.neurons - 0.2, T11.neurons))} size={38} fill="#ffe8d4" c="#b2492a" />
        <Pill x={960} y={80} t="RIGHT BESIDE NEURONS" p={pop(now, T11.neurons) * (1 - ease(now, T11.concentration - 0.2, T11.concentration))} size={38} />
        <Pill x={960} y={80} t="MORE GINGIPAINS ↔ MORE TAU TANGLES" p={pop(now, T11.concentration + 0.3) * (1 - ease(now, XF0, XF0 + 0.3))} size={36} fill={RED_BG} c={RED} />
        <Framed item={ARCHIVE.neurofibrillaryTanglesHistology} x={1665} y={430} w={330} h={244} p={pop(now, T11.tau) * (1 - ease(now, XF0 - 0.2, XF0))} t={(now - T11.tau) / 4} label="TAU TANGLES (REAL)" />
        <SrcChip x={300} y={1000} t="DOMINY ET AL. · SCI ADV · 2019" p={pop(now, T11.sciAdv) * (1 - ease(now, XF0 - 0.2, XF0))} />
      </Screen>
    </>
  );
};

// ================================================================== E · MOUSE STUDY
const MOUSE = { x: 760, y: 820, s: 3 } as const;
const BUB = { x: 1450, y: 420, r: 230 } as const;
export const MouseLab: React.FC<{ readonly now: number }> = ({ now }) => {
  const id = `bub${useSid()}`;
  const g = ease(now, T11.mice, T11.mice + 0.6);
  const path = ease(now, T11.overTime, T11.colonized + 0.4);
  const bub = ease(now, T11.overTime - 0.2, T11.overTime + 0.4);
  const col = ease(now, T11.colonized, T11.colonized + 0.8);
  const fire = ease(now, T11.neuroinf, T11.neuroinf + 0.8);
  const dead = ease(now, T11.killed, T11.killed + 1.2);
  const hip = ease(now, T11.hippo - 0.1, T11.hippo + 0.4);
  const amy = ease(now, T11.amyloid - 0.1, T11.sticky + 1.0);
  const mouth = { x: MOUSE.x + 76 * MOUSE.s, y: MOUSE.y - 22 * MOUSE.s };
  const sx = lerp(mouth.x, BUB.x - 40, path);
  const sy = lerp(mouth.y, BUB.y + 60, path) - Math.sin(path * Math.PI) * 120;
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#e3f1ea" />
      <rect x={-20} y={900} width={1960} height={200} fill="#c6ddd0" stroke={INK} strokeWidth={3} />
      {/* cage */}
      <g {...O} strokeWidth={3}>
        <rect x={330} y={470} width={960} height={430} rx={14} fill="#f6fbff" opacity={0.6} />
        {Array.from({ length: 13 }, (_, i) => (
          <path key={i} d={`M ${330 + i * 80} 470 L ${330 + i * 80} 900`} stroke="#9aa3ad" strokeWidth={4} />
        ))}
        <rect x={310} y={448} width={1000} height={30} rx={10} fill="#9aa3ad" />
      </g>
      <Mouse x={MOUSE.x} y={MOUSE.y} s={MOUSE.s} facing={1} happy={now < T11.neuroinf} />
      {/* P. gingivalis put in the mouth, then the trip to the brain */}
      <Gingivalis x={now < T11.overTime ? mouth.x + 26 : sx} y={now < T11.overTime ? mouth.y + 10 : sy} s={0.32} now={now} facing={1} opacity={g * (1 - ease(now, T11.colonized + 0.3, T11.colonized + 0.6))} />
      {path > 0.01 && <path d={`M ${mouth.x} ${mouth.y} Q ${(mouth.x + BUB.x) / 2} ${BUB.y - 90} ${BUB.x - 40} ${BUB.y + 60}`} fill="none" stroke="#2a6fb8" strokeWidth={6} strokeDasharray="14 10" opacity={0.8 * path} />}
      {/* the mouse's brain in a bubble */}
      {bub > 0.01 && (
        <g opacity={bub}>
          <circle cx={BUB.x} cy={BUB.y} r={BUB.r + 12} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <defs>
            <clipPath id={id}>
              <circle cx={BUB.x} cy={BUB.y} r={BUB.r} />
            </clipPath>
          </defs>
          <g clipPath={`url(#${id})`}>
            <rect x={BUB.x - BUB.r} y={BUB.y - BUB.r} width={BUB.r * 2} height={BUB.r * 2} fill="#fbeff5" stroke="none" />
            <BrainSide x={BUB.x} y={BUB.y - 10} s={0.62} />
            {/* hippocampus (curled, lower middle) */}
            <path d={`M ${BUB.x - 70} ${BUB.y + 60} Q ${BUB.x - 20} ${BUB.y + 120} ${BUB.x + 40} ${BUB.y + 80} Q ${BUB.x + 70} ${BUB.y + 50} ${BUB.x + 40} ${BUB.y + 30} Q ${BUB.x + 10} ${BUB.y + 20} ${BUB.x + 10} ${BUB.y + 50}`} fill="none" stroke={hip > 0.5 ? "#d8342c" : "#b0739c"} strokeWidth={14} strokeLinecap="round" />
            {[
              [-90, -70],
              [-20, -110],
              [80, -60],
              [-110, 20],
              [110, 10],
            ].map(([dx, dy], i) => (
              <circle key={i} cx={BUB.x + dx} cy={BUB.y + dy} r={12} fill={dead > (i + 1) / 6 ? "#9aa3ad" : "#c79bd8"} stroke={INK} strokeWidth={2} opacity={dead > (i + 1) / 6 ? 0.5 : 1} />
            ))}
            {[0, 1, 2].map((i) => (
              <Gingivalis key={i} x={BUB.x - 80 + i * 80} y={BUB.y - 140 + (i % 2) * 40} s={0.3} now={now} facing={i % 2 ? -1 : 1} opacity={col} />
            ))}
            {[-120, -40, 50, 130].map((dx, i) => (
              <Flame key={dx} x={BUB.x + dx} y={BUB.y + 170} s={0.55 * fire * Math.min(1, pop(now, T11.neuroinf + i * 0.08))} now={now} />
            ))}
            {[
              [-60, -10],
              [60, -20],
              [0, 100],
              [-130, 100],
              [130, 110],
            ].map(([dx, dy], i) => (
              <ellipse key={i} cx={BUB.x + dx} cy={BUB.y + dy} rx={26 * clamp01(amy * 2 - i * 0.25)} ry={18 * clamp01(amy * 2 - i * 0.25)} fill="#f4c542" stroke={INK} strokeWidth={2} opacity={0.9} />
            ))}
          </g>
          <T x={BUB.x} y={BUB.y - BUB.r - 26} t="MOUSE BRAIN" size={30} c={PAL.navy} />
        </g>
      )}
      <Pill x={960} y={96} t="THE TEST: HEALTHY MICE" p={pop(now, XF1 - 0.1) * (1 - ease(now, T11.overTime - 0.2, T11.overTime))} size={40} />
      <Pill x={960} y={96} t="IT DIDN’T STAY IN THE MOUTH" p={pop(now, T11.overTime) * (1 - ease(now, T11.colonized - 0.2, T11.colonized))} size={40} />
      <Pill x={960} y={96} t="IT COLONIZED THE BRAIN" p={pop(now, T11.colonized) * (1 - ease(now, T11.neuroinf - 0.2, T11.neuroinf))} size={40} fill={RED_BG} c={RED} />
      <Pill x={960} y={96} t="NEUROINFLAMMATION" p={pop(now, T11.neuroinf) * (1 - ease(now, T11.killed - 0.2, T11.killed))} size={42} fill="#ffe8d4" c="#b2492a" />
      <Pill x={960} y={96} t="NEURONS DIED IN THE HIPPOCAMPUS" p={pop(now, T11.killed) * (1 - ease(now, T11.surge - 0.2, T11.surge))} size={38} />
      <Pill x={BUB.x} y={BUB.y + BUB.r + 60} t="THE MEMORY HUB" p={pop(now, T11.hippo + 0.4) * (1 - ease(now, T11.surge - 0.2, T11.surge))} size={34} />
      <Pill x={960} y={96} t="A SURGE IN AMYLOID-BETA" p={pop(now, T11.surge)} size={42} fill="#fff6c8" c="#8a5a00" />
      <Framed item={ARCHIVE.amyloidPlaqueHistology} x={1640} y={850} w={300} h={170} p={pop(now, T11.sticky)} t={(now - T11.sticky) / 4} label="AMYLOID PLAQUES (REAL)" />
      <SrcChip x={560} y={1010} t="MOUSE STUDY · DOMINY ET AL. 2019" p={pop(now, XF1)} />
    </Screen>
  );
};

const PLAQUE_GATE = gateCircle(BODY_KEYS, XA0, BODY_W, PLAQUE.x, PLAQUE.y, 46);
const PLAQUE_GATE_OUT = gateCircle(BODY_KEYS, XB1, BODY_W, PLAQUE.x, PLAQUE.y, 46);
const GUM_GATE = gateCircle(BODY_KEYS, XC0, BODY_W, HEAD.gumX - 8, HEAD.gumY, 30);
const CAP_GATE = gateCircle(POCKET_KEYS, XD0, MOUTH_W, CAP.x, CAP.y, CAP.r);
const BRAIN_GATE = gateCircle(BODY_KEYS, XE0, BODY_W, HEAD.brainX, HEAD.brainY, 70);
const LENS_GATE = gateCircle(STUDY_KEYS, XF0, STUDY_W, STUDY_LENS.x, STUDY_LENS.y, STUDY_LENS.r);
export const ACT11_SCENES = [
  mkScene("A11-Body1", a0, XA0, Body11),
  crossScene("A11-X-Plaque", XA0, XA1, { outer: Body11, inner: ArteryWall, portal: PLAQUE_GATE, rim: "#a8772f", flash: "#fff6d8", innerBg: "#fbe9e4", lines: true }),
  mkScene("A11-Wall", XA1, XB0, ArteryWall),
  crossScene("A11-X-PlaqueOut", XB0, XB1, { outer: Body11, inner: ArteryWall, reverse: true, portal: PLAQUE_GATE_OUT, flash: "#fff6d8", innerBg: "#fbe9e4", lines: true }),
  mkScene("A11-Body2", XB1, XC0, Body11),
  crossScene("A11-X-Gum", XC0, XC1, { outer: Body11, inner: Pocket, portal: GUM_GATE, rim: "#c7383a", flash: "#ffe5ec", innerBg: "#f6c9cf", lines: true }),
  mkScene("A11-Pocket", XC1, XD0, Pocket),
  crossScene("A11-X-Cap", XD0, XD1, { outer: Pocket, inner: Body11, portal: CAP_GATE, rim: "#7a1f22", flash: "#ffe5ec", innerBg: "#faece8", lines: true }),
  mkScene("A11-Body3", XD1, XE0, Body11),
  crossScene("A11-X-Brain", XE0, XE1, { outer: Body11, inner: Study, portal: BRAIN_GATE, rim: "#b0739c", flash: "#f6e3ff", innerBg: "#e7dfc4", lines: true }),
  mkScene("A11-Study", XE1, XF0, Study),
  crossScene("A11-X-Lens", XF0, XF1, { outer: Study, inner: MouseLab, portal: LENS_GATE, rim: "#3d405b", flash: "#eaf8ff", innerBg: "#e3f1ea", lines: true }),
  mkScene("A11-Mouse", XF1, ACT11_END, MouseLab),
];

export const ACT11_SFX: SfxCue[] = [
  cue(H_RIDE.start + 0.05, "whoosh"),
  cue(T11.arteries, "pop"),
  cue(T11.dissected, "camera-shutter"),
  cue(T11.dissected + 0.4, "pop-small"),
  cue(XA0 + 0.05, "whoosh-soft"),
  cue(T11.dna + 0.4, "sparkle-twinkle"),
  cue(T11.walls, "marker"),
  cue(T11.erase, "pop-small"),
  cue(T11.smoking, "pop"),
  cue(T11.pressure, "pop"),
  cue(T11.cholesterol, "pop"),
  cue(T11.matter, "ding"),
  cue(T11.gasoline, "swipe"),
  cue(T11.gasoline + 0.4, "drip"),
  cue(T11.vascular, "click"),
  cue(XB0 + 0.05, "whoosh-soft"),
  cue(T11.second + 0.2, "whoosh"),
  cue(T11.north, "pop-small"),
  cue(T11.brain, "ding"),
  cue(XC0 + 0.05, "whoosh"),
  cue(T11.keystone, "pop"),
  cue(T11.name + 0.2, "pop-small"),
  cue(T11.nameEnd, "camera-shutter"),
  cue(T11.saboteur, "swipe"),
  cue(T11.enzymes, "pop-small"),
  cue(T11.hijack + 0.5, "neuron-zap", 0.6),
  cue(T11.cranking, "click"),
  cue(XD0 + 0.05, "whoosh-soft"),
  cue(T11.never + 0.3, "boing"),
  cue(T11.bbb, "pop"),
  cue(T11.wall, "clink", 0.5),
  cue(T11.toxins, "pop-small"),
  cue(XE0 + 0.05, "whoosh"),
  cue(T11.dominy, "marker"),
  cue(T11.shock, "pop"),
  cue(T11.examined + 0.1, "whoosh-soft"),
  cue(T11.postmortem, "click"),
  cue(T11.traces, "sparkle-twinkle"),
  cue(T11.gingipains, "pop"),
  cue(T11.neurons, "pop-small"),
  cue(T11.tau, "camera-shutter"),
  cue(XF0 + 0.05, "whoosh"),
  cue(T11.mice, "pop-small"),
  cue(T11.overTime, "swipe"),
  cue(T11.colonized, "pop"),
  cue(T11.neuroinf, "click"),
  cue(T11.killed, "ding"),
  cue(T11.surge, "pop"),
  cue(T11.sticky, "camera-shutter"),
];
