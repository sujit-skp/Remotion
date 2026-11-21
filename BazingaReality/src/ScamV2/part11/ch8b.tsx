// Story 11 · Part 11 (last): the three rules, SKIT 8 (the family safe word), and the close.
// From "Rule one. Hang up, and call back yourself." (PART10_END) to the end of the voice + 2 s (FILM_END; the join adds the
// 2 s fade to black, like Story 10).
//  A  HQ (Part 10's last frame: three cards): RULE 1 (who calls, hang up, ten minutes) → call back: rotary phone photo +
//     the number on your card → a call you start: two 1922 switchboard photos → every scam ✗ → dive: RULE 2 (secret + hurry +
//     strange payment = stop; teller / pocket / family ✗; gift card, crypto, gold, cash box ✗; remote access CLOSE) → out:
//     RULE 3 (safe word: FBI building photo + tip; silly words; the cloned voice can't answer; a second pair of eyes; Exeter)
//  B  coral wipe → SKIT 8 in the flat (full screen, no Trump): the safe-word whiteboard
//  C  coral wipe → HQ: the shoe box (Flow s01) → four levers → panic / one small yes / fake proof / isolation → human, not
//     foolish → strings cut → desk: the PLAYBOOK gets a padlock → back: Story 07 + Story 09 posters → the three rules +
//     subscribe; the camera holds 2 s for the fade
// Facts: review.md (rules are advice; the safe word = the FBI's advice; Exeter = victims hid it; no runtime claims).
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Speech, Svg } from "../lib/bits";
import { Ethan, Friend, INK, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, Padlock, SPOT } from "../lib/hq";
import { ArchiveFrame, Bg, DD, Dive, FlowSlide, HQStage, O, Pointer, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { Flat } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, SvgImg, Txt } from "../lib/ui";
import { CamKey, screenPos } from "../lib/view";
import { WORDS, at, endOf } from "../lib/words";
import { DESK, WIDE } from "../part5/ch3b";
import { Heart } from "../part7/ch5";
import { PART10_END, SLIDES_P10, ThreeCards } from "../part10/ch8";

const A0 = PART10_END;
export const T11 = {
  rule1: at("Rule one", A0),
  anyCall: at("Any call, text, email or pop-up", A0),
  scared: at("suddenly makes you scared", A0),
  yourBank: at("Your bank, Amazon, the police", A0),
  crying: at("even a crying relative", A0),
  hangUp: at("Hang up", at("even a crying relative", A0)),
  tenMin: at("Take ten minutes", A0),
  calmDown: at("Let the alarm calm down", A0),
  callBack: at("Then call back on a number you already trust", A0),
  backOfCard: at("The one on the back of your card", A0),
  saved: at("your relative's saved number", A0),
  never: at("Never the number they gave you", A0),
  fakeId: at("A fake caller ID can't follow you", A0),
  deepfake: at("A deepfake can't answer your real boss's phone", A0),
  oneStep: at("That one step would have stopped almost every scam", A0),
  rule2: at("Rule two", A0),
  secrecy: at("Secrecy plus hurry plus a strange way to pay", A0),
  stop: at("means stop", A0),
  realBanks: at("Real banks and real agencies don't tell you", A0),
  teller: at("lie to your bank teller", A0),
  pocket: at("keep a call running in your pocket", A0),
  family: at("hide it from your family", A0),
  protect: at("And they never ask you to protect your money", A0),
  giftCards: at("gift cards, crypto, gold, or cash in a box", A0),
  install: at("If anyone asks you to install software", A0),
  over: at("the call is over", A0),
  rule3: at("Rule three", A0),
  safeWord: at("A family safe word", A0),
  eyes: at("a second pair of eyes", A0),
  fbi: at("The FBI suggests creating a secret word", A0),
  silly: at("Make it silly", A0),
  online: at("never post it online", A0),
  purple: at("Purple pancake", A0),
  disco: at("Disco", at("Purple pancake", A0)),
  voiceClaims: at("If a voice on the phone claims to be your family", A0),
  askWord: at("ask for the word", A0),
  wontKnow: at("A cloned voice won't know it", A0),
  before: at("And before you put money into anything", A0),
  showIt: at("show it to one calm person outside", A0),
  friend: at("A friend, a sibling, your bank", A0),
  exeter: at("Remember the Exeter finding", A0),
  hid: at("Many victims hid what was happening", A0),
  secret: at("Scams work best in secret", A0),
  spell: at("A calm second opinion breaks the spell", A0),
  skit: at("Okay Brain, we need a family safe word", A0),
  easy: at("Easy", at("Okay Brain, we need a family safe word", A0)),
  allMoney: at("give me all your money", A0),
  literally: at("That is literally what a scammer would say", A0),
  newWord: at("New safe word", A0),
  broccoli: at("Broccoli tax return", A0),
  happily: at("Nobody has ever said that happily", A0),
  skitEnd: endOf("Nobody has ever said that happily", A0),
  howDo: at("So, how do scammers steal your money", A0),
  notBank: at("They don't start with your bank account", A0),
  trust: at("They start with your trust", A0),
  fear: at("your fear", at("They start with your trust", A0)),
  kindness: at("your kindness", A0),
  hopes: at("and your hopes", A0),
  lever: at("They pull a lever to make you panic", A0),
  smallYes: at("ask for one small yes", A0),
  proof: at("show you fake proof", A0),
  away: at("keep you away from anyone who could warn you", A0),
  notFoolish: at("Falling for it doesn't mean you're foolish", A0),
  human: at("It means you're a human being", A0),
  love: at("protect the people you love", A0),
  strings: at("once you know where the strings are", A0),
  harder: at("it gets much harder for anyone to pull them", A0),
  brainwash: at("watch our film on how brainwashing actually works", A0),
  isolation: at("what total isolation does to your brain", A0),
  finalRules: at("Hang up, call back, and check with someone you trust", A0),
  subscribe: at("And subscribe", A0),
};
const T = T11;
export const VOICE_END = WORDS[WORDS.length - 1].end;
export const FILM_END = VOICE_END + 2;

