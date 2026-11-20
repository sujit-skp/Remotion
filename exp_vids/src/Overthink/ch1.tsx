// Story 12 · CHAPTER 1 — THE ENGINE THAT NEVER IDLES (10:52 PM), HOOK_END → skit 1 → the 11:30 wipe.
//  A  HEAD ROOM (after the dive): Loop at the projector; on "For a long time" the screen shows Trump's Mind Lab →
//     ScreenThrough into it.
//  B  MIND LAB · scanner corner: a volunteer presses a button, the monitor's brain lights "task" spots ("Solve this.
//     Press that.") → "got busier when the task stopped": task spots fade, the default-mode spots bloom (TASK / REST).
//  C  MIND LAB · board: Raichle (name tag, no free photo) by the board; DEFAULT MODE NETWORK card + PNAS 2001 chip →
//     the big brain with MEMORIES · TOMORROW · ME · OTHERS → ticks ("not a flaw") → an engine gear that never stops +
//     an UNFINISHED sticky note.
//  D  MIND LAB · the frame: a phone pinging three questions (Killingsworth & Gilbert, Harvard, 2010) → back to the
//     board: 46.9 % + 2,250 adults → FOCUSED vs WANDERING faces → hand caption "A wandering mind is an unhappy mind."
//  E  (Part 2) the frame shows the bare room → ScreenThrough into LAB BAY 1: the 2014 Virginia study (chair, one
//     button, 15:00 timer; coin ✗; tally 12 / 18 men, 6 / 24 women; Wilson et al. 2014).
//  F  lavender MatchFill → HEAD ROOM: a beach daydream drifts by, then the projector snaps to the four words and the
//     wheel speeds up ("It circles") → EyeOut through the left eye window into the living room.
//  G  SKIT 1 on the sofa: Noah + a small Loop on the sofa arm (speaker bounce, no mouths) → coral MatchFill (time jump).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HOOK_END, T as TH } from "./hook";
import { win } from "./lib/bits";
import { LoopBrain, NameTag, Noah, PAL, Person, Raichle } from "./lib/cast";
import { HostLive } from "./lib/host";
import { BigNum, BoardTitle, BrainSide, CHALK, Mark, Src, Sticky, Tally, VsPanels, ease, lerp, pop } from "./lib/kit";
import { Monitor, O } from "./lib/places";
import { Inset, bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, BOARD, FLAT, FLAT_W, FRAME, Flat, HEAD, HEAD_W, Headroom, LAB, LAB_W, LabBays, MindLab, SCREEN, SeatChair } from "./lib/sets";
import { EyeOut, MatchFill, ScreenThrough } from "./lib/transitions";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen, rectOnScreen } from "./lib/view";
import { at, endOf } from "./lib/words";

const INK = PAL.ink;
const A0 = TH.long - 1;
export const T1 = {
  long: TH.long,
  solve: at("Solve this", A0),
  press: at("Press that", A0),
  lit: at("what lit up", A0),
  odd: at("did something odd", A0),
  busier: at("got busier", A0),
  stopped: at("the task stopped", A0),
  y2001: at("In 2001", A0),
  raichle: at("Marcus Raichle", A0),
  dmode: at("default mode", A0),
  dmn: at("default mode network", A0),
  part: at("It's the part of the brain", A0),
  daydream: at("When you daydream", A0),
  remember: at("Remember", at("When you daydream", A0)),
  imagine: at("Imagine tomorrow", A0),
  yourself: at("about yourself", A0),
  others: at("about other people", A0),
  flaw: at("That's not a flaw", A0),
  plan: at("It's how you plan", A0),
  engine: at("an engine that never really idles", A0),
  unfinished: at("unfinished business", A0),
  often: at("How often does that engine run", A0),
  y2010: at("In 2010", A0),
  killing: at("Matthew Killingsworth", A0),
  app: at("an iPhone app", A0),
  pinged: at("pinged people", A0),
  about: at("About two thousand", A0),
  nearly: at("Nearly forty-seven percent", A0),
  less: at("And people were less happy", A0),
  wandered: at("while their minds wandered", A0),
  focused: at("when they were focused", A0),
  title: at("The title of their paper", A0),
  wmind: at("A wandering mind is an unhappy mind", A0),
  wmindEnd: endOf("A wandering mind is an unhappy mind", A0),
  dislike: at("Here's how much we dislike", A0),
  y2014: at("In a 2014 study", A0),
  bare: at("sat in a bare room", A0),
  fifteen: at("fifteen minutes", A0),
  button: at("There was a button", A0),
  shock: at("mild electric shock", A0),
  felt: at("They had already felt", A0),
  pay: at("would pay money", A0),
  twelve: at("Twelve of the eighteen men", A0),
  six: at("So did six", A0),
  mw: at("Mind-wandering isn't always overthinking", A0),
  happy: at("a happy daydream", A0),
  finds: at("finds something unfinished", A0),
  threat: at("might be a threat", A0),
  stops: at("it stops wandering", A0),
  circles: at("It circles", A0),
  found: at("Noah's mind has found four words", A0),
};
const SK1 = skitWin(1);

