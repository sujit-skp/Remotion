// Story 14 · ACT 6 "The five laws" ("We are not trying to turn you into a robot…" → "…respecting your own word.").
// One wide PARK set, a station per law; the camera glides station to station on "Law two/three/four/five"
// (focus F[i], screen x = world − F[i] + 960; every station is laid out in SCREEN coordinates through wx()).
//  1 Shrink the magnetic radius: the ring around the phone; nightstand / eye-level snacks; the ring shrinks; phone in
//    another room, kitchen charger + alarm clock, log out, grayscale (2020: ≈38 min/day); Achor's 20-second rule; stairs.
//  2 Decide the fork in advance: the IF → THEN rail switch; vague wishes; Gollwitzer & Sheeran 2006 (94 tests), the
//    2024 review (600+); two worked examples; no negotiations; the pilot's checklist.
//  3 Delay, never deny: reactance; the 2008 chocolate study; the urge in the waiting room (a toddler-sized blob on the
//    bench); the 10-minute timer; Epictetus (real image first) and his line on delay.
//  4 The disenchantment audit: no shame-slam; the curious scientist (lab coat); three questions; the real receipt; the
//    giant phone's shine wears off.
//  5 Rebuild the self-trust ledger: the Monday overhaul crashes; one tiny promise for 14 days; a brick per kept day;
//    Rochester callback; ~2 months (Lally); "When I make a rule, I actually follow it."
import React from "react";
import { Chip, Speech, ThoughtCloud, win } from "./lib/bits";
import { ActCard, ListRows, Panel } from "./lib/beats";
import { QuoteCard, Stamp, StatCard, cue, mid } from "./lib/cards";
import { CAST_S, CastG, Counsel, HOST_S, Lena, NameTag, PAL } from "./lib/cast";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { AlarmClock, BrickTower, GiantPhone, Magnifier, RailSwitch, SmallPhone, Timer } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { FEET, LAWS, LAW_C, PARK_W, Park } from "./lib/sets";
import { HandCaption, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";
import { ACT5_END } from "./act5";

const A0 = ACT5_END;
const T = {
  robot: at("We are not trying to turn you into a robot", A0),
  human: at("You are human", A0),
  firing: at("will keep firing your whole life", A0),
  smarter: at("The goal is smarter", A0),
  rig: at("Rig your surroundings", A0),
  costs: at("costs less energy than the wrong one", A0),
  l1: at("Law one", A0),
  kids: at("Remember the kids who looked away", A0),
  earlier: at("It happens hours earlier", A0),
  radius: at("Every impulse has a radius", A0),
  night: at("When your phone sits on your nightstand", A0),
  snacks: at("When the snacks sit at eye level", A0),
  stronger: at("Stop trying to be stronger", A0),
  shrink: at("Shrink the radius.", at("Stop trying to be stronger", A0)),
  another: at("Put the phone in another room", A0),
  kitchen: at("Charge it in the kitchen", A0),
  alarm: at("buy a cheap alarm clock", A0),
  logout: at("Log out of the apps", A0),
  password: at("takes a password", A0),
  color: at("Even color matters", A0),
  gray: at("switched their phones to grayscale", A0),
  minutes38: at("thirty-eight minutes a day", A0),
  ego: at("Your ego says", A0),
  walkK: at("I'll just walk to the kitchen", A0),
  lessOften: at("far less often than you think", A0),
  achor: at("Writer Shawn Achor", A0),
  friction: at("Add a little friction", A0),
  removeIt: at("remove it from your best ones", A0),
  gym: at("Lay out the gym clothes", A0),
  book: at("Leave the book on your pillow", A0),
  doc: at("Keep tomorrow's document open", A0),
  flap: at("flapping your arms harder", A0),
  stairs: at("You build stairs", A0),
  l2: at("Law two", A0),
  vague: at("they are vague wishes", A0),
  v1: at("I'll use my phone less", A0),
  v2: at("I'll stay focused today", A0),
  heat: at("in the heat of the craving", A0),
  gollwitzer: at("Psychologist Peter Gollwitzer", A0),
  ifThen: at("If-then plans", A0),
  y2006: at("In 2006, he and Paschal Sheeran", A0),
  tests94: at("ninety-four tests", A0),
  boost: at("medium-to-large boost", A0),
  y2024: at("A much bigger 2024 review", A0),
  tests600: at("more than six hundred tests", A0),
  heldUp: at("the effect held up", A0),
  advance: at("It works because you decide in advance", A0),
  fires: at("the plan fires almost automatically", A0),
  ex1: at("If I sit on the couch after dinner", A0),
  ex1then: at("then I put on my shoes", A0),
  ex2: at("If it is ten thirty at night", A0),
  ex2then: at("then my phone goes on the hallway charger", A0),
  noNeg: at("No negotiations", A0),
  ifTrig: at("If, the exact trigger", A0),
  thenAct: at("Then, one small action", A0),
  argue: at("Do not argue with an impulse", A0),
  pilot: at("like a pilot running a checklist", A0),
  l3: at("Law three", A0),
  never: at("The human brain hates the word never", A0),
  louder: at("the craving often gets louder", A0),
  reactance: at("lost freedom reactance", A0),
  backfire: at("can backfire too", A0),
  y2008: at("In one 2008 study", A0),
  chocolate: at("went on to eat more of it", A0),
  ban: at("So stop banning the impulse", A0),
  waiting: at("Put it in a waiting room", A0),
  shout: at("do not shout no", A0),
  parent: at("like a calm parent", A0),
  fine: at("Fine.", at("like a calm parent", A0)),
  wait10: at("Wait ten minutes", A0),
  timer: at("Set a real timer", A0),
  sight: at("Put the thing out of sight", A0),
  water: at("Drink a glass of water", A0),
  lines2: at("Write two lines", A0),
  thinksWon: at("because it thinks it won", A0),
  crest: at("gets time to crest and pass", A0),
  rings: at("When the timer rings", A0),
  guiltFree: at("have it, guilt-free", A0),
  dontCare: at("I don't even care anymore", A0),
  epictetus: at("The Stoic philosopher Epictetus", A0),
  quote: at("If you once gain time and delay", A0),
  crush: at("You did not crush the urge", A0),
  outlived: at("You outlived it", A0),
  l4: at("Law four", A0),
  brewer: at("This one comes from Judson Brewer's", A0),
  slip: at("Next time you slip", A0),
  slam: at("do not slam the phone down", A0),
  shame: at("Shame keeps the habit alive", A0),
  pause: at("Instead, pause for thirty seconds", A0),
  scientist: at("curious scientist", A0),
  q3: at("Ask three questions", A0),
  q1: at("What does my body feel like", A0),
  breathing: at("The shallow breathing", A0),
  jaw: at("The tight jaw", A0),
  eyes: at("The dry eyes", A0),
  q2: at("Am I enjoying this", A0),
  likingOr: at("Liking, or wanting", A0),
  q3b: at("And what did the last twenty minutes", A0),
  noLecture: at("No lecture", A0),
  receipt: at("look at the real receipt", A0),
  shine: at("the shine starts to wear off", A0),
  disench: at("Brewer calls it disenchantment", A0),
  chips: at("Every honest audit chips away", A0),
  l5: at("Law five", A0),
  wound: at("the quiet wound underneath", A0),
  monday: at("one giant Monday overhaul", A0),
  noPhone: at("No phone, two hours of gym", A0),
  crashes: at("It crashes by Friday", A0),
  small: at("a promise so small", A0),
  o1: at("For the next fourteen days", A0),
  o2: at("Or twenty-five focused minutes", A0),
  o3: at("Or never eating standing up", A0),
  justOne: at("Just one.", at("Or never eating standing up", A0)),
  cannot: at("your defense attorney cannot argue", A0),
  guard: at("Then guard it", A0),
  evidence: at("You are doing it to collect evidence", A0),
  rochester: at("Remember the Rochester kids", A0),
  reliable: at("makes you that reliable adult", A0),
  day1: at("On day one, your brain shrugs", A0),
  day7: at("On day seven, it raises an eyebrow", A0),
  months: at("around two months to feel automatic", A0),
  thought: at("a quiet thought arrives", A0),
  rule: at("When I make a rule, I actually follow it", A0),
  hating: at("Self-control is not born from hating", A0),
  word: at("respecting your own word", A0),
};
export const ACT6_END = mid("respecting your own word.", "Before you go and rewire", A0);

const LAW_AT = [T.l1, T.l2, T.l3, T.l4, T.l5];
const MAXF = PARK_W - 960 + 80;
const F = LAWS.map((x) => Math.min(MAXF, x + 160));
const P_KEYS: readonly CamKey[] = [
  [A0, 1.0, F[0], 540],
  ...[1, 2, 3, 4].flatMap((i): CamKey[] => [
    [LAW_AT[i] - 0.4, 1.0, F[i - 1], 540],
    [LAW_AT[i] + 1.8, 1.0, F[i], 540],
  ]),
];
const lawOf = (now: number) => (now < T.l2 ? 0 : now < T.l3 ? 1 : now < T.l4 ? 2 : now < T.l5 ? 3 : 4);
const wx = (i: number, sx: number) => F[i] - 960 + sx;
const ST = FEET - 98 * CAST_S; // seat top

/** The URGE: a toddler-sized orange blob with a face that shrinks as the minutes pass (Law 3). Feet at (x, y). */
const Urge: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly mood: "pout" | "calm" | "asleep" }> = ({ x, y, s, mood }) =>
  s <= 0.02 ? null : (
    <CastG>
      <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.4 / s} strokeLinejoin="round">
        <path d="M -70 0 Q -84 -120 0 -150 Q 84 -120 70 0 Z" fill="#f4a261" />
        <path d="M -22 -150 Q -10 -184 4 -152" fill="none" />
        {mood === "asleep" ? (
          <path d="M -32 -84 Q -22 -78 -12 -84 M 12 -84 Q 22 -78 32 -84" fill="none" />
        ) : (
          <g>
            <circle cx={-22} cy={-86} r={7} fill={PAL.ink} stroke="none" />
            <circle cx={22} cy={-86} r={7} fill={PAL.ink} stroke="none" />
          </g>
        )}
        <path d={mood === "pout" ? "M -16 -50 Q 0 -60 16 -50" : "M -14 -54 Q 0 -44 14 -54"} fill="none" strokeWidth={3 / s} />
        <path d="M -40 -6 L -40 0 M 40 -6 L 40 0" fill="none" />
        <rect x={-58} y={-130} width={116} height={30} rx={14} fill={PAL.paper} strokeWidth={1.8 / s} />
        <Txt x={0} y={-106} t="URGE" size={24} color={PAL.coral} />
      </g>
    </CastG>
  );

