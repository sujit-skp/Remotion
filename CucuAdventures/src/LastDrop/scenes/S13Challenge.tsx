import React from "react";
import { important } from "../../GoldenGoose/hide";
import { CARD, Flower, SCOREBOARD, STAGE, STADIUM_S, Stadium, Tap } from "../places";
import { Burst, Confetti, CountNumber, Key, PointDrop, Pointer, Shower, Sparkles, Toothbrush, WashingMachine, WaterDrop, WateringCan, Word } from "../props";
import { c, Cue, v } from "../cues";
import { Actors, Cam, Opts, camAt, drift, stage, useView, walker } from "../stage";
import { FONT, Pt, backOut, bump, clamp01, ease, hold, lerpPt, mix, ol, pop, qbez, ramp, track } from "../theme";
import { L, Name, S, W } from "../timing";
import { SceneProps } from "./types";

// 13. The Great Water Challenge — a stadium of cheering drops, the scoreboard lights up, Wally invites the viewer to shout,
// five challenge cards (DING! a point light flies to the board each time), the crowd explodes, 5/5, and the five points
// float up, become five giant shining drops and join into the glowing key to the Waterfall of Tomorrow.
const T0 = S(13).start;
L(243, "NARRATOR");
const BOARD = L(244, "NARRATOR");
const ASK = L(245, "MAX");
const RULES = L(246, "WALLY");
const HOME = W(246, "home");
const SHOUT = W(246, "Shout");
const HMM = L(260, "MAX");
const THINK = L(261, "WALLY");
const EXPLODED = W(263, "exploded");
const YAY = L(264, "CROWD");
const FLASHED = W(265, "flashed");
const FIVE5 = W(265, "five", 1);
const MAGIC = L(266, "NARRATOR");
const FLOATED = W(266, "floated");
const BECAME = W(266, "became");
const SHINING = W(266, "shining");
const JOINED = W(266, "joined");
const KEY_AT = W(266, "key");
const KEYLINE = L(267, "WALLY");

// The five challenges: [title line, topic word, answer line, ding line]
interface Ch {
  readonly title: number;
  readonly cardAt: number; // card pops in
  readonly topic: number; // topic word (kids glance at the viewer: "what do we do?")
  readonly answer: ReturnType<typeof L>;
  readonly who: Name;
  readonly ding: number;
  readonly pointWord: number;
  readonly text: string[];
  readonly size: number;
  readonly color: string;
}
const CH: Ch[] = [
  { title: W(247, "Challenge"), cardAt: W(247, "Challenge") + 0.1, topic: W(247, "Brushing"), answer: L(248, "MAX"), who: "MAX", ding: W(249, "Ding"), pointWord: W(249, "One"), text: ["TURN OFF THE TAP!"], size: 80, color: "#ff8a1f" },
  { title: W(250, "Challenge"), cardAt: W(250, "Challenge") + 0.1, topic: W(250, "leaking"), answer: L(251, "EMMA"), who: "EMMA", ding: W(252, "Ding"), pointWord: W(252, "Two"), text: ["FIX IT!"], size: 120, color: "#c27bff" },
  { title: W(253, "Challenge"), cardAt: W(253, "Challenge") + 0.1, topic: W(253, "long"), answer: L(254, "MAX"), who: "MAX", ding: W(255, "Ding"), pointWord: W(255, "Three"), text: ["TAKE A SHORTER", "SHOWER!"], size: 76, color: "#38b6ff" },
  { title: W(256, "Challenge"), cardAt: W(256, "Challenge") + 0.1, topic: W(256, "Watering"), answer: L(257, "EMMA"), who: "EMMA", ding: W(258, "Ding"), pointWord: W(258, "Four"), text: ["USE ONLY WHAT", "THE PLANTS NEED!"], size: 72, color: "#5fe08a" },
  { title: W(259, "Challenge"), cardAt: W(259, "picture"), topic: W(259, "washing"), answer: L(262, "EMMA"), who: "EMMA", ding: W(263, "Ding"), pointWord: EXPLODED, text: ["WAIT FOR A", "FULL LOAD!"], size: 80, color: "#ff6fb1" },
];
const NUM = ["ONE", "TWO", "THREE", "FOUR", "FIVE"];
// each card leaves just before the next title (the last one when the crowd explodes)
const cardOut = (i: number) => (i < 4 ? CH[i + 1].title - 0.15 : W(263, "crowd"));
const FLY = 0.9;
const scoreAt = (t: number) => CH.reduce((s, ch) => s + ramp(t, ch.ding + 0.1 + FLY - 0.1, ch.ding + 0.1 + FLY + 0.15), 0);

