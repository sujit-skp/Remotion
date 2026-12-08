// Story 15 v2 · ACT 2 (Part 2): "Here is the first thing…" → "…the morning routine of an entire civilization." (Claude)
//  A  MOUTH WORLD (opens from the stopwatch's paper face): bacteria everywhere + real plaque micrograph ("never a clean
//     mouth") → HOUR 1 → polished tooth → pellicle glaze (can't see ✗, can't taste ✗, shield) → HOUR 6/8/12 → pioneer
//     bacteria land (Velcro), divide, glue (real biofilm SEM) → DAY 1: tongue swipe, glass ✗ → fuzzy sweater → textbook
//     "MUCIN PLAQUE" → vintage "THE FILM" card → sepia wipe.
//  B  1900s ROOM (own set, host Trump): real Colgate 1913 / Pebeco 1909 / Kolynos ads + "7 in 100 cabinets" → Claude
//     Hopkins (name tag; no free portrait) + friend with Pepsodent (real tooth-powder bottle photo) → arms crossed →
//     failed tubes ✗ → book stack → open book, highlighted line → lightbulb → CAVITIES ✗ GUM BIOLOGY ✗ → itch squiggles →
//     billboard ad line between two real 1929 Pepsodent magazine ads → tongue swipe → 7% → 65% bars + real school
//     toothbrush-drill photo.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { DIVE_END } from "./act1";
import { ARCHIVE, ArchiveItem } from "./archive";
import { cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, Hopkins, INK, NameTag, O, PAL, Person } from "./lib/cast";
import { HIST, HIST_W, AdQuote, CabinetGrid, DESK_TOP, HistoryRoom, OpenBook, Tube, TwoBars } from "./lib/history";
import { HostLive } from "./lib/host";
import { NoSign, Sparkle, T, TeethRow, fit, textW } from "./lib/home";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Cocci, Swarm } from "./lib/microbes";
import { FEET } from "./lib/places";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { MOUTH, MOUTH_W, MouthWorld } from "./lib/sets";
import { EraBadge, SvgImg } from "./lib/ui";
import { Travel, TravelShot, travelEnd } from "./lib/travel";
import { CamKey, SafeShot, useSid, walk } from "./lib/view";
import { at, endOf } from "./lib/words";

const here = at("Here is the first thing");
const catchier = at("catchier");
const early = at("In the early 1900s");
const T2 = {
  here,
  clean: at("had a clean mouth", here),
  watch: at("Watch what happens in the very first hour"),
  polished: at("polished to a squeak"),
  minutes: at("within minutes proteins"),
  pellicle: at("acquired pellicle"),
  see: at("You cant see it"),
  taste: at("You cant taste it"),
  protect: at("protect your teeth from friction"),
  six: at("Wait six hours"),
  eight: at("Eight hours"),
  twelve: at("Twelve hours"),
  pioneer: at("Early pioneer bacteria"),
  velcro: at("like Velcro"),
  dividing: at("start dividing"),
  glue: at("sugar based glue"),
  day1: at("By the end of Day 1"),
  tongue: at("run your tongue across the front", here),
  glass: at("feel glass"),
  sweater: at("fuzzy sweater"),
  mucin: at("mucin plaque"),
  exec: at("advertising executive"),
  film: at("the film", catchier),
  filmEnd: endOf("the film", catchier),
  early,
  seven: at("seven percent", early),
  hopkins: at("Claude Hopkins", early),
  friend: at("old friend"),
  pepsodent: at("called Pepsodent"),
  notInt: at("wasnt interested"),
  dozens: at("Dozens of toothpastes"),
  pushing: at("kept pushing"),
  textbooks: at("dental textbooks", early),
  buried: at("Buried in the middle"),
  reference: at("found a reference"),
  genius: at("something genius"),
  lecture: at("lecture people"),
  cavities: at("cavities or gum biology"),
  sensation: at("physical sensation"),
  itch: at("into an itch"),
  billboards: at("billboards and magazine ads"),
  justRun: at("Just run your tongue"),
  feelFilm: at("Youll feel a film"),
  offColor: at("off color"),
  tell: at("Tell a human being"),
  fiveSec: at("five seconds ago"),
  tenYears: at("Within ten years"),
  sixtyFive: at("sixty five percent"),
  rewired: at("rewired the morning routine"),
};
export const ACT2_END = mid("entire civilization", "Now heres the catch", 0);
/** Mouth → 1900s: a sepia circle grows from the "THE FILM" card over the pause after "the film." */
const SWAP2 = (T2.filmEnd + T2.early) / 2;
const SEPIA = "#d9b98a";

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

