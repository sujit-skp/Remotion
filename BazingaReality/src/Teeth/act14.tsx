// Story 15 v2 · ACT 14 (Part 14): "These people lived between 15,000 and 13,700 years ago…" → "…not the way commercials show
// them." (Claude, 2026-12-01). Gateway-travel style (no sideways slides):
//  A  CAVE (continues Part 13: the real Grotte des Pigeons photo in the wall frame) → dive into the photo → the same cave,
//     15,000–13,700 years ago: hunter-gatherers, before farming · adult skulls on the shelf: 51.2 % of teeth with severe
//     cavities (100-tooth grid) ≈ modern soda + candy diets · why? charred layers: acorns + pine nuts (real photos),
//     ground and cooked into a sticky paste → dive into the paste pot →
//  B  THE MOUTH'S BALANCE: tough, low-sugar food ↔ soft, sticky starch — the scale tips, peaceful microbes → an
//     acid-spewing engine of decay → pull back: it was on Hopkins' billboard →
//  C  AD AGENCY (Part 2's set) with Claude Hopkins: not a trick for no reason · the 1920s sugar flood (sugar, white
//     bread, snacks) · not vanity → an EVOLUTIONARY PATCH: a two-minute peace treaty, ancient enamel vs a modern kitchen
//     → dive into the billboard's tooth →
//  D  GUMLINE (Mouth world): not crumbs ✗, not stains ✗ → a living, acid-making biofilm trying to calcify · three tiny
//     mistakes → pull back out of Owen's mouth →
//  E  BATHROOM (night): Owen with his toothbrush · two minutes that work the way biology requires, not the commercials.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT13_END, CAVE_KEYS, Cave13 } from "./act13";
import { ARCHIVE } from "./archive";
import { Framed, Pill, RED, RED_BG, Screen, SrcChip } from "./lib/actui";
import { cue, mid } from "./lib/cards";
import { CAST_S, Hopkins, HunterGatherer, INK, NameTag, O, Owen, PAL } from "./lib/cast";
import { NoSign, T } from "./lib/home";
import { Mark, clamp01, ease, lerp, pop } from "./lib/kit";
import { Cocci, Mutans } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Acorn, Skull, Stopwatch, Toothbrush } from "./lib/props";
import { ChipsBag } from "./lib/part3";
import { Inset, mkScene } from "./lib/scene";
import { AD, AD_FRAMES, AD_W, AdAgency, BATH_W, BathroomClose, CAVE, CAVE_FRAME, CAVE_W, MOUTH, MOUTH_W, MouthWorld, TaforaltCave } from "./lib/sets";
import { crossScene, gateCircle, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT13_END;
export const T14 = {
  lived: at("These people lived", a0),
  y15k: at("15 000", a0),
  before: at("before agriculture", a0),
  still: at("still hunter gatherers", a0),
  examined: at("researchers examined", a0),
  stunned: at("were stunned", a0),
  pct: at("fifty one point two percent", a0),
  riddled: at("riddled with severe cavities", a0),
  rival: at("a rate rivaling", a0),
  soda: at("drinking soda", a0),
  candy: at("eating candy", a0),
  why: at("Why", at("eating candy", a0)),
  skeletons: at("next to the skeletons", a0),
  charred: at("charred remains", a0),
  acorns: at("wild acorns", a0),
  pine: at("pine nuts", a0),
  harvest: at("systematically harvest", a0),
  grind: at("grind", at("systematically harvest", a0)),
  cook: at("and cook", a0),
  paste: at("carbohydrate rich paste", a0),
  pasteEnd: endOf("carbohydrate rich paste", a0),
  moment: at("The moment humans switched", a0),
  tough: at("tough low sugar foods", a0),
  soft: at("soft sticky fermentable starches", a0),
  flipped: at("microbiome flipped", a0),
  peaceful: at("peaceful balance", a0),
  engine: at("acid spewing engine", a0),
  engineEnd: endOf("engine of decay", a0),
  truth: at("the real truth", a0),
  hopkins: at("Claude Hopkins", a0),
  trick: at("trick humanity", a0),
  market: at("market a habit", a0),
  exact: at("exact moment in history", a0),
  sugar: at("refined sugar", a0),
  bread: at("white bread", a0),
  snacks: at("processed snacks", a0),
  flooding: at("flooding the human diet", a0),
  vanity: at("obsession with vanity", a0),
  patch: at("evolutionary patch", a0),
  treaty: at("two minute mechanical peace treaty", a0),
  ancient: at("ancient enamel", a0),
  kitchen: at("modern kitchen", a0),
  kitchenEnd: endOf("modern kitchen", a0),
  understand: at("once you understand", a0),
  crumbs: at("food crumbs", a0),
  stains: at("yellow stains", a0),
  living: at("a living acid producing biofilm", a0),
  calcify: at("calcify along your gumline", a0),
  realize: at("you realize something surprising", a0),
  twice: at("brush twice a day", a0),
  three: at("three tiny mistakes", a0),
  worst: at("worst bacteria untouched", a0),
  madeIt: at("made it this far", a0),
  giving: at("not giving up your toothbrush", a0),
  twoMin: at("those two minutes before bed", a0),
  biology: at("the way biology requires", a0),
  commercials: at("the way commercials show them", a0),
};
export const ACT14_END = mid("commercials show them", "First spit", a0);

// gateways
const XA0 = a0 + 0.1; // dive into the Grotte des Pigeons photo → the cave, 15,000 years ago
const XA1 = XA0 + 1.15;
const XB0 = T14.pasteEnd + 0.1; // dive into the paste pot → the mouth's balance
const XB1 = XB0 + 1.1;
const XC0 = T14.engineEnd + 0.1; // pull back: the balance was on Hopkins' billboard
const XC1 = XC0 + 1.2;
const XD0 = T14.understand - 0.35; // dive into the billboard tooth → gumline
const XD1 = XD0 + 1.1;
const XE0 = T14.madeIt - 0.35; // pull back out of Owen's mouth → bathroom
const XE1 = XE0 + 1.2;

// ================================================================== A · CAVE, 15,000 years ago
const POT = { x: CAVE.fire, y: FEET - 200 } as const;
const PAST_KEYS: readonly CamKey[] = [
  [XA1, 1.0, 1400, 540],
  [T14.examined - 0.3, 1.0, 1400, 540],
  [T14.examined + 0.6, 1.0, 2400, 520],
  [T14.examined + 1.4, 1.15, 2930, 440],
  [T14.why - 0.2, 1.15, 2930, 440],
  [T14.why + 0.6, 1.0, 2300, 520],
  [T14.why + 1.4, 1.2, 1880, 520],
  [XB0, 1.2, 1880, 520],
];
const SHELF_Y = 540;
const Past: React.FC<{ readonly now: number }> = ({ now }) => {
  const cav = ease(now, T14.riddled, T14.riddled + 1.0);
  const grid = ease(now, T14.pct - 0.2, T14.pct + 1.4) * (1 - ease(now, T14.why + 0.2, T14.why + 0.7));
  const layers = ease(now, T14.charred - 0.2, T14.charred + 0.8);
  const grindK = now > T14.grind - 0.2 && now < T14.paste + 1 ? Math.sin(now * 8) : 0;
  const paste = ease(now, T14.cook, T14.paste + 0.6);
  return (
    <>
      <SafeShot now={now} keys={PAST_KEYS} worldW={CAVE_W} shot="past14">
        <TaforaltCave>
          {/* charred layers in the cave floor */}
          {layers > 0.01 &&
            [0, 1, 2].map((i) => (
              <rect key={i} x={1250} y={FEET - 6 + i * 26} width={lerp(0, 1700, layers)} height={14} rx={6} fill={i === 1 ? "#4a3626" : "#2f241c"} stroke="none" opacity={0.85} />
            ))}
          {/* the group: a man by the fire, a woman grinding acorns at the stone */}
          <HunterGatherer x={1330} y={FEET} scale={CAST_S} facing={1} expression="neutral" />
          <HunterGatherer x={1880} y={FEET} scale={CAST_S} facing={1} variant="woman" expression="neutral" rightArm={grindK ? 48 + 14 * grindK : undefined} />
          {now > T14.acorns - 0.2 && (
            <g opacity={ease(now, T14.acorns - 0.2, T14.acorns + 0.3)}>
              {[-60, -10, 40].map((dx) => (
                <Acorn key={dx} x={CAVE.rock + dx} y={FEET - 100} s={0.7} />
              ))}
            </g>
          )}
          {/* the real acorns + pine nuts, framed on the cave wall above the shelf (clear of every head) */}
          <Framed item={ARCHIVE.acornsQuercus} x={2250} y={290} w={260} h={174} p={pop(now, T14.acorns) * (1 - ease(now, T14.pine + 0.7, T14.pine + 1.0))} t={(now - T14.acorns) / 5} label="WILD ACORNS (REAL)" />
          <Framed item={ARCHIVE.pineNuts} x={2250} y={290} w={260} h={180} p={pop(now, T14.pine + 1.0) * (1 - ease(now, XB0 - 0.3, XB0))} t={(now - T14.pine) / 5} label="PINE NUTS (REAL)" />
          {/* the paste pot on the fire (gateway) */}
          <g {...O} strokeWidth={2.6}>
            <path d={`M ${POT.x - 70} ${POT.y - 40} Q ${POT.x - 76} ${POT.y + 50} ${POT.x} ${POT.y + 56} Q ${POT.x + 76} ${POT.y + 50} ${POT.x + 70} ${POT.y - 40} Z`} fill="#7a5a3c" />
            <ellipse cx={POT.x} cy={POT.y - 40} rx={70} ry={16} fill={paste > 0.1 ? "#c89b5a" : "#5c4430"} />
            {paste > 0.1 &&
              [0, 1, 2].map((i) => <circle key={i} cx={POT.x - 30 + i * 30} cy={POT.y - 44 - Math.abs(Math.sin(now * 3 + i)) * 10} r={7} fill="#d8b070" strokeWidth={1.4} />)}
          </g>
          {/* adult skulls on the shelf */}
          {[CAVE.shelf - 160, CAVE.shelf, CAVE.shelf + 160].map((x, i) => (
            <g key={x}>
              <Skull x={x} y={SHELF_Y - 70} s={1.1} />
              {cav > 0.01 && [-14, 6, 18].map((dx, k) => <circle key={k} cx={x + dx} cy={SHELF_Y - 70 + 62 + (k % 2) * 3} r={4 * clamp01(cav * 2 - i * 0.3)} fill="#3a2a20" stroke="none" />)}
            </g>
          ))}
          {/* 51.2 %: a 100-tooth grid on the wall */}
          {grid > 0.01 && (
            <g>
              <T x={2300} y={300} t="51.2%" size={88} c={RED} o={ease(now, T14.pct, T14.pct + 0.4) * clamp01(grid * 3)} />
              <T x={2300} y={350} t="OF THEIR TEETH" size={30} c={PAL.navy} o={ease(now, T14.pct + 0.3, T14.pct + 0.7) * clamp01(grid * 3)} />
              {Array.from({ length: 100 }, (_, i) => (
                <rect key={i} x={2560 + (i % 10) * 24} y={180 + Math.floor(i / 10) * 24} width={18} height={18} rx={4} fill={i < 51 && grid * 100 > i ? "#5a3a22" : "#ffffff"} stroke={INK} strokeWidth={1.2} opacity={clamp01(grid * 3)} />
              ))}
            </g>
          )}
          {/* the wall frame: ≈ modern soda + candy */}
          {now > T14.rival - 0.2 && (
            <g opacity={ease(now, T14.rival - 0.2, T14.rival + 0.3) * (1 - ease(now, T14.why + 0.4, T14.why + 0.9))}>
              <rect x={CAVE_FRAME.x} y={CAVE_FRAME.y} width={CAVE_FRAME.w} height={CAVE_FRAME.h} fill="#fff6e3" stroke="none" />
              <T x={CAVE.frame} y={CAVE_FRAME.y + 60} t="≈ MODERN DIETS" size={38} c={PAL.navy} />
              <g opacity={ease(now, T14.soda - 0.1, T14.soda + 0.3)} {...O} strokeWidth={2.6}>
                <path d={`M ${CAVE.frame - 130} ${CAVE_FRAME.y + 120} L ${CAVE.frame - 50} ${CAVE_FRAME.y + 120} L ${CAVE.frame - 60} ${CAVE_FRAME.y + 250} L ${CAVE.frame - 120} ${CAVE_FRAME.y + 250} Z`} fill="#e05a5a" />
                <T x={CAVE.frame - 90} y={CAVE_FRAME.y + 290} t="SODA" size={26} c={PAL.navy} />
              </g>
              <g opacity={ease(now, T14.candy - 0.1, T14.candy + 0.3)} {...O} strokeWidth={2.6}>
                <circle cx={CAVE.frame + 90} cy={CAVE_FRAME.y + 185} r={44} fill="#f29aa7" />
                <path d={`M ${CAVE.frame + 46} ${CAVE_FRAME.y + 185} L ${CAVE.frame + 16} ${CAVE_FRAME.y + 160} L ${CAVE.frame + 16} ${CAVE_FRAME.y + 210} Z M ${CAVE.frame + 134} ${CAVE_FRAME.y + 185} L ${CAVE.frame + 164} ${CAVE_FRAME.y + 160} L ${CAVE.frame + 164} ${CAVE_FRAME.y + 210} Z`} fill="#f29aa7" />
                <T x={CAVE.frame + 90} y={CAVE_FRAME.y + 290} t="CANDY" size={26} c={PAL.navy} />
              </g>
            </g>
          )}
        </TaforaltCave>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="15,000–13,700 YEARS AGO" p={pop(now, T14.y15k) * (1 - ease(now, T14.examined - 0.2, T14.examined))} size={42} fill="#fff6c8" c="#8a5a00" />
        <Pill x={960} y={1000} t="BEFORE FARMING EVEN EXISTED" p={pop(now, T14.before) * (1 - ease(now, T14.still - 0.2, T14.still))} size={38} />
        <Pill x={960} y={1000} t="STILL HUNTER-GATHERERS" p={pop(now, T14.still) * (1 - ease(now, T14.examined - 0.2, T14.examined))} size={38} />
        <Pill x={960} y={96} t="THE ADULT SKULLS" p={pop(now, T14.examined + 0.4) * (1 - ease(now, T14.pct - 0.2, T14.pct))} size={42} />
        <Pill x={960} y={96} t="SEVERE CAVITIES" p={pop(now, T14.riddled) * (1 - ease(now, T14.why - 0.2, T14.why))} size={44} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="WHY?" p={pop(now, T14.why) * (1 - ease(now, T14.charred - 0.2, T14.charred))} size={50} />
        <Pill x={960} y={96} t="CHARRED LAYERS NEXT TO THE SKELETONS" p={pop(now, T14.charred) * (1 - ease(now, T14.harvest - 0.2, T14.harvest))} size={36} />
        <Pill x={960} y={96} t="HARVEST · GRIND · COOK" p={pop(now, T14.harvest) * (1 - ease(now, T14.paste - 0.2, T14.paste))} size={42} />
        <Pill x={960} y={96} t="A STICKY, CARB-RICH PASTE" p={pop(now, T14.paste) * (1 - ease(now, XB0, XB0 + 0.3))} size={42} fill="#fff6c8" c="#8a5a00" />
        <SrcChip x={960} y={1010} t="HUMPHREY ET AL. · PNAS · 2014" p={pop(now, T14.pct) * (1 - ease(now, T14.why - 0.2, T14.why))} />
      </Screen>
    </>
  );
};

// ================================================================== B · THE MOUTH'S BALANCE
const Balance: React.FC<{ readonly now: number }> = ({ now }) => {
  const tip = ease(now, T14.soft, T14.flipped + 0.8);
  const ang = lerp(-12, 14, tip);
  const angry = ease(now, T14.engine - 0.4, T14.engine + 0.4);
  const L0 = { x: 960 - 380 * Math.cos((ang * Math.PI) / 180), y: 520 - 380 * Math.sin((ang * Math.PI) / 180) };
  const R0 = { x: 960 + 380 * Math.cos((ang * Math.PI) / 180), y: 520 + 380 * Math.sin((ang * Math.PI) / 180) };
  return (
    <Screen>
      <rect x={-20} y={-20} width={1960} height={1120} fill="#f3eefb" />
      {/* the scale */}
      <g {...O} strokeWidth={3}>
        <path d="M 960 520 L 900 900 L 1020 900 Z" fill="#c8b38a" />
        <path d={`M ${L0.x} ${L0.y} L ${R0.x} ${R0.y}`} stroke={INK} strokeWidth={14} />
        <circle cx={960} cy={520} r={18} fill={PAL.mustard} />
        {[L0, R0].map((pt, i) => (
          <g key={i}>
            <path d={`M ${pt.x} ${pt.y} L ${pt.x - 110} ${pt.y + 120} M ${pt.x} ${pt.y} L ${pt.x + 110} ${pt.y + 120}`} stroke="#8a8f99" strokeWidth={4} fill="none" />
            <path d={`M ${pt.x - 150} ${pt.y + 120} Q ${pt.x} ${pt.y + 190} ${pt.x + 150} ${pt.y + 120} Z`} fill={i ? "#f2c48c" : "#b7d7a8"} />
          </g>
        ))}
      </g>
      {/* left pan: tough, low-sugar food; right pan: soft, sticky starch */}
      <g opacity={ease(now, T14.tough - 0.2, T14.tough + 0.3)}>
        <path transform={`translate(${L0.x - 40} ${L0.y + 100})`} d="M -30 -40 Q 10 0 -10 40 Q 20 0 30 -36 Z" fill="#a06a3c" stroke={INK} strokeWidth={2.4} />
        <path transform={`translate(${L0.x + 40} ${L0.y + 100})`} d="M 0 30 Q -40 0 0 -40 Q 40 0 0 30 Z" fill="#6fb07f" stroke={INK} strokeWidth={2.4} />
        <T x={L0.x} y={L0.y + 250} t="TOUGH, LOW-SUGAR" size={32} c="#3f7a4a" />
      </g>
      <g opacity={ease(now, T14.soft - 0.2, T14.soft + 0.3)}>
        <ellipse cx={R0.x} cy={R0.y + 96} rx={90} ry={34} fill="#d8b070" stroke={INK} strokeWidth={2.4} />
        <T x={R0.x} y={R0.y + 250} t="SOFT, STICKY STARCH" size={32} c="#b2492a" />
      </g>
      {/* the microbes: calm cocci → an acid-spewing army */}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <Cocci x={300 + i * 260} y={180 + (i % 2) * 40} s={0.6} now={now} facing={i % 2 ? -1 : 1} opacity={1 - angry} />
          <Mutans x={300 + i * 260} y={180 + (i % 2) * 40} s={0.7} now={now} facing={i % 2 ? -1 : 1} acid={angry} opacity={angry} />
        </g>
      ))}
      {angry > 0.3 &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <path key={i} transform={`translate(${300 + i * 260} ${260 + ((now * 140 + i * 40) % 160)})`} d="M 0 -12 Q 8 0 7 6 A 7 7 0 1 1 -7 6 Q -8 0 0 -12 Z" fill="#c6e86a" stroke={INK} strokeWidth={1.6} opacity={angry} />
        ))}
      <Pill x={960} y={1010} t="PEACEFUL BALANCE" p={pop(now, XB1 - 0.1) * (1 - ease(now, T14.engine - 0.3, T14.engine))} size={40} fill="#e3f4e6" c="#3f7a4a" />
      <Pill x={960} y={1010} t="AN ACID-SPEWING ENGINE OF DECAY" p={pop(now, T14.engine)} size={40} fill={RED_BG} c={RED} />
    </Screen>
  );
};

