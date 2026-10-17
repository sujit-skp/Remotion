// Part 1 · body (HOOK_END "His boss blinks" ~0:39 → before "To see why Ethan" ~1:34).
// A (office, continues the hook): Rachel backs away, the chair rolls in and Ethan slumps into it; push-in; "your mouth starts
//   arguing"; a spotlight sweeps past ("strangely exposed"); sticky notes HUMBLE? / AWKWARD?; zoom into the wall →
// B (blueprint): the panel of four switches, each lit with its icon on its words; "which switch / costs / two-second trick";
//   title card WHY PRAISE FEELS LIKE A THREAT.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, PAL, Rachel } from "../lib/cast";
import { Blueprint, Cam04, Label, Office, SpotCone, Stage04, SwitchPanel, Trophy } from "../lib/places";
import { Bubble, IconFile, IconScroll, IconSpot, IconTrapGift, OfficeChair, Sticky, Stopwatch, Tag } from "../lib/props";
import { at, endOf } from "../lib/words";
import { HOOK_END } from "./hook";

export const BODY1_START = HOOK_END;
export const PART1_END = (endOf("turns the alarm off") + at("To see why Ethan")) / 2;

const T = {
  nods: at("nods"),
  backs: at("slowly backs away"),
  ever: at("Have you ever done this"),
  kindness: at("real piece of kindness"),
  mouth: at("your mouth starts"),
  arguing: at("arguing with them"),
  walk: at("You walk away"),
  exposed: at("strangely exposed"),
  dodged: at("dodged a spotlight"),
  usually: at("We usually call this"),
  humble: at("being humble"),
  bad: at("bad at compliments"),
  stranger: at("something stranger"),
  hood: at("under the hood"),
  freezes: at("When your brain freezes"),
  broken: at("isn't broken"),
  defense: at("defense program"),
  four: at("four separate switches"),
  wired: at("Depending on how"),
  file: at("corrupted file"),
  contract: at("a contract you'll"),
  spotlight: at("a spotlight that"),
  ambush: at("first move of an ambush"),
  byEnd: at("By the end"),
  fires: at("which switch fires"),
  costs: at("quietly costs you"),
  trick: at("two-second trick"),
  alarm: endOf("turns the alarm off"),
};
const ease = (k: number) => k * k * (3 - 2 * k);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const EX = 990;
const XB = T.stranger + 0.1; // office → blueprint (flash)

const OfficePart: React.FC<{ readonly now: number }> = ({ now }) => {
  const back = ease(ramp(now, T.backs, T.backs + 1.6));
  const rx = lerp(1580, 2200, back);
  const rWalk = back > 0 && back < 1 ? now * 7 : undefined;
  const chairK = ease(ramp(now, T.backs + 1.0, T.backs + 1.6));
  const chairX = lerp(620, EX, chairK);
  const sitting = now > T.backs + 1.5;
  const spot = ramp(now, T.exposed - 0.3, T.dodged + 0.8);
  const spotX = lerp(300, 1750, ease(spot));
  const inSpot = Math.abs(spotX - EX) < 200;
  const notes = [popAt(now, T.humble), popAt(now, T.bad)];
  return (
    <Cam04
      now={now}
      keys={[
        [HOOK_END, 1.0, 960, 540],
        [T.ever, 1.0, 960, 540],
        [T.kindness, 1.25, 1020, 560],
        [T.walk, 1.25, 1020, 560],
        [T.exposed, 1.0, 960, 540],
        [T.usually, 1.0, 960, 540],
        [T.humble, 1.15, 1150, 520],
        [T.stranger - 0.4, 1.15, 1150, 520],
        [XB, 2.6, 1235, 265],
      ]}
    >
      <Office slide="Q3 PLAN" ticks={12}>
        {rx < 2190 && <Rachel x={rx} y={905} scale={1.45} facing={-1} expression={now < T.nods ? "shock" : "worried"} walkPhase={rWalk !== undefined ? -rWalk : undefined} leftArm={now < T.backs ? 40 : 20} rightArm={15} />}
        <Trophy x={1290} y={860} s={1} rot={100} shine={0} />
        {spot > 0 && spot < 1 && <SpotCone x={spotX} top={-20} w={170} a={Math.sin(spot * Math.PI)} />}
        {chairK > 0 && <OfficeChair x={chairX} back={1} />}
        <Ethan
          x={EX}
          y={905}
          scale={1.45}
          sitting={sitting}
          facing={sitting ? -1 : 1}
          expression={now < T.backs ? "worried" : now < T.walk ? "sad" : inSpot ? "shock" : "sad"}
          blush={1 - ramp(now, T.ever, T.walk)}
          sweat={inSpot ? 2 : 0}
        />
        {/* "your mouth starts arguing with them" */}
        <Bubble x={720} y={300} text="NO, IT WAS NOTHING..." tx={930} ty={470} s={popAt(now, T.arguing)} opacity={1 - ramp(now, T.walk, T.walk + 0.4)} />
        <Sticky x={1110} y={250} text="HUMBLE?" s={notes[0]} rot={-4} />
        <Sticky x={1360} y={280} text="AWKWARD?" s={notes[1]} rot={3} color="#ffd1dc" />
      </Office>
    </Cam04>
  );
};

