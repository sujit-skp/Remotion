// Story 12 · CHAPTER 5 — THINKING HARDER, CHOOSING WORSE (3:10 AM), CH4_END → the end of skit 5.
//  A  KITCHEN, 3:10 AM (navy reveal): Noah at the table with a notebook; a branching "IF SHE SAYS… / THEN I SAY…" tree
//     grows across the wall; Trump steps in by the fridge and taps it ("Let's check it").
//  B  peach MatchFill → the four LAB BAYS in one continuous camera journey, left to right:
//     bay 1 JAM (Wilson & Schooler 1991): five jars ranked 1st · 11th · 24th · 32nd · 44th, a taster and a list-writer, a
//       matching-lines card (TASTED lines up with EXPERTS, LISTED REASONS tangles);
//     bay 2 POSTERS (Wilson et al. 1993): two posters, 3 WEEKS LATER, the list-writer frowns; word cards (COLOURS, PRICE)
//       cover a small heart;
//     bay 3 PUTTING (Beilock & Carr 2001): PRESSURE sign, "elbow… wrist… angle…", the ball rolls past; a camera on a
//       tripod → the camera-trained student sinks it;
//     bay 4 JOBS (Iyengar, Wells & Schwartz 2006): a crowded job board, two graduates; MAXIMIZERS +20 % bar; the
//       maximizer frowns with the bigger paycheck.
//  C  teal MatchFill → MIND LAB board (Lyubomirsky & Nolen-Hoeksema 1995): RUMINATE vs DISTRACT, solution cards ✗ / ✓.
//  D  navy MatchFill → KITCHEN: the tree knots into a tangle → SKIT 5 (Loop small on the table).
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { CH4_END } from "./ch4";
import { win } from "./lib/bits";
import { LoopBrain, Noah, PAL, Person } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Bars, BoardTitle, CHALK, ClockBanner, Mark, Src, VsPanels, ease, lerp, pop } from "./lib/kit";
import { O } from "./lib/places";
import { bounce, mkScene, skitWin } from "./lib/scene";
import { BAY, BAYS_W, BOARD, FLAT, FLAT_W, Flat, LAB, LAB_W, LabBays, MindLab } from "./lib/sets";
import { MatchFill } from "./lib/transitions";
import { Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at } from "./lib/words";

const INK = PAL.ink;
const A0 = CH4_END - 1;
export const T5 = {
  three10: at("At three ten", A0),
  plan: at("He'll plan exactly what to say", A0),
  everyV: at("Every version of the meeting", A0),
  everyA: at("Every answer", A0),
  perfect: at("he'll find the perfect answer", A0),
  promise: at("That's the promise overthinking makes", A0),
  check: at("Let's check it", A0),
  y1991: at("In 1991", A0),
  jams: at("five strawberry jams", A0),
  ranking: at("a Consumer Reports ranking", A0),
  top: at("near the top to near the bottom", A0),
  tasted: at("Some students just tasted", A0),
  wrote: at("Others first wrote down why", A0),
  closer: at("came closer to the experts' ranking", A0),
  drifted: at("drifted away from it", A0),
  posters: at("Two years later, Wilson", A0),
  listed: at("The ones who first listed their reasons", A0),
  weeks: at("about three weeks later", A0),
  lessHappy: at("they were less happy", A0),
  explanation: at("Their explanation: when you list reasons", A0),
  easy: at("easy to put into words", A0),
  matter: at("really matter to you", A0),
  skills: at("Overthinking can also break skills", A0),
  beilock: at("Sian Beilock", A0),
  golf: at("golf putting", A0),
  pressure: at("Then they added pressure", A0),
  steering: at("watching and steering a skill", A0),
  autopilot: at("runs best on autopilot", A0),
  choking: at("their explanation for choking", A0),
  camera: at("in front of a video camera", A0),
  didnt: at("didn't choke", A0),
  hunt: at("Then there's the hunt", A0),
  iyengar: at("Sheena Iyengar", A0),
  seniors: at("followed college seniors", A0),
  maximizers: at("called maximizers", A0),
  twenty: at("about twenty percent higher", A0),
  worse: at("And they felt worse about it", A0),
  satisfied: at("Less satisfied", A0),
  brooding: at("And when overthinking turns into brooding", A0),
  lyubo: at("Sonja Lyubomirsky", A0),
  ruminate: at("either ruminate for a few minutes", A0),
  distract: at("or distract themselves", A0),
  solve: at("Then everyone tried to solve", A0),
  worseSol: at("The ruminators came up with worse solutions", A0),
  aboutWell: at("did about as well", A0),
  master: at("So Noah's three AM masterplan", A0),
  branches: at("with all its branches", A0),
};
const SK5 = skitWin(5);

