// Section 4 — THE SCALE (1:28.2 – 2:34.8)
import React from "react";
import { Floor, Gradient, Suburb } from "../lib/backgrounds";
import { IceRink, Ocean, Shop, UnderWater, Warehouse } from "../lib/backgrounds2";
import { Cam, ChapterTag, HandText, Sparkle, Stage, Stamp, Title } from "../lib/draw";
import { Billionaire, Everyman, Figure } from "../lib/Figure";
import { BigNo, Car, House, Tag } from "../lib/props";
import {
  BalanceScale,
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
} from "../lib/props2";
import { FLOOR_Y, GOLD, GREEN, ORANGE, RED, SceneProps, WHITE, popAt, ramp, shakeAt, useNow } from "../lib/theme";

// "To understand any of this, you have to understand the scale we're talking about,"
export const P2S01Scale: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Warehouse />
      <Everyman x={520} y={FLOOR_Y} scale={1.6} talking rightArm={70 + Math.sin(now * 4) * 10} />
      <g transform={`translate(1260 ${FLOOR_Y}) scale(${popAt(now, 90.8)}) translate(-1260 ${-FLOOR_Y})`}>
        <BalanceScale x={1260} s={1.1} tilt={Math.sin(now * 2.2) * 12} />
      </g>
      <ChapterTag now={now} at={88.4} label="THE SCALE" color={ORANGE} hold={2.8} />
    </Stage>
  );
};

// "because rich has become a word we use for everyone, from the guy with a second Porsche
//  to the person who can buy the company that makes Porsches."
export const P2S02Porsche: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Suburb now={now} />
      <path d="M 960 200 L 960 1000" stroke={WHITE} strokeWidth={10} strokeDasharray="30 24" />
      <Title x={960} y={110} text='"RICH"?' size={100} color={GOLD} scale={popAt(now, 92.5)} />
      <Figure x={230} y={FLOOR_Y} scale={1.35 * popAt(now, 94.6)} shirt={GREEN} shades expression="smug" rightArm={70} />
      <Car x={560} scale={0.55 * popAt(now, 95.1)} color={RED} />
      <Car x={790} y={FLOOR_Y - 10} scale={0.55 * popAt(now, 95.9)} color={RED} />
      <Tag x={680} y={620} text="2nd sports car" size={42} scale={popAt(now, 96.2)} />
      <Billionaire x={1180} y={FLOOR_Y} scale={1.45 * popAt(now, 97.0)} rightArm={80} />
      <Factory x={1600} s={0.72 * popAt(now, 98.2)} now={now} />
      <PriceTag x={1630} y={470} text="SOLD" s={popAt(now, 98.5, 9)} />
    </Stage>
  );
};

// "Those are not the same species."
export const P2S03Species: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <UnderWater now={now} />
      <Goldfish x={470} y={600 + Math.sin(now * 3) * 12} s={1.1 * popAt(now, 99.7)} />
      <Tag x={470} y={760} text="millionaire" size={46} scale={popAt(now, 99.9)} />
      <Whale x={1280} y={600 + Math.sin(now * 1.5) * 10} s={0.95 * popAt(now, 100.0)} now={now} />
      <Tag x={1250} y={840} text="billionaire" size={46} scale={popAt(now, 100.3)} />
      <Title x={960} y={140} text="NOT THE SAME SPECIES" size={100} color={WHITE} scale={popAt(now, 100.3)} />
    </Stage>
  );
};

// "So let's get concrete. $1,000,000 in $100 bills weighs about 22 lbs. You could carry it in a gym bag."
export const P2S04Million: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const intoBag = ramp(now, 107.4, 107.9);
  return (
    <Stage>
      <Warehouse />
      <Title x={960} y={150} text="LET'S GET CONCRETE" size={80} color={WHITE} scale={popAt(now, 102.1) * ramp(now, 103.0, 103.2, 1, 0)} />
      {now > 103.2 && <Counter x={960} y={150} value={ramp(now, 103.3, 104.1, 0, 1e6)} scale={popAt(now, 103.2)} />}
      <WeighScale x={820} reading={now > 105.8 ? "22 lbs" : "0 lbs"} s={popAt(now, 104.0)} />
      <g opacity={1 - intoBag} transform={`translate(${intoBag * 500} ${-intoBag * 120})`}>
        <CashStack x={820} y={FLOOR_Y - 50} rows={3} cols={2} shown={ramp(now, 104.2, 104.9)} />
      </g>
      <HandText x={820} y={715} text="$1M in $100 bills" size={46} opacity={ramp(now, 104.4, 104.7) * (1 - intoBag)} />
      <Everyman
        x={1460}
        y={FLOOR_Y}
        scale={1.55 * popAt(now, 106.2)}
        facing={-1}
        expression="happy"
        leftArm={25}
        leftItem={<g transform={`scale(${0.9 + intoBag * 0.1})`}>{GymBagItem}</g>}
      />
      <Tag x={1460} y={330} text="fits in a gym bag!" size={44} scale={popAt(now, 108.0)} />
    </Stage>
  );
};

