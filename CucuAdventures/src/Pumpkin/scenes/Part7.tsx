import React from "react";
import { Flicker, Goldie, Hedgehog, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, FallingLeaves, Shot, SoftGlow, TextBubble, at, camAt } from "../kit";
import { P, blend, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, WE, talk } from "../timing";
import { Clouds, ForestTree, GardenDecor, Hills, LeafLitter, Sky } from "../world";

// Part 7 (10:00 – 11:57): The Pumpkin Who Found His Light — one continuous night scene on the forest path home.
// Wind and a cloud over the moon · crack! a branch falls across the path · the hedgehogs can't get home · the quick path vs.
// "Friends come first!" · push, push, push! · the glow starts in his middle, spreads to his sides and leaves · the forest lights
// up gold · Goldie brightens · down the hill he rolls like a little golden lantern.

export const T_P7 = S(6).start;
export const PART7_END = S(7).start;

const GY = 1000; // the path
const STOP_X = 820; // where Toby stops when the branch falls
const PUSH_X = 985; // pushing the branch (his right edge ≈ 1065)
const BRANCH: [number, number] = [1260, 985]; // the fallen branch, x 1070–1450
const HOGS = [
  { x: 1310, s: 0.62, bow: false, cap: false, seed: 31 }, // Hiccup
  { x: 1430, s: 0.85, bow: true, cap: false, seed: 32 }, // Mama
  { x: 1560, s: 0.9, bow: false, cap: true, seed: 33 }, // Papa
];
const MOON: [number, number] = [1550, 170];

// The fallen branch (origin at its middle, lying across the path)
const Branch: React.FC<{ shake: number; t: number }> = ({ shake, t }) => {
  const j = Math.sin(t * 30) * 3 * shake;
  return (
    <g>
      <path d="M -190 -10 Q 0 -40 190 -16 L 192 18 Q 0 0 -192 22 Z" fill={P.bark} {...ol(P.bark)} />
      <path d="M -120 -2 Q -60 -14 0 -8 M 40 -12 Q 100 -20 150 -10" fill="none" stroke={P.barkDark} strokeWidth={3} opacity={0.6} />
      <ellipse cx={-190} cy={4} rx={10} ry={17} fill="#d9a066" {...ol("#d9a066", 2)} />
      {[[-80, -26, -40], [30, -34, -60], [120, -24, -30]].map(([x, y, a], i) => (
        <g key={i} transform={`translate(${x + j} ${y}) rotate(${a})`}>
          <path d="M 0 0 L 0 -50" stroke={P.bark} strokeWidth={8} strokeLinecap="round" />
          {[0, 1, 2].map((k) => <circle key={k} cx={(k - 1) * 16} cy={-56 - (k % 2) * 10} r={16} fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][(i + k) % 3]} {...ol(P.treeLeafA, 1.6)} />)}
        </g>
      ))}
    </g>
  );
};

