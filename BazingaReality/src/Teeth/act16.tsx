// Story 15 v2 · ACT 16 (Part 16, last): "Angle a soft brush at forty-five degrees…" → "…see you in the next one." (Claude, 2026-12-01)
// Gateway-travel style (no sideways slides):
//  A  FRONT TEETH (continues Part 15): soft brush at 45° at the gumline, small vibrations, not sawing · floss once a day,
//     before bed: 8 dry hours, saliva near zero · 10 seconds for the tongue → pull back out of Owen's mouth →
//  B  BATHROOM, night: pain is not an alarm clock — enamel has no nerves, pockets deepen quietly, inflammation spreads
//     silently → a jolt = a distress flare from months/years ago → dive into the alarm-clock display →
//  C  BEDROOM, Thursday 11:30 (Part 1's bed): blanket to the chin, the cold-sink debate → what's behind those two
//     minutes: a 72-hour fortress before it turns to stone · an open wound leaking toward arteries + brain → most of
//     all … → dive into the thought cloud →
//  D  DINNER TABLE (Part 7's set, now with clean teeth): laugh out loud, eye contact, no hand to the mouth · two minutes,
//     twice a day · an ancient ecosystem on its side of the fence · the host: comments + subscribe → 2 s fade.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT15_END, Front15 } from "./act15";
import { Pill, RED, RED_BG, Screen } from "./lib/actui";
import { cue } from "./lib/cards";
import { CAST_S, HOST_S, INK, Nina, O, Owen, PAL } from "./lib/cast";
import { AlarmClock, Cloud, HOME, HOME_W, HomeWorld, MATTRESS, NoSign, T } from "./lib/home";
import { HostLive } from "./lib/host";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { Cocci } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Stopwatch, Toothbrush } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BATH_W, BathroomClose, MOUTH, MOUTH_W, MouthWorld, SOCIAL, SOCIAL_W, SocialSpaces } from "./lib/sets";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { WORDS, at, endOf } from "./lib/words";

const a0 = ACT15_END;
export const T16 = {
  angle: at("Angle a soft brush", a0),
  deg: at("forty five degrees", a0),
  meet: at("where the gums meet the teeth", a0),
  gentle: at("gentle small vibrations", a0),
  sawing: at("not aggressive sawing", a0),
  clean: at("Clean between your teeth", a0),
  once: at("once a day", a0),
  bed: at("ideally before bed", a0),
  sealing: at("sealing food and plaque", a0),
  eight: at("eight dry hours", a0),
  saliva: at("saliva flow drops", a0),
  zero: at("almost zero", a0),
  tongue: at("ten seconds to gently scrape", a0),
  tongueEnd: endOf("brush your tongue", a0),
  finally: at("Finally never use pain", a0),
  alarm: at("your alarm clock", a0),
  nerves: at("Enamel has no nerves", a0),
  pockets: at("Gum pockets deepen quietly", a0),
  spreads: at("Inflammation spreads silently", a0),
  jolt: at("sends a jolt", a0),
  checkup: at("routine checkup", a0),
  flare: at("distress flare", a0),
  earlier: at("months or years earlier", a0),
  earlierEnd: endOf("months or years earlier", a0),
  back: at("So lets go back", a0),
  thursday: at("quiet Thursday night", a0),
  lights: at("lights off", a0),
  blanket: at("blanket pulled up", a0),
  debating: at("debating whether", a0),
  sink: at("cold bathroom sink", a0),
  nowKnow: at("Now you know", a0),
  polishing: at("not just polishing enamel", a0),
  fortress: at("seventy two hour bacterial fortress", a0),
  stone: at("turns to stone", a0),
  wound: at("keeping an open wound", a0),
  lips: at("behind your lips", a0),
  arteries: at("toward your arteries", a0),
  brain: at("and your brain", a0),
  most: at("maybe most importantly", a0),
  freedom: at("unguarded freedom", a0),
  laugh: at("laugh out loud", a0),
  eye: at("straight in the eye", a0),
  hand: at("your hand twitch upward", a0),
  hide: at("hide your mouth", a0),
  twoMin: at("Two minutes Twice a day", a0),
  twice: at("Twice a day", a0),
  ancient: at("ancient ecosystem", a0),
  fence: at("side of the fence", a0),
  curious: at("genuinely curious", a0),
  comments: at("in the comments", a0),
  hiding: at("hiding your smile", a0),
  read: at("I read every comment", a0),
  look: at("look at your toothbrush", a0),
  subscribe: at("hit subscribe", a0),
  next: at("in the next one", a0),
};
/** Film end: 1.45 s of silence after the last word, so the 2 s fade-out starts on "…next one." */
export const ACT16_END = WORDS[WORDS.length - 1].end + 1.45;

