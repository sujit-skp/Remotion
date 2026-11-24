// Story 12 · CHAPTER 8 — THE MEETING (9:00 AM), CH7_END → FILM_END (2.5 s tail; the join fades the last 2 s).
//  A  DANA'S OFFICE, 9:00 AM (navy reveal): Noah knocks in the corridor (coffee), the camera follows him into the office;
//     Dana asks (speech bubble) "Can you lead the client pitch next month?"; the night's thought bubbles pop one by one.
//  B  teal MatchFill → MIND LAB board: LaFreniere & Newman 2020 (29 people with GAD, 10-day worry log, outcomes checked)
//     → 91.4 % did not come true · most common result 100 % → an upward arrow (fewer true worries → more from treatment).
//  C  the recap: "SO WHAT DOES OVERTHINKING DO?" — five lines in order + the night strip with its five icons ticking.
//  D  two paths (a CIRCLE that goes round, STEPS that go up); a small figure steps up → hand caption "What can I do?"
//  E  lavender MatchFill → HEAD ROOM: Loop climbs off the wheel and curls up in a nightcap; the projector switches off.
//  F  EyeOut → BEDROOM: Trump waves, a subscribe button pops; the bedside lamp clicks off; hold to the end.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Bedroom } from "./ch2";
import { CH7_END } from "./ch7";
import { Speech, win } from "./lib/bits";
import { Dana, LoopBrain, LoopGear, Noah, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { BigNum, BoardTitle, CHALK, CHALK_Y, ClockBanner, NightStrip, Src, ease, lerp, pop } from "./lib/kit";
import { O } from "./lib/places";
import { mkScene } from "./lib/scene";
import { BOARD, HEAD, HEAD_W, Headroom, LAB, LAB_W, MindLab, OFFICE, OFFICE_W, DanaOffice, WHEEL } from "./lib/sets";
import { EyeOut, MatchFill } from "./lib/transitions";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot, circleOnScreen } from "./lib/view";
import { at, endOf } from "./lib/words";
import data from "./lib/voiceover.json";

const INK = PAL.ink;
const A0 = CH7_END - 1;
export const T8 = {
  nine: at("Nine AM", A0),
  knocks: at("Noah knocks on his boss's door", A0),
  looks: at("Dana looks up", A0),
  wants: at("She wants to know", A0),
  lead: at("if he'll lead the big client presentation", A0),
  leave: at("Her colleague is going on leave", A0),
  first: at("she thought of him first", A0),
  every: at("Every disaster he rehearsed", A0),
  none: at("None of them happened", A0),
  isnt: at("That isn't just a happy ending", A0),
  y2020: at("In a 2020 study", A0),
  lafr: at("Lucas LaFreniere", A0),
  twentyNine: at("twenty-nine people", A0),
  tenDays: at("for ten days", A0),
  check: at("check what actually happened", A0),
  ninety: at("More than ninety-one percent", A0),
  noneDid: at("For many of them, none did", A0),
  proved: at("And the people whose worries proved wrong", A0),
  so: at("So what does overthinking actually do to your brain", A0),
  engine: at("It takes an engine built for planning", A0),
  stress: at("It keeps your stress response running", A0),
  bedtime: at("It turns bedtime into a night shift", A0),
  choices: at("It makes your choices worse", A0),
  habit: at("And as a habit, brooding is linked", A0),
  enemy: at("But thinking isn't the enemy", A0),
  learn: at("is how people learn", A0),
  trick: at("The trick is to notice", A0),
  circling: at("started circling", A0),
  nextTime: at("So the next time it's late", A0),
  fourOwn: at("try four words of your own", A0),
  whatCan: at("What can I do", at("try four words of your own", A0)),
  whatCanEnd: endOf("What can I do", at("try four words of your own", A0)),
  ifNothing: at("And if the answer is nothing", A0),
  wait: at("the meeting in your head can wait", A0),
  worse: at("It's almost always worse than the real one", A0),
  subscribe: at("If this helped, subscribe", A0),
  bed: at("And maybe go to bed", A0),
};
export const FILM_END = (data as { duration: number }).duration + 2.5;

