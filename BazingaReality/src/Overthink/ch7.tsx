// Story 12 · CHAPTER 7 — HOW TO BREAK THE LOOP (5:30 AM), CH6_END → the end of skit 7.
//  A  FLAT at dawn (navy reveal): the bedroom window with birds, the camera glides to the KITCHEN where Noah sits with a
//     notepad; Trump by the fridge with a LOOP BREAKERS toolbox. Each tool pops as a big card (top, screen space).
//     Tool 1 WHY → HOW (Watkins): a foggy WHY bubble vs a sharp WHAT/NEXT STEP bubble on the wall → Noah's own bubble
//     rewrites itself ("Go in at 9. Listen.").
//     Tool 2 WORRY TIME (Borkovec 1983): a wall calendar with one 30-minute block; little grey worries queue at the door with
//     tickets; "later results mixed" chip.
//  B  peach MatchFill → LAB BAYS: bay 1 EXAM (Ramirez & Beilock 2011): desks, 10-minute writing, the anxious writers' bar
//     higher; bay 2 SWITCH (Nolen-Hoeksema & Morrow 1993): puzzle, phone call, sketchbook; a mood dial rises; the white
//     bear peeks once ("not to push the thought away").
//  C  green MatchFill → PARK vs ROAD (Bratman et al. 2015): two walkers; the subgenual dot dims on a small brain card.
//  D  lavender MatchFill → HEAD ROOM (MBCT, Teasdale et al. 2000): Loop sits calmly on a bench; thoughts drift across the
//     screen like clouds and leave.
//  E  peach MatchFill → KITCHEN: Trump drops THINK HARDER in the bin → SKIT 7 (Loop small on the table).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CH6_END } from "./ch6";
import { win } from "./lib/bits";
import { LoopBrain, Noah, PAL, Person, WhiteBear } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Bars, BrainSide, CHALK, ClockBanner, Mark, Src, ToolCard, ease, lerp, pop } from "./lib/kit";
import { O } from "./lib/places";
import { bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, FLAT, FLAT_W, Flat, HEAD, HEAD_W, Headroom, LabBays, ParkRoad, SCREEN } from "./lib/sets";
import { MatchFill } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const A0 = CH6_END - 1;
export const T7 = {
  five30: at("Five thirty AM", A0),
  birds: at("The birds start", A0),
  tries: at("Noah finally tries something different", A0),
  helps: at("what the research says actually helps", A0),
  tool1: at("Tool one", A0),
  watkins: at("Ed Watkins", A0),
  abstract: at("runs in an abstract mode", A0),
  whyHappen: at("Why did this happen", A0),
  concrete: at("Concrete thinking asks", A0),
  next: at("what you can do next", A0),
  experiments: at("In experiments, concrete thinking", A0),
  tested: at("Watkins has tested concreteness training", A0),
  forNoah: at("For Noah, why does she hate me", A0),
  write: at("what did she actually write", A0),
  goIn: at("Go in at nine, and listen", A0),
  tool2: at("Tool two", A0),
  borko: at("Thomas Borkovec", A0),
  thirty: at("one thirty-minute worry period", A0),
  same: at("at the same time and in the same place", A0),
  putOff: at("they put it off until then", A0),
  four: at("After four weeks", A0),
  mixed: at("Later studies are mixed", A0),
  experiment: at("treat it as an experiment", A0),
  tool3: at("Tool three", A0),
  met: at("You've already met", A0),
  y2011: at("In 2011, Gerardo Ramirez", A0),
  ten: at("ten minutes writing about their worries", A0),
  exam: at("right before an important exam", A0),
  anxious: at("The most anxious students who wrote", A0),
  paper: at("Putting the worry on paper", A0),
  tool4: at("Tool four", A0),
  push: at("Not to push the thought away", A0),
  bear: at("Remember the white bear", A0),
  hold: at("something better to hold", A0),
  deepened: at("rumination deepened a low mood", A0),
  lifted: at("distraction lifted it", A0),
  tool5: at("Tool five", A0),
  bratman: at("Gregory Bratman", A0),
  ninety: at("a ninety-minute walk", A0),
  park: at("Half walked through green parkland", A0),
  road: at("The other half walked along a busy road", A0),
  only: at("Only the nature walkers", A0),
  scans: at("in brain scans", A0),
  down: at("went down", at("in brain scans", A0)),
  small: at("It's one small study", A0),
  cheap: at("But a walk is cheap", A0),
  tool6: at("Tool six", A0),
  mbct: at("Mindfulness-based cognitive therapy", A0),
  pass: at("let it pass", A0),
  teasdale: at("John Teasdale", A0),
  eight: at("an eight-week course", A0),
  threeTimes: at("depressed three or more times", A0),
  missing: at("Notice what's missing from the list", A0),
  harder: at("Thinking harder", A0),
  once: at("thinking it over one more time", A0),
};
const SK7 = skitWin(7);
// Screen-space spots clear of each room's neon: kitchen pendant (x ≈ 790–940) → cards 1–2 top-right; bay shade (centre)
// → card 4 top-left; Head Room screen (x ≈ 690–1430, y ≈ 130–580) → card 6 on the empty wall lower right (w 700).
const right = (t: string) => 1870 - (t.length * 30 + 190) / 2;
const left = (t: string) => 50 + (t.length * 30 + 190) / 2;
const TOOLS = [
  { n: 1, t: "WHY → HOW", at: T7.tool1, x: right("WHY → HOW"), y: 120 },
  { n: 2, t: "WORRY TIME · 30 MIN", at: T7.tool2, x: right("WORRY TIME · 30 MIN"), y: 120 },
  { n: 3, t: "WRITE IT DOWN", at: T7.tool3, x: 960, y: 120 },
  { n: 4, t: "SWITCH, ON PURPOSE", at: T7.tool4, x: left("SWITCH, ON PURPOSE"), y: 120 },
  { n: 5, t: "GO OUTSIDE", at: T7.tool5, x: 960, y: 120 },
  { n: 6, t: "NOTICE, DON'T FOLLOW", at: T7.tool6, x: 1480, y: 680, w: 700 },
];
const ToolOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    {TOOLS.map((tl) => {
      const p = pop(now, tl.at) * (1 - ease(now, tl.at + 3.0, tl.at + 3.5));
      return <ToolCard key={tl.n} x={tl.x} y={tl.y} n={tl.n} t={tl.t} p={p} w={"w" in tl ? tl.w : undefined} />;
    })}
  </g>
);