// gateways
const XA0 = T16.tongueEnd + 0.2; // pull back out of Owen's mouth → bathroom (night)
const XA1 = XA0 + 1.15;
const XB0 = T16.earlierEnd + 0.15; // dive into the alarm-clock display → the bedroom clock
const XB1 = XB0 + 1.1;
const XC0 = T16.most - 0.3; // dive into the thought cloud → the dinner table
const XC1 = XC0 + 1.2;

// ================================================================== A · FRONT TEETH: technique
const FR = MOUTH.front;
const GAP = (MOUTH.front + MOUTH.tooth2) / 2;
const FRONT_KEYS: readonly CamKey[] = [
  [a0, 1.5, FR, 600],
  [T16.clean - 0.2, 1.5, FR, 600],
  [T16.clean + 0.7, 1.4, (FR + GAP) / 2, 520],
  [XA0, 1.4, (FR + GAP) / 2, 520],
];
const Front16: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, a0, a0 + 0.5);
  const brush = ease(now, T16.angle - 0.1, T16.angle + 0.4) * (1 - ease(now, T16.clean - 0.4, T16.clean));
  const vib = now > T16.gentle - 0.2 && now < T16.sawing ? Math.sin(now * 40) * 5 : 0;
  const saw = now > T16.sawing && now < T16.clean - 0.4 ? Math.sin(now * 9) * 110 : 0;
  const floss = ease(now, T16.clean, T16.clean + 0.6) * (1 - ease(now, XA0 - 0.3, XA0));
  const fl = now > T16.clean ? Math.sin(now * 6) * 26 : 0;
  return (
    <>
      <SafeShot now={now} keys={FRONT_KEYS} worldW={MOUTH_W} shot="front16">
        <MouthWorld pellicle={1} biofilm={0.7 * (1 - ease(now, T16.gentle, T16.gentle + 2))} now={now}>
          {brush > 0.01 && (
            <g opacity={brush}>
              <g transform={`translate(${FR + 40 + vib + saw} ${640 + vib}) rotate(-135)`}>
                <Toothbrush x={-80} y={0} s={1.5} />
              </g>
              {now > T16.deg - 0.1 && now < T16.sawing && (
                <g opacity={ease(now, T16.deg - 0.1, T16.deg + 0.3)}>
                  <path d={`M ${FR + 40} 640 L ${FR + 260} 640`} stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 8" />
                  <path d={`M ${FR + 200} 640 A 160 160 0 0 0 ${FR + 40 + 113} ${640 - 113}`} fill="none" stroke="#2a6fb8" strokeWidth={5} />
                  <T x={FR + 290} y={590} t="45°" size={56} c="#2a6fb8" />
                </g>
              )}
              {now > T16.sawing - 0.1 && <NoSign x={FR + 40} y={600} r={150} p={pop(now, T16.sawing + 0.3)} />}
            </g>
          )}
          {/* floss between the teeth */}
          {floss > 0.01 && (
            <g opacity={floss}>
              <path d={`M ${GAP - 70} ${200 + fl} L ${GAP} ${560 + fl} L ${GAP + 70} ${200 + fl}`} fill="none" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
              <path d={`M ${GAP - 70} ${200 + fl} L ${GAP} ${560 + fl} L ${GAP + 70} ${200 + fl}`} fill="none" stroke="#5aa9e6" strokeWidth={8} strokeLinejoin="round" />
            </g>
          )}
        </MouthWorld>
      </SafeShot>
      {lead > 0.01 && <g opacity={lead}>{<Front15 now={now} />}</g>}
      <Screen>
        <Pill x={960} y={1000} t="A SOFT BRUSH AT 45°, AT THE GUMLINE" p={pop(now, T16.angle) * (1 - ease(now, T16.gentle - 0.2, T16.gentle))} size={38} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={1000} t="GENTLE, SMALL VIBRATIONS" p={pop(now, T16.gentle) * (1 - ease(now, T16.sawing - 0.2, T16.sawing))} size={40} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={1000} t="NOT SAWING" p={pop(now, T16.sawing) * (1 - ease(now, T16.clean - 0.2, T16.clean))} size={44} fill={RED_BG} c={RED} />
        <Pill x={960} y={1000} t="CLEAN BETWEEN: ONCE A DAY, BEFORE BED" p={pop(now, T16.once) * (1 - ease(now, T16.eight - 0.2, T16.eight))} size={36} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={1000} t="8 DRY HOURS · SALIVA NEAR ZERO" p={pop(now, T16.eight) * (1 - ease(now, T16.tongue - 0.2, T16.tongue))} size={38} />
        {/* saliva gauge dropping */}
        {now > T16.saliva - 0.2 && now < T16.tongue && (
          <g opacity={ease(now, T16.saliva - 0.2, T16.saliva + 0.3) * (1 - ease(now, T16.tongue - 0.3, T16.tongue))}>
            <rect x={1640} y={300} width={90} height={360} rx={20} fill={PAL.paper} stroke={INK} strokeWidth={3} />
            <rect x={1652} y={312 + 336 * ease(now, T16.saliva, T16.zero + 0.6)} width={66} height={Math.max(0, 336 * (1 - ease(now, T16.saliva, T16.zero + 0.6)))} rx={12} fill="#8de0ff" stroke="none" />
            <T x={1685} y={710} t="SALIVA" size={28} c={PAL.navy} />
          </g>
        )}
        {/* 10 seconds for the tongue */}
        {now > T16.tongue - 0.1 && (
          <g opacity={ease(now, T16.tongue - 0.1, T16.tongue + 0.3)}>
            <rect x={1360} y={640} width={460} height={300} rx={24} fill={PAL.paper} stroke={INK} strokeWidth={3} />
            <path d="M 1430 860 Q 1440 700 1560 700 Q 1680 700 1690 860 Z" fill="#f27a8a" stroke={INK} strokeWidth={3} />
            <g transform={`translate(${1560 + Math.sin(now * 6) * 50} 760)`}>
              <path d="M -60 -30 Q 0 -10 60 -30" stroke="#2a6fb8" strokeWidth={10} fill="none" strokeLinecap="round" />
              <path d="M 0 -18 L 0 -90" stroke="#2a6fb8" strokeWidth={10} strokeLinecap="round" />
            </g>
            <T x={1760} y={700} t="0:10" size={36} c="#2a6fb8" />
            <T x={1590} y={920} t="YOUR TONGUE" size={30} c={PAL.navy} />
          </g>
        )}
      </Screen>
    </>
  );
};

