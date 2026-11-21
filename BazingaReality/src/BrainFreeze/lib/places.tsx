// Story 06 sets ("own setup"): calm, bright places drawn for this story only (none reused from Stories 04–05).
// Rules: only the props the beat needs (2–4); thin black outlines (~2 px); eye-pleasing palette (core PAL).
// Each set draws its world in SVG units (1920×1080) and renders `children` on top. Feet on y = 905 unless a set exports a spot.
import React from "react";
import { useCurrentFrame } from "remotion";
import { HAND_FONT, TITLE_FONT } from "../../ExtremeWealth/lib/theme";
import { PAL } from "../../core";

export { Cam04, Stage04 } from "../../core";
export const FEET = 905;
type Kids = { readonly children?: React.ReactNode };
export const O = { stroke: PAL.ink, strokeWidth: 2.2, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
export const GOLD = "#f2b632";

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

// Paper banner with a title (e.g. "1980s–90s · UT AUSTIN"). Centre at (x, y).
export const Banner: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly w?: number; readonly color?: string }> = ({ x, y, text, w, color = PAL.navy }) => {
  const width = w ?? text.length * 22 + 80;
  return (
    <g>
      <rect x={x - width / 2} y={y - 36} width={width} height={72} rx={16} fill={PAL.paper} {...O} />
      <Label x={x} y={y + 13} text={text} size={38} color={color} />
    </g>
  );
};

// Lab-study card: coloured header strip (year · place · authors), big title, one key line. Centre-top at (x, y).
export const StudyCard: React.FC<{ readonly x: number; readonly y: number; readonly badge: string; readonly title: string; readonly line?: string; readonly accent?: string; readonly w?: number }> = ({
  x,
  y,
  badge,
  title,
  line,
  accent = PAL.teal,
  w = 860,
}) => (
  <g>
    <rect x={x - w / 2 + 8} y={y + 8} width={w} height={line ? 250 : 180} rx={22} fill={PAL.ink} opacity={0.12} stroke="none" />
    <rect x={x - w / 2} y={y} width={w} height={line ? 250 : 180} rx={22} fill={PAL.paper} {...O} />
    <path d={`M ${x - w / 2} ${y + 22} Q ${x - w / 2} ${y} ${x - w / 2 + 22} ${y} L ${x + w / 2 - 22} ${y} Q ${x + w / 2} ${y} ${x + w / 2} ${y + 22} L ${x + w / 2} ${y + 62} L ${x - w / 2} ${y + 62} Z`} fill={accent} {...O} />
    <Label x={x} y={y + 44} text={badge} size={30} color={PAL.paper} />
    <Label x={x} y={y + 128} text={title} size={50} color={PAL.navy} />
    {line && <Label x={x} y={y + 205} text={line} size={36} color={PAL.coral} font={HAND_FONT} />}
  </g>
);

const Floor: React.FC<{ readonly y?: number; readonly c: string; readonly w?: number }> = ({ y = 780, c, w = 1920 }) => (
  <>
    <rect x={0} y={y} width={w} height={1080 - y} fill={c} />
    <path d={`M 0 ${y} L ${w} ${y}`} {...O} />
  </>
);

// ---------------------------------------------------------------- props
export const Trophy: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly rot?: number; readonly label?: string; readonly shine?: number }> = ({ x, y, s = 1, rot = 0, label = "GREAT JOB!", shine = 1 }) => {
  const f = useCurrentFrame();
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {shine > 0 && (
        <g opacity={shine * (0.55 + 0.25 * Math.sin(f / 6))} stroke="none">
          <circle cx={0} cy={-90} r={92} fill="#fff1b8" />
        </g>
      )}
      <g {...O}>
        <path d="M -48 -150 L 48 -150 Q 48 -80 0 -62 Q -48 -80 -48 -150 Z" fill={GOLD} />
        <path d="M -48 -136 Q -82 -134 -76 -108 Q -70 -88 -40 -92" fill="none" strokeWidth={6} stroke={PAL.ink} />
        <path d="M -48 -136 Q -82 -134 -76 -108 Q -70 -88 -40 -92" fill="none" strokeWidth={3} stroke={GOLD} />
        <path d="M 48 -136 Q 82 -134 76 -108 Q 70 -88 40 -92" fill="none" strokeWidth={6} stroke={PAL.ink} />
        <path d="M 48 -136 Q 82 -134 76 -108 Q 70 -88 40 -92" fill="none" strokeWidth={3} stroke={GOLD} />
        <rect x={-10} y={-64} width={20} height={26} fill={GOLD} />
        <rect x={-56} y={-42} width={112} height={42} rx={6} fill={PAL.woodDark} />
        <path d="M -30 -138 Q -24 -100 -6 -82" fill="none" stroke="#fff5cc" strokeWidth={5} />
      </g>
      {label && (
        <g>
          <rect x={-50} y={-36} width={100} height={30} rx={5} fill={PAL.paper} stroke={PAL.ink} strokeWidth={1.4} />
          <text x={0} y={-14} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={19} fill={PAL.navy} stroke="none">
            {label}
          </text>
        </g>
      )}
    </g>
  );
};

