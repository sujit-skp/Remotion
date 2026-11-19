// Story 11 · Part 2: the end of Ch 1 — Lustig sells the Eiffel Tower (Paris 1925) + SKIT 1 + the bridge into Ch 2, from
// "To see how strong the dishonesty principle can be…" (PART1_END) to "…your alarm bell instead." (PART2_END, in the pause
// before "Picture it."). Script: Stories/11 howScammersStealYourMoney/script-beats.md (CHAPTER 1, second half).
//  A  HQ (Part 1's last shot): the screen shows the DISHONESTY card again, "→ PARIS 1925" → sepia MatchFill
//  B  PARIS 1925, Lustig's room: the real 1925 tower photo on the easel (Trump beside it) → the real 1931 Lustig photo
//     (real photo first) → cartoon Lustig reads the paper (repairs cost a fortune) → FOR SALE → forged letterhead +
//     DEPUTY DIRECTOR-GENERAL → camera through the doorway into the hotel suite
//  C  THE SUITE: dealers + Poisson; SCRAP stamp on the tower; "TOP SECRET"; Poisson's podium dream; ? ? ?; Lustig's
//     "confession", the envelope slides over; ?s → lightbulb; THE BRIBE = PROOF; ≈ 70,000 francs (one account); Lustig
//     leaves for Austria; Poisson hides behind a newspaper, red-faced; Lustig tries again → police whistle → America
//  D  Back to the easel: the real Alcatraz 1934 photo; NEW YORK 1935 → PITTSBURGH → ALCATRAZ
//  E  SKIT 1 in the suite (voiced, no mouths): Ethan + Pink Brain, a salesman with a Golden Gate Bridge brochure, $50
//     under the table, the wallet flies → coral MatchFill → HQ: binder tab 1 closes → the wall screen shows Ethan at his
//     kitchen table (bills, TUESDAY) → ScreenThrough into the flat; a red alarm bell glows over his head.
// Facts: review.md (Lustig: Wikipedia + review notes — 1925, forger, ministry title, hotel, Poisson, ~70,000 francs "by one
// account", Austria, second attempt failed, 1935 New York, rope escape, Pittsburgh, Alcatraz). Archival: credits on frames.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { FEET } from "../hook";
import { Chip, Svg, ThoughtCloud } from "../lib/bits";
import { Dealer, Ethan, INK, Lustig, NameTag, PAL, Poisson } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ, HQ_FEET, HQ_W, SCREEN, SPOT } from "../lib/hq";
import {
  CAFE,
  EASEL,
  PARIS_FEET,
  PARIS_W,
  ParisWorld,
  SUITE,
  SUITE_X,
} from "../lib/paris";
import { PinkBrain } from "../lib/PinkBrain";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, circlePath, rectPath, sparkPlan } from "../lib/neonFx";
import { Phone } from "../lib/places";
import { Flat } from "../lib/sets";
import { MatchFill, ScreenThrough } from "../lib/transitions";
import { EraBadge, SvgImg, Txt } from "../lib/ui";
import {
  CamKey,
  SafeShot,
  rectOnScreen,
  screenPos,
  useSid,
  walk,
} from "../lib/view";
import { at, endOf } from "../lib/words";
import { HQView, PART1_END, PRS, ScreenContent, pop } from "../part1/ch1";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) =>
  smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));
const O = {
  stroke: INK,
  strokeWidth: 2.4,
  strokeLinejoin: "round" as const,
  strokeLinecap: "round" as const,
};
const SEPIA = "#FF2E88";

const A0 = PART1_END;
const T = {
  dishonesty: at("dishonesty principle", A0),
  hundred: at("a hundred years", A0),
  paris: at("To Paris", A0),
  parisEnd: endOf("To Paris", A0),
  y1925: at("In 1925", A0),
  lustig: at("Victor Lustig", A0),
  count: at("Count", A0),
  read: at("read a newspaper", A0),
  tower: at("Eiffel Tower", A0),
  keeping: at("Keeping it painted", A0),
  expensive: at("getting expensive", A0),
  idea: at("Lustig had an idea", A0),
  sell: at("He would sell it", A0),
  forger: at("forger", A0),
  posed: at("posed as", A0),
  deputy: at("deputy director", A0),
  ministry: at("Ministry of Posts", A0),
  invited: at("He invited", A0),
  dealers: at("scrap-metal dealers", A0),
  hotel: at("an expensive hotel", A0),
  torn: at("torn down", A0),
  scrap: at("for scrap", A0),
  secret: at("stay secret", A0),
  outraged: at("outraged", A0),
  poisson: at("André Poisson", A0),
  rise: at("hungry to rise", A0),
  strange: at("felt strange", A0),
  why1: at("Why the secrecy", A0),
  why2: at("Why a hotel room", A0),
  confession: at("made a confession", A0),
  salary: at("his salary", A0),
  bribe: at("asking for a bribe", A0),
  relaxed: at("Poisson relaxed", A0),
  crooked: at("A crooked official", A0),
  real: at("That felt real", A0),
  proof: at("The bribe was the proof", A0),
  proofEnd: endOf("was the proof", A0),
  paid: at("Poisson paid", A0),
  seventy: at("seventy thousand francs", A0),
  austria: at("left for Austria", A0),
  never: at("never went to the police", A0),
  caught: at("He'd been caught", A0),
  complain: at("Who do you complain", A0),
  cameBack: at("Lustig even came back", A0),
  again: at("same trick", A0),
  wind: at("police got wind", A0),
  america: at("fled to America", A0),
  y1935: at("In 1935", A0),
  counterfeit: at("for counterfeiting", A0),
  newYork: at("New York", A0),
  escaped: at("escaped from jail", A0),
  pittsburgh: at("Pittsburgh", A0),
  alcatraz: at("on Alcatraz", A0),
  alcEnd: endOf("on Alcatraz", A0),
  // skit 1
  skit: at("Brain, a man in a nice suit", A0),
  golden: at("Golden Gate Bridge", A0),
  hotelRoom: at("In a hotel room", A0),
  lookUp: at("Don't look it up", A0),
  amateurs: at("for amateurs", A0),
  fifty: at("fifty dollar bribe", A0),
  aBribe: at("A bribe!", A0),
  gov: at("works for the government", A0),
  wallet: at("Give him the wallet", A0),
  skitEnd: endOf("other buyers get here", A0),
  // back to HQ → the flat
  century: at("Lustig showed a century ago", A0),
  seeWorld: endOf("already see the world", A0),
  butWhat: at("But what if you're not", A0),
  honest: at("you're honest", A0),
  bills: at("paying bills", A0),
  tuesday: at("on a Tuesday", A0),
  skips: at("skips your clever brain", A0),
  alarm: at("your alarm bell", A0),
  instead: endOf("alarm bell instead", A0),
};
export const PART2_END = (T.instead + at("Picture it", A0)) / 2;

