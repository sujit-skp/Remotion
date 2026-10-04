import React from "react";
import { loadFont } from "@remotion/google-fonts/YatraOne";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Pt, ease, mix, ramp } from "../../GaneshRace/theme";
import { B, ClosingLine, FPS, FadeInOut, LightLeak, NeelkanthSfx, TitleCard, TypeStyle, poisonAmount } from "../shared";
import { CloseupDefs, CloseupSky, ParvatiBust, PoisonStream, ShivaBust } from "./closeup";
import { CartoonDefs, Lightning, Mandara, Ocean, PoisonCloud, ShivaArrival, Storm, Teams, Vasuki, flashAt } from "./world";

const TITLE_FONT = loadFont("normal", { weights: ["400"], subsets: ["devanagari", "latin"] }).fontFamily;
const TYPE: TypeStyle = {
  font: TITLE_FONT,
  color: "#fff3d6",
  shadow: "0 6px 0 #5a2d0c, 0 0 40px rgba(255,190,90,0.6)",
  titleSize: 170,
  lineSize: 64,
};

interface Cam {
  readonly x: number;
  readonly y: number;
  readonly z: number;
}
const KEYS: [number, Cam][] = [
  [0, { x: 960, y: 600, z: 1.12 }],
  [3.8, { x: 960, y: 560, z: 1.04 }],
  [5.6, { x: 960, y: 530, z: 1.0 }],
  [8.8, { x: 960, y: 560, z: 1.0 }],
  [11.0, { x: 960, y: 470, z: 1.04 }],
  [13.8, { x: 960, y: 430, z: 1.0 }],
  [14.6, { x: 430, y: 640, z: 1.55 }],
  [15.9, { x: 440, y: 650, z: 1.6 }],
  [16.6, { x: 1490, y: 640, z: 1.55 }],
  [17.6, { x: 1480, y: 650, z: 1.6 }],
  [18.5, { x: 960, y: 420, z: 1.05 }],
  [19.8, { x: 960, y: 260, z: 1.45 }],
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
const Layer: React.FC<{ readonly cam: Cam; readonly p: number; readonly shake: Pt; readonly children: React.ReactNode }> = ({ cam, p, shake, children }) => {
  const z = 1 + (cam.z - 1) * p;
  const cx = 960 + (cam.x - 960) * p;
  const cy = 540 + (cam.y - 540) * p;
  return <g transform={`translate(${960 + shake[0]} ${540 + shake[1]}) scale(${z}) translate(${-cx} ${-cy})`}>{children}</g>;
};

// Wide shot of the ocean: churning, poison, fear, Shiva's arrival (0–19.8 s)
const OceanWorld: React.FC<{ readonly t: number }> = ({ t }) => {
  const cam = camAt(t);
  const quake = Math.max(ramp(t, 4.3, 4.5) * (1 - ramp(t, 5.4, 5.9)), flashAt(t) * 0.6);
  const shake: Pt = [Math.sin(t * 57) * 9 * quake, Math.cos(t * 43) * 6 * quake];
  const flash = flashAt(t);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <CartoonDefs />
      <rect width={1920} height={1080} fill="url(#nkSky)" />
      <rect width={1920} height={1080} fill="url(#nkPoisonSky)" opacity={poisonAmount(t) * 0.9} />
      <rect width={1920} height={1080} fill={t > 11 ? "#c8ff9a" : "#e8efff"} opacity={flash * 0.35} />
      <Layer cam={cam} p={0.3} shake={shake}>
        <Storm t={t} />
        <Lightning t={t} />
      </Layer>
      <Layer cam={cam} p={1} shake={shake}>
        <Ocean t={t} />
        <Mandara t={t} />
        <Vasuki t={t} />
        <Teams t={t} />
        <PoisonCloud t={t} />
        <ShivaArrival t={t} />
      </Layer>
    </svg>
  );
};

// Close-up of Shiva drinking the poison (19.8–30 s)
const Closeup: React.FC<{ readonly t: number }> = ({ t }) => {
  const push = mix(1.0, 1.06, ease(ramp(t, 19.8, 24))) * mix(1, 0.92, ease(ramp(t, 26.4, 30)));
  const parvatiX = mix(2300, 1290, ease(ramp(t, B.parvati[0], B.parvati[0] + 0.7)));
  const S = 0.85;
  const P = 0.75;
  // Shiva's throat in screen space, converted into Parvati's local coordinates
  const throat: Pt = [820, 1080 - 384 * S];
  const reach: Pt = [(throat[0] - parvatiX) / P + 70, (throat[1] - 1080) / P];
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
      <CloseupDefs />
      <CloseupSky t={t} />
      <g transform={`translate(960 700) scale(${push}) translate(-960 -700)`}>
        <g transform={`translate(820 1080) scale(${S})`}>
          <ShivaBust t={t} />
        </g>
        {parvatiX < 2250 && (
          <g transform={`translate(${parvatiX} 1100) scale(${P})`}>
            <ParvatiBust t={t} reach={reach} />
          </g>
        )}
        <PoisonStream t={t} />
      </g>
    </svg>
  );
};

export const NeelkanthCartoon: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cut = ramp(t, 19.55, 19.85);
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      {cut < 1 && <OceanWorld t={t} />}
      {cut > 0 && (
        <AbsoluteFill style={{ opacity: cut }}>
          <Closeup t={t} />
        </AbsoluteFill>
      )}
      <LightLeak at={9.0} dur={1.6} seed={3} hueShift={100} opacity={0.6} />
      <LightLeak at={18.9} dur={1.6} seed={7} hueShift={210} opacity={0.5} />
      <LightLeak at={24.1} dur={2.0} seed={2} hueShift={0} opacity={0.8} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.55) 100%)", pointerEvents: "none" }} />
      <TitleCard t={t} s={TYPE} top={60} />
      <ClosingLine t={t} s={TYPE} top={60} />
      <FadeInOut t={t} />
      <NeelkanthSfx />
    </AbsoluteFill>
  );
};
