import React from "react";
import { Flicker, Tickles, Toby } from "../../Pumpkin/cast";
import { Boo, Cape, CapeShadow, Spark } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, Shot, TextBubble, at, camAt } from "../kit";
import { JoinBubble } from "../sets";
import { B, P, TITLE_FONT, bump, clamp01, ease, mix, ol, ramp } from "../theme";
import { L, S, W, talk } from "../timing";
import { BGround, BHills, BSky, GlowShrooms, NightBush, PuffTree } from "../world";

// Section 4 "The Shadow in the Ticklish Trees" (5:57 – 8:48), rendered as Parts 5 and 6: one continuous forest scene.
// Toby's golden circle moves through the dark; a giant shadow with a cape and ten wiggly fingers; Boo hides; the join-in
// "1, 2, 3… shine the light!"; POOF: it's Tickles in the red cape; Boo untangles it; the leaf shower; achoo-boo, a backwards
// loop into the moss; Boo laughs and a tiny pearly sparkle flashes on his tummy (only Flicker sees it).

const S4 = S(4).start;
const S5 = S(5).start;

const TICKLES_X = 470;
const TICKLES_S = 0.78;
const BRANCH: [number, number] = [TICKLES_X - 150, 735]; // where the cape hangs on Tickles' lower branch
const MOSS: [number, number] = [720, 1018];
const STOP_X = 1250; // where Toby stops when Boo sees the shadow
const REVEAL_X = 930; // where Toby rolls to when he shines his light

const tobyX = (t: number) => {
  const walk = ease(ramp(t, S4 + 0.2, W(50, "stopped") + 0.2));
  const fwd = ease(ramp(t, W(54, "rolled") - 0.1, W(54, "forward") + 0.6));
  const onward = ease(ramp(t, W(67, "went") - 0.2, L(69).start + 0.4));
  return mix(mix(mix(2350, STOP_X, walk), REVEAL_X, fwd), -500, onward);
};
const rolling = (t: number) => (t > S4 + 0.2 && t < W(50, "stopped") + 0.2) || t > W(67, "went") - 0.2;

// where Boo is and what he is doing, through the whole scene
const booState = (t: number) => {
  const tx = tobyX(t);
  const eek = L(51).start;
  const peekOut = W(56, "not") - 0.3;
  const toBranch = ease(ramp(t, W(57, "floated") - 0.2, W(57, "branch") + 0.3));
  const sneeze = W(60, "achooboo");
  const loop = ramp(t, sneeze, W(61, "plop") + 0.1);
  // beside Toby, holding his leaf → hiding behind Toby → out → up at the branch → the sneeze loop → sitting in the moss
  let x = tx - 120;
  let y = 905 + Math.sin(t * 2.4) * 6;
  let hide = 0;
  if (t > eek) {
    hide = ease(ramp(t, eek, eek + 0.35)) * (1 - ease(ramp(t, peekOut, peekOut + 0.5)));
    x = mix(x, tx - 6, hide);
    y = mix(y, 922, hide);
  }
  if (t > peekOut) {
    // he works on the cape from its far side, clear of Tickles' face on the trunk
    x = mix(tx - 150, BRANCH[0] - 95, toBranch);
    y = mix(905, BRANCH[1] + 110, toBranch) + Math.sin(t * 2.4) * 6;
  }
  let spin = 0;
  if (t > sneeze) {
    const u = ease(loop);
    x = mix(BRANCH[0] - 95, MOSS[0], u);
    y = mix(BRANCH[1] + 110, MOSS[1] - 10, u) - Math.sin(u * Math.PI) * 220;
    spin = -u * 360;
  }
  if (t > S5) {
    const back = ease(ramp(t, S5 + 0.1, W(67, "cape") + 0.2));
    x = mix(MOSS[0], tx - 120, back);
    y = mix(MOSS[1] - 10, 905, back) + Math.sin(t * 2.4) * 6 * back;
    spin = 0;
  }
  return { x, y, hide, spin, holding: t > W(57, "untangled") + 0.3 && t < W(67, "safely") };
};

