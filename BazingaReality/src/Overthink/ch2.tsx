// Story 12 · CHAPTER 2 — DON'T THINK OF A WHITE BEAR (11:30 PM), CH1_END → the end of skit 2.
//  A  BEDROOM, 11:30 PM (navy reveal): Noah in bed, eyes open; clock banner; "worst decision" (Trump winces at the
//     window side) → Dostoevsky: real portrait first (PersonIntro, Perov 1872, public domain) → the quote page on the wall
//     ("Winter Notes on Summer Impressions · 1863").
//  B  through the page into LAB BAY 2 (1987): Wegner (name tag; no free photo), a volunteer at a desk with a bell and a
//     microphone; a white bear peeks from her thought bubble; DING × n, a counter; the rebound bars (TRIED NOT TO FIRST vs
//     NEVER TRIED); "ironic process" → lavender MatchFill into…
//  C  HEAD ROOM · cabinet: the GUARD's torch beam finds the bear wherever it lands → "the meeting? let me check" → a
//     drawer spits MEETING papers → Masicampo & Baumeister: every UNFINISHED drawer rattles → a sticky plan shuts one
//     drawer → the "?" lands on top. (Part 3 →) Loop in a hard hat + clipboard, WORKING ON IT; Wells's beliefs as sticky
//     notes → Borkovec: at the projector a scary picture; Loop piles word balloons in front of it; a small FEAR blob
//     behind stays the same size → glide to the left eye → EyeOut into…
//  D  SKIT 2 in bed (Loop small, standing on the bed).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CH1_END } from "./ch1";
import { win } from "./lib/bits";
import { Guard, LoopBrain, LoopGear, NameTag, NoahLying, PAL, Person, Wegner, WhiteBear } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Bars, ClockBanner, Mark, Src, Sticky, WordPill, ease, lerp, pop } from "./lib/kit";
import { O, Table } from "./lib/places";
import { Inset, bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, FLAT, FLAT_W, Flat, HEAD, HEAD_W, Headroom, LabBays, SCREEN, SeatChair } from "./lib/sets";
import { EyeOut, MatchFill, ScreenThrough } from "./lib/transitions";
import { PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen, rectOnScreen } from "./lib/view";
import { at } from "./lib/words";

const A0 = CH1_END - 1;
export const T2 = {
  eleven: at("At eleven thirty", A0),
  stop: at("stop thinking about it", A0),
  worst: at("That's the worst decision", A0),
  y1863: at("In 1863", A0),
  dosto: at("Fyodor Dostoevsky", A0),
  essay: at("a travel essay", A0),
  bear: at("Try not to think of a polar bear", A0),
  cursed: at("the cursed thing", A0),
  minute: at("every minute", A0),
  later: at("More than a hundred years later", A0),
  wegner: at("Daniel Wegner", A0),
  test: at("decided to test it", A0),
  y1987: at("In 1987", A0),
  aloud: at("out loud", A0),
  job: at("Their only job", A0),
  white: at("a white bear", at("Their only job", A0)),
  popped: at("Every time it popped up", A0),
  bell: at("they rang a bell", A0),
  rang: at("They rang it more than once a minute", A0),
  strange: at("Then came the strange part", A0),
  allowed: at("later allowed to think about the bear", A0),
  more: at("they thought about it more", A0),
  never: at("never tried to push it away", A0),
  ironic: at("Wegner called it an ironic process", A0),
  keepOut: at("To keep a thought out", A0),
  checking: at("keep checking", A0),
  brings: at("checking for it brings it back", A0),
  every: at("So every time Noah tells himself", A0),
  dont: at("don't think about the meeting", A0),
  guard: at("a little guard in his head", A0),
  check: at("Let me just check on the meeting", A0),
  second: at("There's a second hook", A0),
  nag: at("Unfinished goals nag", A0),
  masi: at("E. J. Masicampo", A0),
  popping: at("kept popping into", A0),
  worse: at("made them worse", A0),
  but: at("But something switched the nagging off", A0),
  plan: at("making a specific plan", A0),
  rememb: at("Remember that one", A0),
  qmark: at("He has a question mark", A0),
  third: at("And there's a third hook", A0),
  useful: at("Worrying feels useful", A0),
  wells: at("Adrian Wells", A0),
  cope: at("worrying helps me cope", A0),
  prepared: at("I'll be prepared", A0),
  work: at("treats worry like work", A0),
  borko: at("Thomas Borkovec", A0),
  payoff: at("a quiet payoff", A0),
  words: at("Worry is mostly words", A0),
  pictures: at("the scary pictures", A0),
  racing: at("the racing heart", A0),
  relief: at("That small relief rewards", A0),
  fear: at("the fear underneath", A0),
  smaller: at("so it never gets smaller", A0),
};
const SK2 = skitWin(2);

