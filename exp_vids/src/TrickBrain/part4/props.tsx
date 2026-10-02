// Props for Part 4 (Trick #3: Engineer your environment)
import React from "react";
import { HandText, Title } from "../../ExtremeWealth/lib/draw";
import { BLUE, GOLD, INK, RED, TITLE_FONT, WHITE } from "../../ExtremeWealth/lib/theme";
import { Glow } from "../../WhenYouDie/lib/spirit";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;

// ---------- things worn on a Figure's head (pass the Figure's x, y, scale and body bob) ----------
const onHead = (x: number, y: number, s: number, bob: number) => `${at(x, y, s)} translate(0 ${bob})`;

export const HardHat: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly bob?: number; readonly pop?: number }> = ({ x, y, s, bob = 0, pop = 1 }) =>
  pop < 0.01 ? null : (
    <g transform={`${onHead(x, y, s, bob)} translate(0 -300) scale(${pop}) translate(0 300)`}>
      <path d="M -56 -290 Q -56 -352 0 -354 Q 56 -352 56 -290 Z" fill={GOLD} strokeWidth={6} />
      <path d="M -70 -290 L 70 -290" strokeWidth={12} stroke={INK} />
      <path d="M 0 -354 L 0 -300" strokeWidth={5} stroke="#c99400" />
    </g>
  );

// Frilly bonnet for the "forgetful toddler"
export const FigureBonnet: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly bob?: number }> = ({ x, y, s, bob = 0 }) => (
  <g transform={onHead(x, y, s, bob)}>
    <path d="M -58 -262 Q -66 -344 0 -348 Q 66 -344 58 -262 Q 0 -300 -58 -262 Z" fill="#bfe3ff" strokeWidth={5} />
    {[-48, -24, 0, 24, 48].map((fx) => (
      <circle key={fx} cx={fx} cy={-290 + Math.abs(fx) * 0.5} r={11} fill={WHITE} strokeWidth={3} />
    ))}
    <path d="M -56 -262 Q -40 -220 -10 -226 M 56 -262 Q 40 -220 10 -226" stroke="#ff8fb1" strokeWidth={6} />
    <path d="M -10 -226 l -14 18 M 10 -226 l 14 18" stroke="#ff8fb1" strokeWidth={5} />
  </g>
);

export const NightCap: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly bob?: number }> = ({ x, y, s, bob = 0 }) => (
  <g transform={onHead(x, y, s, bob)}>
    <path d="M -50 -284 Q -40 -350 30 -360 Q 90 -360 110 -300 Q 70 -330 50 -300 Z" fill="#7b4bd6" strokeWidth={5} />
    <path d="M -54 -284 Q 0 -300 54 -284" strokeWidth={12} stroke={WHITE} />
    <circle cx={112} cy={-292} r={16} fill={WHITE} strokeWidth={4} />
  </g>
);

export const Headband: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly bob?: number }> = ({ x, y, s, bob = 0 }) => (
  <g transform={onHead(x, y, s, bob)}>
    <path d="M -49 -296 Q 0 -310 49 -296" stroke={RED} strokeWidth={14} />
  </g>
);

// Sneakers on a standing Figure's feet
export const FeetShoes: React.FC<{ readonly x: number; readonly y: number; readonly s: number }> = ({ x, y, s }) => (
  <g transform={at(x, y, s)}>
    {[-38, 38].map((fx) => (
      <path key={fx} d={`M ${fx - 22} 2 L ${fx - 22} -12 Q ${fx - 10} -24 ${fx + 8} -18 Q ${fx + 30} -12 ${fx + 32} 2 Z`} fill={WHITE} strokeWidth={4} />
    ))}
  </g>
);

// ---------- props ----------