// ================================================================= A / E · the flat at dawn
const KIT_KEYS: readonly CamKey[] = [
  [0, 1.15, FLAT.bedWin, 400],
  [T7.birds + 0.6, 1.15, FLAT.bedWin, 400],
  [T7.tries + 0.6, 1.0, 4400, 540],
];
const Birds: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    {[0, 1, 2].map((k) => (
      <path key={k} d={`M ${FLAT.bedWin - 120 + k * 90} ${250 + Math.sin(now * 3 + k) * 6} q 14 -14 28 0 q 14 -14 28 0`} fill="none" stroke={PAL.ink} strokeWidth={4} strokeLinecap="round" />
    ))}
  </g>
);
const Worries: React.FC<{ readonly now: number }> = ({ now }) => {
  const q = ease(now, T7.putOff - 0.4, T7.putOff + 1.4) * (1 - ease(now, T7.tool3 - 0.6, T7.tool3));
  if (q <= 0.01) return null;
  return (
    <g opacity={Math.min(1, q * 2)}>
      {[0, 1, 2, 3].map((k) => {
        const x = lerp(3900, 3700 + k * 70, q);
        return (
          <g key={k} transform={`translate(${x} ${905 - 60})`}>
            <path d="M -40 10 Q -46 -20 -16 -22 Q -6 -44 18 -32 Q 44 -40 46 -12 Q 60 0 44 10 Z" fill="#9aa3ad" {...O} />
            <circle cx={-6} cy={-6} r={3} fill={PAL.ink} />
            <circle cx={10} cy={-6} r={3} fill={PAL.ink} />
            <rect x={-12} y={14} width={26} height={16} rx={3} fill={PAL.mustard} {...O} />
          </g>
        );
      })}
    </g>
  );
};
const KitchenWall: React.FC<{ readonly now: number }> = ({ now }) => {
  const s1 = ease(now, T7.abstract - 0.3, T7.abstract + 0.3) * (1 - ease(now, T7.forNoah - 0.3, T7.forNoah + 0.2));
  const s2 = ease(now, T7.thirty - 0.3, T7.thirty + 0.4) * (1 - ease(now, T7.tool3 - 0.6, T7.tool3));
  return (
    <g>
      {s1 > 0.01 && (
        <g opacity={s1}>
          <g transform="translate(3960 300)">
            <ellipse cx={0} cy={0} rx={220} ry={110} fill="#e3e3ea" {...O} />
            <Txt x={0} y={-6} t="WHY AM I" size={36} color="#9aa3ad" />
            <Txt x={0} y={36} t="LIKE THIS?" size={36} color="#9aa3ad" />
          </g>
          {pop(now, T7.concrete) > 0.01 && (
            <g transform={`translate(4640 300) scale(${Math.min(1, pop(now, T7.concrete))})`}>
              <ellipse cx={0} cy={0} rx={240} ry={120} fill={PAL.paper} {...O} strokeWidth={3} />
              <Txt x={0} y={-24} t="WHAT EXACTLY HAPPENED?" size={28} color={PAL.navy} />
              <Txt x={0} y={20} t="WHAT'S MY NEXT STEP?" size={28} color={PAL.blue} />
              <Mark x={210} y={-90} kind="tick" r={26} />
            </g>
          )}
          <Src x={4640} y={470} t={now > T7.experiments ? "Watkins · 2012 trial" : "Ed Watkins · Exeter"} p={pop(now, T7.watkins)} size={26} />
        </g>
      )}
      {s2 > 0.01 && (
        <g opacity={s2}>
          <rect x={4060} y={140} width={480} height={380} rx={14} fill={PAL.paper} {...O} strokeWidth={3} />
          <rect x={4060} y={140} width={480} height={64} rx={14} fill={PAL.coral} {...O} />
          <Txt x={4300} y={184} t="TODAY" size={34} color={PAL.paper} />
          {["8 AM", "12 PM", "6 PM", "9 PM"].map((h, k) => (
            <g key={h}>
              <Txt x={4110} y={252 + k * 70} t={h} size={24} color={PAL.navy} anchor="start" />
              <path d={`M 4200 ${244 + k * 70} L 4510 ${244 + k * 70}`} stroke="#ccc" strokeWidth={2} />
            </g>
          ))}
          {pop(now, T7.same) > 0.01 && (
            <g transform={`translate(4355 382) scale(${Math.min(1, pop(now, T7.same))})`}>
              <rect x={-150} y={-30} width={300} height={56} rx={10} fill={PAL.mustard} {...O} />
              <Txt x={0} y={8} t="WORRY TIME · 30 MIN" size={24} color={PAL.navy} />
            </g>
          )}
          <Src x={4300} y={95} t={now > T7.mixed ? "Borkovec et al. · 1983 · later results mixed" : "Borkovec et al. · 1983"} p={pop(now, T7.borko + 0.6)} size={26} />

        </g>
      )}
    </g>
  );
};
const Kitchen: React.FC<{ readonly now: number; readonly end?: boolean }> = ({ now, end }) => {
  const rewrite = ease(now, T7.write - 0.2, T7.goIn + 0.8);
  const bubble = win(now, T7.forNoah - 0.3, T7.tool2 - 0.2);
  const bin = end ? ease(now, T7.harder, T7.harder + 1.2) : 0;
  const skit = end && now > SK7.start - 0.3;
  const host = end ? 1 - ease(now, SK7.start - 0.8, SK7.start - 0.3) : ease(now, T7.tries, T7.tries + 0.6);
  return (
    <SafeShot now={now} keys={end ? [[0, 1.0, 4400, 540]] : KIT_KEYS} worldW={FLAT_W}>
      <Flat hour="dawn" clock="5:30">
        <Birds now={now} />
        {!end && <KitchenWall now={now} />}
        {!end && <Worries now={now} />}
        <Noah x={FLAT.chairL + 10} y={905 + (skit ? bounce("NOAH", now, 5) : 0)} scale={1.5} sitting outfit="night" tired={0.8} expression={rewrite > 0.9 || end ? "happy" : "neutral"} rightArm={50 + 15 * Math.abs(Math.sin(now * 6))} />
        <g {...O}>
          <rect x={FLAT.table - 40} y={905 - 284} width={140} height={14} rx={3} fill="#fff2a8" />
        </g>
        {bubble > 0.01 && (
          <g opacity={bubble}>
            <ellipse cx={FLAT.chairL + 40} cy={330} rx={250} ry={90} fill={rewrite > 0.5 ? PAL.paper : "#e3e3ea"} {...O} />
            <Txt x={FLAT.chairL + 40} y={320} t={rewrite > 0.5 ? "4 words. Go in at 9." : "why does she hate me?"} size={30} color={rewrite > 0.5 ? PAL.navy : "#8d949c"} font="cursive" />
            {rewrite > 0.5 && <Txt x={FLAT.chairL + 40} y={360} t="Listen." size={30} color={PAL.blue} font="cursive" />}
          </g>
        )}
        {host > 0.01 && (
          <g opacity={host}>
            <g {...O} transform={`translate(4700 ${905 - 70})`}>
              <rect x={-70} y={-10} width={140} height={80} rx={8} fill={PAL.coral} />
              <path d="M -40 -10 Q 0 -50 40 -10" fill="none" strokeWidth={6} />
              <Txt x={0} y={42} t="LOOP BREAKERS" size={16} color={PAL.paper} />
            </g>
            <HostLive now={now} x={4880} y={905} scale={0.68} facing={-1} pose={end && now < SK7.start - 1 ? "free" : "rest"} leftArm={20} rightArm={end ? 100 : 20} pointer={end ? "none" : "up"} mood="happy" opacity={host} />
          </g>
        )}
        {end && (
          <g>
            <g {...O}>
              <path d="M 4960 905 L 4940 785 L 5060 785 L 5040 905 Z" fill="#9aa3ad" />
            </g>
            {now < SK7.start && (
              <g transform={`translate(${lerp(5080, 5000, bin)} ${lerp(470, 800, bin)}) rotate(${bin * 30}) scale(${1 - 0.5 * bin})`} opacity={1 - ease(now, T7.harder + 1.0, T7.harder + 1.3)}>
                <rect x={-130} y={-30} width={260} height={56} rx={10} fill={PAL.paper} {...O} />
                <Txt x={0} y={8} t="THINK HARDER" size={28} color={PAL.coral} />
              </g>
            )}
          </g>
        )}
        {skit && <LoopBrain x={FLAT.table + 120} y={905 - 284 + bounce("BRAIN", now)} scale={0.42} mood={now > SK7.start + 9 ? "happy" : "neutral"} leftArm={30} rightArm={70} />}
      </Flat>
    </SafeShot>
  );
};

