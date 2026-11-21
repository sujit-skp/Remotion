// Story 08 · Part 6: "The researchers pointed out that earlier studies" → "…A gate that closes on repeats."
// (PART5_END 886.57 → PART6_END 1055.11). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 327–390).
//  A  McCRORY CARD: angry faces → AMYGDALA ↑ + ANTERIOR INSULA ↑; a soldier silhouette with the same two spots
//     ("same pattern as soldiers"); stamp ADAPTATION, NOT DAMAGE.
//  B  OLD SETTINGS (office): adult Ethan at his desk, a little radar still turning on his head in a calm office; dial
//     FACTORY SETTINGS: CHILDHOOD vs NOW: SAFE OFFICE ✓; battery drains; the boss's chat "Thanks." with a big period.
//  C  SKIT 3 (bubbles): the Brain as a TV weather presenter, hurricane spiral over a tiny office on the map.
//  D  BINGHAMTON 2016: "Okay" vs "Okay." sincerity bars (no numbers); tiny SIGNAL dot vs huge OLD ALARM storm; the boss
//     typing with one hand, coffee in the other.
//  E  TWO PATHS: GENES + EARLY LIFE join into one road; ONE PATH, NOT THE ONLY ONE; "it listens" → an ear.
//  F  RESTAURANT (wide 3200): Ethan + Lena; CRUNCH · SCRAPE · HISS · TV rings; a TUNE OUT button that does nothing.
//  G  P50 TEST (Lab eeg): a volunteer in an EEG cap, click … click, two peaks, the second much smaller → SENSORY GATING.
// Facts (review.md): McCrory 2011 (earlier studies: combat-exposed soldiers; "adaptation"); Gunraj et al. 2016 (Binghamton,
// 126 students; author list to verify → only "Binghamton University · 2016" on screen); P50: pairs ~0.5 s apart, wave ~50 ms
// after each click, most brains respond much less to the second. Bazi in every scene (user, 2026-10-24).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART5_END, Part5End } from "../part5/ch5";
import { BrainSide } from "../part3/ch3";
import { Chip, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, Guest, Lena, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { EegCap, FEET, LAB, Lab, OFFICE, OFFICE_W, Office, REST, REST_W, Restaurant, SkitSet } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const seatHead = (s: number) => FEET - 248 * s;
const headY = (s: number) => FEET - 318 * s;

export const PART6_START = PART5_END;
const A0 = PART6_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 3)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  soldiers: at("the same pattern in soldiers", A0),
  damage: at("didn't call it damage", A0),
  adaptation: at("They called it an adaptation", A0),
  tuning: at("A brain tuning itself", A0),
  problem: at("Here's the problem", A0),
  movedOut: at("when you've moved out", A0),
  survival: at("A child's survival tool", A0),
  office: at("a calm office", A0),
  friendship: at("a safe friendship", A0),
  relationship: at("a loving relationship", A0),
  calibrating: at("calibrating to its early environment", A0),
  then: at("It made sense then", A0),
  oldSettings: at("Now it's running on old settings", A0),
  expensive: at("old settings are expensive", A0),
  safe: at("completely safe", A0),
  boss: at("Take a message from your boss", A0),
  thanks: at("It just says", A0),
  period: at("With a period", A0),
  fair: at("To be fair to the Brain", A0),
  binghamton: at("Binghamton University", A0),
  sincere: at("less sincere", A0),
  notMaking: at("the radar isn't making the signal up", A0),
  tiny: at("It's just tiny", A0),
  hurricane: at("turns it into a hurricane", A0),
  busy: at("the boss was just busy", A0),
  oneMore: at("One more thing before we move on", A0),
  notEveryone: at("Not everyone with a sensitive radar", A0),
  genesBig: at("Genes play a big part", A0),
  doom: at("doesn't doom anyone", A0),
  onePath: at("It's one path, not the only one", A0),
  onePathEnd: endOf("It's one path, not the only one", A0),
  whichever: at("But whichever way the radar got built", A0),
  listens: at("It listens", A0),
  restaurant: at("Ethan is at a restaurant", A0),
  story: at("She's telling him a story", A0),
  crouton: at("chewing a crouton", A0),
  fork: at("A fork scrapes a plate", A0),
  coffee: at("A coffee machine hisses", A0),
  tv: at("a TV is on", A0),
  tuneOut: at("just tune it out", A0),
  button: at("doesn't seem to have that button", A0),
  test: at("Scientists have a test", A0),
  cap: at("a cap of electrodes", A0),
  click1: at("Click, then half a second later", A0),
  click2: at("click again", A0),
  fifty: at("About fifty milliseconds", A0),
  p50: at("It's called the P50", A0),
  most: at("In most people, the wave", A0),
  smaller: at("much smaller", A0),
  turnsDown: at("so it turns it down", A0),
  gating: at("That's called sensory gating", A0),
  repeats: at("A gate that closes on repeats", A0),
  repeatsEnd: endOf("A gate that closes on repeats", A0),
  next: at("Robert Freedman", A0),
};
export const PART6_END = (T.repeatsEnd + T.next) / 2;

