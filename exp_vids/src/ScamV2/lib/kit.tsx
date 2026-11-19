// Story 11 · shared kit for Parts 5–11 (2026-11-13). Same look as Parts 1–4, factored so every part uses one pattern:
//  - HQStage: Trump's HQ with a SLIDE STACK on the wall screen; DIVES zoom through the screen into the full-frame slide
//    (story scenes, skits, slide runs play full screen without Trump) and pull back out (part4 SceneC pattern).
//  - PhotoSlide: a real archive photo, always FRAMED (white mat, name plate, credit) on a coloured slide — never full frame.
//    Only shown on the HQ screen (Trump beside it) or in a set; the dives never go into a PhotoSlide (user rule).
//  - FlowSlide: a Google Flow still with the "Illustration · AI image" tag (only on the HQ screen, like part4 ShoeboxSlide).
// v2 (neon): frames, stamps, laptop bezels, browser windows and number cards carry NeonLine tubes (static; pop-ups draw on).
import React from "react";
import { HAND_FONT, ramp } from "../../ExtremeWealth/lib/theme";
import { pop } from "../part1/ch1";
import { Chip } from "./bits";
import { INK, PAL } from "./cast";
import { HQ, HQ_W, SCREEN } from "./hq";
import { NEON } from "./neon";
import { NeonLine, rectPath } from "./neonFx";
import { ScreenThrough } from "./transitions";
import { SvgImg, Txt } from "./ui";
import { CamKey, SafeShot, rectOnScreen, useSid } from "./view";

export { pop };
export const smooth = (k: number) => k * k * (3 - 2 * k);
export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** 0 → 1 → 0 window: in over a…a+fi, out over b…b+fo. */
export const win = (now: number, a: number, b: number, fi = 0.35, fo = 0.35) => smooth(ramp(now, a, a + fi)) * (1 - smooth(ramp(now, b, b + fo)));
/** A damped pop at `a` that fades out at `b`. */
export const life = (now: number, a: number, b: number) => pop(now, a) * (1 - smooth(ramp(now, b, b + 0.35)));
export const fadeTo = (now: number, a: number, d = 0.4) => smooth(ramp(now, a - d, a));
export const O = { stroke: INK, strokeWidth: 2.4, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

// ------------------------------------------------------------------ slide stack
export type Slide = { readonly at: number; readonly C: React.FC<{ readonly now: number }> };
/** Draws the current slide (and the previous one under it while the new one fades in over `fade` s before its `at`). */
export const SlideStack: React.FC<{ readonly now: number; readonly slides: readonly Slide[]; readonly fade?: number }> = ({ now, slides, fade = 0.45 }) => {
  let i = 0;
  for (let k = 0; k < slides.length; k++) if (now >= slides[k].at - fade) i = k;
  const cur = slides[i];
  const prev = i > 0 ? slides[i - 1] : undefined;
  const k = smooth(clamp01((now - (cur.at - fade)) / fade));
  const Cur = cur.C;
  const Prev = prev?.C;
  return (
    <g>
      {Prev && k < 1 && <Prev now={now} />}
      <g opacity={Prev ? k : 1}>
        <Cur now={now} />
      </g>
    </g>
  );
};

export type Dive = { readonly in: number; readonly out: number };
export const DD = 1.2; // dive / pull-out length (user: transitions not fast)

/** Trump's HQ with `slides` on the wall screen; inside a dive the slide plays full frame. `children` = Trump, binder, chips. */
export const HQStage: React.FC<{
  readonly now: number;
  readonly keys: readonly CamKey[];
  readonly slides: readonly Slide[];
  readonly dives?: readonly Dive[];
  readonly children?: React.ReactNode;
}> = ({ now, keys, slides, dives = [], children }) => {
  const scr = { x: SCREEN.x, y: SCREEN.y, w: SCREEN.w, h: SCREEN.h };
  const hq = (
    <SafeShot now={now} keys={keys} worldW={HQ_W}>
      <HQ screen={<SlideStack now={now} slides={slides} />}>{children}</HQ>
    </SafeShot>
  );
  const full = <SlideStack now={now} slides={slides} />;
  const dive = dives.find((d) => now >= d.in && now < d.out + DD);
  if (!dive) return hq;
  if (now >= dive.in + DD && now < dive.out) return full;
  return now < dive.out ? (
    <ScreenThrough now={now} start={dive.in} dur={DD} rect={rectOnScreen(keys, dive.in, scr, HQ_W)} outer={hq} inner={full} />
  ) : (
    <ScreenThrough now={now} start={dive.out} dur={DD} rect={rectOnScreen(keys, dive.out + DD, scr, HQ_W)} outer={hq} inner={full} reverse />
  );
};

// ------------------------------------------------------------------ framed media
/** A real photo in a white frame with a name plate + credit (centre x/y, world or slide coords). */
export const ArchiveFrame: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly p: number; readonly src: string; readonly name: string; readonly credit: string; readonly rot?: number; readonly nameSize?: number }> = ({
  x,
  y,
  w,
  h,
  p,
  src,
  name,
  credit,
  rot = 0,
  nameSize = 22,
}) =>
  p > 0.01 ? (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.4)}>
      <rect x={-w / 2 - 10} y={-h / 2 - 8} width={w + 28} height={h + 92} rx={10} fill={INK} opacity={0.16} stroke="none" />
      <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 84 + nameSize - 22} rx={10} fill="#0B0E1C" {...O} strokeWidth={3} />
      <SvgImg src={src} x={-w / 2} y={-h / 2} w={w} h={h} fit="slice" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="none" {...O} />
      <NeonLine d={rectPath(-w / 2 - 14, -h / 2 - 14, w + 28, h + 84 + nameSize - 22, 10)} color={NEON.green} w={3} draw={Math.min(1, p * 1.15)} />
      <Txt x={0} y={h / 2 + 12 + nameSize} t={name} size={nameSize} />
      <Txt x={0} y={h / 2 + 34 + nameSize * 1.1} t={credit} size={Math.max(15, nameSize * 0.68)} color="#AAB4CC" />
    </g>
  ) : null;