// Rolled-out blueprint sheet on a wall; `draw` (0–1) sketches the floor plan
export const BlueprintSheet: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly draw: number; readonly title?: string }> = ({ x, y, s = 1, draw, title = "MY ROOM" }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-380} y={-240} width={760} height={480} rx={10} fill="#1f5fb8" strokeWidth={7} />
      <g stroke="#6f9fe6" strokeWidth={2} opacity={0.7}>
        {new Array(15).fill(true).map((_, i) => (
          <path key={`v${i}`} d={`M ${-380 + i * 54} -240 L ${-380 + i * 54} 240`} />
        ))}
        {new Array(9).fill(true).map((_, i) => (
          <path key={`h${i}`} d={`M -380 ${-240 + i * 54} L 380 ${-240 + i * 54}`} />
        ))}
      </g>
      <g stroke={WHITE} strokeWidth={6} opacity={draw > 0 ? 1 : 0}>
        <path d="M -300 -150 L 300 -150 L 300 180 L -300 180 Z" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - Math.min(1, draw * 1.6)} />
        <path d="M -60 180 Q -60 120 0 120" strokeDasharray="10 8" opacity={draw > 0.5 ? 1 : 0} />
        <rect x={110} y={-120} width={160} height={80} rx={8} opacity={draw > 0.6 ? 1 : 0} />
        <rect x={-270} y={40} width={200} height={110} rx={20} opacity={draw > 0.75 ? 1 : 0} />
        <circle cx={190} cy={60} r={40} opacity={draw > 0.9 ? 1 : 0} />
      </g>
      <HandText x={0} y={-196} text={title} size={44} color={WHITE} />
    </g>
  );

export const Cookie: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly bite?: boolean }> = ({ x, y, s = 1, bite = false }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <ellipse cx={0} cy={60} rx={150} ry={26} fill={WHITE} strokeWidth={6} />
      <circle cx={0} cy={-20} r={90} fill="#d99a4e" strokeWidth={7} />
      {bite && <circle cx={80} cy={-80} r={34} fill="#fff6d6" stroke="none" />}
      {[
        [-40, -50],
        [30, -40],
        [-10, 10],
        [45, 25],
        [-50, 20],
        [5, -75],
      ].map(([cx, cy]) => (
        <ellipse key={`${cx}${cy}`} cx={cx} cy={cy} rx={11} ry={9} fill="#5a3418" stroke="none" />
      ))}
    </g>
  );

// Kitchen counter (right side of the frame); top surface at y
export const Counter: React.FC<{ readonly x: number; readonly w: number; readonly y: number }> = ({ x, w, y }) => (
  <g>
    <rect x={x - w / 2} y={y} width={w} height={950 - y} fill="#e7c9a0" strokeWidth={7} />
    <rect x={x - w / 2 - 20} y={y - 24} width={w + 40} height={30} rx={8} fill="#f4efe6" strokeWidth={7} />
    {[0, 1].map((i) => (
      <g key={i}>
        <rect x={x - w / 2 + 30 + i * (w / 2)} y={y + 40} width={w / 2 - 60} height={950 - y - 80} rx={8} strokeWidth={5} />
        <circle cx={x - w / 2 + 50 + i * (w / 2)} cy={y + 80} r={8} fill={INK} />
      </g>
    ))}
  </g>
);

// A phone standing on a surface (bottom at y); `lit` 0–1 lights it up
export const PhoneOnDesk: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly s?: number; readonly lit: number; readonly now: number }> = ({ id, x, y, s = 1, lit, now }) => (
  <g transform={at(x, y, s)}>
    {lit > 0 && <Glow id={id} x={0} y={-60} r={170} color="#bff4ff" opacity={lit * (0.75 + 0.25 * Math.sin(now * 12))} />}
    <rect x={-30} y={-120} width={60} height={120} rx={10} fill="#2b2b2b" />
    <rect x={-23} y={-110} width={46} height={92} rx={6} fill={lit > 0.5 ? "#9ff0ff" : "#3a4660"} strokeWidth={3} />
    {lit > 0.5 && <circle cx={14} cy={-100} r={11} fill={RED} strokeWidth={3} />}
  </g>
);

// Glowing tractor beam from (x1, y1) (narrow end) to (x2, y2) (wide end)
export const TractorBeam: React.FC<{ readonly x1: number; readonly y1: number; readonly x2: number; readonly y2: number; readonly w: number; readonly now: number; readonly opacity: number }> = ({
  x1,
  y1,
  x2,
  y2,
  w,
  now,
  opacity,
}) => {
  if (opacity <= 0) {
    return null;
  }
  const a = Math.atan2(y2 - y1, x2 - x1);
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  return (
    <g opacity={opacity}>
      <path d={`M ${x1 + nx * 20} ${y1 + ny * 20} L ${x2 + nx * w} ${y2 + ny * w} L ${x2 - nx * w} ${y2 - ny * w} L ${x1 - nx * 20} ${y1 - ny * 20} Z`} fill="#8dffb0" fillOpacity={0.35} stroke="#3ccf6e" strokeWidth={4} />
      {[0, 1, 2, 3].map((i) => {
        const k = (((now * 1.4 + i / 4) % 1) + 1) % 1;
        const t = 1 - k;
        const cx = x1 + (x2 - x1) * t;
        const cy = y1 + (y2 - y1) * t;
        const r = 20 + (w - 20) * t;
        return <path key={i} d={`M ${cx + nx * r} ${cy + ny * r} L ${cx - nx * r} ${cy - ny * r}`} stroke="#3ccf6e" strokeWidth={6} opacity={0.4 + 0.6 * (1 - t)} />;
      })}
    </g>
  );
};

