// Story 15 v2 · ACT 3 (Part 3): "Now here's the catch…" → "…For anaerobic bacteria, it's paradise." (Claude, 2026-12-01)
//  A  1900s ROOM (continues from Part 2): camera glides back to the real 1929 Pepsodent ad — BEAUTY TRICK / HARMLESS
//     FILM? — pink wipe from the ad into the mouth.
//  B  MOUTH: DAY 1 mild film → DAY 2 → DAY 3, film thickens, "48–72 HRS" → camera dives into the incisor's surface.
//  C  BIOFILM CITY: towers grow, water channels flow, "MICROSCOPIC CITY" → food rain (toast, coffee, chips, fruit) →
//     S. mutans (real Gram-stain photo) feast → lactic acid drops → saliva wave bounces off the "soaked sponge" →
//     pH gauge falls below 5.5 and stays → minerals leave the enamel → NO NERVE ENDINGS.
//  D  BATHROOM (HOME world), Day 3: Owen smiles at the mirror (duller teeth), "MOSTLY FINE" → two clocks pop on the wall
//     (CHEMICAL: stink → every room; GEOLOGICAL: rock → toothbrush ✗).
//  E  OFFICE (new set), Day 4: conference room → lounge, Owen leans over Nina's phone; she doesn't gasp ✗ / cover her
//     nose ✗, steps back half a step, angles 30° away while nodding; Owen notices nothing.
//  F  MOUTH (dive through Owen's smile): back third of the tongue, spaces between teeth, anaerobes avoid O₂, silt layers
//     (dead cells, food proteins, mucus) + real tongue-papillae photo, blanket blocks O₂ → PARADISE.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT2_END } from "./act2";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, INK, Nina, O, Owen, PAL } from "./lib/cast";
import { HIST, HIST_W, HistoryRoom, TwoBars } from "./lib/history";
import { HOME, HOME_W, HomeWorld, Cloud, DayChip, Mug, NoSign, Sparkle, T, fit, textW } from "./lib/home";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Anaerobe, Cocci, Mutans } from "./lib/microbes";
import { CITY_W, ChipsBag, CityWorld, Clock, Fruit, GROUND, OFF, OFF_W, OfficeWorld, Rock, Stink, Toast } from "./lib/part3";
import { FEET, Phone } from "./lib/places";
import { PhGauge, Toothbrush } from "./lib/props";
import { L } from "./lib/qa";
import { Veil, crossScene, gateCircle, gateRect } from "./lib/travel";
import { mkScene } from "./lib/scene";
import { MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { SvgImg } from "./lib/ui";
import { CamKey, SafeShot, useSid, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const c0 = at("Now heres the catch");
const ART2_REWIRED = at("rewired the morning routine");
const T3 = {
  catch: c0,
  beauty: at("beauty trick", c0),
  harmless: at("harmless film", c0),
  harmlessEnd: endOf("harmless film", c0),
  day1: at("And on Day 1 of our experiment", c0),
  mild: at("still relatively mild", c0),
  day23: at("By Day 2 and Day 3", c0),
  notMild: at("isnt mild anymore", c0),
  hours: at("forty eight to seventy two hours", c0),
  biofilm: at("full blown biofilm", c0),
  city: at("microscopic city", c0),
  channels: at("internal water channels", c0),
  eat: at("every time you eat", c0),
  toast: at("slice of toast", c0),
  coffee: at("sweetened coffee", c0),
  chips: at("handful of chips", c0),
  fruit: at("piece of fruit", c0),
  wash: at("wash over that city", c0),
  mutans: at("Streptococcus mutans", c0),
  feast: at("feast on those carbohydrates", c0),
  lactic: at("lactic acid", c0),
  saliva: at("Normally your saliva", c0),
  sponge: at("soaked sponge", c0),
  plunges: at("plunges below", c0),
  five: at("around 5 5", c0),
  stays: at("and stays there", c0),
  dissolving: at("begin dissolving", c0),
  cantFeel: at("You cant feel any of it", c0),
  nerves: at("no nerve endings", c0),
  mirror: at("In the mirror on Day 3", c0),
  fine: at("mostly fine", c0),
  duller: at("slightly duller", c0),
  day4: at("Except by Day 4", c0),
  clocks: at("two very different clocks", c0),
  chemical: at("One is chemical", c0),
  room: at("every room you walk into", c0),
  geological: at("The other is geological", c0),
  save: at("wont be able to save you", c0),
  around4: at("Around Day 4", c0),
  conf: at("small conference room", c0),
  phone: at("friends phone", c0),
  tiny: at("something tiny happens", c0),
  gasp: at("They dont gasp", c0),
  nose: at("cover their nose", c0),
  weight: at("shift their weight", c0),
  shoulders: at("angle their shoulders", c0),
  notice: at("You dont notice a thing", c0),
  why: at("Here is why", c0),
  backThird: at("back third of your tongue", c0),
  spaces: at("unbrushed spaces", c0),
  anaer: at("Remember those anaerobic bacteria", c0),
  oxygen: at("hate oxygen", c0),
  dead: at("dead skin cells", c0),
  proteins: at("food proteins", c0),
  mucus: at("thickened mucus", c0),
  silt: at("silt on a riverbed", c0),
  blanket: at("thick blanket", c0),
  paradise: at("its paradise", c0),
};
export const ACT3_END = mid("paradise", "As they break down", 0);
const SW_A = (T3.harmlessEnd + T3.day1) / 2; // 1900s → mouth (pink wipe)
const SW_B = T3.biofilm + 0.9; // mouth → biofilm city (dive into the enamel)
const SW_D = T3.around4 - 0.2; // bathroom → office (white flash)
const SW_E = T3.why - 0.1; // office → tongue (dive through the mouth)
// Gateway travels between worlds (user, 2026-12-01: zoom travel, no slides): [start, end] of each cross-scene.
const XA0 = T3.harmlessEnd - 0.25; // dive into the real 1929 Pepsodent ad → mouth
const XA1 = XA0 + 1.2;
const XC0 = T3.nerves + 1.0; // pull back out of the tooth → Owen's grin in the mirror
const XC1 = XC0 + 1.25;
const XD0 = SW_D - 0.45; // dive into the bathroom mirror → office
const XD1 = XD0 + 1.15;
const XE0 = SW_E - 0.45; // dive into Owen's mouth → tongue
const XE1 = XE0 + 1.2;
const PINK = "#fad6de";
const CREAM = "#fbf4dc";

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
const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string; readonly sepia?: boolean }> = ({ item, x, y, w, h, p, t, label, sepia }) => {
  const id = `f3${useSid()}`;
  if (p <= 0.01) return null;
  const z = lerp(1, 1.1, clamp01(t));
  const credit = `Image: ${item.credit}`;
  return (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
        <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={8} fill={sepia ? "#7a5236" : "#ffffff"} {...O} strokeWidth={2.6} />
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
const Fade = Veil;
const HourClock: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly label: string; readonly o: number }> = ({ x, y, now, label, o }) =>
  o <= 0.01 ? null : (
    <g opacity={o}>
      <circle cx={x} cy={y} r={62} fill={PAL.paper} stroke={INK} strokeWidth={3} />
      <path d={`M ${x} ${y} L ${x + Math.sin(now * 2.4) * 46} ${y - Math.cos(now * 2.4) * 46}`} stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
      <path d={`M ${x} ${y} L ${x + Math.sin(now * 0.4) * 30} ${y - Math.cos(now * 0.4) * 30}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <circle cx={x} cy={y} r={7} fill={INK} />
      <T x={x + 82} y={y + 22} t={label} size={64} c={PAL.navy} anchor="start" />
    </g>
  );
const COCCI: readonly (readonly [number, number])[] = [
  [-60, 300], [40, 340], [-30, 420], [55, 470], [-55, 530], [20, 560], [-8, 330], [-60, 380], [50, 410], [-20, 490], [60, 530], [-40, 580],
];

// ================================================================== A · 1900s (continued)
const HIST3_KEYS: readonly CamKey[] = [
  [ACT2_END, 1.03, 5120, 540],
  [T3.catch + 0.6, 1.03, 5120, 540],
  [T3.beauty, 1.3, HIST.adR + 120, 450],
  [XA0, 1.3, HIST.adR + 120, 450],
];
const Hist3: React.FC<{ readonly now: number }> = ({ now }) => {
  return (
    <>
      <SafeShot now={now} keys={HIST3_KEYS} worldW={HIST_W}>
        <HistoryRoom>
          {/* exactly Part 2's last frame (join contract): sepia frames at their Part 2 zoom, the bars chart */}
          <Framed item={ARCHIVE.pepsodent1929_11} x={HIST.adR} y={400} w={230} h={330} p={1} t={1} label="PEPSODENT, 1929" sepia />
          <Framed item={ARCHIVE.pepsodent1929_08} x={HIST.adL} y={400} w={230} h={330} p={1} t={1} label="PEPSODENT, 1929" sepia />
          <Framed item={ARCHIVE.schoolToothbrushDrillEngland} x={HIST.drill} y={400} w={420} h={304} p={1} t={(now - ART2_REWIRED) / 6} label="SCHOOL TOOTHBRUSH DRILL" sepia />
          <T x={HIST.bars} y={262} t="HOMES WITH TOOTHPASTE" size={fit("HOMES WITH TOOTHPASTE", 480, 34)} c={PAL.navy} />
          <TwoBars x={HIST.bars} y={680} a={7} b={65} ka={1} kb={1} la="BEFORE" lb="10 YRS ON" />
          <Pill x={HIST.adR + 330} y={330} t="BEAUTY TRICK" p={pop(now, T3.beauty)} size={40} />
          {now > T3.beauty && now < SW_A && (
            <>
              <Sparkle x={HIST.adR - 60} y={300} r={28} p={(now - T3.beauty) * 2} c="#fff6a8" />
              <Sparkle x={HIST.adR + 70} y={360} r={20} p={(now - T3.beauty - 0.3) * 2} c="#fff6a8" />
            </>
          )}
          <Pill x={HIST.adR + 330} y={430} t="HARMLESS FILM?" p={pop(now, T3.harmless)} size={40} />
          <HostLive now={now} x={HIST.hostC} y={FEET} scale={HOST_S} pose="rest" facing={-1} />
        </HistoryRoom>
      </SafeShot>
    </>
  );
};

// ================================================================== B · MOUTH Day 1 → 3
const MOUTH3_KEYS: readonly CamKey[] = [
  [XA1, 1.25, MOUTH.front + 60, 470],
  [T3.hours, 1.25, MOUTH.front + 60, 470],
  [T3.biofilm, 1.6, MOUTH.front, 430],
  [SW_B, 6.5, MOUTH.front, 400],
];
const Mouth3: React.FC<{ readonly now: number }> = ({ now }) => {
  const film = 0.35 + 0.65 * ease(now, T3.day23, T3.biofilm);
  const label = now < T3.day23 ? "DAY 1" : now < T3.day23 + 0.9 ? "DAY 2" : "DAY 3";
  const nCells = now < T3.day23 ? 8 : Math.min(12, 8 + Math.floor((now - T3.day23) * 2));
  const dive = ease(now, SW_B - 0.5, SW_B);
  const fx = MOUTH.front;
  return (
    <>
      <SafeShot now={now} keys={MOUTH3_KEYS} worldW={MOUTH_W} shot="ja4zkr">
        <MouthWorld pellicle={1} biofilm={film} now={now}>
          {COCCI.slice(0, nCells).map(([dx, y], i) => (
            <Cocci key={i} x={fx + dx} y={y} s={0.66} now={now} facing={i % 2 ? -1 : 1} />
          ))}
          {now > T3.day23 && (
            <g opacity={0.55 * ease(now, T3.day23, T3.biofilm)}>
              <rect x={fx - 112} y={250} width={224} height={360} rx={30} fill="#f3e27a" stroke="none" />
            </g>
          )}
          <HourClock x={fx - 380} y={130} now={now} label={label} o={1 - dive} />
          <Pill x={fx - 330} y={740} t="STILL MILD" p={pop(now, T3.mild) * (1 - ease(now, T3.day23, T3.day23 + 0.3))} size={40} />
          <Pill x={fx - 330} y={740} t="NOT MILD ANYMORE" p={pop(now, T3.notMild) * (1 - ease(now, T3.hours - 0.2, T3.hours + 0.1))} size={40} />
          <Pill x={fx - 330} y={740} t="48–72 HOURS" p={pop(now, T3.hours) * (1 - ease(now, T3.biofilm - 0.2, T3.biofilm))} size={40} />
        </MouthWorld>
      </SafeShot>
      <Fade k={dive} c={CREAM} />
    </>
  );
};

// ================================================================== C · BIOFILM CITY
const CITY_KEYS: readonly CamKey[] = [
  [SW_B, 1.0, 1800, 540],
  [T3.channels + 1.0, 1.0, 1800, 540],
  [T3.mutans, 1.2, 1400, 520],
  [T3.sponge + 0.6, 1.2, 1400, 520],
  [T3.plunges, 1.1, 1600, 500],
  [T3.nerves + 1.0, 1.1, 1600, 500],
];
const FOOD: readonly { readonly k: keyof typeof T3; readonly x: number; readonly el: (x: number, y: number) => React.ReactNode }[] = [
  { k: "toast", x: 1100, el: (x, y) => <Toast x={x} y={y} s={1.2} /> },
  { k: "coffee", x: 1500, el: (x, y) => <Mug x={x} y={y} s={1.6} /> },
  { k: "chips", x: 1900, el: (x, y) => <ChipsBag x={x} y={y} s={1.1} /> },
  { k: "fruit", x: 2300, el: (x, y) => <Fruit x={x} y={y} s={1.2} /> },
];
const City: React.FC<{ readonly now: number }> = ({ now }) => {
  const appear = 1 - ease(now, SW_B, SW_B + 0.6);
  const grow = ease(now, SW_B, T3.city + 0.6);
  const flow = ease(now, T3.channels - 0.2, T3.channels + 0.6);
  const acid = ease(now, T3.lactic, T3.sponge + 0.6);
  const dissolve = ease(now, T3.dissolving - 0.3, T3.cantFeel);
  const ph = lerp(7.0, 5.0, ease(now, T3.plunges - 0.2, T3.five + 0.6));
  const salivaX = now < T3.saliva ? 300 : now < T3.sponge ? lerp(300, 1350, ease(now, T3.saliva, T3.saliva + 1.6)) : lerp(1350, 200, ease(now, T3.sponge, T3.sponge + 1.4));
  return (
    <>
      <SafeShot now={now} keys={CITY_KEYS} worldW={CITY_W}>
        <CityWorld now={now} grow={grow} flow={flow} acid={acid} dissolve={dissolve}>
          <Pill x={1800} y={110} t="A MICROSCOPIC CITY" p={pop(now, T3.city) * (1 - ease(now, T3.eat - 0.3, T3.eat))} size={50} />
          {/* food + sugar rain */}
          {FOOD.map((f) => {
            const t0 = T3[f.k];
            if (now < t0 - 0.1) return null;
            const y = lerp(-80, 240, ease(now, t0 - 0.1, t0 + 0.5));
            return (
              <g key={f.k} opacity={1 - ease(now, T3.mutans - 0.2, T3.mutans + 0.2)}>
                {f.el(f.x, y)}
              </g>
            );
          })}
          {now > T3.wash - 0.2 && now < T3.lactic + 1.5 &&
            Array.from({ length: 30 }, (_, i) => {
              const k = ((now - T3.wash) * 0.9 + (i * 0.137) % 1) % 1;
              return <rect key={i} x={600 + ((i * 97) % 1800)} y={lerp(180, GROUND - 20, k)} width={14} height={14} rx={3} fill="#ffffff" stroke={INK} strokeWidth={1.6} transform={`rotate(45 ${607 + ((i * 97) % 1800)} ${lerp(187, GROUND - 13, k)})`} opacity={0.9 * (1 - ease(now, T3.lactic + 1.0, T3.lactic + 1.5))} />;
            })}
          {now > T3.mutans - 0.2 &&
            [800, 1250, 1700].map((x, i) => (
              <Mutans key={i} x={x} y={GROUND - 520 + Math.sin(now * 2 + i) * 12} s={1.6} now={now} facing={i % 2 ? -1 : 1} acid={ease(now, T3.lactic, T3.lactic + 0.6)} opacity={ease(now, T3.mutans - 0.2, T3.mutans + 0.3) * (1 - ease(now, T3.plunges - 0.4, T3.plunges))} />
            ))}
          <Framed item={ARCHIVE.mutansGram} x={2000} y={190} w={240} h={170} p={pop(now, T3.mutans + 0.2) * (1 - ease(now, T3.plunges - 0.4, T3.plunges))} t={(now - T3.mutans) / 5} label="REAL S. MUTANS" />
          <Pill x={1250} y={190} t="LACTIC ACID" p={pop(now, T3.lactic) * (1 - ease(now, T3.saliva - 0.2, T3.saliva))} size={44} />
          {/* saliva wave pushes in, bounces off the sticky sponge */}
          {now > T3.saliva && now < T3.plunges && (
            <g>
              <path d={`M ${salivaX - 500} ${GROUND} L ${salivaX - 500} ${GROUND - 260} Q ${salivaX - 200} ${GROUND - 330} ${salivaX} ${GROUND - 240} Q ${salivaX + 60} ${GROUND - 120} ${salivaX} ${GROUND} Z`} fill="#8fd3ff" opacity={0.8} stroke={INK} strokeWidth={2.4} />
              <T x={salivaX - 250} y={GROUND - 120} t="SALIVA" size={40} c={PAL.navy} />
            </g>
          )}
          <Pill x={1400} y={190} t="SOAKED SPONGE" p={pop(now, T3.sponge) * (1 - ease(now, T3.plunges - 0.2, T3.plunges))} size={44} />
          {now > T3.plunges - 0.4 && (
            <g opacity={ease(now, T3.plunges - 0.4, T3.plunges)}>
              <PhGauge x={1250} y={250} value={ph} s={0.95} />
            </g>
          )}
          <Pill x={1900} y={150} t="STAYS THERE" p={pop(now, T3.stays) * (1 - ease(now, T3.dissolving - 0.2, T3.dissolving))} size={40} />
          <Pill x={1900} y={150} t="MINERALS DISSOLVING" p={pop(now, T3.dissolving) * (1 - ease(now, T3.cantFeel - 0.2, T3.cantFeel))} size={40} />
          {now > T3.cantFeel - 0.1 && (
            <g opacity={ease(now, T3.cantFeel - 0.1, T3.cantFeel + 0.3)}>
              <path d="M 1950 150 q 30 -40 60 0 t 60 0 t 60 0" fill="none" stroke="#e9b949" strokeWidth={10} strokeLinecap="round" />
              <circle cx={1950} cy={150} r={14} fill="#e9b949" stroke={INK} strokeWidth={2} />
              <NoSign x={2040} y={150} r={100} p={pop(now, T3.cantFeel + 0.2)} />
              <Pill x={2040} y={290} t="NO NERVE ENDINGS" p={pop(now, T3.nerves)} size={36} />
            </g>
          )}
        </CityWorld>
      </SafeShot>
      <Fade k={appear} c={CREAM} />
    </>
  );
};

// ================================================================== D · BATHROOM, Day 3
const BATH3_KEYS: readonly CamKey[] = [
  [XC1, 1.35, 830, 470],
  [T3.duller + 0.6, 1.35, 830, 470],
  [T3.day4 + 0.4, 1.08, 900, 520],
  [XD0, 1.08, 900, 520],
];
const Bath3: React.FC<{ readonly now: number }> = ({ now }) => {
  const grin = now < T3.day4;
  return (
    <>
      <SafeShot now={now} keys={BATH3_KEYS} worldW={HOME_W} shot="1ltmbp0">
        <HomeWorld day={1} bathLight={1} lamp={0} elev={0} floorNo="12" clock="7:30">
          <Toothbrush x={HOME.cup} y={FEET - 452} s={0.9} rot={80} />
          <rect x={HOME.cup - 34} y={FEET - 412} width={68} height={78} rx={8} fill={PAL.sky} stroke={INK} strokeWidth={2.2} />
          <Owen x={1060} y={FEET} scale={CAST_S} facing={-1} expression={grin ? "grin" : "worried"} teeth={grin ? "dull" : undefined} />
          <Pill x={1060} y={110} t="MOSTLY FINE" p={pop(now, T3.fine) * (1 - ease(now, T3.duller - 0.3, T3.duller))} size={40} />
          <Pill x={1060} y={110} t="SLIGHTLY DULLER" p={pop(now, T3.duller) * (1 - ease(now, T3.day4 - 0.3, T3.day4))} size={40} />
          {/* two clocks */}
          {[
            { at: T3.chemical, x: 300, label: "CHEMICAL", c: "#9bd36a" },
            { at: T3.geological, x: 1330, label: "GEOLOGICAL", c: "#b9ab94" },
          ].map((cl, i) => {
            const p = pop(now, i === 0 ? T3.clocks : T3.clocks + 0.4);
            if (p <= 0.01) return null;
            return (
              <g key={i} opacity={clamp01(p * 1.6)} transform={`translate(${cl.x} 200) scale(${Math.min(1.06, p)}) translate(${-cl.x} -200)`}>
                <Clock x={cl.x} y={200} r={95} now={now} c={cl.c} />
                <Pill x={cl.x} y={350} t={cl.label} p={pop(now, cl.at)} size={36} />
              </g>
            );
          })}
          {now > T3.chemical + 0.2 && <Stink x={300} y={450} s={0.9} now={now} />}
          {now > T3.room && <Pill x={300} y={530} t="EVERY ROOM" p={pop(now, T3.room)} size={34} />}
          {now > T3.geological + 0.2 && <Rock x={1330} y={440} s={1.1} />}
          {now > T3.save && (
            <g>
              <Toothbrush x={1330} y={540} s={0.55} rot={-20} />
              <NoSign x={1330} y={540} r={66} p={pop(now, T3.save + 0.2)} />
            </g>
          )}
        </HomeWorld>
      </SafeShot>
      <DayChip t={now < T3.day4 ? "DAY 3" : "DAY 4"} p={1} />
    </>
  );
};

// ================================================================== E · OFFICE, Day 4
const OFF_KEYS: readonly CamKey[] = [
  [XD1, 1.1, 1150, 520],
  [T3.conf + 0.8, 1.1, 1150, 520],
  [T3.phone + 0.6, 1.25, OFF.ninaL - 120, 500],
  [T3.notice + 0.8, 1.25, OFF.ninaL - 120, 500],
  [XE0, 1.25, OFF.ninaL - 120, 500],
];
const Office: React.FC<{ readonly now: number }> = ({ now }) => {
  const lounge = now > T3.phone - 0.4;
  const back = ease(now, T3.weight, T3.weight + 0.6) * 46;
  const turn = now > T3.shoulders + 0.2;
  const ow = walk(now, SW_D + 0.2, T3.conf + 0.6, 650, OFF.owenConf);
  return (
    <>
      <SafeShot now={now} keys={OFF_KEYS} worldW={OFF_W}>
        <OfficeWorld>
          {!lounge ? (
            <>
              <Owen x={ow.x} y={FEET} scale={CAST_S} walkPhase={ow.walkPhase} expression="happy" teeth="dull" rightArm={40} />
              <Nina x={OFF.ninaConf} y={FEET} scale={CAST_S} facing={-1} expression="neutral" />
            </>
          ) : (
            <>
              <g transform={`rotate(8 ${OFF.owenL} ${FEET})`}>
                <Owen x={OFF.owenL} y={FEET} scale={CAST_S} facing={1} expression="grin" teeth="dull" />
              </g>
              <Nina
                x={OFF.ninaL + back}
                y={FEET}
                scale={CAST_S}
                facing={turn ? 1 : -1}
                expression={now > T3.gasp ? "worried" : "neutral"}
                hold={<Phone x={0} y={0} s={1.3} />}
              />
            </>
          )}
          {[
            { at: T3.gasp, label: "GASP", y: 380 },
            { at: T3.nose, label: "COVER NOSE", y: 600 },
          ].map((c, i) => (
            <g key={i} opacity={clamp01(pop(now, c.at) * 1.6) * (1 - ease(now, T3.weight - 0.2, T3.weight + 0.1))}>
              <Pill x={OFF.ninaL + 300} y={c.y} t={c.label} p={pop(now, c.at)} size={34} />
              {now > c.at + 0.25 && <path d={`M ${OFF.ninaL + 300 - textW(c.label, 34) / 2 - 14} ${c.y + 14} L ${OFF.ninaL + 300 + textW(c.label, 34) / 2 + 14} ${c.y - 40}`} stroke="#d8342c" strokeWidth={7} strokeLinecap="round" />}
            </g>
          ))}
          {now > T3.weight && now < T3.notice && (
            <g opacity={ease(now, T3.weight, T3.weight + 0.3)}>
              <path d={`M ${OFF.ninaL - 40} 860 L ${OFF.ninaL + 90} 860`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${OFF.ninaL + 70} 842 L ${OFF.ninaL + 96} 860 L ${OFF.ninaL + 70} 878`} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
              <Pill x={OFF.ninaL + 30} y={150} t="HALF A STEP BACK" p={pop(now, T3.weight + 0.2) * (1 - ease(now, T3.shoulders - 0.2, T3.shoulders))} size={34} />
            </g>
          )}
          {turn && now < T3.notice + 0.4 && (
            <g opacity={ease(now, T3.shoulders + 0.2, T3.shoulders + 0.5)}>
              <path d={`M ${OFF.ninaL + back + 150} ${FEET - 10} A 150 40 0 0 0 ${OFF.ninaL + back + 120} ${FEET + 22}`} fill="none" stroke="#d8342c" strokeWidth={6} />
              <path d={`M ${OFF.ninaL + back} ${FEET + 6} L ${OFF.ninaL + back + 150} ${FEET - 10} M ${OFF.ninaL + back} ${FEET + 6} L ${OFF.ninaL + back + 120} ${FEET + 22}`} stroke="#d8342c" strokeWidth={4} />
              <Pill x={OFF.ninaL + back + 300} y={500} t="30° AWAY" p={1} size={40} />
            </g>
          )}
          {now > T3.notice && (
            <Cloud x={OFF.owenL - 280} y={170} w={300} h={180} p={pop(now, T3.notice) * (1 - ease(now, SW_E - 0.9, SW_E - 0.6))} from={{ x: OFF.owenL - 60, y: FEET - 660 }}>
              <T x={OFF.owenL - 280} y={196} t="☺" size={90} c={PAL.teal} />
            </Cloud>
          )}
        </OfficeWorld>
      </SafeShot>
      <DayChip t="DAY 4" p={1} />
    </>
  );
};