const Framed: React.FC<{ readonly item: ArchiveItem; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly t: number; readonly label?: string; readonly sepia?: boolean }> = ({
  item,
  x,
  y,
  w,
  h,
  p,
  t,
  label,
  sepia,
}) => {
  const id = `f2${useSid()}`;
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

const Eye: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x - 44} ${y} Q ${x} ${y - 34} ${x + 44} ${y} Q ${x} ${y + 34} ${x - 44} ${y} Z`} fill="#ffffff" />
    <circle cx={x} cy={y} r={14} fill={PAL.blue} />
    <circle cx={x} cy={y} r={6} fill={INK} stroke="none" />
  </g>
);
const TongueIcon: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x - 34} ${y - 30} L ${x - 34} ${y + 6} Q ${x} ${y + 56} ${x + 34} ${y + 6} L ${x + 34} ${y - 30} Z`} fill="#f27a8a" />
    <path d={`M ${x} ${y - 24} L ${x} ${y + 14}`} stroke="#c95668" strokeWidth={3} />
  </g>
);
const Shield: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g {...O} strokeWidth={2.6}>
    <path d={`M ${x} ${y - 52} L ${x + 44} ${y - 34} L ${x + 38} ${y + 14} Q ${x} ${y + 52} ${x - 38} ${y + 14} L ${x - 44} ${y - 34} Z`} fill="#8fd3ff" />
    <path d={`M ${x - 16} ${y - 2} L ${x - 4} ${y + 12} L ${x + 18} ${y - 16}`} fill="none" stroke={INK} strokeWidth={5} />
  </g>
);
const Bulb: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={clamp01(p * 1.6)} {...O} strokeWidth={2.6}>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = -Math.PI / 2 + (i - 2) * 0.55;
        return <path key={i} d={`M ${Math.cos(a) * 62} ${Math.sin(a) * 62} L ${Math.cos(a) * 84} ${Math.sin(a) * 84}`} stroke="#e9b949" strokeWidth={6} />;
      })}
      <path d="M -30 10 Q -46 -12 -38 -32 Q -24 -58 0 -58 Q 24 -58 38 -32 Q 46 -12 30 10 L 22 26 L -22 26 Z" fill="#ffe14d" />
      <rect x={-20} y={26} width={40} height={22} rx={5} fill="#9aa3ad" />
    </g>
  );

// ================================================================== A · MOUTH
const MOUTH_KEYS: readonly CamKey[] = [
  [DIVE_END, 1.0, 1500, 540],
  [T2.watch, 1.0, 1500, 540],
  [T2.watch + 1.2, 1.35, MOUTH.front, 430],
  [T2.six, 1.35, MOUTH.front, 430],
  [T2.pioneer, 1.25, MOUTH.front + 60, 470],
  [T2.day1, 1.25, MOUTH.front + 60, 470],
  [T2.mucin, 1.15, MOUTH.front + 250, 430],
  [T2.filmEnd + 0.4, 1.15, MOUTH.front + 250, 430],
];

const PIONEERS: readonly (readonly [number, number])[] = [
  [-60, 300],
  [40, 340],
  [-30, 420],
  [55, 470],
  [-55, 530],
  [20, 560],
];

const MouthBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const paper = 1 - ease(now, DIVE_END, DIVE_END + 0.7);
  const pellicle = ease(now, T2.minutes, T2.pellicle + 0.6);
  const biofilm = 0.35 * ease(now, T2.glue, T2.glue + 1.5) + 0.25 * ease(now, T2.day1, T2.sweater + 0.5);
  const swarmO = ease(now, DIVE_END, DIVE_END + 0.8) * (1 - ease(now, T2.watch + 0.4, T2.watch + 1.4));
  const hourLabel = now < T2.watch ? "" : now < T2.six ? "HOUR 1" : now < T2.eight ? "HOUR 6" : now < T2.twelve ? "HOUR 8" : now < T2.day1 ? "HOUR 12" : "DAY 1";
  const hourKey = now < T2.six ? T2.watch : now < T2.eight ? T2.six : now < T2.twelve ? T2.eight : now < T2.day1 ? T2.twelve : T2.day1;
  const fx = MOUTH.front;
  const swipe = ease(now, T2.tongue + 0.1, T2.tongue + 1.6);
  const knit = ease(now, T2.sweater, T2.sweater + 0.8);
  const filmCard = pop(now, T2.film - 0.1);
  const wipe = ease(now, T2.filmEnd - 0.05, SWAP2);
  // screen position of the "THE FILM" card for the wipe centre (camera holds there)
  const cardSX = 960 + (fx + 300 - (fx + 250)) * 1.15;
  const cardSY = 540 + (130 - 430) * 1.15;
  return (
    <>
      <SafeShot now={now} keys={MOUTH_KEYS} worldW={MOUTH_W}>
        <MouthWorld pellicle={pellicle} biofilm={biofilm} now={now}>
          {swarmO > 0.01 && <Swarm x={420} y={200} w={2000} h={640} n={28} seed={7} now={now} s={0.95} opacity={swarmO} />}
          <Framed item={ARCHIVE.dentalPlaqueGramStain} x={1980} y={150} w={330} h={196} p={pop(now, T2.clean - 0.3) * (1 - ease(now, T2.watch + 0.4, T2.watch + 1.0))} t={(now - T2.clean) / 5} label="REAL PLAQUE BACTERIA" />
          <Pill x={MOUTH.front + 200} y={720} t="NEVER A CLEAN MOUTH" p={pop(now, T2.clean) * (1 - ease(now, T2.watch, T2.watch + 0.4))} size={40} />
          {hourLabel && (
            <g opacity={ease(now, T2.watch, T2.watch + 0.4) * (1 - ease(now, T2.mucin - 0.4, T2.mucin))}>
              <circle cx={fx - 380} cy={130} r={62} fill={PAL.paper} stroke={INK} strokeWidth={3} />
              <path d={`M ${fx - 380} 130 L ${fx - 380 + Math.sin(now * 2.4) * 46} ${130 - Math.cos(now * 2.4) * 46}`} stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
              <path d={`M ${fx - 380} 130 L ${fx - 380 + Math.sin(now * 0.4) * 30} ${130 - Math.cos(now * 0.4) * 30}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
              <circle cx={fx - 380} cy={130} r={7} fill={INK} />
              <g transform={`translate(${fx - 300} 152) scale(${0.85 + 0.15 * Math.min(1, pop(now, hourKey))})`}>
                <T x={0} y={0} t={hourLabel} size={64} c={PAL.navy} anchor="start" />
              </g>
            </g>
          )}
          {/* polisher on "polished to a squeak" */}
          {now > T2.polished - 0.3 && now < T2.minutes + 0.4 && (
            <g opacity={ease(now, T2.polished - 0.3, T2.polished) * (1 - ease(now, T2.minutes, T2.minutes + 0.4))} {...O} strokeWidth={2.6}>
              <path d={`M ${fx + 70} 360 L ${fx + 380} 170 L ${fx + 410} 200 L ${fx + 100} 392 Z`} fill="#c9d3dd" />
              <circle cx={fx + 64} cy={380} r={30} fill="#7fd6c4" />
              {[0, 1, 2].map((i) => {
                const a = now * 14 + (i * Math.PI * 2) / 3;
                return <path key={i} d={`M ${fx + 64} 380 L ${fx + 64 + Math.cos(a) * 26} ${380 + Math.sin(a) * 26}`} stroke={INK} strokeWidth={3} />;
              })}
            </g>
          )}
          {/* saliva proteins settling into the glaze */}
          {now > T2.minutes && now < T2.pellicle + 1.2 &&
            Array.from({ length: 22 }, (_, i) => {
              const t0 = T2.minutes + (i % 11) * 0.12;
              const k = ease(now, t0, t0 + 1.0);
              const x = fx - 100 + ((i * 37) % 200);
              return <circle key={i} cx={x} cy={lerp(40, 260 + ((i * 53) % 330), k)} r={7} fill="#7cc3f0" stroke={INK} strokeWidth={1.4} opacity={1 - ease(now, T2.pellicle + 0.4, T2.pellicle + 1.2)} />;
            })}
          {/* polished: a gleam on the incisor */}
          {now > T2.polished - 0.1 && now < T2.minutes + 0.6 && (
            <>
              <Sparkle x={fx - 40} y={300} r={34} p={(now - T2.polished) * 2.2} />
              <Sparkle x={fx + 50} y={380} r={24} p={(now - T2.polished - 0.25) * 2.2} />
            </>
          )}
          <Pill x={fx} y={720} t="ACQUIRED PELLICLE" p={pop(now, T2.pellicle) * (1 - ease(now, T2.six - 0.2, T2.six + 0.2))} size={40} />
          {[
            { t: T2.see, x: fx + 200, el: <Eye x={fx + 200} y={135} /> },
            { t: T2.taste, x: fx + 360, el: <TongueIcon x={fx + 360} y={130} /> },
          ].map((c, i) =>
            pop(now, c.t) > 0.01 && now < T2.six ? (
              <g key={i} opacity={clamp01(pop(now, c.t) * 1.6)}>
                {c.el}
                <NoSign x={c.x} y={133} r={60} p={pop(now, c.t + 0.2)} />
              </g>
            ) : null,
          )}
          {now > T2.protect - 0.1 && now < T2.six && <g opacity={clamp01(pop(now, T2.protect) * 1.6)}><Shield x={fx + 520} y={135} /></g>}
          {/* pioneers drift down and stick, then divide */}
          {PIONEERS.map(([dx, y], i) => {
            const t0 = T2.pioneer + i * 0.18;
            if (now < t0) return null;
            const k = ease(now, t0, T2.velcro + 0.3 + i * 0.05);
            const sx = fx + dx + (i % 2 ? 420 : 300) * (1 - k);
            const sy = lerp(150, y, k);
            const div = pop(now, T2.dividing + i * 0.08);
            return (
              <g key={i}>
                <Cocci x={sx} y={sy} s={0.72} now={now} facing={i % 2 ? -1 : 1} />
                {div > 0.01 && <Cocci x={sx + (i % 2 ? -52 : 52) * Math.min(1, div)} y={sy + 30 * Math.min(1, div)} s={0.62 * Math.min(1, div)} now={now} facing={i % 2 ? 1 : -1} />}
              </g>
            );
          })}
          <Pill x={fx - 330} y={740} t="LIKE VELCRO" p={pop(now, T2.velcro) * (1 - ease(now, T2.dividing + 0.8, T2.dividing + 1.1))} size={34} />
          <Framed item={ARCHIVE.mixedCultureBiofilmSem} x={fx + 380} y={700} w={280} h={150} p={pop(now, T2.glue) * (1 - ease(now, T2.day1 - 0.3, T2.day1))} t={(now - T2.glue) / 5} label="REAL BIOFILM (SEM)" />
          {/* Day 1: tongue swipe, no glass, sweater */}
          {swipe > 0 && swipe < 1 && (
            <path d={`M ${fx - 300 + swipe * 600} 470 q 70 -90 150 0 q -70 64 -150 0 Z`} fill="#f27a8a" {...O} strokeWidth={2.6} />
          )}
          {now > T2.glass - 0.1 && now < T2.sweater + 0.2 && (
            <g opacity={clamp01(pop(now, T2.glass) * 1.6)}>
              <rect x={fx + 290} y={95} width={100} height={110} rx={10} fill="#e3f6ff" {...O} strokeWidth={2.6} />
              <path d={`M ${fx + 310} 115 L ${fx + 340} 150`} stroke="#ffffff" strokeWidth={8} />
              <T x={fx + 470} y={168} t="GLASS" size={40} c={PAL.navy} />
              <NoSign x={fx + 340} y={150} r={70} p={pop(now, T2.glass + 0.2)} />
            </g>
          )}
          {knit > 0.01 && (
            <g opacity={0.75 * knit} stroke="#b88f3e" strokeWidth={3} fill="none">
              {Array.from({ length: 6 }, (_, r) =>
                Array.from({ length: 4 }, (__, c) => <path key={`${r}-${c}`} d={`M ${fx - 72 + c * 44} ${290 + r * 50} l 11 14 l 11 -14`} />),
              )}
            </g>
          )}
          <Pill x={fx - 330} y={740} t="FUZZY SWEATER" p={pop(now, T2.sweater) * (1 - ease(now, T2.mucin - 0.3, T2.mucin))} size={34} />
          <g opacity={clamp01(pop(now, T2.mucin) * 1.6) * (1 - ease(now, T2.film - 0.2, T2.film + 0.1))}>
            <OpenBook x={fx + 330} y={130} s={0.34} hl={ease(now, T2.mucin + 0.2, T2.mucin + 0.9)} />
            <Pill x={fx + 250} y={720} t="MUCIN PLAQUE" p={pop(now, T2.mucin + 0.2)} size={40} />
          </g>
          {filmCard > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${fx + 300} 130) rotate(-4) scale(${Math.min(1.08, filmCard)})`} opacity={clamp01(filmCard * 1.6)}>
                <rect x={-190} y={-62} width={380} height={124} rx={10} fill="#f3e2c0" stroke="#5a3d22" strokeWidth={5} />
                <rect x={-176} y={-48} width={352} height={96} rx={6} fill="none" stroke="#5a3d22" strokeWidth={2} />
                <T x={0} y={24} t={"“THE FILM”"} size={62} c="#7a2a1c" />
              </g>
            </L>
          )}
        </MouthWorld>
      </SafeShot>
      {paper > 0.01 && <AbsoluteFill style={{ background: PAL.paper, opacity: paper }} />}
      {wipe > 0.001 && (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
          <circle cx={cardSX} cy={cardSY} r={wipe * 2300} fill={SEPIA} />
        </svg>
      )}
    </>
  );
};