export const WaterBottle: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-30} y={-150} width={60} height={150} rx={18} fill="#6fc7ff" strokeWidth={6} />
    <rect x={-18} y={-180} width={36} height={34} rx={6} fill={BLUE} strokeWidth={5} />
    <path d="M -30 -90 L 30 -90" stroke={WHITE} strokeWidth={8} />
  </g>
);

export const GymClothes: React.FC<{ readonly x: number; readonly y: number; readonly s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-90} y={-36} width={180} height={36} rx={10} fill="#3a3a44" strokeWidth={6} />
    <path d="M -80 -36 L -50 -60 Q 0 -44 50 -60 L 80 -36 Z" fill={RED} strokeWidth={6} />
    <rect x={-80} y={-84} width={160} height={30} rx={10} fill={RED} strokeWidth={6} />
    <path d="M -20 -84 Q 0 -70 20 -84" strokeWidth={4} />
  </g>
);

// Bed with a big pillow on the left (pillow centre at about x - 330, y - 230)
export const BigBed: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number }> = ({ x, y = 950, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-470} y={-420} width={50} height={420} rx={12} fill="#8a5a3c" strokeWidth={7} />
    <rect x={420} y={-260} width={50} height={260} rx={12} fill="#8a5a3c" strokeWidth={7} />
    <rect x={-430} y={-200} width={860} height={90} rx={16} fill={WHITE} strokeWidth={7} />
    <rect x={-430} y={-120} width={860} height={50} rx={10} fill="#b06a3b" strokeWidth={7} />
    <rect x={-410} y={-270} width={170} height={80} rx={36} fill="#fff6e0" strokeWidth={7} />
    <path d="M -210 -200 Q -100 -240 0 -205 Q 200 -235 430 -205 L 430 -110 L -210 -110 Z" fill="#7b9cff" strokeWidth={7} />
    <path d="M -160 -170 Q 100 -200 400 -170" stroke="#5c7de6" strokeWidth={6} />
  </g>
);

// Sofa; seat top at y - 170
export const Sofa: React.FC<{ readonly x: number; readonly y?: number; readonly w?: number; readonly color?: string }> = ({ x, y = 950, w = 620, color = "#e8590c" }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-w / 2 + 30} y={-330} width={w - 60} height={190} rx={40} fill={color} strokeWidth={7} />
    <rect x={-w / 2 + 50} y={-190} width={w - 100} height={80} rx={22} fill={color} strokeWidth={7} />
    <rect x={-w / 2} y={-240} width={80} height={200} rx={34} fill={color} strokeWidth={7} />
    <rect x={w / 2 - 80} y={-240} width={80} height={200} rx={34} fill={color} strokeWidth={7} />
    <path d={`M ${-w / 2 + 40} -40 L ${-w / 2 + 40} 0 M ${w / 2 - 40} -40 L ${w / 2 - 40} 0`} strokeWidth={12} />
    <path d={`M 0 -190 L 0 -112`} strokeWidth={4} />
  </g>
);

