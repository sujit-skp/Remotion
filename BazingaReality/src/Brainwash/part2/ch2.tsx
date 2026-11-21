// Part 2 (5:03 → "Lifton found a third step", 10:34): the end of Chapter 1 (Madison Avenue) + Chapter 2 up to the confession.
//  1 empty lab: Albert gone, the fear wire never undone        7 press room: 洗脑 → "BRAIN-WASHING", Hunter, robot myth
//  2 Watson walks out with a box                                8–10 real photos: Korea at night, Camp No. 5, Big Switch
//  3 the ad agency: "a dozen infants", VP, feelings conveyor   11 radio confessions + petitions   12 the 21 who stayed
//  4 1940 propaganda film (a text card only)                   13 the Pentagon: "NO SCARS"   14 Schein + Lifton on the ship
//  5 GROUP → DISGUST wire        6 the four doors: THE WIRE    15 no drug, no hypnosis   16 the barracks: break the tribe
//  17 lectures   18 the crude way (grey)   19 tea + the tiny true thing   20 essay → newspaper → staircase: THE SMALL YES
//  21 excuses crumple → "maybe I meant it" → cognitive dissonance   22 Skit 2
import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Baby, Brain, DrMid, DrSuit, Ethan, Instructor, NameTag, PAL, Person, toonHandAt } from "../lib/cast";
import { AdAgency, Cam04, CampSnow, CiaOffice, DoorRoom, FEET, MATTRESS, PressRoom, ShipDeck, SkitSet, Stage04, STUDY_TABLE, StudyHut, Table, Teacup, WatsonLab } from "../lib/places";
import { Balance, CigPack, Cigarette, Clock, Microphone, Newspaper, PaperSheet, Plum, Rifle, RobotIcon, WireBoard } from "../lib/props";
import { SkitBubbles, skit } from "../lib/skit";
import { ArchivePhoto, DoorIcon, EraBadge, GOLD, HandCaption, LabCard, PersonIntro, Txt } from "../lib/ui";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const prog = (now: number, t0: number, t1: number) => (now - t0) / (t1 - t0);
const Svg: React.FC<{ readonly children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
    {children}
  </svg>
);
const Chip: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly rot?: number }> = ({ x, y, t, p, size = 40, fill = PAL.paper, rot = 0 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${p})`}>
      <rect x={-t.length * size * 0.32 - 30} y={-size * 0.95} width={t.length * size * 0.64 + 60} height={size * 1.75} rx={18} fill={fill} {...O} strokeWidth={3} />
      <Txt x={0} y={size * 0.33} t={t} size={size} />
    </g>
  ) : null;
/** A big door card ("THE WIRE" …) — door index i. */
const DoorCard: React.FC<{ readonly x: number; readonly y: number; readonly i: number; readonly p: number }> = ({ x, y, i, p }) => {
  if (p <= 0.01) return null;
  const name = ["THE WIRE", "THE WIPE", "THE TRIBE", "THE SMALL YES"][i];
  const fill = [PAL.orange, PAL.sky, PAL.sage, PAL.mustard][i];
  return (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-180} y={-150} width={360} height={300} rx={26} fill={fill} {...O} strokeWidth={3} />
      <DoorIcon i={i} x={0} y={-40} s={1.6} />
      <Txt x={0} y={100} t={name} size={name.length > 10 ? 42 : 52} />
    </g>
  );
};
const Tick: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly s?: number }> = ({ x, y, p, s = 1 }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${p * s})`}>
      <circle r={42} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M -20 2 L -5 18 L 22 -16" stroke={PAL.blue} strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  ) : null;

const P2 = at("It's funny in a cartoon");
const a = (phrase: string) => at(phrase, P2);
const e = (phrase: string) => endOf(phrase, P2);
const T = {
  funny: P2,
  left: a("Albert left the hospital"),
  nobody: a("Nobody knows for certain"),
  sameYear: a("That same year"),
  forced: a("forced out of Johns Hopkins"),
  whereTake: a("So where did he take"),
  whereEnd: e("from the outside"),
  advertising: a("Advertising"),
  never: a("Watson was never short"),
  dozen: a("a dozen healthy infants"),
  doctor: a("A doctor"),
  lawyer: a("a lawyer"),
  artist: a("an artist"),
  thief: a("even a thief"),
  admitted: a("He admitted"),
  joined: a("He joined the J"),
  vp: a("vice president"),
  idea: a("His idea was simple"),
  soap: a("Stop selling soap"),
  feelings: a("Sell it with feelings"),
  pairFear: a("with fear"),
  love: a("with love"),
  status: a("with status"),
  reach: a("until people reach"),
  hate: a("And the same trick works"),
  film1940: a("In 1940"),
  pairGroup: a("Pair a group"),
  beforeThought: a("before they've had"),
  backdoor: a("That's backdoor one"),
  cant: a("It can't make a loyal soldier"),
  forThat: a("For that, the world"),
  newWord: a("a new word"),
  newWordEnd: e("arrived in 1950"),
  sept: a("In September 1950"),
  aboutHow: a("It was about how"),
  nobodyPrinted: a("nobody in English"),
  brainwashing: a("Brainwashing"),
  magic: a("Hunter made it sound"),
  robot: a("turned into a robot"),
  stuck: a("The word stuck"),
  during: a("During the Korean War"),
  yalu: a("near the Yalu River"),
  ended: a("When the war ended"),
  captured: a("Captured airmen"),
  petitions: a("Many prisoners had signed"),
  twentyOne: a("And twenty-one"),
  people: a("People wanted to know"),
  scars: a("no broken bones"),
  young: a("A young psychologist"),
  lifton: a("A military psychiatrist"),
  found: a("They found no magic"),
  method: a("What they found was a method"),
  camps: a("The camps called it"),
  breakGroup: a("Step one was to break the group"),
  stick: a("Prisoners who stick together"),
  officers: a("took the officers"),
  sure: a("Then they made sure"),
  call: a("A guard might call Ethan"),
  sendBack: a("send him back"),
  hadnt: a("Ethan hadn't said"),
  informed: a("informed on someone"),
  weeks: a("Within weeks"),
  tribe: a("That's backdoor three"),
  hours: a("Then came hours"),
  clever: a("And then the clever part"),
  crude: a("A crude interrogator"),
  mightSign: a("Ethan might sign"),
  forcedMe: a("I only signed because"),
  instructors: a("So the instructors"),
  tiny: a("something tiny and true"),
  perfect: a("Is America perfect"),
  unemployment: a("There's unemployment"),
  crime: a("There's some crime"),
  harmless: a("It sounds harmless"),
  agrees: a("So Ethan agrees"),
  writeDown: a("would you write those down"),
  readOut: a("would you read it out"),
  essay: a("would you write a short essay"),
  prize: a("Sometimes there was a prize"),
  plum: a("Some fruit"),
  eachStep: a("Each step is only"),
  smallYes: a("That's backdoor four"),
  whyPrize: a("And here's why the prize"),
  bigReward: a("I did it for a big reward"),
  forcedMe2: a("Or, they forced me"),
  another: a("needs another reason"),
  easiest: a("And the easiest reason"),
  meantIt: a("maybe I meant it"),
  psych: a("Psychologists call that"),
  dissonance: a("cognitive dissonance"),
  dissEnd: e("cognitive dissonance"),
  edits: a("quietly edits the belief"),
  lifton3: a("Lifton found a third step"),
};
const SK = skit(2);
export const PART2_START = P2;
export const PART2_END = T.lifton3;