// Stage spots (feet y on the round stage), Wally floats
const FEET = STAGE.feet;
const MX = 700;
const EX = 920;
const WX = 1080;
const WY = 780;
const KS = STADIUM_S.kid;
const WS = STADIUM_S.wally;
const HEAD_TOP: Record<string, number> = { MAX: FEET - 490 * KS, EMMA: FEET - 396 * KS, WALLY: WY - 190 * WS };

// ---------------------------------------------------------------- camera
const WIDE: Cam = { x: 960, y: 520, z: 0.95 };
const F_WIDE: Cam = { x: 1180, y: 600, z: 1.1 };
const F_CARD: Cam = { x: 1260, y: 590, z: 1.2 };
const KIDS5: Cam = { x: 770, y: 625, z: 1.58 }; // card fully out of frame
const SKY: Cam = { x: 960, y: 330, z: 0.85 };
const CAM: [number, Cam][] = [
  [T0, { x: 640, y: 640, z: 1.35 }],
  [W(243, "arena") + 0.2, WIDE],
  [W(243, "Thousands") - 0.1, WIDE],
  [W(243, "watching") - 0.15, WIDE],
  // the crowd: hard cuts left and right of the stage so the kids are never half in frame
  [W(243, "watching") - 0.15, { x: -260, y: 440, z: 1.55 }],
  [W(243, "waving") - 0.15, { x: -60, y: 430, z: 1.55 }],
  [W(243, "waving") - 0.15, { x: 1980, y: 430, z: 1.55 }],
  [BOARD.start - 0.1, { x: 2180, y: 440, z: 1.55 }],
  [BOARD.start - 0.1, WIDE],
  [W(244, "scoreboard"), WIDE],
  [W(244, "lit") + 0.3, { x: 960, y: 190, z: 1.6 }],
  [ASK.start - 0.15, { x: 960, y: 195, z: 1.62 }],
  [ASK.start - 0.15, { x: 930, y: 640, z: 1.45 }],
  [HOME - 0.3, { x: 930, y: 640, z: 1.45 }],
  [HOME + 0.3, { x: 1000, y: 625, z: 1.62 }],
  [L(247).start - 0.3, { x: 1000, y: 625, z: 1.62 }],
  [L(247).start + 0.3, F_WIDE],
];
CH.slice(0, 4).forEach((ch) => {
  CAM.push([ch.cardAt, F_WIDE], [ch.cardAt + 0.8, F_CARD], [ch.answer.start - 0.25, F_CARD], [ch.answer.start + 0.25, F_WIDE]);
});
CAM.push(
  [CH[4].title, F_WIDE],
  [W(259, "washing") - 0.3, F_WIDE],
  [W(259, "machine"), { x: 1640, y: 560, z: 2.0 }],
  [HMM.start - 0.1, { x: 1640, y: 560, z: 2.0 }],
  [HMM.start - 0.1, KIDS5],
  [W(262, "clothes"), KIDS5],
  [W(262, "clothes") + 0.6, F_WIDE],
  [W(263, "crowd") - 0.2, F_WIDE],
  [EXPLODED + 0.3, { x: 960, y: 470, z: 0.92 }],
  [FLASHED - 0.3, { x: 960, y: 470, z: 0.92 }],
  [FLASHED + 0.3, { x: 960, y: 190, z: 1.6 }],
  [MAGIC.start + 0.2, { x: 960, y: 190, z: 1.6 }],
  [FLOATED, SKY],
  [KEYLINE.start - 0.2, SKY],
  [KEYLINE.start + 0.8, { x: 1000, y: 620, z: 1.4 }],
);

