// Part 1 · body (HOOK_END ~0:24 → ~1:37).
// A (bedroom, continues the hook's push-in): the 3:14 clock, typing dots deleted, phone face down, "cold / unbothered",
//   the brick wall builds, INSIDE inset (water rising, Brain), "feel nothing?" ✗ → "drowning", banner WHY WE GO QUIET.
// B (apartment living room): Maya's two stories (POWER GAME / DOESN'T CARE, ✓ "sometimes a weapon"), Brain + stethoscope
//   + OVERLOAD gauge on "lockdown", Ethan's scribbled thought, padlock + "…", roadmap of three cards.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { HAND_FONT, SceneProps, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Brain, Ethan, Maya, PAL } from "../lib/cast";
import { Apartment, BED_EDGE, Cam04, EthanBedroom, Stage04 } from "../lib/places";
import {
  BrickWall,
  ChapterBanner,
  FloodInset,
  Gauge,
  HeldPhone,
  IconCard,
  IconCrown,
  IconMask,
  IconShrug,
  IconStopwatch,
  IconSwitch,
  Mark,
  O,
  Padlock,
  RED,
  Speech,
  Stethoscope,
  Tag,
  Thought,
  ease,
} from "../lib/props";
import { at, endOf } from "../lib/words";
import { HOOK_END } from "./hook";

export const BODY1_START = HOOK_END;
export const PART1_END = (endOf("back online") + at("In the 1980s")) / 2;

const T = {
  read: at("The one who read"),
  three14: at("3:14", at("The one who read")),
  types: at("types three"),
  deletes: at("deletes them"),
  faceDown: at("puts the phone"),
  quiet: at("goes completely quiet"),
  outside: at("From the outside"),
  cold: at("look cold"),
  unbothered: at("Unbothered"),
  brick: at("brick wall"),
  inside: at("Inside, according"),
  opposite: at("the opposite is"),
  nothing: at("feel nothing"),
  goingQuiet: at("They're going quiet"),
  drowning: at("drowning"),
  drownEnd: endOf("drowning"),
  B: at("When someone goes quiet in the middle"),
  twoStories: at("two stories"),
  power: at("power game"),
  dontCare: at("don't care enough"),
  weapon: at("used as a weapon"),
  forALot: at("But for a lot"),
  lockdown: at("automatic lockdown"),
  explain: at("They want to explain"),
  hear: at("hear the words"),
  throat: at("throat tightens"),
  blank: at("face goes blank"),
  nothingOut: at("nothing comes out"),
  nextFew: at("In the next few minutes"),
  dim: at("dim its own"),
  hiding: at("hiding your pain"),
  online: at("bring a silent"),
};
const XF = 0.6; // crossfade A → B

// ---------------- A: Ethan's bedroom ----------------
const PhoneCard: React.FC<{ readonly now: number }> = ({ now }) => {
  const s = popAt(now, T.types - 0.1);
  const out = 1 - ramp(now, T.faceDown, T.faceDown + 0.4);
  if (s < 0.01 || out <= 0) return null;
  const dels = [T.deletes, T.deletes + 0.25, T.deletes + 0.5];
  const left = 3 - dels.filter((d) => now >= d).length;
  return (
    <g transform={`translate(1240 420) scale(${s})`} opacity={out}>
      <rect x={-120} y={-200} width={240} height={400} rx={34} fill={PAL.navy} {...O} strokeWidth={3} />
      <rect x={-100} y={-170} width={200} height={330} rx={14} fill={PAL.skyLight} {...O} />
      <rect x={-86} y={-150} width={150} height={50} rx={18} fill="#e8e4da" {...O} />
      <text x={-11} y={-117} textAnchor="middle" fontFamily={HAND_FONT} fontSize={22} fill={PAL.ink} stroke="none">
        can we talk?
      </text>
      <rect x={-86} y={96} width={172} height={46} rx={18} fill="#ffffff" {...O} />
      {[0, 1, 2]
        .filter((i) => i < left)
        .map((i) => {
          const b = now < T.deletes ? Math.max(0, Math.sin(now * 9 - i * 0.9)) * 6 : 0;
          return <circle key={i} cx={-56 + i * 26} cy={119 - b} r={7} fill={now < T.deletes ? PAL.blue : RED} stroke="none" />;
        })}
    </g>
  );
};

