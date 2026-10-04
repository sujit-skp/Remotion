import React from "react";
import { Pt, mix } from "../GaneshRace/theme";

// Grown-up cast for the adult version: realistic proportions, almond eyes, fine outlines.
export const LINE = "#24160f";
export const A = {
  shivaSkin: "#5f8fd8",
  shivaShade: "#4a74b8",
  parvatiSkin: "#e6b088",
  parvatiShade: "#cc9168",
  ganeshSkin: "#e2926a",
  ganeshShade: "#c4744f",
  ganeshEar: "#eeac8c",
  kartikSkin: "#dba275",
  hair: "#1d1411",
  gold: "#e8b73a",
  goldDark: "#b9861c",
  red: "#b82632",
  saree: "#b3213a",
  silk: "#e3a02a",
  ivory: "#f3e8d0",
  tiger: "#e08a34",
  snake: "#2f8a4e",
};

export const lerpPt = (a: Pt, b: Pt, u: number): Pt => [mix(a[0], b[0], u), mix(a[1], b[1], u)];

const quad = (a: Pt, b: Pt, wa: number, wb: number) => {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const l = Math.max(Math.hypot(dx, dy), 0.001);
  const nx = (-dy / l) * 0.5;
  const ny = (dx / l) * 0.5;
  return `M${a[0] + nx * wa} ${a[1] + ny * wa} L${b[0] + nx * wb} ${b[1] + ny * wb} L${b[0] - nx * wb} ${b[1] - ny * wb} L${a[0] - nx * wa} ${a[1] - ny * wa}Z`;
};

// A tapered limb through several points, outlined as one seamless shape
export const Chain: React.FC<{ readonly pts: Pt[]; readonly ws: number[]; readonly color: string; readonly o?: number }> = ({ pts, ws, color, o = 2.6 }) => {
  const segs = pts.slice(0, -1).map((p, i) => quad(p, pts[i + 1], ws[i], ws[i + 1]));
  return (
    <g>
      {segs.map((d, i) => (
        <path key={`o${i}`} d={d} fill={LINE} stroke={LINE} strokeWidth={o * 2} strokeLinejoin="round" />
      ))}
      {pts.map((p, i) => (
        <circle key={`oc${i}`} cx={p[0]} cy={p[1]} r={ws[i] / 2 + o} fill={LINE} />
      ))}
      {segs.map((d, i) => (
        <path key={`f${i}`} d={d} fill={color} />
      ))}
      {pts.map((p, i) => (
        <circle key={`fc${i}`} cx={p[0]} cy={p[1]} r={ws[i] / 2} fill={color} />
      ))}
    </g>
  );
};