// ================================================================ helpers
const XMark: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly s?: number }> = ({ x, y, p, s = 1 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${s * (2 - Math.min(1, p))})`} opacity={Math.min(1, p)}>
      <circle r={44} fill={PAL.coral} {...O} strokeWidth={3} />
      <path d="M -18 -18 L 18 18 M 18 -18 L -18 18" stroke="#0B0E1C" strokeWidth={10} strokeLinecap="round" />
    </g>
  ) : null;
const IconCard: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly label: string; readonly w?: number; readonly children?: React.ReactNode }> = ({ x, y, p, label, w = 300, children }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.04, p)})`}>
      <rect x={-w / 2} y={-140} width={w} height={280} rx={24} fill="#100B21" {...O} strokeWidth={3} />
      <g transform="translate(0 -30)">{children}</g>
      <Txt x={0} y={100} t={label} size={label.length > 16 ? 24 : 30} color={PAL.navy} />
    </g>
  ) : null;
const RuleHead: React.FC<{ readonly now: number; readonly t0: number; readonly n: number; readonly text: string; readonly color: string }> = ({ now, t0, n, text, color }) => (
  <g opacity={pop(now, t0)}>
    <rect x={160} y={50} width={1600} height={110} rx={26} fill={color} {...O} strokeWidth={3} />
    <circle cx={240} cy={105} r={44} fill="#100B21" {...O} strokeWidth={3} />
    <Txt x={240} y={124} t={`${n}`} size={56} color={color} />
    <Txt x={1000} y={124} t={text} size={text.length > 34 ? 42 : 50} color={PAL.paper} />
  </g>
);

// ================================================================ A · the three rules
const Rule1Card: React.FC<{ readonly now: number }> = ({ now }) => <ThreeCards now={now} t0={T.rule1 - 5} lit={1} labels={["HANG UP · CALL BACK", "", ""]} />;
const Rule1Slide: React.FC<{ readonly now: number }> = ({ now }) => {
  const kinds = ["CALL", "TEXT", "EMAIL", "POP-UP"];
  const who = [
    { t: "YOUR BANK", d: 0 },
    { t: "“AMAZON”", d: 0.35 },
    { t: "THE POLICE", d: 0.7 },
    { t: "YOUR BOSS", d: 1.05 },
    { t: "A CRYING RELATIVE", d: T.crying - T.yourBank },
  ];
  const timer = clamp01((now - T.tenMin) / 5);
  const calm = smooth(ramp(now, T.calmDown, T.calmDown + 1.2));
  return (
    <g>
      <Bg c="#0D1F26" />
      <RuleHead now={now} t0={T.rule1 + 0.4} n={1} text="HANG UP, AND CALL BACK YOURSELF" color={PAL.blue} />
      {kinds.map((k, i) => (
        <Chip key={k} x={420 + i * 360} y={420} t={k} p={life(now, T.anyCall + i * 0.25, T.yourBank - 0.3)} size={52} />
      ))}
      <Chip x={960} y={620} t="SCARED · RUSHED · ASKS FOR MONEY" p={life(now, T.scared, T.yourBank - 0.3)} size={52} color={PAL.paper} fill={PAL.coral} />
      {who.map((w, i) => (
        <Chip key={w.t} x={i < 3 ? 520 + i * 440 : 740 + (i - 3) * 500} y={i < 3 ? 400 : 560} t={w.t} p={life(now, T.yourBank + w.d, T.hangUp - 0.3)} size={44} color={PAL.paper} fill={PAL.navy} />
      ))}
      {/* hang up: the phone goes down */}
      <g opacity={win(now, T.hangUp - 0.2, T.tenMin, 0.3, 0.3)}>
        <g transform={`translate(960 600) rotate(${lerp(-30, 0, smooth(clamp01((now - T.hangUp) / 0.5)))})`}>
          <rect x={-70} y={-130} width={140} height={260} rx={26} fill="#262E4E" {...O} strokeWidth={3} />
          <rect x={-56} y={-110} width={112} height={200} rx={14} fill="#0D1A28" stroke="none" />
          <circle cx={0} cy={110} r={10} fill={PAL.coral} stroke="none" />
        </g>
        <Stamp x={960} y={860} t="HANG UP" p={pop(now, T.hangUp)} size={56} color={PAL.coral} rot={-4} />
      </g>
      {/* ten minutes: timer + the Brain's lights go from red to white */}
      {now > T.tenMin - 0.2 && (
        <g opacity={pop(now, T.tenMin)}>
          <g transform="translate(700 620)">
            <circle r={170} fill="#100B21" {...O} strokeWidth={4} />
            <path d={`M 0 0 L 0 -130 A 130 130 0 ${timer > 0.5 ? 1 : 0} 1 ${130 * Math.sin(timer * 2 * Math.PI)} ${-130 * Math.cos(timer * 2 * Math.PI)} Z`} fill="#0E1B2A" stroke="none" />
            <Txt x={0} y={230} t="TEN MINUTES" size={44} color={PAL.navy} />
          </g>
          <circle cx={1300} cy={420} r={50} fill={calm > 0.5 ? "#0B0E1C" : PAL.coral} {...O} strokeWidth={3} opacity={1} />
          <PinkBrain x={1300} y={900} scale={0.9} mood={calm > 0.5 ? "happy" : "worried"} leftArm={30} rightArm={30} sweat={calm < 0.5} />
          <Chip x={1300} y={980} t="LET THE ALARM CALM DOWN" p={pop(now, T.calmDown)} size={34} color={PAL.paper} fill={PAL.blue} />
        </g>
      )}
    </g>
  );
};
const CallBackSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const flip = smooth(ramp(now, T.backOfCard, T.backOfCard + 0.6));
  const sx = Math.abs(Math.cos(flip * Math.PI));
  return (
    <g>
      <Bg c="#0C1825" />
      <RuleHead now={now} t0={T.callBack - 5} n={1} text="CALL BACK ON A NUMBER YOU ALREADY TRUST" color={PAL.blue} />
      <ArchiveFrame x={500} y={560} w={620} h={443} p={pop(now, T.callBack)} src="scam/archival/rotary-phone.jpg" name="DIAL IT YOURSELF" credit="photo: Wilfredor · CC BY-SA 4.0" rot={-1.5} nameSize={26} />
      {/* the bank card, turned over: the number printed on the back */}
      <g transform={`translate(1360 520) scale(${Math.max(0.02, sx) * 1.6} 1.6)`} opacity={pop(now, T.backOfCard - 0.2)}>
        <rect x={-150} y={-95} width={300} height={190} rx={18} fill={flip > 0.5 ? "#130D26" : PAL.navy} {...O} strokeWidth={2.4} />
        {flip <= 0.5 ? (
          <g>
            <rect x={-110} y={-40} width={50} height={36} rx={6} fill={PAL.mustard} {...O} strokeWidth={1.6} />
            <Txt x={0} y={60} t="YOUR BANK" size={22} color={PAL.paper} />
          </g>
        ) : (
          <g>
            <rect x={-150} y={-70} width={300} height={34} fill="#2A3357" stroke="none" />
            <Txt x={0} y={20} t="Customer service:" size={18} color={NEON.text2} />
            <Txt x={0} y={54} t="1-800-XXX-XXXX" size={24} color={PAL.navy} />
          </g>
        )}
      </g>
      <Chip x={1360} y={820} t="OR YOUR RELATIVE'S SAVED NUMBER" p={pop(now, T.saved)} size={32} />
      <Chip x={1360} y={920} t="NEVER THE NUMBER THEY GAVE YOU" p={pop(now, T.never)} size={36} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};
const SwitchSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#15367E" />
    <ArchiveFrame x={500} y={430} w={640} h={508} p={pop(now, T.fakeId)} src="scam/archival/switchboard-1922.jpg" name="SWITCHBOARD OPERATORS, ABOUT 1922" credit="Webster & Stevens · public domain" rot={-1.5} nameSize={24} />
    <ArchiveFrame x={1420} y={430} w={600} h={479} p={pop(now, T.deepfake)} src="scam/archival/switchboard-woman-1922.jpg" name="SEATTLE SWITCHBOARD, ABOUT 1922" credit="Webster & Stevens · public domain" rot={1.5} nameSize={24} />
    <Chip x={500} y={960} t="A CALL YOU START GOES WHERE YOU DIAL" p={pop(now, T.fakeId + 0.4)} size={30} color={PAL.navy} fill="#0B0E1C" />
    <Chip x={1420} y={960} t="A DEEPFAKE CAN'T ANSWER YOUR BOSS'S REAL PHONE" p={pop(now, T.deepfake + 0.4)} size={26} color={PAL.navy} fill="#0B0E1C" />
  </g>
);
const EveryScamX: React.FC<{ readonly now: number }> = ({ now }) => {
  const items = ["SHOE BOX", "“SAFE ACCOUNT”", "REFUND PAGE", "VIDEO CALL"];
  return (
    <g>
      <Bg c="#130D26" />
      <Chip x={960} y={120} t="ONE STEP WOULD HAVE STOPPED ALMOST EVERY SCAM HERE" p={pop(now, T.oneStep + 0.3)} size={36} color={PAL.paper} fill={PAL.navy} />
      {items.map((t, i) => (
        <g key={t}>
          <IconCard x={300 + i * 440} y={520} p={pop(now, T.oneStep + 0.5 + i * 0.4)} label={t} w={340}>
            {i === 0 && <rect x={-70} y={-40} width={140} height={80} rx={8} fill="#FF2E88" {...O} strokeWidth={2.4} />}
            {i === 1 && (
              <g>
                <circle r={48} fill="#131A33" {...O} strokeWidth={2.4} />
                <circle r={14} fill="#5D6A91" stroke="none" />
              </g>
            )}
            {i === 2 && (
              <g>
                <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#0D1A28" {...O} strokeWidth={2.4} />
                <Txt x={0} y={10} t="+$40,000" size={26} color={PAL.orange} />
              </g>
            )}
            {i === 3 && (
              <g>
                <rect x={-80} y={-50} width={160} height={100} rx={8} fill="#15367E" {...O} strokeWidth={2.4} />
                {[0, 1, 2, 3].map((k) => (
                  <rect key={k} x={-72 + (k % 2) * 76} y={-42 + Math.floor(k / 2) * 46} width={68} height={38} rx={4} fill={["#2A1F3D", "#0F262E", "#190E2B", "#1A1134"][k]} stroke="none" />
                ))}
              </g>
            )}
          </IconCard>
          <XMark x={300 + i * 440 + 130} y={400} p={pop(now, T.oneStep + 0.9 + i * 0.4)} s={0.9} />
        </g>
      ))}
    </g>
  );
};
/** Full screen in the dive: rule two. */
const Rule2Slide: React.FC<{ readonly now: number }> = ({ now }) => {
  const parts = [
    { t: "SECRET", a: T.secrecy },
    { t: "HURRY", a: T.secrecy + 0.6 },
    { t: "STRANGE PAYMENT", a: T.secrecy + 1.3 },
  ];
  const eq = now < T.realBanks - 0.3;
  const dont = now >= T.realBanks - 0.3 && now < T.protect - 0.3;
  const pay = now >= T.protect - 0.3 && now < T.install - 0.3;
  const remote = now >= T.install - 0.3;
  const press = win(now, T.over - 0.1, T.over + 0.4, 0.12, 0.2);
  return (
    <g>
      <Bg c="#120C23" />
      <RuleHead now={now} t0={T.rule2 + 0.2} n={2} text="SECRET + HURRY + STRANGE PAYMENT = STOP" color={PAL.coral} />
      {eq &&
        parts.map((p, i) => (
          <g key={p.t}>
            <Chip x={360 + i * 520} y={520} t={p.t} p={pop(now, p.a)} size={54} color={PAL.navy} fill="#0B0E1C" />
            {i < 2 && pop(now, p.a + 0.3) > 0.01 && <Txt x={620 + i * 520} y={540} t="+" size={80} color={PAL.coral} />}
          </g>
        ))}
      {eq && <Stamp x={960} y={780} t="= STOP" p={pop(now, T.stop)} size={80} color={PAL.coral} rot={-4} />}
      {dont && (
        <g>
          <Chip x={960} y={260} t="REAL BANKS + AGENCIES NEVER TELL YOU TO…" p={pop(now, T.realBanks)} size={38} color={PAL.paper} fill={PAL.navy} />
          {[
            { t: "LIE TO YOUR TELLER", a: T.teller },
            { t: "KEEP A CALL IN YOUR POCKET", a: T.pocket },
            { t: "HIDE IT FROM FAMILY", a: T.family },
          ].map((c, i) => (
            <g key={c.t}>
              <IconCard x={420 + i * 540} y={600} p={pop(now, c.a)} label={c.t} w={460}>
                {i === 0 && <rect x={-90} y={-30} width={180} height={50} rx={6} fill="#FF2E88" {...O} strokeWidth={2.4} />}
                {i === 1 && <rect x={-36} y={-60} width={72} height={120} rx={14} fill="#262E4E" {...O} strokeWidth={2.4} />}
                {i === 2 && (
                  <g>
                    <path d="M -60 20 L 0 -50 L 60 20 Z" fill={PAL.coral} {...O} strokeWidth={2.4} />
                    <rect x={-48} y={20} width={96} height={50} fill="#100B21" {...O} strokeWidth={2.4} />
                  </g>
                )}
              </IconCard>
              <XMark x={420 + i * 540 + 180} y={470} p={pop(now, c.a + 0.3)} s={0.8} />
            </g>
          ))}
        </g>
      )}
      {pay && (
        <g>
          <Chip x={960} y={260} t="…OR “PROTECT” YOUR MONEY BY TURNING IT INTO" p={pop(now, T.protect)} size={36} color={PAL.paper} fill={PAL.navy} />
          {["GIFT CARDS", "CRYPTO", "GOLD", "CASH IN A BOX"].map((t, i) => (
            <g key={t}>
              <IconCard x={300 + i * 440} y={600} p={pop(now, T.giftCards + i * 0.3)} label={t} w={340}>
                {i === 0 && <rect x={-70} y={-44} width={140} height={88} rx={12} fill={PAL.coral} {...O} strokeWidth={2.4} />}
                {i === 1 && <circle r={50} fill="#00FFA3" {...O} strokeWidth={2.4} />}
                {i === 2 && <path d="M -70 30 L -46 -30 L 46 -30 L 70 30 Z" fill="#00FFA3" {...O} strokeWidth={2.4} />}
                {i === 3 && <rect x={-70} y={-40} width={140} height={80} rx={8} fill="#FF2E88" {...O} strokeWidth={2.4} />}
              </IconCard>
              <XMark x={300 + i * 440 + 130} y={470} p={pop(now, T.giftCards + i * 0.3 + 0.3)} s={0.8} />
            </g>
          ))}
        </g>
      )}
      {remote && (
        <g>
          <g transform="translate(960 600)" opacity={pop(now, T.install)}>
            <rect x={-420} y={-240} width={840} height={480} rx={20} fill="#0B0E1C" {...O} strokeWidth={3} />
            <rect x={-420} y={-240} width={840} height={70} rx={20} fill={NEON.panel2} stroke="none" />
            <NeonLine d={rectPath(-420, -240, 840, 480, 20)} color={NEON.red} w={3.2} />
            <Txt x={0} y={-192} t="REMOTE ACCESS REQUEST" size={36} color={NEON.white} />
            <Txt x={0} y={-40} t="“Let me control your screen.”" size={44} />
            <rect x={-160} y={60} width={320} height={110} rx={22} fill={press > 0.3 ? "#FF3B3B" : PAL.coral} {...O} strokeWidth={3} />
            <Txt x={0} y={132} t="CLOSE" size={56} color={PAL.paper} />
            {press > 0.01 && <Pointer x={30} y={120} s={1.5} />}
          </g>
          <Stamp x={960} y={960} t="THE CALL IS OVER" p={pop(now, T.over + 0.2)} size={50} color={PAL.coral} rot={-3} />
        </g>
      )}
    </g>
  );
};
const Rule3Slide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2026" />
    <RuleHead now={now} t0={T.rule3 + 0.3} n={3} text="A FAMILY SAFE WORD + A SECOND PAIR OF EYES" color={PAL.teal} />
    <ArchiveFrame x={520} y={560} w={640} h={426} p={pop(now, T.fbi - 0.1)} src="scam/archival/fbi-hq-dusk.jpg" name="FBI HEADQUARTERS, WASHINGTON" credit="photo: Sdkb · CC BY-SA 4.0" rot={-1.5} nameSize={24} />
    {pop(now, T.fbi) > 0.01 && (
      <g transform={`translate(1380 520) scale(${Math.min(1.03, pop(now, T.fbi))})`}>
        <rect x={-400} y={-200} width={800} height={400} rx={26} fill="#100B21" {...O} strokeWidth={3} />
        <rect x={-400} y={-200} width={800} height={70} rx={26} fill={NEON.panel2} {...O} strokeWidth={3} />
        <NeonLine d={rectPath(-400, -200, 800, 400, 26)} color={NEON.blue} w={3.4} draw={Math.min(1, pop(now, T.fbi) * 1.15)} />
        <Txt x={0} y={-152} t="THE FBI SUGGESTS" size={34} color={NEON.cyan} />
        <Txt x={0} y={-40} t="Create a secret word" size={48} />
        <Txt x={0} y={30} t="or phrase with your family" size={48} />
        <g opacity={pop(now, T.silly)}>
          <Txt x={0} y={130} t="make it silly · never post it online" size={32} color={PAL.coral} />
        </g>
      </g>
    )}
  </g>
);
const SafeWordSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const ask = pop(now, T.askWord);
  const silent = pop(now, T.wontKnow);
  return (
    <g>
      <Bg c="#140B22" />
      <Ethan x={420} y={980} scale={1.3} expression="happy" leftArm={14} rightArm={14} />
      <Friend x={720} y={980} scale={1.3} expression="happy" leftArm={14} rightArm={14} />
      <Speech x={420} y={300} lines={["Purple pancake?"]} tx={420} ty={500} p={pop(now, T.purple)} size={36} />
      <Speech x={760} y={200} lines={["Disco walrus!"]} tx={720} ty={500} p={pop(now, T.disco)} size={36} />
      {/* the cloned voice can't answer */}
      <g opacity={pop(now, T.voiceClaims)}>
        <rect x={1180} y={240} width={560} height={640} rx={30} fill="#262E4E" {...O} strokeWidth={3} />
        <rect x={1200} y={270} width={520} height={580} rx={18} fill="#0B1421" stroke="none" />
        <Txt x={1460} y={330} t="“IT'S ME! I NEED HELP!”" size={32} color={PAL.coral} />
        {ask > 0.01 && (
          <g opacity={Math.min(1, ask)}>
            <rect x={1240} y={420} width={440} height={90} rx={22} fill="#0E1B2A" {...O} strokeWidth={2} />
            <Txt x={1460} y={478} t="What's our word?" size={34} />
          </g>
        )}
        {silent > 0.01 && (
          <g opacity={Math.min(1, silent)}>
            <Txt x={1460} y={680} t="…?" size={130} color="#7480A6" />
            <Txt x={1460} y={800} t="A CLONE WON'T KNOW IT" size={32} color={PAL.navy} />
          </g>
        )}
      </g>
    </g>
  );
};
const SecondEyes: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D1F26" />
    <Ethan x={600} y={980} scale={1.45} facing={1} expression="neutral" hold={<Phone x={0} y={0} s={1.2} glow />} />
    <Friend x={960} y={980} scale={1.45} facing={-1} expression={now > T.friend + 0.6 ? "worried" : "neutral"} leftArm={14} rightArm={now > T.friend + 0.6 ? 60 : 14} />
    <Speech x={1240} y={330} lines={["Hmm. That app", "looks wrong."]} tx={1000} ty={470} p={pop(now, T.friend + 0.6)} size={36} />
    <Chip x={960} y={110} t="SHOW IT TO ONE CALM PERSON OUTSIDE" p={pop(now, T.showIt)} size={42} color={PAL.paper} fill={PAL.teal} />
    <Chip x={1520} y={700} t="EXETER: MANY VICTIMS HID IT" p={pop(now, T.hid)} size={34} color={PAL.paper} fill={PAL.navy} />
    <Chip x={1520} y={800} t="SCAMS WORK BEST IN SECRET" p={pop(now, T.secret)} size={34} color={PAL.paper} fill={PAL.coral} />
    <Stamp x={1520} y={930} t="SPELL BROKEN" p={pop(now, T.spell + 0.4)} size={42} color={PAL.teal} rot={-4} />
  </g>
);

