// 15 Persia (copied from 14 Ottoman Empire) — pieces for the hand-built "draw" shots: camera stage, chips/tags, timing helpers (copied from 10 Taiping);
// the sets and machines live in sets.tsx.
// Every figure in a scene does something (user, 2026-12-10): walk, carry, kneel, write, hammer, point, run…
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Bean, BeanProps } from "../../kit/Bean";
import { P } from "../../branding/art";
import { TITLE } from "../../kit/ui";
import type { Ctx } from "../../kit/film";
import { CAST } from "./cast";
import { IMG, beats, words } from "./kit";
import { INK, CxDefs } from "../boxer/sets";
import { Host } from "../../branding/HostV4";
import type { HostMood } from "../../branding/HostV4";
export * from "../boxer/sets";
export * from "../ottoman/setsOtt";
export * from "./setsPersia";

export type Look = Omit<BeanProps, "x" | "y">;
export const look = (k: keyof typeof CAST): Look => {
  // the cast's own scale (children) is NOT passed on: every shot sets the figure's size itself
  const { name: _n, role: _r, scale: _s, ...l } = CAST[k];
  return l;
};

// ---------------------------------------------------------------- timing
/** absolute voice time (s) of word `w` of beat `b` */
export const wt = (b: number, w = 0) => words[beats[b].w0 + w][0];
const nw = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
/** absolute voice time (s) of the `nth` word in beat `b` that starts with `word` (case/punctuation ignored) */
export const wf = (b: number, word: string, nth = 0) => {
  const end = b + 1 < beats.length ? beats[b + 1].w0 : words.length;
  let n = 0;
  for (let i = beats[b].w0; i < end; i++) if (nw(String(words[i][2] ?? "")).startsWith(nw(word)) && n++ === nth) return words[i][0];
  throw new Error(`wf: "${word}" not in beat ${b}`);
};
const sm = (x: number) => x * x * (3 - 2 * x);
/** 0→1 over `d` seconds from absolute time `a` (smoothstep) */
export const ramp = (now: number, a: number, d = 0.5) => sm(Math.min(1, Math.max(0, (now - a) / d)));
/** a value swinging a↔b with period `p` seconds */
export const osc = (sec: number, p: number, a: number, b: number, ph = 0) => a + (b - a) * (0.5 - 0.5 * Math.cos((2 * Math.PI * sec) / p + ph));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** a pop-in scale (overshoot) starting at absolute time a */
export const popIn = (now: number, a: number) => {
  const x = Math.min(1, Math.max(0, (now - a) / 0.35));
  return x <= 0 ? 0 : x * (1 + 0.15 * Math.sin(x * Math.PI));
};

// ---------------------------------------------------------------- stage + overlays
export const Defs: React.FC = () => (
  <defs>
    <linearGradient id="tpSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5fb4ef" />
      <stop offset="1" stopColor="#cdeefc" />
    </linearGradient>
    <linearGradient id="tpShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0.18} />
      <stop offset="0.3" stopColor="#000" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="tpGlow">
      <stop offset="0" stopColor="#fff2b0" stopOpacity={0.95} />
      <stop offset="1" stopColor="#f7bd2f" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tpLamp">
      <stop offset="0" stopColor="#ffd77a" stopOpacity={0.55} />
      <stop offset="1" stopColor="#ffb347" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="tpVig" cx="0.5" cy="0.45" r="0.75">
      <stop offset="0.6" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.3} />
    </radialGradient>
  </defs>
);

/** 1920×1080 svg with a slow camera push (zoom z0→z1 about `focus`) over the shot */
export const Stage: React.FC<{ c: Ctx; z0?: number; z1?: number; focus?: [number, number]; pan?: [number, number]; children: React.ReactNode; over?: React.ReactNode; vig?: boolean }> = ({
  c,
  z0 = 1,
  z1 = 1.06,
  focus = [960, 540],
  pan = [0, 0],
  children,
  over,
  vig = true,
}) => {
  const k = sm(c.t);
  const z = lerp(z0, z1, k);
  const [fx, fy] = focus;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <Defs />
        <CxDefs />
        <g transform={`translate(${fx + pan[0] * k} ${fy + pan[1] * k}) scale(${z}) translate(${-fx} ${-fy})`}>{children}</g>
        {vig && <rect width={1920} height={1080} fill="url(#tpVig)" />}
        {over}
      </svg>
    </AbsoluteFill>
  );
};

/** place/date chip, top-left */
export const Chip: React.FC<{ text: string; o?: number }> = ({ text, o = 1 }) => (
  <g opacity={o}>
    <rect x={60} y={50} width={text.length * 22.5 + 64} height={62} rx={12} fill={P.cream} stroke={INK} strokeWidth={4} />
    <text x={92} y={93} fontFamily={TITLE} fontWeight={900} fontSize={31} fill={INK}>
      {text}
    </text>
  </g>
);

