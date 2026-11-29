// 06 Mongol Empire — PART 28 ("Back in Mongolia itself" → the end): the Soviet ban and the 1962 stamps, Genghis returns,
// the steel statue, modern Mongolia, the 2003 DNA study, the recap montage, Burkhan Khaldun, the outro.
import React from "react";
import vo from "../../../Stories/06_MongolEmpire/voiceover.json";
import { Box, Cyl } from "../../kit3d/prims";
import { LABEL_FONT, LabelSpec, orbit } from "../../kit3d/stage";
import { HORSES, HorseLook } from "../../kit3d/horse";
import { ShotCtx, ShotDef, Vo, animal, fire, horse, makeCues, smoke, toon } from "../../kit3d/shots";
import { Look } from "../../kit3d/toon";
import { CAST, clanRider, herder, townsman, townswoman } from "./cast";
import { Book } from "./part23";
import { Taj } from "./part27";
import { CityWall, Ger, GerInside, Globe, GraveMountain, GreatWall, Ocean, OxCart, Palace, Steppe, faceLon } from "./sets";

const { cue } = makeCues(vo as unknown as Vo);
const L = (text: string, at: number, x: number, y: number, o: Partial<LabelSpec> = {}): LabelSpec => ({ text, at, x, y, ...o });
const A = (a: [number, number]) => a;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const SH = { filter: "drop-shadow(0 4px 6px rgba(0,0,0,.45))" };
const T = (c: ShotCtx) => c.frame;

const genghis: Look = { ...CAST.temujinYoung, beard: "goatee", hatColor: "#c8302c", hatTrim: "#f2c14e", coat: "#2f5fa8", coat2: "#264d8a", trim: "#f2c14e", sash: "#f2c14e" };
const STEEL = "#c9ced6";
const steel: Look = { skin: "#d8dde4", hair: STEEL, hairStyle: "short", hat: "fur", hatColor: STEEL, hatTrim: "#e8ecf0", garment: "deel", coat: STEEL, coat2: "#b0b6bf", trim: "#e8ecf0", sash: "#b0b6bf", moustache: "mongol", beard: "goatee", beardColor: "#a8aeb8", legs: STEEL, boots: "#b0b6bf" };
const steelHorse: HorseLook = { coat: STEEL, mane: "#a8aeb8", socks: "#b0b6bf", saddle: "#b0b6bf", cloth: "#e8ecf0" };
const commissar: Look = { skin: "#f0c8a8", hair: "#8a8278", hairStyle: "short", hat: "cap", hatColor: "#5b6a4a", garment: "tunic", coat: "#5b6a4a", sash: "#c8302c", legs: "#3a3a3a", boots: "#2b2523", moustache: "big" };
const mongolOfficial: Look = { ...townsman(30), hat: "none", garment: "tunic", coat: "#3a4a6a", sash: "#c8302c", legs: "#2b2b33", boots: "#2b2523" };
const modernKid = (i: number): Look => ({ ...clanRider(i % 5, i + 400), hat: i % 2 ? "cap" : "fur", hatColor: ["#e0302a", "#2fa4b5", "#f2c14e"][i % 3], armour: null, coat: ["#2fa4b5", "#e8a23a", "#7a3f9a"][i % 3], sash: "#f2c14e", moustache: undefined, beard: undefined, cheeks: true });
const kublaiEmperor: Look = { ...clanRider(3, 32), hat: "jin", hatColor: "#f2c14e", armour: null, coat: "#f2c14e", coat2: "#e0b040", trim: "#c8302c", sash: "#c8302c", moustache: "thin", beard: "goatee", cheeks: true };
const ilkhanPersian: Look = { ...clanRider(1, 270), hat: "turban", hatColor: "#f4efe3", hatTrim: "#f2c14e", plume: "#2fa4b5", armour: null, coat: "#2fa4b5", coat2: "#2f7d6a", trim: "#f2c14e", sash: "#f2c14e", moustache: "thin", beard: "full" };
const fishwife: Look = { ...townswoman(20), hat: "scarf", hatColor: "#2f5fa8", coat: "#7a5a3e", sash: "#f4efe3" };
const yamRider: Look = { ...clanRider(0, 410), coat: "#e8a23a", plume: "#c8302c", sash: "#c8302c" };

