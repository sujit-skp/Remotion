// Part 3 of "The Three Little Pigs and the Big Sneezy Wolf" (voice 635.3 s – the end, 16:21): Red Clay Hill (Tilly, the
// brothers arrive, three bricks on the chant, the biggest sneeze), inside the cottage, the door opens, honey tea, the
// morning bakery shed, the night and bedtime. Built by Claude 2026-10-27 the same way as Part 1/2: still shots joined by
// cuts timed on spoken words, soft-white dips between places, every character fully in or fully out, level-matched SFX.
// Opens out of Part 2's white dip; the film's only fade (to black) is at its very end.
// Render in pieces: Stories/7 ThreeLittlePig/render-part3.sh
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { withWatermark } from "../brand/Watermark";
import { type Cam, Shot, VIEW, camAt, holdKeys } from "./cam";
import { Barnaby, Bumble, HeldItem, Penny, Pip, Puddles, Scooter, Tilly } from "./cast";
import { SneezeGust } from "./props";
import { TITLE_FONT, ol } from "./theme";
import { FPS, LINES, VO_DURATION, lineAt, talkOf, wordAt } from "./timing";
import { AT, ScreenFore, VALLEY_W, Valley, ValleySky, feetY } from "./valley";
import { COT, COTTAGE_FLOOR, COTTAGE_W, Cottage, Quilt } from "./world";

export const PART3_FROM = 635.3;
export const PART3_TO = VO_DURATION; // 981.5
export const PART3_FRAMES = Math.round((PART3_TO - PART3_FROM) * FPS);
// piece boundaries (voice s) for rendering in small parts
export const PART3_PIECES = [PART3_FROM, 694.6, 752.7, 817.92, 885.41, 922.9, PART3_TO];

const ease = (k: number) => k * k * (3 - 2 * k);
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (now: number, a: number, b: number) => ease(clamp01((now - a) / Math.max(0.001, b - a)));
const cut = (t: number, f: readonly [number, number, number]) => [t, 0.001, f] as const;
const on = (id: number, word: string, nth = 1) => wordAt(id, word, nth) - 0.05;
const atLine = (id: number) => lineAt(id) - 0.08;

const Hl = AT.hill;
const PIG_S = 1.2;
const WOLF_S = 1.0;
const TOP = feetY(Hl + 1500); // the hill top (feet)

// ---------------------------------------------------------------- the hill: brick house Hl+1950 (Hl+1630..2270), door at its middle
const PUD_H = Hl + 960;
const PIP_H = Hl + 1230;
const PEN_H = Hl + 1560;
const TILLY_H = Hl + 2650;
const DOOR_H = Hl + 1950;
const WOLF_H = Hl + 1480; // his head clear of the yellow tree (canopy Hl+1097..1403)
// ---------------------------------------------------------------- shots [zoom, centre x, centre y]
const ALL_WIDE = [1.28, Hl + 1530, 500] as const; // the three pigs + the house, big in the frame (Tilly parked out of shot, right)
const CU_TILLY = [2.0, Hl + 2720, 690] as const;
const BROTHERS_H = [1.5, Hl + 1180, 560] as const; // Puddles + Pip (+ Penny whole, trowel included)
const PENNY_H = [1.7, Hl + 1950, 596] as const; // Penny + the house; Pip out on the left
const WOLF_HOUSE = [1.15, Hl + 1700, 530] as const; // Barnaby + the brick house
const CU_WOLF_H = [1.35, Hl + 1480, 527] as const;
const DOOR_OUT = [1.2, Hl + 1877, 530] as const; // the open door: Penny, Pip, Puddles on the porch + Barnaby
const MORNING = [1.08, Hl + 2311, 540] as const; // the house + the garden bakery shed
// the cottage (its own 3840 × 1080 set)
const IN_WINDOW = [1.2, 3040, 630] as const;
const IN_KITCHEN = [1.2, 1620, 630] as const;
const IN_TEA = [1.22, 1760, 610] as const;
const IN_BED = [1.25, 1900, 640] as const;
const IN_BED_CLOSE = [1.35, 1930, 650] as const; // the slow sleepy push-in (everyone still whole)

