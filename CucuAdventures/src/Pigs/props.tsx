// Houses and props for "The Three Little Pigs and the Big Sneezy Wolf". Origin = ground point under the middle.
// Buildings stand straight (house rule): the straw house "wobbles" by squashing, never by leaning.
import React from "react";
import { G, P, TITLE_FONT, blend, ink, ol } from "./theme";

const rnd = (k: number) => {
  const x = Math.sin(k * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

// ---------------------------------------------------------------- Pip's straw house
// wobble: 0..1 jelly squash · lift: 0..1 the sneeze carries the bundles up and away (pieces spread and spin)
export const StrawHouse: React.FC<{ s?: number; t?: number; wobble?: number; lift?: number; door?: boolean }> = ({ s = 1, t = 0, wobble = 0, lift = 0, door = true }) => {
  const sq = 1 + Math.sin(t * 9) * 0.035 * wobble;
  const piece = (k: number, el: React.ReactNode, cx: number, cy: number) => {
    const dx = lift * (180 + rnd(k) * 520) * (rnd(k + 9) > 0.35 ? 1 : -0.5);
    const dy = -lift * (420 + rnd(k + 3) * 520);
    const r = lift * (rnd(k + 5) - 0.5) * 220;
    return (
      <g key={k} transform={`translate(${dx} ${dy}) rotate(${r} ${cx} ${cy})`} opacity={1 - Math.max(0, lift - 0.75) * 4}>
        {el}
      </g>
    );
  };
  const bundle = (x: number, y: number, w: number, h: number) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={18} fill={G.hay} {...ol(G.hay)} />
      {Array.from({ length: Math.floor(w / 16) }, (_, i) => (
        <path key={i} d={`M ${x + 10 + i * 16} ${y + 8} L ${x + 12 + i * 16} ${y + h - 8}`} stroke={G.hayDark} strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
      ))}
    </g>
  );
  return (
    <g transform={`scale(${s}) scale(${1 / sq} ${sq})`}>
      <ellipse cx={0} cy={4} rx={200} ry={22} fill="#000" opacity={0.12 * (1 - lift)} />
      {piece(1, bundle(-170, -140, 165, 140), -90, -70)}
      {piece(2, bundle(5, -140, 165, 140), 90, -70)}
      {piece(3, bundle(-160, -270, 155, 134), -80, -200)}
      {piece(4, bundle(5, -270, 155, 134), 80, -200)}
      {/* the one pink ribbon */}
      {piece(5, <path d="M -172 -150 Q 0 -126 172 -150 L 172 -132 Q 0 -108 -172 -132 Z" fill={G.ribbon} {...ol(G.ribbon)} />, 0, -140)}
      {piece(6, <path d="M -20 -146 q -30 -26 -6 -34 q 14 0 20 22 q 6 -22 20 -22 q 24 8 -6 34 Z" fill={G.ribbon} {...ol(G.ribbon, 2)} />, 0, -150)}
      {/* floppy straw roof */}
      {piece(
        7,
        <g>
          <path d="M -210 -250 Q -120 -420 0 -440 Q 120 -420 210 -250 Q 160 -236 110 -248 Q 60 -232 0 -246 Q -60 -232 -110 -248 Q -160 -236 -210 -250 Z" fill={G.straw} {...ol(G.straw)} />
          {[-150, -100, -50, 0, 50, 100, 150].map((x) => <path key={x} d={`M ${x * 0.2} -420 Q ${x * 0.7} -330 ${x} -252`} fill="none" stroke={G.strawDark} strokeWidth={3} opacity={0.7} />)}
        </g>,
        0,
        -330,
      )}
      {/* door gap */}
      {door && lift < 0.2 && <path d="M -46 0 L -46 -96 Q 0 -128 46 -96 L 46 0 Z" fill={blend(G.hayDark, "#7a4a1a", 0.45)} {...ol(G.hayDark)} />}
      {/* a round window */}
      {lift < 0.2 && <circle cx={95} cy={-200} r={26} fill="#7fd8ff" {...ol(G.hayDark)} />}
    </g>
  );
};

// ---------------------------------------------------------------- Puddles' berry-jam stick house
// pop: 0..1 the sticks pop out of the jam and fly up in a swirl · feathers: the three feathers stuck on the door (0..3)
export const StickHouse: React.FC<{ s?: number; t?: number; pop?: number; feathers?: number; slide?: number }> = ({ s = 1, t = 0, pop = 0, feathers = 0, slide = 0 }) => {
  const sticks: { x1: number; y1: number; x2: number; y2: number }[] = [];
  // walls: upright sticks, each a little crooked; the wall as a whole stands straight
  for (let i = 0; i < 13; i++) {
    const x = -200 + i * 33;
    if (x > -60 && x < 60) continue; // the doorway
    sticks.push({ x1: x + (rnd(i) - 0.5) * 10, y1: 0, x2: x + (rnd(i + 20) - 0.5) * 16, y2: -250 - rnd(i + 40) * 20 });
  }
  // cross sticks
  [[-210, -70, 210, -84], [-214, -170, 214, -160], [-60, -230, 60, -236]].forEach(([x1, y1, x2, y2]) => sticks.push({ x1, y1, x2, y2 }));
  const fly = (k: number) => ({
    dx: pop * (rnd(k + 2) - 0.3) * 700,
    dy: -pop * (300 + rnd(k + 7) * 600),
    r: pop * (rnd(k + 4) - 0.5) * 500,
  });
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={4} rx={230} ry={24} fill="#000" opacity={0.12 * (1 - pop)} />
      {pop < 0.3 && <rect x={-200} y={-250} width={400} height={250} fill={blend(G.stickDark, "#3a2010", 0.35)} opacity={0.85 - pop * 2} />}
      {sticks.map((st, i) => {
        const f = fly(i);
        const sl = i === 4 || i === 5 || i === 6 ? slide * 22 : 0;
        return (
          <g key={i} transform={`translate(${f.dx + sl} ${f.dy}) rotate(${f.r} ${(st.x1 + st.x2) / 2} ${(st.y1 + st.y2) / 2})`}>
            <path d={`M ${st.x1} ${st.y1} L ${st.x2} ${st.y2}`} stroke={G.stick} strokeWidth={20} strokeLinecap="round" />
            <path d={`M ${st.x1} ${st.y1} L ${st.x2} ${st.y2}`} stroke={G.stickDark} strokeWidth={2.4} strokeLinecap="round" strokeDasharray="14 22" opacity={0.6} />
          </g>
        );
      })}
      {/* purple berry-jam blobs at the joints */}
      {pop < 0.4 &&
        [[-180, -76], [-90, -80], [100, -88], [180, -86], [-150, -166], [130, -162], [0, -232], [-200, -10], [200, -14]].map(([x, y], i) => (
          <g key={i} opacity={1 - pop * 2.5}>
            <path d={`M ${x - 14} ${y} Q ${x - 12} ${y - 14} ${x} ${y - 12} Q ${x + 16} ${y - 12} ${x + 12} ${y + 4} Q ${x + 8} ${y + 20} ${x + 2} ${y + 10} Q ${x - 10} ${y + 16} ${x - 14} ${y} Z`} fill={G.jam} {...ol(G.jam, 2)} />
            <circle cx={x - 3} cy={y - 5} r={3} fill={G.jamHi} />
          </g>
        ))}
      {/* stick roof with autumn leaves */}
      {Array.from({ length: 9 }, (_, i) => {
        const f = fly(i + 40);
        const x = -240 + i * 30;
        return (
          <g key={i} transform={`translate(${f.dx} ${f.dy}) rotate(${f.r} 0 -330)`}>
            <path d={`M ${x} -244 L ${x + 240 - i * 30 + (i - 4) * 4} ${-420 + Math.abs(i - 4) * 4}`} stroke={G.stick} strokeWidth={16} strokeLinecap="round" />
            <path d={`M ${-x} -244 L ${(i - 4) * 4} ${-420 + Math.abs(i - 4) * 4}`} stroke={G.stick} strokeWidth={16} strokeLinecap="round" />
          </g>
        );
      })}
      {pop < 0.5 &&
        [[-60, -380, 0], [40, -400, 1], [-120, -320, 2], [120, -330, 0], [0, -420, 1], [80, -300, 2]].map(([x, y, c], i) => (
          <path key={i} d={`M ${x} ${y} q 16 -18 34 0 q -16 18 -34 0 Z`} fill={[P.treeLeafA, P.treeLeafC, P.treeLeafB][c]} {...ol(P.treeLeafA, 1.8)} opacity={1 - pop * 2} />
        ))}
      {/* the door (crooked twigs) with the three feathers stuck in the jam */}
      {pop < 0.3 && (
        <g>
          <rect x={-56} y={-150} width={112} height={150} rx={6} fill={G.stick} {...ol(G.stick)} />
          {[-36, -12, 12, 36].map((x) => <path key={x} d={`M ${x} -146 L ${x + 3} -4`} stroke={G.stickDark} strokeWidth={3} />)}
          <circle cx={36} cy={-74} r={8} fill={G.jam} {...ol(G.jam, 1.6)} />
          {Array.from({ length: Math.min(3, feathers) }, (_, i) => (
            <g key={i} transform={`translate(${-30 + i * 28} ${-104 + (i % 2) * 18}) rotate(${-30 + i * 25 + Math.sin(t * 3 + i) * 6})`}>
              <Feather col={G.feathers[i]} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

export const Feather: React.FC<{ col: string; s?: number }> = ({ col, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 Q -16 -30 0 -70 Q 16 -30 0 0 Z" fill={col} {...ol(col, 2)} />
    <path d="M 0 8 L 0 -64" stroke={ink(col, 0.6)} strokeWidth={2.4} strokeLinecap="round" />
    {[-50, -38, -26, -14].map((y) => <path key={y} d={`M 0 ${y} l -9 -8 M 0 ${y} l 9 -8`} stroke={blend(col, "#ffffff", 0.45)} strokeWidth={2} />)}
  </g>
);

// ---------------------------------------------------------------- Penny's brick house
// arch: 0..3 bricks set in the arch over the door (3 = the golden keystone is in) · vane: weathervane angle
// shake: 0..1 shutters rattle + flowerpots jiggle (the house itself never moves) · door: 0..1 open · lit: windows glowing (evening)
export const BRICK_DOOR = { x: 0, y: -150, w: 120, h: 180 }; // the doorway rect (centre-x, top) for the door portal
export const BrickHouse: React.FC<{ s?: number; t?: number; arch?: number; vane?: number; shake?: number; door?: number; lit?: number; smoke?: number; sparkle?: number }> = ({ s = 1, t = 0, arch = 3, vane = 0, shake = 0, door = 0, lit = 0, smoke = 1, sparkle = 0 }) => {
  const Wd = 520;
  const Ht = 330;
  const rows = 11;
  const bh = Ht / rows;
  const jig = (k: number) => Math.sin(t * 22 + k) * 5 * shake;
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={0} cy={6} rx={300} ry={26} fill="#000" opacity={0.13} />
      {/* chimney + smoke */}
      <rect x={130} y={-Ht - 230} width={70} height={140} fill={G.brick} {...ol(G.brick)} />
      <rect x={120} y={-Ht - 246} width={90} height={22} rx={4} fill={G.brickDark} {...ol(G.brickDark)} />
      {smoke > 0 &&
        [0, 1, 2].map((i) => {
          const k = ((t * 0.4 + i / 3) % 1 + 1) % 1;
          return <circle key={i} cx={165 + Math.sin(k * 6 + i) * 18 + k * 40} cy={-Ht - 270 - k * 160} r={18 + k * 26} fill="#ffffff" opacity={(1 - k) * 0.75 * smoke} />;
        })}
      {/* walls: bricks with white mortar */}
      <rect x={-Wd / 2} y={-Ht} width={Wd} height={Ht} fill={G.mortar} {...ol(G.brick)} />
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: 10 }, (_, c) => {
          const bw = Wd / 8;
          const x = -Wd / 2 + c * bw - (r % 2 ? bw / 2 : 0) + 3;
          const x0 = Math.max(-Wd / 2 + 3, x);
          const x1 = Math.min(Wd / 2 - 3, x + bw - 6);
          if (x1 - x0 < 8) return null;
          const tone = rnd(r * 13 + c) > 0.7 ? G.brickDark : G.brick;
          return <rect key={`${r}-${c}`} x={x0} y={-Ht + r * bh + 3} width={x1 - x0} height={bh - 6} rx={3} fill={tone} />;
        }),
      )}
      {/* roof */}
      <path d={`M ${-Wd / 2 - 50} ${-Ht + 6} L 0 ${-Ht - 200} L ${Wd / 2 + 50} ${-Ht + 6} Z`} fill="#3f8cff" {...ol("#3f8cff")} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-Wd / 2 - 50 + i * 40} ${-Ht + 6 - i * 50} L ${Wd / 2 + 50 - i * 40} ${-Ht + 6 - i * 50}`} stroke="#2f6fe0" strokeWidth={4} />)}
      {/* heart window in the gable */}
      <path d={`M 0 ${-Ht - 50} q -30 -34 -6 -50 q 6 -2 6 8 q 0 -10 6 -8 q 24 16 -6 50 Z`} fill={lit ? "#ffe14a" : "#ffd0e0"} {...ol("#ff6f9a", 2.4)} />
      {/* weathervane on the roof tip */}
      <g transform={`translate(0 ${-Ht - 200})`}>
        <path d="M 0 0 L 0 -90" stroke="#5a5a7a" strokeWidth={6} />
        <g transform={`translate(0 -70) scale(${Math.cos((vane * Math.PI) / 180)} 1)`}>
          <path d="M -56 0 L 46 0 M 46 0 L 30 -12 M 46 0 L 30 12" stroke="#ffcf2e" strokeWidth={6} strokeLinecap="round" />
          <path d="M -56 0 l -14 -14 l 0 28 Z" fill="#ffcf2e" {...ol("#ffcf2e", 2)} />
          <path d="M -10 -6 q 8 -26 26 -20 q 8 10 -2 18 q 6 10 -4 14 l -20 0 Z" fill="#ff4f5e" {...ol("#ff4f5e", 2)} />
        </g>
        <circle cx={0} cy={-90} r={7} fill="#ffcf2e" {...ol("#ffcf2e", 2)} />
      </g>
      {/* windows with shutters and flower boxes */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * 165} ${-Ht + 90})`}>
          <rect x={-46} y={-40} width={92} height={90} rx={8} fill={lit ? "#ffe14a" : "#8fe0ff"} {...ol("#ffffff", 5)} />
          {lit > 0 && <rect x={-60} y={-54} width={120} height={118} rx={20} fill="#fff1a0" opacity={0.35 * lit} />}
          <path d="M 0 -40 L 0 50 M -46 5 L 46 5" stroke="#ffffff" strokeWidth={6} />
          {[-1, 1].map((k) => (
            <g key={k} transform={`translate(${k * 62} 5) rotate(${k * jig(sd * 3 + k)})`}>
              <rect x={-14} y={-46} width={28} height={92} rx={4} fill="#3ec98a" {...ol("#3ec98a")} />
              {[-28, -10, 8, 26].map((y) => <path key={y} d={`M -10 ${y} l 20 0`} stroke={ink("#3ec98a")} strokeWidth={2} />)}
            </g>
          ))}
          <g transform={`translate(0 ${60}) rotate(${jig(sd * 7)})`}>
            <rect x={-56} y={0} width={112} height={26} rx={5} fill={G.oak} {...ol(G.oak)} />
            {[-36, -12, 12, 36].map((x, i) => (
              <g key={x}>
                <path d={`M ${x} 2 l 0 -18`} stroke="#3fae4a" strokeWidth={4} />
                <circle cx={x} cy={-20} r={10} fill={["#ff4f8a", "#ffcf2e", "#b77bff", "#ff8a3a"][i]} {...ol(["#ff4f8a", "#ffcf2e", "#b77bff", "#ff8a3a"][i], 1.6)} />
              </g>
            ))}
          </g>
        </g>
      ))}
      {/* the arched oak door; the arch bricks go in one by one */}
      <g transform="translate(0 0)">
        <path d="M -70 0 L -70 -150 Q 0 -232 70 -150 L 70 0 Z" fill={G.mortar} {...ol(G.brick)} />
        <path d="M -82 -120 A 82 82 0 0 1 82 -120" fill="none" stroke={G.mortar} strokeWidth={34} />
        {[0, 1, 2].map((i) => {
          const angles = [-48, 48, 0];
          const a = angles[i];
          const set = arch > i;
          const gold = i === 2;
          return set ? (
            <g key={i} transform={`translate(0 -146) rotate(${a}) translate(0 -64)`}>
              {gold && sparkle > 0 && <circle cx={0} cy={0} r={34} fill="#fff6b0" opacity={sparkle * 0.8} />}
              <rect x={-20} y={-14} width={40} height={28} rx={4} fill={gold ? G.keystone : G.brick} {...ol(gold ? G.keystone : G.brick)} />
            </g>
          ) : (
            <g key={i} transform={`translate(0 -146) rotate(${a}) translate(0 -64)`}>
              <rect x={-20} y={-14} width={40} height={28} rx={4} fill="none" stroke="#ff9a8a" strokeWidth={3} strokeDasharray="6 6" />
            </g>
          );
        })}
        {/* door leaf: swings open (scaleX) */}
        <g transform={`translate(-58 0) scale(${1 - door * 0.85} 1) translate(58 0)`}>
          <path d="M -58 0 L -58 -146 Q 0 -214 58 -146 L 58 0 Z" fill={G.oak} {...ol(G.oak)} />
          {[-30, 0, 30].map((x) => <path key={x} d={`M ${x} -6 L ${x} ${-150 - (30 - Math.abs(x)) * 1.2}`} stroke={ink(G.oak)} strokeWidth={3} />)}
          <circle cx={36} cy={-74} r={8} fill="#ffcf2e" {...ol("#ffcf2e", 1.6)} />
        </g>
        {door > 0 && <path d="M -58 0 L -58 -146 Q 0 -214 58 -146 L 58 0 Z" fill="#ffd27a" opacity={door * 0.6} />}
      </g>
      {/* porch step */}
      <rect x={-110} y={-8} width={220} height={20} rx={6} fill="#d8d0f0" {...ol("#d8d0f0")} />
      {sparkle > 0 &&
        Array.from({ length: 10 }, (_, i) => {
          const x = (rnd(i + 3) - 0.5) * 640;
          const y = -rnd(i + 8) * 560;
          return <path key={i} d={`M ${x} ${y - 22} L ${x + 6} ${y - 6} L ${x + 22} ${y} L ${x + 6} ${y + 6} L ${x} ${y + 22} L ${x - 6} ${y + 6} L ${x - 22} ${y} L ${x - 6} ${y - 6} Z`} fill="#fff6b0" opacity={sparkle * (0.6 + 0.4 * Math.sin(t * 8 + i))} />;
        })}
    </g>
  );
};

