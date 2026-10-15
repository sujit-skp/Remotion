import React, { useId } from "react";
import { B, BGROUND, BSKY, BSkyName, P, blend, ink, ol } from "./theme";
import { Spark } from "./cast";

// The night world of episode 2: a cobalt-to-cyan moonlit valley with a pink-hazed moon, coral/gold/magenta
// cloud-puff trees, glowing mushrooms, a stone-and-wood windmill with a round attic window, and an arched lantern bridge.

const useUid = () => useId().replace(/:/g, "");
export const W = 1920;
export const H = 1080;

export const BSky: React.FC<{ sky: BSkyName; t: number; moonX?: number; moonY?: number; moon?: boolean; cover?: number; stars?: number }> = ({ sky, t, moonX = 1560, moonY = 210, moon = true, cover = 0, stars = 60 }) => {
  const id = useUid();
  const [a, b, c] = BSKY[sky];
  const night = sky !== "sunset";
  return (
    <g>
      <defs>
        <linearGradient id={`sk${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="0.55" stopColor={b} />
          <stop offset="1" stopColor={c} />
        </linearGradient>
        <radialGradient id={`mh${id}`}>
          <stop offset="0" stopColor="#fff8e8" stopOpacity={0.95} />
          <stop offset="0.35" stopColor={B.moonHaze} stopOpacity={0.55} />
          <stop offset="1" stopColor={B.moonHaze} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-1400} y={-400} width={W + 2800} height={H + 800} fill={`url(#sk${id})`} />
      {night &&
        Array.from({ length: stars }, (_, i) => {
          const x = ((i * 397) % 2400) - 240;
          const y = ((i * 211) % 560) + 10;
          const tw = 0.55 + 0.45 * Math.sin(t * 2.3 + i * 1.7);
          return i % 9 === 0 ? <Spark key={i} x={x} y={y} r={9} col="#fff7c8" o={tw} /> : <circle key={i} cx={x} cy={y} r={i % 4 === 0 ? 3.4 : 2.2} fill="#fff7c8" opacity={tw} />;
        })}
      {moon && night && (
        <g transform={`translate(${moonX} ${moonY})`}>
          <circle r={250} fill={`url(#mh${id})`} opacity={1 - cover * 0.7} />
          <circle r={86} fill={B.moon} {...ol(B.moon, 2.6)} />
          <circle cx={-24} cy={-16} r={15} fill="#f2e4b0" />
          <circle cx={22} cy={24} r={11} fill="#f2e4b0" />
          <circle cx={30} cy={-30} r={7} fill="#f2e4b0" />
          {/* a big fluffy cloud slides over the moon (sec. 6): cover 0 → 1 */}
          {cover > 0 && (
            <g transform={`translate(${-260 + cover * 260} 10) scale(1.5)`}>
              <path d="M -150 40 Q -170 -10 -110 -18 Q -96 -78 -30 -66 Q 14 -112 74 -72 Q 136 -86 142 -24 Q 190 -8 168 40 Z" fill={B.cloudNight} {...ol(B.cloudNight, 2.4)} />
            </g>
          )}
        </g>
      )}
      {sky === "sunset" && (
        <g transform={`translate(${moonX} ${moonY + 220})`}>
          <circle r={230} fill="#fff1b8" opacity={0.45} />
          <circle r={92} fill="#ffcf4a" {...ol("#ffcf4a", 2.6)} />
        </g>
      )}
    </g>
  );
};

export const NightClouds: React.FC<{ t: number; list?: [number, number, number][]; col?: string }> = ({ t, list = [[300, 150, 0.9], [1050, 110, 0.7]], col = B.cloudNight }) => (
  <g>
    {list.map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + ((t * 7 * (i + 1)) % 160) - 80} ${y}) scale(${s})`} opacity={0.92}>
        <path d="M -120 30 Q -130 -10 -86 -14 Q -76 -60 -24 -52 Q 10 -88 56 -56 Q 104 -66 110 -18 Q 146 -6 130 30 Z" fill={col} {...ol(col, 2.4)} />
      </g>
    ))}
  </g>
);

export const BHills: React.FC<{ sky: BSkyName; horizon?: number }> = ({ sky, horizon = 640 }) => {
  const g = BGROUND[sky];
  const y = horizon;
  return (
    <g>
      <path d={`M -1400 ${y - 30} Q 100 ${y - 200} 520 ${y - 110} Q 900 ${y - 240} 1300 ${y - 120} Q 1700 ${y - 220} 3320 ${y - 40} L 3320 ${H + 400} L -1400 ${H + 400} Z`} fill={g.hill1} {...ol(g.hill1)} />
      <path d={`M -1400 ${y} Q 300 ${y - 120} 860 ${y - 40} Q 1380 ${y - 150} 3320 ${y - 10} L 3320 ${H + 400} L -1400 ${H + 400} Z`} fill={g.hill2} {...ol(g.hill2)} />
      <path d={`M -1400 ${y + 40} Q 600 ${y - 20} 1200 ${y + 30} Q 1700 ${y + 60} 3320 ${y + 20} L 3320 ${H + 400} L -1400 ${H + 400} Z`} fill={g.grassFar} {...ol(g.grassFar)} />
    </g>
  );
};

export const BGround: React.FC<{ sky: BSkyName; y?: number }> = ({ sky, y = 820 }) => {
  const g = BGROUND[sky];
  return (
    <g>
      <path d={`M -1400 ${y} Q 960 ${y - 50} 3320 ${y} L 3320 ${H + 400} L -1400 ${H + 400} Z`} fill={g.grass} {...ol(g.grass)} />
      {Array.from({ length: 30 }, (_, i) => {
        const x = ((i * 263) % 2600) - 340;
        const yy = y + 40 + ((i * 97) % 200);
        return <path key={i} d={`M ${x} ${yy} l -6 -16 M ${x} ${yy} l 0 -20 M ${x} ${yy} l 6 -16`} stroke={ink(g.grass, 0.8)} strokeWidth={3} strokeLinecap="round" />;
      })}
    </g>
  );
};

// A soft pool of light (Toby's golden circle, Boo's starlight) — bright core, big halo, light on the ground
export const LightPool: React.FC<{ x: number; y: number; r: number; o?: number; col?: string; ground?: number }> = ({ x, y, r, o = 1, col = P.glow, ground }) => {
  const id = useUid();
  return (
    <g opacity={o}>
      <defs>
        <radialGradient id={`lp${id}`}>
          <stop offset="0" stopColor={blend(col, "#ffffff", 0.6)} stopOpacity={0.85} />
          <stop offset="0.4" stopColor={col} stopOpacity={0.45} />
          <stop offset="1" stopColor={col} stopOpacity={0} />
        </radialGradient>
      </defs>
      <circle cx={x} cy={y} r={r} fill={`url(#lp${id})`} />
      {ground !== undefined && <ellipse cx={x} cy={ground} rx={r * 1.05} ry={r * 0.22} fill={`url(#lp${id})`} />}
    </g>
  );
};

// Cloud-puff autumn tree (new design for episode 2): a tall trunk and stacked puffs in coral, gold and magenta, rim-lit by the moon
export const PuffTree: React.FC<{ x: number; y: number; s?: number; t?: number; palette?: 0 | 1 | 2 | 3 }> = ({ x, y, s = 1, t = 0, palette = 0 }) => {
  const sets = [
    ["#ff7a5a", "#ffb03a", "#ff5f8f"],
    ["#ffc23a", "#ff8a3a", "#ffd86a"],
    ["#e8559a", "#ff7a5a", "#ffb03a"],
    ["#ff9a3a", "#ffd23f", "#ff6f6f"],
  ][palette];
  const sway = Math.sin(t * 1.1 + x) * 1.5;
  const puffs: [number, number, number][] = [[0, -420, 95], [-80, -340, 85], [80, -350, 88], [0, -300, 90], [-40, -500, 70], [50, -490, 72], [0, -560, 55]];
  const trunk = "#8a5a8a";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={80} ry={13} fill="#000" opacity={0.16} />
      <path d="M -24 0 Q -16 -140 -12 -300 L 12 -300 Q 16 -140 24 0 Z" fill={trunk} {...ol(trunk)} />
      <path d="M -4 -170 Q -40 -200 -66 -226 M 4 -200 Q 40 -226 62 -246" stroke={trunk} strokeWidth={11} strokeLinecap="round" />
      <g transform={`rotate(${sway} 0 -300)`}>
        {puffs.map(([px, py, r], i) => (
          <g key={i}>
            <circle cx={px} cy={py} r={r} fill={sets[i % 3]} {...ol(sets[i % 3])} />
            <path d={`M ${px + r * 0.2} ${py - r * 0.92} A ${r} ${r} 0 0 1 ${px + r * 0.9} ${py - r * 0.3}`} fill="none" stroke="#bfe8ff" strokeWidth={5} opacity={0.55} strokeLinecap="round" />
          </g>
        ))}
      </g>
    </g>
  );
};

