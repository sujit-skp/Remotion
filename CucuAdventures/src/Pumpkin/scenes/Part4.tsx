import React from "react";
import { Flicker, Goldie, Tickles, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, FallingLeaves, Shot, at, camAt } from "../kit";
import { P, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, WE, talk } from "../timing";
import { Bubble, Clouds, ForestTree, GardenDecor, Ground, Hills, LeafLitter, Sky, Windmill } from "../world";

// Part 4 (5:23 – ~6:52): The Forest of Ticklish Trees — one continuous scene with camera moves.
// Toby rolls along the forest path · a twig brushes him, EEEK · Tickles wakes and giggles · the leaf shower and A-CHOO ·
// plop into the moss · the wind carried a tired little star to Windmill Hill · "Hurry, little ones!"

export const T_F4 = S(4).start;
export const PART4_END = L(59).start - 0.15;

const TICKLES: [number, number] = [1600, 1010]; // s 0.7: crown spans x 1397–1803, top y ≈ 499
const STOP_X = 1250; // where Toby stops on the path, beside Tickles
const MOSS_X = 980; // the moss pile he rolls back into
const GY = 1010; // ground line of the path
const TB: [number, number] = [1000, 540]; // Tickles' picture bubble (left of his crown, above Toby)

const leafCols = [P.treeLeafA, P.treeLeafB, P.treeLeafC];

