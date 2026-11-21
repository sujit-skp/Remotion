// Story 09 · Skit 3 + Ch 4 "Your map": "Is someone behind me?" → the end of Skit 4 (≈ 1002.4 → 1295.6 s; Part 7 =
// 980.33–1143.89, Part 8 = 1143.89–1303.72). Script: script-beats.md Skit 3, Ch 4, Skit 4.
//  A  SKIT 3 (hut backdrop): Ethan in a navy parka, the Brain in a radar headset; a grey copy of Ethan ("Greg")
//  B  "could a long stay… change the brain itself?" → GLITCH … OR DAMAGE? → map: NEUMAYER III
//  C  NEUMAYER III (real photo, Felix Riess, CC BY-SA 3.0 de) → the Station set: Ekström Ice Shelf, polar night, the legs,
//     9 people · 14 months (5 men · 4 women) → the mess: same faces, month after month, ≈ 9 months cut off, white window;
//     CONCORDIA · "WHITE MARS" (ESA); the third-quarter slump (a theory, evidence mixed)
//  D  SCANNER: Alexander Stahn (Charité Berlin) · comparison group · the dentate gyrus smaller · BDNF down, not recovered
//     at home + 1.5 months · weaker practice gains · NEJM 2019 · a small study
//  E  HIPPOCAMPUS loves new places · 2000 · London taxi drivers (Maguire, UCL): 16 vs 50, bigger back hippocampus, more
//     years → bigger · use it and it grows · on the ice, nothing new to map
//  F  2018 · CALTECH: Zelikowsky's mice — together vs alone 2 weeks; aggressive, jumpy, frozen long after; 1 day ✗ 2 weeks ✓
//  G  MOUSE HQ: neurokinin B spreads; a blocker caps it, the alarm calms; MICE · NOT PEOPLE; the alarm turns up
//  H  the station at night: a click, Ethan sits up; a faint shadow at the end of the room
//  I  SKIT 4 (ice): Ethan with a mug, the Brain in a hazmat hood spraying green drops
// Facts: review.md (Stahn et al. 2019 NEJM + MPIB; ESA Concordia; Maguire et al. 2000; Zelikowsky et al. 2018 Cell).
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { SceneDef } from "../../ExtremeWealth/Timeline";
import vo from "../lib/voiceover.json";
import { CH3_END } from "../part5/ch3";
import { Chip, NameTagPop, Speech, Svg } from "../lib/bits";
import { Brain, BrainGear, PAL, Parka } from "../lib/cast";
import { HostLive } from "../lib/host";
import { FEET, HEAD_W, HeadRoom, O, SCAN, STATION, STATION_W, ScannerRoom, SkitSet, Station } from "../lib/places";
import { ArchivePhoto, EraBadge, HandCaption, LabCard, Txt } from "../lib/ui";
import { CamKey, SafeShot, safeCam } from "../lib/view";
import { at, endOf } from "../lib/words";
import { LAND_PX_PER_DEG, WORLD_LAND } from "../lib/worldLand";

const INK = PAL.ink;
const smooth = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

const A0 = CH3_END;
type SkitLine = { readonly speaker: string; readonly text: string; readonly start: number; readonly end: number };
const VO = vo as unknown as { skits: { skit: number; start: number; end: number }[]; skitLines: SkitLine[] };
const skitOf = (n: number) => {
  const s = VO.skits.find((k) => k.skit === n)!;
  return { ...s, lines: VO.skitLines.filter((l) => l.start >= s.start - 0.01 && l.end <= s.end + 0.01) };
};
const SK3 = skitOf(3);
const SK4 = skitOf(4);
const T = {
  byrdWinter: at("Byrd's winter nearly killed", A0),
  could: at("But could a long stay", A0),
  decades: at("For decades, nobody could say", A0),
  then: at("Then, in Antarctica, researchers", A0),
  neumayer: at("Neumayer Three is", A0),
  ekstrom: at("Ekström Ice Shelf", A0),
  midwinter: at("In midwinter", A0),
  legs: at("It stands on long legs", A0),
  nine: at("Nine people lived there", A0),
  fiveMen: at("Five men and four women", A0),
  picture: at("Picture it", A0),
  sameFaces: at("The same handful of faces", A0),
  noStreets: at("No new streets", A0),
  nineMonths: at("For nine of those months", A0),
  noIn: at("No flights in", A0),
  noOut: at("No flights out", A0),
  white: at("outside the window, white", A0),
  space: at("Space agencies study crews", A0),
  esa: at("The European Space Agency", A0),
  slump: at("There's even a long-standing theory", A0),
  stahn: at("A team led by Alexander Stahn", A0),
  comparison: at("nine people who stayed at home", A0),
  shrunk: at("one small part of the brain had shrunk", A0),
  dentate: at("dentate gyrus", A0),
  memories: at("It helps you form new memories", A0),
  grow: at("new nerve cells can still grow", A0),
  smaller: at("After the expedition, it was smaller", A0),
  noChange: at("The comparison group showed no such change", A0),
  bdnf: at("called BDNF", A0),
  below: at("It was already below normal", A0),
  spatial: at("On tests of spatial thinking", A0),
  small: at("Nine people is a small study", A0),
  fits: at("But it fits what we know", A0),
  loves: at("This part of the brain loves new places", A0),
  streets: at("New streets, new routes", A0),
  maguire: at("Eleanor Maguire", A0),
  y2000: at("In 2000, Eleanor", A0),
  sixteen: at("They compared sixteen drivers", A0),
  larger: at("The back part of the drivers' hippocampus", A0),
  longer: at("And the longer someone had driven", A0),
  useIt: at("Use it, and it grows", A0),
  useItEnd: endOf("Use it, and it grows", A0),
  opposite: at("On the ice, the crew had the opposite", A0),
  nothingNew: at("there was almost nothing new to map", A0),
  paying: at("a brain doesn't keep paying", A0),
  notOnly: at("But the map isn't the only thing", A0),
  dangerous: at("how dangerous the world seems", A0),
  caltech: at("In 2018, at Caltech", A0),
  zelikowsky: at("Moriel Zelikowsky", A0),
  socialMice: at("Mice are social animals", A0),
  alone2w: at("some lived alone for two weeks", A0),
  changed: at("The lonely mice changed", A0),
  aggressive: at("more aggressive with strange mice", A0),
  jumpier: at("They were jumpier", A0),
  frozen: at("stayed frozen with fear", A0),
  oneDay: at("One day alone wasn't enough", A0),
  twoWeeks: at("Two weeks was", A0),
  chemical: at("The team found a brain chemical", A0),
  gene: at("the gene for it switched on", A0),
  drug: at("a drug that blocks it", A0),
  mice: at("That was in mice, not people", A0),
  picture2: at("But it's a picture worth keeping", A0),
  turnUp: at("Long isolation seems to turn up", A0),
  creak: at("A creak in the night", A0),
  footstep: at("A footstep in the hall", A0),
  trouble: at("they can start to sound like trouble", A0),
  fourth: at("Remember the fourth figure", A0),
  next: at("Let's take stock", A0),
};
export const CH4_END = SK4.end + 0.25;
const B = {
  bridge: SK3.end + 0.25,
  station: T.neumayer - 0.3,
  scanner: T.stahn - 0.3,
  hippo: T.loves - 0.3,
  mice: T.notOnly - 0.3,
  hq: T.chemical - 0.3,
  night: T.creak - 0.3,
  skit4: SK4.start - 0.25,
};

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
/** The skit bubbles: Ethan on the left (tail to his head), the Brain on the right. */
const SkitBubbles: React.FC<{ readonly now: number; readonly lines: readonly SkitLine[]; readonly ethan: { x: number; y: number }; readonly brain: { x: number; y: number } }> = ({ now, lines, ethan, brain }) => (
  <g>
    {lines.map((l, i) => {
      const isE = l.speaker === "ETHAN";
      const next = lines[i + 1]?.start ?? l.end + 0.6;
      const p = popAt(now, l.start) * (now > next ? 0 : 1);
      return <Speech key={i} x={isE ? 720 : 1200} y={200} lines={wrap(l.text)} tx={isE ? ethan.x : brain.x} ty={isE ? ethan.y : brain.y} p={p} size={32} />;
    })}
  </g>
);

