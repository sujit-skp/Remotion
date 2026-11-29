// kit3d — flat side-view herd animals (same units as the puppet: 290 ≈ 1.75 m; feet at y = 0, facing +x).
import React from "react";
import { shade } from "./toon";

const legSwing = (phase: number, k: number, amp: number) => Math.sin(phase + k) * amp;

const Legs: React.FC<{ xs: number[]; top: number; len: number; w: number; c: string; phase: number; amp: number; hoof?: string }> = ({ xs, top, len, w, c, phase, amp, hoof = "#2b211b" }) => (
  <g>
    {xs.map((x, i) => (
      <g key={i} transform={`translate(${x} ${top}) rotate(${legSwing(phase, i % 2 ? Math.PI : 0, amp)})`}>
        <rect x={-w / 2} y={0} width={w} height={len} rx={w / 3} fill={i < 2 ? shade(c, 0.8) : c} />
        <rect x={-w / 2 - 1} y={len - 8} width={w + 2} height={8} rx={2} fill={hoof} />
      </g>
    ))}
  </g>
);

export const Sheep: React.FC<{ phase?: number; walking?: boolean; frame: number; wool?: string }> = ({ phase = 0, walking, frame, wool = "#f3efe6" }) => {
  const amp = walking ? 20 : 0;
  const bob = walking ? -Math.abs(Math.sin(phase)) * 3 : 0;
  const head = Math.sin(frame / 18) * 3;
  return (
    <g filter="url(#k3-paper)" transform={`translate(0 ${bob})`}>
      <Legs xs={[-22, 28, -32, 18]} top={-46} len={46} w={10} c="#3d3330" phase={phase} amp={amp} />
      {[-34, -12, 10, 30].map((x, i) => (
        <circle key={i} cx={x} cy={-70 + (i % 2) * -8} r={26} fill={wool} />
      ))}
      <ellipse cx={0} cy={-62} rx={50} ry={28} fill={wool} />
      <g transform={`rotate(${head} 46 -76)`}>
        <ellipse cx={58} cy={-80} rx={17} ry={13} fill="#3d3330" />
        <ellipse cx={46} cy={-90} rx={9} ry={5} fill="#3d3330" transform="rotate(-30 46 -90)" />
        <circle cx={62} cy={-84} r={2.5} fill="#fff" />
        <circle cx={44} cy={-90} r={12} fill={wool} />
      </g>
    </g>
  );
};

export const Goat: React.FC<{ phase?: number; walking?: boolean; frame: number; coat?: string }> = ({ phase = 0, walking, frame, coat = "#b48a62" }) => {
  const amp = walking ? 22 : 0;
  const head = Math.sin(frame / 16) * 4;
  return (
    <g filter="url(#k3-paper)">
      <Legs xs={[-24, 26, -32, 18]} top={-52} len={52} w={9} c={shade(coat, 0.9)} phase={phase} amp={amp} />
      <ellipse cx={0} cy={-70} rx={46} ry={22} fill={coat} />
      <path d="M -44 -78 l -12 -10 l 4 14 z" fill={coat} />
      <g transform={`rotate(${head} 40 -84)`}>
        <path d="M 34 -86 L 52 -112 L 74 -96 L 70 -80 L 46 -74 Z" fill={coat} />
        <path d="M 50 -110 Q 44 -134 30 -138 Q 46 -128 46 -108 Z" fill="#6b5a4a" />
        <path d="M 66 -80 l 2 18 l -8 -14 z" fill={shade(coat, 0.7)} />
        <circle cx={62} cy={-98} r={2.5} fill="#2b211b" />
      </g>
    </g>
  );
};

export const Camel: React.FC<{ phase?: number; walking?: boolean; frame: number; coat?: string; load?: string }> = ({ phase = 0, walking, frame, coat = "#c9a274", load }) => {
  const amp = walking ? 18 : 0;
  const bob = walking ? -Math.abs(Math.sin(phase)) * 4 : 0;
  const head = Math.sin(frame / 22) * 3;
  return (
    <g filter="url(#k3-paper)" transform={`translate(0 ${bob})`}>
      <Legs xs={[-44, 48, -56, 36]} top={-130} len={130} w={18} c={shade(coat, 0.92)} phase={phase} amp={amp} />
      <ellipse cx={0} cy={-150} rx={86} ry={42} fill={coat} />
      <path d="M -54 -180 Q -40 -236 -16 -186 Z M 10 -186 Q 30 -240 50 -180 Z" fill={shade(coat, 0.85)} />
      {load && <rect x={-28} y={-196} width={56} height={40} rx={8} fill={load} />}
      <path d="M 70 -170 Q 112 -186 116 -240 L 140 -236 Q 136 -170 84 -134 Z" fill={coat} />
      <g transform={`rotate(${head} 128 -238)`}>
        <path d="M 112 -248 Q 128 -268 160 -254 Q 172 -240 156 -232 L 116 -228 Z" fill={coat} />
        <circle cx={140} cy={-252} r={3} fill="#2b211b" />
        <path d="M 118 -258 l -4 -12 l 10 6 z" fill={coat} />
      </g>
      <path d="M -86 -158 Q -100 -130 -92 -110" stroke={shade(coat, 0.7)} strokeWidth={6} fill="none" />
    </g>
  );
};