const GymBagItem = (
  <g transform="translate(-10 40)">
    <GymBag />
  </g>
);

// "A billion dollars in the same bills weighs about 22,000 lbs. Eleven tons. You'd need a forklift."
export const P2S05Billion: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const lift = ramp(now, 115.1, 115.7);
  return (
    <Stage>
      <Cam dx={shakeAt(now, 110.6, 8)}>
        <Warehouse />
        <Counter x={960} y={140} value={ramp(now, 109.2, 110.1, 1e6, 1e9)} size={96} />
        <WeighScale x={960} w={860} reading={now > 112.5 ? "22,000 lbs" : now > 110.6 ? "......" : "0 lbs"} />
        <g transform={`translate(0 ${-lift * 20})`}>
          <rect x={570} y={FLOOR_Y - 90} width={780} height={40} rx={6} fill="#b58152" />
          <CashStack x={960} y={FLOOR_Y - 90} rows={7} cols={6} shown={ramp(now, 110.3, 111.8)} />
        </g>
        <Forklift x={ramp(now, 114.4, 115.0, -700, 180)} s={0.8} wheel={now * 400} lift={lift * 0.2} />
        <Everyman x={1690} y={FLOOR_Y} scale={1.45} facing={-1} expression={now < 112.4 ? "neutral" : "shock"} leftArm={now < 112.4 ? 30 : 150} rightArm={now < 112.4 ? 30 : 150} />
      </Cam>
      <Title x={1560} y={330} text={"= 11 TONS"} size={96} color={RED} scale={popAt(now, 113.3, 9)} rotate={-4} />
      <Tag x={420} y={330} text="you'd need a forklift" size={44} scale={popAt(now, 114.8)} />
    </Stage>
  );
};

// "A trillion, 22 million lbs. You need a small navy."
const FLEET = [
  { x: 330, y: 820, s: 0.62 },
  { x: 760, y: 840, s: 0.66 },
  { x: 1190, y: 830, s: 0.64 },
  { x: 1620, y: 820, s: 0.6 },
  { x: 560, y: 720, s: 0.42 },
  { x: 1400, y: 715, s: 0.42 },
];

export const P2S06Trillion: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const sail = ramp(now, 116.6, 117.9, 1200, 0);
  return (
    <Stage>
      <Ocean now={now} horizon={620} />
      <Counter x={960} y={140} value={ramp(now, 115.8, 116.6, 1e9, 1e12)} size={92} />
      <Tag x={960} y={275} text="22,000,000 lbs" size={52} scale={popAt(now, 116.4)} />
      {FLEET.map((f, i) => (
        <Ship key={i} x={f.x + sail + i * 40} y={f.y + Math.sin(now * 3 + i) * 6} s={f.s} />
      ))}
      <Title x={960} y={470} text="A SMALL NAVY" size={90} color={WHITE} scale={popAt(now, 117.9, 10)} />
    </Stage>
  );
};