// Little forest mushroom (origin at its base)
const Mushroom: React.FC<{ x: number; y: number; s?: number; cap?: string }> = ({ x, y, s = 1, cap = "#ff5f6e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -10 0 Q -12 -26 -8 -34 L 8 -34 Q 12 -26 10 0 Z" fill="#fff4e0" {...ol("#fff4e0", 2)} />
    <path d="M -34 -30 Q -32 -62 0 -64 Q 32 -62 34 -30 Q 0 -22 -34 -30 Z" fill={cap} {...ol(cap, 2)} />
    {[[-16, -46, 5], [6, -54, 4], [18, -40, 4]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#ffffff" />)}
  </g>
);

const LEAF = (col: string) => <path d="M -16 0 Q 0 -18 16 0 Q 0 18 -16 0 Z" fill={col} {...ol(col, 1.6)} />;

const Forest: React.FC<{ t: number }> = ({ t }) => {
  // ---- timings
  const rollEnd = W(46, "beneath");
  const crunches = [W(46, "crunch", 0), W(46, "crunch", 1), W(46, "crunch", 2)];
  const brush = W(50, "brushed");
  const eek = W(50, "eek");
  const giggle = W(50, "giggle");
  const shook = W(52, "shook");
  const nose = W(52, "nose");
  const head = W(52, "head");
  const between = W(52, "leaves", 1);
  const preSneeze = WE(52, "leaves", 1) + 0.1;
  const achoo = W(52, "ACHOO");
  const rolled = W(52, "rolled");
  const plop = W(52, "plop");
  const story = L(56).start;
  const hurry = W(58, "Hurry");

  // ---- Toby: rolls in, stops by Tickles, later rolls back into the moss
  const x = t < rollEnd + 0.4 ? track(t, [[T_F4, 220], [rollEnd + 0.4, STOP_X]]) : t < rolled ? STOP_X : track(t, [[rolled, STOP_X], [plop, MOSS_X]]);
  const rolling = (t > T_F4 && t < rollEnd + 0.4) || (t > rolled && t < plop);
  const spin = t < rollEnd + 0.4 ? ((x - 220) / 95) * (180 / Math.PI) : t < rolled ? (((STOP_X - 220) / 95) * 180) / Math.PI : (((STOP_X - 220) / 95) * 180) / Math.PI - ((STOP_X - x) / 95) * (180 / Math.PI);
  const jump = bump(t, eek - 0.05, eek + 0.6) * 150 + bump(t, plop - 0.05, plop + 0.35) * 30;
  const tTalk = talk("TOBY", t);
  const sneezing = t > preSneeze && t < achoo + 0.3;
  const mood =
    t > L(57).start ? "happy"
    : t > story ? "wow"
    : tTalk > 0 ? "smile"
    : t > L(54).start ? "laugh"
    : t > plop ? "wow"
    : sneezing ? (t < achoo ? "sleep" : "wow")
    : t > shook ? "think"
    : t > eek ? (t < L(51).start + 1 ? "scared" : "wow")
    : t > brush ? "wow"
    : t > L(49).start + 0.5 ? "smile"
    : t > L(47).start ? (talk("TOBY", t) > 0 || t > L(48).start ? "scared" : "think")
    : "smile";
  const look: [number, number] =
    t > hurry ? [0.8, -0.3]
    : t > L(53).start ? [0.7, -0.6]
    : t > shook ? [0.3, -1]
    : t > giggle - 0.3 ? [0.6, -1]
    : t > brush ? [0.8, 0]
    : t > L(47).start ? [-0.6, -0.4]
    : [0.5, 0];
  const squash = sneezing && t < achoo ? 0.35 : t > achoo && t < achoo + 0.25 ? -0.4 : 0;
  const ty = GY - jump;

  // ---- the three leaves that land on Toby, until the sneeze blows them away
  const spots: { at: number; dx: number; dy: number }[] = [
    { at: nose, dx: 0, dy: -82 },
    { at: head, dx: 34, dy: -195 },
    { at: between, dx: -6, dy: -232 },
  ];
  const landed = (k: number) => {
    const s0 = spots[k];
    const u = ramp(t, s0.at - 1.0, s0.at);
    return { u, gone: t > achoo };
  };

  // ---- Tickles: asleep-looking until the giggle
  const tkTalk = talk("TICKLES", t);
  const tkMood = t < giggle - 0.2 ? "sleep" : tkTalk > 0 ? (L(56).start < t && t < L(56).end ? "smile" : "laugh") : t > L(56).start - 0.2 && t < L(58).start ? "wow" : "laugh";
  const shake = t > shook - 0.1 && t < W(52, "down") + 0.6 ? 1 : t > giggle && t < L(51).end ? 0.35 : t > L(53).start && t < L(53).end ? 0.3 : 0;

  // ---- the twig that brushes Toby's side
  const twig = bump(t, brush - 0.6, eek + 0.4);
  const twigTip: [number, number] = [mix(1540, STOP_X + 90, twig) + Math.sin(t * 18) * 6 * twig, mix(900, 950, twig)];

  // ---- Flicker hovers near Toby
  const fx = t < rollEnd + 0.4 ? x + 110 : t < rolled ? STOP_X - 110 : mix(STOP_X - 110, MOSS_X + 120, ramp(t, rolled, plop + 0.4));
  const fy = 780 + Math.sin(t * 6) * 8 - (t > eek && t < eek + 0.8 ? 40 : 0);

  // ---- the picture bubble: the wind carries a tiny shining star toward Windmill Hill
  const bubbleOn = ramp(t, W(56, "strange") - 0.2, W(56, "strange") + 0.2) * (1 - ramp(t, L(57).end + 0.2, L(57).end + 0.5));
  const starU = ramp(t, W(56, "wind"), WE(56, "Hill"));

  // Tickles (crown x 1397–1803, top y ≈ 499) is always fully in frame or fully out: two-shots stay at zoom ≤ 1.5
  const cam = camAt(t, [
    [T_F4, 520, 800, 1.3],
    [rollEnd - 1.2, 900, 790, 1.3],
    [rollEnd + 0.6, 1380, 760, 1.3],
    [L(47).start - 0.1, 1380, 760, 1.3],
    [L(47).start + 0.6, 1300, 800, 1.45],
    [L(49).end, 1300, 800, 1.45],
    [L(50).start + 0.5, 1400, 760, 1.3],
    [eek + 0.8, 1400, 760, 1.3],
    [giggle - 0.1, 1560, 700, 1.5],
    [L(51).start + 0.3, 1560, 700, 1.5],
    [L(51).end, 1420, 740, 1.3],
    [shook, 1420, 740, 1.3],
    [W(52, "One") - 0.2, 1360, 780, 1.45],
    [rolled, 1360, 780, 1.45],
    [plop + 0.6, 1320, 760, 1.35],
    [L(54).start, 1320, 760, 1.35],
    [L(54).start + 0.4, 1300, 790, 1.42],
    [L(55).end, 1300, 790, 1.42],
    [story + 0.4, 1300, 700, 1.2],
    [L(57).end, 1300, 700, 1.2],
    [L(58).start + 0.5, 1380, 760, 1.3],
  ]);

  return (
    <Shot
      cam={cam}
      bgPar={0.5}
      bg={
        <g>
          <Sky sky="dusk" t={t} sunX={980} sunY={420} />
          <Clouds sky="dusk" t={t} list={[[300, 150, 0.8], [1500, 120, 0.7]]} />
          <Hills sky="dusk" horizon={660} />
          {[[60, 720, 0.55, "#ff9a3a"], [300, 700, 0.5, "#ffcb2b"], [560, 730, 0.6, "#ff6f4a"], [900, 700, 0.5, "#ffb02e"], [1700, 720, 0.6, "#ff9a3a"], [1960, 705, 0.5, "#ffcb2b"], [2200, 730, 0.55, "#ff6f4a"]].map(([fx2, fy2, s, col], i) => (
            <ForestTree key={i} x={fx2 as number} y={fy2 as number} s={s as number} col={col as string} trunk="#8a4a5a" />
          ))}
        </g>
      }
      world={
        <g>
          <Ground sky="dusk" y={800} />
          {/* the winding forest path */}
          <path d="M -300 1120 Q 400 1000 1100 1030 Q 1700 1050 2000 940 Q 2300 860 2700 860 L 2700 930 Q 2300 930 2060 1010 Q 1700 1130 1100 1110 Q 400 1090 -300 1190 Z" fill={P.path} stroke="#d9a86a" strokeWidth={2.6} />
          {/* nearer forest trees, standing back from the path */}
          {[[120, 860, 0.85, "#ff9a3a"], [520, 850, 0.75, "#ffcb2b"], [2050, 840, 0.8, "#ffb02e"], [2380, 860, 0.85, "#ff6f4a"]].map(([fx2, fy2, s, col], i) => (
            <ForestTree key={i} x={fx2 as number} y={fy2 as number} s={s as number} col={col as string} trunk="#9a5a3a" />
          ))}
          <GardenDecor t={t} fenceY={850} bushes={[320, 760, 1880, 2250]} flowers={[[40, 1070], [640, 1066], [1760, 1070], [2200, 1060]]} />
          <Mushroom x={420} y={1000} s={1} />
          <Mushroom x={470} y={1010} s={0.7} cap="#9b6bff" />
          <Mushroom x={1840} y={980} s={0.9} cap="#ff9a1f" />
          <Mushroom x={700} y={900} s={0.6} />
          <LeafLitter y0={860} y1={1070} n={26} seed={3} />
          {/* the moss pile */}
          <g transform={`translate(${MOSS_X} ${GY + 12})`}>
            {[[-70, -14, 46], [-20, -28, 52], [40, -18, 46], [80, -6, 34], [-100, -2, 30]].map(([mx, my, r], i) => (
              <circle key={i} cx={mx} cy={my} r={r} fill={i % 2 ? "#5fbf5a" : "#6fd06a"} {...ol("#5fbf5a", 2)} />
            ))}
          </g>
          {/* Tickles (his falling leaves come from his crown) */}
          {at(TICKLES[0], TICKLES[1], <Tickles t={t} s={0.7} mood={tkMood} talk={tkTalk} shake={shake} look={[-0.7, 0.5]} />)}
          {/* the twig that tickles Toby's side */}
          {twig > 0.02 && (
            <g>
              <path d={`M 1560 885 Q ${mix(1540, 1420, twig)} ${mix(900, 870, twig)} ${twigTip[0]} ${twigTip[1]}`} fill="none" stroke={P.bark} strokeWidth={9} strokeLinecap="round" />
              {at(twigTip[0], twigTip[1], LEAF(P.treeLeafB))}
            </g>
          )}
          {/* Toby */}
          {at(x, ty, <g transform={`rotate(${rolling ? spin : 0} 0 -80)`}><Toby t={t} s={1.1} mood={mood} talk={tTalk} look={look} squash={squash} /></g>)}
          {/* leaves landing on Toby, blown off by the sneeze */}
          {spots.map((s0, k) => {
            const { u, gone } = landed(k);
            if (u <= 0) return null;
            const start: [number, number] = [TICKLES[0] - 140 + k * 60, 560];
            const end: [number, number] = [x + s0.dx, ty + s0.dy];
            const g = ramp(t, achoo, achoo + 0.6);
            const px = gone ? end[0] + g * (k - 1) * 180 : mix(start[0], end[0], ease(u)) + Math.sin(u * 9 + k) * 30 * (1 - u);
            const py = gone ? end[1] - g * 120 + g * g * 260 : mix(start[1], end[1], ease(u));
            return <g key={k} opacity={gone ? 1 - g : 1}>{at(px, py, <g transform={`rotate(${u * 200 + k * 40 + g * 400})`}>{LEAF(leafCols[k])}</g>)}</g>;
          })}
          {/* the leaf shower */}
          {t > shook && t < achoo + 1 && <FallingLeaves t={t * 1.4} n={18} x0={1200} x1={1820} y0={520} y1={1060} speed={1.2} />}
          {/* leaf puffs on the crunches, moss puff on the plop */}
          {crunches.map((cr, i) => <Burst key={i} t={t} at={cr} x={track(cr, [[T_F4, 220], [rollEnd + 0.4, STOP_X]])} y={GY - 10} r={60} n={6} dur={0.7} col={leafCols[i]} />)}
          <Burst t={t} at={plop} x={MOSS_X} y={GY - 30} r={110} n={8} dur={0.9} col="#9be88a" />
          <Burst t={t} at={achoo} x={STOP_X} y={GY - 160} r={150} n={9} dur={0.8} col="#ffffff" />
          {/* Flicker */}
          {at(fx, fy, <Flicker t={t} s={0.6} face={fx < x ? 1 : -1} talk={talk("FLICKER", t)} mood={t > eek && t < L(51).start ? "wow" : "happy"} />)}
          {/* Tickles' memory: the wind carried a tiny shining star to Windmill Hill (full colour) */}
          {bubbleOn > 0 && (
            <g transform={`translate(${TB[0]} ${TB[1]}) scale(${bubbleOn}) translate(${-TB[0]} ${-TB[1]})`}>
              <Bubble x={TB[0]} y={TB[1]} w={440} h={250} tail={[1500, 800]}>
                <rect x={TB[0] - 220} y={TB[1] - 125} width={440} height={250} fill="#6b3fc9" />
                <rect x={TB[0] - 220} y={TB[1] + 10} width={440} height={120} fill="#8a5ad8" />
                <path d={`M ${TB[0] - 220} ${TB[1] + 70} Q ${TB[0] + 60} ${TB[1] - 10} ${TB[0] + 220} ${TB[1] + 40} L ${TB[0] + 220} ${TB[1] + 130} L ${TB[0] - 220} ${TB[1] + 130} Z`} fill="#3fae8f" />
                {at(TB[0] + 150, TB[1] + 50, <Windmill x={0} y={0} s={0.17} spin={t * 40} />)}
                {[0, 1, 2].map((i) => (
                  <path key={i} d={`M ${TB[0] - 200 + i * 30} ${TB[1] - 70 + i * 34} q 60 -24 120 0 t 120 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.7} strokeDasharray="30 18" strokeDashoffset={-t * 120} />
                ))}
                {at(mix(TB[0] - 170, TB[0] + 120, starU), TB[1] - 40 + Math.sin(starU * 8) * 16, <Goldie t={t} s={0.22} bright={0.8} mood="sad" />)}
                {[1, 2, 3].map((i) => <circle key={i} cx={mix(TB[0] - 170, TB[0] + 120, starU) - i * 22} cy={TB[1] - 40} r={6 - i * 1.4} fill={P.glowHi} opacity={0.8 - i * 0.2} />)}
              </Bubble>
            </g>
          )}
        </g>
      }
    />
  );
};

export const PART4_SHOTS: [number, React.FC<{ t: number }>][] = [[T_F4, Forest]];

export const PART4_CUES: Cue[] = [
  c(T_F4, "whoosh-soft", 1, 0.6),
  c(T_F4 + 0.3, "crickets", 9, 0.25),
  ...each([0, 1, 2].map((n) => W(46, "crunch", n)), "swipe", 0.4, 0.7),
  ...each([0, 1, 2].map((n) => W(46, "crunch", n) + 0.05), "pop-small", 0.4, 0.4),
  c(L(49).end - 0.2, "pop-small-synth", 0.5, 0.5),
  c(W(50, "brushed") - 0.3, "swipe", 0.5, 0.6),
  c(W(50, "eek"), "squeak", 0.6, 0.8),
  c(W(50, "eek") + 0.05, "boing", 0.7, 0.6),
  c(W(50, "giggle"), "pop-small", 0.6, 0.6),
  c(L(51).start + 0.1, "sparkle-synth", 1.2, 0.4),
  c(W(52, "shook"), "whoosh-soft-synth", 2, 0.6),
  c(W(52, "shook") + 0.2, "swipe-synth", 0.6, 0.5),
  c(W(52, "nose"), "pop-small", 0.4, 0.6),
  c(W(52, "head"), "pop-small-synth1", 0.4, 0.6),
  c(W(52, "leaves", 1), "pop-small-synth2", 0.4, 0.6),
  c(W(52, "ACHOO"), "whoosh", 0.8, 0.6),
  c(W(52, "rolled"), "whoosh-soft", 0.8, 0.5),
  c(W(52, "plop"), "thud-synth", 0.6, 0.6),
  c(W(52, "plop") + 0.05, "boing", 0.6, 0.4),
  c(L(53).start, "pop", 0.6, 0.5),
  c(L(55).end, "ding-synth", 1.2, 0.4),
  c(W(56, "wind"), "tunnel-wind", 3.5, 0.35),
  c(W(56, "shiny"), "sparkle-synth", 1.5, 0.6),
  c(L(57).start, "ding", 1.2, 0.5),
  c(W(58, "Hurry"), "whoosh", 0.8, 0.5),
];

