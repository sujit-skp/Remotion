// Story 15 v2 · ACT 10 (Part 10): "To understand what happens to the rest of your body…" → "…actually travel." (Claude, 2026-12-01)
// Gateway-travel style: the unfolded wound patch → dive → a forearm wound; pull back out of Owen's closed lips (kitchen);
// dive into his mouth as he chews → the body highway.
//  A  BODY HIGHWAY at the gum (continues Part 9): one image · bleeding gums → NESSE et al. 2008 · J CLIN PERIODONTOL →
//     PISA (periodontal inflamed surface area): the pocket linings unfold flat → healthy ≈ 0.3 cm² (pencil-eraser tip)
//     vs severe periodontitis, a year+ of no hygiene → 37–39 cm² (research.md row 34: 37 cm² bleeding of 39 cm² total).
//  B  dive into the patch → FOREARM: an open wound, oozing, bacteria, never washed / bandaged / treated, pressed 3× a
//     day → ER BY WEDNESDAY.
//  C  pull back out of Owen's lips → KITCHEN: folded into trenches behind closed lips, he just goes about his day.
//  D  dive into his mouth as he chews → BODY HIGHWAY: chewing = a piston squeezing bacteria through the pocket wall into
//     the vessels → TRANSIENT BACTEREMIA → every day, a palm-sized reservoir → low-grade systemic inflammation.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT9_END } from "./act9";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, O, Owen, PAL } from "./lib/cast";
import { DayChip, HOME_W, HomeWorld, Mug, NoSign, T, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Cocci } from "./lib/microbes";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BODY, BODY_W, BodyHighway } from "./lib/sets";
import { crossScene, gateCircle } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT9_END;
export const T10 = {
  understand: at("To understand what happens", a0),
  image: at("one single image", a0),
  bleeding: at("bleeding gums", a0),
  y2008: at("In 2008", a0),
  nesse: at("Willem Nesse", a0),
  journal: at("Journal of Clinical Periodontology", a0),
  pisa: at("Periodontal Inflamed Surface Area", a0),
  size: at("exact total size", a0),
  healthy: at("healthy gums", a0),
  point3: at("0 3 square centimeters", a0),
  eraser: at("pencil eraser", a0),
  severe: at("severe untreated", a0),
  year: at("year or more", a0),
  big: at("37 to 39 square centimeters", a0),
  bigEnd: endOf("37 to 39 square centimeters", a0),
  imagine: at("Imagine walking around", a0),
  forearm: at("open wound on your forearm", a0),
  oozing: at("oozing blood", a0),
  bacteria: at("billions of aggressive bacteria", a0),
  washing: at("washing it", a0),
  bandaging: at("bandaging it", a0),
  treating: at("treating it", a0),
  three: at("three times a day", a0),
  er: at("emergency room by Wednesday", a0),
  erEnd: endOf("emergency room by Wednesday", a0),
  folded: at("folded neatly", a0),
  lips: at("behind your lips", a0),
  day: at("go about your day", a0),
  dayEnd: endOf("go about your day", a0),
  chew: at("every single time you chew", a0),
  piston: at("microscopic piston", a0),
  squeeze: at("squeezing oral bacteria", a0),
  vessels: at("tiny blood vessels", a0),
  bacteremia: at("transient bacteremia", a0),
  live: at("live bacteria entering", a0),
  everyDay: at("every single day", a0),
  palm: at("palm sized reservoir", a0),
  inflam: at("low grade systemic inflammation", a0),
  follow: at("Lets follow where", a0),
};
export const ACT10_END = mid("actually travel", "First stop", a0);
const PINK = "#fad6de";
const SKIN = "#ffd9c0";
const GUM = BODY.gumGate;
const PATCH = { x: 1520, y: 730, w: 520, h: 190 } as const; // unfolded wound area, under the vessel
// gateways
const XA0 = T10.bigEnd + 0.1; // dive into the unfolded patch → forearm
const XA1 = XA0 + 1.15;
const XB0 = T10.erEnd + 0.05; // pull back out of Owen's closed lips → kitchen
const XB1 = XB0 + 1.2;
const XC0 = T10.dayEnd + 0.05; // dive into his mouth as he chews → body highway
const XC1 = XC0 + 1.1;

