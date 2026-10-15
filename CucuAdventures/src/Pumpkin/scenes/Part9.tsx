import React from "react";
import { Bella, Flicker, Goldie, Kid, Roundy, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, FallingLeaves, Patch, Shot, SoftGlow, TextBubble, Twinkle, at, camAt, patchRow } from "../kit";
import { P, TITLE_FONT, backOut, bump, clamp01, ease, mix, ol, pop, ramp } from "../theme";
import { L, S, VO_DURATION, W, talk } from "../timing";
import { AutumnTree, Bubble, Clouds, Fence, GardenDecor, Ground, Hills, House, Sky, Vines } from "../world";

// Part 9 (14:00 – 15:09): Toby's Little Star + Goodbye.
// U under the big old tree (the lesson, Goldie's little star on his leaf, she flies home) · V the Kindness Pumpkin (autumn day,
// children visit; every Halloween he leads the parade) · U again: goodnight in his bed of leaves · X goodbye: wave + subscribe.

export const T_U9 = S(8).start;
export const T_V9 = L(131).start - 0.15;
export const T_N9 = L(132).start - 0.15;
export const T_X9 = L(135).start - 0.15;

const TREE: [number, number] = [470, 990];
const TOBY_AT: [number, number] = [980, 995];
const GOLDIE_AT: [number, number] = [1230, 760];
const SKY_HOME: [number, number] = [1420, 230]; // where Goldie shines from after she flies back

// ---------- U / N: under the big old tree at night ----------
const TreeNight: React.FC<{ t: number }> = ({ t }) => {
  const night = t >= T_N9; // the goodnight scene (same place, later that night)
  const starT = W(129, "star");
  const flyT = L(130).end + 0.1;
  const lesson = W(128, "now");
  // Goldie floats down beside Toby, places the star on his leaf, then flies back into the sky
  const down = ease(ramp(t, T_U9, T_U9 + 1.8));
  const place = bump(t, starT - 0.8, starT + 0.6);
  const up = ease(ramp(t, flyT, flyT + 2.2));
  const gx = night ? SKY_HOME[0] : mix(mix(mix(1500, GOLDIE_AT[0], down), TOBY_AT[0] + 90, place), SKY_HOME[0], up);
  const gy = night ? SKY_HOME[1] : mix(mix(mix(260, GOLDIE_AT[1], down), TOBY_AT[1] - 300, place), SKY_HOME[1], up);
  const gs = night ? 0.32 : mix(0.55, 0.32, up);
  const hasStar = night || t > starT;
  const tTalk = talk("TOBY", t);
  const gTalk = talk("GOLDIE", t);
  const sleepy = night && t > L(132).end + 0.3;
  const tGlow = night ? 0 : 0.35 * (1 - ramp(t, W(129, "glowed"), W(129, "glowed") + 1.2));
  const lessonOn = ramp(t, lesson, lesson + 0.4) * (1 - ramp(t, L(128).end + 1.2, L(128).end + 1.6));
  const cam = night
    ? camAt(t, [
        [T_N9, 960, 600, 1.05],
        [L(134).end, 1000, 640, 1.12],
      ])
    : camAt(t, [
        [T_U9, 960, 560, 1.0],
        [L(126).start, 980, 620, 1.08],
        [L(128).end, 980, 620, 1.08],
        [starT + 0.3, 1000, 660, 1.15],
        [flyT, 1000, 660, 1.15],
        [flyT + 2, 1060, 560, 1.0],
      ]);
  return (
    <Shot
      cam={cam}
      bgPar={0.35}
      bg={
        <g>
          <Sky sky={night ? "deep" : "night"} t={t} sunX={1700} sunY={170} />
          <Clouds sky="night" t={t} list={[[260, 120, 0.6], [1150, 90, 0.5]]} />
          <Hills sky="night" horizon={760} />
          {/* the village far below, glowing softly */}
          {[200, 520, 1300, 1620].map((x, i) => <House key={x} x={x} y={760} s={0.42} wall={[P.wallA, P.wallB, P.wallC, P.wallD][i]} roof={[P.roofA, P.roofB, P.roofC, P.roofA][i]} lit={1} />)}
          <SoftGlow id="village" x={960} y={740} r={900} o={0.35} col="#ffd84a" />
        </g>
      }
      world={
        <g>
          <path d={`M -700 1000 Q 400 850 1000 880 Q 1700 860 2700 1000 L 2700 1600 L -700 1600 Z`} fill="#3fae8f" {...ol("#3fae8f")} />
          <GardenDecor t={t} fenceY={900} night bushes={[1500, 1760]} flowers={[[1380, 1060], [1650, 1066], [140, 1066]]} />
          <AutumnTree x={TREE[0]} y={TREE[1]} s={1.45} palette={0} t={t} />
          {/* bed of autumn leaves (the goodnight scene) */}
          {night &&
            Array.from({ length: 18 }, (_, i) => (
              <path key={i} d="M -18 0 Q 0 -20 18 0 Q 0 20 -18 0 Z" fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3]} {...ol(P.treeLeafA, 1.6)} transform={`translate(${TOBY_AT[0] - 150 + ((i * 47) % 300)} ${TOBY_AT[1] + 4 - ((i * 13) % 26)}) rotate(${i * 41})`} />
            ))}
          {at(TOBY_AT[0], TOBY_AT[1] + (night ? 6 : 0), <Toby t={t} s={1.1} mood={sleepy ? "sleep" : tTalk > 0 ? "smile" : night ? "smile" : t > lesson ? "happy" : "smile"} talk={tTalk} glow={tGlow} starLeaf={hasStar} look={night ? [0.4, -0.6] : [0.8, -0.3]} squash={night ? 0.12 : 0} />)}
          {hasStar && <SoftGlow id="leafstar" x={TOBY_AT[0] + 46} y={TOBY_AT[1] - 260} r={70 + Math.sin(t * 3) * 10} o={0.7} />}
          <Burst t={t} at={starT} x={TOBY_AT[0] + 46} y={TOBY_AT[1] - 260} r={90} n={8} dur={1.2} />
          {/* Flicker */}
          {at(night ? TOBY_AT[0] - 170 : TOBY_AT[0] - 150, night ? TOBY_AT[1] - 40 : 790 + Math.sin(t * 6) * 8, <Flicker t={t} s={0.6} face={1} mood={night && t > L(133).end + 0.3 ? "sleep" : "happy"} talk={talk("FLICKER", t)} glow={night ? 0.7 : 1} />)}
          {/* Goldie */}
          {at(gx, gy, <Goldie t={t} s={gs} bright={1} mood={gTalk > 0 ? "smile" : "happy"} talk={gTalk} look={[-0.7, 0.4]} />)}
          {night && [[300, 180], [700, 120], [1150, 200], [1650, 300]].map(([x, y], i) => <Twinkle key={i} x={x} y={y} r={10 + Math.sin(t * 3 + i) * 4} rot={t * 30} />)}
        </g>
      }
      screen={
        lessonOn > 0 ? (
          <g transform={`translate(960 140) scale(${backOut(clamp01(lessonOn))}) translate(-960 -140)`} opacity={clamp01(lessonOn * 2)}>
            <rect x={360} y={50} width={1200} height={180} rx={60} fill="#ffffff" {...ol("#ffffff", 3)} />
            <text x={960} y={128} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={62} fill="#ff8a1f" stroke="none">
              KINDNESS IS A LIGHT
            </text>
            <text x={960} y={198} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={56} fill="#8f4fe0" stroke="none">
              that grows when you share it
            </text>
          </g>
        ) : null
      }
    />
  );
};

