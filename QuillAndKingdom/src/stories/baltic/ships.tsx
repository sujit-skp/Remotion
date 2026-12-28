// 16 Baltic Fleet 1904–05 — the ships and the sea. Flat side profiles in the channel's style (thick ink outlines,
// bright flat colours). Every ship's origin is its waterline centre; bow points to +x when facing = 1.
// Liveries (1905): the Second Pacific Squadron sailed with BLACK hulls and BUFF funnels with black tops (so the
// gunners could tell friend from foe); the Japanese fleet was dark grey all over.
import React from "react";
import { P } from "../../branding/art";

export const INK = "#1d1712";
const S = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const RU = { hull: "#26262c", upper: "#e9e2cf", funnel: "#e3b54a", cap: "#1a1a1e", boot: "#b2402e" };
export const JP = { hull: "#5c6470", upper: "#7a838f", funnel: "#5c6470", cap: "#2a2e36", boot: "#8a3a30" };

// ---------------------------------------------------------------- flags
/** the Union Jack in a w×h box at (x, y): blue, white + red saltires, white + red crosses */
const UnionJack: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => {
  const id = `uj${React.useId().replace(/:/g, "")}`;
  return (
    <g stroke="none">
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
      <g clipPath={`url(#${id})`}>
        <rect x={x - 6} y={y - 6} width={w + 12} height={h + 12} fill="#1f3a7a" />
        <path d={`M ${x} ${y} L ${x + w} ${y + h} M ${x} ${y + h} L ${x + w} ${y}`} stroke="#fbfaf6" strokeWidth={h * 0.22} />
        <path d={`M ${x} ${y} L ${x + w} ${y + h} M ${x} ${y + h} L ${x + w} ${y}`} stroke="#c8202a" strokeWidth={h * 0.08} />
        <path d={`M ${x + w / 2} ${y - 6} L ${x + w / 2} ${y + h + 6} M ${x - 6} ${y + h / 2} L ${x + w + 6} ${y + h / 2}`} stroke="#fbfaf6" strokeWidth={h * 0.34} />
        <path d={`M ${x + w / 2} ${y - 6} L ${x + w / 2} ${y + h + 6} M ${x - 6} ${y + h / 2} L ${x + w + 6} ${y + h / 2}`} stroke="#c8202a" strokeWidth={h * 0.2} />
      </g>
    </g>
  );
};
/** uk = the merchant Red Ensign (ships); uj = the Union Jack (ashore) */
export type FlagKind = "ru" | "jp" | "uk" | "uj" | "de" | "white" | "redcross" | "z" | "red" | "none";
/** clips a ship at its waterline (ship units, y = 7) and draws the foam line; `hw` = half length */
const Wet: React.FC<{ hw: number; children: React.ReactNode }> = ({ hw, children }) => {
  const id = `wet${React.useId().replace(/:/g, "")}`;
  return (
    <g>
      <clipPath id={id}>
        <rect x={-1100} y={-1100} width={2200} height={1107} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
      <path d={`M ${-hw - 26} 8 Q ${-hw * 0.5} 2 0 8 T ${hw + 26} 8`} fill="none" stroke="#e8f6ff" strokeWidth={6} strokeLinecap="round" opacity={0.75} />
    </g>
  );
};

/** a flag flying from (x, y) = the top of its pole, to the left (stern side) when dir = -1 */
export const Flag: React.FC<{ x: number; y: number; kind: FlagKind; w?: number; dir?: 1 | -1; sec?: number }> = ({ x, y, kind, w = 70, dir = -1, sec = 0 }) => {
  if (kind === "none") return null;
  const h = w * 0.66;
  const wave = Math.sin(sec * 4) * w * 0.05;
  const fx = (u: number) => x + dir * u * w;
  const d = `M ${x} ${y} Q ${fx(0.5)} ${y - wave} ${fx(1)} ${y + wave} L ${fx(1)} ${y + h + wave} Q ${fx(0.5)} ${y + h - wave} ${x} ${y + h} Z`;
  const id = `fl${kind}${Math.round(x)}${Math.round(y)}`;
  return (
    <g>
      <clipPath id={id}>
        <path d={d} />
      </clipPath>
      <path d={d} fill={kind === "de" ? "#1a1a1a" : kind === "uk" || kind === "red" ? "#c8202a" : "#fbfaf6"} />
      <g clipPath={`url(#${id})`} stroke="none">
        {kind === "z" && (
          <g>
            <path d={`M ${x} ${y - 6} L ${fx(1)} ${y - 6} L ${fx(0.5)} ${y + h / 2} Z`} fill="#f7cf2f" />
            <path d={`M ${fx(1)} ${y - 6} L ${fx(1)} ${y + h + 6} L ${fx(0.5)} ${y + h / 2} Z`} fill="#2552c4" />
            <path d={`M ${x} ${y + h + 6} L ${fx(1)} ${y + h + 6} L ${fx(0.5)} ${y + h / 2} Z`} fill="#dc3b33" />
            <path d={`M ${x} ${y - 6} L ${x} ${y + h + 6} L ${fx(0.5)} ${y + h / 2} Z`} fill="#141414" />
          </g>
        )}
        {kind === "ru" && (
          <g stroke="#2a55b8" strokeWidth={w * 0.16}>
            <line x1={x} y1={y} x2={fx(1)} y2={y + h} />
            <line x1={x} y1={y + h} x2={fx(1)} y2={y} />
          </g>
        )}
        {kind === "jp" && (
          <g>
            {Array.from({ length: 16 }, (_, k) => {
              const a = (k / 16) * Math.PI * 2;
              const cx = fx(0.42), cy = y + h / 2;
              return k % 2 === 0 ? <path key={k} d={`M ${cx} ${cy} L ${cx + Math.cos(a) * w * 1.2} ${cy + Math.sin(a) * w * 1.2} L ${cx + Math.cos(a + 0.2) * w * 1.2} ${cy + Math.sin(a + 0.2) * w * 1.2} Z`} fill={P.crimson} /> : null;
            })}
            <circle cx={fx(0.42)} cy={y + h / 2} r={h * 0.26} fill={P.crimson} />
          </g>
        )}
        {kind === "de" && (
          <g>
            <rect x={Math.min(x, fx(1))} y={y + h / 3} width={w} height={h / 3} fill="#fbfaf6" />
            <rect x={Math.min(x, fx(1))} y={y + (2 * h) / 3} width={w} height={h / 3 + 4} fill="#c8202a" />
          </g>
        )}
        {kind === "uk" && <UnionJack x={dir < 0 ? fx(0.48) : x} y={y - wave * 0.4} w={w * 0.48} h={h * 0.5} />}
        {kind === "uj" && <UnionJack x={Math.min(x, fx(1))} y={y - w * 0.04} w={w} h={h + w * 0.08} />}
        {kind === "redcross" && (
          <g fill="#c8202a">
            <rect x={fx(0.5) - w * 0.08} y={y + h * 0.18} width={w * 0.16} height={h * 0.64} />
            <rect x={Math.min(fx(0.26), fx(0.74))} y={y + h * 0.42} width={w * 0.48} height={h * 0.16} />
          </g>
        )}
      </g>
      <path d={d} fill="none" stroke={INK} strokeWidth={3.5} />
    </g>
  );
};

