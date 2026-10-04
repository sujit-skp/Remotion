import React from "react";
import { Pt, mix } from "../GaneshRace/theme";
import { A, Almond, Chain, LINE } from "./cast";

export interface AdultGaneshaPose {
  readonly handL: Pt;
  readonly handR: Pt;
  readonly walk: number;
  readonly phase: number;
  readonly tilt: number;
  readonly back?: boolean;
}

// Front hands for the adult Ganesha (local coordinates, feet at 0)
export const AH = {
  restL: [-92, -196] as Pt,
  restR: [92, -196] as Pt,
  chinR: [40, -288] as Pt,
  namasteL: [-9, -262] as Pt,
  namasteR: [9, -262] as Pt,
  holdL: [-48, -232] as Pt,
  holdR: [48, -232] as Pt,
};
export const FRUIT_Y = -234;

const Crown: React.FC<{ readonly back?: boolean }> = ({ back }) => (
  <g>
    <path d="M-46 -404 L-38 -440 L-22 -432 L-15 -470 L0 -494 L15 -470 L22 -432 L38 -440 L46 -404 Q0 -418 -46 -404Z" fill={back ? A.goldDark : A.gold} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
    {!back && (
      <>
        <path d="M-42 -414 Q0 -426 42 -414 M-30 -440 Q0 -448 30 -440" stroke={A.goldDark} strokeWidth={2.4} fill="none" />
        <circle cx={0} cy={-432} r={6} fill={A.red} stroke={LINE} strokeWidth={1.6} />
        <circle cx={-20} cy={-420} r={3.5} fill="#2f8a4e" />
        <circle cx={20} cy={-420} r={3.5} fill="#2f8a4e" />
        <circle cx={0} cy={-462} r={4} fill={A.red} />
      </>
    )}
    <circle cx={0} cy={-497} r={5} fill={A.gold} stroke={LINE} strokeWidth={1.6} />
  </g>
);

const Ear: React.FC<{ readonly side: number; readonly flap: number; readonly back?: boolean }> = ({ side, flap, back }) => (
  <g transform={`scale(${side} 1) rotate(${flap} 44 -360)`}>
    <path d="M40 -380 C82 -402 128 -380 128 -336 C128 -300 108 -276 80 -270 C66 -286 54 -304 46 -326Z" fill={back ? A.ganeshShade : A.ganeshSkin} stroke={LINE} strokeWidth={2.6} />
    {!back && <path d="M54 -370 C86 -384 114 -364 114 -334 C114 -306 98 -290 82 -286 C72 -300 62 -318 56 -338Z" fill={A.ganeshEar} />}
    <path d="M116 -310 q-6 4 -4 10 M122 -334 q-7 2 -6 9 M108 -290 q-6 2 -6 8" stroke={LINE} strokeWidth={1.6} fill="none" opacity={0.6} />
  </g>
);

