// Story 14 · ACT 2 "The big lie about willpower" ("To understand why…" → "It is powered by anticipation.").
//  A  LAB corridor, COOKIE LAB 1998 (focus 900, screen x = world + 60): Trump introduces the two famous stories; the
//     students, cookies vs radishes, the impossible puzzle, 19 vs 8 minutes; ego depletion = the phone battery; 2016:
//     Hagger's 23 labs → close to zero (the battery cracks and crumbles); Inzlicht's economist (the balance scale).
//  B  (camera glides right) NURSERY 1960s (focus 2700, screen x = world − 1740): the marshmallow offer (Mischel);
//     the fairy tale; Watts 2018 (the link shrinks); Rochester 2013 (kept vs broken promise, ≈12 vs ≈3 min); what the
//     waiting kids did (look away, cover eyes, sing, clouds); the camera pushes into the kid's head →
//  C  (pink fill) BRAINSCAPE: dopamine ≠ pleasure; Berridge's wanting highway vs liking islands; the dopamine mice;
//     Lena scrolling for 90 minutes on a liking island; the highway points at the giant phone = the magnet.
import React from "react";
import { Chip, win } from "./lib/bits";
import { Chain, ListRows, Panel } from "./lib/beats";
import { BarCard, QuoteCard, Seat, Stamp, StatCard, cue, mid } from "./lib/cards";
import { CAST_S, HOST_S, Kid, Lena, Mouse, NameTag, PAL, Person, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { Battery, Coin, Cookies, FieldRings, GiantPhone, Marshmallow, PullLines, Puzzle, Radishes, Scale, SmallPhone } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BRAIN, BRAIN_W, Brainscape, FEET, LAB, LAB_TOP, LAB_W, Lab } from "./lib/sets";
import { EraBadge, HandCaption, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";
import { ACT1_END } from "./act1";

const A0 = ACT1_END;
const T = {
  unlearn: at("you have to unlearn", A0),
  half: at("quotes the first half", A0),
  twist: at("leaves out the twist", A0),
  begins: at("The first story begins", A0),
  roy: at("Roy Baumeister", A0),
  smelled: at("smelled of freshly baked", A0),
  some: at("Some were allowed", A0),
  others: at("Others had to sit", A0),
  third: at("A third group", A0),
  puzzle: at("Then everyone got a puzzle", A0),
  cookie19: at("The cookie eaters kept going", A0),
  radish8: at("The radish eaters gave up", A0),
  ego: at("Baumeister called it ego depletion", A0),
  books: at("business books", A0),
  battery: at("works like a phone battery", A0),
  hundred: at("one hundred percent", A0),
  drains: at("Every temptation you resist", A0),
  evening: at("By evening the tank", A0),
  logical: at("It sounded so logical", A0),
  nine: at("nine at night", A0),
  settled: at("treated as settled science", A0),
  y2016: at("Then came 2016", A0),
  hagger: at("Martin Hagger", A0),
  labs23: at("twenty-three labs", A0),
  people: at("more than two thousand people", A0),
  shared: at("one shared plan", A0),
  prove: at("this was the study that should prove", A0),
  zero: at("The effect came out close to zero", A0),
  argue: at("Scientists still argue", A0),
  blow: at("took a heavy blow", A0),
  inzlicht: at("Michael Inzlicht", A0),
  economist: at("more like an economist", A0),
  doubt: at("starts to doubt", A0),
  relief: at("easy relief gets louder", A0),
  hold: at("Hold that thought", A0),
  marsh: at("You probably know the marshmallow test", A0),
  mischel: at("Walter Mischel", A0),
  offer: at("made them an offer", A0),
  eat: at("Eat this one now", A0),
  two: at("get two", A0),
  pop: at("The pop-culture version", A0),
  grit: at("born with superior grit", A0),
  lives: at("better lives", A0),
  broke: at("Two things broke that fairy tale", A0),
  y2018: at("First, in 2018", A0),
  nine00: at("more than nine hundred children", A0),
  accounted: at("Once they accounted", A0),
  smaller: at("became much smaller", A0),
  rarely: at("rarely statistically significant", A0),
  y2013: at("And a 2013 study", A0),
  promise: at("an adult made the children a promise", A0),
  kept: at("For some children she kept it", A0),
  brokeP: at("For others she broke it", A0),
  twelve: at("waited about twelve minutes", A0),
  three: at("waited about three", A0),
  grit2: at("not just a test of raw grit", A0),
  trusts: at("whether your brain trusts", A0),
  close: at("Keep that idea close", A0),
  later: at("We will need it later", A0),
  second: at("Second, and this is the part", A0),
  staring: at("staring at the treat", A0),
  away: at("The kids who lasted looked away", A0),
  covered: at("They covered their eyes", A0),
  sang: at("They sang to themselves", A0),
  clouds: at("little puffy clouds", A0),
  longer: at("the children waited longer", A0),
  tougher: at("They did not win by being tougher", A0),
  signal: at("changing the signal", A0),
  inside: at("look inside your head", A0),
  dopa: at("Everyone calls dopamine", A0),
  notQuite: at("That is not quite right", A0),
  berridge: at("Kent Berridge", A0),
  systems: at("run on different systems", A0),
  liking: at("Liking, the actual pleasure", A0),
  opioid: at("opioid and endocannabinoid", A0),
  wanting: at("Wanting, the craving", A0),
  leans: at("leans heavily on dopamine", A0),
  mice: at("worked with mice", A0),
  wanted: at("They wanted sweet rewards more", A0),
  ran: at("ran faster to get them", A0),
  sugar: at("when the sugar hit", A0),
  more: at("More wanting", A0),
  noExtra: at("No extra liking", A0),
  scrolled: at("Have you ever scrolled", A0),
  eyes: at("eyes burning", A0),
  notFun: at("not having fun", A0),
  refreshed: at("refreshed the feed", A0),
  split: at("That is the split", A0),
  happiness: at("does not promise you happiness", A0),
  chasing: at("worth chasing", A0),
  points: at("It points straight at the glowing glass", A0),
  barely: at("the pleasure barely registers", A0),
  fires: at("the pull fires again", A0),
  magnet: at("That is the magnet", A0),
  joy: at("not powered by joy", A0),
  antic: at("powered by anticipation", A0),
};
const CUT_BRAIN = mid("most of your adult life.", "Everyone calls dopamine", A0);
export const ACT2_END = mid("It is powered by anticipation.", "Quick experiment", A0);

// ================================================================= A + B · the lab corridor
// students in the cookie lab (seated, facing the table)
const SA = 560;
const SB = 1440;
// the nursery: kid seated at the low table, Mischel standing at the right
const KID_X = 2560;
const KID_S = 1.6;
const KID_HEAD = { x: KID_X, y: FEET - 206 * KID_S };
const MISCH_X = 2980;
const LAB_KEYS: readonly CamKey[] = [
  [A0, 1.0, 900, 540],
  [T.hold + 0.4, 1.0, 900, 540],
  [T.hold + 2.6, 1.0, 2700, 540],
  [T.inside - 0.2, 1.0, 2700, 540],
  [CUT_BRAIN, 1.9, KID_HEAD.x + 10, KID_HEAD.y + 10],
];

const LabView: React.FC<{ readonly now: number }> = ({ now }) => {
  const students = ease(now, T.roy - 0.4, T.roy + 0.4);
  const cookieGrab = win(now, T.some + 0.3, T.others, 0.4, 0.4);
  const puzzles = now > T.puzzle + 0.4;
  const bat = now > T.battery - 0.3 && now < T.inzlicht;
  const batV = now < T.hundred ? ease(now, T.battery, T.hundred + 0.6) : 1 - 0.55 * ease(now, T.drains, T.drains + 2) - 0.4 * ease(now, T.evening, T.evening + 2);
  const scale = now > T.inzlicht - 0.3 && now < T.hold + 2;
  const hostIntro = 1 - ease(now, T.begins + 1.5, T.begins + 2.2);
  const mischel = win(now, T.mischel - 0.4, T.pop + 0.4, 0.4, 0.5);
  const kidMood = now < T.offer ? "neutral" : now < T.staring ? "happy" : now < T.away ? "tempted" : now < T.clouds ? "neutral" : "happy";
  const cover = win(now, T.covered, T.sang - 0.1, 0.3, 0.3);
  const facing: 1 | -1 = now > T.away && now < T.covered ? -1 : 1;
  const sing = now > T.sang && now < T.clouds;
  const hostN = walk(now, T.y2018 - 1.2, T.y2018 + 0.6, 1880, 2010);
  return (
    <SafeShot now={now} keys={LAB_KEYS} worldW={LAB_W}>
      <Lab>
        {/* cookie lab */}
        {students > 0.01 && (
          <g opacity={students}>
            <Seat x={SA} s={CAST_S} />
            <Seat x={SB} s={CAST_S} facing={-1} />
          </g>
        )}
        <Cookies x={LAB.table - 130} y={LAB_TOP} s={1.1} steam={ease(now, T.smelled, T.smelled + 1)} now={now} n={now > T.some + 1.4 ? 3 : 5} />
        <Radishes x={LAB.table + 150} y={LAB_TOP} s={1.0} n={now > T.others + 1.6 ? 3 : 5} />
        {puzzles && now < T.ego + 1 && (
          <g>
            <Puzzle x={LAB.table - 260} y={LAB_TOP - 92} s={0.62} tries={ease(now, T.puzzle + 0.6, T.cookie19 + 2)} />
            <Puzzle x={LAB.table + 260} y={LAB_TOP - 92} s={0.62} tries={ease(now, T.puzzle + 0.6, T.puzzle + 2.6)} />
          </g>
        )}
        <Person n={0} x={SA} y={FEET} scale={CAST_S} sitting opacity={students} expression={now > T.some && now < T.puzzle ? "happy" : now > T.radish8 && now < T.ego ? "smug" : "neutral"} rightArm={20 + 70 * cookieGrab} leftArm={20} />
        <Person n={1} x={SB} y={FEET} scale={CAST_S} sitting facing={-1} opacity={students} expression={now > T.others && now < T.puzzle ? "sad" : now > T.radish8 && now < T.ego ? "worried" : "neutral"} leftArm={20 + 60 * win(now, T.others + 0.6, T.third, 0.4, 0.4)} rightArm={20} />
        {bat && <Battery x={1000} y={340} s={1.3} v={batV} crack={ease(now, T.zero, T.zero + 0.8)} dust={ease(now, T.blow - 0.2, T.blow + 1.2)} label="WILLPOWER" />}
        {scale && (
          <Scale
            x={1000}
            y={LAB_TOP}
            s={0.95}
            tilt={lerp(-0.3, 1, ease(now, T.relief - 0.4, T.relief + 1.2))}
            left={<Coin icon="list" />}
            right={<g transform="translate(0 -40)"><SmallPhone x={0} y={0} s={0.9} /></g>}
          />
        )}
        <HostLive now={now} x={1000} y={FEET} scale={HOST_S} pose="free" leftArm={30} rightArm={110} pointer="point" facing={-1} opacity={hostIntro} />
        {/* nursery */}
        <Seat x={KID_X} s={KID_S} hip={76} c="#e9a23b" />
        <Marshmallow x={2690} y={FEET - 190} s={1.3} cloud={ease(now, T.clouds + 0.4, T.clouds + 1.4)} bell={now > T.offer} />
        <Kid x={KID_X} y={FEET} s={KID_S} sitting mood={sing ? "singing" : kidMood} cover={cover} facing={facing} reach={now > T.staring && now < T.away ? 0.5 * win(now, T.staring, T.away, 0.4, 0.3) : 0} shirt={PAL.sky} />
        {mischel > 0.01 && <Scientist who="mischel" x={MISCH_X} y={FEET} scale={CAST_S} facing={-1} opacity={mischel} leftArm={20} rightArm={now > T.eat && now < T.pop ? 70 : 20} expression="happy" />}
        {sing && (
          <L kind="props">
            {[0, 1, 2].map((k) => {
              const u = ((now - T.sang) * 0.8 + k / 3) % 1;
              return (
                <Txt key={k} x={KID_X + 60 + 40 * u} y={KID_HEAD.y - 70 - 120 * u} t="♪" size={52} color={PAL.plum} />
              );
            })}
          </L>
        )}
        {now > T.hold && now < T.inside && <HostLive now={now} x={hostN.x} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={1} />}
      </Lab>
    </SafeShot>
  );
};

/** Watts 2018: WAITING → LATER SUCCESS, the arrow thins and dashes as `k` goes 0 → 1. Centre (x, y). */
const LinkCard: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly k: number }> = ({ x, y, p, k }) =>
  p <= 0.01 ? null : (
    <L kind="overlay">
      <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${0.85 + 0.15 * Math.min(1, p)})`}>
        <rect x={-430} y={-150} width={860} height={300} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
        <rect x={-400} y={-50} width={250} height={100} rx={18} fill="#dff0f7" stroke={PAL.ink} strokeWidth={2.4} />
        <Txt x={-275} y={14} t="WAITING" size={38} color={PAL.navy} />
        <rect x={150} y={-50} width={250} height={100} rx={18} fill="#fff1c9" stroke={PAL.ink} strokeWidth={2.4} />
        <Txt x={275} y={-6} t="LATER" size={34} color={PAL.navy} />
        <Txt x={275} y={32} t="SUCCESS" size={34} color={PAL.navy} />
        <path d="M -140 0 L 120 0" stroke={PAL.blue} strokeWidth={lerp(26, 6, k)} strokeDasharray={k > 0.5 ? "16 14" : undefined} strokeLinecap="round" />
        <path d="M 100 -22 L 140 0 L 100 22" fill="none" stroke={PAL.blue} strokeWidth={lerp(10, 5, k)} strokeLinecap="round" strokeLinejoin="round" />
        <Txt x={0} y={-90} t="900+ CHILDREN · 2018" size={36} color={PAL.coral} />
        {k > 0.5 && <Txt x={0} y={110} t="much smaller · rarely significant" size={34} color={PAL.blue} />}
      </g>
    </L>
  );

/** A mini scene for the Rochester panels: a kid at a table with a plate and a timer text. */
const PromisePanel: React.FC<{ readonly kept: boolean; readonly now: number; readonly t: number }> = ({ kept, now, t }) => (
  <g>
    <rect x={-100} y={760} width={2120} height={400} fill="#f2c76e" stroke="none" />
    <rect x={760} y={600} width={600} height={30} rx={8} fill="#d9a541" stroke={PAL.ink} strokeWidth={4} />
    <g transform="translate(660 1000) scale(2.6)">
      <Kid x={0} y={0} s={1} sitting mood={kept ? "happy" : "sad"} shirt={kept ? PAL.sky : PAL.orange} girl={!kept} />
    </g>
    <g transform="translate(1010 600) scale(2)">
      <Marshmallow x={0} y={0} s={1} />
    </g>
    <circle cx={1450} cy={330} r={150} fill={PAL.paper} stroke={PAL.ink} strokeWidth={6} />
    <path d={`M 1450 330 L ${1450 + Math.sin(ease(now, t, t + 1.5) * (kept ? 4.2 : 1.1)) * 110} ${330 - Math.cos(ease(now, t, t + 1.5) * (kept ? 4.2 : 1.1)) * 110}`} stroke={PAL.ink} strokeWidth={12} strokeLinecap="round" />
    <Txt x={1450} y={580} t={kept ? "≈ 12 min" : "≈ 3 min"} size={110} color={kept ? PAL.blue : PAL.coral} />
  </g>
);

const LabOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const intro = win(now, T.unlearn, T.begins - 0.3, 0.3, 0.3);
  const groups = win(now, T.some, T.cookie19 - 0.3, 0.3, 0.3);
  const ego = win(now, T.ego, T.battery - 0.3, 0.3, 0.3);
  const hag = win(now, T.labs23, T.zero - 0.2, 0.3, 0.3);
  const inz = win(now, T.inzlicht, T.hold + 0.4, 0.3, 0.3);
  const offer = win(now, T.eat, T.grit - 0.4, 0.3, 0.3);
  const roch = win(now, T.promise, T.grit2 - 0.2, 0.3, 0.3);
  const did = win(now, T.away - 0.4, T.tougher - 0.2, 0.3, 0.3);
  return (
    <g>
      <EraBadge text={now < T.y2016 ? "1998 · THE COOKIE LAB" : now < T.marsh ? "2016 · 23 LABS" : now < T.y2018 ? "1960s · STANFORD" : now < T.y2013 ? "2018 · THE REPLICATION" : "2013 · ROCHESTER"} pop={win(now, T.begins, T.inside - 0.2, 0.4, 0.4) * (1 - win(now, T.hold - 0.2, T.marsh, 0.3, 0.3))} />
      {intro > 0.01 && (
        <g opacity={intro}>
          <Chip x={600} y={300} t="1998 · COOKIES" p={pop(now, T.unlearn + 0.6)} size={44} fill="#fff1c9" />
          <Chip x={1320} y={300} t="1960s · MARSHMALLOWS" p={pop(now, T.unlearn + 1.4)} size={44} fill="#dff0f7" />
        </g>
      )}
      <Stamp now={now} at={T.twist} x={960} y={470} t="THE TWIST?" out={T.begins - 0.3} />
      <PersonIntro now={now} at={T.roy - 0.2} dur={3.4} src="archive/sc/baumeister.jpg" name="Roy F. Baumeister" sub="social psychologist" credit="Photo: ZURICH.MINDS · CC BY-SA 3.0 · Wikimedia Commons" />
      {groups > 0.01 && (
        <g opacity={groups}>
          <Chip x={620} y={250} t="COOKIES" p={pop(now, T.some)} size={40} fill="#fff1c9" />
          <Chip x={1500} y={250} t="RADISHES" p={pop(now, T.others)} size={40} fill="#fde2e4" />
          <Chip x={1060} y={170} t="GROUP 3: NOTHING" p={pop(now, T.third)} size={40} />
        </g>
      )}
      <HandCaption now={now} text="a secretly impossible puzzle" start={T.puzzle + 0.4} end={T.puzzle + 2.6} hide={T.cookie19 - 0.2} x={1060} y={985} size={56} />
      <BarCard
        now={now}
        x={730}
        y={90}
        w={640}
        title="KEPT TRYING"
        max={22}
        labelW={210}
        p={win(now, T.cookie19, T.ego - 0.2, 0.3, 0.3)}
        bars={[
          { label: "cookies", v: 19, c: PAL.blue, tag: "≈ 19 min", at: T.cookie19 + 0.4 },
          { label: "radishes", v: 8, c: PAL.orange, tag: "≈ 8 min", at: T.radish8 + 0.4 },
        ]}
      />
      {ego > 0.01 && (
        <g opacity={ego}>
          <Chip x={1060} y={200} t="“EGO DEPLETION”" p={pop(now, T.ego + 0.6)} size={52} fill="#fff1c9" />
          {["business books", "podcasts", "classrooms"].map((l, i) => (
            <Chip key={l} x={640 + i * 420} y={290} t={l} p={pop(now, T.books + i * 0.6)} size={32} />
          ))}
        </g>
      )}
      <Chip x={1520} y={200} t="9 PM: TANK EMPTY?" p={win(now, T.nine, T.settled - 0.2, 0.3, 0.3)} size={40} fill="#fde2e4" />
      <Stamp now={now} at={T.settled + 0.6} x={420} y={250} t="SETTLED SCIENCE" c={PAL.blue} out={T.y2016 + 0.6} size={50} />
      {hag > 0.01 && (
        <g opacity={hag}>
          <StatCard now={now} at={T.labs23} x={380} y={262} count={23} cap="LABS" w={300} numSize={100} />
          <StatCard now={now} at={T.people} x={1720} y={262} count={2000} suffix="+" comma cap="PEOPLE" w={280} numSize={70} />
          <Chip x={1060} y={975} t="one shared plan, registered in advance" p={pop(now, T.shared)} size={38} />
        </g>
      )}
      <Stamp now={now} at={T.zero + 0.3} x={1440} y={250} t="≈ 0" size={70} out={T.economist} />
      <HandCaption now={now} text="the battery story took a heavy blow" start={T.argue + 2.4} end={T.blow + 1} hide={T.inzlicht - 0.2} x={1060} y={985} size={54} />
      {inz > 0.01 && (
        <g opacity={inz}>
          <NameTag x={420} y={250} name="MICHAEL INZLICHT" sub="psychologist" />
          <Chip x={790} y={240} t="effort" p={pop(now, T.doubt)} size={40} />
          <Chip x={1330} y={240} t="easy relief" p={pop(now, T.relief)} size={40} fill="#fde2e4" />
          <HandCaption now={now} text="less fuel tank, more economist" start={T.economist - 0.6} end={T.economist + 1.4} hide={T.hold} x={1060} y={985} size={54} />
        </g>
      )}
      {/* nursery */}
      <PersonIntro now={now} at={T.mischel - 0.2} dur={3.4} src="archive/sc/mischel.png" name="Walter Mischel" sub="psychologist" credit="Photo: RishitaSharma2106 · CC BY-SA 4.0 · Wikimedia Commons" />
      {offer > 0.01 && (
        <g opacity={offer}>
          <Chip x={620} y={200} t="1 NOW" p={pop(now, T.eat)} size={52} fill="#fff1c9" />
          <Chip x={1060} y={200} t="or" p={pop(now, T.eat + 0.4)} size={40} />
          <Chip x={1500} y={200} t="2 LATER" p={pop(now, T.two)} size={52} fill="#dff0f7" />
        </g>
      )}
      <QuoteCard x={1060} y={340} lines={["waited = born with grit", "→ better lives"]} who="the pop-culture version" p={win(now, T.grit, T.broke + 0.1, 0.3, 0.3)} w={820} size={48} />
      <Stamp now={now} at={T.broke + 0.4} x={1060} y={175} t="FAIRY TALE?" out={T.y2018 - 0.3} />
      <LinkCard x={960} y={300} p={win(now, T.y2018, T.y2013 - 0.3, 0.3, 0.3)} k={ease(now, T.smaller, T.smaller + 1.6)} />
      {roch > 0.01 && (
        <g opacity={roch}>
          <Chip x={960} y={100} t="BEFORE THE TEST: A PROMISE" p={pop(now, T.promise)} size={40} />
          <Panel x={150} y={142} w={760} h={360} p={pop(now, T.kept)} title="PROMISE KEPT ✓" vx={480} vy={60} vw={1280} vh={720}>
            <PromisePanel kept now={now} t={T.twelve} />
          </Panel>
          <Panel x={1010} y={142} w={760} h={360} p={pop(now, T.brokeP)} title="PROMISE BROKEN ✗" color="#fde7e7" vx={480} vy={60} vw={1280} vh={720}>
            <PromisePanel kept={false} now={now} t={T.three} />
          </Panel>
        </g>
      )}
      <HandCaption now={now} text="does the future reward show up?" start={T.trusts + 0.6} end={T.trusts + 3.4} hide={T.second - 0.3} x={960} y={250} size={60} />
      <Chip x={960} y={380} t="TRUST" p={win(now, T.close, T.second - 0.3, 0.3, 0.3)} size={56} fill="#fff1c9" />
      {did > 0.01 && (
        <L kind="overlay">
          <g opacity={did}>
            <rect x={1300} y={150} width={540} height={420} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
            <Txt x={1570} y={215} t="WHAT THE WAITERS DID" size={36} color={PAL.navy} />
            <ListRows
              now={now}
              x={1400}
              y={300}
              gap={80}
              size={42}
              color={PAL.ink}
              rows={[
                { t: "looked away", at: T.away, mark: "tick" },
                { t: "covered eyes", at: T.covered, mark: "tick" },
                { t: "sang", at: T.sang, mark: "tick" },
                { t: "pictured clouds", at: T.clouds + 0.6, mark: "tick" },
              ]}
            />
          </g>
        </L>
      )}
      <Chip x={700} y={170} t="staring = harder" p={win(now, T.staring, T.away - 0.2, 0.3, 0.3)} size={40} fill="#fde2e4" />
      <Chip x={960} y={200} t="not tougher" p={win(now, T.tougher, T.signal - 0.1, 0.3, 0.3)} size={48} />
      <Chip x={960} y={200} t="a different SIGNAL" p={win(now, T.signal, T.inside, 0.3, 0.3)} size={56} fill="#fff1c9" />
    </g>
  );
};
const viewLab = (now: number) => (
  <g>
    <LabView now={now} />
    <LabOverlay now={now} />
  </g>
);

// ================================================================= C · the brainscape
const PHONE_X = 3300;
const BR_KEYS: readonly CamKey[] = [
  [CUT_BRAIN, 1.0, 1100, 540],
  [T.liking - 0.4, 1.0, 1100, 540],
  [T.liking + 1.6, 1.0, 2050, 540],
  [T.happiness - 0.3, 1.0, 2050, 540],
  [T.happiness + 1.8, 1.0, 2700, 540],
];
const GROUND = 975;
const BrainView: React.FC<{ readonly now: number }> = ({ now }) => {
  const want = ease(now, T.wanting, T.wanting + 1);
  const like = ease(now, T.liking + 0.4, T.liking + 1.4) * (1 - 0.6 * ease(now, T.scrolled, T.scrolled + 1));
  const ber = win(now, T.berridge - 0.3, T.liking + 0.6, 0.4, 0.5);
  const mice = now > T.mice - 0.2 && now < T.scrolled - 0.2;
  const fastX = lerp(1350, BRAIN.islands[0], ease(now, T.ran - 0.6, T.ran + 0.8));
  const slowX = lerp(1300, BRAIN.islands[2] - 40, ease(now, T.ran - 0.2, T.sugar + 0.6));
  const lena = ease(now, T.scrolled + 0.2, T.scrolled + 0.8);
  const phone = ease(now, T.points - 2.2, T.points);
  return (
    <SafeShot now={now} keys={BR_KEYS} worldW={BRAIN_W}>
      <Brainscape want={want} like={like} now={now}>
        {ber > 0.01 && <Scientist who="berridge" x={640} y={GROUND} scale={CAST_S} opacity={ber} expression="happy" leftArm={20} rightArm={100} />}
        {mice && (
          <g>
            <Mouse x={fastX} y={BRAIN.islandY - 30} s={1.5} run={now * 22} happy={now > T.sugar + 0.4} />
            <Mouse x={slowX} y={BRAIN.islandY - 26} s={1.2} run={now * 12} happy={now > T.sugar + 0.4} />
          </g>
        )}
        {phone > 0.01 && (
          <g opacity={phone}>
            <L kind="props">
              <FieldRings x={PHONE_X} y={FEET - 470} r={300} now={now} o={ease(now, T.magnet, T.magnet + 1)} />
              <PullLines x0={PHONE_X - 120} y0={FEET - 470} x1={BRAIN.islands[1] + 60} y1={BRAIN.islandY - 330} now={now} p={ease(now, T.fires, T.fires + 0.8)} n={3} spread={90} />
            </L>
            <GiantPhone x={PHONE_X} y={FEET - 262} h={440} now={now} badge={pop(now, T.points + 0.6)} />
          </g>
        )}
        {lena > 0.01 && <Lena x={BRAIN.islands[1]} y={BRAIN.islandY - 18} scale={CAST_S} opacity={clamp01(lena)} expression={now < T.notFun ? "neutral" : "sad"} hold={<SmallPhone x={0} y={-6} s={0.9} rot={-10} />} sweat={now > T.eyes ? 1 : 0} />}
        <HostLive now={now} x={now < T.liking + 1 ? 330 : now < T.happiness ? 2640 : 2560} y={GROUND} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={now < T.liking + 1 ? 1 : -1} opacity={1 - win(now, T.liking + 0.2, T.liking + 1.4, 0.3, 0.3) - win(now, T.happiness, T.happiness + 1.6, 0.3, 0.3) - win(now, T.scrolled - 0.4, T.happiness - 0.4, 0.3, 0.3)} />
      </Brainscape>
    </SafeShot>
  );
};

const BrainOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Chip x={960} y={150} t="DOPAMINE = THE PLEASURE MOLECULE?" p={win(now, T.dopa, T.berridge - 0.2, 0.3, 0.3)} size={46} />
    <Stamp now={now} at={T.notQuite + 0.3} x={960} y={280} t="NOT QUITE" out={T.berridge - 0.2} />
    {now > T.berridge - 0.2 && now < T.liking + 0.4 && (
      <g opacity={win(now, T.berridge, T.liking, 0.3, 0.3)}>
        <NameTag x={680} y={190} name="KENT BERRIDGE" sub="neuroscientist · U. of Michigan" />
        <Chip x={1300} y={330} t="WANTING ≠ LIKING" p={pop(now, T.systems)} size={52} fill="#fff1c9" />
      </g>
    )}
    <Chip x={960} y={150} t="LIKING · the actual pleasure" p={win(now, T.liking, T.wanting - 0.2, 0.3, 0.3)} size={46} fill="#dff0f7" />
    <Chip x={960} y={250} t="opioid + endocannabinoid hotspots" p={win(now, T.opioid, T.wanting - 0.2, 0.3, 0.3)} size={38} />
    <Chip x={960} y={150} t="WANTING · the craving, the pull" p={win(now, T.wanting, T.mice - 0.2, 0.3, 0.3)} size={46} fill="#fff1c9" />
    <Chip x={960} y={250} t="leans heavily on dopamine" p={win(now, T.leans, T.mice - 0.2, 0.3, 0.3)} size={38} />
    <Chip x={960} y={150} t="MICE WITH EXTRA DOPAMINE" p={win(now, T.mice, T.more - 0.2, 0.3, 0.3)} size={44} />
    <Chip x={700} y={170} t="MORE WANTING ↑" p={win(now, T.more, T.scrolled - 0.2, 0.3, 0.3)} size={48} fill="#fff1c9" />
    <Chip x={1240} y={170} t="NO EXTRA LIKING =" p={win(now, T.noExtra, T.scrolled - 0.2, 0.3, 0.3)} size={48} fill="#dff0f7" />
    <Chip x={1380} y={200} t="90 MINUTES" p={win(now, T.scrolled + 0.6, T.split - 0.2, 0.3, 0.3)} size={48} />
    <HandCaption now={now} text="not even having fun" start={T.notFun} end={T.notFun + 1.2} hide={T.split + 0.6} x={1380} y={330} size={54} />
    <Stamp now={now} at={T.split + 1.0} x={1380} y={240} t="WANTING ≠ LIKING" out={T.happiness - 0.3} size={50} />
    <Chip x={960} y={140} t="dopamine: “worth chasing”" p={win(now, T.chasing, T.magnet - 0.2, 0.3, 0.3)} size={46} fill="#fff1c9" />
    <Chip x={960} y={140} t="THE MAGNET" p={win(now, T.magnet, T.antic, 0.3, 0.3)} size={56} fill="#dff0f7" />
    <Stamp now={now} at={T.antic + 0.2} x={960} y={150} t="ANTICIPATION" c={PAL.blue} size={60} />
  </g>
);
const viewBrain = (now: number) => (
  <g>
    <BrainView now={now} />
    <BrainOverlay now={now} />
  </g>
);

const Act2Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_BRAIN, view: viewLab, fill: { color: "#f6d8e4", x: 960, y: 540 } },
      { until: ACT2_END + 999, view: viewBrain },
    ]}
  />
);
export const ACT2_SCENES = [mkScene("Act2", A0, ACT2_END, Act2Body)];

export const ACT2_SFX = [
  cue(T.unlearn + 0.6, "pop"),
  cue(T.unlearn + 1.4, "pop-small"),
  cue(T.twist, "slam", 0.6),
  cue(T.begins, "swipe"),
  cue(T.roy - 0.2, "camera-shutter"),
  cue(T.smelled, "sparkle-twinkle"),
  cue(T.some, "pop"),
  cue(T.others, "pop-small"),
  cue(T.third, "pop"),
  cue(T.puzzle + 0.4, "marker"),
  cue(T.cookie19 + 0.4, "swipe"),
  cue(T.radish8 + 0.4, "swipe"),
  cue(T.ego + 0.6, "ding"),
  cue(T.books, "pop-small"),
  cue(T.books + 0.6, "pop-small"),
  cue(T.books + 1.2, "pop-small"),
  cue(T.battery, "notification"),
  cue(T.drains, "power-down"),
  cue(T.nine, "clock-tick"),
  cue(T.settled + 0.6, "clank"),
  cue(T.y2016, "whoosh-soft"),
  cue(T.labs23, "pop"),
  cue(T.people, "pop"),
  cue(T.shared, "click"),
  cue(T.zero, "stone-grind"),
  cue(T.zero + 0.3, "click"),
  cue(T.blow, "splat"),
  cue(T.inzlicht, "pop-small"),
  cue(T.doubt, "pop-small"),
  cue(T.relief, "squeak"),
  cue(T.hold + 0.4, "whoosh"),
  cue(T.mischel - 0.2, "camera-shutter"),
  cue(T.offer, "deskbell"),
  cue(T.eat, "pop"),
  cue(T.two, "pop"),
  cue(T.grit, "swipe"),
  cue(T.broke + 0.4, "clank"),
  cue(T.y2018, "swipe"),
  cue(T.smaller, "power-down"),
  cue(T.y2013, "swipe"),
  cue(T.kept, "pop"),
  cue(T.brokeP, "pop"),
  cue(T.twelve, "clock-tick"),
  cue(T.three, "clock-tick"),
  cue(T.trusts + 0.6, "marker"),
  cue(T.close, "ding"),
  cue(T.staring, "pop-small"),
  cue(T.away, "click"),
  cue(T.covered, "click"),
  cue(T.sang, "sparkle-twinkle"),
  cue(T.clouds + 0.4, "heavenly-shimmer"),
  cue(T.tougher, "pop-small"),
  cue(T.signal, "ding"),
  cue(T.inside, "whoosh"),
  cue(T.dopa, "pop"),
  cue(T.notQuite + 0.3, "clank"),
  cue(T.berridge, "pop-small"),
  cue(T.systems, "ding"),
  cue(T.liking, "whoosh-soft"),
  cue(T.liking + 0.4, "sparkle-twinkle"),
  cue(T.wanting, "neuron-zap"),
  cue(T.mice, "squeak"),
  cue(T.ran - 0.4, "footsteps"),
  cue(T.sugar, "pop-small"),
  cue(T.more, "pop"),
  cue(T.noExtra, "pop"),
  cue(T.scrolled, "swipe"),
  cue(T.refreshed, "phone-buzz"),
  cue(T.split + 1.0, "clank"),
  cue(T.happiness, "whoosh-soft"),
  cue(T.points, "notification"),
  cue(T.fires, "neuron-zap"),
  cue(T.magnet, "aura-hum"),
  cue(T.antic + 0.2, "heavenly-shimmer"),
];