// ================================================================== C · AD AGENCY: Hopkins + the evolutionary patch
const BB = AD_FRAMES.billboard;
const BBX = AD.billboard;
const TOOTH = { x: BBX - 200, y: BB.y + 330 } as const; // the patched tooth on the billboard (gateway → gumline)
const AD_KEYS: readonly CamKey[] = [
  [XC1, 1.15, 2950, 440],
  [XD0, 1.15, 2950, 440],
];
const Ad14: React.FC<{ readonly now: number }> = ({ now }) => {
  const balanceO = 1 - ease(now, XC1 + 0.3, XC1 + 0.8);
  const flood = ease(now, T14.sugar - 0.2, T14.flooding + 1.0) * (1 - ease(now, T14.vanity - 0.3, T14.vanity));
  const vanity = ease(now, T14.vanity - 0.1, T14.vanity + 0.3) * (1 - ease(now, T14.patch - 0.3, T14.patch));
  const patch = ease(now, T14.patch - 0.1, T14.patch + 0.4);
  const items = [
    { t: T14.sugar, s: "SUGAR", x: BBX - 300 },
    { t: T14.bread, s: "WHITE BREAD", x: BBX },
    { t: T14.snacks, s: "SNACKS", x: BBX + 300 },
  ];
  return (
    <>
      <SafeShot now={now} keys={AD_KEYS} worldW={AD_W} shot="ad14">
        <AdAgency>
          {/* the billboard still shows the balance (end of the pull-back), then clears */}
          {balanceO > 0.01 && (
            <Inset x={BB.x} y={BB.y} w={BB.w} h={BB.h} o={balanceO}>
              <Balance now={XC0} />
            </Inset>
          )}
          <T x={BBX} y={BB.y + 70} t="THE REAL TRUTH" size={52} c={PAL.navy} o={ease(now, T14.truth, T14.truth + 0.4) * (1 - ease(now, T14.market - 0.3, T14.market))} />
          {now > T14.trick - 0.1 && now < T14.market + 0.1 && (
            <g opacity={ease(now, T14.trick - 0.1, T14.trick + 0.3) * (1 - ease(now, T14.market - 0.3, T14.market))}>
              <T x={BBX} y={BB.y + 280} t="NOT A TRICK" size={64} c={RED} />
              <T x={BBX} y={BB.y + 350} t="FOR NO REASON" size={40} c={PAL.navy} />
            </g>
          )}
          {/* the 1920s sugar flood */}
          {flood > 0.01 && (
            <g opacity={clamp01(flood * 3)}>
              <T x={BBX} y={BB.y + 70} t="1920s: THE DIET CHANGES" size={46} c={PAL.navy} />
              <path d={`M ${BB.x} ${BB.y + BB.h} L ${BB.x} ${BB.y + BB.h - 200 * flood + Math.sin(now * 3) * 10} Q ${BBX - 240} ${BB.y + BB.h - 230 * flood} ${BBX} ${BB.y + BB.h - 200 * flood} Q ${BBX + 240} ${BB.y + BB.h - 170 * flood} ${BB.x + BB.w} ${BB.y + BB.h - 200 * flood} L ${BB.x + BB.w} ${BB.y + BB.h} Z`} fill="#f6e3b0" stroke={INK} strokeWidth={2.4} />
              {items.map((it) => {
                const p = pop(now, it.t);
                return p <= 0.01 ? null : (
                  <g key={it.s} transform={`translate(${it.x} ${BB.y + 260}) scale(${Math.min(1.06, p)})`} opacity={clamp01(p * 1.6)}>
                    {it.s === "SUGAR" && (
                      <g {...O} strokeWidth={2.4}>
                        <rect x={-46} y={-50} width={44} height={44} rx={6} fill="#ffffff" />
                        <rect x={4} y={-40} width={44} height={44} rx={6} fill="#ffffff" />
                      </g>
                    )}
                    {it.s === "WHITE BREAD" && <path d="M -60 20 L -60 -30 Q -60 -66 0 -66 Q 60 -66 60 -30 L 60 20 Z" fill="#f8ecd0" stroke={INK} strokeWidth={2.6} />}
                    {it.s === "SNACKS" && <ChipsBag x={0} y={-24} s={1} />}
                    <T x={0} y={70} t={it.s} size={30} c={PAL.navy} />
                  </g>
                );
              })}
            </g>
          )}
          {/* not vanity */}
          {vanity > 0.01 && (
            <g opacity={vanity}>
              <T x={BBX} y={BB.y + 70} t="NOT VANITY" size={52} c={PAL.navy} />
              <ellipse cx={BBX} cy={BB.y + 300} rx={110} ry={140} fill="#e3f5fc" stroke={INK} strokeWidth={4} />
              <path d={`M ${BBX - 40} ${BB.y + 220} L ${BBX + 10} ${BB.y + 170} M ${BBX - 10} ${BB.y + 250} L ${BBX + 40} ${BB.y + 200}`} stroke="#ffffff" strokeWidth={10} />
              <NoSign x={BBX} y={BB.y + 300} r={170} p={pop(now, T14.vanity + 0.3)} />
            </g>
          )}
          {/* the evolutionary patch */}
          {patch > 0.01 && (
            <g opacity={patch}>
              <T x={BBX} y={BB.y + 70} t="AN EVOLUTIONARY PATCH" size={50} c="#3f7a4a" />
              <g transform={`translate(${TOOTH.x} ${TOOTH.y})`} {...O} strokeWidth={3}>
                <path d="M -80 -100 Q -86 -160 -40 -160 Q 0 -140 40 -160 Q 86 -160 80 -100 L 70 20 L 44 150 L 16 150 L 4 40 L -4 40 L -16 150 L -44 150 L -70 20 Z" fill="#ffffff" />
                <g transform="rotate(-24)">
                  <rect x={-90} y={-60} width={180} height={56} rx={22} fill="#f2c48c" />
                  <rect x={-30} y={-52} width={60} height={40} rx={6} fill="#f8dcb4" />
                </g>
              </g>
              <g opacity={ease(now, T14.treaty - 0.1, T14.treaty + 0.3)}>
                <Stopwatch x={BBX + 170} y={BB.y + 290} s={1.1} now={now} />
                <T x={BBX + 170} y={BB.y + 430} t="A 2-MINUTE PEACE TREATY" size={30} c={PAL.navy} />
              </g>
              <T x={BBX} y={BB.y + BB.h - 40} t="ANCIENT ENAMEL · MODERN KITCHEN" size={34} c="#8a5a00" o={ease(now, T14.ancient, T14.ancient + 0.4)} />
            </g>
          )}
          <Hopkins x={2420} y={FEET} scale={CAST_S} facing={1} expression={now > T14.patch ? "happy" : "neutral"} />
          <NameTag x={2420} y={190} name="CLAUDE HOPKINS" sub="1920s AD MAN" />
        </AdAgency>
      </SafeShot>
      <Screen>
        <Pill x={960} y={1010} t="MARKETED AT THE EXACT RIGHT MOMENT" p={pop(now, T14.exact) * (1 - ease(now, T14.vanity - 0.3, T14.vanity))} size={34} />
      </Screen>
    </>
  );
};