// ================================================================= A · bedroom, 11:30 PM
const BED_HX = FLAT.bed - 330;
const BED_Y = 905 - 205;
const HOST_BED = 3400;
const PAGE = { x: 2230, y: 130, w: 640, h: 360 };
const BED_KEYS: readonly CamKey[] = [
  [0, 1.0, 2700, 540],
  [T2.y1863 - 0.4, 1.0, 2700, 540],
  [T2.essay, 1.15, 2560, 420],
  [T2.later - 0.2, 1.15, 2560, 420],
  [T2.later + 1.0, 1.35, PAGE.x + PAGE.w / 2, PAGE.y + PAGE.h / 2 + 20],
];
const ST3 = { start: T2.wegner + 0.2, dur: 1.2 };

/** Noah's bedroom at night, Noah in bed (shared with ch3/ch4 via props). */
export const Bedroom: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly clock: string; readonly hour?: "night" | "dawn"; readonly tired?: number; readonly expression?: "worried" | "neutral" | "shock" | "sad"; readonly children?: React.ReactNode; readonly host?: { readonly x: number; readonly mood?: "happy" | "worried" | "thinking" | "surprised" | "wink"; readonly point?: boolean; readonly o?: number } }> = ({
  now,
  keys,
  clock,
  hour = "night",
  tired = 0.3,
  expression = "worried",
  children,
  host,
}) => (
  <SafeShot now={now} keys={keys} worldW={FLAT_W}>
    <Flat hour={hour} clock={clock} lamps={0.35}>
      <NoahLying hx={BED_HX} y={BED_Y} scale={1.4} expression={expression} tired={tired} />
      {children}
      {host && (host.o ?? 1) > 0.01 && (
        <HostLive now={now} x={host.x} y={905} scale={0.68} rim mood={host.mood ?? "happy"} pose={host.point ? "free" : "rest"} leftArm={20} rightArm={host.point ? 115 : 20} pointer={host.point ? "point" : "up"} facing={-1} opacity={host.o ?? 1} />
      )}
    </Flat>
  </SafeShot>
);

const Page: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T2.essay);
  if (p <= 0.01) return null;
  const typed = ease(now, T2.bear, T2.minute + 0.4);
  const q1 = "Try not to think of a polar bear,";
  const q2 = "and the cursed thing will";
  const q3 = "come to mind every minute.";
  const all = q1 + q2 + q3;
  const n = Math.ceil(typed * all.length);
  const part = (s: string, off: number) => s.slice(0, Math.max(0, n - off));
  return (
    <g transform={`translate(${PAGE.x + PAGE.w / 2} ${PAGE.y + PAGE.h / 2}) scale(${Math.min(1, p)}) translate(${-PAGE.x - PAGE.w / 2} ${-PAGE.y - PAGE.h / 2})`}>
      <rect x={PAGE.x} y={PAGE.y} width={PAGE.w} height={PAGE.h} rx={6} fill="#fbf3dc" {...O} />
      <Txt x={PAGE.x + PAGE.w / 2} y={PAGE.y + 60} t="WINTER NOTES ON SUMMER IMPRESSIONS" size={28} color={PAL.navy} />
      <Txt x={PAGE.x + PAGE.w / 2} y={PAGE.y + 96} t="Fyodor Dostoevsky · 1863" size={24} color={PAL.blue} />
      <Txt x={PAGE.x + PAGE.w / 2} y={PAGE.y + 170} t={part(q1, 0)} size={34} color="#3b2a20" font="cursive" />
      <Txt x={PAGE.x + PAGE.w / 2} y={PAGE.y + 222} t={part(q2, q1.length)} size={34} color="#3b2a20" font="cursive" />
      <Txt x={PAGE.x + PAGE.w / 2} y={PAGE.y + 274} t={part(q3, q1.length + q2.length)} size={34} color="#3b2a20" font="cursive" />
      <Txt x={PAGE.x + PAGE.w - 30} y={PAGE.y + PAGE.h - 22} t="(paraphrased translation)" size={20} color={PAL.navy} anchor="end" />
    </g>
  );
};

