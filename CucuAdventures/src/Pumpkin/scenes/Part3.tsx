import React from "react";
import { Bella, Flicker, Kid, Mayor, Pumpkin, Roundy, Toby } from "../cast";
import { Cue, c, each } from "../cues";
import { Burst, FallingLeaves, Patch, Shot, SoftGlow, TextBubble, Twinkle, at, camAt, patchRow } from "../kit";
import { P, bump, ease, mix, ol, ramp, track } from "../theme";
import { L, S, W, talk } from "../timing";
import { AutumnTree, Bubble, Clouds, Fence, ForestTree, GardenDecor, Ground, Hills, House, LeafLitter, Sky, Vines, VillageBell, Windmill } from "../world";

// Part 3 (2:55 – 5:23): The Night the Lights Went Out.
// N the Mayor's news · O practice on the little hill · P sunset, POOF, lights out · Q the blinking light far away, Toby decides, off he rolls

export const T_N = S(3).start;
export const T_O = L(28).start - 0.15;
export const T_P = L(32).start - 0.15;
export const T_Q = L(37).start - 0.15;

const CLASS = [
  { x: 1000, s: 0.46, col: P.patchB, seed: 101 },
  { x: 160, s: 0.5, col: P.patchA, seed: 102 },
  { x: 1200, s: 0.46, col: P.patchA, seed: 103 },
];

// ---------- N: morning, the bell, the Mayor's news ----------

const DayBg: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Sky sky="day" t={t} sunX={1650} sunY={170} />
    <Clouds sky="day" t={t} />
    <Hills sky="day" horizon={620} />
    <AutumnTree x={90} y={640} s={0.8} palette={1} t={t} />
    <House x={330} y={660} s={0.85} wall={P.wallB} roof={P.roofB} />
    <House x={680} y={640} s={0.75} wall={P.wallA} roof={P.roofA} tall={1.25} />
    <AutumnTree x={930} y={650} s={0.75} palette={2} t={t} />
    <House x={1180} y={650} s={0.8} wall={P.wallC} roof={P.roofC} />
    <AutumnTree x={1800} y={660} s={0.9} palette={0} t={t} />
  </g>
);

