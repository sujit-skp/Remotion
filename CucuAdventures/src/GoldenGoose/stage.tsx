import React from "react";
import { HideCtx } from "./hide";
import { BASE, Goose, Jack, LOOKS, Person, Pose, goldieHead } from "./cast";
import { Pt, blink, bump, clamp01 } from "./theme";
import { Name, isSpeaking, speakingLine, talk } from "./timing";

// Camera, parallax layers, views and the walker are shared with the Red Hen film
export { Layer, LANDSCAPE, VERTICAL, ViewCtx, camAt, drift, useView, walker } from "../RedHen/stage";
export type { Cam, View } from "../RedHen/stage";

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
export type Opts = Partial<Pose> & { s?: number; face?: number; lookAt?: Look; shadow?: boolean; z?: number; still?: boolean; auto?: boolean };

const SEED: Record<Name, number> = { JACK: 1, GOLDIE: 2, HENRY: 3, GOLDSMITH: 4, EMMA: 5, NOAH: 6, LILY: 7 };
const headY: Record<Name, number> = { JACK: 432, GOLDIE: 230, HENRY: 420, GOLDSMITH: 420, EMMA: 300, NOAH: 300, LILY: 300 };
export const headOf = (a: { name: Name; x: number; y: number; s: number; face?: number }): Pt => {
  if (a.name === "GOLDIE") {
    const [hx, hy] = goldieHead(BASE);
    return [a.x + hx * a.s * (a.face ?? 1), a.y + hy * a.s];
  }
  return [a.x + 14 * a.s * (a.face ?? 1), a.y - headY[a.name] * a.s];
};

// Builds the cast of one shot and fills in the automatic acting:
// blink, lip-sync, look at whoever is talking, expression from the line's style, a hop and a gesture on lines with "!".
// Default scales for close sets (barn, shop, kitchen); on the wide farm use FARM_S from world.tsx
export const DEFAULT_S: Record<Name, number> = { JACK: 0.9, GOLDIE: 0.95, HENRY: 0.9, GOLDSMITH: 0.9, EMMA: 0.95, NOAH: 0.95, LILY: 0.95 };

export const stage = (t: number, list: [Name, number, number, Opts?][]): Actor[] => {
  const raw = list.map(([name, x, y, o = {}]) => ({ name, x, y, o, s: o.s ?? DEFAULT_S[name], face: o.face ?? 1 }));
  const speaker = raw.find((r) => isSpeaking(r.name, t));
  return raw.map(({ name, x, y, o, s, face }) => {
    const line = speakingLine(name, t);
    const p: Pose = { ...BASE, open: blink(t, SEED[name]), mouth: o.still ? 0 : talk(name, t) };
    if (line && o.auto !== false) {
      const style = line.style ?? "";
      const since = t - line.start;
      const g = clamp01(since / 0.3) * clamp01((line.end - t) / 0.3);
      if (/excited|shouting/.test(style)) {
        p.wide = 0.5;
        p.brow = 0.6;
        p.expr = "grin";
      } else if (/sad/.test(style)) {
        p.expr = "sad";
        p.slant = 1;
        p.droop = name === "GOLDIE" ? 0.6 : 0;
      } else if (/terrified|scared/.test(style)) {
        p.wide = 1;
        p.slant = 0.8;
        p.expr = "o";
      } else if (/whispering/.test(style)) {
        p.brow = 0.3;
        p.wide = 0.3;
      } else if (/cheerful|hopeful|happy/.test(style)) p.brow = 0.35;
      if (name === "GOLDIE") {
        // honks: a little stretch on every honk, flapping when happy or scared
        p.neck = /sad/.test(style) ? -0.6 : 0.35 * g;
        p.flap = /happy|scared/.test(style) ? g * 0.8 : 0;
        p.happy = /happy/.test(style) && p.mouth < 0.4;
        if (/ask/.test(style)) p.tilt = -18 * g;
      } else {
        if (line.text.includes("!")) p.hop = bump(since, 0, 0.32) * 18;
        p.armR = 10 + g * (34 + Math.sin(t * 4.2) * 16);
        p.elbowR = 8 + g * 40;
        p.tilt = Math.sin(t * 2.1) * 4 * g;
      }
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
              return r ? headOf(r) : [x + face * 300, y - 200];
            })();
      const [hx, hy] = headOf({ name, x, y, s, face });
      const dx = (tp[0] - hx) * face;
      const dy = tp[1] - hy;
      const d = Math.hypot(dx, dy) || 1;
      look = [dx / d, Math.max(-1, Math.min(1, (dy / d) * 1.4))];
    }
    const skip = new Set(["s", "face", "lookAt", "shadow", "z", "still", "auto"]);
    const pose = Object.fromEntries(Object.entries(o).filter(([k, v]) => v !== undefined && !skip.has(k))) as Partial<Pose>;
    return { name, x, y, s, face, shadow: o.shadow ?? true, z: o.z ?? y, pose: { ...p, look, ...pose } };
  });
};

export const ActorView: React.FC<{ readonly a: Actor; readonly t: number }> = ({ a, t }) => {
  const hidden = React.useContext(HideCtx);
  const p = a.pose;
  if (hidden) return null;
  const body = a.name === "GOLDIE" ? <Goose t={t} p={p} /> : a.name === "JACK" ? <Jack t={t} p={p} /> : <Person t={t + SEED[a.name]} p={p} look={LOOKS[a.name]} />;
  const wsh = a.name === "GOLDIE" ? 100 : a.name === "EMMA" || a.name === "NOAH" || a.name === "LILY" ? 80 : 110;
  return (
    <g transform={`translate(${a.x} ${a.y})`}>
      {a.shadow && <ellipse cx={0} cy={4} rx={wsh * a.s * (1 - clamp01(p.hop / 300) * 0.5)} ry={15 * a.s} fill="#2a4a1a" opacity={0.18} />}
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
