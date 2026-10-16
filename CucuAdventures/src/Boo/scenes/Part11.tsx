import React from "react";
import { Bella, Flicker, Goldie, Hedgehog, Roundy, Toby } from "../../Pumpkin/cast";
import { AtticGhost, Boo, Spark, StarShape } from "../cast";
import { Cue, c } from "../cues";
import { Burst, Shot, at, camAt } from "../kit";
import { Village } from "../sets";
import { B, P, TITLE_FONT, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, VO_DURATION, W, talk } from "../timing";
import { BGround, BHills, BSky, BigOldTree, CloudBed, GlowShrooms, LeafBed, LightPool, NightBush, NightClouds } from "../world";

// Sections 8 "Boo's Little Nightlight" and 9 "Goodbye" (16:16 – the end), Part 11.
// Bedtime under the big old tree: "I was still a little bit scared"; the moral on screen; Toby touches the star on his leaf to
// Boo's hand and a golden star-badge appears on Boo's chest; "nightlight buddies forever"; two full-colour picture bubbles
// (Boo looping with the attic ghosts; Boo lighting up a bush's shadow for a little hedgehog); the goodnights; then the
// goodbye wave with a sparkling Subscribe button and a small card for episode 1. The film's end fade is in Film.tsx.

const S8 = S(8).start;
const S9 = S(9).start;

const TOBY: [number, number] = [1010, 1000];
const BED: [number, number] = [1260, 975];

// the moral, big and simple (screen space, over the sky, clear of everyone)
const Moral: React.FC<{ p: number }> = ({ p }) =>
  p > 0 ? (
    <g opacity={clamp01(p * 2)} transform={`translate(960 150) scale(${0.9 + 0.1 * clamp01(p)}) translate(-960 -150)`}>
      <rect x={250} y={50} width={1420} height={210} rx={40} fill="#fff6e6" opacity={0.92} stroke="#ffcf2e" strokeWidth={6} />
      <text x={960} y={135} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={58} fill="#8b4ff0">BEING BRAVE DOESN'T MEAN YOU'RE NEVER SCARED.</text>
      <text x={960} y={215} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={52} fill="#ff6f9a">IT MEANS HELPING YOUR FRIENDS, EVEN WHEN YOU ARE.</text>
    </g>
  ) : null;

const Picture: React.FC<{ x: number; y: number; p: number; id: string; children: React.ReactNode }> = ({ x, y, p, id, children }) =>
  p > 0 ? (
    <g transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-250} y={-160} width={500} height={320} rx={40} fill="#fff4e6" stroke="#c9b8ff" strokeWidth={6} />
      <clipPath id={id}>
        <rect x={-236} y={-146} width={472} height={292} rx={30} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  ) : null;

