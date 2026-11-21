// Story 11 · Part 3: CHAPTER 2 "Hit the alarm", from "Picture it." (PART2_END) to "…where careful thinking should be."
// (PART3_END, in the pause before "For Charlotte, the way out…"). Script: script-beats.md (CHAPTER 2, first part).
//  A  KITCHEN (Part 2's last shot): the phone on the table rings — YOUR BANK · Fraud Dept → the caller's CALLER ID box
//     being typed → he answers: "Hello?" + silence → the auto-dialer (a grid of phones, one lights, a cable to a headset)
//     → "someone is moving money out of your account" + RIGHT NOW → heart / stomach → HeadDive into his head
//  B  HEAD ROOM: the FEAR lever slams, red light; the screen shows Loewenstein 1996 → hunger · pain · fear · cravings →
//     the spotlight narrows on FEAR → next week's calendar flies away, a stopwatch grows → SCARED + HURRIED · NOT STUPID
//  C  coral wipe → THE CALL CHAIN (Cowles, 31 Oct 2023): her apartment → "AMAZON SUPPORT" ($8,000 MacBooks + iPads) →
//     "FEDERAL TRADE COMMISSION" (badge no., address, SSN ••••, 22 accounts · 9 cars · 4 properties · $3M abroad) → "CIA"
//     (warrants MD + TX, the car near the Mexican border) → back home: her son, DON'T TELL ANYONE, EVERYONE IS A SUSPECT,
//     the clock spins ≈ 5 hours → HeadDive into her head: red (scare) → an EXIT sign (the way out)
//  D  coral wipe → HQ screen with Trump: Dolinski & Nawrat 1998 (5 experiments) FEAR-THEN-RELIEF → the street test
//     (a whistle, relief, then "yes" to a clipboard) → a thought cloud with a hole in it.
// Facts: review.md (Loewenstein 1996 OBHDP 65:272; Cowles via Deseret News / ABC7 relaying The Cut; Dolinski & Nawrat
// 1998 JESP 34:27, five experiments). Callers' organisations are shown in quotes: they were what the scammers CLAIMED.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { FEET } from "../hook";
import { Chip, Speech, Svg, ThoughtCloud } from "../lib/bits";
import { Caller, Cowles, Ethan, Friend, Headset, INK, NameTag, Neighbour, PAL, Toon } from "../lib/cast";
import { CHAIN_FEET, CHAIN_W, CLOCK, Cable, CallChain, SON_PHOTO, ZONE } from "../lib/callchain";
import { HostLive } from "../lib/host";
import { HQ, HQ_FEET, HQ_W, SPOT } from "../lib/hq";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { Flat, HeadRoom } from "../lib/sets";
import { HeadDive, MatchFill } from "../lib/transitions";
import { EraBadge, SvgImg, Txt } from "../lib/ui";
import { CamKey, SafeShot, circleOnScreen, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";
import { pop } from "../part1/ch1";
import { KitchenView, PART2_END } from "../part2/ch1b";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) => smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));
const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

const A0 = PART2_END;
const T = {
  picture: at("Picture it", A0),
  rings: at("Your phone rings", A0),
  bankName: at("your bank's name", A0),
  callerId: at("Caller ID is easy", A0),
  internet: at("Internet phone systems", A0),
  anyNumber: at("almost any number", A0),
  answer: at("You answer", A0),
  silence: at("there's silence", A0),
  many: at("Many scam calls", A0),
  dialers: at("Automated dialers", A0),
  hello: at("say hello", A0),
  calm: at("Then a calm voice", A0),
  move: at("move money out", A0),
  rightNow: at("Right now", A0),
  heart: at("Your heart speeds up", A0),
  stomach: at("Your stomach drops", A0),
  changes: at("something changes", A0),
  think: endOf("how you think", A0),
  y1996: at("In 1996", A0),
  loew: at("George Loewenstein", A0),
  carnegie: at("Carnegie Mellon", A0),
  visceral: at("visceral factors", A0),
  hunger: at("Hunger", A0),
  pain: at("Pain", A0),
  fear: at("Fear", A0),
  cravings: at("Strong cravings", A0),
  grabs: at("grabs your attention", A0),
  shrinks: at("shrinks your sense of time", A0),
  nextWeek: at("Next week stops", A0),
  minutes: at("next few minutes", A0),
  state: at("That's the state", A0),
  notStupid: at("Not stupid", A0),
  scared: at("Just scared", A0),
  hurry: endOf("in a hurry", A0),
  watch: at("Now watch how", A0),
  cowles: at("Charlotte Cowles", A0),
  october: at("last day of", A0),
  amazon: at("from Amazon", A0),
  eight: at("eight thousand dollars", A0),
  hadnt: at("She hadn't bought", A0),
  passed: at("passed her on", A0),
  ftc: at("Federal Trade Commission", A0),
  badge: at("badge number", A0),
  address: at("home address", A0),
  ssn: at("Social Security number", A0),
  twentyTwo: at("twenty-two bank accounts", A0),
  nineCars: at("nine cars", A0),
  four: at("four properties", A0),
  three: at("three million dollars", A0),
  again: at("passed on again", A0),
  cia: at("the CIA", A0),
  warrants: at("There were warrants", A0),
  maryland: at("Maryland", A0),
  texas: at("Texas", A0),
  car: at("A car rented", A0),
  border: at("Mexican border", A0),
  trunk: at("in the trunk", A0),
  son: at("knew about her son", A0),
  tell: at("not to tell anyone", A0),
  suspect: at("was a suspect", A0),
  unfolded: at("It unfolded slowly", A0),
  hours: at("five hours", A0),
  phoneEnd: endOf("on the phone", A0),
  trick: at("here's the trick", A0),
  scare: at("First they scare you", A0),
  then: at("Then they offer", A0),
  wayOut: at("offer you a way out", A0),
  y1998: at("In 1998", A0),
  dolinski: at("Dariusz Dolinski", A0),
  nawrat: at("Richard Nawrat", A0),
  ftr: at("fear-then-relief", A0),
  experiments: at("In their experiments", A0),
  aScare: at("had a scare", A0),
  nothing: at("it was nothing", A0),
  yes: at("say yes", A0),
  request: at("next request", A0),
  relief: at("The relief seems", A0),
  gap: at("leave a gap", A0),
  thinkEnd: endOf("careful thinking should be", A0),
};
export const PART3_END = (T.thinkEnd + at("For Charlotte, the way out", A0)) / 2;

// ================================================================ A · the kitchen: the call
const KITCHEN_KEYS: readonly CamKey[] = [[0, 1.35, 1200, 520]]; // same as Part 2's last shot
const ETHAN_HEAD = { x: 1180, y: 552, r: 64 };
const DIVE = { at: T.changes + 0.1, dur: 1.3 };

