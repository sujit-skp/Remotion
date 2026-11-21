// Story 10 · hook + turn + the first line of Ch 1 (0:00 → "…a timer starts inside his head."). Script:
// Stories/10 …/script-beats.md (HOOK, TURN, CH 1 first beat).
//  1 "Lose one night…drunk. But you'd never notice."   real Times Square photo, 1953 (LOC, PD), slow push; chips
//    "One man lost eight."                              crossfade into our 2D glass booth at night; counter 0 → 201 H,
//                                                       eight moons light up along the booth roof
//    "What actually happens to your brain without sleep?"  scene darkens, handwritten question
//  2 "Scientists have been finding out…eleven days…"    paper world map, Trump presents; pins pop on their words
//    "So we're going to do it with you. Hour by hour."  map dims, a big HOURS AWAKE clock face (needle on 0)
//  3 "Meet Ethan. It's seven…" → "…what one good night gives back."  zoom through the clock into Ethan's bedroom;
//                                                       alarm 7:00; Ethan stretches; HOURS AWAKE counter top-right;
//                                                       Trump unrolls the countdown strip 24 → 264 h, then TONIGHT
//  4 "The moment Ethan opens his eyes, a timer starts inside his head."  push in on Ethan; an hourglass flips over him
// Every beat is anchored to a spoken word (words.ts). Trump (the host) is the only mouth that moves.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../ExtremeWealth/lib/theme";
import { SceneDef } from "../ExtremeWealth/Timeline";
import { Chip, Svg } from "./lib/bits";
import { Ethan, PAL, Tripp } from "./lib/cast";
import { HostLive } from "./lib/host";
import { FEET, O } from "./lib/places";
import { APT, APT_W, Apartment, SQUARE, SQUARE_W, TimesSquare, WorldMap } from "./lib/sets";
import { PortalZoom } from "./lib/transitions";
import { ArchivePhoto, HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const HOOK_START = 0;
const T = {
  drunk: at("drunk"),
  notice: at("never notice"),
  oneMan: at("One man lost"),
  eight: at("eight"),
  what: at("What actually happens"),
  whatEnd: endOf("without sleep"),
  scientists: at("Scientists have been"),
  hundred: at("hundred years"),
  labs: at("awake in labs"),
  radio: at("radio star"),
  booth: at("glass booth"),
  teen: at("a teenager"),
  eleven: at("eleven days"),
  withYou: at("do it with you"),
  hourBy: at("Hour by hour"),
  meet: at("Meet Ethan"),
  seven: at("seven in the morning"),
  woken: at("just woken up"),
  wont: at("He won't sleep"),
  longTime: at("very long time"),
  byEnd: at("By the end"),
  each: at("each hour"),
  goodNight: at("one good night"),
  moment: at("The moment Ethan"),
  timer: at("a timer starts"),
  head: endOf("inside his head"),
};
export const HOOK_END = T.head + 0.4;

// Scene windows (absolute voice seconds); each boundary sits in a pause.
const B = {
  s2: T.scientists - 0.3,
  s3: T.meet - 0.3,
  s4: T.moment - 0.25,
};
const TO_BOOTH = { at: T.oneMan - 0.25, dur: 0.5 };
const INTO_CLOCK = { at: B.s3, dur: 1.1 };

// ================================================================ 1 · Times Square, 1953 → the booth
const BOOTH_KEYS: readonly CamKey[] = [
  [TO_BOOTH.at, 1.06, SQUARE.booth, 560],
  [B.s2, 1.14, SQUARE.booth, 520],
];
/** Eight moons along the booth roof, lighting up one by one between `a` and `b`. */
const Moons: React.FC<{ readonly now: number; readonly a: number; readonly b: number }> = ({ now, a, b }) => (
  <g>
    {Array.from({ length: 8 }, (_, k) => {
      const on = popAt(now, a + ((b - a) * k) / 7);
      const x = SQUARE.booth - 315 + k * 90;
      return (
        <g key={k} transform={`translate(${x} ${FEET - 760}) scale(${Math.min(1.1, 0.6 + 0.4 * on)})`} opacity={0.35 + 0.65 * Math.min(1, on)}>
          <circle cx={0} cy={0} r={24} fill={on > 0.5 ? "#f6f1d3" : "#8a92b0"} {...O} />
          <circle cx={11} cy={-7} r={20} fill="#4a5a8c" stroke="none" />
        </g>
      );
    })}
  </g>
);
const BoothView: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = smooth(clamp01((now - T.oneMan) / (T.what - T.oneMan)));
  const hours = Math.round(201 * k);
  return (
    <SafeShot now={now} keys={BOOTH_KEYS} worldW={SQUARE_W}>
      <TimesSquare hours={`${hours} HOURS AWAKE`}>
        <Moons now={now} a={T.oneMan + 0.1} b={T.what - 0.1} />
        <Tripp x={SQUARE.booth - 160} y={FEET} scale={1.35} headphones expression={hours > 120 ? "worried" : "neutral"} leftArm={14} rightArm={34} />
        <HostLive now={now} x={SQUARE.booth + 720} y={FEET} scale={0.66} mood="worried" />
      </TimesSquare>
    </SafeShot>
  );
};

const HookScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const p = clamp01((now - t0) / (TO_BOOTH.at + TO_BOOTH.dur - t0));
  const photo = 1 - smooth(clamp01((now - TO_BOOTH.at) / TO_BOOTH.dur));
  const dark = ramp(now, T.what, T.what + 0.7, 0, 0.55);
  const chipsOut = 1 - smooth(ramp(now, TO_BOOTH.at - 0.1, TO_BOOTH.at + 0.25));
  void t1;
  return (
    <AbsoluteFill>
      {photo < 1 && (
        <AbsoluteFill>
          <Svg>
            <BoothView now={now} />
          </Svg>
        </AbsoluteFill>
      )}
      {photo > 0 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="nosleep/archival/times-square-1953.jpg" p={p} from={{ z: 1.02, x: 0, y: -20 }} to={{ z: 1.14, x: 40, y: -10 }} caption="Times Square, 1953 · Gottscho-Schleisner, Library of Congress (public domain)" />
          <Svg>
            <Chip x={960} y={150} t="1 NIGHT WITHOUT SLEEP" p={popAt(now, 0.25) * chipsOut} size={46} color={PAL.paper} fill={INK} />
            <Chip x={960} y={250} t="≈ TESTS LIKE DRUNK" p={popAt(now, T.drunk) * chipsOut} size={46} color={PAL.navy} />
            <Chip x={960} y={860} t="…AND YOU WOULDN'T NOTICE" p={popAt(now, T.notice) * chipsOut} size={40} color={PAL.paper} fill={PAL.coral} />
          </Svg>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: "#10131c", opacity: dark }} />
      <Svg>
        <HandCaption now={now} text="What happens" start={T.what + 0.1} end={T.what + (T.whatEnd - T.what) * 0.35} x={80} y={470} size={62} anchor="start" />
        <HandCaption now={now} text="to your brain" start={T.what + (T.whatEnd - T.what) * 0.35} end={T.what + (T.whatEnd - T.what) * 0.65} x={80} y={550} size={62} anchor="start" />
        <HandCaption now={now} text="without sleep?" start={T.what + (T.whatEnd - T.what) * 0.65} end={T.whatEnd} x={80} y={630} size={62} anchor="start" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ 2 · the world map → the HOURS AWAKE clock
type Pin = { readonly lon: number; readonly lat: number; readonly label: string; readonly at: number; readonly dx?: number; readonly dy?: number };
const PINS: readonly Pin[] = [
  { lon: -91.5, lat: 41.7, label: "IOWA 1896", at: T.hundred, dx: -40, dy: 150 },
  { lon: 138.6, lat: -34.9, label: "ADELAIDE 1997", at: T.labs },
  { lon: -122.3, lat: 37.9, label: "BERKELEY 2007", at: T.labs + 0.2, dx: -330, dy: 40 },
  { lon: -89.4, lat: 43.1, label: "MADISON 2011", at: T.labs + 0.4, dx: -160, dy: -90 },
  { lon: -77.6, lat: 43.2, label: "ROCHESTER 2013", at: T.labs + 0.6, dx: 90, dy: -40 },
  { lon: -74, lat: 40.76, label: "NEW YORK 1959", at: T.booth, dx: 120, dy: 90 },
  { lon: -117.2, lat: 32.7, label: "SAN DIEGO 1964", at: T.eleven, dx: -300, dy: 160 },
];
const CLOCK = { x: 960, y: 520, r: 230 };
/** The big HOURS AWAKE clock face (needle at `h` hours of a 24-hour dial). */
const HoursDial: React.FC<{ readonly p: number; readonly h?: number }> = ({ p, h = 0 }) =>
  p > 0.01 ? (
    <g transform={`translate(${CLOCK.x} ${CLOCK.y}) scale(${Math.min(1.06, p)})`}>
      <circle cx={0} cy={0} r={CLOCK.r} fill={PAL.paper} {...O} strokeWidth={6} />
      {Array.from({ length: 24 }, (_, k) => {
        const a = (k / 24) * 2 * Math.PI;
        const r0 = k % 6 === 0 ? CLOCK.r - 44 : CLOCK.r - 26;
        return <path key={k} d={`M ${Math.sin(a) * r0} ${-Math.cos(a) * r0} L ${Math.sin(a) * (CLOCK.r - 10)} ${-Math.cos(a) * (CLOCK.r - 10)}`} stroke={INK} strokeWidth={k % 6 === 0 ? 6 : 3} />;
      })}
      <Txt x={0} y={-70} t="HOURS AWAKE" size={34} color={PAL.navy} />
      <Txt x={0} y={110} t={`${h}`} size={64} color={PAL.coral} />
      <path d={`M 0 0 L ${Math.sin((h / 24) * 2 * Math.PI) * (CLOCK.r - 60)} ${-Math.cos((h / 24) * 2 * Math.PI) * (CLOCK.r - 60)}`} stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <circle cx={0} cy={0} r={14} fill={INK} />
    </g>
  ) : null;