// ================================================================= A · head room → screen into the Mind Lab
const ST1 = { start: T1.long + 0.9, dur: 1.2 };
const HEADA_KEYS: readonly CamKey[] = [
  [0, 1.0, 1000, 540],
  [T1.long, 1.0, 1000, 540],
  [ST1.start, 1.08, 1180, 380],
];

// ================================================================= B–E · Mind Lab
const ML_KEYS: readonly CamKey[] = [
  [0, 1.0, 3320, 540],
  [T1.y2001 - 0.4, 1.0, 3320, 540],
  [T1.y2001 + 1.2, 1.0, 960, 540],
  [T1.often - 0.2, 1.0, 960, 540],
  [T1.often + 1.3, 1.25, 2200, 440],
  [T1.about - 0.4, 1.25, 2200, 440],
  [T1.about + 0.9, 1.0, 960, 540],
  [T1.dislike - 0.2, 1.0, 960, 540],
  [T1.dislike + 1.4, 1.25, 2200, 420],
];
const ST2 = { start: T1.dislike + 1.6, dur: 1.2 };
const MON = { x: LAB.monitor, y: 905 - 40 };
const CONSOLE = 3420;

/** The monitor screen (local 360 × 230): brain with task / rest spots + label. */
const MonitorBrain: React.FC<{ readonly now: number }> = ({ now }) => {
  const task = ease(now, T1.solve, T1.solve + 0.4) * (1 - ease(now, T1.stopped - 0.2, T1.stopped + 0.6));
  const rest = ease(now, T1.stopped, T1.stopped + 0.8);
  const flick = now > T1.press && now < T1.lit + 0.6 ? 0.75 + 0.25 * Math.sin(now * 18) : 1;
  return (
    <g>
      <rect x={0} y={0} width={360} height={230} fill="#16222f" stroke="none" />
      <BrainSide x={180} y={128} s={0.32} task={task * flick} dmn={rest} />
      {task > 0.3 && <Txt x={180} y={36} t="TASK" size={30} color="#7fb3e8" />}
      {rest > 0.3 && <Txt x={180} y={36} t="REST" size={30} color={PAL.mustard} />}
    </g>
  );
};