const Forest: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <BGround sky="deep" y={760} />
    <path d="M -1400 1000 Q 400 930 1200 960 Q 2000 990 3300 950 L 3300 1080 Q 2000 1110 1200 1090 Q 400 1070 -1400 1110 Z" fill="#c4b4ff" opacity={0.7} />
    {[[-700, 0.95, 2], [-260, 0.8, 0], [1650, 0.9, 1], [2050, 1.0, 3], [2480, 0.85, 2], [2900, 0.95, 0]].map(([x, s, p], i) => <PuffTree key={i} x={x} y={790} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
    <NightBush x={1450} y={880} s={0.8} />
    <NightBush x={-60} y={890} s={0.8} col="#36c48f" berry="#ff6fae" />
    <GlowShrooms x={1150} y={1075} s={1} t={t} />
    <GlowShrooms x={250} y={1080} s={0.9} t={t} col="#7fe8ff" />
    <GlowShrooms x={2250} y={1070} s={1} t={t} col="#ffcf2e" />
    {/* the soft pillow of moss */}
    <g transform={`translate(${MOSS[0]} ${MOSS[1]})`}>
      {[[-90, -10, 60], [-30, -30, 70], [40, -24, 66], [95, -6, 50]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill={i % 2 ? "#5fd67a" : "#4fc96a"} {...ol("#4fc96a")} />)}
    </g>
  </g>
);

const Scene4: React.FC<{ t: number }> = ({ t }) => {
  const tx = tobyX(t);
  const tHop = rolling(t) ? Math.abs(Math.sin(t * 7)) * 20 : 0;
  const shine = W(53, "Shine", 1);
  const poof = ease(ramp(t, shine + 0.2, shine + 0.9));
  const beam = bump(t, shine - 0.1, W(54, "bright") + 1.2);
  const ticklesOn = t > shine + 0.4;
  const tickPop = clamp01(ramp(t, shine + 0.4, shine + 0.9));
  const shake = Math.max(bump(t, L(55).start, L(55).start + 2.4), bump(t, W(55, "Heeheehee", 1) - 0.2, L(55).end + 0.3), bump(t, W(59, "shook") - 0.1, W(59, "down") + 0.6) * 1.3, bump(t, W(58, "Ah"), W(58, "ah") + 0.8) * 0.4);
  const bs = booState(t);
  // the cape is on Tickles' branch only until Boo untangles it (it never goes back)
  const capeOnBranch = t < W(57, "untangled") + 0.3;
  const leafHat = t > W(59, "head") - 0.1 && t < S5 + 0.4;
  const leafCheek = t > W(59, "cheek") - 0.1 && t < W(60, "achooboo");
  const leafNose = t > W(59, "nose") - 0.1 && t < W(60, "achooboo");
  const showers = ramp(t, W(59, "shower") - 0.2, W(59, "down") + 2.5);
  const sparkle = bump(t, W(63, "sparkle") - 0.2, W(63, "tummy") + 0.4) + bump(t, W(66, "sparkle") - 0.1, W(66, "too") + 0.6) * 0.6;
  const light = 330 + beam * 0 + (ticklesOn ? 200 : 0) * ease(ramp(t, shine + 0.4, shine + 1.6));
  const scaredBoo = t > W(50, "shadow") - 0.3 && t < W(56, "not") - 0.3 ? 1 : 0;
  const booMood = t > W(60, "achooboo") - 0.2 && t < W(61, "plop") ? "laugh" : talk("BOO", t) > 0 ? (t < L(52).start ? "scared" : "smile") : scaredBoo ? "scared" : t > W(61, "plop") ? "laugh" : t > W(58, "Ah") && t < W(60, "achooboo") ? "think" : "happy";
  const cam = camAt(t, [
    [S4, 2060, 760, 1.2],
    [L(47).start + 0.5, 2000, 790, 1.35],
    [W(47, "glow"), 1700, 800, 1.35],
    [L(48).start, 1500, 830, 1.75],
    [L(49).end, 1400, 830, 1.75],
    [W(50, "stopped"), 1300, 800, 1.5],
    [W(50, "ahead") + 0.2, 880, 690, 1.0],
    [L(51).start - 0.1, 880, 690, 1.0],
    [L(51).start + 0.4, 1240, 830, 1.8],
    [L(52).end, 1240, 830, 1.8],
    [L(53).start + 0.6, 880, 690, 1.0],
    [W(54, "surprise"), 880, 690, 1.0],
    [W(54, "Tickles") - 0.2, 640, 680, 1.15],
    [L(55).start + 0.4, 600, 660, 1.2],
    [L(56).start, 760, 760, 1.25],
    [L(57).start + 0.4, 560, 700, 1.3],
    [L(58).end, 560, 700, 1.3],
    // Tickles, Boo and Toby stay fully in frame from here to the end of the scene
    [W(59, "landed") - 0.3, 480, 700, 1.4],
    [W(60, "achooboo") - 0.1, 480, 700, 1.4],
    [W(61, "plop"), 640, 740, 1.32],
    [W(63, "sparkle") - 0.4, 640, 730, 1.38],
    [L(66).start, 640, 730, 1.38],
    [S5, 640, 735, 1.4],
    [L(68).start, 600, 720, 1.35],
    [L(69).start, 600, 720, 1.35],
  ]);
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <BSky sky="deep" t={t} moonX={1700} moonY={140} />
          <BHills sky="deep" horizon={640} />
          {[[200, 700, 0.6, 1], [700, 690, 0.5, 2], [1250, 700, 0.55, 0], [1800, 690, 0.6, 3]].map(([x, y, s, p], i) => <PuffTree key={i} x={x} y={y} s={s} palette={p as 0 | 1 | 2 | 3} t={t} />)}
        </g>
      }
      world={
        <g>
          <Forest t={t} />
          {/* the dark: everything outside the golden circle is in deep shadow (still blue, never black) */}
          <defs>
            <radialGradient id="booForestDark" gradientUnits="userSpaceOnUse" cx={tx} cy={880} r={light * 1.9}>
              <stop offset="0" stopColor="#1a2fa8" stopOpacity={0} />
              <stop offset="0.45" stopColor="#1a2fa8" stopOpacity={0.04} />
              <stop offset="0.8" stopColor="#1a2fa8" stopOpacity={0.26} />
              <stop offset="1" stopColor="#1a2fa8" stopOpacity={0.32} />
            </radialGradient>
            <linearGradient id="booBeam" x1="1" y1="0" x2="0" y2="0">
              <stop offset="0" stopColor="#fff6b0" stopOpacity={0.9} />
              <stop offset="1" stopColor="#ffe25a" stopOpacity={0.05} />
            </linearGradient>
          </defs>
          {/* Tickles, revealed (he pops in as the shadow goes POOF) */}
          {ticklesOn && (
            <g transform={`translate(${TICKLES_X} 1000) scale(${0.92 + 0.08 * tickPop}) translate(${-TICKLES_X} -1000)`} opacity={tickPop}>
              {at(TICKLES_X, 1000, <Tickles t={t} s={TICKLES_S} talk={talk("TICKLES", t)} shake={shake} mood={t > W(58, "Ah") - 0.2 && t < W(59, "shook") ? "think" : "laugh"} look={[0.7, 0.3]} />)}
              {capeOnBranch && at(BRANCH[0], BRANCH[1] + Math.sin(t * 10) * 6 * shake, <Cape mode="drape" t={t} />, 0.7)}
            </g>
          )}
          <rect x={-1500} y={-400} width={5000} height={1900} fill="url(#booForestDark)" />
          {/* before the light: the giant shadow on the path */}
          {poof < 1 && at(TICKLES_X, 1000, <CapeShadow t={t * (1 + bump(t, W(50, "wiggle"), W(50, "swish") + 0.6) * 1.5)} fade={1 - poof} s={1.25} />)}
          {/* Toby's beam when everyone shouts "shine the light!" */}
          {beam > 0.01 && <path d={`M ${tx - 40} ${930} L ${TICKLES_X + 40} ${560} L ${TICKLES_X + 40} ${1030} Z`} fill="url(#booBeam)" opacity={beam * 0.85} />}
          <Burst t={t} at={shine + 0.25} x={TICKLES_X} y={760} r={300} n={14} dur={1.4} />
          {/* the leaf shower */}
          {showers > 0 && showers < 1 && Array.from({ length: 22 }, (_, i) => {
            const u = clamp01(showers * 1.6 - (i % 7) * 0.08);
            const x = TICKLES_X - 260 + ((i * 53) % 420);
            const y = 520 + u * 520 + Math.sin(t * 4 + i) * 20;
            const cl = [P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3];
            return u > 0 && u < 1 ? <path key={i} d="M 0 0 Q 12 -14 26 0 Q 12 14 0 0 Z" fill={cl} {...ol(cl, 1.6)} transform={`translate(${x} ${y}) rotate(${t * 160 + i * 40})`} /> : null;
          })}
          {/* Boo (behind Toby while he hides) */}
          {bs.hide > 0.5 && <BooHere t={t} bs={bs} mood={booMood} leafHat={leafHat} leafCheek={leafCheek} leafNose={leafNose} sparkle={sparkle} scared={scaredBoo} />}
          {at(tx, 1000 - tHop, <Toby t={t} s={0.9} mood={talk("TOBY", t) > 0 ? "smile" : t > shine + 0.6 && t < L(56).start ? "laugh" : t > W(61, "plop") ? "laugh" : "happy"} talk={talk("TOBY", t)} glow={1 + beam * 0.6} starLeaf look={t > W(50, "ahead") && t < L(56).start ? [-0.9, -0.3] : t > L(57).start ? [-0.6, -0.4] : [-0.8, -0.1]} wiggle={rolling(t) ? 0.3 : 0} />)}
          {t > W(67, "safely") && at(tx - 4, 1000 - tHop - 128, <Cape mode="fold" />, 0.42)}
          {bs.hide <= 0.5 && <BooHere t={t} bs={bs} mood={booMood} leafHat={leafHat} leafCheek={leafCheek} leafNose={leafNose} sparkle={sparkle} scared={scaredBoo} />}
          {/* Flicker: ahead on the path, back to Boo when he asks how he is, then to Boo in the moss */}
          {at(t > L(64).start - 0.5 ? mix(tx - 250, bs.x + 120, ease(ramp(t, L(64).start - 0.5, L(64).start + 0.3))) : t > L(48).start - 0.3 && t < L(50).start ? tx - 60 : tx - 260, (t > L(64).start ? bs.y - 150 : 740) + Math.sin(t * 6) * 10, <Flicker t={t} s={0.55} face={t > L(48).start - 0.3 && t < L(50).start ? 1 : -1} talk={talk("FLICKER", t)} mood={t > L(64).start ? "wow" : talk("FLICKER", t) > 0 ? "smile" : "happy"} />)}
          {/* the tiny tummy sparkle flash */}
          {sparkle > 0.05 && <Burst t={t} at={W(63, "sparkle")} x={bs.x} y={bs.y - 60} r={90} n={8} dur={1} col="#bff6ff" />}
        </g>
      }
      screen={
        <g>
          {[W(53, "One"), W(53, "two"), W(53, "three", 1)].map((ct, i) => (t >= ct && t < shine - 0.1 ? <g key={i} transform={`translate(${[560, 960, 1360][i]} 170) scale(${clamp01(ramp(t, ct, ct + 0.25))})`}><JoinBubble x={0} y={0} text={`${i + 1}…`} size={90} /></g> : null))}
          {t >= shine - 0.1 && t < shine + 1.6 && <TextBubble x={960} y={150} w={1000} h={170} text="SHINE THE LIGHT!" size={104} pop={ramp(t, shine - 0.1, shine + 0.2)} col="#ff8a1f" fill="#fff6b0" />}
          {(() => {
            const p = ramp(t, shine + 0.2, shine + 0.4) * (1 - ramp(t, shine + 1.3, shine + 1.6));
            return p > 0 ? <text x={1010} y={600} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={110} fill="#fff6b0" stroke="#8b4ff0" strokeWidth={16} paintOrder="stroke" opacity={p}>POOF!</text> : null;
          })()}
          {(() => {
            const a = W(60, "achooboo");
            const p = ramp(t, a, a + 0.15) * (1 - ramp(t, a + 1.4, a + 1.7));
            return p > 0 ? <text x={1300} y={240} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={110} fill="#ffffff" stroke="#ff6fae" strokeWidth={16} paintOrder="stroke" opacity={p} transform={`rotate(-6 1300 240)`}>ACHOO-BOO!</text> : null;
          })()}
          {(() => {
            const a = W(61, "plop");
            const p = ramp(t, a, a + 0.15) * (1 - ramp(t, a + 1.0, a + 1.3));
            return p > 0 ? <text x={1340} y={260} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={90} fill="#c9ffd6" stroke="#2f9a45" strokeWidth={14} paintOrder="stroke" opacity={p}>PLOP!</text> : null;
          })()}
        </g>
      }
    />
  );
};

