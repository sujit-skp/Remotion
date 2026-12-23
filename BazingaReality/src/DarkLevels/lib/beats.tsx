// Story 17.3 (DarkLevels) copy of Story 17.2 src/LabTests/lib, itself a copy of Story 17.1 src/Dopamine/lib (itself from Story 17 Witness) — stories never import another story's folder.
// Story 17 (Witness) copy of Story 16 (Bed), itself a copy of Story 15 (Teeth) copy of src/SelfControl/lib — stories never import another story's folder.
// Beat helpers: a sequence chain with colour-fill transitions (MatchFill out of one place, reveal into the next, cut in the
// pause between sentences), a phone with any message, a framed mini-scene panel, and a list board whose rows tick/cross in on their words.
import React from "react";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { INK, O, PAL } from "./cast";
import { clamp01, pop } from "./kit";
import { MatchFill } from "./transitions";
import { Txt } from "./ui";
import { layered } from "./qa";

export type View = (now: number) => React.ReactNode;
export type Step = {
  /** last moment of this place (absolute s); the next step starts here */
  readonly until: number;
  readonly view: View;
  /** colour fill out of this place into the next (screen point x, y) */
  readonly fill?: { readonly color: string; readonly x?: number; readonly y?: number; readonly dur?: number };
};

/** Plays places one after another; a step with `fill` swells a colour disc over its last `dur` s and the next place is
 *  revealed out of the same colour over its first `dur` s. */
export const Chain: React.FC<{ readonly now: number; readonly steps: readonly Step[] }> = ({ now, steps }) => {
  let i = steps.findIndex((s) => now < s.until);
  if (i < 0) i = steps.length - 1;
  const s = steps[i];
  const f = s.fill;
  const prev = i > 0 ? steps[i - 1] : undefined;
  const pf = prev?.fill;
  if (f && i < steps.length - 1 && now > s.until - (f.dur ?? 0.7)) {
    return <MatchFill now={now} start={s.until - (f.dur ?? 0.7)} dur={f.dur ?? 0.7} x={f.x ?? 960} y={f.y ?? 540} color={f.color} mode="fill" from={s.view(now)} />;
  }
  if (prev && pf && now < prev.until + (pf.dur ?? 0.7)) {
    return <MatchFill now={now} start={prev.until} dur={pf.dur ?? 0.7} x={pf.x ?? 960} y={pf.y ?? 540} color={pf.color} mode="reveal" to={s.view(now)} />;
  }
  return <>{s.view(now)}</>;
};

/** Phone close-up (centre x, y) showing one incoming message from `from`; `p` types it, `o` fades the whole phone. */
const TextPhone0: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly p: number; readonly o?: number; readonly from: string; readonly msg: string; readonly time: string; readonly rot?: number; readonly reply?: string; readonly rp?: number; readonly dots?: number; readonly face?: number }> = ({
  x, y, s = 1, p, o = 1, from, msg, time, rot = 0, reply, rp = 0, dots = 0, face = 0,
}) => {
  if (o <= 0.01) return null;
  const n = Math.ceil(clamp01(p) * msg.length);
  const words = msg.split(" ");
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > 14) {
      lines.push(cur.trim());
      cur = w;
    } else cur = `${cur} ${w}`;
  }
  if (cur.trim()) lines.push(cur.trim());
  let used = 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={o}>
      <rect x={-190} y={-340} width={380} height={680} rx={48} fill={PAL.navy} {...O} strokeWidth={3} />
      <rect x={-166} y={-300} width={332} height={600} rx={24} fill={face > 0.5 ? "#1d2433" : "#f4f6fb"} {...O} />
      {face <= 0.5 && (
        <g>
          <Txt x={0} y={-250} t={time} size={40} color={PAL.navy} />
          <circle cx={-120} cy={-170} r={30} fill={PAL.coral} {...O} />
          <Txt x={-120} y={-158} t={from.slice(0, 1)} size={34} color={PAL.paper} />
          <Txt x={-74} y={-160} t={from} size={32} color={PAL.navy} anchor="start" />
          {p > 0.01 && (
            <g>
              <rect x={-150} y={-118} width={300} height={44 + lines.length * 46} rx={26} fill="#e2e6f0" {...O} />
              {lines.map((l, i) => {
                const vis = l.slice(0, Math.max(0, n - used));
                used += l.length + 1;
                return (
                  <text key={i} x={-128} y={-70 + i * 46} fontFamily={HAND_FONT} fontSize={38} fill={INK} stroke="none">
                    {vis}
                  </text>
                );
              })}
            </g>
          )}
          {dots > 0.01 && (
            <g opacity={dots}>
              <rect x={30} y={150} width={120} height={56} rx={26} fill="#7fb3d5" {...O} />
              {[0, 1, 2].map((k) => (
                <circle key={k} cx={62 + k * 28} cy={178} r={8} fill={PAL.paper} stroke="none" />
              ))}
            </g>
          )}
          {reply && rp > 0.01 && (
            <g opacity={clamp01(rp * 2)}>
              <rect x={-130} y={70} width={280} height={60 + Math.ceil(reply.length / 15) * 40} rx={24} fill="#3fc7dd" {...O} />
              {(reply.match(/.{1,15}(\s|$)/g) ?? [reply]).map((l, i) => (
                <text key={i} x={-110} y={114 + i * 40} fontFamily={HAND_FONT} fontSize={32} fill={INK} stroke="none">
                  {l.trim()}
                </text>
              ))}
            </g>
          )}
        </g>
      )}
    </g>
  );
};

