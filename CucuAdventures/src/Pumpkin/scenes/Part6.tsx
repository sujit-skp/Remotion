import React from "react";
import { Flicker, Goldie, Kid, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, SoftGlow, TextBubble, at, camAt } from "../kit";
import { P, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, talk } from "../timing";
import { BigBell, Bubble, Clouds, ForestTree, GardenDecor, Hills, House, LeafLitter, Sky, Windmill } from "../world";

// Part 6 (7:53 – 10:00): The Secret of Windmill Hill — one continuous night scene on the hilltop.
// The upside-down bell (propped on a rock, Goldie peeking out of the gap) · her flashback · "Push, push, push!" ·
// the rope from the bell's handle to the windmill's wheel · nudge, creak, whoosh, the blades spin, the bell tips over, ding! ·
// Goldie is free but dim · the dark village far below · "a kind and brave heart" · "you just haven't found out how… yet".

export const T_W6 = S(5).start;
export const PART6_END = S(6).start;

const GY = 905; // hilltop ground line
const BELL: [number, number] = [820, GY];
const BELL_S = 0.9;
const RIM = 130 * BELL_S; // half-width of the bell's mouth
const PIVOT: [number, number] = [BELL[0] + RIM, GY]; // the bell rests on its right rim and tips over it
const WM: [number, number] = [1640, GY]; // tower x ≈ 1547–1733, blades sweep x ≈ 1385–1895, top y ≈ 322
const WM_S = 0.85;
const WHEEL: [number, number] = [WM[0] + 96 * WM_S, WM[1] - 130 * WM_S];
const TOBY_END = 1280; // where Toby talks with Goldie at the end (clear of the fallen bell, which ends at x ≈ 1170)
const GOLDIE_END: [number, number] = [1040, 640];
const FB: [number, number] = [520, 500]; // picture bubbles (left of the bell, above Toby and Flicker)

// a point of the bell (relative to its origin) after tipping by `deg` about the right rim
const bellPt = (dx: number, dy: number, deg: number): [number, number] => {
  const a = (deg * Math.PI) / 180;
  const rx = dx - RIM;
  return [PIVOT[0] + rx * Math.cos(a) - dy * Math.sin(a), PIVOT[1] + rx * Math.sin(a) + dy * Math.cos(a)];
};