const ShotN: React.FC<{ t: number }> = ({ t }) => {
  const ding = W(22, "dingdong");
  const arrive = W(23, "Attention") - 0.3;
  const walk = ease(ramp(t, W(22, "Mayor") - 0.4, arrive));
  const mx = mix(2300, 1500, walk);
  const step = walk > 0 && walk < 1 ? Math.abs(Math.sin(t * 7)) * 12 : 0;
  const bounceAll = L(24).start;
  const allHop = (i: number) => (t > bounceAll && t < L(25).start + 0.3 ? Math.abs(Math.sin((t - bounceAll) * 8 + i)) : 0);
  const roundyHop = t > L(25).start && t < L(25).end ? Math.abs(Math.sin((t - L(25).start) * 9)) : 0;
  const nervous = L(27).start;
  const dreamOn = ramp(t, W(27, "Maybe"), W(27, "Maybe") + 0.35) * (1 - ramp(t, L(27).end + 0.1, L(27).end + 0.4));
  const mTalk = talk("MAYOR", t);
  const cam = camAt(t, [
    [T_N, 1250, 600, 1.0],
    [ding + 0.8, 1300, 640, 1.05],
    [arrive, 1060, 760, 1.12],
    [L(24).end, 960, 760, 1.15],
    [L(25).start + 0.3, 700, 860, 1.6],
    [L(26).start, 700, 860, 1.6],
    [L(26).start + 0.5, 470, 840, 1.55],
    [nervous - 0.2, 470, 840, 1.55],
    [nervous + 0.8, 820, 800, 1.65],
  ]);
  return (
    <Shot
      cam={cam}
      bg={<DayBg t={t} />}
      world={
        <g>
          <Ground sky="day" y={740} />
          <Fence x0={-20} x1={2420} y={790} />
          <GardenDecor t={t} fenceY={790} bushes={[40, 300, 1120, 1420, 1990, 2250]} />
          <VillageBell x={1720} y={800} s={1.0} swing={Math.sin((t - ding) * 9) * 22 * (1 - ramp(t, ding, ding + 2.4)) * (t > ding ? 1 : 0)} />
          <Vines y={1030} />
          <GardenDecor t={t} fenceY={790} flowers={[[60, 1066], [520, 1068], [760, 1066], [1100, 1066], [1380, 1066], [1700, 1066], [2000, 1068]]} />
          {CLASS.map((p, i) => <g key={i}>{at(p.x, 1030 - allHop(i + 3) * 26, <Pumpkin t={t + i} s={p.s} col={p.col} seed={p.seed} mood={t > bounceAll ? "happy" : "smile"} look={[0.7, -0.3]} />)}</g>)}
          {at(400, 1010 - allHop(1) * 34, <Bella t={t} s={0.9} mood={talk("BELLA", t) > 0 ? "smile" : "happy"} talk={talk("BELLA", t)} squash={t > L(26).start && t < L(26).end + 0.4 ? -0.15 : 0} look={[0.7, -0.2]} />)}
          {at(660, 1015 - (allHop(2) * 30 + roundyHop * 50), <Roundy t={t} s={0.72} mood={talk("ROUNDY", t) > 0 ? "smile" : "laugh"} talk={talk("ROUNDY", t)} look={[0.7, -0.3]} />)}
          {at(880, 1015 - allHop(4) * 20, <Toby t={t} s={0.95} mood={t > nervous ? "smile" : "happy"} look={t > nervous ? [-0.3, 0.2] : [0.7, -0.3]} squash={t > nervous && t < W(27, "Maybe") ? 0.1 : 0} />)}
          {at(mx, 1000 - step, <Mayor t={t} s={0.95} mood={mTalk > 0 ? "smile" : "happy"} talk={mTalk} armR={t > W(23, "Attention") && t < W(23, "Great") ? -150 : t > (L(23).end - 0.9) - 0.4 && t < L(23).end + 0.6 ? -120 : -12} armL={t > (L(23).end - 0.9) - 0.4 && t < L(23).end + 0.6 ? 120 : 12} look={[-0.6, 0]} />)}
          {/* Toby's little dream: leading the parade, glowing */}
          {dreamOn > 0 && (
            <g transform={`translate(1020 700) scale(${dreamOn}) translate(-1020 -700)`}>
              <Bubble x={1020} y={700} w={260} h={190} tail={[930, 850]}>
                <rect x={890} y={605} width={260} height={190} fill="#5b3fb8" />
                {[[925, 640], [1110, 630], [1080, 700]].map(([x, y], i) => <Twinkle key={i} x={x} y={y} r={9} rot={t * 50} />)}
                {at(1010, 770, <Pumpkin t={t} s={0.55} col={P.toby} w={0.8} h={0.86} eye={1.35} glow={1} mood="happy" />)}
                <path d="M 1050 700 L 1060 680 L 1070 700 Z" fill={P.gold} {...ol(P.gold, 1.4)} />
              </Bubble>
            </g>
          )}
        </g>
      }
      screen={<TextBubble x={1180} y={140} w={780} h={130} text="GREAT GLOW FESTIVAL!" size={62} pop={ramp(t, W(23, "Great"), W(23, "Great") + 0.35) * (1 - ramp(t, L(24).start + 1, L(24).start + 1.3))} col="#8f4fe0" />}
    />
  );
};

// ---------- O: practice on the little hill, the tumble into the leaves ----------

const hillY = (x: number) => 1000 - 330 * Math.exp(-(((x - 600) / 430) ** 2));
const HILL_D = `M -400 1400 L -400 ${hillY(-400)} ${Array.from({ length: 61 }, (_, i) => {
  const x = -400 + i * 50;
  return `L ${x} ${hillY(x)}`;
}).join(" ")} L 2600 1400 Z`;

