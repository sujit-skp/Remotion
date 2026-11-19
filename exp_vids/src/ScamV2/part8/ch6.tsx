// Story 11 · Part 8: SKIT 5 (ten dollars → twelve, ten million frozen), the "no undo" question, CHAPTER 6 "Move the money":
// the three roads (bank transfer → money mule, gift cards → resold codes, crypto → Griffin & Mei, Tether, Tron, cash), then
// the recovery scam. From "Brain! We put ten dollars…" (PART7_END) to "…a second helping." (PART8_END).
//  A  Part 7's last frame (Elkhart) → coral wipe → SKIT 5 in Ethan's flat, full screen (no Trump)
//  B  coral wipe → HQ (Trump at the screen): UNDO that does nothing → SEND + minutes → desk: PAGE SIX, tab 6 → back:
//     getaway car → maze → three roads → Western Union 1920 photo (framed) → dive: the money mule (account, job ad, chat,
//     detective's trail ends at the mule's door) → out: gift-card codes resold → road three: crypto → Griffin & Mei card →
//     public ledger, 4,000+ victims' addresses → at least $75 B → Tether (CEO disputed) → dive: swapped on Tron, split
//     across wallets, cashed out far away → out: why no police? two traps → the recovery ad → FTC 1937 photo + warning
// Facts: review.md (mules incl. unwitting victims; gift-card resale; Griffin & Mei 2024: 4,000+ victims' addresses, at least
// $75.3 B to exchanges Jan 2020–Feb 2024, much via Tether, Tether disputed; Tron pattern from trackers; FTC recovery-scam
// warning). No invented quotes (no "We disagree" balloon) and no invented numbers.
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { Chip, Svg, ThoughtCloud } from "../lib/bits";
import { Caller, Ethan, INK, PAL, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BINDER, Binder, HQ_FEET, SPOT } from "../lib/hq";
import { Bg, DD, Dive, HQStage, Laptop, NumberCard, O, PhotoSlide, Pointer, Slide, Stamp, clamp01, lerp, life, pop, smooth, win } from "../lib/kit";
import { PinkBrain } from "../lib/PinkBrain";
import { Phone } from "../lib/places";
import { NEON } from "../lib/neon";
import { NeonLine, SparkPlan, rectPath, sparkPlan } from "../lib/neonFx";
import { Flat } from "../lib/sets";
import { MatchFill } from "../lib/transitions";
import { EraBadge, Txt } from "../lib/ui";
import { CamKey, screenPos } from "../lib/view";
import { at, endOf } from "../lib/words";
import { DESK, WIDE } from "../part5/ch3b";
import { BigPhone, Elkhart, PART7_END, Tick } from "../part7/ch5";

const A0 = PART7_END;
export const T8 = {
  skit: at("Brain! We put ten dollars", A0),
  twelve: at("let us take out twelve", A0),
  twoDollars: at("Two whole dollars", A0),
  wallSt: at("We've beaten Wall Street", A0),
  sellHouse: at("Sell the house", A0),
  frozen: at("Now it says our ten million dollars is frozen", A0),
  unfreeze: at("blockchain unfreezing fee", A0),
  payIt: at("Then we pay it", A0),
  pretend: at("ten million pretend dollars", A0),
  maths: at("Do the maths", A0),
  skitEnd: endOf("Do the maths", A0),
  howDoes: at("So how does forty-seven million dollars", A0),
  regulated: at("leave a regulated American bank", A0),
  undo: at("nobody can press undo", A0),
  minutes: at("What actually happens to your money in the minutes", A0),
  pressSend: at("after you press send", A0),
  films: at("In films, robbers stuff cash", A0),
  getaway: at("A modern scam's getaway car is a maze", A0),
  follow: at("Let's follow the three main roads", A0),
  bank: at("Bank transfers", A0),
  gift: at("Gift cards", at("Let's follow the three main roads", A0)),
  crypto: at("And crypto", A0),
  road1: at("Road one", A0),
  account: at("Your bank transfer goes to an account", A0),
  notOwn: at("it usually isn't the scammer's own", A0),
  mule: at("It often belongs to a money mule", A0),
  passThrough: at("lets money pass through their account", A0),
  knowingly: at("sometimes knowingly", A0),
  unaware: at("often without realising", A0),
  victim: at("Sometimes the mule is another scam victim", A0),
  friend: at("helping a friend or doing a new job", A0),
  investigators: at("When investigators follow the money", A0),
  door: at("the trail stops at their door", A0),
  further: at("already further down the line", A0),
  road2: at("Road two", A0),
  code: at("Once someone has the code on the back", A0),
  sell: at("or sell it on", A0),
  less: at("often for less than its value", A0),
  hard: at("It's money that's hard to trace", A0),
  getBack: at("almost impossible to get back", A0),
  road3: at("Road three is the biggest", A0),
  crypto3: at("Crypto", at("Road three is the biggest", A0)),
  griffin: at("In 2024, finance professor John Griffin", A0),
  mei: at("researcher Kevin Mei", A0),
  texas: at("University of Texas at Austin", A0),
  followCoins: at("decided to follow the coins", A0),
  ledger: at("Blockchains are public records", A0),
  addresses: at("took the crypto addresses reported by", A0),
  fourK: at("more than four thousand victims", A0),
  traced: at("traced where the money went", A0),
  between: at("Between January 2020 and February 2024", A0),
  seventyFive: at("at least seventy-five billion dollars", A0),
  exchanges: at("to crypto exchanges", A0),
  tether: at("Much of it moved through Tether", A0),
  pegged: at("pegged to the dollar", A0),
  disputed: at("Tether's boss disputed the study", A0),
  trackers: at("Other trackers describe the same pattern", A0),
  swapped: at("Victim money is swapped into Tether", A0),
  tron: at("a cheap, fast network called Tron", A0),
  split: at("then split up and passed between many wallets", A0),
  endLine: at("And at the end of the line", A0),
  cash: at("ordinary cash, far away", A0),
  police: at("So why don't more victims call the police", A0),
  traps: at("There are two more traps", A0),
  recovery: at("The first is the recovery scam", A0),
  weeks: at("A few weeks later, a message appears", A0),
  getItBack: at("track down your stolen crypto and get it back", A0),
  forFee: at("For a fee", A0),
  ftc: at("The FTC warns that fake recovery services", A0),
  second: at("coming back for a second helping", A0),
  end: endOf("coming back for a second helping", A0),
};
const T = T8;
export const PART8_END = (T.end + at("The second trap is shame", A0)) / 2;

