// Story 11 · Part 4: the end of Ch 2 (Cowles' hand-over, SKIT 2, panic burns out) + CHAPTER 3 "One small yes" up to step
// two of the fake bank call — from "For Charlotte, the way out…" (PART3_END) to "…at that very moment." (PART4_END).
//  A  HQ screen (Trump beside it): Flow s01 shoe box — $50,000 IN CASH · IN A SHOE BOX · "FOR SAFEKEEPING"
//  B  dive through the screen → DUSK STREET, full screen: the car pulls up; she walks out and slides the box through the
//     back window; the car drives off; her article + a police report
//  C  coral wipe → SKIT 2 in Ethan's flat (no Trump): pineapple car thought; THINKING switch flips OFF, PANIC on; a cereal
//     box full of cash → HeadDive: the red light fades, the Brain yawns (PANIC BURNS OUT)
//  D  coral wipe → HQ desk: PAGE THREE, tab 3, CONSISTENCY → the screen: "Hello, I'm a criminal…" CALL ENDED → dive: the
//     STAIRCASE (top steps FREE) → out: Modic & Lea 2013 → 14 types (numbered, not invented) → dive: the crowd (most fell
//     for one), the four predictors (CONSISTENCY brightest), Ethan's YES badge → out: Freedman & Fraser 1966, foot in the
//     door → dive: the staircase call — step 1 (Miami watch ✗, "No, I'm at home", same team), step 2 (the code, read back,
//     the scammer logs in as you).
// Facts: review.md (Cowles; Modic & Lea 2013 — four factors; Freedman & Fraser 1966 JPSP 4:195). Trump only at the HQ beats.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { FEET } from "../hook";
import { Chip, Svg, ThoughtCloud } from "../lib/bits";
import { Caller, Cowles, Ethan, INK, PAL, Worker } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ, HQ_FEET, HQ_W, SCREEN, SPOT } from "../lib/hq";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, circlePath, rectPath, sparkPlan } from "../lib/neonFx";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { DuskStreet, Flat, HeadRoom } from "../lib/sets";
import { HeadDive, MatchFill, ScreenThrough } from "../lib/transitions";
import { EraBadge, SvgImg, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, rectOnScreen, screenPos, walk } from "../lib/view";
import { at, endOf } from "../lib/words";
import { pop } from "../part1/ch1";
import { GapSlide, PART3_END } from "../part3/ch2";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) => smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));
const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const A0 = PART3_END;
const T = {
  charlotte: at("For Charlotte, the way out", A0),
  take: at("Take out fifty thousand", A0),
  shoe: at("shoe box", A0),
  safe: at("for safekeeping", A0),
  evening: at("That evening", A0),
  car: at("a car pulled up", A0),
  walked: at("She walked out", A0),
  slid: at("slid the box", A0),
  seat: endOf("into the seat", A0),
  wrote: at("She later wrote", A0),
  reported: at("reported it to the police", A0),
  skit: at("Brain, the man on the phone says", A0),
  pineapples: at("illegal pineapples", A0),
  ohNo: at("Oh no", A0),
  fruit: at("about fruit yesterday", A0),
  hangUp: at("Should we hang up", A0),
  noTime: at("No time for thinking", A0),
  switched: at("switched off the thinking", A0),
  cereal: at("in a cereal box", A0),
  skitEnd: endOf("in a cereal box", A0),
  panic: at("Panic is powerful", A0),
  burns: at("it burns out", A0),
  nobody: at("Nobody stays terrified", A0),
  soKeep: at("So to keep a smart person", A0),
  weeks: at("even weeks", A0),
  quieter: at("something quieter", A0),
  consistent: at("stay consistent", A0),
  agreed: endOf("first thing you agreed to", A0),
  noScammer: at("No scammer opens with", A0),
  criminal: at("I'm a criminal", A0),
  please: at("Please go and buy me", A0),
  giftCards: endOf("of gift cards", A0),
  instead: at("Instead, every con", A0),
  staircase: at("is a staircase", A0),
  firstFew: at("the first few steps", A0),
  nothing: endOf("cost you nothing", A0),
  y2013: at("In 2013", A0),
  modic: at("David Modic", A0),
  exeter: at("University of Exeter", A0),
  complies: at("who complies with scams", A0),
  asked: at("They asked people", A0),
  fourteen: at("fourteen types", A0),
  persuaded: at("could be persuaded", A0),
  most: at("Most of the people", A0),
  believable: at("found one believable", A0),
  four: at("four things helped", A0),
  respect: at("Respect for authority", A0),
  going: at("Going along with", A0),
  low: at("Low self-control", A0),
  fourth: at("a fourth one", A0),
  need: at("The need to be consistent", A0),
  once: at("Once we've said yes", A0),
  kind: at("the kind of person", A0),
  since: at("Psychologists have known this", A0),
  california: at("in California", A0),
  tiny: at("a tiny request", A0),
  big: at("a big one later", A0),
  foot: at("the foot in the door", A0),
  heres: at("Here's how that staircase", A0),
  step1: at("Step one is free", A0),
  miami: at("in Miami right now", A0),
  no: at("No, you say", A0),
  home: at("You're at home", A0),
  firstYes: at("your first small yes", A0),
  team: at("the same team", A0),
  together: endOf("a problem together", A0),
  step2: at("Step two is free too", A0),
  code: at("sent a code", A0),
  readBack: at("Just read it back", A0),
  realBank: at("from your real bank", A0),
  logIn: at("trying to log in as you", A0),
  moment: endOf("that very moment", A0),
};
export const PART4_END = (T.moment + at("Step three is where", A0)) / 2;

// ================================================================ shared pieces
const ShoeBox: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-50} y={-30} width={100} height={60} rx={4} fill="#FF2E88" {...O} />
    <rect x={-54} y={-38} width={108} height={14} rx={3} fill="#2D366F" {...O} />
    <rect x={-30} y={-46} width={18} height={12} fill="#153540" {...O} strokeWidth={1.4} />
    <rect x={4} y={-48} width={18} height={12} fill="#153540" {...O} strokeWidth={1.4} />
  </g>
);

const Pineapple: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -26 l -10 -22 l 10 8 l 10 -8 l -10 22" fill="#00FFA3" {...O} strokeWidth={1.6} />
    <ellipse cx={0} cy={0} rx={16} ry={24} fill={PAL.mustard} {...O} strokeWidth={1.6} />
    <path d="M -10 -10 L 10 10 M 10 -10 L -10 10 M -12 6 L 4 -14" stroke="#2B3369" strokeWidth={1.4} />
  </g>
);

