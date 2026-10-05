import React from "react";
import { HideCtx } from "../GoldenGoose/hide";
import { BASE, CHARS, FaceCtx, HEAD, Pose, SHADOW } from "./cast";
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
  readonly key: string;
}
export type Look = Pt | "cam" | Name | { at: Pt };
// Opts override anything the automatic acting sets. `id` lets a shot hold two actors with the same name (e.g. crowds).
export type Opts = Partial<Pose> & { s?: number; face?: number; lookAt?: Look; shadow?: boolean; z?: number; still?: boolean; auto?: boolean; id?: string };

const SEED: Record<Name, number> = {
  MAX: 1,
  EMMA: 2,
  MOM: 3,
  DAD: 4,
  WALLY: 5,
  LADY: 6,
  GRANDPA: 7,
  BOY: 8,
  GIRL: 9,
  DROPLET: 10,
  "MR DRIP": 11,
  MONSTER: 12,
  FLOWER: 13,
  "WASTE MONSTER": 14,
  "TINY DROP": 15,
};
// Characters that float or are too small to hop like people
const FLOATERS = new Set<Name>(["WALLY", "DROPLET", "TINY DROP"]);
const BIG = new Set<Name>(["MR DRIP", "MONSTER", "WASTE MONSTER"]);

export const headOf = (a: { name: Name; x: number; y: number; s: number; face?: number }): Pt => [a.x + 10 * a.s * (a.face ?? 1), a.y - HEAD[a.name] * a.s];

// Default scales for close sets (rooms, kingdom places)
export const DEFAULT_S: Record<Name, number> = {
  MAX: 1,
  EMMA: 1,
  MOM: 0.95,
  DAD: 0.95,
  WALLY: 1,
  LADY: 0.95,
  GRANDPA: 0.95,
  BOY: 1,
  GIRL: 1,
  DROPLET: 1,
  "MR DRIP": 1,
  MONSTER: 1,
  FLOWER: 1,
  "WASTE MONSTER": 1,
  "TINY DROP": 1,
};

// Builds the cast of one shot and fills in the automatic acting:
// blink, lip-sync, look at whoever is talking, expression from the line's style, a hop and a gesture on lines with "!".
export const stage = (t: number, list: [Name, number, number, Opts?][]): Actor[] => {
  const raw = list.map(([name, x, y, o = {}]) => ({ name, x, y, o, s: o.s ?? DEFAULT_S[name], face: o.face ?? 1 }));
  const speaker = raw.find((r) => isSpeaking(r.name, t));
  return raw.map(({ name, x, y, o, s, face }, i) => {
    const line = speakingLine(name, t);
    const p: Pose = { ...BASE, open: blink(t, SEED[name] + (o.id ? i * 3 : 0)), mouth: o.still ? 0 : talk(name, t) };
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
        p.droop = 0.4;
      } else if (/terrified|scared/.test(style)) {
        p.wide = 1;
        p.slant = 0.8;
        p.expr = "o";
      } else if (/whispering/.test(style)) {
        p.brow = 0.3;
        p.wide = 0.3;
      } else if (/unfriendly/.test(style)) {
        p.slant = -0.8;
        p.expr = "grin";
      } else if (/cheerful|hopeful|happy/.test(style)) p.brow = 0.35;
      if (line.text.includes("!")) p.hop = bump(since, 0, 0.32) * (BIG.has(name) ? 10 : FLOATERS.has(name) ? 26 : 18);
      if (FLOATERS.has(name)) p.squash = Math.sin(since * 9) * 0.12 * g;
      p.armR = 10 + g * (34 + Math.sin(t * 4.2) * 16);
      p.elbowR = 8 + g * 40;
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
              return r ? headOf(r) : [x + face * 300, y - 200];
            })();
      const [hx, hy] = headOf({ name, x, y, s, face });
      const dx = (tp[0] - hx) * face;
      const dy = tp[1] - hy;
      const d = Math.hypot(dx, dy) || 1;
      look = [dx / d, Math.max(-1, Math.min(1, (dy / d) * 1.4))];
    }
    const skip = new Set(["s", "face", "lookAt", "shadow", "z", "still", "auto", "id"]);
    const pose = Object.fromEntries(Object.entries(o).filter(([k, v]) => v !== undefined && !skip.has(k))) as Partial<Pose>;
    return { name, x, y, s, face, shadow: o.shadow ?? SHADOW[name] > 0, z: o.z ?? y, key: o.id ?? name, pose: { ...p, look, ...pose } };
  });
};

export const ActorView: React.FC<{ readonly a: Actor; readonly t: number }> = ({ a, t }) => {
  const hidden = React.useContext(HideCtx);
  if (hidden) return null;
  const p = a.pose;
  const Body = CHARS[a.name];
  const wsh = SHADOW[a.name] || 60;
  return (
    <g transform={`translate(${a.x} ${a.y})`}>
      {a.shadow && <ellipse cx={0} cy={4} rx={wsh * a.s * (1 - clamp01(p.hop / 300) * 0.5)} ry={wsh * 0.14 * a.s} fill="#1d3a5a" opacity={0.16} />}
      <g transform={`scale(${a.s * a.face} ${a.s})`}>
        <FaceCtx.Provider value={a.face}>
          <Body t={t + SEED[a.name] * 0.37} p={p} />
        </FaceCtx.Provider>
      </g>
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
        <ActorView key={a.key} a={a} t={t} />
      ))}
  </>
);