// Glowing mushrooms + a bush, for lush night ground
export const GlowShrooms: React.FC<{ x: number; y: number; s?: number; t?: number; col?: string }> = ({ x, y, s = 1, t = 0, col = "#ff6fd0" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={-30} rx={90} ry={60} fill={col} opacity={0.3 + Math.sin(t * 2 + x) * 0.05} style={{ mixBlendMode: "screen" }} />
    {[[-30, 0, 1], [10, 4, 1.3], [44, 2, 0.8]].map(([dx, dy, k], i) => (
      <g key={i} transform={`translate(${dx} ${dy}) scale(${k})`}>
        <path d="M -5 0 L -4 -26 L 4 -26 L 5 0 Z" fill="#fff4e0" {...ol("#fff4e0", 2)} />
        <path d="M -24 -24 Q -22 -50 0 -52 Q 22 -50 24 -24 Z" fill={col} {...ol(col, 2)} />
        {[[-10, -38], [8, -42], [14, -30]].map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r={3.5} fill="#ffffff" opacity={0.85} />)}
      </g>
    ))}
  </g>
);

export const NightBush: React.FC<{ x: number; y: number; s?: number; col?: string; berry?: string }> = ({ x, y, s = 1, col = "#2fc28a", berry = "#ffcf2e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[[-60, -40, 56], [0, -62, 66], [62, -38, 54], [-20, -20, 50], [36, -16, 48]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 ? blend(col, "#ffffff", 0.1) : col} {...ol(col)} />)}
    {[[-40, -70], [20, -96], [70, -50], [-74, -30], [10, -30]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r={7} fill={berry} {...ol(berry, 1.6)} />)}
  </g>
);

// Episode 2's windmill on Windmill Hill: stone base, wooden tower, a round glowing attic window, lattice sails, a pennant.
// Origin: the ground under the middle. The sail hub is at (0, HUB); keep spin near 45° when the attic window must show.
export const HUB = -400;
export const SAIL = 330;
export const GhostWindmill: React.FC<{ x: number; y: number; s?: number; spin?: number; attic?: number; t?: number }> = ({ x, y, s = 1, spin = 0, attic = 1, t = 0 }) => {
  const wood = "#e0a46e";
  const stone = B.stone;
  const roof = "#3ec9b8";
  const win = blend("#5a6ad8", P.window, attic);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={190} ry={22} fill="#000" opacity={0.16} />
      <path d="M -150 0 L -132 -150 L 132 -150 L 150 0 Z" fill={stone} {...ol(stone)} />
      {[[-110, -40], [-40, -70], [40, -30], [100, -100], [-80, -120], [10, -120]].map(([sx, sy], i) => <rect key={i} x={sx - 24} y={sy - 14} width={48} height={28} rx={8} fill={blend(stone, "#ffffff", 0.18)} stroke={ink(stone, 0.85)} strokeWidth={2} />)}
      <path d="M -40 0 L -40 -96 Q 0 -134 40 -96 L 40 0 Z" fill={P.door} {...ol(P.door)} />
      <circle cx={26} cy={-48} r={5} fill={P.gold} />
      <path d="M -128 -150 L -88 -470 L 88 -470 L 128 -150 Z" fill={wood} {...ol(wood)} />
      {[-410, -350, -290, -230].map((yy) => <path key={yy} d={`M ${-88 - (yy + 470) * 0.125} ${yy} L ${88 + (yy + 470) * 0.125} ${yy}`} stroke={ink(wood, 0.82)} strokeWidth={3} opacity={0.5} />)}
      <rect x={-34} y={-290} width={68} height={70} rx={12} fill={blend("#5a6ad8", P.window, 0.8)} {...ol(P.window)} />
      <path d="M 0 -290 L 0 -220 M -34 -255 L 34 -255" stroke={ink(P.window)} strokeWidth={3} />
      {/* cap roof + the round attic window under it */}
      <path d="M -112 -462 Q 0 -720 112 -462 Z" fill={roof} {...ol(roof)} />
      <g transform="translate(0 -540)">
        {attic > 0 && <circle r={70} fill={P.glow} opacity={0.3 * attic} />}
        <circle r={38} fill={win} {...ol(win)} />
        <path d="M -38 0 L 38 0 M 0 -38 L 0 38" stroke={ink(win)} strokeWidth={3} />
      </g>
      <path d="M 0 -588 L 0 -690" stroke={P.woodDark} strokeWidth={6} />
      <path d={`M 0 -690 Q 40 ${-680 + Math.sin(t * 5) * 6} 70 -670 L 0 -654 Z`} fill="#ff6fae" {...ol("#ff6fae", 2)} />
      {/* sails */}
      <g transform={`translate(0 ${HUB}) rotate(${spin})`}>
        {[0, 90, 180, 270].map((a) => (
          <g key={a} transform={`rotate(${a})`}>
            <rect x={-8} y={-330} width={16} height={330} fill={P.woodDark} {...ol(P.woodDark)} />
            <rect x={8} y={-320} width={70} height={250} fill="#fff4e0" {...ol("#fff4e0")} />
            {[-280, -230, -180, -130].map((yy) => <path key={yy} d={`M 8 ${yy} L 78 ${yy}`} stroke="#d9b98a" strokeWidth={3} />)}
            <path d="M 43 -320 L 43 -70" stroke="#d9b98a" strokeWidth={3} />
          </g>
        ))}
        <circle r={24} fill={P.woodDark} {...ol(P.woodDark)} />
      </g>
    </g>
  );
};