// ================================================================ A · HQ (Part 1's last shot) → sepia wipe
const FILL = { at: T.parisEnd + 0.05, dur: 0.6 };
const REVEAL = { at: FILL.at + FILL.dur, dur: 0.75 };

/** The DISHONESTY card again on the wall screen, then "→ PARIS 1925" (design space 1920 × 1080). */
const DisSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = smooth(ramp(now, T.dishonesty - 0.4, T.dishonesty));
  if (p <= 0.01) return null;
  const d = PRS[3];
  return (
    <g opacity={p}>
      <rect
        x={0}
        y={0}
        width={1920}
        height={1080}
        fill="#130D26"
        stroke="none"
      />
      <g transform="translate(960 470) scale(1.18)">
        <rect
          x={-520}
          y={-290}
          width={1040}
          height={540}
          rx={34}
          fill="#0B0E1C"
          {...O}
          strokeWidth={4}
        />
        <rect
          x={-520}
          y={-290}
          width={1040}
          height={100}
          rx={34}
          fill={d.color}
          stroke="none"
        />
        <NeonLine d={rectPath(-520, -290, 1040, 540, 34)} color={d.color === PAL.navy ? NEON.cyan : d.color} w={3.4} />
        <Txt x={0} y={-222} t={`4 · ${d.name}`} size={60} color={PAL.paper} />
        <g transform="translate(-270 30) scale(1.3)">
          <d.Icon />
        </g>
        <Txt x={200} y={80} t="how strong is it?" size={42} color={PAL.navy} />
      </g>
      <Chip
        x={960}
        y={960}
        t="→ PARIS · 1925"
        p={pop(now, T.paris)}
        size={56}
        color={PAL.paper}
        fill={SEPIA}
      />
    </g>
  );
};

// ================================================================ B–E · the Paris world
type Pk = readonly [number, number, number];
const ROOM: Pk = [1.2, 860, 560]; // Lustig's room: cafe + easel + Trump
const EASEL_C: Pk = [1.35, 1010, 520]; // easel close (photo + chips + Trump)
const SUITE_C: Pk = [1.2, 2580, 560]; // the suite: table, dealers, Lustig, window
const SUITE_L: Pk = [1.3, 2620, 540]; // closer on the table (Trump by the window stays in)
const k = (t: number, p: Pk): CamKey => [t, p[0], p[1], p[2]];
// the camera stays on the easel for "…a confidential meeting at an expensive hotel" (Flow still s02 of a 1925 suite),
// then glides into the drawn suite
const TO_SUITE = { a: T.hotel + 0.4, b: T.hotel + 2.0 };
const TO_EASEL = { a: T.america + 0.6, b: T.y1935 + 0.3 };
const TO_SKIT = { a: T.alcEnd + 0.15, b: T.skit + 0.5 };
export const PARIS_KEYS: readonly CamKey[] = [
  k(REVEAL.at, EASEL_C),
  k(T.read - 0.4, EASEL_C),
  k(T.read + 0.6, ROOM),
  k(TO_SUITE.a, ROOM),
  k(TO_SUITE.b, SUITE_C),
  k(T.rise - 0.2, SUITE_C),
  k(T.rise + 0.8, SUITE_L),
  k(T.paid - 0.3, SUITE_L),
  k(T.paid + 0.5, SUITE_C),
  k(TO_EASEL.a, SUITE_C),
  k(TO_EASEL.b, EASEL_C),
  k(TO_SKIT.a, EASEL_C),
  k(TO_SKIT.b, SUITE_C),
  k(T.skitEnd + 1, SUITE_C),
];
const PARIS_WW = PARIS_W - 80; // the suite has no bleed on its right edge

/** What hangs on the easel when (every swap gets a short white flash). Real photos only; credits from each Commons page
 *  (media/archival-credits.json). `fit: "meet"` shows the whole print on a paper mount (landscape / page scans). */
type EaselItem = { readonly from: number; readonly src: string; readonly fit: "slice" | "meet" | "left"; readonly name: string; readonly credit: string };
const EASEL_SEQ: readonly EaselItem[] = [
  { from: -1, src: "scam/archival/paris-expo-1925-night.jpg", fit: "slice", name: "PARIS · 1925", credit: "Agence Rol · BnF · public domain" },
  { from: T.lustig - 0.1, src: "scam/archival/lustig-1931.jpg", fit: "left", name: "VICTOR LUSTIG", credit: "1931 ID photo · US Dept of Justice · public domain" },
  { from: T.read, src: "scam/archival/eiffel-1925-night.jpg", fit: "slice", name: "EIFFEL TOWER · 1925", credit: "Rijksmuseum · CC0" },
  { from: T.invited + 0.1, src: "scam/flow/s02-paris-suite.jpg", fit: "slice", name: "AN EXPENSIVE HOTEL SUITE", credit: "Illustration · AI image" },
  { from: TO_EASEL.a, src: "scam/archival/lustig-1935.jpg", fit: "meet", name: "LUSTIG IN THE NEWS · 1935", credit: "1935 Philadelphia newspaper · public domain" },
  { from: T.counterfeit, src: "scam/archival/lustig-counterfeit-10.jpg", fit: "meet", name: "HIS FAKE $10 NOTE", credit: "US Dept of Justice · public domain" },
  { from: T.alcatraz - 0.2, src: "scam/archival/alcatraz-1934.jpg", fit: "slice", name: "ALCATRAZ · 1934", credit: "US National Archives · public domain" },
];
const easelAt = (now: number) => [...EASEL_SEQ].reverse().find((e) => now >= e.from) ?? EASEL_SEQ[0];

const EaselPhoto: React.FC<{ readonly now: number }> = ({ now }) => {
  const sid = useSid();
  const cur = easelAt(now);
  const flash = Math.max(...EASEL_SEQ.slice(1).map((e) => win(now, e.from, e.from + 0.1, 0.1, 0.25)));
  return (
    <g>
      <clipPath id={`easel${sid}`}>
        <rect x={EASEL.x} y={EASEL.y} width={EASEL.w} height={EASEL.h} />
      </clipPath>
      <g clipPath={`url(#easel${sid})`}>
        <EaselImg src={cur.src} fit={cur.fit} />
        <rect x={EASEL.x} y={EASEL.y} width={EASEL.w} height={EASEL.h} fill="#0B0E1C" opacity={flash * 0.8} stroke="none" />
      </g>
    </g>
  );
};

const EaselImg: React.FC<{ readonly src: string; readonly fit: EaselItem["fit"] }> = ({ src, fit }) =>
  fit === "slice" ? (
    <SvgImg src={src} x={EASEL.x} y={EASEL.y} w={EASEL.w} h={EASEL.h} fit="slice" />
  ) : (
    <g>
      <rect x={EASEL.x} y={EASEL.y} width={EASEL.w} height={EASEL.h} fill="#130C25" stroke="none" />
      {fit === "left" ? (
        // the 1931 ID photo has two views side by side: anchor left to show the front-facing one
        <g transform={`translate(${EASEL.x - 20} ${EASEL.y + 60})`}>
          <SvgImg src={src} x={0} y={0} w={EASEL.w * 1.7} h={EASEL.h - 120} fit="meet" />
        </g>
      ) : (
        <SvgImg src={src} x={EASEL.x + 14} y={EASEL.y + 14} w={EASEL.w - 28} h={EASEL.h - 28} fit="meet" />
      )}
    </g>
  );

