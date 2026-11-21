// Props for Part 3 (Trick #2: Temptation Bundling)
import React from "react";
import { HandText, Title } from "../../ExtremeWealth/lib/draw";
import { GOLD, INK, RED, TITLE_FONT, WHITE, popAt } from "../../ExtremeWealth/lib/theme";
import { Molecule } from "../../WhenYouDie/lib/props4";
import { Glow } from "../../WhenYouDie/lib/spirit";

const at = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s})`;
export const HEART = "M 0 12 C -34 -10 -20 -36 0 -20 C 20 -36 34 -10 0 12 Z";

// Gradient wash for sets bigger than one frame (x0..x1, y0..y1 in set coordinates)
export const WideWash: React.FC<{ readonly id: string; readonly x0: number; readonly y0: number; readonly x1: number; readonly y1: number; readonly top: string; readonly bottom: string }> = ({
  id,
  x0,
  y0,
  x1,
  y1,
  top,
  bottom,
}) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={x0 - 80} y={y0 - 80} width={x1 - x0 + 160} height={y1 - y0 + 160} fill={`url(#${id})`} stroke="none" />
  </>
);

// Little laptop held in a hand, screen facing the viewer
export const Laptop: React.FC<{ readonly s?: number; readonly text?: string; readonly color?: string }> = ({ s = 1, text = "", color = "#173b2a" }) => (
  <g transform={`scale(${s})`}>
    <rect x={-70} y={-100} width={140} height={90} rx={8} fill="#cfd6df" strokeWidth={5} />
    <rect x={-60} y={-92} width={120} height={72} rx={4} fill={color} strokeWidth={3} />
    {text && (
      <text x={0} y={-48} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={28} fill="#5dff9a" stroke="none">
        {text}
      </text>
    )}
    <path d="M -86 0 L 86 0 L 70 -10 L -70 -10 Z" fill="#9aa7b5" strokeWidth={5} />
  </g>
);

// Frilly baby bonnet sitting on the Brain mascot (pass the Brain's x, y and scale)
export const BrainBonnet: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly pop?: number }> = ({ x, y, s, pop = 1 }) =>
  pop < 0.01 ? null : (
    <g transform={`${at(x, y - 300 * s, s)} scale(${pop})`}>
      <path d="M -150 30 Q -160 -90 0 -95 Q 160 -90 150 30 Q 0 -10 -150 30 Z" fill="#bfe3ff" strokeWidth={6} />
      {[-120, -80, -40, 0, 40, 80, 120].map((fx) => (
        <circle key={fx} cx={fx} cy={14 - Math.abs(fx) * 0.12} r={16} fill={WHITE} strokeWidth={4} />
      ))}
      <path d="M -150 30 Q -170 90 -130 110 M 150 30 Q 170 90 130 110" stroke="#ff8fb1" strokeWidth={8} />
      <path d="M -130 110 l -24 26 M -130 110 l 20 30 M 130 110 l 24 26 M 130 110 l -20 30" stroke="#ff8fb1" strokeWidth={7} />
    </g>
  );

// A glowing dopamine molecule
export const DopamineOrb: React.FC<{ readonly id: string; readonly x: number; readonly y: number; readonly s?: number; readonly now: number; readonly glow?: number }> = ({
  id,
  x,
  y,
  s = 1,
  now,
  glow = 1,
}) =>
  s < 0.01 ? null : (
    <g>
      <Glow id={id} x={x} y={y} r={230 * s} color="#fff1a8" opacity={0.85 * glow} />
      <Molecule x={x - 50 * s} y={y} s={s} spin={Math.sin(now * 2) * 12} />
    </g>
  );

// Bird cage with something inside (`children` drawn at the cage centre); `open` swings the door
export const Cage: React.FC<{ readonly s?: number; readonly open?: number; readonly children?: React.ReactNode }> = ({ s = 1, open = 0, children }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -250 L 0 -225" strokeWidth={6} />
    <circle cx={0} cy={-262} r={12} strokeWidth={6} />
    <g transform="translate(0 -110)">{children}</g>
    <path d="M -100 0 L -100 -140 Q -100 -225 0 -225 Q 100 -225 100 -140 L 100 0" strokeWidth={7} />
    {[-66, -33, 0, 33, 66].map((bx) => (
      <path key={bx} d={`M ${bx} 0 L ${bx} ${-140 - Math.sqrt(Math.max(0, 1 - (bx / 100) ** 2)) * 80}`} strokeWidth={5} />
    ))}
    <rect x={-112} y={-10} width={224} height={22} rx={6} fill={GOLD} strokeWidth={5} />
    {/* door on the front, swings open to the right */}
    <g transform={`translate(40 0) scale(${1 - open * 0.9} 1) translate(-40 0)`}>
      <rect x={-40} y={-130} width={80} height={120} rx={8} stroke={GOLD} strokeWidth={6} />
    </g>
  </g>
);