// ================================================================ A · Skit 3 (Greg)
const Skit3Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const l = SK3.lines;
  const greg = smooth(ramp(now, (l[1]?.start ?? SK3.end) + 1.0, (l[1]?.start ?? SK3.end) + 1.6));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, A0, A0 + 0.35))}>
          <SkitSet back="hut">
            <g {...O}>
              <rect x={1000} y={FEET - 260} width={260} height={24} rx={6} fill={PAL.wood} />
              <rect x={1010} y={FEET - 236} width={18} height={236} fill={PAL.woodDark} />
              <rect x={1232} y={FEET - 236} width={18} height={236} fill={PAL.woodDark} />
              <rect x={1108} y={FEET - 330} width={44} height={70} rx={8} fill="#c9a46a" />
              <circle cx={1130} cy={FEET - 300} r={14} fill="#ffe58a" />
            </g>
            <g opacity={0.4 * greg}>
              <Parka x={300} y={FEET} scale={1.3} coat="#8d949c" beanie={false} hairStyle="swoop" hairTone="#8d949c" face="oval" expression="happy" leftArm={14} rightArm={14} />
            </g>
            <Parka x={560} y={FEET} scale={1.3} coat={PAL.navy} beanie={false} hairStyle="swoop" hairTone="#7a3a1e" face="oval" expression={now > (l[2]?.start ?? 0) ? "worried" : "neutral"} leftArm={14} rightArm={14} />
            <Brain x={1450} y={FEET} scale={1.15} mood={now > (l[3]?.start ?? 0) ? "happy" : "neutral"} leftArm={25} rightArm={now > (l[1]?.start ?? 0) ? 110 : 25} />
            <BrainGear x={1450} y={FEET} scale={1.15} kit="radar" />
            <HostLive now={now} x={1790} y={FEET} scale={0.56} mood={greg > 0.5 ? "surprised" : "thinking"} mute />
          </SkitSet>
        </g>
        <Chip x={300} y={330} t="GREG" p={popAt(now, (l[1]?.end ?? SK3.end) - 0.4) * (1 - smooth(ramp(now, SK3.end, SK3.end + 0.3)))} size={30} />
        <SkitBubbles now={now} lines={l} ethan={{ x: 600, y: FEET - 1.3 * 380 }} brain={{ x: 1430, y: FEET - 400 }} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ B · the bridge to the ice