// places by time (a soft-white dip at each change; the first one is Part 2's, finishing here)
type Scene = "hill" | "inside" | "door" | "tea" | "morning" | "night" | "bed";
const CHANGES: [number, Scene][] = [
  [PART3_FROM, "hill"],
  [(LINES[88].end + LINES[89].start) / 2, "inside"],
  [(LINES[92].end + LINES[93].start) / 2, "door"],
  [(LINES[96].end + LINES[97].start) / 2, "tea"],
  [(LINES[98].end + LINES[99].start) / 2, "morning"],
  [(LINES[99].end + LINES[100].start) / 2, "night"],
  [(LINES[100].end + LINES[101].start) / 2, "bed"],
];
const sceneAt = (now: number): Scene => {
  let s: Scene = "hill";
  for (const [t, sc] of CHANGES) if (now >= t) s = sc;
  return s;
};
const isInside = (s: Scene) => s === "inside" || s === "tea" || s === "bed";

const KEYS = holdKeys(ALL_WIDE, [
  cut(on(70, "Tilly"), CU_TILLY), // "…her steady helper, Tilly the Turtle…"
  cut(on(70, "Penny", 2), ALL_WIDE), // "Penny hadn't used loose straw…"
  cut(atLine(71), CU_TILLY), // TILLY: "Slow and steady, Penny dear…"
  cut(atLine(72), ALL_WIDE), // PIP & PUDDLES run up: "Penny! Penny!"
  cut(atLine(73), BROTHERS_H), // PIP, PUDDLES
  cut(atLine(75), PENNY_H), // PENNY: "Of course you can!…"
  cut(on(75, "Tilly"), CU_TILLY), // "…Tilly brought the last three bricks."
  cut(on(75, "Let's"), ALL_WIDE), // "Let's finish the arch as a team!" + the chant
  cut(atLine(82), ALL_WIDE), // they hurry inside
  cut(atLine(83), WOLF_HOUSE), // Barnaby arrives, shivering
  cut(atLine(84), CU_WOLF_H), // BARNABY: "Little pigs, little pigs!…"
  cut(on(84, "achoo"), WOLF_HOUSE), // the biggest sneeze: the house doesn't move
  cut(atLine(88), CU_WOLF_H), // BARNABY (on the step): "Oh, dear…"
  cut(CHANGES[1][0], IN_WINDOW), // inside: Penny listens at the window
  cut(atLine(92), IN_KITCHEN), // tea, soup, the armchair, tissues
  cut(CHANGES[2][0], DOOR_OUT), // the door opens
  cut(CHANGES[3][0], IN_TEA), // honey tea by the fire
  cut(CHANGES[4][0], MORNING), // next morning: the garden bakery
  cut(CHANGES[5][0], MORNING), // night
  cut(CHANGES[6][0], IN_BED), // bedtime
  [lineAt(102), 16, IN_BED_CLOSE], // "Look how sleepy everyone is getting…": a slow push-in through the bedtime breath
]);

const T = {
  run: lineAt(72) - 0.9,
  arrive: lineAt(72) + 1.3,
  brick1: wordAt(78, "brick"),
  brick2: wordAt(80, "bricks"),
  brick3: wordAt(81, "Clunk"),
  didIt: wordAt(81, "did"),
  inside: lineAt(82) + 2.2,
  click: wordAt(82, "click"),
  wolfIn: lineAt(83) + 0.3,
  wolfStop: lineAt(83) + 4.5,
  huff: wordAt(84, "huff"),
  achoo: wordAt(84, "achoo"),
  sit: lineAt(87) + 1.2,
  hanky: wordAt(87, "wiped"),
  slurp: wordAt(97, "slurp"),
  shed0: lineAt(99) + 3.0,
  shed1: wordAt(99, "bakery") + 0.6,
  fadeOut: LINES[106].end + 0.3,
};