// ================================================================= B · bays: exam + switch
const BAYS_KEYS: readonly CamKey[] = [
  [0, 1.0, BAY(0), 540],
  [T7.tool4 - 0.3, 1.0, BAY(0), 540],
  [T7.tool4 + 1.1, 1.0, BAY(1), 540],
];
const Bays: React.FC<{ readonly now: number }> = ({ now }) => {
  const writing = win(now, T7.ten, T7.anxious);
  const bars = [ease(now, T7.anxious, T7.anxious + 0.8), ease(now, T7.anxious + 0.3, T7.anxious + 1.1)];
  const dial = lerp(0.15, 0.85, ease(now, T7.lifted - 0.4, T7.lifted + 1.0));
  const a = Math.PI * (1 - dial);
  return (
    <SafeShot now={now} keys={BAYS_KEYS} worldW={BAYS_W}>
      <LabBays walls={["#fdf0d0", "#dcf0dc", "#dcf0dc", "#e3e6f7"]}>
        {/* bay 1: the exam */}
        {[-560, -180].map((dx, k) => (
          <g key={dx}>
            <g {...O}>
              <rect x={BAY(0) + dx - 110} y={905 - 260} width={220} height={20} rx={4} fill="#c9a27a" />
              <rect x={BAY(0) + dx - 96} y={905 - 240} width={14} height={240} fill="#8a5a3c" />
              <rect x={BAY(0) + dx + 82} y={905 - 240} width={14} height={240} fill="#8a5a3c" />
              <rect x={BAY(0) + dx - 50} y={905 - 270} width={100} height={12} rx={2} fill={PAL.paper} />
            </g>
            <Person n={k ? 3 : 0} x={BAY(0) + dx - 140} y={905} scale={1.3} sitting expression={writing > 0.5 ? "neutral" : "worried"} rightArm={30 + 25 * writing * Math.abs(Math.sin(now * 7 + k))} />
          </g>
        ))}
        {pop(now, T7.ten) > 0.01 && (
          <g>
            <rect x={BAY(0) - 520} y={140} width={240} height={90} rx={14} fill={PAL.navy} {...O} />
            <Txt x={BAY(0) - 400} y={200} t="10:00" size={50} color="#ffb35e" />
          </g>
        )}
        {bars[0] > 0.01 && (
          <g>
            <rect x={BAY(0) + 80} y={150} width={600} height={430} rx={16} fill="#2f6f66" {...O} />
            <Txt x={BAY(0) + 380} y={200} t="ANXIOUS STUDENTS' SCORES" size={28} color={CHALK} />
            <Bars x={BAY(0) + 180} y={490} h={200} gap={260} bars={[{ label: "WROTE FIRST", v: 1, c: PAL.sky, tag: "higher" }, { label: "DIDN'T", v: 0.78, c: PAL.orange }]} p={bars} />
          </g>
        )}
        <Src x={BAY(0) + 380} y={640} t="Ramirez & Beilock · Science · 2011 · schematic" p={pop(now, T7.y2011)} size={24} />
        {/* bay 2: switch on purpose */}
        <g {...O}>
          <rect x={BAY(1) - 620} y={905 - 260} width={300} height={20} rx={4} fill="#c9a27a" />
          <rect x={BAY(1) - 600} y={905 - 240} width={14} height={240} fill="#8a5a3c" />
          <rect x={BAY(1) - 354} y={905 - 240} width={14} height={240} fill="#8a5a3c" />
          {[0, 1, 2].map((k) => (
            <rect key={k} x={BAY(1) - 590 + k * 80} y={905 - 300} width={70} height={40} fill={[PAL.mustard, PAL.sky, PAL.coral][k]} transform={`rotate(${k * 9 - 9} ${BAY(1) - 555 + k * 80} ${905 - 280})`} />
          ))}
        </g>
        <Person n={5} x={BAY(1) - 140} y={905} scale={1.4} expression={dial > 0.5 ? "happy" : "sad"} rightArm={130} rightItem={<rect x={-10} y={-20} width={20} height={36} rx={4} fill={PAL.navy} stroke={PAL.ink} strokeWidth={1.4} />} />
        <Person n={6} x={BAY(1) + 260} y={905} scale={1.4} facing={-1} expression={dial > 0.5 ? "happy" : "neutral"} leftArm={30} leftItem={<rect x={-30} y={-6} width={60} height={44} rx={4} fill={PAL.paper} stroke={PAL.ink} strokeWidth={1.4} />} />
        <g transform={`translate(${BAY(1) + 520} 420)`}>
          <path d="M -160 0 A 160 160 0 0 1 160 0 Z" fill={PAL.paper} {...O} strokeWidth={3} />
          <path d={`M 0 0 L ${Math.cos(a) * 130} ${-Math.sin(a) * 130}`} stroke={PAL.ink} strokeWidth={7} strokeLinecap="round" />
          <circle cx={0} cy={0} r={12} fill={PAL.navy} {...O} />
          <Txt x={0} y={52} t="MOOD" size={32} color={PAL.navy} />
        </g>
        {win(now, T7.bear - 0.2, T7.hold, 0.3, 0.3) > 0.01 && (
          <g opacity={win(now, T7.bear - 0.2, T7.hold, 0.3, 0.3)}>
            <WhiteBear x={BAY(1) + 600} y={905} s={0.7} wave={0.8} />
            <Mark x={BAY(1) + 670} y={905 - 200} kind="cross" r={26} />
          </g>
        )}
        <Src x={BAY(1) + 520} y={560} t="Nolen-Hoeksema & Morrow · 1993" p={pop(now, T7.deepened)} size={26} />
      </LabBays>
    </SafeShot>
  );
};

