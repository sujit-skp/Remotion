// Story 10 · The Tiny Mouse Who Saved the King of the Jungle — the film, one timeline timed off voiceover.json.
// Parts are windows of it (PART_ENDS); each part ends in a quiet gap at a scene boundary.
//   Part 1 (0:00–1:52): cold open (s5 close-up, ACHOO) → swirl → s1 jungle: butterflies, Leo walks in, roar,
//   monkeys + deer greet him, "Your king is here!", Leo loves sleeping (thought bubbles), stretch + yawn,
//   nap under his tree (Zzz, snore), "Well... almost nobody" (Milo's ears peek from the grass).
import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Leo, leoLieAt } from "../characters/leo/Leo";
import { Milo } from "../characters/milo/Milo";
import type { ExprName } from "../characters/exprs";
import { RimDefs } from "../characters/rig";
import { TITLE_FONT, ease, ramp } from "../characters/theme";
import { Deer, LeafBasket, Monkey, MouseHole, OneBerry } from "./friends";
import { CUES, FPS, LINES, gapBefore, lineAt, lineEnd, lineWith, talkOf, wordAt } from "./timing";
import { Bird, Butterfly, FallingLeaves, Rock } from "./world";

const W = 1920;
const H = 1080;
export const FILM_SEC = LINES[LINES.length - 1].end + 2.4;

// ---------------------------------------------------------------- lines (found by their words)
const L = {
  hook: lineWith("What would you do"),
  today: lineWith("Today, the biggest lion"),
  deep: lineWith("Deep inside a beautiful"),
  butterflies: lineWith("Butterflies danced"),
  spot: lineWith("Can you find the blue butterfly"),
  leo: lineWith("mighty lion named Leo"),
  big: lineWith("biggest and strongest"),
  fur: lineWith("golden-orange fur"),
  roar: lineWith("Can you roar like Leo"),
  wow: lineWith("what a mighty roar"),
  respected: lineWith("All the animals respected"),
  monkeys: lineWith("monkeys waved"),
  king: lineWith("Your king is here"),
  oneThing: lineWith("one little thing about Leo"),
  loved: lineWith("Leo loved sleeping"),
  morning: lineWith("sleeping in the morning"),
  everyAft: lineWith("Every afternoon, after a big lunch"),
  yawnPill: lineWith("stretch and yawn like Leo"),
  better: lineWith("Ah, that's better"),
  snore: lineWith("can you hear him"),
  dared: lineWith("Nobody dared"),
  almost: lineWith("almost nobody"),
  milo: lineWith("lived a tiny mouse named Milo"),
};
export const PART_ENDS = [gapBefore(L.milo)];

// ---------------------------------------------------------------- shared bits
const at = (x: number, y: number, el: React.ReactNode) => <g transform={`translate(${x} ${y})`}>{el}</g>;
type Cam = [number, number, number];

/** A still camera on a set + an svg layer in the same world coordinates (1920×1080 set). */
const Shot: React.FC<{ set: string; cam: Cam; shake?: number; children: React.ReactNode }> = ({ set, cam, shake = 0, children }) => {
  const [z, cx, cy] = cam;
  const tf = `translate(${W / 2 + shake} ${H / 2}) scale(${z}) translate(${-cx} ${-cy})`;
  return (
    <AbsoluteFill style={{ overflow: "hidden", background: "#9fe0ff" }}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <RimDefs />
        <g transform={tf}>
          <image href={staticFile(`lion/sets/${set}.svg`)} x={0} y={0} width={W} height={H} preserveAspectRatio="xMidYMid slice" />
          {children}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

/** Big comic word that pops in and floats. */
const Pow: React.FC<{ text: string; x: number; y: number; t0: number; now: number; dur?: number; size?: number; color?: string }> = ({ text, x, y, t0, now, dur = 1.4, size = 150, color = "#ffd23d" }) => {
  const u = now - t0;
  if (u < 0 || u > dur) return null;
  const s = u < 0.18 ? ease(u / 0.18) * 1.15 : 1.15 - 0.15 * Math.min(1, (u - 0.18) / 0.2);
  const o = u > dur - 0.25 ? (dur - u) / 0.25 : 1;
  return (
    <g transform={`translate(${x} ${y - u * 30}) scale(${s}) rotate(-6)`} opacity={o}>
      <text textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={size} fill={color} stroke="#7a2e12" strokeWidth={14} paintOrder="stroke" strokeLinejoin="round">
        {text}
      </text>
    </g>
  );
};

/** Join-in pill (top centre, clear of the watermark and faces). */
const Pill: React.FC<{ text: string; t0: number; t1: number; now: number }> = ({ text, t0, t1, now }) => {
  if (now < t0 || now > t1) return null;
  const s = Math.min(1, ease((now - t0) / 0.3));
  const o = Math.min(1, (t1 - now) / 0.3);
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 70,
          left: "50%",
          transform: `translateX(-50%) scale(${s})`,
          opacity: o,
          background: "#ff8b79",
          color: "#ffffff",
          fontFamily: TITLE_FONT,
          fontWeight: 800,
          fontSize: 64,
          padding: "10px 46px",
          borderRadius: 60,
          border: "6px solid #ffffff",
          boxShadow: "0 8px 0 rgba(122,46,18,0.35)",
          whiteSpace: "nowrap",
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

/** Burned-in subtitles: short chunks, cream text, dark outline; `top` keeps them off a close-up face. */
const Subtitles: React.FC<{ now: number; top: boolean }> = ({ now, top }) => {
  const c = CUES.find((q) => now >= q.s - 0.05 && now <= q.e + 0.25);
  if (!c) return null;
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          [top ? "top" : "bottom"]: top ? 175 : 42,
          textAlign: "center",
          fontFamily: TITLE_FONT,
          fontWeight: 800,
          fontSize: 58,
          color: "#fff6dc",
          WebkitTextStroke: "11px #3b1a0e",
          paintOrder: "stroke fill",
          textShadow: "0 5px 8px rgba(0,0,0,0.35)",
        }}
      >
        {c.text}
      </div>
    </AbsoluteFill>
  );
};

const Zzz: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g fontFamily={TITLE_FONT} fontWeight={800} fill="#ffffff" stroke="#5a7bd8" strokeWidth={4 * s} paintOrder="stroke">
    {[0, 1, 2].map((i) => {
      const u = (t * 0.45 + i / 3) % 1;
      return (
        <text key={i} x={x + u * 80 * s + i * 10 * s} y={y - u * 130 * s} fontSize={(38 + i * 14) * s} opacity={Math.sin(u * Math.PI)}>
          z
        </text>
      );
    })}
  </g>
);

/** A thought cloud with a little icon (pops in at t0). */
const Thought: React.FC<{ x: number; y: number; t0: number; now: number; icon: "sunrise" | "sun" | "lunch"; t1: number; s?: number }> = ({ x, y, t0, now, icon, t1, s: k = 1 }) => {
  if (now < t0 || now > t1) return null;
  const s = k * Math.min(1, ease((now - t0) / 0.3)) * Math.min(1, (t1 - now) / 0.25);
  const OL = "#40150e";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -88 30 C -116 30 -120 -6 -96 -14 C -104 -46 -66 -64 -44 -46 C -34 -78 18 -80 30 -50 C 52 -70 92 -56 90 -24 C 116 -20 116 26 88 30 Z" fill="#ffffff" stroke={OL} strokeWidth={5} />
      {icon === "sunrise" && (
        <g>
          <path d="M -46 16 A 40 40 0 0 1 34 16 Z" fill="#ffb13d" stroke={OL} strokeWidth={4} />
          <line x1={-64} y1={16} x2={52} y2={16} stroke="#57b947" strokeWidth={8} strokeLinecap="round" />
          {[-60, -30, 0, 30, 60].map((a) => (
            <line key={a} transform={`rotate(${a} -6 16)`} x1={-6} y1={-34} x2={-6} y2={-48} stroke="#ffb13d" strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      )}
      {icon === "sun" && (
        <g>
          <circle cx={-4} cy={-8} r={26} fill="#ffd23d" stroke={OL} strokeWidth={4} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
            <line key={a} transform={`rotate(${a} -4 -8)`} x1={-4} y1={-42} x2={-4} y2={-54} stroke="#ffb13d" strokeWidth={6} strokeLinecap="round" />
          ))}
        </g>
      )}
      {icon === "lunch" && (
        <g>
          <ellipse cx={-4} cy={10} rx={50} ry={14} fill="#ffffff" stroke={OL} strokeWidth={4} />
          <path d="M -40 4 C -40 -30 32 -30 32 4 Z" fill="#ff8b79" stroke={OL} strokeWidth={4} />
          <circle cx={-14} cy={-12} r={5} fill="#ffffff" />
        </g>
      )}
      <circle cx={-70} cy={52} r={11} fill="#ffffff" stroke={OL} strokeWidth={4} />
      <circle cx={-86} cy={76} r={6} fill="#ffffff" stroke={OL} strokeWidth={3} />
    </g>
  );
};

