// Story 08 · Part 2: Ch 1 continued, "Here's how you test it in a lab" → "…Sarah really was having an awful night."
// (PART1_END 174.36 → PART2_END 355.55). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 90–151).
//  A  LAB (2003 · Harvard): Wipe in from Part 1's mail room. Flow S2 still (empty computer room) on the wall screen; two
//     volunteers in headphones; a "bim ⚡ baf ⚡ lup" tape; the bursts turn gold = CLUE; MOST PEOPLE → SLOW vs LOW LATENT
//     INHIBITION → FAST ✓.
//  B  CARSON CARD: the study card; three framed Flow stills (novel / invention / gallery); a ≈ 7× bar chart.
//  C  IDEA ROOM (wide 2600): dots link into a constellation + a bulb over Ethan → glide to a balance: LOW LI + HIGH IQ vs
//     NO ROOM TO SORT (a heap of noise on a small Ethan). Bazi presents.
//  D  TWO BUILDINGS: MOST BRAINS (shredder running, Brain in a hammock) vs ETHAN'S BRAIN (shredder sputtering, envelopes
//     climb the stairs, sticky notes, "What does this mean?!"). Bazi between them.
//  E  PARTY (wide 4400): the late answer (buffering wheel), "distant? bored?", the answer waiting in a QUEUE; 1953 · Colin
//     Cherry (name card: no free photo) + "the cocktail party effect"; Mark hears one voice, Ethan hears all three; faces:
//     Sarah close-up (jaw / eyes / shoulders / voice); grey clouds over half the room.
//  F  HALLWAY CORNER: the whisper, "Stop overthinking.", doubt, 2 DAYS LATER + Sarah's text.
// Facts (review.md): Carson, Peterson & Higgins 2003 (182 students; achievers ≈ 7× more likely low LI than high; low LI +
// high IQ → more creative achievement); Cherry 1953 (JASA 25). Party lines are illustrative, not facts.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { BOARD_BG, MailRoomView, PART1_END } from "../part1/ch1";
import { Chip, DataBubble, NameTagPop, Speech, Svg, win } from "../lib/bits";
import { Brain, Ethan, Guest, Kevin, Mark, PAL, Sarah } from "../lib/cast";
import { MaskedClip } from "../lib/clip";
import { HostLive } from "../lib/host";
import { Bowl, Desk, FEET, Headphones, Monitor, PARTY_W, Party, Phone } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, walk } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const frac = (v: number) => v - Math.floor(v);
const headY = (s: number) => FEET - 318 * s;
const seatHeadY = (s: number) => FEET - 248 * s;

export const PART2_START = PART1_END;
const A0 = PART2_START;
const T = {
  lab: at("Here's how you test it in a lab", A0),
  volunteers: at("Volunteers listen", A0),
  syll: at("nonsense syllables", A0),
  noise: at("bursts of noise mixed in", A0),
  told: at("they're told to pay attention", A0),
  later: at("Later, the rules change", A0),
  clue: at("the clue to the answer", A0),
  most: at("Most people are slow", A0),
  slow: at("slow to spot it", A0),
  lowLi: at("People with low latent inhibition catch on faster", A0),
  faster: at("catch on faster", A0),
  strange: at("And this is the strange part", A0),
  tested: at("She also tested a small group", A0),
  achievers: at("serious creative achievers", A0),
  novel: at("A published novel", A0),
  patent: at("A patented invention", A0),
  gallery: at("A gallery show", A0),
  seven: at("about seven times more likely", A0),
  sevenEnd: endOf("seven times more likely", A0),
  gateOpen: at("When the gate is open, you notice", A0),
  notice: at("you notice things other people never see", A0),
  connect: at("And sometimes, you connect them", A0),
  butOnly: at("But it only worked out well", A0),
  sharp: at("a sharp mind", A0),
  iq: at("plus a high IQ", A0),
  achieve: at("more creative achievement", A0),
  without: at("Without the room to sort it all", A0),
  justNoise: at("is just noise", A0),
  exhausting: at("And noise is exhausting", A0),
  exhaustingEnd: endOf("And noise is exhausting", A0),
  mail: at("Think of it like a mail room", A0),
  most2: at("In most brains, a machine", A0),
  shreds: at("shreds the junk mail", A0),
  ethanBrain: at("In Ethan's brain, the shredder", A0),
  barely: at("barely running", A0),
  cough: at("So every cough", A0),
  glance: at("every glance", A0),
  posture: at("shift in someone's posture", A0),
  sticky: at("with a sticky note", A0),
  whatMean: at("What does this mean", A0),
  explains: at("Which explains one of the most", A0),
  asks: at("Someone asks Ethan a simple question", A0),
  halfSec: at("half a second late", A0),
  distant: at("You seem kind of distant tonight", A0),
  bored: at("Are you bored", A0),
  isnt: at("He isn't bored", A0),
  opposite: at("He's the opposite", A0),
  present: at("He's so present", A0),
  queue: at("waiting in a queue", A0),
  y1953: at("In 1953, the British scientist", A0),
  cherry: at("Colin Cherry", A0),
  cocktail: at("The cocktail party effect", A0),
  cocktailEnd: endOf("The cocktail party effect", A0),
  follow: at("You can follow one voice", A0),
  murmur: at("blur into a murmur", A0),
  gateStays: at("When the gate stays open", A0),
  arguing: at("One table is arguing", A0),
  dessert: at("Another is ordering dessert", A0),
  promotion: at("telling you about her promotion", A0),
  allThree: at("you're hearing all three", A0),
  notJust: at("And it's not just sound", A0),
  faces: at("Faces get the same treatment", A0),
  jaw: at("A jaw that tightens", A0),
  shoulders: at("Shoulders that creep up", A0),
  voice: at("A voice that goes slightly higher", A0),
  strongFilter: at("To a friend with a strong filter", A0),
  toYou: at("To you, the room is full", A0),
  trap: at("And that leads to a trap", A0),
  whisper: at("You lean over and whisper", A0),
  tense: at("Did you see how tense Sarah", A0),
  friendSays: at("And your friend says", A0),
  fine: at("She's fine", A0),
  doubt: at("So you doubt yourself", A0),
  twoDays: at("Until two days later", A0),
  awful: at("really was having an awful night", A0),
  awfulEnd: endOf("really was having an awful night", A0),
  moments: at("Moments like that teach", A0),
};
export const PART2_END = (T.awfulEnd + T.moments) / 2;

// Scene windows (each boundary in a sentence pause)
const B1 = T.strange - 0.3; // Carson card
const B2 = T.gateOpen - 0.3; // idea room
const B3 = T.mail - 0.3; // two buildings
const B4 = T.explains - 0.3; // party
const B5 = T.trap - 0.3; // hallway corner

/** Colour wipe between two scenes: a disc fills the frame from (x, y) (0.4 s), then shrinks away onto the next (0.5 s). */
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

// ================================================================ A · the 2003 listening test
const LAB_BG = "#e6eefb";
const DESK_L = 560;
const DESK_R = 1360;
const VOL_A = 240;
const VOL_B = 1680;
const S_VOL = 1.3;
const SCREEN = { x: 960, y: 205, w: 420, h: 236 };
const TAPE = ["bim", "bolt", "baf", "bolt", "lup"] as const;
const tapeX = (i: number) => 960 + (i - 2) * 92;
const TAPE_Y = 440;

