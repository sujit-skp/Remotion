// Story 11 · Part 6: Ch 4 "Fake the proof" acts two and three, FBI numbers, gift cards, SKIT 4 (the Atlantis hackers),
// then CHAPTER 5 "Fatten the pig" open (sha zhu pan, the piggy bank, $8.6 B, ages).
// From "Act two. Your bank." (PART5_END) to "…people over sixty still lost the most money." (PART6_END).
//  A  inside the HQ screen dive (Part 5's last frame = the laptop room) → ACT 2 lit → two callers, same case number →
//     the "safe account" arrow + "don't mention it to anyone"
//  B  pull out to HQ (Trump at the screen) at "Act three": ACT 3 lit → the official-looking letter (wonky seal) → FBI
//     pies (almost half / two thirds) → FBI San Francisco quote → $2.1 B → Flow s06 gift cards → dive: the "security
//     voucher" card, numbers read down the line → out: FTC quote card
//  C  coral wipe → SKIT 4 at the kitchen table, full screen (no Trump): black box, Atlantis, 42 gift cards, coin scratching
//  D  coral wipe → HQ: lights down ("days at most") → a friendly "Good morning" phone → desk: PAGE FIVE, tab 5 →
//     sha zhu pan · pig butchering → the piggy bank fattened, then locked → $8.6 B → ages (complaints 30s–40s, losses 60+)
// Facts: review.md (FBI IC3 Phantom Hacker PSA 2023: act two/three, Federal Reserve, letters, "don't tell anyone", over-60
// share; FBI San Francisco quote 2023; IC3 2025 tech support ≈ $2.1 B, investment ≈ $8.6 B; IC3 2023 crypto-investment
// complaints by age; FTC gift-card rule). Numbers only as the narration says them; no invented bar heights.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Speech, Svg } from "../lib/bits";
import { Caller, Ethan, INK, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SPOT } from "../lib/hq";
import { Bg, DD, Dive, FlowSlide, HQStage, Laptop, NumberCard, O, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { PinkBrain, pinkHandAt } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { Flat } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, SafeShot, screenPos, useSid } from "../lib/view";
import { at, endOf } from "../lib/words";
import { DESK, LaptopSlide, PART5_END, ThreeActs, WIDE } from "../part5/ch3b";

const A0 = PART5_END;
export const T6 = {
  act2: at("Act two", A0),
  yourBank: at("Your bank", A0),
  techSays: at("The tech helper says", A0),
  second: at("Then a second person calls", A0),
  fraudTeam: at("fraud team", A0),
  different: at("This voice is different", A0),
  caseNum: at("they know the case number", A0),
  twoDiff: at("two different people telling", A0),
  feelsProof: at("feels like proof", A0),
  move: at("They tell you to move your money", A0),
  safe: at("safe account", A0),
  fbiWarns: at("the FBI warns", A0),
  notMention: at("not to mention it to anyone", A0),
  act3: at("Act three", A0),
  gov: at("The government", A0),
  third: at("A third caller claims", A0),
  fed: at("the Federal Reserve", A0),
  letter: at("Some victims even get a letter", A0),
  official: at("official-looking paper", A0),
  according: at("According to the FBI", A0),
  half: at("almost half of the victims", A0),
  twoThirds: at("two thirds of the money lost", A0),
  sf: at("The FBI's San Francisco office", A0),
  attentive: at("The criminals are using", A0),
  notSmall: at("And it isn't small", A0),
  in2025: at("In 2025, Americans reported", A0),
  billion: at("two point one billion", A0),
  strangest: at("And here's the strangest part", A0),
  giftCards: at("is gift cards", A0),
  calm: at("Calm, at home", A0),
  never: at("the gift card is never just", A0),
  voucher: at("It's a security voucher", A0),
  token: at("a special token", A0),
  readOut: at("the moment you read out the numbers", A0),
  theirs: at("the money is theirs", A0),
  ftc: at("The FTC says it plainly", A0),
  noReal: at("No real business", A0),
  // skit 4
  skit: at("Brain! The computer man", A0),
  blackBox: at("opened a black box", A0),
  atlantis: at("hackers from Atlantis", A0),
  scrolling: at("Look how fast the letters are scrolling", A0),
  science: at("That means it's real science", A0),
  protect: at("He says to protect the money", A0),
  fortyTwo: at("forty two gift cards", A0),
  coin: at("scratch them with a coin", A0),
  ofCourse: at("Of course", at("scratch them with a coin", A0)),
  allergic: at("allergic to scratched silver foil", A0),
  scratching: at("Start scratching", A0),
  skitEnd: endOf("Start scratching", A0),
  // back at HQ
  moves: at("The Phantom Hacker moves fast", A0),
  daysAtMost: at("days at most", A0),
  whatIf: at("But what if a scammer didn't rush you", A0),
  weeks: at("spent weeks, even months", A0),
  kindest: at("the kindest friend in your life", A0),
  kindestEnd: endOf("the kindest friend in your life first", A0),
  networks: at("Criminal networks in Southeast Asia", A0),
  farming: at("have a farming name", A0),
  shaZhu: at("Sha zhu pan", A0),
  pigB: at("Pig butchering", A0),
  isPig: at("The victim is the pig", A0),
  fattened: at("the pig is fattened", A0),
  friendship: at("with friendship", A0),
  attention: at("attention and trust", A0),
  slaughter: at("Then comes the slaughter", A0),
  fakeInv: at("moved into a fake investment", A0),
  inv2025: at("In 2025, investment fraud", A0),
  eightSix: at("About eight point six billion", A0),
  notOnly: at("And this isn't only a scam", A0),
  thirties: at("people in their thirties and forties", A0),
  though: at("Though people over sixty", A0),
  end: endOf("still lost the most money", A0),
};
const T = T6;
/** A settled pop start (pop() runs a spring frame by frame — never pass -1e9). */
const PAST = A0 - 5;
export const PART6_END = (T.end + at("To see how the fattening", A0)) / 2;