const Scene8: React.FC<{ t: number }> = ({ t }) => {
  const sleepy = ramp(t, L(133).start - 0.5, L(135).end + 0.5);
  const lean = bump(t, W(130, "touched") - 0.3, W(130, "hand") + 1.0);
  const fly = ramp(t, W(130, "hand") - 0.2, W(130, "appeared"));
  const badge = t > W(130, "appeared") - 0.1;
  const moral = ramp(t, L(129).start - 0.2, L(129).start + 0.4) * (1 - ramp(t, L(129).end + 0.6, L(129).end + 1.2));
  const pics = ramp(t, L(132).start - 0.2, L(132).start + 0.4) * (1 - ramp(t, L(132).end, L(132).end + 0.5));
  const bx = BED[0];
  const by = BED[1] - 52;
  const booMood = sleepy > 0.6 ? "sleep" : talk("BOO", t) > 0 ? "smile" : "happy";
  const tobyMood = sleepy > 0.8 ? "sleep" : talk("TOBY", t) > 0 ? "smile" : "happy";
  const cam = camAt(t, [
    [S8, 1000, 640, 1.0],
    [L(127).start + 0.2, 1130, 820, 1.55],
    [L(128).end, 1130, 820, 1.55],
    [L(129).start + 0.2, 1100, 760, 1.25],
    [L(129).end, 1100, 760, 1.25],
    [L(130).start + 0.3, 1140, 840, 1.9],
    [W(130, "appeared") + 0.4, 1180, 830, 2.2],
    [L(131).end, 1140, 840, 1.9],
    [L(132).start + 0.2, 1000, 620, 1.0],
    [L(132).end, 1000, 620, 1.0],
    [L(133).start + 0.3, 1130, 850, 1.6],
    [S9, 1130, 860, 1.7],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="bedtime" t={t} moonX={1680} moonY={170} />
          <NightClouds t={t} list={[[300, 150, 0.8], [1150, 110, 0.6]]} col="#dfe6ff" />
          <BHills sky="bedtime" horizon={760} />
          <Village y={820} lit={1} s={0.3} skip={[[480, 1060], [1160, 1700]]} />
        </g>
      }
      world={
        <g>
          <path d="M -900 1300 L -900 960 Q 600 860 1200 920 Q 1700 960 2900 940 L 2900 1300 Z" fill="#34b8a0" stroke="#2a9a86" strokeWidth={2.6} />
          <BigOldTree x={680} y={985} s={0.95} t={t} />
          <NightBush x={230} y={1040} s={0.8} col="#2fc28a" />
          <GlowShrooms x={1640} y={1050} s={1} t={t} col="#ffcf2e" />
          {at(1520, 260 + Math.sin(t * 2) * 6, <Goldie t={t} s={0.48} bright={1} mood={sleepy > 0.6 ? "sleep" : "happy"} />)}
          <LeafBed x={TOBY[0]} y={TOBY[1] + 14} />
          <CloudBed x={BED[0]} y={BED[1]} s={0.95} />
          {at(TOBY[0], TOBY[1] - 10, <g transform={`rotate(${lean * 14} 0 -60)`}><Toby t={t} s={0.85} mood={tobyMood} talk={talk("TOBY", t)} glow={0.6} starLeaf look={[0.8, -0.2]} /></g>)}
          {at(bx, by, <Boo t={t} s={0.6} mood={booMood} talk={talk("BOO", t)} glow={0.45} badge={badge} arms={lean > 0.3 ? "reach" : sleepy > 0.6 ? "hug" : "down"} look={[-0.8, -0.1]} wave={0.4} />)}
          {/* Goldie's star travels from Toby's leaf to Boo's chest */}
          {fly > 0 && fly < 1 && <Spark x={mix(TOBY[0] + 38, bx + 22, ease(fly))} y={mix(TOBY[1] - 170, by - 46, ease(fly)) - Math.sin(fly * Math.PI) * 50} r={20} col="#ffe14d" rot={t * 120} />}
          <Burst t={t} at={W(130, "appeared")} x={bx + 22} y={by - 46} r={130} n={10} dur={1.2} />
          {/* Flicker curls up on Toby's stem for the night */}
          {at(TOBY[0] + 26, TOBY[1] - 160 + Math.sin(t * 1.5) * 3, <Flicker t={t} s={0.42} face={-1} mood={sleepy > 0.7 ? "sleep" : talk("FLICKER", t) > 0 ? "smile" : "happy"} talk={talk("FLICKER", t)} glow={0.6} />)}
          <rect x={-1400} y={-400} width={4800} height={1900} fill="#0c1a5a" opacity={sleepy * 0.25} />
        </g>
      }
      screen={
        <g>
          <Moral p={moral} />
          <Picture x={500} y={250} p={pics} id="picGhosts">
            <rect x={-250} y={-160} width={500} height={320} fill="#2f55d6" />
            <circle cx={170} cy={-90} r={30} fill={B.moon} />
            {at(-120, 40 + Math.sin(t * 2) * 10, <AtticGhost t={t} s={0.42} kind={0} tilt={-15} />)}
            {at(120, 60 + Math.sin(t * 2 + 1) * 10, <AtticGhost t={t} s={0.4} kind={1} tilt={15} face={-1} />)}
            {at(0, 20 + Math.sin(t * 2 + 2) * 10, <Boo t={t} s={0.42} mood="laugh" glow={0.8} badge tilt={Math.sin(t * 2) * 20} />)}
          </Picture>
          <Picture x={1420} y={250} p={ramp(t, L(132).start + 4.5, L(132).start + 5.0) * (1 - ramp(t, L(132).end, L(132).end + 0.5))} id="picShadow">
            <rect x={-250} y={-160} width={500} height={320} fill="#1f4fb0" />
            <rect x={-250} y={60} width={500} height={120} fill="#27a08f" />
            <LightPool x={30} y={20} r={200} col={B.pearlGlow} />
            <ellipse cx={-120} cy={86} rx={110} ry={18} fill={B.shadow} opacity={0.35} />
            {at(-150, 80, <g transform="scale(0.6)"><circle cx={-30} cy={-40} r={50} fill="#2fc28a" /><circle cx={30} cy={-50} r={56} fill="#36c48f" /></g>)}
            {at(10, 110, <Hedgehog t={t} s={0.6} face={-1} mood="happy" />)}
            {at(150, 20, <Boo t={t} s={0.42} mood="happy" glow={1} badge />)}
          </Picture>
        </g>
      }
    />
  );
};

// ---------- Goodbye: everyone waves; a sparkling Subscribe button; a small card for episode 1 ----------