// A card for "the task" — grey and gloomy, or flipped into a golden ticket
export const TaskCard: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly flip?: number; readonly now: number }> = ({ x, y, s = 1, flip = 0, now }) => {
  const golden = flip > 0.5;
  const sx = Math.abs(Math.cos(flip * Math.PI));
  return s < 0.01 ? null : (
    <g transform={`${at(x, y, s)} scale(${Math.max(0.02, sx)} 1)`}>
      {golden ? (
        <g transform="rotate(-4)">
          <path d="M -230 -110 L 230 -110 L 230 -30 Q 200 0 230 30 L 230 110 L -230 110 L -230 30 Q -200 0 -230 -30 Z" fill="#ffd84d" strokeWidth={8} />
          <path d="M -200 -84 L 200 -84 L 200 84 L -200 84 Z" stroke="#c99400" strokeWidth={4} strokeDasharray="14 10" />
          <text x={0} y={-36} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={44} fill={RED} stroke="none">
            ADMIT ONE
          </text>
          <text x={0} y={36} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={56} fill={INK} stroke="none">
            PLEASURE
          </text>
          {[0, 1, 2, 3].map((i) => {
            const a = now * 1.5 + i * 1.6;
            const r = 0.6 + 0.4 * Math.sin(now * 6 + i);
            return <path key={i} d={`M ${Math.cos(a) * 270} ${Math.sin(a) * 150 - 24 * r} l 0 ${48 * r} M ${Math.cos(a) * 270 - 24 * r} ${Math.sin(a) * 150} l ${48 * r} 0`} stroke={GOLD} strokeWidth={7} />;
          })}
        </g>
      ) : (
        <g transform="rotate(3)">
          <rect x={-200} y={-130} width={400} height={260} rx={14} fill="#d9dde3" strokeWidth={8} />
          <text x={0} y={-70} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={58} fill="#5b6472" stroke="none">
            TASK
          </text>
          {[-10, 30, 70].map((ly) => (
            <path key={ly} d={`M -140 ${ly} L 140 ${ly}`} stroke="#9aa3ad" strokeWidth={6} />
          ))}
        </g>
      )}
    </g>
  );
};

// Whiteboard on legs
export const Whiteboard: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly h: number }> = ({ x, y, w, h }) => (
  <g>
    <path d={`M ${x - w / 2 + 60} ${y + h / 2} L ${x - w / 2 + 30} 950 M ${x + w / 2 - 60} ${y + h / 2} L ${x + w / 2 - 30} 950`} strokeWidth={12} stroke="#5b6472" />
    <rect x={x - w / 2 - 14} y={y - h / 2 - 14} width={w + 28} height={h + 28} rx={14} fill="#c9ced6" strokeWidth={7} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={6} fill={WHITE} strokeWidth={5} />
    <rect x={x - 160} y={y + h / 2 + 10} width={320} height={16} rx={6} fill="#9aa3ad" strokeWidth={4} />
    <rect x={x + 60} y={y + h / 2 + 2} width={60} height={12} rx={4} fill={RED} strokeWidth={3} />
  </g>
);

// A row of chain links from x1 to x2 at height y; `progress` grows it from the left
export const Chain: React.FC<{ readonly x1: number; readonly x2: number; readonly y: number; readonly progress: number; readonly color?: string }> = ({ x1, x2, y, progress, color = "#8a8f98" }) => {
  const n = Math.max(2, Math.round((x2 - x1) / 44));
  const shown = Math.floor(n * progress + 0.001);
  return (
    <g>
      {new Array(shown).fill(true).map((_, i) => {
        const cx = x1 + ((i + 0.5) * (x2 - x1)) / n;
        return i % 2 === 0 ? (
          <ellipse key={i} cx={cx} cy={y} rx={30} ry={17} stroke={color} strokeWidth={10} />
        ) : (
          <ellipse key={i} cx={cx} cy={y} rx={30} ry={7} stroke={color} strokeWidth={10} />
        );
      })}
    </g>
  );
};

