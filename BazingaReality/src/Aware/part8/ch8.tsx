// Story 08 · Part 8: "In 2004, Hugo Critchley" → "…but it gives a real clue." (PART7_END 1239.18 → PART8_END 1414.04).
// Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 452–510). Ch 5 (end) → Ch 6 (start).
//  A  CRITCHLEY 2004 (scanner room): name card (no free photo on Commons/Wikipedia, searched 2026-10-25), a volunteer in the
//     scanner, the screen matches tones (♪) to heartbeats (♥) in / out of time; the card; the screen turns to a brain seen
//     from the RIGHT side (front to the right) with the right anterior insula glowing, then thicker (grey matter); the
//     "more negative feelings" note.
//  B  THE INSULA, THIRD CHAPTER IN A ROW: big brain, the insula glows; COUCH · CHEWING · HEARTBEAT icons around it.
//  C  BEDROOM: noticing is fine ✓; a "thump" note floats from Ethan's chest up to the Brain's desk; the OLD ALARM says DANGER?
//  D  CLARK 1986 (name card: no free photo; Commons' "David M. Clark.jpg" is an 1880s Iowa senator): the panic circle builds
//     FEEL IT → DANGER? → FEAR → HEART SPEEDS UP → FEEL MORE → round; a dot runs round faster; the INSIDE needle climbs.
//  E  SKIT 5 (bubbles): Ethan with an iced coffee vs the Brain in a surgical cap + mask pulling a fire alarm.
//  F  HARMLESS SIGNALS: Ethan with his little radar dish turned down at himself; grey signal icons (a gurgle, a skipped
//     beat, a warm face…); GATE: OPEN · ALARM: OLD SETTINGS; red URGENT stamps one by one.
//  G  BEDROOM, late: "after a long, crowded day"; a receipt slides under the door; THE BILL door card.
//  H  PARTY, daytime (Ch 6): Ethan on the couch, Mark's quoted line in a bubble, shrugging; a long receipt unrolls from the top.
//  I  ENERGY BUDGET: body silhouette, BODY WEIGHT ≈ 2% vs ENERGY ≈ 20% bars; the Brain at a power meter that barely moves;
//     Marcus Raichle REAL PHOTO (Commons CC BY 2.0) then the Raichle & Gusnard 2002 card; ALWAYS ON + HARD THINKING: SMALL;
//     a "?" grows on the receipt.
//  J  WIEHLER 2022 (Paris): Wiehler name card (no free photo), Mathias Pessiglione REAL PHOTO (Commons CC BY 3.0); HARD vs
//     EASY desks, a clock, 6+ HOURS.
//  K  THE SCANNER AGAIN: a chemical readout, the glutamate (GLU) peak grows; card; glutamate dots pile up in the front of
//     the brain; SELF-CONTROL · CAREFUL CHOICES.
//  L  CHOICES: EASY NOW vs WORTH IT LATER doors, the volunteers walk to EASY NOW; ONE STUDY · SMALL; "a real clue".
// Facts (review.md): Critchley et al. 2004 Nature Neuroscience; Clark 1986 Behav. Res. Ther.; Raichle & Gusnard 2002 PNAS;
// Wiehler et al. 2022 Current Biology. No invented numbers (the ≈2% / ≈20% / 6+ hours are spoken). Bazi in every scene.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART7_END, Part7End, Dish, Heart, LIE, LyingEthan } from "../part7/ch7";
import { BrainSide } from "../part3/ch3";
import { Chip, NameTagPop, Speech, Svg, win } from "../lib/bits";
import { Brain, BrainGear, Ethan, Guest, Mark, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { DoorIcon, InsidePanel } from "../lib/panels";
import { BEDROOM, Bedroom, Chair, Desk, FEET, Monitor, PARTY_W, Party, SCAN, ScannerRoom, SkitSet } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, walk } from "../lib/view";
import vo from "../lib/voiceover.json";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

export const PART8_START = PART7_END;
const A0 = PART8_START;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 5)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

const T = {
  y2004: at("In 2004", A0),
  critchley: at("Hugo Critchley", A0),
  scanned: at("scanned people while they judged", A0),
  tones: at("a series of tones", A0),
  inTime: at("in time with their own heartbeats", A0),
  better: at("The better someone was at feeling", A0),
  region: at("the more active one region was", A0),
  rai: at("The right anterior insula", A0),
  grey: at("even had more grey matter there", A0),
  negative: at("reported more negative emotional experience", A0),
  insula: at("The insula Third chapter", A0),
  third: at("Third chapter in a row", A0),
  center: at("the center of the whole story", A0),
  centerEnd: endOf("the center of the whole story", A0),
  noticing: at("noticing your heartbeat isn't a problem", A0),
  alarmDecides: at("what the alarm decides it means", A0),
  y1986: at("In 1986", A0),
  clark: at("David Clark", A0),
  panic: at("how a panic attack can build", A0),
  feel: at("You notice a normal body feeling", A0),
  skipped: at("like a skipped beat", A0),
  danger: at("You read it as danger", A0),
  fear: at("That fear speeds up your heart", A0),
  speeds: at("speeds up your heart", A0),
  more: at("even more to notice", A0),
  round: at("And it goes round", A0),
  feed: at("A radar pointed inward can feed itself", A0),
  feedEnd: endOf("A radar pointed inward can feed itself", A0),
  trap: at("That's the trap of a radar turned inward", A0),
  sends: at("The body sends normal", A0),
  // the three named signals come after the skit (the skit also says "a gurgle")
  gurgle: at("A gurgle A skipped beat", at("That's the trap of a radar turned inward", A0)),
  skipped2: at("A skipped beat A warm face", at("That's the trap of a radar turned inward", A0)),
  warm: at("A warm face", at("That's the trap of a radar turned inward", A0)),
  gateOpen: at("With the gate open", A0),
  oldSettings: at("the alarm on old settings", A0),
  flagged: at("keep getting flagged as urgent", A0),
  night: at("can happen at night", A0),
  crowded: at("a long crowded day", A0),
  crowdedEnd: endOf("a long crowded day", A0),
  dayNot: at("the day isn't over yet", A0),
  bill: at("The bill is on its way", A0),
  question: at("Here's the question highly aware", A0),
  couch: at("You sat on a couch for two hours", A0),
  tired: at("How can you be tired", A0),
  fair: at("It's a fair question", A0),
  lookBill: at("let's look at the bill", A0),
  twoPct: at("Your brain is about two percent", A0),
  weight: at("of your body weight", A0),
  twenty: at("about twenty percent of its energy", A0),
  burn: at("So it must burn a lot more", A0),
  twist: at("Here's the twist", A0),
  notReally: at("Not really", A0),
  raichle: at("Marcus Raichle", A0),
  steady: at("stays remarkably steady", A0),
  hardThink: at("Thinking hard only adds", A0),
  calories: at("isn't simply about calories", A0),
  building: at("Something else is building up", A0),
  y2022: at("In 2022", A0),
  wiehler: at("Antonius Wiehler", A0),
  pessig: at("Mathias Pessiglione", A0),
  sixHours: at("more than six hours", A0),
  hardEasy: at("either hard or easy mental work", A0),
  scanner: at("Then they used a scanner", A0),
  chemicals: at("measure chemicals inside the brain", A0),
  hardGroup: at("In the hard-work group", A0),
  glutamate: at("glutamate the brain's main", A0),
  builtUp: at("had built up in the lateral", A0),
  lpfc: at("lateral prefrontal cortex", A0),
  selfControl: at("self-control and careful choices", A0),
  choices: at("And their choices changed", A0),
  quick: at("whatever was quick and easy", A0),
  oneStudy: at("It's one study", A0),
  clue: at("gives a real clue", A0),
  clueEnd: endOf("gives a real clue", A0),
  next: at("Hard mental control", A0),
};
export const PART8_END = (T.clueEnd + T.next) / 2;