// ================================================================ small props
const CASE = "CASE #7741";
/** A video-call panel (slide coords) with a caller inside, clipped; `title` on the dark bar. */
const CallPanel: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly n: number; readonly title: string; readonly facing: 1 | -1; readonly talk?: boolean }> = ({ x, y, w, h, p, n, title, facing, talk }) => {
  const sid = useSid();
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${Math.min(1.04, p)}) translate(${-x - w / 2} ${-y - h / 2})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={x + 8} y={y + 8} width={w} height={h} rx={22} fill={INK} opacity={0.15} stroke="none" />
      <rect x={x} y={y} width={w} height={h} rx={22} fill="#15367E" {...O} strokeWidth={3} />
      <NeonLine d={rectPath(x, y, w, h, 22)} color={NEON.blue} w={3} draw={Math.min(1, p * 1.15)} />
      <clipPath id={`cp${sid}`}>
        <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} rx={14} />
      </clipPath>
      <g clipPath={`url(#cp${sid})`}>
        <rect x={x + 14} y={y + 14} width={w - 28} height={h - 28} fill="#246BFD" stroke="none" />
        <Caller x={x + w / 2} y={y + h + 70} scale={1.05} n={n} facing={facing} expression={talk ? "smug" : "happy"} leftArm={14} rightArm={30} />
        <rect x={x + 14} y={y + 14} width={w - 28} height={52} fill="#15367E" opacity={0.9} stroke="none" />
      </g>
      <Txt x={x + w / 2} y={y + 50} t={title} size={30} color={NEON.white} />
    </g>
  );
};

/** A gift card (centre 0,0, ~ w 300 × h 190 at s = 1). `label` sits on the face. */
const GiftCard: React.FC<{ readonly s?: number; readonly rot?: number; readonly label?: string; readonly glow?: number; readonly back?: number; readonly scratched?: number }> = ({ s = 1, rot = 0, label = "GIFT CARD", glow = 0, back = 0, scratched = 0 }) => {
  // back: 0 = face, 1 = back (flip by squashing x)
  const sx = Math.abs(Math.cos(back * Math.PI));
  const showBack = back > 0.5;
  return (
    <g transform={`rotate(${rot}) scale(${s * Math.max(0.02, sx)} ${s})`}>
      {glow > 0.01 && <rect x={-176} y={-118} width={352} height={236} rx={34} fill={NEON.pink} opacity={0.3 * glow} stroke="none" />}
      <rect x={-150} y={-95} width={300} height={190} rx={20} fill={showBack ? "#130D26" : PAL.coral} {...O} strokeWidth={3} />
      {!showBack && (
        <g>
          <path d="M -150 -20 L 150 -20" stroke={NEON.white} strokeWidth={14} opacity={0.9} />
          <path d="M 40 -95 L 40 95" stroke={NEON.white} strokeWidth={14} opacity={0.9} />
          <path d="M 40 -20 q -34 -46 -62 -22 q -10 22 62 22 q 34 -46 62 -22 q 10 22 -62 22" fill="none" stroke={NEON.white} strokeWidth={8} />
          <rect x={-136} y={36} width={170} height={44} rx={10} fill="#100B21" {...O} strokeWidth={2} />
          <Txt x={-51} y={66} t={label} size={label.length > 12 ? 17 : 22} color={PAL.navy} />
        </g>
      )}
      {showBack && (
        <g>
          <rect x={-150} y={-70} width={300} height={34} fill="#2A3357" stroke="none" />
          <rect x={-120} y={4} width={240} height={50} rx={8} fill="#171E3C" {...O} strokeWidth={2} />
          <g opacity={scratched}>
            <rect x={-120} y={4} width={240} height={50} rx={8} fill="#100B21" {...O} strokeWidth={2} />
            <Txt x={0} y={39} t="8274 6619 0352" size={28} color={INK} />
          </g>
        </g>
      )}
    </g>
  );
};

const Coin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={22} fill="#00FFA3" {...O} strokeWidth={2} />
    <circle r={14} fill="none" stroke="#2C346B" strokeWidth={2.4} />
  </g>
);