// a brick flying from Tilly's barrow (off the right of the shot) into the arch
const ARCH = { x: DOOR_H, y: TOP - 20 - 205 };
const FlyingBrick: React.FC<{ now: number; at: number; k: number }> = ({ now, at, k }) => {
  const p = clamp01((now - (at - 0.9)) / 0.9);
  if (p <= 0 || p >= 1) return null;
  const x0 = TILLY_H + 360;
  const y0 = TOP - 140;
  const x = x0 + (ARCH.x + (k - 1) * 46 - x0) * ease(p);
  const y = y0 + (ARCH.y - y0) * ease(p) - Math.sin(p * Math.PI) * 220;
  return (
    <g transform={`translate(${x} ${y}) rotate(${(1 - p) * 360})`}>
      <rect x={-34} y={-24} width={68} height={48} rx={12} fill="#fff6b0" opacity={0.7} />
      <HeldItem item="brick" />
    </g>
  );
};

// big on-screen words (screen space, top band)
const Word: React.FC<{ text: string; fill: string; ink?: string; w: number; op?: number; bob?: number }> = ({ text, fill, ink = "#ffffff", w, op = 1, bob = 0 }) => (
  <g transform={`translate(960 150) scale(${1 + bob})`} opacity={op}>
    <rect x={-w / 2} y={-45} width={w} height={90} rx={28} fill={fill} {...ol("#3a2147", 3.5)} />
    <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={38} fill={ink}>
      {text}
    </text>
  </g>
);
const Overlays: React.FC<{ now: number }> = ({ now }) => {
  const bob = Math.sin(now * 10) * 0.04;
  if (now >= wordAt(76, "Clap") && now < lineAt(77)) return <Word text="CLAP AND SAY IT!" fill="#3ed17a" w={560} bob={bob} />;
  for (const [a, txt] of [[T.brick1, "CLUNK! ONE!"], [T.brick2, "CLUNK! TWO!"], [T.brick3, "CLUNK! THREE!"]] as const)
    if (now >= a && now < a + 2.2) return <Word text={txt} fill="#ff3b4f" w={480} op={1 - ramp(now, a + 1.8, a + 2.2)} bob={bob} />;
  if (now >= T.achoo && now < T.achoo + 2.4) return <Word text="ACHOO!" fill="#ffffff" ink="#ff3b4f" w={420} op={ramp(now, T.achoo, T.achoo + 0.15) * (1 - ramp(now, T.achoo + 2.0, T.achoo + 2.4))} bob={Math.sin((now - T.achoo) * 8) * 0.06} />;
  // the chants: the rhyme on screen while the pigs say it
  for (const id of [77, 79, 106])
    if (now >= LINES[id].start && now < LINES[id].end + 0.3)
      return (
        <g transform="translate(960 150)">
          <rect x={-450} y={-55} width={900} height={110} rx={32} fill="#ffffff" {...ol("#ff3b4f", 4)} />
          <text x={0} y={-10} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#ff3b4f">
            "Measure it once, measure it twice,
          </text>
          <text x={0} y={30} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#3a2147">
            Build it together, sturdy and nice!"
          </text>
        </g>
      );
  return null;
};

