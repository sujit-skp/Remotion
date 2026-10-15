import React from "react";
import { Flicker, Hedgehog, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, SoftGlow, Twinkle, at, camAt } from "../kit";
import { P, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, talk } from "../timing";
import { Clouds, ForestTree, GardenDecor, Hills, LeafLitter, Sky } from "../world";

// Part 5 (~6:47 – 7:53): the little wooden bridge. Hiccup's foot is stuck under a loose plank; Flicker lights the bridge;
// Toby pushes (creak… creak… pop!); Hiccup is free and hugs him; a tiny golden sparkle that only Flicker sees.
// Side view: the stream runs in a channel between two banks and the bridge arches over it.

export const T_B5 = L(59).start - 0.15;
export const PART5_END = S(5).start;

const BANK_Y = 960; // top of both banks
const BRIDGE_X0 = 660;
const BRIDGE_X1 = 1340;
const PEAK = 55; // how high the bridge arches
// the bridge deck height at x (the bank top beyond its ends)
const deckY = (x: number) => (x < BRIDGE_X0 || x > BRIDGE_X1 ? BANK_Y : BANK_Y - PEAK * (1 - ((x - 1000) / 340) ** 2));
const HICCUP_X = 1140;
const PLANK_X = 1062; // the loose plank pinning Hiccup's foot (between Toby and Hiccup)
const PUSH_X = 930; // where Toby stands to push it (his right edge ≈ 1010, clear of Hiccup from 1077)
const NIGHT_GRASS = "#3fae8f";

const Reeds: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-18, -6, 6, 18].map((dx, i) => {
      const h = 90 + (i % 2) * 26;
      const sw = Math.sin(t * 1.5 + i + x) * 5;
      return (
        <g key={i}>
          <path d={`M ${dx} 0 Q ${dx + sw / 2} ${-h / 2} ${dx + sw} ${-h}`} fill="none" stroke="#3f9a4a" strokeWidth={4} strokeLinecap="round" />
          {i % 2 === 0 && <rect x={dx + sw - 6} y={-h - 4} width={12} height={30} rx={6} fill="#8a5a3c" {...ol("#8a5a3c", 1.6)} />}
        </g>
      );
    })}
  </g>
);

const LilyPad: React.FC<{ x: number; y: number; s?: number; flower?: boolean }> = ({ x, y, s = 1, flower }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 30 -4 A 32 12 0 1 1 30 4 Z" fill="#5fc85a" {...ol("#5fc85a", 1.6)} />
    {flower && [0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx={0} cy={-8} rx={5} ry={10} fill="#ff8ac6" {...ol("#ff8ac6", 1.2)} transform={`rotate(${a} 0 -2)`} />)}
    {flower && <circle cx={0} cy={-3} r={4} fill="#ffd23f" />}
  </g>
);