// Mahaganapati, standing, four arms. Origin = between the feet. Trunk curls toward +x.
export const AdultGanesha: React.FC<{ readonly t: number; readonly pose: AdultGaneshaPose }> = ({ t, pose }) => {
  const { walk, phase } = pose;
  const bob = -Math.abs(Math.sin(phase)) * 6 * walk;
  const leg = (sd: number): Pt[] => {
    const lift = Math.max(0, sd * Math.sin(phase)) * 22 * walk;
    const stride = sd * Math.cos(phase) * 14 * walk;
    const foot: Pt = [sd * 36 + stride, -8 - lift];
    const hip: Pt = [sd * 36, -120 + bob];
    return [hip, [(hip[0] + foot[0]) / 2 + sd * 4, -62 - lift * 0.6], foot];
  };
  const flap = Math.sin(t * 1.6) * 3 + walk * Math.sin(phase * 2) * 4;
  const sway = Math.sin(t * 1.4) * 4;
  const raisedL = pose.handL[1] < -240;
  const raisedR = pose.handR[1] < -240;
  const armL = <Chain pts={[[-70, -292], [(-70 + pose.handL[0]) / 2 - 20, (-292 + pose.handL[1]) / 2 + 10], pose.handL]} ws={[30, 24, 19]} color={A.ganeshSkin} />;
  const armR = <Chain pts={[[70, -292], [(70 + pose.handR[0]) / 2 + 20, (-292 + pose.handR[1]) / 2 + 10], pose.handR]} ws={[30, 24, 19]} color={A.ganeshSkin} />;
  const handDot = (p: Pt) => <circle cx={p[0]} cy={p[1]} r={12} fill={A.ganeshSkin} stroke={LINE} strokeWidth={2.4} />;

  return (
    <g>
      {/* Legs */}
      {[-1, 1].map((sd) => {
        const [hip, knee, foot] = leg(sd);
        return (
          <g key={sd}>
            <Chain pts={[hip, knee, foot]} ws={[48, 38, 30]} color={A.ganeshSkin} />
            <ellipse cx={foot[0] + sd * 6} cy={foot[1] + 2} rx={26} ry={10} fill={A.ganeshSkin} stroke={LINE} strokeWidth={2.4} />
            <ellipse cx={foot[0]} cy={foot[1] - 10} rx={14} ry={4} fill={A.gold} stroke={LINE} strokeWidth={1.2} />
          </g>
        );
      })}
      <g transform={`translate(0 ${bob})`}>
        {/* Upper arms holding pasha (noose) and ankusha (goad) */}
        <Chain pts={[[-60, -300], [-118, -318], [-130, -396]]} ws={[26, 21, 17]} color={A.ganeshShade} />
        <circle cx={-130} cy={-400} r={11} fill={A.ganeshShade} stroke={LINE} strokeWidth={2.2} />
        <ellipse cx={-130} cy={-432} rx={16} ry={22} fill="none" stroke="#c9a15a" strokeWidth={4.5} />
        <path d="M-130 -410 q-8 20 -2 40" stroke="#c9a15a" strokeWidth={4} fill="none" />
        <Chain pts={[[60, -300], [118, -318], [130, -396]]} ws={[26, 21, 17]} color={A.ganeshShade} />
        <path d="M130 -372 L130 -452" stroke={LINE} strokeWidth={8} strokeLinecap="round" />
        <path d="M130 -372 L130 -452" stroke="#cfd3da" strokeWidth={4} strokeLinecap="round" />
        <path d="M130 -452 Q150 -448 146 -428 M130 -440 L146 -452" stroke="#cfd3da" strokeWidth={4.5} fill="none" strokeLinecap="round" />
        <circle cx={130} cy={-400} r={11} fill={A.ganeshShade} stroke={LINE} strokeWidth={2.2} />
        {/* Dhoti in yellow silk */}
        <path d="M-70 -212 C-86 -168 -86 -110 -74 -66 L-24 -62 L0 -104 L24 -62 L74 -66 C86 -110 86 -168 70 -212Z" fill={A.silk} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-74 -66 L-24 -62 M24 -62 L74 -66" stroke={A.red} strokeWidth={6} strokeLinecap="round" />
        <path d="M-40 -170 L-50 -80 M-20 -168 L-24 -76 M40 -170 L50 -80 M20 -168 L24 -76" stroke="#b7791a" strokeWidth={2} />
        {pose.back ? (
          <>
            {/* Seen from behind */}
            <path d="M-72 -300 Q0 -318 72 -300 L80 -212 Q0 -196 -80 -212Z" fill={A.ganeshShade} stroke={LINE} strokeWidth={2.6} />
            {armL}
            {armR}
            <g transform={`rotate(${pose.tilt} 0 -300)`}>
              <Ear side={-1} flap={-flap} back />
              <Ear side={1} flap={flap} back />
              <ellipse cx={0} cy={-352} rx={54} ry={58} fill={A.ganeshShade} stroke={LINE} strokeWidth={2.6} />
              <Crown back />
            </g>
          </>
        ) : (
          <>
            {/* Chest and belly */}
            <path d="M-72 -300 Q0 -318 72 -300 L64 -250 L-64 -250Z" fill={A.ganeshSkin} stroke={LINE} strokeWidth={2.6} />
            <ellipse cx={0} cy={-238} rx={74} ry={70} fill={A.ganeshSkin} stroke={LINE} strokeWidth={2.8} />
            <path d="M40 -290 C70 -262 72 -214 44 -180" stroke={A.ganeshShade} strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />
            <path d="M-5 -216 Q0 -210 5 -216" stroke={A.ganeshShade} strokeWidth={2.4} fill="none" />
            {/* Snake belt */}
            <path d="M-72 -206 Q0 -172 72 -206" stroke={LINE} strokeWidth={12} fill="none" strokeLinecap="round" />
            <path d="M-72 -206 Q0 -172 72 -206" stroke={A.snake} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d="M-6 -196 C-10 -206 -2 -214 6 -210 C12 -206 10 -196 4 -192Z" fill={A.snake} stroke={LINE} strokeWidth={1.8} />
            {/* Red angavastram and sacred thread */}
            <path d="M-66 -296 Q-10 -250 58 -186" stroke={LINE} strokeWidth={14} fill="none" strokeLinecap="round" />
            <path d="M-66 -296 Q-10 -250 58 -186" stroke={A.red} strokeWidth={10} fill="none" strokeLinecap="round" />
            <path d="M-56 -298 Q10 -230 64 -196" stroke="#f4ecd8" strokeWidth={2} fill="none" />
            {!raisedL && armL}
            {!raisedR && armR}
            {!raisedL && handDot(pose.handL)}
            {!raisedR && handDot(pose.handR)}
            {/* Heavy necklace */}
            <path d="M-52 -304 Q0 -262 52 -304" stroke={LINE} strokeWidth={9} fill="none" />
            <path d="M-52 -304 Q0 -262 52 -304" stroke={A.gold} strokeWidth={6} fill="none" />
            <path d="M-8 -284 L0 -268 L8 -284Z" fill={A.red} stroke={LINE} strokeWidth={1.6} />
            {/* Head */}
            <g transform={`rotate(${pose.tilt} 0 -300)`}>
              <Ear side={-1} flap={-flap} />
              <Ear side={1} flap={flap} />
              <path d="M-52 -336 C-58 -384 -30 -412 0 -414 C30 -412 58 -384 52 -336 C48 -306 30 -294 16 -290 L-16 -290 C-30 -294 -48 -306 -52 -336Z" fill={A.ganeshSkin} stroke={LINE} strokeWidth={2.8} />
              <path d="M30 -400 C46 -386 52 -360 48 -336" stroke={A.ganeshShade} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.55} />
              {[-378, -372, -366].map((y) => (
                <path key={y} d={`M-24 ${y} Q0 ${y - 5} 24 ${y}`} stroke="#f7ead0" strokeWidth={2.4} fill="none" strokeLinecap="round" />
              ))}
              <circle cx={0} cy={-384} r={3.5} fill="#c8202e" />
              <path d="M-32 -350 Q-20 -358 -8 -350 M8 -350 Q20 -358 32 -350" stroke={LINE} strokeWidth={3} fill="none" strokeLinecap="round" />
              <Almond x={-20} y={-340} w={14} look={0.3} />
              <Almond x={20} y={-340} w={14} look={0.3} />
              {/* Tusks: the left one broken (Ekadanta) */}
              <path d="M-16 -304 Q-22 -294 -18 -286 Q-12 -292 -10 -302Z" fill={A.ivory} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
              <path d="M14 -304 Q26 -286 30 -266 Q18 -276 8 -300Z" fill={A.ivory} stroke={LINE} strokeWidth={2} strokeLinejoin="round" />
              <path d="M12 -296 Q22 -290 32 -296" stroke={LINE} strokeWidth={2.2} fill="none" strokeLinecap="round" />
              {/* Long trunk curling to the right */}
              <Chain
                pts={[
                  [0, -336],
                  [-6, -304],
                  [-6, -270],
                  [4, -238],
                  [22, -222],
                  [34 + sway * 0.5, -232],
                ]}
                ws={[34, 30, 25, 20, 15, 11]}
                color={A.ganeshSkin}
              />
              {[-318, -300, -284, -268, -252].map((y, i) => (
                <path key={y} d={`M${-16 + i * 1.5} ${y} q${10} 4 ${20} 0`} stroke={A.ganeshShade} strokeWidth={1.8} fill="none" />
              ))}
              <Crown />
            </g>
            {raisedL && armL}
            {raisedR && armR}
            {raisedL && handDot(pose.handL)}
            {raisedR && handDot(pose.handR)}
          </>
        )}
      </g>
    </g>
  );
};

