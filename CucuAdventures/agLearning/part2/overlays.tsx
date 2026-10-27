// Visual overlays, badges, and play-along callouts for Part 2 (320.0s – 635.0s)
// All overlays follow strict title-safe position (y = 180), high-contrast solid fills, and no font stroke distortion.

import React from "react";
import { TITLE_FONT, ol } from "../../src/Pigs/theme";

const ease = (k: number) => k * k * (3 - 2 * k);
const ramp = (now: number, a: number, b: number) => ease(Math.min(1, Math.max(0, (now - a) / (b - a))));

// -------------------------------- Play-Along: Feather Color Game Badges (539.5s – 556.5s)
export const FeatherGameOverlay: React.FC<{ now: number }> = ({ now }) => {
  if (now < 539.5 || now > 556.5) return null;

  const isRed = now >= 541.0 && now < 543.5;
  const isOrange = now >= 543.5 && now < 546.0;
  const isYellow = now >= 546.0 && now < 549.0;
  const isKidsTurn = now >= 549.0 && now < 551.5;
  const isPraise = now >= 551.5 && now < 556.5;

  let text = "";
  let badgeColor = "#ff3b4f";
  let textColor = "#ffffff";
  let width = 560;

  if (isRed) {
    text = "🪶 RED!";
    badgeColor = "#ff3b4f";
    textColor = "#ffffff";
    width = 460;
  } else if (isOrange) {
    text = "🪶 ORANGE!";
    badgeColor = "#ff8a1f";
    textColor = "#ffffff";
    width = 500;
  } else if (isYellow) {
    text = "🪶 YELLOW!";
    badgeColor = "#ffcf2e";
    textColor = "#3a2147";
    width = 500;
  } else if (isKidsTurn) {
    text = "⭐ SAY THEM TOGETHER! ⭐";
    badgeColor = "#3ed17a";
    textColor = "#ffffff";
    width = 660;
  } else if (isPraise) {
    text = "🎉 WELL DONE, EAGLE EYES! 🎉";
    badgeColor = "#2f8cff";
    textColor = "#ffffff";
    width = 720;
  } else {
    return null;
  }

  const bob = Math.sin(now * 10) * 0.04;

  return (
    <g transform={`translate(960 180) scale(${1 + bob})`}>
      <rect
        x={-width / 2}
        y={-45}
        width={width}
        height={90}
        rx={28}
        fill={badgeColor}
        {...ol("#3a2147", 3.5)}
      />
      <text
        x={0}
        y={14}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={36}
        fill={textColor}
      >
        {text}
      </text>
    </g>
  );
};

// -------------------------------- Big Sneeze Impact Badge (ACHOO!)
export const AchooBadge: React.FC<{ now: number; tSneeze: number }> = ({ now, tSneeze }) => {
  if (now < tSneeze || now > tSneeze + 2.5) return null;
  const op = ramp(now, tSneeze, tSneeze + 0.2) * (1 - ramp(now, tSneeze + 2.0, tSneeze + 2.5));
  const scale = 1 + Math.sin((now - tSneeze) * 8) * 0.08;

  return (
    <g transform={`translate(960 220) scale(${scale})`} opacity={op}>
      <rect x={-260} y={-55} width={520} height={110} rx={32} fill="#ffffff" {...ol("#ff3b4f", 4.5)} />
      <text x={0} y={16} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={54} fill="#ff3b4f">
        💨 A-CHOO! 💨
      </text>
    </g>
  );
};

// -------------------------------- Scooter's Surf Ride Badge (610.0s – 614.5s)
export const ScooterRideBadge: React.FC<{ now: number }> = ({ now }) => {
  if (now < 610.2 || now > 614.5) return null;
  const op = ramp(now, 610.2, 610.8) * (1 - ramp(now, 613.8, 614.5));

  return (
    <g transform="translate(960 180)" opacity={op}>
      <rect x={-320} y={-45} width={640} height={90} rx={28} fill="#ffcf2e" {...ol("#3a2147", 3.5)} />
      <text x={0} y={14} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill="#3a2147">
        🏄 WHEE! SURFING ON A STICK! 🏄
      </text>
    </g>
  );
};

// -------------------------------- Penny's Builder's Rhyme Overlay (507.5s – 519.5s)
export const PennyRhymeOverlay: React.FC<{ now: number }> = ({ now }) => {
  if (now < 507.5 || now > 519.5) return null;
  const op = ramp(now, 507.5, 508.2) * (1 - ramp(now, 518.8, 519.5));

  return (
    <g transform="translate(960 180)" opacity={op}>
      <rect
        x={-450}
        y={-55}
        width={900}
        height={110}
        rx={32}
        fill="#ffffff"
        {...ol("#ff3b4f", 4)}
      />
      <text
        x={0}
        y={-10}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={30}
        fill="#ff3b4f"
      >
        "Measure it once, measure it twice,
      </text>
      <text
        x={0}
        y={30}
        textAnchor="middle"
        fontFamily={TITLE_FONT}
        fontWeight={800}
        fontSize={30}
        fill="#3a2147"
      >
        Build it together, sturdy and nice!"
      </text>
    </g>
  );
};
