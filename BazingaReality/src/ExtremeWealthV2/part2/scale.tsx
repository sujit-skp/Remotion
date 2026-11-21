// PART 2, section 4 — THE SCALE (1:28.2 – 2:34.8). Seven continuous sets.
import React from "react";
import { interpolateColors, random } from "remotion";
import { Floor, Gradient } from "../../ExtremeWealth/lib/backgrounds";
import { IceRink, Ocean, Shop, UnderWater, Warehouse } from "../../ExtremeWealth/lib/backgrounds2";
import { Cam, ChapterTag, HandText, Sparkle, Stage, Stamp, Title } from "../../ExtremeWealth/lib/draw";
import { Billionaire, Everyman, Figure } from "../../ExtremeWealth/lib/Figure";
import { BigNo, Car, House, Tag } from "../../ExtremeWealth/lib/props";
import {
  Cake,
  Calendar,
  CashBrick,
  CashStack,
  Confetti,
  Counter,
  Factory,
  Forklift,
  GlassBubble,
  Goldfish,
  GymBag,
  Lightbulb,
  MysteryBox,
  PriceTag,
  Pyramid,
  Ship,
  ShoppingCart,
  Trophy,
  WeighScale,
  Whale,
} from "../../ExtremeWealth/lib/props2";
import { Stopwatch } from "../../ExtremeWealth/lib/props5";
import { FLOOR_Y, GOLD, GREEN, H, ORANGE, PURPLE, RED, SceneProps, W, WHITE, popAt, ramp, shakeAt, useNow } from "../../ExtremeWealth/lib/theme";
import { CamKey, Shot, ease } from "../../WhenYouDie/lib/camera";
import { Poof, track } from "../lib/p1-props";
import { BigBalance, FencePost, Pier, RoughGround, panAt } from "../lib/p2-props";