// ================================================================ B · skit 8 (full screen)
const SkitWord: React.FC<{ readonly now: number }> = ({ now }) => {
  const w1 = pop(now, T.allMoney - 0.1);
  const strike = smooth(ramp(now, T.literally + 0.6, T.literally + 1.2));
  const w2 = pop(now, T.broccoli);
  return (
    <g>
      <Flat>
        {/* a small whiteboard on an easel */}
        <rect x={1180} y={240} width={600} height={400} rx={14} fill="#0B0E1C" {...O} strokeWidth={4} />
        <path d="M 1300 640 L 1250 900 M 1660 640 L 1710 900" stroke="#2A3266" strokeWidth={12} strokeLinecap="round" />
        <Txt x={1480} y={300} t="OUR SAFE WORD" size={34} color={NEON.text2} />
        {w1 > 0.01 && (
          <g opacity={Math.min(1, w1)}>
            <Txt x={1480} y={390} t="give me all your money" size={34} color={PAL.navy} font="Comic Sans MS, cursive" />
            {strike > 0.01 && <path d={`M 1240 380 L ${lerp(1240, 1720, strike)} 380`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" />}
          </g>
        )}
        {w2 > 0.01 && (
          <g opacity={Math.min(1, w2)}>
            <Txt x={1480} y={500} t="broccoli tax return" size={40} color={PAL.teal} font="Comic Sans MS, cursive" />
          </g>
        )}
        <PinkBrain x={1000} y={900} scale={0.9} mood={now > T.happily ? "smug" : now > T.literally ? "wince" : "happy"} leftArm={30} rightArm={now > T.easy && now < T.literally ? 120 : now > T.newWord ? 120 : 30} look={-0.4} />
        <Ethan x={420} y={900} scale={1.35} facing={1} expression={now > T.literally && now < T.newWord ? "worried" : "neutral"} leftArm={14} rightArm={now > T.literally && now < T.newWord ? 70 : 20} />
      </Flat>
    </g>
  );
};

// ================================================================ C · the close
const ShoeboxFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s01-shoebox.jpg" dim={0.15}>
    <Chip x={960} y={100} t="SO, HOW DO SCAMMERS STEAL YOUR MONEY?" p={pop(now, T.howDo + 0.3)} size={44} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={930} t="NOT WITH YOUR BANK ACCOUNT" p={pop(now, T.notBank)} size={38} />
  </FlowSlide>
);
const LeversSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const L = [
    { t: "TRUST", a: T.trust + 0.3 },
    { t: "FEAR", a: T.fear },
    { t: "KINDNESS", a: T.kindness },
    { t: "HOPES", a: T.hopes + 0.2 },
  ];
  return (
    <g>
      <Bg c="#130D26" />
      <Chip x={960} y={110} t="THEY START WITH YOU" p={pop(now, T.trust)} size={44} color={PAL.paper} fill={PAL.navy} />
      {L.map((l, i) => {
        const pulled = smooth(ramp(now, l.a, l.a + 0.4));
        const x = 330 + i * 420;
        return (
          <g key={l.t} transform={`translate(${x} 760)`} opacity={0.5 + 0.5 * pop(now, l.a - 0.4)}>
            <rect x={-130} y={0} width={260} height={80} rx={14} fill="#7480A6" {...O} strokeWidth={3} />
            <g transform={`rotate(${lerp(-15, 35, pulled)})`}>
              <path d="M 0 10 L 0 -300" stroke={INK} strokeWidth={16} strokeLinecap="round" />
              <circle cx={0} cy={-310} r={40} fill={[PAL.blue, PAL.coral, PAL.teal, PAL.mustard][i]} {...O} strokeWidth={3} />
            </g>
            <Txt x={0} y={56} t={l.t} size={38} />
          </g>
        );
      })}
    </g>
  );
};
const StepsSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const S = [
    { t: "PANIC", a: T.lever },
    { t: "ONE SMALL YES", a: T.smallYes },
    { t: "FAKE PROOF", a: T.proof },
    { t: "ISOLATION", a: T.away },
  ];
  return (
    <g>
      <Bg c="#0C1224" />
      {S.map((s, i) => (
        <g key={s.t}>
          <IconCard x={300 + i * 440} y={500} p={pop(now, s.a)} label={s.t} w={360}>
            {i === 0 && (
              <g>
                <circle r={54} fill={PAL.coral} {...O} strokeWidth={3} />
                <circle r={34} fill="#100B21" {...O} strokeWidth={2} />
              </g>
            )}
            {i === 1 && <path d="M -80 50 L -80 10 L -20 10 L -20 -30 L 40 -30 L 40 -70 L 90 -70" fill="none" stroke={PAL.navy} strokeWidth={10} strokeLinejoin="round" />}
            {i === 2 && (
              <g>
                <rect x={-80} y={-54} width={160} height={108} rx={10} fill="#0D1A28" {...O} strokeWidth={2.4} />
                <Txt x={0} y={10} t="PROOF?" size={30} color={PAL.coral} />
              </g>
            )}
            {i === 3 && (
              <g>
                <circle r={20} cx={0} cy={-20} fill="#0B0E1C" {...O} strokeWidth={2.4} />
                <circle r={70} fill="none" stroke={PAL.navy} strokeWidth={6} strokeDasharray="12 10" />
              </g>
            )}
          </IconCard>
          {i < 3 && pop(now, S[i + 1].a) > 0.01 && <path d={`M ${300 + i * 440 + 190} 500 L ${300 + i * 440 + 250} 500`} stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" />}
        </g>
      ))}
    </g>
  );
};
const HumanSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#120C24" />
    <Ethan x={760} y={980} scale={1.5} expression="happy" leftArm={14} rightArm={40} />
    <Friend x={1100} y={980} scale={1.5} facing={-1} expression="happy" leftArm={40} rightArm={14} />
    <PinkBrain x={430} y={980} scale={0.75} mood="happy" leftArm={120} rightArm={120} />
    {[0, 1, 2].map((i) => (
      <Heart key={i} x={930 + (i - 1) * 90} y={330 - (i === 1 ? 40 : 0)} s={1.6 * Math.min(1, pop(now, T.love + i * 0.2))} />
    ))}
    <Chip x={960} y={110} t="NOT FOOLISH. HUMAN." p={pop(now, T.notFoolish + 0.4)} size={50} color={PAL.paper} fill={PAL.navy} />
    <Chip x={1500} y={560} t="WIRED TO TRUST · HELP · PROTECT" p={pop(now, T.human + 0.4)} size={32} />
  </g>
);
const StringsSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const cut = smooth(ramp(now, T.harder, T.harder + 0.8));
  return (
    <g>
      <Bg c="#0D1F26" />
      <rect x={560} y={130} width={800} height={30} rx={12} fill="#2A3266" {...O} strokeWidth={3} />
      {[-1, 1].map((sd) => (
        <g key={sd}>
          <path d={`M ${960 + sd * 260} 160 L ${960 + sd * 260} ${lerp(560, 300, cut)}`} stroke="#434C69" strokeWidth={4} strokeDasharray={cut > 0.05 ? "16 10" : undefined} />
          {cut > 0.05 && <path d={`M ${960 + sd * 260} ${lerp(600, 760, cut)} L ${960 + sd * 260} 600`} stroke="#434C69" strokeWidth={4} opacity={1 - cut} />}
        </g>
      ))}
      <Ethan x={960} y={1000} scale={1.6} expression={cut > 0.5 ? "happy" : "neutral"} leftArm={cut > 0.5 ? 140 : 70} rightArm={cut > 0.5 ? 140 : 70} />
      <Chip x={960} y={260} t="ONCE YOU SEE THE STRINGS…" p={pop(now, T.strings + 0.3)} size={42} color={PAL.navy} fill="#0B0E1C" />
      <Chip x={1550} y={560} t="…THEY'RE HARD TO PULL" p={pop(now, T.harder + 0.4)} size={40} color={PAL.paper} fill={PAL.teal} />
    </g>
  );
};
const PostersSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#15367E" />
    {[
      { src: "scam/posters/story07.jpg", t: "HOW BRAINWASHING ACTUALLY WORKS", a: T.brainwash, x: 500, rot: -2 },
      { src: "scam/posters/story09.jpg", t: "WHAT TOTAL ISOLATION DOES TO YOUR BRAIN", a: T.isolation, x: 1420, rot: 2 },
    ].map((p) => {
      const k = pop(now, p.a - 0.2);
      return k > 0.01 ? (
        <g key={p.src} transform={`translate(${p.x} 470) rotate(${p.rot}) scale(${Math.min(1.03, k)})`}>
          <rect x={-410} y={-250} width={820} height={600} rx={18} fill="#0B0E1C" {...O} strokeWidth={3} />
          <SvgImg src={p.src} x={-384} y={-226} w={768} h={432} fit="slice" />
          <rect x={-384} y={-226} width={768} height={432} fill="none" {...O} />
          <Txt x={0} y={262} t={p.t} size={p.t.length > 32 ? 28 : 32} color={PAL.navy} />
          <Txt x={0} y={310} t="▶ on Bazinga Reality" size={26} color={NEON.text2} />
        </g>
      ) : null;
    })}
  </g>
);
const EndSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#130D26" />
    {[
      { t: "HANG UP · CALL BACK", c: PAL.blue, a: T.finalRules },
      { t: "STOP: SECRET + HURRY + STRANGE PAYMENT", c: PAL.coral, a: T.finalRules + 0.5 },
      { t: "CHECK WITH SOMEONE YOU TRUST", c: PAL.teal, a: T.finalRules + 1.1 },
    ].map((r, i) => (
      <Chip key={r.t} x={960} y={230 + i * 130} t={r.t} p={pop(now, r.a)} size={44} color={PAL.paper} fill={r.c} />
    ))}
    {pop(now, T.subscribe) > 0.01 && (
      <g transform={`translate(960 780) scale(${Math.min(1.04, pop(now, T.subscribe))})`}>
        <rect x={-300} y={-70} width={600} height={140} rx={70} fill="#FF3B3B" {...O} strokeWidth={4} />
        <Txt x={0} y={22} t="SUBSCRIBE" size={64} color={NEON.white} />
        <Txt x={0} y={150} t="real science · ridiculous drawings" size={36} color={PAL.navy} />
      </g>
    )}
  </g>
);