const SceneA: React.FC<{ readonly now: number }> = ({ now }) => {
  const scale = 1.35;
  const holding = now < T.faceDown + 0.25;
  // the phone travels from his hands to the duvet and lands face down
  const fly = ease(ramp(now, T.faceDown, T.faceDown + 0.5));
  const px = BED_EDGE.x + (980 - BED_EDGE.x) * fly;
  const py = 705 + (752 - 705) * fly - Math.sin(fly * Math.PI) * 60;
  const wall = ease(ramp(now, T.brick, T.brick + 2.6));
  const inset = popAt(now, T.inside);
  const water = 0.3 + 0.62 * ease(ramp(now, T.goingQuiet, T.drownEnd));
  const coldTags = 1 - ramp(now, T.inside - 0.4, T.inside);
  const chest = { x: BED_EDGE.x + 26, y: BED_EDGE.y - (242 - 70) * scale };
  return (
    <Cam04
        now={now}
        keys={[
          [BODY1_START, 1.22, 790, 640],
          [T.read - 0.2, 1.22, 790, 640],
          [T.read + 0.9, 1.2, 880, 500],
          [T.types - 0.3, 1.2, 880, 500],
          [T.types + 0.6, 1.3, 1000, 560],
          [T.quiet, 1.3, 1000, 560],
          [T.outside + 0.6, 1.05, 900, 560],
          [T.inside, 1.05, 920, 560],
          [T.inside + 0.8, 1.12, 1030, 560],
          [T.drownEnd + 0.3, 1.12, 1030, 560],
        ]}
      >
      <EthanBedroom time="3:14" win={1 - inset}>
        {/* clock call-out */}
        <Tag x={1150} y={250} text="3:14 PM" s={popAt(now, T.three14) * (1 - ramp(now, T.types - 0.4, T.types))} color={PAL.coral} size={40} />
        <PhoneCard now={now} />
        <Ethan x={BED_EDGE.x} y={BED_EDGE.y} scale={scale} sitting expression="neutral" hold={holding ? <HeldPhone /> : undefined} />
        {!holding || fly > 0 ? (
          now >= T.faceDown + 0.25 ? (
            <g transform={`translate(${px} ${py}) scale(1 ${Math.max(0.5, Math.abs(Math.cos(fly * Math.PI)))})`}>
              <rect x={-44} y={-16} width={88} height={32} rx={9} fill={fly > 0.5 ? PAL.navy : PAL.skyLight} {...O} />
            </g>
          ) : null
        ) : null}
        {/* "goes completely quiet": a muted-speaker icon */}
        {now > T.quiet && (
          <g transform={`translate(560 430) scale(${popAt(now, T.quiet) * (1 - ramp(now, T.outside, T.outside + 0.3))})`}>
            <circle r={44} fill={PAL.paper} {...O} />
            <path d="M -22 -10 L -10 -10 L 6 -24 L 6 24 L -10 10 L -22 10 Z" fill={PAL.navy} {...O} />
            <path d="M 14 -12 L 30 12 M 30 -12 L 14 12" stroke={RED} strokeWidth={5} strokeLinecap="round" />
          </g>
        )}
        <Tag x={360} y={390} text="COLD?" s={popAt(now, T.cold)} opacity={coldTags} color={PAL.blue} size={38} rot={-4} />
        <Tag x={360} y={490} text="UNBOTHERED?" s={popAt(now, T.unbothered)} opacity={coldTags} color={PAL.blue} size={38} rot={3} />
        <BrickWall x0={560} x1={990} y0={430} y1={905} build={wall} />
        {/* INSIDE inset joined to the chest */}
        {inset > 0.01 && (
          <g opacity={1 - ramp(now, T.drownEnd + 0.2, T.drownEnd + 0.6)}>
            <path d={`M ${chest.x} ${chest.y} L 1130 ${470}`} stroke={RED} strokeWidth={4} strokeDasharray="12 8" opacity={inset} />
            <circle cx={chest.x} cy={chest.y} r={13} fill={RED} {...O} opacity={inset} />
            <FloodInset id="p1a" x={1360} y={440} s={inset} water={water} mood={now > T.goingQuiet ? "scared" : "worried"} />
            <Tag x={1360} y={690} text="FEEL NOTHING?" s={popAt(now, T.nothing)} color={PAL.navy} size={34} />
            <Mark x={1525} y={665} ok={false} s={popAt(now, T.goingQuiet)} r={30} />
          </g>
        )}
      </EthanBedroom>
    </Cam04>
  );
};

