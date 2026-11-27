// Story 14 (SelfControl) copy of src/Detach/lib — stories never import another story's folder.
// Story 13 (Detach) copy of src/Overthink/lib — stories never import another story's folder.
// Story 12 (Overthink) copy of src/NoSleep/lib — stories never import another story's folder.
// Story 10 (copied from Story 09) on-screen pieces. Copied unchanged from src/Aware/lib/ui.tsx (Story 08; originally src/Brainwash): era badge,
// lab card, archive photo, hand caption, real-photo intro.
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";
import { layered } from "./qa";

const INK = PAL.ink;
const O = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const GOLD = "#e9b949";

export const Txt: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly color?: string; readonly font?: string; readonly anchor?: "start" | "middle" | "end"; readonly weight?: number }> = ({
  x,
  y,
  t,
  size = 34,
  color = INK,
  font = TITLE_FONT,
  anchor = "middle",
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontSize={size} fill={color} stroke="none">
    {t}
  </text>
);

/** SVG <image> that holds the render until the file has loaded. `src` is relative to public/. */
export const SvgImg: React.FC<{ readonly src: string; readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly fit?: "slice" | "meet"; readonly opacity?: number; readonly clip?: string }> = ({
  src,
  x,
  y,
  w,
  h,
  fit = "slice",
  opacity = 1,
  clip,
}) => {
  const url = staticFile(src);
  const [handle] = useState(() => delayRender(`img ${src}`));
  useEffect(() => {
    const im = new Image();
    im.onload = () => continueRender(handle);
    im.onerror = () => continueRender(handle);
    im.src = url;
  }, [url, handle]);
  return <image href={url} x={x} y={y} width={w} height={h} preserveAspectRatio={`xMidYMid ${fit}`} opacity={opacity} clipPath={clip} />;
};

/** Top-left era pill, e.g. "1920 · JOHNS HOPKINS". `pop` 0–1 slides it in. */
const EraBadge0: React.FC<{ readonly text: string; readonly pop?: number }> = ({ text, pop = 1 }) => {
  const w = text.length * 19 + 70;
  const x = 80 - (1 - pop) * (w + 90);
  return (
    <g opacity={pop}>
      <rect x={x + 5} y={71} width={w} height={64} rx={32} fill={INK} opacity={0.15} stroke="none" />
      <rect x={x} y={66} width={w} height={64} rx={32} fill={PAL.paper} {...O} />
      <circle cx={x + 32} cy={98} r={11} fill={PAL.orange} {...O} />
      <Txt x={x + 56} y={110} t={text} size={32} anchor="start" color={PAL.navy} />
    </g>
  );
};

/** Lab-study card: coloured header strip (year · authors), big title, one key line. Centre-top at (x, y). */
const LabCard0: React.FC<{ readonly x: number; readonly y: number; readonly badge: string; readonly title: string; readonly line?: string; readonly accent?: string; readonly w?: number; readonly n?: number }> = ({
  x,
  y,
  badge,
  title,
  line,
  accent = PAL.teal,
  w = 900,
  n,
}) => {
  const h = line ? 250 : 180;
  return (
    <g>
      <rect x={x - w / 2 + 8} y={y + 8} width={w} height={h} rx={22} fill={INK} opacity={0.14} stroke="none" />
      <rect x={x - w / 2} y={y} width={w} height={h} rx={22} fill={PAL.paper} {...O} />
      <path d={`M ${x - w / 2} ${y + 22} Q ${x - w / 2} ${y} ${x - w / 2 + 22} ${y} L ${x + w / 2 - 22} ${y} Q ${x + w / 2} ${y} ${x + w / 2} ${y + 22} L ${x + w / 2} ${y + 62} L ${x - w / 2} ${y + 62} Z`} fill={accent} {...O} />
      {n !== undefined && (
        <g>
          <circle cx={x - w / 2 + 40} cy={y + 31} r={20} fill={PAL.paper} {...O} />
          <Txt x={x - w / 2 + 40} y={y + 42} t={String(n)} size={28} />
        </g>
      )}
      <Txt x={x} y={y + 44} t={badge} size={28} color={PAL.paper} />
      <Txt x={x} y={y + 128} t={title} size={46} color={PAL.navy} />
      {line && <Txt x={x} y={y + 205} t={line} size={34} color={PAL.coral} font={HAND_FONT} />}
    </g>
  );
};

/** Frame position (1920×1080) of a place on the NASA night map (equirectangular 2:1, shown with objectFit cover, no zoom). */
export const mapXY = (lon: number, lat: number) => ({ x: ((lon + 180) / 360) * 2160 - 120, y: ((90 - lat) / 180) * 1080 });

/** Full-frame archive photo with a slow Ken Burns move and an optional dashed target ring that draws on.
 *  `p` 0–1 = progress through the shot. `ring` = {x,y,r} in 1920×1080 frame space, `ringAt` = when it starts. */
export const ArchivePhoto: React.FC<{
  readonly src: string;
  readonly p: number;
  readonly from?: { readonly z: number; readonly x: number; readonly y: number };
  readonly to?: { readonly z: number; readonly x: number; readonly y: number };
  readonly fit?: "cover" | "contain";
  readonly bg?: string;
  readonly ring?: { readonly x: number; readonly y: number; readonly r: number; readonly label?: string };
  readonly ringAt?: number;
  readonly caption?: string;
  readonly grade?: boolean;
}> = ({ src, p, from = { z: 1, x: 0, y: 0 }, to = { z: 1.12, x: 0, y: 0 }, fit = "cover", bg = "#1d1d1f", ring, ringAt = 0.3, caption, grade = true }) => {
  const frame = useCurrentFrame();
  const e = p * p * (3 - 2 * p);
  const z = from.z + (to.z - from.z) * e;
  const tx = from.x + (to.x - from.x) * e;
  const ty = from.y + (to.y - from.y) * e;
  const rp = ring ? Math.min(1, Math.max(0, (p - ringAt) / 0.18)) : 0;
  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: fit,
          transform: `translate(${tx}px, ${ty}px) scale(${z})`,
          filter: grade ? "contrast(1.08) saturate(1.1)" : undefined,
        }}
      />
      {/* soft vignette + film grain so old photos sit with the 2D scenes */}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at center, rgba(0,0,0,0) 55%, rgba(0,0,0,0.35) 100%)" }} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {ring && rp > 0 && (
          <g transform={`rotate(${frame * 0.6} ${ring.x} ${ring.y})`}>
            <circle cx={ring.x} cy={ring.y} r={ring.r} fill="none" stroke={PAL.orange} strokeWidth={7} strokeDasharray="18 14" pathLength={1000} strokeDashoffset={(1 - rp) * 1000} opacity={0.95} />
          </g>
        )}
        {ring?.label && rp >= 1 && (
          <g>
            <rect x={ring.x - ring.label.length * 10 - 24} y={ring.y + ring.r + 18} width={ring.label.length * 20 + 48} height={56} rx={14} fill={PAL.paper} {...O} />
            <Txt x={ring.x} y={ring.y + ring.r + 57} t={ring.label} size={30} />
          </g>
        )}
        {caption && (
          <g>
            <rect x={1920 - 60 - caption.length * 13 - 40} y={1000} width={caption.length * 13 + 40} height={44} rx={10} fill={INK} opacity={0.55} stroke="none" />
            <Txt x={1920 - 80} y={1030} t={caption} size={22} color={PAL.paper} anchor="end" />
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};

/** Handwritten key phrase (user, 2026-10-21, after the reference video): 2–6 words typed on letter by letter while they
 *  are spoken (`start`→`end` = the phrase's word times), held, then faded at `hide`. Never full subtitles; placed in empty
 *  space, never over a face. `light` = cream text with a dark halo (on photos), else ink. */
const HandCaption0: React.FC<{
  readonly now: number;
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly hide?: number;
  readonly x: number;
  readonly y: number;
  readonly size?: number;
  readonly anchor?: "start" | "middle" | "end";
  readonly light?: boolean;
}> = ({ now, text, start, end, hide, x, y, size = 56, anchor = "middle", light = true }) => {
  if (now < start) return null;
  const n = Math.ceil(Math.min(1, (now - start) / Math.max(0.3, end - start)) * text.length);
  const fade = hide === undefined ? 1 : Math.max(0, Math.min(1, (hide - now) / 0.4));
  if (fade <= 0) return null;
  return (
    <text
      x={x}
      y={y}
      textAnchor={anchor}
      fontFamily={HAND_FONT}
      fontSize={size}
      fill={light ? PAL.paper : PAL.ink}
      stroke={light ? "rgba(20,20,30,0.75)" : "none"}
      strokeWidth={light ? 8 : 0}
      paintOrder="stroke"
      strokeLinejoin="round"
      opacity={fade}
    >
      <tspan>{text.slice(0, n)}</tspan>
      {/* the rest is laid out but invisible, so centred text doesn't slide while it types */}
      <tspan fillOpacity={0} strokeOpacity={0}>
        {text.slice(n)}
      </tspan>
    </text>
  );
};

/** A real photo of a person in a white photo frame with a name plate (centre at x, y). `src` is under public/. */
export const PersonCard: React.FC<{ readonly x: number; readonly y: number; readonly src: string; readonly name: string; readonly sub?: string; readonly s?: number; readonly rot?: number }> = ({
  x,
  y,
  src,
  name,
  sub,
  s = 1,
  rot = -2,
}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-196} y={-246} width={400} height={500} rx={10} fill={INK} opacity={0.2} stroke="none" />
    <rect x={-200} y={-250} width={400} height={500} rx={10} fill={PAL.paper} {...O} strokeWidth={3} />
    <foreignObject x={-176} y={-226} width={352} height={380}>
      <Img src={staticFile(src)} style={{ width: 352, height: 380, objectFit: "cover", objectPosition: "50% 20%", filter: "contrast(1.05)" }} />
    </foreignObject>
    <rect x={-176} y={-226} width={352} height={380} fill="none" {...O} />
    <Txt x={0} y={sub ? 196 : 210} t={name} size={name.length > 16 ? 30 : 36} />
    {sub && <Txt x={0} y={232} t={sub} size={24} color={PAL.blue} />}
  </g>
);

