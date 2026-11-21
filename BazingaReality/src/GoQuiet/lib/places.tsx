// Story 05 sets ("own setup"): calm, uncluttered places drawn for this story only (none reused from Story 04).
// Rules: only the props the scene needs (2–4); thin black outlines (~2 px); eye-pleasing palette (WhyIgnoring/lib/palette.ts).
// Each set draws its world in SVG units and renders `children` on top. World 1920×1080 unless a *_W constant says wider.
// Characters stand with their feet on y = 905 unless a set exports its own spot.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../WhyIgnoring/lib/palette";

export { Cam04, Stage04 } from "../../WhyIgnoring/lib/places";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
export const O = { stroke: PAL.ink, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

export const Label: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly size?: number; readonly color?: string; readonly font?: string; readonly anchor?: "start" | "middle" | "end" }> = ({
  x,
  y,
  text,
  size = 34,
  color = PAL.ink,
  font = TITLE_FONT,
  anchor = "middle",
}) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={font} fontSize={size} fill={color} stroke="none">
    {text}
  </text>
);

// Paper banner with a title (e.g. "1996 · HARVARD / MGH"). Centre at (x, y).
export const Banner: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly w?: number; readonly color?: string }> = ({ x, y, text, w, color = PAL.navy }) => {
  const width = w ?? text.length * 22 + 80;
  return (
    <g>
      <rect x={x - width / 2} y={y - 36} width={width} height={72} rx={16} fill={PAL.paper} {...O} />
      <Label x={x} y={y + 13} text={text} size={38} color={color} />
    </g>
  );
};

const Floor: React.FC<{ readonly y?: number; readonly c: string; readonly w?: number }> = ({ y = 780, c, w = 1920 }) => (
  <>
    <rect x={0} y={y} width={w} height={1080 - y} fill={c} />
    <path d={`M 0 ${y} L ${w} ${y}`} {...O} />
  </>
);

const Cloud: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -90 20 Q -100 -20 -55 -22 Q -40 -60 0 -50 Q 40 -70 60 -30 Q 105 -30 95 20 Z" fill={PAL.paper} {...O} />
);

const Tree: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = PAL.sage }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <path d="M -12 0 L -9 -150 L 9 -150 L 12 0 Z" fill={PAL.wood} />
    <circle cx={-50} cy={-200} r={70} fill={c} />
    <circle cx={45} cy={-210} r={75} fill={c} />
    <circle cx={0} cy={-270} r={75} fill={c} />
  </g>
);

const Pine: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly c?: string }> = ({ x, y, s = 1, c = "#4d6e7a" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <rect x={-10} y={-50} width={20} height={50} fill={PAL.woodDark} />
    <path d="M 0 -330 L 90 -150 L 50 -150 L 120 -50 L -120 -50 L -50 -150 L -90 -150 Z" fill={c} />
  </g>
);

// Wall clock showing a time like "3:14".
export const Clock: React.FC<{ readonly x: number; readonly y: number; readonly time: string; readonly r?: number }> = ({ x, y, time, r = 70 }) => {
  const [h, m] = time.split(":").map(Number);
  const ma = (m / 60) * Math.PI * 2;
  const ha = (((h % 12) + m / 60) / 12) * Math.PI * 2;
  return (
    <g {...O}>
      <circle cx={x} cy={y} r={r} fill={PAL.paper} strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => {
        const a = (i * Math.PI) / 2;
        return <path key={i} d={`M ${x + Math.sin(a) * r * 0.8} ${y - Math.cos(a) * r * 0.8} L ${x + Math.sin(a) * r * 0.92} ${y - Math.cos(a) * r * 0.92}`} strokeWidth={3} />;
      })}
      <path d={`M ${x} ${y} L ${x + Math.sin(ha) * r * 0.5} ${y - Math.cos(ha) * r * 0.5}`} strokeWidth={6} />
      <path d={`M ${x} ${y} L ${x + Math.sin(ma) * r * 0.75} ${y - Math.cos(ma) * r * 0.75}`} strokeWidth={4} />
      <circle cx={x} cy={y} r={5} fill={PAL.ink} />
    </g>
  );
};

