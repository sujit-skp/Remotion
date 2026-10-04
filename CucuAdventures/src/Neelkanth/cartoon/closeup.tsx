import React from "react";
import { noise2D } from "@remotion/noise";
import { getLength, getPointAtLength } from "@remotion/paths";
import { random } from "remotion";
import { Pt, bump, ease, mix, ramp, window4 } from "../../GaneshRace/theme";
import { B, gathered } from "../shared";
import { INK } from "./world";

const SKIN = "#4f86d6";
const SHADE = "#3a69b3";
const LIGHT = "#86b1ee";
const HAIR = "#1a1320";
const GOLD = "#f2b632";

export const CloseupDefs: React.FC = () => (
  <defs>
    <linearGradient id="nkStormG" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#0b1a10" />
      <stop offset="1" stopColor="#274a2a" />
    </linearGradient>
    <linearGradient id="nkDawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5d8fc9" />
      <stop offset="0.55" stopColor="#f3b06a" />
      <stop offset="1" stopColor="#ffe3a6" />
    </linearGradient>
    <radialGradient id="nkThroatG">
      <stop offset="0" stopColor="#b8ff7a" stopOpacity="0.95" />
      <stop offset="1" stopColor="#3fa33a" stopOpacity="0" />
    </radialGradient>
    <radialGradient id="nkThroatB">
      <stop offset="0" stopColor="#9fd4ff" stopOpacity="0.95" />
      <stop offset="0.5" stopColor="#2f64d8" stopOpacity="0.5" />
      <stop offset="1" stopColor="#1b3fa0" stopOpacity="0" />
    </radialGradient>
    <filter id="nkSmoke2" x="-20%" y="-20%" width="140%" height="140%">
      <feTurbulence type="fractalNoise" baseFrequency="0.011" numOctaves="3" seed="9" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="80" xChannelSelector="R" yChannelSelector="G" result="d" />
      <feGaussianBlur in="d" stdDeviation="6" />
    </filter>
    <radialGradient id="nkPuff2" cx="0.4" cy="0.35">
      <stop offset="0" stopColor="#6fae4f" />
      <stop offset="0.5" stopColor="#2f6a34" />
      <stop offset="1" stopColor="#0c2212" />
    </radialGradient>
    <radialGradient id="nkHalo">
      <stop offset="0" stopColor="#fff6d8" stopOpacity="0.9" />
      <stop offset="1" stopColor="#ffd27a" stopOpacity="0" />
    </radialGradient>
  </defs>
);

// Where the cupped palms are (local bust coordinates, origin = bottom centre of the frame, y up is negative)
const handState = (t: number) => {
  const rise = ease(ramp(t, 20.0, 20.7));
  const toMouth = ease(ramp(t, 21.9, 22.3)) * (1 - ease(ramp(t, 22.8, 23.2)));
  const away = ease(ramp(t, 22.95, 23.6));
  let y = mix(260, -250, rise);
  y = mix(y, -470, toMouth);
  y = mix(y, 320, away);
  return { y, toMouth, visible: y < 240 };
};

