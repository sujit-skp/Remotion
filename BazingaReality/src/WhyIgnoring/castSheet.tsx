// Story 04 look sheets, for the user's approval before the build:
//   npx remotion still src/WhyIgnoring/castSheet.tsx WI-Cast "Stories/04 WhyIgnoringWorks/preview/cast-sheet.png" --frame=15
//   npx remotion still src/WhyIgnoring/castSheet.tsx WI-Maya "Stories/04 WhyIgnoringWorks/preview/maya-poses.png" --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { HAND_FONT, INK, TITLE_FONT } from "../ExtremeWealth/lib/theme";
import { Brain, DrLee, Dog, Ethan, Maya, Priya, Sam, TribeMan, TribeWoman, Williams } from "./lib/cast";

const Card: React.FC<{
  readonly x: number;
  readonly y: number;
  readonly name: string;
  readonly role: string;
  readonly color: string;
  readonly children: React.ReactNode;
}> = ({ x, y, name, role, color, children }) => (
  <g>
    <rect x={x - 160} y={y - 400} width={320} height={460} rx={28} fill={color} stroke={INK} strokeWidth={2.2} />
    {children}
    <text x={x} y={y + 2} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={30} fill={INK}>
      {name}
    </text>
    <text x={x} y={y + 38} textAnchor="middle" fontFamily={HAND_FONT} fontSize={24} fill={INK}>
      {role}
    </text>
  </g>
);

const BG = "linear-gradient(135deg, #ffd6a5 0%, #fdffb6 45%, #caffbf 100%)";
const S = 0.8;

export const CastSheet: React.FC = () => {
  const r1 = 470;
  const r2 = 1000;
  const f = (r: number) => r - 66;
  return (
    <AbsoluteFill style={{ background: BG }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <Card x={240} y={r1} name="MAYA" role="the lead (ignored)" color="#ffe1d6">
          <Maya x={240} y={f(r1)} scale={S} expression="worried" leftArm={25} rightArm={25} />
        </Card>
        <Card x={600} y={r1} name="ETHAN" role="partner who goes silent" color="#d6e4ff">
          <Ethan x={600} y={f(r1)} scale={S} expression="smug" crossedArms />
        </Card>
        <Card x={960} y={r1} name="PRIYA" role="best friend (the call)" color="#fff3b0">
          <Priya x={960} y={f(r1)} scale={S} expression="grin" leftArm={60} rightArm={60} />
        </Card>
        <Card x={1320} y={r1} name="DR. LEE" role="scanner scientist" color="#efe3ff">
          <DrLee x={1320} y={f(r1)} scale={S} expression="happy" />
        </Card>
        <Card x={1680} y={r1} name="BRAIN" role="Maya's alarm system" color="#ffd6f0">
          <Brain x={1680} y={f(r1)} scale={0.9} mood="shock" leftArm={70} rightArm={70} />
        </Card>

        <Card x={240} y={r2} name="STONE-AGE MAYA" role="savanna flashback" color="#ffe8c2">
          <Maya x={240} y={f(r2)} scale={S} stoneAge expression="sad" />
        </Card>
        <Card x={600} y={r2} name="TRIBE" role="campfire clan" color="#ffe8c2">
          <TribeMan x={545} y={f(r2)} scale={0.66} expression="happy" />
          <TribeWoman x={660} y={f(r2)} scale={0.66} expression="grin" />
        </Card>
        <Card x={960} y={r2} name="K. WILLIAMS" role="frisbee psychologist" color="#eef0f3">
          <Williams x={960} y={f(r2)} scale={S} expression="happy" />
        </Card>
        <Card x={1320} y={r2} name="SAM" role="barista" color="#d8f5d0">
          <Sam x={1320} y={f(r2)} scale={S} expression="happy" />
        </Card>
        <Card x={1680} y={r2} name="BISCUIT" role="the friendly dog" color="#fff0dc">
          <Dog x={1700} y={f(r2)} scale={1.0} />
        </Card>
      </svg>
    </AbsoluteFill>
  );
};

// Maya's range: expressions and poses she needs in the film.
export const MayaPoses: React.FC = () => {
  const y = 860;
  const xs = [210, 510, 810, 1110, 1410, 1690];
  const labels = ["waiting", "shocked", "worried", "walking", "sitting", "relieved"];
  return (
    <AbsoluteFill style={{ background: "linear-gradient(135deg, #a0e7e5 0%, #b4f8c8 50%, #fbe7c6 100%)" }}>
      <svg viewBox="0 0 1920 1080" width={1920} height={1080}>
        <text x={960} y={110} textAnchor="middle" fontFamily={TITLE_FONT} fontSize={64} fill={INK}>
          MAYA — POSES
        </text>
        <Maya x={xs[0]} y={y} scale={1.5} expression="neutral" leftArm={20} rightArm={150} />
        <Maya x={xs[1]} y={y} scale={1.5} expression="shock" leftArm={150} rightArm={150} />
        <Maya x={xs[2]} y={y} scale={1.5} expression="worried" crossedArms />
        <Maya x={xs[3]} y={y} scale={1.5} expression="happy" walkPhase={1.1} facing={1} />
        <Maya x={xs[4]} y={y} scale={1.5} expression="sad" sitting />
        <Maya x={xs[5]} y={y} scale={1.5} expression="blissful" leftArm={100} rightArm={100} />
        {labels.map((l, i) => (
          <text key={l} x={xs[i]} y={y + 70} textAnchor="middle" fontFamily={HAND_FONT} fontSize={36} fill={INK}>
            {l}
          </text>
        ))}
      </svg>
    </AbsoluteFill>
  );
};

const Preview: React.FC = () => (
  <>
    <Composition id="WI-Cast" component={CastSheet} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="WI-Maya" component={MayaPoses} width={1920} height={1080} fps={30} durationInFrames={30} />
  </>
);

registerRoot(Preview);