// ================================================================= A · the office
const OFF_KEYS: readonly CamKey[] = [
  [0, 1.0, 1100, 540],
  [T8.knocks + 0.6, 1.0, 1100, 540],
  [T8.looks + 0.6, 1.0, 2050, 540],
  [T8.every - 0.3, 1.0, 2050, 540],
  [T8.every + 0.8, 1.15, 1900, 500],
];
const COFFEE = <rect x={-14} y={-18} width={28} height={36} rx={5} fill={PAL.paper} stroke={INK} strokeWidth={1.4} />;
const Office: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = ease(now, T8.knocks + 0.6, T8.looks + 0.8);
  const nx = lerp(820, 1720, k);
  const walking = now > T8.knocks + 0.6 && now < T8.looks + 0.8;
  const knock = win(now, T8.knocks, T8.knocks + 0.6, 0.1, 0.2);
  const ask = pop(now, T8.lead - 0.2) * (1 - ease(now, T8.every - 0.2, T8.every + 0.2));
  const happy = now > T8.first;
  const bubbles = ["Dear Dana…", "IF SHE SAYS…", "why does she hate me?"];
  return (
    <SafeShot now={now} keys={OFF_KEYS} worldW={OFFICE_W}>
      <DanaOffice>
        <Dana x={OFFICE.dana} y={905} scale={1.5} sitting facing={-1} expression="happy" leftArm={now > T8.wants && now < T8.every ? 60 : 20} />
        <Noah x={nx} y={905} scale={1.5} expression={happy ? "happy" : now > T8.lead ? "shock" : "neutral"} tired={0.6} walkPhase={walking ? now * 9 : undefined} hold={COFFEE} rightArm={knock > 0.5 ? 120 : undefined} />
        <Speech x={OFFICE.dana - 260} y={360} lines={["Can you lead the client", "pitch next month?"]} tx={OFFICE.dana - 60} ty={560} p={ask} size={32} />
        {now > T8.every - 0.2 &&
          bubbles.map((b, i) => {
            const t = T8.none + i * 0.45;
            const o = ease(now, T8.every + i * 0.25, T8.every + i * 0.25 + 0.3) * (1 - ease(now, t, t + 0.15));
            const burst = win(now, t, t + 0.35, 0.05, 0.3);
            const x = nx - 260 + i * 260;
            const y = 330 - (i % 2) * 60;
            return (
              <g key={b}>
                {o > 0.01 && (
                  <g opacity={o}>
                    <ellipse cx={x} cy={y} rx={b.length * 9 + 30} ry={50} fill="#e3e3ea" {...O} />
                    <Txt x={x} y={y + 10} t={b} size={26} color="#8d949c" font="cursive" />
                  </g>
                )}
                {burst > 0.01 && (
                  <g opacity={burst} stroke={PAL.mustard} strokeWidth={5} strokeLinecap="round">
                    {[0, 1, 2, 3, 4, 5].map((r) => (
                      <path key={r} d={`M ${x + Math.cos(r) * 40} ${y + Math.sin(r) * 30} L ${x + Math.cos(r) * 90} ${y + Math.sin(r) * 70}`} />
                    ))}
                  </g>
                )}
              </g>
            );
          })}
      </DanaOffice>
    </SafeShot>
  );
};

