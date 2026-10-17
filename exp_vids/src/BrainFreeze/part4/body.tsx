// Part 4 · Switch 3 — the spotlight + blushing (~5:33 → before "There's one last switch" ~7:06).
// M1 meeting room: "so physical?" — coworkers clap, Ethan blushes, his hands fidget; SWITCH 3.
// S  savanna campfire: the group shares food; a beam picks out (ancient) Ethan, heads turn, a bigger man frowns;
//    SOCIAL RANK THEORY card (Gilbert · Weeks) with a ladder ⚠.
// M2 meeting room, dimmed, a spotlight on Ethan + the Brain's radar inset; "That's where the blush comes in":
//    1997 Keltner & Buswell card, the pup rolls over ("I'M NO THREAT"), 2009 Dijk card; Ethan shrinks and swings the
//    spotlight onto Sarah and Mike, stepping into the cool shade; SWITCH 3 ✓.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Mike, PAL, Pup, Rachel, Sarah, Toon, TribeMan, TribeWoman } from "../lib/cast";
import { Cam04, FIRE, Label, MeetingRoom, O, Savanna, SpotCone, Stage04, StudyCard } from "../lib/places";
import { Bubble, Note } from "../lib/props";
import { at, endOf } from "../lib/words";
import { PART3_END } from "../part3/body";

export const PART4_START = PART3_END;
export const PART4_END = (endOf("back into the shade") + at("There's one last switch")) / 2;

const T = {
  soFar: at("So far, the brain", PART4_START),
  physical: at("feel so physical", PART4_START),
  cheeks: at("cheeks burn", PART4_START),
  hands: at("what to do with your hands", PART4_START),
  clap: at("three coworkers clap", PART4_START),
  because: at("Because switch three", PART4_START),
  older: at("older than that", PART4_START),
  most: at("For most of human history", PART4_START),
  depended: at("everyone depended", PART4_START),
  blending: at("Blending into the group", PART4_START),
  standing: at("Suddenly standing out", PART4_START),
  envy: at("stir envy", PART4_START),
  higher: at("someone higher up", PART4_START),
  researchers: at("Researchers like Justin Weeks", PART4_START),
  gilbert: at("Paul Gilbert", PART4_START),
  rank: at("raises your rank", PART4_START),
  conflict: at("bring conflict", PART4_START),
  soWhen: at("So when everyone suddenly", PART4_START),
  alarm: at("an old alarm", PART4_START),
  good: at("good attention", PART4_START),
  only: at("only the spotlight", PART4_START),
  blush: at("where the blush comes in", PART4_START),
  y1997: at("In 1997", PART4_START),
  keltner: at("Dacher Keltner", PART4_START),
  embarrassment: at("research on embarrassment", PART4_START),
  theBlush: at("found the blush", PART4_START),
  glance: at("downward glance", PART4_START),
  shrinking: at("shrinking posture", PART4_START),
  appeasement: at("appeasement signal", PART4_START),
  dog: at("dog rolling over", PART4_START),
  threat: at("I'm no threat", PART4_START),
  please: at("Please don't come", PART4_START),
  works: at("And it works", PART4_START),
  y2009: at("In a 2009 study", PART4_START),
  favorably: at("judged more favorably", PART4_START),
  says: at("So when Ethan says", PART4_START),
  team: at("team effort", PART4_START),
  sarah: at("Sarah and Mike", PART4_START),
  generous: at("isn't just being generous", PART4_START),
  grabbing: at("grabbing that hot spotlight", PART4_START),
  swinging: at("swinging it onto the group", PART4_START),
  shade: at("back into the shade", PART4_START),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const SAV = T.because + 0.6; // meeting → savanna
const M2 = T.soWhen; // savanna → meeting (spotlight)
const SX = [600, 960, 1320, 1700]; // Sarah, Ethan, Mike, Rachel

// ---------------- meeting room ----------------
const RadarInset: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.alarm) * (1 - ramp(now, T.blush - 0.3, T.blush));
  if (s < 0.01) return null;
  const sweep = now * 3;
  return (
    <g transform={`translate(330 240) scale(${s})`} {...O}>
      <rect x={-230} y={-170} width={460} height={340} rx={26} fill="#f7d6e4" strokeWidth={3} />
      <Label x={0} y={-124} text="INSIDE ETHAN'S HEAD" size={28} color={PAL.navy} />
      <Brain x={-110} y={150} scale={0.5} mood="scared" leftArm={20} rightArm={70} />
      <circle cx={90} cy={30} r={90} fill="#1f2a2a" />
      <circle cx={90} cy={30} r={60} fill="none" stroke={PAL.sage} strokeWidth={2} />
      <path d={`M 90 30 L ${90 + Math.cos(sweep) * 88} ${30 + Math.sin(sweep) * 88}`} stroke={PAL.sage} strokeWidth={3} />
      {[
        [60, -10],
        [130, 50],
        [80, 80],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={9} fill={PAL.bad} stroke="none" opacity={ramp(now, T.good + i * 0.2, T.good + i * 0.2 + 0.2)} />
      ))}
    </g>
  );
};