const CardFrame: React.FC<{ readonly p: number; readonly x?: number; readonly y?: number; readonly w?: number; readonly h?: number; readonly children: React.ReactNode }> = ({ p, x = 1600, y = 360, w = 460, h = 280, children }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={22} fill="#0B0E1C" {...O} strokeWidth={3} />
      {children}
      <NeonLine d={rectPath(-w / 2, -h / 2, w, h, 22)} color={NEON.cyan} w={3.2} draw={Math.min(1, p * 1.15)} />
    </g>
  ) : null;

const Kitchen3: React.FC<{ readonly now: number }> = ({ now }) => {
  const answered = now >= T.answer;
  const ringing = now >= T.rings - 0.2 && now < T.answer;
  const shake = ringing ? Math.sin(now * 55) * 3 : 0;
  const incoming = pop(now, T.rings) * (1 - smooth(ramp(now, T.callerId - 0.2, T.callerId + 0.1)));
  const spoof = pop(now, T.callerId) * (1 - smooth(ramp(now, T.answer - 0.2, T.answer + 0.1)));
  const typed = "YOUR BANK";
  const nTyped = Math.round(clamp01((now - T.internet) / 1.6) * typed.length);
  const hello = pop(now, T.answer + 0.2) * (1 - smooth(ramp(now, T.many - 0.2, T.many + 0.1)));
  const dialer = pop(now, T.many) * (1 - smooth(ramp(now, T.calm - 0.2, T.calm + 0.1)));
  const lit = now >= T.hello;
  const voice = pop(now, T.calm) * (1 - smooth(ramp(now, T.changes, T.changes + 0.3)));
  const heartP = pop(now, T.heart) * (1 - smooth(ramp(now, T.changes, T.changes + 0.3)));
  const beat = 1 + 0.12 * Math.max(0, Math.sin(now * 14));
  const drop = pop(now, T.stomach) * (1 - smooth(ramp(now, T.changes, T.changes + 0.3)));
  const scared = now >= T.move;
  return (
    <SafeShot now={now} keys={KITCHEN_KEYS} worldW={1920}>
      <Flat>
        <Ethan
          x={1180}
          y={FEET}
          scale={1.25}
          sitting
          expression={scared ? "worried" : answered ? "neutral" : "neutral"}
          sweat={now >= T.heart ? 2 : 0}
          leftArm={answered ? undefined : 8}
          rightArm={answered ? undefined : 68}
          hold={answered ? <Phone x={0} y={0} s={1.3} glow /> : undefined}
        />
        <HostLive now={now} x={830} y={FEET} scale={0.66} facing={1} mood={scared ? "surprised" : "happy"} pose="free" pointer="point" rightArm={100} leftArm={18} />
      </Flat>
      {/* the phone on the table, ringing */}
      {!answered && (
        <g transform={`translate(${1335 + shake} 680) rotate(-80)`}>
          <Phone x={0} y={0} s={1.2} glow={ringing} />
          {ringing && <path d="M -40 -30 q -12 30 0 60 M 40 -30 q 12 30 0 60" fill="none" stroke={PAL.coral} strokeWidth={4} transform="rotate(80)" />}
        </g>
      )}
      <CardFrame p={incoming}>
        <rect x={-210} y={-120} width={420} height={240} rx={18} fill="#15367E" stroke="none" />
        <SvgImg src="scam/flow/s03-ringing-phone.jpg" x={-210} y={-120} w={420} h={240} fit="slice" />
        <rect x={-210} y={-120} width={420} height={240} fill="#15367E" opacity={0.55} stroke="none" />
        <Txt x={196} y={112} t="Illustration · AI image" size={14} color={NEON.text2} anchor="end" />
        <Txt x={0} y={-62} t="INCOMING CALL" size={26} color={NEON.text2} />
        <Txt x={0} y={-4} t="YOUR BANK" size={52} color={NEON.white} />
        <Txt x={0} y={42} t="Fraud Dept" size={32} color={NEON.text2} />
        <circle cx={-80} cy={92} r={20} fill="#FF3B3B" stroke="none" />
        <circle cx={80} cy={92} r={20} fill="#00E5FF" stroke="none" />
      </CardFrame>
      <CardFrame p={spoof}>
        <Txt x={0} y={-82} t="internet phone settings" size={26} color={NEON.text2} />
        <Txt x={-180} y={-12} t="CALLER ID:" size={32} anchor="start" />
        <rect x={-180} y={14} width={360} height={58} rx={8} fill="#0C1823" {...O} />
        <Txt x={-166} y={56} t={typed.slice(0, nTyped) + (Math.floor(now * 3) % 2 ? "▌" : "")} size={36} color={PAL.navy} anchor="start" />
        <Chip x={0} y={118} t="EASY TO FAKE" p={pop(now, T.anyNumber)} size={30} color={PAL.paper} fill={PAL.coral} />
      </CardFrame>
      {hello > 0.01 && (
        <g opacity={Math.min(1, hello)}>
          <path d="M 940 330 Q 940 290 990 290 L 1090 290 Q 1140 290 1140 330 Q 1140 370 1090 370 L 1080 370 L 1120 420 L 1050 370 L 990 370 Q 940 370 940 330 Z" fill="#0B0E1C" {...O} />
          <NeonLine d="M 940 330 Q 940 290 990 290 L 1090 290 Q 1140 290 1140 330 Q 1140 370 1090 370 L 1080 370 L 1120 420 L 1050 370 L 990 370 Q 940 370 940 330 Z" color={NEON.cyan} w={2.6} draw={Math.min(1, hello * 1.15)} />
          <Txt x={1040} y={342} t="Hello?" size={34} />
          <path d="M 1300 420 L 1360 420 L 1380 420 L 1440 420" stroke="#7784A8" strokeWidth={5} strokeDasharray="6 10" opacity={pop(now, T.silence)} />
          <g opacity={pop(now, T.silence)}>
            <Txt x={1370} y={470} t="silence…" size={26} color={NEON.text2} />
          </g>
        </g>
      )}
      <CardFrame p={dialer} h={300}>
        <Txt x={0} y={-112} t="AUTO-DIALER" size={30} color={PAL.navy} />
        {Array.from({ length: 9 }, (_, i) => {
          const on = lit && i === 4;
          return (
            <g key={i} transform={`translate(${-150 + (i % 3) * 60} ${-60 + Math.floor(i / 3) * 70})`}>
              <rect x={-18} y={-26} width={36} height={52} rx={6} fill={on ? PAL.mustard : "#15367E"} {...O} strokeWidth={1.6} />
              {!on && Math.floor(now * 6 + i) % 3 === 0 && <circle cx={0} cy={-34} r={5} fill={PAL.coral} stroke="none" />}
            </g>
          );
        })}
        {lit && <path d="M -90 10 Q 0 10 60 -20 L 120 -20" fill="none" stroke={PAL.orange} strokeWidth={6} />}
        <g transform="translate(150 -20)" opacity={lit ? 1 : 0.35}>
          <circle cx={0} cy={0} r={34} fill="#fadcc4" {...O} />
          <path d="M -36 0 Q -36 -44 0 -44 Q 36 -44 36 0" fill="none" stroke="#2A3357" strokeWidth={6} />
          <rect x={-44} y={-10} width={14} height={24} rx={5} fill="#2A3357" />
          <rect x={30} y={-10} width={14} height={24} rx={5} fill="#2A3357" />
        </g>
        <Txt x={150} y={60} t="live caller" size={22} color={NEON.text2} />
        <Txt x={0} y={124} t="you said hello → you're passed on" size={22} color={PAL.navy} />
      </CardFrame>
      {voice > 0.01 && (
        <g opacity={Math.min(1, voice)}>
          <path d="M 1380 250 Q 1380 200 1440 200 L 1780 200 Q 1840 200 1840 250 L 1840 360 Q 1840 410 1780 410 L 1400 410 L 1290 470 L 1380 400 Q 1380 380 1380 360 Z" fill="#0B0E1C" {...O} strokeWidth={3} />
          <NeonLine d="M 1380 250 Q 1380 200 1440 200 L 1780 200 Q 1840 200 1840 250 L 1840 360 Q 1840 410 1780 410 L 1400 410 L 1290 470 L 1380 400 Q 1380 380 1380 360 Z" color={NEON.red} w={3} draw={Math.min(1, voice * 1.15)} />
          <Txt x={1610} y={268} t="Someone is moving" size={34} />
          <Txt x={1610} y={312} t="money out of" size={34} />
          <Txt x={1610} y={356} t="your account!" size={34} />
          <Chip x={1610} y={500} t="RIGHT NOW" p={pop(now, T.rightNow)} size={44} color={PAL.paper} fill={PAL.coral} />
        </g>
      )}
      {heartP > 0.01 && (
        <g transform={`translate(930 300) scale(${Math.min(1.05, heartP) * beat})`}>
          <path d="M 0 30 C -70 -20 -40 -70 0 -36 C 40 -70 70 -20 0 30 Z" fill="#FF3B3B" {...O} />
        </g>
      )}
      {drop > 0.01 && (
        <g transform={`translate(930 ${420 + 30 * smooth(clamp01((now - T.stomach) / 0.6))}) scale(${Math.min(1.05, drop)})`}>
          <path d="M -16 -40 L 16 -40 L 16 0 L 36 0 L 0 40 L -36 0 L -16 0 Z" fill={PAL.orange} {...O} />
        </g>
      )}
    </SafeShot>
  );
};

