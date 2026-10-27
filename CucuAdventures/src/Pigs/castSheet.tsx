// Story 7 look sheets, for the user's approval before the build (run from CucuAdventures/):
//   npx remotion still src/Pigs/castSheet.tsx PG-Cast "Stories/7 ThreeLittlePig/media/images/preview/cast-sheet.png" --frame=15
//   npx remotion still src/Pigs/castSheet.tsx PG-Pigs | PG-Barnaby | PG-Props | PG-Set1 … PG-Set12 <out.png> --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { Barnaby, Bumble, DandelionFluff, MamaPig, Penny, Pip, Puddles, Scooter, Tilly, Wheelbarrow } from "./cast";
import { BakeryShed, BrickHouse, Feather, HayBale, SneezeGust, StickHouse, StrawHouse } from "./props";
import { SETS } from "./sets";
import { G, P, TITLE_FONT, blend } from "./theme";

const T = 0.5;
const INK = P.ink;
const at = (x: number, y: number, el: React.ReactNode, s = 1) => <g transform={`translate(${x} ${y})${s !== 1 ? ` scale(${s})` : ""}`}>{el}</g>;

const Card: React.FC<{ x: number; y: number; name: string; role: string; color: string; children: React.ReactNode }> = ({ x, y, name, role, color, children }) => (
  <g>
    <rect x={x - 210} y={y - 430} width={420} height={500} rx={30} fill={color} stroke={blend(color, "#000000", 0.25)} strokeWidth={2.4} />
    {children}
    <text x={x} y={y + 22} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={36} fill={INK}>
      {name}
    </text>
    <text x={x} y={y + 54} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={700} fontSize={22} fill={blend(INK, "#ffffff", 0.2)}>
      {role}
    </text>
  </g>
);

const xs = [250, 723, 1197, 1670];

