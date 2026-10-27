// Part 2 of "The Three Little Pigs and the Big Sneezy Wolf" (voice 322.7–635.3 s): the first sneeze in the straw field,
// Puddles' stick house in Whispering Twig Woods (with a cut-away to Penny on Red Clay Hill), the second sneeze.
// Rebuilt by Claude 2026-10-27 from Antigravity's agLearning/part2 (which overlapped Part 1 and used hand-typed times):
// every cut is timed on a spoken word (wordAt/lineAt), every shot keeps each character fully in or fully out,
// places change through a short soft-white dip, level-matched SFX with rotating variants, no fade until the film's end
// (Part 2 ends on the first half of a white dip; Part 3 opens out of it).
// Render in pieces: Stories/7 ThreeLittlePig/render-part2.sh
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { type Cam, Shot, VIEW, camAt, holdKeys } from "./cam";
import { Barnaby, Bumble, DandelionFluff, Penny, Pip, Puddles, Scooter } from "./cast";
import { SneezeGust } from "./props";
import { TITLE_FONT, ol } from "./theme";
import { FPS, LINES, lineAt, talkOf, wordAt } from "./timing";
import { AT, ScreenFore, VALLEY_W, Valley, ValleySky, feetY } from "./valley";

export const PART2_FROM = 322.7; // Part 1 ends here (between "…eagle eyes!" and Bumble)
export const PART2_TO = 635.3; // after "…biggest sneeze of all?" (634.86), before the hill section (635.86)
export const PART2_FRAMES = Math.round((PART2_TO - PART2_FROM) * FPS);
// piece boundaries (voice s) for rendering in small parts: place changes and big beats
export const PART2_PIECES = [PART2_FROM, 375.4, 427.35, 500.0, 556.8, 595.0, PART2_TO];

const ease = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (now: number, a: number, b: number) => ease(clamp01((now - a) / Math.max(0.001, b - a)));
const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;
const on = (id: number, word: string, nth = 1) => wordAt(id, word, nth) - 0.05; // cut just before a spoken word
const atLine = (id: number) => lineAt(id) - 0.08;

const S = AT.straw;
const Wd = AT.woods;
const Hl = AT.hill;
const PIG_S = 1.2;
const WOLF_S = 1.0;
const F = feetY(S + 1000); // ground line (same in the straw field and the woods)

// ---------------------------------------------------------------- where everyone stands (feet x)
// Straw field: house S+1300 (S+1056..1544), apple tree canopy S+1781..2134
const PIP_DOOR = S + 1300; // where Part 1 left him
const PIP_SIDE = S + 1800; // his straw rug beside the house, past hay bale 5 (S+1570..1710)
const PIP_SHOUT = S + 2250; // stops to shout "Wait for me, Puddles!"
const WOLF_IN = S + 250; // off the left of the wide shot
const WOLF_STRAW = S + 720; // clear of hay bale 2 (S+860..1000)
// Woods: stick house Wd+1600 (Wd+1264..1936), tree canopies Wd+442..798 and Wd+2472..2828
const SCOOT_A = Wd + 2290;
const SCOOT_B = Wd + 1000; // where his stick ride lands
const PUD_W = Wd + 2060;
const PIP_W = Wd + 1780;
const PIP_SIT = Wd + 1900; // after the sneeze, out in the open with jam crowns
const PUD_SIT = Wd + 2180;
const WOLF_WIN = Wd + 400;
const WOLF_WAIT = Wd + 960;
const WOLF_DOOR = Wd + 1380;
const PENNY_HILL = Hl + 1450;

