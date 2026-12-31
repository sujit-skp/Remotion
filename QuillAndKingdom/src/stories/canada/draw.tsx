// 002 Canada — pieces for the hand-built "draw" shots. Timing, camera stage, tags and the host come from 16 Baltic Fleet;
// this file (from 001 Cuba) adds this film's word times, framed photographs, lecterns, quote panels, folders.
// Characters are BIG here (user, 2026-12-28: "like Bazinga Reality … not the host"): s ≈ 1.25–1.4, feet at y ≈ 1070.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import type { BeanProps } from "../../kit/Bean";
import { Bean } from "../../kit/Bean";
import { P } from "../../branding/art";
import { NUM, TITLE } from "../../kit/ui";
import type { Ctx } from "../../kit/film";
import type { HostMood } from "../../branding/HostV4";
import { Chip, Defs, Narrator, Shadow, Stage, Tag, lerp, osc, popIn, ramp } from "../baltic/draw";
import { CAST } from "./cast";
import { IMG, beats, words } from "./kit";
import { INK, S } from "./props";
export { Chip, Defs, INK, NUM, Narrator, P, S, Stage, TITLE, Tag, lerp, osc, popIn, ramp };
export * from "./props";
export * from "./sets";

const nw = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
/** absolute voice time (s) of the `nth` word in beat `b` that starts with `word` */
export const wf = (b: number, word: string, nth = 0) => {
  const end = b + 1 < beats.length ? beats[b + 1].w0 : words.length;
  let n = 0;
  for (let i = beats[b].w0; i < end; i++) if (nw(String(words[i][2] ?? "")).startsWith(nw(word)) && n++ === nth) return words[i][0];
  throw new Error(`wf: "${word}" not in beat ${b}`);
};
/** a cast member with a ground shadow */
export const F: React.FC<Partial<Omit<BeanProps, "x" | "y">> & { k: string; x: number; y: number; s?: number }> = ({ k, x, y, s = 1.3, ...o }) => {
  const { name: _n, role: _r, scale = 1, ...l } = CAST[k];
  return <g><Shadow x={x} y={y} s={s * scale} /><Bean {...l} {...o} x={x} y={y} scale={s * scale} /></g>;
};

const WALL = "radial-gradient(ellipse at 45% 45%, #2f6d92 0%, #12304c 80%)";
const img = (n: string) => staticFile(`${IMG}/img/${n}`);
/** one real photograph in a gold frame, slow push, caption on top, the host beside it */
export const Photo: React.FC<{ c: Ctx; n: string; cap: string; sub?: string; w?: number; h?: number; x?: number; focus?: [number, number]; zoom?: number; mood?: HostMood; host?: boolean; children?: React.ReactNode }> = ({
  c, n, cap, sub, w = 1240, h = 840, x = 740, focus = [0.5, 0.45], zoom = 1.1, mood = "smug", host = true, children,
}) => {
  const z = 1 + (zoom - 1) * c.t * c.t * (3 - 2 * c.t);
  const W = Math.max(cap.length * 21, (sub ?? "").length * 12) + 80;
  const L = Math.max(20, Math.min(1900 - W, x - W / 2));
  const top = 566 - h / 2;
  return (
    <AbsoluteFill style={{ background: WALL }}>
      <div style={{ position: "absolute", left: x - w / 2 - 18, top: top - 18, width: w + 36, height: h + 36, background: "linear-gradient(135deg,#f7d36a,#b8862a)", boxShadow: "0 20px 60px rgba(0,0,0,0.6)", borderRadius: 6 }} />
      <div style={{ position: "absolute", left: x - w / 2, top, width: w, height: h, overflow: "hidden", background: "#111" }}>
        <Img src={img(n)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: `${focus[0] * 100}% ${focus[1] * 100}%`, transform: `scale(${z})`, transformOrigin: `${focus[0] * 100}% ${focus[1] * 100}%` }} />
      </div>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <g opacity={ramp(c.sec, 0.2)}>
          <rect x={L} y={16} width={W} height={sub ? 94 : 64} rx={10} fill={P.cream} stroke={INK} strokeWidth={4} />
          <text x={L + W / 2} y={58} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={29} fill={INK}>{cap}</text>
          {sub && <text x={L + W / 2} y={93} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={23} fill="#6b5536">{sub}</text>}
        </g>
        {children}
        {host && <Narrator c={c} mood={mood} scale={0.62} point={60} />}
      </svg>
    </AbsoluteFill>
  );
};

export type Pic = { n?: string; el?: React.ReactNode; x: number; y: number; w: number; h: number; rot?: number; cap: string; at: number; focus?: string };
/** several framed photographs on the wall, each popping in at its word (`el` = a drawing, 1920×1080 viewBox) */
export const Pics: React.FC<{ c: Ctx; items: Pic[]; title?: string; host?: HostMood; children?: React.ReactNode }> = ({ c, items, title, host, children }) => (
  <AbsoluteFill style={{ background: WALL }}>
    <AbsoluteFill style={{ transform: `scale(${1 + 0.035 * c.t})` }}>
      {items.map((p) => {
        const k = popIn(c.abs, p.at);
        return k <= 0 ? null : (
          <div key={p.cap} style={{ position: "absolute", left: p.x - p.w / 2, top: p.y - p.h / 2, width: p.w, transform: `rotate(${p.rot ?? 0}deg) scale(${k})`, background: "#fdf8ea", border: `5px solid ${INK}`, padding: 14, boxShadow: "0 14px 34px rgba(0,0,0,0.45)", boxSizing: "border-box" }}>
            <div style={{ height: p.h - 100, overflow: "hidden", background: "#111" }}>
              {p.n ? <Img src={img(p.n)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: p.focus ?? "50% 40%" }} /> : <svg width="100%" height="100%" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">{p.el}</svg>}
            </div>
            <div style={{ height: 58, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: TITLE, fontWeight: 900, fontSize: 28, color: INK, whiteSpace: "nowrap" }}>{p.cap}</div>
          </div>
        );
      })}
    </AbsoluteFill>
    <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      {title && <Tag x={960} y={82} text={title} o={ramp(c.abs, c.from + 0.1)} size={38} />}
      {children}
      {host && <Narrator c={c} mood={host} />}
    </svg>
  </AbsoluteFill>
);