// ================================================================ B · head room: fear + Loewenstein
const HEAD_KEYS: readonly CamKey[] = [
  [DIVE.at + DIVE.dur, 1, 960, 540],
  [T.y1996 - 0.6, 1, 960, 540],
  [T.y1996 + 0.4, 1.3, 1090, 490],
  [T.hurry + 1, 1.3, 1090, 490],
];
const SCR = { x: 664, y: 212, w: 592, h: 256 } as const;

const Icon4: React.FC<{ readonly i: number }> = ({ i }) => {
  if (i === 0)
    return (
      <g>
        <ellipse cx={0} cy={10} rx={40} ry={14} fill="#0B0E1C" {...O} />
        <path d="M -52 -30 L -52 20 M -60 -30 L -60 -10 M -44 -30 L -44 -10" stroke={INK} strokeWidth={4} />
        <path d="M 52 -30 Q 66 -10 52 20" fill="none" stroke={INK} strokeWidth={4} />
      </g>
    );
  if (i === 1)
    return (
      <g transform="rotate(-30)">
        <rect x={-46} y={-16} width={92} height={32} rx={14} fill="#f4c99a" {...O} />
        <rect x={-14} y={-16} width={28} height={32} fill="#f9dfbf" {...O} />
      </g>
    );
  if (i === 2)
    return (
      <g>
        <path d="M -30 20 Q -30 -34 0 -36 Q 30 -34 30 20 L 38 30 L -38 30 Z" fill="#FF3B3B" {...O} />
        <circle cx={0} cy={36} r={8} fill="#7480A6" {...O} />
      </g>
    );
  return (
    <g>
      <path d="M -30 0 L 30 0 L 22 34 L -22 34 Z" fill={PAL.orange} {...O} />
      <path d="M -34 0 Q -34 -34 0 -34 Q 34 -34 34 0 Z" fill="#1A1133" {...O} />
      <circle cx={0} cy={-40} r={8} fill="#FF3B3B" {...O} />
    </g>
  );
};
const NAMES4 = ["HUNGER", "PAIN", "FEAR", "CRAVINGS"] as const;

const HeadScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = smooth(ramp(now, T.y1996 - 0.3, T.y1996)) * (1 - smooth(ramp(now, T.hunger - 0.4, T.hunger - 0.1)));
  const icons = smooth(ramp(now, T.hunger - 0.3, T.hunger)) * (1 - smooth(ramp(now, T.shrinks - 0.3, T.shrinks)));
  const spot = smooth(ramp(now, T.grabs, T.grabs + 0.8));
  const time = smooth(ramp(now, T.shrinks - 0.3, T.shrinks)) * (1 - smooth(ramp(now, T.state - 0.2, T.state + 0.1)));
  const fly = smooth(ramp(now, T.nextWeek, T.nextWeek + 1.2));
  const grow = smooth(ramp(now, T.minutes, T.minutes + 1.0));
  const ts = [T.hunger, T.pain, T.fear, T.cravings];
  return (
    <g>
      {(card > 0 || icons > 0 || time > 0 || now > T.state) && <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} rx={14} fill="#100B21" stroke="none" />}
      {card > 0.01 && (
        <g opacity={card}>
          <Txt x={SCR.x + 24} y={SCR.y + 56} t="1996" size={46} color={PAL.coral} anchor="start" />
          <g opacity={pop(now, T.loew)}>
            <Txt x={SCR.x + 150} y={SCR.y + 54} t="George Loewenstein" size={34} anchor="start" />
          </g>
          <g opacity={pop(now, T.carnegie)}>
            <Txt x={SCR.x + 24} y={SCR.y + 104} t="Carnegie Mellon University" size={30} color={PAL.navy} anchor="start" />
          </g>
          <g opacity={pop(now, T.visceral - 1.5)}>
            <Txt x={SCR.x + 24} y={SCR.y + 160} t="“Out of Control: Visceral" size={28} anchor="start" />
            <Txt x={SCR.x + 24} y={SCR.y + 196} t="Influences on Behavior”" size={28} anchor="start" />
          </g>
          <Chip x={SCR.x + SCR.w - 150} y={SCR.y + 220} t="VISCERAL FACTORS" p={pop(now, T.visceral)} size={24} color={PAL.paper} fill={PAL.plum} />
        </g>
      )}
      {icons > 0.01 && (
        <g opacity={icons}>
          {[0, 1, 2, 3].map((i) => {
            const x = SCR.x + 80 + i * 145;
            const isFear = i === 2;
            const p = pop(now, ts[i]);
            const dim = isFear ? 1 : 1 - 0.75 * spot;
            const s = (isFear ? 1 + 0.35 * spot : 1) * Math.min(1.05, p);
            return (
              <g key={i} opacity={dim * Math.min(1, p * 1.4)}>
                {isFear && spot > 0.01 && <circle cx={x} cy={SCR.y + 110} r={70 * spot} fill="#1E143B" opacity={0.6} stroke="none" />}
                <g transform={`translate(${x} ${SCR.y + 110}) scale(${s})`}>
                  <Icon4 i={i} />
                </g>
                <Txt x={x} y={SCR.y + 214} t={NAMES4[i]} size={26} />
              </g>
            );
          })}
        </g>
      )}
      {time > 0.01 && (
        <g opacity={time}>
          {/* next week's calendar: pages fly away */}
          <g transform={`translate(${SCR.x + 150} ${SCR.y + 128})`}>
            <rect x={-80} y={-80} width={160} height={150} rx={10} fill="#0B0E1C" {...O} />
            <rect x={-80} y={-80} width={160} height={36} rx={10} fill={PAL.coral} stroke="none" />
            <Txt x={0} y={-52} t="NEXT WEEK" size={20} color={PAL.paper} />
            {[0, 1, 2].map((i) => {
              const f = clamp01(fly * 3 - i);
              return <rect key={i} x={-64 + f * (140 + i * 40)} y={-30 - f * (160 + i * 30)} width={128} height={86} rx={6} fill="#120C25" {...O} transform={`rotate(${f * (30 + i * 20)})`} opacity={1 - f} />;
            })}
          </g>
          {/* the stopwatch grows */}
          <g transform={`translate(${SCR.x + 430} ${SCR.y + 130}) scale(${0.55 + 0.6 * grow})`}>
            <rect x={-14} y={-108} width={28} height={22} rx={5} fill={PAL.navy} {...O} />
            <circle cx={0} cy={0} r={86} fill="#0B0E1C" {...O} strokeWidth={5} />
            <path d={`M 0 0 L ${Math.sin(now * 3) * 62} ${-Math.cos(now * 3) * 62}`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" />
            <circle cx={0} cy={0} r={8} fill={INK} />
          </g>
          <g opacity={pop(now, T.minutes)}>
            <Txt x={SCR.x + 430} y={SCR.y + 244} t="the next few minutes" size={22} color={PAL.navy} />
          </g>
        </g>
      )}
    </g>
  );
};

const HeadA: React.FC<{ readonly now: number }> = ({ now }) => {
  const slam = now >= T.changes + 0.6;
  const red = slam ? 1 - 0.4 * smooth(ramp(now, T.y1996, T.y1996 + 2)) : 0;
  const stamp = pop(now, T.state);
  return (
    <SafeShot now={now} keys={HEAD_KEYS} worldW={1920}>
      <HeadRoom down={slam ? [1] : []} red={red}>
        <HeadScreen now={now} />
        <PinkBrain x={1640} y={880} scale={0.8} mood={now > T.y1996 ? "scared" : slam ? "panic" : "worried"} sweat={slam} leftArm={slam ? 140 : 30} rightArm={slam ? 150 : 25} look={-0.7} />
      </HeadRoom>
      {stamp > 0.01 && (
        <g transform={`translate(960 318) rotate(-4) scale(${(2 - Math.min(1, stamp)) * 0.8})`} opacity={Math.min(1, stamp)}>
          <rect x={-300} y={-60} width={600} height={120} rx={16} fill="#100B21" stroke="none" />
          <NeonLine d={rectPath(-300, -60, 600, 120, 16)} color={NEON.pink} w={6} />
          <Txt x={0} y={24} t="SCARED + HURRIED" size={66} color={PAL.coral} />
        </g>
      )}
      <Chip x={960} y={428} t="NOT STUPID ✓" p={pop(now, T.notStupid)} size={36} color={PAL.paper} fill={PAL.blue} />
    </SafeShot>
  );
};

// ================================================================ C · the call chain
const FILL1 = { at: T.hurry + 0.15, dur: 0.55 };
const REVEAL1 = { at: FILL1.at + FILL1.dur, dur: 0.7 };
type V = readonly [number, number, number];
const APT_V: V = [1.15, 900, 540];
const AMZ_V: V = [1.0, 1250, 540];
const FTC_V: V = [1.15, 2700, 540];
const CIA_V: V = [1.15, 3245, 540];
const kk = (t: number, v: V): CamKey => [t, v[0], v[1], v[2]];
const LEG = {
  amz: { a: T.october + 0.2, b: T.amazon + 0.2 },
  ftc: { a: T.passed - 0.2, b: T.ftc + 0.2 },
  cia: { a: T.again, b: T.cia - 0.1 },
  home: { a: T.trunk + 0.5, b: T.son },
};
const CHAIN_KEYS: readonly CamKey[] = [
  kk(REVEAL1.at, APT_V),
  kk(LEG.amz.a, APT_V),
  kk(LEG.amz.b, AMZ_V),
  kk(LEG.ftc.a, AMZ_V),
  kk(LEG.ftc.b, FTC_V),
  kk(LEG.cia.a, FTC_V),
  kk(LEG.cia.b, CIA_V),
  kk(LEG.home.a, CIA_V),
  kk(LEG.home.b, APT_V),
  kk(PART3_END + 1, APT_V),
];
const COWLES = { x: 820, s: 1.4 } as const;
const COWLES_HEAD = { x: COWLES.x, y: CHAIN_FEET + COWLES.s * -318, r: 70 };
const DIVE2 = { at: T.trick - 0.2, dur: 1.3 };

const Tile: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly big: string; readonly small: string; readonly color?: string; readonly children?: React.ReactNode }> = ({ x, y, p, big, small, color = INK, children }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${0.88 * Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-78} y={-86} width={156} height={172} rx={16} fill="#0B0E1C" {...O} />
      <NeonLine d={rectPath(-78, -86, 156, 172, 16)} color={color === PAL.coral ? NEON.pink : NEON.purple} w={2.6} draw={Math.min(1, p * 1.15)} />
      {children}
      <Txt x={0} y={36} t={big} size={44} color={color} />
      <Txt x={0} y={70} t={small} size={20} color={NEON.text2} />
    </g>
  ) : null;