const NEU = { lon: -8.3, lat: -70.7 };
const BridgeScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const map = smooth(ramp(now, T.then - 0.2, T.then + 0.6));
  const n = { x: (NEU.lon + 180) * LAND_PX_PER_DEG, y: (85 - NEU.lat) * LAND_PX_PER_DEG };
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.bridge, B.bridge + 0.35)) * (1 - map)}>
          <g transform="translate(760 470)" {...O}>
            <path d="M -260 60 Q -300 -120 -120 -170 Q 40 -230 180 -150 Q 300 -60 240 70 Q 180 160 40 150 L 10 220 L -40 150 Q -220 170 -260 60 Z" fill="#f4a7b9" strokeWidth={4} />
            <path d="M -170 -60 Q -60 -120 40 -70 Q 120 -120 200 -40 M -200 40 Q -80 0 20 50 Q 120 10 220 60" fill="none" stroke="#c8708a" strokeWidth={6} />
          </g>
          <Chip x={760} y={160} t="GLITCH … OR DAMAGE?" p={popAt(now, T.could + 0.6)} size={48} color={PAL.paper} fill={PAL.navy} />
          <Chip x={760} y={820} t="NOBODY COULD SAY — FOR DECADES" p={popAt(now, T.decades)} size={30} />
          <HostLive now={now} x={1600} y={FEET} scale={0.66} mood="thinking" />
        </g>
        {map > 0 && (
          <g opacity={map}>
            <rect x={-20} y={-20} width={1960} height={1120} fill="#bfe3f5" stroke="none" />
            <g transform={`translate(${960 - n.x * 1.6} ${520 - n.y * 1.6}) scale(1.6)`}>
              {WORLD_LAND.map((d, i) => (
                <path key={i} d={d} fill={parseFloat(d.slice(1).split(" ")[1]) > 1450 ? "#f2f8fc" : "#9fd49a"} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
              ))}
            </g>
            <g transform={`translate(960 520) scale(${Math.min(1.1, popAt(now, T.then + 0.6))})`}>
              <path d="M 0 0 L -14 -26 A 16 16 0 1 1 14 -26 Z" fill={PAL.coral} {...O} />
              <circle cx={0} cy={-34} r={6} fill={PAL.paper} {...O} strokeWidth={1.6} />
            </g>
            <Chip x={960} y={400} t="NEUMAYER III" p={popAt(now, T.then + 0.9)} size={38} />
            <Chip x={960} y={170} t="14 MONTHS · BRAIN SCANS BEFORE + AFTER" p={popAt(now, T.then + 2.5)} size={30} />
            <HostLive now={now} x={1720} y={1000} scale={0.6} mood="happy" />
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ C · Neumayer III
const ST_KEYS: readonly CamKey[] = [
  [B.station, 1, 960, 540],
  [T.legs, 1, 960, 540],
  [T.nine - 0.4, 1, 1000, 540],
  [T.picture - 0.2, 1, 1000, 540],
  [T.picture + 1.2, 1, 2640, 540],
];
const CREW_HAIR = ["spiky", "bob", "bald", "bun", "messy", "lowpony", "curly", "curlybob", "swoop"] as const;
const StationScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const photo = 1 - smooth(ramp(now, T.ekstrom - 0.4, T.ekstrom + 0.2));
  const cam = safeCam(now, ST_KEYS, STATION_W);
  const inside = smooth(ramp(cam.fx, 1500, 2300));
  const night = smooth(ramp(now, T.midwinter, T.midwinter + 1.0));
  const storm = smooth(ramp(now, T.nineMonths, T.nineMonths + 0.8));
  const month = now < T.nineMonths ? 1 : Math.min(9, 1 + Math.floor((now - T.nineMonths) * 1.4));
  const lined = popAt(now, T.nine);
  return (
    <AbsoluteFill>
      <Svg>
        <SafeShot now={now} keys={ST_KEYS} worldW={STATION_W}>
          <Station storm={storm} month={`MONTH ${month}`}>
            {/* polar night over the outside */}
            {night > 0 && (
              <g opacity={night}>
                <rect x={-80} y={-80} width={1980} height={840} fill="#0d1b3d" opacity={0.55} stroke="none" />
                {Array.from({ length: 20 }, (_, k) => (
                  <circle key={k} cx={(k * 211) % 1900} cy={30 + ((k * 67) % 200)} r={3} fill={PAL.paper} stroke="none" />
                ))}
              </g>
            )}
            {/* the crew of nine lines up outside */}
            {lined > 0.01 &&
              CREW_HAIR.map((h, k) => (
                <Parka key={k} x={300 + k * 150} y={760} scale={0.7 * Math.min(1.04, lined)} coat="#d9534f" beanie={false} hairStyle={h} hairTone={["#3a2a1e", "#8a5a2b", "#c9a46a", "#24170f"][k % 4]} face={(["round", "oval", "wide", "square"] as const)[k % 4]} expression="neutral" leftArm={14} rightArm={14} />
              ))}
            {/* the mess: the same faces in the same seats */}
            {[2300, 2460, 2620, 2780, 2940].map((x, k) => (
              <Parka key={x} x={x} y={FEET - 20} scale={0.95} coat="#d9534f" beanie={false} hairStyle={CREW_HAIR[k]} hairTone={["#3a2a1e", "#8a5a2b", "#c9a46a", "#24170f", "#5a4030"][k]} face={(["round", "oval", "wide", "square", "oval"] as const)[k]} sitting expression={now > T.white ? "worried" : "neutral"} leftArm={20} rightArm={20} />
            ))}
            {storm > 0 && <rect x={STATION.window - 170} y={200} width={340} height={260} fill="#ffffff" opacity={storm} stroke="none" />}
            <g opacity={1 - inside}>
              <HostLive now={now} x={1760} y={760} scale={0.6} mood="happy" />
            </g>
            <g opacity={inside}>
              <HostLive now={now} x={3480} y={FEET} scale={0.62} mood={storm > 0.5 ? "worried" : "thinking"} />
            </g>
          </Station>
        </SafeShot>
      </Svg>
      {photo > 0.01 && (
        <AbsoluteFill style={{ opacity: photo }}>
          <ArchivePhoto src="isolation/archival/neumayer-station.jpg" p={clamp01((now - B.station) / 5)} caption="Photo: Felix Riess · CC BY-SA 3.0 de · Wikimedia Commons" />
        </AbsoluteFill>
      )}
      <Svg>
        <EraBadge text="NEUMAYER III · ANTARCTICA" pop={smooth(ramp(now, B.station + 0.3, B.station + 0.7))} />
        <Chip x={960} y={170} t="EKSTRÖM ICE SHELF" p={popAt(now, T.ekstrom) * (1 - smooth(ramp(now, T.midwinter - 0.3, T.midwinter)))} size={34} />
        <Chip x={960} y={170} t="MIDWINTER: NO SUNRISE" p={popAt(now, T.midwinter + 0.4) * (1 - smooth(ramp(now, T.legs - 0.3, T.legs)))} size={34} color={PAL.paper} fill={PAL.navy} />
        <Chip x={960} y={170} t="9 PEOPLE · 14 MONTHS" p={popAt(now, T.nine) * (1 - smooth(ramp(now, T.picture - 0.3, T.picture)))} size={36} />
        <Chip x={960} y={260} t="5 MEN · 4 WOMEN" p={popAt(now, T.fiveMen) * (1 - smooth(ramp(now, T.picture - 0.3, T.picture)))} size={30} />
        <Chip x={960} y={170} t="SAME FACES · EVERY MEAL" p={popAt(now, T.sameFaces + 0.5) * (1 - smooth(ramp(now, T.nineMonths - 0.3, T.nineMonths)))} size={34} />
        <Chip x={960} y={170} t="≈ 9 MONTHS CUT OFF" p={popAt(now, T.nineMonths + 0.4) * (1 - smooth(ramp(now, T.space - 0.3, T.space)))} size={36} color={PAL.paper} fill={PAL.coral} />
        <Chip x={760} y={260} t="NO FLIGHTS IN" p={popAt(now, T.noIn) * (1 - smooth(ramp(now, T.space - 0.3, T.space)))} size={28} />
        <Chip x={1160} y={260} t="NO FLIGHTS OUT" p={popAt(now, T.noOut) * (1 - smooth(ramp(now, T.space - 0.3, T.space)))} size={28} />
        {now > T.space && now < B.scanner && (
          <g opacity={1 - smooth(ramp(now, B.scanner - 0.4, B.scanner))}>
            <g transform={`translate(300 300) scale(${Math.min(1.06, popAt(now, T.space))})`} {...O}>
              <circle cx={0} cy={0} r={70} fill={PAL.paper} strokeWidth={3} />
              <path d="M 0 -50 Q 24 -20 20 30 L -20 30 Q -24 -20 0 -50 Z" fill={PAL.coral} />
              <path d="M -20 30 L -32 46 L -10 36 M 20 30 L 32 46 L 10 36" fill={PAL.mustard} />
            </g>
            <Chip x={960} y={170} t="CONCORDIA · “WHITE MARS” (ESA)" p={popAt(now, T.esa + 1.0) * (1 - smooth(ramp(now, T.slump - 0.3, T.slump)))} size={32} />
            {now > T.slump && (
              <g transform={`translate(960 210) scale(${Math.min(1.06, popAt(now, T.slump))})`} {...O}>
                <rect x={-380} y={-70} width={760} height={190} rx={18} fill={PAL.paper} strokeWidth={3} />
                <path d="M -320 40 L -100 20 Q 120 30 160 90 Q 220 30 320 -20" fill="none" stroke={PAL.coral} strokeWidth={8} />
                <path d="M -320 100 L 320 100" strokeWidth={3} />
                <Txt x={-320} y={140} t="start" size={22} anchor="start" />
                <Txt x={320} y={140} t="end" size={22} anchor="end" />
                <Txt x={0} y={-30} t="THE THIRD-QUARTER SLUMP · A THEORY, EVIDENCE MIXED" size={22} color={PAL.navy} />
              </g>
            )}
          </g>
        )}
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ D · the scanner (Stahn et al. 2019)
const ScannerScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const glow = smooth(ramp(now, T.shrunk, T.shrunk + 0.6));
  const sprouts = smooth(ramp(now, T.grow, T.grow + 0.6)) * (1 - smooth(ramp(now, T.smaller - 0.2, T.smaller)));
  const after = smooth(ramp(now, T.smaller, T.smaller + 1.0));
  const bdnf = smooth(ramp(now, T.bdnf, T.bdnf + 1.2));
  const curves = smooth(ramp(now, T.spatial, T.spatial + 1.2));
  const brain = (
    <g transform="translate(210 140)">
      <path d="M -150 40 Q -170 -80 -40 -100 Q 100 -120 150 -20 Q 160 60 60 70 L 40 100 L 10 70 Q -110 80 -150 40 Z" fill="#f4a7b9" stroke={INK} strokeWidth={3} />
      {glow > 0 && <ellipse cx={10} cy={10} rx={lerp(40, 28, after)} ry={lerp(22, 15, after)} fill={PAL.orange} opacity={0.4 + 0.5 * glow} stroke={INK} strokeWidth={2} />}
      {after > 0 && <ellipse cx={10} cy={10} rx={40} ry={22} fill="none" stroke={PAL.paper} strokeWidth={3} strokeDasharray="8 6" opacity={after} />}
      {sprouts > 0 &&
        [-14, 6, 26].map((dx, k) => (
          <path key={k} d={`M ${dx} 0 q ${4} ${-14 - 4 * Math.sin(frame / 8 + k)} ${10} -18`} stroke="#3f8a5f" strokeWidth={4} fill="none" opacity={sprouts} />
        ))}
    </g>
  );
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.scanner, B.scanner + 0.35))}>
          <ScannerRoom screen={now > T.shrunk - 0.4 ? brain : undefined}>
            <g transform={`rotate(-90 1260 ${SCAN.bedTop - 4})`}>
              <Parka x={1260} y={SCAN.bedTop - 4} scale={0.95} coat="#d9534f" beanie={false} hairStyle="spiky" hairTone="#3a2a1e" expression="neutral" leftArm={10} rightArm={10} />
            </g>
            <HostLive now={now} x={1760} y={FEET} scale={0.62} mood={after > 0.5 ? "worried" : "thinking"} />
          </ScannerRoom>
        </g>
        <g opacity={1 - smooth(ramp(now, T.small - 0.5, T.small - 0.2))}>
          <NameTagPop now={now} at={T.stahn + 0.6} x={420} y={150} name="Alexander Stahn" sub="Charité Berlin" />
        </g>
        {/* the comparison group: nine grey outlines */}
        {now > T.comparison && now < T.bdnf && (
          <g transform={`translate(420 330) scale(${Math.min(1.06, popAt(now, T.comparison))})`} opacity={1 - smooth(ramp(now, T.bdnf - 0.4, T.bdnf))} {...O}>
            <rect x={-260} y={-90} width={520} height={210} rx={16} fill={PAL.paper} strokeWidth={3} />
            {Array.from({ length: 9 }, (_, k) => (
              <g key={k} transform={`translate(${-200 + k * 50} 10)`}>
                <circle cx={0} cy={-26} r={14} fill="none" stroke="#8d949c" strokeWidth={3} />
                <path d="M 0 -12 L 0 30 M -14 0 L 14 0 M 0 30 L -10 52 M 0 30 L 10 52" fill="none" stroke="#8d949c" strokeWidth={3} />
              </g>
            ))}
            <Txt x={0} y={100} t="COMPARISON GROUP · AT HOME" size={24} color={PAL.navy} />
          </g>
        )}
        <Chip x={SCAN.screen} y={150} t="DENTATE GYRUS · PART OF THE HIPPOCAMPUS" p={popAt(now, T.dentate) * (1 - smooth(ramp(now, T.smaller - 0.3, T.smaller)))} size={24} />
        <Chip x={SCAN.screen} y={150} t="NEW MEMORIES · FINDING YOUR WAY" p={popAt(now, T.memories + 0.4) * (1 - smooth(ramp(now, T.grow - 0.3, T.grow)))} size={24} />
        <Chip x={SCAN.screen} y={150} t="SMALLER AFTER" p={popAt(now, T.smaller + 0.6) * (1 - smooth(ramp(now, T.bdnf - 0.3, T.bdnf)))} size={30} color={PAL.paper} fill={PAL.coral} />
        <Chip x={420} y={500} t="COMPARISON: NO CHANGE" p={popAt(now, T.noChange) * (1 - smooth(ramp(now, T.bdnf - 0.4, T.bdnf)))} size={28} tick />
        {bdnf > 0 && now < T.small && (
          <g transform="translate(420 330)" opacity={bdnf * (1 - smooth(ramp(now, T.small - 0.4, T.small)))} {...O}>
            <rect x={-260} y={-150} width={520} height={330} rx={16} fill={PAL.paper} strokeWidth={3} />
            <Txt x={0} y={-104} t="BDNF (helps brain cells grow)" size={24} color={PAL.navy} />
            {curves < 0.5 ? (
              <g>
                <rect x={-200} y={-70} width={60} height={200} rx={10} fill="#e9edf2" />
                <rect x={-200} y={-70 + 200 * lerp(0.1, 0.6, smooth(ramp(now, T.below, T.below + 1)))} width={60} height={200 * lerp(0.9, 0.4, smooth(ramp(now, T.below, T.below + 1)))} rx={10} fill={PAL.teal} />
                <Txt x={40} y={-10} t="3 months: low" size={24} anchor="start" />
                <Txt x={40} y={50} t="home + 1.5 months:" size={24} anchor="start" />
                <Txt x={40} y={90} t="still low" size={24} anchor="start" color={PAL.coral} />
              </g>
            ) : (
              <g>
                <path d="M -220 140 L 220 140 M -220 140 L -220 -60" strokeWidth={3} />
                <path d="M -220 120 Q 0 60 220 -40" fill="none" stroke={PAL.blue} strokeWidth={7} />
                <path d="M -220 125 Q 0 110 220 80" fill="none" stroke={PAL.coral} strokeWidth={7} />
                <Txt x={210} y={-50} t="less loss" size={20} anchor="end" color={PAL.blue} />
                <Txt x={210} y={70} t="more loss" size={20} anchor="end" color={PAL.coral} />
                <Txt x={0} y={170} t="practice gains on spatial + attention tests" size={20} />
              </g>
            )}
          </g>
        )}
        {now > T.small - 0.2 && <LabCard x={540} y={140} badge="NEJM · 2019" title="Stahn et al." line="9 crew · dentate gyrus smaller · BDNF down" accent={PAL.teal} w={620} />}
        <Chip x={540} y={560} t="A SMALL STUDY (9 PEOPLE)" p={popAt(now, T.small + 0.6)} size={30} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ E · the hippocampus + London's taxi drivers