const Bolt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly gold: number; readonly grey?: boolean }> = ({ x, y, s = 1, gold, grey }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M 4 -22 L -12 4 L -1 4 L -6 22 L 12 -6 L 1 -6 Z"
    fill={grey ? "#b8bec7" : gold > 0.5 ? "#f2c14e" : "#9aa3ad"}
    {...O}
    strokeWidth={2 / s}
  />
);
/** One volunteer's monitor: shapes, then the burst icon (grey + "?" for A, gold + ✓ for B). Local 0..260 × 0..170. */
const ScreenUI: React.FC<{ readonly now: number; readonly side: "A" | "B" }> = ({ now, side }) => {
  const clue = now >= T.clue;
  const judged = side === "A" ? now >= T.slow : now >= T.faster;
  return (
    <g>
      {!clue ? (
        <g {...O}>
          <rect x={44} y={52} width={60} height={60} fill={PAL.sky} />
          <circle cx={192} cy={82} r={32} fill={PAL.mustard} />
        </g>
      ) : (
        <g>
          <Bolt x={92} y={85} s={2} gold={side === "B" ? 1 : 0} grey={side === "A" && judged} />
          {judged && side === "A" && <Txt x={186} y={104} t="?" size={60} color="#7d8796" />}
          {judged && side === "B" && (
            <g>
              <circle cx={186} cy={85} r={30} fill={PAL.blue} {...O} />
              <path d="M 172 85 L 183 97 L 202 72" fill="none" stroke={PAL.paper} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
const Stool: React.FC<{ readonly x: number }> = ({ x }) => (
  <g {...O}>
    <rect x={x - 22} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x + 8} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x - 70} y={FEET - 196} width={140} height={20} rx={8} fill="#5c6672" />
  </g>
);
/** Little sound arcs from an ear cup (dir 1 = to the right). */
const EarWaves: React.FC<{ readonly x: number; readonly y: number; readonly dir: 1 | -1; readonly now: number; readonly on: number }> = ({ x, y, dir, now, on }) =>
  on > 0.01 ? (
    <g opacity={on}>
      {[0, 1, 2].map((k) => {
        const r = 16 + ((now * 40 + k * 14) % 42);
        return (
          <path
            key={k}
            d={`M ${x + dir * r * 0.5} ${y - r * 0.85} Q ${x + dir * r * 1.1} ${y} ${x + dir * r * 0.5} ${y + r * 0.85}`}
            fill="none"
            stroke={PAL.teal}
            strokeWidth={4}
            strokeLinecap="round"
            opacity={1 - (r - 16) / 46}
          />
        );
      })}
    </g>
  ) : null;

const LabView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hearing = win(now, T.volunteers, B1, 0.4, 0.2);
  const gold = smooth(ramp(now, T.clue - 0.1, T.clue + 0.4));
  const hy = seatHeadY(S_VOL);
  return (
    <g>
      <rect x={-80} y={-80} width={2080} height={860} fill={LAB_BG} stroke="none" />
      <rect x={-80} y={780} width={2080} height={380} fill="#c9ced8" stroke="none" />
      <path d="M -80 780 L 2000 780" {...O} />
      {/* the real-looking room on the wall screen (Flow still) */}
      <MaskedClip now={now} at={A0} shape={{ kind: "rect", ...SCREEN, rx: 10 }} src="aware/flow/flow2-s2-computer-room-CLEAN.png" zoom={1.04} />
      {[DESK_L, DESK_R].map((dx, i) => (
        <g key={dx}>
          <Desk x={dx} w={380} />
          <Monitor x={dx} y={FEET - 300} w={260} h={170} screen={PAL.paper}>
            <ScreenUI now={now} side={i === 0 ? "A" : "B"} />
          </Monitor>
        </g>
      ))}
      <Stool x={VOL_A} />
      <Stool x={VOL_B} />
      <Guest n={1} x={VOL_A} y={FEET} scale={S_VOL} sitting facing={1} expression={now >= T.slow ? "worried" : "neutral"} leftArm={14} rightArm={30} />
      <Guest n={4} x={VOL_B} y={FEET} scale={S_VOL} sitting facing={-1} expression={now >= T.faster ? "happy" : "neutral"} leftArm={30} rightArm={14} />
      <Headphones hx={VOL_A} hy={hy} r={44 * S_VOL} />
      <Headphones hx={VOL_B} hy={hy} r={44 * S_VOL} />
      <EarWaves x={VOL_A + 74} y={hy} dir={1} now={now} on={hearing} />
      <EarWaves x={VOL_B - 74} y={hy} dir={-1} now={now} on={hearing} />
      {/* the recording: syllables with noise bursts between them */}
      {TAPE.map((k, i) => {
        const p = popAt(now, (k === "bolt" ? T.noise : T.syll) + i * 0.18) * (1 - smooth(ramp(now, B1 - 0.6, B1 - 0.2)));
        if (p <= 0.01) return null;
        const x = tapeX(i);
        return (
          <g key={i} transform={`translate(${x} ${TAPE_Y}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
            <rect x={-40} y={-28} width={80} height={56} rx={14} fill={k === "bolt" && gold > 0.5 ? "#fff3c4" : PAL.paper} {...O} strokeWidth={2.4} />
            {k === "bolt" ? <Bolt x={0} y={0} gold={gold} /> : <Txt x={0} y={10} t={`${k}…`} size={26} font={HAND_FONT} color={PAL.navy} />}
          </g>
        );
      })}
      <Chip x={960} y={TAPE_Y + 76} t="THE CLUE!" p={popAt(now, T.clue + 0.2) * (1 - smooth(ramp(now, B1 - 0.6, B1 - 0.2)))} size={28} fill={PAL.mustard} />
      {/* Bazi in the middle of the lab, under the tape: points at the slow screen, then the fast one */}
      <HostLive
        now={now}
        x={960}
        y={FEET}
        scale={0.5}
        facing={now >= T.lowLi ? 1 : -1}
        pose={now >= T.most ? "free" : "hips"}
        rightArm={128}
        leftArm={30}
        pointer={now >= T.most ? "point" : "none"}
        mood={now >= T.faster ? "happy" : now >= T.slow ? "thinking" : "happy"}
        opacity={smooth(ramp(now, A0 + 0.9, A0 + 1.4))}
      />
      {/* who spots it */}
      <Chip x={VOL_A + 20} y={430} t="MOST PEOPLE" p={popAt(now, T.most)} size={26} />
      <Chip x={VOL_A + 20} y={364} t="SLOW…" p={popAt(now, T.slow)} size={26} color={PAL.blue} />
      <Chip x={1690} y={430} t="LOW LATENT INHIBITION" p={popAt(now, T.lowLi)} size={22} fill={PAL.mustard} />
      <Chip x={1690} y={364} t="FAST" p={popAt(now, T.faster)} size={26} tick />
    </g>
  );
};
const LabScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={A0} x={1320} y={620} color={LAB_BG} from={
            <g>
              <MailRoomView now={A0} />
              {/* Part 1's last frame keeps this label on screen (same place / size as part1 MailScene) */}
              <Chip x={700} y={1010} t="LOW LATENT INHIBITION" p={1} size={34} fill={PAL.mustard} color={PAL.navy} />
            </g>
          } to={<LabView now={now} />} />
        {now >= A0 + 0.9 && <EraBadge text="2003 · HARVARD LAB" pop={popAt(now, T.lab)} />}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Carson's surprise: the creative achievers
const FRAMES = [
  { x: 560, src: "aware/flow/flow2-s3-typewriter-CLEAN.png", label: "A PUBLISHED NOVEL", t: T.novel },
  { x: 1040, src: "aware/flow/flow2-s4-gear-sketch-CLEAN.png", label: "A PATENTED INVENTION", t: T.patent },
  { x: 1520, src: "aware/flow/flow2-s5-painter-CLEAN.png", label: "A GALLERY SHOW", t: T.gallery },
] as const;
const BAR = { base: 900, low: 340, high: 50, xLow: 780, xHigh: 1140, w: 180 };
const CardView: React.FC<{ readonly now: number }> = ({ now }) => {
  const framesOut = 1 - smooth(ramp(now, T.seven - 0.3, T.seven + 0.2));
  const grow = smooth(ramp(now, T.seven + 0.2, T.seven + 1.6));
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={BOARD_BG} stroke="none" />
      <g opacity={smooth(ramp(now, B1 + 0.9, B1 + 1.3))} transform={`translate(0 ${(1 - smooth(ramp(now, B1 + 0.9, B1 + 1.3))) * 40})`}>
        <LabCard x={960} y={80} w={1100} badge="HARVARD · 2003 · J. PERS. SOC. PSYCHOL." title="Carson, Peterson & Higgins" line="182 students" accent={PAL.teal} />
      </g>
      <Chip x={960} y={402} t={now < T.seven ? "SERIOUS CREATIVE ACHIEVERS" : "AMONG THE CREATIVE ACHIEVERS"} p={popAt(now, T.achievers)} size={28} color={PAL.navy} />
      {/* their work: three framed Flow stills */}
      <g opacity={framesOut}>
        {FRAMES.map((f) => {
          const p = popAt(now, f.t);
          return (
            <g key={f.label}>
              <MaskedClip now={now} at={f.t} shape={{ kind: "rect", x: f.x, y: 600, w: 400, h: 225, rx: 8 }} src={f.src} p={Math.min(1, p)} caption={false} rim={PAL.wood} />
              <Chip x={f.x} y={772} t={f.label} p={popAt(now, f.t + 0.25)} size={26} />
            </g>
          );
        })}
        {now >= T.novel && (
          <g opacity={smooth(ramp(now, T.novel, T.novel + 0.4))}>
            <rect x={1410} y={846} width={220} height={30} rx={8} fill={INK} opacity={0.55} stroke="none" />
            <Txt x={1520} y={867} t="Illustration · AI images" size={16} color={PAL.paper} />
          </g>
        )}
      </g>
      {/* about seven times more likely: low LI vs high LI among the achievers */}
      {grow > 0.01 && (
        <g opacity={Math.min(1, grow * 2)}>
          <path d={`M 620 ${BAR.base} L 1300 ${BAR.base}`} {...O} strokeWidth={3} />
          <rect x={BAR.xLow - BAR.w / 2} y={BAR.base - BAR.low * grow} width={BAR.w} height={BAR.low * grow} rx={8} fill={PAL.orange} {...O} />
          <rect x={BAR.xHigh - BAR.w / 2} y={BAR.base - BAR.high * grow} width={BAR.w} height={BAR.high * grow} rx={8} fill={PAL.blue} {...O} />
          <Txt x={BAR.xLow} y={BAR.base + 50} t="LOW LI" size={32} color={PAL.navy} />
          <Txt x={BAR.xHigh} y={BAR.base + 50} t="HIGH LI" size={32} color={PAL.navy} />
          <Txt x={BAR.xLow} y={BAR.base - BAR.low * grow - 24} t="≈ 7×" size={48} color={PAL.orange} />
        </g>
      )}
      <HostLive
        now={now}
        x={190}
        y={1000}
        scale={0.6}
        facing={1}
        pose={now >= T.tested ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.tested ? 100 : 30}
        pointer="up"
        mood={now >= T.seven ? "surprised" : "happy"}
        opacity={smooth(ramp(now, B1 + 0.9, B1 + 1.4))}
      />
      <HandCaption now={now} text="7 times more likely" start={T.seven + 0.4} end={T.sevenEnd} x={1560} y={660} size={58} light={false} />
    </g>
  );
};
const CardScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={DESK_R} y={430} color={BOARD_BG} from={<LabView now={B1} />} to={<CardView now={now} />} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the idea room: constellation → balance
const IDEA_W = 2600;
const IDEA_BG = "#fff1dc";
const I_KEYS: CamKey[] = [
  [B2, 1.0, 960, 540],
  [T.butOnly - 0.1, 1.0, 960, 540],
  [T.butOnly + 1.5, 1.0, 1720, 540],
  [B3 + 2, 1.0, 1720, 540],
];
const ETHAN_I = 420;
const STARS = [
  [700, 260], [820, 190], [960, 240], [1080, 180], [1150, 320], [1020, 380], [880, 420], [740, 470], [960, 520], [1110, 500], [640, 360], [830, 310],
] as const;
const LINKS = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 2], [5, 9], [9, 8], [8, 6], [6, 11], [11, 0], [6, 7], [7, 10], [10, 0]] as const;
const BAL = { x: 1950, y: 330, half: 300, chain: 270 };
const IdeaBulb: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
      <circle cx={0} cy={0} r={58} fill="#fff3b0" opacity={0.6} stroke="none" />
      <circle cx={0} cy={0} r={30} fill="#ffe58a" {...O} />
      <rect x={-13} y={26} width={26} height={18} rx={4} fill="#8d949c" {...O} />
    </g>
  ) : null;
const IdeaView: React.FC<{ readonly now: number }> = ({ now }) => {
  const dots = smooth(ramp(now, T.gateOpen, T.gateOpen + 1.0));
  const glow = smooth(ramp(now, T.notice, T.notice + 0.6));
  const link = smooth(ramp(now, T.connect, T.connect + 1.4));
  const tilt = 7 * smooth(ramp(now, T.without + 0.4, T.without + 1.6)); // the heap makes the right pan heavier
  const tr = (tilt * Math.PI) / 180;
  const endL = { x: BAL.x - BAL.half * Math.cos(tr), y: BAL.y - BAL.half * Math.sin(tr) };
  const endR = { x: BAL.x + BAL.half * Math.cos(tr), y: BAL.y + BAL.half * Math.sin(tr) };
  const panL = { x: endL.x, y: endL.y + BAL.chain };
  const panR = { x: endR.x, y: endR.y + BAL.chain };
  const heap = smooth(ramp(now, T.without, T.without + 1.4));
  const f = useCurrentFrame();
  return (
    <g>
      <rect x={-80} y={-80} width={IDEA_W + 160} height={860} fill={IDEA_BG} stroke="none" />
      <rect x={-80} y={780} width={IDEA_W + 160} height={380} fill="#e8c9a0" stroke="none" />
      <path d={`M -80 780 L ${IDEA_W + 80} 780`} {...O} />
      {/* left: Ethan and the loose dots that link into an idea */}
      <Ethan x={ETHAN_I} y={FEET} scale={1.4} facing={1} expression={link > 0.5 ? "happy" : "neutral"} leftArm={14} rightArm={link > 0.5 ? 120 : 20} />
      {link > 0.01 &&
        LINKS.map(([a, b], i) => {
          const k = Math.min(1, Math.max(0, link * LINKS.length - i));
          if (k <= 0) return null;
          const [x1, y1] = STARS[a];
          const [x2, y2] = STARS[b];
          return <path key={i} d={`M ${x1} ${y1} L ${lerp(x1, x2, k)} ${lerp(y1, y2, k)}`} stroke="#e9b949" strokeWidth={5} strokeLinecap="round" />;
        })}
      {STARS.map(([x, y], i) => {
        const p = Math.min(1, Math.max(0, dots * 1.6 - i * 0.05));
        if (p <= 0.01) return null;
        return (
          <g key={i} opacity={p}>
            {glow > 0.01 && <circle cx={x} cy={y} r={22} fill="#fff3b0" opacity={0.7 * glow * (0.7 + 0.3 * Math.sin(now * 5 + i))} stroke="none" />}
            <circle cx={x} cy={y} r={11} fill={link > 0.3 ? "#f2c14e" : ["#ffd27a", PAL.skyLight, "#ffb7a0"][i % 3]} stroke={INK} strokeWidth={1.6} />
          </g>
        );
      })}
      <IdeaBulb x={ETHAN_I} y={300} p={popAt(now, T.connect + 0.7)} />
      {/* right: the balance */}
      <g {...O}>
        <path d={`M ${BAL.x - 120} ${FEET} L ${BAL.x + 120} ${FEET} L ${BAL.x + 60} ${FEET - 40} L ${BAL.x - 60} ${FEET - 40} Z`} fill={PAL.woodDark} />
        <rect x={BAL.x - 12} y={BAL.y} width={24} height={FEET - 40 - BAL.y} fill={PAL.wood} />
        <path d={`M ${endL.x} ${endL.y} L ${endR.x} ${endR.y}`} stroke={INK} strokeWidth={18} />
        <path d={`M ${endL.x} ${endL.y} L ${endR.x} ${endR.y}`} stroke={PAL.mustard} strokeWidth={13} />
        <circle cx={BAL.x} cy={BAL.y} r={18} fill={PAL.woodDark} />
        {[
          [endL, panL],
          [endR, panR],
        ].map(([e, p], i) => (
          <g key={i}>
            <path d={`M ${e.x} ${e.y} L ${p.x - 110} ${p.y} M ${e.x} ${e.y} L ${p.x + 110} ${p.y}`} strokeWidth={2.4} fill="none" />
            <path d={`M ${p.x - 140} ${p.y} Q ${p.x} ${p.y + 70} ${p.x + 140} ${p.y} Z`} fill="#c0c6cf" />
          </g>
        ))}
      </g>
      {/* left pan: a sharp mind sorting the flood into an idea */}
      {now >= T.sharp - 0.2 && (
        <g opacity={smooth(ramp(now, T.sharp - 0.2, T.sharp + 0.3))}>
          {[[-60, -40], [-20, -80], [30, -50], [70, -90], [0, -20]].map(([dx, dy], i, arr) => (
            <g key={i}>
              {i > 0 && <path d={`M ${panL.x + arr[i - 1][0]} ${panL.y + arr[i - 1][1]} L ${panL.x + dx} ${panL.y + dy}`} stroke="#e9b949" strokeWidth={4} />}
              <circle cx={panL.x + dx} cy={panL.y + dy} r={10} fill="#f2c14e" stroke={INK} strokeWidth={1.6} />
            </g>
          ))}
        </g>
      )}
      <Chip x={panL.x} y={panL.y + 100} t="LOW LI + HIGH IQ" p={popAt(now, T.iq)} size={28} fill={PAL.mustard} />
      <Chip x={panL.x} y={panL.y - 170} t="MORE CREATIVE ACHIEVEMENT" p={popAt(now, T.achieve)} size={24} />
      {/* right pan: the same flood with no room to sort it: a heap of grey noise on a small Ethan */}
      {heap > 0.01 && (
        <g>
          <Ethan x={panR.x} y={panR.y + 10} scale={0.5} facing={-1} expression="worried" sweat={now >= T.exhausting ? 1 : 0.5} leftArm={120} rightArm={120} />
          {Array.from({ length: 26 }, (_, i) => {
            const fall = Math.min(1, Math.max(0, heap * 1.5 - (i % 9) * 0.06));
            const tx = panR.x + ((i * 37) % 200) - 100;
            const ty = panR.y - 175 - Math.floor(i / 9) * 18 - ((i * 13) % 14);
            const jig = Math.sin(f / 5 + i) * 1.5;
            return <circle key={i} cx={tx + jig} cy={lerp(ty - 220, ty, fall)} r={11} fill="#b8bec7" stroke={INK} strokeWidth={1.6} opacity={fall > 0 ? 1 : 0} />;
          })}
        </g>
      )}
      <Chip x={panR.x} y={panR.y + 100} t="NO ROOM TO SORT IT" p={popAt(now, T.justNoise)} size={28} color="#5c6672" fill="#d9dde3" />
      <HostLive
        now={now}
        x={2500}
        y={FEET}
        scale={0.68}
        facing={1}
        pose={now >= T.iq ? "free" : "hips"}
        leftArm={now >= T.iq ? 95 : 30}
        rightArm={28}
        pointer="up"
        mood={now >= T.exhausting ? "worried" : "happy"}
      />
    </g>
  );
};
const IdeaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B2}
          x={BAR.xLow}
          y={600}
          color={IDEA_BG}
          from={<CardView now={B2} />}
          to={
            <SafeShot now={now} keys={I_KEYS} worldW={IDEA_W}>
              <IdeaView now={now} />
            </SafeShot>
          }
        />
        <HandCaption now={now} text="noise is exhausting" start={T.exhausting} end={T.exhaustingEnd} x={1240} y={190} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · two buildings: most brains vs Ethan's
const SKY = "#d7eef8";
const BLD = [
  { x0: 120, label: "MOST BRAINS", ethan: false },
  { x0: 1040, label: "ETHAN'S BRAIN", ethan: true },
] as const;
const BW = 760;
const FLOOR_Y = 560;
const BELT_Y = FEET - 120;
const D_KEYS: CamKey[] = [
  [B3, 1.0, 960, 540],
  [T.ethanBrain - 0.1, 1.0, 960, 540],
  [T.ethanBrain + 1.0, 1.32, 1420, 560],
  [T.cough - 0.1, 1.32, 1420, 560],
  [T.cough + 0.9, 1.55, 1420, 420],
  [B4 + 2, 1.55, 1420, 420],
];
const Envelope: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...O}>
    <rect x={-26} y={-17} width={52} height={34} rx={3} fill={PAL.paper} />
    <path d="M -26 -17 L 0 3 L 26 -17" fill="none" />
  </g>
);
const Sticky: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly rot?: number; readonly w?: number; readonly size?: number }> = ({ x, y, t, p, rot = -4, w = 150, size = 30 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2} y={-46} width={w} height={92} fill="#fde68a" {...O} />
      <Txt x={0} y={10} t={t} size={size} font={HAND_FONT} color={PAL.navy} />
    </g>
  ) : null;
/** Route of an envelope in a building (u 0–1). Most brains: belt → shredder. Ethan's: belt → over the idle shredder →
 *  up the stairs → onto the desk upstairs. */
const envAt = (x0: number, ethan: boolean, u: number) => {
  if (!ethan || u < 0.45) {
    const k = ethan ? u / 0.45 : u;
    return { x: x0 + 70 + k * 380, y: BELT_Y - 24, gone: !ethan && u > 0.97 };
  }
  if (u < 0.6) {
    const k = (u - 0.45) / 0.15;
    return { x: x0 + 450 + k * 200, y: BELT_Y - 24 - Math.sin(k * Math.PI) * 170, gone: false };
  }
  if (u < 0.82) {
    const k = (u - 0.6) / 0.22;
    return { x: x0 + 650 + k * 40, y: lerp(BELT_Y - 24, FLOOR_Y - 30, k), gone: false };
  }
  const k = (u - 0.82) / 0.18;
  return { x: x0 + 690 - k * 300, y: FLOOR_Y - 30 - Math.sin(k * Math.PI) * 30 - k * 90, gone: false };
};
const Building: React.FC<{ readonly now: number; readonly x0: number; readonly label: string; readonly ethan: boolean }> = ({ now, x0, label, ethan }) => {
  const f = useCurrentFrame();
  const t = f / 30;
  const shred = { x: x0 + 520, w: 150 };
  const pile = ethan ? Math.min(14, Math.max(0, Math.floor((now - T.ethanBrain) * 2.2))) : 0;
  return (
    <g>
      <g {...O}>
        <path d={`M ${x0 - 30} 230 L ${x0 + BW / 2} 120 L ${x0 + BW + 30} 230 Z`} fill="#c97b6a" />
        <rect x={x0} y={230} width={BW} height={FEET - 230} fill="#ffe1ef" />
        <rect x={x0} y={FLOOR_Y + 20} width={BW} height={FEET - FLOOR_Y - 20} fill="#f9d0e2" />
        <rect x={x0} y={FLOOR_Y} width={BW} height={20} fill="#e59bbd" />
        {/* basement: belt + shredder */}
        <rect x={x0 + 50} y={BELT_Y} width={410} height={26} rx={13} fill="#9aa3ad" />
        {[0, 1, 2, 3, 4].map((k) => (
          <circle key={k} cx={x0 + 74 + k * 90} cy={BELT_Y + 13} r={8} fill="#5c6672" />
        ))}
        <rect x={shred.x - shred.w / 2} y={FEET - 250} width={shred.w} height={250} rx={12} fill="#8d949c" />
        <rect x={shred.x - shred.w / 2 + 16} y={FEET - 238} width={shred.w - 32} height={16} rx={5} fill="#2d2f45" />
        <circle cx={shred.x} cy={FEET - 180} r={12} fill={ethan ? (Math.floor(t * 2) % 3 === 0 ? "#f2c14e" : "#5c6672") : "#7fbf6a"} />
      </g>
      {!ethan &&
        [0, 1, 2, 3].map((k) => (
          <path key={k} d={`M ${shred.x - 36 + k * 24} ${FEET - 150 + ((t * 120 + k * 17) % 60)} l 0 34`} stroke={PAL.paper} strokeWidth={5} strokeLinecap="round" />
        ))}
      {ethan && Math.floor(t * 2) % 3 === 0 && <circle cx={shred.x + 50} cy={FEET - 270 - ((t * 60) % 20)} r={12} fill="#d9dde3" opacity={0.8} stroke="none" />}
      {ethan && (
        <g {...O}>
          {Array.from({ length: 7 }, (_, k) => (
            <path key={k} d={`M ${x0 + 640 + k * 14} ${FEET - k * 50} L ${x0 + 654 + k * 14} ${FEET - k * 50} L ${x0 + 654 + k * 14} ${FEET - (k + 1) * 50}`} fill="none" />
          ))}
        </g>
      )}
      {/* envelopes on the move */}
      {Array.from({ length: 6 }, (_, k) => {
        const u = frac(t * (ethan ? 0.16 : 0.22) + k / 6);
        const p = envAt(x0, ethan, u);
        if (p.gone) return null;
        return <Envelope key={k} x={p.x} y={p.y} s={0.9} rot={ethan && u > 0.45 ? -10 : 0} />;
      })}
      {/* upstairs */}
      {!ethan ? (
        <g>
          <g {...O}>
            <rect x={x0 + 150} y={300} width={16} height={FLOOR_Y - 300} fill={PAL.woodDark} />
            <rect x={x0 + 590} y={300} width={16} height={FLOOR_Y - 300} fill={PAL.woodDark} />
            <path d={`M ${x0 + 166} 340 Q ${x0 + 378} 520 ${x0 + 590} 340 Q ${x0 + 378} 470 ${x0 + 166} 340 Z`} fill={PAL.teal} />
          </g>
          <Brain x={x0 + 378} y={468} scale={0.42} mood="happy" leftArm={150} rightArm={150} />
        </g>
      ) : (
        <g>
          <g {...O}>
            <rect x={x0 + 160} y={FLOOR_Y - 120} width={320} height={18} rx={5} fill={PAL.wood} />
            <rect x={x0 + 180} y={FLOOR_Y - 102} width={14} height={102} fill={PAL.woodDark} />
            <rect x={x0 + 446} y={FLOOR_Y - 102} width={14} height={102} fill={PAL.woodDark} />
          </g>
          {Array.from({ length: pile }, (_, k) => (
            <Envelope key={k} x={x0 + 230 + (k % 5) * 44} y={FLOOR_Y - 138 - Math.floor(k / 5) * 22} s={0.75} rot={(k * 23) % 14 - 7} />
          ))}
          <Brain x={x0 + 560} y={FLOOR_Y} scale={0.5} mood={now >= T.cough ? "worried" : "neutral"} leftArm={now >= T.cough ? 130 : 30} rightArm={now >= T.glance ? 130 : 30} />
          <Sticky x={x0 + 150} y={300} t="COUGH?" p={popAt(now, T.cough + 0.2)} rot={-6} />
          <Sticky x={x0 + 330} y={290} t="GLANCE?" p={popAt(now, T.glance + 0.1)} rot={4} />
          <Sticky x={x0 + 515} y={300} t="POSTURE?" p={popAt(now, T.posture + 0.2)} rot={-3} w={170} />
        </g>
      )}
      <Chip x={x0 + BW / 2} y={190} t={label} p={1} size={30} fill={ethan ? PAL.mustard : PAL.paper} />
    </g>
  );
};
const BuildingsView: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={-80} y={-80} width={2080} height={1240} fill={SKY} stroke="none" />
    <rect x={-80} y={FEET} width={2080} height={260} fill="#a8d5a0" stroke="none" />
    <path d={`M -80 ${FEET} L 2000 ${FEET}`} {...O} />
    {BLD.map((b) => (
      <Building key={b.label} now={now} x0={b.x0} label={b.label} ethan={b.ethan} />
    ))}
    <HostLive
      now={now}
      x={1100}
      y={FLOOR_Y}
      scale={0.4}
      facing={1}
      pose={now >= T.cough ? "free" : "hips"}
      rightArm={now >= T.cough ? 115 : 30}
      leftArm={now >= T.cough ? 115 : 30}
      pointer="none"
      mood={now >= T.whatMean ? "worried" : "surprised"}
      opacity={smooth(ramp(now, T.ethanBrain + 1.0, T.ethanBrain + 1.5))}
    />
    <HostLive now={now} x={960} y={FEET} scale={0.6} opacity={1 - smooth(ramp(now, T.ethanBrain + 0.2, T.ethanBrain + 0.8))} facing={1} pose={now >= T.ethanBrain - 0.3 && now < T.cough ? "free" : "hips"} leftArm={30} rightArm={100} pointer={now >= T.ethanBrain - 0.3 && now < T.cough ? "point" : "up"} mood={now >= T.barely ? "surprised" : "happy"} />
  </g>
);
const BuildingsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B3}
          x={1100}
          y={300}
          color={SKY}
          from={
            <SafeShot now={B3} keys={I_KEYS} worldW={IDEA_W}>
              <IdeaView now={B3} />
            </SafeShot>
          }
          to={
            <SafeShot now={now} keys={D_KEYS} worldW={1920}>
              <BuildingsView now={now} />
            </SafeShot>
          }
        />
        {now >= T.whatMean - 0.1 && (
          <g transform="translate(960 975)">
            <rect x={-420} y={-50} width={840} height={100} rx={12} fill="#fde68a" {...O} opacity={smooth(ramp(now, T.whatMean - 0.1, T.whatMean + 0.3))} />
          </g>
        )}
        <HandCaption now={now} text="What does this mean?!" start={T.whatMean} end={T.whatMean + 1.2} x={960} y={995} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · back at the party
const P = {
  sarah: 1400,
  kevin: 1640,
  asker: 1930,
  ethan: 2170,
  friend: 2410,
  couple: [2800, 3000] as const,
  mark: 3480,
  pal: 3720,
} as const;
const S = 1.3;
const E_KEYS: CamKey[] = [
  [B4, 1.0, 2170, 540],
  [T.asks + 0.1, 1.0, 2170, 540],
  [T.asks + 1.3, 1.3, 2150, 470],
  [T.y1953 - 0.1, 1.3, 2150, 470],
  [T.y1953 + 1.3, 1.0, 2300, 540],
  [T.follow - 0.1, 1.0, 2300, 540],
  [T.follow + 1.3, 1.2, 3600, 520],
  [T.gateStays - 0.1, 1.2, 3600, 520],
  [T.gateStays + 1.4, 1.0, 2300, 540],
  [T.faces - 0.7, 1.0, 2300, 540],
  [T.faces + 0.8, 1.9, 1430, 560],
  [T.strongFilter - 0.1, 1.9, 1430, 560],
  [T.strongFilter + 1.3, 1.0, 2250, 540],
  [B5 + 2, 1.0, 2250, 540],
];
const headOfS = (x: number) => ({ x, y: headY(S) - 70 }); // top of the head
/** A sound ribbon: a wavy band from a speaker to a listener's head; grey and faint when it blurs into the murmur. */
const Ribbon: React.FC<{ readonly from: { readonly x: number; readonly y: number }; readonly to: { readonly x: number; readonly y: number }; readonly now: number; readonly p: number; readonly bright: number; readonly color: string }> = ({
  from,
  to,
  now,
  p,
  bright,
  color,
}) => {
  if (p <= 0.01) return null;
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const lift = Math.min(220, 60 + len * 0.18);
  const pts = Array.from({ length: 41 }, (_, i) => {
    const k = (i / 40) * p;
    const a = Math.sin(k * len * 0.05 - now * 7) * 10 * Math.sin(k * Math.PI);
    const arc = -lift * 4 * k * (1 - k);
    return `${(from.x + dx * k + nx * a).toFixed(1)} ${(from.y + dy * k + ny * a + arc).toFixed(1)}`;
  });
  const c = bright > 0.5 ? color : "#9aa3ad";
  return <path d={`M ${pts.join(" L ")}`} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" opacity={0.35 + 0.55 * bright} />;
};
const Cake: React.FC = () => (
  <g {...O}>
    <ellipse cx={0} cy={4} rx={30} ry={7} fill={PAL.paper} />
    <path d="M -18 2 L 18 2 L 18 -16 L -18 -6 Z" fill="#f6c1a0" />
    <path d="M -18 -6 L 18 -16 L 18 -20 L -18 -10 Z" fill="#fff" />
  </g>
);
const Buffering: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly p: number }> = ({ x, y, now, p }) =>
  p > 0.01 ? (
    <g opacity={p} transform={`rotate(${now * 300} ${x} ${y})`}>
      {Array.from({ length: 8 }, (_, k) => {
        const a = (k / 8) * Math.PI * 2;
        return <circle key={k} cx={x + Math.cos(a) * 26} cy={y + Math.sin(a) * 26} r={6} fill={PAL.navy} opacity={0.2 + (k / 8) * 0.8} stroke="none" />;
      })}
    </g>
  ) : null;
const SmileIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${1.5 * Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)} {...O} strokeWidth={1.6}>
      <circle cx={0} cy={0} r={24} fill={PAL.sand} />
      <circle cx={-8} cy={-5} r={3} fill={INK} stroke="none" />
      <circle cx={8} cy={-5} r={3} fill={INK} stroke="none" />
      <path d="M -10 7 Q 0 15 10 7" fill="none" />
    </g>
  ) : null;
const GreyCloud: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${1.5 * Math.min(1.1, p)})`} opacity={Math.min(1, p * 1.5)}>
      <g fill="#d9dde3" {...O} strokeWidth={1.6}>
        {[[-30, 0, 26], [0, -14, 30], [30, 0, 26], [0, 10, 26]].map(([cx, cy, r], i) => (
          <circle key={i} cx={cx} cy={cy} r={r} />
        ))}
      </g>
      <ellipse cx={0} cy={0} rx={44} ry={20} fill="#d9dde3" stroke="none" />
      {[-14, 0, 14].map((dx) => (
        <circle key={dx} cx={dx} cy={0} r={4} fill="#7d8796" stroke="none" />
      ))}
      <circle cx={-6} cy={40} r={7} fill="#d9dde3" {...O} />
      <circle cx={-12} cy={56} r={4} fill="#d9dde3" {...O} />
    </g>
  ) : null;
/** A dashed focus box with a label chip (face reading, world units). */
const FaceBox: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly label: string; readonly lx: number; readonly ly: number }> = ({ x, y, w, h, p, label, lx, ly }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p * 1.5)}>
      <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill="none" stroke={PAL.orange} strokeWidth={3} strokeDasharray="8 6" />
      <path d={`M ${lx + (lx < x ? 60 : -60)} ${ly} L ${x + (lx < x ? -w / 2 : w / 2)} ${y}`} stroke={PAL.orange} strokeWidth={2} fill="none" />
      <Chip x={lx} y={ly} t={label} p={p} size={16} />
    </g>
  ) : null;
const QUEUE_X = [2010, 2080, 2150, 2220, 2290, 2360];
const PartyBView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const arguing = now >= T.arguing - 0.2 && now < T.faces;
  const ethanHead = { x: P.ethan, y: headY(1.4) - 72 };
  const markHead = headOfS(P.mark);
  const cockt = win(now, T.y1953 + 0.6, T.follow, 0.6, 0.4);
  const markBeat = win(now, T.follow + 0.6, T.gateStays + 0.4, 0.5, 0.5);
  const ethanBeat = win(now, T.gateStays + 0.6, T.faces - 0.4, 0.5, 0.5);
  const sarahTense = now >= T.jaw && now < T.trap;
  const queueOn = win(now, T.present, T.y1953 - 0.2, 0.3, 0.4);
  return (
    <Party steam={0.6 + 0.3 * Math.sin(f / 9)} flicker>
      <Sarah x={P.sarah} y={FEET} scale={S} sitting facing={1} expression={sarahTense ? "worried" : "neutral"} leftArm={14} rightArm={30} hold={<Phone x={0} y={0} s={1} />} />
      <Kevin x={P.kevin} y={FEET} scale={S} facing={1} expression="happy" leftArm={14} rightArm={34} hold={<Cake />} />
      <Guest n={0} x={P.asker} y={FEET} scale={S} facing={1} expression={now >= T.distant ? "worried" : "happy"} leftArm={14} rightArm={14} />
      <Ethan x={P.ethan} y={FEET} scale={1.4} facing={-1} expression={now >= T.halfSec && now < T.isnt ? "neutral" : "happy"} leftArm={14} rightArm={14} />
      <Guest n={4} x={P.friend} y={FEET} scale={S} facing={-1} expression="happy" leftArm={14} rightArm={14} />
      <Guest n={1} x={P.couple[0]} y={FEET} scale={S} facing={1} expression={arguing ? "angry" : "neutral"} leftArm={14} rightArm={14} />
      <Guest n={2} x={P.couple[1]} y={FEET} scale={S} facing={-1} expression={arguing ? "angry" : "neutral"} crossedArms />
      <Mark x={P.mark} y={FEET} scale={S} facing={1} expression="happy" leftArm={14} rightArm={14} />
      <HostLive
        now={now}
        x={2610}
        y={FEET}
        scale={0.55}
        facing={-1}
        pose={(now >= T.asks && now < T.distant) || (now >= T.present && now < T.y1953) || (now >= T.gateStays && now < T.faces) ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.asks && now < T.distant) || (now >= T.present && now < T.y1953) || (now >= T.gateStays && now < T.faces) ? 100 : 30}
        pointer="up"
        mood={now >= T.distant && now < T.isnt ? "worried" : now >= T.allThree && now < T.faces ? "surprised" : "happy"}
      />
      <Guest n={5} x={P.pal} y={FEET} scale={S} facing={-1} expression="happy" leftArm={14} rightArm={now >= T.follow && now < T.gateStays ? 50 : 14} />
      {/* the late answer */}
      <Speech x={1880} y={300} lines={["So Ethan, how was your trip?"]} tx={P.asker + 20} ty={headY(S) - 70} p={popAt(now, T.asks + 0.2) * (1 - smooth(ramp(now, T.distant - 0.4, T.distant - 0.1)))} size={26} />
      <Buffering x={P.ethan} y={headY(1.4) - 110} now={now} p={win(now, T.halfSec, T.distant, 0.2, 0.3)} />
      <Speech x={1840} y={300} lines={["You seem kind of distant", "tonight. Are you bored?"]} tx={P.asker + 20} ty={headY(S) - 70} p={popAt(now, T.distant) * (1 - smooth(ramp(now, T.present - 0.3, T.present)))} size={26} />
      {now >= T.bored && now < T.present && (
        <g>
          <Chip x={P.ethan + 128} y={headY(1.4) - 70} t="Zz?" p={popAt(now, T.bored)} size={26} color="#7d8796" />
          {now >= T.isnt && <path d={`M ${P.ethan + 92} ${headY(1.4) - 92} L ${P.ethan + 164} ${headY(1.4) - 48} M ${P.ethan + 164} ${headY(1.4) - 92} L ${P.ethan + 92} ${headY(1.4) - 48}`} stroke={PAL.bad} strokeWidth={6} strokeLinecap="round" opacity={smooth(ramp(now, T.isnt, T.isnt + 0.2))} />}
        </g>
      )}
      {/* everything in the room queued ahead of his answer */}
      {queueOn > 0.01 && (
        <g opacity={queueOn}>
          {QUEUE_X.map((x, i) => (
            <DataBubble key={i} x={x} y={262} kind={i % 4} s={0.95 * Math.min(1, ramp(now, T.present + i * 0.12, T.present + 0.3 + i * 0.12))} />
          ))}
          <Chip x={2470} y={258} t="answer" p={popAt(now, T.queue - 0.2)} size={22} fill={PAL.mustard} />
          <Chip x={2010} y={186} t="QUEUE" p={popAt(now, T.present + 0.6)} size={22} />
        </g>
      )}
      {/* the cocktail party effect: four faint ribbons around Ethan */}
      {cockt > 0.01 && (
        <g opacity={cockt}>
          {[P.kevin, P.asker, P.friend, P.couple[0]].map((sx, i) => (
            <Ribbon key={i} from={{ x: sx, y: headY(S) - 70 }} to={ethanHead} now={now} p={1} bright={0} color={PAL.teal} />
          ))}
        </g>
      )}
      {/* Mark: one bright voice, the rest a murmur */}
      {markBeat > 0.01 && (
        <g opacity={markBeat}>
          <Ribbon from={{ x: P.pal, y: headY(S) - 70 }} to={{ x: markHead.x + 20, y: markHead.y }} now={now} p={1} bright={1} color={PAL.teal} />
          <Ribbon from={{ x: P.mark - 440, y: 300 }} to={{ x: markHead.x - 30, y: markHead.y }} now={now} p={1} bright={0} color={PAL.teal} />
          <Ribbon from={{ x: P.mark - 520, y: 380 }} to={{ x: markHead.x - 40, y: markHead.y + 10 }} now={now} p={1} bright={0} color={PAL.teal} />
          <Chip x={P.mark + 120} y={300} t="ONE VOICE" p={popAt(now, T.follow + 0.8)} size={24} />
          <Chip x={P.mark - 250} y={250} t="murmur…" p={popAt(now, T.murmur)} size={22} color="#7d8796" fill="#e9ecf0" />
        </g>
      )}
      {/* Ethan: all three stay bright */}
      {ethanBeat > 0.01 && (
        <g opacity={ethanBeat}>
          <Ribbon from={{ x: (P.couple[0] + P.couple[1]) / 2, y: headY(S) - 70 }} to={{ x: ethanHead.x + 30, y: ethanHead.y }} now={now} p={smooth(ramp(now, T.arguing - 0.2, T.arguing + 0.6))} bright={1} color={PAL.orange} />
          <Ribbon from={{ x: P.kevin, y: headY(S) - 70 }} to={{ x: ethanHead.x - 30, y: ethanHead.y }} now={now} p={smooth(ramp(now, T.dessert - 0.2, T.dessert + 0.6))} bright={1} color={PAL.coral} />
          <Ribbon from={{ x: P.friend, y: headY(S) - 70 }} to={{ x: ethanHead.x + 10, y: ethanHead.y }} now={now} p={smooth(ramp(now, T.promotion - 0.2, T.promotion + 0.5))} bright={1} color={PAL.teal} />
          <Chip x={2900} y={250} t="ARGUMENT" p={popAt(now, T.arguing + 0.3)} size={26} color={PAL.orange} />
          <Chip x={1640} y={250} t="DESSERT" p={popAt(now, T.dessert + 0.3)} size={26} color={PAL.coral} />
          <Chip x={2470} y={330} t="PROMOTION" p={popAt(now, T.promotion + 0.3)} size={26} color={PAL.teal} />
          <Chip x={P.ethan} y={140} t="ALL THREE" p={popAt(now, T.allThree)} size={30} fill={PAL.mustard} />
        </g>
      )}
      {/* faces: Sarah, up close */}
      {(() => {
        const sx = P.sarah;
        const hy = FEET - 248 * S;
        const on = win(now, T.faces + 0.3, T.strongFilter + 0.2, 0.3, 0.4);
        if (on <= 0.01) return null;
        return (
          <g opacity={on}>
            <FaceBox x={sx + 4} y={hy - 4} w={96} h={34} p={popAt(now, T.faces + 0.4)} label="EYES" lx={sx - 180} ly={hy - 50} />
            <FaceBox x={sx + 2} y={hy + 40} w={80} h={30} p={popAt(now, T.jaw + 0.2)} label="JAW: TIGHT" lx={sx - 180} ly={hy + 5} />
            <FaceBox x={sx} y={hy + 92} w={150} h={36} p={popAt(now, T.shoulders + 0.2)} label="SHOULDERS: UP" lx={sx - 180} ly={hy + 115} />
            <FaceBox x={sx} y={hy + 62} w={44} h={22} p={popAt(now, T.voice + 0.2)} label="VOICE: HIGHER" lx={sx - 180} ly={hy + 60} />
          </g>
        );
      })()}
      {/* a strong filter sees nobody upset; you see what nobody is saying */}
      {[P.sarah, P.kevin, P.asker, P.friend, P.couple[0], P.couple[1]].map((gx, i) => {
        const yTop = gx === P.sarah ? FEET - 248 * S - 150 : headY(S) - 160;
        const smile = popAt(now, T.strongFilter + 0.9 + i * 0.1) * (1 - smooth(ramp(now, T.toYou - 0.1, T.toYou + 0.2)));
        const cloud = i % 2 === 0 || i === 5 ? popAt(now, T.toYou + 0.3 + i * 0.12) : 0;
        return (
          <g key={gx}>
            <SmileIcon x={gx} y={yTop + 20} p={smile} />
            <GreyCloud x={gx + 20} y={yTop} p={cloud * (1 - smooth(ramp(now, B5 - 0.4, B5)))} />
          </g>
        );
      })}
    </Party>
  );
};
const PartyBScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const shot = (
    <SafeShot now={now} keys={E_KEYS} worldW={PARTY_W}>
      <PartyBView now={now} />
    </SafeShot>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B4}
          x={1420}
          y={300}
          color="#ffe3c2"
          from={
            <SafeShot now={B4} keys={D_KEYS} worldW={1920}>
              <BuildingsView now={B4} />
            </SafeShot>
          }
          to={shot}
        />
        <EraBadge text="1953 · LONDON" pop={win(now, T.y1953, T.follow, 0.5, 0.4)} />
        {now >= T.cherry - 0.05 && now < T.follow && (
          <g opacity={1 - smooth(ramp(now, T.follow - 0.4, T.follow))}>
            <NameTagPop now={now} at={T.cherry} x={960} y={130} name="Colin Cherry" sub="British scientist · 1953" />
          </g>
        )}
        <HandCaption now={now} text="the cocktail party effect" start={T.cocktail} end={T.cocktailEnd} hide={T.follow} x={960} y={250} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · the hallway corner: "Stop overthinking."
const CORNER_BG = "#c9d6e8";
const CornerView: React.FC<{ readonly now: number }> = ({ now }) => {
  const doubting = now >= T.doubt;
  const lean = smooth(ramp(now, T.whisper - 0.3, T.whisper + 0.4)) * (1 - smooth(ramp(now, T.doubt, T.doubt + 0.5)));
  const ew = walk(now, B5, B5 + 0.6, 640, 640);
  return (
    <g>
      <rect x={-80} y={-80} width={2080} height={860} fill={CORNER_BG} stroke="none" />
      <rect x={-80} y={780} width={2080} height={380} fill="#9aa3ad" stroke="none" />
      <path d="M -80 780 L 2000 780" {...O} />
      {/* the doorway to the living room: Sarah on the couch, on her phone */}
      <g {...O}>
        <rect x={1260} y={180} width={560} height={600} fill="#ffe3c2" />
        <rect x={1290} y={600} width={500} height={120} rx={26} fill="#5b7fb8" />
        <rect x={1300} y={560} width={480} height={70} rx={24} fill="#5b7fb8" />
        <rect x={1240} y={160} width={600} height={24} fill="#e9dcc4" />
        <rect x={1240} y={160} width={24} height={620} fill="#e9dcc4" />
        <rect x={1816} y={160} width={24} height={620} fill="#e9dcc4" />
      </g>
      <Sarah x={1530} y={780} scale={0.95} sitting facing={-1} expression="worried" leftArm={30} rightArm={14} hold={<Phone x={0} y={0} s={0.9} />} />
      <HostLive
        now={now}
        x={250}
        y={FEET}
        scale={0.6}
        facing={1}
        pose={now >= T.doubt && now < T.twoDays ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.doubt && now < T.twoDays ? 100 : 30}
        pointer="up"
        mood={now >= T.friendSays && now < T.doubt ? "worried" : now >= T.twoDays ? "thinking" : "happy"}
      />
      <Ethan x={ew.x + 18 * lean} y={FEET} scale={1.5} facing={1} expression={doubting ? "worried" : lean > 0.5 ? "neutral" : "happy"} leftArm={14} rightArm={14} />
      <Mark x={960} y={FEET} scale={1.5} facing={-1} expression={now >= T.friendSays ? "grin" : "happy"} leftArm={14} rightArm={now >= T.friendSays && now < T.doubt ? 50 : 14} />
      <Speech
        x={560}
        y={235}
        lines={["Did you see how tense", "Sarah just got?"]}
        tx={ew.x + 40}
        ty={headY(1.5) - 70}
        p={popAt(now, T.tense) * (1 - smooth(ramp(now, T.doubt, T.doubt + 0.3)))}
        size={28}
      />
      <Speech
        x={1010}
        y={210}
        lines={["What? She's fine.", "Stop overthinking."]}
        tx={980}
        ty={headY(1.5) - 70}
        p={popAt(now, T.friendSays + 0.4) * (1 - smooth(ramp(now, T.doubt, T.doubt + 0.3)))}
        size={28}
      />
      {now >= T.fine && now < T.doubt + 0.3 && (
        <g opacity={smooth(ramp(now, T.fine, T.fine + 0.3)) * (1 - smooth(ramp(now, T.doubt, T.doubt + 0.3)))}>
          <Bowl x={1250} y={226 + Math.sin(now * 3) * 6} food="#8bbf5a" />
        </g>
      )}
      <Chip x={ew.x} y={headY(1.5) - 120} t="?" p={popAt(now, T.doubt + 0.2) * (1 - smooth(ramp(now, T.twoDays - 0.2, T.twoDays + 0.1)))} size={44} color={PAL.navy} />
    </g>
  );
};
/** "2 DAYS LATER": a phone with Sarah's message slides in on the right. */
const PhoneCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = smooth(ramp(now, T.twoDays + 0.3, T.twoDays + 1.0));
  if (k <= 0.01) return null;
  const x = lerp(2200, 1460, k);
  return (
    <g transform={`translate(${x} 150)`} {...O}>
      <rect x={-180} y={0} width={360} height={640} rx={44} fill={PAL.navy} strokeWidth={3} />
      <rect x={-158} y={34} width={316} height={572} rx={24} fill={PAL.paper} />
      <Txt x={0} y={86} t="Sarah" size={30} color={PAL.navy} />
      <path d="M -158 108 L 158 108" strokeWidth={1.6} />
      {now >= T.awful - 0.2 && (
        <g opacity={smooth(ramp(now, T.awful - 0.2, T.awful + 0.2))}>
          <rect x={-138} y={140} width={260} height={110} rx={22} fill="#e3e8ef" />
          <text x={-120} y={185} fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
            honestly that party
          </text>
          <text x={-120} y={225} fontFamily={HAND_FONT} fontSize={30} fill={INK} stroke="none">
            was rough for me.
          </text>
        </g>
      )}
    </g>
  );
};
const CornerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ehead = circleOnScreen(E_KEYS, B5, { x: P.ethan, y: headY(1.4), r: 70 }, PARTY_W);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B5}
          x={ehead.x}
          y={ehead.y}
          color={CORNER_BG}
          from={
            <SafeShot now={B5} keys={E_KEYS} worldW={PARTY_W}>
              <PartyBView now={B5} />
            </SafeShot>
          }
          to={<CornerView now={now} />}
        />
        <Chip x={960} y={110} t="2 DAYS LATER" p={popAt(now, T.twoDays)} size={40} fill={PAL.mustard} />
        <PhoneCard now={now} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 2's last frame (hallway corner + 2 DAYS LATER + Sarah's text): Part 3 opens on it. */