// ---- the STAIRCASE (full-frame design space 1920 × 1080; also shown on the HQ screen)
export const STEP = { x0: 300, y0: 640, w: 150, h: 58 } as const;
export const stepTop = (i: number) => ({ x: STEP.x0 + i * STEP.w, y: STEP.y0 + i * STEP.h }); // top-left of step i (1-based)

/** `hideCallAt` (Part 5): the step-2 code text + the scammer's login screen fade out from then (Part 4 never sets it). */
export const Staircase: React.FC<{ readonly now: number; readonly call?: boolean; readonly hideCallAt?: number }> = ({ now, call, hideCallAt = 1e9 }) => {
  const hide = smooth(ramp(now, hideCallAt, hideCallAt + 0.5));
  const free = pop(now, T.firstFew);
  const lit1 = call && now >= T.step1;
  const lit2 = call && now >= T.step2;
  const miami = call ? pop(now, T.miami) * (1 - smooth(ramp(now, T.step2 - 0.4, T.step2))) : 0;
  const noBubble = call ? win(now, T.no, T.team, 0.25, 0.3) : 0;
  const yes = call ? pop(now, T.firstYes) * (1 - smooth(ramp(now, T.step2 - 0.4, T.step2))) : 0;
  const team = call ? pop(now, T.team) * (1 - smooth(ramp(now, T.step2 - 0.4, T.step2))) : 0;
  const sms = call ? pop(now, T.code) * (1 - hide) : 0;
  const read = call ? win(now, T.readBack + 0.2, T.moment + 2, 0.25, 0.3) : 0;
  const scam = call ? pop(now, T.realBank) * (1 - hide) : 0;
  const typed = "482913";
  const nT = Math.round(clamp01((now - T.logIn + 0.6) / 1.2) * typed.length);
  const loggedIn = call ? pop(now, T.logIn + 1.0) : 0;
  return (
    <g>
      <defs>
        <linearGradient id="stairDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.35" stopColor="#0C1724" />
          <stop offset="1" stopColor="#15367E" />
        </linearGradient>
      </defs>
      <rect x={-40} y={-40} width={2000} height={1160} fill="url(#stairDark)" stroke="none" />
      {/* top landing */}
      <rect x={-40} y={STEP.y0} width={STEP.x0 + 40} height={1080 - STEP.y0 + 40} fill="#1F153E" {...O} />
      {Array.from({ length: 11 }, (_, k) => {
        const i = k + 1;
        const t = stepTop(i);
        const lit = (i === 1 && lit1) || (i === 2 && lit2);
        return (
          <g key={i}>
            <rect x={t.x - STEP.w} y={t.y} width={STEP.w * 2 + 400} height={1200} fill={i <= 3 ? "#1F153E" : `rgba(70,60,150,${0.3 + 0.04 * i})`} {...O} />
            {lit && <NeonLine d={`M ${t.x - STEP.w + 6} ${t.y + 6} L ${t.x - 6} ${t.y + 6}`} color={NEON.green} w={7} />}
          </g>
        );
      })}
      {/* v2: neon edge along the stair profile */}
      <NeonLine
        d={`M -40 ${STEP.y0} ` + Array.from({ length: 11 }, (_, k) => { const t = stepTop(k + 1); return `L ${t.x - STEP.w} ${t.y - STEP.h} L ${t.x - STEP.w} ${t.y} L ${t.x} ${t.y}`; }).join(" ")}
        color={NEON.cyan}
        w={3}
        glow={0.8}
      />
      {/* FREE tags on the first three steps */}
      {[1, 2, 3].map((i) => {
        const t = stepTop(i);
        return <Chip key={i} x={t.x - STEP.w / 2} y={t.y + 34} t="FREE" p={free} size={30} color={PAL.paper} fill={PAL.blue} />;
      })}
      {call && [1, 2].map((i) => {
        const t = stepTop(i);
        return <Chip key={`s${i}`} x={t.x - STEP.w / 2} y={t.y - 34} t={`STEP ${i}`} p={pop(now, i === 1 ? T.step1 : T.step2)} size={30} color={INK} fill={NEON.cyan} />;
      })}
      <Ethan x={190} y={STEP.y0} scale={1.05} expression={call && now > T.realBank ? "worried" : "neutral"} hold={call ? <Phone x={0} y={0} s={1.2} glow /> : undefined} leftArm={call ? undefined : 14} rightArm={call ? undefined : 20} />
      {/* step 1: the Miami watch */}
      {miami > 0.01 && (
        <g transform={`translate(${stepTop(1).x + 60} ${stepTop(1).y - 200}) scale(${1.7 * Math.min(1.05, miami)})`}>
          <circle cx={0} cy={0} r={34} fill="#0B0E1C" {...O} strokeWidth={3} />
          <NeonLine d={circlePath(0, 0, 34)} color={NEON.purple} w={2.4} draw={Math.min(1, miami * 1.15)} />
          <rect x={-14} y={-60} width={28} height={26} rx={6} fill={PAL.wood} {...O} />
          <rect x={-14} y={34} width={28} height={26} rx={6} fill={PAL.wood} {...O} />
          <path d="M 0 0 L 0 -20 M 0 0 L 14 6" stroke={INK} strokeWidth={4} strokeLinecap="round" />
          <Txt x={0} y={-74} t="MIAMI?" size={22} color={PAL.navy} />
          {now > T.no && <path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" />}
        </g>
      )}
      {noBubble > 0.01 && (
        <g opacity={noBubble}>
          <path d="M 120 210 Q 120 170 170 170 L 420 170 Q 470 170 470 210 Q 470 250 420 250 L 250 250 L 220 290 L 220 250 L 170 250 Q 120 250 120 210 Z" fill="#0B0E1C" {...O} strokeWidth={3} />
          <NeonLine d="M 120 210 Q 120 170 170 170 L 420 170 Q 470 170 470 210 Q 470 250 420 250 L 250 250 L 220 290 L 220 250 L 170 250 Q 120 250 120 210 Z" color={NEON.blue} w={2.6} />
          <Txt x={295} y={222} t="No, I'm at home." size={32} />
        </g>
      )}
      <Chip x={600} y={140} t="FIRST SMALL YES" p={yes} size={36} color={PAL.paper} fill={PAL.blue} />
      {/* the caller, in a phone window, top right */}
      {call && (
        <g opacity={smooth(ramp(now, T.step1 - 0.3, T.step1))}>
          <rect x={1260} y={80} width={560} height={360} rx={24} fill="#15367E" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(1260, 80, 560, 360, 24)} color={NEON.blue} w={3.2} />
          <rect x={1280} y={100} width={520} height={320} rx={16} fill="#15367E" stroke="none" />
          {scam > 0.01 ? (
            <g opacity={Math.min(1, scam)}>
              <rect x={1300} y={120} width={480} height={280} rx={10} fill="#0B1421" {...O} />
              <rect x={1300} y={120} width={480} height={44} rx={10} fill={NEON.panel2} stroke="none" />
              <Txt x={1540} y={152} t="YOUR BANK · LOG IN" size={24} color={NEON.white} />
              <Txt x={1330} y={214} t="one-time code:" size={24} color={NEON.text2} anchor="start" />
              <rect x={1330} y={232} width={420} height={56} rx={8} fill="#0B0E1C" {...O} />
              <Txt x={1350} y={272} t={typed.slice(0, nT) + (nT < typed.length && Math.floor(now * 3) % 2 ? "▌" : "")} size={36} color={PAL.navy} anchor="start" />
              <Chip x={1540} y={350} t="LOGGED IN AS YOU" p={loggedIn} size={30} color={PAL.paper} fill={PAL.coral} />
              <Txt x={1540} y={392} t="the scammer's screen" size={18} color={NEON.text2} />
            </g>
          ) : (
            <g>
              <Caller x={1540} y={470} scale={0.85} n={0} facing={-1} expression="happy" leftArm={14} rightArm={40} />
              <Txt x={1540} y={140} t="“YOUR BANK”" size={28} color={NEON.white} />
            </g>
          )}
          <path d={`M 300 ${STEP.y0 - 240} Q 800 ${STEP.y0 - 420} 1260 300`} fill="none" stroke={PAL.orange} strokeWidth={5} strokeDasharray="14 12" />
        </g>
      )}
      {/* same team: two hands meet on the line */}
      {team > 0.01 && (
        <g transform={`translate(800 ${STEP.y0 - 330}) scale(${1.6 * Math.min(1.05, team)})`}>
          <path d="M -70 0 L -10 -10 L 10 0 L -10 12 Z" fill="#fadcc4" {...O} />
          <path d="M 70 0 L 10 -10 L -10 0 L 10 12 Z" fill="#1E143B" {...O} />
          <Chip x={0} y={70} t="SAME TEAM" p={1} size={30} color={PAL.paper} fill={PAL.navy} />
        </g>
      )}
      {/* step 2: the code on his phone, read back */}
      {sms > 0.01 && (
        <g transform={`translate(640 330) scale(${1.35 * Math.min(1.05, sms)})`}>
          <rect x={-210} y={-80} width={420} height={160} rx={22} fill="#0B0E1C" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-210, -80, 420, 160, 22)} color={NEON.cyan} w={2.6} draw={Math.min(1, sms * 1.15)} />
          <Txt x={0} y={-34} t="Your code is 482913." size={30} />
          <Txt x={0} y={4} t="Never share this code." size={26} color={PAL.coral} />
          <Txt x={0} y={52} t="— your real bank" size={22} color={NEON.text2} />
        </g>
      )}
      {read > 0.01 && (
        <g opacity={read}>
          <text x={640} y={530} textAnchor="middle" fontFamily={HAND_FONT} fontSize={64} fill={INK} stroke="none">
            “4… 8… 2… 9… 1… 3”
          </text>
        </g>
      )}
    </g>
  );
};

