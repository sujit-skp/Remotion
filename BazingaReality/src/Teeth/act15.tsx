// Story 15 v2 · ACT 15 (Part 15): "First: spit, don't rinse." → "…lives at the gum margin." (Claude, 2026-12-01)
// Gateway-travel style (no sideways slides):
//  A  BATHROOM (continues Part 14) · ① SPIT, DON'T RINSE: tap → scoop → swish → spit → mint foam → dive into Owen's mouth →
//  B  ENAMEL close-up: fluoride specks sit on the enamel and pull minerals back into weak spots · a rinse / low-fluoride
//     mouthwash washes the medicine down the drain → pull back out of Owen's mouth →
//  A' BATHROOM: spit the foam, wipe the lips, walk away — the thin residue stays → dive into the mirror →
//  C  KITCHEN (breakfast) · ② NOT RIGHT AFTER COFFEE, CITRUS, SODA: coffee, orange juice, sparkling water + lemon, wine
//     soften enamel for 30–60 min → dive into Owen's grin →
//  D  ENAMEL close-up: a brush on softened enamel sands it thinner → yellow dentin shows → pull back out →
//  C' KITCHEN: brush BEFORE breakfast, or rinse with water + wait 60 min · ③ AIM FOR THE BORDER → dive into the grin →
//  E  FRONT TEETH (Mouth world): cosmetic brushing (shiny fronts only) · P. gingivalis lives at the gum margin.
//     Part 16 continues from this frame.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT14_END, Bath14 } from "./act14";
import { Pill, RED, RED_BG, Screen } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, O, Owen, PAL } from "./lib/cast";
import { HOME_W, HomeWorld, Mug, NoSign, T } from "./lib/home";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { Gingivalis } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Toothbrush } from "./lib/props";
import { mkScene } from "./lib/scene";
import { BATH, BATH_W, BathroomClose, MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT14_END;
export const T15 = {
  first: at("First spit", a0),
  think: at("Think about what you normally do", a0),
  tap: at("turn on the tap", a0),
  scoop: at("scoop up a mouthful", a0),
  swish: at("swish vigorously", a0),
  spitOut: at("spit it out", a0),
  foam: at("the mint foam", a0),
  foamEnd: endOf("the mint foam", a0),
  point: at("The whole point of fluoride", a0),
  scrubbing: at("scrubbing away plaque", a0),
  trace: at("microscopic trace of fluoride", a0),
  pull: at("pull minerals back", a0),
  weak: at("tiny weak spots", a0),
  rinse: at("When you rinse with water", a0),
  mouthwash: at("lower fluoride mouthwash", a0),
  drain: at("right down the drain", a0),
  rule: at("The actual rule is simple", a0),
  spitFoam: at("spit out the excess foam", a0),
  wipe: at("wipe your lips", a0),
  walkAway: at("walk away", a0),
  residue: at("thin residue stay", a0),
  residueEnd: endOf("thin residue stay", a0),
  second: at("Second stop brushing", a0),
  coffee: at("coffee", at("Second stop brushing", a0)),
  citrus: at("citrus", a0),
  soda: at("or soda", a0),
  virtuous: at("feels virtuous", a0),
  acidic: at("acidic drinks", a0),
  black: at("black coffee", a0),
  juice: at("orange juice", a0),
  sparkling: at("sparkling water with lemon", a0),
  wine: at("wine", a0),
  soften: at("temporarily soften", a0),
  minutes: at("thirty to sixty minutes", a0),
  minutesEnd: endOf("thirty to sixty minutes", a0),
  scrub: at("If you scrub softened enamel", a0),
  abrasive: at("abrasive toothpaste", a0),
  sanding: at("slowly sanding it thinner", a0),
  dentin: at("yellower dentin", a0),
  dentinEnd: endOf("yellower dentin underneath", a0),
  either: at("Either brush before breakfast", a0),
  surge: at("overnight bacterial surge", a0),
  plain: at("rinse with plain water", a0),
  wait60: at("wait sixty minutes", a0),
  third: at("Third aim for the border", a0),
  billboards: at("not just the billboards", a0),
  billEnd: endOf("not just the billboards", a0),
  most: at("Most people brush", a0),
  fronts: at("shiny fronts", a0),
  mirror: at("visible in a mirror", a0),
  skim: at("skim lightly", a0),
  cosmetic: at("cosmetic brushing", a0),
  trouble: at("where the real trouble starts", a0),
  porph: at("Porphyromonas gingivalis lives", a0),
  margin: at("the gum margin", a0),
};
export const ACT15_END = mid("the gum margin", "Angle a soft brush", a0);

// gateways
const XA0 = T15.foamEnd + 0.1; // dive into Owen's mouth → enamel (fluoride)
const XA1 = XA0 + 1.1;
const XB0 = T15.rule - 0.35; // pull back out of Owen's mouth → bathroom
const XB1 = XB0 + 1.15;
const XC0 = T15.residueEnd + 0.15; // dive into the bathroom mirror → kitchen
const XC1 = XC0 + 1.15;
const XD0 = T15.minutesEnd + 0.1; // dive into Owen's grin → enamel (sanding)
const XD1 = XD0 + 1.1;
const XE0 = T15.dentinEnd + 0.1; // pull back out → kitchen
const XE1 = XE0 + 1.15;
const XF0 = T15.billEnd + 0.1; // dive into Owen's grin → front teeth
const XF1 = XF0 + 1.1;

// ================================================================== A · BATHROOM: the rinse habit
const BATH_KEYS: readonly CamKey[] = [
  [a0, 1.15, 1250, 480],
  [T15.think, 1.15, 1250, 480],
  [T15.tap - 0.2, 1.3, 1000, 430],
  [XA0, 1.3, 1000, 430],
  [XB1, 1.3, 1000, 430],
  [T15.walkAway - 0.1, 1.3, 1000, 430],
  [T15.walkAway + 1.2, 1.15, 1250, 480],
  [XC0, 1.15, 1250, 480],
];
const BATH_OWEN = (now: number): number => (now < T15.think ? 1150 : now < T15.walkAway ? walk(now, T15.think, T15.tap, 1150, 980).x : walk(now, T15.walkAway, T15.walkAway + 1.6, 980, 2450).x);
const bathMouth = (now: number) => {
  const ox = BATH_OWEN(now);
  const facing = now < T15.think || now > T15.walkAway ? 1 : -1;
  return { x: ox + 8 * facing, y: FEET - 545 };
};
const Bath15: React.FC<{ readonly now: number }> = ({ now }) => {
  const lead = 1 - ease(now, a0, a0 + 0.6);
  const ox = BATH_OWEN(now);
  const facing: 1 | -1 = now < T15.think || now > T15.walkAway ? 1 : -1;
  const m = bathMouth(now);
  const water = now > T15.tap && now < T15.spitOut + 0.6;
  const holdCup = now > T15.scoop - 0.1 && now < T15.spitOut;
  const swish = now > T15.swish && now < T15.spitOut ? 1 + 0.15 * Math.sin(now * 14) : 0;
  const spit = (t0: number) => (now > t0 && now < t0 + 0.9 ? (now - t0) / 0.9 : 0);
  const s1 = spit(T15.spitOut);
  const s2 = spit(T15.spitFoam);
  const foam = now > T15.foam - 0.1 && now < XA0 + 0.1 ? ease(now, T15.foam - 0.1, T15.foam + 0.3) : now > XB1 && now < T15.spitFoam + 0.3 ? 1 : 0;
  const wiping = now > T15.wipe - 0.1 && now < T15.walkAway;
  const cup = (
    <g>
      <rect x={-26} y={-34} width={52} height={60} rx={8} fill={PAL.sky} stroke={INK} strokeWidth={2.2} />
    </g>
  );
  const towel = <rect x={-40} y={-24} width={80} height={46} rx={8} fill="#f29aa7" stroke={INK} strokeWidth={2.2} />;
  const brush = <Toothbrush x={0} y={0} s={0.55} rot={-10} paste />;
  const hold = holdCup ? cup : wiping ? towel : now < T15.think ? brush : undefined;
  return (
    <>
      <SafeShot now={now} keys={BATH_KEYS} worldW={BATH_W} shot="bath15">
        <BathroomClose>
          {water && <path d={`M ${BATH.sink + 42} ${FEET - 412} L ${BATH.sink + 42} ${FEET - 330}`} stroke="#8de0ff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />}
          <Owen x={ox} y={FEET} scale={CAST_S} facing={facing} expression={now > T15.walkAway ? "happy" : "neutral"} teeth="clean" closedSmile={now < T15.foam || now > T15.wipe} hold={hold} holdSpan={hold ? (wiping ? 30 : 20) : undefined} walkPhase={now > T15.think && now < T15.tap ? now * 9 : now > T15.walkAway && now < T15.walkAway + 1.6 ? now * 9 : undefined} />
          {swish > 0 && [-1, 1].map((k) => <circle key={k} cx={m.x + k * 46} cy={m.y - 10} r={26 * swish} fill="#ffd9c0" stroke={INK} strokeWidth={2} />)}
          {[s1, s2].map((k, i) =>
            k > 0 ? (
              <g key={i}>
                {[0, 1, 2].map((d) => (
                  <circle key={d} cx={lerp(m.x - 20, BATH.sink + 10, k) + d * 10} cy={lerp(m.y + 20, FEET - 330, k) + d * 8} r={8} fill={i ? "#ffffff" : "#8de0ff"} stroke={INK} strokeWidth={1.4} />
                ))}
              </g>
            ) : null,
          )}
          {foam > 0.01 && [-16, 0, 16].map((d) => <circle key={d} cx={m.x + d} cy={m.y + 16} r={11} fill="#ffffff" stroke="#9ad4e8" strokeWidth={2} opacity={foam} />)}
        </BathroomClose>
      </SafeShot>
      {lead > 0.01 && <g opacity={lead}>{<Bath14 now={now} />}</g>}
      <Screen>
        <Pill x={960} y={96} t="① SPIT, DON’T RINSE" p={pop(now, T15.first) * (1 - ease(now, T15.tap - 0.2, T15.tap))} size={46} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="TAP · SCOOP · SWISH · SPIT" p={pop(now, T15.tap) * (1 - ease(now, T15.foam - 0.2, T15.foam))} size={40} />
        <Pill x={960} y={96} t="“WASH AWAY THE MINT FOAM”" p={pop(now, T15.foam) * (1 - ease(now, XA0, XA0 + 0.3))} size={40} />
        <Pill x={960} y={96} t="THE RULE: SPIT THE FOAM" p={pop(now, T15.spitFoam) * (1 - ease(now, T15.wipe - 0.2, T15.wipe))} size={42} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="WIPE YOUR LIPS" p={pop(now, T15.wipe) * (1 - ease(now, T15.walkAway - 0.2, T15.walkAway))} size={42} />
        <Pill x={960} y={96} t="WALK AWAY" p={pop(now, T15.walkAway) * (1 - ease(now, T15.residue - 0.2, T15.residue))} size={42} />
        <Pill x={960} y={96} t="LET THE THIN RESIDUE STAY" p={pop(now, T15.residue) * (1 - ease(now, XC0, XC0 + 0.3))} size={42} fill="#e3f4e6" c="#3f7a4a" />
      </Screen>
    </>
  );
};

// ================================================================== B + D · ENAMEL close-ups
const Enamel: React.FC<{ readonly now: number; readonly mode: "fluoride" | "sand" }> = ({ now, mode }) => {
  const surf = 520;
  const spots = [360, 760, 1160, 1560];
  if (mode === "fluoride") {
    const land = ease(now, T15.trace, T15.trace + 0.8);
    const fill = ease(now, T15.pull, T15.weak + 1.0);
    const wash = ease(now, T15.rinse + 0.3, T15.drain + 0.4);
    return (
      <Screen>
        <rect x={-20} y={-20} width={1960} height={1120} fill="#e9f6fb" />
        <rect x={-20} y={surf} width={1960} height={600} fill="#f6efdd" stroke={INK} strokeWidth={4} />
        <rect x={-20} y={surf + 260} width={1960} height={340} fill="#f1dea6" stroke={INK} strokeWidth={3} />
        <T x={960} y={surf + 140} t="ENAMEL" size={44} c="#8a7a50" />
        {spots.map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={surf + 4} rx={70} ry={30 * (1 - fill)} fill="#d9ccaa" stroke={INK} strokeWidth={2} opacity={1 - fill * 0.9} />
            {fill > 0.01 && [0, 1, 2].map((k) => <rect key={k} x={x - 40 + k * 30} y={surf - 18 + 20 * fill} width={18} height={18} rx={3} fill="#ffffff" stroke={INK} strokeWidth={1.4} transform={`rotate(20 ${x - 31 + k * 30} ${surf - 9 + 20 * fill})`} />)}
          </g>
        ))}
        {/* fluoride specks: land, stay … or get washed off */}
        {Array.from({ length: 14 }, (_, i) => {
          const x = 140 + i * 125 + wash * (900 + i * 40);
          const y = lerp(150, surf - 14, land) - wash * 60 * Math.sin(i);
          return (
            <g key={i} opacity={land * (1 - clamp01(wash * 1.4 - 0.3))}>
              <circle cx={x} cy={y} r={14} fill="#46c2a6" stroke={INK} strokeWidth={2} />
              <T x={x} y={y + 7} t="F" size={18} c="#ffffff" />
            </g>
          );
        })}
        {wash > 0.01 && <path d={`M -20 ${surf - 80} Q ${lerp(-200, 2100, wash) - 300} ${surf - 140} ${lerp(-200, 2100, wash)} ${surf - 40} L ${lerp(-200, 2100, wash)} ${surf} L -20 ${surf} Z`} fill="#8de0ff" opacity={0.75} stroke={INK} strokeWidth={2.4} />}
        {now > T15.mouthwash - 0.1 && (
          <g transform="translate(1600 250)" opacity={ease(now, T15.mouthwash - 0.1, T15.mouthwash + 0.3)} {...O} strokeWidth={2.6}>
            <rect x={-50} y={-90} width={100} height={170} rx={16} fill="#7fd1c7" />
            <rect x={-26} y={-120} width={52} height={34} rx={6} fill="#ffffff" />
            <NoSign x={0} y={-10} r={110} p={pop(now, T15.mouthwash + 0.3)} />
          </g>
        )}
        <Pill x={960} y={96} t="LEAVE A TRACE OF FLUORIDE" p={pop(now, T15.trace) * (1 - ease(now, T15.pull - 0.2, T15.pull))} size={42} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={96} t="IT PULLS MINERALS BACK INTO WEAK SPOTS" p={pop(now, T15.pull) * (1 - ease(now, T15.rinse - 0.2, T15.rinse))} size={36} fill="#e3f4e6" c="#3f7a4a" />
        <Pill x={960} y={96} t="NOT JUST SCRUBBING PLAQUE" p={pop(now, XA1 - 0.1) * (1 - ease(now, T15.trace - 0.2, T15.trace))} size={40} />
        <Pill x={960} y={96} t="A RINSE WASHES IT AWAY" p={pop(now, T15.rinse) * (1 - ease(now, T15.drain - 0.2, T15.drain))} size={42} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="THE MEDICINE GOES DOWN THE DRAIN" p={pop(now, T15.drain)} size={40} fill={RED_BG} c={RED} />
      </Screen>
    );
  }
  const soft = ease(now, XD1 - 0.3, XD1 + 0.5);
  const scrub = now > T15.scrub - 0.1 ? Math.sin((now - T15.scrub) * 12) : 0;
  const thin = ease(now, T15.sanding - 0.4, T15.dentin + 0.8);
  const top = surf + 200 * thin;
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#fdf1e3" />
      <rect x={-20} y={surf + 200} width={1960} height={400} fill="#e8c56a" stroke={INK} strokeWidth={3} />
      <rect x={-20} y={top} width={1960} height={Math.max(0, surf + 200 - top)} fill="#f6efdd" stroke={INK} strokeWidth={4} />
      {soft > 0.01 && thin < 0.95 && <rect x={-20} y={top} width={1960} height={50} fill="#fff9ec" opacity={soft} stroke="none" />}
      {soft > 0.01 && thin < 0.95 && Array.from({ length: 30 }, (_, i) => <circle key={i} cx={40 + i * 64} cy={top + 22} r={6} fill="#e2d6b6" opacity={soft} />)}
      <T x={960} y={surf + 330} t="DENTIN" size={42} c="#8a5a00" o={ease(now, T15.dentin - 0.2, T15.dentin + 0.4)} />
      <T x={960} y={Math.min(top + 130, surf + 170)} t="ENAMEL" size={40} c="#8a7a50" o={1 - thin} />
      {now > T15.scrub - 0.1 && (
        <g transform={`translate(${960 + scrub * 220} ${top - 40}) rotate(180)`} opacity={ease(now, T15.scrub - 0.1, T15.scrub + 0.2)}>
          <Toothbrush x={0} y={0} s={3.2} />
        </g>
      )}
      {now > T15.sanding - 0.1 && [0, 1, 2, 3].map((i) => <circle key={i} cx={760 + i * 120 + scrub * 40} cy={top - 20 - ((now * 80 + i * 30) % 60)} r={5} fill="#e2d6b6" stroke="none" />)}
      <Pill x={960} y={96} t="ACID-SOFTENED ENAMEL (30–60 MIN)" p={pop(now, XD1 - 0.1) * (1 - ease(now, T15.scrub - 0.2, T15.scrub))} size={38} fill="#fff6c8" c="#8a5a00" />
      <Pill x={960} y={96} t="SCRUB IT NOW WITH ABRASIVE PASTE…" p={pop(now, T15.scrub) * (1 - ease(now, T15.sanding - 0.2, T15.sanding))} size={38} />
      <Pill x={960} y={96} t="…AND YOU SAND IT THINNER" p={pop(now, T15.sanding) * (1 - ease(now, T15.dentin - 0.2, T15.dentin))} size={42} fill={RED_BG} c={RED} />
      <Pill x={960} y={96} t="YELLOWER DENTIN SHOWS THROUGH" p={pop(now, T15.dentin)} size={40} fill="#fff6c8" c="#8a5a00" />
    </Screen>
  );
};
const EnamelF: React.FC<{ readonly now: number }> = ({ now }) => <Enamel now={now} mode="fluoride" />;
const EnamelS: React.FC<{ readonly now: number }> = ({ now }) => <Enamel now={now} mode="sand" />;