const EaselPlate: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = easelAt(now);
  return (
    <g>
      <rect
        x={EASEL.x - 40}
        y={EASEL.y + EASEL.h + 40}
        width={EASEL.w + 80}
        height={84}
        rx={10}
        fill="#100B21"
        {...O}
      />
      <NeonLine d={rectPath(EASEL.x - 40, EASEL.y + EASEL.h + 40, EASEL.w + 80, 84, 10)} color={NEON.purple} w={2.2} glow={0.6} />
      <Txt
        x={EASEL.x + EASEL.w / 2}
        y={EASEL.y + EASEL.h + 82}
        t={p.name}
        size={32}
      />
      <Txt
        x={EASEL.x + EASEL.w / 2}
        y={EASEL.y + EASEL.h + 112}
        t={p.credit}
        size={17}
        color={NEON.text2}
      />
    </g>
  );
};

/** A small tower drawing for the SCRAP stamp / the skit's bridge brochure. */
const Bridge: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
}> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect
      x={-110}
      y={-70}
      width={220}
      height={140}
      rx={8}
      fill="#0F222D"
      {...O}
    />
    <path d="M -110 30 L 110 30" stroke="#246BFD" strokeWidth={6} />
    <path
      d="M -60 50 L -60 -50 M 60 50 L 60 -50"
      stroke="#FF3B3B"
      strokeWidth={8}
    />
    <path
      d="M -110 -10 Q -60 -60 -60 -50 Q 0 20 60 -50 Q 60 -60 110 -10"
      fill="none"
      stroke="#FF3B3B"
      strokeWidth={4}
    />
    <NeonLine d={rectPath(-110, -70, 220, 140, 8)} color={NEON.cyan} w={2.6} />
    <Txt x={0} y={64} t="GOLDEN GATE · FOR SALE" size={15} />
  </g>
);

const Envelope: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
}> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-28} width={92} height={56} rx={4} fill="#120C25" {...O} />
    <path d="M -46 -28 L 0 6 L 46 -28" fill="none" {...O} />
    <NeonLine d={rectPath(-46, -28, 92, 56, 4)} color={NEON.green} w={2.4} />
  </g>
);
const Bulb: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly p: number;
}> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`}>
      <circle cx={0} cy={-12} r={74} fill={NEON.cyan} opacity={0.16} stroke="none" />
      <path
        d="M -26 18 Q -42 -6 -36 -24 Q -28 -50 0 -50 Q 28 -50 36 -24 Q 42 -6 26 18 Z"
        fill="#DFFBFF"
        {...O}
        stroke="#0E1330"
      />
      <path d="M -10 14 L -10 -10 Q 0 -22 10 -10 L 10 14" fill="none" stroke={NEON.cyan} strokeWidth={3} strokeLinecap="round" />
      <NeonLine d="M -26 18 Q -42 -6 -36 -24 Q -28 -50 0 -50 Q 28 -50 36 -24 Q 42 -6 26 18 Z" color={NEON.cyan} w={3} />
      <rect
        x={-18}
        y={18}
        width={36}
        height={22}
        rx={4}
        fill="#7480A6"
        {...O}
      />
    </g>
  ) : null;
const Question: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly p: number;
}> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`}>
      <circle cx={0} cy={-16} r={34} fill="#0B0E1C" {...O} />
      <NeonLine d={circlePath(0, -16, 34)} color={NEON.purple} w={2.6} draw={Math.min(1, p * 1.15)} />
      <Txt x={0} y={0} t="?" size={48} color={PAL.navy} />
    </g>
  ) : null;

/** Lustig's position + pose over time (room → suite; leaves; returns; flees). */
const lustigAt = (now: number) => {
  if (now < TO_SUITE.a + 0.7)
    return { room: true, x: CAFE.chair, sitting: true };
  if (now < T.austria) return { room: false, x: LUSTIG_X, sitting: false };
  if (now < T.cameBack) {
    const w = walk(
      now,
      T.austria,
      T.austria + 2.2,
      LUSTIG_X,
      SUITE.table + 1250,
    );
    return {
      room: false,
      x: w.x,
      sitting: false,
      walkPhase: w.walkPhase,
      facing: 1 as const,
      bag: true,
    };
  }
  if (now < T.america) {
    const w = walk(
      now,
      T.cameBack,
      T.cameBack + 1.6,
      SUITE.table + 1250,
      LUSTIG_X,
    );
    return {
      room: false,
      x: w.x,
      sitting: false,
      walkPhase: w.walkPhase,
      facing: -1 as const,
    };
  }
  const w = walk(now, T.america, T.america + 1.4, LUSTIG_X, SUITE.table + 1250);
  return {
    room: false,
    x: w.x,
    sitting: false,
    walkPhase: w.walkPhase,
    facing: 1 as const,
    bag: true,
  };
};

// Trump presents the easel photos, then walks out through the doorway: the suite and the skit play without him
// (user, 2026-11-12: "host can disappear some time").
const TRUMP_SUITE = SUITE_X + 260;
/** Trump's spot: by the easel (room) or at the suite door; he hops between them with the camera. */
const trumpAt = (now: number) => {
  const legs: [number, number, number, number][] = [
    [TO_SUITE.a, TO_SUITE.b, 1530, TRUMP_SUITE],
    [TO_EASEL.a, TO_EASEL.b, TRUMP_SUITE, 1530],
    [TO_SKIT.a, TO_SKIT.b, 1530, TRUMP_SUITE],
  ];
  let x = 1530;
  let hop = 0;
  for (const [a, b, from, to] of legs) {
    if (now >= a) {
      const kk = smooth(clamp01((now - a) / (b - a)));
      x = lerp(from, to, kk);
      if (now < b) hop = Math.abs(Math.sin(kk * Math.PI * 3)) * 14;
    }
  }
  return { x, hop };
};

const Suitcase: React.FC = () => (
  <g>
    <rect x={-26} y={0} width={52} height={40} rx={6} fill="#272E5E" {...O} />
    <path d="M -10 0 L -10 -8 L 10 -8 L 10 0" fill="none" {...O} />
  </g>
);

const DEALERS = [
  { x: SUITE.table - 430, n: 0, f: 1 as const },
  { x: SUITE.table + 190, n: 1, f: -1 as const },
] as const;
const POISSON_X = SUITE.table - 235;
const LUSTIG_X = SUITE.table + 430;