// ---------------------------------------------------------------- Part 1 · timing
const T_SNEEZE = 2.6;
const T_SWIRL = lineEnd(L.hook) - 0.05;
const T_WALK_IN = lineAt(L.leo) - 0.3;
const T_MED = lineAt(L.big) - 0.15;
const T_LEO_STOP = Math.min(wordAt(L.leo, "Leo") + 0.6, T_MED - 0.25);
const T_ROAR = lineEnd(L.roar) + 0.25;
const T_YAWN = wordAt(L.loved, "sleeping");
const T_STRETCH = wordAt(L.everyAft, "stretch");
const T_TO_TREE = lineAt(L.everyAft) + 0.4; // Leo walks from the path up to the tree
const T_AT_TREE = T_TO_TREE + 2.4;
const T_ARMS = lineAt(L.yawnPill) + 1.0; // arms up high + yawn (with the kids)
const T_SIT = lineEnd(L.better) - 0.4; // sits down against the tree
const T_PEEK = wordAt(L.almost, "almost");

// Part 1 places in set s1: Leo's spot on the path, and his nap spot under the tree
const PATH: [number, number] = [690, 975];
const TREE: [number, number] = [690, 828];
/** where the sleeping Zzz float up from (above lying Leo's head) */
const ZZZ = leoLieAt([600, 700], PATH[0], TREE[1], 0.8);
const MONKEYS: [number, number][] = [
  [1210, 470],
  [1300, 452],
];
const DEER: [number, number] = [1620, 905];

/** Part 1 · cold open: close on sleeping Leo's face (set s2 behind), Milo tiptoes along his nose; ACHOO; freeze. */
const ColdOpen: React.FC<{ now: number }> = ({ now }) => {
  const k = 3.2;
  const X0 = 1330;
  const Y0 = 2240;
  const noseTop = Y0 - (1568 - 452) * (700 / 1538) * k;
  const build = ramp(now, T_SNEEZE - 1.1, T_SNEEZE - 0.05);
  const after = now >= T_SNEEZE;
  const fly = ramp(now, T_SNEEZE, T_SNEEZE + 0.75);
  const freeze = now > T_SNEEZE + 0.75;
  const walkX = interpolate(now, [0, T_SNEEZE - 1.1], [X0 + 60, X0 - 10], { extrapolateRight: "clamp" });
  const mx = after ? walkX - 330 * ease(fly) : walkX;
  const my = after ? noseTop - 250 * Math.sin(fly * Math.PI * 0.62) : noseTop + 4;
  const spin = after ? -140 * ease(fly) : 0;
  const leoExpr: ExprName = after ? (now < T_SNEEZE + 0.35 ? "sneeze" : "surprised") : "sleep";
  const drift = freeze ? (now - T_SNEEZE - 0.75) * 6 : 0;
  return (
    <Shot set="s2" cam={[1.35 + drift * 0.004, 960 - 260 * 0.35, 540 - 240 * 0.35]} shake={after && now < T_SNEEZE + 0.35 ? Math.sin(now * 90) * 10 : 0}>
      {at(X0, Y0 + (build > 0 && !after ? -build * 14 : 0), <Leo s={k} expr={leoExpr} look={after ? [-0.7, -0.8] : undefined} t={now} headTilt={after && now < T_SNEEZE + 0.3 ? -4 : 0} />)}
      <g transform={`translate(${mx} ${my}) rotate(${spin} 0 -50)`}>
        <Milo s={1.25} view="side" flip walk={after ? undefined : now} expr={after ? "surprised" : "curious"} armL={after ? 60 : 0} t={now} />
      </g>
      <Butterfly x={1050 + Math.sin(now * 1.4) * 40} y={420 + Math.cos(now * 1.9) * 24} s={1} t={now} />
      <Pow text="ACHOO!" x={560} y={640} t0={T_SNEEZE} now={now} dur={1.6} size={170} />
    </Shot>
  );
};

