import React from "react";
import { AbsoluteFill } from "remotion";
import { important } from "../../GoldenGoose/hide";
import { Cue, c, each, v } from "../cues";
import { Badge, Bird, Burst, Confetti, Cup, DropFall, Hearts, Litter, NameTag, Pipe, PointDrop, Puppy, RainBarrel, Ripple, Sign, Sparkles, Timer, Toothbrush, WaterDrop, WaterStream, WateringCan, Word, Wrench } from "../props";
import { Actors, Cam, Layer, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FEAT, FONT, P, bump, clamp01, ease, hold, mix, ol, pop, ramp } from "../theme";
import { L, Name, S, W } from "../timing";
import { Backyard, Bathroom, Cloud, FlowerBed, KITCHEN, Kitchen, LollyTree, SCHOOL, SHOWER, SINK, SPOT, SQUARE, School, Square, Sun, Tap, TapDrip, Town, townS } from "../town";
import { SceneProps } from "./types";

// 17. The Water Patrol — the next morning: CHECK THE TAP, the Water Patrol badges, kind reminders at the school sinks, the
// good-habits montage, the whole town joins in, a week later the town blooms, the mayor's giant blue sign, Wally's little cloud
// (Plop!), the final message, everyone shouting EVERY DROP COUNTS, and the end card (subscribe) with Max, Emma and Wally waving.
const START = S(17).start;
L(342, "NARRATOR");
const DIFFERENT = W(342, "different");
const SCHOOL_CUT = W(342, "school") - 0.25;
const LEAVING = W(342, "leaving");
const CHECK = W(342, "check");
L(343, "NARRATOR");
const CHILDREN = W(343, "children");
const WP = W(343, "water");
const CAPTAIN = W(343, "captain");
const VICE = W(343, "vicecaptain");
const SHINY = W(343, "shiny");
const BADGE_CUT = SHINY - 0.1;
const JOB = L(344, "NARRATOR");
const SINKS_CUT = JOB.start - 0.06;
const R1 = L(345, "EMMA");
const R2 = L(346, "MAX");
const R3 = L(347, "EMMA");
const R4 = L(348, "MAX");
const LAUGH = L(349, "NARRATOR");
const LAUGHED = W(349, "laughed");
const SOMETHING = W(349, "something");
const NOTICING = W(349, "noticing");
const HABITS = L(350, "NARRATOR");
const MONT_CUT = HABITS.start - 0.15;
const ANOTHER = [W(350, "another", 0), W(350, "another", 1), W(350, "another", 2), W(350, "and")];
const M_CUTS = [MONT_CUT, ANOTHER[0] - 0.35, ANOTHER[1] - 0.35, ANOTHER[2] - 0.35, ANOTHER[3] - 0.3];
const JOIN = L(351, "NARRATOR");
const JOIN_CUT = JOIN.start - 0.1;
const WEEK = L(352, "NARRATOR");
const WEEK_CUT = WEEK.start - 0.1;
const MAYOR = L(353, "NARRATOR");
const SQUARE_CUT = MAYOR.start - 0.1;
const PUTUP = W(353, "put");
const SV = W(353, "sunnyville");
const BENEATH = L(354, "NARRATOR");
const ASK = L(355, "EMMA");
const LOOKED = W(356, "looked");
const CLOUD_IN = W(356, "floated");
const FELL = W(356, "fell");
const NOSE = W(356, "nose");
const PLOP = W(356, "plop");
const EW = L(357, "EMMA");
const KEEP = L(358, "WALLY");
const WILL = L(359, "MAX");
const PROMISE = L(360, "EMMA");
const MSG = L(361, "NARRATOR");
const MSG_CUT = MSG.start - 0.1;
const MSG_T = { tap: W(361, "tap"), life: W(361, "gives"), food: W(361, "grows"), rivers: W(361, "fills"), trees: W(361, "helps"), animals: W(361, "gives", 1), people: W(361, "helps", 1) };
const WARN = L(362, "NARRATOR");
const WARN_CUT = WARN.start - 0.1;
const WARN_T = [W(362, "running"), W(362, "leaking"), W(362, "water")];
const REM_SV = W(362, "remember");
const REM_KIDS = W(362, "remember", 1);
const REM_DROP = W(362, "remember", 2);
const LASTDROP = W(362, "last");
L(363, "NARRATOR");
const SMALLEST = W(363, "smallest");
const BIGGEST = W(363, "biggest");
const FINALE = L(364, "NARRATOR");
const FIN_CUT = FINALE.start - 0.1;
const TURNED = W(364, "turned");
const SMILED = W(364, "smiled");
const SAID = W(364, "said");
const SHOUT = L(365, "EVERYONE");
const BYE = L(366, "NARRATOR");
const END_CUT = BYE.start - 0.1;
const THE_END = W(366, "end");
const SUB = W(366, "subscribe");
const CUCU = W(366, "channel");
const LIKE = W(366, "like"); // "hit the like button" (CTA changed 2026-10-06: like + subscribe, no tap gag)
const BYEBYE = W(366, "bye");
const WBYE = L(367, "WALLY");
const FILM_END = S(17).end;

// ---------------------------------------------------------------- small local pieces
const cheer = (t: number, seed: number, amt = 1) => Math.abs(Math.sin(t * 6.5 + seed * 1.3)) * 34 * amt;
const wave = (t: number, seed = 0) => 140 + Math.sin(t * 10 + seed) * 22;

// A green bin with a recycling drop on it (origin at the bottom centre, ~170 tall)
const BinArt: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly lid?: number }> = ({ x, y, s = 1, lid = 0 }) => {
  const g = "#36c46f";
  const g2 = "#5fe08a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-62 -150 L62 -150 L52 0 L-52 0Z" fill={g} {...ol(g)} />
      {[-30, 0, 30].map((k) => (
        <path key={k} d={`M${k} -130 L${k * 0.85} -16`} stroke={g2} strokeWidth={8} strokeLinecap="round" />
      ))}
      <g transform={`rotate(${-lid * 40} -70 -152)`}>
        <rect x={-72} y={-170} width={144} height={22} rx={10} fill={g2} {...ol(g2)} />
        <rect x={-18} y={-182} width={36} height={14} rx={6} fill={g2} {...ol(g2)} />
      </g>
      <WaterDrop x={0} y={-62} r={22} face color="#ffffff" />
    </g>
  );
};
const Bin = important(BinArt);

// A glass jar that fills with saved water (origin at the bottom centre, ~300 tall), with a counter above
const JarArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly level: number; readonly n: number }> = ({ x, y, s, t, level, n }) => {
  if (s <= 0.01) return null;
  const lv = -20 - clamp01(level) * 230;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-130} y={-10} width={260} height={24} rx={10} fill="#ffb84d" {...ol("#ffb84d")} />
      <path d="M-100 -270 Q-118 -140 -100 -20 Q-96 -6 -80 -6 L80 -6 Q96 -6 100 -20 Q118 -140 100 -270Z" fill="#e8f8ff" opacity={0.9} {...ol("#bfe6ff", 3)} />
      {level > 0.01 && (
        <path d={`M-104 ${lv + Math.sin(t * 3) * 4} Q0 ${lv - 12} 104 ${lv + Math.sin(t * 3 + 1) * 4} L100 -20 Q96 -8 80 -8 L-80 -8 Q-96 -8 -100 -20Z`} fill={P.water} {...ol(P.water, 2)} />
      )}
      {level > 0.2 && <WaterDrop x={0} y={lv + 70} r={26} face color={P.waterLight} />}
      <rect x={-108} y={-296} width={216} height={30} rx={12} fill="#ff6fb1" {...ol("#ff6fb1")} />
      <path d="M-70 -240 Q-80 -150 -70 -60" stroke="#ffffff" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.6} />
      <g transform="translate(0 -350)">
        <rect x={-120} y={-40} width={240} height={70} rx={35} fill="#ffd23f" {...ol("#ffd23f")} />
        <text y={14} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={44} fill="#1f86e0" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
          {`SAVED: ${n}`}
        </text>
      </g>
    </g>
  );
};
const Jar = important(JarArt);

// Poster on the school wall: a clean river with a fish
const RiverPoster: React.FC<{ readonly x: number; readonly y: number; readonly t: number; readonly glow: number }> = ({ x, y, t, glow }) => (
  <g transform={`translate(${x} ${y})`}>
    {glow > 0.01 && <rect x={-150} y={-130} width={300} height={260} rx={30} fill="#fff6b0" opacity={glow * 0.6} />}
    <rect x={-126} y={-106} width={252} height={212} rx={16} fill="#ffffff" {...ol("#ffffff")} />
    <rect x={-112} y={-92} width={224} height={130} rx={10} fill="#9fe0ff" {...ol("#9fe0ff", 2)} />
    <path d="M-112 -10 Q-60 -30 0 -10 T112 -10 L112 38 L-112 38Z" fill={P.water} {...ol(P.water, 2)} />
    <g transform={`translate(${Math.sin(t * 1.4) * 40} ${12 + Math.sin(t * 3) * 3})`}>
      <ellipse rx={22} ry={12} fill="#ff9f43" {...ol("#ff9f43", 1.6)} />
      <path d="M-20 0 L-36 -10 L-36 10Z" fill="#ff9f43" {...ol("#ff9f43", 1.6)} />
      <circle cx={10} cy={-3} r={3} fill={FEAT} />
    </g>
    <circle cx={80} cy={-62} r={18} fill={P.sun} {...ol(P.sun)} />
    <text y={78} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#1f86e0">
      KEEP RIVERS
    </text>
    <text y={102} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill="#36c46f">
      CLEAN!
    </text>
  </g>
);