// ---------------------------------------------------------------- shots [zoom, centre x, centre y]
const BUMBLE_TALK = [1.25, S + 1450, 650] as const;
const STRAW_WIDE = [1, S + 1500, 540] as const;
const STRAW_DOOR = [1.4, S + 960, 680] as const; // Barnaby at the door + the house (Pip, on his rug, out of shot)
const CU_BARNABY_S = [1.45, S + 680, 707] as const; // Pip out on the right, the place edge never shows
const CU_PIP_S = [1.43, S + 1700, 702] as const; // Pip + house, Barnaby out on the left, apple tree whole
const PIP_RUN = [1.35, S + 1955, 680] as const;
const CU_PIP_SHOUT = [1.43, S + 2200, 702] as const;
const WOODS_WIDE = [1.15, Wd + 1635, 610] as const; // exactly between the two big trees
const HOUSE_PUDDLES = [1.43, Wd + 1799, 703] as const; // Puddles + the stick house (+ Scooter)
const SCOOTER_TWO = [1.6, Wd + 2320, 743] as const; // Scooter + Puddles
const BROTHERS = [1.5, Wd + 1830, 720] as const; // Pip + Puddles (+ Scooter whole on the right)
const BROTHERS_OPEN = [1.5, Wd + 2317, 720] as const; // after the sneeze: the brothers with jam crowns (woodpile + Barnaby out)
const DOOR_CU = [1.9, Wd + 1660, 796] as const; // the jam door with the three feathers (Barnaby out on the left)
const CU_BARNABY_W = [1.35, Wd + 1511, 680] as const;
const HILL_WIDE = [1, Hl + 1750, 540] as const;

// place by time: the dips happen at these centres (0.9 s each)
const DIPS = [427.35, 500.0, 519.55];
type Place = "straw" | "woods" | "hill";
const placeAt = (now: number): Place => (now < DIPS[0] ? "straw" : now < DIPS[1] ? "woods" : now < DIPS[2] ? "hill" : "woods");

const KEYS = holdKeys(BUMBLE_TALK, [
  cut(atLine(38), STRAW_WIDE), // "Just as Pip settled down… someone came walking up the path"
  cut(atLine(39), STRAW_DOOR), // "Barnaby tapped very gently on the floppy straw door… squish!"
  cut(atLine(40), CU_BARNABY_S), // BARNABY: "Excuse me, little pig, little pig…"
  cut(atLine(41), CU_PIP_S), // "Pip peeked through the straw…" + PIP: "Oh my curly tail!…"
  cut(atLine(43), CU_BARNABY_S), // BARNABY: "Oh dear… huff… puff… ah… ah…"
  cut(on(43, "achoo"), STRAW_WIDE), // the sneeze: the straw house floats away
  cut(on(44, "Look"), CU_PIP_S), // "Look at Pip! He's got a fluffy yellow straw wig!"
  cut(atLine(45), CU_BARNABY_S), // BARNABY: "Oh, goodness me!…"
  cut(atLine(46), PIP_RUN), // "But Pip was already running away…"
  cut(atLine(47), CU_PIP_SHOUT), // PIP: "Wait for me, Puddles!"
  cut(atLine(48), STRAW_WIDE), // "One house down, two to go…" (Pip dashes out of the shot)
  cut(DIPS[0], WOODS_WIDE), // ── Whispering Twig Woods
  cut(on(49, "Puddles"), HOUSE_PUDDLES), // "…Puddles was finishing a house of brown sticks"
  cut(on(49, "Scooter"), SCOOTER_TWO), // "Scooter the Squirrel…" + his own line
  cut(atLine(51), HOUSE_PUDDLES), // PUDDLES: "Of course, Scooter!…"
  cut(atLine(52), WOODS_WIDE), // "skid, tumble, plop! In rolled Pip…"
  cut(atLine(53), BROTHERS), // PIP + PUDDLES
  cut(DIPS[1], HILL_WIDE), // ── cut-away: Penny on Red Clay Hill
  cut(DIPS[2], DOOR_CU), // ── back to the woods: PUDDLES (inside): "We're safe and cosy…"
  cut(atLine(58), WOODS_WIDE), // "Uh oh! Look who's coming up the forest path."
  cut(on(58, "look", 2), DOOR_CU), // "And look at the door!…" + the feather colour game
  cut(atLine(61), WOODS_WIDE), // "Barnaby knocked gently on the crooked door."
  cut(atLine(62), CU_BARNABY_W), // BARNABY: "Hello in there…"
  cut(atLine(63), WOODS_WIDE), // PIP & PUDDLES (inside): "No, no, no!…"
  cut(atLine(64), CU_BARNABY_W), // BARNABY: "Oh, crumbs!… ah… ah…"
  cut(on(64, "achoo"), WOODS_WIDE), // the sneeze: sticks fly, Scooter rides one
  cut(on(65, "left"), BROTHERS_OPEN), // "…left Pip and Puddles sitting out in the open, wearing berry jam crowns!"
  cut(atLine(66), WOODS_WIDE), // SCOOTER: "Whee!…"
  // BARNABY: "Excuse me again!…" stays on the wide (he is in it)
  cut(atLine(68), BROTHERS_OPEN), // PIP & PUDDLES: "Run to Penny's house!"
  cut(atLine(69), WOODS_WIDE), // "And off they trotted…" (out of the shot to the right)
]);