const ShotO: React.FC<{ t: number }> = ({ t }) => {
  const bounced = W(28, "bounced");
  const sun = W(28, "sun");
  const tickle = W(28, "tickle");
  const roll = W(30, "rolled");
  const b1 = W(30, "boing", 0);
  const b2 = W(30, "boing", 1);
  const bumpT = W(30, "BUMP");
  const x = track(t, [
    [roll - 0.2, 600],
    [b1, 980],
    [b2, 1260],
    [bumpT, 1500],
  ]);
  const hop = bump(t, bounced, bounced + 0.45) + bump(t, bounced + 0.5, bounced + 0.95) + bump(t, bounced + 1.0, bounced + 1.45);
  const arcs = bump(t, b1 - 0.2, b1 + 0.3) * 90 + bump(t, b2 - 0.2, b2 + 0.3) * 70;
  const buried = t > bumpT ? 1 - ramp(t, L(31).start - 0.1, L(31).start + 0.5) * 0.65 : 0;
  const y = hillY(x) - hop * 50 - arcs + buried * 30;
  const spin = t > roll - 0.2 && t < bumpT ? ((x - 600) / 85) * (180 / Math.PI) : 0;
  const laughing = t > L(29).start;
  const fly = ease(ramp(t, tickle - 0.6, tickle + 0.2));
  const fx = mix(820, x + 40, fly) + (t > L(29).start && t < roll ? Math.sin(t * 22) * 10 : 0);
  const fy = mix(560, y - 210, fly) + Math.sin(t * 6) * 6;
  const fFollow = t > roll - 0.2;
  const cam = camAt(t, [
    [T_O, 640, 640, 1.3],
    [roll - 0.2, 640, 660, 1.3],
    [b1, 980, 760, 1.3],
    [bumpT + 0.4, 1450, 820, 1.6],
    [T_P, 1450, 820, 1.7],
  ]);
  const leafCols = [P.treeLeafA, P.treeLeafB, P.treeLeafC];
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <Sky sky="day" t={t} sunX={1300} sunY={170} />
          <Clouds sky="day" t={t} list={[[300, 160, 0.9], [900, 110, 0.7]]} />
          <Hills sky="day" horizon={640} />
        </g>
      }
      world={
        <g>
          <path d={HILL_D} fill={P.grass} {...ol(P.grass)} />
          <AutumnTree x={180} y={hillY(180)} s={0.9} palette={0} t={t} />
          <AutumnTree x={1900} y={1000} s={0.95} palette={2} t={t} />
          <GardenDecor t={t} fenceY={0} flowers={[[300, hillY(300) + 40, 1], [880, hillY(880) + 30, 1], [1150, hillY(1150) + 30, 1], [1750, 1060, 1.2], [2150, 1050, 1.2]]} />
          <GardenDecor t={t} fenceY={hillY(1050)} bushes={[1050, 2250]} />
          {/* the pile of soft leaves at the bottom */}
          <g>
            {Array.from({ length: 22 }, (_, i) => (
              <path key={i} d="M -18 0 Q 0 -20 18 0 Q 0 20 -18 0 Z" fill={leafCols[i % 3]} {...ol(leafCols[i % 3], 1.6)} transform={`translate(${1500 + ((i * 37) % 200) - 100} ${1000 - ((i * 23) % 60)}) rotate(${i * 47})`} />
            ))}
          </g>
          {at(x, y, <g transform={`rotate(${spin} 0 -80)`}><Toby t={t} s={0.95} mood={laughing ? "laugh" : t > sun ? "happy" : "smile"} talk={talk("TOBY", t)} look={t > sun && t < tickle ? [0.6, -1] : [0, 0]} wiggle={t > L(29).start && t < roll ? 0.8 : 0} squash={-hop * 0.2} /></g>)}
          {/* leaves on top of him after the BUMP */}
          {t > bumpT && (
            <g>
              {Array.from({ length: 14 }, (_, i) => (
                <path key={i} d="M -18 0 Q 0 -20 18 0 Q 0 20 -18 0 Z" fill={leafCols[(i + 1) % 3]} {...ol(leafCols[(i + 1) % 3], 1.6)} transform={`translate(${1500 + ((i * 29) % 180) - 90} ${1010 - ((i * 17) % 40) + (1 - buried) * 20}) rotate(${i * 61})`} />
              ))}
              {[[-20, -150], [24, -158]].map(([dx, dy], i) => <path key={i} d="M -14 0 Q 0 -16 14 0 Q 0 16 -14 0 Z" fill={leafCols[i]} {...ol(leafCols[i], 1.6)} transform={`translate(${x + dx} ${y + dy}) rotate(${30 + i * 70})`} />)}
            </g>
          )}
          <Burst t={t} at={bumpT} x={1500} y={960} r={140} n={10} dur={1.0} col="#ffcb2b" />
          {at(fFollow ? mix(x + 40, x + 150, ramp(t, roll - 0.2, roll + 0.3)) : fx, fFollow ? y - 260 + Math.sin(t * 6) * 8 : fy, <Flicker t={t} s={0.6} face={-1} mood={t > L(29).start ? "laugh" : "happy"} talk={talk("FLICKER", t)} />)}
        </g>
      }
    />
  );
};

