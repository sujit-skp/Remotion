import React from "react";
import { loadFont } from "@remotion/google-fonts/Kalam";
import { noise2D } from "@remotion/noise";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Pt, bump, clamp01, ease, mix, ramp, window4 } from "../../GaneshRace/theme";
import { B, ClosingLine, FPS, FadeInOut, LightLeak, NeelkanthSfx, TitleCard, TypeStyle, churnAngle, gathered, poisonAmount, pullSide } from "../shared";

// Tholu Bommalata-style shadow puppets: translucent dyed leather figures, cut-out patterns,
// jointed limbs on rods, pressed against a glowing cloth screen lit by an oil lamp.
const FONT = loadFont("normal", { weights: ["700"], subsets: ["devanagari", "latin"] }).fontFamily;
const TYPE: TypeStyle = { font: FONT, color: "#fff1cf", shadow: "0 3px 0 #5a1d0c, 0 0 26px rgba(255,160,60,0.8)", titleSize: 160, lineSize: 60, weight: 700 };

const EDGE = "#2a0d05"; // leather edge

const Defs: React.FC = () => (
  <defs>
    <radialGradient id="ppScreen" cx="0.5" cy="0.55" r="0.7">
      <stop offset="0" stopColor="#fff1c8" />
      <stop offset="0.55" stopColor="#f7c46a" />
      <stop offset="1" stopColor="#9a4a16" />
    </radialGradient>
    <radialGradient id="ppPoisonScreen" cx="0.5" cy="0.5" r="0.7">
      <stop offset="0" stopColor="#e3f7b0" />
      <stop offset="0.6" stopColor="#8fb04a" />
      <stop offset="1" stopColor="#2f4a14" />
    </radialGradient>
    <pattern id="ppWeave" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M0 3 H6 M3 0 V6" stroke="#8a4a1a" strokeWidth={0.6} opacity={0.18} />
    </pattern>
    <filter id="ppLeather" x="-10%" y="-10%" width="120%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.35 0" result="spots" />
      <feComposite in="spots" in2="SourceGraphic" operator="in" result="grain" />
      <feMerge>
        <feMergeNode in="SourceGraphic" />
        <feMergeNode in="grain" />
      </feMerge>
    </filter>
    <filter id="ppSoft">
      <feGaussianBlur stdDeviation="3" />
    </filter>
  </defs>
);

// A leather piece: translucent dye, dark cut edge, and a row of punched holes along it
const Leather: React.FC<{ readonly d: string; readonly fill: string; readonly holes?: boolean; readonly op?: number }> = ({ d, fill, holes = true, op = 0.86 }) => (
  <g>
    <path d={d} fill={fill} opacity={op} stroke={EDGE} strokeWidth={4} strokeLinejoin="round" />
    {holes && <path d={d} fill="none" stroke="#fff3c4" strokeWidth={2.4} strokeDasharray="1 9" strokeLinecap="round" opacity={0.85} transform="scale(0.94)" style={{ transformBox: "fill-box", transformOrigin: "center" }} />}
  </g>
);

// Cut-out ornament: a circle of holes (the light shines through)
const Rosette: React.FC<{ readonly x: number; readonly y: number; readonly r: number }> = ({ x, y, r }) => (
  <g>
    {new Array(8).fill(true).map((_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return <circle key={i} cx={x + Math.cos(a) * r} cy={y + Math.sin(a) * r} r={r * 0.28} fill="#fff6d0" />;
    })}
    <circle cx={x} cy={y} r={r * 0.35} fill="#fff6d0" />
  </g>
);

// Thin bamboo rod from off-screen to a joint
const Rod: React.FC<{ readonly from: Pt; readonly to: Pt }> = ({ from, to }) => (
  <path d={`M${from[0]} ${from[1]} L${to[0]} ${to[1]}`} stroke="#3a1a08" strokeWidth={5} opacity={0.75} strokeLinecap="round" />
);