// ---------------- B: the apartment living room ----------------
const SceneB: React.FC<{ readonly now: number }> = ({ now }) => {
  const sc = 1.4;
  const head = 905 - 318 * sc;
  const thought = popAt(now, T.twoStories) * (1 - ramp(now, T.forALot, T.forALot + 0.4));
  const brainX = 1900 - (1900 - 1600) * ease(ramp(now, T.forALot, T.forALot + 2.2));
  const brainWalk = now > T.forALot && now < T.forALot + 2.2;
  const brainOut = 1 - ramp(now, T.explain - 0.2, T.explain + 0.3);
  const gauge = popAt(now, T.lockdown) * (1 - ramp(now, T.explain - 0.2, T.explain + 0.2));
  const eThought = popAt(now, T.explain) * (1 - ramp(now, T.throat, T.throat + 0.3));
  const roadmap = now >= T.nextFew - 0.3;
  return (
    <Cam04
        now={now}
        keys={[
          [T.B, 1.08, 930, 560],
          [T.forALot, 1.08, 930, 560],
          [T.forALot + 1.2, 1.12, 1080, 560],
          [T.throat, 1.2, 1020, 560],
          [T.nextFew, 1.2, 1020, 560],
          [T.nextFew + 0.9, 1.0, 960, 540],
        ]}
        worldW={1920}
      >
      <Apartment>
        <g>
          <Maya x={640} y={905} scale={sc} facing={1} expression={now < T.forALot ? "angry" : "worried"} leftArm={now < T.forALot ? 42 + Math.sin(now * 3) * 8 : 14} rightArm={now < T.forALot ? 58 + Math.sin(now * 3 + 1) * 8 : 14} />
          <Ethan x={1250} y={905} scale={sc} facing={-1} expression="neutral" crossedArms={now < T.explain} />
          <BrickWall x0={1080} x1={1430} y0={420} y1={905} build={1} />
        </g>
        {/* Maya's two stories */}
        {thought > 0.01 && (
          <Thought x={640} y={265} w={680} h={210} tx={660} ty={head - 85} s={thought * 0.95}>
            <IconCard x={-170} y={0} s={popAt(now, T.power)} title="POWER|GAME" color={PAL.mustard} w={290}>
              <IconCrown />
            </IconCard>
            <IconCard x={170} y={0} s={popAt(now, T.dontCare)} title="DOESN'T|CARE" color={PAL.sky} w={290}>
              <IconShrug />
            </IconCard>
            <Mark x={-50} y={-62} ok s={popAt(now, T.weapon)} r={26} />
          </Thought>
        )}
        {/* Brain checks the wall with a stethoscope */}
        {now > T.forALot && brainOut > 0 && (
          <g opacity={brainOut}>
            <Brain x={brainX} y={905} scale={0.9} mood="worried" walkPhase={brainWalk ? now * 8 : undefined} leftArm={brainWalk ? 20 : 70} rightArm={20} />
            {!brainWalk && (
              <g transform={`translate(${brainX - 161} ${905 - 129})`}>
                <Stethoscope />
              </g>
            )}
          </g>
        )}
        <Gauge x={1640} y={300} v={0.15 + 0.8 * ease(ramp(now, T.lockdown, T.lockdown + 1.2))} s={gauge} label="OVERLOAD" />
        {/* Ethan wants to explain: words he can almost hear */}
        {eThought > 0.01 && (
          <Thought x={1240} y={300} w={400} h={170} tx={1250} ty={head - 85} s={eThought}>
            {[-44, 0, 44].map((dy, i) => (
              <path
                key={dy}
                d={`M -140 ${dy} q 20 -14 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0 t 40 0`}
                fill="none"
                stroke={PAL.navy}
                strokeWidth={5}
                strokeLinecap="round"
                strokeDasharray={300}
                strokeDashoffset={300 * (1 - ramp(now, T.hear + i * 0.2, T.hear + i * 0.2 + 0.6))}
              />
            ))}
          </Thought>
        )}
        {/* throat tightens → padlock; nothing comes out → "…" */}
        {now > T.throat && (
          <g opacity={1 - ramp(now, T.nextFew - 0.3, T.nextFew + 0.2)}>
            <Padlock x={1510} y={470} s={popAt(now, T.throat)} />
            <Speech x={1040} y={380} text="…" tx={1200} ty={head + 22} s={popAt(now, T.nothingOut)} size={60} />
          </g>
        )}
        {/* roadmap */}
        {roadmap && (
          <g>
            <IconCard x={430} y={200} s={popAt(now, T.dim)} title="SPEECH|SWITCH" color={PAL.mustard} w={360}>
              <IconSwitch />
            </IconCard>
            <IconCard x={960} y={200} s={popAt(now, T.hiding)} title="POKER-FACE|TRAP" color={PAL.lavender} w={380}>
              <IconMask />
            </IconCard>
            <IconCard x={1490} y={200} s={popAt(now, T.online)} title="THE|RESET" color={PAL.sky} w={360}>
              <IconStopwatch k={ramp(now, T.online, T.online + 3)} />
            </IconCard>
          </g>
        )}
      </Apartment>
    </Cam04>
  );
};