/** A framed panel (screen or world space): paper frame + title strip, and a mini scene drawn in its own
 *  `vw`×`vh` viewBox (cover-fit). `p` pops it in (scale + fade). */
const Panel0: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly title?: string; readonly vw?: number; readonly vh?: number; readonly vx?: number; readonly vy?: number; readonly color?: string; readonly rot?: number; readonly children: React.ReactNode }> = ({
  x, y, w, h, p, title, vw = 1920, vh = 1080, vx = 0, vy = 0, color = "#fdf3dc", rot = 0, children,
}) => {
  if (p <= 0.01) return null;
  const k = 0.7 + 0.3 * Math.min(1, p);
  const th = title ? 60 : 0;
  return (
    <g transform={`translate(${x + w / 2} ${y + h / 2}) rotate(${rot}) scale(${k}) translate(${-w / 2} ${-h / 2})`} opacity={clamp01(p * 1.6)}>
      <rect x={8} y={10} width={w} height={h} rx={20} fill={INK} opacity={0.16} stroke="none" />
      <rect x={0} y={0} width={w} height={h} rx={20} fill={PAL.paper} {...O} strokeWidth={3} />
      <svg x={14} y={14 + th} width={w - 28} height={h - 28 - th} viewBox={`${vx} ${vy} ${vw} ${vh}`} preserveAspectRatio="xMidYMid slice" overflow="hidden">
        <rect x={vx - 200} y={vy - 200} width={vw + 400} height={vh + 400} fill={color} stroke="none" />
        <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" fill="none">
          {children}
        </g>
      </svg>
      <rect x={14} y={14 + th} width={w - 28} height={h - 28 - th} fill="none" {...O} />
      {title && <Txt x={w / 2} y={52} t={title} size={34} color={PAL.navy} />}
    </g>
  );
};

export type Row = { readonly t: string; readonly at: number; readonly mark?: "tick" | "cross"; readonly markAt?: number; readonly c?: string };
/** A list on a board or card: rows pop in at their times; an optional ✓/✗ disc lands at `markAt` (default: the row time). */
const ListRows0: React.FC<{ readonly now: number; readonly x: number; readonly y: number; readonly rows: readonly Row[]; readonly gap?: number; readonly size?: number; readonly color?: string; readonly hand?: boolean; readonly anchor?: "start" | "middle" }> = ({
  now, x, y, rows, gap = 78, size = 44, color = "#fdf6e3", hand, anchor = "start",
}) => (
  <g>
    {rows.map((r, i) => {
      const p = pop(now, r.at);
      if (p <= 0.01) return null;
      const m = r.mark ? pop(now, r.markAt ?? r.at) : 0;
      const yy = y + i * gap;
      return (
        <g key={r.t} opacity={clamp01(p * 1.6)} transform={`translate(${(1 - Math.min(1, p)) * -40} 0)`}>
          {r.mark && m > 0.01 && (
            <g transform={`translate(${anchor === "start" ? x - 44 : x - r.t.length * size * 0.32 - 50} ${yy - size * 0.34}) scale(${Math.min(1.15, m)})`}>
              <circle r={24} fill={r.mark === "tick" ? PAL.good : PAL.bad} {...O} />
              {r.mark === "tick" ? (
                <path d="M -11 0 L -3 9 L 12 -10" stroke={PAL.paper} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
              ) : (
                <path d="M -9 -9 L 9 9 M 9 -9 L -9 9" stroke={PAL.paper} strokeWidth={5} strokeLinecap="round" />
              )}
            </g>
          )}
          <text x={x} y={yy} textAnchor={anchor} fontFamily={hand ? HAND_FONT : TITLE_FONT} fontSize={size} fill={r.c ?? color} stroke="none">
            {r.t}
          </text>
        </g>
      );
    })}
  </g>
);

