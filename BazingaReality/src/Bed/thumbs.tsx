// Story 16 (Bed) thumbnails — the user's four idea references (2026-12-02), redrawn in our own style with the film's
// lead Theo and props (no copied art). 1920×1080 → --scale=4 → 8K PNG. Logo top-left via branded() (thumbs-entry.tsx):
// the logo covers x 24–168 / y 16–160, so nothing sits there; nothing important bottom-right (YouTube's timestamp).
//  BD-Thumb1 "NO BED FOR A YEAR?" — four AFTER panels: 1 NIGHT wide awake · WEEK 2 deep sleep · MONTH 3 stronger · MONTH 6 mold?
//  BD-Thumb2 "NO BED?" — Theo close-up on bare floorboards seen from above, red pressure on the shoulders, a "?" badge.
//  BD-Thumb3 "EVERY SLEEP SURFACE" — eight circles (plush foam ✗, pillow-top, floor mat, tatami ✓, Korean yo ✓, bare wood ✗,
//            concrete ✗, medium-firm ✓) — every ✓/✗ is what the film says.
//  BD-Thumb4 "BED = TRAP?" — Theo blissfully asleep on a thin floor mat; the huge plush bed behind him: EMPTY.
import React from "react";
import { AbsoluteFill } from "remotion";
import { INK, Lying, Theo } from "./lib/cast";
import { Mark } from "./lib/kit";
import { POSES, PoseFig } from "./lib/sets10";
import { SoftMattress } from "./lib/sets6";
import { Concrete, MoldMat, Ondol, Tatami } from "./lib/sets13";

const HEAVY = "'Arial Black', 'Arial Bold', Impact, sans-serif";
const Scene: React.FC<{ readonly bg: string; readonly children: React.ReactNode }> = ({ bg, children }) => (
  <AbsoluteFill style={{ background: bg }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
      <g stroke={INK} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  </AbsoluteFill>
);
/** Heavy headline: thick black outline + shadow. */
const Big: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly c?: string; readonly anchor?: "start" | "middle" | "end"; readonly stroke?: number }> = ({ x, y, t, size, c = "#ffffff", anchor = "middle", stroke = 22 }) => (
  <g>
    <text x={x + 7} y={y + 9} textAnchor={anchor} fontFamily={HEAVY} fontWeight={900} fontSize={size} letterSpacing={-1} fill="#000" stroke="#000" strokeWidth={stroke + 2} strokeLinejoin="round" paintOrder="stroke" opacity={0.7}>
      {t}
    </text>
    <text x={x} y={y} textAnchor={anchor} fontFamily={HEAVY} fontWeight={900} fontSize={size} letterSpacing={-1} fill={c} stroke="#000" strokeWidth={stroke} strokeLinejoin="round" paintOrder="stroke">
      {t}
    </text>
  </g>
);
/** Plain heavy text (no outline), for labels on light strips. */
const Lbl: React.FC<{ readonly x: number; readonly y: number; readonly t: string; readonly size: number; readonly c?: string }> = ({ x, y, t, size, c = "#111" }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={size} fill={c} stroke="none">
    {t}
  </text>
);
const Zzz: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g>
    {[0, 1, 2].map((i) => (
      <text key={i} x={x + i * 34 * s} y={y - i * 40 * s} fontFamily={HEAVY} fontWeight={900} fontSize={(44 + i * 12) * s} fill="#4d6bd6" stroke="#fff" strokeWidth={6} paintOrder="stroke">
        Z
      </text>
    ))}
  </g>
);
const Mat: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly c?: string }> = ({ x, y, w, c = "#7fc8b6" }) => (
  <rect x={x - w / 2} y={y} width={w} height={22} rx={8} fill={c} stroke={INK} strokeWidth={3} />
);