export const Padlock: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly open?: number; readonly color?: string }> = ({ x, y, s = 1, open = 0, color = GOLD }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <path d={`M -40 ${-20 - open * 40} L -40 ${-70 - open * 40} Q -40 ${-120 - open * 40} 0 ${-120 - open * 40} Q 40 ${-120 - open * 40} 40 ${-70 - open * 40} L 40 -20`} strokeWidth={16} stroke="#8a8f98" />
      <rect x={-65} y={-30} width={130} height={110} rx={16} fill={color} strokeWidth={7} />
      <circle cx={0} cy={15} r={14} fill={INK} stroke="none" />
      <path d="M 0 20 L 0 50" strokeWidth={10} />
    </g>
  );

// Two pills ("A" + "B") that pop on their own words, e.g. PODCAST + LAUNDRY
export const PairBanner: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly now: number;
  readonly left: string;
  readonly right: string;
  readonly atL: number;
  readonly atR: number;
  readonly join?: string;
  readonly colorL?: string;
  readonly colorR?: string;
}> = ({ x, y, now, left, right, atL, atR, join = "+", colorL = "#ff6fae", colorR = "#4aa3ff" }) => {
  const size = 50;
  const wl = left.length * size * 0.62 + 60;
  const wr = right.length * size * 0.62 + 60;
  const gap = join.length > 1 ? 170 : 120;
  const total = wl + gap + wr;
  const lx = x - total / 2 + wl / 2;
  const rx = x + total / 2 - wr / 2;
  const pill = (cx: number, w: number, text: string, color: string, sc: number) =>
    sc < 0.01 ? null : (
      <g transform={`translate(${cx} ${y}) scale(${sc})`}>
        <rect x={-w / 2 + 6} y={-size * 0.8 + 6} width={w} height={size * 1.6} rx={size * 0.8} fill={INK} stroke="none" />
        <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={size * 0.8} fill={color} strokeWidth={6} />
        <text x={0} y={4} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={size} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
          {text}
        </text>
      </g>
    );
  return (
    <g>
      {pill(lx, wl, left, colorL, popAt(now, atL))}
      {join.length > 1 ? (
        <HandText x={x - total / 2 + wl + gap / 2} y={y + 4} text={join} size={58} scale={popAt(now, atR - 0.15)} color={INK} />
      ) : (
        <Title x={x - total / 2 + wl + gap / 2} y={y + 4} text={join} size={96} color={GOLD} scale={popAt(now, atR - 0.15)} />
      )}
      {pill(rx, wr, right, colorR, popAt(now, atR))}
    </g>
  );
};

// Front-loading washing machine; `spin` turns the drum
export const WashingMachine: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number; readonly spin: number }> = ({ x, y = 950, s = 1, spin }) => (
  <g transform={at(x, y, s)}>
    <rect x={-170} y={-380} width={340} height={380} rx={20} fill={WHITE} strokeWidth={8} />
    <path d="M -170 -310 L 170 -310" strokeWidth={6} />
    <circle cx={110} cy={-345} r={16} fill="#4aa3ff" strokeWidth={5} />
    <rect x={-140} y={-358} width={120} height={26} rx={6} fill="#cfefff" strokeWidth={4} />
    <circle cx={0} cy={-160} r={115} fill="#dfe6ee" strokeWidth={8} />
    <circle cx={0} cy={-160} r={88} fill="#9ed8ff" strokeWidth={6} />
    <g transform={`translate(0 -160) rotate(${spin})`}>
      {[0, 1, 2].map((i) => {
        const a = (i / 3) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 45} cy={Math.sin(a) * 45} r={24} fill={["#ff8fb1", GOLD, "#7bd389"][i]} strokeWidth={4} />;
      })}
    </g>
  </g>
);

