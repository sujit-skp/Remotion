// PART 4, sequences D–F (6:18.75 – 6:50.15): prepare the night before, prime the workspace, a book on the pillow
import React from "react";
import { interpolateColors } from "remotion";
import { Floor } from "../../ExtremeWealth/lib/backgrounds";
import { NightRoom } from "../../ExtremeWealth/lib/backgrounds2";
import { Cloud, Draw, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Door, Tag } from "../../ExtremeWealth/lib/props";
import { Sweat } from "../../ExtremeWealth/lib/props3";
import { Dumbbell } from "../../ExtremeWealth/lib/props4";
import { FLOOR_Y, GOLD, GREEN, H, RED, SceneProps, TITLE_FONT, W, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot, ease } from "../../WhenYouDie/lib/camera";
import { TennisShoe } from "../../WhenYouDie/lib/props";
import { Book } from "../../WhenYouDie/lib/props6";
import { Glow } from "../../WhenYouDie/lib/spirit";
import { Hero } from "../lib/cast";
import { CHAIR_X, HomeOffice, MON_X, MON_Y } from "../lib/sets";
import { SIT_Y } from "./cues";
import { BigBed, EyeIcon, FeetShoes, FigureBonnet, GymClothes, Headband, NightCap, WaterBottle } from "./props";

const FULL = (color: string, opacity: number) =>
  opacity <= 0 ? null : <rect x={-80} y={-80} width={W + 160} height={H + 160} fill={color} stroke="none" opacity={opacity} />;