// ---------- 1, 2: the empty lab, Watson leaves
const EmptyLab: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gone = ramp(now, T.left, T.left + 1.2);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540], [T.sameYear, 1.12, MATTRESS.x, 520]]}>
          <WatsonLab rat={false}>
            <g opacity={1 - gone}>
              <Baby x={MATTRESS.x - 60} y={MATTRESS.top} s={1.4} fear={0.3} />
            </g>
          </WatsonLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1920 · JOHNS HOPKINS" />
        <Chip x={MATTRESS.x} y={520} t="LEFT THE HOSPITAL" p={popAt(now, T.left + 0.8)} size={38} />
        <g opacity={ramp(now, T.nobody - 0.3, T.nobody + 0.3)}>
          <WireBoard x={960} y={230} s={0.82} title="INSIDE ALBERT'S HEAD" from="WHITE FUR" to="FEAR" p={1} color={PAL.orange} />
          <Chip x={960} y={410} t="NEVER UNDONE" p={popAt(now, T.nobody + 0.6)} size={34} fill={GOLD} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
const WalkOut: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, T.forced, T.whereTake + 0.5);
  const x = 470 + 1650 * walk;
  const hand = toonHandAt(x, FEET, 1.5, 1, 30);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <WatsonLab rat={false}>
            <DrMid x={x} y={FEET} expression="sad" walkPhase={walk > 0 && walk < 1 ? now * 9 : undefined} leftArm={14} rightArm={30} />
            <g transform={`translate(${hand.x - 10} ${hand.y - 50})`} {...O}>
              <rect x={-60} y={0} width={120} height={90} rx={6} fill="#c08a5a" />
              <path d="M -60 20 L 60 20" strokeWidth={1.6} />
            </g>
            <NameTag x={x} y={290} name="John B. Watson" />
          </WatsonLab>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1920 · JOHNS HOPKINS" />
        <Chip x={960} y={160} t="FORCED OUT · 1920" p={popAt(now, T.forced)} size={40} />
        <HandCaption now={now} text="so where did he take it?" start={T.whereTake} end={T.whereEnd} x={960} y={1000} size={56} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 3: the ad agency