// ---------------------------------------------------------------- smoke
/** funnel smoke drifting astern (to -x); `k` 0..1 = how much */
export const FunnelSmoke: React.FC<{ x: number; y: number; sec: number; k?: number; c?: string; s?: number }> = ({ x, y, sec, k = 1, c = "#4a4650", s = 1 }) =>
  k <= 0 ? null : (
    <g opacity={0.6 * k} stroke="none">
      {Array.from({ length: 9 }, (_, i) => {
        const u = (sec * 0.35 + i / 9) % 1;
        return <circle key={i} cx={x - u * 250 * s} cy={y - 8 * s - u * 62 * s} r={(16 + u * 38) * s} fill={c} opacity={1 - u * 0.75} />;
      })}
    </g>
  );

/** a muzzle flash: a spiky burst (never drawn over the flags) */
export const Flash: React.FC<{ x: number; y: number; r: number; o?: number }> = ({ x, y, r, o = 1 }) => {
  const star = (R: number, q: number) =>
    Array.from({ length: 18 }, (_, i) => {
      const a = (i / 18) * Math.PI * 2;
      const rr = i % 2 ? R * q : R * (0.82 + 0.18 * Math.sin(i * 5));
      return `${i ? "L" : "M"} ${(x + Math.cos(a) * rr).toFixed(1)} ${(y + Math.sin(a) * rr).toFixed(1)}`;
    }).join(" ") + " Z";
  return (
    <g opacity={o} strokeLinejoin="round">
      <path d={star(r, 0.6)} fill="#ff9a2e" stroke="#e8602a" strokeWidth={4} />
      <path d={star(r * 0.62, 0.6)} fill="#ffe27a" stroke="none" />
    </g>
  );
};

// ---------------------------------------------------------------- the warship
export type ShipKind = "borodino" | "oslyabya" | "oldbb" | "coastal" | "aurora" | "mikasa" | "jcruiser" | "repair";
const SPEC: Record<ShipKind, { len: number; free: number; funnels: number; fh: number; main: number; sec: number; masts: 1 | 2; cruiser?: boolean; merchant?: boolean }> = {
  borodino: { len: 880, free: 78, funnels: 2, fh: 170, main: 2, sec: 3, masts: 2 },
  oslyabya: { len: 900, free: 90, funnels: 3, fh: 160, main: 2, sec: 2, masts: 2 },
  oldbb: { len: 760, free: 64, funnels: 2, fh: 130, main: 2, sec: 1, masts: 2 },
  coastal: { len: 600, free: 48, funnels: 2, fh: 150, main: 2, sec: 0, masts: 1 },
  aurora: { len: 820, free: 70, funnels: 3, fh: 200, main: 0, sec: 0, masts: 2, cruiser: true },
  mikasa: { len: 900, free: 80, funnels: 2, fh: 160, main: 2, sec: 2, masts: 2 },
  jcruiser: { len: 820, free: 70, funnels: 2, fh: 150, main: 2, sec: 1, masts: 2 },
  repair: { len: 700, free: 80, funnels: 1, fh: 170, main: 0, sec: 0, masts: 2, merchant: true },
};

export type WarshipProps = {
  x: number;
  y: number;
  s?: number;
  kind?: ShipKind;
  facing?: 1 | -1;
  navy?: "ru" | "jp";
  flag?: FlagKind;
  sec?: number;
  smoke?: number;
  /** 0..1 battle damage: fires, holes, a fallen mast/funnel at 1 */
  damage?: number;
  /** roll in degrees (+ = heeling to port/away), for capsizing */
  roll?: number;
  /** how far she has settled (ship px at s=1): sinks behind the waterline clip */
  sink?: number;
  /** guns firing flashes 0..1 */
  fire?: number;
  /** main gun elevation (deg) */
  elev?: number;
  /** night: portholes lit, dark hull */
  night?: boolean;
  /** sitting low in the water (px at s=1): coal overload; draws the armour belt band so it can be seen going under */
  belt?: boolean;
  label?: string;
};