// ================================================================== D · GUMLINE: what you're really disrupting
const FR = MOUTH.front;
const GUM_KEYS: readonly CamKey[] = [
  [XD1, 1.45, FR, 520],
  [XE0, 1.45, FR, 520],
];
const Gumline: React.FC<{ readonly now: number }> = ({ now }) => {
  const film = ease(now, T14.living - 0.1, T14.living + 0.8);
  const calc = ease(now, T14.calcify, T14.calcify + 0.8);
  const marks = [
    { t: T14.crumbs, s: "FOOD CRUMBS", x: FR - 420 },
    { t: T14.stains, s: "YELLOW STAINS", x: FR + 420 },
  ];
  return (
    <>
      <SafeShot now={now} keys={GUM_KEYS} worldW={MOUTH_W} shot="gum14">
        <MouthWorld pellicle={1} biofilm={film} tartar={calc * 0.6} now={now}>
          {marks.map((m) => {
            const p = pop(now, m.t);
            return p <= 0.01 ? null : (
              <g key={m.s} opacity={clamp01(p * 1.6) * (1 - ease(now, T14.realize - 0.3, T14.realize))}>
                <rect x={m.x - 150} y={240} width={300} height={74} rx={16} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
                <T x={m.x} y={290} t={m.s} size={28} c={PAL.navy} />
                <Mark x={m.x + 170} y={276} kind="cross" r={26} />
              </g>
            );
          })}
          {film > 0.01 && <path d={`M ${FR - 220} 640 Q ${FR} 600 ${FR + 220} 640`} fill="none" stroke="#d8342c" strokeWidth={6} strokeDasharray="14 9" opacity={film * (1 - ease(now, T14.three - 0.3, T14.three))} />}
          {now > T14.three - 0.1 &&
            [0, 1, 2].map((i) => {
              const p = pop(now, T14.three + i * 0.2);
              return p > 0.01 ? (
                <g key={i} transform={`translate(${FR - 200 + i * 200} 340) scale(${Math.min(1.08, p)})`} opacity={clamp01(p * 1.6)}>
                  <circle r={52} fill={PAL.paper} stroke={INK} strokeWidth={3} />
                  <T x={0} y={20} t={`${i + 1}`} size={56} c={RED} />
                </g>
              ) : null;
            })}
        </MouthWorld>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="WHAT YOU’RE REALLY DISRUPTING" p={pop(now, XD1 - 0.1) * (1 - ease(now, T14.living - 0.3, T14.living))} size={40} />
        <Pill x={960} y={96} t="A LIVING, ACID-MAKING BIOFILM" p={pop(now, T14.living) * (1 - ease(now, T14.calcify - 0.2, T14.calcify))} size={40} fill={RED_BG} c={RED} />
        <Pill x={960} y={96} t="TRYING TO TURN TO STONE AT THE GUMLINE" p={pop(now, T14.calcify) * (1 - ease(now, T14.twice - 0.2, T14.twice))} size={36} />
        <Pill x={960} y={96} t="EVEN TWICE-A-DAY BRUSHERS…" p={pop(now, T14.twice) * (1 - ease(now, T14.three - 0.2, T14.three))} size={40} />
        <Pill x={960} y={96} t="THREE TINY MISTAKES" p={pop(now, T14.three)} size={46} fill="#fff6c8" c="#8a5a00" />
        <Pill x={960} y={1010} t="THE WORST BACTERIA LEFT UNTOUCHED" p={pop(now, T14.worst) * (1 - ease(now, XE0, XE0 + 0.3))} size={36} />
      </Screen>
    </>
  );
};