// ---------------------------------------------------------------- beats from the voice
const T = {
  pipLater: lineAt(37),
  wolfWalk: lineAt(38) + 0.2,
  wolfArrive: wordAt(38, "Barnaby"),
  fluffOn: wordAt(43, "nose"),
  huff1: wordAt(43, "huff"),
  achoo1: wordAt(43, "achoo"),
  wig: wordAt(44, "sneeze"),
  run1: lineAt(46) + 0.4,
  stop1: wordAt(46, "tappy", 2) + 0.3,
  dash1: lineAt(48) + 0.1,
  tumble: lineAt(52) + 0.4,
  plop: wordAt(52, "plop"),
  inside: lineAt(54) + 9.0, // after "Come inside!" (end of Puddles' line), during the cut-away
  wolfWalk2: lineAt(58) + 1.2,
  wolfArrive2: wordAt(58, "Barnaby"),
  knock: lineAt(61) + 0.2,
  huff2: wordAt(64, "huff"),
  achoo2: wordAt(64, "achoo"),
  clatter: wordAt(65, "Clatter"),
  landed: wordAt(65, "landed"),
  crowns: wordAt(65, "Clatter") + 1.2,
  off: lineAt(69) + 0.3,
};

// ---------------------------------------------------------------- overlays (screen space, top band, never over a head)
const Badge: React.FC<{ text: string; fill: string; ink?: string; w: number; op?: number; bob?: number }> = ({ text, fill, ink = "#ffffff", w, op = 1, bob = 0 }) => (
  <g transform={`translate(960 160) scale(${1 + bob})`} opacity={op}>
    <rect x={-w / 2} y={-45} width={w} height={90} rx={28} fill={fill} {...ol("#3a2147", 3.5)} />
    <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={38} fill={ink}>
      {text}
    </text>
  </g>
);

const Overlays: React.FC<{ now: number }> = ({ now }) => {
  const bob = Math.sin(now * 10) * 0.04;
  // the big sneeze word
  for (const a of [T.achoo1, T.achoo2])
    if (now >= a && now < a + 2.4) return <Badge text="ACHOO!" fill="#ffffff" ink="#ff3b4f" w={420} op={ramp(now, a, a + 0.15) * (1 - ramp(now, a + 2.0, a + 2.4))} bob={Math.sin((now - a) * 8) * 0.06} />;
  // Penny's rhyme (her own line)
  if (now >= lineAt(56) && now < wordAt(56, "Come")) {
    const op = ramp(now, lineAt(56), lineAt(56) + 0.4) * (1 - ramp(now, wordAt(56, "Come") - 0.4, wordAt(56, "Come")));
    return (
      <g transform="translate(960 160)" opacity={op}>
        <rect x={-450} y={-55} width={900} height={110} rx={32} fill="#ffffff" {...ol("#ff3b4f", 4)} />
        <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#ff3b4f">
          "Measure it once, measure it twice,
        </text>
        <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#3a2147">
          Build it together, sturdy and nice!"
        </text>
      </g>
    );
  }
  // the feather colour game: on the narrator's own words
  const together = wordAt(59, "Let's");
  const red = wordAt(59, "Red");
  const orange = wordAt(59, "Orange");
  const yellow = wordAt(59, "Yellow");
  const done = wordAt(60, "Well");
  if (now >= together && now < red) return <Badge text="SAY THEM TOGETHER!" fill="#3ed17a" w={640} bob={bob} />;
  if (now >= red && now < orange) return <Badge text="RED!" fill="#ff3b4f" w={300} bob={bob} />;
  if (now >= orange && now < yellow) return <Badge text="ORANGE!" fill="#ff8a1f" w={360} bob={bob} />;
  if (now >= yellow && now < done) return <Badge text="YELLOW!" fill="#ffcf2e" ink="#3a2147" w={360} bob={bob} />;
  if (now >= done && now < lineAt(61) - 0.2) return <Badge text="WELL DONE!" fill="#2f8cff" w={440} bob={bob} />;
  if (now >= lineAt(66) && now < LINES[66].end + 0.4) return <Badge text="WHEE! A STICK RIDE!" fill="#ffcf2e" ink="#3a2147" w={600} bob={bob} />;
  return null;
};

