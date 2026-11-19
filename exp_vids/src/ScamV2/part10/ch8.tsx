// Story 11 · Part 10: the Arup deepfake video call (Hong Kong, Jan 2024, HK$200 M ≈ US$25 M), Greig's line, SKIT 7 (couch
// Brain vs screen Brain), the "fake everything" recap, then CHAPTER 8 "Three rules that close the book": the blockchain
// trail, ≈ $8 M recovered in the Heartland case, Interpol's 2024 operation, "before it leaves", the alarm, three rules.
// From "And then there's one video call…" (PART9_END) to "…Three rules." (PART10_END).
//  A  HQ (Part 9's last frame): Hong Kong skyline photo (framed) → Arup case card → a video conference photo (framed, "not
//     the Arup call") → Flow s10 → dive: the Hong Kong office (the call, faces glitch, 15 transfers / 5 accounts, checked
//     with head office) → out: Greig's quote (systems intact; it worked on people)
//  B  coral wipe → SKIT 7 in the flat, full screen (no Trump)
//  C  coral wipe → HQ: FAKE ×4 → an ordinary brain → desk: PAGE EIGHT, tab 8 → back: the ledger trail → ≈ $8 M recovered →
//     Interpol 2024 → after vs before → the alarm (Loewenstein) → decide now, while calm → three cards
// Facts: review.md (Arup: WEF/Greig quote, CNN/SCMP numbers; Heartland ≈ $8 M recovered, court-ordered to investors;
// Interpol HAECHI V 2024: ≈ 5,500 arrests, > $400 M seized, 40+ countries).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Svg } from "../lib/bits";
import { Employee, Ethan, INK, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SPOT } from "../lib/hq";
import { Bg, DD, Dive, FlowSlide, HQStage, NumberCard, O, PhotoSlide, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { Flat, HKOffice } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";
import { DESK, WIDE } from "../part5/ch3b";
import { Tick } from "../part7/ch5";
import { PART9_END, SLIDES_P9 } from "../part9/ch7";

const A0 = PART9_END;
export const T10 = {
  oneCall: at("And then there's one video call", A0),
  cost: at("cost a company about twenty-five million", A0),
  jan2024: at("In January 2024, an employee", A0),
  arup: at("of Arup, the British engineering firm", A0),
  message: at("got a message that seemed to come", A0),
  confidential: at("about a confidential deal", A0),
  videoCall: at("Then came a video call", A0),
  onScreen: at("On screen were the finance chief", A0),
  lookedRight: at("They looked right", A0),
  soundedRight: at("They sounded right", A0),
  notReal: at("They weren't real", A0),
  deepfakes: at("They were deepfakes", A0),
  following: at("Following instructions from the call", A0),
  fifteen: at("made fifteen transfers", A0),
  five: at("to five bank accounts", A0),
  hk200: at("Two hundred million Hong Kong dollars", A0),
  us25: at("About twenty-five million US dollars", A0),
  truth: at("The truth only came out later", A0),
  checked: at("when the employee checked with the company's head office", A0),
  greig: at("Arup's chief information officer", A0),
  tese: at("technology-enhanced social engineering", A0),
  noSystems: at("None of the company's systems were broken into", A0),
  people: at("It worked on people, not computers", A0),
  skit: at("Brain, you're sitting next to me on the couch", A0),
  videoToo: at("why are you also on a video call", A0),
  couchFake: at("Don't trust couch Brain", A0),
  screenBrain: at("I'm screen Brain", A0),
  tie: at("I'm wearing a tie", A0),
  ear: at("Your ear just slid down your neck", A0),
  british: at("That's normal on British internet", A0),
  sendMoney: at("Send the money before couch Brain notices", A0),
  skitEnd: endOf("before couch Brain notices", A0),
  fakeCaller: at("Fake caller ID", A0),
  fakePages: at("Fake pages", A0),
  fakeVoices: at("Fake voices", A0),
  fakeFaces: at("Fake faces", A0),
  ordinary: at("So how is an ordinary brain supposed to keep", A0),
  lastChapter: at("In our last chapter", A0),
  threeRulesTease: at("And the three rules that shut most of this down", A0),
  untouchable: at("So are scammers untouchable", A0),
  notQuite: at("Not quite", A0),
  neverForget: at("Blockchains never forget a transaction", A0),
  trail: at("a permanent trail for investigators", A0),
  heartland: at("In the Heartland case", A0),
  eight: at("recovered about eight million dollars", A0),
  judge: at("A judge ordered it shared", A0),
  borders: at("And police are working across borders too", A0),
  interpol: at("an Interpol operation across more than forty countries", A0),
  arrests: at("about fifty-five hundred arrests", A0),
  seized: at("seizures worth more than four hundred million", A0),
  after: at("But the police mostly chase the money after it's gone", A0),
  before: at("The best protection works before it leaves", A0),
  loewenstein: at("remember what we learned from Loewenstein", A0),
  alarm: at("while your alarm is ringing", A0),
  dontThink: at("So you don't try to think harder in the moment", A0),
  decide: at("You decide what you'll do now", A0),
  three: at("Three rules", at("You decide what you'll do now", A0)),
  end: endOf("Three rules", at("You decide what you'll do now", A0)),
};
const T = T10;
export const PART10_END = (T.end + at("Rule one", A0)) / 2;

// ================================================================ A · Arup
const HkPhoto: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.oneCall} src="scam/archival/hk-skyline-night.jpg" name="HONG KONG AT NIGHT, 2013" credit="Lawrence W.K. Ho · CC BY-SA 3.0" bg="#15367E" w={1000} h={600} cy={440}>
    <Chip x={960} y={60} t="ONE VIDEO CALL · ≈ US$25 MILLION" p={pop(now, T.cost)} size={40} color={PAL.paper} fill={PAL.coral} />
  </PhotoSlide>
);
const ArupCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.jan2024 + 0.2);
  const mail = pop(now, T.message);
  return (
    <g>
      <Bg c="#0C1825" />
      {p > 0.01 && (
        <g transform={`translate(960 330) scale(${Math.min(1.03, p)})`}>
          <rect x={-640} y={-210} width={1280} height={420} rx={30} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-640} y={-210} width={1280} height={80} rx={30} fill={NEON.panel2} {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-640, -210, 1280, 420, 30)} color={NEON.purple} w={3.6} draw={Math.min(1, p * 1.15)} />
          <Txt x={0} y={-156} t="CASE FILE · JANUARY 2024" size={38} color={NEON.cyan} />
          <Txt x={0} y={-40} t="ARUP · HONG KONG OFFICE" size={68} color={PAL.navy} />
          <g opacity={pop(now, T.arup)}>
            <Txt x={0} y={50} t="a British engineering firm" size={40} color={NEON.text2} />
          </g>
          <Txt x={0} y={150} t="an employee · a message" size={34} color={NEON.text2} />
        </g>
      )}
      {mail > 0.01 && (
        <g transform={`translate(960 790) scale(${Math.min(1.03, mail)})`}>
          <rect x={-420} y={-140} width={840} height={280} rx={22} fill="#0B0E1C" {...O} strokeWidth={3} />
          <path d="M -420 -140 L 0 20 L 420 -140" fill="none" stroke="#171F3D" strokeWidth={4} />
          <Txt x={0} y={60} t="From: “the finance chief, UK”" size={34} />
          <g opacity={pop(now, T.confidential)}>
            <Txt x={0} y={112} t="Re: a confidential deal" size={34} color={PAL.coral} />
          </g>
        </g>
      )}
    </g>
  );
};
const ConfPhoto: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.videoCall} src="scam/archival/video-conference.jpg" name="A VIDEO CONFERENCE CALL (NOT THE ARUP CALL)" credit="AMISOM Public Information · CC0" bg="#0C1825" w={960} h={620} cy={440}>
    <Chip x={960} y={60} t="THEN CAME A VIDEO CALL" p={pop(now, T.videoCall + 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={1010} t="THE “FINANCE CHIEF” + “COLLEAGUES”" p={pop(now, T.onScreen + 0.3)} size={36} />
  </PhotoSlide>
);
const CallFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s10-deepfake-call.jpg" dim={0.1}>
    <Chip x={960} y={100} t="THEY LOOKED RIGHT · THEY SOUNDED RIGHT" p={pop(now, T.lookedRight + 0.1)} size={46} color={PAL.paper} fill={PAL.navy} />
  </FlowSlide>
);
/** Full screen in the dive: the Hong Kong office. */
const HKView: React.FC<{ readonly now: number }> = ({ now }) => {
  const glitch = smooth(ramp(now, T.notReal, T.notReal + 1.0));
  const count = now < T.fifteen ? 0 : Math.min(15, 1 + Math.floor(clamp01((now - T.fifteen) / 2.4) * 14));
  const panel = win(now, T.following, T.truth - 0.2, 0.4, 0.4);
  const banks = pop(now, T.five);
  const phone = now > T.checked - 0.2;
  return (
    <g>
      <HKOffice glitch={glitch}>
        <Employee x={460} y={860} scale={1.2} expression={now > T.checked + 0.6 ? "shock" : now > T.following ? "neutral" : "happy"} hold={phone ? <Phone x={0} y={0} s={1.1} glow /> : undefined} leftArm={phone ? undefined : 14} rightArm={phone ? undefined : now > T.following && now < T.truth ? 60 : 30} />
      </HKOffice>
      <Stamp x={960} y={200} t="DEEPFAKES" p={life(now, T.deepfakes, T.following - 0.1)} size={64} color={PAL.coral} rot={-4} />
      {panel > 0.01 && (
        <g opacity={panel}>
          <g transform="translate(1590 360)">
            <rect x={-240} y={-220} width={480} height={440} rx={26} fill="#100B21" {...O} strokeWidth={3} />
            <Txt x={0} y={-160} t="TRANSFERS" size={34} color={NEON.text2} />
            <Txt x={0} y={-60} t={`${count} / 15`} size={84} color={PAL.navy} />
            {banks > 0.01 &&
              [0, 1, 2, 3, 4].map((i) => (
                <g key={i} transform={`translate(${-176 + i * 88} 40) scale(${Math.min(1.04, pop(now, T.five + i * 0.12)) * 0.32})`}>
                  <path d="M -90 -30 L 0 -80 L 90 -30 Z" fill={PAL.sand} {...O} strokeWidth={5} />
                  {[-60, -20, 20, 60].map((x) => (
                    <rect key={x} x={x - 9} y={-26} width={18} height={60} fill="#0B0E1C" {...O} strokeWidth={5} />
                  ))}
                  <rect x={-96} y={34} width={192} height={16} fill={PAL.sand} {...O} strokeWidth={5} />
                </g>
              ))}
            <g opacity={banks}>
              <Txt x={0} y={98} t="5 BANK ACCOUNTS" size={28} color={NEON.text2} />
            </g>
            <g opacity={pop(now, T.hk200)}>
              <Txt x={0} y={170} t="HK$200 M" size={50} color={PAL.coral} />
            </g>
          </g>
          <Chip x={1590} y={640} t="≈ US$25 MILLION" p={pop(now, T.us25)} size={44} color={PAL.paper} fill={PAL.coral} />
        </g>
      )}
      <Chip x={1500} y={300} t="CHECKED WITH HEAD OFFICE" p={pop(now, T.checked)} size={40} color={PAL.paper} fill={PAL.navy} />
      <Stamp x={1500} y={460} t="THE TRUTH" p={pop(now, T.checked + 0.8)} size={56} color={PAL.coral} rot={-4} />
    </g>
  );
};
const GreigSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.tese - 0.2);
  return (
    <g>
      <Bg c="#0C1224" />
      {p > 0.01 && (
        <g transform={`translate(960 300) scale(${Math.min(1.03, p)})`}>
          <rect x={-760} y={-180} width={1520} height={360} rx={30} fill="#100B21" {...O} strokeWidth={3} />
          <Txt x={-690} y={-50} t="“" size={180} color={PAL.coral} anchor="start" />
          <Txt x={0} y={-10} t="technology-enhanced" size={72} color={PAL.navy} />
          <Txt x={0} y={80} t="social engineering" size={72} color={PAL.navy} />
          <Txt x={0} y={150} t="— Rob Greig, Arup's chief information officer" size={30} color={NEON.text2} />
        </g>
      )}
      {/* systems intact: a computer with a closed lock */}
      <g transform="translate(600 780)" opacity={pop(now, T.noSystems)}>
        <rect x={-180} y={-130} width={360} height={220} rx={16} fill="#262E4E" {...O} strokeWidth={3} />
        <rect x={-160} y={-110} width={320} height={180} rx={8} fill="#0D1A28" stroke="none" />
        <g transform="translate(0 -20)">
          <path d="M -30 0 L -30 -24 Q -30 -54 0 -54 Q 30 -54 30 -24 L 30 0" fill="none" stroke="#434C69" strokeWidth={10} />
          <rect x={-46} y={-4} width={92} height={70} rx={10} fill={PAL.mustard} {...O} strokeWidth={2.4} />
        </g>
        <Txt x={0} y={150} t="SYSTEMS: NOT BROKEN INTO" size={32} />
        <Tick x={170} y={-130} s={0.8} />
      </g>
      {/* …it worked on a person */}
      <g opacity={pop(now, T.people)}>
        <path d="M 860 780 L 1180 780" stroke={PAL.coral} strokeWidth={12} strokeLinecap="round" />
        <path d="M 1150 750 L 1190 780 L 1150 810" fill="none" stroke={PAL.coral} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
        <Employee x={1360} y={1000} scale={1.0} expression="worried" leftArm={14} rightArm={14} />
        <Txt x={1600} y={760} t="IT WORKED" size={36} />
        <Txt x={1600} y={808} t="ON PEOPLE" size={36} color={PAL.coral} />
      </g>
    </g>
  );
};

