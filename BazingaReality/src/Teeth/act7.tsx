// Story 15 v2 · ACT 7 (Part 7): "We like to think we judge people…" → "…barely realize you're performing them." (Claude, 2026-12-01)
// Gateway-travel style (user, 2026-12-01): dive through the bathroom mirror; zoom in/out inside one room; dive into a face card.
//  A  MEETING ROOM (SocialSpaces): character · ideas · kindness ✗ → KERSHAW, NEWTON & WILLIAMS · BRITISH DENTAL JOURNAL · 2008
//     → 180 participants (dot grid) → three identical face cards, only the teeth differ (same eyes / skin / hair / smile
//     width / lighting ✓) → normal · whitened · decayed → four traits chart → "all four" lower → LESS … pills.
//  B  dive into the decayed face card → DINNER TABLE, Month 4–6: Owen tells a story and laughs, Nina's eyes flick down to
//     his mouth and back up → nothing said → alarm bell → "background software" installing → FIVE QUIET SHIFTS 1–5.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT6_END, HOME6_KEYS, Home6 } from "./act6";
import { cue, mid } from "./lib/cards";
import { CAST_S, INK, Nina, O, Owen, PAL } from "./lib/cast";
import { DayChip, HOME, HOME_W, NoSign, T, textW } from "./lib/home";
import { Mark, clamp01, ease, pop } from "./lib/kit";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { SOCIAL, SOCIAL_W, SocialSpaces } from "./lib/sets";
import { Travel, TravelShot, crossScene, gateRect, travelEnd } from "./lib/travel";
import { CamKey } from "./lib/view";
import { at, endOf } from "./lib/words";