const BedA: React.FC<{ readonly now: number }> = ({ now }) => (
  <Bedroom now={now} keys={BED_KEYS} clock="11:30" host={{ x: HOST_BED, point: true, mood: now > T2.worst && now < T2.y1863 ? "worried" : "happy", o: win(now, T2.eleven + 0.4, T2.y1863 + 0.4) }}>
    <Page now={now} />
    {now > ST3.start - 1.0 && (
      <Inset x={PAGE.x} y={PAGE.y} w={PAGE.w} h={PAGE.h} o={ease(now, ST3.start - 1.0, ST3.start - 0.3)}>
        <BellRoom now={now} />
      </Inset>
    )}
  </Bedroom>
);
const BedAOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ClockBanner now={now} at={T2.eleven - 0.1} out={T2.worst + 1.6} time="11:30 PM" title="DON'T THINK OF A WHITE BEAR" h={11} m={30} />
    <PersonIntro now={now} at={T2.dosto} dur={3.0} src="overthink/dostoevsky.jpg" name="FYODOR DOSTOEVSKY" sub="writer · portrait by V. Perov, 1872" credit="Vasily Perov, 1872 · public domain" />
  </g>
);

// ================================================================= B · lab bay 2: the bell study
const BELL_KEYS: readonly CamKey[] = [[0, 1.0, BAY(1), 540]];
const DESK = BAY(1) + 180;
const BELL_TIMES = (() => {
  const out: number[] = [];
  for (let t = T2.popped + 0.4; t < T2.strange - 0.3; t += 2.2) out.push(t);
  return out;
})();
export const BellRoom: React.FC<{ readonly now: number }> = ({ now }) => {
  const ringing = Math.max(0, ...BELL_TIMES.map((t) => win(now, t, t + 0.25, 0.05, 0.2)));
  const bubble = ease(now, T2.white - 0.2, T2.white + 0.4) * (1 - ease(now, T2.strange, T2.strange + 0.4));
  const bars = [ease(now, T2.more - 0.3, T2.more + 0.9), ease(now, T2.never - 0.3, T2.never + 0.9)];
  return (
    <SafeShot now={now} keys={BELL_KEYS} worldW={BAYS_W}>
      <LabBays>
        <Wegner x={BAY(1) - 620} y={905} scale={1.45} expression="happy" leftArm={14} rightArm={14 + 50 * win(now, T2.y1987, T2.aloud)} />
        {pop(now, T2.wegner) > 0.01 && <NameTag x={BAY(1) - 620} y={310} name="DANIEL WEGNER" sub="psychologist · 1987" />}
        <SeatChair x={DESK - 300} facing={1} c="#7a8696" />
        <Person n={1} x={DESK - 280} y={905} scale={1.5} sitting expression={bubble > 0.5 ? "worried" : "neutral"} rightArm={20 + 60 * ringing} />
        <Table x={DESK} top={905 - 270} w={380} c="#e7c9a0" />
        <g {...O}>
          {/* microphone */}
          <path d={`M ${DESK - 60} ${905 - 270} L ${DESK - 60} ${905 - 360}`} strokeWidth={5} />
          <rect x={DESK - 74} y={905 - 400} width={28} height={46} rx={12} fill="#5c6672" />
          {/* desk bell */}
          <g transform={`translate(${DESK + 70} ${905 - 270}) rotate(${ringing * 8})`}>
            <rect x={-46} y={-10} width={92} height={10} rx={3} fill="#8d949c" />
            <path d="M -36 -10 Q -36 -54 0 -56 Q 36 -54 36 -10 Z" fill="#e9c46a" />
            <rect x={-5} y={-66} width={10} height={12} rx={3} fill="#8d949c" />
          </g>
        </g>
        {ringing > 0.05 && (
          <g opacity={ringing} {...O} fill="none" strokeWidth={4} stroke={PAL.mustard}>
            <path d={`M ${DESK + 130} ${905 - 340} q 20 20 0 40 M ${DESK + 150} ${905 - 360} q 34 40 0 80`} />
          </g>
        )}
        {bubble > 0.01 && (
          <g opacity={bubble}>
            {[
              [DESK - 230, 905 - 410, 12],
              [DESK - 200, 905 - 450, 18],
            ].map(([x, y, r]) => (
              <circle key={x} cx={x} cy={y} r={r} fill={PAL.paper} {...O} />
            ))}
            <ellipse cx={DESK - 120} cy={300} rx={170} ry={120} fill={PAL.paper} {...O} />
            <WhiteBear x={DESK - 120} y={372} s={0.62} wave={win(now, T2.popped, T2.rang)} />
          </g>
        )}
        {pop(now, T2.rang) > 0.01 && now < T2.strange + 0.3 && (
          <g transform={`translate(${BAY(1) + 585} 240) scale(${Math.min(1.1, pop(now, T2.rang))})`}>
            <rect x={-230} y={-40} width={460} height={76} rx={16} fill={PAL.paper} {...O} />
            <Txt x={0} y={12} t="more than once a minute" size={34} color={PAL.coral} />
          </g>
        )}
        {bars[0] > 0.01 && (
          <g>
            <rect x={BAY(1) + 300} y={150} width={560} height={380} rx={16} fill="#2f6f66" {...O} />
            <Txt x={BAY(1) + 580} y={200} t="LATER, THINKING OF THE BEAR" size={28} color="#fdf6e3" />
            <Bars x={BAY(1) + 380} y={450} h={190} gap={250} bars={[{ label: "TRIED NOT TO", v: 1, c: PAL.orange, tag: "MORE" }, { label: "NEVER TRIED", v: 0.6, c: PAL.sky }]} p={bars} />
          </g>
        )}
        <Src x={BAY(1) + 580} y={580} t="Wegner et al. · 1987" p={pop(now, T2.more)} size={28} />
      </LabBays>
    </SafeShot>
  );
};
const MF3 = { start: T2.ironic + 0.2, dur: 0.5 };

