// Story 09 · Ch 8 "The fix" + the end: "Now let's leave the caves and the ice, and come home." → the end card
// (≈ 2118.8 → 2441.95 s; Part 13 ends 2122.74, Part 14 = 2122.74–2281.38, Part 15 = 2281.38–end). Script: Ch 8 + Skit 8.
//  A  2:14 AM (City bedroom): the mild version of the experiment — same light, random meals, same days, messages not faces
//  B  SKIT 8 (bed): Ethan with his phone, the Brain holding a giant phone with a picture of a sandwich
//  C  the seven doors, built to come back; chosen quiet ≠ a cave; three cards: MORNING LIGHT · SMALL TALK · A REAL VOICE
//  D  1 · MORNING LIGHT (the street at sunrise): Wright et al. 2013 (8 people, a week of camping, clocks ≈ 2 h earlier,
//     sleep hormone near sunset); meals + sleep on a 24 h ring; 10 minutes outside; a grey sky outdoors ≫ a lamp indoors
//  E  2 · SMALL TALK (the café): Sandstrom + Dunn 2014 (a smile, eye contact, a few words vs efficient) → a better mood,
//     more belonging; weak ties; Harlow's lesson; try it this week; a workout for the social radar
//  F  3 · A REAL VOICE (the park bench): Seltzer et al. 2010 (61 girls, 7–12, a speech + a maths test; a hug vs a call →
//     stress down, oxytocin up) and 2012 (messages: no oxytocin rise, stress stayed up); call for a couple of minutes
//  G  the recap: three ways back; the doors open; pick one this week; light → clock · talk → radar · voice → alarm; one
//     lit window across the city
//  H  the answer, with callbacks; the stories end the same way; built to be part of a group
//  I  watch next (Story 07: How Brainwashing Actually Works), talk to someone (not medical advice), SUBSCRIBE
// Facts: review.md (Wright 2013; Sandstrom & Dunn 2014; Seltzer 2010, 2012).
import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH7B_END } from "../part12/ch7b";
import { MiniDoor, Squirrel } from "../part4/ch2b";
import { Chip, NameTagPop, Speech, Svg } from "../lib/bits";
import { Barista, Brain, BrainGear, Ethan, Monkey, PAL, Person, Siffre } from "../lib/cast";
import { HostLive } from "../lib/host";
import { CITY, CITY_W, City, FEET, O, Phone, SkitSet } from "../lib/places";
import { EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";

const RED = "#e5383b";
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH7B_END;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const S8 = VO.skits.find((k) => k.skit === 8)!;
const S8_LINES = VO.skitLines.filter((l) => l.start >= S8.start - 0.01 && l.end <= S8.end + 0.01);
const T = {
  home: at("Now let's leave the caves", A0),
  never: at("Most of us will never live", A0),
  mild: at("a mild version of the experiment", A0),
  indoors: at("Indoors all day", A0),
  meals: at("Meals at random times", A0),
  days: at("Days that look the same", A0),
  messages: at("Hours of messages", A0),
  notStudy: at("This part isn't a study", A0),
  seven: at("Isolation took seven things", A0),
  takeBack: at("built to take them back", A0),
  quiet: at("And if you love your quiet time", A0),
  notCave: at("A quiet evening you choose is not a cave", A0),
  cutOff: at("These studies are about being cut off", A0),
  three: at("Here are three simple ways", A0),
  light: at("Morning light, and a rhythm", A0),
  clock: at("Remember the master clock", A0),
  strongest: at("Light is its strongest", A0),
  wright: at("Kenneth Wright", A0),
  y2013: at("In 2013, Kenneth", A0),
  earlier: at("their inner clocks had moved", A0),
  hormone: at("their sleep hormone began rising", A0),
  tent: at("You don't need a tent", A0),
  regular: at("Getting outside in the morning", A0),
  balcony: at("Ten minutes on a balcony", A0),
  grey: at("Even on a grey day", A0),
  two: at("Two. Small talk", A0),
  sandstrom: at("Gillian Sandstrom and Elizabeth Dunn", A0),
  y2014: at("In 2014, Gillian", A0),
  genuine: at("a genuine little exchange", A0),
  smile: at("A smile", A0 + 100),
  eye: at("Eye contact", A0),
  words: at("A few words", A0),
  efficient: at("Others were told to be as efficient", A0),
  getIn: at("Get in, get the coffee", A0),
  chatted: at("The ones who chatted", A0),
  another: at("In another study, the same researchers", A0),
  notClose: at("Not close friends", A0),
  familiar: at("Just familiar faces", A0),
  harlow: at("Remember Harlow's monkeys", A0),
  practice: at("A thirty-second chat is practice", A0),
  tryIt: at("Try it this week", A0),
  morning: at("Say good morning to the barista", A0),
  neighbour: at("Ask a neighbour", A0),
  tiny: at("It feels tiny", A0),
  isnt: endOf("To your brain, it isn't", A0),
  workout: at("Each small exchange is a little workout", A0),
  threeV: at("Three. A real voice", A0),
  seltzer: at("Leslie Seltzer", A0),
  y2010: at("In 2010, Leslie", A0),
  person: at("comforted by their mothers in person", A0),
  phone: at("Some only heard their mother's voice", A0),
  almost: at("The phone calls worked almost as well", A0),
  stress: at("Stress hormone down", A0),
  oxy: at("The bonding hormone oxytocin up", A0),
  later: at("Two years later, the same team", A0),
  noRise: at("The girls who only got messages", A0),
  plans: at("Text is great for plans", A0),
  carry: at("a voice seems to carry something", A0),
  next: at("So the next time you're about to send", A0),
  things: at("A voice carries things a message can't", A0),
  warmth: at("Warmth, timing, a laugh, a pause", A0),
  reads: at("Your brain reads all of it", A0),
  ml: at("Morning light. Small talk. A real voice", A0),
  cost: at("None of them cost anything", A0),
  allThree: at("You don't have to do all three", A0),
  pick: at("Pick one this week", A0),
  step: at("Tomorrow morning, step outside", A0),
  sentence: at("Or say one real sentence", A0),
  call: at("Or call someone instead of typing", A0),
  lightBack: at("Light gives your clock back", A0),
  tunes: at("Small talk tunes your radar", A0),
  quiets: at("A voice quiets the alarm", A0),
  somewhere: at("And somewhere near you", A0),
  their: at("might be their morning light", A0),
  answer: at("So, what does total isolation", A0),
  answerEnd: endOf("actually do to your brain", A0 + 200),
  time: at("It loses track of time", A0),
  invents: at("It invents what it can't see", A0),
  where: at("It can lose track of where you end", A0),
  shrink: at("Parts of it can shrink", A0),
  louder: at("its alarm gets louder", A0),
  aches: at("It aches for people", A0),
  forgets: at("it slowly forgets", A0),
  almostEvery: at("But almost every story", A0),
  bring: at("Bring the world back", A0),
  builtAlone: at("Your brain was never built to run alone", A0),
  group: at("It was built to be part of a group", A0),
  sequel: at("McGill's experiment had a darker sequel", A0),
  ourVideo: at("In our video on how brainwashing", A0),
  talk: at("please talk to someone you trust", A0),
  learning: at("This video is for learning", A0),
  subscribe: at("Subscribe to Bazinga Reality", A0),
  real: at("real science and ridiculous drawings", A0),
};
export const FILM_END = endOf("every week", A0 + 300) + 1.6;
const B = {
  skit: S8.start - 0.25,
  doors: S8.end + 0.25,
  light: T.light - 1.4,
  cafe: T.two - 0.3,
  voice: T.threeV - 0.3,
  recap: T.ml - 0.3,
  answer: T.answer - 0.3,
  end: T.sequel - 0.3,
};

// ================================================================ A · 2:14 AM
const CITY_BED_KEYS: readonly CamKey[] = [[0, 1, 960, 540]];
const HomeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const icons = [
    { t: T.indoors, x: 1350, kind: 0 },
    { t: T.meals, x: 1530, kind: 1 },
    { t: T.days, x: 1710, kind: 2 },
    { t: T.messages, x: 1530, kind: 3, y: 520 },
  ];
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.4))}>
          <SafeShot now={now} keys={CITY_BED_KEYS} worldW={CITY_W}>
            <City time="2:14" sunrise={0}>
              <Ethan x={CITY.bed + 60} y={FEET - 90} scale={1.2} outfit="pajamas" sitting facing={1} expression="neutral" leftArm={30} rightArm={70} rightItem={<Phone x={0} y={-12} s={1.3} />} />
              <circle cx={CITY.bed + 150} cy={FEET - 340} r={140} fill={PAL.skyLight} opacity={0.18} stroke="none" />
              {now > T.notStudy &&
                [0, 1, 2].map((k) => {
                  const u = ((now - T.notStudy) * 0.5 + k / 3) % 1;
                  return <path key={k} transform={`translate(${CITY.bed + 180 + k * 40} ${FEET - 420 - u * 220})`} d="M 0 8 C -14 -6 -6 -18 0 -8 C 6 -18 14 -6 0 8 Z" fill={PAL.coral} opacity={1 - u} stroke="none" />;
                })}
              <HostLive now={now} x={1120} y={FEET} scale={0.6} mood="thinking" rim />
            </City>
          </SafeShot>
          {icons.map((ic) => {
            const p = popAt(now, ic.t) * (1 - smooth(ramp(now, T.notStudy - 0.3, T.notStudy)));
            return p > 0.01 ? (
              <g key={ic.kind} transform={`translate(${ic.x} ${ic.y ?? 330}) scale(${Math.min(1.06, p)})`} {...O}>
                <circle cx={0} cy={0} r={66} fill={PAL.paper} strokeWidth={3} />
                {ic.kind === 0 && (
                  <g>
                    <path d="M -24 -6 L 24 -6 L 16 -36 L -16 -36 Z" fill="#ffd166" />
                    <path d="M 0 -6 L 0 30 M -18 30 L 18 30" fill="none" strokeWidth={5} />
                  </g>
                )}
                {ic.kind === 1 && <circle cx={0} cy={0} r={36} fill={PAL.paper} strokeWidth={4} />}
                {ic.kind === 2 && [0, 1, 2].map((j) => <rect key={j} x={-30 + j * 6} y={-28 + j * 10} width={50} height={36} rx={5} fill="#c9ced6" />)}
                {ic.kind === 3 && <path d="M -30 -22 L 30 -22 Q 36 -22 36 -16 L 36 10 Q 36 16 30 16 L -4 16 L -16 28 L -14 16 L -30 16 Q -36 16 -36 10 L -36 -16 Q -36 -22 -30 -22 Z" fill={PAL.sky} />}
              </g>
            ) : null;
          })}
        </g>
        <EraBadge text="TONIGHT · 2:14 AM" pop={smooth(ramp(now, T.home + 0.3, T.home + 0.7))} />
        <Chip x={1500} y={170} t="A MILD VERSION OF THE EXPERIMENT" p={popAt(now, T.mild) * (1 - smooth(ramp(now, T.notStudy - 0.3, T.notStudy)))} size={26} />
        <Chip x={1500} y={170} t="USING THE STUDIES · NOT A NEW STUDY" p={popAt(now, T.notStudy + 0.4)} size={26} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · Skit 8