/** Board content (world coords, inside BOARD). */
const BoardA: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  // 1) default mode network card + brain with four tags
  const dmnOut = 1 - ease(now, T1.about - 0.6, T1.about - 0.1);
  const title = pop(now, T1.raichle) * dmnOut;
  const brain = ease(now, T1.part - 0.2, T1.part + 0.6) * dmnOut;
  const tags = [
    { t: "MEMORIES", at: T1.remember, x: cx - 400, y: 300 },
    { t: "TOMORROW", at: T1.imagine, x: cx + 400, y: 300 },
    { t: "ME", at: T1.yourself, x: cx - 400, y: 560 },
    { t: "OTHERS", at: T1.others, x: cx + 400, y: 560 },
  ];
  const ticks = ease(now, T1.plan, T1.plan + 0.6);
  const gear = pop(now, T1.engine) * dmnOut;
  const note = pop(now, T1.unfinished) * dmnOut;
  // 2) 46.9 % + faces
  const numOut = 1 - ease(now, T1.dislike + 0.4, T1.dislike + 1.0);
  return (
    <g>
      {title > 0.01 && (
        <g opacity={Math.min(1, title)}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="THE DEFAULT MODE NETWORK" p={title} size={50} />
        </g>
      )}
      <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Raichle et al. · PNAS · 2001" p={pop(now, T1.dmode) * (1 - ease(now, T1.part, T1.part + 0.4))} />
      {brain > 0.01 && (
        <g opacity={brain}>
          <BrainSide x={cx} y={470} s={0.78} dmn={ease(now, T1.part, T1.part + 0.8)} pulse={Math.sin(now * 3)} />
          {gear > 0.01 && (
            <g transform={`translate(${cx - 10} 420) rotate(${(now - T1.engine) * 120}) scale(${Math.min(1, gear)})`} {...O} strokeWidth={3}>
              {Array.from({ length: 8 }, (_, i) => (
                <rect key={i} x={-9} y={-56} width={18} height={24} rx={4} fill={PAL.mustard} transform={`rotate(${i * 45})`} />
              ))}
              <circle cx={0} cy={0} r={38} fill={PAL.mustard} />
              <circle cx={0} cy={0} r={12} fill={PAL.paper} />
            </g>
          )}
          {tags.map((g) => {
            const p = pop(now, g.at);
            if (p <= 0.01) return null;
            const w = g.t.length * 26 + 60;
            return (
              <g key={g.t} transform={`translate(${g.x} ${g.y}) scale(${Math.min(1.1, p)})`}>
                <rect x={-w / 2} y={-32} width={w} height={58} rx={14} fill={PAL.paper} {...O} />
                <Txt x={0} y={10} t={g.t} size={32} color={PAL.navy} />
                {ticks > 0.01 && <g opacity={ticks}><Mark x={w / 2 + 8} y={-30} kind="tick" r={18} /></g>}
              </g>
            );
          })}
          <Sticky x={cx + 360} y={680} lines={["UNFINISHED", "BUSINESS"]} p={note} rot={4} w={260} size={30} />
        </g>
      )}
      {/* 46.9 % */}
      {now > T1.about - 0.2 && numOut > 0.01 && (
        <g opacity={numOut}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="WHERE WAS YOUR MIND?" p={pop(now, T1.about - 0.1)} size={48} />
          <BigNum x={cx} y={360} now={now} at={T1.nearly} count={46.9} dp={1} suffix=" %" cap="of the time: somewhere else" size={150} />
          {pop(now, T1.about) > 0.01 && now < T1.nearly && <Txt x={cx} y={360} t="2,250 adults" size={90} color={CHALK} />}
          <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Killingsworth & Gilbert · Science · 2010" p={pop(now, T1.nearly + 0.6)} />
          <VsPanels
            x={cx}
            y={575}
            w={380}
            hgt={140}
            a={{ h: "FOCUSED", lines: ["happier"], mark: "tick" }}
            b={{ h: "WANDERING", lines: ["less happy"], mark: "cross" }}
            pa={pop(now, T1.focused)}
            pb={pop(now, T1.wandered)}
          />
        </g>
      )}
    </g>
  );
};

/** The frame: a phone pinging three questions (world, inside FRAME). */
const FramePhone: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = ease(now, T1.often + 0.6, T1.often + 1.2) * (1 - ease(now, T1.dislike + 0.3, T1.dislike + 0.9));
  if (p <= 0.01) return null;
  const qs = ["What are you doing?", "What are you thinking about?", "How do you feel?"];
  const cx = FRAME.x + 190;
  const cy = FRAME.y + FRAME.h / 2;
  return (
    <g opacity={p}>
      <rect x={FRAME.x} y={FRAME.y} width={FRAME.w} height={FRAME.h} fill="#e9f1fb" stroke="none" />
      <g {...O}>
        <rect x={cx - 90} y={cy - 170} width={180} height={340} rx={28} fill={PAL.navy} />
        <rect x={cx - 76} y={cy - 150} width={152} height={290} rx={14} fill="#f4f6fb" />
        <circle cx={cx} cy={cy - 60} r={34} fill={PAL.coral} />
      </g>
      <Txt x={cx} y={cy - 48} t="!" size={44} color={PAL.paper} />
      {qs.map((q, i) => {
        const k = pop(now, T1.pinged + i * 0.45);
        if (k <= 0.01) return null;
        const w = q.length * 15.5 + 50;
        const y = FRAME.y + 120 + i * 140;
        return (
          <g key={q} transform={`translate(${FRAME.x + 300 + w / 2} ${y}) scale(${Math.min(1.1, k)})`}>
            <rect x={-w / 2} y={-34} width={w} height={62} rx={18} fill={PAL.paper} {...O} />
            <path d={`M ${-w / 2 + 4} 0 L ${-w / 2 - 24} 12 L ${-w / 2 + 6} 18`} fill={PAL.paper} {...O} />
            <Txt x={0} y={8} t={q} size={28} color={PAL.navy} />
          </g>
        );
      })}
      <Src x={FRAME.x + FRAME.w / 2} y={FRAME.y + FRAME.h + 70} t="Killingsworth & Gilbert · Harvard · 2010" p={pop(now, T1.killing)} size={28} />
    </g>
  );
};