const Pill: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly c?: string }> = ({ x, y, t, p, size = 40, fill = PAL.paper, c = PAL.navy }) => {
  if (p <= 0.01) return null;
  const w = textW(t, size) + 48;
  return (
    <L kind="overlay">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.6} rx={16} fill={fill} {...O} strokeWidth={2.6} />
        <T x={0} y={size * 0.36} t={t} size={size} c={c} />
      </g>
    </L>
  );
};

// ================================================================== A · body highway: PISA
const BODY_A_KEYS: readonly CamKey[] = [
  [ACT9_END, 1.0, 960, 540],
  [T10.image - 0.3, 1.0, 960, 540],
  [T10.image + 0.7, 1.2, GUM + 260, 500],
  [T10.pisa - 0.4, 1.2, GUM + 260, 500],
  [T10.pisa + 0.6, 1.0, 1180, 560],
  [T10.healthy - 0.3, 1.0, 1180, 560],
  [T10.healthy + 0.6, 1.7, 1200, 650],
  [T10.severe - 0.3, 1.7, 1200, 650],
  [T10.severe + 0.6, 1.0, 1180, 560],
  [T10.big - 0.4, 1.0, 1180, 560],
  [T10.big + 0.6, 1.15, PATCH.x, 640],
  [XA0, 1.15, PATCH.x, 640],
];
const BodyA: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, ACT9_END, ACT9_END + 0.5);
  const unfold = ease(now, T10.size, T10.size + 1.6);
  const big = ease(now, T10.big - 0.2, T10.big + 1.0);
  return (
    <>
      <SafeShot now={now} keys={BODY_A_KEYS} worldW={BODY_W} shot="body10a">
        <BodyHighway plaque={0.6}>
          {lead > 0.01 && <Pill x={1010} y={830} t="ONE BODY" p={lead} size={44} />}
          {/* bleeding gum pockets */}
          {now > T10.bleeding - 0.2 &&
            [GUM - 220, GUM - 70, GUM + 80, GUM + 230].map((x, i) => (
              <g key={i} opacity={ease(now, T10.bleeding - 0.2 + i * 0.1, T10.bleeding + 0.3 + i * 0.1) * (1 - unfold)}>
                <path d={`M ${x - 26} 320 Q ${x} ${420} ${x + 26} 320`} fill="#b82d2d" stroke={INK} strokeWidth={2.4} />
                <path transform={`translate(${x} ${430 + ((now * 40 + i * 13) % 50)})`} d="M 0 -10 Q 7 0 6 5 A 6 6 0 1 1 -6 5 Q -7 0 0 -10 Z" fill="#d94643" stroke={INK} strokeWidth={1.4} />
              </g>
            ))}
          {/* the pocket linings unfold into one flat sheet under the vessel */}
          {unfold > 0.01 && (
            <g>
              {[GUM - 220, GUM - 70, GUM + 80, GUM + 230].map((x, i) => {
                const tx = lerp(x, PATCH.x - 120 + i * 80, unfold);
                const ty = lerp(360, PATCH.y, unfold);
                return <rect key={i} x={tx - 40} y={ty - 30} width={80} height={60} rx={10} fill="#d94643" stroke={INK} strokeWidth={2} opacity={1 - big} />;
              })}
            </g>
          )}
          {/* healthy: a tiny dot (pencil-eraser tip) */}
          {now > T10.healthy - 0.1 && (
            <g opacity={ease(now, T10.healthy - 0.1, T10.healthy + 0.3)}>
              <circle cx={PATCH.x - 470} cy={PATCH.y} r={9} fill="#d94643" stroke={INK} strokeWidth={2} />
              <T x={PATCH.x - 470} y={PATCH.y + 70} t="HEALTHY" size={30} c={PAL.navy} />
              <T x={PATCH.x - 470} y={PATCH.y - 40} t="0.3 cm²" size={34} c={PAL.blue} o={ease(now, T10.point3, T10.point3 + 0.3)} />
              {now > T10.eraser - 0.1 && (
                <g transform={`translate(${PATCH.x - 470} ${PATCH.y - 130}) rotate(30)`} opacity={ease(now, T10.eraser - 0.1, T10.eraser + 0.3)} {...O} strokeWidth={2.2}>
                  <rect x={-12} y={-90} width={24} height={70} fill="#f4c542" />
                  <rect x={-12} y={-24} width={24} height={14} fill="#c0c6ce" />
                  <rect x={-12} y={-10} width={24} height={20} rx={6} fill="#f29aa7" />
                </g>
              )}
            </g>
          )}
          {/* severe: the patch grows to 37–39 cm² */}
          {big > 0.01 && (
            <g>
              <rect x={PATCH.x - (PATCH.w / 2) * big} y={PATCH.y - (PATCH.h / 2) * big} width={PATCH.w * big} height={PATCH.h * big} rx={30} fill="#c7383a" stroke={INK} strokeWidth={3} />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <Cocci key={i} x={PATCH.x - 200 + i * 80} y={PATCH.y + Math.sin(now * 2 + i) * 18} s={0.5 * big} now={now} facing={i % 2 ? -1 : 1} />
              ))}
              <T x={PATCH.x} y={PATCH.y - PATCH.h / 2 - 22} t="37–39 cm²" size={44} c="#b23a2a" o={big} />
            </g>
          )}
        </BodyHighway>
      </SafeShot>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={1000} t="FAR MORE THAN TOOTH LOSS" p={lead} size={40} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={1000} t="ONE IMAGE: BLEEDING GUMS" p={pop(now, T10.image) * (1 - ease(now, T10.y2008 - 0.2, T10.y2008))} size={40} />
        <Pill x={960} y={1000} t="NESSE ET AL. · J CLIN PERIODONTOL · 2008" p={pop(now, T10.nesse) * (1 - ease(now, T10.pisa - 0.2, T10.pisa))} size={36} />
        <Pill x={960} y={1000} t="PISA: INFLAMED SURFACE AREA" p={pop(now, T10.pisa) * (1 - ease(now, T10.healthy - 0.2, T10.healthy))} size={40} />
        <Pill x={960} y={1000} t="HEALTHY ≈ A PENCIL-ERASER TIP" p={pop(now, T10.eraser) * (1 - ease(now, T10.severe - 0.2, T10.severe))} size={40} />
        <Pill x={960} y={1000} t="SEVERE, UNTREATED PERIODONTITIS" p={pop(now, T10.severe) * (1 - ease(now, T10.year - 0.2, T10.year))} size={40} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={1000} t="A YEAR OR MORE WITHOUT HYGIENE" p={pop(now, T10.year) * (1 - ease(now, XA0, XA0 + 0.3))} size={38} fill="#ffe1dc" c="#b23a2a" />
      </svg>
      <DayChip t="YEAR 1–5" p={1} />
    </>
  );
};