const ICONS = [IconFile, IconScroll, IconSpot, IconTrapGift];
const BlueprintPart: React.FC<{ readonly now: number }> = ({ now }) => {
  const unroll = ease(ramp(now, XB, XB + 0.8));
  const panel = popAt(now, T.four);
  const lit = [T.file, T.contract, T.spotlight, T.ambush];
  // "which switch fires": a highlight runs across the four switches
  const run = now > T.fires && now < T.costs ? Math.floor((now - T.fires) * 6) % 4 : -1;
  const states = lit.map((t, i) => (i === run ? 1 : now > t ? 0 : 0.5));
  return (
    <Cam04
      now={now}
      keys={[
        [XB, 1.0, 960, 540],
        [T.four, 1.0, 960, 540],
        [T.byEnd, 1.0, 960, 540],
      ]}
    >
      <Blueprint unroll={unroll}>
        <Label x={960} y={190} text={now < T.byEnd ? "YOUR BRAIN'S DEFENSE PROGRAM" : "WHY PRAISE FEELS LIKE A THREAT"} size={56} color={now < T.byEnd ? PAL.paper : PAL.mustard} />
        {/* the Brain studies the blueprint until the panel appears */}
        {now < T.four + 0.6 && (
          <g opacity={1 - ramp(now, T.four, T.four + 0.6)}>
            <Brain x={420} y={930} scale={0.95} mood={now < T.broken ? "worried" : "happy"} leftArm={20} rightArm={now < T.broken ? 150 : 40} />
            <g transform={`translate(560 520) scale(${popAt(now, T.stranger + 0.4) * (1 - ramp(now, T.broken - 0.2, T.broken))})`}>
              <Label x={0} y={0} text="?" size={140} color={PAL.mustard} />
            </g>
          </g>
        )}
        {now > T.hood + 0.3 && now < T.four && (
          <g transform={`translate(960 520) scale(${popAt(now, T.broken)})`}>
            <Label x={0} y={0} text="NOT BROKEN" size={72} color={PAL.paper} />
            <Label x={0} y={80} text="A DEFENSE" size={56} color={PAL.mustard} />
          </g>
        )}
        <g transform={`translate(960 ${300 + 430 / 2}) scale(${panel}) translate(-960 ${-(300 + 430 / 2)})`}>
          <SwitchPanel x={960} y={300} states={states} />
        </g>
        {ICONS.map((Ic, i) => (
          <Ic key={i} x={390 + i * 380} y={845} s={popAt(now, lit[i] + 0.1) * 1.1} />
        ))}
      </Blueprint>
      <Stopwatch x={1660} y={170} s={popAt(now, T.trick)} k={ramp(now, T.trick, T.trick + 1.5)} />
      <Tag x={300} y={170} text="COST?" s={popAt(now, T.costs)} />
    </Cam04>
  );
};

export const Body1: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const flash = Math.max(0, 1 - Math.abs(now - XB) / 0.25);
  return (
    <Stage04>
      {now < XB ? <OfficePart now={now} /> : <BlueprintPart now={now} />}
      {flash > 0 && <rect width={1920} height={1080} fill={PAL.paper} opacity={flash} stroke="none" />}
    </Stage04>
  );
};

export const BODY1_SFX: SfxCue[] = [
  { at: T.nods, name: "pop-small" },
  { at: T.backs, name: "footsteps", len: 1.4 },
  { at: T.backs + 1.0, name: "squeak" },
  { at: T.backs + 1.55, name: "thud-synth" },
  { at: T.kindness, name: "whoosh-soft" },
  { at: T.arguing, name: "pop" },
  { at: T.exposed - 0.3, name: "whoosh" },
  { at: T.dodged, name: "whoosh-soft" },
  { at: T.humble, name: "pop-small" },
  { at: T.bad, name: "pop-small" },
  { at: T.stranger - 0.3, name: "whoosh" },
  { at: XB + 0.1, name: "swipe" },
  { at: T.broken, name: "ding" },
  { at: T.four, name: "pop" },
  { at: T.file, name: "click" },
  { at: T.file + 0.1, name: "pop-small" },
  { at: T.contract, name: "click" },
  { at: T.contract + 0.1, name: "pop-small" },
  { at: T.spotlight, name: "click" },
  { at: T.spotlight + 0.1, name: "pop-small" },
  { at: T.ambush, name: "click" },
  { at: T.ambush + 0.1, name: "pop-small" },
  { at: T.fires, name: "clock-tick", len: 1.2 },
  { at: T.costs, name: "pop" },
  { at: T.trick, name: "timer", len: 1.4 },
  { at: T.byEnd, name: "heavenly-shimmer" },
  { at: T.stranger + 0.4, name: "pop-small" },
];
