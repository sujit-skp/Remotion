// Part 1 · after the hook (0:17.1 – 1:57.3), one continuous scene with blended set changes:
//   Turn (living room: Ethan's "high road" halo cracks, sign flips to WEAPON, roadmap cards)
//   → zoom through the window into the scan lab (UCLA 2003, Maya into the scanner)
//   → screen-through into Cyberball (left out) → back out to the lab monitor (pain region lights up,
//     bone / punch icons, one socket, Brain bandage) → whip to the park (Kipling Williams' frisbee)
//   → the park shrinks into an arcade screen; "100+ studies" stack.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, TITLE_FONT, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, DrLee, Ethan, Maya, Toon, Williams } from "../lib/cast";
import { PAL } from "../lib/palette";
import { BENCH_SPOT, Cam04, Cyberball, LivingRoom, PLAYER_SPOTS, Park, ScanLab, Stage04 } from "../lib/places";
import { at } from "../lib/words";

export const BODY1_START = at("We're told the silent");
export const PART1_END = at("So researchers went");

const T = {
  silent: at("silent treatment"),
  mature: at("mature move"),
  walk: at("Walk away"),
  high: at("high road"),
  neuro: at("Neuroscience says"),
  opposite: at("the opposite"),
  silence: at("Silence is one"),
  weapons: at("weapons in human"),
  next: at("In the next few"),
  brain: at("inside your brain"),
  match: at("screaming match"),
  switches: at("switches the alarm"),
  y2003: at("In 2003, researchers"),
  ucla: at("UCLA wanted"),
  head: at("in your head"),
  slid: at("They slid"),
  game: at("simple game"),
  toss: at("You toss"),
  throwYou: at("They throw to you"),
  warning: at("without warning"),
  stop: at("stop throwing to you"),
  only: at("They only pass"),
  stand: at("You just stand"),
  scans: at("And on the scans"),
  region: at("a region called"),
  litUp: at("lit up"),
  pain: at("physical pain"),
  bone: at("A broken bone"),
  punch: at("A punch in"),
  channel: at("Your brain doesn't keep"),
  socket: at("social pain", at("Your brain doesn't keep")),
  someone: at("So when someone"),
  wound: at("like a wound"),
  bleeding: at("stop bleeding"),
  origin: at("The game has"),
  kipling: at("Kipling Williams"),
  frisbee: at("a frisbee landed"),
  feet: at("at his feet"),
  threw: at("He threw it"),
  join: at("join in"),
  minute: at("A minute later"),
  stopped: at("they stopped throwing"),
  noReason: at("No reason"),
  goodbye: at("No goodbye"),
  strangers: at("Two strangers he'd"),
  stung: at("it stung"),
  became: at("That moment became"),
  studies: at("well over a"),
};

const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- small props ----------
const Card: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly s: number; readonly children: React.ReactNode }> = ({ x, y, w, h, s, children }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={PAL.paper} />
      {children}
    </g>
  );

const Txt: React.FC<{ readonly x?: number; readonly y: number; readonly t: string; readonly size?: number; readonly c?: string; readonly hand?: boolean }> = ({ x = 0, y, t, size = 30, c = PAL.navy, hand }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);

const NameTag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly s?: number }> = ({ x, y, t, s = 1 }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={PAL.ink} strokeWidth={2.2}>
      <rect x={-115} y={-26} width={230} height={52} rx={26} fill={PAL.mustard} />
      <Txt y={11} t={t} size={28} />
    </g>
  );