// Boo with everything he picks up in the forest: a leaf hat, a leaf on his cheek and nose, the folded cape
const BooHere: React.FC<{ t: number; bs: ReturnType<typeof booState>; mood: "laugh" | "scared" | "smile" | "think" | "happy"; leafHat: boolean; leafCheek: boolean; leafNose: boolean; sparkle: number; scared: number }> = ({ t, bs, mood, leafHat, leafCheek, leafNose, sparkle, scared }) => (
  <g transform={`translate(${bs.x} ${bs.y}) rotate(${bs.spin} 0 -70)`}>
    <Boo t={t} s={0.62} mood={mood} talk={talk("BOO", t)} scared={scared * 0.9} hat={leafHat ? "leaf" : null} sparkle={clamp01(sparkle)} arms={bs.hide > 0.5 ? "hug" : bs.holding ? "hold" : t > W(57, "branch") - 0.5 && t < W(57, "untangled") + 0.5 ? "reach" : "down"} look={bs.hide > 0.5 ? [-0.9, 0] : [0.3, -0.2]} />
    {leafCheek && <path d="M 0 0 Q 10 -12 22 0 Q 10 12 0 0 Z" fill={P.treeLeafC} {...ol(P.treeLeafC, 1.4)} transform="translate(26 -96) rotate(30)" />}
    {leafNose && <path d="M 0 0 Q 10 -12 22 0 Q 10 12 0 0 Z" fill={P.treeLeafB} {...ol(P.treeLeafB, 1.4)} transform="translate(-10 -72) rotate(-10)" />}
    {bs.holding && <g transform="translate(0 -4) scale(0.4)"><Cape mode="fold" /></g>}
    {sparkle > 0.3 && <Spark x={0} y={-50} r={18 * sparkle} col={B.pearlGlow} o={sparkle} rot={t * 60} />}
  </g>
);