// ================================================================== E · BATHROOM (night)
const OWEN_X = 1150;
export const OWEN_BATH_MOUTH = { x: OWEN_X + 8, y: FEET - 545 } as const;
export const BATH14_KEYS: readonly CamKey[] = [
  [XE1, 1.6, OWEN_X, 380],
  [XE1 + 0.3, 1.6, OWEN_X, 380],
  [T14.giving, 1.15, 1250, 480],
  [ACT14_END + 1, 1.15, 1250, 480],
];
export const Bath14: React.FC<{ readonly now: number }> = ({ now }) => {
  const brush = <Toothbrush x={0} y={0} s={0.55} rot={-10} paste={now > T14.twoMin} />;
  return (
    <>
      <SafeShot now={now} keys={BATH14_KEYS} worldW={BATH_W} shot="bath14">
        <BathroomClose>
          <Owen x={OWEN_X} y={FEET} scale={CAST_S} facing={1} expression={now > T14.giving ? "happy" : "neutral"} teeth="clean" closedSmile hold={brush} holdSpan={20} />
          {now > T14.twoMin - 0.1 && (
            <g opacity={ease(now, T14.twoMin - 0.1, T14.twoMin + 0.3)}>
              <Stopwatch x={1690} y={500} s={1.1} now={now} label="2:00" />
            </g>
          )}
          {now > T14.biology - 0.1 && (
            <g opacity={ease(now, T14.biology - 0.1, T14.biology + 0.3)}>
              <rect x={1525} y={650} width={330} height={70} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={1675} y={698} t="BIOLOGY" size={32} c="#2a6fb8" />
              <Mark x={1815} y={684} kind="tick" r={22} />
            </g>
          )}
          {now > T14.commercials - 0.1 && (
            <g opacity={ease(now, T14.commercials - 0.1, T14.commercials + 0.3)}>
              <rect x={1525} y={750} width={330} height={70} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={1675} y={798} t="COMMERCIALS" size={30} c="#d26a1e" />
              <Mark x={1815} y={784} kind="cross" r={22} />
            </g>
          )}
        </BathroomClose>
      </SafeShot>
      <Screen>
        <Pill x={960} y={96} t="YOU’RE KEEPING THE TOOTHBRUSH" p={pop(now, T14.giving) * (1 - ease(now, T14.twoMin - 0.2, T14.twoMin))} size={40} />
        <Pill x={960} y={96} t="MAKE THE TWO MINUTES WORK" p={pop(now, T14.twoMin)} size={42} fill="#dff1fb" c="#1f5f8b" />
      </Screen>
    </>
  );
};

