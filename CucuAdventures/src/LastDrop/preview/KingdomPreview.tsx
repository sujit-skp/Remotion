import React from "react";
import { useCurrentFrame } from "remotion";
import { CLIMB, CLIMB_Y, DROP, GATE, JOURNEY_S, JOURNEY_Y, Journey, LAGOON, LAST_DROP, LOST, LOST_S, Lagoon, LostLand, Mountain, SPOT, SUMMIT, SkyScreen, Summit, Tunnel } from "../kingdom";
import { FONT, ol } from "../theme";

// Art check for the Kingdom kit: one page per second (frame 0, 30, 60 …).
// Stand-ins (a kid ~380 tall at scale 1, a floating drop) mark where actors go and how big they are.

const Kid: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c?: string }> = ({ x, y, s, c = "#ff8a1f" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={0.9}>
    <ellipse cx={0} cy={4} rx={60} ry={12} fill="#2a2a5a" opacity={0.18} />
    <rect x={-40} y={-200} width={80} height={200} rx={36} fill={c} {...ol(c)} />
    <circle cx={0} cy={-280} r={90} fill="#e9ad84" {...ol("#e9ad84")} />
    <circle cx={-26} cy={-286} r={9} fill="#3a2232" />
    <circle cx={26} cy={-286} r={9} fill="#3a2232" />
  </g>
);
const Drop: React.FC<{ readonly x: number; readonly y: number; readonly s: number; readonly c?: string; readonly glow?: boolean }> = ({ x, y, s, c = "#3fb4ff", glow }) => (
  <g transform={`translate(${x} ${y}) scale(${s * 4})`}>
    {glow && <circle cy={8} r={34} fill="#e6f8ff" opacity={0.6} />}
    <path d={DROP} fill={c} {...ol(c, 0.8)} />
    <circle cx={-6} cy={6} r={3} fill="#3a2232" />
    <circle cx={6} cy={6} r={3} fill="#3a2232" />
  </g>
);

const Label: React.FC<{ readonly text: string }> = ({ text }) => (
  <g>
    <rect x={30} y={1000} width={text.length * 22 + 50} height={60} rx={30} fill="#ffffff" opacity={0.92} />
    <text x={55} y={1042} fontFamily={FONT} fontWeight={800} fontSize={36} fill="#5a2fc0">
      {text}
    </text>
  </g>
);

// A sample vignette for the SkyScreen (local coords 0..820 × 0..440): a tap running into a sink
const Vignette: React.FC<{ readonly t: number }> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={820} height={440} fill="#bdeeff" />
    <rect x={0} y={300} width={820} height={140} fill="#ffe9c4" />
    <rect x={250} y={250} width={320} height={80} rx={20} fill="#ffffff" {...ol("#ffffff")} />
    <rect x={390} y={150} width={30} height={70} fill="#c6d3e3" {...ol("#c6d3e3")} />
    <path d="M390 150 L470 150 L470 180 L420 180Z" fill="#c6d3e3" {...ol("#c6d3e3")} />
    <path d="M455 180 L465 180 L468 262 L452 262Z" fill="#38b6ff" />
    <path d="M460 180 L460 262" stroke="#ffffff" strokeWidth={3} strokeDasharray="12 10" strokeDashoffset={-t * 120} />
    <text x={410} y={80} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={54} fill="#ff6fb1" stroke="#a02f6f" strokeWidth={6} paintOrder="stroke">
      SHHHHH!
    </text>
  </g>
);