// =====================================================================
// A. The turn — living room
// =====================================================================
const Turn: React.FC<{ readonly now: number }> = ({ now }) => {
  // Ethan walks in from the right, stands, then walks off before the roadmap.
  // Ethan fades in at his spot (left of the plant, never over it) and fades out with a small step.
  const inK = ease(ramp(now, BODY1_START, BODY1_START + 0.9));
  const outK = ease(ramp(now, T.next - 0.2, T.next + 1.0));
  const ex = lerp(lerp(1320, 1360, inK), 1400, outK);
  const ethanOpacity = inK * (1 - outK);
  const ethanWalking = (inK > 0 && inK < 1) || (outK > 0 && outK < 1);
  const ethanFacing: 1 | -1 = outK > 0 ? 1 : now > T.walk && inK >= 1 ? 1 : -1;
  const halo = popAt(now, T.silent);
  const fall = ease(ramp(now, T.opposite, T.opposite + 0.9));
  const cardsOut = 1 - ramp(now, T.switches + 0.3, T.switches + 0.7);
  const sign = popAt(now, T.high) * cardsOut;
  const flip = ramp(now, T.weapons - 0.3, T.weapons + 0.2);
  const flipScale = Math.abs(Math.cos(flip * Math.PI));
  const weapon = flip > 0.5;
  const flinch = now > T.weapons && now < T.weapons + 0.5 ? Math.sin((now - T.weapons) * 20) * 6 : 0;
  const mayaLooksUp = now > T.silent + 0.4;
    const road = [popAt(now, T.brain), popAt(now, T.match), popAt(now, T.switches)].map((v) => v * cardsOut);
  return (
    <LivingRoom>
      {/* roadmap cards in the wall space */}
      <Card x={860} y={250} w={250} h={180} s={road[0]}>
        <path d="M -60 -10 Q -64 -54 -20 -56 Q 0 -78 30 -58 Q 66 -60 62 -18 Q 72 16 34 24 Q 0 40 -32 24 Q -70 20 -60 -10 Z" fill="#f2a7b8" />
        <Txt y={70} t="YOUR BRAIN" size={28} />
      </Card>
      <Card x={1140} y={250} w={250} h={180} s={road[1]}>
        <path d="M -78 -54 L 2 -54 L 2 -4 L -42 -4 L -60 12 L -58 -4 L -78 -4 Z" fill={PAL.orange} />
        <path d="M 78 -40 L -2 -40 L -2 8 L 42 8 L 60 24 L 58 8 L 78 8 Z" fill={PAL.blue} />
        <Txt y={70} t="VS A FIGHT" size={28} />
      </Card>
      <Card x={1420} y={250} w={250} h={180} s={road[2]}>
        <rect x={-30} y={-62} width={60} height={92} rx={10} fill={PAL.cream} />
        <rect x={-12} y={-46} width={24} height={34} rx={6} fill={PAL.good} />
        <Txt y={70} t="SWITCH OFF" size={28} />
      </Card>
      {/* the signpost */}
      {sign > 0.01 && (
        <g transform={`translate(1680 905) scale(${sign})`} stroke={PAL.ink} strokeWidth={2.2}>
          <rect x={-8} y={-330} width={16} height={330} fill={PAL.wood} />
          <g transform={`translate(0 -330) scale(1 ${Math.max(0.02, flipScale)})`}>
            <path d="M -150 -46 L 120 -46 L 160 0 L 120 46 L -150 46 Z" fill={weapon ? PAL.bad : PAL.mustard} />
            <Txt y={14} x={-10} t={weapon ? "WEAPON" : "HIGH ROAD"} size={40} c={weapon ? PAL.paper : PAL.navy} />
          </g>
        </g>
      )}
      <Brain x={590} y={915} scale={0.62} mood={now > T.neuro ? "worried" : "scared"} leftArm={now > T.neuro && now < T.opposite + 1 ? 70 : 20} rightArm={20} />
      <Ethan x={ex} y={920} scale={1.3} opacity={ethanOpacity} facing={ethanFacing} walkPhase={ethanWalking ? now * 7 : undefined} expression={now > T.mature ? "smug" : "neutral"} crossedArms={!ethanWalking && now > T.mature} />
      {halo > 0.01 && (
        <ellipse
          cx={ex + fall * 30}
          cy={920 - 372 * 1.3 - 10 + fall * 470}
          rx={46 * halo}
          ry={11 * halo}
          fill="none"
          stroke={PAL.mustard}
          strokeWidth={7}
          opacity={1 - ramp(now, T.opposite + 0.8, T.opposite + 1.2)}
          transform={`rotate(${fall * 70} ${ex} ${920 - 372 * 1.3})`}
        />
      )}
      <Maya
        x={980 - flinch}
        y={920}
        scale={1.3}
        facing={1}
        expression={now > T.weapons ? "shock" : now > T.next ? "worried" : mayaLooksUp ? "worried" : "sad"}
        hold={mayaLooksUp ? undefined : <HeldPhone />}
        leftArm={14}
        rightArm={now > T.weapons && now < T.next ? 30 : 14}
      />
    </LivingRoom>
  );
};