// ---------------------------------------------------------------- Barnaby's Pineberry Bakery
export const Bakery: React.FC<{ s?: number; t?: number; lit?: number }> = ({ s = 1, t = 0, lit = 0 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={6} rx={280} ry={24} fill="#000" opacity={0.12} />
    <rect x={110} y={-470} width={60} height={130} fill="#c9c3e6" {...ol("#c9c3e6")} />
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.35 + i / 3) % 1 + 1) % 1;
      return <circle key={i} cx={140 + Math.sin(k * 6 + i) * 16} cy={-490 - k * 150} r={16 + k * 22} fill="#ffffff" opacity={(1 - k) * 0.7} />;
    })}
    <rect x={-230} y={-290} width={460} height={290} fill="#fff0d0" {...ol("#fff0d0")} />
    {/* pink scalloped roof */}
    <path d="M -270 -280 L 0 -470 L 270 -280 Z" fill="#ff6f9a" {...ol("#ff6f9a")} />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-240 + i * 60} cy={-280} r={30} fill="#ff6f9a" {...ol("#ff6f9a")} />)}
    {/* big muffin sign */}
    <g transform="translate(0 -360)">
      <circle cx={0} cy={0} r={58} fill="#fff6d8" {...ol("#ffcf2e", 4)} />
      <path d="M -26 6 L 26 6 L 20 34 L -20 34 Z" fill="#ff8ab0" {...ol("#ff8ab0", 2)} />
      <path d="M -32 8 Q -34 -30 0 -32 Q 34 -30 32 8 Z" fill="#c47a3a" {...ol("#c47a3a", 2)} />
      {[[-12, -14], [8, -20], [14, -6]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3.4} fill="#ffe14a" />)}
    </g>
    <text x={0} y={-212} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill="#c2456c" stroke="none">
      PINEBERRY BAKERY
    </text>
    {/* display window with muffins */}
    <rect x={-200} y={-200} width={160} height={120} rx={10} fill={lit ? "#ffe14a" : "#8fe0ff"} {...ol("#ffffff", 5)} />
    {[-170, -120, -70].map((x) => (
      <g key={x} transform={`translate(${x} -104) scale(0.8)`}>
        <path d="M -18 0 L 18 0 L 14 20 L -14 20 Z" fill="#ff6f9a" />
        <path d="M -22 2 Q -24 -22 0 -24 Q 24 -22 22 2 Z" fill="#c47a3a" />
      </g>
    ))}
    {/* striped awning */}
    {Array.from({ length: 6 }, (_, i) => <path key={i} d={`M ${-210 + i * 30} -210 L ${-180 + i * 30} -210 L ${-180 + i * 30} -180 Q ${-195 + i * 30} -168 ${-210 + i * 30} -180 Z`} fill={i % 2 ? "#ffffff" : "#ff4f5e"} {...ol("#ff4f5e", 1.6)} />)}
    {/* door */}
    <path d="M 40 0 L 40 -170 Q 100 -220 160 -170 L 160 0 Z" fill="#3f8cff" {...ol("#3f8cff")} />
    <circle cx={140} cy={-86} r={8} fill="#ffcf2e" />
    <rect x={20} y={-8} width={160} height={16} rx={5} fill="#d8d0f0" {...ol("#d8d0f0")} />
  </g>
);

