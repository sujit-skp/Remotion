// 003 Finland — pieces for the hand-built "draw" shots. Timing, camera stage, tags and the host come from 16 Baltic Fleet;
// this file (from 001 Cuba) adds this film's word times, framed photographs, lecterns, quote panels, folders.
// Characters are BIG here (user, 2026-12-28: "like Bazinga Reality … not the host"): s ≈ 1.25–1.4, feet at y ≈ 1070.
import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import type { BeanProps } from "../../kit/Bean";
import { P } from "../../branding/art";
import { NUM, TITLE } from "../../kit/ui";
import type { Ctx } from "../../kit/film";
import type { HostMood } from "../../branding/HostV4";
import { Chip, Defs, Narrator, Stage, Tag, lerp, osc, popIn, ramp } from "../baltic/draw";
import { F } from "./figure";
import { IMG, beats, words } from "./kit";
import { INK, S, SecretFile as SecretFileP } from "./props";
export { Chip, Defs, F, INK, NUM, Narrator, P, S, Stage, TITLE, Tag, lerp, osc, popIn, ramp };
export * from "./props";
export { Country } from "../canada/sets";
export * from "./sets";

const nw = (x: string) => x.toLowerCase().replace(/[^a-z0-9']/g, "");
/** absolute voice time (s) of the `nth` word in beat `b` that starts with `word` */
export const wf = (b: number, word: string, nth = 0) => {
  const end = b + 1 < beats.length ? beats[b + 1].w0 : words.length;
  let n = 0;
  for (let i = beats[b].w0; i < end; i++) if (nw(String(words[i][2] ?? "")).startsWith(nw(word)) && n++ === nth) return words[i][0];
  throw new Error(`wf: "${word}" not in beat ${b}`);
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
// ---------------------------------------------------------------- this film's shorthand
import { KremlinRoom, Office, Study, Archive, Panel, Table as Tbl } from "./sets";
/** the Kremlin negotiating table with people behind it; `front` = things lying on the table */
export const Talk: React.FC<{ map?: boolean; night?: boolean; children: React.ReactNode; front?: React.ReactNode }> = ({ map, night, children, front }) => <g><KremlinRoom table={false} map={map} night={night} />{children}<Tbl y={900} x0={160} x1={1760} c="#7a3f24" top="#2f7a4a" />{front}</g>;
/** Zhdanov's office with him behind the desk */
export const Bureau: React.FC<{ winter?: boolean; children: React.ReactNode; front?: React.ReactNode }> = ({ winter, children, front }) => <g><Office desk={false} winter={winter} />{children}<Tbl y={890} x0={420} x1={1500} c="#5a3222" top="#7a4a2c" />{front}</g>;
/** the president's study, him behind the desk */
export const Pres: React.FC<{ noflag?: boolean; children: React.ReactNode; front?: React.ReactNode }> = ({ noflag, children, front }) => <g><Study flag={noflag ? "none" : "fi"} />{children}<Tbl y={900} x0={460} x1={1460} c="#5a3222" top="#8a5230" />{front}</g>;
/** the archive reading room */
export const Reading: React.FC<{ children: React.ReactNode; front?: React.ReactNode }> = ({ children, front }) => <g><Archive />{children}<Tbl y={900} x0={380} x1={1540} c="#7a4a2c" top="#a8693c" />{front}</g>;
/** a plain panelled room with a long table */
export const Cabinet: React.FC<{ c?: string; c2?: string; dado?: string; back?: React.ReactNode; children: React.ReactNode; front?: React.ReactNode }> = ({ c = "#3f6a8a", c2 = "#4a7898", dado = "#6a4a34", back, children, front }) => <g><Panel c={c} c2={c2} dado={dado} floor="#7a5a44" />{back}{children}<Tbl y={910} x0={160} x1={1760} c="#6a4228" top="#9a6238" />{front}</g>;
/** a small real photograph pinned inside a drawn scene; [cx, cy] = the point of the picture (fractions) in the middle, `z` = how far in */
export const Snap: React.FC<{ n: string; ar: number; x: number; y: number; w: number; h: number; cx?: number; cy?: number; z?: number; rot?: number; cap?: string; k?: number }> = ({ n, ar, x, y, w, h, cx = 0.5, cy = 0.4, z = 1, rot = 0, cap, k = 1 }) => {
  if (k <= 0) return null;
  const iw = Math.max(w, h * ar) * z, ih = iw / ar, l = Math.min(0, Math.max(w - iw, w / 2 - cx * iw)), t = Math.min(0, Math.max(h - ih, h / 2 - cy * ih)), id = `sn${n.replace(/\W/g, "")}${Math.round(x)}`, b = cap ? 58 : 14;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(${-w / 2} ${-h / 2})`}><clipPath id={id}><rect width={w} height={h} /></clipPath><rect x={-4} y={-4} width={w + 24} height={h + b + 16} fill="#000" opacity={0.25} /><rect x={-14} y={-14} width={w + 28} height={h + 14 + b} rx={6} fill="#fdf8ea" {...S} /><g clipPath={`url(#${id})`}><image href={img(n)} x={l} y={t} width={iw} height={ih} preserveAspectRatio="none" /></g>{cap && <text x={w / 2} y={h + 38} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={25} fill={INK}>{cap}</text>}</g>;
};
/** the crack of 1918 through the snow; k = 0 closed → 1 wide open */
export const Crack: React.FC<{ k: number }> = ({ k }) => { const g = 26 + 150 * k; return k <= 0.02 ? null : <path d={`M 948 862 L ${952 - g * 0.16} 892 L ${972 - g * 0.12} 918 L ${940 - g * 0.32} 958 L ${962 - g * 0.3} 990 L ${925 - g * 0.55} 1042 L ${946 - g * 0.6} 1084 L ${900 - g} 1200 H ${1020 + g} L ${985 + g * 0.55} 1090 L ${1004 + g * 0.45} 1040 L ${966 + g * 0.34} 996 L ${984 + g * 0.26} 954 L ${958 + g * 0.16} 920 L ${972 + g * 0.08} 890 L 962 862 Z`} fill="#26304a" {...S} opacity={Math.min(1, k * 4)} />; };
/** a wire fence on posts, on the ground line y */
export const Fence: React.FC<{ y: number; h?: number }> = ({ y, h = 230 }) => <g {...S}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 240 - 20} y={y - h} width={24} height={h} fill="#6a4a34" />)}{[0.9, 0.66, 0.42, 0.18].map((q) => <path key={q} d={`M -60 ${y - h * q} H 1980`} strokeWidth={4} stroke="#4a4f5a" />)}</g>;
/** a red stamp that slams down; k = 0→1 */
export const Stamp: React.FC<{ x: number; y: number; t: string; k: number; size?: number; rot?: number; c?: string }> = ({ x, y, t, k, size = 46, rot = -8, c = "#c8262c" }) => { const w = t.length * size * 0.78 + 60; return k <= 0 ? null : <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${lerp(2, 1, k)})`} opacity={k}><rect x={-w / 2} y={-size * 0.95} width={w} height={size * 1.8} rx={10} fill="#fffdf6" stroke={c} strokeWidth={8} /><text y={size * 0.36} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={size} fill={c}>{t}</text></g>; };
/** Stalin's shelf, with somebody or something sitting on it at (1210, 560) */
export const Shelf: React.FC<{ children?: React.ReactNode }> = ({ children }) => <g><Panel c="#3f7a62" c2="#4b8a70" dado="#8a4f2c" floor="#7a3a2a" /><g {...S}><rect x={860} y={556} width={920} height={34} fill="#8a5230" /><path d="M 930 590 V 660 L 1010 590 M 1700 590 V 660 L 1620 590" fill="none" strokeWidth={12} />{[["#c98f52", 940], ["#7a4a86", 1500], ["#c8962e", 1640]].map(([q, bx]) => <g key={bx}><rect x={bx as number} y={436} width={112} height={120} rx={5} fill={q as string} /><rect x={(bx as number) + 18} y={470} width={76} height={40} fill="#fdf6e2" strokeWidth={4} /></g>)}</g>{children}</g>;
/** the darkest card of the film: one candle, quiet lines that appear when they are spoken: [text, small text, time] */
export const Candle: React.FC<{ c: Ctx; lines: [string, string, number][] }> = ({ c, lines }) => { const f = 1 + 0.06 * Math.sin(c.sec * 9) * Math.sin(c.sec * 3.7); return <Stage c={c} z0={1} z1={1.04} focus={[960, 600]} vig={false}><rect x={-60} y={-60} width={2040} height={1200} fill="#14110f" /><circle cx={960} cy={800} r={330 * f} fill="url(#tpLamp)" /><rect x={932} y={820} width={56} height={170} rx={6} fill="#efe6d2" /><path d={`M 960 ${712 - 8 * f} Q 986 768 960 798 Q 934 768 960 ${712 - 8 * f} Z`} fill="#ffb347" /><path d="M 960 752 Q 971 776 960 792 Q 949 776 960 752 Z" fill="#fff3c4" />{lines.map(([t, u, at], i) => <g key={t} opacity={ramp(c.abs, at, 0.7)} transform={`translate(960 ${190 + i * 172})`}><text textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={92} fill="#f4ead2">{t}</text><text y={52} textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize={36} fill="#c9b994">{u}</text></g>)}</Stage>; };

/** a drawn picture in a frame (contents in 1920×1080 units, scaled to fit `w`; 16:9), centred on (x, y) */
export const Frame: React.FC<{ x: number; y: number; w: number; id: string; cap?: string; k?: number; rot?: number; grey?: boolean; children: React.ReactNode }> = ({ x, y, w, id, cap, k = 1, rot = 0, grey, children }) => {
  if (k <= 0) return null;
  const h = (w * 9) / 16;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k}) translate(${-w / 2} ${-h / 2})`}><clipPath id={id}><rect width={w} height={h} /></clipPath><rect x={-6} y={-2} width={w + 30} height={h + (cap ? 84 : 30)} fill="#000" opacity={0.25} /><rect x={-16} y={-16} width={w + 32} height={h + (cap ? 86 : 32)} rx={6} fill="#fdf8ea" {...S} /><g clipPath={`url(#${id})`} style={grey ? { filter: "grayscale(1)" } : undefined}><g transform={`scale(${w / 1920})`}>{children}</g></g><rect width={w} height={h} fill="none" {...S} strokeWidth={4} />{cap && <text x={w / 2} y={h + 46} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={INK}>{cap}</text>}</g>;
};
/** the scale of Chapter 13: the plan on the left pan, the reasons not to on the right; `n` 0→4 reasons lie on it */
export const Balance: React.FC<{ n: number; items?: string[] }> = ({ n, items = ["THE MAP", "WINTER 1940", "THE NEIGHBORS", "A GOVERNMENT"] }) => {
  const a = ((-5 + 4.2 * n) * Math.PI) / 180, dx = 440 * Math.cos(a), dy = 440 * Math.sin(a), Y = 290;
  const pan = (x: number, y: number, front: React.ReactNode, t: string) => <g transform={`translate(${x} ${y})`} {...S}><path d="M 0 0 L -186 440 M 0 0 L 186 440" strokeWidth={5} />{front}<path d="M -216 440 H 216 Q 180 516 0 516 Q -180 516 -216 440 Z" fill="#e8b84a" /><text y={490} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={36} fill={INK} stroke="none">{t}</text></g>;
  return <g><g {...S}><path d="M 790 1060 H 1130 L 1070 1010 H 850 Z" fill="#c8962e" /><path d={`M 942 1010 L 948 ${Y} H 972 L 978 1010 Z`} fill="#e8b84a" /><path d={`M ${960 - dx} ${Y - dy} L ${960 + dx} ${Y + dy}`} strokeWidth={34} /><path d={`M ${960 - dx} ${Y - dy} L ${960 + dx} ${Y + dy}`} stroke="#e8b84a" strokeWidth={21} /><circle cx={960} cy={Y} r={34} fill="#f7d36a" /></g>
    {pan(960 - dx, Y - dy, <SecretFileP x={-96} y={196} s={0.31} title={["OCCUPY", "FINLAND"]} year="1944" />, "TAKE IT")}
    {pan(960 + dx, Y + dy, <g>{items.map((t, i) => { const k = Math.min(1, Math.max(0, n - i)); return k <= 0 ? null : <g key={t} transform={`translate(0 ${440 - i * 70 - 260 * (1 - k)})`} opacity={Math.min(1, k * 3)}><rect x={-166} y={-68} width={332} height={66} rx={8} fill={["#5f9ac8", "#dfe9f5", "#e8c25a", "#8cc07a"][i]} /><text y={-22} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={32} fill={INK} stroke="none">{t}</text></g>; })}</g>, "LEAVE IT")}</g>;
};
