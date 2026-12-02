// Story 16 (Bed) — Parts 13–17 pieces (Claude, 2026-12-02).
//  Every world here is a row of wall boards ("stations", 1520 wide, 1850 apart → a held shot at zoom 1.1 never shows a
//  sliver of the neighbouring board) with one neon tube per board. Each act lists its beats as data (`Beats`): texts,
//  chips, cards, Flow clips and props, each with an in/out time, so the act files stay short and every beat lands on
//  its words.
import React from "react";
import { INK, O, PAL } from "./cast";
import { MaskedClip } from "./clip";
import { T, textW } from "./common";
import { clamp01, ease, lerp, Mark, pop } from "./kit";
import { NeonGroup, NeonProp, rectProp } from "./neon";
import { Floor, Wall } from "./places";
import { L } from "./qa";
import { Pose, lerpPose } from "./sets10";
import { CamKey } from "./view";

type Kids = { readonly children?: React.ReactNode };
const BG: React.FC<Kids> = ({ children }) => <L kind="bg">{children}</L>;

// ================================================================== worlds
export const STEP = 1850;
export const BOARD_W = 1520;
export type Station = { readonly id: string; readonly fill: string; readonly neon: string };
/** x of station i (0-based). */
export const sx = (i: number) => 900 + i * STEP;
export const worldW = (n: number) => sx(n - 1) + 900;
export const StationWorld: React.FC<Kids & { readonly stations: readonly Station[]; readonly wall: string; readonly floor: string; readonly decor?: React.ReactNode }> = ({ stations, wall, floor, decor, children }) => {
  const W = worldW(stations.length);
  const neon: readonly NeonProp[] = stations.map((s, i) => rectProp(s.id, sx(i) - BOARD_W / 2, 140, BOARD_W, 700, 24, s.neon, 3.6));
  return (
    <g>
      <BG>
        <Wall x={-80} w={W + 160} c={wall} />
        <Floor x={-80} w={W + 160} c={floor} />
        <g {...O} strokeWidth={2.8}>
          {stations.map((s, i) => (
            <rect key={s.id} x={sx(i) - BOARD_W / 2} y={140} width={BOARD_W} height={700} rx={24} fill={s.fill} />
          ))}
        </g>
        {decor}
        <NeonGroup props={neon} />
      </BG>
      {children}
    </g>
  );
};

/** Camera keys: hold station `first` from `start`, hop to station i at each [t, i] (zoom out to the pair, in on the next),
 *  hold the last one until `end`. */
export const hopKeys = (start: number, end: number, first: number, hops: readonly (readonly [number, number])[]): CamKey[] => {
  const k: CamKey[] = [[start, 1.1, sx(first), 520]];
  let cur = first;
  for (const [t, i] of hops) {
    k.push([t - 0.4, 1.1, sx(cur), 520], [t + 0.3, 1.0, (sx(cur) + sx(i)) / 2, 540], [t + 1.0, 1.1, sx(i), 520]);
    cur = i;
  }
  k.push([end, 1.1, sx(cur), 520]);
  return k;
};
/** A figure pose through a timed sequence of poses (each change eases over `dur`). */
export const poseSeq = (now: number, seq: readonly (readonly [number, Pose])[], dur = 0.8): Pose => {
  let p = seq[0][1];
  for (let i = 1; i < seq.length; i++) {
    const [t, q] = seq[i];
    if (now >= t) p = lerpPose(p, q, ease(now, t, t + dur));
  }
  return p;
};

// ================================================================== beats
type BeatBase = { readonly t: number; readonly out?: number; readonly x: number; readonly y: number };
export type Beat = BeatBase &
  (
    | { readonly k: "text"; readonly s: string; readonly size?: number; readonly c?: string; readonly anchor?: "start" | "middle" | "end" }
    | { readonly k: "chip"; readonly s: string; readonly size?: number; readonly fill?: string; readonly c?: string; readonly w?: number }
    | { readonly k: "card"; readonly w: number; readonly h: number; readonly lines: readonly { readonly s: string; readonly size: number; readonly c?: string }[]; readonly fill?: string }
    | { readonly k: "clip"; readonly src: string | null | undefined; readonly w: number; readonly h: number }
    | { readonly k: "el"; readonly el: (now: number, o: number) => React.ReactNode; readonly pop?: boolean }
  );
