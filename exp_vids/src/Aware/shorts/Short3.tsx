// Short 3 — "Happy now, tired three hours later" (Leikas & Ilmarinen 2017) as ONE continuous scene. The vertical set is the
// evening stacked bottom → top: the friends' party at 8:00 (bottom), the street with Ethan's car at 10:00 (middle, Bazi on the
// pavement), Ethan's bedroom at 10:30 (top). The camera rises with the evening; the batteries tell the story; the twist: the
// bill (a long receipt) lands on his bed.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey } from "../../WhenYouDie/lib/camera";
import { Ethan, Guest, Mark, Nora, PAL } from "../lib/cast";
import { Bed, Couch, O, Window } from "../lib/places";
import data from "./vo3.json";
import { END_TAG, K, OnFloor, SH, ShortShell, Stamp, SW, Txt, Word, makeBazi, makeCam, makeWords, World } from "./kit";

const WORDS = (data as { words: Word[] }).words;
const W = makeWords(WORDS);
const T = {
  crash: W.at("crash three hours later"),
  laughs: W.at("Ethan laughs"),
  fine: W.at("Feels fine"),
  then: W.at("Then at half past ten"),
  lying: W.at("lying in bed"),
  exhausted: W.at("exhausted"),
  researchers: W.at("Researchers in Helsinki"),
  helsinki: W.at("Helsinki"),
  people48: W.at("forty-eight people"),
  five: W.at("five times a day"),
  twelve: W.at("twelve days"),
  outgoing: W.at("When people acted outgoing"),
  better: W.at("felt better in the moment"),
  but: W.at("But about three hours later"),
  tired: W.at("more tired"),
  bill: W.at("The bill doesn't arrive"),
  inBed: W.at("It arrives in bed"),
};
export const S3_END = W.last + END_TAG;
const Bazi = makeBazi(WORDS);

// ---------- the set (world 1080 × 1920), bottom → top = 8:00 → 10:00 → 10:30
const BED_FLOOR = 760;
const STREET = 1160;
const PARTY = 1700;
const BED_X = 560;
const LIE = { x: 360, y: 615 }; // Ethan's head on the pillow

const KEYS: readonly CamKey[] = [
  [0, 1, 540, 960], // the whole evening in one frame
  [T.laughs - 0.3, 1, 540, 960],
  [T.laughs + 0.4, 1.4, 480, 1450], // 8:00, the party
  [T.fine - 0.2, 1.4, 480, 1450],
  [T.fine + 0.6, 1.4, 500, 1000], // 10:00, the car
  [T.then - 0.1, 1.4, 500, 1000],
  [T.then + 0.7, 1.4, 500, 560], // 10:30, the bed
  [T.researchers - 0.3, 1.4, 500, 560],
  [T.researchers + 0.6, 1, 540, 960], // the study: the whole evening again
  [T.outgoing - 0.2, 1, 540, 960],
  [T.outgoing + 0.5, 1.4, 480, 1450], // acting outgoing: better in the moment
  [T.but + 0.1, 1.4, 480, 1450],
  [T.but + 1.6, 1.4, 500, 560], // three hours later: up to the bed
  [T.inBed + 0.9, 1.4, 500, 560],
  [T.inBed + 1.6, 1, 540, 960], // pull back
  [S3_END, 1.05, 540, 960],
];
const { cam } = makeCam(KEYS);

const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number; readonly s?: number }> = ({ x, y, cells, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-70} y={-26} width={140} height={52} rx={10} fill={PAL.paper} strokeWidth={3} />
    <rect x={70} y={-10} width={10} height={20} rx={3} fill={PAL.ink} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-62 + i * 32} y={-18} width={26} height={36} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
    ))}
  </g>
);

const Clock: React.FC<{ readonly x: number; readonly y: number; readonly t: string }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-76} y={-34} width={152} height={68} rx={14} fill={PAL.navy} strokeWidth={3} />
    <Txt y={16} t={t} size={44} c={PAL.paper} />
  </g>
);

