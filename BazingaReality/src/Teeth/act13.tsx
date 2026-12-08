// Story 15 v2 · ACT 13 (Part 13): "Walk into an anthropology lab…" → "…a cave called Grotte des Pigeons in Morocco." (Claude, 2026-12-01)
// Gateway-travel style (no sideways slides):
//  A  LAB PANEL (continues Part 12: the upside-down skull) → dive into the skull →
//  B  ANTHROPOLOGY HALL (Museum): Stone-Age skulls on plinths + real Cro-Magnon 1 photo · two things: ① worn flat (gritty
//     food, teeth as tools) ② straight, wide arches, almost no cavities · genetically immune? NO → not genes: FUEL →
//     dive into the fuel frame →
//  C  S. MUTANS: can't dissolve enamel out of thin air · needs sucrose, white flour, sweet drinks, snacks → acid factory
//     (real Gram stain) → pull back out of a hunter-gatherer's mouth →
//  D  CAVE: roots, lean game, nuts, leafy plants → three things at once: ① few simple sugars ② a natural scrub brush
//     ③ waves of alkaline saliva → hop to the wall frame: historians assumed farming (~10,000 yrs; wheat, barley,
//     corn) → 2014, Louise Humphrey: the real Grotte des Pigeons photo. Part 14 dives into that photo.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT12_END, LAB_KEYS, Lab12, SKULL } from "./act12";
import { ARCHIVE } from "./archive";
import { Framed, Helix, Pill, RED, RED_BG, Screen, SrcChip } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, HunterGatherer, INK, O, PAL } from "./lib/cast";
import { LAB_W, NoSign, T } from "./lib/home";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { Mutans } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Acorn, Skull } from "./lib/props";
import { ChipsBag } from "./lib/part3";
import { mkScene } from "./lib/scene";
import { CAVE, CAVE_FRAME, CAVE_W, MUSEUM_FRAMES, MUSEUM_W, Museum, TaforaltCave } from "./lib/sets";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT12_END;
export const T13 = {
  walk: at("Walk into an anthropology lab", a0),
  skulls: at("the skulls of Stone Age", a0),
  years: at("twenty or thirty thousand years ago", a0),
  two: at("two things immediately", a0),
  first: at("First their teeth", a0),
  worn: at("heavily worn down flat", a0),
  gritty: at("chewing gritty", a0),
  tools: at("teeth as tools", a0),
  second: at("And second", a0),
  straight: at("astonishingly straight", a0),
  wide: at("wide arched", a0),
  free: at("free of cavities", a0),
  immune: at("Were ancient humans genetically immune", a0),
  notAll: at("Not at all", a0),
  secret: at("The secret wasnt their genes", a0),
  fuel: at("It was their fuel", a0),
  fuelEnd: endOf("It was their fuel", a0),
  remember: at("Remember Streptococcus mutans", a0),
  acidProd: at("acid producing bacterium", a0),
  thinAir: at("out of thin air", a0),
  needs: at("It needs refined", a0),
  sucrose: at("sucrose", a0),
  flour: at("white flour", a0),
  drinks: at("sweetened drinks", a0),
  snacks: at("frequent snacks", a0),
  factory: at("an acid factory", a0),
  factoryEnd: endOf("an acid factory", a0),
  paleo: at("When a Paleolithic", a0),
  roots: at("fibrous wild roots", a0),
  game: at("lean game", a0),
  nuts: at("nuts", at("lean game", a0)),
  leafy: at("tough leafy plants", a0),
  three: at("three things happened", a0),
  t1: at("First there were very few", a0),
  sugars: at("concentrated simple sugars", a0),
  t2: at("Second chewing tough", a0),
  scrub: at("natural scrub brush", a0),
  wiping: at("wiping soft biofilm", a0),
  t3: at("And third heavy chewing", a0),
  saliva: at("mineral rich saliva", a0),
  remin: at("remineralized the enamel", a0),
  historians: at("For years historians", a0),
  farming: at("invention of farming", a0),
  tenK: at("ten thousand years ago", a0),
  wheat: at("wheat", a0),
  barley: at("barley", a0),
  corn: at("corn", a0),
  y2014: at("in 2014", a0),
  humphrey: at("Louise Humphrey", a0),
  remains: at("human remains excavated", a0),
  cave: at("a cave called", a0),
  morocco: at("in Morocco", a0),
};
export const ACT13_END = mid("in Morocco", "These people lived", a0);

