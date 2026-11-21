// Story 07 on-screen pieces: era badge, lab-study card, gold portrait frame, archive photo (Ken Burns + target ring),
// the four-doors wall (the story's spine) and an image loader for SVG <image> (Remotion only waits for <Img>).
import React, { useEffect, useState } from "react";
import { AbsoluteFill, Img, continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";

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
export const EraBadge: React.FC<{ readonly text: string; readonly pop?: number }> = ({ text, pop = 1 }) => {
  const w = text.length * 19 + 70;
  const x = 70 - (1 - pop) * (w + 80);
  return (
    <g opacity={pop}>
      <rect x={x + 5} y={61} width={w} height={64} rx={32} fill={INK} opacity={0.15} stroke="none" />
      <rect x={x} y={56} width={w} height={64} rx={32} fill={PAL.paper} {...O} />
      <circle cx={x + 32} cy={88} r={11} fill={PAL.orange} {...O} />
      <Txt x={x + 56} y={100} t={text} size={32} anchor="start" color={PAL.navy} />
    </g>
  );
};

/** Lab-study card: coloured header strip (year · authors), big title, one key line. Centre-top at (x, y). */
export const LabCard: React.FC<{ readonly x: number; readonly y: number; readonly badge: string; readonly title: string; readonly line?: string; readonly accent?: string; readonly w?: number; readonly n?: number }> = ({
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

/** Gold oval frame with a vectorized portrait (public/brainwash/portraits/<name>.png) and a name plate. Centre at (x, y). */
export const FramedPortrait: React.FC<{ readonly x: number; readonly y: number; readonly name: string; readonly plate: string; readonly sub?: string; readonly s?: number }> = ({ x, y, name, plate, sub, s = 1 }) => {
  const id = `pf-${name}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs>
        <clipPath id={id}>
          <ellipse cx={0} cy={0} rx={150} ry={185} />
        </clipPath>
      </defs>
      <ellipse cx={8} cy={10} rx={182} ry={218} fill={INK} opacity={0.15} stroke="none" />
      <ellipse cx={0} cy={0} rx={180} ry={215} fill={GOLD} {...O} />
      <ellipse cx={0} cy={0} rx={163} ry={198} fill="#c9952e" {...O} />
      <foreignObject x={-150} y={-185} width={300} height={370}>
        <Img src={staticFile(`brainwash/portraits/${name}.png`)} style={{ width: 300, height: 370, objectFit: "cover", borderRadius: "50%" }} />
      </foreignObject>
      <ellipse cx={0} cy={0} rx={150} ry={185} fill="none" {...O} />
      <rect x={-170} y={196} width={340} height={sub ? 92 : 64} rx={12} fill={PAL.paper} {...O} />
      <Txt x={0} y={238} t={plate} size={34} />
      {sub && <Txt x={0} y={274} t={sub} size={24} color={PAL.blue} />}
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

/** The four backdoors on a wall in Ethan's head. `lit` = how lit each door is (0–1), `open` = how open (0–1). */
export const DOORS = [
  { name: "THE WIRE", color: PAL.orange },
  { name: "THE WIPE", color: PAL.sky },
  { name: "THE TRIBE", color: PAL.sage },
  { name: "THE SMALL YES", color: PAL.mustard },
] as const;
export const DoorIcon: React.FC<{ readonly i: number; readonly x: number; readonly y: number; readonly s?: number }> = ({ i, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    {i === 0 && (
      <g>
        <path d="M -40 10 Q -20 -30 0 0 Q 20 30 40 -10" stroke={PAL.ink} strokeWidth={9} fill="none" />
        <path d="M -40 10 Q -20 -30 0 0 Q 20 30 40 -10" stroke="#c87533" strokeWidth={5} fill="none" />
        <path d="M 40 -10 L 52 -22 M 44 -4 L 58 -10" strokeWidth={3} />
      </g>
    )}
    {i === 1 && (
      <g>
        <rect x={-38} y={-22} width={76} height={44} rx={12} fill="#f6d55c" />
        {[-22, -6, 10, 24].map((cx, k) => (
          <circle key={k} cx={cx} cy={k % 2 ? -6 : 8} r={4} fill="#d9b23f" strokeWidth={1.4} />
        ))}
      </g>
    )}
    {i === 2 && (
      <g>
        {[-30, 0, 30].map((cx, k) => (
          <g key={k}>
            <circle cx={cx} cy={-14} r={11} fill={[PAL.blue, PAL.coral, PAL.teal][k]} />
            <path d={`M ${cx - 15} 22 Q ${cx} -6 ${cx + 15} 22 Z`} fill={[PAL.blue, PAL.coral, PAL.teal][k]} />
          </g>
        ))}
      </g>
    )}
    {i === 3 && (
      <g>
        <rect x={-30} y={-26} width={60} height={50} rx={6} fill={PAL.paper} />
        <Txt x={0} y={10} t="yes" size={28} font={HAND_FONT} color={PAL.blue} />
      </g>
    )}
  </g>
);
export const FourDoors: React.FC<{ readonly x?: number; readonly y?: number; readonly lit?: readonly number[]; readonly open?: readonly number[]; readonly s?: number }> = ({
  x = 960,
  y = 820,
  lit = [1, 1, 1, 1],
  open = [0, 0, 0, 0],
  s = 1,
}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {DOORS.map((d, i) => {
      const dx = (i - 1.5) * 330;
      const l = lit[i] ?? 0;
      const o = open[i] ?? 0;
      return (
        <g key={d.name}>
          {/* glow when lit */}
          <rect x={dx - 130} y={-470} width={260} height={490} rx={30} fill={d.color} opacity={0.35 * l} stroke="none" />
          {/* frame + dark doorway */}
          <rect x={dx - 110} y={-450} width={220} height={450} rx={16} fill="#2d2f45" {...O} />
          {/* the door leaf swings open (narrows) */}
          <rect x={dx - 104} y={-444} width={208 * (1 - 0.8 * o)} height={438} rx={12} fill={l > 0.05 ? d.color : "#b8bccb"} {...O} />
          <circle cx={dx - 104 + 208 * (1 - 0.8 * o) - 26} cy={-220} r={9} fill={GOLD} {...O} />
          <g opacity={0.35 + 0.65 * l}>
            <DoorIcon i={i} x={dx - 104 + 104 * (1 - 0.8 * o)} y={-330} s={1 - 0.6 * o} />
          </g>
          <rect x={dx - 120} y={-520} width={240} height={52} rx={12} fill={PAL.paper} {...O} />
          <Txt x={dx} y={-483} t={d.name} size={d.name.length > 10 ? 26 : 30} />
        </g>
      );
    })}
  </g>
);

/** Handwritten key phrase (user, 2026-10-21, after the reference video): 2–6 words typed on letter by letter while they
 *  are spoken (`start`→`end` = the phrase's word times), held, then faded at `hide`. Never full subtitles; placed in empty
 *  space, never over a face. `light` = cream text with a dark halo (on photos), else ink. */
export const HandCaption: React.FC<{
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
export const PersonIntro: React.FC<{ readonly now: number; readonly at: number; readonly dur?: number; readonly src: string; readonly name: string; readonly sub?: string; readonly credit?: string }> = ({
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