const B1 = T.problem - 0.3; // office
const B2 = SKIT.start - 0.3; // skit 3
const B3 = SKIT.end + 0.25; // Binghamton
const B4 = T.oneMore - 0.3; // two paths
const B5 = T.restaurant - 0.3; // restaurant
const B6 = T.test - 0.3; // P50

const Wipe: React.FC<{ readonly now: number; readonly at: number; readonly x: number; readonly y: number; readonly color: string; readonly from: React.ReactNode; readonly to: React.ReactNode }> = ({
  now,
  at: t,
  x,
  y,
  color,
  from,
  to,
}) =>
  now < t + 0.4 ? (
    <MatchFill now={now} start={t} dur={0.4} x={x} y={y} r0={60} color={color} from={from} />
  ) : (
    <MatchFill now={now} start={t + 0.4} dur={0.5} x={960} y={60} r0={40} color={color} mode="reveal" to={to} />
  );
const wrap = (text: string) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= 24) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
/** A small radar dish (turning) — on young Ethan's head in Part 5, still on adult Ethan's head here. */
const Dish: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly s?: number }> = ({ x, y, now, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M 0 0 L 0 -40" strokeWidth={4} />
    <g transform={`rotate(${Math.sin(now * 2) * 40} 0 -40)`}>
      <path d="M -40 -60 Q 0 -10 40 -60 Z" fill="#c0c6cf" />
      <circle cx={0} cy={-46} r={6} fill={PAL.bad} />
    </g>
  </g>
);

// ================================================================ A · McCrory: adaptation, not damage
const CARD_BG = "#e4f1f4";
const Soldier: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle cx={0} cy={-150} r={44} fill="#5c6672" stroke={INK} strokeWidth={2.4} />
    <path d="M -50 -170 Q 0 -230 50 -170 L 56 -160 L -56 -160 Z" fill="#6b7a4a" stroke={INK} strokeWidth={2.4} />
    <path d="M -60 -100 L 60 -100 L 50 60 L -50 60 Z" fill="#5c6672" stroke={INK} strokeWidth={2.4} />
    <circle cx={-6} cy={-148} r={9} fill={PAL.bad} stroke={INK} strokeWidth={1.6} />
    <circle cx={14} cy={-138} r={9} fill={PAL.orange} stroke={INK} strokeWidth={1.6} />
  </g>
);
const CardView: React.FC<{ readonly now: number }> = ({ now }) => {
  const sold = popAt(now, T.soldiers);
  const stamp = popAt(now, T.adaptation + 0.2);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={CARD_BG} stroke="none" />
      <LabCard x={760} y={90} w={1120} badge="McCRORY ET AL. · 2011 · CURRENT BIOLOGY" title="Angry faces → amygdala ↑ + insula ↑" line="(not sad faces)" accent={PAL.orange} />
      <g transform="translate(560 640) scale(0.85)">
        <BrainSide x={0} y={0} s={1} insula={1} now={now} />
        <circle cx={-20} cy={80} r={15} fill={PAL.bad} stroke={INK} strokeWidth={2} />
      </g>
      {sold > 0.01 && (
        <g opacity={Math.min(1, sold * 1.5)}>
          <rect x={1060} y={440} width={420} height={420} rx={24} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <Soldier x={1270} y={720} />
          <Txt x={1270} y={830} t="COMBAT SOLDIERS" size={24} color={PAL.navy} />
        </g>
      )}
      {stamp > 0.01 && (
        <g transform={`translate(1270 960) rotate(-6) scale(${Math.min(1.15, stamp)})`} opacity={Math.min(1, stamp * 1.5)}>
          <rect x={-290} y={-46} width={580} height={92} rx={12} fill={PAL.paper} stroke={PAL.teal} strokeWidth={7} />
          <Txt x={0} y={16} t="ADAPTATION, NOT DAMAGE" size={40} color={PAL.teal} />
        </g>
      )}
      <HostLive now={now} x={1740} y={FEET + 60} scale={0.62} facing={-1} pose={now >= T.adaptation ? "free" : "hips"} rightArm={now >= T.adaptation ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.adaptation ? "happy" : "thinking"} />
    </g>
  );
};
const CardScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={800} y={440} color={CARD_BG} from={<Part5End now={A0} />} to={<CardView now={now} />} />
        <HandCaption now={now} text="same pattern as soldiers" start={T.soldiers + 0.4} end={T.damage - 0.2} hide={T.problem} x={560} y={950} size={50} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · old settings in a safe office