// ================================================================== C · KITCHEN: acidic drinks + the two fixes
const OX = 3560;
const K_MOUTH = { x: OX + 8, y: FEET - 545 } as const;
const COUNTER = FEET - 352;
const KITCHEN_KEYS: readonly CamKey[] = [
  [XC1, 1.15, 3800, 470],
  [XD0, 1.15, 3800, 470],
  [XE1, 1.15, 3800, 470],
  [XF0, 1.15, 3800, 470],
];
const Kitchen15: React.FC<{ readonly now: number }> = ({ now }) => {
  const drinks = [
    { t: T15.black, s: "COFFEE", x: 3930, c: "#5c3b25" },
    { t: T15.juice, s: "ORANGE JUICE", x: 4060, c: "#f59f2a" },
    { t: T15.sparkling, s: "LEMON WATER", x: 4190, c: "#cfeef6" },
    { t: T15.wine, s: "WINE", x: 4310, c: "#8e2a44" },
  ];
  const drinksO = 1 - ease(now, XD0 - 0.2, XD0);
  const fixes = ease(now, T15.either - 0.1, T15.either + 0.4);
  const fixOut = 1 - ease(now, T15.third - 0.3, T15.third);
  return (
    <>
      <SafeShot now={now} keys={KITCHEN_KEYS} worldW={HOME_W} shot="kitchen15">
        <HomeWorld day={1} bathLight={0} lamp={0} elev={0} floorNo="12" clock={now < XE0 ? "7:30" : "7:35"}>
          <Owen x={OX} y={FEET} scale={CAST_S} facing={1} expression={now > T15.virtuous && now < T15.acidic ? "smug" : "neutral"} teeth="clean" closedSmile={!(now > XD0 - 1.0 && now < XE1 + 0.3) && !(now > XF0 - 1.0)} hold={now < T15.virtuous ? <Mug x={0} y={-6} s={0.62} /> : now < T15.acidic + 0.4 ? <Toothbrush x={0} y={0} s={0.55} rot={-10} paste /> : <Mug x={0} y={-6} s={0.62} />} holdSpan={22} />
          {/* the acidic drinks line up on the counter */}
          {drinks.map((d) => {
            const p = pop(now, d.t);
            return p <= 0.01 ? null : (
              <g key={d.s} transform={`translate(${d.x} ${COUNTER}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6) * drinksO} {...O} strokeWidth={2.4}>
                {d.s === "WINE" ? (
                  <g>
                    <path d="M -30 -120 Q -30 -70 0 -66 Q 30 -70 30 -120 Z" fill={d.c} />
                    <path d="M 0 -66 L 0 -10 M -24 0 L 24 0" stroke={INK} strokeWidth={4} />
                  </g>
                ) : (
                  <g>
                    <path d="M -34 -110 L 34 -110 L 28 0 L -28 0 Z" fill={d.c} />
                    {d.s === "LEMON WATER" && <circle cx={18} cy={-110} r={18} fill="#ffe14d" />}
                  </g>
                )}
              </g>
            );
          })}
          {/* softening timer on the wall */}
          {now > T15.soften - 0.1 && (
            <g opacity={ease(now, T15.soften - 0.1, T15.soften + 0.3) * drinksO}>
              <circle cx={4120} cy={300} r={74} fill={PAL.paper} stroke={INK} strokeWidth={3} />
              <path d={`M 4120 300 L 4120 ${300 - 56} A 56 56 0 ${ease(now, T15.minutes, T15.minutes + 1.2) > 0.5 ? 1 : 0} 1 ${4120 + 56 * Math.sin(Math.PI * 2 * 0.5 * ease(now, T15.minutes, T15.minutes + 1.2) + 0.0001)} ${300 - 56 * Math.cos(Math.PI * 2 * 0.5 * ease(now, T15.minutes, T15.minutes + 1.2) + 0.0001)} Z`} fill="#f59f2a" stroke="none" opacity={0.8} />
              <T x={4120} y={410} t="30–60 MIN" size={32} c={PAL.navy} />
            </g>
          )}
          {/* the two fixes */}
          {fixes > 0.01 && (
            <g opacity={fixes * fixOut}>
              {[
                { t: T15.either, a: "BRUSH BEFORE", b: "BREAKFAST", x: 3990 },
                { t: T15.plain, a: "OR: RINSE WITH WATER,", b: "WAIT 60 MIN", x: 4290 },
              ].map((c) => (
                <g key={c.a} opacity={ease(now, c.t - 0.1, c.t + 0.3)}>
                  <rect x={c.x - 140} y={180} width={280} height={150} rx={18} fill={PAL.paper} stroke="#2a6fb8" strokeWidth={3.4} />
                  <T x={c.x} y={240} t={c.a} size={c.a.length > 14 ? 22 : 30} c={PAL.navy} />
                  <T x={c.x} y={290} t={c.b} size={30} c="#2a6fb8" />
                  <Mark x={c.x + 140} y={184} kind="tick" r={24} />
                </g>
              ))}
            </g>
          )}
        </HomeWorld>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="② NOT RIGHT AFTER COFFEE, CITRUS, SODA" p={pop(now, XC1 - 0.2) * (1 - ease(now, T15.virtuous - 0.2, T15.virtuous))} size={38} fill="#fff6c8" c="#8a5a00" />
        <Pill x={960} y={96} t="IT FEELS VIRTUOUS…" p={pop(now, T15.virtuous) * (1 - ease(now, T15.acidic - 0.2, T15.acidic))} size={42} />
        <Pill x={960} y={96} t="ACIDIC DRINKS SOFTEN ENAMEL" p={pop(now, T15.acidic) * (1 - ease(now, XD0, XD0 + 0.3))} size={40} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="BRUSH FIRST: CLEAR THE OVERNIGHT SURGE" p={pop(now, T15.surge) * (1 - ease(now, T15.plain - 0.2, T15.plain))} size={36} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="OR WAIT AN HOUR" p={pop(now, T15.wait60) * (1 - ease(now, T15.third - 0.2, T15.third))} size={42} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="③ AIM FOR THE BORDER" p={pop(now, T15.third) * (1 - ease(now, XF0, XF0 + 0.3))} size={44} fill="#e3f4e6" c="#3f7a4a" />
      </Screen>
    </>
  );
};

// ================================================================== E · FRONT TEETH: cosmetic brushing + the gum margin
const FR = MOUTH.front;
const FRONT_KEYS: readonly CamKey[] = [
  [XF1, 1.3, FR, 470],
  [T15.trouble - 0.2, 1.3, FR, 470],
  [T15.porph + 0.4, 1.5, FR, 600],
  [ACT15_END + 1, 1.5, FR, 600],
];
export const Front15: React.FC<{ readonly now: number }> = ({ now }) => {
  const brushing = now > T15.most && now < T15.trouble;
  const bx = brushing ? Math.sin((now - T15.most) * 10) * 130 : 0;
  const shine = ease(now, T15.fronts, T15.fronts + 0.4);
  const missed = ease(now, T15.skim, T15.skim + 0.5);
  const g = ease(now, T15.porph, T15.porph + 0.6);
  return (
    <>
      <SafeShot now={now} keys={FRONT_KEYS} worldW={MOUTH_W} shot="front15">
        <MouthWorld pellicle={1} biofilm={0.7} now={now}>
          {shine > 0.01 && [-90, 40].map((dx) => <path key={dx} d={`M ${FR + dx} 300 L ${FR + dx + 40} 260 M ${FR + dx + 20} 330 L ${FR + dx + 70} 280`} stroke="#ffffff" strokeWidth={10} strokeLinecap="round" opacity={shine} />)}
          {missed > 0.01 && <path d={`M ${FR - 240} 640 Q ${FR} 590 ${FR + 240} 640`} fill="none" stroke="#d8342c" strokeWidth={7} strokeDasharray="16 10" opacity={missed} />}
          {missed > 0.01 && <T x={FR} y={700} t="MISSED: THE GUMLINE" size={34} c={RED} o={missed * (1 - ease(now, T15.trouble - 0.3, T15.trouble))} />}
          {brushing && (
            <g transform={`translate(${FR + bx} 360) rotate(180)`}>
              <Toothbrush x={0} y={0} s={1.5} />
            </g>
          )}
          <Gingivalis x={FR + 60} y={650} s={1.1} now={now} facing={-1} opacity={g} />
        </MouthWorld>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1000} t="THE SHINY FRONTS, IN THE MIRROR" p={pop(now, T15.fronts) * (1 - ease(now, T15.cosmetic - 0.2, T15.cosmetic))} size={40} />
        <Pill x={960} y={1000} t="COSMETIC BRUSHING" p={pop(now, T15.cosmetic) * (1 - ease(now, T15.trouble - 0.2, T15.trouble))} size={46} fill={RED_BG} c={RED} />
        <Pill x={960} y={1000} t="P. GINGIVALIS LIVES AT THE GUM MARGIN" p={pop(now, T15.porph + 0.3)} size={38} fill="#f1e6ff" c="#5b3a8c" />
      </Screen>
    </>
  );
};

const MOUTH_IN = gateCircle(BATH_KEYS, XA0, BATH_W, bathMouth(XA0).x, bathMouth(XA0).y + 10, 30);
const MOUTH_OUT = gateCircle(BATH_KEYS, XB1, BATH_W, bathMouth(XB1).x, bathMouth(XB1).y + 10, 30);
const MIRROR_GATE = gateRect(BATH_KEYS, XC0, BATH_W, BATH.mirror - 462, 128, 924, 344, 10);
const GRIN_IN = gateCircle(KITCHEN_KEYS, XD0, HOME_W, K_MOUTH.x, K_MOUTH.y + 10, 30);
const GRIN_OUT = gateCircle(KITCHEN_KEYS, XE1, HOME_W, K_MOUTH.x, K_MOUTH.y + 10, 30);
const GRIN_F = gateCircle(KITCHEN_KEYS, XF0, HOME_W, K_MOUTH.x, K_MOUTH.y + 10, 30);
export const ACT15_SCENES = [
  mkScene("A15-Bath1", a0, XA0, Bath15),
  crossScene("A15-X-Mouth", XA0, XA1, { outer: Bath15, inner: EnamelF, portal: MOUTH_IN, rim: "#e07a5f", flash: "#eaf8ff", innerBg: "#e9f6fb", lines: true }),
  mkScene("A15-EnamelF", XA1, XB0, EnamelF),
  crossScene("A15-X-MouthOut", XB0, XB1, { outer: Bath15, inner: EnamelF, reverse: true, portal: MOUTH_OUT, flash: "#ffffff", innerBg: "#e9f6fb", lines: true }),
  mkScene("A15-Bath2", XB1, XC0, Bath15),
  crossScene("A15-X-Mirror", XC0, XC1, { outer: Bath15, inner: Kitchen15, portal: MIRROR_GATE, innerBg: "#f6dfc2" }),
  mkScene("A15-Kitchen1", XC1, XD0, Kitchen15),
  crossScene("A15-X-Grin", XD0, XD1, { outer: Kitchen15, inner: EnamelS, portal: GRIN_IN, rim: "#e07a5f", flash: "#fff6e3", innerBg: "#fdf1e3", lines: true }),
  mkScene("A15-EnamelS", XD1, XE0, EnamelS),
  crossScene("A15-X-GrinOut", XE0, XE1, { outer: Kitchen15, inner: EnamelS, reverse: true, portal: GRIN_OUT, flash: "#ffffff", innerBg: "#fdf1e3", lines: true }),
  mkScene("A15-Kitchen2", XE1, XF0, Kitchen15),
  crossScene("A15-X-Front", XF0, XF1, { outer: Kitchen15, inner: Front15, portal: GRIN_F, rim: "#e07a5f", flash: "#ffe5ec", innerBg: "#f6c9cf", lines: true }),
  mkScene("A15-Front", XF1, ACT15_END, Front15),
];

export const ACT15_SFX: SfxCue[] = [
  cue(T15.first, "pop"),
  cue(T15.tap, "drip"),
  cue(T15.scoop, "click"),
  cue(T15.swish, "swipe"),
  cue(T15.spitOut, "pop-small"),
  cue(T15.foam, "pop-small"),
  cue(XA0 + 0.05, "whoosh"),
  cue(T15.trace, "sparkle-twinkle"),
  cue(T15.pull, "pop-small"),
  cue(T15.weak, "ding"),
  cue(T15.rinse + 0.3, "swipe"),
  cue(T15.mouthwash + 0.3, "pop"),
  cue(T15.drain, "drip"),
  cue(XB0 + 0.05, "whoosh-soft"),
  cue(T15.spitFoam, "pop-small"),
  cue(T15.wipe, "click"),
  cue(T15.walkAway, "swipe"),
  cue(T15.residue, "ding"),
  cue(XC0 + 0.05, "whoosh"),
  cue(T15.virtuous, "pop-small"),
  cue(T15.acidic, "pop"),
  cue(T15.black, "pop-small"),
  cue(T15.juice, "pop-small"),
  cue(T15.sparkling, "pop-small"),
  cue(T15.wine, "clink", 0.5),
  cue(T15.minutes, "clock-tick"),
  cue(XD0 + 0.05, "whoosh-soft"),
  cue(T15.scrub, "stone-grind", 0.45),
  cue(T15.dentin, "pop"),
  cue(XE0 + 0.05, "whoosh-soft"),
  cue(T15.either, "ding"),
  cue(T15.plain, "drip"),
  cue(T15.wait60, "clock-tick"),
  cue(T15.third, "pop"),
  cue(XF0 + 0.05, "whoosh"),
  cue(T15.fronts, "sparkle-twinkle"),
  cue(T15.skim, "swipe"),
  cue(T15.cosmetic, "pop"),
  cue(T15.porph + 0.3, "pop-small"),
];