// ================================================================= B–D · Mind Lab board
const ML_KEYS: readonly CamKey[] = [[0, 1.0, 960, 540]];
const RECAP = [
  { t: "an engine for planning, stuck in a loop", at: T8.engine },
  { t: "stress that keeps running after the moment", at: T8.stress },
  { t: "bedtime turned into a night shift", at: T8.bedtime },
  { t: "worse choices that feel like hard work", at: T8.choices },
  { t: "brooding as a habit: linked to depression", at: T8.habit },
];
const Board: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const s1 = 1 - ease(now, T8.so - 0.4, T8.so);
  const s2 = ease(now, T8.so - 0.1, T8.so + 0.4) * (1 - ease(now, T8.enemy - 0.4, T8.enemy));
  const s3 = ease(now, T8.enemy - 0.1, T8.enemy + 0.4);
  const step = ease(now, T8.trick, T8.circling + 0.8);
  return (
    <g>
      {s1 > 0.01 && (
        <g opacity={s1}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="DID THE WORRIES COME TRUE?" p={pop(now, T8.isnt)} size={46} />
          {now < T8.ninety && (
            // fades out over 0.3 s as the 91.4 % counts in (was a one-frame swap, motion QA 2026-11-24)
            <g opacity={ease(now, T8.twentyNine - 0.2, T8.twentyNine + 0.3) * (1 - ease(now, T8.ninety - 0.3, T8.ninety))}>
              <rect x={cx - 420} y={220} width={380} height={380} rx={10} fill={PAL.paper} {...O} />
              <Txt x={cx - 230} y={270} t="WORRY LOG · 10 DAYS" size={26} color={PAL.navy} />
              {Array.from({ length: 7 }, (_, r) => (
                <path key={r} d={`M ${cx - 390} ${310 + r * 40} L ${cx - 70} ${310 + r * 40}`} stroke={PAL.navy} strokeWidth={3} opacity={0.4} />
              ))}
              <g opacity={ease(now, T8.check - 0.2, T8.check + 0.4)}>
                <rect x={cx + 40} y={220} width={380} height={380} rx={10} fill={PAL.paper} {...O} />
                <Txt x={cx + 230} y={270} t="WHAT HAPPENED" size={26} color={PAL.navy} />
                {Array.from({ length: 30 }, (_, d) => (
                  <rect key={d} x={cx + 70 + (d % 6) * 54} y={300 + Math.floor(d / 6) * 54} width={40} height={40} rx={6} fill={d < ease(now, T8.check, T8.ninety) * 30 ? PAL.sky : "#eee"} {...O} strokeWidth={1.4} />
                ))}
              </g>
              <Txt x={cx} y={660} t="29 people with generalized anxiety disorder" size={30} color={CHALK} />
            </g>
          )}
          <BigNum x={cx} y={400} now={now} at={T8.ninety} count={91.4} dp={1} suffix=" %" cap="of their worries did not come true" size={170} />
          {pop(now, T8.noneDid) > 0.01 && <Txt x={cx} y={600} t="most common result: 100 %" size={40} color={CHALK_Y} />}
          {pop(now, T8.proved) > 0.01 && (
            <g opacity={Math.min(1, pop(now, T8.proved))}>
              <path d={`M ${cx + 420} 640 L ${cx + 420} 520 m -20 24 l 20 -24 l 20 24`} stroke={CHALK_Y} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              <Txt x={cx + 420} y={680} t="more from treatment" size={26} color={CHALK} />
            </g>
          )}
          <Src x={cx} y={BOARD.y + BOARD.h - 30} t="LaFreniere & Newman · Behavior Therapy · 2020" p={pop(now, T8.lafr)} size={26} />
        </g>
      )}
      {s2 > 0.01 && (
        <g opacity={s2}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="SO WHAT DOES OVERTHINKING DO?" p={1} size={46} />
          {RECAP.map((r, i) => {
            const p = pop(now, r.at);
            if (p <= 0.01) return null;
            return (
              <g key={r.t} opacity={Math.min(1, p * 1.5)} transform={`translate(${BOARD.x + 120 + (1 - Math.min(1, p)) * -40} ${270 + i * 92})`}>
                <circle cx={0} cy={-10} r={20} fill={CHALK_Y} {...O} />
                <Txt x={0} y={0} t={String(i + 1)} size={26} color={PAL.navy} />
                <Txt x={44} y={2} t={r.t} size={40} color={CHALK} anchor="start" />
              </g>
            );
          })}
        </g>
      )}
      {s3 > 0.01 && (
        <g opacity={s3}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="SOLVING, OR CIRCLING?" p={1} size={46} />
          <g transform={`translate(${cx - 280} 430)`}>
            <circle cx={0} cy={0} r={120} fill="none" stroke={PAL.orange} strokeWidth={10} strokeDasharray="30 16" strokeDashoffset={-now * 60} />
            <Txt x={0} y={190} t="CIRCLE" size={40} color={CHALK} />
          </g>
          <g transform={`translate(${cx + 180} 560)`}>
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={k * 80} y={-k * 70} width={80} height={k * 70 + 30} fill={PAL.sky} {...O} />
            ))}
            <Txt x={160} y={60} t="NEXT STEP" size={40} color={CHALK} />
            <g transform={`translate(${lerp(-60, 260, step)} ${lerp(-30, -230, step)})`}>
              <circle cx={0} cy={-60} r={16} fill={PAL.paper} {...O} />
              <path d="M 0 -44 L 0 -10 M 0 -10 L -12 20 M 0 -10 L 12 20 M -16 -30 L 16 -30" stroke={PAL.paper} strokeWidth={5} strokeLinecap="round" />
            </g>
          </g>
        </g>
      )}
    </g>
  );
};
const LabB: React.FC<{ readonly now: number }> = ({ now }) => {
  const point = win(now, T8.lafr, T8.ninety) + win(now, T8.so + 0.4, T8.nextTime);
  return (
    <SafeShot now={now} keys={ML_KEYS} worldW={LAB_W}>
      <MindLab>
        <Board now={now} />
        <HostLive now={now} x={LAB.hostL} y={905} scale={0.7} pose={point > 0.5 ? "free" : "rest"} leftArm={20} rightArm={point > 0.5 ? 115 : 20} pointer={point > 0.5 ? "point" : "up"} mood="happy" look={0.5} />
      </MindLab>
    </SafeShot>
  );
};
const LabOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const strip = win(now, T8.so + 0.3, T8.enemy, 0.5, 0.5);
  const icons = [1, 1, 1, 1, 1];
  const ticks = [T8.engine, T8.stress, T8.bedtime, T8.choices, T8.habit].map((t) => ease(now, t + 0.4, t + 0.8));
  return (
    <g>
      {strip > 0.01 && (
        <g transform="translate(0 860)">
          <NightStrip now={now} y={60} p={strip} upTo={8} icons={icons} ticks={ticks} x0={560} x1={1720} />
        </g>
      )}
      <HandCaption now={now} text="What can I do?" start={T8.whatCan} end={T8.whatCanEnd} hide={T8.ifNothing + 1.5} x={1200} y={900} size={84} />
    </g>
  );
};