// ---------------------------------------------------------------- the hill by day: Tilly, the brothers, the bricks, the sneeze
const HillDay: React.FC<{ now: number }> = ({ now }) => {
  const arrived = clamp01((now - T.run) / (T.arrive - T.run));
  const goIn = (x: number, delay: number) => {
    const k = clamp01((now - T.inside - delay) / 1.8);
    return { x: x + (DOOR_H - x) * ease(k), op: 1 - clamp01((k - 0.85) / 0.15), walking: k > 0 && k < 1 };
  };
  const pud = goIn(PUD_H, 0.4);
  const pip = goIn(PIP_H, 0.2);
  const pen = goIn(PEN_H, 0);
  const pudX = now < T.arrive ? Hl + 420 + (PUD_H - Hl - 420) * arrived : pud.x;
  const pipX = now < T.arrive ? Hl + 620 + (PIP_H - Hl - 620) * arrived : pip.x;
  const running = now >= T.run && now < T.arrive;
  const bricksLeft = now < T.brick1 ? 3 : now < T.brick2 ? 2 : now < T.brick3 ? 1 : 0;
  const tillyOp = 1 - clamp01((now - T.inside - 1.5) / 0.4);
  // Barnaby: walks up after the door shuts, sneezes, sits on the step
  const wx = Hl + 700 + (WOLF_H - Hl - 700) * clamp01((now - T.wolfIn) / (T.wolfStop - T.wolfIn));
  const wolfWalking = now > T.wolfIn && now < T.wolfStop;
  const puff = now >= T.huff && now < T.achoo;
  const achoo = now >= T.achoo && now < T.achoo + 1.5;
  const sitting = now >= T.sit;
  const chant = (id: number) => now >= LINES[id].start && now < LINES[id].end;
  const clap = chant(77) || chant(79) ? Math.sin(now * 12) * 20 : 0;
  return (
    <>
      {now < T.inside + 3 && (
        <>
          {tillyOp > 0 && (
            <g transform={`translate(${TILLY_H} ${feetY(TILLY_H)})`} opacity={tillyOp}>
              <Tilly t={now} s={0.8} mood="happy" talk={talkOf(now, "TILLY")} barrow bricks={bricksLeft} glowBricks={now >= lineAt(75) ? 1 : 0} />
            </g>
          )}
          {now >= T.run && pud.op > 0 && (
            <g transform={`translate(${pudX} ${feetY(pudX)})`} opacity={pud.op}>
              <Puddles t={now} s={PIG_S} jam={1} mood={chant(77) || chant(79) ? "laugh" : "happy"} talk={talkOf(now, "PUDDLES")} hold={now >= lineAt(75) ? "bucket" : null} walk={running || pud.walking ? now * 16 : undefined} hop={running ? Math.abs(Math.sin(now * 16)) * 14 : 0} armL={60 + clap} armR={-20 - clap} look={[0.8, 0]} />
            </g>
          )}
          {now >= T.run && pip.op > 0 && (
            <g transform={`translate(${pipX} ${feetY(pipX)})`} opacity={pip.op}>
              <Pip t={now} s={PIG_S} jam={1} mood={chant(77) || chant(79) ? "laugh" : now < lineAt(75) ? "smile" : "happy"} talk={talkOf(now, "PIP")} hold={now >= lineAt(75) ? "ruler" : null} walk={running || pip.walking ? now * 16 : undefined} hop={running ? Math.abs(Math.sin(now * 16)) * 14 : 0} armL={30 + clap} armR={-60 - clap} look={[0.8, 0]} />
            </g>
          )}
          {pen.op > 0 && (
            <g transform={`translate(${pen.x} ${feetY(pen.x)})`} opacity={pen.op}>
              <Penny t={now} s={PIG_S} mood={chant(77) || chant(79) ? "laugh" : "happy"} talk={talkOf(now, "PENNY")} hold="trowel" holdL={now < T.run ? "brick" : null} walk={pen.walking ? now * 16 : undefined} armR={-40 + Math.sin(now * 4) * 20 - clap} armL={20 + clap} look={now >= T.run && now < T.inside ? [-0.8, 0] : [0.6, 0]} />
            </g>
          )}
          <FlyingBrick now={now} at={T.brick1} k={1} />
          <FlyingBrick now={now} at={T.brick2} k={2} />
          <FlyingBrick now={now} at={T.brick3} k={3} />
        </>
      )}
      {now >= T.wolfIn - 0.1 && (
        <g transform={`translate(${wx} ${feetY(wx)})`}>
          <Barnaby t={now} s={WOLF_S} sit={sitting} face={achoo ? "achoo" : puff ? "puff" : sitting && !talkOf(now, "BARNABY") ? "sad" : talkOf(now, "BARNABY") ? "sniffly" : "smile"} talk={talkOf(now, "BARNABY")} holdL="teacup" hold={sitting && now >= T.hanky ? "hanky" : null} armL={20} armR={sitting && now >= T.hanky ? -150 + Math.sin(now * 6) * 10 : -14} tilt={puff ? -8 : achoo ? 6 : 0} cold={1} walk={wolfWalking ? now * 8 : undefined} look={[0.8, 0]} />
          {now < T.achoo && (
            // a swirl of ticklish oak leaves round his nose
            <g transform={`translate(${40 * WOLF_S} ${-330 * WOLF_S})`}>
              {[0, 1, 2, 3, 4].map((i) => {
                const a = now * 2.4 + (i * Math.PI * 2) / 5;
                return <path key={i} d="M 0 -12 C 8 -6 10 6 0 12 C -10 6 -8 -6 0 -12 Z" fill={["#ff9a1f", "#ffcf1f", "#ff4f3a"][i % 3]} {...ol("#ff9a1f", 1.6)} transform={`translate(${Math.cos(a) * 150} ${Math.sin(a) * 60}) rotate(${a * 60}) scale(1.9)`} />;
              })}
            </g>
          )}
          {now >= T.achoo && now < T.achoo + 2.6 && (
            <g transform={`translate(${44 * WOLF_S} ${-338 * WOLF_S})`}>
              <SneezeGust p={(now - T.achoo) / 2.6} s={1.4} t={now} dir={1} gold />
            </g>
          )}
        </g>
      )}
    </>
  );
};