// ================================================================ A · skit 5 (full screen)
const SkitFlat: React.FC<{ readonly now: number }> = ({ now }) => {
  const frozen = now > T.frozen + 0.3;
  const bal = now < T.twelve + 0.4 ? "$10.00" : now < T.frozen ? "$10,000,000" : "$10,000,000";
  const house = win(now, T.sellHouse - 0.1, T.frozen - 0.2, 0.4, 0.4);
  const mood = now > T.payIt ? "panic" : now > T.frozen ? "shock" : now > T.twoDollars ? "happy" : "neutral";
  return (
    <g>
      <Flat>
        <PinkBrain x={470} y={900} scale={0.95} mood={mood} leftArm={now > T.twoDollars && now < T.frozen ? 160 : 30} rightArm={now > T.twoDollars && now < T.frozen ? 160 : now > T.payIt ? 120 : 30} look={0.8} sweat={now > T.payIt} />
        <Ethan x={930} y={900} scale={1.35} facing={1} expression={frozen ? "worried" : now > T.twelve ? "happy" : "neutral"} hold={<Phone x={0} y={0} s={1.2} glow />} />
      </Flat>
      <ThoughtCloud x={330} y={280} from={{ x: 430, y: 560 }} p={house}>
        <g transform="translate(330 300)">
          <path d="M -70 0 L 0 -50 L 70 0 Z" fill={PAL.coral} {...O} strokeWidth={2} />
          <rect x={-56} y={0} width={112} height={60} fill="#100B21" {...O} strokeWidth={2} />
          <rect x={30} y={-34} width={64} height={30} rx={4} fill={PAL.mustard} {...O} strokeWidth={1.6} transform="rotate(10 62 -19)" />
          <Txt x={62} y={-13} t="SOLD" size={16} />
        </g>
      </ThoughtCloud>
      {/* the app, big, beside Ethan */}
      <g transform="translate(560 0)">
        <BigPhone title="TRADING APP" x={700}>
          <Txt x={920} y={270} t="BALANCE" size={28} color={NEON.text2} />
          <Txt x={920} y={340} t={now < T.twelve + 0.4 ? "$10.00" : now < T.frozen ? "$0.00" : bal} size={now >= T.frozen ? 50 : 60} color={PAL.navy} />
          {now > T.twelve && now < T.frozen && (
            <g opacity={life(now, T.twelve, T.frozen - 0.2)}>
              <rect x={760} y={420} width={320} height={130} rx={18} fill="#100B21" {...O} strokeWidth={2} />
              <Txt x={920} y={472} t="withdrew $12.00" size={30} />
              <Txt x={920} y={524} t="+$2!" size={40} color={PAL.blue} />
            </g>
          )}
          {frozen && (
            <g transform={`translate(920 520) scale(${Math.min(1.04, pop(now, T.frozen + 0.3))})`}>
              <rect x={-180} y={-120} width={360} height={260} rx={20} fill="#0B0E1C" stroke={PAL.coral} strokeWidth={6} />
              <rect x={-180} y={-120} width={360} height={60} rx={20} fill={PAL.coral} stroke="none" />
              <Txt x={0} y={-80} t="FROZEN" size={32} color={PAL.paper} />
              <Txt x={0} y={-10} t="pay a blockchain" size={28} />
              <Txt x={0} y={30} t="unfreezing fee" size={28} />
              <rect x={-100} y={64} width={200} height={54} rx={12} fill={PAL.coral} stroke="none" />
              <Txt x={0} y={100} t="PAY" size={30} color={PAL.paper} />
            </g>
          )}
          {now > T.pretend && (
            <g opacity={pop(now, T.pretend)}>
              <Txt x={920} y={760} t="(only on this screen)" size={26} color={NEON.text2} />
            </g>
          )}
        </BigPhone>
      </g>
    </g>
  );
};

