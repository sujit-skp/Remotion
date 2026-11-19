// Story 10 background friends (no lines), drawn in the style of the user's traced refs (char1/char2):
// flat warm fills, soft darker shading, a dark-brown outline (#40150e), big glossy eyes.
// Origins: Monkey at its bottom (sitting on a branch), Deer at its feet (side view, facing right).
import React from "react";

const OL = "#40150e";
const o = (w = 4) => ({ stroke: OL, strokeWidth: w, strokeLinejoin: "round" as const, strokeLinecap: "round" as const });

const Eye: React.FC<{ x: number; y: number; r: number; look?: [number, number]; shut?: boolean }> = ({ x, y, r, look = [0, 0], shut }) =>
  shut ? (
    <path d={`M ${x - r} ${y} Q ${x} ${y + r * 0.7} ${x + r} ${y}`} fill="none" {...o(3.5)} />
  ) : (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={r * 1.1} fill="#ffffff" {...o(3)} />
      <circle cx={x + look[0] * r * 0.3} cy={y + look[1] * r * 0.3 + r * 0.1} r={r * 0.68} fill="#3a160c" />
      <circle cx={x + look[0] * r * 0.3 + r * 0.25} cy={y + look[1] * r * 0.3 - r * 0.18} r={r * 0.24} fill="#ffffff" />
    </g>
  );

/** A little monkey sitting on a branch, waving (wave 0..1 raises the arm), tail curling down. ~120 px tall at s 1. */
export const Monkey: React.FC<{ s?: number; t?: number; wave?: number; flip?: boolean; seed?: number; shy?: number }> = ({ s = 1, t = 0, wave = 0, flip = false, seed = 0, shy = 0 }) => {
  const fur = "#9a5a2e";
  const furD = "#7c4520";
  const face = "#f6c99a";
  const blinkShut = ((t + seed * 0.7) % 3.7) < 0.12;
  const wv = wave * (70 + Math.sin(t * 9 + seed) * 18);
  const tail = Math.sin(t * 1.6 + seed) * 8;
  return (
    <g transform={`translate(0 ${shy * 40}) scale(${(flip ? -1 : 1) * s} ${s})`} filter="url(#lm-pop)">
      {/* tail hanging below the branch */}
      <path d={`M 18 -10 C 40 20 ${30 + tail} 60 ${8 + tail} 70 C ${-12 + tail} 78 ${-14 + tail} 56 ${2 + tail} 52`} fill="none" stroke={OL} strokeWidth={13} strokeLinecap="round" />
      <path d={`M 18 -10 C 40 20 ${30 + tail} 60 ${8 + tail} 70 C ${-12 + tail} 78 ${-14 + tail} 56 ${2 + tail} 52`} fill="none" stroke={fur} strokeWidth={7} strokeLinecap="round" />
      {/* legs dangling */}
      <path d="M -16 -14 L -20 16 M 14 -14 L 18 16" stroke={OL} strokeWidth={15} strokeLinecap="round" />
      <path d="M -16 -14 L -20 16 M 14 -14 L 18 16" stroke={fur} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={-21} cy={20} rx={9} ry={6} fill={face} {...o(3)} />
      <ellipse cx={19} cy={20} rx={9} ry={6} fill={face} {...o(3)} />
      {/* body */}
      <ellipse cx={0} cy={-34} rx={30} ry={36} fill={fur} {...o()} />
      <ellipse cx={0} cy={-28} rx={18} ry={24} fill={face} />
      {/* arms: left holds the branch, right waves */}
      <path d="M -24 -48 Q -38 -24 -30 -4" fill="none" stroke={OL} strokeWidth={14} strokeLinecap="round" />
      <path d="M -24 -48 Q -38 -24 -30 -4" fill="none" stroke={fur} strokeWidth={8} strokeLinecap="round" />
      <g transform={`rotate(${-wv} 24 -50)`}>
        <path d="M 24 -50 Q 40 -28 34 -8" fill="none" stroke={OL} strokeWidth={14} strokeLinecap="round" />
        <path d="M 24 -50 Q 40 -28 34 -8" fill="none" stroke={fur} strokeWidth={8} strokeLinecap="round" />
        <circle cx={34} cy={-6} r={7} fill={face} {...o(3)} />
      </g>
      {/* head */}
      <circle cx={-34} cy={-92} r={13} fill={fur} {...o()} />
      <circle cx={-34} cy={-92} r={7} fill={face} />
      <circle cx={34} cy={-92} r={13} fill={fur} {...o()} />
      <circle cx={34} cy={-92} r={7} fill={face} />
      <circle cx={0} cy={-94} r={34} fill={fur} {...o()} />
      <path d="M 0 -112 C -14 -124 -32 -110 -26 -94 C -36 -84 -30 -66 -16 -64 C -6 -60 6 -60 16 -64 C 30 -66 36 -84 26 -94 C 32 -110 14 -124 0 -112 Z" fill={face} {...o(3)} />
      <Eye x={-11} y={-96} r={7.5} shut={blinkShut} look={[0.2, 0.2]} />
      <Eye x={11} y={-96} r={7.5} shut={blinkShut} look={[0.2, 0.2]} />
      <ellipse cx={0} cy={-82} rx={3.5} ry={2.5} fill={furD} />
      <path d="M -9 -74 Q 0 -66 9 -74" fill="none" {...o(3)} />
    </g>
  );
};