// the open door: Penny with the tea, Pip with the tissues, Puddles; Barnaby stands up from the step
const DoorScene: React.FC<{ now: number }> = ({ now }) => (
  <>
    <g transform={`translate(${WOLF_H} ${feetY(WOLF_H)})`}>
      <Barnaby t={now} s={WOLF_S} face={now >= lineAt(95) ? (talkOf(now, "BARNABY") ? "wow" : "happy") : "sniffly"} talk={talkOf(now, "BARNABY")} holdL="teacup" armL={20} armR={-14} cold={1} look={[0.8, 0]} />
    </g>
    <g transform={`translate(${DOOR_H} ${feetY(DOOR_H)})`}>
      <Penny t={now} s={PIG_S} mood="happy" talk={talkOf(now, "PENNY")} hold="mug" armR={-70} look={[-0.8, 0]} />
    </g>
    <g transform={`translate(${DOOR_H + 250} ${feetY(DOOR_H + 250)})`}>
      <Pip t={now} s={PIG_S} mood="happy" talk={talkOf(now, "PIP")} hold="tissues" armR={-70} look={[-0.8, 0]} />
    </g>
    <g transform={`translate(${DOOR_H + 500} ${feetY(DOOR_H + 500)})`}>
      <Puddles t={now} s={PIG_S} mood="laugh" talk={talkOf(now, "PUDDLES")} armL={now >= lineAt(96) ? 130 + Math.sin(now * 6) * 20 : 20} look={[-0.8, 0]} />
    </g>
  </>
);

// next morning: everyone builds the little garden bakery from the leftover sticks and straw; Barnaby hands out muffins
const Morning: React.FC<{ now: number }> = ({ now }) => (
  <>
    <g transform={`translate(${Hl + 1750} ${feetY(Hl + 1750)})`}>
      <Penny t={now} s={PIG_S} mood="happy" hold="muffin" armR={-60} look={[0.8, 0]} />
    </g>
    <g transform={`translate(${Hl + 2330} ${feetY(Hl + 2330)})`}>
      <Pip t={now} s={PIG_S} mood="laugh" hold="muffin" armR={-80} look={[0.8, 0]} hop={Math.abs(Math.sin(now * 6)) * 8} />
    </g>
    <g transform={`translate(${Hl + 2700} ${feetY(Hl + 2700)})`}>
      <Barnaby t={now} s={WOLF_S} face="happy" talk={0} hold="muffin" holdL="muffin" armL={-60} armR={-70} cold={0} look={[-0.8, 0]} />
    </g>
    <g transform={`translate(${Hl + 3040} ${feetY(Hl + 3040)})`}>
      <Puddles t={now} s={PIG_S} mood="happy" hold="muffin" armR={-60} look={[-0.8, 0]} />
    </g>
    <g transform={`translate(${Hl + 2950 + Math.sin(now * 2) * 40} ${TOP - 520 + Math.cos(now * 3) * 20})`}>
      <Bumble t={now} s={0.9} mood="laugh" tilt={Math.sin(now * 3) * 10} />
    </g>
  </>
);