export const CastSheet: React.FC = () => {
  const r1 = 490;
  const r2 = 1010;
  const g = (r: number) => r - 20;
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #8fd8ff 0%, #ffe9a8 55%, #ffc4d8 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={xs[0]} y={r1} name="PIP" role="littlest · straw hat · kazoo" color="#fff3c4">
          {at(xs[0], g(r1), <Pip t={T} s={1.1} mood="happy" hold="kazoo" armR={-130} />)}
        </Card>
        <Card x={xs[1]} y={r1} name="PUDDLES" role="middle · bandana · rain boots" color="#dcefff">
          {at(xs[1], g(r1), <Puddles t={T} s={1.06} mood="laugh" armL={140} />)}
        </Card>
        <Card x={xs[2]} y={r1} name="PENNY" role="big sister · helmet · ruler" color="#ffe0dc">
          {at(xs[2], g(r1), <Penny t={T} s={1.0} mood="happy" hold="trowel" armR={-40} />)}
        </Card>
        <Card x={xs[3]} y={r1} name="BARNABY" role="the sneezy baker wolf" color="#ece6ff">
          {at(xs[3], g(r1), <Barnaby t={T} s={0.68} face="sniffly" hold="teacup" armR={-40} />)}
        </Card>

        <Card x={xs[0]} y={r2} name="BUMBLE" role="giggly bee · goggles up" color="#fff6d0">
          {at(xs[0], g(r2) - 110, <Bumble t={T} s={1.6} mood="laugh" carry="fluff" />)}
        </Card>
        <Card x={xs[1]} y={r2} name="SCOOTER" role="squirrel · clear glasses · jam" color="#ffe6cc">
          {at(xs[1] - 20, g(r2), <Scooter t={T} s={1.3} mood="happy" />)}
        </Card>
        <Card x={xs[2]} y={r2} name="TILLY" role="steady turtle · wheelbarrow" color="#e2f8d8">
          {at(xs[2] - 70, g(r2) - 10, <Tilly t={T} s={0.62} barrow bricks={3} />)}
        </Card>
        <Card x={xs[3]} y={r2} name="MAMA PIG" role="only in the memory cloud" color="#f0e2ff">
          {at(xs[3], g(r2), <MamaPig t={T} s={0.95} mood="happy" armR={-150} />)}
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// The three piglets' range: the faces and states the film needs
export const PigPoses: React.FC = () => {
  const y = 880;
  const px = [170, 480, 790, 1110, 1430, 1750];
  const labels = ["Pip: kazoo time", "Pip: straw wig!", "Puddles: splash", "Puddles: jam crown", "Penny: measuring", "Penny: honey tea"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #5ac8ff 0%, #9be36a 60%, #ffe14a 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={130} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={70} fill="#ffffff" stroke="#3a2147" strokeWidth={3}>
          THE THREE LITTLE PIGS — FACES AND STATES
        </text>
        {at(px[0], y, <Pip t={T} s={1.15} mood="happy" hold="kazoo" armR={-130} />)}
        {at(px[1], y, <Pip t={T} s={1.15} mood="wow" wig={1} armL={70} armR={-70} />)}
        {at(px[2], y, <Puddles t={T} s={1.08} mood="laugh" hop={30} armL={150} armR={-150} />)}
        {at(px[3], y, <Puddles t={T} s={1.08} mood="scared" jam={1} armL={40} armR={-40} />)}
        {at(px[4], y, <Penny t={T} s={1.02} mood="smile" hold="ruler" armR={-100} look={[0.6, 0.3]} />)}
        {at(px[5], y, <Penny t={T} s={1.02} mood="happy" hold="mug" armR={-70} />)}
        {labels.map((l, i) => (
          <text key={i} x={px[i]} y={980} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#3a2147">
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// Barnaby's range: polite, sniffly, the sneeze build-up, the achoo, sad on the step, cosy with tea
export const BarnabyPoses: React.FC = () => {
  const y = 900;
  const px = [170, 480, 800, 1120, 1440, 1750];
  const labels = ["polite + teacup", "sniffly", "ah... ah...", "achoo!", "sad on the step", "cosy, no more cold"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #b9a8ff 0%, #8fd8ff 55%, #ffd0e6 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={120} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={70} fill="#ffffff" stroke="#3a2147" strokeWidth={3}>
          BARNABY THE BIG SNEEZY WOLF
        </text>
        {at(px[0], y, <Barnaby t={T} s={0.66} face="smile" hold="teacup" armR={-50} talk={0.4} />)}
        {at(px[1], y, <Barnaby t={T} s={0.66} face="sniffly" holdL="hanky" armL={-30} />)}
        {at(px[2], y, <Barnaby t={T} s={0.66} face="puff" armL={30} armR={-30} />)}
        {at(px[3], y, <Barnaby t={T} s={0.66} face="achoo" armL={50} armR={-50} tilt={-4} />)}
        {at(px[3] + 40, y - 250, <SneezeGust p={0.4} s={0.5} t={T} />)}
        {at(px[4], y, <Barnaby t={T} s={0.66} face="sad" sit holdL="hanky" armL={-40} />)}
        {at(px[5], y, <Barnaby t={T} s={0.66} face="laugh" sit blanket hold="mug" armR={-40} cold={0} />)}
        {at(px[2] - 60, y - 300, <DandelionFluff s={1} t={T} />)}
        {labels.map((l, i) => (
          <text key={i} x={px[i]} y={990} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={30} fill="#3a2147">
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

// The three houses and the story's props
export const PropsSheet: React.FC = () => (
  <AbsoluteFill style={{ background: "linear-gradient(135deg, #ffe9a8 0%, #c9f0ff 55%, #ffd0e0 100%)" }}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
      <text x={960} y={90} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={60} fill={INK}>
        STRAW · STICKS · BRICKS — AND THE PROPS
      </text>
      {at(300, 600, <StrawHouse t={T} />, 0.78)}
      {at(860, 600, <StickHouse t={T} feathers={3} />, 0.74)}
      {at(1500, 620, <BrickHouse t={T} arch={2} vane={30} />, 0.72)}
      {at(260, 1000, <HayBale num={3} lit={1} />, 0.8)}
      {at(520, 990, <Wheelbarrow bricks={3} glow={1} t={T} />, 0.7)}
      {at(760, 980, <BakeryShed />, 0.55)}
      {[0, 1, 2].map((i) => at(960 + i * 50, 960, <Feather col={G.feathers[i]} s={1.1} />))}
      {at(1180, 930, <SneezeGust p={0.45} s={0.45} t={T} />)}
      {at(1580, 930, <SneezeGust p={0.45} s={0.45} t={T} gold />)}
      {[
        [300, 650, "Pip's straw house"],
        [860, 650, "Puddles' jam stick house"],
        [1500, 670, "Penny's brick house (arch 2 of 3)"],
        [260, 1050, "hay bale #3"],
        [470, 1050, "Tilly's barrow"],
        [760, 1050, "bakery shed"],
        [1010, 1050, "3 feathers"],
        [1300, 1050, "sneeze (straw + sticks)"],
        [1700, 1050, "biggest sneeze"],
      ].map(([x, y, l], i) => (
        <text key={i} x={x as number} y={y as number} textAnchor="middle" fontFamily={TITLE_FONT} fontWeight={800} fontSize={26} fill={INK}>
          {l}
        </text>
      ))}
    </svg>
  </AbsoluteFill>
);

const Root: React.FC = () => (
  <>
    <Composition id="PG-Cast" component={CastSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PG-Pigs" component={PigPoses} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PG-Barnaby" component={BarnabyPoses} durationInFrames={30} fps={30} width={1920} height={1080} />
    <Composition id="PG-Props" component={PropsSheet} durationInFrames={30} fps={30} width={1920} height={1080} />
    {SETS.map((s, i) => (
      <Composition key={s.name} id={`PG-Set${i + 1}`} component={s.C} durationInFrames={30} fps={30} width={s.w} height={s.h} />
    ))}
  </>
);

registerRoot(Root);