// ================================================================ A–B · HQ → the dusk street
const HQK: readonly CamKey[] = [[0, 1.2, 2300, 480]];
const DIVE_ST = { at: T.evening - 0.3, dur: 1.2 };

const ShoeboxSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <SvgImg src="scam/flow/s01-shoebox.jpg" x={0} y={0} w={1920} h={1080} fit="slice" />
    <rect x={0} y={0} width={1920} height={1080} fill="#15367E" opacity={0.25} stroke="none" />
    <Chip x={460} y={150} t="$50,000 IN CASH" p={pop(now, T.take + 0.3)} size={60} color={PAL.paper} fill={PAL.coral} />
    <Chip x={460} y={270} t="IN A SHOE BOX" p={pop(now, T.shoe)} size={50} />
    <Chip x={460} y={380} t="“FOR SAFEKEEPING”" p={pop(now, T.safe)} size={50} color={PAL.paper} fill={PAL.navy} />
    <rect x={1500} y={1006} width={360} height={42} rx={10} fill={INK} opacity={0.55} stroke="none" />
    <Txt x={1840} y={1036} t="Illustration · AI image" size={24} color={PAL.paper} anchor="end" />
  </g>
);

const CAR_X = 1460;
const StreetView: React.FC<{ readonly now: number }> = ({ now }) => {
  const arrive = smooth(ramp(now, T.car, T.car + 1.3));
  const leave = smooth(ramp(now, T.seat + 0.3, T.seat + 1.8));
  const carX = lerp(CAR_X + 900, CAR_X, arrive) + 1100 * leave;
  const cwOut = walk(now, T.walked - 0.2, T.slid - 0.1, 520, 1180);
  const cwBack = walk(now, T.seat + 0.4, T.seat + 2.4, 1180, 470);
  const back = now >= T.seat + 0.4;
  const cw = back ? cwBack : cwOut;
  const home = 1 - smooth(ramp(now, T.seat + 2.3, T.seat + 2.7));
  const out = smooth(ramp(now, T.walked - 0.3, T.walked));
  const slide = smooth(ramp(now, T.slid, T.slid + 0.9));
  const article = pop(now, T.wrote);
  const report = pop(now, T.reported);
  return (
    <DuskStreet noCar>
      {/* the car (the set is drawn without its parked car, so this one can drive in and out) */}
      <g transform={`translate(${carX - CAR_X} 0)`}>
        <g transform={`translate(${CAR_X} 960)`}>
          <path d="M -330 -40 L -330 -120 Q -320 -150 -280 -150 L -180 -150 L -110 -230 L 140 -230 L 220 -150 L 300 -140 Q 340 -130 340 -90 L 340 -40 Z" fill="#2A3357" {...O} />
          <NeonLine d="M -330 -40 L -330 -120 Q -320 -150 -280 -150 L -180 -150 L -110 -230 L 140 -230 L 220 -150 L 300 -140 Q 340 -130 340 -90 L 340 -40 Z" color={NEON.blue} w={2.8} glow={0.8} />
          <path d="M -160 -150 L -100 -214 L 10 -214 L 10 -150 Z" fill="#172D44" {...O} />
          <path d="M 30 -150 L 30 -214 L 130 -214 L 196 -150 Z" fill="#172D44" {...O} />
          <circle cx={-200} cy={-40} r={48} fill="#252D4D" {...O} />
          <circle cx={210} cy={-40} r={48} fill="#252D4D" {...O} />
          <circle cx={-200} cy={-40} r={18} fill="#7480A6" {...O} />
          <circle cx={210} cy={-40} r={18} fill="#7480A6" {...O} />
        </g>
        {/* the box going in through the back window */}
        {slide > 0.01 && slide < 1 && <ShoeBox x={lerp(1240, 1330, slide)} y={lerp(800, 780, slide)} s={0.9 * (1 - 0.4 * slide)} />}
      </g>
      {out > 0.01 && home > 0.01 && (
        <g opacity={out * home}>
          <Cowles x={cw.x} y={940} scale={1.25} walkPhase={cw.walkPhase} facing={back ? -1 : 1} expression="worried" hold={slide < 0.05 ? <ShoeBox x={0} y={0} s={0.9} /> : undefined} leftArm={slide >= 0.05 ? 14 : undefined} rightArm={slide >= 0.05 ? (slide < 1 ? 80 : 20) : undefined} />
        </g>
      )}
      {article > 0.01 && (
        <g transform={`translate(1240 330) rotate(-3) scale(${Math.min(1.05, article)})`}>
          <rect x={-170} y={-200} width={340} height={400} rx={6} fill="#0B0E1C" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-170, -200, 340, 400, 6)} color={NEON.cyan} w={3} draw={Math.min(1, article * 1.15)} />
          <Txt x={0} y={-150} t="“I was scammed”" size={30} />
          <Txt x={0} y={-112} t="by Charlotte Cowles" size={22} color={NEON.text2} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M -140 ${-70 + i * 34} L ${i % 3 === 2 ? 60 : 140} ${-70 + i * 34}`} stroke="#171F3D" strokeWidth={6} />
          ))}
          <Txt x={0} y={182} t="(drawn — her article, Feb 2024)" size={16} color={NEON.text2} />
        </g>
      )}
      {report > 0.01 && (
        <g transform={`translate(1620 360) rotate(4) scale(${Math.min(1.05, report)})`}>
          <rect x={-150} y={-170} width={300} height={340} rx={6} fill="#0B1422" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-150, -170, 300, 340, 6)} color={NEON.blue} w={3} draw={Math.min(1, report * 1.15)} />
          <Txt x={0} y={-120} t="POLICE REPORT" size={30} color={PAL.navy} />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i}>
              <rect x={-120} y={-80 + i * 46} width={22} height={22} fill="#0B0E1C" {...O} strokeWidth={1.8} />
              <path d={`M -86 ${-68 + i * 46} L 120 ${-68 + i * 46}`} stroke="#171F3D" strokeWidth={5} />
            </g>
          ))}
          <path d="M -116 -64 l 6 8 l 14 -18" fill="none" stroke={PAL.blue} strokeWidth={5} />
        </g>
      )}
    </DuskStreet>
  );
};

const HQ4View: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={HQK} worldW={HQ_W}>
    <HQ
      screen={
        <g>
          <GapSlide now={now} />
          {/* the crossfade starts after the join (Part 3's last frame shows the gap slide alone) */}
          <g opacity={smooth(ramp(now, Math.max(A0 + 0.05, T.charlotte - 0.4), T.charlotte + 0.1))}>
            <ShoeboxSlide now={now} />
          </g>
          <g opacity={smooth(ramp(now, DIVE_ST.at - 0.5, DIVE_ST.at - 0.1))}>
            <StreetView now={now} />
          </g>
        </g>
      }
    >
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.take ? "worried" : "happy"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQ>
  </SafeShot>
);

// ================================================================ C · SKIT 2 in the flat → head room (panic fades)
const SKIT_KEYS: readonly CamKey[] = [[0, 1.15, 900, 560]];
const FILL_SK = { at: T.reported + 1.0, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const SWITCH = { x: 1300, y: 400 } as const;
const DIVE_HD = { at: T.skitEnd + 0.25, dur: 1.2 };
const ETHAN_SOFA_HEAD = { x: 300, y: FEET - 1.12 * 248, r: 58 };

const SkitView: React.FC<{ readonly now: number }> = ({ now }) => {
  const cloud = pop(now, T.pineapples - 0.6) * (1 - smooth(ramp(now, T.hangUp, T.hangUp + 0.3)));
  const off = now >= T.switched + 0.4;
  const flip = smooth(ramp(now, T.switched + 0.2, T.switched + 0.5));
  const box = pop(now, T.cereal);
  return (
    <SafeShot now={now} keys={SKIT_KEYS} worldW={1920}>
      <Flat dusk>
        <Ethan x={300} y={FEET} scale={1.12} sitting expression={now > T.ohNo ? "worried" : "neutral"} sweat={now > T.noTime ? 2 : 0} hold={<Phone x={0} y={0} s={1.15} glow />} />
        <PinkBrain x={820} y={FEET} scale={0.9} mood={now > T.cereal ? "panic" : now > T.noTime ? "shock" : now > T.ohNo ? "scared" : "neutral"} leftArm={now > T.noTime ? 150 : 30} rightArm={now > T.switched && now < T.cereal ? 100 : now > T.cereal ? 150 : 30} look={0.4} sweat={now > T.ohNo} />
      </Flat>
      {/* the pineapple car */}
      <ThoughtCloud x={560} y={300} from={{ x: 340, y: 480 }} p={cloud}>
        <g transform="translate(560 316)">
          <path d="M -80 20 L -80 -6 Q -74 -18 -56 -18 L -30 -18 L -12 -40 L 40 -40 L 58 -18 L 80 -14 L 80 20 Z" fill={PAL.sky} {...O} strokeWidth={1.8} />
          <circle cx={-46} cy={20} r={12} fill="#252D4D" stroke="none" />
          <circle cx={48} cy={20} r={12} fill="#252D4D" stroke="none" />
          {[-30, -6, 18].map((x) => (
            <Pineapple key={x} x={x} y={-56} s={0.8} />
          ))}
        </g>
      </ThoughtCloud>
      <Chip x={560} y={150} t="CALL THE REAL POLICE?" p={pop(now, T.hangUp) * (1 - smooth(ramp(now, T.noTime, T.noTime + 0.3)))} size={34} color={PAL.paper} fill={PAL.blue} />
      {/* the THINKING switch */}
      <g transform={`translate(${SWITCH.x} ${SWITCH.y})`}>
        <rect x={-70} y={-90} width={140} height={180} rx={14} fill="#100B21" {...O} strokeWidth={3} />
        <NeonLine d={rectPath(-70, -90, 140, 180, 14)} color={off ? NEON.pink : NEON.blue} w={3} />
        <rect x={-24} y={-50} width={48} height={100} rx={10} fill="#7784A8" {...O} />
        <rect x={-20} y={lerp(-46, 6, flip)} width={40} height={40} rx={8} fill={off ? PAL.coral : PAL.blue} {...O} />
        <Txt x={0} y={-104} t="THINKING" size={26} />
        <Txt x={0} y={124} t={off ? "OFF" : "ON"} size={30} color={off ? PAL.coral : PAL.blue} />
      </g>
      {off && (
        <g transform={`translate(${SWITCH.x + 180} ${SWITCH.y - 40})`}>
          <circle cx={0} cy={0} r={46} fill="#FF3B3B" opacity={0.3 + 0.3 * Math.abs(Math.sin(now * 8))} stroke="none" />
          <circle cx={0} cy={0} r={26} fill="#FF3B3B" {...O} />
          <Txt x={0} y={80} t="PANIC" size={30} color="#FF3B3B" />
        </g>
      )}
      {/* the cereal box full of cash, on the kitchen table */}
      {box > 0.01 && (
        <g transform={`translate(1600 ${FEET - 172}) scale(${Math.min(1.05, box)})`}>
          <rect x={-55} y={-150} width={110} height={150} rx={6} fill="#0E3B32" {...O} />
          <NeonLine d={rectPath(-55, -150, 110, 150, 6)} color={NEON.green} w={2.6} draw={Math.min(1, box * 1.15)} />
          <Txt x={0} y={-96} t="CRUNCHY" size={20} color={PAL.coral} />
          <Txt x={0} y={-72} t="O's" size={30} color={PAL.coral} />
          {[-30, 0, 26].map((x, i) => (
            <rect key={x} x={x - 16} y={-176 + i * 6} width={32} height={40} fill="#153540" {...O} strokeWidth={1.4} transform={`rotate(${-10 + i * 10} ${x} -160)`} />
          ))}
        </g>
      )}
    </SafeShot>
  );
};

const HeadPanic: React.FC<{ readonly now: number }> = ({ now }) => {
  const fade = smooth(ramp(now, T.burns, T.nobody + 1));
  const flicker = fade < 1 ? (Math.sin(now * 23) > 0.2 ? 1 : 0.4) : 1;
  const yawn = now > T.nobody;
  return (
    <g>
      <HeadRoom down={[1]} red={(1 - fade) * flicker}>
        <PinkBrain x={1700} y={880} scale={1.0} mood={yawn ? "wince" : "panic"} leftArm={yawn ? 160 : 140} rightArm={yawn ? 160 : 150} look={-0.6} />
      </HeadRoom>
      {yawn && (
        <g opacity={smooth(ramp(now, T.nobody, T.nobody + 0.6))}>
          <text x={1640} y={520} fontFamily={HAND_FONT} fontSize={64} fill={PAL.navy} stroke="none">
            z z z
          </text>
        </g>
      )}
      {pop(now, T.burns) > 0.01 && <rect x={664} y={212} width={592} height={256} rx={14} fill="#100B21" stroke="none" opacity={Math.min(1, pop(now, T.burns))} />}
      <Chip x={960} y={300} t="PANIC BURNS OUT" p={pop(now, T.burns)} size={44} color={PAL.paper} fill={PAL.plum} />
      <Chip x={960} y={396} t="nobody stays terrified for days" p={pop(now, T.nobody)} size={26} />
    </g>
  );
};

// ================================================================ D · HQ + the screen dives (Ch 3)
const FILL_HQ = { at: T.soKeep - 0.6, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };
const DESK: readonly [number, number, number] = [1.3, 900, 560];
const WIDE: readonly [number, number, number] = [1.2, 2300, 480];
const HQ5_KEYS: readonly CamKey[] = [
  [REV_HQ.at, DESK[0], DESK[1], DESK[2]],
  [T.noScammer - 0.6, DESK[0], DESK[1], DESK[2]],
  [T.noScammer + 0.8, WIDE[0], WIDE[1], WIDE[2]],
  [PART4_END + 1, WIDE[0], WIDE[1], WIDE[2]],
];
// screen dives (full screen, no Trump) and their pull-outs
const DIVES = [
  { in: T.instead - 0.2, out: T.y2013 - 1.3 },
  { in: T.most - 0.4, out: T.since - 1.0 },
  { in: T.heres - 0.3, out: 1e9 },
] as const;
const DD = 1.1;

const CriminalSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const ended = pop(now, T.giftCards + 0.2);
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0B1422" stroke="none" />
      <g transform="translate(960 520) scale(1.18) translate(-960 -520)">
      <rect x={760} y={120} width={400} height={800} rx={50} fill="#15367E" {...O} strokeWidth={4} />
      <NeonLine d={rectPath(760, 120, 400, 800, 50)} color={NEON.cyan} w={4} />
      <rect x={784} y={170} width={352} height={700} rx={24} fill="#0B1421" stroke="none" />
      <Txt x={960} y={240} t="incoming call…" size={30} color={NEON.text2} />
      {pop(now, T.criminal - 0.4) > 0.01 && (
        <g opacity={pop(now, T.criminal - 0.4)}>
          <rect x={800} y={300} width={320} height={110} rx={20} fill="#0B0E1C" {...O} />
          <Txt x={960} y={344} t="Hello, I'm" size={34} />
          <Txt x={960} y={384} t="a criminal." size={34} />
        </g>
      )}
      {pop(now, T.please) > 0.01 && (
        <g opacity={pop(now, T.please)}>
          <rect x={800} y={440} width={320} height={150} rx={20} fill="#0B0E1C" {...O} />
          <Txt x={960} y={484} t="Please buy me" size={32} />
          <Txt x={960} y={524} t="$3,000 of" size={32} />
          <Txt x={960} y={564} t="gift cards." size={32} />
        </g>
      )}
      </g>
      {ended > 0.01 && (
        <g transform={`translate(960 740) rotate(-6) scale(${2 - Math.min(1, ended)})`} opacity={Math.min(1, ended)}>
          <rect x={-170} y={-50} width={340} height={100} rx={14} fill="#100B21" stroke="none" />
          <NeonLine d={rectPath(-170, -50, 340, 100, 14)} color={NEON.pink} w={6} />
          <Txt x={0} y={20} t="CALL ENDED" size={56} color={PAL.coral} />
        </g>
      )}
      <Chip x={960} y={1000} t="NO SCAMMER OPENS LIKE THIS" p={pop(now, T.noScammer)} size={40} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

const ModicSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const types = smooth(ramp(now, T.asked - 0.3, T.asked));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#120B22" stroke="none" />
      <g opacity={1 - types}>
        <Txt x={960} y={220} t="2013" size={130} color={PAL.coral} />
        <g opacity={pop(now, T.modic)}>
          <Txt x={960} y={360} t="David Modic & Stephen Lea" size={68} />
        </g>
        <g opacity={pop(now, T.exeter)}>
          <Txt x={960} y={450} t="University of Exeter" size={52} color={PAL.navy} />
        </g>
        <g opacity={pop(now, T.complies)}>
          <Txt x={960} y={580} t="“Scam Compliance and the" size={50} />
          <Txt x={960} y={644} t="Psychology of Persuasion”" size={50} />
          <Chip x={960} y={780} t="WHO COMPLIES WITH SCAMS — AND WHY" p={1} size={40} color={PAL.paper} fill={PAL.plum} />
        </g>
      </g>
      {types > 0.01 && (
        <g opacity={types}>
          <Txt x={960} y={150} t="REAL KINDS OF FRAUD" size={70} />
          {Array.from({ length: 14 }, (_, i) => {
            const x = 330 + (i % 7) * 210;
            const y = 380 + Math.floor(i / 7) * 280;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1.05, pop(now, T.fourteen - 0.3 + i * 0.08))})`}>
                <rect x={-85} y={-110} width={170} height={220} rx={16} fill="#0B0E1C" {...O} strokeWidth={3} />
                <NeonLine d={rectPath(-85, -110, 170, 220, 16)} color={NEON.purple} w={2.6} draw={Math.min(1, pop(now, T.fourteen - 0.3 + i * 0.08) * 1.15)} />
                <Txt x={0} y={-56} t={`${i + 1}`} size={56} color={PAL.navy} />
                {[0, 1, 2].map((r) => (
                  <path key={r} d={`M -55 ${10 + r * 30} L ${r === 2 ? 20 : 55} ${10 + r * 30}`} stroke="#171F3D" strokeWidth={6} />
                ))}
              </g>
            );
          })}
          <Chip x={960} y={970} t="14 TYPES IN ONE STUDY · HOW EASILY PERSUADED?" p={pop(now, T.fourteen)} size={40} color={PAL.paper} fill={PAL.navy} />
        </g>
      )}
    </g>
  );
};