export const Warship: React.FC<WarshipProps> = ({
  x, y, s = 1, kind = "borodino", facing = 1, navy = "ru", flag, sec = 0, smoke = 1, damage = 0, roll = 0, sink = 0, fire = 0, elev = 6, night = false, belt = false,
}) => {
  const sp = SPEC[kind];
  const C = navy === "ru" ? RU : JP;
  const L = sp.len / 2;
  const F = sp.free;
  const bob = Math.sin(sec * 1.3) * 3;
  const hullC = night ? "#121216" : C.hull;
  const upC = night ? "#3a3a40" : sp.merchant ? "#e9e2cf" : C.upper;
  const fl = flag ?? navy;
  // funnels between -0.2L and +0.1L
  const fx = Array.from({ length: sp.funnels }, (_, i) => (sp.funnels === 1 ? -0.05 : -0.22 + (0.3 * i) / (sp.funnels - 1)) * sp.len);
  const fw = sp.cruiser ? 34 : 54;
  const deckY = -F;
  const supTop = deckY - 70;
  const mastX = sp.masts === 2 ? [0.26 * sp.len, -0.34 * sp.len] : [0.12 * sp.len];
  const mastH = 330;
  const turrets = sp.main ? [0.33 * sp.len, -0.36 * sp.len] : [];
  const secT = Array.from({ length: sp.sec }, (_, i) => (sp.sec === 1 ? 0.16 : 0.18 - (0.42 * i) / (sp.sec - 1)) * sp.len);
  const fallen = damage >= 0.85;
  return (
    <g transform={`translate(${x} ${y + bob * s}) scale(${s * facing} ${s})`} {...S}>
      <Wet hw={L}>
      <g transform={`translate(0 ${sink}) rotate(${roll})`}>
      {/* smoke (drawn first: behind) */}
      {fx.map((f, i) => (
        <FunnelSmoke key={i} x={f} y={deckY - 70 - sp.fh} sec={sec + i * 0.3} k={smoke * (fallen && i === 0 ? 0 : 1)} c={damage > 0.3 ? "#2a2628" : "#4a4650"} />
      ))}
      {/* masts + fighting tops */}
      {mastX.map((m, i) => (
        <g key={i} transform={fallen && i === 0 ? `rotate(-38 ${m} ${deckY - 40})` : undefined}>
          <line x1={m} y1={deckY} x2={m} y2={deckY - mastH} strokeWidth={9} />
          <line x1={m - 60} y1={deckY - mastH + 60} x2={m + 60} y2={deckY - mastH + 60} strokeWidth={5} />
          {!sp.merchant && <rect x={m - 34} y={deckY - mastH + 110} width={68} height={30} rx={6} fill={upC} />}
          {!sp.merchant && <rect x={m - 26} y={deckY - mastH + 190} width={52} height={24} rx={5} fill={upC} />}
          {i === 0 && <Flag x={m} y={deckY - mastH - 4} kind={fl} w={70} dir={-1} sec={sec} />}
        </g>
      ))}
      {/* funnels */}
      {fx.map((f, i) =>
        fallen && i === 0 ? (
          <g key={i} transform={`rotate(-70 ${f} ${deckY - 70})`}>
            <rect x={f - fw / 2} y={deckY - 70 - sp.fh * 0.6} width={fw} height={sp.fh * 0.6} rx={8} fill={sp.merchant ? "#26262c" : C.funnel} />
          </g>
        ) : (
          <g key={i}>
            <rect x={f - fw / 2} y={deckY - 70 - sp.fh} width={fw} height={sp.fh + 78} rx={8} fill={sp.merchant ? "#26262c" : C.funnel} />
            <rect x={f - fw / 2} y={deckY - 70 - sp.fh} width={fw} height={sp.fh * 0.16} rx={6} fill={C.cap} />
            {damage > 0.4 + i * 0.15 && <path d={`M ${f - 10} ${deckY - 70 - sp.fh * 0.55} l 14 -10 l 6 16 l -10 10 Z`} fill="#141414" strokeWidth={3} />}
          </g>
        ),
      )}
      {/* superstructure: forward bridge block + aft block */}
      <path d={`M ${0.1 * sp.len} ${deckY} L ${0.1 * sp.len} ${supTop} L ${0.24 * sp.len} ${supTop} L ${0.27 * sp.len} ${deckY} Z`} fill={upC} />
      <rect x={0.13 * sp.len} y={supTop - 50} width={0.1 * sp.len} height={50} rx={6} fill={upC} />
      <rect x={0.12 * sp.len} y={supTop - 62} width={0.12 * sp.len} height={14} rx={4} fill={night ? "#2a2a30" : "#c9c2b0"} />
      <path d={`M ${-0.3 * sp.len} ${deckY} L ${-0.3 * sp.len} ${deckY - 52} L ${-0.12 * sp.len} ${deckY - 52} L ${-0.1 * sp.len} ${deckY} Z`} fill={upC} />
      <rect x={-0.27 * sp.len} y={deckY - 72} width={0.26 * sp.len} height={22} rx={5} fill={upC} />
      {/* lifeboats */}
      {[-0.05, 0.05].map((b) => <path key={b} d={`M ${b * sp.len - 40} ${deckY - 80} Q ${b * sp.len} ${deckY - 64} ${b * sp.len + 40} ${deckY - 80} Z`} fill={night ? "#4a4a50" : "#fbfaf6"} strokeWidth={4} />)}
      {/* hull: ram bow at +L, rounded stern at -L */}
      <path d={`M ${-L} ${deckY + 14} Q ${-L - 18} ${deckY + 40} ${-L + 10} 40 L ${L - 20} 40 Q ${L + 6} 30 ${L + 10} 14 L ${L - 6} ${deckY - 12} Z`} fill={hullC} />
      {/* boot topping at the waterline */}
      <path d={`M ${-L + 2} -6 L ${L + 2} -6 L ${L + 8} 6 L ${-L + 6} 6 Z`} fill={C.boot} strokeWidth={3} />
      {/* the armour belt (diagram mode) */}
      {belt && <rect x={-0.42 * sp.len} y={-34} width={0.84 * sp.len} height={58} fill="#8e99a5" strokeWidth={4} opacity={0.95} />}
      {/* portholes */}
      {Array.from({ length: Math.floor(sp.len / 60) }, (_, i) => {
        const px = -L + 50 + i * 60;
        return <circle key={i} cx={px} cy={deckY + F * 0.45} r={6} fill={night ? "#ffd77a" : "#cfd8e0"} strokeWidth={2.5} />;
      })}
      {/* main turrets + guns */}
      {turrets.map((t, i) => {
        const dir = t > 0 ? 1 : -1;
        return (
          <g key={i}>
            <g transform={`rotate(${-elev * dir} ${t} ${deckY - 34})`}>
              <rect x={dir > 0 ? t + 30 : t - 170} y={deckY - 46} width={140} height={11} fill="#2a2a30" />
              <rect x={dir > 0 ? t + 30 : t - 170} y={deckY - 32} width={140} height={11} fill="#2a2a30" />
            </g>
            <path d={`M ${t - 54} ${deckY} L ${t - 46} ${deckY - 58} Q ${t} ${deckY - 70} ${t + 46} ${deckY - 58} L ${t + 54} ${deckY} Z`} fill={navy === "ru" ? "#3a3a42" : C.upper} />
            {fire > 0 && <Flash x={t + dir * 200} y={deckY - 40 - elev * 3} r={(dir > 0 ? 40 : 24) + (dir > 0 ? 40 : 22) * fire} o={Math.min(1, fire * 1.3)} />}
          </g>
        );
      })}
      {/* secondary turrets / casemate guns */}
      {secT.map((t, i) => (
        <g key={i}>
          <rect x={t + 22} y={deckY + 6} width={60} height={8} fill="#2a2a30" strokeWidth={3} />
          <rect x={t - 26} y={deckY - 8} width={52} height={34} rx={8} fill={navy === "ru" ? "#4a4a52" : C.upper} strokeWidth={4} />
          {fire > 0.3 && <Flash x={t + 100} y={deckY + 10} r={30 * fire} />}
        </g>
      ))}
      {sp.cruiser &&
        [0.36, 0.2, -0.3, -0.4].map((g) => (
          <g key={g}>
            <rect x={g * sp.len + (g > 0 ? 10 : -60)} y={deckY - 20} width={50} height={7} fill="#2a2a30" strokeWidth={3} />
            <rect x={g * sp.len - 16} y={deckY - 30} width={32} height={30} rx={5} fill="#4a4a52" strokeWidth={3} />
          </g>
        ))}
      {sp.merchant &&
        [0.32, -0.32].map((g) => (
          <g key={g}>
            <line x1={g * sp.len} y1={deckY} x2={g * sp.len + 90} y2={deckY - 150} strokeWidth={6} />
            <line x1={g * sp.len + 90} y1={deckY - 150} x2={g * sp.len + 90} y2={deckY - 60} strokeWidth={2.5} />
            <rect x={g * sp.len - 50} y={deckY - 14} width={100} height={14} fill="#6a5a4a" strokeWidth={3} />
          </g>
        ))}
      {/* ensign at the stern */}
      <line x1={-L + 4} y1={deckY + 10} x2={-L - 14} y2={deckY - 172} strokeWidth={5} />
      <Flag x={-L - 14} y={deckY - 170} kind={fl} w={66} dir={-1} sec={sec + 1} />
      {/* battle damage: holes + fires */}
      {damage > 0.15 &&
        [0.3, -0.1, 0.12, -0.28, 0.05].slice(0, Math.ceil(damage * 5)).map((h, i) => (
          <g key={i}>
            <path d={`M ${h * sp.len - 16} ${deckY + 20} l 12 -12 l 16 8 l 6 14 l -18 10 Z`} fill="#141414" strokeWidth={3} />
            <g transform={`translate(${h * sp.len} ${deckY - 30 - (i % 2) * 40})`}>
              {[0, 1, 2].map((k) => {
                const fh = (60 + 30 * Math.sin(sec * 8 + k * 2 + i)) * Math.min(1, damage * 1.4);
                return <path key={k} d={`M ${-30 + k * 30 - 22} 20 Q ${-30 + k * 30 - 14} ${-fh * 0.6} ${-30 + k * 30} ${-fh} Q ${-30 + k * 30 + 14} ${-fh * 0.6} ${-30 + k * 30 + 22} 20 Z`} fill={k % 2 ? "#ffb02e" : "#f2542d"} strokeWidth={3} />;
              })}
            </g>
          </g>
        ))}
      </g>
      </Wet>
    </g>
  );
};