export const Part2End: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <CornerView now={now} />
    <Chip x={960} y={110} t="2 DAYS LATER" p={popAt(now, T.twoDays)} size={40} fill={PAL.mustard} />
    <PhoneCard now={now} />
  </g>
);

export const CH2_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: LabScene },
  { from: B1, to: B2, C: CardScene },
  { from: B2, to: B3, C: IdeaScene },
  { from: B3, to: B4, C: BuildingsScene },
  { from: B4, to: B5, C: PartyBScene },
  { from: B5, to: PART2_END + 1.5, C: CornerScene },
];

// Light cues on on-screen events (rotate08 spreads each over its family). No heavy cues in Part 2.
export const CH2_SFX: SfxCue[] = [
  { at: A0 + 0.02, name: "whoosh-soft" },
  { at: T.lab + 0.1, name: "pop" },
  { at: T.volunteers + 0.3, name: "click" },
  { at: T.syll, name: "pop-small" },
  { at: T.noise, name: "pop-small" },
  { at: T.clue, name: "ding" },
  { at: T.clue + 0.2, name: "sparkle-twinkle" },
  { at: T.most, name: "pop" },
  { at: T.slow, name: "click" },
  { at: T.lowLi, name: "pop" },
  { at: T.faster, name: "ding" },
  { at: B1 + 0.02, name: "whoosh" },
  { at: B1 + 0.9, name: "swipe" },
  { at: T.achievers, name: "pop-small" },
  { at: T.novel, name: "camera-shutter" },
  { at: T.patent, name: "camera-shutter" },
  { at: T.gallery, name: "camera-shutter" },
  { at: T.seven + 0.2, name: "swipe" },
  { at: T.seven + 1.4, name: "ding" },
  { at: T.seven + 0.4, name: "marker" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  { at: T.gateOpen + 0.1, name: "pop-small" },
  { at: T.notice, name: "sparkle-twinkle" },
  { at: T.connect, name: "marker" },
  { at: T.connect + 0.7, name: "ding" },
  { at: T.butOnly + 0.1, name: "whoosh-soft" },
  { at: T.sharp, name: "pop-small" },
  { at: T.iq, name: "pop" },
  { at: T.achieve, name: "sparkle-twinkle" },
  { at: T.without + 0.2, name: "swipe" },
  { at: T.justNoise, name: "click" },
  { at: T.exhausting, name: "marker" },
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.most2 + 0.5, name: "click" },
  { at: T.shreds, name: "swipe" },
  { at: T.ethanBrain + 0.1, name: "whoosh-soft" },
  { at: T.barely, name: "click" },
  { at: T.cough + 0.2, name: "pop-small" },
  { at: T.glance + 0.1, name: "pop-small" },
  { at: T.posture + 0.2, name: "pop-small" },
  { at: T.whatMean, name: "marker" },
  { at: B4 + 0.02, name: "whoosh" },
  { at: T.asks + 0.2, name: "pop" },
  { at: T.halfSec, name: "clock-tick" },
  { at: T.distant, name: "pop" },
  { at: T.bored, name: "pop-small" },
  { at: T.isnt, name: "swipe" },
  { at: T.present, name: "pop-small" },
  { at: T.queue - 0.2, name: "ding" },
  { at: T.y1953 + 0.1, name: "whoosh-soft" },
  { at: T.cherry, name: "pop" },
  { at: T.cocktail, name: "marker" },
  { at: T.follow + 0.1, name: "whoosh-soft" },
  { at: T.follow + 0.8, name: "pop-small" },
  { at: T.murmur, name: "pop-small" },
  { at: T.gateStays + 0.1, name: "whoosh-soft" },
  { at: T.arguing + 0.3, name: "pop" },
  { at: T.dessert + 0.3, name: "pop" },
  { at: T.promotion + 0.3, name: "pop" },
  { at: T.allThree, name: "ding" },
  { at: T.faces, name: "whoosh-soft" },
  { at: T.jaw + 0.2, name: "click" },
  { at: T.shoulders + 0.2, name: "click" },
  { at: T.voice + 0.2, name: "click" },
  { at: T.strongFilter + 0.2, name: "whoosh-soft" },
  { at: T.strongFilter + 0.9, name: "pop-small" },
  { at: T.toYou + 0.3, name: "pop-small" },
  { at: B5 + 0.02, name: "whoosh" },
  { at: T.tense, name: "pop" },
  { at: T.friendSays + 0.4, name: "pop" },
  { at: T.doubt + 0.2, name: "pop-small" },
  { at: T.twoDays, name: "swipe" },
  { at: T.awful - 0.2, name: "ding" },
];