/** small label (never on a head: put it at body level or above a hat with room) */
export const Tag: React.FC<{ x: number; y: number; text: string; o?: number; dark?: boolean; size?: number }> = ({ x, y, text, o = 1, dark = true, size = 26 }) => {
  if (o <= 0) return null;
  const w = text.length * size * 0.8 + 40;
  const cx = Math.min(1880 - w / 2, Math.max(40 + w / 2, x));
  return (
    <g opacity={o} transform={`translate(${cx} ${y}) scale(${0.85 + 0.15 * o})`}>
      <rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.55} rx={9} fill={dark ? INK : P.cream} stroke={dark ? P.goldLight : INK} strokeWidth={3} />
      <text x={0} y={size * 0.22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={dark ? P.goldLight : INK}>
        {text}
      </text>
    </g>
  );
};

export const Shadow: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <ellipse cx={x} cy={y} rx={88 * s} ry={14 * s} fill="#000" opacity={0.2} />;

/** a Bean with its ground shadow */
export const Fig: React.FC<Look & { x: number; y: number }> = (p) => (
  <g>
    {p.pose !== "sit" && <Shadow x={p.x} y={p.y} s={p.scale ?? 1} />}
    <Bean {...p} />
  </g>
);


// ---------------------------------------------------------------- the host inside a drawn scene (user, 2026-12-10:
// "host in the beginning … and then throughout the film time to time so that the viewer can relate that someone is
// explaining"). Lip-syncs to the narrator; walks in from the frame edge; put it in Stage's `over` so the camera push
// doesn't move him. Feet at (x, y); height ≈ 760 × scale to the scythe blade.
export const Narrator: React.FC<{ c: Ctx; x?: number; y?: number; scale?: number; mood?: HostMood; point?: number; side?: "l" | "r"; enter?: boolean }> = ({
  c, x, y = 1065, scale = 0.5, mood = "smug", point = 70, side = "r", enter = true,
}) => {
  const hx = x ?? (side === "r" ? 1790 : 130);
  const k = enter ? Math.min(1, c.sec / 0.6) : 1;
  const ease = 1 - (1 - k) * (1 - k);
  const off = (1 - ease) * (side === "r" ? 420 : -420);
  return (
    <g transform={`translate(${off} 0)`}>
      <ellipse cx={hx} cy={y} rx={70 * scale * 2} ry={12} fill="#000" opacity={0.18} />
      <Host x={hx} y={y} scale={scale} mood={mood} talk={c.talk} mouthShape={c.mouth ?? undefined} blink={c.blink} point={point} facing={side === "r" ? -1 : 1} />
    </g>
  );
};

// ---------------------------------------------------------------- a real photograph in a gold frame on a dark silk wall,
// the host beside it (archival images never full screen; host explains from the side). `img` under public/<imgRoot>/img/.
export const Photo: React.FC<{ c: Ctx; img: string; cap: string; sub?: string; w?: number; h?: number; x?: number; focus?: [number, number]; zoom?: number; host?: boolean; mood?: HostMood; children?: React.ReactNode }> = ({
  c, img, cap, sub, w = 760, h = 900, x = 760, focus = [0.5, 0.4], zoom = 1.12, host = true, mood = "smug", children,
}) => {
  const k = c.t * c.t * (3 - 2 * c.t);
  const z = 1 + (zoom - 1) * k;
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 45% 45%, #6a2a22 0%, #2a120e 75%)" }}>
      <div style={{ position: "absolute", left: x - w / 2 - 18, top: 540 - h / 2 + 10, width: w + 36, height: h + 36, background: "linear-gradient(135deg,#f7d36a,#b8862a)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)", borderRadius: 6 }} />
      <div style={{ position: "absolute", left: x - w / 2, top: 540 - h / 2 + 28, width: w, height: h, overflow: "hidden", background: "#111" }}>
        <Img src={staticFile(`${IMG}/img/${img}`)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`, transform: `scale(${z})`, transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%` }} />
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {(() => {
          const W = Math.max(cap.length * 20.5, (sub ?? "").length * 11.5) + 80;
          const L = Math.max(20, Math.min(1900 - W, x - W / 2));
          return (
            <g opacity={ramp(c.sec, 0.3)}>
              <rect x={L} y={14} width={W} height={sub ? 92 : 62} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
              <text x={L + W / 2} y={56} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={28} fill={INK}>{cap}</text>
              {sub && <text x={L + W / 2} y={90} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={22} fill="#6b5536">{sub}</text>}
            </g>
          );
        })()}
        {children}
        {host && <Narrator c={c} mood={mood} scale={0.62} point={60} />}
      </svg>
    </AbsoluteFill>
  );
};