const PHOTO_GATE = gateRect(CAVE_KEYS, XA0, CAVE_W, CAVE_FRAME.x + 10, CAVE_FRAME.y + 10, CAVE_FRAME.w - 20, CAVE_FRAME.h - 20);
const POT_GATE = gateCircle(PAST_KEYS, XB0, CAVE_W, POT.x, POT.y - 40, 62);
const BOARD_GATE = gateRect(AD_KEYS, XC1, AD_W, BB.x, BB.y, BB.w, BB.h);
const TOOTH_GATE = gateCircle(AD_KEYS, XD0, AD_W, TOOTH.x, TOOTH.y - 40, 70);
const LIPS_GATE = gateCircle(BATH14_KEYS, XE1, BATH_W, OWEN_BATH_MOUTH.x, OWEN_BATH_MOUTH.y + 8, 30);
export const ACT14_SCENES = [
  mkScene("A14-Cave", a0, XA0, Cave13),
  crossScene("A14-X-Photo", XA0, XA1, { outer: Cave13, inner: Past, portal: PHOTO_GATE, innerBg: "#d8bc98" }),
  mkScene("A14-Past", XA1, XB0, Past),
  crossScene("A14-X-Pot", XB0, XB1, { outer: Past, inner: Balance, portal: POT_GATE, rim: "#5c4430", flash: "#fff6e3", innerBg: "#f3eefb", lines: true }),
  mkScene("A14-Balance", XB1, XC0, Balance),
  crossScene("A14-X-Board", XC0, XC1, { outer: Ad14, inner: Balance, reverse: true, portal: BOARD_GATE, flash: null, innerBg: "#f3eefb" }),
  mkScene("A14-Ad", XC1, XD0, Ad14),
  crossScene("A14-X-Tooth", XD0, XD1, { outer: Ad14, inner: Gumline, portal: TOOTH_GATE, rim: "#c8b38a", flash: "#ffffff", innerBg: "#f6c9cf", lines: true }),
  mkScene("A14-Gum", XD1, XE0, Gumline),
  crossScene("A14-X-Lips", XE0, XE1, { outer: Bath14, inner: Gumline, reverse: true, portal: LIPS_GATE, flash: "#ffffff", innerBg: "#f6c9cf", lines: true }),
  mkScene("A14-Bath", XE1, ACT14_END, Bath14),
];