// Side view of a brain for the scan monitors. Glows 0..1: amygdala (alarm, orange-red), broca (speech, yellow; dims to grey),
// rvlpfc (brake, blue). Centre at (x, y), about 300×200 at s = 1.
export const ScanBrain: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly s?: number;
  readonly amygdala?: number;
  readonly broca?: number;
  readonly rvlpfc?: number;
}> = ({ x, y, s = 1, amygdala = 0, broca = 1, rvlpfc = 0 }) => {
  const f = useCurrentFrame();
  const pulse = 0.75 + 0.25 * Math.sin(f * 0.3);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -150 10 Q -160 -80 -70 -105 Q 0 -130 80 -100 Q 150 -70 150 0 Q 150 50 100 60 L 60 62 Q 40 100 10 110 L 0 70 Q -80 80 -130 50 Q -152 34 -150 10 Z" fill="#f2b8c6" {...O} />
      <path d="M -100 -60 Q -60 -40 -80 -10 M -20 -100 Q -30 -60 10 -50 M 60 -80 Q 40 -40 80 -20 M -40 20 Q 0 0 40 30" fill="none" {...O} strokeWidth={1.8} />
      {/* Broca's area: front-left (viewer's left = front of the brain) */}
      <ellipse cx={-105} cy={10} rx={34} ry={24} fill={broca > 0.5 ? PAL.mustard : "#9aa5b8"} opacity={0.35 + 0.65 * Math.abs(broca - 0.5) * 2} stroke="none" />
      {/* RVLPFC: front, a little higher */}
      <ellipse cx={-118} cy={-46} rx={30} ry={20} fill={PAL.blue} opacity={rvlpfc * 0.9} stroke="none" />
      {/* amygdala: deep centre-low */}
      <circle cx={-10} cy={30} r={44} fill={PAL.orange} opacity={amygdala * pulse * 0.35} stroke="none" />
      <ellipse cx={-10} cy={30} rx={20} ry={15} fill={PAL.bad} opacity={amygdala * pulse} stroke="none" />
    </g>
  );
};

// =====================================================================
// 1. Ethan's bedroom — 3:14 PM. Afternoon window, bed, nightstand, wall clock.
// =====================================================================
export const BED_EDGE = { x: 760, y: 905 };
export const EthanBedroom: React.FC<Kids & { readonly time?: string; readonly dusk?: number; readonly win?: number; readonly clock?: boolean }> = ({ children, time = "3:14", dusk = 0, win = 1, clock = true }) => (
  <g>
    <rect width={1920} height={1080} fill="#d9e6ef" />
    <defs>
      <linearGradient id="eb-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9fd0f0" />
        <stop offset="1" stopColor={dusk ? "#f6c28b" : "#e8f6ff"} />
      </linearGradient>
    </defs>
    <g {...O} opacity={win}>
      <rect x={1230} y={180} width={430} height={380} rx={10} fill="url(#eb-sky)" />
      <path d="M 1300 520 Q 1360 470 1430 520 Z" fill={PAL.sage} />
      <circle cx={1560} cy={260} r={40} fill={PAL.mustard} />
      <path d="M 1445 180 L 1445 560 M 1230 370 L 1660 370" stroke={PAL.paper} strokeWidth={8} />
      <rect x={1230} y={180} width={430} height={380} rx={10} fill="none" />
    </g>
    <path d="M 1240 560 L 1660 560 L 1820 900 L 1060 900 Z" fill="#fff6d6" opacity={0.35 * win} stroke="none" />
    {clock && <Clock x={960} y={260} time={time} />}
    <Floor c="#c9a27e" />
    <g {...O}>
      {/* bed: headboard left, mustard duvet */}
      <rect x={250} y={500} width={70} height={400} rx={18} fill={PAL.woodDark} />
      <rect x={300} y={780} width={760} height={74} rx={24} fill={PAL.paper} />
      <rect x={430} y={762} width={640} height={92} rx={30} fill={PAL.mustard} />
      <rect x={325} y={716} width={150} height={60} rx={26} fill={PAL.paper} />
      <path d="M 330 850 L 330 905 M 1040 850 L 1040 905" strokeWidth={7} />
      {/* nightstand + lamp */}
      <rect x={60} y={720} width={160} height={180} rx={10} fill={PAL.wood} />
      <path d="M 140 720 L 140 640" strokeWidth={5} />
      <path d="M 95 640 L 185 640 L 165 580 L 115 580 Z" fill={PAL.coral} />
    </g>
    {children}
  </g>
);