// D — "To decrease friction for the things you want to do, basically treat your future self like a very forgetful toddler.
// Prepare the night before. Want to work out? Lay out your gym clothes, shoes, and water bottle.
// Make it so you'd have to spend more energy avoiding them than putting them on."
export const D_NightBefore: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const night = ramp(now, 384.69, 385.4) * ramp(now, 390.69, 391.4, 1, 0);
  const dusk = ramp(now, 390.69, 391.4);
  const wallTop = interpolateColors(night, [0, 1], [interpolateColors(dusk, [0, 1], ["#ffd6a5", "#fff0c2"]), "#2b3566"]);
  const wallBot = interpolateColors(night, [0, 1], [interpolateColors(dusk, [0, 1], ["#ffb870", "#ffd98a"]), "#1e2549"]);
  const sky = interpolateColors(night, [0, 1], [interpolateColors(dusk, [0, 1], ["#ff9f6b", "#9ed8ff"]), "#0f163a"]);
  const toddler = popAt(now, 381.94) * ramp(now, 384.6, 385.0, 1, 0);
  const toDoor = ease(ramp(now, 387.4, 388.1));
  const back = ease(ramp(now, 390.7, 391.2));
  const go = ease(ramp(now, 394.4, 395.09));
  const hx = 520 + 630 * toDoor - 150 * back + 300 * go;
  const walking = (now > 387.4 && now < 388.1) || (now > 390.7 && now < 391.2) || now > 394.4;
  const geared = now >= 393.65;
  const itemsOut = ramp(now, 393.65, 393.9, 1, 0);
  const reach = (t: number) => now > t - 0.2 && now < t + 0.4;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [378.75, 1, 960, 540],
          [381.7, 1, 960, 540],
          [382.6, 1.2, 760, 600],
          [384.5, 1.2, 760, 600],
          [385.4, 1, 960, 540],
          [387.3, 1, 960, 540],
          [388.2, 1.2, 1200, 620],
          [392.2, 1.2, 1200, 620],
          [392.8, 1.08, 1080, 560],
        ]}
      >
        <defs>
          <linearGradient id="p4d-wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={wallTop} />
            <stop offset="100%" stopColor={wallBot} />
          </linearGradient>
        </defs>
        <rect x={-80} y={-80} width={W + 160} height={H + 160} fill="url(#p4d-wall)" stroke="none" />
        {/* window with the sky (sunset → night → morning) */}
        <rect x={140} y={150} width={380} height={300} rx={12} fill={sky} strokeWidth={8} />
        {night > 0 && (
          <g opacity={night}>
            <circle cx={420} cy={230} r={40} fill="#fff4c2" stroke="none" />
            <circle cx={405} cy={220} r={40} fill={sky} stroke="none" />
            {[
              [200, 210],
              [270, 380],
              [460, 400],
            ].map(([sx, sy]) => (
              <circle key={sx} cx={sx} cy={sy} r={5} fill={WHITE} stroke="none" />
            ))}
          </g>
        )}
        {dusk > 0 && <circle cx={430} cy={240} r={44} fill="#ffe066" stroke="none" opacity={dusk} />}
        <path d="M 330 150 L 330 450 M 140 300 L 520 300" strokeWidth={8} />
        <Floor color={interpolateColors(night, [0, 1], ["#c9a27a", "#3a3050"])} stripe={interpolateColors(night, [0, 1], ["#b88f66", "#2e2640"])} />
        {/* coat hooks */}
        <path d="M 1720 420 L 1880 420" strokeWidth={10} stroke="#8a5a3c" />
        <Door x={1500} scale={1} open={ramp(now, 394.4, 395.0)} />
        {/* the night-before kit, laid out in front of the door */}
        <g opacity={itemsOut}>
          <GymClothes x={1310} y={FLOOR_Y} s={popAt(now, 388.15)} />
          <TennisShoe x={1450} y={FLOOR_Y - 14} s={0.42 * popAt(now, 388.73)} />
          <TennisShoe x={1545} y={FLOOR_Y - 14} s={0.42 * popAt(now, 388.85)} />
          <WaterBottle x={1660} y={FLOOR_Y} s={0.8 * popAt(now, 389.9)} />
        </g>
        {/* the forgetful toddler (future you) */}
        {toddler > 0.01 && (
          <g>
            <Hero
              x={900}
              y={FLOOR_Y}
              scale={0.95 * toddler}
              facing={now > 383.4 ? -1 : 1}
              expression={now > 383.06 ? "worried" : "happy"}
              walkPhase={now > 383.06 ? now * 6 : undefined}
              leftArm={now > 383.06 ? 140 : 40}
              rightArm={now > 383.06 ? 140 : 40}
            />
            <FigureBonnet x={900} y={FLOOR_Y} s={0.95 * toddler} bob={now > 383.06 ? -Math.abs(Math.sin(now * 6)) * 6 : 0} />
            <Tag x={900} y={500} text="FUTURE YOU" size={44} color="#1f63c6" scale={popAt(now, 382.25) * toddler} rotate={-3} />
            {[0, 1].map((i) => (
              <Title key={i} x={1010 + i * 60} y={600 - i * 50} text="?" size={80 - i * 16} color={GOLD} scale={popAt(now, 383.06 + i * 0.2) * toddler} rotate={10 + i * 8} />
            ))}
          </g>
        )}
        {/* "Want to work out?" */}
        <g opacity={ramp(now, 387.3, 387.6, 1, 0)}>
          <circle cx={600} cy={380} r={14} fill={WHITE} opacity={popAt(now, 386.25)} />
          <circle cx={650} cy={330} r={20} fill={WHITE} opacity={popAt(now, 386.3)} />
          <Cloud x={780} y={250} scale={0.5 * popAt(now, 386.35)} />
          <g transform={`translate(780 250) scale(${1.3 * popAt(now, 386.44)})`}>
            <Dumbbell s={1} />
          </g>
        </g>
        {/* the hero */}
        <Hero
          x={hx}
          y={FLOOR_Y}
          scale={1.7}
          facing={now > 390.7 && now < 391.2 ? -1 : 1}
          walkPhase={walking ? now * 9 : undefined}
          expression={geared ? "happy" : now > 392.57 ? "worried" : now > 382.7 && now < 384.6 ? "grin" : now > 381.13 ? "smug" : "neutral"}
          rightArm={reach(388.15) || reach(388.73) || reach(389.9) ? 55 : geared ? 70 : 25}
          leftArm={now > 381.6 && now < 384.4 ? 70 : 25}
          rightItem={geared ? <WaterBottle x={0} y={40} s={0.45} /> : undefined}
        />
        {geared && (
          <>
            <Headband x={hx} y={FLOOR_Y} s={1.7} bob={walking ? -Math.abs(Math.sin(now * 9)) * 6 : 0} />
            <FeetShoes x={hx} y={FLOOR_Y} s={1.7} />
          </>
        )}
        {now > 392.6 && now < 393.65 && <Sweat x={hx + 70} y={FLOOR_Y - 520} s={1.2} />}
        <Tag x={1100} y={300} text="AVOIDING = EFFORT" size={48} color={RED} scale={popAt(now, 392.57) * ramp(now, 393.5, 393.65, 1, 0)} rotate={-3} />
        <Tag x={1100} y={300} text="PUTTING ON = EASY" size={48} color={GREEN} scale={popAt(now, 393.65)} rotate={3} />
      </Shot>
    </Stage>
  );
};

