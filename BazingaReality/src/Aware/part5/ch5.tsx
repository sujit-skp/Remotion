// Story 08 · Part 5: "When they briefly disrupted that area" → "…the amygdala and the anterior insula."
// (PART4_END 713.33 → PART5_END 886.57). Master script: Stories/08 WhyBeingToAwareHurts/script-beats.md (lines 269–326).
//  A  TMS (continues Part 4's Silani view): a magnetic coil touches the spot, the switch jams, MY / YOUR FEELINGS merge into
//     one track; it floods: "EVERYTHING IN THIS ROOM IS MY PROBLEM".
//  B  MONDAY OFFICE (wide 2800): Ethan at his laptop in headphones; three desks away a coworker types hard and sighs; the
//     manager rushes past; threads reach Ethan; the clock jumps to 12:00 and one line is typed.
//  C  BUILDING CORRIDOR: the apartment door shuts behind Ethan; INTROVERT? ANTISOCIAL? float away; the leftover threads
//     snap into grey dust; a long breath; the INSIDE needle settles and a small sun glows in his chest.
//  D  GENES: a DNA helix, the Assary et al. 2021 card (2,868 twins) and a ≈ 47 % genes / 53 % life bar; a timeline rewinds
//     from ADULT to AGE 7.
//  E  THE CHILDHOOD HOUSE at night: young Ethan colouring upstairs; keys in the door; KEY: FAST · STEPS: HEAVY · SIGH; his
//     crayon stops; a weather card flips sun → cloud → storm → ?; it turns into a little radar on his head.
//  F  EGGSHELLS + POLLAK & SINHA 2002: a hallway of eggs; a face going from blurry to sharp in five steps; HARD HOME kids
//     lock on at step 2, OTHER KIDS at step 5 (no children drawn in the experiment).
//  G  McCRORY 2011: real photo (CC BY-SA 4.0); a child in the scanner, faces with MALE or FEMALE?; the brain lights the
//     AMYGDALA + ANTERIOR INSULA for angry faces.
// Facts (review.md): Silani 2013 (TMS → more emotional egocentricity); Assary et al. 2021 (2,868 adolescent twins, ≈ 47 %
// genetic); Pollak & Sinha 2002; McCrory et al. 2011 (Current Biology). Bazi is in every scene (user, 2026-10-24).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { PART4_END, SilaniOverlay, SilaniView } from "../part4/ch4";
import { BrainSide } from "../part3/ch3";
import { Chip, NameTagPop, Svg, win } from "../lib/bits";
import { Ethan, Guest, PAL, YoungEthan } from "../lib/cast";
import { HostLive } from "../lib/host";
import { InsidePanel } from "../lib/panels";
import { Bulb, FEET, Headphones, HOUSE, ChildHouse, OFFICE, OFFICE_W, Office, SCAN, ScannerRoom } from "../lib/places";
import { MatchFill } from "../lib/transitions";
import { EraBadge, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, walk } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const smooth = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const frac = (v: number) => v - Math.floor(v);
const seatHead = (s: number) => FEET - 248 * s;
const headY = (s: number) => FEET - 318 * s;

export const PART5_START = PART4_END;
const A0 = PART5_START;
const T = {
  disrupted: at("When they briefly disrupted", A0),
  pulses: at("with magnetic pulses", A0),
  leaked: at("feelings leaked more", A0),
  flood: at("Under a flood of input", A0),
  notice: at("what I notice", A0),
  responsible: at("what I'm responsible for", A0),
  harder: at("gets harder", A0),
  parties: at("And it isn't only parties", A0),
  monday: at("Picture a Monday morning", A0),
  report: at("trying to write a report", A0),
  threeDesks: at("Three desks away", A0),
  typing: at("typing hard", A0),
  sighing: at("sighing at a client", A0),
  manager: at("Your manager walks past", A0),
  none: at("None of it has anything", A0),
  gate: at("But your gate is open", A0),
  soaks: at("your body soaks it up", A0),
  noon: at("By noon", A0),
  shoulders: at("your shoulders are up", A0),
  explains: at("And it explains that feeling", A0),
  leave: at("the second you leave", A0),
  introversion: at("People call it introversion", A0),
  dontLike: at("don't like people", A0),
  love: at("But you can love everyone", A0),
  relief: at("a wave of relief", A0),
  noFaces: at("no faces left to copy", A0),
  firstTime: at("For the first time in hours", A0),
  onlyYours: at("is only yours", A0),
  onlyYoursEnd: endOf("is only yours", A0),
  bigQ: at("Which brings us to the big question", A0),
  wired: at("wired like this", A0),
  genes: at("Part of it is genes", A0),
  study2021: at("In a 2021 study", A0),
  twins: at("teenage twins", A0),
  half: at("about half the differences", A0),
  genetics: at("came down to genetics", A0),
  life: at("The other half is life", A0),
  specific: at("one very specific place", A0),
  seven: at("Imagine being seven", A0),
  coloring: at("coloring", A0),
  keys: at("keys slide into the front door", A0),
  listening: at("you're listening", A0),
  keyTurn: at("How fast did the key turn", A0),
  steps: at("How heavy are the footsteps", A0),
  sigh: at("Was that a sigh", A0),
  working: at("you're already working out", A0),
  night: at("what kind of night", A0),
  child: at("For a child in an unpredictable home", A0),
  quirk: at("personality quirk", A0),
  safe: at("It's a way to stay safe", A0),
  eggshells: at("walking on eggshells", A0),
  psychologists: at("Psychologists sometimes call this", A0),
  measured: at("they've measured what it does", A0),
  y2002: at("In 2002, Seth Pollak", A0),
  pollak: at("Seth Pollak", A0),
  sinha: at("Pawan Sinha", A0),
  focus: at("slowly came into focus", A0),
  abused: at("Children who had been physically abused", A0),
  lessInfo: at("from less information", A0),
  otherKids: at("than other children did", A0),
  learned: at("Their brains had learned", A0),
  mattered: at("seeing it early mattered", A0),
  y2011: at("Then, in 2011", A0),
  mccrory: at("Eamon McCrory", A0),
  scanned: at("scanned children's brains", A0),
  healthy: at("All the children were healthy", A0),
  violence: at("lived through violence at home", A0),
  faces: at("calm, sad, or angry faces", A0),
  maleFemale: at("male or female", A0),
  noMatter: at("The emotion didn't matter", A0),
  angry: at("angry faces set off more activity", A0),
  amygdala: at("the amygdala", A0),
  insula: at("the anterior insula", A0),
  insulaEnd: endOf("the anterior insula", A0),
  next: at("The researchers pointed out", A0),
};
export const PART5_END = (T.insulaEnd + T.next) / 2;