// the moon and the stars over the night valley (screen space)
const NightSky: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <circle cx={1560} cy={170} r={90} fill="#fff3b0" />
    <circle cx={1605} cy={140} r={84} fill="#2a49c4" />
    {Array.from({ length: 26 }, (_, i) => {
      const x = (i * 337) % 1880 + 20;
      const y = 40 + ((i * 151) % 360);
      const tw = 0.55 + 0.45 * Math.sin(t * 2 + i);
      return <path key={i} d={`M ${x} ${y - 9} L ${x + 3} ${y - 3} L ${x + 9} ${y} L ${x + 3} ${y + 3} L ${x} ${y + 9} L ${x - 3} ${y + 3} L ${x - 9} ${y} L ${x - 3} ${y - 3} Z`} fill="#fffbe0" opacity={tw} />;
    })}
  </g>
);

// ---------------------------------------------------------------- inside the cottage
const Inside: React.FC<{ now: number; scene: Scene }> = ({ now, scene }) => {
  const F = COTTAGE_FLOOR;
  if (scene === "inside" && now < lineAt(92) - 0.08)
    return (
      <>
        <g transform={`translate(2560 ${F + 50})`}>
          <Tilly t={now} s={0.6} mood="happy" />
        </g>
        <g transform={`translate(2800 ${F + 60})`}>
          <Puddles t={now} s={1.0} mood="wow" talk={talkOf(now, "PUDDLES")} look={[0.8, 0]} />
        </g>
        <g transform={`translate(3050 ${F + 60})`}>
          <Pip t={now} s={1.0} mood={now >= lineAt(91) ? "happy" : "wow"} talk={talkOf(now, "PIP")} look={[0.8, 0]} armL={now >= lineAt(91) ? 120 : 20} />
        </g>
        <g transform={`translate(3320 ${F + 60})`}>
          <Penny t={now} s={1.0} mood={now >= lineAt(89) + 3 ? "happy" : "think"} talk={talkOf(now, "PENNY")} tilt={now < lineAt(89) + 2 ? 8 : 0} look={[0.8, -0.4]} />
        </g>
      </>
    );
  if (scene === "inside")
    return (
      <>
        <g transform={`translate(1050 ${F + 60})`}>
          <Pip t={now} s={1.0} mood="happy" hold={now >= wordAt(92, "Pip") ? "tissues" : null} armR={-60} look={[0.8, 0]} />
        </g>
        <g transform={`translate(1240 ${F + 60})`}>
          <Puddles t={now} s={1.0} mood="happy" armL={now >= wordAt(92, "Puddles") ? 70 + Math.sin(now * 6) * 10 : 20} armR={-70} look={[0.8, 0]} />
        </g>
        <g transform={`translate(2180 ${F + 60})`}>
          <Penny t={now} s={1.0} mood="happy" hold="mug" armR={-60} look={[-0.8, 0]} />
        </g>
      </>
    );
  if (scene === "tea")
    return (
      <>
        <g transform={`translate(${COT.armchair} ${F - 92})`}>
          <Barnaby t={now} s={0.82} face={talkOf(now, "BARNABY") ? "happy" : now >= T.slurp && now < T.slurp + 3 ? "laugh" : "happy"} talk={talkOf(now, "BARNABY")} sit blanket hold="mug" armR={now >= T.slurp - 0.4 && now < T.slurp + 1.2 ? -120 : -40} cold={now < T.slurp ? 0.8 : 0} />
        </g>
        <g transform={`translate(${COT.armchair + 380} ${F + 60})`}>
          <Penny t={now} s={1.0} mood="happy" hold="mug" armR={-60} look={[-0.6, 0]} />
        </g>
        <g transform={`translate(${COT.armchair + 610} ${F + 66})`}>
          <Pip t={now} s={1.0} mood="laugh" hold="tissues" armR={-50} look={[-0.6, 0]} />
        </g>
        <g transform={`translate(${COT.armchair + 840} ${F + 66})`}>
          <Puddles t={now} s={1.0} mood="happy" look={[-0.6, 0]} />
        </g>
      </>
    );
  // bedtime: everyone snuggled under quilts by the fire; Penny says the moral, the pigs say the last rhyme
  const awake = (now >= LINES[101].start && now < LINES[101].end + 0.5) || now >= LINES[106].start - 0.3;
  return (
    <>
      <g transform={`translate(1300 600)`}>
        <Bumble t={now} s={0.65} mood="sleep" />
      </g>
      <g transform={`translate(1320 ${F - 20})`}>
        <Scooter t={now} s={0.72} mood="sleep" hold={null} />
      </g>
      <g transform={`translate(1520 ${F + 60})`}>
        <Pip t={now} s={0.86} sleep={!awake} mood={awake ? "happy" : "sleep"} talk={talkOf(now, "PIP")} />
      </g>
      <g transform={`translate(1740 ${F + 60})`}>
        <Puddles t={now} s={0.88} sleep={!awake} mood={awake ? "happy" : "sleep"} talk={talkOf(now, "PUDDLES")} />
      </g>
      <g transform={`translate(1960 ${F + 60})`}>
        <Penny t={now} s={0.9} sleep={!awake} mood={awake ? "happy" : "sleep"} talk={talkOf(now, "PENNY")} />
      </g>
      <g transform={`translate(2230 ${F + 40})`}>
        <Barnaby t={now} s={0.72} face="happy" sit blanket cold={0} />
      </g>
      <g transform={`translate(2440 ${F + 74})`}>
        <Tilly t={now} s={0.55} mood="sleep" />
      </g>
      <Quilt x={1520} y={F + 66} w={210} h={136} col="#ffcf2e" />
      <Quilt x={1740} y={F + 66} w={220} h={144} col="#4fb3ff" />
      <Quilt x={1960} y={F + 66} w={230} h={154} col="#7ed957" />
      <Quilt x={2230} y={F + 50} w={280} h={170} col="#ff6fae" />
    </>
  );
};