// Almond-shaped eye. open 0..1, look -1..1 horizontally. closed = meditative downward lid.
export const Almond: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly open?: number; readonly look?: number; readonly closed?: boolean; readonly kajal?: boolean; readonly flip?: boolean }> = ({
  x,
  y,
  w,
  open = 1,
  look = 0,
  closed = false,
  kajal = false,
  flip = false,
}) => {
  const h = w * 0.42 * open;
  const s = flip ? -1 : 1;
  if (closed || open < 0.25) {
    return (
      <g>
        <path d={`M${x - w / 2} ${y} Q${x} ${y + w * 0.28} ${x + w / 2} ${y}`} stroke={LINE} strokeWidth={w * 0.13} fill="none" strokeLinecap="round" />
        <path d={`M${x - w * 0.3} ${y + w * 0.2} l${-w * 0.06} ${w * 0.12} M${x} ${y + w * 0.24} l0 ${w * 0.13} M${x + w * 0.3} ${y + w * 0.2} l${w * 0.06} ${w * 0.12}`} stroke={LINE} strokeWidth={w * 0.06} strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g>
      <path d={`M${x - w / 2} ${y} Q${x} ${y - h * 1.3} ${x + w / 2} ${y} Q${x} ${y + h} ${x - w / 2} ${y}Z`} fill="#fbf6ee" />
      <circle cx={x + look * w * 0.18} cy={y - h * 0.05} r={Math.min(w * 0.2, h * 0.75)} fill="#3a2418" />
      <circle cx={x + look * w * 0.18} cy={y - h * 0.05} r={Math.min(w * 0.1, h * 0.4)} fill="#0e0907" />
      <path d={`M${x - w / 2} ${y} Q${x} ${y - h * 1.3} ${x + w / 2} ${y}`} stroke={LINE} strokeWidth={w * 0.12} fill="none" strokeLinecap="round" />
      {kajal && <path d={`M${x + (s * w) / 2} ${y} l${s * w * 0.22} ${-w * 0.12}`} stroke={LINE} strokeWidth={w * 0.1} strokeLinecap="round" />}
      <path d={`M${x - w * 0.42} ${y + h * 0.35} Q${x} ${y + h * 1.1} ${x + w * 0.42} ${y + h * 0.35}`} stroke={LINE} strokeWidth={w * 0.05} fill="none" opacity={0.7} />
    </g>
  );
};

const Brow: React.FC<{ readonly x: number; readonly y: number; readonly w: number; readonly lift?: number }> = ({ x, y, w, lift = 0 }) => (
  <path d={`M${x - w / 2} ${y + 2} Q${x} ${y - w * 0.28 - lift} ${x + w / 2} ${y}`} stroke={LINE} strokeWidth={w * 0.13} fill="none" strokeLinecap="round" />
);

const Beads: React.FC<{ readonly from: Pt; readonly mid: Pt; readonly to: Pt; readonly n: number; readonly r: number; readonly color: string }> = ({ from, mid, to, n, r, color }) => (
  <g>
    {new Array(n).fill(true).map((_, i) => {
      const u = i / (n - 1);
      const x = (1 - u) * (1 - u) * from[0] + 2 * (1 - u) * u * mid[0] + u * u * to[0];
      const y = (1 - u) * (1 - u) * from[1] + 2 * (1 - u) * u * mid[1] + u * u * to[1];
      return <circle key={i} cx={x} cy={y} r={r} fill={color} stroke={LINE} strokeWidth={1.2} />;
    })}
  </g>
);

// Open palm facing the viewer (abhaya mudra), wrist at (x,y)
const BlessHand: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly color: string }> = ({ x, y, s, color }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path
      d="M-11 4 C-13 -8 -13 -16 -12 -26 C-12 -30 -7 -30 -7 -26 L-7 -16 L-5 -34 C-5 -38 0 -38 0 -34 L0 -16 L3 -33 C3 -37 8 -37 8 -33 L7 -15 L11 -27 C12 -31 16 -30 15 -26 L12 -8 C14 -10 18 -8 16 -4 C13 2 8 8 2 9 C-4 10 -10 8 -11 4Z"
      fill={color}
      stroke={LINE}
      strokeWidth={2.2}
      strokeLinejoin="round"
    />
  </g>
);