// K — "To understand any of this, you have to understand the scale we're talking about. Because 'rich' has become a
// word we use for everyone from the guy with a second Porsche to the person who can buy the company that makes
// Porsches. Those are not the same species."
export const K_Scale: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const bx = 1180;
  const pivotY = 330;
  const guyIn = popAt(now, 95.58, 14);
  const richIn = popAt(now, 97.19, 14);
  const tilt =
    (now < 95.7 ? Math.sin(now * 2) * 4 : now < 97.3 ? -12 * popAt(now, 95.7, 8) : -12 + 30 * popAt(now, 97.3, 8)) + (now > 98.78 ? 6 * popAt(now, 98.78, 6) : 0);
  const [lx, ly] = panAt(bx, pivotY, tilt, -1);
  const flood = ramp(now, 99.3, 99.85);
  const under = ramp(now, 99.75, 100.05);
  return (
    <Stage>
      {under < 1 && (
        <Shot
          now={now}
          keys={[
            [88.2, 1, 960, 540],
            [92.3, 1, 960, 540],
            [95.4, 1.05, 1000, 520],
            [99.4, 1.05, 1000, 520],
          ]}
          dx={shakeAt(now, 97.3, 10) + shakeAt(now, 98.78, 8)}
        >
          <Warehouse />
          <Title x={bx} y={105} text={'"RICH"?'} size={100} color={GOLD} scale={popAt(now, 92.65)} />
          <BigBalance
            x={bx}
            pivotY={pivotY}
            tilt={tilt}
            s={popAt(now, 90.88)}
            left={
              guyIn > 0.01 && (
                <g transform={`translate(0 ${-(1 - guyIn) * 800})`}>
                  <Car x={-120} y={-6} scale={0.26 * popAt(now, 96.0)} color={RED} />
                  <Car x={130} y={-6} scale={0.26 * popAt(now, 96.27)} color={RED} />
                  <Figure x={0} y={0} scale={0.95} shirt={GREEN} shades expression={tilt > 10 ? "shock" : "smug"} rightArm={tilt > 10 ? 150 : 70} leftArm={tilt > 10 ? 150 : 30} />
                </g>
              )
            }
            right={
              richIn > 0.01 && (
                <g transform={`translate(0 ${-(1 - richIn) * 800})`}>
                  <Factory x={110} y={0} s={0.3 * popAt(now, 98.06)} now={now} />
                  <Billionaire x={-70} y={0} scale={1.0} expression="grin" rightArm={80} />
                  <PriceTag x={140} y={-190} text="SOLD" s={0.7 * popAt(now, 98.55, 9)} />
                </g>
              )
            }
          />
          <Tag x={lx} y={ly + 90} text="2nd Porsche" size={40} scale={popAt(now, 96.4)} rotate={-3} />
          <Everyman
            x={280}
            y={FLOOR_Y}
            scale={1.7}
            talking={now < 99.2}
            expression={now > 98.8 ? "shock" : "happy"}
            rightArm={now > 95.5 && now < 98.7 ? 85 : 70 + Math.sin(now * 4) * 10}
          />
          {/* The warehouse floods */}
          {flood > 0 && (
            <g>
              <rect x={-80} y={FLOOR_Y + 130 - flood * (H + 260)} width={W + 160} height={H + 400} fill="#2f7fd6" stroke="none" opacity={0.95} />
              <path d={`M -80 ${FLOOR_Y + 130 - flood * (H + 260)} ${new Array(14).fill("q 80 -30 160 0").join(" ")}`} stroke="#8cc4ff" strokeWidth={10} />
            </g>
          )}
        </Shot>
      )}
      {under > 0 && (
        <g opacity={under}>
          <UnderWater now={now} />
          <Goldfish x={640} y={600 + Math.sin(now * 3) * 12} s={1.4 * popAt(now, 99.9)} />
          <Tag x={640} y={770} text="millionaire" size={50} scale={popAt(now, 100.0)} />
          <Whale x={1330} y={600 + Math.sin(now * 1.5) * 10} s={1.0 * popAt(now, 100.05)} now={now} />
          <Tag x={1300} y={860} text="billionaire" size={50} scale={popAt(now, 100.3)} />
          <Title x={960} y={140} text="NOT THE SAME SPECIES" size={100} color={WHITE} scale={popAt(now, 100.3)} />
        </g>
      )}
      <ChapterTag now={now} at={88.4} label="THE SCALE" color={ORANGE} hold={2.8} />
    </Stage>
  );
};