// ---------- P: sunset, a cold wind, the lights flicker … POOF! ----------

const BACK = patchRow(860, 120, 1300, 0.5, 4); // ends well left of the Mayor (x 1460), so nobody stands behind him
const P_BELLA: [number, number] = [430, 1000];
const P_ROUNDY: [number, number] = [720, 1012];
const P_TOBY: [number, number] = [1010, 1015];
const P_MAYOR: [number, number] = [1460, 1000];

const ShotP: React.FC<{ t: number }> = ({ t }) => {
  const purple = ramp(t, W(32, "purple") - 0.5, W(32, "purple") + 1.5);
  const wind = ramp(t, W(32, "wind") - 0.2, W(32, "wind") + 0.6) * (1 - ramp(t, W(32, "POOF") + 1.5, W(32, "POOF") + 3));
  const once = W(32, "once");
  const twice = W(32, "twice");
  const poof = W(32, "POOF");
  const g = t > poof ? 1 - ramp(t, poof, poof + 0.15) : 1 - bump(t, once, once + 0.35) * 0.85 - bump(t, twice, twice + 0.35) * 0.85;
  const dark = ramp(t, poof, poof + 0.2) * 0.4;
  const jump = bump(t, L(35).start + 0.6, L(35).start + 1.6) * 160;
  const scared = t > poof;
  const mTalk = talk("MAYOR", t);
  const mayorX = P_MAYOR[0] + (t > L(36).start ? Math.sin(t * 30) * 3 : 0);
  const cam = camAt(t, [
    [T_P, 960, 640, 1.0],
    [poof + 0.3, 960, 680, 1.05],
    [L(33).start, 500, 850, 1.5],
    [L(34).start, 740, 860, 1.6],
    [L(35).start, 1000, 720, 1.1],
    [L(36).start + 0.2, 1400, 780, 1.45],
  ]);
  const pumpkinsLit = (
    <g>
      <Patch t={t} spots={BACK} glow={() => g} mood={() => (scared ? "scared" : "happy")} />
      {at(P_BELLA[0], P_BELLA[1], <Bella t={t} s={0.9} glow={g} mood={scared ? "scared" : "happy"} talk={talk("BELLA", t)} />)}
      {at(P_ROUNDY[0], P_ROUNDY[1], <Roundy t={t} s={0.72} glow={g} mood={scared ? "scared" : "laugh"} talk={talk("ROUNDY", t)} />)}
      {at(P_TOBY[0], P_TOBY[1], <Toby t={t} s={0.95} mood={scared ? "wow" : "smile"} look={scared ? [0, -0.5] : [-0.6, 0]} />)}
    </g>
  );
  const eyes = (
    <g>
      {BACK.map((p, i) => <g key={i}>{at(p.x, p.y, <Pumpkin t={t + i * 0.37} s={p.s} col={p.col} w={p.w} h={p.h} pear={p.pear} seed={p.seed} eyesOnly look={[0.2, 0]} />)}</g>)}
      {at(P_BELLA[0], P_BELLA[1], <Bella t={t} s={0.9} eyesOnly />)}
      {at(P_ROUNDY[0], P_ROUNDY[1], <Roundy t={t} s={0.72} eyesOnly look={[0, 0.5]} />)}
      {at(P_TOBY[0], P_TOBY[1], <Toby t={t} s={0.95} eyesOnly look={[0, -0.5]} />)}
      {at(mayorX, P_MAYOR[1], <Mayor t={t} s={0.9} hop={jump} eyesOnly />)}
    </g>
  );
  return (
    <Shot
      cam={cam}
      bg={
        <g>
          <Sky sky="dusk" t={t} sunX={1500} sunY={260 + purple * 120} />
          {purple > 0 && <g opacity={purple}><Sky sky="night" t={t} sunX={300} sunY={170} moon={false} /></g>}
          <Clouds sky="dusk" t={t} list={[[340, 170, 0.8], [980, 120, 0.7]]} />
          <Hills sky="dusk" horizon={620} />
          <House x={420} y={650} s={0.7} wall={P.wallD} roof={P.roofB} lit={g} />
          <House x={1240} y={645} s={0.68} wall={P.wallA} roof={P.roofC} lit={g} tall={1.15} />
          <AutumnTree x={1560} y={650} s={0.8} palette={1} t={t} />
        </g>
      }
      world={
        <g>
          <Ground sky="dusk" y={760} />
          <Fence x0={-20} x1={2420} y={800} />
          <GardenDecor t={t} fenceY={800} bushes={[60, 330, 620, 900, 1180, 1520, 1990, 2250]} />
          <Vines y={1040} />
          <GardenDecor t={t} fenceY={800} flowers={[[160, 1066], [580, 1068], [870, 1066], [1160, 1068], [1560, 1066], [1900, 1066]]} />
          {pumpkinsLit}
          {at(mayorX, P_MAYOR[1], <Mayor t={t} s={0.9} mood={scared ? "scared" : "happy"} talk={mTalk} hop={jump} armL={jump > 20 || mTalk > 0 ? 150 : 12} armR={jump > 20 || mTalk > 0 ? -150 : -12} />)}
          {/* lights out: a purple-dark veil, then only the eyes shine */}
          {dark > 0 && <rect x={-600} y={-400} width={3200} height={2000} fill="#2a1a6a" opacity={dark} />}
          {dark > 0.3 && eyes}
          {at(P_TOBY[0] + 120, P_TOBY[1] - 230 + Math.sin(t * 6) * 8, <Flicker t={t} s={0.55} face={-1} mood={scared ? "wow" : "happy"} />)}
        </g>
      }
      screen={
        wind > 0 ? (
          <g transform="rotate(-90 960 540)" opacity={wind}>
            <FallingLeaves t={t} n={22} x0={420} x1={1500} y0={-520} y1={1600} speed={3} />
          </g>
        ) : null
      }
    />
  );
};