// A round full-colour medallion (origin at its centre, r ≈ 74) with an optional label under it
const MedalArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly ring: string; readonly t: number; readonly label?: string; readonly warn?: boolean; readonly children: React.ReactNode }> = ({ x, y, s, ring, t, label, warn, children }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 2.2 + x * 0.01) * 6}) scale(${s})`}>
      <circle r={78} fill={ring} {...ol(ring, 3)} />
      <circle r={66} fill="#ffffff" {...ol("#ffffff", 2)} />
      {children}
      {warn && (
        <g transform="translate(56 -56)">
          <circle r={22} fill="#ff4f5e" {...ol("#ff4f5e", 2)} />
          <text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#ffffff">
            !
          </text>
        </g>
      )}
      {label && (
        <text y={124} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={38} fill={ring} stroke="#ffffff" strokeWidth={8} paintOrder="stroke">
          {label}
        </text>
      )}
    </g>
  );
const Medal = important(MedalArt);

const Face: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly skin: string; readonly hair: string; readonly bunches?: boolean }> = ({ x, y, r, skin, hair, bunches }) => (
  <g transform={`translate(${x} ${y})`}>
    {bunches && [-1, 1].map((k) => <circle key={k} cx={k * r * 1.05} cy={-r * 0.3} r={r * 0.45} fill={hair} {...ol(hair, 2)} />)}
    <circle r={r} fill={skin} {...ol(skin, 2)} />
    <path d={`M${-r} ${-r * 0.1} Q${-r} ${-r * 1.15} 0 ${-r * 1.05} Q${r} ${-r * 1.15} ${r} ${-r * 0.1} Q${r * 0.4} ${-r * 0.6} ${-r} ${-r * 0.1}Z`} fill={hair} {...ol(hair, 2)} />
    <circle cx={-r * 0.35} cy={r * 0.1} r={r * 0.12} fill={FEAT} />
    <circle cx={r * 0.35} cy={r * 0.1} r={r * 0.12} fill={FEAT} />
    <path d={`M${-r * 0.3} ${r * 0.42} Q0 ${r * 0.7} ${r * 0.3} ${r * 0.42}`} stroke={FEAT} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <circle cx={-r * 0.6} cy={r * 0.35} r={r * 0.14} fill={P.cheek} opacity={0.7} />
    <circle cx={r * 0.6} cy={r * 0.35} r={r * 0.14} fill={P.cheek} opacity={0.7} />
  </g>
);

const HeartDrop: React.FC<{ readonly t: number }> = ({ t }) => {
  const k = 1 + Math.sin(t * 6) * 0.06;
  return (
    <g transform={`scale(${k})`}>
      <path d="M0 34 C-50 2 -46 -40 -18 -40 C-6 -40 0 -30 0 -22 C0 -30 6 -40 18 -40 C46 -40 50 2 0 34Z" fill="#ff5c8a" {...ol("#ff5c8a", 2.4)} />
      <WaterDrop y={-4} r={13} face color={P.water} />
    </g>
  );
};

// icons for the final message
const FoodIcon: React.FC<{ readonly t: number }> = ({ t }) => (
  <g transform={`rotate(${Math.sin(t * 2) * 4})`}>
    <path d="M-10 -30 Q-30 -54 -20 -60 Q-6 -50 -4 -34Z M6 -32 Q20 -60 32 -52 Q24 -36 10 -30Z" fill="#5fd65a" {...ol("#5fd65a", 2)} />
    <path d="M-20 -32 Q0 -40 20 -32 Q10 10 0 44 Q-10 10 -20 -32Z" fill="#ff9f43" {...ol("#ff9f43", 2)} />
    <path d="M-12 -14 L-4 -12 M-8 4 L0 6 M8 -20 L14 -18" stroke="#e07a1c" strokeWidth={3} strokeLinecap="round" />
    <circle cx={34} cy={18} r={18} fill="#ff4f5e" {...ol("#ff4f5e", 2)} />
    <path d="M34 0 Q36 -8 42 -10" stroke="#3fbf5a" strokeWidth={3} fill="none" />
  </g>
);
const RiverIcon: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M-60 -10 Q-30 -40 0 -18 Q30 4 60 -24 L60 40 L-60 40Z" fill="#9fe0ff" />
    <path d={`M-62 14 Q-30 ${-6 + Math.sin(t * 3) * 4} 0 14 T62 14 L62 50 L-62 50Z`} fill={P.water} {...ol(P.water, 2)} />
    <path d={`M-40 30 l20 0 M10 24 l24 0`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />
    <path d="M-34 -30 L-14 -56 L6 -30Z" fill="#7a6bff" {...ol("#7a6bff", 2)} />
    <path d="M0 -34 L24 -64 L48 -34Z" fill="#b47cff" {...ol("#b47cff", 2)} />
  </g>
);
const FishDuck: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d={`M-62 20 Q-30 ${10 + Math.sin(t * 3) * 3} 0 20 T62 20 L62 52 L-62 52Z`} fill={P.waterLight} />
    <g transform={`translate(-20 ${Math.sin(t * 3) * 3})`}>
      <ellipse cx={0} cy={0} rx={26} ry={18} fill={P.duck} {...ol(P.duck, 2)} />
      <circle cx={18} cy={-18} r={13} fill={P.duck} {...ol(P.duck, 2)} />
      <path d="M28 -18 L42 -14 L28 -10Z" fill="#ff9a1f" {...ol("#ff9a1f", 1.4)} />
      <circle cx={21} cy={-21} r={2.6} fill={FEAT} />
    </g>
    <g transform={`translate(${26 + Math.sin(t * 2) * 6} 36)`}>
      <ellipse rx={16} ry={9} fill="#ff6fb1" {...ol("#ff6fb1", 1.6)} />
      <path d="M-14 0 L-26 -8 L-26 8Z" fill="#ff6fb1" {...ol("#ff6fb1", 1.6)} />
    </g>
  </g>
);
const TapIcon: React.FC<{ readonly t: number; readonly flow?: number }> = ({ t, flow = 1 }) => (
  <g transform="translate(-30 40) scale(0.62)">
    <Tap t={t} flow={flow} fall={60} />
  </g>
);
const BucketSpill: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d="M-34 -30 L34 -30 L26 30 L-26 30Z" fill="#ff5a5a" {...ol("#ff5a5a", 2)} />
    <ellipse cx={0} cy={-30} rx={34} ry={8} fill={P.water} {...ol(P.water, 1.6)} />
    {[-1, 1].map((k) => (
      <path key={k} d={`M${k * 30} -30 Q${k * 46} -10 ${k * 44} ${30 + Math.sin(t * 8 + k) * 3}`} stroke={P.water} strokeWidth={9} fill="none" strokeLinecap="round" />
    ))}
    <ellipse cx={0} cy={42} rx={56} ry={9} fill={P.waterLight} {...ol(P.waterLight, 1.4)} />
  </g>
);

// The Last Drop: a small glowing drop with a happy face and soft rays
const LastDropArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly glow: number }> = ({ x, y, s, t, glow }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y + Math.sin(t * 2) * 8}) scale(${s})`}>
      {glow > 0.01 && (
        <g opacity={glow}>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 30 + t * 20})`} d="M-10 -70 L0 -150 L10 -70Z" fill="#fff6b0" opacity={0.7} />
          ))}
          <circle r={80} fill="#ffffff" opacity={0.45} />
          <circle r={56} fill="#e6f8ff" opacity={0.7} />
        </g>
      )}
      <WaterDrop y={18} r={36} face color="#5ccbff" />
      <Sparkles x={0} y={0} t={t} r={100} n={6} on={glow} color="#ffffff" />
    </g>
  );
const LastDrop = important(LastDropArt);

// A rainbow arc (x, y = centre of the circle), u 0..1 how much is drawn
const Rainbow: React.FC<{ readonly x: number; readonly y: number; readonly r: number; readonly u: number; readonly w?: number }> = ({ x, y, r, u, w = 20 }) => {
  if (u <= 0.01) return null;
  const cols = ["#ff5c5c", "#ff9f43", "#ffd23f", "#5fe08a", "#38b6ff", "#b47cff"];
  const a = Math.PI * clamp01(u);
  return (
    <g opacity={0.85}>
      {cols.map((col, i) => {
        const rr = r - i * w;
        return <path key={i} d={`M${x - rr} ${y} A${rr} ${rr} 0 0 1 ${x - Math.cos(a) * rr} ${y - Math.sin(a) * rr}`} stroke={col} strokeWidth={w} fill="none" strokeLinecap="round" />;
      })}
    </g>
  );
};

// Step stool (origin at the top step centre)
const Stool: React.FC<{ readonly x: number; readonly y: number }> = ({ x, y }) => {
  const a = "#ffb84d";
  const b = "#38b6ff";
  return (
    <g transform={`translate(${x} ${y})`}>
      {[-1, 1].map((k) => (
        <path key={k} d={`M${k * 58} 6 L${k * 74} 190 L${k * 54} 190 L${k * 42} 6Z`} fill={a} {...ol(a)} />
      ))}
      <rect x={-72} y={88} width={144} height={18} rx={8} fill={b} {...ol(b)} />
      <rect x={-80} y={-8} width={160} height={24} rx={10} fill={b} {...ol(b)} />
    </g>
  );
};

// A garden tap on a little post (origin at the post's foot)
const PostTap: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly flow: number; readonly turn: number; readonly shine?: number }> = ({ x, y, s, t, flow, turn, shine = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-16} y={-150} width={32} height={150} rx={8} fill="#a05cff" {...ol("#a05cff")} />
    <ellipse cx={58} cy={-2} rx={46} ry={10} fill={P.waterLight} opacity={flow > 0.05 ? 0.9 : 0.5} {...ol(P.waterLight, 1.4)} />
    <g transform="translate(0 -150)">
      <Tap t={t} flow={flow} turn={turn} fall={96} shine={shine} />
    </g>
  </g>
);

// The red subscribe button with a bell, a channel label, and a tapping hand
const SubscribeArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly t: number; readonly done: number; readonly press: number; readonly bell: number; readonly label: number }> = ({ x, y, s, t, done, press, bell, label }) => {
  if (s <= 0.01) return null;
  const red = done > 0.5 ? "#9aa6bd" : "#ff2d3d";
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - press * 0.08)})`}>
      <rect x={-300} y={-70} width={600} height={140} rx={70} fill={red} {...ol(red, 4)} />
      <rect x={-284} y={-58} width={568} height={44} rx={22} fill="#ffffff" opacity={0.18} />
      {done > 0.5 ? (
        <g>
          <path d="M-210 4 L-184 30 L-140 -20" stroke="#ffffff" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x={30} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={62} fill="#ffffff">
            SUBSCRIBED
          </text>
        </g>
      ) : (
        <g>
          <rect x={-232} y={-34} width={92} height={68} rx={20} fill="#ffffff" />
          <path d="M-198 -18 L-198 18 L-168 0Z" fill="#ff2d3d" />
          <text x={50} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={66} fill="#ffffff" stroke="#c4101f" strokeWidth={4} paintOrder="stroke">
            SUBSCRIBE
          </text>
        </g>
      )}
      {/* the bell */}
      <g transform={`translate(390 0) rotate(${Math.sin(t * 30) * 22 * bell})`}>
        <circle r={62} fill="#ffd23f" {...ol("#ffd23f", 3)} />
        <path d="M-28 22 Q-28 -30 0 -32 Q28 -30 28 22 L36 30 L-36 30Z" fill="#ffffff" {...ol("#ffffff", 2)} />
        <circle cy={38} r={9} fill="#ffffff" {...ol("#ffffff", 2)} />
        <circle cy={-36} r={6} fill="#ffffff" />
        {bell > 0.05 &&
          [-1, 1].map((k) => (
            <g key={k} stroke="#ff9f43" strokeWidth={6} fill="none" strokeLinecap="round" opacity={bell}>
              <path d={`M${k * 74} -24 Q${k * 86} 0 ${k * 74} 24`} />
              <path d={`M${k * 92} -36 Q${k * 108} 0 ${k * 92} 36`} />
            </g>
          ))}
      </g>
      {label > 0.01 && (
        <g transform={`translate(0 128) scale(${label})`}>
          <circle cx={-232} cy={-14} r={34} fill={P.water} {...ol(P.water, 3)} />
          <WaterDrop x={-232} y={-6} r={16} face color="#ffffff" />
          <text x={30} y={6} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={56} fill="#1f86e0" stroke="#ffffff" strokeWidth={10} paintOrder="stroke">
            Cucu Adventures
          </text>
        </g>
      )}
    </g>
  );
};
const Subscribe = important(SubscribeArt);