const F = MUSEUM_FRAMES;
const cx = (i: number) => F[i].x + F[i].w / 2;
const cy = (i: number) => F[i].y + F[i].h / 2;
// gateways
const XA0 = a0 + 0.1; // dive into the skull → hall
const XA1 = XA0 + 1.15;
const XB0 = T13.remember - 0.45; // dive into the FUEL frame → S. mutans
const XB1 = XB0 + 1.1;
const XC0 = T13.paleo - 0.3; // pull back out of the hunter-gatherer's mouth → cave
const XC1 = XC0 + 1.2;
const HUNTER = { x: 1350, s: CAST_S } as const;
const H_MOUTH = { x: HUNTER.x + 8, y: FEET - 545 } as const;

// ================================================================== B · ANTHROPOLOGY HALL
const hop = (t: number, fromX: number, toX: number): CamKey[] => [
  [t - 0.3, 1.3, fromX, 430],
  [t + 0.5, 1.0, (fromX + toX) / 2, 520],
  [t + 1.3, 1.3, toX, 430],
];
const HALL_KEYS: readonly CamKey[] = [
  [XA1, 1.0, 1000, 540],
  [T13.two, 1.0, 1000, 540],
  [T13.first - 0.3, 1.0, 1000, 540],
  [T13.first + 0.6, 1.0, 1480, 520],
  [T13.first + 1.4, 1.3, cx(2), 430],
  ...hop(T13.second, cx(2), cx(3)),
  ...hop(T13.immune, cx(3), cx(4)),
  [XB0, 1.3, cx(4), 430],
];
const FrameBox: React.FC<{ readonly i: number; readonly p: number; readonly title: string; readonly children: React.ReactNode }> = ({ i, p, title, children }) =>
  p <= 0.01 ? null : (
    <g opacity={clamp01(p * 1.6)}>
      <rect x={F[i].x} y={F[i].y} width={F[i].w} height={F[i].h} fill="#fffaf0" stroke="none" />
      <T x={cx(i)} y={F[i].y + 48} t={title} size={32} c={PAL.navy} />
      {children}
    </g>
  );