export interface AdultRiderPose {
  readonly fan: number;
  readonly wing: number;
  readonly tuck: number;
  readonly hand: Pt;
}

const TRAIN = 17;

// Kartikeya on his peacock, side view facing +x. Origin = the peacock's feet.
export const AdultKartikeya: React.FC<{ readonly t: number; readonly pose: AdultRiderPose }> = ({ t, pose }) => {
  const { fan } = pose;
  const shimmer = Math.sin(t * 2.2) * 1.5;
  const foot = (x: number): Pt => [mix(x, x - 30, pose.tuck), mix(0, -52, pose.tuck)];
  return (
    <g>
      {/* The train: a tall fan at rest, a long streamer in flight */}
      <g transform="translate(-60 -100)">
        {fan > 0.05 && (
          <path d="M0 0 L-214 -40 A218 218 0 0 1 60 -212 Z" fill="#1f6b42" stroke={LINE} strokeWidth={2.4} opacity={fan * 0.9} transform={`scale(${0.35 + fan * 0.65})`} />
        )}
        {new Array(TRAIN).fill(true).map((_, i) => {
          const u = i / (TRAIN - 1);
          const a = ((mix(184 + u * 8, 170 + u * 128, fan) + shimmer) * Math.PI) / 180;
          const len = mix(250 - Math.abs(u - 0.5) * 40, 236, fan);
          const ex = Math.cos(a) * len;
          const ey = Math.sin(a) * len;
          const rot = (a * 180) / Math.PI + 90;
          return (
            <g key={i}>
              <path d={`M0 0 L${ex * 0.9} ${ey * 0.9}`} stroke="#2a7d4c" strokeWidth={2.4} />
              <g transform={`translate(${ex} ${ey}) rotate(${rot})`}>
                <ellipse rx={13} ry={24} fill="#2f9a5e" stroke={LINE} strokeWidth={1.6} />
                <ellipse cy={-3} rx={8.5} ry={13} fill="#d8b23e" />
                <ellipse cy={-4} rx={5.5} ry={8} fill="#1a3f9a" />
                <ellipse cy={-5} rx={2.5} ry={3.5} fill="#0b1a44" />
              </g>
            </g>
          );
        })}
      </g>
      {/* Legs */}
      <Chain pts={[[-8, -70], foot(-6)]} ws={[6, 5]} color="#a98049" o={1.6} />
      <Chain pts={[[12, -70], foot(16)]} ws={[6, 5]} color="#a98049" o={1.6} />
      {pose.tuck < 0.5 && <path d="M-20 0 L6 0 M6 0 L12 -2 M0 0 L30 0 M30 0 L36 -2" stroke="#8a6534" strokeWidth={3} strokeLinecap="round" />}
      {/* Slim body with scale pattern */}
      <path d="M-74 -98 C-62 -134 -12 -144 22 -126 C46 -112 46 -86 22 -74 C-10 -60 -62 -68 -74 -98Z" fill="#1b4fb4" stroke={LINE} strokeWidth={2.6} />
      {[
        [-40, -110],
        [-22, -118],
        [-4, -114],
        [-30, -94],
        [-12, -98],
        [6, -96],
      ].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 6} ${y} q6 6 12 0`} stroke="#4a86e8" strokeWidth={2} fill="none" />
      ))}
      {/* Long neck and small crested head */}
      <Chain
        pts={[
          [22, -118],
          [42, -168],
          [52, -222],
        ]}
        ws={[26, 19, 14]}
        color="#1d5ccc"
      />
      <path d="M34 -130 C44 -160 50 -190 52 -214" stroke="#3f8cf0" strokeWidth={4} fill="none" strokeLinecap="round" />
      <g transform="translate(56 -232)">
        {[-12, -6, 0, 6, 12].map((dx) => (
          <g key={dx}>
            <path d={`M-2 -8 L${dx - 2} -34`} stroke="#1d5ccc" strokeWidth={1.6} />
            <ellipse cx={dx - 2} cy={-36} rx={2.6} ry={3.4} fill="#2f9a5e" />
          </g>
        ))}
        <ellipse rx={14} ry={11} fill="#1d5ccc" stroke={LINE} strokeWidth={2.2} />
        <path d="M12 -3 L30 1 L12 5Z" fill="#c9a24a" stroke={LINE} strokeWidth={1.6} strokeLinejoin="round" />
        <path d="M-2 -6 Q6 -8 10 -3 M-2 3 Q6 5 10 1" stroke="#ffffff" strokeWidth={2.2} fill="none" />
        <circle cx={5} cy={-2} r={2.4} fill="#0e0907" />
      </g>
      {/* Kartikeya astride */}
      <g transform="translate(-24 -140)">
        {/* Spear (vel) */}
        <path d="M16 56 L16 -246" stroke={LINE} strokeWidth={7} strokeLinecap="round" />
        <path d="M16 56 L16 -246" stroke={A.goldDark} strokeWidth={3.5} strokeLinecap="round" />
        <path d="M16 -300 C36 -276 34 -254 16 -242 C-2 -254 -4 -276 16 -300Z" fill={A.gold} stroke={LINE} strokeWidth={2.4} />
        <path d="M16 -292 L16 -250" stroke={A.goldDark} strokeWidth={2} />
        <ellipse cx={16} cy={-236} rx={7} ry={4} fill={A.red} stroke={LINE} strokeWidth={1.2} />
        {/* Leg astride */}
        <Chain pts={[[-8, -6], [30, 8]]} ws={[30, 24]} color="#c2362f" />
        <Chain pts={[[30, 8], [24, 60]]} ws={[18, 13]} color={A.kartikSkin} />
        <ellipse cx={30} cy={64} rx={13} ry={6} fill={A.kartikSkin} stroke={LINE} strokeWidth={2} />
        <ellipse cx={24} cy={52} rx={9} ry={3} fill={A.gold} />
        {/* Torso */}
        <path d="M-28 0 C-32 -40 -36 -78 -32 -104 Q-6 -114 22 -104 C26 -78 24 -40 20 0Z" fill={A.kartikSkin} stroke={LINE} strokeWidth={2.6} strokeLinejoin="round" />
        <path d="M-30 -8 L22 -8 L22 8 L-30 8Z" fill="#c2362f" stroke={LINE} strokeWidth={2} />
        <path d="M-30 -8 L22 -8" stroke={A.gold} strokeWidth={3} />
        <path d="M-28 -100 Q0 -60 20 -18" stroke="#e8b73a" strokeWidth={7} fill="none" strokeLinecap="round" />
        <path d="M-18 -104 Q-4 -84 12 -104" stroke={A.gold} strokeWidth={3.5} fill="none" />
        <path d="M-10 -74 Q-4 -70 2 -74" stroke="#b9855a" strokeWidth={2} fill="none" />
        {/* Arm on the spear */}
        <Chain
          pts={[
            [-18, -96],
            [2, -66],
            [16, -84],
          ]}
          ws={[17, 14, 11]}
          color={A.kartikSkin}
        />
        <circle cx={16} cy={-86} r={8} fill={A.kartikSkin} stroke={LINE} strokeWidth={2} />
        {/* Head, facing right */}
        <rect x={-10} y={-128} width={18} height={26} fill={A.kartikSkin} />
        <path d="M-24 -140 C-26 -166 -6 -178 12 -170 C22 -164 24 -152 22 -144 L26 -134 L20 -130 C20 -120 12 -112 0 -112 C-14 -112 -24 -124 -24 -140Z" fill={A.kartikSkin} stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M-26 -142 C-30 -170 -2 -184 18 -168 C8 -168 -2 -164 -8 -154 C-14 -150 -20 -144 -26 -130Z" fill={A.hair} stroke={LINE} strokeWidth={2} />
        <path d="M-24 -138 C-34 -126 -32 -110 -24 -102 L-18 -120Z" fill={A.hair} />
        <Almond x={8} y={-144} w={11} look={0.6} />
        <path d="M2 -154 Q8 -158 15 -154" stroke={LINE} strokeWidth={2} fill="none" strokeLinecap="round" />
        <path d="M8 -126 Q13 -124 17 -127" stroke={LINE} strokeWidth={2} fill="none" strokeLinecap="round" />
        <circle cx={-14} cy={-134} r={4.5} fill={A.gold} stroke={LINE} strokeWidth={1.2} />
        <path d="M10 -160 L10 -166" stroke={A.red} strokeWidth={2.4} strokeLinecap="round" />
        {/* Tall kireetam crown */}
        <path d="M-24 -164 L-18 -200 L-8 -192 L0 -236 L8 -192 L18 -200 L22 -164 Q-2 -172 -24 -164Z" fill={A.gold} stroke={LINE} strokeWidth={2.2} strokeLinejoin="round" />
        <path d="M-20 -176 Q-2 -182 18 -176" stroke={A.goldDark} strokeWidth={2} fill="none" />
        <circle cx={-2} cy={-190} r={4} fill={A.red} />
        {/* Free arm */}
        <Chain pts={[[12, -96], [(12 + pose.hand[0]) / 2 + 12, (-96 + pose.hand[1]) / 2 + 10], pose.hand]} ws={[17, 14, 11]} color={A.kartikSkin} />
        <circle cx={pose.hand[0]} cy={pose.hand[1]} r={8} fill={A.kartikSkin} stroke={LINE} strokeWidth={2} />
      </g>
      {/* Wing on the near side */}
      <g transform={`translate(-8 -114) rotate(${pose.wing})`}>
        <path d="M0 0 C-30 -16 -88 -12 -124 16 L-104 20 L-112 32 L-90 30 L-96 44 L-72 36 C-46 30 -18 18 0 0Z" fill="#7b5a34" stroke={LINE} strokeWidth={2.4} strokeLinejoin="round" />
        <path d="M0 0 C-22 -8 -54 -6 -74 6 C-50 10 -24 10 0 0Z" fill="#1a8f86" />
      </g>
    </g>
  );
};

// A small, realistic mouse. Origin = feet, faces +x.
export const AdultMouse: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <path d={`M-30 -12 C-60 -8 -76 -20 -${92 + Math.sin(t * 2) * 4} -34`} stroke={LINE} strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d={`M-30 -12 C-60 -8 -76 -20 -${92 + Math.sin(t * 2) * 4} -34`} stroke="#c9a9a0" strokeWidth={2} fill="none" strokeLinecap="round" />
    <path d="M-36 -14 C-38 -34 -10 -42 14 -34 C30 -28 44 -22 50 -16 C40 -10 20 -4 -6 -4 C-26 -4 -36 -6 -36 -14Z" fill="#8d8378" stroke={LINE} strokeWidth={2.2} />
    <ellipse cx={16} cy={-38} rx={8} ry={9} fill="#8d8378" stroke={LINE} strokeWidth={2} />
    <ellipse cx={17} cy={-38} rx={4.5} ry={5.5} fill="#d9a6a0" />
    <circle cx={34} cy={-24} r={2.2} fill="#0e0907" />
    <circle cx={51} cy={-16} r={2.4} fill="#d9a6a0" />
    <path d="M48 -18 l14 -4 M48 -15 l14 2" stroke={LINE} strokeWidth={1} />
    <path d="M-20 -4 l-2 4 M10 -4 l2 4" stroke="#6a6158" strokeWidth={3} strokeLinecap="round" />
  </g>
);