// ---------------------------------------------------------------- small craft
/** destroyer / torpedo boat: low, fast, thin funnels; `tb` = smaller torpedo boat */
export const Destroyer: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; navy?: "ru" | "jp"; tb?: boolean; sec?: number; wake?: number; night?: boolean }> = ({
  x, y, s = 1, facing = 1, navy = "jp", tb = false, sec = 0, wake = 0, night = false,
}) => {
  const C = navy === "ru" ? RU : JP;
  const len = tb ? 300 : 440;
  const L = len / 2;
  const nf = tb ? 1 : navy === "ru" ? 3 : 2;
  return (
    <g transform={`translate(${x} ${y + Math.sin(sec * 2.2) * 3 * s}) scale(${s * facing} ${s})`} {...S}>
      <Wet hw={L}>
      {wake > 0 && <path d={`M ${L} 4 Q ${L + 40} -18 ${L + 10} -30 M ${-L} 6 Q ${-L - 140} 14 ${-L - 300} 4`} fill="none" stroke="#fbfaf6" strokeWidth={8} opacity={wake} />}
      {Array.from({ length: nf }, (_, i) => {
        const f = -0.1 * len + i * 0.13 * len;
        return (
          <g key={i}>
            <FunnelSmoke x={f} y={-120} sec={sec + i * 0.4} k={0.8} s={0.6} />
            <rect x={f - 12} y={-120} width={24} height={86} rx={5} fill={navy === "ru" ? C.funnel : C.hull} />
            <rect x={f - 12} y={-120} width={24} height={14} rx={4} fill={C.cap} strokeWidth={3} />
          </g>
        );
      })}
      <rect x={0.2 * len} y={-74} width={60} height={40} rx={5} fill={night ? "#3a3a40" : C.upper} />
      <line x1={0.26 * len} y1={-40} x2={0.26 * len} y2={-200} strokeWidth={5} />
      <Flag x={0.26 * len} y={-204} kind={navy} w={48} dir={-1} sec={sec} />
      <path d={`M ${-L} -40 L ${L - 30} -40 Q ${L + 4} -36 ${L + 10} -14 L ${L - 10} 22 L ${-L + 10} 22 Z`} fill={night ? "#121216" : C.hull} />
      <rect x={-0.3 * len} y={-56} width={70} height={14} rx={4} fill="#2a2a30" strokeWidth={3} />
      <path d={`M ${-L + 2} -2 L ${L - 4} -2 L ${L - 2} 6 L ${-L + 4} 6 Z`} fill={C.boot} strokeWidth={2.5} />
      </Wet>
    </g>
  );
};