/** A gentle chibi deer, side view facing right. bow 0..1 lowers the head (a polite nod). ~260 px tall at s 1. */
export const Deer: React.FC<{ s?: number; t?: number; bow?: number; flip?: boolean }> = ({ s = 1, t = 0, bow = 0, flip = false }) => {
  const fur = "#d9894a";
  const furD = "#b86c35";
  const cream = "#fbe3c4";
  const blinkShut = (t % 4.1) < 0.12;
  const tail = Math.sin(t * 2.4) * 8;
  const leg = (x: number, back = false) => (
    <g>
      <path d={`M ${x - 13} -96 L ${x - 11} -12 L ${x + 11} -12 L ${x + 13} -96 Z`} fill={back ? furD : fur} {...o()} />
      <path d={`M ${x - 12} -14 L ${x + 12} -14 L ${x + 11} 0 L ${x - 11} 0 Z`} fill="#4a2414" {...o(3)} />
    </g>
  );
  return (
    <g transform={`scale(${(flip ? -1 : 1) * s} ${s})`} filter="url(#lm-pop)">
      {leg(-40, true)}
      {leg(44, true)}
      <path transform={`rotate(${tail} -78 -150)`} d="M -78 -150 C -104 -160 -112 -138 -96 -126 C -88 -130 -80 -140 -78 -150 Z" fill={cream} {...o(3)} />
      <g transform={`rotate(${bow * 34} 56 -168)`}>
        <path d="M 30 -150 C 36 -210 56 -232 76 -240 L 108 -226 C 96 -206 92 -180 92 -140 Z" fill={fur} {...o()} />
        <path d="M 54 -170 C 60 -206 70 -220 84 -226 L 92 -214 C 80 -204 74 -186 74 -166 Z" fill={cream} opacity={0.85} />
      </g>
      {/* round body */}
      <path d="M -86 -142 C -88 -186 -40 -196 6 -194 C 52 -192 86 -178 86 -140 C 86 -104 60 -88 20 -88 L -40 -88 C -76 -90 -86 -112 -86 -142 Z" fill={fur} {...o()} />
      <path d="M -60 -96 C -20 -88 30 -88 62 -98 C 54 -112 -44 -114 -60 -96 Z" fill={cream} />
      {[[-46, -160], [-18, -150], [-58, -138], [12, -168], [-30, -176]].map(([x, y], i) => (
        <ellipse key={i} cx={x} cy={y} rx={8} ry={6} fill={cream} opacity={0.9} />
      ))}
      {leg(-22)}
      {leg(60)}
      {/* neck + head, nodding about the shoulder */}
      <g transform={`rotate(${bow * 34} 56 -168)`}>
        {/* ears */}
        <path d="M 74 -262 C 46 -276 40 -300 52 -306 C 64 -296 76 -282 84 -268 Z" fill={fur} {...o(3)} />
        <path d="M 70 -274 C 60 -284 56 -294 60 -298 C 68 -290 74 -282 78 -272 Z" fill="#f2a59a" />
        {/* little antlers */}
        <path d="M 96 -282 C 92 -302 98 -316 108 -324 M 98 -300 C 90 -308 86 -314 86 -322 M 114 -280 C 120 -298 130 -306 140 -310 M 124 -296 C 128 -306 126 -314 122 -320" fill="none" stroke="#8a5a32" strokeWidth={8} strokeLinecap="round" />
        {/* big round head + muzzle */}
        <path d="M 84 -292 C 110 -300 140 -290 156 -268 C 168 -250 164 -232 146 -228 C 126 -224 104 -228 88 -240 C 72 -252 68 -282 84 -292 Z" fill={fur} {...o()} />
        <path d="M 132 -250 C 148 -252 162 -244 162 -236 C 158 -230 148 -228 138 -232 Z" fill={cream} />
        <ellipse cx={159} cy={-250} rx={7} ry={6} fill="#3a160c" />
        <Eye x={114} y={-264} r={11} shut={blinkShut} look={[0.4, 0.2]} />
        <path d="M 102 -282 Q 114 -290 126 -282" fill="none" {...o(3)} />
        <ellipse cx={108} cy={-240} rx={9} ry={5} fill="#ff9a8a" opacity={0.6} />
        <path d="M 136 -234 Q 144 -228 152 -232" fill="none" {...o(2.5)} />
        <path d="M 106 -288 C 112 -304 128 -310 138 -304 C 128 -292 118 -286 106 -288 Z" fill={fur} {...o(3)} />
        <path d="M 114 -292 C 118 -300 126 -302 130 -300 C 126 -294 120 -292 114 -292 Z" fill="#f2a59a" />
      </g>
    </g>
  );
};