const HIPPO = "M -170 40 Q -200 -40 -130 -80 Q -40 -120 40 -90 Q 130 -60 170 10 Q 200 70 150 110 Q 110 140 60 100 Q 30 70 60 40 Q 80 10 40 -10 Q -20 -30 -70 10 Q -110 50 -170 40 Z";
const HippoScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const grow = smooth(ramp(now, T.larger, T.larger + 1.2)) * (1 - smooth(ramp(now, T.opposite, T.opposite + 0.6)));
  const shrink = smooth(ramp(now, T.nothingNew, T.nothingNew + 1.2));
  const london = smooth(ramp(now, T.y2000 - 0.2, T.y2000 + 0.4)) * (1 - smooth(ramp(now, T.opposite - 0.2, T.opposite + 0.3)));
  const icons = [
    { t: T.streets, x: -260, y: -180, label: "streets" },
    { t: T.streets + 0.6, x: 260, y: -180, label: "routes" },
    { t: T.streets + 1.2, x: -260, y: 200, label: "people" },
    { t: T.streets + 1.8, x: 260, y: 200, label: "problems" },
  ];
  return (
    <AbsoluteFill style={{ background: "#f3eee2" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.hippo, B.hippo + 0.35))}>
          <g transform={`translate(560 500) scale(${1.4 * (1 + 0.15 * grow - 0.25 * shrink)})`}>
            <path d={HIPPO} fill="#f4a7b9" stroke={INK} strokeWidth={3} />
            {grow > 0 && <path d="M 60 100 Q 30 70 60 40 Q 80 10 140 30 Q 190 70 150 110 Q 110 140 60 100 Z" fill={PAL.orange} opacity={0.6 * grow} />}
          </g>
          <Txt x={560} y={760} t="HIPPOCAMPUS" size={34} color={PAL.navy} />
          {icons.map((ic) => (
            <Chip key={ic.label} x={560 + ic.x} y={500 + ic.y} t={ic.label.toUpperCase()} p={popAt(now, ic.t) * (1 - smooth(ramp(now, T.y2000 - 0.3, T.y2000)))} size={26} />
          ))}
          {london > 0 && (
            <g opacity={london}>
              <g transform="translate(1290 420)" {...O}>
                <rect x={-300} y={-220} width={600} height={420} rx={18} fill={PAL.paper} strokeWidth={3} />
                {[-220, -110, 0, 110, 220].map((x, k) => (
                  <rect key={k} x={x - 40} y={-170 + (k % 2) * 20} width={80} height={140 - (k % 2) * 20} fill={["#c9ced6", "#e3c9a8", "#c9d6e3"][k % 3]} />
                ))}
                <path d="M -280 60 L 280 60" strokeWidth={4} />
                {/* a black cab */}
                <path d="M -150 140 L -150 80 Q -140 30 -80 30 L 60 30 Q 110 30 130 80 L 170 90 L 170 140 Z" fill="#2d2f45" />
                <rect x={-120} y={44} width={70} height={36} rx={6} fill={PAL.skyLight} />
                <rect x={-30} y={44} width={70} height={36} rx={6} fill={PAL.skyLight} />
                <rect x={-30} y={14} width={50} height={18} rx={4} fill={PAL.mustard} />
                <circle cx={-90} cy={150} r={24} fill="#5c6672" />
                <circle cx={110} cy={150} r={24} fill="#5c6672" />
              </g>
              <Txt x={1290} y={180} t="LONDON" size={34} color={PAL.navy} />
            </g>
          )}
          <HostLive now={now} x={1760} y={FEET} scale={0.62} mood={shrink > 0.5 ? "worried" : "happy"} />
        </g>
        <EraBadge text="2000 · LONDON" pop={london} />
        <g opacity={london}>
          <NameTagPop now={now} at={T.maguire + 0.2} x={1290} y={720} name="Eleanor Maguire" sub="UCL" />
        </g>
        <Chip x={1290} y={840} t="16 DRIVERS vs 50 OTHER MEN" p={popAt(now, T.sixteen) * london} size={28} />
        <Chip x={560} y={180} t="BACK PART: LARGER" p={popAt(now, T.larger + 0.5) * (1 - smooth(ramp(now, T.opposite - 0.3, T.opposite)))} size={30} color={PAL.paper} fill={PAL.orange} />
        <Chip x={560} y={260} t="MORE YEARS DRIVING → BIGGER" p={popAt(now, T.longer + 0.6) * (1 - smooth(ramp(now, T.opposite - 0.3, T.opposite)))} size={26} />
        <HandCaption now={now} text="use it, and it grows" start={T.useIt} end={T.useItEnd} hide={T.opposite} x={1290} y={960} size={56} light={false} />
        <Chip x={560} y={180} t="ON THE ICE: NOTHING NEW TO MAP" p={popAt(now, T.nothingNew + 0.4)} size={30} color={PAL.paper} fill={PAL.navy} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ F · Zelikowsky's mice