// ================================================================= C · park vs road
const Walk: React.FC<{ readonly now: number }> = ({ now }) => {
  const t = now - T7.bratman;
  const brain = ease(now, T7.scans - 0.2, T7.scans + 0.4);
  return (
    <svg x={0} y={0} width={1920} height={1080} viewBox={`${1800 - 960 / 0.53} ${540 - 540 / 0.53} ${1920 / 0.53} ${1080 / 0.53}`}>
      {/* bleed: the zoomed-out view is taller than the set */}
      <rect x={-200} y={-800} width={2000} height={760} fill="#cdeefb" />
      <rect x={1800} y={-800} width={2000} height={760} fill="#dfe3ea" />
      <rect x={-200} y={1150} width={2000} height={700} fill="#7fc37a" />
      <rect x={1800} y={1150} width={2000} height={700} fill="#6b7280" />
      <ParkRoad drive={t}>
        <Person n={5} x={300 + Math.min(1300, t * 40)} y={880} scale={1.35} expression={now > T7.only ? "happy" : "neutral"} walkPhase={t * 9} />
        <Person n={6} x={1950 + Math.min(1300, t * 40)} y={905} scale={1.35} expression="worried" walkPhase={t * 9} />
        {pop(now, T7.park) > 0.01 && (
          <g transform={`translate(900 160) scale(${Math.min(1, pop(now, T7.park))})`}>
            <rect x={-360} y={-62} width={720} height={116} rx={22} fill={PAL.paper} {...O} strokeWidth={4} />
            <Txt x={0} y={16} t="90 MIN · PARKLAND" size={60} color="#2f6f3a" />
          </g>
        )}
        {pop(now, T7.road) > 0.01 && (
          <g transform={`translate(2700 160) scale(${Math.min(1, pop(now, T7.road))})`}>
            <rect x={-360} y={-62} width={720} height={116} rx={22} fill={PAL.paper} {...O} strokeWidth={4} />
            <Txt x={0} y={16} t="90 MIN · BUSY ROAD" size={60} color={PAL.navy} />
          </g>
        )}
        {pop(now, T7.only) > 0.01 && <Mark x={1310} y={110} kind="tick" r={60} />}
        {brain > 0.01 && (
          <g opacity={brain}>
            <rect x={1380} y={300} width={840} height={520} rx={24} fill={PAL.paper} {...O} strokeWidth={4} />
            <BrainSide x={1800} y={580} s={1.1} sg={1} sgDim={ease(now, T7.down - 0.2, T7.down + 1)} />
            <Txt x={1800} y={370} t="SUBGENUAL PREFRONTAL CORTEX" size={56} color={PAL.navy} />
          </g>
        )}
        <Src x={1800} y={-200} t="Bratman et al. · PNAS · 2015 · 38 adults" p={pop(now, T7.bratman)} size={60} />
        {pop(now, T7.small) > 0.01 && (
          <g transform={`translate(1800 930) scale(${Math.min(1, pop(now, T7.small))})`}>
            <rect x={-520} y={-70} width={1040} height={120} rx={24} fill="#fde2cf" {...O} strokeWidth={4} />
            <Txt x={0} y={14} t="one small study · a walk is cheap" size={62} color={PAL.navy} />
          </g>
        )}
      </ParkRoad>
    </svg>
  );
};