// ================================================================ scenes
const DIVES_A: readonly Dive[] = [{ in: T.rule2 - 0.2, out: T.rule3 - 0.3 }];
const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: SLIDES_P10[SLIDES_P10.length - 1].C },
  { at: T.rule1 + 0.45, C: Rule1Card },
  { at: T.rule1 + 1.4, C: Rule1Slide },
  { at: T.callBack - 0.1, C: CallBackSlide },
  { at: T.fakeId - 0.2, C: SwitchSlide },
  { at: T.oneStep - 0.1, C: EveryScamX },
  { at: T.rule2 - 0.65, C: Rule2Slide },
  { at: T.rule3 + 0.9, C: Rule3Slide },
  { at: T.purple - 0.6, C: SafeWordSlide },
  { at: T.before - 0.1, C: SecondEyes },
];
const FILL_SK = { at: T.skit - 0.75, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_HQ = { at: T.skitEnd + 0.15, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };

// ---- shooting stars (v2 round 3 rules): HQ screen around the RULE 2 dive → the lamp in skit 8 → HQ screen / binder / screen.
export const P11A_STARS = sparkPlan([
  [PART10_END, DIVES_A[0].in, "hqscreen"],
  [DIVES_A[0].out + DD, FILL_SK.at, "hqscreen"],
]);
export const P11B_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_HQ.at, "lamp"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={[WIDE]} slides={SLIDES_A} dives={DIVES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={8} lit={0.5 + 0.5 * Math.sin(now * 5)} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.rule3 ? "happy" : "thinking"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P11A_STARS}>
        <Svg>{now < FILL_SK.at ? hq : <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitWord now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={560} y={560} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = skit;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1480} y={440} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#0F2E2A" }}>
      <SparkPlan now={now} wins={P11B_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · THE SAFE WORD" pop={win(now, T.skit - 0.1, T.newWord, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const TO_DESK = { a: T.strings - 0.2, b: T.strings + 1.2 };
const BACK = { a: T.brainwash - 1.4, b: T.brainwash };
const HQ_KEYS: readonly CamKey[] = [
  [REV_HQ.at, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.a, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.b, DESK[1], DESK[2], DESK[3]],
  [BACK.a, DESK[1], DESK[2], DESK[3]],
  [BACK.b, WIDE[1], WIDE[2], WIDE[3]],
];
const SLIDES_C: readonly Slide[] = [
  { at: -1e9, C: ShoeboxFlow },
  { at: T.trust - 0.1, C: LeversSlide },
  { at: T.lever - 0.1, C: StepsSlide },
  { at: T.notFoolish - 0.1, C: HumanSlide },
  { at: T.strings - 0.3, C: StringsSlide },
  { at: T.brainwash - 0.6, C: PostersSlide },
  { at: T.finalRules - 0.1, C: EndSlide },
];
export const P11C_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, TO_DESK.a, "hqscreen"],
  [TO_DESK.b, BACK.a, "binder"],
  [BACK.b, VOICE_END, "hqscreen"],
]);
const SceneC: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toDesk = smooth(ramp(now, TO_DESK.a, TO_DESK.b));
  const back = smooth(ramp(now, BACK.a, BACK.b));
  const tr = toDesk * (1 - back);
  const hx = lerp(SPOT.screen, SPOT.desk, tr);
  const walking = (now > TO_DESK.a && now < TO_DESK.b) || (now > BACK.a && now < BACK.b);
  const lock = pop(now, TO_DESK.b);
  const hq = (
    <HQStage now={now} keys={HQ_KEYS} slides={SLIDES_C}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={now > TO_DESK.b ? 0 : 8} lit={0.5} />
      {lock > 0.01 && (
        <g opacity={Math.min(1, lock)}>
          <Padlock x={BINDER.x + 4} y={BINDER.y - 28} s={0.9} />
        </g>
      )}
      <Chip x={BINDER.x} y={300} t="THE PLAYBOOK: CLOSED" p={pop(now, TO_DESK.b + 0.2) * (1 - smooth(ramp(now, BACK.a, BACK.a + 0.4)))} size={50} color={PAL.paper} fill={PAL.teal} />
      <HostLive
        now={now}
        x={hx}
        y={HQ_FEET}
        scale={0.7}
        facing={walking ? (now < TO_DESK.b ? -1 : 1) : tr > 0.5 ? -1 : 1}
        mood={now > T.notFoolish ? "happy" : "thinking"}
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
      <SparkPlan now={now} wins={P11C_STARS}>
        <Svg>{body}</Svg>
      </SparkPlan>
      {/* the last 2 s fade to black (the join fades the audio with it) */}
      {now >= VOICE_END && <AbsoluteFill style={{ background: "#1B2037", opacity: clamp01((now - VOICE_END) / 2) }} />}
    </AbsoluteFill>
  );
};

