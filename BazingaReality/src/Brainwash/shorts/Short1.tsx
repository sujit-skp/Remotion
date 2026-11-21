// Short 1 v3 — "The switch" as ONE continuous scene (user, 2026-10-23: like Story 03 — everything lives in one set and the
// camera travels to wherever the story is; no cuts). Same ElevenLabs "Brian" voice as v2 (vo1.json).
// The set is built FOR the vertical frame (user: open on everything in one frame, then zoom in; a vertical switchboard that fits):
// a 1080×1920 cutaway lab — experimenter · teacher at a tall shock cabinet (30 switches in Milgram's 8 labelled groups) · the wall ·
// the learner's room. Camera keys [t, zoom, fx, fy] in world coordinates; world (fx, fy) lands at screen (CX, 960), clamped inside.
import React from "react";
import { SfxCue } from "../../ExtremeWealth/lib/sfx";
import { TITLE_FONT, popAt, ramp } from "../../ExtremeWealth/lib/theme";
import { CamKey, camAt } from "../../WhenYouDie/lib/camera";
import { Ethan, Experimenter, PAL, Wallace } from "../lib/cast";
import { Chair, O, SHOCK_LABELS } from "../lib/places";
import data from "./vo1.json";
import { CX, SH, SW, ShortShell, Stamp, Txt, Word, makeWords } from "./kit";

const W = makeWords((data as { words: Word[] }).words);
const T = {
  switches: W.at("thirty switches"),
  every: W.at("Every time the stranger"),
  wrong: W.at("wrong"),
  shock: W.at("he has to give him a shock"),
  stronger: W.at("a little stronger"),
  v300: W.at("At 300 volts"),
  pounds: W.at("pounds on the wall"),
  silent: W.at("Then he goes silent"),
  wants: W.at("The man wants to stop"),
  behind: W.at("behind him says"),
  please: W.at("please continue"),
  keeps: W.at("So he keeps going"),
  v450: W.at("all the way to 450"),
  actor: W.at("But the stranger was an actor"),
  real: W.at("The real experiment was him"),
};
export const S1_END = W.last + 1.2;

// ---------- the set (world 1080 × 1920) ----------
const FLOOR = 1500;
const K = 1.1; // people scale: everyone fits the opening wide shot inside the safe zone
const WALL = { x0: 630, x1: 650 };
const EXP_X = 150;
const TEACH_X = 410;
const LEARN_X = 800;
const CAB = { x0: 250, x1: 570, top: 740, faceBottom: 1180 };
const ROW0 = 812;
const ROW_H = 44;
const COLS = [410, 450, 490, 530];
const LAMP = { x: 860, y: 900 };
const RANGES = ["15–60", "75–120", "135–180", "195–240", "255–300", "315–360", "375–420", "435–450"];
const CABLE: readonly (readonly [number, number])[] = [
  [570, 1060],
  [640, 1060],
  [700, 1250],
  [770, 1340],
];
const HEAD = (x: number, sitting = false) => ({ x, y: FLOOR - 318 * K + (sitting ? 70 * K : 0), r: 54 * K });

