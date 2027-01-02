// The film engine for Quill & Kingdom documentaries (VIDEO-RULES §2–4). A film is a list of shots written as data
// (one file per chapter); each shot starts at a voiceover beat (or a word inside it) and runs until the next one.
// Hard cuts between shots, like the reference. Every shot type moves: maps drift, scenes pan, archival pushes in,
// host cards pop their elements in while the host talks in sync with the narrator's words.
import React, { createContext, useContext, useMemo } from "react";
import { AbsoluteFill, Easing, Img, getStaticFiles, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { P } from "../branding/art";
import { Host, type HostMood } from "../branding/HostV4";
import { Icon, type IconName } from "./icons";
import { SatMap, ringsPath, type MapMeta, type Proj } from "./SatMap";
import { CardTitle, DatePill, HAND, NUM, Parchment, TITLE, Tape } from "./ui";
import { SceneView, type SceneSpec } from "./sets";
import { mouthAt, talkAt, type MouthShape, type Planned, type Words } from "./timing";

export * from "./timing";
import { Person, type PersonProps } from "./People";
import { TerrainView, type TerrainSpec } from "../kit3d/TerrainView";

export const SERIF = loadCormorant("italic", { weights: ["500", "600"], subsets: ["latin"] }).fontFamily;

// ---------------------------------------------------------------- data types
export type LL = [number, number];
export type Rings = number[][][];

/** `t` = absolute voice time (s) when the layer appears (overrides `at`, a fraction of the shot). */
export type Layer = { t?: number } & (
  | { r: string | Rings; fill: string; stroke?: string; at?: number; clip?: boolean; label?: [number, number, string]; out?: number; soft?: boolean; hatch?: string; within?: string; evenodd?: boolean; rim?: Rings }
  | { arrow: LL[]; color?: string; at?: number; w?: number; dur?: number }
  | { route: LL[]; color?: string; at?: number; dur?: number }
  | { line: LL[]; color?: string; at?: number; dur?: number; w?: number; label?: [number, number, string] }
  | { city: LL; label: string; dx?: number; dy?: number; at?: number }
  | { text: LL; label: string; size?: number; color?: string; at?: number; italic?: boolean }
  | { pulse: LL; color?: string; at?: number }
  | { pin: LL; title: string; sub?: string; at?: number; dy?: number }
);

interface Base {
  /** Beat index the shot starts at; `w` = word offset inside that beat; `at` = absolute seconds (overrides). */
  b: number;
  w?: number;
  at?: number;
  /** What is on screen (goes into shots.md). */
  note: string;
}
export interface MapShot extends Base {
  kind: "map";
  map: string;
  c0: LL;
  z0: number;
  c1?: LL;
  z1?: number;
  date?: string;
  tape?: string;
  host?: "l" | "r";
  mood?: HostMood;
  flat?: boolean;
  dim?: number;
  layers: Layer[];
}
export type CardBody =
  | { num: string; caption: string; note?: string; still?: boolean } // still: no count-up (dates)
  | { timeline: [string, string][]; y?: number }
  | { icons: [IconName, string][] }
  | { vs: { h: string; lines: string[]; c?: string }[] }
  | { photo: string; caption?: string }
  | { quote: string; who?: string }
  | { list: string[] }
  | { chain: string[] }
  | { scene: SceneSpec; caption?: string }
  | { figs: { p: Partial<PersonProps>; label: string }[] }
  | { shape: Rings; color?: string; caption: string; big?: string; note?: string }
  // 05 America (Ziro-style stat cards): rows of person icons, `hi` of `n` in crimson; comparison bars; chapter scroll
  | { dots: { n: number; hi: number; big?: string; caption: string; cols?: number } }
  | { bars: { label: string; v: number; shown?: string; c?: string }[]; caption?: string }
  | { scroll: { items: string[]; cur: number; caption?: string } };
export interface CardShot extends Base {
  kind: "card";
  title?: string;
  host?: "l" | "r";
  mood?: HostMood;
  body: CardBody;
}
export interface CloseShot extends Base {
  kind: "close";
  heading: string;
  mood?: HostMood;
  side?: string;
  sideSub?: string;
}
export interface ArchiveShot extends Base {
  kind: "archive";
  img: string;
  cap: string;
  sub?: string;
  /** Highlight box in image fractions [x, y, w, h]; `focus` = where the push zooms to (fractions). */
  hi?: [number, number, number, number];
  focus?: [number, number];
}
export interface TextShot extends Base {
  kind: "text";
  lines: string[];
}
export interface SceneShot extends Base, SceneSpec {
  kind: "scene";
}
/** 08 China+: a 3D terrain map (kit3d/TerrainView — the look of the 00 Drain the North Sea sample). */
export interface TerrainShot extends Base, TerrainSpec {
  kind: "terrain";
}
/** 10 Taiping+: a hand-built scene (Bean figures acting on a drawn set) — `draw` gets the shot context and returns
 *  the full 1920×1080 picture (an <AbsoluteFill>/<svg>). */
export interface DrawShot extends Base {
  kind: "draw";
  draw: (c: Ctx) => React.ReactNode;
  /** light SFX cues inside the shot: [fraction of the shot, family (map | card | close | archive | pin)] */
  sfx?: [number, string][];
}
export type Shot = MapShot | CardShot | CloseShot | ArchiveShot | TextShot | SceneShot | TerrainShot | DrawShot;

export interface StoryKit {
  maps: Record<string, { name: string; meta: MapMeta }>;
  regions: Record<string, Rings>;
  land: Rings;
  imgRoot: string;
  words: Words;
  /** 07 Japan+: a smaller host (user, 2026-12-03: "like Bazinga Reality's latest stories"). Scales for maps, cards and
   *  close-ups; when set, cards also widen their content into the space he frees. Unset = the 01–06 sizes. */
  host?: { map: number; card: number; close: number };
  /** 08 China+: cards sit on the blurred previous scene/map/archive (a parchment panel holds the text) instead of a
   *  flat parchment page (user, 2026-12-08: "flat painted background looks boring"). Unset = flat parchment. */
  cardBg?: "blur";
  /** 08 China+: seconds of dissolve from each shot into the next (0/unset = hard cuts, as in 01–07). */
  xfade?: number;
}
const KitCtx = createContext<StoryKit | null>(null);
export const useKit = () => useContext(KitCtx)!;

/** What every shot renderer gets: progress 0–1, local and absolute seconds, the host's mouth/blink state. */
export interface Ctx {
  t: number;
  /** absolute start of the shot (s) */
  from: number;
  sec: number;
  dur: number;
  abs: number;
  frame: number;
  talk: number;
  /** lip-sync mouth shape while the narrator speaks, else null */
  mouth: MouthShape | null;
  blink: boolean;
}

const ease = Easing.bezier(0.45, 0, 0.55, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
/** 0→1 over `d` seconds starting at `a` seconds. */
const ramp = (sec: number, a: number, d = 0.5) => interpolate(sec, [a, a + d], [0, 1], clamp);
const pop = (sec: number, a: number) => {
  const x = ramp(sec, a, 0.35);
  return x <= 0 ? 0 : 1 + 0.12 * Math.sin(x * Math.PI) * (1 - x * 0.3);
};

// ---------------------------------------------------------------- maps
const pathCache = new Map<string, string>();
const cachedRings = (key: string, rings: Rings, p: Proj) => {
  let d = pathCache.get(key);
  if (!d) {
    d = ringsPath(rings, p);
    pathCache.set(key, d);
  }
  return d;
};

/** Catmull-Rom densified polyline (in map pixels) through lon/lat points. */
const smooth = (pts: LL[], p: Proj) => {
  const q = pts.map(([a, b]) => p(a, b));
  if (q.length < 3) return q;
  const out: [number, number][] = [];
  for (let i = 0; i < q.length - 1; i++) {
    const p0 = q[Math.max(0, i - 1)];
    const p1 = q[i];
    const p2 = q[i + 1];
    const p3 = q[Math.min(q.length - 1, i + 2)];
    for (let s = 0; s < 12; s++) {
      const t = s / 12;
      const t2 = t * t;
      const t3 = t2 * t;
      out.push([
        0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
        0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3),
      ]);
    }
  }
  out.push(q[q.length - 1]);
  return out;
};
/** The first `f` (0–1) of a polyline by length, plus the direction at its end. */
const partial = (pts: [number, number][], f: number) => {
  const seg = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]));
  const total = seg.reduce((a, b) => a + b, 0);
  let left = total * f;
  const out: [number, number][] = [pts[0]];
  let dir = 0;
  for (let i = 0; i < seg.length; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    dir = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (left >= seg[i]) {
      out.push(b);
      left -= seg[i];
    } else {
      const k = seg[i] ? left / seg[i] : 0;
      out.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
      break;
    }
  }
  return { pts: out, dir };
};
const poly = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");