const Vault: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-160} y={-160} width={320} height={320} rx={26} fill="#7985A9" {...O} strokeWidth={3} />
    <circle r={100} fill="#131A33" {...O} strokeWidth={3} />
    <circle r={30} fill="#5D6A91" {...O} strokeWidth={2.4} />
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <path key={a} d={`M ${30 * Math.cos((a * Math.PI) / 180)} ${30 * Math.sin((a * Math.PI) / 180)} L ${84 * Math.cos((a * Math.PI) / 180)} ${84 * Math.sin((a * Math.PI) / 180)}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
    ))}
  </g>
);

const Pie: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly k: number; readonly frac: number; readonly color: string }> = ({ x, y, r, k, frac, color }) => {
  const f = frac * k;
  const a = f * Math.PI * 2;
  const ex = x + r * Math.sin(a);
  const ey = y - r * Math.cos(a);
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill="#10162B" {...O} strokeWidth={3} />
      {f > 0.002 && <path d={`M ${x} ${y} L ${x} ${y - r} A ${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${ex} ${ey} Z`} fill={color} {...O} strokeWidth={3} />}
    </g>
  );
};

/** A piggy bank (centre 0,0; `fat` 0–1 makes it rounder). */
const Piggy: React.FC<{ readonly fat: number; readonly locked: number }> = ({ fat, locked }) => {
  const rx = 150 + 50 * fat;
  const ry = 110 + 36 * fat;
  return (
    <g>
      {[-1, 1].map((sd) => (
        <rect key={sd} x={sd * rx * 0.5 - 18} y={ry - 24} width={36} height={60} rx={10} fill="#E0307A" {...O} strokeWidth={2.6} />
      ))}
      <ellipse cx={0} cy={0} rx={rx} ry={ry} fill="#FF5CA8" {...O} strokeWidth={3} />
      <path d={`M ${-rx * 0.45} ${-ry * 0.9} L ${-rx * 0.3} ${-ry - 40} L ${-rx * 0.12} ${-ry * 0.95} Z`} fill="#E0307A" {...O} strokeWidth={2.6} />
      <ellipse cx={rx - 6} cy={10} rx={34} ry={28} fill="#E0307A" {...O} strokeWidth={2.6} />
      <circle cx={rx - 16} cy={6} r={5} fill="#3A0E22" stroke="none" />
      <circle cx={rx + 6} cy={6} r={5} fill="#3A0E22" stroke="none" />
      <circle cx={rx * 0.42} cy={-ry * 0.32} r={8} fill="#3A0E22" stroke="none" />
      <rect x={-50} y={-ry - 6} width={100} height={14} rx={6} fill="#3A0E22" {...O} strokeWidth={2} />
      <path d={`M ${-rx} 0 q -40 -20 -26 -50`} fill="none" stroke={INK} strokeWidth={4} strokeLinecap="round" />
      {locked > 0.01 && (
        <g transform={`translate(0 ${-ry - 70 + 60 * (1 - Math.min(1, locked))})`} opacity={Math.min(1, locked)}>
          <path d="M -40 10 L -40 -22 Q -40 -64 0 -64 Q 40 -64 40 -22 L 40 10" fill="none" stroke="#434C69" strokeWidth={14} strokeLinecap="round" />
          <rect x={-62} y={0} width={124} height={100} rx={14} fill={PAL.mustard} {...O} strokeWidth={3} />
          <circle cx={0} cy={40} r={12} fill={INK} stroke="none" />
          <rect x={-5} y={44} width={10} height={30} fill={INK} stroke="none" />
        </g>
      )}
    </g>
  );
};

const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = PAL.coral }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 14 C -30 -6 -26 -30 -10 -30 C -2 -30 0 -22 0 -18 C 0 -22 2 -30 10 -30 C 26 -30 30 -6 0 14 Z" fill={c} {...O} strokeWidth={2} />
);

// ================================================================ A · act two (full screen inside the dive)
const Act2Slide: React.FC<{ readonly now: number }> = ({ now }) => <ThreeActs now={now} appear={PAST} helpers={PAST} active={2} />;
const Act3Slide: React.FC<{ readonly now: number }> = ({ now }) => <ThreeActs now={now} appear={PAST} helpers={PAST} active={now >= T.act3 ? 3 : 2} />;

const BankCallSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const left = pop(now, T.techSays - 0.1);
  const right = pop(now, T.second);
  const balloonL = pop(now, T.caseNum + 0.2);
  const balloonR = pop(now, T.caseNum + 0.6);
  const join = smooth(ramp(now, T.twoDiff, T.twoDiff + 1.0));
  const bx = (x0: number) => lerp(x0, 960, join);
  const by = lerp(640, 200, join);
  return (
    <g>
      <Bg c="#0D1827" />
      <CallPanel x={110} y={130} w={480} h={380} p={left} n={0} title="“TECH SUPPORT”" facing={1} />
      <CallPanel x={1330} y={130} w={480} h={380} p={right} n={1} title="“YOUR BANK” · FRAUD" facing={-1} talk={now > T.different} />
      <Chip x={1570} y={560} t="A DIFFERENT VOICE" p={life(now, T.different, T.caseNum + 0.2)} size={30} color={PAL.paper} fill={PAL.navy} />
      <Ethan x={960} y={1000} scale={1.3} expression={now > T.feelsProof ? "worried" : "neutral"} hold={<Phone x={0} y={0} s={1.2} glow />} />
      {/* the two case numbers: two puzzle halves that slot together */}
      {[
        { x0: 350, p: balloonL, half: -1 },
        { x0: 1570, p: balloonR, half: 1 },
      ].map(({ x0, p, half }) =>
        p > 0.01 ? (
          <g key={half} transform={`translate(${bx(x0)} ${by}) scale(${Math.min(1.04, p)})`} opacity={Math.min(1, p * 1.4)}>
            <path
              d={half < 0 ? "M -200 -50 L 0 -50 L 0 -22 Q 26 -22 26 0 Q 26 22 0 22 L 0 50 L -200 50 Z" : "M 0 -50 L 200 -50 L 200 50 L 0 50 L 0 22 Q 26 22 26 0 Q 26 -22 0 -22 Z"}
              fill={half < 0 ? "#100B21" : "#140D27"}
              {...O}
              strokeWidth={3}
            />
            <Txt x={half * 106 + (half > 0 ? 14 : 0)} y={12} t={CASE} size={30} color={PAL.navy} />
          </g>
        ) : null
      )}
      <Chip x={960} y={90} t="TWO PEOPLE · ONE STORY" p={life(now, T.twoDiff + 0.6, T.move - 0.3)} size={38} color={PAL.paper} fill={PAL.navy} />
      <Stamp x={960} y={330} t="FEELS LIKE PROOF" p={life(now, T.feelsProof, T.move - 0.3)} size={46} color={PAL.coral} rot={-4} />
    </g>
  );
};

const SafeSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const acc = pop(now, T.move - 0.2);
  const vault = pop(now, T.safe - 0.2);
  const flow = clamp01((now - T.safe) / 2.4);
  const caller = pop(now, T.fbiWarns - 0.3);
  return (
    <g>
      <Bg c="#0D2026" />
      {acc > 0.01 && (
        <g transform={`translate(420 400) scale(${Math.min(1.04, acc)})`}>
          <rect x={-230} y={-140} width={460} height={280} rx={24} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-230} y={-140} width={460} height={64} rx={24} fill={NEON.panel2} {...O} strokeWidth={3} />
          <Txt x={0} y={-96} t="YOUR ACCOUNT" size={34} color={NEON.cyan} />
          <Txt x={0} y={20} t={flow < 0.95 ? "$18,900.00" : "$0.00"} size={56} color={flow < 0.95 ? INK : PAL.coral} />
          <Txt x={0} y={90} t="savings" size={30} color={NEON.text2} />
        </g>
      )}
      {vault > 0.01 && (
        <g opacity={Math.min(1, vault)}>
          <Vault x={1500} y={390} s={Math.min(1.04, vault) * 0.9} />
          <Chip x={1500} y={620} t="“SAFE ACCOUNT”" p={vault} size={40} color={PAL.paper} fill={PAL.coral} />
        </g>
      )}
      {vault > 0.5 && (
        <g>
          <path d="M 690 400 Q 960 300 1330 390" fill="none" stroke={PAL.orange} strokeWidth={10} strokeDasharray="24 18" strokeLinecap="round" />
          <path d="M 1300 360 L 1350 392 L 1298 418" fill="none" stroke={PAL.orange} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
          {[0, 0.33, 0.66].map((o) => {
            const k = (flow * 2 + o) % 1;
            if (flow <= 0 || flow >= 1) return null;
            const x = lerp(700, 1320, k);
            const y = 400 - Math.sin(k * Math.PI) * 90;
            return <Coin key={o} x={x} y={y} s={0.9} />;
          })}
        </g>
      )}
      {caller > 0.01 && (
        <g opacity={Math.min(1, caller)}>
          <Caller x={760} y={1040} scale={0.95} n={1} facing={1} expression="smug" leftArm={14} rightArm={14} />
          <Speech x={1160} y={760} lines={["Don't mention this", "to anyone."]} tx={830} ty={700} p={pop(now, T.notMention - 0.2)} size={36} />
        </g>
      )}
      <Chip x={960} y={90} t="THE FBI WARNS: “TELL NO ONE”" p={pop(now, T.fbiWarns)} size={38} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

// ================================================================ B · act three at HQ (Trump at the screen)
const LetterSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const caller = pop(now, T.third - 0.1);
  const letter = pop(now, T.letter);
  const mag = smooth(ramp(now, T.official, T.official + 0.8));
  return (
    <g>
      <Bg c="#130D26" />
      <CallPanel x={110} y={170} w={520} h={420} p={caller} n={2} title="“GOVERNMENT AGENCY”" facing={1} />
      <Chip x={370} y={680} t="SOMETIMES: “THE FEDERAL RESERVE”" p={pop(now, T.fed)} size={30} color={PAL.paper} fill={PAL.navy} />
      {letter > 0.01 && (
        <g transform={`translate(1240 520) rotate(3) scale(${Math.min(1.04, letter)})`}>
          <rect x={-300} y={-380} width={600} height={760} rx={8} fill="#100A1F" {...O} strokeWidth={3} />
          {/* the seal: slightly off-centre and lopsided */}
          <g transform="translate(14 -270) rotate(-9)">
            <ellipse rx={74} ry={68} fill="#00FFA3" {...O} strokeWidth={3} />
            <ellipse rx={54} ry={50} fill="none" stroke="#2C346B" strokeWidth={4} strokeDasharray="10 7" />
            <path d="M -22 8 L 0 -26 L 20 10 Z" fill="#2C346B" stroke="none" />
          </g>
          <Txt x={0} y={-150} t="OFFICIAL NOTICE" size={44} color={PAL.navy} />
          {Array.from({ length: 7 }, (_, i) => (
            <path key={i} d={`M -220 ${-80 + i * 52} L ${i % 3 === 2 ? 120 : 220} ${-80 + i * 52}`} stroke="#171F3D" strokeWidth={10} strokeLinecap="round" />
          ))}
          <path d="M 60 320 q 30 -40 60 0 q 30 40 60 -10" fill="none" stroke={PAL.navy} strokeWidth={4} />
        </g>
      )}
      {mag > 0.01 && (
        <g opacity={mag} transform={`translate(${lerp(1500, 1290, mag)} ${lerp(420, 255, mag)})`}>
          <circle r={120} fill="#0B0E1C" fillOpacity={0.35} stroke={INK} strokeWidth={10} />
          <path d="M 86 86 L 170 170" stroke="#262D5D" strokeWidth={26} strokeLinecap="round" />
          <Chip x={-250} y={-60} t="LOOK CLOSER" p={1} size={30} color={PAL.paper} fill={PAL.coral} />
        </g>
      )}
    </g>
  );
};

const PieSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const k1 = smooth(ramp(now, T.half, T.half + 1.0));
  const k2 = smooth(ramp(now, T.twoThirds, T.twoThirds + 1.0));
  return (
    <g>
      <Bg c="#130D26" />
      <Txt x={960} y={130} t="FBI · PHANTOM HACKER REPORTS" size={48} color={PAL.navy} />
      <Pie x={560} y={520} r={230} k={k1} frac={0.47} color={PAL.blue} />
      <Pie x={1360} y={520} r={230} k={k2} frac={2 / 3} color={PAL.coral} />
      <g opacity={k1}>
        <Txt x={560} y={830} t="ALMOST HALF OF VICTIMS" size={40} />
        <Txt x={560} y={880} t="WERE OVER 60" size={40} color={PAL.blue} />
      </g>
      <g opacity={k2}>
        <Txt x={1360} y={830} t="THEY LOST TWO THIRDS" size={40} />
        <Txt x={1360} y={880} t="OF THE MONEY" size={40} color={PAL.coral} />
      </g>
    </g>
  );
};

const QuoteSlide: React.FC<{ readonly now: number; readonly t0: number; readonly lines: readonly string[]; readonly who: string; readonly bg: string; readonly color?: string }> = ({ now, t0, lines, who, bg, color = PAL.navy }) => {
  const p = pop(now, t0);
  return (
    <g>
      <Bg c={bg} />
      <g transform={`translate(960 520) scale(${Math.min(1.03, p)})`} opacity={Math.min(1, p * 1.4)}>
        <rect x={-760} y={-300} width={1520} height={600} rx={30} fill="#100B21" {...O} strokeWidth={3} />
        <Txt x={-690} y={-150} t="“" size={200} color={PAL.coral} anchor="start" />
        {lines.map((l, i) => (
          <Txt key={l} x={0} y={-110 + i * 92 + (3 - lines.length) * 46} t={l} size={66} color={color} />
        ))}
        <Txt x={0} y={240} t={who} size={36} color={NEON.text2} />
      </g>
    </g>
  );
};
const SfQuote: React.FC<{ readonly now: number }> = ({ now }) => (
  <QuoteSlide now={now} t0={T.sf + 0.2} lines={["The criminals are using", "the victims' own", "attentiveness against them."]} who="— FBI San Francisco, 2023" bg="#0E1A28" />
);
const TechBillion: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2128" />
    <Chip x={960} y={200} t="AND IT ISN'T SMALL" p={pop(now, T.notSmall + 0.2)} size={44} color={PAL.paper} fill={PAL.navy} />
    <NumberCard x={960} y={520} big="≈ $2.1 BILLION" line="TECH SUPPORT SCAMS · REPORTED IN 2025 (US)" p={pop(now, T.in2025 + 0.4)} w={1100} />
    <Chip x={960} y={760} t="SOURCE: FBI" p={pop(now, T.billion + 0.6)} size={30} color={PAL.paper} fill={PAL.navy} />
  </g>
);
const GiftFlow: React.FC<{ readonly now: number }> = ({ now }) => (
  <FlowSlide src="scam/flow/s06-gift-cards.jpg" dim={0.12}>
    <Chip x={960} y={120} t="THE “SAFE PLACE”: GIFT CARDS" p={pop(now, T.giftCards)} size={52} color={PAL.paper} fill={PAL.coral} />
  </FlowSlide>
);

/** Full screen in the dive: the card becomes a "voucher", flips, the numbers fly down the line. */
const VoucherSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const card = pop(now, T.calm);
  const label = now < T.token ? (now < T.voucher ? "GIFT CARD" : "SECURITY VOUCHER") : "SPECIAL TOKEN";
  const glow = win(now, T.voucher, T.readOut, 0.3, 0.4);
  const back = smooth(ramp(now, T.readOut - 0.4, T.readOut + 0.3));
  const scratched = smooth(ramp(now, T.readOut + 0.3, T.readOut + 0.9));
  const fly = clamp01((now - (T.readOut + 1.0)) / 1.6);
  return (
    <g>
      <Bg c="#250C1B" />
      <Chip x={960} y={100} t="NEVER “JUST A GIFT CARD”" p={life(now, T.never, T.readOut - 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />
      <g transform={`translate(600 500) scale(${Math.min(1.04, card) * 2.1})`}>
        <GiftCard label={label} glow={glow} back={back} scratched={scratched} />
      </g>
      {/* the phone line to the caller */}
      <path d="M 930 560 C 1100 700 1200 420 1380 520" fill="none" stroke="#434C69" strokeWidth={6} strokeDasharray="4 14" strokeLinecap="round" opacity={pop(now, T.readOut)} />
      <CallPanel x={1380} y={300} w={420} h={360} p={pop(now, T.readOut)} n={0} title="ON THE LINE" facing={-1} talk />
      {fly > 0 &&
        fly < 1 &&
        ["8274", "6619", "0352"].map((d, i) => {
          const k = clamp01(fly * 1.4 - i * 0.2);
          if (k <= 0 || k >= 1) return null;
          const x = lerp(930, 1380, k);
          const y = 560 + Math.sin(k * Math.PI * 1.2) * -120;
          return (
            <g key={d} transform={`translate(${x} ${y})`}>
              <rect x={-58} y={-26} width={116} height={52} rx={10} fill="#100B21" {...O} strokeWidth={2} />
              <Txt x={0} y={10} t={d} size={30} />
            </g>
          );
        })}
      <Stamp x={960} y={880} t="THE MONEY IS THEIRS" p={pop(now, T.theirs)} size={50} color={PAL.coral} rot={-3} />
    </g>
  );
};
const FtcQuote: React.FC<{ readonly now: number }> = ({ now }) => (
  <QuoteSlide now={now} t0={T.noReal - 0.2} lines={["No real business or government", "agency will ever tell you to buy", "a gift card to pay them."]} who="— FTC (US Federal Trade Commission)" bg="#1E1240" />
);

// ================================================================ C · skit 4 at the kitchen table (full screen)
const SK_LT = { x: 1420, y: 400, w: 300, h: 192 } as const;
const SKIT_KEYS: readonly CamKey[] = [
  [0, 1.25, 1150, 560],
  [T.fortyTwo - 0.3, 1.25, 1150, 560],
  [T.fortyTwo + 0.6, 1.4, 1150, 600],
];
const Terminal: React.FC<{ readonly now: number }> = ({ now }) => {
  const W = SK_LT.w;
  const H = SK_LT.h;
  const sid = useSid();
  const box = now > T.blackBox;
  const speed = now > T.scrolling ? 90 : 26;
  const off = ((now - T.blackBox) * speed) % 22;
  const glyph = "01 7f a3 9c 2e 44 b1 0d 5a e8 63 c2";
  return (
    <g>
      <rect x={0} y={0} width={W} height={H} fill="#0D1A28" stroke="none" />
      {box && (
        <g>
          <clipPath id={`tm${sid}`}>
            <rect x={0} y={0} width={W} height={H} />
          </clipPath>
          <rect x={0} y={0} width={W} height={H} fill="#15367E" stroke="none" />
          <g clipPath={`url(#tm${sid})`}>
            {Array.from({ length: 12 }, (_, i) => (
              <text key={i} x={10} y={i * 22 - off} fontFamily="Consolas, monospace" fontSize={13} fill="#00FFA3" stroke="none">
                {glyph.slice((i * 5) % 12) + " " + glyph.slice(0, (i * 5) % 12)}
              </text>
            ))}
          </g>
          {now > T.atlantis && (
            <g>
              <rect x={22} y={66} width={W - 44} height={58} rx={6} fill={NEON.red} stroke="none" />
              <Txt x={W / 2} y={90} t="HACKERS FROM ATLANTIS" size={17} color={NEON.white} />
              <Txt x={W / 2} y={113} t="DETECTED (!!)" size={15} color={NEON.white} />
            </g>
          )}
        </g>
      )}
    </g>
  );
};
const SkitKitchen: React.FC<{ readonly now: number }> = ({ now }) => {
  const pile = pop(now, T.fortyTwo);
  const scratch = now > T.scratching;
  const arm = scratch ? 70 + 14 * Math.sin(now * 16) : now > T.scrolling && now < T.protect ? 105 : 30;
  const flakes = scratch ? clamp01((now - T.scratching) / 0.6) : 0;
  const mood = scratch ? "panic" : now > T.ofCourse ? "smug" : now > T.scrolling ? "shock" : "neutral";
  return (
    <SafeShot now={now} keys={SKIT_KEYS} worldW={1920}>
      <Flat>
        <rect x={SK_LT.x + SK_LT.w / 2 - 60} y={SK_LT.y + SK_LT.h + 48} width={120} height={688 - (SK_LT.y + SK_LT.h + 48)} fill="#5A668C" {...O} strokeWidth={2} />
        <Laptop x={SK_LT.x} y={SK_LT.y} w={SK_LT.w} h={SK_LT.h} glow={now > T.atlantis ? NEON.red : "#0F222D"}>
          <Terminal now={now} />
        </Laptop>
        {/* 42 gift cards piled on the table, left of the laptop */}
        {pile > 0.01 && (
          <g transform={`translate(1395 688) scale(${Math.min(1.04, pile)})`}>
            {Array.from({ length: 6 }, (_, i) => (
              <g key={i} transform={`translate(${(i % 2) * 14 - 7} ${-14 - i * 13}) rotate(${(i % 3) * 5 - 5})`}>
                <rect x={-58} y={-12} width={116} height={24} rx={5} fill={i % 2 ? PAL.coral : PAL.mustard} {...O} strokeWidth={1.8} />
              </g>
            ))}
            <Chip x={0} y={52} t="×42" p={1} size={34} color={PAL.paper} fill={PAL.navy} />
          </g>
        )}
        <PinkBrain x={900} y={880} scale={0.9} mood={mood} leftArm={30} rightArm={arm} look={0.8} sweat={scratch}>
          {scratch && (
            <g transform={`translate(${pinkHandAt(1, arm).hx + 40} ${pinkHandAt(1, arm).hy - 6}) rotate(-12)`}>
              <GiftCard s={0.32} back={1} scratched={flakes} />
            </g>
          )}
        </PinkBrain>
        <Ethan
          x={1180}
          y={860}
          scale={1.25}
          sitting
          facing={1}
          expression={now > T.coin ? "worried" : "neutral"}
          hold={scratch ? <GiftCard s={0.22} back={1} scratched={flakes} /> : <Phone x={0} y={0} s={1.1} glow />}
          sweat={scratch ? 1 : 0}
        />
        {scratch &&
          Array.from({ length: 6 }, (_, i) => {
            const k = ((now - T.scratching) * 1.6 + i / 6) % 1;
            return <rect key={i} x={1180 + 30 + i * 6} y={600 + k * 220} width={7} height={5} fill="#AAB4CC" stroke="none" opacity={1 - k} />;
          })}
      </Flat>
    </SafeShot>
  );
};