// The LIKE button: a white pill with a thumbs-up that turns blue when tapped
const LikeArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly liked: number; readonly press: number }> = ({ x, y, s, liked, press }) => {
  if (s <= 0.01) return null;
  const fill = liked ? "#2d9cff" : "#ffffff";
  const ink2 = liked ? "#ffffff" : "#2d9cff";
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - press * 0.08)})`}>
      <rect x={-210} y={-70} width={420} height={140} rx={70} fill={fill} {...ol(liked ? fill : "#d6ecff", 4)} />
      <g transform="translate(-120 4)" fill={ink2}>
        <rect x={-34} y={-6} width={20} height={44} rx={5} />
        <path d="M-8 38 L-8 -4 L10 -34 Q16 -46 26 -40 Q34 -34 30 -22 L24 -6 L48 -6 Q60 -6 58 6 L52 32 Q49 40 40 40 Z" />
      </g>
      <text x={55} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={64} fill={ink2}>
        LIKE
      </text>
    </g>
  );
};
const LikeButton = important(LikeArt);

// A cartoon pointing hand (the tip of the finger at 0,0)
const HandArt: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly press: number }> = ({ x, y, s, press }) =>
  s <= 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s * (1 - press * 0.12)}) rotate(-24)`}>
      <path d="M-14 6 Q-16 -4 -4 -6 Q10 -6 12 6 L14 60 Q34 52 46 62 Q64 60 70 74 Q88 72 92 90 L92 130 Q90 170 50 176 L10 176 Q-24 170 -30 130 L-40 96 Q-46 80 -30 76 Q-20 76 -14 90Z" fill="#ffffff" {...ol("#ffffff", 4)} />
      <path d="M14 60 L16 100 M46 62 L46 104 M70 74 L70 108" stroke="#b8b0c8" strokeWidth={4} strokeLinecap="round" />
      <rect x={0} y={176} width={80} height={30} rx={8} fill="#ff6fb1" {...ol("#ff6fb1")} />
    </g>
  );
const Hand = important(HandArt);