const Meeting: React.FC<{ readonly now: number; readonly second: boolean }> = ({ now, second }) => {
  const clapping = !second && now > T.clap && now < SAV;
  const c = Math.sin(now * 18);
  const clapArm = (base: number) => (clapping ? 140 + c * 12 + (base - 70) * 0 : 15);
  const fidget = !second && now > T.hands ? Math.sin(now * 9) * 8 : 0;
  // M2: spotlight on Ethan, then it swings onto Sarah + Mike
  const swing = second ? ease(ramp(now, T.swinging - 0.2, T.swinging + 0.9)) : 0;
  const shrink = second ? ease(ramp(now, T.team - 0.3, T.team + 0.5)) : 0;
  const scaleE = 1.35 * (1 - 0.1 * shrink);
  const pointing = second && now > T.sarah && now < T.shade + 0.3;
  const spot = second ? (
    <>
      <SpotCone x={960} x2={lerp(960, 600, swing)} top={-20} w={170} a={1 - 0.0 * swing} />
      {swing > 0.05 && <SpotCone x={960} x2={lerp(960, 1320, swing)} top={-20} w={170} a={swing} />}
    </>
  ) : undefined;
  const dim = second ? 0.75 : 0;
  return (
    <Cam04
      now={now}
      keys={
        second
          ? [
              [M2, 1.0, 960, 540],
              [T.blush, 1.0, 960, 540],
            ]
          : [
              [PART4_START, 1.0, 960, 540],
              [T.cheeks, 1.15, 960, 520],
              [T.clap, 1.0, 960, 540],
              [SAV, 1.0, 960, 540],
            ]
      }
    >
      <MeetingRoom dim={dim} spot={spot}>
        {/* the cool shade Ethan steps back into */}
        {second && swing > 0.3 && <ellipse cx={960} cy={700} rx={170} ry={320} fill={PAL.blue} opacity={0.18 * swing} />}
        <Sarah x={SX[0]} y={905} scale={1.35} expression={second && swing > 0.5 ? "happy" : "happy"} leftArm={clapArm(70)} rightArm={clapArm(70)} />
        <Ethan
          x={SX[1]}
          y={905}
          scale={scaleE}
          expression={second ? (swing > 0.6 ? "happy" : "worried") : now > T.cheeks ? "worried" : "neutral"}
          blush={second ? (1 - swing) : ramp(now, T.cheeks, T.cheeks + 0.6)}
          sweat={!second && now > T.hands ? 1 : 0}
          leftArm={pointing ? 80 : 14 + fidget}
          rightArm={pointing ? 80 : 14 - fidget}
        />
        <Mike x={SX[2]} y={905} scale={1.35} expression="happy" leftArm={clapArm(70)} rightArm={clapArm(70)} />
        <Rachel x={SX[3]} y={905} scale={1.35} expression="happy" facing={-1} leftArm={clapArm(60)} rightArm={clapArm(60)} />
        {!second && now > T.physical && now < T.cheeks && <Note x={960} y={200} text="WHY SO PHYSICAL?" s={popAt(now, T.physical)} color={PAL.coral} />}
      </MeetingRoom>
      {second && now > T.team - 0.2 && now < T.swinging + 0.4 && <Bubble x={960} y={150} text={`"SARAH AND MIKE DID MOST OF IT"`} tx={960} ty={330} s={popAt(now, T.team - 0.2)} size={32} />}
      {second && <RadarInset now={now} />}
    </Cam04>
  );
};

