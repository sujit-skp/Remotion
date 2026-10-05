import React from "react";
import { random } from "remotion";
import { Sparkle } from "../../GaneshRace/shapes";
import { ol } from "../cast";
import { Cue, c, each, v } from "../cues";
import { BED, Bedroom, GoldPile, Mansion } from "../interiors";
import { Burst, Coin, GoldenEgg, Hearts, Question, Thought, Twinkles, Word, Zzz } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, G, Pt, bump, clamp01, easeOut, hold, mix, pop, qbez, ramp, track, window4 } from "../theme";
import { L, Name, W } from "../timing";
import { BarnInside, FARM_S, Farm, NEST, NestBack, NestFront, SKY } from "../world";
import { SceneProps } from "./S1Hook";

// 10. The Night in the Barn — Jack can't sleep, dreams of gold, tiptoes to the barn with a lantern, remembers the good things,
// then greed wins: he shouts and shakes the nest (never touching Goldie), Goldie flees through the window into the night,
// the nest is empty — "Not one. Not two. Not hundreds." — his heart sinks, and he calls into the dark: "Goldie, come back!"
const NIGHT = L(116, "NARRATOR");
const TOSS = W(116, "tossed");
const IMG = [W(117, "gold"), W(117, "giant"), W(117, "being")];
const RICH = W(117, "richest");
const WAIT = L(118, "JACK");
const SITUP = WAIT.start - 0.25;
const OUTBED = W(119, "out");
const TIPTOE = W(119, "tiptoed");
const MOON = W(119, "moon");
const SILENT = W(119, "farm");
const OPENED = W(120, "opened");
const CREAK = W(120, "Creeeak");
const SLEEP = W(120, "Goldie");
const MEM = L(121, "NARRATOR");
const MEMS = [W(121, "first"), W(121, "new", 0), W(121, "food"), W(121, "new", 1)];
const HENRY = L(122, "JACK");
const STEP = W(123, "step");
const AGAIN = W(123, "imagined");
const GREED = W(123, "greed");
const BIGGER = W(123, "bigger");
const WHY = L(124, "JACK");
const TERRIBLE = L(125, "NARRATOR");
const SHOUT = L(126, "JACK");
const SHOUTS: [number, string][] = [
  [W(126, "Wake"), "WAKE UP!"],
  [W(126, "No"), "NO MORE WAITING!"],
  [W(126, "Give"), "ALL THE GOLDEN EGGS!"],
  [W(126, "All", 1), "ALL OF THEM!"],
  [W(126, "Right"), "RIGHT NOW!"],
];
const SHOOK = W(127, "shook");
const STRAW_AT = [W(127, "tossed"), W(127, "straw"), W(127, "everywhere"), W(127, "everywhere") + 0.4, W(127, "looking"), W(127, "treasure"), W(127, "inside")];
const HONKS = L(128, "GOLDIE");
const HONK_AT = [W(128, "Honk", 0), W(128, "Honk", 1), W(128, "Honk", 2)];
const POOR = L(129, "NARRATOR");
const FLAP = W(129, "flapped");
const SQUEEZE = W(129, "squeezed");
const WINDOW = W(129, "window");
const RAN = W(129, "ran");
const EMPTY = L(130, "NARRATOR");
const NOEGGS = W(130, "no");
const NOTS = [W(130, "Not", 0), W(130, "Not", 1), W(130, "Not", 2)];
const NOTX = [W(130, "one"), W(130, "two"), W(130, "hundreds")];
const NOTHING = W(130, "Nothing");
const WHERE = L(131, "JACK");
const NONE = L(132, "NARRATOR");
const JUST = W(132, "Goldie");
const ONE = W(132, "one");
const NEVER = W(132, "never");
const HUNDREDS = W(132, "hundreds");
const HEART = L(133, "NARRATOR");
const SANK = W(133, "sank");
const BUSY = W(133, "busy");
const FORGOT = W(133, "forgotten");
const HERSELF = W(133, "Goldie");
const CALL = L(134, "JACK");
const CALLS: [number, string][] = [
  [W(134, "Goldie", 0), "Goldie!"],
  [W(134, "Goldie", 1), "Goldie,"],
  [W(134, "come"), "come back!"],
];

const FARM_CUT = MOON - 0.25;
const BARN_CUT = SLEEP - 0.45;
const CALL_CUT = CALL.start - 0.45;

// ---------------------------------------------------------------- small props of this scene
const S10Defs: React.FC = () => (
  <defs>
    <radialGradient id="s10Glow">
      <stop offset="0" stopColor="#ffe9a0" stopOpacity="0.9" />
      <stop offset="0.5" stopColor="#ffcf5a" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ffcf5a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="s10Gold">
      <stop offset="0" stopColor="#ffe066" stopOpacity="0.85" />
      <stop offset="1" stopColor="#ffb400" stopOpacity="0" />
    </radialGradient>
    <linearGradient id="s10Beam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#cfe0ff" stopOpacity="0.5" />
      <stop offset="1" stopColor="#cfe0ff" stopOpacity="0" />
    </linearGradient>
    <radialGradient id="s10Vig">
      <stop offset="0.45" stopColor="#0b0f24" stopOpacity="0" />
      <stop offset="1" stopColor="#0b0f24" stopOpacity="0.95" />
    </radialGradient>
    {/* old-photo memories: sepia and a little soft */}
    <filter id="s10Sepia" x="-10%" y="-10%" width="120%" height="120%">
      <feColorMatrix type="matrix" values="0.393 0.769 0.189 0 0  0.349 0.686 0.168 0 0  0.272 0.534 0.131 0 0  0 0 0 1 0" />
      <feGaussianBlur stdDeviation="1.4" />
    </filter>
  </defs>
);

// A small farm lantern hanging from the hand (origin at the top of its handle)
const Lantern: React.FC<{ readonly t: number; readonly s?: number; readonly swing?: number }> = ({ t, s = 1, swing = 1 }) => (
  <g transform={`scale(${s}) rotate(${Math.sin(t * 3.1) * 7 * swing})`}>
    <circle cy={48} r={70} fill="url(#s10Glow)" />
    <path d="M-14 16 Q-14 -4 0 -4 Q14 -4 14 16" stroke="#5a4636" strokeWidth={4} fill="none" />
    <path d="M-20 24 L20 24 L14 14 L-14 14Z" fill="#6b5442" {...ol("#6b5442", 1.6)} />
    <rect x={-17} y={24} width={34} height={46} rx={7} fill="#ffe9a0" {...ol("#e9b84a", 2)} />
    <path d={`M0 62 Q${-8 + Math.sin(t * 11) * 2} 50 0 ${38 + Math.sin(t * 13) * 2} Q8 50 0 62Z`} fill="#ff9f2e" />
    <path d="M0 58 Q-3 52 0 46 Q3 52 0 58Z" fill="#fff6d0" />
    <path d="M-17 47 L17 47 M0 24 L0 34" stroke="#6b5442" strokeWidth={2.5} opacity={0.6} />
    <rect x={-21} y={68} width={42} height={9} rx={4} fill="#6b5442" {...ol("#6b5442", 1.6)} />
  </g>
);

// A crown for the "richest man in the world" daydream (origin at its bottom middle)
const Crown: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M-44 0 L-50 -50 L-24 -24 L0 -60 L24 -24 L50 -50 L44 0Z" fill={G.gold} {...ol(G.gold, 2.4)} />
    <rect x={-46} y={-10} width={92} height={14} rx={5} fill={G.goldMid} {...ol(G.goldMid, 2)} />
    <circle cx={0} cy={-3} r={6} fill="#ff5c8a" />
    <circle cx={-26} cy={-3} r={5} fill="#5ad1ff" />
    <circle cx={26} cy={-3} r={5} fill="#7ed957" />
    {[-50, 0, 50].map((x) => (
      <circle key={x} cx={x} cy={x === 0 ? -62 : -52} r={6} fill={G.goldHi} {...ol(G.goldHi, 1.4)} />
    ))}
  </g>
);

