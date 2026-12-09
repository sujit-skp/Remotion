import React from "react";
import { Audio, Sequence, interpolate, staticFile } from "remotion";
import { FPS } from "./theme";

export type SfxName =
  | "car-bump" | "hubcap-slap" | "tray-clatter" | "van-rolling"
  | "pop" | "pop-small" | "click" | "swipe" | "marker" | "typing"
  | "whoosh" | "whoosh-soft" | "ding" | "dingdong" | "owl-synth" | "crunch-synth" | "crunch-synth1" | "crunch-synth2"
  | "boing" | "boing-synth" | "boing-synth1" | "boing-synth2" | "fiddle-synth" | "fiddle-synth1" | "fiddle-synth2" | "clap-synth" | "clap-synth1" | "clap-synth2" | "claps" | "claps1" | "claps2" | "ollie-snore" | "bonk" | "knock" | "knock1" | "knock2" | "notification-v" | "notification-v1" | "notification-v2" | "clink-v" | "clink-v1" | "clink-v2" | "splash-v" | "splat-v" | "phone-buzz-v" | "phone-buzz-v1" | "record-scratch" | "buzzer-wrong" | "slam" | "angry-grumble"
  | "gasp" | "crickets" | "sad-trombone" | "heartbeat" | "tension-riser" | "boom"
  | "cash-register" | "coins" | "money-count" | "jackpot" | "forklift" | "ship-horn"
  | "clock-tick" | "car-horn" | "car-zoom" | "helicopter" | "plane"
  | "phone-hold" | "dice" | "candy-jar" | "camera-shutter" | "camera-shutter-synth" | "camera-shutter-synth1" | "camera-shutter-synth2" | "camera-shutter-synth3" | "marker-synth" | "marker-synth1" | "marker-synth2" | "neuron-zap-synth" | "neuron-zap-synth1" | "neuron-zap-synth2" | "clock-tick-synth" | "clock-tick-synth1" | "clock-tick-synth2" | "footsteps-synth" | "footsteps-synth1" | "footsteps-synth2" | "pop-small-v" | "pop-small-v1" | "pop-small-v2" | "pop-small-v3" | "pop-small-v4" | "click-v" | "click-v1" | "click-v2" | "click-v3" | "clank-synth" | "clank-synth1" | "clank-synth2" | "scrub-synth" | "scrub-synth1" | "scrub-synth2" | "dingdong-synth" | "dingdong-synth1" | "dingdong-synth2" | "swipe-v" | "swipe-v1" | "swipe-v2" | "swipe-v3" | "squeak-synth" | "squeak-synth1" | "squeak-synth2" | "pop-v" | "pop-v1" | "pop-v2" | "pop-v3" | "treadmill" | "thermostat"
  | "neuron-zap" | "power-down" | "power-down-synth" | "power-down-synth1" | "power-down-synth2" | "power-down-synth3" | "glitch" | "beep-monitor" | "baboon" | "savanna"
  | "flatline" | "tunnel-wind" | "glass-shatter" | "heavenly-shimmer" | "heavenly-shimmer1" | "heavenly-shimmer2" | "footsteps" | "door-light"
  // variant families made 2026-10-20 (synth.py --variants) for DevKathaHQ story 01, so repeats rotate
  | "aura-hum-synth" | "aura-hum-synth1" | "aura-hum-synth2" | "boom-synth" | "boom-synth1" | "boom-synth2" | "boom-synth3" | "churn-synth" | "churn-synth1" | "churn-synth2" | "divine-hit-synth" | "divine-hit-synth1" | "divine-hit-synth2" | "gong-synth" | "gong-synth1" | "heartbeat-synth" | "heartbeat-synth1" | "heartbeat-synth2" | "heavenly-shimmer-synth" | "heavenly-shimmer-synth1" | "heavenly-shimmer-synth2" | "heavenly-shimmer-synth3" | "heavenly-shimmer-synth4" | "heavenly-shimmer-synth5" | "hiss-synth" | "hiss-synth1" | "hiss-synth2" | "poison-smoke-synth" | "poison-smoke-synth1" | "poison-smoke-synth2" | "riser-synth" | "riser-synth1" | "rumble-low" | "rumble-low1" | "rumble-low2" | "sea-waves-synth" | "sea-waves-synth1" | "shankh-synth" | "shankh-synth1" | "singing-bowl" | "singing-bowl1" | "singing-bowl2" | "sparkle-twinkle" | "sparkle-twinkle1" | "sparkle-twinkle2" | "stone-grind-synth" | "stone-grind-synth1" | "stone-grind-synth2" | "temple-bell" | "temple-bell1" | "temple-bell2" | "temple-bell3" | "war-drums-synth" | "war-drums-synth1" | "wind-synth" | "wind-synth1" | "wind-synth2"
  // generated with tools/synth.py
  | "phone-buzz" | "notification" | "notification1"
  // Story 12 desk-bell family (tools/synth.py ding --name deskbell, matched to ding)
  | "deskbell" | "deskbell1" | "deskbell2"
  | "bell-synth" | "bowl-synth" | "sparkle-synth" | "thud-synth" | "rumble-synth"
  | "fire-synth" | "snore-synth" | "sneeze-synth" | "sneeze-synth1" | "sneeze-synth2" | "giggle-synth" | "giggle-synth1" | "giggle-synth2" | "flies-buzz" | "flies-buzz1" | "flies-buzz2" | "splash-synth" | "splash-synth1" | "splash-synth2" | "roar-synth" | "roar-synth1" | "siren-synth" | "flies-synth"
  // farm / animal sounds (tools/synth.py, shared with CucuAdventures)
  | "honk" | "honk1" | "honk2" | "honk-sad" | "honk-sad1" | "honk-sad2" | "honk-ask" | "honk-ask1" | "honk-ask2" | "honk-scared" | "honk-scared1" | "honk-scared2"
  | "rooster" | "rooster1" | "cluck" | "cluck1" | "bleat" | "bleat1" | "clink" | "clink1" | "creak" | "creak1" | "tractor" | "rain"
  | "trumpet-synth" | "trumpet-synth1" | "trumpet-synth2" | "trumpet-low-synth" | "trumpet-low-synth1" | "trumpet-low-synth2"
  | "quack-synth" | "quack-synth1" | "quack-synth2" | "peep-synth" | "peep-synth1" | "peep-synth2"
  | "croak-synth" | "croak-synth1" | "croak-synth2" | "croak-small-synth" | "croak-small-synth1" | "croak-small-synth2"
  // water + everyday sounds for The Last Drop (tools/synth.py, shared with CucuAdventures)
  | "drip" | "drip1" | "drip2" | "tap-run" | "splash" | "splash1" | "gurgle" | "squeak" | "squeak1" | "bubbles" | "spray" | "pour" | "clank" | "clank1" | "scrub" | "timer" | "cheer" | "cheer1" | "woof" | "woof1" | "tweet" | "splat" | "splat1"
  // synthesised variants of the everyday sounds (tools/synth.py --match <original>), rotated with the original
  | "pop-synth" | "pop-synth1" | "pop-synth2" | "pop-small-synth" | "pop-small-synth1" | "pop-small-synth2" | "click-synth" | "click-synth1" | "click-synth2" | "whoosh-synth" | "whoosh-synth1" | "whoosh-synth2" | "whoosh-soft-synth" | "whoosh-soft-synth1" | "whoosh-soft-synth2" | "swipe-synth" | "swipe-synth1" | "swipe-synth2" | "ding-synth" | "ding-synth1" | "ding-synth2" | "slam-synth" | "slam-synth1" | "slam-synth2"
  // mythology / katha sounds for Dev Katha HQ (tools/synth.py, shared with CucuAdventures and DevKathaHQ)
  | "shankh" | "damru" | "mridang" | "mridang1" | "war-drums" | "thunder" | "thunder1" | "divine-hit" | "divine-hit1" | "aura-hum"
  | "chakra" | "arrow" | "arrow1" | "arrow2" | "hiss" | "sea-waves" | "churn" | "stone-grind" | "boil" | "gong" | "gong1"
  | "ghungroo" | "crowd-war" | "chains" | "chains1" | "poison-smoke";