export const MindLabA: React.FC<{ readonly now: number; readonly keys?: readonly CamKey[] }> = ({ now, keys = ML_KEYS }) => {
  const pressing = win(now, T1.solve - 0.1, T1.lit + 0.5);
  const hostPoint = win(now, T1.y2001 + 0.6, T1.often - 0.3) + win(now, T1.about + 0.5, T1.dislike);
  return (
    <SafeShot now={now} keys={keys} worldW={LAB_W}>
      <MindLab frameEmpty>
        <BoardA now={now} />
        <FramePhone now={now} />
        {/* the bare room shown in the frame before ScreenThrough (same cover-fit mapping) */}
        {now > ST2.start - 1.2 && (
          <Inset x={FRAME.x} y={FRAME.y} w={FRAME.w} h={FRAME.h} o={ease(now, ST2.start - 1.2, ST2.start - 0.4)}>
            <BareRoom now={now} keys={BARE_KEYS} />
          </Inset>
        )}
        <Monitor x={MON.x} y={905} w={360} h={230}>
          <MonitorBrain now={now} />
        </Monitor>
        <g {...O}>
          <rect x={CONSOLE - 40} y={905 - 230} width={80} height={230} rx={8} fill="#9aa3ad" />
          <rect x={CONSOLE - 60} y={905 - 250} width={120} height={30} rx={8} fill="#c9d1db" />
          <circle cx={CONSOLE} cy={905 - 262 + 6 * pressing} r={24} fill={PAL.coral} />
        </g>
        <Person n={4} x={CONSOLE + 120} y={905} scale={1.35} facing={-1} expression="neutral" leftArm={20 + 70 * pressing} rightArm={20} />
        <Raichle x={LAB.hostR - 10} y={905} scale={1.35} facing={-1} expression="happy" leftArm={14} rightArm={14 + 40 * win(now, T1.part, T1.flaw)} opacity={ease(now, T1.y2001, T1.y2001 + 0.5) * (1 - ease(now, T1.often, T1.often + 0.5))} />
        {pop(now, T1.raichle) > 0.01 && now < T1.part && <NameTag x={LAB.hostR - 40} y={330} name="MARCUS RAICHLE" sub="neurologist · St. Louis" />}
        <HostLive now={now} x={LAB.hostL} y={905} scale={0.7} pose={hostPoint > 0.5 ? "free" : "rest"} leftArm={20} rightArm={hostPoint > 0.5 ? 115 : 20} pointer={hostPoint > 0.5 ? "point" : "up"} mood={now > T1.less && now < T1.dislike ? "worried" : "happy"} look={0.5} />
      </MindLab>
    </SafeShot>
  );
};
const MindLabOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <HandCaption now={now} text="A wandering mind is an unhappy mind." start={T1.wmind} end={T1.wmindEnd} hide={T1.dislike + 0.4} x={1000} y={1000} size={60} />
);