// "1,000,000 seconds is 11 1/2 days. A billion seconds is 31 years. A trillion seconds is 31,000 years.
//  Longer than all of recorded human history twice over."
export const P2S07Seconds: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const zoom = ramp(now, 123.2, 124.4, 1, 0.12);
  const inv = 1 / zoom;
  return (
    <Stage>
      <Gradient id="time-bg" top="#1a2150" bottom="#3a2a70" />
      {new Array(28).fill(true).map((_, i) => (
        <Sparkle key={i} x={(i * 397) % 1920} y={(i * 211) % 1060} size={5 + (i % 4) * 3} now={now} phase={i} />
      ))}
      <Cam zoom={zoom} fx={150} fy={620}>
        <path d="M 150 620 L 13600 620" stroke="#ffd166" strokeWidth={14 * inv} />
        {[260, 1500, 13000].map((mx, i) => (
          <circle key={mx} cx={mx} cy={620} r={22 * inv} fill={["#ffd166", "#ff8fb1", "#6fe3ff"][i]} stroke="none" />
        ))}
        <g opacity={popAt(now, 118.6)}>
          <Title x={330} y={440} text={"1 MILLION\nSECONDS"} size={62} color={WHITE} />
          <Calendar x={330} y={830} s={0.75 * popAt(now, 120.0)} text="11.5" sub="days" />
        </g>
        <g opacity={popAt(now, 120.9)}>
          <Title x={1450} y={440} text={"1 BILLION\nSECONDS"} size={62} color="#ff8fb1" />
          <Cake x={1450} y={820} s={0.8 * popAt(now, 122.4)} label="31 years" />
        </g>
        <g transform={`translate(13000 620) scale(${8.5})`} opacity={popAt(now, 124.3)}>
          <Title x={-60} y={-190} text={"1 TRILLION\nSECONDS"} size={62} color="#6fe3ff" />
          <Title x={-60} y={-40} text="31,000 YEARS" size={50} color={WHITE} />
          <Pyramid x={-160} y={140} s={0.55} />
          <Pyramid x={20} y={140} s={0.4} />
        </g>
      </Cam>
      <Tag x={960} y={940} text="longer than ALL recorded human history…" size={46} scale={popAt(now, 125.5)} />
      <Title x={960} y={160} text="…TWICE OVER" size={96} color={GOLD} scale={popAt(now, 127.9, 10)} />
    </Stage>
  );
};

// "And here's why that matters for this video."
export const P2S08WhyMatters: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Cam zoom={ramp(now, 128.7, 131.4, 1, 1.12)} fy={600}>
        <Gradient id="why-bg" top="#fff3b0" bottom="#ffd166" />
        <Floor color="#f4a261" />
        <Everyman x={900} y={FLOOR_Y} scale={1.7} talking rightArm={100} />
        <Lightbulb x={1200} y={330} s={popAt(now, 129.4, 9)} on={ramp(now, 129.6, 129.9)} />
      </Cam>
      <Title x={960} y={120} text="WHY IT MATTERS" size={90} color={WHITE} scale={popAt(now, 130.0)} />
    </Stage>
  );
};

// "A millionaire has a different quantity of money than you."
export const P2S09aQuantity: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="qty-bg" top="#d7f5e8" bottom="#aee6cf" />
      <Floor color="#86c9a8" />
      <Everyman x={430} y={FLOOR_Y} scale={1.5} expression="neutral" />
      <CashStack x={650} rows={1} cols={1} s={0.9} shown={popAt(now, 131.6)} />
      <Tag x={540} y={330} text="you" size={50} scale={popAt(now, 131.8)} />
      <Figure x={1200} y={FLOOR_Y} scale={1.5 * popAt(now, 131.6)} shirt={GREEN} shades expression="smug" />
      <CashStack x={1480} rows={4} cols={2} s={0.9} shown={ramp(now, 132.3, 133.2)} />
      <Tag x={1330} y={300} text="millionaire" size={50} scale={popAt(now, 131.9)} />
      <Title x={960} y={130} text="MORE MONEY" size={90} color={GREEN} scale={popAt(now, 133.3)} />
    </Stage>
  );
};

// "But a billionaire has a different relationship to reality."
export const P2S09bReality: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const rise = ramp(now, 135.6, 138.4, 0, 1);
  return (
    <Stage>
      <Suburb now={now} />
      {[260, 420, 1500, 1660].map((x, i) => (
        <Figure key={x} x={x} y={FLOOR_Y} scale={0.9} shirt={["#1f63c6", "#e8372c", "#2f9e44", "#7b4bd6"][i]} expression="shock" rightArm={140} />
      ))}
      <g transform={`translate(0 ${-rise * 330})`}>
        <GlassBubble x={960} y={690} r={260 * popAt(now, 135.2)} />
        <Billionaire x={960} y={880} scale={1.2 * popAt(now, 135.2)} expression="smug" leftArm={60} rightArm={60} />
      </g>
      <Title x={960} y={1010} text="DIFFERENT REALITY" size={96} color="#7b4bd6" scale={popAt(now, 137.2)} />
    </Stage>
  );
};