/** Milo's home: a cosy hole under arching tree roots, a leaf bed inside, a round-leaf door (open 0..1). Base centre at 0,0. */
export const MouseHole: React.FC<{ open?: number; s?: number }> = ({ open = 0, s = 1 }) => {
  const root = "#8a5230";
  const rootD = "#6a3a20";
  return (
    <g transform={`scale(${s})`}>
      {/* dark arch + the leaf bed inside */}
      <path d="M -100 0 C -104 -150 -60 -230 0 -232 C 60 -230 104 -150 100 0 Z" fill="#3a1d10" {...o()} />
      <ellipse cx={0} cy={-30} rx={72} ry={22} fill="#6cbf4a" stroke="#3f8a2e" strokeWidth={3} />
      <ellipse cx={-30} cy={-40} rx={26} ry={10} fill="#8fd65a" />
      <ellipse cx={34} cy={-46} rx={20} ry={9} fill="#ffcf6a" opacity={0.9} />
      {/* the round-leaf door, hinged on the left; open = swung to the side */}
      <g transform={`translate(-96 0) scale(${1 - 0.82 * open} 1) translate(96 0)`}>
        <path d="M -96 0 C -100 -150 -58 -226 0 -228 C 58 -226 100 -150 96 0 Z" fill="#57b947" {...o()} />
        <path d="M 0 -220 L 0 -6 M 0 -150 L -56 -110 M 0 -150 L 56 -110 M 0 -90 L -66 -50 M 0 -90 L 66 -50" stroke="#2f7a2a" strokeWidth={5} fill="none" strokeLinecap="round" />
        <circle cx={58} cy={-96} r={8} fill="#ffcf3d" {...o(3)} />
      </g>
      {/* arching roots over and around the hole */}
      <path d="M -170 6 C -150 -90 -130 -230 -40 -290 C 20 -320 110 -300 150 -220 C 180 -160 176 -60 190 6 L 140 6 C 128 -70 132 -170 92 -228 C 60 -268 -10 -270 -50 -232 C -110 -170 -110 -80 -120 6 Z" fill={root} {...o()} />
      <path d="M -40 -270 C 0 -290 70 -284 110 -244" stroke={rootD} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M -150 -40 C -140 -100 -128 -150 -100 -190" stroke={rootD} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -230 6 C -210 -20 -190 -24 -168 -10 M 186 -6 C 210 -26 236 -24 256 6" stroke={root} strokeWidth={16} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A little woven leaf basket (base centre at 0,0); `n` berries inside. */
export const LeafBasket: React.FC<{ n?: number; s?: number }> = ({ n = 0, s = 1 }) => {
  const cols = ["#e8344a", "#3e6ee8", "#e8344a", "#7a4ae8", "#3e6ee8"];
  const pos: [number, number][] = [[-26, -52], [0, -60], [26, -52], [-13, -66], [13, -68]];
  return (
    <g transform={`scale(${s})`}>
      {pos.slice(0, n).map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={14} fill={cols[i]} {...o(3)} />
          <circle cx={x - 4} cy={y - 5} r={4} fill="#ffffff" opacity={0.85} />
        </g>
      ))}
      <path d="M -50 -48 C -46 -10 -30 0 0 0 C 30 0 46 -10 50 -48 Z" fill="#c98a4a" {...o()} />
      <path d="M -46 -34 C -20 -26 20 -26 46 -34 M -40 -18 C -16 -12 16 -12 40 -18" stroke="#8a5a2a" strokeWidth={4} fill="none" />
      <path d="M -54 -50 C -30 -58 30 -58 54 -50" stroke="#57b947" strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -54 -50 C -30 -58 30 -58 54 -50" stroke={OL} strokeWidth={2} fill="none" opacity={0.5} />
    </g>
  );
};