// ================================================================== B · 1900s ROOM
const FRIEND_X0 = 1560;
const FRIEND_X1 = 1830;
const HOP_X = 2620;
// No sideways slides (user, 2026-12-01): chart → office = zoom out to both rooms, zoom in on the office; office →
// billboard = dive into Hopkins' "genius" lightbulb; billboard → result = dive into the real 1929 Pepsodent ad.
const H_BULB: Travel = { kind: "circle", start: T2.billboards - 1.4, dur: 1.3, x: HOP_X - 170, y: 290, r: 58, flash: "#fff6c8", innerBg: "#ffe9a0", fadeIn: [0.3, 0.7], lines: true };
const H_AD: Travel = { kind: "rect", start: T2.tenYears + 0.9 - 1.25, dur: 1.25, x: HIST.adR - 115, y: 400 - 165, w: 230, h: 330, fadeIn: [0.3, 0.7], flash: "#f3e2c0" };
const HIST_TRAVELS = [H_BULB, H_AD];
const HIST_KEYS: readonly CamKey[] = [
  [SWAP2, 1.0, 960, 540],
  [T2.seven - 0.3, 1.0, 960, 540],
  [T2.seven + 0.8, 1.2, HIST.chart - 60, 520],
  [T2.hopkins - 0.75, 1.2, HIST.chart - 60, 520],
  [T2.hopkins - 0.05, 1.0, (HIST.chart - 60 + HIST.desk) / 2, 540],
  [T2.hopkins + 0.75, 1.12, HIST.desk, 520],
  [T2.textbooks + 0.2, 1.12, HIST.desk, 520],
  [T2.buried + 0.3, 1.25, HIST.desk, 470],
  [H_BULB.start, 1.25, HIST.desk, 470],
  [travelEnd(H_BULB), 1.0, HIST.board, 540],
  [H_AD.start, 1.0, HIST.board, 540],
  [travelEnd(H_AD), 1.0, 5120, 540],
  [ACT2_END + 1, 1.03, 5120, 540],
];