export const Ox: React.FC<{ phase?: number; walking?: boolean; frame: number; coat?: string }> = ({ phase = 0, walking, frame, coat = "#5b4636" }) => {
  const amp = walking ? 14 : 0;
  const head = Math.sin(frame / 20) * 2;
  return (
    <g filter="url(#k3-paper)">
      <Legs xs={[-46, 50, -56, 40]} top={-80} len={80} w={18} c={shade(coat, 0.9)} phase={phase} amp={amp} />
      <path d="M -80 -120 Q -84 -160 -40 -166 L 50 -170 Q 90 -160 86 -110 Q 80 -76 40 -74 L -50 -74 Q -82 -80 -80 -120 Z" fill={coat} />
      <path d="M -40 -168 Q -50 -180 -30 -184 L 40 -184 Q 56 -180 50 -170 Z" fill={shade(coat, 0.85)} />
      <g transform={`rotate(${head} 84 -126)`}>
        <path d="M 76 -150 Q 110 -156 120 -120 Q 122 -98 104 -96 Q 84 -104 78 -126 Z" fill={coat} />
        <path d="M 86 -150 Q 76 -176 96 -184 M 104 -150 Q 116 -172 134 -170" stroke="#e8dcc4" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={104} cy={-132} r={3} fill="#fff" />
        <ellipse cx={112} cy={-104} rx={8} ry={6} fill={shade(coat, 0.7)} />
      </g>
      <path d="M -80 -116 Q -96 -96 -90 -70" stroke={coat} strokeWidth={6} fill="none" />
    </g>
  );
};

// Steppe marmot standing up on its back legs (alert pose), or on all fours when `down`
export const Marmot: React.FC<{ frame: number; down?: boolean; coat?: string }> = ({ frame, down, coat = "#a87a4a" }) => {
  const sniff = Math.sin(frame / 4) * 1.5;
  return (
    <g filter="url(#k3-paper)">
      {down ? (
        <g>
          <ellipse cx={0} cy={-22} rx={40} ry={20} fill={coat} />
          <circle cx={36} cy={-30} r={14} fill={coat} />
          <circle cx={46} cy={-34} r={2.5} fill="#2b211b" />
          <rect x={-26} y={-8} width={9} height={8} fill={shade(coat, 0.7)} />
          <rect x={20} y={-8} width={9} height={8} fill={shade(coat, 0.7)} />
        </g>
      ) : (
        <g>
          <path d="M -24 -4 Q -30 -60 -6 -82 Q 18 -60 16 -4 Z" fill={coat} />
          <ellipse cx={-4} cy={-50} rx={10} ry={16} fill={shade(coat, 1.15)} />
          <g transform={`translate(${sniff} 0)`}>
            <circle cx={-4} cy={-92} r={16} fill={coat} />
            <circle cx={4} cy={-96} r={2.5} fill="#2b211b" />
            <circle cx={-14} cy={-102} r={4} fill={shade(coat, 0.75)} />
            <ellipse cx={10} cy={-88} rx={4} ry={3} fill={shade(coat, 0.6)} />
          </g>
          <path d="M -8 -62 l 10 6 M -2 -60 l 10 6" stroke={shade(coat, 0.7)} strokeWidth={5} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

// War elephant (~3 m at the back) with a red caparison and a small wooden howdah; trunk sways, ears flap.
export const Elephant: React.FC<{ phase?: number; walking?: boolean; frame: number; coat?: string; cloth?: string }> = ({ phase = 0, walking, frame, coat = "#9aa0a6", cloth = "#c8302c" }) => {
  const amp = walking ? 10 : 0;
  const sway = Math.sin(frame / 14) * 6;
  const ear = Math.sin(frame / 9) * 4;
  return (
    <g filter="url(#k3-paper)">
      <Legs xs={[-90, 80, -110, 60]} top={-170} len={170} w={46} c={shade(coat, 0.92)} phase={phase} amp={amp} hoof="#e8e4dc" />
      <path d="M -150 -260 Q -160 -360 -60 -380 L 80 -384 Q 160 -370 160 -270 Q 156 -180 90 -166 L -100 -166 Q -150 -180 -150 -260 Z" fill={coat} />
      <path d="M -150 -250 Q -170 -220 -160 -190" stroke={coat} strokeWidth={10} fill="none" />
      <path d="M -120 -330 L 130 -336 L 120 -230 L -110 -226 Z" fill={cloth} />
      <path d="M -120 -330 L 130 -336" stroke="#f2c14e" strokeWidth={10} />
      <path d="M -110 -232 L 120 -236" stroke="#f2c14e" strokeWidth={8} />
      <rect x={-60} y={-430} width={120} height={60} rx={6} fill="#8a5a33" />
      <path d="M -70 -430 L 70 -430 L 50 -470 L -50 -470 Z" fill="#c99a2e" />
      <g transform={`translate(150 -300)`}>
        <path d={`M 0 -60 Q 70 -80 90 -20 Q 100 30 80 70 Q ${60 + sway} 150 ${70 + sway * 2} 200`} stroke={coat} strokeWidth={34} fill="none" strokeLinecap="round" />
        <path d="M -20 -70 Q 40 -100 80 -40 Q 100 20 40 40 Q -10 30 -20 -70 Z" fill={coat} />
        <path d={`M -10 -60 Q ${-80 - ear} -80 ${-70 - ear} 10 Q -40 50 0 20 Z`} fill={shade(coat, 0.85)} />
        <circle cx={50} cy={-30} r={6} fill="#2b211b" />
        <path d="M 70 40 Q 110 60 120 30" stroke="#f4efe3" strokeWidth={10} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};
