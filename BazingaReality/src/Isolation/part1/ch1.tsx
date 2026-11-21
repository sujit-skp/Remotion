// Story 09 · Part 1 after the hook: Ch 1 "Your clock" from "On July sixteenth, 1962" to "…a way to find out" (66.0 →
// 172.6 s; Part 1 itself ends at 160.05, Part 2 picks up the same scenes). Script: Stories/09 …/script-beats.md (Ch 1).
//  A  CAVE (tall 2400 × 2160 world, one SafeShot camera): the hook's surface shot → Siffre's real photo (CC BY-SA, 2009,
//     credited) → he walks to the shaft and climbs down to the glacier (≈ 130 m) → BELOW 0 °C · 98 % HUMIDITY → watch and
//     calendar float up the shaft, crossed out → the camera rides the phone wire up to the team: NO CALLS DOWN → back
//     down: woke · ate · sleep icons by the phone → the 1-to-120 count; HIS COUNT 2 MIN vs STOPWATCH 5 MIN.
//  B  1938 · MAMMOTH CAVE (paper board): Kleitman + Richardson name-tagged (no free photos), 32 DAYS, the 28-hour ring
//     (9 sleep · 10 work · 9 free), Richardson adjusted / Kleitman pulled back to 24 h, BUILT IN? · SET BY THE WORLD?
// Facts: review.md (Siffre: Cabinet 2008, Boston Globe 2024; Kleitman: Mammoth Cave 1938, 32 days, 28-h day).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { HOOK_END } from "../hook";
import { Chip, NameTagPop, Svg } from "../lib/bits";
import { DrGrey, PAL, Person, Siffre, Toon } from "../lib/cast";
import { HostLive } from "../lib/host";
import { CAVE, CAVE_H, CAVE_W, Cave, FEET, O } from "../lib/places";
import { EraBadge, HandCaption, PersonIntro, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = HOOK_END;
const T = {
  july: at("On July sixteenth", A0),
  siffre: at("Michel Siffre", A0),
  was23: at("He was twenty-three", A0),
  yearBefore: at("The year before", A0),
  metres: at("thirty metres", A0),
  decided: at("He decided to live", A0),
  alone: at("Alone", A0),
  darkEnd: endOf("In the dark", A0),
  freezing: at("below freezing", A0),
  humidity: at("Ninety-eight percent", A0),
  watch: at("no watch", A0),
  calendar: at("no calendar", A0),
  nothing: at("Nothing that could tell", A0),
  link: at("His only link", A0),
  rule: at("And the rule was strict", A0),
  never: at("never allowed to call", A0),
  instead: at("Siffre called them instead", A0),
  woke: at("When he woke up", A0),
  ate: at("When he ate", A0),
  sleep: at("just before he went to sleep", A0),
  each: at("Each time, he did", A0),
  counted: at("He counted from one", A0),
  countEnd: endOf("one number per second", A0),
  thought: at("He thought that took", A0),
  stopwatch: at("the stopwatch said five", A0),
  stretch: at("started to stretch", A0),
  notFirst: at("Siffre wasn't the first", A0),
  kleitman: at("Nathaniel Kleitman", A0),
  richardson: at("Bruce Richardson", A0),
  days32: at("thirty-two days", A0),
  tried: at("They tried to live", A0),
  nine: at("Nine hours of sleep", A0),
  ten: at("ten of work", A0),
  free: at("nine of free time", A0),
  adjusted: at("more or less adjusted", A0),
  never2: at("Kleitman never really did", A0),
  pulling: at("kept pulling him back", A0),
  question: at("So the question was", A0),
  builtIn: at("built in", A0),
  world: at("does the world set it", A0),
  wayTo: at("Siffre's cave was a way", A0),
};
export const CH1_A_END = T.wayTo - 0.15; // the camp shot + HeadDive (part2/ch1b.tsx) starts here

// ================================================================ shared: the cave world (also used by part 2)
const S = CAVE.surface;
const F = CAVE.floor;
export const SIFFRE_SCALE = 1.05;
export const CAMP_SIFFRE = { x: CAVE.siffre, y: F };
/** Where the camera looks at the camp (Siffre left, tent middle, table + phone right). */
export const CAMP_CAM = { fx: 1440, fy: 1620 } as const;

/** Trump, on the surface or at the camp — whichever the camera is looking at (cross-fades during a tilt). */
export const CaveHost: React.FC<{ readonly now: number; readonly fy: number; readonly mood?: "happy" | "thinking" | "surprised" | "worried" | "wink"; readonly mute?: boolean }> = ({ now, fy, mood = "happy", mute }) => {
  const down = smooth(ramp(fy, 1000, 1150));
  return (
    <g>
      {down < 0.99 && <HostLive now={now} x={1640} y={S} scale={0.62} mood={mood} opacity={1 - down} mute={mute} />}
      {down > 0.01 && <HostLive now={now} x={CAVE.table + 230} y={F} scale={0.66} mood={mood} opacity={down} mute={mute} />}
    </g>
  );
};

// ================================================================ A · the cave
const CAVE_KEYS: readonly CamKey[] = [
  [A0, 1, 940, 540],
  [T.was23, 1, 1000, 540],
  [T.yearBefore, 1, 1120, 540],
  [T.yearBefore + 1.6, 1, 1260, 900],
  [T.decided - 0.1, 1, CAMP_CAM.fx, CAMP_CAM.fy],
  [T.link + 0.5, 1, CAMP_CAM.fx, CAMP_CAM.fy],
  [T.rule - 0.4, 1, 900, 540],
  [T.instead - 0.2, 1, 900, 540],
  [T.woke, 1, CAMP_CAM.fx, CAMP_CAM.fy],
];
const CLIMB = { enter0: A0 + 0.1, enter1: A0 + 2.4, walk0: T.was23 + 0.6, walk1: T.yearBefore - 0.1, down0: T.yearBefore + 0.1, down1: T.decided - 0.2, floor1: T.alone + 0.4 };
const SHAFT_X = CAVE.shaftX + 4;
/** Siffre's feet + pose at `now` (surface → shaft → down the rope → his camp spot). */
const siffreAt = (now: number) => {
  if (now < CLIMB.walk0) {
    // he walks out of the team's cabin to his spot
    const k = clamp01((now - CLIMB.enter0) / (CLIMB.enter1 - CLIMB.enter0));
    return { x: lerp(CAVE.cabin, 1080, smooth(k)), y: S, arms: 12, walk: k > 0 && k < 1 ? (now - CLIMB.enter0) * 9 : undefined };
  }
  if (now < CLIMB.walk1) {
    const k = clamp01((now - CLIMB.walk0) / (CLIMB.walk1 - CLIMB.walk0));
    return { x: lerp(1080, SHAFT_X - 40, smooth(k)), y: S, arms: 12, walk: k > 0 && k < 1 ? (now - CLIMB.walk0) * 9 : undefined };
  }
  if (now < CLIMB.down1) {
    const k = smooth(clamp01((now - CLIMB.down0) / (CLIMB.down1 - CLIMB.down0)));
    return { x: SHAFT_X, y: lerp(S + 30, F, k), arms: 165, walk: undefined };
  }
  const k = clamp01((now - CLIMB.down1) / (CLIMB.floor1 - CLIMB.down1));
  return { x: lerp(SHAFT_X, CAMP_SIFFRE.x, smooth(k)), y: F, arms: 12, walk: k > 0 && k < 1 ? (now - CLIMB.down1) * 9 : undefined };
};

/** A watch / calendar drifting up from Siffre's hands to the shaft, crossed out on "Nothing that could tell…". */
const Floater: React.FC<{ readonly now: number; readonly start: number; readonly kind: "watch" | "calendar"; readonly x0: number }> = ({ now, start, kind, x0 }) => {
  const k = clamp01((now - start) / 4.2);
  if (k <= 0 || k >= 1) return null;
  const x = lerp(x0, SHAFT_X, smooth(k));
  const y = lerp(F - 300, 1250, smooth(k));
  const cross = ramp(now, T.nothing, T.nothing + 0.35);
  return (
    <g transform={`translate(${x} ${y})`} opacity={1 - smooth(ramp(k, 0.8, 1))}>
      {kind === "watch" ? (
        <g {...O}>
          <rect x={-12} y={-56} width={24} height={112} rx={8} fill="#8d949c" />
          <circle cx={0} cy={0} r={34} fill={PAL.paper} strokeWidth={3} />
          <path d="M 0 0 L 0 -20 M 0 0 L 14 8" fill="none" strokeWidth={4} />
        </g>
      ) : (
        <g {...O}>
          <rect x={-46} y={-44} width={92} height={88} rx={8} fill={PAL.paper} strokeWidth={3} />
          <rect x={-46} y={-44} width={92} height={24} rx={8} fill={PAL.coral} />
          <Txt x={0} y={24} t="16" size={34} color={PAL.navy} />
        </g>
      )}
      {cross > 0 && <path d={`M -50 -50 L ${-50 + 100 * cross} ${-50 + 100 * cross}`} stroke={PAL.coral} strokeWidth={10} strokeLinecap="round" />}
    </g>
  );
};

/** The three "Siffre called when…" icons above the camp phone (screen space). */
const CallIcon: React.FC<{ readonly x: number; readonly y: number; readonly p: number; readonly kind: "sun" | "bowl" | "moon" }> = ({ x, y, p, kind }) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.08, p)})`} opacity={Math.min(1, p * 1.5)} {...O}>
      <circle cx={0} cy={0} r={56} fill={PAL.paper} strokeWidth={3} />
      {kind === "sun" && (
        <g>
          <path d="M -30 12 A 30 30 0 0 1 30 12 Z" fill="#ffd166" />
          {[-60, -30, 0, 30, 60].map((a) => (
            <path key={a} d={`M ${Math.sin((a * Math.PI) / 180) * 36} ${12 - Math.cos((a * Math.PI) / 180) * 36} L ${Math.sin((a * Math.PI) / 180) * 46} ${12 - Math.cos((a * Math.PI) / 180) * 46}`} stroke={PAL.orange} strokeWidth={4} />
          ))}
          <path d="M -34 14 L 34 14" />
        </g>
      )}
      {kind === "bowl" && (
        <g>
          <path d="M -34 -4 L 34 -4 Q 32 30 0 32 Q -32 30 -34 -4 Z" fill="#c98a4b" />
          <path d="M -14 -14 Q -10 -24 -14 -32 M 6 -14 Q 10 -24 6 -32" fill="none" stroke="#8d949c" strokeWidth={3} />
        </g>
      )}
      {kind === "moon" && <path d="M 12 -30 A 32 32 0 1 0 22 26 A 26 26 0 1 1 12 -30 Z" fill="#fff3b0" />}
    </g>
  ) : null;

/** A timing bar: label + a bar of `w` px that grows on `p`. Left edge at x. */
export const TimeBar: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly p: number; readonly label: string; readonly c: string }> = ({ x, y, w, p, label, c }) =>
  p > 0.01 ? (
    <g opacity={Math.min(1, p * 1.5)}>
      <rect x={x} y={y - 34} width={Math.max(40, w * Math.min(1, p))} height={68} rx={14} fill={c} {...O} strokeWidth={3} />
      <Txt x={x + 24} y={y + 12} t={label} size={30} color={PAL.paper} anchor="start" />
    </g>
  ) : null;

export const CaveWorld: React.FC<{ readonly now: number; readonly keys: readonly CamKey[]; readonly children?: React.ReactNode; readonly siffre?: React.ReactNode; readonly team?: React.ReactNode; readonly hostMood?: "happy" | "thinking" | "surprised" | "worried" | "wink"; readonly mute?: boolean }> = ({
  now,
  keys,
  children,
  siffre,
  team,
  hostMood,
  mute,
}) => {
  const cam = safeCam(now, keys, CAVE_W, CAVE_H);
  return (
    <SafeShot now={now} keys={keys} worldW={CAVE_W} worldH={CAVE_H}>
      <Cave>
        {/* rope down the chamber, from the shaft to the ice */}
        <path d={`M ${SHAFT_X} 1240 L ${SHAFT_X} ${F}`} stroke="#c9a46a" strokeWidth={4} />
        {team ?? (
          <g>
            <Person x={CAVE.teamA} y={S} scale={1.0} n={0} sitting expression="neutral" />
            <Person x={CAVE.teamB} y={S} scale={1.0} n={2} expression="happy" leftArm={14} rightArm={40} />
          </g>
        )}
        {siffre ?? <Siffre x={CAMP_SIFFRE.x} y={F} scale={SIFFRE_SCALE} expression="neutral" />}
        <CaveHost now={now} fy={cam.fy} mood={hostMood} mute={mute} />
        {children}
      </Cave>
    </SafeShot>
  );
};

const CaveScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const sf = siffreAt(now);
  const cam = safeCam(now, CAVE_KEYS, CAVE_W, CAVE_H);
  const wire = ramp(now, T.link, T.link + 0.8) * (1 - ramp(now, T.rule + 1.5, T.rule + 2.2));
  const reach = smooth(ramp(now, T.rule + 0.2, T.rule + 0.8)) * (1 - smooth(ramp(now, T.never + 1.6, T.never + 2.2)));
  const count = Math.round(lerp(1, 120, clamp01((now - T.counted - 0.4) / (T.countEnd - T.counted - 0.4))));
  const barsOut = 1 - smooth(ramp(now, T.notFirst - 0.6, T.notFirst - 0.2));
  return (
    <AbsoluteFill>
      <Svg>
        <CaveWorld
          now={now}
          keys={CAVE_KEYS}
          siffre={<Siffre x={sf.x} y={sf.y} scale={SIFFRE_SCALE} expression={now > T.thought ? "worried" : now > T.decided ? "neutral" : "happy"} leftArm={sf.arms} rightArm={sf.arms} walkPhase={sf.walk} />}
          team={
            <g>
              <Person x={CAVE.teamA} y={S} scale={1.0} n={0} sitting expression="neutral" />
              <Person x={CAVE.teamB} y={S} scale={1.0} n={2} expression={reach > 0.5 ? "worried" : "happy"} leftArm={14} rightArm={lerp(40, 75, reach)} />
            </g>
          }
        >
          {/* the phone wire lights up from the camp table, up the shaft, to the team's phone */}
          {wire > 0 && (
            <g opacity={wire}>
              <path d={`M ${CAVE.table + 110} ${F - 230} Q ${CAVE.table + 60} 1500 ${SHAFT_X} 1250 L ${SHAFT_X} ${S - 10} L ${CAVE.phoneTop + 60} ${S - 150}`} fill="none" stroke="#ffe58a" strokeWidth={14} opacity={0.55 + 0.25 * Math.sin(frame / 4)} />
            </g>
          )}
          <Floater now={now} start={T.watch} kind="watch" x0={CAMP_SIFFRE.x + 60} />
          <Floater now={now} start={T.calendar - 0.1} kind="calendar" x0={CAMP_SIFFRE.x - 40} />
          {/* depth on the rope */}
          <g opacity={(1 - smooth(ramp(now, T.alone + 0.6, T.alone + 1))) * Math.min(1, popAt(now, T.metres))}>
            <Chip x={SHAFT_X + 190} y={1380} t="≈ 130 m DOWN" p={popAt(now, T.metres)} size={34} />
          </g>
        </CaveWorld>
        <EraBadge text="1962 · SCARASSON, FRANCE–ITALY" pop={smooth(ramp(now, T.july + 0.3, T.july + 0.8))} />
        {/* screen-space labels (each placed where the camera keeps it clear of people and props) */}
        <g opacity={1 - smooth(ramp(now, T.yearBefore - 0.3, T.yearBefore))}>
          <Chip x={480} y={170} t="AGE 23 · GEOLOGIST" p={popAt(now, T.was23 + 0.2)} size={32} />
        </g>
        <HandCaption now={now} text="Alone. In the dark." start={T.alone} end={T.darkEnd} hide={T.freezing + 0.6} x={960} y={200} size={64} />
        <g opacity={1 - smooth(ramp(now, T.watch - 0.4, T.watch))}>
          <Chip x={420} y={170} t="BELOW 0 °C" p={popAt(now, T.freezing + 0.2)} size={34} color={PAL.paper} fill={PAL.blue} />
          <Chip x={420} y={260} t="98 % HUMIDITY" p={popAt(now, T.humidity)} size={34} color={PAL.paper} fill={PAL.teal} />
        </g>
        <Chip x={1330} y={200} t="NO CALLS DOWN" p={popAt(now, T.never) * (1 - smooth(ramp(now, T.instead - 0.5, T.instead - 0.1)))} size={38} color={PAL.paper} fill={PAL.coral} />
        <g opacity={1 - smooth(ramp(now, T.each + 0.4, T.each + 0.8))}>
          <CallIcon x={1240} y={420} p={popAt(now, T.woke)} kind="sun" />
          <CallIcon x={1400} y={380} p={popAt(now, T.ate)} kind="bowl" />
          <CallIcon x={1560} y={420} p={popAt(now, T.sleep)} kind="moon" />
        </g>
        {now > T.counted + 0.3 && now < T.thought + 0.2 && <Chip x={640} y={340} t={`${count}`} p={popAt(now, T.counted + 0.3)} size={56} />}
        <g opacity={barsOut}>
          <TimeBar x={920} y={170} w={340} p={ramp(now, T.thought, T.thought + 0.6)} label="HIS COUNT: 2 MIN" c={PAL.blue} />
          <TimeBar x={920} y={270} w={850} p={ramp(now, T.stopwatch, T.stopwatch + 1.0)} label="STOPWATCH: 5 MIN" c={PAL.orange} />
        </g>
        <PersonIntro now={now} at={T.siffre} dur={3.6} src="isolation/archival/siffre-portrait.jpg" name="Michel Siffre" sub="photo: 2009" credit="Photo: JYB Devot · CC BY-SA 4.0 · Wikimedia Commons" />
        {cam.fy < 900 && now > T.siffre + 3.6 && now < T.yearBefore && (
          <NameTagPop now={now} at={T.siffre + 3.6} x={sf.x - cam.fx + 960 - 10} y={S - 300 * SIFFRE_SCALE - 260 - cam.fy + 540} name="Michel Siffre" sub="geologist" />
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · 1938, Mammoth Cave
const KL = { kx: 330, rx: 660, ring: { x: 1180, y: 450, r: 210 } };
const RING_SEGS = [
  { from: 0, hours: 9, c: PAL.navy, label: "9 SLEEP", at: T.nine },
  { from: 9, hours: 10, c: PAL.orange, label: "10 WORK", at: T.ten },
  { from: 19, hours: 9, c: "#3f8a5f", label: "9 FREE", at: T.free },
];
const arcPath = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const p = (a: number) => `${cx + Math.sin(a) * r} ${cy - Math.cos(a) * r}`;
  return `M ${p(a0)} A ${r} ${r} 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${p(a1)}`;
};
const KleitmanScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const fadeIn = smooth(ramp(now, t0, t0 + 0.4));
  const ringOut = 1 - smooth(ramp(now, T.question - 0.3, T.question + 0.1));
  const tagsOut = 1 - smooth(ramp(now, T.adjusted - 0.4, T.adjusted));
  const R = KL.ring;
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={fadeIn}>
          <rect x={-20} y={FEET} width={1960} height={200} fill="#e2d8c3" {...O} />
          {/* the cave mouth behind the two men */}
          <path d={`M 120 ${FEET} Q 110 360 495 330 Q 880 360 870 ${FEET} Z`} fill="#8d7bb0" {...O} />
          <path d={`M 220 ${FEET} Q 220 470 495 450 Q 770 470 770 ${FEET} Z`} fill="#33416e" {...O} />
          <DrGrey x={KL.kx} y={FEET} scale={1.15} expression={now > T.never2 ? "worried" : "neutral"} leftArm={14} rightArm={30} />
          <Toon x={KL.rx} y={FEET} scale={1.15} body="shirt" color={PAL.sage} trousers={PAL.navy} hair="messy" hairColor="#3a2a1e" headShape="oval" expression={now > T.adjusted ? "happy" : "neutral"} leftArm={14} rightArm={20} />
          <g opacity={tagsOut}>
            <NameTagPop now={now} at={T.kleitman} x={KL.kx} y={300} name="Nathaniel Kleitman" sub="sleep scientist" />
            <NameTagPop now={now} at={T.richardson} x={KL.rx + 70} y={190} name="Bruce Richardson" sub="his student" />
          </g>
          <Chip x={KL.rx + 90} y={190} t="ADJUSTED" p={popAt(now, T.adjusted) * ringOut} size={32} tick />
          <Chip x={KL.kx} y={300} t="PULLED BACK TO 24 H" p={popAt(now, T.pulling) * ringOut} size={30} color={PAL.paper} fill={PAL.coral} />
          <Chip x={495} y={985} t="32 DAYS UNDERGROUND" p={popAt(now, T.days32)} size={32} />
          {/* the 28-hour ring */}
          <g opacity={ringOut * smooth(ramp(now, T.tried - 0.2, T.tried + 0.3))}>
            <circle cx={R.x} cy={R.y} r={R.r} fill={PAL.paper} {...O} strokeWidth={4} />
            {Array.from({ length: 28 }, (_, k) => {
              const a = (k / 28) * 2 * Math.PI;
              return <path key={k} d={`M ${R.x + Math.sin(a) * (R.r - 18)} ${R.y - Math.cos(a) * (R.r - 18)} L ${R.x + Math.sin(a) * (R.r - 4)} ${R.y - Math.cos(a) * (R.r - 4)}`} stroke={INK} strokeWidth={k % 7 === 0 ? 5 : 2} />;
            })}
            {RING_SEGS.map((sg) => {
              const k = smooth(ramp(now, sg.at, sg.at + 0.6));
              if (k <= 0) return null;
              const a0 = (sg.from / 28) * 2 * Math.PI;
              const a1 = ((sg.from + sg.hours * k) / 28) * 2 * Math.PI;
              const mid = ((sg.from + sg.hours / 2) / 28) * 2 * Math.PI;
              return (
                <g key={sg.label}>
                  <path d={arcPath(R.x, R.y, R.r - 50, a0, a1)} fill="none" stroke={sg.c} strokeWidth={46} />
                  <g opacity={k}>
                    <Txt x={R.x + Math.sin(mid) * (R.r - 125)} y={R.y - Math.cos(mid) * (R.r - 125) + 10} t={sg.label} size={26} color={PAL.navy} />
                  </g>
                </g>
              );
            })}
            <Txt x={R.x} y={R.y + 16} t="28 H" size={52} color={PAL.navy} />
          </g>
          <Chip x={R.x} y={R.y + R.r + 70} t="A 28-HOUR DAY" p={popAt(now, T.tried + 0.3) * ringOut} size={34} />
          <Chip x={R.x} y={380} t="BUILT IN?" p={popAt(now, T.builtIn)} size={52} color={PAL.paper} fill={PAL.blue} />
          <Chip x={R.x} y={540} t="SET BY THE WORLD?" p={popAt(now, T.world)} size={52} color={PAL.paper} fill={PAL.orange} />
          <HostLive now={now} x={1730} y={FEET} scale={0.66} mood={now > T.question ? "thinking" : "happy"} />
        </g>
        <EraBadge text="1938 · MAMMOTH CAVE, KENTUCKY" pop={smooth(ramp(now, T.kleitman - 0.6, T.kleitman - 0.1))} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH1_SCENES: SceneDef[] = [
  { from: A0, to: T.notFirst - 0.3, C: CaveScene },
  { from: T.notFirst - 0.3, to: CH1_A_END, C: KleitmanScene },
];

export const CH1_SFX: SfxCue[] = [
  { at: T.july + 0.3, name: "swipe" },
  { at: T.siffre, name: "camera-shutter" },
  { at: T.was23 + 0.2, name: "pop-small" },
  { at: T.yearBefore + 0.2, name: "whoosh-soft" },
  { at: T.metres, name: "pop" },
  { at: T.alone, name: "marker" },
  { at: T.freezing + 0.2, name: "pop-small" },
  { at: T.humidity, name: "pop-small" },
  { at: T.watch, name: "whoosh-soft" },
  { at: T.nothing, name: "marker" },
  { at: T.link, name: "sparkle-twinkle" },
  { at: T.never, name: "click" },
  { at: T.instead - 0.2, name: "whoosh" },
  { at: T.woke, name: "pop" },
  { at: T.ate, name: "pop" },
  { at: T.sleep, name: "pop" },
  { at: T.counted + 0.4, name: "clock-tick", len: 2.6, gain: 0.8 },
  { at: T.thought, name: "swipe" },
  { at: T.stopwatch, name: "ding", gain: 0.7 },
  { at: T.notFirst - 0.3, name: "whoosh-soft" },
  { at: T.kleitman, name: "pop-small" },
  { at: T.richardson, name: "pop-small" },
  { at: T.days32, name: "click" },
  { at: T.nine, name: "pop" },
  { at: T.ten, name: "pop" },
  { at: T.free, name: "pop" },
  { at: T.adjusted, name: "ding" },
  { at: T.pulling, name: "marker" },
  { at: T.builtIn, name: "pop-small" },
  { at: T.world, name: "pop-small" },
];
