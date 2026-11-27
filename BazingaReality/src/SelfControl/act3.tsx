// Story 14 · ACT 3 "The hijack" ("Quick experiment…" → "…will just bounce off.").
//  A  LAB corridor, TEST ROOM 2017 (focus 4500, screen x = world − 3540): where is your phone right now?; Ward's Brain
//     Drain (≈800 people, phones silenced; desk / pocket / another room; desk scored lower); still debated (2022
//     replication found no effect; smaller and narrower); "may quietly cost attention".
//  B  (sky fill) CASINO set: the SAVANNA (one fruit tree, an ancestor reaching for ripe fruit) → (camera glides through
//     the arch) the FEED CASINO: feeds, badges, autoplay, one-click; the slot-machine phone (variable reward); Schultz
//     2003 (steadiest firing at 50/50); Hofmann 2012 (205 adults, ≈8,000 desires; sleep + leisure clashed most; media
//     and work won most often); not weak, outnumbered; the immune walker; four invisible traps.
import React from "react";
import { Chip, win } from "./lib/bits";
import { Chain, ListRows } from "./lib/beats";
import { BarCard, Seat, Stamp, StatCard, cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, Lena, NameTag, PAL, Person, Toon } from "./lib/cast";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { GiantPhone, Puzzle, SmallPhone } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { CASINO, CASINO_W, Casino, FEET, LAB, LAB_TOP, LAB_W, Lab } from "./lib/sets";
import { EraBadge, HandCaption, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";
import { ACT2_END } from "./act2";

const A0 = ACT2_END;
const T = {
  quick: at("Quick experiment", A0),
  where: at("Where is your phone right now", A0),
  hand: at("In your hand", A0),
  desk: at("Face down on the desk", A0),
  pocket: at("In your pocket", A0),
  y2017: at("In 2017, Adrian Ward", A0),
  drain: at("called Brain Drain", A0),
  across: at("nearly eight hundred people", A0),
  silenced: at("Everyone silenced their phone", A0),
  three: at("Then the phones went", A0),
  pDesk: at("Face down on the desk", at("Then the phones went", A0)),
  pBag: at("In a pocket or bag", A0),
  pRoom: at("Or in another room", A0),
  nobody: at("Nobody checked their phone", A0),
  screen: at("Nobody looked at a screen", A0),
  yet: at("And yet, people whose phones", A0),
  depended: at("the more someone depended", A0),
  fair: at("Now, to be fair", A0),
  y2022: at("A careful replication in 2022", A0),
  reviews: at("later reviews suggest", A0),
  explain: at("But the researchers' explanation", A0),
  notReach: at("Not reaching for something", A0),
  zoom: at("Now zoom out from your desk", A0),
  evolved: at("Your brain's reward machinery evolved", A0),
  fruit: at("grabbing ripe fruit", A0),
  ancestors: at("Your ancestors met", A0),
  allDay: at("You meet them all day", A0),
  feeds: at("Feeds.", A0),
  badges: at("Badges.", A0),
  autoplay: at("Autoplay.", A0),
  oneClick: at("One-click buttons", A0),
  slot: at("work like a slot machine", A0),
  variable: at("variable reward schedule", A0),
  predictable: at("When a reward is predictable", A0),
  uncertain: at("When it is uncertain", A0),
  holds: at("it holds you", A0),
  schultz: at("In a 2003 study in monkeys", A0),
  fifty: at("a fifty-fifty chance", A0),
  hofmann: at("In 2012, psychologist Wilhelm Hofmann", A0),
  adults: at("two hundred and five adults", A0),
  city: at("German city of", A0),
  buzzed: at("buzzed them at random times", A0),
  collected: at("nearly eight thousand moments", A0),
  clashed: at("Desires for sleep and leisure", A0),
  gaveIn: at("But the desires people most often gave in to", A0),
  media: at("Media.", A0),
  checking: at("The checking, watching and scrolling", A0),
  work: at("And, oddly, work", A0),
  neutral: at("not waking up in a neutral world", A0),
  casino: at("inside a casino built", A0),
  lose: at("when you lose a round", A0),
  blame: at("blame your character", A0),
  weak: at("You are not weak", A0),
  outnumbered: at("You are outnumbered", A0),
  immune: at("some people seem almost immune", A0),
  finish: at("They finish what they start", A0),
  sayNo: at("They say no once", A0),
  how: at("How?", A0),
  traps: at("four invisible traps", A0),
  bounce: at("will just bounce off", A0),
};
const CUT_SAV = mid("for your actual life.", "Now zoom out", A0);
export const ACT3_END = mid("will just bounce off.", "Trap one.", A0);

// ================================================================= A · the 2017 test room
const TAKER = 3960;
const DESK_PH = { x: LAB.test + 140, y: LAB_TOP - 8 };
const TR_KEYS: readonly CamKey[] = [
  [A0, 1.0, 4500, 540],
  [T.notReach - 0.4, 1.0, 4500, 540],
  [CUT_SAV, 1.12, 4420, 600],
];
const phonePos = (now: number) => {
  // hand → desk (face down) → pocket → another room (through the door)
  if (now < T.pDesk) return { x: TAKER + 96, y: FEET - 300, rot: -10, face: "up" as const, o: now > T.silenced - 0.3 ? 1 : 0 };
  if (now < T.pBag) return { x: DESK_PH.x, y: DESK_PH.y, rot: 90, face: "down" as const, o: 1 };
  if (now < T.pRoom) return { x: TAKER + 40, y: FEET - 200, rot: 0, face: "down" as const, o: 1 };
  const k = ease(now, T.pRoom, T.pRoom + 1.2);
  return { x: lerp(TAKER + 40, LAB.door, k), y: lerp(FEET - 200, FEET - 300, k), rot: 0, face: "down" as const, o: 1 - ease(now, T.pRoom + 1.0, T.pRoom + 1.5) };
};
const TestView: React.FC<{ readonly now: number }> = ({ now }) => {
  const taker = ease(now, T.across - 0.3, T.across + 0.4);
  const ph = phonePos(now);
  const ph2 = now > T.yet - 0.2;
  return (
    <SafeShot now={now} keys={TR_KEYS} worldW={LAB_W}>
      <Lab>
        {taker > 0.01 && (
          <g opacity={taker}>
            <Seat x={TAKER} s={CAST_S} />
          </g>
        )}
        {taker > 0.01 && <Puzzle x={LAB.test - 120} y={LAB_TOP - 74} s={0.6} tries={ease(now, T.across + 1, T.nobody)} />}
        {now < T.yet && ph.o > 0.01 && (
          <g opacity={ph.o}>
            <SmallPhone x={ph.x} y={ph.y} s={1.1} rot={ph.rot} face={ph.face} />
          </g>
        )}
        {ph2 && <SmallPhone x={DESK_PH.x} y={DESK_PH.y} s={1.1} rot={90} face="down" />}
        <Person n={2} x={TAKER} y={FEET} scale={CAST_S} sitting opacity={taker} expression={now > T.yet && now < T.fair ? "worried" : "neutral"} rightArm={now < T.pDesk && now > T.silenced - 0.3 ? 60 : 40} leftArm={20} />
        <HostLive now={now} x={4750} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={-1} />
      </Lab>
    </SafeShot>
  );
};
const TestOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const q = win(now, T.where, T.y2017 - 0.3, 0.3, 0.3);
  const places = win(now, T.three, T.yet - 0.3, 0.3, 0.3);
  const debate = win(now, T.fair, T.notReach + 1.0, 0.3, 0.3);
  return (
    <g>
      <Chip x={960} y={210} t="QUICK EXPERIMENT: DON'T MOVE" p={win(now, T.quick, T.where - 0.1, 0.3, 0.3)} size={48} fill="#fff1c9" />
      {q > 0.01 && (
        <g opacity={q}>
          <Chip x={960} y={210} t="WHERE IS YOUR PHONE?" p={pop(now, T.where)} size={54} fill="#fff1c9" />
          <Chip x={1520} y={330} t="in your hand?" p={pop(now, T.hand)} size={42} />
          <Chip x={1460} y={440} t="face down on the desk?" p={pop(now, T.desk)} size={42} />
          <Chip x={1520} y={550} t="in your pocket?" p={pop(now, T.pocket)} size={42} />
        </g>
      )}
      <EraBadge text="2017 · UT AUSTIN" pop={win(now, T.y2017, T.zoom - 0.4, 0.4, 0.4)} />
      {now > T.y2017 && now < T.three && (
        <g opacity={win(now, T.y2017, T.three - 0.2, 0.3, 0.3)}>
          <NameTag x={600} y={230} name="ADRIAN WARD + COLLEAGUES" sub="“Brain Drain” · 2017" />
          <StatCard now={now} at={T.across} x={1160} y={420} count={800} prefix="≈" cap="PEOPLE" sub="memory + problem-solving tests" w={480} numSize={96} />
          <Chip x={960} y={975} t="every phone silenced" p={pop(now, T.silenced)} size={38} fill="#dff0f7" />
        </g>
      )}
      {places > 0.01 && (
        <g opacity={places}>
          {["1 · desk, face down", "2 · pocket or bag", "3 · another room"].map((l, i) => (
            <Chip key={l} x={960} y={210 + i * 100} t={l} p={pop(now, [T.pDesk, T.pBag, T.pRoom][i])} size={42} fill={["#fde2e4", "#fff1c9", "#dff0f7"][i]} />
          ))}
          <Chip x={1520} y={560} t="nobody checked" p={pop(now, T.nobody)} size={38} tick />
          <Chip x={1520} y={660} t="nobody looked" p={pop(now, T.screen)} size={38} tick />
        </g>
      )}
      <BarCard
        now={now}
        x={600}
        y={130}
        w={760}
        title="TEST SCORES"
        max={1}
        labelW={260}
        p={win(now, T.yet, T.fair - 0.2, 0.3, 0.3)}
        bars={[
          { label: "phone on desk", v: 0.62, c: PAL.orange, tag: "lower", at: T.yet + 0.6 },
          { label: "another room", v: 0.86, c: PAL.blue, tag: "higher", at: T.yet + 1.6 },
        ]}
        note="the more dependent, the bigger the gap"
      />
      {debate > 0.01 && (
        <g opacity={debate}>
          <Stamp now={now} at={T.fair + 0.4} x={960} y={220} t="STILL DEBATED" c={PAL.blue} />
          <Chip x={1050} y={340} t="2022 replication: no effect found" p={pop(now, T.y2022)} size={42} />
          <Chip x={1050} y={450} t="reviews: smaller, narrower" p={pop(now, T.reviews)} size={42} />
        </g>
      )}
      <HandCaption now={now} text="it may quietly cost attention" start={T.notReach + 1.4} end={T.notReach + 4} hide={T.zoom} x={960} y={250} size={60} />
    </g>
  );
};
const viewTest = (now: number) => (
  <g>
    <TestView now={now} />
    <TestOverlay now={now} />
  </g>
);