// ================================================================== B · BATHROOM at night: pain is not an alarm
const OX = 680;
const B_MOUTH = { x: OX + 8, y: FEET - 545 } as const;
const CLOCK = { x: 1880, y: FEET - 380 } as const; // alarm clock on the counter (gateway)
const BATH_KEYS: readonly CamKey[] = [
  [XA1, 1.6, OX, 380],
  [XA1 + 0.3, 1.6, OX, 380],
  [XA1 + 1.3, 1.15, 1300, 480],
  [XB0 - 0.9, 1.15, 1300, 480],
  [XB0, 1.4, CLOCK.x - 120, 420],
];
const Bath16: React.FC<{ readonly now: number }> = ({ now }) => {
  const rows = [
    { t: T16.nerves, s: "ENAMEL: NO NERVES" },
    { t: T16.pockets, s: "POCKETS DEEPEN QUIETLY" },
    { t: T16.spreads, s: "INFLAMMATION SPREADS SILENTLY" },
  ];
  const rowsOut = 1 - ease(now, T16.jolt - 0.3, T16.jolt);
  const jolt = now > T16.jolt && now < T16.flare + 0.4;
  const flare = ease(now, T16.flare - 0.1, T16.flare + 1.4);
  return (
    <>
      <SafeShot now={now} keys={BATH_KEYS} worldW={BATH_W} shot="bath16">
        <BathroomClose>
          <rect x={-80} y={-80} width={BATH_W + 160} height={1240} fill="#0d1838" opacity={0.18} stroke="none" />
          <Owen x={OX} y={FEET} scale={CAST_S} facing={1} expression={jolt ? "wince" : "neutral"} teeth="clean" closedSmile hold={<Toothbrush x={0} y={0} s={0.55} rot={-10} />} holdSpan={20} />
          <g transform={`translate(${CLOCK.x} ${CLOCK.y})`}>
            <AlarmClock x={0} y={0} t="11:30" />
          </g>
          {now > T16.alarm - 0.1 && <NoSign x={CLOCK.x} y={CLOCK.y - 10} r={110} p={pop(now, T16.alarm + 0.2) * (1 - ease(now, T16.nerves - 0.3, T16.nerves))} />}
          {/* three silent rows on the mirror */}
          {rows.map((r, i) => {
            const p = pop(now, r.t);
            return p <= 0.01 ? null : (
              <g key={r.s} opacity={clamp01(p * 1.6) * rowsOut}>
                <rect x={1010} y={160 + i * 100} width={780} height={80} rx={16} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
                <T x={1420} y={214 + i * 100} t={r.s} size={r.s.length > 24 ? 30 : 34} c={PAL.navy} />
                <g transform={`translate(1060 ${200 + i * 100})`} {...O} strokeWidth={2.4}>
                  <path d="M -16 -10 L -4 -10 L 10 -22 L 10 22 L -4 10 L -16 10 Z" fill="#c0c6ce" />
                  <path d="M 18 -14 L 34 14 M 34 -14 L 18 14" stroke="#d8342c" strokeWidth={4} />
                </g>
              </g>
            );
          })}
          {jolt && [0, 1].map((i) => <path key={i} transform={`translate(${B_MOUTH.x + 70 + i * 40} ${B_MOUTH.y - 20 - i * 40})`} d="M 8 -46 L -18 4 L 2 4 L -10 46 L 22 -8 L 2 -8 Z" fill="#ffd23f" stroke={INK} strokeWidth={2.6} opacity={0.6 + 0.4 * Math.sin(now * 30 + i)} />)}
          {/* the distress flare */}
          {flare > 0.01 && (
            <g opacity={1 - ease(now, T16.earlierEnd, XB0)}>
              <path d={`M ${B_MOUTH.x + 60} ${B_MOUTH.y} Q ${B_MOUTH.x + 300} ${lerp(B_MOUTH.y, 120, flare)} ${lerp(B_MOUTH.x + 60, 1500, flare)} ${lerp(B_MOUTH.y, 130, flare)}`} fill="none" stroke="#ff8a3d" strokeWidth={6} strokeDasharray="10 8" />
              <circle cx={lerp(B_MOUTH.x + 60, 1500, flare)} cy={lerp(B_MOUTH.y, 130, flare)} r={22 + 10 * Math.sin(now * 12)} fill="#ff5a3d" stroke={INK} strokeWidth={2} />
              <circle cx={lerp(B_MOUTH.x + 60, 1500, flare)} cy={lerp(B_MOUTH.y, 130, flare)} r={60} fill="#ffb36b" opacity={0.35} stroke="none" />
            </g>
          )}
        </BathroomClose>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="NEVER USE PAIN AS YOUR ALARM CLOCK" p={pop(now, T16.finally + 0.3) * (1 - ease(now, T16.nerves - 0.2, T16.nerves))} size={38} fill={RED_BG} c={RED} />
        <Pill x={960} y={1000} t="NOT A ROUTINE CHECKUP…" p={pop(now, T16.checkup) * (1 - ease(now, T16.flare - 0.2, T16.flare))} size={40} />
        <Pill x={960} y={1000} t="A DISTRESS FLARE" p={pop(now, T16.flare) * (1 - ease(now, T16.earlier - 0.2, T16.earlier))} size={44} fill="#ffe8d4" c="#b2492a" />
        <Pill x={960} y={1000} t="FROM MONTHS OR YEARS AGO" p={pop(now, T16.earlier) * (1 - ease(now, XB0, XB0 + 0.3))} size={40} />
      </Screen>
    </>
  );
};

