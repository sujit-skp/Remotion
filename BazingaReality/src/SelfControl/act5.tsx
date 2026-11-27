// Story 14 · ACT 5 "Anatomy of an impulse" ("Most of us experience temptation…" → "…a piece of glass.").
//  A  FACTORY: four stations on a conveyor (camera focus = station + 60, screen x = world − station + 900; Lena walks
//     station to station): 1 CUE (the bell; phone, pastry, red badge; boredom, email, loneliness) · 2 SPIKE (the
//     voltage meter fills; tight chest, restless fingers, lean) · 3 ATTORNEY (Counsel at the podium, four polite excuses)
//     · 4 ACTION (Lena pulls the lever; tension drops; the habit loop thickens).
//  B  (sea fill) BEACH: the urge feels endless → Marlatt's wave builds, peaks, passes; urge surfing; Bowen & Marlatt 2009.
//  C  (pink fill) BRAINSCAPE value desk (orbitofrontal cortex): Brewer; the stored value; lectures don't update it,
//     attention does; the 2011 trial; "stinky cheese"; the giant phone shrinks to a piece of glass.
import React from "react";
import { Chip, Speech, win } from "./lib/bits";
import { ActCard, Chain, ListRows } from "./lib/beats";
import { BarCard, QuoteCard, Stamp, cue, mid } from "./lib/cards";
import { CAST_S, Counsel, HOST_S, Lena, NameTag, PAL, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { clamp01, ease, lerp, pop } from "./lib/kit";
import { GiantPhone, Ledger, Magnifier, SmallPhone, Surfboard, Wave } from "./lib/props";
import { L } from "./lib/qa";
import { mkScene } from "./lib/scene";
import { BEACH_W, BRAIN, BRAIN_W, Beach, Brainscape, FAC_W, FEET, Factory, SEA_Y, STATIONS } from "./lib/sets";
import { HandCaption, PersonIntro, Txt } from "./lib/ui";
import { CamKey, SafeShot, walk } from "./lib/view";
import { at } from "./lib/words";
import { ACT4_END } from "./act4";

const A0 = ACT4_END;
const T = {
  teleport: at("Most of us experience temptation", A0),
  oneSec: at("One second I was working", A0),
  scrolling: at("the next I was scrolling", A0),
  seamless: at("It is not seamless", A0),
  slow: at("Slow it down, frame by frame", A0),
  gap: at("with a gap where your power lives", A0),
  s1: at("Step one is the cue", A0),
  small: at("Something small triggers", A0),
  phone: at("The phone on the desk", A0),
  pastry: at("The smell of pastry", A0),
  badge: at("A red badge", A0),
  inside: at("Or something inside you", A0),
  boredom: at("A spike of boredom", A0),
  email: at("a frustrating email", A0),
  lonely: at("a flicker of loneliness", A0),
  s2: at("Step two is the spike", A0),
  fast: at("Fast, before you have formed", A0),
  reacts: at("your reward system reacts", A0),
  body: at("You feel it in your body", A0),
  chest: at("A tightness in your chest", A0),
  fingers: at("restless fingers", A0),
  lean: at("a lean forward", A0),
  noThought: at("At this moment there is no thought yet", A0),
  voltage: at("Only voltage", A0),
  s3: at("Step three is the defense attorney", A0),
  sides: at("switches sides", A0),
  excuses: at("starts writing excuses", A0),
  e1: at("I should just check if that email came in", A0),
  e2: at("One quick look won't hurt", A0),
  e3: at("I work better after I relax", A0),
  e4: at("I'll start properly at the top of the hour", A0),
  shout: at("Notice that impulses almost never shout", A0),
  suit: at("They wear a suit", A0),
  ownVoice: at("speak in your own voice", A0),
  compromise: at("offer reasonable compromises", A0),
  s4: at("Step four is the action", A0),
  tap: at("You tap, eat, buy or click", A0),
  drops: at("The tension drops for a moment", A0),
  note: at("your brain takes a note", A0),
  went: at("That feeling went away", A0),
  faster: at("Do that faster next time", A0),
  thicker: at("the habit loop gets a little thicker", A0),
  changes: at("Now here is what changes everything", A0),
  endless: at("An urge feels endless", A0),
  rising: at("the pressure will just keep rising", A0),
  notHow: at("That is not how urges usually behave", A0),
  marlatt: at("Psychologist Alan Marlatt", A0),
  aWave: at("picture a craving as a wave", A0),
  builds: at("It builds, it peaks", A0),
  passes: at("it passes", A0),
  surfing: at("He called it urge surfing", A0),
  y2009: at("In 2009, Sarah Bowen", A0),
  fewerCig: at("the surfers smoked fewer cigarettes", A0),
  interesting: at("And here is the interesting part", A0),
  notWeaker: at("Their urges were not weaker", A0),
  whatDid: at("What changed was what they did", A0),
  defeat: at("You do not have to defeat the wave", A0),
  outlast: at("You only have to outlast it", A0),
  onemore: at("There is one more piece", A0),
  brewer: at("Psychiatrist Judson Brewer", A0),
  ofc: at("the orbitofrontal cortex", A0),
  keepsPulling: at("Your brain keeps pulling you toward the phone", A0),
  equals: at("scrolling equals reward", A0),
  lecture: at("does not update when you lecture yourself", A0),
  attention: at("It updates when you actually pay attention", A0),
  y2011: at("In a 2011 trial", A0),
  months: at("Months later, more of the mindfulness group", A0),
  cheese: at("smelled like stinky cheese", A0),
  chemicals: at("tasted like chemicals", A0),
  hating: at("You do not break a magnet by hating it", A0),
  worth: at("noticing what it is really worth", A0),
  machinery: at("So let's move from theory to machinery", A0),
  laws: at("five laws of effortless self-control", A0),
  posters: at("Not motivational posters", A0),
  glass: at("shrinks the giant phone back down", A0),
};
const CUT_BEACH = mid("a little thicker.", "Now here is what changes", A0);
const CUT_VALUE = mid("only have to outlast it.", "There is one more piece", A0);
export const ACT5_END = mid("back down to a piece of glass.", "We are not trying", A0);

// ================================================================= A · the impulse factory
const STEP_AT = [T.s1, T.s2, T.s3, T.s4];
const camF = (i: number) => STATIONS[i] + 60;
const F_KEYS: readonly CamKey[] = [
  [A0, 1.0, camF(0), 540],
  ...[1, 2, 3].flatMap((i): CamKey[] => [
    [STEP_AT[i] - 0.4, 1.0, camF(i - 1), 540],
    [STEP_AT[i] + 1.6, 1.0, camF(i), 540],
  ]),
];
const stepOf = (now: number) => (now < T.s2 ? 0 : now < T.s3 ? 1 : now < T.s4 ? 2 : 3);
const LENA_OFF = [-200, -220, -260, 20];
const lenaX = (now: number) => {
  const i = stepOf(now);
  if (i === 0) return { x: STATIONS[0] + LENA_OFF[0], walkPhase: undefined };
  return walk(now, STEP_AT[i] - 0.4, STEP_AT[i] + 1.6, STATIONS[i - 1] + LENA_OFF[i - 1], STATIONS[i] + LENA_OFF[i]);
};
const spikeV = (now: number) => ease(now, T.reacts, T.reacts + 2.2) * (1 - 0.85 * ease(now, T.drops, T.drops + 1.2)) + 0.12 * Math.sin(now * 7) * ease(now, T.reacts, T.reacts + 1) * (1 - ease(now, T.s3, T.s3 + 1));
const FactoryView: React.FC<{ readonly now: number }> = ({ now }) => {
  const i = stepOf(now);
  const lx = lenaX(now);
  const bell = now > T.small && now < T.s2;
  const v = clamp01(spikeV(now));
  const lean = now > T.lean && now < T.s3 ? 8 : 0;
  const pull = ease(now, T.tap - 0.2, T.tap + 0.5);
  const loopW = 6 + 14 * ease(now, T.thicker, T.thicker + 1.2);
  const counsel = win(now, T.s3 + 0.8, T.s4 + 1.4, 0.5, 0.5);
  const S1 = STATIONS[0];
  const S2 = STATIONS[1];
  const S3 = STATIONS[2];
  const S4 = STATIONS[3];
  return (
    <SafeShot now={now} keys={F_KEYS} worldW={FAC_W}>
      <Factory lit={i} now={now}>
        {/* 1 · the bell rings */}
        {bell && (
          <L kind="props">
            {[0, 1, 2].map((k) => {
              const u = ((now - T.small) * 1.2 + k / 3) % 1;
              return <path key={k} d={`M ${S1 + 180 - 70 - 60 * u} ${FEET - 520 + 30 * u} Q ${S1 + 180} ${FEET - 560 - 60 * u} ${S1 + 180 + 70 + 60 * u} ${FEET - 520 + 30 * u}`} fill="none" stroke={PAL.mustard} strokeWidth={5} opacity={1 - u} />;
            })}
          </L>
        )}
        {/* 2 · the voltage meter */}
        <L kind="props">
          <rect x={S2 + 184} y={FEET - 134 - 352 * v} width={112} height={352 * v} rx={8} fill={v > 0.7 ? PAL.coral : PAL.orange} stroke="none" />
          {[0, 1, 2, 3].map((k) => (
            <path key={k} d={`M ${S2 + 180} ${FEET - 130 - k * 90} L ${S2 + 205} ${FEET - 130 - k * 90}`} stroke={PAL.paper} strokeWidth={3} />
          ))}
          <Txt x={S2 + 240} y={FEET - 540} t="VOLTS" size={32} color={PAL.navy} />
        </L>
        {/* 4 · the lever + the habit loop */}
        <L kind="props">
          <g transform={`translate(${S4 + 230} ${FEET - 200}) rotate(${lerp(-35, 40, pull)})`}>
            <rect x={-9} y={-230} width={18} height={230} rx={8} fill="#9aa3ad" stroke={PAL.ink} strokeWidth={2.2} />
            <circle cx={0} cy={-236} r={26} fill={PAL.coral} stroke={PAL.ink} strokeWidth={2.2} />
          </g>
          <circle cx={S4 + 230} cy={FEET - 200} r={18} fill="#5c6672" stroke={PAL.ink} strokeWidth={2.2} />
        </L>
        {now > T.thicker - 0.4 && (
          <L kind="props">
            <circle cx={S4 + 700} cy={560} r={110} fill="none" stroke={PAL.ink} strokeWidth={loopW + 5} />
            <circle cx={S4 + 700} cy={560} r={110} fill="none" stroke={PAL.plum} strokeWidth={loopW} />
            <path d={`M ${S4 + 810} 540 l 18 26 l -34 4 z`} fill={PAL.plum} stroke={PAL.ink} strokeWidth={2} />
            <Txt x={S4 + 700} y={572} t="HABIT" size={34} color={PAL.navy} />
          </L>
        )}
        {counsel > 0.01 && <Counsel x={S3 + 470} y={FEET} scale={CAST_S} facing={-1} opacity={counsel} leftArm={now > T.e1 && now < T.shout ? 80 : 20} rightArm={20} />}
        <g transform={`rotate(${lean} ${lx.x} ${FEET})`}>
          <Lena
            x={lx.x}
            y={FEET}
            scale={CAST_S}
            walkPhase={lx.walkPhase}
            expression={i === 0 ? (now < T.scrolling ? "neutral" : "worried") : i === 1 ? (now > T.chest ? "worried" : "shock") : i === 2 ? "neutral" : now < T.drops ? "worried" : now < T.thicker ? "happy" : "worried"}
            leftArm={20}
            rightArm={i === 3 ? 20 + 90 * pull : i === 1 && now > T.fingers && now < T.lean ? 40 + 12 * Math.sin(now * 14) : 20}
            hold={i === 0 && now > T.scrolling && now < T.s1 ? <SmallPhone x={0} y={-6} s={0.9} rot={-10} /> : undefined}
            sweat={i === 1 && now > T.chest ? 2 : 0}
          />
        </g>
        <HostLive now={now} x={STATIONS[i] + (i === 3 ? -300 : 40)} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={-1} opacity={i === 2 ? 0 : 1 - win(now, STEP_AT[Math.max(1, i)] - 0.4, STEP_AT[Math.max(1, i)] + 1.6, 0.3, 0.3)} />
      </Factory>
    </SafeShot>
  );
};

const FactoryOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const cues = win(now, T.phone - 0.2, T.s2 - 0.3, 0.3, 0.3);
  const body = win(now, T.chest - 0.2, T.s3 - 0.3, 0.3, 0.3);
  const ex = [T.e1, T.e2, T.e3, T.e4];
  const exText = ["Just check that email.", "One quick look won't hurt.", "I work better after a break.", "Start at the top of the hour."];
  const k = ex.findIndex((t, j) => now >= t && now < (ex[j + 1] ?? T.shout));
  return (
    <g>
      <ActCard now={now} at={A0 + 0.2} out={T.oneSec - 0.2} n="ACT 5" title="ANATOMY OF AN IMPULSE" color={PAL.teal} />
      {now > T.oneSec - 0.2 && now < T.s1 && (
        <g opacity={win(now, T.oneSec, T.s1 - 0.3, 0.3, 0.3)}>
          <Chip x={1350} y={300} t="working" p={pop(now, T.oneSec)} size={46} fill="#dff0f7" />
          <Chip x={1650} y={420} t="scrolling" p={pop(now, T.scrolling)} size={46} fill="#fde2e4" />
          <Stamp now={now} at={T.seamless} x={1450} y={560} t="NOT SEAMLESS" c={PAL.blue} size={46} />
          <Chip x={1450} y={700} t="4 steps + a gap" p={pop(now, T.gap)} size={44} fill="#fff1c9" />
        </g>
      )}
      {cues > 0.01 && (
        <L kind="overlay">
          <g opacity={cues}>
            <rect x={1300} y={260} width={520} height={470} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.8} />
            <Txt x={1560} y={320} t="CUES" size={40} color={PAL.navy} />
            <ListRows
              now={now}
              x={1350}
              y={390}
              gap={52}
              size={36}
              color={PAL.ink}
              rows={[
                { t: "the phone on the desk", at: T.phone },
                { t: "the smell of pastry", at: T.pastry },
                { t: "a red badge", at: T.badge, c: PAL.coral },
                { t: "— inside you —", at: T.inside, c: PAL.blue },
                { t: "boredom", at: T.boredom },
                { t: "a frustrating email", at: T.email },
                { t: "loneliness", at: T.lonely },
              ]}
            />
          </g>
        </L>
      )}
      <HandCaption now={now} text="before a single sentence" start={T.fast} end={T.fast + 2.2} hide={T.chest - 0.2} x={1450} y={330} size={56} />
      {body > 0.01 && (
        <g opacity={body}>
          {["tight chest", "restless fingers", "a lean forward"].map((l, j) => (
            <Chip key={l} x={1500} y={260 + j * 100} t={l} p={pop(now, [T.chest, T.fingers, T.lean][j])} size={42} />
          ))}
          <Chip x={1500} y={580} t="no thought yet" p={pop(now, T.noThought)} size={42} fill="#dff0f7" />
        </g>
      )}
      <Stamp now={now} at={T.voltage} x={1500} y={700} t="ONLY VOLTAGE" out={T.s3 - 0.3} size={50} />
      <Chip x={960} y={975} t="your planning brain switches sides" p={win(now, T.sides, T.e1 - 0.2, 0.3, 0.3)} size={40} fill="#fff1c9" />
      {k >= 0 && <Speech x={1480} y={150} lines={[exText[k]]} tx={1400} ty={198} p={win(now, ex[k], (ex[k + 1] ?? T.shout) - 0.05, 0.2, 0.15)} size={40} />}
      {now > T.shout - 0.2 && now < T.s4 && (
        <g opacity={win(now, T.shout, T.s4 - 0.3, 0.3, 0.3)}>
          <L kind="overlay">
            <Chip x={1480} y={170} t="“DESTROY YOUR FUTURE!”" p={pop(now, T.shout + 0.6)} size={42} fill="#fde2e4" />
            {now > T.shout + 2 && <path d="M 1170 140 L 1790 200" stroke={PAL.coral} strokeWidth={10} strokeLinecap="round" />}
          </L>
          {["wears a suit", "speaks in your voice", "offers compromises"].map((l, j) => (
            <Chip key={l} x={[380, 930, 1530][j]} y={975} t={l} p={pop(now, [T.suit, T.ownVoice, T.compromise][j])} size={36} tick />
          ))}
        </g>
      )}
      {now > T.tap - 0.2 && now < CUT_BEACH && (
        <g opacity={win(now, T.tap, CUT_BEACH, 0.3, 0.3)}>
          {["tap", "eat", "buy", "click"].map((l, j) => (
            <Chip key={l} x={1200 + j * 170} y={180} t={l} p={pop(now, T.tap + j * 0.35) * (1 - ease(now, T.went - 0.5, T.went - 0.1))} size={42} />
          ))}
          <Chip x={1350} y={460} t="tension drops" p={pop(now, T.drops)} size={42} fill="#dff0f7" />
          <Speech x={1540} y={210} lines={[now < T.faster ? "That feeling went away." : "Do that faster next time."]} tx={1040} ty={268} p={win(now, T.went - 0.1, T.thicker, 0.25, 0.3)} size={38} />
        </g>
      )}
    </g>
  );
};
const viewFactory = (now: number) => (
  <g>
    <FactoryView now={now} />
    <FactoryOverlay now={now} />
  </g>
);

