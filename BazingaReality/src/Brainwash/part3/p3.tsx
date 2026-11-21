// Part 3 (10:37 "Lifton found a third step" → 12:27, before "But that wasn't the story America heard"):
//  1 the prison cell: a ring of cellmates pushes Ethan to confess → he gives in → warm light, welcomed back
//  2 inside the head: the pain gauge drops, relief → "DEATH AND REBIRTH"
//  3 the ship: Schein's two piles — WENT ALONG (tall) vs TRULY CONVERTED (tiny)
//  4 Lewin's three stages as an ice block: OLD ME melts → reshaped → refreezes NEW ME; the camps manage two of three
//  5 the dock: Ethan steps off the ship, "MAYBE I MEANT IT" blows away
//  6 the 21 who stayed: most walk back home over the years
//  7 the four doors: THE TRIBE + THE SMALL YES glow while Ethan is inside the circle, dim when he steps out
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrMid, Ethan, Hand, NameTag, PAL, Person } from "../lib/cast";
import { Cam04, Cell, DoorRoom, FEET, ShipDeck, Stage04 } from "../lib/places";
import { Calendar, Gauge } from "../lib/props";
import { EraBadge, GOLD, HandCaption, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly rot?: number; readonly hide?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, rot = 0, hide = 1 }) =>
  p > 0.01 && hide > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`} opacity={hide}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;

const P3 = at("Lifton found a third step");
const a = (phrase: string) => at(phrase, P3);
const T = {
  start: P3,
  confession: a("the confession"),
  confess: a("The prisoner had to confess"),
  again: a("again and again"),
  judged: a("judged by his progress"),
  hours: a("pushed him for hours"),
  pressure: a("Now the pressure"),
  only: a("the only people he has left"),
  moment: a("And the moment he finally"),
  stops: a("the shouting stops"),
  smile: a("They smile"),
  welcome: a("They welcome him back"),
  causing: a("When the people causing"),
  relief: a("relief can feel a lot like love"),
  reliefEnd: endOf("a lot like love", P3),
  rebirth: a("a kind of death and rebirth"),
  soDid: a("So did it work"),
  surprised: a("surprised everyone"),
  fewBelieved: a("Schein found that very few"),
  collaborated: a("Most had collaborated"),
  dropped: a("dropped it the moment"),
  stages: a("Schein later described"),
  lewin: a("Kurt Lewin"),
  unfreeze: a("First, unfreeze"),
  change: a("Then, change them"),
  refreeze: a("Then, refreeze"),
  firstTwo: a("The camps were good at the first two"),
  wentHome: a("once the prisoners went home"),
  method: a("The method was great"),
  bad: a("It was bad at changing"),
  longTime: endOf("for a very long time", P3),
  even: a("Even the twenty-one"),
  cameBack: a("most of them came back"),
  which: a("Which tells you"),
  strongest: a("strongest while you're inside"),
  stepOutside: a("Step outside"),
  fade: a("they start to fade"),
  end: a("But that wasn't the story"),
};
export const PART3_START = P3;
export const PART3_END = T.end;

// ---------- 1: the confession circle
const RING = [
  { x: 300, n: 0, face: 1 as const },
  { x: 610, n: 2, face: 1 as const },
  { x: 1310, n: 4, face: -1 as const },
  { x: 1620, n: 5, face: -1 as const },
];
const SHOUTS = [
  { t: "CONFESS!", x: 300, y: 250, at: () => T.confess + 0.6 },
  { t: "AGAIN!", x: 1620, y: 250, at: () => T.again },
  { t: "AGAIN!", x: 610, y: 180, at: () => T.again + 1.0 },
  { t: "MORE!", x: 1310, y: 180, at: () => T.hours },
];
const CellScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gaveIn = now >= T.moment + 0.6;
  const warm = ramp(now, T.stops, T.stops + 1);
  const shoutsOn = 1 - ramp(now, T.stops - 0.2, T.stops + 0.3);
  const spot = ramp(now, T.confess, T.confess + 0.8);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540], [T.pressure, 1, 960, 540], [T.pressure + 1.2, 1.12, 960, 560], [T.moment, 1.12, 960, 560], [T.welcome, 1, 960, 540]]}>
          <Cell warm={warm}>
            {/* the spotlight on Ethan: cold white, then warm gold once he gives in */}
            {spot > 0.01 && <path d="M 900 0 L 1020 0 L 1160 905 L 760 905 Z" fill={gaveIn ? GOLD : "#ffffff"} opacity={(gaveIn ? 0.3 : 0.38) * spot} stroke="none" />}
            {RING.map((r) => (
              <Person
                key={r.x}
                x={r.x}
                y={FEET}
                n={r.n}
                men
                uniform="#8fa3b8"
                facing={r.face}
                expression={now >= T.smile ? "happy" : now >= T.confess + 0.6 ? "angry" : "neutral"}
                leftArm={now >= T.smile ? 40 : r.x === 1310 && now >= T.confess + 0.6 && now < T.stops ? 80 : 12}
                rightArm={now >= T.smile ? 40 : r.x === 610 && now >= T.confess + 0.6 && now < T.stops ? 80 : 12}
              />
            ))}
            <Ethan x={960} y={FEET} era="civilian" expression={gaveIn ? (now >= T.smile ? "happy" : "sad") : now >= T.confess ? "worried" : "neutral"} sweat={!gaveIn && now >= T.hours ? 2 : 0} leftArm={14} rightArm={14} />
          </Cell>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1950s · THOUGHT-REFORM PRISON" />
        <HandCaption now={now} text="the confession" start={T.confession} end={T.confession + 0.9} hide={T.confess + 1.2} x={960} y={1010} size={60} light={false} />
        <g opacity={shoutsOn}>
          {SHOUTS.map((s, k) => {
            const p = popAt(now, s.at());
            return p > 0.01 ? (
              <g key={k} transform={`translate(${s.x} ${s.y}) scale(${p})`}>
                <path d="M -110 -44 L 110 -44 L 110 40 L 30 40 L 0 74 L -20 40 L -110 40 Z" fill={PAL.paper} stroke={PAL.orange} strokeWidth={5} strokeLinejoin="round" />
                <Txt x={0} y={12} t={s.t} size={40} color={PAL.orange} />
              </g>
            ) : null;
          })}
        </g>
        <Chip x={960} y={1000} t="THE GROUP IS JUDGED BY HIS PROGRESS" p={popAt(now, T.judged)} hide={ramp(now, T.pressure - 0.3, T.pressure + 0.1, 1, 0)} size={34} fill={GOLD} />
        <HandCaption now={now} text="the only people he has left" start={T.only} end={T.only + 1.4} hide={T.moment} x={960} y={1000} size={56} light={false} />
        <Chip x={960} y={150} t="WELCOME BACK" p={popAt(now, T.welcome)} size={48} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 2: inside the head — death and rebirth
const RebirthScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const needle = ramp(now, t0 + 0.4, t0 + 1.4, 0.95, 0.95) - ramp(now, T.relief - 0.3, T.relief + 1.2, 0, 0.8);
  const heart = popAt(now, T.relief + 0.6);
  return (
    <AbsoluteFill style={{ background: "#ffe1ef" }}>
      <Svg>
        <rect x={0} y={880} width={1920} height={200} fill="#f2b5d1" stroke="none" />
        <path d="M 0 880 L 1920 880" {...O} />
        <rect x={250} y={190} width={560} height={420} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
        <Gauge x={530} y={500} v={needle} label="PAIN" s={1.2} />
        <Brain x={1300} y={1000} scale={1.25} mood={now >= T.relief ? "happy" : "worried"} leftArm={now >= T.relief ? 120 : 30} rightArm={now >= T.relief ? 120 : 30} />
        {heart > 0.01 && (
          <g transform={`translate(1300 560) scale(${heart})`}>
            <path d="M 0 60 C -120 -20 -70 -110 0 -50 C 70 -110 120 -20 0 60 Z" fill={PAL.coral} {...O} strokeWidth={3} />
          </g>
        )}
        <HandCaption now={now} text="relief can feel like love" start={T.relief} end={T.reliefEnd} x={960} y={150} size={60} light={false} />
        <Chip x={530} y={720} t="DEATH AND REBIRTH" p={popAt(now, T.rebirth + 0.5)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: Schein's two piles
const Pile: React.FC<{ readonly x: number; readonly n: number; readonly label: string; readonly color: string; readonly p: number }> = ({ x, n, label, color, p }) => (
  <g>
    {Array.from({ length: Math.round(n * p) }, (_, k) => (
      <rect key={k} x={x - 130 + (k % 2) * 8} y={FEET - 32 - k * 32} width={260} height={30} rx={5} fill={k % 2 ? PAL.paper : "#f2e6c4"} {...O} />
    ))}
    {p > 0.95 && (
      <g>
        <rect x={x - 190} y={FEET + 16} width={380} height={66} rx={16} fill={color} {...O} strokeWidth={3} />
        <Txt x={x} y={FEET + 61} t={label} size={34} />
      </g>
    )}
  </g>
);
const PilesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sort = ramp(now, T.fewBelieved, T.collaborated + 1.5);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <ShipDeck>
            <DrMid x={420} y={FEET} expression={now >= T.fewBelieved ? "happy" : "neutral"} leftArm={20} rightArm={60} />
            <Pile x={1020} n={15} label="WENT ALONG" color={PAL.sky} p={sort} />
            <Pile x={1500} n={2} label="TRULY CONVERTED" color={PAL.orange} p={Math.min(1, sort * 1.4)} />
          </ShipDeck>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1953 · THE SHIP HOME" />
        <NameTag x={420} y={290} name="Edgar Schein" sub="psychologist" />
        <HandCaption now={now} text="the part that surprised everyone" start={T.surprised - 0.6} end={T.surprised + 0.8} hide={T.fewBelieved + 0.5} x={1180} y={200} size={56} light={false} />
        <HandCaption now={now} text="…dropped it the moment they were free" start={T.dropped} end={T.dropped + 1.6} x={1180} y={200} size={50} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4: unfreeze · change · refreeze
const IceBlock: React.FC<{ readonly x: number; readonly y: number; readonly melt: number; readonly label?: string; readonly shape?: "old" | "new"; readonly tint?: string }> = ({ x, y, melt, label, shape = "old", tint = "#cfe9f6" }) => {
  const h = 200 * (1 - melt * 0.85);
  const w = 200 + melt * 120;
  return (
    <g transform={`translate(${x} ${y}) scale(1.8)`}>
      {melt > 0.05 && <ellipse cx={0} cy={6} rx={w / 2 + 30 * melt} ry={18 + 10 * melt} fill="#9fd0ea" opacity={0.7} stroke="none" />}
      {shape === "old" ? (
        <rect x={-w / 2} y={-h} width={w} height={h} rx={18 + 40 * melt} fill={tint} {...O} strokeWidth={3} />
      ) : (
        <path d={`M ${-w / 2} 0 L ${-w / 2} ${-h * 0.6} L 0 ${-h} L ${w / 2} ${-h * 0.6} L ${w / 2} 0 Z`} fill={tint} {...O} strokeWidth={3} />
      )}
      <path d={`M ${-w / 2 + 24} ${-h + 24} L ${-w / 2 + 60} ${-h + 24}`} stroke={PAL.paper} strokeWidth={6} />
      {label && h > 60 && <Txt x={0} y={-h / 2 + 10} t={label} size={26} />}
    </g>
  );
};
const StagesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const melt1 = ramp(now, T.unfreeze + 0.8, T.change);
  const shape = ramp(now, T.change + 0.4, T.refreeze);
  const set3 = ramp(now, T.refreeze + 0.4, T.refreeze + 1.6);
  const sunMelt = ramp(now, T.wentHome, T.method);
  const labels = [
    { t: "UNFREEZE", at: T.unfreeze, x: 400 },
    { t: "CHANGE", at: T.change, x: 960 },
    { t: "REFREEZE", at: T.refreeze, x: 1520 },
  ];
  const marks = [
    { ok: true, at: T.firstTwo + 0.3 },
    { ok: true, at: T.firstTwo + 0.8 },
    { ok: false, at: T.wentHome },
  ];
  return (
    <AbsoluteFill style={{ background: "#e3f0f7" }}>
      <Svg>
        <rect x={0} y={760} width={1920} height={320} fill="#c9d6df" stroke="none" />
        <path d="M 0 760 L 1920 760" {...O} />
        <g transform={`translate(960 140) scale(${popAt(now, T.lewin)})`}>
          <rect x={-340} y={-52} width={680} height={104} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={-6} t="Kurt Lewin's three stages" size={42} />
          <Txt x={0} y={34} t="as used by Edgar Schein, 1961" size={26} color={PAL.blue} />
        </g>
        {/* 1 OLD ME melts */}
        <IceBlock x={400} y={720} melt={melt1} label="OLD ME" />
        {/* 2 reshaped by hands */}
        {now >= T.change && (
          <g opacity={ramp(now, T.change, T.change + 0.4)}>
            <IceBlock x={960} y={720} melt={0.85 - shape * 0.5} shape={shape > 0.5 ? "new" : "old"} tint="#d9cbe6" />
            {[-1, 1].map((sd) => (
              <g key={sd}>
                <path d={`M ${960 + sd * 420} ${470} L ${960 + sd * 300} ${600 - 20 * Math.sin(now * 4)}`} stroke={INK} strokeWidth={34} strokeLinecap="round" />
                <path d={`M ${960 + sd * 420} ${470} L ${960 + sd * 300} ${600 - 20 * Math.sin(now * 4)}`} stroke="#c9ccd3" strokeWidth={29} strokeLinecap="round" />
                <Hand x={960 + sd * 300} y={600 - 20 * Math.sin(now * 4)} dir={sd * -70} side={sd === 1 ? -1 : 1} k={2} sw={2.2} fill={PAL.paper} />
              </g>
            ))}
          </g>
        )}
        {/* 3 NEW ME, then melting in the sun once home */}
        {now >= T.refreeze && (
          <g opacity={set3}>
            <IceBlock x={1520} y={720} melt={sunMelt * 0.8} shape="new" label="NEW ME" tint="#d9cbe6" />
            {sunMelt > 0.01 && <circle cx={1780} cy={300} r={80} fill="#ffd34d" opacity={sunMelt} {...O} strokeWidth={3} />}
          </g>
        )}
        {labels.map((l) => (
          <Chip key={l.t} x={l.x} y={850} t={l.t} p={popAt(now, l.at)} size={42} />
        ))}
        {marks.map((m, k) => {
          const p = popAt(now, m.at);
          return p > 0.01 ? (
            <g key={k} transform={`translate(${[400, 960, 1520][k]} 975) scale(${p * 1.2})`}>
              <circle r={40} fill={PAL.paper} {...O} strokeWidth={3} />
              {m.ok ? <path d="M -18 2 L -4 16 L 20 -14" stroke={PAL.blue} strokeWidth={9} fill="none" strokeLinecap="round" /> : <path d="M -16 -16 L 16 16 M 16 -16 L -16 16" stroke={PAL.orange} strokeWidth={9} strokeLinecap="round" />}
            </g>
          ) : null;
        })}
        <HandCaption now={now} text="…once the prisoners went home" start={T.wentHome} end={T.wentHome + 1.4} x={960} y={300} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 5: off the ship — the card blows away
const DockScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, t0 + 0.3, T.bad + 0.5);
  const fly = ramp(now, T.bad + 0.3, T.longTime);
  const ex = 620 + 520 * walk;
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <ShipDeck>
            <Ethan x={ex} y={FEET} era="pow" expression={now >= T.bad ? "happy" : "neutral"} walkPhase={walk > 0 && walk < 1 ? now * 9 : undefined} leftArm={14} rightArm={14} />
          </ShipDeck>
        </Cam04>
      </Stage04>
      <Svg>
        <g transform={`translate(${ex + 280 + fly * 800} ${330 - fly * 220}) rotate(${fly * 220}) scale(${1 - fly * 0.4})`} opacity={1 - ramp(fly, 0.75, 1)}>
          <rect x={-150} y={-46} width={300} height={92} rx={12} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={12} t="MAYBE I MEANT IT" size={30} />
        </g>
        <HandCaption now={now} text="great at getting people to go along" start={T.method + 0.4} end={T.method + 2.2} hide={T.bad + 0.3} x={960} y={170} size={54} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: the 21 — most come home
const HomeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const home = ramp(now, T.cameBack - 0.4, T.which - 0.2);
  const years = ["1954", "1955", "1957", "1960", "1965"];
  const yi = Math.min(years.length - 1, Math.floor(ramp(now, t0 + 1, T.which - 0.3, 0, years.length - 0.01)));
  return (
    <AbsoluteFill style={{ background: "#dfe9f2" }}>
      <Svg>
        <rect x={0} y={760} width={1920} height={320} fill="#b8c4cf" stroke="none" />
        <path d="M 0 760 L 1920 760" {...O} />
        {/* a house on the right = home */}
        <g {...O}>
          <rect x={1560} y={540} width={260} height={220} fill={PAL.coral} />
          <path d="M 1530 550 L 1690 430 L 1850 550 Z" fill={PAL.navy} />
          <rect x={1660} y={640} width={60} height={120} fill={PAL.woodDark} />
          <rect x={1590} y={590} width={50} height={50} fill={PAL.skyLight} />
        </g>
        <Txt x={1690} y={810} t="HOME · USA" size={30} />
        <Calendar x={260} y={230} top="YEARS PASS" big={years[yi]} s={0.85} />
      </Svg>
      <Stage04>
        {Array.from({ length: 6 }, (_, k) => {
          // one row; five leave for home one after another, one stays
          const goes = k !== 0;
          const x0 = 260 + k * 200;
          // the man nearest the house leaves first, so nobody walks through anyone still standing
          const order = 5 - k;
          const leave = ramp(home, order * 0.19, order * 0.19 + 0.22);
          const x = goes ? x0 + leave * (1500 - x0) : x0;
          return <Person key={k} x={x} y={FEET - 100} scale={0.85} men n={k} uniform="#7d8a55" facing={1} walkPhase={goes && leave > 0 && leave < 1 ? now * 9 + k : undefined} opacity={goes ? 1 - ramp(leave, 0.8, 1) : 1} />;
        })}
      </Stage04>
      <Svg>
        <Chip x={960} y={170} t="MOST CAME BACK" p={popAt(now, T.cameBack)} size={44} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: the doors fade outside the group
const FadeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const out = ramp(now, T.stepOutside, T.fade + 0.6);
  const glow = 1 - out * 0.85;
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <DoorRoom lit={[0.15, 0.15, ramp(now, t0 + 0.2, t0 + 0.8) * glow, ramp(now, t0 + 0.2, t0 + 0.8) * glow]}>
            {/* a ring of the group in front of the doors; Ethan walks out of it */}
            {[640, 820, 1100, 1280].map((x, k) => (
              <Person key={x} x={x} y={1040} scale={0.85} men n={k + 1} uniform="#8fa3b8" expression="neutral" />
            ))}
            <Ethan x={960 + out * 760} y={1040} scale={0.85} era="today" expression={out > 0.5 ? "happy" : "neutral"} walkPhase={out > 0 && out < 1 ? now * 9 : undefined} />
          </DoorRoom>
        </Cam04>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="strongest inside the group" start={T.strongest} end={T.strongest + 1.5} hide={T.stepOutside} x={960} y={140} size={58} light={false} />
        <HandCaption now={now} text="step outside… and they fade" start={T.stepOutside} end={T.fade + 0.6} x={960} y={140} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

export const P3_SCENES = [
  { from: T.start, to: T.causing, C: CellScene },
  { from: T.causing, to: T.soDid, C: RebirthScene },
  { from: T.soDid, to: T.stages, C: PilesScene },
  { from: T.stages, to: T.method, C: StagesScene },
  { from: T.method, to: T.even, C: DockScene },
  { from: T.even, to: T.which, C: HomeScene },
  { from: T.which, to: T.end, C: FadeScene },
];

export const P3_SFX: readonly SfxCue[] = [
  { at: T.start, name: "whoosh-soft" },
  { at: T.confession, name: "marker" },
  { at: T.confess, name: "click" },
  ...SHOUTS.map((s) => ({ at: s.at(), name: "pop" as const })),
  { at: T.judged, name: "pop-small" },
  { at: T.pressure + 0.2, name: "whoosh-soft" },
  { at: T.only, name: "marker" },
  { at: T.stops, name: "heavenly-shimmer", len: 2 },
  { at: T.welcome, name: "ding" },
  { at: T.causing, name: "whoosh-soft" },
  { at: T.relief - 0.2, name: "power-down", len: 1.2 },
  { at: T.relief + 0.6, name: "pop" },
  { at: T.rebirth + 0.5, name: "ding" },
  { at: T.soDid, name: "whoosh" },
  { at: T.surprised - 0.6, name: "marker" },
  ...[0, 1, 2, 3, 4, 5].map((k) => ({ at: T.fewBelieved + 0.3 + k * 0.45, name: "swipe" as const })),
  { at: T.dropped, name: "marker" },
  { at: T.stages, name: "whoosh-soft" },
  { at: T.lewin, name: "pop" },
  { at: T.unfreeze, name: "pop-small" },
  { at: T.unfreeze + 0.8, name: "drip", len: 1.2 },
  { at: T.change, name: "pop-small" },
  { at: T.change + 0.5, name: "squeak" },
  { at: T.refreeze, name: "pop-small" },
  { at: T.refreeze + 0.5, name: "sparkle-twinkle" },
  { at: T.firstTwo + 0.3, name: "ding" },
  { at: T.firstTwo + 0.8, name: "ding" },
  { at: T.wentHome, name: "click" },
  { at: T.wentHome + 0.5, name: "drip", len: 1.2 },
  { at: T.method, name: "whoosh-soft" },
  { at: T.method + 0.5, name: "footsteps", len: 1.6 },
  { at: T.bad + 0.3, name: "whoosh" },
  { at: T.even, name: "swipe" },
  { at: T.even + 1, name: "click" },
  { at: T.cameBack - 0.3, name: "footsteps", len: 2 },
  { at: T.cameBack, name: "pop" },
  { at: T.which, name: "whoosh-soft" },
  { at: T.stepOutside, name: "footsteps", len: 1.6 },
  { at: T.fade, name: "power-down", len: 1.2 },
];