// ---------------------------------------------------------------- A. the next morning in town
const MorningShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[START, { x: 2350, y: 560, z: 0.9 }], [SCHOOL_CUT, { x: 3200, y: 580, z: 1.0 }]]), t);
  const y = 900;
  const s = townS(y) * 1.1;
  const e = walker(t, [[START, 2550], [SCHOOL_CUT, 3330]]);
  const m = walker(t, [[START, 2410], [SCHOOL_CUT, 3190]]);
  const cast = stage(t, [
    ["MAX", m.x, y + 6, { s, walk: m.walk, phase: m.phase, face: 1, lookAt: t > DIFFERENT && t < DIFFERENT + 1.2 ? "cam" : "EMMA" }],
    ["EMMA", e.x, y, { s, walk: e.walk, phase: e.phase + 1, face: 1, lookAt: "MAX" }],
  ]);
  return (
    <Town
      t={t}
      cam={cam}
      bloom={0.15}
      children={
        <g>
          <Sign x={2780} y={872} s={pop(t, DIFFERENT - 0.2, 0.4) * 0.9} t={t} text={"TURN IT\nOFF!"} color="#ff6fb1" textColor="#7a2fd0" />
          <Sign x={3330} y={872} s={pop(t, DIFFERENT + 0.3, 0.4) * 0.9} t={t} text={"SAVE\nWATER"} color="#ffd23f" />
          <Actors list={cast} t={t} />
          <Sparkles x={2780} y={640} t={t} r={90} n={4} on={hold(t, DIFFERENT - 0.2, DIFFERENT + 0.2, SCHOOL_CUT - 0.3, SCHOOL_CUT)} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- B. the school: the rule, the Water Patrol
const PatrolShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [SCHOOL_CUT, { x: 1050, y: 560, z: 1.0 }],
      [CHECK - 0.3, { x: 1080, y: 520, z: 1.08 }],
      [WP - 0.2, { x: 1080, y: 540, z: 1.0 }],
      [CAPTAIN - 0.4, { x: 1300, y: 560, z: 1.15 }],
      [BADGE_CUT, { x: 1320, y: 560, z: 1.2 }],
    ]),
    t,
  );
  const e = walker(t, [[LEAVING - 0.4, 2150], [CHECK + 0.3, 1260]]);
  const m = walker(t, [[LEAVING - 0.2, 2350], [CHECK + 0.5, 1480]]);
  const b = walker(t, [[CHILDREN - 0.2, -250], [WP + 0.6, 800]]);
  const g = walker(t, [[CHILDREN, -420], [WP + 0.9, 600]]);
  const capOn = t > CAPTAIN;
  const viceOn = t > VICE;
  const list: [Name, number, number, Opts][] = [
    ["EMMA", e.x, 1000, { walk: e.walk, phase: e.phase, face: t > CHECK + 0.3 ? -1 : e.face, badge: capOn, hop: bump(t, CAPTAIN, CAPTAIN + 0.4) * 30, happy: capOn && t < CAPTAIN + 1.2 ? true : undefined, lookAt: t > CHECK - 0.4 && t < CHILDREN ? { at: [SCHOOL.sign[0], SCHOOL.sign[1]] } : capOn ? "cam" : undefined }],
    ["MAX", m.x, 1006, { walk: m.walk, phase: m.phase, face: t > CHECK + 0.5 ? -1 : m.face, badge: viceOn, hop: bump(t, VICE, VICE + 0.4) * 30, armR: viceOn && t < VICE + 1.2 ? 150 : undefined, happy: viceOn && t < VICE + 1.2 ? true : undefined, lookAt: t > CHECK - 0.4 && t < CHILDREN ? { at: [SCHOOL.sign[0], SCHOOL.sign[1]] } : viceOn ? "cam" : "EMMA" }],
    ["BOY", b.x, 995, { walk: b.walk, phase: b.phase, face: b.walk > 0.1 ? 1 : 1, armR: t > WP && t < CAPTAIN ? wave(t) : undefined, lookAt: "EMMA" }],
    ["GIRL", g.x, 990, { walk: g.walk, phase: g.phase, face: 1, armR: t > WP + 0.4 && t < CAPTAIN ? wave(t, 1) : undefined, lookAt: "EMMA" }],
  ];
  const cast = stage(t, list);
  return (
    <School
      t={t}
      cam={cam}
      sign={pop(t, CHECK - 0.05, 0.5)}
      taps={[0, 0, 0, 0]}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Burst x={SCHOOL.sign[0]} y={SCHOOL.sign[1]} t={t} at={CHECK} s={1.6} />
          <Word x={600} y={440} s={pop(t, WP, 0.4) * (1 - ramp(t, CAPTAIN - 0.3, CAPTAIN))} text="WATER PATROL!" size={96} color="#38b6ff" rot={-6} t={t} />
          <NameTag x={1180} y={480} s={pop(t, CAPTAIN, 0.4) * (1 - ramp(t, BADGE_CUT - 0.05, BADGE_CUT))} name="Emma" sub="CAPTAIN" color="#ff8fc7" />
          <NameTag x={1580} y={380} s={pop(t, VICE, 0.4)} name="Max" sub="VICE-CAPTAIN" color="#ffd23f" subColor="#38b6ff" />
          <Burst x={e.x + 10} y={1000 - 200} t={t} at={CAPTAIN} s={0.7} />
          <Burst x={m.x + 10} y={1006 - 230} t={t} at={VICE} s={0.7} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- C. close-up: the shiny blue badge
const BadgeShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const u = pop(t, BADGE_CUT, 0.5);
  const cx = vw.w / 2;
  const cy = vw.h / 2;
  return (
    <AbsoluteFill style={{ backgroundColor: "#38b6ff" }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%">
        <rect width={vw.w} height={vw.h} fill="#5ccbff" />
        <g transform={`translate(${cx} ${cy}) rotate(${t * 14})`}>
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 22.5})`} d="M-70 0 L-260 -2600 L260 -2600 L70 0Z" fill={i % 2 ? "#8fdcff" : "#4cc0ff"} />
          ))}
        </g>
        <circle cx={cx} cy={cy} r={330} fill="#ffffff" opacity={0.25} />
        <Badge x={cx} y={cy} s={u * 4.2 * (1 + Math.sin(t * 3) * 0.02)} t={t} rot={(1 - u) * -60 + Math.sin(t * 2) * 4} shine={1} />
        <Sparkles x={cx} y={cy} t={t} r={420} n={10} on={u} color="#ffffff" />
        <Burst x={cx + 150} y={cy - 160} t={t} at={W(343, "badges")} s={1.6} color="#ffffff" />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- D. kind reminders at the school sinks
const SP = SCHOOL.spouts;
const POSTER = { x: 330, y: 360 };
const JAR = { x: 1760, y: 1010 };
const SinksShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [SINKS_CUT, { x: 1700, y: 600, z: 1.12 }],
      [R1.start - 0.4, { x: 1440, y: 640, z: 1.3 }],
      [R2.start - 0.2, { x: 1260, y: 640, z: 1.3 }],
      [R3.start - 0.2, { x: 980, y: 640, z: 1.3 }],
      [R4.start - 0.1, { x: 660, y: 620, z: 1.3 }],
      [R4.end + 0.2, { x: 660, y: 620, z: 1.3 }],
      [LAUGHED - 0.6, { x: 1000, y: 580, z: 1.0 }],
      [NOTICING - 0.5, { x: 1180, y: 580, z: 1.02 }],
    ]),
    t,
  );
  const em = walker(t, [
    [SINKS_CUT, 2250],
    [JOB.end - 0.5, 1590],
    [R3.start - 0.75, 1590],
    [R3.start + 0.15, 1020],
  ]);
  const mx = walker(t, [
    [SINKS_CUT + 0.2, 2420],
    [JOB.end - 0.3, 1760],
    [R2.start - 0.9, 1760],
    [R2.start, 1320],
    [R3.start + 0.2, 1320],
    [R4.start, 520],
  ]);
  const t3 = 1 - ease(ramp(t, W(345, "tap"), W(345, "tap") + 0.4)); // BOY's tap
  const fixed = t > W(346, "leak") + 0.7;
  const t1 = 1 - ease(ramp(t, W(347, "need") - 0.1, W(347, "need") + 0.3)); // GIRL's tap
  const t0 = 1 - ease(ramp(t, W(348, "keep") - 0.2, W(348, "keep") + 0.2)); // the empty sink's tap
  const laugh = hold(t, LAUGHED - 0.3, LAUGHED, SOMETHING - 0.2, SOMETHING + 0.2);
  const jarIn = pop(t, SOMETHING, 0.45);
  const level = ramp(t, NOTICING, LAUGH.end + 0.2) * 0.85;
  const watch = t > SOMETHING + 0.2;
  const jarLook = { at: [JAR.x, JAR.y - 260] as [number, number] };
  const fix = hold(t, W(346, "fix"), W(346, "fix") + 0.2, W(346, "leak") + 0.6, W(346, "leak") + 0.9);
  const list: [Name, number, number, Opts][] = [
    ["EMMA", em.x, 1030, { walk: em.walk, phase: em.phase, face: em.walk > 0.1 ? em.face : -1, badge: true, armR: t > R1.start && t < R1.end ? 70 : t > R3.start && t < R3.end ? 60 : undefined, happy: laugh > 0.5 ? undefined : t > W(345, "tap") + 0.4 && t < R1.end + 0.4 ? true : undefined, lookAt: watch ? jarLook : t > R1.start - 0.3 && t < R2.start ? "BOY" : t > R3.start - 0.2 && t < R4.start ? "GIRL" : undefined }],
    ["MAX", mx.x, 1042, { walk: mx.walk, phase: mx.phase, face: mx.walk > 0.1 ? mx.face : -1, s: 1.02, badge: true, armL: t > R4.start && t < R4.end + 0.4 ? 110 : undefined, elbowL: t > R4.start && t < R4.end + 0.4 ? 0 : undefined, lookAt: watch ? jarLook : t > R2.start - 0.2 && t < R3.start ? "GRANDPA" : t > R4.start ? { at: [POSTER.x, POSTER.y] } : undefined }],
    [
      "BOY",
      1400,
      1000,
      {
        face: watch ? 1 : 1,
        holdR: <Toothbrush rot={196 + (t3 > 0.5 ? Math.sin(t * 24) * 6 : 0)} s={0.65} t={t} color="#36c46f" />,
        armR: t3 > 0.5 ? 120 + Math.sin(t * 24) * 6 : 90,
        elbowR: t3 > 0.5 ? 125 : 60,
        foam: t3 * 0.6,
        happy: laugh > 0.4 ? true : undefined,
        mouth: laugh > 0.4 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 14)) : undefined,
        expr: laugh > 0.4 ? "grin" : undefined,
        lookAt: watch ? jarLook : t > R1.start - 0.2 && t < R1.end + 0.5 ? "EMMA" : { at: [SP[3][0], SP[3][1]] },
        blush: hold(t, R1.start + 0.3, R1.end, R1.end + 0.6, R1.end + 1.2) * 0.6,
      },
    ],
    [
      "GRANDPA",
      1190,
      1004,
      {
        face: 1,
        s: 0.9,
        holdR: <Wrench rot={-60 + fix * Math.sin(t * 16) * 30} s={0.9} />,
        armR: fix > 0.05 ? mix(30, 150, fix) : 30,
        elbowR: fix > 0.05 ? mix(30, 10, fix) : 30,
        lookAt: watch ? jarLook : t > R2.start - 0.3 && t < W(346, "fix") ? "MAX" : { at: [SP[2][0], SP[2][1]] },
        happy: fixed && t < LAUGHED ? true : undefined,
      },
    ],
    [
      "GIRL",
      850,
      996,
      {
        face: 1,
        holdR: <Cup s={0.8} t={t} water={1} color="#ff6fb1" />,
        armR: 70,
        elbowR: 30,
        happy: laugh > 0.4 ? true : undefined,
        mouth: laugh > 0.4 ? 0.6 + 0.4 * Math.abs(Math.sin(t * 13 + 1)) : undefined,
        expr: laugh > 0.4 ? "grin" : undefined,
        lookAt: watch ? jarLook : t > R3.start - 0.2 && t < R3.end + 0.5 ? "EMMA" : { at: [SP[1][0], SP[1][1] + 60] },
      },
    ],
  ];
  const cast = stage(t, list);
  const saved = Math.floor(level * 120);
  return (
    <School
      t={t}
      cam={cam}
      sign={1}
      taps={[t0 * (t < R4.start - 6 ? 1 : 1), t1, 0, t3]}
      turns={[(1 - t0) * 90, (1 - t1) * 90, fixed ? 90 : 0, (1 - t3) * 90]}
      behind={
        <g>
          <RiverPoster x={POSTER.x} y={POSTER.y} t={t} glow={hold(t, W(348, "rivers") - 0.2, W(348, "rivers"), R4.end + 0.4, R4.end + 0.8)} />
          {!fixed && <TapDrip t={t} x={SP[2][0]} y={SP[2][1]} fall={50} period={1.1} at={SINKS_CUT} s={0.9} />}
        </g>
      }
      children={
        <g>
          <Actors list={cast} t={t} />
          {/* the overflowing cup spills */}
          {t1 > 0.3 && <WaterStream x={890} y={760} t={t} flow={0.25 * t1} len={220} w={10} splash={false} />}
        </g>
      }
      front={
        <g>
          <Jar x={JAR.x} y={JAR.y} s={jarIn * 0.95} t={t} level={level} n={saved} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <PointDrop key={i} from={[SP[i % 4][0], SP[i % 4][1] + 30]} to={[JAR.x, JAR.y - 280]} t={t} at={NOTICING + i * 0.28} dur={0.8} s={0.9} arc={-160} color={P.water} />
          ))}
          <Sparkles x={SP[2][0]} y={SP[2][1] - 20} t={t} r={70} n={5} on={hold(t, W(346, "leak") + 0.7, W(346, "leak") + 0.9, R3.start + 0.5, R3.start + 0.9)} />
          <Word x={SP[2][0] + 10} y={SP[2][1] - 120} s={pop(t, W(346, "leak") + 0.75, 0.3) * (1 - ramp(t, R3.start + 0.4, R3.start + 0.7))} text="FIXED!" size={64} color="#5fe08a" rot={6} />
          <Word x={SP[3][0] + 160} y={SP[3][1] - 110} s={pop(t, W(345, "tap") + 0.35, 0.3) * (1 - ramp(t, R2.start + 0.3, R2.start + 0.6))} text="squeak!" size={56} color="#ffd23f" rot={8} />
          <Word x={1100} y={500} s={pop(t, LAUGHED - 0.2, 0.3) * (1 - ramp(t, SOMETHING - 0.2, SOMETHING + 0.1))} text="HA HA HA!" size={84} color="#ff9f43" rot={-5} t={t} />
          <Word x={JAR.x - 20} y={JAR.y - 420} s={pop(t, SOMETHING + 0.3, 0.3) * (1 - ramp(t, NOTICING - 0.2, NOTICING))} text="WOW!" size={80} color="#ff6fb1" rot={6} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- E. the good-habits montage (one quick beat per sentence)
const HabitBrush: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[M_CUTS[0], { x: 930, y: 560, z: 1.45 }], [M_CUTS[1], { x: 960, y: 540, z: 1.55 }]]), t);
  const off = ease(ramp(t, W(350, "turned"), W(350, "tap") + 0.1));
  const cast = stage(t, [
    ["BOY", 830, 800, { face: 1, holdR: <Toothbrush rot={196 + Math.sin(t * 24) * 6} s={0.66} t={t} color="#36c46f" />, armR: off > 0.05 && off < 0.95 ? 128 : 120 + Math.sin(t * 24) * 6, elbowR: off > 0.05 && off < 0.95 ? 10 : 125, foam: 0.6, happy: off > 0.95 ? true : undefined, lookAt: off > 0.95 ? "cam" : { at: [SINK.spout[0], SINK.spout[1]] } }],
  ]);
  return (
    <Bathroom
      t={t}
      cam={cam}
      tap={1 - off}
      turn={off * 90}
      shine={hold(t, W(350, "tap"), W(350, "tap") + 0.2, M_CUTS[1] - 0.3, M_CUTS[1])}
      children={
        <g>
          <Stool x={830} y={800} />
          <Actors list={cast} t={t} />
        </g>
      }
      front={<Word x={1260} y={420} s={pop(t, W(350, "brushing"), 0.3)} text="OFF!" size={90} color="#5fe08a" rot={6} t={t} />}
    />
  );
};

const HabitShower: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[M_CUTS[1], { x: 1640, y: 560, z: 1.25 }], [M_CUTS[2], { x: 1680, y: 540, z: 1.32 }]]), t);
  const run = ramp(t, W(350, "took") - 0.2, W(350, "showers") + 0.5);
  const beep = hold(t, W(350, "showers") + 0.5, W(350, "showers") + 0.6, M_CUTS[2] - 0.2, M_CUTS[2]);
  const on = 1 - ease(ramp(t, W(350, "showers") + 0.7, W(350, "showers") + 1.0));
  return (
    <Bathroom
      t={t}
      cam={cam}
      showerOn={on}
      steam={0.45 * on}
      curtain={1}
      front={
        <g>
          <Timer x={1330} y={760} s={1.5} t={t} secs={300 * (1 - run)} beep={beep} />
          <Word x={SHOWER.x + 40} y={170} s={pop(t, M_CUTS[1] + 0.3, 0.3)} text="♪ la la ♪" size={60} color="#ff6fb1" rot={-6} t={t} />
          <Word x={1330} y={480} s={pop(t, W(350, "shorter"), 0.3)} text="5 MIN!" size={80} color="#2ed3c6" rot={-6} t={t} />
        </g>
      }
    />
  );
};

const HabitBarrel: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[M_CUTS[2], { x: 860, y: 680, z: 1.22 }], [M_CUTS[3], { x: 900, y: 690, z: 1.28 }]]), t);
  const garden = W(350, "garden");
  const water = mix(0.25, 0.95, ease(ramp(t, W(350, "collected"), garden)));
  const pourOn = ramp(t, garden - 0.1, garden + 0.3);
  const rain = mix(0.85, 0.25, ramp(t, garden - 0.4, garden + 0.2));
  const cast = stage(t, [["GIRL", 1010, 985, { face: 1, holdR: <WateringCan s={0.85} t={t} pour={pourOn} />, armR: mix(40, 80, pourOn), elbowR: mix(40, 0, pourOn), happy: pourOn > 0.5 ? true : undefined, lookAt: pourOn > 0.3 ? { at: [1250, 980] } : { at: [680, 760] } }]]);
  return (
    <Backyard
      t={t}
      cam={cam}
      rain={rain}
      tank={1}
      bloom={0.6}
      children={
        <g>
          <RainBarrel x={680} y={985} s={1.35} t={t} water={water} rain={rain} />
          <FlowerBed x0={1180} x1={1420} y={990} t={t} n={7} pop={0.6 + pourOn * 0.4} seed="s17bed" s={1.2} />
          <Actors list={cast} t={t} />
        </g>
      }
      front={<Word x={680} y={470} s={pop(t, W(350, "rainwater"), 0.3)} text="RAIN!" size={80} color="#38b6ff" rot={-6} t={t} />}
    />
  );
};

const HabitLeak: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[M_CUTS[3], { x: 1170, y: 620, z: 1.12 }], [M_CUTS[4], { x: 1220, y: 620, z: 1.18 }]]), t);
  const fixAt = W(350, "fixing");
  const fixU = hold(t, fixAt - 0.1, fixAt + 0.2, W(350, "tap", 1) + 0.3, W(350, "tap", 1) + 0.6);
  const fixed = t > W(350, "tap", 1) + 0.4;
  const cast = stage(t, [
    ["BOY", 900, 990, { face: 1, armR: t > W(350, "told") - 0.2 && t < fixAt ? 120 : undefined, elbowR: t > W(350, "told") - 0.2 && t < fixAt ? 0 : undefined, hop: bump(t, W(350, "told"), W(350, "told") + 0.4) * 24, lookAt: t < fixAt ? "DAD" : { at: [KITCHEN.spout[0], KITCHEN.spout[1]] }, happy: fixed ? true : undefined }],
    ["DAD", 1330, 995, { face: -1, holdR: <Wrench rot={-50 + fixU * Math.sin(t * 16) * 30} s={1} />, armR: mix(20, 140, fixU), elbowR: mix(30, 0, fixU), lookAt: t < fixAt ? "BOY" : { at: [KITCHEN.spout[0], KITCHEN.spout[1]] }, happy: fixed ? true : undefined }],
    ["MOM", 1600, 995, { face: -1, lookAt: "BOY", armR: fixed ? 150 : undefined, happy: fixed ? true : undefined }],
  ]);
  return (
    <Kitchen
      t={t}
      cam={cam}
      behind={!fixed ? <TapDrip t={t} x={KITCHEN.spout[0]} y={KITCHEN.spout[1]} fall={50} period={0.9} at={M_CUTS[3]} s={1} /> : undefined}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Word x={KITCHEN.spout[0] - 170} y={KITCHEN.spout[1] - 60} s={pop(t, W(350, "leaking") - 0.2, 0.3) * (fixed ? 0 : 1)} text="drip!" size={64} color="#38b6ff" rot={-6} />
          <Word x={KITCHEN.spout[0] + 10} y={KITCHEN.spout[1] - 150} s={pop(t, W(350, "tap", 1) + 0.45, 0.3)} text="FIXED!" size={80} color="#5fe08a" rot={6} t={t} />
          <Sparkles x={KITCHEN.spout[0]} y={KITCHEN.spout[1]} t={t} r={70} n={5} on={fixed ? 1 : 0} />
        </g>
      }
    />
  );
};

const HabitRiver: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[M_CUTS[4], { x: 2860, y: 720, z: 1.3 }], [JOIN_CUT, { x: 2800, y: 720, z: 1.34 }]]), t);
  const stopped = W(350, "stopped");
  const y = 900;
  const s = townS(y) * 1.5;
  const bx = walker(t, [[W(350, "throwing") + 0.1, 2880], [W(350, "river") - 0.3, 2700]]);
  const drop = W(350, "river") - 0.1;
  const holding = t < drop;
  const binU = ramp(t, drop, drop + 0.4);
  const cast = stage(t, [
    [
      "BOY",
      bx.x,
      y,
      {
        s,
        face: t < W(350, "throwing") + 0.1 ? 1 : bx.walk > 0.1 ? -1 : -1,
        walk: bx.walk,
        phase: bx.phase,
        holdR: holding ? <Litter x={0} y={20} kind="bottle" s={0.9} /> : undefined,
        armR: t < stopped ? 150 : holding ? (bx.walk > 0.1 ? 70 : 90) : 20,
        elbowR: t < stopped ? 20 : 30,
        tilt: hold(t, stopped, stopped + 0.1, stopped + 0.6, stopped + 0.7) * Math.sin(t * 18) * 10,
        happy: t > drop ? true : undefined,
        lookAt: t < W(350, "throwing") ? { at: [3060, 920] } : t > drop ? "cam" : undefined,
      },
    ],
  ]);
  return (
    <Town
      t={t}
      cam={cam}
      bloom={0.3}
      children={
        <g>
          <Bin x={2600} y={y + 4} s={0.85} lid={hold(t, drop - 0.5, drop - 0.3, drop + 0.4, drop + 0.6)} />
          {t >= drop && t < drop + 0.4 && <Litter x={2600} y={mix(y - 200, y - 120, binU)} kind="bottle" s={0.8 * (1 - binU * 0.5)} rot={binU * 120} />}
          <Actors list={cast} t={t} />
        </g>
      }
      front={
        <g>
          <Word x={2560} y={640} s={pop(t, drop + 0.15, 0.3)} text="IN THE BIN!" size={70} color="#5fe08a" rot={-6} t={t} />
          <Word x={2980} y={600} s={pop(t, stopped, 0.3) * (1 - ramp(t, drop - 0.3, drop))} text="Oops!" size={64} color="#ff9f43" rot={8} />
          <Sparkles x={3080} y={950} t={t} r={140} n={6} on={ramp(t, drop, drop + 0.3)} color="#ffffff" />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- F. the whole town joins in
const TOWNSFOLK: [Name, number, number][] = [
  ["GRANDPA", -260, 880],
  ["LADY", -60, 870],
  ["MOM", 140, 885],
  ["DAD", 330, 878],
  ["MAX", 560, 930],
  ["EMMA", 720, 940],
  ["BOY", 880, 935],
  ["GIRL", 1040, 925],
];
const JoinShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[JOIN_CUT, { x: 420, y: 640, z: 1.05 }], [WEEK_CUT, { x: 420, y: 630, z: 0.98 }]]), t);
  const go = ramp(t, W(351, "whole"), W(351, "whole") + 0.3);
  const cast = stage(
    t,
    TOWNSFOLK.map(([n, x, y], i) => [n, x, y, { s: townS(y) * 1.05, face: i % 2 ? -1 : 1, hop: cheer(t, i, go), armR: go > 0.5 ? 150 + Math.sin(t * 9 + i) * 15 : undefined, armL: go > 0.5 ? 140 : undefined, happy: go > 0.5 && i % 3 !== 1 ? true : undefined, expr: go > 0.5 ? "grin" : undefined, badge: n === "MAX" || n === "EMMA", lookAt: "cam" }]),
  );
  return (
    <Town
      t={t}
      cam={cam}
      bloom={0.35}
      children={<Actors list={cast} t={t} />}
      front={
        <g>
          <Word x={420} y={360} s={pop(t, W(351, "joined"), 0.4)} text="HOORAY!" size={110} color="#ffd23f" rot={-5} t={t} />
          {[0, 1].map((i) => (
            <Sign key={i} x={i ? 980 : -140} y={i ? 932 : 875} s={pop(t, JOIN_CUT + 0.3 + i * 0.3, 0.4) * 0.75} t={t} text={i ? "TURN IT\nOFF!" : "SAVE\nWATER"} color={i ? "#ff6fb1" : "#ffd23f"} textColor={i ? "#7a2fd0" : "#1f86e0"} />
          ))}
        </g>
      }
      overlay={<Confetti t={t} at={W(351, "joined")} n={80} w={useView().w} h={useView().h} />}
    />
  );
};

// ---------------------------------------------------------------- G. a week later: Sunnyville blooms
const WeekShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(
    camAt(t, [
      [WEEK_CUT, { x: 1720, y: 460, z: 1.0 }],
      [W(352, "again"), { x: 1760, y: 470, z: 1.05 }],
      [W(352, "garden") - 0.2, { x: 2300, y: 560, z: 0.9 }],
      [W(352, "river") - 0.1, { x: 2950, y: 620, z: 0.95 }],
      [W(352, "birds") + 0.2, { x: 2700, y: 480, z: 0.72 }],
      [SQUARE_CUT, { x: 2650, y: 500, z: 0.7 }],
    ]),
    t,
  );
  const lv = mix(0.4, 1, ease(ramp(t, W(352, "tanks"), W(352, "again") + 0.3)));
  const bloom = mix(0.2, 1, ease(ramp(t, W(352, "garden"), W(352, "blooming") + 0.4)));
  const birdsU = ramp(t, W(352, "birds") - 0.2, SQUARE_CUT);
  return (
    <Town
      t={t}
      cam={cam}
      bloom={bloom}
      level={lv}
      clean={1}
      children={
        <g>
          <Sparkles x={SPOT.tower} y={150} t={t} r={180} n={7} on={hold(t, W(352, "healthy") - 0.2, W(352, "healthy") + 0.2, W(352, "garden"), W(352, "garden") + 0.4)} />
          <Sparkles x={3060} y={950} t={t} r={200} n={8} on={hold(t, W(352, "clean") - 0.2, W(352, "clean") + 0.2, SQUARE_CUT, SQUARE_CUT + 0.3)} color="#ffffff" />
          <Puppy x={2200} y={900} s={0.6} t={t} wag={1} happy />
        </g>
      }
      front={
        <g>
          {birdsU > 0 &&
            [0, 1, 2, 3, 4].map((i) => (
              <Bird key={i} x={mix(1800, 3600, birdsU) - i * 110} y={180 + (i % 2) * 60 + i * 10} t={t + i * 0.3} s={1.1} color={["#4fb3ff", "#ff9f43", "#ff6fb1", "#5fe08a", "#b47cff"][i]} />
            ))}
          <Word x={SPOT.tower + 300} y={260} s={pop(t, W(352, "healthy"), 0.3) * (1 - ramp(t, W(352, "garden") - 0.3, W(352, "garden")))} text="FULL!" size={90} color="#38b6ff" rot={6} t={t} />
        </g>
      }
      overlay={
        <g transform={`translate(${vw.w / 2} ${90}) scale(${pop(t, WEEK_CUT + 0.15, 0.4) * (1 - ramp(t, W(352, "healthy"), W(352, "healthy") + 0.3))})`}>
          <rect x={-250} y={-46} width={500} height={92} rx={46} fill="#ffd23f" {...ol("#ffd23f", 3)} />
          <text y={18} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={52} fill="#1f86e0">
            ONE WEEK LATER…
          </text>
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- H. the square: the mayor's sign, Wally's little cloud
const KX = { MAX: 860, EMMA: 1070 };
const KY = 1010;
const KS = 0.66;
const CLOUD_AT: [number, number] = [KX.MAX + 10, 190];
const SquareShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(
    camAt(t, [
      [SQUARE_CUT, { x: 960, y: 560, z: 0.82 }],
      [SV + 0.4, { x: 960, y: 560, z: 0.85 }],
      [BENEATH.start + 0.4, { x: 960, y: 640, z: 1.0 }],
      [ASK.start, { x: 960, y: 680, z: 1.25 }],
      [LOOKED, { x: 940, y: 600, z: 1.2 }],
      [CLOUD_IN + 0.8, { x: 920, y: 500, z: 1.15 }],
      [FELL, { x: 920, y: 520, z: 1.2 }],
      [NOSE + 0.3, { x: 900, y: 620, z: 1.45 }],
      [EW.start, { x: 940, y: 560, z: 1.25 }],
      [PROMISE.end, { x: 960, y: 560, z: 1.2 }],
    ]),
    t,
  );
  const signU = ease(ramp(t, PUTUP - 0.1, W(353, "sign") + 0.6));
  const m = walker(t, [[BENEATH.start - 0.4, -260], [BENEATH.end, KX.MAX]]);
  const e = walker(t, [[BENEATH.start - 0.2, -100], [BENEATH.end + 0.3, KX.EMMA]]);
  const cloudX = mix(-420, CLOUD_AT[0], ease(ramp(t, CLOUD_IN - 0.5, CLOUD_IN + 1.3)));
  const cloudIn = t > CLOUD_IN - 0.5;
  const noseX = KX.MAX + 12 * KS;
  const noseY = KY - 300 * KS;
  const plopped = t > NOSE;
  const cs = SQUARE.crowdY;
  const list: [Name, number, number, Opts][] = [
    ["MAX", m.x, KY, { s: KS, walk: m.walk, phase: m.phase, face: m.walk > 0.1 ? 1 : 1, badge: true, lookAt: t > LOOKED - 0.1 && t < EW.start ? [0.1, -1] : t > EW.start ? { at: [CLOUD_AT[0], CLOUD_AT[1]] } : t > ASK.start ? "EMMA" : undefined, wide: hold(t, NOSE, NOSE + 0.1, PLOP + 0.3, PLOP + 0.6), open: t > NOSE && t < NOSE + 0.5 ? 0.15 : undefined, wet: plopped ? 0.25 : 0, happy: t > PLOP && t < EW.end ? true : undefined, hop: bump(t, PLOP, PLOP + 0.35) * 20 }],
    ["EMMA", e.x, KY + 6, { s: KS, walk: e.walk, phase: e.phase + 1, face: e.walk > 0.1 ? 1 : -1, badge: true, armR: t > EW.start && t < EW.end + 0.6 ? 160 : undefined, elbowR: t > EW.start && t < EW.end + 0.6 ? 0 : undefined, lookAt: t > ASK.start && t < ASK.end ? "MAX" : t > CLOUD_IN - 0.3 ? { at: [CLOUD_AT[0], CLOUD_AT[1]] } : t > SV ? { at: [960, 450] } : undefined }],
    ["WALLY", cloudX - 4, CLOUD_AT[1] + 26, { s: 0.6, glow: 0.4, armR: t > KEEP.start && t < PROMISE.end ? 120 + Math.sin(t * 12) * 25 : undefined, lookAt: "MAX" }],
    ["MOM", 280, cs, { s: 0.6, face: 1, hop: cheer(t, 1, hold(t, SV, SV + 0.2, BENEATH.end, BENEATH.end + 0.4)), armR: t > SV && t < BENEATH.end ? 150 : undefined, lookAt: t > CLOUD_IN ? { at: CLOUD_AT } : { at: [960, 450] } }],
    ["DAD", 120, cs + 10, { s: 0.6, face: 1, hop: cheer(t, 2, hold(t, SV, SV + 0.2, BENEATH.end, BENEATH.end + 0.4)), lookAt: t > CLOUD_IN ? { at: CLOUD_AT } : { at: [960, 450] } }],
    ["LADY", 1640, cs + 4, { s: 0.6, face: -1, hop: cheer(t, 3, hold(t, SV, SV + 0.2, BENEATH.end, BENEATH.end + 0.4)), armL: t > SV && t < BENEATH.end ? 150 : undefined, lookAt: t > CLOUD_IN ? { at: CLOUD_AT } : { at: [960, 450] } }],
    ["BOY", 480, cs + 20, { s: 0.6, face: 1, hop: cheer(t, 4, hold(t, SV, SV + 0.2, BENEATH.end, BENEATH.end + 0.4)), armR: t > SV && t < BENEATH.end ? 150 : undefined, lookAt: t > CLOUD_IN ? { at: CLOUD_AT } : { at: [960, 450] } }],
    ["GIRL", 1470, cs + 24, { s: 0.6, face: -1, hop: cheer(t, 5, hold(t, SV, SV + 0.2, BENEATH.end, BENEATH.end + 0.4)), armR: t > SV && t < BENEATH.end ? 150 : undefined, lookAt: t > CLOUD_IN ? { at: CLOUD_AT } : { at: [960, 450] } }],
    ["GRANDPA", SQUARE.podium[0] + 220, SQUARE.podium[1], { s: 0.6, face: -1, armR: t > PUTUP && t < SV + 1 ? 150 : 40, lookAt: { at: [960, 450] } }],
  ];
  const cast = stage(t, list);
  return (
    <Square
      t={t}
      cam={cam}
      sign={signU}
      bloom={1}
      children={<Actors list={cast} t={t} only={(a) => a.name !== "WALLY"} />}
      front={
        <g>
          {/* the tiny blue cloud with Wally riding it */}
          {cloudIn && (
            <g>
              <Cloud x={cloudX} y={CLOUD_AT[1]} s={0.7} fill="#8fd8ff" under="#5cb8f0" />
              <Actors list={cast} t={t} only={(a) => a.name === "WALLY"} />
              <g transform={`translate(${cloudX} ${CLOUD_AT[1] + 18}) scale(0.7)`}>
                <ellipse cx={0} cy={20} rx={96} ry={26} fill="#8fd8ff" {...ol("#8fd8ff")} />
              </g>
            </g>
          )}
          <DropFall x={noseX} y0={CLOUD_AT[1] + 40} y1={noseY} t={t} t0={FELL} t1={NOSE} hang={0.4} s={0.9} face ring={false} />
          {plopped && t < NOSE + 0.8 && <Ripple x={noseX} y={noseY} t={t} at={NOSE} r={40} n={2} />}
          <Burst x={noseX} y={noseY} t={t} at={PLOP} s={0.8} color="#bdf0ff" />
          <Word x={noseX - 250} y={noseY - 40} s={pop(t, PLOP, 0.3) * (1 - ramp(t, EW.end + 0.3, EW.end + 0.6))} text="PLOP!" size={100} color="#38b6ff" rot={-8} t={t} />
          <Burst x={960} y={500} t={t} at={W(353, "sign") + 0.6} s={2} />
          <Hearts x={KX.EMMA + 40} y={KY - 330} t={t} on={hold(t, PROMISE.start, PROMISE.start + 0.2, MSG_CUT - 0.3, MSG_CUT)} />
          <Sparkles x={960} y={520} t={t} r={560} n={10} on={hold(t, SV - 0.2, SV + 0.2, BENEATH.end, BENEATH.end + 0.5)} color="#ffffff" />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- I/J. the final message boards
const BoardBg: React.FC<{ readonly t: number; readonly cam: Cam; readonly warm?: boolean; readonly children: React.ReactNode }> = ({ t, cam, warm, children }) => {
  const vw = useView();
  const a = warm ? "#ffe9a8" : "#bdeeff";
  const b = warm ? "#fff6d8" : "#e6f8ff";
  return (
    <AbsoluteFill style={{ backgroundColor: a }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%">
        <rect width={vw.w} height={vw.h} fill={a} />
        <g transform={`translate(${vw.w / 2} ${vw.h / 2}) rotate(${t * 6})`}>
          {Array.from({ length: 18 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 20})`} d="M-60 0 L-300 -2600 L300 -2600 L60 0Z" fill={b} opacity={i % 2 ? 0.9 : 0} />
          ))}
        </g>
        <Layer cam={cam} p={0.4}>
          <Cloud x={200} y={140} s={0.9} />
          <Cloud x={1700} y={180} s={1.1} />
          <Cloud x={1250} y={940} s={0.8} />
          <Cloud x={420} y={960} s={0.7} />
        </Layer>
        <Layer cam={cam} p={1}>
          {children}
        </Layer>
      </svg>
    </AbsoluteFill>
  );
};

