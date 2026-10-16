import React from "react";
import { Flicker, Hedgehog, Toby } from "../../Pumpkin/cast";
import { Boo, Cape, HatTent, PirateHat, PirateShadow, Spark, TreatKettle, WitchHat } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, at, camAt } from "../kit";
import { JoinBubble } from "../sets";
import { B, TITLE_FONT, bump, clamp01, ease, mix, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { ArchBridge, BGround, BHills, BSky, GhostWindmill, GlowShrooms, LightPool, NightBush, NightStream, PuffTree } from "../world";

// Section 5 "The Pirate Monster on the Bridge" (8:48 – 11:11), Part 7 (its first two lines play in the forest scene, Part5.tsx).
// The lantern bridge over the stream: a bumpy shadow with a giant pirate hat hops on the planks ("bump, clank!"), it says
// "hic!"; the join-in "1, 2, 3… shine the light!"; it's Hiccup under the hat (like a tent) with the kettle on his prickles;
// Boo floats over the stream, lifts the hat, unhooks the kettle; the hug; two pearly sparkles; a gust shows the witch hat
// far away on Windmill Hill.

export const T_BR = L(69).start - 0.2;
const S6 = S(6).start;

const BRIDGE: [number, number] = [700, 930]; // middle of the deck
const HIC: [number, number] = [BRIDGE[0], BRIDGE[1] - 4];
const BANK_Y = 1000;

const tobyX = (t: number) => {
  const walk = ease(ramp(t, T_BR, W(69, "middle")));
  const onto = ease(ramp(t, W(77, "floated") - 0.4, W(77, "stream") + 0.2));
  return mix(mix(2300, 1330, walk), 1050, onto);
};
const tobyY = (t: number) => {
  const x = tobyX(t);
  // on the bank (y 1000) or up the end of the arched deck
  const u = clamp01((x - (BRIDGE[0] - 420)) / 840);
  const onDeck = x < BRIDGE[0] + 420;
  return onDeck ? BRIDGE[1] + 70 * 4 * (u - 0.5) * (u - 0.5) + 2 : BANK_Y;
};

const booAt = (t: number): [number, number] => {
  const tx = tobyX(t);
  const over = ease(ramp(t, W(77, "floated") - 0.2, W(77, "stream") + 0.4));
  const down = ease(ramp(t, W(79, "hug") - 0.6, W(79, "hug")));
  const bx = mix(tx - 130, HIC[0] + 120, over) + down * 75;
  const by = mix(915, 760, over) + down * 140;
  return [bx, by + Math.sin(t * 2.4) * 6];
};

const Scene5: React.FC<{ t: number }> = ({ t }) => {
  const tx = tobyX(t);
  const ty = tobyY(t);
  const shine = W(73, "Shine");
  const lit = ease(ramp(t, shine + 0.2, shine + 1.0));
  const beam = bump(t, shine - 0.1, W(74, "bridge") + 1.0);
  const lift = ease(ramp(t, W(77, "lifted") - 0.2, W(77, "hat") + 0.2));
  const unhook = ease(ramp(t, W(77, "unhooked") - 0.1, W(77, "Kettle") + 0.3));
  const hicJump = Math.max(...[W(70, "Hic"), W(70, "Hic", 1), W(75, "Hic"), W(75, "Hic", 1), W(78, "Hic")].map((h) => bump(t, h - 0.05, h + 0.35)));
  const [bx, by] = booAt(t);
  const hugT = W(79, "hug");
  const hug = ease(ramp(t, hugT - 0.4, hugT + 0.2)) * (1 - ease(ramp(t, L(80).start + 0.5, L(80).start + 1.2)));
  const sparkle = bump(t, W(79, "sparkles") - 0.3, W(79, "cheeks") + 1.6);
  const gust = W(83, "whoosh");
  const lookUp = t > gust - 0.4;
  const scaredBoo = t > W(69, "something") - 0.3 && t < W(77, "forgot") ? 0.8 : 0;
  const light = 300 + lit * 260;
  const cam = camAt(t, [
    [T_BR, 1600, 780, 1.15],
    [W(69, "reached"), 1350, 780, 1.1],
    [W(69, "middle"), 1000, 740, 1.0],
    [W(69, "Bump") - 0.3, 760, 820, 1.5],
    [L(70).end, 760, 820, 1.5],
    [L(71).start + 0.2, 1240, 860, 1.75],
    [L(72).end, 1240, 860, 1.75],
    [L(73).start + 0.6, 1000, 740, 1.0],
    [shine + 0.4, 1000, 740, 1.0],
    [W(74, "look"), 780, 820, 1.45],
    [L(75).start + 0.2, 760, 860, 1.85],
    [L(75).end, 760, 860, 1.85],
    [L(76).start + 0.2, 960, 820, 1.4],
    [W(77, "floated"), 960, 820, 1.4],
    [W(77, "hat") + 0.4, 820, 800, 1.6],
    [L(78).start + 0.2, 800, 840, 1.8],
    [hugT - 0.4, 800, 850, 1.9],
    [W(79, "sparkles"), 790, 860, 2.2],
    [L(80).start + 0.3, 900, 840, 1.55],
    [L(82).end, 900, 840, 1.55],
    [gust, 900, 700, 1.05],
    [W(83, "Windmill") - 0.3, 760, 520, 1.0],
    [S6, 760, 520, 1.0],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="deep" t={t} moonX={1600} moonY={160} />
          <BHills sky="deep" horizon={640} />
          {/* far away on Windmill Hill: the last costume, the witch hat, caught on the top sail */}
          <path d="M -700 900 Q -100 760 330 560 Q 700 430 1100 700 Q 1350 840 1700 900 Z" fill="#3a62d0" stroke="#2c4fc0" strokeWidth={2.6} />
          <GhostWindmill x={330} y={560} s={0.3} spin={45} t={t} attic={0.6} />
          {at(330 + 330 * 0.707 * 0.3, 560 + (-400 - 330 * 0.707) * 0.3 + 4, <g><circle r={60} fill="#fff6b0" opacity={0.25 + 0.15 * Math.sin(t * 4)} /><g transform="scale(0.12)"><WitchHat glow={1} /></g></g>)}
          {[[1100, 690, 0.55, 1], [1500, 700, 0.6, 3], [1850, 690, 0.5, 0]].map(([x, y, s, p], i) => <PuffTree key={i} x={x} y={y} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
        </g>
      }
      world={
        <g>
          <BGround sky="deep" y={800} />
          <NightStream y={960} t={t} />
          {/* the two banks */}
          <path d="M -1400 1300 L -1400 990 Q -200 975 290 1000 Q 300 1150 260 1300 Z" fill="#27a08f" stroke="#1e7f72" strokeWidth={2.6} />
          <path d="M 1110 1000 Q 1600 975 3300 990 L 3300 1300 L 1140 1300 Q 1100 1150 1110 1000 Z" fill="#27a08f" stroke="#1e7f72" strokeWidth={2.6} />
          {[[-520, 0.85, 2], [-120, 0.7, 1], [1900, 0.85, 0], [2350, 0.95, 3]].map(([x, s, p], i) => <PuffTree key={i} x={x} y={995} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
          <NightBush x={1560} y={1010} s={0.8} />
          <NightBush x={60} y={1010} s={0.75} col="#36c48f" berry="#ff6fae" />
          <GlowShrooms x={1750} y={1080} s={1} t={t} />
          <GlowShrooms x={-300} y={1080} s={0.9} t={t} col="#7fe8ff" />
          <ArchBridge x={BRIDGE[0]} y={BRIDGE[1]} w={840} lit={0.5 + lit * 0.5} />
          {/* before the light: a bumpy shadow hopping on the planks */}
          {lit < 1 && at(HIC[0], HIC[1], <PirateShadow t={t * (t > W(69, "hopping") - 0.5 ? 1 : 0)} fade={1 - lit} s={0.62} />)}
          {/* after the light: Hiccup under the hat (like a tent), the kettle hooked on his prickles */}
          {lit > 0 && (
            <g opacity={lit}>
              {lift > 0.5 && at(HIC[0] + 10, HIC[1] - hicJump * 14 - hug * 10, <Hedgehog t={t} s={0.95} face={1} mood={t > L(78).start ? "laugh" : "scared"} talk={talk("HICCUP", t)} hic={hicJump} />)}
              {unhook < 1 && at(mix(HIC[0] - 40, HIC[0] - 130, unhook), mix(HIC[1] - 78, BRIDGE[1] + 10, unhook), <g transform={`rotate(${mix(24, 0, unhook)})`}><TreatKettle t={t} s={0.3} /></g>)}
              {unhook >= 1 && at(HIC[0] - 130, BRIDGE[1] + 10, <TreatKettle t={t} s={0.3} />)}
              {lift < 1 && at(HIC[0], HIC[1], <HatTent t={t} s={0.62} lift={lift} talk={talk("HICCUP", t)} />)}
              {lift >= 1 && at(HIC[0] - 230, BRIDGE[1] + 34, <PirateHat s={0.4} />)}
            </g>
          )}
          <defs>
            <radialGradient id="booBridgeDark" gradientUnits="userSpaceOnUse" cx={mix(tx, 900, lit)} cy={900} r={light * 1.9}>
              <stop offset="0" stopColor="#1a2fa8" stopOpacity={0} />
              <stop offset="0.45" stopColor="#1a2fa8" stopOpacity={0.04} />
              <stop offset="0.8" stopColor="#1a2fa8" stopOpacity={0.24} />
              <stop offset="1" stopColor="#1a2fa8" stopOpacity={0.3} />
            </radialGradient>
            <linearGradient id="booBridgeBeam" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff6b0" stopOpacity={0.9} />
              <stop offset="1" stopColor="#ffe25a" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          <rect x={-1500} y={-400} width={5000} height={1900} fill="url(#booBridgeDark)" />
          {beam > 0.01 && <path d={`M ${tx - 40} ${ty - 70} L ${HIC[0] + 60} ${HIC[1] - 220} L ${HIC[0] + 60} ${HIC[1] + 40} Z`} fill="url(#booBridgeBeam)" opacity={beam * 0.85} />}
          <Burst t={t} at={shine + 0.25} x={HIC[0]} y={HIC[1] - 80} r={240} n={12} dur={1.3} />
          <LightPool x={tx} y={ty - 80} r={240} o={0.6} ground={ty} />
          {at(tx, ty - (t > T_BR && t < W(69, "middle") ? Math.abs(Math.sin(t * 7)) * 18 : 0), <Toby t={t} s={0.9} mood={talk("TOBY", t) > 0 ? "smile" : lookUp ? "wow" : t > shine + 0.6 ? "happy" : "smile"} talk={talk("TOBY", t)} glow={1 + beam * 0.6} starLeaf look={lookUp ? [-0.6, -1] : [-0.9, -0.2]} />)}
          {at(tx - 4, ty - 128, <Cape mode="fold" />, 0.42)}
          {/* Boo, with the hug and the two pearly sparkles */}
          <g transform={`translate(${bx} ${by})`}>
            <Boo t={t} s={0.62} mood={talk("BOO", t) > 0 ? (t < L(72).start ? "scared" : "smile") : scaredBoo ? "scared" : lookUp ? "wow" : t > hugT - 0.4 ? "happy" : "smile"} talk={talk("BOO", t)} scared={scaredBoo} sparkle={clamp01(sparkle)} blush={sparkle * 0.5} arms={hug > 0.3 ? "hug" : t > W(77, "lifted") - 0.4 && t < W(77, "pop") + 0.3 ? "reach" : scaredBoo ? "hug" : "down"} look={lookUp ? [-0.4, -1] : [-0.8, 0.1]} />
            {sparkle > 0.2 && [[-34, -96], [34, -96], [0, -40]].map(([x, y], i) => <Spark key={i} x={x} y={y} r={(14 + i * 4) * sparkle} col={i === 2 ? "#ffffff" : B.pearlGlow} o={sparkle} rot={t * 50 + i * 30} />)}
          </g>
          {at(t > L(82).start - 0.5 ? bx + 110 : tx - 250, (t > L(82).start - 0.5 ? by - 160 : 760) + Math.sin(t * 6) * 10, <Flicker t={t} s={0.55} face={-1} talk={talk("FLICKER", t)} mood={talk("FLICKER", t) > 0 ? "smile" : "happy"} />)}
          {/* the gust over the treetops */}
          {t > gust - 0.6 && t < gust + 1.4 && Array.from({ length: 6 }, (_, i) => {
            const u = ramp(t, gust - 0.6 + i * 0.08, gust + 1.2 + i * 0.08);
            const x = 2200 - u * 2800;
            return <path key={i} d={`M ${x} ${300 + i * 70} q 90 -26 180 0 q 90 26 180 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={0.5 * Math.sin(u * Math.PI)} />;
          })}
        </g>
      }
      screen={
        <g>
          {[W(69, "Bump"), W(69, "Bump", 1)].map((q, i) => {
            const p = ramp(t, q, q + 0.15) * (1 - ramp(t, q + 1.0, q + 1.3));
            return p > 0 ? <text key={i} x={i ? 1320 : 600} y={200} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={90} fill="#fff6b0" stroke="#3b3567" strokeWidth={14} paintOrder="stroke" opacity={p} transform={`rotate(${i ? 6 : -6} ${i ? 1320 : 600} 200)`}>BUMP-CLANK!</text> : null;
          })}
          {[W(70, "Hic"), W(70, "Hic", 1)].map((q, i) => {
            const p = ramp(t, q, q + 0.15) * (1 - ramp(t, q + 0.8, q + 1.0));
            return p > 0 ? <text key={i} x={1240 - i * 40} y={230} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={80} fill="#ffffff" stroke="#ff6f8f" strokeWidth={12} paintOrder="stroke" opacity={p}>hic!</text> : null;
          })}
          {[W(73, "One"), W(73, "two"), W(73, "three")].map((ct, i) => (t >= ct && t < shine - 0.1 ? <g key={i} transform={`translate(${[560, 960, 1360][i]} 170) scale(${clamp01(ramp(t, ct, ct + 0.25))})`}><JoinBubble x={0} y={0} text={`${i + 1}…`} size={90} /></g> : null))}
          {t >= shine - 0.1 && t < shine + 1.6 && <TextBubble x={960} y={150} w={1000} h={170} text="SHINE THE LIGHT!" size={104} pop={ramp(t, shine - 0.1, shine + 0.2)} col="#ff8a1f" fill="#fff6b0" />}
          {(() => {
            const q = W(77, "Ping");
            const p = ramp(t, q, q + 0.12) * (1 - ramp(t, q + 1.1, q + 1.4));
            return p > 0 ? <text x={1340} y={220} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={90} fill="#ffe14d" stroke="#e89a12" strokeWidth={12} paintOrder="stroke" opacity={p}>PING! POP!</text> : null;
          })()}
        </g>
      }
    />
  );
};

export const PART7_SHOTS: [number, React.FC<{ t: number }>][] = [[T_BR, Scene5]];

export const PART7_CUES: Cue[] = [
  c(T_BR, "sea-waves", 14, 0.12),
  c(T_BR + 0.2, "crickets", 14, 0.12),
  ...each([W(69, "Bump"), W(69, "Bump", 1)], "thud-synth", 0.6, 0.6),
  ...each([W(69, "clank"), W(69, "clank", 1)], "clank", 0.8, 0.55),
  ...[W(70, "Hic"), W(70, "Hic", 1)].map((h) => c(h, "pop-small", 0.6, 0.6)),
  c(L(71).start, "gasp", 1, 0.4),
  c(W(72, "hic"), "pop-small-synth", 0.6, 0.55),
  c(W(72, "light"), "sparkle-synth", 1.5, 0.45),
  ...[W(73, "One"), W(73, "two"), W(73, "three")].map((x, i) => c(x, ["pop-synth", "pop-synth1", "pop-synth2"][i], 1, 0.75)),
  c(W(73, "Shine") - 0.05, "heavenly-shimmer1", 2.5, 0.65),
  c(W(73, "Shine") + 0.25, "pop", 1, 0.85),
  c(W(74, "look"), "ding", 1.5, 0.5),
  c(W(74, "Hiccup"), "pop-small-synth1", 1, 0.55),
  ...[W(75, "Hic"), W(75, "Hic", 1), W(78, "Hic")].map((h) => c(h, "pop-small", 0.6, 0.55)),
  c(W(77, "floated"), "whoosh-soft-synth", 1.4, 0.5),
  c(W(77, "lifted"), "whoosh-soft", 1, 0.5),
  c(W(77, "Ping"), "ding-synth", 1.2, 0.7),
  c(W(77, "pop"), "pop", 1, 0.75),
  c(W(79, "hug"), "pop-small-synth2", 1, 0.5),
  c(W(79, "sparkles"), "sparkle-synth", 1.5, 0.75),
  c(W(79, "shimmered"), "heavenly-shimmer", 2.5, 0.5),
  c(L(80).start, "pop-small", 1, 0.5),
  c(W(82, "star"), "ding-synth1", 1.5, 0.45),
  c(W(83, "whoosh") - 0.5, "whoosh-synth", 1.8, 0.7),
  c(W(83, "costume"), "ding-synth2", 1.5, 0.55),
];
