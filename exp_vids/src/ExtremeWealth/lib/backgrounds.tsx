import React from "react";
import { random } from "remotion";
import { Cloud, Sparkle } from "./draw";
import { FLOOR_Y, H, HAND_FONT, INK, W, WHITE } from "./theme";

const PAD = 80; // backgrounds extend past the frame so camera shakes never show edges

export const Gradient: React.FC<{
  readonly id: string;
  readonly top: string;
  readonly bottom: string;
}> = ({ id, top, bottom }) => (
  <>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} fill={`url(#${id})`} stroke="none" />
  </>
);

export const Floor: React.FC<{
  readonly color: string;
  readonly y?: number;
  readonly stripe?: string;
}> = ({ color, y = FLOOR_Y, stripe }) => (
  <g>
    <rect x={-PAD} y={y} width={W + PAD * 2} height={H - y + PAD} fill={color} stroke="none" />
    {stripe && <rect x={-PAD} y={y + 34} width={W + PAD * 2} height={10} fill={stripe} stroke="none" />}
    <path d={`M ${-PAD} ${y} L ${W + PAD} ${y}`} strokeWidth={6} />
  </g>
);

// Faint scattered doodles ($, ?, stars, squiggles) drifting slowly
export const DoodleField: React.FC<{
  readonly now: number;
  readonly color: string;
  readonly symbols?: readonly string[];
  readonly count?: number;
  readonly opacity?: number;
  readonly seed?: string;
}> = ({ now, color, symbols = ["?", "$", "★", "~"], count = 22, opacity = 0.16, seed = "d" }) => (
  <g opacity={opacity}>
    {new Array(count).fill(true).map((_, i) => {
      const x = random(`${seed}x${i}`) * (W + 200) - 100;
      const y = random(`${seed}y${i}`) * (FLOOR_Y - 60) + 20;
      const drift = Math.sin(now * 0.6 + i) * 12;
      return (
        <text
          key={i}
          x={x}
          y={y + drift}
          fontFamily={HAND_FONT}
          fontSize={40 + random(`${seed}s${i}`) * 50}
          fill={color}
          stroke="none"
          transform={`rotate(${(random(`${seed}r${i}`) - 0.5) * 40} ${x} ${y})`}
        >
          {symbols[i % symbols.length]}
        </text>
      );
    })}
  </g>
);

// Rotating comic-style sunburst, for big "impact" moments
export const Sunburst: React.FC<{
  readonly now: number;
  readonly c1: string;
  readonly c2: string;
  readonly cx?: number;
  readonly cy?: number;
  readonly speed?: number;
}> = ({ now, c1, c2, cx = W / 2, cy = H / 2, speed = 8 }) => {
  const rays = 18;
  const R = 2400;
  return (
    <g>
      <rect x={-PAD} y={-PAD} width={W + PAD * 2} height={H + PAD * 2} fill={c1} stroke="none" />
      <g transform={`rotate(${now * speed} ${cx} ${cy})`}>
        {new Array(rays).fill(true).map((_, i) => {
          const a1 = (i / rays) * Math.PI * 2;
          const a2 = a1 + Math.PI / rays;
          return (
            <path
              key={i}
              d={`M ${cx} ${cy} L ${cx + Math.cos(a1) * R} ${cy + Math.sin(a1) * R} L ${cx + Math.cos(a2) * R} ${cy + Math.sin(a2) * R} Z`}
              fill={c2}
              stroke="none"
            />
          );
        })}
      </g>
    </g>
  );
};

