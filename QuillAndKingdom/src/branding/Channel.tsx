// Channel art for Quill & Kingdom History: profile logo, video watermark, banner, host look sheet.
// Rendered as PNG stills into "QuillAndKingdom/Quill & Kingdom History/<logo|banner|host|watermark>/".
import React from "react";
import { AbsoluteFill } from "remotion";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadCormorant } from "@remotion/google-fonts/CormorantGaramond";
import { Crown, P } from "./art";
import { Host } from "./HostV4";

const { fontFamily: CINZEL } = loadCinzel("normal", { weights: ["600", "700", "900"], subsets: ["latin"] });
const { fontFamily: CORMORANT } = loadCormorant("italic", { weights: ["600"], subsets: ["latin"] });

const Svg: React.FC<{ w: number; h: number; children: React.ReactNode }> = ({ w, h, children }) => (
  <AbsoluteFill>
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="100%">
      {children}
    </svg>
  </AbsoluteFill>
);

/** The channel badge (1024 box): the host (v4) from the waist up on a royal-blue disc with a gold ring, his reaper's
 *  scythe arcing over the bicorne. Used for the profile picture, the watermark and the banner. */
export const HostBadge: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <defs>
      <radialGradient id={`${id}-bg`} cx="0.42" cy="0.36" r="0.75">
        <stop offset="0" stopColor={P.royalLight} />
        <stop offset="0.55" stopColor={P.royal} />
        <stop offset="1" stopColor={P.royalDeep} />
      </radialGradient>
      <clipPath id={`${id}-clip`}>
        <circle cx={512} cy={512} r={466} />
      </clipPath>
    </defs>
    <circle cx={512} cy={512} r={512} fill={`url(#${id}-bg)`} />
    <g clipPath={`url(#${id}-clip)`}>
      {[
        [210, 330, 12],
        [250, 690, 9],
        [820, 640, 10],
      ].map(([sx, sy, r]) => (
        <path
          key={`${sx}`}
          d={`M ${sx} ${sy - r * 2} L ${sx + r * 0.5} ${sy - r * 0.5} L ${sx + r * 2} ${sy} L ${sx + r * 0.5} ${sy + r * 0.5} L ${sx} ${sy + r * 2} L ${sx - r * 0.5} ${sy + r * 0.5} L ${sx - r * 2} ${sy} L ${sx - r * 0.5} ${sy - r * 0.5} Z`}
          fill={P.goldLight}
          opacity={0.85}
        />
      ))}
      <Host x={470} y={1232} scale={1.5} mood="grumpy" />
    </g>
    <circle cx={512} cy={512} r={480} fill="none" stroke={P.gold} strokeWidth={28} />
    <circle cx={512} cy={512} r={458} fill="none" stroke={P.goldLight} strokeWidth={5} opacity={0.6} />
  </g>
);

/** Profile picture (YouTube crops it to a circle; the disc fills the square). Transparent corners. */
export const Logo: React.FC = () => (
  <Svg w={1024} h={1024}>
    <HostBadge id="logo" />
  </Svg>
);

/** Video watermark (YouTube "Branding → Video watermark", shown bottom-right): the badge with a white rim so it
 *  reads on dark and light footage. Transparent background. */
export const Watermark: React.FC = () => (
  <Svg w={1024} h={1024}>
    <circle cx={512} cy={512} r={508} fill="#fff" />
    <g transform="translate(512 512) scale(0.94) translate(-512 -512)">
      <HostBadge id="wm" />
    </g>
  </Svg>
);

const PaperTexture: React.FC<{ id: string }> = ({ id }) => (
  <filter id={id} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={3} stitchTiles="stitch" />
    <feColorMatrix type="matrix" values="0 0 0 0 0.45  0 0 0 0 0.32  0 0 0 0 0.15  0 0 0 0.5 0" />
  </filter>
);