// ============ Shiva: seated yogi. Origin = seat centre under him. ============
export const AdultShiva: React.FC<{ readonly t: number; readonly bless: number }> = ({ t, bless }) => {
  const br = Math.sin(t * 1.8) * 1.5;
  const hand = lerpPt([104, -70], [120, -236], bless);
  const elbow = lerpPt([116, -136], [138, -150], bless);
  return (
    <g>
      {/* Trishul with damaru */}
      <g transform="translate(-172 0)">
        <Chain pts={[[0, 14], [0, -440]]} ws={[7, 7]} color="#8a5d34" o={2} />
        <path d="M-34 -448 Q-40 -404 0 -402 Q40 -404 34 -448 M0 -402 L0 -470" stroke={LINE} strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d="M-34 -448 Q-40 -404 0 -402 Q40 -404 34 -448 M0 -402 L0 -470" stroke="#d8dce4" strokeWidth={5.5} fill="none" strokeLinecap="round" />
        {[-34, 0, 34].map((x) => (
          <path key={x} d={`M${x - 6} ${x === 0 ? -468 : -446} L${x} ${x === 0 ? -492 : -468} L${x + 6} ${x === 0 ? -468 : -446}Z`} fill="#d8dce4" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
        ))}
        <path d="M-10 -392 L10 -392" stroke={A.red} strokeWidth={5} />
        <g transform={`translate(0 -384) rotate(${Math.sin(t * 2.4) * 10})`}>
          <path d="M0 0 L6 26" stroke={A.red} strokeWidth={2.5} />
          <g transform="translate(8 38) rotate(90)">
            <path d="M-16 -11 L16 11 L16 -11 L-16 11Z" fill="#b07a4c" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
          </g>
        </g>
      </g>
      {/* Long locks behind the shoulders */}
      <path d="M-30 -318 C-76 -300 -92 -250 -98 -196 C-100 -170 -92 -150 -84 -140 L-64 -150 C-72 -196 -62 -262 -26 -290Z" fill={A.hair} stroke={LINE} strokeWidth={2.4} />
      <path d="M30 -318 C76 -300 92 -250 98 -196 C100 -170 92 -150 84 -140 L64 -150 C72 -196 62 -262 26 -290Z" fill={A.hair} stroke={LINE} strokeWidth={2.4} />
      {/* Crossed legs in tiger skin, soles resting on the thighs */}
      <path d="M-146 -6 C-156 -42 -124 -74 -62 -76 L62 -76 C124 -74 156 -42 146 -6 C84 10 -84 10 -146 -6Z" fill={A.tiger} stroke={LINE} strokeWidth={2.8} />
      {[-118, -84, -40, 20, 64, 108].map((x, i) => (
        <path key={x} d={`M${x} ${-66 + (i % 2) * 8} q${6 + (i % 3) * 3} 16 ${-4} 34`} stroke="#3b1f0e" strokeWidth={5} strokeLinecap="round" fill="none" />
      ))}
      <path d="M-146 -6 C-84 10 84 10 146 -6" stroke="#f3c27a" strokeWidth={3} fill="none" opacity={0.6} />
      <ellipse cx={-54} cy={-58} rx={28} ry={10} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.4} transform="rotate(12 -54 -58)" />
      <ellipse cx={56} cy={-60} rx={28} ry={10} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.4} transform="rotate(-12 56 -60)" />
      <g transform={`translate(0 ${br})`}>
        {/* Torso: broad shoulders, narrow waist */}
        <path d="M-50 -64 C-58 -112 -80 -172 -90 -214 Q-62 -236 -22 -240 L22 -240 Q62 -236 90 -214 C80 -172 58 -112 50 -64Z" fill={A.shivaSkin} stroke={LINE} strokeWidth={2.8} strokeLinejoin="round" />
        <path d="M-62 -184 Q-34 -162 -4 -178 M62 -184 Q34 -162 4 -178" stroke={A.shivaShade} strokeWidth={3} fill="none" strokeLinecap="round" />
        <path d="M0 -168 L0 -104 M-18 -138 Q0 -132 18 -138 M-16 -116 Q0 -110 16 -116" stroke={A.shivaShade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <circle cx={0} cy={-90} r={3} fill={A.shivaShade} />
        <path d="M-60 -226 Q-10 -150 44 -68" stroke="#f4ecd8" strokeWidth={2.4} fill="none" />
        <Beads from={[-34, -236]} mid={[0, -60]} to={[34, -236]} n={24} r={4.2} color="#7a3f1c" />
        {/* Arms */}
        <Chain pts={[[-84, -212], [-114, -134], [-102, -70]]} ws={[32, 25, 19]} color={A.shivaSkin} />
        <circle cx={-102} cy={-66} r={11} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.4} />
        <circle cx={-96} cy={-60} r={4} fill="none" stroke={LINE} strokeWidth={2} />
        <Chain pts={[[84, -212], elbow, hand]} ws={[32, 25, 19]} color={A.shivaSkin} />
        {bless > 0.4 ? <BlessHand x={hand[0]} y={hand[1]} s={1.15} color={A.shivaSkin} /> : <circle cx={hand[0]} cy={hand[1] + 4} r={11} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.4} />}
        {[
          [-99, -176],
          [99, -176],
        ].map(([x, y]) => (
          <ellipse key={x} cx={x} cy={y} rx={17} ry={5} fill="#7a3f1c" stroke={LINE} strokeWidth={1.6} transform={`rotate(${x < 0 ? 70 : -70} ${x} ${y})`} />
        ))}
        {/* Neck and the cobra */}
        <rect x={-15} y={-266} width={30} height={34} fill={A.shivaSkin} />
        <path d="M-36 -244 Q0 -222 36 -244" stroke={LINE} strokeWidth={16} fill="none" strokeLinecap="round" />
        <path d="M-36 -244 Q0 -222 36 -244" stroke={A.snake} strokeWidth={11} fill="none" strokeLinecap="round" />
        <g transform={`rotate(${Math.sin(t * 1.6) * 3} 40 -244)`}>
          <path d="M38 -244 C52 -252 56 -268 56 -284" stroke={LINE} strokeWidth={15} fill="none" strokeLinecap="round" />
          <path d="M38 -244 C52 -252 56 -268 56 -284" stroke={A.snake} strokeWidth={10} fill="none" strokeLinecap="round" />
          <path d="M40 -290 C30 -312 44 -334 57 -334 C70 -334 84 -312 74 -290 Q57 -280 40 -290Z" fill={A.snake} stroke={LINE} strokeWidth={2.4} />
          <path d="M50 -306 Q57 -300 64 -306" stroke="#a9d9a0" strokeWidth={2.4} fill="none" />
          <circle cx={52} cy={-318} r={1.8} fill={LINE} />
          <circle cx={62} cy={-318} r={1.8} fill={LINE} />
        </g>
        {/* Head */}
        <ellipse cx={-33} cy={-294} rx={7} ry={12} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.2} />
        <ellipse cx={33} cy={-294} rx={7} ry={12} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.2} />
        <ellipse cx={0} cy={-294} rx={33} ry={41} fill={A.shivaSkin} stroke={LINE} strokeWidth={2.8} />
        <circle cx={-36} cy={-272} r={9} fill="none" stroke={A.gold} strokeWidth={3.5} />
        <circle cx={36} cy={-272} r={9} fill="none" stroke={A.gold} strokeWidth={3.5} />
        {[-326, -321, -316].map((y) => (
          <path key={y} d={`M-22 ${y} Q0 ${y - 4} 22 ${y}`} stroke="#f7f2e4" strokeWidth={2.4} fill="none" strokeLinecap="round" />
        ))}
        <path d="M0 -330 Q3 -324 0 -318 Q-3 -324 0 -330Z" fill="#c8202e" />
        <Brow x={-14} y={-306} w={18} />
        <Brow x={14} y={-306} w={18} />
        <Almond x={-14} y={-296} w={16} closed />
        <Almond x={14} y={-296} w={16} closed />
        <path d="M-1 -294 Q-5 -282 -2 -278 Q2 -276 6 -279" stroke={A.shivaShade} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d="M-9 -267 Q0 -262 9 -267" stroke={LINE} strokeWidth={2.4} fill="none" strokeLinecap="round" />
        <path d="M-5 -263 Q0 -260 5 -263" stroke={A.shivaShade} strokeWidth={2} fill="none" strokeLinecap="round" />
        {/* Hair cap and tall jata */}
        <path d="M-34 -300 C-36 -348 36 -348 34 -300 C30 -324 16 -334 0 -334 C-16 -334 -30 -324 -34 -300Z" fill={A.hair} stroke={LINE} strokeWidth={2.4} />
        <path d="M-26 -336 C-38 -372 -24 -404 0 -420 C24 -404 38 -372 26 -336Z" fill={A.hair} stroke={LINE} strokeWidth={2.4} />
        <path d="M-12 -346 Q-18 -372 -6 -400 M8 -346 Q14 -376 4 -404" stroke="#3a2a22" strokeWidth={2.4} fill="none" />
        <path d="M-27 -350 Q0 -340 27 -350" stroke="#7a3f1c" strokeWidth={5} fill="none" strokeLinecap="round" />
        <path d="M18 -392 A17 17 0 1 0 34 -366 A12 12 0 1 1 18 -392Z" fill="#fff6d8" stroke={LINE} strokeWidth={2} />
        {new Array(8).fill(true).map((_, i) => {
          const p = (((t * 0.8 + i / 8) % 1) + 1) % 1;
          return <circle key={i} cx={-4 - p * 40} cy={-424 - 30 * p + 60 * p * p} r={3.2 - p * 1.4} fill="#9fdcff" opacity={1 - p * 0.7} />;
        })}
      </g>
    </g>
  );
};

