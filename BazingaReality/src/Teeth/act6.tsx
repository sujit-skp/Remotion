// Story 15 v2 · ACT 6 (Part 6): "Now the game changes completely." → "…the way you move through the world." (Claude, 2026-12-01)
// Built in the gateway-travel style (user, 2026-12-01): no sideways slides; places change by diving through a prop.
//  A  MOUTH (continues Part 5's last frame at the trench): bacteria slide below the gumline, serum + blood, tongue ✗
//     saliva ✗ drink ✗ → GINGIVITIS (REVERSIBLE) → PERIODONTITIS (real photo) → the paradox: not the bacteria — your
//     own immune system (white cells) → siege → scorched earth: the jawbone drops (real bone-loss X-ray) → distance.
//     Zoom out / in to the molar: acid pits widen into FULL CAVITIES (real photo) → "not silent anymore".
//  B  dive into the cavity → KITCHEN (HOME world): iced water → electric zap in a back molar → something sweet → the
//     30-second ache → chewing on the left side → the wall calendar flips to MONTH 3 → dive into it →
//  C  BATHROOM MIRROR, Month 3: close-up of the teeth in the mirror (dark puffy gums, tartar line, a dark shadow on a
//     premolar) → one glance → the brain → MONTHS 3–9 · DENTAL SHAME. (Part 7 dives through this mirror.)
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, T5 } from "./act5";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, O, Owen, PAL } from "./lib/cast";
import { DayChip, HOME, HOME_W, HomeWorld, NoSign, T, fit, textW } from "./lib/home";
import { BrainSide, clamp01, ease, lerp, pop } from "./lib/kit";
import { Anaerobe, Spirochete, WhiteCell } from "./lib/microbes";
import { FEET } from "./lib/places";
import { Probe } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { Travel, TravelShot, crossScene, gateCircle, travelEnd } from "./lib/travel";
import { SvgImg } from "./lib/ui";
import { CamKey, SafeShot, useSid } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT5_END;
export const T6 = {
  changes: at("Now the game changes", a0),
  oxygen: at("oxygen free pockets", a0),
  below: at("below the gumline", a0),
  serum: at("serum and blood", a0),
  tongue: at("from your tongue", a0),
  saliva: at("your saliva", a0),
  drink: at("anything you drink", a0),
  crossover: at("crossover from reversible", a0),
  perio: at("periodontitis", a0),
  paradox: at("strange paradox", a0),
  jawbone: at("chew away your jawbone", a0),
  immune: at("immune system does", a0),
  siege: at("unwinnable siege", a0),
  scorched: at("scorched earth", a0),
  socket: at("dismantling the socket", a0),
  distance: at("put distance", a0),
  above: at("Meanwhile above the gumline", a0),
  pits: at("acid pits", a0),
  cavities: at("full cavities", a0),
  silent: at("stops being silent", a0),
  silentEnd: endOf("stops being silent", a0),
  iced: at("iced water", a0),
  needle: at("electric needle", a0),
  molar: at("back molar", a0),
  sweet: at("something sweet", a0),
  thirty: at("thirty seconds", a0),
  left: at("left side", a0),
  leftEnd: endOf("left side", a0),
  mirror: at("bathroom mirror", a0),
  month3: at("Month 3", a0),
  puffy: at("dark and puffy", a0),
  tartar: at("Yellowish brown tartar", a0),
  shadow: at("dark shadow", a0),
  premolar: at("premolar", a0),
  glance: at("single glance", a0),
  brain: at("human brain", a0),
  sixMonths: at("next six months", a0),
  shame: at("dental shame", a0),
  world: at("move through the world", a0),
};
export const ACT6_END = mid("move through the world", "We like to think", a0);
const TR = MOUTH.trench;
const ML = MOUTH.molar;
// gateways
const XK0 = T6.silentEnd + 0.08; // dive into the cavity → kitchen
const XK1 = XK0 + 1.1;
const CAL = { x: 4450, y: 150, w: 150, h: 150 } as const; // kitchen wall calendar (above the front door)
const H_CAL: Travel = { kind: "rect", start: T6.leftEnd + 0.35, dur: 1.2, ...CAL, rx: 8, fadeIn: [0.25, 0.6] };
const CAVITY = { x: ML - 40, y: 300 } as const;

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
  const id = `f6${useSid()}`;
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
        <T x={0} y={h / 2 + (label ? 50 : 36)} t={credit} size={fit(credit, w + 30, 17, "hand")} c="#5b6070" hand />
      </g>
    </L>
  );
};
const Bolt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 8 -46 L -18 4 L 2 4 L -10 46 L 22 -8 L 2 -8 Z" fill="#ffd23f" stroke={INK} strokeWidth={2.6 / s} strokeLinejoin="round" opacity={o} />
);
const Flame: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number }> = ({ x, y, s, now }) => {
  const f = 1 + 0.12 * Math.sin(now * 13 + x);
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * f})`}>
      <path d="M 0 -60 Q 30 -20 22 8 Q 14 30 0 30 Q -14 30 -22 8 Q -30 -20 0 -60 Z" fill="#ff8a3d" stroke={INK} strokeWidth={2 / s} />
      <path d="M 0 -26 Q 12 -6 8 10 Q 4 20 0 20 Q -4 20 -8 10 Q -12 -6 0 -26 Z" fill="#ffd23f" stroke="none" />
    </g>
  );
};

// ================================================================== A · MOUTH: pocket → periodontitis → bone → cavities
const MOUTH6_KEYS: readonly CamKey[] = [
  [ACT5_END, 1.3, TR, 540],
  [T6.below - 0.4, 1.3, TR, 540],
  [T6.below + 0.6, 1.3, TR, 560],
  [T6.paradox - 0.2, 1.3, TR, 560],
  [T6.paradox + 0.8, 1.15, TR, 620],
  [T6.above - 0.4, 1.15, TR, 620],
  [T6.above + 0.35, 1.0, (TR + ML) / 2, 540],
  [T6.above + 1.15, 1.3, ML, 420],
  [XK0, 1.3, ML, 420],
];
const BUGS: readonly (readonly [number, number, "s" | "a"])[] = [
  [-120, 690, "s"],
  [-30, 720, "a"],
  [70, 700, "s"],
  [150, 730, "a"],
];
const Mouth6: React.FC<{ readonly now: number }> = ({ now }) => {
  const down = ease(now, T6.below - 0.2, T6.below + 1.2);
  const inflame = lerp(0.8, 1, ease(now, T6.perio, T6.perio + 1.2));
  const bone = ease(now, T6.scorched, T6.distance + 0.6);
  const siege = now > T6.siege - 0.2;
  const pits = ease(now, T6.pits, T6.pits + 1.0);
  const holes = ease(now, T6.cavities - 0.2, T6.cavities + 0.9);
  const j = 1 - ease(now, T6.changes - 0.1, T6.changes + 0.4); // Part 5's last items fade out
  return (
    <SafeShot now={now} keys={MOUTH6_KEYS} worldW={MOUTH_W}>
      <MouthWorld pellicle={1} biofilm={1} tartar={1} inflame={inflame} pocket={1} bone={bone} now={now}>
        {/* join: Part 5's last frame (probe, real probe photo, PERIODONTAL POCKET) */}
        {j > 0.01 && (
          <g opacity={j}>
            <Probe x={TR + 330} y={420} s={1.1} mm={3} />
            <Framed item={ARCHIVE.periodontalProbe} x={TR - 420} y={260} w={260} h={180} p={1} t={(now - T5.trench) / 4} label="DENTAL PROBE (REAL)" />
            <Pill x={TR} y={820} t="PERIODONTAL POCKET" p={1} size={46} fill="#ffe1dc" c="#b23a2a" />
          </g>
        )}
        <Pill x={TR} y={240} t="THE GAME CHANGES" p={pop(now, T6.changes + 0.1) * (1 - ease(now, T6.oxygen - 0.2, T6.oxygen + 0.1))} size={44} />
        {/* O2-free pocket */}
        {now > T6.oxygen - 0.1 && now < T6.below + 0.2 && (
          <g opacity={clamp01(pop(now, T6.oxygen) * 1.6) * (1 - ease(now, T6.below - 0.2, T6.below + 0.2))}>
            <circle cx={TR} cy={250} r={44} fill="#dff4ff" stroke={INK} strokeWidth={2.4} />
            <T x={TR} y={264} t="O₂" size={40} c={PAL.blue} />
            <NoSign x={TR} y={250} r={62} p={pop(now, T6.oxygen + 0.2)} />
          </g>
        )}
        {/* bacteria move below the gumline */}
        {now > T6.below - 0.3 &&
          BUGS.map(([dx, y, k], i) => {
            const yy = lerp(520, y, down) + Math.sin(now * 2 + i) * 6;
            const o = ease(now, T6.below - 0.3, T6.below + 0.2);
            return k === "s" ? <Spirochete key={i} x={TR + dx} y={yy} s={0.5} now={now} facing={i % 2 ? -1 : 1} opacity={o} /> : <Anaerobe key={i} x={TR + dx} y={yy} s={0.55} now={now} facing={i % 2 ? -1 : 1} stink={0} opacity={o} />;
          })}
        <Pill x={TR} y={240} t="BELOW THE GUMLINE" p={pop(now, T6.below) * (1 - ease(now, T6.tongue - 0.3, T6.tongue))} size={42} />
        {now > T6.serum - 0.1 && now < T6.paradox &&
          [[-170, 660], [-80, 760], [40, 650], [110, 770], [200, 690], [-200, 740]].map(([dx, y], i) => (
            <path key={i} transform={`translate(${TR + dx} ${y + Math.sin(now * 3 + i) * 5}) scale(${Math.min(1, pop(now, T6.serum + i * 0.07))})`} d="M 0 -14 Q 10 0 9 7 A 9 9 0 1 1 -9 7 Q -10 0 0 -14 Z" fill={i % 2 ? "#e9c46a" : "#d94643"} stroke={INK} strokeWidth={1.6} opacity={1 - ease(now, T6.paradox - 0.4, T6.paradox)} />
          ))}
        <Pill x={TR} y={890} t="SERUM + BLOOD" p={pop(now, T6.serum) * (1 - ease(now, T6.crossover - 0.3, T6.crossover))} size={38} />
        {/* out of reach: tongue, saliva, drinks */}
        {[
          { t: T6.tongue, x: TR - 270, el: <path d={`M ${TR - 304} 140 L ${TR - 304} 176 Q ${TR - 270} 226 ${TR - 236} 176 L ${TR - 236} 140 Z`} fill="#f27a8a" stroke={INK} strokeWidth={2.4} /> },
          { t: T6.saliva, x: TR, el: <path d={`M ${TR} 128 Q ${TR + 30} 168 ${TR + 26} 186 A 26 26 0 1 1 ${TR - 26} 186 Q ${TR - 30} 168 ${TR} 128 Z`} fill="#8fd3ff" stroke={INK} strokeWidth={2.4} /> },
          { t: T6.drink, x: TR + 270, el: <path d={`M ${TR + 236} 128 L ${TR + 304} 128 L ${TR + 296} 212 L ${TR + 244} 212 Z`} fill="#eaf8ff" stroke={INK} strokeWidth={2.4} /> },
        ].map((c, i) => (
          <g key={i} transform="translate(0 80)" opacity={clamp01(pop(now, c.t) * 1.6) * (1 - ease(now, T6.crossover - 0.3, T6.crossover))}>
            <circle cx={c.x} cy={170} r={70} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
            {c.el}
            <NoSign x={c.x} y={170} r={70} p={pop(now, c.t + 0.2)} />
          </g>
        ))}
        <Pill x={TR} y={890} t="GINGIVITIS (REVERSIBLE)" p={pop(now, T6.crossover) * (1 - ease(now, T6.perio - 0.2, T6.perio))} size={38} strike={now > T6.perio - 0.4} />
        <Pill x={TR} y={890} t="PERIODONTITIS" p={pop(now, T6.perio) * (1 - ease(now, T6.paradox - 0.3, T6.paradox))} size={50} fill="#ffe1dc" c="#b23a2a" />
        <Framed item={ARCHIVE.periodontitisClinical} x={TR + 30} y={330} w={420} h={172} p={pop(now, T6.perio + 0.2) * (1 - ease(now, T6.paradox - 0.3, T6.paradox))} t={(now - T6.perio) / 4} label="PERIODONTITIS (REAL)" />
        {/* the paradox: bacteria don't eat the bone — the immune system does */}
        <Pill x={TR} y={290} t="THE PARADOX" p={pop(now, T6.paradox) * (1 - ease(now, T6.jawbone - 0.3, T6.jawbone))} size={46} />
        {now > T6.jawbone - 0.1 && now < T6.immune + 0.3 && <NoSign x={TR} y={715} r={150} p={pop(now, T6.jawbone + 0.3) * (1 - ease(now, T6.immune, T6.immune + 0.3))} />}
        <Pill x={TR} y={290} t="NOT THE BACTERIA..." p={pop(now, T6.jawbone) * (1 - ease(now, T6.immune - 0.3, T6.immune))} size={42} />
        <Pill x={TR} y={290} t="YOUR OWN IMMUNE SYSTEM" p={pop(now, T6.immune) * (1 - ease(now, T6.siege - 0.3, T6.siege))} size={44} fill="#ffe1dc" c="#b23a2a" />
        {now > T6.immune - 0.3 &&
          [-330, -200, 200, 330].map((dx, i) => {
            const k = ease(now, T6.immune - 0.3 + i * 0.1, T6.immune + 1.0 + i * 0.1);
            const ring = siege ? Math.sin(now * 1.4 + i * 1.6) * 30 : 0;
            return <WhiteCell key={i} x={TR + lerp(dx * 2.4, dx, k) + ring} y={lerp(980, 790 + bone * 80, k)} s={0.5} now={now} facing={dx < 0 ? 1 : -1} opacity={k * (1 - ease(now, T6.above, T6.above + 0.4))} />;
          })}
        <Pill x={TR} y={290} t="AN UNWINNABLE SIEGE" p={pop(now, T6.siege) * (1 - ease(now, T6.scorched - 0.3, T6.scorched))} size={42} />
        {now > T6.scorched - 0.1 && now < T6.above + 0.4 &&
          [-300, -170, -40, 90, 220, 340].map((dx, i) => <Flame key={i} x={TR + dx} y={850 + bone * 110} s={0.7 * Math.min(1, pop(now, T6.scorched + i * 0.08))} now={now} />)}
        <Pill x={TR} y={290} t="SCORCHED EARTH" p={pop(now, T6.scorched) * (1 - ease(now, T6.socket - 0.3, T6.socket))} size={44} fill="#ffe8d4" c="#b2492a" />
        <Pill x={TR} y={290} t="DISMANTLING THE TOOTH SOCKET" p={pop(now, T6.socket) * (1 - ease(now, T6.above - 0.3, T6.above))} size={38} />
        <Framed item={ARCHIVE.periodontalBoneLossXray} x={TR - 520} y={460} w={190} h={238} p={pop(now, T6.socket + 0.2) * (1 - ease(now, T6.above - 0.3, T6.above))} t={(now - T6.socket) / 4} label="BONE LOSS (X-RAY)" />
        {now > T6.distance - 0.1 && now < T6.above && (
          <g opacity={ease(now, T6.distance - 0.1, T6.distance + 0.3) * (1 - ease(now, T6.above - 0.3, T6.above))} stroke="#2a6fb8" strokeWidth={7} strokeLinecap="round" fill="none">
            <path d={`M ${TR + 420} 730 L ${TR + 420} ${840 + bone * 120}`} />
            <path d={`M ${TR + 400} 752 L ${TR + 420} 728 L ${TR + 440} 752 M ${TR + 400} ${818 + bone * 120} L ${TR + 420} ${842 + bone * 120} L ${TR + 440} ${818 + bone * 120}`} />
          </g>
        )}
        <Pill x={TR + 420} y={660} t="DISTANCE" p={pop(now, T6.distance) * (1 - ease(now, T6.above - 0.3, T6.above))} size={34} />
        {/* above the gumline: pits → cavities */}
        <Pill x={ML} y={120} t="ABOVE THE GUMLINE" p={pop(now, T6.above + 0.6) * (1 - ease(now, T6.pits - 0.2, T6.pits))} size={40} />
        {pits > 0.01 &&
          [[-40, 300], [60, 340], [-90, 400], [30, 430]].map(([dx, y], i) => {
            const r = lerp(5, 9, pits) + (i === 0 ? holes * 34 : holes * 14);
            return <ellipse key={i} cx={ML + dx} cy={y} rx={r} ry={r * 0.8} fill="#4a2a1e" stroke={INK} strokeWidth={2} opacity={Math.min(1, pits * 1.5)} />;
          })}
        <Pill x={ML} y={120} t="ACID PITS" p={pop(now, T6.pits) * (1 - ease(now, T6.cavities - 0.3, T6.cavities))} size={40} />
        <Pill x={ML} y={120} t="FULL CAVITIES" p={pop(now, T6.cavities)} size={46} fill="#ffe1dc" c="#b23a2a" />
        <Framed item={ARCHIVE.dentalCaries} x={ML + 470} y={330} w={220} h={228} p={pop(now, T6.cavities + 0.3)} t={(now - T6.cavities) / 4} label="CAVITY (REAL)" />
        {now > T6.silent - 0.1 && (
          <g opacity={ease(now, T6.silent - 0.1, T6.silent + 0.3)}>
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${ML - 330 - i * 26} ${290 - i * 24} Q ${ML - 360 - i * 30} 330 ${ML - 330 - i * 26} ${370 + i * 24}`} fill="none" stroke="#d8342c" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(now * 10 - i)} />
            ))}
            <Pill x={ML - 360} y={500} t="NOT SILENT ANYMORE" p={pop(now, T6.silent)} size={34} />
          </g>
        )}
      </MouthWorld>
    </SafeShot>
  );
};