// L — "So let's get concrete. A million dollars in hundred-dollar bills weighs about twenty-two pounds. You could
// carry it in a gym bag. A billion dollars in the same bills weighs about twenty-two thousand pounds — eleven tons.
// You'd need a forklift." A two-screen warehouse: the camera follows Everyman from the million to the billion.
const L_CAM: readonly CamKey[] = [
  [101.4, 1, 960, 540],
  [108.4, 1, 960, 540],
  [109.4, 1, 2880, 540],
  [114.2, 1, 2880, 540],
  [115.5, 1.05, 2900, 560],
];
export const L_Concrete: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const intoBag = ramp(now, 107.3, 107.7);
  const me = track(now, [
    [106.2, 2150],
    [106.9, 1460],
    [108.4, 1460],
    [109.6, 2250],
  ]);
  const shocked = now > 111.9;
  const fx = ramp(now, 114.3, 114.9, 4150, 3560) + (now > 114.95 ? Math.sin(now * 60) * 4 : 0);
  const lift = ramp(now, 114.95, 115.3);
  const value = now < 109.4 ? ramp(now, 103.3, 104.1, 0, 1e6) : ramp(now, 109.4, 110.3, 1e6, 1e9);
  return (
    <Stage>
      <Shot now={now} keys={L_CAM}>
        <Warehouse />
        <g transform="translate(1920 0)">
          <Warehouse />
        </g>
        {/* A million */}
        <WeighScale x={820} reading={now > 105.92 ? "22 lbs" : "0 lbs"} s={popAt(now, 104.0)} />
        <g opacity={1 - intoBag} transform={`translate(${intoBag * 640} ${-intoBag * 160})`}>
          <CashStack x={820} y={FLOOR_Y - 50} rows={3} cols={2} shown={ramp(now, 104.55, 105.1)} />
        </g>
        <HandText x={820} y={700} text="$1M in $100 bills" size={48} opacity={ramp(now, 104.6, 104.9) * (1 - intoBag)} />
        <Tag x={1460} y={330} text="fits in a gym bag!" size={46} scale={popAt(now, 107.96) * ramp(now, 108.4, 108.6, 1, 0)} />
        {/* A billion */}
        <rect x={2420} y={FLOOR_Y - 90} width={1000} height={40} rx={6} fill="#b58152" />
        <WeighScale x={2920} w={1200} reading={now > 111.84 ? "22,000 lbs" : now > 110.6 ? "......" : "0 lbs"} />
        <g transform={`translate(0 ${-lift * 12})`}>
          <CashStack x={2920} y={FLOOR_Y - 90} rows={9} cols={8} shown={ramp(now, 110.3, 111.8)} />
        </g>
        <g transform={`translate(${fx} 0) scale(-1 1) translate(${-fx} 0)`}>
          <Forklift x={fx} s={0.8} wheel={now * 400} lift={lift * 0.15} />
        </g>
        <Tag x={3500} y={540} text="you'd need a forklift" size={44} scale={popAt(now, 114.75)} />
        <Everyman
          x={me.v}
          y={FLOOR_Y}
          scale={1.7}
          facing={now > 108.3 ? 1 : -1}
          walkPhase={me.moving ? now * 9 : undefined}
          expression={shocked ? "shock" : "happy"}
          leftArm={shocked ? 150 : 25}
          rightArm={shocked ? 150 : 30}
          leftItem={
            now > 107.7 ? (
              <g transform="translate(-10 40)">
                <GymBag />
              </g>
            ) : undefined
          }
        />
      </Shot>
      <Title x={960} y={150} text="LET'S GET CONCRETE" size={80} color={WHITE} scale={popAt(now, 101.96) * ramp(now, 103.0, 103.2, 1, 0)} />
      {now > 103.2 && <Counter x={960} y={150} value={value} scale={popAt(now, 103.2)} />}
      <Title x={1000} y={300} text="= 11 TONS" size={96} color={RED} scale={popAt(now, 112.91, 9)} rotate={-4} />
    </Stage>
  );
};

// M — "A trillion? Twenty-two million pounds. You'd need a small navy."
const FLEET = [
  { x: 980, y: 760, s: 0.55 },
  { x: 1420, y: 750, s: 0.55 },
  { x: 1800, y: 760, s: 0.5 },
  { x: 760, y: 880, s: 0.85 },
  { x: 1200, y: 900, s: 0.9 },
  { x: 1640, y: 880, s: 0.85 },
];
export const M_Navy: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sail = 1 - ease(ramp(now, 116.4, 117.6));
  const awed = now > 117.9;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [115.5, 1.1, 900, 560],
          [118.3, 1, 960, 540],
        ]}
      >
        <Ocean now={now} horizon={620} />
        {FLEET.map((f, i) => (
          <Ship key={i} x={f.x + sail * (1300 + i * 120)} y={f.y + Math.sin(now * 3 + i) * 6} s={f.s} />
        ))}
        <Pier />
        <Everyman x={280} y={890} scale={1.6} facing={1} expression={awed ? "shock" : "neutral"} leftArm={awed ? 150 : 30} rightArm={awed ? 150 : 30} />
        <Title x={1200} y={480} text="A SMALL NAVY" size={96} color={WHITE} scale={popAt(now, 117.91, 10)} />
      </Shot>
      <Counter x={1100} y={140} value={ramp(now, 115.66, 116.5, 1e9, 1e12)} size={92} scale={popAt(now, 115.55)} />
      <Tag x={1100} y={270} text="22,000,000 lbs" size={52} scale={popAt(now, 116.79)} />
    </Stage>
  );
};

