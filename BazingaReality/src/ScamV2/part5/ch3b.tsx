// Story 11 · Part 5: Ch 3 step three (inside job, the teller, inoculation, FBI warning), SKIT 3 (the knitting teller), the
// stairs down, CHAPTER 4 "Fake the proof" — Phantom Hacker act one up to the edited bank page.
// From "Step three is where the stakes go up." (PART4_END) to "…a scammer at the keyboard." (PART5_END).
//  A  Part 4's staircase call, full screen (the join) → step 3 lights, "AN INSIDE JOB" → pull out to HQ (Trump at the
//     screen): Flow s04 bank counter (THE ONE PERSON LIKELY TO STOP YOU) → dive: the bank (her help = "proof") → out:
//     INOCULATION (shield flips) → FBI HQ photo (framed, credit) + "DON'T TELL ANYONE"
//  B  coral wipe → SKIT 3 at the bank, full screen (no Trump): five-dollar bills, the knitting teller, yarn antenna, pool
//  C  coral wipe → the stairs down: lied to your bank → harder to turn back → slide down to the laptop: PROOF
//  D  coral wipe → HQ desk: PAGE FOUR, tab 4 → FBI PSA (drawn) → a play in three acts → Flow s05 pop-up → phishing email
//     (framed, credit) → dive: the laptop at Ethan's kitchen table (remote access, the edited bank page, seeing is believing)
// Facts: review.md (corrupt-teller cover story = typical script; FBI "don't tell anyone"; Phantom Hacker IC3 PSA 29 Sept
// 2023, three phases; page-editing trick hedged as the narration does). Trump only at the HQ beats.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Speech, Svg, ThoughtCloud } from "../lib/bits";
import { Caller, Ethan, INK, PAL, Teller } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SCREEN, SPOT } from "../lib/hq";
import { ArchiveFrame, Bg, DD, Dive, FlowSlide, HQStage, Laptop, O, PhotoSlide, Pointer, Slide, Stamp, clamp01, lerp, pop, smooth, win } from "../lib/kit";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { BankBranch, Flat } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos, useSid } from "../lib/view";
import { at, endOf } from "../lib/words";
import { PART4_END, STEP, Staircase, stepTop } from "../part4/ch3";

const A0 = PART4_END;
export const T5 = {
  step3: at("Step three is where", A0),
  stakes: at("the stakes go up", A0),
  inside: at("an inside job", A0),
  branch: at("Someone at your own bank branch", A0),
  why: at("Why would a scammer say that", A0),
  teller: at("Because the real bank teller", A0),
  stop: at("likely to stop you", A0),
  trained: at("Tellers are trained", A0),
  ask: at("ask what's going on", A0),
  byWarning: at("By warning you about the teller", A0),
  help: at("turns her help into proof", A0),
  psych: at("Psychologists have a name", A0),
  inoc: at("Inoculation", A0),
  designed: at("It was designed", A0),
  other: at("turned the other way round", A0),
  fbiWarn: at("The FBI's warning about these calls", A0),
  victims: at("Victims are told", A0),
  anyone: endOf("what they're doing", A0),
  skit: at("Brain, the teller wants", A0),
  fives: at("five dollar bills", A0),
  dont: at("Don't tell her anything", A0),
  warned: at("warned us about her", A0),
  seventy: at("She's seventy years old", A0),
  knitting: at("knitting a sweater", A0),
  yarn: at("The yarn is an antenna", A0),
  pool: at("building a swimming pool", A0),
  money: at("Out of money", A0),
  go: at("Go", at("Out of money", A0)),
  skitEnd: endOf("Go", at("Out of money", A0)),
  lied: at("once you've lied to your own bank", A0),
  harder: at("turning back gets even harder", A0),
  admitting: at("Admitting it's a scam now", A0),
  youLied: at("admitting you lied", A0),
  emptied: at("emptied your account", A0),
  forNothing: at("for nothing", A0),
  pushes: at("nothing pushes you down the stairs", A0),
  proofShow: at("starts showing you proof", A0),
  ownScreen: at("On your own screen", A0),
  sept: at("In September 2023", A0),
  phantom: at("Phantom Hacker scam", A0),
  play: at("It plays out like a play", A0),
  helpers: at("three different fake helpers", A0),
  act1: at("Act one", A0),
  tech: at("Tech support", A0),
  popup: at("A scary pop-up", A0),
  message: at("Or you get a call or a message", A0),
  callNum: at("You call the number", A0),
  friendly: at("A friendly helper asks", A0),
  install: at("install a program", A0),
  control: at("see and control your screen", A0),
  realSw: at("That's real software", A0),
  helpDesks: at("Help desks use it", A0),
  stranger: at("now a stranger is driving", A0),
  login: at("log in to your bank", A0),
  researchers: at("Security researchers describe", A0),
  code: at("A web page is just code", A0),
  anyoneKb: at("anyone at the keyboard can change", A0),
  without: at("without touching the real account", A0),
  edits: at("edits the page in front of your eyes", A0),
  warning: at("A scary warning appears", A0),
  refund: at("Or a refund that's far too big", A0),
  looks: at("It looks like proof", A0),
  watching: at("You're watching it happen", A0),
  eyes: at("Your eyes have spent", A0),
  seeing: at("seeing is believing", A0),
  never: at("They've never met a web page", A0),
  keyboard: endOf("with a scammer at the keyboard", A0),
};
const T = T5;
export const PART5_END = (T.keyboard + at("Act two", A0)) / 2;