// ---------- Puppets ----------
// A deva or asura puppet in profile, facing +x. Origin = feet. Arms pivot at the shoulder.
const Figure: React.FC<{ readonly asura: boolean; readonly arm: number; readonly lean: number; readonly fear: number }> = ({ asura, arm, lean, fear }) => {
  const body = asura ? "#7a1f2a" : "#d98a1e";
  const cloth = asura ? "#2b3a6a" : "#b22a1c";
  const skin = asura ? "#5a2b6a" : "#e7a24a";
  return (
    <g transform={`rotate(${lean} 0 0)`}>
      <Leather d="M-10 0 L-4 -90 L10 -90 L22 0 L12 0 L4 -70 L-2 0Z" fill={skin} holes={false} />
      <Leather d="M-26 -84 Q0 -66 28 -84 L34 -130 L-30 -130Z" fill={cloth} />
      <Leather d="M-24 -130 C-28 -170 -16 -200 0 -206 C18 -200 28 -170 24 -130Z" fill={body} />
      <Rosette x={0} y={-160} r={10} />
      {/* Head in profile */}
      <Leather d="M-14 -206 C-20 -236 -4 -254 14 -248 C26 -244 30 -230 26 -222 L34 -216 L24 -212 C22 -206 10 -202 -14 -206Z" fill={skin} holes={false} />
      <circle cx={16} cy={-232} r={3} fill="#fff6d0" />
      {asura ? (
        <Leather d="M-14 -244 L-24 -276 L-4 -250 M2 -252 L4 -284 L12 -250Z" fill="#efe3c6" holes={false} op={0.95} />
      ) : (
        <Leather d="M-18 -242 L-12 -282 L0 -264 L8 -290 L16 -262 L24 -276 L22 -242Z" fill="#f2c24a" holes={false} op={0.95} />
      )}
      {/* Arm on its joint */}
      <g transform={`rotate(${fear > 0.5 ? -150 : arm} 4 -192)`}>
        <Leather d="M-2 -196 L60 -190 L60 -180 L-2 -184Z" fill={skin} holes={false} />
        <circle cx={62} cy={-185} r={8} fill={skin} stroke={EDGE} strokeWidth={3} />
      </g>
      <circle cx={4} cy={-190} r={4} fill={EDGE} />
    </g>
  );
};