const HistBody: React.FC<{ readonly now: number }> = ({ now }) => {
  const sepia = 1 - ease(now, SWAP2, SWAP2 + 0.7);
  const friendIn = now > T2.friend - 0.6;
  const fw = walk(now, T2.friend - 0.6, T2.pepsodent, FRIEND_X0, FRIEND_X1);
  const push = ease(now, T2.pushing, T2.pushing + 0.6) * 40;
  const books = Math.min(5, Math.floor(clamp01((now - T2.textbooks + 0.1) / 1.0) * 5 + (now > T2.textbooks - 0.1 ? 1 : 0)));
  const hostX = now < T2.hopkins ? HIST.hostA : now < T2.tenYears + 0.3 ? HIST.hostB : HIST.hostC;
  const hostIn = now < T2.hopkins ? pop(now, SWAP2 + 0.5) * (1 - ease(now, T2.hopkins - 0.4, T2.hopkins)) : now < T2.billboards ? 0 : now < T2.tenYears ? pop(now, T2.billboards + 0.4) * (1 - ease(now, T2.tenYears, T2.tenYears + 0.3)) : pop(now, T2.tenYears + 0.6);
  const hopExpr = now < T2.notInt ? "neutral" : now < T2.textbooks ? "sad" : now < T2.genius ? "worried" : "grin";
  const swipe = ease(now, T2.justRun + 0.3, T2.feelFilm + 0.6);
  const world = () => (
        <HistoryRoom>
          {/* ---- archive wall + 7 in 100 */}
          <Framed item={ARCHIVE.colgateRibbonDentalCream1913} x={HIST.colgate} y={380} w={250} h={348} p={pop(now, SWAP2 + 0.3)} t={(now - SWAP2) / 6} label="COLGATE, 1913" sepia />
          <Framed item={ARCHIVE.pebeco1909} x={HIST.adWide} y={250} w={520} h={180} p={pop(now, SWAP2 + 0.6)} t={(now - SWAP2) / 6} label="PEBECO AD, 1909" sepia />
          <Framed item={ARCHIVE.kolynosShowcard} x={HIST.adWide} y={560} w={200} h={250} p={pop(now, SWAP2 + 0.9)} t={(now - SWAP2) / 6} label="KOLYNOS" sepia />
          <T x={HIST.chart} y={378} t="7 IN 100 CABINETS" size={fit("7 IN 100 CABINETS", 420, 34)} c={PAL.navy} o={ease(now, T2.seven - 0.4, T2.seven)} />
          <CabinetGrid x={HIST.chart} y={575} p={ease(now, T2.seven - 0.4, T2.seven)} n={7} k={ease(now, T2.seven, T2.seven + 1.4)} />
          {/* ---- office */}
          <Framed item={ARCHIVE.pepsodentBottle} x={2845} y={340} w={160} h={240} p={pop(now, T2.pepsodent) * (1 - ease(now, H_BULB.start + 0.3, H_BULB.start + 0.6))} t={(now - T2.pepsodent) / 6} label="PEPSODENT" />
          {/* failed tubes on the shelf */}
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const x = HIST.shelf - 150 + i * 60;
            const p = pop(now, T2.dozens - 0.3 + i * 0.07);
            return p > 0.01 ? (
              <g key={i} opacity={clamp01(p * 1.6)}>
                <Tube x={x} y={200} c={[PAL.coral, PAL.sky, PAL.mustard, PAL.sage, PAL.plum, PAL.orange][i]} s={0.55} />
                {now > T2.dozens + 0.3 && <path d={`M ${x - 16} 120 L ${x + 16} 160 M ${x + 16} 120 L ${x - 16} 160`} stroke="#d8342c" strokeWidth={6} strokeLinecap="round" />}
              </g>
            ) : null;
          })}
          {now > T2.dozens + 0.2 && <T x={HIST.shelf} y={262} t="FAILED" size={40} c="#d8342c" o={ease(now, T2.dozens + 0.2, T2.dozens + 0.6) * (1 - ease(now, T2.textbooks, T2.textbooks + 0.4))} />}
          {/* book stack on the desk */}
          {Array.from({ length: books }, (_, i) => (
            <rect key={i} x={HIST.desk - 260 - (i % 2) * 8} y={DESK_TOP - 30 * (i + 1)} width={170} height={28} rx={4} fill={[PAL.blue, PAL.coral, PAL.sage, PAL.mustard, PAL.plum][i]} stroke={INK} strokeWidth={2.2} />
          ))}
          {/* friend + Hopkins */}
          {friendIn && <Person n={2} x={fw.x + push} y={FEET} scale={CAST_S} walkPhase={fw.walkPhase} facing={1} expression={now < T2.notInt ? "happy" : "worried"} hold={<Tube x={0} y={30} c="#2c8ad8" s={0.5} />} holdSpan={20} />}
          <Hopkins x={HOP_X} y={FEET} scale={CAST_S} facing={-1} expression={hopExpr} crossedArms={now > T2.notInt && now < T2.pushing + 0.8} />
          {now > T2.hopkins - 0.1 && <NameTag x={HOP_X + 20} y={140} name="CLAUDE HOPKINS" sub="ADVERTISING MAN" />}
          <OpenBook x={HIST.desk + 60} y={DESK_TOP - 80} s={0.42} p={pop(now, T2.buried) * (1 - ease(now, T2.billboards - 0.3, T2.billboards))} hl={ease(now, T2.reference, T2.reference + 1.2)} />
          {now > T2.reference + 0.6 && now < T2.billboards && <T x={HIST.desk + 120} y={DESK_TOP - 74} t="FILM" size={22} c="#7a2a1c" />}
          <Bulb x={HOP_X - 170} y={300} p={pop(now, T2.genius) * (1 - ease(now, T2.billboards - 0.3, T2.billboards))} />
          {[
            { t: T2.lecture, s: "CAVITIES", x: 2200 },
            { t: T2.cavities + 0.4, s: "GUM BIOLOGY", x: 2200 },
          ].map((c, i) => {
            const p = pop(now, c.t) * (1 - ease(now, T2.sensation, T2.sensation + 0.4));
            if (p <= 0.01) return null;
            const w = textW(c.s, 32) + 40;
            return (
              <g key={i} opacity={clamp01(p * 1.6)}>
                <rect x={c.x - w / 2} y={330 + i * 74 - 30} width={w} height={56} rx={12} fill={PAL.paper} stroke={INK} strokeWidth={2.4} />
                <T x={c.x} y={330 + i * 74 + 10} t={c.s} size={32} c={PAL.navy} />
                <path d={`M ${c.x - w / 2 + 10} ${330 + i * 74 + 18} L ${c.x + w / 2 - 10} ${330 + i * 74 - 18}`} stroke="#d8342c" strokeWidth={6} />
              </g>
            );
          })}
          {now > T2.sensation && now < T2.billboards && (
            <g opacity={ease(now, T2.sensation, T2.sensation + 0.4)}>
              <TeethRow x={2200} y={380} s={0.6} />
              {now > T2.itch &&
                [0, 1, 2].map((i) => (
                  <path key={i} d={`M ${2130 + i * 60} ${300 - Math.abs(Math.sin(now * 9 + i)) * 10} q 10 -16 20 0 q 10 16 20 0`} fill="none" stroke="#d8342c" strokeWidth={5} strokeLinecap="round" />
                ))}
            </g>
          )}
          {/* ---- billboard + real 1929 ads */}
          <Framed item={ARCHIVE.pepsodent1929_08} x={HIST.adL} y={400} w={230} h={330} p={pop(now, T2.billboards + 0.2)} t={(now - T2.billboards) / 6} label="PEPSODENT, 1929" sepia />
          <Framed item={ARCHIVE.pepsodent1929_11} x={HIST.adR} y={400} w={230} h={330} p={pop(now, T2.billboards + 0.5)} t={(now - T2.billboards) / 6} label="PEPSODENT, 1929" sepia />
          <T x={HIST.board} y={232} t="PEPSODENT" size={54} c="#b23a2a" o={ease(now, T2.billboards + 0.2, T2.billboards + 0.6)} />
          <AdQuote x={HIST.board} y={306} w={660} lines={["JUST RUN YOUR TONGUE", "ACROSS YOUR TEETH.", "YOU'LL FEEL A FILM"]} p={[pop(now, T2.justRun), pop(now, T2.justRun + 0.7), pop(now, T2.feelFilm)]} />
          {now > T2.offColor - 0.6 && (
            <g opacity={ease(now, T2.offColor - 0.6, T2.offColor)}>
              <T x={HIST.board} y={520} t="AND THAT'S WHAT MAKES" size={fit("AND THAT'S WHAT MAKES", 620, 34)} c="#3a2a1c" />
              <T x={HIST.board} y={558} t="YOUR TEETH LOOK OFF-COLOR" size={fit("YOUR TEETH LOOK OFF-COLOR", 620, 34)} c="#3a2a1c" />
            </g>
          )}
          {now > T2.tell - 0.2 && (
            <g opacity={ease(now, T2.tell - 0.2, T2.tell + 0.3) * (1 - ease(now, T2.tenYears, T2.tenYears + 0.4))}>
              <TeethRow x={HIST.board} y={606} s={0.32} />
              {swipe < 1 && <path d={`M ${HIST.board - 90 + ((now - T2.tell) % 1.6) * 110} 614 q 22 -26 44 0 q -22 20 -44 0 Z`} fill="#f27a8a" stroke={INK} strokeWidth={2} />}
            </g>
          )}
          {/* ---- result */}
          <T x={HIST.bars} y={262} t="HOMES WITH TOOTHPASTE" size={fit("HOMES WITH TOOTHPASTE", 480, 34)} c={PAL.navy} o={ease(now, T2.tenYears, T2.tenYears + 0.4)} />
          {now > T2.tenYears - 0.1 && <TwoBars x={HIST.bars} y={680} a={7} b={65} ka={ease(now, T2.tenYears, T2.tenYears + 0.6)} kb={ease(now, T2.sixtyFive - 0.3, T2.sixtyFive + 1.0)} la="BEFORE" lb="10 YRS ON" />}
          <Framed item={ARCHIVE.schoolToothbrushDrillEngland} x={HIST.drill} y={400} w={420} h={304} p={pop(now, T2.rewired)} t={(now - T2.rewired) / 6} label="SCHOOL TOOTHBRUSH DRILL" sepia />
          {/* host */}
          {hostIn > 0.01 && (
            <g opacity={clamp01(hostIn * 1.5)}>
              <HostLive now={now} x={hostX} y={FEET} scale={HOST_S} pose="rest" facing={hostX === HIST.hostB ? 1 : -1} />
            </g>
          )}
        </HistoryRoom>
  );
  return (
    <>
      <TravelShot now={now} keys={HIST_KEYS} worldW={HIST_W} shot="19dno8l" travels={HIST_TRAVELS} render={world} />
      <EraBadge text="EARLY 1900s" pop={ease(now, SWAP2 + 0.4, SWAP2 + 0.9) * (1 - ease(now, T2.hopkins - 0.3, T2.hopkins + 0.2))} />
      {sepia > 0.01 && <AbsoluteFill style={{ background: SEPIA, opacity: sepia }} />}
    </>
  );
};