// The little garden bakery shed the friends build the next morning (leftover straw roof + stick walls)
export const BakeryShed: React.FC<{ s?: number; build?: number }> = ({ s = 1, build = 1 }) => (
  <g transform={`scale(${s})`} opacity={Math.min(1, build * 1.5)}>
    <ellipse cx={0} cy={4} rx={160} ry={16} fill="#000" opacity={0.12} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-130 + i * 30} y={-190} width={20} height={190} rx={8} fill={G.stick} {...ol(G.stick)} />)}
    <rect x={-60} y={-120} width={120} height={70} rx={8} fill="#fff6d8" {...ol(G.oak)} />
    {[-30, 0, 30].map((x) => (
      <g key={x} transform={`translate(${x} -66) scale(0.7)`}>
        <path d="M -18 0 L 18 0 L 14 20 L -14 20 Z" fill="#ff6f9a" />
        <path d="M -22 2 Q -24 -22 0 -24 Q 24 -22 22 2 Z" fill="#c47a3a" />
      </g>
    ))}
    <path d="M -170 -180 Q -80 -310 0 -320 Q 80 -310 170 -180 Q 0 -200 -170 -180 Z" fill={G.straw} {...ol(G.straw)} />
    <rect x={-80} y={-250} width={160} height={40} rx={10} fill="#ff6f9a" {...ol("#ff6f9a")} />
    <text x={0} y={-221} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={26} fill="#ffffff" stroke="none">
      MUFFINS
    </text>
  </g>
);