const wrap = (t: string, max = 40): string[] => {
  const out: string[] = [];
  let cur = "";
  for (const w of t.split(" ")) {
    if ((cur + " " + w).trim().length > max && cur) {
      out.push(cur);
      cur = w;
    } else cur = (cur + " " + w).trim();
  }
  if (cur) out.push(cur);
  return out;
};
const Skit8Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const l = S8_LINES;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="bed">
            <g {...O}>
              <rect x={260} y={FEET - 150} width={640} height={110} rx={10} fill={PAL.paper} />
              <rect x={296} y={FEET - 168} width={604} height={60} rx={18} fill="#6f8fd0" />
              <rect x={260} y={FEET - 260} width={36} height={260} rx={8} fill={PAL.woodDark} />
            </g>
            <Ethan x={560} y={FEET - 90} scale={1.2} outfit="pajamas" sitting facing={1} expression={now > (l[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={30} rightArm={70} rightItem={<Phone x={0} y={-12} s={1.3} />} />
            <Brain x={1380} y={FEET} scale={1.15} mood={now > (l[3]?.start ?? 0) ? "happy" : "neutral"} leftArm={100} rightArm={100} />
            <BrainGear x={1380} y={FEET} scale={1.15} kit="phone" />
            {/* the sandwich on the giant phone */}
            <g transform="translate(1380 520)" {...O}>
              <path d="M -50 -14 L 50 -14 L 44 4 L -44 4 Z" fill="#e3c9a8" />
              <path d="M -50 4 L 50 4" stroke="#6fb07f" strokeWidth={6} />
              <path d="M -46 10 L 46 10 L 40 24 L -40 24 Z" fill="#e3c9a8" />
            </g>
            <HostLive now={now} x={1790} y={FEET} scale={0.56} mood={now > (l[3]?.start ?? 0) ? "wink" : "thinking"} mute rim />
          </SkitSet>
        </g>
        {l.map((ln, i) => {
          const isE = ln.speaker === "ETHAN";
          const next = l[i + 1]?.start ?? ln.end + 0.6;
          const p = popAt(now, ln.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 720 : 1220} y={200} lines={wrap(ln.text)} tx={isE ? 560 : 1380} ty={isE ? FEET - 90 + 1.2 * (-318 + 70) - 70 : FEET - 420} p={p} size={32} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · the doors come back; chosen quiet; three ways
const DOOR_NAMES = ["CLOCK", "REALITY", "EDGES", "MAP", "DEFENCES", "RADAR", "PEACE"];
const DOOR_COLORS = [PAL.blue, PAL.mustard, PAL.teal, PAL.coral, PAL.plum, PAL.orange, "#3f8a5f"];
const ThreeCard: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly kind: 0 | 1 | 2; readonly label: string; readonly s?: number }> = ({ x, y, p, kind, label, s = 1 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p) * s})`} {...O}>
      <rect x={-150} y={-150} width={300} height={300} rx={22} fill={PAL.paper} strokeWidth={4} />
      {kind === 0 && (
        <g>
          {Array.from({ length: 8 }, (_, k) => (
            <path key={k} d={`M ${Math.cos((k * Math.PI) / 4) * 46} ${Math.sin((k * Math.PI) / 4) * 46 - 20} L ${Math.cos((k * Math.PI) / 4) * 70} ${Math.sin((k * Math.PI) / 4) * 70 - 20}`} stroke={PAL.orange} strokeWidth={7} />
          ))}
          <circle cx={0} cy={-20} r={34} fill="#ffd166" />
        </g>
      )}
      {kind === 1 && (
        <g>
          <path d="M -56 -66 L 56 -66 Q 66 -66 66 -56 L 66 0 Q 66 10 56 10 L -6 10 L -30 34 L -26 10 L -56 10 Q -66 10 -66 0 L -66 -56 Q -66 -66 -56 -66 Z" fill={PAL.sky} />
          <path d="M -40 -36 L 40 -36 M -40 -16 L 16 -16" fill="none" strokeWidth={5} />
        </g>
      )}
      {kind === 2 && (
        <g>
          <rect x={-46} y={-80} width={50} height={110} rx={10} fill="#5c6672" />
          <path d="M 20 -50 Q 40 -24 20 2 M 36 -66 Q 66 -24 36 18" fill="none" stroke={PAL.coral} strokeWidth={6} />
        </g>
      )}
      <Txt x={0} y={110} t={label} size={label.length > 12 ? 28 : 34} color={PAL.navy} />
    </g>
  ) : null;
const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const glow = smooth(ramp(now, T.takeBack, T.takeBack + 1));
  const panels = smooth(ramp(now, T.quiet - 0.2, T.quiet + 0.4)) * (1 - smooth(ramp(now, T.three - 0.3, T.three)));
  const doorsOut = smooth(ramp(now, T.quiet - 0.4, T.quiet));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.doors, B.doors + 0.35))}>
          <g opacity={1 - doorsOut}>
            {DOOR_NAMES.map((n, k) => (
              <g key={n}>
                {glow > 0 && <rect x={160 + k * 220} y={270} width={200} height={300} rx={20} fill="#fff27a" opacity={0.5 * glow} stroke="none" />}
                <MiniDoor x={260 + k * 220} y={420} label={n} c={DOOR_COLORS[k]} shut={1} />
              </g>
            ))}
            <Chip x={960} y={800} t="BUILT TO TAKE THEM BACK" p={popAt(now, T.takeBack)} size={36} tick />
          </g>
          {panels > 0 && (
            <g opacity={panels}>
              <rect x={120} y={160} width={780} height={640} rx={24} fill="#fdf3dc" {...O} strokeWidth={4} />
              <rect x={1020} y={160} width={780} height={640} rx={24} fill="#33416e" {...O} strokeWidth={4} />
              <g {...O}>
                <rect x={300} y={560} width={420} height={110} rx={30} fill="#8fa0c2" />
                <rect x={320} y={500} width={380} height={80} rx={26} fill="#7d8fb3" />
              </g>
              <Ethan x={510} y={660} scale={0.95} outfit="sweater" sitting expression="blissful" leftArm={60} rightArm={60} />
              <rect x={470} y={470} width={80} height={56} rx={6} fill={PAL.coral} {...O} />
              <g {...O}>
                <path d="M 1240 760 L 1240 420 Q 1410 300 1580 420 L 1580 760 Z" fill="#5c6672" strokeWidth={4} />
                <path d="M 1280 540 L 1540 540 M 1280 640 L 1540 640" strokeWidth={6} />
              </g>
              <Chip x={510} y={240} t="QUIET YOU CHOOSE" p={popAt(now, T.notCave - 0.6)} size={34} tick />
              <Chip x={1410} y={240} t="CUT OFF, NO WAY BACK" p={popAt(now, T.cutOff + 0.4)} size={32} color={PAL.paper} fill={PAL.coral} />
            </g>
          )}
          <ThreeCard x={520} y={500} p={popAt(now, T.three + 0.6)} kind={0} label="MORNING LIGHT" />
          <ThreeCard x={960} y={500} p={popAt(now, T.three + 1.0)} kind={1} label="SMALL TALK" />
          <ThreeCard x={1400} y={500} p={popAt(now, T.three + 1.4)} kind={2} label="A REAL VOICE" />
          <HostLive now={now} x={1800} y={FEET + 60} scale={0.56} mood={now > T.three ? "happy" : "thinking"} />
        </g>
        <Chip x={960} y={170} t="SEVEN THINGS · ALL OF THEM CAN COME BACK" p={popAt(now, T.seven + 0.4) * (1 - smooth(ramp(now, T.quiet - 0.4, T.quiet)))} size={28} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D–F · the city: street → café → park
const CITY_KEYS: readonly CamKey[] = [
  [B.light, 1, 960, 540],
  [T.light + 0.4, 1, 1800, 540],
  [T.two - 0.4, 1, 1800, 540],
  [T.two + 1.2, 1, 2960, 540],
  [T.threeV - 0.4, 1, 2960, 540],
  [T.threeV + 1.2, 1, 3740, 540],
];
const CityScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const cam = safeCam(now, CITY_KEYS, CITY_W);
  const where = cam.fx < 2380 ? 0 : cam.fx < 3360 ? 1 : 2;
  const ethanX = where === 0 ? lerp(1500, 1980, clamp01((now - T.light) / 6)) : where === 1 ? CITY.counter - 120 : CITY.bench;
  const chat = now > T.genuine && now < T.efficient;
  const zip = clamp01((now - T.efficient - 0.4) / 1.4);
  const onPhone = now > T.threeV + 1.0;
  const waves = onPhone ? (frame % 30) / 30 : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.light, B.light + 0.4))}>
          <SafeShot now={now} keys={CITY_KEYS} worldW={CITY_W}>
            <City time="7:30" sunrise={1}>
              {where === 2 ? (
                <Ethan x={ethanX} y={FEET - 20} scale={1.2} outfit="shirt" sitting facing={1} expression={now > T.almost ? "grin" : "happy"} leftArm={20} rightArm={onPhone ? 150 : 20} rightItem={onPhone ? <Phone x={-6} y={-6} s={1.2} /> : undefined} />
              ) : (
                <Ethan x={ethanX} y={where === 0 ? 800 : FEET} scale={1.2} outfit="shirt" facing={1} walkPhase={where === 0 && now < T.light + 6 ? now * 8 : undefined} expression={chat || now > T.chatted ? "happy" : "neutral"} leftArm={14} rightArm={where === 1 && now > T.neighbour && now < T.tiny + 1 ? 130 : 50} rightItem={where === 0 ? <rect x={-12} y={-24} width={26} height={34} rx={6} fill={PAL.paper} {...O} /> : undefined} />
              )}
              <Barista x={CITY.barista} y={FEET} scale={1.2} facing={-1} expression={chat || now > T.chatted ? "happy" : "neutral"} leftArm={14} rightArm={chat ? 60 : 14} />
              {zip > 0 && zip < 1 && <Person x={lerp(2500, 3400, zip)} y={FEET} scale={1.15} n={1} facing={1} walkPhase={now * 12} expression="neutral" leftArm={14} rightArm={50} />}
              {now > T.neighbour && now < T.workout && <Person x={2560} y={FEET} scale={1.1} n={2} facing={1} expression="happy" leftArm={14} rightArm={120} />}
              {onPhone && (
                <g transform={`translate(${CITY.bench + 120} ${FEET - 420})`}>
                  {[0, 1].map((k) => (
                    <path key={k} d={`M ${20 + k * 26 + waves * 20} -30 Q ${40 + k * 26 + waves * 20} 0 ${20 + k * 26 + waves * 20} 30`} fill="none" stroke={PAL.coral} strokeWidth={6} opacity={1 - waves} />
                  ))}
                </g>
              )}
              <HostLive now={now} x={where === 0 ? 2280 : where === 1 ? 3440 : 4300} y={where === 0 ? 800 : FEET} scale={0.6} mood={now > T.almost ? "happy" : "thinking"} />
            </City>
          </SafeShot>
        </g>
        {/* 1 · light */}
        {where === 0 && (
          <g>
            <EraBadge text="1 · MORNING LIGHT" pop={smooth(ramp(now, T.light - 0.2, T.light + 0.3))} />
            <Chip x={560} y={180} t="LIGHT: THE CLOCK'S STRONGEST TIME-GIVER" p={popAt(now, T.strongest) * (1 - smooth(ramp(now, T.y2013 - 0.3, T.y2013)))} size={26} />
            {now > T.y2013 && now < T.tent && (
              <g transform={`translate(560 380) scale(${Math.min(1.06, popAt(now, T.y2013))})`} {...O}>
                <rect x={-280} y={-170} width={560} height={340} rx={18} fill={PAL.paper} strokeWidth={3} />
                <path d="M -260 140 L -100 -80 L 0 30 L 120 -120 L 260 140 Z" fill="#b9c3ee" />
                <path d="M -60 140 L 0 60 L 60 140 Z" fill={PAL.orange} />
                <circle cx={200} cy={-110} r={30} fill="#ffd166" />
                {now > T.earlier && (
                  <g transform="translate(-170 -90)">
                    <circle cx={0} cy={0} r={46} fill={PAL.paper} strokeWidth={3} />
                    <path d={`M 0 0 L 0 -32 M 0 0 L ${lerp(26, -26, smooth(ramp(now, T.earlier, T.earlier + 1.4)))} 14`} strokeWidth={5} />
                  </g>
                )}
              </g>
            )}
            <g opacity={1 - smooth(ramp(now, T.regular + 0.05, T.regular + 0.35))}>
              <NameTagPop now={now} at={T.wright + 0.2} x={560} y={180} name="Kenneth Wright" sub="Univ. of Colorado" />
            </g>
            <Chip x={560} y={600} t="8 PEOPLE · A WEEK · NATURAL LIGHT ONLY" p={popAt(now, T.wright + 2.6) * (1 - smooth(ramp(now, T.tent - 0.3, T.tent)))} size={24} />
            <Chip x={560} y={680} t="CLOCKS ≈ 2 HOURS EARLIER" p={popAt(now, T.earlier + 1.0) * (1 - smooth(ramp(now, T.tent - 0.3, T.tent)))} size={28} color={PAL.paper} fill={PAL.orange} />
            {now > T.hormone + 1 && now < T.tent && <LabCard x={1400} y={110} badge="Current Biology · 2013" title="Wright et al." line="a week of natural light" accent={PAL.teal} w={480} />}
            <Chip x={560} y={180} t="OUTSIDE IN THE MORNING · MEALS + SLEEP ON TIME" p={popAt(now, T.regular + 0.4) * (1 - smooth(ramp(now, T.balcony - 0.3, T.balcony)))} size={22} />
            <Chip x={560} y={180} t="10 MINUTES OUTSIDE COUNTS" p={popAt(now, T.balcony + 0.3) * (1 - smooth(ramp(now, T.grey - 0.3, T.grey)))} size={30} tick />
            {now > T.grey && (
              <g {...O}>
                <rect x={300} y={500} width={90} height={60} fill={PAL.mustard} />
                <rect x={460} y={200} width={90} height={360} fill="#c9d6e3" />
                <Txt x={345} y={600} t="lamp" size={24} />
                <Txt x={505} y={600} t="grey sky" size={24} />
                <Chip x={430} y={150} t="OUTDOORS ≫ INDOORS" p={popAt(now, T.grey + 0.4)} size={26} />
              </g>
            )}
          </g>
        )}
        {/* 2 · small talk */}
        {where === 1 && (
          <g>
            <EraBadge text="2 · SMALL TALK" pop={1} />
            <g opacity={1 - smooth(ramp(now, T.chatted + 0.6, T.chatted + 0.9))}>
              <NameTagPop now={now} at={T.sandstrom} x={420} y={200} name="Gillian Sandstrom" sub="psychologist" />
              <NameTagPop now={now} at={T.sandstrom + 0.8} x={1450} y={200} name="Elizabeth Dunn" sub="UBC" />
            </g>
            {["A SMILE", "EYE CONTACT", "A FEW WORDS"].map((t, k) => (
              <Chip key={t} x={420 + k * 300} y={330} t={t} p={popAt(now, [T.smile, T.eye, T.words][k]) * (1 - smooth(ramp(now, T.efficient - 0.3, T.efficient)))} size={28} />
            ))}
            <Chip x={600} y={330} t="OR: GET IN, GET OUT" p={popAt(now, T.getIn) * (1 - smooth(ramp(now, T.chatted - 0.3, T.chatted)))} size={30} color={PAL.paper} fill={PAL.navy} />
            <Chip x={600} y={330} t="CHATTERS: BETTER MOOD · MORE BELONGING" p={popAt(now, T.chatted + 0.4) * (1 - smooth(ramp(now, T.another - 0.3, T.another)))} size={24} tick />
            {now > T.chatted + 1.2 && now < T.another && <LabCard x={1450} y={100} badge="Soc. Psych. + Pers. Science · 2014" title="Sandstrom & Dunn" line="a little chat with the barista" accent={PAL.teal} w={560} />}
            <Chip x={600} y={330} t="MORE ACQUAINTANCES → HAPPIER DAYS" p={popAt(now, T.another + 1.2) * (1 - smooth(ramp(now, T.harlow - 0.3, T.harlow)))} size={24} />
            <Chip x={600} y={420} t="WEAK TIES: FAMILIAR FACES" p={popAt(now, T.familiar) * (1 - smooth(ramp(now, T.harlow - 0.3, T.harlow)))} size={26} color={PAL.paper} fill={PAL.teal} />
            {now > T.harlow && now < T.tryIt && (
              <g transform={`translate(560 380) scale(${Math.min(1.06, popAt(now, T.harlow))})`} {...O}>
                <rect x={-220} y={-150} width={440} height={300} rx={18} fill={PAL.paper} strokeWidth={3} />
                <Monkey x={-60} y={100} s={0.9} facing={1} />
                <Monkey x={80} y={100} s={0.7} facing={-1} />
                <circle cx={10} cy={80} r={18} fill={PAL.coral} />
              </g>
            )}
            <Chip x={560} y={600} t="A 30-SECOND CHAT = PRACTICE" p={popAt(now, T.practice) * (1 - smooth(ramp(now, T.tryIt - 0.3, T.tryIt)))} size={28} />
            <Chip x={600} y={200} t="TRY IT THIS WEEK" p={popAt(now, T.tryIt) * (1 - smooth(ramp(now, B.voice - 0.4, B.voice)))} size={36} color={PAL.paper} fill={PAL.coral} />
            <HandCaption now={now} text="It feels tiny. To your brain, it isn't." start={T.tiny} end={T.isnt} hide={T.workout + 2} x={760} y={330} size={48} light={false} />
            <Chip x={760} y={430} t="A WORKOUT FOR THE SOCIAL RADAR" p={popAt(now, T.workout + 0.6) * (1 - smooth(ramp(now, B.voice - 0.4, B.voice)))} size={26} tick />
          </g>
        )}
        {/* 3 · a real voice */}
        {where === 2 && (
          <g>
            <EraBadge text="3 · A REAL VOICE" pop={1} />
            <g opacity={1 - smooth(ramp(now, T.oxy + 0.7, T.oxy + 1.0))}>
              <NameTagPop now={now} at={T.seltzer + 0.2} x={1100} y={200} name="Leslie Seltzer" sub="Univ. of Wisconsin" />
            </g>
            <Chip x={600} y={320} t="61 GIRLS · 7–12 · A SPEECH + A MATHS TEST" p={popAt(now, T.seltzer + 2.6) * (1 - smooth(ramp(now, T.person - 0.3, T.person)))} size={24} />
            {now > T.person && now < T.plans && (
              <g {...O}>
                <rect x={180} y={260} width={380} height={300} rx={18} fill={PAL.paper} strokeWidth={3} />
                <rect x={600} y={260} width={380} height={300} rx={18} fill={PAL.paper} strokeWidth={3} />
                <circle cx={330} cy={380} r={34} fill="#f6d6c0" />
                <circle cx={400} cy={410} r={26} fill="#f6d6c0" />
                <path d="M 280 540 Q 330 450 380 540 Z M 370 540 Q 400 470 430 540 Z" fill={PAL.teal} />
                <Txt x={370} y={300} t="HUG" size={26} color={PAL.navy} />
                {now < T.later ? (
                  <g>
                    <rect x={760} y={330} width={60} height={120} rx={12} fill="#5c6672" />
                    <path d="M 840 360 Q 860 390 840 420 M 860 340 Q 896 390 860 440" fill="none" stroke={PAL.coral} strokeWidth={6} />
                    <Txt x={790} y={300} t="CALL" size={26} color={PAL.navy} />
                  </g>
                ) : (
                  <g>
                    <rect x={720} y={320} width={140} height={200} rx={14} fill="#5c6672" />
                    <rect x={734} y={340} width={112} height={140} rx={6} fill={PAL.skyLight} />
                    <rect x={746} y={360} width={70} height={24} rx={8} fill={PAL.paper} />
                    <rect x={768} y={400} width={70} height={24} rx={8} fill={PAL.sky} />
                    <Txt x={790} y={300} t="MESSAGES" size={24} color={PAL.navy} />
                  </g>
                )}
              </g>
            )}
            <Chip x={1180} y={330} t="STRESS ↓" p={popAt(now, T.stress) * (1 - smooth(ramp(now, T.later - 0.3, T.later)))} size={30} color={PAL.paper} fill={PAL.blue} />
            <Chip x={1180} y={420} t="OXYTOCIN ↑" p={popAt(now, T.oxy) * (1 - smooth(ramp(now, T.later - 0.3, T.later)))} size={30} color={PAL.paper} fill={PAL.coral} />
            {now > T.oxy + 1.2 && now < T.later && <LabCard x={1400} y={100} badge="Proc. Royal Society B · 2010" title="Seltzer et al." line="a call ≈ a hug" accent={PAL.teal} w={520} />}
            <Chip x={1180} y={330} t="MESSAGES: NO OXYTOCIN RISE" p={popAt(now, T.noRise + 1.2) * (1 - smooth(ramp(now, T.plans - 0.3, T.plans)))} size={26} color={PAL.paper} fill={PAL.navy} />
            <Chip x={1180} y={420} t="STRESS STAYED HIGH" p={popAt(now, T.noRise + 3.0) * (1 - smooth(ramp(now, T.plans - 0.3, T.plans)))} size={26} color={PAL.paper} fill={PAL.coral} />
            {now > T.noRise + 3.6 && now < T.plans && <LabCard x={1400} y={100} badge="Evolution and Human Behavior · 2012" title="Seltzer et al." line="messages ≠ a voice" accent={PAL.teal} w={560} />}
            <Chip x={1150} y={250} t="TEXT: GREAT FOR PLANS" p={popAt(now, T.plans) * (1 - smooth(ramp(now, T.next - 0.3, T.next)))} size={30} tick />
            <Chip x={1150} y={340} t="COMFORT: A VOICE" p={popAt(now, T.carry + 0.6) * (1 - smooth(ramp(now, T.next - 0.3, T.next)))} size={30} color={PAL.paper} fill={PAL.coral} />
            <Chip x={1150} y={250} t="CALL FOR A COUPLE OF MINUTES" p={popAt(now, T.next + 3.0) * (1 - smooth(ramp(now, B.recap - 0.4, B.recap)))} size={28} tick />
            {["WARMTH", "TIMING", "A LAUGH", "A PAUSE"].map((t, k) => (
              <Chip key={t} x={360 + k * 230} y={360} t={t} p={popAt(now, T.warmth + k * 0.6) * (1 - smooth(ramp(now, B.recap - 0.4, B.recap)))} size={26} />
            ))}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the recap
const RecapScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const open = smooth(ramp(now, T.cost, T.cost + 2));
  const city = smooth(ramp(now, T.somewhere - 0.3, T.somewhere + 0.4));
  const arrows = [
    { t: T.lightBack, label: "LIGHT → CLOCK", c: PAL.orange },
    { t: T.tunes, label: "TALK → RADAR", c: PAL.teal },
    { t: T.quiets, label: "VOICE → ALARM ↓", c: PAL.coral },
  ];
  const checks = [
    { t: T.step, label: "10 minutes outside" },
    { t: T.sentence, label: "one real sentence at a counter" },
    { t: T.call, label: "a call instead of typing" },
  ];
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.recap, B.recap + 0.35)) * (1 - city)}>
          <ThreeCard x={420} y={330} p={popAt(now, T.ml)} kind={0} label="MORNING LIGHT" s={0.8} />
          <ThreeCard x={760} y={330} p={popAt(now, T.ml + 1.2)} kind={1} label="SMALL TALK" s={0.8} />
          <ThreeCard x={1100} y={330} p={popAt(now, T.ml + 2.4)} kind={2} label="A REAL VOICE" s={0.8} />
          {DOOR_NAMES.map((n, k) => (
            <g key={n} transform={`translate(${200 + k * 120} 0) scale(0.5)`} opacity={smooth(ramp(now, T.cost - 0.4, T.cost))}>
              <g transform="translate(0 1200)">
                <MiniDoor x={0} y={420} label="" c={DOOR_COLORS[k]} shut={1 - open} />
                {open > 0 && <rect x={-68} y={302} width={136} height={238} fill="#fff27a" opacity={0.5 * open} stroke="none" />}
              </g>
            </g>
          ))}
          <Chip x={760} y={600} t="FREE · A FEW MINUTES EACH" p={popAt(now, T.cost + 0.4) * (1 - smooth(ramp(now, T.allThree - 0.3, T.allThree)))} size={28} tick />
          <Chip x={760} y={600} t="PICK ONE THIS WEEK" p={popAt(now, T.pick)} size={34} color={PAL.paper} fill={PAL.coral} />
          {checks.map((c, k) => {
            const p = popAt(now, c.t);
            return p > 0.01 ? (
              <g key={k} transform={`translate(1380 ${180 + k * 90}) scale(${Math.min(1.06, p)})`} {...O}>
                <rect x={-20} y={-20} width={40} height={40} rx={8} fill={PAL.paper} strokeWidth={3} />
                {k === 0 && now > T.step + 1.4 && <path d="M -10 0 L -2 10 L 12 -12" fill="none" stroke={PAL.teal} strokeWidth={6} />}
                <Txt x={36} y={10} t={c.label} size={26} anchor="start" color={PAL.navy} />
              </g>
            ) : null;
          })}
          {arrows.map((a, k) => (
            <Chip key={a.label} x={1500} y={520 + k * 90} t={a.label} p={popAt(now, a.t)} size={28} color={PAL.paper} fill={a.c} />
          ))}
          <HostLive now={now} x={1780} y={FEET + 60} scale={0.56} mood="happy" />
        </g>
        {city > 0 && (
          <g opacity={city}>
            <rect x={0} y={0} width={1920} height={1080} fill="#1d2240" stroke="none" />
            {Array.from({ length: 9 }, (_, k) => (
              <g key={k} {...O}>
                <rect x={60 + k * 210} y={360 + (k % 3) * 80} width={180} height={720} fill="#2d3458" />
                {Array.from({ length: 12 }, (_, j) => {
                  const lit = k === 6 && j === 4;
                  return <rect key={j} x={80 + k * 210 + (j % 3) * 52} y={400 + (k % 3) * 80 + Math.floor(j / 3) * 90} width={34} height={44} fill={lit ? (now > T.their ? "#ffd166" : "#c9a46a") : "#3d4566"} />;
                })}
              </g>
            ))}
            {now > T.their && <circle cx={60 + 6 * 210 + 52 + 17} cy={400 + 0 + 90 + 22} r={70 + 6 * Math.sin(frame / 6)} fill="#ffd166" opacity={0.25} stroke="none" />}
            <HandCaption now={now} text="a short call might be their morning light" start={T.their - 1.2} end={T.their + 1.2} x={960} y={200} size={52} />
            <HostLive now={now} x={1780} y={1040} scale={0.5} mood="happy" rim />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · the answer
const AnswerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const ends = smooth(ramp(now, T.almostEvery, T.almostEvery + 0.5)) * (1 - smooth(ramp(now, T.builtAlone - 0.3, T.builtAlone)));
  const group = smooth(ramp(now, T.builtAlone, T.builtAlone + 0.5));
  const calls = [
    { t: T.time, kind: 0 },
    { t: T.invents, kind: 1 },
    { t: T.where, kind: 2 },
    { t: T.shrink, kind: 3 },
    { t: T.louder, kind: 4 },
    { t: T.aches, kind: 5 },
    { t: T.forgets, kind: 6 },
  ];
  const callOut = 1 - smooth(ramp(now, T.almostEvery - 0.3, T.almostEvery));
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.answer, B.answer + 0.35))}>
          <HandCaption now={now} text="What does total isolation do to your brain?" start={T.answer} end={T.answerEnd} hide={T.almostEvery} x={960} y={170} size={56} light={false} />
          <g opacity={1 - group}>
            <HostLive now={now} x={1800} y={FEET} scale={0.56} mood="thinking" />
          </g>
          {calls.map((c, k) => {
            const p = popAt(now, c.t) * callOut;
            if (p <= 0.01) return null;
            const x = 300 + k * 220;
            return (
              <g key={k} transform={`translate(${x} 470) scale(${Math.min(1.06, p)})`} {...O}>
                <circle cx={0} cy={0} r={92} fill={PAL.paper} strokeWidth={4} />
                {c.kind === 0 && <path d="M -40 -30 A 46 46 0 0 1 46 -10 Q 40 40 0 60 Q -20 40 -40 -30 Z" fill={PAL.paper} strokeWidth={4} />}
                {c.kind === 0 && <path d="M 0 0 L 0 -26 M 0 0 L 20 16" strokeWidth={5} />}
                {c.kind === 1 && <g transform="scale(1.2)"><Squirrel x={0} y={10} phase={frame / 4} /></g>}
                {c.kind === 2 && (
                  <g fill="none" stroke="#8d949c" strokeWidth={4} strokeDasharray="8 6">
                    <circle cx={0} cy={-36} r={18} />
                    <path d="M 0 -18 L 0 30 M -24 0 L 24 0 M 0 30 L -16 60 M 0 30 L 16 60" />
                  </g>
                )}
                {c.kind === 3 && <path d="M -40 -26 L -14 -34 L 14 -26 L 40 -34 L 40 30 L 14 38 L -14 30 L -40 38 Z" fill="#e9d9a6" transform={`scale(${0.6 + 0.2 * Math.sin(frame / 10)})`} />}
                {c.kind === 4 && (
                  <g>
                    <rect x={-30} y={0} width={60} height={50} fill="#9aa3ad" />
                    <path d="M -30 0 Q 0 -60 30 0 Z" fill={frame % 16 < 8 ? "#ff6b4a" : "#c9a0a0"} />
                  </g>
                )}
                {c.kind === 5 && (
                  <g>
                    <ellipse cx={-30} cy={10} rx={36} ry={14} fill={PAL.paper} />
                    <ellipse cx={34} cy={10} rx={36} ry={14} fill={PAL.paper} />
                    <path d="M 18 -20 L 50 -20 L 50 -4 L 30 -4 L 22 4 L 24 -4 L 18 -4 Z" fill={PAL.sky} />
                  </g>
                )}
                {c.kind === 6 && (
                  <g>
                    <path d="M -30 20 A 40 40 0 0 1 30 -30 Z" fill="#b9b1a3" />
                    <path d="M 0 -6 L -6 40 M -24 40 L 12 40" fill="none" strokeWidth={4} />
                  </g>
                )}
              </g>
            );
          })}
          {ends > 0 && (
            <g opacity={ends}>
              {[0, 1, 2, 3].map((k) => (
                <rect key={k} x={140 + k * 420} y={300} width={380} height={420} rx={20} fill={["#fff3c4", "#dfe6ee", "#fdf3dc", "#cfeaf4"][k]} {...O} strokeWidth={4} />
              ))}
              <Siffre x={330} y={660} scale={0.9} expression="happy" leftArm={14} rightArm={140} />
              <Ethan x={750} y={660} scale={0.9} outfit="sweater" expression="happy" leftArm={14} rightArm={100} />
              <Monkey x={1110} y={660} s={0.9} facing={1} />
              <Monkey x={1230} y={660} s={0.7} facing={-1} />
              <Ethan x={1590} y={660} scale={0.9} outfit="shirt" expression="grin" leftArm={14} rightArm={150} rightItem={<Phone x={-6} y={-6} s={1} />} />
              <Chip x={960} y={830} t="BRING THE WORLD BACK → THE BRAIN COMES BACK" p={popAt(now, T.bring)} size={28} tick />
            </g>
          )}
          {group > 0 && (
            <g opacity={group}>
              <Ethan x={600} y={FEET} scale={1.2} outfit="shirt" expression="happy" leftArm={14} rightArm={60} />
              <Barista x={860} y={FEET} scale={1.15} expression="happy" leftArm={14} rightArm={60} />
              <Person x={1120} y={FEET} scale={1.15} n={2} expression="happy" leftArm={60} rightArm={14} />
              <Person x={1380} y={FEET} scale={1.15} n={3} expression="happy" leftArm={60} rightArm={14} />
              <HostLive now={now} x={960} y={FEET} scale={0.62} mood="happy" />
              <HandCaption now={now} text="built to be part of a group" start={T.group} end={T.group + 1.6} x={960} y={220} size={60} light={false} />
            </g>
          )}
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · the end card
const EndScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const tile = popAt(now, T.ourVideo);
  const calm = popAt(now, T.talk);
  const logo = popAt(now, T.subscribe - 0.4);
  const sub = popAt(now, T.subscribe);
  const wave = now >= T.subscribe ? 90 + 30 * Math.sin(now * 8) : 14;
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.end, B.end + 0.35))}>
          {tile > 0.01 && now < T.talk + 0.2 && (
            <g transform={`translate(760 450) scale(${Math.min(1.06, tile)})`} {...O}>
              <rect x={-380} y={-220} width={760} height={440} rx={22} fill="#2d2f45" strokeWidth={5} />
              <circle cx={-200} cy={-40} r={90} fill="#f4a7b9" />
              <path d="M -270 -60 Q -200 -120 -130 -60" fill="none" stroke="#c8708a" strokeWidth={8} />
              <path d="M -60 -120 L 300 -120 M -60 -60 L 260 -60" stroke="#5c6672" strokeWidth={10} />
              <text x={0} y={120} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill={PAL.paper} stroke="none">
                HOW BRAINWASHING
              </text>
              <text x={0} y={170} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={42} fill={PAL.paper} stroke="none">
                ACTUALLY WORKS
              </text>
            </g>
          )}
          <Chip x={760} y={140} t="WATCH NEXT ➜" p={popAt(now, T.ourVideo) * (now < T.talk + 0.2 ? 1 : 0)} size={40} />
          {calm > 0.01 && now < T.subscribe - 0.4 && (
            <g transform={`translate(760 450) scale(${Math.min(1.06, calm)})`} {...O}>
              <rect x={-420} y={-160} width={840} height={320} rx={24} fill={PAL.paper} strokeWidth={4} />
              <Txt x={0} y={-40} t="TALK TO SOMEONE YOU TRUST" size={40} color={PAL.navy} />
              <Txt x={0} y={20} t="or a professional" size={32} color={PAL.navy} />
              <Txt x={0} y={100} t="this video is for learning, not medical advice" size={26} color="#5c6672" />
            </g>
          )}
          {logo > 0.01 && (
            <g transform={`translate(760 380) scale(${logo})`}>
              <foreignObject x={-120} y={-120} width={240} height={240}>
                <Img src={staticFile("branding/br-logo-transparent.png")} style={{ width: 240, height: 240 }} />
              </foreignObject>
              <text x={0} y={190} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={56} fill={PAL.navy} stroke="none">
                BAZINGA REALITY
              </text>
            </g>
          )}
          {sub > 0.01 && (
            <g transform={`translate(760 710) scale(${sub * (1 + 0.04 * Math.sin(now * 6))})`}>
              <rect x={-200} y={-50} width={400} height={100} rx={50} fill={RED} {...O} strokeWidth={3} />
              <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={46} fill={PAL.paper} stroke="none">
                SUBSCRIBE
              </text>
            </g>
          )}
          <HandCaption now={now} text="real science · ridiculous drawings" start={T.real} end={T.real + 1.6} x={760} y={840} size={40} light={false} />
          <Ethan x={1350} y={FEET} scale={1.05} outfit="shirt" facing={-1} expression="happy" leftArm={14} rightArm={wave} />
          <Brain x={1600} y={FEET} scale={0.8} mood="happy" leftArm={wave} rightArm={30} />
          <HostLive now={now} x={1820} y={FEET} scale={0.56} mood={now >= T.subscribe ? "wink" : "happy"} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

export const CH8_SCENES: SceneDef[] = [
  { from: A0, to: B.skit, C: HomeScene },
  { from: B.skit, to: B.doors, C: Skit8Scene },
  { from: B.doors, to: B.light, C: DoorsScene },
  { from: B.light, to: B.recap, C: CityScene },
  { from: B.recap, to: B.answer, C: RecapScene },
  { from: B.answer, to: B.end, C: AnswerScene },
  { from: B.end, to: FILM_END, C: EndScene },
];

export const CH8_SFX: SfxCue[] = [
  { at: A0, name: "whoosh-soft" },
  { at: T.indoors, name: "pop-small" },
  { at: T.meals, name: "pop-small" },
  { at: T.days, name: "pop-small" },
  { at: T.messages, name: "notification", gain: 0.5 },
  { at: B.skit, name: "swipe" },
  ...S8_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B.doors, name: "whoosh-soft" },
  { at: T.takeBack, name: "sparkle-twinkle" },
  { at: T.quiet, name: "swipe" },
  { at: T.three + 0.6, name: "pop" },
  { at: T.three + 1.0, name: "pop" },
  { at: T.three + 1.4, name: "pop" },
  { at: B.light, name: "whoosh" },
  { at: T.wright + 0.2, name: "pop-small" },
  { at: T.earlier + 1.0, name: "ding", gain: 0.7 },
  { at: T.balcony + 0.3, name: "click" },
  { at: T.two - 0.3, name: "whoosh-soft" },
  { at: T.smile, name: "pop-small" },
  { at: T.eye, name: "pop-small" },
  { at: T.words, name: "pop-small" },
  { at: T.efficient + 0.4, name: "whoosh-soft" },
  { at: T.chatted + 0.4, name: "ding", gain: 0.7 },
  { at: T.tryIt, name: "pop" },
  { at: T.workout + 0.6, name: "click" },
  { at: T.threeV - 0.3, name: "whoosh-soft" },
  { at: T.seltzer + 0.2, name: "pop-small" },
  { at: T.stress, name: "pop" },
  { at: T.oxy, name: "pop" },
  { at: T.noRise + 1.2, name: "marker" },
  { at: T.next + 3.0, name: "phone-hold", len: 1.4, gain: 0.3 },
  { at: B.recap, name: "swipe" },
  { at: T.cost, name: "sparkle-twinkle" },
  { at: T.pick, name: "pop" },
  { at: T.step + 1.4, name: "click" },
  { at: T.somewhere, name: "whoosh-soft" },
  { at: T.their, name: "ding", gain: 0.6 },
  { at: B.answer, name: "swipe" },
  { at: T.time, name: "pop-small" },
  { at: T.invents, name: "pop-small" },
  { at: T.where, name: "pop-small" },
  { at: T.shrink, name: "pop-small" },
  { at: T.louder, name: "pop-small" },
  { at: T.aches, name: "pop-small" },
  { at: T.forgets, name: "pop-small" },
  { at: T.almostEvery, name: "whoosh-soft" },
  { at: T.builtAlone, name: "swipe" },
  { at: B.end, name: "whoosh-soft" },
  { at: T.ourVideo, name: "pop" },
  { at: T.talk, name: "pop-small" },
  { at: T.subscribe, name: "ding", gain: 0.7 },
];