// ================================================================ B · HQ slides
const UndoSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const press = win(now, T.undo + 0.1, T.undo + 0.5, 0.12, 0.2);
  const nope = pop(now, T.undo + 0.6);
  return (
    <g>
      <Bg c="#0C1224" />
      <Chip x={960} y={150} t="$47.1 MILLION · GONE IN MINUTES" p={pop(now, T.howDoes + 0.4)} size={42} color={PAL.paper} fill={PAL.navy} />
      <g transform={`translate(960 560) scale(${Math.min(1.03, pop(now, T.regulated))})`}>
        <ellipse cx={0} cy={60} rx={260} ry={70} fill="#7480A6" {...O} strokeWidth={3} />
        <ellipse cx={0} cy={30 + press * 24} rx={220} ry={70} fill={PAL.coral} {...O} strokeWidth={3} />
        <rect x={-220} y={-40 + press * 24} width={440} height={70} fill={PAL.coral} stroke="none" />
        <ellipse cx={0} cy={-40 + press * 24} rx={220} ry={70} fill="#FF3B3B" {...O} strokeWidth={3} />
        <Txt x={0} y={-24 + press * 24} t="UNDO" size={70} color={PAL.paper} />
      </g>
      {press > 0.01 && <Pointer x={1010} y={520 + press * 24} s={1.6} />}
      <Stamp x={960} y={860} t="NOTHING HAPPENS" p={nope} size={50} color={PAL.navy} rot={-4} />
    </g>
  );
};
const SendSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = clamp01((now - T.minutes) / 4);
  return (
    <g>
      <Bg c="#0D1F26" />
      <BigPhone title="YOUR BANK" x={360}>
        <Txt x={580} y={300} t="Transfer" size={34} />
        <Txt x={580} y={370} t="$18,900.00" size={50} color={PAL.navy} />
        <rect x={430} y={600} width={300} height={90} rx={22} fill={PAL.blue} {...O} strokeWidth={2.4} />
        <Txt x={580} y={660} t="SEND" size={40} color={NEON.white} />
        {now > T.pressSend && now < T.pressSend + 0.6 && <Pointer x={600} y={650} s={1.3} />}
      </BigPhone>
      <g transform="translate(1400 500)" opacity={pop(now, T.minutes + 0.3)}>
        <circle r={210} fill="#100B21" {...O} strokeWidth={4} />
        <path d={`M 0 0 L 0 -150 A 150 150 0 ${k > 0.5 ? 1 : 0} 1 ${150 * Math.sin(k * 2 * Math.PI)} ${-150 * Math.cos(k * 2 * Math.PI)} Z`} fill={NEON.pink} opacity={0.55} stroke="none" />
        <path d={`M 0 0 L ${150 * Math.sin(k * 2 * Math.PI)} ${-150 * Math.cos(k * 2 * Math.PI)}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <circle r={14} fill={INK} stroke="none" />
        <Txt x={0} y={280} t="THE FIRST MINUTES" size={44} color={PAL.navy} />
      </g>
    </g>
  );
};
const Maze: React.FC<{ readonly k: number }> = ({ k }) => (
  <g opacity={k}>
    {[
      "M 700 300 L 1500 300 L 1500 800 L 800 800 L 800 400 L 1400 400 L 1400 700 L 900 700 L 900 500 L 1300 500 L 1300 600 L 1000 600",
    ].map((d) => (
      <path key={d} d={d} fill="none" stroke={PAL.navy} strokeWidth={26} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="3000" strokeDashoffset={3000 * (1 - k)} />
    ))}
  </g>
);
const GetawaySlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const drive = clamp01((now - T.films) / 3.5);
  const maze = smooth(ramp(now, T.getaway, T.getaway + 1.8));
  return (
    <g>
      <Bg c="#130D26" />
      <g opacity={1 - maze}>
        <rect x={-40} y={760} width={2000} height={360} fill="#171E3C" stroke="none" />
        <path d="M -40 900 L 1960 900" stroke="#100B21" strokeWidth={10} strokeDasharray="60 50" />
        <g transform={`translate(${lerp(300, 1500, drive)} 840)`}>
          <rect x={-170} y={-90} width={340} height={90} rx={24} fill={PAL.coral} {...O} strokeWidth={3} />
          <path d="M -110 -90 L -70 -160 L 70 -160 L 110 -90 Z" fill="#0F222D" {...O} strokeWidth={3} />
          <circle cx={-100} cy={8} r={34} fill={INK} stroke="none" />
          <circle cx={100} cy={8} r={34} fill={INK} stroke="none" />
          {[-60, 10].map((x) => (
            <g key={x} transform={`translate(${x} -180)`}>
              <path d="M -30 0 Q -34 -50 0 -54 Q 34 -50 30 0 Z" fill="#0E3B32" {...O} strokeWidth={2} />
              <NeonLine d="M -30 0 Q -34 -50 0 -54 Q 34 -50 30 0 Z" color={NEON.green} w={2.4} />
              <Txt x={0} y={-12} t="$" size={30} color={NEON.green} />
            </g>
          ))}
        </g>
        <Chip x={960} y={180} t="IN FILMS: BAGS OF CASH + A CAR" p={pop(now, T.films + 0.2)} size={42} />
      </g>
      <Maze k={maze} />
      <Chip x={960} y={180} t="TODAY: THE GETAWAY CAR IS A MAZE" p={pop(now, T.getaway + 0.2)} size={42} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};
const ROADS = [
  { n: "ROAD 1", t: "BANK TRANSFERS", c: PAL.blue, y: 330 },
  { n: "ROAD 2", t: "GIFT CARDS", c: PAL.coral, y: 560 },
  { n: "ROAD 3", t: "CRYPTO", c: PAL.mustard, y: 790 },
] as const;
const RoadsSlide: React.FC<{ readonly now: number; readonly lit?: number }> = ({ now, lit = 0 }) => {
  const when = [T.bank, T.gift, T.crypto];
  const coin = lit === 3 ? clamp01((now - T.road3) / 2.4) : 0;
  return (
    <g>
      <Bg c="#0D2026" />
      {/* the house the money leaves */}
      <g transform="translate(250 560)">
        <path d="M -120 -40 L 0 -140 L 120 -40 Z" fill={PAL.coral} {...O} strokeWidth={3} />
        <rect x={-100} y={-40} width={200} height={160} fill="#100B21" {...O} strokeWidth={3} />
        <rect x={-26} y={40} width={52} height={80} fill="#262D5D" {...O} strokeWidth={2} />
        <Txt x={0} y={170} t="YOUR MONEY" size={32} />
      </g>
      {ROADS.map((r, i) => {
        const p = pop(now, when[i] - 0.1);
        if (p <= 0.01) return null;
        const dim = lit > 0 && lit !== i + 1 ? 0.35 : 1;
        return (
          <g key={r.n} opacity={Math.min(1, p) * dim}>
            <path d={`M 380 560 C 600 560 640 ${r.y} 860 ${r.y} L 1700 ${r.y}`} fill="none" stroke={r.c} strokeWidth={46} strokeLinecap="round" />
            <path d={`M 380 560 C 600 560 640 ${r.y} 860 ${r.y} L 1700 ${r.y}`} fill="none" stroke="#100B21" strokeWidth={4} strokeDasharray="26 22" />
            <rect x={960} y={r.y - 46} width={560} height={92} rx={20} fill="#100B21" {...O} strokeWidth={3} />
            <Txt x={1060} y={r.y + 14} t={r.n} size={34} color={r.c === PAL.mustard ? "#293063" : r.c} />
            <Txt x={1340} y={r.y + 14} t={r.t} size={38} color={PAL.navy} />
          </g>
        );
      })}
      {coin > 0 && coin < 1 && (
        <g transform={`translate(${lerp(420, 1760, coin)} ${coin < 0.25 ? lerp(560, 790, coin * 4) : 790}) rotate(${coin * 720})`}>
          <circle r={38} fill="#00FFA3" {...O} strokeWidth={3} />
          <circle r={24} fill="none" stroke="#2C346B" strokeWidth={3} />
        </g>
      )}
      {lit === 3 && <Chip x={1240} y={930} t="THE BIGGEST ROAD" p={pop(now, T.road3 + 0.3)} size={40} color={PAL.paper} fill={PAL.navy} />}
    </g>
  );
};
const Roads0: React.FC<{ readonly now: number }> = ({ now }) => <RoadsSlide now={now} />;
const Roads3: React.FC<{ readonly now: number }> = ({ now }) => <RoadsSlide now={now} lit={3} />;
const WuPhoto: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.road1} src="scam/archival/western-union-1920-hires.jpg" name="WESTERN UNION TELEGRAPH OFFICE, ABOUT 1920" credit="Museum of History and Industry · public domain" bg="#0C1825" w={900} h={620} cy={440}>
    <Chip x={960} y={60} t="ROAD 1 · BANK TRANSFERS" p={pop(now, T.road1 + 0.1)} size={40} color={PAL.paper} fill={PAL.blue} />
  </PhotoSlide>
);

/** Full screen in the dive: the "safe account" belongs to a money mule; the trail ends at the mule's door. */
const MuleSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const acc = pop(now, T.account);
  const open = smooth(ramp(now, T.notOwn, T.notOwn + 0.8));
  const mule = pop(now, T.mule);
  const job = win(now, T.victim + 0.3, T.investigators - 0.2, 0.4, 0.4);
  const trail = clamp01((now - T.investigators) / 2.6);
  const shadow = clamp01((now - T.further) / 2.0);
  return (
    <g>
      <Bg c="#140B22" />
      {/* the account card that opens onto the mule's living room */}
      <g transform={`translate(420 300) scale(${Math.min(1.04, acc)})`} opacity={1 - smooth(ramp(now, T.investigators - 0.2, T.investigators + 0.3)) * 0.0}>
        <rect x={-260} y={-130} width={520} height={260} rx={24} fill="#100B21" {...O} strokeWidth={3} />
        <rect x={-260} y={-130} width={520} height={64} rx={24} fill={NEON.panel2} {...O} strokeWidth={3} />
        <NeonLine d={rectPath(-260, -130, 520, 260, 24)} color={NEON.cyan} w={3} draw={Math.min(1, acc * 1.15)} />
        <Txt x={0} y={-86} t={open < 0.5 ? "“SAFE ACCOUNT”" : "WHOSE ACCOUNT?"} size={34} color={NEON.white} />
        <Txt x={0} y={20} t="acct · ****4471" size={40} />
        <Txt x={0} y={86} t={open < 0.5 ? "(the scammer's?)" : "not the scammer's"} size={30} color={open < 0.5 ? "#434C69" : PAL.coral} />
      </g>
      {/* the mule's room */}
      {mule > 0.01 && (
        <g opacity={Math.min(1, mule)}>
          <rect x={760} y={160} width={1080} height={760} rx={26} fill="#120C24" {...O} strokeWidth={3} />
          <rect x={760} y={760} width={1080} height={160} fill="#1F143D" stroke="none" />
          <path d="M 760 760 L 1840 760" {...O} />
          {/* small table + laptop */}
          <rect x={1270} y={620} width={420} height={22} rx={6} fill="#FF2E88" {...O} strokeWidth={2} />
          <rect x={1290} y={642} width={16} height={118} fill="#2A3266" {...O} strokeWidth={2} />
          <rect x={1654} y={642} width={16} height={118} fill="#2A3266" {...O} strokeWidth={2} />
          <Laptop x={1320} y={378} w={320} h={194}>
            <rect x={0} y={0} width={320} height={194} fill="#0B1421" stroke="none" />
            {job > 0.01 && now < T.friend + 0.4 && (
              <g>
                <rect x={10} y={10} width={300} height={54} rx={8} fill={PAL.mustard} stroke="none" />
                <Txt x={160} y={47} t="WORK FROM HOME!" size={28} />
                <Txt x={160} y={112} t="Just receive and" size={26} />
                <Txt x={160} y={150} t="forward payments" size={26} />
              </g>
            )}
            {job > 0.01 && now >= T.friend + 0.4 && (
              <g>
                <rect x={12} y={14} width={240} height={62} rx={14} fill="#0B0E1C" {...O} strokeWidth={1.8} />
                <Txt x={26} y={54} t="Thank you, friend!" size={24} anchor="start" />
                <rect x={80} y={100} width={228} height={62} rx={14} fill="#0E1B2A" {...O} strokeWidth={1.8} />
                <Txt x={96} y={140} t="Sent it on :)" size={24} anchor="start" />
              </g>
            )}
          </Laptop>
          <Toon body="shirt" color={PAL.mustard} trousers="#444E6B" hair="bald" hairColor="#6B78A0" headShape="round" glasses x={1130} y={900} scale={1.15} facing={1} expression={now > T.door ? "worried" : "happy"} leftArm={14} rightArm={now > T.passThrough && now < T.door ? 60 : 14} />
          {/* the door */}
          <rect x={790} y={420} width={150} height={340} rx={8} fill="#2A3266" {...O} strokeWidth={3} />
          <circle cx={915} cy={600} r={9} fill={PAL.mustard} {...O} strokeWidth={1.6} />
        </g>
      )}
      <Chip x={1300} y={110} t="A MONEY MULE" p={pop(now, T.mule + 0.2)} size={46} color={PAL.paper} fill={PAL.coral} />
      <Chip x={1300} y={990} t="SOMETIMES KNOWINGLY · OFTEN NOT" p={life(now, T.knowingly, T.victim)} size={36} />
      <Chip x={1300} y={990} t="SOMETIMES ANOTHER VICTIM" p={life(now, T.victim + 0.2, T.investigators - 0.2)} size={36} color={PAL.paper} fill={PAL.navy} />
      {/* investigators' dotted trail stops at the door; the real criminals slip further down the line */}
      {trail > 0 && (
        <g>
          <path d={`M 120 960 L ${lerp(120, 780, trail)} ${lerp(960, 700, trail)}`} fill="none" stroke={PAL.navy} strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" />
          <g transform={`translate(${lerp(120, 760, trail)} ${lerp(960, 700, trail) - 20})`}>
            <circle r={34} fill="#0B0E1C" fillOpacity={0.4} stroke={INK} strokeWidth={7} />
            <path d="M 24 24 L 56 56" stroke="#262D5D" strokeWidth={12} strokeLinecap="round" />
          </g>
          <Chip x={420} y={560} t="THE TRAIL STOPS AT THEIR DOOR" p={pop(now, T.door)} size={34} color={PAL.paper} fill={PAL.navy} />
        </g>
      )}
      {shadow > 0 && (
        <g opacity={Math.min(1, shadow * 2) * (1 - clamp01((shadow - 0.8) * 5))}>
          <Caller x={lerp(1700, 1990, shadow)} y={900} scale={0.9} n={2} facing={1} walkPhase={now * 9} expression="smug" leftArm={14} rightArm={14} opacity={0.9} />
        </g>
      )}
      <Chip x={1300} y={990} t="…THE CRIMINALS: FURTHER DOWN THE LINE" p={pop(now, T.further + 0.2)} size={34} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};

const GiftCodes: React.FC<{ readonly now: number }> = ({ now }) => {
  const fly = clamp01((now - T.code) / 2.2);
  return (
    <g>
      <Bg c="#250C1B" />
      <Chip x={960} y={100} t="ROAD 2 · GIFT CARDS" p={pop(now, T.road2)} size={44} color={PAL.paper} fill={PAL.coral} />
      <g transform="translate(360 520)">
        <rect x={-180} y={-115} width={360} height={230} rx={22} fill="#130D26" {...O} strokeWidth={3} />
        <rect x={-180} y={-80} width={360} height={40} fill="#2A3357" stroke="none" />
        <rect x={-140} y={10} width={280} height={60} rx={10} fill="#100B21" {...O} strokeWidth={2} />
        <Txt x={0} y={52} t="8274 6619 0352" size={30} />
      </g>
      {fly > 0 &&
        fly < 1 &&
        [0, 1, 2].map((i) => {
          const k = clamp01(fly * 1.5 - i * 0.25);
          if (k <= 0 || k >= 1) return null;
          return (
            <g key={i} transform={`translate(${lerp(560, 920, k)} ${520 - Math.sin(k * Math.PI) * 140})`}>
              <rect x={-50} y={-22} width={100} height={44} rx={8} fill="#100B21" {...O} strokeWidth={2} />
              <Txt x={0} y={9} t={["8274", "6619", "0352"][i]} size={26} />
            </g>
          );
        })}
      {/* the online stall reselling codes below value */}
      <g transform="translate(1360 520)" opacity={pop(now, T.sell - 0.2)}>
        <rect x={-380} y={-280} width={760} height={560} rx={26} fill="#262E4E" {...O} strokeWidth={3} />
        <rect x={-356} y={-256} width={712} height={490} rx={14} fill="#0B1421" stroke="none" />
        <path d="M -356 -170 L 356 -170 L 320 -120 L -320 -120 Z" fill={PAL.coral} stroke="none" />
        <Txt x={0} y={-200} t="CODES FOR SALE" size={40} color={PAL.navy} />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(0 ${-50 + i * 100})`}>
            <rect x={-300} y={-36} width={600} height={72} rx={12} fill="#0B0E1C" {...O} strokeWidth={1.8} />
            <rect x={-280} y={-22} width={90} height={44} rx={6} fill={[PAL.coral, PAL.mustard, PAL.blue][i]} stroke="none" />
            <Txt x={20} y={10} t="$100 card" size={28} anchor="middle" />
            <g opacity={pop(now, T.less + i * 0.2)}>
              <Txt x={230} y={10} t="BELOW VALUE" size={22} color={PAL.coral} />
            </g>
          </g>
        ))}
      </g>
      <Chip x={960} y={960} t="HARD TO TRACE · ALMOST IMPOSSIBLE TO GET BACK" p={pop(now, T.hard)} size={38} color={PAL.paper} fill={PAL.navy} />
    </g>
  );
};

const GriffinCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = pop(now, T.griffin + 0.2);
  return (
    <g>
      <Bg c="#0C1825" />
      {p > 0.01 && (
        <g transform={`translate(960 420) scale(${Math.min(1.03, p)})`}>
          <rect x={-680} y={-230} width={1360} height={460} rx={30} fill="#100B21" {...O} strokeWidth={3} />
          <rect x={-680} y={-230} width={1360} height={80} rx={30} fill={NEON.panel2} {...O} strokeWidth={3} />
          <NeonLine d={rectPath(-680, -230, 1360, 460, 30)} color={NEON.purple} w={3.6} draw={Math.min(1, p * 1.15)} />
          <Txt x={0} y={-176} t="RESEARCH · 2024" size={38} color={NEON.cyan} />
          <Txt x={0} y={-60} t="JOHN GRIFFIN · KEVIN MEI" size={68} color={PAL.navy} />
          <g opacity={pop(now, T.texas)}>
            <Txt x={0} y={30} t="UNIVERSITY OF TEXAS AT AUSTIN" size={44} />
          </g>
          <Txt x={0} y={130} t="finance professor · researcher" size={34} color={NEON.text2} />
        </g>
      )}
      <Chip x={960} y={830} t="THEY FOLLOWED THE COINS" p={pop(now, T.followCoins)} size={46} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};
const LedgerSlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const threads = smooth(ramp(now, T.traced, T.traced + 1.6));
  return (
    <g>
      <Bg c="#130D26" />
      <Chip x={960} y={100} t="BLOCKCHAINS ARE PUBLIC RECORDS" p={pop(now, T.ledger + 0.2)} size={44} color={PAL.paper} fill={PAL.navy} />
      <g transform="translate(700 560)">
        <rect x={-430} y={-320} width={860} height={640} rx={20} fill="#FF2E88" {...O} strokeWidth={3} />
        <rect x={-400} y={-296} width={390} height={592} rx={8} fill="#100B21" {...O} strokeWidth={2} />
        <rect x={10} y={-296} width={390} height={592} rx={8} fill="#100B21" {...O} strokeWidth={2} />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i}>
            <path d={`M -370 ${-250 + i * 50} L -40 ${-250 + i * 50}`} stroke="#171F3D" strokeWidth={6} strokeLinecap="round" />
            <path d={`M 40 ${-250 + i * 50} L 370 ${-250 + i * 50}`} stroke={i === 5 ? PAL.coral : "#171F3D"} strokeWidth={6} strokeLinecap="round" />
          </g>
        ))}
        <g transform="translate(220 0)">
          <circle r={110} fill="#0B0E1C" fillOpacity={0.3} stroke={INK} strokeWidth={10} />
          <path d="M 78 78 L 150 150" stroke="#262D5D" strokeWidth={24} strokeLinecap="round" />
        </g>
      </g>
      {threads > 0.01 &&
        [-220, -110, 0, 110, 220].map((dy, i) => (
          <path key={dy} d={`M 1060 560 C 1250 560 1300 ${560 + dy} ${lerp(1060, 1760, threads)} ${560 + dy * 1.6}`} fill="none" stroke={[PAL.coral, PAL.blue, PAL.mustard, PAL.teal, PAL.coral][i]} strokeWidth={6} strokeDasharray="10 10" />
        ))}
      <NumberCard x={1480} y={880} big="4,000+" line="VICTIMS' REPORTED ADDRESSES" p={pop(now, T.fourK)} w={620} color={PAL.navy} />
    </g>
  );
};
const BillionSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2128" />
    <Chip x={960} y={170} t="JANUARY 2020 – FEBRUARY 2024" p={pop(now, T.between + 0.2)} size={42} color={PAL.paper} fill={PAL.navy} />
    <NumberCard x={960} y={520} big="AT LEAST $75 BILLION" line="MOVED TO CRYPTO EXCHANGES BY THESE NETWORKS" p={pop(now, T.between + 1.5)} w={1300} />
    <Chip x={960} y={800} t="GRIFFIN & MEI · 2024" p={pop(now, T.exchanges)} size={32} />
  </g>
);
const Coin: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly t?: string; readonly c?: string }> = ({ x, y, s = 1, t = "", c = "#00FFA3" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={60} fill={c} {...O} strokeWidth={3} />
    <circle r={44} fill="none" stroke="#0B0E1C" strokeOpacity={0.6} strokeWidth={4} />
    {t && <Txt x={0} y={12} t={t} size={t.length > 2 ? 30 : 40} color="#0B0E1C" />}
  </g>
);
const TetherSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0D2027" />
    <g transform={`translate(700 480) scale(${Math.min(1.04, pop(now, T.tether)) * 2.2})`}>
      <Coin x={0} y={0} t="USDT" c="#00FFA3" />
    </g>
    <Txt x={700} y={760} t="TETHER" size={60} color={PAL.navy} />
    <g opacity={pop(now, T.pegged)}>
      <Txt x={1100} y={500} t="=" size={110} color={PAL.navy} />
      <rect x={1200} y={400} width={420} height={200} rx={16} fill="#102831" {...O} strokeWidth={3} />
      <Txt x={1410} y={530} t="$1" size={110} color={NEON.green} />
      <Txt x={1410} y={660} t="pegged to the dollar" size={34} color={NEON.text2} />
    </g>
    <Chip x={960} y={120} t="MUCH OF IT MOVED THROUGH TETHER" p={pop(now, T.tether + 0.2)} size={42} color={PAL.paper} fill={PAL.navy} />
    <Chip x={960} y={920} t="TETHER'S CEO DISPUTED THE STUDY" p={pop(now, T.disputed)} size={40} color={PAL.paper} fill={PAL.coral} />
  </g>
);