// ---------------------------------------------------------------- the three places
const StrawCast: React.FC<{ now: number }> = ({ now }) => {
  // Pip: by the door → his rug beside the house → runs off after the sneeze
  let px = PIP_DOOR;
  if (now >= T.pipLater + 3.6) px = PIP_DOOR + (PIP_SIDE - PIP_DOOR) * ramp(now, T.pipLater + 3.6, T.pipLater + 5.2);
  if (now >= T.run1) px = PIP_SIDE + (PIP_SHOUT - PIP_SIDE) * ramp(now, T.run1, T.stop1);
  if (now >= T.dash1) px = PIP_SHOUT + (S + 2900 - PIP_SHOUT) * clamp01((now - T.dash1) / 1.6);
  const walking = (now > T.pipLater + 3.6 && now < T.pipLater + 5.2) || (now > T.run1 && now < T.stop1) || (now > T.dash1 && now < T.dash1 + 1.6);
  const scared = now >= lineAt(41) && now < T.achoo1;
  // Barnaby walks up the path, stands at the door
  const wx = now < T.wolfWalk ? WOLF_IN : WOLF_IN + (WOLF_STRAW - WOLF_IN) * clamp01((now - T.wolfWalk) / (T.wolfArrive - T.wolfWalk));
  const wolfWalking = now > T.wolfWalk && now < T.wolfArrive;
  const puff = now >= T.huff1 && now < T.achoo1;
  const achoo = now >= T.achoo1 && now < T.achoo1 + 1.5;
  // Bumble: hovers by Pip, flies off; comes back past Barnaby's nose with the dandelion fluff
  let bx = S + 1620 + Math.sin(now * 3) * 30;
  let by = F - 300 + Math.cos(now * 4) * 25;
  let showBee = now < T.pipLater + 4;
  if (now >= T.pipLater + 2) {
    const k = ramp(now, T.pipLater + 2, T.pipLater + 4);
    bx += k * 900;
    by -= k * 700;
  }
  const b0 = T.fluffOn - 2.6;
  const b1 = T.fluffOn + 1.4;
  if (now >= b0 && now < b1) {
    showBee = true;
    const k = (now - b0) / (b1 - b0);
    const k1 = clamp01(k / 0.55);
    const k2 = clamp01((k - 0.55) / 0.45);
    bx = k < 0.55 ? S + 1450 - k1 * 560 : S + 890 - k2 * 420;
    by = k < 0.55 ? 560 + k1 * 40 : 600 - ease(k2) * 900;
  }
  const fluffOnNose = now >= T.fluffOn - 0.6 && now < T.achoo1 + 0.1;
  return (
    <>
      {now >= T.wolfWalk - 0.1 && (
        <g transform={`translate(${wx} ${feetY(wx)})`}>
          <Barnaby t={now} s={WOLF_S} face={achoo ? "achoo" : puff ? "puff" : talkOf(now, "BARNABY") ? "sniffly" : "smile"} talk={talkOf(now, "BARNABY")} holdL="teacup" armL={20} armR={-14} tilt={puff ? -8 : achoo ? 6 : 0} cold={0.8} walk={wolfWalking ? now * 8 : undefined} look={[0.8, 0]} />
          {fluffOnNose && (
            <g transform="translate(0 -378)">
              <DandelionFluff s={0.8} t={now} />
            </g>
          )}
          {now >= T.achoo1 && now < T.achoo1 + 2.2 && (
            <g transform={`translate(${44 * WOLF_S} ${-338 * WOLF_S})`}>
              <SneezeGust p={(now - T.achoo1) / 2.2} s={1.1} t={now} dir={1} />
            </g>
          )}
        </g>
      )}
      {px < S + 2700 && (
        <g transform={`translate(${px} ${feetY(px)})`}>
          <Pip
            t={now}
            s={PIG_S}
            wig={now >= T.wig ? 1 : 0}
            mood={scared ? "scared" : now >= T.achoo1 && now < T.run1 ? "wow" : now >= T.run1 ? "scared" : "happy"}
            talk={talkOf(now, "PIP")}
            hold={now < T.pipLater + 3.6 ? "kazoo" : null} // still holding it from Part 1
            armR={now < T.pipLater + 3.6 ? -120 : walking ? -40 - Math.sin(now * 16) * 30 : -20}
            armL={walking ? 40 + Math.sin(now * 16) * 30 : scared ? 70 : 20}
            walk={walking ? now * 16 : undefined}
            hop={walking && now > T.run1 ? Math.abs(Math.sin(now * 16)) * 16 : 0}
            look={walking ? [0.9, 0] : now >= lineAt(38) ? [-0.8, 0] : [0.6, 0]}
          />
        </g>
      )}
      {showBee && (
        <g transform={`translate(${bx} ${by})`}>
          <Bumble t={now} s={1.05} mood="laugh" talk={talkOf(now, "BUMBLE")} carry={now < T.fluffOn - 0.6 && now >= b0 - 0.01 ? "fluff" : null} tilt={Math.sin(now * 3) * 10} />
        </g>
      )}
    </>
  );
};