const HeldPhone: React.FC = () => (
  <g stroke={PAL.ink} strokeWidth={1.6}>
    <rect x={-17} y={-38} width={34} height={56} rx={7} fill={PAL.navy} />
    <rect x={-12} y={-32} width={24} height={42} rx={3} fill={PAL.skyLight} />
  </g>
);

// =====================================================================
// B. Scan lab (two visits)
// =====================================================================
const Lab: React.FC<{ readonly now: number }> = ({ now }) => {
  const second = now > T.scans - 0.6;
  const mayaK = ease(ramp(now, T.ucla - 0.6, T.head));
  const intoK = 0;
  const mx = lerp(-120, 860, mayaK);
  const mayaOpacity = second ? 0 : 1;
  const plaque = popAt(now, T.ucla);
  const glow = second ? ramp(now, T.litUp - 0.2, T.litUp + 0.5) : 0;
  const boneIcon = popAt(now, T.bone);
  const punchIcon = popAt(now, T.punch);
  const plug = popAt(now, T.channel);
  const plugIn = ease(ramp(now, T.socket - 0.6, T.socket + 0.2));
  const brainIn = popAt(now, T.someone);
  const bandage = ramp(now, T.wound, T.wound + 0.6);
  return (
    <ScanLab glow={glow}>
      <Card x={1460} y={235} w={360} h={84} s={plaque}>
        <Txt y={13} t="UCLA LAB · 2003" size={36} />
      </Card>
      {/* bone / punch icons next to the monitor, with arrows to the red spot */}
      <Card x={1040} y={330} w={170} h={120} s={boneIcon}>
        <path d="M -44 -6 L 44 -6 M -44 6 L 44 6" stroke={PAL.ink} strokeWidth={14} />
        <path d="M -44 -6 L 44 -6 M -44 6 L 44 6" stroke={PAL.paper} strokeWidth={9} />
        <rect x={-16} y={-22} width={32} height={44} rx={6} fill={PAL.sky} />
        <Txt y={50} t="BONE" size={22} />
      </Card>
      <Card x={1040} y={500} w={170} h={120} s={punchIcon}>
        <rect x={-36} y={-36} width={60} height={50} rx={20} fill={PAL.bad} />
        <rect x={20} y={-26} width={22} height={34} rx={8} fill={PAL.bad} />
        <Txt y={50} t="PUNCH" size={22} />
      </Card>
      {boneIcon > 0.5 && <path d={`M 1130 330 Q 1300 330 ${1300 + 140 * boneIcon} 410`} stroke={PAL.ink} strokeWidth={3} fill="none" strokeDasharray="10 8" />}
      {punchIcon > 0.5 && <path d={`M 1130 500 Q 1300 500 ${1300 + 140 * punchIcon} 430`} stroke={PAL.ink} strokeWidth={3} fill="none" strokeDasharray="10 8" />}
      {/* one socket for both kinds of pain */}
      <Card x={900} y={160} w={600} h={190} s={plug}>
        <Txt x={-190} y={-34} t="IGNORED" size={30} c={PAL.blue} />
        <Txt x={-190} y={56} t="BONE" size={30} c={PAL.bad} />
        <path d={`M -110 -44 Q ${lerp(-40, 40, plugIn)} -44 ${lerp(60, 150, plugIn)} 0`} stroke={PAL.blue} strokeWidth={6} fill="none" />
        <path d={`M -110 46 Q ${lerp(-40, 40, plugIn)} 46 ${lerp(60, 150, plugIn)} 0`} stroke={PAL.bad} strokeWidth={6} fill="none" />
        <rect x={160} y={-40} width={80} height={80} rx={14} fill={PAL.cream} />
        <circle cx={186} cy={0} r={6} fill={PAL.ink} />
        <circle cx={214} cy={0} r={6} fill={PAL.ink} />
      </Card>
      {mayaOpacity > 0.01 && <Maya x={mx} y={905} scale={lerp(1.25, 0.7, intoK)} opacity={mayaOpacity} facing={intoK > 0 ? -1 : 1} walkPhase={(mayaK > 0 && mayaK < 1) || (intoK > 0 && intoK < 1) ? now * 7 : undefined} expression="neutral" />}
      <DrLee x={second ? 1640 : 1760} y={905} scale={1.25} facing={-1} expression="happy" leftArm={now > T.y2003 + 1 && now < T.ucla + 1.5 ? 140 : 14} rightArm={14} />
      {brainIn > 0.01 && (
        <g transform={`translate(1000 905) scale(${brainIn})`}>
          <Brain x={0} y={0} scale={0.75} mood={bandage > 0.5 ? "sad" : "worried"} leftArm={bandage > 0 ? 100 : 20} rightArm={bandage > 0 ? 100 : 20} />
          {bandage > 0 && (
            <g opacity={bandage} stroke={PAL.ink} strokeWidth={2}>
              <rect x={-90} y={-180} width={180} height={34} rx={10} fill={PAL.paper} transform="rotate(-12 0 -163)" />
              <path d="M -10 -176 L -10 -150 M 10 -178 L 10 -152" stroke="#d8cfc0" strokeWidth={3} transform="rotate(-12 0 -163)" />
            </g>
          )}
        </g>
      )}
    </ScanLab>
  );
};