// ================================================================== C · BEDROOM, Thursday 11:30
const BED_KEYS: readonly CamKey[] = [
  [XB1, 2.2, HOME.stand, FEET - 300],
  [T16.thursday - 0.1, 2.2, HOME.stand, FEET - 300],
  [T16.thursday + 1.4, 1.25, 2250, 470],
  [XC0, 1.25, 2250, 470],
];
const CLOUD = { x: 2620, y: 250, w: 520, h: 300 } as const;
const Bedroom: React.FC<{ readonly now: number }> = ({ now }) => {
  const headY = MATTRESS - 280;
  const cloudP = pop(now, T16.debating);
  const debate = cloudP > 0.01 && now < T16.nowKnow;
  const items = [
    { t: T16.fortress, s: "72-HOUR FORTRESS → STONE", c: "#8a7a50" },
    { t: T16.wound, s: "AN OPEN WOUND, BEHIND YOUR LIPS", c: RED },
    { t: T16.arteries, s: "→ ARTERIES + BRAIN", c: "#6b3a8c" },
  ];
  return (
    <>
      <SafeShot now={now} keys={BED_KEYS} worldW={HOME_W} shot="bed16">
        <HomeWorld day={0} bathLight={0} lamp={1} elev={0} floorNo="12" clock="11:30">
          <g>
            <defs>
              <clipPath id="owen-bed16">
                <rect x={1500} y={-200} width={1800} height={MATTRESS + 245} />
              </clipPath>
            </defs>
            <g clipPath="url(#owen-bed16)">
              <Owen x={HOME.owenBed} y={FEET} scale={CAST_S} sitting facing={1} expression={now > T16.nowKnow ? "neutral" : "tired"} color="#a8b6ea" trousers="#7f8fcf" />
            </g>
            <path d={`M ${HOME.owenBed - 70} ${MATTRESS - 40 - 60 * ease(now, T16.blanket, T16.blanket + 0.8)} Q ${HOME.owenBed + 200} ${MATTRESS - 70 - 40 * ease(now, T16.blanket, T16.blanket + 0.8)} ${HOME.bedR + 14} ${MATTRESS - 20} L ${HOME.bedR + 14} ${FEET - 70} L ${HOME.owenBed - 90} ${FEET - 70} Z`} fill="#6ea6a0" {...O} strokeWidth={2.6} />
          </g>
          {/* the debate: a cold sink? */}
          <Cloud x={CLOUD.x} y={CLOUD.y} w={CLOUD.w} h={CLOUD.h} p={cloudP} from={{ x: HOME.owenBed + 70, y: headY - 40 }}>
            {debate && (
              <g>
                <path d={`M ${CLOUD.x - 120} ${CLOUD.y + 10} Q ${CLOUD.x - 50} ${CLOUD.y + 70} ${CLOUD.x + 20} ${CLOUD.y + 10} Z`} fill="#d7eef0" stroke={INK} strokeWidth={2.4} />
                <path d={`M ${CLOUD.x - 50} ${CLOUD.y + 10} L ${CLOUD.x - 50} ${CLOUD.y - 50} Q ${CLOUD.x - 40} ${CLOUD.y - 80} ${CLOUD.x - 10} ${CLOUD.y - 48}`} fill="none" stroke="#9aa3ad" strokeWidth={10} />
                <T x={CLOUD.x + 120} y={CLOUD.y + 40} t="2:00?" size={56} c="#d26a1e" />
              </g>
            )}
            {!debate && now > T16.nowKnow && (
              <g>
                {items.map((it, i) => (
                  <T key={it.s} x={CLOUD.x} y={CLOUD.y - 60 + i * 66} t={it.s} size={it.s.length > 24 ? 26 : 30} c={it.c} o={ease(now, it.t - 0.1, it.t + 0.3)} />
                ))}
                <T x={CLOUD.x} y={CLOUD.y - 60} t="BEHIND THOSE 2 MINUTES" size={30} c={PAL.navy} o={ease(now, T16.nowKnow, T16.nowKnow + 0.3) * (1 - ease(now, T16.fortress - 0.3, T16.fortress))} />
              </g>
            )}
          </Cloud>
        </HomeWorld>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="BACK TO THURSDAY NIGHT · 11:30" p={pop(now, T16.thursday) * (1 - ease(now, T16.debating - 0.2, T16.debating))} size={40} />
        <Pill x={960} y={1000} t="NOT JUST POLISHING ENAMEL" p={pop(now, T16.polishing) * (1 - ease(now, T16.fortress - 0.2, T16.fortress))} size={40} />
        <Pill x={960} y={1000} t="DISMANTLING IT BEFORE IT TURNS TO STONE" p={pop(now, T16.stone - 0.4) * (1 - ease(now, T16.wound - 0.2, T16.wound))} size={36} />
      </Screen>
    </>
  );
};