// ---------------------------------------------------------------- sound effects: [voice s, sfx/norm name, volume]
const SFX: [number, string, number][] = [
  [PART3_FROM + 0.2, "wind-synth", 0.18], // the breeze on the hill top
  [T.run, "tap-run", 0.4], // the brothers charge up the hill
  [wordAt(76, "wind"), "wind-synth1", 0.35],
  [T.brick1 - 0.9, "whoosh-soft", 0.3],
  [T.brick1, "thud-synth", 0.45], // clunk
  [T.brick2 - 0.9, "whoosh-soft-synth", 0.3],
  [T.brick2, "bonk", 0.4],
  [T.brick3 - 0.9, "whoosh-soft-synth1", 0.3],
  [T.brick3, "clank", 0.4],
  [T.didIt, "sparkle-twinkle", 0.4],
  [T.didIt + 0.3, "cheer", 0.3],
  [T.inside - 0.2, "creak", 0.4], // the oak door
  [T.click, "click-synth", 0.5],
  [lineAt(83), "footsteps", 0.45],
  [lineAt(83) + 1.0, "wind-synth2", 0.3],
  [T.huff, "whoosh-soft-synth2", 0.3],
  [wordAt(84, "puff"), "whoosh-soft", 0.3],
  [T.achoo, "whoosh-synth2", 0.5],
  [T.achoo + 0.3, "wind-synth", 0.4],
  [T.achoo + 0.8, "clank1", 0.3], // the shutters rattle once
  [wordAt(85, "weathervane"), "whoosh-soft-synth", 0.3],
  [wordAt(86, "No"), "sparkle-twinkle1", 0.35],
  [CHANGES[1][0] - 0.4, "whoosh-soft-synth1", 0.25],
  [lineAt(92), "fire-synth", 0.25],
  [CHANGES[2][0], "creak1", 0.4], // the door opens
  [CHANGES[2][0] + 0.4, "sparkle-twinkle2", 0.3],
  [CHANGES[3][0] + 0.2, "fire-synth", 0.22],
  [T.slurp, "bubbles", 0.35],
  [T.slurp + 1.2, "sparkle-twinkle", 0.35],
  [T.shed0, "pop-small", 0.35],
  [T.shed0 + 2, "pop-small-synth", 0.35],
  [T.shed0 + 4, "pop-small-synth1", 0.35],
  [T.shed1, "cheer1", 0.3],
  [CHANGES[5][0] + 0.3, "bell-synth", 0.25], // night
  [CHANGES[6][0] + 0.3, "fire-synth", 0.18],
  [wordAt(103, "blow"), "whoosh-soft-synth2", 0.25],
  [wordAt(104, "goodnight") , "sparkle-twinkle2", 0.25],
];