// N — "A million seconds is eleven and a half days. A billion seconds is thirty-one years. A trillion seconds is
// thirty-one thousand years — longer than all of recorded human history, twice over."
const STARS = new Array(28).fill(true).map((_, i) => [random(`ew2p2-sx${i}`) * W, random(`ew2p2-sy${i}`) * H] as const);
export const N_Seconds: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zoom = 1 - 0.88 * ease(ramp(now, 124.4, 125.5));
  const inv = 1 / zoom;
  return (
    <Stage>
      <Gradient id="ew2p2-time" top="#1a2150" bottom="#3a2a70" />
      {STARS.map(([x, y], i) => (
        <Sparkle key={i} x={x} y={y} size={5 + (i % 4) * 3} now={now} phase={i} />
      ))}
      <Cam zoom={zoom} fx={150} fy={620}>
        <path d="M 150 620 L 13600 620" stroke="#ffd166" strokeWidth={14 * inv} />
        {[660, 1450, 13000].map((mx, i) => (
          <circle key={mx} cx={mx} cy={620} r={22 * inv} fill={["#ffd166", "#ff8fb1", "#6fe3ff"][i]} stroke="none" />
        ))}
        <Everyman
          x={200}
          y={620}
          scale={1.4}
          expression={now > 124.8 ? "shock" : "neutral"}
          rightArm={100}
          rightItem={<Stopwatch x={30} y={-10} s={0.35} t={(now * 0.8) % 1} />}
          leftArm={now > 124.8 ? 150 : 30}
        />
        <g opacity={popAt(now, 118.39)}>
          <Title x={660} y={420} text={"1 MILLION\nSECONDS"} size={62} color={WHITE} />
          <Calendar x={660} y={830} s={0.8 * popAt(now, 121.04)} text="11.5" sub="days" />
        </g>
        <g opacity={popAt(now, 122.4)}>
          <Title x={1450} y={420} text={"1 BILLION\nSECONDS"} size={62} color="#ff8fb1" />
          <Cake x={1450} y={820} s={0.85 * popAt(now, 123.61)} label="31 years" />
        </g>
        <g transform="translate(13000 620) scale(8.5)" opacity={popAt(now, 124.75)}>
          <Title x={-60} y={-190} text={"1 TRILLION\nSECONDS"} size={62} color="#6fe3ff" />
          <Title x={-60} y={-40} text="31,000 YEARS" size={50} color={WHITE} scale={popAt(now, 125.48)} />
          <Pyramid x={-160} y={140} s={0.55} />
          <Pyramid x={20} y={140} s={0.4} />
        </g>
      </Cam>
      <Tag x={960} y={950} text="longer than ALL recorded human history…" size={46} scale={popAt(now, 126.67)} />
      <Title x={960} y={160} text="…TWICE OVER" size={96} color={GOLD} scale={popAt(now, 128.63, 10)} />
    </Stage>
  );
};