export const Cake: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bite?: boolean }> = ({ x, y, s = 1, bite = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...O}>
    <ellipse cx={0} cy={0} rx={120} ry={18} fill={PAL.paper} />
    <path d={bite ? "M -90 -10 L -90 -110 Q 0 -126 90 -110 L 90 -70 Q 70 -60 74 -40 Q 60 -30 90 -24 L 90 -10 Z" : "M -90 -10 L -90 -110 Q 0 -126 90 -110 L 90 -10 Z"} fill="#7a4a32" />
    <path d="M -90 -110 Q 0 -126 90 -110 Q 92 -92 76 -96 Q 60 -80 44 -96 Q 24 -82 6 -98 Q -16 -82 -36 -98 Q -56 -82 -72 -96 Q -90 -90 -90 -110 Z" fill="#c98a5e" />
    <path d="M -90 -60 Q 0 -70 90 -60" fill="none" stroke="#f2dfb4" strokeWidth={6} />
    <circle cx={0} cy={-130} r={11} fill={PAL.coral} />
  </g>
);

export const GiftBox: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly glow?: number; readonly label?: string }> = ({ x, y, s = 1, glow = 1, label }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {glow > 0 && <circle cx={0} cy={-50} r={90} fill="#fff1b8" opacity={0.6 * glow} />}
    <g {...O}>
      <rect x={-56} y={-90} width={112} height={90} rx={6} fill={PAL.sky} />
      <rect x={-64} y={-112} width={128} height={26} rx={6} fill={PAL.blue} />
      <rect x={-9} y={-112} width={18} height={112} fill={PAL.mustard} />
      <path d="M 0 -112 Q -40 -150 -36 -118 Z M 0 -112 Q 40 -150 36 -118 Z" fill={PAL.mustard} />
    </g>
    {label && (
      <g>
        <rect x={-label.length * 8.5 - 16} y={10} width={label.length * 17 + 32} height={44} rx={10} fill={PAL.paper} {...O} />
        <Label x={0} y={42} text={label} size={28} color={PAL.navy} />
      </g>
    )}
  </g>
);

// Riot shield (held at its left edge, origin = the grip).
export const Shield: React.FC<{ readonly s?: number; readonly text?: string }> = ({ s = 1, text }) => (
  <g transform={`scale(${s})`} {...O}>
    <rect x={-20} y={-150} width={180} height={200} rx={26} fill="#cfe7f7" opacity={0.92} />
    <rect x={-6} y={-134} width={152} height={40} rx={8} fill={PAL.navy} />
    {text && <Label x={70} y={-105} text={text} size={24} color={PAL.paper} />}
  </g>
);
export const Racket: React.FC<{ readonly s?: number; readonly rot?: number; readonly text?: string }> = ({ s = 1, rot = 0, text = "DEFLECT" }) => (
  <g transform={`rotate(${rot}) scale(${s})`} {...O}>
    <rect x={-7} y={-80} width={14} height={80} rx={6} fill={PAL.woodDark} />
    <ellipse cx={0} cy={-140} rx={50} ry={64} fill="#fff6dc" strokeWidth={6} stroke={PAL.coral} />
    <ellipse cx={0} cy={-140} rx={50} ry={64} fill="none" />
    <Label x={0} y={-132} text={text} size={18} color={PAL.coral} />
  </g>
);
export const Clipboard: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} {...O}>
    <rect x={-40} y={-110} width={80} height={110} rx={8} fill={PAL.wood} />
    <rect x={-32} y={-98} width={64} height={90} rx={4} fill={PAL.paper} />
    <rect x={-16} y={-116} width={32} height={14} rx={4} fill="#8d99ae" />
    <path d="M -22 -78 L 18 -78 M -22 -60 L 10 -60 M -22 -42 L 20 -42 M -22 -24 L 4 -24" strokeWidth={2} />
  </g>
);
// Sunglasses / helmet sit on the Brain's face/top (origin = Brain feet, Brain scale applied by the caller).
export const BrainShades: React.FC = () => (
  <g {...O}>
    <path d="M -46 -192 L -4 -192 Q -2 -170 -24 -168 Q -46 -168 -46 -192 Z M 4 -192 L 46 -192 Q 46 -168 24 -168 Q 2 -170 4 -192 Z" fill={PAL.ink} />
    <path d="M -4 -188 L 4 -188" />
  </g>
);
export const BrainHelmet: React.FC = () => (
  <g {...O}>
    <path d="M -158 -214 Q -166 -350 0 -352 Q 166 -350 158 -214 Z" fill="#7d8f69" />
    <path d="M -108 -310 Q -60 -334 -10 -338" fill="none" stroke="#9db086" strokeWidth={10} />
    <rect x={-178} y={-226} width={356} height={20} rx={10} fill="#5f6f4f" />
  </g>
);