// ---------------------------------------------------------------- the challenge cards (card-local coords, 420 × 320, centre 0,0)
const CW = CARD.w;
const CHh = CARD.h;
const CardLabel: React.FC<{ readonly text: string; readonly color: string }> = ({ text, color }) => (
  <g>
    <rect x={-text.length * 10.5 - 26} y={112} width={text.length * 21 + 52} height={42} rx={21} fill={color} {...ol(color)} />
    <text y={143} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffffff" stroke={color} strokeWidth={2} paintOrder="stroke">
      {text}
    </text>
  </g>
);
const Bg: React.FC<{ readonly c: string; readonly tiles?: boolean }> = ({ c: col, tiles }) => (
  <g>
    <rect x={-CW / 2} y={-CHh / 2} width={CW} height={CHh} fill={col} />
    {tiles &&
      [0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} stroke="#ffffff" strokeWidth={3} opacity={0.7}>
          <path d={`M${-CW / 2 + i * 70} ${-CHh / 2} L${-CW / 2 + i * 70} 40`} />
          <path d={`M${-CW / 2} ${-CHh / 2 + i * 50} L${CW / 2} ${-CHh / 2 + i * 50}`} />
        </g>
      ))}
  </g>
);
const Basin: React.FC = () => (
  <g>
    <path d="M-150 40 L150 40 Q140 110 0 112 Q-140 110 -150 40Z" fill="#ffffff" {...ol("#ffffff")} />
    <ellipse cx={0} cy={40} rx={150} ry={20} fill="#e2f4ff" {...ol("#cfe8ff")} />
    <ellipse cx={20} cy={44} rx={14} ry={5} fill="#9cbde4" />
  </g>
);
const CardArt: React.FC<{ readonly i: number; readonly t: number; readonly load: number }> = ({ i, t, load }) => {
  if (i === 0)
    return (
      <g>
        <Bg c="#c9f1ff" tiles />
        <Basin />
        <Tap x={-40} y={-80} t={t} s={1.7} flow={1} fallTo={44} />
        <Sparkles x={72} y={30} t={t} r={50} n={4} color="#ffffff" />
        <Toothbrush x={-150} y={-10} rot={-28} s={1.25} t={t} foam={1} />
        <CardLabel text="BRUSHING TEETH" color="#ff8a1f" />
      </g>
    );
  if (i === 1) {
    const sx = -90 + 66 * 2;
    const sy = -80 + 34 * 2;
    return (
      <g>
        <Bg c="#d8f6ff" tiles />
        <Basin />
        <Tap x={-90} y={-80} t={t} s={2} flow={0} />
        {[0, 0.5].map((o) => {
          const u = (t * 1.1 + o) % 1;
          return <WaterDrop key={o} x={sx} y={sy + 14 + u * u * 26 + (u > 0.25 ? (u - 0.25) * 60 : 0)} r={11} color="#38b6ff" s={Math.min(1, u * 5)} />;
        })}
        <ellipse cx={sx} cy={52} rx={30 + ((t * 1.1) % 1) * 20} ry={7} fill="none" stroke="#38b6ff" strokeWidth={3} opacity={1 - ((t * 1.1) % 1)} />
        <text x={130} y={-60} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={40} fill="#38b6ff" stroke="#ffffff" strokeWidth={6} paintOrder="stroke" transform={`rotate(-10 130 -60)`}>
          drip!
        </text>
        <text x={150} y={-10} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={32} fill="#1f86e0" stroke="#ffffff" strokeWidth={5} paintOrder="stroke" transform={`rotate(8 150 -10)`}>
          drip!
        </text>
        <CardLabel text="A LEAKING TAP" color="#a05cff" />
      </g>
    );
  }
  if (i === 2) {
    const ang = t * 900;
    return (
      <g>
        <Bg c="#ffe2f3" tiles />
        <rect x={-190} y={70} width={250} height={40} rx={14} fill="#ffffff" {...ol("#ffffff")} />
        <Shower x={-70} y={-110} s={0.8} t={t} spray={1} len={215} />
        {[0, 1, 2].map((k) => {
          const u = (t * 0.5 + k / 3) % 1;
          return <circle key={k} cx={-130 + k * 50 + Math.sin(t + k) * 10} cy={40 - u * 120} r={18 + u * 16} fill="#ffffff" opacity={0.5 * (1 - u)} />;
        })}
        <g transform="translate(118 -8)">
          <circle r={70} fill="#ffffff" {...ol("#ff86cf", 6)} />
          {Array.from({ length: 12 }, (_, k) => (
            <circle key={k} cx={Math.sin((k / 12) * Math.PI * 2) * 56} cy={-Math.cos((k / 12) * Math.PI * 2) * 56} r={4} fill="#ff86cf" />
          ))}
          <path d={`M0 0 L${Math.sin((ang * Math.PI) / 180) * 48} ${-Math.cos((ang * Math.PI) / 180) * 48}`} stroke="#5a3fc0" strokeWidth={7} strokeLinecap="round" />
          <path d={`M0 0 L${Math.sin((ang * Math.PI) / 2160) * 32} ${-Math.cos((ang * Math.PI) / 2160) * 32}`} stroke="#ff5a7a" strokeWidth={9} strokeLinecap="round" />
          <circle r={8} fill="#5a3fc0" />
          <path d="M-50 -82 L-70 -100 M50 -82 L70 -100" stroke="#ff86cf" strokeWidth={8} strokeLinecap="round" />
        </g>
        <CardLabel text="A LONG, LONG SHOWER" color="#38b6ff" />
      </g>
    );
  }
  if (i === 3)
    return (
      <g>
        <Bg c="#c8f7d6" />
        <circle cx={150} cy={-110} r={36} fill="#ffd93d" {...ol("#ffd93d")} />
        <rect x={-CW / 2} y={90} width={CW} height={80} fill="#b77a48" {...ol("#b77a48")} />
        {[-60, 20, 100].map((x, k) => (
          <Flower key={k} x={x} y={96} t={t} c={["#ff6f91", "#ffd83a", "#a35cff"][k]} s={0.62} droop={0.75 + 0.1 * Math.sin(t * 2 + k)} />
        ))}
        <WateringCan x={-150} y={-70} s={0.6} t={t} pour={0.5 + 0.2 * Math.sin(t * 2)} />
        <CardLabel text="WATERING PLANTS" color="#36c27f" />
      </g>
    );
  return (
    <g>
      <Bg c="#e6e0ff" tiles />
      <WashingMachine x={-50} y={104} s={0.86} t={t} spin={1} load={load} />
      <g transform="translate(130 -30)">
        <path d="M-34 -26 L-12 -36 Q0 -28 12 -36 L34 -26 L44 -4 L28 2 L26 40 L-26 40 L-28 2 L-44 -4Z" fill="#ff4f5e" {...ol("#ff4f5e")} />
        <text y={100} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={48} fill="#ff4f5e" stroke="#ffffff" strokeWidth={6} paintOrder="stroke">
          {load > 0.5 ? "FULL!" : "× 1"}
        </text>
      </g>
      <CardLabel text={load > 0.5 ? "A FULL LOAD!" : "ONE LITTLE SHIRT"} color="#ff6fb1" />
    </g>
  );
};