const E_X = OFFICE.ethan;
const O_KEYS: CamKey[] = [
  [B1, 1.0, 1250, 540],
  [T.boss - 0.3, 1.0, 1250, 540],
  [T.thanks, 1.35, 760, 480],
  [B2 + 2, 1.35, 760, 480],
];
const Stool: React.FC<{ readonly x: number }> = ({ x }) => (
  <g {...O}>
    <rect x={x - 22} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x + 8} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x - 70} y={FEET - 196} width={140} height={20} rx={8} fill="#5c6672" />
  </g>
);
const Battery: React.FC<{ readonly x: number; readonly y: number; readonly cells: number }> = ({ x, y, cells }) => (
  <g transform={`translate(${x} ${y})`} {...O}>
    <rect x={-70} y={-26} width={140} height={52} rx={10} fill={PAL.paper} strokeWidth={3} />
    <rect x={70} y={-10} width={10} height={20} rx={3} fill={INK} />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-62 + i * 32} y={-18} width={26} height={36} rx={4} fill={i < cells ? (cells <= 1 ? PAL.bad : PAL.teal) : "#e3e8ef"} strokeWidth={1.6} />
    ))}
  </g>
);
const OfficeView: React.FC<{ readonly now: number }> = ({ now }) => {
  const eh = seatHead(1.3);
  const cells = Math.max(1, 4 - Math.floor(Math.max(0, now - T.expensive) / 1.6));
  const chat = popAt(now, T.thanks);
  const dot = popAt(now, T.period);
  return (
    <Office>
      <Stool x={E_X} />
      <Ethan x={E_X} y={FEET} scale={1.3} sitting facing={1} expression={now >= T.period ? "worried" : "neutral"} leftArm={14} rightArm={60} />
      <Dish x={E_X} y={eh - 58} now={now} s={0.9} />
      {/* factory settings dial */}
      <g opacity={win(now, T.calibrating - 0.2, T.boss - 0.3, 0.4, 0.3)}>
        <rect x={980} y={140} width={560} height={210} rx={20} fill={PAL.paper} {...O} strokeWidth={2.6} />
        <Txt x={1260} y={190} t="FACTORY SETTINGS: CHILDHOOD" size={26} color={PAL.bad} />
        <Txt x={1260} y={300} t="NOW: SAFE OFFICE ✓" size={30} color={PAL.blue} />
        <path d="M 1260 210 L 1260 262" stroke={INK} strokeWidth={4} />
        {now >= T.oldSettings && <path transform="translate(1440 238)" d="M 0 -24 L 7 -7 L 24 -8 L 10 4 L 16 22 L 0 11 L -16 22 L -10 4 L -24 -8 L -7 -7 Z" fill={PAL.mustard} {...O} />}
      </g>
      {now >= T.expensive && now < B2 && <Battery x={E_X + 210} y={eh - 120} cells={cells} />}
      {/* the boss's chat on the laptop */}
      {chat > 0.01 && (
        <g transform={`translate(${E_X + 40} ${OFFICE.deskTop - 330}) scale(${Math.min(1.06, chat)})`} opacity={Math.min(1, chat * 1.5)}>
          <rect x={-150} y={-70} width={300} height={140} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
          <Txt x={-120} y={-34} t="BOSS" size={20} color="#7d8796" anchor="start" />
          <Txt x={-10} y={30} t="Thanks" size={48} color={INK} />
          {dot > 0.01 && <circle cx={88} cy={22} r={13 * Math.min(1.2, dot)} fill={PAL.bad} stroke="none" />}
        </g>
      )}
      <HostLive now={now} x={1900} y={FEET} scale={0.6} facing={-1} pose={now >= T.survival && now < T.boss ? "free" : "hips"} rightArm={now >= T.survival && now < T.boss ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.period ? "worried" : "thinking"} />
    </Office>
  );
};
const OfficeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={1270} y={960} color="#dcebf5" from={<CardView now={B1} />} to={
          <SafeShot now={now} keys={O_KEYS} worldW={OFFICE_W}>
            <OfficeView now={now} />
          </SafeShot>
        } />
        <HandCaption now={now} text="running on old settings" start={T.oldSettings} end={T.oldSettings + 1.8} hide={T.boss - 0.3} x={960} y={1010} size={52} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · Skit 3: Hurricane Thanks