// ---------- overlays ----------
const Portrait: React.FC<{ k: number; banned: number }> = ({ k, banned }) => (
  <g opacity={clamp01(k * 3)} style={SH}>
    <g transform="translate(1440 520)">
      <rect x={-230} y={-290} width={460} height={580} rx={18} fill="#f6ecd2" stroke="#a87a1e" strokeWidth={12} />
      <circle cy={-40} r={120} fill="#d9a27a" />
      <path d="M -130 -90 Q 0 -260 130 -90 Z" fill="#c8302c" />
      <rect x={-140} y={-100} width={280} height={30} rx={14} fill="#f2c14e" />
      <circle cx={-44} cy={-40} r={14} fill="#1f1a17" />
      <circle cx={44} cy={-40} r={14} fill="#1f1a17" />
      <path d="M -36 40 Q 0 80 36 40 L 0 120 Z" fill="#3a2a20" />
      <text y={230} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#5b3a24">genghis khan</text>
      {banned > 0 && (
        <g transform={`rotate(-14) scale(${1.4 - 0.4 * clamp01(banned * 4)})`} opacity={clamp01(banned * 4)}>
          <rect x={-240} y={-70} width={480} height={140} rx={16} fill="rgba(255,255,255,0.75)" stroke="#c8302c" strokeWidth={16} />
          <text y={34} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={96} fill="#c8302c">BANNED</text>
        </g>
      )}
    </g>
  </g>
);
const PostStamp: React.FC<{ k: number; cross: number }> = ({ k, cross }) => (
  <g transform={`translate(1440 520) rotate(4) scale(${0.6 + 0.4 * clamp01(k * 3)})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-210} y={-270} width={420} height={540} fill="#fff" />
    {Array.from({ length: 12 }).map((_, i) => (
      <g key={i}>
        <circle cx={-210 + i * 38} cy={-270} r={12} fill="#2b3a4a" />
        <circle cx={-210 + i * 38} cy={270} r={12} fill="#2b3a4a" />
      </g>
    ))}
    <rect x={-170} y={-230} width={340} height={460} fill="#e8a23a" />
    <circle cy={-50} r={100} fill="#d9a27a" />
    <path d="M -110 -90 Q 0 -230 110 -90 Z" fill="#c8302c" />
    <text y={130} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={90} fill="#fff">800</text>
    <text y={200} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={40} fill="#5b3a24">1162 – 1962</text>
    {cross > 0 && (
      <g stroke="#c8302c" strokeWidth={30} strokeLinecap="round">
        <line x1={-160} y1={-220} x2={-160 + 320 * clamp01(cross * 3)} y2={-220 + 440 * clamp01(cross * 3)} />
        {cross > 0.33 && <line x1={160} y1={-220} x2={160 - 320 * clamp01((cross - 0.33) * 3)} y2={-220 + 440 * clamp01((cross - 0.33) * 3)} />}
      </g>
    )}
  </g>
);
const Everywhere: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    {(
      [
        ["₮ banknotes", "#3e8c5a"],
        ["✈ chinggis khaan airport", "#2f5fa8"],
        ["vodka · hotels · rock bands", "#c8302c"],
      ] as const
    ).map(([n, col], i) => {
      const k = clamp01((t - at[i]) * 3);
      return (
        <g key={n} transform={`translate(${560 + i * 100} ${380 + i * 170}) scale(${0.7 + 0.3 * k})`} opacity={k}>
          <rect x={-10} y={-62} width={940} height={124} rx={30} fill={col} />
          <text x={40} y={20} fontFamily={LABEL_FONT} fontWeight={800} fontSize={60} fill="#fff">{n}</text>
        </g>
      );
    })}
  </g>
);
const Helix: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <g transform="translate(1500 560)" opacity={clamp01(k * 3)} style={SH}>
    <rect x={-210} y={-330} width={420} height={660} rx={30} fill="rgba(255,250,240,0.93)" />
    {Array.from({ length: 14 }).map((_, i) => {
      const y = -270 + i * 40;
      const a = Math.sin(i * 0.7 + t * 2) * 120;
      return (
        <g key={i}>
          <line x1={-a} y1={y} x2={a} y2={y} stroke="#9aa4ae" strokeWidth={6} />
          <circle cx={-a} cy={y} r={14} fill="#2f5fa8" />
          <circle cx={a} cy={y} r={14} fill="#c8302c" />
        </g>
      );
    })}
  </g>
);
const OneIn200: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g opacity={clamp01(k * 3)}>
    <rect x={250} y={230} width={1420} height={660} rx={30} fill="rgba(255,250,240,0.93)" style={SH} />
    {Array.from({ length: 200 }).map((_, i) => {
      const x = 310 + (i % 25) * 54;
      const y = 300 + Math.floor(i / 25) * 72;
      const hi = i === 137;
      const s = hi ? 1 + 0.15 * Math.sin(t * 6) : 1;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={hi ? "#c8302c" : "#9aa4ae"}>
          <circle cy={-14} r={11} />
          <rect x={-12} y={0} width={24} height={34} rx={8} />
        </g>
      );
    })}
  </g>
);
const BigTree: React.FC<{ k: number }> = ({ k }) => {
  const g = (d: number) => clamp01(k * 4 - d);
  const lines: [number, number, number, number, number][] = [];
  [[960, 260]].forEach(([x, y]) => {
    for (let i = 0; i < 3; i++) lines.push([x, y, 520 + i * 440, 470, 0]);
  });
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) lines.push([520 + i * 440, 470, 380 + i * 440 + j * 140, 680, 1]);
  for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) lines.push([380 + Math.floor(i / 3) * 440 + (i % 3) * 140, 680, 340 + Math.floor(i / 3) * 440 + (i % 3) * 140 + j * 40, 900, 2]);
  return (
    <g style={SH}>
      {lines.map(([x1, y1, x2, y2, d], i) => (
        <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * g(d)} y2={y1 + (y2 - y1) * g(d)} stroke={d === 0 ? "#c8302c" : d === 1 ? "#e8a23a" : "#f2c14e"} strokeWidth={10 - d * 3} strokeLinecap="round" />
      ))}
      <circle cx={960} cy={260} r={42} fill="#c8302c" stroke="#fff" strokeWidth={8} opacity={clamp01(k * 4)} />
      <text x={960} y={200} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={44} fill="#fff" opacity={clamp01(k * 4)}>~1200</text>
    </g>
  );
};
const TwoTruths: React.FC<{ t: number; at: number[] }> = ({ t, at }) => (
  <g style={SH}>
    {(
      [
        ["devastated", "the medieval world", "#c8302c", 520],
        ["forged", "the modern one", "#2f7d6a", 1400],
      ] as const
    ).map(([a, b, col, x], i) => {
      const k = clamp01((t - at[i]) * 3);
      return (
        <g key={a} transform={`translate(${x} 540) scale(${0.7 + 0.3 * k})`} opacity={k}>
          <rect x={-380} y={-180} width={760} height={360} rx={40} fill={col} />
          <text y={-10} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={100} fill="#fff">{a}</text>
          <text y={90} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={52} fill="#fff6d8">{b}</text>
        </g>
      );
    })}
  </g>
);
const Subscribe: React.FC<{ k: number; t: number }> = ({ k, t }) => (
  <g transform={`translate(1380 860) scale(${(0.6 + 0.4 * clamp01(k * 3)) * (1 + 0.03 * Math.sin(t * 6))})`} opacity={clamp01(k * 3)} style={SH}>
    <rect x={-300} y={-80} width={600} height={160} rx={80} fill="#e0302a" />
    <text x={-40} y={24} textAnchor="middle" fontFamily={LABEL_FONT} fontWeight={800} fontSize={72} fill="#fff">subscribe</text>
    <g transform={`translate(220 0) rotate(${Math.sin(t * 12) * 18})`}>
      <path d="M -36 30 L -30 -14 Q 0 -60 30 -14 L 36 30 Z" fill="#f2c14e" />
      <circle cy={42} r={10} fill="#f2c14e" />
    </g>
  </g>
);

// ---------- local sets ----------
const Statue: React.FC = () => (
  <group>
    <Steppe camp={false} />
    <Cyl p={[0, 5, -4]} rt={6} rb={6.4} h={10} seg={24} c="#d8dde4" />
    <Cyl p={[0, 10.15, -4]} rt={6.6} rb={6.6} h={0.3} seg={24} c="#b0b6bf" />
    {Array.from({ length: 12 }).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <Box key={i} p={[Math.sin(a) * 6.22, 5, -4 + Math.cos(a) * 6.22]} s={[0.5, 9.6, 0.3]} c="#9aa2ad" r={[0, a, 0]} />;
    })}
  </group>
);

const SPACE = () => (
  <>
    <directionalLight position={[-12, 8, 20]} intensity={2.6} color="#ffffff" />
    <ambientLight intensity={0.9} />
  </>
);
const flat = (o: Partial<ShotDef>): Omit<ShotDef, "at"> => ({
  set: () => <Steppe camp={false} />,
  sky: "day",
  range: "none",
  blur: 8,
  cam: [orbit([0, 1.4, 3], 7, 0, 3, 38), orbit([0, 1.4, 3], 7, 0, 3, 38)],
  ...o,
});

export const SHOTS_P28: ShotDef[] = [
  // "Back in Mongolia itself, the conquerors returned to the quiet steppe."
  {
    at: "Back in Mongolia itself",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.4, 2], 11, 10, 5, 40), orbit([0, 1.4, 2], 10, 4, 5, 40)],
    actors: (c) => [toon(herder(1), -1.6, 2.4, { mood: "happy", mouth: "smile", rProp: "staff", rArm: A([20, 30]) }, { frame: T(c), seed: 3000 }), ...[0, 1, 2, 3].map((i) => animal("sheep", 0.6 + i * 1.1, 1.2 + (i % 2) * 1.2, { frame: T(c), walking: i % 2 === 0, phase: c.t * 3 + i }))],
    labels: (c) => [L("back to the quiet steppe", c.start + 0.3, 90, 170, { size: 60 })],
  },
  // "For seventy years in the 20th century, under Soviet communist control, celebrating Genghis Khan was strictly banned— Moscow didn't love reminders of the guy who conquered Russia."
  {
    at: "For seventy years in",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    cam: [{ pos: [-1.2, 1.6, 4.2], target: [-1.0, 1.1, 0.3], fov: 42 }, { pos: [-1.1, 1.55, 3.9], target: [-1.0, 1.1, 0.3], fov: 42 }],
    actors: (c) => [toon(commissar, -1.4, 0.4, { mood: "angry", mouth: "shout", rArm: A([120, 20]), look: [0.8, 0] }, { frame: T(c), seed: 3010 })],
    over: (c) => <Portrait k={c.lt} banned={c.t - cue("strictly banned", c.start - 1) + 0.2} />,
    labels: (c) => [L("soviet era: ~70 years", cue("Soviet communist", c.start - 1), 90, 170, { size: 58 }), L("no reminders of the man who conquered russia", cue("Moscow didn't", c.start - 1), 90, 990, { size: 46 })],
  },
  // "In 1962, when Mongolian officials tried to issue postage stamps for his 800th birthday, the Kremlin shut it down and purged the organizers."
  {
    at: "In1962",
    set: () => <GerInside />,
    sky: "interior",
    range: "none",
    lights: (c) => <pointLight position={[0, 1.2, -0.3]} color="#ffb060" intensity={10 + Math.sin(c.t * 9) * 1.5} distance={9} />,
    cam: [{ pos: [-1.2, 1.6, 4.2], target: [-1.0, 1.1, 0.3], fov: 42 }, { pos: [-1.1, 1.55, 3.9], target: [-1.0, 1.1, 0.3], fov: 42 }],
    actors: (c) => [toon(mongolOfficial, -1.4, 0.4, { mood: c.t > cue("purged", c.start - 1) ? "scared" : "happy", mouth: c.t > cue("purged", c.start - 1) ? "o" : "grin", sweat: c.t > cue("Kremlin", c.start - 1), lArm: A([140, 20]), look: [0.8, 0] }, { frame: T(c), seed: 3011 })],
    over: (c) => <PostStamp k={c.lt} cross={c.t - cue("shut it down", c.start - 1)} />,
    labels: (c) => [L("1962: stamps for his 800th birthday", c.start + 0.2, 90, 170, { size: 54 }), L("the kremlin: shut down, organizers purged", cue("Kremlin", c.start - 1), 90, 990, { size: 46 })],
  },
  // "Then the Soviet Union collapsed in 1990. Mongolia became a democracy— and Genghis Khan roared back overnight."
  {
    at: "Then the Soviet Union",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.5, 2], 8, 0, 4, 40), orbit([0, 1.5, 2], 7.2, 0, 4, 40)],
    actors: (c) => [0, 1, 2, 3].map((i) => toon(modernKid(i), -2.7 + i * 1.8, 2 + (i % 2) * 0.5, { mood: "happy", mouth: "grin", rProp: i % 2 ? "banner" : null, rArm: A([150, 20]), lArm: A([140, 30]) }, { frame: T(c), seed: 3020 + i })),
    over: (c) => <Portrait k={c.t - cue("roared back", c.start - 1)} banned={0} />,
    labels: (c) => [L("1990: mongolia's democratic revolution", c.start + 0.2, 90, 170, { size: 50 }), L("genghis is back", cue("roared back", c.start - 1), 90, 270, { size: 60 })],
  },
  // "Today, his face stares out from Mongolia's currency. The main international airport bears his name. Vodka, hotels, and rock bands carry his title."
  {
    at: "Today his face",
    ...flat({}),
    over: (c) => <Everywhere t={c.t} at={[c.start + 0.3, cue("international airport", c.start - 1), cue("Vodka hotels", c.start - 1)]} />,
    labels: (c) => [L("his face, everywhere", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "And outside the capital stands a gleaming forty-meter-tall stainless-steel statue of Genghis Khan on horseback— the largest equestrian statue on Earth— pointing east toward his birthplace."
  {
    at: "And outside the capital",
    set: () => <Statue />,
    sky: "day",
    range: "steppe",
    cam: [{ pos: [3, 4, 30], target: [0, 13, -4], fov: 48 }, { pos: [6, 5, 27], target: [0, 13, -4], fov: 48 }],
    actors: (c) => [horse(steelHorse, 0, -4, { gait: "walk", phase: 0.6, frame: 0, scale: 6, rider: { l: steel, a: { mood: "smug", mouth: "flat", rArm: A([95, 5]), look: [0.8, 0] } } }), ...[0, 1].map((i) => toon(i ? townswoman(31) : townsman(31), -5 + i * 1.4, 8, { mood: "surprised", mouth: "o", look: [0.2, -1] }, { frame: T(c), seed: 3030 + i }))],
    labels: (c) => [L("40 m of stainless steel", cue("forty-meter-tall", c.start - 1), 90, 170, { size: 60 }), L("the largest equestrian statue on earth", cue("largest equestrian", c.start - 1), 90, 990, { size: 50 })],
  },
  // "Modern Mongolia holds only about three and a half million people, outnumbered twenty-to-one by sheep, goats, and horses."
  {
    at: "Modern Mongolia holds",
    set: () => <Steppe />,
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.2, 2.5], 12, 12, 9, 42), orbit([0, 1.2, 2.5], 11, 6, 9, 42)],
    actors: (c) => [toon(herder(2), -3.6, 4, { mood: "happy", mouth: "smile", rProp: "staff", rArm: A([20, 30]) }, { frame: T(c), seed: 3040 }), ...Array.from({ length: 14 }).map((_, i) => animal((["sheep", "goat", "sheep"] as const)[i % 3], -2 + (i % 7) * 1.1, 1 + Math.floor(i / 7) * 1.4 + (i % 2) * 0.3, { frame: T(c), walking: i % 3 === 0, phase: c.t * 3 + i, flip: i % 2 === 1 })), horse(HORSES.dun, 5, 0.6, { gait: "walk", phase: c.t * 4, frame: T(c), headDown: 1 })],
    labels: (c) => [L("~3.5 million people", c.start + 0.3, 90, 170, { size: 60 }), L("animals: ~20 per person", cue("twenty-to-one", c.start - 1), 90, 280, { size: 56 })],
  },
  // "Thousands of families still live in the same round felt gers their ancestors packed onto ox carts eight hundred years ago."
  {
    at: "Thousands of families",
    set: () => (
      <group>
        <Steppe camp={false} />
        <Ger p={[-2.6, 0, -1]} />
        <Ger p={[3.2, 0, -3]} door="#2f5fa8" />
        <OxCart p={[1.0, 0, 2.6]} face={0.4} />
      </group>
    ),
    sky: "day",
    range: "steppe",
    cam: [orbit([0, 1.6, 0], 12, -8, 7, 42), orbit([0, 1.6, 0], 11, -4, 7, 42)],
    actors: (c) => [toon(townswoman(32), -1.0, 3.0, { mood: "happy", mouth: "smile", lArm: A([110, 30]) }, { frame: T(c), seed: 3050 }), toon(modernKid(5), -0.2, 3.4, { mood: "happy", mouth: "grin" }, { h: 1.2, frame: T(c), seed: 3051 })],
    labels: (c) => [L("still living in gers", c.start + 0.3, 90, 170, { size: 60 }), L("like 800 years ago", cue("eight hundred years", c.start - 1), 90, 280, { size: 56 })],
  },
  // "And there is a decent chance his legacy isn't just in history books— it might be in human DNA."
  {
    at: "And there is a decent",
    ...flat({}),
    over: (c) => (
      <g>
        <Book k={c.lt} />
        <Helix t={c.t} k={c.t - cue("human DNA", c.start - 1)} />
      </g>
    ),
    labels: (c) => [L("not just in history books…", c.start + 0.3, 90, 170, { size: 58 }), L("…in human dna?", cue("human DNA", c.start - 1), 90, 280, { size: 62 })],
  },
  // "In 2003, a landmark genetic study discovered a single male Y-chromosome lineage shared by roughly 16 million men across Asia— about one in every two hundred men alive on Earth— tracing back to Mongolia around the year 1200."
  {
    at: "In2003",
    ...flat({}),
    over: (c) => (c.t < cue("16 million", c.start - 1) ? <Helix t={c.t} k={c.lt} /> : <OneIn200 k={c.t - cue("16 million", c.start - 1)} t={c.t} />),
    labels: (c) => [L("2003: a y-chromosome study", c.start + 0.2, 90, 130, { size: 54 }), L("~16 million men · ~1 in 200", cue("16 million", c.start - 1), 90, 970, { size: 56 }), L("→ mongolia, around 1200", cue("tracing back", c.start - 1), 1000, 970, { size: 50 })],
  },
  // "Geneticists still debate whether it belongs strictly to Genghis or his wider royal clan, yet either way, no family tree has ever spread further."
  {
    at: "Geneticists still debate",
    ...flat({}),
    over: (c) => <BigTree k={c.lt / Math.max(1, c.dur - 1)} />,
    labels: (c) => [L("genghis — or his royal clan?", c.start + 0.3, 90, 130, { size: 56 }), L("no family tree spread further", cue("no family tree", c.start - 1), 90, 1000, { size: 56 })],
  },
  // "Look back at the whole sweep of it."
  {
    at: "Look back at the whole",
    set: (c) => <Globe spin={faceLon(80 - c.k * 30)} empire={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 22], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }],
  },
  // "A starving kid left to die in the grass built an empire that burned Baghdad, leveled Beijing, rattled England's fish markets, helped unleash the Black Death, built the Taj Mahal, inspired the Great Wall, and accidentally launched Columbus across the Atlantic."
  {
    at: "A starving kid",
    set: () => <Steppe camp={false} />,
    sky: "dusk",
    range: "steppe",
    cam: [orbit([0, 0.9, 6], 4.2, 0, 4, 36), orbit([0, 0.9, 6], 3.8, 0, 4, 36)],
    actors: (c) => [toon(CAST.temujinKid, 0, 6, { mood: "sad", mouth: "frown", rArm: A([20, 40]), look: [0.4, 0.2] }, { h: 1.15, frame: T(c), seed: 20 })],
    labels: (c) => [L("a starving kid…", c.start + 0.1, 90, 170, { size: 62 })],
  },
  {
    at: "burned Baghdad",
    set: () => <Palace burned />,
    sky: "dusk",
    range: "desert",
    cam: [orbit([0, 2, 0], 12, 0, 6, 42), orbit([0, 2, 0], 11, 0, 6, 42)],
    actors: (c) => [fire([-3, 0.3, -2], c.t, 2, 1), fire([4, 0.3, -4], c.t, 2.4, 2), smoke([-3, 3, -2], c.t, 3, 2), smoke([4, 3, -4], c.t, 4, 2)],
    labels: (c) => [L("burned baghdad", c.start + 0.05, 90, 170, { size: 62 })],
  },
  {
    at: "leveled Beijing",
    set: () => <CityWall burned smashed />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 6, 26], target: [2, 6, -4], fov: 46 }, { pos: [1, 6, 24], target: [2, 6, -4], fov: 46 }],
    actors: (c) => [fire([-8, 12.4, -6.4], c.t, 1.8, 3), smoke([-8, 15, -6.4], c.t, 5, 2), smoke([14, 11, -6.5], c.t, 6, 2.4, "#6f6458", 0.7)],
    labels: (c) => [L("leveled beijing", c.start + 0.05, 90, 170, { size: 62 })],
  },
  {
    at: "rattled England's",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 1.5, 2], 4.4, 0, 3, 36), orbit([0, 1.5, 2], 4.0, 0, 3, 36)],
    actors: (c) => [toon(fishwife, 0, 2, { mood: "surprised", mouth: "o", rProp: "fish", rArm: A([110, 30]), sweat: true }, { frame: T(c), seed: 3060 })],
    labels: (c) => [L("rattled england's fish markets", c.start + 0.05, 90, 170, { size: 56 })],
  },
  {
    at: "helped unleash",
    set: (c) => <Globe spin={faceLon(50 - c.k * 20)} empire={1} plague={1} />,
    sky: "night",
    range: "none",
    lights: SPACE,
    cam: [{ pos: [0, 3, 19], target: [0, 2.6, 0], fov: 34 }, { pos: [0, 3, 18], target: [0, 2.6, 0], fov: 34 }],
    labels: (c) => [L("the black death", c.start + 0.05, 90, 170, { size: 62 })],
  },
  {
    at: "built the Taj Mahal",
    set: () => <Taj />,
    sky: "day",
    range: "hills",
    cam: [{ pos: [0, 3.2, 14], target: [0, 5.4, -14], fov: 46 }, { pos: [0, 3.0, 12], target: [0, 5.4, -14], fov: 46 }],
    labels: (c) => [L("the taj mahal", c.start + 0.05, 90, 170, { size: 62 })],
  },
  {
    at: "inspired the Great Wall",
    set: () => <GreatWall />,
    sky: "day",
    range: "hills",
    cam: [orbit([0, 8, -16], 24, 8, 5, 40), orbit([0, 8, -16], 22, 4, 5, 40)],
    labels: (c) => [L("the great wall", c.start + 0.05, 90, 170, { size: 62 })],
  },
  {
    at: "and accidentally launched",
    set: (c) => <Ocean t={c.t} />,
    sky: "day",
    range: "sea",
    fog: [50, 260],
    cam: [orbit([0, 4, 0], 24, -26, 8, 38), orbit([0, 4, 0], 21, -20, 7, 38)],
    labels: (c) => [L("columbus, 1492", c.start + 0.05, 90, 170, { size: 62 })],
  },
  // "Both truths sit side by side, impossible to separate: the Mongols devastated the medieval world— and they forged the modern one."
  {
    at: "Both truths sit",
    ...flat({}),
    over: (c) => <TwoTruths t={c.t} at={[Math.min(c.start + 0.6, cue("devastated the medieval", c.start - 1)), cue("forged the modern", c.start - 1)]} />,
    labels: (c) => [L("both truths", c.start + 0.2, 90, 170, { size: 62 })],
  },
  // "They conquered almost everyone they met, and in the end, the people they conquered absorbed them right back."
  {
    at: "They conquered almost",
    set: () => <Palace />,
    sky: "day",
    range: "desert",
    cam: [orbit([0, 1.4, 1], 7, 0, 4, 40), orbit([0, 1.4, 1], 6.4, 0, 4, 40)],
    actors: (c) => [toon(genghis, -2.2, 1.0, { mood: "smug", mouth: "smirk", rProp: "sword", rArm: A([100, 30]), look: [0.8, 0] }, { frame: T(c), seed: 3070 }), toon(kublaiEmperor, 0, 0.9, { mood: "happy", mouth: "smile", rProp: "book", rArm: A([50, 90]) }, { frame: T(c), seed: 3071 }), toon(ilkhanPersian, 2.2, 1.0, { mood: "happy", mouth: "smile", rProp: "scroll", rArm: A([60, 70]), look: [-0.8, 0] }, { frame: T(c), seed: 3072, flip: true })],
    labels: (c) => [L("conquerors…", c.start + 0.3, 90, 170, { size: 60 }), L("…absorbed right back", cue("absorbed them", c.start - 1), 90, 280, { size: 60 })],
  },
  // "Somewhere beneath the silent slopes of Burkhan Khaldun, the man who started it all still lies hidden in unmarked dirt."
  {
    at: "Somewhere beneath the silent",
    set: () => <GraveMountain />,
    sky: "day",
    range: "alpine",
    cam: [orbit([0, 5, -10], 30, 0, 8, 40), orbit([0, 4, -10], 24, 0, 6, 40)],
    labels: (c) => [L("burkhan khaldun", cue("Burkhan Khaldun", c.start - 1), 90, 170, { size: 64 }), L("still hidden, unmarked", cue("still lies hidden", c.start - 1), 90, 280, { size: 56 })],
  },
  // "If you made it from a blood clot in 1162 to the beaches of 1492, hit subscribe and ring the bell— it's faster than a Mongol Yam horse, and I'll see you in the next empire."
  {
    at: "If you made it",
    set: () => <Steppe camp={false} />,
    sky: "day",
    range: "steppe",
    cam: (c) => ({ pos: [c.lt * 4, 1.9, 10], target: [c.lt * 4, 1.3, 2], fov: 40 }),
    actors: (c) => [horse(HORSES.white, -1.4 + c.lt * 4.2, 2.6, { gait: "gallop", phase: c.t * 11, frame: T(c), rider: { l: yamRider, a: { mood: "happy", mouth: "grin", rProp: "scroll", rArm: A([140, 30]) } } })],
    over: (c) => (
      <g>
        <Subscribe k={c.t - cue("hit subscribe", c.start - 1) + 0.2} t={c.t} />
        <rect width={1920} height={1080} fill="#000" opacity={clamp01((c.t - (VO_END + 0.6)) / 1.2)} />
      </g>
    ),
    labels: (c) => [L("1162 → 1492", c.start + 0.3, 90, 170, { size: 66 }), L("see you in the next empire", cue("see you in", c.start - 1), 90, 280, { size: 56 })],
  },
];

const VO_END = (vo as unknown as { duration: number }).duration;
export const PART28_END = VO_END + 2;
export const P28_MUSIC: [number, number, string][] = [
  [cue("Back in Mongolia itself") - 1, cue("Look back at the whole"), "steppe"],
  [cue("Look back at the whole"), cue("Somewhere beneath the silent"), "war"],
  [cue("Somewhere beneath the silent"), VO_END - 0.4, "steppe"],
];
export const P28_SFX: [number, string, number, number?][] = [
  [cue("Back in Mongolia itself"), "wind-synth1.mp3", 0.08, 4],
  [cue("strictly banned"), "pop-small-v.mp3", 0.12],
  [cue("shut it down"), "pop-small-v1.mp3", 0.12],
  [cue("roared back"), "whoosh-soft-synth.mp3", 0.12],
  [cue("And outside the capital"), "wind-synth.mp3", 0.06, 4],
  [cue("A starving kid"), "whoosh-soft-synth1.mp3", 0.1],
  [cue("burned Baghdad"), "fire-synth.mp3", 0.08, 2],
  [cue("and accidentally launched"), "sea-waves-synth.mp3", 0.08, 2.5],
  [cue("Somewhere beneath the silent"), "wind-synth2.mp3", 0.08, 5],
  [cue("If you made it"), "gallop-synth.mp3", 0.1, 4],
];