// ================================================================== B + C · KITCHEN → (calendar) → BATHROOM MIRROR
export const HOME6_KEYS: readonly CamKey[] = [
  [XK1, 1.2, 3900, 520],
  [T6.thirty + 1.5, 1.2, 3900, 520],
  [H_CAL.start, 1.2, 3900, 520],
  [travelEnd(H_CAL), 1.35, 760, 400],
  [T6.glance - 0.3, 1.35, 760, 400],
  [T6.glance + 0.9, 1.1, 880, 500],
  [ACT6_END + 1, 1.1, 880, 500],
];
const OX_K = 3600;
const OX_B = 1060;
/** The teeth seen in the mirror (world coords, centred on the mirror glass). */
const MirrorMouth: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = HOME.mirror;
  const cy = 356;
  const gums = ease(now, T6.puffy - 0.1, T6.puffy + 0.6);
  const tart = ease(now, T6.tartar - 0.1, T6.tartar + 0.6);
  const shade = ease(now, T6.shadow - 0.1, T6.shadow + 0.5);
  const o = ease(now, T6.mirror - 0.2, T6.mirror + 0.4);
  const gumC = gums > 0.5 ? "#a8323a" : "#e88a95";
  return o <= 0.01 ? null : (
    <g opacity={o}>
      <ellipse cx={cx} cy={cy} rx={160} ry={96} fill="#c9666e" stroke={INK} strokeWidth={2.4} />
      <ellipse cx={cx} cy={cy} rx={136} ry={72} fill="#5a1f2a" stroke={INK} strokeWidth={2} />
      <path d={`M ${cx - 132} ${cy - 40} Q ${cx} ${cy - 76 - gums * 8} ${cx + 132} ${cy - 40} L ${cx + 126} ${cy - 22} Q ${cx} ${cy - 50} ${cx - 126} ${cy - 22} Z`} fill={gumC} stroke={INK} strokeWidth={2} />
      <path d={`M ${cx - 124} ${cy + 46} Q ${cx} ${cy + 74 + gums * 8} ${cx + 124} ${cy + 46} L ${cx + 118} ${cy + 28} Q ${cx} ${cy + 50} ${cx - 118} ${cy + 28} Z`} fill={gumC} stroke={INK} strokeWidth={2} />
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={`u${i}`} x={cx - 114 + i * 38} y={cy - 32} width={36} height={34} rx={6} fill="#eee0b0" stroke={INK} strokeWidth={1.6} />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <rect key={`l${i}`} x={cx - 108 + i * 36} y={cy - 2} width={34} height={32} rx={6} fill="#e8d69c" stroke={INK} strokeWidth={1.6} />
      ))}
      {tart > 0.01 && <path d={`M ${cx - 108} ${cy + 30} L ${cx + 108} ${cy + 30}`} stroke="#a8772f" strokeWidth={8} strokeLinecap="round" opacity={tart} />}
      {shade > 0.01 && <ellipse cx={cx + 74} cy={cy - 14} rx={7} ry={10} fill="#3a2a20" opacity={shade} />}
      {/* highlight rings on their words */}
      {now > T6.puffy && now < T6.tartar && <ellipse cx={cx} cy={cy - 48} rx={150} ry={34} fill="none" stroke="#d8342c" strokeWidth={5} strokeDasharray="14 9" />}
      {now > T6.tartar && now < T6.shadow && <ellipse cx={cx} cy={cy + 30} rx={130} ry={20} fill="none" stroke="#d8342c" strokeWidth={5} strokeDasharray="14 9" />}
      {now > T6.shadow && now < T6.glance && <circle cx={cx + 74} cy={cy - 14} r={26} fill="none" stroke="#d8342c" strokeWidth={5} />}
    </g>
  );
};
export const Home6: React.FC<{ readonly now: number }> = ({ now }) => {
  const zap = now > T6.needle - 0.1 && now < T6.sweet;
  const ache = now > T6.thirty - 0.2 && now < T6.left + 0.3;
  const secs = Math.max(0, Math.ceil(30 - (now - T6.thirty) * 6));
  const calFlip = ease(now, T6.leftEnd, T6.leftEnd + 0.35);
  const world = (ts: number) => {
    const inBath = ts >= H_CAL.start + H_CAL.dur / 2;
    const ox = inBath ? OX_B : OX_K;
    const expr = inBath ? (now < T6.glance ? "neutral" : now < T6.shame ? "worried" : "sad") : zap ? "shock" : ache ? "worried" : now > T6.left ? "tired" : "neutral";
    const hold = !inBath && now < T6.sweet ? (
      <g>
        <path d="M -24 -40 L 24 -40 L 18 34 L -18 34 Z" fill="#eaf8ff" stroke={INK} strokeWidth={2.2} />
        <rect x={-12} y={-24} width={14} height={14} rx={3} fill="#ffffff" stroke="#8fc6e6" strokeWidth={1.6} />
        <rect x={2} y={-12} width={14} height={14} rx={3} fill="#ffffff" stroke="#8fc6e6" strokeWidth={1.6} />
      </g>
    ) : !inBath && now < T6.left ? (
      <g>
        <circle r={30} fill="#d99a52" stroke={INK} strokeWidth={2.2} />
        <circle r={11} fill="#fff4dc" stroke={INK} strokeWidth={2} />
        <path d="M -22 -14 Q 0 -30 22 -14" stroke="#f27aa8" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ) : undefined;
    const headY = FEET - CAST_S * 318;
    return (
      <HomeWorld day={1} bathLight={1} lamp={0} elev={0} floorNo="12" clock="7:30">
        {/* kitchen wall calendar (the gateway to Month 3) */}
        <g {...O} strokeWidth={2.4}>
          <rect x={CAL.x} y={CAL.y} width={CAL.w} height={CAL.h} rx={8} fill="#ffffff" />
          <rect x={CAL.x} y={CAL.y} width={CAL.w} height={36} rx={8} fill="#d8342c" />
          <T x={CAL.x + CAL.w / 2} y={CAL.y + 108} t={calFlip > 0.5 ? "MONTH 3" : ""} size={30} c={PAL.navy} />
          {calFlip <= 0.5 &&
            Array.from({ length: 12 }, (_, i) => <rect key={i} x={CAL.x + 16 + (i % 4) * 31} y={CAL.y + 52 + Math.floor(i / 4) * 30} width={22} height={20} fill="#eef2f6" strokeWidth={1.2} />)}
          {calFlip > 0.05 && calFlip < 0.95 && <path d={`M ${CAL.x} ${CAL.y + 36} L ${CAL.x + CAL.w} ${CAL.y + 36} L ${CAL.x + CAL.w} ${CAL.y + 36 + CAL.h * (1 - calFlip) * 0.9} Z`} fill="#f6f2e6" />}
        </g>
        <Owen x={ox} y={FEET} scale={CAST_S} facing={inBath ? -1 : 1} expression={expr} teeth={inBath ? "tartar" : "dull"} closedSmile={inBath && now > T6.world - 0.2} hold={hold} holdSpan={hold ? 22 : undefined} />
        {!inBath && zap && (
          <g>
            <Bolt x={ox + 70} y={headY + 70} s={1.2} o={0.6 + 0.4 * Math.sin(now * 30)} />
            <Bolt x={ox - 70} y={headY + 40} s={0.9} o={0.6 + 0.4 * Math.cos(now * 30)} />
          </g>
        )}
        {!inBath && ache && (
          <g>
            <circle cx={ox + 300} cy={headY - 40} r={64} fill={PAL.paper} stroke={INK} strokeWidth={3} />
            <T x={ox + 300} y={headY - 20} t={`0:${String(secs).padStart(2, "0")}`} size={46} c="#b23a2a" />
          </g>
        )}
        {!inBath && now > T6.left - 0.1 && now < H_CAL.start + 0.6 && (
          <g opacity={ease(now, T6.left - 0.1, T6.left + 0.3)}>
            <path d={`M ${ox + 150} ${headY + 40} L ${ox + 62} ${headY + 40}`} stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
            <path d={`M ${ox + 86} ${headY + 20} L ${ox + 60} ${headY + 40} L ${ox + 86} ${headY + 60}`} fill="none" stroke="#d8342c" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
        <MirrorMouth now={now} />
        {inBath && now > T6.glance - 0.1 && now < T6.brain + 0.2 && (
          <g opacity={ease(now, T6.glance - 0.1, T6.glance + 0.3)} stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 9" fill="none">
            <path d={`M ${ox - 40} ${headY - 10} L ${HOME.mirror + 160} 330`} />
          </g>
        )}
        {inBath && now > T6.brain - 0.2 && (
          <g opacity={ease(now, T6.brain - 0.2, T6.brain + 0.3)}>
            <BrainSide x={ox + 270} y={headY + 10} s={0.45} />
          </g>
        )}
      </HomeWorld>
    );
  };
  return (
    <>
      <TravelShot now={now} keys={HOME6_KEYS} worldW={HOME_W} shot="home6" travels={[H_CAL]} render={world} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {/* kitchen labels (screen space, top band) */}
        <Pill x={960} y={96} t="ICED WATER" p={pop(now, T6.iced) * (1 - ease(now, T6.needle - 0.2, T6.needle))} size={40} />
        <Pill x={960} y={96} t="A SHARP, ELECTRIC NEEDLE" p={pop(now, T6.needle) * (1 - ease(now, T6.molar - 0.2, T6.molar))} size={40} fill="#fff6c8" />
        <Pill x={960} y={96} t="THROUGH A BACK MOLAR" p={pop(now, T6.molar) * (1 - ease(now, T6.sweet - 0.2, T6.sweet))} size={40} fill="#fff6c8" />
        <Pill x={960} y={96} t="SOMETHING SWEET" p={pop(now, T6.sweet) * (1 - ease(now, T6.thirty - 0.2, T6.thirty))} size={40} />
        <Pill x={960} y={96} t="AN ACHE FOR 30 SECONDS" p={pop(now, T6.thirty) * (1 - ease(now, T6.left - 0.2, T6.left))} size={40} />
        <Pill x={960} y={96} t="CHEWING ON ONE SIDE ONLY" p={pop(now, T6.left) * (1 - ease(now, H_CAL.start, H_CAL.start + 0.3))} size={40} />
        {/* mirror labels, right-hand band (Owen stands right of the mirror; labels go above him) */}
        <Pill x={1400} y={110} t="DARK, PUFFY GUMS" p={pop(now, T6.puffy) * (1 - ease(now, T6.tartar - 0.2, T6.tartar))} size={38} fill="#ffe1dc" c="#b23a2a" />
        <Pill x={1400} y={110} t="YELLOW-BROWN TARTAR" p={pop(now, T6.tartar) * (1 - ease(now, T6.shadow - 0.2, T6.shadow))} size={38} />
        <Pill x={1400} y={110} t="A DARK SHADOW · PREMOLAR" p={pop(now, T6.shadow) * (1 - ease(now, T6.glance - 0.2, T6.glance))} size={36} />
        <Pill x={960} y={90} t="ONE GLANCE" p={pop(now, T6.glance) * (1 - ease(now, T6.brain - 0.2, T6.brain))} size={40} />
        <Pill x={960} y={90} t="...AND THE BRAIN" p={pop(now, T6.brain) * (1 - ease(now, T6.sixMonths - 0.2, T6.sixMonths))} size={40} />
        <Pill x={960} y={90} t="THE NEXT SIX MONTHS" p={pop(now, T6.sixMonths) * (1 - ease(now, T6.shame - 0.2, T6.shame))} size={40} />
        <Pill x={960} y={90} t="DENTAL SHAME" p={pop(now, T6.shame)} size={50} fill="#ffe1dc" c="#b23a2a" />
      </svg>
      <DayChip t="MONTH 3" p={pop(now, T6.month3)} />
    </>
  );
};

// cavity in the molar (world) → kitchen
const CAVITY_GATE = gateCircle(MOUTH6_KEYS, XK0, MOUTH_W, CAVITY.x, CAVITY.y, 40);
export const ACT6_SCENES = [
  mkScene("A6-Mouth", ACT5_END, XK0, Mouth6),
  crossScene("A6-X-Cavity", XK0, XK1, { outer: Mouth6, inner: Home6, portal: CAVITY_GATE, rim: "#4a2a1e", flash: "#eaf8ff", innerBg: "#f6dfc2", lines: true }),
  mkScene("A6-Home", XK1, ACT6_END, Home6),
];

export const ACT6_SFX: SfxCue[] = [
  cue(T6.changes, "whoosh-soft"),
  cue(T6.oxygen, "pop-small"),
  cue(T6.oxygen + 0.2, "click"),
  cue(T6.below, "swipe"),
  cue(T6.serum, "drip"),
  cue(T6.tongue + 0.2, "click"),
  cue(T6.saliva + 0.2, "click"),
  cue(T6.drink + 0.2, "click"),
  cue(T6.crossover, "pop"),
  cue(T6.perio, "ding"),
  cue(T6.perio + 0.2, "camera-shutter"),
  cue(T6.paradox, "pop-small"),
  cue(T6.jawbone + 0.3, "click"),
  cue(T6.immune, "pop"),
  cue(T6.siege, "swipe"),
  cue(T6.scorched, "slam", 0.45),
  cue(T6.socket, "stone-grind", 0.5),
  cue(T6.socket + 0.2, "camera-shutter"),
  cue(T6.distance, "pop-small"),
  cue(T6.above, "whoosh-soft"),
  cue(T6.pits, "pop-small"),
  cue(T6.cavities, "ding"),
  cue(T6.cavities + 0.3, "camera-shutter"),
  cue(T6.silent, "pop"),
  cue(XK0 + 0.05, "whoosh"),
  cue(T6.iced, "clink", 0.5),
  cue(T6.needle, "neuron-zap", 0.6),
  cue(T6.molar, "pop-small"),
  cue(T6.sweet, "pop"),
  cue(T6.thirty, "clock-tick"),
  cue(T6.left, "swipe"),
  cue(T6.leftEnd, "click"),
  cue(H_CAL.start + 0.05, "whoosh-soft"),
  cue(T6.month3, "ding"),
  cue(T6.puffy, "pop-small"),
  cue(T6.tartar, "pop-small"),
  cue(T6.shadow, "pop"),
  cue(T6.glance, "swipe"),
  cue(T6.brain, "sparkle-twinkle"),
  cue(T6.sixMonths, "clock-tick"),
  cue(T6.shame, "slam", 0.4),
];