/** Stairs (Law 1): n steps rising to the right from (x, y). */
const Stairs: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g stroke={PAL.ink} strokeWidth={2.4} strokeLinejoin="round">
        {[0, 1, 2, 3, 4].map((k) => {
          const q = clamp01(p * 5 - k);
          return q > 0.01 ? <rect key={k} x={x + k * 80} y={y - (k + 1) * 60 * q} width={80 * (5 - k)} height={60 * q} fill={["#e9c46a", "#f4a261", "#e9c46a", "#f4a261", "#e9c46a"][k]} /> : null;
        })}
      </g>
    </L>
  );

/** The Monday overhaul (Law 5): three big blocks stacked; `crash` 0–1 topples them. Base centre (x, y). */
const Overhaul: React.FC<{ readonly x: number; readonly y: number; readonly p: readonly number[]; readonly crash: number }> = ({ x, y, p, crash }) => (
  <L kind="props">
    {["NO PHONE", "2 H GYM", "PERFECT DIET"].map((t, k) => {
      const q = clamp01(p[k] ?? 0);
      if (q <= 0.01) return null;
      const fall = crash * (k + 1);
      const dx = crash * (k - 1) * 220;
      const rot = crash * (k - 1 + 0.6) * 40;
      return (
        <g key={t} opacity={q * (1 - clamp01(crash * 1.2))} transform={`translate(${x + dx} ${y - k * 130 - (1 - q) * 80 + fall * 90}) rotate(${rot})`}>
          <rect x={-200} y={-130} width={400} height={130} rx={12} fill={["#e76f51", "#2a9d8f", "#e9c46a"][k]} stroke={PAL.ink} strokeWidth={2.6} />
          <Txt x={0} y={-50} t={t} size={44} color={PAL.paper} />
        </g>
      );
    })}
  </L>
);