export const Body1: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const dipIn = ramp(now, T.B - XF, T.B - 0.15);
  const dipOut = ramp(now, T.B - 0.15, T.B + 0.4);
  const dip = dipIn * (1 - dipOut);
  const banner = popAt(now, T.drownEnd) * (1 - ramp(now, T.B + 1.2, T.B + 1.7));
  return (
    <Stage04>
      {now < T.B - 0.15 ? <SceneA now={now} /> : <SceneB now={now} />}
      {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill={PAL.cream} opacity={dip} stroke="none" />}
      <ChapterBanner text="WHY WE GO QUIET" s={banner} y={130} color={PAL.blue} />
    </Stage04>
  );
};

export const BODY1_SFX: SfxCue[] = [
  { at: T.read + 0.1, name: "whoosh-soft" },
  { at: T.three14, name: "clock-tick", len: 1.2 },
  { at: T.types - 0.1, name: "pop" },
  { at: T.types + 0.2, name: "typing", len: 1.6 },
  { at: T.deletes, name: "click" },
  { at: T.deletes + 0.25, name: "click" },
  { at: T.deletes + 0.5, name: "click" },
  { at: T.faceDown + 0.45, name: "thud-synth" },
  { at: T.quiet, name: "pop-small" },
  { at: T.outside + 0.1, name: "whoosh-soft" },
  { at: T.cold, name: "pop-small" },
  { at: T.unbothered, name: "pop-small" },
  { at: T.brick, name: "stone-grind", len: 2.4, gain: 0.6 },
  { at: T.inside, name: "pop" },
  { at: T.inside + 0.3, name: "bubbles", len: 2 },
  { at: T.nothing, name: "pop-small" },
  { at: T.goingQuiet, name: "click" },
  { at: T.drowning, name: "gurgle", len: 1.6 },
  { at: T.drownEnd, name: "ding" },
  { at: T.B - 0.4, name: "whoosh" },
  { at: T.twoStories, name: "pop-small" },
  { at: T.power, name: "pop" },
  { at: T.dontCare, name: "pop" },
  { at: T.weapon + 0.2, name: "ding" },
  { at: T.forALot, name: "footsteps", len: 2 },
  { at: T.lockdown, name: "pop" },
  { at: T.lockdown + 0.4, name: "beep-monitor", len: 1 },
  { at: T.explain, name: "pop-small" },
  { at: T.hear, name: "marker", len: 1.2 },
  { at: T.throat, name: "click" },
  { at: T.nothingOut, name: "pop-small" },
  { at: T.nextFew + 0.3, name: "whoosh-soft" },
  { at: T.dim, name: "pop" },
  { at: T.hiding, name: "pop" },
  { at: T.online, name: "pop" },
  { at: T.online + 0.4, name: "ding" },
];