// ---------------------------------------------------------------- the five points → five giant drops → the key
const LIGHT = (i: number): Pt => [SCOREBOARD.lights[i][0], SCOREBOARD.lights[i][1] - 14];
const SKY_SPOT = (i: number): Pt => [960 + (i - 2) * 250, -130 + Math.abs(i - 2) * 45];
const KEY_SPOT: Pt = [960, -90];
const MagicDropsArt: React.FC<{ readonly t: number }> = ({ t }) => {
  if (t < FLOATED - 0.1 || t > KEY_AT + 0.4) return null;
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => {
        const up = ease(ramp(t, FLOATED + i * 0.12, BECAME + i * 0.08));
        const join = ease(ramp(t, JOINED, KEY_AT - 0.05));
        const mid: Pt = [mix(LIGHT(i)[0], SKY_SPOT(i)[0], 0.3), LIGHT(i)[1] - 120];
        const p0 = qbez(LIGHT(i), mid, SKY_SPOT(i), up);
        const p = lerpPt(p0, KEY_SPOT, join);
        const grow = backOut(ramp(t, BECAME + i * 0.1, BECAME + 0.6 + i * 0.1));
        const r = mix(16, 54, grow) * (1 - join * 0.6);
        const shine = ramp(t, SHINING - 0.2, SHINING + 0.3);
        const col = ["#38b6ff", "#2fd6c9", "#7fc8ff", "#5fd0ff", "#4fa8ff"][i];
        return (
          <g key={i}>
            <circle cx={p[0]} cy={p[1]} r={r * 2 + shine * 20 + Math.sin(t * 5 + i) * 4} fill="#e6f8ff" opacity={0.35 + shine * 0.25} />
            {shine > 0.01 && (
              <g transform={`translate(${p[0]} ${p[1]}) rotate(${t * 40 + i * 20})`} opacity={shine * (1 - join)}>
                {Array.from({ length: 8 }, (_, k) => (
                  <path key={k} transform={`rotate(${k * 45})`} d={`M-6 ${-r * 1.4} L0 ${-r * 2.6} L6 ${-r * 1.4}Z`} fill="#ffffff" opacity={0.8} />
                ))}
              </g>
            )}
            <WaterDrop x={p[0]} y={p[1] + r * 0.3} r={r} color={col} face={grow > 0.4} open={0.6 + 0.4 * Math.sin(t * 3 + i) ** 2} />
            <Sparkles x={p[0]} y={p[1]} t={t + i} r={r * 2} n={4} on={shine} color="#ffffff" />
          </g>
        );
      })}
      <Burst x={KEY_SPOT[0]} y={KEY_SPOT[1]} t={t} at={KEY_AT - 0.1} s={2.2} />
    </g>
  );
};
const MagicDrops = important(MagicDropsArt);

// The key: forms at KEY_SPOT, then floats down into Wally's raised hand
const KEY_FLY = [KEYLINE.start - 0.3, KEYLINE.start + 0.5] as const;
const handOfWally = (): Pt => [WX + 55, WY - 150];