export const PART5_SHOTS: [number, React.FC<{ t: number }>][] = [[S4, Scene4]];

export const PART5_CUES: Cue[] = [
  c(S4 + 0.1, "crickets", 20, 0.15),
  ...each([W(47, "crunch"), W(47, "crunch", 1), W(47, "crunch", 2)], "crunch-synth", 0.8, 0.8).map((q, i) => ({ ...q, name: ["crunch-synth", "crunch-synth1", "crunch-synth2"][i] })),
  c(W(47, "glow"), "sparkle-synth", 1.5, 0.4),
  c(L(48).start, "pop-small-synth", 1, 0.45),
  c(W(49, "flipflops"), "boing", 0.7, 0.35),
  c(W(50, "stopped"), "pop-small", 1, 0.5),
  c(W(50, "shadow") - 0.1, "whoosh-soft", 1.4, 0.55),
  c(W(50, "flapping"), "swipe-synth", 0.7, 0.5),
  c(W(50, "wiggle"), "whoosh-soft-synth", 0.8, 0.45),
  c(W(50, "swish"), "swipe-synth1", 0.7, 0.55),
  c(L(51).start, "gasp", 1, 0.5),
  c(W(51, "Hide"), "whoosh-soft-synth1", 0.8, 0.5),
  c(W(52, "light"), "sparkle-synth", 1.5, 0.45),
  ...[W(53, "One"), W(53, "two"), W(53, "three", 1)].map((x, i) => c(x, ["pop-synth", "pop-synth1", "pop-synth2"][i], 1, 0.75)),
  c(W(53, "Shine", 1) - 0.05, "heavenly-shimmer2", 2.5, 0.7),
  c(W(53, "Shine", 1) + 0.25, "pop", 1, 0.9),
  c(W(54, "surprise"), "ding", 1.5, 0.6),
  c(W(54, "Tickles"), "pop-small", 1, 0.5),
  c(L(55).start, "whoosh-soft-synth2", 1.5, 0.35),
  c(W(56, "monster"), "pop-small-synth1", 1, 0.45),
  c(W(57, "floated"), "whoosh-soft-synth", 1, 0.45),
  c(W(57, "untangled"), "swipe-synth2", 0.6, 0.5),
  c(W(58, "nose"), "boing", 0.7, 0.35),
  c(W(59, "shook"), "whoosh-soft", 2.5, 0.5),
  ...each([W(59, "head"), W(59, "cheek"), W(59, "nose")], "pop-small-synth2", 0.6, 0.55),
  c(W(60, "achooboo") - 0.05, "pop", 1, 0.85),
  c(W(60, "achooboo") + 0.1, "whoosh-synth", 1.2, 0.6),
  c(W(61, "whoops"), "boing", 0.8, 0.55),
  c(W(61, "plop"), "splat", 0.8, 0.45),
  c(L(62).start, "pop-small", 1, 0.45),
  c(W(63, "sparkle"), "sparkle-synth", 1.5, 0.75),
  c(W(63, "sparkle") + 0.05, "ding-synth", 1.5, 0.5),
  c(L(64).start, "pop-small-synth", 1, 0.5),
  c(W(66, "sparkle"), "sparkle-synth", 1.2, 0.45),
  c(W(66, "too"), "ding-synth2", 1.5, 0.45),
];
