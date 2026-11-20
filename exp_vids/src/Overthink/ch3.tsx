// Story 12 · CHAPTER 3 — THE MEETING THAT STARTS AT MIDNIGHT (12:40 AM), CH2_END → the end of skit 3.
//  A  BEDROOM, 12:40 AM (same shot as skit 2, camera eases wider): clock banner; a round "x-ray" window over Noah's chest
//     shows his heart (HeartGuy) beating faster; a thought bubble (Dana's door) sends a lightning bolt into it.
//  B  teal MatchFill → MIND LAB board: PERSEVERATIVE COGNITION (= thinking it over and over; Brosschot, Gerin & Thayer
//     2006) → the long night bar: THE TEXT spike, then REPLAY / PREVIEW spikes … → HOURS → two blood-pressure gauges
//     (Glynn et al. 2002: the needle stays up and rises again with a thought; with a puzzle it settles) → three dials
//     BLOOD PRESSURE / HEART RATE / CORTISOL ↑ (Ottaviani et al. 2016) → spikes with valleys ✓ vs a plateau ✗.
//  C  coral MatchFill → LAB BAY 3: the heart in a tiny tie alone at a long meeting table, the wall clock spinning.
//  D  MatchFill → SKIT 3 in bed (Loop small on the bed; the heart beats in the x-ray window).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { Bedroom } from "./ch2";
import { CH2_END } from "./ch2";
import { win } from "./lib/bits";
import { HeartGuy, LoopBrain, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { BoardTitle, CHALK, CHALK_Y, ClockBanner, Mark, Src, ease, lerp, pop } from "./lib/kit";
import { O, WallClock } from "./lib/places";
import { bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, BOARD, FLAT, LAB, LAB_W, LabBays, MindLab, SeatChair } from "./lib/sets";
import { MatchFill } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const A0 = CH2_END - 1;
export const T3 = {
  twelve: at("It's twelve forty", A0),
  nothing: at("Nothing has happened", A0),
  body: at("his body is getting ready", A0),
  fight: at("for a fight", A0),
  stress: at("Your stress response", A0),
  thought: at("A thought about one will do", A0),
  y2006: at("In 2006", A0),
  name: at("gave this a name", A0),
  pc: at("the perseverative cognition hypothesis", A0),
  simple: at("The idea is simple", A0),
  moment: at("A stressful moment lasts", A0),
  over: at("every time you think it over", A0),
  back: at("back on", at("every time you think it over", A0)),
  stretch: at("can stretch a short stress", A0),
  hours: at("into hours", A0),
  bp: at("You can see it in blood pressure", A0),
  y2002: at("In a 2002 study", A0),
  slower: at("slower to come back down", A0),
  upAgain: at("it went up again", A0),
  distract: at("People given a simple distraction", A0),
  recovered: at("recovered better", A0),
  y2016: at("In 2016", A0),
  higherBp: at("higher blood pressure", A0),
  heart: at("a faster heart rate", A0),
  cortisol: at("the stress hormone cortisol", A0),
  oneNight: at("One worried night won't hurt you", A0),
  spikes: at("Your body is built for spikes", A0),
  settle: at("never get time to settle", A0),
  started: at("Noah's body thinks the meeting has already started", A0),
  agenda: at("no agenda", A0),
  endTime: at("no end time", A0),
  nobody: at("nobody else in the room", A0),
};
const SK3 = skitWin(3);

// ================================================================= A · bedroom, the heart
const BED_KEYS: readonly CamKey[] = [
  [0, 1.3, 2560, 560],
  [T3.twelve + 0.2, 1.3, 2560, 560],
  [T3.twelve + 1.6, 1.15, 2560, 500],
];
const CHEST = { x: FLAT.bed - 330 + 160, y: 905 - 205 };
const XRay: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly o: number; readonly rate: number }> = ({ now, x, y, o, rate }) => {
  if (o <= 0.01) return null;
  const beat = Math.max(0, Math.sin(now * Math.PI * 2 * rate)) ** 6;
  return (
    <g opacity={o}>
      <path d={`M ${x} ${y - 20} L ${x + 40} ${y - 200}`} stroke={PAL.paper} strokeWidth={4} strokeDasharray="10 8" />
      <circle cx={x + 40} cy={y - 330} r={130} fill="#fde6ea" {...O} strokeWidth={4} />
      <HeartGuy x={x + 40} y={y - 230} s={0.62} beat={beat} worried />
    </g>
  );
};
const BedA: React.FC<{ readonly now: number }> = ({ now }) => {
  const xray = ease(now, T3.body - 0.3, T3.body + 0.5);
  const rate = lerp(1.1, 2.2, ease(now, T3.fight, T3.thought + 1));
  const bubble = win(now, T3.stress - 0.2, T3.y2006 - 0.5);
  const bolt = win(now, T3.thought, T3.y2006 - 0.5, 0.15, 0.3);
  return (
    <Bedroom now={now} keys={BED_KEYS} clock="12:40" tired={0.45}>
      <XRay now={now} x={CHEST.x} y={CHEST.y} o={xray} rate={rate} />
      {bubble > 0.01 && (
        <g opacity={bubble}>
          {[
            [FLAT.bed - 380, 600, 12],
            [FLAT.bed - 410, 560, 18],
          ].map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} fill={PAL.paper} {...O} />
          ))}
          <ellipse cx={FLAT.bed - 470} cy={420} rx={150} ry={110} fill={PAL.paper} {...O} />
          <rect x={FLAT.bed - 510} y={350} width={80} height={130} rx={4} fill="#8a5a3c" {...O} />
          <Txt x={FLAT.bed - 470} y={395} t="DANA" size={22} color={PAL.paper} />
        </g>
      )}
      {bolt > 0.01 && (
        <path d={`M ${FLAT.bed - 340} 470 L ${CHEST.x - 60} 420 L ${CHEST.x - 20} 430 L ${CHEST.x + 20} 300`} stroke={PAL.mustard} strokeWidth={10} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={bolt} />
      )}
    </Bedroom>
  );
};
const BedAOverlay: React.FC<{ readonly now: number }> = ({ now }) => <ClockBanner now={now} at={T3.twelve - 0.1} out={T3.body + 1.2} time="12:40 AM" title="THE MEETING THAT STARTS AT MIDNIGHT" h={12} m={40} />;