// The answer word above the speaker
const AnswerWord: React.FC<{ readonly ch: Ch; readonly t: number }> = ({ ch, t }) => {
  const k = pop(t, ch.answer.start, 0.35) * (1 - ramp(t, ch.ding + 0.9, ch.ding + 1.2));
  if (k <= 0.01) return null;
  const x = ch.who === "MAX" ? MX + 130 : EX - 30;
  const top = HEAD_TOP[ch.who] - 60;
  const n = ch.text.length;
  return (
    <g>
      {ch.text.map((line, i) => (
        <Word key={i} x={x + (i - (n - 1) / 2) * 30} y={top - (n - 1 - i) * ch.size * 1.05} s={k} text={line} size={ch.size} color={ch.color} rot={-4 + i * 3} t={t} />
      ))}
    </g>
  );
};

const ConfettiOverlay: React.FC<{ readonly t: number }> = ({ t }) => {
  const vw = useView();
  return (
    <g>
      <g opacity={1 - ramp(t, MAGIC.start + 2, MAGIC.start + 3)}>
        <Confetti t={t} at={EXPLODED} n={110} w={vw.w} h={vw.h} />
      </g>
      <Confetti t={t} at={W(267, "Waterfall")} n={70} w={vw.w} h={vw.h} />
    </g>
  );
};