// ================================================================= B · savanna → the feed casino
const LENA_C = 3420;
const SLOT = { x: CASINO.slot, h: 560 };
const WALKER = { x0: 5000, x1: 4380 };
const CA_KEYS: readonly CamKey[] = [
  [CUT_SAV, 1.0, 960, 540],
  [T.allDay - 0.4, 1.0, 960, 540],
  [T.feeds - 0.2, 1.0, 2880, 540],
  [T.oneClick + 0.4, 1.0, 4300, 540],
  [T.slot + 1.0, 1.0, 3500, 540],
  [T.immune - 0.4, 1.0, 3500, 540],
  [T.immune + 1.8, 1.0, 4320, 540],
];
const Ancestor: React.FC<{ readonly x: number; readonly now: number; readonly reach: number }> = ({ x, now, reach }) => (
  <Toon x={x} y={FEET} scale={CAST_S} body="hide" color="#a8743e" trousers="#7a5236" hair="messy" hairColor="#4a3020" beard headShape="square" expression={reach > 0.5 ? "happy" : "neutral"} rightArm={30 + 115 * reach} leftArm={20} walkPhase={now < T.fruit ? now * 7 : undefined} />
);
const CasinoView: React.FC<{ readonly now: number }> = ({ now }) => {
  const anc = walk(now, CUT_SAV + 0.3, T.fruit - 0.2, 260, 800);
  const reach = ease(now, T.fruit, T.fruit + 0.8);
  const lena = ease(now, T.feeds - 0.6, T.feeds + 0.2) * (1 - ease(now, T.immune, T.immune + 0.6));
  const sad = now > T.lose && now < T.weak + 0.4;
  const w = walk(now, T.immune + 0.6, T.finish + 0.6, WALKER.x0, WALKER.x1);
  const walker = now > T.immune + 0.4 && now < T.traps;
  return (
    <SafeShot now={now} keys={CA_KEYS} worldW={CASINO_W}>
      <Casino now={now}>
        {/* screen tags (world, above each arch) */}
        <L kind="overlay">
          {CASINO.screens.map((x, i) => {
            const t = [T.feeds, T.badges, T.autoplay, T.oneClick][i];
            const p = pop(now, t) * (1 - ease(now, T.slot + 1, T.slot + 1.6));
            return p > 0.01 ? (
              <g key={x} transform={`translate(${x} 290) scale(${Math.min(1.1, p)})`}>
                <rect x={-150} y={-46} width={300} height={70} rx={16} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
                <Txt x={0} y={4} t={["FEEDS", "BADGES", "AUTOPLAY", "ONE-CLICK"][i]} size={40} color={PAL.navy} />
              </g>
            ) : null;
          })}
        </L>
        <GiantPhone x={SLOT.x} y={FEET} h={SLOT.h} now={now} screen={now > T.slot - 0.4 ? "slot" : "feed"} badge={pop(now, T.media)} />
        {now < T.allDay + 1 && <Ancestor x={anc.x} now={now} reach={reach} />}
        {lena > 0.01 && (
          <Lena x={LENA_C} y={FEET} scale={CAST_S} opacity={lena} expression={sad ? "sad" : now > T.slot ? "worried" : "neutral"} hold={now > T.holds && now < T.weak ? <SmallPhone x={0} y={-6} s={0.9} rot={-10} /> : undefined} leftArm={20} rightArm={20} sweat={now > T.casino && now < T.weak ? 1 : 0} />
        )}
        {walker && <Person n={4} x={w.x} y={FEET} scale={CAST_S} facing={-1} walkPhase={w.walkPhase} expression="happy" leftArm={20} rightArm={20} />}
        <HostLive now={now} x={now < T.allDay ? 1500 : now < T.immune ? 2780 : 3920} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={now < T.allDay ? -1 : 1} opacity={1 - win(now, T.allDay - 0.4, T.slot + 1.0, 0.4, 0.4) - win(now, T.immune - 0.4, T.immune + 1.8, 0.4, 0.4)} />
      </Casino>
    </SafeShot>
  );
};

