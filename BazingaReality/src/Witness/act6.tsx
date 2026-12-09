// Story 17 · ACT 6 = PART 6 ("Did you catch the upgrade?" → "…picked up from the conversation in error.")
// Claude, 2026-12-09.
//  join  Part 5 ends on the pavement (Bea: "That would explain why he LOOKED DOWN.") → the same frame continues:
//  A  UPGRADE (pavement): UPGRADE ↑ on "LOOKED DOWN" · nobody saw it · ≈ 10 FT from the driver · Vic's flimsy SHINY
//     scrap → + a witness → Vic: "Yeah, I reckon it was his phone." → Bea hears it: the loop closes → DIVE into the
//     evidence card →
//  B  DESKS: separate booths, a wall between (Flow s22) · NO TALKING · Vic's and Bea's statements write themselves ·
//     two signatures · BEAUTIFUL AGREEMENT · the four-sentences strip: separated too late → DIVE into the strip →
//  C  CAFE: three friends: TERRIBLE! ×3 (Flow s23) · DINNER ✗ · two got it from the third (arrows) · one bad bowl of
//     soup in February (Flow s24) · the weight drops 3 → 1 · witnesses: the loop card (A → B → forgot → back to A) ·
//     INDEPENDENT CONFIRMATION? → DIVE into the loop card →
//  D  BOOKKEEPING: Gabbert · Memon · Allan (2003; no free photos → plaques) · two videos of the same scene, each with
//     a detail only it shows · a detail from A turns up in B's account · pairs who talk · 71 of 100 reported at least
//     one detail picked up from the conversation.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { ACT5_END, PAVE5_KEYS, Pavement5 } from "./act5";
import { Pill } from "./lib/actui";
import { Speech } from "./lib/bits";
import { cue, mid } from "./lib/cards";
import { Bea, HOST_S, INK, O, PAL, Toon, Vic } from "./lib/cast";
import { T } from "./lib/common";
import { MaskedClip } from "./lib/clip";
import { flowMedia } from "./lib/flow";
import { HostLive } from "./lib/host";
import { clamp01, ease, pop } from "./lib/kit";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { Books, CAFE_FRAME, CAFE_HOST, Cafe, Desks, FRAME6, FRIENDS_X, SHEET_BEA, SHEET_VIC, STRIP6, VID_A, VID_B, VIEWER_X, VideoScene, W6 } from "./lib/sets6";
import { STREET_W, Y } from "./lib/street";
import { crossScene, gateRect } from "./lib/travel";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const a0 = ACT5_END;
export const T6 = {
  catch: at("Did you catch the upgrade", a0),
  nobody: at("nobody had said they actually saw Neil", a0),
  working: at("Bee is trying to work out", a0),
  vicHears: at("Vic hears a woman", a0),
  tenFeet: at("ten feet from the driver", a0),
  excellent: at("That's excellent news for Vic", a0),
  flimsy: at("pretty flimsy little scrap", a0),
  witnessSaw: at("Now there's a witness", a0),
  tellsRuth: at("He tells Ruth", a0),
  beeHears: at("Bee hears that", a0),
  excBee: at("Excellent news for Bee", a0),
  pencil: at("Watch what happens if we give each person a pencil", a0),
  noTalk: at("No talking", a0),
  noLook: at("No looking at each other's paper", a0),
  buildings: at("completely different buildings", a0),
  vicWrites: at("Vic writes that the driver", a0),
  beeWrites: at("Bee writes that the driver", a0),
  twoSig: at("Two signatures", a0),
  agreement: at("Beautiful agreement", a0),
  tooLate: at("four sentences too late", a0),
  loop: at("Here's how you can see that little loop", a0),
  friends: at("three of your friends", a0),
  cancel: at("You cancel dinner", a0),
  discover: at("Then you discover", a0),
  soup: at("one bad bowl of soup", a0),
  revise: at("You'd probably like to revise", a0),
  witnesses: at("With witnesses, it can be much harder", a0),
  exchange: at("People can exchange a detail", a0),
  forget: at("forget who supplied it", a0),
  giveBack: at("give it back to the very person", a0),
  confirm: at("sounds like independent confirmation", a0),
  gma: at("Fiona Gabbert", a0),
  pairs: at("They let pairs of people watch", a0),
  trick: at("The trick was that each person's video", a0),
  bookkeeping: at("experimental bookkeeping", a0),
  ifDetail: at("If a detail visible only to me", a0),
  discussed: at("Some pairs discussed", a0),
  pct71: at("seventy-one percent of witnesses", a0),
};
export const ACT6_END = mid("from the conversation in error", "That number belongs", a0);

