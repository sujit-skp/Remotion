// Story 15 v2 · ACT 5 (Part 5): "In 1965, a Norwegian periodontist…" → "…a periodontal pocket." (Claude, 2026-12-01)
//  0  JOIN: Part 4's last look (molars + 1965 card) for a beat → cream fade into the lab.
//  A  AARHUS LAB 1965 (existing set): Löe (name tag; no free portrait) + Theilade + Jensen (name tags) → the paper's
//     title card on the easel (citation: J Periodontol 1965) → three dental students, clean smiles → STOP ALL ORAL HYGIENE:
//     brush ✗ floss ✗ NOTHING → day dots light up on the chart; Löe at the microscope (real Gram-stained gum bacteria) →
//     DAY 10–21: twelve volunteer faces turn red one by one → MOST? ✗ BAD GENETICS? ✗ → EVERY SINGLE ONE.
//  B  GUMS (mouth world): TURTLENECK COLLAR → swell, puffy, red/purple (real gingivitis photo) → apple + crusty bread,
//     COPPER, pink smear → FRAGILE? ✗ TOO ROUGH? ✗ → BATTLE SCAR: white blood cells march in, vessel widens, wall off the
//     bacteria, capillaries tear → brushing again: spirochetes (real stain) vanish, gums calm → REVERSIBLE siren →
//     siren IGNORED → camera glides to the trench: tartar pushes down, seal gives way, 1–3 MM probe (real probe photo) →
//     the trench deepens: PERIODONTAL POCKET.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT4_END, Mouth4b } from "./act4";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, Loe, NameTag, O, PAL, Person, Student } from "./lib/cast";
import { NoSign, Sparkle, T, fit, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Spirochete, WhiteCell } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Apple, BloodVessel, ModernMicroscope, Probe, Toothbrush } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Travel, TravelShot, crossScene, gateCircle, travelEnd } from "./lib/travel";
import { AARHUS, AARHUS_EASEL, AARHUS_W, AarhusLab, MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { SvgImg } from "./lib/ui";
import { CamKey, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const e0 = ACT4_END;
export const T5 = {
  periodontist: at("Norwegian periodontist", e0),
  colleagues: at("alongside colleagues", e0),
  jensen: at("Jensen", e0),
  paper: at("landmark paper", e0),
  title: at("Experimental Gingivitis in Man", e0),
  recruited: at("They recruited healthy volunteers", e0),
  students: at("mostly dental students", e0),
  spotless: at("spotless gums", e0),
  instruction: at("one simple instruction", e0),
  stopAll: at("stop all oral hygiene", e0),
  noBrush: at("No brushing", e0),
  noFloss: at("No flossing", e0),
  nothing: at("Nothing", at("No flossing", e0)),
  watched: at("the scientists watched", e0),
  samples: at("tiny bacterial samples", e0),
  microscope: at("under a microscope", e0),
  day10: at("between Day 10 and Day 21", e0),
  every: at("every single volunteer", e0),
  gingivitis: at("developed clinical gingivitis", e0),
  notMost: at("Not most of them", e0),
  genetics: at("bad genetics", e0),
  everyOne: at("Every single one", at("bad genetics", e0)),
  gums: at("Your gums", e0),
  collar: at("turtleneck collar", e0),
  swell: at("begin to swell", e0),
  puffy: at("puffy shiny", e0),
  red: at("deep red", e0),
  apple: at("like an apple", e0),
  bread: at("crusty piece of bread", e0),
  copper: at("you taste copper", e0),
  pull: at("pull the apple away", e0),
  smear: at("smear of pink blood", e0),
  assume: at("Most people assume", e0),
  fragile: at("are fragile", e0),
  rough: at("brushing is too rough", e0),
  opposite: at("exact opposite", e0),
  scar: at("Bleeding is a battle scar", e0),
  recognizes: at("immune system recognizes", e0),
  invasion: at("active invasion", e0),
  widens: at("widens the tiny blood vessels", e0),
  white: at("white blood cells", e0),
  wall: at("wall off the bacteria", e0),
  engorged: at("engorged thin and fragile", e0),
  tears: at("tears the microscopic capillaries", e0),
  again: at("start brushing again", e0),
  seven: at("within about seven days", e0),
  spiro: at("spirochetes vanished", e0),
  calmed: at("inflammation calmed down", e0),
  normal: at("returned to normal", e0),
  siren: at("reversible warning siren", e0),
  ignore: at("you ignore the siren", e0),
  pushing: at("keeps pushing downward", e0),
  seal: at("delicate seal", e0),
  givesWay: at("finally gives way", e0),
  detaches: at("The collar detaches", e0),
  groove: at("one to three millimeter groove", e0),
  trench: at("dark airless trench", e0),
  pocket: at("periodontal pocket", e0),
};
export const ACT5_END = mid("periodontal pocket", "Now the game changes", e0);
// Gateway travels (user, 2026-12-01: zoom travel, no slides / no plain cuts).
const X0_1 = ACT4_END + 1.25; // dive into Part 4's "1965" card -> Aarhus lab
const SW_B = (endOf("Every single one", T5.genetics) + T5.gums) / 2;
const XG0 = SW_B - 0.6; // dive into a red-gummed volunteer's smile -> gums
const XG1 = XG0 + 1.2;
const CHART_CARD = { x: AARHUS.chart - 300, y: 150, w: 600, h: 310 } as const;
const L_PAPER: Travel = { kind: "rect", start: T5.recruited - 1.0, dur: 1.2, ...CHART_CARD, fadeIn: [0.25, 0.6] };
const L_LAMP: Travel = { kind: "circle", start: T5.watched - 1.0, dur: 1.2, x: AARHUS.chair1 - 30, y: 290, r: 56, flash: "#ffffff", innerBg: "#fffbe6", fadeIn: [0.3, 0.7] };
const PINK = "#fad6de";

// ================================================================== helpers
const Pill: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly c?: string; readonly strike?: boolean }> = ({ x, y, t, p, size = 40, fill = PAL.paper, c = PAL.navy, strike }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 48;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={16} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.36} t={t} size={size} c={c} />
        {strike && <path d={`M ${-w / 2 + 12} ${size * 0.5} L ${w / 2 - 12} ${-size * 0.6}`} stroke="#d8342c" strokeWidth={7} strokeLinecap="round" />}
      </g>
    </L>
  );
};
const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string }> = ({ item, x, y, w, h, p, t, label }) => {
  const id = `f5${useSid()}`;
  if (p <= 0.01) return null;
  const z = lerp(1, 1.1, clamp01(t));
  const credit = `Image: ${item.credit}`;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={8} fill="#ffffff" {...O} strokeWidth={2.6} />
        <defs>
          <clipPath id={id}>
            <rect x={-w / 2} y={-h / 2} width={w} height={h} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${id})`}>
          <g transform={`scale(${z})`}>
            <SvgImg src={item.src} x={-w / 2} y={-h / 2} w={w} h={h} fit="slice" />
          </g>
        </g>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} strokeWidth={2} />
        {label && (
          <g>
            <rect x={-textW(label, 28) / 2 - 16} y={h / 2 - 18} width={textW(label, 28) + 32} height={44} rx={12} fill={PAL.paper} {...O} strokeWidth={2.4} />
            <T x={0} y={h / 2 + 13} t={label} size={28} c={PAL.navy} />
          </g>
        )}
        <T x={0} y={h / 2 + (label ? 50 : 36)} t={credit} size={fit(credit, w + 20, 17, "hand")} c="#5b6070" hand />
      </g>
    </L>
  );
};
const MiniFace: React.FC<{ readonly x: number; readonly y: number; readonly red: number }> = ({ x, y, red }) => (
  <g {...O} strokeWidth={2.2}>
    <circle cx={x} cy={y} r={30} fill="#ffd9c0" />
    <circle cx={x - 10} cy={y - 6} r={3} fill={INK} stroke="none" />
    <circle cx={x + 10} cy={y - 6} r={3} fill={INK} stroke="none" />
    <path d={`M ${x - 14} ${y + 8} Q ${x} ${y + 20} ${x + 14} ${y + 8} Z`} fill={red > 0.5 ? "#d94643" : "#f2a0a0"} />
    <path d={`M ${x - 11} ${y + 9} L ${x + 11} ${y + 9}`} stroke="#ffffff" strokeWidth={4} />
  </g>
);

// ================================================================== A · AARHUS 1965
const LAB_KEYS: readonly CamKey[] = [
  [X0_1, 1.0, 2700, 540],
  [T5.periodontist - 0.2, 1.0, 2700, 540],
  [T5.periodontist + 0.8, 1.12, AARHUS.bench, 520],
  [T5.paper - 0.75, 1.12, AARHUS.bench, 520],
  [T5.paper - 0.05, 1.0, (AARHUS.bench + AARHUS.chart) / 2, 540],
  [T5.paper + 0.65, 1.15, AARHUS.chart, 440],
  [L_PAPER.start, 1.15, AARHUS.chart, 440],
  [travelEnd(L_PAPER), 1.08, 1150, 520],
  [L_LAMP.start, 1.08, 1150, 520],
  [travelEnd(L_LAMP), 1.08, 2900, 520],
  [T5.day10 - 0.75, 1.08, 2900, 520],
  [T5.day10 - 0.05, 1.0, (2900 + AARHUS.easel - 60) / 2, 540],
  [T5.day10 + 0.65, 1.15, AARHUS.easel - 60, 500],
  [XG0, 1.15, AARHUS.easel - 60, 500],
];
const STUDENTS_X = [880, 1150, 1420];
const Lab5: React.FC<{ readonly now: number }> = ({ now }) => {
  const dots = ease(now, T5.watched, T5.microscope + 1.0);
  const reds = ease(now, T5.every - 0.4, T5.gingivitis + 1.2);
  const paperP = pop(now, T5.paper) * (1 - ease(now, travelEnd(L_PAPER) - 0.05, travelEnd(L_PAPER) + 0.3));
  const faces = now > T5.day10 - 0.2;
  return (
    <>
      <TravelShot now={now} keys={LAB_KEYS} worldW={AARHUS_W} shot="lab5" travels={[L_PAPER, L_LAMP]} render={() => (
        <AarhusLab>
          {/* the bench: Löe at the microscope, two colleagues */}
          <ModernMicroscope x={AARHUS.bench + 120} y={FEET - 290} s={1.2} />
          <Loe x={AARHUS.bench - 60} y={FEET} scale={CAST_S} expression={now > T5.gingivitis ? "worried" : "neutral"} />
          <NameTag x={AARHUS.bench - 60} y={130} name="HARALD LÖE" sub="PERIODONTIST" />
          {now > T5.colleagues - 0.2 && (
            <g opacity={ease(now, T5.colleagues - 0.2, T5.colleagues + 0.3)}>
              <Person n={1} x={AARHUS.bench - 420} y={FEET} scale={CAST_S} labcoat expression="neutral" />
              <NameTag x={AARHUS.bench - 420} y={130} name="ELSE THEILADE" />
              <Person n={4} x={AARHUS.bench + 380} y={FEET} scale={CAST_S} labcoat expression="neutral" />
              <NameTag x={AARHUS.bench + 380} y={130} name="S. B. JENSEN" />
            </g>
          )}
          {/* the paper's title card on the easel (a citation card, not a copy of the paper) */}
          {paperP > 0.01 && (
            <g opacity={clamp01(paperP * 1.6)}>
              <rect x={CHART_CARD.x} y={CHART_CARD.y} width={CHART_CARD.w} height={CHART_CARD.h} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
              <T x={AARHUS.chart} y={CHART_CARD.y + 80} t="EXPERIMENTAL" size={44} c={PAL.navy} />
              <T x={AARHUS.chart} y={CHART_CARD.y + 134} t="GINGIVITIS IN MAN" size={fit("GINGIVITIS IN MAN", 520, 44)} c={PAL.navy} />
              <T x={AARHUS.chart} y={CHART_CARD.y + 206} t="LÖE · THEILADE · JENSEN" size={fit("LÖE · THEILADE · JENSEN", 500, 30)} c="#5b6070" />
              <T x={AARHUS.chart} y={CHART_CARD.y + 256} t="J. PERIODONTOLOGY, 1965" size={fit("J. PERIODONTOLOGY, 1965", 500, 28)} c="#5b6070" />
            </g>
          )}
          {/* three volunteers by the chairs */}
          {now > T5.recruited - 0.3 &&
            STUDENTS_X.map((x, i) => (
              <g key={i} opacity={ease(now, T5.recruited - 0.3 + i * 0.12, T5.recruited + 0.3 + i * 0.12)}>
                <Student n={i} x={x} y={FEET} scale={CAST_S} expression={now > T5.gingivitis ? "worried" : "grin"} />
                {now > T5.spotless && now < T5.instruction && <Sparkle x={x + 50} y={FEET - 560} r={22} p={(now - T5.spotless - i * 0.1) * 2} />}
              </g>
            ))}
          <Pill x={1150} y={120} t="DENTAL STUDENTS" p={pop(now, T5.students) * (1 - ease(now, T5.instruction - 0.3, T5.instruction))} size={40} />
          <Pill x={1150} y={120} t="STOP ALL ORAL HYGIENE" p={pop(now, T5.stopAll) * (1 - ease(now, T5.watched - 0.3, T5.watched))} size={40} fill="#ffe1dc" c="#b23a2a" />
          {[
            { at: T5.noBrush, x: 880, el: <Toothbrush x={880} y={250} s={0.75} rot={-20} /> },
            { at: T5.noFloss, x: 1150, el: <g transform="translate(1150 250)"><rect x={-40} y={-34} width={80} height={68} rx={14} fill={PAL.sky} stroke={INK} strokeWidth={2.6} /><circle r={20} fill={PAL.paper} stroke={INK} strokeWidth={2.6} /></g> },
            { at: T5.nothing, x: 1420, el: <T x={1420} y={268} t="ANY" size={48} c={PAL.navy} /> },
          ].map((c, i) => (
            <g key={i} opacity={clamp01(pop(now, c.at) * 1.6) * (1 - ease(now, T5.watched - 0.3, T5.watched))}>
              <circle cx={c.x} cy={250} r={86} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              {c.el}
              <NoSign x={c.x} y={250} r={86} p={pop(now, c.at + 0.15)} />
            </g>
          ))}
          {/* day dots on the wall chart */}
          {dots > 0.01 &&
            Array.from({ length: 7 }, (_, i) =>
              dots * 7 > i ? <circle key={i} cx={AARHUS.chart - 240 + i * 80} cy={370} r={18} fill={i > 3 ? PAL.coral : PAL.blue} stroke={INK} strokeWidth={2.4} /> : null,
            )}
          <Framed item={ARCHIVE.fusobacteriumPolymorphumGram} x={AARHUS.chart + 20} y={640} w={260} h={190} p={pop(now, T5.microscope) * (1 - ease(now, T5.day10 - 0.3, T5.day10))} t={(now - T5.microscope) / 4} label="GUM BACTERIA (STAINED)" />
          {/* twelve volunteers' smiles turn red */}
          {faces && (
            <g opacity={ease(now, T5.day10 - 0.2, T5.day10 + 0.3)}>
              <rect x={AARHUS_EASEL.x + 20} y={AARHUS_EASEL.y + 20} width={AARHUS_EASEL.w - 40} height={AARHUS_EASEL.h - 40} fill="#ffffff" stroke={INK} strokeWidth={2} />
              <T x={AARHUS.easel} y={AARHUS_EASEL.y + 66} t="DAY 10–21" size={34} c="#b23a2a" />
              {Array.from({ length: 12 }, (_, i) => (
                <MiniFace key={i} x={AARHUS_EASEL.x + 75 + (i % 4) * 90} y={AARHUS_EASEL.y + 130 + Math.floor(i / 4) * 72} red={reds * 12 > i ? 1 : 0} />
              ))}
            </g>
          )}
          <Pill x={AARHUS.easel - 60} y={680} t="MOST?" p={pop(now, T5.notMost)} size={40} strike={now > T5.notMost + 0.4} />
          <Pill x={AARHUS.easel - 60} y={770} t="BAD GENETICS?" p={pop(now, T5.genetics)} size={40} strike={now > T5.genetics + 0.4} />
          {now > T5.everyOne - 0.1 && (
            <g transform={`translate(${AARHUS.easel - 60} 380) rotate(-6) scale(${Math.min(1.1, 1.6 - 0.6 * Math.min(1, pop(now, T5.everyOne)))})`} opacity={clamp01(pop(now, T5.everyOne) * 2)}>
              <rect x={-300} y={-62} width={600} height={110} rx={14} fill="#fff4f2" opacity={0.9} stroke="#d8342c" strokeWidth={8} />
              <T x={0} y={22} t="EVERY SINGLE ONE" size={62} c="#d8342c" />
            </g>
          )}
        </AarhusLab>
      )} />
    </>
  );
};

// ================================================================== B · GUMS → POCKET
const G_SIREN: Travel = { kind: "circle", start: T5.pushing - 1.1, dur: 1.2, x: MOUTH.front, y: 190, r: 64, rim: "#d8342c", flash: "#ffd9d4", innerBg: PINK, lines: true };
const GUM_KEYS: readonly CamKey[] = [
  [XG1, 1.3, MOUTH.front, 520],
  [T5.white + 1.0, 1.3, MOUTH.front, 520],
  [T5.again, 1.2, MOUTH.front + 100, 500],
  [G_SIREN.start, 1.2, MOUTH.front + 100, 500],
  [travelEnd(G_SIREN), 1.3, MOUTH.trench, 540],
  [ACT5_END + 1, 1.3, MOUTH.trench, 540],
];
const Gums: React.FC<{ readonly now: number }> = ({ now }) => {
  const swell = ease(now, T5.swell, T5.red + 0.8);
  const heal = ease(now, T5.calmed - 0.3, T5.normal + 0.6);
  const reIgnite = ease(now, T5.ignore, T5.ignore + 1.0);
  const inflame = clamp01(swell * (1 - heal) + reIgnite * 0.8);
  const pocket = ease(now, T5.trench - 0.4, T5.pocket + 0.4);
  const fx = MOUTH.front;
  const sirenOn = now > T5.siren - 0.1;
  return (
    <>
      <TravelShot now={now} keys={GUM_KEYS} worldW={MOUTH_W} shot="gums5" travels={[G_SIREN]} render={() => (
        <MouthWorld pellicle={1} biofilm={1} tartar={1} inflame={inflame} pocket={pocket} now={now}>
          <Pill x={fx} y={790} t="TURTLENECK COLLAR" p={pop(now, T5.collar) * (1 - ease(now, T5.swell - 0.2, T5.swell + 0.1))} size={40} />
          <Pill x={fx} y={790} t="SWELLING" p={pop(now, T5.swell) * (1 - ease(now, T5.puffy - 0.2, T5.puffy))} size={40} />
          <Pill x={fx} y={790} t="PUFFY · SHINY · DEEP RED" p={pop(now, T5.puffy) * (1 - ease(now, T5.apple - 0.3, T5.apple))} size={40} />
          <Framed item={ARCHIVE.gingivitisScaling} x={fx + 470} y={240} w={250} h={170} p={pop(now, T5.red) * (1 - ease(now, T5.assume - 0.3, T5.assume))} t={(now - T5.red) / 4} label="GINGIVITIS (REAL)" />
          {/* apple + bread + copper + smear */}
          {now > T5.apple - 0.2 && now < T5.assume && (
            <g opacity={ease(now, T5.apple - 0.2, T5.apple + 0.2)}>
              <Apple x={fx - 420} y={240} s={1.4} bitten pinkSmear={now > T5.smear} />
              {now > T5.bread && (
                <g transform={`translate(${fx - 230} 250)`} {...O} strokeWidth={2.6}>
                  <path d="M -60 30 Q -70 -30 0 -40 Q 70 -30 60 30 Z" fill="#d99a52" />
                  <path d="M -30 -20 L -20 -30 M 0 -26 L 10 -36 M 30 -18 L 40 -28" stroke="#9a6a2e" strokeWidth={4} />
                </g>
              )}
            </g>
          )}
          <Pill x={fx} y={790} t="TASTE OF COPPER" p={pop(now, T5.copper) * (1 - ease(now, T5.smear - 0.3, T5.smear))} size={40} />
          <Pill x={fx} y={790} t="PINK SMEAR" p={pop(now, T5.smear) * (1 - ease(now, T5.assume - 0.3, T5.assume))} size={40} />
          <Pill x={fx - 260} y={240} t="FRAGILE GUMS?" p={pop(now, T5.fragile) * (1 - ease(now, T5.scar - 0.3, T5.scar))} size={36} strike={now > T5.opposite} />
          <Pill x={fx + 260} y={240} t="BRUSHING TOO ROUGH?" p={pop(now, T5.rough) * (1 - ease(now, T5.scar - 0.3, T5.scar))} size={36} strike={now > T5.opposite} />
          <Pill x={fx} y={790} t="A BATTLE SCAR" p={pop(now, T5.scar) * (1 - ease(now, T5.white - 0.3, T5.white))} size={44} fill="#ffe1dc" c="#b23a2a" />
          {/* immune response: vessel widens, white cells march to the gumline and wall off the bacteria */}
          {now > T5.widens - 0.3 && now < T5.again && (
            <g opacity={ease(now, T5.widens - 0.3, T5.widens + 0.2) * (1 - ease(now, T5.again - 0.4, T5.again))}>
              <g transform={`translate(${fx} 760) scale(1 ${1 + 0.5 * ease(now, T5.widens, T5.widens + 1.0)}) translate(${-fx} -760)`}>
                <BloodVessel x={fx} y={760} w={760} s={0.6} />
              </g>
            </g>
          )}
          {now > T5.white - 0.2 && now < T5.again &&
            Array.from({ length: 6 }, (_, i) => {
              const k = ease(now, T5.white + i * 0.12, T5.wall + 0.4);
              const x = fx - 260 + i * 104;
              return <WhiteCell key={i} x={x} y={lerp(780, 655, k)} s={0.55} now={now} facing={i % 2 ? -1 : 1} opacity={1 - ease(now, T5.again - 0.4, T5.again)} />;
            })}
          <Pill x={fx} y={240} t="WHITE BLOOD CELLS" p={pop(now, T5.white) * (1 - ease(now, T5.wall - 0.3, T5.wall))} size={38} />
          <Pill x={fx} y={240} t="WALL OFF THE BACTERIA" p={pop(now, T5.wall) * (1 - ease(now, T5.engorged - 0.3, T5.engorged))} size={38} />
          <Pill x={fx} y={240} t="ENGORGED · THIN · FRAGILE" p={pop(now, T5.engorged) * (1 - ease(now, T5.again - 0.3, T5.again))} size={38} />
          {now > T5.tears && now < T5.again &&
            [-120, 10, 140].map((dx, i) => (
              <path key={i} transform={`translate(${fx + dx} ${640 + ((now - T5.tears - i * 0.2) * 60) % 40})`} d="M 0 -12 Q 9 0 8 6 A 8 8 0 1 1 -8 6 Q -9 0 0 -12 Z" fill="#d94643" stroke={INK} strokeWidth={1.6} />
            ))}
          {/* healing: spirochetes vanish */}
          {now > T5.again - 0.2 && now < T5.siren &&
            [-200, -60, 80, 220].map((dx, i) => (
              <Spirochete key={i} x={fx + dx} y={650} s={0.6} now={now} opacity={1 - ease(now, T5.spiro + i * 0.1, T5.spiro + 0.6 + i * 0.1)} />
            ))}
          <Framed item={ARCHIVE.spirochetesGramStain} x={fx + 480} y={240} w={250} h={160} p={pop(now, T5.spiro - 0.3) * (1 - ease(now, T5.siren - 0.3, T5.siren))} t={(now - T5.spiro) / 4} label="SPIROCHETES (REAL)" />
          <Pill x={fx} y={790} t="BRUSHING AGAIN" p={pop(now, T5.again) * (1 - ease(now, T5.seven - 0.2, T5.seven))} size={40} />
          <Pill x={fx} y={790} t="~7 DAYS LATER: NORMAL" p={pop(now, T5.seven) * (1 - ease(now, T5.siren - 0.3, T5.siren))} size={40} />
          {sirenOn && now < travelEnd(G_SIREN) + 0.3 && (
            <g opacity={ease(now, T5.siren - 0.1, T5.siren + 0.3) * (1 - ease(now, travelEnd(G_SIREN), travelEnd(G_SIREN) + 0.3))}>
              <path d={`M ${fx - 60} 230 Q ${fx - 60} 140 ${fx} 140 Q ${fx + 60} 140 ${fx + 60} 230 Z`} fill={Math.sin(now * 12) > 0 ? "#ff5a4f" : "#ffb3ab"} stroke={INK} strokeWidth={3} />
              <rect x={fx - 80} y={230} width={160} height={28} rx={8} fill="#5c6672" stroke={INK} strokeWidth={3} />
              {Math.sin(now * 12) > 0 && [[-110, 160], [110, 160], [-120, 220], [120, 220]].map(([dx, dy], i) => <path key={i} d={`M ${fx + dx * 0.75} ${dy} L ${fx + dx} ${dy - 10}`} stroke="#ff5a4f" strokeWidth={6} strokeLinecap="round" />)}
              <Pill x={fx} y={790} t="REVERSIBLE WARNING" p={pop(now, T5.siren)} size={40} />
              {now > T5.ignore && <Pill x={fx + 300} y={190} t="IGNORED" p={pop(now, T5.ignore)} size={44} fill="#ffe1dc" c="#b23a2a" />}
            </g>
          )}
          {/* pocket */}
          {now > T5.pushing - 0.2 && now < T5.givesWay + 0.6 && (
            <g opacity={ease(now, T5.pushing - 0.2, T5.pushing + 0.2)}>
              <path d={`M ${MOUTH.trench} 560 L ${MOUTH.trench} 640`} stroke="#d8342c" strokeWidth={10} strokeLinecap="round" />
              <path d={`M ${MOUTH.trench - 24} 616 L ${MOUTH.trench} 646 L ${MOUTH.trench + 24} 616`} fill="none" stroke="#d8342c" strokeWidth={10} strokeLinecap="round" />
            </g>
          )}
          <Pill x={MOUTH.trench} y={820} t="THE SEAL GIVES WAY" p={pop(now, T5.givesWay) * (1 - ease(now, T5.detaches - 0.3, T5.detaches))} size={40} />
          <Pill x={MOUTH.trench} y={820} t="THE COLLAR DETACHES" p={pop(now, T5.detaches) * (1 - ease(now, T5.groove - 0.3, T5.groove))} size={40} />
          {now > T5.groove - 0.2 && <g opacity={ease(now, T5.groove - 0.2, T5.groove + 0.3)}><Probe x={MOUTH.trench + 330} y={420} s={1.1} mm={3} /></g>}
          <Pill x={MOUTH.trench} y={820} t="A 1–3 MM GROOVE" p={pop(now, T5.groove) * (1 - ease(now, T5.trench - 0.3, T5.trench))} size={40} />
          <Framed item={ARCHIVE.periodontalProbe} x={MOUTH.trench - 420} y={260} w={260} h={180} p={pop(now, T5.trench)} t={(now - T5.trench) / 4} label="DENTAL PROBE (REAL)" />
          <Pill x={MOUTH.trench} y={820} t="PERIODONTAL POCKET" p={pop(now, T5.pocket)} size={46} fill="#ffe1dc" c="#b23a2a" />
        </MouthWorld>
      )} />
    </>
  );
};

// red-gummed volunteer face (row 3, column 2 of the easel grid) = the gateway into the gums
const FACE9 = { x: AARHUS_EASEL.x + 75 + 90, y: AARHUS_EASEL.y + 130 + 2 * 72 + 14 };
export const ACT5_SCENES = [
  crossScene("A5-X-1965", ACT4_END, X0_1, { outer: Mouth4b, inner: Lab5, portal: { kind: "rect", x: 560, y: 24, w: 800, h: 226, rx: 22 }, fadeIn: [0.2, 0.55], flash: "#fff4dc" }),
  mkScene("A5-Lab", X0_1, XG0, Lab5),
  crossScene("A5-X-Face", XG0, XG1, { outer: Lab5, inner: Gums, portal: gateCircle(LAB_KEYS, XG0, AARHUS_W, FACE9.x, FACE9.y, 18), rim: "#d94643", flash: "#ffe5ec", innerBg: PINK, lines: true }),
  mkScene("A5-Gums", XG1, ACT5_END, Gums),
];

export const ACT5_SFX: SfxCue[] = [
  cue(ACT4_END + 0.1, "whoosh-soft"),
  cue(T5.paper - 0.6, "whoosh-soft"),
  cue(L_PAPER.start + 0.05, "whoosh"),
  cue(L_LAMP.start + 0.05, "whoosh-soft"),
  cue(T5.periodontist, "pop"),
  cue(T5.colleagues, "pop-small"),
  cue(T5.jensen, "pop-small"),
  cue(T5.paper, "camera-shutter"),
  cue(T5.title, "marker"),
  cue(T5.recruited, "footsteps"),
  cue(T5.spotless, "sparkle-twinkle"),
  cue(T5.stopAll, "deskbell", 0.5),
  cue(T5.noBrush + 0.15, "click"),
  cue(T5.noFloss + 0.15, "click"),
  cue(T5.nothing + 0.15, "click"),
  cue(T5.watched, "clock-tick"),
  cue(T5.microscope, "camera-shutter"),
  cue(T5.day10, "swipe"),
  cue(T5.every, "pop-small"),
  cue(T5.gingivitis, "ding"),
  cue(T5.notMost + 0.4, "click"),
  cue(T5.genetics + 0.4, "click"),
  cue(T5.everyOne, "slam", 0.45),
  cue(XG0 + 0.05, "whoosh"),
  cue(G_SIREN.start + 0.05, "whoosh-soft"),
  cue(T5.collar, "pop-small"),
  cue(T5.swell, "pop"),
  cue(T5.red, "camera-shutter"),
  cue(T5.apple, "pop-small"),
  cue(T5.copper, "clink", 0.5),
  cue(T5.smear, "drip"),
  cue(T5.fragile + 0.1, "pop-small"),
  cue(T5.opposite, "click"),
  cue(T5.scar, "ding"),
  cue(T5.white, "pop"),
  cue(T5.wall, "swipe"),
  cue(T5.tears, "drip"),
  cue(T5.again, "sparkle-twinkle"),
  cue(T5.spiro, "camera-shutter"),
  cue(T5.normal, "ding"),
  cue(T5.siren, "beep-monitor", 0.3),
  cue(T5.ignore, "boing"),
  cue(T5.pushing, "stone-grind", 0.5),
  cue(T5.detaches, "pop"),
  cue(T5.groove, "click"),
  cue(T5.trench, "camera-shutter"),
  cue(T5.pocket, "ding"),
];