export const KINGDOM_PAGES = 15;
export const KingdomPreview: React.FC = () => {
  const frame = useCurrentFrame();
  const page = Math.floor(frame / 30);
  const t = 3 + frame / 30;
  const pad = LAGOON;
  switch (page) {
    case 0:
      return (
        <Tunnel t={t} speed={1} overlay={<Label text="Tunnel — speed 1, spin 1 (kids in children, screen centre)" />}>
          <g transform="rotate(20 860 520)">
            <Kid x={860} y={640} s={0.7} c="#a05cff" />
          </g>
          <g transform="rotate(-30 1100 560)">
            <Kid x={1100} y={680} s={0.7} />
          </g>
        </Tunnel>
      );
    case 1:
      return (
        <Lagoon t={t} overlay={<Label text="Lagoon — PADS[0] with Emma/Max/Wally spots, SkyScreen closed" />}>
          <Kid x={pad.emma[0]} y={pad.emma[1]} s={0.9} c="#a05cff" />
          <Kid x={pad.max[0]} y={pad.max[1]} s={0.9} />
          <Drop x={pad.wally[0]} y={pad.wally[1] - 100} s={1.6} />
        </Lagoon>
      );
    case 2:
      return (
        <Lagoon
          t={t}
          behind={
            <SkyScreen t={t} open={1}>
              <Vignette t={t} />
            </SkyScreen>
          }
          overlay={<Label text="Lagoon — SkyScreen open with a sample vignette" />}
        >
          <Kid x={pad.emma[0]} y={pad.emma[1]} s={0.9} c="#a05cff" />
          <Kid x={pad.max[0]} y={pad.max[1]} s={0.9} />
        </Lagoon>
      );
    case 3:
      return (
        <Lagoon t={t} cam={{ x: 1100, y: 560, z: 0.7 }} behind={<SkyScreen t={t} open={0.55} />} overlay={<Label text="Lagoon — wide (z 0.7), SkyScreen popping in (open 0.55)" />}>
          <Kid x={pad.emma[0]} y={pad.emma[1]} s={0.9} c="#a05cff" />
          <Kid x={pad.max[0]} y={pad.max[1]} s={0.9} />
        </Lagoon>
      );
    case 4:
    case 5:
    case 6: {
      const cx = [900, 2500, 3900][page - 4];
      const xs = [cx - 260, cx - 120, cx + 60];
      return (
        <Journey t={t} cam={{ x: cx, y: 560, z: 1 }} overlay={<Label text={`Journey — cam x ${cx} (${["river + stones", "ice mountain", "drop-leaf trees"][page - 4]}), feet JOURNEY_Y(x), s ${JOURNEY_S.kid}`} />}>
          <Kid x={page === 4 ? SPOT.stones[0] : xs[0]} y={JOURNEY_Y(page === 4 ? SPOT.stones[0] : xs[0])} s={JOURNEY_S.kid} c="#a05cff" />
          <Kid x={page === 4 ? SPOT.stones[2] : xs[1]} y={JOURNEY_Y(page === 4 ? SPOT.stones[2] : xs[1])} s={JOURNEY_S.kid} />
          <Drop x={xs[2]} y={JOURNEY_Y(xs[2]) - 70} s={1} />
        </Journey>
      );
    }
    case 7:
    case 8: {
      const g = page === 7 ? 0 : 1;
      return (
        <Journey t={t} cam={{ x: GATE.x, y: 520, z: 1 }} gate={g} overlay={<Label text={`Journey — the gate, gate ${g}`} />}>
          <Kid x={SPOT.gateFront - 60} y={JOURNEY_Y(SPOT.gateFront)} s={JOURNEY_S.kid} c="#a05cff" />
          <Kid x={SPOT.gateFront + 80} y={JOURNEY_Y(SPOT.gateFront)} s={JOURNEY_S.kid} />
        </Journey>
      );
    }
    case 9:
      return (
        <LostLand t={t} cloud={0} overlay={<Label text="LostLand — cam 960, cloud 0 (rocks, puddles, broken buckets)" />}>
          {LOST.rocks.slice(0, 3).map(([x, y], i) => (
            <Drop key={i} x={x - 20} y={y - 20} s={0.5} c="#7fb8ff" />
          ))}
          <Kid x={600} y={LOST.feet} s={LOST_S.kid} c="#a05cff" />
          <Kid x={1250} y={LOST.feet} s={LOST_S.kid} />
        </LostLand>
      );
    case 10:
      return (
        <LostLand t={t} cam={{ x: 2350, y: 520, z: 0.92 }} cloud={1} overlay={<Label text="LostLand — cam 2350: Machine, BucketMountain, cloud 1, Mr Drip spot" />}>
          <Kid x={LOST.drip[0]} y={LOST.drip[1]} s={LOST_S.drip} c="#a35bdc" />
        </LostLand>
      );
    case 11:
      return (
        <Mountain t={t} wind={1} overlay={<Label text="Mountain — wind 1, feet CLIMB_Y(x)" />}>
          {CLIMB.spots.slice(1, 4).map((x, i) => (
            <Kid key={i} x={x} y={CLIMB_Y(x)} s={CLIMB.kid} c={i === 1 ? "#a05cff" : "#ff8a1f"} />
          ))}
        </Mountain>
      );
    default: {
      const flow = [0, 0.5, 1][page - 12] ?? 1;
      return (
        <Summit t={t} flow={flow} overlay={<Label text={`Summit — flow ${flow}`} />}>
          <Kid x={SUMMIT.kids[0]} y={SUMMIT.feet} s={1} c="#a05cff" />
          <Kid x={SUMMIT.kids[1]} y={SUMMIT.feet} s={1} />
          <Drop x={SUMMIT.wally[0]} y={SUMMIT.wally[1] - 100} s={1.6} />
          <Drop x={LAST_DROP[0]} y={LAST_DROP[1]} s={0.8} glow />
          <Kid x={SUMMIT.monster[0]} y={SUMMIT.monster[1]} s={1.5} c="#7d6a9e" />
        </Summit>
      );
    }
  }
};