// ================================================================== B · forearm (imagine)
const Arm: React.FC<{ readonly now: number }> = ({ now }) => {
  const press = now > T10.three - 0.1 && now < T10.er ? Math.max(0, Math.sin((now - T10.three) * 8)) : 0;
  return (
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#f3e6f0" />
      <path d="M -60 520 Q 600 450 1500 470 Q 1700 476 1760 560 Q 1800 640 1700 690 Q 1500 720 600 700 Q 200 696 -60 720 Z" fill={SKIN} stroke={INK} strokeWidth={4} />
      <ellipse cx={900} cy={585} rx={230} ry={78} fill="#c7383a" stroke="#7a1f22" strokeWidth={6} />
      <ellipse cx={900} cy={585} rx={170} ry={46} fill="#e05a5a" stroke="none" />
      {now > T10.oozing - 0.1 && [0, 1, 2, 3].map((i) => (
        <path key={i} transform={`translate(${780 + i * 80} ${650 + ((now * 50 + i * 17) % 70)})`} d="M 0 -12 Q 8 0 7 6 A 7 7 0 1 1 -7 6 Q -8 0 0 -12 Z" fill="#d94643" stroke={INK} strokeWidth={1.4} opacity={ease(now, T10.oozing - 0.1, T10.oozing + 0.3)} />
      ))}
      {now > T10.bacteria - 0.1 && [0, 1, 2, 3, 4].map((i) => (
        <Cocci key={i} x={760 + i * 70} y={575 + Math.sin(now * 3 + i) * 10} s={0.5} now={now} facing={i % 2 ? -1 : 1} opacity={ease(now, T10.bacteria - 0.1, T10.bacteria + 0.4)} />
      ))}
      {[
        { t: T10.washing, s: "WASHED", x: 520 },
        { t: T10.bandaging, s: "BANDAGED", x: 900 },
        { t: T10.treating, s: "TREATED", x: 1280 },
      ].map((c) => (
        <g key={c.s} opacity={clamp01(pop(now, c.t) * 1.6) * (1 - ease(now, T10.three - 0.3, T10.three))}>
          <rect x={c.x - 120} y={200} width={240} height={90} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
          <T x={c.x} y={258} t={c.s} size={34} c={PAL.navy} />
          <NoSign x={c.x} y={245} r={70} p={pop(now, c.t + 0.2)} />
        </g>
      ))}
      {press > 0.01 && (
        <g transform={`translate(900 ${380 + press * 90})`} {...O} strokeWidth={3}>
          <rect x={-70} y={-70} width={140} height={100} rx={36} fill={SKIN} />
          <path d="M -40 -70 L -40 -40 M -10 -72 L -10 -40 M 20 -70 L 20 -40" />
        </g>
      )}
      <Pill x={960} y={250} t="PRESSED 3× A DAY" p={pop(now, T10.three) * (1 - ease(now, T10.er - 0.2, T10.er))} size={44} />
      {now > T10.er - 0.1 && (
        <g opacity={ease(now, T10.er - 0.1, T10.er + 0.3)}>
          <rect x={1400} y={120} width={300} height={220} rx={20} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <path d="M 1530 160 L 1570 160 L 1570 210 L 1620 210 L 1620 250 L 1570 250 L 1570 300 L 1530 300 L 1530 250 L 1480 250 L 1480 210 L 1530 210 Z" fill="#d8342c" stroke="none" />
          <Pill x={1550} y={400} t="ER BY WEDNESDAY" p={pop(now, T10.er)} size={40} fill="#ffe1dc" c="#b23a2a" />
        </g>
      )}
      <Pill x={960} y={96} t="IMAGINE: AN OPEN WOUND ON YOUR ARM" p={pop(now, T10.imagine) * (1 - ease(now, T10.washing - 0.3, T10.washing))} size={40} />
    </svg>
  );
};