const JOBS = [
  { i: 2, t: "DOCTOR", at: () => T.doctor },
  { i: 5, t: "LAWYER", at: () => T.lawyer },
  { i: 8, t: "ARTIST", at: () => T.artist },
  { i: 11, t: "THIEF", at: () => T.thief },
];
const BELT = [
  { t: "FEAR", at: () => T.pairFear, c: PAL.orange },
  { t: "LOVE", at: () => T.love, c: PAL.coral },
  { t: "STATUS", at: () => T.status, c: PAL.mustard },
];
const AgencyScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const walk = ramp(now, t0, t0 + 1.6);
  const wx = 2050 - 560 * walk;
  const dozen = ramp(now, T.dozen - 0.3, T.dozen + 0.3) * ramp(now, T.joined - 0.3, T.joined + 0.2, 1, 0);
  const belt = ramp(now, T.idea, T.idea + 0.5);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <AdAgency>
            <DrSuit x={wx} y={FEET} expression="smug" walkPhase={walk > 0 && walk < 1 ? now * 9 : undefined} facing={-1} leftArm={14} rightArm={now >= T.never ? 60 : 14} />
            <NameTag x={wx} y={290} name="John B. Watson" />
            {dozen > 0.01 && (
              <g opacity={dozen}>
                {Array.from({ length: 12 }, (_, k) => (
                  <Baby key={k} x={110 + k * 84} y={900} s={0.6} />
                ))}
                {JOBS.map((j) => {
                  const p = popAt(now, j.at());
                  return p > 0.01 ? (
                    <g key={j.t} transform={`translate(${110 + j.i * 84} 740) scale(${p})`}>
                      <rect x={-80} y={-28} width={160} height={52} rx={12} fill={GOLD} {...O} />
                      <Txt x={0} y={10} t={j.t} size={28} />
                    </g>
                  ) : null;
                })}
              </g>
            )}
            {belt > 0.01 && (
              <g opacity={belt}>
                <rect x={100} y={720} width={1000} height={36} rx={18} fill="#5c6672" {...O} />
                {[160, 300, 440, 580, 720, 860, 1000].map((cx) => (
                  <circle key={cx} cx={cx} cy={738} r={12} fill="#9aa3ad" {...O} />
                ))}
                <g transform="translate(220 640)" {...O}>
                  <rect x={-70} y={-70} width={140} height={110} rx={10} fill={PAL.sky} />
                  <Txt x={0} y={4} t="SOAP" size={34} />
                </g>
                {BELT.map((b, k) => {
                  const p = popAt(now, b.at());
                  return p > 0.01 ? (
                    <g key={b.t}>
                      <g transform={`translate(${330 + k * 205} 630) scale(${p})`}>
                        <path d="M -16 0 L 16 0 M 0 -16 L 0 16" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                      </g>
                      <g transform={`translate(${440 + k * 205} 630) scale(${p * 1.15})`}>
                      <circle r={62} fill={b.c} {...O} />
                      <Txt x={0} y={12} t={b.t} size={b.t.length > 4 ? 26 : 32} />
                      </g>
                    </g>
                  ) : null;
                })}
                {now >= T.reach && (
                  <g opacity={ramp(now, T.reach, T.reach + 0.5)}>
                    <path d="M 980 640 L 1060 640 M 1040 620 L 1062 640 L 1040 660" stroke={INK} strokeWidth={6} fill="none" />
                  </g>
                )}
              </g>
            )}
          </AdAgency>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1920s · NEW YORK" pop={popAt(now, T.advertising)} />
        <HandCaption now={now} text="advertising" start={T.advertising} end={T.advertising + 0.9} hide={T.never + 1} x={560} y={330} size={66} light={false} />
        {now >= T.dozen && now < T.joined && (
          <g opacity={ramp(now, T.dozen, T.dozen + 0.4) * ramp(now, T.joined - 0.3, T.joined, 1, 0)}>
            <rect x={110} y={280} width={920} height={110} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={570} y={352} t="“GIVE ME A DOZEN HEALTHY INFANTS…”" size={36} />
            {now >= T.admitted && (
              <g transform={`translate(570 450) scale(${popAt(now, T.admitted + 0.3)})`}>
                <rect x={-330} y={-34} width={660} height={64} rx={14} fill={GOLD} {...O} />
                <Txt x={0} y={10} t="“…I am going beyond my facts”" size={30} />
              </g>
            )}
            <Txt x={570} y={520} t="Watson, Behaviorism, 1925" size={24} color={PAL.navy} />
          </g>
        )}
        {now >= T.joined && now < T.idea + 0.5 && (
          <g transform={`translate(560 360) scale(${popAt(now, T.vp)})`} opacity={ramp(now, T.idea, T.idea + 0.5, 1, 0)}>
            <rect x={-300} y={-70} width={600} height={140} rx={10} fill="#c9952e" {...O} strokeWidth={3} />
            <rect x={-280} y={-52} width={560} height={104} rx={6} fill={GOLD} {...O} />
            <Txt x={0} y={-6} t="J. B. WATSON" size={40} />
            <Txt x={0} y={34} t="VICE PRESIDENT · 1924" size={28} />
          </g>
        )}
        <HandCaption now={now} text="sell it with feelings" start={T.feelings} end={T.feelings + 1.2} hide={T.hate} x={600} y={400} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 4, 5: the 1940 film card; GROUP → DISGUST
const ReelScene: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  const dark = ramp(now, t1 - 1.2, t1 - 0.2);
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        <g opacity={1 - dark * 0.8}>
          <path d="M 760 470 L 1700 250 L 1700 830 Z" fill="#f2e6c4" opacity={0.18} stroke="none" />
          <g transform="translate(600 470)" {...O}>
            {[-1, 1].map((k) => (
              <g key={k} transform={`translate(${k * 120} -80) rotate(${now * 40})`}>
                <circle r={90} fill="#5c6672" />
                {[0, 72, 144, 216, 288].map((r) => (
                  <circle key={r} cx={55 * Math.cos((r * Math.PI) / 180)} cy={55 * Math.sin((r * Math.PI) / 180)} r={18} fill="#2d2f45" />
                ))}
              </g>
            ))}
            <rect x={-170} y={20} width={340} height={150} rx={18} fill="#7d8796" />
          </g>
        </g>
        <g transform={`translate(1280 540) scale(${popAt(now, T.film1940)})`}>
          <rect x={-300} y={-70} width={600} height={140} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={14} t="1940 · PROPAGANDA FILM" size={40} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};
const DisgustScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const warn = now >= T.beforeThought ? 0.5 + 0.5 * Math.sin(now * 8) : 0;
  return (
    <AbsoluteFill style={{ background: "#2d2f45" }}>
      <Svg>
        <WireBoard x={960} y={500} s={1.4} from="GROUP" to="DISGUST" p={ramp(now, t0 + 0.3, T.beforeThought)} spark={ramp(now, T.beforeThought - 0.4, T.beforeThought) * ramp(now, T.beforeThought + 0.6, T.beforeThought + 1.2, 1, 0)} color={PAL.orange} />
        <circle cx={960} cy={180} r={36} fill={PAL.orange} opacity={warn} {...O} />
        <HandCaption now={now} text="before a single thought" start={T.beforeThought} end={T.beforeThought + 1.3} x={960} y={900} size={58} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 6: the four doors (door 1 lit)
const DoorsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lit = [ramp(now, T.backdoor, T.backdoor + 0.4), 0, 0, 0];
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540], [T.forThat, 1, 960, 540], [T.forThat + 1.5, 1.2, 960, 560]]}>
          <DoorRoom lit={lit}>
            <Brain x={1640} y={1020} scale={0.8} mood={now >= T.cant ? "worried" : "happy"} />
          </DoorRoom>
        </Cam04>
      </Stage04>
      <Svg>
        <HandCaption now={now} text="for that… a new word" start={T.newWord - 1} end={T.newWordEnd} x={960} y={150} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 7: the press room — 洗脑 → BRAIN-WASHING
const PressScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const chars = ramp(now, T.aboutHow + 1, T.aboutHow + 2) * ramp(now, T.brainwashing - 0.2, T.brainwashing + 0.3, 1, 0);
  const robot = popAt(now, T.robot);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <PressRoom headline={now >= T.brainwashing ? "BRAIN-WASHING" : ""}>
            <DrSuit x={840} y={FEET} expression="smug" leftArm={20} rightArm={50} />
            <NameTag x={840} y={290} name="Edward Hunter" sub="journalist · ex-OSS" />
          </PressRoom>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1950 · MIAMI" pop={popAt(now, T.sept)} />
        {chars > 0.01 && (
          <g opacity={chars}>
            <rect x={100} y={260} width={540} height={330} rx={26} fill={PAL.paper} {...O} strokeWidth={3} />
            <text x={370} y={450} textAnchor="middle" fontSize={150} fill={INK} stroke="none" fontFamily="'Noto Sans SC','Microsoft YaHei','SimHei',sans-serif">
              洗脑
            </text>
            <Txt x={370} y={540} t="xǐ nǎo · wash · brain" size={34} color={PAL.blue} />
          </g>
        )}
        {robot > 0.01 && (
          <g opacity={ramp(now, T.during - 0.4, T.during, 1, 0)}>
            <RobotIcon x={440} y={520} s={1.3 * robot} />
            <Chip x={440} y={790} t="MAGIC?" p={popAt(now, T.stuck)} size={40} fill={GOLD} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 8–10: real photos
const KoreaNight: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch2-korea-night.jpg" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.15, x: 0, y: 60 }} caption="NASA · ISS, 2024 · public domain" grade={false} />
      <Svg>
        <EraBadge text="1950–1953 · KOREA" pop={popAt(now, t0 + 0.1)} />
        <HandCaption now={now} text="marched north" start={T.during + 2.5} end={T.during + 3.6} x={560} y={900} size={60} />
      </Svg>
    </AbsoluteFill>
  );
};
const Camp5: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return <ArchivePhoto src="brainwash/archival/ch2-pow-camp5.jpg" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.12, x: 40, y: 0 }} ring={{ x: 1100, y: 560, r: 160, label: "POW CAMP No. 5 · YALU RIVER" }} ringAt={0.15} caption="Australian War Memorial · public domain" />;
};
const BigSwitch: React.FC<SceneProps> = ({ t0, t1 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <ArchivePhoto src="brainwash/archival/ch2-big-switch-1.jpg" p={prog(now, t0, t1)} from={{ z: 1, x: 0, y: 0 }} to={{ z: 1.12, x: 0, y: 30 }} caption="Operation Big Switch, 1953 · NARA · public domain" />
      <Svg>
        <EraBadge text="1953 · PANMUNJOM" pop={popAt(now, t0 + 0.1)} />
        <HandCaption now={now} text="what came back shocked America" start={T.ended + 1.4} end={T.ended + 3.4} x={960} y={1000} size={56} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 11, 12: confessions; the 21 who stayed
const RadioScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sheets = Math.floor(ramp(now, T.petitions, T.petitions + 3, 0, 6.99));
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <StudyHut table={false}>
            <Microphone x={760} y={FEET - 40} s={1.3} label="RADIO PEKING" />
            <Ethan x={1040} y={FEET} era="pow" expression="worried" leftArm={14} rightArm={55} facing={-1} rightItem={<PaperSheet x={0} y={-60} s={0.42} title="CONFESSION" lines={3} />} />
            {Array.from({ length: sheets }, (_, k) => (
              <PaperSheet key={k} x={1460 + (k % 2) * 30} y={700 - k * 34} s={0.85} rot={-6 + k * 3} title="PEACE PETITION" lines={4} />
            ))}
          </StudyHut>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · YALU RIVER" />
        <HandCaption now={now} text="germ bombs?" start={T.captured + 2.4} end={T.captured + 3.6} x={450} y={300} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};
const GateScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const go = ramp(now, T.twentyOne + 0.8, T.people - 0.2);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <CampSnow>
            {Array.from({ length: 21 }, (_, k) => {
              const row = k % 3;
              const x = 520 + Math.floor(k / 3) * 120 + row * 40 + go * (900 + row * 120);
              return <Person key={k} x={x} y={FEET - 40 + row * 30} scale={0.62} men n={k} uniform="#7d8a55" facing={1} walkPhase={go > 0 && go < 1 ? now * 9 + k : undefined} />;
            })}
          </CampSnow>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1953 · PANMUNJOM" />
        <g transform={`translate(330 250) scale(${popAt(now, T.twentyOne)})`}>
          <rect x={-130} y={-80} width={260} height={160} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
          <Txt x={0} y={20} t="21" size={90} color={PAL.orange} />
          <Txt x={0} y={64} t="STAYED" size={26} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 13, 14, 15: the Pentagon; Schein + Lifton; no magic
const PentagonScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <CiaOffice file="POW FILES">
            <DrSuit x={820} y={FEET} expression="shock" leftArm={20} rightArm={50} />
            <DrMid x={1600} y={FEET} expression="worried" facing={-1} leftArm={20} rightArm={20} />
          </CiaOffice>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1953 · WASHINGTON" />
        <Chip x={1190} y={560} t="NO SCARS" p={popAt(now, T.scars)} size={44} fill={GOLD} rot={-6} />
        <HandCaption now={now} text="how were they flipped?" start={T.people + 0.4} end={T.people + 2} x={960} y={180} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};
const ShipScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <ShipDeck>
            <DrMid x={620} y={FEET} expression="neutral" leftArm={30} rightArm={60} />
            {now < T.lifton + 3.4 && <NameTag x={620} y={290} name="Edgar Schein" sub="psychologist" />}
            <Ethan x={960} y={FEET} era="pow" facing={-1} expression="neutral" />
            <DrSuit x={1420} y={FEET} expression="neutral" facing={-1} leftArm={60} rightArm={30} opacity={ramp(now, T.lifton, T.lifton + 0.4)} />
            {now >= T.lifton && now < T.lifton + 3.4 && <NameTag x={1420} y={290} name="Robert Jay Lifton" sub="military psychiatrist" />}
          </ShipDeck>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1953 · THE SHIP HOME" />
        <PersonIntro now={now} at={T.lifton} src="brainwash/archival/person-lifton.jpg" name="Robert Jay Lifton" sub="psychiatrist" credit="Robert Jay Lifton · Mark Bunker · CC BY-SA 3.0" />
        {/* the lab card waits until Lifton's real-photo intro (3.2 s) has gone */}
        {now >= T.lifton + 3.4 && (
          <g opacity={ramp(now, T.lifton + 3.4, T.lifton + 3.8)}>
            <LabCard x={960} y={110} n={2} badge="1956–1961 · SCHEIN · LIFTON" title="COERCIVE PERSUASION / THOUGHT REFORM" accent={PAL.teal} w={1080} />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};
const NoMagicScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const icons = ["DRUG", "HYPNOSIS", "IMPLANT"];
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <StudyHut cup={now >= T.method} />
        </Cam04>
      </Stage04>
      <Svg>
        {icons.map((ic, k) => {
          const p = popAt(now, t0 + 0.6 + k * 0.7);
          return p > 0.01 ? (
            <g key={ic} transform={`translate(${560 + k * 400} 330) scale(${p})`}>
              <circle r={100} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={12} t={ic} size={30} />
              <path d="M -70 -70 L 70 70 M 70 -70 L -70 70" stroke={PAL.orange} strokeWidth={12} opacity={ramp(now, t0 + 1 + k * 0.7, t0 + 1.3 + k * 0.7)} />
            </g>
          ) : null;
        })}
        <HandCaption now={now} text="a method" start={T.method + 1.2} end={T.method + 2} x={960} y={560} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 16: the barracks — break the tribe
const MEN = [230, 520, 810, 1100, 1390, 1680];
const ETHAN_I = 3;
const OFFICERS = [0, 5];
const BarracksScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const officersGone = ramp(now, T.officers, T.officers + 2.2);
  const walkOut = ramp(now, T.call, T.call + 2);
  const walkBack = ramp(now, T.sendBack, T.sendBack + 2);
  const away = walkOut - walkBack;
  const ethanX = MEN[ETHAN_I] - (MEN[ETHAN_I] - 300) * Math.max(0, away);
  const ethanFront = away > 0.01 || (walkOut > 0 && walkBack < 1);
  const suspicion = ramp(now, T.hadnt + 1, T.hadnt + 2);
  const alone = ramp(now, T.weeks, T.weeks + 1.2);
  const xs = MEN.map((x, i) => (i === ETHAN_I ? ethanX : i === 0 ? x - 800 * officersGone : i === 5 ? x + 800 * officersGone : x));
  const stay = MEN.map((_, i) => i).filter((i) => !OFFICERS.includes(i));
  const walking = (walkOut > 0 && walkOut < 1) || (walkBack > 0 && walkBack < 1);
  const ethan = (
    <Ethan x={ethanX} y={FEET + (ethanFront ? 50 : 0)} era="pow" expression={suspicion > 0.5 ? "worried" : "neutral"} walkPhase={walking ? now * 9 : undefined} facing={walkOut > 0 && walkOut < 1 ? -1 : 1} rightItem={now >= T.sendBack ? <CigPack s={1.1} /> : undefined} />
  );
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <StudyHut table={false}>
            {now >= T.call - 0.5 && now < T.hadnt && <Instructor x={110} y={FEET} expression="happy" leftArm={20} rightArm={70} />}
            {MEN.map((_, i) =>
              i === ETHAN_I ? (ethanFront ? null : <React.Fragment key={i}>{ethan}</React.Fragment>) : (
                <Person key={i} x={xs[i]} y={FEET} men n={i} uniform="#7d8a55" expression={suspicion > 0.5 ? "angry" : "neutral"} facing={suspicion > 0.5 ? (xs[i] < ethanX ? 1 : -1) : i === 0 ? -1 : 1} walkPhase={OFFICERS.includes(i) && officersGone > 0 && officersGone < 1 ? now * 9 : undefined} />
              ),
            )}
            {OFFICERS.map((i) => (
              <g key={i} transform={`translate(${xs[i]} ${FEET - 1.5 * 262})`} {...O}>
                <path d="M -30 0 L -14 -10 L 2 0 M -30 10 L -14 0 L 2 10" stroke={GOLD} strokeWidth={5} fill="none" />
              </g>
            ))}
            {ethanFront && ethan}
          </StudyHut>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · CAMP NO. 5" />
        {/* trust lines between neighbours (blue), turning into question marks (orange) */}
        {MEN.slice(0, -1).map((_, i) => {
          const edge = OFFICERS.includes(i) || OFFICERS.includes(i + 1);
          const op = (1 - alone) * (edge ? 1 - officersGone : 1);
          if (op <= 0.01) return null;
          const mx = (xs[i] + xs[i + 1]) / 2;
          return (
            <g key={i} opacity={op}>
              <path d={`M ${xs[i] + 50} 345 Q ${mx} 270 ${xs[i + 1] - 50} 345`} stroke={suspicion > 0.5 ? PAL.orange : PAL.blue} strokeWidth={6} strokeDasharray="12 10" fill="none" />
              {suspicion > 0.5 && <Txt x={mx} y={290} t="?" size={72} color={PAL.orange} />}
            </g>
          );
        })}
        <Chip x={960} y={150} t="WHO TALKED?" p={popAt(now, T.informed) * (1 - alone)} size={44} fill={GOLD} />
        {alone > 0.01 && stay.map((i) => <ellipse key={i} cx={xs[i]} cy={FEET - 260} rx={125} ry={300} fill="none" stroke={PAL.sky} strokeWidth={6} opacity={alone} />)}
        <g transform="translate(960 175) scale(0.82) translate(-960 -175)">
          <DoorCard x={960} y={175} i={2} p={popAt(now, T.tribe)} />
        </g>
        <HandCaption now={now} text="break the group" start={T.breakGroup} end={T.breakGroup + 1.4} hide={T.stick + 2} x={960} y={190} size={60} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 17, 18: lectures; the crude way
const LectureScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540], [T.clever, 1.08, 1100, 560]]}>
          <StudyHut table={false}>
            <Instructor x={300} y={FEET} expression="happy" leftArm={20} rightArm={110} />
            {[760, 1010, 1510, 1760].map((x, k) => (
              <Person key={x} x={x} y={FEET} men n={k + 2} uniform="#7d8a55" sitting expression={k === 1 ? "asleep" : "sad"} facing={-1} />
            ))}
            <Ethan x={1260} y={FEET} era="pow" sitting facing={-1} expression={now > t0 + 3 ? "asleep" : "sad"} />
          </StudyHut>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · STUDY GROUP" />
        <Clock x={1620} y={200} s={1.1} speed={30} />
        <HandCaption now={now} text="hours, day after day" start={T.hours + 0.4} end={T.hours + 2.2} hide={T.clever} x={700} y={200} size={58} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};
const CrudeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const thought = popAt(now, T.forcedMe);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "grayscale(0.85) brightness(0.92)" }}>
        <Stage04>
          <StudyHut cup={false}>
            <Ethan x={STUDY_TABLE.x - 330} y={FEET} era="pow" sitting expression="worried" sweat={2} rightArm={now >= T.mightSign ? 60 : 20} />
            <Instructor x={STUDY_TABLE.x + 380} y={FEET} expression="angry" facing={-1} leftArm={70} rightArm={20} />
            <Rifle x={STUDY_TABLE.x + 210} y={FEET - 380} s={1.1} rot={180} />
            <PaperSheet x={STUDY_TABLE.x} y={STUDY_TABLE.top - 30} s={0.7} rot={-90} title="MY COUNTRY IS EVIL" lines={3} />
          </StudyHut>
        </Stage04>
      </AbsoluteFill>
      <Svg>
        <Chip x={960} y={140} t="THE CRUDE WAY" p={popAt(now, t0 + 0.2)} size={40} />
        {thought > 0.01 && (
          <g transform={`translate(420 280) scale(${thought})`}>
            <ellipse rx={260} ry={90} fill={PAL.paper} {...O} strokeWidth={3} />
            <circle cx={-40} cy={130} r={18} fill={PAL.paper} {...O} />
            <circle cx={-10} cy={170} r={10} fill={PAL.paper} {...O} />
            <Txt x={0} y={14} t="THEY FORCED ME." size={40} />
          </g>
        )}
        <g opacity={ramp(now, T.forcedMe + 1.2, T.forcedMe + 1.6)}>
          <path d="M 700 230 L 780 260 L 780 330 Q 780 380 740 400 Q 700 380 700 330 Z" transform="translate(-60 0)" fill={PAL.sky} {...O} strokeWidth={3} />
          <path d="M 660 310 L 676 326 L 704 292" fill="none" stroke={PAL.navy} strokeWidth={8} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 19, 20, 21: tea; essay → newspaper → staircase; excuses → dissonance
const TeaScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const items = [
    { t: "UNEMPLOYMENT", at: T.unemployment },
    { t: "SOME CRIME", at: T.crime },
    { t: "NOBODY'S PERFECT", at: T.perfect + 0.8 },
  ];
  const write = ramp(now, T.writeDown, T.writeDown + 1.2);
  const stand = now >= T.readOut + 0.4;
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <StudyHut>
            <Ethan x={STUDY_TABLE.x - 330} y={FEET} era="pow" sitting={!stand} expression="neutral" rightArm={stand ? 70 : write > 0 ? 60 : 20} />
            <Instructor x={STUDY_TABLE.x + 330} y={FEET} sitting facing={-1} expression="happy" leftArm={20} rightArm={40} />
            {write > 0.01 && !stand && <PaperSheet x={STUDY_TABLE.x - 80} y={STUDY_TABLE.top - 30} s={0.6} rot={-90} lines={Math.ceil(3 * write)} title="SHORT LIST" />}
            {stand && <PaperSheet x={STUDY_TABLE.x - 200} y={430} s={0.6} title="SHORT LIST" lines={3} />}
          </StudyHut>
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · CAMP NO. 5" />
        <HandCaption now={now} text="something tiny and true" start={T.tiny} end={T.tiny + 1.4} hide={T.perfect} x={960} y={170} size={58} light={false} />
        {now >= T.perfect && now < T.harmless + 1.5 && (
          <g opacity={ramp(now, T.harmless + 1, T.harmless + 1.5, 1, 0)}>
            <path d="M 1290 380 L 1230 470 L 1350 400 Z" fill={PAL.paper} {...O} />
            <rect x={1040} y={110} width={680} height={290} rx={30} fill={PAL.paper} {...O} strokeWidth={3} />
            <Txt x={1380} y={175} t="IS AMERICA PERFECT?" size={36} />
            {items.map((it, k) => (
              <g key={it.t} opacity={ramp(now, it.at, it.at + 0.3)}>
                <Txt x={1380} y={240 + k * 52} t={`• ${it.t}`} size={32} color={PAL.navy} />
              </g>
            ))}
          </g>
        )}
        <Tick x={STUDY_TABLE.x - 330} y={330} p={popAt(now, T.agrees) * ramp(now, T.writeDown, T.writeDown + 0.3, 1, 0)} />
        <Chip x={960} y={170} t="READ IT OUT" p={popAt(now, T.readOut + 0.4)} size={40} fill={GOLD} />
      </Svg>
    </AbsoluteFill>
  );
};
const EssayScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const stairs = ramp(now, T.eachStep, T.eachStep + 1.5);
  const paper = ramp(now, t0 + 0.3, t0 + 0.8) * ramp(now, T.eachStep - 0.3, T.eachStep, 1, 0);
  return (
    <AbsoluteFill>
      <Stage04>
        <Cam04 now={now} keys={[[t0, 1, 960, 540]]}>
          <StudyHut cup={false} />
        </Cam04>
      </Stage04>
      <Svg>
        <EraBadge text="1951 · CAMP NO. 5" />
        {paper > 0.01 && (
          <g opacity={paper}>
            <Newspaper x={760} y={500} s={1.05} rot={-4} head="AMERICA ISN'T PERFECT" mast="CAMP NEWS" />
            {now >= T.prize && (
              <g transform={`translate(1300 520) scale(${popAt(now, T.prize + 0.4)})`}>
                <rect x={-170} y={-120} width={340} height={240} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
                <Txt x={0} y={-70} t="PRIZE" size={36} color={PAL.orange} />
                <Cigarette x={-60} y={0} s={1.6} />
                <Cigarette x={-60} y={34} s={1.6} />
                {now >= T.plum && <Plum x={80} y={20} s={1.4} />}
              </g>
            )}
          </g>
        )}
        {stairs > 0.01 && (
          <g>
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k} opacity={ramp(stairs, k / 5, (k + 1) / 5)}>
                <rect x={340 + k * 170} y={820 - k * 90} width={170} height={90 + k * 90} fill={k === 4 ? PAL.mustard : PAL.paper} {...O} strokeWidth={3} />
              </g>
            ))}
            <Txt x={1300} y={420} t="each a little bigger" size={36} font={undefined} />
          </g>
        )}
        <DoorCard x={1500} y={700} i={3} p={popAt(now, T.smallYes + 1.2)} />
      </Svg>
    </AbsoluteFill>
  );
};
const ExcuseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const crumple = (at: number) => ramp(now, at + 1.2, at + 2);
  const card = (x: number, txt: string, c: number) =>
    c < 1 ? (
      <g transform={`translate(${x} ${420 + c * c * 600}) rotate(${c * 40}) scale(${1.35 * (1 - c * 0.5)})`}>
        <rect x={-210} y={-70} width={420} height={140} rx={16} fill={PAL.paper} {...O} strokeWidth={3} />
        <Txt x={0} y={14} t={txt} size={38} />
        <path d="M -150 -50 L 150 50 M 150 -50 L -150 50" stroke={PAL.orange} strokeWidth={10} opacity={ramp(now, x < 960 ? T.bigReward + 0.6 : T.forcedMe2 + 0.6, (x < 960 ? T.bigReward : T.forcedMe2) + 1)} />
      </g>
    ) : null;
  const blank = ramp(now, T.another, T.another + 0.5);
  const diss = ramp(now, T.psych, T.psych + 0.6);
  return (
    <AbsoluteFill style={{ background: "#e9dcf3" }}>
      <Svg>
        {diss < 0.99 && (
          <g opacity={1 - diss}>
            {now >= T.whyPrize && card(560, "BIG REWARD", crumple(T.bigReward))}
            {now >= T.bigReward && card(1360, "THEY FORCED ME", crumple(T.forcedMe2))}
            {blank > 0.01 && (
              <g transform={`translate(960 560) scale(${blank * 1.3})`}>
                <rect x={-320} y={-110} width={640} height={220} rx={22} fill={PAL.paper} {...O} strokeWidth={4} />
                {now >= T.meantIt && <Txt x={0} y={22} t="“MAYBE I MEANT IT.”" size={60} color={PAL.navy} />}
              </g>
            )}
          </g>
        )}
        {diss > 0.01 && (
          <g opacity={diss}>
            <Balance x={640} y={330} s={1.35} tilt={ramp(now, T.psych + 1, T.psych + 3, 0, 1) - ramp(now, T.edits, T.edits + 1.5, 0, 1)} left="WHAT I DO" right="WHAT I BELIEVE" />
            <g transform="translate(1450 470) scale(1.2)">
              <rect x={-230} y={-200} width={460} height={400} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={-150} t="WHO I AM" size={36} />
              <path d={`M -180 ${-40 + 60 * ramp(now, T.edits, T.edits + 1.5)} Q 0 ${-100 + 120 * ramp(now, T.edits, T.edits + 1.5)} 180 -40`} stroke={PAL.blue} strokeWidth={8} fill="none" />
              <path d="M -180 60 Q 0 0 180 60" stroke={PAL.sage} strokeWidth={8} fill="none" />
            </g>
            <Brain x={1700} y={1040} scale={0.75} mood="worried" leftArm={20} rightArm={130} />
          </g>
        )}
        <HandCaption now={now} text="cognitive dissonance" start={T.dissonance} end={T.dissEnd} x={960} y={140} size={64} light={false} />
      </Svg>
    </AbsoluteFill>
  );
};