// ================================================================= A / D · kitchen and the what-if tree
const KIT_KEYS: readonly CamKey[] = [[0, 1.0, 4400, 540]];
type Node = { readonly x: number; readonly y: number; readonly t: string; readonly from?: number; readonly at: number };
const NODES: readonly Node[] = [
  { x: 3820, y: 330, t: "IF SHE SAYS…", at: T5.plan },
  { x: 4140, y: 250, t: "it's late", from: 0, at: T5.everyV },
  { x: 4200, y: 370, t: "it's bad", from: 0, at: T5.everyV + 0.4 },
  { x: 4540, y: 185, t: "THEN I SAY…", from: 1, at: T5.everyA },
  { x: 4540, y: 270, t: "THEN I SAY…", from: 1, at: T5.everyA + 0.3 },
  { x: 4540, y: 390, t: "THEN I SAY…", from: 2, at: T5.everyA + 0.6 },
  { x: 4540, y: 490, t: "THEN I SAY…", from: 2, at: T5.everyA + 0.9 },
  { x: 4860, y: 140, t: "but if…", from: 3, at: T5.perfect },
  { x: 4860, y: 230, t: "but if…", from: 4, at: T5.perfect + 0.3 },
  { x: 4860, y: 330, t: "but if…", from: 5, at: T5.perfect + 0.6 },
  { x: 4860, y: 430, t: "but if…", from: 6, at: T5.perfect + 0.9 },
];
const Tree: React.FC<{ readonly now: number }> = ({ now }) => {
  const knot = ease(now, T5.branches - 0.3, T5.branches + 1.2);
  const cx = 4340;
  const cy = 320;
  return (
    <g>
      {NODES.map((n, i) => {
        const p = pop(now, n.at);
        if (p <= 0.01) return null;
        const x = lerp(n.x, cx + Math.cos(i * 2.1) * 60, knot);
        const y = lerp(n.y, cy + Math.sin(i * 2.1) * 50, knot);
        const parent = n.from !== undefined ? NODES[n.from] : undefined;
        const px = parent ? lerp(parent.x, cx + Math.cos(n.from! * 2.1) * 60, knot) : x;
        const py = parent ? lerp(parent.y, cy + Math.sin(n.from! * 2.1) * 50, knot) : y;
        const w = n.t.length * 18 + 40;
        return (
          <g key={i} opacity={Math.min(1, p * 1.5)}>
            {parent && <path d={`M ${px + 70} ${py} C ${(px + x) / 2} ${py} ${(px + x) / 2} ${y} ${x - w / 2} ${y}`} fill="none" stroke={PAL.plum} strokeWidth={4} />}
            <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p) * (1 - 0.3 * knot)})`}>
              <rect x={-w / 2} y={-24} width={w} height={44} rx={14} fill={PAL.paper} {...O} />
              <Txt x={0} y={9} t={n.t} size={30} color={PAL.navy} />
            </g>
          </g>
        );
      })}
      {knot > 0.5 && (
        <g opacity={(knot - 0.5) * 2}>
          {[0, 1, 2, 3, 4].map((k) => (
            <ellipse key={k} cx={cx + Math.sin(k) * 20} cy={cy + Math.cos(k * 1.3) * 14} rx={120 - k * 12} ry={70 - k * 9} fill="none" stroke={PAL.plum} strokeWidth={4} transform={`rotate(${k * 37} ${cx} ${cy})`} />
          ))}
        </g>
      )}
    </g>
  );
};
const Kitchen: React.FC<{ readonly now: number; readonly skit?: boolean }> = ({ now, skit }) => {
  const host = skit ? 0 : win(now, T5.perfect - 0.2, T5.y1991 + 0.2);
  return (
    <SafeShot now={now} keys={KIT_KEYS} worldW={FLAT_W}>
      <Flat hour="night" clock="3:10">
        <Tree now={now} />
        <Noah x={FLAT.chairL + 10} y={905 + (skit ? bounce("NOAH", now, 5) : 0)} scale={1.5} sitting outfit="night" tired={0.75} expression={skit ? "neutral" : "worried"} rightArm={40 + 20 * Math.abs(Math.sin(now * 5)) * (skit ? 0 : 1)} />
        <g {...O}>
          <rect x={FLAT.table - 30} y={905 - 284} width={150} height={14} rx={3} fill={PAL.paper} transform={`rotate(-4 ${FLAT.table} ${905 - 280})`} />
          <path d={`M ${FLAT.table + 20} ${905 - 296} L ${FLAT.table + 90} ${905 - 330}`} strokeWidth={5} />
        </g>
        {skit && <LoopBrain x={FLAT.table + 120} y={905 - 284 + bounce("BRAIN", now)} scale={0.42} mood="happy" leftArm={30} rightArm={70} />}
        {host > 0.01 && <HostLive now={now} x={4820} y={905} scale={0.68} pose={now > T5.check - 0.3 ? "free" : "rest"} leftArm={20} rightArm={now > T5.check - 0.3 ? 120 : 20} pointer={now > T5.check - 0.3 ? "point" : "up"} facing={-1} mood="thinking" opacity={host} />}
      </Flat>
    </SafeShot>
  );
};

// ================================================================= B · the four bays
const BAY_KEYS: readonly CamKey[] = [
  [0, 1.0, BAY(0), 540],
  [T5.posters - 0.4, 1.0, BAY(0), 540],
  [T5.posters + 1.0, 1.0, BAY(1), 540],
  [T5.skills - 0.3, 1.0, BAY(1), 540],
  [T5.skills + 1.2, 1.0, BAY(2), 540],
  [T5.hunt - 0.3, 1.0, BAY(2), 540],
  [T5.hunt + 1.2, 1.0, BAY(3), 540],
];
const RANKS = ["1st", "11th", "24th", "32nd", "44th"];
const JARS = ["#c2273b", "#d2384a", "#b8303f", "#d94a5a", "#a92a3a"];
const Jam: React.FC<{ readonly now: number }> = ({ now }) => {
  const x0 = BAY(0) - 220;
  const card = ease(now, T5.closer - 0.3, T5.closer + 0.3);
  const tangle = ease(now, T5.drifted - 0.2, T5.drifted + 0.6);
  return (
    <g>
      <g {...O}>
        <rect x={BAY(0) - 330} y={905 - 270} width={660} height={24} rx={6} fill="#f6efe2" />
        <rect x={BAY(0) - 300} y={905 - 246} width={20} height={246} fill="#a9744f" />
        <rect x={BAY(0) + 280} y={905 - 246} width={20} height={246} fill="#a9744f" />
      </g>
      {RANKS.map((r, i) => {
        const p = pop(now, T5.jams + i * 0.15);
        if (p <= 0.01) return null;
        const x = x0 + i * 110;
        return (
          <g key={r} transform={`translate(${x} ${905 - 270}) scale(${Math.min(1, p)})`}>
            <rect x={-32} y={-76} width={64} height={76} rx={10} fill={JARS[i]} {...O} />
            <rect x={-36} y={-92} width={72} height={20} rx={5} fill="#e9c46a" {...O} />
            {now > T5.ranking && (
              <g>
                <rect x={-34} y={-60} width={68} height={34} rx={6} fill={PAL.paper} {...O} />
                <Txt x={0} y={-35} t={r} size={22} color={PAL.navy} />
              </g>
            )}
          </g>
        );
      })}
      <Person n={4} x={BAY(0) - 560} y={905} scale={1.4} facing={1} expression="happy" rightArm={pop(now, T5.tasted) > 0.5 ? 110 : 20} />
      <Person n={6} x={BAY(0) + 560} y={905} scale={1.4} facing={-1} expression="neutral" leftArm={pop(now, T5.wrote) > 0.5 ? 95 : 20} />
      {pop(now, T5.wrote) > 0.01 && (
        <g transform={`translate(${BAY(0) + 470} ${905 - 360}) rotate(-8)`} {...O}>
          <rect x={-50} y={-70} width={100} height={140} fill={PAL.paper} />
          {[0, 1, 2, 3, 4].map((k) => (
            <path key={k} d={`M -36 ${-48 + k * 22} L 36 ${-48 + k * 22}`} stroke={PAL.navy} strokeWidth={3} opacity={0.5} />
          ))}
        </g>
      )}
      {card > 0.01 && (
        <g opacity={card}>
          <rect x={BAY(0) - 330} y={130} width={660} height={360} rx={16} fill={PAL.paper} {...O} />
          <Txt x={BAY(0) - 210} y={180} t="TASTED" size={30} color={PAL.blue} />
          <Txt x={BAY(0)} y={180} t="EXPERTS" size={30} color={PAL.navy} />
          <Txt x={BAY(0) + 200} y={180} t="REASONS" size={30} color="#b8621b" />
          {RANKS.map((r, i) => {
            const y = 228 + i * 52;
            const j = [3, 0, 4, 1, 2][i];
            return (
              <g key={r}>
                <Txt x={BAY(0)} y={y + 10} t={r} size={26} color={PAL.navy} />
                <path d={`M ${BAY(0) - 160} ${y} L ${BAY(0) - 50} ${y}`} stroke={PAL.blue} strokeWidth={5} strokeLinecap="round" />
                {tangle > 0.01 && <path d={`M ${BAY(0) + 50} ${y} L ${lerp(BAY(0) + 50, BAY(0) + 160, tangle)} ${lerp(y, 228 + j * 52, tangle)}`} stroke={PAL.orange} strokeWidth={5} strokeLinecap="round" />}
              </g>
            );
          })}
          {card > 0.9 && <Mark x={BAY(0) - 300} y={140} kind="tick" r={22} />}
          {tangle > 0.9 && <Mark x={BAY(0) + 300} y={140} kind="cross" r={22} />}
        </g>
      )}
      <Src x={BAY(0) - 520} y={80} t="Wilson & Schooler · 1991" p={pop(now, T5.y1991 + 0.4)} size={26} />
    </g>
  );
};
const Posters: React.FC<{ readonly now: number }> = ({ now }) => {
  const weeks = pop(now, T5.weeks);
  const cards = ease(now, T5.easy - 0.4, T5.easy + 0.6);
  return (
    <g>
      <g {...O}>
        <rect x={BAY(1) - 520} y={170} width={300} height={380} rx={6} fill="#f5ead2" strokeWidth={4} />
        <path d={`M ${BAY(1) - 370} 480 L ${BAY(1) - 370} 330`} stroke="#4f8a5b" strokeWidth={8} />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <ellipse key={k} cx={BAY(1) - 370 + Math.cos(k) * 40} cy={300 + Math.sin(k) * 40} rx={26} ry={14} fill={PAL.mustard} transform={`rotate(${k * 60} ${BAY(1) - 370 + Math.cos(k) * 40} ${300 + Math.sin(k) * 40})`} />
        ))}
        <circle cx={BAY(1) - 370} cy={300} r={24} fill="#a9744f" />
        <rect x={BAY(1) + 220} y={170} width={300} height={380} rx={6} fill="#dbeefa" strokeWidth={4} />
        <circle cx={BAY(1) + 370} cy={340} r={80} fill={PAL.orange} />
        <path d={`M ${BAY(1) + 310} 280 L ${BAY(1) + 300} 220 L ${BAY(1) + 340} 268 M ${BAY(1) + 430} 280 L ${BAY(1) + 440} 220 L ${BAY(1) + 400} 268`} fill={PAL.orange} />
        <circle cx={BAY(1) + 345} cy={330} r={6} fill={INK} />
        <circle cx={BAY(1) + 395} cy={330} r={6} fill={INK} />
        <path d={`M ${BAY(1) + 350} 365 Q ${BAY(1) + 370} 380 ${BAY(1) + 390} 365`} fill="none" />
      </g>
      <Person n={2} x={BAY(1) - 80} y={905} scale={1.45} facing={1} expression={weeks > 0.5 && now > T5.lessHappy ? "sad" : "neutral"} leftArm={20} rightArm={60} />
      {weeks > 0.01 && (
        <g transform={`translate(${BAY(1)} 185) scale(${Math.min(1.1, weeks)})`}>
          <rect x={-150} y={-34} width={300} height={60} rx={14} fill={PAL.navy} {...O} />
          <Txt x={0} y={8} t="3 WEEKS LATER" size={30} color={PAL.paper} />
        </g>
      )}
      {cards > 0.01 && (
        <g opacity={cards * (1 - ease(now, T5.skills, T5.skills + 0.5))}>
          <g transform={`translate(${BAY(1) - 470} 660)`}>
            <path d="M 0 30 C -50 0 -50 -40 -20 -40 C -8 -40 0 -30 0 -22 C 0 -30 8 -40 20 -40 C 50 -40 50 0 0 30 Z" fill="#e2525c" {...O} opacity={1 - 0.6 * ease(now, T5.matter - 0.5, T5.matter)} />
          </g>
          {["COLOURS", "PRICE", "BORDER"].map((t, k) => (
            <g key={t} transform={`translate(${BAY(1) - 470 + (k - 1) * 80 * (1 - cards)} ${660 - (1 - cards) * 120 + (k - 1) * 18}) rotate(${(k - 1) * 8})`}>
              <rect x={-80} y={-26} width={160} height={46} rx={10} fill={PAL.paper} {...O} />
              <Txt x={0} y={8} t={t} size={24} color={PAL.navy} />
            </g>
          ))}
        </g>
      )}
      <Src x={BAY(1) + 380} y={620} t="Wilson et al. · 1993" p={pop(now, T5.listed)} size={26} />
    </g>
  );
};
const Putting: React.FC<{ readonly now: number }> = ({ now }) => {
  const pressured = now > T5.pressure && now < T5.camera;
  const miss = ease(now, T5.autopilot, T5.autopilot + 1.4);
  const sink = ease(now, T5.didnt - 0.6, T5.didnt + 0.6);
  const ballX = now < T5.camera ? lerp(BAY(2) - 300, BAY(2) + 520, miss) : lerp(BAY(2) - 300, BAY(2) + 400, sink);
  const ballY = now < T5.camera ? 905 - 30 : 905 - 30 + (sink > 0.95 ? 14 : 0);
  return (
    <g>
      <rect x={BAY(2) - 700} y={905 - 50} width={1400} height={70} rx={20} fill="#7fc37a" {...O} />
      <ellipse cx={BAY(2) + 400} cy={905 - 24} rx={26} ry={9} fill={INK} />
      <path d={`M ${BAY(2) + 400} ${905 - 24} L ${BAY(2) + 400} ${905 - 260}`} {...O} strokeWidth={4} />
      <path d={`M ${BAY(2) + 400} ${905 - 260} L ${BAY(2) + 470} ${905 - 235} L ${BAY(2) + 400} ${905 - 210} Z`} fill={PAL.coral} {...O} />
      <circle cx={ballX} cy={ballY} r={14} fill={PAL.paper} {...O} />
      <Person n={now > T5.camera ? 7 : 0} x={BAY(2) - 420} y={905} scale={1.45} facing={1} expression={pressured ? "worried" : "neutral"} leftArm={35} rightArm={35} />
      <path d={`M ${BAY(2) - 360} ${905 - 260} L ${BAY(2) - 300} ${905 - 40}`} stroke="#5c6672" strokeWidth={6} strokeLinecap="round" />
      {pop(now, T5.pressure) > 0.01 && now < T5.camera && (
        <g transform={`translate(${BAY(2)} 170) scale(${Math.min(1.1, pop(now, T5.pressure))})`}>
          <rect x={-260} y={-36} width={520} height={64} rx={12} fill={PAL.coral} {...O} />
          <Txt x={0} y={9} t="PRESSURE: PRIZE + AUDIENCE" size={30} color={PAL.paper} />
        </g>
      )}
      {win(now, T5.steering - 0.2, T5.camera - 0.3) > 0.01 && (
        <g opacity={win(now, T5.steering - 0.2, T5.camera - 0.3)}>
          <ellipse cx={BAY(2) - 120} cy={360} rx={230} ry={70} fill={PAL.paper} {...O} />
          <Txt x={BAY(2) - 120} y={372} t="elbow… wrist… angle…" size={32} color={PAL.navy} font="cursive" />
        </g>
      )}
      {now > T5.camera - 0.4 && (
        <g opacity={ease(now, T5.camera - 0.4, T5.camera + 0.2)} {...O}>
          <path d={`M ${BAY(2) - 40} 905 L ${BAY(2)} ${905 - 260} L ${BAY(2) + 40} 905`} strokeWidth={5} />
          <rect x={BAY(2) - 50} y={905 - 320} width={100} height={64} rx={10} fill={PAL.navy} />
          <circle cx={BAY(2) - 60} cy={905 - 290} r={20} fill="#5c6672" />
        </g>
      )}
      {sink > 0.95 && <Mark x={BAY(2) + 400} y={905 - 320} kind="tick" r={30} />}
      <Src x={BAY(2)} y={250} t="Beilock & Carr · 2001" p={pop(now, T5.beilock) * (1 - ease(now, T5.pressure, T5.pressure + 0.3)) + pop(now, T5.didnt)} size={26} />
    </g>
  );
};
/** Graduation cap sitting ON TOP of a Toon head (feet at x, y; Toon scale s): head top = y − 362·s. */
const Cap: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y - 362 * s}) scale(${s})`} {...O}>
    <rect x={-30} y={-14} width={60} height={20} fill={INK} />
    <path d="M -64 -14 L 0 -36 L 64 -14 L 0 6 Z" fill={INK} />
    <path d="M 52 -16 L 58 26" stroke={PAL.mustard} strokeWidth={4} />
  </g>
);
const Jobs: React.FC<{ readonly now: number }> = ({ now }) => {
  const bars = [ease(now, T5.twenty - 0.4, T5.twenty + 0.6), ease(now, T5.twenty - 0.2, T5.twenty + 0.8)];
  const sad = now > T5.worse;
  return (
    <g>
      <g {...O}>
        <rect x={BAY(3) - 700} y={140} width={620} height={420} rx={14} fill="#a9744f" />
        {Array.from({ length: 16 }, (_, k) => (
          <rect key={k} x={BAY(3) - 680 + (k % 4) * 150} y={160 + Math.floor(k / 4) * 100} width={130} height={84} rx={6} fill={[PAL.paper, "#fde2cf", "#dcf0dc", "#dfe8f5"][k % 4]} transform={`rotate(${(k % 3) - 1} ${BAY(3) - 615 + (k % 4) * 150} ${200 + Math.floor(k / 4) * 100})`} />
        ))}
      </g>
      <Person n={3} x={BAY(3) - 470} y={905} scale={1.4} facing={1} expression={sad ? "sad" : "neutral"} rightArm={sad ? 70 : 20} />
      <Cap x={BAY(3) - 470} y={905} s={1.4} />
      <Person n={4} x={BAY(3) - 180} y={905} scale={1.4} facing={-1} expression={sad ? "happy" : "neutral"} />
      <Cap x={BAY(3) - 180} y={905} s={1.4} />
      {sad && (
        <g transform={`translate(${BAY(3) - 380} ${905 - 300})`} {...O}>
          <rect x={0} y={-30} width={120} height={60} rx={6} fill="#cfe8c9" />
          <Txt x={60} y={10} t="$$$" size={28} color="#2f6f3a" />
        </g>
      )}
      {bars[0] > 0.01 && (
        <g>
          <rect x={BAY(3) + 40} y={150} width={560} height={420} rx={16} fill="#2f6f66" {...O} />
          <Txt x={BAY(3) + 320} y={200} t="STARTING SALARY" size={30} color={CHALK} />
          <Bars x={BAY(3) + 130} y={480} h={200} gap={250} bars={[{ label: "MAXIMIZERS", v: 1.2, c: PAL.orange, tag: "+20 %" }, { label: "OTHERS", v: 1, c: PAL.sky }]} p={bars} max={1.2} />
        </g>
      )}
      {pop(now, T5.satisfied) > 0.01 && (
        <g transform={`translate(${BAY(3) + 320} 640) scale(${Math.min(1.1, pop(now, T5.satisfied))})`}>
          <rect x={-250} y={-34} width={500} height={60} rx={14} fill={PAL.paper} {...O} />
          <Txt x={0} y={8} t="…and less satisfied" size={32} color="#b8621b" />
        </g>
      )}
      <Src x={BAY(3) + 420} y={110} t="Iyengar, Wells & Schwartz · 2006" p={pop(now, T5.iyengar)} size={26} />
    </g>
  );
};
const Bays: React.FC<{ readonly now: number }> = ({ now }) => (
  <SafeShot now={now} keys={BAY_KEYS} worldW={BAYS_W}>
    <LabBays walls={["#fde2e2", "#fdf0d0", "#dcf0dc", "#e3e6f7"]}>
      <Jam now={now} />
      <Posters now={now} />
      <Putting now={now} />
      <Jobs now={now} />
    </LabBays>
  </SafeShot>
);

// ================================================================= C · Mind Lab board: Lyubomirsky
const ML_KEYS: readonly CamKey[] = [[0, 1.0, 960, 540]];
const LabC: React.FC<{ readonly now: number }> = ({ now }) => {
  const cx = BOARD.x + BOARD.w / 2;
  const cards = [ease(now, T5.worseSol, T5.worseSol + 0.6), ease(now, T5.aboutWell, T5.aboutWell + 0.6)];
  return (
    <SafeShot now={now} keys={ML_KEYS} worldW={LAB_W}>
      <MindLab>
        <BoardTitle x={cx} y={BOARD.y + 82} t="LOW MOOD: RUMINATE OR DISTRACT?" p={pop(now, T5.brooding)} size={44} />
        <VsPanels x={cx} y={340} w={440} hgt={230} a={{ h: "RUMINATE", lines: ["think about", "your feelings"] }} b={{ h: "DISTRACT", lines: ["think about", "something else"] }} pa={pop(now, T5.ruminate)} pb={pop(now, T5.distract)} />
        {[0, 1].map((k) => {
          const p = cards[k];
          if (p <= 0.01) return null;
          const x = k === 0 ? cx - 265 : cx + 265;
          return (
            <g key={k} opacity={p}>
              {[0, 1, 2].map((j) => (
                <g key={j}>
                  <rect x={x - 180 + j * 125} y={500} width={110} height={130} rx={10} fill={PAL.paper} {...O} transform={`rotate(${(j - 1) * 4} ${x - 125 + j * 125} 565)`} />
                  {[0, 1, 2].map((r) => (
                    <path key={r} d={`M ${x - 165 + j * 125} ${535 + r * 24} L ${x - 85 + j * 125} ${535 + r * 24}`} stroke={PAL.navy} strokeWidth={3} opacity={0.5} />
                  ))}
                </g>
              ))}
              <Mark x={x + 175} y={505} kind={k === 0 ? "cross" : "tick"} r={30} />
            </g>
          );
        })}
        <Src x={cx} y={BOARD.y + BOARD.h - 46} t="Lyubomirsky & Nolen-Hoeksema · 1995" p={pop(now, T5.lyubo)} />
        <HostLive now={now} x={LAB.hostL} y={905} scale={0.7} pose={now > T5.solve ? "free" : "rest"} leftArm={20} rightArm={now > T5.solve ? 115 : 20} pointer={now > T5.solve ? "point" : "up"} mood="thinking" look={0.5} />
      </MindLab>
    </SafeShot>
  );
};

// ================================================================= the scene list
const MF9 = { start: T5.y1991 - 0.5, dur: 0.45 };
const MF10 = { start: T5.brooding - 0.5, dur: 0.45 };
const MF11 = { start: T5.master - 0.5, dur: 0.45 };
const Ch5Body: React.FC<{ readonly now: number }> = ({ now }) => {
  const kitA = (
    <g>
      <Kitchen now={now} />
      <ClockBanner now={now} at={T5.three10 - 0.1} out={T5.everyA - 0.6} time="3:10 AM" title="THINKING HARDER, CHOOSING WORSE" h={3} m={10} side="right" />
    </g>
  );
  if (now < CH4_END + 0.45) return <MatchFill now={now} start={CH4_END} dur={0.45} x={960} y={480} color={PAL.navy} mode="reveal" to={kitA} />;
  if (now < MF9.start) return kitA;
  if (now < MF9.start + MF9.dur) return <MatchFill now={now} start={MF9.start} dur={MF9.dur} x={960} y={320} color="#fde2e2" mode="fill" from={<Kitchen now={now} />} />;
  if (now < MF9.start + 2 * MF9.dur) return <MatchFill now={now} start={MF9.start + MF9.dur} dur={MF9.dur} x={960} y={540} color="#fde2e2" mode="reveal" to={<Bays now={now} />} />;
  if (now < MF10.start) return <Bays now={now} />;
  if (now < MF10.start + MF10.dur) return <MatchFill now={now} start={MF10.start} dur={MF10.dur} x={960} y={540} color="#2f6f66" mode="fill" from={<Bays now={now} />} />;
  if (now < MF10.start + 2 * MF10.dur) return <MatchFill now={now} start={MF10.start + MF10.dur} dur={MF10.dur} x={900} y={430} color="#2f6f66" mode="reveal" to={<LabC now={now} />} />;
  if (now < MF11.start) return <LabC now={now} />;
  if (now < MF11.start + MF11.dur) return <MatchFill now={now} start={MF11.start} dur={MF11.dur} x={960} y={540} color={PAL.navy} mode="fill" from={<LabC now={now} />} />;
  if (now < MF11.start + 2 * MF11.dur) return <MatchFill now={now} start={MF11.start + MF11.dur} dur={MF11.dur} x={900} y={320} color={PAL.navy} mode="reveal" to={<Kitchen now={now} />} />;
  return <Kitchen now={now} skit={now > SK5.start - 0.3} />;
};

export const CH5_END = SK5.end + 0.25;
export const CH5_SCENES = [mkScene("Ch5", CH4_END, CH5_END, Ch5Body)];

const c = (at: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at, name, ...(gain !== undefined ? { gain } : {}) });
export const CH5_SFX: SfxCue[] = [
  c(CH4_END, "whoosh-soft"),
  c(T5.three10, "clock-tick"),
  c(T5.plan, "marker"),
  c(T5.everyV, "pop-small"),
  c(T5.everyA, "pop-small"),
  c(T5.perfect, "pop-small"),
  c(T5.check, "click"),
  c(MF9.start, "whoosh-soft"),
  c(T5.jams, "pop"),
  c(T5.ranking, "pop-small"),
  c(T5.tasted, "clink"),
  c(T5.wrote, "marker"),
  c(T5.closer, "ding"),
  c(T5.drifted, "pop"),
  c(T5.posters, "whoosh"),
  c(T5.weeks, "swipe"),
  c(T5.lessHappy, "pop-small"),
  c(T5.easy, "pop-small"),
  c(T5.skills, "whoosh"),
  c(T5.pressure, "pop"),
  c(T5.steering, "pop-small"),
  c(T5.autopilot + 0.3, "swipe"),
  c(T5.camera, "camera-shutter"),
  c(T5.didnt, "ding"),
  c(T5.hunt, "whoosh"),
  c(T5.maximizers, "pop"),
  c(T5.twenty, "cash-register", 0.6),
  c(T5.satisfied, "pop-small"),
  c(MF10.start, "whoosh-soft"),
  c(T5.ruminate, "pop"),
  c(T5.distract, "pop"),
  c(T5.worseSol, "click"),
  c(T5.aboutWell, "sparkle-twinkle"),
  c(MF11.start, "whoosh-soft"),
  c(T5.branches, "squeak"),
  c(SK5.start + 3.4, "boing"),
];