// ---------- V: the Kindness Pumpkin (an autumn day; every Halloween he leads the parade) ----------
const KindnessDay: React.FC<{ t: number }> = ({ t }) => {
  const name = W(131, "Kindness");
  const halloween = W(131, "Halloween");
  const banner = ramp(t, name - 0.2, name + 0.2) * (1 - ramp(t, halloween - 0.3, halloween));
  const bubble = ramp(t, halloween - 0.2, halloween + 0.3);
  const cam = camAt(t, [
    [T_V9, 960, 560, 1.0],
    [T_N9, 960, 560, 1.03],
  ]);
  const row = [...patchRow(880, 90, 470, 0.42, 9), ...patchRow(880, 1450, 1830, 0.42, 3)]; // at the sides, clear of Toby and the children
  return (
    <Shot
      cam={cam}
      bgPar={0.3}
      bg={
        <g>
          <Sky sky="day" t={t} sunX={1700} sunY={160} />
          <Clouds sky="day" t={t} />
          <Hills sky="day" horizon={640} />
          <House x={300} y={660} s={0.75} wall={P.wallB} roof={P.roofB} />
          <AutumnTree x={620} y={650} s={0.7} palette={2} t={t} />
          <House x={1300} y={650} s={0.7} wall={P.wallC} roof={P.roofC} tall={1.2} />
        </g>
      }
      world={
        <g>
          <Ground sky="day" y={760} />
          <Fence x0={-200} x1={2200} y={800} />
          <GardenDecor t={t} fenceY={800} bushes={[80, 420, 1500, 1820]} flowers={[[200, 1066], [560, 1062], [1380, 1064], [1720, 1062]]} />
          <Vines y={1035} />
          <Patch t={t} spots={row} glow={() => 0} mood={() => "happy"} />
          {at(960, 1005, <Toby t={t} s={1.1} mood="happy" starLeaf look={[0, -0.2]} />)}
          {at(700, 1012, <Kid t={t} s={0.8} c="witch" mood="happy" armR={-140 + Math.sin(t * 8) * 20} seed={1} />)}
          {at(1220, 1012, <Kid t={t} s={0.8} c="hero" mood="happy" armL={140 + Math.sin(t * 8 + 1) * 20} seed={2} />)}
          <FallingLeaves t={t} n={14} />
          {/* every Halloween he lights the way for the parade */}
          {bubble > 0 && (
            <g transform={`translate(1500 420) scale(${backOut(clamp01(bubble))}) translate(-1500 -420)`}>
              <Bubble x={1500} y={420} w={460} h={250} tail={[1060, 760]}>
                <rect x={1270} y={295} width={460} height={250} fill="#5b3fb8" />
                <rect x={1270} y={470} width={460} height={75} fill="#b9a6ea" />
                <SoftGlow id="paradeglow" x={1500} y={480} r={240} o={0.5} />
                {at(1600, 520, <Pumpkin2 t={t} />)}
                {[1480, 1400, 1320].map((x, i) => <g key={x}>{at(x, 525, <Kid t={t} s={0.36} c={(["witch", "hero", "monster"] as const)[i]} mood="happy" seed={i} armL={140} armR={-140} />)}</g>)}
              </Bubble>
            </g>
          )}
        </g>
      }
      screen={banner > 0 ? <TextBubble x={760} y={140} w={760} h={120} text="THE KINDNESS PUMPKIN" size={62} pop={banner} col="#ff8a1f" /> : null}
    />
  );
};
// Toby at the front of a parade, glowing with his little star (small, inside the bubble)
const Pumpkin2: React.FC<{ t: number }> = ({ t }) => <Toby t={t} s={0.42} glow={1} mood="laugh" starLeaf />;