// ================================================================= B · the beach (the craving wave)
const B_KEYS: readonly CamKey[] = [[CUT_BEACH, 1.0, 1300, 540]];
const waveOf = (now: number) => {
  // builds (marlatt → builds), peaks, passes (crest moves right and sinks); repeats once while the surfers learn
  const a = T.builds - 0.4;
  const k = clamp01((now - a) / 7);
  const peak = now < T.aWave ? 0.12 + 0.1 * ease(now, T.endless, T.rising + 2) : now < a ? 0.22 : k < 0.45 ? lerp(0.22, 0.6, k / 0.45) : lerp(0.6, 0.12, (k - 0.45) / 0.55);
  const cx = now < a ? 0.25 : lerp(0.25, 0.85, k);
  if (now > T.surfing + 0.2) {
    const k2 = ((now - (T.surfing + 0.2)) / 9) % 1;
    return { peak: k2 < 0.45 ? lerp(0.15, 0.55, k2 / 0.45) : lerp(0.55, 0.15, (k2 - 0.45) / 0.55), cx: lerp(0.3, 0.5, k2) };
  }
  return { peak, cx };
};
const W0 = 900;
const W1 = BEACH_W + 80;
const BeachView: React.FC<{ readonly now: number }> = ({ now }) => {
  const w = waveOf(now);
  const crestX = W0 + w.cx * (W1 - W0);
  const crestY = SEA_Y - w.peak * 360;
  const surf = now > T.surfing + 0.2;
  return (
    <SafeShot now={now} keys={B_KEYS} worldW={BEACH_W}>
      <Beach>
        <Wave x0={W0} x1={W1} y={SEA_Y} peak={w.peak} cx={w.cx} now={now} />
        {surf ? (
          <g>
            <L kind="props">
              <Surfboard x={crestX} y={crestY - 6} rot={-8 + 10 * Math.sin(now)} s={0.8} />
            </L>
            <Lena x={crestX} y={crestY - 18} scale={1.0} expression="happy" leftArm={70} rightArm={70} />
          </g>
        ) : (
          <Lena x={560} y={FEET} scale={CAST_S} expression={now < T.notHow ? "worried" : "neutral"} leftArm={20} rightArm={20} sweat={now > T.rising && now < T.notHow ? 1 : 0} />
        )}
        {surf && (
          <L kind="props">
            <Surfboard x={520} y={FEET - 40} rot={-70} s={0.9} />
          </L>
        )}
        <HostLive now={now} x={surf ? 640 : 820} y={FEET} scale={HOST_S} pose="free" leftArm={20} rightArm={110} pointer="point" facing={1} />
      </Beach>
    </SafeShot>
  );
};
const BeachOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Chip x={1200} y={170} t="STEP 2 CHANGES EVERYTHING" p={win(now, T.changes, T.endless - 0.2, 0.3, 0.3)} size={48} fill="#fff1c9" />
    <HandCaption now={now} text="it feels endless…" start={T.endless} end={T.endless + 1.6} hide={T.notHow} x={1200} y={200} size={60} />
    <Chip x={1200} y={300} t="pressure keeps rising?" p={win(now, T.rising, T.marlatt - 0.3, 0.3, 0.3)} size={44} />
    {now > T.marlatt - 0.2 && now < T.builds - 0.3 && (
      <g opacity={win(now, T.marlatt, T.builds - 0.5, 0.3, 0.2)}>
        <NameTag x={1200} y={180} name="ALAN MARLATT" sub="psychologist · addiction + relapse" />
        <Chip x={1200} y={320} t="a craving = a wave" p={pop(now, T.aWave)} size={46} fill="#dff0f7" />
      </g>
    )}
    {now > T.builds - 0.3 && now < T.surfing && (
      <g opacity={win(now, T.builds, T.surfing - 0.1, 0.3, 0.3)}>
        {["builds", "peaks", "passes"].map((l, j) => (
          <Chip key={l} x={1000 + j * 330} y={300} t={l} p={pop(now, [T.builds, T.builds + 1.0, T.passes][j])} size={46} fill={["#fde2e4", "#fff1c9", "#dff0f7"][j]} />
        ))}
        <Chip x={1330} y={410} t="don't feed it · don't fight it" p={pop(now, T.builds + 2.4)} size={38} />
      </g>
    )}
    <Stamp now={now} at={T.surfing + 0.3} x={900} y={190} t="URGE SURFING" c={PAL.blue} out={T.y2009 - 0.3} size={60} />
    {now > T.y2009 - 0.2 && now < T.defeat && (
      <g opacity={win(now, T.y2009, T.defeat - 0.2, 0.3, 0.3)}>
        <g opacity={1 - ease(now, T.interesting, T.interesting + 0.4)}>
        <NameTag x={430} y={486} name="SARAH BOWEN + ALAN MARLATT" sub="2009 · student smokers" />
        <BarCard
          now={now}
          x={100}
          y={120}
          w={660}
          title="CIGARETTES, THE NEXT WEEK"
          max={1}
          labelW={250}
          p={pop(now, T.fewerCig - 0.4)}
          bars={[
            { label: "urge surfers", v: 0.45, c: PAL.blue, tag: "fewer", at: T.fewerCig + 0.4 },
            { label: "comparison", v: 0.8, c: PAL.orange, tag: "more", at: T.fewerCig + 1.0 },
          ]}
        />
        </g>
        <Chip x={430} y={260} t="urges: NOT weaker" p={pop(now, T.notWeaker)} size={42} fill="#fde2e4" />
        <Chip x={430} y={360} t="what they DID changed" p={pop(now, T.whatDid)} size={42} tick />
      </g>
    )}
    <Chip x={900} y={180} t="don't defeat the wave" p={win(now, T.defeat, CUT_VALUE + 1, 0.3, 0.3)} size={48} />
    <Stamp now={now} at={T.outlast} x={900} y={310} t="OUTLAST IT" c={PAL.blue} size={60} />
  </g>
);
const viewBeach = (now: number) => (
  <g>
    <BeachView now={now} />
    <BeachOverlay now={now} />
  </g>
);