// Shiva: tall, ornate puppet facing the viewer, arms jointed at the shoulders
const ShivaPuppet: React.FC<{ readonly t: number; readonly glow: number }> = ({ t, glow }) => {
  const up = ease(ramp(t, B.palmsUp[0], B.palmsUp[1])) * (1 - ease(ramp(t, 22.9, 23.5)));
  const drink = ease(ramp(t, 21.9, 22.3)) * (1 - ease(ramp(t, 22.8, 23.2)));
  const armA = mix(20, -70, up) + drink * -40;
  const green = window4(t, 22.4, 22.8, 24.0, 24.6);
  const blue = ramp(t, B.blueThroat[0], B.blueThroat[1]);
  const S = "#3f6fd0";
  return (
    <g>
      <circle cx={0} cy={-380} r={210} fill="#fff8d8" opacity={0.25 + glow * 0.4} filter="url(#ppSoft)" />
      {/* Halo of cut rays */}
      <g transform={`translate(0 -400) rotate(${t * 6})`} opacity={0.9}>
        {new Array(18).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * 20})`} d="M-9 -120 L0 -170 L9 -120Z" fill="#f2b632" stroke={EDGE} strokeWidth={2.5} />
        ))}
      </g>
      {/* Legs and tiger-skin wrap */}
      <Leather d="M-60 0 L-40 -200 L40 -200 L60 0 L24 0 L10 -150 L-10 -150 L-24 0Z" fill={S} holes={false} />
      <Leather d="M-70 -170 Q0 -140 70 -170 L60 -250 L-60 -250Z" fill="#d2781e" />
      {[-40, -12, 18, 44].map((x) => (
        <path key={x} d={`M${x} -236 q6 20 -2 44`} stroke={EDGE} strokeWidth={6} strokeLinecap="round" />
      ))}
      {/* Torso */}
      <Leather d="M-64 -250 C-80 -310 -90 -360 -84 -400 Q0 -424 84 -400 C90 -360 80 -310 64 -250Z" fill={S} />
      <Rosette x={0} y={-330} r={14} />
      <Rosette x={-44} y={-300} r={8} />
      <Rosette x={44} y={-300} r={8} />
      {/* Throat: glows green, then settles blue */}
      <circle cx={0} cy={-418} r={30} fill="#9dff6a" opacity={green * (0.6 + Math.sin(t * 14) * 0.3)} filter="url(#ppSoft)" />
      <circle cx={0} cy={-418} r={26} fill="#1f3fb0" opacity={blue} />
      {blue > 0 && <circle cx={0} cy={-418} r={40} fill="#8fc2ff" opacity={blue * 0.4} filter="url(#ppSoft)" />}
      {/* Arms on joints, with rods */}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`rotate(${sd * armA} ${sd * 80} -392)`}>
          <Leather d={`M${sd * 76} -400 L${sd * 180} -330 L${sd * 170} -316 L${sd * 72} -380Z`} fill={S} holes={false} />
          <path d={`M${sd * 176} -324 m-16 0 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0`} fill={S} stroke={EDGE} strokeWidth={3} />
        </g>
      ))}
      {/* Head, crown of matted hair, crescent */}
      <Leather d="M-46 -430 C-54 -500 -30 -536 0 -538 C30 -536 54 -500 46 -430 Q0 -410 -46 -430Z" fill={S} holes={false} />
      <path d="M-30 -486 Q-18 -494 -6 -486 M6 -486 Q18 -494 30 -486" stroke={EDGE} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M-26 -478 L-8 -478 M8 -478 L26 -478" stroke="#fff6d0" strokeWidth={4} strokeLinecap="round" />
      <path d="M0 -512 L0 -496" stroke="#d11f32" strokeWidth={6} strokeLinecap="round" />
      <path d="M-12 -448 Q0 -442 12 -448" stroke={EDGE} strokeWidth={4} fill="none" />
      <Leather d="M-40 -534 C-50 -600 -20 -650 0 -660 C20 -650 50 -600 40 -534Z" fill="#2a1a2a" />
      <Rosette x={0} y={-590} r={12} />
      <path d="M22 -640 A22 22 0 1 0 40 -606 A16 16 0 1 1 22 -640Z" fill="#fff6d0" stroke={EDGE} strokeWidth={3} />
      <circle cx={-48} cy={-448} r={12} fill="none" stroke="#f2b632" strokeWidth={5} />
      <circle cx={48} cy={-448} r={12} fill="none" stroke="#f2b632" strokeWidth={5} />
      <circle cx={0} cy={-392} r={5} fill={EDGE} />
    </g>
  );
};

const ParvatiPuppet: React.FC<{ readonly t: number }> = ({ t }) => {
  const reach = ease(ramp(t, 22.9, 23.5)) * (1 - ease(ramp(t, 25.4, 26.0)));
  const arm = mix(40, 26, reach);
  return (
    <g>
      <Leather d="M-50 0 C-60 -120 -50 -220 -36 -260 L36 -260 C50 -220 60 -120 50 0Z" fill="#c21f3a" />
      <Rosette x={0} y={-120} r={12} />
      <Rosette x={0} y={-190} r={9} />
      <path d="M-50 0 C-60 -120 -50 -220 -36 -260" stroke="#f2b632" strokeWidth={6} fill="none" />
      <Leather d="M-36 -260 C-44 -300 -40 -330 -30 -340 L30 -340 C40 -330 44 -300 36 -260Z" fill="#e8a060" holes={false} />
      {/* Arm reaching toward Shiva's throat (to her left) */}
      <g transform={`rotate(${arm} -30 -320)`}>
        <Leather d="M-28 -326 L-150 -322 L-236 -320 L-236 -308 L-150 -310 L-28 -312Z" fill="#e8a060" holes={false} />
        <path d="M-242 -314 m-13 0 a13 13 0 1 0 26 0 a13 13 0 1 0 -26 0" fill="#e8a060" stroke={EDGE} strokeWidth={3} />
      </g>
      <Leather d="M-30 -340 C-38 -390 -18 -416 6 -412 C24 -408 30 -392 26 -378 L34 -370 L24 -364 C20 -350 6 -340 -30 -340Z" fill="#e8a060" holes={false} />
      <circle cx={10} cy={-384} r={3.5} fill="#fff6d0" />
      <circle cx={-2} cy={-396} r={4} fill="#d11f32" />
      <Leather d="M-34 -400 L-30 -446 L-16 -428 L-4 -460 L8 -428 L22 -444 L24 -402Z" fill="#f2b632" holes={false} op={0.95} />
      <Leather d="M-36 -380 C-60 -370 -64 -330 -52 -300 L-36 -330Z" fill="#1a0f14" holes={false} />
      <circle cx={-30} cy={-320} r={4} fill={EDGE} />
    </g>
  );
};

// ---------- Scenery puppets ----------
const Mountain: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  const sway = churnAngle(t);
  return (
    <g transform={`translate(960 ${mix(1320, 760, rise)}) rotate(${sway * 3})`}>
      <Leather d="M-230 0 L-150 -210 L-120 -250 L-80 -340 L-40 -420 L0 -470 L40 -420 L80 -340 L120 -250 L150 -210 L230 0Z" fill="#7a4a24" />
      {/* Cut-out patterning that slides as the mountain turns */}
      <clipPath id="ppMtn">
        <path d="M-230 0 L-150 -210 L-120 -250 L-80 -340 L-40 -420 L0 -470 L40 -420 L80 -340 L120 -250 L150 -210 L230 0Z" />
      </clipPath>
      <g clipPath="url(#ppMtn)">
        {new Array(24).fill(true).map((_, i) => {
          const row = i % 4;
          const x = (((i * 90 + sway * 160) % 540) + 540) % 540 - 270;
          return <path key={i} d={`M${x} ${-60 - row * 100} l14 -24 l14 24Z`} fill="#fff3c4" opacity={0.8} />;
        })}
      </g>
      {/* Vasuki's coils: a patterned band wrapping the mountain */}
      {[-110, -210, -310].map((y, i) => {
        const hw = mix(200, 90, i / 2);
        const tilt = 22 + sway * 14 * (i % 2 ? -1 : 1);
        const show = ramp(t, B.serpent[0] + i * 0.4, B.serpent[0] + i * 0.4 + 0.5);
        return show > 0 ? (
          <g key={y} opacity={show}>
            <path d={`M${-hw} ${y - tilt / 2} Q0 ${y + 40} ${hw} ${y + tilt / 2}`} stroke={EDGE} strokeWidth={36} fill="none" strokeLinecap="round" />
            <path d={`M${-hw} ${y - tilt / 2} Q0 ${y + 40} ${hw} ${y + tilt / 2}`} stroke="#2e8a4a" strokeWidth={28} fill="none" strokeLinecap="round" opacity={0.9} />
            <path d={`M${-hw} ${y - tilt / 2} Q0 ${y + 40} ${hw} ${y + tilt / 2}`} stroke="#fff3c4" strokeWidth={6} fill="none" strokeDasharray="2 12" strokeDashoffset={sway * 60} strokeLinecap="round" />
          </g>
        ) : null;
      })}
      <circle cx={0} cy={-150} r={6} fill={EDGE} />
    </g>
  );
};

const Serpent: React.FC<{ readonly t: number }> = ({ t }) => {
  const show = ramp(t, B.serpent[0] + 0.6, B.serpent[1]);
  if (show <= 0) return null;
  const pull = churnAngle(t) * 26;
  const slack = ease(ramp(t, B.letGo[0], B.letGo[1])) * 90;
  const l = `M40 ${600 + slack * 0.4} Q400 ${640 + slack - pull} 750 ${560}`;
  const r = `M1170 540 Q1520 ${630 + slack + pull} 1880 ${590 + slack * 0.4}`;
  const band = (d: string) => (
    <g>
      <path d={d} stroke={EDGE} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={d} stroke="#2e8a4a" strokeWidth={26} fill="none" strokeLinecap="round" opacity={0.9} />
      <path d={d} stroke="#fff3c4" strokeWidth={6} fill="none" strokeDasharray="2 12" strokeDashoffset={pull * 3} strokeLinecap="round" />
    </g>
  );
  return (
    <g opacity={show}>
      {band(l)}
      {band(r)}
      <g transform={`translate(1880 ${560 + slack * 0.4}) rotate(${Math.sin(t * 3) * 5})`}>
        <Leather d="M-30 30 C-50 -30 -20 -90 26 -94 C70 -90 92 -30 72 30 Q20 46 -30 30Z" fill="#2e8a4a" />
        <Rosette x={22} y={-30} r={14} />
        <circle cx={10} cy={-60} r={5} fill="#fff6d0" />
        <circle cx={36} cy={-60} r={5} fill="#fff6d0" />
      </g>
    </g>
  );
};

const Teams: React.FC<{ readonly t: number }> = ({ t }) => {
  const fear = ramp(t, B.letGo[0], B.letGo[0] + 0.5);
  const back = ease(ramp(t, B.letGo[0], B.letGo[1] + 0.6)) * 80;
  const side = pullSide(t);
  const on = ramp(t, B.churn[0], B.churn[0] + 0.6) * (1 - fear);
  const figs = (asura: boolean, xs: number[], facing: number) =>
    xs.map((x, i) => {
      const pulling = asura ? side < 0 : side > 0;
      const lean = (pulling ? -14 : 6) * on;
      const bob = noise2D(`pb${asura}${i}`, t * 0.8, 0) * 4;
      return (
        <g key={`${asura}${i}`} transform={`translate(${x - facing * back} ${820 + bob}) scale(${facing * 1.25} 1.25)`}>
          <Figure asura={asura} arm={12 + on * (pulling ? 6 : -4)} lean={lean} fear={fear} />
          <Rod from={[20, 400]} to={[4, -190]} />
        </g>
      );
    });
  return (
    <g>
      {figs(false, [140, 290, 440, 590], 1)}
      {figs(true, [1330, 1480, 1630, 1780], -1)}
    </g>
  );
};

// Stylised waves: rows of scallops cut from leather
const Waves: React.FC<{ readonly t: number }> = ({ t }) => {
  const poison = ramp(t, B.poisonTurn[0], B.poisonTurn[1]) * (1 - ramp(t, B.clear[0], B.clear[1]));
  const col = poison > 0.5 ? "#3a6a1e" : "#1f4f8a";
  return (
    <g>
      {[0, 1, 2].map((r) => {
        const y = 800 + r * 70;
        const off = ((t * (30 + r * 14) * (r % 2 ? 1 : -1)) % 120 + 120) % 120;
        let d = `M-200 ${y + 200} L-200 ${y}`;
        for (let x = -200; x < 2200; x += 120) d += ` q30 -40 60 0 q30 40 60 0`;
        d += ` L2200 ${y + 200}Z`;
        return (
          <g key={r} transform={`translate(${off - 60} 0)`}>
            <Leather d={d} fill={col} holes={false} op={0.8 - r * 0.1} />
          </g>
        );
      })}
    </g>
  );
};

// Poison: a spiral-cut cloud puppet that swells over the screen
const PoisonPuppet: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.poisonRise[0], B.poisonRise[1]));
  const spread = ease(ramp(t, B.poisonSpread[0], B.poisonSpread[1]));
  const g = gathered(t);
  if (rise <= 0 || g >= 1) return null;
  const cx = 960;
  const cy = mix(mix(620, 240, rise), 552, ease(g));
  const s = mix(0.3 + rise * 0.7 + spread * 0.8, 0.05, ease(g));
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s}) rotate(${t * 20})`} opacity={clamp01(poisonAmount(t) * 1.4 + (g > 0 && g < 1 ? 1 : 0))}>
      {new Array(9).fill(true).map((_, i) => {
        const a = (i / 9) * Math.PI * 2;
        return <circle key={i} cx={Math.cos(a) * 190} cy={Math.sin(a) * 130} r={120} fill="#2f6a1e" opacity={0.75} stroke={EDGE} strokeWidth={4} />;
      })}
      <circle r={200} fill="#3f7d24" opacity={0.85} stroke={EDGE} strokeWidth={4} />
      {[60, 110, 160].map((r) => (
        <circle key={r} r={r} fill="none" stroke="#e8ffb0" strokeWidth={6} strokeDasharray="4 16" opacity={0.8} />
      ))}
      <Rosette x={0} y={0} r={30} />
    </g>
  );
};