// ================================================================= D · head room: notice, don't follow
const HD_KEYS: readonly CamKey[] = [[0, 1.0, 1150, 540]];
const Head: React.FC<{ readonly now: number }> = ({ now }) => {
  const thoughts = ["the meeting", "her tone", "Friday's email", "what if…", "the deadline"];
  return (
    <SafeShot now={now} keys={HD_KEYS} worldW={HEAD_W}>
      <Headroom wheel={0} outside="dawn" beam={0.4}>
        {thoughts.map((t, k) => {
          const st = T7.mbct + k * 1.6;
          const u = (now - st) / 4.5;
          if (u < 0 || u > 1) return null;
          const x = lerp(SCREEN.x - 40, SCREEN.x + SCREEN.w + 40, u);
          return (
            <g key={t} transform={`translate(${x} ${SCREEN.y + 120 + (k % 3) * 100})`} opacity={Math.sin(u * Math.PI)}>
              <path d="M -110 20 Q -120 -30 -60 -32 Q -40 -70 10 -50 Q 60 -74 90 -26 Q 140 -26 120 20 Z" fill="#eef2fa" {...O} />
              <Txt x={0} y={4} t={t} size={26} color={PAL.navy} font="cursive" />
            </g>
          );
        })}
        <g {...O}>
          <rect x={HEAD.projector + 240} y={905 - 130} width={360} height={24} rx={8} fill={PAL.wood} />
          <rect x={HEAD.projector + 260} y={905 - 106} width={18} height={106} fill={PAL.woodDark} />
          <rect x={HEAD.projector + 562} y={905 - 106} width={18} height={106} fill={PAL.woodDark} />
        </g>
        <LoopBrain x={HEAD.projector + 420} y={905 - 106} scale={0.75} mood="happy" leftArm={20} rightArm={20} />
        <Src x={SCREEN.x + SCREEN.w / 2} y={SCREEN.y + SCREEN.h + 80} t="Teasdale et al. · 2000 · MBCT" p={pop(now, T7.teasdale)} size={28} />
        {pop(now, T7.threeTimes) > 0.01 && (
          <g transform={`translate(${SCREEN.x + SCREEN.w / 2} ${SCREEN.y + SCREEN.h + 150}) scale(${Math.min(1, pop(now, T7.threeTimes))})`}>
            <rect x={-330} y={-32} width={660} height={56} rx={14} fill={PAL.paper} {...O} />
            <Txt x={0} y={8} t="8 weeks · less relapse after 3+ depressions" size={26} color={PAL.navy} />
          </g>
        )}
      </Headroom>
    </SafeShot>
  );
};