const KEYS: readonly CamKey[] = [
  [0, 1, 500, 960], // the whole lab in one frame
  [1.1, 1, 500, 960],
  [2.4, 2.6, 410, 960], // in to the machine: thirty switches
  [2.8, 2.6, 410, 960],
  [T.wrong - 0.4, 2.2, LEARN_X, 1150], // across the wall to the stranger next door
  [T.shock - 0.9, 2.2, LEARN_X, 1150],
  [T.shock + 0.1, 3.0, 430, 845], // the first switches, one at a time
  [T.v300 - 0.4, 3.0, 430, 845],
  [T.v300 + 0.4, 1.6, 600, 1120], // both rooms and the wall between them
  [T.wants - 0.4, 1.6, 600, 1120],
  [T.wants + 0.4, 2.4, TEACH_X, 1120], // the man wants to stop…
  [T.behind - 0.2, 2.4, TEACH_X, 1120],
  [T.behind + 0.6, 2.0, 280, 1110], // …and who's been standing behind him all along (both in shot)
  [T.keeps - 0.2, 2.0, 280, 1110],
  [T.keeps + 0.5, 2.5, TEACH_X, 960], // the whole board, up to 450
  [T.actor - 0.5, 2.5, TEACH_X, 960],
  [T.actor + 0.3, 2.2, LEARN_X, 1150], // the stranger gets up and waves
  [T.real - 0.6, 2.2, LEARN_X, 1150],
  [T.real + 0.4, 1, 500, 960], // pull back to the whole lab: the light is on him
  [S1_END, 1.15, 450, 1050],
];
const cam = (now: number) => {
  const [, z0, fx0, fy0] = camAt(now, KEYS);
  const z = Math.max(1, z0);
  const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
  return { z, fx: clamp(fx0, CX / z, 1080 - (SW - CX) / z), fy: clamp(fy0, 960 / z, 1920 - 960 / z) };
};
const toScreen = (now: number, x: number, y: number) => {
  const c = cam(now);
  return { x: CX + (x - c.fx) * c.z, y: 960 + (y - c.fy) * c.z, z: c.z };
};
const pointOn = (pts: readonly (readonly [number, number])[], k: number) => {
  const segs = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = Math.max(0, Math.min(1, k)) * segs.reduce((a, b) => a + b, 0);
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i]) {
      const f = d / segs[i];
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f];
    }
    d -= segs[i];
  }
  return pts[pts.length - 1];
};

// the tall shock cabinet: 30 switches in Milgram's 8 labelled groups (4 per row, XXX = the last 2)
const Cabinet: React.FC<{ readonly on: number; readonly glow: number }> = ({ on, glow }) => (
  <g {...O}>
    <rect x={CAB.x0} y={CAB.faceBottom} width={CAB.x1 - CAB.x0} height={FLOOR - CAB.faceBottom} fill="#7a6a58" />
    <path d={`M ${CAB.x0 + 20} ${CAB.faceBottom + 110} L ${CAB.x1 - 20} ${CAB.faceBottom + 110} M ${CAB.x0 + 20} ${CAB.faceBottom + 220} L ${CAB.x1 - 20} ${CAB.faceBottom + 220}`} />
    <rect x={CAB.x0} y={CAB.top} width={CAB.x1 - CAB.x0} height={CAB.faceBottom - CAB.top} rx={14} fill="#9aa3ad" />
    <rect x={CAB.x0 + 12} y={CAB.top + 12} width={CAB.x1 - CAB.x0 - 24} height={48} rx={6} fill="#3d405b" />
    <Txt x={(CAB.x0 + CAB.x1) / 2} y={CAB.top + 45} t="SHOCK GENERATOR" size={24} c={PAL.paper} />
    {SHOCK_LABELS.map((label, r) => {
      const top = ROW0 + r * ROW_H;
      const n = r === 7 ? 2 : 4;
      return (
        <g key={label}>
          <rect x={CAB.x0 + 10} y={top + 3} width={CAB.x1 - CAB.x0 - 20} height={ROW_H - 6} rx={6} fill={r === 7 ? "#e8c4b4" : r === 6 ? "#efd9c9" : PAL.paper} strokeWidth={1.4} />
          <text x={CAB.x0 + 20} y={top + 21} fontFamily={TITLE_FONT} fontSize={12} fill={PAL.navy} stroke="none">
            {label}
          </text>
          <text x={CAB.x0 + 20} y={top + 36} fontFamily={TITLE_FONT} fontSize={11} fill="#64748b" stroke="none">
            {RANGES[r]} V
          </text>
          {COLS.slice(0, n).map((sx, c) => {
            const i = r * 4 + c;
            const down = i < on;
            return (
              <g key={sx}>
                <rect x={sx - 8} y={top + 7} width={16} height={30} rx={4} fill="#f3efe6" strokeWidth={1.4} />
                <path d={down ? `M ${sx} ${top + 22} L ${sx} ${top + 34}` : `M ${sx} ${top + 22} L ${sx} ${top + 10}`} strokeWidth={4} />
                <circle cx={sx} cy={down ? top + 34 : top + 10} r={5} fill={down ? PAL.orange : "#c9ccd3"} strokeWidth={1.2} />
              </g>
            );
          })}
        </g>
      );
    })}
    {glow > 0 && <rect x={CAB.x0} y={CAB.top} width={CAB.x1 - CAB.x0} height={CAB.faceBottom - CAB.top} rx={14} fill={PAL.orange} opacity={0.18 * glow} stroke="none" />}
  </g>
);