// ------------------------------------------------------------------ 1 · AFTER panels
const PANEL_W = 480;
const Panel: React.FC<{ readonly i: number; readonly when: string; readonly tag: string; readonly bg: string; readonly children: React.ReactNode }> = ({ i, when, tag, bg, children }) => {
  const x = i * PANEL_W;
  return (
    <g>
      <rect x={x} y={180} width={PANEL_W} height={900} fill={bg} stroke="none" />
      <rect x={x} y={180} width={PANEL_W} height={140} fill="#a4161a" stroke="none" />
      <Lbl x={x + PANEL_W / 2} y={236} t="AFTER" size={46} c="#ffffff" />
      <Lbl x={x + PANEL_W / 2} y={302} t={when} size={64} c="#ffffff" />
      <rect x={x} y={320} width={PANEL_W} height={78} fill="#ececec" stroke="none" />
      <Lbl x={x + PANEL_W / 2} y={376} t={tag} size={50} />
      <g transform={`translate(${x} 0)`}>{children}</g>
      {i > 0 && <rect x={x - 4} y={180} width={8} height={900} fill="#1b1b1b" stroke="none" />}
    </g>
  );
};
export const Thumb1: React.FC = () => (
  <Scene bg="#1b1b1b">
    <Big x={1060} y={132} t="NO BED FOR A YEAR?" size={104} c="#ffd34e" stroke={18} />
    <Panel i={0} when="1 NIGHT" tag="WIDE AWAKE" bg="#bde0fe">
      <Mat x={240} y={900} w={420} />
      <Lying x={250} floor={900} scale={0.9} head={-1}>
        {(p) => <Theo x={p.x} y={p.y} scale={p.scale} expression="shock" sweat={3} />}
      </Lying>
      <circle cx={150} cy={905} r={26} fill="#ff4d2e" opacity={0.55} stroke="none" />
      <circle cx={320} cy={905} r={26} fill="#ff4d2e" opacity={0.55} stroke="none" />
    </Panel>
    <Panel i={1} when="WEEK 2" tag="DEEP SLEEP" bg="#cdeac0">
      <Mat x={240} y={900} w={420} />
      <Lying x={250} floor={900} scale={0.9} head={-1}>
        {(p) => <Theo x={p.x} y={p.y} scale={p.scale} expression="blissful" pj />}
      </Lying>
      <Zzz x={150} y={640} s={1.3} />
    </Panel>
    <Panel i={2} when="MONTH 3" tag="STRONGER" bg="#ffe5b4">
      <Mat x={240} y={980} w={420} />
      <Theo x={240} y={984} scale={1.5} expression="grin" />
      <path d="M 410 760 L 410 560" stroke="#2f8f4e" strokeWidth={22} strokeLinecap="round" />
      <path d="M 370 600 L 410 545 L 450 600" fill="none" stroke="#2f8f4e" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
    </Panel>
    <Panel i={3} when="MONTH 6" tag="MOLD?" bg="#e2c2ff">
      <g transform="translate(240 880)">
        <MoldMat w={430} vapor={0} mold={1} now={0} />
      </g>
      {[60, 150, 250, 340, 410].map((x, j) => (
        <circle key={x} cx={x} cy={918 + (j % 2) * 14} r={20 + (j % 3) * 6} fill="#4f7a2f" opacity={0.85} stroke="none" />
      ))}
      <Lying x={250} floor={874} scale={0.9} head={-1}>
        {(p) => <Theo x={p.x} y={p.y} scale={p.scale} expression="worried" sweat={2} />}
      </Lying>
    </Panel>
  </Scene>
);