const RING = (i: number): [number, number] => {
  const a = -Math.PI / 2 + ((i + 0.5) / 5) * Math.PI * 2 - Math.PI / 5;
  return [960 + Math.cos(a) * 470, 520 + Math.sin(a) * 330];
};
const MessageShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[MSG_CUT, { x: 960, y: 540, z: 1.35 }], [MSG_T.life + 0.6, { x: 960, y: 540, z: 1.25 }], [WARN_CUT, { x: 960, y: 560, z: 0.92 }]]), t);
  const tapU = pop(t, MSG_T.tap - 0.4, 0.4) * (1 - ease(ramp(t, MSG_T.life - 0.3, MSG_T.life)));
  const lifeU = pop(t, MSG_T.life, 0.5);
  const items: { at: number; ring: string; label: string; node: React.ReactNode }[] = [
    { at: MSG_T.food, ring: "#ff9f43", label: "FOOD", node: <FoodIcon t={t} /> },
    { at: MSG_T.rivers, ring: "#38b6ff", label: "RIVERS", node: <RiverIcon t={t} /> },
    { at: MSG_T.trees, ring: "#36c46f", label: "TREES", node: <LollyTree x={0} y={50} s={0.4} t={t} seed={2} /> },
    { at: MSG_T.animals, ring: "#b47cff", label: "ANIMALS", node: <FishDuck t={t} /> },
    {
      at: MSG_T.people,
      ring: "#ff6fb1",
      label: "PEOPLE",
      node: (
        <g>
          <Face x={-26} y={4} r={24} skin="#e9ad84" hair="#4a2a1c" />
          <Face x={24} y={10} r={21} skin="#c98a5e" hair="#2f1a12" bunches />
        </g>
      ),
    },
  ];
  return (
    <BoardBg t={t} cam={cam}>
      <Medal x={960} y={520} s={tapU * 1.6} ring="#9fb4cc" t={t}>
        <TapIcon t={t} />
      </Medal>
      {lifeU > 0.01 && (
        <g>
          <circle cx={960} cy={520} r={150 * lifeU} fill="#ffffff" opacity={0.6} />
          <g transform={`translate(960 530) scale(${lifeU * 2.8})`}>
            <HeartDrop t={t} />
          </g>
          <text x={960} y={720} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={62 * lifeU} fill="#ff5c8a" stroke="#ffffff" strokeWidth={10} paintOrder="stroke">
            LIFE
          </text>
        </g>
      )}
      {items.map((it, i) => {
        const [x, y] = RING(i);
        return (
          <Medal key={i} x={x} y={y} s={pop(t, it.at, 0.45) * 1.05} ring={it.ring} t={t} label={it.label}>
            {it.node}
          </Medal>
        );
      })}
      <Sparkles x={960} y={520} t={t} r={250} n={8} on={lifeU} color="#ffffff" />
    </BoardBg>
  );
};