const MapView: React.FC<{ readonly now: number }> = ({ now }) => {
  const dim = ramp(now, T.withYou, T.withYou + 0.6, 0, 0.5);
  return (
    <g>
      <WorldMap pins={PINS.map((pin) => ({ ...pin, on: Math.min(1, popAt(now, pin.at)) }))} />
      <Chip x={560} y={930} t="OVER 100 YEARS OF EXPERIMENTS" p={popAt(now, T.hundred) * (1 - smooth(ramp(now, T.withYou, T.withYou + 0.4)))} size={28} />
      <rect x={-20} y={-20} width={1960} height={1120} fill="#2a3566" opacity={dim} stroke="none" />
      <HoursDial p={popAt(now, T.withYou + 0.3)} h={0} />
      <Chip x={960} y={880} t="HOUR BY HOUR" p={popAt(now, T.hourBy)} size={40} color={PAL.paper} fill={PAL.coral} />
      <HostLive now={now} x={1490} y={1030} scale={0.62} mood={now > T.withYou ? "wink" : "happy"} rim={now > T.withYou} />
    </g>
  );
};

// ================================================================ 3 · Ethan's bedroom, Monday 7:00 AM
export const BED_KEYS: readonly CamKey[] = [
  [B.s3, 1, 960, 540],
  [T.wont - 0.2, 1, 960, 540],
  [T.wont + 0.6, 0.94, 960, 520],
  [B.s4, 0.94, 960, 520],
  [B.s4 + 2.4, 1.75, APT.bed + 60, 300],
];
const STRIP = ["24 H", "36 H", "72 H", "120 H", "201 H", "264 H"] as const;
/** Small HOURS AWAKE counter, top-right (screen space). */
export const HoursChip: React.FC<{ readonly p: number; readonly h: number }> = ({ p, h }) =>
  p > 0.01 ? (
    <g transform={`translate(1740 96) scale(${Math.min(1.06, p)})`}>
      <rect x={-150} y={-46} width={300} height={92} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <circle cx={-104} cy={0} r={28} fill={PAL.skyLight} {...O} strokeWidth={3} />
      <path d="M -104 0 L -104 -18 M -104 0 L -92 8" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      <Txt x={-62} y={-8} t="HOURS AWAKE" size={22} color={PAL.navy} anchor="start" />
      <Txt x={-62} y={30} t={`${h}`} size={34} color={PAL.coral} anchor="start" />
    </g>
  ) : null;