/** a Hull steam trawler (wood + iron, tall thin funnel, a mizzen sail, the net over the side) */
export const Trawler: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; sec?: number; hit?: number; num?: string; lit?: boolean; sink?: number }> = ({
  x, y, s = 1, facing = 1, sec = 0, hit = 0, sink = 0, num = "", lit = false,
}) => (
  <g transform={`translate(${x} ${y + Math.sin(sec * 1.8 + x) * 5 * s}) scale(${s * facing} ${s})`} {...S}>
    <Wet hw={200}>
    <g transform={`translate(0 ${sink}) rotate(${Math.sin(sec * 1.1 + x) * 3 + hit * 8})`}>
    <FunnelSmoke x={-10} y={-210} sec={sec} k={0.7} s={0.5} c="#5a5250" />
    <line x1={-130} y1={-40} x2={-130} y2={-300} strokeWidth={6} />
    <path d="M -134 -290 L -134 -110 L -230 -110 Z" fill="#c9a26a" />
    <line x1={110} y1={-40} x2={110} y2={-270} strokeWidth={6} />
    <rect x={-24} y={-210} width={28} height={140} rx={5} fill="#26262c" />
    <rect x={-24} y={-210} width={28} height={22} rx={4} fill="#c8202a" strokeWidth={3} />
    <rect x={20} y={-110} width={70} height={60} rx={6} fill="#e9e2cf" />
    {lit && <rect x={32} y={-98} width={20} height={18} fill="#ffd77a" strokeWidth={2} />}
    <path d="M -200 -60 L 160 -60 Q 210 -60 220 -40 L 190 30 L -170 30 Q -210 10 -200 -60 Z" fill="#3a2e28" />
    <rect x={-198} y={-66} width={414} height={10} fill="#e3b54a" strokeWidth={3} />
    <text x={-40} y={-8} fontFamily="Georgia, serif" fontWeight={900} fontSize={34} fill="#fbfaf6" stroke="none" transform={facing < 0 ? "scale(-1 1) translate(80 0)" : undefined}>
      {num}
    </text>
    {/* the net hanging over the side */}
    <path d="M -170 -50 Q -230 20 -190 80 M -150 -50 Q -190 30 -150 90" fill="none" stroke="#8a7a5a" strokeWidth={4} strokeDasharray="8 6" />
    {hit > 0 && (
      <g>
        <path d="M 40 -40 l 20 -16 l 14 18 l -10 22 Z" fill="#141414" strokeWidth={3} />
        <Flash x={60} y={-80} r={30 + 50 * hit} o={Math.max(0, Math.min(1, 1.5 - hit))} />
      </g>
    )}
    </g>
    </Wet>
  </g>
);

