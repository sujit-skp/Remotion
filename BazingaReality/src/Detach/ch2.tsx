// Story 13 · ACT II — FAKE CALM (SEG 4–6), CH1_END → "…four invisible hooks currently buried in your psychology."
//  THE GALLERY OF FAKE CALM, one continuous glide left → right through four exhibits:
//  A  ARMOUR ("FAKE CALM"): the counterfeit stamp + a rattling pressure cooker; the social-media feed of slogans; the
//     15-second clip with a price tag; EXPRESSIVE SUPPRESSION — magma behind the visor; the Butler & Gross 2003 study card
//     and its three pairs (natural / reframe / suppress); the partner's blood-pressure gauge climbs.
//  B  THE HATCH ("SUPPRESSION"): Kai holds the steel hatch shut, water spraying at the seams; week · month · year; a spilled
//     coffee and the hatch blows off.
//  C  THE LOCKER ROOM ("AVOIDANCE"): Kai in the doorway, the four nevers; a "PEACE" sign taped on the door.
//  D  THE GLASS ("DETACHMENT"): rain on reinforced glass, Kai calm inside his field, INSIDE 21°; the three sentences
//     (indifference / suppression / detachment) and their three words; the blunt question → (dusk fill) the Pier.
import React from "react";
import { SfxCue } from "../ExtremeWealth/lib/sfx";
import { HAND_FONT, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { CH1_END } from "./ch1";
import { win } from "./lib/bits";
import { Chain, Gauge, ListRows, Panel } from "./lib/beats";
import { Kai, PAL, Person, Scientist } from "./lib/cast";
import { HostLive } from "./lib/host";
import { Src, clamp01, ease, lerp, pop } from "./lib/kit";
import { mkScene } from "./lib/scene";
import { Armour, GAL, GAL_W, Gallery } from "./lib/sets";
import { HandCaption, LabCard, Txt } from "./lib/ui";
import { CamKey, SafeShot } from "./lib/view";
import { at, endOf } from "./lib/words";

const A0 = CH1_END - 1;
export const T2 = {
  before: at("Before we build that space", A0),
  counterfeit: at("the counterfeit version", A0),
  confuse: at("if you confuse numbness", A0),
  cooker: at("a pressure cooker", A0),
  scroll: at("Scroll through social media", A0),
  never: at("Never care about anyone", A0),
  cold: at("Go cold", A0),
  zero: at("Show zero emotion", A0),
  pretend: at("Pretend nothing affects you", A0),
  clip: at("fifteen-second clip", A0),
  real: at("In real life", A0),
  expensive: at("most expensive psychological traps", A0),
  name: at("Psychologists have a precise name", A0),
  es: at("They call it expressive suppression", A0),
  fire: at("feeling the fire raging", A0),
  face: at("locking down your face", A0),
  stone: at("look like stone", A0),
  y2003: at("In 2003, Stanford researchers", A0),
  emotion: at("in the journal Emotion", A0),
  paired: at("They paired strangers", A0),
  natural: at("Some participants were allowed", A0),
  second: at("A second group", A0),
  third: at("And a third group", A0),
  ifNet: at("If the internet's version", A0),
  opposite: at("The exact opposite happened", A0),
  bp: at("The blood pressure of the person", A0),
  wired: at("Because humans are wired", A0),
  boiling: at("When you are boiling inside", A0),
  hatch: at("Suppression is a submarine hatch", A0),
  storm: at("The storm is already inside", A0),
  slam: at("slamming a steel door shut", A0),
  week: at("You look calm for a week", A0),
  minor: at("until one minor inconvenience", A0),
  coffee: at("a spilled cup of coffee", A0),
  blows: at("blows the hatch completely", A0),
  avoid: at("Avoidance is fleeing", A0),
  tell: at("You tell yourself", A0),
  close: at("never get close to anyone", A0),
  risks: at("never take real risks", A0),
  commit: at("never commit", A0),
  lose: at("never care enough to lose", A0),
  strength: at("That is not strength", A0),
  locker: at("locked yourself in the locker room", A0),
  peace: at("called it peace", A0),
  glass: at("True emotional detachment is reinforced glass", A0),
  see: at("You can see the storm clearly", A0),
  denied: at("Nothing is denied", A0),
  weather: at("Yet the weather outside", A0),
  indiff: at("Indifference says", A0),
  supp: at("Suppression says", A0),
  det: at("Detachment says", A0),
  brittle: at("Indifference is brittle", A0),
  exhausting: at("Suppression is exhausting", A0),
  immovable: at("Detachment is quiet", A0),
  blunt: at("Now ask yourself a blunt question", A0),
  because: at("Because before you can stand untouched", A0),
  hooks: at("four invisible hooks", A0),
};
const T = T2;
export const CH2_END = endOf("currently buried in your psychology.", A0) + 0.35;
const CUT_IN = CH1_END;

// ================================================================= the gallery (one long glide)
const ARM_FX = 900;
const HATCH_FX = 1950;
const LOCK_FX = 3250;
const GLASS_FX = 4420;
const KEYS: readonly CamKey[] = [
  [CUT_IN, 1.0, ARM_FX, 540],
  [T.es - 0.3, 1.0, ARM_FX, 540],
  [T.fire, 1.3, 860, 560],
  [T.y2003 - 0.4, 1.3, 860, 560],
  [T.y2003 + 0.4, 1.0, ARM_FX, 540],
  [T.hatch - 0.6, 1.0, ARM_FX, 540],
  [T.hatch + 0.6, 1.08, HATCH_FX, 540],
  [T.avoid - 0.6, 1.08, HATCH_FX, 540],
  [T.avoid + 0.6, 1.08, LOCK_FX, 540],
  [T.glass - 0.7, 1.08, LOCK_FX, 540],
  [T.glass + 0.5, 1.08, GLASS_FX, 540],
  [T.indiff - 0.4, 1.08, GLASS_FX, 540],
  [T.indiff + 0.4, 1.0, GLASS_FX, 540],
];
const ARM_X = GAL.armor - 60;
const HATCH_KAI = GAL.hatch - 330;
const LOCK_KAI = GAL.locker + 150;

/** The steel hatch cover flying off (drawn over the set's hatch). */
const HatchCover: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = ease(now, T.blows, T.blows + 1.1);
  if (k <= 0.01) return null;
  const x = GAL.hatch + 420 * k;
  const y = 430 - 260 * k + 300 * k * k;
  return (
    <g>
      <circle cx={GAL.hatch} cy={430} r={150} fill="#2d3142" stroke={PAL.ink} strokeWidth={2.4} />
      <g transform={`translate(${x} ${y}) rotate(${k * 260})`} opacity={1 - ease(now, T.blows + 0.9, T.blows + 1.4)}>
        <circle r={150} fill="#8995aa" stroke={PAL.ink} strokeWidth={2.4} />
        <path d="M -90 0 L 90 0 M 0 -90 L 0 90" stroke="#4f596b" strokeWidth={14} />
      </g>
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i / 10) * Math.PI * 2;
        const r = 160 + 260 * k;
        return <path key={i} d={`M ${GAL.hatch + Math.cos(a) * 120} ${430 + Math.sin(a) * 120} L ${GAL.hatch + Math.cos(a) * r} ${430 + Math.sin(a) * r + 80 * k}`} stroke="#5aa9e6" strokeWidth={12} strokeLinecap="round" opacity={0.85 * (1 - ease(now, T.blows + 1.0, T.avoid))} />;
      })}
    </g>
  );
};