const ForestPath: React.FC<{ t: number }> = ({ t }) => {
  // ---- timings
  const cloudT = W(88, "cloud");
  const crack = W(89, "crack");
  const quick = W(92, "quicker");
  const pushes = [0, 1, 2].map((n) => W(94, "push", n)); // "Push, push, push!" ("pushed" is a different word)
  const twigs = W(94, "twigs");
  const shone = W(94, "shone");
  const aside = W(94, "aside");
  const middle = W(96, "middle");
  const sides = W(97, "sides");
  const leaves = W(97, "leaves");
  const say = [W(97, "Glow", 0), W(97, "Glow", 2)];
  const shining = L(98).start;
  const go = W(103, "rolled");

  // ---- Toby
  const tx = track(t, [
    [T_P7, 80],
    [crack - 0.3, STOP_X],
    [L(94).start + 0.3, STOP_X],
    [L(94).start + 1.2, PUSH_X],
    [aside + 0.3, PUSH_X],
    [L(95).start, PUSH_X],
    ...(t > go ? ([[go, PUSH_X], [L(103).end + 0.3, 2500]] as [number, number][]) : []),
  ]);
  const rolling = (t > T_P7 && t < crack - 0.3) || t > go;
  const spin = rolling ? (tx / 95) * (180 / Math.PI) : 0;
  const pushing = t > L(94).start + 1.2 && t < aside + 0.2;
  const shove = Math.max(...pushes.map((p) => bump(t, p - 0.05, p + 0.4)), pushing ? 0.4 + Math.sin(t * 6) * 0.2 : 0);
  const wobble = pushing ? Math.sin(t * 20) * 3 : 0;
  const glow = Math.max(ramp(t, middle - 0.2, middle + 0.6) * 0.35, ramp(t, sides, sides + 0.6) * 0.65, ramp(t, leaves, leaves + 0.6) * 0.85, ramp(t, shining, shining + 0.5));
  const tTalk = talk("TOBY", t);
  const tMood =
    t > L(99).start ? (tTalk > 0 ? "smile" : "happy")
    : t > shining ? "laugh"
    : t > middle - 0.3 ? "wow"
    : t > L(95).start ? "happy"
    : pushing ? (shove > 0.5 ? "sleep" : "think")
    : tTalk > 0 ? "smile"
    : t > L(92).start ? "think"
    : t > crack ? "scared"
    : "smile";
  const tLook: [number, number] = t > L(99).start ? [0, -0.3] : t > middle - 0.3 ? [0, 0.7] : t > L(92).start && t < L(93).start ? [0.7, -0.6] : [0.8, -0.1];
  const ty = GY;

  // ---- the branch: falls on "crack", rolls aside after the pushes
  const fall = ease(ramp(t, crack - 0.15, crack + 0.5));
  const away = ease(ramp(t, aside - 0.6, aside + 0.8));
  const bx = BRANCH[0] + away * 40;
  const by = mix(560, BRANCH[1], fall) - away * 175;
  const bRot = mix(-60, 0, fall); // rolls back off the path, lying flat
  const bScale = 1 - away * 0.35;
  const branchShake = pushing ? 1 : bump(t, crack + 0.4, crack + 0.9);

  // ---- hedgehogs behind the branch; after it moves they cheer, Hiccup hops up to Toby
  const hTalk = talk("HICCUP", t);
  const hogsTalk = talk("HOGS", t);
  const free = t > aside;
  const hiccupX = mix(HOGS[0].x, PUSH_X + 165, ease(ramp(t, L(95).start - 0.4, L(95).start + 0.4)));

  // ---- Goldie (dim) beside Toby; brighter when she shines and when Toby glows
  const gBright = Math.max(0.18, ramp(t, shone, shone + 0.5) * 0.45, ramp(t, L(101).start, L(101).start + 1.2) * 0.95);
  const gx = t > go ? tx - 170 : tx - 180;
  const gy = 740 + Math.sin(t * 2) * 6;

  // ---- Flicker: ahead of Toby; tugs twigs during the push; points at the quick path
  const twigU = ramp(t, twigs - 0.6, twigs + 0.8);
  const fx = t > twigs - 0.6 && t < aside ? mix(tx + 150, 1150, Math.min(1, twigU * 2)) : t > L(92).start && t < L(93).start ? mix(tx + 150, 1180, ramp(t, L(92).start, quick + 0.3)) : tx + 150;
  const fy = (t > twigs - 0.6 && t < aside ? mix(780, 900, Math.min(1, twigU * 2)) + Math.sin(t * 14) * 6 : t > L(92).start && t < L(93).start ? mix(780, 760, ramp(t, L(92).start, quick + 0.3)) : 780) + Math.sin(t * 6) * 6;

  // ---- the forest lights up gold with Toby's glow
  const forestLit = ramp(t, shining, shining + 0.8);
  const cloudU = ease(ramp(t, cloudT - 0.5, cloudT + 0.8));
  const quickGlow = bump(t, quick - 0.2, L(93).start + 0.5);

  const cam = camAt(t, [
    [T_P7, 560, 760, 1.15],
    [crack - 0.6, 860, 780, 1.15],
    [crack + 0.4, 1080, 760, 1.1],
    [L(90).start - 0.1, 1080, 760, 1.1],
    [L(90).start + 0.4, 1530, 860, 1.6], // left edge x 930: Toby (to 900) stays out with a margin
    [L(91).end, 1530, 860, 1.6],
    [L(92).start + 0.4, 1080, 740, 1.1],
    [L(92).end, 1080, 740, 1.1],
    [L(93).start + 0.4, 880, 840, 1.55],
    [L(93).end, 880, 840, 1.55],
    [L(94).start + 0.6, 1170, 800, 1.25],
    [aside + 0.6, 1170, 800, 1.25],
    [L(95).start + 0.3, 1120, 840, 1.45],
    [L(95).end, 1120, 840, 1.45],
    [L(96).start + 0.6, 985, 860, 1.75],
    [L(97).end, 985, 850, 1.9],
    [shining + 0.6, 1000, 720, 1.1],
    [L(98).end, 1000, 720, 1.1],
    [L(99).start + 0.4, 1000, 800, 1.35],
    [go, 1000, 800, 1.35],
    [L(103).end, 1750, 760, 1.15],
  ]);

  const goldTrees = (col: string) => blend(col, "#ffe25a", forestLit * 0.45);

  return (
    <Shot
      cam={cam}
      bgPar={0.45}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={MOON[0]} sunY={MOON[1]} />
          {/* the cloud that covers the moon */}
          <g transform={`translate(${mix(1180, MOON[0], cloudU)} ${MOON[1] + 10}) scale(1.4)`}>
            <path d="M -120 30 Q -130 -10 -86 -14 Q -76 -60 -24 -52 Q 10 -88 56 -56 Q 104 -66 110 -18 Q 146 -6 130 30 Z" fill="#9c86e8" {...ol("#9c86e8", 2.4)} />
          </g>
          <Clouds sky="night" t={t} list={[[300, 140, 0.8], [800, 110, 0.6]]} />
          <Hills sky="night" horizon={680} />
          {[[80, 740, 0.6, "#7a52c8"], [300, 730, 0.55, "#8a5ad8"], [1900, 735, 0.6, "#6a48b8"], [2150, 740, 0.55, "#7a52c8"]].map(([x, y, s, col], i) => (
            <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={goldTrees(col as string)} trunk="#4a3488" />
          ))}
        </g>
      }
      world={
        <g>
          <rect x={-800} y={800} width={3600} height={800} fill="#3fae8f" />
          {/* the quick path round the hill, glowing softly while Flicker points at it */}
          <path d="M 880 1030 Q 1100 900 1500 860 Q 1900 830 2300 820 L 2300 860 Q 1900 870 1520 900 Q 1150 940 960 1040 Z" fill="#c9a3e0" stroke="#a37fc8" strokeWidth={2.4} />
          {quickGlow > 0 && <SoftGlow id="quick" x={1500} y={870} r={260} o={quickGlow * 0.7} col="#fff3a0" />}
          {/* the main path home */}
          <path d="M -800 1020 Q 600 980 1300 1000 Q 2000 1020 2800 990 L 2800 1080 Q 2000 1100 1300 1080 Q 600 1060 -800 1100 Z" fill="#d9b0e8" stroke="#a37fc8" strokeWidth={2.4} />
          {[[200, 860, 0.85, "#ff9a3a"], [520, 850, 0.8, "#ffcb2b"], [1700, 840, 0.85, "#ff6f4a"], [2050, 850, 0.8, "#ffb02e"]].map(([x, y, s, col], i) => (
            <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={goldTrees(col as string)} trunk="#8a4a5a" />
          ))}
          <GardenDecor t={t} fenceY={880} night bushes={[60, 380, 700, 1880, 2250]} flowers={[[120, 1074], [430, 1076], [640, 1072], [1620, 1076], [2000, 1074]]} />
          <LeafLitter y0={1000} y1={1075} n={14} seed={17} />
          {/* hedgehogs behind the branch until it rolls away */}
          {t > crack + 0.3 && HOGS.map((h, i) => {
            const x = i === 0 ? hiccupX : h.x;
            const y = (free ? GY : GY - 18) - (free ? bump(t, aside + 0.2 + i * 0.15, aside + 0.7 + i * 0.15) * 30 : 0);
            return <g key={i}>{at(x, y, <Hedgehog t={t} s={h.s} face={-1} bow={h.bow} cap={h.cap} seed={h.seed} mood={free ? (i === 0 && hTalk > 0 ? "smile" : "laugh") : t > crack ? "scared" : "smile"} talk={i === 0 ? hTalk : hogsTalk} hic={i === 0 ? bump(t, W(95, "Hic") - 0.05, W(95, "Hic") + 0.5) : 0} />)}</g>;
          })}
          {/* the branch */}
          {t > crack - 0.2 && <g transform={`translate(${bx} ${by}) rotate(${bRot}) scale(${bScale})`}><Branch shake={branchShake} t={t} /></g>}
          <Burst t={t} at={crack + 0.35} x={BRANCH[0]} y={BRANCH[1] - 30} r={160} n={10} dur={0.9} col="#ffcb2b" />
          {/* the forest lit by Toby's glow */}
          {forestLit > 0 && <SoftGlow id="forestgold" x={tx} y={ty - 90} r={900} o={forestLit * 0.45} col="#ffe25a" />}
          {/* the glow starting in his middle: behind him, so it never washes out his face */}
          {glow > 0 && glow < 0.9 && <SoftGlow id="core" x={tx} y={ty - 70} r={60 + glow * 140} o={0.9} col="#fff6b8" />}
          {/* Toby */}
          {at(tx + wobble, ty, <g transform={`rotate(${rolling ? spin : pushing ? 7 + shove * 6 : 0} 0 ${rolling ? -80 : 0})`}><Toby t={t} s={1.0} mood={tMood} talk={tTalk} look={tLook} glow={glow} squash={pushing ? shove * 0.2 : 0} wiggle={pushing ? 0.6 : t > leaves && t < leaves + 1.2 ? 1 : 0} /></g>)}
          <Burst t={t} at={shining} x={tx} y={ty - 90} r={220} n={14} dur={1.6} />
          {/* Goldie and Flicker */}
          {at(gx, gy, <Goldie t={t} s={0.5} bright={gBright} mood={talk("GOLDIE", t) > 0 ? "smile" : t > shining ? "happy" : "sad"} talk={talk("GOLDIE", t)} look={[0.8, 0.4]} />)}
          {at(fx, fy, <Flicker t={t} s={0.6} face={fx < tx ? 1 : -1} talk={talk("FLICKER", t)} mood={t > shining ? "laugh" : "happy"} />)}
          {/* glowing trail as he rolls down the hill */}
          {t > go && [1, 2, 3, 4].map((k) => <SoftGlow key={k} id={`trail${k}`} x={tx - k * 110} y={ty - 50} r={70 - k * 10} o={0.6 - k * 0.12} col="#ffe25a" />)}
        </g>
      }
      screen={
        <g>
          {/* wind: leaves blowing across */}
          {t < crack + 1 && (
            <g transform="rotate(-90 960 540)" opacity={1 - ramp(t, crack + 0.3, crack + 1)}>
              <FallingLeaves t={t} n={16} x0={420} x1={1500} y0={-520} y1={1600} speed={2.5} />
            </g>
          )}
          {/* join in: PUSH! and GLOW, TOBY, GLOW! */}
          {pushes.map((p, i) => {
            const o = ramp(t, p, p + 0.25) * (1 - ramp(t, aside, aside + 0.3));
            return o > 0 ? <TextBubble key={i} x={660 + i * 300} y={150} w={240} h={110} text="PUSH!" size={64} pop={o} col={["#ff8a1f", "#8f4fe0", "#3ec98a"][i]} /> : null;
          })}
          {say.map((s0, i) => {
            const o = ramp(t, s0, s0 + 0.25) * (1 - ramp(t, WE(97, "glow", 3) + 0.5, WE(97, "glow", 3) + 0.8));
            return o > 0 ? <TextBubble key={i} x={i ? 1340 : 580} y={150} w={560} h={120} text="GLOW, TOBY, GLOW!" size={56} pop={o} col="#ff8a1f" /> : null;
          })}
        </g>
      }
    />
  );
};

