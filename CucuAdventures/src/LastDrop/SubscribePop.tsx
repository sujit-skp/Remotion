import React from "react";
import { AbsoluteFill, Html5Audio, Sequence, staticFile } from "remotion";
import { FONT, FPS, bump, clamp01, ease, pop, ramp } from "./theme";

// A small "Subscribe" reminder that pops into the top-right corner about every 3 minutes (user, 2026-10-06):
// a red button, a tapping hand, the button turns grey "SUBSCRIBED" and the bell rings, then it slides away. Screen space,
// 1920×1080 film only (the Shorts don't show it). Times are chosen in calm moments with nobody in the top-right corner.
export const POP_TIMES = [182, 340, 545, 722, 905, 1083, 1262];
const DUR = 3.6;

const PopArt: React.FC<{ readonly u: number }> = ({ u }) => {
  // u = seconds since this pop started
  const inS = pop(u, 0, 0.4);
  const out = ease(ramp(u, DUR - 0.45, DUR));
  const press = bump(u, 1.15, 1.4);
  const done = u > 1.3;
  const handIn = ease(ramp(u, 0.45, 1.0));
  const bell = done ? Math.sin(u * 28) * 18 * (1 - ramp(u, 2.2, 2.8)) : 0;
  const red = done ? "#9aa6bd" : "#ff2d3d";
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <g transform={`translate(${1650 + out * 420} 92) scale(${inS * (1 - press * 0.08)})`} opacity={1 - out * 0.3}>
        <rect x={-150} y={-36} width={300} height={72} rx={36} fill={red} stroke={done ? "#7c879d" : "#c4101f"} strokeWidth={3} />
        <rect x={-140} y={-29} width={280} height={22} rx={11} fill="#ffffff" opacity={0.18} />
        {done ? (
          <>
            <path d="M-112 2 L-98 16 L-76 -10" stroke="#ffffff" strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <text x={14} y={11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={30} fill="#ffffff">
              SUBSCRIBED
            </text>
          </>
        ) : (
          <>
            <rect x={-118} y={-17} width={46} height={34} rx={10} fill="#ffffff" />
            <path d="M-101 -9 L-101 9 L-86 0Z" fill="#ff2d3d" />
            <text x={22} y={12} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={34} fill="#ffffff">
              SUBSCRIBE
            </text>
          </>
        )}
        <g transform={`translate(196 0) rotate(${bell})`}>
          <circle r={30} fill="#ffd23f" stroke="#e0a800" strokeWidth={3} />
          <path d="M-13 10 Q-13 -14 0 -15 Q13 -14 13 10 L17 14 L-17 14Z" fill="#ffffff" />
          <circle cy={18} r={4} fill="#ffffff" />
        </g>
        {/* the tapping hand comes up from below-right */}
        {handIn > 0.01 && u < DUR - 0.4 && (
          <g transform={`translate(${40 + (1 - handIn) * 160} ${30 + (1 - handIn) * 140 - press * 10}) rotate(-20)`}>
            <path d="M-12 0 L-12 -46 Q-12 -58 0 -58 Q12 -58 12 -46 L12 -8 L30 -6 Q42 -4 42 10 L40 44 Q38 58 22 58 L-8 58 Q-26 56 -30 38 L-34 12 Q-34 2 -24 2Z" fill="#ffffff" stroke="#9aa6bd" strokeWidth={3} strokeLinejoin="round" />
            <rect x={-28} y={56} width={64} height={16} rx={6} fill="#ff8fc7" />
          </g>
        )}
      </g>
    </svg>
  );
};

export const SubscribePops: React.FC<{ readonly t: number }> = ({ t }) => {
  const at = POP_TIMES.find((p) => t >= p && t < p + DUR);
  return (
    <>
      {at !== undefined && (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: clamp01((t - at) / 0.1) }}>
          <PopArt u={t - at} />
        </AbsoluteFill>
      )}
      {POP_TIMES.map((p) => (
        <React.Fragment key={p}>
          <Sequence from={Math.round(p * FPS)} durationInFrames={Math.round(0.8 * FPS)} layout="none" name="pop">
            <Html5Audio src={staticFile("sfx/pop-small.mp3")} volume={0.5} />
          </Sequence>
          <Sequence from={Math.round((p + 1.2) * FPS)} durationInFrames={Math.round(0.6 * FPS)} layout="none" name="click">
            <Html5Audio src={staticFile("sfx/click.mp3")} volume={0.6} />
          </Sequence>
          <Sequence from={Math.round((p + 1.35) * FPS)} durationInFrames={Math.round(1.2 * FPS)} layout="none" name="ding">
            <Html5Audio src={staticFile("sfx/notification.mp3")} volume={0.35} />
          </Sequence>
        </React.Fragment>
      ))}
    </>
  );
};