// ================================================================== C · kitchen: closed lips, going about the day
const KITCHEN_KEYS: readonly CamKey[] = [
  [XB1, 1.6, 3600, 380],
  [T10.chew - 0.3, 1.6, 3600, 380],
  [XC0, 1.9, 3604, 360],
];
const OWEN_MOUTH = { x: 3608, y: FEET - 545 } as const;
const Kitchen: React.FC<{ readonly now: number }> = ({ now }) => {
  const chew = now > T10.chew - 0.2 ? Math.abs(Math.sin(now * 9)) : 0;
  return (
    <>
      <SafeShot now={now} keys={KITCHEN_KEYS} worldW={HOME_W} shot="kitchen10">
        <HomeWorld day={1} bathLight={0} lamp={0} elev={0} floorNo="12" clock="1:15">
          <Owen x={3600} y={FEET} scale={CAST_S} facing={1} expression={now > T10.chew ? "neutral" : "smug"} teeth="gaps" closedSmile hold={<Mug x={0} y={-6} s={0.62} />} holdSpan={22} />
          {chew > 0.01 && <path d={`M ${OWEN_MOUTH.x - 26} ${OWEN_MOUTH.y + 8 + chew * 6} L ${OWEN_MOUTH.x + 26} ${OWEN_MOUTH.y + 8 + chew * 6}`} stroke={INK} strokeWidth={3} />}
        </HomeWorld>
      </SafeShot>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={96} t="FOLDED INTO TRENCHES" p={pop(now, T10.folded) * (1 - ease(now, T10.lips - 0.2, T10.lips))} size={40} />
        <Pill x={960} y={96} t="OUT OF SIGHT, BEHIND YOUR LIPS" p={pop(now, T10.lips) * (1 - ease(now, T10.chew - 0.3, T10.chew))} size={40} />
        <Pill x={960} y={96} t="EVERY TIME YOU CHEW…" p={pop(now, T10.chew)} size={40} />
      </svg>
      <DayChip t="YEAR 1–5" p={1} />
    </>
  );
};