/** Paper receipt (Law 4), top-centre (x, y). */
const Receipt: React.FC<{ readonly x: number; readonly y: number; readonly p: number }> = ({ x, y, p }) =>
  p <= 0.01 ? null : (
    <L kind="props">
      <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * Math.min(1, p)})`}>
        <path d="M -110 0 L 110 0 L 110 250 L 92 236 L 74 250 L 56 236 L 38 250 L 20 236 L 2 250 L -16 236 L -34 250 L -52 236 L -70 250 L -88 236 L -110 250 Z" fill="#fffdf6" stroke={PAL.ink} strokeWidth={2.4} />
        <Txt x={0} y={40} t="RECEIPT" size={30} color={PAL.navy} />
        <Txt x={-90} y={90} t="20 min scroll" size={26} color={PAL.ink} anchor="start" />
        <Txt x={-90} y={130} t="mood: lower" size={26} color={PAL.coral} anchor="start" />
        <Txt x={-90} y={170} t="eyes: dry" size={26} color={PAL.coral} anchor="start" />
        <Txt x={-90} y={214} t="VALUE: ?" size={30} color={PAL.blue} anchor="start" />
      </g>
    </L>
  );

const DAY_LABELS = Array.from({ length: 14 }, (_, k) => `DAY ${k + 1}`);

// a station's props exist only from the glide into it until the glide out of it is over (no next-station props in view)
const inWin = (now: number, k: number) => now > (k === 0 ? -1e9 : LAW_AT[k] - 0.4) && now < (k === 4 ? 1e9 : LAW_AT[k + 1] + 1.8);
// ONE Lena walks station to station with the camera; her spot per station in SCREEN x
const LENA_SX = [900, 260, 820, 560, 380] as const;
const lenaPos = (now: number) => {
  const i = lawOf(now);
  if (i > 0 && now < LAW_AT[i] + 1.8) return walk(now, LAW_AT[i] - 0.4, LAW_AT[i] + 1.8, wx(i - 1, LENA_SX[i - 1]), wx(i, LENA_SX[i]));
  return { x: wx(i, LENA_SX[i]), walkPhase: undefined };
};

const ParkView: React.FC<{ readonly now: number }> = ({ now }) => {
  const i = lawOf(now);
  const arrived = i === 0 || now > LAW_AT[i] + 1.8;
  // ---- law 1
  const ring = lerp(1, 0.2, ease(now, T.shrink, T.shrink + 1.4));
  const ph1 = ease(now, T.another, T.another + 1.2);
  const phX = lerp(wx(0, 1250), wx(0, 1700), ph1);
  const gray = now > T.gray;
  const flap = now > T.flap - 0.4 && now < T.stairs ? Math.sin(now * 16) : 0;
  // ---- law 2
  const sw = now > T.fires ? 1 : 0;
  const train = now < T.advance ? 0 : 0.2 + (((now - T.advance) / 6) % 1) * 0.8;
  // ---- law 3
  const urgeS = now < T.waiting ? 0 : lerp(0.9, 0.45, ease(now, T.thinksWon, T.rings)) * (now > T.dontCare + 1 ? 1 - ease(now, T.dontCare + 1, T.dontCare + 2) : 1);
  const left = now < T.timer ? 10 : lerp(10, 0, ease(now, T.timer + 0.6, T.rings));
  // ---- law 4
  const sci = i === 3 && now > T.pause + 0.6;
  const dull = 0.45 * ease(now, T.shine, T.shine + 2) + 0.4 * ease(now, T.chips, T.chips + 2);
  // ---- law 5
  const crash = ease(now, T.crashes, T.crashes + 1.4);
  const bricks = now < T.evidence ? 0 : lerp(0, 14, ease(now, T.evidence, T.hating));
  // ---- Lena (one figure)
  const lp = lenaPos(now);
  const sitting = i === 2 && arrived;
  const expr =
    i === 0
      ? now < T.shrink ? (now > T.radius ? "worried" : "neutral") : now < T.flap ? "happy" : "neutral"
      : i === 1
        ? now < T.ifThen ? "worried" : "happy"
        : i === 2
          ? now < T.ban ? "worried" : now < T.dontCare ? "neutral" : "happy"
          : i === 3
            ? now < T.pause ? "sad" : "neutral"
            : now < T.crashes ? "neutral" : now < T.small ? "sad" : "happy";
  const leftArm = i === 0 && flap ? 100 + 40 * flap : 20;
  const rightArm =
    i === 0 ? (flap ? 100 - 40 * flap : now > T.radius && now < T.stronger ? 60 : 20) : i === 1 ? (now > T.pilot ? 70 : 20) : i === 2 ? (now > T.parent && now < T.timer ? 50 : 20) : i === 4 ? (now > T.guard && now < T.guard + 2 ? 120 : 20) : 20;
  const hold =
    i === 2 && now > T.water && now < T.lines2 + 1.4 ? (
      <g transform="translate(0 -4)">
        <rect x={-14} y={-36} width={28} height={40} rx={4} fill="#dff0f7" stroke={PAL.ink} strokeWidth={2} />
      </g>
    ) : i === 3 && sci ? (
      <g transform="translate(14 -10) scale(0.32)">
        <Magnifier x={0} y={0} s={1} rot={-30} />
      </g>
    ) : i === 3 && now > T.slip && now < T.pause ? (
      <SmallPhone x={0} y={-6} s={0.9} rot={-10} />
    ) : undefined;
  return (
    <SafeShot now={now} keys={P_KEYS} worldW={PARK_W}>
      <Park>
        {/* ---------------- law 1 · the radius */}
        {inWin(now, 0) && (
          <g>
            <L kind="props">
              <ellipse cx={wx(0, 1250)} cy={FEET - 6} rx={560 * ring} ry={110 * ring} fill={PAL.sky} opacity={0.3} stroke="#3f8fd0" strokeWidth={6} strokeDasharray="22 14" />
              <rect x={wx(0, 1190)} y={FEET - 200} width={120} height={200} rx={10} fill="#d7dde5" stroke={PAL.ink} strokeWidth={2.4} />
            </L>
            {now < T.another + 1.3 && <SmallPhone x={phX} y={FEET - 250} s={1.6} gray={gray} />}
            {now > T.another && now < T.lessOften && (
              <L kind="props">
                <g stroke={PAL.ink} strokeWidth={2.4}>
                  <rect x={wx(0, 1610)} y={FEET - 420} width={180} height={420} rx={10} fill="#f2e8d8" />
                  <rect x={wx(0, 1630)} y={FEET - 400} width={140} height={400} fill={PAL.blue} />
                </g>
                <Txt x={wx(0, 1700)} y={FEET - 440} t="ANOTHER ROOM" size={30} color={PAL.navy} />
              </L>
            )}
            {now > T.alarm && <AlarmClock x={wx(0, 1250)} y={FEET - 200} s={1.2} />}
            <Stairs x={wx(0, 1100)} y={FEET} p={ease(now, T.stairs, T.stairs + 1.2)} />
          </g>
        )}
        {/* ---------------- law 2 · the switch */}
        {inWin(now, 1) && (
          <g>
            <RailSwitch x={wx(1, 820)} y={FEET - 80} sw={sw} train={train} lit={sw} trainOpacity={ease(now, T.advance - 0.6, T.advance)} />
            {now > T.ifThen && (
              <L kind="props">
                <Txt x={wx(1, 1700)} y={FEET - 260} t="IMPULSE" size={34} color={PAL.coral} />
                <Txt x={wx(1, 1560)} y={FEET + 30} t="THE PLAN" size={34} color={PAL.teal} />
              </L>
            )}
          </g>
        )}
        {/* ---------------- law 3 · the waiting room */}
        {inWin(now, 2) && (
          <g>
            <Urge x={wx(2, 1090)} y={ST + 4} s={urgeS} mood={now < T.thinksWon ? "pout" : now < T.dontCare ? "calm" : "asleep"} />
            {now > T.timer - 0.2 && <Timer x={wx(2, 1500)} y={470} s={1.2} left={left} ring={now > T.rings && now < T.rings + 1.2 ? now - T.rings : 0} />}
          </g>
        )}
        {/* ---------------- law 4 · the audit */}
        {inWin(now, 3) && (
          <g>
            <Receipt x={wx(3, 990)} y={FEET - 300 - 250} p={pop(now, T.receipt)} />
            <GiantPhone x={wx(3, 1450)} y={FEET} h={460} now={now} dull={dull} />
          </g>
        )}
        {/* ---------------- law 5 · the ledger of bricks */}
        {inWin(now, 4) && (
          <g>
            <Overhaul x={wx(4, 1040)} y={FEET} p={[pop(now, T.noPhone), pop(now, T.noPhone + 0.8), pop(now, T.noPhone + 1.6)]} crash={crash} />
            {bricks > 0.01 && <BrickTower x={wx(4, 1040)} y={FEET} n={bricks} labels={DAY_LABELS} rows={7} />}
            {now > T.cannot - 0.3 && now < T.evidence && <Counsel x={wx(4, 1550)} y={FEET} scale={CAST_S} facing={-1} expression="worried" opacity={win(now, T.cannot - 0.3, T.evidence - 0.3, 0.4, 0.4)} leftArm={60} rightArm={60} />}
          </g>
        )}
        <Lena x={lp.x} y={FEET} scale={CAST_S} walkPhase={lp.walkPhase} sitting={sitting} labcoat={sci} expression={expr} leftArm={leftArm} rightArm={rightArm} hold={hold} />
        <HostLive now={now} x={wx(i, [600, 470, 470, 330, 200][i])} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={1} opacity={win(now, LAW_AT[i] + 1.4, LAW_AT[i] + 9, 0.4, 0.5) + (i === 0 && now < T.l1 + 1 ? 1 : 0)} />
      </Park>
    </SafeShot>
  );
};

const ParkOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const intro = win(now, T.robot, T.l1 - 0.2, 0.3, 0.3);
  const acts1 = win(now, T.another - 0.2, T.ego - 0.3, 0.3, 0.3);
  const achor = win(now, T.achor - 0.2, T.flap - 0.3, 0.3, 0.3);
  const vague = win(now, T.vague, T.gollwitzer - 0.3, 0.3, 0.3);
  const gw = win(now, T.gollwitzer, T.advance - 0.3, 0.3, 0.3);
  const ex = win(now, T.ex1, T.ifTrig - 0.3, 0.3, 0.3);
  const ifthen = win(now, T.ifTrig, T.l3 - 0.3, 0.3, 0.3);
  const never = win(now, T.never, T.ban - 0.3, 0.3, 0.3);
  const doList = win(now, T.timer, T.thinksWon - 0.3, 0.3, 0.3);
  const qs = win(now, T.q3, T.noLecture - 0.3, 0.3, 0.3);
  const opts = win(now, T.small, T.cannot - 0.3, 0.3, 0.3);
  return (
    <g>
      {/* intro */}
      {intro > 0.01 && (
        <g opacity={intro}>
          <Chip x={1480} y={160} t="not a robot" p={pop(now, T.robot + 0.6)} size={38} />
          <Chip x={1480} y={240} t="dopamine keeps firing" p={pop(now, T.firing)} size={34} />
          <Chip x={1480} y={330} t="RIG THE GAME" p={pop(now, T.smarter)} size={44} fill="#fff1c9" />
          <Chip x={1480} y={415} t="surroundings · timing · reward math" p={pop(now, T.rig)} size={30} />
          <Chip x={1480} y={490} t="right thing = less energy" p={pop(now, T.costs)} size={32} tick />
        </g>
      )}
      {/* law titles */}
      <ActCard now={now} at={T.l1} out={T.kids - 0.2} n="LAW 1" title="SHRINK THE MAGNETIC RADIUS" color={LAW_C[0]} />
      <ActCard now={now} at={T.l2} out={T.vague - 0.4} n="LAW 2" title="DECIDE THE FORK IN ADVANCE" color={LAW_C[1]} />
      <ActCard now={now} at={T.l3} out={T.never - 0.2} n="LAW 3" title="DELAY, NEVER DENY" color={LAW_C[2]} />
      <ActCard now={now} at={T.l4} out={T.brewer + 1.4} n="LAW 4" title="THE DISENCHANTMENT AUDIT" color={LAW_C[3]} />
      <ActCard now={now} at={T.l5} out={T.wound + 1.2} n="LAW 5" title="REBUILD THE SELF-TRUST LEDGER" color={LAW_C[4]} />
      {/* ---- law 1 */}
      <Chip x={1450} y={300} t="the kids who looked away" p={win(now, T.kids, T.radius - 0.3, 0.3, 0.3)} size={40} fill="#dff0f7" />
      <HandCaption now={now} text="decided hours earlier, while calm" start={T.earlier} end={T.earlier + 2.4} hide={T.radius} x={1300} y={420} size={52} />
      <Chip x={1250} y={250} t="THE RADIUS" p={win(now, T.radius, T.night - 0.2, 0.3, 0.3)} size={50} fill="#dff0f7" />
      <HandCaption now={now} text="hand faster than judgment" start={T.radius + 1.6} end={T.radius + 3.6} hide={T.night} x={1250} y={370} size={50} />
      <Panel x={120} y={130} w={560} h={330} p={win(now, T.night, T.stronger - 0.2, 0.3, 0.3)} title="NIGHTSTAND → THE BED" vx={260} vy={140} vw={1400} vh={780}>
        <rect x={500} y={600} width={1100} height={200} rx={20} fill="#8a5a3c" />
        <rect x={500} y={530} width={1100} height={90} rx={30} fill="#eef1fb" />
        <rect x={300} y={560} width={160} height={240} rx={8} fill="#c48a5a" />
        <g transform="translate(380 520) rotate(90) scale(1.8)">
          <rect x={-24} y={-42} width={48} height={84} rx={9} fill="#23263a" />
          <rect x={-19} y={-35} width={38} height={66} rx={5} fill="#eaf6ff" />
        </g>
        <ellipse cx={380} cy={640} rx={900} ry={200} fill="#6fd3ff" opacity={0.25} stroke="#5aa0d8" strokeWidth={10} strokeDasharray="40 24" />
      </Panel>
      <Panel x={120} y={490} w={560} h={300} p={win(now, T.snacks, T.stronger - 0.2, 0.3, 0.3)} title="EYE LEVEL → THE KITCHEN" vx={260} vy={160} vw={1400} vh={700}>
        <rect x={400} y={200} width={1100} height={60} fill="#c48a5a" />
        {[0, 1, 2, 3].map((k) => (
          <rect key={k} x={480 + k * 250} y={110} width={160} height={90} rx={12} fill={["#e76f51", "#e9c46a", "#f4a261", "#2a9d8f"][k]} />
        ))}
        <ellipse cx={950} cy={500} rx={850} ry={300} fill="#6fd3ff" opacity={0.25} stroke="#5aa0d8" strokeWidth={10} strokeDasharray="40 24" />
      </Panel>
      <Chip x={1350} y={180} t="stronger inside the radius?" p={win(now, T.stronger, T.shrink, 0.3, 0.3)} size={42} fill="#fde2e4" />
      <Stamp now={now} at={T.shrink + 0.2} x={1350} y={190} t="SHRINK THE RADIUS" c={PAL.blue} out={T.another - 0.3} size={50} />
      {acts1 > 0.01 && (
        <g opacity={acts1}>
          <Chip x={420} y={160} t="phone in another room" p={pop(now, T.another)} size={34} tick />
          <Chip x={420} y={260} t="charge it in the kitchen" p={pop(now, T.kitchen)} size={34} tick />
          <Chip x={420} y={360} t="a cheap alarm clock" p={pop(now, T.alarm)} size={34} tick />
          <Chip x={420} y={460} t="log out (password)" p={pop(now, T.logout)} size={34} tick />
          <Chip x={420} y={560} t="grayscale" p={pop(now, T.color)} size={34} tick />
          <StatCard now={now} at={T.minutes38} x={1440} y={250} count={38} prefix="≈" suffix=" min" cap="LESS SCREEN TIME A DAY" sub="grayscale phones · 2020 study" w={520} numSize={96} />
        </g>
      )}
      <Speech x={1300} y={170} lines={["If I really want it,", "I'll walk to the kitchen."]} tx={1000} ty={232} p={win(now, T.walkK - 0.6, T.lessOften + 1, 0.25, 0.3)} size={38} />
      <Chip x={1400} y={340} t="far less often than you think" p={win(now, T.lessOften, T.achor - 0.2, 0.3, 0.3)} size={40} />
      {achor > 0.01 && (
        <g opacity={achor}>
          <NameTag x={450} y={150} name="SHAWN ACHOR" sub="writer · the 20-second rule" />
          <Chip x={450} y={250} t="+ friction for the worst habits" p={pop(now, T.friction)} size={32} fill="#fde2e4" />
          <Chip x={450} y={330} t="− friction for the best ones" p={pop(now, T.removeIt)} size={32} fill="#dff0f7" />
          <Chip x={450} y={415} t="gym clothes laid out" p={pop(now, T.gym)} size={32} tick />
          <Chip x={450} y={495} t="book on the pillow" p={pop(now, T.book)} size={32} tick />
          <Chip x={450} y={575} t="tomorrow's document open" p={pop(now, T.doc)} size={32} tick />
        </g>
      )}
      <Chip x={1350} y={180} t="flapping harder?" p={win(now, T.flap, T.stairs, 0.3, 0.3)} size={44} />
      <Stamp now={now} at={T.stairs + 0.2} x={1350} y={200} t="BUILD STAIRS" c={PAL.blue} out={T.l2 - 0.3} size={54} />
      {/* ---- law 2 */}
      {vague > 0.01 && (
        <g opacity={vague}>
          <Chip x={1350} y={200} t="VAGUE WISHES" p={pop(now, T.vague)} size={48} fill="#fde2e4" />
          <Chip x={1350} y={300} t="“I'll use my phone less”" p={pop(now, T.v1)} size={38} />
          <Chip x={1350} y={390} t="“I'll stay focused today”" p={pop(now, T.v2)} size={38} />
          <HandCaption now={now} text="invented in the heat of the craving" start={T.heat} end={T.heat + 2} hide={T.gollwitzer} x={1250} y={490} size={46} />
        </g>
      )}
      {gw > 0.01 && (
        <g opacity={gw}>
          <NameTag x={1350} y={150} name="PETER GOLLWITZER" sub="implementation intentions" />
          <Chip x={1350} y={238} t="IF → THEN plans" p={pop(now, T.ifThen)} size={46} fill="#fff1c9" />
          <StatCard now={now} at={T.tests94} x={1130} y={438} count={94} cap="TESTS · 2006" sub="medium-to-large boost" w={400} numSize={96} />
          <StatCard now={now} at={T.tests600} x={1580} y={438} count={600} suffix="+" cap="TESTS · 2024" sub="held up · smaller for some" w={400} numSize={96} />
        </g>
      )}
      <Chip x={1350} y={200} t="decided in advance → fires automatically" p={win(now, T.advance, T.ex1 - 0.3, 0.3, 0.3)} size={32} tick />
      {ex > 0.01 && (
        <L kind="overlay">
          <g opacity={ex}>
            <rect x={980} y={120} width={820} height={420} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
            {now < T.ex2 ? (
              <g>
                <Txt x={1020} y={200} t="IF couch after dinner + the urge" size={40} color={PAL.coral} anchor="start" />
                {now > T.ex1then && <Txt x={1020} y={300} t="THEN shoes on, walk 10 min" size={40} color={PAL.teal} anchor="start" />}
              </g>
            ) : (
              <g>
                <Txt x={1020} y={200} t="IF it is 10:30 PM" size={40} color={PAL.coral} anchor="start" />
                {now > T.ex2then && <Txt x={1020} y={300} t="THEN phone → hallway charger" size={40} color={PAL.teal} anchor="start" />}
              </g>
            )}
          </g>
        </L>
      )}
      <Stamp now={now} at={T.noNeg} x={700} y={300} t="NO NEGOTIATIONS" out={T.ifTrig - 0.3} size={46} />
      {ifthen > 0.01 && (
        <L kind="overlay">
          <g opacity={ifthen}>
            <rect x={980} y={120} width={820} height={440} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
            <Txt x={1390} y={185} t="PRE-FLIGHT CHECKLIST" size={40} color={PAL.navy} />
          <ListRows
            now={now}
            x={1070}
            y={270}
            gap={90}
            size={42}
            color={PAL.ink}
            rows={[
              { t: "IF = the exact trigger", at: T.ifTrig, mark: "tick" },
              { t: "THEN = one small action", at: T.thenAct, mark: "tick" },
              { t: "no arguing in the moment", at: T.argue, mark: "tick" },
              { t: "decide while clear-headed", at: T.pilot - 1.6, mark: "tick" },
            ]}
          />
          </g>
        </L>
      )}
      {/* ---- law 3 */}
      {never > 0.01 && (
        <g opacity={never}>
          <Chip x={1450} y={180} t="“NEVER”" p={pop(now, T.never)} size={56} fill="#fde2e4" />
          <Chip x={1450} y={290} t="→ the craving gets louder" p={pop(now, T.louder)} size={38} />
          <Chip x={1450} y={380} t="REACTANCE" p={pop(now, T.reactance)} size={44} fill="#fff1c9" />
          <Chip x={1450} y={490} t="push away chocolate thoughts" p={pop(now, T.y2008)} size={34} />
          <Chip x={1450} y={570} t="→ ate MORE (2008)" p={pop(now, T.chocolate)} size={38} fill="#fde2e4" />
        </g>
      )}
      <Chip x={1450} y={200} t="stop banning it" p={win(now, T.ban, T.waiting, 0.3, 0.3)} size={46} />
      <Chip x={1450} y={200} t="THE WAITING ROOM" p={win(now, T.waiting, T.fine - 0.4, 0.3, 0.3)} size={48} fill="#dff0f7" />
      <Speech x={1000} y={230} lines={[now < T.wait10 ? "Fine. You can have it." : "Just not this second.", now < T.wait10 ? "" : "Wait ten minutes."].filter(Boolean)} tx={1090} ty={560} p={win(now, T.fine - 0.1, T.timer - 0.1, 0.25, 0.3)} size={40} />
      {doList > 0.01 && (
        <g opacity={doList}>
          {["real timer", "out of sight", "a glass of water", "write two lines"].map((l, k) => (
            <Chip key={l} x={440} y={180 + k * 90} t={l} p={pop(now, [T.timer, T.sight, T.water, T.lines2][k])} size={38} tick />
          ))}
        </g>
      )}
      <Chip x={440} y={200} t="it thinks it won" p={win(now, T.thinksWon, T.crest - 0.2, 0.3, 0.3)} size={42} />
      <Chip x={440} y={200} t="the wave crests + passes" p={win(now, T.crest, T.rings - 0.2, 0.3, 0.3)} size={40} fill="#dff0f7" />
      <Chip x={470} y={200} t="still want it? have it, guilt-free" p={win(now, T.rings, T.dontCare - 0.2, 0.3, 0.3)} size={30} />
      <ThoughtCloud x={560} y={240} from={{ x: 760, y: 380 }} p={win(now, T.dontCare, T.epictetus - 0.2, 0.3, 0.3)}>
        <Txt x={560} y={232} t="I don't even" size={34} color={PAL.navy} />
        <Txt x={560} y={272} t="care anymore." size={34} color={PAL.navy} />
      </ThoughtCloud>
      <PersonIntro now={now} at={T.epictetus} dur={3.6} src="archive/sc/epictetus.jpg" name="Epictetus" sub="Stoic philosopher · born a slave" credit="Imaginary portrait, engraving 1715 · public domain · Wikimedia Commons" />
      <QuoteCard x={960} y={185} lines={["If you once gain time and delay,", "you will more easily master yourself."]} who="Epictetus, on anger" p={win(now, T.quote, T.crush - 0.4, 0.3, 0.3)} w={1160} size={42} />
      <Chip x={1450} y={200} t="you didn't crush it" p={win(now, T.crush, T.outlived, 0.3, 0.3)} size={44} />
      <Stamp now={now} at={T.outlived} x={1450} y={210} t="YOU OUTLIVED IT" c={PAL.blue} out={T.l4 - 0.3} size={50} />
      {/* ---- law 4 */}
      <Chip x={1150} y={250} t="from Judson Brewer's approach" p={win(now, T.brewer + 1.6, T.slip - 0.3, 0.3, 0.3)} size={40} />
      <Chip x={1150} y={180} t="don't slam it down in shame" p={win(now, T.slam, T.pause - 0.3, 0.3, 0.3)} size={40} fill="#fde2e4" />
      <HandCaption now={now} text="shame stops you looking" start={T.shame} end={T.shame + 2} hide={T.pause} x={1150} y={300} size={50} />
      <Chip x={1150} y={180} t="pause 30 s · a curious scientist" p={win(now, T.pause, T.q3 - 0.3, 0.3, 0.3)} size={40} fill="#dff0f7" />
      {qs > 0.01 && (
        <L kind="overlay">
          <g opacity={qs}>
            <rect x={920} y={90} width={920} height={280} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
            <Txt x={1380} y={145} t="THREE QUESTIONS" size={38} color={PAL.navy} />
            {now > T.q1 && <Txt x={960} y={205} t={`1 · my body?${now > T.breathing ? " breath" : ""}${now > T.jaw ? " · jaw" : ""}${now > T.eyes ? " · eyes" : ""}`} size={36} color={PAL.ink} anchor="start" />}
            {now > T.q2 && <Txt x={960} y={265} t={`2 · enjoying, or chasing?${now > T.likingOr ? " (liking/wanting)" : ""}`} size={36} color={PAL.ink} anchor="start" />}
            {now > T.q3b && <Txt x={960} y={325} t="3 · what did it give me?" size={36} color={PAL.ink} anchor="start" />}
          </g>
        </L>
      )}
      <Chip x={1150} y={180} t="no lecture · no judgment" p={win(now, T.noLecture, T.shine - 0.3, 0.3, 0.3)} size={42} />
      <Chip x={1150} y={180} t="the shine wears off" p={win(now, T.shine, T.disench - 0.1, 0.3, 0.3)} size={42} />
      <Stamp now={now} at={T.disench} x={1150} y={200} t="DISENCHANTMENT" c={PAL.blue} out={T.l5 - 0.3} size={54} />
      {/* ---- law 5 */}
      <HandCaption now={now} text="your broken trust with yourself" start={T.wound + 1.4} end={T.wound + 3.6} hide={T.monday} x={1100} y={260} size={52} />
      <Chip x={1100} y={160} t="THE MONDAY OVERHAUL" p={win(now, T.monday, T.small - 0.3, 0.3, 0.3)} size={46} fill="#fde2e4" />
      <Stamp now={now} at={T.crashes} x={1100} y={290} t="CRASHED BY FRIDAY" out={T.small - 0.3} size={46} />
      {opts > 0.01 && (
        <g opacity={opts}>
          <Chip x={1100} y={160} t="A PROMISE SO SMALL IT'S ALMOST INSULTING" p={pop(now, T.small)} size={36} fill="#fff1c9" />
          {["no phone, first 20 min after waking", "25 focused min before any tab", "never eat standing at a screen"].map((l, k) => (
            <Chip key={l} x={1100} y={270 + k * 95} t={l} p={pop(now, [T.o1, T.o2, T.o3][k])} size={34} />
          ))}
          <Chip x={1100} y={560} t="JUST ONE · 14 DAYS" p={pop(now, T.justOne)} size={44} fill="#dff0f7" />
        </g>
      )}
      <Chip x={1050} y={180} t="too small to argue with" p={win(now, T.cannot, T.evidence - 0.3, 0.3, 0.3)} size={42} />
      <Chip x={1400} y={180} t="COLLECT EVIDENCE" p={win(now, T.evidence, T.rochester - 0.2, 0.3, 0.3)} size={46} fill="#fff1c9" />
      <Chip x={1300} y={180} t="the Rochester kids waited for a reliable adult" p={win(now, T.rochester, T.day1 - 0.2, 0.3, 0.3)} size={30} fill="#dff0f7" />
      <Chip x={1550} y={180} t="day 1: a shrug" p={win(now, T.day1, T.months - 0.2, 0.3, 0.3)} size={40} />
      <Chip x={1550} y={270} t="day 7: an eyebrow" p={win(now, T.day7, T.months - 0.2, 0.3, 0.3)} size={40} />
      <Chip x={1400} y={180} t="≈ 2 months to feel automatic (Lally)" p={win(now, T.months, T.thought - 0.2, 0.3, 0.3)} size={34} />
      <ThoughtCloud x={640} y={220} from={{ x: 420, y: 300 }} p={win(now, T.rule - 0.4, T.hating, 0.3, 0.3)}>
        <Txt x={640} y={212} t="When I make a rule," size={28} color={PAL.navy} />
        <Txt x={640} y={248} t="I actually follow it." size={28} color={PAL.teal} />
      </ThoughtCloud>
      <Chip x={1400} y={180} t="not from hating your impulses" p={win(now, T.hating, T.word - 0.1, 0.3, 0.3)} size={38} />
      <Stamp now={now} at={T.word} x={1350} y={200} t="RESPECT YOUR OWN WORD" c={PAL.blue} size={46} />
    </g>
  );
};

const Act6Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <ParkView now={now} />
    <ParkOverlay now={now} />
  </g>
);
export const ACT6_SCENES = [mkScene("Act6", A0, ACT6_END, Act6Body)];

export const ACT6_SFX = [
  cue(T.robot + 0.6, "pop"),
  cue(T.firing, "pop-small"),
  cue(T.smarter, "ding"),
  cue(T.rig, "pop-small"),
  cue(T.costs, "click"),
  cue(T.l1, "swipe"),
  cue(T.kids, "pop-small"),
  cue(T.radius, "aura-hum"),
  cue(T.night, "swipe"),
  cue(T.snacks, "swipe"),
  cue(T.stronger, "pop"),
  cue(T.shrink + 0.2, "clank"),
  cue(T.another, "whoosh-soft"),
  cue(T.kitchen, "pop-small"),
  cue(T.alarm, "clock-tick"),
  cue(T.logout, "click"),
  cue(T.color, "pop-small"),
  cue(T.minutes38, "pop"),
  cue(T.walkK, "footsteps"),
  cue(T.lessOften, "pop-small"),
  cue(T.achor, "pop"),
  cue(T.friction, "pop-small"),
  cue(T.removeIt, "pop-small"),
  cue(T.gym, "click"),
  cue(T.book, "click"),
  cue(T.doc, "click"),
  cue(T.flap, "boing"),
  cue(T.stairs, "stone-grind"),
  cue(T.stairs + 0.2, "ding"),
  cue(T.l2 - 0.4, "whoosh"),
  cue(T.vague, "pop"),
  cue(T.v1, "pop-small"),
  cue(T.v2, "pop-small"),
  cue(T.gollwitzer, "pop"),
  cue(T.ifThen, "ding"),
  cue(T.tests94, "pop"),
  cue(T.tests600, "pop"),
  cue(T.advance, "swipe"),
  cue(T.fires, "clank"),
  cue(T.ex1, "pop-small"),
  cue(T.ex1then, "marker"),
  cue(T.ex2, "pop-small"),
  cue(T.ex2then, "marker"),
  cue(T.noNeg, "slam", 0.6),
  cue(T.ifTrig, "click"),
  cue(T.thenAct, "click"),
  cue(T.argue, "click"),
  cue(T.pilot - 1.6, "click"),
  cue(T.l3 - 0.4, "whoosh"),
  cue(T.never, "pop"),
  cue(T.reactance, "pop"),
  cue(T.y2008, "swipe"),
  cue(T.chocolate, "pop-small"),
  cue(T.waiting, "deskbell"),
  cue(T.fine, "pop-small"),
  cue(T.timer, "clock-tick"),
  cue(T.sight, "pop-small"),
  cue(T.water, "drip"),
  cue(T.lines2, "marker"),
  cue(T.crest, "sea-waves-synth1", 0.5),
  cue(T.rings, "deskbell"),
  cue(T.dontCare, "pop"),
  cue(T.epictetus, "camera-shutter"),
  cue(T.quote, "heavenly-shimmer"),
  cue(T.outlived, "ding"),
  cue(T.l4 - 0.4, "whoosh"),
  cue(T.slam, "knock"),
  cue(T.pause, "sparkle-twinkle"),
  cue(T.q1, "pop-small"),
  cue(T.q2, "pop-small"),
  cue(T.q3b, "pop-small"),
  cue(T.receipt, "swipe"),
  cue(T.shine, "whoosh-soft"),
  cue(T.disench, "clank"),
  cue(T.l5 - 0.4, "whoosh"),
  cue(T.noPhone, "pop"),
  cue(T.noPhone + 0.8, "pop"),
  cue(T.noPhone + 1.6, "pop"),
  cue(T.crashes, "boom"),
  cue(T.small, "ding"),
  cue(T.o1, "pop-small"),
  cue(T.o2, "pop-small"),
  cue(T.o3, "pop-small"),
  cue(T.cannot, "squeak"),
  cue(T.evidence, "stone-grind"),
  cue(T.day1, "click"),
  cue(T.day7, "click"),
  cue(T.months, "pop"),
  cue(T.rule - 0.4, "heavenly-shimmer"),
  cue(T.word, "clank"),
];
