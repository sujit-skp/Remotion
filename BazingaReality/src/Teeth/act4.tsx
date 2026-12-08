// Story 15 v2 · ACT 4 (Part 4): "As they break down sulfur…" → "…what the human body does next." (Claude, 2026-12-01)
//  A  TONGUE (continues): anaerobes exhale gas clouds → VOLATILE SULFUR COMPOUNDS → H₂S = rotten eggs, CH₃SH = rotting
//     cabbage → the gas rises (green wipe).
//  B  OFFICE, Day 7: meeting; stink around Owen, his own nose ✗ "LAST TO SMELL IT"; 3-FT circle on the floor; coworkers
//     wince → "..." bubbles (coworkers / friends say nothing) → Nina offers gum "WANT ONE? I'M HAVING ONE." → a bubble of
//     polite distance around Owen, the others step back holding their breath.
//  C  MOUTH, Day 7 → 14: minerals soak into plaque → it calcifies (tartar crust) → DENTAL CALCULUS = TARTAR (real photo).
//  D  DRIVEWAY: wet snow, a broom clears it → melts, refreezes → concrete bonded to the asphalt → week 2: electric
//     toothbrush scrubs, won't budge → a steel scaler cracks it (real old dental instruments photo).
//  E  MOUTH: microscope lens — jagged volcanic coral, pits, plaque moves into the "condos" → DAY 14 · POINT OF NO RETURN →
//     rougher gumline, yellow-brown crust near the molars → gums redden beside the stone → "1965" teaser.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT3_END } from "./act3";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, Nina, O, Owen, PAL, Person, Student } from "./lib/cast";
import { DayChip, NoSign, Sparkle, T, fit, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Anaerobe, Cocci } from "./lib/microbes";
import { OFF_W, OfficeWorld } from "./lib/part3";
import { CoralLens, DRIVE, DRIVE_W, DrivewayWorld, SpeechB } from "./lib/part4";
import { FEET } from "./lib/places";
import { CabbageIcon, EggIcon, GumPack, Scaler, StinkCloud, Toothbrush } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Travel, TravelShot, crossScene, gateCircle, gateRect, travelEnd } from "./lib/travel";
import { MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { SvgImg } from "./lib/ui";
import { CamKey, SafeShot, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = at("As they break down");
export const T4 = {
  vsc: at("volatile sulfur compounds", a0),
  h2s: at("hydrogen sulfide", a0),
  eggs: at("rotten eggs", a0),
  mercaptan: at("methyl mercaptan", a0),
  cabbage: at("rotting cabbage", a0),
  cabbageEnd: endOf("rotting cabbage", a0),
  joke: at("cruelest neurological joke", a0),
  last: at("very last person", a0),
  smell: at("will ever smell it", a0),
  meanwhile: at("Meanwhile everyone standing", a0),
  feet: at("within three feet", a0),
  unfiltered: at("unfiltered reality", a0),
  day7: at("by Day 7", a0),
  coworkers: at("Your coworkers dont say anything", a0),
  friends: at("Your friends dont say anything", a0),
  gum: at("piece of chewing gum", a0),
  want: at("Want one", a0),
  hint: at("take the hint", a0),
  bubble: at("bubble of polite distance", a0),
  breath: at("holding their breath", a0),
  finishEnd: endOf("finish talking", a0),
  irreversible: at("something irreversible", a0),
  d714: at("between Day 7 and Day 14", a0),
  absorbing: at("starts absorbing minerals", a0),
  calcifies: at("it calcifies", a0),
  calculus: at("dental calculus", a0),
  tartarEnd: endOf("call tartar", a0),
  snow: at("wet snow on a driveway", a0),
  broom: at("quick pass with a broom", a0),
  melts: at("snow melts", a0),
  refreezes: at("refreezes", a0),
  concrete: at("solid concrete", a0),
  week2: at("Once tartar forms in Week 2", a0),
  electric: at("electric toothbrush", a0),
  scrub: at("scrub until your arm aches", a0),
  budge: at("it wont budge", a0),
  scaler: at("steel dental scaler", a0),
  crack: at("crack it off", a0),
  crackEnd: endOf("crack it off", a0),
  smooth: at("isnt smooth like enamel", a0),
  microscope: at("Under a microscope", a0),
  coral: at("volcanic coral", a0),
  pits: at("tiny pits and ledges", a0),
  condos: at("luxury condos", a0),
  twoWeeks: at("Two weeks in", a0),
  noReturn: at("point of no return", a0),
  rougher: at("noticeably rougher", a0),
  crust: at("yellowish brown crust", a0),
  gums: at("if you think the gums", a0),
  stone: at("bacteria coated stone", a0),
  y1965: at("what happened in 1965", a0),
  volunteers: at("healthy volunteers", a0),
  next: at("does next", a0),
};
export const ACT4_END = mid("does next", "In 1965", at("does next"));
const SW_B = mid("finish talking", "And while that social", 0);
const PINK = "#fad6de";
// Gateway travels (user, 2026-12-01: zoom travel, no slides / no plain cuts):
const XA0 = T4.cabbageEnd - 0.05; // pull back out of Owen's mouth → office
const XA1 = XA0 + 1.25;
const XB0 = SW_B - 0.55; // dive into Owen's grin → mouth
const XB1 = XB0 + 1.2;
const XC0 = T4.tartarEnd - 0.1; // dive into the real tartar photo → driveway
const XC1 = XC0 + 1.2;
const XD0 = T4.crackEnd - 0.05; // dive through the crack in the concrete → mouth
const XD1 = XD0 + 1.2;
const OWEN_X = 1280;
const OWEN_MOUTH = { x: OWEN_X + 8, y: FEET - 545 };

// ================================================================== helpers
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
const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string }> = ({ item, x, y, w, h, p, t, label }) => {
  const id = `f4${useSid()}`;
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
const HourClock: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly label: string; readonly o: number }> = ({ x, y, now, label, o }) =>
  o <= 0.01 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={62} fill={PAL.paper} stroke={INK} strokeWidth={3} />
      <path d={`M ${x} ${y} L ${x + Math.sin(now * 2.4) * 46} ${y - Math.cos(now * 2.4) * 46}`} stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x} cy={y} r={7} fill={INK} />
      <T x={x + 82} y={y + 22} t={label} size={64} c={PAL.navy} anchor="start" />
    </g>
  );