// E — "Prime your workspace. If you need to write a report, open the document before you walk away.
// When you sit down, step one is already done."
const ReportDoc: React.FC<{ readonly now: number }> = ({ now }) => (
  <g>
    <rect x={-300} y={-225} width={600} height={400} fill={WHITE} strokeWidth={4} />
    <text x={-260} y={-160} fontFamily={TITLE_FONT} fontSize={64} fill="#1f63c6" stroke="none">
      REPORT
    </text>
    {[-90, -40, 10, 60, 110].map((ly, i) => (
      <path key={ly} d={`M -260 ${ly} L ${i === 4 ? 40 : 250} ${ly}`} stroke="#b9c2cc" strokeWidth={14} />
    ))}
    {Math.floor(now * 2) % 2 === 0 && <path d="M 60 96 L 60 126" strokeWidth={8} />}
  </g>
);
export const E_Workspace: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const open = 398.29;
  const evening = ramp(now, 399.9, 400.6, 1, 0);
  const clock = ramp(now, 399.9, 400.6, 18, 32);
  const away = ease(ramp(now, 399.65, 400.45));
  const back = ease(ramp(now, 400.67, 401.15));
  const seated = now >= 401.17;
  const hx = 1000 - 620 * away + 420 * back;
  const walking = (now > 399.65 && now < 400.45) || (now > 400.67 && now < 401.15);
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [395.09, 1, 960, 540],
          [397.9, 1, 960, 540],
          [398.6, 1.35, 1234, 470],
          [399.45, 1.35, 1234, 470],
          [400.1, 1, 960, 540],
          [401.9, 1, 960, 540],
          [402.8, 1.1, 1060, 480],
        ]}
      >
        <HomeOffice clock={clock} screen={now >= open ? <ReportDoc now={now} /> : undefined} screenColor={now >= open ? "#dfe6ee" : "#1d3b6e"}>
          {evening > 0 && <rect x={150} y={140} width={420} height={340} rx={14} fill="#1e2549" opacity={0.85 * evening} strokeWidth={8} />}
          {evening > 0 && (
            <g opacity={evening}>
              <circle cx={470} cy={230} r={40} fill="#fff4c2" stroke="none" />
              <circle cx={455} cy={220} r={40} fill="#1e2549" stroke="none" />
            </g>
          )}
          <Tag x={MON_X} y={300} text="REPORT" size={46} color="#1f63c6" scale={popAt(now, 397.5) * ramp(now, 398.1, 398.3, 1, 0)} rotate={-3} />
          <Hero
            x={seated ? CHAIR_X + 40 : hx}
            y={seated ? SIT_Y(760, 1.6) : FLOOR_Y}
            scale={1.6}
            sitting={seated}
            facing={now > 399.6 && now < 400.6 ? -1 : 1}
            walkPhase={walking ? now * 10 : undefined}
            expression={seated ? (now > 401.75 ? "grin" : "happy") : now > open ? "smug" : "neutral"}
            rightArm={!seated && now > open - 0.3 && now < 399.5 ? 80 : seated ? (now > 402.2 ? 150 : 85) : 25}
            leftArm={seated && now > 402.2 ? 150 : seated ? -70 : 25}
          />
          {now >= open && now < open + 0.3 && <Glow id="p4e-flash" x={MON_X} y={MON_Y} r={260} color="#ffffff" opacity={ramp(now, open, open + 0.3, 1, 0)} />}
          <Draw d={`M ${MON_X - 70} ${MON_Y + 10} L ${MON_X - 20} ${MON_Y + 60} L ${MON_X + 80} ${MON_Y - 60}`} progress={ramp(now, 401.75, 402.05)} stroke={GREEN} strokeWidth={22} />
          <Stamp now={now} at={402.17} x={1300} y={230} text="STEP 1: DONE" size={50} color={GREEN} rotate={-6} />
        </HomeOffice>
        {FULL("#1e2549", 0.18 * evening)}
      </Shot>
    </Stage>
  );
};

