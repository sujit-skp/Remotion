// Shared Cucu Adventures cast (from Story 8, reused from Story 9 on): Milo, Sunny, Pebble, Queen Rosie, Ollie, Bramble.
// Story 8 cast, traced from the user's reference images (Stories/8 TheAntAndTheGrasshopper/RefCharImgaes/1–6.png).
// Each character is drawn in its reference image's own pixel coordinates (so the proportions match the art),
// then scaled so that s = 1 is 400 px tall, origin at the feet. A soft white rim (pop filter) sits outside the scale,
// so it is the same width for every character.
import React from "react";
import { A, blend, blink, ink, ln } from "./theme";

const POP = "url(#an-pop)";
export const AntPopDefs: React.FC = () => (
  <defs>
    <filter id="an-pop" x="-20%" y="-20%" width="140%" height="140%">
      <feMorphology in="SourceAlpha" operator="dilate" radius={5} result="grow" />
      <feGaussianBlur in="grow" stdDeviation={1.5} result="soft" />
      <feFlood floodColor="#ffffff" floodOpacity={0.9} />
      <feComposite in2="soft" operator="in" result="rim" />
      <feMerge>
        <feMergeNode in="rim" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <radialGradient id="an-berry" cx="38%" cy="34%" r="70%">
      <stop offset="0%" stopColor="#fffbe0" />
      <stop offset="45%" stopColor="#ffd84a" />
      <stop offset="100%" stopColor="#f59e0b" />
    </radialGradient>
    <radialGradient id="an-glow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stopColor="#fff3b0" stopOpacity={0.95} />
      <stop offset="100%" stopColor="#fff3b0" stopOpacity={0} />
    </radialGradient>
  </defs>
);

/** Ref-space frame: (cx, feet) of the drawing in its reference image, H = its height there. */
export const Rig: React.FC<{ s: number; cx: number; feet: number; H: number; children: React.ReactNode }> = ({ s, cx, feet, H, children }) => (
  <g filter={POP}>
    <g transform={`scale(${(s * 400) / H}) translate(${-cx} ${-feet})`}>{children}</g>
  </g>
);

/** A limb: a round-capped stroke with an outline in a deep shade of its colour. */
export const Limb: React.FC<{ d: string; w: number; fill: string; o: number }> = ({ d, w, fill, o }) => (
  <>
    <path d={d} fill="none" stroke={ink(fill, 0.4)} strokeWidth={w + 2 * o} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
  </>
);

/** A glossy cartoon eye: optional coloured ring, white, iris, two highlights. */
export const Eye: React.FC<{ x: number; y: number; r: number; iris: string; ring?: string; look?: [number, number]; o: number; closed?: boolean }> = ({
  x,
  y,
  r,
  iris,
  ring,
  look = [0, 0],
  o,
  closed = false,
}) => {
  if (closed) return <path d={`M ${x - r} ${y} Q ${x} ${y + r * 0.7} ${x + r} ${y}`} fill="none" stroke={ink(iris, 0.9)} strokeWidth={o * 1.6} strokeLinecap="round" />;
  const ix = x + look[0] * r * 0.2;
  const iy = y + look[1] * r * 0.2;
  return (
    <g>
      {ring && <circle cx={x} cy={y} r={r * 1.27} fill={ring} {...ln(ring, o * 0.7)} />}
      <circle cx={x} cy={y} r={r} fill={A.white} {...ln(A.white, o * 0.8)} />
      <circle cx={ix} cy={iy} r={r * 0.82} fill={iris} />
      <circle cx={ix + r * 0.28} cy={iy - r * 0.3} r={r * 0.25} fill={A.white} />
      <circle cx={ix - r * 0.25} cy={iy + r * 0.32} r={r * 0.11} fill={A.white} />
    </g>
  );
};

/** Smile when quiet; an open talking mouth (height follows `talk` 0..1) while speaking. */
export const Mouth: React.FC<{ x: number; y: number; w: number; talk: number; col: string; lw: number }> = ({ x, y, w, talk, col, lw }) =>
  talk > 0.05 ? (
    <g>
      <path d={`M ${x - w / 2} ${y} Q ${x} ${y + w * 0.12} ${x + w / 2} ${y} Q ${x + w * 0.3} ${y + w * (0.22 + 0.5 * talk)} ${x} ${y + w * (0.24 + 0.52 * talk)} Q ${x - w * 0.3} ${y + w * (0.22 + 0.5 * talk)} ${x - w / 2} ${y} Z`} fill="#8a2a24" stroke={col} strokeWidth={lw} strokeLinejoin="round" />
      <ellipse cx={x} cy={y + w * (0.16 + 0.4 * talk)} rx={w * 0.2} ry={w * 0.07 * (0.5 + talk)} fill="#ff8a8a" />
    </g>
  ) : (
    <path d={`M ${x - w / 2} ${y} Q ${x} ${y + w * 0.66} ${x + w / 2} ${y}`} fill="none" stroke={col} strokeWidth={lw} strokeLinecap="round" />
  );

/** Acting inputs shared by the cast: t = seconds (blink, idle), talk = mouth 0..1, look = pupils, arms in degrees (+ = raise). */
export type Act = { t?: number; talk?: number; look?: [number, number]; armL?: number; armR?: number; seed?: number };

