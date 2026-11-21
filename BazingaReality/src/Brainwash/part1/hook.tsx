// Part 1a · Hook + turn (0:00 → "…a metronome"). The package asks for a realistic opening that matches the photoreal
// thumbnail: real archive photos + Flow photoreal stills (user OK, ai-content: yes) with our SVG overlays, then 2D from
// the four doors on.
//  "You'd never be brainwashed."             Flow 1 · EEG man, slow push to his eyes
//  "But in 1961, 26 of 40 ordinary men…"     real Milgram ad + 40 figures, 26 light up, counter
//  "…shocked a stranger at 450 volts. How?"  Flow 2 · finger on the last switch, ring "450 VOLTS", "?"
//  "The shocks were fake… an actor."         Flow 6 · 1950s lab, ring "ACTOR"
//  "But the men flipping…"                   real Milgram ad, ring on $4.00
//  "Eight years earlier… MKUltra"            real declassified page + APPROVED stamp
//  "They tried drugs / shocks / tapes"       real LSD approval page / real ECT machine / Flow 3 goggles + tape → FAILED
//  "…much smaller… it works on you."         Flow 4 · split-light man + metronome
//  "Over seventy years…"                     real NASA night map, eight labs by year
//  "The Wire. The Wipe…"                     2D: the four doors, the Brain with a ✓
//  "It starts with a bell… a metronome."     2D: Pavlov's lab, push to the metronome
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, PAL } from "../lib/cast";
import { Cam04, DoorRoom, PavlovLab, PAVLOV, Stage04 } from "../lib/places";
import { ArchivePhoto, EraBadge, GOLD, HandCaption, Txt, mapXY } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const HOOK_START = 0;
const T = {
  never: at("never be brainwashed"),
  y1961: at("But in 1961"),
  n26: at("26 of 40"),
  shocked: at("shocked a stranger"),
  v450: at("450 volts"),
  how: at("How"),
  stop: at("would you stop"),
  fake: at("The shocks were fake"),
  actor: at("was an actor"),
  but: at("But the men flipping"),
  eight: at("Eight years earlier"),
  cia: at("the CIA had approved"),
  drugs: at("They tried drugs"),
  shocks: at("They tried shocks"),
  tapes: at("They tried tapes"),
  failed: at("It mostly failed"),
  smaller: at("much smaller"),
  quieter: endOf("much quieter"),
  didnt: at("didn't know that"),
  didntEnd: endOf("didn't know that"),
  could: at("Could a human mind"),
  wiped: at("wiped clean"),
  wipedEnd: endOf("written again"),
  stopEnd: endOf("before 450"),
  fromLab: at("from a dog lab"),
  russiaEnd: endOf("lab in Russia"),
  toBase: at("to a basement"),
  stanfordEnd: endOf("at Stanford"),
  well: at("Well, actually"),
  metEnd: endOf("a metronome"),
  works: at("it works on you"),
  seventy: at("Over seventy years"),
  russia: at("dog lab in Russia"),
  four: at("same four backdoors"),
  wire: at("The Wire"),
  wipe: at("The Wipe"),
  tribe: at("The Tribe"),
  small: at("the Small Yes"),
  byEnd: at("By the end"),
  shut: at("shut each one"),
  bell: at("It starts with a bell"),
  metronome: at("a metronome"),
};
export const HOOK_END = endOf("a metronome") + 1.2;

const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
/** Zoom toward a frame point (px, py): the ArchivePhoto translate that keeps that point still while scaling to z. */
const toward = (z: number, px: number, py: number) => ({ z, x: -(px - 960) * (z - 1), y: -(py - 540) * (z - 1) });
/** A word chip at the bottom centre. */
const Chip: React.FC<{ readonly t: string; readonly p: number }> = ({ t, p }) =>
  p > 0.01 ? (
    <g transform={`translate(960 960) scale(${p})`}>
      <rect x={-t.length * 17 - 40} y={-44} width={t.length * 34 + 80} height={84} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
      <Txt x={0} y={14} t={t} size={46} />
    </g>
  ) : null;