/** 0→1 in (0.3 s), 1→0 out (0.35 s). */
export const vis = (now: number, t: number, out?: number) => (now < t ? 0 : ease(now, t, t + 0.3) * (out === undefined ? 1 : 1 - ease(now, out, out + 0.35)));
const PopG: React.FC<Kids & { readonly x: number; readonly y: number; readonly p: number; readonly o: number }> = ({ x, y, p, o, children }) => (
  <g transform={`translate(${x} ${y}) scale(${Math.min(1.06, Math.max(0.01, p))})`} opacity={o}>
    {children}
  </g>
);
export const Beats: React.FC<{ readonly now: number; readonly beats: readonly Beat[] }> = ({ now, beats }) => (
  <>
    {beats.map((b, i) => {
      if (now < b.t) return null;
      const o = vis(now, b.t, b.out);
      if (o <= 0.01) return null;
      const p = pop(now, b.t);
      switch (b.k) {
        case "text":
          return <T key={i} x={b.x} y={b.y} t={b.s} size={b.size ?? 34} c={b.c ?? PAL.navy} anchor={b.anchor} o={o} />;
        case "chip": {
          const size = b.size ?? 32;
          const w = b.w ?? textW(b.s, size) + 56;
          return (
            <PopG key={i} x={b.x} y={b.y} p={p} o={o}>
              <rect x={-w / 2} y={-size * 1.05} width={w} height={size * 2.1} rx={size * 0.9} fill={b.fill ?? "#ffffff"} stroke={INK} strokeWidth={2.6} />
              <T x={0} y={size * 0.36} t={b.s} size={size} c={b.c ?? PAL.navy} />
            </PopG>
          );
        }
        case "card": {
          const total = b.lines.reduce((a, l) => a + l.size * 1.3, 0);
          let y = -total / 2;
          return (
            <PopG key={i} x={b.x} y={b.y} p={p} o={o}>
              <rect x={-b.w / 2} y={-b.h / 2} width={b.w} height={b.h} rx={22} fill={b.fill ?? "#fff1d6"} stroke={INK} strokeWidth={2.6} />
              {b.lines.map((l, j) => {
                y += l.size * 1.3;
                return <T key={j} x={0} y={y - l.size * 0.38} t={l.s} size={l.size} c={l.c ?? PAL.navy} />;
              })}
            </PopG>
          );
        }
        case "clip":
          return b.src ? <MaskedClip key={i} now={now} at={b.t} src={b.src} p={o} shape={{ kind: "rect", x: b.x, y: b.y, w: b.w, h: b.h, rx: 12 }} rim={PAL.paper} /> : null;
        case "el":
          return b.pop ? (
            <PopG key={i} x={b.x} y={b.y} p={p} o={o}>
              {b.el(now, o)}
            </PopG>
          ) : (
            <g key={i} transform={`translate(${b.x} ${b.y})`} opacity={o}>
              {b.el(now, o)}
            </g>
          );
        default:
          return null;
      }
    })}
  </>
);

// ================================================================== poses
/** cross-legged on the floor (PoseFig units, feet line at y 0) */
export const CROSS: Pose = { head: [0, -300], hip: [0, -44], knee: [96, -40], foot: [-46, -20], hand: [70, -110] };