// F — "Keep it visible. Want to read more? Leave a book on your pillow. You have to physically move it to go to sleep."
export const F_Pillow: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const land = ease(ramp(now, 406.4, 406.85));
  const bounce = now > 406.85 ? Math.max(0, Math.sin((now - 406.85) * 14)) * ramp(now, 406.85, 407.3, 30, 0) : 0;
  const walkIn = ease(ramp(now, 407.0, 408.0));
  const toBed = ease(ramp(now, 408.9, 409.4));
  const sat = now >= 409.45;
  const hx = sat ? 760 : -150 + 480 * walkIn + 370 * toBed;
  const walking = (now > 407.0 && now < 408.0) || (now > 408.9 && now < 409.4);
  const inHand = now >= 408.75;
  const bookX = 900 + (570 - 900) * land;
  const bookY = 320 + (690 - 320) * land - bounce;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [403.52, 1, 960, 540],
          [405.2, 1, 960, 540],
          [406.6, 1.2, 760, 620],
          [408.0, 1.2, 760, 620],
          [409.0, 1.05, 860, 560],
        ]}
      >
        <NightRoom />
        {/* nightstand and lamp */}
        <rect x={160} y={760} width={180} height={190} rx={10} fill="#8a5a3c" strokeWidth={6} />
        <Glow id="p4f-lamp" x={250} y={620} r={220} color="#ffe8a3" opacity={0.6} />
        <path d="M 250 760 L 250 660" strokeWidth={8} />
        <path d="M 190 660 L 310 660 L 280 590 L 220 590 Z" fill="#ffd27a" strokeWidth={6} />
        <BigBed x={900} />
        <EyeIcon x={900} y={250} s={0.8 * popAt(now, 403.69) * ramp(now, 405.0, 405.3, 1, 0)} look={Math.sin(now * 3)} />
        <Tag x={900} y={400} text="KEEP IT VISIBLE" size={48} color="#7b4bd6" scale={popAt(now, 403.81) * ramp(now, 405.0, 405.3, 1, 0)} rotate={-3} />
        {/* the book, then the hero who has to move it */}
        {!inHand && (
          <g transform={`translate(${bookX} ${bookY}) rotate(${(1 - land) * -10})`}>
            <Book x={0} y={0} s={(0.8 - 0.25 * land) * popAt(now, 405.4)} />
          </g>
        )}
        {now > 405.4 && now < 406.9 && [0, 1, 2].map((i) => <Sparkle key={i} x={bookX + Math.cos(now * 2 + i * 2.1) * 140} y={bookY + Math.sin(now * 2 + i * 2.1) * 90} size={22} now={now} phase={i} color={GOLD} />)}
        <Hero
          x={hx}
          y={sat ? SIT_Y(750, 1.6) : FLOOR_Y}
          scale={1.6}
          sitting={sat}
          facing={1}
          walkPhase={walking ? now * 10 : undefined}
          expression={sat ? "happy" : now > 408.06 ? "neutral" : "smug"}
          rightArm={now > 408.3 && now < 408.9 ? 75 : inHand ? 70 : 25}
          leftArm={sat ? 70 : 25}
          rightItem={inHand ? <Book x={sat ? -40 : 0} y={sat ? -10 : 0} s={sat ? 0.3 : 0.25} /> : undefined}
        />
        <NightCap x={hx} y={sat ? SIT_Y(750, 1.6) : FLOOR_Y} s={1.6} bob={sat ? 42 : walking ? -Math.abs(Math.sin(now * 10)) * 6 : 0} />
        {sat && [0, 1, 2].map((i) => <Sparkle key={i} x={760 + Math.cos(now + i * 2.1) * 260} y={420 + Math.sin(now + i * 2.1) * 90} size={22} now={now} phase={i} color={GOLD} />)}
        <Title x={1100} y={300} text="MOVE IT" size={70} color={GOLD} scale={popAt(now, 408.65, 10) * ramp(now, 409.5, 409.8, 1, 0)} rotate={-5} />
      </Shot>
    </Stage>
  );
};