// little landmark icons for the banner sides
const Pyramid: React.FC<{ x: number; base: number; w: number }> = ({ x, base, w }) => (
  <g strokeLinejoin="round">
    <path d={`M ${x - w / 2} ${base} L ${x} ${base - w * 0.72} L ${x + w / 2} ${base} Z`} fill={P.gold} stroke={P.ink} strokeWidth={6} />
    <path d={`M ${x} ${base - w * 0.72} L ${x + w * 0.16} ${base} L ${x + w / 2} ${base} Z`} fill={P.goldDeep} opacity={0.55} />
  </g>
);
const Temple: React.FC<{ x: number; base: number; w: number }> = ({ x, base, w }) => {
  const h = w * 0.62;
  const cols = 5;
  return (
    <g stroke={P.ink} strokeWidth={5} strokeLinejoin="round">
      <rect x={x - w / 2} y={base - 16} width={w} height={16} fill={P.cream} />
      {Array.from({ length: cols }, (_, i) => (
        <rect key={i} x={x - w / 2 + 14 + i * ((w - 48) / (cols - 1))} y={base - h + 30} width={20} height={h - 46} fill={P.cream} />
      ))}
      <rect x={x - w / 2 - 6} y={base - h + 14} width={w + 12} height={18} fill={P.cream} />
      <path d={`M ${x - w / 2 - 10} ${base - h + 14} L ${x} ${base - h - 34} L ${x + w / 2 + 10} ${base - h + 14} Z`} fill={P.crimson} />
    </g>
  );
};
const Castle: React.FC<{ x: number; base: number; w: number }> = ({ x, base, w }) => {
  const tw = w * 0.3;
  return (
    <g stroke={P.ink} strokeWidth={5} strokeLinejoin="round">
      <rect x={x - w / 2 + tw * 0.7} y={base - w * 0.5} width={w - tw * 1.4} height={w * 0.5} fill={P.parchDeep} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={x + s * (w / 2 - tw / 2) - tw / 2} y={base - w * 0.78} width={tw} height={w * 0.78} fill={P.parch} />
          <path
            d={`M ${x + s * (w / 2 - tw / 2) - tw / 2 - 6} ${base - w * 0.78} L ${x + s * (w / 2 - tw / 2)} ${base - w * 1.02} L ${x + s * (w / 2 - tw / 2) + tw / 2 + 6} ${base - w * 0.78} Z`}
            fill={P.royal}
          />
        </g>
      ))}
      <path d={`M ${x - 22} ${base} L ${x - 22} ${base - 44} Q ${x} ${base - 70} ${x + 22} ${base - 44} L ${x + 22} ${base} Z`} fill={P.ink} />
      <line x1={x} y1={base - w * 0.5} x2={x} y2={base - w * 0.8} />
      <path d={`M ${x} ${base - w * 0.8} L ${x + 42} ${base - w * 0.74} L ${x} ${base - w * 0.68} Z`} fill={P.crimson} />
    </g>
  );
};

/** Channel banner 2560×1440. Everything that matters sits in the 1546×423 "all devices" safe area
 *  (x 507–2053, y 508–931); the landmarks and host sit in the desktop strip (y 508–931, full width). */
export const Banner: React.FC = () => (
  <Svg w={2560} h={1440}>
    <defs>
      <linearGradient id="bn-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={P.royalLight} />
        <stop offset="0.5" stopColor={P.royal} />
        <stop offset="1" stopColor={P.royalDeep} />
      </linearGradient>
      <radialGradient id="bn-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#fff6d8" stopOpacity={0.55} />
        <stop offset="1" stopColor="#fff6d8" stopOpacity={0} />
      </radialGradient>
      <PaperTexture id="bn-paper" />
      <clipPath id="bn-scroll">
        <rect x={560} y={545} width={1440} height={350} />
      </clipPath>
    </defs>
    <rect width={2560} height={1440} fill="url(#bn-bg)" />
    {/* map graticule */}
    <g fill="none" stroke={P.goldLight} strokeWidth={3} opacity={0.22}>
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <path key={`lat${i}`} d={`M 0 ${720 + i * 190} Q 1280 ${720 + i * 150} 2560 ${720 + i * 190}`} />
      ))}
      {[-6, -5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((i) => (
        <path key={`lon${i}`} d={`M ${1280 + i * 200} 0 Q ${1280 + i * 240} 720 ${1280 + i * 200} 1440`} />
      ))}
    </g>
    {/* compass rose, top right (TV view only) */}
    <g transform="translate(2290 230)" opacity={0.5}>
      <circle r={120} fill="none" stroke={P.goldLight} strokeWidth={5} />
      <path d="M 0 -150 L 22 0 L 0 150 L -22 0 Z M -150 0 L 0 -22 L 150 0 L 0 22 Z" fill={P.goldLight} />
    </g>
    {/* landmarks, left (desktop strip) */}
    <ellipse cx={300} cy={900} rx={290} ry={22} fill={P.royalDeep} opacity={0.5} />
    <Pyramid x={190} base={900} w={250} />
    <Temple x={390} base={900} w={190} />
    {/* host, right (desktop strip), with a soft light behind him */}
    <ellipse cx={2290} cy={730} rx={260} ry={230} fill="url(#bn-glow)" />
    <Castle x={2440} base={900} w={170} />
    <ellipse cx={2270} cy={902} rx={150} ry={16} fill={P.royalDeep} opacity={0.5} />
    <Host x={2250} y={900} scale={0.5} facing={-1} point={96} mood="smug" look={-0.6} />
    {/* the scroll, inside the all-devices safe area */}
    <g>
      <rect x={560} y={545} width={1440} height={350} fill={P.parch} stroke={P.ink} strokeWidth={6} />
      <rect x={560} y={545} width={1440} height={350} filter="url(#bn-paper)" clipPath="url(#bn-scroll)" opacity={0.35} />
      <rect x={580} y={565} width={1400} height={310} fill="none" stroke={P.goldDeep} strokeWidth={4} opacity={0.6} />
      {[530, 2030].map((cx) => (
        <g key={cx}>
          <rect x={cx - 30} y={526} width={60} height={388} rx={30} fill={P.parchDeep} stroke={P.ink} strokeWidth={6} />
          <rect x={cx - 14} y={510} width={28} height={420} rx={14} fill={P.goldDeep} stroke={P.ink} strokeWidth={5} />
        </g>
      ))}
      {/* emblem on the scroll */}
      <g transform="translate(718 720) scale(0.235) translate(-512 -512)">
        <HostBadge id="bn-em" />
      </g>
      <text x={1415} y={706} textAnchor="middle" fontFamily={CINZEL} fontWeight={900} fontSize={96} fill={P.royalDeep} letterSpacing={2}>
        QUILL &amp; KINGDOM
      </text>
      <g>
        <line x1={1005} y1={772} x2={1170} y2={772} stroke={P.gold} strokeWidth={5} />
        <line x1={1660} y1={772} x2={1825} y2={772} stroke={P.gold} strokeWidth={5} />
        <text x={1415} y={792} textAnchor="middle" fontFamily={CINZEL} fontWeight={700} fontSize={60} fill={P.crimson} letterSpacing={22}>
          HISTORY
        </text>
      </g>
      <text x={1415} y={856} textAnchor="middle" fontFamily={CORMORANT} fontStyle="italic" fontWeight={600} fontSize={46} fill={P.ink}>
        The entire story, one kingdom at a time.
      </text>
    </g>
  </Svg>
);