// ================================================================= E · head room: Loop sleeps
const MF20 = { start: T8.ifNothing - 0.5, dur: 0.45 };
const HE_KEYS: readonly CamKey[] = [
  [0, 1.0, 2200, 540],
  [T8.subscribe - 2.6, 1.0, 2200, 540],
  [T8.subscribe - 1.6, 1.15, HEAD.eyeL, 330],
];
const EYE4 = { start: T8.subscribe - 1.5, dur: 1.2 };
const HeadE: React.FC<{ readonly now: number }> = ({ now }) => {
  const off = ease(now, T8.wait, T8.wait + 0.6);
  const climb = ease(now, T8.ifNothing + 0.4, T8.wait);
  const lx = lerp(WHEEL.x, WHEEL.x - 520, climb);
  const sleeping = now > T8.wait;
  return (
    <SafeShot now={now} keys={HE_KEYS} worldW={HEAD_W}>
      <Headroom wheel={lerp(0, 40, climb)} outside="night" beam={1 - off} screenOn={off < 0.5}>
        {!sleeping && <LoopBrain x={lx} y={climb < 0.3 ? WHEEL.y + WHEEL.r - 14 : 905} scale={0.75} mood="neutral" leftArm={30} rightArm={30} walkPhase={climb > 0 && climb < 1 ? now * 9 : undefined} />}
        {sleeping && (
          <g>
            <LoopBrain x={WHEEL.x - 520} y={905} scale={0.7} mood="happy" asleep leftArm={10} rightArm={10} />
            <LoopGear x={WHEEL.x - 520} y={905} scale={0.7} kit="nightcap" />
            {[0, 1, 2].map((k) => (
              <Txt key={k} x={WHEEL.x - 680 + k * 40} y={760 - k * 46 - ((now * 20) % 20)} t="z" size={40 + k * 10} color={PAL.blue} />
            ))}
          </g>
        )}
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= F · bedroom: goodnight
const BF_KEYS: readonly CamKey[] = [[0, 1.0, 2700, 540]];
const BedF: React.FC<{ readonly now: number }> = ({ now }) => {
  const dark = ease(now, T8.bed + 0.6, T8.bed + 1.4);
  return (
    <g>
      <Bedroom now={now} keys={BF_KEYS} clock="11:02" tired={0.2} expression="neutral" host={{ x: 3400, mood: "happy", point: true }}>
        {null}
      </Bedroom>
      {dark > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#1d2433" opacity={0.55 * dark} stroke="none" />}
      {pop(now, T8.subscribe + 0.4) > 0.01 && (
        <g transform={`translate(960 170) scale(${Math.min(1.08, pop(now, T8.subscribe + 0.4))})`}>
          <rect x={-170} y={-46} width={340} height={92} rx={22} fill="#e53935" {...O} strokeWidth={3} />
          <path d="M -120 -16 L -120 16 L -92 0 Z" fill={PAL.paper} />
          <Txt x={30} y={14} t="SUBSCRIBE" size={40} color={PAL.paper} />
        </g>
      )}
    </g>
  );
};

// ================================================================= the scene list
const MF18 = { start: T8.isnt - 0.55, dur: 0.45 };
const Ch8Body: React.FC<{ readonly now: number }> = ({ now }) => {
  const office = (
    <g>
      <Office now={now} />
      <ClockBanner now={now} at={T8.nine - 0.1} out={T8.looks + 1.2} time="9:00 AM" title="THE MEETING" h={9} m={0} />
    </g>
  );
  if (now < CH7_END + 0.45) return <MatchFill now={now} start={CH7_END} dur={0.45} x={960} y={480} color={PAL.navy} mode="reveal" to={office} />;
  if (now < MF18.start) return office;
  if (now < MF18.start + MF18.dur) return <MatchFill now={now} start={MF18.start} dur={MF18.dur} x={960} y={420} color="#2f6f66" mode="fill" from={<Office now={now} />} />;
  if (now < MF18.start + 2 * MF18.dur) return <MatchFill now={now} start={MF18.start + MF18.dur} dur={MF18.dur} x={960} y={420} color="#2f6f66" mode="reveal" to={<LabB now={now} />} />;
  if (now < MF20.start) {
    return (
      <g>
        <LabB now={now} />
        <LabOverlay now={now} />
      </g>
    );
  }
  if (now < MF20.start + MF20.dur) return <MatchFill now={now} start={MF20.start} dur={MF20.dur} x={960} y={540} color="#cdb6e0" mode="fill" from={<LabB now={now} />} />;
  if (now < EYE4.start + EYE4.dur) {
    const head = <HeadE now={now} />;
    if (now < MF20.start + 2 * MF20.dur) return <MatchFill now={now} start={MF20.start + MF20.dur} dur={MF20.dur} x={960} y={540} color="#cdb6e0" mode="reveal" to={head} />;
    if (now < EYE4.start) return head;
    return <EyeOut now={now} start={EYE4.start} dur={EYE4.dur} eye={circleOnScreen(HE_KEYS, now, { x: HEAD.eyeL, y: 250, r: 110 }, HEAD_W)} inside={head} outside={<BedF now={now} />} />;
  }
  return <BedF now={now} />;
};

export const CH8_SCENES = [mkScene("Ch8", CH7_END, FILM_END, Ch8Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH8_SFX: SfxCue[] = [
  c(CH7_END, "whoosh-soft"),
  c(T8.nine, "clock-tick"),
  c(T8.knocks, "door-light"),
  c(T8.knocks + 0.7, "footsteps"),
  c(T8.lead - 0.2, "pop"),
  c(T8.first, "sparkle-twinkle"),
  c(T8.none, "pop-small"),
  c(T8.none + 0.45, "pop-small"),
  c(T8.none + 0.9, "pop-small"),
  c(MF18.start, "whoosh-soft"),
  c(T8.lafr, "pop"),
  c(T8.check, "marker"),
  c(T8.ninety, "ding"),
  c(T8.noneDid, "pop"),
  c(T8.proved, "pop-small"),
  c(T8.so, "swipe"),
  c(T8.engine, "click"),
  c(T8.stress, "click"),
  c(T8.bedtime, "click"),
  c(T8.choices, "click"),
  c(T8.habit, "click"),
  c(T8.enemy, "swipe"),
  c(T8.circling, "pop-small"),
  c(T8.whatCan, "heavenly-shimmer", 0.6),
  c(MF20.start, "whoosh-soft"),
  c(T8.wait, "power-down", 0.15),
  c(EYE4.start + 0.1, "whoosh-soft"),
  c(T8.subscribe + 0.4, "pop"),
  c(T8.bed + 0.6, "click"),
];