const WarnShot: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, [[WARN_CUT, { x: 960, y: 540, z: 1.05 }], [REM_SV, { x: 960, y: 540, z: 1.12 }]]), t);
  const cards: { ring: string; label: string; node: React.ReactNode }[] = [
    { ring: "#ff9f43", label: "RUNNING TAP", node: <TapIcon t={t} /> },
    { ring: "#ff6fb1", label: "LEAKING PIPE", node: <Pipe x={-60} y={0} s={0.34} t={t} len={360} leak={1} /> },
    { ring: "#ff4f5e", label: "WASTED WATER", node: <BucketSpill t={t} /> },
  ];
  return (
    <BoardBg t={t} cam={cam} warm>
      {cards.map((cd, i) => (
        <Medal key={i} x={480 + i * 480} y={500} s={pop(t, WARN_T[i], 0.45) * 1.5} ring={cd.ring} t={t} label={cd.label} warn>
          {cd.node}
        </Medal>
      ))}
      <Word x={960} y={230} s={pop(t, W(362, "whenever"), 0.4)} text="WATCH OUT FOR…" size={80} color="#ff9f43" rot={-3} t={t} />
    </BoardBg>
  );
};

// ---------------------------------------------------------------- K. remember Sunnyville, Max and Emma, and the Last Drop
const DROP_AT: [number, number] = [330, 330];
const LAND: [number, number] = [330, 930];
const RememberShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(
    camAt(t, [
      [REM_SV - 0.15, { x: 1300, y: 470, z: 0.62 }],
      [REM_KIDS - 0.4, { x: 1100, y: 500, z: 0.68 }],
      [REM_KIDS + 0.4, { x: 330, y: 720, z: 1.5 }],
      [REM_DROP - 0.2, { x: 330, y: 700, z: 1.45 }],
      [LASTDROP - 1.1, { x: 330, y: 480, z: 1.3 }],
      [SMALLEST + 0.6, { x: 330, y: 560, z: 1.25 }],
      [BIGGEST - 0.1, { x: 420, y: 640, z: 1.1 }],
      [FIN_CUT, { x: 900, y: 520, z: 0.66 }],
    ]),
    t,
  );
  const dropU = pop(t, REM_DROP + 0.4, 0.6);
  const fallT0 = SMALLEST;
  const fallT1 = W(363, "can");
  const ringU = ramp(t, fallT1, fallT1 + 2.2);
  const y = 930;
  const cast = stage(t, [
    ["MAX", 250, y, { s: 0.62, face: 1, badge: true, armR: t > REM_KIDS && t < REM_DROP + 0.6 ? wave(t) : undefined, lookAt: t > REM_DROP + 0.4 ? { at: DROP_AT } : "cam", happy: t > REM_KIDS && t < REM_KIDS + 1.4 ? true : undefined }],
    ["EMMA", 420, y + 6, { s: 0.62, face: -1, badge: true, armL: t > REM_KIDS && t < REM_DROP + 0.6 ? wave(t, 2) : undefined, armR: t > REM_KIDS && t < REM_DROP + 0.6 ? wave(t, 1) : undefined, lookAt: t > REM_DROP + 0.4 ? { at: DROP_AT } : "cam" }],
  ]);
  const dropY = t < fallT0 ? DROP_AT[1] : mix(DROP_AT[1], LAND[1] - 30, ease(ramp(t, fallT0, fallT1)));
  return (
    <Town
      t={t}
      cam={cam}
      bloom={mix(0.8, 1, ringU)}
      level={1}
      children={
        <g>
          <Actors list={cast} t={t} />
          {/* the rainbow ripple that spreads from where the smallest drop lands */}
          {ringU > 0 &&
            ringU < 1 &&
            ["#ff5c5c", "#ffd23f", "#5fe08a", "#38b6ff", "#b47cff"].map((col, i) => {
              const r = Math.max(0, ringU * 2600 - i * 90);
              return <ellipse key={i} cx={LAND[0]} cy={LAND[1]} rx={r} ry={r * 0.22} fill="none" stroke={col} strokeWidth={22 * (1 - ringU) + 4} opacity={1 - ringU} />;
            })}
        </g>
      }
      front={
        <g>
          <Rainbow x={900} y={760} r={1100} u={ease(ramp(t, BIGGEST - 0.2, BIGGEST + 1.2))} w={44} />
          {t < fallT1 + 0.05 && <LastDrop x={DROP_AT[0]} y={dropY} s={dropU * (t < fallT0 ? 1.3 : mix(1.3, 0.6, ramp(t, fallT0, fallT1)))} t={t} glow={ramp(t, LASTDROP - 0.2, LASTDROP + 0.3) * (t < fallT0 ? 1 : 0.6) + 0.3} />}
          <Burst x={LAND[0]} y={LAND[1] - 30} t={t} at={fallT1} s={2} />
          <Sparkles x={1100} y={400} t={t} r={700} n={12} on={ramp(t, BIGGEST, BIGGEST + 0.5)} color="#ffffff" />
        </g>
      }
      overlay={
        <g>
          <Word x={vw.w / 2} y={vw.h * 0.17} s={pop(t, REM_SV, 0.4) * (1 - ramp(t, REM_KIDS - 0.4, REM_KIDS))} text="SUNNYVILLE" size={110} color="#ffd23f" rot={-4} t={t} />
          <Word x={vw.w / 2} y={vw.h * 0.15} s={pop(t, LASTDROP, 0.4) * (1 - ramp(t, SMALLEST - 0.3, SMALLEST))} text="THE LAST DROP" size={96} color="#7fd4ff" rot={-3} t={t} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- L. everyone: "Every drop counts!"
const LINEUP: [Name, number, number, number, number][] = [
  // name, x, y, scale, face
  ["LADY", 190, 1010, 0.6, 1],
  ["GRANDPA", 360, 1016, 0.6, 1],
  ["GIRL", 540, 1020, 0.62, 1],
  ["EMMA", 720, 1018, 0.66, 1],
  ["WALLY", 960, 820, 0.75, 1],
  ["MAX", 1180, 1018, 0.66, -1],
  ["BOY", 1400, 1020, 0.62, -1],
  ["MOM", 1570, 1012, 0.6, -1],
  ["DAD", 1740, 1010, 0.6, -1],
];
const POSTTAP = { x: 1290, y: 1012, s: 0.8 };
const FinaleShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(camAt(t, [[FIN_CUT, { x: 1150, y: 700, z: 1.3 }], [TURNED + 0.6, { x: 1100, y: 680, z: 1.2 }], [SAID, { x: 960, y: 610, z: 0.86 }], [END_CUT, { x: 960, y: 600, z: 0.9 }]]), t);
  const off = ease(ramp(t, TURNED, W(364, "tap") + 0.1));
  const go = t > SHOUT.start - 0.1;
  const cast = stage(
    t,
    LINEUP.map(([n, x, y, s, f], i) => {
      const isMax = n === "MAX";
      const reach = isMax ? hold(t, TURNED - 0.4, TURNED - 0.1, W(364, "tap") + 0.3, W(364, "tap") + 0.6) : 0;
      const o: Opts = {
        s,
        face: isMax && reach > 0.05 ? 1 : f,
        badge: n === "MAX" || n === "EMMA",
        happy: t > SMILED && !go ? true : undefined,
        lookAt: t > SAID - 0.3 ? "cam" : isMax && reach > 0.05 ? { at: [POSTTAP.x + 40, POSTTAP.y - 200] } : t < SMILED ? "MAX" : undefined,
        hop: go ? cheer(t, i) : undefined,
        armR: go ? 155 + Math.sin(t * 9 + i) * 12 : reach > 0.05 ? mix(10, 100, reach) : undefined,
        armL: go ? 150 : undefined,
        elbowR: reach > 0.05 ? 0 : undefined,
        expr: go ? "grin" : undefined,
      };
      return [n, x, y, o];
    }),
  );
  return (
    <Square
      t={t}
      cam={cam}
      sign={1}
      bloom={1}
      children={
        <g>
          <PostTap x={POSTTAP.x} y={POSTTAP.y} s={POSTTAP.s} t={t} flow={1 - off} turn={off * 90} shine={hold(t, W(364, "tap"), W(364, "tap") + 0.2, SAID, SAID + 0.3)} />
          <Actors list={cast} t={t} />
        </g>
      }
      front={<Word x={POSTTAP.x + 150} y={POSTTAP.y - 220} s={pop(t, W(364, "tap") + 0.1, 0.3) * (1 - ramp(t, SAID, SAID + 0.3))} text="squeak!" size={54} color="#ffd23f" rot={8} />}
      overlay={
        <g>
          <Word x={vw.w / 2} y={vw.h * 0.17} s={pop(t, SHOUT.start, 0.4) * (0.85 + 0.04 * Math.sin(t * 8))} text="EVERY DROP COUNTS!" size={vw.w < 1200 ? 92 : 128} color="#ffd23f" rot={-4} t={t} />
          <Confetti t={t} at={SHOUT.start} n={110} w={vw.w} h={vw.h} />
        </g>
      }
    />
  );
};

// ---------------------------------------------------------------- M. the end card
const EndShot: React.FC<SceneProps> = ({ t }) => {
  const vw = useView();
  const cam = drift(camAt(t, [[END_CUT, { x: 960, y: 560, z: 1.08 }], [SUB - 0.3, { x: 960, y: 540, z: 1.0 }], [FILM_END, { x: 960, y: 540, z: 0.98 }]]), t, 0.6);
  const press = bump(t, SUB + 0.75, SUB + 1.0);
  const done = t > SUB + 0.88 ? 1 : 0;
  const bell = hold(t, SUB + 1.3, SUB + 1.4, SUB + 2.4, SUB + 2.7) + bump(t, SUB + 1.65, SUB + 1.9) * 0;
  const liked = t > LIKE + 0.7 ? 1 : 0;
  const likePress = bump(t, LIKE + 0.55, LIKE + 0.8);
  // the tapping hand: in from the bottom right → LIKE → SUBSCRIBE → the bell
  const handPath = (): [number, number] => {
    const u0 = ease(ramp(t, LIKE - 0.2, LIKE + 0.5));
    const u1 = ease(ramp(t, Math.max(LIKE + 1.0, SUB - 0.2), SUB + 0.7));
    const u2 = ease(ramp(t, SUB + 1.1, SUB + 1.5));
    const x = mix(mix(mix(1650, 520, u0), 1210, u1), 1560, u2);
    const y = mix(mix(mix(1000, 440, u0), 430, u1), 410, u2);
    return [x, y];
  };
  const [hxp, hyp] = handPath();
  const handOn = hold(t, LIKE - 0.3, LIKE, SUB + 2.4, SUB + 2.8);
  const handPress = press + likePress + bump(t, SUB + 1.55, SUB + 1.8);
  const byeOn = t > BYEBYE - 0.2;
  const cast = stage(t, [
    ["EMMA", 700, 1000, { s: 0.85, face: 1, badge: true, armR: byeOn ? wave(t, 1) : undefined, elbowR: byeOn ? 10 : undefined, lookAt: "cam", happy: byeOn ? true : undefined }],
    ["MAX", 1180, 1000, { s: 0.85, face: 1, badge: true, armR: byeOn ? wave(t, 2) : undefined, elbowR: byeOn ? 10 : undefined, lookAt: "cam", happy: byeOn ? true : undefined }],
    ["WALLY", 950, 880, { s: 1.0, glow: 0.5, armR: byeOn ? wave(t, 3) : t > THE_END && t < THE_END + 1 ? 140 : undefined, armL: t > WBYE.start ? wave(t, 4) : undefined, lookAt: "cam", happy: t > WBYE.end ? true : undefined }],
  ]);
  return (
    <AbsoluteFill style={{ backgroundColor: "#7fd8ff" }}>
      <svg viewBox={`0 0 ${vw.w} ${vw.h}`} width="100%" height="100%">
        <defs>
          <linearGradient id="s17endSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5ccbff" />
            <stop offset="1" stopColor="#d6f5ff" />
          </linearGradient>
        </defs>
        <rect width={vw.w} height={vw.h} fill="url(#s17endSky)" />
        <g transform={`translate(${vw.w / 2} ${vw.h * 0.45}) rotate(${t * 5})`}>
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`rotate(${i * 22.5})`} d="M-50 0 L-260 -2600 L260 -2600 L50 0Z" fill="#ffffff" opacity={i % 2 ? 0.16 : 0} />
          ))}
        </g>
        <Layer cam={cam} p={0.3}>
          <Sun t={t} x={1650} y={140} r={70} />
          <Cloud x={260} y={170} s={0.9} />
          <Cloud x={1250} y={110} s={0.7} />
        </Layer>
        <Layer cam={cam} p={1}>
          <path d="M-1500 1010 Q-300 860 960 900 Q2200 860 3400 1010 L3400 2400 L-1500 2400Z" fill="#6fd36a" {...ol("#6fd36a")} />
          <path d="M-1500 1080 Q-200 980 960 1010 Q2200 980 3400 1080 L3400 2400 L-1500 2400Z" fill="#4fe36a" {...ol("#4fe36a")} />
          <FlowerBed x0={-200} x1={420} y={1050} t={t} n={10} seed="s17endA" s={1.1} />
          <FlowerBed x0={1500} x1={2120} y={1050} t={t} n={10} seed="s17endB" s={1.1} />
          <LollyTree x={240} y={960} s={1.1} t={t} seed={1} />
          <LollyTree x={1700} y={960} s={1.2} t={t} seed={2} />
          <Actors list={cast} t={t} />
          <Hearts x={950} y={620} t={t} on={hold(t, WBYE.start, WBYE.start + 0.3, FILM_END, FILM_END + 1)} />
          <Word x={960} y={210} s={pop(t, THE_END, 0.5) * (1 + Math.sin(t * 3) * 0.02)} text="THE END" size={150} color="#ffd23f" rot={-3} />
          <LikeButton x={520} y={430} s={pop(t, LIKE - 0.1, 0.45) * 0.9} liked={liked} press={likePress} />
          <Burst x={520} y={430} t={t} at={LIKE + 0.7} s={1.2} color="#5fd0ff" />
          <Subscribe x={1150} y={420} s={pop(t, SUB - 0.1, 0.45) * 0.8} t={t} done={done} press={press} bell={bell} label={pop(t, CUCU, 0.4)} />
          <Hand x={hxp} y={hyp} s={handOn * 0.9} press={handPress} />
          <Burst x={1150} y={420} t={t} at={SUB + 0.9} s={1.6} color="#ffd23f" />
          <Word x={300} y={700} s={pop(t, BYEBYE, 0.4)} text="BYE BYE!" size={86} color="#ff6fb1" rot={-6} t={t} />
        </Layer>
        <Confetti t={t} at={SUB + 0.9} n={60} w={vw.w} h={vw.h} />
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- the scene
export const S17Patrol: React.FC<SceneProps> = ({ t }) => {
  if (t < SCHOOL_CUT) return <MorningShot t={t} />;
  if (t < BADGE_CUT) return <PatrolShot t={t} />;
  if (t < SINKS_CUT) return <BadgeShot t={t} />;
  if (t < MONT_CUT) return <SinksShot t={t} />;
  if (t < M_CUTS[1]) return <HabitBrush t={t} />;
  if (t < M_CUTS[2]) return <HabitShower t={t} />;
  if (t < M_CUTS[3]) return <HabitBarrel t={t} />;
  if (t < M_CUTS[4]) return <HabitLeak t={t} />;
  if (t < JOIN_CUT) return <HabitRiver t={t} />;
  if (t < WEEK_CUT) return <JoinShot t={t} />;
  if (t < SQUARE_CUT) return <WeekShot t={t} />;
  if (t < MSG_CUT) return <SquareShot t={t} />;
  if (t < WARN_CUT) return <MessageShot t={t} />;
  if (t < REM_SV - 0.15) return <WarnShot t={t} />;
  if (t < FIN_CUT) return <RememberShot t={t} />;
  if (t < END_CUT) return <FinaleShot t={t} />;
  return <EndShot t={t} />;
};