const SK = { ethan: 520, brain: 1080 };
const MAP = { x: 1380, y: 170, w: 460, h: 330 };
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const spin = now * 120;
  return (
    <SkitSet>
      <g {...O}>
        <rect x={MAP.x - 12} y={MAP.y - 12} width={MAP.w + 24} height={MAP.h + 24} rx={14} fill="#2d2f45" />
        <rect x={MAP.x} y={MAP.y} width={MAP.w} height={MAP.h} fill="#a8d5a0" />
        <path d={`M ${MAP.x} ${MAP.y + 220} Q ${MAP.x + 200} ${MAP.y + 160} ${MAP.x + MAP.w} ${MAP.y + 240} L ${MAP.x + MAP.w} ${MAP.y + MAP.h} L ${MAP.x} ${MAP.y + MAP.h} Z`} fill="#4f8fbf" />
        <rect x={MAP.x + 300} y={MAP.y + 110} width={40} height={30} fill={PAL.paper} />
      </g>
      <g transform={`translate(${MAP.x + 220} ${MAP.y + 150}) rotate(${spin})`}>
        {[0, 120, 240].map((a) => (
          <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 60 -10 80 40" fill="none" stroke={PAL.paper} strokeWidth={10} strokeLinecap="round" />
        ))}
        <circle cx={0} cy={0} r={12} fill={PAL.paper} />
      </g>
      <Txt x={MAP.x + MAP.w / 2} y={MAP.y + MAP.h + 50} t="HURRICANE THANKS" size={30} color={PAL.bad} />
      {/* weather desk */}
      <g {...O}>
        <rect x={SK.brain - 170} y={FEET - 170} width={340} height={170} rx={10} fill={PAL.navy} />
      </g>
      <Brain x={SK.brain} y={FEET - 60} scale={0.9} mood="shock" leftArm={30} rightArm={140} />
      <BrainGear x={SK.brain} y={FEET - 60} scale={0.9} kit="anchor" />
      <Ethan x={SK.ethan} y={FEET} scale={1.5} facing={1} expression={now >= SKIT_LINES[1]?.start ? "smug" : "neutral"} leftArm={14} rightArm={14} />
      <HostLive now={now} x={200} y={FEET} scale={0.6} facing={1} pose="hips" mood={now >= SKIT_LINES[4]?.start ? "wink" : "surprised"} mute />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={E_X + 40} y={300} color="#c9ccd3" from={
          <SafeShot now={B2} keys={O_KEYS} worldW={OFFICE_W}>
            <OfficeView now={B2} />
          </SafeShot>
        } to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B2 + 0.9)
          const p = popAt(now, Math.max(l.start, B2 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 560 : 960} y={isE ? 200 : 260} lines={wrap(l.text)} tx={isE ? SK.ethan + 30 : SK.brain - 20} ty={isE ? headY(1.5) - 70 : FEET - 330} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Binghamton: the signal is real, just tiny
const BING_BG = "#f3eee4";
const BingView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bars = smooth(ramp(now, T.sincere - 0.2, T.sincere + 0.8));
  const sig = popAt(now, T.tiny);
  const storm = popAt(now, T.hurricane);
  const boss = smooth(ramp(now, T.busy - 0.2, T.busy + 0.5));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={BING_BG} stroke="none" />
      <LabCard x={700} y={80} w={900} badge="BINGHAMTON UNIVERSITY · 2016" title="Texts ending in a period" line="read as less sincere" accent={PAL.blue} />
      {/* sincerity bars, no numbers */}
      <g opacity={bars}>
        <Txt x={700} y={420} t="HOW SINCERE IT FEELS" size={26} color="#5c6672" />
        {[
          { t: "Okay", w: 520, c: PAL.teal, y: 470 },
          { t: "Okay.", w: 360, c: PAL.orange, y: 560 },
        ].map((b) => (
          <g key={b.t}>
            <Txt x={360} y={b.y + 40} t={b.t} size={40} color={INK} anchor="end" />
            <rect x={400} y={b.y} width={b.w * bars} height={60} rx={10} fill={b.c} {...O} />
          </g>
        ))}
      </g>
      {/* tiny signal vs huge storm */}
      {sig > 0.01 && (
        <g opacity={Math.min(1, sig * 1.5)}>
          <circle cx={400} cy={820} r={10} fill={PAL.bad} stroke={INK} strokeWidth={2} />
          <Chip x={400} y={890} t="SIGNAL" p={sig} size={24} />
        </g>
      )}
      {storm > 0.01 && (
        <g opacity={Math.min(1, storm * 1.5)} transform={`translate(860 800) rotate(${now * 40}) scale(${Math.min(1.1, storm)})`}>
          {[0, 120, 240].map((a) => (
            <path key={a} transform={`rotate(${a})`} d="M 0 0 Q 120 -20 160 80" fill="none" stroke="#7d8796" strokeWidth={22} strokeLinecap="round" />
          ))}
          <circle cx={0} cy={0} r={26} fill="#7d8796" />
        </g>
      )}
      <Chip x={860} y={1010} t="OLD ALARM" p={storm} size={28} fill="#d9dde3" color={PAL.bad} />
      {/* the boss: one hand typing, coffee in the other */}
      {boss > 0.01 && (
        <g opacity={boss}>
          <rect x={1220} y={500} width={560} height={420} rx={24} fill="#e9f3fa" {...O} />
          <Guest n={5} x={1500} y={900} scale={1.1} facing={-1} expression="happy" leftArm={14} rightArm={100} hold={<g {...O}><rect x={-14} y={-26} width={28} height={36} rx={4} fill={PAL.paper} /><path d="M 14 -18 q 12 0 12 10 q 0 10 -12 10" fill="none" /></g>} />
          <Txt x={1500} y={560} t="just busy" size={36} color={PAL.navy} font={HAND_FONT} />
        </g>
      )}
      <HostLive now={now} x={1760} y={FEET + 70} scale={0.5} facing={-1} pose={now >= T.notMaking && now < T.busy ? "free" : "hips"} rightArm={now >= T.notMaking && now < T.busy ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.busy ? "wink" : "happy"} />
    </g>
  );
};
const BingScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={SK.brain} y={FEET - 200} color={BING_BG} from={<SkitView now={B3} />} to={<BingView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · two paths, one road; the radar listens
const PATH_BG = "#dff1fb";
const PathView: React.FC<{ readonly now: number }> = ({ now }) => {
  const ear = popAt(now, T.listens);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={PATH_BG} stroke="none" />
      <rect x={-20} y={560} width={1960} height={540} fill="#a8d5a0" stroke="none" />
      <path d="M -20 560 L 1940 560" {...O} />
      <path d="M -20 700 L 700 760 Q 900 780 1000 820 L 1940 820 L 1940 900 L 1000 900 Q 860 900 700 980 L -20 1060 L -20 960 L 640 900 Q 760 860 760 840 Q 700 830 600 830 L -20 790 Z" fill="#efe2c4" {...O} />
      <Chip x={300} y={690} t="GENES" p={popAt(now, T.genesBig)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={300} y={1000} t="EARLY LIFE" p={popAt(now, T.notEveryone)} size={30} fill="#fde3c8" color={PAL.navy} />
      <g transform="translate(1420 640)">
        <rect x={-8} y={0} width={16} height={150} fill={PAL.woodDark} {...O} />
        <rect x={-260} y={-70} width={520} height={84} rx={12} fill="#fde68a" {...O} strokeWidth={2.6} />
        <Txt x={0} y={-34} t="ONE PATH," size={28} color={PAL.navy} />
        <Txt x={0} y={2} t="NOT THE ONLY ONE" size={28} color={PAL.navy} />
      </g>
      <Ethan x={960} y={880} scale={1.1} facing={1} expression="happy" leftArm={14} rightArm={14} />
      <Dish x={960} y={headY(1.1) - 25} now={now} s={0.7} />
      {ear > 0.01 && (
        <g transform={`translate(1500 300) scale(${Math.min(1.1, ear)})`} opacity={Math.min(1, ear * 1.5)} {...O}>
          <path d="M -30 60 Q -70 -10 -20 -70 Q 40 -110 70 -40 Q 90 20 30 50 Q 10 60 10 90 Q 0 110 -30 90" fill="#f2d6bd" strokeWidth={3} />
          <path d="M -10 -30 Q 20 -50 40 -20 Q 40 10 10 20" fill="none" strokeWidth={3} />
          {[0, 1].map((k) => (
            <path key={k} d={`M ${100 + k * 30} -60 Q ${130 + k * 30} -10 ${100 + k * 30} 40`} fill="none" stroke={PAL.teal} strokeWidth={6} />
          ))}
          <Txt x={0} y={150} t="IT LISTENS" size={30} color={PAL.navy} />
        </g>
      )}
      <HostLive now={now} x={1780} y={880} scale={0.6} facing={-1} pose={now >= T.notEveryone ? "free" : "hips"} rightArm={now >= T.notEveryone ? 100 : 30} leftArm={28} pointer="up" mood="happy" />
    </g>
  );
};
const PathScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={860} y={800} color={PATH_BG} from={<BingView now={B4} />} to={<PathView now={now} />} />
        <HandCaption now={now} text="one path, not the only one" start={T.onePath} end={T.onePathEnd} hide={T.whichever + 0.6} x={960} y={160} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · the restaurant
const R_KEYS: CamKey[] = [
  [B5, 1.15, 760, 520],
  [T.crouton - 0.3, 1.15, 760, 520],
  [T.crouton + 1.2, 1.0, 1800, 540],
  [T.tuneOut - 0.3, 1.0, 1800, 540],
  [T.tuneOut + 1.0, 1.15, 760, 520],
  [B6 + 2, 1.15, 760, 520],
];
const Ring: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly p: number }> = ({ x, y, now, p }) =>
  p > 0.01 ? (
    <g opacity={p}>
      {[0, 1].map((k) => {
        const r = 30 + ((now * 60 + k * 35) % 70);
        return <circle key={k} cx={x} cy={y} r={r} fill="none" stroke={PAL.orange} strokeWidth={5} opacity={1 - (r - 30) / 75} />;
      })}
    </g>
  ) : null;