// ================================================================== A · TONGUE gases
const TONGUE4_KEYS: readonly CamKey[] = [
  [ACT3_END, 1.25, MOUTH.tongue + 200, 560],
  [T4.vsc, 1.15, MOUTH.tongue + 200, 500],
  [T4.cabbageEnd, 1.15, MOUTH.tongue + 200, 500],
];
const Tongue4: React.FC<{ readonly now: number }> = ({ now }) => {
  const tx = MOUTH.tongue;
  const rise = ease(now, T4.cabbageEnd - 0.2, XA1);
  return (
    <>
      <SafeShot now={now} keys={TONGUE4_KEYS} worldW={MOUTH_W}>
        <MouthWorld pellicle={1} biofilm={1} now={now}>
          {/* join contract: Part 3's last frame (silt, anaerobes, blocked O2 bubbles, PARADISE) continues here */}
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${tx - 320} ${700 - i * 22} Q ${tx + 200} ${660 - i * 22} ${tx + 760} ${700 - i * 22}`} fill="none" stroke={["#d9c7a3", "#c8b28a", "#e8dcc0"][i]} strokeWidth={22} strokeLinecap="round" opacity={0.95} />
          ))}
          {[tx - 40, tx + 220, tx + 480].map((x, i) => (
            <Anaerobe key={i} x={x} y={610 + Math.sin(now * 2 + i) * 8} s={1.0} now={now} facing={i % 2 ? -1 : 1} stink={ease(now, ACT3_END + 0.3, ACT3_END + 1.2)} />
          ))}
          {[0, 1, 2, 3].map((i) => {
            const bx = tx - 120 + i * 230;
            const by = 470 - Math.abs(Math.sin(now * 3 + i)) * 40;
            const o = 1 - ease(now, ACT3_END, ACT3_END + 0.6);
            return o > 0.01 ? (
              <g key={`o${i}`} opacity={o}>
                <circle cx={bx} cy={by} r={32} fill="#dff4ff" stroke={INK} strokeWidth={2.2} />
                <T x={bx} y={by + 10} t="O₂" size={28} c={PAL.blue} />
              </g>
            ) : null;
          })}
          <Pill x={tx + 200} y={250} t="PARADISE" p={1 - ease(now, ACT3_END, ACT3_END + 0.5)} size={60} fill="#fff1a8" />
          {/* gas clouds drifting up */}
          {Array.from({ length: 7 }, (_, i) => {
            const k = ((now - ACT3_END) * 0.35 + i / 7) % 1;
            return (
              <g key={i} opacity={ease(now, ACT3_END + 0.3, ACT3_END + 1.2)}>
                <StinkCloud x={tx - 200 + i * 130} y={lerp(560, 140, k) - rise * 300} s={0.9} now={now} />
              </g>
            );
          })}
          <Pill x={tx + 200} y={250} t="VOLATILE SULFUR COMPOUNDS" p={pop(now, T4.vsc) * (1 - ease(now, T4.h2s - 0.3, T4.h2s))} size={44} />
          <g opacity={clamp01(pop(now, T4.h2s) * 1.6)}>
            <EggIcon x={tx - 80} y={260} s={1.5} />
            <Pill x={tx - 80} y={400} t="ROTTEN EGGS" p={pop(now, T4.eggs)} size={34} />
          </g>
          <g opacity={clamp01(pop(now, T4.mercaptan) * 1.6)}>
            <CabbageIcon x={tx + 480} y={260} s={1.5} />
            <Pill x={tx + 480} y={400} t="ROTTING CABBAGE" p={pop(now, T4.cabbage)} size={34} />
          </g>
        </MouthWorld>
      </SafeShot>
    </>
  );
};

// ================================================================== B · OFFICE, Day 7
const OFF4_KEYS: readonly CamKey[] = [
  [XA1, 1.0, 1280, 540],
  [T4.coworkers, 1.0, 1280, 540],
  [T4.gum, 1.12, 1400, 520],
  [T4.hint + 0.6, 1.12, 1400, 520],
  [T4.bubble, 1.0, 1280, 540],
  [XB0, 1.0, 1280, 540],
];
const Office4: React.FC<{ readonly now: number }> = ({ now }) => {
  const step = ease(now, T4.bubble, T4.bubble + 0.8) * 70;
  const puff = now > T4.breath;
  const wince = now > T4.feet;
  const others = [{ n: 0, x: 900 - step, f: 1 as const }];
  return (
    <>
      <SafeShot now={now} keys={OFF4_KEYS} worldW={OFF_W}>
        <OfficeWorld>
          {/* 3-ft circle on the floor */}
          {now > T4.feet - 0.2 && (
            <g opacity={ease(now, T4.feet - 0.2, T4.feet + 0.3) * (1 - ease(now, T4.coworkers, T4.coworkers + 0.4))}>
              <ellipse cx={OWEN_X} cy={FEET + 20} rx={520} ry={70} fill="none" stroke="#d8342c" strokeWidth={6} strokeDasharray="22 14" />
              <Pill x={OWEN_X + 560} y={FEET + 30} t="3 FT" p={1} size={36} />
            </g>
          )}
          {others.map((o, i) => (
            <g key={i}>
              <Person n={o.n} x={o.x} y={FEET} scale={CAST_S} facing={o.f} expression={wince ? "worried" : "neutral"} blush={puff ? 0 : 0} />
              {puff && (
                <g>
                  <circle cx={o.x - 34} cy={FEET - CAST_S * 300} r={14} fill="#a8c8f0" opacity={0.85} />
                  <circle cx={o.x + 34} cy={FEET - CAST_S * 300} r={14} fill="#a8c8f0" opacity={0.85} />
                </g>
              )}
            </g>
          ))}
          <Nina x={1680 + step} y={FEET} scale={CAST_S} facing={-1} expression={now > T4.gum ? "happy" : wince ? "worried" : "neutral"} hold={now > T4.gum && now < T4.bubble ? <GumPack x={0} y={0} s={1.1} /> : undefined} />
          <Owen x={OWEN_X} y={FEET} scale={CAST_S} expression={now < T4.joke + 0.2 ? "happy" : "grin"} teeth="dull" rightArm={now < T4.gum ? 40 : undefined} />
          {/* stink around Owen */}
          {now > XA0 && <StinkCloud x={OWEN_X + 150} y={FEET - 640} s={1.2} now={now} />}
          <g opacity={clamp01(pop(now, T4.last) * 1.6) * (1 - ease(now, T4.meanwhile - 0.2, T4.meanwhile + 0.2))}>
            <Pill x={OWEN_X} y={150} t="LAST TO SMELL IT" p={pop(now, T4.last)} size={40} />
          </g>
          {now > T4.smell && now < T4.meanwhile + 0.3 && <NoSign x={OWEN_X + 150} y={FEET - 640} r={95} p={pop(now, T4.smell)} />}
          {/* silence */}
          <SpeechB x={760} y={170} lines={["..."]} tx={880} ty={FEET - 650} p={pop(now, T4.coworkers) * (1 - ease(now, T4.gum - 0.3, T4.gum))} size={50} />
          <SpeechB x={1820} y={170} lines={["..."]} tx={1700} ty={FEET - 650} p={pop(now, T4.friends) * (1 - ease(now, T4.gum - 0.3, T4.gum))} size={50} />
          <SpeechB x={1860} y={170} lines={["WANT ONE?", "I'M HAVING ONE."]} tx={1720} ty={FEET - 650} p={pop(now, T4.want) * (1 - ease(now, T4.bubble - 0.3, T4.bubble))} size={36} />
          {/* bubble of polite distance */}
          {now > T4.bubble - 0.1 && (
            <ellipse cx={OWEN_X} cy={FEET - 330} rx={300 * Math.min(1, pop(now, T4.bubble))} ry={430 * Math.min(1, pop(now, T4.bubble))} fill="#bfe6ff" opacity={0.28} stroke="#5aa9e6" strokeWidth={6} />
          )}
          <Pill x={OWEN_X} y={110} t="POLITE DISTANCE" p={pop(now, T4.bubble + 0.2) * (1 - ease(now, T4.breath - 0.3, T4.breath))} size={40} />
          <Pill x={OWEN_X} y={110} t="HOLDING THEIR BREATH" p={pop(now, T4.breath)} size={40} />
        </OfficeWorld>
      </SafeShot>
      <DayChip t="DAY 7" p={1} />
    </>
  );
};

// ================================================================== C · MOUTH Day 7 → 14
const TARTAR_Y = 165;
const MOUTH4_KEYS: readonly CamKey[] = [
  [XB1, 1.15, MOUTH.front + 200, 470],
  [T4.calculus, 1.15, MOUTH.front + 200, 470],
  [XC0, 1.15, MOUTH.front + 200, 470],
];
const Mouth4: React.FC<{ readonly now: number }> = ({ now }) => {
  const tartar = ease(now, T4.calcifies - 0.3, T4.calcifies + 1.4);
  const label = now < T4.d714 + 0.6 ? "DAY 7" : "DAY 14";
  const fx = MOUTH.front;
  return (
    <>
      <SafeShot now={now} keys={MOUTH4_KEYS} worldW={MOUTH_W} shot="1f88mb8">
        <MouthWorld pellicle={1} biofilm={1} tartar={tartar} now={now}>
          <HourClock x={fx - 300} y={130} now={now} label={label} o={1} />
          {now > T4.absorbing - 0.2 &&
            Array.from({ length: 18 }, (_, i) => {
              const k = ease(now, T4.absorbing + (i % 6) * 0.1, T4.absorbing + 1.4 + (i % 6) * 0.1);
              const x = fx - 150 + ((i * 61) % 700);
              return <path key={i} transform={`translate(${x} ${lerp(80, 560 + ((i * 37) % 60), k)})`} d="M -10 0 l 5 -9 l 10 0 l 5 9 l -5 9 l -10 0 Z" fill="#ffffff" stroke={INK} strokeWidth={1.6} opacity={1 - ease(now, T4.calcifies, T4.calcifies + 0.6)} />;
            })}
          <Pill x={fx + 200} y={760} t="PLAQUE SOAKS UP MINERALS" p={pop(now, T4.absorbing) * (1 - ease(now, T4.calcifies - 0.3, T4.calcifies))} size={38} />
          <Pill x={fx + 200} y={760} t="IT CALCIFIES" p={pop(now, T4.calcifies) * (1 - ease(now, T4.calculus - 0.3, T4.calculus))} size={44} />
          <Framed item={ARCHIVE.cariesPeriodontalDiseaseCalculus} x={fx + 560} y={TARTAR_Y} w={240} h={150} p={pop(now, T4.calculus)} t={(now - T4.calculus) / 4} label="TARTAR (REAL)" />
          <Pill x={fx + 200} y={760} t="DENTAL CALCULUS = TARTAR" p={pop(now, T4.calculus + 0.3)} size={40} />
        </MouthWorld>
      </SafeShot>
    </>
  );
};

// ================================================================== D · DRIVEWAY
const DRIVE_KEYS: readonly CamKey[] = [
  [XC1, 1.0, 1500, 540],
  [T4.broom + 1.2, 1.0, 1500, 540],
  [T4.melts, 1.2, DRIVE.slab, 660],
  [T4.week2, 1.2, DRIVE.slab, 660],
  [T4.electric + 0.5, 1.1, DRIVE.slab + 150, 620],
  [XD0, 1.1, DRIVE.slab + 150, 620],
];
const Drive: React.FC<{ readonly now: number }> = ({ now }) => {
  const swept = now < T4.melts - 0.3 ? ease(now, T4.broom + 0.2, T4.broom + 1.4) : 0;
  const stage = now < T4.melts - 0.3 ? 0 : ease(now, T4.melts - 0.3, T4.melts + 0.4) + ease(now, T4.refreezes - 0.1, T4.refreezes + 0.6) + ease(now, T4.concrete - 0.1, T4.concrete + 0.7);
  const cracked = now > T4.crack;
  const broomX = lerp(DRIVE.slab - 420, DRIVE.slab + 480, swept);
  return (
    <>
      <SafeShot now={now} keys={DRIVE_KEYS} worldW={DRIVE_W}>
        <DrivewayWorld stage={cracked ? 0 : stage} swept={cracked ? 1 : swept}>
          <Pill x={DRIVE.slab + 50} y={330} t="PLAQUE = WET SNOW" p={pop(now, T4.snow) * (1 - ease(now, T4.melts - 0.3, T4.melts))} size={40} />
          {now > T4.broom - 0.2 && now < T4.melts && (
            <g transform={`translate(${broomX} 760) rotate(-20)`} {...O} strokeWidth={2.6}>
              <rect x={-8} y={-300} width={16} height={300} rx={6} fill={PAL.wood} />
              <path d="M -50 0 L 50 0 L 40 -40 L -40 -40 Z" fill={PAL.mustard} />
            </g>
          )}
          <Pill x={DRIVE.slab + 50} y={330} t="TARTAR = CONCRETE" p={pop(now, T4.concrete) * (1 - ease(now, T4.electric - 0.3, T4.electric))} size={40} />
          {/* electric toothbrush scrubbing */}
          {now > T4.electric - 0.2 && now < T4.scaler && (
            <g transform={`translate(${DRIVE.slab + Math.sin(now * 22) * 30} 600)`}>
              <Toothbrush x={0} y={0} s={2.4} rot={-75} />
              <rect x={60} y={150} width={70} height={110} rx={20} fill={PAL.coral} stroke={INK} strokeWidth={2.6} />
            </g>
          )}
          <Pill x={DRIVE.slab + 50} y={330} t="WON'T BUDGE" p={pop(now, T4.budge) * (1 - ease(now, T4.scaler - 0.3, T4.scaler))} size={44} />
          {now > T4.scaler - 0.1 && (
            <g opacity={ease(now, T4.scaler - 0.1, T4.scaler + 0.3)}>
              <Scaler x={DRIVE.slab + 120 - ease(now, T4.crack - 0.3, T4.crack) * 80} y={620} s={2.6} rot={-40} />
              <Framed item={ARCHIVE.dentalInstrumentsSeerigWellcome} x={DRIVE.slab + 560} y={360} w={230} h={280} p={pop(now, T4.scaler + 0.2)} t={(now - T4.scaler) / 4} label="OLD DENTAL TOOLS" />
            </g>
          )}
          {cracked && [0, 1, 2, 3].map((i) => <Sparkle key={i} x={DRIVE.slab - 300 + i * 220} y={760} r={30} p={(now - T4.crack - i * 0.08) * 2} c="#ffffff" />)}
        </DrivewayWorld>
      </SafeShot>

    </>
  );
};

// ================================================================== E · MOUTH, lens + Day 14 + 1965 teaser
const M_CLOCK: Travel = { kind: "circle", start: T4.noReturn - 1.15, dur: 1.2, x: MOUTH.front - 300, y: 130, r: 62, rim: PAL.coral, flash: "#ffffff", innerBg: PINK, lines: true };
const MOUTH4B_KEYS: readonly CamKey[] = [
  [XD1, 1.15, MOUTH.front + 200, 470],
  [M_CLOCK.start, 1.15, MOUTH.front + 200, 470],
  [travelEnd(M_CLOCK), 1.2, MOUTH.molar + 150, 460],
  [ACT4_END + 1, 1.2, MOUTH.molar + 150, 460],
];
export const Mouth4b: React.FC<{ readonly now: number }> = ({ now }) => {
  const lens = pop(now, T4.microscope) * (1 - ease(now, T4.twoWeeks - 0.4, T4.twoWeeks));
  const condos = ease(now, T4.condos, T4.condos + 1.6);
  const inflame = 0.35 * ease(now, T4.gums, T4.stone + 0.8);
  return (
    <>
      <TravelShot now={now} keys={MOUTH4B_KEYS} worldW={MOUTH_W} shot="ej3y11" travels={[M_CLOCK]} render={() => (
        <MouthWorld pellicle={1} biofilm={1} tartar={1} inflame={inflame} now={now}>
          <Pill x={MOUTH.front - 200} y={760} t="NOT SMOOTH" p={pop(now, T4.smooth) * (1 - ease(now, T4.microscope, T4.microscope + 0.3))} size={40} />
          <HourClock x={MOUTH.front - 300} y={130} now={now} label="DAY 14" o={ease(now, T4.twoWeeks - 0.2, T4.twoWeeks + 0.3) * (1 - ease(now, travelEnd(M_CLOCK), travelEnd(M_CLOCK) + 0.3))} />
          <HourClock x={MOUTH.molar - 520} y={110} now={now} label="DAY 14" o={ease(now, T4.noReturn - 0.2, T4.noReturn + 0.3) * (1 - ease(now, T4.y1965 - 0.4, T4.y1965))} />
          <Pill x={MOUTH.molar + 150} y={770} t="POINT OF NO RETURN" p={pop(now, T4.noReturn) * (1 - ease(now, T4.rougher - 0.3, T4.rougher))} size={44} fill="#ffe1dc" c="#b23a2a" />
          {now > T4.rougher - 0.1 && (
            <path d={`M ${MOUTH.molar - 520} 655 ${Array.from({ length: 22 }, (_, i) => `l 25 ${i % 2 ? -14 : 14}`).join(" ")}`} fill="none" stroke="#d8342c" strokeWidth={6} strokeLinejoin="round" opacity={ease(now, T4.rougher - 0.1, T4.rougher + 0.4) * (1 - ease(now, T4.gums - 0.3, T4.gums))} />
          )}
          <Pill x={MOUTH.molar + 150} y={770} t="ROUGHER ALONG THE GUMLINE" p={pop(now, T4.rougher) * (1 - ease(now, T4.crust - 0.3, T4.crust))} size={38} />
          {now > T4.crust - 0.1 && now < T4.gums &&
            [MOUTH.molar - 330, MOUTH.molar + 330].map((x, i) => (
              <g key={i} opacity={ease(now, T4.crust - 0.1, T4.crust + 0.3)}>
                <path d={`M ${x} 470 L ${x} 600`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
                <path d={`M ${x - 20} 575 L ${x} 604 L ${x + 20} 575`} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
              </g>
            ))}
          <Pill x={MOUTH.molar + 150} y={770} t="YELLOW-BROWN CRUST" p={pop(now, T4.crust + 0.2) * (1 - ease(now, T4.gums - 0.3, T4.gums))} size={40} />
          {now > T4.gums - 0.2 &&
            [-260, -120, 60, 220, 380].map((dx, i) => (
              <Cocci key={i} x={MOUTH.molar + dx} y={640 - (i % 2) * 20} s={0.5} now={now} facing={i % 2 ? -1 : 1} opacity={ease(now, T4.gums - 0.2 + i * 0.1, T4.gums + 0.4 + i * 0.1) * (1 - ease(now, T4.y1965 - 0.3, T4.y1965))} />
            ))}
          <Pill x={MOUTH.molar + 150} y={770} t="BACTERIA-COATED STONE" p={pop(now, T4.stone) * (1 - ease(now, T4.y1965 - 0.3, T4.y1965))} size={40} />
          <Pill x={MOUTH.molar + 150} y={770} t="HEALTHY VOLUNTEERS STOP BRUSHING" p={pop(now, T4.volunteers)} size={36} />
        </MouthWorld>
      )} />
      {now > T4.y1965 - 0.2 && (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <g opacity={ease(now, T4.y1965 - 0.2, T4.y1965 + 0.3)}>
            <rect x={560} y={24} width={800} height={226} rx={22} fill="#fff4dc" stroke={INK} strokeWidth={3} />
            <T x={790} y={186} t="1965" size={120} c="#b23a2a" />
            {now > T4.volunteers - 0.2 &&
              [0, 1, 2].map((i) => (
                <g key={i} opacity={ease(now, T4.volunteers - 0.2 + i * 0.15, T4.volunteers + 0.2 + i * 0.15)}>
                  <Student n={i} x={1080 + i * 95} y={232} scale={0.55} expression="happy" />
                </g>
              ))}
          </g>
        </svg>
      )}
      <CoralLens p={lens} now={now} condos={condos} />
      {now > T4.coral && lens > 0.5 && <Pills2 now={now} />}
    </>
  );
};
const Pills2: React.FC<{ readonly now: number }> = ({ now }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    <Pill x={470} y={840} t="JAGGED VOLCANIC CORAL" p={pop(now, T4.coral)} size={38} />
    <Pill x={470} y={920} t="PITS + LEDGES" p={pop(now, T4.pits)} size={38} />
    <Pill x={470} y={1000} t="PLAQUE MOVES IN" p={pop(now, T4.condos)} size={38} />
  </svg>
);

export const ACT4_SCENES = [
  mkScene("A4-Tongue", ACT3_END, XA0, Tongue4),
  crossScene("A4-X-Mouth", XA0, XA1, { outer: Office4, inner: Tongue4, reverse: true, portal: gateCircle(OFF4_KEYS, XA1, OFF_W, OWEN_MOUTH.x, OWEN_MOUTH.y, 30), rim: "#e07a5f", flash: "#ffe5ec", innerBg: PINK, lines: true }),
  mkScene("A4-Office", XA1, XB0, Office4),
  crossScene("A4-X-Grin", XB0, XB1, { outer: Office4, inner: Mouth4, portal: gateCircle(OFF4_KEYS, XB0, OFF_W, OWEN_MOUTH.x, OWEN_MOUTH.y, 30), rim: "#e07a5f", flash: "#ffe5ec", innerBg: PINK, lines: true }),
  mkScene("A4-Mouth", XB1, XC0, Mouth4),
  crossScene("A4-X-Photo", XC0, XC1, { outer: Mouth4, inner: Drive, portal: gateRect(MOUTH4_KEYS, XC0, MOUTH_W, MOUTH.front + 560 - 120, TARTAR_Y - 75, 240, 150), fadeIn: [0.3, 0.7] }),
  mkScene("A4-Drive", XC1, XD0, Drive),
  crossScene("A4-X-Crack", XD0, XD1, { outer: Drive, inner: Mouth4b, portal: gateCircle(DRIVE_KEYS, XD0, DRIVE_W, DRIVE.slab, 760, 70), flash: "#ffffff", innerBg: PINK, lines: true }),
  mkScene("A4-Mouth2", XD1, ACT4_END, Mouth4b),
];

export const ACT4_SFX: SfxCue[] = [
  cue(T4.vsc, "pop"),
  cue(T4.h2s, "pop-small"),
  cue(T4.eggs, "splat", 0.4),
  cue(T4.mercaptan, "pop-small"),
  cue(T4.cabbage, "splat", 0.4),
  cue(T4.cabbageEnd, "whoosh"),
  cue(T4.last, "pop"),
  cue(T4.smell + 0.2, "click"),
  cue(T4.feet, "swipe"),
  cue(T4.day7, "clock-tick"),
  cue(T4.coworkers, "pop-small"),
  cue(T4.friends, "pop-small"),
  cue(T4.gum, "squeak", 0.4),
  cue(T4.want, "pop"),
  cue(T4.bubble, "boing"),
  cue(T4.breath, "pop-small"),
  cue(SW_B - 0.4, "whoosh-soft"),
  cue(T4.d714, "clock-tick"),
  cue(T4.absorbing, "sparkle-twinkle"),
  cue(T4.calcifies, "stone-grind", 0.6),
  cue(T4.calculus, "camera-shutter"),
  cue(XC0 + 0.05, "whoosh-soft"),
  cue(T4.snow, "pop-small"),
  cue(T4.broom, "swipe"),
  cue(T4.melts, "drip"),
  cue(T4.refreezes, "sparkle-twinkle"),
  cue(T4.concrete, "stone-grind", 0.5),
  cue(T4.electric, "phone-buzz", 0.5),
  cue(T4.budge, "boing"),
  cue(T4.scaler, "clank"),
  cue(T4.crack, "slam", 0.45),
  cue(XD0 + 0.05, "whoosh-soft"),
  cue(M_CLOCK.start + 0.05, "whoosh"),
  cue(T4.microscope, "camera-shutter"),
  cue(T4.coral, "pop-small"),
  cue(T4.pits, "pop-small"),
  cue(T4.condos, "pop"),
  cue(T4.twoWeeks, "clock-tick"),
  cue(T4.noReturn, "deskbell", 0.5),
  cue(T4.rougher, "click"),
  cue(T4.crust, "pop"),
  cue(T4.y1965, "ding"),
  cue(T4.volunteers, "pop-small"),
];