// ================================================================== D · DINNER TABLE: the freedom to laugh + CTA
const TB = SOCIAL.table;
const OWEN_X = TB - 230;
const NINA_X = TB + 250;
const SOC_KEYS: readonly CamKey[] = [
  [XC1, 1.15, TB, 480],
  [T16.twoMin - 0.2, 1.15, TB, 480],
  [T16.twoMin + 0.8, 1.0, TB + 300, 540],
  [ACT16_END + 1, 1.0, TB + 300, 540],
];
const Dinner: React.FC<{ readonly now: number }> = ({ now }) => {
  const laugh = now > T16.laugh - 0.1;
  const eye = ease(now, T16.eye - 0.1, T16.eye + 0.4) * (1 - ease(now, T16.twoMin - 0.4, T16.twoMin));
  const hand = ease(now, T16.hand - 0.1, T16.hand + 0.3) * (1 - ease(now, T16.twoMin - 0.4, T16.twoMin));
  const fence = ease(now, T16.ancient - 0.2, T16.ancient + 0.8);
  const host = ease(now, T16.curious - 0.6, T16.curious);
  const sub = pop(now, T16.subscribe);
  const headY = FEET - 588;
  return (
    <>
      <SafeShot now={now} keys={SOC_KEYS} worldW={SOCIAL_W} shot="dinner16">
        <SocialSpaces>
          <Owen x={OWEN_X} y={FEET} scale={CAST_S} facing={1} expression={laugh ? "happy" : "neutral"} teeth="clean" />
          <Nina x={NINA_X} y={FEET} scale={CAST_S} facing={-1} expression={laugh ? "happy" : "neutral"} />
          {[TB - 120, TB + 120].map((px, i) => (
            <ellipse key={i} cx={px} cy={FEET - 276} rx={56} ry={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
          ))}
          {laugh && now < T16.eye && <T x={OWEN_X + 120} y={headY - 110} t="HA HA!" size={44} c="#d26a1e" o={ease(now, T16.laugh, T16.laugh + 0.3)} />}
          {eye > 0.01 && <path d={`M ${OWEN_X + 40} ${headY - 10} L ${NINA_X - 40} ${headY - 10}`} stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 9" opacity={eye} />}
          {hand > 0.01 && (
            <g opacity={hand}>
              <rect x={OWEN_X - 330} y={headY - 60} width={230} height={70} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
              <T x={OWEN_X - 235} y={headY - 14} t="HAND DOWN" size={28} c="#2a6fb8" />
              <Mark x={OWEN_X - 120} y={headY - 25} kind="tick" r={20} />
            </g>
          )}
          {now > T16.twoMin - 0.1 && (
            <g opacity={ease(now, T16.twoMin - 0.1, T16.twoMin + 0.3)}>
              <Stopwatch x={TB + 760} y={360} s={1.2} now={now} label="2:00" />
              <T x={TB + 910} y={380} t="× 2" size={60} c="#2a6fb8" o={ease(now, T16.twice, T16.twice + 0.3)} />
            </g>
          )}
          {/* the fence: the ancient ecosystem stays on its side */}
          {fence > 0.01 && (
            <g opacity={fence}>
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M ${TB + 600 + i * 50} ${FEET} L ${TB + 600 + i * 50} ${FEET - 130} L ${TB + 620 + i * 50} ${FEET - 155} L ${TB + 640 + i * 50} ${FEET - 130} L ${TB + 640 + i * 50} ${FEET} Z`} fill="#f6efdd" stroke={INK} strokeWidth={2.4} />
              ))}
              <rect x={TB + 590} y={FEET - 100} width={470} height={16} fill="#e9d9b6" stroke={INK} strokeWidth={2} />
              {[0, 1, 2].map((i) => (
                <Cocci key={i} x={TB + 700 + i * 130} y={FEET - 190 - Math.abs(Math.sin(now * 3 + i)) * 20} s={0.5} now={now} facing={i % 2 ? -1 : 1} />
              ))}
            </g>
          )}
          {host > 0.01 && <HostLive now={now} x={TB + 1100} y={FEET} scale={HOST_S} facing={-1} pose={now > T16.subscribe - 0.3 ? "free" : "rest"} pointer={now > T16.subscribe - 0.3 ? "point" : "up"} />}
        </SocialSpaces>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="MOST OF ALL: AN UNGUARDED FREEDOM" p={pop(now, XC1 - 0.1) * (1 - ease(now, T16.laugh - 0.2, T16.laugh))} size={38} fill="#fff6c8" c="#8a5a00" />
        <Pill x={960} y={96} t="LAUGH OUT LOUD IN A CROWDED ROOM" p={pop(now, T16.laugh) * (1 - ease(now, T16.eye - 0.2, T16.eye))} size={38} fill="#fff6c8" c="#8a5a00" />
        <Pill x={960} y={96} t="LOOK THEM IN THE EYE" p={pop(now, T16.eye) * (1 - ease(now, T16.hand - 0.2, T16.hand))} size={42} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="NEVER HIDE YOUR MOUTH" p={pop(now, T16.hand) * (1 - ease(now, T16.twoMin - 0.2, T16.twoMin))} size={42} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={96} t="TWO MINUTES. TWICE A DAY." p={pop(now, T16.twoMin) * (1 - ease(now, T16.ancient - 0.2, T16.ancient))} size={44} />
        <Pill x={960} y={96} t="KEEP IT ON ITS SIDE OF THE FENCE" p={pop(now, T16.fence - 0.3) * (1 - ease(now, T16.curious - 0.2, T16.curious))} size={38} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={96} t="EVER HIDDEN YOUR SMILE? TELL ME BELOW" p={pop(now, T16.hiding) * (1 - ease(now, T16.subscribe - 0.2, T16.subscribe))} size={36} />
        {sub > 0.01 && (
          <g transform={`translate(960 150) scale(${Math.min(1.08, sub)})`} opacity={clamp01(sub * 1.6)}>
            <rect x={-200} y={-50} width={400} height={100} rx={22} fill="#d8342c" stroke={INK} strokeWidth={3} />
            <T x={0} y={18} t="SUBSCRIBE" size={50} c="#ffffff" />
          </g>
        )}
      </Screen>
    </>
  );
};

const MOUTH_OUT = gateCircle(BATH_KEYS, XA1, BATH_W, B_MOUTH.x, B_MOUTH.y + 10, 30);
const CLOCK_GATE = gateRect(BATH_KEYS, XB0, BATH_W, CLOCK.x - 60, CLOCK.y - 38, 120, 50, 8);
const CLOUD_GATE = gateCircle(BED_KEYS, XC0, HOME_W, CLOUD.x, CLOUD.y, 120);
export const ACT16_SCENES = [
  mkScene("A16-Front", a0, XA0, Front16),
  crossScene("A16-X-MouthOut", XA0, XA1, { outer: Bath16, inner: Front16, reverse: true, portal: MOUTH_OUT, flash: "#ffffff", innerBg: "#f6c9cf", lines: true }),
  mkScene("A16-Bath", XA1, XB0, Bath16),
  crossScene("A16-X-Clock", XB0, XB1, { outer: Bath16, inner: Bedroom, portal: CLOCK_GATE, innerBg: "#3f4f8a" }),
  mkScene("A16-Bed", XB1, XC0, Bedroom),
  crossScene("A16-X-Cloud", XC0, XC1, { outer: Bedroom, inner: Dinner, portal: CLOUD_GATE, rim: null, flash: "#fff6e3", innerBg: "#f9e6d2", lines: true }),
  mkScene("A16-Dinner", XC1, ACT16_END, Dinner),
];

export const ACT16_SFX: SfxCue[] = [
  cue(T16.angle, "pop"),
  cue(T16.deg, "marker"),
  cue(T16.gentle, "click"),
  cue(T16.sawing + 0.3, "pop-small"),
  cue(T16.clean, "swipe"),
  cue(T16.bed, "pop-small"),
  cue(T16.eight, "clock-tick"),
  cue(T16.saliva, "drip"),
  cue(T16.tongue, "pop"),
  cue(XA0 + 0.05, "whoosh-soft"),
  cue(T16.alarm + 0.2, "pop-small"),
  cue(T16.nerves, "click"),
  cue(T16.pockets, "click"),
  cue(T16.spreads, "click"),
  cue(T16.jolt, "neuron-zap", 0.6),
  cue(T16.flare, "whoosh-soft"),
  cue(T16.earlier, "ding"),
  cue(XB0 + 0.05, "whoosh"),
  cue(T16.thursday, "clock-tick"),
  cue(T16.blanket, "swipe"),
  cue(T16.debating, "pop-small"),
  cue(T16.nowKnow, "ding"),
  cue(T16.fortress, "pop"),
  cue(T16.stone, "stone-grind", 0.45),
  cue(T16.wound, "pop-small"),
  cue(T16.arteries, "pop-small"),
  cue(XC0 + 0.05, "whoosh"),
  cue(T16.laugh, "sparkle-twinkle"),
  cue(T16.eye, "pop-small"),
  cue(T16.hand, "ding"),
  cue(T16.twoMin, "clock-tick"),
  cue(T16.ancient, "pop"),
  cue(T16.curious, "whoosh-soft"),
  cue(T16.hiding, "pop-small"),
  cue(T16.subscribe, "pop"),
];