const Hall: React.FC<{ readonly now: number }> = ({ now }) => {
  const worn = ease(now, T13.worn, T13.worn + 1.0);
  const genesNo = pop(now, T13.notAll);
  const fuel = ease(now, T13.fuel, T13.fuel + 0.5);
  // only the frame in focus keeps its content (neighbours at the frame edge would show cut text)
  const f01 = 1 - ease(now, T13.first + 0.3, T13.first + 0.9);
  const f2 = 1 - ease(now, T13.second + 0.2, T13.second + 0.7);
  const f3 = 1 - ease(now, T13.immune + 0.2, T13.immune + 0.7);
  return (
    <>
      <SafeShot now={now} keys={HALL_KEYS} worldW={MUSEUM_W} shot="hall13">
        <Museum>
          {/* frame 0: real Cro-Magnon 1 skull */}
          <Framed item={ARCHIVE.croMagnon1SkullMandible} x={cx(0)} y={cy(0) - 10} w={300} h={290} p={pop(now, T13.skulls) * f01} t={(now - T13.skulls) / 5} label="CRO-MAGNON 1 (REAL)" />
          {/* frame 1: the label card */}
          <FrameBox i={1} p={pop(now, XA1 - 0.2) * f01} title="STONE AGE">
            <T x={cx(1)} y={F[1].y + 150} t="HUNTER-GATHERERS" size={36} c="#8a5a00" />
            <T x={cx(1)} y={F[1].y + 230} t="20,000–30,000" size={40} c={PAL.navy} o={ease(now, T13.years, T13.years + 0.4)} />
            <T x={cx(1)} y={F[1].y + 280} t="YEARS AGO" size={32} c={PAL.navy} o={ease(now, T13.years, T13.years + 0.4)} />
          </FrameBox>
          {/* plinths with skulls */}
          {[cx(0) + 330, cx(1) + 330].map((x) => (
            <g key={x}>
              <rect x={x - 80} y={650} width={160} height={FEET - 650} fill="#e8decb" stroke={INK} strokeWidth={2.4} />
              <Skull x={x} y={590} s={1.2} />
            </g>
          ))}
          {/* frame 2: worn flat */}
          <FrameBox i={2} p={pop(now, T13.first) * f2} title="① WORN FLAT">
            {[-120, 0, 120].map((dx) => (
              <g key={dx} transform={`translate(${cx(2) + dx} ${F[2].y + 200})`}>
                <path d={`M -48 ${lerp(-30, -6, worn)} Q -24 ${lerp(-56, -6, worn)} 0 ${lerp(-30, -6, worn)} Q 24 ${lerp(-56, -6, worn)} 48 ${lerp(-30, -6, worn)} L 44 60 L -44 60 Z`} fill="#f6efdd" stroke={INK} strokeWidth={2.6} />
                {worn > 0.5 && <path d="M -46 -6 L 46 -6" stroke="#c9a94a" strokeWidth={5} />}
              </g>
            ))}
            <g opacity={ease(now, T13.gritty, T13.gritty + 0.4)}>
              <T x={cx(2) - 100} y={F[2].y + 315} t="GRIT" size={28} c="#8a5a00" />
            </g>
            <g opacity={ease(now, T13.tools, T13.tools + 0.4)}>
              <T x={cx(2) + 100} y={F[2].y + 315} t="TEETH AS TOOLS" size={26} c="#8a5a00" />
            </g>
          </FrameBox>
          {/* frame 3: straight, wide arch, no cavities */}
          <FrameBox i={3} p={pop(now, T13.second + 0.4) * f3} title="② STRAIGHT, WIDE">
            {Array.from({ length: 12 }, (_, k) => {
              const a = Math.PI * (0.08 + (0.84 * k) / 11);
              const x = cx(3) - Math.cos(a) * 140;
              const y = F[3].y + 95 + Math.sin(a) * 110 * ease(now, T13.wide - 0.2, T13.wide + 0.6) + Math.sin(a) * 30;
              return <rect key={k} x={x - 14} y={y - 14} width={28} height={28} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2} opacity={ease(now, T13.straight - 0.2 + k * 0.03, T13.straight + 0.3 + k * 0.03)} />;
            })}
            <g opacity={ease(now, T13.free, T13.free + 0.4)}>
              <Mark x={cx(3) - 110} y={F[3].y + 300} kind="tick" r={22} />
              <T x={cx(3) + 20} y={F[3].y + 312} t="NO CAVITIES" size={30} c="#2a6fb8" />
            </g>
          </FrameBox>
          {/* frame 4: genes? no → fuel */}
          <FrameBox i={4} p={pop(now, T13.immune + 0.6)} title={now < T13.fuel - 0.1 ? "IMMUNE GENES?" : "THEIR FUEL"}>
            <g opacity={1 - fuel}>
              <Helix x={cx(4)} y={cy(4) + 20} s={1.6} />
              <NoSign x={cx(4)} y={cy(4) + 20} r={110} p={genesNo} />
            </g>
            {fuel > 0.01 && (
              <g opacity={fuel} transform={`translate(${cx(4)} ${cy(4) + 40})`} {...O} strokeWidth={2.6}>
                <ellipse cx={0} cy={40} rx={170} ry={44} fill="#ffffff" />
                <path d="M -110 30 Q -80 -40 -40 30 Z" fill="#a06a3c" />
                <path d="M -20 34 Q 20 -50 80 20 Q 40 40 -20 34 Z" fill="#6fb07f" />
                <path d="M 80 30 Q 110 -10 140 30 Z" fill="#b5523b" />
              </g>
            )}
          </FrameBox>
        </Museum>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="AN ANTHROPOLOGY LAB" p={pop(now, XA1 - 0.2) * (1 - ease(now, T13.two - 0.2, T13.two))} size={40} />
        <Pill x={960} y={96} t="YOU’LL NOTICE TWO THINGS" p={pop(now, T13.two) * (1 - ease(now, T13.first - 0.2, T13.first))} size={40} />
        <Pill x={960} y={1000} t="FROM GRITTY FOOD + USING TEETH AS TOOLS" p={pop(now, T13.gritty) * (1 - ease(now, T13.second - 0.3, T13.second))} size={34} />
        <Pill x={960} y={1000} t="ALMOST COMPLETELY FREE OF CAVITIES" p={pop(now, T13.free) * (1 - ease(now, T13.immune - 0.3, T13.immune))} size={36} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={1000} t="GENETICALLY IMMUNE? NOT AT ALL" p={pop(now, T13.notAll) * (1 - ease(now, T13.secret - 0.2, T13.secret))} size={36} />
        <Pill x={960} y={1000} t="NOT THEIR GENES — THEIR FUEL" p={pop(now, T13.fuel) * (1 - ease(now, XB0, XB0 + 0.3))} size={38} fill="#fff6c8" c="#8a5a00" />
      </Screen>
    </>
  );
};

