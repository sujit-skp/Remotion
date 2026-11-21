// Story 09 · Ch 1 (cont.): "Siffre's cave was a way to find out" → "What happens when you take those away too?"
// (172.6 → 346.5 s; Part 2 renders 160.05 → 324.85, Part 3 opens with the end of this file). Script: script-beats.md Ch 1.
//  C  HEADROOM: the camp → HeadDive into Siffre's helmet → glide EYES → MASTER CLOCK (SCN ≈ 20,000 cells) → light from the
//     eyes nudges the clock; meal / alarm / hello ride in → Jürgen Aschoff · ZEITGEBER = TIME-GIVER → shutters down →
//     the readout drifts 24 h → 24.5 h; the days slide later and later
//  D  SEPTEMBER 14: EyeOut to the camp; the phone rings; HIS COUNT AUG 20 · REAL DATE SEPT 14 · 25 DAYS LOST; REAL ≈ 2
//     MONTHS vs FELT ≈ 1 MONTH; his notebook with a gap; BODY CLOCK kept going, FELT TIME fell behind
//  E  MEMORY BELT: HeadDive again; a normal day's colourful blocks (commute · talk · song · sunset) → grey, the same →
//     they merge into one small cube in the Brain's hands
//  F  SKIT 1 (cave backdrop): Ethan in a caving helmet, the Brain in its miner's helmet; speech bubbles, no mouths
//  G  CLOCK → "?"; Ethan on the sofa in a grey week (TUE? THU?); lamp · phone · walls drop into a dark box "?"
// Facts: review.md (SCN ≈ 20,000 cells; Aschoff; ≈ 24.5 h days; Sept 14 vs Aug 20). No invented numbers on screen.
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CAMP_CAM, CAMP_SIFFRE, CH1_A_END, CaveWorld, SIFFRE_SCALE, TimeBar } from "../part1/ch1";
import { Chip, NameTagPop, Speech, Svg, ThoughtCloud } from "../lib/bits";
import { Brain, BrainGear, Ethan, PAL, Siffre } from "../lib/cast";
import { HostLive } from "../lib/host";
import { CAVE, FEET, HEAD, HEAD_W, HeadRoom, O, SkitSet } from "../lib/places";
import { EyeOut, HeadDive } from "../lib/transitions";
import { EraBadge, HandCaption, Txt } from "../lib/ui";
import { CamKey, SafeShot } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH1_A_END;
const T = {
  toSee: at("To see why", A0),
  deep: at("Deep in your brain", A0),
  cells: at("twenty thousand cells", A0),
  scn: at("suprachiasmatic nucleus", A0),
  scnEnd: endOf("suprachiasmatic nucleus", A0),
  master: at("It's your master clock", A0),
  morning: at("Every morning, light", A0),
  nudges: at("nudges that clock", A0),
  other: at("So do other things", A0),
  meals: at("Meals", A0),
  alarms: at("Alarms", A0),
  people: at("Other people saying", A0),
  aschoff: at("Jürgen Aschoff", A0),
  zeit: at("Zeitgebers", A0),
  taken: at("Siffre had taken every", A0),
  without: at("Without them, his clock", A0),
  drifted: at("It drifted", A0),
  days: at("his days ran about", A0),
  half: at("Half an hour a day", A0),
  adds: at("it adds up", A0),
  sept: at("Then, on September fourteenth", A0),
  rang: at("the phone rang", A0),
  calling: at("the team was calling him", A0),
  over: at("the experiment was over", A0),
  stunned: at("Siffre was stunned", A0),
  aug: at("August twentieth", A0),
  months: at("About two months underground", A0),
  remember: at("And remember, this wasn't", A0),
  scientist: at("Siffre was a scientist", A0),
  writing: at("writing everything down", A0),
  lost: at("lost a month without", A0),
  strange: at("Here's the strange part", A0),
  body: at("His body had kept counting", A0),
  sense: at("It was his sense of time", A0),
  why: at("Why Because", A0),
  memories: at("It uses memories", A0),
  normal: at("A normal day leaves", A0),
  commute: at("The commute", A0),
  conversation: at("A conversation", A0),
  song: at("A song on the radio", A0),
  sunset: at("A sunset", A0),
  same: at("every hour looks the same", A0),
  walls: at("Same walls", A0),
  silenceEnd: endOf("Same silence", A0),
  blur: at("they blur together", A0),
  shorter: at("feel shorter than they were", A0),
  takeAway: at("Take away light and people", A0),
  guess: at("has to guess", A0),
  tiny: at("You've probably felt", A0),
  grey: at("A long, grey week", A0),
  tue: at("if it's Tuesday or Thursday", A0),
  still: at("But Siffre still had", A0),
  lamp: at("a lamp", A0),
  aPhone: at("a phone", A0),
  wallsTouch: at("walls to touch", A0),
  whatHappens: at("What happens when you take", A0),
  next: at("In the early 1950s", A0),
};
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const SKIT = VO.skits.find((k) => k.skit === 1)!;
const SKIT_LINES = VO.skitLines.filter((l) => l.start >= SKIT.start - 0.01 && l.end <= SKIT.end + 0.01);