const RestView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const tags = [
    { t: "CRUNCH", at: T.crouton, x: REST.crouton, y: REST.tableTop - 120 },
    { t: "SCRAPE", at: T.fork, x: 1220, y: REST.tableTop - 60 },
    { t: "HISS", at: T.coffee, x: REST.coffee, y: FEET - 520 },
    { t: "TV", at: T.tv, x: REST.tv, y: 360 },
  ];
  return (
    <Restaurant steam={now >= T.coffee ? 0.8 + 0.2 * Math.sin(f / 5) : 0.2}>
      <Ethan x={REST.date - 200} y={FEET} scale={1.3} sitting facing={1} expression={now >= T.crouton ? "worried" : "happy"} leftArm={14} rightArm={40} />
      <Lena x={REST.date + 200} y={FEET} scale={1.3} sitting facing={-1} expression="happy" leftArm={14} rightArm={14} />
      <Guest n={3} x={REST.crouton + 150} y={FEET} scale={1.3} sitting facing={-1} expression="happy" leftArm={14} rightArm={50} />
      <Guest n={6} x={1220 - 170} y={FEET} scale={1.3} sitting facing={1} expression="neutral" leftArm={14} rightArm={50} />
      {tags.map((g) => (
        <g key={g.t}>
          <Ring x={g.x} y={g.y + 60} now={now} p={smooth(ramp(now, g.at, g.at + 0.3))} />
          <Chip x={g.x} y={g.y} t={g.t} p={popAt(now, g.at + 0.1)} size={28} color={PAL.orange} />
        </g>
      ))}
      <HostLive now={now} x={1460} y={FEET} scale={0.55} facing={-1} pose={now >= T.crouton && now < T.tuneOut ? "free" : "hips"} rightArm={now >= T.crouton && now < T.tuneOut ? 100 : 30} leftArm={28} pointer="up" mood={now >= T.button ? "surprised" : "happy"} />
    </Restaurant>
  );
};
const RestScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const btn = win(now, T.tuneOut, B6 - 0.3, 0.3, 0.3);
  const press = now >= T.button - 0.3 && Math.floor((now - T.button) * 3) % 2 === 0;
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={1500} y={300} color="#f3c9a8" from={<PathView now={B5} />} to={
          <SafeShot now={now} keys={R_KEYS} worldW={REST_W}>
            <RestView now={now} />
          </SafeShot>
        } />
        {btn > 0.01 && (
          <g opacity={btn} transform="translate(1500 300)">
            <rect x={-200} y={-140} width={400} height={280} rx={24} fill="#ffe1ef" {...O} strokeWidth={2.6} />
            <circle cx={0} cy={-10} r={70} fill={PAL.bad} {...O} transform={press ? "translate(0 6)" : undefined} />
            <Txt x={0} y={0} t="TUNE" size={26} color={PAL.paper} />
            <Txt x={0} y={28} t="OUT" size={26} color={PAL.paper} />
            <Txt x={0} y={110} t={now >= T.button ? "(nothing happens)" : ""} size={24} color={PAL.navy} font={HAND_FONT} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the P50 test
const VOL = LAB.chair;
const P50View: React.FC<{ readonly now: number }> = ({ now }) => {
  const second = now < T.smaller ? 0.95 : lerp(0.95, 0.3, smooth(ramp(now, T.smaller, T.smaller + 0.8)));
  const c1 = win(now, T.click1, T.click1 + 0.6, 0.05, 0.3) + win(now, T.click1 + 1.2, T.click1 + 1.8, 0.05, 0.3);
  const c2 = win(now, T.click2, T.click2 + 0.6, 0.05, 0.3);
  const hy = seatHead(1.35);
  return (
    <g>
      <Lab mode="eeg" second={second} />
      <Guest n={2} x={VOL} y={FEET} scale={1.35} sitting facing={1} expression="neutral" leftArm={14} rightArm={14} />
      <EegCap hx={VOL} hy={hy} r={44 * 1.35} />
      {(c1 > 0.01 || c2 > 0.01) && (
        <g>
          <Chip x={VOL - 30} y={hy - 170} t="click" p={Math.max(c1, 0)} size={30} color={PAL.navy} />
          <Chip x={VOL + 150} y={hy - 170} t="click" p={Math.max(c2, 0)} size={30} color={PAL.navy} />
        </g>
      )}
      <Chip x={LAB.monitor} y={420} t="P50 · ~50 ms after each click" p={popAt(now, T.p50)} size={24} fill={PAL.mustard} />
      <Chip x={LAB.monitor} y={FEET + 70} t="2nd wave: much smaller" p={popAt(now, T.smaller)} size={24} color={PAL.blue} />
      <HostLive now={now} x={300} y={FEET} scale={0.6} facing={1} pose={now >= T.cap ? "free" : "hips"} rightArm={28} leftArm={now >= T.cap ? 100 : 30} pointer="up" mood={now >= T.gating ? "happy" : "thinking"} />
    </g>
  );
};
const P50Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={1500} y={300} color="#e6eefb" from={
          <SafeShot now={B6} keys={R_KEYS} worldW={REST_W}>
            <RestView now={B6} />
          </SafeShot>
        } to={<P50View now={now} />} />
        <HandCaption now={now} text="sensory gating" start={T.gating} end={T.gating + 1.2} x={960} y={140} size={64} light={false} />
        <Chip x={960} y={220} t="A GATE THAT CLOSES ON REPEATS" p={popAt(now, T.repeats)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 6's last frame (the P50 lab): Part 7 opens on it. */
export const Part6End: React.FC<{ readonly now: number }> = ({ now }) => <P50View now={now} />;

export const CH6_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: CardScene },
  { from: B1, to: B2, C: OfficeScene },
  { from: B2, to: B3, C: SkitScene },
  { from: B3, to: B4, C: BingScene },
  { from: B4, to: B5, C: PathScene },
  { from: B5, to: B6, C: RestScene },
  { from: B6, to: PART6_END + 1.5, C: P50Scene },
];

export const CH6_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh-soft" },
  { at: T.soldiers, name: "pop" },
  { at: T.adaptation + 0.2, name: "click" },
  { at: B1 + 0.02, name: "whoosh" },
  { at: T.movedOut, name: "pop-small" },
  { at: T.calibrating, name: "swipe" },
  { at: T.oldSettings, name: "marker" },
  { at: T.expensive, name: "pop" },
  { at: T.thanks, name: "ding" },
  { at: T.period, name: "pop-small" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.sincere, name: "swipe" },
  { at: T.tiny, name: "pop-small" },
  { at: T.hurricane, name: "whoosh-soft" },
  { at: T.busy, name: "ding" },
  { at: B4 + 0.02, name: "whoosh-soft" },
  { at: T.genesBig, name: "pop" },
  { at: T.onePath, name: "marker" },
  { at: T.listens, name: "sparkle-twinkle" },
  { at: B5 + 0.02, name: "whoosh" },
  { at: T.crouton + 0.1, name: "pop" },
  { at: T.fork + 0.1, name: "pop" },
  { at: T.coffee + 0.1, name: "pop" },
  { at: T.tv + 0.1, name: "pop" },
  { at: T.button, name: "click" },
  { at: T.button + 0.35, name: "click" },
  { at: B6 + 0.02, name: "whoosh-soft" },
  { at: T.click1, name: "click" },
  { at: T.click1 + 1.2, name: "click" },
  { at: T.click2, name: "click" },
  { at: T.p50, name: "pop-small" },
  { at: T.smaller, name: "swipe" },
  { at: T.gating, name: "ding" },
  { at: T.repeats, name: "pop" },
];