export const ACT2_SCENES = [mkScene("A2-Mouth", DIVE_END, SWAP2, MouthBody), mkScene("A2-1900s", SWAP2, ACT2_END, HistBody)];

export const ACT2_SFX: SfxCue[] = [
  cue(DIVE_END + 0.1, "whoosh-soft"),
  cue(T2.clean - 0.3, "camera-shutter"),
  cue(T2.watch, "clock-tick"),
  cue(T2.watch + 1.0, "whoosh-soft"),
  cue(T2.polished, "sparkle-twinkle"),
  cue(T2.pellicle, "pop"),
  cue(T2.see + 0.2, "click"),
  cue(T2.taste + 0.2, "click"),
  cue(T2.protect, "ding"),
  cue(T2.six, "clock-tick"),
  cue(T2.eight, "clock-tick"),
  cue(T2.twelve, "clock-tick"),
  cue(T2.pioneer, "pop-small"),
  cue(T2.velcro, "squeak", 0.5),
  cue(T2.dividing, "pop"),
  cue(T2.glue, "splat", 0.5),
  cue(T2.day1, "ding"),
  cue(T2.tongue + 0.1, "swipe"),
  cue(T2.glass + 0.2, "click"),
  cue(T2.sweater, "pop-small"),
  cue(T2.mucin, "marker"),
  cue(T2.film - 0.1, "pop"),
  cue(T2.filmEnd, "whoosh"),
  cue(SWAP2 + 0.3, "camera-shutter"),
  cue(T2.seven, "ding"),
  cue(T2.hopkins - 0.7, "whoosh-soft"),
  cue(T2.hopkins, "pop"),
  cue(T2.friend - 0.5, "footsteps"),
  cue(T2.pepsodent, "camera-shutter"),
  cue(T2.notInt, "boing"),
  cue(T2.dozens + 0.3, "click"),
  cue(T2.pushing, "swipe"),
  cue(T2.textbooks, "pop-small"),
  cue(T2.buried, "swipe"),
  cue(T2.reference, "marker"),
  cue(T2.genius, "heavenly-shimmer", 0.6),
  cue(T2.lecture, "click"),
  cue(T2.cavities + 0.4, "click"),
  cue(T2.itch, "pop-small"),
  cue(H_BULB.start + 0.05, "whoosh"),
  cue(T2.billboards + 0.3, "camera-shutter"),
  cue(T2.justRun, "pop"),
  cue(T2.feelFilm, "pop"),
  cue(T2.tell, "swipe"),
  cue(T2.fiveSec, "ding"),
  cue(H_AD.start + 0.05, "whoosh-soft"),
  cue(T2.sixtyFive, "ding"),
  cue(T2.rewired, "camera-shutter"),
];