/** "Real photo first" (user, 2026-10-22): when a real person is first named, the scene dims and their real photo pops in,
 *  centred, for `dur` seconds, then the cartoon continues. Renders nothing outside [at, at + dur]. */
const PersonIntro0: React.FC<{ readonly now: number; readonly at: number; readonly dur?: number; readonly src: string; readonly name: string; readonly sub?: string; readonly credit?: string }> = ({
  now,
  at,
  dur = 3.2,
  src,
  name,
  sub,
  credit,
}) => {
  if (now < at - 0.05 || now > at + dur) return null;
  const inP = Math.min(1, Math.max(0, (now - at) / 0.3));
  const outP = Math.min(1, Math.max(0, (at + dur - now) / 0.3));
  const k = Math.min(inP, outP);
  const e = k * k * (3 - 2 * k);
  return (
    <g opacity={e}>
      <rect x={0} y={0} width={1920} height={1080} fill="#1d1d1f" opacity={0.55} stroke="none" />
      <PersonCard x={960} y={520} src={src} name={name} sub={sub} s={0.9 + 0.12 * e + 0.03 * Math.min(1, (now - at) / dur)} />
      {credit && <Txt x={1880} y={1050} t={credit} size={22} color={PAL.paper} anchor="end" />}
    </g>
  );
};

// QA layers (lib/qa.tsx): each of these is one overlay element
export const EraBadge = layered("overlay", EraBadge0);
export const LabCard = layered("overlay", LabCard0);
export const HandCaption = layered("overlay", HandCaption0);
export const PersonIntro = layered("overlay", PersonIntro0);