// =====================================================================
// 2. Ethan & Maya's apartment — wide: living room (0–1920) + kitchen table (1920–3840) for the follow pan.
// =====================================================================
export const APT_W = 3840;
export const COUCH = { x: 960, y: 905 };
export const TABLE = { x: 2880, y: 905 };
export const Apartment: React.FC<Kids & { readonly lamp?: number; readonly walls?: number }> = ({ children, lamp = 0, walls = 0 }) => (
  <g>
    <rect width={APT_W} height={1080} fill="#cfdcef" />
    <rect x={1920} width={1920} height={1080} fill="#f3e3c3" />
    <g {...O}>
      {/* doorway between the rooms */}
      <rect x={1830} y={280} width={180} height={500} fill="#e6d2b0" />
      {/* living room: framed picture, floor lamp, couch */}
      <rect x={760} y={250} width={400} height={240} rx={8} fill={PAL.paper} strokeWidth={4} />
      <path d="M 780 470 L 880 360 L 960 430 L 1040 330 L 1140 470 Z" fill={PAL.sky} />
      <circle cx={1080} cy={310} r={22} fill={PAL.mustard} />
    </g>
    <Floor c="#b8916f" w={APT_W} />
    <g {...O}>
      <path d="M 300 900 L 300 470" strokeWidth={5} />
      <ellipse cx={300} cy={905} rx={50} ry={12} fill={PAL.navy} />
      <path d="M 240 470 L 360 470 L 332 390 L 268 390 Z" fill={PAL.teal} />
      <rect x={620} y={610} width={680} height={200} rx={40} fill={PAL.orange} />
      <rect x={580} y={770} width={760} height={110} rx={30} fill={PAL.orange} />
      <rect x={550} y={700} width={100} height={185} rx={34} fill="#d98845" />
      <rect x={1270} y={700} width={100} height={185} rx={34} fill="#d98845" />
      <rect x={700} y={660} width={120} height={95} rx={24} fill={PAL.sky} transform="rotate(-8 760 707)" />
      <path d="M 620 880 L 620 905 M 1300 880 L 1300 905" strokeWidth={6} />
      {/* kitchen: counter line, pendant lamp, table + two chairs */}
      <rect x={3300} y={560} width={540} height={220} fill={PAL.sage} />
      <rect x={3290} y={540} width={560} height={30} rx={6} fill={PAL.paper} />
      <path d={`M ${TABLE.x} 0 L ${TABLE.x} 300`} strokeWidth={4} />
      <path d={`M ${TABLE.x - 80} 380 L ${TABLE.x + 80} 380 L ${TABLE.x + 40} 300 L ${TABLE.x - 40} 300 Z`} fill={PAL.mustard} />
      <rect x={TABLE.x - 260} y={700} width={520} height={30} rx={8} fill={PAL.wood} />
      <path d={`M ${TABLE.x - 220} 730 L ${TABLE.x - 220} 905 M ${TABLE.x + 220} 730 L ${TABLE.x + 220} 905`} strokeWidth={7} />
      {[-1, 1].map((s) => (
        <g key={s}>
          <rect x={TABLE.x + s * 420 + (s > 0 ? 40 : -70)} y={560} width={30} height={345} rx={8} fill={PAL.woodDark} />
          <rect x={TABLE.x + s * 420 - 60} y={760} width={120} height={22} rx={6} fill={PAL.woodDark} />
          <path d={`M ${TABLE.x + s * 420 + 50} 782 L ${TABLE.x + s * 420 + 50} 905`} strokeWidth={6} />
        </g>
      ))}
    </g>
    <path d={`M ${TABLE.x - 70} 380 L ${TABLE.x + 70} 380 L ${TABLE.x + 330} 700 L ${TABLE.x - 330} 700 Z`} fill="#fff4c8" opacity={0.45 * lamp} stroke="none" />
    {walls > 0 && (
      <g opacity={walls} stroke="none">
        <rect x={0} y={0} width={APT_W} height={140 * walls} fill="#3d405b" opacity={0.25} />
        <rect x={0} y={1080 - 90 * walls} width={APT_W} height={90 * walls} fill="#3d405b" opacity={0.25} />
      </g>
    )}
    {children}
  </g>
);