const ParisView: React.FC<{ readonly now: number }> = ({ now }) => {
  const L = lustigAt(now);
  const tr = trumpAt(now);
  const inSkit = now >= TO_SKIT.b - 0.5;
  const atRoom = tr.x < SUITE_X;
  const facingT = -1 as const; // he stands right of the easel and right of the table: always faces left
  // left room
  const paper = smooth(ramp(now, T.read - 0.2, T.read + 0.3));
  const headline =
    pop(now, T.keeping) * (1 - smooth(ramp(now, T.idea, T.idea + 0.3)));
  const forSale =
    pop(now, T.sell) *
    (1 - smooth(ramp(now, T.invited - 0.3, T.invited))); // only on the tower photo
  const letter =
    pop(now, T.forger + 0.2) *
    (1 - smooth(ramp(now, T.invited - 0.3, T.invited)));
  const title =
    pop(now, T.deputy) *
    (1 - smooth(ramp(now, T.invited - 0.3, T.invited)));
  // suite
  const dealersOut = smooth(ramp(now, T.skit - 1.2, T.skit - 0.6));
  const scrap =
    pop(now, T.scrap) * (1 - smooth(ramp(now, T.poisson - 0.3, T.poisson)));
  const secret =
    pop(now, T.secret) * (1 - smooth(ramp(now, T.poisson - 0.3, T.poisson)));
  const podium =
    pop(now, T.rise) * (1 - smooth(ramp(now, T.strange, T.strange + 0.3)));
  const q = (t: number) =>
    pop(now, t) * (1 - smooth(ramp(now, T.real - 0.1, T.real + 0.3)));
  const bulb = pop(now, T.real) * (1 - smooth(ramp(now, T.paid, T.paid + 0.3)));
  const env = smooth(ramp(now, T.bribe, T.bribe + 0.8));
  const proof =
    pop(now, T.proof) * (1 - smooth(ramp(now, T.paid + 1.5, T.paid + 1.9)));
  const francs =
    pop(now, T.seventy) *
    (1 - smooth(ramp(now, T.austria + 1.5, T.austria + 1.9)));
  const shame = now >= T.never && now < T.skit - 0.6;
  const whistle =
    pop(now, T.wind) * (1 - smooth(ramp(now, TO_EASEL.a, TO_EASEL.a + 0.4)));
  const again =
    pop(now, T.again) * (1 - smooth(ramp(now, TO_EASEL.a, TO_EASEL.a + 0.4)));
  const americaChip =
    pop(now, T.america) * (1 - smooth(ramp(now, TO_EASEL.a, TO_EASEL.a + 0.4)));
  // skit
  // they walk in through the suite door once the camera has arrived (never through the left room)
  const enter = walk(
    now,
    TO_SKIT.b - 0.5,
    TO_SKIT.b + 0.9,
    SUITE_X + 60,
    SUITE.table - 430,
  );
  const brainIn = walk(
    now,
    TO_SKIT.b - 0.3,
    TO_SKIT.b + 1.1,
    SUITE_X + 40,
    SUITE.table - 200,
  );
  const brochure = pop(now, T.golden);
  const searchOff = smooth(ramp(now, T.lookUp, T.lookUp + 0.5));
  const fifty = smooth(ramp(now, T.fifty, T.fifty + 0.8));
  const walletK = smooth(ramp(now, T.wallet + 0.3, T.wallet + 1.1));
  const timeline = (t: number) => pop(now, t);
  return (
    <SafeShot now={now} keys={PARIS_KEYS} worldW={PARIS_WW}>
      <ParisWorld
        photo={<EaselPhoto now={now} />}
        plate={<EaselPlate now={now} />}
      >
        {/* ---------- left room: cartoon Lustig at the café table */}
        {L.room && (
          <g>
            <g transform={`translate(${CAFE.chair} ${PARIS_FEET})`}>
              <rect
                x={-70}
                y={-124}
                width={150}
                height={18}
                rx={6}
                fill={PAL.wood}
                {...O}
              />
              <rect
                x={-64}
                y={-106}
                width={14}
                height={106}
                fill={PAL.woodDark}
                {...O}
              />
              <rect
                x={62}
                y={-106}
                width={14}
                height={106}
                fill={PAL.woodDark}
                {...O}
              />
              <rect
                x={-88}
                y={-300}
                width={18}
                height={300}
                rx={6}
                fill={PAL.woodDark}
                {...O}
              />
            </g>
            <Lustig
              x={CAFE.chair}
              y={PARIS_FEET}
              scale={1.25}
              sitting
              expression={now > T.idea ? "smug" : "neutral"}
              hold={paper > 0.01 ? <Newspaper o={paper} /> : undefined}
              holdSpan={NEWS_SPAN}
              leftArm={paper > 0.01 ? undefined : 10}
              rightArm={paper > 0.01 ? undefined : 20}
            />
          </g>
        )}
        {/* headline about the repairs */}
        {headline > 0.01 && (
          <g
            transform={`translate(560 262) scale(${0.8 * Math.min(1.05, headline)})`}
          >
            <rect
              x={-220}
              y={-110}
              width={440}
              height={220}
              rx={10}
              fill="#140D28"
              {...O}
              strokeWidth={3}
            />
            <NeonLine d={rectPath(-220, -110, 440, 220, 10)} color={NEON.cyan} w={3} draw={Math.min(1, headline * 1.15)} />
            <Txt
              x={0}
              y={-62}
              t="LE JOURNAL · 1925"
              size={24}
              color={NEON.text2}
            />
            <Txt x={0} y={-14} t="TOWER REPAIRS" size={40} />
            <Txt x={0} y={32} t="COST A FORTUNE" size={40} />
            <g transform="translate(-120 72)">
              <path
                d="M -20 -16 L 20 -16 L 16 18 L -16 18 Z"
                fill="#7784A8"
                {...O}
              />
              <path d="M -20 -16 Q 0 -34 20 -16" fill="none" {...O} />
            </g>
            <g transform="translate(120 72) rotate(-20)">
              <path
                d="M -30 -14 L 18 -14 L 32 0 L 18 14 L -30 14 Z"
                fill={PAL.mustard}
                {...O}
              />
              <Txt x={-6} y={8} t="₣₣₣" size={18} />
            </g>
          </g>
        )}
        {/* FOR SALE sign hung on the easel corner (clear of the tower) */}
        {forSale > 0.01 && (
          <g
            transform={`translate(${EASEL.x + EASEL.w - 30} ${EASEL.y + 70}) rotate(12) scale(${Math.min(1.06, forSale)})`}
          >
            <path
              d="M -40 -46 L 0 -78 L 40 -46"
              fill="none"
              stroke={INK}
              strokeWidth={3}
            />
            <rect
              x={-90}
              y={-46}
              width={180}
              height={70}
              rx={8}
              fill={NEON.panel}
              {...O}
              stroke="none"
            />
            <NeonLine d={rectPath(-90, -46, 180, 70, 8)} color={NEON.pink} w={3.2} draw={Math.min(1, forSale * 1.15)} />
            <Txt x={0} y={2} t="FOR SALE" size={34} color={NEON.white} />
          </g>
        )}
        {/* forged letterhead + the title he posed with */}
        {letter > 0.01 && (
          <g
            transform={`translate(700 350) rotate(-3) scale(${Math.min(1.05, letter)})`}
          >
            <rect
              x={-240}
              y={-150}
              width={480}
              height={300}
              rx={6}
              fill="#100B21"
              {...O}
              strokeWidth={3}
            />
            <NeonLine d={rectPath(-240, -150, 480, 300, 6)} color={NEON.blue} w={3} draw={Math.min(1, letter * 1.15)} />
            <Txt
              x={0}
              y={-104}
              t="MINISTÈRE DES POSTES"
              size={24}
              color={PAL.navy}
            />
            <Txt x={0} y={-74} t="ET TÉLÉGRAPHES" size={24} color={PAL.navy} />
            {[0, 1].map((i) => (
              <path
                key={i}
                d={`M -170 ${40 + i * 26} L 60 ${40 + i * 26}`}
                stroke="#171F3D"
                strokeWidth={5}
              />
            ))}
            <Chip
              x={0}
              y={-12}
              t="DEPUTY DIRECTOR-GENERAL"
              p={title}
              size={26}
              color={PAL.paper}
              fill={PAL.navy}
            />
            <circle cx={160} cy={96} r={34} fill="#FF3B3B" {...O} />
            <circle
              cx={160}
              cy={96}
              r={20}
              fill="none"
              stroke="#0B0E1C"
              strokeWidth={3}
            />
            <Txt x={-110} y={122} t="(forged)" size={26} color={PAL.coral} />
          </g>
        )}
        {/* ---------- the suite */}
        {DEALERS.map((d, i) => (
          <Dealer
            key={d.n}
            x={d.x}
            y={PARIS_FEET}
            scale={1.2}
            n={d.n}
            facing={d.f}
            opacity={1 - dealersOut}
            expression={now > T.relaxed && now < T.never ? "happy" : "neutral"}
            leftArm={14}
            rightArm={i ? 30 : 14}
          />
        ))}
        <Poisson
          x={POISSON_X}
          y={PARIS_FEET}
          scale={1.25}
          facing={1}
          opacity={1 - dealersOut}
          blush={shame ? 1 : 0}
          expression={
            shame
              ? "worried"
              : now > T.relaxed
                ? "happy"
                : now > T.strange
                  ? "worried"
                  : "neutral"
          }
          hold={shame ? <Newspaper o={1} /> : undefined}
          holdSpan={NEWS_SPAN}
          leftArm={shame ? undefined : 14}
          rightArm={
            shame ? undefined : now > T.paid && now < T.paid + 1.2 ? 80 : 20
          }
        />
        {!L.room && (
          <Lustig
            x={L.x}
            y={PARIS_FEET}
            scale={1.25}
            facing={L.facing ?? -1}
            walkPhase={L.walkPhase}
            expression={
              now > T.confession && now < T.bribe + 0.4
                ? "worried"
                : now > T.paid
                  ? "smug"
                  : "neutral"
            }
            leftArm={now > T.confession && now < T.bribe ? 40 : 14}
            rightArm={now > T.confession && now < T.bribe ? 40 : 20}
            rightItem={L.bag ? <Suitcase /> : undefined}
          />
        )}
        {/* the envelope slides across the table to Lustig */}
        {env > 0.01 && now < T.paid + 0.8 && (
          <Envelope
            x={lerp(SUITE.table - 110, SUITE.table + 130, env)}
            y={SUITE.tableTop - 14}
            s={1.2}
          />
        )}
        {/* SCRAP stamp over the window tower + "top secret" */}
        {scrap > 0.01 && (
          <g
            transform={`translate(${SUITE.window} 380) rotate(-12) scale(${2 - Math.min(1, scrap)})`}
            opacity={Math.min(1, scrap)}
          >
            <rect
              x={-130}
              y={-50}
              width={260}
              height={100}
              rx={12}
              fill="none"
              stroke="none"
            />
            <NeonLine d={rectPath(-130, -50, 260, 100, 12)} color={NEON.pink} w={6} />
            <Txt x={0} y={22} t="SCRAP" size={70} color={NEON.pink} />
          </g>
        )}
        <Chip
          x={SUITE.table + 300}
          y={260}
          t="TOP SECRET!"
          p={secret}
          size={40}
          color={PAL.paper}
          fill={NEON.red}
        />
        {/* Poisson's dream: a podium among top hats */}
        <ThoughtCloud
          x={POISSON_X - 60}
          y={300}
          from={{ x: POISSON_X, y: 450 }}
          p={podium}
        >
          <g transform={`translate(${POISSON_X - 60} 320)`}>
            <rect
              x={-30}
              y={-10}
              width={60}
              height={40}
              fill={PAL.mustard}
              {...O}
            />
            <Txt x={0} y={20} t="1" size={28} />
            <circle cx={0} cy={-36} r={18} fill="#fadcc4" {...O} />
            {[-80, 80].map((dx) => (
              <g key={dx}>
                <rect
                  x={dx - 16}
                  y={-40}
                  width={32}
                  height={30}
                  fill="#252D4D"
                  {...O}
                />
                <rect
                  x={dx - 26}
                  y={-12}
                  width={52}
                  height={8}
                  fill="#252D4D"
                  {...O}
                />
              </g>
            ))}
          </g>
        </ThoughtCloud>
        <NameTagPop
          now={now}
          at={T.poisson}
          x={POISSON_X}
          y={PARIS_FEET + 60}
          name="ANDRÉ POISSON"
          sub="scrap-metal dealer"
          until={T.strange}
        />
        <Question x={POISSON_X - 80} y={330} p={q(T.strange + 0.3)} />
        <Question x={POISSON_X} y={290} p={q(T.why1)} />
        <Question x={POISSON_X + 80} y={330} p={q(T.why2)} />
        <Bulb x={POISSON_X} y={320} p={bulb} />
        {proof > 0.01 && (
          <g
            transform={`translate(${SUITE.table + 40} 240) rotate(-6) scale(${2 - Math.min(1, proof)})`}
            opacity={Math.min(1, proof)}
          >
            <rect
              x={-260}
              y={-56}
              width={520}
              height={112}
              rx={14}
              fill="#100B21"
              stroke="none"
            />
            <NeonLine d={rectPath(-260, -56, 520, 112, 14)} color={NEON.pink} w={6} />
            <Txt
              x={0}
              y={22}
              t="THE BRIBE = PROOF"
              size={58}
              color={PAL.coral}
            />
          </g>
        )}
        <Chip
          x={SUITE.table + 40}
          y={235}
          t="≈ 70,000 FRANCS · ONE ACCOUNT"
          p={francs}
          size={36}
          color={PAL.paper}
          fill={SEPIA}
        />
        <Chip
          x={SUITE.table + 420}
          y={330}
          t="→ AUSTRIA"
          p={
            pop(now, T.austria) *
            (1 - smooth(ramp(now, T.never, T.never + 0.3)))
          }
          size={40}
          color={PAL.paper}
          fill={PAL.navy}
        />
        <Chip
          x={POISSON_X + 40}
          y={250}
          t="WHO DO YOU COMPLAIN TO?"
          p={
            pop(now, T.complain) *
            (1 - smooth(ramp(now, T.cameBack, T.cameBack + 0.3)))
          }
          size={36}
        />
        <Chip
          x={SUITE.table + 180}
          y={250}
          t="SAME TRICK, NEW DEALERS"
          p={again}
          size={34}
        />
        {whistle > 0.01 && (
          <g
            transform={`translate(${SUITE.table + 40} 320) scale(${Math.min(1.06, whistle)})`}
          >
            <path
              d="M -50 -20 L 30 -20 Q 60 -20 60 10 Q 60 40 30 40 Q 0 40 0 10 L -50 10 Z"
              fill="#7784A8"
              {...O}
            />
            <circle cx={30} cy={10} r={10} fill="#434C69" stroke="none" />
            <NeonLine d="M -50 -20 L 30 -20 Q 60 -20 60 10 Q 60 40 30 40 Q 0 40 0 10 L -50 10 Z" color={NEON.cyan} w={2.6} draw={Math.min(1, whistle * 1.15)} />
            <Txt x={0} y={90} t="POLICE!" size={36} color={PAL.navy} />
          </g>
        )}
        <Chip
          x={SUITE.table + 640}
          y={250}
          t="→ AMERICA"
          p={americaChip}
          size={40}
          color={PAL.paper}
          fill={PAL.navy}
        />
        {/* ---------- Lustig's arrests, beside the Alcatraz photo */}
        {[
          { t: T.newYork, s: "1935 · NEW YORK: ARRESTED" },
          { t: T.pittsburgh, s: "ESCAPED · CAUGHT IN PITTSBURGH" },
          { t: T.alcatraz, s: "→ ALCATRAZ" },
        ].map((r, i) => (
          <Chip
            key={r.s}
            x={650}
            y={260 + i * 120}
            t={r.s}
            p={
              timeline(r.t) *
              (1 - smooth(ramp(now, TO_SKIT.a, TO_SKIT.a + 0.3)))
            }
            size={28}
            color={i === 2 ? PAL.paper : INK}
            fill={i === 2 ? PAL.navy : PAL.paper}
          />
        ))}
        {/* ---------- SKIT 1 */}
        {inSkit && (
          <g>
            <Ethan
              x={enter.x}
              y={PARIS_FEET}
              scale={1.25}
              walkPhase={enter.walkPhase}
              expression={
                now > T.wallet ? "worried" : now > T.fifty ? "neutral" : "happy"
              }
              hold={
                searchOff < 1 ? (
                  <g opacity={1 - searchOff}>
                    <Phone x={0} y={0} s={1.2} glow />
                  </g>
                ) : undefined
              }
              leftArm={searchOff >= 1 ? 14 : undefined}
              rightArm={
                searchOff >= 1
                  ? walletK > 0 && walletK < 1
                    ? 70
                    : 20
                  : undefined
              }
            />
            <PinkBrain
              x={brainIn.x}
              y={PARIS_FEET}
              scale={0.95}
              walkPhase={brainIn.walkPhase}
              mood={
                now > T.aBribe ? "happy" : now > T.lookUp ? "smug" : "neutral"
              }
              leftArm={now > T.lookUp && now < T.amateurs + 0.8 ? 120 : 25}
              rightArm={now > T.wallet ? 110 : 25}
              look={0.6}
            />
            <Dealer
              x={SUITE.table + 300}
              y={PARIS_FEET}
              scale={1.2}
              n={2}
              facing={-1}
              expression="smug"
              leftArm={14}
              rightArm={brochure > 0.01 ? 70 : 14}
              opacity={smooth(ramp(now, T.skit - 0.6, T.skit))}
            />
            {brochure > 0.01 && (
              <Bridge
                x={SUITE.table + 300 - 150}
                y={470}
                s={0.9 * Math.min(1.05, brochure)}
              />
            )}
            {/* "$50 under the table" */}
            {fifty > 0.01 && (
              <g
                transform={`translate(${lerp(SUITE.table + 200, SUITE.table - 40, fifty)} ${PARIS_FEET - 40})`}
              >
                <rect
                  x={-50}
                  y={-24}
                  width={100}
                  height={48}
                  rx={6}
                  fill="#153540"
                  {...O}
                />
                <NeonLine d={rectPath(-50, -24, 100, 48, 6)} color={NEON.green} w={2.4} />
                <Txt x={0} y={12} t="$50" size={30} color={NEON.green} />
              </g>
            )}
            {/* the wallet flies to the salesman */}
            {walletK > 0.01 && walletK < 1 && (
              <g
                transform={`translate(${lerp(enter.x + 60, SUITE.table + 260, walletK)} ${560 - Math.sin(walletK * Math.PI) * 160}) rotate(${walletK * 360})`}
              >
                <rect
                  x={-34}
                  y={-22}
                  width={68}
                  height={44}
                  rx={8}
                  fill="#272E5E"
                  {...O}
                />
              </g>
            )}
            <Chip
              x={SUITE.table - 40}
              y={240}
              t="DON'T LOOK IT UP!"
              p={
                pop(now, T.lookUp) *
                (1 - smooth(ramp(now, T.fifty - 0.2, T.fifty)))
              }
              size={36}
              color={PAL.paper}
              fill={PAL.plum}
            />
          </g>
        )}
        {tr.x < SUITE_X - 90 && (
          <HostLive
            now={now}
            x={tr.x}
            y={PARIS_FEET - tr.hop}
            scale={0.66}
            facing={facingT}
            mood={
              inSkit
                ? "worried"
                : now > T.complain && now < T.cameBack
                  ? "wink"
                  : "happy"
            }
            pose={atRoom ? "free" : "rest"}
            pointer={atRoom ? "point" : "up"}
            rightArm={atRoom ? 108 : undefined}
            leftArm={atRoom ? 18 : undefined}
            rim
          />
        )}
      </ParisWorld>
    </SafeShot>
  );
};

