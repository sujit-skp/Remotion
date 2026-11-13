// Dash the Hare (Story 9, new): traced from Stories/9 TheTortoiseAndTheHare/media/images/refs/characters/dash-the-hare.png
// in the ref's own (1932-px display) coordinates, same rig/outline/rim as the Story 8 cast (src/characters/cast.tsx):
// s = 1 is 400 px tall, origin at the feet.
import React from "react";
import { AntPopDefs, Rig } from "./cast";
import { blink, ink, ln } from "./theme";

export const DASH = {
  fur: "#f0c286",
  furDeep: "#dca468",
  cream: "#fdeed4",
  band: "#f2443e",
  nose: "#8f5a3c",
  iris: "#4a2414",
  berry: "#a2408e",
};

const EAR_UP = "M 785 650 C 700 520 640 380 652 280 C 662 200 700 165 742 165 C 800 168 860 250 895 360 C 920 450 925 560 920 640 Z";
const EAR_DOWN = "M 800 660 C 700 590 600 600 566 690 C 530 790 540 960 576 1080 C 600 1132 654 1122 662 1072 C 682 900 720 730 920 640 Z";
const EAR_IN_UP = "M 805 610 C 750 520 715 420 722 345 C 728 300 750 288 770 290 C 820 300 855 400 868 480 C 876 540 874 590 870 610 Z";
const EAR_IN_DOWN = "M 792 684 C 712 640 640 652 610 730 C 584 820 590 960 612 1050 C 626 1082 648 1078 652 1050 C 670 900 712 750 860 672 Z";
/** Blend two SVG paths with the same commands (number by number). */
const morph = (a: string, b: string, u: number) => {
  const nb = b.match(/-?[\d.]+/g) ?? [];
  let i = 0;
  return a.replace(/-?[\d.]+/g, (n) => {
    const v = parseFloat(n) + (parseFloat(nb[i++] ?? n) - parseFloat(n)) * u;
    return v.toFixed(1);
  });
};

// Traced from the ref (left arm; the right one is its mirror about x 965).
const BODY = "M 840 1110 L 1090 1110 C 1140 1190 1180 1276 1182 1340 C 1186 1418 1172 1478 1108 1506 L 822 1506 C 758 1478 744 1418 748 1340 C 750 1276 790 1190 840 1110 Z";
const BELLY = "M 965 1200 C 880 1200 832 1290 830 1380 C 830 1460 880 1492 965 1492 C 1050 1492 1100 1460 1100 1380 C 1098 1290 1050 1200 965 1200 Z";
const ARM = "M 830 1100 C 800 1112 786 1120 772 1132 C 720 1190 640 1280 590 1345 C 548 1376 532 1416 550 1448 C 562 1470 590 1478 606 1462 C 622 1480 650 1478 660 1458 C 676 1460 690 1440 684 1420 C 682 1406 678 1398 676 1392 C 704 1350 730 1310 762 1272 C 792 1238 830 1204 862 1184 Z";
const FINGERS = "M 572 1404 L 592 1436 M 612 1420 L 626 1452 M 648 1424 L 658 1446";
/** The head: the ref's wide cheeks and flat jaw (not an oval). Its chin has no outline: head, body and arms are one shape. */
const HEAD = "M 965 608 C 1129 608 1263 730 1263 880 C 1263 990 1240 1070 1170 1120 C 1130 1140 1080 1152 965 1154 C 850 1152 800 1140 760 1120 C 690 1070 667 990 667 880 C 667 730 801 608 965 608 Z";
/** The head outline that IS drawn: round the top and down both cheeks to where the arms branch off. */
const HEAD_LINE = "M 772 1128 C 690 1072 667 990 667 880 C 667 730 801 608 965 608 C 1129 608 1263 730 1263 880 C 1263 990 1240 1072 1158 1128";
/** The ref's two little chin hooks either side of the neck. */
const CHIN_HOOKS = "M 772 1126 C 800 1138 822 1144 846 1148 M 1158 1126 C 1130 1138 1108 1144 1084 1148";
const LEG = "M 805 1488 L 805 1680 C 770 1690 752 1718 758 1742 C 764 1762 796 1765 830 1765 L 910 1765 C 934 1764 941 1752 939 1734 L 936 1488 Z";
const ARM_PIVOT = [836, 1166] as const;

export type DashProps = {
  s?: number;
  t?: number;
  talk?: number;
  /** pupils, -1..1 each */
  look?: [number, number];
  /** arm swing in degrees (+ = raise outward) */
  armL?: number;
  armR?: number;
  /** 0 = ears up, 1 = ears drooping down to the sides */
  droop?: number;
  /** -1..1 stride: legs apart for running/hopping */
  stride?: number;
  /** eyes shut (sleeping) */
  sleep?: boolean;
  /** 0..1 purple berry-juice cheeks */
  berry?: number;
  /** 0..1 shocked: eyes go wide, pupils shrink, mouth an O */
  shock?: number;
  seed?: number;
};