// ------------------------------------------------------------------ 2 · close-up on bare floorboards
export const Thumb2: React.FC = () => (
  <Scene bg="linear-gradient(135deg, #2b1f5c 0%, #4b3aa0 55%, #6d5bd0 100%)">
    {/* floorboards seen from above */}
    {Array.from({ length: 9 }, (_, i) => (
      <g key={i}>
        <rect x={i * 230 - 40} y={0} width={230} height={1080} fill={i % 2 ? "#a77b52" : "#b98a5f"} stroke="#6f4b2c" strokeWidth={4} opacity={0.55} />
        <path d={`M ${i * 230 + 60} ${(i * 173) % 900} l 0 140`} stroke="#6f4b2c" strokeWidth={4} opacity={0.45} />
      </g>
    ))}
    <Theo x={860} y={1960} scale={4.7} expression="shock" sweat={3} leftArm={10} rightArm={10} />
    <ellipse cx={560} cy={1010} rx={120} ry={60} fill="#ff3b30" opacity={0.5} stroke="none" />
    <ellipse cx={1160} cy={1010} rx={120} ry={60} fill="#ff3b30" opacity={0.5} stroke="none" />
    {/* the "?" badge (top-right) */}
    <circle cx={1660} cy={250} r={170} fill="#111" stroke="#ffffff" strokeWidth={14} />
    <text x={1660} y={318} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={210} fill="#a78bfa" stroke="#ffffff" strokeWidth={8} paintOrder="stroke">
      ?
    </text>
    <Big x={1460} y={760} t="NO BED" size={170} c="#ffffff" />
    <Big x={1460} y={900} t="FOR A YEAR" size={96} c="#ffd34e" stroke={16} />
  </Scene>
);

// ------------------------------------------------------------------ 3 · every sleep surface
type Cell = { readonly name: string; readonly bg: string; readonly mark?: "tick" | "cross"; readonly draw: React.ReactNode };
const body = (y: number, dip = 0) => <PoseFig x={40} y={y + dip * 0.35} pose={POSES.lie} s={0.5} c="#6f7fd0" />;
const CELLS: readonly Cell[] = [
  { name: "PLUSH FOAM", bg: "#ff4fa3", mark: "cross", draw: (
    <g>
      <SoftMattress x={0} y={40} w={300} h={110} dip={46} dipX={0} />
      {body(40, 70)}
    </g>
  ) },
  { name: "PILLOW-TOP", bg: "#3d8bff", draw: (
    <g>
      {[0, 1, 2].map((j) => (
        <rect key={j} x={-150} y={40 + j * 34} width={300} height={34} rx={12} fill={j === 0 ? "#fff" : "#e6ecff"} stroke={INK} strokeWidth={3} />
      ))}
      {body(40)}
    </g>
  ) },
  { name: "FLOOR MAT", bg: "#ffb020", draw: (
    <g>
      <rect x={-170} y={60} width={340} height={90} fill="#c9a27a" stroke="none" />
      <rect x={-140} y={40} width={280} height={20} rx={8} fill="#7fc8b6" stroke={INK} strokeWidth={3} />
      {body(40)}
    </g>
  ) },
  { name: "TATAMI + FUTON", bg: "#2fbf71", mark: "tick", draw: (
    <g>
      <g transform="translate(0 70)">
        <Tatami w={300} futon={1} />
      </g>
      {body(36)}
    </g>
  ) },
  { name: "KOREAN YO", bg: "#ff7a3d", mark: "tick", draw: (
    <g>
      <g transform="translate(0 66)">
        <Ondol w={300} heat={1} now={0.4} />
      </g>
      {body(40)}
    </g>
  ) },
  { name: "BARE WOOD", bg: "#8d5bd6", mark: "cross", draw: (
    <g>
      <rect x={-160} y={40} width={320} height={40} rx={4} fill="#b8895f" stroke={INK} strokeWidth={3} />
      {body(40)}
    </g>
  ) },
  { name: "CONCRETE", bg: "#6b7280", mark: "cross", draw: (
    <g>
      <g transform="translate(0 90)">
        <Concrete w={320} />
      </g>
      {body(40)}
    </g>
  ) },
  { name: "MEDIUM-FIRM", bg: "#22b8cf", mark: "tick", draw: (
    <g>
      <SoftMattress x={0} y={40} w={300} h={90} dip={10} dipX={0} c="#eef6ff" />
      {body(40, 8)}
    </g>
  ) },
];
export const Thumb3: React.FC = () => (
  <Scene bg="#ffffff">
    <text x={960} y={150} textAnchor="middle" fontFamily={HEAVY} fontWeight={900} fontSize={104} fill="#111" stroke="none" letterSpacing={-1}>
      EVERY <tspan fill="#e0301e">SLEEP</tspan> SURFACE
    </text>
    {CELLS.map((c, i) => {
      const cx = 300 + (i % 4) * 440;
      const cy = 410 + Math.floor(i / 4) * 370;
      const id = `cell${i}`;
      return (
        <g key={c.name}>
          <defs>
            <clipPath id={id}>
              <circle cx={cx} cy={cy} r={150} />
            </clipPath>
          </defs>
          <circle cx={cx} cy={cy} r={150} fill={c.bg} stroke="#111" strokeWidth={8} />
          <g clipPath={`url(#${id})`}>
            <g transform={`translate(${cx} ${cy - 20})`}>{c.draw}</g>
          </g>
          <circle cx={cx} cy={cy} r={150} fill="none" stroke="#111" strokeWidth={8} />
          {c.mark && (
            <g>
              <circle cx={cx + 112} cy={cy - 112} r={42} fill="#fff" stroke="#111" strokeWidth={5} />
              <Mark x={cx + 112} y={cy - 112} kind={c.mark} r={30} />
            </g>
          )}
          <Lbl x={cx} y={cy + 200} t={c.name} size={40} />
        </g>
      );
    })}
  </Scene>
);