/** Schultz 2003: steady dopamine firing by reward probability — an inverted U, peak at 50 %. Top-left (x, y). */
const ProbCard: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly p: number; readonly t: number }> = ({ now, x, y, p, t }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g opacity={clamp01(p * 1.6)}>
        <rect x={x + 8} y={y + 10} width={500} height={430} rx={24} fill={PAL.ink} opacity={0.16} stroke="none" />
        <rect x={x} y={y} width={500} height={430} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
        <Txt x={x + 250} y={y + 58} t="STEADY DOPAMINE FIRING" size={34} color={PAL.navy} />
        <path d={`M ${x + 40} ${y + 330} L ${x + 470} ${y + 330}`} stroke={PAL.ink} strokeWidth={3} />
        {[0.08, 0.55, 1, 0.55, 0.08].map((v, i) => {
          const k = ease(now, t + i * 0.15, t + i * 0.15 + 0.6);
          const bh = 210 * v * k;
          return (
            <g key={i}>
              <rect x={x + 70 + i * 82} y={y + 330 - bh} width={56} height={bh} rx={8} fill={i === 2 ? PAL.coral : PAL.blue} stroke={PAL.ink} strokeWidth={2.2} />
              <Txt x={x + 98 + i * 82} y={y + 372} t={`${i * 25}%`} size={30} color={PAL.ink} />
            </g>
          );
        })}
        <Txt x={x + 250} y={y + 414} t="chance of reward · monkeys, 2003" size={30} color={PAL.blue} />
      </g>
    </L>
  );

const CasinoOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const hof = win(now, T.hofmann, T.neutral - 0.3, 0.3, 0.3);
  const bounce = (k: number) => {
    const t = T.bounce - 0.6 + k * 0.5;
    const u = clamp01((now - t) / 1.4);
    if (now < t || u >= 1) return null;
    const x = 2050 - 560 * Math.sin(Math.PI * u);
    const y = 560 + k * 100;
    return <Chip key={k} x={x} y={y} t={["new app", "new planner", "5 AM routine"][k]} p={1 - ease(now, t + 1.0, t + 1.4)} size={40} fill="#fff1c9" />;
  };
  return (
    <g>
      <HandCaption now={now} text="ripe fruit: now and then" start={T.ancestors} end={T.ancestors + 2} hide={T.allDay} x={1300} y={320} size={60} />
      <Chip x={960} y={140} t="ALL DAY, ON PURPOSE" p={win(now, T.allDay, T.feeds - 0.2, 0.3, 0.3)} size={50} fill="#fde2e4" />
      <Chip x={960} y={140} t="A SLOT MACHINE" p={win(now, T.slot, T.variable - 0.1, 0.3, 0.3)} size={50} fill="#fff1c9" />
      <Chip x={960} y={140} t="VARIABLE REWARD SCHEDULE" p={win(now, T.variable, T.schultz - 0.2, 0.3, 0.3)} size={50} fill="#fff1c9" />
      <Chip x={400} y={300} t="predictable = boring" p={win(now, T.predictable, T.schultz - 0.2, 0.3, 0.3)} size={40} />
      <Chip x={400} y={410} t="uncertain = holds you" p={win(now, T.uncertain, T.schultz - 0.2, 0.3, 0.3)} size={40} fill="#dff0f7" />
      <ProbCard now={now} x={1350} y={110} p={win(now, T.schultz, T.hofmann - 0.3, 0.3, 0.3)} t={T.schultz + 1.2} />
      <Chip x={430} y={250} t="WOLFRAM SCHULTZ'S LAB" p={win(now, T.schultz + 0.6, T.hofmann - 0.3, 0.3, 0.3)} size={38} />
      <Stamp now={now} at={T.fifty} x={430} y={400} t="50/50 = MOST" out={T.hofmann - 0.3} size={48} />
      <EraBadge text="2012 · WÜRZBURG, GERMANY" pop={win(now, T.hofmann, T.neutral - 0.3, 0.4, 0.4)} />
      {hof > 0.01 && (
        <g opacity={hof}>
          {now < T.clashed && (
            <g>
              <NameTag x={420} y={200} name="WILHELM HOFMANN + COLLEAGUES" />
              <StatCard now={now} at={T.adults} x={420} y={400} count={205} cap="ADULTS · ONE WEEK" sub="buzzed at random times" w={460} numSize={100} />
              <StatCard now={now} at={T.collected} x={1600} y={330} count={8000} prefix="≈" comma cap="MOMENTS OF DESIRE" w={480} numSize={90} />
            </g>
          )}
          {now >= T.clashed && (
            <g>
              <L kind="overlay">
                <rect x={150} y={150} width={500} height={260} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
                <Txt x={400} y={210} t="CLASHED WITH GOALS MOST" size={32} color={PAL.navy} />
                <Txt x={400} y={300} t="sleep · leisure" size={52} color={PAL.blue} />
              </L>
              {now > T.gaveIn && (
                <L kind="overlay">
                  <rect x={1360} y={150} width={480} height={330} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
                  <Txt x={1600} y={210} t="GIVEN IN TO MOST OFTEN" size={32} color={PAL.navy} />
                  {now > T.media && <Txt x={1600} y={300} t="MEDIA" size={64} color={PAL.coral} />}
                  {now > T.checking && <Txt x={1600} y={350} t="checking · watching · scrolling" size={30} color={PAL.ink} />}
                  {now > T.work && <Txt x={1600} y={430} t="…and, oddly, work" size={40} color={PAL.blue} />}
                </L>
              )}
            </g>
          )}
        </g>
      )}
      <Chip x={960} y={140} t="BUILT FOR ONE MORE MINUTE" p={win(now, T.casino, T.weak - 0.2, 0.3, 0.3)} size={48} fill="#fde2e4" />
      <HandCaption now={now} text="…and you blame your character" start={T.blame - 0.4} end={T.blame + 1} hide={T.weak} x={960} y={985} size={56} />
      <L kind="overlay">
        <Chip x={520} y={160} t="WEAK" p={win(now, T.weak, T.immune - 0.3, 0.3, 0.3)} size={56} />
        {now > T.weak + 0.5 && now < T.immune && <path d="M 410 120 L 630 200 M 630 120 L 410 200" stroke={PAL.coral} strokeWidth={12} strokeLinecap="round" />}
      </L>
      <Stamp now={now} at={T.outnumbered} x={1230} y={170} t="OUTNUMBERED" out={T.immune - 0.3} size={58} />
      <Chip x={960} y={140} t="ALMOST IMMUNE?" p={win(now, T.immune + 0.4, T.how - 0.2, 0.3, 0.3)} size={50} fill="#dff0f7" />
      {now > T.finish && now < T.how && (
        <g opacity={win(now, T.finish, T.how - 0.2, 0.3, 0.3)}>
          <L kind="overlay">
            <rect x={1290} y={225} width={570} height={300} rx={22} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
          <ListRows
            now={now}
            x={1350}
            y={300}
            gap={90}
            size={38}
            color={PAL.ink}
            rows={[
              { t: "finish what they start", at: T.finish, mark: "tick" },
              { t: "say no once", at: T.sayNo, mark: "tick" },
              { t: "no agonizing", at: T.sayNo + 1.6, mark: "tick" },
            ]}
          />
          </L>
        </g>
      )}
      <Chip x={960} y={140} t="HOW?" p={win(now, T.how, T.traps - 0.1, 0.25, 0.3)} size={64} fill="#fff1c9" />
      {now > T.traps && (
        <g opacity={win(now, T.traps, ACT3_END + 1, 0.3, 0.3)}>
          <Chip x={960} y={140} t="4 INVISIBLE TRAPS" p={pop(now, T.traps)} size={56} fill="#fff1c9" />
          {[0, 1, 2, 3].map((i) => (
            <L key={i} kind="overlay">
              <g transform={`translate(${600 + i * 240} 330) scale(${Math.min(1.1, pop(now, T.traps + 0.5 + i * 0.3))})`}>
                <rect x={-60} y={-90} width={120} height={180} rx={10} fill={[PAL.blue, PAL.plum, PAL.teal, PAL.orange][i]} stroke={PAL.ink} strokeWidth={2.6} />
                <circle cx={0} cy={-40} r={34} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.2} />
                <Txt x={0} y={-26} t={String(i + 1)} size={40} color={PAL.navy} />
                <circle cx={36} cy={20} r={8} fill={PAL.mustard} stroke={PAL.ink} strokeWidth={2} />
              </g>
            </L>
          ))}
        </g>
      )}
      {[0, 1, 2].map((k) => bounce(k))}
    </g>
  );
};
const viewCasino = (now: number) => (
  <g>
    <CasinoView now={now} />
    <CasinoOverlay now={now} />
  </g>
);