/** A real photo in a white frame with a name plate + credit (world coords, centre x/y). */
const ArchiveFrame: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly src: string; readonly name: string; readonly credit: string }> = ({ x, y, w, h, p, src, name, credit }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 84} rx={10} fill="#0B0E1C" {...O} strokeWidth={3} />
      <SvgImg src={src} x={-w / 2} y={-h / 2} w={w} h={h} fit="slice" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} />
      <NeonLine d={rectPath(-w / 2 - 14, -h / 2 - 14, w + 28, h + 84, 10)} color={NEON.green} w={3} draw={Math.min(1, p * 1.15)} />
      <Txt x={0} y={h / 2 + 34} t={name} size={22} />
      <Txt x={0} y={h / 2 + 58} t={credit} size={15} color={NEON.text2} />
    </g>
  ) : null;

const CIAMan: React.FC<{ readonly x: number }> = ({ x }) => (
  <g>
    <Toon x={x} y={CHAIN_FEET} scale={1.25} body="shirt" color="#242B4A" trousers="#242B4A" hair="short" hairColor="#191E3E" headShape="square" glasses facing={-1} expression="neutral" leftArm={14} rightArm={60} />
    <g transform={`translate(${x} ${CHAIN_FEET}) scale(1.25)`}>
      <Headset s={1.25} f={-1} />
    </g>
  </g>
);