// ---------------------------------------------------------------- sound
export const S17_CUES: Cue[] = [
  c(START + 0.1, "rooster", 2, 0.45),
  c(START + 0.6, "tweet", 2, 0.5),
  c(START + 1.2, "footsteps", 3, 0.35),
  c(DIFFERENT - 0.2, "pop"),
  c(DIFFERENT + 0.3, "pop-small"),
  c(SCHOOL_CUT, "whoosh-soft", 0.8, 0.4),
  c(W(342, "rule"), "ding", 1, 0.35),
  c(LEAVING - 0.3, "footsteps", 2, 0.35),
  c(CHECK, "pop"),
  c(CHECK + 0.1, v("heavenly-shimmer", 3), 1.6, 0.4),
  c(CHILDREN, "footsteps", 1.6, 0.3),
  c(WP, "boing", 1, 0.5),
  c(CAPTAIN, "ding", 1.2, 0.6),
  c(VICE, "ding", 1.2, 0.6),
  c(BADGE_CUT, "whoosh", 0.8, 0.6),
  c(W(343, "badges"), v("heavenly-shimmer", 3), 2, 0.7),
  c(SINKS_CUT + 0.1, "tap-run", 4, 0.35),
  c(SINKS_CUT + 0.3, "footsteps", 3, 0.35),
  c(SINKS_CUT + 4.2, "tap-run", 2.8, 0.3),
  c(W(344, "kindly"), "pop-small", 0.8, 0.4),
  c(W(345, "tap") + 0.1, v("squeak", 2), 0.6),
  c(R2.start, v("drip", 3), 0.8, 0.7),
  c(W(346, "fix") + 0.1, v("clank", 2), 0.8, 0.6),
  c(W(346, "leak") + 0.7, "ding", 1, 0.5),
  c(R3.start, "pour", 1.4, 0.4),
  c(W(347, "need"), v("squeak", 2), 0.6),
  c(W(348, "keep") - 0.2, v("squeak", 2), 0.6),
  c(W(348, "rivers"), "pop", 1, 0.5),
  c(LAUGHED - 0.2, "boing", 1, 0.4),
  c(SOMETHING, v("heavenly-shimmer", 3), 1.8, 0.5),
  ...each([0, 1, 2, 3, 4, 5].map((i) => NOTICING + i * 0.28 + 0.8), "drip", 0.6, 0.5).map((q, i) => ({ ...q, name: ["drip", "drip1", "drip2"][i % 3] })),
  c(NOTICING + 1.2, "coins", 1.2, 0.35),
  c(MONT_CUT, "whoosh-soft", 0.7, 0.45),
  c(MONT_CUT + 0.05, "scrub", 1, 0.5),
  c(W(350, "turned"), v("squeak", 2), 0.6),
  c(W(350, "brushing"), "pop"),
  c(M_CUTS[1], "whoosh-soft", 0.7, 0.45),
  c(M_CUTS[1] + 0.05, "spray", 1.8, 0.4),
  c(W(350, "showers") + 0.5, "timer", 1.2, 0.6),
  c(M_CUTS[2], "whoosh-soft", 0.7, 0.45),
  c(M_CUTS[2] + 0.05, "rain", 2.6, 0.45),
  c(W(350, "garden"), "pour", 1.4, 0.5),
  c(M_CUTS[3], "whoosh-soft", 0.7, 0.45),
  c(M_CUTS[3] + 0.3, v("drip", 3), 0.6),
  c(W(350, "fixing"), v("clank", 2), 0.8, 0.6),
  c(W(350, "tap", 1) + 0.45, "ding", 1, 0.5),
  c(M_CUTS[4], "whoosh-soft", 0.7, 0.45),
  c(W(350, "stopped"), "record-scratch", 0.8, 0.35),
  c(W(350, "throwing") + 0.2, "footsteps", 1, 0.4),
  c(W(350, "river") - 0.05, "clink", 0.8, 0.6),
  c(W(350, "river") + 0.15, "pop"),
  c(JOIN_CUT, "whoosh", 0.8, 0.5),
  c(W(351, "joined"), "cheer", 2.4, 0.8),
  c(WEEK_CUT, "whoosh-soft", 0.8, 0.45),
  c(WEEK_CUT + 0.15, "pop"),
  c(W(352, "healthy"), v("heavenly-shimmer", 3), 1.6, 0.5),
  c(W(352, "garden"), "pop-small"),
  c(W(352, "clean"), "splash", 1, 0.4),
  c(W(352, "birds"), "tweet", 2.4, 0.8),
  c(W(352, "blooming"), v("heavenly-shimmer", 3), 1.6, 0.5),
  c(SQUARE_CUT, "whoosh", 0.8, 0.5),
  c(PUTUP, "creak", 1.4, 0.5),
  c(W(353, "sign") + 0.6, "slam", 0.8, 0.4),
  c(SV, "cheer1", 2.5, 0.7),
  c(BENEATH.start, "footsteps", 1.6, 0.4),
  c(LOOKED, "whoosh-soft", 0.8, 0.35),
  c(CLOUD_IN, v("heavenly-shimmer", 3), 1.8, 0.5),
  c(W(356, "drop"), "drip", 0.8, 0.5),
  c(NOSE, "drip2", 0.8, 0.9),
  c(PLOP, "splash1", 0.8, 0.6),
  c(PLOP + 0.1, "boing", 0.8, 0.4),
  c(EW.start, "gasp", 1, 0.4),
  c(KEEP.start, "ding", 1, 0.45),
  c(WILL.start, "pop", 1, 0.5),
  c(PROMISE.start, "pop-small", 1, 0.6),
  c(MSG_CUT, "whoosh-soft", 0.8, 0.5),
  c(MSG_T.tap - 0.3, "pop"),
  c(MSG_T.life, v("heavenly-shimmer", 3), 2, 0.5),
  ...each([MSG_T.food, MSG_T.rivers, MSG_T.trees, MSG_T.animals, MSG_T.people], "pop-small", 0.8, 0.8),
  c(MSG_T.rivers + 0.2, "bubbles", 1, 0.3),
  c(MSG_T.animals + 0.2, "tweet", 1, 0.4),
  c(WARN_CUT, "whoosh-soft", 0.8, 0.45),
  ...each(WARN_T, "pop", 0.8, 0.8),
  c(WARN_T[0] + 0.1, "tap-run", 1, 0.3),
  c(WARN_T[1] + 0.1, "spray", 0.8, 0.3),
  c(WARN_T[2] + 0.1, "splash", 0.8, 0.3),
  c(REM_SV - 0.15, "whoosh", 0.8, 0.5),
  c(REM_SV + 0.2, "ding", 1.2, 0.4),
  c(REM_KIDS, "pop", 1, 0.5),
  c(REM_DROP + 0.4, v("heavenly-shimmer", 3), 2.5, 0.6),
  c(LASTDROP, "ding", 1.5, 0.45),
  c(SMALLEST, "whoosh-soft", 1, 0.4),
  c(W(363, "can"), "drip1", 1, 0.9),
  c(BIGGEST - 0.2, v("heavenly-shimmer", 3), 2.5, 0.7),
  c(BIGGEST + 0.3, "tweet", 1.5, 0.4),
  c(FIN_CUT, "whoosh", 0.8, 0.45),
  c(TURNED, v("squeak", 2), 0.6),
  c(SMILED, "ding", 1, 0.35),
  c(SHOUT.start, "cheer", 2.5, 0.9),
  c(SHOUT.start + 0.3, "jackpot", 1.5, 0.35),
  c(END_CUT, "whoosh", 0.8, 0.5),
  c(THE_END, v("heavenly-shimmer", 3), 2, 0.6),
  c(SUB - 0.1, "pop"),
  c(SUB + 0.85, "click", 0.6, 0.9),
  c(SUB + 0.9, "ding", 1, 0.5),
  c(SUB + 1.6, "click", 0.6, 0.8),
  c(SUB + 1.7, "notification", 1.2, 0.6),
  c(CUCU, "pop-small", 0.8, 0.6),
  c(LIKE - 0.1, "pop"),
  c(LIKE + 0.65, "click", 0.6, 0.9),
  c(LIKE + 0.7, "ding", 1, 0.5),
  c(BYEBYE, "boing", 1, 0.4),
  c(WBYE.start, v("heavenly-shimmer", 3), 2, 0.5),
  c(W(367, "counts"), "cheer1", 2, 0.5),
];