/** a merchant collier (Hamburg-America charter): black hull, tall black funnel, derricks + hatches; or a liner / hospital ship */
export const Merchant: React.FC<{ x: number; y: number; s?: number; facing?: 1 | -1; sec?: number; kind?: "collier" | "liner" | "hospital"; flag?: FlagKind; lights?: boolean; night?: boolean }> = ({
  x, y, s = 1, facing = 1, sec = 0, kind = "collier", flag, lights = false, night = false,
}) => {
  const hosp = kind === "hospital";
  const liner = kind === "liner";
  const hull = hosp ? "#f4f1e6" : night ? "#121216" : "#26262c";
  const len = liner || hosp ? 800 : 680;
  const L = len / 2;
  const fls: number[] = hosp ? [-60, 40] : liner ? [-20] : [-0.2 * len];
  const fc = hosp ? "#e9e2cf" : liner ? "#26262c" : "#26262c";
  return (
    <g transform={`translate(${x} ${y + Math.sin(sec * 1.2 + x) * 3 * s}) scale(${s * facing} ${s})`} {...S}>
      <Wet hw={L}>
      {fls.map((f, i) => (
        <g key={i}>
          <FunnelSmoke x={f} y={-250} sec={sec + i * 0.5} k={0.6} c="#5a5250" />
          <rect x={f - 26} y={-250} width={52} height={185} rx={7} fill={fc} />
          {liner && [0, 1].map((k) => <rect key={k} x={f - 26} y={-226 + k * 26} width={52} height={12} fill="#c8202a" strokeWidth={3} />)}
          {!liner && <rect x={f - 26} y={-250} width={52} height={22} rx={6} fill="#1a1a1e" />}
        </g>
      ))}
      {[0.3, -0.38].map((m, i) => (
        <g key={i}>
          <line x1={m * len} y1={-70} x2={m * len} y2={-340} strokeWidth={7} />
          {lights && <circle cx={m * len} cy={-330 + i * 40} r={14} fill={i === 0 ? "#fff7d0" : "#ff4a3a"} stroke="#fff" strokeWidth={3} />}
        </g>
      ))}
      {lights && <path d={`M ${-0.38 * len} -338 Q ${-0.04 * len} -270 ${0.3 * len} -338`} fill="none" strokeWidth={3.5} />}
      {lights && <circle cx={-0.04 * len} cy={-300} r={14} fill="#fff7d0" stroke="#fff" strokeWidth={3} />}
      {(liner || hosp) && <rect x={-0.22 * len} y={-130} width={0.42 * len} height={60} rx={6} fill={hosp ? "#fbfaf6" : "#e9e2cf"} />}
      {kind === "collier" &&
        [0.18, -0.02, -0.34].map((h) => (
          <g key={h}>
            <rect x={h * len - 46} y={-92} width={92} height={22} fill="#1e1c20" strokeWidth={3} />
            <path d={`M ${h * len - 40} -92 Q ${h * len} -128 ${h * len + 40} -92 Z`} fill="#1e1c20" strokeWidth={3} />
          </g>
        ))}
      <rect x={0.2 * len} y={-120} width={70} height={50} rx={5} fill="#e9e2cf" />
      <path d={`M ${-L} -70 L ${L - 20} -70 Q ${L + 10} -60 ${L + 6} -30 L ${L - 20} 34 L ${-L + 20} 34 Q ${-L - 14} 0 ${-L} -70 Z`} fill={hull} />
      {hosp && <path d={`M ${-L + 6} -20 L ${L - 2} -20 L ${L - 6} -4 L ${-L + 10} -4 Z`} fill="#3a9a5a" strokeWidth={3} />}
      {hosp &&
        [-0.25, 0.1].map((c) => (
          <g key={c} fill="#c8202a" strokeWidth={3}>
            <rect x={c * len - 9} y={-66} width={18} height={44} />
            <rect x={c * len - 22} y={-53} width={44} height={18} />
          </g>
        ))}
      {Array.from({ length: Math.floor(len / 70) }, (_, i) => (
        <circle key={i} cx={-L + 40 + i * 70} cy={-44} r={6} fill={lights || night ? "#ffd77a" : "#cfd8e0"} strokeWidth={2.5} />
      ))}
      <path d={`M ${-L + 4} 2 L ${L - 4} 2 L ${L - 8} 12 L ${-L + 8} 12 Z`} fill="#8a3a30" strokeWidth={3} />
      <line x1={-L + 4} y1={-60} x2={-L - 10} y2={-130} strokeWidth={4} />
      <Flag x={-L - 10} y={-130} kind={flag ?? (hosp ? "redcross" : liner ? "jp" : "de")} w={68} dir={-1} sec={sec} />
      </Wet>
    </g>
  );
};

// ---------------------------------------------------------------- the sea + weather
export type SeaMood = "day" | "tropic" | "night" | "fog" | "battle" | "dusk" | "north";
const SEA: Record<SeaMood, { sky: [string, string]; sea: [string, string]; line: string }> = {
  day: { sky: ["#5fb4ef", "#d6f0fb"], sea: ["#2f7fc1", "#1d5a96"], line: "#9fd0f2" },
  tropic: { sky: ["#3fb0e8", "#e6f7f2"], sea: ["#1fb0b8", "#16789a"], line: "#a8eee8" },
  night: { sky: ["#0d1630", "#2a3a66"], sea: ["#14234a", "#0a1430"], line: "#4a6aa8" },
  fog: { sky: ["#9fa8b4", "#d4d8dc"], sea: ["#5e7486", "#3e5466"], line: "#b8c6d2" },
  battle: { sky: ["#6a7a8a", "#c8b49a"], sea: ["#3e5a76", "#243a54"], line: "#8aa4bc" },
  dusk: { sky: ["#3a4a8a", "#f2a66a"], sea: ["#3a5a86", "#1f3456"], line: "#f2c08a" },
  north: { sky: ["#6a8aaa", "#cfdce6"], sea: ["#3a5a72", "#23394c"], line: "#9ab4c8" },
};