// ------------------------------------------------------------------ 4 · BED = TRAP?
export const Thumb4: React.FC = () => (
  <Scene bg="linear-gradient(180deg, #3b3f9a 0%, #3b3f9a 72%, #f1dfd0 72%, #f1dfd0 100%)">
    {/* the huge plush bed, empty */}
    <g stroke={INK} strokeWidth={4}>
      <rect x={1080} y={330} width={70} height={470} rx={16} fill="#8a6a55" />
      <rect x={1110} y={560} width={780} height={190} rx={40} fill="#ffffff" />
      <rect x={1110} y={500} width={780} height={110} rx={50} fill="#f4f1ff" />
      <path d="M 1300 520 Q 1300 470 1360 470 L 1880 470 Q 1900 470 1900 520 L 1900 700 Q 1600 760 1300 700 Z" fill="#4d7fd6" />
      <ellipse cx={1210} cy={480} rx={110} ry={56} fill="#ffffff" />
      <rect x={1110} y={750} width={780} height={60} rx={10} fill="#6b4b39" />
    </g>
    <Big x={1600} y={300} t="EMPTY" size={92} c="#ffffff" stroke={16} />
    <path d="M 1600 330 Q 1640 400 1600 460" fill="none" stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" />
    <path d="M 1570 430 L 1600 470 L 1636 440" fill="none" stroke="#ff3b30" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
    {/* Theo on a thin floor mat, blissfully asleep */}
    <Mat x={640} y={900} w={760} />
    <Lying x={660} floor={900} scale={2.0} head={-1}>
      {(p) => <Theo x={p.x} y={p.y} scale={p.scale} expression="blissful" pj />}
    </Lying>
    <Zzz x={420} y={730} s={1.0} />
    <Big x={110} y={370} t="BED =" size={190} c="#ffd34e" anchor="start" />
    <Big x={110} y={570} t="TRAP?" size={190} c="#ff4d4d" anchor="start" />
  </Scene>
);

export const THUMBS: readonly { readonly id: string; readonly C: React.FC }[] = [
  { id: "BD-Thumb1", C: Thumb1 },
  { id: "BD-Thumb2", C: Thumb2 },
  { id: "BD-Thumb3", C: Thumb3 },
  { id: "BD-Thumb4", C: Thumb4 },
];