export const S13Challenge: React.FC<SceneProps> = ({ t }) => {
  const cam = drift(camAt(t, CAM), t, 0.8);
  // which card is up
  let cur = -1;
  CH.forEach((ch, i) => {
    if (t >= ch.cardAt - 0.05) cur = i;
  });
  const cardIn = cur < 0 ? 0 : backOut(ramp(t, CH[cur].cardAt, CH[cur].cardAt + 0.45)) * (1 - ease(ramp(t, cardOut(cur) - 0.35, cardOut(cur))));
  const load = ease(ramp(t, W(262, "full") - 0.2, W(262, "load") + 0.3));
  const score = scoreAt(t);
  const ding = Math.max(...CH.map((ch) => hold(t, ch.ding - 0.05, ch.ding + 0.25, ch.ding + 1.2, ch.ding + 1.8)));
  const cheer = clamp01(
    track(t, [
      [T0, 0.3],
      [W(243, "cheering") - 0.3, 0.3],
      [W(243, "cheering") + 0.3, 0.95],
      [BOARD.start + 0.5, 0.95],
      [BOARD.start + 1.2, 0.35],
      [W(244, "Challenge"), 0.35],
      [W(244, "Challenge") + 0.3, 0.9],
      [ASK.start + 0.4, 0.3],
    ]) *
      (t < W(263, "crowd") ? 1 : 0) +
      ding * 0.6 +
      (t >= W(263, "crowd") ? track(t, [
        [W(263, "crowd"), 0.5],
        [EXPLODED, 1],
        [MAGIC.start + 1, 1],
        [MAGIC.start + 2, 0.45],
        [KEY_AT, 0.45],
        [KEY_AT + 0.3, 1],
      ]) : 0),
  );
  const flash = hold(t, FLASHED - 0.1, FLASHED + 0.2, MAGIC.start + 1.2, MAGIC.start + 1.8);
  const boardDark = 1 - ease(ramp(t, W(244, "lit") - 0.1, W(244, "lit") + 0.35));

  // ---- the cast
  const mx = walker(t, [
    [T0 + 0.2, 230],
    [W(243, "arena") + 0.4, MX],
  ]);
  const ex = walker(t, [
    [T0, 420],
    [W(243, "arena") + 0.2, EX],
  ]);
  const wx = track(t, [
    [T0, 520],
    [W(243, "arena") + 0.4, WX],
  ]);
  const keyHeld = t >= KEY_FLY[1];
  const viewerCall = () => {
    // kids look at the viewer while the narrator names the challenge (it's your turn to shout!)
    for (const ch of CH) if (t > ch.topic - 0.1 && t < ch.answer.start - 0.05) return true;
    return t > HOME - 0.2 && t < RULES.end + 0.2;
  };
  const skyLook = t > FLOATED - 0.3 && t < KEYLINE.start ? { at: (t < JOINED ? [960, 80] : KEY_SPOT) as Pt } : undefined;
  const boardLook = (t > BOARD.start + 0.6 && t < ASK.start) || (t > FLASHED - 0.2 && t < MAGIC.start) ? { at: [960, 250] as Pt } : undefined;
  const cardLook = cur >= 0 && cardIn > 0.5 && !viewerCall() ? { at: [CARD.x, CARD.y] as Pt } : undefined;
  const yayHop = (seed: number) => (t > EXPLODED - 0.1 && t < FIVE5 + 0.8 ? Math.abs(Math.sin((t - EXPLODED) * 7 + seed)) * 46 : 0);
  const dingHop = (seed: number) => Math.max(...CH.map((ch) => bump(t, ch.ding + seed * 0.08, ch.ding + 0.45 + seed * 0.08))) * 30;
  const keyCheer = t > KEYLINE.start + 0.6 ? Math.abs(Math.sin((t - KEYLINE.start) * 6)) * 28 : 0;
  const scratch = hold(t, HMM.start - 0.1, HMM.start + 0.3, HMM.end - 0.1, HMM.end + 0.3);
  const cheering = t > EXPLODED - 0.1 && t < FIVE5 + 0.8;
  const armsUp = cheering || (t > KEYLINE.start + 0.6 && t < S(13).end);

  const look = () => skyLook ?? boardLook ?? (viewerCall() ? ("cam" as const) : undefined) ?? cardLook;
  const list: [Name, number, number, Opts][] = [
    [
      "MAX",
      mx.x,
      FEET,
      {
        s: KS,
        walk: mx.walk,
        phase: mx.phase,
        lookAt: look(),
        hop: yayHop(0) + dingHop(0) + keyCheer,
        armL: armsUp ? 150 : scratch > 0 ? 10 : undefined,
        elbowL: armsUp ? 10 : undefined,
        armR: armsUp ? 150 : scratch > 0 ? mix(10, 165, scratch) : undefined,
        elbowR: armsUp ? 10 : scratch > 0 ? mix(8, 120, scratch) : undefined,
        brow: scratch > 0 ? 0.2 : undefined,
        slant: scratch > 0.3 ? 0.5 : undefined,
        expr: scratch > 0.3 ? "worried" : undefined,
        happy: cheering && Math.sin(t * 7) > 0 ? true : undefined,
        wide: t > SHINING && t < KEY_AT + 1 ? 0.7 : undefined,
      },
    ],
    [
      "EMMA",
      ex.x,
      FEET,
      {
        s: KS,
        walk: ex.walk,
        phase: ex.phase,
        lookAt: look(),
        hop: yayHop(1.3) + dingHop(1) + keyCheer * 0.8,
        armL: armsUp ? 150 : undefined,
        elbowL: armsUp ? 10 : undefined,
        armR: armsUp ? 150 : undefined,
        elbowR: armsUp ? 10 : undefined,
        happy: cheering && Math.sin(t * 7 + 1) > 0 ? true : undefined,
        wide: t > SHINING && t < KEY_AT + 1 ? 0.7 : undefined,
      },
    ],
    [
      "WALLY",
      wx,
      WY - (keyHeld ? 20 : 0),
      {
        s: WS,
        face: t < W(243, "arena") + 0.3 ? 1 : -1,
        lookAt: keyHeld ? "cam" : look(),
        hop: yayHop(2.1) * 0.8 + dingHop(2),
        armR: keyHeld ? 150 : t > THINK.start - 0.1 && t < THINK.end + 0.3 ? 140 : undefined,
        elbowR: keyHeld ? 20 : t > THINK.start - 0.1 && t < THINK.end + 0.3 ? 100 : undefined,
        armL: cheering ? 140 : undefined,
        holdR: keyHeld ? <Key s={0.7} t={t} glow={0.35} rot={-30} /> : undefined,
        glow: keyHeld ? 0.5 : undefined,
      },
    ],
  ];
  const cast = stage(t, list);

  // ---- the flying key
  const kf = ease(ramp(t, KEY_FLY[0], KEY_FLY[1]));
  const keyFormed = pop(t, KEY_AT - 0.05, 0.5);
  const keyPos = lerpPt(KEY_SPOT, handOfWally(), kf);

  // comic words
  const words = (
    <g>
      {/* scoreboard title: sparkles round the board as it lights up */}
      <Burst x={SCOREBOARD.x - 330} y={SCOREBOARD.y - 90} t={t} at={W(244, "Great")} s={1.3} />
      <Burst x={SCOREBOARD.x + 330} y={SCOREBOARD.y - 90} t={t} at={W(244, "Challenge")} s={1.3} />
      <Sparkles x={SCOREBOARD.x} y={SCOREBOARD.y} t={t} r={520} n={10} on={hold(t, W(244, "lit"), W(244, "lit") + 0.4, ASK.start - 0.4, ASK.start)} color="#fff27a" />
      {/* Max: "What do we have to do?" */}
      <Word x={MX + 10} y={HEAD_TOP.MAX - 70} s={hold(t, ASK.start, ASK.start + 0.3, ASK.end + 0.2, ASK.end + 0.5) * 0.9} text="?" size={120} color="#ff8a1f" rot={8} t={t} />
      {/* Wally: five situations → a big 5 */}
      <CountNumber x={WX + 230} y={HEAD_TOP.WALLY - 120} s={hold(t, W(246, "five"), W(246, "five") + 0.3, W(246, "And") - 0.3, W(246, "And")) * 0.6} t={t} n={5} at={W(246, "five")} />
      {/* "you at home": a pointer at the viewer and the invitation */}
      <Word x={1000} y={430} s={pop(t, SHOUT, 0.4) * (1 - ramp(t, L(247).start + 0.2, L(247).start + 0.5))} text="SHOUT IT!" size={110} color="#ff5c8a" rot={-6} t={t} />
      <Word x={1000} y={470} s={hold(t, HOME - 0.1, HOME + 0.25, SHOUT - 0.3, SHOUT) * 0.9} text="YOU TOO!" size={90} color="#ffd23f" rot={4} t={t} />
      {/* challenge titles, DING!, points */}
      {CH.map((ch, i) => {
        const titleK = hold(t, ch.title, ch.title + 0.3, ch.answer.start - 0.4, ch.answer.start - 0.1);
        const dingK = hold(t, ch.ding, ch.ding + 0.25, ch.pointWord - 0.25, ch.pointWord);
        const ptK = i < 4 ? hold(t, ch.pointWord, ch.pointWord + 0.3, cardOut(i) - 0.4, cardOut(i) - 0.1) : 0;
        return (
          <g key={i}>
            <Word x={CARD.x} y={CARD.y - CARD.h / 2 - 48} s={titleK} text={`CHALLENGE ${i + 1}!`} size={54} color="#ffd23f" rot={-3} t={t} />
            <Word x={CARD.x - 20} y={CARD.y - CARD.h / 2 - 44} s={dingK} text="DING!" size={90} color="#7dff6a" rot={-8} t={t} />
            <Word x={CARD.x} y={CARD.y - CARD.h / 2 - 48} s={ptK} text={`${NUM[i]} POINT${i ? "S" : ""}!`} size={58} color="#38e0ff" rot={-4} t={t} />
            <AnswerWord ch={ch} t={t} />
            <PointDrop from={[CARD.x, CARD.y]} to={LIGHT(i)} t={t} at={ch.ding + 0.1} dur={FLY} s={1.1} label="+1" />
          </g>
        );
      })}
      {/* challenge 5: pointer at the lonely shirt, Max's "Hmm?", Wally's "Think!" */}
      <Pointer x={CARD.x - 50} y={CARD.y - 30} t={t} s={hold(t, W(259, "shirt") - 0.3, W(259, "shirt"), HMM.start - 0.3, HMM.start - 0.1) * 0.8} rot={-20} />
      <Word x={MX - 210} y={HEAD_TOP.MAX + 120} s={hold(t, HMM.start, HMM.start + 0.3, HMM.end, HMM.end + 0.3)} text="Hmm..." size={70} color="#ffb36b" rot={-6} t={t} />
      <Word x={MX + 20} y={HEAD_TOP.MAX - 50} s={hold(t, W(260, "What"), W(260, "What") + 0.3, THINK.end, THINK.end + 0.3)} text="?" size={110} color="#ff8a1f" rot={10} t={t} />
      <Word x={WX + 40} y={HEAD_TOP.WALLY - 70} s={hold(t, THINK.start, THINK.start + 0.25, L(262).start + 0.6, L(262).start + 0.9)} text="THINK!" size={84} color="#ffd23f" rot={-6} t={t} />
      {/* the crowd explodes */}
      <Word x={330} y={330} s={hold(t, YAY.start, YAY.start + 0.3, FLASHED - 0.2, FLASHED + 0.1)} text="YAAAAY!" size={120} color="#ff6fb1" rot={-10} t={t} />
      <Word x={1600} y={300} s={hold(t, YAY.start + 0.15, YAY.start + 0.45, FLASHED - 0.2, FLASHED + 0.1)} text="YAAAAY!" size={120} color="#38e0ff" rot={8} t={t} />
      {[0, 1, 2, 3].map((k) => (
        <Burst key={k} x={SCOREBOARD.x + [-560, 560, -560, 560][k]} y={SCOREBOARD.y + [-80, -80, 120, 120][k]} t={t} at={FIVE5 + k * 0.12} s={1.4} />
      ))}
      <Word x={SCOREBOARD.x} y={SCOREBOARD.y + SCOREBOARD.h / 2 + 150} s={hold(t, FIVE5, FIVE5 + 0.3, MAGIC.start + 0.6, MAGIC.start + 1)} text="5 OUT OF 5!" size={90} color="#ffd23f" rot={-3} t={t} />
      {/* the drops → the key */}
      <MagicDrops t={t} />
      {t >= KEY_AT - 0.05 && !keyHeld && <Key x={keyPos[0]} y={keyPos[1]} s={keyFormed * mix(1.25, 0.6, kf)} t={t} glow={1} rot={-kf * 30} />}
      <Word x={500} y={-40} s={hold(t, KEY_AT, KEY_AT + 0.3, KEY_FLY[0], KEY_FLY[0] + 0.3)} text="A KEY!" size={90} color="#ffd23f" rot={-4} t={t} />
      <Sparkles x={handOfWally()[0]} y={handOfWally()[1]} t={t} r={90} n={6} on={keyHeld ? 1 : 0} color="#ffffff" />
    </g>
  );

  return (
    <Stadium
      t={t}
      cam={cam}
      score={score}
      cheer={cheer}
      flash={flash}
      cardIn={cardIn}
      cardNode={cur >= 0 && cardIn > 0.01 ? <CardArt i={cur} t={t} load={load} /> : undefined}
      behind={
        boardDark > 0.01 ? (
          <rect x={SCOREBOARD.x - SCOREBOARD.w / 2 - 40} y={SCOREBOARD.y - SCOREBOARD.h / 2 - 40} width={SCOREBOARD.w + 80} height={SCOREBOARD.h + 80} rx={40} fill="#2a1a6a" opacity={0.78 * boardDark} />
        ) : undefined
      }
      children={<Actors list={cast} t={t} />}
      front={words}
      overlay={<ConfettiOverlay t={t} />}
    />
  );
};