// ================================================================= E · lab bay 1: the 2014 Virginia study
const BARE_KEYS: readonly CamKey[] = [
  [0, 1.0, 900, 540],
  [T1.felt - 0.3, 1.0, 900, 540],
  [T1.felt + 0.8, 1.2, 1000, 520],
  [T1.twelve - 0.4, 1.2, 1000, 520],
  [T1.twelve + 0.8, 1.0, 960, 540],
];
const BUTTON = { x: 1120, y: 905 - 200 };
export const BareRoom: React.FC<{ readonly now: number; readonly keys: readonly CamKey[] }> = ({ now, keys }) => {
  const left = Math.max(0, 15 * 60 - Math.max(0, now - T1.fifteen) * 40);
  const mm = Math.floor(left / 60);
  const ss = Math.floor(left % 60);
  const press = win(now, T1.twelve + 0.2, T1.twelve + 0.9, 0.2, 0.3);
  const zap = win(now, T1.twelve + 0.55, T1.twelve + 0.95, 0.05, 0.25);
  const coin = pop(now, T1.pay);
  const tallyIn = [ease(now, T1.twelve, T1.twelve + 1.6), ease(now, T1.six, T1.six + 1.6)];
  return (
    <SafeShot now={now} keys={keys} worldW={BAYS_W}>
      <LabBays>
        <g {...O}>
          <rect x={BAY(0) + 380} y={150} width={220} height={110} rx={14} fill={PAL.navy} />
          <rect x={BAY(0) + 396} y={166} width={188} height={78} rx={8} fill="#1d2433" />
        </g>
        <Txt x={BAY(0) + 490} y={222} t={`${mm}:${String(ss).padStart(2, "0")}`} size={50} color="#ffb35e" />
        <SeatChair x={680} facing={1} c="#7a8696" />
        <Person n={0} x={700} y={905} scale={1.5} sitting expression={now > T1.felt && now < T1.twelve ? "worried" : "neutral"} rightArm={20 + 55 * press} />
        <g {...O}>
          <rect x={BUTTON.x - 120} y={905 - 180} width={240} height={180} rx={10} fill="#e7ddcc" />
          <rect x={BUTTON.x - 60} y={BUTTON.y - 40} width={120} height={40} rx={10} fill="#9aa3ad" />
          <circle cx={BUTTON.x} cy={BUTTON.y - 50 + 6 * press} r={30} fill={PAL.mustard} />
          <path d={`M ${BUTTON.x + 4} ${BUTTON.y - 72} L ${BUTTON.x - 10} ${BUTTON.y - 48} L ${BUTTON.x + 4} ${BUTTON.y - 48} L ${BUTTON.x - 6} ${BUTTON.y - 26}`} stroke={INK} strokeWidth={4} fill="none" />
        </g>
        {zap > 0.01 && <path d={`M ${BUTTON.x - 140} ${BUTTON.y - 150} l 30 40 l -24 6 l 34 44`} stroke={PAL.mustard} strokeWidth={8} fill="none" opacity={zap} strokeLinecap="round" />}
        {coin > 0.01 && now < T1.twelve && (
          <g transform={`translate(${BUTTON.x} ${BUTTON.y - 210}) scale(${Math.min(1.1, coin)})`}>
            <circle cx={-50} cy={0} r={38} fill="#f2c94c" {...O} />
            <Txt x={-50} y={13} t="$" size={40} color={PAL.navy} />
            <Mark x={40} y={0} kind="cross" r={32} />
          </g>
        )}
        {/* teal mini-board with the tally */}
        {tallyIn[0] > 0.01 && (
          <g opacity={Math.min(1, tallyIn[0] * 2)}>
            <rect x={BAY(0) + 240} y={290} width={620} height={330} rx={16} fill="#2f6f66" {...O} />
            <Tally x={BAY(0) + 400} y={400} rows={[{ label: "MEN", n: 12, of: 18, c: PAL.orange }, { label: "WOMEN", n: 6, of: 24, c: PAL.sky }]} p={tallyIn} gap={130} maxW={300} />
          </g>
        )}
        <Src x={BAY(0) + 550} y={680} t="Wilson et al. · Science · 2014" p={pop(now, T1.twelve + 0.5)} size={28} />
        {pop(now, T1.y2014) > 0.01 && now < T1.felt && <Txt x={BAY(0) + 550} y={350} t="UNIVERSITY OF VIRGINIA · 2014" size={34} color={PAL.navy} />}
      </LabBays>
    </SafeShot>
  );
};