const SheetBg: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <>
    <defs>
      <PaperTexture id="sh-paper" />
    </defs>
    <rect width={w} height={h} fill={P.parch} />
    <rect width={w} height={h} filter="url(#sh-paper)" opacity={0.3} />
  </>
);

/** Host look sheet v4 (2026-11-18): V face, no moustache, bicorne seated on the head, reaper's scythe; four poses. */
export const HostSheet: React.FC = () => {
  const X = [250, 720, 1190, 1630];
  const poses = [
    { label: "Rest (grumpy)", el: <Host x={X[0]} y={930} scale={1.05} mood="grumpy" /> },
    { label: "Pointing (talking)", el: <Host x={X[1]} y={930} scale={1.05} point={95} mouthShape={{ rx: 12, ry: 12, teeth: 0 }} look={1} /> },
    { label: "Surprised", el: <Host x={X[2]} y={930} scale={1.05} mood="surprised" armsUp /> },
    { label: "Smug", el: <Host x={X[3]} y={930} scale={1.05} mood="smug" point={60} look={-0.5} /> },
  ];
  return (
    <Svg w={1920} h={1080}>
      <SheetBg w={1920} h={1080} />
      <ellipse cx={960} cy={935} rx={900} ry={20} fill={P.parchDeep} opacity={0.7} />
      {poses.map((p) => (
        <g key={p.label}>{p.el}</g>
      ))}
      {poses.map((p, i) => (
        <text key={p.label} x={X[i]} y={1020} textAnchor="middle" fontFamily={CINZEL} fontWeight={700} fontSize={36} fill={P.royalDeep}>
          {p.label}
        </text>
      ))}
    </Svg>
  );
};

/** Face close-ups in four moods (detail check). */
export const HostFace: React.FC = () => (
  <Svg w={1920} h={1080}>
    <SheetBg w={1920} h={1080} />
    {(["grumpy", "happy", "smug", "surprised"] as const).map((m, i) => (
      <Host key={m} x={255 + i * 470} y={1440} scale={1.55} mood={m} mouthShape={m === "happy" ? { rx: 15, ry: 6, teeth: 1 } : undefined} scythe={false} />
    ))}
  </Svg>
);

/** Host alone on a transparent background, for thumbnails and overlays. */
export const HostSolo: React.FC = () => (
  <Svg w={1000} h={1250}>
    <Host x={420} y={1215} scale={1.4} />
  </Svg>
);

/** Small mark used on the logo/crown sheets if needed later. */
export const CrownOnly: React.FC = () => (
  <Svg w={600} h={600}>
    <Crown cx={300} baseY={420} w={460} />
  </Svg>
);