// O — "And here's why that matters for this video. A millionaire has a different quantity of money than you.
// But a billionaire has a different relationship to reality."
export const O_Reality: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const warp = ramp(now, 136.2, 136.9);
  const mil = track(now, [
    [130.9, 2150],
    [131.6, 1150],
  ]);
  const out = ramp(now, 135.6, 136.2, 0, 1300);
  const drop = ease(ramp(now, 136.2, 137.0));
  const by = -500 + 1060 * drop + Math.sin(now * 2) * 12 * drop;
  const looking = now > 136.9;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [129.75, 1, 960, 540],
          [135.5, 1, 960, 540],
          [136.9, 1.06, 1000, 520],
        ]}
      >
        <Gradient id="ew2p2-qty" top="#d7f5e8" bottom="#aee6cf" />
        {warp > 0 && (
          <g opacity={warp}>
            <Gradient id="ew2p2-warp" top="#e3d4ff" bottom="#b89cf0" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
              <Sparkle key={i} x={200 + i * 230} y={200 + (i % 3) * 180} size={26} now={now} phase={i} color={WHITE} />
            ))}
          </g>
        )}
        <Floor color={interpolateColors(warp, [0, 1], ["#86c9a8", "#9a7fd6"])} />
        <Lightbulb x={400} y={260} s={0.9 * popAt(now, 129.94, 9) * ramp(now, 131.0, 131.3, 1, 0)} on={ramp(now, 130.1, 130.3)} />
        <CashBrick x={640} y={FLOOR_Y - 24} s={popAt(now, 132.2)} />
        <g transform={`translate(${out} 0)`}>
          <Figure x={mil.v} y={FLOOR_Y} scale={1.7} shirt={GREEN} shades facing={-1} walkPhase={mil.moving ? now * 9 : undefined} expression="smug" />
          <Tag x={1150} y={330} text="millionaire" size={50} scale={popAt(now, 131.4)} />
          <CashStack x={1480} rows={5} cols={2} shown={ramp(now, 132.5, 133.5)} />
        </g>
        <g transform={`translate(0 ${by - 560})`}>
          <GlassBubble x={1250} y={560} r={340} />
          <Billionaire x={1250} y={870} scale={1.35} expression="smug" leftArm={60} rightArm={60} />
        </g>
        <Everyman
          x={400}
          y={FLOOR_Y}
          scale={1.7}
          talking={now < 131.0}
          expression={looking ? "shock" : now > 133.9 ? "worried" : "neutral"}
          leftArm={looking ? 150 : 30}
          rightArm={looking ? 150 : 30}
        />
      </Shot>
      <Title x={1150} y={150} text="WHY IT MATTERS" size={90} color={WHITE} scale={popAt(now, 130.15) * ramp(now, 131.0, 131.2, 1, 0)} />
      <Title x={960} y={130} text="MORE MONEY" size={90} color={GREEN} scale={popAt(now, 133.97) * ramp(now, 135.5, 135.7, 1, 0)} />
      <Title x={960} y={110} text="DIFFERENT REALITY" size={96} color={PURPLE} scale={popAt(now, 137.58)} />
    </Stage>
  );
};