/** Ethan's car (side view), driver visible through the window. Wheels on the street at y = STREET. */
const Car: React.FC<{ readonly x: number; readonly driver: boolean }> = ({ x, driver }) => (
  <g transform={`translate(${x} 0)`}>
    <path d={`M 430 1030 L 470 900 L 650 900 L 700 1030 Z`} fill="#5b7fb8" {...O} />
    <path d={`M 485 1020 L 512 922 L 638 922 L 670 1020 Z`} fill="#d7eef0" {...O} />
    {driver && <Ethan x={575} y={1150} scale={0.8} sitting facing={1} expression="happy" leftArm={10} rightArm={40} />}
    <path d={`M 485 1020 L 512 922 L 638 922 L 670 1020 Z`} fill="#d7eef0" opacity={0.25} stroke="none" />
    <rect x={370} y={1025} width={400} height={100} rx={30} fill="#5b7fb8" {...O} />
    <circle cx={460} cy={STREET - 30} r={34} fill="#2d2f45" {...O} />
    <circle cx={680} cy={STREET - 30} r={34} fill="#2d2f45" {...O} />
    <circle cx={460} cy={STREET - 30} r={12} fill="#c0c6cf" {...O} />
    <circle cx={680} cy={STREET - 30} r={12} fill="#c0c6cf" {...O} />
    <rect x={752} y={1050} width={20} height={20} rx={4} fill={PAL.mustard} {...O} />
  </g>
);

