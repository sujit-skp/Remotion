// Story 11 · Part 7: Ch 5 "Fatten the pig" — Whitty's research, the wrong-number text, weeks of grooming, the fake trading
// app (a real small withdrawal, then the frozen fortune, the near-win effect), and the Shan Hanes case in Elkhart, Kansas.
// From "To see how the fattening works…" (PART6_END) to "…twenty-four years in federal prison." (PART7_END).
//  A  HQ (Trump at the screen, Part 6's last frame): Whitty card (20 interviews) → calendar weeks (grooming first, money
//     later) → dive: Ethan's phone, the wrong-number chat (favour → chatting) → out: Flow s07 (weeks of warm messages) →
//     a side detail about crypto → "start small" → Flow s08 (the app looks real) → dive: the app (withdrawal works, TESTED,
//     backstage the numbers are typed, the balance climbs, WITHDRAWAL FROZEN, the near-win wall) → out: Hanes case card
//  B  coral wipe → Elkhart main street, full screen (no Trump): Hanes, the phone + chart, three jars, 11 wires $47.1 M,
//     the neighbour says no, CLOSED, 24+ YEARS
// Facts: review.md (Whitty 2013 Br J Criminol: 20 interviews, grooming before money, near-win; the seven-stage model was cut
// → no stage labels. Pig-butchering mechanics = the typical pattern with example amounts. Hanes: DOJ Kansas 2024 + Bloomberg).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Speech, Svg } from "../lib/bits";
import { Caller, Ethan, Hanes, INK, Neighbour, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SPOT } from "../lib/hq";
import { DD, Bg, Dive, FlowSlide, HQStage, NumberCard, O, Pointer, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { SmallTown } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";
import { WIDE } from "../part5/ch3b";
import { AgeSlide, PART6_END } from "../part6/ch4b";

const A0 = PART6_END;
export const T7 = {
  fattening: at("To see how the fattening works", A0),
  whitty: at("psychologist Monica Whitty", A0),
  in2013: at("In 2013, she interviewed", A0),
  twenty: at("twenty people caught up", A0),
  model: at("built a model of the stages", A0),
  keyFinding: at("One of her key findings", A0),
  grooming: at("The grooming comes first", A0),
  later: at("The money comes later", A0),
  accident: at("It often starts with something", A0),
  stranger: at("A message from a stranger", A0),
  hi: at("Hi, are we still on for golf", A0),
  sorryWrong: at("Sorry, wrong number", A0),
  ohSorry: at("Oh, I'm so sorry", A0),
  kind: at("You're very kind", A0),
  most: at("Most people don't even answer", A0),
  notice: at("Notice what just happened", A0),
  favour: at("You did them a favour", A0),
  hunted: at("you don't feel hunted", A0),
  thanked: at("And they thanked you", A0),
  chatting: at("now you're chatting", A0),
  weeksMsg: at("Then come weeks of warm daily messages", A0),
  goodMorning: at("Good morning", at("Then come weeks of warm", A0)),
  howWork: at("How was work", A0),
  lunch: at("A photo of lunch", A0),
  dog: at("or a dog", A0),
  neverCent: at("they never ask for a cent", A0),
  sideDetail: at("Money only comes up as a side detail", A0),
  crypto: at("doing well with crypto trading", A0),
  offer: at("Then one day, they offer to show you how", A0),
  startSmall: at("Just start small", A0),
  five: at("Five hundred dollars", A0),
  learn: at("Learn safely", A0),
  appReal: at("The app looks real", A0),
  charts: at("Charts, prices", A0),
  goesUp: at("a balance that goes up", A0),
  cleverest: at("And then the cleverest move", A0),
  takeOut: at("They tell you to take some money out", A0),
  arrives: at("it actually arrives in your bank", A0),
  tested: at("You tested it", A0),
  worked: at("It worked", A0),
  quiet: at("Every doubt goes quiet", A0),
  notConnected: at("But the app isn't connected", A0),
  type: at("whatever the scammers type", A0),
  putMore: at("So you put in more", A0),
  fiveK: at("Five thousand", A0),
  fiftyK: at("Fifty thousand", A0),
  climbs: at("The balance climbs and climbs", A0),
  tryTake: at("Then you try to take it out", A0),
  problem: at("Suddenly there's a problem", A0),
  tax: at("A tax", at("Suddenly there's a problem", A0)),
  fee: at("A fee", at("Suddenly there's a problem", A0)),
  deposit: at("A deposit to unlock", A0),
  nearWin: at("Whitty describes a near-win effect", A0),
  prize: at("The prize always looks just one payment away", A0),
  notLosing: at("you aren't losing money by paying the fee", A0),
  rescuing: at("You're rescuing the fortune", A0),
  howFar: at("To see how far this can go", A0),
  hanes: at("Shan Hanes was the chief executive", A0),
  respected: at("A respected banker", A0),
  drawn: at("He got drawn into a pig butchering", A0),
  believed: at("believed he was investing in crypto", A0),
  prosecutors: at("According to prosecutors", A0),
  church: at("a local church", A0),
  club: at("an investment club", A0),
  college: at("his daughter's college savings", A0),
  between: at("Then, between May and July 2023", A0),
  wires: at("eleven wire transfers", A0),
  fortySeven: at("Forty-seven point one million", A0),
  neighbour: at("he even asked a wealthy neighbour", A0),
  twelve: at("twelve million dollars", A0),
  saidNo: at("The neighbour said no", A0),
  failed: at("In July 2023 the bank failed", A0),
  sentenced: at("In August 2024, Hanes was sentenced", A0),
  years: at("more than twenty-four years", A0),
  end: endOf("in federal prison", A0),
};
const T = T7;
export const PART7_END = (T.end + at("Brain! We put ten dollars", A0)) / 2;

// ================================================================ phone + chat helpers (slide coords)
export const PH = { x: 640, y: 90, w: 440, h: 900 } as const;
export const BigPhone: React.FC<{ readonly title: string; readonly x?: number; readonly children?: React.ReactNode }> = ({ title, x = PH.x, children }) => (
  <g>
    <rect x={x + 10} y={PH.y + 12} width={PH.w} height={PH.h} rx={56} fill={INK} opacity={0.15} stroke="none" />
    <rect x={x} y={PH.y} width={PH.w} height={PH.h} rx={56} fill="#262E4E" {...O} strokeWidth={3} />
    <rect x={x + 20} y={PH.y + 26} width={PH.w - 40} height={PH.h - 52} rx={36} fill="#0B1421" stroke="none" />
    <rect x={x + 20} y={PH.y + 26} width={PH.w - 40} height={86} rx={36} fill="#0D1827" stroke="none" />
    <rect x={x + 20} y={PH.y + 80} width={PH.w - 40} height={32} fill="#0D1827" stroke="none" />
    <Txt x={x + PH.w / 2} y={PH.y + 84} t={title} size={30} color={PAL.navy} />
    {children}
  </g>
);
/** A chat bubble inside the big phone: `me` = right/blue, else left/grey. Top-left at row y. */
export const Bubble: React.FC<{ readonly y: number; readonly lines: readonly string[]; readonly me?: boolean; readonly p: number; readonly x?: number; readonly size?: number; readonly children?: React.ReactNode }> = ({ y, lines, me, p, x = PH.x, size = 28, children }) => {
  if (p <= 0.01) return null;
  const w = 330;
  const h = lines.length * (size + 10) + 26 + (children ? 70 : 0);
  const bx = me ? x + PH.w - 40 - w : x + 40;
  return (
    <g transform={`translate(${bx + (me ? w : 0)} ${y}) scale(${Math.min(1.04, p)}) translate(${-(bx + (me ? w : 0))} ${-y})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={bx} y={y} width={w} height={h} rx={22} fill={me ? "#0E1B2A" : "#0B0E1C"} {...O} strokeWidth={2} />
      {lines.map((l, i) => (
        <Txt key={l} x={bx + 22} y={y + 38 + i * (size + 10)} t={l} size={size} anchor="start" />
      ))}
      {children && <g transform={`translate(${bx + 22} ${y + lines.length * (size + 10) + 20})`}>{children}</g>}
    </g>
  );
};
export const MiniChart: React.FC<{ readonly w?: number }> = ({ w = 120 }) => (
  <g>
    <rect x={0} y={0} width={w} height={54} rx={8} fill="#0B1421" {...O} strokeWidth={1.6} />
    <path d={`M 10 44 L ${w * 0.3} 30 L ${w * 0.5} 36 L ${w * 0.7} 18 L ${w - 12} 10`} fill="none" stroke={PAL.blue} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const Tick: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = PAL.blue }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={40} fill={c} {...O} strokeWidth={3} />
    <path d="M -18 0 L -4 14 L 20 -14" fill="none" stroke="#0B0E1C" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
export const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = PAL.coral }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 14 C -30 -6 -26 -30 -10 -30 C -2 -30 0 -22 0 -18 C 0 -22 2 -30 10 -30 C 26 -30 30 -6 0 14 Z" fill={c} {...O} strokeWidth={2} />
);
const HelpHand: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={70} fill="#0D1F26" {...O} strokeWidth={3} />
    <path d="M -40 20 Q -20 -10 10 -6 L 34 -6 Q 44 -4 40 6 L 14 8 M -40 20 Q 0 40 40 18" fill="#f2c9a0" {...O} strokeWidth={3} />
    <path d="M 10 -30 L 10 -50 M 0 -40 L 20 -40" stroke={PAL.blue} strokeWidth={6} strokeLinecap="round" />
  </g>
);

// ================================================================ A · slides at HQ / in the dives
const WhittyCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.whitty - 0.1);
  const people = smooth(ramp(now, T.twenty, T.twenty + 1.4));
  return (
    <g>
      <Bg c="#0C1825" />
      {p > 0.01 && (
        <g transform={`translate(960 330) scale(${Math.min(1.03, p)})`}>
          <rect x={-620} y={-190} width={1240} height={380} rx={30} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-620} y={-190} width={1240} height={80} rx={30} fill={NEON.panel2} {...O} strokeWidth={3} />
          <Txt x={0} y={-136} t="RESEARCH" size={38} color={NEON.cyan} />
          <Txt x={0} y={-20} t="MONICA WHITTY · PSYCHOLOGIST" size={58} color={PAL.navy} />
          <Txt x={0} y={60} t="2013 · BRITISH JOURNAL OF CRIMINOLOGY" size={38} color={NEON.text2} />
          <Txt x={0} y={130} t="online romance scams" size={34} color={NEON.text2} />
        </g>
      )}
      {/* 20 interviews: 20 small heads */}
      {Array.from({ length: 20 }, (_, i) => {
        const k = clamp01(people * 20 - i);
        if (k <= 0) return null;
        const x = 960 + ((i % 10) - 4.5) * 120;
        const y = 690 + Math.floor(i / 10) * 140;
        return (
          <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
            <path d="M -40 60 Q -40 14 0 14 Q 40 14 40 60 Z" fill={[PAL.blue, PAL.coral, PAL.teal, PAL.mustard][i % 4]} {...O} strokeWidth={2} />
            <circle cx={0} cy={-14} r={26} fill="#0B0E1C" {...O} strokeWidth={2} />
          </g>
        );
      })}
      <Chip x={960} y={1000} t="20 INTERVIEWS" p={pop(now, T.twenty + 0.6)} size={40} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};

const CalendarSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#130D26" />
    {Array.from({ length: 6 }, (_, i) => {
      const p = pop(now, T.keyFinding + 0.3 + i * 0.35);
      if (p <= 0.01) return null;
      const x = 260 + i * 280;
      const last = i === 5;
      const money = last && now > T.later;
      return (
        <g key={i} transform={`translate(${x} 470) scale(${Math.min(1.04, p)})`}>
          <rect x={-115} y={-150} width={230} height={300} rx={18} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-115} y={-150} width={230} height={70} rx={18} fill={last ? PAL.coral : PAL.blue} {...O} strokeWidth={3} />
          <Txt x={0} y={-102} t={`WEEK ${i + 1}`} size={32} color={NEON.white} />
          {money ? <Txt x={0} y={60} t="$" size={120} color={PAL.coral} /> : !last && <Heart x={0} y={40} s={2} />}
        </g>
      );
    })}
    <Chip x={720} y={790} t="THE GROOMING COMES FIRST" p={pop(now, T.grooming)} size={44} color={PAL.paper} fill={PAL.blue} />
    <Chip x={1500} y={890} t="THE MONEY COMES LATER" p={pop(now, T.later)} size={44} color={PAL.paper} fill={PAL.coral} />
  </g>
);

/** Full screen in the dive: the wrong-number chat on Ethan's phone. */
const ChatSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D1F26" />
    <Chip x={1440} y={150} t="IT STARTS LIKE AN ACCIDENT" p={life(now, T.accident + 0.3, T.notice - 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
    <BigPhone title={now > T.thanked ? "NEW CHAT" : "UNKNOWN NUMBER"}>
      <Bubble y={220} lines={["typing…"]} p={life(now, T.stranger, T.hi - 0.3)} size={26} />
      <Bubble y={220} lines={["Hi, are we still on", "for golf tomorrow?"]} p={pop(now, T.hi - 0.1)} />
      <Bubble y={370} me lines={["Sorry, wrong number!"]} p={pop(now, T.sorryWrong)} />
      <Bubble y={480} lines={["Oh, I'm so sorry!", "You're very kind."]} p={pop(now, T.ohSorry)} />
      <Bubble y={630} lines={["Most people don't", "even answer."]} p={pop(now, T.most - 0.1)} />
    </BigPhone>
    {/* what just happened */}
    <g opacity={pop(now, T.favour - 0.1)}>
      <HelpHand x={1300} y={340} />
      <Txt x={1400} y={330} t="YOU DID THEM A FAVOUR" size={36} anchor="start" />
      <Txt x={1400} y={374} t="(you don't feel hunted)" size={30} color={NEON.text2} anchor="start" />
    </g>
    <g opacity={pop(now, T.thanked)}>
      <g transform="translate(1300 560)">
        <circle r={70} fill="#120C23" {...O} strokeWidth={3} />
        <Heart x={0} y={10} s={2.2} />
      </g>
      <Txt x={1400} y={550} t="THEY THANKED YOU" size={36} anchor="start" />
      <Txt x={1400} y={594} t="(now you're chatting)" size={30} color={NEON.text2} anchor="start" />
    </g>
    <Ethan x={1560} y={1060} scale={0.95} expression={now > T.ohSorry ? "happy" : "neutral"} hold={<Phone x={0} y={0} s={1.1} glow />} />
  </g>
);

const BedsideFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s07-bedside-chat.jpg" dim={0.14}>
    <Chip x={960} y={100} t="WEEKS OF WARM DAILY MESSAGES" p={pop(now, T.weeksMsg + 0.2)} size={48} color={PAL.paper} fill={PAL.coral} />
    {[
      { t: "GOOD MORNING", a: T.goodMorning, x: 380 },
      { t: "HOW WAS WORK?", a: T.howWork, x: 800 },
      { t: "LUNCH PHOTO", a: T.lunch, x: 1200 },
      { t: "THE DOG", a: T.dog, x: 1540 },
    ].map((c) => (
      <Chip key={c.t} x={c.x} y={930} t={c.t} p={pop(now, c.a)} size={36} />
    ))}
  </FlowSlide>
);

const SideDetail: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2026" />
    <BigPhone title="NEW FRIEND" x={300}>
      <Bubble x={300} y={220} lines={["Good morning!", "Busy day?"]} p={1} />
      <Bubble x={300} y={370} me lines={["Long one. You?"]} p={1} />
      <Bubble x={300} y={480} lines={["Just had a good", "day on the market"]} p={pop(now, T.crypto - 0.2)}>
        <MiniChart w={150} />
      </Bubble>
    </BigPhone>
    <Chip x={1330} y={330} t="THEY NEVER ASK FOR A CENT" p={pop(now, T.neverCent)} size={44} color={PAL.paper} fill={PAL.blue} />
    <Chip x={1330} y={470} t="MONEY? JUST A SIDE DETAIL" p={pop(now, T.sideDetail)} size={40} />
    <Chip x={1330} y={610} t="“DOING WELL WITH CRYPTO”" p={pop(now, T.crypto)} size={40} color={PAL.paper} fill={PAL.coral} />
  </g>
);

const StartSmall: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#140B22" />
    <BigPhone title="NEW FRIEND" x={300}>
      <Bubble x={300} y={220} lines={["I can show you how!"]} p={pop(now, T.offer + 0.3)} />
      <Bubble x={300} y={330} lines={["Just start small."]} p={pop(now, T.startSmall)} />
      <Bubble x={300} y={440} lines={["$500. Learn safely."]} p={pop(now, T.five)} />
    </BigPhone>
    <NumberCard x={1330} y={500} big="$500" line="“JUST START SMALL”" p={pop(now, T.five + 0.2)} w={620} color={PAL.blue} />
  </g>
);

const AppFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s08-trading-app.jpg" dim={0.12}>
    <Chip x={960} y={100} t="THE APP LOOKS REAL" p={pop(now, T.appReal + 0.2)} size={52} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={930} t="CHARTS · PRICES · A BALANCE THAT GOES UP" p={pop(now, T.charts)} size={38} />
  </FlowSlide>
);

/** Full screen in the dive: the trading app, the test withdrawal, backstage, the frozen fortune. */
const balanceAt = (now: number) => {
  if (now < T.takeOut + 0.6) return 620;
  if (now < T.putMore) return 500;
  if (now < T.fiveK) return 500;
  if (now < T.fiftyK) return 5000;
  if (now < T.climbs) return 50000;
  return Math.round(lerp(50000, 200000, smooth(clamp01((now - T.climbs) / 2.2))) / 100) * 100;
};
const fmt = (n: number) => "$" + n.toLocaleString("en-US");
const Candles: React.FC<{ readonly x: number; readonly y: number; readonly now: number }> = ({ x, y, now }) => (
  <g>
    <rect x={x} y={y} width={360} height={240} rx={14} fill="#0B0E1C" {...O} strokeWidth={2} />
    {Array.from({ length: 9 }, (_, i) => {
      const up = i % 3 !== 1;
      const h = 30 + ((i * 37) % 50);
      const cy = y + 190 - i * 16 - (now > T.climbs ? i * 4 : 0);
      return (
        <g key={i}>
          <path d={`M ${x + 30 + i * 37} ${cy - h / 2 - 14} L ${x + 30 + i * 37} ${cy + h / 2 + 14}`} stroke="#434C69" strokeWidth={2} />
          <rect x={x + 22 + i * 37} y={cy - h / 2} width={16} height={h} fill={up ? PAL.blue : PAL.coral} stroke="none" />
        </g>
      );
    })}
  </g>
);
const AppSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const bal = balanceAt(now);
  const press1 = win(now, T.takeOut + 0.2, T.takeOut + 0.7, 0.15, 0.2);
  const press2 = win(now, T.tryTake + 0.3, T.tryTake + 0.8, 0.15, 0.2);
  const notif = life(now, T.arrives, T.notConnected - 0.3);
  const brain = win(now, T.tested - 0.3, T.notConnected - 0.3, 0.4, 0.4);
  const stage = pop(now, T.notConnected + 0.2) * (1 - smooth(ramp(now, T.problem - 0.4, T.problem)));
  const frozen = pop(now, T.problem);
  const glass = smooth(ramp(now, T.nearWin, T.nearWin + 0.8));
  const happy = now > T.climbs && now < T.problem;
  return (
    <g>
      <Bg c="#0C1625" />
      <BigPhone title="TRADING APP">
        <Txt x={PH.x + PH.w / 2} y={PH.y + 180} t="BALANCE" size={28} color={NEON.text2} />
        <Txt x={PH.x + PH.w / 2} y={PH.y + 250} t={fmt(bal)} size={bal >= 100000 ? 56 : 64} color={PAL.navy} />
        <Candles x={PH.x + 40} y={PH.y + 300} now={now} />
        <rect x={PH.x + 70} y={PH.y + 600} width={PH.w - 140} height={84} rx={20} fill={press1 + press2 > 0.3 ? "#246BFD" : PAL.blue} {...O} strokeWidth={2.4} />
        <Txt x={PH.x + PH.w / 2} y={PH.y + 655} t="WITHDRAW" size={36} color={NEON.white} />
        {(press1 > 0.01 || press2 > 0.01) && <Pointer x={PH.x + PH.w / 2 + 30} y={PH.y + 640} s={1.2} />}
        {now > T.takeOut + 0.6 && now < T.putMore && (
          <g opacity={life(now, T.takeOut + 0.6, T.putMore - 0.4)}>
            <Txt x={PH.x + PH.w / 2} y={PH.y + 760} t="− $120 withdrawn" size={30} color={NEON.text2} />
          </g>
        )}
        {/* WITHDRAWAL FROZEN */}
        {frozen > 0.01 && (
          <g transform={`translate(${PH.x + PH.w / 2} ${PH.y + 470}) scale(${Math.min(1.04, frozen)})`}>
            <rect x={-190} y={-150} width={380} height={300} rx={22} fill="#0B0E1C" stroke={PAL.coral} strokeWidth={6} />
            <rect x={-190} y={-150} width={380} height={64} rx={22} fill={PAL.coral} stroke="none" />
            <Txt x={0} y={-106} t="WITHDRAWAL FROZEN" size={30} color={PAL.paper} />
            <Txt x={0} y={-30} t="Pay to unlock" size={30} />
            <Txt x={0} y={14} t="your funds" size={30} />
            <rect x={-110} y={60} width={220} height={60} rx={14} fill={PAL.coral} stroke="none" />
            <Txt x={0} y={100} t="PAY NOW" size={30} color={PAL.paper} />
          </g>
        )}
        {/* the near-win glass wall over the fortune */}
        {glass > 0.01 && (
          <g opacity={glass}>
            <rect x={PH.x + 30} y={PH.y + 190} width={PH.w - 60} height={90} rx={12} fill="#0F222D" opacity={0.45} stroke={PAL.blue} strokeWidth={4} />
            <path d={`M ${PH.x + 60} ${PH.y + 200} L ${PH.x + 110} ${PH.y + 270} M ${PH.x + 300} ${PH.y + 200} L ${PH.x + 350} ${PH.y + 270}`} stroke="#0B0E1C" strokeWidth={6} opacity={0.8} />
          </g>
        )}
      </BigPhone>
      {/* left: Ethan reacts; the Brain stamps TESTED */}
      <Ethan x={440} y={1040} scale={1.15} expression={happy ? "happy" : now > T.problem ? "worried" : "neutral"} leftArm={happy ? 150 : 14} rightArm={happy ? 150 : 20} />
      {brain > 0.01 && <PinkBrain x={215} y={1040} scale={0.62} mood="smug" leftArm={30} rightArm={150} opacity={brain} />}
      <Stamp x={300} y={260} t="TESTED" p={life(now, T.tested, T.notConnected - 0.3)} size={60} color={PAL.blue} rot={-6} />
      {/* right: the real bank says +$120 */}
      {notif > 0.01 && (
        <g transform={`translate(1480 330) scale(${Math.min(1.04, notif)})`}>
          <rect x={-300} y={-110} width={600} height={220} rx={26} fill="#100B21" {...O} strokeWidth={3} />
          <Txt x={-60} y={-40} t="YOUR REAL BANK" size={32} color={NEON.text2} />
          <Txt x={-60} y={30} t="+ $120.00 received" size={40} color={PAL.navy} />
          <Tick x={210} y={0} s={1.3} />
        </g>
      )}
      <Chip x={1480} y={560} t="THE CLEVEREST MOVE OF ALL" p={life(now, T.cleverest + 0.2, T.notConnected - 0.3)} size={36} color={PAL.paper} fill={PAL.navy} />
      {/* right: backstage — the numbers are typed by hand */}
      {stage > 0.01 && (
        <g opacity={Math.min(1, stage)}>
          <rect x={1200} y={200} width={640} height={720} rx={24} fill="#262E4F" {...O} strokeWidth={3} />
          <path d="M 1200 200 L 1840 200 L 1840 270 Q 1520 320 1200 270 Z" fill="#FF3B3B" {...O} strokeWidth={3} />
          <Txt x={1520} y={250} t="BACKSTAGE" size={34} color={PAL.paper} />
          <rect x={1300} y={340} width={440} height={110} rx={14} fill="#0B1421" {...O} strokeWidth={2} />
          <Txt x={1330} y={378} t="balance =" size={26} color={NEON.text2} anchor="start" />
          <Txt x={1520} y={430} t={bal.toLocaleString("en-US")} size={44} color={PAL.navy} />
          <Caller x={1520} y={900} scale={0.8} n={2} facing={-1} expression="smug" leftArm={32} rightArm={32} />
          <rect x={1400} y={738} width={240} height={34} rx={8} fill="#7480A6" {...O} strokeWidth={2} />
          {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1414 + i * 36} y={746 + ((Math.floor(now * 8) + i) % 3 === 0 ? 3 : 0)} width={28} height={14} rx={3} fill="#11172D" stroke="none" />)}
          <path d={`M 1200 400 C 1150 400 1140 ${PH.y + 250} ${PH.x + PH.w} ${PH.y + 250}`} fill="none" stroke={PAL.orange} strokeWidth={6} strokeDasharray="14 12" />
        </g>
      )}
      <Chip x={1520} y={980} t="NOT CONNECTED TO ANY REAL MARKET" p={life(now, T.notConnected + 0.4, T.problem - 0.4)} size={32} color={PAL.paper} fill={PAL.coral} />
      {/* right: the fee demands, then the near-win */}
      {[
        { t: "A TAX", a: T.tax, y: 300 },
        { t: "A FEE", a: T.fee, y: 420 },
        { t: "A DEPOSIT TO UNLOCK", a: T.deposit, y: 540 },
      ].map((c) => (
        <Chip key={c.t} x={1500} y={c.y} t={c.t} p={life(now, c.a, T.nearWin - 0.3)} size={44} color={PAL.paper} fill={PAL.coral} />
      ))}
      <Chip x={1500} y={300} t="THE NEAR-WIN EFFECT" p={pop(now, T.nearWin + 0.3)} size={44} color={PAL.paper} fill={PAL.navy} />
      <Chip x={1500} y={430} t="ALWAYS ONE PAYMENT AWAY" p={pop(now, T.prize)} size={40} />
      <Chip x={1500} y={560} t="“RESCUING” THE FORTUNE" p={pop(now, T.rescuing)} size={40} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};

const HanesCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.howFar + 0.3);
  return (
    <g>
      <Bg c="#170F2E" />
      <Hanes x={470} y={960} scale={1.55} expression="neutral" leftArm={14} rightArm={14} />
      {p > 0.01 && (
        <g transform={`translate(1220 470) scale(${Math.min(1.03, p)})`}>
          <rect x={-520} y={-250} width={1040} height={500} rx={28} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-520} y={-250} width={1040} height={80} rx={28} fill={NEON.panel2} {...O} strokeWidth={3} />
          <Txt x={0} y={-196} t="CASE FILE · 2023" size={36} color={NEON.cyan} />
          <Txt x={0} y={-60} t="SHAN HANES" size={80} color={PAL.navy} />
          <Txt x={0} y={30} t="CEO · HEARTLAND TRI-STATE BANK" size={40} />
          <Txt x={0} y={100} t="ELKHART, KANSAS" size={40} color={NEON.text2} />
          <Txt x={0} y={196} t="(drawn — no free photo)" size={26} color={NEON.text2} />
        </g>
      )}
    </g>
  );
};

// ================================================================ B · Elkhart main street (full screen)
const Jar: React.FC<{ readonly x: number; readonly y: number; readonly label: string; readonly fill: number; readonly p: number }> = ({ x, y, label, fill, p }) => {
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.04, p)})`}>
      <rect x={-70} y={-150} width={140} height={20} rx={6} fill="#2A3267" {...O} strokeWidth={2} />
      <rect x={-64} y={-130} width={128} height={150} rx={20} fill="#0C1A24" fillOpacity={0.85} {...O} strokeWidth={2.6} />
      {fill > 0.01 && <rect x={-56} y={12 - 132 * fill} width={112} height={132 * fill} rx={14} fill="#0E5A47" stroke="none" />}
      {fill > 0.3 && <Txt x={0} y={-20} t="$" size={50} color={NEON.green} />}
      <rect x={-110} y={36} width={220} height={46} rx={10} fill="#100B21" {...O} strokeWidth={2} />
      <Txt x={0} y={68} t={label} size={label.length > 12 ? 22 : 26} />
    </g>
  );
};
const TOWN_KEYS: readonly CamKey[] = [
  [0, 1.0, 960, 540],
  [T.failed - 0.4, 1.0, 960, 540],
  [T.failed + 0.8, 1.3, 860, 620],
  [T.sentenced - 0.2, 1.3, 860, 620],
  [T.sentenced + 1.0, 1.0, 960, 540],
];
const ElkhartView: React.FC<{ readonly now: number }> = ({ now }) => {
  const phone = win(now, T.drawn, T.prosecutors - 0.2, 0.4, 0.4);
  const jars = [
    { label: "CHURCH", a: T.church, x: 330 },
    { label: "INVESTMENT CLUB", a: T.club, x: 700 },
    { label: "COLLEGE FUND", a: T.college, x: 1070 },
  ];
  const jarsOut = 1 - smooth(ramp(now, T.between - 0.4, T.between));
  const wires = Math.min(11, Math.floor(clamp01((now - T.wires) / 3.2) * 11) + (now > T.wires ? 1 : 0));
  const wirePanel = win(now, T.between, T.neighbour - 0.3, 0.4, 0.4);
  const OUT = { a: T.failed - 0.5, b: T.failed + 1.5 };
  const nbX = now < OUT.a ? lerp(2050, 1560, smooth(clamp01((now - T.neighbour) / 1.6))) : lerp(1560, 2150, clamp01((now - OUT.a) / (OUT.b - OUT.a)));
  const nbWalk = (now > T.neighbour && now < T.neighbour + 1.6) || (now > OUT.a && now < OUT.b);
  const nbIn = now > T.neighbour - 0.1 && now < OUT.b;
  const closed = pop(now, T.failed + 0.4);
  return (
    <SafeShot now={now} keys={TOWN_KEYS} worldW={1920}>
      <SmallTown>
        {/* CLOSED sign on the bank door */}
        {closed > 0.01 && (
          <g transform={`translate(700 790) rotate(-4) scale(${Math.min(1.04, closed)})`}>
            <rect x={-80} y={-34} width={160} height={68} rx={8} fill="#100B21" stroke="none" />
            <NeonLine d={rectPath(-80, -34, 160, 68, 8)} color={NEON.pink} w={4} draw={Math.min(1, closed * 1.15)} />
            <Txt x={0} y={14} t="CLOSED" size={38} color={PAL.coral} />
          </g>
        )}
        <Hanes
          x={1180}
          y={880}
          scale={1.2}
          facing={nbIn ? 1 : -1}
          expression={now > T.failed ? "worried" : now > T.drawn ? "happy" : "neutral"}
          hold={phone > 0.3 ? <Phone x={0} y={0} s={1.1} glow /> : undefined}
          leftArm={phone > 0.3 ? undefined : 14}
          rightArm={phone > 0.3 ? undefined : now > T.twelve && now < T.saidNo + 1 ? 70 : 14}
        />
        {nbIn && <Neighbour x={nbX} y={880} scale={1.2} facing={now > OUT.a ? 1 : -1} walkPhase={nbWalk ? now * 9 : undefined} expression={now > T.saidNo ? "angry" : "neutral"} leftArm={14} rightArm={now > T.saidNo ? 40 : 14} />}
        {/* three jars empty one by one */}
        <g opacity={jarsOut}>
          {jars.map((j) => (
            <Jar key={j.label} x={j.x} y={300} label={j.label} p={pop(now, j.a - 0.2)} fill={1 - smooth(ramp(now, j.a + 0.5, j.a + 1.6))} />
          ))}
        </g>
      </SmallTown>
      {/* the phone + chart (screen space while the camera is still) */}
      {phone > 0.01 && (
        <g opacity={phone} transform="translate(1560 380)">
          <rect x={-150} y={-190} width={300} height={380} rx={34} fill="#262E4E" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-150, -190, 300, 380, 34)} color={NEON.cyan} w={3} />
          <rect x={-130} y={-164} width={260} height={328} rx={20} fill="#0B1421" stroke="none" />
          <rect x={-110} y={-140} width={200} height={70} rx={16} fill="#0B0E1C" {...O} strokeWidth={1.6} />
          <path d="M -90 -116 L 60 -116 M -90 -92 L 20 -92" stroke="#3A4675" strokeWidth={8} strokeLinecap="round" />
          <g transform="translate(-100 -30)">
            <MiniChart w={200} />
          </g>
          <Txt x={0} y={110} t="“CRYPTO”" size={30} color={PAL.blue} />
        </g>
      )}
      {wirePanel > 0.01 && (
        <g opacity={wirePanel} transform="translate(1520 300)">
          <rect x={-300} y={-170} width={600} height={340} rx={26} fill="#100B21" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-300, -170, 600, 340, 26)} color={NEON.purple} w={3.2} />
          <Txt x={0} y={-110} t="MAY – JULY 2023 · WIRE TRANSFERS" size={28} color={NEON.text2} />
          <Txt x={0} y={-10} t={`${wires} / 11`} size={84} color={PAL.navy} />
          <g opacity={pop(now, T.fortySeven)}>
            <Txt x={0} y={100} t="$47.1 MILLION" size={64} color={PAL.coral} />
          </g>
        </g>
      )}
    </SafeShot>
  );
};
const ElkhartLabels: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Chip x={1450} y={110} t="A RESPECTED BANKER · SMALL TOWN" p={life(now, T.respected, T.drawn - 0.2)} size={38} color={PAL.paper} fill={PAL.navy} />
    <Chip x={1450} y={110} t="A PIG-BUTCHERING SCHEME" p={life(now, T.drawn + 0.3, T.prosecutors - 0.2)} size={38} color={PAL.paper} fill={PAL.coral} />
    <Chip x={700} y={110} t="ACCORDING TO PROSECUTORS" p={life(now, T.prosecutors, T.between - 0.4)} size={36} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={110} t="ASKED A NEIGHBOUR FOR $12 MILLION" p={life(now, T.twelve - 0.2, T.failed - 0.3)} size={38} color={PAL.paper} fill={PAL.navy} />
    <Speech x={1770} y={370} lines={["No."]} tx={1610} ty={520} p={life(now, T.saidNo, T.failed - 0.3)} size={44} />
    <Chip x={960} y={110} t="JULY 2023 · THE BANK FAILED" p={life(now, T.failed + 0.4, T.sentenced - 0.3)} size={40} color={PAL.paper} fill={PAL.coral} />
    <Chip x={960} y={110} t="AUGUST 2024 · SENTENCED" p={pop(now, T.sentenced + 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
    <Stamp x={960} y={300} t="24+ YEARS IN FEDERAL PRISON" p={pop(now, T.years)} size={44} color={PAL.coral} rot={-3} />
  </g>
);

// ================================================================ scenes
const DIVES_A: readonly Dive[] = [
  { in: T.accident - 0.4, out: T.weeksMsg - 0.3 },
  { in: T.cleverest - 0.4, out: T.howFar - 0.2 },
];
const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: AgeSlide },
  { at: T.fattening + 0.6, C: WhittyCard },
  { at: T.keyFinding - 0.1, C: CalendarSlide },
  { at: T.accident - 0.8, C: ChatSlide },
  { at: T.weeksMsg + 1.0, C: BedsideFlow },
  { at: T.neverCent - 0.2, C: SideDetail },
  { at: T.offer - 0.1, C: StartSmall },
  { at: T.appReal - 0.2, C: AppFlow },
  { at: T.cleverest - 0.8, C: AppSlide },
  { at: T.howFar - 0.5, C: HanesCard },
];
const FILL_T = { at: T.respected - 0.6, dur: 0.5 };
const REV_T = { at: FILL_T.at + FILL_T.dur, dur: 0.6 };