const Gauge: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly v: number; readonly label: string; readonly glow?: number }> = ({ x, y, p, v, label, glow = 0 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`}>
      {glow > 0 && <circle cx={0} cy={-40} r={190} fill="#1E143B" opacity={0.5 * glow} stroke="none" />}
      <path d="M -150 0 A 150 150 0 0 1 150 0 Z" fill="#0B0E1C" {...O} strokeWidth={4} />
      <NeonLine d="M -150 0 A 150 150 0 0 1 150 0 Z" color={glow > 0 ? NEON.pink : NEON.cyan} w={3} draw={Math.min(1, p * 1.15)} />
      <path d="M -130 0 A 130 130 0 0 1 -65 -112" fill="none" stroke={PAL.blue} strokeWidth={16} />
      <path d="M -65 -112 A 130 130 0 0 1 65 -112" fill="none" stroke={PAL.mustard} strokeWidth={16} />
      <path d="M 65 -112 A 130 130 0 0 1 130 0" fill="none" stroke={PAL.orange} strokeWidth={16} />
      <path d={`M 0 0 L ${-Math.cos(v * Math.PI) * 110} ${-Math.sin(v * Math.PI) * 110}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <circle cx={0} cy={0} r={12} fill={INK} />
      <Txt x={0} y={64} t={label} size={label.length > 11 ? 38 : 44} color={glow > 0 ? PAL.coral : INK} />
    </g>
  ) : null;

const CrowdGaugesSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const gauges = smooth(ramp(now, T.four - 0.3, T.four));
  const badge = pop(now, T.once + 0.6);
  const ethan = smooth(ramp(now, T.once - 0.3, T.once));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0C1D24" stroke="none" />
      {/* the crowd: most fell for at least one */}
      <g opacity={1 - gauges}>
        {Array.from({ length: 10 }, (_, i) => {
          const x = 220 + i * 165;
          const tick = i !== 3 && i !== 8;
          return (
            <g key={i}>
              <Worker x={x} y={880} scale={0.95} n={i} expression={tick ? "worried" : "neutral"} leftArm={14} rightArm={14} />
              {tick && pop(now, T.most + 0.6 + i * 0.12) > 0.01 && (
                <g transform={`translate(${x} 430) scale(${Math.min(1.05, pop(now, T.most + 0.6 + i * 0.12))})`}>
                  <circle cx={0} cy={0} r={30} fill={PAL.orange} {...O} />
                  <path d="M -14 0 L -3 12 L 15 -12" fill="none" stroke="#0B0E1C" strokeWidth={6} strokeLinecap="round" />
                </g>
              )}
            </g>
          );
        })}
        <Chip x={960} y={160} t="MOST HAD FALLEN FOR AT LEAST ONE" p={pop(now, T.most + 0.3)} size={48} color={PAL.paper} fill={PAL.orange} />
        <Chip x={960} y={260} t="…or found one believable" p={pop(now, T.believable)} size={38} />
      </g>
      {/* four predictors */}
      {gauges > 0.01 && (
        <g opacity={gauges * (1 - ethan)}>
          <Txt x={960} y={150} t="4 THINGS HELPED PREDICT IT" size={64} />
          <Gauge x={330} y={560} p={pop(now, T.respect)} v={0.7} label="AUTHORITY" />
          <Gauge x={760} y={560} p={pop(now, T.going)} v={0.65} label="GOING ALONG" />
          <Gauge x={1190} y={560} p={pop(now, T.low)} v={0.6} label="LOW SELF-CONTROL" />
          <Gauge x={1620} y={560} p={pop(now, T.need)} v={0.92} label="CONSISTENCY" glow={smooth(ramp(now, T.need, T.need + 0.6))} />
          <Chip x={960} y={880} t="(each one: 0 → high, schematic)" p={pop(now, T.respect)} size={28} />
        </g>
      )}
      {/* Ethan and his YES badge */}
      {ethan > 0.01 && (
        <g opacity={ethan}>
          <Ethan x={960} y={980} scale={2.1} expression="happy" leftArm={14} rightArm={20} />
          {badge > 0.01 && (
            <g transform={`translate(${960 + 2.1 * 22} ${980 - 2.1 * 215}) scale(${Math.min(1.08, badge)})`}>
              <circle cx={0} cy={0} r={44} fill={PAL.blue} {...O} strokeWidth={3} />
              <Txt x={0} y={14} t="YES" size={34} color={PAL.paper} />
            </g>
          )}
          <Chip x={960} y={150} t="ONCE WE SAY YES, WE KEEP SAYING YES" p={pop(now, T.kind)} size={46} color={PAL.paper} fill={PAL.navy} />
        </g>
      )}
    </g>
  );
};

const FootSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const swing = smooth(ramp(now, T.foot, T.foot + 1.0));
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#130D26" stroke="none" />
      <Txt x={960} y={170} t="1966 · Freedman & Fraser" size={72} color={PAL.coral} />
      <g opacity={pop(now, T.california)}>
        <Txt x={960} y={250} t="a study in California" size={44} color={PAL.navy} />
      </g>
      <Chip x={560} y={340} t="tiny request → YES" p={pop(now, T.tiny)} size={44} color={PAL.paper} fill={PAL.blue} />
      <Chip x={1330} y={340} t="big request → much more likely YES" p={pop(now, T.big)} size={40} color={PAL.paper} fill={PAL.orange} />
      {/* the door with a foot in it */}
      <g transform="translate(960 640) scale(1.25)">
        <rect x={-200} y={-200} width={400} height={420} fill="#1A1134" {...O} strokeWidth={4} />
        <NeonLine d={rectPath(-200, -200, 400, 420, 0)} color={NEON.purple} w={3.4} />
        <path d={`M -190 -190 L ${-190 + 360 * (1 - 0.6 * swing)} ${-190 + 40 * swing} L ${-190 + 360 * (1 - 0.6 * swing)} ${210 - 40 * swing} L -190 210 Z`} fill="#272E5E" {...O} strokeWidth={3} />
        <circle cx={-190 + 330 * (1 - 0.6 * swing)} cy={20} r={10} fill={PAL.mustard} {...O} />
        <path d="M 120 210 L 120 170 Q 120 150 150 150 L 230 160 Q 270 170 270 200 L 270 210 Z" fill="#212852" {...O} />
      </g>
      <Chip x={960} y={1010} t="THE FOOT IN THE DOOR" p={pop(now, T.foot)} size={56} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