const B1 = T.insula - 0.3; // the insula, third chapter
const B2 = T.noticing - 0.3; // bedroom: thump → the Brain's desk
const B3 = T.y1986 - 0.3; // Clark's circle
const B4 = SKIT.start - 0.3; // skit 5
const B5 = SKIT.end + 0.25; // harmless signals
const B6 = T.night - 0.3; // bedroom, the bill under the door
const B7 = T.question - 0.3; // party couch (Ch 6)
const B8 = T.twoPct - 0.3; // energy budget
const B9 = T.y2022 - 0.3; // Wiehler: hard vs easy
const B10 = T.scanner - 0.3; // chemical scan
const B11 = T.choices - 0.3; // easy-now doors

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
const wrap = (text: string, n = 24) => {
  const rows: string[] = [];
  for (const w of text.split(" ")) {
    const cur = rows[rows.length - 1];
    if (cur && (cur + " " + w).length <= n) rows[rows.length - 1] = cur + " " + w;
    else rows.push(w);
  }
  return rows;
};
/** Bazi's two stances (as Parts 2–7): presenting = staff upright + the open arm on the side he faces; else at rest. */
const Bazi: React.FC<{ readonly now: number; readonly x: number; readonly facing: 1 | -1; readonly on: boolean; readonly mood: "happy" | "surprised" | "thinking" | "worried" | "wink"; readonly scale?: number; readonly mute?: boolean }> = ({
  now,
  x,
  facing,
  on,
  mood,
  scale = 0.6,
  mute,
}) => (
  <HostLive
    now={now}
    x={x}
    y={FEET}
    scale={scale}
    facing={facing}
    pose={on ? "free" : "hips"}
    rightArm={facing === -1 ? (on ? 100 : 30) : 28}
    leftArm={facing === 1 ? (on ? 100 : 30) : 28}
    pointer="up"
    mood={mood}
    mute={mute}
  />
);
/** A paper receipt hanging from `top`, `len` long (unrolls as len grows); `q` 0–1 grows a red "?" on it. */
const Receipt: React.FC<{ readonly x: number; readonly top: number; readonly len: number; readonly w?: number; readonly q?: number }> = ({ x, top, len, w = 200, q = 0 }) => {
  if (len < 4) return null;
  const bot = top + len;
  const zig = Array.from({ length: 9 }, (_, i) => `L ${x + w / 2 - (i + 1) * (w / 9)} ${bot + (i % 2 === 0 ? 10 : 0)}`).join(" ");
  const rows = Math.floor((len - 110) / 34);
  return (
    <g>
      <path d={`M ${x - w / 2} ${top} L ${x + w / 2} ${top} L ${x + w / 2} ${bot} ${zig} Z`} fill={PAL.paper} {...O} strokeWidth={2.6} />
      {len > 80 && <Txt x={x} y={top + 62} t="THE BILL" size={28} color={PAL.navy} />}
      {Array.from({ length: Math.max(0, rows) }, (_, i) => (
        <path key={i} d={`M ${x - w / 2 + 26} ${top + 100 + i * 34} L ${x + w / 2 - 26 - ((i * 37) % 50)} ${top + 100 + i * 34}`} stroke="#c3c8d0" strokeWidth={6} strokeLinecap="round" />
      ))}
      {q > 0.01 && (
        <g transform={`translate(${x} ${top + len * 0.62}) scale(${Math.min(1.08, q)})`} opacity={Math.min(1, q * 1.5)}>
          <circle cx={0} cy={-10} r={58} fill={PAL.paper} stroke="none" />
          <Txt x={0} y={22} t="?" size={110} color={PAL.bad} />
        </g>
      )}
    </g>
  );
};

// ================================================================ A · Critchley 2004: heartbeats and tones
const SCAN_BG = "#e4f1f4";
/** A volunteer lying on the scanner bed, head in the bore (head at x, body axis at y). */
const LYING_S = 1.1;
const LyingVolunteer: React.FC<{ readonly x: number; readonly y: number; readonly n: number }> = ({ x, y, n }) => {
  const tall = 318 * LYING_S;
  return (
    <g>
      <g transform={`translate(${x + tall} ${y}) rotate(-90)`}>
        <Guest n={n} x={0} y={0} scale={LYING_S} facing={1} expression="asleep" leftArm={10} rightArm={10} />
      </g>
      <rect x={x + 70} y={y - 86} width={tall + 150} height={150} rx={30} fill="#cfe3ef" {...O} />
    </g>
  );
};
const VOL_HEAD = { x: SCAN.bore + 40, y: SCAN.bedTop - 48 };
/** The scanner screen (local 0–420 × 0–260): heartbeats ♥ vs tones ♪ (in / out of time), then the brain from the right. */
const CritScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  const brain = smooth(ramp(now, T.better - 0.2, T.better + 0.3));
  const notes = popAt(now, T.tones);
  // the tones alternate: in time with the hearts, then a little late
  const off = now >= T.inTime ? (Math.floor((now - T.inTime) / 1.2) % 2 === 1 ? 34 : 0) : 0;
  const beat = (k: number) => 0.6 + 0.4 * Math.max(0, Math.sin(now * 7 - k));
  const glow = smooth(ramp(now, T.rai, T.rai + 0.6));
  const thick = smooth(ramp(now, T.grey, T.grey + 0.6));
  return (
    <g>
      {brain < 0.99 && (
        <g opacity={1 - brain}>
          <path d="M 24 130 L 396 130" stroke="#c3c8d0" strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((k) => (
            <g key={k}>
              <Heart x={60 + k * 70} y={78} s={0.62 * beat(k)} />
              {notes > 0.01 && (
                <g transform={`translate(${60 + k * 70 + off} 190) scale(${Math.min(1.05, notes)})`} opacity={Math.min(1, notes * 1.5)} {...O}>
                  <path d="M 6 14 L 6 -26 L 22 -20" fill="none" stroke={PAL.blue} strokeWidth={5} />
                  <ellipse cx={-2} cy={16} rx={11} ry={8} fill={PAL.blue} />
                </g>
              )}
            </g>
          ))}
          {now >= T.inTime && <Txt x={210} y={250} t={off ? "OUT OF TIME?" : "IN TIME?"} size={22} color={off ? PAL.bad : PAL.teal} />}
        </g>
      )}
      {brain > 0.01 && (
        <g opacity={brain}>
          {/* mirrored: the front points right, so this is the RIGHT side of the brain */}
          <g transform="translate(205 112) scale(-1 1)">
            <BrainSide x={0} y={0} s={0.38} flap={1} insula={glow} now={now} />
          </g>
          {thick > 0.01 && <ellipse cx={205 + 8} cy={112 + 15} rx={30 * thick} ry={17 * thick} fill="none" stroke={PAL.bad} strokeWidth={5} opacity={thick} />}
          <Txt x={210} y={248} t="RIGHT SIDE · FRONT →" size={18} color="#7d8796" />
        </g>
      )}
    </g>
  );
};
const CritView: React.FC<{ readonly now: number }> = ({ now }) => (
  <ScannerRoom screen={<CritScreen now={now} />}>
    <LyingVolunteer x={VOL_HEAD.x} y={VOL_HEAD.y} n={3} />
    <Chip x={SCAN.screen} y={FEET + 70} t="more grey matter there" p={popAt(now, T.grey)} size={26} color={PAL.bad} />
    <Bazi now={now} x={240} facing={1} on={now >= T.scanned} mood={now >= T.negative ? "worried" : now >= T.rai ? "surprised" : "thinking"} />
  </ScannerRoom>
);
const CritScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.better - 0.1, B1 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={960} y={300} color={SCAN_BG} from={<Part7End now={A0} />} to={<CritView now={now} />} />
        <EraBadge text="2004 · LONDON" pop={win(now, T.y2004 + 0.5, T.better - 0.4, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.tones - 0.2, T.tones + 0.2))}>
          <NameTagPop now={now} at={T.critchley} x={960} y={200} name="Hugo Critchley" sub="London" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={740} y={12} w={960} badge="CRITCHLEY ET AL. 2004 · NATURE NEUROSCIENCE" title="Feel your heartbeat better" line="→ the right anterior insula works harder" accent={PAL.teal} />
          </g>
        )}
        <Chip x={900} y={1010} t="…and more negative feelings" p={popAt(now, T.negative) * (1 - ramp(now, B1 - 0.3, B1))} size={28} color={PAL.navy} fill={PAL.skyLight} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · the insula, third chapter in a row