// Laundry basket with a few clothes poking out
export const Basket: React.FC<{ readonly x: number; readonly y?: number; readonly s?: number }> = ({ x, y = 950, s = 1 }) => (
  <g transform={at(x, y, s)}>
    <path d="M -90 -150 Q -40 -200 0 -160 Q 50 -210 100 -150" fill="#ff8fb1" strokeWidth={6} />
    <path d="M -40 -160 Q 10 -220 60 -150" fill="#7bd389" strokeWidth={6} />
    <path d="M -130 -150 L 130 -150 L 105 0 L -105 0 Z" fill="#e8c27a" strokeWidth={7} />
    {[-80, -40, 0, 40, 80].map((bx) => (
      <path key={bx} d={`M ${bx} -130 L ${bx * 0.85} -20`} strokeWidth={5} stroke="#b08a45" />
    ))}
  </g>
);

// Headphones over a Figure's head (figure-local coordinates; pass the Figure's x, y, scale and body bob)
export const Headphones: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly bob?: number; readonly pop?: number; readonly color?: string }> = ({
  x,
  y,
  s,
  bob = 0,
  pop = 1,
  color = RED,
}) =>
  pop < 0.01 ? null : (
    <g transform={`${at(x, y, s)} translate(0 ${bob - 270}) scale(${pop}) translate(0 270)`}>
      <path d="M -56 -262 Q -62 -346 0 -350 Q 62 -346 56 -262" strokeWidth={12} stroke={INK} />
      <rect x={-72} y={-292} width={30} height={56} rx={12} fill={color} strokeWidth={5} />
      <rect x={42} y={-292} width={30} height={56} rx={12} fill={color} strokeWidth={5} />
    </g>
  );

// Hand-held shirt being folded (an item for a Figure's hand)
export const Shirt: React.FC<{ readonly s?: number; readonly color?: string }> = ({ s = 1, color = "#ff8fb1" }) => (
  <g transform={`scale(${s})`}>
    <path d="M -60 -60 L -25 -75 Q 0 -60 25 -75 L 60 -60 L 80 -20 L 50 -10 L 50 50 L -50 50 L -50 -10 L -80 -20 Z" fill={color} strokeWidth={5} />
  </g>
);

// Folded laundry stack on the floor
export const FoldedPile: React.FC<{ readonly x: number; readonly y?: number; readonly n: number }> = ({ x, y = 950, n }) => (
  <g>
    {new Array(n).fill(true).map((_, i) => (
      <rect key={i} x={x - 70 + (i % 2) * 6} y={y - 30 - i * 30} width={140} height={30} rx={8} fill={["#ff8fb1", "#7bd389", "#ffd43b", "#9ad0ff", "#c48bff"][i % 5]} strokeWidth={5} />
    ))}
  </g>
);

// A clipboard list; each item pops at its own time
export const ListBoard: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly now: number;
  readonly title: string;
  readonly color: string;
  readonly items: readonly { readonly text: string; readonly at: number }[];
  readonly s?: number;
  readonly highlight?: readonly number[];
}> = ({ x, y, now, title, color, items, s = 1, highlight = [] }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-260} y={-330} width={520} height={660} rx={24} fill="#b06a3b" strokeWidth={8} />
      <rect x={-230} y={-280} width={460} height={585} rx={8} fill={WHITE} strokeWidth={5} />
      <rect x={-90} y={-350} width={180} height={60} rx={14} fill="#9aa7b5" strokeWidth={6} />
      <rect x={-230} y={-280} width={460} height={110} rx={8} fill={color} strokeWidth={5} />
      <text x={0} y={-222} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={Math.min(46, 430 / (title.length * 0.6))} fill={WHITE} stroke={INK} strokeWidth={6} paintOrder="stroke">
        {title}
      </text>
      {items.map((it, i) => {
        const p = popAt(now, it.at);
        const iy = -100 + i * 130;
        const hl = highlight[i] ?? 0;
        return p < 0.01 ? null : (
          <g key={it.text} transform={`translate(-190 ${iy}) scale(${p})`}>
            {hl > 0 && <rect x={-20} y={-44} width={420 * hl} height={88} rx={14} fill="#ffe0ee" stroke="none" />}
            <rect x={-10} y={-22} width={44} height={44} rx={8} fill={WHITE} strokeWidth={5} />
            {hl > 0.5 && <path d="M -2 0 L 10 14 L 30 -16" stroke={RED} strokeWidth={7} />}
            <HandText x={56} y={2} text={it.text} size={50} anchor="start" />
          </g>
        );
      })}
    </g>
  );