const WoodsCast: React.FC<{ now: number }> = ({ now }) => {
  const afterPop = now >= T.clatter + 0.4;
  // Scooter: by the house; rides a flying stick over to the left after the sneeze
  let sx = SCOOT_A;
  let sy = feetY(SCOOT_A);
  const ride = now >= T.clatter && now < T.landed;
  if (now >= T.clatter) {
    const k = ramp(now, T.clatter, T.landed);
    sx = SCOOT_A + (SCOOT_B - SCOOT_A) * k;
    sy = feetY(SCOOT_A) - Math.sin(k * Math.PI) * 650; // high over Barnaby's head
  }
  // Pip rolls in (skid, tumble, plop)
  const pk = clamp01((now - T.tumble) / (T.plop - T.tumble));
  const px = Wd + 500 + (PIP_W - Wd - 500) * ease(pk);
  const showBrothers = now < T.inside || afterPop;
  // Barnaby: walks in, waits, steps up to the door
  let wx = WOLF_WIN;
  if (now >= T.wolfWalk2) wx = WOLF_WIN + (WOLF_WAIT - WOLF_WIN) * clamp01((now - T.wolfWalk2) / (T.wolfArrive2 - T.wolfWalk2));
  if (now >= T.knock - 1.6) wx = WOLF_WAIT + (WOLF_DOOR - WOLF_WAIT) * clamp01((now - T.knock + 1.6) / 1.5);
  const wolfWalking = (now > T.wolfWalk2 && now < T.wolfArrive2) || (now > T.knock - 1.6 && now < T.knock - 0.1);
  const puff = now >= T.huff2 && now < T.achoo2;
  const achoo = now >= T.achoo2 && now < T.achoo2 + 1.5;
  // the brothers run off to the right at the end
  const run = now >= T.off;
  const rx = run ? (now - T.off) * 420 : 0;
  const pipX = afterPop ? PIP_SIT + rx : px;
  const pudX = afterPop ? PUD_SIT + rx : PUD_W;
  const crowns = now >= T.crowns ? 1 : 0;
  return (
    <>
      {now >= T.wolfWalk2 - 0.1 && (
        <g transform={`translate(${wx} ${feetY(wx)})`}>
          <Barnaby t={now} s={WOLF_S} face={achoo ? "achoo" : puff ? "puff" : talkOf(now, "BARNABY") ? "sniffly" : "smile"} talk={talkOf(now, "BARNABY")} holdL="teacup" armL={20} armR={now >= T.knock - 0.1 && now < T.knock + 1.2 ? -100 + Math.sin(now * 18) * 14 : -14} tilt={puff ? -8 : achoo ? 6 : 0} cold={0.85} walk={wolfWalking ? now * 8 : undefined} look={[0.8, 0]} />
          {now >= T.achoo2 && now < T.achoo2 + 2.4 && (
            <g transform={`translate(${44 * WOLF_S} ${-338 * WOLF_S})`}>
              <SneezeGust p={(now - T.achoo2) / 2.4} s={1.25} t={now} dir={1} gold />
            </g>
          )}
        </g>
      )}
      <g transform={`translate(${sx} ${sy})`}>
        {ride && <rect x={-90} y={-8} width={180} height={18} rx={9} fill="#b07a4a" {...ol("#b07a4a")} transform={`rotate(${Math.sin(now * 6) * 8})`} />}
        <Scooter t={now} s={1.2} talk={talkOf(now, "SCOOTER")} mood={ride || now >= T.landed ? "laugh" : "happy"} look={ride ? [-0.8, 0] : [-0.6, 0]} hold={now < lineAt(52) ? "bucket" : null} armR={ride ? -120 : -14} armL={ride ? 120 : 20} tilt={ride ? Math.sin(now * 10) * 12 : 0} />
      </g>
      {showBrothers && now >= T.tumble && pipX < Wd + 2700 && (
        <g transform={`translate(${pipX} ${feetY(pipX)})`}>
          <Pip
            t={now}
            s={PIG_S}
            wig={now < T.clatter ? 1 : 0}
            jam={crowns}
            tilt={now < T.plop ? -pk * 720 : 0}
            mood={afterPop ? (now < T.crowns + 2 ? "wow" : "laugh") : now < lineAt(54) ? "scared" : "happy"}
            talk={talkOf(now, "PIP")}
            walk={run ? now * 16 : undefined}
            hop={run ? Math.abs(Math.sin(now * 16)) * 16 : 0}
            armL={run ? 40 + Math.sin(now * 16) * 30 : 20}
            armR={run ? -40 - Math.sin(now * 16) * 30 : -20}
            look={run ? [0.9, 0] : [0.8, 0]}
          />
        </g>
      )}
      {showBrothers && pudX < Wd + 2900 && (
        <g transform={`translate(${pudX} ${feetY(pudX)})`}>
          <Puddles
            t={now}
            s={PIG_S}
            jam={crowns}
            mood={afterPop ? (now < T.crowns + 2 ? "wow" : "laugh") : "happy"}
            talk={talkOf(now, "PUDDLES")}
            walk={run ? now * 16 : undefined}
            hop={run ? Math.abs(Math.sin(now * 16)) * 16 : 0}
            armL={run ? 40 + Math.sin(now * 16) * 30 : now < lineAt(52) ? 110 + Math.sin(now * 3) * 25 : 20}
            armR={run ? -40 - Math.sin(now * 16) * 30 : -20}
            look={run ? [0.9, 0] : now < lineAt(52) ? [-0.8, 0] : [-0.8, 0]}
          />
        </g>
      )}
    </>
  );
};