const box = (now: number, t: number, hide = 1e9) => pop(now, t) * (now < hide ? 1 : clamp01(1 - (now - hide) / 0.35));
const RED = "#e0402f";
const GRAPHITE = "#4f5563";

const N1 = { from: T6.pencil - 0.35, to: T6.pencil + 0.55 }; // into the evidence card → the desks
const N2 = { from: T6.loop - 0.35, to: T6.loop + 0.55 }; // into the four-sentences strip → the café
const N3 = { from: T6.gma - 0.45, to: T6.gma + 0.45 }; // into the loop card → the bookkeeping lab

// ================================================================== A · UPGRADE (the pavement, continued)
const EVID = { x: 1620, y: 232, w: 300, h: 150 } as const; // evidence card (centre), up over the bus shelter: clear of Vic's head
const P_BEA = 1290;
const VIC_X = 1430;

const Upgrade: React.FC<{ readonly now: number }> = ({ now }) => {
  const scrap = box(now, T6.flimsy, 1e9);
  const solid = ease(now, T6.witnessSaw + 0.3, T6.witnessSaw + 1.0);
  const loopK = ease(now, T6.beeHears, T6.beeHears + 1.0);
  return (
    <>
      <Pavement5 now={now} />
      <SafeShot now={now} keys={PAVE5_KEYS} worldW={STREET_W} shot="tw-upgrade">
        {/* UPGRADE on "LOOKED DOWN" (Bea's bubble from Part 5, still up) */}
        {now > T6.catch - 0.1 && now < T6.vicHears && (
          <L kind="overlay">
            <g opacity={ease(now, T6.catch - 0.1, T6.catch + 0.3) * (1 - ease(now, T6.vicHears - 0.6, T6.vicHears - 0.3))}>
              <rect x={1440} y={176} width={250} height={44} rx={10} fill="#ffd23f" opacity={0.45} stroke="none" />
              <g transform="translate(1590 300) rotate(-6)">
                <rect x={-120} y={-34} width={240} height={68} rx={12} fill="#fff1d6" stroke="#e0601f" strokeWidth={4} />
                <T x={0} y={14} t="UPGRADE ↑" size={38} c="#c0501a" />
              </g>
            </g>
          </L>
        )}
        {/* ≈ 10 ft: from where Bea stood (bakery window) to the cab */}
        {now > T6.tenFeet - 0.1 && now < T6.excellent && (
          <g opacity={ease(now, T6.tenFeet - 0.1, T6.tenFeet + 0.3) * (1 - ease(now, T6.excellent - 0.3, T6.excellent))}>
            <path d="M 330 560 L 640 620" stroke={RED} strokeWidth={5} strokeDasharray="12 9" />
            <rect x={400} y={500} width={150} height={50} rx={12} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
            <T x={475} y={536} t="≈ 10 FT" size={32} c="#c0392b" />
          </g>
        )}
        {/* Vic's flimsy scrap → evidence once a witness "saw" */}
        {scrap > 0.01 && (
          <L kind="overlay">
            <g transform={`translate(${EVID.x} ${EVID.y}) scale(${Math.min(1.05, scrap)})`} opacity={Math.min(1, scrap * 1.6)}>
              <g opacity={1 - solid} transform={`rotate(${6 * Math.sin(now * 4)})`}>
                <path d="M -80 -40 L 70 -50 L 84 36 L -70 48 Z" fill="#fffaf0" stroke={INK} strokeWidth={2} strokeDasharray="6 5" />
                <rect x={-36} y={-20} width={50} height={34} rx={4} fill="#e9ecef" stroke={INK} strokeWidth={1.6} />
                <path d="M -30 -14 L -14 -2" stroke="#ffffff" strokeWidth={4} />
                <T x={36} y={8} t="SHINY?" size={26} c={GRAPHITE} />
              </g>
              {solid > 0.01 && (
                <g opacity={solid}>
                  <rect x={-EVID.w / 2} y={-EVID.h / 2} width={EVID.w} height={EVID.h} rx={16} fill="#ffffff" {...O} strokeWidth={3} />
                  <T x={0} y={-16} t="SHINY + A WITNESS" size={28} c={PAL.navy} />
                  <T x={0} y={36} t="= PHONE?" size={42} c="#c0392b" />
                </g>
              )}
            </g>
          </L>
        )}
        <Speech x={1150} y={170} lines={["Yeah, I reckon", "it was his phone."]} tx={VIC_X - 20} ty={Y.pave - 0.8 * 300} p={box(now, T6.tellsRuth + 0.3, N1.from)} size={36} />
        {/* the loop: Vic's line lands back with Bea */}
        {loopK > 0.01 && (
          <path d={`M ${VIC_X - 40} 420 C ${VIC_X - 80} 360 ${P_BEA + 60} 360 ${P_BEA + 10} 440`} fill="none" stroke="#e0601f" strokeWidth={6} strokeDasharray={`${300 * loopK} 999`} strokeLinecap="round" />
        )}
      </SafeShot>
      <Pill x={960} y={1000} t="NOBODY SAW HIM LOOK DOWN" p={box(now, T6.nobody + 0.3, T6.working)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="BEA IS WORKING IT OUT" p={box(now, T6.working + 0.2, T6.vicHears)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="EXCELLENT NEWS FOR VIC" p={box(now, T6.excellent, T6.flimsy)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="A FLIMSY LITTLE SCRAP" p={box(now, T6.flimsy + 0.3, T6.witnessSaw)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="EXCELLENT NEWS FOR BEA" p={box(now, T6.excBee, N1.from)} fill="#ffe1dc" />
    </>
  );
};

// ================================================================== B · DESKS
const DESK_KEYS: readonly CamKey[] = [[N1.to, 1.0, 960, 540]];
const FLOW_SEPARATE = flowMedia(22);
const VIC_LINES = ["The driver appeared", "to be looking", "at a phone."];
const BEA_LINES = ["The driver looked down", "toward a screen just", "before he hit the car."];
const STRIP_W = 600;

/** Handwritten lines that write themselves (letters revealed from t0 over dur). */
const Writing: React.FC<{ readonly r: { x: number; y: number; w: number; h: number }; readonly lines: readonly string[]; readonly now: number; readonly t0: number; readonly dur: number; readonly c: string }> = ({ r, lines, now, t0, dur, c }) => {
  const total = lines.reduce((s, l) => s + l.length, 0);
  let shown = Math.floor(total * clamp01((now - t0) / dur));
  return (
    <g>
      {lines.map((l, i) => {
        const n = Math.max(0, Math.min(l.length, shown));
        shown -= l.length;
        return n > 0 ? <T key={i} x={r.x + 30} y={r.y + 104 + i * 50} t={l.slice(0, n)} size={36} c={c} anchor="start" hand /> : null;
      })}
    </g>
  );
};
const Signature: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly c: string }> = ({ x, y, p, c }) =>
  p > 0.01 ? <path d={`M ${x} ${y} c 20 -30 30 20 50 -6 s 30 -24 40 4 s 30 10 60 -14 s 20 20 50 -2`} fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeDasharray={`${260 * p} 999`} /> : null;

const DesksScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const sig = ease(now, T6.twoSig, T6.twoSig + 0.8);
  const strip = box(now, T6.tooLate - 0.2, 1e9);
  return (
    <>
      <SafeShot now={now} keys={DESK_KEYS} worldW={W6} shot="tw-desks">
        <Desks>
          {FLOW_SEPARATE && now < T6.vicWrites + 0.4 && <MaskedClip now={now} at={N1.from} src={FLOW_SEPARATE} shape={{ kind: "rect", ...FRAME6, rx: 10 }} rim="#ffffff" capScale={1.3} p={box(now, N1.to - 0.2, T6.vicWrites)} />}
          <Writing r={SHEET_VIC} lines={VIC_LINES} now={now} t0={T6.vicWrites + 0.2} dur={2.8} c="#2f5bb5" />
          <Writing r={SHEET_BEA} lines={BEA_LINES} now={now} t0={T6.beeWrites + 0.2} dur={3.6} c="#a8432f" />
          <Signature x={SHEET_VIC.x + 300} y={SHEET_VIC.y + SHEET_VIC.h - 30} p={sig} c="#2f5bb5" />
          <Signature x={SHEET_BEA.x + 300} y={SHEET_BEA.y + SHEET_BEA.h - 30} p={ease(now, T6.twoSig + 0.3, T6.twoSig + 1.1)} c="#a8432f" />
          <Vic x={760} y={900} scale={1.25} facing={-1} expression={now > T6.agreement ? "happy" : "neutral"} />
          <Bea x={1170} y={900} scale={1.25} facing={1} expression={now > T6.agreement ? "happy" : "neutral"} />
          {/* separated four sentences too late */}
          {strip > 0.01 && (
            <L kind="overlay">
              <g transform={`translate(${STRIP6.x} ${STRIP6.y}) scale(${Math.min(1.04, strip)})`} opacity={Math.min(1, strip * 1.6)}>
                <rect x={-STRIP_W / 2} y={-70} width={STRIP_W} height={140} rx={18} fill="#ffffff" {...O} strokeWidth={3} />
                {[0, 1, 2, 3].map((k) => (
                  <g key={k} transform={`translate(${-230 + k * 110} -6)`}>
                    <path d="M -40 -26 H 40 Q 48 -26 48 -18 V 10 Q 48 18 40 18 H -10 L -22 32 L -22 18 H -40 Q -48 18 -48 10 V -18 Q -48 -26 -40 -26 Z" fill={k % 2 ? "#fde2d6" : "#dbe8fb"} stroke={INK} strokeWidth={2} />
                    <T x={0} y={4} t={String(k + 1)} size={26} c={PAL.navy} />
                  </g>
                ))}
                <path d="M 212 -50 L 212 50" stroke={RED} strokeWidth={6} strokeDasharray="10 8" />
                <T x={0} y={56} t="SEPARATED HERE — TOO LATE" size={26} c="#c0392b" />
              </g>
            </L>
          )}
        </Desks>
      </SafeShot>
      <Pill x={960} y={96} t="WRITE IT DOWN · SEPARATELY" p={box(now, N1.to, T6.noTalk)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="NO TALKING" p={box(now, T6.noTalk, T6.noLook)} size={46} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="NO PEEKING" p={box(now, T6.noLook, T6.buildings)} size={46} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="DIFFERENT BUILDINGS" p={box(now, T6.buildings + 0.2, T6.vicWrites)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="TWO SIGNATURES" p={box(now, T6.twoSig, T6.agreement)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="BEAUTIFUL AGREEMENT" p={box(now, T6.agreement, T6.tooLate)} fill="#eef7ee" />
    </>
  );
};

// ================================================================== C · CAFE
const CAFE_KEYS: readonly CamKey[] = [[N2.to, 1.0, 960, 540]];
const FLOW_FRIENDS = flowMedia(23);
const FLOW_SOUP = flowMedia(24);
const FRIEND_LOOK = [
  { color: "#9b5de5", trousers: "#3d405b", hair: "bun" as const, hairColor: "#3b2a20", body: "dress" as const },
  { color: "#2a9d8f", trousers: "#3d405b", hair: "spiky" as const, hairColor: "#1f1a17", body: "shirt" as const },
  { color: "#f4a261", trousers: "#5b5f78", hair: "curly" as const, hairColor: "#7a4e2d", body: "shirt" as const },
];

const CafeScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const arrows = ease(now, T6.discover + 0.3, T6.discover + 1.2);
  const loopCard = box(now, T6.witnesses, 1e9);
  const frameFlow =
    FLOW_SOUP && now > T6.soup - 0.3 && now < T6.witnesses + 0.2 ? (
      <MaskedClip now={now} at={T6.soup} src={FLOW_SOUP} shape={{ kind: "rect", ...CAFE_FRAME, rx: 4 }} rim="#5b3a29" capScale={1.3} p={box(now, T6.soup - 0.2, T6.witnesses - 0.1)} />
    ) : FLOW_FRIENDS && now > N2.to - 0.5 && now < T6.soup ? (
      <MaskedClip now={now} at={T6.friends} src={FLOW_FRIENDS} shape={{ kind: "rect", ...CAFE_FRAME, rx: 4 }} rim="#5b3a29" capScale={1.3} p={box(now, N2.to - 0.3, T6.soup - 0.25)} />
    ) : null;
  const cx = CAFE_FRAME.x;
  const cy = CAFE_FRAME.y;
  return (
    <>
      <SafeShot now={now} keys={CAFE_KEYS} worldW={W6} shot="tw-cafe">
        <Cafe>
          {frameFlow}
          {FRIENDS_X.map((x, i) => (
            <g key={x}>
              <Toon x={x} y={905} scale={1.2} facing={1} expression={now > T6.cancel ? "angry" : "neutral"} {...FRIEND_LOOK[i]} />
              <Speech x={x} y={300} lines={["TERRIBLE!"]} tx={x + 10} ty={500} p={box(now, T6.friends + 0.4 + i * 0.35, T6.discover)} size={30} />
            </g>
          ))}
          {/* two of them got it from the third */}
          {arrows > 0.01 && (
            <g opacity={arrows * (1 - ease(now, T6.witnesses - 0.3, T6.witnesses))}>
              {[0, 1].map((i) => (
                <path key={i} d={`M ${FRIENDS_X[i] + 20} 440 Q ${(FRIENDS_X[i] + FRIENDS_X[2]) / 2} ${330 - i * 40} ${FRIENDS_X[2] - 20} 430`} fill="none" stroke={RED} strokeWidth={5} strokeDasharray={`${400 * arrows} 999`} strokeLinecap="round" />
              ))}
              <rect x={FRIENDS_X[2] - 110} y={250} width={220} height={60} rx={14} fill="#ffe1dc" stroke={RED} strokeWidth={3} />
              <T x={FRIENDS_X[2]} y={292} t="ONE SOURCE" size={32} c="#c0392b" />
            </g>
          )}
          {/* the loop card on the wall frame: A → B → forgot → back to A */}
          {loopCard > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, loopCard * 1.6)}>
                <rect x={cx - CAFE_FRAME.w / 2} y={cy - CAFE_FRAME.h / 2} width={CAFE_FRAME.w} height={CAFE_FRAME.h} fill="#fff6e6" stroke="none" />
                <circle cx={cx - 140} cy={cy + 10} r={52} fill="#dbe8fb" stroke={INK} strokeWidth={3} />
                <T x={cx - 140} y={cy + 24} t="A" size={44} c={PAL.navy} />
                <circle cx={cx + 140} cy={cy + 10} r={52} fill="#fde2d6" stroke={INK} strokeWidth={3} />
                <T x={cx + 140} y={cy + 24} t="B" size={44} c={PAL.navy} />
                <path d={`M ${cx - 84} ${cy - 20} Q ${cx} ${cy - 90} ${cx + 84} ${cy - 20}`} fill="none" stroke={RED} strokeWidth={5} strokeDasharray={`${220 * ease(now, T6.exchange, T6.exchange + 0.6)} 999`} />
                {now > T6.forget - 0.1 && <T x={cx} y={cy - 74} t="WHO SAID IT?" size={26} c={GRAPHITE} o={ease(now, T6.forget - 0.1, T6.forget + 0.3)} />}
                <path d={`M ${cx + 84} ${cy + 40} Q ${cx} ${cy + 110} ${cx - 84} ${cy + 40}`} fill="none" stroke="#3b6fd8" strokeWidth={5} strokeDasharray={`${220 * ease(now, T6.giveBack, T6.giveBack + 0.6)} 999`} />
                {now > T6.confirm - 0.1 && (
                  <g transform={`translate(${cx} ${cy + 112}) rotate(-4)`} opacity={ease(now, T6.confirm - 0.1, T6.confirm + 0.2)}>
                    <rect x={-200} y={-26} width={400} height={52} rx={10} fill="#fff1d6" stroke="#e0601f" strokeWidth={3} />
                    <T x={0} y={11} t="“INDEPENDENT” CONFIRMATION?" size={26} c="#c0501a" />
                  </g>
                )}
              </g>
            </L>
          )}
          <HostLive now={now} x={CAFE_HOST.x} y={CAFE_HOST.y} scale={HOST_S} facing={-1} pose="free" leftArm={20} rightArm={112} pointer="point" mood={now > T6.discover && now < T6.revise ? "surprised" : "happy"} />
        </Cafe>
      </SafeShot>
      <Pill x={960} y={1000} t="DINNER CANCELLED" p={box(now, T6.cancel, T6.discover)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="ONE BAD BOWL OF SOUP · FEBRUARY" p={box(now, T6.soup + 0.3, T6.revise)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="THREE REVIEWS · ONE SOURCE" p={box(now, T6.revise + 0.2, T6.witnesses)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="WITNESSES: WHERE'S THE SOUP?" p={box(now, T6.witnesses + 0.3, T6.exchange)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== D · BOOKKEEPING
export const BOOKS_KEYS: readonly CamKey[] = [[N3.to, 1.0, 960, 540]];
const VIEWER_LOOK = [
  { color: "#3b6fd8", trousers: "#3d405b", hair: "short" as const, hairColor: "#3b2a20", body: "shirt" as const },
  { color: "#e76f51", trousers: "#3d405b", hair: "bob" as const, hairColor: "#1f1a17", body: "dress" as const },
];

/** Part 7 puts its own pills in the bottom band: this one clears in the pause before them (after Part 6 ends). */
const TALKING_HIDE = at("It doesn't mean seventy-one percent", ACT6_END) - 0.45;
export const BooksScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const rings = ease(now, T6.trick + 0.6, T6.trick + 1.1);
  const plaques = box(now, T6.gma, T6.discussed - 0.2);
  const cross = ease(now, T6.ifDetail + 0.8, T6.ifDetail + 1.8);
  const talk = box(now, T6.discussed, 1e9);
  const grid = box(now, T6.pct71 - 0.2, 1e9);
  const lit71 = 71 * ease(now, T6.pct71 + 0.3, T6.pct71 + 2.0);
  return (
    <>
      <SafeShot now={now} keys={BOOKS_KEYS} worldW={W6} shot="tw-books">
        <Books a={<VideoScene r={VID_A} detail="book" ring={rings} />} b={<VideoScene r={VID_B} detail="hat" ring={rings} />}>
          {VIEWER_X.map((x, i) => (
            <Toon key={x} x={x} y={905} scale={1.05} facing={i === 0 ? 1 : -1} expression={talk > 0.5 ? "happy" : "neutral"} {...VIEWER_LOOK[i]} />
          ))}
          {plaques > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, plaques * 1.6)}>
                {["FIONA GABBERT", "AMINA MEMON", "KEVIN ALLAN"].map((n, i) => (
                  <g key={n}>
                    <rect x={790} y={170 + i * 80} width={340} height={60} rx={12} fill="#fffaf0" stroke={INK} strokeWidth={2} />
                    <T x={960} y={211 + i * 80} t={n} size={30} c={PAL.navy} />
                  </g>
                ))}
                <T x={960} y={440} t="2003" size={36} c={GRAPHITE} />
              </g>
            </L>
          )}
          {/* the book only A could see turns up in B's account */}
          {cross > 0.01 && (
            <g>
              <path d={`M ${VID_A.x + VID_A.w / 2 + 42} ${VID_A.y + VID_A.h - 143} C 900 560 1100 640 ${VIEWER_X[1] - 220} 676`} fill="none" stroke={RED} strokeWidth={6} strokeDasharray={`${1200 * cross} 9999`} strokeLinecap="round" />
              <g transform={`translate(${VIEWER_X[1] - 220} 720)`} opacity={cross}>
                <rect x={-130} y={-44} width={260} height={88} rx={14} fill="#ffffff" {...O} strokeWidth={2.4} />
                <rect x={-100} y={-14} width={50} height={22} rx={3} fill={RED} stroke={INK} strokeWidth={2} />
                <T x={30} y={12} t="B SAYS" size={30} c={PAL.navy} />
              </g>
            </g>
          )}
          {talk > 0.01 && (
            <g opacity={Math.min(1, talk * 1.6) * (1 - grid)}>
              <path d="M 560 560 q 60 -40 120 0" fill="none" stroke={INK} strokeWidth={3} />
              <rect x={600} y={480} width={150} height={60} rx={16} fill="#dbe8fb" stroke={INK} strokeWidth={2} />
              <T x={675} y={520} t="…and?" size={30} c={PAL.navy} />
              <rect x={1170} y={480} width={150} height={60} rx={16} fill="#fde2d6" stroke={INK} strokeWidth={2} />
              <T x={1245} y={520} t="a book!" size={30} c={PAL.navy} />
            </g>
          )}
          {/* 71 of every 100 in the discussion condition */}
          {grid > 0.01 && (
            <L kind="overlay">
              <g opacity={Math.min(1, grid * 1.6)}>
                <rect x={770} y={140} width={380} height={470} rx={20} fill="#ffffff" {...O} strokeWidth={3} />
                {Array.from({ length: 100 }, (_, k) => (
                  <circle key={k} cx={800 + (k % 10) * 36} cy={180 + Math.floor(k / 10) * 32} r={12} fill={k < Math.floor(lit71) ? RED : "#e3e6ea"} stroke={INK} strokeWidth={1.2} />
                ))}
                <T x={960} y={530} t="71 %" size={60} c="#c0392b" />
                <T x={960} y={582} t="AT LEAST ONE PICKED-UP DETAIL" size={24} c={PAL.navy} />
              </g>
            </L>
          )}
        </Books>
      </SafeShot>
      <Pill x={960} y={1000} t="PAIRS · THE SAME EVENT?" p={box(now, T6.pairs, T6.trick)} fill="#eef7ee" />
      <Pill x={960} y={1000} t="EACH VIDEO HAS ITS OWN DETAIL" p={box(now, T6.trick + 0.4, T6.bookkeeping)} fill="#fff1d6" />
      <Pill x={960} y={1000} t="EXPERIMENTAL BOOKKEEPING" p={box(now, T6.bookkeeping, T6.ifDetail + 0.8)} fill="#dde8f7" />
      <Pill x={960} y={1000} t="B COULDN'T HAVE SEEN IT" p={box(now, T6.ifDetail + 1.6, T6.discussed)} fill="#ffe1dc" />
      <Pill x={960} y={1000} t="SOME PAIRS TALKED FIRST" p={box(now, T6.discussed + 0.3, T6.pct71)} fill="#fff8c9" />
      <Pill x={960} y={1000} t="IN THE TALKING CONDITION" p={box(now, T6.pct71 + 2.2, TALKING_HIDE)} fill="#fff8c9" />
    </>
  );
};

// ================================================================== scenes + sound
const evidPortal = gateRect(PAVE5_KEYS, N1.from, STREET_W, EVID.x - EVID.w / 2, EVID.y - EVID.h / 2, EVID.w, EVID.h, 16);
const stripPortal = gateRect(DESK_KEYS, N2.from, W6, STRIP6.x - STRIP_W / 2, STRIP6.y - 70, STRIP_W, 140, 18);
const loopPortal = gateRect(CAFE_KEYS, N3.from, W6, CAFE_FRAME.x - CAFE_FRAME.w / 2, CAFE_FRAME.y - CAFE_FRAME.h / 2, CAFE_FRAME.w, CAFE_FRAME.h, 4);

export const ACT6_SCENES = [
  mkScene("tw-upgrade", ACT5_END, N1.from, Upgrade),
  crossScene("tw-dive-evidence", N1.from, N1.to, { outer: Upgrade, inner: DesksScene, portal: evidPortal }),
  mkScene("tw-desks", N1.to, N2.from, DesksScene),
  crossScene("tw-dive-strip", N2.from, N2.to, { outer: DesksScene, inner: CafeScene, portal: stripPortal }),
  mkScene("tw-cafe", N2.to, N3.from, CafeScene),
  crossScene("tw-dive-loop", N3.from, N3.to, { outer: CafeScene, inner: BooksScene, portal: loopPortal }),
  mkScene("tw-books", N3.to, ACT6_END, BooksScene),
];

// bells/chimes ≥ 18 dB under the voice (ding 0.35, sparkle 0.5)
export const ACT6_SFX: SfxCue[] = [
  cue(T6.catch, "ding", 0.35),
  cue(T6.nobody + 0.3, "pop-small"),
  cue(T6.tenFeet, "marker"),
  cue(T6.excellent, "pop"),
  cue(T6.flimsy, "swipe"),
  cue(T6.witnessSaw + 0.3, "pop"),
  cue(T6.tellsRuth + 0.3, "pop-small"),
  cue(T6.beeHears, "whoosh-soft"),
  cue(N1.from + 0.1, "whoosh"),
  cue(T6.noTalk, "pop"),
  cue(T6.noLook, "pop-small"),
  cue(T6.vicWrites + 0.2, "marker"),
  cue(T6.beeWrites + 0.2, "marker"),
  cue(T6.twoSig, "marker"),
  cue(T6.agreement, "ding", 0.35),
  cue(T6.tooLate, "pop"),
  cue(N2.from + 0.1, "whoosh"),
  cue(T6.friends + 0.4, "pop-small"),
  cue(T6.friends + 0.75, "pop-small"),
  cue(T6.friends + 1.1, "pop-small"),
  cue(T6.cancel, "click"),
  cue(T6.discover + 0.3, "swipe"),
  cue(T6.soup, "pop"),
  cue(T6.revise, "whoosh-soft"),
  cue(T6.witnesses, "pop"),
  cue(T6.exchange, "swipe"),
  cue(T6.giveBack, "swipe"),
  cue(T6.confirm, "pop"),
  cue(N3.from + 0.1, "whoosh"),
  cue(T6.gma, "click"),
  cue(T6.pairs, "whoosh-soft"),
  cue(T6.trick + 0.6, "sparkle-twinkle", 0.5),
  cue(T6.ifDetail + 0.8, "swipe"),
  cue(T6.discussed, "pop-small"),
  cue(T6.pct71 + 0.3, "pop"),
];