/** A glowing golden honey-berry (centre origin). */
export const Berry: React.FC<{ r?: number; glow?: number }> = ({ r = 40, glow = 1 }) => (
  <g>
    {glow > 0 && <circle r={r * 2} fill="url(#an-glow)" opacity={glow} />}
    <circle r={r} fill="url(#an-berry)" {...ln(A.berry, r * 0.08)} />
    <ellipse cx={-r * 0.32} cy={-r * 0.38} rx={r * 0.22} ry={r * 0.14} fill="#ffffff" opacity={0.85} transform={`rotate(-30 ${-r * 0.32} ${-r * 0.38})`} />
    <path d={`M 0 ${-r * 0.92} q ${r * 0.1} ${-r * 0.3} ${r * 0.35} ${-r * 0.36}`} fill="none" stroke="#7a4a1e" strokeWidth={r * 0.1} strokeLinecap="round" />
    <path d={`M ${r * 0.08} ${-r * 1.1} q ${r * 0.4} ${-r * 0.3} ${r * 0.62} ${-r * 0.02} q ${-r * 0.3} ${r * 0.24} ${-r * 0.62} ${r * 0.02} Z`} fill="#5ccf4a" {...ln("#5ccf4a", r * 0.05)} />
  </g>
);

// ---------------------------------------------------------------- Sunny the grasshopper (ref 1.png)
export const Sunny: React.FC<{ s?: number; fiddle?: boolean; play?: number } & Act> = ({ s = 1, fiddle = true, play = 0, t = 0.5, talk = 0, look = [0.2, 0.2], armL = 0, armR = 0, seed = 2 }) => {
  const o = 10;
  const shut = blink(t, seed) < 0.3;
  const saw = play * Math.sin(t * 9) * 14;
  const dk = ink(A.hopper, 0.4);
  return (
    <Rig s={s} cx={965} feet={1860} H={1720}>
      <AntPopDefs />
      {/* antennae */}
      <Limb d="M 885 445 C 860 300 800 170 720 170 C 680 170 662 192 656 210" w={22} fill={A.hopper} o={o} />
      <Limb d="M 1045 445 C 1070 300 1130 170 1210 170 C 1250 170 1268 192 1274 210" w={22} fill={A.hopper} o={o} />
      <circle cx={642} cy={240} r={40} fill={A.hopper} {...ln(A.hopper, o)} />
      <circle cx={1288} cy={240} r={40} fill={A.hopper} {...ln(A.hopper, o)} />
      {/* thin see-through wings behind the body */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${965 + sd * 120} 930) rotate(${-sd * 24})${sd === 1 ? " scale(-1 1)" : ""}`}>
          <path d="M 0 0 C -130 70 -190 360 -130 560 C -90 630 -20 610 -6 540 C 14 380 26 160 0 0 Z" fill="#e8fbff" fillOpacity={0.5} stroke="#8fc9a6" strokeOpacity={0.9} strokeWidth={6} />
          <path d="M -20 50 C -80 200 -100 380 -70 540 M -40 220 C -70 260 -90 300 -100 340" fill="none" stroke="#8fc9a6" strokeOpacity={0.7} strokeWidth={4} />
        </g>
      ))}
      {/* thighs + hind legs */}
      <ellipse cx={842} cy={1440} rx={72} ry={108} transform="rotate(-14 842 1440)" fill={A.hopperThigh} {...ln(A.hopperThigh, o)} />
      <ellipse cx={1088} cy={1440} rx={72} ry={108} transform="rotate(14 1088 1440)" fill={A.hopperThigh} {...ln(A.hopperThigh, o)} />
      <Limb d="M 765 1215 L 672 1475 L 800 1808" w={36} fill={A.hopper} o={o} />
      <Limb d="M 1165 1215 L 1258 1475 L 1130 1808" w={36} fill={A.hopper} o={o} />
      <ellipse cx={752} cy={1830} rx={78} ry={24} fill={A.hopper} {...ln(A.hopper, o)} />
      <ellipse cx={1178} cy={1830} rx={78} ry={24} fill={A.hopper} {...ln(A.hopper, o)} />
      {/* lower arms */}
      <Limb d="M 785 1060 L 700 1165 L 548 1215" w={30} fill={A.hopper} o={o} />
      <ellipse cx={512} cy={1222} rx={42} ry={30} fill={A.hopper} {...ln(A.hopper, o)} />
      <Limb d="M 1145 1060 L 1232 1160 L 1312 1180" w={30} fill={A.hopper} o={o} />
      {/* neck (joins the head to the body, under the scarf) */}
      <rect x={885} y={780} width={160} height={190} rx={40} fill={A.hopper} {...ln(A.hopper, o)} />
      {/* body + belly */}
      <ellipse cx={965} cy={1180} rx={196} ry={276} fill={A.hopper} {...ln(A.hopper, o)} />
      <ellipse cx={965} cy={1168} rx={160} ry={262} fill={A.hopperBelly} {...ln(A.hopperBelly, o * 0.8)} />
      {[1050, 1175, 1295, 1390].map((y, i) => (
        <path key={y} d={`M ${830 + i * 12} ${y} Q 965 ${y + 28} ${1100 - i * 12} ${y}`} fill="none" stroke={ink(A.hopperBelly, 0.72)} strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* scarf */}
      <path d="M 1018 925 L 1108 932 L 1122 1148 L 1012 1140 Z" fill={A.scarf} {...ln(A.scarf, o)} />
      {[1030, 1052, 1074, 1096].map((x) => (
        <path key={x} d={`M ${x} 1145 L ${x - 4} 1178`} stroke={ink(A.scarf, 0.6)} strokeWidth={6} strokeLinecap="round" />
      ))}
      <path d="M 762 786 Q 965 858 1168 786 Q 1200 868 1156 930 Q 965 995 784 930 Q 738 866 762 786 Z" fill={A.scarf} {...ln(A.scarf, o)} />
      <path d="M 792 880 Q 850 900 866 896 M 1098 876 Q 1130 870 1144 860" fill="none" stroke={ink(A.scarf, 0.6)} strokeWidth={6} strokeLinecap="round" />
      {/* head */}
      <ellipse cx={965} cy={620} rx={262} ry={218} fill={A.hopper} {...ln(A.hopper, o)} />
      <path d="M 735 700 Q 965 860 1195 700" fill="none" stroke={ink(A.hopper, 0.86)} strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      <Eye x={830} y={625} r={52} iris={A.hopperIris} ring={A.hopperRing} o={o} look={look} closed={shut} />
      <Eye x={1100} y={625} r={52} iris={A.hopperIris} ring={A.hopperRing} o={o} look={look} closed={shut} />
      <path d="M 790 522 Q 815 506 842 516" fill="none" stroke={dk} strokeWidth={13} strokeLinecap="round" />
      <path d="M 1088 516 Q 1115 506 1140 522" fill="none" stroke={dk} strokeWidth={13} strokeLinecap="round" />
      <ellipse cx={806} cy={726} rx={40} ry={20} fill="#d4ea86" />
      <ellipse cx={1124} cy={726} rx={40} ry={20} fill="#d4ea86" />
      <Mouth x={965} y={690} w={122} talk={talk} col={dk} lw={10} />
      <path d="M 894 680 Q 900 696 912 694 M 1036 680 Q 1030 696 1018 694" fill="none" stroke={dk} strokeWidth={8} strokeLinecap="round" />
      {/* upper arms: bow (left), fiddle (right) */}
      <g transform={`rotate(${armL + saw} 800 960)`}>
      <Limb d="M 800 960 L 662 1020 L 505 935" w={30} fill={A.hopper} o={o} />
      {fiddle && (
        <g>
          <line x1={432} y1={720} x2={502} y2={1022} stroke={ink(A.bow, 0.5)} strokeWidth={26} strokeLinecap="round" />
          <line x1={432} y1={720} x2={502} y2={1022} stroke={A.bow} strokeWidth={14} strokeLinecap="round" />
          <line x1={455} y1={730} x2={516} y2={990} stroke="#e8c79a" strokeWidth={5} />
        </g>
      )}
      <circle cx={482} cy={918} r={40} fill={A.hopper} {...ln(A.hopper, o)} />
      </g>
      <g transform={`rotate(${-armR} 1135 960)`}>
      <Limb d="M 1135 960 L 1275 1020 L 1430 935" w={30} fill={A.hopper} o={o} />
      {fiddle && (
        <g transform="translate(1388 1225) rotate(11)">
          <rect x={-15} y={-440} width={30} height={330} rx={10} fill={A.fiddleDark} {...ln(A.fiddleDark, 6)} />
          <circle cx={0} cy={-455} r={26} fill={A.fiddle} {...ln(A.fiddle, 7)} />
          {[-410, -380].map((y) => (
            <g key={y}>
              <line x1={-15} y1={y} x2={-38} y2={y} stroke={A.fiddleDark} strokeWidth={10} strokeLinecap="round" />
              <line x1={15} y1={y} x2={38} y2={y} stroke={A.fiddleDark} strokeWidth={10} strokeLinecap="round" />
            </g>
          ))}
          <path d="M -80 -150 Q -90 -100 -60 -60 Q -110 -30 -110 40 Q -110 120 0 125 Q 110 120 110 40 Q 110 -30 60 -60 Q 90 -100 80 -150 Q 40 -175 0 -170 Q -40 -175 -80 -150 Z" fill={A.fiddle} {...ln(A.fiddle, o)} />
          <path d="M -40 -40 q -14 30 0 60 M 40 -40 q 14 30 0 60" fill="none" stroke={A.fiddleDark} strokeWidth={8} strokeLinecap="round" />
          <path d="M -22 40 L 22 40 L 14 120 L -14 120 Z" fill={A.fiddleDark} />
          {[-9, -3, 3, 9].map((x) => (
            <line key={x} x1={x} y1={-430} x2={x * 1.3} y2={60} stroke="#f6e2c0" strokeWidth={2.5} />
          ))}
          <rect x={-30} y={-10} width={60} height={12} rx={4} fill="#f2d39c" />
        </g>
      )}
      <circle cx={1455} cy={918} r={40} fill={A.hopper} {...ln(A.hopper, o)} />
      </g>
    </Rig>
  );
};

// ---------------------------------------------------------------- Milo the ant (ref 2.png, front view)
export const Milo: React.FC<{ s?: number; basket?: number; walk?: number; tap?: number } & Act> = ({ s = 1, basket = 1, walk, tap = 0, t = 0.5, talk = 0, look = [0.2, 0.3], armL = 0, armR = 0, seed = 1 }) => {
  const o = 5;
  const shut = blink(t, seed) < 0.3;
  const sw = walk === undefined ? 0 : Math.sin(walk);
  const bob = walk === undefined ? 0 : -Math.abs(Math.cos(walk)) * 12;
  const dk = ink(A.ant, 0.4);
  return (
    <Rig s={s} cx={370} feet={915} H={820}>
      <AntPopDefs />
      <defs>
        <clipPath id="an-milo-abd">
          <ellipse cx={370} cy={720} rx={108} ry={118} />
        </clipPath>
      </defs>
      {/* woven basket backpack, behind his right shoulder (with wheat + berries) */}
      <g>
        {basket > 0 && (
          <>
            {[[455, 400, -20], [480, 380, -5], [505, 392, 12], [530, 410, 25]].map(([x, y, r]) => (
              <ellipse key={x} cx={x} cy={y} rx={13} ry={36} transform={`rotate(${r} ${x} ${y})`} fill={A.wheat} {...ln(A.wheat, 3.5)} />
            ))}
            <g transform="translate(470 428)">
              <Berry r={22} glow={0} />
            </g>
          </>
        )}
        <path d="M 422 428 L 560 428 L 545 598 Q 490 614 436 598 Z" fill={A.basket} {...ln(A.basket, o)} />
        <rect x={415} y={418} width={152} height={22} rx={10} fill={A.basket} {...ln(A.basket, o)} />
        {[465, 500, 535, 570].map((y, r) =>
          [0, 1, 2, 3, 4].map((c) => (
            <path key={`${y}-${c}`} d={`M ${438 + c * 24 + (r % 2) * 10} ${y} l 14 0`} stroke={A.basketWeave} strokeWidth={5} strokeLinecap="round" />
          )),
        )}
      </g>
      {/* antennae */}
      <Limb d="M 332 215 L 296 112" w={14} fill={A.ant} o={o} />
      <Limb d="M 408 215 L 444 112" w={14} fill={A.ant} o={o} />
      <ellipse cx={252} cy={126} rx={50} ry={18} transform="rotate(20 252 126)" fill={A.ant} {...ln(A.ant, o)} />
      <ellipse cx={488} cy={126} rx={50} ry={18} transform="rotate(-20 488 126)" fill={A.ant} {...ln(A.ant, o)} />
      {/* legs */}
      <g transform={`rotate(${sw * 16} 322 680)`}>
        <Limb d="M 322 680 L 306 790 L 296 878" w={22} fill={A.ant} o={o} />
        <ellipse cx={276} cy={893} rx={50} ry={20} fill={A.ant} {...ln(A.ant, o)} />
      </g>
      <g transform={`rotate(${-sw * 16 - tap * 14} 418 680)`}>
        <Limb d="M 418 680 L 434 790 L 444 878" w={22} fill={A.ant} o={o} />
        <ellipse cx={464} cy={893} rx={50} ry={20} fill={A.ant} {...ln(A.ant, o)} />
      </g>
      <g transform={`translate(0 ${bob})`}>
      {/* middle arms */}
      <Limb d="M 306 590 L 236 640 L 192 700" w={18} fill={A.ant} o={o} />
      <Limb d="M 434 590 L 504 640 L 548 700" w={18} fill={A.ant} o={o} />
      <circle cx={186} cy={712} r={20} fill={A.ant} {...ln(A.ant, o)} />
      <circle cx={554} cy={712} r={20} fill={A.ant} {...ln(A.ant, o)} />
      {/* abdomen with a darker band */}
      <ellipse cx={370} cy={720} rx={108} ry={118} fill={A.ant} />
      <g clipPath="url(#an-milo-abd)">
        <path d="M 250 690 Q 370 735 490 690 L 490 765 Q 370 810 250 765 Z" fill={A.antBand} />
      </g>
      <ellipse cx={370} cy={720} rx={108} ry={118} fill="none" {...ln(A.ant, o)} />
      {/* thorax + basket straps */}
      <ellipse cx={370} cy={526} rx={84} ry={72} fill={A.ant} {...ln(A.ant, o)} />
      <path d="M 322 470 Q 316 520 330 585 M 418 470 Q 424 520 410 585" fill="none" stroke={A.basketWeave} strokeWidth={9} strokeLinecap="round" />
      {/* upper arms */}
      <g transform={`rotate(${armL + sw * 8} 300 505)`}>
        <Limb d="M 300 505 L 230 526 L 112 540" w={18} fill={A.ant} o={o} />
        <ellipse cx={92} cy={540} rx={30} ry={20} fill={A.ant} {...ln(A.ant, o)} />
      </g>
      <g transform={`rotate(${-armR + sw * 8} 440 505)`}>
        <Limb d="M 440 505 L 510 526 L 628 540" w={18} fill={A.ant} o={o} />
        <ellipse cx={648} cy={540} rx={30} ry={20} fill={A.ant} {...ln(A.ant, o)} />
      </g>
      {/* head */}
      <ellipse cx={370} cy={330} rx={152} ry={138} fill={A.ant} {...ln(A.ant, o)} />
      <Eye x={302} y={322} r={34} iris={A.iris} o={o} look={look} closed={shut} />
      <Eye x={438} y={322} r={34} iris={A.iris} o={o} look={look} closed={shut} />
      <path d="M 282 270 Q 300 258 320 264" fill="none" stroke={dk} strokeWidth={6} strokeLinecap="round" />
      <path d="M 420 264 Q 440 258 458 270" fill="none" stroke={dk} strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={276} cy={374} rx={26} ry={14} fill={A.antBlush} opacity={0.75} />
      <ellipse cx={464} cy={374} rx={26} ry={14} fill={A.antBlush} opacity={0.75} />
      <Mouth x={370} y={394} w={96} talk={talk} col={dk} lw={6} />
      {/* blue neckerchief */}
      <path d="M 296 452 Q 370 478 444 452 L 440 478 Q 370 498 300 478 Z" fill={A.neckerchief} {...ln(A.neckerchief, o)} />
      <path d="M 360 490 L 326 548 L 366 532 Z" fill={A.neckerchief} {...ln(A.neckerchief, o)} />
      <path d="M 380 490 L 414 548 L 374 532 Z" fill={A.neckerchief} {...ln(A.neckerchief, o)} />
      <circle cx={370} cy={486} r={15} fill={A.neckerchief} {...ln(A.neckerchief, o)} />
      </g>
    </Rig>
  );
};

// ---------------------------------------------------------------- Queen Rosie the bee (ref 3.png)
export const Rosie: React.FC<{ s?: number; dipper?: boolean } & Act> = ({ s = 1, dipper = true, t = 0.5, talk = 0, look = [0.15, 0.1], seed = 3 }) => {
  const o = 7;
  const shut = blink(t, seed) < 0.3;
  const flap = Math.sin(t * 34) * 14;
  const lim = A.beeLimb;
  const body = "M 250 580 A 295 360 0 1 0 840 580 A 295 360 0 1 0 250 580 Z";
  return (
    <Rig s={s} cx={545} feet={1005} H={830}>
      <AntPopDefs />
      <defs>
        <clipPath id="an-rosie-body">
          <path d={body} />
        </clipPath>
      </defs>
      {/* wings */}
      <ellipse cx={200} cy={495} rx={92} ry={98} transform={`rotate(${-15 - flap} 300 560)`} fill={A.wing} stroke={A.wingLine} strokeWidth={o} />
      <ellipse cx={240} cy={700} rx={62} ry={76} transform={`rotate(${flap * 0.6} 300 640)`} fill={A.wing} stroke={A.wingLine} strokeWidth={o} />
      <ellipse cx={890} cy={495} rx={92} ry={98} transform={`rotate(${15 + flap} 790 560)`} fill={A.wing} stroke={A.wingLine} strokeWidth={o} />
      <ellipse cx={850} cy={700} rx={62} ry={76} transform={`rotate(${-flap * 0.6} 790 640)`} fill={A.wing} stroke={A.wingLine} strokeWidth={o} />
      {/* antennae + crown */}
      <path d="M 478 268 Q 458 165 382 135" fill="none" stroke={lim} strokeWidth={11} strokeLinecap="round" />
      <path d="M 612 268 Q 636 165 708 135" fill="none" stroke={lim} strokeWidth={11} strokeLinecap="round" />
      <circle cx={376} cy={130} r={28} fill={A.beeStripe} {...ln(A.beeStripe, 6)} />
      <circle cx={714} cy={130} r={28} fill={A.beeStripe} {...ln(A.beeStripe, 6)} />
      <path d="M 492 250 L 498 182 L 522 216 L 545 172 L 568 216 L 592 182 L 598 250 Z" fill={A.crown} {...ln(A.crown, 6)} />
      <circle cx={545} cy={232} r={10} fill="#ff5a7a" />
      {/* legs */}
      <line x1={445} y1={930} x2={442} y2={990} stroke={lim} strokeWidth={18} strokeLinecap="round" />
      <line x1={642} y1={930} x2={645} y2={990} stroke={lim} strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={426} cy={996} rx={36} ry={17} fill={lim} />
      <ellipse cx={662} cy={996} rx={36} ry={17} fill={lim} />
      {/* striped body */}
      <path d={body} fill={A.bee} />
      <g clipPath="url(#an-rosie-body)" fill={A.beeStripe}>
        <path d="M 230 565 Q 545 690 860 565 L 860 640 Q 545 765 230 640 Z" />
        <path d="M 230 705 Q 545 820 860 705 L 860 775 Q 545 890 230 775 Z" />
        <path d="M 230 840 Q 545 945 860 840 L 860 900 Q 545 1010 230 900 Z" />
      </g>
      <path d={body} fill="none" {...ln(A.beeStripe, o)} />
      {/* face */}
      <Eye x={415} y={430} r={70} iris="#1e120a" o={o} look={look} closed={shut} />
      <Eye x={675} y={430} r={70} iris="#1e120a" o={o} look={look} closed={shut} />
      <ellipse cx={378} cy={536} rx={36} ry={17} fill={A.blush} opacity={0.85} />
      <ellipse cx={712} cy={536} rx={36} ry={17} fill={A.blush} opacity={0.85} />
      <g transform={`translate(545 492) scale(1 ${0.85 + talk * 0.9}) translate(-545 -492)`}>
        <path d="M 505 492 Q 545 488 585 492 Q 580 545 545 548 Q 510 545 505 492 Z" fill="#b0302a" {...ln("#b0302a", 5)} />
        <ellipse cx={545} cy={530} rx={22} ry={11} fill="#ff8a8a" />
      </g>
      {/* arms + honey dipper */}
      <path d="M 262 676 Q 222 722 220 782" fill="none" stroke={lim} strokeWidth={15} strokeLinecap="round" />
      <circle cx={220} cy={792} r={13} fill={lim} />
      {dipper && (
        <g>
          <line x1={878} y1={705} x2={948} y2={478} stroke={ink(A.dipper, 0.5)} strokeWidth={26} strokeLinecap="round" />
          <line x1={878} y1={705} x2={948} y2={478} stroke={A.dipper} strokeWidth={15} strokeLinecap="round" />
          <g transform="translate(958 448) rotate(17)">
            <rect x={-32} y={-48} width={64} height={86} rx={26} fill={A.dipper} {...ln(A.dipper, 6)} />
            {[-26, -6, 14].map((y) => (
              <line key={y} x1={-30} y1={y} x2={30} y2={y} stroke={ink(A.dipper, 0.6)} strokeWidth={6} />
            ))}
            <path d="M -36 -40 Q 0 -70 36 -40 Q 40 -10 30 10 Q 34 40 26 70 Q 18 84 12 70 Q 10 40 4 20 Q -20 30 -36 -10 Z" fill={A.honey} {...ln(A.honey, 5)} opacity={0.95} />
            <ellipse cx={-8} cy={-40} rx={10} ry={5} fill="#fff1c0" />
          </g>
        </g>
      )}
      <path d="M 832 640 Q 872 642 898 612" fill="none" stroke={lim} strokeWidth={15} strokeLinecap="round" />
      <circle cx={902} cy={606} r={17} fill={lim} />
    </Rig>
  );
};

// ---------------------------------------------------------------- Bramble the squirrel (ref 4.png)
/** Bramble: `glasses` "head" / "nose" or 0..1 (0 = up on his head, 1 = on his nose: they slide down on "Aha!"). */
export const Bramble: React.FC<{ s?: number; glasses?: "nose" | "head" | number; berry?: boolean; talk?: number; look?: [number, number] }> = ({ s = 1, glasses = "nose", berry = true, talk = 0, look = [0.3, 0.2] }) => {
  const o = 9;
  const dk = A.frames;
  const gk = typeof glasses === "number" ? glasses : glasses === "nose" ? 1 : 0;
  const gy = 540 + (770 - 540) * gk;
  return (
    <Rig s={s} cx={655} feet={1685} H={1480}>
      <AntPopDefs />
      {/* the huge curly tail */}
      <path d="M 430 1500 C 170 1330 60 1020 100 720 C 130 470 310 270 520 248 L 505 205 L 585 252 C 720 250 805 320 822 430 L 700 640 L 520 900 Z" fill={A.squirrelTail} {...ln(A.squirrelTail, o)} />
      <path d="M 260 1150 C 190 980 190 760 260 620 M 370 320 C 470 285 600 290 700 340" fill="none" stroke={ink(A.squirrelTail, 0.82)} strokeWidth={22} strokeLinecap="round" />
      <path d="M 200 1080 C 150 900 160 760 230 680 M 330 420 C 420 360 520 340 600 345 M 160 860 C 150 780 170 720 200 690" fill="none" stroke={blend(A.squirrelTail, "#ffffff", 0.22)} strokeWidth={30} strokeLinecap="round" />
      <path d="M 252 640 C 175 642 170 555 232 548 C 278 544 288 600 250 606" fill="none" stroke={ink(A.squirrelTail, 0.55)} strokeWidth={14} strokeLinecap="round" />
      {/* feet */}
      <ellipse cx={465} cy={1640} rx={108} ry={45} fill={A.squirrel} {...ln(A.squirrel, o)} />
      <ellipse cx={848} cy={1640} rx={108} ry={45} fill={A.squirrel} {...ln(A.squirrel, o)} />
      {/* body + cream belly */}
      <ellipse cx={662} cy={1330} rx={292} ry={338} fill={A.squirrel} {...ln(A.squirrel, o)} />
      <ellipse cx={652} cy={1380} rx={205} ry={240} fill={A.squirrelCream} {...ln(A.squirrelCream, o * 0.7)} />
      {/* ears */}
      <path d="M 448 580 Q 452 432 500 420 Q 552 440 566 548 Z" fill={A.squirrel} {...ln(A.squirrel, o)} />
      <path d="M 478 552 Q 482 478 502 465 Q 532 485 538 545 Z" fill={A.squirrelTail} />
      <path d="M 788 548 Q 806 432 852 420 Q 898 440 896 580 Z" fill={A.squirrel} {...ln(A.squirrel, o)} />
      <path d="M 818 545 Q 826 480 850 465 Q 872 485 868 552 Z" fill={A.squirrelTail} />
      {/* head with cheek tufts */}
      <path d="M 390 760 Q 360 800 386 830 Q 380 880 410 900 Q 470 1040 680 1050 Q 890 1040 950 900 Q 980 880 974 830 Q 1000 800 970 760 Q 940 520 680 510 Q 420 520 390 760 Z" fill={A.squirrel} {...ln(A.squirrel, o)} />
      <path d="M 640 515 Q 655 465 690 498 Q 702 458 732 492" fill={A.squirrel} {...ln(A.squirrel, o)} />
      <path d="M 432 770 Q 440 645 560 652 Q 640 662 680 760 Q 720 662 800 652 Q 920 645 928 770 Q 940 960 680 1005 Q 420 960 432 770 Z" fill={A.squirrelCream} />
      {/* eyes, brows */}
      <Eye x={535} y={782} r={48} iris="#6a4434" o={o * 0.6} look={look} />
      <Eye x={825} y={782} r={48} iris="#6a4434" o={o * 0.6} look={look} />
      <path d="M 500 700 Q 530 680 562 694" fill="none" stroke="#7a4a3a" strokeWidth={14} strokeLinecap="round" />
      <path d="M 798 694 Q 830 680 860 700" fill="none" stroke="#7a4a3a" strokeWidth={14} strokeLinecap="round" />
      {/* round glasses (clear lenses: his eyes stay visible) */}
      <g>
        <circle cx={530} cy={gy} r={122} fill="#ffffff" fillOpacity={0.14} stroke={dk} strokeWidth={18} />
        <circle cx={830} cy={gy} r={122} fill="#ffffff" fillOpacity={0.14} stroke={dk} strokeWidth={18} />
        <path d={`M 652 ${gy - 10} Q 680 ${gy - 28} 708 ${gy - 10}`} fill="none" stroke={dk} strokeWidth={16} strokeLinecap="round" />
      </g>
      {/* nose, buck teeth, smile */}
      <ellipse cx={678} cy={842} rx={42} ry={27} fill="#4a2018" />
      <ellipse cx={668} cy={834} rx={14} ry={7} fill="#a8706a" />
      <g transform={`translate(680 902) scale(1 ${0.75 + talk * 0.55}) translate(-680 -902)`}>
        <path d="M 600 902 Q 680 995 760 902 Q 680 925 600 902 Z" fill="#8a2a24" {...ln("#8a2a24", 6)} />
        <ellipse cx={680} cy={952} rx={34} ry={16} fill="#ff7a7a" />
      </g>
      <rect x={654} y={905} width={24} height={32} rx={5} fill="#ffffff" {...ln("#ffffff", 4)} />
      <rect x={682} y={905} width={24} height={32} rx={5} fill="#ffffff" {...ln("#ffffff", 4)} />
      {/* arms around a golden berry */}
      <Limb d="M 425 1120 Q 452 1232 560 1252" w={64} fill={A.squirrel} o={o} />
      <Limb d="M 905 1120 Q 880 1232 772 1252" w={64} fill={A.squirrel} o={o} />
      {berry && (
        <g transform="translate(666 1205)">
          <Berry r={108} glow={0.7} />
        </g>
      )}
      <ellipse cx={575} cy={1258} rx={46} ry={32} fill={A.squirrel} {...ln(A.squirrel, o)} />
      <ellipse cx={757} cy={1258} rx={46} ry={32} fill={A.squirrel} {...ln(A.squirrel, o)} />
    </Rig>
  );
};

// ---------------------------------------------------------------- Pebble the baby turtle (ref 5.png)
export const Pebble: React.FC<{ s?: number } & Act> = ({ s = 1, t = 0.5, talk = 0, look = [0.2, 0.2], seed = 4 }) => {
  const o = 5;
  const shut = blink(t, seed) < 0.3;
  const dk = "#3a1a10";
  const pom = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return [590 + Math.cos(a) * 44, 168 + Math.sin(a) * 44] as const;
  });
  return (
    <Rig s={s} cx={590} feet={945} H={820}>
      <AntPopDefs />
      {/* shell behind */}
      <ellipse cx={590} cy={712} rx={176} ry={196} fill={A.shell} {...ln(A.shell, o)} />
      {/* legs + tail */}
      <path d="M 600 860 Q 618 900 598 922" fill="none" stroke={A.turtle} strokeWidth={14} strokeLinecap="round" />
      {[528, 652].map((x) => (
        <g key={x}>
          <path d={`M ${x - 36} 840 L ${x + 36} 840 L ${x + 38} 925 Q ${x} 945 ${x - 38} 925 Z`} fill={A.turtle} {...ln(A.turtle, o)} />
          {[-20, 0, 20].map((d) => (
            <ellipse key={d} cx={x + d} cy={930} rx={9} ry={7} fill={A.nail} {...ln(A.nail, 2.5)} />
          ))}
        </g>
      ))}
      {/* plastron */}
      <ellipse cx={590} cy={736} rx={132} ry={166} fill={A.plastron} {...ln(A.plastron, o)} />
      <path d="M 590 628 L 590 885 M 482 700 Q 590 715 698 700 M 470 770 Q 590 785 710 770 M 490 838 Q 590 852 690 838" fill="none" stroke={ink(A.plastron, 0.7)} strokeWidth={5} strokeLinecap="round" />
      {/* arms */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={sd === 1 ? "translate(1180 0) scale(-1 1)" : undefined}>
          <path d="M 500 632 Q 418 676 398 780 Q 422 812 456 792 Q 470 724 524 690 Z" fill={A.turtle} {...ln(A.turtle, o)} />
          {[[404, 786], [420, 798], [438, 798]].map(([x, y]) => (
            <ellipse key={x} cx={x} cy={y} rx={8} ry={6} fill={A.nail} {...ln(A.nail, 2.5)} />
          ))}
        </g>
      ))}
      {/* neck + head */}
      <path d="M 532 588 L 648 588 L 640 642 Q 590 656 540 642 Z" fill={A.turtle} {...ln(A.turtle, o)} />
      <ellipse cx={590} cy={472} rx={178} ry={160} fill={A.turtle} {...ln(A.turtle, o)} />
      <Eye x={510} y={478} r={40} iris={dk} o={o} look={look} closed={shut} />
      <Eye x={670} y={478} r={40} iris={dk} o={o} look={look} closed={shut} />
      <path d="M 488 422 Q 505 412 524 418 M 656 418 Q 675 412 692 422" fill="none" stroke={ink(A.turtle, 0.4)} strokeWidth={5} strokeLinecap="round" />
      <circle cx={580} cy={524} r={4} fill={ink(A.turtle, 0.4)} />
      <circle cx={600} cy={524} r={4} fill={ink(A.turtle, 0.4)} />
      <Mouth x={590} y={548} w={68} talk={talk} col={dk} lw={6} />
      <ellipse cx={480} cy={530} rx={28} ry={16} fill="#f4a08a" opacity={0.85} />
      <ellipse cx={700} cy={530} rx={28} ry={16} fill="#f4a08a" opacity={0.85} />
      {/* pink beanie with cuff + pom-pom (sits above the eyes) */}
      <path d="M 408 350 Q 412 162 590 156 Q 768 162 772 350 Z" fill={A.beanie} {...ln(A.beanie, o)} />
      {[480, 535, 590, 645, 700].map((x) => (
        <path key={x} d={`M ${x - 18} ${250} L ${x} ${280} L ${x + 18} ${250} M ${x - 18} ${210} L ${x} ${240} L ${x + 18} ${210}`} fill="none" stroke={A.beanieLine} strokeWidth={4} strokeLinecap="round" />
      ))}
      <rect x={396} y={318} width={388} height={86} rx={40} fill={A.beanie} {...ln(A.beanie, o)} />
      {Array.from({ length: 13 }, (_, i) => 428 + i * 27).map((x) => (
        <line key={x} x1={x} y1={330} x2={x} y2={392} stroke={A.beanieLine} strokeWidth={4} strokeLinecap="round" />
      ))}
      {pom.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={15} fill={A.pompom} {...ln(A.pompom, 4)} />
      ))}
      <circle cx={590} cy={168} r={46} fill={A.pompom} />
    </Rig>
  );
};

// ---------------------------------------------------------------- Ollie the owl (ref 6.png)
/** Ollie: `sleepy` closes both eyes; `eyes` [left, right] 0..1 opens each one (waking up one eye at a time); `talk` opens
 * the beak; `tuft` 0..1 twitches the ear tufts; `wingUp` lifts his right wing (degrees); `flap` 0..1 beats both wings. */
export const Ollie: React.FC<{ s?: number; sleepy?: boolean; eyes?: [number, number]; t?: number; talk?: number; tuft?: number; wingUp?: number; flap?: number; breathe?: number }> = ({
  s = 1,
  sleepy = false,
  eyes,
  t = 0.5,
  talk = 0,
  tuft = 0,
  wingUp = 0,
  flap = 0,
  breathe = 0,
}) => {
  const o = 9;
  const [eL, eR] = eyes ?? (sleepy ? [0, 0] : [1, 1]);
  const beat = flap * Math.sin(t * 22) * 30;
  const tw = tuft * Math.sin(t * 26) * 12;
  const belly = 1 + breathe * 0.035 * Math.sin(t * 1.6);
  const wing =
    "M 565 810 C 380 860 230 1010 112 1212 C 138 1252 196 1252 228 1228 L 210 1290 C 242 1312 292 1300 330 1262 L 372 1292 C 404 1300 432 1270 442 1230 L 560 1000 Z";
  const wingTip = "M 228 1212 C 300 1100 380 1020 470 990 L 444 1222 C 400 1256 300 1262 228 1212 Z";
  const brow = "M 560 472 Q 620 382 720 402 Q 780 362 860 422 Q 882 472 902 542 Q 822 472 762 472 Q 682 472 602 512 Z";
  return (
    <Rig s={s} cx={965} feet={1700} H={1450}>
      <AntPopDefs />
      {/* wings */}
      {[0, 1].map((m) => (
        <g key={m} transform={m ? "translate(1930 0) scale(-1 1)" : undefined}>
          <g transform={`rotate(${beat + (m ? wingUp : 0)} 565 840)`}>
            <path d={wing} fill={A.owl} {...ln(A.owl, o)} />
            <path d={wingTip} fill={A.owlCream} {...ln(A.owlCream, o * 0.7)} />
          </g>
        </g>
      ))}
      {/* feet */}
      {[0, 420].map((dx) => (
        <path
          key={dx}
          transform={`translate(${dx} 0)`}
          d="M 690 1640 Q 700 1580 760 1580 Q 820 1580 830 1640 L 806 1702 L 784 1652 L 760 1702 L 738 1652 L 714 1702 Z"
          fill={A.owlFeet}
          {...ln(A.owlFeet, o * 0.8)}
        />
      ))}
      {/* body + belly with scallops */}
      <g transform={`translate(965 1600) scale(1 ${belly}) translate(-965 -1600)`}>
      <ellipse cx={965} cy={1180} rx={535} ry={432} fill={A.owl} {...ln(A.owl, o)} />
      <path d="M 690 900 Q 965 820 1240 900 Q 1420 1150 1300 1450 Q 965 1620 630 1450 Q 510 1150 690 900 Z" fill={A.owlCream} {...ln(A.owlCream, o * 0.7)} />
      {[
        [1080, 650, 1280, 130],
        [1240, 730, 1210, 160],
        [1380, 820, 1110, 145],
      ].map(([y, x0, x1, st]) =>
        Array.from({ length: Math.floor((x1 - x0) / st) + 1 }, (_, i) => x0 + i * st).map((x) => (
          <path key={`${y}-${x}`} d={`M ${x} ${y} Q ${x + 55} ${y + 75} ${x + 110} ${y}`} fill="none" stroke={A.owl} strokeWidth={13} strokeLinecap="round" />
        )),
      )}
      </g>
      {/* ear tufts + head */}
      <path transform={`rotate(${-tw} 640 330)`} d="M 545 330 Q 512 262 532 254 Q 640 290 730 330 Z" fill={A.owl} {...ln(A.owl, o)} />
      <path transform={`rotate(${tw} 1290 330)`} d="M 1385 330 Q 1418 262 1398 254 Q 1290 290 1200 330 Z" fill={A.owl} {...ln(A.owl, o)} />
      <ellipse cx={965} cy={565} rx={452} ry={302} fill={A.owl} {...ln(A.owl, o)} />
      {/* face discs */}
      <path d="M 600 625 Q 600 440 772 420 Q 900 420 965 560 Q 1030 420 1158 420 Q 1330 440 1330 625 Q 1330 805 1158 822 Q 1040 832 965 762 Q 890 832 772 822 Q 600 805 600 625 Z" fill={A.owlCream} />
      <Eye x={775} y={632} r={106} iris="#4e2410" ring="#fdf3d8" o={o} look={[0.1, 0.1]} closed={eL < 0.5} />
      <Eye x={1155} y={632} r={106} iris="#4e2410" ring="#fdf3d8" o={o} look={[-0.1, 0.1]} closed={eR < 0.5} />
      {/* white brows */}
      <path d={brow} fill={A.owlBrow} stroke="#a89a8a" strokeWidth={o * 0.8} strokeLinejoin="round" />
      <path d={brow} transform="translate(1930 0) scale(-1 1)" fill={A.owlBrow} stroke="#a89a8a" strokeWidth={o * 0.8} strokeLinejoin="round" />
      {/* beak */}
      {talk > 0.05 && <path d={`M 915 760 Q 965 ${800 + talk * 70} 1015 760 Z`} fill="#8a2a24" {...ln("#8a2a24", 5)} />}
      <path d="M 905 722 Q 965 650 1025 722 Q 1010 792 965 842 Q 920 792 905 722 Z" transform={`translate(0 ${-talk * 14})`} fill={A.beak} {...ln(A.beak, o)} />
      <ellipse cx={990} cy={716} rx={10} ry={20} fill="#ffe08a" />
      {/* red bow tie */}
      <path d="M 965 962 L 828 890 Q 806 965 828 1042 Z" fill={A.bowtie} {...ln(A.bowtie, o)} />
      <path d="M 965 962 L 1102 890 Q 1124 965 1102 1042 Z" fill={A.bowtie} {...ln(A.bowtie, o)} />
      <rect x={930} y={930} width={70} height={64} rx={14} fill={A.bowtie} {...ln(A.bowtie, o)} />
    </Rig>
  );
};