// =====================================================================
// 3. The 1980s "love lab" — wood-panel wall, two armchairs, a sensor cart with a two-trace monitor.
// =====================================================================
export const CHAIRS = [{ x: 560, y: 905 }, { x: 1060, y: 905 }] as const;
export const LoveLab: React.FC<Kids & { readonly traces?: React.ReactNode }> = ({ children, traces }) => (
  <g>
    <rect width={1920} height={1080} fill="#d6a77a" />
    {[160, 480, 800, 1120, 1440, 1760].map((x) => (
      <path key={x} d={`M ${x} 0 L ${x} 780`} stroke="#b9875c" strokeWidth={6} />
    ))}
    <rect x={0} y={560} width={1920} height={14} fill="#a9744f" />
    <Floor c="#7f8f6a" />
    <g {...O}>
      {CHAIRS.map((c, i) => (
        <g key={i}>
          <rect x={c.x - 120} y={560} width={240} height={250} rx={40} fill={i ? PAL.mustard : PAL.coral} />
          <rect x={c.x - 150} y={765} width={300} height={90} rx={30} fill={i ? "#d8ae4f" : "#c9654c"} />
          <path d={`M ${c.x - 110} 850 L ${c.x - 110} 905 M ${c.x + 110} 850 L ${c.x + 110} 905`} strokeWidth={7} />
        </g>
      ))}
      {/* sensor cart */}
      <rect x={1380} y={640} width={400} height={30} rx={6} fill="#8d99ae" />
      <rect x={1400} y={670} width={360} height={190} rx={8} fill="#aab4c4" />
      <circle cx={1430} cy={880} r={22} fill={PAL.navy} />
      <circle cx={1730} cy={880} r={22} fill={PAL.navy} />
      <rect x={1400} y={330} width={360} height={310} rx={30} fill="#c9c2b0" />
      <rect x={1430} y={360} width={300} height={230} rx={22} fill="#1f2a2a" />
      <circle cx={1450} cy={615} r={9} fill={PAL.orange} />
      <circle cx={1480} cy={615} r={9} fill={PAL.sage} />
    </g>
    <g transform="translate(1430 360)">{traces}</g>
    {children}
  </g>
);

// Heart-rate trace for a lab monitor (local coords 300×230). `calm`/`wild` lines over time.
export const Trace: React.FC<{ readonly y: number; readonly amp: number; readonly color: string; readonly speed?: number }> = ({ y, amp, color, speed = 1 }) => {
  const f = useCurrentFrame();
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 10 + i * 4.7;
    const k = (i + f * speed * 0.6) % 15;
    const spike = k < 1 ? -amp : k < 2 ? amp * 0.5 : 0;
    pts.push(`${x} ${y + spike + Math.sin(i * 0.9 + f * 0.2) * amp * 0.08}`);
  }
  return <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth={3.5} strokeLinejoin="round" />;
};

// =====================================================================
// 4. Inside: the flood tank (X-ray view of Ethan's chest). Water 0..1, control panel + gauge.
// =====================================================================
export const FloodTank: React.FC<Kids & { readonly water?: number; readonly gauge?: number }> = ({ children, water = 0.3, gauge = 0.3 }) => {
  const f = useCurrentFrame();
  const top = 900 - water * 640;
  const wave = (i: number) => Math.sin(f * 0.12 + i) * 10;
  const a = (-120 + gauge * 240) * (Math.PI / 180);
  return (
    <g>
      <rect width={1920} height={1080} fill="#2c3e57" />
      <circle cx={960} cy={540} r={620} fill="#34506b" stroke="none" />
      <g {...O}>
        <rect x={300} y={180} width={1320} height={760} rx={40} fill="#e3f2f5" opacity={0.95} strokeWidth={4} />
        <path
          d={`M 302 ${top} Q 520 ${top + wave(0)} 740 ${top} T 1180 ${top} T 1618 ${top} L 1618 938 L 302 938 Z`}
          fill="#5fa8d3"
          opacity={0.85}
        />
        {/* control panel on the right wall of the tank */}
        <rect x={1360} y={300} width={200} height={260} rx={18} fill={PAL.navy} />
        <path d="M 1390 380 A 70 70 0 0 1 1530 380" fill="none" stroke={PAL.paper} strokeWidth={10} />
        <path d="M 1490 330 A 70 70 0 0 1 1530 380" fill="none" stroke={PAL.bad} strokeWidth={10} />
        <path d={`M 1460 380 L ${1460 + Math.sin(a) * 60} ${380 - Math.cos(a) * 60}`} stroke={PAL.paper} strokeWidth={5} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={1405 + i * 55} cy={470} r={16} fill={[PAL.orange, PAL.mustard, PAL.sky][i]} />
        ))}
      </g>
      <Label x={960} y={140} text="INSIDE" size={46} color={PAL.paper} />
      {children}
    </g>
  );
};