// ---------- 22: Skit 2
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const ex = 640;
  const bx = 1380;
  return (
    <AbsoluteFill>
      <Stage04>
        <SkitSet>
          <Table x={ex + 170} top={690} w={480} />
          <Ethan x={ex - 60} y={FEET} sitting expression={now > SK.lines[1]?.start ? "smug" : "neutral"} rightArm={60} />
          <Teacup x={ex + 330} y={690} s={1.1} />
          <g transform={`translate(${ex + 130} 690) rotate(-3)`}>
            {[0, 1, 2, 3].map((k) => (
              <rect key={k} x={-150 + k * 3} y={-120 - k * 8} width={300} height={120} fill={PAL.paper} {...O} strokeWidth={1.6} />
            ))}
            <Txt x={8} y={-112} t="WHY MY HOMETOWN" size={24} />
            <Txt x={8} y={-82} t="MAYOR IS SLIGHTLY" size={24} />
            <Txt x={8} y={-52} t="ANNOYING · 40 pp." size={24} />
          </g>
          <Brain x={bx} y={FEET} scale={1.05} mood={now > SK.lines[2]?.start ? "shock" : "worried"} leftArm={40} rightArm={150} />
          <g transform={`translate(${bx + 150} ${FEET - 400})`} {...O}>
            <path d="M 0 0 L 0 160" strokeWidth={5} />
            <path d="M 0 0 L 90 22 L 0 44 Z" fill={PAL.paper} />
          </g>
        </SkitSet>
      </Stage04>
      <Svg>
        <SkitBubbles
          now={now}
          lines={SK.lines}
          pos={{
            ETHAN: { x: 520, y: 210, tx: ex - 30, ty: 400, w: 760 },
            BRAIN: { x: 1360, y: 210, tx: bx - 20, ty: 560, w: 820 },
          }}
        />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH2_SCENES = [
  { from: T.funny, to: T.sameYear, C: EmptyLab },
  { from: T.sameYear, to: T.advertising, C: WalkOut },
  { from: T.advertising, to: T.hate, C: AgencyScene },
  { from: T.hate, to: T.pairGroup, C: ReelScene },
  { from: T.pairGroup, to: T.backdoor, C: DisgustScene },
  { from: T.backdoor, to: T.sept, C: DoorsScene },
  { from: T.sept, to: T.during, C: PressScene },
  { from: T.during, to: T.yalu - 0.4, C: KoreaNight },
  { from: T.yalu - 0.4, to: T.ended, C: Camp5 },
  { from: T.ended, to: T.captured, C: BigSwitch },
  { from: T.captured, to: T.twentyOne, C: RadioScene },
  { from: T.twentyOne, to: T.people, C: GateScene },
  { from: T.people, to: T.young, C: PentagonScene },
  { from: T.young, to: T.found, C: ShipScene },
  { from: T.found, to: T.camps, C: NoMagicScene },
  { from: T.camps, to: T.hours, C: BarracksScene },
  { from: T.hours, to: T.crude, C: LectureScene },
  { from: T.crude, to: T.instructors, C: CrudeScene },
  { from: T.instructors, to: T.essay, C: TeaScene },
  { from: T.essay, to: T.whyPrize, C: EssayScene },
  { from: T.whyPrize, to: SK.start - 0.45, C: ExcuseScene },
  { from: SK.start - 0.45, to: T.lifton3, C: SkitScene },
];

export const CH2_SFX: readonly SfxCue[] = [
  { at: T.left + 0.6, name: "whoosh-soft" },
  { at: T.nobody, name: "swipe" },
  { at: T.nobody + 0.6, name: "ding" },
  { at: T.forced, name: "footsteps", len: 1.6 },
  { at: T.forced + 0.3, name: "pop-small" },
  { at: T.whereTake, name: "marker" },
  { at: T.advertising, name: "dingdong", gain: 0.45 },
  { at: T.dozen, name: "swipe" },
  ...JOBS.map((j) => ({ at: j.at(), name: "pop-small" as const })),
  { at: T.admitted + 0.3, name: "pop" },
  { at: T.vp, name: "ding" },
  { at: T.idea, name: "whoosh-soft" },
  { at: T.soap, name: "click" },
  ...BELT.map((b) => ({ at: b.at(), name: "pop" as const })),
  { at: T.reach, name: "swipe" },
  { at: T.hate, name: "whoosh-soft" },
  { at: T.film1940, name: "click" },
  { at: T.pairGroup, name: "neuron-zap", len: 0.8 },
  { at: T.beforeThought, name: "beep-monitor", len: 0.8, gain: 0.6 },
  { at: T.backdoor, name: "click" },
  { at: T.forThat, name: "whoosh" },
  { at: T.sept, name: "typing", len: 1.6 },
  { at: T.aboutHow + 1, name: "marker" },
  { at: T.brainwashing, name: "dingdong", gain: 0.45 },
  { at: T.robot, name: "pop" },
  { at: T.stuck, name: "pop-small" },
  { at: T.during, name: "camera-shutter" },
  { at: T.yalu - 0.4, name: "camera-shutter" },
  { at: T.ended, name: "camera-shutter" },
  { at: T.captured, name: "whoosh-soft" },
  { at: T.captured + 2.4, name: "marker" },
  ...[0, 1, 2, 3, 4, 5].map((k) => ({ at: T.petitions + k * 0.5, name: "swipe" as const })),
  { at: T.twentyOne, name: "slam" },
  { at: T.twentyOne + 0.8, name: "footsteps", len: 2 },
  { at: T.people, name: "whoosh-soft" },
  { at: T.scars, name: "pop" },
  { at: T.young, name: "whoosh-soft" },
  { at: T.lifton, name: "pop-small" },
  { at: T.lifton + 3.4, name: "swipe" },
  { at: T.found, name: "whoosh-soft" },
  ...[0, 1, 2].map((k) => ({ at: T.found + 0.6 + k * 0.7, name: "pop" as const })),
  ...[0, 1, 2].map((k) => ({ at: T.found + 1 + k * 0.7, name: "crunch-synth" as const })),
  { at: T.method + 1.2, name: "marker" },
  { at: T.camps, name: "whoosh-soft" },
  { at: T.officers, name: "footsteps", len: 1.8 },
  { at: T.call, name: "footsteps", len: 1.6 },
  { at: T.sendBack, name: "footsteps", len: 1.6 },
  { at: T.informed, name: "pop" },
  { at: T.weeks, name: "heavenly-shimmer", len: 1.6 },
  { at: T.tribe, name: "ding" },
  { at: T.hours, name: "clock-tick", len: 2 },
  { at: T.clever, name: "whoosh-soft" },
  { at: T.crude, name: "whoosh" },
  { at: T.forcedMe, name: "pop" },
  { at: T.forcedMe + 1.2, name: "ding" },
  { at: T.instructors, name: "whoosh-soft" },
  { at: T.tiny, name: "marker" },
  { at: T.perfect, name: "pop" },
  { at: T.unemployment, name: "pop-small" },
  { at: T.crime, name: "pop-small" },
  { at: T.agrees, name: "ding" },
  { at: T.writeDown, name: "marker" },
  { at: T.readOut + 0.4, name: "pop" },
  { at: T.essay, name: "swipe" },
  { at: T.prize + 0.4, name: "pop" },
  { at: T.plum, name: "pop-small" },
  ...[0, 1, 2, 3, 4].map((k) => ({ at: T.eachStep + k * 0.3, name: "click" as const })),
  { at: T.smallYes + 1.2, name: "ding" },
  { at: T.whyPrize, name: "whoosh-soft" },
  { at: T.bigReward + 1.2, name: "crunch-synth" },
  { at: T.forcedMe2 + 1.2, name: "crunch-synth" },
  { at: T.another, name: "pop" },
  { at: T.meantIt, name: "marker" },
  { at: T.psych, name: "swipe" },
  { at: T.edits, name: "scrub", len: 1.4 },
  { at: SK.start - 0.45, name: "whoosh" },
  ...SK.lines.map((l) => ({ at: l.start, name: "pop-small" as const })),
];