const Act3Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_SAV, view: viewTest, fill: { color: "#bfe6f5", x: 960, y: 540 } },
      { until: ACT3_END + 999, view: viewCasino, fill: { color: "#e6eefb", x: 960, y: 540 } },
    ]}
  />
);
export const ACT3_SCENES = [mkScene("Act3", A0, ACT3_END, Act3Body)];

export const ACT3_SFX = [
  cue(T.quick, "swipe"),
  cue(T.where, "pop"),
  cue(T.hand, "pop-small"),
  cue(T.desk, "pop-small"),
  cue(T.pocket, "pop-small"),
  cue(T.y2017, "swipe"),
  cue(T.across, "pop"),
  cue(T.silenced, "click"),
  cue(T.pDesk, "knock"),
  cue(T.pBag, "pop-small"),
  cue(T.pRoom, "whoosh-soft"),
  cue(T.nobody, "click"),
  cue(T.screen, "click"),
  cue(T.yet + 0.6, "swipe"),
  cue(T.yet + 1.6, "swipe"),
  cue(T.fair + 0.4, "clank"),
  cue(T.y2022, "pop"),
  cue(T.reviews, "pop"),
  cue(T.notReach + 1.4, "marker"),
  cue(T.zoom, "whoosh"),
  cue(T.fruit, "pop-small"),
  cue(T.ancestors, "marker"),
  cue(T.allDay - 0.3, "whoosh-soft"),
  cue(T.feeds, "notification"),
  cue(T.badges, "pop"),
  cue(T.autoplay, "pop"),
  cue(T.oneClick, "click"),
  cue(T.slot, "clink"),
  cue(T.variable, "ding"),
  cue(T.predictable, "pop-small"),
  cue(T.uncertain, "pop-small"),
  cue(T.schultz, "swipe"),
  cue(T.fifty, "clank"),
  cue(T.hofmann, "swipe"),
  cue(T.adults, "pop"),
  cue(T.buzzed, "phone-buzz"),
  cue(T.collected, "pop"),
  cue(T.clashed, "pop-small"),
  cue(T.media, "notification"),
  cue(T.work, "pop-small"),
  cue(T.casino, "clink"),
  cue(T.blame - 0.4, "marker"),
  cue(T.weak, "pop"),
  cue(T.weak + 0.5, "click"),
  cue(T.outnumbered, "slam", 0.6),
  cue(T.immune, "whoosh-soft"),
  cue(T.immune + 0.8, "footsteps"),
  cue(T.finish, "ding"),
  cue(T.sayNo, "pop-small"),
  cue(T.how, "pop"),
  cue(T.traps, "heavenly-shimmer"),
  cue(T.traps + 0.5, "knock"),
  cue(T.bounce - 0.4, "boing"),
  cue(T.bounce + 0.1, "boing"),
];