/** Part 1 · Leo's tree glade (set s1). Cuts between still shots; Leo acts on the narration. */
const Glade: React.FC<{ now: number }> = ({ now }) => {
  const roaring = now >= T_ROAR && now < T_ROAR + 1.6;
  const shake = roaring ? Math.sin(now * 70) * 9 * (1 - (now - T_ROAR) / 1.6) : 0;
  // ---- camera (cuts on lines; no pans)
  const WIDE: Cam = [1, 960, 540];
  let cam: Cam = WIDE;
  if (now >= lineAt(L.butterflies) - 0.1 && now < lineAt(L.spot) - 0.1) cam = [1.6, 1180, 660]; // the flowers and butterflies
  else if (now >= T_MED && now < lineAt(L.fur) - 0.1) cam = [1.55, 700, 690]; // Leo full figure
  else if (now >= lineAt(L.fur) - 0.1 && now < lineAt(L.roar) - 0.1) cam = [2.2, 690, 600]; // Leo close: fur, mane
  else if (now >= lineAt(L.roar) - 0.1 && now < lineAt(L.wow) - 0.1) cam = [1.22, 790, 600];
  else if (now >= lineAt(L.monkeys) - 0.1 && now < lineAt(L.king) - 0.1) cam = [1.35, 1205, 650]; // monkeys + deer
  else if (now >= lineAt(L.king) - 0.1 && now < lineAt(L.oneThing) - 0.1) cam = [1.55, 700, 690];
  else if (now >= lineAt(L.loved) - 0.1 && now < lineAt(L.everyAft) - 0.1) cam = [1.55, 700, 690];
  else if (now >= lineAt(L.yawnPill) - 0.1 && now < lineAt(L.snore) - 0.1) cam = [1.25, 790, 548]; // Leo by his tree, full figure, clear of the pill
  else if (now >= lineAt(L.snore) - 0.1 && now < lineAt(L.dared) - 0.1) cam = [1.3, 820, 600];
  // ---- Leo
  const walking = now >= T_WALK_IN && now < T_LEO_STOP;
  const toTree = now >= T_TO_TREE && now < T_AT_TREE;
  const lx = interpolate(now, [T_WALK_IN, T_LEO_STOP], [-200, PATH[0]], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ly = interpolate(now, [T_TO_TREE, T_AT_TREE], [PATH[1], TREE[1]], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const asleep = now >= T_SIT + 0.5;
  const sitting = now >= T_SIT;
  let expr: ExprName = "neutral";
  if (roaring) expr = "roar";
  else if (now >= lineAt(L.fur)) expr = "happy";
  if (now >= lineAt(L.monkeys) - 0.1) expr = "happy";
  if (now >= T_YAWN && now < T_YAWN + 1.4) expr = "yawn";
  if (now >= lineAt(L.morning) && now < lineAt(L.everyAft)) expr = Math.sin(now * 2.2) > 0.4 ? "sleep" : "neutral"; // nodding off
  if (now >= T_ARMS && now < T_ARMS + 2.2) expr = "yawn";
  if (asleep) expr = "sleep";
  const stretchUp = now >= T_STRETCH && now < T_STRETCH + 1.4 ? 120 : 0;
  const armsUp = now >= T_ARMS && now < T_ARMS + 2.2 ? 125 : 0;
  const waveR = now >= lineAt(L.king) && now < lineEnd(L.king) ? 110 : now >= lineAt(L.wow) && now < lineAt(L.monkeys) ? 105 : 0;
  const arm = Math.max(stretchUp, armsUp);
  const shown = now >= T_WALK_IN;
  let leoEl: React.ReactNode = null;
  if (shown) {
    if (walking) leoEl = at(lx, PATH[1], <Leo s={0.8} view="side" flip walk={now} expr="happy" t={now} />);
    else
      leoEl = at(
        PATH[0],
        toTree || now >= T_AT_TREE ? ly : PATH[1],
        <Leo
          s={0.8}
          expr={expr}
          lie={sitting}
          walk={toTree ? now : undefined}
          armL={roaring ? 35 : arm}
          armR={sitting ? 0 : roaring ? 35 : Math.max(arm, waveR)}
          headTilt={0}
          talk={talkOf(now, "LEO")}
          t={now}
        />,
      );
  }
  const birdsOff = Math.max(0, now - T_ROAR);
  const monkeyIn = ramp(now, lineAt(L.respected) - 0.3, lineAt(L.respected) + 0.5);
  const bow = now >= wordAt(L.monkeys, "bowed") ? Math.min(1, (now - wordAt(L.monkeys, "bowed")) / 0.5) * (now < lineEnd(L.king) ? 1 : Math.max(0, 1 - (now - lineEnd(L.king)) / 0.6)) : 0;
  const wave = now >= wordAt(L.monkeys, "waved") && now < lineEnd(L.king) + 1 ? 1 : 0;
  const peek = ramp(now, T_PEEK, T_PEEK + 0.5);
  return (
    <Shot set="s1" cam={cam} shake={shake}>
      <Bird x={-100 + ((now * 70) % 2300)} y={170 + Math.sin(now) * 20} s={0.8} t={now} />
      <Bird x={-300 + ((now * 70) % 2300)} y={220 + Math.sin(now + 1) * 20} s={0.6} t={now + 0.3} color="#ffcf3d" />
      {now >= T_ROAR && now < T_ROAR + 6 && (
        <>
          <Bird x={820 + birdsOff * 260} y={260 - birdsOff * 160} s={0.7} t={now} color="#3ec8ff" />
          <Bird x={760 - birdsOff * 240} y={300 - birdsOff * 170} s={0.6} t={now + 0.2} color="#ff6fb0" flip />
          <FallingLeaves x={300} y={150} w={900} h={700} t={now - T_ROAR} n={8} />
        </>
      )}
      {/* monkeys on the branch (climb into view), deer by the bushes */}
      {monkeyIn > 0 && now < T_SIT + 2 && cam[0] < 1.5 && (
        <g>
          {at(MONKEYS[0][0], MONKEYS[0][1] + (1 - ease(monkeyIn)) * 60, <Monkey s={0.75} t={now} wave={wave} />)}
          {at(MONKEYS[1][0], MONKEYS[1][1] + (1 - ease(monkeyIn)) * 60, <Monkey s={0.7} t={now} seed={2} wave={wave * 0.7} flip />)}
        </g>
      )}
      {monkeyIn > 0 && now < T_SIT + 2 && cam[1] + 960 / cam[0] > DEER[0] + 120 && at(DEER[0] + (1 - ease(monkeyIn)) * 300, DEER[1], <Deer s={0.62} t={now} bow={bow} flip />)}
      {leoEl}
      {asleep && <Zzz x={ZZZ[0]} y={ZZZ[1]} t={now} />}
      {/* Milo's ears peeking out of the grass (right), for "almost nobody" */}
      {peek > 0 && now < PART_ENDS[0] + 1 && (
        <g>
          <clipPath id="peek">
            <rect x={1300} y={700} width={300} height={232} />
          </clipPath>
          <g clipPath="url(#peek)">{at(1440, 932 + (1 - ease(peek)) * 60 + 26, <Milo s={0.9} view="side" flip expr="curious" t={now} />)}</g>
        </g>
      )}
      <Butterfly x={1180 + Math.sin(now * 0.9) * 220} y={640 + Math.sin(now * 1.7) * 70} s={1.1} t={now} rot={Math.sin(now) * 12} />
      <Butterfly x={330 + Math.cos(now * 1.1) * 60} y={720 + Math.sin(now * 1.3) * 30} s={0.7} t={now + 0.4} color="#ff8bd0" />
      <Butterfly x={1600 + Math.sin(now * 1.2) * 50} y={560 + Math.cos(now * 1.6) * 40} s={0.6} t={now + 0.8} color="#ffb13d" />
      <Pow text="ROAR!" x={1150} y={560} t0={T_ROAR} now={now} dur={1.5} size={160} color="#ff9a3d" />
      {/* "sleeping in the morning / afternoon / lunch" thought clouds over Leo */}
      <Thought x={850} y={480} s={0.6} t0={wordAt(L.morning, "morning")} t1={lineAt(L.everyAft) - 0.15} now={now} icon="sunrise" />
      <Thought x={985} y={440} s={0.6} t0={wordAt(L.morning, "afternoon")} t1={lineAt(L.everyAft) - 0.15} now={now} icon="sun" />
      <Thought x={1120} y={480} s={0.6} t0={wordAt(L.morning, "lunch!")} t1={lineAt(L.everyAft) - 0.15} now={now} icon="lunch" />
    </Shot>
  );
};

// ================================================================ Part 2 (1:52–3:29): Meet Milo
const L2 = {
  small: lineWith("Milo was small, cheerful"),
  home: lineWith("His home was a cosy little hole"),
  hello: lineWith("Good afternoon, flowers"),
  exploring: lineWith("He loved exploring the jungle"),
  whenever: lineWith("whenever he picked berries"),
  song: lineWith("Red berry, blue berry", lineWith("whenever he picked berries")),
  singAlong: lineWith("Can you sing it with Milo"),
  remember: lineWith("Remember Milo's berry song"),
  count: lineWith("Let's help Milo count"),
  five: lineWith("Five juicy berries"),
  chasing: lineWith("Milo was chasing a beautiful blue butterfly"),
  wait: lineWith("Wait for me, little butterfly"),
  rock: lineWith("The butterfly flew over a rock"),
  around: lineWith("Then it flew around a tree"),
  fast: lineWith("it's so fast"),
  followed: lineWith("Milo followed without looking"),
  whoosh: lineWith("And suddenly... whoosh"),
  stumbled: lineWith("He stumbled onto something"),
  guess: lineWith("What do you think it is"),
  mane: lineWith("It was Leo's giant mane"),
  wakes: lineWith("softest, fluffiest hill"),
};
PART_ENDS.push(gapBefore(L2.wakes));

const T_P2 = PART_ENDS[0]; // zoom-through glade → berry path starts exactly at the Part 1 / 2 join
const T_TO_GLADE = gapBefore(L2.fast) - 0.45; // zoom-through berry path → glade
const T_POP_OUT = wordAt(L.milo, "Milo") - 0.2;
const T_HOP = wordAt(L2.rock, "hop!") + 0.15;
const T_TRIP = wordAt(L2.whoosh, "whoosh!") - 0.05;

/** 0.9 s zoom-through: the old place pushes into its centre and dips to white, the new one settles from a slight zoom. */
const zoomThrough = (now: number, t0: number) => {
  const u = (now - t0) / 0.9;
  if (u < 0 || u > 1) return null;
  return u < 0.5 ? { old: true, scale: 1 + 0.7 * ease(u * 2), white: ease(u * 2) } : { old: false, scale: 1 + 0.15 * (1 - ease((u - 0.5) * 2)), white: 1 - ease((u - 0.5) * 2) };
};

// s2 places
const HOLE: [number, number] = [235, 862];
const MILO_HOME: [number, number] = [470, 935];
const BASKET: [number, number] = [640, 940];
const ROCK2: [number, number] = [1080, 948];
const BUSH_BERRIES: [number, number, string][] = [
  [70, 470, "#e8344a"],
  [165, 430, "#3e6ee8"],
  [262, 450, "#e8344a"],
  [118, 540, "#7a4ae8"],
  [330, 520, "#3e6ee8"],
];
const SONG = ["Red", "berry,", "blue", "berry,", "pop", "it", "in", "the", "basket,", "one", "for", "me", "and", "one", "for", "you!"];

/** The berry song on a card; words light up as they are sung (Milo's line, then the narrator's sing-along). */
const SongCard: React.FC<{ now: number }> = ({ now }) => {
  const a = LINES[L2.song];
  const b = LINES[L2.singAlong];
  const show = now >= a.start - 0.2 && now <= b.end + 1.6;
  if (!show) return null;
  const bStart = b.words.findIndex((w) => w.w.startsWith("Red"));
  const lit = (i: number) => (now >= a.start && now <= a.end + 0.2 ? now >= (a.words[i]?.s ?? 1e9) : now >= (b.words[bStart + i]?.s ?? 1e9) && now <= b.end + 1.6);
  const s = Math.min(1, ease((now - (a.start - 0.2)) / 0.3)) * Math.min(1, (b.end + 1.6 - now) / 0.3);
  const word = (w: string, i: number) => (
    <span key={i} style={{ color: lit(i) ? "#ff6f5e" : "#7a4a2e", transform: lit(i) ? "scale(1.08)" : undefined, display: "inline-block", margin: "0 9px" }}>
      {w}
    </span>
  );
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          top: 180,
          left: "50%",
          transform: `translateX(-50%) scale(${s})`,
          background: "#fff8e6",
          border: "6px solid #e8b04a",
          borderRadius: 40,
          padding: "18px 40px",
          fontFamily: TITLE_FONT,
          fontWeight: 800,
          fontSize: 60,
          lineHeight: 1.25,
          textAlign: "center",
          whiteSpace: "nowrap",
          boxShadow: "0 8px 0 rgba(122,46,18,0.25)",
        }}
      >
        <div>🍓 {SONG.slice(0, 9).map(word)}</div>
        <div>{SONG.slice(9).map((w, i) => word(w, i + 9))} 🫐</div>
      </div>
    </AbsoluteFill>
  );
};

/** Big number popping over the bush when a berry is counted. */
const CountNum: React.FC<{ n: number; t0: number; now: number; x: number; y: number }> = ({ n, t0, now, x, y }) => {
  const u = now - t0;
  if (u < 0 || u > 1.1) return null;
  const s = u < 0.2 ? backOutE(u / 0.2) : 1;
  return (
    <g transform={`translate(${x} ${y - u * 20}) scale(${s})`} opacity={u > 0.85 ? (1.1 - u) / 0.25 : 1}>
      <circle r={62} fill="#ffd23d" stroke="#7a2e12" strokeWidth={8} />
      <text y={26} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={80} fill="#7a2e12">{n}</text>
    </g>
  );
};
const backOutE = (u: number) => {
  const c = 1.7;
  const v = u - 1;
  return 1 + (c + 1) * v * v * v + c * v * v;
};