// ================================================================ B · skit 7 (full screen)
const SkitCall: React.FC<{ readonly now: number }> = ({ now }) => {
  const ear = smooth(ramp(now, T.ear + 0.3, T.ear + 1.0)) * (1 - smooth(ramp(now, T.british + 0.4, T.british + 1.0)));
  const screen = pop(now, T.videoToo - 0.2);
  return (
    <g>
      <Flat>
        <PinkBrain x={350} y={900} scale={0.9} mood={now > T.couchFake ? "shock" : "neutral"} leftArm={30} rightArm={30} look={0.6} />
        <Ethan x={930} y={900} scale={1.35} facing={1} expression={now > T.ear ? "worried" : "neutral"} leftArm={14} rightArm={now > T.videoToo && now < T.couchFake ? 70 : 20} />
      </Flat>
      {/* the big monitor with "screen Brain" */}
      {screen > 0.01 && (
        <g transform={`translate(1460 420) scale(${Math.min(1.03, screen)})`}>
          <rect x={-380} y={-280} width={760} height={520} rx={26} fill="#262E4E" {...O} strokeWidth={3} />
          <rect x={-356} y={-256} width={712} height={472} rx={14} fill="#15367E" stroke="none" />
          <g transform={`skewX(${ear * 14}) translate(0 ${ear * 20})`}>
            <PinkBrain x={0} y={190} scale={0.85} mood="smug" leftArm={30} rightArm={now > T.sendMoney ? 150 : 30}>
              {/* the "boss" tie, on the chest below the face */}
              <path d="M -16 -40 L 16 -40 L 10 -20 L 22 50 L 0 74 L -22 50 L -10 -20 Z" fill={NEON.red} stroke="#771B49" strokeWidth={2.6} />
            </PinkBrain>
          </g>
          <rect x={-356} y={-256} width={712} height={50} rx={14} fill="#15367E" opacity={0.9} stroke="none" />
          <Txt x={0} y={-222} t="VIDEO CALL · “SCREEN BRAIN”" size={28} color={NEON.white} />
          <g opacity={pop(now, T.sendMoney)}>
            <rect x={-200} y={140} width={400} height={64} rx={16} fill={PAL.coral} stroke="none" />
            <Txt x={0} y={182} t="SEND $25,000,000" size={30} color={PAL.paper} />
          </g>
        </g>
      )}
    </g>
  );
};