// ================================================================== props (drawn at their own origin; place with Beats "el")
/** A journal cover: coloured masthead + title lines + year. */
export const Journal: React.FC<{ readonly head: readonly string[]; readonly year: string; readonly c: string }> = ({ head, year, c }) => (
  <g {...O} strokeWidth={2.8}>
    <rect x={-170} y={-220} width={340} height={440} rx={14} fill="#fdfbf6" />
    <rect x={-170} y={-220} width={340} height={70 + head.length * 34} rx={14} fill={c} />
    {head.map((h, i) => (
      <T key={h} x={0} y={-176 + i * 34} t={h} size={26} c="#ffffff" />
    ))}
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M -120 ${-40 + i * 40} L 120 ${-40 + i * 40}`} stroke="#c9ccd6" strokeWidth={6} />
    ))}
    <T x={0} y={180} t={year} size={40} c={c} />
  </g>
);
/** Two relative bars (no axis), each with a label and a value tag; k = grow 0→1. */
export const BarPair: React.FC<{ readonly w: number; readonly k: number; readonly a: { readonly label: string; readonly v: number; readonly c: string; readonly tag: string }; readonly b: { readonly label: string; readonly v: number; readonly c: string; readonly tag: string } }> = ({ w, k, a, b }) => (
  <g>
    {[a, b].map((r, i) => (
      <g key={r.label} transform={`translate(0 ${i * 130})`}>
        <T x={0} y={-16} t={r.label} size={30} c={PAL.navy} anchor="start" />
        <rect x={0} y={0} width={w} height={56} rx={14} fill="#eef1f7" stroke={INK} strokeWidth={2.4} />
        <rect x={4} y={4} width={Math.max(0, (w - 8) * r.v * clamp01(k))} height={48} rx={11} fill={r.c} />
        <T x={w + 20} y={40} t={k > 0.6 ? r.tag : ""} size={34} c={r.c} anchor="start" />
      </g>
    ))}
  </g>
);
/** European firmness scale 1 (rock-hard) … 10 (marshmallow-soft) with two markers. */
export const HScale: React.FC<{ readonly w: number; readonly marks: readonly { readonly v: number; readonly t: string; readonly c: string; readonly o: number }[] }> = ({ w, marks }) => {
  const X = (v: number) => ((v - 1) / 9) * w;
  return (
    <g>
      {Array.from({ length: 9 }, (_, i) => (
        <rect key={i} x={X(i + 1)} y={0} width={w / 9} height={44} fill={`hsl(${30 + i * 22} 70% ${80 - i * 2}%)`} stroke={INK} strokeWidth={2} />
      ))}
      {[1, 10].map((v) => (
        <T key={v} x={X(v)} y={90} t={String(v)} size={34} c={PAL.navy} />
      ))}
      <T x={X(1)} y={130} t="ROCK-HARD" size={28} c="#7a5a3a" />
      <T x={X(10)} y={130} t="MARSHMALLOW" size={28} c="#c2185b" />
      {marks.map((m) =>
        m.o > 0.01 ? (
          <g key={m.t} opacity={m.o}>
            <path d={`M ${X(m.v)} -10 L ${X(m.v) - 18} -44 L ${X(m.v) + 18} -44 Z`} fill={m.c} stroke={INK} strokeWidth={2.4} />
            <T x={X(m.v)} y={-62} t={m.t} size={32} c={m.c} />
          </g>
        ) : null,
      )}
    </g>
  );
};
/** The spine from the side: a double S-curve (neck in, upper back out, lower back in), vertebra dots; draw 0→1. */
export const SpineS: React.FC<{ readonly k: number; readonly labels: number }> = ({ k, labels }) => {
  const d = "M 0 -300 C 46 -250 46 -190 0 -150 C -70 -90 -70 10 0 60 C 56 100 56 190 0 240";
  const pts = Array.from({ length: 13 }, (_, i) => i / 12);
  const along = (u: number) => {
    // piecewise approximation of the path for the dots (three segments)
    const seg = u < 0.27 ? 0 : u < 0.67 ? 1 : 2;
    const v = seg === 0 ? u / 0.27 : seg === 1 ? (u - 0.27) / 0.4 : (u - 0.67) / 0.33;
    const y = seg === 0 ? lerp(-300, -150, v) : seg === 1 ? lerp(-150, 60, v) : lerp(60, 240, v);
    const x = seg === 0 ? 34 * Math.sin(Math.PI * v) : seg === 1 ? -52 * Math.sin(Math.PI * v) : 42 * Math.sin(Math.PI * v);
    return [x, y] as const;
  };
  return (
    <g>
      <path d={d} fill="none" stroke="#e8d9c4" strokeWidth={34} strokeLinecap="round" />
      <path d={d} fill="none" stroke={INK} strokeWidth={3} strokeDasharray="1200" strokeDashoffset={1200 * (1 - clamp01(k))} />
      {pts.map((u) =>
        u <= k ? (
          <rect key={u} x={along(u)[0] - 22} y={along(u)[1] - 9} width={44} height={18} rx={7} fill="#fffaf2" stroke={INK} strokeWidth={2.2} />
        ) : null,
      )}
      <g opacity={clamp01(labels)}>
        <T x={120} y={-220} t="NECK · IN" size={30} c={PAL.blue} anchor="start" />
        <T x={90} y={-40} t="UPPER BACK · OUT" size={30} c="#c2560f" anchor="start" />
        <T x={120} y={160} t="LOWER BACK · IN" size={30} c={PAL.blue} anchor="start" />
      </g>
    </g>
  );
};
/** Side-lying on a zero-give board: shoulder + hip carry pinpoint pressure, the waist dangles, the lower spine kinks. */
export const SideOnBoard: React.FC<{ readonly w: number; readonly press: number; readonly kink: number; readonly now: number }> = ({ w, press, kink, now }) => {
  const pulse = 1 + 0.12 * Math.sin(now * 6);
  return (
    <g>
      <rect x={-w / 2} y={0} width={w} height={46} rx={6} fill="#b8895f" stroke={INK} strokeWidth={2.6} />
      {[-0.3, 0, 0.3].map((u) => (
        <path key={u} d={`M ${u * w - 60} 22 L ${u * w + 60} 22`} stroke="#9a6f48" strokeWidth={4} />
      ))}
      {/* body from the side: head left, shoulder + hip bumps on the board, the waist lifted */}
      <path
        d={`M ${-w / 2 + 150} -70 Q ${-w / 2 + 170} -4 ${-w / 2 + 240} -2 Q ${-w / 2 + 330} -2 ${-w / 2 + 360} -60 Q ${-w / 2 + 470} -${110 - 30 * kink} ${-w / 2 + 560} -60 Q ${-w / 2 + 600} -2 ${-w / 2 + 680} -2 Q ${w / 2 - 80} -6 ${w / 2 - 60} -40 Q ${w / 2 - 70} -120 ${-w / 2 + 600} -150 Q ${-w / 2 + 460} -${190 - 20 * kink} ${-w / 2 + 300} -150 Q ${-w / 2 + 170} -140 ${-w / 2 + 150} -70 Z`}
        fill="#8fa3e8"
        stroke={INK}
        strokeWidth={2.6}
      />
      <circle cx={-w / 2 + 90} cy={-96} r={56} fill="#ffd9c0" stroke={INK} strokeWidth={2.6} />
      {press > 0.01 &&
        [-w / 2 + 260, -w / 2 + 640].map((x) => (
          <g key={x} opacity={press}>
            <circle cx={x} cy={0} r={30 * pulse} fill="#ff4d2e" opacity={0.35} />
            <circle cx={x} cy={0} r={14} fill="#e0301e" stroke={INK} strokeWidth={2} />
          </g>
        ))}
      {kink > 0.01 && (
        <g opacity={kink}>
          <path d={`M ${-w / 2 + 460} -12 L ${-w / 2 + 460} -70`} stroke="#1f6fb2" strokeWidth={6} strokeDasharray="10 8" />
          <path d={`M ${-w / 2 + 446} -56 L ${-w / 2 + 460} -74 L ${-w / 2 + 474} -56`} fill="none" stroke="#1f6fb2" strokeWidth={6} />
        </g>
      )}
    </g>
  );
};
/** Tatami (woven rush straw) with an optional shikibuton on top (h = thickness px). */
export const Tatami: React.FC<{ readonly w: number; readonly futon: number }> = ({ w, futon }) => (
  <g {...O} strokeWidth={2.6}>
    <rect x={-w / 2} y={0} width={w} height={40} rx={4} fill="#d8cf8a" />
    {Array.from({ length: Math.floor(w / 22) }, (_, i) => (
      <path key={i} d={`M ${-w / 2 + 11 + i * 22} 4 L ${-w / 2 + 11 + i * 22} 36`} stroke="#b4aa62" strokeWidth={3} />
    ))}
    <rect x={-w / 2} y={0} width={w} height={8} fill="#3a5f4a" stroke="none" />
    {futon > 0.01 && <rect x={-w / 2 + 40} y={-34 * futon} width={w - 80} height={34 * futon} rx={14} fill="#f4f1fb" />}
  </g>
);
/** Korean yo on an ondol floor: warm air rising from beneath (heat 0..1). */
export const Ondol: React.FC<{ readonly w: number; readonly heat: number; readonly now: number }> = ({ w, heat, now }) => (
  <g>
    <rect x={-w / 2} y={0} width={w} height={70} rx={6} fill="#e2b98c" stroke={INK} strokeWidth={2.6} />
    <rect x={-w / 2} y={70} width={w} height={40} fill="#c79a6b" stroke={INK} strokeWidth={2.6} />
    <rect x={-w / 2 + 60} y={-26} width={w - 120} height={26} rx={12} fill="#fde7d4" stroke={INK} strokeWidth={2.6} />
    {heat > 0.01 &&
      [-0.32, -0.1, 0.12, 0.34].map((u, i) => {
        const yy = 96 - ((now * 40 + i * 25) % 70);
        return <path key={u} d={`M ${u * w} ${yy} q 12 -14 0 -28`} fill="none" stroke="#ff7a3d" strokeWidth={6} strokeLinecap="round" opacity={heat} />;
      })}
  </g>
);
/** A mat straight on cold tile: vapor rises, then condenses under it as mold spots (m 0..1). */
export const MoldMat: React.FC<{ readonly w: number; readonly vapor: number; readonly mold: number; readonly now: number }> = ({ w, vapor, mold, now }) => (
  <g>
    {Array.from({ length: Math.floor(w / 60) }, (_, i) => (
      <rect key={i} x={-w / 2 + i * 60} y={20} width={60} height={34} fill={i % 2 ? "#dfe8ef" : "#cbd8e3"} stroke={INK} strokeWidth={1.6} />
    ))}
    <rect x={-w / 2 + 40} y={-6} width={w - 80} height={26} rx={10} fill="#f4f1fb" stroke={INK} strokeWidth={2.6} />
    {vapor > 0.01 &&
      [-0.3, 0, 0.3].map((u, i) => {
        const yy = -40 - ((now * 30 + i * 30) % 90);
        return <path key={u} d={`M ${u * w} ${yy} q 14 -16 0 -32 q -14 -16 0 -32`} fill="none" stroke="#7fb3e0" strokeWidth={5} opacity={vapor * 0.9} strokeLinecap="round" />;
      })}
    {mold > 0.01 &&
      [-0.36, -0.2, -0.05, 0.12, 0.28, 0.4].map((u, i) => <circle key={u} cx={u * w} cy={22} r={(8 + (i % 3) * 4) * clamp01(mold * 1.2)} fill="#5f8f3a" opacity={0.85} />)}
  </g>
);
/** The lowest 12 inches of a room: a dust band with drifting particles; a thin mat 4 in off the floor. */
export const DustBand: React.FC<{ readonly w: number; readonly band: number; readonly now: number; readonly pxPerIn: number }> = ({ w, band, now, pxPerIn }) => {
  const h12 = 12 * pxPerIn;
  return (
    <g>
      <rect x={-w / 2} y={-h12} width={w} height={h12} fill="#b9a27c" opacity={0.28 * band} />
      <path d={`M ${-w / 2} ${-h12} L ${w / 2} ${-h12}`} stroke="#8a6d45" strokeWidth={3} strokeDasharray="14 10" opacity={band} />
      {band > 0.01 &&
        Array.from({ length: 26 }, (_, i) => {
          const x = -w / 2 + ((i * 97) % w);
          const y = -((i * 53 + now * 18) % h12);
          return <circle key={i} cx={x} cy={y} r={3 + (i % 3)} fill="#7a6040" opacity={0.7 * band} />;
        })}
      <rect x={-w / 2 + 80} y={-4 * pxPerIn} width={w * 0.5} height={4 * pxPerIn} rx={8} fill="#f4f1fb" stroke={INK} strokeWidth={2.6} />
    </g>
  );
};
/** A door with icy drafts creeping under it (k 0..1). */
export const DraftDoor: React.FC<{ readonly k: number; readonly now: number }> = ({ k, now }) => (
  <g>
    <rect x={-90} y={-420} width={180} height={410} rx={6} fill="#c98f5e" stroke={INK} strokeWidth={2.8} />
    <circle cx={60} cy={-200} r={10} fill="#ffd23f" stroke={INK} strokeWidth={2} />
    {k > 0.01 &&
      [0, 1, 2].map((i) => {
        const x = 110 + ((now * 120 + i * 70) % 260);
        return <path key={i} d={`M ${x} ${-8 - i * 10} q 20 -10 40 0 q 20 10 40 0`} fill="none" stroke="#6fb7e8" strokeWidth={6} opacity={k} strokeLinecap="round" />;
      })}
  </g>
);
/** A plush foam cloud (the $4,000 extreme). */
export const FoamCloud: React.FC<{ readonly w: number }> = ({ w }) => (
  <g {...O} strokeWidth={2.8}>
    <path d={`M ${-w / 2} 0 Q ${-w / 2} -90 ${-w / 4} -80 Q ${-w / 6} -150 0 -110 Q ${w / 6} -160 ${w / 4} -90 Q ${w / 2} -100 ${w / 2} 0 Z`} fill="#f3ecff" />
  </g>
);
/** A bare concrete slab (the macho extreme). */
export const Concrete: React.FC<{ readonly w: number }> = ({ w }) => (
  <g>
    <rect x={-w / 2} y={-50} width={w} height={50} fill="#a9adb3" stroke={INK} strokeWidth={2.6} />
    {[-0.3, 0.05, 0.32].map((u) => (
      <path key={u} d={`M ${u * w} -50 l 14 18 l -8 14`} fill="none" stroke="#6f747b" strokeWidth={3} />
    ))}
  </g>
);
/** One checklist row: box (+ tick when done) and text. */
export const CheckRow: React.FC<{ readonly s: string; readonly done: number; readonly size?: number }> = ({ s, done, size = 32 }) => (
  <g>
    <rect x={-22} y={-22} width={44} height={44} rx={8} fill="#ffffff" stroke={INK} strokeWidth={2.6} />
    {done > 0.01 && (
      <g opacity={done}>
        <Mark x={0} y={0} kind="tick" r={26} />
      </g>
    )}
    <T x={44} y={size * 0.36} t={s} size={size} c={PAL.navy} anchor="start" />
  </g>
);
/** A running counter "n / total" with a label. */
export const Counter: React.FC<{ readonly n: number; readonly label: string; readonly c?: string }> = ({ n, label, c = "#2f8f4e" }) => (
  <g>
    <T x={0} y={0} t={`${Math.round(n)}`} size={96} c={c} />
    <T x={0} y={56} t={label} size={30} c={PAL.navy} />
  </g>
);