/** Part 2 · the berry path (set s2): Milo's home, the song, counting, the butterfly chase and the hop. */
const BerryPath: React.FC<{ now: number }> = ({ now }) => {
  // camera: cuts on lines
  const WIDE: Cam = [1, 960, 540];
  let cam: Cam = WIDE;
  if (now >= lineAt(L2.small) - 0.1 && now < lineAt(L2.home) - 0.1) cam = [1.6, 600, 700];
  else if (now >= lineAt(L2.home) - 0.1 && now < lineAt(L2.hello) - 0.1) cam = [2.0, 480, 760];
  else if (now >= lineAt(L2.hello) - 0.1 && now < lineAt(L2.exploring) - 0.1) cam = [1.9, 560, 760];
  else if (now >= lineAt(L2.whenever) - 0.1 && now < lineAt(L2.chasing) - 0.1) cam = [1.35, 712, 640];
  else if (now >= lineAt(L2.wait) - 0.1 && now < lineAt(L2.rock) - 0.1) cam = [1.5, 700, 700];
  // Milo
  const counts = LINES[L2.count].words.filter((w) => /^(one|two|three|four|five)/i.test(w.w)).map((w) => w.s);
  const picked = counts.filter((t) => now >= t).length;
  const home = MILO_HOME;
  let milo: React.ReactNode = null;
  const talk = talkOf(now, "MILO");
  const popU = ramp(now, T_POP_OUT, T_POP_OUT + 0.55);
  const doorOpen = ramp(now, T_POP_OUT - 0.4, T_POP_OUT);
  const tChase = lineAt(L2.wait) - 0.1;
  if (now < T_POP_OUT) milo = null;
  else if (now < T_POP_OUT + 0.55) {
    // hop out of the hole to his spot
    const x = HOLE[0] + (home[0] - HOLE[0]) * popU;
    const y = HOLE[1] - 40 + (home[1] - HOLE[1] + 40) * popU - Math.sin(popU * Math.PI) * 110;
    milo = at(x, y, <Milo s={2.2} expr="excited" t={now} />);
  } else if (now < lineAt(L2.exploring) - 0.1) {
    milo = at(home[0], home[1], <Milo s={2.2} expr={talk ? "happy" : "excited"} talk={talk} armR={now >= lineAt(L2.small) && now < lineAt(L2.home) ? 110 : talk ? 70 + Math.sin(now * 6) * 20 : 0} t={now} />);
  } else if (now < lineAt(L2.whenever) - 0.1) {
    // a little stroll along the path and back
    const u = (now - (lineAt(L2.exploring) - 0.1)) / (lineAt(L2.whenever) - lineAt(L2.exploring));
    const x = home[0] + Math.sin(u * Math.PI) * 360;
    milo = at(x, home[1], <Milo s={2.2} view="side" flip={u > 0.5} walk={now} expr="curious" t={now} />);
  } else if (now < tChase) {
    const singing = (now >= lineAt(L2.song) && now <= lineEnd(L2.song)) || (now >= lineAt(L2.singAlong) && now <= lineEnd(L2.singAlong) + 1.5);
    const reach = counts.some((t) => now >= t - 0.25 && now < t + 0.15);
    const expr = now >= lineAt(L2.five) ? "excited" : singing ? "happy" : "curious";
    milo = at(home[0], home[1] - (singing ? Math.abs(Math.sin(now * 5)) * 14 : 0), (
      <Milo s={2.2} expr={expr} talk={talk} armL={reach ? 120 : singing ? 40 + Math.sin(now * 5) * 30 : 0} armR={now >= lineAt(L2.five) && now < lineEnd(L2.five) ? 115 : singing ? 40 - Math.sin(now * 5) * 30 : 0} headTilt={singing ? Math.sin(now * 5) * 6 : 0} look={reach ? [-0.9, -0.5] : undefined} t={now} />
    ));
  } else {
    // the chase: run right, hop the rock on "hop!", run off to the right
    const xRun = interpolate(now, [tChase, T_HOP - 0.05], [home[0], ROCK2[0] - 190], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const hopU = ramp(now, T_HOP, T_HOP + 0.6);
    const xAfter = interpolate(now, [T_HOP + 0.6, T_TO_GLADE + 0.4], [ROCK2[0] + 190, 2150], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    let x = xRun;
    let y = home[1];
    if (now >= T_HOP && now < T_HOP + 0.6) {
      x = ROCK2[0] - 190 + 380 * hopU;
      y = home[1] - Math.sin(hopU * Math.PI) * 190;
    } else if (now >= T_HOP + 0.6) x = xAfter;
    const waiting = now >= lineAt(L2.rock) - 0.1 && now < T_HOP; // stops at the rock until "hop!"
    milo = at(x, y, <Milo s={2.2} view="side" run={waiting ? undefined : now} tuck={now >= T_HOP && now < T_HOP + 0.6 ? 1 : 0} expr={waiting ? "determined" : "excited"} talk={talk} t={now} />);
  }
  // butterfly path: arrives on "butterfly", loops round Milo, then leads the chase over the rock and away
  const tB = wordAt(L2.chasing, "butterfly.") - 0.6;
  let bx = -100;
  let by = 600;
  if (now >= tB && now < tChase) {
    const u = now - tB;
    bx = Math.min(home[0] + 160, -100 + u * 500) + Math.sin(u * 3) * 40;
    by = 700 + Math.sin(u * 2.4) * 60;
  } else if (now >= tChase) {
    const xr = interpolate(now, [tChase, lineAt(L2.rock) + 1.2, T_HOP + 1, T_TO_GLADE + 0.4], [home[0] + 220, ROCK2[0], ROCK2[0] + 300, 2200], { extrapolateRight: "clamp" });
    bx = xr;
    by = 640 - (now >= lineAt(L2.rock) && now < lineAt(L2.rock) + 1.6 ? Math.sin(((now - lineAt(L2.rock)) / 1.6) * Math.PI) * 120 : 0) + Math.sin(now * 2.6) * 40;
  }
  return (
    <Shot set="s2" cam={cam}>
      {at(HOLE[0], HOLE[1], <MouseHole open={doorOpen} s={0.95} />)}
      {/* five berries on the left bush (fly to the basket when counted) */}
      {BUSH_BERRIES.map(([bx0, by0, c], i) => {
        const t0 = counts[i] ?? 1e9;
        if (now < t0) return <g key={i} transform={`translate(${bx0} ${by0})`}><OneBerry color={c} r={17} /></g>;
        const u = ramp(now, t0, t0 + 0.5);
        if (u >= 1) return null;
        const x = bx0 + (BASKET[0] - bx0) * u;
        const y = by0 + (BASKET[1] - 60 - by0) * u - Math.sin(u * Math.PI) * 160;
        return <g key={i} transform={`translate(${x} ${y})`}><OneBerry color={c} r={17} /></g>;
      })}
      {now >= lineAt(L2.whenever) - 0.5 && at(BASKET[0], BASKET[1], <LeafBasket n={picked} s={1.1} />)}
      <Rock x={ROCK2[0]} y={ROCK2[1]} s={0.85} seed={1} />
      {milo}
      {now >= tB && now < T_TO_GLADE + 0.5 && <Butterfly x={bx} y={by} s={1.2} t={now} rot={Math.sin(now * 2) * 12} />}
      {counts.map((t0, i) => <CountNum key={i} n={i + 1} t0={t0} now={now} x={BUSH_BERRIES[i][0] + 95} y={BUSH_BERRIES[i][1] + 10} />)}
      <Pow text="HOP!" x={ROCK2[0]} y={620} t0={T_HOP} now={now} dur={1.2} size={130} color="#7ee06a" />
    </Shot>
  );
};

/** Part 2 · back at Leo's tree: Milo runs in after the butterfly, trips on Leo's foot, WHOOSH, lands in the mane. */
const MANE_SPOT: [number, number] = leoLieAt([640, 690], PATH[0], TREE[1], 0.8);
const GladeArrive: React.FC<{ now: number }> = ({ now }) => {
  const WIDE: Cam = [1, 960, 540];
  let cam: Cam = WIDE;
  if (now >= lineAt(L2.followed) - 0.1 && now < lineAt(L2.whoosh) - 0.1) cam = [1.5, 1100, 700];
  else if (now >= lineAt(L2.whoosh) - 0.1 && now < lineAt(L2.stumbled) - 0.1) cam = [1.25, 800, 600];
  else if (now >= lineAt(L2.stumbled) - 0.1 && now < lineAt(L2.mane) - 0.1) cam = [1.6, 690, 580];
  else if (now >= lineAt(L2.mane) - 0.1) cam = [1.3, 760, 560];
  const talk = talkOf(now, "MILO");
  const tIn = T_TO_GLADE + 0.45;
  const xRun = interpolate(now, [tIn, T_TRIP], [2000, 860], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fly = ramp(now, T_TRIP, T_TRIP + 0.7);
  let milo: React.ReactNode;
  if (now < T_TRIP) milo = at(xRun, 900, <Milo s={0.8} view="side" flip run={now} expr="excited" look={[-0.4, -1]} talk={talk} t={now} />);
  else if (fly < 1) {
    const x = 860 + (MANE_SPOT[0] - 860) * ease(fly);
    const y = 900 + (MANE_SPOT[1] - 900) * fly - Math.sin(fly * Math.PI) * 220;
    milo = <g transform={`translate(${x} ${y}) rotate(${-360 * ease(fly)} 0 -45)`}><Milo s={0.8} view="side" flip expr="surprised" armL={70} t={now} /></g>;
  } else {
    const bounce = now >= lineAt(L2.stumbled) ? Math.abs(Math.sin(now * 4)) * 6 : 0;
    milo = at(MANE_SPOT[0], MANE_SPOT[1] - bounce, <Milo s={0.8} expr={now >= lineAt(L2.guess) ? "curious" : "surprised"} look={now >= lineAt(L2.guess) ? [-0.8, 0.6] : [0, 0.6]} t={now} />);
  }
  const bu = Math.max(0, now - tIn);
  return (
    <Shot set="s1" cam={cam}>
      {at(PATH[0], TREE[1], <Leo s={0.8} expr="sleep" lie t={now} />)}
      {now < T_TRIP && <Zzz x={ZZZ[0]} y={ZZZ[1]} t={now} />}
      {milo}
      <Butterfly
        x={(now < T_TRIP ? Math.max(780, 1900 - bu * 260) : 780 + (now - T_TRIP) * 160) + Math.sin(now * 2) * 30}
        y={(now < T_TRIP ? 560 - Math.min(1, bu / 4) * 160 : Math.max(120, 400 - (now - T_TRIP) * 90)) + Math.sin(now * 2.4) * 40}
        s={0.9}
        t={now}
      />
      <Pow text="WHOOSH!" x={1040} y={520} t0={T_TRIP} now={now} dur={1.4} size={130} color="#68c9f0" />
    </Shot>
  );
};

// ================================================================ Part 3 (3:29–4:35): The Lion Wakes Up
const L3 = {
  hill: lineWith("softest, fluffiest hill"),
  whee: lineWith("soft, bouncy hill"),
  higher: lineWith("He climbed higher"),
  paw: lineWith("He jumped over a paw"),
  nose: lineWith("He ran across Leo's nose"),
  ears: lineWith("ears began to twitch"),
  whiskers: lineWith("whiskers began to wiggle"),
  tickle: lineWith("nose began to tickle"),
  uhoh: lineWith("Uh oh"),
  achoo: lineWith("ah... ah... achoo"),
  sneezed: lineWith("Leo sneezed"),
  opened: lineWith("slowly opened his enormous eyes"),
  who: lineWith("Who disturbed my nap"),
  froze: lineWith("Milo froze"),
  close: lineWith("never been so close"),
  bigEyes: lineWith("as big as Milo's whole body"),
  ohDear: lineWith("Oh dear"),
  stared: lineWith("Leo stared at the tiny mouse"),
  whoAreYou: lineWith("Who are you"),
  swallowed: lineWith("Milo swallowed"),
  imMilo: lineWith("I'm Milo, sir"),
  paw4: lineWith("Leo put one big paw down"),
};
PART_ENDS.push(gapBefore(L3.paw4));

// Leo's face in the s1 world (Leo sitting at PATH[0], TREE[1], s 0.8) — measured on a gridded frame
const FACE = { mane: [712, 337], nose: [702, 491], earL: [624, 400], earR: [802, 419], muzzleL: [668, 515], muzzleR: [738, 515], pawR: [821, 744] } as const;
const LAND: [number, number] = [905, 880]; // where Milo lands, right in front of the lion
const AH1 = wordAt(L3.achoo, "ah...", 1);
const AH2 = wordAt(L3.achoo, "ah...", 2);
const T_ACHOO = wordAt(L3.achoo, "achoo!");
const T_LANDED = wordAt(L3.sneezed, "landed");
const T_EYES = wordAt(L3.opened, "opened");

/** Cartoon motion marks (twitch / wiggle) around a point. */
const Marks: React.FC<{ x: number; y: number; now: number; t0: number; t1: number; r?: number; flip?: boolean }> = ({ x, y, now, t0, t1, r = 22, flip }) => {
  if (now < t0 || now > t1) return null;
  const k = 0.6 + 0.4 * Math.abs(Math.sin(now * 18));
  const m = flip ? -1 : 1;
  return (
    <g stroke="#40150e" strokeWidth={3} strokeLinecap="round" fill="none" opacity={k}>
      <path d={`M ${x + m * r} ${y - r * 0.6} q ${m * 8} -6 ${m * 14} -2`} />
      <path d={`M ${x + m * (r + 4)} ${y} q ${m * 9} 0 ${m * 16} 0`} />
      <path d={`M ${x + m * r} ${y + r * 0.6} q ${m * 8} 6 ${m * 14} 2`} />
    </g>
  );
};

/** Which close-ups need their subtitles at the top (Leo's face fills the bottom of the frame). */
const leoCloseIntervals = (): [number, number][] => [
  [lineAt(L3.hill) - 0.1, lineAt(L3.paw) - 0.1],
  [lineAt(L3.nose) - 0.1, T_ACHOO + 0.5],
  [lineAt(L3.opened) - 0.1, lineAt(L3.froze) - 0.1],
  [lineAt(L3.bigEyes) - 0.1, lineAt(L3.ohDear) - 0.1],
  [lineAt(L3.stared) - 0.1, lineAt(L3.swallowed) - 0.1],
];

/** Part 3 · Leo's tree: Milo on the "hill", the sneeze, Leo wakes up. Cuts between still shots. */
const WakeUp: React.FC<{ now: number }> = ({ now }) => {
  const LEO_CLOSE: Cam = [2.6, 712, 440];
  const MILO_CLOSE: Cam = [4.5, LAND[0], 845];
  let cam: Cam = [2.4, 740, 450];
  if (now >= lineAt(L3.paw) - 0.1 && now < lineAt(L3.nose) - 0.1) cam = [1.6, 760, 640];
  else if (now >= lineAt(L3.nose) - 0.1 && now < lineAt(L3.ears) - 0.1) cam = [3.6, 702, 440];
  else if (now >= lineAt(L3.ears) - 0.1 && now < lineAt(L3.achoo) - 0.1) cam = [2.6, 712, 440];
  else if (now >= lineAt(L3.achoo) - 0.1 && now < T_ACHOO + 0.5) cam = [2.2, 720, 450];
  else if (now >= T_ACHOO + 0.5 && now < lineAt(L3.opened) - 0.1) cam = [1.2, 800, 560];
  else if (now >= lineAt(L3.opened) - 0.1 && now < lineAt(L3.who) - 0.1) cam = LEO_CLOSE;
  else if (now >= lineAt(L3.who) - 0.1 && now < lineAt(L3.froze) - 0.1) cam = [2.0, 740, 470];
  else if (now >= lineAt(L3.froze) - 0.1 && now < lineAt(L3.close) - 0.1) cam = MILO_CLOSE;
  else if (now >= lineAt(L3.close) - 0.1 && now < lineAt(L3.bigEyes) - 0.1) cam = [1.7, 790, 640];
  else if (now >= lineAt(L3.bigEyes) - 0.1 && now < lineAt(L3.ohDear) - 0.1) cam = [3.2, 706, 420];
  else if (now >= lineAt(L3.ohDear) - 0.1 && now < lineAt(L3.stared) - 0.1) cam = MILO_CLOSE;
  else if (now >= lineAt(L3.stared) - 0.1 && now < lineAt(L3.swallowed) - 0.1) cam = LEO_CLOSE;
  else if (now >= lineAt(L3.swallowed) - 0.1) cam = MILO_CLOSE;
  // ---- Leo
  const awake = now >= T_EYES;
  let expr: ExprName = "sleep";
  let tilt = 7;
  let jig = 0;
  if (now >= lineAt(L3.ears) && now < AH1) jig = Math.sin(now * 30) * 1.5;
  if (now >= AH1 && now < T_ACHOO) {
    expr = "sneeze";
    tilt = now >= AH2 ? -10 : -5;
  }
  if (now >= T_ACHOO && now < T_ACHOO + 0.5) {
    expr = "sneeze";
    tilt = 12 - 24 * ramp(now, T_ACHOO, T_ACHOO + 0.15);
  }
  if (now >= T_ACHOO + 0.5 && !awake) expr = "sleep";
  if (awake) {
    tilt = 0;
    expr = "surprised";
    if (now >= lineAt(L3.who) - 0.1 && now < lineEnd(L3.who) + 0.3) expr = "angry";
    else if (now >= lineAt(L3.stared) - 0.1 && now < lineAt(L3.whoAreYou)) expr = "curious";
    else if (now >= lineAt(L3.whoAreYou) - 0.1 && now < lineEnd(L3.whoAreYou) + 0.3) expr = "angry";
    else if (now >= lineEnd(L3.whoAreYou) + 0.3) expr = "curious";
  }
  const leoLook: [number, number] | undefined = awake ? [0.7, 0.8] : undefined;
  // ---- Milo
  const talk = talkOf(now, "MILO");
  let milo: React.ReactNode;
  const S = 0.8;
  if (now < lineAt(L3.higher) - 0.1) {
    const whee = now >= wordAt(L3.whee, "Whee!") ? Math.abs(Math.sin((now - wordAt(L3.whee, "Whee!")) * 5)) * 40 : 0;
    const b = Math.abs(Math.sin(now * 4.5)) * (now >= lineAt(L3.whee) ? 14 : 6);
    milo = at(MANE_SPOT[0], MANE_SPOT[1] - b - whee, <Milo s={S} expr="excited" talk={talk} armL={whee ? 110 : 30} armR={whee ? 110 : 30} t={now} />);
  } else if (now < lineAt(L3.paw) - 0.1) {
    const u = ramp(now, lineAt(L3.higher), lineEnd(L3.higher));
    milo = at(MANE_SPOT[0] + (FACE.mane[0] - MANE_SPOT[0]) * u, MANE_SPOT[1] + (FACE.mane[1] + 6 - MANE_SPOT[1]) * u, <Milo s={S} view="side" flip walk={now} expr="happy" t={now} />);
  } else if (now < lineAt(L3.nose) - 0.1) {
    // hop over Leo's right paw
    const u = ramp(now, lineAt(L3.paw) + 0.1, lineAt(L3.paw) + 0.85);
    const x = 925 - 190 * u;
    const y = 828 - Math.sin(u * Math.PI) * 150;
    milo = at(x, y, <Milo s={S} view="side" flip tuck={u > 0 && u < 1 ? 1 : 0} run={u > 0 && u < 1 ? undefined : now} expr="excited" t={now} />);
  } else if (now < T_ACHOO) {
    // across the nose, then standing on it
    const u = ramp(now, lineAt(L3.nose), lineEnd(L3.nose));
    const x = 696 + 8 * u;
    const onNose = u >= 1;
    const worried = now >= lineAt(L3.uhoh);
    milo = at(x, FACE.nose[1] + 2, <Milo s={S} view={onNose ? "front" : "side"} run={onNose ? undefined : now} expr={worried ? "nervous" : onNose ? "curious" : "excited"} look={onNose ? [0, 1] : undefined} t={now} />);
  } else if (now < T_LANDED) {
    // flying: up and over, tumbling, then down in front of the lion on "landed"
    const u = ramp(now, T_ACHOO, T_LANDED);
    const x = FACE.nose[0] + (LAND[0] - FACE.nose[0]) * ease(u);
    const y = FACE.nose[1] + (LAND[1] - FACE.nose[1]) * u - Math.sin(u * Math.PI) * 330;
    milo = <g transform={`translate(${x} ${y}) rotate(${-540 * u} 0 -45)`}><Milo s={S} view="side" expr="surprised" armL={70} t={now} /></g>;
  } else {
    let mexpr: ExprName = "surprised";
    if (now >= lineAt(L3.froze)) mexpr = "scared";
    if (now >= lineAt(L3.ohDear) - 0.1) mexpr = "nervous";
    if (now >= lineAt(L3.imMilo) - 0.1) mexpr = "scared";
    const squash = now < T_LANDED + 0.2 ? 0.85 : 1;
    const jolt = now >= lineAt(L3.froze) && now < lineAt(L3.froze) + 0.25 ? -10 : 0;
    const gulp = now >= wordAt(L3.swallowed, "swallowed") && now < wordAt(L3.swallowed, "swallowed") + 0.6 ? 6 : 0;
    milo = (
      <g transform={`translate(${LAND[0]} ${LAND[1] + jolt}) scale(1 ${squash})`}>
        <g transform={`translate(0 ${gulp})`}>
          <Milo s={S} view="side" flip expr={mexpr} talk={talk} look={[-0.6, -0.9]} headTilt={-8} armL={now >= lineAt(L3.imMilo) ? 35 : 0} t={now} />
        </g>
      </g>
    );
  }
  return (
    <Shot set="s1" cam={cam}>
      {at(PATH[0], TREE[1], <Leo s={0.8} expr={expr} sit headTilt={tilt + jig} look={leoLook} talk={talkOf(now, "LEO")} t={now} />)}
      {!awake && now < AH1 && <Zzz x={PATH[0] + 110} y={TREE[1] - 470} t={now} />}
      {milo}
      {/* ears twitch, whiskers wiggle, nose tickles */}
      <Marks x={FACE.earL[0]} y={FACE.earL[1]} now={now} t0={wordAt(L3.ears, "twitch.")} t1={lineAt(L3.uhoh)} flip />
      <Marks x={FACE.earR[0]} y={FACE.earR[1]} now={now} t0={wordAt(L3.ears, "twitch.")} t1={lineAt(L3.uhoh)} />
      <Marks x={FACE.muzzleL[0]} y={FACE.muzzleL[1]} now={now} t0={wordAt(L3.whiskers, "wiggle.")} t1={lineAt(L3.uhoh)} r={16} flip />
      <Marks x={FACE.muzzleR[0]} y={FACE.muzzleR[1]} now={now} t0={wordAt(L3.whiskers, "wiggle.")} t1={lineAt(L3.uhoh)} r={16} />
      <Pow text="ACHOO!" x={965} y={600} t0={T_ACHOO} now={now} dur={1.6} size={80} />
      <Pow text="!" x={LAND[0] + 40} y={LAND[1] - 100} t0={lineAt(L3.froze)} now={now} dur={1.4} size={60} color="#ff6f5e" />
    </Shot>
  );
};

// ================================================================ Part 4 (4:35–6:06): A Little Mouse Makes a Big Promise
const L4 = {
  paw: lineWith("Leo put one big paw down"),
  interrupted: lineWith("You interrupted the king"),
  yesSir: lineWith("Yes, sir! You're Leo"),
  exactly: lineWith("Exactly! And what could a tiny mouse"),
  lookedDown: lineWith("Milo looked down"),
  small: lineWith("I know I'm small, sir"),
  chuckled: lineWith("Leo chuckled"),
  letYouGo: lineWith("Let you go?"),
  nodded: lineWith("Milo nodded eagerly"),
  maybe: lineWith("Maybe one day, I could help you too"),
  burst: lineWith("Leo burst into laughter"),
  youHelp: lineWith("You? Help me?"),
  tummy: lineWith("my tummy hurts"),
  should: lineWith("Should Leo let Milo go"),
  sincere: lineWith("Milo looked so sincere"),
  runAlong: lineWith("Run along"),
  joy: lineWith("Milo jumped with joy"),
  thanks: lineWith("I won't forget your kindness"),
  grass: lineWith("disappeared into the grass"),
  remember: lineWith("Remember Milo's promise, friends"),
  heart: lineWith("Keep it safe in your heart"),
  funny: lineWith("What a funny little fellow"),
  backSleep: lineWith("Leo went straight back to sleep"),
  days: lineWith("Days passed"),
};
PART_ENDS.push(gapBefore(L4.days));
const STAR: [number, number] = [1330, 838];

/** The promise: a twinkling gold star with a glow (centre origin). */
const PromiseStar: React.FC<{ now: number; t0: number; x: number; y: number }> = ({ now, t0, x, y }) => {
  if (now < t0) return null;
  const s = Math.min(1, backOutE(Math.min(1, (now - t0) / 0.4))) * (1 + 0.08 * Math.sin(now * 5));
  const pts = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 16 : 40;
    const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
    return `${(Math.cos(a) * r).toFixed(1)},${(Math.sin(a) * r).toFixed(1)}`;
  }).join(" ");
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(now * 1.5) * 8})`}>
      <circle r={90} fill="#fff3a0" opacity={0.35} />
      <circle r={58} fill="#fff8c8" opacity={0.55} />
      <polygon points={pts} fill="#ffd23d" stroke="#c98a12" strokeWidth={4} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => {
        const a = now * 1.2 + i * 1.57;
        return <circle key={i} cx={Math.cos(a) * 64} cy={Math.sin(a) * 64} r={4 + 2 * Math.sin(now * 6 + i)} fill="#ffffff" />;
      })}
    </g>
  );
};

/** Leo close-ups in Part 4 (subtitles go on top there). */
const p4LeoClose = (): [number, number][] => [
  [lineAt(L4.interrupted) - 0.1, lineAt(L4.yesSir) - 0.1],
  [lineAt(L4.exactly) - 0.1, lineAt(L4.lookedDown) - 0.1],
  [lineAt(L4.chuckled) - 0.1, lineAt(L4.nodded) - 0.1],
  [lineAt(L4.youHelp) - 0.1, lineAt(L4.should) - 0.1],
  [lineAt(L4.runAlong) - 0.1, lineAt(L4.joy) - 0.1],
  [lineAt(L4.funny) - 0.1, lineAt(L4.backSleep) - 0.1],
];

/** Part 4 · the promise, at Leo's tree (set s1). Two-shots and close-ups, cut on the lines. */
const PromiseScene: React.FC<{ now: number }> = ({ now }) => {
  const LEO_CLOSE: Cam = [2.6, 712, 440];
  const MILO_CLOSE: Cam = [4.5, LAND[0], 845];
  const TWO: Cam = [1.7, 790, 640];
  const inLeo = p4LeoClose().some(([a, b]) => now >= a && now < b);
  let cam: Cam = inLeo ? LEO_CLOSE : MILO_CLOSE;
  const two = (a: number, b: number) => now >= lineAt(a) - 0.1 && now < lineAt(b) - 0.1;
  if (two(L4.paw, L4.interrupted) || two(L4.burst, L4.youHelp) || two(L4.should, L4.sincere)) cam = TWO;
  if (now >= lineAt(L4.grass) - 0.1 && now < lineAt(L4.funny) - 0.1) cam = [1.5, 1000, 640];
  if (now >= lineAt(L4.backSleep) - 0.1) cam = [1.2, 800, 560];
  // ---- Leo
  const leoTalk = talkOf(now, "LEO");
  const pawDown = ramp(now, wordAt(L4.paw, "paw"), wordAt(L4.paw, "paw") + 0.7) * (1 - ramp(now, lineAt(L4.runAlong), lineAt(L4.runAlong) + 0.7));
  let expr: ExprName = "neutral";
  if (now < lineAt(L4.exactly) - 0.1) expr = "angry";
  else if (now < lineAt(L4.chuckled) - 0.1) expr = "proud";
  else if (now < lineAt(L4.burst) - 0.1) expr = leoTalk ? "happy" : "curious";
  else if (now < lineAt(L4.should) - 0.1) expr = "laugh";
  else if (now < lineAt(L4.runAlong) - 0.1) expr = "neutral";
  else if (now < lineAt(L4.grass) - 0.1) expr = "happy";
  else if (now < lineAt(L4.backSleep) + 0.6) expr = "happy";
  else expr = "sleep";
  if (now >= lineAt(L4.chuckled) && now < lineEnd(L4.chuckled) + 0.2) expr = "laugh";
  const laughing = now >= lineAt(L4.burst) && now < lineAt(L4.should) - 0.1;
  const look: [number, number] | undefined = expr === "sleep" || expr === "laugh" ? undefined : now >= lineAt(L4.grass) && now < lineAt(L4.funny) ? [0.9, 0.6] : [0.7, 0.8];
  // ---- Milo
  const talk = talkOf(now, "MILO");
  let mexpr: ExprName = "scared";
  if (now >= lineAt(L4.yesSir) - 0.1) mexpr = "excited";
  if (now >= lineAt(L4.lookedDown) - 0.1) mexpr = "sad";
  if (now >= lineAt(L4.nodded) - 0.1) mexpr = "excited";
  if (now >= lineAt(L4.maybe) - 0.1) mexpr = "hopeful";
  if (now >= lineAt(L4.burst) - 0.1) mexpr = "nervous";
  if (now >= lineAt(L4.sincere) - 0.1) mexpr = "hopeful";
  if (now >= lineAt(L4.joy) - 0.1) mexpr = "laugh";
  if (now >= lineAt(L4.thanks) - 0.1) mexpr = "excited";
  const nod = now >= lineAt(L4.nodded) && now < lineEnd(L4.nodded) + 0.3 ? Math.sin(now * 14) * 8 : 0;
  const lookDown: [number, number] | undefined = now >= lineAt(L4.lookedDown) && now < lineAt(L4.chuckled) ? [-0.3, 1] : mexpr === "hopeful" ? [-0.6, -1] : undefined;
  const jumpU = now >= wordAt(L4.joy, "jumped") ? Math.abs(Math.sin((now - wordAt(L4.joy, "jumped")) * 5)) : 0;
  const jumping = now >= wordAt(L4.joy, "jumped") && now < lineAt(L4.thanks);
  const tRun = lineAt(L4.grass) + 0.2;
  let milo: React.ReactNode = null;
  if (now < tRun) {
    milo = (
      <g transform={`translate(${LAND[0]} ${LAND[1] - (jumping ? jumpU * 60 : 0)})`}>
        <Milo
          s={0.8}
          view={now >= lineAt(L4.joy) - 0.1 ? "front" : "side"}
          flip
          expr={mexpr}
          talk={talk}
          look={lookDown ?? [-0.6, -0.9]}
          headTilt={-8 + nod}
          tuck={jumping && jumpU > 0.3 ? 1 : 0}
          armL={jumping ? 110 : now >= lineAt(L4.small) && now < lineEnd(L4.small) ? 35 : 0}
          armR={jumping ? 110 : now >= lineAt(L4.thanks) ? 105 : now >= lineAt(L4.yesSir) && now < lineEnd(L4.yesSir) ? 80 : 0}
          t={now}
        />
      </g>
    );
  } else {
    // runs off right into the tall grass (clipped as he goes in)
    const x = interpolate(now, [tRun, tRun + 1.6], [LAND[0], STAR[0] + 40], { extrapolateRight: "clamp" });
    const gone = now > tRun + 1.6;
    if (!gone)
      milo = (
        <g>
          <clipPath id="p4grass">
            <rect x={0} y={0} width={STAR[0] - 10} height={1080} />
          </clipPath>
          <g clipPath="url(#p4grass)">{at(x, LAND[1] + (STAR[1] - LAND[1]) * ramp(now, tRun, tRun + 1.6), <Milo s={0.8} view="side" run={now} expr="excited" t={now} />)}</g>
        </g>
      );
  }
  return (
    <Shot set="s1" cam={cam}>
      {at(PATH[0], TREE[1], <Leo s={0.8} expr={expr} sit armR={pawDown * 30} headTilt={laughing ? Math.sin(now * 9) * 3 : now >= lineAt(L4.backSleep) + 0.6 ? 7 : 0} shake={laughing ? 0.6 : 0} look={look} talk={leoTalk} t={now} />)}
      {now >= lineAt(L4.backSleep) + 0.6 && <Zzz x={PATH[0] + 110} y={TREE[1] - 470} t={now} />}
      {/* tall grass tuft where Milo vanishes */}
      <g transform={`translate(${STAR[0] + 20} ${STAR[1] + 6})`}>
        {[-40, -14, 12, 38].map((dx, i) => (
          <path key={i} d={`M ${dx - 12} 0 Q ${dx - 6} -60 ${dx + Math.sin(now * 2 + i) * 6} -${110 + i * 8} Q ${dx + 6} -60 ${dx + 12} 0 Z`} fill={i % 2 ? "#4fae3c" : "#6fcf4c"} stroke="#2f7a2a" strokeWidth={3} />
        ))}
      </g>
      {milo}
      <PromiseStar now={now} t0={lineEnd(L4.grass) - 0.2} x={STAR[0] + 20} y={STAR[1] - 150} />
      <Pow text="HA HA!" x={905} y={380} t0={wordAt(L4.tummy, "Ha")} now={now} dur={1.6} size={50} color="#ffb13d" />
    </Shot>
  );
};

/** Rewind swirl: the old shot spins down into a white dip, the new one spins out. */
const swirl = (now: number) => {
  const u = (now - T_SWIRL) / 0.9;
  if (u < 0 || u > 1) return null;
  const k = u < 0.5 ? u * 2 : (1 - u) * 2;
  return { white: ease(k), rot: (u < 0.5 ? -1 : 1) * 200 * ease(k), scale: 1 + 0.6 * ease(k) };
};

// ---------------------------------------------------------------- sound: [time s, sfx/norm name, volume, seconds]
const SFX: [number, string, number, number?][] = [
  [0.05, "tweet", 0.35, 4],
  [0.4, "pop-small-v", 0.22, 1],
  [0.9, "pop-small-v1", 0.22, 1],
  [1.4, "pop-small-v2", 0.22, 1],
  [T_SNEEZE - 0.95, "sneeze-synth", 0.33, 2.2],
  [T_SNEEZE + 0.05, "boing", 0.4, 1.5],
  [T_SWIRL, "whoosh-soft-synth", 0.4, 1.5],
  [lineAt(L.today) + 0.6, "tweet", 0.3, 5],
  [lineAt(L.deep) + 1.2, "tweet", 0.28, 5],
  [lineAt(L.spot) + 0.1, "pop-v", 0.45, 1],
  [lineEnd(L.spot) + 0.3, "sparkle-twinkle", 0.17, 2],
  [T_WALK_IN + 0.2, "footsteps-synth", 0.35, Math.max(1, T_LEO_STOP - T_WALK_IN - 0.2)],
  [lineAt(L.roar) + 0.1, "pop-v1", 0.45, 1],
  [T_ROAR, "roar-synth", 0.27, 2.2],
  [lineAt(L.wow) + 0.05, "ding-synth", 0.12, 2],
  [lineAt(L.respected) + 0.1, "pop-small-synth", 0.3, 1],
  [wordAt(L.monkeys, "bowed"), "pop-small-synth1", 0.3, 1],
  [wordAt(L.morning, "morning"), "pop-v2", 0.4, 1],
  [wordAt(L.morning, "afternoon"), "pop-v3", 0.4, 1],
  [wordAt(L.morning, "lunch!"), "pop-v", 0.4, 1],
  [T_TO_TREE, "footsteps-synth1", 0.3, 2.4],
  [lineAt(L.yawnPill) + 0.1, "pop-synth", 0.4, 1],
  [T_SIT, "whoosh-soft-synth1", 0.3, 1.2],
  [lineAt(L.snore) + 1.3, "snore-synth", 0.24, 3.4],
  [lineEnd(L.snore) + 0.2, "snore-synth", 0.2, 3.0],
  [T_PEEK, "pop-small-v3", 0.3, 1],
  // Part 2
  [T_P2 + 0.1, "whoosh-soft-synth2", 0.3, 1.2],
  [lineAt(L2.small) - 1.5, "tweet", 0.28, 5],
  [T_POP_OUT - 0.35, "pop-small-synth2", 0.3, 1],
  [T_POP_OUT + 0.5, "boing-synth", 0.3, 1.2],
  [lineAt(L2.singAlong) + 0.1, "pop-synth1", 0.4, 1],
  [lineAt(L2.count) + 0.1, "pop-synth2", 0.4, 1],
  ...LINES[L2.count].words.filter((w) => /^(one|two|three|four|five)/i.test(w.w)).map((w, i): [number, string, number, number] => [w.s, ["pop-small-v", "pop-small-v1", "pop-small-v2", "pop-small-synth", "pop-small-synth1"][i], 0.28, 1]),
  [lineAt(L2.five) + 0.2, "sparkle-twinkle1", 0.17, 2],
  [lineAt(L2.rock) + 0.1, "pop-v2", 0.4, 1],
  [T_HOP, "boing-synth1", 0.3, 1.2],
  [T_TO_GLADE + 0.05, "whoosh-soft-synth", 0.3, 1.2],
  [T_TRIP, "whoosh-synth1", 0.5, 1.4],
  [T_TRIP + 0.7, "boing-synth2", 0.3, 1.2],
  [lineAt(L2.guess) + 0.05, "pop-v3", 0.4, 1],
  [lineAt(L2.mane) + 0.05, "sparkle-twinkle2", 0.17, 2],
  // Part 3
  [lineAt(L3.hill) + 0.5, "tweet", 0.26, 5],
  [wordAt(L3.whee, "Whee!"), "boing", 0.4, 1.4],
  [lineAt(L3.paw) + 0.1, "pop-small-v1", 0.28, 1],
  [wordAt(L3.ears, "twitch."), "pop-small-v2", 0.28, 1],
  [wordAt(L3.whiskers, "wiggle."), "pop-small-v3", 0.28, 1],
  [lineEnd(L3.uhoh), "pop-v1", 0.45, 1],
  [T_ACHOO, "whoosh-synth", 0.5, 1.5],
  [T_LANDED - 0.05, "boing-synth", 0.3, 1.2],
  [T_EYES, "pop-synth", 0.4, 1],
  [lineAt(L3.froze), "pop-v", 0.45, 1],
  [wordAt(L3.swallowed, "swallowed"), "pop-small-synth", 0.3, 1],
  // Part 4
  [wordAt(L4.paw, "paw"), "pop-v2", 0.4, 1],
  [lineAt(L4.lookedDown) + 0.6, "tweet", 0.26, 5],
  [lineAt(L4.should) + 0.1, "pop-v3", 0.4, 1],
  [wordAt(L4.joy, "jumped"), "boing-synth1", 0.3, 1.2],
  [lineAt(L4.grass) + 0.2, "whoosh-soft-synth1", 0.3, 1.2],
  [lineEnd(L4.grass) - 0.2, "sparkle-twinkle", 0.17, 2],
  [lineAt(L4.backSleep) + 1.0, "snore-synth", 0.24, 3.0],
];

const vol = (sec: number) => 1 - ease(ramp(sec, FILM_SEC - 2, FILM_SEC - 0.05)); // end fade

export const LionFilm: React.FC<{ from?: number }> = ({ from = 0 }) => {
  const f = useCurrentFrame();
  const now = from + f / FPS;
  const sw = swirl(now);
  const inOpen = now < T_SWIRL + 0.45;
  const closeUp = inOpen || [...leoCloseIntervals(), ...p4LeoClose()].some(([a, b]) => now >= a && now < b);
  // place at this moment; a zoom-through shows the old place pushing in, then the new one settling
  const zt = zoomThrough(now, T_P2) ?? zoomThrough(now, T_TO_GLADE);
  const place = (sec: number) => (sec < T_P2 ? (sec < T_SWIRL + 0.45 ? "open" : "glade") : sec < T_TO_GLADE + 0.45 ? "berry" : sec < PART_ENDS[1] ? "arrive" : sec < PART_ENDS[2] ? "wake" : sec < PART_ENDS[3] ? "promise" : "todo");
  const where = zt ? place(zt.old ? now - 0.46 : now + 0.46) : place(now);
  let scene: React.ReactNode;
  if (where === "open") scene = <ColdOpen now={now} />;
  else if (where === "glade") scene = <Glade now={now} />;
  else if (where === "berry") scene = <BerryPath now={now} />;
  else if (where === "arrive") scene = <GladeArrive now={now} />;
  else if (where === "wake") scene = <WakeUp now={now} />;
  else if (where === "promise") scene = <PromiseScene now={now} />;
  else scene = <AbsoluteFill style={{ background: "#9fe0ff" }} />; // later parts: not built yet
  if (zt) scene = <AbsoluteFill style={{ transform: `scale(${zt.scale})` }}>{scene}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ transform: sw ? `rotate(${sw.rot}deg) scale(${sw.scale})` : undefined }}>{scene}</AbsoluteFill>
      {sw && <AbsoluteFill style={{ background: "#ffffff", opacity: sw.white }} />}
      {zt && <AbsoluteFill style={{ background: "#ffffff", opacity: zt.white }} />}
      <SongCard now={now} />
      <Pill text="Spot the blue butterfly!" t0={lineAt(L.spot)} t1={lineEnd(L.spot) + 2.2} now={now} />
      <Pill text="Roar like Leo!" t0={lineAt(L.roar)} t1={T_ROAR + 1.6} now={now} />
      <Pill text="Stretch and yawn!" t0={lineAt(L.yawnPill)} t1={lineEnd(L.yawnPill) + 2.0} now={now} />
      <Pill text="Shh... quiet!" t0={wordAt(L.snore, "Shh!")} t1={lineEnd(L.snore) + 1.6} now={now} />
      <Pill text="Sing with Milo!" t0={lineAt(L2.singAlong)} t1={lineEnd(L2.singAlong) + 1.6} now={now} />
      <Pill text="Count with Milo!" t0={lineAt(L2.count)} t1={lineEnd(L2.count) + 1.0} now={now} />
      <Pill text="Hop with Milo!" t0={wordAt(L2.rock, "Can")} t1={T_HOP + 1.4} now={now} />
      <Pill text="What will happen?" t0={lineEnd(L3.uhoh)} t1={lineAt(L3.achoo) - 0.1} now={now} />
      <Pill text="Should Leo let him go?" t0={lineAt(L4.should)} t1={lineAt(L4.sincere) - 0.1} now={now} />
      <Pill text="What is it?" t0={lineEnd(L2.guess)} t1={lineAt(L2.mane) - 0.1} now={now} />
      {!(now >= lineAt(L2.song) - 0.2 && now <= lineEnd(L2.singAlong) + 1.6) && <Subtitles now={now} top={closeUp} />}
      {/* audio */}
      <Html5Audio src={staticFile("lion/voiceover.wav")} trimBefore={Math.round(from * FPS)} volume={(fr) => vol(from + fr / FPS)} />
      <Html5Audio
        src={staticFile("lion/music.mp3")}
        trimBefore={Math.round(from * FPS)}
        volume={(fr) => {
          const sec = from + fr / FPS;
          const gap = LINES.reduce((m, l) => Math.min(m, sec < l.start ? l.start - sec : sec > l.end ? sec - l.end : 0), 99);
          return (0.05 + 0.08 * Math.min(1, gap / 0.4)) * vol(sec);
        }}
      />
      {SFX.filter(([t, , , d]) => t + (d ?? 3) >= from).map(([t, name, v, d], i) => (
        <Sequence key={i} from={Math.round((t - from) * FPS)} durationInFrames={Math.round((d ?? 3) * FPS)}>
          <Html5Audio src={staticFile(`sfx/norm/${name}.mp3`)} volume={(fr) => v * Math.min(1, ((d ?? 3) * FPS - fr) / 12) * vol(t + fr / FPS)} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