const HUB_BG = "#fbeee6";
const HUB = { x: 860, y: 560, s: 1.25 };
const INS = { x: HUB.x + 20 * HUB.s, y: HUB.y + 40 * HUB.s }; // mirrored brain: insula at +20, +40
const HubIcon: React.FC<{ readonly i: number; readonly x: number; readonly y: number; readonly p: number; readonly now: number }> = ({ i, x, y, p, now }) => {
  if (p <= 0.01) return null;
  const chew = Math.abs(Math.sin(now * 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <circle cx={0} cy={0} r={70} fill={PAL.paper} {...O} strokeWidth={3} />
      {i === 0 && (
        // a little couch
        <g {...O}>
          <rect x={-44} y={-24} width={88} height={30} rx={8} fill="#b79fd0" />
          <rect x={-52} y={-6} width={18} height={34} rx={6} fill="#b79fd0" />
          <rect x={34} y={-6} width={18} height={34} rx={6} fill="#b79fd0" />
          <rect x={-36} y={4} width={72} height={20} rx={5} fill="#b79fd0" />
        </g>
      )}
      {i === 1 && (
        // a chewing mouth
        <g {...O}>
          <path d={`M -40 -6 Q 0 ${-20 - 6 * chew} 40 -6 Q 0 ${24 + 16 * chew} -40 -6 Z`} fill="#b84a4a" />
          <path d="M -26 -8 L -26 0 M -9 -11 L -9 -2 M 9 -11 L 9 -2 M 26 -8 L 26 0" stroke={PAL.paper} strokeWidth={4} />
        </g>
      )}
      {i === 2 && <Heart x={0} y={4} s={1.4 * (1 + 0.08 * Math.max(0, Math.sin(now * 7)))} />}
    </g>
  );
};
const HUB_ICONS = [
  { x: 380, y: 330, t: "COUCH", c: "ch. 2" },
  { x: 860, y: 178, t: "CHEWING", c: "ch. 4" },
  { x: 1340, y: 330, t: "HEARTBEAT", c: "ch. 5" },
] as const;
const HubView: React.FC<{ readonly now: number }> = ({ now }) => {
  const glow = 0.75 + 0.25 * Math.sin(now * 5);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={HUB_BG} stroke="none" />
      {HUB_ICONS.map((ic, i) => {
        const line = smooth(ramp(now, T.third + i * 0.45, T.third + i * 0.45 + 0.6));
        return (
          <g key={ic.t}>
            {line > 0.01 && (
              <path
                d={`M ${ic.x} ${ic.y} L ${lerp(ic.x, INS.x, line)} ${lerp(ic.y, INS.y, line)}`}
                stroke={PAL.orange}
                strokeWidth={5}
                strokeDasharray="12 10"
                strokeDashoffset={-now * 40}
                opacity={0.8}
              />
            )}
          </g>
        );
      })}
      <g transform={`translate(${HUB.x} ${HUB.y}) scale(-1 1)`}>
        <BrainSide x={0} y={0} s={HUB.s} flap={1} insula={smooth(ramp(now, T.insula - 0.1, T.insula + 0.5)) * glow} now={now} />
      </g>
      {HUB_ICONS.map((ic, i) => (
        <g key={ic.t}>
          <HubIcon i={i} x={ic.x} y={ic.y} p={popAt(now, T.third + i * 0.45)} now={now} />
          <Chip x={ic.x + (i === 1 ? 215 : 0)} y={ic.y + (i === 1 ? 8 : 108)} t={`${ic.t} · ${ic.c}`} p={popAt(now, T.third + i * 0.45 + 0.15)} size={22} />
        </g>
      ))}
      <Chip x={HUB.x} y={990} t="THE INSULA" p={popAt(now, T.insula) * (1 - ramp(now, T.center - 0.3, T.center))} size={32} color={PAL.paper} fill={PAL.orange} />
      <Bazi now={now} x={1700} facing={-1} on={now >= T.third} mood={now >= T.center ? "happy" : "surprised"} />
    </g>
  );
};
const HubScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={SCAN.screen} y={300} color={HUB_BG} from={<CritView now={B1} />} to={<HubView now={now} />} />
        <HandCaption now={now} text="the center of the whole story" start={T.center} end={T.centerEnd} x={HUB.x} y={1010} size={54} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C/G · the bedroom at night (Ethan in bed, radar on his chest)
const NIGHT_BG = "#3e4470";
const LAMP_X = BEDROOM.clock + 50;
/** Moonlight from the window onto the floor: Bazi stands in it (his black lines vanish on the dark navy wall). */
const Moonbeam: React.FC = () => <path d="M 250 450 L 570 450 L 470 905 L 110 905 Z" fill="#dfe4ff" opacity={0.6} stroke="none" />;
const NightBed: React.FC<{ readonly now: number; readonly time: string; readonly children?: React.ReactNode }> = ({ now, time, children }) => (
  <Bedroom time={time}>
    {/* the bedside lamp, off (as Part 7 left it) */}
    <g {...O}>
      <rect x={LAMP_X - 8} y={FEET - 290} width={16} height={42} fill="#9aa3ad" />
      <path d={`M ${BEDROOM.clock + 10} ${FEET - 290} L ${BEDROOM.clock + 90} ${FEET - 290} L ${BEDROOM.clock + 70} ${FEET - 360} L ${BEDROOM.clock + 30} ${FEET - 360} Z`} fill="#8a8fb0" />
    </g>
    <Moonbeam />
    <LyingEthan now={now} />
    {children}
  </Bedroom>
);
// inset: the Brain at its desk in Ethan's head, where the "thump" lands
const INSET = { x: 1180, y: 70, w: 660, h: 400 };
const THUMP_TO = { x: 1318, y: 392 };
const BrainDesk: React.FC<{ readonly now: number }> = ({ now }) => {
  const alarm = now >= T.alarmDecides;
  const shake = alarm ? Math.sin(now * 40) * 4 : 0;
  return (
    <g>
      <defs>
        <clipPath id="p8inset">
          <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx={28} />
        </clipPath>
      </defs>
      <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx={28} fill="#ffe1ef" stroke="none" />
      <g clipPath="url(#p8inset)">
        <Brain x={1530} y={530} scale={0.75} mood={alarm ? "scared" : "neutral"} leftArm={30} rightArm={30} />
        <g {...O}>
          <rect x={1250} y={410} width={540} height={22} rx={6} fill={PAL.wood} />
          <rect x={1270} y={432} width={18} height={60} fill={PAL.woodDark} />
          <rect x={1752} y={432} width={18} height={60} fill={PAL.woodDark} />
        </g>
        <g transform={`translate(${1700 + shake} 360)`}>
          <circle cx={0} cy={0} r={46} fill={PAL.paper} {...O} />
          <DoorIcon i={2} x={0} y={0} s={0.8} />
        </g>
      </g>
      <rect x={INSET.x} y={INSET.y} width={INSET.w} height={INSET.h} rx={28} fill="none" {...O} strokeWidth={3} />
      <Txt x={INSET.x + 120} y={INSET.y + 44} t="IN HIS HEAD" size={24} color="#b0607e" />
      {alarm && (
        <g transform={`translate(1640 190) rotate(-8) scale(${Math.min(1.08, popAt(now, T.alarmDecides))})`}>
          <rect x={-120} y={-38} width={240} height={76} rx={14} fill={PAL.bad} {...O} strokeWidth={3} />
          <Txt x={0} y={14} t="DANGER?" size={40} color={PAL.paper} />
        </g>
      )}
    </g>
  );
};
const Thump: React.FC<{ readonly now: number }> = ({ now }) => {
  const t0 = T.noticing + 0.4;
  const k = smooth(ramp(now, t0, t0 + 2.0));
  if (now < t0) return null;
  const from = { x: LIE.x + 160, y: LIE.y - 70 };
  const x = lerp(from.x, THUMP_TO.x, k);
  const y = lerp(from.y, THUMP_TO.y, k) - Math.sin(k * Math.PI) * 160;
  return (
    <g>
      {[0.2, 0.4, 0.6, 0.8].map((u) =>
        u < k ? <circle key={u} cx={lerp(from.x, THUMP_TO.x, u)} cy={lerp(from.y, THUMP_TO.y, u) - Math.sin(u * Math.PI) * 160} r={5} fill="#ffd0c8" stroke="none" opacity={0.8} /> : null,
      )}
      <g transform={`translate(${x} ${y}) rotate(${(1 - k) * -10})`}>
        <rect x={-74} y={-34} width={148} height={68} rx={12} fill={PAL.paper} {...O} strokeWidth={2.6} />
        <Heart x={-38} y={2} s={0.7} />
        <Txt x={22} y={12} t="thump" size={28} color={PAL.navy} font={HAND_FONT} />
      </g>
    </g>
  );
};
const ThumpView: React.FC<{ readonly now: number }> = ({ now }) => (
  <NightBed now={now} time="10:31">
    <BrainDesk now={now} />
    <Thump now={now} />
    <Bazi now={now} x={330} facing={1} on={now >= T.noticing + 0.5} mood={now >= T.alarmDecides ? "worried" : "happy"} scale={0.58} />
  </NightBed>
);
const ThumpScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B2} x={INS.x} y={INS.y} color={NIGHT_BG} from={<HubView now={B2} />} to={<ThumpView now={now} />} />
        <Chip x={700} y={110} t="NOTICING IT: FINE" p={popAt(now, T.noticing + 0.2)} size={28} tick />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · Clark 1986: the panic circle