// =====================================================================
// 5. 1996 PET imaging room — pale blue hospital room, ring scanner + bed, big wall monitor.
// =====================================================================
export const PetRoom: React.FC<Kids & { readonly amygdala?: number; readonly broca?: number; readonly screen?: number }> = ({ children, amygdala = 0, broca = 1, screen = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#cfe5f2" />
    <rect x={0} y={600} width={1920} height={180} fill="#bcd8e8" />
    <Floor c="#eef3f8" />
    <g {...O}>
      {/* ring scanner (PET) */}
      <rect x={150} y={400} width={460} height={420} rx={60} fill={PAL.paper} />
      <circle cx={380} cy={600} r={140} fill={PAL.lavender} />
      <circle cx={380} cy={600} r={96} fill="#4b4f6b" />
      <rect x={380} y={655} width={600} height={42} rx={18} fill="#f4f7fb" />
      <path d="M 520 697 L 520 820 M 920 697 L 920 820" strokeWidth={6} />
      {/* wall monitor */}
      <rect x={1150} y={180} width={640} height={420} rx={24} fill="#2f3347" />
      <rect x={1174} y={204} width={592} height={372} rx={14} fill="#161a2b" />
      <path d="M 1470 600 L 1470 660" strokeWidth={8} />
    </g>
    {screen > 0 && (
      <g opacity={screen}>
        <ScanBrain x={1470} y={390} s={1.4} amygdala={amygdala} broca={broca} />
      </g>
    )}
    {children}
  </g>
);

// =====================================================================
// 6. The word factory (inside Ethan's head) — breaker box "WORDS", a conveyor to the mouth gate (drawbridge).
// =====================================================================
export const BREAKER = { x: 330, y: 470 };
export const WordFactory: React.FC<Kids & { readonly power?: number; readonly bridge?: number; readonly belt?: number }> = ({ children, power = 1, bridge = 0, belt = 0 }) => {
  const f = useCurrentFrame();
  const lever = -50 + power * 100;
  return (
    <g>
      <rect width={1920} height={1080} fill="#f3d9e6" />
      <rect x={0} y={0} width={1920} height={90} fill="#e7c0d6" />
      <Floor c="#d9b1c7" />
      <g {...O}>
        {/* breaker box */}
        <rect x={BREAKER.x - 130} y={BREAKER.y - 210} width={260} height={360} rx={16} fill="#8d99ae" />
        <rect x={BREAKER.x - 100} y={BREAKER.y - 140} width={200} height={250} rx={10} fill="#5c677d" />
        <g transform={`rotate(${lever} ${BREAKER.x} ${BREAKER.y})`}>
          <rect x={BREAKER.x - 14} y={BREAKER.y - 110} width={28} height={110} rx={10} fill={power > 0.5 ? PAL.mustard : "#c9ced8"} />
          <circle cx={BREAKER.x} cy={BREAKER.y - 110} r={22} fill={PAL.coral} />
        </g>
        <circle cx={BREAKER.x} cy={BREAKER.y} r={16} fill={PAL.ink} />
        {/* conveyor belt */}
        <rect x={620} y={720} width={900} height={60} rx={30} fill="#6d6875" />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={650 + i * 105 + ((f * 2 * belt) % 105) * 0} cy={750} r={18} fill="#b8b3be" />
        ))}
        <path d="M 680 780 L 660 905 M 1460 780 L 1480 905" strokeWidth={8} />
        {/* mouth gate + drawbridge */}
        <rect x={1560} y={420} width={300} height={360} rx={20} fill="#c9654c" />
        <rect x={1610} y={520} width={200} height={260} rx={100} fill="#3a2230" />
        <g transform={`rotate(${-bridge * 80} 1560 760)`}>
          <rect x={1400} y={740} width={160} height={30} rx={6} fill={PAL.wood} />
        </g>
      </g>
      <Label x={BREAKER.x} y={BREAKER.y - 165} text="WORDS" size={36} color={PAL.paper} />
      <Label x={1710} y={400} text="MOUTH" size={34} color={PAL.navy} />
      {power < 0.5 && <rect width={1920} height={1080} fill="#1d1d1f" opacity={0.18} stroke="none" />}
      {children}
    </g>
  );
};