// ================================================================== D · body highway: piston → bacteremia → inflammation
const BODY_D_KEYS: readonly CamKey[] = [
  [XC1, 1.25, GUM + 300, 470],
  [T10.vessels - 0.3, 1.25, GUM + 300, 470],
  [T10.bacteremia + 0.4, 1.0, 960, 520],
  [ACT10_END + 1, 1.0, 960, 520],
];
export const BodyD: React.FC<{ readonly now: number }> = ({ now }) => {
  const pump = now > T10.piston - 0.3 ? Math.max(0, Math.sin((now - T10.piston) * 6)) : 0;
  const flow = ease(now, T10.squeeze, T10.vessels + 0.8);
  const inflam = ease(now, T10.inflam - 0.2, T10.inflam + 1.0);
  const days = now > T10.everyDay ? Math.min(365, Math.floor(1 + (now - T10.everyDay) * 70)) : 0;
  return (
    <>
      <SafeShot now={now} keys={BODY_D_KEYS} worldW={BODY_W} shot="body10d">
        <BodyHighway plaque={0.6}>
          {/* a wounded pocket in the gum + the capillary under it */}
          <path d={`M ${GUM + 120} 330 Q ${GUM + 160} 440 ${GUM + 200} 330`} fill="#b82d2d" stroke={INK} strokeWidth={2.4} />
          <path d={`M ${GUM + 160} 430 Q ${GUM + 200} 470 ${BODY.gumGate + 330} 420`} fill="none" stroke="#c7383a" strokeWidth={14} strokeLinecap="round" />
          {/* the chewing piston */}
          {now > T10.piston - 0.4 && (
            <g opacity={ease(now, T10.piston - 0.4, T10.piston)} {...O} strokeWidth={2.6}>
              <rect x={GUM + 150 - 12} y={60 + pump * 70} width={24} height={170} fill="#aab4be" />
              <rect x={GUM + 150 - 70} y={220 + pump * 70} width={140} height={44} rx={10} fill="#8d97a3" />
            </g>
          )}
          {/* bacteria squeezed through the wall into the vessel, then carried off */}
          {flow > 0.01 &&
            [0, 1, 2, 3, 4, 5].map((i) => {
              const k = clamp01(flow * 1.4 - i * 0.12);
              const along = ((now - T10.vessels) * 160 + i * 140) % 1200;
              const x = k < 1 ? lerp(GUM + 160, GUM + 330, k) : GUM + 330 + Math.max(0, along);
              const y = k < 1 ? lerp(330, 420, k) : 400 + Math.sin(now * 3 + i) * 40;
              return <Cocci key={i} x={x} y={y} s={0.42} now={now} facing={1} />;
            })}
          {/* low-grade systemic inflammation: the whole highway glows */}
          {inflam > 0.01 && <path d="M 860 400 L 2900 400 Q 3500 400 3950 380 L 4400 380" fill="none" stroke="#ffb36b" strokeWidth={250} opacity={0.18 * inflam * (0.7 + 0.3 * Math.sin(now * 4))} />}
          {days > 0 && (
            <g>
              <rect x={1230} y={630} width={300} height={110} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={1380} y={705} t={`DAY ${days}`} size={50} c="#b23a2a" />
            </g>
          )}
          {now > T10.palm - 0.1 && (
            <g opacity={ease(now, T10.palm - 0.1, T10.palm + 0.3)}>
              <rect x={GUM - 200} y={600} width={400} height={200} rx={60} fill="#c7383a" stroke={INK} strokeWidth={3} opacity={0.85} />
              <T x={GUM} y={712} t="PALM-SIZED" size={40} c="#ffffff" />
            </g>
          )}
        </BodyHighway>
      </SafeShot>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={1000} t="CHEWING = A TINY PISTON" p={pop(now, T10.piston) * (1 - ease(now, T10.bacteremia - 0.3, T10.bacteremia))} size={40} />
        <Pill x={960} y={1000} t="TRANSIENT BACTEREMIA" p={pop(now, T10.bacteremia) * (1 - ease(now, T10.everyDay - 0.3, T10.everyDay))} size={44} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={960} y={1000} t="EVERY DAY · EVERY MEAL" p={pop(now, T10.everyDay) * (1 - ease(now, T10.inflam - 0.3, T10.inflam))} size={40} />
        <Pill x={960} y={1000} t="LOW-GRADE SYSTEMIC INFLAMMATION" p={pop(now, T10.inflam)} size={40} fill="#ffe8d4" c="#b2492a" />
      </svg>
      <DayChip t="YEAR 1–5" p={1} />
    </>
  );
};