const CLARK_BG = "#eef2fb";
const CIRC = { x: 1060, y: 560, r: 290 };
const NODES = [
  { a: -90, t: "FEEL IT", fill: PAL.skyLight, color: PAL.navy },
  { a: -18, t: "DANGER?", fill: PAL.orange, color: INK },
  { a: 54, t: "FEAR", fill: PAL.bad, color: PAL.paper },
  { a: 126, t: "HEART SPEEDS UP", fill: "#ffd0c8", color: INK },
  { a: 198, t: "FEEL MORE", fill: PAL.skyLight, color: PAL.navy },
] as const;
const ptOn = (deg: number, r = CIRC.r) => ({ x: CIRC.x + r * Math.cos((deg * Math.PI) / 180), y: CIRC.y + r * Math.sin((deg * Math.PI) / 180) });
/** Clockwise arrow along the circle from angle a1 to a2 (degrees); `k` 0–1 draws it on. */
const gapOf = (i: number) => {
  // half the chip's extent along the circle at that node, in degrees (+ a little air)
  const n = NODES[i];
  const halfW = (n.t.length * 30 * 0.62 + 52) / 2;
  const r = (n.a * Math.PI) / 180;
  return ((halfW * Math.abs(Math.sin(r)) + 26 * Math.abs(Math.cos(r))) / CIRC.r) * (180 / Math.PI) + 6;
};
const Arc: React.FC<{ readonly i: number; readonly a1: number; readonly a2: number; readonly k: number; readonly hot?: boolean }> = ({ i, a1, a2, k, hot }) => {
  if (k <= 0.01) return null;
  const s = a1 + gapOf(i);
  const e = s + (a2 - gapOf((i + 1) % NODES.length) - s) * k;
  const p1 = ptOn(s);
  const p2 = ptOn(e);
  const large = e - s > 180 ? 1 : 0;
  const tr = (e * Math.PI) / 180;
  const tx = -Math.sin(tr);
  const ty = Math.cos(tr);
  const nx = Math.cos(tr);
  const ny = Math.sin(tr);
  const c = hot ? PAL.bad : PAL.navy;
  return (
    <g>
      <path d={`M ${p1.x} ${p1.y} A ${CIRC.r} ${CIRC.r} 0 ${large} 1 ${p2.x} ${p2.y}`} fill="none" stroke={c} strokeWidth={7} strokeLinecap="round" />
      <path d={`M ${p2.x + tx * 18} ${p2.y + ty * 18} L ${p2.x - tx * 8 + nx * 14} ${p2.y - ty * 8 + ny * 14} L ${p2.x - tx * 8 - nx * 14} ${p2.y - ty * 8 - ny * 14} Z`} fill={c} stroke="none" />
    </g>
  );
};
const ClarkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const nodeT = [T.feel, T.danger, T.fear + 0.2, T.speeds + 0.4, T.more];
  const arcT = [T.danger - 0.3, T.fear, T.speeds + 0.2, T.more - 0.3, T.round];
  const spin = now >= T.round ? (now - T.round) * 0.35 + Math.pow(Math.max(0, now - T.feed), 2) * 0.22 : 0;
  const hot = now >= T.feed;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={CLARK_BG} stroke="none" />
      <circle cx={CIRC.x} cy={CIRC.y} r={CIRC.r} fill="none" stroke="#d3dae6" strokeWidth={4} strokeDasharray="6 12" />
      {NODES.map((n, i) => (
        <Arc key={i} i={i} a1={n.a} a2={NODES[(i + 1) % 5].a + (i === 4 ? 360 : 0)} k={smooth(ramp(now, arcT[i], arcT[i] + 0.6))} hot={hot} />
      ))}
      {/* a dot running round the loop, faster once the radar feeds itself */}
      {now >= T.round + 0.3 &&
        [0, 0.5].map((o) => {
          const p = ptOn(-90 + ((spin + o) % 1) * 360);
          return <circle key={o} cx={p.x} cy={p.y} r={13} fill={PAL.bad} {...O} />;
        })}
      {/* in the middle: a radar dish pointed at a heart */}
      <Heart x={CIRC.x + 80} y={CIRC.y} s={1.6 * (1 + (hot ? 0.12 * Math.max(0, Math.sin(now * 11)) : 0.05 * Math.max(0, Math.sin(now * 5))))} fill={hot ? PAL.bad : "#f6c9c2"} />
      {now >= T.feed - 0.2 && (
        <g opacity={smooth(ramp(now, T.feed - 0.2, T.feed + 0.3))}>
          <g {...O}>
            <path d={`M ${CIRC.x - 110} ${CIRC.y + 70} L ${CIRC.x - 80} ${CIRC.y + 20} L ${CIRC.x - 50} ${CIRC.y + 70}`} fill="none" strokeWidth={5} />
          </g>
          <Dish x={CIRC.x - 80} y={CIRC.y + 20} aim={80} s={1.7} />
        </g>
      )}
      {NODES.map((n, i) => {
        const p = ptOn(n.a);
        return <Chip key={n.t} x={p.x} y={p.y + 10} t={n.t} p={popAt(now, nodeT[i])} size={30} fill={n.fill} color={n.color} />;
      })}
      {now >= T.skipped && (
        <g opacity={smooth(ramp(now, T.skipped, T.skipped + 0.3))}>
          <Heart x={ptOn(-90).x + 150} y={ptOn(-90).y + 4} s={0.9 * (Math.floor(now * 2.5) % 3 === 2 ? 0.6 : 1)} />
        </g>
      )}
      <Bazi now={now} x={260} facing={1} on={now >= T.panic} mood={now >= T.feed ? "worried" : now >= T.danger ? "surprised" : "thinking"} />
    </g>
  );
};
const ClarkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.panic - 0.1, T.feel - 0.4, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={1700} y={360} color={CLARK_BG} from={<ThumpView now={B3} />} to={<ClarkView now={now} />} />
        <EraBadge text="1986 · OXFORD" pop={win(now, T.y1986 + 0.4, T.panic - 0.3, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.panic - 0.4, T.panic - 0.1))}>
          <NameTagPop now={now} at={T.clark} x={CIRC.x} y={240} name="David M. Clark" sub="psychologist, Oxford" />
        </g>
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={CIRC.x} y={60} w={1000} badge="CLARK 1986 · BEHAVIOUR RESEARCH AND THERAPY" title="A cognitive approach to panic" line="how a panic attack can build" accent={PAL.orange} />
          </g>
        )}
        <g opacity={win(now, T.feed, B4 - 0.1, 0.4, 0.2)}>
          <InsidePanel x={1420} y={60} inside={lerp(0.35, 0.95, smooth(ramp(now, T.feed, T.feed + 2.2)))} beat={0.5 + 0.5 * Math.sin(now * 11)} s={0.9} />
        </g>
        <HandCaption now={now} text="it can feed itself" start={T.feed + 1.0} end={T.feedEnd} x={CIRC.x} y={1010} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · Skit 5: one gurgle, code red
const SK = { ethan: 520, brain: 1380 };
const BRAIN_S = 1.4;
/** Where the Brain's right hand is (MindBrain arm maths, scaled): the fire-alarm handle sits there. */
const brainHand = (arm: number) => {
  const a = (Math.max(arm, 5) * Math.PI) / 180;
  return { x: SK.brain + (104 + Math.sin(a) * 80) * BRAIN_S, y: FEET + (-170 + Math.cos(a) * 80) * BRAIN_S };
};
const ICED = { arm: 34 };
const IcedCoffee: React.FC = () => (
  // held at the grip point (origin): a clear cup, coffee, ice, a straw
  <g {...O} transform="translate(4 62)">
    <path d="M 12 -90 L 46 -150" stroke={PAL.bad} strokeWidth={6} />
    <path d="M -26 -100 L 26 -100 L 20 -6 L -20 -6 Z" fill="#e8f1f6" />
    <path d="M -24 -70 L 24 -70 L 20 -6 L -20 -6 Z" fill="#b07a4a" />
    <rect x={-16} y={-92} width={16} height={16} rx={3} fill={PAL.paper} opacity={0.9} />
    <rect x={2} y={-86} width={14} height={14} rx={3} fill={PAL.paper} opacity={0.9} />
    <path d="M -30 -104 L 30 -104" strokeWidth={4} />
    {/* his fingers wrapped round the cup's side (the hand itself is under the cup) */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-34} y={-74 + i * 13} width={30 - (i === 3 ? 6 : 0)} height={12} rx={6} fill="#fff" strokeWidth={2} />
    ))}
  </g>
);
const FireAlarm: React.FC<{ readonly pulled: number; readonly ring: boolean; readonly now: number }> = ({ pulled, ring, now }) => {
  const h = brainHand(150);
  const bx = h.x + 30;
  const by = h.y - 60;
  return (
    <g>
      <g {...O}>
        <rect x={bx - 60} y={by - 80} width={120} height={150} rx={14} fill={PAL.bad} strokeWidth={3} />
        <rect x={bx - 40} y={by - 60} width={80} height={36} rx={6} fill={PAL.paper} />
        <rect x={h.x - 18} y={h.y - 14 + 26 * pulled} width={36} height={22} rx={6} fill={PAL.paper} />
      </g>
      <Txt x={bx} y={by - 34} t="FIRE" size={22} color={PAL.bad} />
      {ring &&
        [0, 1].map((k) => {
          const u = (now * 3 + k / 2) % 1;
          return <path key={k} d={`M ${bx + 70 + u * 20} ${by - 60} Q ${bx + 90 + u * 30} ${by - 10} ${bx + 70 + u * 20} ${by + 40}`} fill="none" stroke={PAL.bad} strokeWidth={5} strokeLinecap="round" opacity={1 - u} />;
        })}
    </g>
  );
};
const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const l1 = SKIT_LINES[1]?.start ?? SKIT.end;
  const l2 = SKIT_LINES[2]?.start ?? SKIT.end;
  const l3 = SKIT_LINES[3]?.start ?? SKIT.end;
  const reach = smooth(ramp(now, l1 - 0.2, l1 + 0.3));
  const pulled = smooth(ramp(now, l1 + 0.3, l1 + 0.6));
  return (
    <SkitSet>
      <FireAlarm pulled={pulled} ring={now >= l1 + 0.6} now={now} />
      <Ethan x={SK.ethan} y={FEET} scale={1.4} facing={1} expression={now >= l3 ? "worried" : now >= l2 ? "smug" : "worried"} leftArm={14} rightArm={ICED.arm} rightItem={<IcedCoffee />} />
      <Brain x={SK.brain} y={FEET} scale={BRAIN_S} mood={now >= l3 ? "scared" : now >= l1 ? "shock" : "neutral"} leftArm={now >= l3 ? 55 : 24} rightArm={lerp(24, 150, reach)} />
      <BrainGear x={SK.brain} y={FEET} scale={BRAIN_S} kit="surgeon" />
      <Bazi now={now} x={960} facing={1} on={false} mood={now >= l3 ? "wink" : "surprised"} mute />
    </SkitSet>
  );
};
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={CIRC.x} y={CIRC.y} color="#c9ccd3" from={<ClarkView now={B4} />} to={<SkitView now={now} />} />
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 1.2;
          // the first line waits for the wipe to reveal the set (B4 + 0.9)
          const p = popAt(now, Math.max(l.start, B4 + 0.9)) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 560 : 1240} y={isE ? 200 : 170} lines={wrap(l.text)} tx={isE ? SK.ethan + 30 : SK.brain - 30} ty={isE ? FEET - 318 * 1.4 - 92 : FEET - 268 * BRAIN_S - 70} p={p} size={34} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · harmless signals, flagged as urgent
