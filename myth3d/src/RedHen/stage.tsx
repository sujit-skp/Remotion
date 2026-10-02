import React from "react";
import { BASE, Cat, Chick, Duck, Hen, Owl, Pig, Pose } from "./cast";
import { Pt, blink, bump, clamp01, ease, mix, ramp, track } from "./theme";
import { Name, isSpeaking, lineAt, speakingLine, talk } from "./timing";

// ---------------------------------------------------------------- actors
export interface Actor {
  readonly name: Name;
  readonly x: number;
  readonly y: number;
  readonly s: number;
  readonly face: number;
  readonly pose: Pose;
  readonly shadow: boolean;
  readonly z: number;
}

export type Look = Pt | "cam" | Name | { at: Pt };
export type Opts = Partial<Pose> & { s?: number; face?: number; lookAt?: Look; shadow?: boolean; z?: number; still?: boolean };

const SEED: Record<Name, number> = { RUBY: 1, PIP: 2, POPPY: 3, BENNY: 4, DAISY: 5, MILO: 6, OWL: 7 };
const HEAD: Record<Name, number> = { RUBY: 205, PIP: 60, POPPY: 60, BENNY: 215, DAISY: 195, MILO: 190, OWL: 130 };
export const headOf = (a: { name: Name; x: number; y: number; s: number }): Pt => [a.x, a.y - HEAD[a.name] * a.s];

// Builds the cast of one shot, then fills in the automatic acting:
// blink, lip-sync, look at whoever is talking, expression from the line's style, a hop and a gesture on lines with "!".
export const stage = (t: number, list: [Name, number, number, Opts?][]): Actor[] => {
  const raw = list.map(([name, x, y, o = {}]) => ({ name, x, y, o, s: o.s ?? (name === "PIP" || name === "POPPY" ? 0.95 : 0.9) }));
  const speaker = raw.find((r) => isSpeaking(r.name, t));
  return raw.map(({ name, x, y, o, s }) => {
    const face = o.face ?? 1;
    const line = speakingLine(name, t);
    const mouth = o.still ? 0 : talk(name, t);
    const style = line?.style ?? "";
    const p: Pose = { ...BASE, open: blink(t, SEED[name]), mouth };
    if (line) {
      const since = t - line.start;
      if (/excited|shouting/.test(style)) {
        p.wide = 0.5;
        p.brow = 0.6;
        p.expr = "grin";
      } else if (/sad/.test(style)) {
        p.expr = "sad";
        p.slant = 1;
      } else if (/terrified/.test(style)) {
        p.wide = 1;
        p.slant = 0.8;
        p.expr = "o";
      } else if (/cheerful|hopeful/.test(style)) p.brow = 0.35;
      if (line.text.includes("!")) p.hop = bump(since, 0, 0.32) * 16;
      const g = clamp01(since / 0.3) * clamp01((line.end - t) / 0.3);
      p.armR = 12 + g * (24 + Math.sin(t * 4.2) * 14);
      p.tilt = Math.sin(t * 2.1) * 4 * g;
    }
    // Gaze: an explicit target, else the speaker, else ahead
    let look: Pt = [0.35, 0.05];
    const target = o.lookAt ?? (speaker && speaker.name !== name ? speaker.name : undefined);
    if (target === "cam") look = [0, 0.1];
    else if (Array.isArray(target)) look = target;
    else if (target) {
      const tp: Pt =
        typeof target === "object"
          ? target.at
          : (() => {
              const r = raw.find((q) => q.name === target);
              return r ? headOf({ name: r.name, x: r.x, y: r.y, s: r.s }) : [x + face * 300, y - 200];
            })();
      const [hx, hy] = headOf({ name, x, y, s });
      const dx = (tp[0] - hx) * face;
      const dy = tp[1] - hy;
      const d = Math.hypot(dx, dy) || 1;
      look = [dx / d, Math.max(-1, Math.min(1, (dy / d) * 1.4))];
    }
    const skip = new Set(["s", "face", "lookAt", "shadow", "z", "still"]);
    const pose = Object.fromEntries(Object.entries(o).filter(([k, v]) => v !== undefined && !skip.has(k))) as Partial<Pose>;
    return { name, x, y, s, face, shadow: o.shadow ?? true, z: o.z ?? y, pose: { ...p, look, ...pose } };
  });
};