// ---- shooting stars (v2 round 3 rules): the HQ screen between the dives, then the bank's neon outline in Elkhart.
export const P7A_STARS = sparkPlan([
  [PART6_END, DIVES_A[0].in, "hqscreen"],
  [DIVES_A[0].out + DD, DIVES_A[1].in, "hqscreen"],
  [DIVES_A[1].out + DD, FILL_T.at, "hqscreen"],
]);
export const P7B_STARS = sparkPlan([[REV_T.at + REV_T.dur, PART7_END, "townbank"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={[WIDE]} slides={SLIDES_A} dives={DIVES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={5} lit={0.5 + 0.5 * Math.sin(now * 5)} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.howFar ? "worried" : now > T.appReal ? "surprised" : "thinking"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P7A_STARS}>
        <Svg>{now < FILL_T.at ? hq : <MatchFill now={now} start={FILL_T.at} dur={FILL_T.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

/** Elkhart street + its labels (Part 8 opens on this frame). */
export const Elkhart: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ElkhartView now={now} />
    <ElkhartLabels now={now} />
  </g>
);
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const v = <Elkhart now={now} />;
  return (
    <AbsoluteFill style={{ background: "#0F222D" }}>
      <SparkPlan now={now} wins={P7B_STARS}>
        <Svg>
          {now < REV_T.at + REV_T.dur ? <MatchFill now={now} start={REV_T.at} dur={REV_T.dur} x={1180} y={600} r0={30} color={PAL.coral} mode="reveal" to={v} /> : v}
          <EraBadge text="ELKHART, KANSAS · 2023" pop={win(now, REV_T.at + 0.3, T.drawn, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH5_SCENES: SceneDef[] = [
  { from: PART6_END, to: REV_T.at, C: SceneA },
  { from: REV_T.at, to: PART7_END, C: SceneB },
];

export const CH5_SFX: SfxCue[] = [
  { at: T.fattening + 0.6, name: "swipe" },
  { at: T.whitty - 0.1, name: "pop" },
  { at: T.twenty, name: "pop-small" },
  { at: T.twenty + 0.6, name: "pop-small" },
  { at: T.keyFinding - 0.1, name: "swipe" },
  { at: T.keyFinding + 0.3, name: "click" },
  { at: T.grooming, name: "pop" },
  { at: T.later, name: "ding" },
  { at: DIVES_A[0].in, name: "whoosh" },
  { at: T.hi - 0.1, name: "pop-small" },
  { at: T.sorryWrong, name: "click" },
  { at: T.ohSorry, name: "pop-small" },
  { at: T.most - 0.1, name: "pop-small" },
  { at: T.favour - 0.1, name: "pop" },
  { at: T.thanked, name: "sparkle-twinkle" },
  { at: DIVES_A[0].out, name: "whoosh-soft" },
  { at: T.weeksMsg + 0.2, name: "pop" },
  { at: T.goodMorning, name: "pop-small" },
  { at: T.howWork, name: "pop-small" },
  { at: T.lunch, name: "camera-shutter" },
  { at: T.dog, name: "pop-small" },
  { at: T.neverCent - 0.2, name: "swipe" },
  { at: T.sideDetail, name: "pop-small" },
  { at: T.crypto - 0.2, name: "pop-small" },
  { at: T.offer - 0.1, name: "swipe" },
  { at: T.startSmall, name: "pop-small" },
  { at: T.five, name: "pop" },
  { at: T.appReal - 0.2, name: "swipe" },
  { at: T.charts, name: "pop-small" },
  { at: DIVES_A[1].in, name: "whoosh" },
  { at: T.takeOut + 0.2, name: "click" },
  { at: T.arrives, name: "ding" },
  { at: T.tested, name: "slam" },
  { at: T.notConnected + 0.2, name: "whoosh-soft" },
  { at: T.type, name: "click" },
  { at: T.fiveK, name: "pop-small" },
  { at: T.fiftyK, name: "pop-small" },
  { at: T.climbs, name: "sparkle-twinkle" },
  { at: T.tryTake + 0.3, name: "click" },
  { at: T.problem, name: "pop" },
  { at: T.tax, name: "pop-small" },
  { at: T.fee, name: "pop-small" },
  { at: T.deposit, name: "pop-small" },
  { at: T.nearWin + 0.3, name: "swipe" },
  { at: T.prize, name: "pop-small" },
  { at: T.rescuing, name: "pop" },
  { at: DIVES_A[1].out, name: "whoosh-soft" },
  { at: T.howFar + 0.3, name: "pop" },
  { at: FILL_T.at, name: "whoosh" },
  { at: T.drawn + 0.3, name: "pop-small" },
  { at: T.church - 0.2, name: "pop-small" },
  { at: T.club - 0.2, name: "pop-small" },
  { at: T.college - 0.2, name: "pop-small" },
  { at: T.wires, name: "clock-tick" },
  { at: T.fortySeven, name: "ding" },
  { at: T.neighbour, name: "whoosh-soft" },
  { at: T.saidNo, name: "pop" },
  { at: T.failed + 0.4, name: "slam" },
  { at: T.years, name: "stone-grind" },
];