const ScreenCh3: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = (a: number) => smooth(ramp(now, a - 0.35, a));
  return (
    <g>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#0B1422" stroke="none" />
      <g opacity={s(T.noScammer - 0.2)}>
        <CriminalSlide now={now} />
      </g>
      <g opacity={s(T.instead)}>
        <Staircase now={now} />
      </g>
      <g opacity={s(T.y2013 - 0.4)}>
        <ModicSlide now={now} />
      </g>
      <g opacity={s(T.most - 0.4)}>
        <CrowdGaugesSlide now={now} />
      </g>
      <g opacity={s(T.since - 0.6)}>
        <FootSlide now={now} />
      </g>
      <g opacity={s(T.heres - 0.3)}>
        <Staircase now={now} call />
      </g>
    </g>
  );
};

const HQ5View: React.FC<{ readonly now: number }> = ({ now }) => {
  const atDesk = now < T.noScammer;
  return (
    <SafeShot now={now} keys={HQ5_KEYS} worldW={HQ_W}>
      <HQ screen={<ScreenCh3 now={now} />}>
        <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={3} lit={0.5 + 0.5 * Math.sin(now * 5)} />
        <Chip x={BINDER.x} y={300} t="DAYS · WEEKS" p={pop(now, T.weeks) * (1 - smooth(ramp(now, T.quieter, T.quieter + 0.3)))} size={40} />
        <Chip x={BINDER.x} y={300} t="SOMETHING QUIETER" p={pop(now, T.quieter) * (1 - smooth(ramp(now, T.consistent - 0.2, T.consistent)))} size={40} color={PAL.paper} fill={PAL.navy} />
        <Chip x={BINDER.x} y={300} t="CONSISTENCY" p={pop(now, T.consistent) * (1 - smooth(ramp(now, T.noScammer - 0.4, T.noScammer)))} size={54} color={PAL.paper} fill={PAL.coral} />
        <HostLive now={now} x={atDesk ? SPOT.desk : SPOT.screen} y={HQ_FEET} scale={0.7} facing={atDesk ? -1 : 1} mood={now > T.criminal && now < T.giftCards + 1 ? "wink" : "happy"} pose="free" pointer="point" rightArm={105} leftArm={18} />
      </HQ>
    </SafeShot>
  );
};