const BridgeScene: React.FC<{ t: number }> = ({ t }) => {
  // ---- timings
  const arrive = W(59, "bridge") + 0.4;
  const pushes = [W(63, "pushed", 1), W(63, "pushed", 2), W(63, "pushed", 3)];
  const creaks = [W(63, "creak", 0), W(63, "creak", 1)];
  const popT = W(63, "pop");
  const freeT = W(63, "free");
  const hug = L(64).start + 0.4;
  const spark = W(65, "sparkle");
  const tooT = W(68, "too");

  // ---- Toby: rolls in on the left bank, onto the bridge, then up to the plank
  const tx = track(t, [
    [T_B5, -120],
    [arrive, 460],
    [L(61).start + 0.6, 460],
    [L(62).start + 0.4, 860],
    [W(63, "pushed", 0) - 0.4, 860],
    [W(63, "pushed", 0) + 0.3, PUSH_X],
  ]);
  const rolling = (t > T_B5 && t < arrive) || (t > L(61).start + 0.6 && t < L(62).start + 0.4);
  const spin = rolling ? (tx / 95) * (180 / Math.PI) : 0;
  const pushing = t > W(63, "pushed", 0) && t < popT + 0.3;
  const shove = Math.max(...pushes.map((p) => bump(t, p - 0.1, p + 0.45)));
  const lean = pushing ? 6 + shove * 8 : 0;
  const tTalk = talk("TOBY", t);
  const tMood =
    t > L(67).start ? (tTalk > 0 ? "smile" : "think")
    : t > spark - 0.1 && t < L(66).start ? "happy"
    : t > hug ? "laugh"
    : pushing ? (shove > 0.3 ? "sleep" : "think")
    : tTalk > 0 ? "smile"
    : t > L(60).start ? "wow"
    : "smile";
  const tLook: [number, number] = t > L(67).start ? [Math.sin((t - L(67).start) * 3) * 0.9, -0.2] : t > L(60).start ? [0.8, -0.1] : [0.6, 0];
  const ty = deckY(tx);

  // ---- the loose plank: tilts with each creak, flips off on "pop!"
  const tilt = 14 + ramp(t, creaks[0], creaks[0] + 0.4) * 10 + ramp(t, creaks[1], creaks[1] + 0.4) * 10;
  const flip = ramp(t, popT, popT + 0.6);
  const plankA = t < popT ? -tilt : mix(-tilt, -200, ease(flip));
  const plankX = PLANK_X + flip * 150;
  const plankY = deckY(PLANK_X) - 8 - Math.sin(flip * Math.PI) * 120 + flip * 70;

  // ---- Hiccup: stuck, then free, then hugs Toby
  const free = t > freeT;
  const hx = track(t, [
    [freeT + 0.3, HICCUP_X],
    [hug, PUSH_X + 98],
  ]);
  const hic = Math.max(bump(t, W(60, "Hic") - 0.05, W(60, "Hic") + 0.5), bump(t, W(64, "Hic") - 0.05, W(64, "Hic") + 0.5), t < freeT ? bump(t % 3.1, 0.2, 0.55) * 0.6 : 0);
  const hTalk = talk("HICCUP", t);
  const hHop = bump(t, freeT, freeT + 0.5) * 50 + bump(t, W(64, "free"), W(64, "free") + 0.45) * 40;

  // ---- Flicker: flies down to light the bridge
  const fl = ease(ramp(t, L(63).start - 0.2, L(63).start + 1.4));
  // Flicker hovers to Toby's right, above Hiccup, never over Toby's face
  const fx = mix(tx - 95, PUSH_X + 160, fl) + (t > L(66).start && t < L(66).end ? Math.sin(t * 12) * 6 : 0);
  const fy = mix(ty - 150, 740, fl) + Math.sin(t * 6) * 8; // beside Toby until he flies to light the bridge
  const lit = fl;

  const hiccup = at(hx, deckY(hx) + (free ? 0 : 8) - hHop, <Hedgehog t={t} s={0.75} face={-1} mood={free ? (hTalk > 0 ? "smile" : "laugh") : "scared"} talk={hTalk} hic={hic} />);
  const cam = camAt(t, [
    [T_B5, 760, 720, 1.0],
    [arrive, 900, 760, 1.05],
    [L(60).start, 900, 760, 1.05],
    [L(60).start + 0.6, 1130, 850, 1.7], // left edge ≈ 565: Toby waiting at x 460 stays out
    [L(60).end, 1130, 850, 1.7],
    [L(61).start + 0.5, 960, 840, 1.3],
    [L(62).start, 960, 840, 1.3],
    [L(62).start + 0.5, 980, 860, 1.5],
    [L(62).end, 980, 860, 1.5],
    [L(63).start + 0.6, 1010, 840, 1.45],
    [popT - 0.2, 1030, 860, 1.6],
    [freeT + 0.6, 1030, 860, 1.6],
    [hug, 1020, 860, 1.75],
    [L(64).end, 1020, 860, 1.75],
    [spark - 0.3, 1000, 870, 2.0],
    [L(66).start, 1000, 870, 2.0],
    [L(66).start + 0.4, 1020, 840, 1.7],
    [L(67).end, 1020, 840, 1.7],
    [L(68).end, 1000, 760, 1.15],
  ]);

  // the bridge planks along the arch
  const planks = Array.from({ length: 13 }, (_, i) => BRIDGE_X0 + 30 + i * ((BRIDGE_X1 - BRIDGE_X0 - 60) / 12)).filter((x) => Math.abs(x - PLANK_X) > 20);

  return (
    <Shot
      cam={cam}
      bgPar={0.45}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={1640} sunY={160} />
          <Clouds sky="night" t={t} list={[[360, 140, 0.8], [1100, 110, 0.6]]} />
          <Hills sky="night" horizon={620} />
          {[[100, 700, 0.6, "#ff9a3a"], [330, 690, 0.5, "#ffcb2b"], [1500, 690, 0.55, "#ff6f4a"], [1760, 700, 0.6, "#ffb02e"], [2000, 690, 0.5, "#ff9a3a"]].map(([x, y, s, col], i) => (
            <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={col as string} trunk="#6a4aa8" />
          ))}
        </g>
      }
      world={
        <g>
          {/* far meadow, then the water channel between the two banks */}
          <rect x={-600} y={760} width={3200} height={700} fill={NIGHT_GRASS} />
          <path d="M 620 960 Q 640 1010 700 1030 L 1300 1030 Q 1360 1010 1380 960 L 1380 1500 L 620 1500 Z" fill={P.water} {...ol(P.water)} />
          {Array.from({ length: 8 }, (_, i) => {
            const wx = 700 + ((i * 97 + t * 50) % 600);
            return <path key={i} d={`M ${wx} ${1050 + (i % 3) * 18} q 16 -6 32 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.7} />;
          })}
          <LilyPad x={760} y={1062} s={1} flower />
          <LilyPad x={1240} y={1072} s={0.8} />
          {/* the banks */}
          <path d={`M -600 ${BANK_Y} L 640 ${BANK_Y} Q 680 1000 700 1500 L -600 1500 Z`} fill="#4fbf8a" {...ol("#4fbf8a")} />
          <path d={`M 2600 ${BANK_Y} L 1360 ${BANK_Y} Q 1320 1000 1300 1500 L 2600 1500 Z`} fill="#4fbf8a" {...ol("#4fbf8a")} />
          <GardenDecor t={t} fenceY={770} night bushes={[140, 420, 1560, 1840]} />
          <GardenDecor t={t} fenceY={BANK_Y} flowers={[[150, 1060], [380, 1068], [1520, 1066], [1800, 1062], [2050, 1068]]} />
          <Reeds x={600} y={BANK_Y + 6} s={1} t={t} />
          <Reeds x={1410} y={BANK_Y + 6} s={0.9} t={t} />
          <LeafLitter y0={980} y1={1070} n={10} seed={11} />
          {/* the far railing */}
          <path d={`M ${BRIDGE_X0} ${BANK_Y - 70} Q 1000 ${BANK_Y - 70 - PEAK * 2} ${BRIDGE_X1} ${BANK_Y - 70}`} fill="none" stroke={P.wood} strokeWidth={9} strokeLinecap="round" />
          {[BRIDGE_X0 + 10, 830, 1000, 1170, BRIDGE_X1 - 10].map((x) => (
            <path key={x} d={`M ${x} ${deckY(x)} L ${x} ${deckY(x) - 74}`} stroke={P.woodDark} strokeWidth={10} strokeLinecap="round" />
          ))}
          {/* the deck and its planks */}
          <path d={`M ${BRIDGE_X0 - 20} ${BANK_Y + 4} Q 1000 ${BANK_Y - PEAK * 2 + 4} ${BRIDGE_X1 + 20} ${BANK_Y + 4}`} fill="none" stroke={P.woodDark} strokeWidth={16} />
          {planks.map((x, i) => (
            <rect key={x} x={x - 26} y={deckY(x) - 10} width={52} height={20} rx={4} fill={i % 2 ? P.wood : "#d9a066"} {...ol(P.wood)} transform={`rotate(${((x - 1000) / 340) * 18} ${x} ${deckY(x)})`} />
          ))}
          {/* Flicker's light on the bridge */}
          {lit > 0 && <SoftGlow id="b5light" x={fx} y={fy + 60} r={300} o={0.55 * lit} col={P.flyBulb} />}
          {/* Hiccup (his foot is under the plank until it pops); drawn in front of Toby once he hugs him */}
          {t < hug - 0.2 && hiccup}
          {/* the loose plank */}
          <g transform={`translate(${plankX} ${plankY}) rotate(${plankA})`}>
            <rect x={-30} y={-10} width={60} height={20} rx={4} fill="#d9a066" {...ol(P.wood)} />
            <path d="M -22 -2 L 20 -2" stroke={P.woodDark} strokeWidth={2} />
          </g>
          {/* Toby */}
          {at(tx, ty, <g transform={`rotate(${rolling ? spin : lean} 0 ${rolling ? -80 : 0})`}><Toby t={t} s={1.0} mood={tMood} talk={tTalk} look={tLook} squash={pushing ? shove * 0.25 : 0} /></g>)}
          {t >= hug - 0.2 && hiccup}
          {pushing && shove > 0.3 && [0, 1].map((k) => <path key={k} d={`M ${tx - 100} ${ty - 120 + k * 40} l -26 0`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={shove} />)}
          <Burst t={t} at={popT} x={PLANK_X} y={deckY(PLANK_X) - 30} r={90} n={8} dur={0.8} col="#ffd27a" />
          {/* hearts when Hiccup hugs Toby */}
          {t > hug && t < L(64).end + 0.5 &&
            [0, 1, 2].map((k) => {
              const u = ((t - hug) * 0.6 + k / 3) % 1;
              return <path key={k} d="M 0 6 C -14 -6 -8 -18 0 -10 C 8 -18 14 -6 0 6 Z" fill="#ff5c9a" {...ol("#ff5c9a", 1.4)} transform={`translate(${PUSH_X + 40 + (k - 1) * 40} ${deckY(PUSH_X) - 200 - u * 90}) scale(${1.4 - u * 0.4})`} opacity={1 - u} />;
            })}
          {/* the tiny golden sparkle on Toby's skin, only for a moment */}
          {[spark, tooT].map((at0, k) => {
            const u = ramp(t, at0, at0 + (k ? 0.8 : 1.4));
            if (u <= 0 || u >= 1) return null;
            const o = Math.sin(u * Math.PI);
            return (
              <g key={k}>
                <SoftGlow id={`sp${k}`} x={tx + 44} y={ty - 26} r={46} o={o} col={P.glow} />
                <Twinkle x={tx + 44} y={ty - 26} r={(k ? 16 : 24) * o} o={o} rot={u * 120} col="#fff3a0" />
                {!k && <Twinkle x={tx - 36} y={ty - 52} r={10 * o} o={o} rot={-u * 120} col="#fff3a0" />}
              </g>
            );
          })}
          {/* Flicker */}
          {at(fx, fy, <Flicker t={t} s={0.6} face={fx < tx ? 1 : -1} talk={talk("FLICKER", t)} mood={t > spark && t < L(67).start ? "wow" : "happy"} />)}
        </g>
      }
    />
  );
};

export const PART5_SHOTS: [number, React.FC<{ t: number }>][] = [[T_B5, BridgeScene]];

export const PART5_CUES: Cue[] = [
  c(T_B5, "whoosh-soft", 1, 0.6),
  c(T_B5 + 0.3, "crickets", 6, 0.3),
  c(W(59, "bridge"), "pop-small", 0.5, 0.5),
  c(L(60).start + 0.1, "pop", 0.6, 0.5),
  c(W(60, "Hic"), "pop-small-synth", 0.4, 0.7),
  c(W(61, "stuck"), "creak", 1.2, 0.5),
  c(L(62).end - 0.2, "sparkle-synth", 1.2, 0.4),
  c(L(63).start, "whoosh-soft", 1, 0.5),
  c(L(63).start + 1.3, "heavenly-shimmer", 2.5, 0.4),
  ...each([1, 2, 3].map((n) => W(63, "pushed", n)), "thud-synth", 0.5, 0.5),
  c(W(63, "creak", 0), "creak", 1, 0.8),
  c(W(63, "creak", 1), "creak1", 1, 0.8),
  c(W(63, "pop"), "pop", 0.8, 1),
  c(W(63, "pop") + 0.1, "boing", 0.6, 0.5),
  c(W(63, "free"), "ding", 1.2, 0.6),
  c(L(64).start + 0.4, "pop-small", 0.5, 0.6),
  c(W(64, "Hic"), "pop-small-synth1", 0.4, 0.7),
  c(W(65, "sparkle"), "sparkle-synth", 1.5, 0.8),
  c(W(65, "sparkle") + 0.05, "ding-synth", 1.2, 0.5),
  c(L(66).start, "pop-small", 0.5, 0.5),
  c(W(68, "too"), "sparkle-synth", 1.2, 0.5),
];