// =====================================================================
// C. Cyberball
// =====================================================================
// Outstretched hands (arm 90°): Toon hand = shoulder + 112 along the arm; scale 0.75 for the two players, 0.95 for Maya.
const SPOT_HAND = [
  { x: PLAYER_SPOTS[0].x + 110, y: PLAYER_SPOTS[0].y - 190 },
  { x: PLAYER_SPOTS[1].x - 110, y: PLAYER_SPOTS[1].y - 190 },
  { x: PLAYER_SPOTS[2].x + 130, y: PLAYER_SPOTS[2].y - 240 },
];
type Throw = { readonly t: number; readonly from: number; readonly to: number };
const THROWS: Throw[] = (() => {
  const out: Throw[] = [];
  const cycle = [2, 1, 2, 0, 2, 1, 0, 2];
  let holder = 0;
  let k = 0;
  for (let t = T.toss; t < T.scans; t += 0.95) {
    let to: number;
    if (t < T.stop) {
      to = cycle[k++ % cycle.length];
      if (to === holder) to = (holder + 1) % 3;
    } else {
      to = holder === 0 ? 1 : 0;
    }
    out.push({ t, from: holder, to });
    holder = to;
  }
  return out;
})();
const ballAt = (now: number) => {
  let last: Throw | undefined;
  for (const th of THROWS) if (th.t <= now) last = th;
  if (!last) return { ...SPOT_HAND[0], toMaya: false };
  const k = Math.min(1, (now - last.t) / 0.75);
  const a = SPOT_HAND[last.from];
  const b = SPOT_HAND[last.to];
  return { x: lerp(a.x, b.x, k), y: lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * (last.t >= T.stop ? 95 : 120), toMaya: last.to === 2 && k < 1 };
};

const Game: React.FC<{ readonly now: number }> = ({ now }) => {
  const ball = ballAt(now);
  const left = now > T.stop;
  const reach = ball.toMaya || (!left && now > T.throwYou && now < T.throwYou + 1.4);
  const drop = ramp(now, T.stop, T.only + 0.8);
  const mayaArm = left ? lerp(90, 14, drop) : reach ? 90 : 40;
  return (
    <Cyberball>
      <Toon x={PLAYER_SPOTS[0].x} y={PLAYER_SPOTS[0].y} scale={0.75} body="shirt" color={PAL.blue} hair="short" hairColor="#2b1d14" facing={1} expression={left ? "grin" : "happy"} rightArm={90} leftArm={20} />
      <Toon x={PLAYER_SPOTS[1].x} y={PLAYER_SPOTS[1].y} scale={0.75} body="shirt" color={PAL.orange} hair="short" hairColor="#7a4a22" facing={-1} expression={left ? "grin" : "happy"} leftArm={90} rightArm={20} />
      <Maya x={PLAYER_SPOTS[2].x} y={PLAYER_SPOTS[2].y} scale={0.95} expression={now > T.stand ? "sad" : left ? "worried" : "happy"} leftArm={mayaArm} rightArm={mayaArm} />
      <circle cx={ball.x} cy={ball.y} r={24} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} />
    </Cyberball>
  );
};