const MapLayer: React.FC<{ L: Layer; p: Proj; k: number; c: Ctx; mapName: string; idx: number }> = ({ L, p, k, c, mapName, idx }) => {
  const kit = useKit();
  const start = L.t !== undefined ? L.t - c.from : (("at" in L && L.at) || 0) * c.dur;
  const o = ramp(c.sec, start, 0.6);
  if (o <= 0) return null;
  if ("r" in L) {
    const rings = typeof L.r === "string" ? kit.regions[L.r] : L.r;
    if (!rings) throw new Error(`no region ${String(L.r)}`);
    const d = cachedRings(`${mapName}:${typeof L.r === "string" ? L.r : idx + JSON.stringify(L.r).slice(0, 40)}`, rings, p);
    const clip = L.clip ?? true; // fills stop at the coast
    const fadeOut = L.out !== undefined ? 1 - ramp(c.sec, L.out * c.dur, 0.6) : 1;
    return (
      <g opacity={o * fadeOut}>
        {L.hatch && (
          <defs>
            <pattern id={`hatch-${mapName}-${idx}`} width={14 / k} height={14 / k} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width={14 / k} height={14 / k} fill={L.fill} />
              <rect width={6 / k} height={14 / k} fill={L.hatch} />
            </pattern>
          </defs>
        )}
        {L.soft && (
          <defs>
            <filter id={`soft-${mapName}-${idx}`} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation={18 / k} />
            </filter>
          </defs>
        )}
        {L.within && (
          <defs>
            <clipPath id={`within-${mapName}-${idx}`}>
              <path d={cachedRings(`${mapName}:${L.within}`, kit.regions[L.within], p)} />
            </clipPath>
          </defs>
        )}
        <g clipPath={clip ? `url(#land-${mapName})` : undefined}>
          <path
            clipPath={L.within ? `url(#within-${mapName}-${idx})` : undefined}
            d={d}
            fillRule={L.evenodd ? "evenodd" : undefined}
            fill={L.hatch ? `url(#hatch-${mapName}-${idx})` : L.fill}
            stroke={L.soft ? "none" : L.stroke ?? (L.rim ? "rgba(255,246,224,0.22)" : "#fff6e0")}
            strokeWidth={3 / k}
            strokeLinejoin="round"
            filter={L.soft ? `url(#soft-${mapName}-${idx})` : undefined}
          />
          {/* 003 Finland: only the largest ring gets the strong border; lakes and islands keep a faint edge */}
          {L.rim && <path d={cachedRings(`${mapName}:${String(L.r)}:rim`, L.rim, p)} fill="none" stroke="#fff6e0" strokeWidth={3 / k} strokeLinejoin="round" />}
        </g>
        {L.label && (
          <text x={p(L.label[0], L.label[1])[0]} y={p(L.label[0], L.label[1])[1]} textAnchor="middle" fontFamily={HAND} fontSize={54 / k} fill="#fff" stroke="rgba(0,0,0,0.7)" strokeWidth={7 / k} paintOrder="stroke">
            {L.label[2]}
          </text>
        )}
      </g>
    );
  }
  if ("arrow" in L || "route" in L) {
    const isArrow = "arrow" in L;
    const pts = smooth(isArrow ? L.arrow : L.route, p);
    const f = ramp(c.sec, start, L.dur ?? 1.4);
    const { pts: shown, dir } = partial(pts, ease(f));
    const col = L.color ?? (isArrow ? P.crimson : P.gold);
    const w = (isArrow && L.w) || (isArrow ? 11 : 6);
    const [hx, hy] = shown[shown.length - 1];
    const hs = (w * 2.6) / k;
    return (
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={poly(shown)} stroke="rgba(0,0,0,0.45)" strokeWidth={(w + 5) / k} strokeDasharray={isArrow ? undefined : `${20 / k} ${14 / k}`} />
        <path d={poly(shown)} stroke={col} strokeWidth={w / k} strokeDasharray={isArrow ? undefined : `${20 / k} ${14 / k}`} />
        {isArrow && f > 0.02 && (
          <path
            d={`M ${hx + Math.cos(dir) * hs} ${hy + Math.sin(dir) * hs} L ${hx + Math.cos(dir + 2.4) * hs} ${hy + Math.sin(dir + 2.4) * hs} L ${hx + Math.cos(dir - 2.4) * hs} ${hy + Math.sin(dir - 2.4) * hs} Z`}
            fill={col}
            stroke="rgba(0,0,0,0.5)"
            strokeWidth={2 / k}
          />
        )}
      </g>
    );
  }
  if ("line" in L) {
    const pts = smooth(L.line, p);
    const f = ramp(c.sec, start, L.dur ?? 1.2);
    const { pts: shown } = partial(pts, ease(f));
    const lab = L.label;
    return (
      <g strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d={poly(shown)} stroke="rgba(10,30,60,0.55)" strokeWidth={((L.w ?? 7) + 4) / k} />
        <path d={poly(shown)} stroke={L.color ?? "#5fb4ff"} strokeWidth={(L.w ?? 7) / k} />
        {lab && f > 0.6 && (
          <text x={p(lab[0], lab[1])[0]} y={p(lab[0], lab[1])[1]} fontFamily={HAND} fontSize={36 / k} fill="#e6f4ff" stroke="rgba(0,0,0,0.75)" strokeWidth={6 / k} paintOrder="stroke" opacity={ramp(c.sec, start + 0.7, 0.4)}>
            {lab[2]}
          </text>
        )}
      </g>
    );
  }
  if ("city" in L) {
    const [x, y] = p(L.city[0], L.city[1]);
    const s = pop(c.sec, start);
    return (
      <g opacity={o}>
        <circle cx={x} cy={y} r={(8 * s) / k} fill="#fff" stroke="#1a1a1a" strokeWidth={3 / k} />
        <text x={x + (L.dx ?? 16) / k} y={y + (L.dy ?? -12) / k} fontFamily={HAND} fontSize={38 / k} fill="#fff" stroke="rgba(0,0,0,0.75)" strokeWidth={6 / k} paintOrder="stroke">
          {L.label}
        </text>
      </g>
    );
  }
  if ("text" in L) {
    const [x, y] = p(L.text[0], L.text[1]);
    return (
      <text
        x={x}
        y={y}
        opacity={o}
        textAnchor="middle"
        fontFamily={L.italic ? SERIF : HAND}
        fontStyle={L.italic ? "italic" : undefined}
        fontSize={(L.size ?? 34) / k}
        fill={L.color ?? "#e6f1ff"}
        stroke="rgba(0,0,0,0.6)"
        strokeWidth={5 / k}
        paintOrder="stroke"
        letterSpacing={L.italic ? 4 / k : undefined}
      >
        {L.label}
      </text>
    );
  }
  if ("pulse" in L) {
    const [x, y] = p(L.pulse[0], L.pulse[1]);
    const ph = ((c.sec - start) % 1.6) / 1.6;
    return (
      <g opacity={o}>
        <circle cx={x} cy={y} r={(14 + 40 * ph) / k} fill="none" stroke={L.color ?? P.crimson} strokeWidth={5 / k} opacity={1 - ph} />
        <circle cx={x} cy={y} r={11 / k} fill={L.color ?? P.crimson} stroke="#fff" strokeWidth={3 / k} />
      </g>
    );
  }
  if ("pin" in L) {
    const [x, y] = p(L.pin[0], L.pin[1]);
    const s = pop(c.sec, start);
    const w = Math.max(L.title.length * 27, (L.sub?.length ?? 0) * 15) + 40;
    const h = L.sub ? 112 : 66;
    const dy = L.dy ?? -26;
    return (
      <g transform={`translate(${x} ${y}) scale(${s / k})`} opacity={o}>
        <circle r={8} fill="#fff" stroke="#111" strokeWidth={3} />
        <g transform={`translate(0 ${dy})`}>
          <rect x={-w / 2} y={-h} width={w} height={h} rx={14} fill="rgba(255,246,224,0.96)" stroke="rgba(0,0,0,0.25)" strokeWidth={2} />
          <text x={0} y={-h + 52} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={48} fill={P.royalDeep}>
            {L.title}
          </text>
          {L.sub && (
            <text x={0} y={-16} textAnchor="middle" fontFamily={HAND} fontSize={28} fill={P.ink}>
              {L.sub}
            </text>
          )}
        </g>
      </g>
    );
  }
  return null;
};