// Memory pictures (drawn at the centre of a thought cloud)
const MemRoof: React.FC = () => (
  <g transform="translate(0 70)">
    <rect x={-90} y={-90} width={180} height={90} fill="#f4e2c0" {...ol("#f4e2c0")} />
    <rect x={-20} y={-56} width={40} height={56} rx={8} fill="#a8743f" {...ol("#a8743f")} />
    <rect x={-72} y={-70} width={34} height={30} rx={4} fill="#9fd3f0" {...ol("#9fd3f0", 1.6)} />
    <rect x={38} y={-70} width={34} height={30} rx={4} fill="#9fd3f0" {...ol("#9fd3f0", 1.6)} />
    <path d="M-116 -86 L0 -170 L116 -86Z" fill="#e0603a" {...ol("#e0603a")} />
    {[-60, -30, 0, 30, 60].map((x) => (
      <path key={x} d={`M${x * 1.3} -92 L${x * 0.6} -140`} stroke="#b84a2a" strokeWidth={3} />
    ))}
  </g>
);
const MemFood: React.FC = () => (
  <g transform="translate(0 40)">
    <ellipse cx={0} cy={30} rx={150} ry={22} fill="#c08a55" {...ol("#c08a55")} />
    <path d="M-110 0 Q-110 -60 -60 -60 L-10 -60 Q30 -60 30 0Z" fill="#e9a03b" {...ol("#e9a03b")} />
    <path d="M-80 -40 l10 -10 M-50 -44 l10 -10 M-20 -44 l10 -10" stroke="#c97a22" strokeWidth={4} strokeLinecap="round" />
    <path d="M40 -10 Q40 30 85 30 Q130 30 130 -10Z" fill="#ffffff" {...ol("#ffffff")} />
    <ellipse cx={85} cy={-10} rx={45} ry={10} fill="#f5a35a" />
    <circle cx={-30} cy={10} r={18} fill="#ff5c5c" {...ol("#ff5c5c", 1.8)} />
    <circle cx={2} cy={14} r={16} fill="#7ed957" {...ol("#7ed957", 1.8)} />
    <path d="M85 -24 q-8 -16 0 -28 M100 -24 q-8 -16 0 -28" stroke="#ffffff" strokeWidth={4} fill="none" opacity={0.7} />
  </g>
);
const Boot: React.FC<{ readonly x: number }> = ({ x }) => (
  <g transform={`translate(${x} 0)`}>
    <path d="M-26 -90 L22 -90 L22 -20 L62 -14 Q76 -10 74 10 L-26 10Z" fill={G.bootNew} {...ol(G.bootNew)} />
    <rect x={-30} y={8} width={108} height={14} rx={6} fill="#5a2a1a" {...ol("#5a2a1a", 1.8)} />
    <path d="M-12 -80 L-12 -30" stroke="#ff8a7a" strokeWidth={6} strokeLinecap="round" opacity={0.7} />
  </g>
);
const MemBoots: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform="translate(-20 50)">
    <Boot x={-50} />
    <Boot x={50} />
    <Sparkle x={70} y={-80} s={0.6 + Math.sin(t * 5) * 0.2} rot={t * 90} />
  </g>
);

// A see-through "missing" egg (dashed outline), origin at its bottom
const GhostEgg: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M0 -72 C26 -72 42 -40 40 -20 C38 0 20 6 0 6 C-20 6 -38 0 -40 -20 C-42 -40 -26 -72 0 -72Z" fill="#ffffff" fillOpacity={0.12} stroke="#e8e2ff" strokeWidth={4} strokeDasharray="10 8" />
  </g>
);
const RedX: React.FC<{ readonly s: number; readonly r?: number }> = ({ s, r = 70 }) =>
  s <= 0.01 ? null : (
    <g transform={`scale(${s})`}>
      <path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke="#c93a3a" strokeWidth={22} strokeLinecap="round" />
      <path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke="#ff5c5c" strokeWidth={14} strokeLinecap="round" />
    </g>
  );

// Bits of straw: thrown out of the nest in bursts, falling and staying where they land
const STRAW_FROM: Pt = [NEST.x, NEST.y - 10];
const StrawBits: React.FC<{ readonly t: number; readonly bursts: number[]; readonly n?: number; readonly seed: string; readonly power?: number }> = ({ t, bursts, n = 12, seed, power = 1 }) => (
  <g>
    {bursts.map((at, b) =>
      t < at
        ? null
        : new Array(n).fill(true).map((_, i) => {
            const k = `${seed}${b}-${i}`;
            const vx = (random(`${k}x`) - 0.45) * 900 * power;
            const vy = (-420 - random(`${k}y`) * 520) * power;
            const land = 1000 + random(`${k}l`) * 90;
            const u = t - at;
            const tl = (-vy + Math.sqrt(vy * vy + 4 * 700 * (land - STRAW_FROM[1]))) / (2 * 700);
            const uu = Math.min(u, tl);
            const x = STRAW_FROM[0] + vx * uu;
            const y = Math.min(land, STRAW_FROM[1] + vy * uu + 700 * uu * uu);
            const rot = random(`${k}r`) * 360 + uu * 600 * (random(`${k}s`) > 0.5 ? 1 : -1);
            return (
              <g key={k} transform={`translate(${x} ${y}) rotate(${rot})`}>
                <path d="M-16 0 L16 0" stroke="#c9963a" strokeWidth={7} strokeLinecap="round" />
                <path d="M-15 0 L15 0" stroke="#f2cf6b" strokeWidth={4} strokeLinecap="round" />
              </g>
            );
          }),
    )}
  </g>
);

// A white feather drifting down
const Feather: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly at: number; readonly fall?: number; readonly seed?: number }> = ({ x, y, t, at, fall = 420, seed = 0 }) => {
  const u = ramp(t, at, at + 4);
  if (u <= 0) return null;
  const fx = x + Math.sin(u * 9 + seed) * 50 + u * 40;
  const fy = y + easeOut(u) * fall;
  return (
    <g transform={`translate(${fx} ${fy}) rotate(${Math.sin(u * 9 + seed) * 40})`} opacity={1 - ramp(u, 0.8, 1) * 0.6}>
      <path d="M0 -26 Q14 -8 0 26 Q-14 -8 0 -26Z" fill="#ffffff" {...ol("#ffffff", 1.6)} />
      <path d="M0 -20 L0 30" stroke="#d8d4e8" strokeWidth={2} />
    </g>
  );
};