// ================================================================= C · the value desk (orbitofrontal cortex)
const DESK = BRAIN.desk;
const GROUND = 965;
const V_KEYS: readonly CamKey[] = [[CUT_VALUE, 1.0, 2900, 540]];
const ValueView: React.FC<{ readonly now: number }> = ({ now }) => {
  const shrink = ease(now, T.glass + 0.4, T.glass + 2.6);
  const dull = 0.35 * ease(now, T.attention, T.attention + 2) + 0.4 * ease(now, T.worth, T.worth + 1.5);
  const lens = win(now, T.attention, T.months, 0.4, 0.4);
  const value = now < T.attention + 1.2 ? "★★★★★" : now < T.worth ? "★★" : "★";
  const brewer = win(now, T.brewer + 3, T.hating, 0.4, 0.5);
  return (
    <SafeShot now={now} keys={V_KEYS} worldW={BRAIN_W}>
      <Brainscape want={0.6} like={0.4} now={now}>
        <Ledger x={DESK} y={FEET - 262 - 145} s={0.85} item="SCROLLING" value={value} strike={ease(now, T.attention + 0.6, T.attention + 1.2) * (now < T.worth ? 1 : 0)} />
        {lens > 0.01 && (
          <g opacity={lens}>
            <Magnifier x={DESK + 130} y={FEET - 262 - 150} s={0.9} rot={-10} />
          </g>
        )}
        <GiantPhone x={2900} y={GROUND} h={lerp(440, 90, shrink)} now={now} dull={dull} glow={1 - 0.6 * shrink} />
        <Lena x={2600} y={GROUND} scale={CAST_S} opacity={1 - win(now, T.y2011 - 0.8, T.hating + 0.2, 0.4, 0.4)} expression={now < T.attention ? "neutral" : now < T.hating ? "worried" : "happy"} leftArm={20} rightArm={now > T.lecture && now < T.attention ? 120 + 15 * Math.sin(now * 10) : 20} />
        {brewer > 0.01 && <Scientist who="brewer" x={3620} y={GROUND} scale={CAST_S} facing={-1} opacity={brewer} expression="happy" leftArm={20} rightArm={20} />}
      </Brainscape>
    </SafeShot>
  );
};
const ValueOverlay: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <PersonIntro now={now} at={T.brewer - 0.2} dur={3.4} src="archive/sc/brewer.jpg" name="Judson Brewer" sub="psychiatrist · Brown University" credit="Photo: Judsonbrewer · CC BY-SA 4.0 · Wikimedia Commons" />
    <Chip x={1100} y={170} t="ORBITOFRONTAL CORTEX = the value desk" p={win(now, T.ofc, T.keepsPulling + 2, 0.3, 0.3)} size={42} fill="#fff1c9" />
    <Chip x={1100} y={170} t="stored value: scrolling = reward" p={win(now, T.equals - 0.4, T.lecture - 0.2, 0.3, 0.3)} size={42} />
    <Chip x={1100} y={170} t="lecture yourself → no update" p={win(now, T.lecture, T.attention - 0.2, 0.3, 0.3)} size={42} fill="#fde2e4" />
    <Chip x={1100} y={170} t="pay attention → it updates" p={win(now, T.attention, T.y2011 - 0.2, 0.3, 0.3)} size={42} tick />
    {now > T.y2011 - 0.2 && now < T.hating && (
      <g opacity={win(now, T.y2011, T.hating - 0.2, 0.3, 0.3)}>
        <BarCard
          now={now}
          x={160}
          y={90}
          w={700}
          title="STILL OFF CIGARETTES, MONTHS LATER"
          max={1}
          labelW={250}
          p={pop(now, T.y2011)}
          bars={[
            { label: "mindfulness", v: 0.8, c: PAL.blue, tag: "more", at: T.months },
            { label: "standard program", v: 0.35, c: PAL.orange, tag: "fewer", at: T.months + 0.8 },
          ]}
          note="2011 trial · Brewer's team"
        />
        <QuoteCard x={1230} y={200} lines={["smells like stinky cheese,", "tastes like chemicals"]} who="a smoker in the program" p={pop(now, T.cheese)} w={720} size={44} />
      </g>
    )}
    <Chip x={1100} y={170} t="not by hating it" p={win(now, T.hating, T.worth, 0.3, 0.3)} size={46} />
    <Stamp now={now} at={T.worth} x={1100} y={200} t="NOTICE WHAT IT'S WORTH" c={PAL.blue} out={T.machinery} size={44} />
    {now > T.machinery - 0.2 && (
      <g opacity={win(now, T.machinery, ACT5_END + 1, 0.3, 0.3)}>
        <Chip x={1100} y={120} t="5 LAWS OF EFFORTLESS SELF-CONTROL" p={pop(now, T.laws)} size={44} fill="#fff1c9" />
        <Chip x={1100} y={210} t="not motivational posters" p={pop(now, T.posters)} size={38} />
        <Chip x={1160} y={295} t="behavioral engineering" p={pop(now, T.glass - 1.2)} size={42} tick />
      </g>
    )}
  </g>
);
const viewValue = (now: number) => (
  <g>
    <ValueView now={now} />
    <ValueOverlay now={now} />
  </g>
);