// Little cupid wings behind a Figure (figure-local coordinates)
export const CupidWings: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly flap: number }> = ({ x, y, s, flap }) => (
  <g transform={at(x, y, s)}>
    {[-1, 1].map((side) => (
      <g key={side} transform={`translate(${side * 20} -190) rotate(${side * (-10 + flap * 18)}) scale(${side} 1)`}>
        <path d="M 0 0 Q 80 -110 150 -70 Q 130 -40 150 -20 Q 110 0 120 30 Q 60 40 0 0 Z" fill={WHITE} strokeWidth={5} />
        <path d="M 30 -10 Q 80 -50 120 -40 M 30 5 Q 80 -10 105 10" strokeWidth={3} stroke="#c9ced6" />
      </g>
    ))}
  </g>
);

// Cupid's bow (an item for a Figure's hand)
export const Bow: React.FC<{ readonly s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 -90 Q 70 0 0 90" strokeWidth={9} stroke="#b06a3b" />
    <path d="M 0 -90 L 0 90" strokeWidth={3} stroke={INK} />
    <path d="M 0 0 L 110 0 M 96 -12 L 112 0 L 96 12" strokeWidth={5} stroke={INK} />
    <path d={HEART} transform="translate(116 0) rotate(90) scale(0.7)" fill={RED} strokeWidth={3} />
  </g>
);

// A floating heart
export const Heart: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly color?: string }> = ({ x, y, s = 1, color = RED }) =>
  s < 0.01 ? null : <path d={HEART} transform={at(x, y, s)} fill={color} strokeWidth={4 / Math.max(0.3, s)} />;

// "Mind blown" burst above a head
export const Burst: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly now: number }> = ({ x, y, s, now }) => {
  if (s < 0.01) {
    return null;
  }
  const pts = new Array(24)
    .fill(true)
    .map((_, i) => {
      const r = i % 2 === 0 ? 150 + Math.sin(now * 10 + i) * 8 : 90;
      const a = (i / 24) * Math.PI * 2;
      return `${Math.cos(a) * r} ${Math.sin(a) * r * 0.8}`;
    })
    .join(" L ");
  return (
    <g transform={at(x, y, s)}>
      <path d={`M ${pts} Z`} fill="#ffe066" strokeWidth={7} />
      <path d={`M ${pts} Z`} transform="scale(0.6)" fill="#ff8a3d" strokeWidth={5} />
      <Title x={0} y={6} text="WOW" size={64} color={WHITE} />
    </g>
  );
};

// Small rounded rectangle "+1" style ping
export const Ping: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly text?: string; readonly color?: string }> = ({ x, y, s, text = "+1", color = RED }) =>
  s < 0.01 ? null : (
    <g transform={at(x, y, s)}>
      <rect x={-56} y={-36} width={112} height={72} rx={36} fill={color} strokeWidth={6} />
      <path d={HEART} transform="translate(-24 4) scale(0.8)" fill={WHITE} stroke="none" />
      <text x={16} y={4} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={38} fill={WHITE} stroke="none">
        {text}
      </text>
    </g>
  );

// Phone lying in a glass box with a padlock (unlocks when `open` → 1)
export const LockedPhone: React.FC<{ readonly x: number; readonly y: number; readonly s?: number; readonly open: number; readonly phoneOut?: number }> = ({ x, y, s = 1, open, phoneOut = 0 }) => (
  <g transform={at(x, y, s)}>
    {phoneOut < 1 && (
      <g opacity={1 - phoneOut}>
        <rect x={-34} y={-150} width={68} height={130} rx={10} fill="#2b2b2b" />
        <rect x={-26} y={-140} width={52} height={96} rx={6} fill="#ff7ab6" strokeWidth={3} />
      </g>
    )}
    <rect x={-90} y={-200} width={180} height={200} rx={10} fill="#cfefff" fillOpacity={0.35} stroke="#6fb8ff" strokeWidth={7} />
    <path d="M -60 -170 Q -50 -190 -20 -192" stroke={WHITE} strokeWidth={9} />
    <g transform={`translate(${open * 60} ${open * -40}) rotate(${open * 30})`}>
      <Padlock x={90} y={-90} s={0.55} open={open} />
    </g>
  </g>
);