export const Dash: React.FC<DashProps> = ({ s = 1, t = 0.5, talk = 0, look = [0, 0], armL = 0, armR = 0, droop = 0, stride = 0, sleep = false, berry = 0, shock = 0, seed = 6 }) => {
  const o = 9;
  const C = DASH;
  const shut = sleep || blink(t, seed) < 0.3;
  // Ears: droop 0 = upright (ref), 1 = floppy, bent over and hanging down beside the head (drawn behind it).
  // The two shapes share one command list, so any droop in between is a smooth blend.
  const ear = (m: number) => {
    const flip = m === 1 ? "translate(1930 0) scale(-1 1)" : undefined;
    return (
      <g transform={flip}>
        <path d={morph(EAR_UP, EAR_DOWN, droop)} fill={C.fur} {...ln(C.fur, o)} />
        <path d={morph(EAR_IN_UP, EAR_IN_DOWN, droop)} fill={C.cream} />
      </g>
    );
  };
  // Legs traced from the ref: long straight legs from under the body (y 1490) to y 1764, each foot flaring outward,
  // a darker band just under the body, two toe lines. The right leg mirrors the left about x 965.
  const leg = (m: number) => {
    // stride > 0 lifts the right foot and kicks it out, < 0 the left (a front-on running/hopping step)
    const lift = Math.max(0, stride * m);
    const flip = m === 1 ? "translate(1930 0) scale(-1 1) " : "";
    return (
      <g transform={`translate(${m * lift * 20} ${-lift * 80}) ${flip}rotate(${lift * 20} 871 1490)`}>
        <path d={LEG} fill={C.fur} {...ln(C.fur, o)} />
        <path d="M 810 1500 L 932 1500 L 932 1552 Q 870 1562 810 1546 Z" fill={C.furDeep} opacity={0.55} />
        <path d="M 812 1722 Q 800 1738 802 1756 M 866 1722 Q 856 1738 858 1756" fill="none" stroke={ink(C.fur, 0.4)} strokeWidth={6} strokeLinecap="round" />
      </g>
    );
  };
  // Body + arms traced from the ref (its 1932-px coordinates) and drawn the ref's way: one shape with one outline.
  // All outlines go down first (double width), then all fills on top, so the shoulder runs straight from under the
  // head into the arm with no seam, at any arm angle. Each arm pivots at the shoulder under the head; deg raises it.
  // arms never swing in over the body (the merged outline would vanish there): rest (0) or outward only
  const armT = (m: number, d: number, deg = Math.max(-6, d)) => (m === 1 ? `translate(1930 0) scale(-1 1) rotate(${deg} ${ARM_PIVOT[0]} ${ARM_PIVOT[1]})` : `rotate(${deg} ${ARM_PIVOT[0]} ${ARM_PIVOT[1]})`);
  const lineCol = ink(C.fur, 0.4);
  // Cute eyes: rounder whites, a big round pupil sitting low and centred, two sparkles.
  const eyeRx = 76 * (1 + shock * 0.1);
  const eyeRy = 90 * (1 + shock * 0.14);
  const eye = (x: number) => {
    const pr = 1 - shock * 0.4;
    const px = x + look[0] * 22 + (x < 965 ? 6 : -6);
    const py = 890 + look[1] * 22;
    return shut ? (
      <path d={`M ${x - 60} 880 Q ${x} 928 ${x + 60} 880`} fill="none" stroke={C.iris} strokeWidth={11} strokeLinecap="round" />
    ) : (
      <g>
        <ellipse cx={x} cy={875} rx={eyeRx} ry={eyeRy} fill="#ffffff" {...ln("#ffffff", o)} />
        <ellipse cx={px} cy={py} rx={36 * pr} ry={44 * pr} fill={C.iris} />
        <circle cx={px + 12 * pr} cy={py - 17 * pr} r={13 * pr} fill="#ffffff" />
        <circle cx={px - 13 * pr} cy={py + 15 * pr} r={6 * pr} fill="#ffffff" />
      </g>
    );
  };
  const mouthOpen = Math.max(talk, shock);
  return (
    <Rig s={s} cx={965} feet={1765} H={1600}>
      <AntPopDefs />
      {ear(-1)}
      {ear(1)}
      {leg(-1)}
      {leg(1)}
      {/* cheek tufts (behind the head) */}
      {[-1, 1].map((m) => (
        <path key={m} transform={m === 1 ? "translate(1930 0) scale(-1 1)" : undefined} d="M 672 905 C 640 925 615 950 628 968 C 615 990 625 1020 652 1020 C 650 1040 668 1052 690 1040 Z" fill={C.fur} {...ln(C.fur, o)} />
      ))}
      {/* head + body + arms: outlines first, then fills (one merged shape, like the ref) */}
      <g fill="none" stroke={lineCol} strokeWidth={o * 2} strokeLinejoin="round">
        <path d={BODY} />
        <path d={ARM} transform={armT(-1, armL)} />
        <path d={ARM} transform={armT(1, armR)} />
        <path d={HEAD} />
      </g>
      <g fill={C.fur}>
        <path d={BODY} />
        <path d={ARM} transform={armT(-1, armL)} />
        <path d={ARM} transform={armT(1, armR)} />
        <path d={HEAD} />
      </g>
      <path d={BELLY} fill={C.cream} />
      {[[-1, armL], [1, armR]].map(([m, d]) => (
        <g key={m} transform={armT(m, d)}>
          <path d={FINGERS} fill="none" stroke={lineCol} strokeWidth={6} strokeLinecap="round" />
          {/* the ref's little armpit tick, only while the arm hangs at rest */}
          {Math.abs(d) < 12 && <path d="M 772 1226 Q 760 1256 754 1292" fill="none" stroke={lineCol} strokeWidth={o} strokeLinecap="round" />}
        </g>
      ))}
      {/* cheek tufts + head */}
      {/* cream muzzle + stripe between the eyes */}
      <clipPath id="dash-head"><path d={HEAD} /></clipPath>
      <path clipPath="url(#dash-head)" d="M 700 1060 C 760 985 860 966 965 986 C 1070 966 1170 985 1230 1060 C 1190 1140 1080 1162 965 1162 C 850 1162 740 1140 700 1060 Z" fill={C.cream} />
      <path d="M 925 770 C 915 850 905 930 910 990 L 1020 990 C 1025 930 1015 850 1005 770 Z" fill={C.cream} />
      {/* the head outline again, over the muzzle, so the chin keeps its line like the ref */}
      <path d={HEAD_LINE} fill="none" {...ln(C.fur, o)} />
      <path d={CHIN_HOOKS} fill="none" {...ln(C.fur, o)} />
      <ellipse cx={752} cy={1000} rx={40} ry={20} fill="#ff9a8a" opacity={0.55 * (1 - berry)} />
      <ellipse cx={1178} cy={1000} rx={40} ry={20} fill="#ff9a8a" opacity={0.55 * (1 - berry)} />
      {berry > 0 && (
        <g opacity={berry * 0.75}>
          <ellipse cx={760} cy={1010} rx={58} ry={34} fill={C.berry} />
          <ellipse cx={1170} cy={1010} rx={58} ry={34} fill={C.berry} />
          <ellipse cx={965} cy={1075} rx={44} ry={18} fill={C.berry} />
        </g>
      )}
      {eye(845)}
      {eye(1088)}
      {/* nose + mouth + buck teeth */}
      <path d="M 928 942 Q 965 922 1004 942 Q 990 970 965 978 Q 940 970 928 942 Z" fill={C.nose} {...ln(C.nose, 5)} />
      <path d="M 965 978 L 965 1010" stroke={C.iris} strokeWidth={6} strokeLinecap="round" />
      {mouthOpen > 0.05 ? (
        <g>
          <path d={`M 905 1010 Q 965 ${1000 + 0} 1025 1010 Q 1010 ${1040 + mouthOpen * 60} 965 ${1046 + mouthOpen * 62} Q 920 ${1040 + mouthOpen * 60} 905 1010 Z`} fill="#8a2a24" stroke={C.iris} strokeWidth={7} strokeLinejoin="round" />
          <rect x={945} y={1010} width={40} height={30} rx={6} fill="#ffffff" stroke={C.iris} strokeWidth={4} />
        </g>
      ) : (
        <g>
          <path d="M 892 1004 Q 920 1046 965 1012 Q 1010 1046 1040 1004" fill="none" stroke={C.iris} strokeWidth={8} strokeLinecap="round" />
          <path d="M 943 1024 L 945 1062 Q 965 1068 985 1062 L 987 1024" fill="#ffffff" stroke={C.iris} strokeWidth={5} strokeLinejoin="round" />
          <path d="M 965 1026 L 965 1060" stroke={C.iris} strokeWidth={3} />
        </g>
      )}
      {/* red headband + brow tufts on it + hair tuft */}
      {/* hair tuft traced from the ref: two curled lobes growing out of the head (fill hides the head line under it) */}
      <path d="M 926 616 C 935 580 950 545 978 538 C 1000 535 1006 560 990 592 C 1005 575 1030 566 1050 570 C 1076 578 1084 600 1070 614 C 1056 626 1040 632 1026 636 L 1000 646 L 935 646 Z" fill={C.fur} />
      <path d="M 928 612 C 937 580 950 545 978 538 C 1000 535 1006 560 988 594 M 986 592 C 1005 575 1030 566 1050 570 C 1076 578 1084 600 1070 614 C 1056 626 1040 632 1024 636" fill="none" {...ln(C.fur, o)} />
      <path d="M 682 785 C 690 740 700 715 712 698 C 800 655 1130 655 1218 698 C 1230 715 1240 740 1248 785 C 1130 745 800 745 682 785 Z" fill={C.band} {...ln(C.band, o)} />
      {[835, 1095].map((x) => (
        <ellipse key={x} cx={x} cy={690 - shock * 12} rx={50} ry={22} fill={C.cream} {...ln(C.furDeep, 5)} />
      ))}
    </Rig>
  );
};