// ================================================================= F · head room: daydream → the four words
const MF1 = { start: T1.mw - 0.6, dur: 0.5 };
const HEADB_KEYS: readonly CamKey[] = [
  [0, 1.0, 1450, 540],
  [T1.stops - 0.3, 1.0, 1450, 540],
  [T1.found, 1.0, 2200, 520],
  [SK1.start - 1.6, 1.15, HEAD.eyeL, 330],
];
const EYE1 = { start: SK1.start - 1.5, dur: 1.2 };
const HeadB: React.FC<{ readonly now: number }> = ({ now }) => {
  const dream = win(now, T1.happy - 0.3, T1.stops, 0.5, 0.4);
  const snap = now > T1.stops;
  const speed = snap ? 20 + 160 * ease(now, T1.circles, T1.found + 1) : 12;
  return (
    <SafeShot now={now} keys={HEADB_KEYS} worldW={HEAD_W}>
      <Headroom wheel={(now - T1.mw) * speed} outside="evening">
        {snap ? (
          <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + SCREEN.h / 2 + 18} t="Can we talk tomorrow?" size={56} color={PAL.navy} />
        ) : (
          <g opacity={dream}>
            <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="#bfe6f5" stroke="none" />
            <path d={`M ${SCREEN.x} ${SCREEN.y + 300} Q ${SCREEN.x + 350} ${SCREEN.y + 260} ${SCREEN.x + SCREEN.w} ${SCREEN.y + 300} L ${SCREEN.x + SCREEN.w} ${SCREEN.y + SCREEN.h} L ${SCREEN.x} ${SCREEN.y + SCREEN.h} Z`} fill="#f6dfa8" stroke="none" />
            <circle cx={SCREEN.x + 560} cy={SCREEN.y + 100} r={50} fill="#ffd75e" {...O} />
            <path d={`M ${SCREEN.x + 160} ${SCREEN.y + 300} L ${SCREEN.x + 175} ${SCREEN.y + 150} M ${SCREEN.x + 175} ${SCREEN.y + 150} q -60 -10 -90 30 M ${SCREEN.x + 175} ${SCREEN.y + 150} q 60 -10 90 30`} stroke="#3d7a4a" strokeWidth={8} fill="none" />
          </g>
        )}
        {snap && now > T1.circles && (
          <g>
            {["Can", "we", "talk", "tomorrow?"].map((w, i) => {
              const a = (now - T1.circles) * 2 + (i * Math.PI) / 2;
              return (
                <g key={w} opacity={ease(now, T1.circles, T1.circles + 0.6)}>
                  <rect x={2700 + Math.cos(a) * 380 - w.length * 11 - 18} y={600 + Math.sin(a) * 140 - 30} width={w.length * 22 + 36} height={50} rx={18} fill={PAL.paper} {...O} />
                  <Txt x={2700 + Math.cos(a) * 380} y={600 + Math.sin(a) * 140 + 8} t={w} size={28} color={PAL.navy} />
                </g>
              );
            })}
          </g>
        )}
        <LoopBrain x={HEAD.projector + 360 + lerp(0, 980, ease(now, T1.threat, T1.circles))} y={905} scale={0.9} mood={snap ? "scared" : "happy"} leftArm={snap ? 60 : 20} rightArm={snap ? 60 : 40} walkPhase={now > T1.threat && now < T1.circles ? now * 9 : undefined} />
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= G · skit 1 on the sofa
const SKIT_KEYS: readonly CamKey[] = [[0, 1.3, 1200, 560]];
export const SofaSkit: React.FC<{ readonly now: number; readonly hour?: "evening" | "night"; readonly keys?: readonly CamKey[] }> = ({ now, hour = "evening", keys = SKIT_KEYS }) => (
  <SafeShot now={now} keys={keys} worldW={FLAT_W}>
    <Flat hour={hour} clock="10:58">
      <Noah x={FLAT.sofa - 80} y={905 + bounce("NOAH", now)} scale={1.5} sitting expression="neutral" hold={<rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={INK} strokeWidth={1.4} />} />
      <LoopBrain x={FLAT.sofa + 250} y={905 - 250 + bounce("BRAIN", now)} scale={0.42} mood={now > SK1.start + 4 ? "worried" : "shock"} leftArm={40} rightArm={70} />
    </Flat>
  </SafeShot>
);
const MF2 = { start: SK1.end + 0.05, dur: 0.45 };

// ================================================================= the scene list
const Ch1Body: React.FC<{ readonly now: number }> = ({ now }) => {
  // A: head room → ScreenThrough into the Mind Lab
  if (now < ST1.start + ST1.dur) {
    const head = (
      <g>
        <SafeShot now={now} keys={HEADA_KEYS} worldW={HEAD_W}>
          <Headroom wheel={(now - TH.inside) * 20} outside="evening">
            <Inset x={SCREEN.x} y={SCREEN.y} w={SCREEN.w} h={SCREEN.h} o={ease(now, T1.long, T1.long + 0.6)}>
              <MindLabA now={now} />
            </Inset>
            {now < T1.long + 0.6 && <Txt x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + SCREEN.h / 2 + 18} t="Can we talk tomorrow?" size={56} color={PAL.navy} />}
            <LoopBrain x={HEAD.projector + 330} y={905} scale={0.9} mood="worried" leftArm={20} rightArm={60} />
          </Headroom>
        </SafeShot>
      </g>
    );
    if (now < ST1.start) return head;
    return <ScreenThrough now={now} start={ST1.start} dur={ST1.dur} rect={rectOnScreen(HEADA_KEYS, now, SCREEN, HEAD_W)} outer={head} inner={<MindLabA now={now} />} />;
  }
  // B–D: the Mind Lab, then into the frame (E)
  if (now < ST2.start + ST2.dur) {
    const lab = (
      <g>
        <MindLabA now={now} />
        <MindLabOverlay now={now} />
      </g>
    );
    if (now < ST2.start) return lab;
    return <ScreenThrough now={now} start={ST2.start} dur={ST2.dur} rect={rectOnScreen(ML_KEYS, now, FRAME, LAB_W)} outer={lab} inner={<BareRoom now={now} keys={BARE_KEYS} />} />;
  }
  // E: the bare room → lavender fill
  if (now < MF1.start + MF1.dur) {
    if (now < MF1.start) return <BareRoom now={now} keys={BARE_KEYS} />;
    return <MatchFill now={now} start={MF1.start} dur={MF1.dur} x={BUTTON.x - 40} y={BUTTON.y - 50} color="#cdb6e0" mode="fill" from={<BareRoom now={now} keys={BARE_KEYS} />} />;
  }
  // F: head room (reveal), then EyeOut into the living room
  if (now < EYE1.start + EYE1.dur) {
    const head = <HeadB now={now} />;
    if (now < MF1.start + 2 * MF1.dur) return <MatchFill now={now} start={MF1.start + MF1.dur} dur={MF1.dur} x={960} y={540} color="#cdb6e0" mode="reveal" to={head} />;
    if (now < EYE1.start) return head;
    return <EyeOut now={now} start={EYE1.start} dur={EYE1.dur} eye={circleOnScreen(HEADB_KEYS, now, { x: HEAD.eyeL, y: 250, r: 110 }, HEAD_W)} inside={head} outside={<SofaSkit now={now} />} />;
  }
  // G: skit 1, then the coral time-jump fill (ch2 reveals the bedroom)
  if (now < MF2.start) return <SofaSkit now={now} />;
  return <MatchFill now={now} start={MF2.start} dur={MF2.dur} x={960} y={480} color={PAL.navy} mode="fill" from={<SofaSkit now={now} />} />;
};