const a0 = ACT6_END;
export const T7 = {
  think: at("We like to think", a0),
  character: at("their character", a0),
  ideas: at("their ideas", a0),
  kindly: at("how kindly", a0),
  psych: at("Psychology tells", a0),
  y2008: at("In 2008", a0),
  kershaw: at("Suzanne Kershaw", a0),
  bdj: at("British Dental Journal", a0),
  n180: at("180 participants", a0),
  teeth: at("the teeth", a0),
  eyes: at("Same eyes", a0),
  skin: at("Same skin", a0),
  hair: at("Same hare", a0),
  width: at("Same smile width", a0),
  light: at("Same lighting", a0),
  normal: at("normal unmodified", a0),
  white: at("whitened teeth", a0),
  decay: at("visible tooth decay", a0),
  four: at("four traits", a0),
  social: at("social competence", a0),
  intellect: at("intellectual ability", a0),
  adjust: at("psychological adjustment", a0),
  relation: at("relationship satisfaction", a0),
  blunt: at("results were blunt", a0),
  all4: at("all four", a0),
  lessInt: at("less intelligent", a0),
  lessSoc: at("Less socially capable", a0),
  lessStab: at("Less emotionally stable", a0),
  lessHappy: at("Less happy", a0),
  lessHappyEnd: endOf("Less happy in their personal relationships", a0),
  month: at("Month 4 or Month 6", a0),
  micro: at("micro expressions", a0),
  dinner: at("story at dinner", a0),
  laugh: at("you laugh", a0),
  flick: at("eyes flick down", a0),
  back: at("right back up", a0),
  nothing: at("Nothing was said", a0),
  bell: at("alarm bell", a0),
  software: at("background software", a0),
  five: at("five quiet", a0),
};
export const ACT7_END = mid("performing them", "First comes the replacement smile", a0);
const B = SOCIAL.board;
const TB = SOCIAL.table;
// three face cards on the whiteboard
const CARD = { w: 170, h: 250, y: 180 } as const;
const CARD_X = [B - 190, B, B + 190];
const DECAY_CARD = { x: CARD_X[2] - CARD.w / 2, y: CARD.y, w: CARD.w, h: CARD.h } as const;
// gateways
const XM1 = ACT6_END + 1.25; // dive through the bathroom mirror → meeting room
const F_DECAY: Travel = { kind: "rect", start: T7.lessHappyEnd + 0.1, dur: 1.2, ...DECAY_CARD, rx: 10, fadeIn: [0.25, 0.6] };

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
type Smile = "normal" | "white" | "decay";
/** One of the study's three portraits: identical face, only the teeth differ. */
const FaceCard: React.FC<{ readonly x: number; readonly smile: Smile; readonly p: number; readonly tag?: string; readonly tagP?: number }> = ({ x, smile, p, tag, tagP = 0 }) => {
  if (p <= 0.01) return null;
  const cy = CARD.y + 110;
  const tooth = smile === "white" ? "#ffffff" : smile === "normal" ? "#f4ecd6" : "#c9a65a";
  return (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${CARD.y + CARD.h / 2}) scale(${Math.min(1.05, p)}) translate(${-x} ${-(CARD.y + CARD.h / 2)})`}>
      <rect x={x - CARD.w / 2} y={CARD.y} width={CARD.w} height={CARD.h} rx={10} fill="#eef4fb" {...O} strokeWidth={2.4} />
      <path d={`M ${x - 52} ${cy - 22} Q ${x - 56} ${cy - 78} ${x} ${cy - 80} Q ${x + 56} ${cy - 78} ${x + 52} ${cy - 22} Z`} fill="#7a4a2c" {...O} strokeWidth={2} />
      <circle cx={x} cy={cy} r={50} fill="#ffd9c0" {...O} strokeWidth={2.2} />
      <path d={`M ${x - 50} ${cy - 18} Q ${x} ${cy - 62} ${x + 50} ${cy - 18}`} fill="#7a4a2c" stroke="none" />
      <circle cx={x - 18} cy={cy - 6} r={4} fill={INK} />
      <circle cx={x + 18} cy={cy - 6} r={4} fill={INK} />
      <path d={`M ${x - 24} ${cy + 16} Q ${x} ${cy + 40} ${x + 24} ${cy + 16} Z`} fill="#8a2a33" {...O} strokeWidth={2} />
      <rect x={x - 20} y={cy + 16} width={40} height={9} fill={tooth} stroke="none" />
      {smile === "decay" && (
        <g>
          <rect x={x - 10} y={cy + 16} width={5} height={9} fill="#5a3a22" />
          <rect x={x + 8} y={cy + 16} width={4} height={9} fill="#5a3a22" />
        </g>
      )}
      <path d={`M ${x - 24} ${cy + 16} Q ${x} ${cy + 40} ${x + 24} ${cy + 16} Z`} fill="none" {...O} strokeWidth={2} />
      <rect x={x - 26} y={cy + 62} width={52} height={60} rx={10} fill="#7fb3d5" {...O} strokeWidth={2} />
      {tag && tagP > 0.01 && (
        <g opacity={clamp01(tagP * 1.6)}>
          <rect x={x - textW(tag, 24) / 2 - 12} y={CARD.y + CARD.h - 40} width={textW(tag, 24) + 24} height={34} rx={10} fill={smile === "decay" ? "#ffe1dc" : PAL.paper} {...O} strokeWidth={2} />
          <T x={x} y={CARD.y + CARD.h - 15} t={tag} size={24} c={smile === "decay" ? "#b23a2a" : PAL.navy} />
        </g>
      )}
    </g>
  );
};
const TRAITS = ["SOCIAL", "INTELLECT", "ADJUSTMENT", "RELATIONSHIPS"] as const;
const CHART = { x: 1250, y: 150, w: 560, h: 330 } as const;

// ================================================================== A · MEETING ROOM (study) + B · DINNER
const SOC_KEYS: readonly CamKey[] = [
  [XM1, 1.0, 960, 540],
  [XM1 + 0.4, 1.0, 960, 540],
  [XM1 + 1.6, 1.35, B, 330],
  [T7.n180 - 0.5, 1.35, B, 330],
  [T7.n180 + 0.5, 1.3, 330, 360],
  [T7.teeth - 0.5, 1.3, 330, 360],
  [T7.teeth + 0.5, 1.35, B, 330],
  [T7.four - 0.4, 1.35, B, 330],
  [T7.four + 0.6, 1.3, 1520, 350],
  [T7.blunt + 0.4, 1.3, 1520, 350],
  [T7.all4 - 0.5, 1.08, 1000, 470],
  [F_DECAY.start, 1.08, 1000, 470],
  [travelEnd(F_DECAY), 1.15, TB, 500],
  [T7.flick - 0.3, 1.15, TB, 500],
  [T7.flick + 0.5, 1.45, TB + 60, 360],
  [T7.nothing, 1.45, TB + 60, 360],
  [T7.bell + 0.2, 1.15, TB, 480],
  [ACT7_END + 1, 1.15, TB, 480],
];
const OWEN_X = TB - 230;
const NINA_X = TB + 250;
const Social7: React.FC<{ readonly now: number }> = ({ now }) => {
  const dots = ease(now, T7.n180, T7.n180 + 1.2);
  const decayDrop = ease(now, T7.all4 - 0.2, T7.all4 + 1.0);
  const flick = now < T7.flick ? 0 : now < T7.back ? ease(now, T7.flick, T7.flick + 0.4) : 1 - ease(now, T7.back, T7.back + 0.3);
  const laughing = now > T7.laugh - 0.1 && now < T7.flick + 0.6;
  const world = () => (
    <SocialSpaces>
      {/* ---------- meeting room: what we think we judge */}
      {now < T7.y2008 &&
        [
          { t: T7.character, s: "CHARACTER", x: B - 190 },
          { t: T7.ideas, s: "IDEAS", x: B },
          { t: T7.kindly, s: "KINDNESS", x: B + 190 },
        ].map((c, i) => (
          <g key={i} opacity={clamp01(pop(now, c.t) * 1.6) * (1 - ease(now, T7.y2008 - 0.4, T7.y2008))}>
            <rect x={c.x - 84} y={230} width={168} height={90} rx={14} fill="#eef4fb" stroke={INK} strokeWidth={2.4} />
            <T x={c.x} y={286} t={c.s} size={28} c={PAL.navy} />
            <NoSign x={c.x} y={275} r={58} p={pop(now, T7.psych + 0.2 + i * 0.12)} />
          </g>
        ))}
      {/* citation strip on the board */}
      <g opacity={ease(now, T7.y2008 - 0.1, T7.y2008 + 0.4)}>
        <rect x={B - 290} y={158} width={580} height={22} rx={6} fill="#e9f0f8" stroke="none" />
        <T x={B} y={176} t="KERSHAW · NEWTON · WILLIAMS · BDJ 2008" size={18} c={PAL.navy} />
      </g>
      {/* the 2008 study, big on the board until the faces arrive */}
      {now > T7.y2008 - 0.1 && now < T7.teeth && (
        <g opacity={ease(now, T7.y2008 - 0.1, T7.y2008 + 0.4) * (1 - ease(now, T7.teeth - 0.5, T7.teeth - 0.2))}>
          <T x={B} y={275} t="2008 STUDY" size={64} c="#b23a2a" />
          <T x={B} y={345} t="KERSHAW, NEWTON & WILLIAMS" size={32} c={PAL.navy} o={ease(now, T7.kershaw, T7.kershaw + 0.4)} />
          <T x={B} y={405} t="BRITISH DENTAL JOURNAL" size={32} c={PAL.navy} o={ease(now, T7.bdj, T7.bdj + 0.4)} />
        </g>
      )}
      {/* 180 participants on the left wall */}
      {dots > 0.01 && (
        <g>
          {Array.from({ length: 180 }, (_, i) =>
            dots * 180 > i ? <circle key={i} cx={70 + (i % 18) * 24} cy={210 + Math.floor(i / 18) * 24} r={8} fill={i % 3 === 0 ? PAL.coral : i % 3 === 1 ? PAL.teal : PAL.mustard} stroke={INK} strokeWidth={1.2} /> : null,
          )}
          <T x={286} y={480} t="180 PEOPLE" size={34} c={PAL.navy} o={ease(now, T7.n180 + 0.4, T7.n180 + 0.8)} />
        </g>
      )}
      {/* three identical faces, only the teeth differ */}
      {now > T7.teeth - 0.3 && (
        <>
          <FaceCard x={CARD_X[0]} smile="normal" p={pop(now, T7.teeth - 0.2)} tag="NORMAL" tagP={pop(now, T7.normal)} />
          <FaceCard x={CARD_X[1]} smile={now > T7.white - 0.1 ? "white" : "normal"} p={pop(now, T7.teeth)} tag="WHITENED" tagP={pop(now, T7.white)} />
          <FaceCard x={CARD_X[2]} smile={now > T7.decay - 0.1 ? "decay" : "normal"} p={pop(now, T7.teeth + 0.2)} tag="DECAYED" tagP={pop(now, T7.decay)} />
        </>
      )}
      {[T7.eyes, T7.skin, T7.hair, T7.width, T7.light].map((t, i) =>
        now > t ? <Mark key={i} x={B - 250 + i * 125} y={470} kind="tick" r={20 * Math.min(1, pop(now, t))} /> : null,
      )}
      {now > T7.eyes - 0.1 && now < T7.normal && (
        <g opacity={ease(now, T7.eyes - 0.1, T7.eyes + 0.2) * (1 - ease(now, T7.normal - 0.3, T7.normal))}>
          {["EYES", "SKIN", "HAIR", "WIDTH", "LIGHT"].map((s, i) => (
            <T key={s} x={B - 250 + i * 125} y={520} t={s} size={22} c={PAL.navy} o={ease(now, [T7.eyes, T7.skin, T7.hair, T7.width, T7.light][i], [T7.eyes, T7.skin, T7.hair, T7.width, T7.light][i] + 0.3)} />
          ))}
        </g>
      )}
      {/* four-trait chart on the right wall */}
      <g opacity={ease(now, T7.four - 0.2, T7.four + 0.3)}>
        <rect x={CHART.x} y={CHART.y} width={CHART.w} height={CHART.h} rx={14} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
        {TRAITS.map((s, i) => {
          const t = [T7.social, T7.intellect, T7.adjust, T7.relation][i];
          const y = CHART.y + 56 + i * 72;
          const full = 300 * ease(now, t - 0.1, t + 0.5);
          return (
            <g key={s}>
              <T x={CHART.x + 18} y={y + 8} t={s} size={22} c={PAL.navy} anchor="start" o={ease(now, t - 0.1, t + 0.3)} />
              <rect x={CHART.x + 220} y={y - 20} width={Math.max(0.1, full)} height={16} rx={4} fill={PAL.blue} stroke="none" />
              <rect x={CHART.x + 220} y={y} width={Math.max(0.1, full * (1 - 0.42 * decayDrop))} height={16} rx={4} fill={PAL.orange} stroke="none" />
            </g>
          );
        })}
        <g opacity={ease(now, T7.all4 - 0.2, T7.all4 + 0.3)}>
          <rect x={CHART.x + 220} y={CHART.y + CHART.h - 30} width={16} height={12} fill={PAL.blue} />
          <T x={CHART.x + 244} y={CHART.y + CHART.h - 18} t="NORMAL" size={18} c={PAL.navy} anchor="start" />
          <rect x={CHART.x + 360} y={CHART.y + CHART.h - 30} width={16} height={12} fill={PAL.orange} />
          <T x={CHART.x + 384} y={CHART.y + CHART.h - 18} t="DECAYED" size={18} c={PAL.navy} anchor="start" />
        </g>
      </g>
      {/* host presents the study */}
      {/* ---------- dinner table, Month 4–6 */}
      <Owen x={OWEN_X} y={FEET} scale={CAST_S} facing={1} expression={laughing ? "happy" : now > T7.bell ? "worried" : now > T7.back ? "neutral" : "happy"} teeth="redgums" rightArm={now > T7.dinner && now < T7.laugh ? 60 + 20 * Math.sin(now * 6) : undefined} />
      <Nina x={NINA_X} y={FEET} scale={CAST_S} facing={-1} expression={laughing ? "happy" : "neutral"} />
      {[TB - 120, TB + 120].map((px, i) => (
        <ellipse key={i} cx={px} cy={FEET - 276} rx={56} ry={10} fill="#ffffff" stroke={INK} strokeWidth={2} />
      ))}
      {/* Nina's glance: eyes → mouth → eyes */}
      {flick > 0.01 && (
        <g opacity={flick}>
          <path d={`M ${NINA_X - 40} ${FEET - 600} Q ${(NINA_X + OWEN_X) / 2} ${FEET - 560 + 40 * flick} ${OWEN_X + 30} ${FEET - 560 + 40 * flick}`} fill="none" stroke="#2a6fb8" strokeWidth={5} strokeDasharray="12 9" />
          <circle cx={OWEN_X + 30} cy={FEET - 560 + 40 * flick} r={26} fill="none" stroke="#d8342c" strokeWidth={5} />
        </g>
      )}
      {/* alarm bell */}
      {now > T7.bell - 0.1 && now < T7.software + 0.4 && (
        <g transform={`translate(${OWEN_X} ${FEET - 760}) rotate(${Math.sin(now * 26) * 14})`} opacity={ease(now, T7.bell - 0.1, T7.bell + 0.2) * (1 - ease(now, T7.software, T7.software + 0.4))} {...O} strokeWidth={2.6}>
          <path d="M -36 30 Q -40 -34 0 -40 Q 40 -34 36 30 Z" fill={PAL.mustard} />
          <rect x={-44} y={28} width={88} height={12} rx={6} fill={PAL.mustard} />
          <circle cx={0} cy={48} r={9} fill={PAL.mustard} />
          {[-1, 1].map((s) => <path key={s} d={`M ${s * 52} -20 L ${s * 72} -34 M ${s * 56} 4 L ${s * 80} 4`} stroke="#d8342c" strokeWidth={5} />)}
        </g>
      )}
      {/* background software installing */}
      {now > T7.software - 0.2 && (
        <g opacity={ease(now, T7.software - 0.2, T7.software + 0.3) * (1 - ease(now, T7.five - 0.5, T7.five - 0.1))}>
          <rect x={OWEN_X - 170} y={FEET - 830} width={340} height={92} rx={16} fill="#1f2a44" stroke={INK} strokeWidth={2.4} />
          <T x={OWEN_X} y={FEET - 792} t="INSTALLING…" size={26} c="#ffffff" />
          <rect x={OWEN_X - 140} y={FEET - 776} width={280} height={16} rx={8} fill="#3a4766" stroke="none" />
          <rect x={OWEN_X - 140} y={FEET - 776} width={280 * clamp01((now - T7.software) / 4.2)} height={16} rx={8} fill={PAL.teal} stroke="none" />
        </g>
      )}
      {now > T7.five - 0.1 &&
        [1, 2, 3, 4, 5].map((n, i) => {
          const p = pop(now, T7.five + i * 0.18);
          return p > 0.01 ? (
            <g key={n} transform={`translate(${TB + 520} ${230 + i * 85}) scale(${Math.min(1.08, p)})`} opacity={clamp01(p * 1.6)}>
              <circle r={36} fill={PAL.paper} stroke={INK} strokeWidth={2.6} />
              <T x={0} y={14} t={`${n}`} size={40} c="#b23a2a" />
            </g>
          ) : null;
        })}
    </SocialSpaces>
  );
  return (
    <>
      <TravelShot now={now} keys={SOC_KEYS} worldW={SOCIAL_W} shot="social7" travels={[F_DECAY]} render={world} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        <Pill x={960} y={1000} t="A LESS FLATTERING STORY" p={pop(now, T7.psych) * (1 - ease(now, T7.y2008 - 0.3, T7.y2008))} size={40} />
        <Pill x={960} y={1000} t="BRITISH DENTAL JOURNAL · 2008" p={pop(now, T7.bdj) * (1 - ease(now, T7.n180 - 0.3, T7.n180))} size={40} />
        <Pill x={960} y={1000} t="ONLY THE TEETH CHANGED" p={pop(now, T7.teeth) * (1 - ease(now, T7.eyes - 0.3, T7.eyes))} size={40} />
        <Pill x={960} y={1000} t="RATED LOWER ON ALL FOUR" p={pop(now, T7.all4) * (1 - ease(now, T7.lessInt - 0.3, T7.lessInt))} size={40} fill="#ffe1dc" c="#b23a2a" />
        {[
          { t: T7.lessInt, s: "LESS INTELLIGENT" },
          { t: T7.lessSoc, s: "LESS SOCIALLY CAPABLE" },
          { t: T7.lessStab, s: "LESS EMOTIONALLY STABLE" },
          { t: T7.lessHappy, s: "LESS HAPPY" },
        ].map((c, i, arr) => (
          <Pill key={c.s} x={960} y={1000} t={c.s} p={pop(now, c.t) * (1 - ease(now, (arr[i + 1]?.t ?? F_DECAY.start) - 0.2, arr[i + 1]?.t ?? F_DECAY.start))} size={40} fill="#ffe1dc" c="#b23a2a" />
        ))}
        <Pill x={960} y={96} t="MICRO-EXPRESSIONS" p={pop(now, T7.micro) * (1 - ease(now, T7.dinner - 0.3, T7.dinner))} size={40} />
        <Pill x={960} y={96} t="A HALF-SECOND GLANCE" p={pop(now, T7.flick) * (1 - ease(now, T7.nothing - 0.3, T7.nothing))} size={40} />
        <Pill x={960} y={96} t="NOTHING WAS SAID" p={pop(now, T7.nothing) * (1 - ease(now, T7.bell - 0.3, T7.bell))} size={40} />
        <Pill x={960} y={96} t="FIVE QUIET SHIFTS" p={pop(now, T7.five)} size={44} fill="#ffe1dc" c="#b23a2a" />
      </svg>
      <DayChip t="MONTH 4–6" p={pop(now, T7.month)} />
    </>
  );
};

const MIRROR_GATE = gateRect(HOME6_KEYS, ACT6_END, HOME_W, HOME.mirror - 186, 224, 372, 262, 8);
export const ACT7_SCENES = [
  crossScene("A7-X-Mirror", ACT6_END, XM1, { outer: Home6, inner: Social7, portal: MIRROR_GATE, fadeIn: [0.2, 0.55] }),
  mkScene("A7-Social", XM1, ACT7_END, Social7),
];

export const ACT7_SFX: SfxCue[] = [
  cue(ACT6_END + 0.05, "whoosh-soft"),
  cue(T7.character, "pop-small"),
  cue(T7.ideas, "pop-small"),
  cue(T7.kindly, "pop-small"),
  cue(T7.psych + 0.2, "click"),
  cue(T7.y2008, "marker"),
  cue(T7.bdj, "pop"),
  cue(T7.n180 - 0.4, "whoosh-soft"),
  cue(T7.n180, "sparkle-twinkle"),
  cue(T7.teeth - 0.4, "whoosh-soft"),
  cue(T7.teeth, "pop"),
  cue(T7.eyes, "click"),
  cue(T7.skin, "click"),
  cue(T7.hair, "click"),
  cue(T7.width, "click"),
  cue(T7.light, "click"),
  cue(T7.normal, "pop-small"),
  cue(T7.white, "sparkle-twinkle"),
  cue(T7.decay, "pop"),
  cue(T7.four - 0.3, "whoosh-soft"),
  cue(T7.social, "pop-small"),
  cue(T7.intellect, "pop-small"),
  cue(T7.adjust, "pop-small"),
  cue(T7.relation, "pop-small"),
  cue(T7.all4, "ding"),
  cue(T7.lessInt, "click"),
  cue(T7.lessSoc, "click"),
  cue(T7.lessStab, "click"),
  cue(T7.lessHappy, "click"),
  cue(F_DECAY.start + 0.05, "whoosh"),
  cue(T7.month, "ding"),
  cue(T7.laugh, "pop"),
  cue(T7.flick, "swipe"),
  cue(T7.back, "swipe"),
  cue(T7.bell, "deskbell", 0.5),
  cue(T7.software, "pop-small"),
  cue(T7.five, "ding"),
];