// ---------------------------------------------------------------- small props

// A big golden hay bale; num shows a glowing number badge (the counting game)
export const HayBale: React.FC<{ s?: number; num?: number; lit?: number }> = ({ s = 1, num = 0, lit = 0 }) => (
  <g transform={`scale(${s})`}>
    {lit > 0 && <ellipse cx={0} cy={-56} rx={120} ry={90} fill="#fff6b0" opacity={0.65 * lit} />}
    <ellipse cx={0} cy={4} rx={90} ry={12} fill="#000" opacity={0.12} />
    <rect x={-80} y={-110} width={160} height={110} rx={26} fill={G.hay} {...ol(G.hay)} />
    {[-58, -36, -14, 8, 30, 52].map((x) => <path key={x} d={`M ${x} -100 Q ${x + 4} -55 ${x} -10`} fill="none" stroke={G.hayDark} strokeWidth={2.6} opacity={0.75} />)}
    {[-40, 40].map((x) => <path key={x} d={`M ${x} -110 L ${x} 0`} stroke="#ff6f3a" strokeWidth={6} />)}
    {num > 0 && (
      <g transform="translate(0 -150)" opacity={lit}>
        <circle cx={0} cy={0} r={38} fill="#ffffff" {...ol("#ff8a1f", 5)} stroke="#ff8a1f" />
        <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={48} fill="#ff5a1f" stroke="none">
          {num}
        </text>
      </g>
    )}
  </g>
);