export const S13_CUES: Cue[] = [
  c(T0 + 0.3, "footsteps", 2.2, 0.6),
  c(W(243, "arena"), "whoosh-soft", 1, 0.6),
  c(W(243, "Thousands"), "cheer", 2.5, 0.6),
  c(W(243, "watching"), "whoosh", 1, 0.5),
  c(W(243, "waving"), "cheer1", 2.5, 0.7),
  c(W(244, "scoreboard"), "tension-riser", 1.2, 0.4),
  c(W(244, "lit"), "click", 1, 0.8),
  c(W(244, "lit") + 0.1, v("heavenly-shimmer", 3), 2, 0.6),
  c(W(244, "Great"), "pop", 1, 0.6),
  c(W(244, "Challenge"), "cheer", 2.5, 0.8),
  c(ASK.start, "pop-small", 1, 0.6),
  c(W(246, "five"), "pop", 1, 0.7),
  c(HOME, "boing", 1, 0.6),
  c(SHOUT, "whoosh", 1, 0.6),
  c(SHOUT + 0.2, "pop", 1, 0.7),
  // the five challenges
  ...CH.flatMap((ch, i) => [
    c(ch.cardAt, "swipe", 1, 0.7),
    c(ch.cardAt + 0.15, "pop", 1, 0.7),
    ...[
      [c(ch.topic, "tap-run", 2.2, 0.5), c(ch.topic + 0.4, "scrub", 1.2, 0.5)],
      [c(ch.topic, "drip", 1, 0.8), c(ch.topic + 0.9, "drip1", 1, 0.8)],
      [c(ch.topic, "spray", 2.2, 0.45), c(ch.topic + 0.5, "clock-tick", 1.5, 0.6)],
      [c(ch.topic, "pour", 1.8, 0.6)],
      [c(ch.topic, "bubbles", 1.8, 0.6)],
    ][i],
    c(ch.answer.start, i % 2 ? "boing" : "pop-small", 1, 0.7),
    c(ch.ding, "ding", 1.5, 0.9),
    c(ch.ding + 0.1, "whoosh-soft", 1, 0.5),
    c(ch.ding + 0.1 + FLY, i % 2 ? "cheer1" : "cheer", 2, 0.55),
  ]),
  c(W(259, "shirt"), "pop-small", 1, 0.6),
  c(HMM.start, "crickets", 1.6, 0.5),
  c(THINK.start, "click", 1, 0.7),
  c(W(262, "full"), "bubbles", 1.5, 0.5),
  c(EXPLODED, "cheer1", 3, 0.9),
  c(EXPLODED + 0.05, "pop", 1, 0.6),
  c(YAY.start, "cheer", 3, 0.8),
  c(FLASHED, "jackpot", 2, 0.6),
  c(FIVE5, "ding", 1.5, 0.7),
  c(W(266, "amazing"), "tension-riser", 1.5, 0.35),
  c(FLOATED, v("heavenly-shimmer", 3), 2.5, 0.6),
  c(BECAME, "pop", 1, 0.6),
  c(BECAME + 0.3, "pop-small", 1, 0.6),
  c(SHINING, v("heavenly-shimmer", 3), 2.5, 0.6),
  c(JOINED, "whoosh", 1.2, 0.6),
  c(KEY_AT - 0.1, "ding", 1.5, 0.8),
  c(KEY_AT, v("heavenly-shimmer", 3), 2.5, 0.6),
  c(KEY_FLY[0], "whoosh-soft", 1, 0.6),
  c(KEY_FLY[1], "clink", 1, 0.7),
  c(W(267, "Waterfall"), "cheer", 2.5, 0.7),
];