// Wall socket with a plug; `unplug` 0 → 1 pulls the plug out (the cable runs left to `cableTo`)
export const Socket: React.FC<{ readonly x: number; readonly y: number; readonly unplug: number; readonly cableTo: [number, number] }> = ({ x, y, unplug, cableTo }) => {
  const px = x - 70 - unplug * 110;
  const py = y + unplug * 30;
  return (
    <g>
      <path d={`M ${cableTo[0]} ${cableTo[1]} Q ${(cableTo[0] + px) / 2} ${Math.max(cableTo[1], py) + 120} ${px - 40} ${py}`} stroke="#3a3a44" strokeWidth={12} />
      <rect x={x - 45} y={y - 60} width={90} height={120} rx={14} fill={WHITE} strokeWidth={6} />
      <circle cx={x - 15} cy={y} r={7} fill={INK} />
      <circle cx={x + 15} cy={y} r={7} fill={INK} />
      <g transform={`translate(${px} ${py}) rotate(${unplug * -20})`}>
        <rect x={-40} y={-30} width={70} height={60} rx={12} fill="#3a3a44" />
        <path d="M 30 -12 L 52 -12 M 30 12 L 52 12" strokeWidth={8} stroke="#9aa7b5" />
      </g>
      {unplug > 0.1 && unplug < 0.9 && [0, 1, 2].map((i) => <path key={i} d={`M ${x - 40} ${y - 20 + i * 20} l -24 ${-10 + i * 10}`} stroke={GOLD} strokeWidth={6} />)}
    </g>
  );
};

// Chest of drawers; `open` slides the top drawer out
export const Drawers: React.FC<{ readonly x: number; readonly y?: number; readonly open: number; readonly children?: React.ReactNode }> = ({ x, y = 950, open, children }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-110} y={-330} width={220} height={330} rx={10} fill="#b06a3b" strokeWidth={7} />
    {[1, 2].map((i) => (
      <g key={i}>
        <rect x={-90} y={-310 + i * 100} width={180} height={84} rx={8} fill="#c98a4b" strokeWidth={5} />
        <circle cx={0} cy={-268 + i * 100} r={9} fill={INK} />
      </g>
    ))}
    <g transform={`translate(${-open * 90} 0)`}>
      {children}
      <rect x={-90} y={-310} width={180} height={84} rx={8} fill="#c98a4b" strokeWidth={5} />
      <circle cx={0} cy={-268} r={9} fill={INK} />
    </g>
  </g>
);

export const Remote: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-16} y={-80} width={32} height={90} rx={10} fill="#3a3a44" />
    <circle cx={0} cy={-62} r={6} fill={RED} stroke="none" />
    {[-40, -24, -8].map((by) => (
      <rect key={by} x={-8} y={by} width={16} height={8} rx={3} fill="#9aa7b5" stroke="none" />
    ))}
  </g>
);

// Skateboard (wheels at y)
export const Skateboard: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -90 -24 L 90 -24 Q 110 -24 112 -40 M -90 -24 Q -110 -24 -112 -40" strokeWidth={10} stroke="#7b4bd6" />
    <rect x={-92} y={-30} width={184} height={14} rx={7} fill="#9b6bff" strokeWidth={4} />
    <circle cx={-56} cy={-8} r={12} fill={GOLD} strokeWidth={4} />
    <circle cx={56} cy={-8} r={12} fill={GOLD} strokeWidth={4} />
  </g>
);

// Website tile icons for the "distracting sites"
export const SiteTile: React.FC<{ readonly x: number; readonly y: number; readonly kind: number; readonly s?: number }> = ({ x, y, kind, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <rect x={-80} y={-80} width={160} height={160} rx={30} fill={["#e8372c", "#ff4d8d", "#7b4bd6", "#ff8a3d"][kind]} strokeWidth={6} />
    {kind === 0 && <path d="M -26 -36 L 40 0 L -26 36 Z" fill={WHITE} strokeWidth={4} />}
    {kind === 1 && <path d="M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z" transform="scale(2.2) translate(0 4)" fill={WHITE} strokeWidth={2} />}
    {kind === 2 && (
      <g>
        <rect x={-50} y={-24} width={100} height={52} rx={24} fill={WHITE} strokeWidth={4} />
        <path d="M -28 2 L -12 2 M -20 -6 L -20 10" strokeWidth={5} />
        <circle cx={22} cy={2} r={6} fill={INK} />
      </g>
    )}
    {kind === 3 && (
      <g>
        <circle cx={0} cy={6} r={36} fill={WHITE} strokeWidth={4} />
        <path d="M -32 -14 L -26 -46 L -8 -28 M 32 -14 L 26 -46 L 8 -28" fill={WHITE} strokeWidth={4} />
        <circle cx={-12} cy={2} r={5} fill={INK} />
        <circle cx={12} cy={2} r={5} fill={INK} />
      </g>
    )}
  </g>
);

// A brick wall that builds up row by row (`rows` 0 → n), inside a w×h box centred on (x, y)
export const BrickWall: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number; readonly progress: number }> = ({ x, y, w, h, progress }) => {
  const rowsN = 6;
  const bh = h / rowsN;
  const bw = w / 6;
  const shown = progress * rowsN;
  return (
    <g>
      {new Array(rowsN).fill(true).map((_, r) => {
        const k = Math.max(0, Math.min(1, shown - r));
        if (k <= 0) {
          return null;
        }
        const ry = y + h / 2 - (r + 1) * bh;
        return (
          <g key={r} transform={`translate(0 ${-(1 - k) * 120})`} opacity={k}>
            {new Array(7).fill(true).map((__, c) => {
              const bx = x - w / 2 + c * bw - (r % 2 ? bw / 2 : 0);
              const x0 = Math.max(x - w / 2, bx);
              const x1 = Math.min(x + w / 2, bx + bw);
              return x1 - x0 < 4 ? null : <rect key={c} x={x0} y={ry} width={x1 - x0} height={bh} fill="#c8553d" strokeWidth={4} />;
            })}
          </g>
        );
      })}
    </g>
  );
};