// The crossroads signpost (arrows: -1 left, +1 right)
export const Signpost: React.FC<{ s?: number; boards: { text: string; dir: 1 | -1; col: string }[] }> = ({ s = 1, boards }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={4} rx={50} ry={10} fill="#000" opacity={0.12} />
    <rect x={-12} y={-90 - boards.length * 74} width={24} height={90 + boards.length * 74} rx={6} fill={G.oak} {...ol(G.oak)} />
    {boards.map((b, i) => {
      const y = -80 - (boards.length - i) * 74;
      const w = b.text.length * 15 + 60;
      const x0 = b.dir > 0 ? -20 : 20 - w;
      const tip = b.dir > 0 ? x0 + w + 30 : x0 - 30;
      return (
        <g key={i}>
          <path d={`M ${x0} ${y} L ${x0 + w} ${y} ${b.dir > 0 ? `L ${tip} ${y + 30} L ${x0 + w} ${y + 60}` : `L ${x0 + w} ${y + 60}`} L ${x0} ${y + 60} ${b.dir < 0 ? `L ${tip} ${y + 30}` : ""} Z`} fill={b.col} {...ol(b.col)} />
          <text x={x0 + w / 2} y={y + 41} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={27} fill="#ffffff" stroke="none">
            {b.text}
          </text>
        </g>
      );
    })}
  </g>
);