/** Full screen in the dive: swapped into Tether on Tron, split across wallets, cashed out far away. */
const FlowMoney: React.FC<{ readonly now: number }> = ({ now }) => {
  const sw = smooth(ramp(now, T.swapped, T.swapped + 1.2));
  const sp = smooth(ramp(now, T.split, T.split + 1.4));
  const hop = (now - T.split) * 1.2;
  const fun = clamp01((now - T.endLine) / 2.4);
  const WALLETS = [
    { x: 760, y: 260 },
    { x: 960, y: 420 },
    { x: 760, y: 600 },
    { x: 1160, y: 260 },
    { x: 1160, y: 600 },
    { x: 960, y: 780 },
  ];
  return (
    <g>
      <Bg c="#0C1224" />
      <Chip x={960} y={80} t="OTHER TRACKERS: THE SAME PATTERN" p={pop(now, T.trackers + 0.2)} size={40} color={PAL.paper} fill={PAL.navy} />
      {/* 1 · victim money → Tether coin on Tron */}
      <g transform="translate(260 520)">
        <rect x={-130} y={-80} width={260} height={160} rx={14} fill="#102831" {...O} strokeWidth={3} />
        <Txt x={0} y={20} t="$" size={80} color={NEON.green} />
        <Txt x={0} y={130} t="VICTIM MONEY" size={30} />
      </g>
      {sw > 0.01 && (
        <g opacity={sw}>
          <path d="M 400 520 L 520 520" stroke={PAL.orange} strokeWidth={8} strokeLinecap="round" />
          <path d="M 500 500 L 524 520 L 500 540" fill="none" stroke={PAL.orange} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
          <Coin x={600} y={520} s={0.9} t="USDT" c="#00FFA3" />
          <g opacity={pop(now, T.tron)}>
            <rect x={520} y={610} width={160} height={50} rx={12} fill="#FF3B3B" {...O} strokeWidth={2} />
            <Txt x={600} y={645} t="TRON" size={28} color={PAL.paper} />
          </g>
        </g>
      )}
      {/* 2 · split between many wallets */}
      {sp > 0.01 &&
        WALLETS.map((w, i) => (
          <g key={i} opacity={sp}>
            <rect x={w.x - 70} y={w.y - 46} width={140} height={92} rx={14} fill="#100B21" {...O} strokeWidth={2.4} />
            <rect x={w.x + 30} y={w.y - 20} width={40} height={40} rx={8} fill="#0D1827" {...O} strokeWidth={2} />
            {now < T.endLine + 0.4 && (
              <g transform={`translate(${w.x - 22 + 12 * Math.sin(hop * 3 + i)} ${w.y - 6 * Math.abs(Math.sin(hop * 4 + i))})`}>
                <Coin x={0} y={0} s={0.34} c="#00FFA3" />
              </g>
            )}
          </g>
        ))}
      {sp > 0.01 && <Chip x={960} y={950} t="SPLIT UP · PASSED BETWEEN MANY WALLETS" p={life(now, T.split + 0.3, T.endLine - 0.2)} size={34} />}
      {/* 3 · funnel → cash, far away */}
      {fun > 0 && (
        <g>
          <path d="M 1320 300 L 1560 300 L 1470 520 L 1470 640 L 1410 640 L 1410 520 Z" fill="#131A33" {...O} strokeWidth={3} />
          {[0, 1, 2].map((i) => {
            const k = clamp01(fun * 1.4 - i * 0.2);
            return k > 0 && k < 1 ? <Coin key={i} x={lerp(1200, 1440, k)} y={lerp(420, 330, k)} s={0.3} c="#00FFA3" /> : null;
          })}
          {fun > 0.4 && (
            <g opacity={clamp01((fun - 0.4) * 2)}>
              {[0, 1, 2].map((i) => (
                <rect key={i} x={1380 + i * 26} y={700 + i * 18} width={120} height={60} rx={6} fill="#153540" {...O} strokeWidth={2} transform={`rotate(${i * 8 - 8} ${1440 + i * 26} ${730 + i * 18})`} />
              ))}
              {/* palm tree: far away */}
              <path d="M 1720 860 Q 1700 700 1740 560" fill="none" stroke="#2A3266" strokeWidth={18} strokeLinecap="round" />
              {[-60, -20, 20, 60].map((a) => (
                <path key={a} d={`M 1740 560 q ${a} -30 ${a * 2} 20`} fill="none" stroke="#00FFA3" strokeWidth={16} strokeLinecap="round" />
              ))}
            </g>
          )}
          <Chip x={1500} y={950} t="ORDINARY CASH · FAR AWAY" p={pop(now, T.cash)} size={36} color={PAL.paper} fill={PAL.coral} />
        </g>
      )}
    </g>
  );
};