export const CH1_END = T.next - 0.3;
const B = {
  call: T.sept - 0.4, // HeadRoom → EyeOut → the camp, phone ringing
  mem: T.why - 0.3, // camp → HeadDive → memory belt
  skit: SKIT.start - 0.25,
  close: SKIT.end + 0.2,
};
const DIVE1 = { at: T.toSee + 0.4, dur: 1.2 };
const EYE_OUT = { at: B.call, dur: 1.1 };
const DIVE2 = { at: T.why + 0.15, dur: 1.1 };

const camScreen = (x: number, y: number) => ({ x: x - CAMP_CAM.fx + 960, y: y - CAMP_CAM.fy + 540 });
const CAMP_KEYS: readonly CamKey[] = [[0, 1, CAMP_CAM.fx, CAMP_CAM.fy]];
/** Siffre's head as a screen circle at the camp (incl. the helmet), for the HeadDives. */
const siffreHead = (x: number) => {
  const c = camScreen(x, CAVE.floor + SIFFRE_SCALE * -318);
  return { x: c.x, y: c.y, r: 44 * SIFFRE_SCALE + 18 };
};

// ================================================================ C · the head room: the master clock
const HR_KEYS: readonly CamKey[] = [
  [DIVE1.at, 1, 960, 540],
  [T.deep, 1, 960, 540],
  [T.scn, 1, 1300, 540],
  [T.without, 1, 1300, 540],
  [T.drifted, 1.18, 1300, 560],
];
const EYE_R = { x: HEAD.eyes + 190, y: 330 }; // the right eye window
const CLOCK = { x: HEAD.clock, y: HEAD.clockY };
/** A cue icon riding the light beam from the eye to the clock, then parking left of it. */
const BeamIcon: React.FC<{ readonly now: number; readonly at: number; readonly parkY: number; readonly kind: "bowl" | "alarm" | "hand"; readonly out: number }> = ({ now, at: t, parkY, kind, out }) => {
  const k = smooth(clamp01((now - t) / 0.8));
  if (k <= 0) return null;
  const x = lerp(EYE_R.x, CLOCK.x - 250, k);
  const y = lerp(EYE_R.y, parkY, k) - Math.sin(k * Math.PI) * 60;
  return (
    <g transform={`translate(${x} ${y})`} opacity={out} {...O}>
      <circle cx={0} cy={0} r={46} fill={PAL.paper} strokeWidth={3} />
      {kind === "bowl" && <path d="M -26 -4 L 26 -4 Q 24 24 0 26 Q -24 24 -26 -4 Z" fill="#c98a4b" />}
      {kind === "alarm" && (
        <g>
          <circle cx={0} cy={4} r={24} fill={PAL.coral} />
          <circle cx={0} cy={4} r={16} fill={PAL.paper} />
          <path d="M 0 4 L 0 -6 M 0 4 L 8 8" fill="none" strokeWidth={3} />
          <circle cx={-18} cy={-20} r={7} fill={PAL.coral} />
          <circle cx={18} cy={-20} r={7} fill={PAL.coral} />
        </g>
      )}
      {kind === "hand" && <path d="M -14 26 L -14 -6 L -20 -22 L -12 -24 L -6 -8 L -6 -30 L 2 -30 L 2 -10 L 6 -28 L 14 -26 L 10 -6 L 18 -18 L 24 -12 L 14 10 L 12 26 Z" fill="#f6d6c0" />}
    </g>
  );
};
const HeadClockView: React.FC<{ readonly now: number }> = ({ now }) => {
  const frame = useCurrentFrame();
  const shut = smooth(ramp(now, T.taken + 0.2, T.taken + 1.0));
  const beam = smooth(ramp(now, T.morning, T.morning + 0.6)) * (1 - shut);
  const iconsOut = 1 - shut;
  const polish = now > T.master && now < T.morning;
  return (
    <SafeShot now={now} keys={HR_KEYS} worldW={HEAD_W}>
      <HeadRoom hours={now >= T.drifted ? "24.5 h" : "24 h"} light={1 - shut}>
        {/* round shutters close over both eye windows */}
        {shut > 0 &&
          [HEAD.eyes - 190, HEAD.eyes + 190].map((ex) => (
            <g key={ex}>
              <defs>
                <clipPath id={`eye-shut-${ex}`}>
                  <circle cx={ex} cy={330} r={128} />
                </clipPath>
              </defs>
              <rect x={ex - 128} y={202} width={256} height={256 * shut} fill="#5c6672" clipPath={`url(#eye-shut-${ex})`} stroke="none" />
              <path d={`M ${ex - 128} ${202 + 256 * shut} L ${ex + 128} ${202 + 256 * shut}`} stroke={INK} strokeWidth={3} clipPath={`url(#eye-shut-${ex})`} />
            </g>
          ))}
        {beam > 0 && <path d={`M ${EYE_R.x} ${EYE_R.y - 60} L ${CLOCK.x - 120} ${CLOCK.y - 150} L ${CLOCK.x - 120} ${CLOCK.y + 150} L ${EYE_R.x} ${EYE_R.y + 60} Z`} fill="#ffe58a" opacity={0.35 * beam} stroke="none" />}
        {beam > 0 && now < T.other && (
          // the hands snap to 7:00 as the light lands
          <g opacity={beam}>
            <circle cx={CLOCK.x} cy={CLOCK.y} r={150} fill="#fff7d6" opacity={0.6} stroke="none" />
            <path d={`M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x} ${CLOCK.y - 120}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
            <path d={`M ${CLOCK.x} ${CLOCK.y} L ${CLOCK.x - 70} ${CLOCK.y + 40}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        <BeamIcon now={now} at={T.meals} parkY={240} kind="bowl" out={iconsOut} />
        <BeamIcon now={now} at={T.alarms} parkY={380} kind="alarm" out={iconsOut} />
        <BeamIcon now={now} at={T.people} parkY={520} kind="hand" out={iconsOut} />
        <Brain x={1660} y={FEET} scale={1.0} mood={now > T.taken ? "worried" : "happy"} leftArm={20} rightArm={polish ? 110 + 20 * Math.sin(frame / 3) : 30} />
        <HostLive now={now} x={HEAD.eyes + 350} y={FEET} scale={0.64} mood={now > T.taken ? "worried" : "happy"} />
      </HeadRoom>
    </SafeShot>
  );
};
/** "Half an hour a day… it adds up": a paper panel of day bars, each starting a little later. */
const DriftPanel: React.FC<{ readonly now: number }> = ({ now }) => {
  const p = popAt(now, T.half);
  if (p <= 0.01) return null;
  const rows = 6;
  return (
    <g transform={`translate(1560 250) scale(${0.72 * Math.min(1.06, p)}) translate(-960 -210)`} opacity={Math.min(1, p * 1.5)}>
      <rect x={560} y={60} width={800} height={300} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d={`M 640 320 L 1280 320`} stroke={INK} strokeWidth={3} />
      <path d={`M 640 300 L 640 340 M 1280 300 L 1280 340`} stroke={INK} strokeWidth={3} />
      <Txt x={640} y={352} t="0 h" size={20} />
      <Txt x={1280} y={352} t="24 h" size={20} />
      {Array.from({ length: rows }, (_, k) => {
        const show = ramp(now, T.half + 0.3 + k * 0.55, T.half + 0.6 + k * 0.55);
        const off = k * 26 * smooth(ramp(now, T.adds, T.adds + 1.2));
        return show > 0 ? <rect key={k} x={660 + off} y={84 + k * 36} width={520} height={26} rx={8} fill={[PAL.sky, PAL.mustard, PAL.coral, PAL.sage, PAL.lavender, PAL.orange][k]} {...O} opacity={show} /> : null;
      })}
    </g>
  );
};
const HeadScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const head = siffreHead(CAMP_SIFFRE.x);
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive
          now={now}
          start={DIVE1.at}
          dur={DIVE1.dur}
          head={head}
          outside={<CaveWorld now={now} keys={CAMP_KEYS} siffre={<Siffre x={CAMP_SIFFRE.x} y={CAVE.floor} scale={SIFFRE_SCALE} expression="neutral" leftArm={14} rightArm={50} />} hostMood="thinking" />}
          inside={<HeadClockView now={now} />}
        />
        <EraBadge text="1962 · SCARASSON, FRANCE–ITALY" pop={1 - smooth(ramp(now, DIVE1.at, DIVE1.at + 0.4))} />
        <Chip x={700} y={820} t="SCN · ≈ 20,000 CELLS" p={popAt(now, T.cells) * (1 - smooth(ramp(now, T.morning - 0.4, T.morning)))} size={34} />
        <HandCaption now={now} text="suprachiasmatic nucleus" start={T.scn} end={T.scnEnd} hide={T.morning} x={960} y={92} size={56} light={false} />
        <g opacity={1 - smooth(ramp(now, T.taken - 0.2, T.taken + 0.2))}>
          <NameTagPop now={now} at={T.aschoff} x={1560} y={210} name="Jürgen Aschoff" sub="German scientist" />
          <Chip x={1560} y={330} t="ZEITGEBER = TIME-GIVER" p={popAt(now, T.zeit)} size={32} color={PAL.paper} fill={PAL.teal} />
        </g>
        <Chip x={960} y={985} t="DAYS ≈ 24.5 HOURS" p={popAt(now, T.days) * (1 - smooth(ramp(now, T.half - 0.3, T.half)))} size={36} color={PAL.paper} fill={PAL.orange} />
        <g opacity={1 - smooth(ramp(now, B.call - 0.5, B.call - 0.1))}>
          <DriftPanel now={now} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · September 14
const PHONE = camScreen(CAVE.table + 70, CAVE.floor - 200);
const WALK = { t0: T.rang + 0.3, t1: T.calling + 0.6, x0: CAMP_SIFFRE.x, x1: CAVE.table - 180 };
const siffreCallX = (now: number) => lerp(WALK.x0, WALK.x1, smooth(clamp01((now - WALK.t0) / (WALK.t1 - WALK.t0))));
/** A paper calendar page centred at (x, y). */
const CalPage: React.FC<{ readonly x: number; readonly y: number; readonly top: string; readonly date: string; readonly accent: string; readonly p: number }> = ({ x, y, top, date, accent, p }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p) * 0.85})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-150} y={-110} width={300} height={220} rx={18} fill={PAL.paper} {...O} strokeWidth={3} />
      <path d="M -150 -50 L -150 -92 Q -150 -110 -132 -110 L 132 -110 Q 150 -110 150 -92 L 150 -50 Z" fill={accent} {...O} strokeWidth={3} />
      <Txt x={0} y={-66} t={top} size={28} color={PAL.paper} />
      <Txt x={0} y={42} t={date} size={64} color={PAL.navy} />
    </g>
  ) : null;