// A stern babysitter face for the monitor (drawn in monitor-local coordinates)
export const SitterFace: React.FC<{ readonly now: number; readonly talk: boolean }> = ({ now, talk }) => (
  <g>
    <rect x={-380} y={-245} width={760} height={440} rx={16} fill="#ffe8d6" stroke="none" />
    {[-1, 1].map((sd) => (
      <g key={sd}>
        <circle cx={sd * 130} cy={-40} r={78} fill={WHITE} strokeWidth={10} />
        <circle cx={sd * 130} cy={-34} r={22} fill={INK} />
        <path d={`M ${sd * 210} -150 L ${sd * 60} -126`} strokeWidth={16} />
      </g>
    ))}
    <path d="M -52 -40 L 52 -40" strokeWidth={10} />
    {talk ? <ellipse cx={0} cy={110} rx={60} ry={14 + Math.abs(Math.sin(now * 14)) * 22} fill={INK} /> : <path d="M -60 110 L 60 110" strokeWidth={12} />}
  </g>
);

// "NO NO" wagging finger
export const WagFinger: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly now: number }> = ({ x, y, s = 1, now }) => (
  <g transform={`${at(x, y, s)} rotate(${Math.sin(now * 12) * 18})`}>
    <path d="M 0 0 L 0 -150" strokeWidth={10} />
    <rect x={-30} y={-200} width={60} height={70} rx={24} fill="#ffe8d6" strokeWidth={6} />
    <rect x={-10} y={-280} width={22} height={90} rx={11} fill="#ffe8d6" strokeWidth={6} />
  </g>
);

// Round eye icon ("visual cues")
export const EyeIcon: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly look?: number }> = ({ x, y, s = 1, look = 0 }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d="M -120 0 Q 0 -110 120 0 Q 0 110 -120 0 Z" fill={WHITE} strokeWidth={8} />
      <circle cx={look * 30} cy={0} r={44} fill={BLUE} strokeWidth={6} />
      <circle cx={look * 30} cy={0} r={20} fill={INK} />
      <circle cx={look * 30 + 14} cy={-14} r={8} fill={WHITE} stroke="none" />
    </g>
  );

// Big text counter chip ("+20 s")
export const Chip: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly s: number; readonly color?: string }> = ({ x, y, text, s, color = RED }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-text.length * 22 - 30} y={-50} width={text.length * 44 + 60} height={100} rx={50} fill={color} strokeWidth={7} />
      <text x={0} y={6} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={64} fill={WHITE} stroke={INK} strokeWidth={7} paintOrder="stroke">
        {text}
      </text>
    </g>
  );

// Road sign on a post (sign centre at y - 300)
export const PostSign: React.FC<{ readonly x: number; readonly y: number; readonly text: string; readonly color: string; readonly s?: number; readonly post?: boolean }> = ({
  x,
  y,
  text,
  color,
  s = 1,
  post = true,
}) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      {post && <path d="M 0 0 L 0 -250" strokeWidth={12} stroke="#8a8f98" />}
      <rect x={-text.length * 18 - 40} y={-350} width={text.length * 36 + 80} height={100} rx={14} fill={color} strokeWidth={7} />
      <Title x={0} y={-298} text={text} size={56} color={WHITE} />
    </g>
  );