// =====================================================================
// 7. 1993 film lab — mustard wall, a TV on a stand, two chairs facing it, a camcorder on a tripod.
// =====================================================================
export const SEATS = [{ x: 820, y: 905 }, { x: 1240, y: 905 }] as const;
export const FilmLab: React.FC<Kids & { readonly tv?: React.ReactNode }> = ({ children, tv }) => (
  <g>
    <rect width={1920} height={1080} fill="#f0d79a" />
    <Floor c="#8aa1b1" />
    <g {...O}>
      <rect x={180} y={640} width={300} height={260} rx={10} fill={PAL.woodDark} />
      {SEATS.map((c) => (
        <g key={c.x}>
          <rect x={c.x + 60} y={560} width={30} height={250} rx={10} fill={PAL.teal} />
          <rect x={c.x - 110} y={782} width={210} height={30} rx={10} fill={PAL.teal} />
          <path d={`M ${c.x - 90} 812 L ${c.x - 90} 905 M ${c.x + 80} 812 L ${c.x + 80} 905`} strokeWidth={6} />
        </g>
      ))}
      <rect x={160} y={330} width={340} height={310} rx={30} fill="#5c677d" />
      <rect x={185} y={355} width={250} height={250} rx={24} fill="#cfe9f0" />
      <circle cx={468} cy={420} r={12} fill={PAL.mustard} />
      <circle cx={468} cy={470} r={12} fill={PAL.mustard} />
      {/* tripod + camcorder */}
      <path d="M 1680 560 L 1600 905 M 1680 560 L 1760 905 M 1680 560 L 1680 905" strokeWidth={6} />
      <rect x={1610} y={480} width={150} height={80} rx={14} fill={PAL.navy} />
      <circle cx={1610} cy={520} r={30} fill="#2b2f45" />
      <circle cx={1745} cy={498} r={8} fill={PAL.bad} />
    </g>
    <g transform="translate(310 480)">{tv}</g>
    {children}
  </g>
);

// =====================================================================
// 8. Dusk forest clearing — pines, a log, a violet-orange sky (fox + opossum).
// =====================================================================
export const DuskForest: React.FC<Kids> = ({ children }) => (
  <g>
    <defs>
      <linearGradient id="df-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6d5a9e" />
        <stop offset="0.65" stopColor="#f4a261" />
        <stop offset="1" stopColor="#f6d38b" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#df-sky)" />
    <circle cx={1500} cy={520} r={90} fill={PAL.mustard} opacity={0.9} {...O} />
    <path d="M 0 700 Q 480 620 960 690 T 1920 660 L 1920 1080 L 0 1080 Z" fill="#7b9e7e" {...O} />
    <Pine x={180} y={760} s={1.2} />
    <Pine x={420} y={720} s={0.9} c="#5d8291" />
    <Pine x={1700} y={760} s={1.25} />
    <rect x={0} y={800} width={1920} height={280} fill="#8db07f" {...O} />
    <g {...O}>
      <rect x={1180} y={830} width={320} height={70} rx={35} fill={PAL.wood} />
      <ellipse cx={1500} cy={865} rx={22} ry={35} fill="#d9b48f" />
    </g>
    {children}
  </g>
);

// =====================================================================
// 9. 1977 nursery playroom — pastel wall, door, a rug and a few blocks.
// =====================================================================
export const NURSERY_DOOR = 1600;
export const Nursery: React.FC<Kids & { readonly door?: number }> = ({ children, door = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#fde2c8" />
    <rect x={0} y={480} width={1920} height={20} fill="#f4b393" />
    <Floor c="#c8d9b0" />
    <g {...O}>
      <rect x={NURSERY_DOOR - 130} y={250} width={260} height={530} rx={6} fill={PAL.woodDark} />
      <path
        d={`M ${NURSERY_DOOR - 120} 260 L ${NURSERY_DOOR - 120 + 240 * (1 - door * 0.75)} ${260 + door * 40} L ${NURSERY_DOOR - 120 + 240 * (1 - door * 0.75)} ${770 - door * 40} L ${NURSERY_DOOR - 120} 770 Z`}
        fill={PAL.sky}
      />
      <ellipse cx={760} cy={900} rx={520} ry={80} fill={PAL.lavender} />
      <rect x={480} y={810} width={60} height={60} rx={6} fill={PAL.coral} />
      <rect x={1040} y={820} width={56} height={56} rx={6} fill={PAL.mustard} />
      <rect x={1060} y={765} width={56} height={56} rx={6} fill={PAL.teal} />
    </g>
    {children}
  </g>
);

// =====================================================================
// 10. Childhood kitchen (warm sepia flashback) — window, table, fridge with a child's drawing.
// =====================================================================
export const ChildhoodKitchen: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#efdcbc" />
    <g {...O}>
      <rect x={260} y={200} width={380} height={300} rx={8} fill="#f7e9c6" />
      <path d="M 450 200 L 450 500 M 260 350 L 640 350" stroke="#d9c39a" strokeWidth={8} />
      <rect x={260} y={200} width={380} height={300} rx={8} fill="none" />
    </g>
    <Floor c="#c9a77c" />
    <g {...O}>
      <rect x={1520} y={260} width={260} height={640} rx={20} fill="#e8e0cf" />
      <path d="M 1520 480 L 1780 480 M 1550 330 L 1550 420 M 1550 520 L 1550 620" strokeWidth={5} />
      <rect x={1580} y={300} width={120} height={150} rx={4} fill={PAL.paper} transform="rotate(4 1640 375)" />
      <path d="M 1600 420 L 1620 360 L 1640 420 M 1650 340 a 15 15 0 1 0 1 0" fill="none" transform="rotate(4 1640 375)" />
      <rect x={560} y={700} width={560} height={28} rx={6} fill="#a9744f" />
      <path d="M 600 728 L 600 905 M 1080 728 L 1080 905" strokeWidth={7} />
    </g>
    <rect width={1920} height={1080} fill="#c9a26b" opacity={0.12} stroke="none" />
    {children}
  </g>
);