// ================================================================= C · head room: the guard, the cabinet, worry as work
const CAB_KEYS: readonly CamKey[] = [
  [0, 1.0, 4250, 540],
  [T2.check - 0.4, 1.0, 4250, 540],
  [T2.check + 0.6, 1.2, 4150, 480],
  [T2.nag - 0.3, 1.2, 4150, 480],
  [T2.nag + 0.9, 1.0, 4500, 540],
  [T2.plan - 0.4, 1.0, 4500, 540],
  [T2.plan + 0.6, 1.4, HEAD.cabinet, 470],
  [T2.rememb + 0.2, 1.4, HEAD.cabinet, 470],
  [T2.qmark + 0.4, 1.0, 4250, 540],
  [T2.third - 0.3, 1.0, 4250, 540],
  [T2.third + 0.9, 1.1, 4700, 480],
  [T2.borko - 0.3, 1.1, 4700, 480],
  [T2.borko + 1.4, 1.0, 1150, 540],
  [SK2.start - 2.6, 1.0, 1150, 540],
  [SK2.start - 1.6, 1.15, HEAD.eyeL, 330],
];
const EYE2 = { start: SK2.start - 1.5, dur: 1.2 };
const GUARD_X = HEAD.cabinet + 340;
const WORRY_WORDS = ["what if…", "maybe she…", "then I'll say…", "but if…", "unless…", "what if…"];