export const PART7_SHOTS: [number, React.FC<{ t: number }>][] = [[T_P7, ForestPath]];

export const PART7_CUES: Cue[] = [
  c(T_P7, "whoosh-soft", 1, 0.7),
  c(T_P7 + 0.2, "tunnel-wind", 6, 0.4),
  c(W(88, "shook"), "swipe-synth", 0.8, 0.5),
  c(W(89, "crack") - 0.05, "thunder", 1.4, 0.35),
  c(W(89, "crack") + 0.35, "thud-synth", 0.8, 0.8),
  c(W(89, "crack") + 0.4, "swipe", 0.6, 0.6),
  c(L(90).start, "pop-small", 0.5, 0.5),
  c(W(92, "quicker"), "sparkle-synth", 1.2, 0.5),
  c(W(93, "first"), "ding", 1.2, 0.6),
  c(W(94, "pushed"), "thud-synth", 0.5, 0.4),
  c(W(94, "twigs"), "swipe-synth1", 0.6, 0.5),
  c(W(94, "shone"), "heavenly-shimmer", 2, 0.5),
  ...each([0, 1, 2].map((n) => W(94, "push", n)), "pop-synth", 0.5, 0.6),
  c(W(94, "aside"), "whoosh", 0.8, 0.6),
  c(W(94, "aside") + 0.3, "boing", 0.6, 0.4),
  c(W(95, "Hic"), "pop-small-synth", 0.4, 0.7),
  c(W(96, "middle"), "heavenly-shimmer1", 3, 0.6),
  c(W(97, "sides"), "sparkle-synth", 1.2, 0.6),
  c(W(97, "leaves"), "sparkle-synth", 1.2, 0.6),
  ...each([0, 1, 2, 3].map((n) => W(97, "glow", n)), "pop-small-synth1", 0.4, 0.5),
  c(L(98).start, "heavenly-shimmer2", 3, 0.8),
  c(L(98).start + 0.05, "cheer", 2.5, 0.35),
  c(W(101, "ready"), "sparkle-synth", 1.5, 0.6),
  c(W(103, "rolled"), "whoosh", 1, 0.6),
  c(W(103, "lantern"), "heavenly-shimmer", 2.5, 0.5),
];
