// PART 3, sequence D (4:53.9 – 5:14.0): four temptation bundles in one house cross-section.
// The house is a 2x2 grid of rooms (3840x2160 set units); the camera glides room to room, then pulls back to show all four.
import React from "react";
import { Cloud, HandText, Sparkle, Stage, Title } from "../../ExtremeWealth/lib/draw";
import { Monitor, Tag } from "../../ExtremeWealth/lib/props";
import { Counter } from "../../ExtremeWealth/lib/props2";
import { Coffee, Treadmill } from "../../ExtremeWealth/lib/props3";
import { Phone } from "../../ExtremeWealth/lib/props4";
import { Chair, Stopwatch, Table } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, INK, RED, SceneProps, TITLE_FONT, WHITE, popAt, ramp, useNow } from "../../ExtremeWealth/lib/theme";
import { Shot } from "../../WhenYouDie/lib/camera";
import { Hero } from "../lib/cast";
import { Basket, FoldedPile, Headphones, PairBanner, Ping, Shirt, WashingMachine, WideWash, LockedPhone } from "./props";

const RW = 1920;
const RH = 1080;

const Room: React.FC<{ readonly ox: number; readonly oy: number; readonly id: string; readonly top: string; readonly bottom: string; readonly floor: string; readonly children: React.ReactNode }> = ({
  ox,
  oy,
  id,
  top,
  bottom,
  floor,
  children,
}) => (
  <g transform={`translate(${ox} ${oy})`}>
    <defs>
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor={top} />
        <stop offset="100%" stopColor={bottom} />
      </linearGradient>
    </defs>
    <rect x={0} y={0} width={RW} height={RH} fill={`url(#${id})`} stroke="none" />
    <rect x={0} y={FLOOR_Y} width={RW} height={RH - FLOOR_Y} fill={floor} stroke="none" />
    <path d={`M 0 ${FLOOR_Y} L ${RW} ${FLOOR_Y}`} strokeWidth={6} />
    {children}
  </g>
);

// Sitting Figures rest their hips on a seat: y = seat + 55 * scale
const SIT_Y = (seat: number, scale: number) => seat + 55 * scale;