// ================================================================ D · HQ: lights down, the friendly message, PAGE FIVE
const LightsDown: React.FC<{ readonly now: number }> = ({ now }) => {
  const dark = smooth(ramp(now, T.moves + 0.3, T.daysAtMost + 0.6)) * 0.55;
  return (
    <g>
      <ThreeActs now={now} appear={PAST} helpers={PAST} active={0} />
      <rect x={-40} y={-40} width={2000} height={1160} fill="#15367E" opacity={dark} stroke="none" />
      <Chip x={960} y={980} t="FEAR · FAKE PROOF · DAYS AT MOST" p={pop(now, T.daysAtMost - 0.6)} size={44} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};
const FriendPhone: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.whatIf + 0.2);
  const msg = pop(now, T.weeks - 0.3);
  const days = Math.floor(clamp01((now - T.weeks) / 3) * 90);
  return (
    <g>
      <Bg c="#130C25" />
      {p > 0.01 && (
        <g transform={`translate(960 540) scale(${Math.min(1.03, p)})`}>
          <rect x={-200} y={-400} width={400} height={800} rx={50} fill="#262E4E" {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-200, -400, 400, 800, 50)} color={NEON.pink} w={3.4} />
          <rect x={-176} y={-360} width={352} height={720} rx={30} fill="#0B1421" stroke="none" />
          <Txt x={0} y={-310} t="NEW FRIEND" size={30} color={PAL.navy} />
          {msg > 0.01 && (
            <g transform={`scale(${Math.min(1.03, msg)})`}>
              <rect x={-150} y={-250} width={300} height={110} rx={24} fill="#0D2128" {...O} strokeWidth={2} />
              <Txt x={-40} y={-206} t="Good morning!" size={28} />
              <Txt x={-40} y={-168} t="How did you sleep?" size={22} color={NEON.text2} />
              <g transform="translate(100 -195)">
                <circle r={20} fill={NEON.pink} {...O} strokeWidth={2} />
                {Array.from({ length: 8 }, (_, i) => (
                  <path key={i} d={`M ${27 * Math.cos(i * 0.785)} ${27 * Math.sin(i * 0.785)} L ${36 * Math.cos(i * 0.785)} ${36 * Math.sin(i * 0.785)}`} stroke="#FF2E88" strokeWidth={4} strokeLinecap="round" />
                ))}
              </g>
            </g>
          )}
          {[0, 1, 2].map((i) => {
            const q = pop(now, T.weeks + 0.6 + i * 0.6);
            return q > 0.01 ? (
              <g key={i} transform={`translate(0 ${-60 + i * 130}) scale(${Math.min(1.03, q)})`}>
                <rect x={-150} y={-46} width={300} height={92} rx={22} fill={i === 1 ? "#0C1425" : "#0D2128"} {...O} strokeWidth={2} />
                <Heart x={-100} y={4} s={0.9} />
                <path d="M -60 -10 L 110 -10 M -60 18 L 70 18" stroke="#3A4675" strokeWidth={9} strokeLinecap="round" />
              </g>
            ) : null;
          })}
        </g>
      )}
      <NumberCard x={1520} y={520} big={`DAY ${Math.max(1, days)}`} line="WEEKS… EVEN MONTHS" p={pop(now, T.weeks)} w={520} fill="#100B21" color={PAL.blue} />
      <Chip x={440} y={520} t="THE KINDEST FRIEND IN YOUR LIFE" p={pop(now, T.kindest)} size={30} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};
const ShaZhuSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#130D27" />
    <Chip x={960} y={150} t="CRIMINAL NETWORKS · SOUTHEAST ASIA" p={pop(now, T.networks + 0.2)} size={42} color={PAL.paper} fill={PAL.navy} />
    <g opacity={pop(now, T.shaZhu - 0.1)}>
      <Txt x={960} y={420} t="SHA ZHU PAN" size={130} color={PAL.coral} />
    </g>
    <g opacity={pop(now, T.pigB - 0.1)}>
      <Txt x={960} y={560} t="“PIG BUTCHERING”" size={84} color={PAL.navy} />
    </g>
    <g transform="translate(960 820) scale(0.75)" opacity={pop(now, T.pigB + 0.3)}>
      <Piggy fat={0} locked={0} />
    </g>
  </g>
);
const PiggySlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const fat = smooth(ramp(now, T.fattened, T.slaughter - 0.3));
  const locked = pop(now, T.slaughter + 0.3);
  const drain = clamp01((now - T.fakeInv) / 2.2);
  const words = [
    { t: "FRIENDSHIP", at: T.friendship, x: 380, y: 300 },
    { t: "ATTENTION", at: T.attention, x: 380, y: 520 },
    { t: "TRUST", at: T.attention + 0.6, x: 380, y: 740 },
  ];
  return (
    <g>
      <Bg c="#120C24" />
      <Chip x={960} y={100} t="THE VICTIM IS “THE PIG”" p={pop(now, T.isPig)} size={40} color={PAL.paper} fill={PAL.navy} />
      {words.map((w) => (
        <g key={w.t} opacity={Math.min(1, pop(now, w.at))}>
          <Heart x={w.x - 170} y={w.y} s={1.4} />
          <Chip x={w.x + 20} y={w.y} t={w.t} p={pop(now, w.at)} size={36} />
          {/* hearts flying into the piggy */}
          {now > w.at && now < w.at + 1.4 && <Heart x={lerp(w.x + 160, 880, clamp01((now - w.at) / 1.2))} y={lerp(w.y, 520, clamp01((now - w.at) / 1.2))} s={0.9} />}
        </g>
      ))}
      <g transform="translate(960 560)">
        <Piggy fat={fat} locked={locked} />
      </g>
      {/* savings slide out into the fake investment */}
      {drain > 0 && (
        <g>
          {[0, 0.25, 0.5, 0.75].map((o) => {
            const k = (drain * 2 + o) % 1;
            if (drain >= 1) return null;
            return <Coin key={o} x={lerp(1150, 1420, k)} y={600 - Math.sin(k * Math.PI) * 120} s={0.9} />;
          })}
        </g>
      )}
      {pop(now, T.fakeInv - 0.2) > 0.01 && (
        <g transform={`translate(1590 560) scale(${Math.min(1.03, pop(now, T.fakeInv - 0.2))})`}>
          <rect x={-150} y={-230} width={300} height={460} rx={34} fill="#262E4E" {...O} strokeWidth={3} />
          <rect x={-128} y={-200} width={256} height={400} rx={18} fill="#0B1421" stroke="none" />
          <path d="M -100 120 L -50 70 L 0 90 L 50 0 L 100 -80" fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 70 -84 L 102 -84 L 102 -52" fill="none" stroke={PAL.blue} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <Txt x={0} y={-150} t="“INVESTMENT”" size={30} color={PAL.navy} />
          <Txt x={0} y={170} t="FAKE" size={36} color={PAL.coral} />
        </g>
      )}
      <Stamp x={960} y={920} t="THE SLAUGHTER" p={pop(now, T.slaughter)} size={44} color={PAL.coral} rot={-3} />
    </g>
  );
};
const InvBillion: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0C1625" />
    <Chip x={960} y={170} t="2025 · BIGGEST MONEY-LOSER IN THE FBI'S REPORT" p={pop(now, T.inv2025 + 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />
    <NumberCard x={960} y={540} big="≈ $8.6 BILLION" line="INVESTMENT FRAUD · REPORTED IN ONE YEAR" p={pop(now, T.eightSix - 0.2)} w={1100} />
  </g>
);
export const AgeSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2026" />
    <Txt x={960} y={150} t="CRYPTO INVESTMENT FRAUD · FBI · 2023" size={44} color={PAL.navy} />
    <NumberCard x={540} y={520} big="30s & 40s" line="FILED THE MOST COMPLAINTS" p={pop(now, T.thirties)} w={700} color={PAL.blue} />
    <NumberCard x={1380} y={520} big="OVER 60" line="STILL LOST THE MOST MONEY" p={pop(now, T.though)} w={700} color={PAL.coral} />
    <Chip x={960} y={860} t="NOT ONLY A SCAM FOR THE VERY OLD" p={pop(now, T.notOnly + 0.4)} size={40} color={PAL.paper} fill={PAL.navy} />
  </g>
);