const HeadC: React.FC<{ readonly now: number }> = ({ now }) => {
  const beam = win(now, T2.keepOut - 0.2, T2.every + 0.2) + win(now, T2.guard, T2.second);
  const papers = ease(now, T2.check, T2.check + 1.0) * (1 - ease(now, T2.second + 0.6, T2.second + 1.2));
  const rattle = now > T2.nag && now < T2.qmark + 1.2 ? 1 : 0;
  const quiet = ease(now, T2.plan, T2.plan + 0.5);
  const drawers = [0, 1, 2, 3].map((k) => (k === 1 ? lerp(rattle * (0.25 + 0.25 * Math.sin(now * 13 + k)), 0, quiet) : rattle * (0.25 + 0.25 * Math.sin(now * 13 + k * 1.7))));
  const sticky = pop(now, T2.plan + 0.2);
  const q = pop(now, T2.qmark);
  const worker = now > T2.third - 0.4 && now < T2.borko + 0.6;
  const wordsIn = now > T2.words ? Math.min(WORRY_WORDS.length, Math.floor((now - T2.words) / 0.9) + 1) : 0;
  const scary = ease(now, T2.pictures - 0.3, T2.pictures + 0.4);
  return (
    <SafeShot now={now} keys={CAB_KEYS} worldW={HEAD_W}>
      <Headroom wheel={(now - T2.ironic) * 40} drawers={drawers} outside="night">
        {/* the projector picture (Borkovec): a storm cloud over Dana's door, slowly hidden behind word balloons */}
        <g opacity={scary}>
          <rect x={SCREEN.x} y={SCREEN.y} width={SCREEN.w} height={SCREEN.h} fill="#5d6fae" stroke="none" />
          <rect x={SCREEN.x + 290} y={SCREEN.y + 170} width={140} height={250} rx={6} fill="#8a5a3c" {...O} />
          <Txt x={SCREEN.x + 360} y={SCREEN.y + 230} t="DANA" size={28} color={PAL.paper} />
          <path d={`M ${SCREEN.x + 200} ${SCREEN.y + 120} q -10 -60 60 -60 q 30 -50 100 -20 q 70 -20 80 40 q 40 10 20 50 Z`} fill="#3d405b" {...O} />
          <path d={`M ${SCREEN.x + 360} ${SCREEN.y + 140} l -20 50 l 24 0 l -20 50`} stroke={PAL.mustard} strokeWidth={8} fill="none" />
        </g>
        {now > T2.fear - 0.3 && (
          <g transform={`translate(${SCREEN.x + SCREEN.w / 2} ${905 - 120})`} opacity={ease(now, T2.fear - 0.3, T2.fear + 0.3)}>
            <ellipse cx={0} cy={0} rx={70} ry={52} fill={PAL.plum} {...O} />
            <circle cx={-18} cy={-10} r={6} fill={PAL.paper} stroke="none" />
            <circle cx={18} cy={-10} r={6} fill={PAL.paper} stroke="none" />
            <Txt x={0} y={30} t="FEAR" size={26} color={PAL.paper} />
          </g>
        )}
        {WORRY_WORDS.slice(0, wordsIn).map((w, i) => (
          <WordPill key={i} x={SCREEN.x + 140 + (i % 3) * 210} y={SCREEN.y + 120 + Math.floor(i / 3) * 140 + (i % 2) * 30} t={w} size={34} rot={(i % 2 ? 4 : -5)} />
        ))}
        {now > T2.words - 1 && now < SK2.start && <LoopBrain x={SCREEN.x + SCREEN.w + 160} y={905} scale={0.85} mood="worried" leftArm={30 + 60 * Math.abs(Math.sin(now * 3))} rightArm={40} />}
        {/* the guard + torch beam */}
        {now < T2.third && (
          <g>
            {beam > 0.01 && (
              <g opacity={Math.min(1, beam)}>
                <path d={`M ${GUARD_X - 150} ${905 - 330} L ${HEAD.cabinet + 60} ${905 - 640} L ${HEAD.cabinet - 160} ${905 - 420} Z`} fill="#fff3b0" opacity={0.6} stroke="none" />
                <WhiteBear x={HEAD.cabinet - 20} y={905 - 470} s={0.45} o={0.75} />
              </g>
            )}
            <Guard x={GUARD_X} y={905} scale={1.2} facing={-1} torchLeft expression={now > T2.check && now < T2.second ? "shock" : "neutral"} leftArm={70} rightArm={20} />
          </g>
        )}
        {papers > 0.01 &&
          [0, 1, 2, 3, 4].map((k) => (
            <g key={k} transform={`translate(${HEAD.cabinet + 60 + papers * (120 + k * 70)} ${905 - 420 - papers * (140 + k * 40) + papers * papers * 60}) rotate(${papers * (k * 40 - 60)})`} opacity={papers}>
              <rect x={-60} y={-40} width={120} height={80} fill={PAL.paper} {...O} />
              <Txt x={0} y={10} t="MEETING" size={22} color={PAL.coral} />
            </g>
          ))}
        <Src x={HEAD.cabinet} y={905 - 760} t="Masicampo & Baumeister · 2011" p={pop(now, T2.masi) * (1 - ease(now, T2.rememb, T2.rememb + 0.4))} size={28} />
        <Sticky x={HEAD.cabinet + 10} y={905 - 600 + 148 + 66} lines={["WED 9 AM:", "call the bank"]} p={sticky} rot={-3} w={260} size={28} />
        {q > 0.01 && (
          <g transform={`translate(${HEAD.cabinet + 235} ${905 - 690}) scale(${Math.min(1.1, q)})`}>
            <Txt x={0} y={0} t="?" size={120} color={PAL.coral} />
          </g>
        )}
        {/* Loop tries to read while the drawers nag (Masicampo: worse at the other task) */}
        {now > T2.second - 0.3 && now < T2.third - 0.4 && (
          <g opacity={ease(now, T2.second - 0.3, T2.second + 0.3)}>
            <LoopBrain x={HEAD.desk + 400} y={905} scale={0.85} mood={now > T2.nag && now < T2.plan + 0.6 ? "worried" : "neutral"} leftArm={60} rightArm={60} />
            <g transform={`translate(${HEAD.desk + 400} ${905 - 150}) rotate(${now > T2.nag && now < T2.plan ? Math.sin(now * 9) * 4 : 0})`} {...O}>
              <rect x={-70} y={-50} width={70} height={90} fill={PAL.sky} />
              <rect x={0} y={-50} width={70} height={90} fill={PAL.sky} />
            </g>
            {pop(now, T2.worse) > 0.01 && now < T2.plan && <Mark x={HEAD.desk + 400} y={905 - 330} kind="cross" r={30} />}
          </g>
        )}
        {/* worry as work (Wells) */}
        {worker && (
          <g>
            <LoopBrain x={HEAD.desk + 400} y={905} scale={0.85} mood="neutral" leftArm={20} rightArm={50} />
            <LoopGear x={HEAD.desk + 400} y={905} scale={0.85} kit="hardhat" />
            <LoopGear x={HEAD.desk + 400} y={905} scale={0.85} kit="clipboard" />
            <g transform={`translate(${HEAD.desk + 120} 230) scale(${Math.min(1, pop(now, T2.useful))})`}>
              <rect x={-150} y={-36} width={300} height={66} rx={10} fill={PAL.mustard} {...O} />
              <Txt x={0} y={10} t="WORKING ON IT" size={32} color={PAL.navy} />
            </g>
            <Sticky x={HEAD.desk - 180} y={380} lines={["Worrying helps", "me cope."]} p={pop(now, T2.cope)} rot={-4} w={300} size={30} />
            <Sticky x={HEAD.desk + 200} y={400} lines={["If I worry,", "I'll be ready."]} p={pop(now, T2.prepared)} rot={3} w={300} size={30} c="#cfe3ff" />
            <Src x={HEAD.desk + 120} y={150} t="Wells · Metacognitions Questionnaire" p={pop(now, T2.wells)} size={26} />
          </g>
        )}
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= D · skit 2 in bed
const SKIT2_KEYS: readonly CamKey[] = [[0, 1.3, 2560, 560]];
const BedSkit: React.FC<{ readonly now: number }> = ({ now }) => (
  <Bedroom now={now} keys={SKIT2_KEYS} clock="12:05" expression="neutral">
    <LoopBrain x={FLAT.bed + 330} y={905 - 150 + bounce("BRAIN", now)} scale={0.45} mood={now > SK2.start + 9 ? "happy" : "neutral"} leftArm={30} rightArm={60} />
  </Bedroom>
);

// ================================================================= the scene list
const MF0 = { start: CH1_END - 0.45, dur: 0.45 }; // ch1's navy fill ends at CH1_END; reveal the bedroom
const Ch2Body: React.FC<{ readonly now: number }> = ({ now }) => {
  if (now < ST3.start + ST3.dur) {
    const bed = (
      <g>
        <BedA now={now} />
        <BedAOverlay now={now} />
      </g>
    );
    if (now < CH1_END + MF0.dur) return <MatchFill now={now} start={CH1_END} dur={MF0.dur} x={960} y={480} color={PAL.navy} mode="reveal" to={bed} />;
    if (now < ST3.start) return bed;
    return <ScreenThrough now={now} start={ST3.start} dur={ST3.dur} rect={rectOnScreen(BED_KEYS, now, PAGE, FLAT_W)} outer={<BedA now={now} />} inner={<BellRoom now={now} />} />;
  }
  if (now < MF3.start + MF3.dur) {
    if (now < MF3.start) return <BellRoom now={now} />;
    return <MatchFill now={now} start={MF3.start} dur={MF3.dur} x={DESK + 70} y={905 - 300} color="#cdb6e0" mode="fill" from={<BellRoom now={now} />} />;
  }
  if (now < EYE2.start + EYE2.dur) {
    const head = <HeadC now={now} />;
    if (now < MF3.start + 2 * MF3.dur) return <MatchFill now={now} start={MF3.start + MF3.dur} dur={MF3.dur} x={960} y={540} color="#cdb6e0" mode="reveal" to={head} />;
    if (now < EYE2.start) return head;
    return <EyeOut now={now} start={EYE2.start} dur={EYE2.dur} eye={circleOnScreen(CAB_KEYS, now, { x: HEAD.eyeL, y: 250, r: 110 }, HEAD_W)} inside={head} outside={<BedSkit now={now} />} />;
  }
  return <BedSkit now={now} />;
};

export const CH2_END = SK2.end + 0.2;
export const CH2_SCENES = [mkScene("Ch2", CH1_END, CH2_END, Ch2Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH2_SFX: SfxCue[] = [
  c(CH1_END, "whoosh-soft"),
  c(T2.eleven, "clock-tick"),
  c(T2.worst, "pop-small"),
  c(T2.dosto - 0.05, "camera-shutter"),
  c(T2.essay, "swipe"),
  c(T2.bear, "marker"),
  c(T2.later, "whoosh-soft"),
  c(ST3.start + 0.1, "whoosh"),
  c(T2.wegner + 0.5, "pop"),
  c(T2.aloud, "click"),
  c(T2.white, "pop-small"),
  ...BELL_TIMES.map((t, i) => ({ at: t, name: (i % 2 ? "deskbell" : "ding") as SfxCue["name"], gain: 0.7, len: 1.2 })),
  c(T2.strange, "whoosh-soft"),
  c(T2.more, "pop"),
  c(T2.never, "pop"),
  c(MF3.start, "whoosh-soft"),
  c(T2.keepOut, "click"),
  c(T2.guard, "footsteps"),
  c(T2.check, "swipe"),
  c(T2.nag, "clank"),
  c(T2.popping, "clank"),
  c(T2.masi, "pop-small"),
  c(T2.plan + 0.2, "pop"),
  c(T2.plan + 0.6, "click"),
  c(T2.qmark, "boing"),
  c(T2.third, "whoosh-soft"),
  c(T2.useful, "pop"),
  c(T2.cope, "pop-small"),
  c(T2.prepared, "pop-small"),
  c(T2.borko + 0.2, "whoosh"),
  c(T2.pictures, "thunder", 0.25),
  c(T2.words + 0.1, "pop-small"),
  c(T2.words + 1.0, "pop-small"),
  c(T2.words + 1.9, "pop-small"),
  c(T2.fear, "drip"),
  c(EYE2.start + 0.1, "whoosh-soft"),
  c(SK2.start + 7.3, "click"),
];