// ---------- X: goodbye ----------
const Goodbye: React.FC<{ t: number }> = ({ t }) => {
  const subT = W(135, "subscribe");
  const u = t - subT;
  const btnIn = pop(t, subT - 0.2, 0.4);
  const btnOut = ramp(t, L(135).end - 0.2, L(135).end + 0.2);
  const press = bump(u, 1.15, 1.4);
  const done = u > 1.3;
  const hand = ease(ramp(u, 0.45, 1.0)) * (1 - ramp(u, 1.6, 2.0));
  const bell = done ? Math.sin(u * 28) * 18 * (1 - ramp(u, 2.2, 2.8)) : 0;
  const red = done ? "#9aa6bd" : "#ff2d3d";
  const hh = ramp(t, L(136).start - 0.1, L(136).start + 0.3);
  const wave = (k: number) => Math.abs(Math.sin(t * 6 + k));
  const row = [...patchRow(860, 90, 300, 0.42, 4), ...patchRow(860, 1620, 1830, 0.42, 8)]; // at the sides only
  return (
    <Shot
      cam={{ x: 960, y: 560, z: 1 }}
      bgPar={0.3}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={1700} sunY={170} />
          <Hills sky="night" horizon={640} />
          {[180, 480, 1440, 1740].map((x, i) => <House key={x} x={x} y={650} s={0.62} wall={[P.wallB, P.wallA, P.wallC, P.wallD][i]} roof={[P.roofB, P.roofC, P.roofA, P.roofB][i]} lit={1} />)}
        </g>
      }
      world={
        <g>
          <Ground sky="night" y={760} />
          <SoftGlow id="byeglow" x={960} y={920} r={1000} o={0.4} col="#ffd84a" />
          <Patch t={t} spots={row} glow={() => 1} mood={() => "laugh"} hop={(i) => wave(i) * 0.25} />
          <GardenDecor t={t} fenceY={800} night flowers={[[220, 1066], [1180, 1070], [1700, 1066]]} />
          {at(520, 1008 - wave(1) * 20, <Bella t={t} s={1.0} glow={1} mood="laugh" wiggle={1} />)}
          {at(960, 1010 - wave(2) * 30, <Toby t={t} s={1.3} glow={0.5} mood={talk("TOBY", t) > 0 ? "smile" : "laugh"} talk={talk("TOBY", t)} wiggle={1} starLeaf />)}
          {at(1380, 1012 - wave(3) * 34, <Roundy t={t} s={0.9} glow={1} mood="laugh" wiggle={1} />)}
          {at(1530, 720 + Math.sin(t * 6) * 10, <Flicker t={t} s={0.8} face={-1} mood="laugh" />)}
        </g>
      }
      screen={
        <g>
          {btnIn > 0 && btnOut < 1 && (
            <g transform={`translate(960 ${150 - btnOut * 260}) scale(${1.4 * btnIn * (1 - press * 0.08)})`}>
              <SoftGlow id="btnglow" x={0} y={0} r={260} o={0.5} />
              <rect x={-170} y={-40} width={340} height={80} rx={40} fill={red} stroke={done ? "#7c879d" : "#c4101f"} strokeWidth={3} />
              <rect x={-158} y={-32} width={316} height={24} rx={12} fill="#ffffff" opacity={0.18} />
              {done ? <path d="M -128 2 L -112 18 L -88 -12" stroke="#ffffff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
              <text x={done ? 16 : 0} y={12} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={34} fill="#ffffff" stroke="none">
                {done ? "SUBSCRIBED" : "SUBSCRIBE"}
              </text>
              {/* the bell */}
              <g transform={`translate(215 0) rotate(${bell})`}>
                <path d="M -18 14 Q -20 -14 0 -18 Q 20 -14 18 14 Z" fill={P.gold} {...ol(P.gold, 2)} />
                <circle cx={0} cy={18} r={5} fill={P.gold} />
              </g>
              {/* the tapping hand */}
              {hand > 0 && (
                <g transform={`translate(${60 + (1 - hand) * 180} ${52 + (1 - hand) * 120 - press * 10})`} opacity={hand}>
                  <path d="M 0 0 L 0 -30 Q 0 -40 9 -40 Q 18 -40 18 -30 L 18 -6 L 38 -2 Q 50 0 50 14 L 46 44 Q 44 56 30 56 L 6 56 Q -8 56 -12 44 L -20 18 Q -22 8 -12 6 Z" fill="#ffd0ad" {...ol("#ffd0ad", 2.4)} />
                </g>
              )}
              <Burst t={t} at={subT + 1.3} x={0} y={0} r={200} n={10} dur={1.2} />
            </g>
          )}
          {hh > 0 && <TextBubble x={960} y={150} w={640} h={130} text="HAPPY HALLOWEEN!" size={68} pop={hh} col="#ff8a1f" />}
        </g>
      }
    />
  );
};