// Gold "10/10" meteor with a tail. Centre at (x, y); `dir` = travel direction in degrees (0 = right).
export const Meteor: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly dir?: number; readonly text?: string }> = ({ x, y, s = 1, dir = 30, text = "10/10" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${dir})`}>
      <path d="M 0 -50 L -260 -14 L -280 0 L -260 14 L 0 50 Z" fill="#ffe08a" opacity={0.7} />
      <path d="M 0 -30 L -170 -8 L -170 8 L 0 30 Z" fill="#fff3c4" opacity={0.9} />
    </g>
    <circle cx={0} cy={0} r={62} fill={GOLD} {...O} />
    <Label x={0} y={12} text={text} size={34} color={PAL.navy} />
  </g>
);

// Map board "WHO ETHAN IS" with a 0–10 dial. Top-left at (x, y), 520×420.
// `marks` 0–3: how many of the old mistake marks (F, ✗, ☹) are inked so far (fractions fade the next one in).
export const SelfMap: React.FC<{ readonly x: number; readonly y: number; readonly value?: number; readonly marks?: number; readonly error?: number; readonly ink?: number }> = ({ x, y, value = 5, marks = 3, error = 0, ink = 0 }) => {
  const a = (-120 + (value / 10) * 240) * (Math.PI / 180);
  const cx = x + 380;
  const cy = y + 270;
  return (
    <g>
      <g {...O}>
        <rect x={x} y={y} width={520} height={420} rx={14} fill="#f6ecd0" />
        <path d={`M ${x + 30} ${y + 330} Q ${x + 110} ${y + 250} ${x + 90} ${y + 170} Q ${x + 160} ${y + 120} ${x + 230} ${y + 160}`} fill="none" strokeDasharray="10 10" stroke={PAL.woodDark} strokeWidth={4} />
        <rect x={x + 205} y={y + 140} width={50} height={40} rx={4} fill={PAL.sage} />
        <rect x={x + 30} y={y + 320} width={50} height={40} rx={4} fill={PAL.sage} />
      </g>
      <Label x={x + 260} y={y + 62} text="WHO ETHAN IS" size={40} color={PAL.navy} />
      <g opacity={Math.min(1, Math.max(0, marks))}>
        <Label x={x + 70} y={y + 140} text="F" size={46} color={PAL.coral} />
      </g>
      <g opacity={Math.min(1, Math.max(0, marks - 1))}>
        <Label x={x + 70} y={y + 230} text="☹" size={44} color={PAL.navy} />
      </g>
      <g opacity={Math.min(1, Math.max(0, marks - 2))}>
        <Label x={x + 160} y={y + 270} text="✗" size={40} color={PAL.coral} />
      </g>
      {ink > 0 && <path d={`M ${x + 230} ${y + 200} Q ${x + 260} ${y + 240} ${x + 300} ${y + 230}`} fill="none" stroke={PAL.blue} strokeWidth={6} opacity={ink} strokeLinecap="round" />}
      {/* dial */}
      <g {...O}>
        <circle cx={cx} cy={cy} r={100} fill={PAL.paper} />
        <path d={`M ${cx - 87} ${cy + 50} A 100 100 0 1 1 ${cx + 87} ${cy + 50}`} fill="none" strokeWidth={10} stroke={error > 0 ? PAL.bad : PAL.sky} />
        <path d={`M ${cx} ${cy} L ${cx + Math.sin(a) * 78} ${cy - Math.cos(a) * 78}`} strokeWidth={7} />
        <circle cx={cx} cy={cy} r={10} fill={PAL.ink} />
      </g>
      <Label x={cx} y={cy + 72} text={`${Math.round(value)} / 10`} size={34} color={PAL.navy} />
    </g>
  );
};

// Stage spotlight cone from (x, top) down to a floor ellipse at (x2, floor).
export const SpotCone: React.FC<{ readonly x: number; readonly x2?: number; readonly top?: number; readonly floor?: number; readonly w?: number; readonly a?: number; readonly color?: string }> = ({
  x,
  x2,
  top = -20,
  floor = 905,
  w = 200,
  a = 1,
  color = "#fff7d1",
}) => {
  const bx = x2 ?? x;
  return (
    <g opacity={a} stroke="none">
      <path d={`M ${x - 40} ${top} L ${x + 40} ${top} L ${bx + w} ${floor} L ${bx - w} ${floor} Z`} fill={color} opacity={0.55} />
      <ellipse cx={bx} cy={floor} rx={w} ry={34} fill={color} opacity={0.8} />
    </g>
  );
};

// High-jump crossbar on two posts. `level` 0 (low) → 1 (very high); the tag reads the current level text.
export const Crossbar: React.FC<{ readonly x1: number; readonly x2: number; readonly level: number; readonly text?: string; readonly rope?: string }> = ({ x1, x2, level, text, rope }) => {
  const by = 400 - level * 260;
  return (
    <g>
      <g {...O}>
        {[x1, x2].map((px) => (
          <g key={px}>
            <rect x={px - 9} y={100} width={18} height={805} rx={6} fill="#aab4c4" />
            <rect x={px - 30} y={895} width={60} height={14} rx={4} fill={PAL.navy} />
            {[0.2, 0.4, 0.6, 0.8].map((k) => (
              <path key={k} d={`M ${px - 9} ${400 - k * 260} L ${px + 9} ${400 - k * 260}`} strokeWidth={2} />
            ))}
          </g>
        ))}
        <rect x={x1 - 6} y={by - 9} width={x2 - x1 + 12} height={18} rx={9} fill={PAL.coral} />
        {rope && <path d={`M ${(x1 + x2) / 2 - 40} ${by + 9} Q ${(x1 + x2) / 2 - 60} ${by + 200} ${(x1 + x2) / 2 - 100} ${by + 360}`} fill="none" stroke="#c9a46a" strokeWidth={7} />}
        {text && <rect x={(x1 + x2) / 2 - 190} y={by - 76} width={380} height={52} rx={12} fill={PAL.paper} />}
      </g>
      {text && <Label x={(x1 + x2) / 2} y={by - 38} text={text} size={30} color={PAL.navy} />}
      {rope && <Label x={(x1 + x2) / 2 - 130} y={by + 300} text={rope} size={26} color={PAL.woodDark} font={HAND_FONT} anchor="end" />}
    </g>
  );
};

// Panel with four big toggle switches (the four "switches" of the story). state: 0 = red/on alarm, 1 = blue/off (calm), 0.5 = unlit.
export const SWITCHES = [
  { n: "1", t: "CORRUPTED FILE" },
  { n: "2", t: "CONTRACT" },
  { n: "3", t: "SPOTLIGHT" },
  { n: "4", t: "AMBUSH" },
] as const;
export const SwitchPanel: React.FC<{ readonly x: number; readonly y: number; readonly states: readonly number[]; readonly show?: readonly number[]; readonly ticks?: readonly number[] }> = ({ x, y, states, show = [1, 1, 1, 1], ticks = [0, 0, 0, 0] }) => (
  <g>
    <rect x={x - 760} y={y} width={1520} height={430} rx={30} fill="#e9eef5" {...O} />
    {SWITCHES.map((sw, i) => {
      const cx = x - 570 + i * 380;
      const st = states[i];
      const lit = st < 0.25 ? PAL.bad : st > 0.75 ? PAL.good : "#c7ccd6";
      return (
        <g key={sw.n} opacity={show[i]}>
          <g {...O}>
            <rect x={cx - 70} y={y + 60} width={140} height={200} rx={20} fill={PAL.paper} />
            <rect x={cx - 26} y={y + 90} width={52} height={140} rx={26} fill={PAL.navy} />
            <circle cx={cx} cy={st > 0.75 ? y + 200 : y + 120} r={30} fill={lit} />
          </g>
          <Label x={cx} y={y + 320} text={sw.n} size={48} color={PAL.navy} />
          <Label x={cx} y={y + 380} text={sw.t} size={30} color={PAL.navy} />
          {ticks[i] > 0 && <Label x={cx + 90} y={y + 110} text="✓" size={64} color={PAL.good} />}
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- sets
// 1. Ethan's office: mint wall, a big window, his desk (laptop, plant), a wall calendar.
export const DESK = { x: 600, top: 640 };
export const Office: React.FC<Kids & { readonly slide?: string; readonly ticks?: number }> = ({ children, slide = "Q3 PLAN", ticks = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#cfeee0" />
    <g {...O}>
      <rect x={180} y={150} width={560} height={380} rx={10} fill="#bfe4fb" />
      <path d="M 210 530 L 210 400 L 290 400 L 290 330 L 380 330 L 380 530 M 430 530 L 430 290 L 520 290 L 520 530 M 570 530 L 570 380 L 680 380 L 680 530" fill="#93b8d6" />
      <path d="M 460 150 L 460 530" stroke={PAL.paper} strokeWidth={8} />
      <rect x={180} y={150} width={560} height={380} rx={10} fill="none" strokeWidth={4} />
      <rect x={1600} y={200} width={190} height={210} rx={10} fill={PAL.paper} />
      <rect x={1600} y={200} width={190} height={50} rx={10} fill={PAL.coral} />
      {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <rect key={`${r}${c}`} x={1615 + c * 43} y={265 + r * 45} width={32} height={32} rx={4} fill={PAL.cream} strokeWidth={1.4} />))}
    </g>
    <Floor c="#b9a58c" />
    <g {...O}>
      <rect x={DESK.x - 300} y={DESK.top} width={600} height={30} rx={6} fill={PAL.wood} />
      <rect x={DESK.x - 280} y={DESK.top + 30} width={24} height={235} fill={PAL.woodDark} />
      <rect x={DESK.x + 256} y={DESK.top + 30} width={24} height={235} fill={PAL.woodDark} />
      <rect x={DESK.x - 90} y={DESK.top - 170} width={240} height={150} rx={10} fill={PAL.navy} />
      <rect x={DESK.x - 78} y={DESK.top - 158} width={216} height={126} rx={6} fill={PAL.paper} />
      <path d={`M ${DESK.x - 120} ${DESK.top} L ${DESK.x + 180} ${DESK.top} L ${DESK.x + 150} ${DESK.top - 20} L ${DESK.x - 90} ${DESK.top - 20} Z`} fill="#8d99ae" />
      <rect x={DESK.x - 260} y={DESK.top - 70} width={70} height={70} rx={8} fill={PAL.coral} />
      <path d={`M ${DESK.x - 225} ${DESK.top - 70} Q ${DESK.x - 270} ${DESK.top - 140} ${DESK.x - 250} ${DESK.top - 160} Q ${DESK.x - 230} ${DESK.top - 120} ${DESK.x - 225} ${DESK.top - 70} Q ${DESK.x - 200} ${DESK.top - 160} ${DESK.x - 170} ${DESK.top - 150} Q ${DESK.x - 190} ${DESK.top - 110} ${DESK.x - 225} ${DESK.top - 70}`} fill={PAL.sage} />
    </g>
    <Label x={DESK.x + 30} y={DESK.top - 100} text={slide} size={34} color={PAL.navy} />
    {/* calendar ticks (three weeks of work) */}
    {Array.from({ length: ticks }, (_, i) => {
      const cx = 1615 + (i % 4) * 43 + 16;
      const cy = 265 + Math.floor(i / 4) * 45 + 16;
      return <path key={i} d={`M ${cx - 9} ${cy} L ${cx - 2} ${cy + 8} L ${cx + 10} ${cy - 9}`} stroke={PAL.blue} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    })}
    {children}
  </g>
);

// 2. The control room inside Ethan's head: pink walls, a round "eye" window, a console with the big button, the map board.
export const CONSOLE = { x: 470, top: 690 };
export const ControlRoom: React.FC<Kids & { readonly view?: React.ReactNode; readonly map?: React.ReactNode; readonly alarm?: number; readonly pressed?: number; readonly chute?: number; readonly radar?: number }> = ({
  children,
  view,
  map,
  alarm = 0,
  pressed = 0,
  chute = 0,
  radar = 0,
}) => {
  const f = useCurrentFrame();
  const pulse = alarm * (0.5 + 0.5 * Math.sin(f / 4));
  return (
    <g>
      <rect width={1920} height={1080} fill="#f7d6e4" />
      <path d="M 0 0 L 1920 0 L 1920 120 Q 960 60 0 120 Z" fill="#efc2d6" stroke="none" />
      <g {...O}>
        {/* two round "eye" windows looking out of Ethan's face */}
        {[700, 1220].map((wx) => (
          <g key={wx}>
            <circle cx={wx} cy={280} r={150} fill="#bfe4fb" strokeWidth={6} />
            <circle cx={wx} cy={280} r={150} fill="none" stroke={PAL.paper} strokeWidth={14} />
            <circle cx={wx} cy={280} r={150} fill="none" strokeWidth={3} />
          </g>
        ))}
      </g>
      {view && <g>{view}</g>}
      <Floor c="#d9a7bf" />
      <g {...O}>
        {/* console */}
        <path d={`M ${CONSOLE.x - 280} ${CONSOLE.top} L ${CONSOLE.x + 280} ${CONSOLE.top} L ${CONSOLE.x + 250} 900 L ${CONSOLE.x - 250} 900 Z`} fill="#b7c3d6" />
        <rect x={CONSOLE.x - 300} y={CONSOLE.top - 30} width={600} height={34} rx={10} fill="#8d99ae" />
        <rect x={CONSOLE.x - 200} y={CONSOLE.top + 40} width={160} height={90} rx={10} fill="#1f2a2a" />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx={CONSOLE.x + 60 + i * 60} cy={CONSOLE.top + 80} r={14} fill={[PAL.mustard, PAL.sky, PAL.lavender][i]} />
        ))}
        {/* big button */}
        <rect x={CONSOLE.x + 120} y={CONSOLE.top - 62} width={140} height={34} rx={8} fill={PAL.navy} />
        <ellipse cx={CONSOLE.x + 190} cy={CONSOLE.top - 62 + pressed * 14} rx={56} ry={22} fill={PAL.bad} />
      </g>
      {radar > 0 && (
        <g opacity={radar}>
          <circle cx={CONSOLE.x - 120} cy={CONSOLE.top + 85} r={38} fill="none" stroke={PAL.sage} strokeWidth={2} />
          {[[-12, -10], [14, 6], [0, 20]].map(([dx, dy], i) => (
            <circle key={i} cx={CONSOLE.x - 120 + dx} cy={CONSOLE.top + 85 + dy} r={5} fill={PAL.bad} />
          ))}
        </g>
      )}
      {chute > 0 && (
        <g opacity={chute}>
          <g {...O}>
            <path d="M 1700 905 L 1700 640 Q 1700 600 1740 600 L 1860 600 L 1860 905" fill="#8d99ae" />
            <rect x={1690} y={580} width={180} height={40} rx={10} fill={PAL.navy} />
          </g>
          <Label x={1780} y={760} text="TRASH" size={34} color={PAL.paper} />
        </g>
      )}
      {map && <g>{map}</g>}
      {alarm > 0 && <rect width={1920} height={1080} fill={PAL.bad} opacity={0.12 * pulse} stroke="none" />}
      {children}
    </g>
  );
};

// 3. Swann's lab, UT Austin (1980s–90s): warm orange wall, wood dado, a desk with two feedback cards, a filing cabinet.
export const SWANN_DESK = { x: 1180, top: 650 };
export const SwannLab: React.FC<Kids & { readonly cards?: number }> = ({ children, cards = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#f7d29b" />
    <rect x={0} y={560} width={1920} height={220} fill="#d9a066" />
    <path d="M 0 560 L 1920 560" {...O} />
    <g {...O}>
      <rect x={1380} y={160} width={340} height={280} rx={8} fill="#bfe4fb" strokeWidth={4} />
      <circle cx={1640} cy={230} r={34} fill={PAL.mustard} />
      <path d="M 1380 400 Q 1480 350 1560 400 Q 1640 360 1720 400 L 1720 440 L 1380 440 Z" fill="#e3b77c" />
      <path d="M 1550 160 L 1550 440" stroke={PAL.paper} strokeWidth={8} />
    </g>
    <Floor c="#9c7b5b" />
    <g {...O}>
      <rect x={140} y={480} width={220} height={420} rx={8} fill="#aab4c4" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={160} y={500 + i * 135} width={180} height={120} rx={6} fill="#c3ccd8" />
          <rect x={220} y={545 + i * 135} width={60} height={16} rx={6} fill={PAL.navy} />
        </g>
      ))}
      <rect x={SWANN_DESK.x - 340} y={SWANN_DESK.top} width={680} height={32} rx={6} fill={PAL.wood} />
      <rect x={SWANN_DESK.x - 320} y={SWANN_DESK.top + 32} width={200} height={230} fill={PAL.woodDark} />
      <rect x={SWANN_DESK.x + 300} y={SWANN_DESK.top + 32} width={24} height={230} fill={PAL.woodDark} />
      <g opacity={cards}>
        <rect x={SWANN_DESK.x - 230} y={SWANN_DESK.top - 70} width={170} height={70} rx={6} fill={PAL.paper} transform={`rotate(-6 ${SWANN_DESK.x - 145} ${SWANN_DESK.top - 35})`} />
        <rect x={SWANN_DESK.x + 20} y={SWANN_DESK.top - 70} width={170} height={70} rx={6} fill={PAL.paper} transform={`rotate(5 ${SWANN_DESK.x + 105} ${SWANN_DESK.top - 35})`} />
      </g>
    </g>
    <g opacity={cards}>
      <Label x={SWANN_DESK.x - 145} y={SWANN_DESK.top - 25} text="GLOWING" size={26} color={PAL.blue} />
      <Label x={SWANN_DESK.x + 105} y={SWANN_DESK.top - 25} text="CRITICAL" size={26} color={PAL.coral} />
    </g>
    {children}
  </g>
);

// 4. Ethan's kitchen at a dinner party (evening): peach wall, dusk window, the counter with the cake, a pendant lamp,
//    and room on the right for the high-jump crossbar.
export const COUNTER = { x: 560, top: 640 };
export const BAR = { x1: 1190, x2: 1670 };
export const Kitchen: React.FC<Kids & { readonly cake?: boolean; readonly bite?: boolean }> = ({ children, cake = true, bite = false }) => (
  <g>
    <rect width={1920} height={1080} fill="#ffe2c2" />
    <defs>
      <linearGradient id="bf-dusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#b8a6e0" />
        <stop offset="1" stopColor="#ffc59a" />
      </linearGradient>
    </defs>
    <g {...O}>
      <rect x={300} y={170} width={420} height={300} rx={10} fill="url(#bf-dusk)" strokeWidth={4} />
      <path d="M 510 170 L 510 470" stroke={PAL.paper} strokeWidth={8} />
      <circle cx={640} cy={250} r={24} fill="#fff1c4" />
      <path d={`M ${COUNTER.x} 0 L ${COUNTER.x} 250`} strokeWidth={4} />
      <path d={`M ${COUNTER.x - 70} 320 L ${COUNTER.x + 70} 320 L ${COUNTER.x + 40} 250 L ${COUNTER.x - 40} 250 Z`} fill={PAL.teal} />
    </g>
    <path d={`M ${COUNTER.x - 60} 320 L ${COUNTER.x + 60} 320 L ${COUNTER.x + 260} ${COUNTER.top} L ${COUNTER.x - 260} ${COUNTER.top} Z`} fill="#fff4c8" opacity={0.4} stroke="none" />
    <Floor c="#c2a07c" />
    <g {...O}>
      <rect x={COUNTER.x - 400} y={COUNTER.top} width={800} height={30} rx={6} fill={PAL.paper} />
      <rect x={COUNTER.x - 380} y={COUNTER.top + 30} width={760} height={240} fill={PAL.sage} />
      <path d={`M ${COUNTER.x} ${COUNTER.top + 30} L ${COUNTER.x} ${COUNTER.top + 270}`} />
      <rect x={COUNTER.x - 60} y={COUNTER.top + 120} width={30} height={10} rx={4} fill={PAL.paper} />
      <rect x={COUNTER.x + 30} y={COUNTER.top + 120} width={30} height={10} rx={4} fill={PAL.paper} />
    </g>
    {cake && <Cake x={COUNTER.x - 130} y={COUNTER.top} s={1} bite={bite} />}
    {children}
  </g>
);

// 5. The Waterloo study room: soft blue wall, a sofa for the couple, a floor lamp, a framed heart picture.
export const SOFA = { x: 900, seats: [720, 1080] as const };
export const StudyRoom: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#d3e8f7" />
    <g {...O}>
      <rect x={760} y={230} width={280} height={200} rx={8} fill={PAL.paper} strokeWidth={4} />
      <path d="M 900 390 Q 830 340 840 300 Q 855 270 900 300 Q 945 270 960 300 Q 970 340 900 390 Z" fill={PAL.coral} />
      <path d="M 1500 905 L 1500 440" strokeWidth={5} />
      <ellipse cx={1500} cy={905} rx={50} ry={12} fill={PAL.navy} />
      <path d="M 1440 440 L 1560 440 L 1532 360 L 1468 360 Z" fill={PAL.mustard} />
    </g>
    <Floor c="#a99c8c" />
    <g {...O}>
      <rect x={SOFA.x - 360} y={580} width={720} height={210} rx={40} fill={PAL.teal} />
      <rect x={SOFA.x - 400} y={760} width={800} height={110} rx={30} fill={PAL.teal} />
      <rect x={SOFA.x - 430} y={690} width={100} height={190} rx={34} fill="#23867a" />
      <rect x={SOFA.x + 330} y={690} width={100} height={190} rx={34} fill="#23867a" />
      <path d={`M ${SOFA.x} 770 L ${SOFA.x} 860`} strokeWidth={1.6} />
      <path d={`M ${SOFA.x - 360} 870 L ${SOFA.x - 360} 905 M ${SOFA.x + 360} 870 L ${SOFA.x + 360} 905`} strokeWidth={6} />
    </g>
    {children}
  </g>
);

// 6. The meeting room: pale blue wall, a whiteboard, a window, and the meeting table drawn IN FRONT of the people (`front`).
export const MEET_TABLE = { x: 960, top: 700 };
export const MeetingRoom: React.FC<Kids & { readonly spot?: React.ReactNode; readonly dim?: number }> = ({ children, spot, dim = 0 }) => (
  <g>
    <rect width={1920} height={1080} fill="#d6eef0" />
    <g {...O}>
      <rect x={120} y={180} width={480} height={300} rx={10} fill={PAL.paper} strokeWidth={4} />
      <path d="M 170 420 L 260 340 L 340 380 L 440 260 L 540 300" fill="none" stroke={PAL.blue} strokeWidth={6} />
      <path d="M 520 290 L 545 300 L 530 322" fill="none" stroke={PAL.blue} strokeWidth={6} />
      <rect x={1380} y={170} width={400} height={320} rx={10} fill="#bfe4fb" strokeWidth={4} />
      <path d="M 1580 170 L 1580 490" stroke={PAL.paper} strokeWidth={8} />
      <path d="M 1400 490 L 1400 400 L 1470 400 L 1470 490 M 1600 490 L 1600 360 L 1680 360 L 1680 490" fill="#93b8d6" />
    </g>
    <Floor c="#9fb0b8" />
    {dim > 0 && <rect width={1920} height={1080} fill="#2b3550" opacity={0.45 * dim} stroke="none" />}
    {spot}
    {children}
    <g {...O}>
      <rect x={MEET_TABLE.x - 600} y={MEET_TABLE.top} width={1200} height={34} rx={8} fill={PAL.wood} />
      <rect x={MEET_TABLE.x - 560} y={MEET_TABLE.top + 34} width={1120} height={150} fill={PAL.woodDark} />
      <rect x={MEET_TABLE.x - 400} y={MEET_TABLE.top - 20} width={90} height={20} rx={4} fill={PAL.paper} />
      <rect x={MEET_TABLE.x + 280} y={MEET_TABLE.top - 46} width={40} height={46} rx={6} fill={PAL.coral} />
    </g>
  </g>
);

// 7. Savanna clearing (the ancestors): bright sky, hills, an acacia tree, a campfire in the middle.
export const FIRE = { x: 960, y: 900 };
export const Savanna: React.FC<Kids & { readonly beam?: number; readonly beamX?: number }> = ({ children, beam = 0, beamX = 700 }) => {
  const f = useCurrentFrame();
  const fl = Math.sin(f / 3) * 6;
  return (
    <g>
      <defs>
        <linearGradient id="bf-sav" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fd3f5" />
          <stop offset="1" stopColor="#fff0c2" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#bf-sav)" />
      <g {...O}>
        <circle cx={1580} cy={190} r={70} fill="#ffd166" />
        <path d="M 0 700 Q 400 560 820 680 Q 1200 580 1920 690 L 1920 800 L 0 800 Z" fill="#a8c686" />
        {/* acacia */}
        <path d="M 1640 800 L 1652 560 Q 1600 520 1560 500 M 1652 560 Q 1700 520 1760 500" strokeWidth={14} stroke={PAL.woodDark} fill="none" />
        <path d="M 1640 800 L 1652 560 Q 1600 520 1560 500 M 1652 560 Q 1700 520 1760 500" strokeWidth={9} stroke={PAL.wood} fill="none" />
        <ellipse cx={1660} cy={480} rx={230} ry={56} fill="#6f9a5a" />
      </g>
      <Floor c="#d9c98a" />
      {beam > 0 && <SpotCone x={beamX} top={-20} w={170} a={beam} color="#fff5c2" />}
      <g {...O}>
        <ellipse cx={FIRE.x} cy={FIRE.y} rx={90} ry={16} fill="#8a6a4a" />
        <path d={`M ${FIRE.x - 60} ${FIRE.y} L ${FIRE.x + 60} ${FIRE.y - 24} M ${FIRE.x + 60} ${FIRE.y} L ${FIRE.x - 60} ${FIRE.y - 24}`} strokeWidth={14} stroke={PAL.woodDark} />
        <path d={`M ${FIRE.x - 46} ${FIRE.y - 14} Q ${FIRE.x - 50} ${FIRE.y - 80 + fl} ${FIRE.x} ${FIRE.y - 140 - fl} Q ${FIRE.x + 50} ${FIRE.y - 80 - fl} ${FIRE.x + 46} ${FIRE.y - 14} Z`} fill={PAL.orange} />
        <path d={`M ${FIRE.x - 22} ${FIRE.y - 14} Q ${FIRE.x - 24} ${FIRE.y - 60 - fl} ${FIRE.x} ${FIRE.y - 90 + fl} Q ${FIRE.x + 24} ${FIRE.y - 60} ${FIRE.x + 22} ${FIRE.y - 14} Z`} fill={PAL.mustard} />
      </g>
      {children}
    </g>
  );
};

// 8. Childhood kitchen (flashback): warm cream wall, a curtained window, the table with a report card; soft photo frame edge.
export const KID_TABLE = { x: 900, top: 700 };
export const ChildKitchen: React.FC<Kids & { readonly frame?: number }> = ({ children, frame = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#fdebc8" />
    <g {...O}>
      <rect x={1240} y={180} width={360} height={300} rx={8} fill="#cfe9f7" strokeWidth={4} />
      <path d="M 1240 180 Q 1290 330 1250 480 L 1240 480 Z M 1600 180 Q 1550 330 1590 480 L 1600 480 Z" fill={PAL.coral} />
      <path d="M 1420 180 L 1420 480" stroke={PAL.paper} strokeWidth={8} />
      <rect x={260} y={220} width={200} height={150} rx={6} fill={PAL.paper} />
      <path d="M 280 350 L 330 290 L 370 330 L 410 270 L 440 350 Z" fill={PAL.sage} strokeWidth={1.6} />
    </g>
    <Floor c="#d4b48c" />
    <g {...O}>
      <rect x={KID_TABLE.x - 330} y={KID_TABLE.top} width={660} height={30} rx={8} fill={PAL.wood} />
      <path d={`M ${KID_TABLE.x - 290} ${KID_TABLE.top + 30} L ${KID_TABLE.x - 290} 905 M ${KID_TABLE.x + 290} ${KID_TABLE.top + 30} L ${KID_TABLE.x + 290} 905`} strokeWidth={8} />
      <rect x={KID_TABLE.x + 90} y={KID_TABLE.top - 8} width={110} height={8} rx={2} fill={PAL.paper} />
    </g>
    {children}
    {frame > 0 && (
      <g opacity={frame} stroke="none">
        <path d="M 0 0 L 1920 0 L 1920 1080 L 0 1080 Z M 50 60 Q 50 40 70 40 L 1850 40 Q 1870 40 1870 60 L 1870 1020 Q 1870 1040 1850 1040 L 70 1040 Q 50 1040 50 1020 Z" fill="#e8c99a" fillRule="evenodd" opacity={0.85} />
      </g>
    )}
  </g>
);

// 9. Ethan's living room: soft coral wall, a sofa, a floor lamp, a round rug.
export const LivingRoom: React.FC<Kids> = ({ children }) => (
  <g>
    <rect width={1920} height={1080} fill="#f9d9cf" />
    <g {...O}>
      <rect x={1300} y={200} width={360} height={260} rx={8} fill="#bfe4fb" strokeWidth={4} />
      <path d="M 1480 200 L 1480 460" stroke={PAL.paper} strokeWidth={8} />
      <path d="M 1310 460 Q 1400 400 1470 460 Z" fill={PAL.sage} />
      <path d="M 200 905 L 200 450" strokeWidth={5} />
      <ellipse cx={200} cy={905} rx={50} ry={12} fill={PAL.navy} />
      <path d="M 140 450 L 260 450 L 232 370 L 168 370 Z" fill={PAL.mustard} />
    </g>
    <Floor c="#c7a684" />
    <ellipse cx={1080} cy={930} rx={460} ry={60} fill={PAL.lavender} {...O} />
    <g {...O}>
      <rect x={360} y={620} width={560} height={180} rx={40} fill={PAL.blue} />
      <rect x={330} y={770} width={620} height={100} rx={30} fill={PAL.blue} />
      <rect x={300} y={700} width={90} height={175} rx={34} fill="#3a6886" />
      <rect x={890} y={700} width={90} height={175} rx={34} fill="#3a6886" />
      <path d={`M 360 870 L 360 905 M 920 870 L 920 905`} strokeWidth={6} />
    </g>
    {children}
  </g>
);

// 10. Blueprint wall (the four switches): bright blueprint blue with a few soft lines.
export const Blueprint: React.FC<Kids & { readonly unroll?: number }> = ({ children, unroll = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#cfeee0" />
    <g transform={`translate(960 0) scale(${Math.max(0.001, unroll)} 1) translate(-960 0)`}>
      <rect x={110} y={90} width={1700} height={880} rx={18} fill="#4a8fc4" {...O} />
      {[260, 520, 780].map((y) => (
        <path key={y} d={`M 130 ${y} L 1790 ${y}`} stroke="#7fb3dc" strokeWidth={2} />
      ))}
      {[480, 960, 1440].map((x) => (
        <path key={x} d={`M ${x} 110 L ${x} 950`} stroke="#7fb3dc" strokeWidth={2} />
      ))}
      {children}
    </g>
  </g>
);

// 11. "Switch it off" dashboard: warm cream with three slot cards (slots drawn by the scene).
export const Dashboard: React.FC<Kids> = ({ children }) => (
  <g>
    <defs>
      <linearGradient id="bf-dash" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#d7eef0" />
        <stop offset="1" stopColor="#fff1d0" />
      </linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#bf-dash)" />
    {children}
  </g>
);

export const PLACES = [
  "OFFICE",
  "CONTROL ROOM (inside Ethan's head)",
  "SWANN'S LAB · UT AUSTIN",
  "KITCHEN · DINNER PARTY",
  "WATERLOO STUDY ROOM",
  "MEETING ROOM",
  "SAVANNA CAMPFIRE",
  "CHILDHOOD KITCHEN (flashback)",
  "LIVING ROOM",
  "BLUEPRINT · FOUR SWITCHES",
  "SWITCH-IT-OFF DASHBOARD",
] as const;