const MapView: React.FC<{ s: MapShot; c: Ctx }> = ({ s, c }) => {
  const kit = useKit();
  const m = kit.maps[s.map];
  if (!m) throw new Error(`no map ${s.map}`);
  const e = ease(c.t);
  const c1 = s.c1 ?? [s.c0[0] + 0.6, s.c0[1] - 0.15];
  const z1 = s.z1 ?? s.z0 * 1.05;
  let zoom = s.z0 * Math.pow(z1 / s.z0, e);
  // never show past the edge of the satellite image
  const M = m.meta;
  zoom = Math.max(zoom, 1, (1080 * M.width) / (1920 * M.height));
  const kk = (1920 / M.width) * zoom;
  const lonPerPx = (M.lonE - M.lonW) / M.width;
  const latPerPx = (M.latN - M.latS) / M.height;
  const hw = (960 / kk) * lonPerPx;
  const hh = (540 / kk) * latPerPx;
  const cl = (v: number, a: number, b: number) => (a > b ? (a + b) / 2 : Math.min(b, Math.max(a, v)));
  const center: LL = [
    cl(s.c0[0] + (c1[0] - s.c0[0]) * e, M.lonW + hw, M.lonE - hw),
    cl(s.c0[1] + (c1[1] - s.c0[1]) * e, M.latS + hh, M.latN - hh),
  ];
  const needsLand = s.flat || s.layers.some((L) => "r" in L);
  return (
    <AbsoluteFill>
      <SatMap name={m.name} meta={m.meta} center={center} zoom={zoom} dim={s.dim ?? 0}>
        {(p, k) => (
          <g>
            {needsLand && (
              <defs>
                <clipPath id={`land-${s.map}`}>
                  <path d={cachedRings(`${s.map}:land`, kit.land, p)} />
                </clipPath>
              </defs>
            )}
            {s.flat && (
              <g>
                <rect x={-5000} y={-5000} width={m.meta.width + 10000} height={m.meta.height + 10000} fill="#9fc9e6" />
                <path d={cachedRings(`${s.map}:land`, kit.land, p)} fill="#f3e3bf" stroke="#8a6a3a" strokeWidth={2.5 / k} />
              </g>
            )}
            {s.layers.map((L, i) => (
              <MapLayer key={i} L={L} p={p} k={k} c={c} mapName={s.map} idx={i} />
            ))}
          </g>
        )}
      </SatMap>
      {s.date && <DatePill text={s.date} />}
      {s.tape && <Tape x={s.host === "r" ? 760 : s.host === "l" ? 1160 : 960} y={968} text={s.tape} size={32} rotate={1} />}
      {s.host && (
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 10px rgba(0,0,0,0.55))" }}>
          <Host
            x={s.host === "l" ? (kit.host ? 170 : 210) : kit.host ? 1750 : 1710}
            y={1068}
            scale={kit.host?.map ?? 0.95}
            facing={s.host === "l" ? 1 : -1}
            point={92 + 6 * Math.sin(c.sec * 1.3)}
            mood={s.mood ?? "happy"}
            look={0.6}
            talk={c.talk} mouthShape={c.mouth ?? undefined}
            blink={c.blink}
          />
        </svg>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- host cards
const HostOnCard: React.FC<{ side: "l" | "r"; mood: HostMood; c: Ctx }> = ({ side, mood, c }) => {
  const kit = useKit();
  return (
  <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
    <Host
      x={side === "l" ? (kit.host ? 240 : 290) : kit.host ? 1680 : 1630}
      y={1020}
      scale={kit.host?.card ?? 1.02}
      facing={side === "l" ? 1 : -1}
      point={88 + 7 * Math.sin(c.sec * 1.1)}
      mood={mood}
      look={0.7}
      talk={c.talk} mouthShape={c.mouth ?? undefined}
      blink={c.blink}
    />
  </svg>
  );
};

const CardContent: React.FC<{ body: CardBody; c: Ctx; x0: number; x1: number; hasTitle: boolean }> = ({ body, c, x0, x1, hasTitle }) => {
  const kit = useKit();
  const W = x1 - x0;
  const cx = (x0 + x1) / 2;
  const top = hasTitle ? 190 : 120;
  const stag = (i: number, n: number) => 0.25 + (i / Math.max(1, n)) * Math.min(c.dur * 0.55, 1.4 * n);
  if ("num" in body) {
    const m = body.num.match(/^([^\d]*)([\d,.]+)(.*)$/);
    const f = ramp(c.sec, 0.15, 1.0);
    let shown = body.num;
    if (m && !body.still) {
      const target = parseFloat(m[2].replace(/,/g, ""));
      const dec = (m[2].split(".")[1] ?? "").length;
      const v = target * ease(f);
      // years ("c. 1457 BC") never get a thousands comma: group only when the source has one or the number is ≥ 10,000
      const useGrouping = m[2].includes(",") || target >= 10000;
      shown = m[1] + v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping }) + m[3];
    }
    return (
      <div style={{ position: "absolute", left: cx, top: hasTitle ? 360 : 300, transform: "translate(-50%, 0)", textAlign: "center", width: W }}>
        <div style={{ fontFamily: NUM, fontWeight: 700, fontSize: shown.length > 9 ? 150 : 180, color: P.crimson, lineHeight: 1, whiteSpace: "nowrap" }}>{shown}</div>
        <div style={{ fontFamily: HAND, fontSize: 52, color: P.ink, marginTop: 18, opacity: ramp(c.sec, 0.6) }}>{body.caption}</div>
        {body.note && <div style={{ fontFamily: HAND, fontSize: 36, color: P.ink, opacity: 0.6 * ramp(c.sec, 1.2), marginTop: 8 }}>{body.note}</div>}
      </div>
    );
  }
  if ("timeline" in body) {
    const n = body.timeline.length;
    const y = body.y ?? 560;
    const lineF = ramp(c.sec, 0.1, 1.0);
    return (
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <line x1={x0 + 40} y1={y} x2={x0 + 40 + (W - 80) * lineF} y2={y} stroke={P.ink} strokeWidth={6} strokeLinecap="round" />
        {body.timeline.map(([yr, label], i) => {
          const x = x0 + 40 + ((W - 80) * (i + 0.5)) / n;
          const s = pop(c.sec, stag(i, n));
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s})`} opacity={s > 0 ? 1 : 0}>
              <circle r={16} fill={P.crimson} stroke={P.ink} strokeWidth={4} />
              <text y={-44} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={62} fill={P.crimson}>
                {yr}
              </text>
              {label.split("\n").map((ln, j) => (
                <text key={j} y={70 + j * 44} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={P.ink}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }
  if ("icons" in body) {
    const n = body.icons.length;
    return (
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {body.icons.map(([name, label], i) => {
          const x = x0 + (W * (i + 0.5)) / n;
          const s = pop(c.sec, stag(i, n));
          return (
            <g key={i} transform={`translate(${x} 520) scale(${s})`} opacity={s > 0 ? 1 : 0}>
              <circle r={115} fill="rgba(255,246,224,0.85)" stroke={P.parchDeep} strokeWidth={6} />
              <Icon name={name} x={0} y={0} size={150} />
              {label.split("\n").map((ln, j) => (
                <text key={j} y={175 + j * 46} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={P.ink}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }
  if ("vs" in body) {
    const n = body.vs.length;
    const bw = (W - 60 * (n - 1)) / n;
    return (
      <>
        {body.vs.map((col, i) => {
          const s = pop(c.sec, stag(i, n));
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: x0 + i * (bw + 60),
                top,
                width: bw,
                minHeight: 380,
                background: "rgba(255,246,224,0.85)",
                border: `6px solid ${col.c ?? (i ? P.crimson : P.royal)}`,
                borderRadius: 22,
                padding: "26px 30px",
                boxSizing: "border-box",
                transform: `scale(${s})`,
                opacity: s > 0 ? 1 : 0,
              }}
            >
              <div style={{ fontFamily: TITLE, fontWeight: 900, fontSize: 50, color: col.c ?? (i ? P.crimson : P.royal), textAlign: "center", marginBottom: 22 }}>{col.h}</div>
              {col.lines.map((ln, j) => (
                <div key={j} style={{ fontFamily: HAND, fontSize: 54, color: P.ink, lineHeight: 1.2, marginTop: 10, textAlign: "center", opacity: ramp(c.sec, stag(i, n) + 0.4 + j * 0.35) }}>
                  {ln}
                </div>
              ))}
            </div>
          );
        })}
      </>
    );
  }
  if ("photo" in body) {
    const s = 0.9 + 0.1 * ramp(c.sec, 0, 0.4);
    return (
      <div style={{ position: "absolute", left: cx, top: top + 330, transform: `translate(-50%, -50%) rotate(-1.5deg) scale(${s * (1 + 0.03 * c.t)})`, padding: 14, background: "#f4ead2", boxShadow: "0 14px 40px rgba(0,0,0,0.35)" }}>
        <Img src={staticFile(`${kit.imgRoot}/${body.photo}`)} style={{ display: "block", maxWidth: W - 120, maxHeight: 600 }} />
        {body.caption && <div style={{ fontFamily: HAND, fontSize: 32, color: P.ink, textAlign: "center", marginTop: 8 }}>{body.caption}</div>}
      </div>
    );
  }
  if ("quote" in body) {
    const words = body.quote.split(" ");
    const shown = Math.ceil(words.length * ramp(c.sec, 0.2, Math.min(2.4, c.dur * 0.6)));
    return (
      <div style={{ position: "absolute", left: x0 + 40, top: top + 60, width: W - 80, textAlign: "center" }}>
        <div style={{ fontFamily: SERIF, fontSize: 160, color: P.crimson, lineHeight: 0.6, height: 80 }}>“</div>
        <div style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 600, fontSize: words.length > 18 ? 66 : 80, color: P.ink, lineHeight: 1.22 }}>
          {words.map((w, i) => (
            <span key={i} style={{ opacity: i < shown ? 1 : 0 }}>
              {w}{" "}
            </span>
          ))}
        </div>
        {body.who && <div style={{ fontFamily: HAND, fontSize: 42, color: P.ink, opacity: 0.7 * ramp(c.sec, 1.2), marginTop: 28 }}>— {body.who}</div>}
      </div>
    );
  }
  if ("list" in body) {
    const n = body.list.length;
    return (
      <div style={{ position: "absolute", left: x0 + 60, top: top + 40, width: W - 120 }}>
        {body.list.map((ln, i) => {
          const o = ramp(c.sec, stag(i, n), 0.4);
          return (
            <div key={i} style={{ fontFamily: HAND, fontSize: n >= 5 ? 50 : 58, color: P.ink, margin: n >= 5 ? "8px 0" : "18px 0", opacity: o, transform: `translateX(${(1 - o) * -30}px)`, display: "flex", gap: 22, alignItems: "baseline" }}>
              <span style={{ color: P.crimson, fontFamily: NUM, fontWeight: 700 }}>{i + 1}</span>
              <span>{ln}</span>
            </div>
          );
        })}
      </div>
    );
  }
  if ("chain" in body) {
    const n = body.chain.length;
    const bw = Math.min(380, (W - 70 * (n - 1)) / n);
    const gap = (W - bw * n) / Math.max(1, n - 1);
    return (
      <>
        {body.chain.map((ln, i) => {
          const s = pop(c.sec, stag(i, n));
          return (
            <React.Fragment key={i}>
              <div
                style={{
                  position: "absolute",
                  left: x0 + i * (bw + gap),
                  top: 430,
                  width: bw,
                  height: 230,
                  background: "rgba(255,246,224,0.9)",
                  border: `5px solid ${i === n - 1 ? P.crimson : P.royal}`,
                  borderRadius: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  fontFamily: HAND,
                  fontSize: 44,
                  color: P.ink,
                  padding: 16,
                  boxSizing: "border-box",
                  transform: `scale(${s})`,
                  opacity: s > 0 ? 1 : 0,
                }}
              >
                {ln}
              </div>
              {i < n - 1 && (
                <div style={{ position: "absolute", left: x0 + i * (bw + gap) + bw + gap / 2, top: 545, transform: "translate(-50%, -50%)", fontFamily: NUM, fontSize: 70, color: P.ink, opacity: ramp(c.sec, stag(i, n) + 0.4) }}>
                  →
                </div>
              )}
            </React.Fragment>
          );
        })}
      </>
    );
  }
  if ("dots" in body) {
    const { n, hi, big, caption } = body.dots;
    const cols = body.dots.cols ?? Math.min(10, n);
    const rows = Math.ceil(n / cols);
    const cell = Math.min(110, (W - 40) / cols, 400 / rows);
    const gx = cx - (cols * cell) / 2 + cell / 2;
    const gy = (big ? 470 : 400) + (rows > 3 ? 0 : 40);
    return (
      <>
        {big && (
          <div style={{ position: "absolute", left: cx, top: top + 10, transform: "translate(-50%, 0)", fontFamily: NUM, fontWeight: 700, fontSize: 120, color: P.crimson, whiteSpace: "nowrap", opacity: ramp(c.sec, 0.1, 0.4) }}>
            {big}
          </div>
        )}
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          {Array.from({ length: n }, (_, i) => {
            const x = gx + (i % cols) * cell;
            const y = gy + Math.floor(i / cols) * cell;
            const s = pop(c.sec, 0.2 + (i / n) * Math.min(1.2, c.dur * 0.4));
            const lit = i < hi && c.sec > 0.4 + Math.min(1.2, c.dur * 0.4) + (i / Math.max(1, hi)) * 0.6;
            const col = lit ? P.crimson : "#6b5f52";
            const k = cell / 110;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${s * k})`} opacity={s > 0 ? 1 : 0}>
                <circle cx={0} cy={-26} r={17} fill={col} />
                <path d="M -30 34 Q -30 -2 0 -2 Q 30 -2 30 34 Z" fill={col} />
              </g>
            );
          })}
        </svg>
        <div style={{ position: "absolute", left: cx, top: gy + rows * cell + 10, transform: "translate(-50%, 0)", width: W, textAlign: "center", fontFamily: HAND, fontSize: 50, color: P.ink, opacity: ramp(c.sec, 0.8) }}>
          {caption}
        </div>
      </>
    );
  }
  if ("bars" in body) {
    const n = body.bars.length;
    const max = Math.max(...body.bars.map((b) => b.v));
    const bh = Math.min(90, 420 / n);
    // 3+ bars AND a caption: compact rows so the caption stays inside the 690-px card (Boxer b259 spilled below it)
    const compact = !!body.caption && n >= 3;
    const y0 = top + (compact ? 50 : 120);
    const gap = compact ? Math.min(124, 372 / n) : Math.min(150, 520 / n);
    const bw = W - 120;
    // 5+ bars: the label sits left of its bar (stacked labels overlapped the bar above: Boxer b351)
    if (n >= 5) {
      const rh = Math.min(92, (body.caption ? 365 : 430) / n); // a caption needs its own line inside the card
      const lw = 280;
      return (
        <>
          {body.bars.map((b, i) => {
            const f = ease(ramp(c.sec, 0.3 + i * 0.5, 0.9));
            const y = top + 60 + i * rh;
            const w = ((bw - lw) * 0.6 * b.v * f) / max;
            const col = b.c ?? (i === n - 1 ? P.crimson : "#6b5f52");
            return (
              <React.Fragment key={i}>
                <div style={{ position: "absolute", left: x0 + 60, top: y, height: rh, display: "flex", alignItems: "center", fontFamily: HAND, fontSize: 44, color: P.ink, opacity: ramp(c.sec, 0.1 + i * 0.5, 0.3), whiteSpace: "nowrap" }}>{b.label}</div>
                <div style={{ position: "absolute", left: x0 + 60 + lw, top: y + rh * 0.2, width: w, height: rh * 0.6, background: col, borderRadius: 8 }} />
                <div style={{ position: "absolute", left: x0 + 60 + lw + w + 16, top: y, height: rh, display: "flex", alignItems: "center", fontFamily: NUM, fontWeight: 700, fontSize: 48, color: b.c ?? P.ink, opacity: ramp(c.sec, 0.9 + i * 0.5, 0.3), whiteSpace: "nowrap" }}>{b.shown ?? b.v.toLocaleString("en-US")}</div>
              </React.Fragment>
            );
          })}
          {body.caption && <div style={{ position: "absolute", left: cx, top: top + 60 + n * rh + 14, transform: "translate(-50%, 0)", width: W, textAlign: "center", fontFamily: HAND, fontSize: 44, color: P.crimson, opacity: ramp(c.sec, 0.6 + n * 0.5) }}>{body.caption}</div>}
        </>
      );
    }
    return (
      <>
        {body.bars.map((b, i) => {
          const f = ease(ramp(c.sec, 0.3 + i * 0.5, 0.9));
          const y = y0 + i * gap;
          return (
            <React.Fragment key={i}>
              <div style={{ position: "absolute", left: x0 + 60, top: y, fontFamily: HAND, fontSize: 44, color: P.ink, opacity: ramp(c.sec, 0.1 + i * 0.5, 0.3) }}>{b.label}</div>
              <div style={{ position: "absolute", left: x0 + 60, top: y + 56, width: (bw * 0.64 * b.v * f) / max, height: bh * 0.6, background: b.c ?? (i === n - 1 ? P.crimson : "#6b5f52"), borderRadius: 8 }} />
              <div style={{ position: "absolute", left: x0 + 60 + (bw * 0.64 * b.v * f) / max + 16, top: y + 44, fontFamily: NUM, fontWeight: 700, fontSize: 52, color: b.c ?? (i === n - 1 ? P.crimson : P.ink), opacity: ramp(c.sec, 0.9 + i * 0.5, 0.3), whiteSpace: "nowrap" }}>
                {b.shown ?? b.v.toLocaleString("en-US")}
              </div>
            </React.Fragment>
          );
        })}
        {body.caption && (
          <div style={{ position: "absolute", left: cx, top: y0 + n * gap + (compact ? 20 : 30), transform: "translate(-50%, 0)", width: W, textAlign: "center", fontFamily: HAND, fontSize: 48, color: P.crimson, opacity: ramp(c.sec, 0.6 + n * 0.5) }}>
            {body.caption}
          </div>
        )}
      </>
    );
  }
  if ("scroll" in body) {
    const { items, cur, caption } = body.scroll;
    const per = Math.ceil(items.length / Math.ceil(items.length / 9));
    const rows = Math.ceil(items.length / per);
    const sx = x0 + 70;
    const sw = W - 140;
    const r = Math.min(58, (sw / per) * 0.42);
    const sy = 230;
    const sh = 110 + rows * 130;
    const open = ease(ramp(c.sec, 0, 0.6));
    return (
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${sx + sw / 2} ${sy + sh / 2}) scale(${0.3 + 0.7 * open} 1) translate(${-(sx + sw / 2)} ${-(sy + sh / 2)})`}>
          <rect x={sx} y={sy} width={sw} height={sh} rx={10} fill="#f1dcae" stroke={P.ink} strokeWidth={5} />
          <rect x={sx - 26} y={sy - 16} width={30} height={sh + 32} rx={12} fill="#8a5a2b" stroke={P.ink} strokeWidth={4} />
          <rect x={sx + sw - 4} y={sy - 16} width={30} height={sh + 32} rx={12} fill="#8a5a2b" stroke={P.ink} strokeWidth={4} />
        </g>
        {items.map((it, i) => {
          const row = Math.floor(i / per);
          const inRow = Math.min(per, items.length - row * per);
          const x = sx + sw / 2 + (i % per - (inRow - 1) / 2) * (sw / per);
          const y = sy + 120 + row * 130;
          const s = pop(c.sec, 0.4 + i * 0.04);
          const done = i < cur;
          const now = i === cur;
          const pulse = now ? 1 + 0.08 * Math.sin(c.sec * 5) : 1;
          return (
            <g key={i} transform={`translate(${x} ${y}) scale(${s * pulse})`} opacity={s > 0 ? 1 : 0}>
              <circle r={r} fill={now ? P.crimson : done ? "#d9a35b" : "#f7e8c6"} stroke={now ? P.ink : "#8a6a3a"} strokeWidth={now ? 6 : 4} />
              <text y={14} textAnchor="middle" fontFamily={NUM} fontWeight={700} fontSize={(it.length > 5 ? 24 : it.length > 4 ? 30 : 36) * (r / 50)} fill={now ? "#fff" : done ? P.ink : "#8a6a3a"}>
                {it}
              </text>
            </g>
          );
        })}
        {caption && (
          <text x={sx + sw / 2} y={sy + sh + 90} textAnchor="middle" fontFamily={HAND} fontSize={52} fill={P.ink} opacity={ramp(c.sec, 0.8)}>
            {caption}
          </text>
        )}
      </svg>
    );
  }
  if ("figs" in body) {
    const n = body.figs.length;
    const cols = Math.min(n, 3);
    const rows = Math.ceil(n / cols);
    const tw = (W - 40 * (cols - 1)) / cols;
    const th = rows > 1 ? 360 : 600;
    return (
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        {body.figs.map((t, i) => {
          const tx = x0 + (i % cols) * (tw + 40);
          const ty = top + 20 + Math.floor(i / cols) * (th + 30);
          const s = pop(c.sec, stag(i, n));
          const sc = rows > 1 ? 0.55 : Math.min(0.95, tw / 380);
          // long labels wrap onto two lines instead of shrinking
          const words = t.label.split(" ");
          const lines = t.label.length > 16 && words.length > 1 ? [words.slice(0, Math.ceil(words.length / 2)).join(" "), words.slice(Math.ceil(words.length / 2)).join(" ")] : [t.label];
          const fs = Math.min(rows > 1 ? 32 : 40, (tw * 1.8) / Math.max(...lines.map((l) => l.length)));
          return (
            <g key={i} transform={`translate(${tx + tw / 2} ${ty + th / 2}) scale(${s}) translate(${-tx - tw / 2} ${-ty - th / 2})`} opacity={s > 0 ? 1 : 0}>
              <rect x={tx} y={ty} width={tw} height={th} rx={18} fill="rgba(255,246,224,0.75)" stroke={P.parchDeep} strokeWidth={4} />
              <Person x={tx + tw / 2} y={ty + th - 76 - (lines.length - 1) * fs} scale={sc} {...t.p} />
              {lines.map((ln, j) => (
                <text key={j} x={tx + tw / 2} y={ty + th - 22 - (lines.length - 1 - j) * fs * 1.05} textAnchor="middle" fontFamily={HAND} fontSize={fs} fill={P.ink}>
                  {ln}
                </text>
              ))}
            </g>
          );
        })}
      </svg>
    );
  }
  if ("shape" in body) {
    const pts = body.shape.flat();
    const lo = pts.map((q) => q[0]);
    const la = pts.map((q) => q[1]);
    const [l0, l1, a0, a1] = [Math.min(...lo), Math.max(...lo), Math.min(...la), Math.max(...la)];
    const kx = Math.cos((((a0 + a1) / 2) * Math.PI) / 180);
    const sc = Math.min(330 / (a1 - a0), (W * 0.45) / ((l1 - l0) * kx));
    const ox = x0 + W * 0.72 - ((l1 - l0) * kx * sc) / 2;
    const oy = 330;
    const d = body.shape.map((r) => r.map(([q, w], i) => `${i ? "L" : "M"}${ox + (q - l0) * kx * sc} ${oy + (a1 - w) * sc}`).join(" ") + " Z").join(" ");
    const s = pop(c.sec, 0.9);
    const cxs = x0 + W * 0.72;
    return (
      <>
        <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
          <g transform={`translate(${cxs} 500) scale(${s}) translate(${-cxs} -500)`} opacity={s > 0 ? 1 : 0}>
            <path d={d} fill={body.color ?? "#f08a2a"} stroke={P.ink} strokeWidth={4} strokeLinejoin="round" />
          </g>
        </svg>
        {body.big && (
          <div style={{ position: "absolute", left: x0, top: 380, width: W * 0.45, textAlign: "center", fontFamily: NUM, fontWeight: 700, fontSize: 150, color: P.crimson, opacity: ramp(c.sec, 0.1, 0.4) }}>{body.big}</div>
        )}
        <div style={{ position: "absolute", left: x0, top: 720, width: W, textAlign: "center", fontFamily: HAND, fontSize: 52, color: P.ink, opacity: ramp(c.sec, 0.5) }}>
          {body.caption}
          {body.note && <div style={{ fontSize: 36, opacity: 0.6 }}>{body.note}</div>}
        </div>
      </>
    );
  }
  if ("scene" in body) {
    return (
      <div style={{ position: "absolute", left: x0 + 20, top: top + 10, width: W - 40, height: ((W - 40) * 9) / 16, overflow: "hidden", borderRadius: 18, border: `6px solid ${P.ink}`, boxShadow: "0 12px 34px rgba(0,0,0,0.3)" }}>
        <div style={{ width: 1920, height: 1080, transform: `scale(${(W - 40) / 1920})`, transformOrigin: "0 0" }}>
          <SceneView spec={body.scene} c={c} />
        </div>
        {body.caption && <Tape x={(W - 40) / 2} y={((W - 40) * 9) / 16 - 80} text={body.caption} size={30} />}
      </div>
    );
  }
  return null;
};

const CardView: React.FC<{ s: CardShot; c: Ctx; bg?: React.ReactNode }> = ({ s, c, bg }) => {
  const side = s.host ?? "l";
  const kit = useKit();
  const x0 = side === "l" ? (kit.host ? 500 : 640) : 90;
  const x1 = side === "l" ? 1830 : kit.host ? 1420 : 1280;
  if (kit.cardBg === "blur" && bg) {
    const o = ramp(c.sec, 0, 0.3);
    return (
      <AbsoluteFill>
        <AbsoluteFill style={{ filter: "blur(14px) brightness(0.62) saturate(0.95)", transform: "scale(1.06)" }}>{bg}</AbsoluteFill>
        <div
          style={{
            position: "absolute",
            left: x0 - 40,
            width: x1 - x0 + 80,
            top: 26,
            height: 690,
            borderRadius: 26,
            background: "rgba(248,236,206,0.88)",
            boxShadow: "0 18px 50px rgba(0,0,0,0.45)",
            border: `3px solid ${P.goldDeep}`,
            opacity: o,
            transform: `scale(${0.97 + 0.03 * o})`,
          }}
        />
        {s.title && (
          <div style={{ position: "absolute", left: x0, width: x1 - x0, top: 0, opacity: ramp(c.sec, 0, 0.3) }}>
            <CardTitle text={s.title} y={70} />
          </div>
        )}
        <CardContent body={s.body} c={c} x0={x0} x1={x1} hasTitle={!!s.title} />
        <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 0 10px rgba(0,0,0,0.55))" }}>
          <HostOnCard side={side} mood={s.mood ?? "happy"} c={c} />
        </div>
      </AbsoluteFill>
    );
  }
  return (
    <Parchment>
      {s.title && (
        <div style={{ position: "absolute", left: x0, width: x1 - x0, top: 0, opacity: ramp(c.sec, 0, 0.3) }}>
          <CardTitle text={s.title} y={70} />
        </div>
      )}
      <CardContent body={s.body} c={c} x0={x0} x1={x1} hasTitle={!!s.title} />
      <HostOnCard side={side} mood={s.mood ?? "happy"} c={c} />
    </Parchment>
  );
};

// ---------------------------------------------------------------- close-up over the blurred previous shot
const CloseView: React.FC<{ s: CloseShot; c: Ctx; bg: React.ReactNode }> = ({ s, c, bg }) => {
  const mood = s.mood ?? "surprised";
  const kit = useKit();
  const sIn = 0.92 + 0.08 * ease(ramp(c.sec, 0, 0.35));
  const hasSide = !!s.side;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ filter: "blur(16px) brightness(0.72) saturate(0.9)", transform: "scale(1.06)" }}>{bg}</AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: 46,
          width: "100%",
          textAlign: "center",
          fontFamily: TITLE,
          fontWeight: 900,
          fontSize: 76,
          color: "#fff",
          textShadow: "0 4px 16px rgba(0,0,0,0.65)",
          letterSpacing: 3,
          opacity: ramp(c.sec, 0.1, 0.3),
          transform: `translateY(${(1 - ramp(c.sec, 0.1, 0.3)) * -20}px)`,
        }}
      >
        {s.heading}
      </div>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <g transform={`translate(${hasSide ? 640 : 960} 1080) scale(${sIn}) translate(${hasSide ? -640 : -960} -1080)`}>
          <Host
            x={hasSide ? 640 : 900}
            y={1072}
            scale={kit.host?.close ?? 1.12}
            mood={mood}
            armsUp={mood === "surprised"}
            point={mood === "smug" || hasSide ? 70 + 5 * Math.sin(c.sec * 1.2) : undefined}
            talk={c.talk} mouthShape={c.mouth ?? undefined}
            blink={c.blink}
            look={hasSide ? 0.8 : 0}
          />
        </g>
      </svg>
      {hasSide && (
        <div style={{ position: "absolute", left: 1120, top: 400, width: 740, fontFamily: NUM, fontWeight: 700, fontSize: 96, color: "#fff", textShadow: "0 4px 14px rgba(0,0,0,0.6)", lineHeight: 1.05, opacity: ramp(c.sec, 0.5, 0.4) }}>
          {s.side}
          {s.sideSub && <div style={{ fontFamily: HAND, fontWeight: 400, fontSize: 46, marginTop: 10 }}>{s.sideSub}</div>}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- archival (never full screen)
/** Is this file in public/? (an archive image that never downloaded must not crash a night render — 05 America) */
const hasStatic = (() => {
  let names: Set<string> | null = null;
  return (p: string) => {
    if (!names) names = new Set(getStaticFiles().map((f) => f.name.replace(/\\/g, "/")));
    return names.has(p);
  };
})();

const ArchiveView: React.FC<{ s: ArchiveShot; c: Ctx }> = ({ s, c }) => {
  const kit = useKit();
  if (!hasStatic(`${kit.imgRoot}/${s.img}`)) {
    // fallback: a host card with the caption, so the film still renders; re-render the part once the image exists
    return <CardView s={{ kind: "card", b: s.b, note: s.note, title: s.cap, host: "r", mood: "happy", body: { quote: s.sub ?? s.cap } }} c={c} />;
  }
  const src = staticFile(`${kit.imgRoot}/${s.img}`);
  const push = 1 + 0.08 * ease(c.t);
  const [fx, fy] = s.focus ?? [0.5, 0.5];
  const hiF = s.hi ? ramp(c.sec, Math.min(1.2, c.dur * 0.3), 0.6) : 0;
  return (
    <AbsoluteFill style={{ background: "#1c1a17", overflow: "hidden" }}>
      <Img src={src} style={{ position: "absolute", inset: -60, width: "calc(100% + 120px)", height: "calc(100% + 120px)", objectFit: "cover", filter: "blur(28px) brightness(0.55) saturate(0.8)" }} />
      <div style={{ position: "absolute", left: "50%", top: "53%", transform: "translate(-50%, -50%)" }}>
        <div style={{ padding: 14, background: "#f4ead2", boxShadow: "0 18px 50px rgba(0,0,0,0.55)" }}>
          <div style={{ position: "relative", overflow: "hidden" }}>
            <Img src={src} style={{ display: "block", maxWidth: 1300, maxHeight: 790, transform: `scale(${push})`, transformOrigin: `${fx * 100}% ${fy * 100}%` }} />
            {s.hi && (
              <div
                style={{
                  position: "absolute",
                  left: `${(fx + (s.hi[0] - fx) * push) * 100}%`,
                  top: `${(fy + (s.hi[1] - fy) * push) * 100}%`,
                  width: `${s.hi[2] * push * 100}%`,
                  height: `${s.hi[3] * push * 100}%`,
                  border: `6px solid ${P.gold}`,
                  borderRadius: 10,
                  boxShadow: "0 0 0 2000px rgba(0,0,0,0.25), 0 0 18px rgba(247,189,47,0.8)",
                  opacity: hiF,
                }}
              />
            )}
          </div>
        </div>
      </div>
      <Tape x={960} y={30} text={s.cap} sub={s.sub} size={34} />
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- text-only card (gravest moments)
const TextView: React.FC<{ s: TextShot; c: Ctx }> = ({ s, c }) => {
  const flick = 1 + 0.06 * Math.sin(c.sec * 9) * Math.sin(c.sec * 3.7);
  return (
    <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 60%, #2a2018 0%, #0d0b09 70%)" }}>
      <svg viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <defs>
          <radialGradient id="candle-glow">
            <stop offset="0" stopColor="#ffcf7a" stopOpacity={0.45} />
            <stop offset="1" stopColor="#ffcf7a" stopOpacity={0} />
          </radialGradient>
        </defs>
        <circle cx={960} cy={760} r={260 * flick} fill="url(#candle-glow)" />
        <rect x={935} y={790} width={50} height={150} rx={6} fill="#efe6d2" />
        <line x1={960} y1={790} x2={960} y2={770} stroke="#2a1d12" strokeWidth={4} />
        <path d={`M 960 ${700 - 8 * flick} Q 982 748 960 772 Q 938 748 960 ${700 - 8 * flick} Z`} fill="#ffb347" />
        <path d="M 960 735 Q 970 755 960 768 Q 950 755 960 735 Z" fill="#fff3c4" />
      </svg>
      <div style={{ position: "absolute", top: 170, width: "100%", textAlign: "center" }}>
        {s.lines.map((ln, i) => (
          <div key={i} style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 500, fontSize: i === 0 ? 74 : 54, color: "#f4ead2", opacity: ramp(c.sec, 0.4 + i * 1.1, 0.9), margin: "14px 0", letterSpacing: 1 }}>
            {ln}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------- 3D terrain maps (08 China+)
const TerrainShotView: React.FC<{ s: TerrainShot; c: Ctx }> = ({ s, c }) => {
  const kit = useKit();
  return <TerrainView s={s} c={c} regions={kit.regions} hostScale={kit.host?.map ?? 0.95} />;
};

// ---------------------------------------------------------------- the track
const renderShot = (pl: Planned, c: Ctx, prev?: { pl: Planned; c: Ctx }): React.ReactNode => {
  const s = pl.shot;
  switch (s.kind) {
    case "map":
      return <MapView s={s} c={c} />;
    case "card":
      return <CardView s={s} c={c} bg={prev ? renderShot(prev.pl, prev.c) : undefined} />;
    case "close":
      return <CloseView s={s} c={c} bg={prev ? renderShot(prev.pl, prev.c) : <Parchment />} />;
    case "archive":
      return <ArchiveView s={s} c={c} />;
    case "text":
      return <TextView s={s} c={c} />;
    case "scene":
      return <SceneView spec={s} c={c} />;
    case "terrain":
      return <TerrainShotView s={s} c={c} />;
    case "draw":
      return <>{s.draw(c)}</>;
  }
};

const ChapterTag: React.FC<{ n: number; title: string; sec: number }> = ({ n, title, sec }) => {
  const o = ramp(sec, 0.3, 0.4) * (1 - ramp(sec, 3.6, 0.5));
  if (o <= 0) return null;
  return (
    <div data-guard="chapter card" style={{ position: "absolute", left: 60, bottom: 54, opacity: o, transform: `translateX(${(1 - o) * -30}px)` }}>
      <div style={{ background: P.royalDeep, color: P.goldLight, fontFamily: TITLE, fontWeight: 700, fontSize: 26, letterSpacing: 4, padding: "6px 18px", display: "inline-block" }}>CHAPTER {n}</div>
      <div style={{ background: "rgba(255,246,224,0.96)", color: P.ink, fontFamily: TITLE, fontWeight: 900, fontSize: 44, padding: "6px 22px 10px", boxShadow: "0 4px 14px rgba(0,0,0,0.35)" }}>{title}</div>
    </div>
  );
};

export const ShotTrack: React.FC<{ plan: Planned[]; kit: StoryKit; chapters: string[] }> = ({ plan, kit, chapters }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const abs = frame / fps;
  let lo = 0;
  let hi = plan.length - 1;
  while (lo < hi) {
    const m = (lo + hi + 1) >> 1;
    if (plan[m].from <= abs) lo = m;
    else hi = m - 1;
  }
  const pl = plan[lo];
  const mk = (p: Planned, at: number): Ctx => {
    const dur = p.to - p.from;
    const sec = at - p.from;
    return { t: Math.min(1, Math.max(0, sec / dur)), from: p.from, sec, dur, abs: at, frame, talk: talkAt(kit.words, at), mouth: mouthAt(kit.words, at), blink: frame % 113 < 4 };
  };
  const c = mk(pl, abs);
  // close-up background: the last shot without the host in it (no cards, close-ups or host-on-map shots), and not a
  // text-only card (its blurred words would show behind the host)
  const hasHost = (p: Planned) =>
    p.shot.kind === "card" || p.shot.kind === "close" || p.shot.kind === "text" || ((p.shot.kind === "map" || p.shot.kind === "terrain") && !!p.shot.host);
  const bgFor = (idx: number) => {
    let j = idx - 1;
    while (j >= 0 && hasHost(plan[j])) j--;
    const prev = j >= 0 ? { pl: plan[j], c: mk(plan[j], plan[j].to - 0.01) } : undefined;
    if (prev) {
      prev.c.talk = 0;
      prev.c.mouth = null;
    }
    return prev;
  };
  // 08 China+: dissolve from the previous shot over kit.xfade seconds (user, 2026-12-08: cuts "not smooth")
  const xf = kit.xfade ?? 0;
  const inX = xf > 0 && lo > 0 && c.sec < xf;
  const node = useMemo(() => renderShot(pl, c, bgFor(lo)), [pl, frame]); // eslint-disable-line react-hooks/exhaustive-deps
  const outNode = useMemo(() => {
    if (!inX) return null;
    const op = plan[lo - 1];
    const oc = mk(op, abs);
    oc.talk = 0;
    oc.mouth = null;
    return renderShot(op, oc, bgFor(lo - 1));
  }, [inX, lo, frame]); // eslint-disable-line react-hooks/exhaustive-deps
  const k = inX ? interpolate(c.sec, [0, xf], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease }) : 1;
  return (
    <KitCtx.Provider value={kit}>
      <AbsoluteFill style={{ background: "#000" }}>
        {outNode}
        {inX ? <AbsoluteFill style={{ opacity: k }}>{node}</AbsoluteFill> : node}
        {pl.firstOfChapter && pl.ch > 0 && <ChapterTag n={pl.ch} title={chapters[pl.ch]} sec={c.sec} />}
      </AbsoluteFill>
    </KitCtx.Provider>
  );
};