export const ActorView: React.FC<{ readonly a: Actor; readonly t: number }> = ({ a, t }) => {
  const { pose: p } = a;
  const body =
    a.name === "RUBY" ? (
      <Hen t={t} p={p} />
    ) : a.name === "PIP" ? (
      <Chick t={t} p={p} />
    ) : a.name === "POPPY" ? (
      <Chick t={t + 0.7} p={p} girl />
    ) : a.name === "BENNY" ? (
      <Pig t={t} p={p} />
    ) : a.name === "DAISY" ? (
      <Duck t={t} p={p} />
    ) : a.name === "MILO" ? (
      <Cat t={t} p={p} />
    ) : (
      <Owl t={t} p={p} />
    );
  const wsh = a.name === "PIP" || a.name === "POPPY" ? 46 : a.name === "OWL" ? 0 : 92;
  return (
    <g transform={`translate(${a.x} ${a.y})`} data-actor={`${a.name} ${(a.s * HEAD[a.name]).toFixed(0)}`}>
      {a.shadow && wsh > 0 && <ellipse cx={0} cy={4} rx={wsh * a.s * (1 - clamp01(p.hop / 300) * 0.5)} ry={14 * a.s} fill="#2a4a1a" opacity={0.18} />}
      <g transform={`scale(${a.s * a.face} ${a.s})`}>{body}</g>
    </g>
  );
};

// Draw actors back-to-front
export const Actors: React.FC<{ readonly list: Actor[]; readonly t: number; readonly only?: (a: Actor) => boolean }> = ({ list, t, only }) => (
  <>
    {[...list]
      .filter((a) => (only ? only(a) : true))
      .sort((a, b) => a.z - b.z)
      .map((a) => (
        <ActorView key={a.name} a={a} t={t} />
      ))}
  </>
);

// A walker through [time, x] keys: position, walk amount from speed, feet phase from distance, facing from direction
export const walker = (t: number, keys: [number, number][], stepLen = 34) => {
  const x = track(t, keys);
  const dt = 1 / 30;
  const v = (track(t + dt, keys) - track(t - dt, keys)) / (2 * dt);
  const walk = clamp01(Math.abs(v) / 90);
  let face = 1;
  // face the direction of the current (or last) move
  for (let i = 0; i < keys.length - 1; i++) {
    if (t >= keys[i][0] && keys[i + 1][1] !== keys[i][1]) face = keys[i + 1][1] > keys[i][1] ? 1 : -1;
  }
  return { x, walk, phase: (x / stepLen) * Math.PI * 0.5 * Math.sign(face || 1), face, v };
};

// ---------------------------------------------------------------- camera
export interface Cam {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}
// Keys with the same time make a hard cut
export const camAt = (t: number, keys: [number, Cam][]): Cam => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, a] = keys[i];
    const [tb, b] = keys[i + 1];
    if (t <= tb) {
      if (tb - ta < 1e-3) return b;
      const u = ease(ramp(t, ta, tb));
      return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: mix(a.z, b.z, u) };
    }
  }
  return keys[keys.length - 1][1];
};
// A little handheld drift so still shots breathe
export const drift = (c: Cam, t: number, amt = 1): Cam => ({ x: c.x + Math.sin(t * 0.37) * 6 * amt, y: c.y + Math.sin(t * 0.29 + 1) * 4 * amt, z: c.z * (1 + Math.sin(t * 0.21) * 0.004 * amt) });

// The frame the scenes are drawn into. The film is 1920x1080; vertical shorts use 1080x1920, pulled back
// (zoom < 1) and lifted (dy < 0) so the whole action fits a tall screen with sky above and grass below.
export interface View {
  readonly w: number;
  readonly h: number;
  readonly zoom: number;
  readonly dy: number;
  readonly safeTop: number; // px kept clear at the top for a title laid over the scene
}
export const LANDSCAPE: View = { w: 1920, h: 1080, zoom: 1, dy: 0, safeTop: 0 };
export const VERTICAL: View = { w: 1080, h: 1920, zoom: 0.8, dy: -110, safeTop: 380 };
export const ViewCtx = React.createContext<View>(LANDSCAPE);
export const useView = () => React.useContext(ViewCtx);

// Parallax layer: p = 1 moves with the world, smaller p is farther away
export const Layer: React.FC<{ readonly cam: Cam; readonly p: number; readonly children: React.ReactNode }> = ({ cam, p, children }) => {
  const v = useView();
  const z = 1 + (cam.z * v.zoom - 1) * p;
  const cx = 960 + (cam.x - 960) * p;
  const cy = 540 + (cam.y + v.dy / v.zoom - 540) * p;
  return <g transform={`translate(${v.w / 2} ${v.h / 2}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};

// Is the narrator (or anyone) talking right now
export const anyLine = (t: number) => lineAt(t);