/** The bill: a long receipt with a torn bottom edge, centre (x, y). */
const Receipt: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) rotate(-8) scale(${s})`} {...O}>
    <path d="M -60 -110 L 60 -110 L 60 100 L 45 112 L 30 100 L 15 112 L 0 100 L -15 112 L -30 100 L -45 112 L -60 100 Z" fill={PAL.paper} strokeWidth={3} />
    {[-80, -55, -30, -5, 20].map((yy) => (
      <path key={yy} d={`M -42 ${yy} L ${yy % 2 ? 30 : 42} ${yy}`} strokeWidth={3} stroke="#64748b" />
    ))}
    <Txt y={70} t="BILL" size={30} c={PAL.bad} />
  </g>
);

/** Ethan lying on his back, head on the pillow at (LIE.x, LIE.y), under the blanket. */
const LyingEthan: React.FC = () => (
  <g>
    <g transform={`translate(${LIE.x + 318 * K} ${LIE.y}) rotate(-90)`}>
      <Ethan x={0} y={0} scale={K} facing={1} pajamas expression="sad" leftArm={10} rightArm={10} />
    </g>
    <rect x={LIE.x + 90} y={LIE.y - 52} width={380} height={110} rx={28} fill="#6f8fd0" {...O} />
  </g>
);

export const Short3: React.FC = () => (
  <ShortShell voice="audio/aw-short3.wav" cues={S3_SFX} bg="#2f3a5c">
    {(now) => {
      const c = cam(now);
      const atParty = now < T.fine - 0.3;
      const drive = ramp(now, T.fine - 0.9, T.fine + 0.3);
      const inCar = now >= T.fine - 0.9 && now < T.then + 0.4;
      const inBed = now >= T.then + 0.4;
      const bedCells = now < T.exhausted ? 4 : now < T.exhausted + 0.4 ? 2 : 1;
      const billIn = ramp(now, T.inBed, T.inBed + 0.5);
      const laugh = atParty || now >= T.outgoing;
      return (
        <>
          <World c={c}>
            {/* night sky (top band) */}
            <rect x={0} y={0} width={SW} height={SH} fill="#2f3a5c" />
            {[110, 300, 780, 980].map((x, k) => (
              <circle key={x} cx={x} cy={70 + (k % 2) * 60} r={4} fill="#fff6d8" />
            ))}
            {/* 10:30 · the bedroom */}
            <rect x={0} y={250} width={SW} height={BED_FLOOR - 250} fill="#dfe6f5" {...O} />
            <Window x={690} y={330} w={170} h={210} sky="#3f4f7a" />
            <Clock x={270} y={340} t="10:30" />
            <OnFloor x={BED_X} floor={BED_FLOOR}>
              <Bed x={BED_X} y={905} w={760} sheet="#5b7fb8" />
            </OnFloor>
            {inBed && <LyingEthan />}
            <Battery x={270} y={450} cells={bedCells} s={0.9} />
            {billIn > 0 && <Receipt x={600} y={LIE.y - 180 + 120 * billIn} s={0.9} />}
            <rect x={0} y={BED_FLOOR} width={SW} height={40} fill="#a9744f" {...O} />
            {/* 10:00 · the street */}
            <rect x={0} y={800} width={SW} height={STREET - 800} fill="#c9d6ee" />
            <rect x={0} y={STREET} width={SW} height={40} fill="#8d949c" {...O} />
            <Clock x={770} y={850} t="10:00" />
            <Car x={-900 * (1 - drive)} driver={inCar} />
            <Bazi now={now} x={230} y={STREET} scale={0.5} mood={now >= T.but ? "surprised" : "happy"} pose="free" leftArm={30} rightArm={60} pointer="up" facing={1} />
            {/* the study: a check-in on the phone, five times a day */}
            {now >= T.researchers + 0.6 && now < T.outgoing && (
              <g transform={`translate(842 1040) scale(${0.85 * Math.min(1, popAt(now, T.people48))})`} {...O}>
                <rect x={-90} y={-130} width={180} height={260} rx={24} fill={PAL.navy} strokeWidth={3} />
                <rect x={-76} y={-112} width={152} height={222} rx={12} fill={PAL.paper} />
                <Txt y={-60} t="HOW DO" size={26} />
                <Txt y={-28} t="YOU FEEL?" size={26} />
                {[-46, 0, 46].map((dx, k) => (
                  <g key={dx}>
                    <circle cx={dx} cy={30} r={18} fill={[PAL.mustard, PAL.sand, PAL.orange][k]} />
                    <path d={k === 0 ? `M ${dx - 8} 36 Q ${dx} 44 ${dx + 8} 36` : k === 1 ? `M ${dx - 8} 38 L ${dx + 8} 38` : `M ${dx - 8} 41 Q ${dx} 33 ${dx + 8} 41`} strokeWidth={2.5} fill="none" />
                  </g>
                ))}
                <Txt y={90} t="5× A DAY" size={22} c={PAL.blue} />
              </g>
            )}
            {/* 8:00 · the party */}
            <rect x={0} y={1200} width={SW} height={PARTY - 1200} fill="#fde2cf" {...O} />
            <rect x={0} y={PARTY} width={SW} height={SH - PARTY} fill="#c99a6b" {...O} />
            <Clock x={560} y={1250} t="8:00" />
            <Battery x={760} y={1240} cells={4} s={0.9} />
            <OnFloor x={640} floor={PARTY}>
              <Couch x={640} w={560} c={PAL.coral} />
            </OnFloor>
            <Mark x={600} y={PARTY} scale={K} sitting facing={-1} expression={laugh ? "happy" : "neutral"} leftArm={14} rightArm={14} />
            <Guest n={2} x={800} y={PARTY} scale={K} facing={-1} expression={laugh ? "happy" : "neutral"} leftArm={14} rightArm={14} />
            <Nora x={430} y={PARTY} scale={K} facing={1} expression={laugh ? "happy" : "neutral"} leftArm={14} rightArm={14} />
            {atParty && <Ethan x={235} y={PARTY} scale={K} facing={1} expression="happy" leftArm={14} rightArm={14} />}
          </World>

          {/* key words, top band */}
          {now >= T.crash && now < T.laughs - 0.1 && <Stamp y={160} t="3 HOURS LATER" s={popAt(now, T.crash)} size={80} />}
          {now >= T.exhausted && now < T.researchers - 0.1 && <Stamp y={160} t="EXHAUSTED" s={popAt(now, T.exhausted)} size={86} />}
          {now >= T.helsinki && now < T.people48 - 0.05 && <Stamp y={160} t="HELSINKI" s={popAt(now, T.helsinki)} size={86} color={PAL.blue} />}
          {now >= T.people48 && now < T.twelve - 0.05 && <Stamp y={160} t="48 PEOPLE" s={popAt(now, T.people48)} size={86} color={PAL.blue} />}
          {now >= T.twelve && now < T.outgoing - 0.1 && <Stamp y={160} t="12 DAYS" s={popAt(now, T.twelve)} size={86} color={PAL.blue} />}
          {now >= T.better && now < T.but - 0.1 && <Stamp y={160} t="BETTER NOW" s={popAt(now, T.better)} size={86} color={PAL.teal} />}
          {now >= T.tired && now < T.bill - 0.1 && <Stamp y={160} t="MORE TIRED" s={popAt(now, T.tired)} size={86} />}
          {now >= T.inBed && <Stamp y={160} t="THE BILL" s={popAt(now, T.inBed + 0.4)} size={90} rot={4} />}
        </>
      );
    }}
  </ShortShell>
);

export const S3_SFX: SfxCue[] = [
  { at: T.crash, name: "pop" },
  { at: T.laughs - 0.2, name: "whoosh-soft" },
  { at: T.fine - 0.9, name: "whoosh" },
  { at: T.then, name: "whoosh-soft" },
  { at: T.exhausted, name: "power-down", gain: 0.5 },
  { at: T.researchers + 0.4, name: "whoosh" },
  { at: T.helsinki, name: "pop-small" },
  { at: T.people48, name: "ding" },
  { at: T.five, name: "click" },
  { at: T.twelve, name: "pop-small" },
  { at: T.outgoing + 0.3, name: "whoosh-soft" },
  { at: T.better, name: "sparkle-twinkle" },
  { at: T.but + 0.2, name: "whoosh" },
  { at: T.tired, name: "pop" },
  { at: T.inBed, name: "swipe" },
  { at: T.inBed + 0.45, name: "slam", gain: 0.5 },
];
