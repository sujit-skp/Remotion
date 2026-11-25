// Story 13 · ACT V — THE REAL TEST (SEG 20–23), CH4_END → "…were never genuinely in your corner anyway."
//  Each scenario plays twice in the same place: HOOKED (coral tab) then UNBOTHERED (teal tab), then WHY IT WORKS (navy).
//  0  4:15 PM · WEDNESDAY banner; three scenario chips.
//  1  THE OFFICE (city strip, left): Marco's jab in front of two coworkers. Hooked: Kai flushes, defends, fires back, both
//     rattled. Unbothered: two seconds of calm, a curious look at the coffee stain on Marco's sleeve, "Interesting way to put
//     it."; the room brightens ("calm, well-lit stillness").
//  2  KAI'S FLAT (hall desk, daylight): Jess goes cold (Seen, no reply). Hooked: three chasing texts, Kai shrinks; the
//     silence becomes a remote. Unbothered: the urge named, a one-time honest check, the calm reply sent, phone down.
//  3  THE CAFÉ: June tells Sam a story about Kai. Hooked: the PR campaign (megaphone, calls). Unbothered: the filter, "You're
//     entitled to see it that way.", same pace, same smile; the false headline nobody who knows him believes.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HAND_FONT } from "../ExtremeWealth/lib/theme";
import { CH4_END } from "./ch4";
import { Speech, win } from "./lib/bits";
import { ActCard, Chain, ListRows, TextPhone } from "./lib/beats";
import { Jess, June, Kai, Marco, PAL, Person, Sam } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, clamp01, ease, lerp, pop } from "./lib/kit";
import { Jagged, Remote, Sparks } from "./lib/props";
import { mkScene } from "./lib/scene";
import { CITY, CITY_W, CityStrip, Glow, HOME, HOME_W, Home } from "./lib/sets";
import { HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = CH4_END - 1;
const mid = (a: string, b: string) => (endOf(a, A0) + at(b, A0)) / 2;
export const T5 = {
  test: at("The real test happens", A0),
  walk: at("Let's walk through three", A0),
  cold: at("without turning cold", A0),
  s1: at("Scenario One", A0),
  someone: at("Someone, a coworker", A0),
  jab: at("drops a sharp, sarcastic jab", A0),
  h1: at("The Hooked Response: Your chest flushes", A0),
  defend: at("You instantly rush to defend", A0),
  sharper: at("throw a sharper insult back", A0),
  both: at("Now both of you look rattled", A0),
  spectacle: at("exactly the spectacle", A0),
  u1: at("The Unbothered Move: Hold two full seconds", A0),
  eye: at("Don't break eye contact", A0),
  stain: at("noticed a stain on their sleeve", A0),
  brevity: at("Then use calm brevity", A0),
  interesting: at("Interesting way to put it", A0),
  w1: at("Why It Works: You refused the emotional pitch", A0),
  daylight: at("forced the subtext into daylight", A0),
  bullies: at("Bullies and manipulators thrive", A0),
  stillness: at("well-lit stillness", A0),
  s2: at("Scenario Two", A0),
  close: at("Someone close to you", A0),
  iceCold: at("suddenly goes ice cold", A0),
  h2: at("The Hooked Response:", at("Scenario Two", A0)),
  three: at("You send three follow-up texts", A0),
  didI: at("Did I do something wrong", A0),
  shrink: at("You shrink yourself", A0),
  trained: at("Unintentionally, you just trained them", A0),
  u2: at("The Unbothered Move: Name the urge", A0),
  check: at("Check your own conduct honestly once", A0),
  own: at("own it cleanly and briefly", A0),
  weapon: at("they are weaponizing silence", A0),
  feels: at("It feels like you need some space", A0),
  ready: at("Whenever you're ready to talk directly", A0),
  w2: at("Why It Works: You neither beg", A0),
  warm: at("You stay warm, adult", A0),
  s3: at("Scenario Three", A0),
  find: at("You find out someone has been misrepresenting", A0),
  h3: at("The Hooked Response: You launch a PR campaign", A0),
  mutual: at("You call mutual friends", A0),
  u3: at("The Unbothered Move: Run the Signal-versus-Noise filter", A0),
  lesson: at("Is there a genuine factual lesson", A0),
  extract: at("quietly extract it and improve", A0),
  projection: at("If it is pure projection or envy", A0),
  entitled: at("You're entitled to see it that way", A0),
  change: at("And then you change nothing", A0),
  w3: at("Why It Works: People who truly know", A0),
  headline: at("a distorted headline", A0),
  corner: at("never genuinely in your corner", A0),
};
const T = T5;
const CUT_2 = mid("calm, well-lit stillness.", "Scenario Two");
const CUT_3 = mid("completely unmoved by manufactured distance.", "Scenario Three");
export const CH5_END = endOf("never genuinely in your corner anyway.", A0) + 0.4;

/** HOOKED / UNBOTHERED / WHY IT WORKS tab at the top centre. */
const Tab: React.FC<{ readonly now: number; readonly h: number; readonly u: number; readonly w: number; readonly end: number }> = ({ now, h, u, w, end }) => {
  const which = now >= w ? 2 : now >= u ? 1 : now >= h ? 0 : -1;
  if (which < 0 || now > end) return null;
  const start = [h, u, w][which];
  const p = pop(now, start);
  const t = ["THE HOOKED RESPONSE", "THE UNBOTHERED MOVE", "WHY IT WORKS"][which];
  const c = [PAL.bad, PAL.teal, PAL.navy][which];
  const wdt = t.length * 30 + 80;
  return (
    <g transform={`translate(960 70) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={clamp01(p * 1.6) * (1 - ease(now, end - 0.4, end))}>
      <rect x={-wdt / 2} y={-40} width={wdt} height={80} rx={40} fill={c} stroke={PAL.ink} strokeWidth={3} />
      <Txt x={0} y={16} t={t} size={44} color={PAL.paper} />
    </g>
  );
};

// ================================================================= 0 + 1 · the office
const OFFICE_KEYS: readonly CamKey[] = [
  [CH4_END, 1.0, 900, 540],
  [T.h1 - 0.3, 1.0, 900, 540],
  [T.h1 + 0.5, 1.12, 860, 560],
  [T.u1 - 0.4, 1.12, 860, 560],
  [T.u1 + 0.4, 1.0, 900, 540],
];
const MARCO_X = 640;
const KAI_X = 1330;
const OfficeView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hooked = now >= T.h1 && now < T.u1;
  const unb = now >= T.u1;
  const light = ease(now, T.bullies, T.stillness + 0.8);
  const fire = win(now, T.sharper, T.u1 - 0.3, 0.2, 0.3);
  const jab = win(now, T.jab, T.h1 + 0.6, 0.2, 0.3) + win(now, T.u1 - 0.1, T.eye, 0.2, 0.3);
  const marcoExpr = unb ? (now > T.interesting + 0.6 ? "worried" : "smug") : hooked && now > T.both ? "angry" : "smug";
  const kaiExpr = unb ? "neutral" : hooked ? (now > T.defend ? "angry" : "shock") : "neutral";
  return (
    <SafeShot now={now} keys={OFFICE_KEYS} worldW={CITY_W}>
      <CityStrip>
        {light > 0.01 && <Glow x={980} y={420} r={900} o={0.5 * light} c="#fff6d6" />}
        <Person n={2} x={160} y={905} scale={1.3} expression={hooked && now > T.both ? "grin" : now > T.interesting + 0.6 ? "happy" : "neutral"} />
        <Person n={3} x={340} y={905} scale={1.3} expression={hooked && now > T.both ? "grin" : now > T.interesting + 0.6 ? "happy" : "neutral"} />
        <Marco x={MARCO_X} y={905} scale={1.45} facing={1} expression={marcoExpr} rightArm={jab > 0.3 ? 100 : 14} sweat={now > T.interesting + 0.6 ? 2 : 0} />
        {/* the coffee stain on Marco's sleeve (a small blot, on the cuff, away from the face) */}
        {now > T.stain - 0.2 && now < CUT_2 && <ellipse cx={MARCO_X + 34} cy={905 - 1.45 * 160} rx={10} ry={7} fill="#7a5236" opacity={0.8} stroke="none" />}
        <Kai x={KAI_X} y={905} scale={1.5} facing={-1} expression={kaiExpr} leftArm={hooked && now > T.defend ? 80 + 20 * Math.sin(now * 8) : 14} rightArm={hooked && now > T.defend ? 60 : 14} sweat={hooked ? 2 : 0} field={unb ? ease(now, T.u1, T.u1 + 0.8) : 0} fieldPulse={now} />
        {hooked && now > T.h1 && (
          <circle cx={KAI_X} cy={905 - 1.5 * 230} r={36 + 8 * Math.sin(now * 8)} fill={PAL.bad} opacity={0.3} stroke="none" />
        )}
        {fire > 0.01 && <Jagged x={lerp(KAI_X - 200, MARCO_X + 260, ease(now, T.sharper, T.sharper + 0.8))} y={240} t="At least I do MY work!" size={30} o={fire} rot={4} />}
      </CityStrip>
    </SafeShot>
  );
};
const OfficeOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const chips = win(now, T.walk, T.s1 - 0.2, 0.3, 0.3);
  return (
    <g>
      <ClockBanner now={now} at={T.test - 0.1} out={T.walk - 0.2} time="4:15 PM" title="WEDNESDAY · THE REAL TEST" h={4} m={15} />
      {chips > 0.01 && (
        <g opacity={chips}>
          {["the bait", "the silent treatment", "the gossip"].map((c, i) => (
            <g key={c} opacity={pop(now, T.walk + 0.6 + i * 0.5) > 0 ? 1 : 0}>
              <rect x={260 + i * 480} y={120} width={440} height={80} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.6} />
              <Txt x={480 + i * 480} y={174} t={`${i + 1} · ${c}`} size={40} color={PAL.navy} />
            </g>
          ))}
          {now > T.cold && <Txt x={960} y={290} t="no cold · no robot · no weakness" size={44} color={PAL.teal} font={HAND_FONT} />}
        </g>
      )}
      <ActCard now={now} at={T.s1 - 0.1} out={T.jab - 0.2} n="SCENARIO 1" title="THE BAIT" color={PAL.coral} />
      {now > T.jab && now < T.h1 + 0.6 && <Jagged x={760} y={260} t="Wow, bold choice. Again." size={34} rot={-4} o={win(now, T.jab + 0.2, T.h1 + 0.4, 0.2, 0.3)} />}
      {now > T.u1 - 0.1 && now < T.eye + 0.2 && <Jagged x={760} y={260} t="Wow, bold choice. Again." size={34} rot={-4} o={win(now, T.u1, T.eye, 0.2, 0.3)} />}
      <Tab now={now} h={T.h1} u={T.u1} w={T.w1} end={CUT_2} />
      {now > T.spectacle && now < T.u1 && <HandCaption now={now} text="the spectacle they came for" start={T.spectacle} end={T.spectacle + 1} hide={T.u1 - 0.2} x={960} y={1010} size={56} light={false} />}
      {now > T.u1 + 0.6 && now < T.eye && (
        <g transform="translate(1500 210)">
          <circle r={60} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={0} y={22} t={`${Math.min(2, 1 + Math.floor(Math.max(0, now - T.u1 - 0.8)))}`} size={64} color={PAL.teal} />
        </g>
      )}
      {now > T.interesting - 0.2 && now < T.w1 + 0.2 && <Speech x={1500} y={280} lines={["Interesting way", "to put it."]} tx={1380} ty={400} p={pop(now, T.interesting - 0.2)} size={42} />}
      {now > T.w1 && now < CUT_2 && (
        <g opacity={win(now, T.w1, CUT_2 - 0.4, 0.3, 0.3)}>
          <rect x={80} y={130} width={640} height={200} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <ListRows now={now} x={150} y={190} gap={60} size={36} color={PAL.ink} rows={[
            { t: "refused the pitch", at: T.w1 + 0.4, mark: "tick" },
            { t: "subtext into daylight", at: T.daylight, mark: "tick" },
            { t: "calm, well-lit stillness", at: T.stillness, mark: "tick" },
          ]} />
        </g>
      )}
    </g>
  );
};
const viewOffice = (now: number) => (
  <g>
    <OfficeView now={now} />
    <OfficeOverlay now={now} />
  </g>
);

// ================================================================= 2 · the flat: the silent treatment
const FLAT_KEYS: readonly CamKey[] = [[CUT_2, 1.0, 2700, 540]];
const PHONE_ICON = <rect x={-14} y={-24} width={28} height={48} rx={5} fill={PAL.navy} stroke={PAL.ink} strokeWidth={1.4} />;
const FlatView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hooked = now >= T.h2 && now < T.u2;
  const shrink = ease(now, T.shrink, T.shrink + 1) * (1 - ease(now, T.u2, T.u2 + 0.8));
  const remote = win(now, T.trained + 0.5, T.u2, 0.3, 0.3);
  const down = ease(now, T.w2, T.w2 + 0.8);
  return (
    <SafeShot now={now} keys={FLAT_KEYS} worldW={HOME_W}>
      <Home night={false} clock="4:40" lamp={0}>
        <Kai x={HOME.chair + 5} y={905} scale={1.5 - 0.22 * shrink} sitting facing={1} hold={down > 0.5 ? undefined : PHONE_ICON} expression={hooked ? "worried" : now >= T.u2 ? "neutral" : "worried"} sweat={hooked ? 2 : 0} field={now >= T.u2 ? ease(now, T.u2, T.u2 + 0.8) : 0} fieldPulse={now} />
        {down > 0.5 && <rect x={HOME.desk + 30} y={905 - 284} width={70} height={14} rx={4} fill={PAL.navy} stroke={PAL.ink} strokeWidth={2} />}
        {remote > 0.01 && (
          <g opacity={remote}>
            <Remote x={HOME.chair + 300} y={330} s={0.9} lit={1} rot={10} />
            <Txt x={HOME.chair + 300} y={500} t="silence = a remote" size={34} color={PAL.bad} />
          </g>
        )}
      </Home>
    </SafeShot>
  );
};
const FlatOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const phone = win(now, T.iceCold - 0.2, T.w2 + 0.4, 0.4, 0.4);
  const name = win(now, T.u2 + 0.2, T.feels - 0.2, 0.3, 0.3);
  const replyP = ease(now, T.feels, T.ready + 1.4);
  const sent = now >= T.feels;
  const texts = [
    { t: "Are you mad at me?", at: T.three + 0.6 },
    { t: "Did I do something wrong?", at: T.didI },
    { t: "???", at: T.didI + 1.2 },
  ];
  return (
    <g>
      <ActCard now={now} at={T.s2 - 0.1} out={T.close + 0.6} n="SCENARIO 2" title="THE SILENT TREATMENT" color={PAL.blue} />
      <Tab now={now} h={T.h2} u={T.u2} w={T.w2} end={CUT_3} />
      {phone > 0.01 && (
        <g opacity={phone}>
          <TextPhone x={480} y={560} s={0.95} p={1} from="Jess" msg="Seen 2:14 PM" time="4:40" rot={-3} reply={sent ? "It feels like you need some space. Whenever you're ready to talk directly, let me know." : undefined} rp={replyP} />
          {now < T.u2 &&
            texts.map((m, i) =>
              pop(now, m.at) > 0.01 ? (
                <g key={m.t} opacity={clamp01(pop(now, m.at) * 1.6) * (1 - ease(now, T.u2 - 0.3, T.u2))}>
                  <rect x={340} y={600 + i * 90} width={300} height={70} rx={24} fill="#3fc7dd" stroke={PAL.ink} strokeWidth={2.2} />
                  <text x={360} y={646 + i * 90} fontFamily={HAND_FONT} fontSize={m.t.length > 20 ? 26 : 32} fill={PAL.ink} stroke="none">
                    {m.t}
                  </text>
                </g>
              ) : null,
            )}
        </g>
      )}
      {name > 0.01 && (
        <g opacity={name}>
          <rect x={1270} y={130} width={590} height={300} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1565} y={200} t="“anxiety spike · urge to chase”" size={32} color={PAL.navy} font={HAND_FONT} />
          <ListRows now={now} x={1340} y={290} gap={74} size={32} color={PAL.ink} rows={[
            { t: "check my conduct · once", at: T.check, mark: "tick" },
            { t: "my mistake? own it briefly", at: T.own, mark: "tick" },
          ]} />
        </g>
      )}
      {now > T.w2 && now < CUT_3 && (
        <g opacity={win(now, T.w2, CUT_3 - 0.4, 0.3, 0.3)}>
          <rect x={1270} y={130} width={590} height={240} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <ListRows now={now} x={1340} y={210} gap={76} size={36} color={PAL.ink} rows={[
            { t: "no begging · no games", at: T.w2 + 0.4, mark: "tick" },
            { t: "warm · adult · unmoved", at: T.warm, mark: "tick" },
          ]} />
        </g>
      )}
    </g>
  );
};
const viewFlat = (now: number) => (
  <g>
    <FlatView now={now} />
    <FlatOverlay now={now} />
  </g>
);

// ================================================================= 3 · the café: the gossip
const CAFE_KEYS: readonly CamKey[] = [[CUT_3, 1.0, 4500, 540]];
const SEAT_L = CITY.cafeT1 - 205;
const SEAT_R = CITY.cafeT1 + 205;
const CafeView: React.FC<{ readonly now: number }> = ({ now }) => {
  const hooked = now >= T.h3 && now < T.u3;
  const unb = now >= T.u3;
  return (
    <SafeShot now={now} keys={CAFE_KEYS} worldW={CITY_W}>
      <CityStrip>
        <June x={SEAT_L} y={905} scale={1.45} sitting facing={1} expression={now > T.entitled + 0.6 ? "worried" : "smug"} rightArm={now < T.h3 ? 40 : 14} />
        <Sam x={SEAT_R} y={905} scale={1.45} sitting facing={-1} expression={now > T.w3 ? "happy" : "worried"} />
        {/* the megaphone is drawn first so Kai's hand grips its handle (the mouthpiece), bell pointing out */}
        {hooked && (
          <g transform={`translate(${CITY.cafeT2 - 61} ${905 - 1.5 * 330 + 27}) rotate(-15)`}>
            <path d="M 0 -20 L -90 -60 L -90 60 L 0 20 Z" fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2.6} />
            <rect x={0} y={-22} width={30} height={44} rx={6} fill="#5c6672" stroke={PAL.ink} strokeWidth={2.4} />
          </g>
        )}
        <Kai x={CITY.cafeT2 + 180} y={905} scale={1.5} facing={-1} expression={hooked ? "angry" : unb ? "happy" : "worried"} field={unb ? ease(now, T.u3, T.u3 + 0.8) : 0} fieldPulse={now} leftArm={hooked ? 120 : 14} rightArm={hooked ? 70 : 14} sweat={hooked ? 2 : 0} />
      </CityStrip>
    </SafeShot>
  );
};
const CafeOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const calls = win(now, T.mutual, T.u3, 0.2, 0.3);
  const filt = win(now, T.u3, T.projection, 0.3, 0.3);
  const head = win(now, T.w3, CH5_END, 0.4, 0.3);
  return (
    <g>
      <ActCard now={now} at={T.s3 - 0.1} out={T.find + 0.6} n="SCENARIO 3" title="THE GOSSIP" color={PAL.plum} />
      {now > T.find && now < T.h3 && <Speech x={520} y={250} lines={["You know what Kai", "is REALLY like?"]} tx={420} ty={380} p={pop(now, T.find + 0.2)} size={40} />}
      <Tab now={now} h={T.h3} u={T.u3} w={T.w3} end={CH5_END} />
      {calls > 0.01 &&
        [0, 1, 2, 3].map((i) => (
          <g key={i} opacity={calls * (pop(now, T.mutual + i * 0.3) > 0 ? 1 : 0)} transform={`translate(${1340 + i * 150} 180) rotate(${-8 + i * 6})`}>
            <rect x={-40} y={-70} width={80} height={140} rx={16} fill={PAL.navy} stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={0} y={14} t="my side!" size={20} color={PAL.paper} />
          </g>
        ))}
      {filt > 0.01 && (
        <g opacity={filt}>
          <rect x={1300} y={130} width={560} height={180} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <ListRows now={now} x={1360} y={200} gap={66} size={32} color={PAL.ink} rows={[
            { t: "a real lesson? → improve", at: T.lesson, mark: "tick", markAt: T.extract },
            { t: "projection / envy? → release", at: T.projection - 0.6, mark: "cross" },
          ]} />
        </g>
      )}
      {now > T.entitled - 0.2 && now < T.w3 && <Speech x={1500} y={250} lines={["You're entitled to", "see it that way."]} tx={1240} ty={390} p={pop(now, T.entitled - 0.2)} size={42} />}
      <HandCaption now={now} text="same pace · same smile · same schedule" start={T.change + 0.4} end={T.change + 2.2} hide={T.w3 - 0.2} x={960} y={1010} size={52} light={false} />
      {head > 0.01 && (
        <g opacity={head} transform="translate(620 265) rotate(-3) scale(0.85)">
          <rect x={-330} y={-150} width={660} height={300} rx={8} fill="#fdf6e3" stroke={PAL.ink} strokeWidth={3} />
          <Txt x={0} y={-80} t="THE DAILY RUMOUR" size={34} color={PAL.navy} />
          <path d="M -300 -56 L 300 -56" stroke={PAL.ink} strokeWidth={3} />
          <Txt x={0} y={10} t="KAI: SECRETLY AWFUL?" size={48} color={PAL.ink} />
          {now > T.headline + 0.4 && <path d={`M -300 -10 L ${-300 + 600 * ease(now, T.headline + 0.4, T.headline + 1)} 30`} stroke={PAL.bad} strokeWidth={10} strokeLinecap="round" />}
          {now > T.corner && <Txt x={0} y={110} t="those who know you don't buy it" size={30} color={PAL.teal} />}
        </g>
      )}
    </g>
  );
};
const viewCafe = (now: number) => (
  <g>
    <CafeView now={now} />
    <CafeOverlay now={now} />
  </g>
);
void Sparks;
void HostLive;
void Jess;

const Open: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = 1 - ease(now, CH4_END, CH4_END + 0.6);
  return (
    <g>
      <Chain
        now={now}
        steps={[
          { until: CUT_2, view: viewOffice, fill: { color: PAL.sky, x: 960, y: 150 } },
          { until: CUT_3, view: viewFlat, fill: { color: "#f8e2c8", x: 960, y: 150 } },
          { until: CH5_END + 999, view: viewCafe },
        ]}
      />
      {k > 0.01 && <rect x={0} y={0} width={1920} height={1080} fill="#dbe8f7" opacity={k} />}
    </g>
  );
};
export const CH5_SCENES = [mkScene("Act5-Scenarios", CH4_END, CH5_END, Open)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH5_SFX: SfxCue[] = [
  t(CH4_END + 0.1, "whoosh-soft"),
  t(T.test - 0.1, "clock-tick"),
  t(T.walk + 0.6, "pop-small"),
  t(T.walk + 1.1, "pop-small"),
  t(T.walk + 1.6, "pop-small"),
  t(T.s1 - 0.1, "swipe"),
  t(T.jab, "pop"),
  t(T.h1, "swipe"),
  t(T.h1 + 0.2, "heartbeat"),
  t(T.sharper, "whoosh"),
  t(T.both, "pop-small"),
  t(T.u1, "swipe"),
  t(T.u1 + 0.8, "clock-tick"),
  t(T.u1 + 1.8, "clock-tick"),
  t(T.interesting - 0.2, "pop"),
  t(T.w1, "swipe"),
  t(T.daylight, "click"),
  t(T.stillness, "heavenly-shimmer"),
  t(CUT_2 - 0.6, "whoosh"),
  t(T.s2 - 0.1, "swipe"),
  t(T.iceCold, "notification"),
  t(T.h2, "swipe"),
  t(T.three + 0.6, "pop-small"),
  t(T.didI, "pop-small"),
  t(T.didI + 1.2, "pop-small"),
  t(T.trained + 0.5, "click"),
  t(T.u2, "swipe"),
  t(T.check, "click"),
  t(T.own, "click"),
  t(T.feels, "typing", 0.6),
  t(T.ready + 1.2, "notification"),
  t(T.w2, "swipe"),
  t(T.warm, "sparkle-twinkle"),
  t(CUT_3 - 0.6, "whoosh"),
  t(T.s3 - 0.1, "swipe"),
  t(T.find + 0.2, "pop"),
  t(T.h3, "swipe"),
  t(T.mutual, "phone-buzz"),
  t(T.u3, "swipe"),
  t(T.extract, "ding"),
  t(T.projection - 0.6, "pop-small"),
  t(T.entitled - 0.2, "pop"),
  t(T.change + 0.4, "marker"),
  t(T.w3, "swipe"),
  t(T.headline + 0.4, "marker"),
  t(T.corner, "pop-small"),
];
