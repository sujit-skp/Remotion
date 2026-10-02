import React from "react";
import { loadFont } from "@remotion/google-fonts/Baloo2";
import { noise2D } from "@remotion/noise";
import { getLength, getPointAtLength } from "@remotion/paths";
import { AbsoluteFill, random, useCurrentFrame } from "remotion";
import { Pt, bump, ease, mix, qbez, ramp, window4 } from "../../GaneshRace/theme";
import { B, ClosingLine, FPS, FadeInOut, LightLeak, NeelkanthSfx, TitleCard, TypeStyle, churnAngle, gathered, poisonAmount, pullSide } from "../shared";
import { Expr, INK, MythFigure } from "./MythFigure";

const FONT = loadFont("normal", { weights: ["800"], subsets: ["devanagari", "latin"] }).fontFamily;
const TYPE: TypeStyle = { font: FONT, color: "#ffffff", shadow: `0 6px 0 ${INK}, 0 0 30px rgba(0,0,0,0.35)`, titleSize: 160, lineSize: 62, weight: 800 };

const DEVA = { skin: "#ffd08a", bottomColor: "#fff4dc", top: "sash" as const, topColor: "#ff5a5f", headwear: "crown" as const };
const ASURA = { skin: "#b0457a", bottomColor: "#3a2f6b", top: "sash" as const, topColor: "#ffb020", headwear: "horns" as const };

// ---------- Camera ----------
interface Cam {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}
const KEYS: [number, Cam][] = [
  [0, { x: 960, y: 600, z: 1.15 }],
  [3.8, { x: 960, y: 560, z: 1.05 }],
  [5.8, { x: 960, y: 540, z: 1.0 }],
  [9.0, { x: 960, y: 540, z: 1.0 }],
  [12.0, { x: 960, y: 480, z: 1.04 }],
  [14.0, { x: 960, y: 500, z: 1.0 }],
  [14.7, { x: 420, y: 640, z: 1.6 }],
  [15.9, { x: 430, y: 650, z: 1.65 }],
  [16.6, { x: 1500, y: 640, z: 1.6 }],
  [17.7, { x: 1490, y: 650, z: 1.65 }],
];
const camAt = (t: number): Cam => {
  for (let i = 0; i < KEYS.length - 1; i++) {
    const [ta, a] = KEYS[i];
    const [tb, b] = KEYS[i + 1];
    if (t <= tb) {
      const u = ease(ramp(t, ta, tb));
      return { x: mix(a.x, b.x, u), y: mix(a.y, b.y, u), z: mix(a.z, b.z, u) };
    }
  }
  return KEYS[KEYS.length - 1][1];
};

// ---------- Doodle scenery ----------
const Doodle: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly fill: string }> = ({ x, y, s, fill }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M-120 30 C-140 -10 -100 -40 -70 -26 C-60 -70 10 -80 30 -40 C60 -70 120 -50 110 -10 C150 0 140 40 110 40 L-100 40 C-130 40 -140 36 -120 30Z"
    fill={fill}
    stroke={INK}
    strokeWidth={6}
    strokeLinejoin="round"
  />
);

const Sky: React.FC<{ readonly t: number }> = ({ t }) => {
  const poison = poisonAmount(t);
  return (
    <g>
      <rect width={1920} height={1080} fill="url(#skStorm)" />
      <rect width={1920} height={1080} fill="url(#skPoison)" opacity={poison} />
      {[
        [300, 170, 1.0],
        [980, 120, 1.2],
        [1600, 200, 0.9],
        [640, 300, 0.7],
        [1320, 330, 0.75],
      ].map(([x, y, s], i) => (
        <Doodle key={i} x={((x + t * (8 + i * 3)) % 2200) - 140} y={y} s={s} fill={poison > 0.5 ? "#5c7f4a" : "#6b5aa8"} />
      ))}
    </g>
  );
};