const ChainView: React.FC<{ readonly now: number }> = ({ now }) => {
  const trumpIn = win(now, LEG.ftc.b - 0.4, LEG.home.a, 0.4, 0.4);
  const trumpX = lerp(2420, 3180, smooth(ramp(now, LEG.cia.a, LEG.cia.b)));
  const cableLit = now < T.amazon - 0.4 ? 0 : now < T.passed ? 1 : now < T.again ? 2 : 3;
  const cableK = cableLit === 1 ? smooth(ramp(now, T.amazon - 0.4, T.amazon + 0.4)) : cableLit === 2 ? smooth(ramp(now, T.passed, T.passed + 0.9)) : cableLit === 3 ? smooth(ramp(now, T.again, T.again + 0.9)) : 0;
  const clockH = (5 / 12) * smooth(ramp(now, T.unfolded, T.phoneEnd));
  const gone = smooth(ramp(now, T.son - 0.6, T.son));
  const ftcCards = (t: number) => pop(now, t) * (1 - smooth(ramp(now, T.twentyTwo - 0.3, T.twentyTwo)));
  const pile = (t: number) => pop(now, t) * (1 - smooth(ramp(now, LEG.cia.a + 0.6, LEG.cia.a + 1.0)));
  const ciaCard = (t: number) => pop(now, t) * (1 - smooth(ramp(now, LEG.home.a + 0.5, LEG.home.a + 0.9)));
  return (
    <SafeShot now={now} keys={CHAIN_KEYS} worldW={CHAIN_W}>
      <CallChain clockH={clockH} cable={<Cable x0={COWLES.x + 70} y0={CHAIN_FEET - COWLES.s * 230} lit={cableLit} k={cableK} />}>
        {/* the son's photo glows when they mention him */}
        {pop(now, T.son) > 0.01 && <circle cx={SON_PHOTO.x} cy={SON_PHOTO.y} r={90} fill={NEON.green} opacity={0.22 * win(now, T.son, T.unfolded, 0.3, 0.6)} stroke="none" />}
        <Cowles
          x={COWLES.x}
          y={CHAIN_FEET}
          scale={COWLES.s}
          expression={now > T.hadnt ? "worried" : "neutral"}
          sweat={now > T.warrants ? 2 : 0}
          hold={<Phone x={0} y={0} s={1.3} glow />}
        />
        <NameTagPop now={now} at={T.cowles} until={T.amazon} x={COWLES.x} y={CHAIN_FEET + 70} name="CHARLOTTE COWLES" sub="money columnist" />
        {/* "Amazon" */}
        <Caller x={ZONE.amazon.desk + 230} y={CHAIN_FEET} scale={1.25} n={0} facing={-1} expression="happy" leftArm={14} rightArm={30} opacity={1 - gone} />
        <Chip x={ZONE.amazon.desk} y={330} t="$8,000 · MacBooks + iPads" p={pop(now, T.eight) * (1 - smooth(ramp(now, LEG.ftc.a, LEG.ftc.a + 0.4)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <Chip x={ZONE.amazon.desk} y={420} t="“using your name”" p={pop(now, T.eight + 1.4) * (1 - smooth(ramp(now, LEG.ftc.a, LEG.ftc.a + 0.4)))} size={28} />
        {/* "FTC" */}
        <Caller x={ZONE.ftc.desk + 250} y={CHAIN_FEET} scale={1.25} n={2} facing={-1} expression="neutral" leftArm={14} rightArm={now > T.badge ? 70 : 20} opacity={1 - gone} />
        <Tile x={ZONE.ftc.desk - 200} y={302} p={ftcCards(T.badge)} big="#•••" small="badge number">
          <path d="M 0 -70 l 18 14 l 22 -2 l -6 22 l 12 18 l -22 6 l -8 20 l -16 -16 l -16 16 l -8 -20 l -22 -6 l 12 -18 l -6 -22 l 22 2 Z" fill={PAL.mustard} {...O} transform="scale(0.8) translate(0 10)" />
        </Tile>
        <Tile x={ZONE.ftc.desk} y={302} p={ftcCards(T.address)} big="⌂" small="her home address" />
        <Tile x={ZONE.ftc.desk + 200} y={302} p={ftcCards(T.ssn)} big="••••" small="last 4 of her SSN">
          <SvgImg src="scam/archival/ssn-card-modern.jpg" x={-66} y={-76} w={132} h={76} fit="slice" />
          <Txt x={0} y={-80} t="photo: N Giovannucci, CC BY-SA 4.0" size={9} color={NEON.text2} />
        </Tile>
        <Tile x={ZONE.ftc.desk - 270} y={302} p={pile(T.twentyTwo)} big="22" small="bank accounts" color={PAL.navy} />
        <Tile x={ZONE.ftc.desk - 90} y={302} p={pile(T.nineCars)} big="9" small="cars" color={PAL.navy} />
        <Tile x={ZONE.ftc.desk + 90} y={302} p={pile(T.four)} big="4" small="properties" color={PAL.navy} />
        <Tile x={ZONE.ftc.desk + 270} y={302} p={pile(T.three)} big="$3M+" small="“wired abroad”" color={PAL.coral} />
        {/* "CIA" */}
        <CIAMan x={ZONE.cia.desk + 250} />
        {ciaCard(T.warrants) > 0.01 && (
          <g transform={`translate(${ZONE.cia.desk - 195} 280) scale(${0.9 * Math.min(1.05, ciaCard(T.warrants))})`}>
            <rect x={-150} y={-110} width={300} height={220} rx={14} fill="#0B0E1C" {...O} />
            <NeonLine d={rectPath(-150, -110, 300, 220, 14)} color={NEON.red} w={2.8} draw={Math.min(1, ciaCard(T.warrants) * 1.15)} />
            <Txt x={0} y={-74} t="ARREST WARRANTS" size={24} color={PAL.coral} />
            <path d="M -120 -50 L 110 -50 L 120 -10 L 96 40 L 40 50 L 20 80 L -40 70 L -110 40 L -128 -10 Z" fill="#0F252D" {...O} />
            <circle cx={84} cy={-26} r={11} fill="#FF3B3B" {...O} opacity={pop(now, T.maryland)} />
            <g opacity={pop(now, T.maryland)}>
            <Txt x={84} y={-42} t="MD" size={18} />
          </g>
            <circle cx={-26} cy={46} r={11} fill="#FF3B3B" {...O} opacity={pop(now, T.texas)} />
            <g opacity={pop(now, T.texas)}>
            <Txt x={-26} y={30} t="TX" size={18} />
          </g>
          </g>
        )}
        {ciaCard(T.car) > 0.01 && (
          <g transform={`translate(${ZONE.cia.desk + 195} 280) scale(${0.9 * Math.min(1.05, ciaCard(T.car))})`}>
            <rect x={-150} y={-110} width={300} height={220} rx={14} fill="#0B0E1C" {...O} />
            <NeonLine d={rectPath(-150, -110, 300, 220, 14)} color={NEON.purple} w={2.8} draw={Math.min(1, ciaCard(T.car) * 1.15)} />
            <Txt x={0} y={-74} t="“YOUR RENTAL CAR”" size={22} color={PAL.navy} />
            <path d="M -110 40 L -110 0 Q -100 -16 -80 -16 L -40 -16 L -10 -46 L 60 -46 L 90 -16 L 110 -10 L 110 40 Z" fill="#5D6A91" {...O} />
            <path d="M 90 -16 L 130 -50" stroke={INK} strokeWidth={3} />
            <circle cx={-70} cy={40} r={18} fill="#252D4D" {...O} />
            <circle cx={70} cy={40} r={18} fill="#252D4D" {...O} />
            <path d="M -140 74 L 140 64" stroke={PAL.mustard} strokeWidth={14} />
            <Txt x={0} y={78} t="POLICE LINE" size={14} />
            <Txt x={0} y={104} t="near the Mexican border" size={20} color={PAL.coral} />
          </g>
        )}
        {/* framed real photos as the call reaches each desk; Trump steps in beside them (archival never full screen) */}
        <ArchiveFrame x={ZONE.ftc.desk} y={392} w={380} h={285} p={pop(now, T.ftc - 0.3) * (1 - smooth(ramp(now, T.badge - 0.3, T.badge)))} src="scam/archival/ftc-building.jpg" name="FTC HEADQUARTERS, WASHINGTON" credit="Kurt Kaiser · public domain" />
        <ArchiveFrame x={ZONE.cia.desk - 80} y={392} w={380} h={293} p={pop(now, T.cia - 1.9) * (1 - smooth(ramp(now, T.warrants - 0.3, T.warrants)))} src="scam/archival/cia-hq-aerial.jpg" name="CIA HEADQUARTERS, LANGLEY" credit="Carol M. Highsmith · public domain" />
        {/* back home */}
        <Chip x={SON_PHOTO.x - 40} y={300} t="THEY KNEW ABOUT HER SON" p={pop(now, T.son) * (1 - smooth(ramp(now, T.unfolded, T.unfolded + 0.4)))} size={30} />
        <Chip x={700} y={190} t="DON'T TELL ANYONE" p={pop(now, T.tell) * (1 - smooth(ramp(now, T.unfolded, T.unfolded + 0.4)))} size={34} color={PAL.paper} fill={NEON.red} />
        <Chip x={700} y={276} t="EVERYONE IS A SUSPECT" p={pop(now, T.suspect) * (1 - smooth(ramp(now, T.unfolded, T.unfolded + 0.4)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={CLOCK.x + 40} y={CLOCK.y + 130} t="≈ 5 HOURS ON THE PHONE" p={pop(now, T.hours)} size={30} color={PAL.paper} fill={PAL.navy} />
        {trumpIn > 0.01 && (
          <HostLive now={now} x={trumpX} y={CHAIN_FEET} scale={0.66} facing={1} mood={now > T.warrants ? "worried" : "thinking"} pose="free" pointer="point" rightArm={100} leftArm={18} rim opacity={trumpIn} />
        )}
      </CallChain>
    </SafeShot>
  );
};

/** Name tag that pops at `at` and hides at `until`. */
const NameTagPop: React.FC<{ readonly now: number; readonly at: number; readonly until: number; readonly x: number; readonly y: number; readonly name: string; readonly sub?: string }> = ({ now, at: t, until, x, y, name, sub }) => {
  const p = pop(now, t) * (1 - smooth(ramp(now, until, until + 0.3)));
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 1.4)}>
      <NameTag x={x} y={y} name={name} sub={sub} />
    </g>
  );
};

/** Inside her head: red (the scare) → an EXIT sign (the way out). */
const HeadB: React.FC<{ readonly now: number }> = ({ now }) => {
  const scare = now >= T.scare;
  const exit = pop(now, T.then);
  return (
    <g>
      <HeadRoom down={scare ? [1] : []} red={scare ? 1 - 0.5 * smooth(ramp(now, T.wayOut, T.wayOut + 0.8)) : 0}>
        <PinkBrain x={1700} y={880} scale={1.0} mood={exit > 0.5 ? "happy" : scare ? "panic" : "worried"} leftArm={exit > 0.5 ? 120 : 30} rightArm={exit > 0.5 ? 20 : 30} look={-0.8} />
      </HeadRoom>
      {exit > 0.01 && (
        <g transform={`translate(960 340) scale(${Math.min(1.05, exit)})`}>
          <circle cx={0} cy={0} r={200} fill="#102931" opacity={0.5} stroke="none" />
          <rect x={-200} y={-80} width={400} height={160} rx={18} fill="#00E5FF" {...O} strokeWidth={4} />
          <NeonLine d={rectPath(-206, -86, 412, 172, 22)} color={NEON.cyan} w={4} draw={Math.min(1, exit * 1.15)} />
          <Txt x={-30} y={30} t="EXIT" size={96} color="#0B0E1C" />
          <path d="M 110 0 L 170 0 M 150 -24 L 172 0 L 150 24" stroke="#0B0E1C" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </g>
      )}
      <Chip x={380} y={320} t="1 · SCARE" p={pop(now, T.scare)} size={40} color={PAL.paper} fill={PAL.coral} />
      <Chip x={1520} y={320} t="2 · A WAY OUT" p={pop(now, T.then)} size={40} color={PAL.paper} fill={PAL.blue} />
    </g>
  );
};

// ================================================================ D · HQ: Dolinski & Nawrat on the wall screen
const FILL2 = { at: T.y1998 - 0.3, dur: 0.5 };
const REVEAL2 = { at: FILL2.at + FILL2.dur, dur: 0.6 };
const HQ3_KEYS: readonly CamKey[] = [[0, 1.2, 2300, 480]];

const DolSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#120B22" stroke="none" />
    <Txt x={960} y={170} t="1998" size={120} color={PAL.coral} />
    <g opacity={pop(now, T.dolinski)}>
      <Txt x={960} y={300} t="Dariusz Dolinski & Richard Nawrat" size={64} />
    </g>
    <g opacity={pop(now, T.nawrat + 0.3)}>
      <Txt x={960} y={380} t="Journal of Experimental Social Psychology" size={44} color={PAL.navy} />
      <Chip x={960} y={470} t="5 EXPERIMENTS" p={1} size={40} />
    </g>
    {pop(now, T.ftr) > 0.01 && (
      <g transform={`translate(960 720) scale(${Math.min(1.05, pop(now, T.ftr))})`}>
        <rect x={-620} y={-120} width={1240} height={240} rx={30} fill="#0B0E1C" {...O} strokeWidth={4} />
        <NeonLine d={rectPath(-620, -120, 1240, 240, 30)} color={NEON.purple} w={4} draw={Math.min(1, pop(now, T.ftr) * 1.15)} />
        <Txt x={-300} y={36} t="FEAR" size={110} color={PAL.coral} />
        <path d="M -110 0 L 60 0 M 30 -30 L 64 0 L 30 30" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <Txt x={330} y={36} t="RELIEF" size={110} color={PAL.blue} />
      </g>
    )}
  </g>
);

const StreetSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const jump = win(now, T.aScare - 0.1, T.nothing - 0.2, 0.15, 0.4);
  const relieved = now >= T.nothing;
  const nod = now >= T.yes;
  return (
    <g>
      <rect x={0} y={0} width={1920} height={1080} fill="#0D1D26" stroke="none" />
      <rect x={0} y={900} width={1920} height={180} fill="#171E3B" stroke="none" />
      <path d="M 0 900 L 1920 900" {...O} />
      <Friend x={760} y={900 - 60 * jump} scale={1.6} facing={1} expression={relieved ? "happy" : jump > 0.3 ? "worried" : "neutral"} leftArm={jump > 0.3 ? 150 : 14} rightArm={jump > 0.3 ? 150 : nod ? 14 : 20} />
      {/* the whistle (the scare) */}
      <g opacity={win(now, T.aScare - 0.2, T.nothing, 0.2, 0.3)}>
        <path d="M 330 380 L 420 380 Q 450 380 450 410 Q 450 440 420 440 Q 390 440 390 410 L 330 410 Z" fill="#7784A8" {...O} />
        <path d="M 470 360 L 520 330 M 480 410 L 540 410 M 470 450 L 520 480" stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" />
        <Txt x={1060} y={400} t="!" size={130} color={PAL.coral} />
      </g>
      {relieved && <g opacity={1 - smooth(ramp(now, T.yes - 0.3, T.yes))}>
            <Speech x={470} y={250} lines={["Phew…"]} tx={680} ty={350} p={pop(now, T.nothing)} size={46} />
          </g>}
      {/* the stranger with a clipboard */}
      <Neighbour x={1260} y={900} scale={1.6} facing={-1} expression="happy" leftArm={14} rightArm={60} rightItem={
          <g transform="rotate(-8)">
            <rect x={-38} y={-8} width={76} height={100} rx={6} fill="#FF2E88" stroke={INK} strokeWidth={2} />
            <rect x={-30} y={4} width={60} height={80} rx={2} fill="#120C25" stroke={INK} strokeWidth={1.4} />
            <rect x={-16} y={-14} width={32} height={14} rx={4} fill="#7784A8" stroke={INK} strokeWidth={1.6} />
            {[22, 38, 54, 70].map((y) => <path key={y} d={`M -22 ${y} L ${y === 70 ? 4 : 22} ${y}`} stroke="#5F6C95" strokeWidth={3} strokeLinecap="round" />)}
          </g>
        } opacity={pop(now, T.yes - 0.8)} />
      {nod && (
        <g transform={`translate(470 280) scale(${Math.min(1.05, pop(now, T.yes))}) translate(-470 -280)`}>
          <Speech x={470} y={280} lines={["Yes, sure!"]} tx={680} ty={370} p={1} size={50} />
        </g>
      )}
      <Chip x={960} y={140} t="SCARE → RELIEF → MORE LIKELY TO SAY YES" p={pop(now, T.request)} size={50} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

export const GapSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#130D26" stroke="none" />
    {/* the whole cloud is scaled up; the hole opens in its middle */}
    <g transform="translate(960 430) scale(2.6) translate(-960 -430)">
      <ThoughtCloud x={960} y={430} from={{ x: 900, y: 560 }} p={1}>
        <ellipse cx={960} cy={430} rx={46 * smooth(ramp(now, T.gap, T.gap + 0.6))} ry={28 * smooth(ramp(now, T.gap, T.gap + 0.6))} fill="#15367E" stroke="none" />
      </ThoughtCloud>
    </g>
    <Txt x={960} y={900} t="relief leaves a gap where careful thinking should be" size={50} color={PAL.navy} />
  </g>
);

const HQ3View: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = (a: number) => smooth(ramp(now, a - 0.35, a));
  return (
    <SafeShot now={now} keys={HQ3_KEYS} worldW={HQ_W}>
      <HQ
        screen={
          <g>
            <g opacity={s(REVEAL2.at)}>
              <DolSlide now={now} />
            </g>
            <g opacity={s(T.experiments)}>
              <StreetSlide now={now} />
            </g>
            <g opacity={s(T.relief)}>
              <GapSlide now={now} />
            </g>
          </g>
        }
      >
        <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood="happy" pose="free" pointer="point" rightArm={105} leftArm={18} />
      </HQ>
    </SafeShot>
  );
};

// ================================================================ shooting stars (v2 round 3 rules)
// Kitchen: the flat window (the lamp is outside this shot); head room: the lever console; the call chain: her clock,
// then each desk's monitor once the camera is there and the archive frame over it has gone; her clock again for the
// five hours; HQ: the wall screen bezel. None on pop-ups.
export const P3A_STARS = sparkPlan([
  [PART2_END, DIVE.at, "flatwin"],
  [DIVE.at + DIVE.dur, FILL1.at, "console"],
]);
export const P3B_STARS = sparkPlan([
  [REVEAL1.at + REVEAL1.dur, LEG.amz.a, "clock"],
  [LEG.amz.b, LEG.ftc.a, "amzdesk"],
  [T.badge, LEG.cia.a, "ftcdesk"],
  [T.warrants, LEG.home.a, "ciadesk"],
  [LEG.home.b, DIVE2.at, "clock"],
  [DIVE2.at + DIVE2.dur, FILL2.at, "console"],
]);
export const P3C_STARS = sparkPlan([[REVEAL2.at + REVEAL2.dur, PART3_END, "hqscreen"]]);

// ================================================================ scenes
const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // Part 2's overlays (bell, TUESDAY chip) fade out over the same picture
  const old = 1 - smooth(ramp(now, T.picture - 0.1, T.picture + 0.4));
  const head = circleOnScreen(KITCHEN_KEYS, now, ETHAN_HEAD, 1920);
  const kitchen = (
    <g>
      <Kitchen3 now={now} />
      {old > 0.01 && (
        <g opacity={old}>
          <KitchenView now={now} />
        </g>
      )}
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#0F2E2A" }}>
      <SparkPlan now={now} wins={P3A_STARS}>
      <Svg>
        {now < FILL1.at ? <HeadDive now={now} start={DIVE.at} dur={DIVE.dur} head={head} outside={kitchen} inside={<HeadA now={now} />} /> : <MatchFill now={now} start={FILL1.at} dur={FILL1.dur} x={960} y={560} r0={30} color={PAL.coral} from={<HeadA now={now} />} />}
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const chain = <ChainView now={now} />;
  let body: React.ReactNode;
  if (now < REVEAL1.at + REVEAL1.dur) {
    const c = screenPos(CHAIN_KEYS, now, COWLES.x, CHAIN_FEET - 300, CHAIN_W);
    body = <MatchFill now={now} start={REVEAL1.at} dur={REVEAL1.dur} x={c.x} y={c.y} r0={30} color={PAL.coral} mode="reveal" to={chain} />;
  } else if (now < FILL2.at) {
    body = <HeadDive now={now} start={DIVE2.at} dur={DIVE2.dur} head={circleOnScreen(CHAIN_KEYS, now, COWLES_HEAD, CHAIN_W)} outside={chain} inside={<HeadB now={now} />} />;
  } else {
    body = <MatchFill now={now} start={FILL2.at} dur={FILL2.dur} x={960} y={340} r0={30} color={PAL.coral} from={<HeadB now={now} />} />;
  }
  return (
    <AbsoluteFill style={{ background: "#270D1B" }}>
      <SparkPlan now={now} wins={P3B_STARS}>
      <Svg>
        {body}
        <EraBadge text="OCTOBER 31, 2023" pop={win(now, T.october - 0.2, T.eight + 1, 0.4, 0.4)} />
      </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = <HQ3View now={now} />;
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P3C_STARS}>
      <Svg>{now < REVEAL2.at + REVEAL2.dur ? <MatchFill now={now} start={REVEAL2.at} dur={REVEAL2.dur} x={960} y={420} r0={30} color={PAL.coral} mode="reveal" to={hq} /> : hq}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH2_SCENES: SceneDef[] = [
  { from: PART2_END, to: REVEAL1.at, C: SceneA },
  { from: REVEAL1.at, to: REVEAL2.at, C: SceneB },
  { from: REVEAL2.at, to: PART3_END, C: SceneC },
];

export const CH2_SFX: SfxCue[] = [
  { at: T.rings - 0.2, name: "ding" },
  { at: T.callerId, name: "swipe" },
  { at: T.internet, name: "click" },
  { at: T.anyNumber, name: "pop-small" },
  { at: T.answer, name: "click" },
  { at: T.many, name: "swipe" },
  { at: T.hello, name: "ding" },
  { at: T.calm, name: "pop" },
  { at: T.rightNow, name: "pop" },
  { at: T.heart, name: "heartbeat" },
  { at: T.stomach, name: "whoosh-soft" },
  { at: DIVE.at, name: "whoosh" },
  { at: T.changes + 0.6, name: "click" },
  { at: T.y1996 - 0.3, name: "swipe" },
  { at: T.visceral, name: "pop-small" },
  { at: T.hunger, name: "pop" },
  { at: T.pain, name: "pop" },
  { at: T.fear, name: "pop" },
  { at: T.cravings, name: "pop" },
  { at: T.grabs, name: "ding" },
  { at: T.nextWeek, name: "whoosh-soft" },
  { at: T.minutes, name: "clock-tick" },
  { at: T.scared, name: "click" },
  { at: T.notStupid, name: "pop-small" },
  { at: FILL1.at, name: "whoosh" },
  { at: T.cowles, name: "pop" },
  { at: T.amazon - 0.4, name: "swipe" },
  { at: T.eight, name: "pop" },
  { at: LEG.ftc.a, name: "whoosh-soft" },
  { at: T.badge, name: "pop-small" },
  { at: T.address, name: "pop-small" },
  { at: T.ssn, name: "pop-small" },
  { at: T.twentyTwo, name: "pop" },
  { at: T.nineCars, name: "pop" },
  { at: T.four, name: "pop" },
  { at: T.three, name: "ding" },
  { at: LEG.cia.a, name: "whoosh-soft" },
  { at: T.warrants, name: "swipe" },
  { at: T.maryland, name: "pop-small" },
  { at: T.texas, name: "pop-small" },
  { at: T.car, name: "swipe" },
  { at: LEG.home.a, name: "whoosh" },
  { at: T.son, name: "sparkle-twinkle" },
  { at: T.tell, name: "pop" },
  { at: T.suspect, name: "pop" },
  { at: T.unfolded, name: "clock-tick" },
  { at: DIVE2.at, name: "whoosh" },
  { at: T.scare, name: "click" },
  { at: T.wayOut + 0.2, name: "ding" },
  { at: FILL2.at, name: "swipe" },
  { at: T.dolinski, name: "pop-small" },
  { at: T.ftr, name: "pop" },
  { at: T.experiments, name: "swipe" },
  { at: T.aScare, name: "pop" },
  { at: T.yes, name: "ding" },
  { at: T.relief, name: "swipe" },
  { at: T.gap, name: "pop-small" },
];