const SIG_BG = "#e9f3fb";
const ME = { x: 860, s: 1.9 };
const SIGNALS = [
  { x: 600, y: 330, to: { x: ME.x - 70, y: FEET - 285 * ME.s }, k: 0, label: "" },
  { x: 600, y: 500, to: { x: ME.x - 80, y: FEET - 215 * ME.s }, k: 1, label: "A SKIPPED BEAT" },
  { x: 600, y: 680, to: { x: ME.x - 80, y: FEET - 160 * ME.s }, k: 2, label: "A GURGLE" },
  { x: 1120, y: 330, to: { x: ME.x + 70, y: FEET - 285 * ME.s }, k: 3, label: "A WARM FACE" },
  { x: 1120, y: 500, to: { x: ME.x + 80, y: FEET - 230 * ME.s }, k: 4, label: "" },
  { x: 1120, y: 680, to: { x: ME.x + 80, y: FEET - 110 * ME.s }, k: 5, label: "" },
] as const;
/** Tiny grey signal icons: 0 a yawn, 1 a skipped beat, 2 a gurgle, 3 a warm face, 4 a twitch, 5 an itch. */
const SigIcon: React.FC<{ readonly k: number; readonly x: number; readonly y: number; readonly hot: number; readonly p: number }> = ({ k, x, y, hot, p }) => {
  if (p <= 0.01) return null;
  const c = hot > 0.5 ? "#e7a19a" : "#c3c8d0";
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <circle cx={0} cy={0} r={48} fill={c} {...O} strokeWidth={2.6} />
      <g {...O} fill="none" strokeWidth={4}>
        {k === 0 && <ellipse cx={0} cy={4} rx={14} ry={20} fill={PAL.paper} />}
        {k === 1 && <path d="M -30 4 L -14 4 L -8 -14 L 0 20 L 6 4 L 12 4 M 20 4 L 30 4" />}
        {k === 2 && <path d="M -28 0 Q -21 -14 -14 0 Q -7 14 0 0 Q 7 -14 14 0 Q 21 14 28 0" />}
        {k === 3 && <path d="M -18 18 Q -26 4 -18 -10 Q -10 -24 -18 -34 M 0 18 Q -8 4 0 -10 Q 8 -24 0 -34 M 18 18 Q 10 4 18 -10 Q 26 -24 18 -34" />}
        {k === 4 && <path d="M -24 0 Q 0 -22 24 0 Q 0 22 -24 0 Z M -30 -18 L -22 -10 M 30 -18 L 22 -10" />}
        {k === 5 && <path d="M -22 -16 L -8 -2 L -20 6 L -4 20 M 6 -18 L 20 -4 L 8 4 L 24 18" />}
      </g>
    </g>
  );
};
const SignalsView: React.FC<{ readonly now: number }> = ({ now }) => {
  const head = FEET - 318 * ME.s;
  const flagT = [T.flagged, T.flagged + 0.6, T.flagged + 1.2, T.flagged + 1.8];
  const flagK = [2, 1, 3, 5];
  const labelT: Record<number, number> = { 1: T.skipped2, 2: T.gurgle, 3: T.warm };
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={860} fill={SIG_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={320} fill="#cbd8e6" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      {/* leader lines first, so they sit behind the icons and stop short of the body */}
      {SIGNALS.map((s, i) => {
        const p = popAt(now, T.sends + 0.2 + i * 0.25);
        return p > 0.01 ? <path key={i} d={`M ${s.x + (s.x < ME.x ? 48 : -48)} ${s.y} L ${s.to.x + (s.x < ME.x ? -40 : 40)} ${s.to.y}`} stroke="#9aa3ad" strokeWidth={3} strokeDasharray="6 8" opacity={Math.min(1, p)} /> : null;
      })}
      <Ethan x={ME.x} y={FEET} scale={ME.s} facing={1} expression={now >= T.flagged + 0.6 ? "worried" : "neutral"} leftArm={14} rightArm={14} sweat={now >= T.flagged + 1.2 ? 1 : 0} />
      {/* his little radar on a stalk, aimed down at himself */}
      <g opacity={popAt(now, T.trap)}>
        <path d={`M ${ME.x + 10} ${head - 82} L ${ME.x + 40} ${head - 150}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <Dish x={ME.x + 40} y={head - 150} aim={200} s={1.1} stem={false} />
      </g>
      {SIGNALS.map((s, i) => {
        const fi = flagK.indexOf(s.k);
        const hot = fi >= 0 ? popAt(now, flagT[fi]) : 0;
        return (
          <g key={i}>
            <SigIcon k={s.k} x={s.x} y={s.y} hot={hot} p={popAt(now, T.sends + 0.2 + i * 0.25)} />
            {s.label && <Chip x={s.x < ME.x ? 400 : 1320} y={s.y + 10} t={s.label} p={popAt(now, labelT[s.k])} size={24} />}
            {hot > 0.01 && (
              <g transform={`translate(${s.x + 34} ${s.y - 40}) rotate(-12) scale(${Math.min(1.1, hot)})`} opacity={Math.min(1, hot * 1.5)}>
                <rect x={-66} y={-22} width={132} height={44} rx={8} fill={PAL.bad} {...O} strokeWidth={2.6} />
                <Txt x={0} y={10} t="URGENT" size={26} color={PAL.paper} />
              </g>
            )}
          </g>
        );
      })}
      <Chip x={760} y={110} t="GATE: OPEN" p={popAt(now, T.gateOpen)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={1160} y={110} t="ALARM: OLD SETTINGS" p={popAt(now, T.oldSettings)} size={28} fill={PAL.orange} />
      <Bazi now={now} x={1740} facing={-1} on={now >= T.sends} mood={now >= T.flagged ? "worried" : "thinking"} />
    </g>
  );
};
const SignalsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={SK.brain} y={FEET - 300} color={SIG_BG} from={<SkitView now={B5} />} to={<SignalsView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · late at night: the bill slides under the door
const DOOR = { x: 1740, w: 190 };
const BillView: React.FC<{ readonly now: number }> = ({ now }) => {
  const slide = smooth(ramp(now, T.dayNot, T.dayNot + 1.4));
  return (
    <NightBed now={now} time="10:36">
      <g {...O}>
        <rect x={DOOR.x - DOOR.w / 2 - 14} y={FEET - 574} width={DOOR.w + 28} height={574} fill="#59608c" />
        <rect x={DOOR.x - DOOR.w / 2} y={FEET - 560} width={DOOR.w} height={548} fill="#6b5a8c" />
        <circle cx={DOOR.x - DOOR.w / 2 + 26} cy={FEET - 280} r={9} fill="#c9a46a" />
      </g>
      {/* light from the hall under the door, and the receipt sliding in */}
      <rect x={DOOR.x - DOOR.w / 2} y={FEET - 12} width={DOOR.w} height={12} fill="#ffe9a8" stroke="none" />
      {slide > 0.01 && (
        <g {...O}>
          <rect x={DOOR.x - DOOR.w / 2 - 230 * slide} y={FEET + 2} width={230 * slide + 30} height={22} rx={3} fill={PAL.paper} />
          {[0, 1, 2, 3].map((k) =>
            40 + k * 50 < 230 * slide ? <path key={k} d={`M ${DOOR.x - DOOR.w / 2 - 230 * slide + 20 + k * 50} ${FEET + 13} L ${DOOR.x - DOOR.w / 2 - 230 * slide + 50 + k * 50} ${FEET + 13}`} stroke="#c3c8d0" strokeWidth={4} /> : null,
          )}
        </g>
      )}
      <Bazi now={now} x={330} facing={1} on={now >= T.dayNot} mood={now >= T.bill ? "surprised" : "thinking"} scale={0.58} />
    </NightBed>
  );
};
const BillScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = popAt(now, T.bill);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={ME.x} y={FEET - 300} color={NIGHT_BG} from={<SignalsView now={B6} />} to={<BillView now={now} />} />
        <HandCaption now={now} text="after a long, crowded day" start={T.crowded - 0.2} end={T.crowdedEnd} hide={T.bill - 0.1} x={1000} y={150} size={56} light />
        {card > 0.01 && (
          <g transform={`translate(960 160) scale(${Math.min(1.06, card)}) translate(-960 -160)`} opacity={Math.min(1, card * 1.5)}>
            <rect x={720} y={60} width={480} height={200} rx={20} fill={PAL.paper} {...O} strokeWidth={2.6} />
            <DoorIcon i={3} x={830} y={160} s={1.2} />
            <Txt x={1040} y={140} t="THE BILL" size={34} color={PAL.navy} />
            <Txt x={1040} y={190} t="on its way" size={30} color={PAL.coral} font={HAND_FONT} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · Ch 6: "You sat on a couch for two hours"
const P_KEYS: CamKey[] = [
  [B7, 1.0, 1330, 540],
  [B8, 1.0, 1330, 540],
];
const P_FX = 1330 - 960; // world → screen offset of this held shot
const COUCH_E = 1215;
const MARK_X = 1950;
const PartyView: React.FC<{ readonly now: number }> = ({ now }) => {
  const shrug = now >= T.couch + 0.2 && now < T.lookBill;
  return (
    <SafeShot now={now} keys={P_KEYS} worldW={PARTY_W}>
      <Party evening={false} flicker={false}>
        <Ethan x={COUCH_E} y={FEET} scale={1.4} sitting facing={1} expression={now >= T.tired ? "worried" : "neutral"} leftArm={14} rightArm={14} />
        <Mark x={MARK_X} y={FEET} scale={1.3} facing={-1} expression={shrug ? "smug" : "happy"} leftArm={shrug ? 58 : 14} rightArm={shrug ? 58 : 14} />
        <Bazi now={now} x={760} facing={1} on={now >= T.question + 0.4} mood={now >= T.fair ? "happy" : "thinking"} />
      </Party>
    </SafeShot>
  );
};
const RECEIPT_X = 1110; // screen x of the unrolling receipt (between Ethan and the lamp)
const PartyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bubble = popAt(now, T.couch) * (1 - ramp(now, T.fair + 0.3, T.fair + 0.6));
  const unroll = smooth(ramp(now, T.fair + 0.6, T.fair + 1.9));
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B7} x={DOOR.x} y={FEET - 300} color="#f6d9b8" from={<BillView now={B7} />} to={<PartyView now={now} />} />
        <Speech x={1330} y={210} lines={wrap("You sat on a couch for two hours. How can you be tired?", 22)} tx={MARK_X - P_FX - 30} ty={FEET - 318 * 1.3 - 20} p={bubble} size={30} />
        <Receipt x={RECEIPT_X} top={-12} len={440 * unroll} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · the energy budget
const BUD_BG = "#fff5df";
const SIL = { x: 560, head: 330 };
const BARS = { x0: 860, w: 640 };
const METER = { x: 1000, top: 400, bot: 860 };
const BudgetView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bars = 1 - smooth(ramp(now, T.burn - 0.2, T.burn + 0.3));
  const meter = smooth(ramp(now, T.burn, T.burn + 0.5));
  const slice1 = smooth(ramp(now, T.weight, T.weight + 0.6));
  const slice2 = smooth(ramp(now, T.twenty, T.twenty + 0.8));
  const sliver = 10 + 8 * smooth(ramp(now, T.hardThink, T.hardThink + 0.8)) + (now >= T.twist ? 2 * Math.sin(now * 9) : 0);
  const meterChips = 1 - ramp(now, T.calories - 0.3, T.calories);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={860} fill={BUD_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={320} fill="#ecd9b5" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      {bars > 0.01 && (
        <g opacity={bars}>
          {/* a plain body diagram with the brain in the head */}
          <g {...O} strokeWidth={3}>
            <rect x={SIL.x - 26} y={SIL.head + 60} width={52} height={40} fill="#dbe9f7" />
            <rect x={SIL.x - 128} y={SIL.head + 110} width={46} height={250} rx={22} fill="#dbe9f7" />
            <rect x={SIL.x + 82} y={SIL.head + 110} width={46} height={250} rx={22} fill="#dbe9f7" />
            <rect x={SIL.x - 95} y={SIL.head + 90} width={190} height={300} rx={60} fill="#dbe9f7" />
            <rect x={SIL.x - 80} y={SIL.head + 360} width={60} height={240} rx={26} fill="#dbe9f7" />
            <rect x={SIL.x + 20} y={SIL.head + 360} width={60} height={240} rx={26} fill="#dbe9f7" />
            <circle cx={SIL.x} cy={SIL.head} r={76} fill="#dbe9f7" />
            <path d={`M ${SIL.x - 44} ${SIL.head - 2} Q ${SIL.x - 46} ${SIL.head - 46} ${SIL.x} ${SIL.head - 50} Q ${SIL.x + 46} ${SIL.head - 46} ${SIL.x + 44} ${SIL.head - 2} Q ${SIL.x} ${SIL.head + 14} ${SIL.x - 44} ${SIL.head - 2} Z`} fill="#f2b8c8" strokeWidth={2.4} />
          </g>
          {[
            { y: 400, t: "BODY WEIGHT", k: slice1, frac: 0.02, chip: "brain ≈ 2%", c: "#f2b8c8", at: T.weight },
            { y: 600, t: "ENERGY USED", k: slice2, frac: 0.2, chip: "brain ≈ 20%", c: PAL.orange, at: T.twenty },
          ].map((b) => (
            <g key={b.t}>
              <Txt x={BARS.x0} y={b.y - 20} t={b.t} size={30} color={PAL.navy} anchor="start" />
              <rect x={BARS.x0} y={b.y} width={BARS.w} height={60} rx={12} fill="#dbe9f7" {...O} strokeWidth={2.6} />
              {b.k > 0.01 && <rect x={BARS.x0} y={b.y} width={Math.max(10, BARS.w * b.frac) * b.k} height={60} rx={b.frac < 0.05 ? 4 : 12} fill={b.c} {...O} strokeWidth={2.6} />}
              <Chip x={BARS.x0 + Math.max(10, BARS.w * b.frac) + 120} y={b.y + 110} t={b.chip} p={popAt(now, b.at + 0.3)} size={28} fill={b.c} />
            </g>
          ))}
        </g>
      )}
      {meter > 0.01 && (
        <g opacity={meter}>
          <Brain x={600} y={FEET} scale={1.0} mood={now >= T.notReally ? "shock" : "happy"} leftArm={30} rightArm={now >= T.burn + 0.3 && now < T.notReally ? 110 : 30} />
          <g {...O}>
            <rect x={METER.x - 70} y={METER.top - 20} width={140} height={METER.bot - METER.top + 40} rx={20} fill="#5c6672" strokeWidth={3} />
            <rect x={METER.x - 46} y={METER.top} width={92} height={METER.bot - METER.top} rx={10} fill="#2d2f45" />
            <rect x={METER.x - 46} y={METER.top + 40} width={92} height={METER.bot - METER.top - 40} rx={10} fill={PAL.teal} />
            <rect x={METER.x - 46} y={METER.top + 40 - sliver} width={92} height={sliver} fill={PAL.orange} />
          </g>
          <Txt x={METER.x} y={METER.top - 40} t="POWER" size={26} color={PAL.navy} />
          <Chip x={1270} y={650} t="ALWAYS ON" p={popAt(now, T.steady) * meterChips} size={28} fill={PAL.teal} color={PAL.paper} />
          <Chip x={1310} y={METER.top + 34} t="HARD THINKING: SMALL" p={popAt(now, T.hardThink) * meterChips} size={26} fill={PAL.orange} />
        </g>
      )}
      <Receipt x={1730} top={-12} len={470} q={popAt(now, T.calories)} />
      <Chip x={1570} y={560} t="SOMETHING ELSE BUILDS UP" p={popAt(now, T.building)} size={24} />
      <Bazi now={now} x={210} facing={1} on={now >= T.twoPct + 0.3} mood={now >= T.notReally && now < T.steady ? "surprised" : now >= T.building ? "thinking" : "happy"} />
    </g>
  );
};
const BudgetScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.steady - 0.1, T.calories - 0.4, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B8} x={RECEIPT_X} y={300} color={BUD_BG} from={<PartyEndFrame now={B8} />} to={<BudgetView now={now} />} />
        <EraBadge text="2002 · ST. LOUIS" pop={win(now, T.twoPct + 0.6, T.burn - 0.3, 0.4, 0.3)} />
        <HandCaption now={now} text="not really" start={T.notReally} end={T.notReally + 0.6} hide={T.raichle - 0.1} x={760} y={300} size={60} light={false} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={940} y={40} w={1120} badge="RAICHLE & GUSNARD 2002 · PNAS" title="Brain energy use: remarkably steady" line="thinking hard adds only a little on top" accent={PAL.teal} />
          </g>
        )}
        <PersonIntro now={now} at={T.raichle} dur={3.0} src="aware/people/raichle-2014-ntnu.jpg" name="Marcus Raichle" sub="neuroscientist" credit="Photo: Per Henning/NTNU · CC BY 2.0" />
      </Svg>
    </AbsoluteFill>
  );
};
/** The party couch frame as the energy wipe starts (party + receipt fully unrolled). */
const PartyEndFrame: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <PartyView now={now} />
    <Receipt x={RECEIPT_X} top={-12} len={440} />
  </g>
);

// ================================================================ J · Wiehler 2022: hard vs easy, six hours
const WORK_BG = "#eef6f0";
const HARD = { seat: 330, desk: 610 };
const EASY = { seat: 1590, desk: 1310 };
const HardScreen: React.FC<{ readonly f: number }> = ({ f }) => (
  <g>
    {Array.from({ length: 24 }, (_, i) => {
      const on = ((i * 7 + Math.floor(f / 5) * 13) % 5) < 3;
      return <rect key={i} x={18 + (i % 6) * 40} y={22 + Math.floor(i / 6) * 34} width={30} height={22} rx={4} fill={on ? "#f2c14e" : "#3d4566"} stroke="none" />;
    })}
  </g>
);
const EasyScreen: React.FC<{ readonly f: number }> = ({ f }) => <circle cx={130 + 60 * Math.sin(f / 30)} cy={85} r={22} fill="#7fe0b0" stroke="none" />;
const Clock: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly p: number }> = ({ x, y, now, p }) => {
  if (p <= 0.01) return null;
  const a = now * 360 * 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <circle cx={0} cy={0} r={78} fill={PAL.paper} strokeWidth={4} />
      {[0, 90, 180, 270].map((d) => (
        <path key={d} transform={`rotate(${d})`} d="M 0 -66 L 0 -56" strokeWidth={4} />
      ))}
      <path transform={`rotate(${a / 12})`} d="M 0 6 L 0 -38" strokeWidth={7} />
      <path transform={`rotate(${a})`} d="M 0 8 L 0 -58" strokeWidth={4} stroke={PAL.bad} />
      <circle cx={0} cy={0} r={6} fill={INK} />
    </g>
  );
};
const WorkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const tired = now >= T.hardEasy + 1.5;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={860} fill={WORK_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={320} fill="#cfdccf" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      {/* the hard-work desk (left) and the easy-work desk (right) */}
      <Chair x={HARD.seat} facing={1} c="#5c6672" />
      <Desk x={HARD.desk} w={360} />
      <Monitor x={HARD.desk} y={FEET - 300} w={280} h={170} screen="#1f2b3a">
        <HardScreen f={f} />
      </Monitor>
      <Guest n={1} x={HARD.seat} y={FEET} scale={1.2} sitting facing={1} expression={tired ? "worried" : "neutral"} sweat={tired ? 1 : 0} leftArm={14} rightArm={14} />
      <Chair x={EASY.seat} facing={-1} c="#5c6672" />
      <Desk x={EASY.desk} w={360} />
      <Monitor x={EASY.desk} y={FEET - 300} w={280} h={170} screen="#1f2b3a">
        <EasyScreen f={f} />
      </Monitor>
      <Guest n={4} x={EASY.seat} y={FEET} scale={1.2} sitting facing={-1} expression="neutral" leftArm={14} rightArm={14} />
      <Chip x={HARD.desk} y={288} t="HARD" p={popAt(now, T.hardEasy + 0.2)} size={30} fill={PAL.orange} />
      <Chip x={EASY.desk} y={288} t="EASY" p={popAt(now, T.hardEasy + 0.7)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      <Clock x={960} y={210} now={now} p={popAt(now, T.sixHours)} />
      <Chip x={960} y={340} t="6+ HOURS" p={popAt(now, T.sixHours + 0.3)} size={30} />
      <Bazi now={now} x={960} facing={1} on={now >= T.hardEasy} mood={tired ? "thinking" : "happy"} scale={0.58} />
    </g>
  );
};
const WorkScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B9} x={1730} y={300} color={WORK_BG} from={<BudgetView now={B9} />} to={<WorkView now={now} />} />
        <EraBadge text="2022 · PARIS BRAIN INSTITUTE" pop={win(now, T.y2022 + 0.5, B10 - 0.3, 0.4, 0.3)} />
        <g opacity={1 - smooth(ramp(now, T.pessig - 0.1, T.pessig + 0.2))}>
          <NameTagPop now={now} at={T.wiehler} x={960} y={250} name="Antonius Wiehler" sub="Paris Brain Institute" />
        </g>
        <PersonIntro now={now} at={T.pessig} dur={2.7} src="aware/people/pessiglione-2023.jpg" name="Mathias Pessiglione" sub="neuroscientist" credit="Photo: Librairie Mollat · CC BY 3.0" />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K · the chemical scan: glutamate builds up
const ChemScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  // the GLU peak grows from "glutamate" and is held tall; the brain view comes in on "lateral prefrontal cortex"
  const brain = smooth(ramp(now, T.lpfc + 0.1, T.lpfc + 0.6));
  const glu = smooth(ramp(now, T.glutamate, T.glutamate + 2.5));
  const dots = ramp(now, T.lpfc + 0.4, T.lpfc + 3.4);
  // a spectrum: small peaks + the glutamate (GLU) peak that grows
  const peak = (x: number, h: number, w: number) => `L ${x - w} 200 Q ${x} ${200 - h * 2} ${x + w} 200`;
  return (
    <g>
      {brain < 0.99 && (
        <g opacity={1 - brain}>
          <path d={`M 20 200 ${peak(90, 30, 18)} ${peak(170, 50, 18)} ${peak(260, 60 + 50 * glu, 22)} ${peak(340, 26, 16)} L 400 200`} fill="none" stroke="#7fe0b0" strokeWidth={4} strokeLinejoin="round" />
          <Txt x={260} y={96 - 40 * glu} t="GLU" size={22} color="#f2c14e" />
          <Txt x={210} y={244} t="CHEMICALS" size={18} color="#9aa3ad" />
        </g>
      )}
      {brain > 0.01 && (
        <g opacity={brain}>
          <rect x={0} y={0} width={420} height={260} fill={PAL.paper} stroke="none" />
          <BrainSide x={215} y={130} s={0.42} now={now} />
          {Array.from({ length: 14 }, (_, i) => {
            const k = Math.min(1, Math.max(0, dots * 14 - i));
            if (k <= 0) return null;
            const cx = 215 - 85 + ((i * 23) % 50) - 10;
            const cy = 130 - 55 + Math.floor(i / 4) * 14 + ((i * 7) % 10);
            return <circle key={i} cx={cx} cy={lerp(cy - 40, cy, k)} r={6} fill="#f2c14e" stroke={INK} strokeWidth={1.4} opacity={k} />;
          })}
          <Txt x={110} y={244} t="← FRONT" size={18} color="#7d8796" />
        </g>
      )}
    </g>
  );
};
const ChemView: React.FC<{ readonly now: number }> = ({ now }) => (
  <ScannerRoom screen={<ChemScreen now={now} />}>
    <LyingVolunteer x={VOL_HEAD.x} y={VOL_HEAD.y} n={1} />
    <Chip x={SCAN.screen} y={FEET + 70} t="GLUTAMATE: the main “go” signal" p={popAt(now, T.glutamate) * (1 - ramp(now, T.selfControl - 0.3, T.selfControl))} size={24} fill={PAL.mustard} />
    <Chip x={900} y={1010} t="SELF-CONTROL · CAREFUL CHOICES" p={popAt(now, T.selfControl)} size={26} fill={PAL.skyLight} color={PAL.navy} />
    <Bazi now={now} x={240} facing={1} on={now >= T.chemicals} mood={now >= T.builtUp ? "surprised" : "thinking"} scale={0.56} />
  </ScannerRoom>
);
const ChemScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.builtUp - 0.1, B11 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B10} x={HARD.desk} y={400} color={SCAN_BG} from={<WorkView now={B10} />} to={<ChemView now={now} />} />
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={740} y={12} w={960} badge="WIEHLER ET AL. 2022 · CURRENT BIOLOGY" title="Hard work → glutamate ↑" line="in the lateral prefrontal cortex" accent={PAL.mustard} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ L · their choices changed: EASY NOW
const CHOICE_BG = "#f3eefc";
const EASY_DOOR = { x: 500 };
const LATER_DOOR = { x: 1330, step: 40 };
const ChoiceView: React.FC<{ readonly now: number }> = ({ now }) => {
  const w1 = walk(now, T.quick + 0.1, T.quick + 2.2, 860, 640);
  const w2 = walk(now, T.quick + 0.4, T.quick + 2.5, 1040, 800);
  const ld = FEET - 3 * LATER_DOOR.step;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={860} fill={CHOICE_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={320} fill="#d9d2ea" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      {/* EASY NOW: a wide-open, bright doorway */}
      <path d={`M ${EASY_DOOR.x - 130} ${FEET} L ${EASY_DOOR.x + 130} ${FEET} L ${EASY_DOOR.x + 260} ${FEET + 150} L ${EASY_DOOR.x - 40} ${FEET + 150} Z`} fill="#fff3c4" opacity={0.85} stroke="none" />
      <g {...O}>
        <rect x={EASY_DOOR.x - 146} y={FEET - 576} width={292} height={576} fill="#7a5236" strokeWidth={3} />
        <rect x={EASY_DOOR.x - 130} y={FEET - 560} width={260} height={560} fill="#ffe9a8" strokeWidth={3} />
        <rect x={EASY_DOOR.x - 144} y={FEET - 574} width={288} height={14} fill={PAL.wood} />
        <path d={`M ${EASY_DOOR.x - 130} ${FEET - 560} L ${EASY_DOOR.x - 190} ${FEET - 520} L ${EASY_DOOR.x - 190} ${FEET + 30} L ${EASY_DOOR.x - 130} ${FEET}`} fill="#a9744f" />
      </g>
      {/* WORTH IT LATER: three steps up to a closed door */}
      <g {...O}>
        {[0, 1, 2].map((k) => (
          <rect key={k} x={LATER_DOOR.x - 190 + k * 30} y={FEET - (k + 1) * LATER_DOOR.step} width={380 - k * 60} height={LATER_DOOR.step} fill="#b8bec7" />
        ))}
        <rect x={LATER_DOOR.x - 120} y={ld - 500} width={240} height={500} fill="#7a5236" strokeWidth={3} />
        <rect x={LATER_DOOR.x - 108} y={ld - 488} width={216} height={488} fill="#a9744f" />
        <circle cx={LATER_DOOR.x + 80} cy={ld - 240} r={10} fill={PAL.mustard} />
      </g>
      <Chip x={EASY_DOOR.x} y={240} t="EASY NOW" p={popAt(now, T.choices + 0.1)} size={34} fill={PAL.mustard} />
      <Chip x={LATER_DOOR.x} y={180} t="WORTH IT LATER" p={popAt(now, T.choices + 0.5)} size={30} fill={PAL.skyLight} color={PAL.navy} />
      <Guest n={1} x={w1.x} y={FEET} scale={1.2} facing={-1} walkPhase={w1.walkPhase} expression="worried" leftArm={14} rightArm={14} />
      <Guest n={4} x={w2.x} y={FEET} scale={1.2} facing={-1} walkPhase={w2.walkPhase} expression="neutral" leftArm={14} rightArm={14} />
      <Bazi now={now} x={1720} facing={-1} on={now >= T.choices + 0.3} mood={now >= T.oneStudy ? "thinking" : "happy"} />
    </g>
  );
};
const ChoiceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B11} x={SCAN.screen} y={300} color={CHOICE_BG} from={<ChemView now={B11} />} to={<ChoiceView now={now} />} />
        <Chip x={960} y={90} t="ONE STUDY · SMALL" p={popAt(now, T.oneStudy)} size={30} color={PAL.navy} fill={PAL.paper} />
        <HandCaption now={now} text="a real clue" start={T.clue} end={T.clueEnd} x={1030} y={560} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 8's last frame (the two doors + ONE STUDY · SMALL + "a real clue", exactly as ChoiceScene draws them): Part 9
 *  opens on it, so nothing blinks off at the join. */
export const Part8End: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ChoiceView now={now} />
    <Chip x={960} y={90} t="ONE STUDY · SMALL" p={popAt(now, T.oneStudy)} size={30} color={PAL.navy} fill={PAL.paper} />
    <HandCaption now={now} text="a real clue" start={T.clue} end={T.clueEnd} x={1030} y={560} size={60} light={false} />
  </g>
);

export const CH8_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: CritScene },
  { from: B1, to: B2, C: HubScene },
  { from: B2, to: B3, C: ThumpScene },
  { from: B3, to: B4, C: ClarkScene },
  { from: B4, to: B5, C: SkitScene },
  { from: B5, to: B6, C: SignalsScene },
  { from: B6, to: B7, C: BillScene },
  { from: B7, to: B8, C: PartyScene },
  { from: B8, to: B9, C: BudgetScene },
  { from: B9, to: B10, C: WorkScene },
  { from: B10, to: B11, C: ChemScene },
  { from: B11, to: PART8_END + 1.5, C: ChoiceScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). One heavy cue: the heartbeat at "speeds up your
// heart" (Part 7's last heavy cue was ~76 s earlier). One-off files: gurgle (skit), cash-register (the bill unrolls), footsteps.
export const CH8_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh" },
  { at: T.y2004 + 0.5, name: "swipe" },
  { at: T.critchley, name: "pop-small" },
  { at: T.tones, name: "ding" },
  { at: T.inTime, name: "click" },
  { at: T.better - 0.1, name: "pop" },
  { at: T.rai, name: "sparkle-twinkle" },
  { at: T.grey, name: "pop-small" },
  { at: T.negative, name: "swipe" },
  { at: B1 + 0.02, name: "whoosh-soft" },
  { at: T.insula, name: "click" },
  { at: T.third, name: "pop" },
  { at: T.third + 0.45, name: "pop-small" },
  { at: T.third + 0.9, name: "pop" },
  { at: T.center, name: "marker" },
  { at: B2 + 0.02, name: "whoosh" },
  { at: T.noticing + 0.2, name: "ding" },
  { at: T.noticing + 0.4, name: "pop-small" },
  { at: T.noticing + 2.4, name: "click" },
  { at: T.alarmDecides, name: "pop" },
  { at: B3 + 0.02, name: "whoosh-soft" },
  { at: T.y1986 + 0.4, name: "swipe" },
  { at: T.clark, name: "pop-small" },
  { at: T.panic - 0.1, name: "pop" },
  { at: T.feel, name: "pop-small" },
  { at: T.skipped, name: "click" },
  { at: T.danger, name: "pop" },
  { at: T.fear + 0.2, name: "pop-small" },
  { at: T.speeds, name: "heartbeat", len: 2.2 },
  { at: T.more, name: "pop-small" },
  { at: T.round, name: "swipe" },
  { at: T.feed, name: "whoosh-soft" },
  { at: T.feed + 1.0, name: "marker" },
  { at: B4 + 0.02, name: "whoosh" },
  { at: B4 + 0.35, name: "gurgle", gain: 0.5, len: 0.6 },
  ...SKIT_LINES.map((l) => ({ at: Math.max(l.start, B4 + 0.9), name: "pop-small" as const })),
  { at: (SKIT_LINES[1]?.start ?? SKIT.start) + 0.35, name: "click" },
  { at: (SKIT_LINES[1]?.start ?? SKIT.start) + 0.6, name: "ding" },
  { at: B5 + 0.02, name: "whoosh-soft" },
  { at: T.trap, name: "pop" },
  { at: T.sends + 0.2, name: "sparkle-twinkle" },
  { at: T.gurgle, name: "click" },
  { at: T.skipped2, name: "pop-small" },
  { at: T.warm, name: "click" },
  { at: T.gateOpen, name: "swipe" },
  { at: T.oldSettings, name: "swipe" },
  { at: T.flagged, name: "pop" },
  { at: T.flagged + 0.6, name: "click" },
  { at: T.flagged + 1.2, name: "pop" },
  { at: T.flagged + 1.8, name: "click" },
  { at: B6 + 0.02, name: "whoosh" },
  { at: T.night, name: "clock-tick" },
  { at: T.crowded - 0.2, name: "marker" },
  { at: T.dayNot, name: "swipe" },
  { at: T.bill, name: "ding" },
  { at: B7 + 0.02, name: "whoosh-soft" },
  { at: T.couch, name: "pop" },
  { at: T.lookBill, name: "cash-register", gain: 0.5 },
  { at: B8 + 0.02, name: "whoosh" },
  { at: T.twoPct + 0.6, name: "swipe" },
  { at: T.weight, name: "pop-small" },
  { at: T.twenty, name: "pop" },
  { at: T.burn, name: "whoosh-soft" },
  { at: T.notReally, name: "click" },
  { at: T.raichle, name: "camera-shutter" },
  { at: T.steady - 0.1, name: "pop" },
  { at: T.hardThink, name: "pop-small" },
  { at: T.calories, name: "pop" },
  { at: T.building, name: "swipe" },
  { at: B9 + 0.02, name: "whoosh" },
  { at: T.y2022 + 0.5, name: "swipe" },
  { at: T.wiehler, name: "pop-small" },
  { at: T.pessig, name: "camera-shutter" },
  { at: T.sixHours, name: "clock-tick" },
  { at: T.hardEasy + 0.2, name: "click" },
  { at: B10 + 0.02, name: "whoosh-soft" },
  { at: T.chemicals, name: "ding" },
  { at: T.glutamate, name: "pop-small" },
  { at: T.builtUp - 0.1, name: "pop" },
  { at: T.lpfc + 0.4, name: "sparkle-twinkle" },
  { at: T.selfControl, name: "swipe" },
  { at: B11 + 0.02, name: "whoosh" },
  { at: T.choices + 0.1, name: "pop-small" },
  { at: T.quick + 0.2, name: "footsteps", gain: 0.5, len: 1.8 },
  { at: T.oneStudy, name: "pop" },
  { at: T.clue, name: "ding" },
];