/** Strike-through line drawn across a text row (x0 → x1 at y) by `p`. */
export const Strike: React.FC<{ readonly x0: number; readonly x1: number; readonly y: number; readonly p: number; readonly c?: string }> = ({ x0, x1, y, p, c = PAL.coral }) =>
  p <= 0.01 ? null : <path d={`M ${x0} ${y} L ${x0 + (x1 - x0) * clamp01(p)} ${y + 4}`} stroke={c} strokeWidth={8} strokeLinecap="round" />;

/** A simple dial gauge: needle from 0 to `v` (0–1), label under it. Centre (x, y), radius r. */
const Gauge0: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly v: number; readonly label: string; readonly p: number }> = ({ x, y, r = 120, v, label, p }) => {
  if (p <= 0.01) return null;
  const a = Math.PI * (1 - clamp01(v));
  return (
    <g opacity={clamp01(p * 1.6)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * Math.min(1, p)})`}>
      <path d={`M ${-r - 20} 20 A ${r + 20} ${r + 20} 0 0 1 ${r + 20} 20 Z`} fill={PAL.paper} {...O} strokeWidth={2.6} />
      {[0, 1, 2].map((i) => {
        const a0 = Math.PI * (1 - i / 3);
        const a1 = Math.PI * (1 - (i + 1) / 3);
        return (
          <path key={i} d={`M ${Math.cos(a0) * r} ${-Math.sin(a0) * r} A ${r} ${r} 0 0 1 ${Math.cos(a1) * r} ${-Math.sin(a1) * r}`} stroke={[PAL.teal, PAL.mustard, PAL.coral][i]} strokeWidth={18} fill="none" />
        );
      })}
      <path d={`M 0 0 L ${Math.cos(a) * (r - 22)} ${-Math.sin(a) * (r - 22)}`} stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <circle r={12} fill={INK} />
      <Txt x={0} y={64} t={label} size={32} color={PAL.navy} />
    </g>
  );
};

/** Big title card in screen space (act openers): coloured band with the act number + title. */
const ActCard0: React.FC<{ readonly now: number; readonly at: number; readonly out: number; readonly n: string; readonly title: string; readonly color?: string }> = ({ now, at, out, n, title, color = PAL.teal }) => {
  const k = clamp01((now - at) / 0.5);
  const ko = 1 - clamp01((now - out) / 0.5);
  const s = k * k * (3 - 2 * k) * (ko * ko * (3 - 2 * ko));
  if (s <= 0.01) return null;
  const w = Math.max(520, title.length * 30 + 120);
  const x = 960 - w / 2;
  return (
    <g opacity={s} transform={`translate(0 ${(1 - s) * -24})`}>
      <rect x={x + 6} y={98} width={w} height={102} rx={24} fill={INK} opacity={0.16} stroke="none" />
      <rect x={x} y={94} width={w} height={102} rx={24} fill={PAL.paper} {...O} strokeWidth={3} />
      <rect x={x} y={94} width={w} height={38} rx={20} fill={color} {...O} strokeWidth={3} />
      <Txt x={960} y={123} t={n} size={28} color={PAL.paper} />
      <Txt x={960} y={182} t={title} size={48} color={PAL.navy} />
    </g>
  );
};

// QA layers (lib/qa.tsx): each of these is one overlay element
export const TextPhone = layered("overlay", TextPhone0);
export const Panel = layered("overlay", Panel0);
export const ListRows = layered("overlay", ListRows0);
export const Gauge = layered("overlay", Gauge0);
export const ActCard = layered("overlay", ActCard0);