// ================================================================== F · TONGUE
const TONGUE_KEYS: readonly CamKey[] = [
  [XE1, 1.0, MOUTH.tongue - 150, 520],
  [T3.backThird - 0.2, 1.0, MOUTH.tongue - 150, 520],
  [T3.backThird + 0.8, 1.15, MOUTH.tongue + 300, 560],
  [T3.spaces - 0.2, 1.15, MOUTH.tongue + 300, 560],
  [T3.spaces + 0.6, 1.0, 3700, 520],
  [T3.anaer + 0.3, 1.2, MOUTH.tongue + 200, 560],
  [ACT3_END + 1, 1.25, MOUTH.tongue + 200, 560],
];
const Tongue: React.FC<{ readonly now: number }> = ({ now }) => {
  const silt = ease(now, T3.dead, T3.blanket + 0.4);
  const blanket = ease(now, T3.blanket, T3.blanket + 0.6);
  const tx = MOUTH.tongue;
  return (
    <>
      <SafeShot now={now} keys={TONGUE_KEYS} worldW={MOUTH_W}>
        <MouthWorld pellicle={1} biofilm={1} now={now}>
          {now > T3.backThird && (
            <g opacity={ease(now, T3.backThird, T3.backThird + 0.4) * (1 - ease(now, T3.spaces - 0.2, T3.spaces + 0.1))}>
              <path d={`M ${tx + 150} 520 L ${tx + 150} 470 L ${tx + 760} 470 L ${tx + 760} 520`} fill="none" stroke="#d8342c" strokeWidth={8} />
              <Pill x={tx + 455} y={410} t="BACK THIRD" p={1} size={44} />
            </g>
          )}
          {now > T3.spaces && now < T3.anaer + 0.4 &&
            [(MOUTH.molar + MOUTH.molar4) / 2, MOUTH.molar4 + 215].map((x, i) => (
              <g key={i} opacity={ease(now, T3.spaces, T3.spaces + 0.3)}>
                <path d={`M ${x} 150 L ${x} 230`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
                <path d={`M ${x - 18} 210 L ${x} 236 L ${x + 18} 210`} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
              </g>
            ))}
          {now > T3.anaer - 0.2 &&
            [tx - 40, tx + 220, tx + 480].map((x, i) => (
              <Anaerobe key={i} x={x} y={640 - silt * 30 + Math.sin(now * 2 + i) * 8} s={1.0} now={now} facing={i % 2 ? -1 : 1} stink={0} opacity={ease(now, T3.anaer - 0.2, T3.anaer + 0.3)} />
            ))}
          {/* O2 bubbles: chased away, then blocked by the blanket */}
          {now > T3.oxygen - 0.2 &&
            [0, 1, 2, 3].map((i) => {
              const bx = tx - 120 + i * 230;
              const by = blanket > 0.5 ? 470 - Math.abs(Math.sin(now * 3 + i)) * 40 : 560 - ((now * 60 + i * 40) % 120);
              return (
                <g key={i} opacity={ease(now, T3.oxygen - 0.2, T3.oxygen + 0.3)}>
                  <circle cx={bx} cy={by} r={32} fill="#dff4ff" stroke={INK} strokeWidth={2.2} />
                  <T x={bx} y={by + 10} t="O₂" size={28} c={PAL.blue} />
                </g>
              );
            })}
          {/* silt layers in the grooves */}
          {silt > 0.01 &&
            [0, 1, 2].map((i) => (
              <path key={i} d={`M ${tx - 320} ${700 - i * 22 * silt} Q ${tx + 200} ${660 - i * 22 * silt} ${tx + 760} ${700 - i * 22 * silt}`} fill="none" stroke={["#d9c7a3", "#c8b28a", "#e8dcc0"][i]} strokeWidth={22 * silt} strokeLinecap="round" opacity={0.95} />
            ))}
          {[
            { at: T3.dead, s: "DEAD CELLS", x: tx - 200 },
            { at: T3.proteins, s: "FOOD PROTEINS", x: tx + 200 },
            { at: T3.mucus, s: "MUCUS", x: tx + 560 },
          ].map((c, i) => (
            <Pill key={i} x={c.x} y={820} t={c.s} p={pop(now, c.at) * (1 - ease(now, T3.paradise - 0.3, T3.paradise))} size={34} />
          ))}
          <Framed item={ARCHIVE.tonguePapillaeCloseup} x={tx + 200} y={300} w={340} h={220} p={pop(now, T3.silt) * (1 - ease(now, T3.paradise - 0.3, T3.paradise))} t={(now - T3.silt) / 5} label="REAL TONGUE (CLOSE-UP)" />
          <Pill x={tx + 200} y={250} t="PARADISE" p={pop(now, T3.paradise)} size={60} fill="#fff1a8" />
          {now > T3.paradise && [0, 1, 2].map((i) => <Sparkle key={i} x={tx - 60 + i * 260} y={560} r={26} p={(now - T3.paradise - i * 0.15) * 2} c="#fff6a8" />)}
        </MouthWorld>
      </SafeShot>
    </>
  );
};

export const ACT3_SCENES = [
  mkScene("A3-1900s", ACT2_END, XA0, Hist3),
  crossScene("A3-X-Ad", XA0, XA1, { outer: Hist3, inner: Mouth3, portal: gateRect(HIST3_KEYS, XA0, HIST_W, HIST.adR - 115, 400 - 165, 230, 330), fadeIn: [0.3, 0.7], flash: "#ffe5ec" }),
  mkScene("A3-Mouth", XA1, SW_B, Mouth3),
  mkScene("A3-City", SW_B, XC0, City),
  crossScene("A3-X-Grin", XC0, XC1, { outer: Bath3, inner: City, reverse: true, portal: gateCircle(BATH3_KEYS, XC1, HOME_W, 1050, 362, 30), flash: "#ffffff", innerBg: CREAM, lines: true }),
  mkScene("A3-Bath", XC1, XD0, Bath3),
  crossScene("A3-X-Mirror", XD0, XD1, { outer: Bath3, inner: Office, portal: gateRect(BATH3_KEYS, XD0, HOME_W, HOME.mirror - 186, 224, 372, 262, 8) }),
  mkScene("A3-Office", XD1, XE0, Office),
  crossScene("A3-X-Mouth", XE0, XE1, { outer: Office, inner: Tongue, portal: gateCircle(OFF_KEYS, XE0, OFF_W, OFF.owenL + 80, FEET - 540, 34), rim: "#e07a5f", flash: "#ffe5ec", innerBg: PINK, lines: true }),
  mkScene("A3-Tongue", XE1, ACT3_END, Tongue),
];

export const ACT3_SFX: SfxCue[] = [
  cue(T3.catch, "pop-small"),
  cue(T3.beauty, "sparkle-twinkle"),
  cue(T3.harmless, "pop"),
  cue(T3.harmlessEnd, "whoosh"),
  cue(T3.day23, "clock-tick"),
  cue(T3.day23 + 0.9, "clock-tick"),
  cue(T3.hours, "ding"),
  cue(SW_B - 0.5, "whoosh"),
  cue(T3.city, "heavenly-shimmer", 0.6),
  cue(T3.channels, "drip"),
  cue(T3.toast, "pop"),
  cue(T3.coffee, "pop"),
  cue(T3.chips, "pop"),
  cue(T3.fruit, "pop"),
  cue(T3.wash, "sparkle-twinkle"),
  cue(T3.mutans + 0.2, "camera-shutter"),
  cue(T3.feast, "squeak", 0.5),
  cue(T3.lactic, "drip"),
  cue(T3.saliva, "splash", 0.5),
  cue(T3.sponge, "splat", 0.5),
  cue(T3.plunges, "power-down", 0.5),
  cue(T3.five, "ding"),
  cue(T3.dissolving, "sparkle-twinkle"),
  cue(T3.cantFeel + 0.2, "click"),
  cue(XC0 + 0.05, "whoosh-soft"),
  cue(T3.fine, "ding"),
  cue(T3.duller, "pop-small"),
  cue(T3.clocks, "clock-tick"),
  cue(T3.chemical, "pop"),
  cue(T3.geological, "stone-grind", 0.6),
  cue(T3.save + 0.2, "click"),
  cue(XD0 + 0.05, "whoosh-soft"),
  cue(T3.conf, "footsteps"),
  cue(T3.phone, "notification"),
  cue(T3.gasp + 0.25, "click"),
  cue(T3.nose + 0.25, "click"),
  cue(T3.weight, "swipe"),
  cue(T3.shoulders, "swipe"),
  cue(T3.notice, "pop"),
  cue(XE0 + 0.05, "whoosh"),
  cue(T3.backThird, "marker"),
  cue(T3.spaces, "click"),
  cue(T3.oxygen, "pop-small"),
  cue(T3.dead, "pop-small"),
  cue(T3.proteins, "pop-small"),
  cue(T3.mucus, "pop-small"),
  cue(T3.silt, "camera-shutter"),
  cue(T3.blanket, "swipe"),
  cue(T3.paradise, "heavenly-shimmer", 0.6),
];