const HangingLamp: React.FC<{ readonly x: number; readonly lit: number }> = ({ x, lit }) => (
  <g {...O}>
    <path d={`M ${x} 0 L ${x} 470`} strokeWidth={3} />
    {lit > 0 && <path d={`M ${x - 50} 530 L ${x - 230} ${FLOOR} L ${x + 230} ${FLOOR} L ${x + 50} 530 Z`} fill="#fff6d8" opacity={0.18 * lit} stroke="none" />}
    <path d={`M ${x - 22} 470 L ${x + 22} 470 L ${x + 56} 530 L ${x - 56} 530 Z`} fill="#3d405b" />
    <circle cx={x} cy={536} r={12} fill={lit > 0 ? "#ffe9a0" : "#8a8a8a"} />
  </g>
);

// the red "wrong answer" lamp on the learner's wall
const WrongLamp: React.FC<{ readonly on: number }> = ({ on }) => (
  <g {...O}>
    <rect x={LAMP.x - 50} y={LAMP.y - 34} width={100} height={68} rx={10} fill="#3d405b" />
    <circle cx={LAMP.x} cy={LAMP.y} r={22} fill={on > 0 ? "#EF4444" : "#7a3a3a"} />
    {on > 0 && <circle cx={LAMP.x} cy={LAMP.y} r={22 + 26 * on} fill="#EF4444" opacity={0.3 * on} stroke="none" />}
    <path d={`M ${LAMP.x - 9} ${LAMP.y - 9} L ${LAMP.x + 9} ${LAMP.y + 9} M ${LAMP.x + 9} ${LAMP.y - 9} L ${LAMP.x - 9} ${LAMP.y + 9}`} stroke="#fff" strokeWidth={5} />
  </g>
);

// a chair drawn for K-scale people (places.Chair is sized for 1.5 on the 905 floor)
const KChair: React.FC<{ readonly x: number; readonly facing?: 1 | -1; readonly c?: string }> = ({ x, facing = 1, c }) => (
  <g transform={`translate(${x} ${FLOOR}) scale(${K / 1.5}) translate(${-x} -905)`}>
    <Chair x={x} facing={facing} c={c} />
  </g>
);

// speech bubble in screen space, its tail pointing at (tx, ty) — words appear in the scene, nobody mouth-talks
const Bubble: React.FC<{ readonly x: number; readonly y: number; readonly tx: number; readonly ty: number; readonly t: string; readonly s: number }> = ({ x, y, tx, ty, t, s }) =>
  s < 0.01 ? null : (
    <g transform={`translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`} opacity={Math.min(1, s * 1.5)}>
      <path d={`M ${x - 60} ${y + 50} L ${tx} ${ty} L ${x + 20} ${y + 50} Z`} fill="#fff" {...O} strokeWidth={4} />
      <rect x={x - 260} y={y - 70} width={520} height={130} rx={65} fill="#fff" {...O} strokeWidth={4} />
      <rect x={x - 70} y={y + 44} width={80} height={14} fill="#fff" stroke="none" />
      <Txt x={x} y={y + 18} t={t} size={54} hand c={PAL.navy} />
    </g>
  );