export const PART9_SHOTS: [number, React.FC<{ t: number }>][] = [
  [T_U9, TreeNight],
  [T_V9, KindnessDay],
  [T_N9, TreeNight],
  [T_X9, Goodbye],
];
export const PART9_END = VO_DURATION;

export const PART9_CUES: Cue[] = [
  c(T_U9, "whoosh-soft", 1, 0.6),
  c(T_U9 + 0.3, "crickets", 8, 0.25),
  c(T_U9 + 0.6, "heavenly-shimmer", 2.5, 0.4),
  c(W(128, "now"), "ding", 1.5, 0.6),
  c(W(128, "now") + 0.05, "sparkle-synth", 1.5, 0.5),
  c(W(129, "star"), "heavenly-shimmer1", 3, 0.6),
  c(W(129, "star") + 0.05, "pop-small", 0.5, 0.6),
  c(L(130).end + 0.1, "whoosh-soft", 1.5, 0.5),
  c(T_V9, "whoosh-soft", 1, 0.6),
  c(T_V9 + 0.3, "tweet", 3, 0.4),
  c(W(131, "Kindness"), "pop", 0.8, 0.7),
  c(W(131, "Halloween"), "sparkle-synth", 1.5, 0.6),
  c(T_N9, "whoosh-soft", 1, 0.5),
  c(T_N9 + 0.3, "crickets", 8, 0.3),
  c(L(132).end + 0.4, "snore-synth", 2.5, 0.25),
  c(T_X9, "whoosh-soft", 1, 0.6),
  c(W(135, "subscribe") - 0.2, "pop", 0.8, 0.8),
  c(W(135, "subscribe") + 1.15, "click", 0.4, 0.8),
  c(W(135, "subscribe") + 1.3, "ding", 1.5, 0.7),
  c(W(135, "Happy"), "cheer", 2.5, 0.35),
  c(L(136).start, "heavenly-shimmer2", 2.5, 0.6),
  ...each([0, 0.4, 0.8].map((d) => L(136).end + d), "pop-small", 0.4, 0.5),
];