/** Siffre's notebook: neat lines, then a big gap with a "?" (screen space, centre x, y). */
const Notebook: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly p: number }> = ({ now, x, y, p }) => {
  if (p <= 0.01) return null;
  const lines = Math.round(10 * clamp01((now - T.writing) / 1.6));
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <rect x={-230} y={-160} width={460} height={320} rx={10} fill="#fffbea" strokeWidth={3} />
      <path d="M 0 -160 L 0 160" strokeWidth={3} />
      {Array.from({ length: 5 }, (_, k) => (k < lines ? <path key={k} d={`M -200 ${-120 + k * 30} L ${-40 - (k % 2) * 30} ${-120 + k * 30}`} stroke="#5c6672" strokeWidth={4} /> : null))}
      {Array.from({ length: 5 }, (_, k) => (k + 5 < lines ? <path key={k} d={`M 30 ${-120 + k * 30} L ${200 - (k % 3) * 25} ${-120 + k * 30}`} stroke="#5c6672" strokeWidth={4} /> : null))}
      {now > T.lost && (
        <g>
          <rect x={-200} y={40} width={400} height={100} rx={12} fill="none" stroke={PAL.coral} strokeWidth={4} strokeDasharray="12 10" />
          <Txt x={0} y={110} t="?" size={72} color={PAL.coral} />
        </g>
      )}
    </g>
  );
};
/** A clock dial whose hand turns at `speed` turns per second (screen space). */
const Dial: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly p: number; readonly speed: number; readonly label: string; readonly c: string }> = ({ now, x, y, p, speed, label, c }) => {
  if (p <= 0.01) return null;
  const a = now * speed * 2 * Math.PI;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <circle cx={0} cy={0} r={96} fill={PAL.paper} strokeWidth={4} />
      <circle cx={0} cy={0} r={96} fill="none" stroke={c} strokeWidth={10} opacity={0.6} />
      <path d={`M 0 0 L ${Math.sin(a) * 70} ${-Math.cos(a) * 70}`} strokeWidth={7} />
      <circle cx={0} cy={0} r={8} fill={INK} />
      <rect x={-110} y={110} width={220} height={52} rx={12} fill={c} />
      <Txt x={0} y={146} t={label} size={28} color={PAL.paper} />
    </g>
  );
};
const CallScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const sx = siffreCallX(now);
  const ringing = now > T.rang && now < T.calling + 0.6;
  const talking = now > T.calling + 0.6;
  const calsOut = 1 - smooth(ramp(now, T.months - 0.3, T.months + 0.1));
  const barsOut = 1 - smooth(ramp(now, T.remember - 0.3, T.remember + 0.1));
  const bookOut = 1 - smooth(ramp(now, T.strange - 0.3, T.strange + 0.1));
  const camp = (
    <CaveWorld
      now={now}
      keys={CAMP_KEYS}
      hostMood={now > T.stunned ? "surprised" : "thinking"}
      siffre={<Siffre x={sx} y={CAVE.floor} scale={SIFFRE_SCALE} expression={now > T.stunned ? "shock" : "neutral"} leftArm={14} rightArm={talking ? 150 : 14} rightItem={talking ? <rect x={-40} y={-30} width={24} height={66} rx={10} fill={PAL.woodDark} {...O} transform="rotate(-15)" /> : undefined} walkPhase={now > WALK.t0 && now < WALK.t1 ? (now - WALK.t0) * 9 : undefined} />}
    >
      {talking && (
        // the cord from the handset in his hand (rightItem below) down to the camp phone
        <path d={`M ${sx + SIFFRE_SCALE * 62} ${CAVE.floor - SIFFRE_SCALE * 300} Q ${(sx + CAVE.table + 70) / 2} ${CAVE.floor - 120} ${CAVE.table + 70} ${CAVE.floor - 215}`} fill="none" stroke={INK} strokeWidth={3} />
      )}
      {ringing && (
        <g transform={`translate(${CAVE.table + 70} ${CAVE.floor - 230}) rotate(${Math.sin(frame * 1.6) * 6})`}>
          {[0, 1].map((k) => (
            <path key={k} d={`M ${-60 - k * 26} -30 Q ${-80 - k * 26} 0 ${-60 - k * 26} 30 M ${60 + k * 26} -30 Q ${80 + k * 26} 0 ${60 + k * 26} 30`} fill="none" stroke={PAL.coral} strokeWidth={6} strokeLinecap="round" opacity={frame % 10 < 6 ? 1 : 0.3} />
          ))}
        </g>
      )}
    </CaveWorld>
  );
  const head = {
    x: (EYE_R.x - 1300) * 1.18 + 960,
    y: (EYE_R.y - 560) * 1.18 + 540,
    r: 128 * 1.18,
  };
  return (
    <AbsoluteFill>
      <Svg>
        <EyeOut now={now} start={EYE_OUT.at} dur={EYE_OUT.dur} eye={head} inside={<HeadClockView now={now} />} outside={camp} />
        <EraBadge text="SEPTEMBER 14, 1962" pop={smooth(ramp(now, T.sept + 0.2, T.sept + 0.6))} />
        <Chip x={PHONE.x} y={PHONE.y - 230} t="RING RING" p={popAt(now, T.rang) * (1 - smooth(ramp(now, T.over - 0.3, T.over)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1260} y={200} t="EXPERIMENT OVER" p={popAt(now, T.over + 0.4) * (1 - smooth(ramp(now, T.stunned + 0.6, T.stunned + 1.0)))} size={40} />
        <g opacity={calsOut}>
          <CalPage x={430} y={230} top="HIS COUNT" date="AUG 20" accent={PAL.orange} p={popAt(now, T.aug)} />
          <CalPage x={800} y={230} top="REAL DATE" date="SEPT 14" accent={PAL.blue} p={popAt(now, T.aug + 0.6)} />
          <Chip x={1210} y={230} t="25 DAYS LOST" p={popAt(now, T.aug + 1.2)} size={38} color={PAL.paper} fill={PAL.coral} />
        </g>
        <g opacity={barsOut}>
          <TimeBar x={300} y={170} w={900} p={ramp(now, T.months, T.months + 0.9)} label="REAL: ≈ 2 MONTHS" c={PAL.blue} />
          <TimeBar x={300} y={270} w={520} p={ramp(now, T.months + 1.4, T.months + 2.1)} label="FELT: ≈ 1 MONTH" c={PAL.orange} />
        </g>
        <g opacity={bookOut}>
          <Chip x={1180} y={120} t="A SCIENTIST · WRITING IT ALL DOWN" p={popAt(now, T.scientist)} size={30} />
          <Notebook now={now} x={560} y={330} p={popAt(now, T.writing - 0.3)} />
        </g>
        <g opacity={1 - smooth(ramp(now, B.mem - 0.3, B.mem + 0.1))}>
          <Dial now={now} x={420} y={250} p={popAt(now, T.body)} speed={0.5} label="BODY CLOCK" c={PAL.blue} />
          <Dial now={now} x={780} y={250} p={popAt(now, T.sense)} speed={0.16} label="FELT TIME" c={PAL.orange} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · the memory belt
const MEM_KEYS: readonly CamKey[] = [
  [DIVE2.at, 1, HEAD.belt, 540],
  [T.blur, 1, HEAD.belt, 540],
  [T.shorter, 1.1, HEAD.belt - 60, 580],
];
const BELT_RATE = 0.7; // blocks per second along the belt (stops when the days go grey)
const beltAt = (now: number) => (Math.min(now, T.same) - DIVE2.at) * BELT_RATE;
/** World x of HeadRoom's belt block k (same formula as places.tsx). */
const blockX = (k: number, belt: number) => HEAD.belt - 380 + ((((k * 170 + belt * 170) % 850) + 850) % 850);
const BlockIcon: React.FC<{ readonly k: number }> = ({ k }) => {
  if (k === 0)
    return (
      <g {...O}>
        <rect x={-24} y={-14} width={48} height={26} rx={6} fill={PAL.mustard} />
        <circle cx={-12} cy={14} r={5} fill={INK} />
        <circle cx={12} cy={14} r={5} fill={INK} />
      </g>
    );
  if (k === 1) return <path d="M -22 -14 L 22 -14 Q 26 -14 26 -10 L 26 6 Q 26 10 22 10 L -4 10 L -14 20 L -12 10 L -22 10 Q -26 10 -26 6 L -26 -10 Q -26 -14 -22 -14 Z" fill={PAL.paper} {...O} />;
  if (k === 2) return <path d="M -6 14 A 8 7 0 1 1 -6 13 L -6 -16 L 16 -20 L 16 8 A 8 7 0 1 1 16 7" fill={INK} stroke={INK} strokeWidth={3} />;
  return (
    <g {...O}>
      <path d="M -20 8 A 20 20 0 0 1 20 8 Z" fill={PAL.orange} />
      <path d="M -26 10 L 26 10" />
    </g>
  );
};
const ICON_AT = [T.commute, T.conversation, T.song, T.sunset];
const MemoryView: React.FC<{ readonly now: number }> = ({ now }) => {
  const belt = beltAt(now);
  const grey = smooth(ramp(now, T.same, T.same + 0.9));
  const merge = smooth(ramp(now, T.blur, T.blur + 1.2));
  const brainHand = { x: 1840, y: 640 };
  return (
    <SafeShot now={now} keys={MEM_KEYS} worldW={HEAD_W}>
      <HeadRoom belt={belt}>
        {/* icons + the grey wash ride on top of the set's own belt blocks */}
        {Array.from({ length: 5 }, (_, k) => {
          const bx = blockX(k, belt);
          if (bx >= HEAD.belt + 400) return null;
          const mx = lerp(bx + 40, brainHand.x, merge);
          const my = lerp(665, brainHand.y, merge);
          return (
            <g key={k}>
              {merge > 0 && <rect x={bx - 4} y={624} width={88} height={80} fill="#f6d6e0" stroke="none" />}
              {merge > 0 ? (
                <rect x={mx - 40 * (1 - merge * 0.4)} y={my - 35 * (1 - merge * 0.4)} width={80 * (1 - merge * 0.4)} height={70 * (1 - merge * 0.4)} rx={8} fill="#a7adb5" {...O} opacity={1 - merge * 0.6} />
              ) : (
                <g>
                  {grey > 0 && <rect x={bx} y={630} width={80} height={70} rx={8} fill="#a7adb5" {...O} opacity={grey} />}
                  {k < 4 && now > ICON_AT[k] && <g transform={`translate(${bx + 40} 665)`} opacity={(1 - grey) * smooth(ramp(now, ICON_AT[k], ICON_AT[k] + 0.3))}>
                    <BlockIcon k={k} />
                  </g>}
                </g>
              )}
            </g>
          );
        })}
        {merge > 0.6 && (
          <g opacity={smooth(ramp(merge, 0.6, 1))} {...O}>
            <rect x={brainHand.x - 52} y={brainHand.y - 46} width={104} height={92} rx={10} fill="#a7adb5" strokeWidth={3} />
          </g>
        )}
        <Brain x={1840} y={FEET} scale={1.0} mood={now > T.same ? "worried" : "happy"} leftArm={merge > 0.5 ? 100 : 25} rightArm={merge > 0.5 ? 100 : 25} />
        <HostLive now={now} x={2600} y={FEET} scale={0.62} mood={now > T.same ? "thinking" : "happy"} />
      </HeadRoom>
    </SafeShot>
  );
};
const MemoryScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sx = CAVE.table - 180;
  return (
    <AbsoluteFill>
      <Svg>
        <HeadDive
          now={now}
          start={DIVE2.at}
          dur={DIVE2.dur}
          head={siffreHead(sx)}
          outside={<CaveWorld now={now} keys={CAMP_KEYS} siffre={<Siffre x={sx} y={CAVE.floor} scale={SIFFRE_SCALE} expression="worried" leftArm={14} rightArm={14} />} hostMood="thinking" />}
          inside={<MemoryView now={now} />}
        />
        <Chip x={960} y={160} t="YOUR BRAIN TIMES LIFE WITH MEMORIES" p={popAt(now, T.memories) * (1 - smooth(ramp(now, T.normal + 0.6, T.normal + 1.0)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <HandCaption now={now} text="Same walls. Same lamp. Same silence." start={T.walls} end={T.silenceEnd} hide={T.blur + 0.2} x={960} y={150} size={56} light={false} />
        <Chip x={1080} y={430} t="WEEKS 1–8" p={popAt(now, T.shorter) * (1 - smooth(ramp(now, B.skit - 0.3, B.skit)))} size={36} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · Skit 1
const SK = { ethan: 520, brain: 1300 };
/** Splits a skit line into up to three bubble lines of about `max` characters. */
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
const SkitScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const s = 1.4;
  const ethanHead = { x: SK.ethan, y: FEET + s * -318 };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="cave">
            <Ethan x={SK.ethan} y={FEET} scale={s} facing={1} expression={now > (SKIT_LINES[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={14} rightArm={now > (SKIT_LINES[2]?.start ?? 0) ? 60 : 14} />
            {/* a caving helmet with a lamp, like Siffre's */}
            <g transform={`translate(${ethanHead.x} ${ethanHead.y}) scale(${s})`} {...O} strokeWidth={2.2 / s}>
              <path d="M -50 -4 Q -50 -70 0 -70 Q 50 -70 50 -4 Z" fill="#f2d14b" />
              <path d="M -56 -4 L 56 -4" strokeWidth={6 / s} />
              <rect x={12} y={-62} width={18} height={14} rx={4} fill="#c9c9c9" />
              <circle cx={21} cy={-55} r={5} fill="#fff4c2" stroke="none" />
            </g>
            <Brain x={SK.brain} y={FEET} scale={1.2} mood={now > (SKIT_LINES[3]?.start ?? 0) ? "happy" : "neutral"} leftArm={25} rightArm={now > (SKIT_LINES[1]?.start ?? 0) ? 110 : 25} />
            <BrainGear x={SK.brain} y={FEET} scale={1.2} kit="miner" />
            <HostLive now={now} x={1720} y={FEET} scale={0.6} mood={now > (SKIT_LINES[3]?.start ?? 0) ? "wink" : "surprised"} mute />
          </SkitSet>
        </g>
        {SKIT_LINES.map((l, i) => {
          const isE = l.speaker === "ETHAN";
          const next = SKIT_LINES[i + 1]?.start ?? l.end + 0.6;
          const p = popAt(now, l.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 760 : 1180} y={190} lines={wrap(l.text)} tx={isE ? SK.ethan + 30 : SK.brain - 20} ty={isE ? ethanHead.y - 110 : FEET - 330 * 1.2} p={p} size={32} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · the close of Chapter 1
const CloseScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const q = smooth(ramp(now, T.guess, T.guess + 0.6));
  const sofa = smooth(ramp(now, T.tiny - 0.2, T.tiny + 0.3));
  const box = smooth(ramp(now, T.whatHappens, T.whatHappens + 0.7));
  const items = [
    { at: T.lamp, x: 640, kind: "lamp" },
    { at: T.aPhone, x: 960, kind: "phone" },
    { at: T.wallsTouch, x: 1280, kind: "wall" },
  ] as const;
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.close, B.close + 0.35))}>
          {/* clock → "?" */}
          <g opacity={1 - sofa}>
            <g transform={`translate(760 470) scale(${popAt(now, B.close + 0.1)})`} {...O}>
              <circle cx={0} cy={0} r={200} fill={PAL.paper} strokeWidth={5} />
              <g opacity={1 - q}>
                {Array.from({ length: 12 }, (_, k) => (
                  <circle key={k} cx={Math.sin((k / 12) * 2 * Math.PI) * 170} cy={-Math.cos((k / 12) * 2 * Math.PI) * 170} r={7} fill={INK} stroke="none" />
                ))}
                <path d={`M 0 0 L ${Math.sin(frame / 20) * 120} ${-Math.cos(frame / 20) * 120} M 0 0 L 70 40`} strokeWidth={8} fill="none" />
              </g>
              <g opacity={q}>
                <Txt x={0} y={70} t="?" size={220} color={PAL.coral} />
              </g>
            </g>
            <Chip x={760} y={760} t="TIME = A GUESS" p={popAt(now, T.guess + 0.3)} size={40} />
          </g>
          {/* a long grey week on the sofa */}
          {sofa > 0 && (
            <g opacity={sofa * (1 - box * 0.7)}>
              <rect x={-20} y={FEET} width={1960} height={200} fill="#d8cfbd" {...O} />
              <g {...O}>
                <rect x={170} y={170} width={300} height={300} rx={10} fill={PAL.paper} strokeWidth={4} />
                <rect x={190} y={190} width={260} height={260} fill="#c9d6e3" />
                {Array.from({ length: 14 }, (_, k) => (
                  <circle key={k} cx={200 + ((k * 73 + frame * 1.2) % 240)} cy={200 + ((k * 41 + frame * (1.4 + (k % 3) * 0.3)) % 240)} r={5} fill="#fff" stroke="none" />
                ))}
                <path d="M 320 190 L 320 450 M 190 320 L 450 320" strokeWidth={4} />
              </g>
              <g {...O}>
                <rect x={1360} y={150} width={330} height={300} rx={10} fill={PAL.paper} strokeWidth={3} />
                <rect x={1360} y={150} width={330} height={56} rx={10} fill="#8d949c" />
                {Array.from({ length: 21 }, (_, k) => (
                  <rect key={k} x={1378 + (k % 7) * 44} y={222 + Math.floor(k / 7) * 72} width={36} height={60} rx={4} fill="#c9ced6" />
                ))}
              </g>
              <g {...O}>
                <rect x={620} y={FEET - 280} width={620} height={130} rx={30} fill="#7d8fb3" />
                <rect x={600} y={FEET - 170} width={660} height={120} rx={24} fill="#8fa0c2" />
                <rect x={560} y={FEET - 220} width={80} height={200} rx={30} fill="#7d8fb3" />
                <rect x={1220} y={FEET - 220} width={80} height={200} rx={30} fill="#7d8fb3" />
              </g>
              <Ethan x={900} y={FEET - 110} scale={1.25} outfit="pajamas" sitting expression="worried" leftArm={20} rightArm={20} />
              <path d={`M 730 ${FEET - 190} Q 900 ${FEET - 270} 1090 ${FEET - 190} L 1110 ${FEET - 60} L 710 ${FEET - 60} Z`} fill="#e9a3b8" {...O} />
              <ThoughtCloud x={1180} y={360} from={{ x: 960, y: FEET - 110 - 1.25 * 250 }} p={popAt(now, T.tue) * (1 - smooth(ramp(now, T.still - 0.3, T.still)))}>
                <Txt x={1180} y={378} t="TUE? THU?" size={40} color={PAL.navy} />
              </ThoughtCloud>
              <Chip x={960} y={985} t="A LONG, GREY WEEK" p={popAt(now, T.grey)} size={34} />
            </g>
          )}
          {/* lamp · phone · walls, then the dark box */}
          {items.map((it, i) => {
            const p = popAt(now, it.at);
            if (p <= 0.01) return null;
            const fall = box;
            const x = lerp(it.x, 960, fall);
            const y = lerp(250, 560, fall);
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${Math.min(1.06, p) * (1 - fall * 0.6)})`} opacity={1 - smooth(ramp(fall, 0.7, 1))} {...O}>
                <circle cx={0} cy={0} r={80} fill={PAL.paper} strokeWidth={3} />
                {it.kind === "lamp" && (
                  <g>
                    <path d="M -28 -10 L 28 -10 L 18 -46 L -18 -46 Z" fill="#ffd166" />
                    <path d="M 0 -10 L 0 34 M -22 34 L 22 34" strokeWidth={5} />
                  </g>
                )}
                {it.kind === "phone" && (
                  <g>
                    <rect x={-36} y={-20} width={72} height={46} rx={8} fill={PAL.woodDark} />
                    <path d="M -40 -26 Q 0 -54 40 -26" fill="none" strokeWidth={10} />
                  </g>
                )}
                {it.kind === "wall" && (
                  <g>
                    {[[-40, -30], [0, -30], [-60, -4], [-20, -4], [20, -4], [-40, 22], [0, 22]].map(([bx, by], k) => (
                      <rect key={k} x={bx} y={by} width={40} height={26} fill="#d9a066" />
                    ))}
                  </g>
                )}
              </g>
            );
          })}
          {box > 0 && (
            <g transform={`translate(960 560) scale(${0.6 + 0.4 * box})`} opacity={box}>
              <rect x={-170} y={-170} width={340} height={340} rx={20} fill="#1d1f2b" {...O} strokeWidth={4} />
              <Txt x={0} y={64} t="?" size={200} color={PAL.paper} />
            </g>
          )}
          <HostLive now={now} x={1650} y={FEET} scale={0.64} mood={box > 0 ? "surprised" : "thinking"} opacity={1 - sofa * (1 - box)} />
        </g>
      </Svg>
    </AbsoluteFill>
  );
};

export const CH1B_SCENES: SceneDef[] = [
  { from: CH1_A_END, to: B.call, C: HeadScene },
  { from: B.call, to: B.mem, C: CallScene },
  { from: B.mem, to: B.skit, C: MemoryScene },
  { from: B.skit, to: B.close, C: SkitScene },
  { from: B.close, to: CH1_END, C: CloseScene },
];

export const CH1B_SFX: SfxCue[] = [
  { at: DIVE1.at, name: "whoosh" },
  { at: T.cells, name: "pop-small" },
  { at: T.scn, name: "marker" },
  { at: T.morning, name: "sparkle-twinkle" },
  { at: T.meals, name: "pop" },
  { at: T.alarms, name: "pop" },
  { at: T.people, name: "pop" },
  { at: T.aschoff, name: "pop-small" },
  { at: T.zeit, name: "click" },
  { at: T.taken + 0.2, name: "power-down", len: 1.2, gain: 0.12 },
  { at: T.drifted, name: "clock-tick", len: 2.2, gain: 0.8 },
  { at: T.days, name: "pop-small" },
  { at: T.half, name: "swipe" },
  { at: EYE_OUT.at, name: "whoosh-soft" },
  { at: T.rang, name: "phone-buzz", len: 2.4, gain: 0.7 },
  { at: T.over + 0.4, name: "pop" },
  { at: T.aug, name: "swipe" },
  { at: T.aug + 1.2, name: "ding" },
  { at: T.months, name: "swipe" },
  { at: T.writing - 0.3, name: "marker" },
  { at: T.lost, name: "click" },
  { at: T.body, name: "clock-tick", len: 2.4, gain: 0.8 },
  { at: DIVE2.at, name: "whoosh" },
  { at: T.commute, name: "pop-small" },
  { at: T.conversation, name: "pop-small" },
  { at: T.song, name: "pop-small" },
  { at: T.sunset, name: "pop-small" },
  { at: T.same, name: "power-down", len: 1.2, gain: 0.12 },
  { at: T.blur, name: "whoosh-soft" },
  { at: B.skit, name: "swipe" },
  ...SKIT_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B.close, name: "whoosh-soft" },
  { at: T.guess, name: "marker" },
  { at: T.tiny, name: "swipe" },
  { at: T.tue, name: "pop" },
  { at: T.lamp, name: "pop-small" },
  { at: T.aPhone, name: "pop-small" },
  { at: T.wallsTouch, name: "pop-small" },
  { at: T.whatHappens, name: "whoosh" },
];