// An arched wooden footbridge with rope rails and two lantern posts (origin: the middle of the deck at the top of the arch)
export const ArchBridge: React.FC<{ x: number; y: number; w?: number; lit?: number }> = ({ x, y, w = 760, lit = 1 }) => {
  const n = 13;
  const arch = 70;
  const deckY = (u: number) => arch * 4 * (u - 0.5) * (u - 0.5);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-w / 2} ${arch + 40} Q 0 ${-arch + 40} ${w / 2} ${arch + 40}`} fill="none" stroke={P.woodDark} strokeWidth={20} />
      {Array.from({ length: n }, (_, i) => {
        const u = i / (n - 1);
        const bx = -w / 2 + u * w;
        return <rect key={i} x={bx - 30} y={deckY(u) - 10} width={60} height={22} rx={5} fill={i % 2 ? P.wood : blend(P.wood, "#ffffff", 0.14)} {...ol(P.wood)} transform={`rotate(${(u - 0.5) * 22} ${bx} ${deckY(u)})`} />;
      })}
      {[-1, 1].map((k) => (
        <g key={k}>
          <path d={`M ${k * (w / 2 - 6)} ${arch + 10} L ${k * (w / 2 - 6)} ${arch - 150}`} stroke={P.woodDark} strokeWidth={14} strokeLinecap="round" />
          <path d={`M ${k * (w / 2 - 6)} ${arch - 110} Q ${k * (w / 4)} -100 0 -100`} fill="none" stroke="#e8c48a" strokeWidth={6} />
          <g transform={`translate(${k * (w / 2 - 6)} ${arch - 172})`}>
            {lit > 0 && <LightPool x={0} y={0} r={90} o={lit} />}
            <rect x={-16} y={-24} width={32} height={40} rx={6} fill={blend("#7a6a8a", "#ffcf4a", lit)} {...ol("#ffcf4a", 2)} />
            <path d="M -20 -24 L 0 -40 L 20 -24 Z" fill={P.woodDark} />
          </g>
        </g>
      ))}
    </g>
  );
};

// The stream under the bridge (a bright cyan ribbon with moonlight ripples)
export const NightStream: React.FC<{ y: number; t: number }> = ({ y, t }) => (
  <g>
    <path d={`M -1400 ${y} Q 600 ${y - 40} 960 ${y} Q 1400 ${y + 40} 3320 ${y} L 3320 ${y + 130} Q 1400 ${y + 170} 960 ${y + 130} Q 600 ${y + 90} -1400 ${y + 130} Z`} fill={B.water} {...ol(B.water)} />
    {Array.from({ length: 14 }, (_, i) => {
      const x = ((i * 211 + t * 60) % 2600) - 340;
      return <path key={i} d={`M ${x} ${y + 50 + (i % 3) * 22} q 22 -8 44 0`} fill="none" stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.8} />;
    })}
  </g>
);

// The big old tree on the hill above the village (the bedtime scene), with a bed of autumn leaves
export const BigOldTree: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const trunk = "#9a6a5a";
  const cols = ["#ff8a5a", "#ffc23a", "#ff6f9a", "#ffa43a"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={240} ry={24} fill="#000" opacity={0.16} />
      <path d="M -70 0 Q -40 -200 -60 -380 L 60 -380 Q 40 -200 70 0 Z" fill={trunk} {...ol(trunk)} />
      <path d="M -40 -300 Q -160 -360 -230 -420 M 40 -320 Q 160 -380 240 -430" stroke={trunk} strokeWidth={26} strokeLinecap="round" />
      {[[-220, -470, 120], [220, -480, 125], [0, -560, 170], [-120, -620, 110], [130, -630, 115], [0, -720, 100]].map(([px, py, r], i) => (
        <circle key={i} cx={px} cy={py + Math.sin(t + i) * 2} r={r} fill={cols[i % 4]} {...ol(cols[i % 4])} />
      ))}
    </g>
  );
};

// A soft cloud bed (Boo sleeps on it at the end)
export const CloudBed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -170 0 Q -200 -50 -140 -66 Q -120 -120 -50 -104 Q 0 -150 60 -110 Q 130 -126 146 -62 Q 200 -50 176 0 Z" fill="#ffffff" stroke="#b9c6f2" strokeWidth={2.6} />
    <path d="M -130 -20 Q 0 -6 140 -24" fill="none" stroke="#dfe6ff" strokeWidth={6} strokeLinecap="round" />
  </g>
);

export const LeafBed: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const cols = [P.treeLeafA, P.treeLeafB, P.treeLeafC, "#ff6f9a"];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-10} rx={140} ry={34} fill="#c46a3a" {...ol("#c46a3a")} />
      {Array.from({ length: 16 }, (_, i) => (
        <path key={i} d="M 0 0 Q 12 -14 26 0 Q 12 14 0 0 Z" fill={cols[i % 4]} {...ol(cols[i % 4], 1.6)} transform={`translate(${-120 + ((i * 53) % 240)} ${-26 + ((i * 17) % 26)}) rotate(${(i * 47) % 360})`} />
      ))}
    </g>
  );
};

// Paper lanterns on a string, with a strong warm halo (lit 0 = blown out)
export const BLanternString: React.FC<{ x0: number; x1: number; y: number; sag?: number; lit?: number | ((i: number) => number) }> = ({ x0, x1, y, sag = 40, lit = 1 }) => {
  const n = Math.max(3, Math.round((x1 - x0) / 120));
  const cols = ["#ff7a1c", "#ffcf2e", "#ff5c9a", "#7b5cff", "#3ec9b8"];
  return (
    <g>
      <path d={`M ${x0} ${y} Q ${(x0 + x1) / 2} ${y + sag * 2} ${x1} ${y}`} fill="none" stroke="#3a2a6e" strokeWidth={3} />
      {Array.from({ length: n }, (_, i) => {
        const u = (i + 0.5) / n;
        const lx = x0 + (x1 - x0) * u;
        const ly = y + sag * 2 * 2 * u * (1 - u) + 26;
        const L = typeof lit === "number" ? lit : lit(i);
        const c = cols[i % cols.length];
        return (
          <g key={i} transform={`translate(${lx} ${ly})`}>
            {L > 0 && <LightPool x={0} y={0} r={70} o={L} />}
            <rect x={-8} y={-28} width={16} height={8} rx={2} fill="#3a2a6e" />
            <ellipse cx={0} cy={0} rx={21} ry={24} fill={blend(blend(c, "#5a5a8a", 0.55), blend(c, "#ffffff", 0.25), L)} {...ol(c, 2)} />
            <path d="M -10 -17 Q -16 0 -10 17 M 10 -17 Q 16 0 10 17" fill="none" stroke={ink(c)} strokeWidth={2} />
          </g>
        );
      })}
    </g>
  );
};