const Scene9: React.FC<{ t: number }> = ({ t }) => {
  const sub = W(136, "subscribe");
  const btnIn = ease(ramp(t, sub - 0.6, sub));
  const wave = (k: number) => Math.abs(Math.sin(t * 5 + k * 0.9));
  const card = ease(ramp(t, W(136, "stories") - 0.4, W(136, "stories") + 0.2));
  const cam = camAt(t, [
    [S9, 960, 790, 1.28],
    [VO_DURATION, 960, 800, 1.32],
  ]);
  return (
    <Shot
      cam={cam}
      bgPar={0.3}
      bg={
        <g>
          <BSky sky="moonlit" t={t} moonX={1650} moonY={160} />
          <BHills sky="moonlit" horizon={640} />
          <Village y={660} lit={1} s={0.45} />
        </g>
      }
      world={
        <g>
          <BGround sky="moonlit" y={760} />
          <LightPool x={960} y={900} r={900} o={0.45} />
          <GlowShrooms x={140} y={1060} s={1} t={t} />
          <GlowShrooms x={1790} y={1060} s={1} t={t} col="#7fe8ff" />
          {at(390, 1010 - wave(0) * 12, <Roundy t={t} s={0.72} glow={1} mood="laugh" wiggle={1} />)}
          {at(600, 1010 - wave(1) * 14, <Bella t={t} s={0.8} glow={1} mood="laugh" wiggle={1} />)}
          {at(830, 1010 - wave(2) * 18, <Toby t={t} s={1.05} glow={1} mood="laugh" wiggle={1} starLeaf />)}
          {at(1070, 890 - wave(3) * 14, <Boo t={t} s={0.72} mood={talk("BOO", t) > 0 ? "smile" : "laugh"} talk={talk("BOO", t)} glow={1} badge arms="wave" />)}
          {at(1300, 1010 - wave(4) * 16, <Hedgehog t={t} s={1.0} face={-1} mood="laugh" />)}
          {at(1240, 720 + Math.sin(t * 6) * 10, <Flicker t={t} s={0.6} face={-1} mood="laugh" />)}
        </g>
      }
      screen={
        <g>
          {btnIn > 0 && (
            <g transform={`translate(960 150) scale(${1.4 * btnIn})`}>
              <LightPool x={0} y={0} r={230} o={0.7} />
              <rect x={-170} y={-40} width={340} height={80} rx={40} fill="#ff0033" stroke="#c4101f" strokeWidth={3} />
              <rect x={-158} y={-32} width={316} height={24} rx={12} fill="#ffffff" opacity={0.18} />
              <text x={0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={34} fill="#ffffff">SUBSCRIBE</text>
              <g transform={`translate(215 0) rotate(${Math.sin(t * 14) * 18 * bump(t, sub, sub + 1.5)})`}>
                <path d="M -18 14 Q -20 -14 0 -18 Q 20 -14 18 14 Z" fill={P.gold} stroke="#c49a12" strokeWidth={2} />
                <circle cx={0} cy={18} r={5} fill={P.gold} />
              </g>
            </g>
          )}
          <Burst t={t} at={sub + 0.1} x={960} y={150} r={280} n={12} dur={1.2} />
          {/* a small card for episode 1 (a picture only; nobody asks the viewer to do anything else) */}
          {card > 0 && (
            <g transform={`translate(1660 380) scale(${card})`} opacity={card}>
              <rect x={-170} y={-120} width={340} height={240} rx={26} fill="#3a2a8f" stroke="#ffcf2e" strokeWidth={6} />
              <circle cx={0} cy={-10} r={90} fill={P.glow} opacity={0.35} />
              {at(0, 60, <Toby t={t} s={0.62} glow={1} mood="happy" starLeaf />)}
              <g transform="translate(110 -80)">
                <StarShape r={22} fill={P.star} />
              </g>
              <text x={0} y={102} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={28} fill="#fff6b0">TOBY the Little Pumpkin</text>
            </g>
          )}
        </g>
      }
    />
  );
};

export const PART11_SHOTS: [number, React.FC<{ t: number }>][] = [
  [S8, Scene8],
  [S9, Scene9],
];

export const PART11_CUES: Cue[] = [
  c(S8 + 0.2, "crickets", 30, 0.12),
  c(W(128, "scared"), "pop-small-synth", 1, 0.35),
  c(L(129).start, "heavenly-shimmer", 3, 0.4),
  c(W(130, "touched"), "sparkle-synth", 1.5, 0.55),
  c(W(130, "appeared"), "ding-synth", 1.5, 0.6),
  c(W(130, "appeared") + 0.05, "heavenly-shimmer1", 2.5, 0.45),
  c(L(132).start, "whoosh-soft-synth", 1.2, 0.35),
  c(L(132).start + 4.5, "pop-small-synth1", 1, 0.4),
  c(L(133).start, "owl-synth", 2.6, 0.3),
  c(L(135).end + 0.3, "sparkle-synth", 1.5, 0.3),
  c(S9 + 0.1, "whoosh-soft", 1, 0.4),
  c(W(136, "subscribe") - 0.4, "pop", 1, 0.7),
  c(W(136, "subscribe"), "ding", 1.5, 0.6),
  c(W(136, "stories"), "pop-small", 1, 0.5),
  c(W(137, "Boo"), "sparkle-synth", 1.5, 0.5),
];