const PATCH_GATE = gateCircle(BODY_A_KEYS, XA0, BODY_W, PATCH.x, PATCH.y, 80);
const LIPS_GATE = gateCircle(KITCHEN_KEYS, XB1, HOME_W, OWEN_MOUTH.x, OWEN_MOUTH.y + 8, 30);
const MOUTH_GATE = gateCircle(KITCHEN_KEYS, XC0, HOME_W, OWEN_MOUTH.x, OWEN_MOUTH.y + 8, 30);
export const ACT10_SCENES = [
  mkScene("A10-BodyA", ACT9_END, XA0, BodyA),
  crossScene("A10-X-Patch", XA0, XA1, { outer: BodyA, inner: Arm, portal: PATCH_GATE, rim: "#7a1f22", flash: "#ffe5ec", innerBg: "#f3e6f0", lines: true }),
  mkScene("A10-Arm", XA1, XB0, Arm),
  crossScene("A10-X-Lips", XB0, XB1, { outer: Kitchen, inner: Arm, reverse: true, portal: LIPS_GATE, flash: "#ffffff", innerBg: "#f3e6f0", lines: true }),
  mkScene("A10-Kitchen", XB1, XC0, Kitchen),
  crossScene("A10-X-Chew", XC0, XC1, { outer: Kitchen, inner: BodyD, portal: MOUTH_GATE, rim: "#e07a5f", flash: "#ffe5ec", innerBg: PINK, lines: true }),
  mkScene("A10-BodyD", XC1, ACT10_END, BodyD),
];

export const ACT10_SFX: SfxCue[] = [
  cue(T10.image, "pop-small"),
  cue(T10.bleeding, "drip"),
  cue(T10.nesse, "marker"),
  cue(T10.pisa, "pop"),
  cue(T10.size, "swipe"),
  cue(T10.point3, "pop-small"),
  cue(T10.eraser, "click"),
  cue(T10.severe, "pop-small"),
  cue(T10.big, "ding"),
  cue(XA0 + 0.05, "whoosh"),
  cue(T10.forearm, "pop"),
  cue(T10.oozing, "drip"),
  cue(T10.bacteria, "pop-small"),
  cue(T10.washing + 0.2, "click"),
  cue(T10.bandaging + 0.2, "click"),
  cue(T10.treating + 0.2, "click"),
  cue(T10.three, "boing"),
  cue(T10.er, "ding"),
  cue(XB0 + 0.05, "whoosh-soft"),
  cue(T10.lips, "pop-small"),
  cue(T10.chew, "pop-small"),
  cue(XC0 + 0.05, "whoosh"),
  cue(T10.piston, "stone-grind", 0.5),
  cue(T10.bacteremia, "ding"),
  cue(T10.everyDay, "clock-tick"),
  cue(T10.palm, "pop"),
  cue(T10.inflam, "sparkle-twinkle"),
  cue(T10.follow, "whoosh-soft"),
];