// ---------------------------------------------------------------- sound effects: [voice s, sfx/norm name, volume]
// The norm library peaks at -14 dB; at ≤ 0.5 every cue stays well under the voice (peak ≈ -3 dB). A file never repeats within 30 s.
const SFX: [number, string, number][] = [
  [323.0, "flies-synth", 0.3], // Bumble buzz
  [T.pipLater + 2, "whoosh-soft", 0.3], // Bumble zips off
  [wordAt(38, "Bomp"), "footsteps", 0.45], // bomp, bomp, bomp
  [wordAt(39, "squish") + 0.1, "bubbles", 0.45], // squish
  [T.fluffOn - 0.6, "sparkle-twinkle", 0.3], // the fluff lands on his nose
  [T.huff1, "whoosh-soft-synth", 0.3],
  [wordAt(43, "puff"), "whoosh-soft-synth1", 0.3],
  [T.achoo1, "whoosh-synth", 0.5],
  [T.achoo1 + 0.3, "wind-synth", 0.4],
  [T.achoo1 + 0.5, "pop-small", 0.4], // the straw flies apart
  [wordAt(44, "wig"), "pop-synth", 0.35],
  [T.run1, "tap-run", 0.4],
  [T.dash1, "whoosh-soft-synth2", 0.3],
  [DIPS[0] - 0.4, "sparkle-twinkle1", 0.3], // to the woods
  [lineAt(49), "wind-synth1", 0.22], // forest air
  [wordAt(52, "skid"), "whoosh-soft", 0.3],
  [wordAt(52, "tumble"), "boing", 0.4],
  [T.plop, "thud-synth", 0.4],
  [DIPS[1] - 0.4, "whoosh-soft-synth", 0.28], // to the hill
  [DIPS[2] - 0.4, "whoosh-soft-synth1", 0.28], // back to the woods
  [T.wolfWalk2, "footsteps", 0.45],
  [wordAt(58, "door"), "sparkle-twinkle2", 0.35], // look at the door!
  [wordAt(59, "Red"), "ding", 0.4],
  [wordAt(59, "Orange"), "ding-synth1", 0.4],
  [wordAt(59, "Yellow"), "ding-synth2", 0.4],
  [wordAt(60, "Well"), "cheer", 0.3],
  [T.knock, "click-synth", 0.5], // knock, knock, knock
  [T.knock + 0.35, "click-synth1", 0.5],
  [T.knock + 0.7, "click-synth2", 0.5],
  [T.huff2, "whoosh-soft", 0.3],
  [wordAt(64, "puff"), "whoosh-soft-synth2", 0.3],
  [T.achoo2, "whoosh-synth1", 0.5],
  [T.clatter, "clank", 0.35],
  [wordAt(65, "pop"), "pop-synth1", 0.4],
  [wordAt(65, "whoosh"), "wind-synth2", 0.4],
  [wordAt(65, "popped"), "pop-small-synth1", 0.4],
  [wordAt(65, "jam") + 0.2, "pop-small-synth2", 0.4],
  [T.landed, "thud-synth", 0.35],
  [wordAt(65, "pile"), "clank1", 0.3],
  [lineAt(66), "boing", 0.35], // Whee!
  [T.off, "tap-run", 0.4],
  [wordAt(69, "zoom"), "pop-synth2", 0.3],
];