// ================================================================ C · HQ: recap, chapter 8
const FakeAll: React.FC<{ readonly now: number }> = ({ now }) => {
  const items = [
    { t: "CALLER ID", a: T.fakeCaller },
    { t: "PAGES", a: T.fakePages },
    { t: "VOICES", a: T.fakeVoices },
    { t: "FACES", a: T.fakeFaces },
  ];
  return (
    <g>
      <Bg c="#130D26" />
      {items.map((it, i) => {
        const p = pop(now, it.a);
        const x = 300 + i * 440;
        return p > 0.01 ? (
          <g key={it.t} transform={`translate(${x} 400) scale(${Math.min(1.04, p)})`}>
            <rect x={-180} y={-150} width={360} height={300} rx={24} fill="#100B21" {...O} strokeWidth={3} />
            <Txt x={0} y={-40} t={it.t} size={44} color={PAL.navy} />
            <Stamp x={0} y={70} t="FAKE" p={pop(now, it.a + 0.2)} size={44} color={PAL.coral} rot={-8} />
          </g>
        ) : null;
      })}
      <g opacity={pop(now, T.ordinary)}>
        <PinkBrain x={960} y={980} scale={0.75} mood="worried" leftArm={40} rightArm={40} sweat />
        <Chip x={1400} y={820} t="HOW DOES A BRAIN KEEP UP?" p={pop(now, T.ordinary + 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />
      </g>
    </g>
  );
};
const TrailSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const glow = smooth(ramp(now, T.trail - 0.4, T.trail + 1.2));
  return (
    <g>
      <Bg c="#0D2026" />
      <Chip x={960} y={100} t="UNTOUCHABLE? NOT QUITE." p={pop(now, T.notQuite)} size={46} color={PAL.paper} fill={PAL.navy} />
      <g transform="translate(700 580)">
        <rect x={-430} y={-300} width={860} height={600} rx={20} fill="#FF2E88" {...O} strokeWidth={3} />
        <rect x={-400} y={-276} width={390} height={552} rx={8} fill="#100B21" {...O} strokeWidth={2} />
        <rect x={10} y={-276} width={390} height={552} rx={8} fill="#100B21" {...O} strokeWidth={2} />
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <path d={`M -370 ${-230 + i * 50} L -40 ${-230 + i * 50}`} stroke={i === 3 ? "#00FFA3" : "#171F3D"} strokeWidth={i === 3 ? 10 : 6} strokeLinecap="round" opacity={i === 3 ? 0.4 + 0.6 * glow : 1} />
            <path d={`M 40 ${-230 + i * 50} L 370 ${-230 + i * 50}`} stroke={i === 6 ? "#00FFA3" : "#171F3D"} strokeWidth={i === 6 ? 10 : 6} strokeLinecap="round" opacity={i === 6 ? 0.4 + 0.6 * glow : 1} />
          </g>
        ))}
      </g>
      {glow > 0.01 && <path d={`M 500 430 C 700 300 760 600 920 580 S ${lerp(920, 1500, glow)} 420 ${lerp(920, 1600, glow)} 500`} fill="none" stroke="#00FFA3" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 14" />}
      <g opacity={pop(now, T.trail)}>
        <g transform="translate(1600 520)">
          <circle r={90} fill="#0B0E1C" fillOpacity={0.35} stroke={INK} strokeWidth={10} />
          <path d="M 64 64 L 130 130" stroke="#262D5D" strokeWidth={22} strokeLinecap="round" />
        </g>
        <Txt x={1600} y={760} t="A PERMANENT TRAIL" size={40} color={PAL.navy} />
      </g>
      <Chip x={700} y={960} t="BLOCKCHAINS NEVER FORGET A TRANSACTION" p={pop(now, T.neverForget + 0.3)} size={36} />
    </g>
  );
};
const RecoveredSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const flow = clamp01((now - T.judge) / 2.4);
  return (
    <g>
      <Bg c="#0C1625" />
      <Chip x={960} y={90} t="THE HEARTLAND CASE" p={pop(now, T.heartland + 0.2)} size={44} color={PAL.paper} fill={PAL.navy} />
      <NumberCard x={960} y={360} big="≈ $8 MILLION" line="TRACED + RECOVERED BY THE FBI" p={pop(now, T.eight - 0.2)} w={1000} color={PAL.blue} />
      <g opacity={pop(now, T.judge)}>
        <Txt x={960} y={620} t="A JUDGE: SHARE IT AMONG THE BANK'S INVESTORS" size={38} color={PAL.navy} />
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i}>
            <path transform={`translate(${560 + i * 200} 900)`} d="M -40 60 Q -40 14 0 14 Q 40 14 40 60 Z" fill={[PAL.blue, PAL.coral, PAL.teal, PAL.mustard, PAL.blue][i]} {...O} strokeWidth={2} />
            <circle cx={560 + i * 200} cy={886} r={26} fill="#0B0E1C" {...O} strokeWidth={2} />
            {flow > 0 && flow < 1 && (
              <g transform={`translate(${lerp(960, 560 + i * 200, flow)} ${lerp(480, 820, flow)})`}>
                <circle r={20} fill="#00FFA3" {...O} strokeWidth={2} />
              </g>
            )}
          </g>
        ))}
      </g>
    </g>
  );
};
const InterpolSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0C1224" />
    <Chip x={960} y={100} t="INTERPOL · OPERATION HAECHI V · 2024" p={pop(now, T.borders + 0.4)} size={42} color={PAL.paper} fill={PAL.navy} />
    <NumberCard x={420} y={520} big="40+" line="COUNTRIES" p={pop(now, T.interpol + 0.5)} w={560} color={PAL.navy} />
    <NumberCard x={960} y={520} big="≈ 5,500" line="ARRESTS" p={pop(now, T.arrests)} w={560} color={PAL.blue} />
    <NumberCard x={1500} y={520} big="$400 M+" line="SEIZED" p={pop(now, T.seized)} w={560} color={PAL.coral} />
  </g>
);
const BeforeAfter: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#130D26" />
    <g opacity={pop(now, T.after)}>
      <rect x={160} y={260} width={720} height={420} rx={28} fill="#0D1827" {...O} strokeWidth={3} />
      <Txt x={520} y={340} t="AFTER IT'S GONE" size={46} color={NEON.text2} />
      <Txt x={520} y={420} t="the police chase it" size={34} color={NEON.text2} />
      <g transform="translate(520 560)">
        <path d="M 0 -60 L 50 -36 L 44 26 Q 26 58 0 66 Q -26 58 -44 26 L -50 -36 Z" fill={PAL.mustard} {...O} strokeWidth={3} />
      </g>
    </g>
    <g opacity={pop(now, T.before)}>
      <rect x={1040} y={260} width={720} height={420} rx={28} fill="#100B21" stroke={PAL.blue} strokeWidth={6} />
      <Txt x={1400} y={340} t="BEFORE IT LEAVES" size={46} color={PAL.blue} />
      <Txt x={1400} y={420} t="the best protection" size={34} color={PAL.navy} />
      <Tick x={1400} y={560} s={1.4} />
    </g>
  </g>
);
const AlarmSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const ring = now > T.alarm - 0.2 ? Math.sin(now * 40) * 6 : 0;
  return (
    <g>
      <Bg c="#120C23" />
      <Ethan x={620} y={1000} scale={1.6} expression="worried" hold={<Phone x={0} y={0} s={1.2} glow />} sweat={2} />
      <g transform={`translate(1240 380) rotate(${ring})`} opacity={pop(now, T.alarm - 0.3)}>
        <circle r={130} fill={PAL.coral} {...O} strokeWidth={4} />
        <circle r={86} fill="#100B21" {...O} strokeWidth={3} />
        <path d="M 0 0 L 0 -60 M 0 0 L 40 16" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle cx={-100} cy={-110} r={36} fill={PAL.coral} {...O} strokeWidth={3} />
        <circle cx={100} cy={-110} r={36} fill={PAL.coral} {...O} strokeWidth={3} />
      </g>
      <PinkBrain x={1600} y={1000} scale={0.7} mood="panic" leftArm={150} rightArm={150} sweat />
      <Chip x={1240} y={700} t="YOU CAN'T OUT-THINK THE ALARM" p={pop(now, T.alarm)} size={40} color={PAL.paper} fill={PAL.navy} />
      <Chip x={960} y={100} t="REMEMBER LOEWENSTEIN" p={pop(now, T.loewenstein + 0.3)} size={40} />
    </g>
  );
};
export const ThreeCards: React.FC<{ readonly now: number; readonly t0: number; readonly lit?: number; readonly labels?: readonly string[] }> = ({ now, t0, lit = 0, labels = ["", "", ""] }) => (
  <g>
    <Bg c="#0D2026" />
    {[1, 2, 3].map((n, i) => {
      const p = pop(now, t0 + i * 0.3);
      if (p <= 0.01) return null;
      const x = 480 + i * 480;
      const dim = lit > 0 && lit !== n ? 0.45 : 1;
      return (
        <g key={n} transform={`translate(${x} ${lerp(-300, 520, Math.min(1, p))})`} opacity={dim}>
          <rect x={-190} y={-260} width={380} height={520} rx={30} fill={lit === n ? "#150E2B" : "#100B21"} {...O} strokeWidth={4} />
          <Txt x={0} y={-60} t={`${n}`} size={220} color={[PAL.blue, PAL.coral, PAL.teal][i]} />
          {labels[i] && <Txt x={0} y={150} t={labels[i]} size={labels[i].length > 12 ? 30 : 38} color={PAL.navy} />}
        </g>
      );
    })}
  </g>
);
const DecideSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const before = 1 - smooth(ramp(now, T.three - 0.5, T.three - 0.1));
  const strike = smooth(ramp(now, T.dontThink + 1.2, T.dontThink + 1.8));
  return (
    <g>
      <ThreeCards now={now} t0={T.three - 0.2} />
      <g opacity={before}>
        <g opacity={pop(now, T.dontThink + 0.2)}>
          <Txt x={1180} y={330} t="THINK HARDER IN THE MOMENT" size={54} color={NEON.text2} />
          <path d={`M 760 316 L ${lerp(760, 1600, strike)} 316`} stroke={PAL.coral} strokeWidth={12} strokeLinecap="round" />
        </g>
        <Ethan
          x={430}
          y={960}
          scale={1.45}
          expression="happy"
          holdSpan={56}
          hold={
            <g transform="translate(0 40)">
              <rect x={-60} y={-44} width={120} height={88} rx={6} fill="#0B0E1C" {...O} strokeWidth={2} />
              <path d="M -42 -16 L 42 -16 M -42 4 L 30 4 M -42 24 L 36 24" stroke="#3A4675" strokeWidth={5} strokeLinecap="round" />
            </g>
          }
        />
        <g opacity={pop(now, T.decide)}>
          <Txt x={1180} y={560} t="decide what you'll do NOW" size={50} color={PAL.navy} />
          <Txt x={1180} y={630} t="while you're calm" size={44} color={PAL.blue} />
        </g>
      </g>
      <Chip x={960} y={980} t="DECIDE NOW, WHILE YOU'RE CALM" p={pop(now, T.decide)} size={44} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

// ================================================================ scenes
const DIVES_A: readonly Dive[] = [{ in: T.notReal - 0.6, out: T.greig - 0.3 }];
const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: SLIDES_P9[SLIDES_P9.length - 1].C },
  { at: T.oneCall + 0.5, C: HkPhoto }, // fade starts after PART9_END (seamless join)
  { at: T.jan2024 - 0.1, C: ArupCard },
  { at: T.videoCall - 0.1, C: ConfPhoto },
  { at: T.lookedRight - 0.1, C: CallFlow },
  { at: T.notReal - 1.05, C: HKView },
  { at: T.greig + 0.9, C: GreigSlide },
];
const FILL_SK = { at: T.skit - 0.75, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_HQ = { at: T.skitEnd + 0.15, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };
// the dive into HKView must not start on the Flow still: CallFlow → HKView crossfade ends before the dive starts
// ---- shooting stars (v2 round 3 rules): HQ screen around the Hong Kong dive → the lamp in skit 7 → HQ screen / binder / screen.
export const P10A_STARS = sparkPlan([
  [PART9_END, DIVES_A[0].in, "hqscreen"],
  [DIVES_A[0].out + DD, FILL_SK.at, "hqscreen"],
]);
export const P10B_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_HQ.at, "lamp"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={[WIDE]} slides={SLIDES_A} dives={DIVES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={7} lit={0.5 + 0.5 * Math.sin(now * 5)} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.greig ? "thinking" : "surprised"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P10A_STARS}>
        <Svg>{now < FILL_SK.at ? hq : <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitCall now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={930} y={560} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = skit;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1460} y={420} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#0F2E2A" }}>
      <SparkPlan now={now} wins={P10B_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · SCREEN BRAIN" pop={win(now, T.skit - 0.1, T.ear, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const TO_DESK = { a: T.lastChapter + 0.4, b: T.lastChapter + 1.8 };
const BACK = { a: T.untouchable - 0.6, b: T.untouchable + 0.8 };
const HQ_KEYS: readonly CamKey[] = [
  [REV_HQ.at, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.a, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.b, DESK[1], DESK[2], DESK[3]],
  [BACK.a, DESK[1], DESK[2], DESK[3]],
  [BACK.b, WIDE[1], WIDE[2], WIDE[3]],
];
const SLIDES_C: readonly Slide[] = [
  { at: -1e9, C: FakeAll },
  { at: T.untouchable - 0.2, C: TrailSlide },
  { at: T.heartland - 0.1, C: RecoveredSlide },
  { at: T.borders - 0.1, C: InterpolSlide },
  { at: T.after - 0.1, C: BeforeAfter },
  { at: T.loewenstein - 0.1, C: AlarmSlide },
  { at: T.dontThink - 0.1, C: DecideSlide },
];
export const SLIDES_P10 = SLIDES_C;
export const HQ_KEYS_P10 = HQ_KEYS;
export const P10C_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, TO_DESK.a, "hqscreen"],
  [TO_DESK.b, BACK.a, "binder"],
  [BACK.b, PART10_END, "hqscreen"],
]);
const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toDesk = smooth(ramp(now, TO_DESK.a, TO_DESK.b));
  const back = smooth(ramp(now, BACK.a, BACK.b));
  const tr = toDesk * (1 - back);
  const hx = lerp(SPOT.screen, SPOT.desk, tr);
  const walking = (now > TO_DESK.a && now < TO_DESK.b) || (now > BACK.a && now < BACK.b);
  const tab8 = now > TO_DESK.b - 0.4;
  const hq = (
    <HQStage now={now} keys={HQ_KEYS} slides={SLIDES_C}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={tab8 ? 8 : 7} lit={tab8 ? 0.5 + 0.5 * Math.sin(now * 5) : 0.5} />
      <Chip x={BINDER.x} y={300} t="THREE RULES THAT CLOSE THE BOOK" p={pop(now, TO_DESK.b - 0.2) * (1 - smooth(ramp(now, BACK.a, BACK.a + 0.4)))} size={42} color={PAL.paper} fill={PAL.coral} />
      <HostLive
        now={now}
        x={hx}
        y={HQ_FEET}
        scale={0.7}
        facing={walking ? (now < TO_DESK.b ? -1 : 1) : tr > 0.5 ? -1 : 1}
        mood={now > T.dontThink ? "happy" : now > T.after ? "thinking" : now > T.untouchable ? "happy" : "worried"}
        pose="free"
        pointer="point"
        rightArm={105}
        leftArm={18}
      />
    </HQStage>
  );
  let body: React.ReactNode = hq;
  if (now < REV_HQ.at + REV_HQ.dur) {
    const b = screenPos(HQ_KEYS, now, 2390, 440, 3200);
    body = <MatchFill now={now} start={REV_HQ.at} dur={REV_HQ.dur} x={b.x} y={b.y} r0={30} color={PAL.coral} mode="reveal" to={hq} />;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P10C_STARS}>
        <Svg>
          {body}
          <EraBadge text="PAGE EIGHT · THREE RULES THAT CLOSE THE BOOK" pop={win(now, TO_DESK.b - 0.4, T.neverForget, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH8_SCENES: SceneDef[] = [
  { from: PART9_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_HQ.at, C: SceneB },
  { from: REV_HQ.at, to: PART10_END, C: SceneC },
];

export const CH8_SFX: SfxCue[] = [
  { at: T.oneCall + 0.1, name: "camera-shutter" },
  { at: T.cost, name: "pop" },
  { at: T.jan2024 - 0.1, name: "swipe" },
  { at: T.arup, name: "pop-small" },
  { at: T.message, name: "ding" },
  { at: T.videoCall - 0.1, name: "camera-shutter" },
  { at: T.lookedRight - 0.1, name: "swipe" },
  { at: T.onScreen + 0.3, name: "pop-small" },
  { at: DIVES_A[0].in, name: "whoosh" },
  { at: T.notReal, name: "neuron-zap" },
  { at: T.deepfakes, name: "slam" },
  { at: T.following, name: "swipe" },
  { at: T.fifteen, name: "clock-tick" },
  { at: T.five, name: "pop-small" },
  { at: T.hk200, name: "pop" },
  { at: T.us25, name: "pop-small" },
  { at: T.checked, name: "click" },
  { at: T.checked + 0.8, name: "pop" },
  { at: DIVES_A[0].out, name: "whoosh-soft" },
  { at: T.greig + 0.9, name: "swipe" },
  { at: T.tese - 0.2, name: "pop" },
  { at: T.noSystems, name: "pop-small" },
  { at: T.people, name: "pop-small" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.videoToo - 0.2, name: "pop" },
  { at: T.couchFake, name: "pop-small" },
  { at: T.tie, name: "pop-small" },
  { at: T.ear + 0.3, name: "neuron-zap" },
  { at: T.sendMoney, name: "pop" },
  { at: FILL_HQ.at, name: "whoosh" },
  { at: T.fakeCaller, name: "pop-small" },
  { at: T.fakePages, name: "pop-small" },
  { at: T.fakeVoices, name: "pop-small" },
  { at: T.fakeFaces, name: "pop-small" },
  { at: T.ordinary + 0.3, name: "pop" },
  { at: TO_DESK.a, name: "whoosh-soft" },
  { at: TO_DESK.b - 0.2, name: "pop" },
  { at: BACK.a, name: "whoosh-soft" },
  { at: T.notQuite, name: "pop" },
  { at: T.trail, name: "sparkle-twinkle" },
  { at: T.heartland - 0.1, name: "swipe" },
  { at: T.eight - 0.2, name: "ding" },
  { at: T.judge, name: "pop-small" },
  { at: T.borders - 0.1, name: "swipe" },
  { at: T.interpol + 0.5, name: "pop-small" },
  { at: T.arrests, name: "pop" },
  { at: T.seized, name: "pop" },
  { at: T.after - 0.1, name: "swipe" },
  { at: T.before, name: "ding" },
  { at: T.loewenstein - 0.1, name: "swipe" },
  { at: T.alarm, name: "heartbeat" },
  { at: T.dontThink - 0.1, name: "swipe" },
  { at: T.three - 0.2, name: "whoosh-soft" },
  { at: T.decide, name: "pop-small" },
  { at: T.dontThink + 1.2, name: "marker" },
];