// "Because past a certain point, the money stops being about buying things and starts being about buying something else entirely."
export const P2S10Buying: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const gone = ramp(now, 143.6, 144.0);
  return (
    <Stage>
      <Shop />
      <Billionaire x={330} y={FLOOR_Y} scale={1.5} rightArm={85} expression={now < 143.6 ? "grin" : "neutral"} />
      <ShoppingCart x={760} s={0.95}>
        <g opacity={1 - gone} transform={`scale(${1 - gone * 0.4})`}>
          <g transform={`translate(-90 ${-30 + (1 - popAt(now, 141.8)) * -300})`}>
            <rect x={-60} y={-40} width={120} height={80} rx={8} fill="#2b2b2b" />
            <rect x={-50} y={-30} width={100} height={60} fill="#6fb8ff" strokeWidth={3} />
          </g>
          <g transform={`translate(20 ${-10 + (1 - popAt(now, 142.1)) * -300}) scale(0.28)`}>
            <Car x={0} y={0} color={GOLD} />
          </g>
          <g transform={`translate(110 ${10 + (1 - popAt(now, 142.4)) * -300}) scale(0.18)`}>
            <House x={0} y={0} />
          </g>
        </g>
      </ShoppingCart>
      <Tag x={760} y={420} text="buying things" size={46} scale={popAt(now, 142.2) * (1 - gone)} />
      <MysteryBox x={1450} s={popAt(now, 144.3, 10)} now={now} />
      <Title x={1450} y={180} text="SOMETHING ELSE…" size={80} color={WHITE} scale={popAt(now, 144.9)} />
    </Stage>
  );
};

// "It buys the ability to never be told no."
export const P2S11NoForSale: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Shop />
      <rect x={1000} y={700} width={360} height={FLOOR_Y - 700} rx={10} fill="#8a5a3c" />
      <BigNo x={1180} y={560} scale={popAt(now, 145.8) * 0.7} />
      <PriceTag x={1450} y={430} text="$$$$$" s={popAt(now, 146.4)} rotate={12} />
      <Billionaire x={520} y={FLOOR_Y} scale={1.55} rightArm={now > 146.8 ? 95 : 30} rightItem={now > 146.8 ? <CashBrick x={30} y={0} s={0.8} /> : undefined} expression="grin" />
      <Stamp now={now} at={147.9} x={1180} y={560} text="SOLD" size={100} rotate={-12} />
    </Stage>
  );
};

// "It buys frictionlessness."
export const P2S12aFrictionless: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  const x = ramp(now, 148.4, 149.8, 200, 1500);
  return (
    <Stage>
      <IceRink now={now} />
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${x - 180 - i * 30} ${640 + i * 60} L ${x - 380 - i * 60} ${640 + i * 60}`} stroke="#8fd3ff" strokeWidth={8} />
      ))}
      <Billionaire x={x} y={900} scale={1.35} leftArm={100} rightArm={100} expression="grin" />
      <Title x={960} y={180} text="FRICTIONLESS" size={120} color="#6fb8ff" scale={popAt(now, 148.8)} />
    </Stage>
  );
};

// "And friction, it turns out, is one of the most important things a human being can have."
export const P2S12bFriction: React.FC<SceneProps> = ({ t0 }) => {
  const now = useNow(t0);
  return (
    <Stage>
      <Gradient id="fric-bg" top="#ffe0b8" bottom="#ffb87a" />
      <Floor color="#d9894d" />
      <Title x={960} y={130} text="FRICTION" size={130} color={ORANGE} scale={popAt(now, 149.9)} />
      <Everyman x={620} y={FLOOR_Y} scale={1.6} expression={now > 151.9 ? "grin" : "neutral"} leftArm={now > 151.9 ? 150 : 30} rightArm={now > 151.9 ? 150 : 30} />
      <Trophy x={1280} s={1.05 * popAt(now, 151.8, 10)} label="FRICTION" />
      <Tag x={1280} y={440} text="#1 most important" size={46} scale={popAt(now, 152.3)} />
      <Confetti now={now} start={152.2} />
    </Stage>
  );
};