/** Slide (1920 × 1080 design space): coloured backdrop + a framed archive photo (slow push-in from `t0`) + `children`. */
export const PhotoSlide: React.FC<{
  readonly now: number;
  readonly t0: number;
  readonly src: string;
  readonly name: string;
  readonly credit: string;
  readonly bg?: string;
  readonly cx?: number;
  readonly cy?: number;
  readonly w?: number;
  readonly h?: number;
  readonly fit?: "slice" | "meet";
  readonly children?: React.ReactNode;
}> = ({ now, t0, src, name, credit, bg = "#15367E", cx = 960, cy = 470, w = 1180, h = 700, fit = "slice", children }) => {
  const sid = useSid();
  const z = 1 + 0.07 * smooth(clamp01((now - t0) / 7));
  return (
    <g>
      <rect x={-40} y={-40} width={2000} height={1160} fill={bg} stroke="none" />
      <rect x={cx - w / 2 - 22} y={cy - h / 2 - 22} width={w + 44} height={h + 130} rx={14} fill="#0B0E1C" {...O} strokeWidth={3} />
      <clipPath id={`ph${sid}`}>
        <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} />
      </clipPath>
      <g clipPath={`url(#ph${sid})`}>
        <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="#160F2C" stroke="none" />
        <g transform={`translate(${cx} ${cy}) scale(${z}) translate(${-cx} ${-cy})`}>
          <SvgImg src={src} x={cx - w / 2} y={cy - h / 2} w={w} h={h} fit={fit} />
        </g>
      </g>
      <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} fill="none" {...O} />
      <NeonLine d={rectPath(cx - w / 2 - 22, cy - h / 2 - 22, w + 44, h + 130, 14)} color={NEON.green} w={4} />
      <Txt x={cx} y={cy + h / 2 + 52} t={name} size={38} />
      <Txt x={cx} y={cy + h / 2 + 90} t={credit} size={26} color="#AAB4CC" />
      {children}
    </g>
  );
};

/** Slide: a Google Flow still over the whole slide + "Illustration · AI image" (or "· AI video") tag + `children`. */
export const FlowSlide: React.FC<{ readonly src: string; readonly dim?: number; readonly video?: boolean; readonly children?: React.ReactNode }> = ({ src, dim = 0.2, video, children }) => (
  <g>
    <SvgImg src={src} x={0} y={0} w={1920} h={1080} fit="slice" />
    <rect x={0} y={0} width={1920} height={1080} fill="#15367E" opacity={dim} stroke="none" />
    {children}
    <rect x={1480} y={1000} width={380} height={46} rx={10} fill={INK} opacity={0.6} stroke="none" />
    <Txt x={1840} y={1032} t={video ? "Illustration · AI video" : "Illustration · AI image"} size={26} color={PAL.paper} anchor="end" />
  </g>
);

/** Plain coloured slide background (bleeds past the edges). */
export const Bg: React.FC<{ readonly c: string }> = ({ c }) => <rect x={-40} y={-40} width={2000} height={1160} fill={c} stroke="none" />;