// =====================================================================
// D. The park — Kipling Williams' frisbee
// =====================================================================
const S1 = { x: 1250, y: 905 };
const S2 = { x: 1560, y: 905 };
const W = { x: BENCH_SPOT.x, y: BENCH_SPOT.y };
type FThrow = { readonly t: number; readonly from: "s1" | "s2" | "w" | "feet"; readonly to: "s1" | "s2" | "w" | "feet" };
const FTHROWS: FThrow[] = (() => {
  const out: FThrow[] = [];
  let h: "s1" | "s2" = "s1";
  for (let t = T.origin - 0.3; t < T.frisbee - 0.6; t += 1.25) {
    const to: "s1" | "s2" = h === "s1" ? "s2" : "s1";
    out.push({ t, from: h, to });
    h = to;
  }
  out.push({ t: T.frisbee, from: h, to: "feet" });
  out.push({ t: T.threw, from: "feet", to: "s1" });
  out.push({ t: T.join - 0.4, from: "s1", to: "w" });
  out.push({ t: T.join + 0.6, from: "w", to: "s2" });
  out.push({ t: T.minute - 0.2, from: "s2", to: "w" });
  out.push({ t: T.minute + 0.8, from: "w", to: "s1" });
  h = "s1";
  for (let t = T.stopped; t < T.goodbye; t += 1.2) {
    const to: "s1" | "s2" = h === "s1" ? "s2" : "s1";
    out.push({ t, from: h, to });
    h = to;
  }
  return out;
})();

const Frisbee: React.FC<{ readonly now: number; readonly exitK: number }> = ({ now, exitK }) => {
  const pt = (k: "s1" | "s2" | "w" | "feet") => {
    if (k === "feet") return { x: W.x + 110, y: W.y - 10 };
    if (k === "w") return { x: W.x + 175, y: W.y - 215 };
    const s = k === "s1" ? S1 : S2;
    // strangers hold the left arm out at 60° toward Williams (scale 1.15): hand ≈ (-151, -225)
    return { x: s.x + exitK * 1100 - 151, y: s.y - 225 };
  };
  let last: FThrow | undefined;
  for (const th of FTHROWS) if (th.t <= now) last = th;
  if (!last) return null;
  const k = Math.min(1, (now - last.t) / 0.85);
  const a = pt(last.from);
  const b = pt(last.to);
  const x = lerp(a.x, b.x, k);
  // stranger↔stranger passes go high, over their heads; throws to/from Williams stay low
  const between = (last.from === "s1" || last.from === "s2") && (last.to === "s1" || last.to === "s2");
  const y = lerp(a.y, b.y, k) - Math.sin(k * Math.PI) * (between ? 280 : 120);
  return <ellipse cx={x} cy={y} rx={40} ry={11} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} transform={`rotate(${-8 + Math.sin(now * 9) * 4} ${x} ${y})`} />;
};

const ParkScene: React.FC<{ readonly now: number }> = ({ now }) => {
  const exitK = ease(ramp(now, T.goodbye, T.strangers + 1.2));
  const playing = now > T.join - 0.6 && now < T.stopped;
  const left = now > T.stopped;
  const tag = popAt(now, T.kipling);
  const rain = ramp(now, T.stung - 0.2, T.stung + 0.4) * (1 - ramp(now, T.became, T.became + 0.5));
  const f = now * 6;
  return (
    <Park>
      <Williams x={W.x} y={W.y} scale={1.2} sitting facing={1} expression={left ? (now > T.noReason ? "sad" : "worried") : playing ? "grin" : "happy"} rightArm={playing ? 90 : now > T.threw && now < T.threw + 0.8 ? 90 : 20} leftArm={20} />
      <NameTag x={W.x} y={W.y - 440} t="K. WILLIAMS" s={tag * (1 - ramp(now, T.stung - 0.4, T.stung))} />
      <Toon x={S1.x + exitK * 1100} y={S1.y} scale={1.15} body="shirt" color={PAL.orange} hair="short" hairColor="#3b2a20" facing={exitK > 0 ? 1 : -1} walkPhase={exitK > 0 && exitK < 1 ? f : undefined} expression="happy" leftArm={60} />
      <Toon x={S2.x + exitK * 1100} y={S2.y} scale={1.15} body="dress" color={PAL.sky} hair="bob" hairColor="#24170f" facing={exitK > 0 ? 1 : -1} walkPhase={exitK > 0 && exitK < 1 ? f + 1.5 : undefined} expression="happy" leftArm={60} />
      <Frisbee now={now} exitK={exitK} />
      {rain > 0.01 && (
        <g opacity={rain} transform={`translate(${W.x} ${W.y - 500 + Math.sin(now * 3) * 4})`}>
          <path d="M -70 20 Q -78 -10 -44 -12 Q -32 -42 0 -34 Q 30 -48 46 -18 Q 80 -18 72 20 Z" fill="#c9d3dc" stroke={PAL.ink} strokeWidth={2.2} />
          {[-36, 0, 36].map((dx, i) => (
            <path key={dx} d={`M ${dx} ${34 + ((now * 120 + i * 20) % 50)} l -4 14`} stroke={PAL.blue} strokeWidth={3} strokeLinecap="round" />
          ))}
        </g>
      )}
    </Park>
  );
};