// Warm orange/coral city street (Hook)
export const CityStreet: React.FC<{ readonly now: number }> = ({ now }) => {
  const far = [
    [60, 380, 170],
    [250, 300, 140],
    [420, 420, 190],
    [640, 330, 150],
    [820, 260, 170],
    [1020, 400, 160],
    [1210, 310, 190],
    [1430, 360, 150],
    [1610, 280, 180],
    [1800, 390, 160],
  ];
  const near = [
    [-40, 520, 260, "#f7875f"],
    [260, 600, 220, "#f36f55"],
    [1380, 560, 240, "#f36f55"],
    [1660, 500, 300, "#f7875f"],
  ] as const;
  return (
    <g>
      <Gradient id="city-sky" top="#ffd27a" bottom="#ff8c69" />
      <circle cx={1500} cy={250} r={130} fill="#fff1b8" stroke="none" opacity={0.9} />
      <Cloud x={420 + ((now * 12) % 300)} y={170} scale={0.45} fill="#ffe7c9" stroke="none" />
      <Cloud x={1120 - ((now * 8) % 260)} y={120} scale={0.35} fill="#ffe7c9" stroke="none" />
      {far.map(([x, h, w]) => (
        <rect key={x} x={x} y={FLOOR_Y - h} width={w} height={h} fill="#ffb088" stroke="none" />
      ))}
      {near.map(([x, h, w, c]) => (
        <g key={x}>
          <rect x={x} y={FLOOR_Y - h} width={w} height={h} fill={c} strokeWidth={5} />
          {new Array(Math.floor((h - 60) / 90)).fill(true).map((_, row) =>
            [0, 1].map((col) => (
              <rect
                key={`${row}-${col}`}
                x={x + 40 + col * (w / 2 - 20)}
                y={FLOOR_Y - h + 50 + row * 90}
                width={w / 2 - 70}
                height={50}
                rx={6}
                fill={(row + col + x) % 3 === 0 ? "#ffe9a8" : "#ffd0b0"}
                strokeWidth={4}
              />
            )),
          )}
        </g>
      ))}
      {/* Street lamps */}
      {[620, 1300].map((x) => (
        <g key={x}>
          <path d={`M ${x} ${FLOOR_Y} L ${x} ${FLOOR_Y - 330} Q ${x} ${FLOOR_Y - 370} ${x + 40} ${FLOOR_Y - 370}`} strokeWidth={8} />
          <ellipse cx={x + 52} cy={FLOOR_Y - 362} rx={22} ry={12} fill="#fff1b8" />
        </g>
      ))}
      <Floor color="#e7c3a1" stripe="#d6a987" />
    </g>
  );
};

// Gold "being rich" room with rotating rays and sparkles
export const GoldRoom: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Sunburst now={now} c1="#ffcf3f" c2="#ffe07a" cy={420} speed={6} />
    {new Array(14).fill(true).map((_, i) => (
      <Sparkle
        key={i}
        x={random(`gx${i}`) * W}
        y={random(`gy${i}`) * (FLOOR_Y - 100)}
        size={14 + random(`gs${i}`) * 18}
        now={now}
        phase={i * 1.7}
      />
    ))}
    <Floor color="#b0413e" stripe="#8e2f2d" />
  </g>
);

// Bright sky-blue suburb with hills (Intro)
export const Suburb: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="suburb-sky" top="#7cc8ff" bottom="#dff3ff" />
    <circle cx={260} cy={200} r={100} fill="#fff4b0" stroke="none" />
    <Cloud x={700 + ((now * 14) % 400)} y={180} scale={0.5} stroke="none" />
    <Cloud x={1500 - ((now * 10) % 300)} y={130} scale={0.4} stroke="none" />
    <path d={`M -80 ${FLOOR_Y - 120} Q 400 ${FLOOR_Y - 330} 900 ${FLOOR_Y - 140} T 2000 ${FLOOR_Y - 180} L 2000 ${FLOOR_Y} L -80 ${FLOOR_Y} Z`} fill="#a5e08f" stroke="none" />
    <path d={`M -80 ${FLOOR_Y - 60} Q 600 ${FLOOR_Y - 200} 1200 ${FLOOR_Y - 70} T 2000 ${FLOOR_Y - 90} L 2000 ${FLOOR_Y} L -80 ${FLOOR_Y} Z`} fill="#86cf73" stroke="none" />
    {[180, 1560].map((x) => (
      <g key={x}>
        <path d={`M ${x} ${FLOOR_Y} L ${x} ${FLOOR_Y - 150}`} strokeWidth={14} stroke="#8a5a3c" />
        <circle cx={x} cy={FLOOR_Y - 210} r={85} fill="#4fb35a" />
      </g>
    ))}
    <Floor color="#7cc36a" stripe="#6bb35a" />
  </g>
);

// Dark navy tech grid (operating-system moments)
export const TechGrid: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <Gradient id="tech-bg" top="#1d2b64" bottom="#0c1433" />
    <g stroke="#2f4fa8" strokeWidth={2} opacity={0.6}>
      {new Array(21).fill(true).map((_, i) => (
        <path key={`v${i}`} d={`M ${i * 96} 0 L ${i * 96} ${H}`} />
      ))}
      {new Array(12).fill(true).map((_, i) => (
        <path key={`h${i}`} d={`M 0 ${((i * 96 + now * 40) % (H + 96)) - 48} L ${W} ${((i * 96 + now * 40) % (H + 96)) - 48}`} />
      ))}
    </g>
    {new Array(16).fill(true).map((_, i) => (
      <circle
        key={i}
        cx={random(`tx${i}`) * W}
        cy={random(`ty${i}`) * H}
        r={4 + random(`tr${i}`) * 5}
        fill="#6fd3ff"
        stroke="none"
        opacity={0.35 + 0.35 * Math.sin(now * 3 + i)}
      />
    ))}
    <ellipse cx={W / 2} cy={FLOOR_Y + 20} rx={800} ry={90} fill="#2a4aa0" stroke="none" opacity={0.6} />
  </g>
);