const Sea: React.FC<{ readonly t: number }> = ({ t }) => {
  const poison = ramp(t, B.poisonTurn[0], B.poisonTurn[1]);
  const churn = ramp(t, B.churn[0], B.churn[0] + 1.5) * (1 - ramp(t, B.letGo[0], B.letGo[1] + 1.5));
  return (
    <g>
      <rect x={-600} y={690} width={3200} height={800} fill={poison > 0.5 ? "#3f8f3a" : "#1fb5c9"} stroke={INK} strokeWidth={6} />
      {new Array(6).fill(true).map((_, r) => {
        const y = 730 + r * 55;
        const off = ((t * (40 + r * 10) * (r % 2 ? 1 : -1)) % 140 + 140) % 140;
        let d = "";
        for (let x = -700 + off; x < 2600; x += 140) d += `M${x} ${y} q35 -18 70 0 `;
        return <path key={r} d={d} stroke={poison > 0.5 ? "#b8f07a" : "#bff3fb"} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />;
      })}
      <ellipse cx={960} cy={800} rx={240} ry={36} fill="#ffe066" opacity={(1 - poison) * (0.5 + Math.sin(t * 2) * 0.15)} />
      {churn > 0.01 &&
        [0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx={960}
            cy={760}
            rx={190 + i * 130}
            ry={30 + i * 18}
            fill="none"
            stroke="#ffffff"
            strokeWidth={6}
            strokeDasharray="70 50"
            strokeDashoffset={-t * (240 - i * 30)}
            opacity={churn * 0.7}
            strokeLinecap="round"
          />
        ))}
    </g>
  );
};

const MOUNTAIN = "M760 760 L820 560 L860 470 L900 360 L935 270 L960 230 L990 270 L1024 350 L1062 460 L1100 560 L1160 760Z";

const Mountain: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.mountainUp[0], B.mountainUp[1]));
  const turn = churnAngle(t);
  const shift = turn * 130;
  const coil = ease(ramp(t, B.serpent[0], B.serpent[1]));
  return (
    <g clipPath="url(#skAbove)">
      <g transform={`translate(0 ${(1 - rise) * 640})`}>
        <path d={MOUNTAIN} fill="#e0873c" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <g clipPath="url(#skMtn)">
          <path d="M960 230 L1160 760 L960 760Z" fill="#c46a26" />
          {new Array(9).fill(true).map((_, i) => {
            const x = (((i * 90 + shift) % 520) + 520) % 520 + 700;
            const y = 330 + (i % 4) * 100;
            return <path key={i} d={`M${x} ${y} l-16 30 l32 0Z`} fill="#3fae4a" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
          })}
        </g>
        {[360, 470, 580].map((y, i) => {
          const hw = mix(70, 190, (y - 230) / 530) + 16;
          const tilt = 24 + turn * 18 * (i % 2 ? -1 : 1);
          const d = `M${960 - hw} ${y - tilt / 2} Q960 ${y + 40} ${960 + hw} ${y + tilt / 2}`;
          const show = ramp(coil, i / 3, (i + 1) / 3);
          return show > 0 ? (
            <g key={y} opacity={show}>
              <path d={d} stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" />
              <path d={d} stroke="#39c26b" strokeWidth={30} fill="none" strokeLinecap="round" />
              <path d={d} stroke="#ffe066" strokeWidth={8} fill="none" strokeDasharray="4 22" strokeDashoffset={shift * 2} strokeLinecap="round" />
            </g>
          ) : null;
        })}
      </g>
    </g>
  );
};

const rope = (t: number) => {
  const pull = churnAngle(t) * 28;
  const slack = ease(ramp(t, B.letGo[0], B.letGo[1])) * 110;
  return {
    left: [
      [-80, 640 + slack * 0.3],
      [420, 650 + slack - pull],
      [800, 570],
    ] as [Pt, Pt, Pt],
    right: [
      [1120, 540],
      [1500, 650 + slack + pull],
      [2000, 630 + slack * 0.3],
    ] as [Pt, Pt, Pt],
  };
};