// The sneeze: a swirl of wind rings, sparkles and leaves blowing in direction `dir` from the nose (origin); p = 0..1
export const SneezeGust: React.FC<{ p: number; dir?: 1 | -1; s?: number; t?: number; leaves?: boolean; gold?: boolean }> = ({ p, dir = 1, s = 1, t = 0, leaves = true, gold = false }) => {
  if (p <= 0) return null;
  const a = Math.min(1, p * 1.6);
  const fade = p > 0.8 ? 1 - (p - 0.8) * 5 : 1;
  const ring = gold ? "#ffe14a" : "#7fd8ff";
  return (
    <g transform={`scale(${dir * s} ${s})`} opacity={fade}>
      {[0, 1, 2, 3].map((i) => {
        const L = 180 + i * 170 * a;
        const r = 40 + i * 34 * a;
        return <path key={i} d={`M ${20 + i * 40} ${-6 - i * 4} q ${L * 0.5} ${-r} ${L} ${-r * 0.2} q ${r * 0.8} ${r * 0.4} ${r * 0.2} ${r} q ${-r * 0.6} ${r * 0.2} ${-r * 0.5} ${-r * 0.4}`} fill="none" stroke={i % 2 ? "#ffffff" : ring} strokeWidth={22 - i * 3} strokeLinecap="round" opacity={0.95 - i * 0.12} />;
      })}
      {Array.from({ length: 10 }, (_, i) => {
        const x = 60 + rnd(i) * 700 * a;
        const y = (rnd(i + 30) - 0.6) * 300 * a;
        return <path key={i} d={`M ${x} ${y - 16} L ${x + 5} ${y - 5} L ${x + 16} ${y} L ${x + 5} ${y + 5} L ${x} ${y + 16} L ${x - 5} ${y + 5} L ${x - 16} ${y} L ${x - 5} ${y - 5} Z`} fill={gold ? "#ffcf2e" : "#ffffff"} opacity={0.9} />;
      })}
      {leaves &&
        Array.from({ length: 8 }, (_, i) => {
          const x = 100 + rnd(i + 50) * 640 * a;
          const y = (rnd(i + 60) - 0.5) * 260 * a;
          return <path key={i} d={`M ${x} ${y} q 14 -16 30 0 q -14 16 -30 0 Z`} fill={[P.treeLeafA, P.treeLeafB, P.treeLeafC][i % 3]} transform={`rotate(${t * 200 + i * 40} ${x + 15} ${y})`} {...ol(P.treeLeafA, 1.6)} />;
        })}
    </g>
  );
};