// =====================================================================
// Body: blends between the four places, each with its own camera.
// =====================================================================
export const Body1: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // blend windows
  const toLab = ramp(now, T.y2003 - 0.15, T.y2003 + 0.45);
  const toGame = ramp(now, T.game - 0.15, T.game + 0.35);
  const backToLab = ramp(now, T.scans - 0.5, T.scans + 0.1);
  const toPark = ramp(now, T.origin - 0.5, T.origin + 0.1);
  const shrink = ease(ramp(now, T.became, T.became + 1.3));
  const studies = ramp(now, T.studies - 0.4, T.studies + 2.0);

  const showTurn = toLab < 1;
  const showLab1 = toLab > 0 && toGame < 1;
  const showGame = toGame > 0 && backToLab < 1;
  const showLab2 = backToLab > 0 && toPark < 1;
  const showPark = toPark > 0;

  return (
    <Stage04>
      {showTurn && (
        <g opacity={1 - toLab}>
          <Cam04
            now={now}
            keys={[
              [BODY1_START, 1.05, 990, 540],
              [T.mature, 1.0, 1080, 540],
              [T.weapons, 1.08, 1150, 540],
              [T.next, 1.0, 960, 540],
              [T.switches + 0.6, 1.0, 960, 520],
              [T.y2003 + 0.5, 2.6, 390, 380],
            ]}
          >
            <Turn now={now} />
          </Cam04>
        </g>
      )}
      {(showLab1 || showLab2) && (
        <g opacity={showLab1 ? toLab * (1 - toGame) : backToLab} transform={showLab2 ? `translate(${-1920 * ease(toPark)} 0)` : undefined}>
          <Cam04
            now={now}
            keys={
              showLab1
                ? [
                    [T.y2003 - 0.2, 1.6, 440, 590],
                    [T.ucla + 0.3, 1.0, 960, 540],
                    [T.slid, 1.08, 1000, 560],
                    [T.game - 0.4, 1.1, 1300, 470],
                    [T.game + 0.35, 4.2, 1460, 450],
                  ]
                : [
                    [T.scans - 0.5, 3.4, 1460, 450],
                    [T.scans + 1.0, 1.35, 1300, 550],
                    [T.channel - 0.3, 1.32, 1250, 550],
                    [T.channel + 0.6, 1.18, 880, 495],
                    [T.someone + 0.3, 1.12, 960, 520],
                    [T.bleeding + 0.6, 1.0, 960, 540],
                  ]
            }
          >
            <Lab now={now} />
          </Cam04>
        </g>
      )}
      {showGame && (
        <g opacity={toGame * (1 - backToLab)}>
          <Cam04
            now={now}
            keys={[
              [T.game - 0.15, 1.5, 960, 560],
              [T.throwYou, 1.0, 960, 540],
              [T.stop, 1.05, 960, 560],
              [T.stand, 1.2, 960, 650],
              [T.scans - 0.5, 1.45, 960, 600],
            ]}
          >
            <Game now={now} />
          </Cam04>
        </g>
      )}
      {showPark && (
        <g transform={`translate(${1920 * (1 - ease(toPark))} 0)`}>
          <rect width={1920} height={1080} fill={PAL.navy} opacity={shrink} />
          <g transform={`translate(${960 * (1 - lerp(1, 0.52, shrink)) - 160 * shrink} ${540 * (1 - lerp(1, 0.52, shrink))}) scale(${lerp(1, 0.52, shrink)})`}>
            <defs>
              <clipPath id="park-clip">
                <rect x={0} y={0} width={1920} height={1080} />
              </clipPath>
            </defs>
            <g clipPath="url(#park-clip)">
            <Cam04
              now={now}
              keys={[
                [T.origin, 1.0, 960, 540],
                [T.kipling, 1.08, 820, 560],
                [T.join, 1.0, 960, 540],
                [T.stung, 1.15, 640, 580],
                [T.became, 1.0, 960, 540],
              ]}
            >
              <ParkScene now={now} />
            </Cam04>
            </g>
            {shrink > 0 && (
              <g opacity={shrink}>
                <rect x={-40} y={-40} width={2000} height={1160} rx={70} fill="none" stroke={PAL.coral} strokeWidth={90} />
                <rect x={0} y={0} width={1920} height={1080} rx={30} fill="none" stroke={PAL.ink} strokeWidth={5} />
                <rect x={-85} y={-85} width={2090} height={1250} rx={100} fill="none" stroke={PAL.ink} strokeWidth={5} />
              </g>
            )}
          </g>
          {shrink > 0.6 && (
            <g transform="translate(-160 0)">
              <Card x={960} y={110} w={420} h={80} s={popAt(now, T.became + 0.9)}>
                <Txt y={13} t="CYBERBALL" size={40} />
              </Card>
            </g>
          )}
          {studies > 0 && (
            <g transform="translate(1620 900)">
              {Array.from({ length: Math.ceil(studies * 12) }, (_, i) => (
                <rect key={i} x={-110 + (i % 2) * 8} y={-i * 22 - 22} width={220} height={22} rx={4} fill={i % 2 ? PAL.paper : PAL.cream} stroke={PAL.ink} strokeWidth={2} />
              ))}
              <g opacity={ramp(now, T.studies + 0.6, T.studies + 1.0)}>
                <Txt y={-320} t="100+ STUDIES" size={46} c={PAL.paper} />
              </g>
            </g>
          )}
        </g>
      )}
    </Stage04>
  );
};