// P — "Because past a certain point, the money stops being about buying things and starts being about buying
// something else entirely. It buys the ability to never be told no."
export const P_Shop: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gone = ramp(now, 143.6, 143.95);
  const boxOpen = ramp(now, 145.8, 146.05);
  const rich = track(now, [
    [145.9, 330],
    [146.6, 1080],
  ]);
  const paying = now > 146.8;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [138.9, 1.1, 800, 600],
          [141.5, 1, 960, 540],
          [145.5, 1, 960, 540],
          [146.4, 1.2, 1200, 600],
        ]}
      >
        <Shop />
        <ShoppingCart x={760 - ramp(now, 145.6, 146.1, 0, 1100)} s={1.0}>
          <g opacity={1 - gone} transform={`scale(${1 - gone * 0.4})`}>
            <g transform={`translate(-90 ${-30 + (1 - popAt(now, 142.0)) * -400})`}>
              <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#2b2b2b" />
              <rect x={-50} y={-30} width={100} height={60} fill="#6fb8ff" strokeWidth={3} />
            </g>
            <g transform={`translate(20 ${-10 + (1 - popAt(now, 142.2)) * -400}) scale(0.28)`}>
              <Car x={0} y={0} color={GOLD} />
            </g>
            <g transform={`translate(110 ${10 + (1 - popAt(now, 142.4)) * -400}) scale(0.18)`}>
              <House x={0} y={0} />
            </g>
          </g>
        </ShoppingCart>
        <Poof x={760} y={620} t={gone} />
        <Tag x={760} y={420} text="buying things" size={46} scale={popAt(now, 142.4) * (1 - gone)} />
        {/* Something else: a "NO" on a pedestal, for sale */}
        <g opacity={boxOpen}>
          <rect x={1300} y={700} width={300} height={FLOOR_Y - 700} rx={10} fill="#8a5a3c" />
          <rect x={1280} y={690} width={340} height={30} rx={8} fill="#b06a3b" />
          <BigNo x={1450} y={560} scale={0.7 * popAt(now, 146.0)} />
          <PriceTag x={1690} y={420} text="$$$$$" s={popAt(now, 146.3)} rotate={12} />
        </g>
        <g opacity={1 - boxOpen}>
          <MysteryBox x={1450} s={popAt(now, 143.95, 10)} now={now} />
        </g>
        <Poof x={1450} y={800} t={ramp(now, 145.8, 146.4)} />
        <Billionaire
          x={rich.v}
          y={FLOOR_Y}
          scale={1.7}
          walkPhase={rich.moving ? now * 9 : undefined}
          rightArm={paying ? 95 : rich.moving ? 30 : 85}
          rightItem={paying ? <CashBrick x={30} y={0} s={0.8} /> : undefined}
          expression={now < 143.6 ? "grin" : now < 145.9 ? "neutral" : "grin"}
        />
        <Stamp now={now} at={147.56} x={1450} y={560} text="SOLD" size={100} rotate={-12} />
      </Shot>
      <Title x={1450} y={190} text="SOMETHING ELSE…" size={80} color={WHITE} scale={popAt(now, 144.4) * ramp(now, 145.5, 145.7, 1, 0)} />
    </Stage>
  );
};

// Q — "It buys frictionlessness. And friction, it turns out, is one of the most important things a human being can have."
// A two-screen set: the ice rink (frictionless) and the rough, warm ground (friction).
export const Q_Friction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const x = ramp(now, 148.35, 149.9, -200, 1500);
  const me = track(now, [
    [150.6, 2100],
    [151.6, 2600],
  ]);
  const cheer = now > 152.9;
  return (
    <Stage>
      <Shot
        now={now}
        keys={[
          [148.3, 1, 960, 540],
          [150.0, 1, 960, 540],
          [150.9, 1, 2880, 540],
          [154.8, 1.05, 2880, 560],
        ]}
      >
        <IceRink now={now} />
        <g transform="translate(1920 0)">
          <RoughGround />
        </g>
        <FencePost x={1920} />
        {[0, 1, 2].map((i) => (
          <path key={i} d={`M ${x - 180 - i * 30} ${640 + i * 60} L ${x - 380 - i * 60} ${640 + i * 60}`} stroke="#8fd3ff" strokeWidth={8} opacity={now < 149.9 ? 1 : 0} />
        ))}
        <g transform={`rotate(${Math.sin(now * 5) * 6} ${x} 900)`}>
          <Billionaire x={x} y={900} scale={1.5} leftArm={100} rightArm={100} expression="grin" />
        </g>
        <Trophy x={3200} s={1.1 * popAt(now, 152.4, 10)} label="FRICTION" />
        <Tag x={3200} y={470} text="#1 most important" size={46} scale={popAt(now, 152.6)} />
        <Everyman
          x={me.v}
          y={FLOOR_Y}
          scale={1.7}
          walkPhase={me.moving ? now * 7 : undefined}
          expression={cheer ? "grin" : "happy"}
          leftArm={cheer ? 150 : 30}
          rightArm={cheer ? 150 : 30}
        />
      </Shot>
      <Title x={960} y={180} text="FRICTIONLESS" size={120} color="#6fb8ff" scale={popAt(now, 148.81) * ramp(now, 149.9, 150.1, 1, 0)} />
      <Title x={960} y={150} text="FRICTION" size={130} color={ORANGE} scale={popAt(now, 150.4)} />
      <Confetti now={now} start={152.5} />
    </Stage>
  );
};