/** The hourglass that flips over Ethan's head ("a timer starts"); `flip` 0–1. */
const Hourglass: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly flip: number; readonly s?: number }> = ({ x, y, p, flip, s = 1 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p) * s}) rotate(${180 * smooth(flip)})`}>
      <rect x={-46} y={-78} width={92} height={14} rx={6} fill={PAL.wood} {...O} />
      <rect x={-46} y={64} width={92} height={14} rx={6} fill={PAL.wood} {...O} />
      <path d="M -36 -64 L 36 -64 L 4 0 L 36 64 L -36 64 L -4 0 Z" fill="#eaf6fb" {...O} />
      <path d={flip > 0.5 ? "M -26 -54 L 26 -54 L 4 -8 L -4 -8 Z" : "M -26 54 L 26 54 L 6 30 L -6 30 Z"} fill={PAL.mustard} stroke="none" />
    </g>
  ) : null;

export const BedroomView: React.FC<{ readonly now: number }> = ({ now }) => {
  const woke = now >= T.woken;
  const arms = woke ? 150 * smooth(ramp(now, T.woken, T.woken + 0.6)) * (1 - smooth(ramp(now, T.wont + 0.4, T.wont + 1))) : 0;
  const stripP = (k: number) => popAt(now, T.longTime + 0.1 + k * 0.18);
  const stripOut = 1 - smooth(ramp(now, B.s4 + 0.2, B.s4 + 0.7));
  const alarmShake = now > T.seven && now < T.seven + 1 ? Math.sin(now * 60) * 4 : 0;
  return (
    <SafeShot now={now} keys={BED_KEYS} worldW={APT_W}>
      <Apartment time="day" alarmText="7:00">
        <g transform={`translate(${alarmShake} 0)`}>
          {now > T.seven && now < T.seven + 1.2 && <circle cx={APT.alarm} cy={FEET - 345} r={70} fill="#ffe58a" opacity={0.35} stroke="none" />}
        </g>
        <Ethan x={APT.bed + 60} y={FEET} scale={1.5} outfit="pajamas" expression={woke ? "happy" : "asleep"} leftArm={14 + arms} rightArm={14 + arms} />
        <Hourglass x={APT.bed + 60} y={FEET - 700} p={popAt(now, T.timer - 0.2)} flip={ramp(now, T.timer + 0.1, T.timer + 0.9)} s={0.8} />
        <HostLive now={now} x={APT.bed + 720} y={FEET} scale={0.68} mood={now > T.wont ? "worried" : "happy"} pointer={now > T.wont && now < B.s4 ? "point" : "up"} />
      </Apartment>
      {/* the countdown strip Trump unrolls, in the room's empty wall space (world coords) */}
      <g opacity={stripOut}>
        {STRIP.map((t, k) => (
          <Chip key={t} x={APT.bed - 330 + k * 150} y={108} t={t} p={stripP(k)} size={34} color={k > 3 ? PAL.paper : PAL.navy} fill={k > 3 ? PAL.coral : PAL.paper} />
        ))}
        <Chip x={APT.bed - 330 + 6 * 150 + 40} y={108} t="TONIGHT" p={popAt(now, T.goodNight)} size={34} color={PAL.paper} fill={PAL.blue} />
        <Chip x={APT.bed + 60} y={200} t="WHAT EACH HOUR TAKES" p={popAt(now, T.each) * (1 - smooth(ramp(now, T.goodNight - 0.2, T.goodNight + 0.2)))} size={30} />
      </g>
    </SafeShot>
  );
};

const TurnScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <PortalZoom
          now={now}
          start={INTO_CLOCK.at}
          dur={INTO_CLOCK.dur}
          portal={{ kind: "circle", x: CLOCK.x, y: CLOCK.y, r: CLOCK.r - 20 }}
          outer={<MapView now={now} />}
          inner={<BedroomView now={now} />}
          innerBg="#cfe3f0"
          fadeIn={[0.05, 0.35]}
          flash="#fff3c4"
        />
        <HoursChip p={popAt(now, T.meet + 0.2)} h={0} />
      </Svg>
    </AbsoluteFill>
  );
};

const MapScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.s2, B.s2 + 0.4))}>
          <MapView now={now} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

export const HOOK_SCENES: SceneDef[] = [
  { from: HOOK_START, to: B.s2, C: HookScene },
  { from: B.s2, to: B.s3, C: MapScene },
  { from: B.s3, to: HOOK_END, C: TurnScene },
];

// Light cues on on-screen events (names = family originals; rotate10 spreads them over their variants).
export const HOOK_SFX: SfxCue[] = [
  { at: 0.25, name: "pop" },
  { at: T.drunk, name: "pop-small" },
  { at: T.notice, name: "click" },
  { at: TO_BOOTH.at, name: "whoosh-soft" },
  { at: T.oneMan + 0.1, name: "clock-tick" },
  { at: (T.oneMan + T.what) / 2, name: "clock-tick" },
  { at: T.what, name: "whoosh-soft" },
  { at: B.s2, name: "swipe" },
  { at: T.hundred, name: "pop" },
  { at: T.labs, name: "pop-small" },
  { at: T.labs + 0.4, name: "pop-small" },
  { at: T.booth, name: "pop" },
  { at: T.eleven, name: "pop" },
  { at: T.withYou + 0.3, name: "ding" },
  { at: T.hourBy, name: "clock-tick" },
  { at: INTO_CLOCK.at, name: "whoosh" },
  { at: T.seven, name: "ding" },
  { at: T.woken, name: "pop-small" },
  { at: T.longTime + 0.1, name: "click" },
  { at: T.longTime + 0.1 + 5 * 0.18, name: "pop-small" },
  { at: T.goodNight, name: "sparkle-twinkle" },
  { at: B.s4 + 0.3, name: "whoosh-soft" },
  { at: T.timer + 0.1, name: "swipe" },
];