// ================================================================== C · S. MUTANS: the acid factory
const Factory: React.FC<{ readonly now: number }> = ({ now }) => {
  const foods = [
    { t: T13.sucrose, s: "SUCROSE", x: 400 },
    { t: T13.flour, s: "WHITE FLOUR", x: 760 },
    { t: T13.drinks, s: "SWEET DRINKS", x: 1120 },
    { t: T13.snacks, s: "SNACKS", x: 1480 },
  ];
  const eat = ease(now, T13.factory - 0.4, T13.factory + 0.6);
  const acid = ease(now, T13.factory, T13.factoryEnd + 0.6);
  const M = { x: 960, y: 560 };
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#fde7ef" />
      {/* enamel surface */}
      <rect x={-20} y={800} width={1960} height={300} fill="#f6efdd" stroke={INK} strokeWidth={4} />
      {acid > 0.01 &&
        [700, 860, 1040, 1210].map((x, i) => <ellipse key={x} cx={x} cy={812} rx={30 * clamp01(acid * 2 - i * 0.3)} ry={14 * clamp01(acid * 2 - i * 0.3)} fill="#c9a94a" stroke={INK} strokeWidth={2} />)}
      {acid > 0.01 &&
        [0, 1, 2, 3, 4].map((i) => (
          <path key={i} transform={`translate(${760 + i * 100} ${640 + ((now * 120 + i * 37) % 150)})`} d="M 0 -12 Q 8 0 7 6 A 7 7 0 1 1 -7 6 Q -8 0 0 -12 Z" fill="#c6e86a" stroke={INK} strokeWidth={1.6} opacity={acid} />
        ))}
      <Mutans x={M.x} y={M.y} s={4.6} now={now} facing={1} acid={acid} />
      {/* thin air: no */}
      {now > T13.thinAir - 0.1 && now < T13.needs + 0.2 && (
        <g transform="translate(1450 520)" opacity={ease(now, T13.thinAir - 0.1, T13.thinAir + 0.3) * (1 - ease(now, T13.needs - 0.2, T13.needs + 0.2))}>
          <path d="M -80 0 Q -40 -40 0 0 Q 40 40 80 0 M -80 40 Q -40 0 0 40 Q 40 80 80 40" fill="none" stroke="#8fb8e8" strokeWidth={8} strokeLinecap="round" />
          <NoSign x={0} y={20} r={110} p={pop(now, T13.thinAir + 0.3)} />
        </g>
      )}
      {/* the fermentable carbs, then they fly into the bacterium */}
      {foods.map((f) => {
        const p = pop(now, f.t);
        if (p <= 0.01) return null;
        const x = lerp(f.x, M.x, eat);
        const y = lerp(240, M.y, eat);
        return (
          <g key={f.s} transform={`translate(${x} ${y}) scale(${Math.min(1.06, p) * (1 - 0.8 * eat)})`} opacity={clamp01(p * 1.6) * (1 - ease(now, T13.factory + 0.3, T13.factory + 0.6))}>
            <rect x={-150} y={-90} width={300} height={190} rx={20} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
            {f.s === "SUCROSE" && (
              <g {...O} strokeWidth={2.2}>
                <rect x={-50} y={-60} width={50} height={50} rx={6} fill="#ffffff" />
                <rect x={6} y={-50} width={50} height={50} rx={6} fill="#ffffff" />
              </g>
            )}
            {f.s === "WHITE FLOUR" && <path d="M -46 -70 L 46 -70 L 56 0 L -56 0 Z" fill="#f3ece0" stroke={INK} strokeWidth={2.4} />}
            {f.s === "SWEET DRINKS" && (
              <g {...O} strokeWidth={2.4}>
                <path d="M -34 -60 L 34 -60 L 26 4 L -26 4 Z" fill="#e05a5a" />
                <path d="M 8 -60 L 22 -86" stroke={INK} strokeWidth={5} />
              </g>
            )}
            {f.s === "SNACKS" && <ChipsBag x={0} y={-30} s={0.9} />}
            <T x={0} y={70} t={f.s} size={30} c={PAL.navy} />
          </g>
        );
      })}
      <Framed item={ARCHIVE.mutansGram} x={300} y={590} w={300} h={220} p={pop(now, T13.acidProd)} t={(now - T13.acidProd) / 5} label="S. MUTANS (REAL)" />
      <Pill x={960} y={96} t="STREPTOCOCCUS MUTANS" p={pop(now, XB1 - 0.1) * (1 - ease(now, T13.thinAir - 0.2, T13.thinAir))} size={42} fill="#f1e6ff" c="#5b3a8c" />
      <Pill x={960} y={96} t="NOT OUT OF THIN AIR" p={pop(now, T13.thinAir) * (1 - ease(now, T13.needs - 0.2, T13.needs))} size={40} />
      <Pill x={960} y={96} t="IT NEEDS STICKY, REFINED CARBS" p={pop(now, T13.needs) * (1 - ease(now, T13.factory - 0.2, T13.factory))} size={38} />
      <Pill x={960} y={96} t="→ AN ACID FACTORY" p={pop(now, T13.factory)} size={44} fill={RED_BG} c={RED} />
    </Screen>
  );
};