/** full-frame sky + sea; horizon at `hy`. Ships are drawn between <SeaSky> and <SeaFront>. */
export const SeaSky: React.FC<{ mood?: SeaMood; hy?: number; sec?: number }> = ({ mood = "day", hy = 560, sec = 0 }) => {
  const m = SEA[mood];
  const id = `sea${mood}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}S`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sky[0]} />
          <stop offset="1" stopColor={m.sky[1]} />
        </linearGradient>
        <linearGradient id={`${id}W`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={m.sea[0]} />
          <stop offset="1" stopColor={m.sea[1]} />
        </linearGradient>
      </defs>
      <rect x={-200} y={-200} width={2320} height={hy + 200} fill={`url(#${id}S)`} />
      {mood === "night" && Array.from({ length: 40 }, (_, i) => <circle key={i} cx={(i * 373) % 1920} cy={(i * 137) % (hy - 80)} r={i % 3 ? 2 : 3} fill="#fff" opacity={0.5 + 0.4 * Math.sin(sec * 2 + i)} />)}
      <rect x={-200} y={hy} width={2320} height={1400 - hy} fill={`url(#${id}W)`} />
    </g>
  );
};
/** wave lines in front of the ships' waterlines (hides their bottoms) from `y0` down */
export const SeaFront: React.FC<{ mood?: SeaMood; y0: number; sec?: number; rows?: number }> = ({ mood = "day", y0, sec = 0, rows = 5 }) => {
  const m = SEA[mood];
  return (
    <g>
      <rect x={-200} y={y0} width={2320} height={1400 - y0} fill={m.sea[0]} />
      {Array.from({ length: rows }, (_, r) => {
        const yy = y0 + 18 + r * (24 + r * 10);
        const ph = sec * (1.2 + r * 0.2) + r;
        const d = Array.from({ length: 26 }, (_, i) => {
          const xx = -200 + i * 92;
          return `${i === 0 ? "M" : "Q"} ${xx + (i === 0 ? 0 : -46)} ${i === 0 ? yy : yy - 10 * Math.sin(ph + i)} ${i === 0 ? "" : `${xx} ${yy}`}`;
        }).join(" ");
        return <path key={r} d={d} fill="none" stroke={m.line} strokeWidth={4 + r} strokeLinecap="round" opacity={0.75} />;
      })}
    </g>
  );
};

/** drifting fog banks (0..1), soft-edged */
export const Fog: React.FC<{ k?: number; sec?: number; y?: number; c?: string }> = ({ k = 1, sec = 0, y = 380, c = "#dfe4e8" }) => {
  const id = `fog${c.slice(1)}`;
  return (
    <g opacity={k}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={c} stopOpacity={0.85} />
          <stop offset="0.55" stopColor={c} stopOpacity={0.55} />
          <stop offset="1" stopColor={c} stopOpacity={0} />
        </radialGradient>
      </defs>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={((i * 420 + sec * 18 * (1 + (i % 3) * 0.4)) % 2600) - 340} cy={y + (i % 3) * 110} rx={620} ry={110 + (i % 2) * 40} fill={`url(#${id})`} />
      ))}
    </g>
  );
};

/** a searchlight beam from (x, y) at angle `a` (deg, 0 = +x) */
export const Searchlight: React.FC<{ x: number; y: number; a: number; len?: number; o?: number }> = ({ x, y, a, len = 1400, o = 1 }) => {
  const r = (a * Math.PI) / 180;
  const w = 0.07;
  const p1 = [x + Math.cos(r - w) * len, y + Math.sin(r - w) * len];
  const p2 = [x + Math.cos(r + w) * len, y + Math.sin(r + w) * len];
  return (
    <g opacity={o}>
      <path d={`M ${x} ${y} L ${p1[0]} ${p1[1]} L ${p2[0]} ${p2[1]} Z`} fill="#fff8d0" opacity={0.42} />
      <circle cx={x} cy={y} r={16} fill="#fffbe6" stroke={INK} strokeWidth={4} />
    </g>
  );
};

/** a shell splash: a tall column of water with side jets, spray and a foam ring (t = seconds since it landed) */
export const Splash: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  if (t < 0 || t > 2.2) return null;
  const up = Math.sin(Math.min(1, t / 0.9) * Math.PI * 0.5) * (t > 1.2 ? Math.max(0.2, 1 - (t - 1.2) * 0.8) : 1);
  const jet = (dx: number, h: number, w: number, lean: number) => {
    const H = h * up;
    return `M ${dx - w} 0 C ${dx - w * 0.7} ${-H * 0.5} ${dx + lean - w * 0.9} ${-H * 0.8} ${dx + lean - w * 0.55} ${-H * 0.94} Q ${dx + lean} ${-H * 1.08} ${dx + lean + w * 0.55} ${-H * 0.94} C ${dx + lean + w * 0.9} ${-H * 0.8} ${dx + w * 0.7} ${-H * 0.5} ${dx + w} 0 Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={t > 1.4 ? Math.max(0, 1 - (t - 1.4) / 0.8) : 1} stroke="#8fc6e6" strokeWidth={4} strokeLinejoin="round">
      <path d={jet(-46, 150, 20, -34)} fill="#d6ecf8" />
      <path d={jet(48, 165, 20, 36)} fill="#d6ecf8" />
      <path d={jet(0, 300, 34, 4)} fill="#f4fbff" />
      <path d={`M -6 -20 L -3 ${-220 * up}`} stroke="#c2e2f4" strokeWidth={6} fill="none" />
      {[[-78, 190, 9], [84, 214, 10], [-40, 262, 8], [46, 290, 9], [14, 338, 8], [-104, 120, 7], [108, 132, 7]].map(([dx, h, r]) => <circle key={dx} cx={dx} cy={-h * up} r={r} fill="#f4fbff" strokeWidth={3} />)}
      <ellipse cx={0} cy={2} rx={96} ry={18} fill="#f4fbff" />
    </g>
  );
};

/** a signal rocket / flare (t seconds since launch) */
export const Flare: React.FC<{ x: number; y: number; t: number; c?: string }> = ({ x, y, t, c = "#5aff8a" }) => {
  if (t < 0 || t > 4) return null;
  const up = Math.min(1, t / 0.8);
  const yy = y - 300 * up + Math.max(0, t - 0.8) * 30;
  return (
    <g opacity={t > 3 ? 4 - t : 1}>
      <path d={`M ${x} ${y} Q ${x + 10} ${(y + yy) / 2} ${x + 4} ${yy}`} fill="none" stroke="#fbfaf6" strokeWidth={3} opacity={0.6} />
      <circle cx={x + 4} cy={yy} r={40} fill={c} opacity={0.35} />
      <circle cx={x + 4} cy={yy} r={12} fill="#fff" stroke={c} strokeWidth={5} />
    </g>
  );
};

/** heavy battle smoke banks drifting across, soft-edged */
export const BattleSmoke: React.FC<{ k?: number; sec?: number; y?: number }> = ({ k = 1, sec = 0, y = 420 }) => (
  <g opacity={k}>
    <defs>
      {["#4a4448", "#6a6266"].map((c) => (
        <radialGradient key={c} id={`bsm${c.slice(1)}`}>
          <stop offset="0" stopColor={c} stopOpacity={0.7} />
          <stop offset="0.6" stopColor={c} stopOpacity={0.42} />
          <stop offset="1" stopColor={c} stopOpacity={0} />
        </radialGradient>
      ))}
    </defs>
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <ellipse key={i} cx={((i * 330 - sec * 22 * (1 + (i % 3) * 0.3)) % 2400 + 2400) % 2400 - 240} cy={y + (i % 3) * 60} rx={380} ry={90 + (i % 2) * 34} fill={`url(#bsm${i % 2 ? "4a4448" : "6a6266"})`} />
    ))}
  </g>
);