// ---------------------------------------------------------------- the composition
export const Part3: React.FC = () => {
  const now = PART3_FROM + useCurrentFrame() / FPS;
  const scene = sceneAt(now);
  const inside = isInside(scene);
  const cam: Cam = camAt(now, KEYS, inside ? COTTAGE_W : VALLEY_W);
  // dips: Part 2's ends at the very start (fade out of white), then one at each change of place
  let dip = 1 - clamp01((now - PART3_FROM) / 0.45);
  for (const [c] of CHANGES.slice(1)) if (Math.abs(now - c) < 0.45) dip = Math.max(dip, 1 - Math.abs(now - c) / 0.45);
  const toBlack = clamp01((now - T.fadeOut) / Math.max(0.5, PART3_TO - T.fadeOut));
  const night = scene === "night";
  const doorOpen = scene === "door" ? ramp(now, CHANGES[2][0], CHANGES[2][0] + 1.2) : now >= T.inside - 0.3 && now < T.click ? 1 : 0;
  const vane = now >= T.achoo ? (1 - Math.exp(-(now - T.achoo) * 0.5)) * 1440 : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: "#000000" }}>
      <svg viewBox={VIEW} width={1920} height={1080}>
        {inside ? (
          <g transform={`translate(960 540) scale(${cam.z}) translate(${-cam.fx} ${-cam.fy})`}>
            <Cottage t={now} night={scene === "bed"} bedtime={scene === "bed"}>
              <Inside now={now} scene={scene} />
            </Cottage>
          </g>
        ) : (
          <>
            <ValleySky t={now} fx={cam.fx} night={night} />
            {night && <NightSky t={now} />}
            <Shot cam={cam}>
              <Valley
                st={{
                  t: now,
                  seams: false,
                  arch: now < T.brick1 ? 0 : now < T.brick2 ? 1 : now < T.brick3 ? 2 : 3,
                  sparkle: ramp(now, T.didIt, T.didIt + 0.5) * (1 - ramp(now, T.didIt + 4, T.didIt + 5)),
                  door: doorOpen,
                  vane,
                  shake: now >= T.achoo + 0.4 && now < T.achoo + 3.4 ? 1 : 0,
                  lit: scene === "door" || night ? 1 : 0,
                  shed: scene === "morning" ? ramp(now, T.shed0, T.shed1) : night ? 1 : 0,
                }}
              >
                {scene === "hill" && <HillDay now={now} />}
                {scene === "door" && <DoorScene now={now} />}
                {scene === "morning" && <Morning now={now} />}
              </Valley>
            </Shot>
            {night && <rect x={0} y={0} width={1920} height={1080} fill="#1b2a7a" opacity={0.32} />}
            {!night && <ScreenFore t={now} fx={cam.fx} z={cam.z} />}
          </>
        )}
        <Overlays now={now} />
        {dip > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#fffaf0" opacity={dip} />}
        {toBlack > 0 && <rect x={0} y={0} width={1920} height={1080} fill="#000000" opacity={toBlack} />}
      </svg>

      <Html5Audio src={staticFile("pigs/voiceover.wav")} trimBefore={Math.round(PART3_FROM * FPS)} />
      <Html5Audio
        src={staticFile("pigs/music-film.mp3")}
        trimBefore={Math.round(PART3_FROM * FPS)}
        volume={(f) => {
          const sec = PART3_FROM + f / FPS;
          const gap = LINES.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.09 * Math.min(1, gap / 0.4)) * (1 - clamp01((sec - T.fadeOut) / Math.max(0.5, PART3_TO - T.fadeOut)));
        }}
      />
      {SFX.map(([at, name, v], i) => (
        <Sequence key={i} from={Math.round((at - PART3_FROM) * FPS)} durationInFrames={Math.round(3 * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export const Part3W = withWatermark(Part3);