const PoliceSlide: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Bg c="#0C1224" />
    <Ethan x={560} y={980} scale={1.5} expression="worried" hold={<Phone x={0} y={0} s={1.2} glow />} />
    {/* phone + badge left untouched on the table */}
    <rect x={1000} y={720} width={760} height={26} rx={8} fill="#FF2E88" {...O} strokeWidth={2} />
    <rect x={1040} y={746} width={20} height={240} fill="#2A3266" {...O} strokeWidth={2} />
    <rect x={1700} y={746} width={20} height={240} fill="#2A3266" {...O} strokeWidth={2} />
    <g transform="translate(1200 690) rotate(-8)">
      <rect x={-50} y={-26} width={100} height={52} rx={10} fill="#262E4E" {...O} strokeWidth={2} />
    </g>
    <g transform="translate(1520 660)">
      <path d="M 0 -60 L 50 -36 L 44 26 Q 26 58 0 66 Q -26 58 -44 26 L -50 -36 Z" fill={PAL.mustard} {...O} strokeWidth={3} />
      <Txt x={0} y={14} t="POLICE" size={22} />
    </g>
    <Chip x={1360} y={300} t="WHY NOT CALL THE POLICE?" p={pop(now, T.police + 0.3)} size={44} color={PAL.paper} fill={PAL.navy} />
    <Chip x={1360} y={430} t="TWO MORE TRAPS" p={pop(now, T.traps)} size={44} color={PAL.paper} fill={PAL.coral} />
  </g>
);
const RecoverySlide: React.FC<{ readonly now: number }> = ({ now }) => {
  const ad = pop(now, T.recovery + 0.8);
  const mask = smooth(ramp(now, T.forFee + 0.1, T.forFee + 0.5));
  return (
    <g>
      <Bg c="#130D26" />
      <Chip x={960} y={100} t="TRAP 1 · THE RECOVERY SCAM" p={pop(now, T.recovery + 0.2)} size={44} color={PAL.paper} fill={PAL.navy} />
      {ad > 0.01 && (
        <g transform={`translate(700 540) scale(${Math.min(1.03, ad)})`}>
          <rect x={-460} y={-330} width={920} height={660} rx={28} fill="#0B0E1C" {...O} strokeWidth={3} />
          <rect x={-460} y={-330} width={920} height={110} rx={28} fill={PAL.blue} {...O} strokeWidth={3} />
          <Txt x={-40} y={-258} t="CRYPTO RECOVERY EXPERTS" size={46} color={NEON.white} />
          <Tick x={360} y={-276} s={0.8} c={PAL.teal} />
          <Txt x={0} y={-120} t="We track down your" size={44} />
          <Txt x={0} y={-60} t="stolen crypto." size={44} />
          <Txt x={0} y={20} t="And get it back!" size={44} color={PAL.blue} />
          <g opacity={pop(now, T.forFee)}>
            <rect x={-260} y={110} width={520} height={130} rx={20} fill="#140D27" stroke={PAL.orange} strokeWidth={4} />
            <Txt x={0} y={170} t="Fee required" size={40} color={PAL.navy} />
            <Txt x={0} y={218} t="pay before we start" size={28} color={NEON.text2} />
          </g>
        </g>
      )}
      {/* the agent: the mask slips, it's the same scammer */}
      <g opacity={pop(now, T.getItBack)}>
        <rect x={1260} y={260} width={520} height={560} rx={24} fill="#15367E" {...O} strokeWidth={3} />
        <Caller x={1520} y={800} scale={1.0} n={1} facing={-1} expression={mask > 0.5 ? "smug" : "happy"} leftArm={14} rightArm={14} />
        <rect x={1260} y={260} width={520} height={60} rx={24} fill="#15367E" stroke="none" />
        <Txt x={1520} y={302} t={mask > 0.5 ? "SAME SCAMMERS" : "“RECOVERY AGENT”"} size={30} color={mask > 0.5 ? "#1B1235" : PAL.paper} />
      </g>
      <Chip x={1520} y={890} t="SAME SCAMMERS · SECOND HELPING" p={pop(now, T.second)} size={32} color={PAL.paper} fill={PAL.coral} />
    </g>
  );
};
const FtcPhoto: React.FC<{ readonly now: number }> = ({ now }) => (
  <PhotoSlide now={now} t0={T.ftc} src="scam/archival/ftc-apex-1937.jpg" name="FEDERAL TRADE COMMISSION BUILDING, 1937" credit="Harris & Ewing · Library of Congress · public domain" bg="#15367E" w={860} h={600} cy={430}>
    <Chip x={960} y={60} t="THE FTC: FAKE RECOVERY SERVICES" p={pop(now, T.ftc + 0.3)} size={40} color={PAL.paper} fill={PAL.coral} />
    <Chip x={960} y={1010} t="OFTEN THE SCAMMERS, BACK FOR A SECOND HELPING" p={pop(now, T.second)} size={34} />
  </PhotoSlide>
);

// ================================================================ scenes
const FILL_SK = { at: PART7_END + 0.05, dur: 0.5 };
const REV_SK = { at: FILL_SK.at + FILL_SK.dur, dur: 0.6 };
const FILL_HQ = { at: T.skitEnd + 0.15, dur: 0.5 };
const REV_HQ = { at: FILL_HQ.at + FILL_HQ.dur, dur: 0.6 };

// ---- shooting stars (v2 round 3 rules): the flat's lamp in the skit; HQ: screen → binder → screen between the dives.
export const P8A_STARS = sparkPlan([[REV_SK.at + REV_SK.dur, FILL_HQ.at, "lamp"]]);