// ============ Parvati: seated, graceful. Origin = seat centre under her. ============
export const AdultParvati: React.FC<{ readonly t: number; readonly bless: number; readonly look?: number; readonly open?: number }> = ({ t, bless, look = 0, open = 1 }) => {
  const br = Math.sin(t * 1.8 + 1) * 1.4;
  const hand = lerpPt([40, -70], [96, -222], bless);
  const elbow = lerpPt([66, -128], [110, -140], bless);
  return (
    <g>
      {/* Hair falling behind */}
      <path d="M-30 -300 C-62 -270 -66 -200 -58 -140 L58 -140 C66 -200 62 -270 30 -300Z" fill={A.hair} stroke={LINE} strokeWidth={2.4} />
      {/* Saree over folded legs, pleats fanning forward */}
      <path d="M-132 -6 C-142 -40 -110 -70 -52 -72 L52 -72 C110 -70 142 -40 132 -6 C76 10 -76 10 -132 -6Z" fill={A.saree} stroke={LINE} strokeWidth={2.8} />
      {[-24, -12, 0, 12, 24].map((x) => (
        <path key={x} d={`M${x * 0.6} -70 L${x * 1.6} 2`} stroke="#8e1a2e" strokeWidth={2.4} />
      ))}
      <path d="M-132 -6 C-76 10 76 10 132 -6" stroke={A.gold} strokeWidth={6} fill="none" strokeLinecap="round" />
      <path d="M-128 -14 C-74 0 74 0 128 -14" stroke={A.goldDark} strokeWidth={1.6} fill="none" />
      <g transform={`translate(0 ${br})`}>
        {/* Torso: blouse and the pallu across it */}
        <path d="M-40 -64 C-44 -104 -54 -164 -58 -202 Q-34 -218 -12 -220 L12 -220 Q34 -218 58 -202 C54 -164 44 -104 40 -64Z" fill={A.parvatiSkin} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-50 -196 Q0 -178 50 -196 L46 -154 Q0 -140 -46 -154Z" fill="#8e1a2e" stroke={LINE} strokeWidth={2.2} />
        <path d="M-58 -202 L-24 -214 L48 -66 L22 -60 Z" fill={A.saree} stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-24 -214 L48 -66" stroke={A.gold} strokeWidth={4} />
        <path d="M-58 -202 C-74 -170 -80 -130 -76 -90" stroke={A.saree} strokeWidth={14} fill="none" strokeLinecap="round" />
        {/* Arms: left hand holds a lotus in her lap, right hand later blesses */}
        <Chain pts={[[-52, -196], [-74, -130], [-40, -78]]} ws={[20, 16, 13]} color={A.parvatiSkin} />
        <g transform="translate(-36 -86)">
          <path d="M0 0 L-4 -26" stroke="#3f7a3a" strokeWidth={2.4} />
          {[-40, -15, 15, 40].map((r) => (
            <path key={r} transform={`translate(-4 -26) rotate(${r})`} d="M0 0 C-6 -8 -4 -18 0 -22 C4 -18 6 -8 0 0Z" fill="#f29ab8" stroke={LINE} strokeWidth={1.4} />
          ))}
        </g>
        <Chain pts={[[52, -196], elbow, hand]} ws={[20, 16, 13]} color={A.parvatiSkin} />
        {bless > 0.4 ? <BlessHand x={hand[0]} y={hand[1]} s={0.9} color={A.parvatiSkin} /> : <circle cx={hand[0]} cy={hand[1] + 3} r={8} fill={A.parvatiSkin} stroke={LINE} strokeWidth={2} />}
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <ellipse cx={sd * 58} cy={-94} rx={9} ry={3} fill={A.gold} stroke={LINE} strokeWidth={1.2} />
            <ellipse cx={sd * 58} cy={-100} rx={9} ry={3} fill={A.red} stroke={LINE} strokeWidth={1.2} />
          </g>
        ))}
        {/* Neck and layered necklaces */}
        <rect x={-11} y={-246} width={22} height={30} fill={A.parvatiSkin} />
        <path d="M-22 -218 Q0 -200 22 -218" stroke={A.gold} strokeWidth={4} fill="none" />
        <path d="M-28 -214 Q0 -180 28 -214" stroke={A.gold} strokeWidth={3} fill="none" />
        <circle cx={0} cy={-196} r={5} fill={A.red} stroke={A.gold} strokeWidth={2.4} />
        {/* Head */}
        <ellipse cx={0} cy={-270} rx={28} ry={35} fill={A.parvatiSkin} stroke={LINE} strokeWidth={2.6} />
        <path d="M-12 -250 Q0 -244 12 -250" stroke={A.parvatiShade} strokeWidth={1.6} fill="none" />
        <Brow x={-12} y={-282} w={15} lift={1} />
        <Brow x={12} y={-282} w={15} lift={1} />
        <Almond x={-12} y={-272} w={14} open={open} look={look} kajal flip />
        <Almond x={12} y={-272} w={14} open={open} look={look} kajal />
        <path d="M-1 -270 Q-4 -260 -1 -256 Q2 -255 4 -257" stroke={A.parvatiShade} strokeWidth={2} fill="none" strokeLinecap="round" />
        <circle cx={-5} cy={-256} r={3.5} fill="none" stroke={A.gold} strokeWidth={1.6} />
        <path d="M-7 -247 Q0 -243 7 -247 Q0 -240 -7 -247Z" fill="#b3263b" />
        <circle cx={0} cy={-290} r={3} fill="#c8202e" />
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <path d={`M${sd * 28} -262 L${sd * 30} -250`} stroke={A.gold} strokeWidth={2} />
            <path d={`M${sd * 30 - 6} -250 Q${sd * 30} -258 ${sd * 30 + 6} -250 L${sd * 30 + 4} -242 L${sd * 30 - 4} -242Z`} fill={A.gold} stroke={LINE} strokeWidth={1.2} />
          </g>
        ))}
        {/* Hair framing the face, parting with sindoor */}
        <path d="M-30 -270 C-34 -314 34 -314 30 -270 C26 -292 12 -302 0 -300 C-12 -302 -26 -292 -30 -270Z" fill={A.hair} stroke={LINE} strokeWidth={2.2} />
        <path d="M0 -300 L0 -310" stroke="#c8202e" strokeWidth={2.4} />
        {/* Tall mukut */}
        <path d="M-30 -300 L-34 -334 L-20 -326 L-14 -354 L0 -378 L14 -354 L20 -326 L34 -334 L30 -300 Q0 -310 -30 -300Z" fill={A.gold} stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-26 -312 Q0 -320 26 -312" stroke={A.goldDark} strokeWidth={2.4} fill="none" />
        <circle cx={0} cy={-326} r={5} fill={A.red} stroke={LINE} strokeWidth={1.4} />
        <circle cx={-14} cy={-318} r={3} fill="#2f8a4e" />
        <circle cx={14} cy={-318} r={3} fill="#2f8a4e" />
        <circle cx={0} cy={-380} r={4} fill={A.gold} stroke={LINE} strokeWidth={1.4} />
      </g>
    </g>
  );
};