export const BODY1_SFX: SfxCue[] = [
  { at: BODY1_START + 0.2, name: "whoosh-soft" },
  { at: T.silent, name: "ding" },
  { at: T.mature, name: "pop-small" },
  { at: T.walk, name: "swipe" },
  { at: T.high, name: "pop" },
  { at: T.neuro, name: "click" },
  { at: T.opposite, name: "pop-small" },
  { at: T.weapons - 0.2, name: "swipe" },
  { at: T.next, name: "whoosh-soft" },
  { at: T.brain, name: "pop" },
  { at: T.match, name: "pop" },
  { at: T.switches, name: "click" },
  { at: T.y2003, name: "whoosh" },
  { at: T.ucla, name: "pop" },
  { at: T.head, name: "click" },
  { at: T.slid + 0.4, name: "whoosh-soft" },
  { at: T.game, name: "ding" },
  { at: T.game + 0.4, name: "whoosh" },
  ...THROWS.filter((_, i) => i % 2 === 0).map((th) => ({ at: th.t + 0.7, name: "pop-small" as const })),
  { at: T.stop, name: "click" },
  { at: T.scans - 0.5, name: "whoosh" },
  { at: T.litUp, name: "ding" },
  { at: T.bone, name: "pop" },
  { at: T.punch, name: "pop" },
  { at: T.channel, name: "pop" },
  { at: T.socket, name: "click" },
  { at: T.someone, name: "pop-small" },
  { at: T.wound, name: "swipe" },
  { at: T.origin - 0.45, name: "whoosh" },
  { at: T.kipling, name: "pop-small" },
  { at: T.frisbee, name: "swipe" },
  { at: T.threw, name: "swipe" },
  { at: T.join, name: "ding" },
  { at: T.minute + 0.8, name: "swipe" },
  { at: T.stopped, name: "click" },
  { at: T.goodbye, name: "whoosh-soft" },
  { at: T.stung, name: "pop-small" },
  { at: T.became, name: "whoosh" },
  { at: T.became + 0.9, name: "ding" },
  { at: T.studies, name: "pop" },
];