// ================================================================= the scene list
const MF14 = { start: T7.tool3 - 0.55, dur: 0.45 };
const MF15 = { start: T7.tool5 - 0.55, dur: 0.45 };
const MF16 = { start: T7.tool6 - 0.55, dur: 0.45 };
const MF17 = { start: T7.missing - 0.55, dur: 0.45 };
const Ch7Body: React.FC<{ readonly now: number }> = ({ now }) => {
  const over = (node: React.ReactNode) => (
    <g>
      {node}
      <ToolOverlay now={now} />
      <ClockBanner now={now} at={T7.five30 - 0.1} out={T7.tries + 0.8} time="5:30 AM" title="HOW TO BREAK THE LOOP" h={5} m={30} />
    </g>
  );
  if (now < CH6_END + 0.45) return <MatchFill now={now} start={CH6_END} dur={0.45} x={960} y={480} color={PAL.navy} mode="reveal" to={over(<Kitchen now={now} />)} />;
  if (now < MF14.start) return over(<Kitchen now={now} />);
  if (now < MF14.start + MF14.dur) return over(<MatchFill now={now} start={MF14.start} dur={MF14.dur} x={960} y={400} color="#fdf0d0" mode="fill" from={<Kitchen now={now} />} />);
  if (now < MF14.start + 2 * MF14.dur) return over(<MatchFill now={now} start={MF14.start + MF14.dur} dur={MF14.dur} x={960} y={540} color="#fdf0d0" mode="reveal" to={<Bays now={now} />} />);
  if (now < MF15.start) return over(<Bays now={now} />);
  if (now < MF15.start + MF15.dur) return over(<MatchFill now={now} start={MF15.start} dur={MF15.dur} x={960} y={540} color="#7fc37a" mode="fill" from={<Bays now={now} />} />);
  if (now < MF15.start + 2 * MF15.dur) return over(<MatchFill now={now} start={MF15.start + MF15.dur} dur={MF15.dur} x={960} y={540} color="#7fc37a" mode="reveal" to={<Walk now={now} />} />);
  if (now < MF16.start) return over(<Walk now={now} />);
  if (now < MF16.start + MF16.dur) return over(<MatchFill now={now} start={MF16.start} dur={MF16.dur} x={960} y={540} color="#cdb6e0" mode="fill" from={<Walk now={now} />} />);
  if (now < MF16.start + 2 * MF16.dur) return over(<MatchFill now={now} start={MF16.start + MF16.dur} dur={MF16.dur} x={960} y={540} color="#cdb6e0" mode="reveal" to={<Head now={now} />} />);
  if (now < MF17.start) return over(<Head now={now} />);
  if (now < MF17.start + MF17.dur) return over(<MatchFill now={now} start={MF17.start} dur={MF17.dur} x={960} y={540} color="#f6e2c4" mode="fill" from={<Head now={now} />} />);
  if (now < MF17.start + 2 * MF17.dur) return over(<MatchFill now={now} start={MF17.start + MF17.dur} dur={MF17.dur} x={960} y={540} color="#f6e2c4" mode="reveal" to={<Kitchen now={now} end />} />);
  return over(<Kitchen now={now} end />);
};