// Fireplace with a crackling fire, a kettle on the hob, and a soup pot (cottage inside)
export const Fireplace: React.FC<{ s?: number; t?: number; fire?: number; kettle?: boolean; pot?: boolean }> = ({ s = 1, t = 0, fire = 1, kettle = true, pot = true }) => (
  <g transform={`scale(${s})`}>
    {fire > 0 && <ellipse cx={0} cy={-120} rx={360} ry={260} fill="#ffcf6a" opacity={0.22 * fire} />}
    <rect x={-230} y={-400} width={460} height={400} rx={10} fill="#c9c3e6" {...ol("#c9c3e6")} />
    {Array.from({ length: 8 }, (_, r) => Array.from({ length: 5 }, (_, c) => <rect key={`${r}${c}`} x={-224 + c * 90 + (r % 2) * 40} y={-394 + r * 50} width={80} height={42} rx={8} fill={rnd(r * 7 + c) > 0.5 ? "#d8d2f0" : "#bdb6e0"} />))}
    <rect x={-260} y={-420} width={520} height={34} rx={8} fill={G.oak} {...ol(G.oak)} />
    <path d="M -140 0 L -140 -200 Q 0 -280 140 -200 L 140 0 Z" fill="#4a2a3a" {...ol("#4a2a3a")} />
    {/* logs + flames */}
    <rect x={-90} y={-36} width={180} height={28} rx={14} fill={G.stick} {...ol(G.stick)} />
    {fire > 0 &&
      [-50, 0, 50].map((x, i) => {
        const h = (90 + Math.sin(t * 9 + i * 2) * 18) * fire;
        return (
          <g key={x}>
            <path d={`M ${x - 36} -30 Q ${x - 40} ${-30 - h * 0.6} ${x} ${-30 - h} Q ${x + 40} ${-30 - h * 0.6} ${x + 36} -30 Z`} fill={G.fire} />
            <path d={`M ${x - 18} -30 Q ${x - 20} ${-30 - h * 0.4} ${x} ${-30 - h * 0.66} Q ${x + 20} ${-30 - h * 0.4} ${x + 18} -30 Z`} fill={G.fireHi} />
          </g>
        );
      })}
    {kettle && (
      <g transform="translate(-170 -420)">
        <path d="M -40 0 Q -50 -70 0 -76 Q 50 -70 40 0 Z" fill={G.copper} {...ol(G.copper)} />
        <path d="M 36 -30 L 70 -56" stroke={G.copper} strokeWidth={12} strokeLinecap="round" />
        <path d="M -24 -76 Q 0 -110 24 -76" fill="none" stroke="#5a5a7a" strokeWidth={6} />
        <path d="M 72 -60 q -8 -16 4 -30 q 10 -14 0 -28" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
    {pot && (
      <g transform="translate(170 -420)">
        <path d="M -50 -60 L 50 -60 L 44 0 L -44 0 Z" fill="#5a63c8" {...ol("#5a63c8")} />
        <ellipse cx={0} cy={-60} rx={50} ry={10} fill="#ff9a3a" {...ol("#ff9a3a", 2)} />
        <path d="M -10 -70 q -8 -16 4 -30 M 12 -70 q 8 -16 -4 -30" fill="none" stroke="#ffffff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
  </g>
);

export const Armchair: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <ellipse cx={0} cy={6} rx={180} ry={18} fill="#000" opacity={0.12} />
    <rect x={-150} y={-330} width={300} height={260} rx={60} fill={G.chairA} {...ol(G.chairA)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-150 + i * 75} y={-330} width={37} height={260} fill="#ffffff" opacity={0.35} />)}
    {[0, 1, 2].map((i) => <rect key={i} x={-150} y={-300 + i * 80} width={300} height={36} fill="#ffffff" opacity={0.25} />)}
    <rect x={-170} y={-150} width={340} height={110} rx={30} fill={G.chairA} {...ol(G.chairA)} />
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 170 - 40} y={-220} width={80} height={180} rx={36} fill={blend(G.chairA, "#000000", 0.08)} {...ol(G.chairA)} />)}
    {[-1, 1].map((sd) => <rect key={sd} x={sd * 140 - 12} y={-42} width={24} height={44} rx={6} fill={G.oak} {...ol(G.oak)} />)}
  </g>
);