// ================================================================= B · Mind Lab board
const MF4 = { start: T3.y2006 - 0.55, dur: 0.45 };
const ML_KEYS: readonly CamKey[] = [[0, 1.0, 960, 540]];
const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly v: number; readonly label: string; readonly up?: boolean }> = ({ x, y, r, v, label, up }) => {
  const a = Math.PI * (1 - v);
  return (
    <g>
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r} ${y} Z`} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d={`M ${x + r * Math.cos(Math.PI * 0.3)} ${y - r * Math.sin(Math.PI * 0.3)} A ${r} ${r} 0 0 1 ${x + r} ${y}`} fill="none" stroke={PAL.bad} strokeWidth={14} />
      <path d={`M ${x - r} ${y} A ${r} ${r} 0 0 1 ${x + r * Math.cos(Math.PI * 0.7)} ${y - r * Math.sin(Math.PI * 0.7)}`} fill="none" stroke={PAL.good} strokeWidth={14} />
      <path d={`M ${x} ${y} L ${x + Math.cos(a) * r * 0.82} ${y - Math.sin(a) * r * 0.82}`} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" />
      <circle cx={x} cy={y} r={12} fill={PAL.navy} {...O} />
      <Txt x={x} y={y + 50} t={label} size={32} color={CHALK} />
      {up && <Txt x={x + r * 0.95} y={y - r - 10} t="↑" size={64} color={CHALK_Y} />}
    </g>
  );
};
const Board: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const s1 = 1 - ease(now, T3.bp - 0.4, T3.bp);
  const s2 = ease(now, T3.bp - 0.1, T3.bp + 0.4) * (1 - ease(now, T3.y2016 - 0.4, T3.y2016));
  const s3 = ease(now, T3.y2016 - 0.1, T3.y2016 + 0.4) * (1 - ease(now, T3.oneNight - 0.4, T3.oneNight));
  const s4 = ease(now, T3.oneNight - 0.1, T3.oneNight + 0.4);
  // night bar spikes
  const spikes = [
    { x: 460, t: T3.moment, l: "THE TEXT", c: PAL.coral },
    { x: 640, t: T3.over, l: "REPLAY", c: PAL.blue },
    { x: 800, t: T3.over + 0.6, l: "REPLAY", c: PAL.blue },
    { x: 960, t: T3.back, l: "PREVIEW", c: PAL.orange },
    { x: 1120, t: T3.stretch, l: "REPLAY", c: PAL.blue },
    { x: 1280, t: T3.stretch + 0.6, l: "PREVIEW", c: PAL.orange },
  ];
  // gauges
  const needleA = lerp(0.82, 0.62, ease(now, T3.slower, T3.slower + 2.5)) + 0.2 * win(now, T3.upAgain, T3.distract, 0.4, 0.6);
  const needleB = lerp(0.82, 0.3, ease(now, T3.distract + 0.4, T3.recovered + 0.6));
  return (
    <g>
      {s1 > 0.01 && (
        <g opacity={s1}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="PERSEVERATIVE COGNITION" p={pop(now, T3.y2006 + 0.4)} size={50} />
          {pop(now, T3.pc + 1) > 0.01 && <Txt x={cx} y={BOARD.y + 150} t="= thinking it over and over" size={40} color={CHALK_Y} font="cursive" />}
          <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Brosschot, Gerin & Thayer · 2006" p={pop(now, T3.name) * (1 - ease(now, T3.hours - 0.3, T3.hours))} />
          {now > T3.simple && (
            <g>
              <path d={`M 380 560 L ${lerp(380, 1420, ease(now, T3.simple, T3.moment + 0.6))} 560`} stroke={CHALK} strokeWidth={5} strokeLinecap="round" />
              <Txt x={400} y={610} t="12:40 AM" size={28} color={CHALK} anchor="start" />
              <Txt x={1400} y={610} t="9:00 AM" size={28} color={CHALK} anchor="end" />
              {spikes.map((s) => {
                const p = pop(now, s.t);
                if (p <= 0.01) return null;
                const h = 170 * Math.min(1.05, p);
                return (
                  <g key={`${s.x}`}>
                    <path d={`M ${s.x - 40} 560 L ${s.x} ${560 - h} L ${s.x + 40} 560`} fill="none" stroke={s.c} strokeWidth={7} strokeLinejoin="round" />
                    <Txt x={s.x} y={560 - h - 18} t={s.l} size={24} color={CHALK} />
                  </g>
                );
              })}
              {pop(now, T3.hours) > 0.01 && (
                <g opacity={Math.min(1, pop(now, T3.hours))}>
                  <path d="M 440 650 L 440 670 L 1320 670 L 1320 650" stroke={CHALK_Y} strokeWidth={4} fill="none" />
                  <Txt x={880} y={715} t="HOURS" size={36} color={CHALK_Y} />
                </g>
              )}
            </g>
          )}
        </g>
      )}
      {s2 > 0.01 && (
        <g opacity={s2}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="BLOOD PRESSURE, AFTER A STRESS" p={1} size={44} />
          <Gauge x={630} y={500} r={170} v={needleA} label="THINKING IT OVER" />
          <Gauge x={1170} y={500} r={170} v={needleB} label="DISTRACTED" />
          {win(now, T3.upAgain - 0.2, T3.distract) > 0.01 && (
            <g opacity={win(now, T3.upAgain - 0.2, T3.distract)}>
              <ellipse cx={630} cy={250} rx={110} ry={56} fill={PAL.paper} {...O} />
              <Txt x={630} y={262} t="…and then…" size={30} color={PAL.navy} font="cursive" />
            </g>
          )}
          {pop(now, T3.distract) > 0.01 && (
            <g transform={`translate(1170 250) scale(${Math.min(1, pop(now, T3.distract))})`} {...O}>
              <rect x={-60} y={-40} width={56} height={56} fill={PAL.mustard} />
              <rect x={4} y={-40} width={56} height={56} fill={PAL.sky} />
              <rect x={-60} y={20} width={56} height={56} fill={PAL.coral} />
              <rect x={10} y={26} width={56} height={56} fill={PAL.sage} transform="rotate(12 38 54)" />
            </g>
          )}
          <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Glynn, Christenfeld & Gerin · 2002" p={pop(now, T3.y2002)} />
        </g>
      )}
      {s3 > 0.01 && (
        <g opacity={s3}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="DOZENS OF STUDIES, ONE PICTURE" p={1} size={44} />
          {[
            { x: 520, l: "BLOOD PRESSURE", t: T3.higherBp },
            { x: 900, l: "HEART RATE", t: T3.heart },
            { x: 1280, l: "CORTISOL", t: T3.cortisol },
          ].map((d) => (
            <g key={d.l} opacity={Math.min(1, pop(now, T3.y2016 + 0.3) * 1.5)}>
              <Gauge x={d.x} y={470} r={120} v={lerp(0.45, 0.85, ease(now, d.t, d.t + 0.8))} label={d.l} up={now > d.t + 0.5} />
            </g>
          ))}
          <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Ottaviani et al. · Psychological Bulletin · 2016" p={pop(now, T3.y2016 + 0.6)} />
        </g>
      )}
      {s4 > 0.01 && (
        <g opacity={s4}>
          <BoardTitle x={cx} y={BOARD.y + 82} t="SPIKES ARE FINE. PLATEAUS AREN'T." p={1} size={44} />
          {(() => {
            const a = ease(now, T3.spikes - 0.3, T3.spikes + 1.4);
            const b = ease(now, T3.settle - 1.2, T3.settle + 0.6);
            const pts1 = Array.from({ length: 41 }, (_, i) => {
              const u = i / 40;
              const yy = 360 - 110 * Math.max(0, Math.sin(u * Math.PI * 6)) ** 3;
              return `${400 + u * 920 * a} ${yy}`;
            });
            const pts2 = Array.from({ length: 41 }, (_, i) => {
              const u = i / 40;
              const yy = 620 - 110 * Math.min(1, u * 4) + 10 * Math.sin(u * 40);
              return `${400 + u * 920 * b} ${yy}`;
            });
            return (
              <g>
                {a > 0.01 && <path d={`M ${pts1.join(" L ")}`} fill="none" stroke={PAL.sky} strokeWidth={7} strokeLinejoin="round" />}
                {a > 0.9 && <Mark x={1380} y={300} kind="tick" r={32} />}
                {b > 0.01 && <path d={`M ${pts2.join(" L ")}`} fill="none" stroke={PAL.orange} strokeWidth={7} strokeLinejoin="round" />}
                {b > 0.9 && <Mark x={1380} y={520} kind="cross" r={32} />}
              </g>
            );
          })()}
        </g>
      )}
    </g>
  );
};
const LabB: React.FC<{ readonly now: number }> = ({ now }) => {
  const point = win(now, T3.pc - 0.4, T3.bp) + win(now, T3.y2016, T3.started);
  return (
    <SafeShot now={now} keys={ML_KEYS} worldW={LAB_W}>
      <MindLab>
        <Board now={now} />
        <HostLive now={now} x={LAB.hostL} y={905} scale={0.7} pose={point > 0.5 ? "free" : "rest"} leftArm={20} rightArm={point > 0.5 ? 115 : 20} pointer={point > 0.5 ? "point" : "up"} mood={now > T3.oneNight ? "happy" : "thinking"} look={0.5} />
      </MindLab>
    </SafeShot>
  );
};

// ================================================================= C · bay 3: the heart's lonely meeting
const MF5 = { start: T3.started - 0.5, dur: 0.45 };
const MEET_KEYS: readonly CamKey[] = [[0, 1.0, BAY(2), 540]];
const Meeting: React.FC<{ readonly now: number }> = ({ now }) => {
  const hrs = (now - T3.started) * 3;
  const chairs = [-500, -300, -100, 100, 300, 500];
  return (
    <SafeShot now={now} keys={MEET_KEYS} worldW={BAYS_W}>
      <LabBays>
        <WallClock x={BAY(2) + 560} y={230} r={80} h={hrs} m={hrs * 60} />
        {chairs.map((dx, i) => (
          <SeatChair key={dx} x={BAY(2) + dx} facing={i < 3 ? 1 : -1} c="#7a8696" />
        ))}
        <g {...O}>
          <rect x={BAY(2) - 620} y={905 - 270} width={1240} height={26} rx={8} fill="#c9a27a" />
          <rect x={BAY(2) - 580} y={905 - 244} width={22} height={244} fill="#8a5a3c" />
          <rect x={BAY(2) + 558} y={905 - 244} width={22} height={244} fill="#8a5a3c" />
        </g>
        <SeatChair x={BAY(2) - 760} facing={1} c="#c0496a" />
        <HeartGuy x={BAY(2) - 730} y={905 - 147} s={0.9} beat={Math.max(0, Math.sin(now * Math.PI * 4)) ** 6} worried />
        {[
          { t: "NO AGENDA", at: T3.agenda, x: BAY(2) - 300 },
          { t: "NO END TIME", at: T3.endTime, x: BAY(2) + 60 },
          { t: "NOBODY ELSE", at: T3.nobody, x: BAY(2) + 400 },
        ].map((k) => {
          const p = pop(now, k.at);
          if (p <= 0.01) return null;
          return (
            <g key={k.t} transform={`translate(${k.x} 360) scale(${Math.min(1.1, p)})`}>
              <rect x={-k.t.length * 11 - 20} y={-32} width={k.t.length * 22 + 40} height={54} rx={12} fill={PAL.paper} {...O} />
              <Txt x={0} y={8} t={k.t} size={30} color={PAL.navy} />
            </g>
          );
        })}
      </LabBays>
    </SafeShot>
  );
};

// ================================================================= D · skit 3 in bed
const MF6 = { start: SK3.start - 0.7, dur: 0.4 };
const SKIT_KEYS: readonly CamKey[] = [[0, 1.3, 2560, 560]];
const BedSkit: React.FC<{ readonly now: number }> = ({ now }) => (
  <Bedroom now={now} keys={SKIT_KEYS} clock="12:51" tired={0.5} expression={now > SK3.start + 9 ? "neutral" : "worried"}>
    <XRay now={now} x={CHEST.x} y={CHEST.y} o={1} rate={2.4} />
    <LoopBrain x={FLAT.bed + 330} y={905 - 150 + bounce("BRAIN", now)} scale={0.45} mood={now > SK3.start + 12 ? "happy" : "shock"} leftArm={60} rightArm={90} />
  </Bedroom>
);

const Ch3Body: React.FC<{ readonly now: number }> = ({ now }) => {
  if (now < MF4.start) {
    return (
      <g>
        <BedA now={now} />
        <BedAOverlay now={now} />
      </g>
    );
  }
  if (now < MF4.start + MF4.dur) return <MatchFill now={now} start={MF4.start} dur={MF4.dur} x={CHEST.x - 1600} y={420} color="#2f6f66" mode="fill" from={<BedA now={now} />} />;
  if (now < MF4.start + 2 * MF4.dur) return <MatchFill now={now} start={MF4.start + MF4.dur} dur={MF4.dur} x={960} y={430} color="#2f6f66" mode="reveal" to={<LabB now={now} />} />;
  if (now < MF5.start) return <LabB now={now} />;
  if (now < MF5.start + MF5.dur) return <MatchFill now={now} start={MF5.start} dur={MF5.dur} x={960} y={480} color={PAL.coral} mode="fill" from={<LabB now={now} />} />;
  if (now < MF5.start + 2 * MF5.dur) return <MatchFill now={now} start={MF5.start + MF5.dur} dur={MF5.dur} x={960} y={480} color={PAL.coral} mode="reveal" to={<Meeting now={now} />} />;
  if (now < MF6.start) return <Meeting now={now} />;
  if (now < MF6.start + MF6.dur) return <MatchFill now={now} start={MF6.start} dur={MF6.dur} x={660} y={505} color="#e2525c" mode="fill" from={<Meeting now={now} />} />;
  if (now < MF6.start + 2 * MF6.dur) return <MatchFill now={now} start={MF6.start + MF6.dur} dur={MF6.dur} x={1040} y={330} color="#e2525c" mode="reveal" to={<BedSkit now={now} />} />;
  return <BedSkit now={now} />;
};

export const CH3_END = SK3.end + 0.2;
export const CH3_SCENES = [mkScene("Ch3", CH2_END, CH3_END, Ch3Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH3_SFX: SfxCue[] = [
  c(T3.twelve, "clock-tick"),
  c(T3.body, "pop-small"),
  c(T3.fight, "heartbeat", 0.35),
  c(T3.stress, "pop-small"),
  c(T3.thought, "neuron-zap", 0.25),
  c(MF4.start, "whoosh-soft"),
  c(T3.pc, "ding"),
  c(T3.simple, "marker"),
  c(T3.moment, "pop"),
  c(T3.over, "pop-small"),
  c(T3.over + 0.6, "pop-small"),
  c(T3.back, "pop-small"),
  c(T3.stretch, "pop-small"),
  c(T3.hours, "ding"),
  c(T3.bp, "swipe"),
  c(T3.upAgain, "pop"),
  c(T3.distract, "click"),
  c(T3.recovered, "sparkle-twinkle"),
  c(T3.y2016, "swipe"),
  c(T3.higherBp, "pop-small"),
  c(T3.heart, "pop-small"),
  c(T3.cortisol, "pop-small"),
  c(T3.oneNight, "swipe"),
  c(T3.settle, "pop"),
  c(MF5.start, "whoosh-soft"),
  c(T3.agenda, "pop-small"),
  c(T3.endTime, "clock-tick"),
  c(T3.nobody, "pop-small"),
  c(MF6.start, "whoosh-soft"),
  c(SK3.start + 6.5, "boing"),
];
