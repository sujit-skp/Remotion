// Pose sheet for the Story 11 Pink Brain (compare with Stories/11 …/refImg/Brain.png).
// npx remotion still src/Scam/brainSheet.tsx SC-BrainSheet "<story>/media/images/preview/brain-sheet.png" --frame=15
import React from "react";
import { AbsoluteFill, Composition, registerRoot } from "remotion";
import { PinkBrain, pinkHandAt } from "./lib/PinkBrain";

const INK = "#2c2c34";

const Label: React.FC<{ x: number; y: number; t: string; dark?: boolean }> = ({ x, y, t, dark }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={26} fontWeight={700} fill={dark ? "#e8e8f0" : "#3a3550"} stroke="none">
    {t}
  </text>
);

const Sheet: React.FC = () => {
  const S = 0.92;
  // 1 blueprint: hands forward
  const bl = pinkHandAt(-1, 30, 62);
  const br = pinkHandAt(1, 30, 62);
  // 2 lever: right hand straight out
  const lv = pinkHandAt(1, 92, 96);
  // 4 clipboard: left hand in front
  const cb = pinkHandAt(-1, 28, 70);
  return (
    <AbsoluteFill style={{ background: "#fdf1e3" }}>
      <svg width={1920} height={1080} viewBox="0 0 1920 1080">
        <rect x={1440} y={0} width={480} height={1080} fill="#151a2b" />
        <text x={720} y={56} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={34} fontWeight={800} fill="#3a3550" stroke="none">
          Story 11 · Pink Brain (after refImg/Brain.png)
        </text>

        {/* 1 · reading a blueprint, glasses */}
        <PinkBrain x={210} y={500} scale={S} mood="neutral" glasses leftArm={30} rightArm={30} reach={62}>
          <g>
            <path d={`M ${bl.hx - 30} ${bl.hy - 38} L ${br.hx + 30} ${br.hy - 38} L ${br.hx + 30} ${br.hy + 14} L ${bl.hx - 30} ${bl.hy + 14} Z`} fill="#3f6fd8" stroke={INK} strokeWidth={2.6} />
            <rect x={bl.hx - 4} y={bl.hy - 32} width={60} height={38} fill="none" stroke="#cfe0ff" strokeWidth={2} />
            <path d={`M ${bl.hx + 14} ${bl.hy - 32} L ${bl.hx + 14} ${bl.hy + 6} M ${bl.hx - 4} ${bl.hy - 14} L ${bl.hx + 56} ${bl.hy - 14}`} stroke="#cfe0ff" strokeWidth={2} />
            <ellipse cx={bl.hx - 30} cy={bl.hy - 12} rx={9} ry={27} fill="#5a86e8" stroke={INK} strokeWidth={2.6} />
            <ellipse cx={br.hx + 30} cy={br.hy - 12} rx={9} ry={27} fill="#5a86e8" stroke={INK} strokeWidth={2.6} />
          </g>
        </PinkBrain>
        <Label x={210} y={545} t="neutral · glasses" />

        {/* 2 · pulling the alarm lever, panic + sweat */}
        <PinkBrain x={640} y={500} scale={S} mood="panic" rightArm={92} reach={96} leftArm={40} look={1}>
          <g>
            <rect x={lv.hx + 40} y={lv.hy - 60} width={46} height={120} rx={6} fill="#6b4a58" stroke={INK} strokeWidth={2.6} />
            <rect x={lv.hx + 50} y={lv.hy - 14} width={26} height={28} rx={3} fill="#3b2a32" stroke={INK} strokeWidth={2} />
            <rect x={lv.hx - 16} y={lv.hy - 9} width={70} height={18} rx={8} fill="#e8463a" stroke={INK} strokeWidth={2.6} />
          </g>
        </PinkBrain>
        <Label x={680} y={545} t="panic · sweat" />

        {/* 3 · wince behind a shield */}
        <PinkBrain x={1200} y={500} scale={S} mood="wince" leftArm={-70} rightArm={40} reach={85}>
          <g>
            <rect x={-150} y={-230} width={130} height={220} rx={14} fill="#7c7f88" stroke={INK} strokeWidth={3} />
            <rect x={-122} y={-200} width={74} height={22} rx={4} fill="#3b3d44" stroke={INK} strokeWidth={2} />
            {[-136, -34].map((rx) => [-214, -110, -24].map((ry) => <circle key={`${rx}${ry}`} cx={rx} cy={ry} r={4} fill="#4a4c54" />))}
          </g>
        </PinkBrain>
        <Label x={1180} y={545} t="wince · shield" />

        {/* 4 · lab coat + clipboard, worried (dark panel, like the ref) */}
        <PinkBrain x={1680} y={500} scale={S} mood="worried" labCoat leftArm={28} rightArm={30} reach={70}>
          <g transform={`translate(${cb.hx - 28} ${cb.hy - 70}) rotate(-8)`}>
            <rect x={0} y={0} width={64} height={84} rx={5} fill="#a8774f" stroke={INK} strokeWidth={2.6} />
            <rect x={8} y={10} width={48} height={66} fill="#ffffff" stroke="none" />
            <rect x={20} y={-6} width={24} height={12} rx={3} fill="#9aa0aa" stroke={INK} strokeWidth={2} />
          </g>
        </PinkBrain>
        <Label x={1680} y={545} t="worried · lab coat" dark />

        {/* row 2 */}
        <PinkBrain x={210} y={990} scale={S} mood="happy" rightArm={165} leftArm={20} />
        <Label x={210} y={1040} t="happy · wave" />
        <PinkBrain x={680} y={990} scale={S} mood="shock" leftArm={120} rightArm={120} />
        <Label x={680} y={1040} t="shock" />
        <PinkBrain x={1180} y={990} scale={S} mood="smug" leftArm={15} rightArm={140} look={-1} />
        <Label x={1180} y={1040} t="smug" />
        <PinkBrain x={1680} y={990} scale={S} mood="scared" walkPhase={0.9} sweat leftArm={35} rightArm={35} />
        <Label x={1680} y={1040} t="scared · walking" dark />
      </svg>
    </AbsoluteFill>
  );
};

const Root: React.FC = () => <Composition id="SC-BrainSheet" component={Sheet} width={1920} height={1080} fps={30} durationInFrames={30} />;
registerRoot(Root);