const GalleryView: React.FC<{ readonly now: number }> = ({ now }) => {
  const spray = win(now, T.storm, T.blows, 0.6, 0.2);
  const boil = ease(now, T.fire, T.fire + 1) * (1 - ease(now, T.hatch, T.hatch + 1)) + 0.25;
  const cracks = 0.3 + 0.7 * Math.max(ease(now, T.fire, T.fire + 1), ease(now, T.boiling, T.boiling + 1));
  const cooker = win(now, T.cooker - 0.2, T.scroll + 0.4, 0.3, 0.4);
  const pushing = now > T.slam - 0.3 && now < T.blows;
  const blown = now > T.blows;
  const lockerOpen = ease(now, T.avoid + 0.2, T.avoid + 0.9);
  const peace = pop(now, T.peace);
  const fieldOn = ease(now, T.glass + 0.4, T.glass + 1.4);
  const thermo = pop(now, T.weather);
  return (
    <SafeShot now={now} keys={KEYS} worldW={GAL_W}>
      <Gallery spray={spray} rain={now * 0.6}>
        {/* A: armour + pressure cooker */}
        <Armour x={ARM_X} y={905} s={1.5} boil={now * boil} cracks={cracks} />
        {cooker > 0.01 && (
          <g opacity={cooker} transform={`translate(${ARM_X + 330} ${905}) rotate(${Math.sin(now * 30) * 2})`}>
            <rect x={-80} y={-150} width={160} height={150} rx={22} fill="#9aa5b8" stroke={PAL.ink} strokeWidth={2.4} />
            <rect x={-96} y={-170} width={192} height={30} rx={10} fill="#5c6672" stroke={PAL.ink} strokeWidth={2.4} />
            <rect x={-12} y={-210} width={24} height={42} rx={6} fill="#2d3142" stroke={PAL.ink} strokeWidth={2.4} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${-6 + i * 6} -220 q ${-30 + i * 30} -40 ${i * 14 - 14} -${90 + 20 * Math.sin(now * 5 + i)}`} stroke="#fffaf0" strokeWidth={10} strokeLinecap="round" fill="none" opacity={0.8} />
            ))}
          </g>
        )}
        <Kai x={ARM_X - 340} y={905} scale={1.5} facing={1} expression={now > T.opposite && now < T.hatch ? "shock" : "neutral"} opacity={now < T.hatch - 0.4 ? 1 : 0} />
        {/* B: hatch */}
        <HatchCover now={now} />
        <Kai x={HATCH_KAI + (blown ? -lerp(0, 120, ease(now, T.blows, T.blows + 0.6)) : 0)} y={905} scale={1.5} facing={1} expression={blown ? "shock" : pushing ? "worried" : "neutral"} leftArm={pushing ? 95 : 20} rightArm={pushing ? 95 : 20} sweat={pushing ? 2 : 0} opacity={now > T.hatch - 0.6 && now < T.avoid + 0.2 ? 1 : 0} />
        {/* C: locker room doorway */}
        {lockerOpen > 0.01 && (
          <g>
            <rect x={GAL.locker + 40} y={905 - 500} width={220} height={500} fill="#3d405b" stroke={PAL.ink} strokeWidth={2.2} />
            <path d={`M ${GAL.locker + 40} ${905 - 500} L ${GAL.locker + 40 - 120 * lockerOpen} ${905 - 470} L ${GAL.locker + 40 - 120 * lockerOpen} ${905 + 20} L ${GAL.locker + 40} ${905}`} fill="#b5703e" stroke={PAL.ink} strokeWidth={2.2} />
          </g>
        )}
        <Kai x={LOCK_KAI} y={905} scale={1.45} expression="worried" crossedArms opacity={now > T.avoid + 0.4 && now < T.glass + 0.2 ? 1 : 0} />
        {peace > 0.01 && now < T.glass + 0.4 && (
          <g transform={`translate(${GAL.locker - 200} ${905 - 520}) rotate(-6) scale(${Math.min(1.1, peace)})`}>
            <rect x={-100} y={-44} width={200} height={88} rx={8} fill="#fff2a8" stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={0} y={14} t="PEACE" size={46} color={PAL.navy} />
          </g>
        )}
        {/* D: glass */}
        <Kai x={GAL.glass + 120} y={905} scale={1.5} expression="happy" field={fieldOn} fieldPulse={now} opacity={now > T.glass - 0.2 ? 1 : 0} />
        {thermo > 0.01 && (
          <g transform={`translate(${GAL.glass + 500} ${905 - 330}) scale(${Math.min(1.1, thermo)})`}>
            <rect x={-90} y={-110} width={180} height={220} rx={24} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
            <Txt x={0} y={-60} t="INSIDE" size={30} color={PAL.navy} />
            <Txt x={0} y={30} t="21°" size={80} color={PAL.teal} />
          </g>
        )}
        <HostLive now={now} x={GAL.glass - 620} y={905} scale={0.66} pose="free" leftArm={20} rightArm={115} pointer="point" facing={1} mood="happy" opacity={now > T.indiff - 0.4 ? 1 : 0} />
      </Gallery>
    </SafeShot>
  );
};

/** The Butler & Gross 2003 design: three pairs at a table; the suppressor's partner's gauge climbs. */
const Pair: React.FC<{ readonly kind: 0 | 1 | 2; readonly now: number }> = ({ kind, now }) => (
  <g>
    <rect x={-200} y={780} width={2400} height={500} fill="#cfae86" stroke="none" />
    <rect x={560} y={600} width={800} height={36} rx={10} fill="#e7c9a0" />
    <rect x={600} y={636} width={22} height={300} fill="#a9744f" />
    <rect x={1298} y={636} width={22} height={300} fill="#a9744f" />
    <Person n={kind * 2} x={420} y={1000} scale={2.0} expression={kind === 2 ? "neutral" : kind === 1 ? "happy" : "sad"} />
    <Person n={kind * 2 + 1} x={1500} y={1000} scale={2.0} facing={-1} expression={kind === 2 && now > T.bp ? "worried" : "neutral"} />
    {kind === 2 && <rect x={330} y={190} width={180} height={40} rx={12} fill="#9aa5b8" opacity={0.85} />}
  </g>
);
const GalleryOverlay: React.FC<{ readonly now: number }> = ({ now }) => {
  const stamp = pop(now, T.counterfeit);
  const stampO = 1 - ease(now, T.scroll - 0.3, T.scroll);
  const feed = win(now, T.scroll - 0.1, T.name - 0.3, 0.4, 0.4);
  const study = win(now, T.y2003 - 0.1, T.wired - 0.3, 0.4, 0.4);
  const pairs = ease(now, T.paired, T.paired + 0.4);
  const week = win(now, T.week, T.blows + 0.6, 0.3, 0.3);
  const nevers = win(now, T.tell, T.glass - 0.4, 0.3, 0.4);
  const says = win(now, T.indiff - 0.1, T.blunt - 0.2, 0.4, 0.4);
  const cols = [
    { h: "INDIFFERENCE", q: ["“I don't care what", "happens to anything.”"], w: "brittle", at: T.indiff, wAt: T.brittle, c: "#cfd8ee" },
    { h: "SUPPRESSION", q: ["“I'm dying inside, but", "you'll never see it.”"], w: "exhausting", at: T.supp, wAt: T.exhausting, c: "#f3d8c8" },
    { h: "DETACHMENT", q: ["“I care. I see it clearly.", "I won't be owned by it.”"], w: "immovable", at: T.det, wAt: T.immovable, c: "#d7eef0" },
  ];
  return (
    <g>
      {stamp > 0.01 && stampO > 0.01 && (
        <g opacity={stampO} transform={`translate(1340 250) rotate(-8) scale(${1.6 - 0.6 * Math.min(1, stamp)})`}>
          <rect x={-250} y={-60} width={500} height={120} rx={16} fill="none" stroke={PAL.bad} strokeWidth={10} />
          <Txt x={0} y={24} t="COUNTERFEIT" size={68} color={PAL.bad} />
        </g>
      )}
      {now > T.cooker && now < T.scroll && <HandCaption now={now} text="a pressure cooker" start={T.cooker} end={T.cooker + 1} hide={T.scroll - 0.2} x={1500} y={460} size={58} light={false} />}
      {feed > 0.01 && (
        <g opacity={feed} transform={`translate(${(1 - feed) * 260} 0)`}>
          <rect x={1210} y={90} width={520} height={900} rx={56} fill={PAL.navy} stroke={PAL.ink} strokeWidth={3} />
          <rect x={1236} y={130} width={468} height={820} rx={26} fill="#1d2433" stroke={PAL.ink} strokeWidth={2} />
          {[
            { t: "Never care about anyone.", at: T.never },
            { t: "Go cold.", at: T.cold },
            { t: "Show zero emotion.", at: T.zero },
            { t: "Pretend nothing affects you.", at: T.pretend },
          ].map((p, i) =>
            pop(now, p.at) > 0.01 ? (
              <g key={p.t} opacity={clamp01(pop(now, p.at) * 1.6)}>
                <rect x={1256} y={150 + i * 150} width={428} height={128} rx={18} fill="#2d3142" stroke={PAL.ink} strokeWidth={2} />
                <text x={1470} y={226 + i * 150} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={p.t.length > 20 ? 28 : 38} fill="#fdf6e3" stroke="none">
                  {p.t.toUpperCase()}
                </text>
              </g>
            ) : null,
          )}
          {now > T.clip && (
            <g>
              <rect x={1256} y={760} width={428} height={90} rx={18} fill="#2d3142" />
              {Array.from({ length: 22 }, (_, i) => (
                <rect key={i} x={1276 + i * 18} y={805 - (10 + 30 * Math.abs(Math.sin(now * 8 + i))) / 2} width={10} height={10 + 30 * Math.abs(Math.sin(now * 8 + i))} fill="#8d6a9f" stroke="none" />
              ))}
              <Txt x={1470} y={900} t="0:15 · dark bass" size={30} color="#bfc6d8" />
            </g>
          )}
          {now > T.expensive && (
            <g transform={`translate(1600 760) rotate(10) scale(${Math.min(1.1, pop(now, T.expensive))})`}>
              <path d="M -110 -50 L 90 -50 L 130 0 L 90 50 L -110 50 Z" fill={PAL.mustard} stroke={PAL.ink} strokeWidth={3} />
              <circle cx={96} cy={0} r={10} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2} />
              <Txt x={-10} y={16} t="$$$$" size={48} color={PAL.ink} />
            </g>
          )}
        </g>
      )}
      {now > T.es && now < T.y2003 && (
        <g opacity={win(now, T.es, T.y2003 - 0.3, 0.3, 0.3)}>
          <rect x={1100} y={120} width={720} height={100} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1460} y={188} t="EXPRESSIVE SUPPRESSION" size={46} color={PAL.navy} />
          <ListRows
            now={now}
            x={1180}
            y={330}
            gap={86}
            size={44}
            color={PAL.ink}
            hand
            rows={[
              { t: "fire inside the chest", at: T.fire, c: PAL.bad },
              { t: "face locked", at: T.face },
              { t: "voice flat, look like stone", at: T.stone },
            ]}
          />
        </g>
      )}
      {study > 0.01 && (
        <g opacity={study}>
          <rect x={0} y={0} width={1920} height={1080} fill="#2f3a56" opacity={0.92} stroke="none" />
          <LabCard x={960} y={60} badge="2003 · THE JOURNAL EMOTION" title="Butler, Gross & colleagues · Stanford" line="strangers in pairs talk about something upsetting" w={1260} accent={PAL.plum} />
          {(
            [
              { h: "NATURAL", at: T.natural },
              { h: "REFRAME", at: T.second },
              { h: "SUPPRESS", at: T.third },
            ] as const
          ).map((c, i) => (
            <Panel key={c.h} x={110 + i * 580} y={360} w={540} h={400} p={pairs * pop(now, c.at)} title={c.h} color={i === 2 ? "#f3d8c8" : "#f6e7cf"}>
              <Pair kind={i as 0 | 1 | 2} now={now} />
            </Panel>
          ))}
          <Gauge x={1540} y={950} r={90} v={0.25 + 0.65 * ease(now, T.bp + 0.4, T.bp + 1.6)} label="partner's blood pressure" p={pop(now, T.bp)} />
          {now > T.opposite && <Txt x={560} y={900} t="THE EXACT OPPOSITE" size={60} color="#ffd75e" />}
          <Src x={560} y={990} t="Butler et al. · Emotion · 2003" p={pop(now, T.emotion)} />
        </g>
      )}
      <HandCaption now={now} text="humans detect fake calm" start={T.wired + 0.2} end={T.wired + 1.6} hide={T.hatch - 0.3} x={1440} y={200} size={60} light={false} />
      {week > 0.01 && (
        <g opacity={week}>
          {["a week", "a month", "a year"].map((w, i) => (
            <g key={w} opacity={pop(now, T.week + 0.6 + i * 0.5) > 0 ? 1 : 0}>
              <rect x={1320 + i * 190} y={110} width={170} height={70} rx={20} fill={PAL.paper} stroke={PAL.ink} strokeWidth={2.4} />
              <Txt x={1405 + i * 190} y={158} t={w} size={32} color={PAL.navy} />
            </g>
          ))}
          {now > T.coffee && (
            <g transform={`translate(1380 840) rotate(${lerp(0, 70, ease(now, T.coffee, T.coffee + 0.5))})`}>
              <path d="M -50 -60 L 50 -60 L 40 60 L -40 60 Z" fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
              <path d="M 50 -30 q 40 0 36 30 q -4 28 -40 26" fill="none" stroke={PAL.ink} strokeWidth={6} />
              <path d={`M -44 -60 q 40 -20 88 0`} fill="#7a5236" stroke="none" opacity={1 - ease(now, T.coffee + 0.2, T.coffee + 0.6)} />
            </g>
          )}
          {now > T.coffee + 0.4 && <ellipse cx={1470} cy={905} rx={150 * ease(now, T.coffee + 0.3, T.coffee + 0.9)} ry={22} fill="#7a5236" stroke={PAL.ink} strokeWidth={2} />}
        </g>
      )}
      {nevers > 0.01 && (
        <g opacity={nevers}>
          <rect x={1220} y={140} width={620} height={500} rx={26} fill={PAL.paper} stroke={PAL.ink} strokeWidth={3} />
          <Txt x={1530} y={210} t="'DETACHED'?" size={50} color={PAL.navy} />
          <ListRows
            now={now}
            x={1300}
            y={300}
            gap={78}
            size={40}
            color={PAL.ink}
            hand
            rows={[
              { t: "never get close", at: T.close },
              { t: "never take risks", at: T.risks },
              { t: "never commit", at: T.commit },
              { t: "never care enough to lose", at: T.lose },
            ]}
          />
          {now > T.strength && <Txt x={1530} y={610} t="NOT STRENGTH" size={44} color={PAL.bad} />}
        </g>
      )}
      <HandCaption now={now} text="the weather outside ≠ the temperature inside" start={T.weather} end={T.weather + 2.2} hide={T.indiff - 0.3} x={960} y={86} size={44} />
      {says > 0.01 && (
        <g opacity={says}>
          <rect x={0} y={0} width={1920} height={1080} fill="#2f3a56" opacity={0.92} stroke="none" />
          {cols.map((c, i) => {
            const p = pop(now, c.at);
            if (p <= 0.01) return null;
            const x = 340 + i * 620;
            return (
              <g key={c.h} transform={`translate(${x} 330) scale(${0.7 + 0.3 * Math.min(1, p)})`} opacity={clamp01(p * 1.6)}>
                <rect x={-280} y={-200} width={560} height={420} rx={26} fill={c.c} stroke={PAL.ink} strokeWidth={3} />
                <Txt x={0} y={-130} t={c.h} size={46} color={PAL.navy} />
                {c.q.map((l, j) => (
                  <text key={l} x={0} y={-50 + j * 56} textAnchor="middle" fontFamily={HAND_FONT} fontSize={38} fill={PAL.ink} stroke="none">
                    {l}
                  </text>
                ))}
                {now > c.wAt && (
                  <g transform={`scale(${Math.min(1.1, pop(now, c.wAt))})`}>
                    <rect x={-150} y={110} width={300} height={74} rx={24} fill={i === 2 ? PAL.teal : PAL.bad} stroke={PAL.ink} strokeWidth={2.4} />
                    <Txt x={0} y={160} t={c.w} size={40} color={PAL.paper} />
                  </g>
                )}
              </g>
            );
          })}
        </g>
      )}
      <HandCaption now={now} text="why do so few adults have it?" start={T.blunt + 1.2} end={T.blunt + 3} hide={T.hooks + 0.6} x={960} y={112} size={56} light={false} />
    </g>
  );
};
const viewGallery = (now: number) => (
  <g>
    <GalleryView now={now} />
    <GalleryOverlay now={now} />
  </g>
);
void Scientist;

const Body: React.FC<{ readonly now: number }> = ({ now }) => (
  <Chain now={now} steps={[{ until: CH2_END + 999, view: viewGallery }]} />
);
export const CH2_SCENES = [mkScene("Act2-FakeCalm", CH1_END, CH2_END, Body)];

const t = (a: number, name: SfxCue["name"], gain?: number): SfxCue => ({ at: a, name, ...(gain !== undefined ? { gain } : {}) });
export const CH2_SFX: SfxCue[] = [
  t(CUT_IN + 0.1, "whoosh-soft"),
  t(T.counterfeit, "slam"),
  t(T.cooker, "squeak"),
  t(T.scroll - 0.1, "swipe"),
  t(T.never, "notification"),
  t(T.cold, "pop-small"),
  t(T.zero, "pop-small"),
  t(T.pretend, "pop-small"),
  t(T.clip, "click"),
  t(T.expensive, "clink"),
  t(T.es, "swipe"),
  t(T.fire, "pop"),
  t(T.face, "click"),
  t(T.stone, "stone-grind"),
  t(T.y2003 - 0.1, "whoosh-soft"),
  t(T.emotion, "pop-small"),
  t(T.natural, "pop"),
  t(T.second, "pop"),
  t(T.third, "pop"),
  t(T.opposite, "ding"),
  t(T.bp + 0.4, "squeak"),
  t(T.wired + 0.2, "marker"),
  t(T.hatch - 0.4, "whoosh-soft"),
  t(T.storm, "spray"),
  t(T.slam, "clank"),
  t(T.week + 0.6, "click"),
  t(T.week + 1.1, "click"),
  t(T.week + 1.6, "click"),
  t(T.coffee, "splash"),
  t(T.blows, "boom"),
  t(T.avoid - 0.4, "whoosh-soft"),
  t(T.avoid + 0.2, "creak"),
  t(T.close, "pop-small"),
  t(T.risks, "pop-small"),
  t(T.commit, "pop-small"),
  t(T.lose, "pop-small"),
  t(T.strength, "pop"),
  t(T.peace, "marker"),
  t(T.glass - 0.5, "whoosh-soft"),
  t(T.glass + 0.4, "heavenly-shimmer"),
  t(T.weather, "ding"),
  t(T.indiff, "swipe"),
  t(T.supp, "swipe"),
  t(T.det, "swipe"),
  t(T.brittle, "pop"),
  t(T.exhausting, "pop"),
  t(T.immovable, "sparkle-twinkle"),
  t(T.blunt + 1.2, "marker"),
];