// ================================================================ A · the staircase, step 3 (continues Part 4's last frame)
const Stair3: React.FC<{ readonly now: number }> = ({ now }) => {
  const t3 = stepTop(3);
  const lit = smooth(ramp(now, T.step3, T.step3 + 0.3));
  const caller = smooth(ramp(now, T.step3 + 0.1, T.step3 + 0.6));
  return (
    <g>
      <Staircase now={now} call hideCallAt={T.step3} />
      {lit > 0.01 && <NeonLine d={`M ${t3.x - STEP.w + 6} ${t3.y + 6} L ${t3.x - 6} ${t3.y + 6}`} color={NEON.green} w={7} opacity={lit} />}
      <Chip x={t3.x - STEP.w / 2} y={t3.y - 34} t="STEP 3" p={pop(now, T.step3)} size={30} color={INK} fill={NEON.cyan} />
      {caller > 0.01 && caller < 1 && (
        <g opacity={caller}>
          <rect x={1280} y={100} width={520} height={320} rx={16} fill="#15367E" stroke="none" />
          <Caller x={1540} y={470} scale={0.85} n={0} facing={-1} expression="happy" leftArm={14} rightArm={40} />
          <Txt x={1540} y={140} t="“YOUR BANK”" size={28} color={NEON.white} />
        </g>
      )}
      <Speech x={1480} y={560} lines={["Someone at your branch", "is in on it."]} tx={1500} ty={446} p={pop(now, T.branch - 0.2)} size={32} />
      <Chip x={820} y={170} t="AN INSIDE JOB" p={pop(now, T.inside)} size={54} color={PAL.paper} fill={PAL.coral} />
      <Chip x={820} y={280} t="THE STAKES GO UP" p={pop(now, T.stakes)} size={38} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

const TellerSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s04-bank-counter.jpg" dim={0.15}>
    <Chip x={960} y={150} t="THE ONE PERSON LIKELY TO STOP YOU" p={pop(now, T.stop - 0.2)} size={52} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={880} t="TRAINED TO NOTICE BIG, UNUSUAL WITHDRAWALS" p={pop(now, T.trained + 0.3)} size={44} />
  </FlowSlide>
);

const Knitting: React.FC = () => (
  <g>
    <path d="M -46 -30 L 30 22 M 46 -30 L -30 22" stroke="#2A3267" strokeWidth={5} strokeLinecap="round" />
    <path d="M -36 -6 Q 0 -18 36 -6 L 32 34 Q 0 42 -32 34 Z" fill="#1C1338" {...O} strokeWidth={2} />
    <path d="M -28 6 L 28 6 M -28 18 L 28 18" stroke="#FF2E88" strokeWidth={3} />
  </g>
);

/** The bank, drawn (story + skit). `skit` adds Pink Brain and the knitting teller. */
const BankView: React.FC<{ readonly now: number; readonly skit?: boolean }> = ({ now, skit }) => {
  const tellerHelp = pop(now, T.ask - 0.1);
  const memory = pop(now, T.byWarning + 0.3);
  const proof = pop(now, T.help + 0.4);
  const bills = skit ? pop(now, T.fives) : 0;
  const yarn = skit ? pop(now, T.yarn) : 0;
  const pool = skit ? pop(now, T.pool) * (1 - smooth(ramp(now, T.skitEnd + 0.2, T.skitEnd + 0.5))) : 0;
  const poolCash = skit ? smooth(ramp(now, T.money, T.money + 0.6)) : 0;
  return (
    <g>
      <BankBranch
        back={<Teller x={1300} y={700} scale={1.25} facing={-1} expression={skit ? (now > T.yarn ? "neutral" : "happy") : "neutral"} hold={skit ? <Knitting /> : undefined} leftArm={skit ? undefined : 14} rightArm={skit ? undefined : now > T.ask ? 70 : 14} />}
      >
        {/* bill stacks on the counter (skit) */}
        {bills > 0.01 && (
          <g transform={`translate(960 540) scale(${Math.min(1.05, bills)})`}>
            {[0, 1, 2, 3].map((i) => (
              <g key={i} transform={`translate(${(i % 2) * 70 - 35} ${-Math.floor(i / 2) * 26})`}>
                <rect x={-30} y={-26} width={60} height={26} rx={3} fill="#153540" {...O} strokeWidth={1.8} />
                <Txt x={0} y={-6} t="$5" size={18} color={NEON.green} />
              </g>
            ))}
          </g>
        )}
        {/* the yarn ball on the counter with its "antenna" */}
        {skit && (
          <g transform="translate(1520 540)">
            <path d="M 0 -20 Q -60 -60 -170 -86" fill="none" stroke="#1C1338" strokeWidth={4} />
            <circle cx={0} cy={-20} r={22} fill="#1C1338" {...O} strokeWidth={2} />
            <path d="M -14 -30 Q 0 -14 14 -30 M -16 -16 Q 0 -2 16 -16" fill="none" stroke="#FF2E88" strokeWidth={2.4} />
            {yarn > 0.01 && (
              <g opacity={Math.min(1, yarn)}>
                <path d="M 0 -42 L 0 -110" stroke={INK} strokeWidth={4} />
                <circle cx={0} cy={-114} r={7} fill={PAL.coral} {...O} strokeWidth={2} />
                {[20, 36, 52].map((r, i) => (
                  <path key={r} d={`M ${-r * 0.8} ${-114 - r * 0.6} A ${r} ${r} 0 0 1 ${r * 0.8} ${-114 - r * 0.6}`} fill="none" stroke={PAL.blue} strokeWidth={3.5} opacity={0.5 + 0.5 * Math.abs(Math.sin(now * 5 + i))} />
                ))}
              </g>
            )}
          </g>
        )}
        {skit && (
          <PinkBrain
            x={330}
            y={860}
            scale={0.85}
            mood={now > T.go ? "panic" : now > T.yarn ? "smug" : now > T.dont ? "scared" : "neutral"}
            leftArm={now > T.dont && now < T.seventy ? 150 : 25}
            rightArm={now > T.warned && now < T.seventy ? 100 : now > T.go ? 110 : 30}
            look={0.6}
            sweat={now > T.dont}
          />
        )}
        <Ethan x={skit ? 640 : 560} y={860} scale={1.35} expression={skit ? (now > T.seventy ? "worried" : "neutral") : now > T.help ? "worried" : "neutral"} hold={skit ? undefined : <Phone x={0} y={0} s={1.2} glow />} leftArm={skit ? 14 : undefined} rightArm={skit ? 20 : undefined} />
      </BankBranch>
      {!skit && (
        <g>
          <Speech x={420} y={300} lines={["(the caller, earlier:)", "“The teller will try to stop you.”"]} tx={520} ty={420} p={memory} size={30} />
          <Speech x={1620} y={430} lines={["That's a lot of cash.", "Can we talk first."]} tx={1380} ty={330} p={tellerHelp} size={30} />
          <Stamp x={1560} y={640} t="“PROOF”" p={proof} size={58} color={PAL.coral} rot={-5} />
          <Chip x={960} y={980} t="HER HELP LOOKS LIKE PROOF OF THE STORY" p={pop(now, T.help + 0.9)} size={38} color={PAL.paper} fill={PAL.navy} />
        </g>
      )}
      {skit && (
        <ThoughtCloud x={300} y={300} from={{ x: 330, y: 590 }} p={pool}>
          <g transform="translate(300 318)">
            <path d="M -96 -30 L 96 -30 L 80 30 L -80 30 Z" fill="#163341" {...O} strokeWidth={2} />
            {poolCash > 0.01 &&
              [-60, -20, 20, 60, -40, 0, 40].map((x, i) => (
                <rect key={i} x={x - 16} y={-22 + (i > 3 ? 18 : 0)} width={32} height={16} rx={2} fill="#153540" stroke={INK} strokeWidth={1.4} opacity={poolCash} transform={`rotate(${(i % 3) * 8 - 8} ${x} -14)`} />
              ))}
            <path d="M 70 -30 L 70 -66 M 90 -30 L 90 -66 M 70 -54 L 90 -54 M 70 -42 L 90 -42" stroke="#7480A6" strokeWidth={4} />
          </g>
        </ThoughtCloud>
      )}
    </g>
  );
};
const BankStory: React.FC<{ readonly now: number }> = ({ now }) => <BankView now={now} />;

const InocSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const flip = smooth(ramp(now, T.other, T.other + 0.6));
  const arrows = smooth(ramp(now, T.designed, T.designed + 0.5));
  return (
    <g>
      <Bg c="#170C25" />
      <Txt x={960} y={190} t="INOCULATION" size={110} color={PAL.plum} />
      <g opacity={pop(now, T.psych + 1.2)}>
        <Txt x={960} y={270} t="a warning in advance about an argument you're about to hear" size={38} color={PAL.navy} />
      </g>
      {/* the person with the shield */}
      <Ethan x={560} y={940} scale={1.3} expression={flip > 0.5 ? "neutral" : "happy"} leftArm={14} rightArm={60} />
      <g transform="translate(700 700)">
        <path d="M 0 -150 Q 90 -120 100 -100 Q 100 40 0 110 Q -100 40 -100 -100 Q -90 -120 0 -150 Z" fill={flip > 0.5 ? PAL.coral : PAL.blue} {...O} strokeWidth={4} />
        <path d="M -40 -20 L -6 16 L 50 -50" fill="none" stroke={PAL.paper} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={1 - flip} />
        <path d="M -40 -40 L 40 40 M 40 -40 L -40 40" stroke={PAL.paper} strokeWidth={12} strokeLinecap="round" opacity={flip} />
      </g>
      {/* arrows bouncing off */}
      {arrows > 0.01 &&
        [0, 1, 2].map((i) => {
          const ph = ((now - T.designed) * 0.8 + i * 0.33) % 1;
          const x = 1600 - ph * 760;
          return (
            <g key={i} opacity={arrows * (ph < 0.9 ? 1 : (1 - ph) * 10)} transform={`translate(${Math.max(x, 830)} ${560 + i * 110})`}>
              <path d="M 0 0 L 120 0" stroke={flip > 0.5 ? PAL.blue : PAL.orange} strokeWidth={10} strokeLinecap="round" />
              <path d="M 0 0 L 26 -18 M 0 0 L 26 18" stroke={flip > 0.5 ? PAL.blue : PAL.orange} strokeWidth={10} strokeLinecap="round" />
            </g>
          );
        })}
      <g opacity={1 - flip}>
        <Chip x={1350} y={420} t="BAD PERSUASION" p={pop(now, T.designed + 0.4)} size={40} color={PAL.paper} fill={PAL.orange} />
        <Chip x={960} y={1010} t="DESIGNED TO HELP PEOPLE RESIST IT" p={pop(now, T.designed + 0.8)} size={40} />
      </g>
      <g opacity={flip}>
        <Chip x={1350} y={420} t="THE TELLER'S WARNING" p={1} size={40} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={1010} t="HERE: TURNED THE OTHER WAY ROUND" p={1} size={40} color={PAL.paper} fill={PAL.coral} />
      </g>
    </g>
  );
};

const FbiSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.fbiWarn} src="scam/archival/fbi-hq-dusk.jpg" name="FBI HEADQUARTERS, WASHINGTON" credit="photo: Sdkb · CC BY-SA 4.0" bg="#15367E">
    <Chip x={960} y={70} t="THE FBI'S WARNING ABOUT THESE CALLS" p={pop(now, T.fbiWarn + 0.4)} size={40} />
    <Chip x={960} y={720} t="VICTIMS ARE TOLD: DON'T TELL ANYONE" p={pop(now, T.victims + 0.3)} size={52} color={PAL.paper} fill={PAL.coral} />
  </PhotoSlide>
);

// ================================================================ C · the stairs down
const SD = { x0: 200, y0: 420, w: 165, h: 58 } as const;
const sdStep = (k: number) => {
  const x = SD.x0 + SD.w * (k - 0.5);
  const j = Math.max(0, Math.min(10, Math.floor((x - SD.x0) / SD.w) + 1));
  return { x, y: SD.y0 + SD.h * j };
};
const CashBag: React.FC = () => (
  <g>
    <path d="M -34 -10 Q -40 34 0 38 Q 40 34 34 -10 Q 20 -24 0 -24 Q -20 -24 -34 -10 Z" fill="#0E3B32" {...O} strokeWidth={2} />
    <path d="M -12 -24 L -18 -38 L 18 -38 L 12 -24" fill="#0E3B32" {...O} strokeWidth={2} />
    <NeonLine d="M -34 -10 Q -40 34 0 38 Q 40 34 34 -10 Q 20 -24 0 -24 Q -20 -24 -34 -10 Z" color={NEON.green} w={2.4} />
    <Txt x={0} y={22} t="$" size={34} color={NEON.green} />
  </g>
);
const StairsDown: React.FC<{ readonly now: number }> = ({ now }) => {
  const sid = useSid();
  const k = now < T.pushes ? lerp(1, 4, smooth(ramp(now, T.lied + 0.3, T.harder + 1.6))) : lerp(4, 8.2, smooth(ramp(now, T.pushes + 0.6, T.proofShow + 0.6)));
  const moving = (now > T.lied + 0.3 && now < T.harder + 1.6) || (now > T.pushes + 0.6 && now < T.proofShow + 0.6);
  const e = sdStep(k);
  const glow = smooth(ramp(now, T.proofShow - 0.3, T.proofShow + 0.3));
  const admit = (t: number) => pop(now, t) * (1 - smooth(ramp(now, T.pushes, T.pushes + 0.4)));
  return (
    <g>
      <defs>
        <linearGradient id={`sd${sid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0.3" stopColor="#140D27" />
          <stop offset="1" stopColor="#363E54" />
        </linearGradient>
      </defs>
      <rect x={-40} y={-40} width={2000} height={1160} fill={`url(#sd${sid})`} stroke="none" />
      <rect x={-40} y={SD.y0} width={SD.x0 + 40} height={800} fill="#1F153E" {...O} />
      {Array.from({ length: 10 }, (_, i) => {
        const x = SD.x0 + SD.w * i;
        const y = SD.y0 + SD.h * (i + 1);
        return <rect key={i} x={x} y={y} width={SD.w * 2 + 500} height={900} fill={i < 3 ? "#1F153E" : `rgba(70,60,150,${0.3 + 0.04 * i})`} {...O} />;
      })}
      <NeonLine d={`M -40 ${SD.y0} ` + Array.from({ length: 10 }, (_, i) => `L ${SD.x0 + SD.w * i} ${SD.y0 + SD.h * i} L ${SD.x0 + SD.w * i} ${SD.y0 + SD.h * (i + 1)}`).join(" ") + ` L 1960 ${SD.y0 + SD.h * 10}`} color={NEON.cyan} w={3} glow={0.8} />
      {/* the laptop at the bottom: the "proof" */}
      <g>
        <Laptop x={1560} y={SD.y0 + SD.h * 10 - 48 - 130} w={210} h={130} glow={glow > 0.01 ? NEON.cyan : undefined}>
          <rect x={0} y={0} width={210} height={130} fill={glow > 0.5 ? "#160F2C" : "#0E1A29"} stroke="none" />
          <g opacity={glow}>
            <Txt x={105} y={78} t="PROOF" size={40} color={PAL.coral} />
          </g>
        </Laptop>
      </g>
      <Ethan x={e.x} y={e.y} scale={1.0} walkPhase={moving ? now * 9 : undefined} expression={now > T.youLied ? "worried" : "neutral"} hold={<CashBag />} sweat={now > T.pushes ? 2 : 0} />
      <Chip x={1380} y={150} t="TURNING BACK GETS HARDER" p={pop(now, T.harder) * (1 - smooth(ramp(now, T.pushes, T.pushes + 0.4)))} size={40} color={PAL.paper} fill={PAL.navy} />
      <Chip x={1380} y={250} t="ADMIT YOU LIED" p={admit(T.youLied)} size={36} />
      <Chip x={1380} y={335} t="EMPTIED YOUR ACCOUNT" p={admit(T.emptied)} size={36} />
      <Chip x={1380} y={420} t="FOR NOTHING" p={admit(T.forNothing)} size={36} color={PAL.paper} fill={PAL.coral} />
      <Chip x={1280} y={160} t="FAKE PROOF PUSHES YOU DOWN FASTER" p={pop(now, T.proofShow)} size={38} color={PAL.paper} fill={PAL.coral} />
      <Chip x={1280} y={255} t="ON YOUR OWN SCREEN" p={pop(now, T.ownScreen)} size={38} />
    </g>
  );
};

// ================================================================ D · Chapter 4 at HQ: PSA, three acts, the laptop
const PsaSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0C1725" />
    <g transform="rotate(-1.5 960 520)">
      <rect x={510} y={110} width={900} height={820} rx={10} fill="#0B0E1C" {...O} strokeWidth={3} />
      <rect x={510} y={110} width={900} height={110} rx={10} fill={NEON.panel2} {...O} strokeWidth={3} />
      <NeonLine d={rectPath(510, 110, 900, 820, 10)} color={NEON.blue} w={3.6} />
      <Txt x={960} y={182} t="FBI · PUBLIC SERVICE ANNOUNCEMENT" size={40} color={NEON.cyan} />
      <Txt x={960} y={290} t="29 SEPTEMBER 2023" size={40} color={NEON.text2} />
      <g opacity={pop(now, T.phantom - 0.2)}>
        <Txt x={960} y={420} t="“PHANTOM HACKER”" size={80} color={PAL.coral} />
        <Txt x={960} y={490} t="SCAMS" size={60} color={PAL.coral} />
      </g>
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M 590 ${590 + i * 50} L ${i % 3 === 2 ? 1150 : 1330} ${590 + i * 50}`} stroke="#2C3870" strokeWidth={10} strokeLinecap="round" />
      ))}
    </g>
    <Txt x={1880} y={1050} t="(drawn summary of the FBI IC3 warning)" size={24} color={NEON.text2} anchor="end" />
  </g>
);

const LaptopIcon: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-70} y={-60} width={140} height={90} rx={8} fill="#262E4E" {...O} />
    <rect x={-60} y={-50} width={120} height={70} rx={4} fill="#163341" stroke="none" />
    <path d="M -84 30 L 84 30 L 96 46 L -96 46 Z" fill="#7480A6" {...O} />
  </g>
);
const BankIcon: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 -30 L 0 -80 L 90 -30 Z" fill={PAL.sand} {...O} />
    {[-60, -20, 20, 60].map((x) => (
      <rect key={x} x={x - 9} y={-26} width={18} height={60} fill="#0B0E1C" {...O} />
    ))}
    <rect x={-96} y={34} width={192} height={16} fill={PAL.sand} {...O} />
  </g>
);
const GovIcon: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -50 -40 Q 0 -110 50 -40 Z" fill="#101F31" {...O} />
    <rect x={-80} y={-40} width={160} height={14} fill="#10162B" {...O} />
    {[-60, -30, 0, 30, 60].map((x) => (
      <rect key={x} x={x - 7} y={-26} width={14} height={58} fill="#0B0E1C" {...O} />
    ))}
    <rect x={-90} y={32} width={180} height={16} fill="#10162B" {...O} />
  </g>
);
export const ACTS = [
  { n: "ACT 1", t: "TECH SUPPORT", I: LaptopIcon },
  { n: "ACT 2", t: "“YOUR BANK”", I: BankIcon },
  { n: "ACT 3", t: "“THE GOVERNMENT”", I: GovIcon },
] as const;
/** The Phantom Hacker as a play in three acts (slide). `active` 0 = none lit, 1–3 = that act in the spotlight. */
export const ThreeActs: React.FC<{ readonly now: number; readonly appear: number; readonly helpers: number; readonly active: number; readonly done?: number }> = ({ now, appear, helpers, active, done = 0 }) => (
  <g>
    <Bg c="#1E1240" />
    {/* curtains */}
    <path d="M -40 -40 L 260 -40 Q 220 400 300 1120 L -40 1120 Z" fill="#5A1530" {...O} strokeWidth={3} />
    <path d="M 1960 -40 L 1660 -40 Q 1700 400 1620 1120 L 1960 1120 Z" fill="#5A1530" {...O} strokeWidth={3} />
    <path d="M -40 -40 L 1960 -40 L 1960 70 Q 960 130 -40 70 Z" fill="#5A1530" {...O} strokeWidth={3} />
    <NeonLine d="M 260 -40 Q 220 400 300 1120" color={NEON.red} w={3} glow={0.8} />
    <NeonLine d="M 1660 -40 Q 1700 400 1620 1120" color={NEON.red} w={3} glow={0.8} />
    <NeonLine d="M -40 70 Q 960 130 1960 70" color={NEON.red} w={3} glow={0.8} />
    <rect x={-40} y={890} width={2000} height={240} fill="#2A1238" {...O} strokeWidth={3} />
    <NeonLine d="M -40 890 L 1960 890" color={NEON.pink} w={3.4} />
    <Txt x={960} y={170} t="THE PHANTOM HACKER · A PLAY IN 3 ACTS" size={52} color={NEON.white} />
    {ACTS.map((a, i) => {
      const x = 560 + i * 400;
      const p = pop(now, appear + i * 0.25);
      if (p <= 0.01) return null;
      const lit = active === i + 1;
      const dim = active > 0 && !lit ? 0.45 : 0;
      const I = a.I;
      return (
        <g key={a.n}>
          {lit && <path d={`M ${x - 40} 0 L ${x + 40} 0 L ${x + 210} 900 L ${x - 210} 900 Z`} fill={NEON.cyan} opacity={0.14} stroke="none" />}
          <g transform={`translate(${x} 500) scale(${Math.min(1.05, p)})`}>
            <rect x={-170} y={-230} width={340} height={360} rx={22} fill="#100B21" {...O} strokeWidth={3} />
            <NeonLine d={rectPath(-170, -230, 340, 360, 22)} color={lit ? NEON.cyan : NEON.purple} w={3} draw={Math.min(1, p * 1.15)} />
            <Txt x={0} y={-178} t={a.n} size={40} color={PAL.coral} />
            <g transform="translate(0 -70)">
              <I s={1} />
            </g>
            <Txt x={0} y={70} t={a.t} size={a.t.length > 14 ? 30 : 36} color={PAL.navy} />
            {done >= i + 1 && <path d="M -60 100 L -20 120 L 60 80" fill="none" stroke={PAL.blue} strokeWidth={0} />}
          </g>
          {pop(now, helpers + i * 0.25) > 0.01 && <Caller x={x} y={890} scale={0.62} n={i} facing={1} expression="happy" leftArm={14} rightArm={30} opacity={Math.min(1, pop(now, helpers + i * 0.25))} />}
          {dim > 0 && <rect x={x - 200} y={250} width={400} height={650} fill="#1E1240" opacity={dim} stroke="none" />}
        </g>
      );
    })}
  </g>
);
const ActsSlide: React.FC<{ readonly now: number }> = ({ now }) => <ThreeActs now={now} appear={T.play + 0.6} helpers={T.helpers} active={now >= T.act1 ? 1 : 0} />;

const PopupSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s05-laptop-warning.jpg" dim={0.1}>
    <Chip x={480} y={140} t="A SCARY POP-UP" p={pop(now, T.popup + 0.2)} size={52} color={PAL.paper} fill={PAL.coral} />
  </FlowSlide>
);
const PhishSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.message} src="scam/archival/phishing-bank.png" name="A PHISHING EMAIL (TEXTBOOK EXAMPLE)" credit="Andrew Levine · public domain" bg="#0D1B28" w={760} h={565} cy={430} fit="meet">
    <Chip x={960} y={70} t="OR A CALL · OR A MESSAGE" p={pop(now, T.message + 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />
  </PhotoSlide>
);

// ---- the laptop at Ethan's kitchen table (full screen inside the dive; continues into Part 6)
const LT = { x: 1420, y: 400, w: 300, h: 192 } as const; // base bottom = y + h + 48 = 640… sits on the table top (688) via a stand
export const LAPTOP_KEYS: readonly CamKey[] = [
  [0, 1.0, 960, 540],
  [T.friendly, 1.0, 960, 540],
  [T.install + 0.4, 1.4, 1230, 520],
  [T.researchers, 1.4, 1230, 520],
  [T.code - 0.2, 2.0, 1440, LT.y + LT.h / 2],
  [T.watching + 0.3, 2.0, 1440, LT.y + LT.h / 2],
  [T.eyes + 0.4, 1.4, 1230, 520],
  [T.never + 0.2, 1.4, 1230, 520],
  [T.never + 1.6, 1.0, 960, 540],
];

const page = (now: number) => {
  const edited = smooth(ramp(now, T.edits + 0.4, T.edits + 1.4));
  const warn = pop(now, T.warning);
  const refund = pop(now, T.refund);
  return { edited, warn, refund };
};

const LaptopScreen: React.FC<{ readonly now: number }> = ({ now }) => {
  const W = LT.w;
  const H = LT.h;
  const popup = now < T.install;
  const installing = now >= T.install && now < T.login;
  const bank = now >= T.login;
  const prog = clamp01((now - T.install) / 3.5);
  const code = smooth(ramp(now, T.code, T.code + 0.6));
  const { edited, warn, refund } = page(now);
  // the cursor drives itself from "a stranger is driving"
  const drive = now >= T.stranger;
  const cx = drive ? 150 + 90 * Math.sin((now - T.stranger) * 1.3) : 230;
  const cy = drive ? 110 + 40 * Math.sin((now - T.stranger) * 2.1) : 150;
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#0D1A28" stroke="none" />
      {popup && (
        <g>
          <rect x={30} y={30} width={240} height={130} rx={8} fill="#0B0E1C" stroke={PAL.coral} strokeWidth={4} />
          <rect x={30} y={30} width={240} height={30} rx={8} fill={PAL.coral} stroke="none" />
          <Txt x={150} y={52} t="WARNING" size={18} color={PAL.paper} />
          <Txt x={150} y={92} t="Your computer may be" size={16} />
          <Txt x={150} y={114} t="at risk. Call support." size={16} />
          <rect x={95} y={126} width={110} height={24} rx={6} fill={PAL.coral} stroke="none" />
          <Txt x={150} y={144} t="CALL NOW" size={14} color={PAL.paper} />
        </g>
      )}
      {installing && (
        <g>
          <rect x={40} y={50} width={220} height={100} rx={8} fill="#0B0E1C" {...O} strokeWidth={1.6} />
          <Txt x={150} y={80} t="Remote access tool" size={17} />
          <rect x={60} y={100} width={180} height={16} rx={6} fill="#0F1427" stroke="none" />
          <rect x={60} y={100} width={180 * prog} height={16} rx={6} fill={PAL.blue} stroke="none" />
          <Txt x={150} y={138} t={prog < 1 ? "installing…" : "connected"} size={14} color={NEON.text2} />
        </g>
      )}
      {bank && (
        <g>
          <rect x={0} y={0} width={W} height={30} fill={NEON.panel2} stroke="none" />
          <Txt x={W / 2} y={21} t="YOUR BANK · ACCOUNTS" size={15} color={NEON.cyan} />
          {warn > 0.01 && (
            <g opacity={Math.min(1, warn)}>
              <rect x={10} y={38} width={W - 20} height={30} rx={5} fill={PAL.coral} stroke="none" />
              <Txt x={W / 2} y={59} t="UNAUTHORISED ACCESS DETECTED" size={14} color={PAL.paper} />
            </g>
          )}
          <Txt x={20} y={98} t="Checking" size={17} anchor="start" />
          <Txt x={W - 20} y={98} t={edited < 0.5 ? "$4,210.55" : "$41,210.55"} size={17} anchor="end" color={edited < 0.5 ? INK : PAL.coral} />
          <Txt x={20} y={128} t="Savings" size={17} anchor="start" />
          <Txt x={W - 20} y={128} t="$18,900.00" size={17} anchor="end" />
          {refund > 0.01 && (
            <g opacity={Math.min(1, refund)}>
              <rect x={10} y={142} width={W - 20} height={34} rx={6} fill="#140D27" stroke={PAL.orange} strokeWidth={2.4} />
              <Txt x={20} y={165} t="Refund received" size={15} anchor="start" />
              <Txt x={W - 20} y={165} t="+$40,000.00" size={16} anchor="end" color={PAL.orange} />
            </g>
          )}
          {/* the page as code */}
          {code > 0.01 && (
            <g opacity={code * (1 - smooth(ramp(now, T.looks - 0.2, T.looks + 0.3)))}>
              <rect x={150} y={36} width={W - 156} height={H - 42} rx={6} fill="#15367E" stroke="none" />
              <text x={160} y={62} fontFamily="Consolas, monospace" fontSize={12} fill="#9FE8C8" stroke="none">
                {"<p>Checking:"}
              </text>
              <text x={160} y={82} fontFamily="Consolas, monospace" fontSize={12} fill="#FFFFFF" stroke="none">
                {edited < 0.5 ? "  $4,210.55</p>" : "  $41,210.55</p>"}
              </text>
              {edited > 0.01 && edited < 1 && <rect x={192} y={70} width={6} height={14} fill="#FFFFFF" stroke="none" opacity={Math.floor(now * 4) % 2} />}
              <text x={160} y={106} fontFamily="Consolas, monospace" fontSize={12} fill="#9FE8C8" stroke="none">
                {"<p>Savings:"}
              </text>
              <text x={160} y={126} fontFamily="Consolas, monospace" fontSize={12} fill="#FFFFFF" stroke="none">
                {"  $18,900.00</p>"}
              </text>
              <text x={160} y={156} fontFamily="Consolas, monospace" fontSize={11} fill="#AAB4CC" stroke="none">
                {"<!-- edit = only this screen -->"}
              </text>
            </g>
          )}
        </g>
      )}
      <Pointer x={cx} y={cy} s={0.7} />
      {drive && (
        <g transform={`translate(${cx + 22} ${cy + 30}) scale(0.32)`}>
          <circle cx={0} cy={0} r={34} fill="#2A3357" {...O} />
          <path d="M -24 -4 Q -24 -34 0 -34 Q 24 -34 24 -4" fill="none" stroke={PAL.paper} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/** Ethan at the kitchen table with the laptop + the "tech support" caller in a picture-in-picture (screen space). */
export const LaptopRoom: React.FC<{ readonly now: number; readonly keys?: readonly CamKey[]; readonly pip?: number }> = ({ now, keys = LAPTOP_KEYS, pip }) => {
  const pipIn = pip ?? win(now, T.callNum + 0.6, T.code - 0.6, 0.4, 0.4) + win(now, T.never, 1e9, 0.4, 0.4);
  const typing = now > T.never;
  const lit = now > T.edits - 0.3;
  return (
    <g>
      <SafeShot now={now} keys={keys} worldW={1920}>
        <Flat dusk>
          {/* a laptop stand so the screen sits at eye level on the kitchen table */}
          <rect x={LT.x + LT.w / 2 - 60} y={LT.y + LT.h + 48} width={120} height={688 - (LT.y + LT.h + 48)} fill="#5A668C" {...O} strokeWidth={2} />
          <Laptop x={LT.x} y={LT.y} w={LT.w} h={LT.h} glow={lit ? NEON.cyan : "#0F222D"}>
            <LaptopScreen now={now} />
          </Laptop>
          <Ethan x={1180} y={860} scale={1.25} sitting facing={1} expression={now > T.warning ? "worried" : "neutral"} hold={<Phone x={0} y={0} s={1.1} glow />} sweat={now > T.refund ? 1 : 0} />
        </Flat>
      </SafeShot>
      {/* picture-in-picture: the voice on the phone */}
      {pipIn > 0.01 && (
        <g opacity={Math.min(1, pipIn)}>
          <rect x={70} y={150} width={460} height={310} rx={20} fill="#15367E" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(70, 150, 460, 310, 20)} color={NEON.blue} w={3} />
          <rect x={86} y={166} width={428} height={278} rx={12} fill="#15367E" stroke="none" />
          <Caller x={300} y={520} scale={0.8} n={0} facing={1} expression={typing ? "smug" : "happy"} leftArm={typing ? 60 : 14} rightArm={typing ? 60 : 40} />
          {typing && <rect x={200} y={404} width={200} height={34} rx={6} fill="#7480A6" {...O} strokeWidth={2} />}
          <rect x={86} y={166} width={428} height={44} rx={12} fill="#15367E" opacity={0.85} stroke="none" />
          <Txt x={300} y={198} t={typing ? "AT THE KEYBOARD" : "“TECH SUPPORT”"} size={26} color={NEON.white} />
        </g>
      )}
    </g>
  );
};
export const LaptopSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const zoomed = now > T.code - 0.2 && now < T.eyes + 0.4;
  return (
    <g>
      <LaptopRoom now={now} />
      <Chip x={1240} y={130} t="REMOTE ACCESS" p={pop(now, T.install + 0.4) * (1 - smooth(ramp(now, T.realSw - 0.2, T.realSw + 0.1)))} size={40} color={PAL.paper} fill={PAL.navy} />
      <Chip x={1240} y={130} t="REAL SOFTWARE · HELP DESKS USE IT EVERY DAY" p={pop(now, T.realSw) * (1 - smooth(ramp(now, T.stranger - 0.2, T.stranger + 0.1)))} size={38} />
      <Chip x={1240} y={130} t="NOW A STRANGER IS DRIVING" p={pop(now, T.stranger) * (1 - smooth(ramp(now, T.login - 0.2, T.login + 0.1)))} size={40} color={PAL.paper} fill={PAL.coral} />
      <Chip x={1240} y={130} t="“JUST LOG IN TO CHECK”" p={pop(now, T.login + 0.2) * (1 - smooth(ramp(now, T.code - 0.6, T.code - 0.3)))} size={40} />
      {/* while zoomed into the page */}
      <g opacity={zoomed ? 1 : 0}>
        <Chip x={960} y={90} t="A WEB PAGE IS JUST CODE YOUR BROWSER DRAWS" p={pop(now, T.code + 0.3) * (1 - smooth(ramp(now, T.edits - 0.2, T.edits + 0.1)))} size={38} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1200} y={1000} t="THE REAL ACCOUNT: UNTOUCHED" p={pop(now, T.without) * (1 - smooth(ramp(now, T.looks - 0.2, T.looks + 0.1)))} size={38} color={PAL.paper} fill={PAL.blue} />
        <Chip x={960} y={90} t="EDITED IN FRONT OF YOUR EYES" p={pop(now, T.edits) * (1 - smooth(ramp(now, T.warning - 0.2, T.warning + 0.1)))} size={40} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1200} y={1000} t="IT LOOKS LIKE PROOF" p={pop(now, T.looks) * (1 - smooth(ramp(now, T.watching + 0.1, T.watching + 0.4)))} size={44} color={PAL.paper} fill={PAL.coral} />
      </g>
      <Chip x={1240} y={130} t="SEEING IS BELIEVING…" p={pop(now, T.seeing) * (1 - smooth(ramp(now, T.never + 1.0, T.never + 1.3)))} size={44} />
      <Chip x={1240} y={130} t="…UNTIL A SCAMMER IS AT THE KEYBOARD" p={pop(now, T.never + 1.3)} size={38} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

// ================================================================ scenes
export const WIDE: CamKey = [0, 1.2, 2300, 480];
const HQ_A_KEYS: readonly CamKey[] = [WIDE];
const DIVES_A: readonly Dive[] = [
  { in: -1e9, out: T.why - 0.5 },
  { in: T.byWarning - 0.3, out: T.psych - 0.2 },
];
const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: Stair3 },
  { at: T.teller, C: TellerSlide },
  { at: T.byWarning - 0.6, C: BankStory },
  { at: T.psych + 1.1, C: InocSlide },
  { at: T.fbiWarn, C: FbiSlide },
];
const FILL_SK = { at: T.anyone + 0.05, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_SD = { at: T.lied - 0.7, dur: 0.5 };
const REV_SD = { at: FILL_SD.at + FILL_SD.dur, dur: 0.6 };
const FILL_HQ = { at: T.sept - 0.7, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };

// ---- shooting stars (v2 round 3 rules): the HQ screen between the dives, the bank's glass in the skit, the laptop at
// the foot of the stairs, the binder, the HQ screen again. None during the dives or on pop-ups.
export const P5A_STARS = sparkPlan([
  [DIVES_A[0].out + DD, DIVES_A[1].in, "hqscreen"],
  [DIVES_A[1].out + DD, FILL_SK.at, "hqscreen"],
]);
export const P5B_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_SD.at, "bankcounter"]]);
export const P5C_STARS = sparkPlan([[REV_SD.at + REV_SD.dur, FILL_HQ.at, "laptop"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={HQ_A_KEYS} slides={SLIDES_A} dives={DIVES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={3} lit={0.5} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.victims ? "worried" : now > T.inoc ? "thinking" : "happy"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P5A_STARS}>
        <Svg>{now < FILL_SK.at ? hq : <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SkitBank: React.FC<{ readonly now: number }> = ({ now }) => <BankView now={now} skit />;
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitBank now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={960} y={500} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_SD.at) body = skit;
  else body = <MatchFill now={now} start={FILL_SD.at} dur={FILL_SD.dur} x={640} y={500} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#0F242C" }}>
      <SparkPlan now={now} wins={P5B_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · THE KNITTING TELLER" pop={win(now, T.skit - 0.2, T.seventy, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const v = <StairsDown now={now} />;
  let body: React.ReactNode;
  if (now < REV_SD.at + REV_SD.dur) body = <MatchFill now={now} start={REV_SD.at} dur={REV_SD.dur} x={500} y={400} r0={30} color={PAL.coral} mode="reveal" to={v} />;
  else if (now < FILL_HQ.at) body = v;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1765} y={850} r0={30} color={PAL.coral} from={v} />;
  return (
    <AbsoluteFill style={{ background: "#140D27" }}>
      <SparkPlan now={now} wins={P5C_STARS}>
        <Svg>{body}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const DESK: CamKey = [0, 1.3, 900, 560];
const HQ_D_KEYS: readonly CamKey[] = [
  [REV_HQ.at, DESK[1], DESK[2], DESK[3]],
  [T.phantom - 0.4, DESK[1], DESK[2], DESK[3]],
  [T.phantom + 1.1, WIDE[1], WIDE[2], WIDE[3]],
];
const DIVES_D: readonly Dive[] = [{ in: T.callNum - 0.3, out: 1e9 }];
const SLIDES_D: readonly Slide[] = [
  { at: -1e9, C: PsaSlide },
  { at: T.play, C: ActsSlide },
  { at: T.popup, C: PopupSlide },
  { at: T.message, C: PhishSlide },
  { at: T.callNum - 0.7, C: LaptopSlide },
];
export const P5D_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, T.phantom - 0.4, "binder"],
  [T.phantom + 1.1, DIVES_D[0].in, "hqscreen"],
]);

const SceneD: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tr = smooth(ramp(now, T.phantom - 0.4, T.phantom + 1.0));
  const hx = lerp(SPOT.desk, SPOT.screen, tr);
  const hq = (
    <HQStage now={now} keys={HQ_D_KEYS} slides={SLIDES_D} dives={DIVES_D}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={4} lit={0.5 + 0.5 * Math.sin(now * 5)} />
      <Chip x={BINDER.x} y={300} t="FAKE THE PROOF" p={pop(now, T.sept + 0.6) * (1 - smooth(ramp(now, T.phantom - 0.4, T.phantom)))} size={50} color={PAL.paper} fill={PAL.coral} />
      <HostLive now={now} x={hx} y={HQ_FEET} scale={0.7} facing={tr < 0.15 ? -1 : 1} mood={now > T.popup ? "worried" : "happy"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  let body: React.ReactNode = hq;
  if (now < REV_HQ.at + REV_HQ.dur) {
    const b = screenPos(HQ_D_KEYS, now, BINDER.x, BINDER.y - 70, 3200);
    body = <MatchFill now={now} start={REV_HQ.at} dur={REV_HQ.dur} x={b.x} y={b.y} r0={30} color={PAL.coral} mode="reveal" to={hq} />;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P5D_STARS}>
        <Svg>
          {body}
          <EraBadge text="PAGE FOUR · FAKE THE PROOF" pop={win(now, T.sept + 0.2, T.play, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH3B_SCENES: SceneDef[] = [
  { from: PART4_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_SD.at, C: SceneB },
  { from: REV_SD.at, to: REV_HQ.at, C: SceneC },
  { from: REV_HQ.at, to: PART5_END, C: SceneD },
];

// unused-import guard for the screen rect type (kept for readers: dives use SCREEN via HQStage)
void SCREEN;
void DD;
void ArchiveFrame;

export const CH3B_SFX: SfxCue[] = [
  { at: T.step3, name: "click" },
  { at: T.inside, name: "pop" },
  { at: T.branch - 0.2, name: "pop-small" },
  { at: T.stakes, name: "pop-small" },
  { at: DIVES_A[0].out, name: "whoosh-soft" },
  { at: T.teller - 0.4, name: "swipe" },
  { at: T.stop - 0.2, name: "pop" },
  { at: T.trained + 0.3, name: "pop-small" },
  { at: DIVES_A[1].in, name: "whoosh" },
  { at: T.byWarning + 0.3, name: "pop-small" },
  { at: T.ask - 0.1, name: "pop-small" },
  { at: T.help + 0.4, name: "slam" },
  { at: T.help + 0.9, name: "pop-small" },
  { at: DIVES_A[1].out, name: "whoosh-soft" },
  { at: T.psych + 0.7, name: "swipe" },
  { at: T.inoc, name: "ding" },
  { at: T.designed + 0.4, name: "pop" },
  { at: T.designed + 0.8, name: "pop-small" },
  { at: T.other, name: "swipe" },
  { at: T.fbiWarn - 0.4, name: "camera-shutter" },
  { at: T.fbiWarn + 0.4, name: "pop-small" },
  { at: T.victims + 0.3, name: "pop" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.fives, name: "pop" },
  { at: T.dont, name: "pop-small" },
  { at: T.knitting, name: "click" },
  { at: T.yarn, name: "sparkle-twinkle" },
  { at: T.pool, name: "pop" },
  { at: T.money, name: "pop-small" },
  { at: T.go, name: "whoosh-soft" },
  { at: FILL_SD.at, name: "whoosh" },
  { at: T.harder, name: "pop-small" },
  { at: T.youLied, name: "pop-small" },
  { at: T.emptied, name: "pop-small" },
  { at: T.forNothing, name: "pop" },
  { at: T.pushes + 0.6, name: "whoosh" },
  { at: T.proofShow, name: "ding" },
  { at: T.ownScreen, name: "pop-small" },
  { at: FILL_HQ.at, name: "swipe" },
  { at: T.sept + 0.6, name: "pop" },
  { at: T.phantom - 0.2, name: "pop" },
  { at: T.play - 0.4, name: "swipe" },
  { at: T.play + 0.6, name: "pop-small" },
  { at: T.helpers, name: "pop-small" },
  { at: T.act1, name: "click" },
  { at: T.popup - 0.4, name: "swipe" },
  { at: T.popup + 0.2, name: "pop" },
  { at: T.message - 0.4, name: "swipe" },
  { at: T.message + 0.3, name: "pop-small" },
  { at: DIVES_D[0].in, name: "whoosh" },
  { at: T.install + 0.4, name: "pop-small" },
  { at: T.realSw, name: "pop-small" },
  { at: T.stranger, name: "click" },
  { at: T.login + 0.2, name: "pop-small" },
  { at: T.code - 0.2, name: "whoosh-soft" },
  { at: T.code + 0.3, name: "pop-small" },
  { at: T.without, name: "pop-small" },
  { at: T.edits, name: "click" },
  { at: T.edits + 0.6, name: "click" },
  { at: T.warning, name: "pop" },
  { at: T.refund, name: "ding" },
  { at: T.looks, name: "pop" },
  { at: T.eyes + 0.4, name: "whoosh-soft" },
  { at: T.seeing, name: "pop-small" },
  { at: T.never + 1.3, name: "pop-small" },
];