export const D_Bundles: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  // Room 1 — podcast + laundry
  const fold = now > 295.0 ? Math.sin(now * 5) : 0;
  const pile = Math.min(4, 1 + Math.floor(ramp(now, 295.2, 298.3, 0, 3.99)));
  // Room 2 — show + treadmill
  const tvOn = now >= 299.53;
  // Room 3 — coffee + emails
  const sip = (now > 304.9 && now < 305.7) || (now > 307.6 && now < 308.4);
  const inbox = Math.round(ramp(now, 306.52, 308.0, 48, 0));
  // Room 4 — meditate, then scroll
  const unlock = 312.82;
  const left = ramp(now, 310.9, unlock, 600, 0);
  const mm = Math.floor(left / 60);
  const ss = Math.floor(left % 60);
  const clock = `${mm}:${ss < 10 ? "0" : ""}${ss}`;
  const phoneFly = ramp(now, unlock + 0.15, unlock + 0.55);
  const scrolling = now > unlock + 0.55;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [293.87, 1, 960, 540],
          [295.8, 1.15, 880, 520],
          [298.25, 1.15, 880, 520],
          [299.2, 1, 2880, 540],
          [301.5, 1.1, 2800, 520],
          [302.75, 1.1, 2800, 520],
          [303.6, 1, 2880, 1620],
          [305.5, 1.12, 2780, 1600],
          [308.35, 1.12, 2780, 1600],
          [309.2, 1, 960, 1620],
          [312.95, 1, 960, 1620],
          [313.95, 0.5, 1920, 1080],
        ]}
      >
        <WideWash id="p3d-out" x0={0} y0={0} x1={3840} y1={2160} top="#8a6f5a" bottom="#6e5644" />

        {/* ROOM 1 — laundry, top left */}
        <Room ox={0} oy={0} id="p3d-r1" top="#cff5e2" bottom="#a6e6c6" floor="#7cc9a2">
          <WashingMachine x={1500} s={1} spin={now * 220} />
          <Basket x={1130} />
          <FoldedPile x={900} n={pile} />
          <Hero
            x={640}
            y={FLOOR_Y}
            scale={1.7}
            facing={1}
            expression={now > 296.7 && now < 297.6 ? "shock" : now > 294.6 ? "happy" : "neutral"}
            rightArm={95 + fold * 18}
            leftArm={95 - fold * 18}
            rightItem={<Shirt s={0.9} color={["#ff8fb1", "#7bd389", "#ffd43b", "#9ad0ff"][pile % 4]} />}
          />
          <Headphones x={640} y={FLOOR_Y} s={1.7} pop={popAt(now, 294.52)} />
          {now > 294.7 &&
            [0, 1, 2].map((i) => {
              const k = (((now - 294.7) * 1.2 + i / 3) % 1 + 1) % 1;
              return <path key={i} d={`M ${790 + k * 80} ${400 - k * 40} q 18 30 0 60`} stroke="#2f9e44" strokeWidth={6} opacity={1 - k} transform={`translate(${k * 20} 0)`} />;
            })}
          <circle cx={830} cy={350} r={12} fill={WHITE} opacity={popAt(now, 296.5)} />
          <circle cx={880} cy={310} r={18} fill={WHITE} opacity={popAt(now, 296.55)} />
          <Cloud x={1080} y={320} scale={0.62 * popAt(now, 296.63)} />
          <HandText x={1080} y={326} text={"WHO DID\nIT?!"} size={46} color="#7b1f4a" scale={popAt(now, 296.7)} />
          <PairBanner x={960} y={170} now={now} left="PODCAST" right="LAUNDRY" atL={297.44} atR={298.06} />
        </Room>

        {/* ROOM 2 — treadmill + TV, top right */}
        <Room ox={RW} oy={0} id="p3d-r2" top="#ffe6b5" bottom="#ffc978" floor="#e0a25a">
          <rect x={1220} y={560} width={460} height={20} rx={6} fill="#b06a3b" strokeWidth={5} />
          <Monitor x={1450} y={390} scale={0.5} screen={tvOn ? "#2b6cb0" : "#1b1b1b"}>
            {tvOn && (
              <g>
                <rect x={-380} y={60} width={760} height={135} fill="#7bc47f" stroke="none" />
                <circle cx={-160} cy={-40} r={46} fill={WHITE} strokeWidth={8} />
                <circle cx={140} cy={-40} r={46} fill={WHITE} strokeWidth={8} />
                <path d="M -160 6 L -160 120 M 140 6 L 140 120" strokeWidth={10} />
                <path d="M -40 -120 Q 0 -160 40 -120" stroke={RED} strokeWidth={10} />
                <rect x={-330} y={-220} width={660} height={96} rx={14} fill={INK} opacity={popAt(now, 299.95) > 0.5 ? 0.75 : 0} />
                {popAt(now, 299.95) > 0.5 && (
                  <text x={0} y={-172} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={64} fill={WHITE} stroke="none">
                    NEXT EPISODE ▶
                  </text>
                )}
              </g>
            )}
          </Monitor>
          <Treadmill x={820} now={now} />
          <Hero x={760} y={FLOOR_Y - 70} scale={1.7} facing={1} walkPhase={now * 8} expression={tvOn ? "grin" : "neutral"} leftArm={30} rightArm={30} />
          <PairBanner x={960} y={170} now={now} left="SHOW" right="TREADMILL" atL={300.8} atR={302.22} />
        </Room>

        {/* ROOM 4 — meditation, then the phone, bottom left */}
        <Room ox={0} oy={RH} id="p3d-r4" top="#ecdcff" bottom="#cdb2ff" floor="#a98bdc">
          <path d="M 300 950 L 1220 950" stroke="#7bd389" strokeWidth={22} />
          <Stopwatch x={1180} y={400} s={0.8 * popAt(now, 310.6)} t={ramp(now, 310.9, unlock, 0, 10)} />
          <Title x={1180} y={600} text={clock} size={70} color="#7b4bd6" scale={popAt(now, 310.6)} />
          <Table x={1560} w={300} s={0.8} />
          <LockedPhone x={1560} y={FLOOR_Y - 240} open={ramp(now, unlock, unlock + 0.3)} phoneOut={phoneFly > 0 ? 1 : 0} />
          {phoneFly > 0 && phoneFly < 1 && (
            <g transform={`translate(${1560 + (966 - 1560) * phoneFly} ${630 + (714 - 630) * phoneFly - Math.sin(phoneFly * Math.PI) * 220}) rotate(${phoneFly * 360})`}>
              <Phone s={1.4} />
            </g>
          )}
          <Hero
            x={760}
            y={1010}
            scale={1.6}
            sitting
            facing={1}
            expression={scrolling ? "grin" : now > unlock - 0.1 ? "shock" : "blissful"}
            leftArm={scrolling ? 30 : 55}
            rightArm={scrolling ? 110 : 55}
            rightItem={scrolling ? <Phone s={1} /> : undefined}
          />
          <ellipse cx={760} cy={975} rx={170} ry={46} fill="#f5b700" strokeWidth={6} />
          <path d="M 640 960 Q 760 925 880 960 M 660 985 Q 760 950 860 985" strokeWidth={6} />
          {!scrolling &&
            [0, 1, 2].map((i) => <Sparkle key={i} x={760 + Math.cos(now + i * 2.1) * 260} y={520 + Math.sin(now + i * 2.1) * 110} size={22} now={now} phase={i} color={WHITE} />)}
          {scrolling && [0, 1].map((i) => <Ping key={i} x={1010 + i * 80} y={430 - i * 70} s={popAt(now, unlock + 0.7 + i * 0.25)} />)}
          <PairBanner x={960} y={170} now={now} left="10 MIN SCROLL" right="10 MIN ZEN" join="after" atL={310.43} atR={312.66} colorL="#ff6fae" colorR="#7b4bd6" />
        </Room>

        {/* ROOM 3 — fancy coffee + inbox, bottom right */}
        <Room ox={RW} oy={RH} id="p3d-r3" top="#dce6ff" bottom="#b8cbff" floor="#8ea3dc">
          <Table x={1180} w={700} />
          <rect x={1220} y={580} width={40} height={70} fill="#c9c3b5" />
          <Monitor x={1240} y={460} scale={0.42} screen={WHITE}>
            <rect x={-380} y={-245} width={760} height={90} fill="#1f63c6" stroke="none" />
            <text x={0} y={-198} textAnchor="middle" dominantBaseline="middle" fontFamily={TITLE_FONT} fontSize={60} fill={WHITE} stroke="none">
              INBOX
            </text>
            <Counter x={0} y={20} value={inbox} size={200} prefix="" color={inbox === 0 ? "#2f9e44" : RED} />
          </Monitor>
          {[0, 1, 2, 3, 4].map((i) => {
            const k = ramp(now, 306.6 + i * 0.28, 307.2 + i * 0.28);
            return k <= 0 || k >= 1 ? null : (
              <g key={i} transform={`translate(${1300 + k * 420} ${430 - Math.sin(k * Math.PI) * 220}) rotate(${k * 40})`} opacity={1 - k * 0.6}>
                <rect x={-40} y={-26} width={80} height={52} rx={6} fill={WHITE} strokeWidth={5} />
                <path d="M -40 -26 L 0 6 L 40 -26" strokeWidth={4} />
              </g>
            );
          })}
          <Chair x={620} flip />
          <Hero
            x={660}
            y={SIT_Y(760, 1.6)}
            scale={1.6}
            sitting
            facing={1}
            expression={sip ? "blissful" : now > 306.5 ? "happy" : "smug"}
            rightArm={sip ? 150 : 105}
            leftArm={30}
            rightItem={<Coffee x={0} y={0} s={0.55} now={now} />}
          />
          {now > 303.9 && [0, 1, 2].map((i) => <Sparkle key={i} x={880 + Math.cos(i * 2.1 + now) * 90} y={480 + Math.sin(i * 2.1 + now) * 70} size={20} now={now} phase={i} color={GOLD} />)}
          <Tag x={930} y={370} text="$7" size={50} color="#2f9e44" scale={popAt(now, 304.29)} rotate={8} />
          <PairBanner x={960} y={170} now={now} left="$7 COFFEE" right="EMAILS" atL={304.87} atR={307.44} />
        </Room>

        {/* walls and floors between the rooms */}
        <rect x={RW - 16} y={0} width={32} height={RH * 2} fill="#8a6f5a" strokeWidth={6} />
        <rect x={0} y={RH - 14} width={RW * 2} height={28} fill="#8a6f5a" strokeWidth={6} />
        <rect x={0} y={0} width={RW * 2} height={RH * 2} strokeWidth={18} />
      </Shot>
    </Stage>
  );
};
