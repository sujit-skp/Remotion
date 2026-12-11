// Part 20 (47:30–47:57): b333 → b334 — the ghost that reshaped East Asia; "they arrive with blueprints, express trains, and
// a promise of paradise" (the three motifs of the film return), then a slow fade to black over the music tail.
import type { Ctx, Shot } from "../../../kit/film";
import { P } from "../../../branding/art";
import { TITLE } from "../../../kit/ui";
import { FILM_SECONDS } from "../kit";
import { AsiaExpress, INK, Narrator, Rails, Stage, Tag, popIn, ramp, wf } from "../draw";
import { MX, MY, ring } from "./p13";

// ---------------------------------------------------------------- b333: its ghost reshaped all of East Asia
const ghost = (c: Ctx) => {
  const s = c.sec;
  const pulse = 0.5 + 0.2 * Math.sin(s * 1.6);
  return (
    <Stage c={c} z0={1.06} z1={1} focus={[760, 540]} over={<>
      <Tag x={760} y={150} text="ITS GHOST RESHAPED ALL OF EAST ASIA" o={ramp(c.abs, wf(333, "ghost") - 0.3)} size={30} />
      <Tag x={760} y={1035} text="THE MOST DANGEROUS EMPIRES RARELY ARRIVE ANNOUNCING CONQUEST" o={ramp(c.abs, wf(333, "dangerous") - 0.4)} size={24} />
      <Narrator c={c} mood="smug" />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#1d2230" />
      <circle cx={MX(125)} cy={MY(46)} r={520} fill="url(#tpGlow)" opacity={0.18} />
      <g transform={`translate(0 ${Math.sin(s * 1.1) * 8}) translate(770 596) scale(0.86) translate(-770 -596)`}>
        <polygon points={ring} fill="#e8e4d8" fillOpacity={0.12 * pulse * 2} stroke="#e8e4d8" strokeOpacity={pulse} strokeWidth={6} strokeDasharray="18 12" strokeLinejoin="round" />
        <text x={MX(124.5)} y={MY(46.8)} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={42} fill="#e8e4d8" opacity={pulse}>MANCHUKUO</text>
      </g>
    </Stage>
  );
};

// ---------------------------------------------------------------- b334: blueprints, express trains, a promise of paradise — fade out
const finale = (c: Ctx) => {
  const s = c.sec;
  const fade = ramp(c.abs, FILM_SECONDS - 2.6, 2.4);
  const bp = popIn(c.abs, wf(334, "blueprints") - 0.2);
  const tr = ramp(c.abs, wf(334, "express") - 0.3, 0.5);
  const pa = popIn(c.abs, wf(334, "paradise") - 0.2);
  return (
    <Stage c={c} z0={1} z1={1.05} focus={[960, 500]} over={<>
      <Tag x={960} y={1035} text="BLUEPRINTS · EXPRESS TRAINS · A PROMISE OF PARADISE" o={ramp(c.abs, wf(334, "arrive") - 0.3) * (1 - fade)} size={30} />
      <rect width={1920} height={1080} fill="#000" opacity={fade} />
    </>}>
      <rect x={-40} y={-40} width={2000} height={1160} fill="#e8dcc0" />
      {/* the blueprint (the capital plan) */}
      {bp > 0 && (
        <g transform={`translate(420 380) scale(${bp})`}>
          <rect x={-260} y={-220} width={520} height={440} rx={10} fill="#1f4f8f" stroke={INK} strokeWidth={6} />
          <g stroke="#fbfaf6" fill="none" strokeLinecap="round">
            <circle r={70} strokeWidth={6} />
            {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={Math.cos(a) * 70} y1={Math.sin(a) * 70} x2={Math.cos(a) * 190} y2={Math.sin(a) * 190} strokeWidth={4} />; })}
          </g>
        </g>
      )}
      {/* the promise of paradise (the travel poster) */}
      {pa > 0 && (
        <g transform={`translate(1500 380) scale(${pa})`}>
          <rect x={-230} y={-260} width={460} height={520} fill="#f2c41f" stroke={INK} strokeWidth={6} />
          <circle cy={-60} r={120} fill="#e8643a" />
          <rect x={-200} y={120} width={400} height={100} fill="#1f3a6a" stroke={INK} strokeWidth={4} />
          <text y={186} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={40} fill="#fbfaf6">PARADISE</text>
        </g>
      )}
      {/* the express glides through the middle */}
      <rect x={-40} y={780} width={2000} height={380} fill="#b8aa96" stroke={INK} strokeWidth={5} />
      <g opacity={tr} transform={`translate(${(1 - tr) * 400 + s * 20} 0)`}>
        <AsiaExpress x={1180} y={780} s={0.62} coaches={2} sec={s} />
      </g>
      <Rails y={780} />
      <text x={960} y={140} textAnchor="middle" fontFamily={TITLE} fontWeight={900} fontSize={34} fill={P.goldDeep} opacity={ramp(c.abs, wf(334, "arrive") - 0.3)}>THEY ARRIVE WITH…</text>
    </Stage>
  );
};

export const p20: Shot[] = [
  { b: 333, kind: "draw", note: "The dashed ghostly outline of Manchukuo glows and drifts in the dark; ITS GHOST RESHAPED ALL OF EAST ASIA; host explains", draw: ghost },
  { b: 334, kind: "draw", note: "THEY ARRIVE WITH… a blueprint pops up, the Asia Express glides in, the yellow PARADISE poster pops up; slow fade to black over the music tail", draw: finale },
];