// ================================================================== D · CAVE: the Paleolithic menu, three things, the farming assumption
const CARDS = [2150, 2500, 2850] as const;
export const CAVE_KEYS: readonly CamKey[] = [
  [XC1, 1.7, H_MOUTH.x, 380],
  [XC1 + 0.4, 1.7, H_MOUTH.x, 380],
  [T13.roots - 0.2, 1.2, 1650, 470],
  [T13.three + 0.4, 1.2, 1650, 470],
  [T13.t1 - 0.9, 1.0, 2100, 540],
  [T13.t1 - 0.1, 1.15, CARDS[1], 450],
  [T13.historians - 0.2, 1.15, CARDS[1], 450],
  [T13.historians + 0.6, 1.0, 2850, 500],
  [T13.historians + 1.4, 1.3, 3140, 380],
  [ACT13_END + 1, 1.3, 3140, 380],
];
export const Cave13: React.FC<{ readonly now: number }> = ({ now }) => {
  const menu = [
    { t: T13.roots, s: "WILD ROOTS", x: 1720 },
    { t: T13.game, s: "LEAN GAME", x: 1960 },
    { t: T13.nuts, s: "NUTS", x: 2200 },
    { t: T13.leafy, s: "LEAFY PLANTS", x: 2440 },
  ];
  const menuOut = 1 - ease(now, T13.t1 - 1.0, T13.t1 - 0.6);
  const chew = now > T13.paleo && now < T13.t1 ? Math.abs(Math.sin(now * 8)) : 0;
  const farm = ease(now, T13.historians + 0.6, T13.historians + 1.2) * (1 - ease(now, T13.y2014, T13.y2014 + 0.5));
  const photo = pop(now, T13.y2014 + 0.2);
  const cards = [
    { t: T13.t1, n: "①", s: "FEW SIMPLE SUGARS" },
    { t: T13.t2, n: "②", s: "A NATURAL SCRUB BRUSH" },
    { t: T13.t3, n: "③", s: "WAVES OF SALIVA" },
  ];
  const root = (
    <g>
      <path d="M -10 -30 Q 6 0 -4 34 Q 10 10 14 -26 Z" fill="#a06a3c" stroke={INK} strokeWidth={2} />
    </g>
  );
  return (
    <>
      <SafeShot now={now} keys={CAVE_KEYS} worldW={CAVE_W} shot="cave13">
        <TaforaltCave>
          <HunterGatherer x={HUNTER.x} y={FEET} scale={HUNTER.s} facing={1} expression="happy" hold={root} holdSpan={16} />
          {chew > 0.01 && <path d={`M ${H_MOUTH.x - 20} ${H_MOUTH.y + 6 + chew * 5} L ${H_MOUTH.x + 20} ${H_MOUTH.y + 6 + chew * 5}`} stroke={INK} strokeWidth={3} />}
          {/* the Paleolithic menu */}
          {menu.map((m) => {
            const p = pop(now, m.t);
            return p <= 0.01 ? null : (
              <g key={m.s} transform={`translate(${m.x} 270) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6) * menuOut}>
                <rect x={-110} y={-90} width={220} height={190} rx={18} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
                {m.s === "WILD ROOTS" && <path d="M -30 -60 Q 10 -20 -10 40 Q 20 0 30 -56 Z" fill="#a06a3c" stroke={INK} strokeWidth={2.4} />}
                {m.s === "LEAN GAME" && (
                  <g {...O} strokeWidth={2.4}>
                    <ellipse cx={-10} cy={-14} rx={46} ry={34} fill="#b5523b" />
                    <path d="M 26 4 L 56 34" stroke="#f3ece0" strokeWidth={12} />
                  </g>
                )}
                {m.s === "NUTS" && (
                  <g>
                    <Acorn x={-30} y={-20} s={0.8} />
                    <Acorn x={30} y={-16} s={0.8} />
                  </g>
                )}
                {m.s === "LEAFY PLANTS" && <path d="M 0 40 Q -60 -10 0 -66 Q 60 -10 0 40 Z M 0 40 L 0 -50" fill="#6fb07f" stroke={INK} strokeWidth={2.4} />}
                <T x={0} y={74} t={m.s} size={26} c={PAL.navy} />
              </g>
            );
          })}
          {/* three things at once */}
          {cards.map((c, i) => {
            const p = pop(now, c.t);
            const x = CARDS[i];
            return p <= 0.01 ? null : (
              <g key={c.s} transform={`translate(${x} 330) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6) * (1 - ease(now, T13.historians + 0.4, T13.historians + 0.9))}>
                <rect x={-160} y={-150} width={320} height={300} rx={22} fill={PAL.paper} stroke={INK} strokeWidth={2.8} />
                <T x={0} y={-100} t={c.n} size={44} c="#8a5a00" />
                {i === 0 && (
                  <g>
                    <rect x={-30} y={-50} width={60} height={60} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2.4} />
                    <rect x={-90} y={40} width={180} height={22} rx={8} fill="#eef2f6" stroke={INK} strokeWidth={2} />
                    <rect x={-90} y={40} width={30} height={22} rx={8} fill="#2a6fb8" stroke="none" />
                  </g>
                )}
                {i === 1 && (
                  <g>
                    <path d="M -50 40 L -50 -20 Q -50 -50 -20 -50 L 20 -50 Q 50 -50 50 -20 L 50 40 Z" fill="#f6efdd" stroke={INK} strokeWidth={2.4} />
                    <g transform={`translate(${Math.sin(now * 7) * 24} -10) rotate(-20)`}>
                      <path d="M -80 0 Q 0 -14 80 0" stroke="#a06a3c" strokeWidth={14} fill="none" strokeLinecap="round" />
                    </g>
                  </g>
                )}
                {i === 2 && (
                  <g>
                    <path d="M -50 50 L -50 -10 Q -50 -40 -20 -40 L 20 -40 Q 50 -40 50 -10 L 50 50 Z" fill="#f6efdd" stroke={INK} strokeWidth={2.4} />
                    {[0, 1].map((k) => (
                      <path key={k} d={`M -110 ${-10 + k * 40} Q -55 ${-30 + k * 40 + Math.sin(now * 4 + k) * 10} 0 ${-10 + k * 40} Q 55 ${10 + k * 40} 110 ${-10 + k * 40}`} fill="none" stroke="#5aa9e6" strokeWidth={9} strokeLinecap="round" opacity={0.85} />
                    ))}
                  </g>
                )}
                <T x={0} y={118} t={c.s} size={c.s.length > 16 ? 24 : 28} c={PAL.navy} />
              </g>
            );
          })}
          {/* the wall frame: the farming assumption → the real Grotte des Pigeons */}
          {farm > 0.01 && (
            <g opacity={farm}>
              <rect x={CAVE_FRAME.x} y={CAVE_FRAME.y} width={CAVE_FRAME.w} height={CAVE_FRAME.h} fill="#cfe8f6" stroke="none" />
              <rect x={CAVE_FRAME.x} y={CAVE_FRAME.y + 220} width={CAVE_FRAME.w} height={100} fill="#e9c46a" stroke="none" />
              <circle cx={CAVE_FRAME.x + 370} cy={CAVE_FRAME.y + 70} r={34} fill="#ffd23f" stroke={INK} strokeWidth={2} />
              {[
                { t: T13.wheat, x: 80, c: "#d9a63a" },
                { t: T13.barley, x: 200, c: "#c4a15a" },
                { t: T13.corn, x: 320, c: "#f2c94c" },
              ].map((s) => (
                <g key={s.x} opacity={ease(now, s.t - 0.1, s.t + 0.3)}>
                  <path d={`M ${CAVE_FRAME.x + s.x} ${CAVE_FRAME.y + 300} L ${CAVE_FRAME.x + s.x} ${CAVE_FRAME.y + 140}`} stroke="#6f8f3a" strokeWidth={6} />
                  <ellipse cx={CAVE_FRAME.x + s.x} cy={CAVE_FRAME.y + 140} rx={16} ry={44} fill={s.c} stroke={INK} strokeWidth={2} />
                </g>
              ))}
              <T x={CAVE.frame} y={CAVE_FRAME.y + 50} t="FARMING" size={40} c={PAL.navy} />
            </g>
          )}
          <Framed item={ARCHIVE.taforaltCave} x={CAVE.frame} y={CAVE_FRAME.y + CAVE_FRAME.h / 2} w={CAVE_FRAME.w - 20} h={CAVE_FRAME.h - 20} p={photo} t={(now - T13.y2014) / 6} label="GROTTE DES PIGEONS (REAL)" />
        </TaforaltCave>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="A PALEOLITHIC HUNTER-GATHERER" p={pop(now, XC1 - 0.1) * (1 - ease(now, T13.three - 0.2, T13.three))} size={40} />
        <Pill x={960} y={96} t="THREE THINGS AT ONCE" p={pop(now, T13.three) * (1 - ease(now, T13.historians - 0.2, T13.historians))} size={42} />
        <Pill x={960} y={1000} t="NOTHING FOR ACID-MAKERS TO BINGE ON" p={pop(now, T13.sugars + 0.4) * (1 - ease(now, T13.t2 - 0.2, T13.t2))} size={34} />
        <Pill x={960} y={1000} t="WIPING SOFT BIOFILM OFF ALL DAY" p={pop(now, T13.wiping) * (1 - ease(now, T13.t3 - 0.2, T13.t3))} size={34} />
        <Pill x={960} y={1000} t="ALKALINE, MINERAL-RICH: WASH + REPAIR" p={pop(now, T13.saliva) * (1 - ease(now, T13.historians - 0.2, T13.historians))} size={34} fill="#dff1fb" c="#1f5f8b" />
        <Pill x={960} y={96} t="THE OLD IDEA: CAVITIES CAME WITH FARMING" p={pop(now, T13.farming) * (1 - ease(now, T13.y2014 - 0.2, T13.y2014))} size={36} />
        <Pill x={960} y={1000} t="~10,000 YEARS AGO" p={pop(now, T13.tenK) * (1 - ease(now, T13.y2014 - 0.2, T13.y2014))} size={38} />
        <Pill x={960} y={96} t="2014 · LOUISE HUMPHREY + TEAM" p={pop(now, T13.humphrey)} size={40} fill="#fff6c8" c="#8a5a00" />
        <SrcChip x={960} y={1000} t="HUMPHREY ET AL. · PNAS · 2014 · TAFORALT, MOROCCO" p={pop(now, T13.cave)} />
      </Screen>
    </>
  );
};