export const CH1_END = MF2.start + MF2.dur;
export const CH1_SCENES = [mkScene("Ch1", HOOK_END, CH1_END, Ch1Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH1_SFX: SfxCue[] = [
  c(T1.long + 0.2, "whoosh-soft"),
  c(ST1.start + 0.1, "whoosh"),
  c(T1.solve, "click"),
  c(T1.press, "click"),
  c(T1.lit, "pop-small"),
  c(T1.stopped, "sparkle-twinkle"),
  c(T1.y2001 + 0.2, "whoosh-soft"),
  c(T1.raichle, "pop"),
  c(T1.dmn, "ding"),
  c(T1.part, "whoosh-soft"),
  c(T1.remember, "pop-small"),
  c(T1.imagine, "pop-small"),
  c(T1.yourself, "pop-small"),
  c(T1.others, "pop-small"),
  c(T1.plan, "ding"),
  c(T1.engine, "clank"),
  c(T1.unfinished, "pop"),
  c(T1.often + 0.2, "whoosh-soft"),
  c(T1.pinged, "pop"),
  c(T1.pinged + 0.45, "pop-small"),
  c(T1.pinged + 0.9, "pop-small"),
  c(T1.about + 0.2, "swipe"),
  c(T1.nearly, "ding"),
  c(T1.wandered, "pop"),
  c(T1.focused, "pop"),
  c(T1.wmind, "marker"),
  c(T1.dislike + 0.3, "whoosh-soft"),
  c(ST2.start + 0.1, "whoosh"),
  c(T1.fifteen, "clock-tick"),
  c(T1.button, "click"),
  c(T1.pay, "coins"),
  c(T1.twelve + 0.55, "neuron-zap", 0.25),
  c(T1.twelve + 0.3, "pop-small"),
  c(T1.six, "pop-small"),
  c(MF1.start, "whoosh-soft"),
  c(T1.happy, "sea-waves-synth", 0.5),
  c(T1.stops, "click"),
  c(T1.circles, "squeak"),
  c(T1.found, "whoosh"),
  c(EYE1.start + 0.1, "whoosh-soft"),
  c(SK1.start + 4.2, "boing"),
  c(MF2.start, "whoosh-soft"),
];