export const Short1: React.FC = () => (
  <ShortShell voice="audio/bw-short1.mp3" cues={S1_SFX}>
    {(now) => {
      const c = cam(now);
      // switches thrown: 1, 2, 3 on "shock … a little stronger …", 20 (= 300 V) while the camera crosses, then 20 → 30
      const on =
        now < T.shock ? 0 : now < T.stronger ? 1 : now < T.stronger + 0.6 ? 2 : now < T.v300 ? 3 : now < T.keeps + 0.2 ? 20 : Math.round(20 + 10 * ramp(now, T.keeps + 0.2, T.v450));
      const glow = now >= T.v450 ? 1 : 0;
      const pounding = now >= T.pounds - 0.2 && now < T.silent;
      const shake = pounding && Math.sin(now * 9) > 0.5 ? Math.sin(now * 40) * 5 : 0;
      const dark = now >= T.silent && now < T.actor ? 0.5 * ramp(now, T.silent, T.silent + 0.5) * (1 - ramp(now, T.actor - 0.2, T.actor + 0.2)) : 0;
      const teacherFace = now < T.shock ? "neutral" : now < T.v300 ? "worried" : now < T.silent ? "shock" : now >= T.real ? "shock" : "worried";
      const lamp = ramp(now, T.wrong, T.wrong + 0.15) * (1 - ramp(now, T.wrong + 0.9, T.wrong + 1.2));
      const sparkAt = [T.shock, T.stronger, T.stronger + 0.6, T.v300 + 0.1].find((t) => now >= t && now < t + 0.45);
      const spark = sparkAt === undefined ? null : pointOn(CABLE, (now - sparkAt) / 0.45);
      const eh = HEAD(EXP_X);
      const exp = toScreen(now, eh.x, eh.y);
      const th = HEAD(TEACH_X, true);
      const teach = toScreen(now, th.x, th.y);
      const spot = ramp(now, T.real, T.real + 0.6);
      return (
        <>
          <rect width={SW} height={SH} fill="#e8e1d2" stroke="none" />
          <g stroke="none" transform={`translate(${CX} 960) scale(${c.z}) translate(${-c.fx} ${-c.fy})`}>
            {/* rooms */}
            <rect x={0} y={0} width={WALL.x0} height={FLOOR} fill="#e8e1d2" />
            <rect x={WALL.x1} y={0} width={1080 - WALL.x1} height={FLOOR} fill="#d9e2ea" />
            <rect x={0} y={FLOOR} width={1080} height={1920 - FLOOR} fill="#8d8173" />
            <path d={`M 0 ${FLOOR} L 1080 ${FLOOR}`} {...O} />
            <HangingLamp x={300} lit={1} />
            <HangingLamp x={880} lit={now >= T.silent && now < T.actor ? 0 : 1} />
            <WrongLamp on={lamp} />
            {/* the teacher's side */}
            <Cabinet on={on} glow={glow} />
            <Experimenter x={EXP_X} y={FLOOR} scale={K} expression="neutral" leftArm={15} rightArm={now >= T.please && now < T.keeps ? 40 : 15} />
            <KChair x={TEACH_X} />
            <Ethan x={TEACH_X} y={FLOOR} scale={K} era="teacher" sitting expression={teacherFace} sweat={now >= T.v300 ? 2 : 0} />
            {/* the wall between the rooms (it shakes when he pounds on it) and the cable through it */}
            <g transform={`translate(${shake} 0)`}>
              <rect x={WALL.x0} y={0} width={WALL.x1 - WALL.x0} height={FLOOR} fill="#c9bfae" {...O} />
            </g>
            <path d={`M ${CABLE.map((p) => p.join(" ")).join(" L ")}`} {...O} strokeWidth={5} stroke="#3d405b" fill="none" />
            {spark && (
              <>
                <circle cx={spark[0]} cy={spark[1]} r={22} fill="#ffe14d" opacity={0.35} stroke="none" />
                <circle cx={spark[0]} cy={spark[1]} r={9} fill="#fff6b0" stroke="none" />
              </>
            )}
            {/* the learner's side */}
            {now >= T.actor ? (
              <>
                <KChair x={LEARN_X} c="#5c4a38" />
                <Wallace x={LEARN_X} y={FLOOR} scale={K} expression="happy" leftArm={20} rightArm={140 + 15 * Math.sin(now * 8)} />
              </>
            ) : (
              <>
                <KChair x={LEARN_X} c="#5c4a38" />
                <Wallace x={LEARN_X} y={FLOOR} scale={K} sitting expression={pounding ? "angry" : now >= T.wrong ? "worried" : "neutral"} leftArm={pounding ? 150 : 20} />
              </>
            )}
            {dark > 0 && <rect x={WALL.x1} y={0} width={1080 - WALL.x1} height={1920} fill="#0F172A" opacity={dark} stroke="none" />}
          </g>

          {/* the twist: a spotlight on the man at the machine */}
          {spot > 0 && (
            <>
              <defs>
                <radialGradient id="s1spot" cx={teach.x} cy={teach.y + 70 * teach.z} r={200 + 130 * teach.z} gradientUnits="userSpaceOnUse">
                  <stop offset="45%" stopColor="#0F172A" stopOpacity={0} />
                  <stop offset="100%" stopColor="#0F172A" stopOpacity={0.8} />
                </radialGradient>
              </defs>
              <rect width={SW} height={SH} fill="url(#s1spot)" opacity={spot} stroke="none" />
            </>
          )}

          {/* key words, top band */}
          {now < T.switches - 0.2 && <Stamp y={230} t="YALE, 1961" s={popAt(now, 0.2)} size={84} color={PAL.blue} />}
          {now >= T.switches && now < T.every + 0.6 && <Stamp y={230} t="30 SWITCHES" s={popAt(now, T.switches)} size={90} color={PAL.blue} />}
          {now >= T.shock && now < T.v300 - 0.3 && (
            <Stamp y={230} t={now >= T.stronger + 0.6 ? "45 V" : now >= T.stronger ? "30 V" : "15 V"} s={1} size={120} color={PAL.blue} />
          )}
          {now >= T.v300 && now < T.silent && <Stamp x={600} y={230} t="300 V" s={popAt(now, T.v300 + 0.3)} size={130} />}
          {now >= T.silent && now < T.wants && <Stamp x={600} y={230} t="SILENCE" s={popAt(now, T.silent + 0.2)} size={110} color="#64748b" />}
          {now >= T.please && now < T.keeps + 0.2 && (
            <Bubble x={Math.max(330, exp.x + 150)} y={exp.y - eh.r * exp.z - 200} tx={exp.x + 30} ty={exp.y - eh.r * exp.z - 15} t="Please continue." s={popAt(now, T.please)} />
          )}
          {now >= T.v450 && now < T.actor - 0.3 && <Stamp y={230} t="450 V" s={popAt(now, T.v450)} size={150} />}
          {now >= T.actor && now < T.real && <Stamp x={560} y={200} t="AN ACTOR" s={popAt(now, T.actor + 0.5)} size={110} rot={6} />}
          {now >= T.real && <Stamp y={230} t="THE TEST WAS HIM" s={popAt(now, T.real + 0.5)} size={84} color={PAL.blue} rot={-4} />}
        </>
      );
    }}
  </ShortShell>
);

