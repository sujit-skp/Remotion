// kit3d — shot runner: a film is a list of shots, each starting at a spoken phrase (found in the cast.mjs
// voiceover.json) or at a time; each shot is one Stage with its own set, camera move, actors and labels.
import React from "react";
import { useCurrentFrame } from "remotion";
import { Act, Look, Toon, Baby } from "./toon";
import { Horse, HorseLook, Gait } from "./horse";
import { Camel, Elephant, Goat, Marmot, Ox, Sheep } from "./animals";
import { Actor, Cam, Flame, LabelSpec, Projector, RangeName, SkyName, Smoke, Stage, camMix } from "./stage";
import { V3 } from "./prims";

export type VoWord = { w: string; s: number; e: number };
export type VoLine = { id: number; section: string; speaker: string; style?: string; text: string; start: number; end: number; words: VoWord[] };
export type Vo = { duration: number; sections: { title: string; start: number; end: number }[]; lines: VoLine[] };

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9']/g, "");

export const makeCues = (vo: Vo, offset = 0) => {
  const words = vo.lines.flatMap((l) => l.words.map((w) => ({ ...w, n: norm(w.w), speaker: l.speaker })));
  const cue = (phrase: string, after = 0): number => {
    const ps = phrase.split(/\s+/).map(norm).filter(Boolean);
    for (let i = 0; i < words.length; i++) {
      if (words[i].s + offset < after - 0.01) continue;
      let ok = true;
      for (let j = 0; j < ps.length; j++) if (words[i + j]?.n !== ps[j]) ok = false;
      if (ok) return words[i].s + offset;
    }
    throw new Error(`cue not found: "${phrase}" after ${after.toFixed(2)}s`);
  };
  // 0..1 mouth openness for `speaker` at time t (film seconds)
  const talk = (speaker: string, t: number) => {
    const tt = t - offset;
    for (const l of vo.lines) {
      if (l.speaker !== speaker || tt < l.start || tt > l.end) continue;
      for (const w of l.words) if (tt >= w.s && tt <= w.e) return 0.35 + 0.65 * Math.abs(Math.sin((tt - w.s) * 14));
      return 0;
    }
    return 0;
  };
  return { cue, talk, words };
};

// ---------- actor helpers ----------
const HUMAN = 290;
export const toon = (l: Look, x: number, z: number, a: Act, o: { flip?: boolean; h?: number; seed?: number; y?: number; frame: number }): Actor => ({
  at: [x, o.y ?? 0, z],
  shadow: 0.45 * ((o.h ?? 1.75) / 1.75),
  draw: (p) => (
    <g transform={`translate(${p.x} ${p.y}) scale(${(p.ppm * (o.h ?? 1.75)) / HUMAN})`}>
      <Toon l={l} a={a} frame={o.frame} seed={o.seed} flip={o.flip} />
    </g>
  ),
});

export const horse = (look: HorseLook, x: number, z: number, o: { gait?: Gait; phase?: number; flip?: boolean; rider?: { l: Look; a: Act; seed?: number }; frame: number; scale?: number; headDown?: number }): Actor => ({
  at: [x, 0, z],
  shadow: 0.9 * (o.scale ?? 1),
  shadowLong: 1.9,
  draw: (p) => (
    <g transform={`translate(${p.x} ${p.y}) scale(${((p.ppm * 1.75) / HUMAN) * (o.scale ?? 1)})`}>
      <Horse look={look} gait={o.gait} phase={o.phase ?? 0} flip={o.flip} rider={o.rider} frame={o.frame} headDown={o.headDown} />
    </g>
  ),
});

export type Beast = "sheep" | "goat" | "camel" | "ox" | "marmot" | "elephant";
export const animal = (kind: Beast, x: number, z: number, o: { flip?: boolean; walking?: boolean; phase?: number; frame: number; scale?: number; load?: string; y?: number }): Actor => ({
  at: [x, o.y ?? 0, z],
  shadow: kind === "elephant" ? 1.5 : kind === "camel" ? 0.9 : kind === "ox" ? 0.8 : kind === "marmot" ? 0.2 : 0.45,
  shadowLong: 1.6,
  draw: (p) => {
    const s = ((p.ppm * 1.75) / HUMAN) * (o.scale ?? 1);
    const props = { phase: o.phase ?? 0, walking: o.walking, frame: o.frame };
    return (
      <g transform={`translate(${p.x} ${p.y}) scale(${o.flip ? -s : s} ${s})`}>
        {kind === "sheep" && <Sheep {...props} />}
        {kind === "goat" && <Goat {...props} />}
        {kind === "camel" && <Camel {...props} load={o.load} />}
        {kind === "ox" && <Ox {...props} />}
        {kind === "marmot" && <Marmot frame={o.frame} down={o.walking} />}
        {kind === "elephant" && <Elephant {...props} />}
      </g>
    );
  },
});