// ---------- The screen itself ----------
const Screen: React.FC<{ readonly t: number }> = ({ t }) => {
  const flick = 0.93 + noise2D("lamp", t * 3, 0) * 0.05 + (random(`f${Math.floor(t * 12)}`) - 0.5) * 0.03;
  const poison = poisonAmount(t) * (1 - gathered(t));
  return (
    <g>
      <rect width={1920} height={1080} fill="url(#ppScreen)" opacity={flick} />
      <rect width={1920} height={1080} fill="url(#ppPoisonScreen)" opacity={poison * 0.7} />
      <rect width={1920} height={1080} fill="url(#ppWeave)" />
    </g>
  );
};

export const NeelkanthPuppet: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  // Scenes: ocean churning (0–18), Shiva's act (18–30)
  const act2 = ramp(t, 17.6, 18.4);
  const sway = (k: string) => noise2D(k, t * 0.6, 0) * 1.5;
  const shivaIn = ease(ramp(t, B.shivaAppear[0], B.shivaAppear[1]));
  const parvatiIn = ease(ramp(t, B.parvati[0], B.parvati[0] + 0.7));
  const blue = ramp(t, B.blueThroat[0], B.blueThroat[1]);
  const drink = bump(t, 21.9, 22.9);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1a0a04" }}>
      <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <Defs />
        <Screen t={t} />
        <g filter="url(#ppLeather)">
          {act2 < 1 && (
            <g opacity={1 - act2}>
              <Mountain t={t} />
              <Waves t={t} />
              <Serpent t={t} />
              <Teams t={t} />
              <PoisonPuppet t={t} />
            </g>
          )}
          {act2 > 0 && (
            <g opacity={act2}>
              <Waves t={t} />
              <PoisonPuppet t={t} />
              <g transform={`translate(${mix(960, 820, parvatiIn)} ${mix(1400, 1000, shivaIn) - drink * 10}) rotate(${sway("s")})`}>
                <ShivaPuppet t={t} glow={shivaIn * 0.6 + blue * 0.6} />
                <Rod from={[40, 200]} to={[0, -392]} />
              </g>
              {parvatiIn > 0 && (
                <g transform={`translate(${mix(2200, 1070, parvatiIn)} 1000) rotate(${sway("p")})`}>
                  <ParvatiPuppet t={t} />
                  <Rod from={[60, 200]} to={[-30, -320]} />
                </g>
              )}
            </g>
          )}
        </g>
        {/* Lamp vignette: the screen is brightest in the middle */}
        <rect width={1920} height={1080} fill="url(#ppVig)" />
        <radialGradient id="ppVig" cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#1a0a04" stopOpacity="0.7" />
        </radialGradient>
      </svg>
      <LightLeak at={17.6} dur={1.6} seed={5} hueShift={10} opacity={0.5} />
      <LightLeak at={24.1} dur={2.0} seed={6} hueShift={200} opacity={0.4} />
      <TitleCard t={t} s={TYPE} top={60} />
      <ClosingLine t={t} s={TYPE} top={50} />
      <FadeInOut t={t} color="#1a0a04" />
      <NeelkanthSfx />
    </AbsoluteFill>
  );
};
