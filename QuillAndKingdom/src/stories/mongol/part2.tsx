// 06 Mongol Empire — PART 2 (129 s → "When Temujin was about thirteen"): the Secret History, the birth, the name,
// Borte, the poisoning, the abandonment, the river valleys.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cyl, V3 } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, Snowfall, orbit } from "../../kit3d/stage";
import { HORSES } from "../../kit3d/horse";
import { ShotDef, Vo, animal, baby, corpse, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { CAST, herder, sibling } from "./cast";
import { GerInside, Hospital, OxCart, RiverValley, Steppe, STEPPE_FIRE, Study } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ramp = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));

// ---------- overlays ----------
const BookCover: React.FC<{ k: number }> = ({ k }) => (
  <g transform={`translate(960 560) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 4)}>
    <rect x={-300} y={-380} width={600} height={760} rx={18} fill="#7a2f28" />
    <rect x={-270} y={-350} width={540} height={700} rx={10} fill="none" stroke="#f2c14e" strokeWidth={10} />
    <path d="M -120 -250 Q 0 -310 120 -250 M -160 250 Q 0 310 160 250" stroke="#f2c14e" strokeWidth={8} fill="none" />
    <text x={0} y={-90} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#f7e8c6">
      THE SECRET
    </text>
    <text x={0} y={0} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#f7e8c6">
      HISTORY OF
    </text>
    <text x={0} y={90} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={64} fill="#f7e8c6">
      THE MONGOLS
    </text>
  </g>
);

// Mongolian speech -> a page of brush strokes (stylised, not real characters)
const Brushwork: React.FC<{ k: number }> = ({ k }) => {
  const n = Math.floor(clamp01(k * 1.4) * 24);
  return (
    <g>
      <g transform="translate(330 360)">
        <path d="M -230 -110 Q -240 -190 0 -190 Q 240 -190 230 -110 Q 220 -40 0 -40 Q -60 -40 -110 -50 L -170 10 L -150 -60 Q -230 -70 -230 -110 Z" fill="#fff" stroke="#2b211b" strokeWidth={5} />
        <text x={0} y={-100} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#2b211b">
          “mongqol-un…”
        </text>
      </g>
      <path d="M 600 330 L 860 400" stroke="#fff" strokeWidth={10} strokeLinecap="round" style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.5))" }} />
      <path d="M 860 400 l -34 -2 m 34 2 l -22 26" stroke="#fff" strokeWidth={10} strokeLinecap="round" />
      <g transform="translate(1180 520)">
        <rect x={-260} y={-330} width={520} height={660} fill="#f7eed8" stroke="#c9a27a" strokeWidth={6} />
        {Array.from({ length: n }).map((_, i) => {
          const col = i % 4;
          const row = Math.floor(i / 4);
          const x = 170 - col * 115;
          const y = -260 + row * 100;
          const v = (i * 37) % 5;
          return (
            <g key={i} transform={`translate(${x} ${y})`} stroke="#1f1a17" strokeWidth={9} strokeLinecap="round" fill="none">
              <path d={`M -26 ${-20 + v} H 26`} />
              <path d={`M ${-6 + v} -34 V 30`} />
              <path d={`M -24 ${12 - v} Q 0 ${4 + v} 26 ${20 - v}`} />
              {v > 2 && <path d="M 14 -30 l 10 10" />}
            </g>
          );
        })}
      </g>
    </g>
  );
};

// Close-up of the newborn's fist: closed, then opening on a dark clot
const Fist: React.FC<{ open: number; bone?: number }> = ({ open, bone = 0 }) => {
  const skin = "#e8b890";
  const line = "#c98f6a";
  const f = clamp01(open);
  return (
    <g transform="translate(900 560) scale(1.5)">
      <ellipse cx={0} cy={250} rx={260} ry={110} fill="#f2c14e" />
      <path d="M -90 250 Q -110 150 -70 110 L 70 110 Q 110 150 90 250 Z" fill={skin} />
      {/* closed fist */}
      <g opacity={1 - f}>
        <rect x={-120} y={-40} width={240} height={170} rx={70} fill={skin} />
        {[-82, -28, 26, 80].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy={-30} rx={30} ry={34} fill={skin} />
            <path d={`M ${x - 18} -30 q 18 14 36 0`} stroke={line} strokeWidth={6} fill="none" />
          </g>
        ))}
        <path d="M -126 40 Q -150 -10 -96 -14 Q -40 -10 -10 40 Q -30 70 -80 66 Q -120 64 -126 40 Z" fill={skin} stroke={line} strokeWidth={5} />
      </g>
      {/* open palm with the clot */}
      <g opacity={f}>
        <rect x={-110} y={-10} width={220} height={150} rx={60} fill={skin} />
        {[-80, -28, 24, 76].map((x, i) => (
          <rect key={x} x={x - 22} y={-150 + Math.abs(i - 1.5) * 18} width={44} height={170} rx={22} fill={skin} transform={`rotate(${(i - 1.5) * 6} ${x} 0)`} />
        ))}
        <rect x={-210} y={0} width={44} height={130} rx={22} fill={skin} transform="rotate(-48 -150 60)" />
        <ellipse cx={0} cy={60} rx={56} ry={40} fill="#5a1414" />
        <ellipse cx={-14} cy={48} rx={16} ry={9} fill="#8a2a24" />
      </g>
      {bone > 0 && (
        <g transform={`translate(330 40) scale(${bone})`}>
          <path d="M -60 -40 Q -80 0 -60 40 Q 0 70 60 40 Q 80 0 60 -40 Q 0 -70 -60 -40 Z" fill="#efe6d2" stroke="#b9a784" strokeWidth={6} />
          <path d="M -30 -10 Q 0 10 30 -10" stroke="#b9a784" strokeWidth={6} fill="none" />
        </g>
      )}
    </g>
  );
};

const Poison: React.FC<{ k: number }> = ({ k }) => (
  <g transform="translate(980 640)">
    <path d="M -240 -40 Q -230 150 0 160 Q 230 150 240 -40 Z" fill="#8a5a33" />
    <ellipse cx={0} cy={-40} rx={240} ry={56} fill="#6b4429" />
    <ellipse cx={0} cy={-36} rx={210} ry={44} fill="#f4efe3" />
    {k > 0.45 && <ellipse cx={20} cy={-36} rx={130 * clamp01((k - 0.45) * 3)} ry={28 * clamp01((k - 0.45) * 3)} fill="#7fd04a" opacity={0.85} />}
    <g transform={`translate(${60} ${-380 + 60 * clamp01(k * 2)}) rotate(28)`}>
      <rect x={-34} y={-120} width={68} height={130} rx={14} fill="#3fae5a" opacity={0.9} />
      <rect x={-18} y={-150} width={36} height={34} rx={6} fill="#6b4429" />
    </g>
    {[0, 1, 2].map((i) => {
      const t = clamp01(k * 2.4 - 0.5 - i * 0.2);
      return t > 0 && t < 1 ? <path key={i} d="M 0 -14 Q 12 6 0 14 Q -12 6 0 -14 Z" fill="#7fd04a" transform={`translate(${30} ${-260 + t * 220})`} /> : null;
    })}
  </g>
);

const ThoughtBubble: React.FC<{ k: number; t: number }> = ({ k, t }) => {
  const s = clamp01(k * 3);
  return (
    <g transform={`translate(1430 330) scale(${s})`}>
      <circle cx={-300} cy={250} r={20} fill="#fff" />
      <circle cx={-250} cy={190} r={32} fill="#fff" />
      <ellipse cx={0} cy={0} rx={330} ry={210} fill="#fff" stroke="#2b211b" strokeWidth={5} />
      <rect x={-260} y={40} width={520} height={90} fill="#8a96a4" />
      {[-180, -60, 60, 180].map((x) => (
        <rect key={x} x={x - 4} y={84} width={50} height={8} fill="#f4efe3" />
      ))}
      <g transform="translate(110 30)">
        <rect x={-110} y={-70} width={220} height={60} rx={20} fill="#e0453a" />
        <rect x={-70} y={-110} width={130} height={50} rx={14} fill="#c8302c" />
        <circle cx={-60} cy={-6} r={22} fill="#2b2b2b" />
        <circle cx={60} cy={-6} r={22} fill="#2b2b2b" />
      </g>
      <g transform="translate(-130 40) rotate(-85)">
        <rect x={-18} y={-120} width={36} height={100} rx={14} fill="#3f6fb0" />
        <circle cx={0} cy={-142} r={30} fill="#e0b088" />
        <path d="M -12 -150 l 8 8 m 0 -8 l -8 8 M 6 -150 l 8 8 m 0 -8 l -8 8" stroke="#2b211b" strokeWidth={4} />
      </g>
      {[0, 1, 2].map((i) => {
        const a = t * 3 + (i * Math.PI * 2) / 3;
        return <path key={i} d="M 0 -12 L 4 -4 L 12 -4 L 6 2 L 8 11 L 0 6 L -8 11 L -6 2 L -12 -4 L -4 -4 Z" fill="#f2c14e" transform={`translate(${-190 + Math.cos(a) * 50} ${-30 + Math.sin(a) * 18})`} />;
      })}
      <text x={0} y={-120} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#2b211b">
        the parking lot
      </text>
    </g>
  );
};

// a round straw archery target (3D) for young Temujin
const Target: React.FC<{ p: V3 }> = ({ p }) => (
  <group position={p}>
    <Cyl p={[0, 1.0, 0]} rt={0.55} rb={0.55} h={0.2} seg={14} c="#e8d29c" r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 1.0, 0.12]} rt={0.36} rb={0.36} h={0.06} seg={14} c="#c8302c" r={[Math.PI / 2, 0, 0]} />
    <Cyl p={[0, 1.0, 0.17]} rt={0.14} rb={0.14} h={0.06} seg={10} c="#f4efe3" r={[Math.PI / 2, 0, 0]} />
    <Box p={[-0.35, 0.4, -0.2]} s={[0.08, 0.9, 0.08]} c="#6b4429" r={[0.3, 0, 0.2]} />
    <Box p={[0.35, 0.4, -0.2]} s={[0.08, 0.9, 0.08]} c="#6b4429" r={[0.3, 0, -0.2]} />
  </group>
);

const KIDS: [number, number][] = [
  // [sibling index, height] — Begter, Temujin (CAST), Belgutei, Qasar, Qachi'un, Temuge, Temulun
  [0, 1.4], [-1, 1.25], [1, 1.2], [2, 1.1], [3, 0.95], [5, 0.85], [4, 0.72],
];
const kidLook = (i: number) => (i < 0 ? CAST.temujinTeen : sibling(i));
const sick = { ...CAST.yesugei, skin: "#b8b88a" };

const gerSet = () => <GerInside />;
const gerLight = (c: { t: number }) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />;

export const SHOTS_P2: ShotDef[] = [
  // "Almost everything we know about the boy who ended that chaos comes from a single book ..."
  {
    at: "Almost everything we know",
    set: gerSet,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.6, 1.6, 4.1], target: [0, 1.1, 0.4], fov: 42 }, { pos: [0.4, 1.5, 3.5], target: [0, 1.1, 0.4], fov: 42 }],
    lights: gerLight,
    actors: (c) => [
      toon(CAST.storyteller, 0.2, 0.3, { mood: "happy", mouth: "smile", lProp: "book", lArm: A([40, 100]), rArm: A([70, 60]), look: [-0.3, 0.2] }, { frame: c.frame, seed: 60 }),
      toon(sibling(1), -1.2, 1.3, { mood: "surprised", mouth: "o", look: [0.6, -0.3] }, { h: 1.1, frame: c.frame, seed: 61 }),
      toon(sibling(3), 1.3, 1.4, { mood: "happy", mouth: "smile", look: [-0.6, -0.3] }, { h: 0.95, frame: c.frame, seed: 62 }),
    ],
  },
  {
    at: "The Secret History",
    set: gerSet,
    sky: "interior",
    range: "none",
    blur: 8,
    cam: [{ pos: [0.3, 1.5, 3.2], target: [0, 1.2, 0.4], fov: 40 }, { pos: [0.3, 1.5, 3.0], target: [0, 1.2, 0.4], fov: 40 }],
    lights: gerLight,
    over: (c) => <BookCover k={c.lt} />,
  },
  {
    at: "Written by Mongols",
    set: gerSet,
    sky: "interior",
    range: "none",
    cam: [{ pos: [-0.6, 1.7, 4.2], target: [0, 1.0, 0.2], fov: 44 }, { pos: [-0.4, 1.6, 3.7], target: [0, 1.0, 0.2], fov: 44 }],
    lights: gerLight,
    actors: (c) => [
      toon(CAST.storyteller, 0.2, -0.2, { mood: "happy", mouth: "open", lProp: "book", lArm: A([40, 100]), rArm: A([110, 40]) }, { frame: c.frame, seed: 60 }),
      toon(herder(0), -1.6, 0.5, { mood: "happy", mouth: "grin", look: [0.7, 0] }, { frame: c.frame, seed: 63 }),
      toon(herder(3), 1.9, 0.5, { mood: "surprised", mouth: "o", look: [-0.7, 0] }, { frame: c.frame, seed: 64, flip: true }),
      toon(herder(5, { hairStyle: "long", hat: "wrap", hatColor: "#e8a23a", moustache: undefined, beard: undefined, cheeks: true }), -0.9, -1.0, { mood: "happy", mouth: "smile", look: [0.4, -0.3] }, { frame: c.frame, seed: 65 }),
    ],
    labels: () => [L("written by mongols, for mongols", cue("Written by Mongols") + 0.2, 90, 170, { size: 62 })],
  },
  {
    at: "it vanished for",
    set: () => <Study dusty />,
    sky: "interior",
    range: "none",
    tint: "#b8c2dc",
    cam: [orbit([3.8, 0.7, -3.4], 4.2, -25, 14, 40), orbit([3.8, 0.7, -3.4], 3.4, -20, 12, 40)],
    over: (c) => (
      <g opacity={0.8}>
        <path d="M 1500 0 Q 1600 120 1920 160 M 1560 0 Q 1680 90 1920 100 M 1700 0 L 1920 230 M 1620 40 Q 1760 120 1880 0" stroke="#e8ecf2" strokeWidth={3} fill="none" />
        {Array.from({ length: 24 }).map((_, i) => (
          <circle key={i} cx={(i * 211 + c.t * 12) % 1920} cy={(i * 97 + Math.sin(c.t + i) * 30) % 1080} r={3} fill="#f4efe3" opacity={0.6} />
        ))}
      </g>
    ),
    labels: (c) => [L("vanished for centuries", c.start + 0.3, 90, 170, { size: 72 })],
  },
  {
    at: "and only survived",
    set: () => <Study />,
    sky: "interior",
    range: "none",
    cam: [orbit([0.6, 1.1, -1.2], 5.2, 12, 10, 40), orbit([0.6, 1.1, -1.2], 4.5, 8, 9, 40)],
    lights: () => <pointLight position={[1.8, 2.6, -2.6]} color="#ffb070" intensity={8} distance={8} />,
    actors: (c) => [toon(CAST.scribe, 1.75, -0.9, { mood: "neutral", mouth: "flat", lArm: A([55, 40 + Math.sin(c.t * 8) * 10]), look: [-0.7, 0.6] }, { frame: c.frame, seed: 66 })],
    labels: () => [L("chinese scribes", cue("Chinese scribes"), 90, 170, { size: 72 })],
  },
  {
    at: "transcribed Mongolian",
    set: () => <Study />,
    sky: "interior",
    range: "none",
    blur: 9,
    cam: [orbit([0, 0.9, -1.2], 2.6, 0, 40, 40), orbit([0, 0.9, -1.2], 2.4, 0, 40, 40)],
    over: (c) => <Brushwork k={c.lt / 2.5} />,
  },
  // "According to that book, when a minor clan chief named Yesugei returned from a raid in 1162 ..."
  {
    at: "According to that book",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([2, 1.3, 4], 14, 30, 6, 38), orbit([2, 1.3, 4], 12, 24, 6, 38)],
    actors: (c) => {
      const x = 9 - Math.min(1, c.lt / 4) * 6;
      return [
        horse(HORSES.dun, x, 5, { gait: "walk", phase: c.t * 6, flip: true, frame: c.frame, rider: { l: CAST.yesugei, a: { mood: "happy", mouth: "grin", rProp: "spear", rArm: A([20, 40]) } } }),
        toon(CAST.tatarChief, x - 2.2, 5.6, { walk: c.t * 6, tied: true, mood: "angry", mouth: "grit", lArm: A([4, 0]), rArm: A([4, 0]), look: [0.6, 0] }, { frame: c.frame, seed: 67, flip: true }),
        horse(HORSES.black, x + 2.6, 3.8, { gait: "walk", phase: c.t * 6 + 1, flip: true, frame: c.frame }),
        fire(STEPPE_FIRE, c.t, 1),
      ];
    },
    labels: () => [L("yesugei", cue("named Yesugei"), 1180, 260, { to: [5.8, 2.9, 5], from: [1260, 290] }), L("1162", cue("from a raid") + 0.6, 90, 170, { size: 110 })],
  },
  {
    at: "his wife Hoelun",
    set: gerSet,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.2, 1.55, 3.9], target: [0, 1.15, 0.3], fov: 40 }, { pos: [0.15, 1.45, 3.2], target: [0.05, 1.12, 0.6], fov: 40 }],
    lights: gerLight,
    actors: (c) => [
      toon(CAST.hoelun, 0, 0.6, { mood: "happy", mouth: "smile", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.2, 0.6], tilt: 4 }, { frame: c.frame, seed: 40 }),
      baby(0.12, 0.5, 0.8, { skin: "#e0b088", wrap: "#f2c14e", fist: true, frame: c.frame, scale: 0.78 }),
    ],
    labels: () => [L("hoelun", cue("Hoelun") + 0.1, 1240, 300, { to: [0.35, 1.7, 0.6], from: [1310, 330] })],
  },
  {
    at: "The baby's tiny",
    set: gerSet,
    sky: "interior",
    range: "none",
    blur: 10,
    cam: [{ pos: [0, 1.3, 2.4], target: [0, 1.0, 0], fov: 40 }, { pos: [0, 1.3, 2.2], target: [0, 1.0, 0], fov: 40 }],
    lights: gerLight,
    over: () => <Fist open={0} />,
  },
  {
    at: "When they pried",
    set: gerSet,
    sky: "interior",
    range: "none",
    blur: 10,
    cam: [{ pos: [0, 1.3, 2.2], target: [0, 1.0, 0], fov: 40 }, { pos: [0, 1.3, 2.0], target: [0, 1.0, 0], fov: 40 }],
    lights: gerLight,
    over: (c) => <Fist open={ramp(c.t, cue("fingers open"), cue("fingers open") + 1.0)} bone={ramp(c.t, cue("knucklebone") - 0.2, cue("knucklebone") + 0.3)} />,
    labels: () => [L("a clot of blood", cue("dark clot"), 120, 220, { size: 72 }), L("knucklebone", cue("knucklebone"), 1240, 330, { size: 60 })],
  },
  {
    at: "On the steppe that",
    set: gerSet,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0, 1.5, 3.8], target: [0, 1.2, 0.4], fov: 42 }, { pos: [0, 1.45, 2.9], target: [0, 1.25, 0.4], fov: 42 }],
    lights: gerLight,
    actors: (c) => [
      toon(CAST.hoelun, -0.7, 0.6, { mood: "worried", mouth: "o", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.3, 0.5] }, { frame: c.frame, seed: 40 }),
      baby(-0.58, 0.5, 0.8, { skin: "#e0b088", wrap: "#f2c14e", fist: true, frame: c.frame, scale: 0.78 }),
      toon(CAST.yesugei, 0.9, 0.5, { mood: c.t > cue("born for") ? "smug" : "surprised", mouth: c.t > cue("born for") ? "smirk" : "o", look: [-0.6, 0.4] }, { frame: c.frame, seed: 41, flip: true }),
    ],
    tint: undefined,
  },
  // "Yesugei named him Temujin — ... after a rival Tatar chieftain he had just captured in battle."
  {
    at: "Yesugei named him",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 1.7, 4], 4.6, 0, 2, 38), orbit([0, 1.8, 4], 4.0, 0, 1, 38)],
    actors: (c) => [
      toon(CAST.yesugei, 0, 4, { mood: "happy", mouth: "grin", lArm: A([165, 10]), rArm: A([165, 10]), look: [0, -0.8] }, { frame: c.frame, seed: 41 }),
      baby(0.2, 2.1, 4.02, { skin: "#e0b088", wrap: "#f2c14e", frame: c.frame, scale: 0.95 }),
    ],
    labels: () => [L("temujin", cue("named him") + 0.4, 1240, 260, { size: 90 })],
  },
  {
    at: "literally naming",
    set: () => <Steppe />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([4.5, 1.3, 4.5], 6, -10, 3, 38), orbit([4.5, 1.3, 4.5], 5.2, -6, 3, 38)],
    actors: (c) => [toon(CAST.tatarChief, 4.3, 4.6, { tied: true, mood: "angry", mouth: "grit", lArm: A([4, 0]), rArm: A([4, 0]), look: [-0.4, 0] }, { frame: c.frame, seed: 67 })],
    labels: () => [L("temujin the tatar", cue("rival Tatar"), 90, 200, { size: 72 }), L("(captured)", cue("captured in"), 90, 290, { size: 56 })],
  },
  {
    at: "Imagine looking down",
    set: () => <Hospital />,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.6, 1.6, 3.6], target: [-0.4, 1.1, -1.8], fov: 42 }, { pos: [0.5, 1.55, 3.0], target: [-0.3, 1.1, -1.6], fov: 42 }],
    lights: () => <ambientLight intensity={0.5} />,
    actors: (c) => [
      toon(CAST.modernMom, -1.3, -2.1, { mood: "happy", mouth: "smile", look: [0.6, 0], seated: true }, { y: 0.62, frame: c.frame, seed: 70 }),
      toon(CAST.modernDad, 0.9, -1.2, { mood: "happy", mouth: "grin", lArm: A([30, 105]), rArm: A([30, 105]), look: [0, 0.6] }, { frame: c.frame, seed: 71 }),
      baby(1.02, 0.5, -1.0, { skin: "#e8bf98", wrap: "#8fc6ef", frame: c.frame, scale: 0.78 }),
    ],
  },
  {
    at: "and naming him",
    set: () => <Hospital />,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.9, 1.5, 2.6], target: [0.6, 1.3, -1.2], fov: 40 }, { pos: [0.9, 1.5, 2.3], target: [0.6, 1.3, -1.2], fov: 40 }],
    lights: () => <ambientLight intensity={0.5} />,
    actors: (c) => [
      toon(CAST.modernDad, 0.2, -1.2, { mood: "smug", mouth: "smirk", lArm: A([30, 105]), rArm: A([30, 105]), look: [0.8, -0.4] }, { frame: c.frame, seed: 71 }),
      baby(0.32, 0.5, -1.0, { skin: "#e8bf98", wrap: "#8fc6ef", frame: c.frame, scale: 0.78 }),
    ],
    over: (c) => <ThoughtBubble k={c.lt} t={c.t} />,
  },
  // "For nine years, Temujin lived like any minor chief's son."
  {
    at: "For nine years",
    set: () => (
      <group>
        <Steppe />
        <Target p={[6.5, 0, 2]} />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [orbit([4.2, 1.0, 4.2], 5.6, 15, 4, 38), orbit([4.2, 1.0, 4.2], 5.0, 10, 4, 38)],
    actors: (c) => [toon(CAST.temujin9, 2.4, 4.8, { mood: "angry", mouth: "flat", rProp: "bow", rArm: A([85, 0]), lArm: A([80, 70]), look: [0.8, 0] }, { h: 1.25, frame: c.frame, seed: 72 })],
    labels: () => [L("age 9", cue("nine years") + 0.1, 90, 170, { size: 100 })],
  },
  {
    at: "Then his father rode",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-4 + c.lt * 4.5, 2.0, 12], target: [-4 + c.lt * 4.5, 1.2, 0], fov: 40 }),
    actors: (c) => {
      const x = -3 + c.lt * 4.5;
      return [
        horse(HORSES.dun, x, 2, { gait: "walk", phase: c.t * 7, frame: c.frame, rider: { l: CAST.yesugei, a: { mood: "happy", mouth: "smile" } } }),
        horse(HORSES.white, x - 2.6, 3.4, { gait: "walk", phase: c.t * 7 + 1, frame: c.frame, scale: 0.85, rider: { l: CAST.temujin9, a: { mood: "happy", mouth: "grin" } } }),
      ];
    },
    labels: () => [L("east →", cue("rode him east") + 0.3, 1440, 170, { size: 90 })],
  },
  {
    at: "a sharp clever girl",
    set: () => <Steppe banners="#f4efe3" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.4, 1.1, 4], 6.5, 0, 4, 38), orbit([0.4, 1.1, 4], 5.6, 0, 4, 38)],
    actors: (c) => [
      toon(CAST.borte, -0.4, 4, { mood: "smug", mouth: "smile", lArm: A([30, 120]), look: [0.4, 0] }, { h: 1.2, frame: c.frame, seed: 73 }),
      toon(CAST.deiSechen, 1.4, 3.6, { mood: "happy", mouth: "smile", rArm: A([40, 100]), look: [-0.5, 0] }, { frame: c.frame, seed: 74, flip: true }),
    ],
    labels: () => [L("borte", cue("named Borte"), 300, 260, { to: [-0.4, 1.6, 4], from: [380, 290], size: 80 }), L("allied tribe", cue("allied tribe"), 1240, 900, { size: 60 })],
  },
  {
    at: "The deal was struck",
    set: () => <Steppe banners="#f4efe3" />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.4, 1.1, 4], 8, 10, 4, 38), orbit([0.4, 1.1, 4], 7, 6, 4, 38)],
    actors: (c) => [
      toon(CAST.yesugei, -0.6, 4, { mood: "happy", mouth: "grin", rArm: A([80, 10]), look: [0.6, 0] }, { frame: c.frame, seed: 41 }),
      toon(CAST.deiSechen, 1.5, 4, { mood: "happy", mouth: "grin", rArm: A([80, 10]), look: [-0.6, 0] }, { frame: c.frame, seed: 74, flip: true }),
      toon(CAST.temujin9, -2.0, 4.8, { mood: "worried", mouth: "flat", look: [1, 0] }, { h: 1.25, frame: c.frame, seed: 72 }),
      toon(CAST.borte, 2.9, 4.8, { mood: "happy", mouth: "smile", look: [-1, 0] }, { h: 1.2, frame: c.frame, seed: 73, flip: true }),
    ],
  },
  {
    at: "and Yesugei rode home",
    set: () => <Steppe banners="#f4efe3" />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([2, 1.2, 4.5], 11, 15, 5, 38), orbit([2, 1.2, 4.5], 10, 10, 5, 38)],
    actors: (c) => [
      horse(HORSES.dun, 3 + c.lt * 1.6, 3.6 - c.lt * 0.8, { gait: "walk", phase: c.t * 6, frame: c.frame, rider: { l: CAST.yesugei, a: { mood: "happy", mouth: "smile", lArm: A([150 + Math.sin(c.t * 6) * 15, 20]) } } }),
      toon(CAST.temujin9, -0.5, 5, { mood: "sad", mouth: "frown", lArm: A([150 + Math.sin(c.t * 7) * 18, 20]), look: [0.8, 0] }, { h: 1.25, frame: c.frame, seed: 72 }),
    ],
  },
  // "On the way back, hungry and tired, Yesugei spotted a campfire."
  {
    at: "On the way back",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: (c) => ({ pos: [-3 + c.lt * 1.2, 1.9, 11], target: [-1 + c.lt * 1.2, 1.2, 0], fov: 40 }),
    actors: (c) => [
      horse(HORSES.dun, -2 + c.lt * 1.2, 3, { gait: "walk", phase: c.t * 4, frame: c.frame, headDown: 20, rider: { l: CAST.yesugei, a: { mood: "sad", mouth: "frown", look: [0.6, -0.2] } } }),
      fire([14, 0, -12], c.t, 1.6, 2),
      smoke([14, 1, -12], c.t, 2, 1.6),
    ],
    labels: (c) => [L("a campfire", cue("spotted a campfire"), 1260, 300, { to: [14, 1.2, -12], from: [1340, 330] })],
  },
  {
    at: "Steppe hospitality law",
    set: () => <Steppe banners="#c8302c" />,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    cam: [orbit([0.6, 1.2, 2.6], 9, 15, 6, 40), orbit([0.6, 1.2, 2.6], 8, 10, 6, 40)],
    lights: () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={9} />,
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 1.1),
      toon(CAST.tatar, 2.0, 2.4, { mood: "happy", mouth: "grin", rProp: "cup", rArm: A([70, 60]), look: [-0.6, 0] }, { frame: c.frame, seed: 75, flip: true }),
      toon(CAST.yesugei, -1.6, 2.8, { mood: "happy", mouth: "smile", look: [0.6, 0] }, { frame: c.frame, seed: 41 }),
    ],
    labels: () => [L("steppe law: always feed a traveler", cue("Steppe hospitality") + 0.2, 90, 170, { size: 60 })],
  },
  {
    at: "The problem was",
    set: () => <Steppe banners="#c8302c" />,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    cam: [orbit([0, 1.4, 1], 14, -10, 9, 40), orbit([0, 1.4, 1], 12, -6, 8, 40)],
    lights: () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={9} />,
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 1.1),
      ...[0, 1, 2, 3].map((i) => toon(i === 1 ? CAST.tatarChief : CAST.tatar, -3 + i * 2, 3.8 + (i % 2) * 0.6, { mood: "sly", mouth: "smirk", rProp: i === 2 ? "spear" : null, rArm: i === 2 ? A([12, 40]) : undefined }, { frame: c.frame, seed: 76 + i })),
    ],
    labels: () => [L("tatars", cue("belonged to the") + 0.3, 90, 170, { size: 90 })],
  },
  {
    at: "They recognized him",
    set: () => <Steppe banners="#c8302c" />,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    blur: 5,
    cam: [orbit([1, 1.45, 3.8], 2.3, -6, 2, 34), orbit([1, 1.45, 3.8], 2.0, -4, 2, 34)],
    lights: () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={9} />,
    actors: (c) => [toon(CAST.tatar, 1, 3.8, { mood: "sly", mouth: c.lt > 0.6 ? "smirk" : "flat", look: [-0.7, 0.1] }, { frame: c.frame, seed: 75 })],
  },
  {
    at: "They smiled",
    set: () => <Steppe banners="#c8302c" />,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    cam: [orbit([0.4, 1.0, 2.8], 6.5, 0, 6, 38), orbit([0.4, 1.0, 2.8], 5.8, 0, 6, 38)],
    lights: () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={9} />,
    actors: (c) => [
      fire(STEPPE_FIRE, c.t, 1.0),
      toon(CAST.yesugei, -1.2, 3.0, { mood: "happy", mouth: "smile", seated: true, rProp: "cup", rArm: A([50, 90]), look: [0.5, 0] }, { frame: c.frame, seed: 41 }),
      toon(CAST.tatar, 1.6, 2.8, { mood: "happy", mouth: "grin", rProp: "cup", rArm: A([95, 40]), look: [-0.6, 0.3] }, { frame: c.frame, seed: 75, flip: true }),
    ],
    labels: () => [L("fermented milk", cue("fermented milk"), 1220, 230, { size: 64 })],
  },
  {
    at: "and slipped poison",
    set: () => <Steppe banners="#c8302c" />,
    sky: "night",
    range: "steppe",
    fog: [20, 120],
    blur: 10,
    cam: [orbit([0.4, 1.0, 2.8], 3, 0, 20, 38), orbit([0.4, 1.0, 2.8], 2.8, 0, 20, 38)],
    lights: () => <pointLight position={[0, 1.2, 1.5]} color="#ff9a3c" intensity={16} distance={9} />,
    over: (c) => <Poison k={c.lt / 1.8} />,
    labels: () => [L("poison", cue("slipped poison") + 0.4, 120, 220, { size: 90 })],
  },
  {
    at: "Yesugei staggered",
    set: () => <Steppe camp={false} />,
    sky: "night",
    range: "steppe",
    cam: (c) => ({ pos: [-2 + c.lt * 0.9, 1.8, 10], target: [-1 + c.lt * 0.9, 1.2, 0], fov: 40 }),
    actors: (c) => [horse(HORSES.dun, -1.5 + c.lt * 0.9, 2.5, { gait: "walk", phase: c.t * 3.2, frame: c.frame, headDown: 30, rider: { l: sick, a: { mood: "sad", mouth: "frown", tilt: -10 + Math.sin(c.t * 2) * 4, look: [0, 0.6] } } })],
  },
  {
    at: "and died three days",
    set: gerSet,
    sky: "interior",
    range: "none",
    cam: [{ pos: [0.4, 2.0, 4.0], target: [0, 0.6, 0.6], fov: 42 }, { pos: [0.3, 1.9, 3.5], target: [0, 0.6, 0.6], fov: 42 }],
    lights: gerLight,
    actors: (c) => [
      corpse(CAST.yesugei, 0.2, 1.4, { frame: c.frame, seed: 41 }),
      toon(CAST.hoelun, -1.0, 0.2, { mood: "sad", mouth: "frown", lArm: A([30, 130]), look: [0.4, 0.6] }, { frame: c.frame, seed: 40 }),
      toon(CAST.temujinTeen, 1.6, 0.6, { mood: "sad", mouth: "frown", look: [-0.5, 0.6] }, { h: 1.25, frame: c.frame, seed: 80 }),
      toon(sibling(2), 2.5, 0.9, { mood: "sad", mouth: "frown", look: [-0.5, 0.5] }, { h: 1.1, frame: c.frame, seed: 81 }),
    ],
    labels: () => [L("three days later", cue("three days"), 90, 1010, { size: 76 })],
  },
  // "Temujin rushed home to claim his father's place. Instead, he got his first brutal education in steppe politics."
  {
    at: "Temujin rushed home",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [-5 + c.lt * 5, 1.8, 10], target: [-5 + c.lt * 5, 1.1, 0], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -4.5 + c.lt * 5.2, 2.5, { gait: "gallop", phase: c.t * 10, frame: c.frame, scale: 0.85, rider: { l: CAST.temujinTeen, a: { mood: "worried", mouth: "grit" } } })],
  },
  {
    at: "Instead he got",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0.5, 1.2, 4], 8, -15, 4, 38), orbit([0.5, 1.2, 4], 7, -10, 4, 38)],
    actors: (c) => [
      toon(CAST.temujinTeen, -2.4, 5, { mood: "worried", mouth: "flat", look: [1, 0] }, { h: 1.25, frame: c.frame, seed: 80 }),
      ...[0, 1, 2].map((i) => toon(herder(i + 2, { beard: "short" }), 0.6 + i * 1.3, 3.8 + (i % 2) * 0.5, { mood: "angry", mouth: "flat", lArm: A([30, 130]), rArm: A([30, 130]), look: [-0.8, 0] }, { frame: c.frame, seed: 82 + i, flip: true })),
    ],
    labels: () => [L("steppe politics", cue("steppe politics"), 90, 170, { size: 76 })],
  },
  // "Yesugei's followers looked at a widow and seven young kids and did the cold math ..."
  {
    at: "Yesugei's followers",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.0, 4.8], 10, 0, 5, 40), orbit([0, 1.0, 4.8], 9, 0, 5, 40)],
    actors: (c) => [
      toon(CAST.hoelun, -3.6, 5, { mood: "worried", mouth: "flat", look: [0.6, 0] }, { frame: c.frame, seed: 40 }),
      ...KIDS.map(([si, h], i) => toon(kidLook(si), -2.4 + i * 0.95, 5.2, { mood: "worried", mouth: "flat", look: [0.6, -0.2] }, { h, frame: c.frame, seed: 90 + i })),
      ...[0, 1].map((i) => toon(herder(i + 2, { beard: "short" }), 4.6 + i * 1.2, 4.2, { mood: "sly", mouth: "flat", lArm: A([30, 130]), rArm: A([30, 130]), look: [-0.9, 0] }, { frame: c.frame, seed: 82 + i, flip: true })),
    ],
    labels: () => [
      L("1 widow + 7 kids", cue("seven young") + 0.2, 90, 170, { size: 70 }),
      L("= 8 mouths to feed", cue("mouths to feed"), 90, 260, { size: 70 }),
      L("warriors: 0", cue("no warrior"), 90, 350, { size: 70 }),
    ],
  },
  {
    at: "One morning",
    set: (c) => (
      <group>
        <Steppe camp={false} />
        <OxCart p={[2 + c.lt * 1.4, 0, -2 - c.lt * 0.6]} face={0.3} />
        <OxCart p={[6 + c.lt * 1.4, 0, -4 - c.lt * 0.6]} face={0.3} />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [orbit([2, 1.0, 2], 13, -20, 6, 40), orbit([2, 1.0, 2], 12, -15, 6, 40)],
    actors: (c) => [
      animal("ox", 5.2 + c.lt * 1.4, -1.0 - c.lt * 0.6, { walking: true, phase: c.t * 5, frame: c.frame }),
      animal("ox", 9.2 + c.lt * 1.4, -3.0 - c.lt * 0.6, { walking: true, phase: c.t * 5 + 1, frame: c.frame }),
      ...[0, 1, 2].map((i) => horse([HORSES.bay, HORSES.grey, HORSES.black][i], 3 + i * 2.4 + c.lt * 1.8, 1 - i * 1.2 - c.lt * 0.4, { gait: "walk", phase: c.t * 7 + i, frame: c.frame, rider: { l: herder(i + 1), a: { mood: "neutral", mouth: "flat" } } })),
      toon(CAST.hoelun, -2.6, 4.0, { mood: "angry", mouth: "frown", look: [0.8, 0] }, { frame: c.frame, seed: 40 }),
      toon(CAST.temujinTeen, -1.5, 4.4, { mood: "angry", mouth: "grit", look: [0.8, 0] }, { h: 1.25, frame: c.frame, seed: 80 }),
    ],
  },
  {
    at: "and abandoned the family",
    set: () => <Steppe winter camp={false} />,
    sky: "snow",
    range: "steppe",
    cam: [{ pos: [0, 2.2, 9], target: [0, 1, 0], fov: 40 }, { pos: [0, 14, 22], target: [0, 0, 0], fov: 40 }],
    actors: (c) => [toon(CAST.hoelun, -1.6, 0, { mood: "sad", mouth: "frown" }, { frame: c.frame, seed: 40 }), ...KIDS.map(([si, h], i) => toon(kidLook(si), -0.8 + i * 0.6, 0.4 + (i % 2) * 0.3, { mood: "sad", mouth: "frown" }, { h, frame: c.frame, seed: 90 + i }))],
    over: (c) => <Snowfall t={c.t} n={90} />,
  },
  // "Most families died right there. Hoelun refused."
  {
    at: "Most families died",
    set: (c) => (
      <group>
        <Steppe winter camp={false} />
        <group position={[1.5, 0, -1]} rotation={[0.25, 0.6, 0.15]}>
          <OxCart p={[0, -0.3, 0]} load={false} />
        </group>
      </group>
    ),
    sky: "snow",
    range: "steppe",
    cam: [orbit([0.8, 0.8, 0.5], 9, 20, 7, 40), orbit([0.8, 0.8, 0.5], 8, 15, 7, 40)],
    actors: (c) => [corpse(herder(1, { hairStyle: "long", hat: "wrap", hatColor: "#7a6a52", moustache: undefined, beard: undefined }), -1.4, 1.6, { frame: c.frame, seed: 95 }), corpse(sibling(5), -0.2, 2.4, { frame: c.frame, seed: 96, k: -1 })],
    over: (c) => <Snowfall t={c.t} n={120} speed={80} />,
  },
  {
    at: "Hoelun refused",
    set: () => <Steppe winter camp={false} />,
    sky: "snow",
    range: "steppe",
    blur: 5,
    cam: [orbit([0, 1.4, 0], 2.4, 0, 2, 34), orbit([0, 1.4, 0], 2.1, 0, 2, 34)],
    actors: (c) => [toon(CAST.hoelun, 0, 0, { mood: "angry", mouth: "grit", look: [0.3, -0.3], tilt: -3 }, { frame: c.frame, seed: 40 })],
    over: (c) => <Snowfall t={c.t} n={50} />,
  },
  {
    at: "She marched",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: (c) => ({ pos: [-6 + c.lt * 1.5, 2.2, 11], target: [-4 + c.lt * 1.5, 1.0, 0], fov: 40 }),
    actors: (c) => [
      toon(CAST.hoelun, -3 + c.lt * 1.5, 1.2, { walk: c.t * 6, mood: "angry", mouth: "flat" }, { frame: c.frame, seed: 40 }),
      ...KIDS.map(([si, h], i) => toon(kidLook(si), -4.2 - i * 0.75 + c.lt * 1.5, 1.6 + (i % 2) * 0.5, { walk: c.t * 6 + i, mood: "neutral", mouth: "flat" }, { h, frame: c.frame, seed: 90 + i })),
    ],
    labels: () => [L("the river valleys", cue("river valleys"), 90, 170, { size: 72 })],
  },
  {
    at: "digging up wild",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 0.9, 2], 5.5, 15, 6, 38), orbit([0, 0.9, 2], 4.8, 10, 6, 38)],
    actors: (c) => {
      const dig = Math.sin(c.t * 7);
      return [toon(CAST.hoelun, 0, 2, { mood: "angry", mouth: "grit", rProp: "staff", rArm: A([50 + dig * 20, 60]), lArm: A([40, 60]), look: [0.4, 0.8] }, { frame: c.frame, seed: 40 })];
    },
    labels: () => [L("wild onions & roots", cue("wild onions"), 90, 170, { size: 70 }), L("sharpened sticks", cue("sharpened sticks"), 90, 260, { size: 60 })],
  },
  {
    at: "Temujin and his brothers fished",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([0.2, 0.9, -0.6], 6, -12, 8, 38), orbit([0.2, 0.9, -0.6], 5.2, -8, 8, 38)],
    actors: (c) => [
      toon(CAST.temujinTeen, -0.8, -0.3, { mood: "happy", mouth: "grin", rProp: "staff", rArm: A([60, 30]), lProp: c.t > cue("bent needles") + 0.6 ? "fish" : null, lArm: A([60, 80]), look: [0, 0.8] }, { h: 1.25, frame: c.frame, seed: 80 }),
      toon(sibling(2), 1.0, -0.2, { mood: "happy", mouth: "smile", rProp: "staff", rArm: A([60, 30]), look: [0, 0.8] }, { h: 1.1, frame: c.frame, seed: 92 }),
    ],
    labels: () => [L("bent needles", cue("bent needles"), 1260, 220, { size: 64 })],
  },
  {
    at: "and hunted marmots",
    set: () => <RiverValley />,
    sky: "day",
    range: "hills",
    cam: [orbit([1.6, 0.9, 1.4], 7, 20, 5, 38), orbit([1.6, 0.9, 1.4], 6.2, 15, 5, 38)],
    actors: (c) => [
      animal("marmot", 3.2, 1.2, { frame: c.frame, y: 0.55 }),
      animal("marmot", 4.2, 0.6, { frame: c.frame, walking: true }),
      toon(CAST.temujinTeen, -0.6, 2.2, { mood: "angry", mouth: "flat", rProp: "bow", rArm: A([85, 0]), lArm: A([80, 70]), look: [0.8, 0] }, { h: 1.25, frame: c.frame, seed: 80 }),
      toon(sibling(2), 0.6, 2.6, { mood: "angry", mouth: "grit", rProp: "bow", rArm: A([80, 0]), lArm: A([78, 70]), look: [0.8, 0] }, { h: 1.1, frame: c.frame, seed: 92 }),
    ],
    labels: () => [L("marmots", cue("marmots"), 1220, 260, { to: [3.2, 1.2, 1.2], from: [1300, 290] }), L("steppe rats", cue("steppe rats"), 1220, 380, { size: 56 })],
  },
  {
    at: "Hunger turned",
    set: () => <RiverValley />,
    sky: "dusk",
    range: "hills",
    blur: 4,
    cam: [orbit([0, 1.0, 1.5], 4.2, 0, 3, 36), orbit([0, 1.0, 1.5], 3.4, 0, 3, 36)],
    actors: (c) => [
      toon(CAST.temujinTeen, -0.6, 1.5, { mood: "angry", mouth: "grit", lProp: "fish", lArm: A([60, 110]), look: [0.3, -0.2] }, { h: 1.25, frame: c.frame, seed: 80 }),
      toon(sibling(2), 0.7, 1.6, { mood: "angry", mouth: "shout", look: [-0.3, -0.2] }, { h: 1.1, frame: c.frame, seed: 92 }),
    ],
    labels: () => [L("feral", cue("feral"), 1320, 220, { size: 110 })],
  },
];

export const PART2_END = cue("When Temujin was about") - 0.3;
export const P2_MUSIC: [number, number, string][] = [
  [cue("The problem was"), cue("Hoelun refused"), "dark"],
  [cue("Hoelun refused"), cue("disaster struck") - 1, "steppe"],
];
export const P2_FIRST = cue("Almost everything we know");
