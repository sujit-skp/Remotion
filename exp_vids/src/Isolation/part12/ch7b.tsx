// Story 09 · Ch 7 (cont.): Biosphere 2, Mars-500, Skit 7 — "On September twenty-sixth, 1991…" → the end of Skit 7
// (≈ 1936.5 → 2118.9 s; Part 12 ends 1956.10, Part 13 = 1956.10–2122.74). Script: script-beats.md Ch 7 + Skit 7.
//  I  BIOSPHERE 2: the real photo (Jesuiseduardo, CC BY-SA 4.0) → the glass ziggurat; eight crew (4 women, 4 men) walk in,
//     the airlock shuts; 3.14 acres, 2 years; Roy Walford, the crew doctor; food runs short (≈ −16 % body weight); the
//     oxygen gauge falls 21 % → ≈ 14.5 % (a mountain); 1993 oxygen pumped in; the two tables — TABLE A / TABLE B turn
//     their chairs; Jane Poynter's memoir (via a review); the alarm glows over the tables; all eight stay; Sept 26, 1993
//     they walk out; today: University of Arizona
//  J  MARS-500 (Moscow, 520 days, 6 crew): moved less, less light, more rest; one crew member's days ≈ 25 h; ≈ a fifth of
//     the mission out of step; Siffre's clock again → door 7 PEACE shuts
//  K  SKIT 7 (dome): Ethan at TABLE A, the Brain with a clipboard titled THE LIST
// Facts: review.md (Britannica: Biosphere 2; Tucson Weekly review of Poynter's The Human Experiment; Basner et al. 2013).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH7A_END } from "../part11/ch7a";
import { MiniDoor } from "../part4/ch2b";
import { Chip, NameTagPop, Speech, Svg } from "../lib/bits";
import { Brain, BrainGear, Crew, Ethan, PAL } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BUNKER, BUNKER_W, Bunker, DOME, DOME_W, Dome, FEET, O, SkitSet } from "../lib/places";
import { ArchivePhoto, EraBadge, HandCaption, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";

const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH7A_END;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const S7 = VO.skits.find((k) => k.skit === 7)!;
const S7_LINES = VO.skitLines.filter((l) => l.start >= S7.start - 0.01 && l.end <= S7.end + 0.01);
const T = {
  sept91: at("On September twenty-sixth, 1991", A0),
  eight: at("eight people, four women", A0),
  sealed: at("the doors were sealed behind them", A0),
  glass: at("It was a glass world", A0),
  plan: at("The plan was to stay inside", A0),
  walford: at("Roy Walford", A0),
  feel: at("He was about to find out", A0),
  slowly: at("Things went wrong slowly", A0),
  food: at("Food ran short", A0),
  oxygen: at("And the oxygen kept falling", A0),
  normal: at("It started at the normal", A0),
  sixteen: at("After sixteen months", A0),
  pumped: at("oxygen had to be pumped in", A0),
  air: at("But the hardest problem wasn't the air", A0),
  people: at("It was the people", A0),
  imagine: at("Imagine sharing a single building", A0),
  habit: at("Every small habit", A0),
  camps: at("The eight split into two camps", A0),
  argued: at("They argued about how the project", A0),
  poynter: at("Jane Poynter's memoir", A0),
  quote: at("they argued, flung china", A0),
  quoteEnd: endOf("sulked for months", A0),
  tired: at("Eight hungry, tired people", A0),
  alarm: at("Remember the threat alarm from the ice", A0),
  attacks: at("Small things start to look like attacks", A0),
  stayed: at("Still, all eight stayed", A0),
  sept93: at("On September twenty-sixth, 1993", A0),
  still: at("Biosphere Two is still there", A0),
  arizona: at("University of Arizona", A0),
  controlled: at("You can see the same pressure", A0),
  mars: at("In Mars-500", A0),
  crew: at("Three Russians, a Frenchman", A0),
  moved: at("they moved less", A0),
  drifted: at("One crew member's days drifted", A0),
  fifth: at("For almost a fifth of the mission", A0),
  siffre: at("Remember Siffre's clock", A0),
  again: at("Here it is again", A0),
  step: at("you fall out of step", A0),
};
export const CH7B_END = S7.end + 0.25;
const B = { mars: T.controlled - 0.3, skit: S7.start - 0.25 };

// ================================================================ I · Biosphere 2
const DM_KEYS: readonly CamKey[] = [
  [A0, 1, 960, 540],
  [T.glass, 1, 960, 540],
  [T.glass + 1.6, 1, 2640, 540],
  [T.imagine, 1, 2640, 540],
  [T.imagine + 1.2, 1.05, 2880, 560],
  [T.stayed - 0.5, 1.05, 2880, 560],
  [T.sept93 - 0.3, 1, 960, 540],
];
const CREW_X = [2380, 2520, 2660, 2800, 3080, 3220, 3360, 3500];
const BiosphereScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const cam = safeCam(now, DM_KEYS, DOME_W);
  const inside = smooth(ramp(cam.fx, 1500, 2300));
  const photo = 1 - smooth(ramp(now, T.eight - 0.2, T.eight + 0.6));
  const o2 = now < T.oxygen ? 1 : now < T.pumped ? lerp(1, 0.25, smooth(ramp(now, T.normal + 0.6, T.sixteen + 3))) : lerp(0.25, 0.45, smooth(ramp(now, T.pumped, T.pumped + 1.2)));
  const thin = smooth(ramp(now, T.food, T.food + 1.5));
  const split = smooth(ramp(now, T.camps, T.camps + 1.0));
  const walkIn = clamp01((now - T.eight) / 3.5);
  const walkOut = clamp01((now - T.sept93 - 0.6) / 3);
  const alarmGlow = now > T.alarm && now < T.stayed ? 0.25 + 0.15 * Math.sin(frame / 4) : 0;
  return (
    <AbsoluteFill>
      <Svg>
        <SafeShot now={now} keys={DM_KEYS} worldW={DOME_W}>
          <Dome o2={o2}>
            {/* outside: the eight walk in (1991) and back out (1993) */}
            {(now < T.glass + 1.0 || now > T.sept93 - 0.5) &&
              Array.from({ length: 8 }, (_, k) => {
                const goingIn = now < T.glass + 1.0;
                const k1 = goingIn ? walkIn : walkOut;
                const x = goingIn ? lerp(120 + k * 90, 820 + k * 12, smooth(k1)) : lerp(780 + k * 12, 140 + k * 75, smooth(k1));
                const o = goingIn ? 1 - smooth(ramp(k1, 0.85, 1)) : smooth(ramp(k1, 0, 0.15));
                return <Crew key={k} n={k} x={x} y={800} scale={0.75} facing={goingIn ? 1 : -1} walkPhase={k1 > 0 && k1 < 1 ? now * 8 + k : undefined} expression={goingIn ? "happy" : "blissful"} opacity={o} leftArm={14} rightArm={14} />;
              })}
            {/* the airlock */}
            <rect x={760} y={680} width={90} height={120} rx={6} fill={now > T.sealed && now < T.sept93 + 0.4 ? "#5c6672" : "#2d2f45"} {...O} />
            {/* inside: the crew; at the tables they split and turn their chairs away */}
            {now > T.glass &&
              CREW_X.map((x0, k) => {
                const atA = k < 4;
                const x = lerp(x0, atA ? DOME.tableA - 210 + k * 140 : DOME.tableB - 210 + (k - 4) * 140, split);
                return (
                  <g key={k} opacity={smooth(ramp(now, T.glass + 0.4, T.glass + 1.2)) * (1 - smooth(ramp(now, T.sept93 - 0.6, T.sept93 - 0.2)))}>
                    <Crew n={k} x={x} y={FEET} scale={0.95 - 0.05 * thin} facing={split > 0.5 ? (atA ? -1 : 1) : 1} expression={now > T.attacks ? "angry" : now > T.camps ? "worried" : now > T.slowly ? "neutral" : "happy"} leftArm={14} rightArm={14} />
                  </g>
                );
              })}
            {alarmGlow > 0 && <ellipse cx={DOME.tableB} cy={FEET - 300} rx={340} ry={240} fill="#ff6b4a" opacity={alarmGlow} stroke="none" />}
            {/* a flung plate (comic, not violent) */}
            {now > T.quote && now < T.tired && (
              <g transform={`translate(${lerp(DOME.tableA, DOME.tableB, clamp01((now - T.quote - 1) / 1.4))} ${FEET - 380 - Math.sin(clamp01((now - T.quote - 1) / 1.4) * Math.PI) * 120}) rotate(${frame * 12})`} {...O}>
                <ellipse cx={0} cy={0} rx={34} ry={12} fill={PAL.paper} />
              </g>
            )}
            {/* the doctor, Roy Walford, with one sweet potato on his plate */}
            {now > T.walford - 0.2 && now < T.slowly + 0.4 && (
              <g transform={`translate(${DOME.plants + 60} ${FEET - 136})`} {...O}>
                <ellipse cx={0} cy={0} rx={70} ry={22} fill={PAL.paper} />
                <ellipse cx={0} cy={-8} rx={26} ry={14} fill="#c9734a" />
              </g>
            )}
            <g opacity={1 - inside}>
              <HostLive now={now} x={1560} y={800} scale={0.6} mood={now > T.sept93 ? "happy" : "thinking"} />
            </g>
            <g opacity={inside}>
              <HostLive now={now} x={2000} y={FEET} scale={0.62} mood={now > T.camps ? "worried" : "thinking"} />
            </g>
          </Dome>
        </SafeShot>
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="isolation/archival/biosphere-2.jpg" p={clamp01((now - A0) / 4)} caption="Photo: Jesuiseduardo · CC BY-SA 4.0 · Wikimedia Commons" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text={now < T.sept93 - 0.3 ? "SEPTEMBER 26, 1991 · ARIZONA" : "SEPTEMBER 26, 1993"} pop={smooth(ramp(now, A0 + 0.4, A0 + 0.8))} />
        <Chip x={1300} y={180} t="8 CREW · 4 WOMEN · 4 MEN" p={popAt(now, T.eight + 0.8) * (1 - smooth(ramp(now, T.glass - 0.3, T.glass)))} size={30} />
        <Chip x={1300} y={180} t="3.14 ACRES · RAINFOREST · OCEAN · DESERT · FARM" p={popAt(now, T.glass + 0.4) * (1 - smooth(ramp(now, T.plan - 0.3, T.plan)))} size={24} />
        <Chip x={1300} y={180} t="PLAN: 2 YEARS · GROW ALL THEIR FOOD" p={popAt(now, T.plan) * (1 - smooth(ramp(now, T.walford - 0.3, T.walford)))} size={28} />
        <g opacity={1 - smooth(ramp(now, T.food + 0.9, T.food + 1.2))}>
          <NameTagPop now={now} at={T.walford + 0.3} x={500} y={220} name="Roy Walford" sub="crew doctor" />
        </g>
        <Chip x={900} y={220} t="STUDIED EATING FEWER CALORIES" p={popAt(now, T.walford + 1.6) * (1 - smooth(ramp(now, T.slowly - 0.3, T.slowly)))} size={24} />
        <Chip x={500} y={220} t="≈ −16 % BODY WEIGHT (AVERAGE)" p={popAt(now, T.food + 1.2) * (1 - smooth(ramp(now, T.oxygen - 0.3, T.oxygen)))} size={28} color={PAL.paper} fill={PAL.coral} />
        <Chip x={500} y={220} t="OXYGEN: 21 %" p={popAt(now, T.normal + 0.4) * (1 - smooth(ramp(now, T.sixteen - 0.3, T.sixteen)))} size={32} />
        <Chip x={500} y={220} t="→ ≈ 14.5 % (LIKE HIGH ON A MOUNTAIN)" p={popAt(now, T.sixteen + 1.6) * (1 - smooth(ramp(now, T.pumped - 0.3, T.pumped)))} size={26} color={PAL.paper} fill={PAL.navy} />
        <Chip x={500} y={220} t="1993: OXYGEN PUMPED IN" p={popAt(now, T.pumped + 0.3) * (1 - smooth(ramp(now, T.air - 0.3, T.air)))} size={28} />
        <Chip x={960} y={170} t="THE HARDEST PROBLEM: THE PEOPLE" p={popAt(now, T.people) * (1 - smooth(ramp(now, T.camps - 0.3, T.camps)))} size={32} />
        <Chip x={960} y={170} t="TWO CAMPS" p={popAt(now, T.camps + 0.6) * (1 - smooth(ramp(now, T.poynter - 0.3, T.poynter)))} size={40} color={PAL.paper} fill={PAL.coral} />
        <g opacity={1 - smooth(ramp(now, T.stayed - 0.3, T.stayed))}>
          <NameTagPop now={now} at={T.poynter} x={500} y={200} name="Jane Poynter" sub="The Human Experiment" />
        </g>
        <HandCaption now={now} text="argued, flung china, spat, sulked for months" start={T.quote} end={T.quoteEnd} hide={T.alarm} x={1080} y={170} size={44} light={false} />
        <Chip x={1080} y={250} t="(A REVIEW OF HER MEMOIR)" p={popAt(now, T.quote + 0.4) * (1 - smooth(ramp(now, T.alarm - 0.3, T.alarm)))} size={22} />
        <Chip x={960} y={170} t="SMALL THINGS LOOK LIKE ATTACKS" p={popAt(now, T.attacks) * (1 - smooth(ramp(now, T.stayed - 0.3, T.stayed)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={170} t="ALL EIGHT STAYED 2 YEARS" p={popAt(now, T.stayed + 0.4) * (1 - smooth(ramp(now, T.still - 0.3, T.still)))} size={32} tick />
        <Chip x={960} y={170} t="TODAY: UNIVERSITY OF ARIZONA" p={popAt(now, T.arizona)} size={30} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ J · Mars-500 (the Bunker set as a mock spaceship)
const MarsScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const outOfStep = now > T.fifth;
  const flip = Math.floor((now - T.fifth) / 1.6) % 2 === 0;
  const door = smooth(ramp(now, T.step + 1.5, T.step + 2.3));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.mars, B.mars + 0.35)) * (1 - door)}>
          <SafeShot now={now} keys={[[0, 1, 1640, 540]]} worldW={BUNKER_W}>
            <Bunker>
              <rect x={BUNKER.module + 40} y={360} width={340} height={70} rx={10} fill={PAL.paper} {...O} />
              <Txt x={BUNKER.module + 210} y={408} t="MARS-500" size={38} color={PAL.coral} />
              {Array.from({ length: 6 }, (_, k) => {
                const odd = k === 2;
                const asleep = outOfStep ? (odd ? flip : !flip) : false;
                const x = 1150 + k * 190;
                const j = odd || !asleep ? 0 : k < 2 ? k : k - 1;
                const feetX = odd ? x + 120 : 1250 + j * 250;
                return asleep ? (
                  <g key={k} transform={`rotate(-90 ${feetX} ${FEET - 8})`}>
                    <Crew n={k} x={feetX} y={FEET - 8} scale={0.6} expression="asleep" leftArm={10} rightArm={10} />
                  </g>
                ) : (
                  <Crew key={k} n={k} x={x} y={FEET} scale={0.95} expression={odd && outOfStep ? "worried" : "neutral"} leftArm={14} rightArm={14} />
                );
              })}
              <HostLive now={now} x={2460} y={FEET} scale={0.55} mood={outOfStep ? "worried" : "thinking"} />
            </Bunker>
          </SafeShot>
          {now > T.drifted && (
            <g transform={`translate(1530 200) scale(${Math.min(1.06, popAt(now, T.drifted))})`} {...O}>
              <circle cx={0} cy={0} r={70} fill={PAL.paper} strokeWidth={4} />
              <path d={`M 0 0 L ${Math.sin(frame / 12) * 50} ${-Math.cos(frame / 12) * 50} M 0 0 L 30 16`} strokeWidth={6} />
              <rect x={-90} y={82} width={180} height={42} rx={10} fill={PAL.paper} strokeWidth={3} />
              <Txt x={0} y={112} t="≈ 25 H DAYS" size={26} color={PAL.coral} />
            </g>
          )}
        </g>
        {door > 0 && (
          <g opacity={door}>
            <rect x={0} y={0} width={1920} height={1080} fill="#f3eee2" stroke="none" />
            {["CLOCK", "REALITY", "EDGES", "MAP", "DEFENCES", "RADAR"].map((n, k) => (
              <MiniDoor key={n} x={260 + k * 220} y={420} label={n} c={[PAL.blue, PAL.mustard, PAL.teal, PAL.coral, PAL.plum, PAL.orange][k]} shut={1} />
            ))}
            <MiniDoor x={1580} y={420} label="PEACE" c="#3f8a5f" shut={smooth(ramp(now, T.step + 2.4, T.step + 3.0))} />
            <HostLive now={now} x={1800} y={FEET + 60} scale={0.6} mood="happy" />
          </g>
        )}
        <EraBadge text="2010–11 · MOSCOW" pop={smooth(ramp(now, T.mars, T.mars + 0.4)) * (1 - door)} />
        <Chip x={700} y={180} t="6 MEN · 520 DAYS · A PRETEND TRIP TO MARS" p={popAt(now, T.mars + 1.4) * (1 - smooth(ramp(now, T.crew + 3, T.crew + 3.4)))} size={26} />
        <Chip x={700} y={270} t="RUSSIA · FRANCE · ITALY-COLOMBIA · CHINA" p={popAt(now, T.crew + 0.4) * (1 - smooth(ramp(now, T.crew + 3, T.crew + 3.4)))} size={22} />
        <Chip x={700} y={180} t="LESS MOVING · LESS LIGHT · MORE REST" p={popAt(now, T.moved + 0.3) * (1 - smooth(ramp(now, T.drifted - 0.3, T.drifted)))} size={26} />
        <Chip x={700} y={180} t="≈ 1/5 OF THE MISSION OUT OF STEP" p={popAt(now, T.fifth + 1.2) * (1 - smooth(ramp(now, T.siffre - 0.3, T.siffre)))} size={28} color={PAL.paper} fill={PAL.coral} />
        <Chip x={700} y={180} t="SIFFRE'S CLOCK — AGAIN" p={popAt(now, T.again) * (1 - door)} size={32} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ K · Skit 7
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
const Skit7Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const l = S7_LINES;
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit, B.skit + 0.35))}>
          <SkitSet back="dome">
            <g {...O}>
              <rect x={300} y={FEET - 270} width={520} height={26} rx={6} fill={PAL.mustard} />
              <rect x={320} y={FEET - 244} width={20} height={244} fill={PAL.woodDark} />
              <rect x={780} y={FEET - 244} width={20} height={244} fill={PAL.woodDark} />
              <ellipse cx={460} cy={FEET - 280} rx={50} ry={14} fill={PAL.paper} />
              <ellipse cx={460} cy={FEET - 288} rx={20} ry={10} fill="#c9734a" />
            </g>
            <Txt x={560} y={FEET - 190} t="TABLE A" size={26} color={PAL.navy} />
            <Ethan x={640} y={FEET - 20} scale={1.25} outfit="flight" sitting facing={1} expression={now > (l[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={30} rightArm={30} />
            <Brain x={1380} y={FEET} scale={1.15} mood={now > (l[3]?.start ?? 0) ? "worried" : "neutral"} leftArm={25} rightArm={100} />
            <BrainGear x={1380} y={FEET} scale={1.15} kit="clipboard" />
            <HostLive now={now} x={1790} y={FEET} scale={0.56} mood={now > (l[3]?.start ?? 0) ? "wink" : "surprised"} mute />
          </SkitSet>
        </g>
        {l.map((ln, i) => {
          const isE = ln.speaker === "ETHAN";
          const next = l[i + 1]?.start ?? ln.end + 0.6;
          const p = popAt(now, ln.start) * (now > next ? 0 : 1);
          return <Speech key={i} x={isE ? 720 : 1220} y={200} lines={wrap(ln.text)} tx={isE ? 640 : 1380} ty={isE ? FEET - 20 + 1.25 * (-318 + 70) - 70 : FEET - 400} p={p} size={32} />;
        })}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH7B_SCENES: SceneDef[] = [
  { from: A0, to: B.mars, C: BiosphereScene },
  { from: B.mars, to: B.skit, C: MarsScene },
  { from: B.skit, to: CH7B_END, C: Skit7Scene },
];

export const CH7B_SFX: SfxCue[] = [
  { at: A0, name: "camera-shutter" },
  { at: T.eight + 0.8, name: "pop" },
  { at: T.sealed, name: "click" },
  { at: T.glass + 0.4, name: "whoosh-soft" },
  { at: T.walford + 0.3, name: "pop-small" },
  { at: T.food + 1.2, name: "marker" },
  { at: T.normal + 0.4, name: "click" },
  { at: T.sixteen + 1.6, name: "power-down", len: 1.0, gain: 0.12 },
  { at: T.pumped + 0.3, name: "pop" },
  { at: T.people, name: "pop" },
  { at: T.camps + 0.6, name: "marker" },
  { at: T.poynter, name: "pop-small" },
  { at: T.quote + 1.0, name: "whoosh-soft" },
  { at: T.attacks, name: "neuron-zap", len: 0.8, gain: 0.2 },
  { at: T.stayed + 0.4, name: "ding", gain: 0.7 },
  { at: T.sept93, name: "swipe" },
  { at: B.mars, name: "whoosh-soft" },
  { at: T.mars + 1.4, name: "pop" },
  { at: T.drifted, name: "clock-tick", len: 2.0, gain: 0.8 },
  { at: T.fifth + 1.2, name: "pop-small" },
  { at: T.again, name: "marker" },
  { at: T.step + 2.4, name: "click" },
  { at: B.skit, name: "swipe" },
  ...S7_LINES.map((l) => ({ at: l.start, name: "pop-small" as const })),
];