// ---------- Q: the blinking light far away, Toby decides, off he rolls ----------

const Q_BELLA: [number, number] = [260, 1005];
const Q_MAYOR: [number, number] = [520, 995];
const Q_TOBY: [number, number] = [1100, 1012];
const WM: [number, number] = [1580, 560]; // the windmill on the far hill (background)
const TB: [number, number] = [830, 735]; // Toby's thought bubble

const ShotQ: React.FC<{ t: number }> = ({ t }) => {
  const blinks = [W(37, "blink", 0), W(37, "blink", 1), W(37, "blink", 2)];
  const blinkO = Math.max(0.25 + 0.25 * Math.sin(t * 5), ...blinks.map((b) => bump(t, b - 0.05, b + 0.45)));
  const far = W(37, "Far");
  const kids = W(41, "children");
  const thinkOn = ramp(t, kids - 0.2, kids + 0.2) * (1 - ramp(t, L(42).start, L(42).start + 0.3));
  const go = W(45, "rolled");
  const rollX = t > go ? track(t, [
    [go, Q_TOBY[0]],
    [L(45).end, 2500],
  ]) : Q_TOBY[0];
  const spin = ((rollX - Q_TOBY[0]) / 85) * (180 / Math.PI);
  const tTalk = talk("TOBY", t);
  const mTalk = talk("MAYOR", t);
  const cam = camAt(t, [
    [T_Q, 900, 780, 1.2],
    [far - 0.2, 900, 780, 1.2],
    [far + 1.4, 1450, 500, 1.9],
    [L(38).start - 0.2, 1450, 500, 1.9],
    [L(38).start + 0.4, 1150, 860, 1.7],
    [L(40).start - 0.2, 1150, 860, 1.7],
    [L(40).start + 0.4, 760, 840, 1.35],
    [L(40).end, 760, 840, 1.35],
    [L(41).start + 0.6, 1150, 860, 1.7],
    [L(43).start - 0.2, 1150, 860, 1.7],
    [L(43).start + 0.3, 640, 840, 1.3],
    [L(43).end, 640, 840, 1.3],
    [L(44).start + 0.3, 1150, 860, 1.7],
    [go, 1150, 860, 1.7],
    [L(45).end, 1700, 720, 1.15],
  ]);
  return (
    <Shot
      cam={cam}
      bgPar={0.6}
      bg={
        <g>
          <Sky sky="night" t={t} sunX={300} sunY={170} />
          <Clouds sky="night" t={t} list={[[700, 140, 0.7], [1300, 100, 0.6]]} />
          <Hills sky="night" horizon={640} />
          <Windmill x={WM[0]} y={WM[1] + 10} s={0.36} spin={0} />
          <SoftGlow id="wmblink" x={WM[0]} y={WM[1] - 70} r={170} o={blinkO} />
          <circle cx={WM[0]} cy={WM[1] - 70} r={14} fill={P.glowHi} opacity={blinkO} />
          <Twinkle x={WM[0]} y={WM[1] - 70} r={30 * blinkO} o={blinkO} rot={t * 40} col="#fff6b0" />
          {[300, 480, 660, 860, 1060, 1260, 1800, 1980, 2160].map((x, i) => (
            <ForestTree key={x} x={x} y={690 + (i % 2) * 14} s={0.4 + (i % 3) * 0.05} col={["#7a52c8", "#6a48b8", "#8a5ad8"][i % 3]} trunk="#4a3488" />
          ))}
        </g>
      }
      world={
        <g>
          <Ground sky="night" y={760} />
          <path d="M 1000 1080 Q 1300 880 1700 820 Q 2100 780 2600 800 L 2600 860 Q 2100 840 1720 880 Q 1360 940 1160 1080 Z" fill="#c9a3e0" stroke="#a37fc8" strokeWidth={2.6} />
          <GardenDecor t={t} fenceY={770} night bushes={[120, 420, 760, 1300, 2000]} flowers={[[40, 1066], [760, 1066], [1300, 1066], [1880, 1066]]} />
          <LeafLitter y0={1040} y1={1070} n={8} seed={5} />
          {at(Q_BELLA[0], Q_BELLA[1], <Bella t={t} s={0.85} mood={t > L(43).start - 0.1 && t < L(43).end + 0.5 ? "wow" : "scared"} talk={talk("BELLA", t)} look={[0.8, 0]} />)}
          {at(Q_MAYOR[0] + (t > L(40).start && t < L(40).end ? Math.sin(t * 34) * 4 : 0), Q_MAYOR[1], <Mayor t={t} s={0.82} mood={mTalk > 0 ? "scared" : "sad"} talk={mTalk} armL={mTalk > 0 ? 140 : 12} armR={mTalk > 0 ? -140 : -12} look={[0.6, 0]} />)}
          {at(rollX, Q_TOBY[1], <g transform={`rotate(${spin} 0 -80)`}><Toby t={t} s={0.95} mood={t > L(42).start ? (tTalk > 0 ? "smile" : "happy") : t > L(41).start ? "think" : "wow"} talk={tTalk} look={t < L(41).start ? [0.8, -0.8] : t < L(42).start ? [0, 0.3] : [0.4, -0.4]} /></g>)}
          {at(t > go ? rollX + 130 : Q_TOBY[0] + 130, Q_TOBY[1] - 240 + Math.sin(t * 6) * 8, <Flicker t={t} s={0.6} face={t > go ? 1 : -1} talk={talk("FLICKER", t)} mood={t > go ? "happy" : "smile"} />)}
          {t > go && <SoftGlow id="trail" x={rollX + 130} y={Q_TOBY[1] - 200} r={160} o={0.6} col={P.flyBulb} />}
          {/* Toby thinks of the children waiting for Halloween (full colour) */}
          {thinkOn > 0 && (
            // left of Toby and below the top edge in his close-up (cam 1150, 860, ×1.7), clear of Flicker on his right
            <g transform={`translate(${TB[0]} ${TB[1]}) scale(${thinkOn}) translate(${-TB[0]} ${-TB[1]})`}>
              <Bubble x={TB[0]} y={TB[1]} w={360} h={230} tail={[1030, 860]}>
                <rect x={TB[0] - 180} y={TB[1] - 115} width={360} height={230} fill="#8fd3ff" />
                <rect x={TB[0] - 180} y={TB[1] + 50} width={360} height={70} fill={P.grass} />
                {at(TB[0] - 105, TB[1] + 95, <Kid t={t} s={0.55} c="witch" mood="sad" basket seed={1} />)}
                {at(TB[0], TB[1] + 95, <Kid t={t} s={0.55} c="hero" mood="sad" seed={2} />)}
                {at(TB[0] + 105, TB[1] + 95, <Kid t={t} s={0.55} c="pirate" mood="sad" basket seed={3} />)}
              </Bubble>
            </g>
          )}
        </g>
      }
    />
  );
};