// A heart that drops and gets a crack (gentle, for "Jack's heart sank")
const SinkingHeart: React.FC<{ readonly x: number; readonly y: number; readonly t: number }> = ({ x, y, t }) => {
  const s = pop(t, W(133, "heart") - 0.1, 0.4) * (1 - ramp(t, BUSY - 0.4, BUSY));
  if (s <= 0.01) return null;
  const drop = easeOut(ramp(t, SANK, SANK + 1.3)) * 130;
  const crack = ramp(t, SANK + 0.3, SANK + 0.6);
  const beat = 1 + bump((t - W(133, "heart")) % 0.8, 0, 0.18) * 0.1 * (1 - ramp(t, SANK, SANK + 0.8));
  const col = mix(0, 1, ramp(t, SANK, SANK + 1.3));
  const fill = col > 0.5 ? "#e8708a" : "#ff5c8a";
  return (
    <g transform={`translate(${x} ${y + drop}) scale(${s * beat * (1 - col * 0.15)}) rotate(${col * -12})`}>
      <path d="M0 40 C-80 -10 -56 -80 0 -40 C56 -80 80 -10 0 40Z" fill={fill} {...ol(fill, 3)} />
      <ellipse cx={-26} cy={-34} rx={10} ry={6} fill="#ffd0dc" transform="rotate(-30 -26 -34)" />
      {crack > 0.01 && <path d="M2 -40 L-10 -18 L8 -4 L-6 16" stroke="#a83a52" strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90" strokeDashoffset={90 * (1 - crack)} />}
    </g>
  );
};

// Screen position of a world point (layer p = 1)
const useScreen = (cam: Cam) => {
  const v = useView();
  const z = cam.z * v.zoom;
  const cy = cam.y + v.dy / v.zoom;
  return (p: Pt): Pt => [v.w / 2 + (p[0] - cam.x) * z, v.h / 2 + (p[1] - cy) * z];
};

// ---------------------------------------------------------------- 1. the bedroom: tossing, dreaming of gold, "I can't wait anymore"
const BED_CAM: [number, Cam][] = [
  [NIGHT.start, { x: 880, y: 640, z: 1.2 }],
  [TOSS - 0.6, { x: 830, y: 700, z: 1.55 }],
  [L(117).start + 0.2, { x: 830, y: 700, z: 1.55 }],
  [IMG[0] + 0.4, { x: 900, y: 540, z: 1.0 }],
  [IMG[2] - 0.3, { x: 960, y: 520, z: 0.98 }],
  [WAIT.start - 0.3, { x: 860, y: 620, z: 1.15 }],
  [OUTBED, { x: 700, y: 640, z: 1.1 }],
  [FARM_CUT, { x: 380, y: 650, z: 1.1 }],
];
const BedShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, BED_CAM), t, 0.6);
  const toss = ramp(t, TOSS - 0.3, TOSS + 0.1) * (1 - 0.65 * ramp(t, IMG[0] - 0.5, IMG[0])) * (1 - ramp(t, SITUP - 0.3, SITUP));
  const sitting = t >= SITUP && t < OUTBED + 0.1;
  const standing = t >= OUTBED + 0.1;
  const dream = t > IMG[0] - 0.3 && t < SITUP;
  const lying = stage(t, [
    [
      "JACK",
      0,
      0,
      {
        s: 1,
        noHat: true,
        newBoots: true,
        shadow: false,
        lookAt: dream ? [0.9, -0.4] : [0.6, Math.sin(t * 1.3) * 0.5],
        slant: dream ? 0 : 0.5,
        expr: dream ? "grin" : "flat",
        big: dream ? window4(t, RICH - 0.3, RICH, SITUP - 0.6, SITUP) * 0.7 : 0,
        happy: t > IMG[2] && t < RICH - 0.4 ? true : undefined,
      },
    ],
  ]);
  const head = (
    <g transform={`translate(74 -139) rotate(${-90 + Math.sin(t * 5) * 7 * toss}) scale(0.75)`}>
      <Actors list={lying} t={t} />
    </g>
  );
  const sit = stage(t, [
    [
      "JACK",
      -215,
      -6,
      {
        s: 0.8,
        noHat: true,
        newBoots: true,
        shadow: false,
        seat: 1,
        hop: bump(t, SITUP, SITUP + 0.3) * 30,
        slant: -0.5,
        lookAt: "cam",
        armL: 40,
        armR: t > WAIT.start ? 60 : 30,
        elbowR: t > WAIT.start ? 60 : 10,
      },
    ],
  ]);
  const j = walker(t, [
    [OUTBED + 0.1, 560],
    [TIPTOE - 0.1, 540],
    [FARM_CUT + 0.2, 60],
  ]);
  const tip = t > TIPTOE - 0.1;
  const walkCast = stage(t, [
    [
      "JACK",
      j.x,
      985,
      {
        s: 0.8,
        noHat: true,
        newBoots: true,
        face: tip ? -1 : 1,
        walk: j.walk * 0.7,
        phase: j.phase,
        hop: tip ? bump((t - TIPTOE) % 0.75, 0.05, 0.6) * 18 : bump(t, OUTBED + 0.1, OUTBED + 0.5) * 24,
        crouch: tip ? 0.18 : 0,
        lean: tip ? 7 : 0,
        armL: tip ? 55 : 20,
        elbowL: tip ? 40 : 8,
        armR: 30,
        elbowR: -40,
        holdR: <Lantern t={t} s={1.1} />,
        lookAt: tip ? [1, -0.1] : "cam",
        brow: 0.4,
        slant: -0.3,
      },
    ],
  ]);
  // three daydreams above the bed
  const headPt: Pt = [BED.x - 176, BED.y - 150];
  const bubble = (at: number) => window4(t, at - 0.35, at, SITUP - 0.3, SITUP) * pop(t, at - 0.35, 0.45);
  return (
    <Bedroom
      t={t}
      cam={cam}
      toss={toss}
      sitUp={sitting || standing ? 1 : 0}
      empty={standing}
      head={sitting ? <Actors list={sit} t={t} /> : standing ? null : head}
      children={
        <>
          <S10Defs />
          {standing && <Actors list={walkCast} t={t} />}
          {!standing && !sitting && <Word x={BED.x - 120} y={BED.y - 330} s={window4(t, TOSS - 0.1, TOSS + 0.2, IMG[0] - 0.8, IMG[0] - 0.4) * 0.8} text="toss… turn…" size={52} color="#d9d2ff" rot={-6} />}
          <Thought x={520} y={390} s={bubble(IMG[0])} w={330} h={240} tx={headPt[0] - 30} ty={headPt[1] - 60}>
            {[-70, 0, 70, -35, 35, 0].map((x, i) => (
              <g key={i} transform={`translate(${x} ${i < 3 ? 40 : i < 5 ? 0 : -40})`}>
                <Coin s={0.9} spin={t * 3 + i} />
              </g>
            ))}
            {[0, 1, 2].map((i) => {
              const u = (t * 0.9 + i / 3) % 1;
              return (
                <g key={`f${i}`} transform={`translate(${-90 + i * 90} ${-90 + u * 110})`} opacity={Math.sin(u * Math.PI)}>
                  <Coin s={0.6} spin={t * 5 + i} />
                </g>
              );
            })}
          </Thought>
          <Thought x={940} y={290} s={bubble(IMG[1])} w={380} h={270} tx={headPt[0] + 40} ty={headPt[1] - 80}>
            <g transform="translate(0 95)">
              <Mansion s={0.62} />
            </g>
            <Twinkles x={0} y={-30} t={t} r={140} n={4} s={1} />
          </Thought>
          <Thought x={1390} y={380} s={bubble(IMG[2])} w={400} h={300} tx={headPt[0] + 90} ty={headPt[1] - 60}>
            <g transform="translate(60 110)">
              <GoldPile s={0.45} t={t} />
            </g>
            <g transform="translate(-70 115)">
              <Actors list={stage(t, [["JACK", 0, 0, { s: 0.36, noHat: true, newBoots: true, happy: true, expr: "grin", armL: 150, armR: 150, elbowL: 20, elbowR: 20, hop: Math.abs(Math.sin(t * 5)) * 20, shadow: false, auto: false }]])} t={t} />
              <g transform={`translate(${14 * 0.36} ${-495 * 0.36 - Math.abs(Math.sin(t * 5)) * 20})`}>
                <Crown s={0.5} />
              </g>
            </g>
            <text x={40} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill={G.gold} stroke={G.goldDark} strokeWidth={3} paintOrder="stroke" transform={`scale(${pop(t, RICH, 0.4)})`}>
              RICHEST!
            </text>
          </Thought>
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- 2. the moonlit farm: tiptoeing to the barn with a lantern
const FARM_CAM: [number, Cam][] = [
  [FARM_CUT, { x: 1520, y: 330, z: 0.85 }],
  [MOON + 1.4, { x: 1540, y: 360, z: 0.88 }],
  [SILENT - 0.2, { x: 1450, y: 720, z: 1.2 }],
  [OPENED - 0.4, { x: 1780, y: 730, z: 1.35 }],
  [CREAK, { x: 1960, y: 690, z: 1.6 }],
  [BARN_CUT, { x: 1990, y: 690, z: 1.7 }],
];
const FarmWalk: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, FARM_CAM), t, 0.6);
  const toScreen = useScreen(cam);
  const j = walker(t, [
    [FARM_CUT, 1080],
    [OPENED - 0.3, 1790],
    [CREAK + 0.3, 1790],
    [BARN_CUT, 1960],
  ]);
  const cast = stage(t, [
    [
      "JACK",
      j.x,
      945,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: 1,
        walk: j.walk * 0.75,
        phase: j.phase,
        hop: j.walk > 0.1 ? bump((t * 1.3) % 1, 0.05, 0.7) * 16 : 0,
        crouch: 0.15,
        lean: 6,
        armL: 55,
        elbowL: 40,
        armR: 30,
        elbowR: -40,
        holdR: <Lantern t={t} s={1.1} />,
        lookAt: t > OPENED ? [1, -0.2] : [1, 0],
        brow: 0.4,
      },
    ],
  ]);
  const lamp = toScreen([j.x + 40, 945 - 170 * FARM_S.JACK]);
  const moon = [1450 + (960 - cam.x) * 0.05, 200 + (540 - cam.y) * 0.05];
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.night}
      barnDoor={ramp(t, OPENED, CREAK + 0.4) * 0.85}
      children={
        <>
          <S10Defs />
          <Actors list={cast} t={t} />
          {/* fireflies: the only thing moving on the silent farm */}
          {new Array(7).fill(true).map((_, i) => (
            <circle key={i} cx={1150 + i * 140 + Math.sin(t * 0.8 + i) * 40} cy={760 + Math.sin(t * 1.1 + i * 2) * 50} r={5} fill="#fff59a" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))} />
          ))}
        </>
      }
      front={
        <g>
          <Word x={2000} y={520} s={pop(t, CREAK, 0.4) * (1 - ramp(t, BARN_CUT - 0.3, BARN_CUT))} text="Creeeak…" size={70} color="#d9d2ff" rot={-6} />
          <Word x={1500} y={600} s={window4(t, SILENT, SILENT + 0.4, OPENED - 0.6, OPENED - 0.2) * 0.9} text="shhh…" size={60} color="#bfe6ff" rot={4} />
        </g>
      }
      overlay={
        <g style={{ mixBlendMode: "screen" }}>
          <circle cx={moon[0]} cy={moon[1]} r={170 + Math.sin(t * 2) * 10} fill="url(#s10Glow)" opacity={window4(t, MOON - 0.2, MOON + 0.4, SILENT - 0.6, SILENT) * 0.8} />
          <circle cx={lamp[0]} cy={lamp[1]} r={260 * cam.z} fill="url(#s10Glow)" opacity={0.55} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- 3. inside the dark barn
const FLOOR = 990;
const IN_NEST: Pt = [NEST.x, NEST.y + 20];
const GOLDIE_FLOOR: Pt = [1470, FLOOR];
const WIN: Pt = [1600, 420];
const LAMP_DOWN = TERRIBLE.start + 0.3;
const HOP_OUT = [POOR.start, POOR.start + 0.8] as const;
const FLY = [FLAP + 0.2, SQUEEZE + 0.6] as const;
const OUTSIDE = WINDOW + 0.15;

const JX: [number, number][] = [
  [BARN_CUT, 120],
  [MEM.start - 0.3, 720],
  [STEP - 0.05, 720],
  [STEP + 0.6, 610],
  [LAMP_DOWN + 0.6, 610],
  [SHOUT.start - 0.1, 960],
  [SHOOK - 0.3, 960],
  [SHOOK, 930],
  [HONK_AT[0] + 0.05, 930],
  [HONK_AT[0] + 0.5, 800],
  [WHERE.start - 0.2, 800],
  [WHERE.start + 0.4, 960],
  [HERSELF + 0.6, 960],
  [CALL_CUT + 0.05, 420],
];

const BARN_CAM: [number, Cam][] = [
  [BARN_CUT, { x: 900, y: 640, z: 1.05 }],
  [SLEEP + 0.3, { x: 1150, y: 760, z: 1.55 }],
  [MEM.start, { x: 1100, y: 720, z: 1.3 }],
  [MEMS[0] - 0.6, { x: 980, y: 560, z: 1.0 }],
  [MEM.end, { x: 960, y: 560, z: 1.0 }],
  [HENRY.start + 0.3, { x: 760, y: 600, z: 1.5 }],
  [STEP + 0.6, { x: 700, y: 620, z: 1.35 }],
  [AGAIN, { x: 820, y: 560, z: 1.1 }],
  [BIGGER, { x: 760, y: 560, z: 1.25 }],
  [WHY.start + 0.2, { x: 640, y: 600, z: 2.2 }],
  [WHY.end, { x: 640, y: 600, z: 2.3 }],
  [TERRIBLE.start + 0.6, { x: 900, y: 640, z: 1.05 }],
  [SHOUT.start + 0.2, { x: 1080, y: 650, z: 1.3 }],
  [SHOUT.end, { x: 1100, y: 650, z: 1.35 }],
  [SHOOK, { x: 1120, y: 700, z: 1.45 }],
  [HONKS.start, { x: 1150, y: 680, z: 1.35 }],
  [POOR.start + 0.6, { x: 1260, y: 660, z: 1.3 }],
  [FLAP, { x: 1300, y: 640, z: 1.2 }],
  [SQUEEZE, { x: 1520, y: 480, z: 1.6 }],
  [OUTSIDE + 0.5, { x: 1600, y: 420, z: 2.3 }],
  [EMPTY.start, { x: 1610, y: 420, z: 2.35 }],
  [EMPTY.start + 1, { x: 1200, y: 780, z: 1.6 }],
  [NOTS[0] - 0.4, { x: 1260, y: 640, z: 1.4 }],
  [NOTHING + 0.6, { x: 1240, y: 650, z: 1.4 }],
  [WHERE.start + 0.3, { x: 1120, y: 720, z: 1.5 }],
  [JUST - 0.5, { x: 1120, y: 620, z: 1.2 }],
  [HEART.start, { x: 1100, y: 620, z: 1.2 }],
  [SANK, { x: 980, y: 640, z: 1.7 }],
  [BUSY, { x: 1000, y: 600, z: 1.35 }],
  [HERSELF + 0.6, { x: 1050, y: 580, z: 1.2 }],
  [CALL_CUT, { x: 800, y: 620, z: 1.15 }],
];

const BarnShot: React.FC<SceneProps> = ({ t }) => {
  const shoutShake = Math.max(0, ...SHOUTS.map(([a]) => bump(t, a, a + 0.5)));
  const nestShake = window4(t, SHOOK - 0.1, SHOOK + 0.2, L(127).end - 0.2, L(127).end + 0.3);
  const base = drift(camAt(t, BARN_CAM), t, 0.7);
  const cam = { ...base, x: base.x + Math.sin(t * 43) * 7 * shoutShake + Math.sin(t * 31) * 5 * nestShake, y: base.y + Math.cos(t * 37) * 4 * shoutShake };
  const j = walker(t, JX, 30);
  const tiptoe = t < MEM.start;
  const running = t > HERSELF + 0.6;
  const lampInHand = t < LAMP_DOWN + 0.3;
  const lampAt: Pt = [610 + 70, FLOOR + 6];
  const shaking = t > SHOOK - 0.1 && t < L(127).end + 0.2;
  const searching = t > WHERE.start + 0.3 && t < NONE.start + 0.6;
  const memOn = t > MEM.start && t < HENRY.end + 0.3;
  const greed = hold(t, AGAIN + 0.2, AGAIN + 0.8, TERRIBLE.start, TERRIBLE.start + 0.8);
  const sad = t > EMPTY.start;
  const startled = t > HONK_AT[0] && t < EMPTY.start;

  // Goldie: asleep in the nest → woken by the shouting → honks and stands → hops down → flies up and squeezes out of the window
  const woke = t > SHOUT.start + 0.9;
  const hopU = easeOut(ramp(t, HOP_OUT[0], HOP_OUT[1]));
  const flyU = ramp(t, FLY[0], FLY[1]);
  let gPos: Pt = IN_NEST;
  if (hopU > 0) gPos = qbez(IN_NEST, [IN_NEST[0] + 130, IN_NEST[1] - 180], GOLDIE_FLOOR, hopU);
  if (flyU > 0) gPos = qbez(GOLDIE_FLOOR, [GOLDIE_FLOOR[0] + 160, 640], WIN, easeOut(flyU));
  const inNest = hopU <= 0;
  const gone = t > OUTSIDE;
  const gScale = 0.95 * mix(1, 0.5, flyU);
  const squash = ramp(t, FLY[1] - 0.6, OUTSIDE);
  const tremble = woke && !gone ? Math.sin(t * 40) * 2.5 : 0;
  const wobble = Math.sin(t * 26) * 5 * nestShake;

  const jackOpts: Opts = {
    newBoots: true,
    face: running ? -1 : 1,
    walk: tiptoe ? j.walk * 0.6 : j.walk,
    phase: j.phase,
    hop: tiptoe && j.walk > 0.1 ? bump((t * 1.4) % 1, 0.05, 0.7) * 16 : undefined,
    crouch: (tiptoe ? 0.15 : 0) + hold(t, LAMP_DOWN, LAMP_DOWN + 0.25, LAMP_DOWN + 0.35, LAMP_DOWN + 0.6) * 0.6 + (shaking ? 0.35 : 0) + (searching ? 0.55 : 0),
    lean: tiptoe ? 6 : shaking ? 10 + Math.sin(t * 26) * 4 : searching ? 12 : t > STEP && t < STEP + 0.6 ? -6 : 0,
    armL: shaking ? 55 + Math.sin(t * 13) * 25 : t > SHOUT.start && t < SHOUT.end ? 60 + Math.sin(t * 6) * 15 : startled ? 150 : searching ? 40 + Math.sin(t * 9 + 1) * 20 : tiptoe ? 55 : undefined,
    elbowL: shaking ? 30 : t > SHOUT.start && t < SHOUT.end ? 40 : startled ? 30 : tiptoe ? 40 : undefined,
    armR: lampInHand ? 30 : shaking ? 45 + Math.sin(t * 22) * 30 : searching ? 40 + Math.sin(t * 9) * 25 : t > SHOUT.start && t < SHOUT.end ? 155 + Math.sin(t * 7) * 15 : startled ? 150 : undefined,
    elbowR: lampInHand ? -40 : shaking ? 20 : t > SHOUT.start && t < SHOUT.end ? 10 : startled ? 30 : undefined,
    holdR: lampInHand ? <Lantern t={t} s={1.05} /> : undefined,
    lookAt: memOn ? [0.4, -0.9] : greed > 0.3 && t < WHY.start ? [0.4, -0.8] : t > WHY.start && t < WHY.end ? "cam" : startled && !gone ? "GOLDIE" : gone && t < EMPTY.start ? { at: WIN } : sad && t < HEART.start ? { at: [NEST.x, NEST.y] } : t > FORGOT && !running ? [0.5, -0.8] : undefined,
    happy: t > MEMS[0] && t < MEM.end ? true : undefined,
    slant: greed > 0.3 ? -0.8 : sad ? 0.9 : undefined,
    expr: greed > 0.3 && t < TERRIBLE.start ? "grin" : startled ? "o" : sad ? "sad" : undefined,
    wide: startled ? 0.9 : t > HERSELF - 0.2 && t < HERSELF + 0.8 ? 0.8 : undefined,
    tilt: t > SANK && t < BUSY ? -8 : undefined,
  };
  const goldie: Opts = {
    face: flyU > 0 ? 1 : -1,
    sit: inNest ? 1 - ramp(t, HONK_AT[0] - 0.15, HONK_AT[0] + 0.15) : 0,
    open: woke ? undefined : 0.05,
    s: gScale,
    wide: woke ? 1 : undefined,
    big: woke && t < HONK_AT[0] ? 0.4 : undefined,
    slant: woke ? 0.8 : undefined,
    expr: woke ? "o" : undefined,
    neck: woke && t < HONK_AT[0] ? -0.5 : undefined,
    puff: woke ? 0.25 : 0,
    lean: woke && inNest && t < HONK_AT[0] ? 8 : 0,
    flap: flyU > 0 && !gone ? 1 : hopU > 0 && hopU < 1 ? 0.8 : undefined,
    lookAt: woke && flyU <= 0 ? "JACK" : undefined,
    shadow: flyU <= 0 && !inNest,
    z: 2000,
  };
  const list: [Name, number, number, Opts][] = [["JACK", j.x, FLOOR, jackOpts]];
  const cast = stage(t, [...list, ["GOLDIE", gPos[0] + tremble, gPos[1], goldie]]);
  const jack = cast.filter((a) => a.name === "JACK");
  const goose = cast.filter((a) => a.name === "GOLDIE");
  const squashT = flyU > 0 ? `translate(${gPos[0]} ${gPos[1] - 80 * gScale}) scale(${1 - squash * 0.5} ${1 + squash * 0.2}) translate(${-gPos[0]} ${-(gPos[1] - 80 * gScale)})` : "";

  // Jack's head and eyes (for the gold glints, the glow and a tear)
  const jf = jackOpts.face ?? 1;
  const js = 0.9;
  const headY = FLOOR - (440 - ((jackOpts.crouch ?? 0) * 74)) * js;
  const eyes: Pt[] = [
    [j.x + (14 - 28) * js * jf, headY],
    [j.x + (14 + 32) * js * jf, headY],
  ];
  const lampScreenAt: Pt = lampInHand ? [j.x + 70 * jf, FLOOR - 200] : [lampAt[0], lampAt[1] - 40];

  // memories (sepia) and the gold daydream
  const memS = (i: number) => pop(t, MEMS[i] - 0.25, 0.45) * (1 - ramp(t, HENRY.start - 0.2, HENRY.start + 0.2));
  const memSpots: [number, number][] = [
    [430, 300],
    [790, 210],
    [1150, 230],
    [1500, 330],
  ];
  const goldS = (pop(t, W(123, "gold") - 0.3, 0.5) * (1 + easeOut(ramp(t, BIGGER - 0.2, BIGGER + 0.6)) * 0.4)) * (1 - ramp(t, WHY.start - 0.2, WHY.start + 0.2));
  const vig = hold(t, TERRIBLE.start, TERRIBLE.start + 1, EMPTY.start, EMPTY.start + 2) * 0.8 + 0.25;

  // straw scattered on the floor stays there for the rest of the shot
  const straw = <StrawBits t={t} bursts={STRAW_AT} seed="s10" />;

  return (
    <BarnInside
      t={t}
      cam={cam}
      light={0}
      glow={0}
      behind={
        <g>
          <S10Defs />
          {/* moonlight through the window */}
          <path d="M1480 440 L1720 440 L1560 1020 L1080 1020Z" fill="url(#s10Beam)" />
          {/* outside the window: a dark hill where Goldie runs off into the night */}
          <clipPath id="s10Win">
            <path d="M1474 440 L1474 290 Q1600 184 1726 290 L1726 440Z" />
          </clipPath>
          <g clipPath="url(#s10Win)">
            <path d="M1460 420 Q1560 392 1640 404 Q1700 396 1740 410 L1740 460 L1460 460Z" fill="#1d2a40" />
            {gone && (
              <g transform={`translate(${mix(1560, 1700, easeOut(ramp(t, OUTSIDE, L(129).end)))} ${mix(424, 410, ramp(t, OUTSIDE, L(129).end))}) scale(${mix(0.2, 0.06, ramp(t, OUTSIDE, L(129).end))})`} opacity={1 - ramp(t, L(129).end - 0.4, L(129).end + 0.3)}>
                <Actors list={stage(t, [["GOLDIE", 0, 0, { s: 1, face: 1, walk: 1, phase: t * 14, wide: 1, flap: 0.6, shadow: false, auto: false }]])} t={t} />
              </g>
            )}
          </g>
          {/* the lantern, once he puts it down */}
          {!lampInHand && (
            <g transform={`translate(${lampAt[0]} ${lampAt[1] - 82})`}>
              <Lantern t={t} s={1.05} swing={0} />
            </g>
          )}
        </g>
      }
      front={
        <g>
          {/* the nest, redrawn here so it can be shaken (with Goldie sitting in it) */}
          <g transform={`rotate(${wobble} ${NEST.x} ${NEST.y + 120}) translate(${Math.sin(t * 31) * 6 * nestShake} 0)`}>
            <g transform={`translate(${NEST.x} ${NEST.y + 120}) scale(${1 + nestShake * 0.04}) translate(${-NEST.x} ${-NEST.y - 120})`}>
              <NestBack x={NEST.x} y={NEST.y} dark={1} />
              {inNest && <Actors list={goose} t={t} />}
              <NestFront x={NEST.x} y={NEST.y} dark={1} />
            </g>
          </g>
          <Zzz x={NEST.x + 10} y={NEST.y - 170} t={t} on={(1 - ramp(t, SHOUT.start + 0.3, SHOUT.start + 0.8)) * 0.8} />
          {straw}
          <StrawBits t={t} bursts={[WHERE.start + 0.5, WHERE.start + 1.0, NONE.start + 0.1]} n={6} seed="s10w" power={0.6} />
          <Actors list={jack} t={t} />
          {!inNest && !gone && (
            <g transform={squashT}>
              <Actors list={goose} t={t} />
            </g>
          )}
          {/* warm lantern light */}
          <circle cx={lampScreenAt[0]} cy={lampScreenAt[1]} r={330} fill="url(#s10Glow)" opacity={0.42} style={{ mixBlendMode: "screen" }} />

          {/* the gold daydream returns, bigger than ever */}
          <Thought x={1080} y={300} s={goldS} w={420} h={300} tx={eyes[1][0] + 30} ty={headY - 80}>
            <circle r={150} fill="url(#s10Gold)" opacity={0.8} />
            <g transform="translate(0 110)">
              <GoldPile s={0.7} t={t} />
            </g>
            {[-120, -60, 60, 120].map((x, i) => (
              <g key={x} transform={`translate(${x} ${-40 + Math.sin(t * 3 + i) * 12})`}>
                <GoldenEgg s={0.6} t={t} />
              </g>
            ))}
            <Twinkles x={0} y={-20} t={t} r={150} n={6} s={1} />
          </Thought>
          {/* greed in his eyes */}
          {greed > 0.01 && (
            <g>
              <circle cx={(eyes[0][0] + eyes[1][0]) / 2} cy={headY} r={120} fill="url(#s10Gold)" opacity={greed * 0.55} style={{ mixBlendMode: "screen" }} />
              {eyes.map(([x, y], i) => (
                <Sparkle key={i} x={x + 4} y={y - 4} s={greed * (0.45 + Math.sin(t * 9 + i) * 0.12)} color="#ffd23f" rot={t * 120} />
              ))}
            </g>
          )}
          {/* the shouting */}
          {SHOUTS.map(([at, text], i) => {
            const next = SHOUTS[i + 1]?.[0] ?? SHOUT.end + 0.5;
            return <Word key={i} x={j.x + (i % 2 ? 60 : -40)} y={430 - (i % 2) * 40} s={pop(t, at, 0.3) * (1 - ramp(t, next - 0.25, next))} text={text} size={i === 2 ? 60 : 70} color={i % 2 ? "#ff8a3d" : "#ff5c5c"} rot={i % 2 ? 6 : -6} />;
          })}
          {/* honks of fright */}
          {HONK_AT.map((a, i) => (
            <Word key={i} x={NEST.x + 40 + i * 110} y={560 - i * 50} s={pop(t, a, 0.3) * (1 - ramp(t, POOR.start, POOR.start + 0.3))} text="HONK!" size={58} color="#ffffff" rot={i % 2 ? 8 : -8} />
          ))}
          <Burst x={IN_NEST[0]} y={IN_NEST[1] - 120} t={t} at={HONK_AT[0]} s={0.8} color="#ffffff" />
          {/* feathers left behind */}
          <Feather x={NEST.x + 20} y={NEST.y - 150} t={t} at={HONK_AT[0] + 0.2} fall={250} seed={1} />
          <Feather x={NEST.x + 160} y={NEST.y - 120} t={t} at={HONK_AT[2]} fall={260} seed={2} />
          <Feather x={WIN[0] - 20} y={WIN[1] + 10} t={t} at={OUTSIDE - 0.1} fall={520} seed={3} />
          <Feather x={WIN[0] + 40} y={WIN[1]} t={t} at={OUTSIDE + 0.3} fall={540} seed={4} />
          <Burst x={WIN[0]} y={WIN[1] - 20} t={t} at={OUTSIDE - 0.1} s={0.7} color="#ffffff" />

          {/* the empty nest: a ghost egg that isn't there */}
          {(() => {
            const g = window4(t, NOEGGS - 0.2, NOEGGS + 0.2, NOTS[0] - 0.6, NOTS[0] - 0.2);
            return g > 0.01 ? (
              <g transform={`translate(${NEST.x} ${NEST.y + 10}) scale(${g})`}>
                <GhostEgg s={1.2} />
                <g transform="translate(0 -40)">
                  <RedX s={ramp(t, W(130, "golden") - 0.1, W(130, "golden") + 0.2) * 0.55} />
                </g>
              </g>
            ) : null;
          })()}
          {/* Not one. Not two. Not hundreds. */}
          {NOTS.map((a, i) => {
            const s = pop(t, a - 0.1, 0.4) * (1 - ramp(t, NOTHING - 0.3, NOTHING + 0.1));
            if (s <= 0.01) return null;
            const x = 1080 + i * 280;
            return (
              <g key={i} transform={`translate(${x} 470) scale(${s})`}>
                <rect x={-120} y={-150} width={240} height={190} rx={30} fill="#2a2f55" fillOpacity={0.75} {...ol("#2a2f55", 3)} />
                {i === 0 && <GhostEgg s={1.1} />}
                {i === 1 && (
                  <g>
                    <g transform="translate(-45 0)">
                      <GhostEgg s={1} />
                    </g>
                    <g transform="translate(45 0)">
                      <GhostEgg s={1} />
                    </g>
                  </g>
                )}
                {i === 2 &&
                  new Array(12).fill(true).map((_, k) => (
                    <g key={k} transform={`translate(${-80 + (k % 6) * 32} ${(k < 6 ? 0 : -48) + (k % 2) * 6})`}>
                      <GhostEgg s={0.42} />
                    </g>
                  ))}
                <text y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#ffffff" stroke="#8a84c0" strokeWidth={3} paintOrder="stroke">
                  {["1", "2", "100s"][i]}
                </text>
                <g transform="translate(0 -40)">
                  <RedX s={easeOut(ramp(t, NOTX[i] + 0.05, NOTX[i] + 0.3)) * 0.9} />
                </g>
              </g>
            );
          })}
          <Word x={1220} y={600} s={pop(t, NOTHING, 0.35) * (1 - ramp(t, WHERE.start, WHERE.start + 0.3))} text="Nothing at all." size={84} color="#d9d2ff" rot={-4} />
          <Question x={j.x - 10} y={440} s={window4(t, WHERE.start, WHERE.start + 0.3, NONE.start + 0.3, NONE.start + 0.7)} t={t} />

          {/* Goldie was just a goose, who could lay one egg a day */}
          {(() => {
            const s = window4(t, JUST - 0.3, JUST + 0.1, NEVER - 0.5, NEVER - 0.1) * pop(t, JUST - 0.3, 0.45);
            if (s <= 0.01) return null;
            return (
              <g transform={`translate(1220 330) scale(${s * 0.9})`}>
                <rect x={-330} y={-170} width={660} height={300} rx={40} fill="#fff8e6" {...ol("#fff8e6", 3)} />
                <g transform="translate(-220 90)">
                  <Actors list={stage(t, [["GOLDIE", 0, 0, { s: 0.6, face: 1, happy: true, shadow: false, auto: false }]])} t={t} />
                </g>
                {[0, 1, 2, 3, 4].map((k) => (
                  <g key={k} transform={`translate(${-80 + k * 90} 20)`}>
                    <rect x={-38} y={-60} width={76} height={100} rx={12} fill="#ffffff" {...ol("#e6d6b8", 2.5)} />
                    <rect x={-38} y={-60} width={76} height={22} rx={8} fill="#ff8a80" />
                    <g transform={`translate(0 30) scale(${pop(t, ONE - 0.1 + k * 0.22, 0.35)})`}>
                      <GoldenEgg s={0.55} t={t} />
                    </g>
                  </g>
                ))}
                <text x={100} y={-90} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#7a4a2a" transform={`scale(${pop(t, ONE, 0.4)})`}>
                  1 egg a day
                </text>
              </g>
            );
          })()}
          {/* "never been hundreds of eggs inside her": the wish full of eggs pops away */}
          <Thought x={1250} y={350} s={window4(t, NEVER - 0.3, NEVER, W(132, "her") - 0.1, W(132, "her") + 0.3)} w={440} h={300} tx={j.x + 40} ty={headY - 80}>
            {new Array(18).fill(true).map((_, k) => {
              const gs = 1 - ramp(t, HUNDREDS + 0.5 + k * 0.04, HUNDREDS + 0.7 + k * 0.04);
              return gs > 0.01 ? (
                <g key={k} transform={`translate(${-150 + (k % 6) * 60} ${-40 + Math.floor(k / 6) * 60}) scale(${gs})`}>
                  <GoldenEgg s={0.5} t={t} />
                </g>
              ) : null;
            })}
          </Thought>
          <Burst x={1250} y={350} t={t} at={HUNDREDS + 0.9} s={1.1} color="#fff6b0" />

          {/* Jack's heart sank */}
          <SinkingHeart x={j.x + 170} y={430} t={t} />
          {(() => {
            const u = ramp(t, SANK + 0.4, SANK + 2.2);
            return u > 0 && u < 1 ? <path transform={`translate(${eyes[1][0] + 8} ${eyes[1][1] + 14 + u * 60})`} d="M0 -10 Q8 4 0 10 Q-8 4 0 -10Z" fill="#9fdcf5" {...ol("#9fdcf5", 1.4)} opacity={1 - ramp(u, 0.8, 1)} /> : null;
          })()}
          {/* so busy wanting more… */}
          <Thought x={j.x + 330} y={330} s={window4(t, BUSY - 0.2, BUSY + 0.2, FORGOT - 0.3, FORGOT) * (1 - ramp(t, W(133, "more") + 0.3, FORGOT) * 0.4)} w={260} h={200} tx={j.x + 60} ty={headY - 80}>
            {[-60, 0, 60].map((x, i) => (
              <g key={x} transform={`translate(${x} ${i === 1 ? -20 : 10})`}>
                <Coin s={0.9} spin={t * 4 + i} />
              </g>
            ))}
            <text x={0} y={80} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#c9a040">
              more…
            </text>
          </Thought>
          {/* …and forgot the most important thing of all: Goldie herself */}
          <Thought x={1250} y={320} s={window4(t, W(133, "important") - 0.3, W(133, "important") + 0.2, HERSELF + 0.6, HERSELF + 1)} w={400} h={320} tx={j.x + 70} ty={headY - 80}>
            <circle r={150} fill="url(#s10Glow)" opacity={0.7} />
            <g transform="translate(-10 110)">
              <Actors list={stage(t, [["GOLDIE", 0, 0, { s: 0.75, face: 1, happy: true, puff: 0.3, shadow: false, auto: false }]])} t={t} />
            </g>
          </Thought>
          <Hearts x={1270} y={240} t={t} on={window4(t, HERSELF - 0.1, HERSELF + 0.3, HERSELF + 0.6, HERSELF + 1)} />
        </g>
      }
      overlay={
        <>
          <rect x={-200} y={-200} width={2320} height={1480} fill="url(#s10Vig)" opacity={vig} />
          <Layer cam={cam} p={1}>
          {/* memories of the good things Goldie gave him — full colour, drawn above the night darkening */}
          {memSpots.map(([x, y], i) => (
            <g key={i}>
              <Thought x={x} y={y} s={memS(i)} w={300} h={230} tx={eyes[0][0] + 40} ty={headY - 80}>
                {i === 0 && (
                  <g transform="translate(0 50)">
                    <GoldenEgg s={1.3} rays={0.4} t={t} />
                  </g>
                )}
                {i === 1 && (
                  <g transform="scale(0.7)">
                    <MemRoof />
                  </g>
                )}
                {i === 2 && (
                  <g transform="scale(0.75)">
                    <MemFood />
                  </g>
                )}
                {i === 3 && <MemBoots t={t} />}
              </Thought>
            </g>
          ))}
          <Hearts x={eyes[0][0] + 20} y={headY - 120} t={t} on={window4(t, MEMS[1], MEMS[1] + 0.5, MEM.end - 0.4, MEM.end)} />
          {/* "Maybe Henry was right…" */}
          <g>
            <Thought x={j.x + 300} y={470} s={window4(t, HENRY.start - 0.1, HENRY.start + 0.3, STEP + 0.4, STEP + 0.8)} w={260} h={250} tx={j.x + 60} ty={headY - 70}>
              <g transform="translate(0 100)">
                <Actors list={stage(t, [["HENRY", 0, 0, { s: 0.36, face: -1, armR: 150 + Math.sin(t * 8) * 15, elbowR: 20, expr: "smile", shadow: false, auto: false }]])} t={t} />
              </g>
            </Thought>
          </g>
          </Layer>
        </>
      }
    />
  );
};

// ---------------------------------------------------------------- 4. at the barn door: "Goldie! Goldie, come back!" into the dark
const CALL_CAM: [number, Cam][] = [
  [CALL_CUT, { x: 1880, y: 700, z: 1.6 }],
  [CALL.start + 0.4, { x: 1860, y: 700, z: 1.55 }],
  [CALL.end + 0.6, { x: 1450, y: 560, z: 0.82 }],
];
const CallShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CALL_CAM), t, 0.6);
  const toScreen = useScreen(cam);
  const x = track(t, [
    [CALL_CUT, 2010],
    [CALL.start, 1890],
  ]);
  const calling = t > CALL.start - 0.1;
  const cast = stage(t, [
    [
      "JACK",
      x,
      930,
      {
        s: FARM_S.JACK,
        newBoots: true,
        face: -1,
        walk: calling ? 0 : 1,
        phase: t * 10,
        armL: calling ? 150 + Math.sin(t * 7) * 12 : 40,
        elbowL: calling ? 10 : 20,
        armR: calling ? 160 + Math.sin(t * 7 + 1) * 12 : 40,
        elbowR: calling ? 10 : 20,
        lean: calling ? -4 : 8,
        lookAt: [1, -0.3],
      },
    ],
  ]);
  const glow = toScreen([2000, 800]);
  return (
    <Farm
      t={t}
      cam={cam}
      sky={SKY.night}
      barnDoor={0.85}
      glow={0.35}
      children={
        <>
          <S10Defs />
          <Actors list={cast} t={t} />
        </>
      }
      front={
        <g>
          {CALLS.map(([at, text], i) => {
            const u = ramp(t, at, at + 2.4);
            if (u <= 0) return null;
            return (
              <g key={i}>
                {[0, 1].map((e) => {
                  const ue = clamp01(u - e * 0.3);
                  if (ue <= 0) return null;
                  return (
                    <g key={e} opacity={(1 - ue) * (1 - e * 0.4)}>
                      <Word x={x - 140 - ue * 700 - e * 60} y={680 - i * 70 - ue * 140 + e * 40} s={(1 - ue * 0.5) * (1 - e * 0.3) * pop(t, at + e * 0.5, 0.3)} text={text} size={60} color="#d9e4ff" rot={-4} />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>
      }
      overlay={<circle cx={glow[0]} cy={glow[1]} r={260 * cam.z} fill="url(#s10Glow)" opacity={0.4} style={{ mixBlendMode: "screen" }} />}
    />
  );
};

export const S10Night: React.FC<SceneProps> = ({ t }) => {
  if (t < FARM_CUT) return <BedShot t={t} />;
  if (t < BARN_CUT) return <FarmWalk t={t} />;
  if (t < CALL_CUT) return <BarnShot t={t} />;
  return <CallShot t={t} />;
};

export const S10_CUES: Cue[] = [
  // bedroom
  c(NIGHT.start + 0.2, "clock-tick", 4, 0.35),
  c(TOSS - 0.1, "creak", 1.2, 0.5),
  c(W(116, "turned") - 0.1, v("creak", 2), 1.2, 0.45),
  c(IMG[0] - 0.35, "pop"),
  c(IMG[0] + 0.2, "coins", 1.5, 0.6),
  c(IMG[1] - 0.35, "pop"),
  c(IMG[1], "heavenly-shimmer", 2.5, 0.5),
  c(IMG[2] - 0.35, "pop"),
  c(RICH, "jackpot", 2, 0.45),
  c(SITUP - 0.3, "swipe", 0.5, 0.6),
  c(SITUP, "boing", 0.6, 0.35),
  c(OUTBED + 0.1, "pop-small"),
  c(TIPTOE, "footsteps", 2.2, 0.3),
  // moonlit farm
  c(FARM_CUT, "crickets", 9, 0.55),
  c(MOON, "heavenly-shimmer1", 3, 0.35),
  c(SILENT, "footsteps", 2.5, 0.25),
  c(OPENED, "creak", 2.4, 0.8),
  c(CREAK, v("creak", 2), 1.6, 0.6),
  // dark barn
  c(SLEEP, "snore-synth", 2.5, 0.35),
  c(MEM.start + 0.4, "heavenly-shimmer2", 3, 0.45),
  ...each(MEMS.map((a) => a - 0.25), "pop", 0.6, 0.8),
  c(MEMS[0] + 0.2, "ding", 1.5, 0.6),
  c(HENRY.start - 0.1, "whoosh-soft", 0.8, 0.5),
  c(STEP, "footsteps", 0.8, 0.4),
  c(W(123, "gold") - 0.3, "coins", 1.5, 0.6),
  c(W(123, "gold"), "heavenly-shimmer", 2.5, 0.45),
  c(GREED - 0.2, "tension-riser", 3.5, 0.5),
  c(BIGGER, "whoosh", 1, 0.5),
  c(WHY.start + 0.3, "heartbeat", 3, 0.5),
  c(TERRIBLE.start, "boom", 2, 0.4),
  c(TERRIBLE.start + 0.3, "pop-small", 0.5, 0.6),
  ...each(SHOUTS.map(([a]) => a), "pop", 0.6, 0.8),
  c(SHOUT.start + 0.9, "gasp", 1.2, 0.6),
  c(SHOOK, "creak", 1.4, 0.7),
  c(SHOOK + 0.4, "bonk", 0.6, 0.5),
  c(SHOOK + 1.1, v("creak", 2), 1.4, 0.6),
  ...each([STRAW_AT[0], STRAW_AT[2], STRAW_AT[4], STRAW_AT[6]], "whoosh", 0.7, 0.45),
  ...each([STRAW_AT[1], STRAW_AT[5]], "swipe", 0.5, 0.5),
  c(HONK_AT[0], "pop"),
  c(HOP_OUT[0], "whoosh-soft", 0.8, 0.5),
  c(HOP_OUT[1], "pop-small"),
  c(FLAP, "whoosh", 0.8, 0.6),
  c(FLAP + 0.6, "whoosh", 0.8, 0.5),
  c(SQUEEZE, "swipe", 0.5, 0.6),
  c(OUTSIDE - 0.1, "pop"),
  c(RAN, "footsteps", 1.5, 0.25),
  c(W(129, "dark"), "tunnel-wind", 3.5, 0.4),
  c(EMPTY.start + 0.3, "crickets", 5, 0.35),
  c(W(130, "golden"), "buzzer-wrong", 0.8, 0.3),
  ...each(NOTS, "pop", 0.5, 0.7),
  ...each(NOTX.map((a) => a + 0.05), "swipe", 0.4, 0.5),
  c(NOTHING, "record-scratch", 1.2, 0.7),
  c(WHERE.start + 0.5, "whoosh-soft", 0.7, 0.5),
  c(WHERE.start + 1.0, "swipe", 0.4, 0.4),
  c(NONE.start + 0.5, "pop-small"),
  c(JUST - 0.3, "heavenly-shimmer1", 2.5, 0.4),
  ...each([0, 1, 2, 3, 4].map((k) => ONE - 0.1 + k * 0.22), "pop-small", 0.4, 0.6),
  c(ONE + 0.3, "ding", 1.2, 0.5),
  c(NEVER - 0.3, "pop"),
  c(HUNDREDS + 0.9, "pop"),
  c(HUNDREDS + 1, "whoosh-soft", 0.8, 0.5),
  c(W(133, "heart") - 0.1, "heartbeat", 3, 0.6),
  c(SANK + 0.2, "sad-trombone", 2, 0.35),
  c(BUSY - 0.2, "coins", 1.2, 0.35),
  c(FORGOT, "whoosh-soft", 0.8, 0.4),
  c(W(133, "important") - 0.3, "heavenly-shimmer2", 3, 0.5),
  c(HERSELF + 0.5, "gasp", 1, 0.5),
  c(HERSELF + 0.7, "footsteps", 1.5, 0.5),
  // at the door, calling into the night
  c(CALL_CUT, "crickets", 4.5, 0.5),
  c(CALL.start, "tunnel-wind", 4, 0.35),
];