/** A rubber stamp that slams on (scale from big to 1). */
const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly t: string; readonly sub?: string; readonly rot?: number }> = ({ x, y, p, t, sub, rot = -12 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2.2 - 1.2 * p})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-t.length * 26 - 30} y={sub ? -62 : -50} width={t.length * 52 + 60} height={sub ? 124 : 100} rx={10} fill="rgba(255,250,240,0.85)" stroke={PAL.orange} strokeWidth={9} />
      <Txt x={0} y={sub ? -8 : 22} t={t} size={64} color={PAL.orange} />
      {sub && <Txt x={0} y={44} t={sub} size={30} color={PAL.orange} />}
    </g>
  ) : null;

// ---------- the photo beats
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);

const FIG_X = (i: number) => 130 + (i % 8) * 56;
const FIG_Y = (i: number) => 400 + Math.floor(i / 8) * 92;
const EegScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const shown = ramp(now, T.y1961 + 0.2, T.y1961 + 0.8);
  const count = Math.min(26, Math.floor(ramp(now, T.n26, T.n26 + 1.3, 0, 26.99)));
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/flow/flow1-eeg-man-CLEAN.png" p={prog(now, t0, t1)} from={toward(1.02, 1560, 560)} to={toward(1.18, 1560, 560)} grade={false} />
      <Svg>
        <HandCaption now={now} text="you'd never be brainwashed…" start={T.never} end={T.y1961 - 0.1} hide={T.y1961 + 0.5} x={420} y={250} size={58} />
        <g opacity={shown}>
          <EraBadge text="1961 · NEW HAVEN" pop={popAt(now, T.y1961)} />
          {Array.from({ length: 40 }, (_, i) => {
            const lit = i < count;
            return (
              <g key={i} transform={`translate(${FIG_X(i)} ${FIG_Y(i)})`} {...O}>
                <circle cx={0} cy={-58} r={13} fill={lit ? PAL.orange : "#c9ccd3"} />
                <path d="M -16 -4 Q -18 -42 0 -42 Q 18 -42 16 -4 Z" fill={lit ? PAL.orange : "#c9ccd3"} />
              </g>
            );
          })}
          <rect x={160} y={880} width={340} height={120} rx={22} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={330} y={962} t={`${count} / 40`} size={70} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

const SwitchScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const q = popAt(now, T.how);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/flow/flow2-switch-finger-CLEAN.png" p={prog(now, t0, t1)} from={toward(1, 1440, 640)} to={toward(1.18, 1440, 640)} ring={{ x: 1440, y: 690, r: 120, label: "450 VOLTS" }} ringAt={(T.v450 - t0) / (t1 - t0)} grade={false} />
      <Svg>
        <HandCaption now={now} text="would you stop before 450?" start={T.stop} end={T.stopEnd} x={520} y={250} size={56} />
        {q > 0.01 && (
          <g transform={`translate(520 470) scale(${q})`}>
            <circle cx={0} cy={0} r={110} fill={GOLD} {...O} strokeWidth={4} />
            <Txt x={0} y={48} t="?" size={150} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

const ActorScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/flow/flow6-1950s-lab-CLEAN.png" p={prog(now, t0, t1)} from={toward(1, 1380, 560)} to={toward(1.12, 1380, 560)} ring={{ x: 1380, y: 560, r: 130, label: "ACTOR" }} ringAt={(T.actor - t0) / (t1 - t0)} grade={false} />
      <Svg>
        <Chip t="THE SHOCKS WERE FAKE" p={popAt(now, T.fake + 0.2)} />
      </Svg>
    </AbsoluteFill>
  );
};

const AdScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch5-milgram-ad.png" fit="contain" p={prog(now, t0, t1)} from={{ z: 1, x: 240, y: 0 }} to={{ z: 1.08, x: 250, y: 20 }} ring={{ x: 1075 + 240, y: 112, r: 70 }} ringAt={0.2} caption="Milgram, 1961 · Wikimedia Commons · public domain" />
      <Svg>
        <HandCaption now={now} text="they didn't know" start={T.didnt} end={T.didntEnd} x={330} y={520} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

const MemoScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/hook-mkultra-doc2.jpg" fit="contain" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.2, x: -60, y: 50 }} caption="CIA, declassified · public domain" />
      <Svg>
        <EraBadge text="1953 · WASHINGTON" pop={popAt(now, T.eight)} />
        <Stamp x={1560} y={560} p={popAt(now, t0 + 0.4, 9, 220)} t="MKULTRA" sub="APPROVED · 1953" />
      </Svg>
    </AbsoluteFill>
  );
};

const Memo2Scene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/hook-mkultra-memo.gif" fit="contain" p={prog(now, t0, t1)} from={{ z: 1.05, x: 0, y: 0 }} to={{ z: 1.18, x: 0, y: 40 }} caption="CIA, declassified · public domain" />
      <Svg>
        <HandCaption now={now} text="wiped clean… and written again?" start={T.wiped} end={T.wipedEnd} x={960} y={1000} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

const PANELS = [
  { src: "brainwash/archival/hook-mkultra-lsd.jpg", word: "DRUGS", at: () => T.drugs, fit: "contain" as const },
  { src: "brainwash/archival/ch3-ect-machine.jpg", word: "SHOCKS", at: () => T.shocks, fit: "cover" as const },
  { src: "brainwash/flow/flow3-goggles-tape-CLEAN.png", word: "TAPES", at: () => T.tapes, fit: "cover" as const },
];
// One 3-panel shot (drugs, shocks, tapes slide in on their words), then a push into the tapes panel + FAILED.
const TriedScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const push = ramp(now, T.failed - 0.3, T.failed + 0.5);
  const e = push * push * (3 - 2 * push);
  const z = 1 + 1.9 * e;
  // CSS applies translate first, then scale about the centre: the tapes panel centre (1587, 500) ends at the frame centre
  const tx = -(1587 - 960) * e;
  const ty = -(500 - 540) * e;
  return (
    <AbsoluteFill style={{ background: "#1d1d1f", overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${z}) translate(${tx}px, ${ty}px)` }}>
        {PANELS.map((pn, k) => {
          const p = popAt(now, pn.at(), 15, 160);
          return (
            <div
              key={pn.word}
              style={{
                position: "absolute",
                left: 40 + k * 627,
                top: 150,
                width: 587,
                height: 700,
                border: `3px solid ${PAL.paper}`,
                borderRadius: 18,
                overflow: "hidden",
                background: PAL.paper,
                opacity: Math.min(1, p * 1.5),
                transform: `translateY(${(1 - p) * 120}px)`,
              }}
            >
              <Img src={staticFile(pn.src)} style={{ width: "100%", height: "100%", objectFit: pn.fit, transform: `scale(${1.04 + 0.06 * ramp(now, pn.at(), pn.at() + 5)})` }} />
            </div>
          );
        })}
        <Svg>
          {PANELS.map((pn, k) => (
            <g key={pn.word} transform={`translate(${333 + k * 627} 930) scale(${popAt(now, pn.at() + 0.15)})`}>
              <rect x={-pn.word.length * 15 - 34} y={-40} width={pn.word.length * 30 + 68} height={76} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={13} t={pn.word} size={42} />
            </g>
          ))}
        </Svg>
      </AbsoluteFill>
      <Svg>
        <Stamp x={960} y={470} p={popAt(now, T.failed + 0.35, 9, 220)} t="FAILED" rot={-8} />
      </Svg>
    </AbsoluteFill>
  );
};

const YouScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/flow/flow4-metronome-man-CLEAN.png" p={prog(now, t0, t1)} from={toward(1, 1490, 400)} to={toward(1.25, 1490, 400)} grade={false} />
      <Svg>
        <HandCaption now={now} text="much smaller… much quieter" start={T.smaller} end={T.quieter} x={430} y={380} size={54} />
        <g opacity={ramp(now, T.works, T.works + 0.4)}>
          <rect x={150} y={470} width={560} height={110} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={430} y={544} t="IT WORKS ON YOU" size={50} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- the night map, eight labs by year
const LABS: readonly { readonly name: string; readonly year: string; readonly lon: number; readonly lat: number; readonly lx: number; readonly ly: number }[] = [
  { name: "St Petersburg", year: "1904", lon: 30.3, lat: 59.9, lx: 1141, ly: 96 },
  { name: "Baltimore", year: "1920", lon: -76.6, lat: 39.3, lx: 560, ly: 470 },
  { name: "Korea", year: "1950", lon: 127, lat: 40, lx: 1722, ly: 400 },
  { name: "Swarthmore", year: "1951", lon: -75.35, lat: 39.9, lx: 770, ly: 400 },
  { name: "Montreal", year: "1953", lon: -73.6, lat: 45.5, lx: 640, ly: 150 },
  { name: "Chicago", year: "1954", lon: -87.6, lat: 41.9, lx: 330, ly: 200 },
  { name: "New Haven", year: "1961", lon: -72.9, lat: 41.3, lx: 800, ly: 290 },
  { name: "Palo Alto", year: "1971", lon: -122.1, lat: 37.4, lx: 230, ly: 430 },
];
const labAt = (k: number) => T.russia + (k / (LABS.length - 1)) * (T.four - T.russia) * 0.95;
const MapScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/hook-night-map-4k.jpg" p={0} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1, x: 0, y: 0 }} caption="NASA Earth Observatory · public domain" grade={false} />
      <Svg>
        {LABS.map((l, k) => {
          const ti = labAt(k);
          const p = popAt(now, ti);
          const { x, y } = mapXY(l.lon, l.lat);
          if (p < 0.01) return null;
          const w = (l.name.length + l.year.length) * 14 + 60;
          return (
            <g key={l.name}>
              <path d={`M ${x} ${y} L ${l.lx} ${l.ly}`} stroke={PAL.mustard} strokeWidth={2.5} strokeDasharray="6 6" opacity={p} />
              <circle cx={x} cy={y} r={10 * p} fill={PAL.orange} {...O} />
              <circle cx={x} cy={y} r={10 + 30 * ((now - ti) % 1.4)} fill="none" stroke={PAL.orange} strokeWidth={3} opacity={Math.max(0, 1 - ((now - ti) % 1.4) / 1.4)} />
              <g transform={`translate(${l.lx} ${l.ly}) scale(${p})`}>
                <rect x={-w / 2} y={-26} width={w} height={48} rx={12} fill={PAL.paper} {...O} />
                <Txt x={0} y={8} t={`${l.name} · ${l.year}`} size={24} />
              </g>
            </g>
          );
        })}
        <HandCaption now={now} text="from a dog lab in Russia…" start={T.fromLab} end={T.russiaEnd} hide={T.toBase} x={960} y={800} size={54} />
        <HandCaption now={now} text="…to a basement at Stanford" start={T.toBase} end={T.stanfordEnd} hide={T.four} x={960} y={800} size={54} />
        <g opacity={ramp(now, T.four, T.four + 0.4) * ramp(now, t1 - 0.4, t1, 1, 0)}>
          <rect x={660} y={900} width={600} height={90} rx={22} fill={PAL.paper} {...O} />
          <Txt x={960} y={962} t="4 BACKDOORS INTO THE BRAIN" size={40} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2D from here: the four doors
const DoorScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lit = [T.wire, T.wipe, T.tribe, T.small].map((ti) => ramp(now, ti, ti + 0.35));
  const b = popAt(now, T.byEnd);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1.15, 960, 600], [T.small + 0.6, 1, 960, 540]]}>
          <DoorRoom lit={lit} open={[0, 0, 0, ramp(now, T.byEnd, T.byEnd + 0.6, 0, 0.55)]}>
            {b > 0.01 && (
              <g>
                <Brain x={1455} y={880} scale={0.62 * b} mood="happy" leftArm={20} rightArm={110} />
                <g transform={`translate(1560 520) scale(${popAt(now, T.shut)})`}>
                  <rect x={-60} y={-70} width={120} height={140} rx={10} fill={PAL.paper} {...O} />
                  <path d="M -32 2 L -8 30 L 36 -30" stroke={PAL.blue} strokeWidth={14} fill="none" />
                </g>
              </g>
            )}
          </DoorRoom>
        </Cam04>
      </Stage04>
    </AbsoluteFill>
  );
};

// ---------- it starts with a bell… a metronome
const BellScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1.4, 760, 520], [T.metronome, 2.2, PAVLOV.shelf, 330]]}>
          <PavlovLab />
        </Cam04>
      </Stage04>
      <Svg>
        <g opacity={ramp(now, T.bell + 0.3, T.bell + 0.8) * ramp(now, T.metronome - 0.1, T.metronome + 0.2, 1, 0)}>
          <g transform="translate(1250 360)" {...O}>
            <path d="M -60 60 Q -60 -60 0 -70 Q 60 -60 60 60 Z" fill={GOLD} />
            <circle cx={0} cy={72} r={14} fill={GOLD} />
          </g>
          <path d="M 1150 250 L 1350 470" stroke={PAL.coral} strokeWidth={14} />
        </g>
        <HandCaption now={now} text="well, actually… a metronome" start={T.well} end={T.metEnd} x={960} y={1010} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const HOOK_SCENES = [
  { from: HOOK_START, to: T.shocked, C: EegScene },
  { from: T.shocked, to: T.fake, C: SwitchScene },
  { from: T.fake, to: T.but, C: ActorScene },
  { from: T.but, to: T.cia, C: AdScene },
  { from: T.cia, to: T.could, C: MemoScene },
  { from: T.could, to: T.drugs, C: Memo2Scene },
  { from: T.drugs, to: T.smaller, C: TriedScene },
  { from: T.smaller, to: T.seventy, C: YouScene },
  { from: T.seventy, to: T.wire, C: MapScene },
  { from: T.wire, to: T.bell, C: DoorScene },
  { from: T.bell, to: HOOK_END, C: BellScene },
];

export const HOOK_SFX: readonly SfxCue[] = [
  { at: T.never, name: "whoosh-soft" },
  { at: T.n26, name: "pop-small" },
  { at: T.n26 + 0.65, name: "pop-small" },
  { at: T.shocked, name: "camera-shutter" },
  { at: T.v450, name: "neuron-zap" },
  { at: T.how, name: "pop" },
  { at: T.stop, name: "heartbeat", len: 2.2 },
  { at: T.fake, name: "camera-shutter" },
  { at: T.actor, name: "ding" },
  { at: T.but, name: "camera-shutter" },
  { at: T.but + 1.0, name: "marker" },
  { at: T.cia, name: "camera-shutter" },
  { at: T.cia + 0.4, name: "pop" },
  { at: T.could, name: "swipe" },
  { at: T.drugs, name: "click" },
  { at: T.shocks, name: "click" },
  { at: T.tapes, name: "click" },
  { at: T.failed, name: "whoosh-soft" },
  { at: T.failed + 0.35, name: "crunch-synth" },
  { at: T.smaller, name: "whoosh-soft" },
  { at: T.works, name: "ding" },
  { at: T.seventy, name: "whoosh-soft" },
  ...LABS.map((_, k) => ({ at: labAt(k), name: "pop-small" as const })),
  { at: T.four, name: "ding" },
  { at: T.wire, name: "click" },
  { at: T.wipe, name: "click" },
  { at: T.tribe, name: "click" },
  { at: T.small, name: "click" },
  { at: T.byEnd, name: "pop" },
  { at: T.shut, name: "sparkle-twinkle" },
  { at: T.bell, name: "whoosh" },
  { at: T.metronome, name: "clock-tick", len: 1.6 },
];