// ================================================================ shooting stars (v2 round 3 rules)
// HQ screen → the brownstone's neon outline on the street → the flat lamp in the skit → the head-room console → the
// binder → the HQ screen between the dives. None while a slide plays full screen, none on pop-ups.
export const P4A_STARS = sparkPlan([
  [PART3_END, DIVE_ST.at, "hqscreen"],
  [DIVE_ST.at + DIVE_ST.dur, FILL_SK.at, "brownstone"],
]);
export const P4B_STARS = sparkPlan([
  [REV_SK.at + REV_SK.dur, DIVE_HD.at, "lamp"],
  [DIVE_HD.at + DIVE_HD.dur, FILL_HQ.at, "console"],
]);
export const P4C_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, T.noScammer - 0.6, "binder"],
  [T.noScammer + 0.8, DIVES[0].in, "hqscreen"],
  [DIVES[0].out + DD, DIVES[1].in, "hqscreen"],
  [DIVES[1].out + DD, DIVES[2].in, "hqscreen"],
]);

// ================================================================ scenes
const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scr = { x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h };
  const hq = <HQ4View now={now} />;
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P4A_STARS}>
      <Svg>
        {now < DIVE_ST.at + DIVE_ST.dur ? (
          <ScreenThrough now={now} start={DIVE_ST.at} dur={DIVE_ST.dur} rect={rectOnScreen(HQK, DIVE_ST.at, scr, HQ_W)} outer={hq} inner={<StreetView now={now} />} />
        ) : now < FILL_SK.at ? (
          <StreetView now={now} />
        ) : (
          <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={<StreetView now={now} />} />
        )}
        <EraBadge text="THAT EVENING" pop={win(now, T.evening + 0.9, T.walked + 0.5, 0.4, 0.4)} />
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitView now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={960} y={500} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = <HeadDive now={now} start={DIVE_HD.at} dur={DIVE_HD.dur} head={circleOnScreen(SKIT_KEYS, now, ETHAN_SOFA_HEAD, 1920)} outside={skit} inside={<HeadPanic now={now} />} />;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={960} y={500} r0={30} color={PAL.coral} from={<HeadPanic now={now} />} />;
  return (
    <AbsoluteFill style={{ background: "#101A2F" }}>
      <SparkPlan now={now} wins={P4B_STARS}>
      <Svg>
        {body}
        <EraBadge text="SKIT · THE PINEAPPLE CAR" pop={win(now, T.skit - 0.2, T.fruit, 0.4, 0.4)} />
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const scr = { x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h };
  const hq = <HQ5View now={now} />;
  const full = <ScreenCh3 now={now} />;
  let body: React.ReactNode;
  const dive = DIVES.find((d) => now >= d.in && now < d.out + DD);
  if (now < REV_HQ.at + REV_HQ.dur) {
    const b = screenPos(HQ5_KEYS, now, BINDER.x, BINDER.y - 70, HQ_W);
    body = <MatchFill now={now} start={REV_HQ.at} dur={REV_HQ.dur} x={b.x} y={b.y} r0={30} color={PAL.coral} mode="reveal" to={hq} />;
  } else if (dive) {
    body =
      now < dive.out ? (
        <ScreenThrough now={now} start={dive.in} dur={DD} rect={rectOnScreen(HQ5_KEYS, dive.in, scr, HQ_W)} outer={hq} inner={full} />
      ) : (
        <ScreenThrough now={now} start={dive.out} dur={DD} rect={rectOnScreen(HQ5_KEYS, dive.out + DD, scr, HQ_W)} outer={hq} inner={full} reverse />
      );
  } else {
    body = hq;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P4C_STARS}>
      <Svg>
        {body}
        <EraBadge text="PAGE THREE · ONE SMALL YES" pop={win(now, T.agreed + 0.2, T.criminal + 1.5, 0.4, 0.4)} />
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH3_SCENES: SceneDef[] = [
  { from: PART3_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_HQ.at, C: SceneB },
  { from: REV_HQ.at, to: PART4_END, C: SceneC },
];

export const CH3_SFX: SfxCue[] = [
  { at: T.charlotte - 0.4, name: "swipe" },
  { at: T.take + 0.3, name: "pop" },
  { at: T.shoe, name: "pop-small" },
  { at: T.safe, name: "pop-small" },
  { at: DIVE_ST.at, name: "whoosh" },
  { at: T.car, name: "whoosh-soft" },
  { at: T.slid, name: "swipe" },
  { at: T.seat + 0.3, name: "whoosh-soft" },
  { at: T.wrote, name: "pop" },
  { at: T.reported, name: "pop" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.pineapples - 0.6, name: "pop" },
  { at: T.ohNo, name: "pop-small" },
  { at: T.hangUp, name: "pop-small" },
  { at: T.switched + 0.2, name: "click" },
  { at: T.switched + 0.5, name: "ding" },
  { at: T.cereal, name: "pop" },
  { at: DIVE_HD.at, name: "whoosh" },
  { at: T.burns, name: "pop-small" },
  { at: T.nobody, name: "pop-small" },
  { at: FILL_HQ.at, name: "swipe" },
  { at: T.weeks, name: "pop-small" },
  { at: T.quieter, name: "pop-small" },
  { at: T.consistent, name: "ding" },
  { at: T.criminal - 0.4, name: "pop" },
  { at: T.please, name: "pop" },
  { at: T.giftCards + 0.2, name: "click" },
  { at: DIVES[0].in, name: "whoosh" },
  { at: T.firstFew, name: "pop-small" },
  { at: DIVES[0].out, name: "whoosh-soft" },
  { at: T.modic, name: "pop-small" },
  { at: T.asked, name: "swipe" },
  { at: T.fourteen, name: "pop" },
  { at: DIVES[1].in, name: "whoosh" },
  { at: T.most + 0.6, name: "pop-small" },
  { at: T.four, name: "swipe" },
  { at: T.respect, name: "pop" },
  { at: T.going, name: "pop" },
  { at: T.low, name: "pop" },
  { at: T.need, name: "ding" },
  { at: T.once + 0.6, name: "pop" },
  { at: DIVES[1].out, name: "whoosh-soft" },
  { at: T.tiny, name: "pop-small" },
  { at: T.big, name: "pop-small" },
  { at: T.foot, name: "swipe" },
  { at: DIVES[2].in, name: "whoosh" },
  { at: T.step1, name: "click" },
  { at: T.miami, name: "pop" },
  { at: T.no + 0.3, name: "pop-small" },
  { at: T.firstYes, name: "ding" },
  { at: T.team, name: "pop" },
  { at: T.step2, name: "click" },
  { at: T.code, name: "pop-small" },
  { at: T.realBank, name: "swipe" },
  { at: T.logIn + 1.0, name: "pop" },
];