const SKULL_GATE = gateCircle(LAB_KEYS, XA0, LAB_W, SKULL.x, SKULL.y, 70);
const FUEL_GATE = gateRect(HALL_KEYS, XB0, MUSEUM_W, F[4].x, F[4].y, F[4].w, F[4].h);
const MOUTH_GATE = gateCircle(CAVE_KEYS, XC1, CAVE_W, H_MOUTH.x, H_MOUTH.y + 6, 30);
export const ACT13_SCENES = [
  mkScene("A13-Lab", a0, XA0, Lab12),
  crossScene("A13-X-Skull", XA0, XA1, { outer: Lab12, inner: Hall, portal: SKULL_GATE, rim: "#2f3245", flash: "#fff6e3", innerBg: "#f4ede0", lines: true }),
  mkScene("A13-Hall", XA1, XB0, Hall),
  crossScene("A13-X-Fuel", XB0, XB1, { outer: Hall, inner: Factory, portal: FUEL_GATE, innerBg: "#fde7ef" }),
  mkScene("A13-Factory", XB1, XC0, Factory),
  crossScene("A13-X-Mouth", XC0, XC1, { outer: Cave13, inner: Factory, reverse: true, portal: MOUTH_GATE, flash: "#ffffff", innerBg: "#fde7ef", lines: true }),
  mkScene("A13-Cave", XC1, ACT13_END, Cave13),
];