const Palms: React.FC<{ readonly t: number }> = ({ t }) => {
  const h = handState(t);
  if (!h.visible) return null;
  const y = h.y;
  const pool = gathered(t) * (1 - ramp(t, 22.1, 22.7));
  return (
    <g>
      {/* Forearms rising from the bottom of the frame */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M${s * 300} 120 Q${s * 250} ${y + 140} ${s * 110} ${y + 40}`} stroke={INK} strokeWidth={96} fill="none" strokeLinecap="round" />
          <path d={`M${s * 300} 120 Q${s * 250} ${y + 140} ${s * 110} ${y + 40}`} stroke={SKIN} strokeWidth={82} fill="none" strokeLinecap="round" />
          <path d={`M${s * 190} ${y + 90} q${s * 22} -6 ${s * 40} -2`} stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
        </g>
      ))}
      {/* Two cupped hands forming a bowl */}
      <path
        d={`M-150 ${y - 10} C-160 ${y + 60} -80 ${y + 96} 0 ${y + 96} C80 ${y + 96} 160 ${y + 60} 150 ${y - 10} C120 ${y - 30} 100 ${y - 10} 80 ${y + 10} C40 ${y + 26} -40 ${y + 26} -80 ${y + 10} C-100 ${y - 10} -120 ${y - 30} -150 ${y - 10}Z`}
        fill={SKIN}
        stroke={INK}
        strokeWidth={8}
        strokeLinejoin="round"
      />
      {[-110, -80, -50, 50, 80, 110].map((x) => (
        <path key={x} d={`M${x} ${y - 6} q${x > 0 ? 6 : -6} 20 ${x > 0 ? 2 : -2} 40`} stroke={SHADE} strokeWidth={5} fill="none" strokeLinecap="round" />
      ))}
      {pool > 0.02 && (
        <g>
          <ellipse cx={0} cy={y + 8} rx={110 * Math.min(1, pool * 1.3)} ry={20} fill="#3fa33a" stroke={INK} strokeWidth={5} />
          <ellipse cx={0} cy={y + 4} rx={70 * pool} ry={9} fill="#b8ff7a" opacity={0.8} />
          <circle cx={0} cy={y} r={120} fill="url(#nkThroatG)" opacity={0.5 * pool} />
        </g>
      )}
    </g>
  );
};

// Shiva, chest-up, drawn large. Origin = bottom centre of the frame.
export const ShivaBust: React.FC<{ readonly t: number }> = ({ t }) => {
  const w = (i: number) => noise2D(`hair${i}`, t * 0.5, i) * 16;
  const drink = bump(t, 21.95, 22.95);
  const tilt = -5 * drink;
  const closed = t > 22.05 && t < 22.85;
  const strain = window4(t, 22.8, 23.1, 23.9, 24.3);
  const serene = ramp(t, 24.2, 24.8);
  const look: Pt = t < 20.5 ? [-0.7, -0.8] : t < 22 ? [-0.1, 1] : t < 24.3 ? [0.4, 0] : [0, 0];
  const green = window4(t, 22.6, 22.9, 24.0, 24.6);
  const blue = ramp(t, 24.0, 24.9);
  const h = handState(t);
  const eye = (cx: number) => {
    if (closed) return <path d={`M${cx - 34} -604 Q${cx} -586 ${cx + 34} -604`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />;
    const ix = cx + look[0] * 12;
    const iy = -608 + look[1] * 5;
    return (
      <g>
        <path d={`M${cx - 34} -606 Q${cx} -636 ${cx + 34} -606 Q${cx} -588 ${cx - 34} -606Z`} fill="#fbf6ec" />
        <circle cx={ix} cy={iy} r={13} fill="#2b1a10" />
        <circle cx={ix} cy={iy} r={6.5} fill="#070404" />
        <circle cx={ix - 4} cy={iy - 5} r={3.5} fill="#ffffff" />
        <path d={`M${cx - 37} -604 Q${cx} -640 ${cx + 36} -608`} stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
      </g>
    );
  };
  return (
    <g>
      {/* Hair flowing behind the shoulders */}
      <path d={`M-118 -640 C-200 -580 ${-236 + w(1)} -440 ${-270 + w(2)} -290 C-240 -270 -200 -290 -168 -320 C-160 -430 -140 -540 -106 -610Z`} fill={HAIR} stroke={INK} strokeWidth={7} />
      <path d={`M118 -640 C200 -580 ${236 + w(3)} -440 ${270 + w(4)} -290 C240 -270 200 -290 168 -320 C160 -430 140 -540 106 -610Z`} fill={HAIR} stroke={INK} strokeWidth={7} />
      {/* Chest and shoulders */}
      <path d="M-430 20 C-420 -140 -340 -262 -176 -304 L176 -304 C340 -262 420 -140 430 20Z" fill={SKIN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M176 -304 C340 -262 420 -140 430 20 L250 20 C270 -120 250 -220 176 -304Z" fill={SHADE} />
      <path d="M-190 -170 Q-100 -120 -14 -160 M190 -170 Q100 -120 14 -160" stroke={SHADE} strokeWidth={9} fill="none" strokeLinecap="round" />
      <path d="M-300 -150 Q-260 -230 -190 -262" stroke={LIGHT} strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      {/* Rudraksha mala */}
      {[0, 1].map((k) =>
        new Array(16).fill(true).map((_, i) => {
          const u = i / 15;
          const x = mix(-96 - k * 30, 96 + k * 30, u);
          const y = -300 + Math.sin(u * Math.PI) * (150 + k * 70);
          return <circle key={`${k}-${i}`} cx={x} cy={y} r={11} fill="#7a3f1c" stroke={INK} strokeWidth={3.5} />;
        }),
      )}
      {/* Neck and throat */}
      <path d="M-80 -296 L-72 -452 L72 -452 L80 -296Z" fill={SKIN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M40 -300 L50 -452 L72 -452 L80 -296Z" fill={SHADE} />
      {blue > 0 && <ellipse cx={0} cy={-384} rx={60} ry={40} fill="#1f3f9a" opacity={0.85 * blue} />}
      {green > 0 && <circle cx={0} cy={-384} r={120} fill="url(#nkThroatG)" opacity={green * (0.75 + Math.sin(t * 14) * 0.25)} />}
      {blue > 0 && <circle cx={0} cy={-384} r={150} fill="url(#nkThroatB)" opacity={blue * (0.85 + Math.sin(t * 3) * 0.1)} />}
      {/* Head */}
      <g transform={`rotate(${tilt} 0 -452)`}>
        <ellipse cx={-124} cy={-590} rx={22} ry={40} fill={SKIN} stroke={INK} strokeWidth={7} />
        <ellipse cx={124} cy={-590} rx={22} ry={40} fill={SHADE} stroke={INK} strokeWidth={7} />
        <path d="M-122 -604 C-124 -500 -82 -440 0 -430 C82 -440 124 -500 122 -604 C120 -700 62 -744 0 -744 C-62 -744 -120 -700 -122 -604Z" fill={SKIN} stroke={INK} strokeWidth={9} />
        <path d="M60 -730 C104 -706 124 -660 122 -604 C124 -520 96 -468 44 -440 C84 -500 96 -620 60 -730Z" fill={SHADE} />
        <circle cx={-128} cy={-540} r={22} fill="none" stroke={INK} strokeWidth={14} />
        <circle cx={-128} cy={-540} r={22} fill="none" stroke={GOLD} strokeWidth={8} />
        <circle cx={128} cy={-540} r={22} fill="none" stroke={INK} strokeWidth={14} />
        <circle cx={128} cy={-540} r={22} fill="none" stroke={GOLD} strokeWidth={8} />
        {/* Tripundra and the third eye */}
        {[-704, -690, -676].map((y) => (
          <path key={y} d={`M-84 ${y} Q0 ${y - 16} 84 ${y}`} stroke="#f4f1e6" strokeWidth={8} fill="none" strokeLinecap="round" />
        ))}
        <path d="M0 -708 Q9 -690 0 -670 Q-9 -690 0 -708Z" fill="#d11f32" stroke={INK} strokeWidth={3} />
        {serene > 0 && <circle cx={0} cy={-690} r={30} fill="url(#nkHalo)" opacity={serene * 0.8} />}
        {/* Brows: steady, straining when the poison burns */}
        <path d={`M-104 ${-640 + strain * 4} Q-60 ${-668 + strain * 8} -20 ${-648 + strain * 10}`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
        <path d={`M104 ${-640 + strain * 4} Q60 ${-668 + strain * 8} 20 ${-648 + strain * 10}`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />
        {eye(-58)}
        {eye(58)}
        <path d="M-4 -600 L-16 -546 Q-4 -534 14 -544" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        {h.toMouth < 0.5 && (
          <>
            <path d={serene > 0.5 ? "M-38 -500 Q0 -484 38 -500" : "M-36 -498 Q0 -492 36 -498"} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M-20 -484 Q0 -478 20 -484" stroke={SHADE} strokeWidth={6} fill="none" strokeLinecap="round" />
          </>
        )}
        {/* Hair cap and tall jata with the crescent moon */}
        <path d="M-124 -616 C-130 -724 -70 -766 0 -770 C70 -766 130 -724 124 -616 C106 -692 60 -716 0 -716 C-60 -716 -106 -692 -124 -616Z" fill={HAIR} stroke={INK} strokeWidth={8} />
        <path d="M-74 -746 C-96 -826 -52 -906 0 -922 C52 -906 96 -826 74 -746Z" fill={HAIR} stroke={INK} strokeWidth={8} />
        <path d="M-30 -760 Q-44 -830 -14 -890 M26 -760 Q40 -836 10 -896" stroke="#3a2c40" strokeWidth={6} fill="none" />
        {new Array(9).fill(true).map((_, i) => (
          <circle key={i} cx={-64 + i * 16} cy={-770 + Math.sin((i / 8) * Math.PI) * 8} r={7} fill="#7a3f1c" stroke={INK} strokeWidth={2.5} />
        ))}
        <path d="M44 -880 A40 40 0 1 0 84 -820 A30 30 0 1 1 44 -880Z" fill="#fff4d0" stroke={INK} strokeWidth={5} />
      </g>
      <Palms t={t} />
    </g>
  );
};

// Parvati, chest-up, turned toward Shiva. Origin = bottom centre of her bust.
export const ParvatiBust: React.FC<{ readonly t: number; readonly reach: Pt }> = ({ t, reach }) => {
  const r = ease(ramp(t, 23.05, 23.6)) * (1 - ease(ramp(t, 25.4, 26.0)));
  const hand: Pt = [mix(-240, reach[0], r), mix(120, reach[1], r)];
  const elbow: Pt = [mix(-260, (reach[0] - 230) / 2 - 20, r), mix(20, -200, r)];
  const worry = window4(t, 22.9, 23.2, 24.0, 24.5);
  const SK = "#f1c09a";
  const SKS = "#d9a07a";
  return (
    <g>
      <path d="M40 -560 C140 -520 170 -380 160 -220 L60 -220 C80 -360 60 -480 20 -540Z" fill={HAIR} stroke={INK} strokeWidth={7} />
      <circle cx={80} cy={-500} r={62} fill={HAIR} stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={40 + i * 20} cy={-448 + Math.abs(i - 2) * 6} r={7} fill="#fffaf0" stroke={INK} strokeWidth={2} />
      ))}
      <path d="M-300 20 C-292 -120 -230 -214 -110 -244 L110 -244 C230 -214 292 -120 300 20Z" fill={SK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M-270 20 C-210 -150 -130 -236 -60 -248 L50 -248 C10 -170 -30 -90 -40 20Z" fill="#c8203a" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M50 -248 C10 -170 -30 -90 -40 20" stroke={GOLD} strokeWidth={12} fill="none" />
      <path d="M-40 -300 L-36 -250 L40 -250 L44 -300Z" fill={SK} />
      <path d="M-60 -250 Q0 -200 60 -250" stroke={GOLD} strokeWidth={10} fill="none" />
      <path d="M-70 -246 Q0 -170 70 -246" stroke={INK} strokeWidth={4} fill="none" />
      <path d="M-70 -246 Q0 -170 70 -246" stroke={GOLD} strokeWidth={6} fill="none" strokeDasharray="4 8" />
      {/* Head, three-quarter view to the left */}
      <path d="M-100 -440 C-104 -360 -62 -310 -12 -306 C40 -310 86 -350 90 -420 C92 -500 40 -540 -10 -540 C-60 -540 -98 -500 -100 -440Z" fill={SK} stroke={INK} strokeWidth={8} />
      <path d="M50 -520 C84 -490 94 -440 88 -410 C84 -360 60 -330 30 -312 C60 -360 70 -440 50 -520Z" fill={SKS} />
      <path d={`M-84 ${-476 + worry * 4} Q-60 ${-490 + worry * 6} -34 ${-478 + worry * 4} M-10 ${-478 + worry * 4} Q14 ${-490 + worry * 6} 36 ${-476}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {[
        [-58, 44],
        [8, 40],
      ].map(([cx, wd]) => (
        <g key={cx}>
          <path d={`M${cx - wd / 2} -448 Q${cx} -468 ${cx + wd / 2} -448 Q${cx} -436 ${cx - wd / 2} -448Z`} fill="#fbf6ec" />
          <circle cx={cx - 8} cy={-450} r={8} fill="#2b1a10" />
          <circle cx={cx - 10} cy={-453} r={2.5} fill="#fff" />
          <path d={`M${cx - wd / 2 - 8} -444 Q${cx} -472 ${cx + wd / 2} -450`} stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
      ))}
      <path d="M-32 -442 L-50 -392 Q-40 -382 -26 -388" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={-48} cy={-384} r={9} fill="none" stroke={GOLD} strokeWidth={4} />
      <path d="M-50 -354 Q-28 -344 -8 -354 Q-28 -336 -50 -354Z" fill="#b8243a" stroke={INK} strokeWidth={3} />
      <circle cx={-26} cy={-498} r={8} fill="#d11f32" stroke={INK} strokeWidth={2} />
      {/* Hair, sindoor, crown, earring */}
      <path d="M-104 -448 C-112 -540 -40 -572 0 -570 C60 -568 104 -530 96 -440 C80 -500 40 -524 -10 -522 C-50 -522 -90 -500 -104 -448Z" fill={HAIR} stroke={INK} strokeWidth={7} />
      <path d="M-20 -522 L-24 -556" stroke="#d11f32" strokeWidth={7} strokeLinecap="round" />
      <path d="M-76 -548 L-84 -612 L-50 -590 L-22 -650 L6 -590 L40 -612 L34 -548 Q-20 -566 -76 -548Z" fill={GOLD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={-22} cy={-580} r={10} fill="#d11f32" stroke={INK} strokeWidth={3} />
      <path d="M78 -400 L78 -380 M66 -380 Q78 -396 90 -380 L86 -360 L70 -360Z" stroke={INK} strokeWidth={3} fill={GOLD} />
      {/* Her arm reaching to his throat */}
      {r > 0.02 && (
        <g>
          <path d={`M-200 -180 Q${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`} stroke={INK} strokeWidth={62} fill="none" strokeLinecap="round" />
          <path d={`M-200 -180 Q${elbow[0]} ${elbow[1]} ${hand[0]} ${hand[1]}`} stroke={SK} strokeWidth={50} fill="none" strokeLinecap="round" />
          <path d={`M${hand[0] + 40} ${hand[1] + 14} q10 -8 22 -4`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />
          <path
            d={`M${hand[0] + 20} ${hand[1] + 24} C${hand[0] - 20} ${hand[1] + 30} ${hand[0] - 60} ${hand[1] + 10} ${hand[0] - 70} ${hand[1] - 20} C${hand[0] - 60} ${hand[1] - 34} ${hand[0] - 20} ${hand[1] - 30} ${hand[0] + 20} ${hand[1] - 20}Z`}
            fill={SK}
            stroke={INK}
            strokeWidth={6}
            strokeLinejoin="round"
          />
        </g>
      )}
    </g>
  );
};

// The poison pulled out of the sky into Shiva's palms (screen coordinates)
export const STREAM = "M-160 250 C200 110 430 380 500 620 C560 800 690 900 820 880";
const STREAM_LEN = getLength(STREAM);

export const PoisonStream: React.FC<{ readonly t: number }> = ({ t }) => {
  const head = ease(ramp(t, B.gather[0], B.gather[0] + 0.9));
  const tail = ease(ramp(t, B.gather[0] + 1.0, B.gather[1] + 0.2));
  if (head <= 0 || tail >= 1) return null;
  const seg = (w: number, col: string, op = 1) => (
    <path
      d={STREAM}
      stroke={col}
      strokeWidth={w}
      fill="none"
      strokeLinecap="round"
      strokeDasharray={`${(head - tail) * STREAM_LEN} ${STREAM_LEN}`}
      strokeDashoffset={-tail * STREAM_LEN}
      opacity={op}
    />
  );
  return (
    <g>
      {seg(96, INK)}
      {seg(82, "#2f6a34")}
      {seg(40, "#6fae4f", 0.8)}
      {seg(10, "#caff9a", 0.9)}
      {new Array(22).fill(true).map((_, i) => {
        const u = tail + (((i / 22 + t * 0.9) % 1) * (head - tail));
        const p = getPointAtLength(STREAM, u * STREAM_LEN);
        if (!p) return null;
        const j = (random(`sj${i}`) - 0.5) * 60;
        return <circle key={i} cx={p.x + j} cy={p.y + j * 0.5} r={8 + random(`sr${i}`) * 10} fill="#caff9a" opacity={0.7} />;
      })}
    </g>
  );
};

// Background for the close-up: poison storm that clears to a golden dawn
const SWIRL = new Array(26).fill(true).map((_, i) => ({ a: random(`sa${i}`) * Math.PI * 2, d: 700 + random(`sd${i}`) * 500, r: 90 + random(`sr${i}`) * 110 }));

export const CloseupSky: React.FC<{ readonly t: number }> = ({ t }) => {
  const clear = ease(ramp(t, B.clear[0], B.clear[1]));
  const suck = gathered(t);
  return (
    <g>
      <rect width={1920} height={1080} fill="url(#nkStormG)" />
      <g filter="url(#nkSmoke2)">
      {SWIRL.map((s, i) => {
        const a = s.a + t * 0.25 + suck * 1.5;
        const d = s.d * (1 - suck * 0.6);
        const x = 820 + Math.cos(a) * d;
        const y = 480 + Math.sin(a) * d * 0.55;
        const r = s.r * (1 - suck * 0.7);
        return (
          <circle key={i} cx={x} cy={y} r={r * 1.2} fill="url(#nkPuff2)" opacity={1 - suck * 0.8} />
        );
      })}
      </g>
      <rect width={1920} height={1080} fill="url(#nkDawn)" opacity={clear} />
      <g transform={`translate(820 440) rotate(${t * 4})`} opacity={clear * 0.8}>
        {new Array(16).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 22.5})`} d="M-30 -140 L0 -1100 L30 -140Z" fill="#fff4c8" opacity={0.35} />
        ))}
      </g>
      <circle cx={820} cy={440} r={420} fill="url(#nkHalo)" opacity={clear * 0.7} />
      {[
        [220, 260, 1.1],
        [1600, 200, 0.9],
        [1380, 420, 0.7],
      ].map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x + t * 6} ${y}) scale(${s})`} opacity={clear}>
          <path d="M-160 30 C-170 -10 -110 -30 -70 -14 C-50 -60 30 -66 50 -24 C90 -44 170 -20 160 30Z" fill="#fff8ea" />
        </g>
      ))}
    </g>
  );
};