const Mouse: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly f?: 1 | -1; readonly frozen?: boolean; readonly bristle?: number }> = ({ x, y, s = 1, f = 1, frozen, bristle = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`} {...O}>
    <path d="M -40 10 Q -70 0 -80 -20" fill="none" strokeWidth={3} />
    <ellipse cx={0} cy={0} rx={40} ry={24} fill={frozen ? "#c9ced6" : "#d9d2c8"} />
    <circle cx={34} cy={-12} r={16} fill="#d9d2c8" />
    <circle cx={30} cy={-28} r={9} fill="#f4c6c6" />
    <circle cx={42} cy={-14} r={3} fill={INK} stroke="none" />
    {bristle > 0 && [-20, 0, 20].map((k) => <path key={k} d={`M ${k} -24 l ${k / 4} -12`} strokeWidth={3} opacity={bristle} />)}
  </g>
);
const MiceScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const shadow = clamp01((now - T.frozen) / 1.2);
  const frozen = now > T.frozen + 0.6;
  const cage = (x: number, w: number) => (
    <g {...O}>
      <rect x={x - w / 2} y={420} width={w} height={300} rx={10} fill="#ffffff" opacity={0.6} />
      {Array.from({ length: Math.floor(w / 40) + 1 }, (_, k) => (
        <path key={k} d={`M ${x - w / 2 + k * 40} 420 L ${x - w / 2 + k * 40} 720`} strokeWidth={2} />
      ))}
      <rect x={x - w / 2} y={700} width={w} height={20} fill="#e3c9a8" />
    </g>
  );
  return (
    <AbsoluteFill style={{ background: "#eef1f5" }}>
      <Svg>
        <g opacity={smooth(ramp(now, B.mice, B.mice + 0.35))}>
          {/* the alarm lamp on "how dangerous the world seems" */}
          {now < T.caltech && (
            <g transform="translate(960 420)" {...O}>
              <rect x={-60} y={0} width={120} height={200} fill="#9aa3ad" />
              <path d="M -54 0 Q 0 -90 54 0 Z" fill={now > T.dangerous && frame % 16 < 9 ? "#ff6b4a" : "#c9a0a0"} />
              <Txt x={0} y={260} t="ALARM" size={30} color={PAL.navy} />
            </g>
          )}
          {now > T.caltech - 0.2 && (
            <g opacity={smooth(ramp(now, T.caltech - 0.2, T.caltech + 0.3))}>
              {cage(560, 520)}
              {cage(1240, 360)}
              {[0, 1, 2, 3].map((k) => (
                <Mouse key={k} x={380 + k * 120} y={665 - (k % 2) * 6} s={1.3} f={k % 2 ? -1 : 1} />
              ))}
              <Mouse x={1240 + (frozen ? 0 : Math.sin(frame / 6) * 40)} y={660} s={1.6} frozen={frozen} bristle={now > T.aggressive ? 1 : 0} />
              {shadow > 0 && shadow < 1 && <ellipse cx={lerp(900, 1600, shadow)} cy={560} rx={140} ry={40} fill={INK} opacity={0.3} stroke="none" />}
              {frozen && now < T.oneDay && (
                <g transform="translate(1440 360)" {...O}>
                  <circle cx={0} cy={0} r={44} fill={PAL.paper} strokeWidth={3} />
                  <path d={`M 0 0 L ${Math.sin(frame / 6) * 30} ${-Math.cos(frame / 6) * 30}`} strokeWidth={4} />
                </g>
              )}
              <Txt x={560} y={790} t="TOGETHER" size={30} color={PAL.navy} />
              <Txt x={1240} y={790} t="ALONE" size={30} color={PAL.navy} />
            </g>
          )}
          <HostLive now={now} x={1760} y={FEET} scale={0.62} mood={frozen ? "worried" : "thinking"} />
        </g>
        <EraBadge text="2018 · CALTECH" pop={smooth(ramp(now, T.caltech, T.caltech + 0.4))} />
        <Chip x={960} y={170} t="HOW DANGEROUS THE WORLD SEEMS" p={popAt(now, T.dangerous) * (1 - smooth(ramp(now, T.caltech - 0.3, T.caltech)))} size={32} color={PAL.paper} fill={PAL.coral} />
        <NameTagPop now={now} at={T.zelikowsky + 0.4} x={560} y={300} name="Moriel Zelikowsky" sub="Caltech" />
        <Chip x={1240} y={300} t="2 WEEKS ALONE" p={popAt(now, T.alone2w + 1.0)} size={30} />
        <Chip x={960} y={170} t="MORE AGGRESSIVE" p={popAt(now, T.aggressive) * (1 - smooth(ramp(now, T.jumpier - 0.2, T.jumpier)))} size={34} color={PAL.paper} fill={PAL.coral} />
        <Chip x={960} y={170} t="JUMPIER" p={popAt(now, T.jumpier) * (1 - smooth(ramp(now, T.frozen - 0.2, T.frozen)))} size={34} color={PAL.paper} fill={PAL.orange} />
        <Chip x={960} y={170} t="FROZEN LONG AFTER THE DANGER" p={popAt(now, T.frozen + 0.8) * (1 - smooth(ramp(now, T.oneDay - 0.2, T.oneDay)))} size={32} color={PAL.paper} fill={PAL.navy} />
        <Chip x={800} y={170} t="1 DAY ✗" p={popAt(now, T.oneDay + 0.4)} size={34} />
        <Chip x={1120} y={170} t="2 WEEKS ✓" p={popAt(now, T.twoWeeks)} size={34} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ G · Mouse HQ: the threat chemical
const HQ_KEYS: readonly CamKey[] = [[0, 1, 2640, 540]];
const HQScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const spread = smooth(ramp(now, T.gene, T.gene + 2.0)) * (1 - smooth(ramp(now, T.drug + 0.8, T.drug + 2.0)));
  const cap = smooth(ramp(now, T.drug, T.drug + 0.6)) * (1 - smooth(ramp(now, T.turnUp - 0.3, T.turnUp)));
  const alarm = now < T.drug + 0.6 ? smooth(ramp(now, T.chemical, T.chemical + 1)) : now > T.turnUp ? 1 : 0;
  const tank = { x: 2160, y: 560 };
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.hq, B.hq + 0.35))}>
          <SafeShot now={now} keys={HQ_KEYS} worldW={HEAD_W}>
            <HeadRoom alarm={alarm}>
              {/* the droplet tank on the memory belt end, droplets drifting through the room */}
              <g {...O}>
                <rect x={tank.x - 70} y={tank.y - 120} width={140} height={160} rx={20} fill="#d7f5d7" strokeWidth={3} />
                <rect x={tank.x - 70} y={tank.y - 40} width={140} height={80} rx={14} fill="#5cc96b" />
                {cap > 0 && <rect x={tank.x - 84} y={tank.y - 150} width={168} height={40 * cap} rx={10} fill={PAL.navy} />}
              </g>
              {spread > 0 &&
                Array.from({ length: 16 }, (_, k) => {
                  const u = ((frame / 70 + k / 16) % 1 + 1) % 1;
                  return <ellipse key={k} cx={tank.x + u * (900 + (k % 4) * 140)} cy={tank.y - 160 - Math.sin(u * 3 + k) * 140 - (k % 3) * 60} rx={12} ry={16} fill="#5cc96b" opacity={spread * (1 - u * 0.5)} stroke={INK} strokeWidth={1.5} />;
                })}
              <Brain x={2600} y={FEET} scale={1.0} mood={alarm > 0.5 ? "scared" : "neutral"} leftArm={alarm > 0.5 ? 120 : 25} rightArm={alarm > 0.5 ? 120 : 25} />
              <HostLive now={now} x={1900} y={FEET} scale={0.62} mood={alarm > 0.5 ? "worried" : "thinking"} />
            </HeadRoom>
          </SafeShot>
        </g>
        <Chip x={560} y={160} t="MOUSE HQ" p={popAt(now, B.hq + 0.3) * (1 - smooth(ramp(now, T.mice - 0.3, T.mice)))} size={34} />
        <Chip x={560} y={250} t="NEUROKININ B (Tac2)" p={popAt(now, T.chemical + 1.2) * (1 - smooth(ramp(now, T.mice - 0.3, T.mice)))} size={32} color={PAL.paper} fill="#3f8a5f" />
        <Chip x={560} y={340} t="A DRUG THAT BLOCKS IT" p={popAt(now, T.drug + 0.3) * (1 - smooth(ramp(now, T.mice - 0.3, T.mice)))} size={28} tick />
        <Chip x={560} y={160} t="MICE · NOT PEOPLE" p={popAt(now, T.mice)} size={38} color={PAL.paper} fill={PAL.navy} />
        <Chip x={560} y={250} t="LONG ISOLATION → THE ALARM TURNS UP" p={popAt(now, T.turnUp + 0.4)} size={28} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ H · the station at night
const NIGHT_KEYS: readonly CamKey[] = [[0, 1, 2640, 540]];
const NightScene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const startle = now > T.creak + 0.3;
  const shadow = smooth(ramp(now, T.fourth + 0.4, T.fourth + 1.2)) * (1 - smooth(ramp(now, T.fourth + 3.0, T.fourth + 3.6)));
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.night, B.night + 0.35))}>
          <SafeShot now={now} keys={NIGHT_KEYS} worldW={STATION_W}>
            <Station month="MONTH 9">
              <rect x={STATION.window - 170} y={200} width={340} height={260} fill="#0d1b3d" stroke="none" />
              <Parka x={2620} y={FEET - 20} scale={1.0} coat="#d9534f" beanie={false} hairStyle="swoop" hairTone="#7a3a1e" face="oval" sitting expression={startle ? "shock" : "neutral"} leftArm={20} rightArm={startle ? 70 : 20} />
              {shadow > 0 && (
                <g opacity={0.35 * shadow}>
                  <Parka x={3450} y={FEET} scale={1.0} coat="#8d949c" beanie={false} hairStyle="short" hairTone="#8d949c" expression="neutral" leftArm={14} rightArm={14} />
                </g>
              )}
              <HostLive now={now} x={2080} y={FEET} scale={0.6} mood={startle ? "worried" : "thinking"} />
            </Station>
          </SafeShot>
          <rect x={0} y={0} width={1920} height={1080} fill="#0b1026" opacity={0.45} stroke="none" />
          {now > T.creak && now < T.creak + 1.4 && frame % 10 < 6 && <Txt x={1600} y={300} t="click" size={44} color={PAL.mustard} />}
          {now > T.footstep && now < T.footstep + 1.4 && frame % 10 < 6 && <Txt x={1400} y={760} t="tap… tap" size={40} color={PAL.mustard} />}
        </g>
        <Chip x={960} y={170} t="TO A LONELY BRAIN: TROUBLE" p={popAt(now, T.trouble + 0.6) * (1 - smooth(ramp(now, T.fourth - 0.3, T.fourth)))} size={32} color={PAL.paper} fill={PAL.coral} />
      </Svg>
    </AbsoluteFill>
  );
};

// ================================================================ I · Skit 4 (penguins)
const Skit4Scene: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const frame = useCurrentFrame();
  const l = SK4.lines;
  const spraying = now > (l[1]?.start ?? SK4.end);
  return (
    <AbsoluteFill>
      <Svg>
        <g opacity={smooth(ramp(now, B.skit4, B.skit4 + 0.35))}>
          <SkitSet back="ice">
            {/* turn the backdrop's white panel into an iceberg */}
            <rect x={706} y={166} width={508} height={328} fill="#dff4ff" stroke="none" />
            <path d="M 640 782 L 740 650 L 820 700 L 900 610 L 990 700 L 1060 660 L 1160 782 Z" fill="#ffffff" {...O} strokeWidth={3} />
            <Parka x={560} y={FEET} scale={1.3} coat="#d9534f" beanie={PAL.navy} expression={now > (l[2]?.start ?? 0) ? "smug" : "neutral"} leftArm={14} rightArm={60} rightItem={<rect x={-14} y={-24} width={30} height={36} rx={6} fill={PAL.paper} {...O} />} />
            <Brain x={1400} y={FEET} scale={1.15} mood={now > (l[3]?.start ?? 0) ? "scared" : "worried"} leftArm={25} rightArm={spraying ? 100 : 25} />
            <BrainGear x={1400} y={FEET} scale={1.15} kit="hazmat" />
            {spraying &&
              Array.from({ length: 6 }, (_, k) => {
                const u = ((frame / 25 + k / 6) % 1 + 1) % 1;
                return <ellipse key={k} cx={1540 + u * 160} cy={FEET - 330 - u * 60 + Math.sin(k) * 20} rx={9} ry={12} fill="#5cc96b" opacity={1 - u} stroke={INK} strokeWidth={1.5} />;
              })}
            {now > (l[3]?.start ?? SK4.end) && (
              <g {...O}>
                {[0, 1].map((k) => (
                  <g key={k} transform={`translate(${860 + k * 130} ${FEET - 92}) scale(2)`}>
                    <ellipse cx={0} cy={0} rx={30} ry={46} fill={INK} />
                    <ellipse cx={0} cy={8} rx={20} ry={34} fill={PAL.paper} stroke="none" />
                    <circle cx={-8} cy={-22} r={4} fill={INK} stroke="none" />
                    <circle cx={8} cy={-22} r={4} fill={INK} stroke="none" />
                    <path d="M -6 -12 L 0 -6 L 6 -12 Z" fill={PAL.orange} />
                  </g>
                ))}
              </g>
            )}
            <HostLive now={now} x={1790} y={FEET} scale={0.56} mood={now > (l[3]?.start ?? 0) ? "wink" : "surprised"} mute />
          </SkitSet>
        </g>
        <SkitBubbles now={now} lines={l} ethan={{ x: 600, y: FEET - 1.3 * 380 }} brain={{ x: 1380, y: FEET - 400 }} />
      </Svg>
    </AbsoluteFill>
  );
};

export const CH4_SCENES: SceneDef[] = [
  { from: A0, to: B.bridge, C: Skit3Scene },
  { from: B.bridge, to: B.station, C: BridgeScene },
  { from: B.station, to: B.scanner, C: StationScene },
  { from: B.scanner, to: B.hippo, C: ScannerScene },
  { from: B.hippo, to: B.mice, C: HippoScene },
  { from: B.mice, to: B.hq, C: MiceScene },
  { from: B.hq, to: B.night, C: HQScene },
  { from: B.night, to: B.skit4, C: NightScene },
  { from: B.skit4, to: CH4_END, C: Skit4Scene },
];

export const CH4_SFX: SfxCue[] = [
  { at: A0, name: "swipe" },
  ...SK3.lines.map((l) => ({ at: l.start, name: "pop-small" as const })),
  { at: B.bridge, name: "whoosh-soft" },
  { at: T.could + 0.6, name: "pop" },
  { at: T.then, name: "whoosh" },
  { at: T.then + 0.6, name: "pop-small" },
  { at: B.station, name: "camera-shutter" },
  { at: T.ekstrom, name: "swipe" },
  { at: T.midwinter, name: "whoosh-soft" },
  { at: T.nine, name: "pop" },
  { at: T.fiveMen, name: "pop-small" },
  { at: T.picture, name: "whoosh-soft" },
  { at: T.nineMonths, name: "whoosh-soft" },
  { at: T.noIn, name: "click" },
  { at: T.noOut, name: "click" },
  { at: T.space, name: "pop" },
  { at: T.slump, name: "swipe" },
  { at: B.scanner, name: "swipe" },
  { at: T.stahn + 0.6, name: "pop-small" },
  { at: T.comparison, name: "pop-small" },
  { at: T.shrunk, name: "pop" },
  { at: T.smaller + 0.6, name: "marker" },
  { at: T.noChange, name: "click" },
  { at: T.bdnf, name: "power-down", len: 1.0, gain: 0.12 },
  { at: T.small - 0.2, name: "swipe" },
  { at: B.hippo, name: "swipe" },
  { at: T.streets, name: "pop-small" },
  { at: T.y2000, name: "whoosh-soft" },
  { at: T.sixteen, name: "pop" },
  { at: T.larger + 0.5, name: "ding", gain: 0.7 },
  { at: T.useIt, name: "marker" },
  { at: T.nothingNew + 0.4, name: "power-down", len: 1.0, gain: 0.12 },
  { at: B.mice, name: "swipe" },
  { at: T.dangerous, name: "neuron-zap", len: 0.8, gain: 0.2 },
  { at: T.caltech, name: "whoosh-soft" },
  { at: T.aggressive, name: "squeak", len: 0.6, gain: 0.3 },
  { at: T.frozen, name: "whoosh-soft" },
  { at: T.oneDay + 0.4, name: "click" },
  { at: T.twoWeeks, name: "click" },
  { at: B.hq, name: "whoosh" },
  { at: T.gene, name: "bubbles", len: 1.5, gain: 0.3 },
  { at: T.drug, name: "clank", len: 0.6, gain: 0.3 },
  { at: T.mice, name: "pop" },
  { at: B.night, name: "whoosh-soft" },
  { at: T.creak, name: "tap-run", len: 0.5, gain: 0.3 },
  { at: T.fourth + 0.4, name: "sparkle-twinkle" },
  { at: B.skit4, name: "swipe" },
  ...SK4.lines.map((l) => ({ at: l.start, name: "pop-small" as const })),
];