const B1 = T.parties - 0.3; // office
const B2 = T.explains - 0.3; // corridor
const B3 = T.bigQ - 0.3; // genes
const B4 = T.seven - 0.3; // house
const B5 = T.psychologists - 0.3; // eggshells + Pollak
const B6 = T.y2011 - 0.3; // McCrory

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

// ================================================================ A · TMS: the switch jams, the tracks merge and flood
const BR = { x: 720, y: 480, s: 1.15 };
const SMG = { x: BR.x + 100 * BR.s, y: BR.y - 50 * BR.s };
const TmsView: React.FC<{ readonly now: number }> = ({ now }) => {
  const coil = smooth(ramp(now, T.disrupted, T.disrupted + 0.8));
  const merge = smooth(ramp(now, T.leaked - 0.3, T.leaked + 0.9));
  const flood = smooth(ramp(now, T.flood, T.flood + 1.4));
  const cardOut = 1 - smooth(ramp(now, A0 + 0.2, A0 + 0.8));
  const zap = now >= T.pulses && now < T.leaked + 1 && Math.floor(now * 8) % 2 === 0;
  return (
    <g>
        <SilaniView now={now} merge={merge} />
        {cardOut > 0.01 && (
          <g opacity={cardOut}>
            <SilaniOverlay />
          </g>
        )}
        {/* the figure-of-eight magnetic coil on a handle, touching the spot */}
        {coil > 0.01 && (
          <g transform={`translate(${lerp(SMG.x + 300, SMG.x + 60, coil)} ${lerp(SMG.y - 300, SMG.y - 70, coil)}) rotate(-30)`} {...O}>
            <rect x={60} y={-14} width={180} height={28} rx={12} fill="#5c6672" />
            <circle cx={-30} cy={0} r={46} fill="#9aa3ad" />
            <circle cx={40} cy={0} r={46} fill="#9aa3ad" />
            <circle cx={-30} cy={0} r={26} fill="#c0c6cf" />
            <circle cx={40} cy={0} r={26} fill="#c0c6cf" />
          </g>
        )}
        {zap &&
          [0, 1, 2].map((k) => (
            <path key={k} d={`M ${SMG.x + 10 + k * 18} ${SMG.y - 40 - k * 6} l -14 18 l 14 0 l -14 18`} fill="none" stroke={PAL.mustard} strokeWidth={5} strokeLinecap="round" />
          ))}
        <Chip x={SMG.x + 330} y={SMG.y - 150} t="MAGNETIC PULSES" p={popAt(now, T.pulses)} size={26} />
        {/* the switch jams */}
        {merge > 0.3 && (
          <g opacity={merge} stroke={PAL.bad} strokeWidth={7} strokeLinecap="round">
            <path d="M 1478 798 L 1522 842 M 1522 798 L 1478 842" />
          </g>
        )}
        <Chip x={1560} y={640} t="MY FEELINGS LEAK INTO YOURS" p={popAt(now, T.leaked + 0.6) * (1 - flood)} size={24} fill={PAL.lavender} color={PAL.navy} />
        {/* flood over the single track */}
        {flood > 0.01 && (
          <g>
            <path d={`M 1260 ${860 - 80 * flood} Q 1420 ${840 - 90 * flood} 1580 ${860 - 80 * flood} T 1940 ${860 - 80 * flood} L 1940 1100 L 1260 1100 Z`} fill={PAL.sky} opacity={0.75} stroke="none" />
            <g transform={`translate(1600 ${700 - 40 * flood + Math.sin(now * 2) * 6}) rotate(-3)`} opacity={flood}>
              <rect x={-300} y={-44} width={600} height={88} rx={12} fill={PAL.paper} {...O} strokeWidth={2.6} />
              <Txt x={0} y={-6} t="EVERYTHING IN THIS ROOM" size={26} color={PAL.navy} />
              <Txt x={0} y={28} t="IS MY PROBLEM" size={26} color={PAL.bad} />
            </g>
          </g>
        )}
        <Chip x={980} y={110} t="WHAT I NOTICE ≠ WHAT I'M RESPONSIBLE FOR" p={popAt(now, T.notice) * (1 - smooth(ramp(now, B1 - 0.3, B1)))} size={26} fill={PAL.mustard} />
    </g>
  );
};
const TmsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <TmsView now={now} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Monday at the office
const E_X = OFFICE.ethan;
const CW_X = OFFICE.coworker - 110;
const O_KEYS: CamKey[] = [
  [B1, 1.0, 1250, 540],
  [T.threeDesks - 0.2, 1.0, 1250, 540],
  [T.threeDesks + 0.8, 1.2, 1300, 520],
  [T.manager - 0.2, 1.2, 1300, 520],
  [T.manager + 1.0, 1.0, 1250, 540],
  [T.none - 0.2, 1.0, 1250, 540],
  [T.none + 1.2, 1.2, 900, 520],
  [B2 + 2, 1.2, 900, 520],
];
const Stool: React.FC<{ readonly x: number }> = ({ x }) => (
  <g {...O}>
    <rect x={x - 22} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x + 8} y={FEET - 180} width={14} height={180} fill="#8d949c" />
    <rect x={x - 70} y={FEET - 196} width={140} height={20} rx={8} fill="#5c6672" />
  </g>
);
const OfficeView: React.FC<{ readonly now: number }> = ({ now }) => {
  const f = useCurrentFrame();
  const typingHard = now >= T.typing - 0.3 && now < T.none;
  const mw = walk(now, T.manager - 0.2, T.manager + 1.6, 2700, 2050);
  const threads = smooth(ramp(now, T.gate, T.soaks + 0.6));
  const noon = now >= T.noon;
  const sigh = win(now, T.sighing, T.sighing + 1.6, 0.2, 0.5);
  const eh = { x: E_X, y: seatHead(1.3) };
  return (
    <Office lines={noon ? 2 : 1} clock={noon ? "12:00" : "9:00"}>
      <Stool x={E_X} />
      <Ethan x={E_X} y={FEET} scale={1.3} sitting facing={1} expression={noon ? "worried" : now >= T.soaks ? "neutral" : "happy"} sweat={noon ? 0.8 : 0} leftArm={14} rightArm={60} />
      <Headphones hx={eh.x} hy={eh.y} r={44 * 1.3} />
      <Stool x={CW_X} />
      <Guest n={3} x={CW_X} y={FEET} scale={1.3} sitting facing={1} expression={typingHard ? "angry" : "neutral"} leftArm={14} rightArm={typingHard ? 58 + 8 * Math.sin(f * 1.6) : 50} />
      {typingHard && (
        <g stroke={INK} strokeWidth={3} strokeLinecap="round">
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${OFFICE.coworker - 20 + k * 30} ${OFFICE.deskTop - 150 - ((f + k * 4) % 8)} l 0 -16`} />
          ))}
        </g>
      )}
      {sigh > 0.01 && (
        <g opacity={sigh} transform={`translate(${CW_X + 90} ${seatHead(1.3) - 30})`}>
          <circle cx={0} cy={0} r={22} fill="#d9dde3" {...O} />
          <circle cx={30} cy={-12} r={26} fill="#d9dde3" {...O} />
          <circle cx={56} cy={4} r={20} fill="#d9dde3" {...O} />
          <Txt x={28} y={6} t="ugh" size={22} color="#5c6672" font={HAND_FONT} />
        </g>
      )}
      {/* the manager rushing past */}
      <Guest n={5} x={mw.x} y={FEET} scale={1.3} facing={-1} walkPhase={mw.walkPhase !== undefined ? mw.walkPhase * 1.6 : undefined} expression="neutral" leftArm={14} rightArm={14} opacity={now >= T.manager - 0.2 && now < T.manager + 1.8 ? 1 : 0} />
      {mw.walkPhase !== undefined && (
        <g stroke="#9aa3ad" strokeWidth={5} strokeLinecap="round">
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M ${mw.x + 90} ${FEET - 300 + k * 60} l 80 0`} />
          ))}
        </g>
      )}
      {/* threads into Ethan from the coworker and the corridor */}
      {threads > 0.01 &&
        [
          { x: CW_X, y: seatHead(1.3), c: PAL.bad },
          { x: 1700, y: FEET - 400, c: PAL.orange },
          { x: 1100, y: 300, c: PAL.lavender },
        ].map((s, i) => (
          <path
            key={i}
            d={`M ${s.x} ${s.y} Q ${(s.x + eh.x) / 2} ${Math.min(s.y, eh.y) - 160} ${lerp(s.x, eh.x + 40, threads)} ${lerp(s.y, eh.y, threads)}`}
            fill="none"
            stroke={s.c}
            strokeWidth={6}
            strokeDasharray="4 12"
            strokeLinecap="round"
          />
        ))}
      <HostLive
        now={now}
        x={1830}
        y={FEET}
        scale={0.6}
        facing={-1}
        pose={(now >= T.threeDesks && now < T.none) || now >= T.noon ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.threeDesks && now < T.none) || now >= T.noon ? 100 : 30}
        pointer="up"
        mood={now >= T.noon ? "worried" : "happy"}
      />
    </Office>
  );
};
const OfficeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B1} x={1600} y={700} color="#dcebf5" from={<TmsView now={B1} />} to={
          <SafeShot now={now} keys={O_KEYS} worldW={OFFICE_W}>
            <OfficeView now={now} />
          </SafeShot>
        } />
        <EraBadge text="MONDAY · 9:00 AM" pop={win(now, T.monday, T.manager, 0.5, 0.4)} />
        <Chip x={960} y={1000} t="NONE OF IT IS ABOUT YOU" p={popAt(now, T.none) * (1 - smooth(ramp(now, T.noon - 0.3, T.noon)))} size={30} />
        <Chip x={960} y={1000} t="12:00 · ONE SENTENCE" p={popAt(now, T.noon + 0.4)} size={30} fill={PAL.mustard} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the building corridor: relief