/** One berry (centre origin). */
export const OneBerry: React.FC<{ color?: string; r?: number }> = ({ color = "#e8344a", r = 14 }) => (
  <g>
    <circle r={r} fill={color} {...o(3)} />
    <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.3} fill="#ffffff" opacity={0.85} />
  </g>
);

/** A little ladybird beetle (base centre). flip 0..1 = on its back (1) → upright (0); walk = seconds of leg cycle. */
export const Beetle: React.FC<{ s?: number; back?: number; t?: number; walk?: boolean }> = ({ s = 1, back = 0, t = 0, walk = false }) => {
  const legs = Math.sin(t * (back > 0.5 ? 16 : walk ? 12 : 0)) * 10;
  return (
    <g transform={`scale(${s}) translate(0 -24) rotate(${back * 180}) translate(0 ${back * 6})`} filter="url(#lm-pop)">
      {[-14, 0, 14].map((x, i) => (
        <path key={i} d={`M ${x} 10 l ${-6 + (i % 2 ? legs : -legs) * 0.4} 16 M ${x} 10 l ${6 + (i % 2 ? -legs : legs) * 0.4} 16`} stroke={OL} strokeWidth={3.5} strokeLinecap="round" />
      ))}
      <ellipse cx={0} cy={0} rx={26} ry={20} fill="#e8344a" {...o(3.5)} />
      <path d="M 0 -20 L 0 20" stroke={OL} strokeWidth={3} />
      {[[-12, -6], [12, -6], [-10, 8], [10, 8]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={4.5} fill="#2a140a" />
      ))}
      <circle cx={24} cy={-4} r={11} fill="#2a140a" {...o(2.5)} />
      <circle cx={27} cy={-7} r={3} fill="#ffffff" />
      <path d="M 30 -12 q 6 -10 12 -10 M 26 -14 q 2 -10 8 -12" stroke={OL} strokeWidth={2.5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A twig nest on the ground with a baby bird (peek 0..1 pops its head up) and a big leaf on top (off 0..1 slides it away). */
export const Nest: React.FC<{ s?: number; peek?: number; leafOff?: number; t?: number }> = ({ s = 1, peek = 0, leafOff = 0, t = 0 }) => {
  const chirp = peek > 0.9 ? Math.abs(Math.sin(t * 9)) : 0;
  return (
    <g transform={`scale(${s})`} filter="url(#lm-pop)">
      {/* baby bird */}
      <g transform={`translate(0 ${-30 - peek * 34})`}>
        <circle cx={0} cy={0} r={24} fill="#ffcf3d" {...o(3.5)} />
        <circle cx={-8} cy={-4} r={4} fill="#2a140a" />
        <circle cx={8} cy={-4} r={4} fill="#2a140a" />
        <circle cx={-7} cy={-6} r={1.4} fill="#fff" />
        <circle cx={9} cy={-6} r={1.4} fill="#fff" />
        <path d={`M -6 4 L 0 ${10 + chirp * 4} L 6 4 Z`} fill="#ff8b3d" {...o(2.5)} />
        {chirp > 0 && <path d="M -6 4 L 0 2 L 6 4" fill="#ff8b3d" {...o(2)} />}
        <path d="M -4 -24 q 4 -10 10 -6" stroke={OL} strokeWidth={3} fill="none" strokeLinecap="round" />
      </g>
      {/* nest bowl */}
      <path d="M -62 -30 C -60 6 -34 14 0 14 C 34 14 60 6 62 -30 Z" fill="#a8743e" {...o()} />
      <path d="M -58 -24 C -30 -16 30 -16 58 -24 M -50 -8 C -20 0 20 0 50 -8 M -40 -28 L -20 4 M 20 -28 L 36 2" stroke="#7a4e22" strokeWidth={4} fill="none" strokeLinecap="round" />
      {/* the leaf lying on top */}
      {leafOff < 1 && (
        <g transform={`translate(${leafOff * 150} ${-34 + leafOff * 30}) rotate(${leafOff * 60})`}>
          <path d="M -80 0 C -50 -40 50 -40 84 -2 C 50 30 -50 30 -80 0 Z" fill="#57b947" {...o()} />
          <path d="M -78 0 L 80 -2 M -30 0 L -46 -18 M 10 0 L -4 -20 M 44 -1 L 32 -16" stroke="#2f7a2a" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** A pile of fallen leaves with a rope end peeking out (the hidden net). Base centre at 0,0. */
export const LeafPile: React.FC<{ s?: number; scatter?: number; t?: number }> = ({ s = 1, scatter = 0, t = 0 }) => {
  const cols = ["#57b947", "#83ce55", "#d9a24a", "#c9733a", "#6fcf4c", "#a8c84a"];
  return (
    <g transform={`scale(${s})`}>
      {scatter < 0.05 && (
        <g>
          <path d="M 70 -10 C 110 -20 140 -12 160 -26 C 168 -30 176 -24 170 -18" stroke="#a07a42" strokeWidth={16} fill="none" strokeLinecap="round" />
          <path d="M 70 -10 C 110 -20 140 -12 160 -26 C 168 -30 176 -24 170 -18" stroke="#d9b072" strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M 162 -24 l 10 -10 M 166 -20 l 12 -4" stroke="#a07a42" strokeWidth={3} strokeLinecap="round" />
        </g>
      )}
      {Array.from({ length: 22 }, (_, i) => {
        const a = (i / 22) * Math.PI;
        const x0 = Math.cos(a) * (40 + (i % 5) * 18) * (i % 2 ? 1 : -1);
        const y0 = -6 - Math.abs(Math.sin(a)) * (10 + (i % 4) * 9);
        const fly = scatter * (180 + (i % 6) * 40);
        const x = x0 * (1 + scatter * 2.5);
        const y = y0 - fly + scatter * scatter * 260;
        return (
          <ellipse key={i} cx={x} cy={y} rx={26} ry={12} fill={cols[i % cols.length]} stroke="#40150e" strokeWidth={3} transform={`rotate(${(i * 47 + scatter * 400 + t * 0) % 360} ${x} ${y})`} />
        );
      })}
    </g>
  );
};