export const S1_SFX: SfxCue[] = [
  { at: 0.05, name: "heartbeat", gain: 0.5 },
  { at: 0.2, name: "pop" },
  { at: 1.2, name: "whoosh-soft" },
  { at: T.switches, name: "click" },
  { at: T.every + 0.2, name: "whoosh-soft" },
  { at: T.wrong, name: "buzzer-wrong", gain: 0.5 },
  { at: T.shock - 0.8, name: "whoosh" },
  { at: T.shock, name: "neuron-zap", gain: 0.6, len: 0.6 },
  { at: T.stronger, name: "click" },
  { at: T.stronger + 0.6, name: "click" },
  { at: T.v300 - 0.3, name: "whoosh-soft" },
  { at: T.pounds, name: "thud-synth" },
  { at: T.silent, name: "power-down" },
  { at: T.wants - 0.2, name: "whoosh-soft" },
  { at: T.please, name: "pop" },
  { at: T.keeps, name: "whoosh" },
  { at: T.v450, name: "boom", gain: 0.6 },
  { at: T.actor - 0.4, name: "whoosh" },
  { at: T.actor + 0.5, name: "sparkle-twinkle" },
  { at: T.real - 0.5, name: "whoosh-soft" },
  { at: T.real, name: "slam", gain: 0.6 },
];