export const baby = (x: number, y: number, z: number, o: { skin: string; wrap: string; fist?: boolean; frame: number; scale?: number }): Actor => ({
  at: [x, y, z],
  draw: (p) => (
    <g transform={`translate(${p.x} ${p.y}) scale(${((p.ppm * 1.75) / HUMAN) * (o.scale ?? 1)})`}>
      <Baby skin={o.skin} wrap={o.wrap} fist={o.fist} frame={o.frame} />
    </g>
  ),
});

// A body lying on the ground (eyes closed), head to the left (k = 1) or right (k = -1); optional arrows and a dark pool
export const corpse = (l: Look, x: number, z: number, o: { k?: 1 | -1; frame: number; seed?: number; arrows?: number; pool?: boolean; y?: number }): Actor => {
  const k = o.k ?? 1;
  return {
    at: [x, o.y ?? 0, z],
    shadow: 0.55,
    shadowLong: 2.2,
    draw: (p) => {
      const s = (p.ppm * 1.75) / HUMAN;
      return (
        <g transform={`translate(${p.x} ${p.y}) scale(${s})`}>
          {o.pool && <ellipse cx={-20 * k} cy={-4} rx={95} ry={16} fill="#7a1f1a" opacity={0.75} />}
          <g transform={`translate(${145 * k} -44) rotate(${-90 * k})`}>
            <Toon l={l} a={{ mood: "sad", mouth: "o", blink: 1, lArm: [95, 25], rArm: [20, 15] }} frame={o.frame} seed={o.seed} />
          </g>
          {Array.from({ length: o.arrows ?? 0 }).map((_, i) => {
            const ax = (30 - i * 46) * k;
            return (
              <g key={i} transform={`translate(${ax} -70) rotate(${(-28 + i * 22) * k})`}>
                <rect x={-2.5} y={-90} width={5} height={92} fill="#6b4429" />
                <path d="M 0 -92 l -9 -16 l 9 6 l 9 -6 z" fill="#f4efe3" />
              </g>
            );
          })}
        </g>
      );
    },
  };
};

export const fire = (at: V3, t: number, size = 1.1, seed = 0): Actor => ({ at, draw: (p) => <Flame p={p} t={t} size={size} seed={seed} /> });
export const smoke = (at: V3, t: number, seed: number, scale = 1, color?: string, opacity?: number): Actor => ({
  at,
  draw: (p) => <Smoke p={p} t={t} seed={seed} scale={scale} color={color} opacity={opacity} />,
});

// ---------- shots ----------
export type ShotCtx = { t: number; lt: number; dur: number; k: number; frame: number; lf: number; cue: (p: string, after?: number) => number; talk: (s: string) => number; start: number };
export type ShotDef = {
  at: string | number; // phrase (searched after the previous shot) or film seconds
  lead?: number; // cut this many seconds before the phrase (default 0.12)
  set: (c: ShotCtx) => React.ReactNode;
  sky?: SkyName;
  range?: RangeName;
  fog?: [number, number];
  cam: [Cam, Cam] | ((c: ShotCtx) => Cam);
  blur?: number;
  tint?: string;
  lights?: (c: ShotCtx) => React.ReactNode;
  actors?: (c: ShotCtx) => Actor[];
  over?: (c: ShotCtx, project: Projector) => React.ReactNode;
  labels?: (c: ShotCtx) => LabelSpec[];
  screen?: (c: ShotCtx) => React.ReactNode; // a full 2D shot instead of a Stage
};

export const resolveShots = (shots: ShotDef[], cue: (p: string, after?: number) => number) => {
  const out: { def: ShotDef; start: number }[] = [];
  let prev = 0;
  shots.forEach((def, i) => {
    const s = i === 0 ? 0 : typeof def.at === "number" ? def.at : Math.max(prev + 0.4, cue(def.at, prev) - (def.lead ?? 0.12));
    out.push({ def, start: s });
    prev = s;
  });
  return out;
};

export const ShotFilm: React.FC<{ shots: { def: ShotDef; start: number }[]; end: number; fps: number; cues: ReturnType<typeof makeCues>; from?: number }> = ({ shots, end, fps, cues, from = 0 }) => {
  const frame = useCurrentFrame() + Math.round(from * fps);
  const t = frame / fps;
  let i = 0;
  for (let k = 0; k < shots.length; k++) if (t >= shots[k].start) i = k;
  const { def, start } = shots[i];
  const stop = i + 1 < shots.length ? shots[i + 1].start : end;
  const dur = stop - start;
  const lt = t - start;
  const c: ShotCtx = { t, lt, dur, k: Math.min(1, lt / dur), frame, lf: Math.round(lt * fps), cue: cues.cue, talk: (s) => cues.talk(s, t), start };
  if (def.screen) return <>{def.screen(c)}</>;
  const cam = typeof def.cam === "function" ? def.cam(c) : camMix(def.cam[0], def.cam[1], c.k);
  return (
    <Stage
      cam={cam}
      t={t}
      fps={fps}
      sky={def.sky}
      range={def.range}
      fog={def.fog}
      blur={def.blur}
      tint={def.tint}
      world={def.set(c)}
      lights={def.lights?.(c)}
      actors={def.actors?.(c)}
      over={def.over ? (p) => def.over!(c, p) : undefined}
      labels={def.labels?.(c)}
    />
  );
};