const COR_BG = "#d6e6e1";
const CorridorView: React.FC<{ readonly now: number }> = ({ now }) => {
  const shut = smooth(ramp(now, B2 + 0.6, B2 + 1.2));
  const ew = walk(now, B2 + 0.2, B2 + 1.2, 640, 1060);
  const snap = smooth(ramp(now, T.noFaces - 0.2, T.noFaces + 1.0));
  const settle = smooth(ramp(now, T.firstTime, T.onlyYours + 0.6));
  const breath = win(now, T.relief, T.relief + 2.2, 0.3, 0.6);
  const eh = { x: 1060, y: headY(1.45) };
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={820} fill={COR_BG} stroke="none" />
      <rect x={-20} y={780} width={1960} height={340} fill="#a9b8b2" stroke="none" />
      <path d="M -20 780 L 1940 780" {...O} />
      <Bulb x={960} y={170} />
      {/* the apartment door (left), party light under it */}
      <g {...O}>
        <rect x={400} y={FEET - 560} width={260} height={560} rx={8} fill="#7a5236" />
        <rect x={410} y={FEET - 550} width={240 * (0.15 + 0.85 * shut)} height={550} rx={6} fill="#a9744f" />
        {shut < 1 && <rect x={410 + 240 * (0.15 + 0.85 * shut)} y={FEET - 550} width={240 * 0.85 * (1 - shut)} height={550} fill="#ffe3c2" />}
        <circle cx={410 + 240 * (0.15 + 0.85 * shut) - 30} cy={FEET - 280} r={10} fill="#e9b949" />
      </g>
      <rect x={410} y={FEET - 8} width={240} height={8} fill="#ffe3c2" opacity={0.8 * shut} stroke="none" />
      {/* the elevator (right) */}
      <g {...O}>
        <rect x={1300} y={FEET - 600} width={420} height={600} rx={8} fill="#c0c6cf" />
        <rect x={1320} y={FEET - 580} width={185} height={580} fill="#d9dde3" />
        <rect x={1515} y={FEET - 580} width={185} height={580} fill="#d9dde3" />
        <circle cx={1760} cy={FEET - 300} r={14} fill={PAL.mustard} />
      </g>
      {/* threads from the door snap and fall to grey dust */}
      {[0, 1, 2, 3].map((k) => {
        const sy = FEET - 420 + k * 70;
        const c = [PAL.bad, PAL.orange, PAL.lavender, PAL.sky][k];
        if (snap >= 1) return null;
        if (snap <= 0.01)
          return now >= T.love - 0.5 ? (
            <path key={k} d={`M 660 ${sy} Q 860 ${sy - 60} ${eh.x - 30} ${eh.y + 40 + k * 20}`} fill="none" stroke={c} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" opacity={smooth(ramp(now, T.love - 0.5, T.love))} />
          ) : null;
        return (
          <g key={k} opacity={1 - snap}>
            {Array.from({ length: 8 }, (_, i) => (
              <circle key={i} cx={700 + i * 45} cy={sy + snap * (120 + i * 18)} r={5} fill="#9aa3ad" stroke="none" />
            ))}
          </g>
        );
      })}
      <Ethan x={ew.x} y={FEET} scale={1.45} facing={ew.walkPhase !== undefined ? 1 : -1} walkPhase={ew.walkPhase} expression={now >= T.relief ? "blissful" : "neutral"} leftArm={14} rightArm={14} />
      {breath > 0.01 && (
        <g opacity={breath}>
          <path d={`M ${eh.x - 50} ${eh.y + 26} q -40 -10 -80 4 q -40 14 -80 0`} fill="none" stroke="#7d8796" strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
      {/* a small sun in his chest */}
      {settle > 0.5 && (
        <g transform={`translate(${eh.x} ${FEET - 300}) scale(${smooth(ramp(now, T.onlyYours, T.onlyYours + 0.5))})`}>
          <circle cx={0} cy={0} r={34} fill="#ffcf6b" opacity={0.6} stroke="none" />
          <circle cx={0} cy={0} r={18} fill={PAL.mustard} {...O} />
        </g>
      )}
      {/* labels people use */}
      {[
        { t: "INTROVERT?", at: T.introversion, x: 760 },
        { t: "ANTISOCIAL?", at: T.dontLike, x: 1240 },
      ].map((l) => {
        const k = ramp(now, l.at, l.at + 3);
        return k > 0 && k < 1 ? (
          <g key={l.t} opacity={1 - smooth(ramp(k, 0.6, 1))} transform={`translate(0 ${-120 * k})`}>
            <Chip x={l.x} y={380} t={l.t} p={popAt(now, l.at)} size={30} color="#5c6672" fill="#e9ecf0" />
          </g>
        ) : null;
      })}
      <HostLive
        now={now}
        x={230}
        y={FEET}
        scale={0.62}
        facing={1}
        pose={now >= T.love && now < T.firstTime ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.love && now < T.firstTime ? 100 : 30}
        pointer="up"
        mood={now >= T.relief ? "happy" : "thinking"}
      />
    </g>
  );
};
const CorridorScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const panel = win(now, T.firstTime - 0.2, B3 - 0.3, 0.4, 0.3);
  const needle = lerp(0.6, 0.12, smooth(ramp(now, T.firstTime, T.onlyYours + 0.6)));
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe
          now={now}
          at={B2}
          x={E_X}
          y={seatHead(1.3)}
          color={COR_BG}
          from={
            <SafeShot now={B2} keys={O_KEYS} worldW={OFFICE_W}>
              <OfficeView now={B2} />
            </SafeShot>
          }
          to={<CorridorView now={now} />}
        />
        {panel > 0.01 && (
          <g opacity={panel}>
            <InsidePanel x={1420} y={60} outside="ALONE" inside={needle} />
          </g>
        )}
        <HandCaption now={now} text="only yours" start={T.onlyYours} end={T.onlyYoursEnd} x={760} y={200} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · genes + life
const GEN_BG = "#eef0fb";
const Helix: React.FC<{ readonly x: number; readonly y: number; readonly now: number; readonly p: number }> = ({ x, y, now, p }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p * 1.5)}>
      {Array.from({ length: 14 }, (_, i) => {
        const a = i * 0.55 + now * 1.5;
        const yy = y - 300 + i * 46;
        const dx = Math.sin(a) * 90;
        return (
          <g key={i}>
            <path d={`M ${x - dx} ${yy} L ${x + dx} ${yy}`} stroke="#9aa3ad" strokeWidth={5} />
            <circle cx={x - dx} cy={yy} r={13} fill={PAL.blue} stroke={INK} strokeWidth={2} />
            <circle cx={x + dx} cy={yy} r={13} fill={PAL.orange} stroke={INK} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  ) : null;
const GenesView: React.FC<{ readonly now: number }> = ({ now }) => {
  const bar = smooth(ramp(now, T.half, T.half + 1.2));
  const rewind = smooth(ramp(now, T.life + 0.4, T.specific + 0.8));
  const markerX = lerp(1560, 960, rewind);
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={GEN_BG} stroke="none" />
      <HandCaption now={now} text="how does a brain get wired like this?" start={T.bigQ} end={T.genes - 0.4} hide={T.genes} x={960} y={420} size={58} light={false} />
      <Helix x={420} y={520} now={now} p={popAt(now, T.genes)} />
      <Chip x={420} y={160} t="GENES" p={popAt(now, T.genes)} size={32} fill={PAL.skyLight} color={PAL.navy} />
      {/* the split bar */}
      {bar > 0.01 && (
        <g>
          <rect x={760} y={470} width={1000 * 0.47 * bar} height={90} fill={PAL.blue} {...O} />
          <rect x={760 + 470 * bar} y={470} width={1000 * 0.53 * bar} height={90} fill={PAL.orange} {...O} />
          <Txt x={760 + 235 * bar} y={530} t="≈ 47% GENES" size={30} color={PAL.paper} />
          <Txt x={760 + 470 * bar + 265 * bar} y={530} t="≈ 53% LIFE" size={30} color={PAL.paper} />
        </g>
      )}
      {/* the timeline: ADULT → AGE 7 */}
      {now >= T.life && (
        <g opacity={smooth(ramp(now, T.life, T.life + 0.4))}>
          <path d="M 900 820 L 1600 820" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          {[
            { x: 960, t: "AGE 7" },
            { x: 1260, t: "TEEN" },
            { x: 1560, t: "ADULT" },
          ].map((m) => (
            <g key={m.t}>
              <path d={`M ${m.x} 800 L ${m.x} 840`} stroke={INK} strokeWidth={4} />
              <Txt x={m.x} y={890} t={m.t} size={26} color={PAL.navy} />
            </g>
          ))}
          <g transform={`translate(${markerX} 820)`} {...O}>
            <path d="M 0 -20 L -18 -50 L 18 -50 Z" fill={PAL.bad} />
          </g>
          {rewind > 0.95 && (
            <g transform="translate(960 700)">
              <path d="M -60 0 L 0 -50 L 60 0 Z" fill="#7a5236" {...O} />
              <rect x={-50} y={0} width={100} height={70} fill="#2b3157" {...O} />
              <circle cx={30} cy={30} r={8} fill="#fff3b0" stroke="none" />
            </g>
          )}
        </g>
      )}
      <HostLive
        now={now}
        x={1800}
        y={FEET + 60}
        scale={0.58}
        facing={-1}
        pose={now >= T.half && now < T.life ? "free" : "hips"}
        rightArm={now >= T.half && now < T.life ? 100 : 30}
        leftArm={28}
        pointer="up"
        mood="happy"
      />
    </g>
  );
};
const GenesScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B3} x={1060} y={FEET - 300} color={GEN_BG} from={<CorridorView now={B3} />} to={<GenesView now={now} />} />
        {now >= T.study2021 - 0.1 && (
          <g opacity={popAt(now, T.study2021) * (1 - smooth(ramp(now, T.life - 0.2, T.life + 0.3)))}>
            <LabCard x={1260} y={150} w={960} badge="ASSARY ET AL. · 2021 · MOLECULAR PSYCHIATRY" title="2,868 teenage twins" line="sensitivity: about half genetic" accent={PAL.blue} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · the childhood house at night
const WX = 900;
const WY = 330;
/** Weather card: 0 sun, 1 cloud, 2 storm, 3 "?". */
const WeatherCard: React.FC<{ readonly x: number; readonly y: number; readonly kind: number; readonly p: number }> = ({ x, y, kind, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-70} y={-62} width={140} height={124} rx={18} fill={PAL.paper} {...O} strokeWidth={2.6} />
      {kind === 0 && <circle cx={0} cy={0} r={30} fill={PAL.mustard} {...O} />}
      {(kind === 1 || kind === 2) && (
        <g {...O}>
          {kind === 1 && <circle cx={18} cy={-14} r={22} fill={PAL.mustard} />}
          <ellipse cx={-6} cy={8} rx={44} ry={24} fill={kind === 2 ? "#7d8796" : "#d9dde3"} />
          {kind === 2 && <path d="M 0 22 L -12 46 L 2 46 L -8 62" fill="none" stroke={PAL.mustard} strokeWidth={5} />}
        </g>
      )}
      {kind === 3 && <Txt x={0} y={22} t="?" size={64} color={PAL.navy} />}
    </g>
  ) : null;
const HouseView: React.FC<{ readonly now: number }> = ({ now }) => {
  const keyTurn = smooth(ramp(now, T.keys + 0.4, T.keys + 1.2));
  const rings = now >= T.keys + 0.6 && now < T.child ? frac((now - T.keys) * 0.7) + 0.0001 : 0;
  const freeze = smooth(ramp(now, T.listening - 0.3, T.listening + 0.4));
  const kind = now < T.working + 0.6 ? 0 : now < T.working + 1.6 ? 1 : now < T.night + 0.4 ? 2 : 3;
  const radar = smooth(ramp(now, T.safe - 0.2, T.safe + 0.8));
  const kh = { x: HOUSE.kidX, y: HOUSE.upFloor - 150 * 1.4 };
  return (
    <ChildHouse keyTurn={keyTurn} rings={rings}>
      <YoungEthan x={HOUSE.kidX} y={HOUSE.upFloor} s={1.4} floor freeze={freeze} />
      {/* crayon drawing on the floor */}
      <path d={`M ${HOUSE.kidX + 90} ${HOUSE.upFloor - 6} q 20 -10 40 0 t ${40 * (1 - freeze) + 10} 0`} fill="none" stroke={PAL.coral} strokeWidth={5} strokeLinecap="round" />
      {[
        { t: "KEY: FAST", at: T.keyTurn, x: HOUSE.door - 210, y: FEET - 420 },
        { t: "STEPS: HEAVY", at: T.steps, x: HOUSE.door + 30, y: FEET - 500 },
        { t: "SIGH", at: T.sigh, x: HOUSE.door + 210, y: FEET - 420 },
      ].map((c) => (
        <Chip key={c.t} x={c.x} y={c.y} t={c.t} p={popAt(now, c.at) * (1 - smooth(ramp(now, T.child - 0.3, T.child)))} size={26} color={PAL.bad} />
      ))}
      <WeatherCard x={WX} y={WY} kind={kind} p={popAt(now, T.working) * (1 - radar)} />
      {/* the card turns into a little radar on his head */}
      {radar > 0.01 && (
        <g transform={`translate(${kh.x} ${kh.y - 60}) scale(${radar})`} {...O}>
          <path d="M 0 0 L 0 -40" strokeWidth={4} />
          <g transform={`rotate(${Math.sin(now * 2) * 40} 0 -40)`}>
            <path d="M -40 -60 Q 0 -10 40 -60 Z" fill="#c0c6cf" />
            <circle cx={0} cy={-46} r={6} fill={PAL.bad} />
          </g>
        </g>
      )}
      <HostLive
        now={now}
        x={330}
        y={FEET}
        scale={0.58}
        facing={1}
        pose={(now >= T.keyTurn && now < T.working) || now >= T.safe ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.keyTurn && now < T.working) || now >= T.safe ? 100 : 30}
        pointer="up"
        mood={now >= T.keys && now < T.child ? "worried" : "thinking"}
      />
    </ChildHouse>
  );
};
const HouseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B4} x={960} y={720} color="#2b3157" from={<GenesView now={B4} />} to={<HouseView now={now} />} />
        <EraBadge text="AGE 7" pop={win(now, T.seven, T.child, 0.5, 0.4)} />
        <Chip x={960} y={1030} t="A WAY TO STAY SAFE" p={popAt(now, T.safe)} size={30} fill={PAL.mustard} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · eggshells + Pollak & Sinha 2002
const EGG_BG = "#f6efe2";
const STRIP = { x0: 420, y: 560, gap: 270 };
const blurOf = [14, 10, 6, 3, 0];
const AngryFace: React.FC<{ readonly x: number; readonly y: number; readonly blur: number; readonly id: string }> = ({ x, y, blur, id }) => (
  <g>
    <defs>
      <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation={blur} />
      </filter>
    </defs>
    <rect x={x - 110} y={y - 120} width={220} height={240} rx={14} fill={PAL.paper} {...O} strokeWidth={2.6} />
    <g filter={blur > 0 ? `url(#${id})` : undefined}>
      <circle cx={x} cy={y} r={78} fill="#f2d6bd" stroke={INK} strokeWidth={3} />
      <path d={`M ${x - 46} ${y - 30} L ${x - 14} ${y - 18} M ${x + 46} ${y - 30} L ${x + 14} ${y - 18}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={x - 26} cy={y - 4} r={6} fill={INK} />
      <circle cx={x + 26} cy={y - 4} r={6} fill={INK} />
      <path d={`M ${x - 30} ${y + 44} Q ${x} ${y + 24} ${x + 30} ${y + 44}`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);
const EggsView: React.FC<{ readonly now: number }> = ({ now }) => {
  const study = smooth(ramp(now, T.y2002 - 0.2, T.y2002 + 0.6));
  const shown = (i: number) => popAt(now, T.focus + i * 0.35);
  const hardLock = popAt(now, T.lessInfo);
  const otherLock = popAt(now, T.otherKids);
  const tip = Math.sin(now * 3) * 4;
  return (
    <g>
      <rect x={-20} y={-20} width={1960} height={1120} fill={EGG_BG} stroke="none" />
      <rect x={-20} y={FEET} width={1960} height={200} fill="#d9c7a8" stroke="none" />
      <path d={`M -20 ${FEET} L 1940 ${FEET}`} {...O} />
      {/* walking on eggshells */}
      <g opacity={1 - study}>
        {Array.from({ length: 14 }, (_, i) => (
          <ellipse key={i} cx={260 + i * 110 + (i % 2) * 30} cy={FEET - 18} rx={26} ry={34} fill="#fffaf0" {...O} />
        ))}
        <g transform={`translate(0 ${tip})`}>
          <YoungEthan x={1010} y={FEET - 40} s={1.4} freeze={0.6} />
        </g>
        <Chip x={1010} y={300} t="WALKING ON EGGSHELLS" p={popAt(now, T.eggshells)} size={34} fill={PAL.mustard} />
      </g>
      {/* the experiment: an angry face coming into focus in five steps */}
      {study > 0.01 && (
        <g opacity={study}>
          {blurOf.map((b, i) => {
            const k = shown(i);
            return k > 0.01 ? (
              <g key={i} opacity={Math.min(1, k * 1.5)}>
                <AngryFace x={STRIP.x0 + i * STRIP.gap} y={STRIP.y} blur={b} id={`aw-pollak-${i}`} />
                <Txt x={STRIP.x0 + i * STRIP.gap} y={STRIP.y + 160} t={`STEP ${i + 1}`} size={24} color="#5c6672" />
              </g>
            ) : null;
          })}
          {hardLock > 0.01 && (
            <g opacity={Math.min(1, hardLock * 1.5)}>
              <rect x={STRIP.x0 + STRIP.gap - 122} y={STRIP.y - 132} width={244} height={264} rx={18} fill="none" stroke={PAL.orange} strokeWidth={8} />
              <Chip x={STRIP.x0 + STRIP.gap} y={STRIP.y - 190} t="HARD HOME: ANGRY!" p={hardLock} size={24} fill={PAL.orange} color={PAL.paper} />
            </g>
          )}
          {otherLock > 0.01 && (
            <g opacity={Math.min(1, otherLock * 1.5)}>
              <rect x={STRIP.x0 + 4 * STRIP.gap - 122} y={STRIP.y - 132} width={244} height={264} rx={18} fill="none" stroke={PAL.blue} strokeWidth={8} />
              <Chip x={STRIP.x0 + 4 * STRIP.gap} y={STRIP.y - 190} t="OTHER KIDS: ANGRY" p={otherLock} size={24} fill={PAL.blue} color={PAL.paper} />
            </g>
          )}
        </g>
      )}
      <HostLive
        now={now}
        x={150}
        y={FEET}
        scale={0.58}
        facing={1}
        pose={now >= T.focus ? "free" : "hips"}
        rightArm={28}
        leftArm={now >= T.focus ? 100 : 30}
        pointer="up"
        mood={now >= T.lessInfo ? "surprised" : "thinking"}
      />
    </g>
  );
};
const EggsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const card = win(now, T.learned - 0.1, B6 - 0.3, 0.4, 0.3);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B5} x={HOUSE.kidX} y={HOUSE.upFloor - 200} color={EGG_BG} from={<HouseView now={B5} />} to={<EggsView now={now} />} />
        <EraBadge text="2002 · WISCONSIN" pop={win(now, T.y2002, T.learned, 0.5, 0.4)} />
        {now >= T.pollak - 0.05 && now < T.abused && (
          <g opacity={1 - smooth(ramp(now, T.abused - 0.4, T.abused))}>
            <NameTagPop now={now} at={T.pollak} x={760} y={200} name="Seth Pollak" sub="psychologist" />
            <NameTagPop now={now} at={T.sinha} x={1160} y={200} name="Pawan Sinha" sub="neuroscientist" />
          </g>
        )}
        {card > 0.01 && (
          <g opacity={card}>
            <LabCard x={960} y={820} w={980} badge="POLLAK & SINHA · 2002 · DEVELOPMENTAL PSYCHOLOGY" title="They saw anger coming early" accent={PAL.orange} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · McCrory 2011: the scanner
const FaceMini: React.FC<{ readonly x: number; readonly y: number; readonly mood: "calm" | "sad" | "angry"; readonly glow?: number }> = ({ x, y, mood, glow = 0 }) => (
  <g>
    {glow > 0.01 && <rect x={x - 70} y={x > 0 ? y - 70 : y} width={140} height={140} rx={16} fill="#ffcf6b" opacity={0.7 * glow} stroke="none" />}
    <rect x={x - 60} y={y - 60} width={120} height={120} rx={12} fill={PAL.paper} {...O} />
    <circle cx={x} cy={y - 4} r={36} fill={PAL.sand} {...O} />
    {mood === "angry" && <path d={`M ${x - 22} ${y - 20} L ${x - 6} ${y - 12} M ${x + 22} ${y - 20} L ${x + 6} ${y - 12}`} stroke={INK} strokeWidth={3} strokeLinecap="round" />}
    <circle cx={x - 12} cy={y - 6} r={3.5} fill={INK} />
    <circle cx={x + 12} cy={y - 6} r={3.5} fill={INK} />
    <path d={mood === "calm" ? `M ${x - 12} ${y + 12} L ${x + 12} ${y + 12}` : mood === "sad" ? `M ${x - 12} ${y + 16} Q ${x} ${y + 6} ${x + 12} ${y + 16}` : `M ${x - 14} ${y + 16} Q ${x} ${y + 8} ${x + 14} ${y + 16}`} fill="none" stroke={INK} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const ScanView: React.FC<{ readonly now: number }> = ({ now }) => {
  const brain = smooth(ramp(now, T.angry - 0.2, T.angry + 0.6));
  const amyg = smooth(ramp(now, T.amygdala, T.amygdala + 0.4));
  const ins = smooth(ramp(now, T.insula, T.insula + 0.4));
  return (
    <g>
      <ScannerRoom
        screen={
          <g>
            {(["calm", "sad", "angry"] as const).map((m, i) => (
              <g key={m} opacity={popAt(now, T.faces + i * 0.3) > 0.5 ? 1 : 0}>
                <FaceMini x={80 + i * 130} y={110} mood={m} glow={m === "angry" ? brain : 0} />
              </g>
            ))}
            {now >= T.maleFemale && <Txt x={210} y={232} t="MALE or FEMALE?" size={22} color={PAL.navy} />}
          </g>
        }
      >
        {/* a child in the scanner: small blanket + feet */}
        <g {...O}>
          <rect x={SCAN.bore + 60} y={SCAN.bedTop - 30} width={230} height={36} rx={16} fill={PAL.mustard} />
          <ellipse cx={SCAN.bore + 302} cy={SCAN.bedTop - 22} rx={12} ry={16} fill="#fffaf0" />
          <ellipse cx={SCAN.bore + 302} cy={SCAN.bedTop - 4} rx={12} ry={15} fill="#fffaf0" />
        </g>
      </ScannerRoom>
      <Chip x={SCAN.bore} y={290} t="HEALTHY CHILDREN" p={popAt(now, T.healthy) * (1 - brain)} size={28} fill={PAL.skyLight} color={PAL.navy} />
      <Chip x={SCAN.bore} y={350} t="SOME: VIOLENCE AT HOME" p={popAt(now, T.violence) * (1 - brain)} size={24} color={PAL.navy} />
      {brain > 0.01 && (
        <g opacity={brain}>
          <rect x={300} y={140} width={1000} height={620} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
          <BrainSide x={800} y={440} s={1.0} insula={ins} now={now} />
          {amyg > 0.01 && (
            <g opacity={amyg}>
              <circle cx={780} cy={520} r={30} fill="#ffcf6b" opacity={0.5 + 0.3 * Math.sin(now * 5)} stroke="none" />
              <circle cx={780} cy={520} r={15} fill={PAL.bad} stroke={INK} strokeWidth={2} />
            </g>
          )}
          <Chip x={560} y={640} t="AMYGDALA" p={popAt(now, T.amygdala)} size={28} fill={PAL.bad} color={PAL.paper} />
          <path d="M 640 625 L 765 530" stroke={INK} strokeWidth={3} opacity={amyg} />
          <Chip x={1060} y={250} t="ANTERIOR INSULA" p={popAt(now, T.insula)} size={28} fill={PAL.orange} color={PAL.paper} />
          <path d="M 1000 270 L 810 470" stroke={INK} strokeWidth={3} opacity={ins} />
        </g>
      )}
      <HostLive
        now={now}
        x={180}
        y={FEET}
        scale={0.64}
        facing={1}
        pose={(now >= T.healthy && now < T.noMatter) || now >= T.angry ? "free" : "hips"}
        rightArm={28}
        leftArm={(now >= T.healthy && now < T.noMatter) || now >= T.angry ? 100 : 30}
        pointer="up"
        mood={now >= T.angry ? "surprised" : "thinking"}
      />
    </g>
  );
};
const ScanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Svg>
        <Wipe now={now} at={B6} x={960} y={900} color="#e4f1f4" from={<EggsView now={B6} />} to={<ScanView now={now} />} />
        <EraBadge text="2011 · LONDON (UCL)" pop={win(now, T.y2011, T.angry, 0.5, 0.4)} />
        <PersonIntro now={now} at={T.mccrory} dur={3.0} src="aware/people/mccrory.jpg" name="Eamon McCrory" sub="psychologist, UCL" credit="Photo: Eamon McCrory · CC BY-SA 4.0" />
        <Chip x={1480} y={1010} t="THE EMOTION DIDN'T MATTER" p={popAt(now, T.noMatter) * (1 - smooth(ramp(now, T.angry - 0.2, T.angry + 0.2)))} size={26} />
      </Svg>
    </AbsoluteFill>
  );
};

/** Part 5's last frame (the scanner + brain card): Part 6 opens on it. */
export const Part5End: React.FC<{ readonly now: number }> = ({ now }) => <ScanView now={now} />;

export const CH5_SCENES: SceneDef[] = [
  { from: A0, to: B1, C: TmsScene },
  { from: B1, to: B2, C: OfficeScene },
  { from: B2, to: B3, C: CorridorScene },
  { from: B3, to: B4, C: GenesScene },
  { from: B4, to: B5, C: HouseScene },
  { from: B5, to: B6, C: EggsScene },
  { from: B6, to: PART5_END + 1.5, C: ScanScene },
];

// Light cues; no heavy cues in Part 5 (the key + footsteps beat stays soft).
export const CH5_SFX: SfxCue[] = [
  { at: T.disrupted + 0.2, name: "whoosh-soft" },
  { at: T.pulses, name: "click" },
  { at: T.pulses + 0.3, name: "click" },
  { at: T.leaked, name: "swipe" },
  { at: T.leaked + 0.6, name: "pop" },
  { at: T.flood, name: "whoosh-soft" },
  { at: T.notice, name: "pop-small" },
  { at: B1 + 0.02, name: "whoosh" },
  { at: T.monday, name: "pop-small" },
  { at: T.typing, name: "click" },
  { at: T.typing + 0.4, name: "click" },
  { at: T.sighing, name: "pop-small" },
  { at: T.manager, name: "whoosh-soft" },
  { at: T.none, name: "pop" },
  { at: T.soaks, name: "swipe" },
  { at: T.noon, name: "clock-tick" },
  { at: T.noon + 0.4, name: "pop" },
  { at: B2 + 0.02, name: "whoosh-soft" },
  { at: B2 + 1.1, name: "click" },
  { at: T.introversion, name: "pop-small" },
  { at: T.dontLike, name: "pop-small" },
  { at: T.noFaces, name: "swipe" },
  { at: T.onlyYours, name: "sparkle-twinkle" },
  { at: B3 + 0.02, name: "whoosh" },
  { at: T.genes, name: "pop" },
  { at: T.study2021, name: "swipe" },
  { at: T.half, name: "ding" },
  { at: T.life + 0.4, name: "whoosh-soft" },
  { at: B4 + 0.02, name: "whoosh-soft" },
  { at: T.keys + 0.4, name: "click" },
  { at: T.keyTurn, name: "pop-small" },
  { at: T.steps, name: "pop-small" },
  { at: T.sigh, name: "pop-small" },
  { at: T.working, name: "swipe" },
  { at: T.working + 1.0, name: "swipe" },
  { at: T.safe, name: "ding" },
  { at: B5 + 0.02, name: "whoosh" },
  { at: T.eggshells, name: "pop" },
  { at: T.y2002, name: "swipe" },
  { at: T.pollak, name: "pop-small" },
  { at: T.sinha, name: "pop-small" },
  { at: T.focus, name: "camera-shutter" },
  { at: T.lessInfo, name: "ding" },
  { at: T.otherKids, name: "pop" },
  { at: T.learned, name: "swipe" },
  { at: B6 + 0.02, name: "whoosh-soft" },
  { at: T.mccrory, name: "camera-shutter" },
  { at: T.healthy, name: "pop-small" },
  { at: T.faces, name: "pop-small" },
  { at: T.maleFemale, name: "click" },
  { at: T.noMatter, name: "pop" },
  { at: T.angry, name: "swipe" },
  { at: T.amygdala, name: "ding" },
  { at: T.insula, name: "sparkle-twinkle" },
];
