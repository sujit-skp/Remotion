// Story 14 · ACT 4 "The four invisible traps" ("Trap one." → "…every impulse you have ever faced.").
//  A  CORRIDOR of four doors (each room 1800 wide, door in the middle; camera focus = the door, so screen x = world −
//     door + 960; LEFT zone 150–760 holds Lena, the door 790–1130, RIGHT zone 1160–1800 holds the study):
//     1 White-knuckle (brownies, no-no-no; Milyavskaya & Inzlicht 2017; Hofmann; 50 fights vs 2) ·
//     2 Moral licensing (proud morning, 8:30 PM couch, the smooth lawyer; Monin & Miller 2001, 91 studies; the free pass) ·
//     3 Emotional anesthesia (the polite story; the tiny wall; Wilson 2014: 67 % / 25 %; break vs anesthesia) ·
//     4 What-the-hell (Herman & Mack 1975 milkshake test; 30 → 45 min; the dominoes; Lally: one missed day is fine).
//  B  (cream fill) WORKSHOP board: the real price = self-trust; the airport friend; promises that fold; teaser.
import React from "react";
import { Chip, Speech, ThoughtCloud, win } from "./lib/bits";
import { ActCard, Chain, ListRows, Panel } from "./lib/beats";
import { BarCard, QuoteCard, Seat, Stamp, StatCard, cue, mid } from "./lib/cards";
import { CAST_S, Counsel, HOST_S, Lena, NameTag, PAL, Person } from "./lib/cast";
import { HostLive } from "./lib/host";
import { ClockBanner, VsPanels, clamp01, ease, lerp, pop } from "./lib/kit";
import { Coin, Dominoes, IceCream, Milkshake, Scale, ShockBox, SmallPhone, Voucher } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BOARD, COR_W, Corridor, DOORS, FEET, WORK_W, Workshop } from "./lib/sets";
import { EraBadge, HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";
import { ACT3_END } from "./act3";

const A0 = ACT3_END;
const T = {
  t1: at("Trap one", A0),
  picture: at("Picture what you think discipline", A0),
  someone: at("Someone sitting inches", A0),
  nono: at("whispering no, no, no", A0),
  hours: at("four straight hours", A0),
  worship: at("We worship that picture", A0),
  tough: at("We call it mental toughness", A0),
  research: at("The research tells a different story", A0),
  mily: at("In 2017, psychologists Marina", A0),
  semester: at("end of the semester", A0),
  two: at("They measured two things", A0),
  effort: at("How much effortful willpower", A0),
  temptations: at("how many temptations they ran into", A0),
  noPredict: at("Using more willpower did not predict", A0),
  fewer: at("Facing fewer temptations did", A0),
  drained: at("felt more drained", A0),
  hofmann: at("Hofmann's", A0),
  asMany: at("had just as many desires", A0),
  weaker: at("their desires were weaker", A0),
  conflict: at("caused less inner conflict", A0),
  resistLess: at("tried to resist less often", A0),
  heroes: at("not superheroes winning fifty fights", A0),
  architects: at("They are architects", A0),
  fightTwo: at("only have to fight two", A0),
  pillow: at("keep the phone beside your pillow", A0),
  illusion: at("falling into the White-Knuckle Illusion", A0),
  t2: at("Trap two", A0),
  doingWell: at("only switches on when you are doing well", A0),
  crush: at("You crush your morning", A0),
  gym: at("Gym.", A0),
  focused: at("Two hours of focused work", A0),
  noPhone: at("No phone.", at("Two hours of focused work", A0)),
  proud: at("You feel proud", A0),
  eight: at("Then eight thirty arrives", A0),
  couch: at("You sit on the couch", A0),
  lawyer: at("reasonable lawyer stands up", A0),
  lookAt: at("Look at everything you did today", A0),
  earned: at("You earned this", A0),
  scroll: at("Just scroll for a bit", A0),
  junk: at("Just order the junk food", A0),
  deserve: at("You deserve it", A0),
  call: at("Psychologists call this moral licensing", A0),
  monin: at("and Dale Miller described it", A0),
  review91: at("ninety-one studies", A0),
  modest: at("modest but real effect", A0),
  good: at("Doing something good can make us", A0),
  bites: at("it bites hardest", A0),
  clean: at("You eat clean all week", A0),
  focusAll: at("You focus all afternoon", A0),
  prison: at("feels like a prison sentence", A0),
  parole: at("self-sabotage will feel like parole", A0),
  t3: at("Trap three", A0),
  warned: at("This is the uncomfortable part", A0),
  reach: at("when you reach for your phone", A0),
  fridge: at("open the fridge", A0),
  tabs: at("or switch tabs", A0),
  polite: at("a polite story", A0),
  breakQ: at("I just need a quick break", A0),
  honest: at("Be honest", at("I just need a quick break", A0)),
  tired: at("Were you actually tired", A0),
  wall: at("a tiny wall of discomfort", A0),
  paragraph: at("write the first paragraph", A0),
  hum: at("a low hum of worry", A0),
  bored: at("Or you were simply bored", A0),
  stronger: at("boredom is stronger than it sounds", A0),
  wilson: at("In a 2014 study led by Timothy Wilson", A0),
  fifteen: at("for fifteen minutes", A0),
  button: at("A button that gave them", A0),
  men: at("Sixty-seven percent of the men", A0),
  women: at("twenty-five percent of the women", A0),
  entertain: at("did not want entertainment", A0),
  anesth: at("You wanted anesthesia", A0),
  instantly: at("anesthesia works instantly", A0),
  friction: at("Every time a little friction", A0),
  pacifier: at("reaches for the pacifier", A0),
  tolerance: at("your tolerance for ordinary discomfort shrinks", A0),
  elevator: at("stand in an elevator", A0),
  callBreak: at("You keep calling it a break", A0),
  restores: at("But a break restores you", A0),
  pauses: at("Anesthesia just pauses your life", A0),
  t4: at("Trap four", A0),
  herman: at("In 1975, researchers Peter Herman", A0),
  milkshake: at("Some people first drank a milkshake", A0),
  tubs: at("tubs of ice cream", A0),
  notDieting: at("People who were not dieting", A0),
  strict: at("Strict dieters did the opposite", A0),
  ateMore: at("they ate more", A0),
  broken: at("The diet was already broken", A0),
  nickname: at("a blunt nickname", A0),
  wth: at("The what-the-hell effect", A0),
  voice: at("You know this voice", A0),
  planned: at("You planned thirty minutes", A0),
  slip: at("You slip and scroll for forty-five", A0),
  shrugs: at("And a voice shrugs", A0),
  ruined: at("Well, today is ruined", A0),
  might: at("Might as well scroll all afternoon", A0),
  workout: at("You miss one workout", A0),
  budget: at("twenty dollars over budget", A0),
  why5: at("a five percent slip", A0),
  shame: at("Shame.", A0),
  allOr: at("all-or-nothing perfection contest", A0),
  numb: at("the fastest way to numb that shame", A0),
  goodNews: at("Here is the good news", A0),
  lally: at("Phillippa Lally", A0),
  missing: at("Missing a single day", A0),
  notCollapse: at("One slip is not the collapse", A0),
  voiceIs: at("The what-the-hell voice is", A0),
  price: at("Now step back and look at the real price", A0),
  lost: at("It is not the lost hours", A0),
  death: at("the slow death of self-trust", A0),
  friend: at("Think of a friend", A0),
  curb: at("leaving you on the curb", A0),
  fifth: at("After the fifth time", A0),
  cab: at("book a cab", A0),
  same: at("Your brain can start to treat you the same way", A0),
  five: at("just five minutes", A0),
  never: at("never again", A0),
  children: at("Remember the children", A0),
  analogy: at("It is only an analogy", A0),
  pointless: at("starts to feel pointless", A0),
  rebuild: at("Before we rebuild that trust", A0),
  weakSpot: at("the weak spot of every impulse", A0),
};
const CUT_BOARD = mid("The what-the-hell voice is.", "Now step back", A0);
export const ACT4_END = mid("every impulse you have ever faced.", "Most of us experience", A0);

// ================================================================= A · the corridor
const ROOM_AT = [T.t1, T.t2, T.t3, T.t4];
// camera per room: the door, except the two end rooms (kept inside the set's walls, no black strip at the ends)
const CAM = [960, DOORS[1], DOORS[2], COR_W - 960] as const;
const glide = (i: number): readonly CamKey[] => [
  [ROOM_AT[i] - 0.5, 1.0, CAM[i - 1], 540],
  [ROOM_AT[i] + 1.4, 1.0, CAM[i], 540],
];
const COR_KEYS: readonly CamKey[] = [[A0, 1.0, CAM[0], 540], ...glide(1), ...glide(2), ...glide(3)];
const roomOf = (now: number) => (now < T.t2 ? 0 : now < T.t3 ? 1 : now < T.t4 ? 2 : 3);
// world x of a screen x in room i (camera held on door i)
const wx = (i: number, sx: number) => CAM[i] - 960 + sx;
const LENA_SX = 330;
const TABLE_SX = 600;
const TOP = FEET - 252; // seated elbow height at CAST_S

const Brownies: React.FC<{ readonly x: number; readonly y: number; readonly n?: number }> = ({ x, y, n = 6 }) => (
  <L kind="props">
    <g transform={`translate(${x} ${y})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round">
      <ellipse cx={0} cy={-8} rx={110} ry={20} fill="#f4f6fb" />
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} x={-84 + (i % 3) * 56} y={-48 - (i > 2 ? 28 : 0)} width={48} height={34} rx={6} fill="#6b3e22" />
      ))}
    </g>
  </L>
);
const SmallTable: React.FC<{ readonly x: number; readonly w?: number; readonly c?: string }> = ({ x, w = 320, c = "#e7c9a0" }) => (
  <L kind="bg">
    <g stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round">
      <rect x={x - w / 2} y={TOP} width={w} height={24} rx={6} fill={c} />
      <rect x={x - w / 2 + 20} y={TOP + 24} width={18} height={FEET - TOP - 24} fill="#b98d62" />
      <rect x={x + w / 2 - 38} y={TOP + 24} width={18} height={FEET - TOP - 24} fill="#b98d62" />
    </g>
  </L>
);
const Couch: React.FC<{ readonly x: number }> = ({ x }) => {
  const st = FEET - 98 * CAST_S;
  return (
    <L kind="bg">
      <g stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round">
        <rect x={x - 260} y={FEET - 260} width={520} height={120} rx={30} fill="#7a9cc6" />
        <rect x={x - 280} y={st - 6} width={560} height={FEET - st - 30} rx={20} fill="#8fb0d8" />
        <rect x={x - 300} y={FEET - 210} width={56} height={180} rx={20} fill="#7a9cc6" />
        <rect x={x + 244} y={FEET - 210} width={56} height={180} rx={20} fill="#7a9cc6" />
        <rect x={x - 260} y={FEET - 30} width={18} height={30} fill="#3d405b" />
        <rect x={x + 242} y={FEET - 30} width={18} height={30} fill="#3d405b" />
      </g>
    </L>
  );
};
const Laptop: React.FC<{ readonly x: number; readonly y: number; readonly blank?: boolean }> = ({ x, y, blank }) => (
  <L kind="props">
    <g stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round">
      <path d={`M ${x - 70} ${y} L ${x - 86} ${y - 110} L ${x + 86} ${y - 110} L ${x + 70} ${y} Z`} fill="#5c6672" />
      <path d={`M ${x - 76} ${y - 8} L ${x - 78} ${y - 100} L ${x + 78} ${y - 100} L ${x + 64} ${y - 8} Z`} fill="#eef6ff" />
      {!blank && [0, 1, 2].map((r) => <path key={r} d={`M ${x - 54} ${y - 80 + r * 22} L ${x + 40 - r * 20} ${y - 80 + r * 22}`} stroke="#9aa3ad" strokeWidth={5} />)}
      {blank && <path d={`M ${x - 50} ${y - 78} L ${x - 50} ${y - 50}`} stroke={PAL.coral} strokeWidth={4} />}
    </g>
  </L>
);
/** The tiny wall of discomfort: a short brick wall on the table. */
const TinyWall: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g transform={`translate(${x} ${y}) scale(${Math.min(1, p)})`} stroke={PAL.ink} strokeWidth={2.2}>
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} x={-75 + c * 50 + (r % 2 ? 25 : 0) - (r % 2 && c === 2 ? 50 : 0)} y={-26 - r * 26} width={50} height={26} fill={["#d88a6a", "#c97a5c", "#e09a76"][(r + c) % 3]} />))}
      </g>
    </L>
  );

const CorView: React.FC<{ readonly now: number }> = ({ now }) => {
  const i = roomOf(now);
  const open = DOORS.map((_, k) => ease(now, ROOM_AT[k] + 0.4, ROOM_AT[k] + 1.6));
  const L1 = wx(0, LENA_SX);
  const L2 = wx(1, 470);
  const L3 = wx(2, LENA_SX);
  const L4 = wx(3, LENA_SX);
  // trap 1
  const grit = now > T.someone && now < T.research;
  // trap 2
  const counsel = win(now, T.lawyer - 0.3, T.call - 0.2, 0.5, 0.4);
  const onCouch = now > T.couch - 0.2;
  // trap 3
  const shockP = win(now, T.wilson + 0.4, T.entertain, 0.4, 0.4);
  // trap 4
  const smash = ease(now, T.why5 + 0.6, T.why5 + 2.4) * (1 - ease(now, T.missing - 0.6, T.missing));
  const chip = ease(now, T.slip, T.slip + 0.4);
  const test = win(now, T.herman + 0.4, T.voice, 0.4, 0.4);
  return (
    <SafeShot now={now} keys={COR_KEYS} worldW={COR_W}>
      <Corridor open={open}>
        {/* ---- room 1: white-knuckle */}
        {i <= 1 && (
          <g>
            <SmallTable x={wx(0, TABLE_SX)} />
            <Seat x={L1} s={CAST_S} />
            {now > T.someone - 0.4 && <Brownies x={wx(0, TABLE_SX + 30)} y={TOP} />}
            {now > T.pillow && now < T.t2 && <SmallPhone x={wx(0, TABLE_SX - 90)} y={TOP - 10} s={1.1} rot={90} face="up" />}
            <Lena x={L1} y={FEET} scale={CAST_S} sitting expression={grit ? "angry" : now > T.pillow ? "worried" : "neutral"} sweat={grit ? 2 : 0} leftArm={20} rightArm={grit ? 15 : 30} />
          </g>
        )}
        {/* ---- room 2: moral licensing */}
        {i >= 0 && i <= 2 && (
          <g>
            <Couch x={L2} />
            <Lena x={L2 - 60} y={FEET} scale={CAST_S} sitting={onCouch} expression={now < T.proud ? "neutral" : now < T.couch ? "happy" : now < T.call ? "smug" : "neutral"} leftArm={now > T.crush && now < T.proud + 1 ? 150 : 20} rightArm={now > T.crush && now < T.proud + 1 ? 150 : 20} hold={now > T.scroll && now < T.bites ? <SmallPhone x={0} y={-6} s={0.9} rot={-10} /> : undefined} />
            {counsel > 0.01 && <Counsel x={wx(1, 1430)} y={FEET} scale={CAST_S} facing={-1} opacity={counsel} rightArm={now > T.lookAt ? 70 : 20} leftArm={20} />}
            {now > T.good && now < T.t3 && (
              <Scale
                x={wx(1, 1460)}
                y={FEET}
                s={0.95}
                tilt={lerp(-0.6, 0.8, ease(now, T.good + 0.8, T.good + 2.4))}
                left={<Coin icon="salad" />}
                right={<Voucher o={ease(now, T.good + 0.4, T.good + 1)} />}
              />
            )}
          </g>
        )}
        {/* ---- room 3: emotional anesthesia */}
        {i >= 1 && i <= 3 && (
          <g>
            <SmallTable x={wx(2, TABLE_SX)} />
            <Seat x={L3} s={CAST_S} />
            <Laptop x={wx(2, TABLE_SX + 20)} y={TOP} blank={now > T.paragraph - 0.3} />
            <TinyWall x={wx(2, TABLE_SX + 20)} y={TOP - 2} p={win(now, T.wall, T.wilson - 0.3, 0.3, 0.3)} />
            <Lena x={L3} y={FEET} scale={CAST_S} sitting expression={now < T.tired ? "neutral" : now < T.stronger ? "worried" : now < T.pacifier ? "neutral" : "sad"} leftArm={20} rightArm={now > T.reach && now < T.tabs + 1 ? 70 : now > T.pacifier - 0.2 && now < T.tolerance ? 70 : 30} hold={now > T.pacifier && now < T.callBreak ? <SmallPhone x={0} y={-6} s={0.9} rot={-10} /> : undefined} />
            {shockP > 0.01 && (
              <g opacity={shockP}>
                <Seat x={wx(2, 1500)} s={CAST_S} facing={-1} c="#9aa3ad" />
                <ShockBox x={wx(2, 1290)} y={FEET} s={1.1} press={now > T.men && Math.sin(now * 6) > 0.6 ? 1 : 0} />
                <Person n={5} x={wx(2, 1500)} y={FEET} scale={CAST_S} sitting facing={-1} opacity={shockP} expression={now > T.men ? "shock" : "neutral"} leftArm={now > T.button ? 60 : 20} rightArm={20} />
              </g>
            )}
          </g>
        )}
        {/* ---- room 4: what-the-hell */}
        {i >= 2 && (
          <g>
            {test > 0.01 && (
              <g opacity={test}>
                <SmallTable x={wx(3, 1430)} w={360} />
                <Milkshake x={wx(3, 1330)} y={TOP} s={0.9} level={1 - ease(now, T.milkshake + 0.6, T.milkshake + 2)} />
                <IceCream x={wx(3, 1520)} y={TOP} s={0.9} gone={ease(now, T.ateMore, T.ateMore + 1.4)} />
                <Seat x={wx(3, 1700)} s={CAST_S} facing={-1} />
                <Person n={3} x={wx(3, 1700)} y={FEET} scale={CAST_S} sitting facing={-1} expression={now > T.strict ? "worried" : "neutral"} rightArm={20} leftArm={now > T.ateMore ? 70 : 20} />
              </g>
            )}
            <Seat x={L4} s={CAST_S} />
            <Lena x={L4} y={FEET} scale={CAST_S} sitting expression={now < T.voice ? "neutral" : now < T.workout ? "worried" : now < T.goodNews ? "sad" : "happy"} leftArm={20} rightArm={30} hold={now > T.planned && now < T.workout ? <SmallPhone x={0} y={-6} s={0.9} rot={-10} /> : undefined} />
            {now > T.why5 - 0.5 && <Dominoes x={wx(3, 840)} y={FEET} n={10} gap={90} chipAt={1} chip={chip > 0 && now > T.why5 ? 1 : 0} smash={smash} />}
          </g>
        )}
        <HostLive now={now} x={wx(i, i === 1 ? 1100 : 1180)} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={-1} opacity={win(now, ROOM_AT[i] + 1.2, [T.someone, T.crush, T.reach, T.herman][i], 0.4, 0.4)} />
      </Corridor>
    </SafeShot>
  );
};

const CorOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const studies1 = win(now, T.mily, T.heroes - 0.2, 0.3, 0.3);
  const hof = now > T.hofmann - 0.2;
  return (
    <g>
      {/* trap titles */}
      <ActCard now={now} at={T.t1} out={T.picture} n="TRAP 1" title="THE WHITE-KNUCKLE ILLUSION" color={PAL.blue} />
      <ActCard now={now} at={T.t2} out={T.crush - 0.3} n="TRAP 2" title="MORAL LICENSING" color={PAL.plum} />
      <ActCard now={now} at={T.t3} out={T.reach - 0.3} n="TRAP 3" title="EMOTIONAL ANESTHESIA" color={PAL.teal} />
      <ActCard now={now} at={T.t4} out={T.herman - 0.3} n="TRAP 4" title="THE WHAT-THE-HELL COLLAPSE" color={PAL.orange} />
      {/* ---- trap 1 */}
      <Speech x={640} y={220} lines={["no… no… no…"]} tx={380} ty={360} p={win(now, T.nono - 0.2, T.worship, 0.25, 0.3)} size={44} />
      <Chip x={1480} y={220} t="4 HOURS" p={win(now, T.hours, T.worship, 0.3, 0.3)} size={52} />
      <Stamp now={now} at={T.tough} x={1480} y={330} t="MENTAL TOUGHNESS?" c={PAL.blue} out={T.mily - 0.3} size={46} />
      <HandCaption now={now} text="the research says otherwise" start={T.research} end={T.research + 1.8} hide={T.mily} x={1480} y={520} size={52} />
      <EraBadge text="2017 · ONE SEMESTER" pop={studies1 * (now < T.hofmann ? 1 : 0)} />
      {studies1 > 0.01 && (
        <g opacity={studies1}>
          {now < T.hofmann && (
            <g>
              <NameTag x={1480} y={200} name="MILYAVSKAYA + INZLICHT" sub="students · a week of daily life" />
              <L kind="overlay">
                <rect x={1170} y={290} width={640} height={340} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
                <Txt x={1490} y={345} t="WHAT PREDICTED GOALS?" size={34} color={PAL.navy} />
                <ListRows
                  now={now}
                  x={1260}
                  y={430}
                  gap={90}
                  size={42}
                  color={PAL.ink}
                  rows={[
                    { t: "more willpower used", at: T.effort, mark: "cross", markAt: T.noPredict + 1 },
                    { t: "fewer temptations", at: T.temptations, mark: "tick", markAt: T.fewer },
                  ]}
                />
                {now > T.drained && <Txt x={1490} y={600} t="more temptations = more drained" size={30} color={PAL.blue} />}
              </L>
            </g>
          )}
          {hof && (
            <L kind="overlay">
              <rect x={1170} y={160} width={640} height={470} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
              <Txt x={1490} y={215} t="HIGH SELF-CONTROL PEOPLE" size={34} color={PAL.navy} />
              <Txt x={1490} y={255} t="Hofmann's Würzburg data" size={28} color={PAL.blue} />
              <ListRows
                now={now}
                x={1250}
                y={330}
                gap={80}
                size={40}
                color={PAL.ink}
                rows={[
                  { t: "just as many desires", at: T.asMany },
                  { t: "weaker desires", at: T.weaker, mark: "tick" },
                  { t: "less inner conflict", at: T.conflict, mark: "tick" },
                  { t: "resisted less often", at: T.resistLess, mark: "tick" },
                ]}
              />
            </L>
          )}
        </g>
      )}
      {now > T.heroes - 0.2 && now < T.t2 && (
        <g opacity={win(now, T.heroes, T.illusion + 2, 0.3, 0.3)}>
          <VsPanels x={1480} y={300} a={{ h: "50 FIGHTS", lines: ["superheroes"], mark: "cross" }} b={{ h: "2 FIGHTS", lines: ["architects"], mark: "tick" }} pa={pop(now, T.heroes)} pb={pop(now, T.architects)} w={270} hgt={190} />
        </g>
      )}
      <Panel x={1180} y={460} w={600} h={300} p={win(now, T.pillow, T.t2 - 0.3, 0.3, 0.3)} title="PHONE BY THE PILLOW" vx={300} vy={200} vw={1320} vh={660}>
        <rect x={360} y={560} width={1200} height={200} rx={30} fill="#8a5a3c" />
        <rect x={360} y={480} width={1200} height={110} rx={40} fill="#eef1fb" />
        <rect x={420} y={420} width={300} height={100} rx={40} fill={PAL.paper} />
        <g transform="translate(860 470) rotate(90) scale(2.4)">
          <rect x={-24} y={-42} width={48} height={84} rx={9} fill="#23263a" />
          <rect x={-19} y={-35} width={38} height={66} rx={5} fill="#eaf6ff" />
        </g>
        <circle cx={1300} cy={380} r={90} fill={PAL.bad} />
        <path d="M 1250 330 L 1350 430 M 1350 330 L 1250 430" stroke={PAL.paper} strokeWidth={22} strokeLinecap="round" />
      </Panel>
      {/* ---- trap 2 */}
      <HandCaption now={now} text="only when you are doing well" start={T.doingWell + 0.3} end={T.doingWell + 2.4} hide={T.crush} x={960} y={250} size={56} />
      {now > T.crush - 0.2 && now < T.eight && (
        <g opacity={win(now, T.crush, T.eight - 0.2, 0.3, 0.3)}>
          {["gym", "2 hours of focused work", "no phone"].map((l, k) => (
            <Chip key={l} x={1460} y={200 + k * 100} t={l} p={pop(now, [T.gym, T.focused, T.noPhone][k])} size={38} tick />
          ))}
          <Chip x={1480} y={520} t="PROUD" p={pop(now, T.proud)} size={52} fill="#fff1c9" />
        </g>
      )}
      <ClockBanner now={now} at={T.couch + 0.3} out={T.call - 0.3} time="8:30 PM" title="THE COUCH" h={8} m={30} side="left" />
      <Speech x={1500} y={150} lines={[now < T.earned ? "Look at everything you did." : now < T.scroll ? "You earned this." : now < T.junk ? "Just scroll for a bit." : now < T.deserve ? "Just order the junk food." : "You deserve it."]} tx={1470} ty={196} p={win(now, T.lookAt, T.call - 0.2, 0.25, 0.3)} size={38} />
      {now > T.call - 0.2 && now < T.good && (
        <g opacity={win(now, T.call, T.good - 0.2, 0.3, 0.3)}>
          <Chip x={1480} y={170} t="MORAL LICENSING" p={pop(now, T.call)} size={50} fill="#fff1c9" />
          <NameTag x={1480} y={280} name="MONIN + MILLER" sub="described it · 2001" />
          <StatCard now={now} at={T.review91} x={1480} y={480} count={91} cap="STUDIES REVIEWED" sub="a modest but real effect" w={480} numSize={96} />
        </g>
      )}
      <HandCaption now={now} text="good deed = free pass?" start={T.good + 0.6} end={T.good + 2.4} hide={T.bites} x={1460} y={200} size={56} />
      {now > T.bites && now < T.t3 && (
        <g opacity={win(now, T.bites, T.t3 - 0.3, 0.3, 0.3)}>
          <QuoteCard x={1300} y={230} lines={[now < T.focusAll ? "clean all week → wipe it out Friday" : "focus all afternoon → bed at 2 AM"]} who="“I earned it”" p={pop(now, T.clean)} w={880} size={42} />
          <Chip x={1200} y={420} t="DISCIPLINE = PRISON" p={pop(now, T.prison)} size={44} fill="#fde2e4" />
          <Chip x={1200} y={510} t="SABOTAGE = PAROLE" p={pop(now, T.parole)} size={44} fill="#fff1c9" />
        </g>
      )}
      {/* ---- trap 3 */}
      <HandCaption now={now} text="the part I warned you about" start={T.warned + 0.3} end={T.warned + 2.4} hide={T.reach} x={1400} y={300} size={56} />
      {now > T.reach - 0.2 && now < T.honest && (
        <g opacity={win(now, T.reach, T.honest - 0.2, 0.3, 0.3)}>
          {["reach for the phone", "open the fridge", "switch tabs"].map((l, k) => (
            <Chip key={l} x={1480} y={200 + k * 100} t={l} p={pop(now, [T.reach, T.fridge, T.tabs][k])} size={40} />
          ))}
        </g>
      )}
      <Speech x={700} y={230} lines={["I just need", "a quick break."]} tx={420} ty={370} p={win(now, T.breakQ - 0.1, T.honest + 0.6, 0.25, 0.3)} size={40} />
      {now > T.tired - 0.2 && now < T.stronger && (
        <g opacity={win(now, T.tired, T.stronger - 0.2, 0.3, 0.3)}>
          <Chip x={1480} y={200} t="tired? 3 minutes in?" p={pop(now, T.tired)} size={40} />
          <Chip x={1480} y={300} t="a tiny wall of discomfort" p={pop(now, T.wall)} size={40} fill="#fde2e4" />
          <Chip x={1480} y={400} t="the blank first paragraph" p={pop(now, T.paragraph)} size={40} />
          <Chip x={1480} y={500} t="bored" p={pop(now, T.bored)} size={44} fill="#fff1c9" />
        </g>
      )}
      <ThoughtCloud x={760} y={230} from={{ x: 420, y: 380 }} p={win(now, T.hum, T.bored, 0.3, 0.3)}>
        <Txt x={760} y={244} t="my future…?" size={38} color={PAL.navy} />
      </ThoughtCloud>
      {now > T.wilson - 0.2 && now < T.entertain && (
        <g opacity={win(now, T.wilson, T.entertain - 0.2, 0.3, 0.3)}>
          <EraBadge text="2014 · UNIVERSITY OF VIRGINIA" />
          <NameTag x={1010} y={150} name="TIMOTHY WILSON + COLLEAGUES" sub="alone with your thoughts · 15 min" />
          <Chip x={1600} y={253} t="option: a mild shock" p={pop(now, T.button)} size={32} fill="#fff1c9" />
          <StatCard now={now} at={T.men} x={770} y={390} count={67} suffix="%" cap="OF THE MEN" sub="shocked themselves" w={360} numSize={96} />
          <StatCard now={now} at={T.women} x={1170} y={390} count={25} suffix="%" cap="OF THE WOMEN" sub="at least once" w={360} numSize={96} />
        </g>
      )}
      <Chip x={1480} y={200} t="entertainment" p={win(now, T.entertain, T.instantly, 0.3, 0.3)} size={44} />
      <Stamp now={now} at={T.anesth} x={1480} y={330} t="ANESTHESIA" out={T.instantly + 1} size={58} />
      {now > T.friction - 0.2 && now < T.callBreak && (
        <g opacity={win(now, T.friction, T.callBreak - 0.2, 0.3, 0.3)}>
          {["friction", "loneliness", "boredom"].map((l, k) => (
            <Chip key={l} x={[1180, 1450, 1720][k]} y={180} t={l} p={pop(now, T.friction + 0.8 + k * 0.6)} size={36} />
          ))}
          <Chip x={1480} y={290} t="→ the pacifier" p={pop(now, T.pacifier)} size={44} fill="#fde2e4" />
          <Panel x={1190} y={380} w={560} h={330} p={pop(now, T.elevator)} title="ELEVATOR · 15 SECONDS" vx={460} vy={60} vw={1000} vh={900}>
            <rect x={560} y={100} width={800} height={900} fill="#d7dde5" />
            <path d="M 960 100 L 960 1000" stroke={PAL.ink} strokeWidth={6} />
            <g transform="translate(960 980) scale(2.2)">
              <Person n={0} x={0} y={0} scale={1} hold={<SmallPhone x={0} y={-6} s={0.9} rot={-10} />} />
            </g>
          </Panel>
        </g>
      )}
      {now > T.callBreak - 0.2 && now < T.t4 && (
        <g opacity={win(now, T.callBreak, T.t4 - 0.3, 0.3, 0.3)}>
          <VsPanels x={1480} y={330} a={{ h: "A BREAK", lines: ["restores you"], mark: "tick" }} b={{ h: "ANESTHESIA", lines: ["pauses your life"], mark: "cross" }} pa={pop(now, T.restores)} pb={pop(now, T.pauses)} w={270} hgt={190} />
        </g>
      )}
      {/* ---- trap 4 */}
      {now > T.herman - 0.2 && now < T.broken && (
        <g opacity={win(now, T.herman + 0.2, T.broken - 0.2, 0.3, 0.3)}>
          <EraBadge text="1975 · A SNEAKY TASTE TEST" />
          <NameTag x={960} y={200} name="PETER HERMAN + DEBORAH MACK" />
          <BarCard
            now={now}
            x={420}
            y={280}
            w={760}
            title="ICE CREAM AFTER A MILKSHAKE"
            max={1}
            labelW={250}
            p={pop(now, T.notDieting)}
            bars={[
              { label: "not dieting", v: 0.35, c: PAL.blue, tag: "less", at: T.notDieting + 1.2 },
              { label: "strict dieters", v: 0.85, c: PAL.orange, tag: "MORE", at: T.ateMore },
            ]}
          />
        </g>
      )}
      <Speech x={700} y={230} lines={["Already broken…", "why stop now?"]} tx={420} ty={370} p={win(now, T.broken, T.nickname, 0.25, 0.3)} size={40} />
      <Stamp now={now} at={T.wth} x={1200} y={200} t="THE WHAT-THE-HELL EFFECT" c={PAL.orange} out={T.planned - 0.3} size={46} />
      {now > T.planned - 0.2 && now < T.why5 && (
        <g opacity={win(now, T.planned, T.why5 - 0.2, 0.3, 0.3)}>
          <Chip x={1480} y={200} t="planned: 30 min" p={pop(now, T.planned)} size={42} tick />
          <Chip x={1480} y={300} t="actual: 45 min" p={pop(now, T.slip)} size={42} fill="#fde2e4" />
          <Speech x={960} y={440} lines={["Well, today is ruined."]} tx={430} ty={380} p={win(now, T.ruined - 0.1, T.workout, 0.25, 0.3)} size={40} />
          <Chip x={1480} y={560} t="1 missed workout → the week" p={pop(now, T.workout)} size={38} />
          <Chip x={1480} y={660} t="$20 over → $200" p={pop(now, T.budget)} size={38} />
        </g>
      )}
      <Chip x={1200} y={200} t="a 5% slip → total collapse?" p={win(now, T.why5, T.shame - 0.1, 0.3, 0.3)} size={44} />
      <Stamp now={now} at={T.shame} x={1200} y={220} t="SHAME" out={T.goodNews - 0.3} size={70} />
      <HandCaption now={now} text="all-or-nothing perfection" start={T.allOr} end={T.allOr + 2} hide={T.goodNews} x={1200} y={400} size={54} />
      {now > T.goodNews - 0.2 && (
        <g opacity={win(now, T.goodNews, CUT_BOARD + 1, 0.3, 0.3)}>
          <Chip x={1200} y={170} t="THE GOOD NEWS" p={pop(now, T.goodNews)} size={50} fill="#dff0f7" />
          <NameTag x={1200} y={280} name="PHILLIPPA LALLY + COLLEAGUES" sub="University College London" />
          <Chip x={1200} y={400} t="one missed day: no real setback" p={pop(now, T.missing)} size={40} tick />
          <Chip x={1200} y={500} t="the voice is the collapse" p={pop(now, T.voiceIs)} size={40} fill="#fff1c9" />
        </g>
      )}
    </g>
  );
};
const viewCor = (now: number) => (
  <g>
    <CorView now={now} />
    <CorOverlay now={now} />
  </g>
);

// ================================================================= B · the workshop board: the real price
const BX = BOARD.x + BOARD.w / 2;
const W_KEYS: readonly CamKey[] = [[CUT_BOARD, 1.0, 1000, 540]];
const TRUST = (now: number) => 1 - 0.25 * ease(now, T.death - 0.2, T.death + 1) - 0.2 * ease(now, T.five, T.five + 1) - 0.2 * ease(now, T.never, T.never + 1) - 0.15 * ease(now, T.pointless, T.pointless + 1);
const PriceBoard: React.FC<{ readonly now: number }> = ({ now }) => {
  const a = win(now, CUT_BOARD + 0.3, T.friend - 0.2, 0.3, 0.3);
  const b = win(now, T.friend, T.same - 0.2, 0.3, 0.3);
  const c = win(now, T.same, T.rebuild - 0.2, 0.3, 0.3);
  const d = win(now, T.rebuild, ACT4_END + 1, 0.3, 0.3);
  const tr = TRUST(now);
  return (
    <L kind="overlay">
      {a > 0.01 && (
        <g opacity={a}>
          <Txt x={BX} y={BOARD.y + 110} t="THE REAL PRICE" size={72} color="#fdf6e3" />
          <Chip x={BX - 280} y={BOARD.y + 260} t="lost hours" p={pop(now, T.lost)} size={46} />
          <Chip x={BX + 280} y={BOARD.y + 260} t="unfinished projects" p={pop(now, T.lost + 1.2)} size={46} />
          {now > T.lost + 1 && (
            <g>
              <path d={`M ${BX - 400} ${BOARD.y + 250} L ${BX - 160} ${BOARD.y + 266}`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" />
              <path d={`M ${BX + 60} ${BOARD.y + 250} L ${BX + 500} ${BOARD.y + 266}`} stroke={PAL.coral} strokeWidth={8} strokeLinecap="round" opacity={clamp01((now - T.lost - 1.6) * 3)} />
            </g>
          )}
          <Txt x={BX} y={BOARD.y + 450} t="the slow death of" size={52} color="#fdf6e3" />
          {now > T.death && <Txt x={BX} y={BOARD.y + 540} t="SELF-TRUST" size={86} color="#ffd75e" />}
        </g>
      )}
      {b > 0.01 && (
        <g opacity={b}>
          <Txt x={BX} y={BOARD.y + 100} t="THE FRIEND AT THE AIRPORT" size={60} color="#fdf6e3" />
          <Panel x={BOARD.x + 120} y={BOARD.y + 150} w={700} h={440} p={pop(now, T.friend + 0.4)} title="ON THE CURB · AGAIN" vx={240} vy={120} vw={1440} vh={900}>
            <rect x={0} y={860} width={1920} height={260} fill="#9aa3ad" />
            <rect x={0} y={840} width={1920} height={30} fill="#d7dde5" />
            <g transform="translate(860 850) scale(1.9)">
              <Person n={2} x={0} y={0} scale={1} expression={now > T.fifth ? "neutral" : "worried"} />
            </g>
            <rect x={1080} y={660} width={160} height={190} rx={20} fill="#c0496a" />
            <path d="M 1120 660 L 1120 610 L 1200 610 L 1200 660" fill="none" strokeWidth={10} />
            <Txt x={1500} y={420} t={now > T.fifth ? "× 5" : "…"} size={140} color={PAL.coral} />
          </Panel>
          <Chip x={BOARD.x + 1050} y={BOARD.y + 300} t="book a cab" p={pop(now, T.cab)} size={46} fill="#fff1c9" />
        </g>
      )}
      {c > 0.01 && (
        <g opacity={c}>
          <Txt x={BX} y={BOARD.y + 100} t="YOUR BRAIN DOES THE SAME" size={60} color="#fdf6e3" />
          <Chip x={BX - 250} y={BOARD.y + 240} t="“5 minutes” → 1 hour" p={pop(now, T.five)} size={42} />
          <Chip x={BX + 250} y={BOARD.y + 340} t="“never again” → Tuesday" p={pop(now, T.never)} size={42} />
          <Chip x={BX} y={BOARD.y + 460} t="remember the Rochester kids" p={pop(now, T.children)} size={42} fill="#dff0f7" />
          <Txt x={BX} y={BOARD.y + 580} t="only an analogy, but it fits" size={40} color="#bfe3d9" />
        </g>
      )}
      {d > 0.01 && (
        <g opacity={d}>
          <Txt x={BX} y={BOARD.y + 110} t="NEXT: THE SECONDS BEFORE YOU CAVE" size={56} color="#fdf6e3" />
          <Txt x={BX} y={BOARD.y + 330} t="hidden inside them:" size={50} color="#fdf6e3" />
          {now > T.weakSpot && <Txt x={BX} y={BOARD.y + 440} t="THE WEAK SPOT" size={86} color="#ffd75e" />}
        </g>
      )}
      {/* the self-trust gauge (right of the board) */}
      {now > T.death - 0.3 && (
        <g transform={`translate(${BOARD.x + BOARD.w + 150} ${BOARD.y + 520})`}>
          <rect x={-44} y={-420} width={88} height={420} rx={18} fill="#f4f6fb" stroke={PAL.ink} strokeWidth={2.6} />
          <rect x={-34} y={-10 - 400 * tr} width={68} height={400 * tr} rx={12} fill={tr > 0.5 ? PAL.blue : PAL.orange} stroke="none" />
          <rect x={-110} y={-500} width={220} height={60} rx={14} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
          <Txt x={0} y={-458} t="SELF-TRUST" size={32} color={PAL.navy} />
        </g>
      )}
    </L>
  );
};
const PriceView: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={W_KEYS} worldW={WORK_W}>
    <Workshop win={false}>
      <PriceBoard now={now} />
      <HostLive now={now} x={1790} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={115} pointer="point" facing={-1} mood={now > T.death && now < T.friend ? "worried" : "happy"} />
    </Workshop>
  </SafeShot>
);
const viewPrice = (now: number) => <PriceView now={now} />;

const Act4Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_BOARD, view: viewCor, fill: { color: "#f6dcb8", x: 960, y: 540 } },
      { until: ACT4_END + 999, view: viewPrice },
    ]}
  />
);
export const ACT4_SCENES = [mkScene("Act4", A0, ACT4_END, Act4Body)];

export const ACT4_SFX = [
  cue(T.t1, "swipe"),
  cue(T.t1 + 0.4, "door-light"),
  cue(T.someone, "pop"),
  cue(T.nono, "pop-small"),
  cue(T.hours, "clock-tick"),
  cue(T.tough, "clank"),
  cue(T.research, "marker"),
  cue(T.mily, "swipe"),
  cue(T.effort, "pop-small"),
  cue(T.temptations, "pop-small"),
  cue(T.noPredict + 1, "click"),
  cue(T.fewer, "ding"),
  cue(T.hofmann, "swipe"),
  cue(T.weaker, "pop-small"),
  cue(T.conflict, "pop-small"),
  cue(T.resistLess, "pop-small"),
  cue(T.heroes, "pop"),
  cue(T.architects, "pop"),
  cue(T.pillow, "phone-buzz"),
  cue(T.t2 - 0.4, "whoosh"),
  cue(T.t2 + 0.4, "squeak"),
  cue(T.gym, "pop-small"),
  cue(T.focused, "pop-small"),
  cue(T.noPhone, "pop-small"),
  cue(T.proud, "sparkle-twinkle"),
  cue(T.eight, "clock-tick"),
  cue(T.lawyer, "footsteps"),
  cue(T.lookAt, "pop"),
  cue(T.earned, "pop-small"),
  cue(T.scroll, "pop-small"),
  cue(T.junk, "pop-small"),
  cue(T.deserve, "pop-small"),
  cue(T.call, "ding"),
  cue(T.review91, "pop"),
  cue(T.good + 0.4, "clink"),
  cue(T.clean, "swipe"),
  cue(T.prison, "clank"),
  cue(T.parole, "pop"),
  cue(T.t3 - 0.4, "whoosh"),
  cue(T.t3 + 0.4, "squeak"),
  cue(T.reach, "pop-small"),
  cue(T.fridge, "pop-small"),
  cue(T.tabs, "click"),
  cue(T.breakQ, "pop"),
  cue(T.wall, "stone-grind"),
  cue(T.hum, "pop-small"),
  cue(T.bored, "pop"),
  cue(T.wilson, "swipe"),
  cue(T.button, "click"),
  cue(T.men, "neuron-zap"),
  cue(T.women, "pop"),
  cue(T.anesth, "clank"),
  cue(T.pacifier, "phone-buzz"),
  cue(T.elevator, "deskbell"),
  cue(T.restores, "ding"),
  cue(T.pauses, "power-down"),
  cue(T.t4 - 0.4, "whoosh"),
  cue(T.t4 + 0.4, "squeak"),
  cue(T.herman + 0.6, "swipe"),
  cue(T.milkshake + 0.6, "drip"),
  cue(T.notDieting + 1.2, "swipe"),
  cue(T.ateMore, "swipe"),
  cue(T.wth, "slam", 0.6),
  cue(T.planned, "pop-small"),
  cue(T.slip, "pop"),
  cue(T.ruined, "pop-small"),
  cue(T.workout, "pop-small"),
  cue(T.budget, "clink"),
  cue(T.why5 + 0.6, "knock"),
  cue(T.shame, "clank"),
  cue(T.goodNews, "heavenly-shimmer"),
  cue(T.missing, "ding"),
  cue(T.voiceIs, "pop"),
  cue(CUT_BOARD - 0.5, "whoosh"),
  cue(T.lost, "pop"),
  cue(T.lost + 1.2, "pop"),
  cue(T.death, "power-down"),
  cue(T.friend + 0.4, "swipe"),
  cue(T.fifth, "pop"),
  cue(T.cab, "pop-small"),
  cue(T.five, "pop"),
  cue(T.never, "pop"),
  cue(T.children, "pop-small"),
  cue(T.rebuild, "swipe"),
  cue(T.weakSpot, "neuron-zap"),
];