// The sound files themselves are pre-mixed (about -25 to -30 dB), so they play at
// full file volume. Use `gain` on a cue to adjust a single moment.

// Long files get cut short (seconds) so they never run over the next moment
const MAX_LENGTH: Partial<Record<SfxName, number>> = {
  boom: 2.5, crickets: 2.5, heartbeat: 4, "tension-riser": 3, "clock-tick": 3, forklift: 3,
  helicopter: 3, plane: 3, "phone-hold": 3, thermostat: 3, treadmill: 3, savanna: 6, baboon: 4,
  "tray-clatter": 2.2, "van-rolling": 11, "cash-register": 1.8, ding: 1.8, "whoosh-soft": 1.5, typing: 2, "beep-monitor": 2.5, flatline: 2,
  "tunnel-wind": 2.5, "heavenly-shimmer": 2.4, footsteps: 1.8,
  // katha sounds: long tails play out in full unless a cue sets `len`
  shankh: 6.9, damru: 3.3, mridang: 3.5, mridang1: 3.5, "war-drums": 6.5, thunder: 7, thunder1: 7, "divine-hit": 6, "divine-hit1": 6,
  "aura-hum": 15, chakra: 3.3, hiss: 2.8, "sea-waves": 20, churn: 13, "stone-grind": 7, boil: 4.3, gong: 8, gong1: 8, ghungroo: 3,
  "crowd-war": 12, chains: 2.6, chains1: 2.6, "poison-smoke": 5,
};