export const ACT14_SFX: SfxCue[] = [
  cue(XA0 + 0.05, "whoosh"),
  cue(T14.y15k, "pop"),
  cue(T14.before, "pop-small"),
  cue(T14.still, "click"),
  cue(T14.examined + 0.1, "whoosh-soft"),
  cue(T14.pct, "ding"),
  cue(T14.riddled, "pop"),
  cue(T14.soda, "pop-small"),
  cue(T14.candy, "pop-small"),
  cue(T14.why, "boing"),
  cue(T14.charred, "swipe"),
  cue(T14.acorns, "camera-shutter"),
  cue(T14.pine, "camera-shutter"),
  cue(T14.grind, "stone-grind", 0.5),
  cue(T14.paste, "drip"),
  cue(XB0 + 0.05, "whoosh"),
  cue(T14.tough, "pop-small"),
  cue(T14.soft, "pop-small"),
  cue(T14.flipped, "swipe"),
  cue(T14.engine, "pop"),
  cue(XC0 + 0.05, "whoosh-soft"),
  cue(T14.hopkins, "marker"),
  cue(T14.trick, "pop"),
  cue(T14.sugar, "pop-small"),
  cue(T14.bread, "pop-small"),
  cue(T14.snacks, "pop-small"),
  cue(T14.flooding, "drip"),
  cue(T14.vanity, "pop"),
  cue(T14.patch, "sparkle-twinkle"),
  cue(T14.treaty, "clock-tick"),
  cue(T14.ancient, "click"),
  cue(XD0 + 0.05, "whoosh"),
  cue(T14.crumbs + 0.2, "pop-small"),
  cue(T14.stains + 0.2, "pop-small"),
  cue(T14.living, "ding"),
  cue(T14.calcify, "stone-grind", 0.4),
  cue(T14.three, "pop"),
  cue(XE0 + 0.05, "whoosh-soft"),
  cue(T14.giving, "pop-small"),
  cue(T14.twoMin, "clock-tick"),
  cue(T14.biology, "ding"),
  cue(T14.commercials, "click"),
];