// Mint classroom with a chalkboard (Ground Rule)
export const Classroom: React.FC<{ readonly children?: React.ReactNode }> = ({ children }) => (
  <g>
    <Gradient id="class-wall" top="#c9f2e3" bottom="#a9e3cf" />
    <rect x={260} y={90} width={1400} height={640} rx={16} fill="#b9814e" strokeWidth={7} />
    <rect x={295} y={125} width={1330} height={570} rx={8} fill="#2f5d50" strokeWidth={5} />
    <rect x={380} y={695} width={1160} height={26} rx={6} fill="#a06d3f" strokeWidth={5} />
    <g stroke={WHITE}>{children}</g>
    <Floor color="#d9a066" stripe="#c68a52" />
  </g>
);

// Deep purple "inside the brain" lab with pulsing neurons
export const BrainLab: React.FC<{ readonly now: number }> = ({ now }) => {
  const nodes = new Array(14).fill(true).map((_, i) => [random(`bx${i}`) * W, random(`by${i}`) * (FLOOR_Y - 80)] as const);
  return (
    <g>
      <Gradient id="brainlab-bg" top="#4a2f8a" bottom="#1f1646" />
      <g stroke="#9c7cff" strokeWidth={3} opacity={0.4}>
        {nodes.map(([x, y], i) => {
          const [x2, y2] = nodes[(i + 3) % nodes.length];
          return <path key={i} d={`M ${x} ${y} Q ${(x + x2) / 2} ${(y + y2) / 2 - 80} ${x2} ${y2}`} />;
        })}
      </g>
      {nodes.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={9} fill="#d9c9ff" stroke="none" opacity={0.4 + 0.5 * Math.max(0, Math.sin(now * 4 + i * 1.3))} />
      ))}
      <ellipse cx={W / 2} cy={FLOOR_Y + 30} rx={760} ry={100} fill="#7b5cd6" stroke="none" opacity={0.55} />
    </g>
  );
};

// Red theatre curtains with a spotlight ("that sounds dramatic")
export const Theatre: React.FC<{ readonly now: number; readonly open?: number }> = ({ now, open = 1 }) => {
  const gap = 420 * open;
  const fold = (x: number) => Math.sin(now * 1.5 + x) * 6;
  return (
    <g>
      <Gradient id="theatre-bg" top="#3b1020" bottom="#1c0710" />
      <ellipse cx={W / 2} cy={FLOOR_Y + 10} rx={520} ry={70} fill="#fff1c1" stroke="none" opacity={0.35} />
      <path d={`M ${W / 2 - 330} -40 L ${W / 2 - 520} ${FLOOR_Y} L ${W / 2 + 520} ${FLOOR_Y} L ${W / 2 + 330} -40 Z`} fill="#fff1c1" stroke="none" opacity={0.12} />
      {[-1, 1].map((side) => {
        const edge = W / 2 + side * (80 + gap);
        const outer = side === -1 ? -PAD : W + PAD;
        return (
          <g key={side}>
            <path
              d={`M ${outer} -40 L ${edge} -40 Q ${edge + side * 40 + fold(side)} ${H / 2} ${edge - side * 30} ${FLOOR_Y} L ${outer} ${FLOOR_Y} Z`}
              fill="#c62839"
              strokeWidth={6}
            />
            {[0.25, 0.5, 0.75].map((f) => {
              const fx = outer + (edge - outer) * f;
              return <path key={f} d={`M ${fx} -40 Q ${fx + 20 + fold(f)} ${H / 2} ${fx - 10} ${FLOOR_Y}`} stroke="#8e1826" strokeWidth={6} />;
            })}
          </g>
        );
      })}
      <path d={`M -80 -40 L ${W + 80} -40 L ${W + 80} 70 Q ${W / 2} 150 -80 70 Z`} fill="#a51f30" strokeWidth={6} />
      <Floor color="#5a2a1a" stripe="#48210f" />
    </g>
  );
};

// Spotlight disc on the floor, handy on dark backgrounds
export const Spot: React.FC<{ readonly x: number; readonly w?: number; readonly color?: string }> = ({ x, w = 260, color = "#ffffff" }) => (
  <ellipse cx={x} cy={FLOOR_Y + 8} rx={w} ry={w * 0.16} fill={color} stroke="none" opacity={0.25} />
);

export const INK_ON_DARK = INK;