const Act5Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain
    now={now}
    steps={[
      { until: CUT_BEACH, view: viewFactory, fill: { color: "#bfe8f7", x: 960, y: 540 } },
      { until: CUT_VALUE, view: viewBeach, fill: { color: "#f6d8e4", x: 960, y: 540 } },
      { until: ACT5_END + 999, view: viewValue, fill: { color: "#cfeaf7", x: 960, y: 540 } },
    ]}
  />
);
export const ACT5_SCENES = [mkScene("Act5", A0, ACT5_END, Act5Body)];

export const ACT5_SFX = [
  cue(A0 + 0.2, "swipe"),
  cue(T.oneSec, "pop-small"),
  cue(T.scrolling, "phone-buzz"),
  cue(T.seamless, "clank"),
  cue(T.gap, "ding"),
  cue(T.small, "deskbell"),
  cue(T.phone, "pop-small"),
  cue(T.pastry, "pop-small"),
  cue(T.badge, "notification"),
  cue(T.boredom, "pop-small"),
  cue(T.email, "pop-small"),
  cue(T.lonely, "pop-small"),
  cue(T.s2 - 0.4, "footsteps"),
  cue(T.reacts, "neuron-zap"),
  cue(T.chest, "pop"),
  cue(T.fingers, "click"),
  cue(T.lean, "pop-small"),
  cue(T.voltage, "clank"),
  cue(T.s3 - 0.4, "footsteps"),
  cue(T.sides, "swipe"),
  cue(T.e1, "pop"),
  cue(T.e2, "pop"),
  cue(T.e3, "pop"),
  cue(T.e4, "pop"),
  cue(T.shout + 2, "click"),
  cue(T.suit, "pop-small"),
  cue(T.ownVoice, "pop-small"),
  cue(T.compromise, "pop-small"),
  cue(T.s4 - 0.4, "footsteps"),
  cue(T.tap, "clank"),
  cue(T.drops, "power-down"),
  cue(T.went, "pop-small"),
  cue(T.thicker, "marker"),
  cue(CUT_BEACH - 0.5, "whoosh"),
  cue(CUT_BEACH + 0.3, "sea-waves-synth", 0.5),
  cue(T.rising, "pop"),
  cue(T.notHow, "click"),
  cue(T.marlatt, "pop-small"),
  cue(T.builds, "splash"),
  cue(T.passes, "whoosh-soft"),
  cue(T.surfing + 0.3, "heavenly-shimmer"),
  cue(T.y2009, "swipe"),
  cue(T.fewerCig + 0.4, "swipe"),
  cue(T.notWeaker, "pop"),
  cue(T.whatDid, "ding"),
  cue(T.defeat, "pop-small"),
  cue(T.outlast, "clank"),
  cue(CUT_VALUE - 0.5, "whoosh"),
  cue(T.brewer - 0.2, "camera-shutter"),
  cue(T.ofc, "pop"),
  cue(T.equals, "pop-small"),
  cue(T.lecture, "click"),
  cue(T.attention, "sparkle-twinkle"),
  cue(T.attention + 0.6, "marker"),
  cue(T.y2011, "swipe"),
  cue(T.months, "swipe"),
  cue(T.cheese, "splat"),
  cue(T.hating, "pop-small"),
  cue(T.worth, "clank"),
  cue(T.laws, "ding"),
  cue(T.posters, "pop-small"),
  cue(T.glass + 0.4, "power-down"),
];