// ---------------- savanna ----------------
const AncientEthan: React.FC<{ readonly x: number; readonly expr: "neutral" | "worried" | "shock"; readonly lit: number }> = ({ x, expr, lit }) => (
  <Toon x={x} y={905} scale={1.3} body="hide" color="#b98250" trousers="#6b4b33" hair="short" hairColor="#5a4030" expression={expr} blush={lit * 0.8} />
);
const SavannaShot: React.FC<{ readonly now: number }> = ({ now }) => {
  const beam = ramp(now, T.standing, T.standing + 0.5);
  const turn = now > T.standing + 0.4;
  const rankCard = popAt(now, T.researchers) * (1 - ramp(now, M2 - 0.4, M2));
  return (
    <Cam04
      now={now}
      keys={[
        [SAV, 1.2, 960, 600],
        [T.most + 0.8, 1.0, 960, 540],
        [M2, 1.0, 960, 540],
      ]}
    >
      <Savanna beam={beam} beamX={720}>
        <TribeMan x={260} y={905} scale={1.2} tone={0} facing={turn ? 1 : 1} />
        <TribeWoman x={460} y={905} scale={1.2} tone={1} facing={1} />
        <AncientEthan x={720} expr={turn ? "worried" : "neutral"} lit={beam} />
        <TribeMan x={1220} y={905} scale={1.45} tone={2} facing={-1} expression={now > T.higher ? "angry" : "neutral"} />
        <TribeWoman x={1440} y={905} scale={1.2} tone={0} facing={-1} />
        {/* shared food by the fire */}
        <g {...O} opacity={1 - beam}>
          <ellipse cx={FIRE.x + 150} cy={895} rx={50} ry={14} fill={PAL.wood} />
          <circle cx={FIRE.x + 135} cy={880} r={12} fill={PAL.coral} />
          <circle cx={FIRE.x + 162} cy={882} r={12} fill={PAL.mustard} />
        </g>
        {now > T.envy && now < T.researchers && <Note x={1220} y={300} text="ENVY?" s={popAt(now, T.envy)} color={PAL.bad} />}
        {now > T.higher && now < T.researchers && <Note x={1220} y={380} text="A CHALLENGE?" s={popAt(now, T.higher)} color={PAL.bad} />}
      </Savanna>
      {rankCard > 0.01 && (
        <g transform={`translate(960 40) scale(${rankCard}) translate(-960 -40)`}>
          <StudyCard x={960} y={40} badge="PAUL GILBERT · JUSTIN WEEKS" title="SOCIAL RANK THEORY" line={now > T.rank ? "judged well = rank up = conflict?" : undefined} w={900} accent={PAL.plum} />
        </g>
      )}
    </Cam04>
  );
};