/** a heap of coal lumps standing on y (w wide, ~0.45 w high) */
export const CoalHeap: React.FC<{ x: number; y: number; w?: number }> = ({ x, y, w = 400 }) => {
  const rows = [9, 8, 6, 4, 2];
  const u = w / 9;
  return (
    <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
      <path d={`M ${x - w * 0.52} ${y} Q ${x - w * 0.36} ${y - w * 0.3} ${x} ${y - w * 0.42} Q ${x + w * 0.36} ${y - w * 0.3} ${x + w * 0.52} ${y} Z`} fill="#17161a" />
      {rows.map((n, r) =>
        Array.from({ length: n }, (_, i) => {
          const cx = x + (i - (n - 1) / 2) * u + (r % 2 ? 6 : -4);
          const cy = y - u * 0.42 - r * u * 0.8;
          const rr = u * (0.5 + 0.12 * Math.sin(i * 7 + r * 3));
          const pts = Array.from({ length: 6 }, (_, k) => {
            const a = (k / 6) * Math.PI * 2 + i + r * 0.7;
            const q = rr * (0.86 + 0.2 * Math.sin(k * 4 + i * 3 + r));
            return `${(cx + Math.cos(a) * q).toFixed(1)},${(cy + Math.sin(a) * q * 0.86).toFixed(1)}`;
          });
          return (
            <g key={`${r}-${i}`}>
              <polygon points={pts.join(" ")} fill={(i + r) % 3 === 0 ? "#3c3b44" : (i + r) % 3 === 1 ? "#2a2930" : "#1f1e24"} />
              <path d={`M ${cx - rr * 0.4} ${cy - rr * 0.3} L ${cx + rr * 0.1} ${cy - rr * 0.5}`} stroke="#7d7c88" strokeWidth={3} strokeLinecap="round" />
            </g>
          );
        }),
      )}
    </g>
  );
};

// ---------------------------------------------------------------- the armour-belt diagram (cross-section)
/** Borodino-class midship cross-section: tumblehome sides, the narrow belt, coal piled high; `load` 0..1 lowers the ship
 *  (the sea rises over the belt); `flood` 0..1 tilts it (capsizing). Origin = design waterline centre. */
export const HullSection: React.FC<{ x: number; y: number; s?: number; load?: number; flood?: number; sec?: number; labels?: boolean; water?: boolean }> = ({ x, y, s = 1, load = 0, flood = 0, sec = 0, water = true }) => {
  const sink = load * 70; // ~ the belt height
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g transform={`translate(0 ${sink}) rotate(${flood * 32} 0 -60)`} {...S}>
        {/* hull: wide at the waterline, curving in above it (tumblehome) */}
        <path d="M -260 -40 Q -270 -180 -170 -300 L 170 -300 Q 270 -180 260 -40 Q 250 120 120 180 L -120 180 Q -250 120 -260 -40 Z" fill={RU.hull} />
        <path d="M -150 -300 L -150 -380 L 150 -380 L 150 -300 Z" fill="#e9e2cf" />
        <rect x={-60} y={-470} width={120} height={90} rx={10} fill={RU.funnel} />
        {/* belt (grey) at the design waterline */}
        <rect x={-286} y={-40} width={38} height={80} rx={4} fill="#ffb02e" />
        <rect x={248} y={-40} width={38} height={80} rx={4} fill="#ffb02e" />
        {/* coal heaped on the decks (grows with load) */}
        {load > 0 && (
          <g opacity={Math.min(1, load * 2)}>
            <CoalHeap x={-112} y={-300} w={104} />
            <CoalHeap x={112} y={-300} w={104} />
            <CoalHeap x={0} y={-162} w={260} />
          </g>
        )}
        {/* inside: decks */}
        <line x1={-240} y1={-160} x2={240} y2={-160} stroke="#4a4a52" strokeWidth={4} />
        <line x1={-250} y1={-40} x2={250} y2={-40} stroke="#4a4a52" strokeWidth={4} />
      </g>
      {/* the sea (in front, translucent) */}
      {water && <rect x={-420} y={0} width={840} height={290} fill="#2f7fc1" opacity={0.5} />}
      {water && <path d={`M -420 0 ${Array.from({ length: 12 }, (_, i) => `Q ${-385 + i * 70} ${-10 * Math.sin(sec * 2 + i)} ${-350 + i * 70} 0`).join(" ")}`} fill="none" stroke="#cfeefd" strokeWidth={5} />}
    </g>
  );
};