export const PART3_SHOTS: [number, React.FC<{ t: number }>][] = [
  [T_N, ShotN],
  [T_O, ShotO],
  [T_P, ShotP],
  [T_Q, ShotQ],
];
export const PART3_END = S(4).start;

export const PART3_CUES: Cue[] = [
  // N
  c(T_N, "whoosh-soft", 1, 0.7),
  c(T_N + 0.3, "tweet", 2.5, 0.4),
  c(W(22, "dingdong") - 0.05, "dingdong", 3.5, 1),
  ...each([0, 1, 2].map((n) => W(22, "squeak", n)), "squeak", 0.6, 0.7),
  ...each([0, 1, 2, 3].map((n) => W(22, "Mayor") + 0.6 + n * 0.45), "squeak1", 0.5, 0.4),
  c(W(23, "Attention"), "ding", 1.2, 0.6),
  c(W(23, "Great"), "pop", 1, 0.8),
  c((L(23).end - 0.9), "sparkle-synth", 1.5, 0.6),
  ...each([0, 0.25, 0.5, 0.75].map((d) => L(24).start + d), "boing", 0.5, 0.35),
  ...each([0, 0.35, 0.7].map((d) => L(25).start + d), "pop-small", 0.5, 0.6),
  c(W(27, "Maybe"), "pop", 0.8, 0.6),
  c(W(27, "night"), "heavenly-shimmer", 2.5, 0.5),
  // O
  c(T_O, "whoosh-soft", 1, 0.6),
  ...each([0, 0.5, 1.0].map((d) => W(28, "bounced") + d), "boing", 0.5, 0.45),
  c(W(28, "sun"), "ding-synth", 1.5, 0.5),
  c(W(28, "tickle") - 0.5, "whoosh-soft", 0.8, 0.5),
  ...each([0, 0.5, 1.0].map((d) => L(29).start + d), "pop-small-synth", 0.4, 0.55),
  c(W(30, "rolled"), "whoosh", 1, 0.5),
  c(W(30, "boing", 0), "boing", 0.7, 0.7),
  c(W(30, "boing", 1), "boing", 0.7, 0.7),
  c(W(30, "BUMP"), "thud-synth", 0.8, 0.7),
  c(W(30, "BUMP") + 0.05, "swipe", 0.8, 0.6),
  c(L(31).start, "pop", 0.8, 0.6),
  // P
  c(T_P, "whoosh-soft", 1, 0.6),
  c(W(32, "wind") - 0.3, "tunnel-wind", 4, 0.5),
  c(W(32, "once"), "click-synth", 0.4, 0.7),
  c(W(32, "twice"), "click-synth1", 0.4, 0.7),
  c(W(32, "POOF") - 0.05, "power-down-synth1", 1.6, 0.8),
  c(L(33).start, "gasp", 1, 0.5),
  c(L(35).start + 0.6, "squeak", 0.6, 0.8),
  c(L(35).start + 1.5, "thud-synth", 0.6, 0.5),
  c(L(36).start, "crickets", 8, 0.3),
  // Q
  c(T_Q, "whoosh-soft", 1, 0.5),
  ...each([0, 1, 2].map((n) => W(37, "blink", n)), "ding-synth1", 0.8, 0.45),
  c(L(39).start, "pop-small", 0.6, 0.5),
  c(W(41, "children"), "pop", 0.8, 0.6),
  c(L(42).start, "ding", 1.2, 0.5),
  c(L(44).end - 0.3, "sparkle-synth", 1.5, 0.5),
  c(W(45, "rolled"), "whoosh", 1, 0.6),
  ...each([0, 1, 2].map((n) => W(45, "roll", n)), "pop-small-synth", 0.4, 0.5),
  c(W(45, "adventure"), "heavenly-shimmer1", 3, 0.6),
];