// ================================================================ scenes
const DIVES_A: readonly Dive[] = [
  { in: -1e9, out: T.act3 + 0.1 },
  { in: T.calm - 0.1, out: T.ftc - 0.3 },
];
const SLIDES_A: readonly Slide[] = [
  { at: -1e9, C: LaptopSlide },
  { at: T.act2 + 0.5, C: Act2Slide },
  { at: T.techSays - 0.2, C: BankCallSlide },
  { at: T.move - 0.1, C: SafeSlide },
  { at: T.act3 - 0.15, C: Act3Slide },
  { at: T.third - 0.2, C: LetterSlide },
  { at: T.according, C: PieSlide },
  { at: T.sf, C: SfQuote },
  { at: T.notSmall, C: TechBillion },
  { at: T.strangest + 0.3, C: GiftFlow },
  { at: T.calm - 0.5, C: VoucherSlide },
  { at: T.ftc - 0.5, C: FtcQuote },
];
const HQ_A_KEYS: readonly CamKey[] = [WIDE];
const FILL_SK = { at: T.skit - 0.75, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_HQ = { at: T.moves - 0.75, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };

// ---- shooting stars (v2 round 3 rules): HQ screen between dives → the laptop in the skit → HQ screen / binder / HQ screen.
export const P6A_STARS = sparkPlan([
  [DIVES_A[0].out + DD, DIVES_A[1].in, "hqscreen"],
  [DIVES_A[1].out + DD, FILL_SK.at, "hqscreen"],
]);
export const P6B_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_HQ.at, "laptop"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const hq = (
    <HQStage now={now} keys={HQ_A_KEYS} slides={SLIDES_A} dives={DIVES_A}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={4} lit={0.5} />
      <HostLive now={now} x={SPOT.screen} y={HQ_FEET} scale={0.7} facing={1} mood={now > T.strangest && now < T.calm ? "surprised" : now > T.according ? "thinking" : "worried"} pose="free" pointer="point" rightArm={105} leftArm={18} />
    </HQStage>
  );
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P6A_STARS}>
        <Svg>{now < FILL_SK.at ? hq : <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={500} r0={30} color={PAL.coral} from={hq} />}</Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const skit = <SkitKitchen now={now} />;
  let body: React.ReactNode;
  if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={960} y={500} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = skit;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1000} y={560} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#0F2E2A" }}>
      <SparkPlan now={now} wins={P6B_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · THE ATLANTIS HACKERS" pop={win(now, T.skit - 0.2, T.protect, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const TO_DESK = { a: T.kindestEnd + 0.2, b: T.kindestEnd + 1.6 };
const BACK = { a: T.shaZhu - 1.4, b: T.shaZhu };
export const HQ_D_KEYS: readonly CamKey[] = [
  [REV_HQ.at, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.a, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.b, DESK[1], DESK[2], DESK[3]],
  [BACK.a, DESK[1], DESK[2], DESK[3]],
  [BACK.b, WIDE[1], WIDE[2], WIDE[3]],
];
const SLIDES_D: readonly Slide[] = [
  { at: -1e9, C: LightsDown },
  { at: T.whatIf - 0.1, C: FriendPhone },
  { at: T.shaZhu - 1.2, C: ShaZhuSlide },
  { at: T.isPig - 0.1, C: PiggySlide },
  { at: T.inv2025, C: InvBillion },
  { at: T.notOnly + 0.2, C: AgeSlide },
];
export const SLIDES_P6_END = SLIDES_D;
export const P6D_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, TO_DESK.a, "hqscreen"],
  [TO_DESK.b, BACK.a, "binder"],
  [BACK.b, PART6_END, "hqscreen"],
]);
const SceneD: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toDesk = smooth(ramp(now, TO_DESK.a, TO_DESK.b));
  const back = smooth(ramp(now, BACK.a, BACK.b));
  const tr = toDesk * (1 - back);
  const hx = lerp(SPOT.screen, SPOT.desk, tr);
  const walking = (now > TO_DESK.a && now < TO_DESK.b) || (now > BACK.a && now < BACK.b);
  const hq = (
    <HQStage now={now} keys={HQ_D_KEYS} slides={SLIDES_D}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={now > TO_DESK.b - 0.4 ? 5 : 4} lit={now > TO_DESK.b - 0.4 ? 0.5 + 0.5 * Math.sin(now * 5) : 0.5} />
      <Chip x={BINDER.x} y={300} t="FATTEN THE PIG" p={pop(now, TO_DESK.b - 0.2) * (1 - smooth(ramp(now, BACK.a, BACK.a + 0.4)))} size={50} color={PAL.paper} fill={PAL.coral} />
      <HostLive
        now={now}
        x={hx}
        y={HQ_FEET}
        scale={0.7}
        facing={walking ? (now < TO_DESK.b ? -1 : 1) : tr > 0.5 ? -1 : 1}
        mood={now > T.notOnly ? "thinking" : now > T.slaughter ? "worried" : "happy"}
        pose="free"
        pointer="point"
        rightArm={105}
        leftArm={18}
      />
    </HQStage>
  );
  let body: React.ReactNode = hq;
  if (now < REV_HQ.at + REV_HQ.dur) {
    const b = screenPos(HQ_D_KEYS, now, 2390, 440, 3200);
    body = <MatchFill now={now} start={REV_HQ.at} dur={REV_HQ.dur} x={b.x} y={b.y} r0={30} color={PAL.coral} mode="reveal" to={hq} />;
  }
  return (
    <AbsoluteFill style={{ background: "#1A1134" }}>
      <SparkPlan now={now} wins={P6D_STARS}>
        <Svg>
          {body}
          <EraBadge text="PAGE FIVE · FATTEN THE PIG" pop={win(now, TO_DESK.b - 0.4, T.isPig, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH4B_SCENES: SceneDef[] = [
  { from: PART5_END, to: REV_SK.at, C: SceneA },
  { from: REV_SK.at, to: REV_HQ.at, C: SceneB },
  { from: REV_HQ.at, to: PART6_END, C: SceneD },
];

export const CH4B_SFX: SfxCue[] = [
  { at: T.act2 + 0.1, name: "swipe" },
  { at: T.techSays, name: "pop-small" },
  { at: T.second, name: "ding" },
  { at: T.different, name: "pop-small" },
  { at: T.caseNum + 0.2, name: "pop-small" },
  { at: T.caseNum + 0.6, name: "pop-small" },
  { at: T.twoDiff + 0.9, name: "click" },
  { at: T.feelsProof, name: "slam" },
  { at: T.move - 0.1, name: "swipe" },
  { at: T.safe - 0.2, name: "pop" },
  { at: T.safe + 0.3, name: "whoosh-soft" },
  { at: T.fbiWarns, name: "pop" },
  { at: T.notMention - 0.2, name: "pop-small" },
  { at: DIVES_A[0].out, name: "whoosh-soft" },
  { at: T.act3, name: "click" },
  { at: T.third - 0.2, name: "swipe" },
  { at: T.fed, name: "pop-small" },
  { at: T.letter, name: "pop" },
  { at: T.official, name: "ding" },
  { at: T.according, name: "swipe" },
  { at: T.half, name: "pop-small" },
  { at: T.twoThirds, name: "pop-small" },
  { at: T.sf, name: "swipe" },
  { at: T.sf + 0.2, name: "pop" },
  { at: T.notSmall, name: "swipe" },
  { at: T.notSmall + 0.2, name: "pop-small" },
  { at: T.in2025 + 0.4, name: "pop" },
  { at: T.strangest + 0.3, name: "swipe" },
  { at: T.giftCards, name: "pop" },
  { at: DIVES_A[1].in, name: "whoosh" },
  { at: T.voucher, name: "sparkle-twinkle" },
  { at: T.token, name: "pop-small" },
  { at: T.readOut - 0.4, name: "swipe" },
  { at: T.readOut + 1.0, name: "whoosh-soft" },
  { at: T.theirs, name: "slam" },
  { at: DIVES_A[1].out, name: "whoosh-soft" },
  { at: T.noReal - 0.2, name: "pop" },
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.blackBox, name: "click" },
  { at: T.atlantis, name: "pop" },
  { at: T.scrolling, name: "click" },
  { at: T.fortyTwo, name: "pop" },
  { at: T.coin, name: "pop-small" },
  { at: T.scratching, name: "marker" },
  { at: FILL_HQ.at, name: "whoosh" },
  { at: T.daysAtMost - 0.6, name: "pop" },
  { at: T.whatIf - 0.1, name: "swipe" },
  { at: T.weeks - 0.3, name: "click" },
  { at: T.weeks + 0.6, name: "pop-small" },
  { at: T.weeks + 1.2, name: "pop-small" },
  { at: T.weeks + 1.8, name: "pop-small" },
  { at: TO_DESK.a, name: "whoosh-soft" },
  { at: TO_DESK.b - 0.2, name: "pop" },
  { at: BACK.a, name: "whoosh-soft" },
  { at: T.shaZhu - 0.1, name: "ding" },
  { at: T.pigB - 0.1, name: "pop" },
  { at: T.isPig, name: "pop-small" },
  { at: T.friendship, name: "pop-small" },
  { at: T.attention, name: "pop-small" },
  { at: T.attention + 0.6, name: "pop-small" },
  { at: T.slaughter, name: "slam" },
  { at: T.fakeInv, name: "whoosh-soft" },
  { at: T.inv2025, name: "swipe" },
  { at: T.eightSix - 0.2, name: "pop" },
  { at: T.notOnly + 0.2, name: "swipe" },
  { at: T.notOnly + 0.4, name: "pop-small" },
  { at: T.thirties, name: "pop" },
  { at: T.though, name: "pop" },
];