/** a speaker's lectern; top edge about 330 above y */
export const Lectern: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string; mics?: boolean }> = ({ x, y, s = 1, c = "#7a4a28", label, mics = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...S}>
    {mics && [-112, 112].map((q) => <g key={q}><path d={`M ${q} -340 Q ${q} -372 ${q * 0.86} -384`} fill="none" strokeWidth={7} /><ellipse cx={q * 0.84} cy={-390} rx={12} ry={16} fill="#3a3a40" strokeWidth={4} /></g>)}
    <path d="M -150 -330 L 150 -330 L 122 0 L -122 0 Z" fill={c} /><path d="M -172 -352 L 172 -352 L 160 -318 L -160 -318 Z" fill="#a8693c" />
    {label && <><rect x={-108} y={-290} width={216} height={84} rx={8} fill={P.cream} /><text y={-228} textAnchor="middle" fontFamily={NUM} fontSize={label.length > 6 ? 40 : 58} fill={INK} stroke="none">{label}</text></>}
  </g>
);

/** somebody's own words on a card; `lines` appear at `at`, `who` = the source line under them */
export const Words: React.FC<{ c: Ctx; x: number; y: number; w: number; lines: string[]; at: number[]; who: string; size?: number; color?: string }> = ({ c, x, y, w, lines, at, who, size = 56, color = "#26508f" }) => {
  const h = lines.length * size * 1.28 + 130;
  return (
    <g opacity={ramp(c.abs, at[0] - 0.4, 0.3)} transform={`translate(${x} ${y})`}>
      <rect x={10} y={14} width={w} height={h} rx={18} fill="#000" opacity={0.25} /><rect width={w} height={h} rx={18} fill={P.cream} {...S} />
      <rect width={16} height={h} rx={8} fill={color} />
      {lines.map((l, i) => <text key={l} x={w / 2} y={50 + size * 0.8 + i * size * 1.28} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={color} opacity={ramp(c.abs, at[i] - 0.12, 0.25)}>{l}</text>)}
      <text x={w / 2} y={h - 26} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={27} fill="#6b5536">{who}</text>
    </g>
  );
};


/** `n` soldiers of one kind marching; they move `v` px a second (− = to the left) */
export const March: React.FC<{ c: Ctx; k: string; n: number; x: number; y: number; gap?: number; s?: number; v?: number; o?: Partial<BeanProps> }> = ({ c, k, n, x, y, gap = 210, s = 1.1, v = 60, o = {} }) => (
  <g>{Array.from({ length: n }, (_, i) => <F key={i} k={k} x={x + i * gap + v * c.sec} y={y + (i % 2) * 14} s={s} facing={v < 0 ? -1 : 1} walk={v === 0 ? undefined : c.sec * 7 + i * 1.1} {...o} />)}</g>
);
/** a big number or word that pops in on its own card */
export const Big: React.FC<{ c: Ctx; x: number; y: number; at: number; text: string; sub?: string; size?: number; color?: string }> = ({ c, x, y, at, text, sub, size = 130, color = "#b8332a" }) => {
  const k = popIn(c.abs, at); if (k <= 0) return null;
  const w = Math.max(text.length * size * 0.56, (sub ?? "").length * 21) + 80, h = size * 1.42 + (sub ? 62 : 20);
  return <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-w / 2 + 8} y={-h / 2 + 12} width={w} height={h} rx={16} fill="#000" opacity={0.25} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={16} fill={P.cream} {...S} /><text y={-h / 2 + size * 1.13} textAnchor="middle" fontFamily={NUM} fontSize={size} fill={color}>{text}</text>{sub && <text y={h / 2 - 28} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={29} fill={INK}>{sub}</text>}</g>;
};
/** a speech balloon with its tail pointing down at (x, y) */
export const Say: React.FC<{ c: Ctx; x: number; y: number; at: number; lines: string[]; size?: number; till?: number; dx?: number }> = ({ c, x, y, at, lines, size = 40, till, dx = 0 }) => {
  const k = popIn(c.abs, at) * (till ? 1 - ramp(c.abs, till, 0.25) : 1); if (k <= 0) return null;
  const w = Math.max(...lines.map((l) => l.length)) * size * 0.62 + 70, h = lines.length * size * 1.25 + 44;
  return <g transform={`translate(${x} ${y}) scale(${k})`}><g transform={`translate(${dx} 0)`}><path d={`M ${-w / 2 + 24} ${-h - 40} H ${w / 2 - 24} Q ${w / 2} ${-h - 40} ${w / 2} ${-h - 16} V -64 Q ${w / 2} -40 ${w / 2 - 24} -40 H ${28 - dx} L ${-dx} 0 L ${-22 - dx} -40 H ${-w / 2 + 24} Q ${-w / 2} -40 ${-w / 2} -64 V ${-h - 16} Q ${-w / 2} ${-h - 40} ${-w / 2 + 24} ${-h - 40} Z`} fill="#fff" {...S} />{lines.map((l, i) => <text key={l} y={-h - 2 + size * 0.75 + i * size * 1.25} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={INK}>{l}</text>)}</g></g>;
};