// A few files arrive un-mixed (much louder than the rest); this brings them to the level of their siblings.
// heavenly-shimmer1/2 are matched to heavenly-shimmer (mean −52.5 dB) — remove an entry once the file is re-mixed.
const FILE_LEVEL: Partial<Record<SfxName, number>> = { "heavenly-shimmer1": 0.019, "heavenly-shimmer2": 0.032 };

// The user's files use this exact spelling
const FILE: Partial<Record<SfxName, string>> = { savanna: "Savanna" };

export interface SfxCue {
  // Absolute time in the voice track (seconds)
  readonly at: number;
  readonly name: SfxName;
  // Volume multiplier on the file's own level (1 = as the file is)
  readonly gain?: number;
  // Override the maximum length (seconds)
  readonly len?: number;
}

// Families of interchangeable files. rotateVariants() cycles each family in time order across a whole
// story, so the same file never plays twice in a row (the user dislikes hearing the same sound over and over).
// Cues can name any member (usually the original); the rotation picks the actual file.
// power-down family (tools/synth.py powerdown, 2026-10-17): the original was replaced (clean end) + 4 synthesised siblings
export const POWER_DOWN_FAMILY: readonly SfxName[] = ["power-down", "power-down-synth", "power-down-synth1", "power-down-synth2", "power-down-synth3"];

export const VARIANT_GROUPS: readonly (readonly SfxName[])[] = [
  POWER_DOWN_FAMILY,
  ["heavenly-shimmer", "heavenly-shimmer1", "heavenly-shimmer2"],
  ["notification", "notification1"],
  ["roar-synth", "roar-synth1"],
  ["pop", "pop-synth", "pop-synth1", "pop-synth2"],
  ["pop-small", "pop-small-synth", "pop-small-synth1", "pop-small-synth2"],
  ["click", "click-synth", "click-synth1", "click-synth2"],
  ["whoosh", "whoosh-synth", "whoosh-synth1", "whoosh-synth2"],
  ["whoosh-soft", "whoosh-soft-synth", "whoosh-soft-synth1", "whoosh-soft-synth2"],
  ["swipe", "swipe-synth", "swipe-synth1", "swipe-synth2"],
  ["ding", "ding-synth", "ding-synth1", "ding-synth2"],
  ["slam", "slam-synth", "slam-synth1", "slam-synth2"],
  ["mridang", "mridang1"],
  ["thunder", "thunder1"],
  ["divine-hit", "divine-hit1"],
  ["gong", "gong1"],
  ["chains", "chains1"],
  ["arrow", "arrow1", "arrow2"],
];

// Give it every cue of a story (all parts); any cue naming a family member gets the next file in that family.
export const rotateVariants = (cues: readonly SfxCue[], groups: readonly (readonly SfxName[])[] = VARIANT_GROUPS): SfxCue[] => {
  const next = new Map<number, number>();
  return [...cues]
    .sort((a, b) => a.at - b.at)
    .map((c) => {
      const g = groups.findIndex((fam) => fam.includes(c.name));
      if (g < 0) {
        return c;
      }
      const i = next.get(g) ?? 0;
      next.set(g, i + 1);
      // keep the original's length cap (e.g. ding 1.8 s) when a variant takes its place
      return { ...c, name: groups[g][i % groups[g].length], len: c.len ?? MAX_LENGTH[c.name] };
    });
};

// Plays a list of cues; `offset` is the absolute time where this composition starts
export const SfxTrack: React.FC<{ readonly cues: readonly SfxCue[]; readonly offset: number }> = ({ cues, offset }) => (
  <>
    {cues
      .filter((c) => c.at >= offset)
      .map((c, i) => {
        const len = c.len ?? MAX_LENGTH[c.name] ?? 2.2;
        const frames = Math.round(len * FPS);
        const level = (c.gain ?? 1) * (FILE_LEVEL[c.name] ?? 1);
        return (
          <Sequence key={`${c.name}-${i}`} from={Math.round((c.at - offset) * FPS)} durationInFrames={frames} layout="none" name={`sfx ${c.name}`}>
            <Audio
              src={staticFile(`sfx/${FILE[c.name] ?? c.name}.mp3`)}
              volume={(f) => level * interpolate(f, [frames - 8, frames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
            />
          </Sequence>
        );
      })}
  </>
);