const Serpent: React.FC<{ readonly t: number }> = ({ t }) => {
  const show = ramp(t, B.serpent[0] + 0.5, B.serpent[1]);
  if (show <= 0) return null;
  const { left, right } = rope(t);
  const d = (c: [Pt, Pt, Pt]) => `M${c[0][0]} ${c[0][1]} Q${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]}`;
  const shift = churnAngle(t) * 260;
  const fear = ramp(t, B.letGo[0], B.letGo[1]);
  return (
    <g opacity={show}>
      {[d(left), d(right)].map((p) => (
        <g key={p}>
          <path d={p} stroke={INK} strokeWidth={38} fill="none" strokeLinecap="round" />
          <path d={p} stroke="#39c26b" strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d={p} stroke="#ffe066" strokeWidth={7} fill="none" strokeDasharray="4 22" strokeDashoffset={shift} strokeLinecap="round" />
        </g>
      ))}
      <g transform={`translate(1830 ${600 + fear * 30}) rotate(${-8 + Math.sin(t * 3) * 5})`}>
        <ellipse cx={0} cy={0} rx={62} ry={44} fill="#39c26b" stroke={INK} strokeWidth={7} />
        <circle cx={-22} cy={-10} r={9} fill="#fff" stroke={INK} strokeWidth={4} />
        <circle cx={-22} cy={-10} r={4} fill={INK} />
        <path d="M-60 12 L-86 10 M-86 10 L-96 0 M-86 10 L-96 20" stroke="#ff3b5c" strokeWidth={5} strokeLinecap="round" />
        <path d="M-50 20 Q-20 30 10 22" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
};

const Shore: React.FC<{ readonly side: number }> = ({ side }) => (
  <g transform={side < 0 ? "" : "translate(1920 0) scale(-1 1)"}>
    <path d="M-600 880 L-100 860 L300 874 L620 866 L700 900 L760 1500 L-600 1500Z" fill={side < 0 ? "#8e5bd8" : "#e05a8a"} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M-100 872 L300 886 L620 878" stroke="#ffffff" strokeWidth={6} opacity={0.4} fill="none" />
  </g>
);

const Teams: React.FC<{ readonly t: number }> = ({ t }) => {
  const { left, right } = rope(t);
  const fear = ramp(t, B.letGo[0], B.letGo[0] + 0.5);
  const back = ease(ramp(t, B.letGo[0], B.letGo[1] + 0.6)) * 80;
  const side = pullSide(t);
  const on = ramp(t, B.churn[0], B.churn[0] + 0.6) * (1 - fear);
  const S = 1.25;
  const expr = (i: number): Expr => (fear > 0.5 ? (i % 2 ? "shock" : "worried") : t > B.poisonRise[0] ? "shock" : on > 0.5 ? "determined" : "neutral");
  const team = (asura: boolean, curve: [Pt, Pt, Pt], us: number[], facing: 1 | -1) =>
    us.map((u, i) => {
      const [rx, ry] = qbez(...curve, u);
      const pulling = asura ? side < 0 : side > 0;
      const lean = (pulling ? 14 : -4) * on + fear * 10;
      const fx = rx - facing * (70 + back) + noise2D(`sk${asura}${i}`, t * 0.3, 0) * 3;
      const fy = 875;
      // Hands on the serpent in local coordinates, or thrown up in fright
      const hand: Pt = fear > 0.5 ? [30, -330 + Math.sin(t * 20 + i) * 6] : [(70 + back * 0.2) / S, (ry - fy) / S];
      const hand2: Pt = fear > 0.5 ? [-10, -335] : [hand[0] - 26, hand[1] + 6];
      const look = asura ? ASURA : DEVA;
      return (
        <MythFigure
          key={`${asura}${i}`}
          x={fx}
          y={fy}
          scale={S}
          facing={facing}
          skin={look.skin}
          head={look.skin}
          bottomColor={look.bottomColor}
          top={look.top}
          topColor={look.topColor}
          headwear={look.headwear}
          handR={hand}
          handL={hand2}
          lean={lean}
          stance={1.2}
          expr={expr(i)}
          blinkOffset={i * 23 + (asura ? 11 : 0)}
          necklace={asura ? "#ffb020" : "#f2c24a"}
        />
      );
    });
  return (
    <g>
      <Shore side={-1} />
      <Shore side={1} />
      {team(false, left, [0.32, 0.52, 0.72], 1)}
      {team(true, right, [0.28, 0.48, 0.68], -1)}
    </g>
  );
};

// Poison: a bumpy doodle cloud with swirls, rising then filling the sky
const Poison: React.FC<{ readonly t: number }> = ({ t }) => {
  const rise = ease(ramp(t, B.poisonRise[0], B.poisonRise[1]));
  const spread = ease(ramp(t, B.poisonSpread[0], B.poisonSpread[1]));
  const amount = poisonAmount(t);
  if (rise <= 0 || amount <= 0.01) return null;
  return (
    <g opacity={Math.min(1, amount * 1.4)}>
      {new Array(14).fill(true).map((_, i) => {
        const u = i / 13;
        if (u > rise) return null;
        const col: Pt = [960 + Math.sin(i * 1.7 + t) * 50 * u, 700 - u * 520];
        const spot: Pt = [80 + (i % 7) * 290 + (i > 6 ? 140 : 0), 120 + (i > 6 ? 170 : 0) + Math.sin(t + i) * 12];
        const x = mix(col[0], spot[0], spread);
        const y = mix(col[1], spot[1], spread);
        const s = 0.6 + spread * 0.9 + u * 0.2;
        return (
          <g key={i}>
            <Doodle x={x} y={y} s={s} fill={i % 2 ? "#7ed957" : "#5cc23f"} />
            <path transform={`translate(${x} ${y}) scale(${s})`} d="M-40 0 C-40 -24 -10 -24 -10 0 C-10 14 -26 14 -26 2" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
    </g>
  );
};

// ---------- Act 1: the ocean (0–18.5 s) ----------
const OceanAct: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = camAt(t);
  const quake = ramp(t, 4.3, 4.5) * (1 - ramp(t, 5.4, 5.9));
  const sx = Math.sin(t * 57) * 9 * quake;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <Sky t={t} />
      <g transform={`translate(${960 + sx} 540) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`}>
        <Sea t={t} />
        <Mountain t={t} />
        <Serpent t={t} />
        <Teams t={t} />
        <Poison t={t} />
      </g>
    </svg>
  );
};

// ---------- Act 2: Shiva drinks the poison (18–30 s) ----------
const STREAM = "M-120 200 C300 60 460 360 560 560 C620 700 720 720 800 700";
const STREAM_LEN = getLength(STREAM);

const ShivaAct: React.FC<{ readonly t: number }> = ({ t }) => {
  const clear = ease(ramp(t, B.clear[0], B.clear[1]));
  const shivaIn = ease(ramp(t, B.shivaAppear[0], B.shivaAppear[1]));
  const parvatiIn = ease(ramp(t, B.parvati[0], B.parvati[0] + 0.7));
  const cup = ease(ramp(t, 19.8, 20.4));
  const toMouth = ease(ramp(t, 21.9, 22.3)) * (1 - ease(ramp(t, 22.8, 23.2)));
  const bless = ease(ramp(t, 25.6, 26.2));
  const green = window4(t, 22.4, 22.8, 24.0, 24.6);
  const blue = ramp(t, B.blueThroat[0], B.blueThroat[1]);
  const pool = gathered(t) * (1 - ramp(t, 22.1, 22.7));
  const drink = bump(t, 21.9, 22.9);
  const zoom = mix(1, 1.08, ease(ramp(t, 19, 24))) * mix(1, 0.94, ease(ramp(t, 26.5, 30)));
  // Hands: down → cupped at the chest → at the mouth → one blesses
  const cupL: Pt = [-24, -150];
  const cupR: Pt = [24, -150];
  const mouthL: Pt = [-14, -214];
  const mouthR: Pt = [14, -214];
  let hL: Pt = [mix(-62, cupL[0], cup), mix(-110, cupL[1], cup)];
  let hR: Pt = [mix(62, cupR[0], cup), mix(-110, cupR[1], cup)];
  hL = [mix(hL[0], mouthL[0], toMouth), mix(hL[1], mouthL[1], toMouth)];
  hR = [mix(hR[0], mouthR[0], toMouth), mix(hR[1], mouthR[1], toMouth)];
  const after = ease(ramp(t, 22.9, 23.4));
  hL = [mix(hL[0], -62, after), mix(hL[1], -110, after)];
  hR = [mix(hR[0], 62, after), mix(hR[1], -110, after)];
  hR = [mix(hR[0], 96, bless), mix(hR[1], -300, bless)];
  const shivaExpr: Expr = t < 20.4 ? "determined" : t < 21.9 ? "determined" : t < 22.9 ? "gulp" : t < 24.2 ? "worried" : t < 26 ? "closed" : "blissful";
  const parvatiExpr: Expr = t < 24.1 ? "worried" : "happy";
  const S = 1.9;
  const shivaX = 820;
  const shivaY = mix(1500, 1010, shivaIn) - drink * 8;
  // Shiva's throat in screen space, then in Parvati's local coordinates (she faces left)
  const P = 1.75;
  const parvatiX = mix(2300, 1110, parvatiIn);
  const throat: Pt = [shivaX, shivaY - 192 * S];
  const reach = ease(ramp(t, 22.9, 23.5)) * (1 - ease(ramp(t, 25.4, 26.0)));
  const touch: Pt = [(parvatiX - throat[0]) / P - 6, (throat[1] - 1010) / P];
  const pHand: Pt = [mix(58, touch[0], reach), mix(-110, touch[1], reach)];
  const head = ease(ramp(t, B.gather[0], B.gather[0] + 0.9));
  const tail = ease(ramp(t, B.gather[0] + 1.0, B.gather[1] + 0.2));
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <Defs />
      <rect width={1920} height={1080} fill="url(#skPoison)" />
      <rect width={1920} height={1080} fill="url(#skDawn)" opacity={clear} />
      <g transform={`translate(820 520) rotate(${t * 5})`} opacity={clear * 0.8}>
        {new Array(14).fill(true).map((_, i) => (
          <path key={i} transform={`rotate(${i * (360 / 14)})`} d="M-40 -160 L0 -1200 L40 -160Z" fill="#fff6c2" opacity={0.45} />
        ))}
      </g>
      {/* Poison clouds swirling above, sucked into the stream */}
      {new Array(9).fill(true).map((_, i) => {
        const a = (i / 9) * Math.PI * 2 + t * 0.35;
        const g = gathered(t);
        const x = 820 + Math.cos(a) * 760 * (1 - g * 0.7);
        const y = 330 + Math.sin(a) * 200 * (1 - g * 0.7);
        return g < 1 ? <Doodle key={i} x={x} y={y} s={1.1 * (1 - g * 0.8)} fill={i % 2 ? "#7ed957" : "#5cc23f"} /> : null;
      })}
      {clear > 0 &&
        [
          [280, 200, 1.0],
          [1560, 170, 1.1],
          [1300, 360, 0.7],
        ].map(([x, y, s], i) => <Doodle key={`c${i}`} x={x + t * 6} y={y} s={s * clear} fill="#ffffff" />)}
      <g transform={`translate(960 700) scale(${zoom}) translate(-960 -700)`}>
        {/* Rock under Shiva, and the calm (or poisoned) sea */}
        <rect x={-100} y={880} width={2120} height={300} fill={clear > 0.5 ? "#1fb5c9" : "#3f8f3a"} stroke={INK} strokeWidth={6} />
        <path d="M520 1080 C560 930 1100 930 1160 1080Z" fill="#e0873c" stroke={INK} strokeWidth={7} />
        <MythFigure
          x={shivaX}
          y={shivaY}
          scale={S}
          skin="#5aa2ff"
          head="#5aa2ff"
          bottom="tiger"
          bottomColor="#ff9a2e"
          top="sash"
          topColor="#ffffff"
          headwear="jata"
          expr={shivaExpr}
          handL={hL}
          handR={hR}
          throat={blue > 0 ? "#1f3fb0" : "#9dff6a"}
          throatAmount={Math.max(green * (0.7 + Math.sin(t * 14) * 0.3), blue)}
          necklace="#8a4a24"
          look={t < 20.4 ? -0.8 : 0}
        >
          {/* Trishul held at his side */}
          <path d="M-86 0 L-86 -360" stroke={INK} strokeWidth={9} />
          <path d="M-86 0 L-86 -360" stroke="#c08a52" strokeWidth={4} />
          <path d="M-110 -380 Q-110 -350 -86 -350 Q-62 -350 -62 -380 M-86 -350 L-86 -396" stroke={INK} strokeWidth={9} fill="none" />
          <path d="M-110 -380 Q-110 -350 -86 -350 Q-62 -350 -62 -380 M-86 -350 L-86 -396" stroke="#e6ebf2" strokeWidth={4} fill="none" />
          {/* Poison pooled in the cupped hands */}
          {pool > 0.02 && toMouth < 0.5 && <ellipse cx={0} cy={-156} rx={30 * Math.min(1, pool * 1.3)} ry={10} fill="#7ed957" stroke={INK} strokeWidth={4} />}
          {blue > 0 && <circle cx={0} cy={-192} r={26} fill="#8fc2ff" opacity={blue * 0.4} />}
        </MythFigure>
        {parvatiIn > 0 && (
          <MythFigure
            x={parvatiX}
            y={1010}
            scale={P}
            facing={-1}
            skin="#ffc7a0"
            head="#ffc7a0"
            bottom="saree"
            bottomColor="#ff3d6e"
            top="blouse"
            topColor="#ff3d6e"
            headwear="bunCrown"
            expr={parvatiExpr}
            handR={pHand}
            handL={[-58, -110]}
            necklace="#f2c24a"
            blinkOffset={40}
          />
        )}
        {/* The poison stream into his hands */}
        {head > 0 && tail < 1 && (
          <g>
            {[
              [70, INK],
              [52, "#5cc23f"],
              [18, "#b8f07a"],
            ].map(([w, c]) => (
              <path
                key={String(c)}
                d={STREAM}
                stroke={String(c)}
                strokeWidth={Number(w)}
                fill="none"
                strokeLinecap="round"
                strokeDasharray={`${(head - tail) * STREAM_LEN} ${STREAM_LEN}`}
                strokeDashoffset={-tail * STREAM_LEN}
              />
            ))}
            {new Array(14).fill(true).map((_, i) => {
              const u = tail + ((i / 14 + t * 0.9) % 1) * (head - tail);
              const p = getPointAtLength(STREAM, u * STREAM_LEN);
              if (!p) return null;
              return <circle key={i} cx={p.x + (random(`sp${i}`) - 0.5) * 40} cy={p.y} r={7} fill="#e8ffc0" stroke={INK} strokeWidth={3} />;
            })}
          </g>
        )}
      </g>
    </svg>
  );
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="skStorm" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#3a2a8a" />
      <stop offset="0.6" stopColor="#7a4bd0" />
      <stop offset="1" stopColor="#d97ac9" />
    </linearGradient>
    <linearGradient id="skPoison" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#1f4a2a" />
      <stop offset="0.6" stopColor="#3f8a3a" />
      <stop offset="1" stopColor="#9fd15a" />
    </linearGradient>
    <linearGradient id="skDawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#ff9a5a" />
      <stop offset="0.55" stopColor="#ffc15a" />
      <stop offset="1" stopColor="#fff0a8" />
    </linearGradient>
    <clipPath id="skAbove">
      <rect x={-600} y={-1200} width={3200} height={1900} />
    </clipPath>
    <clipPath id="skMtn">
      <path d={MOUNTAIN} />
    </clipPath>
  </defs>
);

export const NeelkanthStick: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cut = ramp(t, 18.0, 18.35);
  return (
    <AbsoluteFill style={{ backgroundColor: "#1b1a2e" }}>
      {cut < 1 && <OceanAct t={t} />}
      {cut > 0 && (
        <AbsoluteFill style={{ opacity: cut }}>
          <ShivaAct t={t} />
        </AbsoluteFill>
      )}
      <LightLeak at={17.7} dur={1.4} seed={11} hueShift={260} opacity={0.5} />
      <LightLeak at={24.1} dur={2.0} seed={12} hueShift={20} opacity={0.6} />
      <TitleCard t={t} s={TYPE} top={50} />
      <ClosingLine t={t} s={TYPE} top={50} />
      <FadeInOut t={t} />
      <NeelkanthSfx />
    </AbsoluteFill>
  );
};