const Hilltop: React.FC<{ t: number }> = ({ t }) => {
  // ---- timings
  const arrive = L(70).start + 1.2;
  const pushes = [0, 1, 2, 3].map((n) => W(75, "Push", n));
  const ropeA = W(78, "rope");
  const ropeB = W(78, "wheel");
  const rollGo = W(80, "rolled");
  const nudge = W(80, "nudge");
  const creaks = [W(80, "creak", 0), W(80, "creak", 1)];
  const whoosh = W(80, "whoosh");
  const pulled = W(80, "pulled");
  const tipped = W(80, "tipped");
  const dingT = W(80, "ding");
  const bounced = W(80, "bounced");
  const back = L(81).start;

  // ---- the windmill: still until the gust, then spins faster and faster
  const dt = Math.max(0, t - whoosh);
  const spin = (t < whoosh ? creaks.reduce((s, k) => s + bump(t, k, k + 0.5) * 8, 0) : 0) + 170 * (dt - 0.6 * (1 - Math.exp(-dt / 0.6)));

  // ---- the bell: propped up 6° on a rock, then tipped over its right rim by the rope
  const tip = 6 + ease(ramp(t, tipped - 0.4, dingT)) * 104;
  const handle = bellPt(0, -238 * BELL_S, tip);
  const slack = mix(60, 4, ramp(t, pulled - 0.3, pulled + 0.5));
  const landed = t > dingT;

  // ---- Goldie: peeks out of the gap, bounces out on "ding", floats up, dim
  const gap: [number, number] = [BELL[0] - RIM + 40, GY - 4];
  const out = ease(ramp(t, bounced - 0.2, bounced + 1.0));
  const gx = mix(gap[0], GOLDIE_END[0], out);
  const gy = mix(gap[1], GOLDIE_END[1], out) - Math.sin(out * Math.PI) * 120;
  const gs = mix(0.24, 0.5, out);
  const gTalk = talk("GOLDIE", t);
  const gMood = t > L(87).start ? "smile" : t > L(85).start && t < L(85).end ? "smile" : t > L(81).start && t < L(81).end + 0.3 ? "happy" : gTalk > 0 || t < L(81).start ? "sad" : "smile";

  // ---- Toby
  const tx = track(t, [
    [T_W6, -160],
    [arrive, 540],
    [pushes[0] - 0.5, 540],
    [pushes[0], 612],
    [L(76).start + 0.4, 612],
    [L(76).end, 540],
    [rollGo, 540],
    [nudge - 0.2, 1840],
    [back + 0.2, 1840],
    [L(82).start + 1.0, TOBY_END],
  ]);
  const rolling = (t > T_W6 && t < arrive) || (t > rollGo && t < nudge - 0.2) || (t > back + 0.2 && t < L(82).start + 1.0);
  const spinT = rolling ? (tx / 95) * (180 / Math.PI) : 0;
  const shove = Math.max(...pushes.map((p) => bump(t, p - 0.05, p + 0.4)));
  const pushing = t > pushes[0] - 0.1 && t < L(76).end;
  const nudging = bump(t, nudge - 0.1, nudge + 0.4);
  const tTalk = talk("TOBY", t);
  const tMood =
    t > L(86).start ? (tTalk > 0 ? "wow" : "think")
    : t > L(85).start ? "wow"
    : t > L(82).start ? "sad"
    : t > whoosh ? "happy"
    : t > L(79).start ? (tTalk > 0 ? "smile" : "happy")
    : t > L(78).start ? "think"
    : t > L(76).start ? "sad"
    : pushing ? (shove > 0.3 ? "sleep" : "think")
    : tTalk > 0 ? "smile"
    : t > L(72).start ? "wow"
    : "smile";
  const ropeU = ramp(t, ropeA, ropeB + 0.3);
  const tLook: [number, number] =
    t > L(83).start ? [-0.8, -0.6]
    : t > whoosh ? [-0.3, -1]
    : t > L(78).start && t < L(79).start ? [mix(0.4, 1, ropeU), mix(0.2, -0.6, ropeU)]
    : t > L(72).start ? [0.8, 0.3]
    : [0.6, 0];
  const ty = GY;

  // ---- Flicker: beside Toby, then near Goldie at the end
  const fx = t < back ? tx - 90 : mix(tx - 90, 1170, ramp(t, back, L(82).start + 1.2));
  const fy = (t < back ? GY - 170 : mix(GY - 170, 700, ramp(t, back, L(82).start + 1.2))) + Math.sin(t * 6) * 8;

  // ---- picture bubbles
  const fbOn = ramp(t, L(74).start - 0.1, L(74).start + 0.3) * (1 - ramp(t, L(74).end + 0.1, L(74).end + 0.4));
  const vilOn = ramp(t, W(82, "far") - 0.1, W(82, "far") + 0.3) * (1 - ramp(t, L(82).end + 0.2, L(82).end + 0.5));

  // The windmill (blades x 1385–1895, top y 322) is always fully in frame or fully out; Toby never slides through an edge.
  const cam = camAt(t, [
    [T_W6, 960, 600, 1.0],
    [arrive, 960, 620, 1.0],
    [L(71).start, 960, 620, 1.0],
    [L(71).start + 0.5, 760, 800, 1.55],
    [L(73).end, 760, 800, 1.55],
    [L(74).start + 0.4, 640, 680, 1.3],
    [L(74).end, 640, 680, 1.3],
    [L(75).start + 0.4, 720, 780, 1.45],
    [L(77).end, 720, 780, 1.45],
    [ropeA - 0.2, 720, 780, 1.45],
    [ropeA + 0.6, 1150, 700, 1.2],
    [L(79).end, 1150, 700, 1.2],
    [rollGo + 0.3, 1200, 690, 1.15],
    [L(82).start, 1200, 690, 1.15],
    [L(82).start + 0.5, 960, 620, 1.0],
    [L(82).end, 960, 620, 1.0],
    [L(83).start + 0.4, 1180, 720, 1.3],
    [L(87).end, 1180, 720, 1.3],
  ]);

  return (
    <Shot
      cam={cam}
      bgPar={0.5}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={260} sunY={170} />
          <Clouds sky="night" t={t} list={[[700, 120, 0.7], [1500, 180, 0.6]]} />
          <Hills sky="night" horizon={720} />
          {[[140, 760, 0.45, "#7a52c8"], [380, 770, 0.4, "#8a5ad8"], [1880, 765, 0.45, "#6a48b8"], [2100, 770, 0.4, "#7a52c8"]].map(([x, y, s, col], i) => (
            <ForestTree key={i} x={x as number} y={y as number} s={s as number} col={col as string} trunk="#4a3488" />
          ))}
        </g>
      }
      world={
        <g>
          {/* the hilltop */}
          <path d={`M -700 ${GY + 40} Q 200 ${GY - 70} 1000 ${GY - 30} Q 1800 ${GY - 70} 2700 ${GY + 40} L 2700 1600 L -700 1600 Z`} fill="#3fae8f" {...ol("#3fae8f")} />
          <GardenDecor t={t} fenceY={GY - 40} night bushes={[60, 330, 1900, 2150]} flowers={[[150, 1066], [460, 1060], [1080, 1066], [1880, 1062], [2080, 1066]]} />
          <LeafLitter y0={GY + 20} y1={1070} n={14} seed={13} />
          <Windmill x={WM[0]} y={WM[1]} s={WM_S} spin={spin} />
          {/* gust lines on the whoosh */}
          {t > whoosh - 0.2 && t < whoosh + 2.5 &&
            [0, 1, 2, 3].map((i) => {
              const u = ramp(t, whoosh - 0.2 + i * 0.15, whoosh + 1.4 + i * 0.15);
              return u > 0 && u < 1 ? <path key={i} d={`M ${200 + u * 1500} ${520 + i * 70} q 80 -26 160 0 t 160 0`} fill="none" stroke="#ffffff" strokeWidth={6} strokeLinecap="round" opacity={Math.sin(u * Math.PI) * 0.8} /> : null;
            })}
          {/* the rope from the bell's handle to the wheel; a glow runs along it while Toby works it out */}
          <path d={`M ${handle[0]} ${handle[1]} Q ${(handle[0] + WHEEL[0]) / 2} ${(handle[1] + WHEEL[1]) / 2 + slack} ${WHEEL[0]} ${WHEEL[1]}`} fill="none" stroke={P.rope} strokeWidth={7} strokeDasharray="12 4" strokeLinecap="round" />
          {ropeU > 0 && ropeU < 1 && (
            <SoftGlow id="ropeglow" x={mix(handle[0], WHEEL[0], ropeU)} y={mix(handle[1], WHEEL[1], ropeU) + Math.sin(ropeU * Math.PI) * slack * 0.5} r={60} o={1} />
          )}
          {/* the rock propping the bell's left rim */}
          {!landed && <path d={`M ${BELL[0] - RIM - 6} ${GY + 2} Q ${BELL[0] - RIM + 4} ${GY - 34} ${BELL[0] - RIM + 30} ${GY + 2} Z`} fill="#a9a3c9" {...ol("#a9a3c9", 2)} />}
          {/* Goldie peeking out of the gap (behind the bell until she bounces out) */}
          {t < bounced - 0.2 && at(gap[0], gap[1], <Goldie t={t} s={0.24} bright={0.15} mood={gMood} talk={gTalk} look={[-0.6, 0]} />)}
          {/* the bell */}
          <g transform={`translate(${PIVOT[0]} ${PIVOT[1]}) rotate(${tip}) translate(${-PIVOT[0]} ${-PIVOT[1]})`}>
            <BigBell x={BELL[0]} y={BELL[1]} s={BELL_S} light={landed ? 0 : 1} t={t} />
          </g>
          {landed && <Burst t={t} at={dingT} x={PIVOT[0] + 100} y={GY - 40} r={150} n={10} dur={1.0} col="#ffe25a" />}
          {/* Toby */}
          {at(tx, ty, <g transform={`rotate(${rolling ? spinT : pushing ? 6 + shove * 8 : nudging * 10} 0 ${rolling ? -80 : 0})`}><Toby t={t} s={1.0} mood={tMood} talk={tTalk} look={tLook} squash={pushing ? shove * 0.25 : 0} /></g>)}
          {/* a little golden heart above Toby on "a kind and brave heart" */}
          {(() => {
            const u = ramp(t, W(85, "heart") - 0.3, W(85, "heart") + 1.6);
            if (u <= 0 || u >= 1) return null;
            const o = Math.sin(u * Math.PI);
            return (
              <g opacity={o} transform={`translate(${tx} ${ty - 230 - u * 30}) scale(${1.6 + o * 0.3})`}>
                <SoftGlow id="heartglow" x={0} y={0} r={40} o={0.8} />
                <path d="M 0 10 C -20 -6 -12 -24 0 -12 C 12 -24 20 -6 0 10 Z" fill={P.star} {...ol(P.star, 1.6)} />
              </g>
            );
          })()}
          {/* Goldie out and floating */}
          {t >= bounced - 0.2 && at(gx, gy, <Goldie t={t} s={gs} bright={0.18} mood={gMood} talk={gTalk} look={[0.8, 0.3]} />)}
          {/* Flicker */}
          {at(fx, fy, <Flicker t={t} s={0.6} face={fx < tx ? 1 : -1} talk={talk("FLICKER", t)} mood={t > L(77).start && t < L(78).start ? "sad" : "happy"} />)}

          {/* Goldie's flashback: knocked out of the sky, the old bell falls on top of her (full colour) */}
          {fbOn > 0 && (
            <g transform={`translate(${FB[0]} ${FB[1]}) scale(${fbOn}) translate(${-FB[0]} ${-FB[1]})`}>
              <Bubble x={FB[0]} y={FB[1]} w={440} h={260} tail={[gap[0] - 20, GY - 60]}>
                <Flashback t={t} />
              </Bubble>
            </g>
          )}
          {/* the dark village far below: the children taking off their costumes (full colour) */}
          {vilOn > 0 && (
            <g transform={`translate(${FB[0]} ${FB[1]}) scale(${vilOn}) translate(${-FB[0]} ${-FB[1]})`}>
              <Bubble x={FB[0]} y={FB[1]} w={440} h={260}>
                <rect x={FB[0] - 220} y={FB[1] - 130} width={440} height={260} fill="#4a3aa8" />
                {[[0.25, 0.4], [0.6, 0.3], [0.85, 0.5]].map(([u, v], i) => <circle key={i} cx={FB[0] - 220 + u * 440} cy={FB[1] - 130 + v * 60} r={2.5} fill="#fff7c8" />)}
                <House x={FB[0] - 140} y={FB[1] + 20} s={0.38} wall={P.wallB} roof={P.roofB} lit={0} />
                <House x={FB[0] + 150} y={FB[1] + 15} s={0.34} wall={P.wallC} roof={P.roofC} lit={0} />
                <rect x={FB[0] - 220} y={FB[1] + 20} width={440} height={110} fill="#3fae8f" />
                {at(FB[0] - 70, FB[1] + 110, <Kid t={t} s={0.48} c="witch" mood="sad" noHat seed={1} armR={-60} />)}
                {at(FB[0] + 10, FB[1] + 110, <Kid t={t} s={0.48} c="pirate" mood="sad" noHat seed={3} />)}
                {at(FB[0] + 90, FB[1] + 110, <Kid t={t} s={0.48} c="hero" mood="sad" seed={2} />)}
                {/* hats taken off, on the grass */}
                <path d={`M ${FB[0] - 150} ${FB[1] + 108} L ${FB[0] - 122} ${FB[1] + 60} L ${FB[0] - 96} ${FB[1] + 108} Z`} fill="#6d3cd0" {...ol("#6d3cd0", 1.6)} />
                <path d={`M ${FB[0] + 130} ${FB[1] + 108} Q ${FB[0] + 150} ${FB[1] + 86} ${FB[0] + 172} ${FB[1] + 108} Z`} fill="#2c2a4a" {...ol("#2c2a4a", 1.6)} />
              </Bubble>
            </g>
          )}
        </g>
      }
      screen={
        <g>
          {/* join in: PUSH! PUSH! PUSH! */}
          {pushes.map((p, i) => {
            const o = ramp(t, p, p + 0.25) * (1 - ramp(t, L(76).start, L(76).start + 0.3));
            return o > 0 ? <TextBubble key={i} x={560 + i * 270} y={150} w={230} h={110} text="PUSH!" size={64} pop={o} col={["#ff8a1f", "#8f4fe0", "#3ec98a", "#ff5c9a"][i]} /> : null;
          })}
        </g>
      }
    />
  );
};