const SceneA: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const town = <Elkhart now={now} />;
  const skit = <SkitFlat now={now} />;
  let body: React.ReactNode;
  if (now < FILL_SK.at + FILL_SK.dur) body = <MatchFill now={now} start={FILL_SK.at} dur={FILL_SK.dur} x={960} y={540} r0={30} color={PAL.coral} from={town} />;
  else if (now < REV_SK.at + REV_SK.dur) body = <MatchFill now={now} start={REV_SK.at} dur={REV_SK.dur} x={820} y={560} r0={30} color={PAL.coral} mode="reveal" to={skit} />;
  else if (now < FILL_HQ.at) body = skit;
  else body = <MatchFill now={now} start={FILL_HQ.at} dur={FILL_HQ.dur} x={1480} y={540} r0={30} color={PAL.coral} from={skit} />;
  return (
    <AbsoluteFill style={{ background: "#0F2E2A" }}>
      <SparkPlan now={now} wins={P8A_STARS}>
        <Svg>
          {body}
          <EraBadge text="SKIT · THE TWO-DOLLAR FORTUNE" pop={win(now, T.skit - 0.1, T.frozen, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

const TO_DESK = { a: T.pressSend + 0.6, b: T.films - 0.2 };
const BACK = { a: T.getaway - 1.2, b: T.getaway + 0.2 };
const HQ_KEYS: readonly CamKey[] = [
  [REV_HQ.at, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.a, WIDE[1], WIDE[2], WIDE[3]],
  [TO_DESK.b, DESK[1], DESK[2], DESK[3]],
  [BACK.a, DESK[1], DESK[2], DESK[3]],
  [BACK.b, WIDE[1], WIDE[2], WIDE[3]],
];
const DIVES: readonly Dive[] = [
  { in: T.account - 0.3, out: T.road2 - 0.3 },
  { in: T.trackers - 0.3, out: T.police - 0.3 },
];
const SLIDES: readonly Slide[] = [
  { at: -1e9, C: UndoSlide },
  { at: T.minutes - 0.1, C: SendSlide },
  { at: T.films - 0.3, C: GetawaySlide },
  { at: T.follow - 0.1, C: Roads0 },
  { at: T.road1 - 0.1, C: WuPhoto },
  { at: T.account - 0.75, C: MuleSlide },
  { at: T.road2 + 0.9, C: GiftCodes },
  { at: T.road3 - 0.1, C: Roads3 },
  { at: T.griffin - 0.1, C: GriffinCard },
  { at: T.ledger - 0.2, C: LedgerSlide },
  { at: T.between - 0.1, C: BillionSlide },
  { at: T.tether - 0.2, C: TetherSlide },
  { at: T.trackers - 0.75, C: FlowMoney },
  { at: T.police + 0.9, C: PoliceSlide },
  { at: T.recovery - 0.1, C: RecoverySlide },
  { at: T.ftc - 0.1, C: FtcPhoto },
];
export const SLIDES_P8 = SLIDES;
export const P8B_STARS = sparkPlan([
  [REV_HQ.at + REV_HQ.dur, TO_DESK.a, "hqscreen"],
  [TO_DESK.b, BACK.a, "binder"],
  [BACK.b, DIVES[0].in, "hqscreen"],
  [DIVES[0].out + DD, DIVES[1].in, "hqscreen"],
  [DIVES[1].out + DD, PART8_END, "hqscreen"],
]);
const SceneB: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const toDesk = smooth(ramp(now, TO_DESK.a, TO_DESK.b));
  const back = smooth(ramp(now, BACK.a, BACK.b));
  const tr = toDesk * (1 - back);
  const hx = lerp(SPOT.screen, SPOT.desk, tr);
  const walking = (now > TO_DESK.a && now < TO_DESK.b) || (now > BACK.a && now < BACK.b);
  const tab6 = now > TO_DESK.b - 0.4;
  const hq = (
    <HQStage now={now} keys={HQ_KEYS} slides={SLIDES} dives={DIVES}>
      <Binder x={BINDER.x} y={BINDER.y} s={BINDER.s} tab={tab6 ? 6 : 5} lit={tab6 ? 0.5 + 0.5 * Math.sin(now * 5) : 0.5} />
      <Chip x={BINDER.x} y={300} t="MOVE THE MONEY" p={pop(now, TO_DESK.b - 0.2) * (1 - smooth(ramp(now, BACK.a, BACK.a + 0.4)))} size={50} color={PAL.paper} fill={PAL.coral} />
      <HostLive
        now={now}
        x={hx}
        y={HQ_FEET}
        scale={0.7}
        facing={walking ? (now < TO_DESK.b ? -1 : 1) : tr > 0.5 ? -1 : 1}
        mood={now > T.recovery ? "worried" : now > T.griffin ? "thinking" : now > T.films ? "happy" : "surprised"}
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
      <SparkPlan now={now} wins={P8B_STARS}>
        <Svg>
          {body}
          <EraBadge text="PAGE SIX · MOVE THE MONEY" pop={win(now, TO_DESK.b - 0.4, T.follow, 0.4, 0.4)} />
        </Svg>
      </SparkPlan>
    </AbsoluteFill>
  );
};

export const CH6_SCENES: SceneDef[] = [
  { from: PART7_END, to: REV_HQ.at, C: SceneA },
  { from: REV_HQ.at, to: PART8_END, C: SceneB },
];

export const CH6_SFX: SfxCue[] = [
  { at: FILL_SK.at, name: "whoosh" },
  { at: T.twelve, name: "ding" },
  { at: T.twoDollars, name: "pop" },
  { at: T.sellHouse - 0.1, name: "pop-small" },
  { at: T.frozen + 0.3, name: "slam" },
  { at: T.payIt, name: "pop-small" },
  { at: T.pretend, name: "pop-small" },
  { at: FILL_HQ.at, name: "whoosh" },
  { at: T.howDoes + 0.4, name: "pop" },
  { at: T.undo + 0.1, name: "click" },
  { at: T.undo + 0.6, name: "pop" },
  { at: T.minutes - 0.1, name: "swipe" },
  { at: T.pressSend, name: "click" },
  { at: T.minutes + 0.6, name: "clock-tick" },
  { at: TO_DESK.a, name: "whoosh-soft" },
  { at: TO_DESK.b - 0.2, name: "pop" },
  { at: T.films + 0.2, name: "pop-small" },
  { at: BACK.a, name: "whoosh-soft" },
  { at: T.getaway + 0.2, name: "swipe" },
  { at: T.bank - 0.1, name: "pop-small" },
  { at: T.gift - 0.1, name: "pop-small" },
  { at: T.crypto - 0.1, name: "pop-small" },
  { at: T.road1 - 0.1, name: "camera-shutter" },
  { at: DIVES[0].in, name: "whoosh" },
  { at: T.notOwn, name: "swipe" },
  { at: T.mule + 0.2, name: "pop" },
  { at: T.knowingly, name: "pop-small" },
  { at: T.victim + 0.2, name: "pop-small" },
  { at: T.friend + 0.4, name: "click" },
  { at: T.investigators, name: "marker" },
  { at: T.door, name: "pop" },
  { at: T.further + 0.2, name: "whoosh-soft" },
  { at: DIVES[0].out, name: "whoosh-soft" },
  { at: T.road2 + 0.9, name: "swipe" },
  { at: T.code + 0.2, name: "pop-small" },
  { at: T.sell - 0.2, name: "pop" },
  { at: T.less, name: "pop-small" },
  { at: T.hard, name: "pop-small" },
  { at: T.road3 - 0.1, name: "swipe" },
  { at: T.road3 + 0.3, name: "ding" },
  { at: T.griffin - 0.1, name: "swipe" },
  { at: T.griffin + 0.2, name: "pop" },
  { at: T.followCoins, name: "pop-small" },
  { at: T.ledger - 0.2, name: "swipe" },
  { at: T.fourK, name: "pop" },
  { at: T.traced, name: "whoosh-soft" },
  { at: T.between - 0.1, name: "swipe" },
  { at: T.between + 1.5, name: "pop" },
  { at: T.tether - 0.2, name: "swipe" },
  { at: T.pegged, name: "pop-small" },
  { at: T.disputed, name: "pop-small" },
  { at: DIVES[1].in, name: "whoosh" },
  { at: T.swapped, name: "swipe" },
  { at: T.tron, name: "pop-small" },
  { at: T.split, name: "sparkle-twinkle" },
  { at: T.endLine, name: "whoosh-soft" },
  { at: T.cash, name: "ding" },
  { at: DIVES[1].out, name: "whoosh-soft" },
  { at: T.police + 0.9, name: "swipe" },
  { at: T.traps, name: "pop" },
  { at: T.recovery - 0.1, name: "swipe" },
  { at: T.recovery + 0.8, name: "pop" },
  { at: T.forFee, name: "pop-small" },
  { at: T.ftc - 0.1, name: "camera-shutter" },
  { at: T.second, name: "pop" },
];