// A memory/dream cloud: full colour, never faded (house rule). Children are drawn inside, clipped to the cloud.
export const MemoryCloud: React.FC<{ w: number; h: number; tail?: [number, number]; children?: React.ReactNode; id: string }> = ({ w, h, tail, children, id }) => {
  const bumps = 9;
  const d = Array.from({ length: bumps }, (_, i) => {
    const a = (i / bumps) * Math.PI * 2;
    return `M ${Math.cos(a) * w * 0.42} ${Math.sin(a) * h * 0.4} m -${w * 0.16} 0 a ${w * 0.16} ${h * 0.2} 0 1 0 ${w * 0.32} 0 a ${w * 0.16} ${h * 0.2} 0 1 0 -${w * 0.32} 0`;
  }).join(" ");
  return (
    <g>
      {tail && [0.25, 0.5, 0.75].map((k, i) => <circle key={i} cx={tail[0] * k} cy={tail[1] * k} r={10 + (2 - i) * 8} fill="#ffffff" {...ol("#ffffff", 3)} />)}
      <path d={d} fill="#ffffff" {...ol("#ffffff", 3)} />
      <ellipse cx={0} cy={0} rx={w * 0.44} ry={h * 0.42} fill="#ffffff" />
      <clipPath id={id}>
        <ellipse cx={0} cy={0} rx={w * 0.44} ry={h * 0.4} />
      </clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