// The flashback inside the bubble (coordinates around FB)
const Flashback: React.FC<{ t: number }> = ({ t }) => {
  const knocked = W(74, "knocked");
  const landedT = W(74, "landed");
  const fell = W(74, "fell");
  const x0 = FB[0] - 220;
  const y0 = FB[1] - 130;
  const fallU = ease(ramp(t, knocked, landedT));
  const sx = mix(x0 + 90, x0 + 170, fallU) + (t < knocked ? Math.sin(t * 3) * 6 : 0);
  const sy = mix(y0 + 60, y0 + 215, fallU);
  const bellU = ease(ramp(t, fell - 0.2, fell + 0.5));
  const bx = x0 + 170;
  const by = mix(y0 + 70, y0 + 228, bellU);
  return (
    <g>
      <rect x={x0} y={y0} width={440} height={260} fill="#5b3fb8" />
      {[[0.15, 0.2], [0.5, 0.12], [0.8, 0.25], [0.35, 0.35]].map(([u, v], i) => <circle key={i} cx={x0 + u * 440} cy={y0 + v * 260} r={3} fill="#fff7c8" />)}
      <path d={`M ${x0} ${y0 + 230} Q ${x0 + 220} ${y0 + 195} ${x0 + 440} ${y0 + 225} L ${x0 + 440} ${y0 + 260} L ${x0} ${y0 + 260} Z`} fill="#3fae8f" />
      {at(x0 + 330, y0 + 228, <Windmill x={0} y={0} s={0.24} spin={t * 30} cob={false} />)}
      {/* the gust */}
      {t > knocked - 0.6 && t < landedT + 0.5 &&
        [0, 1, 2].map((i) => <path key={i} d={`M ${x0 + 20} ${y0 + 50 + i * 26} q 40 -14 80 0 t 80 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} strokeDasharray="26 14" strokeDashoffset={-t * 160} />)}
      {/* Goldie tumbling down */}
      {at(sx, sy, <g transform={`rotate(${fallU * 540})`}><Goldie t={t} s={0.2} bright={0.9} mood={t > knocked ? "wow" : "smile"} /></g>)}
      {/* the old bell drops onto her */}
      {t > fell - 0.4 && at(bx, by, <g transform="scale(0.2)"><BigBell x={0} y={0} s={1} light={bellU >= 1 ? 1 : 0} t={t} /></g>)}
      {bellU >= 1 && <Burst t={t} at={fell + 0.5} x={bx} y={by - 20} r={50} n={6} dur={0.7} col="#ffffff" />}
    </g>
  );
};

export const PART6_SHOTS: [number, React.FC<{ t: number }>][] = [[T_W6, Hilltop]];

export const PART6_CUES: Cue[] = [
  c(T_W6, "whoosh-soft", 1, 0.7),
  c(T_W6 + 0.3, "tunnel-wind", 5, 0.25),
  c(W(69, "bell"), "ding-synth", 1.2, 0.5),
  c(W(70, "creaking"), "creak", 1.2, 0.6),
  c(W(70, "golden"), "heavenly-shimmer", 2.5, 0.5),
  c(L(71).start, "pop-small", 0.5, 0.5),
  c(L(72).start + 0.2, "sparkle-synth", 1.5, 0.5),
  c(W(74, "knocked"), "whoosh", 0.8, 0.6),
  c(W(74, "fell") + 0.45, "gong", 2, 0.5),
  ...each([0, 1, 2, 3].map((n) => W(75, "Push", n)), "pop-synth", 0.5, 0.6),
  ...each([1, 2, 3].map((n) => W(75, "Push", n) + 0.05), "thud-synth", 0.4, 0.4),
  c(W(76, "wobble"), "crickets", 2.5, 0.4),
  c(W(78, "rope"), "swipe-synth", 0.8, 0.5),
  c(W(79, "Maybe"), "ding", 1.2, 0.6),
  c(W(80, "rolled"), "whoosh-soft", 1, 0.5),
  c(W(80, "nudge"), "thud-synth", 0.5, 0.5),
  c(W(80, "creak", 0), "creak", 1, 0.8),
  c(W(80, "creak", 1), "creak1", 1, 0.8),
  c(W(80, "whoosh") - 0.2, "tunnel-wind", 4, 0.6),
  c(W(80, "whoosh"), "whoosh", 1, 0.8),
  c(W(80, "pulled"), "swipe", 0.6, 0.6),
  c(W(80, "ding") - 0.05, "dingdong", 3, 1),
  c(W(80, "bounced"), "boing", 0.7, 0.6),
  c(W(80, "star"), "sparkle-synth", 1.5, 0.7),
  c(L(82).start, "power-down-synth2", 1.2, 0.3),
  c(W(85, "heart"), "heavenly-shimmer1", 2.5, 0.6),
  c(W(87, "yet"), "sparkle-synth", 1.5, 0.5),
];