// =====================================================================
// 11. UCLA scan lab 2007 — bright mint lab, square-bore fMRI, two wall screens (faces).
// =====================================================================
export const UclaLab: React.FC<Kids & { readonly screen?: React.ReactNode; readonly faces?: React.ReactNode }> = ({ children, screen, faces }) => (
  <g>
    <rect width={1920} height={1080} fill="#e2f4ec" />
    <rect x={0} y={640} width={1920} height={140} fill="#cdeadd" />
    <Floor c="#f2f5f7" />
    <g {...O}>
      <rect x={140} y={360} width={540} height={470} rx={40} fill={PAL.paper} />
      <rect x={260} y={470} width={300} height={260} rx={80} fill="#4b6b8a" />
      <rect x={410} y={640} width={560} height={44} rx={18} fill="#eef3f8" />
      <path d="M 520 684 L 520 830 M 900 684 L 900 830" strokeWidth={6} />
      <rect x={1100} y={200} width={340} height={260} rx={18} fill="#2f3347" />
      <rect x={1118} y={218} width={304} height={224} rx={10} fill="#161a2b" />
      <rect x={1480} y={200} width={340} height={260} rx={18} fill="#2f3347" />
      <rect x={1498} y={218} width={304} height={224} rx={10} fill="#f8f3e6" />
    </g>
    <g transform="translate(1270 330)">{screen}</g>
    <g transform="translate(1650 330)">{faces}</g>
    {children}
  </g>
);

// =====================================================================
// 12. Park path — wide for a side-by-side walk: hills, a winding path, trees, a bench.
// =====================================================================
export const PARK_W = 3200;
export const ParkPath: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={PARK_W} height={1080} fill="#bfe3f2" />
    <Cloud x={500} y={160} s={0.9} />
    <Cloud x={1700} y={120} />
    <Cloud x={2700} y={180} s={0.8} />
    <path d={`M 0 640 Q 700 520 1500 620 T ${PARK_W} 580 L ${PARK_W} 1080 L 0 1080 Z`} fill="#9cc98a" {...O} />
    <Tree x={350} y={760} s={1.1} />
    <Tree x={1450} y={740} s={0.95} c={PAL.teal} />
    <Tree x={2650} y={760} s={1.15} />
    <rect x={0} y={780} width={PARK_W} height={300} fill="#a9d18e" {...O} />
    <rect x={0} y={850} width={PARK_W} height={110} fill="#ecd9b0" {...O} />
    <g {...O}>
      <rect x={2040} y={760} width={260} height={24} rx={8} fill={PAL.wood} />
      <rect x={2040} y={710} width={260} height={20} rx={8} fill={PAL.wood} />
      <path d="M 2060 784 L 2060 850 M 2280 784 L 2280 850" strokeWidth={6} />
    </g>
    {children}
  </g>
);