// ---------------------------------------------------------------- the composition
export const Part2: React.FC = () => {
  const now = PART2_FROM + useCurrentFrame() / FPS;
  const cam: Cam = camAt(now, KEYS, VALLEY_W);
  const place = placeAt(now);
  let dip = 0;
  for (const c of DIPS) if (Math.abs(now - c) < 0.45) dip = 1 - Math.abs(now - c) / 0.45;
  if (now > PART2_TO - 0.45) dip = Math.max(dip, (now - (PART2_TO - 0.45)) / 0.45); // into Part 3's white dip
  const strawLift = ramp(now, T.achoo1 + 0.2, T.achoo1 + 2.5);
  return (
    <AbsoluteFill style={{ backgroundColor: "#3fb4ff" }}>
      <svg viewBox={VIEW} width={1920} height={1080}>
        <ValleySky t={now} fx={cam.fx} />
        <Shot cam={cam}>
          <Valley
            st={{
              t: now,
              seams: false,
              strawBuilt: 1,
              strawLift, // 0 → 1: the house floats up in pieces (pieces fade out as they go)
              strawGone: now >= T.achoo1 + 1.2,
              stickBuilt: 1,
              stickPop: ramp(now, T.clatter, T.clatter + 4.5),
              woodPile: ramp(now, T.landed - 0.4, T.landed + 0.6),
              feathers: 3,
            }}
          >
            {place === "straw" && <StrawCast now={now} />}
            {place === "woods" && <WoodsCast now={now} />}
            {place === "hill" && (
              <g transform={`translate(${PENNY_HILL} ${feetY(PENNY_HILL)})`}>
                <Penny t={now} s={PIG_S} mood="smile" talk={talkOf(now, "PENNY")} hold="trowel" holdL="brick" armR={-30 + Math.sin(now * 4) * 20} look={[0.6, 0]} />
              </g>
            )}
          </Valley>
        </Shot>
        <ScreenFore t={now} fx={cam.fx} z={cam.z} />
        <Overlays now={now} />
        {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fffaf0" opacity={clamp01(dip)} />}
      </svg>

      <Html5Audio src={staticFile("pigs/voiceover.wav")} trimBefore={Math.round(PART2_FROM * FPS)} />
      {/* music: ducked under every line, eased over 0.4 s so it never pumps */}
      <Html5Audio
        src={staticFile("pigs/music-film.mp3")}
        trimBefore={Math.round(PART2_FROM * FPS)}
        volume={(f) => {
          const sec = PART2_FROM + f / FPS;
          const gap = LINES.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return 0.05 + 0.09 * Math.min(1, gap / 0.4);
        }}
      />
      {SFX.map(([at, name, v], i) => (
        <Sequence key={i} from={Math.round((at - PART2_FROM) * FPS)} durationInFrames={Math.round(3 * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Part2W = withWatermark(Part2);