// Screen-space cards during M2 (upper area, above the heads): Keltner, the pup, Dijk.
const BlushCards: React.FC<{ readonly now: number }> = ({ now }) => {
  const k = popAt(now, T.y1997) * (1 - ramp(now, T.dog - 0.3, T.dog));
  const dog = popAt(now, T.dog - 0.2) * (1 - ramp(now, T.works, T.works + 0.3));
  const dijk = popAt(now, T.y2009) * (1 - ramp(now, T.says - 0.3, T.says));
  const roll = ease(ramp(now, T.dog + 0.2, T.dog + 0.8));
  const icons = [T.theBlush, T.glance, T.shrinking].map((t) => popAt(now, t));
  return (
    <>
      {k > 0.01 && (
        <g transform={`translate(960 40) scale(${k}) translate(-960 -40)`}>
          <StudyCard x={960} y={40} badge="1997 · KELTNER & BUSWELL" title="EMBARRASSMENT = APPEASEMENT" w={960} accent={PAL.coral} />
          {["BLUSH", "EYES DOWN", "SHRINK"].map((t, i) => (
            <g key={t} transform={`translate(${700 + i * 260} 280) scale(${icons[i]})`} {...O}>
              <rect x={-110} y={-36} width={220} height={72} rx={18} fill={PAL.paper} />
              <Label x={0} y={12} text={t} size={34} color={PAL.coral} />
            </g>
          ))}
        </g>
      )}
      {dog > 0.01 && (
        <g transform={`translate(960 210) scale(${dog})`} {...O}>
          <rect x={-330} y={-170} width={660} height={340} rx={26} fill="#fff0dc" strokeWidth={3} />
          <Pup x={-60} y={120} scale={1.1} roll={roll} wag={now * 10} />
          {now > T.threat && <Label x={170} y={-60} text="I'M NO THREAT" size={38} color={PAL.navy} />}
          {now > T.please && <Label x={170} y={0} text="PLEASE DON'T" size={34} color={PAL.coral} />}
          {now > T.please && <Label x={170} y={44} text="COME AFTER ME" size={34} color={PAL.coral} />}
        </g>
      )}
      {dijk > 0.01 && (
        <g transform={`translate(960 40) scale(${dijk}) translate(-960 -40)`}>
          <StudyCard x={960} y={40} badge="2009 · DIJK, DE JONG & PETERS" title="BLUSHING AFTER A MISHAP" line={now > T.favorably ? "judged more favorably ✓" : undefined} w={900} accent={PAL.teal} />
        </g>
      )}
    </>
  );
};

export const Body4: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, ...[SAV, M2].map((c) => 1 - Math.abs(now - c) / 0.25)) * 0.85;
  return (
    <Stage04>
      {now < SAV ? <Meeting now={now} second={false} /> : now < M2 ? <SavannaShot now={now} /> : <Meeting now={now} second />}
      {now >= M2 && <BlushCards now={now} />}
      {now > T.because && now < T.most && (
        <g transform={`translate(960 110) scale(${popAt(now, T.because)})`} {...O}>
          <rect x={-180} y={-46} width={360} height={92} rx={20} fill={PAL.coral} />
          <Label x={0} y={16} text="SWITCH 3" size={48} color={PAL.paper} />
        </g>
      )}
      {now > T.shade && (
        <g transform={`translate(960 110) scale(${popAt(now, T.shade)})`} {...O}>
          <rect x={-200} y={-46} width={400} height={92} rx={20} fill={PAL.good} />
          <Label x={0} y={16} text="SWITCH 3 ✓" size={48} color={PAL.paper} />
        </g>
      )}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY4_SFX: SfxCue[] = [
  { at: T.soFar, name: "whoosh-soft" },
  { at: T.physical, name: "pop-small" },
  { at: T.cheeks, name: "boil", len: 1.0 },
  { at: T.hands, name: "squeak" },
  { at: T.clap, name: "cheer", gain: 0.35, len: 1.6 },
  { at: T.because, name: "pop" },
  { at: SAV, name: "whoosh" },
  { at: T.most + 0.3, name: "fire-synth", gain: 0.5, len: 3.0 },
  { at: T.standing, name: "heavenly-shimmer" },
  { at: T.standing + 0.4, name: "whoosh-soft" },
  { at: T.envy, name: "pop-small" },
  { at: T.higher, name: "pop-small" },
  { at: T.researchers, name: "swipe" },
  { at: T.rank, name: "ding" },
  { at: M2, name: "whoosh" },
  { at: M2 + 0.1, name: "click" },
  { at: T.alarm, name: "pop" },
  { at: T.good, name: "beep-monitor", gain: 0.4, len: 1.0 },
  { at: T.blush, name: "boil", len: 0.8 },
  { at: T.y1997, name: "swipe" },
  { at: T.theBlush, name: "pop-small" },
  { at: T.glance, name: "pop-small" },
  { at: T.shrinking, name: "pop-small" },
  { at: T.dog - 0.2, name: "swipe" },
  { at: T.dog + 0.2, name: "woof", gain: 0.5 },
  { at: T.threat, name: "pop" },
  { at: T.y2009, name: "swipe" },
  { at: T.favorably, name: "ding" },
  { at: T.team - 0.2, name: "pop" },
  { at: T.swinging - 0.2, name: "whoosh" },
  { at: T.shade, name: "heavenly-shimmer" },
];