// =====================================================================
// 13. Bathroom sink (small vignette) — tiles band, mirror, sink.
// =====================================================================
export const Bathroom: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#d7eef0" />
    <rect x={0} y={520} width={1920} height={260} fill="#bfe0e6" />
    <Floor c="#9fb6c4" />
    <g {...O}>
      <rect x={1060} y={180} width={360} height={300} rx={150} fill="#eaf6fb" strokeWidth={4} />
      <path d="M 1000 600 L 1480 600 Q 1460 720 1240 720 Q 1020 720 1000 600 Z" fill={PAL.paper} />
      <path d="M 1240 720 L 1240 905" strokeWidth={14} />
      <path d="M 1240 600 L 1240 560 L 1290 560" strokeWidth={8} fill="none" />
    </g>
    {children}
  </g>
);

// =====================================================================
// 14. Car (side view, interior) — two seats facing forward, dashboard, a road outside.
// =====================================================================
const CAR_BODY = "M 160 900 L 260 470 Q 300 360 520 340 L 1500 330 Q 1700 340 1760 520 L 1800 900 Z";
const CAR_WIN = "M 330 600 L 400 430 Q 430 400 520 395 L 1440 390 Q 1590 400 1640 520 L 1660 600 Z";
export const CarRide: React.FC<Kids> = ({ children }) => {
  const f = useCurrentFrame();
  const shift = (f * 6) % 400;
  return (
    <g>
      <rect width={1920} height={1080} fill="#bfe3f2" />
      <path d="M 0 650 Q 500 560 1000 640 T 1920 610 L 1920 1080 L 0 1080 Z" fill="#9cc98a" {...O} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${i * 400 - shift} 0)`}>
          <Tree x={100} y={700} s={0.6} c={i % 2 ? PAL.teal : PAL.sage} />
        </g>
      ))}
      <rect x={0} y={760} width={1920} height={320} fill="#7b8698" />
      <path d={CAR_WIN} fill="#e4f3f8" {...O} />
      <g {...O}>
        <rect x={560} y={470} width={60} height={200} rx={20} fill={PAL.navy} />
        <rect x={1160} y={470} width={60} height={200} rx={20} fill={PAL.navy} />
      </g>
      {children}
      <g {...O}>
        <path d={`${CAR_BODY} ${CAR_WIN}`} fill={PAL.coral} fillRule="evenodd" />
        <path d="M 980 392 L 980 600" strokeWidth={10} stroke={PAL.coral} />
        <circle cx={500} cy={920} r={95} fill={PAL.ink} />
        <circle cx={500} cy={920} r={40} fill="#b8b3be" />
        <circle cx={1500} cy={920} r={95} fill={PAL.ink} />
        <circle cx={1500} cy={920} r={40} fill="#b8b3be" />
      </g>
    </g>
  );
};

// A simple drawn face for screens and cards (no emoji): angry, scared, ick (disgust), calm.
export const FaceIcon: React.FC<{ readonly x: number; readonly y: number; readonly r?: number; readonly mood: "angry" | "scared" | "ick" | "calm" }> = ({ x, y, r = 60, mood }) => {
  const fill = mood === "angry" ? PAL.orange : mood === "scared" ? PAL.sky : mood === "ick" ? PAL.sage : PAL.mustard;
  const k = r / 60;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`} {...O} strokeWidth={2.2 / k}>
      <circle r={60} fill={fill} />
      {mood === "angry" && <path d="M -32 -26 L -10 -14 M 32 -26 L 10 -14 M -20 30 Q 0 16 20 30" fill="none" strokeWidth={4} />}
      {mood === "scared" && <path d="M -30 -30 L -12 -36 M 30 -30 L 12 -36" fill="none" strokeWidth={4} />}
      {mood === "scared" && <ellipse cx={0} cy={26} rx={12} ry={16} fill={PAL.ink} />}
      {mood === "ick" && <path d="M -24 26 Q -12 16 0 26 Q 12 36 24 26 M -30 -24 L -10 -20 M 30 -24 L 10 -20" fill="none" strokeWidth={4} />}
      {mood === "calm" && <path d="M -20 22 Q 0 36 20 22" fill="none" strokeWidth={4} />}
      <circle cx={-20} cy={-6} r={6} fill={PAL.ink} stroke="none" />
      <circle cx={20} cy={-6} r={6} fill={PAL.ink} stroke="none" />
    </g>
  );
};

export const PLACES = [
  "Ethan's bedroom",
  "Apartment",
  "1980s love lab",
  "Inside: flood tank",
  "1996 PET room",
  "Word factory",
  "1993 film lab",
  "Dusk forest",
  "1977 nursery",
  "Childhood kitchen",
  "UCLA lab 2007",
  "Park path",
  "Bathroom",
  "Car ride",
] as const;

export { HAND_FONT, TITLE_FONT };