export const CH7_END = SK7.end + 0.25;
export const CH7_SCENES = [mkScene("Ch7", CH6_END, CH7_END, Ch7Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH7_SFX: SfxCue[] = [
  c(CH6_END, "whoosh-soft"),
  c(T7.five30, "clock-tick"),
  c(T7.birds, "tweet", 0.5),
  c(T7.tries + 0.1, "whoosh-soft"),
  c(T7.helps, "pop-small"),
  c(T7.tool1, "pop"),
  c(T7.abstract, "pop-small"),
  c(T7.concrete, "pop"),
  c(T7.next, "ding"),
  c(T7.write, "swipe"),
  c(T7.goIn, "sparkle-twinkle"),
  c(T7.tool2, "pop"),
  c(T7.thirty, "marker"),
  c(T7.same, "pop-small"),
  c(T7.putOff, "footsteps"),
  c(T7.mixed, "pop-small"),
  c(MF14.start, "whoosh-soft"),
  c(T7.tool3, "pop"),
  c(T7.ten, "clock-tick"),
  c(T7.anxious, "ding"),
  c(T7.tool4, "whoosh"),
  c(T7.bear, "pop-small"),
  c(T7.lifted, "sparkle-twinkle"),
  c(MF15.start, "whoosh-soft"),
  c(T7.tool5, "pop"),
  c(T7.park, "pop-small"),
  c(T7.road, "car-horn", 0.3),
  c(T7.only, "ding"),
  c(T7.down, "power-down", 0.15),
  c(MF16.start, "whoosh-soft"),
  c(T7.tool6, "pop"),
  c(T7.pass, "heavenly-shimmer", 0.6),
  c(T7.threeTimes, "pop-small"),
  c(MF17.start, "whoosh-soft"),
  c(T7.harder, "swipe"),
  c(T7.harder + 1.1, "thud-synth", 0.5),
  c(SK7.start + 9.8, "pop-small"),
];
