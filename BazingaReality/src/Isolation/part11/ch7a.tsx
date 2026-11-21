// Story 09 · Ch 7 "Your peace" (start): "Remember Siffre…" → "But you can be isolated with other people too."
// (≈ 1770.2 → 1936.5 s; Part 11 ends 1796.12, Part 12 = 1796.12–1956.10). Script: script-beats.md Ch 7.
//  F  1972 · MIDNIGHT CAVE, TEXAS: Siffre back at a camp (the cave set, a redder lamp), 205 DAYS, 36 h awake + 12 h asleep
//     ≈ a 48-hour day (a sun rises and sets twice), his memory frays, a mouse (gently), "Desolation overwhelms me."
//  G  1964–65 · NICE: Josie Laures 88 days, Antoine Senni ≈ 4 months; 36 h awake · 12–14 h asleep; no dawn, no dusk
//  H  1989 · NEW MEXICO: maybe it was the cold? Follini (name card, no free photo) in the warm Plexiglas module: 20 × 12 ft,
//     30 ft down, 69 °F, guitar · computer · two mice (Giuseppe + Nicoletta), frogs + grasshoppers; Pioneer Frontier
//     Explorations, NASA interested; picked from ≈ 20; days stretch toward 48 h; cycle stopped, −17 lb; out May 22 after
//     ≈ 130 days — by her count, March; freezing vs cosy, same clock; a crew for Mars
// Facts: review.md (Cabinet 2008; TIME 1989; Wikipedia: Michel Siffre, Stefania Follini).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import { CH6_END } from "../part10/ch6";
import { CAMP_CAM, CAMP_SIFFRE, CaveWorld, SIFFRE_SCALE } from "../part1/ch1";
import { Chip, NameTagPop, Svg } from "../lib/bits";
import { Follini, PAL, Person, Siffre } from "../lib/cast";
import { HostLive } from "../lib/host";
import { BUNKER, BUNKER_W, Bunker, CAVE, FEET, O } from "../lib/places";
import { EraBadge, HandCaption, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH6_END;
const T = {
  remember: at("Remember Siffre, the man who lost", A0),
  more: at("He went back for more", A0),
  y1972: at("In 1972 he spent", A0),
  days205: at("two hundred and five days", A0),
  twice: at("This time, twice", A0),
  awake: at("He stayed awake for about thirty-six", A0),
  day48: at("A forty-eight-hour day", A0),
  frayed: at("His memory frayed", A0),
  later: at("He later said that after a day or two", A0),
  mouse: at("a mouse appeared in the cave", A0),
  survive: at("It didn't survive", A0),
  diary: at("Desolation overwhelms me", A0),
  diaryEnd: endOf("Desolation overwhelms me", A0),
  others: at("Siffre also sent other volunteers", A0),
  laures: at("Josie Laures stayed below", A0),
  senni: at("Antoine Senni stayed", A0),
  pattern: at("Some of the people he studied", A0),
  hours: at("Around thirty-six hours awake, then twelve", A0),
  inside: at("And from the inside", A0),
  dawn: at("No dawn", A0),
  dusk: at("No dusk", A0),
  ordinary: at("Just one more long, ordinary day", A0),
  cold: at("Maybe the cold was the problem", A0),
  wet: at("Maybe it was the wet, freezing dark", A0),
  y1989: at("So in January 1989", A0),
  follini: at("Stefania Follini", A0),
  module: at("A Plexiglas module", A0),
  carlsbad: at("a cave near Carlsbad", A0),
  degrees: at("a steady sixty-nine degrees", A0),
  guitar: at("She had a guitar", A0),
  computer: at("a computer that was her only link", A0),
  mice: at("two pet mice", A0),
  frogs: at("a few frogs and grasshoppers", A0),
  pioneer: at("The project was run by", A0),
  space: at("Long space flights would mean", A0),
  picked: at("She was picked from", A0),
  comfort: at("Comfort didn't save her clock", A0),
  longer: at("Her days grew longer", A0),
  toward48: at("they stretched toward forty-eight", A0),
  body: at("Her body changed too", A0),
  cycle: at("Her menstrual cycle stopped", A0),
  out: at("She came out on May twenty-second", A0),
  march: at("By her own count, it was still only March", A0),
  twoCaves: at("Two completely different caves", A0),
  freezing: at("One freezing, one cosy", A0),
  same: at("And the same thing happened in both", A0),
  mars: at("But a real trip to Mars", A0),
  crew: at("It would be a crew", A0),
  soFar: at("So far, almost every story", A0),
  withOthers: at("But you can be isolated with other people", A0),
  next: at("On September twenty-sixth, 1991", A0),
};
export const CH7A_END = T.next - 0.3;
const B = {
  nice: T.others - 0.3,
  follini: T.cold - 0.3,
  split: T.twoCaves - 0.3,
};

// ================================================================ F · 1972, Midnight Cave
const CAMP_KEYS: readonly CamKey[] = [[0, 1, CAMP_CAM.fx, CAMP_CAM.fy]];
const TexasScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sunK = clamp01((now - T.day48) / 4);
  const mouseK = clamp01((now - T.mouse) / 4);
  const mouseGone = smooth(ramp(now, T.survive, T.survive + 1));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.4))}>
          <CaveWorld
            now={now}
            keys={CAMP_KEYS}
            hostMood={now > T.survive ? "worried" : "thinking"}
            siffre={<Siffre x={CAMP_SIFFRE.x} y={CAVE.floor} scale={SIFFRE_SCALE} expression={now > T.frayed ? "worried" : "neutral"} leftArm={14} rightArm={now > T.mouse + 1 && now < T.survive ? 70 : 30} />}
          >
            {/* a small mouse crosses the ice (gently, no close-up) */}
            {mouseK > 0 && mouseGone < 1 && (
              <g transform={`translate(${lerp(1900, CAMP_SIFFRE.x + 150, smooth(mouseK))} ${CAVE.floor - 14})`} opacity={1 - mouseGone} {...O}>
                <path d="M -24 6 Q -44 0 -50 -14" fill="none" strokeWidth={2} />
                <ellipse cx={0} cy={0} rx={24} ry={14} fill="#d9d2c8" />
                <circle cx={20} cy={-8} r={9} fill="#d9d2c8" />
                <circle cx={18} cy={-18} r={5} fill="#f4c6c6" />
              </g>
            )}
          </CaveWorld>
          {/* a redder lamp: this is another cave */}
          <rect x={0} y={0} width={1920} height={1080} fill="#b5523b" opacity={0.12} stroke="none" />
        </g>
        <EraBadge text="1972 · MIDNIGHT CAVE, TEXAS" pop={smooth(ramp(now, T.y1972, T.y1972 + 0.4))} />
        <NameTagPop now={now} at={T.remember + 0.6} x={640} y={330} name="Michel Siffre" sub="back underground" />
        <Chip x={1260} y={180} t="205 DAYS ALONE" p={popAt(now, T.days205) * (1 - smooth(ramp(now, T.awake - 0.3, T.awake)))} size={36} />
        {now > T.awake - 0.1 && now < T.frayed && (
          <g transform={`translate(1200 230) scale(${Math.min(1.06, popAt(now, T.awake))})`} {...O}>
            <rect x={-380} y={-90} width={760} height={190} rx={18} fill={PAL.paper} strokeWidth={3} />
            <rect x={-340} y={-40} width={460} height={50} rx={10} fill={PAL.mustard} />
            <rect x={120} y={-40} width={220} height={50} rx={10} fill={PAL.navy} />
            <Txt x={-110} y={-6} t="≈ 36 H AWAKE" size={24} />
            <Txt x={230} y={-6} t="≈ 12 H ASLEEP" size={22} color={PAL.paper} />
            {now > T.day48 && <Txt x={0} y={70} t="= A 48-HOUR DAY (TWICE)" size={28} color={PAL.coral} />}
          </g>
        )}
        {sunK > 0 && sunK < 1 && (
          <g opacity={1 - smooth(ramp(sunK, 0.85, 1))}>
            {[0, 1].map((k) => {
              const u = clamp01(sunK * 2 - k);
              return u > 0 && u < 1 ? <circle key={k} cx={lerp(1000, 1700, u)} cy={500 - Math.sin(u * Math.PI) * 120} r={30} fill="#ffd166" stroke={INK} strokeWidth={2} /> : null;
            })}
          </g>
        )}
        <Chip x={1200} y={470} t="HE HAD NO IDEA" p={popAt(now, T.day48 + 2.2) * (1 - smooth(ramp(now, T.frayed - 0.3, T.frayed)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={1260} y={180} t="HIS MEMORY FRAYED" p={popAt(now, T.frayed) * (1 - smooth(ramp(now, T.mouse - 0.3, T.mouse)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={1260} y={180} t="≈ DAY 160: A MOUSE" p={popAt(now, T.mouse) * (1 - smooth(ramp(now, T.survive - 0.3, T.survive)))} size={32} />
        <HandCaption now={now} text="“Desolation overwhelms me.”" start={T.diary} end={T.diaryEnd} hide={B.nice} x={1260} y={190} size={56} />
        <Chip x={1260} y={270} t="HIS DIARY" p={popAt(now, T.diary)} size={24} />
        {now > T.frayed && now < T.mouse && (
          <g transform="translate(1200 360)" {...O}>
            <rect x={-150} y={-90} width={300} height={180} rx={8} fill="#fffbea" strokeWidth={3} />
            {[0, 1, 2, 3].map((k) => (
              <path key={k} d={`M -120 ${-50 + k * 32} L ${110 - (k % 2) * 40} ${-50 + k * 32}`} stroke="#5c6672" strokeWidth={4} opacity={1 - clamp01((now - T.later - k * 0.7) / 0.8)} />
            ))}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · Nice, 1964–65
const NiceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const night = now > T.inside;
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.nice, B.nice + 0.35))}>
          {/* a cave mouth in the hills of the south of France */}
          <path d={`M -20 ${FEET} L 300 420 L 640 600 L 980 380 L 1320 620 L 1600 460 L 1940 ${FEET} Z`} fill="#c9b2d9" {...O} />
          <rect x={-20} y={FEET} width={1960} height={200} fill="#e2d8c3" {...O} />
          {[540, 1180].map((x) => (
            <g key={x} {...O}>
              <path d={`M ${x - 170} ${FEET} Q ${x - 170} ${FEET - 300} ${x} ${FEET - 310} Q ${x + 170} ${FEET - 300} ${x + 170} ${FEET} Z`} fill="#33416e" />
            </g>
          ))}
          <Person x={540} y={FEET} scale={1.15} n={3} expression="neutral" leftArm={14} rightArm={14} />
          <Person x={1180} y={FEET} scale={1.15} n={2} expression="neutral" leftArm={14} rightArm={14} />
          <HostLive now={now} x={1760} y={FEET} scale={0.62} mood="thinking" />
        </g>
        <EraBadge text="1964–65 · CAVES NEAR NICE" pop={smooth(ramp(now, T.others, T.others + 0.4))} />
        <g opacity={1 - smooth(ramp(now, T.pattern - 0.3, T.pattern))}>
          <NameTagPop now={now} at={T.laures} x={540} y={300} name="Josie Laures" sub="88 days" />
          <NameTagPop now={now} at={T.senni} x={1180} y={300} name="Antoine Senni" sub="≈ 4 months" />
        </g>
        {now > T.hours - 0.1 && (
          <g transform={`translate(1120 160) scale(${Math.min(1.06, popAt(now, T.hours))})`} {...O}>
            <rect x={-380} y={-50} width={760} height={100} rx={16} fill={PAL.paper} strokeWidth={3} />
            <rect x={-350} y={-26} width={440} height={50} rx={10} fill={PAL.mustard} />
            <rect x={100} y={-26} width={250} height={50} rx={10} fill={PAL.navy} />
            <Txt x={-130} y={10} t="≈ 36 H AWAKE" size={24} />
            <Txt x={225} y={10} t="12–14 H ASLEEP" size={22} color={PAL.paper} />
          </g>
        )}
        <Chip x={960} y={260} t="THE SAME PATTERN AS TEXAS" p={popAt(now, T.pattern + 0.5) * (1 - smooth(ramp(now, T.inside - 0.3, T.inside)))} size={28} />
        {night && (
          <g>
            <Chip x={760} y={260} t="NO DAWN" p={popAt(now, T.dawn)} size={32} color={PAL.paper} fill={PAL.navy} />
            <Chip x={1080} y={260} t="NO DUSK" p={popAt(now, T.dusk)} size={32} color={PAL.paper} fill={PAL.navy} />
            <HandCaption now={now} text="just one more long, ordinary day" start={T.ordinary} end={T.ordinary + 2.2} x={960} y={1000} size={50} light={false} />
            {frame % 40 < 20 && <circle cx={540} cy={FEET - 330} r={10} fill="#ffe58a" stroke={INK} strokeWidth={2} />}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · Follini's module, 1989
const BK_KEYS: readonly CamKey[] = [
  [B.follini, 1, 960, 540],
  [B.follini + 3, 1, 960, 540],
  [B.follini + 6, 1, 1600, 540],
];
const FolliniScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const cam = safeCam(now, BK_KEYS, BUNKER_W);
  const sx = (x: number) => x - cam.fx + 960;
  const stretch = smooth(ramp(now, T.longer, T.toward48 + 1.5));
  const split = smooth(ramp(now, T.twoCaves - 0.2, T.twoCaves + 0.4));
  const crew = smooth(ramp(now, T.crew, T.crew + 1.2));
  const ring = (t: number, x: number, y: number, r: number) => {
    const k = smooth(ramp(now, t, t + 0.4)) * (1 - smooth(ramp(now, T.pioneer - 0.3, T.pioneer)));
    return k > 0 ? <circle cx={x} cy={y} r={r} fill="none" stroke={PAL.orange} strokeWidth={6} strokeDasharray="14 10" opacity={k} /> : null;
  };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.follini, B.follini + 0.35)) * (1 - split)}>
          <SafeShot now={now} keys={BK_KEYS} worldW={BUNKER_W}>
            <Bunker>
              <Follini x={BUNKER.follini} y={FEET} scale={1.25} expression={now > T.march ? "shock" : now > T.comfort ? "worried" : "happy"} leftArm={14} rightArm={now > T.guitar && now < T.pioneer ? 70 : 14} />
              {/* the two pet mice by the desk */}
              {[0, 1].map((k) => (
                <g key={k} transform={`translate(${BUNKER.desk - 140 + k * 50} ${FEET - 238})`} {...O}>
                  <ellipse cx={0} cy={0} rx={16} ry={10} fill="#e9e1d6" />
                  <circle cx={12} cy={-6} r={6} fill="#e9e1d6" />
                </g>
              ))}
              {ring(T.guitar, BUNKER.desk + 230, FEET - 160, 120)}
              {ring(T.computer, BUNKER.desk, FEET - 310, 130)}
              {ring(T.mice, BUNKER.desk - 115, FEET - 240, 70)}
              <HostLive now={now} x={2400} y={FEET} scale={0.55} mood={now > T.march ? "surprised" : "happy"} />
            </Bunker>
          </SafeShot>
          {stretch > 0 && now < T.body && (
            <g transform="translate(960 160)" {...O}>
              <rect x={-420} y={-60} width={840} height={120} rx={16} fill={PAL.paper} strokeWidth={3} />
              <rect x={-390} y={-26} width={lerp(330, 760, stretch)} height={50} rx={10} fill={PAL.orange} />
              <Txt x={-370} y={10} t={stretch < 0.5 ? "≈ 25 H DAYS" : "TOWARD 48 H"} size={24} anchor="start" color={PAL.paper} />
            </g>
          )}
        </g>
        <EraBadge text="1989 · NEW MEXICO" pop={smooth(ramp(now, T.y1989, T.y1989 + 0.4)) * (1 - split)} />
        <Chip x={960} y={170} t="TOO COLD? TOO WET?" p={popAt(now, T.cold + 0.3) * (1 - smooth(ramp(now, T.y1989 - 0.3, T.y1989)))} size={36} />
        <NameTagPop now={now} at={T.follini + 0.3} x={sx(BUNKER.follini)} y={320} name="Stefania Follini" sub="interior designer, 27" />
        <Chip x={1400} y={170} t="20 × 12 FT · 30 FT DOWN" p={popAt(now, T.module + 1.0) * (1 - smooth(ramp(now, T.degrees - 0.3, T.degrees)))} size={30} />
        <Chip x={1400} y={170} t="A STEADY 69 °F" p={popAt(now, T.degrees) * (1 - smooth(ramp(now, T.guitar - 0.3, T.guitar)))} size={32} color={PAL.paper} fill={PAL.orange} />
        <Chip x={1400} y={170} t="GIUSEPPE + NICOLETTA" p={popAt(now, T.mice + 0.6) * (1 - smooth(ramp(now, T.frogs - 0.3, T.frogs)))} size={28} />
        <Chip x={1400} y={170} t="+ FROGS + GRASSHOPPERS" p={popAt(now, T.frogs) * (1 - smooth(ramp(now, T.pioneer - 0.3, T.pioneer)))} size={28} />
        <Chip x={960} y={170} t="PIONEER FRONTIER EXPLORATIONS · NASA INTEREST" p={popAt(now, T.pioneer + 0.8) * (1 - smooth(ramp(now, T.picked - 0.3, T.picked)))} size={26} />
        <Chip x={960} y={170} t="PICKED FROM ≈ 20 VOLUNTEERS" p={popAt(now, T.picked) * (1 - smooth(ramp(now, T.comfort - 0.3, T.comfort)))} size={30} />
        <Chip x={960} y={170} t="CYCLE STOPPED · −17 LB" p={popAt(now, T.cycle + 0.4) * (1 - smooth(ramp(now, T.out - 0.3, T.out)))} size={30} />
        <Chip x={800} y={170} t="OUT: MAY 22, 1989" p={popAt(now, T.out + 0.3) * (1 - smooth(ramp(now, T.twoCaves - 0.3, T.twoCaves)))} size={30} />
        <Chip x={1400} y={170} t="≈ 130 DAYS" p={popAt(now, T.out + 1.5) * (1 - smooth(ramp(now, T.twoCaves - 0.3, T.twoCaves)))} size={32} />
        <Chip x={1400} y={260} t="HER COUNT: STILL MARCH" p={popAt(now, T.march + 0.4) * (1 - smooth(ramp(now, T.twoCaves - 0.3, T.twoCaves)))} size={30} color={PAL.paper} fill={PAL.coral} />
        {/* freezing vs cosy, one clock over both */}
        {split > 0 && (
          <g opacity={split}>
            <rect x={0} y={0} width={960} height={1080} fill="#33416e" stroke="none" />
            <rect x={960} y={0} width={960} height={1080} fill="#fdf3dc" stroke="none" />
            <path d="M 960 0 L 960 1080" stroke={INK} strokeWidth={6} />
            <g opacity={1 - crew}>
              <Siffre x={480} y={FEET} scale={1.2} expression="neutral" leftArm={14} rightArm={14} />
              <Follini x={1440} y={FEET} scale={1.2} expression="neutral" leftArm={14} rightArm={14} />
              <Chip x={480} y={180} t="FREEZING" p={popAt(now, T.freezing)} size={36} color={PAL.paper} fill={PAL.blue} />
              <Chip x={1440} y={180} t="COSY" p={popAt(now, T.freezing + 0.8)} size={36} color={PAL.paper} fill={PAL.orange} />
              <g transform={`translate(960 330) scale(${Math.min(1.06, popAt(now, T.same))})`} {...O}>
                <circle cx={0} cy={0} r={80} fill={PAL.paper} strokeWidth={4} />
                <path d={`M 0 0 L ${Math.sin(frame / 15) * 60} ${-Math.cos(frame / 15) * 60} M 0 0 L 40 20`} strokeWidth={6} />
                <rect x={-175} y={100} width={350} height={46} rx={12} fill={PAL.paper} strokeWidth={3} />
                <Txt x={0} y={132} t="SAME CLOCK TROUBLE" size={26} color={PAL.coral} />
              </g>
            </g>
            {crew > 0 && (
              <g opacity={crew}>
                <rect x={0} y={0} width={1920} height={1080} fill="#f3eee2" stroke="none" />
                <g {...O}>
                  <rect x={560} y={FEET - 220} width={800} height={26} rx={6} fill={PAL.wood} />
                </g>
                {Array.from({ length: 8 }, (_, k) => (
                  <Person key={k} x={600 + k * 103} y={FEET} scale={0.9} n={k} expression="neutral" leftArm={14} rightArm={14} />
                ))}
                <g transform="translate(300 300)" {...O}>
                  <circle cx={0} cy={0} r={70} fill={PAL.paper} strokeWidth={3} />
                  <path d="M 0 -50 Q 24 -20 20 30 L -20 30 Q -24 -20 0 -50 Z" fill={PAL.coral} />
                </g>
                <Chip x={960} y={180} t="A CREW, SEALED IN FOR YEARS" p={popAt(now, T.crew)} size={36} />
                <Chip x={960} y={270} t="ISOLATED — WITH OTHER PEOPLE" p={popAt(now, T.withOthers)} size={30} color={PAL.paper} fill={PAL.navy} />
                <HostLive now={now} x={1720} y={FEET} scale={0.6} mood="thinking" />
              </g>
            )}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

export const CH7A_SCENES: SceneDef[] = [
  { from: A0, to: B.nice, C: TexasScene },
  { from: B.nice, to: B.follini, C: NiceScene },
  { from: B.follini, to: CH7A_END, C: FolliniScene },
];

export const CH7A_SFX: SfxCue[] = [
  { at: A0, name: "whoosh-soft" },
  { at: T.remember + 0.6, name: "pop-small" },
  { at: T.days205, name: "pop" },
  { at: T.awake, name: "swipe" },
  { at: T.day48, name: "sparkle-twinkle" },
  { at: T.frayed, name: "power-down", len: 1.0, gain: 0.12 },
  { at: T.mouse, name: "pop-small" },
  { at: T.diary, name: "marker" },
  { at: B.nice, name: "whoosh-soft" },
  { at: T.laures, name: "pop-small" },
  { at: T.senni, name: "pop-small" },
  { at: T.hours, name: "click" },
  { at: T.dawn, name: "click" },
  { at: T.dusk, name: "click" },
  { at: B.follini, name: "whoosh-soft" },
  { at: T.follini + 0.3, name: "pop-small" },
  { at: T.module + 1.0, name: "pop" },
  { at: T.degrees, name: "pop" },
  { at: T.guitar, name: "pop-small" },
  { at: T.computer, name: "pop-small" },
  { at: T.mice, name: "pop-small" },
  { at: T.pioneer + 0.8, name: "swipe" },
  { at: T.longer, name: "clock-tick", len: 2.0, gain: 0.8 },
  { at: T.cycle + 0.4, name: "pop" },
  { at: T.out, name: "swipe" },
  { at: T.march + 0.4, name: "marker" },
  { at: T.twoCaves, name: "swipe" },
  { at: T.same, name: "ding", gain: 0.7 },
  { at: T.crew, name: "whoosh-soft" },
];