/** A rubber-stamp word (CALL ENDED style), pops in from big. */
export const Stamp: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly color?: string; readonly size?: number; readonly rot?: number }> = ({ x, y, t, p, color = PAL.coral, size = 56, rot = -6 }) => {
  if (p <= 0.01) return null;
  const w = t.length * size * 0.66 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${2 - Math.min(1, p)})`} opacity={Math.min(1, p)}>
      <rect x={-w / 2} y={-size * 0.9} width={w} height={size * 1.8} rx={14} fill="#100B21" stroke="none" />
      <NeonLine d={rectPath(-w / 2, -size * 0.9, w, size * 1.8, 14)} color={color} w={6} />
      <Txt x={0} y={size * 0.36} t={t} size={size} color={color} />
    </g>
  );
};

/** Handwritten line, fades in at `a` and out at `b`. */
export const Hand: React.FC<{ readonly now: number; readonly a: number; readonly b?: number; readonly x: number; readonly y: number; readonly t: string; readonly size?: number; readonly color?: string; readonly anchor?: "start" | "middle" | "end" }> = ({
  now,
  a,
  b = 1e9,
  x,
  y,
  t,
  size = 60,
  color = INK,
  anchor = "middle",
}) => {
  const o = win(now, a, b, 0.4, 0.35);
  if (o <= 0.01) return null;
  return (
    <g opacity={o}>
      <text x={x} y={y} textAnchor={anchor} fontFamily={HAND_FONT} fontSize={size} fill={color} stroke="none">
        {t}
      </text>
    </g>
  );
};

/** A laptop (screen rect x, y, w, h; base below). `children` are drawn in screen coords (0…w, 0…h), clipped. */
export const Laptop: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly glow?: string; readonly children?: React.ReactNode }> = ({ x, y, w, h, glow, children }) => {
  const sid = useSid();
  return (
    <g>
      {glow && <ellipse cx={x + w / 2} cy={y + h / 2} rx={w * 0.75} ry={h * 0.85} fill={glow} opacity={0.35} stroke="none" />}
      <rect x={x - 22} y={y - 22} width={w + 44} height={h + 44} rx={18} fill="#262E4E" {...O} strokeWidth={3} />
      <NeonLine d={rectPath(x - 22, y - 22, w + 44, h + 44, 18)} color={NEON.cyan} w={3.4} star="laptop" />
      <clipPath id={`lt${sid}`}>
        <rect x={x} y={y} width={w} height={h} rx={6} />
      </clipPath>
      <g clipPath={`url(#lt${sid})`}>
        <rect x={x} y={y} width={w} height={h} fill="#0B1421" stroke="none" />
        <g transform={`translate(${x} ${y})`}>{children}</g>
      </g>
      <path d={`M ${x - 26} ${y + h + 22} L ${x + w + 26} ${y + h + 22} L ${x + w + 50} ${y + h + 48} L ${x - 50} ${y + h + 48} Z`} fill="#7480A6" {...O} strokeWidth={3} />
      <rect x={x + w / 2 - w * 0.16} y={y + h + 28} width={w * 0.32} height={10} rx={5} fill="#5A668C" stroke="none" />
    </g>
  );
};

/** Mouse pointer (arrow), tip at (x, y). */
export const Pointer: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 0 L 0 38 L 10 28 L 18 46 L 25 43 L 17 25 L 31 25 Z" fill="#0B0E1C" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
);

/** "Your bank" browser window (slide coords): title bar + body `children`. */
export const BrowserWin: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly title: string; readonly children?: React.ReactNode }> = ({ x, y, w, h, title, children }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={14} fill="#0B0E1C" {...O} strokeWidth={3} />
    <path d={`M ${x} ${y + 56} L ${x} ${y + 14} Q ${x} ${y} ${x + 14} ${y} L ${x + w - 14} ${y} Q ${x + w} ${y} ${x + w} ${y + 14} L ${x + w} ${y + 56} Z`} fill={NEON.panel2} {...O} strokeWidth={3} />
    <NeonLine d={rectPath(x, y, w, h, 14)} color={NEON.blue} w={3} />
    {[0, 1, 2].map((i) => (
      <circle key={i} cx={x + 30 + i * 28} cy={y + 28} r={8} fill={["#FF2E88", "#00FFA3", "#163341"][i]} stroke="none" />
    ))}
    <Txt x={x + w / 2} y={y + 40} t={title} size={28} color={NEON.white} />
    {children}
  </g>
);

/** Bar for a number (slide coords): grows from `p`. */
export const NumberCard: React.FC<{ readonly x: number; readonly y: number; readonly big: string; readonly line: string; readonly p: number; readonly fill?: string; readonly color?: string; readonly w?: number }> = ({
  x,
  y,
  big,
  line,
  p,
  fill = PAL.paper,
  color = PAL.coral,
  w = 760,
}) => {
  if (p <= 0.01) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${Math.min(1.05, p)})`} opacity={Math.min(1, p * 1.5)}>
      <rect x={-w / 2 + 8} y={-150 + 8} width={w} height={260} rx={26} fill={INK} opacity={0.15} stroke="none" />
      <rect x={-w / 2} y={-150} width={w} height={260} rx={26} fill={fill} {...O} strokeWidth={3} />
      <NeonLine d={rectPath(-w / 2, -150, w, 260, 26)} color={color === PAL.coral ? NEON.pink : NEON.cyan} w={3.4} draw={Math.min(1, p * 1.15)} />
      <Txt x={0} y={-12} t={big} size={110} color={color} />
      <Txt x={0} y={70} t={line} size={line.length > 34 ? 30 : 36} />
    </g>
  );
};

/** Small round icon badge with a label (used on many slides). */
export const Tag: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly p: number; readonly size?: number; readonly fill?: string; readonly color?: string }> = ({ x, y, t, p, size = 34, fill = PAL.navy, color = PAL.paper }) => (
  <Chip x={x} y={y} t={t} p={p} size={size} fill={fill} color={color} />
);