export const ACT13_SFX: SfxCue[] = [
  cue(XA0 + 0.05, "whoosh"),
  cue(T13.skulls, "camera-shutter"),
  cue(T13.years, "pop-small"),
  cue(T13.two, "pop"),
  cue(T13.first + 0.2, "whoosh-soft"),
  cue(T13.worn, "stone-grind", 0.5),
  cue(T13.gritty, "pop-small"),
  cue(T13.tools, "click"),
  cue(T13.second, "whoosh-soft"),
  cue(T13.wide, "pop-small"),
  cue(T13.free, "ding"),
  cue(T13.immune, "whoosh-soft"),
  cue(T13.notAll, "pop"),
  cue(T13.fuel, "sparkle-twinkle"),
  cue(XB0 + 0.05, "whoosh"),
  cue(T13.acidProd, "camera-shutter"),
  cue(T13.thinAir + 0.3, "pop-small"),
  cue(T13.sucrose, "pop"),
  cue(T13.flour, "pop"),
  cue(T13.drinks, "pop"),
  cue(T13.snacks, "pop"),
  cue(T13.factory, "drip"),
  cue(XC0 + 0.05, "whoosh-soft"),
  cue(T13.roots, "pop-small"),
  cue(T13.game, "pop-small"),
  cue(T13.nuts, "pop-small"),
  cue(T13.leafy, "pop-small"),
  cue(T13.three, "ding"),
  cue(T13.t1, "pop"),
  cue(T13.t2, "pop"),
  cue(T13.scrub, "swipe"),
  cue(T13.t3, "pop"),
  cue(T13.saliva, "drip"),
  cue(T13.historians + 0.1, "whoosh-soft"),
  cue(T13.wheat, "pop-small"),
  cue(T13.barley, "pop-small"),
  cue(T13.corn, "pop-small"),
  cue(T13.y2014, "camera-shutter"),
  cue(T13.humphrey, "marker"),
  cue(T13.cave, "click"),
];