/** Name tag that pops at `at` and hides at `until`. */
const NameTagPop: React.FC<{
  readonly now: number;
  readonly at: number;
  readonly until: number;
  readonly x: number;
  readonly y: number;
  readonly name: string;
  readonly sub?: string;
}> = ({ now, at: t, until, x, y, name, sub }) => {
  const p = pop(now, t) * (1 - smooth(ramp(now, until, until + 0.3)));
  if (p <= 0.01) return null;
  return (
    <g
      transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)}) translate(${-x} ${-y})`}
      opacity={Math.min(1, p * 1.4)}
    >
      <NameTag x={x} y={y} name={name} sub={sub} />
    </g>
  );
};

/** An open 1925 newspaper held at its sides (hands at ±NEWS_SPAN, see core Toon holdSpan), below the chin; origin =
 *  the hold point. The tie is hidden behind it (cast.tsx), so nothing is drawn on top of the paper but the hands. */
const NEWS_SPAN = 74;
const Newspaper: React.FC<{ readonly o: number }> = ({ o }) => (
  <g opacity={o} transform="translate(0 18)">
    <path d="M -78 -38 L 0 -32 L 78 -38 L 78 86 L 0 92 L -78 86 Z" fill="#140D28" {...O} strokeWidth={2.2} />
    <Txt x={0} y={-15} t="LE JOURNAL" size={15} color={NEON.text2} />
    <path d="M -52 -7 L 52 -7" stroke="#5F6C95" strokeWidth={2} />
    <path d="M 0 -2 L 0 92" stroke="#181F3E" strokeWidth={2.4} />
    {[16, 34, 52, 70].map((y, i) => (
      <path key={y} d={`M -54 ${y} L ${i % 2 ? -18 : -10} ${y} M 12 ${y} L ${i % 2 ? 54 : 46} ${y}`} stroke="#5F6C95" strokeWidth={3.4} strokeLinecap="round" />
    ))}
  </g>
);

// ================================================================ E (end) · HQ → the flat (Ethan's Tuesday bills)
const FILL2 = { at: T.skitEnd + 0.1, dur: 0.6 };
const REVEAL2 = { at: FILL2.at + FILL2.dur, dur: 0.7 };
const INTO_FLAT = { at: T.honest, dur: 1.5 };
const DESK2: Pk = [1.3, 900, 560];
const SCR2: Pk = [1.5, 2390, 442];
const HQ2_KEYS: readonly CamKey[] = [
  [REVEAL2.at, DESK2[0], DESK2[1], DESK2[2]],
  [T.butWhat - 0.3, DESK2[0], DESK2[1], DESK2[2]],
  [INTO_FLAT.at, SCR2[0], SCR2[1], SCR2[2]],
  [PART2_END + 1, SCR2[0], SCR2[1], SCR2[2]],
];
// fx ≤ 1920 − 960/1.35 = 1209: the Flat set has no bleed past its right wall (a pale strip showed at fx 1340)
const KITCHEN_KEYS: readonly CamKey[] = [[0, 1.35, 1200, 520]];

/** Ethan at the kitchen table on a Tuesday (bills, calculator); the alarm bell over his head. */
export const KitchenView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bell = pop(now, T.alarm);
  const glow = bell > 0.5 ? 0.5 + 0.5 * Math.sin(now * 14) : 0;
  const shake = bell > 0.5 ? Math.sin(now * 40) * 6 : 0;
  const skip = smooth(ramp(now, T.skips, T.skips + 1.0));
  return (
    <SafeShot now={now} keys={KITCHEN_KEYS} worldW={1920}>
      <Flat>
        <Ethan
          x={1180}
          y={FEET}
          scale={1.25}
          sitting
          expression={bell > 0.5 ? "worried" : "neutral"}
          leftArm={8}
          rightArm={68}
        />
        <HostLive
          now={now}
          x={830}
          y={FEET}
          scale={0.66}
          facing={1}
          mood={bell > 0.5 ? "surprised" : "happy"}
          pose="free"
          pointer="point"
          rightArm={100}
          leftArm={18}
        />
      </Flat>
      <Chip
        x={1555}
        y={290}
        t="TUESDAY · BILLS"
        p={pop(now, T.tuesday)}
        size={36}
      />
      {/* the scammer's arrow skips the clever-brain icon and heads for the bell */}
      {skip > 0.01 && (
        <g opacity={1 - smooth(ramp(now, T.alarm + 1.2, T.alarm + 1.6))}>
          <g transform="translate(1410 440)">
            <circle cx={0} cy={0} r={46} fill="#1B1236" {...O} />
            <NeonLine d={circlePath(0, 0, 46)} color={NEON.pink} w={2.6} />
            <Txt x={0} y={12} t="IQ" size={34} color={NEON.pink} />
          </g>
          <path
            d={`M 1640 560 Q ${lerp(1640, 1420, skip)} ${lerp(560, 300, skip)} ${lerp(1640, 1250, skip)} ${lerp(560, 320, skip)}`}
            fill="none"
            stroke={PAL.coral}
            strokeWidth={7}
            strokeLinecap="round"
            strokeDasharray="16 12"
          />
        </g>
      )}
      {bell > 0.01 && (
        <g
          // v2: 70 px right of v1 so its glow clears the moon in the window (and meets the arrow's tip at 1250)
          transform={`translate(${1250 + shake} 300) scale(${Math.min(1.06, bell)})`}
        >
          <circle
            cx={0}
            cy={0}
            r={90}
            fill="#FF3B3B"
            opacity={0.25 + 0.3 * glow}
            stroke="none"
          />
          <path
            d="M -46 30 Q -46 -50 0 -54 Q 46 -50 46 30 L 58 44 L -58 44 Z"
            fill="#FF3B3B"
            {...O}
          />
          <NeonLine d="M -46 30 Q -46 -50 0 -54 Q 46 -50 46 30 L 58 44 L -58 44 Z" color={NEON.red} w={3.2} draw={Math.min(1, bell * 1.15)} />
          <circle cx={0} cy={54} r={12} fill="#7480A6" {...O} />
          <rect
            x={-6}
            y={-70}
            width={12}
            height={18}
            rx={4}
            fill="#7480A6"
            {...O}
          />
          <path
            d="M -80 -30 q -14 30 0 60 M 80 -30 q 14 30 0 60"
            fill="none"
            stroke="#FF3B3B"
            strokeWidth={5}
            opacity={glow}
          />
        </g>
      )}
    </SafeShot>
  );
};

const HQ2View: React.FC<{ readonly now: number }> = ({ now }) => {
  const closed = now > T.century + 0.4;
  const lit = smooth(ramp(now, T.butWhat - 0.6, T.butWhat));
  return (
    <SafeShot now={now} keys={HQ2_KEYS} worldW={HQ_W}>
      <HQ
        screen={
          <g opacity={lit}>
            <KitchenView now={now} />
          </g>
        }
      >
        <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={closed ? 0 : 1} />
        <g
          transform={`translate(${BINDER.x - 70} ${BINDER.y - 14}) rotate(-7) scale(0.78)`}
        >
          <rect
            x={-80}
            y={-56}
            width={160}
            height={112}
            fill="#1E143B"
            {...O}
          />
          <Txt x={0} y={-10} t="SECRET" size={34} />
          <Txt x={0} y={34} t="= DANGER" size={30} color={PAL.coral} />
        </g>
        <Chip
          x={BINDER.x}
          y={300}
          t="PAGE 1 · DONE"
          p={
            pop(now, T.century + 0.4) *
            (1 - smooth(ramp(now, T.butWhat - 0.4, T.butWhat)))
          }
          size={40}
          color={PAL.paper}
          fill={PAL.blue}
        />
        <Chip
          x={BINDER.x}
          y={390}
          t="being clever doesn't protect you"
          p={
            pop(now, T.century + 1.2) *
            (1 - smooth(ramp(now, T.butWhat - 0.4, T.butWhat)))
          }
          size={32}
        />
        <HostLive
          now={now}
          x={SPOT.desk}
          y={HQ_FEET}
          scale={0.7}
          facing={-1}
          mood="thinking"
          pose="free"
          pointer="point"
          rightArm={105}
          leftArm={18}
        />
      </HQ>
    </SafeShot>
  );
};

// ================================================================ shooting stars (v2 round 3 rules)
// One slow star at a time, only on the hero prop of the beat; none on pop-ups. Paris: the easel frame while Trump
// presents the photos, the wall lamp in Lustig's room, the chandelier while the camera is close on the table (the window
// is cut at that zoom), the suite window in the wide suite shots. HQ: the screen bezel, then the binder.
export const P2A_STARS = sparkPlan([[PART1_END, FILL.at, "hqscreen"]]);
export const P2B_STARS = sparkPlan([
  [REVEAL.at + REVEAL.dur, T.read - 0.4, "easel"],
  [T.read + 0.6, T.forger, "walllamp"],
  [T.forger, TO_SUITE.a, "easel"],
  [TO_SUITE.b, T.paid - 0.3, "chandelier"],
  [T.paid + 0.5, TO_EASEL.a, "suitewin"],
  [TO_EASEL.b, TO_SKIT.a, "easel"],
  [TO_SKIT.b, FILL2.at, "suitewin"],
]);
export const P2C_STARS = sparkPlan([[REVEAL2.at + REVEAL2.dur, INTO_FLAT.at, "binder"]]);

// ================================================================ scenes
const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQView
      now={now}
      screen={
        <g>
          <ScreenContent now={now} />
          <DisSlide now={now} />
        </g>
      }
    />
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P2A_STARS}>
      <Svg>
        {now < FILL.at ? (
          hq
        ) : (
          <MatchFill
            now={now}
            start={FILL.at}
            dur={FILL.dur}
            x={960}
            y={500}
            r0={30}
            color={SEPIA}
            from={hq}
          />
        )}
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const view = <ParisView now={now} />;
  const e = screenPos(
    PARIS_KEYS,
    now,
    EASEL.x + EASEL.w / 2,
    EASEL.y + EASEL.h / 2,
    PARIS_WW,
  );
  return (
    <AbsoluteFill style={{ background: "#1B1236" }}>
      <SparkPlan now={now} wins={P2B_STARS}>
      <Svg>
        {now < REVEAL.at + REVEAL.dur ? (
          <MatchFill
            now={now}
            start={REVEAL.at}
            dur={REVEAL.dur}
            x={e.x}
            y={e.y}
            r0={30}
            color={SEPIA}
            mode="reveal"
            to={view}
          />
        ) : now < FILL2.at ? (
          view
        ) : (
          <MatchFill
            now={now}
            start={FILL2.at}
            dur={FILL2.dur}
            x={960}
            y={540}
            r0={30}
            color={PAL.coral}
            from={view}
          />
        )}
        <EraBadge
          text="PARIS · 1925"
          pop={win(now, T.y1925 - 0.1, T.ministry + 1, 0.4, 0.4)}
        />
        <EraBadge
          text="SKIT · A BRIDGE FOR SALE"
          pop={win(now, T.skit - 0.3, T.amateurs + 0.3, 0.4, 0.4)}
        />
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scr = rectOnScreen(
    HQ2_KEYS,
    INTO_FLAT.at,
    { x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h },
    HQ_W,
  );
  const hq = <HQ2View now={now} />;
  let body: React.ReactNode;
  if (now < REVEAL2.at + REVEAL2.dur) {
    const b = screenPos(HQ2_KEYS, now, BINDER.x, BINDER.y - 70, HQ_W);
    body = (
      <MatchFill
        now={now}
        start={REVEAL2.at}
        dur={REVEAL2.dur}
        x={b.x}
        y={b.y}
        r0={30}
        color={PAL.coral}
        mode="reveal"
        to={hq}
      />
    );
  } else {
    body = (
      <ScreenThrough
        now={now}
        start={INTO_FLAT.at}
        dur={INTO_FLAT.dur}
        rect={scr}
        outer={hq}
        inner={<KitchenView now={now} />}
      />
    );
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P2C_STARS}>
        <Svg>{body}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH1B_SCENES: SceneDef[] = [
  { from: PART1_END, to: REVEAL.at, C: SceneA },
  { from: REVEAL.at, to: REVEAL2.at, C: SceneB },
  { from: REVEAL2.at, to: PART2_END, C: SceneC },
];

export const CH1B_SFX: SfxCue[] = [
  { at: T.dishonesty - 0.4, name: "swipe" },
  { at: T.paris, name: "pop-small" },
  { at: FILL.at, name: "whoosh" },
  { at: T.y1925, name: "camera-shutter" },
  { at: T.lustig - 0.1, name: "camera-shutter" },
  { at: T.read, name: "swipe" },
  { at: T.keeping, name: "pop" },
  { at: T.sell, name: "ding" },
  { at: T.forger + 0.2, name: "swipe" },
  { at: T.deputy, name: "pop-small" },
  { at: TO_SUITE.a, name: "whoosh-soft" },
  { at: T.scrap, name: "click" },
  { at: T.secret, name: "pop-small" },
  { at: T.poisson, name: "pop" },
  { at: T.rise, name: "sparkle-twinkle" },
  { at: T.strange + 0.3, name: "pop-small" },
  { at: T.why1, name: "pop-small" },
  { at: T.why2, name: "pop-small" },
  { at: T.bribe, name: "swipe" },
  { at: T.real, name: "ding" },
  { at: T.proof, name: "click" },
  { at: T.seventy, name: "pop" },
  { at: T.austria, name: "whoosh-soft" },
  { at: T.complain, name: "pop-small" },
  { at: T.again, name: "pop" },
  { at: T.wind, name: "click" },
  { at: T.america, name: "whoosh-soft" },
  { at: TO_EASEL.a, name: "camera-shutter" },
  { at: T.newYork, name: "pop" },
  { at: T.pittsburgh, name: "pop" },
  { at: T.alcatraz, name: "pop" },
  { at: TO_SKIT.a, name: "whoosh-soft" },
  { at: T.golden, name: "pop" },
  { at: T.lookUp, name: "pop-small" },
  { at: T.fifty, name: "swipe" },
  { at: T.aBribe, name: "ding" },
  { at: T.wallet + 0.3, name: "whoosh-soft" },
  { at: FILL2.at, name: "whoosh" },
  { at: T.century + 0.4, name: "click" },
  { at: T.butWhat - 0.6, name: "swipe" },
  { at: INTO_FLAT.at, name: "whoosh" },
  { at: T.tuesday, name: "pop-small" },
  { at: T.skips, name: "swipe" },
  { at: T.alarm, name: "ding" },
];