export const CH8B_SCENES: SceneDef[] = [
  { from: PART10_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_HQ.at, C: SceneB },
  { from: REV_HQ.at, to: FILM_END, C: SceneC },
];

export const CH8B_SFX: SfxCue[] = [
  { at: T.rule1 + 0.45, name: "ding" },
  { at: T.rule1 + 1.4, name: "swipe" },
  { at: T.anyCall, name: "pop-small" },
  { at: T.scared, name: "pop-small" },
  { at: T.yourBank, name: "pop-small" },
  { at: T.crying, name: "pop-small" },
  { at: T.hangUp, name: "click" },
  { at: T.tenMin, name: "clock-tick" },
  { at: T.calmDown, name: "sparkle-twinkle" },
  { at: T.callBack - 0.1, name: "camera-shutter" },
  { at: T.backOfCard, name: "swipe" },
  { at: T.never, name: "pop" },
  { at: T.fakeId - 0.2, name: "camera-shutter" },
  { at: T.deepfake, name: "camera-shutter" },
  { at: T.oneStep - 0.1, name: "swipe" },
  { at: T.oneStep + 0.9, name: "pop-small" },
  { at: T.oneStep + 1.7, name: "pop-small" },
  { at: DIVES_A[0].in, name: "whoosh" },
  { at: T.secrecy, name: "pop" },
  { at: T.stop, name: "slam" },
  { at: T.realBanks, name: "swipe" },
  { at: T.teller, name: "pop-small" },
  { at: T.pocket, name: "pop-small" },
  { at: T.family, name: "pop-small" },
  { at: T.protect, name: "swipe" },
  { at: T.giftCards, name: "pop-small" },
  { at: T.giftCards + 0.9, name: "pop-small" },
  { at: T.install, name: "swipe" },
  { at: T.over - 0.1, name: "click" },
  { at: T.over + 0.2, name: "pop" },
  { at: DIVES_A[0].out, name: "whoosh-soft" },
  { at: T.rule3 + 0.3, name: "ding" },
  { at: T.fbi - 0.1, name: "camera-shutter" },
  { at: T.silly, name: "pop-small" },
  { at: T.purple, name: "pop" },
  { at: T.disco, name: "pop" },
  { at: T.askWord, name: "pop-small" },
  { at: T.wontKnow, name: "power-down" },
  { at: T.before - 0.1, name: "swipe" },
  { at: T.friend + 0.6, name: "pop-small" },
  { at: T.hid, name: "pop-small" },
  { at: T.spell + 0.4, name: "ding" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.allMoney - 0.1, name: "marker" },
  { at: T.literally + 0.6, name: "marker" },
  { at: T.broccoli, name: "marker" },
  { at: FILL_HQ.at, name: "whoosh" },
  { at: T.howDo + 0.3, name: "pop" },
  { at: T.trust + 0.3, name: "click" },
  { at: T.fear, name: "click" },
  { at: T.kindness, name: "click" },
  { at: T.hopes + 0.2, name: "click" },
  { at: T.lever, name: "pop-small" },
  { at: T.smallYes, name: "pop-small" },
  { at: T.proof, name: "pop-small" },
  { at: T.away, name: "pop-small" },
  { at: T.notFoolish + 0.4, name: "sparkle-twinkle" },
  { at: TO_DESK.a, name: "whoosh-soft" },
  { at: T.harder, name: "pop" },
  { at: TO_DESK.b, name: "stone-grind" },
  { at: BACK.a, name: "whoosh-soft" },
  { at: T.brainwash - 0.2, name: "pop" },
  { at: T.isolation - 0.2, name: "pop" },
  { at: T.finalRules - 0.1, name: "swipe" },
  { at: T.subscribe, name: "ding" },
];
