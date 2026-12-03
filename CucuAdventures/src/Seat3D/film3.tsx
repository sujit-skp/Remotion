// Story 18 "The Baby Elephant Who Saved a Seat for Mouse" — 2.5D version, PART 3 = film 227.2 s → end (lines 49–65).
// The Corner at Dusk (same set + cast as part 2's second half, castB in film2.tsx): the last lantern — a giant blue paper
// elephant carried by twelve mice — rounds the corner; Ada's height vs Mouse's height; "Get down here!"; Ada lies beside
// Mouse; the smallest mouse rings the bell; cinnamon stars and a raisin bun; "Save this seat next year?"; the petal; the
// moral; goodbye + subscribe; crane up into the dusk sky and fade to black (picture + watermark; the mix fades too).
// Same rules as parts 1–2: carried things inside the carrier's actor, steps from the distance covered, nobody half in frame
// (close shots list only the characters fully inside), nothing in the logo corner.
import React from "react";
import { AbsoluteFill, Audio, spring, staticFile, useCurrentFrame } from "remotion";
import { Actor, Cam, camMix, makeProjector, orbit } from "../kit3d/stage";
import { ShotCtx, ShotFilm, resolveShots } from "../kit3d/shots";
import { V3 } from "../kit3d/prims";
import { Bearer, BEARER_H } from "./cast";
import { ELE, ElephantLantern, Note } from "./cast2";
import { KID_FONT } from "./sets";
import { GlowDefs } from "./sets2";
import { Card, ChapterCard, cue, cues, H, LN, ramp, S3_FPS, sm, STEP, Subtitle, drumBeat } from "./film";
import { ADA_FRONT, baseB, C_WIDE_B, castB, ft, mk, S2, T3 } from "./film2";
import { Watermark } from "../brand/Watermark";

export const PART3_START = 227.2;
export const PART3_END = 311.855;
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

// ---------- the procession path: up the side street (+z), round the corner, along the road (+x) ----------
const CX = -3.7, R = 2.25, SIDE = 10, ARC = (Math.PI / 2) * R;
const pathAt = (s: number): { p: V3; dir: [number, number] } => {
  if (s < SIDE) return { p: [CX - R, 0, -SIDE + s], dir: [0, 1] };
  if (s < SIDE + ARC) {
    const th = (s - SIDE) / R;
    return { p: [CX - R * Math.cos(th), 0, R * Math.sin(th)], dir: [Math.sin(th), Math.cos(th)] };
  }
  return { p: [CX + (s - SIDE - ARC), 0, R], dir: [1, 0] };
};
// s(t): rounding the corner on "rounded the corner", then a slow 0.43 m/s past everyone and away to the right
const S_MAIN0 = SIDE + ARC + 1.0; // x = -2.7 on the road
const sAt = (t: number) => {
  if (t < 227.75) return 2;
  if (t < 230.4) return lerp(2, 11.8, sm(ramp(t, 227.75, 230.4)) * 0.6 + ramp(t, 227.75, 230.4) * 0.4);
  if (t < 233.2) return lerp(11.8, S_MAIN0, ramp(t, 230.4, 233.2));
  return S_MAIN0 + 0.43 * (t - 233.2);
};
const facing = (cam: Cam, dir: [number, number]) => {
  const fx = cam.target[0] - cam.pos[0], fz = cam.target[2] - cam.pos[2];
  return dir[0] * -fz + dir[1] * fx >= 0 ? 1 : -1; // screen-right in xz = (-fz, fx)
};

// The elephant lantern and its twelve bearers = ONE actor (poles from the paws to the belly; the smallest mouse at the head
// end holds a little stick instead of a pole and rings the bell; one mouse scratches his nose between steps).
const elephantParade = (c: ShotCtx, cam: Cam): Actor[] => {
  const t = c.t;
  if (t < 227.6) return [];
  const s = sAt(t), { p, dir } = pathAt(s), f = facing(cam, dir);
  const ears = sm(ramp(t, T3.fans - 0.5, T3.fans + 0.2));
  const stretch = sm(ramp(t, T3.ring - 0.4, T3.ring + 0.4)) * (1 - sm(ramp(t, T3.ding + 0.6, T3.ding + 1.2)));
  const ring = ramp(t, T3.ding - 0.05, T3.ding + 0.05) * (1 - ramp(t, T3.ding + 1.2, T3.ding + 2.2));
  const xs = Array.from({ length: 11 }, (_, i) => -150 + i * 23);
  // the lantern is placed by its own projected point at 2.4 m (a puppet scaled from its ground point drifts at steep camera
  // angles); the bearers stand on the ground; the poles join the two in screen space, so they always meet
  const E = makeProjector(cam)([p[0], 2.4, p[2]]);
  return [
    {
      at: p,
      shadow: 1.25,
      shadowLong: 2.0,
      draw: (q) => {
        const sc = q.ppm / 100, se = E.ppm / 100, bs = (H.bearer * 100) / BEARER_H, bob = Math.sin(t * 2) * 4;
        return (
          <g>
            {xs.map((dx, i) => {
              const walk = s * STEP + i * 0.9;
              const lift = -Math.abs(Math.sin(walk)) * 5 * bs;
              const scratch = i === 4 && t >= T3.scratch - 0.1 && t < T3.scratch + 1.3;
              return (
                <g key={i}>
                  <path d={`M ${q.x + f * dx * sc} ${q.y + (-33 + lift) * sc} L ${E.x + f * dx * 0.55 * se} ${E.y + (ELE.belly - 4 + bob) * se}`} stroke="#8a5228" strokeWidth={Math.max(1.5, 4 * sc)} strokeLinecap="round" />
                  <g transform={`translate(${q.x + f * dx * sc} ${q.y}) scale(${sc * bs} ${sc * bs})`}>
                    <Bearer frame={c.frame} seed={80 + i} walk={walk} scratch={scratch} />
                  </g>
                </g>
              );
            })}
            <g transform={`translate(${q.x + f * (ELE.bellX + 4) * sc} ${q.y}) scale(${sc * bs * 0.86} ${sc * bs * 0.86})`}>
              <Bearer frame={c.frame} seed={99} walk={s * STEP * 1.2} stretch={stretch} />
            </g>
            {E.front && (
              <g transform={`translate(${E.x} ${E.y + bob * se}) scale(${se * f} ${se})`}>
                <ElephantLantern t={t} ears={ears} ring={ring} />
              </g>
            )}
          </g>
        );
      },
    },
    // the two drummers walk ahead of the elephant (sticks strike on the mix's drum events)
    ...[0, 1].map((i): Actor => {
      const d = pathAt(s + 2.6 + i * 0.7);
      const off = i ? 0.55 : -0.4;
      const at: V3 = [d.p[0] - d.dir[1] * off, 0, d.p[2] + d.dir[0] * off];
      return {
        at,
        shadow: 0.15,
        draw: (q) => (
          <g transform={`translate(${q.x} ${q.y}) scale(${(q.ppm * H.bearer) / BEARER_H})`}>
            <Bearer frame={c.frame} seed={20 + i} walk={(s + i * 0.7) * STEP} drum beat={drumBeat(t, i)} />
          </g>
        ),
      };
    }),
    // music notes float up from the bell after "Ding!"
    ...(t >= T3.ding && t < T3.ding + 3.2
      ? [0, 1, 2, 3].map((k): Actor => {
          const u = ramp(t, T3.ding + k * 0.35, T3.ding + k * 0.35 + 2.2);
          const at: V3 = [p[0] + (ELE.bellX / 100) * f * (dir[0] || 1), 1.05 + u * 1.3, p[2] + 0.05];
          return {
            at,
            draw: (q) =>
              u <= 0 || u >= 1 ? null : (
                <g transform={`translate(${q.x + Math.sin(u * 6 + k) * 18} ${q.y}) scale(${q.ppm / 100})`} opacity={1 - u * 0.8}>
                  <Note c={["#ff7ab0", "#7fdcff", "#ffd23f", "#9ff07a"][k]} />
                </g>
              ),
          };
        })
      : []),
  ];
};

// ---------- shots ----------
const withParade = (only?: string[]) => (c: ShotCtx, cam: Cam) => [...elephantParade(c, cam), ...castB(c, cam, only)];
const L_C: S2[] = [
  // 0 · part 2's last framing: the chapter 7 card fades out over the wide corner
  { ...baseB, at: 0, cam: () => C_WIDE_B(0.6), actors: withParade() },
  // 1 · line 49: drums, and the last lantern rounds the corner (wide from the far pavement towards the tower)
  { ...baseB, at: LN(49).start - 0.1, cam: ft({ pos: [2.3, 2.6, 6.3], target: [-3.0, 1.3, -1.2], fov: 44 }, { pos: [2.1, 2.55, 6.1], target: [-3.0, 1.3, -1.2], fov: 44 }), actors: withParade() },
  // 2 · line 50: the enormous blue paper elephant, ears opening like fans (from the kerb, above the small ones' heads)
  // low on the far pavement, looking up at the elephant against the dusk sky (everyone else stays below the frame)
  // the camera drifts along with the elephant so its head (and the ears opening on "fans") stays in the frame
  { ...baseB, at: LN(50).start - 0.1, cam: (c) => { const x = pathAt(sAt(c.t)).p[0]; return { pos: [x + 1.0, 0.5, 5.5], target: [x - 0.1, 3.0, 2.25], fov: 52 }; }, actors: withParade() },
  // 3 · line 51: twelve mice beneath it, each with a tiny lantern pole (low, at the kerb)
  { ...baseB, at: LN(51).start - 0.1, cam: ft({ pos: [-0.3, 0.45, 0.3], target: [0.0, 0.55, 2.25], fov: 50 }, { pos: [-0.3, 0.45, 0.38], target: [0.1, 0.55, 2.25], fov: 48 }), actors: withParade([]) },
  // 4 · line 52: from Ada's height the elephant seems to float (the mice stay below the frame)
  { ...baseB, at: LN(52).start - 0.1, cam: ft({ pos: [-0.15, 1.38, -1.7], target: [1.5, 2.5, 2.25], fov: 52 }, { pos: [-0.15, 1.38, -1.62], target: [1.6, 2.5, 2.25], fov: 50 }), actors: withParade([]) },
  // 5 · line 53: from Mouse's height: forty-eight busy pink feet, one mouse scratching his nose
  { ...baseB, at: LN(53).start - 0.1, cam: (c) => { const x = pathAt(sAt(c.t)).p[0]; return { pos: [-0.15, 0.78, -0.18], target: [x - 0.4, 0.12, 2.25], fov: 30 }; }, actors: withParade([]) },
  // 6 · lines 54–55: "Get down here, you're missing the best bit!" — Ada crawls forward and lies beside Mouse (all in)
  { ...baseB, at: LN(54).start - 0.1, cam: ft(orbit([0.3, 0.6, -0.95], 6.3, 0, 15, 38), orbit([0.3, 0.6, -0.95], 5.9, 0, 15, 38)), actors: withParade() },
  // 7 · lines 56–57: from down low, the smallest mouse stretches up and rings the bell — Ding!
  // zoomed in from down low so the smallest mouse and the bell read clearly
  { ...baseB, at: LN(56).start - 0.1, cam: ft({ pos: [-0.6, 0.42, 0.6], target: [8.9, 1.62, 2.25], fov: 25 }, { pos: [-0.6, 0.42, 0.6], target: [9.3, 1.62, 2.25], fov: 24 }), actors: withParade([]) },
  // 8 · chapter 8 card over the wide corner (the parade has gone)
  { ...baseB, at: LN(57).end + 0.2, cam: (c) => C_WIDE_B(c.k * 0.5), actors: withParade() },
  // 9 · line 58: the parade ended; the ribbon falls; Mouse opens the paper bag
  { ...baseB, at: LN(58).start - 0.1, cam: ft(orbit([0.3, 0.6, -0.95], 6.0, 0, 15, 38), orbit([0.3, 0.6, -0.95], 5.7, 0, 15, 38)), actors: withParade() },
  // 10 · line 59: cinnamon stars for everyone…
  { ...baseB, at: LN(59).start - 0.1, cam: ft(orbit([0.3, 0.65, -0.95], 6.2, 0, 16, 38), orbit([0.3, 0.65, -0.95], 6.0, 0, 16, 38)), actors: withParade() },
  // 11 · "…and a raisin bun for Toad, just like a brown coat button" (Toad close; only who is fully in frame)
  { ...baseB, at: cue("and a raisin", 272) - 0.1, cam: ft(orbit([1.85, 0.5, -0.8], 1.9, -6, 6, 36), orbit([1.85, 0.5, -0.8], 1.7, -6, 6, 36)), actors: withParade(["toad"]) },
  // 12 · lines 60–61: "Save this seat next year?" / "Yes, please, and come sit beside me." (Ada lying + Mouse)
  { ...baseB, at: LN(60).start - 0.12, cam: ft(orbit([-0.62, 0.45, -0.4], 3.3, 4, 9, 36), orbit([-0.62, 0.45, -0.4], 3.1, 4, 9, 36)), actors: withParade(["ada", "mouse"]) },
  // 13 · lines 62–63: Ada rests her chin on the pavement; a yellow lantern petal shines in the dust
  { ...baseB, at: LN(62).start - 0.1, cam: ft(orbit([-0.7, 0.35, -0.35], 3.0, 4, 10, 36), orbit([-0.72, 0.3, -0.3], 2.75, 4, 12, 36)), actors: withParade(["ada", "mouse"]) },
  // 14 · line 64: the moral — everyone together (wide)
  { ...baseB, at: LN(64).start - 0.1, cam: ft(orbit([0.3, 0.7, -0.95], 6.4, 0, 15, 38), orbit([0.3, 0.7, -0.95], 6.1, 0, 15, 38)), actors: withParade() },
  // 15 · line 65: goodbye (each hops when named), subscribe; then a crane up into the dusk sky
  {
    ...baseB,
    at: LN(65).start - 0.1,
    cam: (c) =>
      camMix(orbit([0.3, 0.7, -0.95], 6.5, 0, 15, 38), { pos: [0.6, 8.0, 7.2], target: [0.4, 15.5, -5], fov: 40 }, sm(ramp(c.t, cue("If you enjoyed", 297) + 1.2, PART3_END - 1.2))),
    actors: withParade(),
  },
];
const RES_C = resolveShots(L_C.map(mk), cue);

// ---------- overlays ----------
const CARDS3: Card[] = [
  { t0: LN(48).end + 0.3, t1: LN(49).start - 0.3, n: 7, title: "Forty-Eight Busy Pink Feet" },
  { t0: LN(57).end + 0.3, t1: LN(58).start - 0.3, n: 8, title: "Cinnamon Stars and a Petal" },
];
const Ding: React.FC<{ t: number }> = ({ t }) => {
  const t0 = T3.ding - 0.05, t1 = t0 + 1.3;
  if (t < t0 || t > t1) return null;
  const k = spring({ frame: (t - t0) * S3_FPS, fps: S3_FPS, config: { damping: 8, stiffness: 180 } }) * (1 - ramp(t, t1 - 0.25, t1));
  return (
    <div style={{ position: "absolute", left: 1160, top: 150, transform: `rotate(${-6 + Math.sin(t * 20) * 4}deg) scale(${k})`, fontFamily: KID_FONT, fontWeight: 800, fontSize: 120, color: "#e8f8ff", WebkitTextStroke: "10px #58c4ff", paintOrder: "stroke fill" }}>
      ding!
    </div>
  );
};
const Subscribe: React.FC<{ t: number }> = ({ t }) => {
  const t0 = cue("If you enjoyed", 297) - 0.1, t1 = PART3_END - 2.3;
  if (t < t0 || t > t1) return null;
  const k = spring({ frame: (t - t0) * S3_FPS, fps: S3_FPS, config: { damping: 11, stiffness: 150 } }) * (1 - ramp(t, t1 - 0.4, t1));
  const press = t > cue("subscribe", 303) ? Math.max(0, 1 - Math.abs(t - cue("subscribe", 303) - 0.15) / 0.15) : 0;
  return (
    <div style={{ position: "absolute", left: 0, right: 0, top: 96, display: "flex", justifyContent: "center", transform: `translateY(${(1 - k) * -40}px) scale(${0.6 + 0.4 * k})`, opacity: k }}>
      <div style={{ background: "#fffaf0", border: "6px solid #3a2a6a", borderRadius: 38, padding: "22px 48px 20px", textAlign: "center", boxShadow: "0 10px 0 rgba(58,42,106,.35)" }}>
        <div style={{ fontFamily: KID_FONT, fontWeight: 800, fontSize: 46, color: "#3a2a6a", lineHeight: 1.05, marginBottom: 12 }}>Ask a grown-up to</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, background: "#e8433a", color: "#fff", fontFamily: KID_FONT, fontWeight: 800, fontSize: 58, padding: "8px 40px 6px", borderRadius: 22, transform: `scale(${1 - press * 0.08})` }}>
          <svg width={46} height={46} viewBox="-12 -12 24 24">
            <path d="M -8 5 Q -8 -7 0 -8 Q 8 -7 8 5 L 10 7 L -10 7 Z" fill="#fff" />
            <circle cx={0} cy={9} r={2.4} fill="#fff" />
          </svg>
          SUBSCRIBE
        </div>
        <div style={{ fontFamily: KID_FONT, fontWeight: 800, fontSize: 40, color: "#e8433a", marginTop: 10 }}>to Cucu Adventures</div>
      </div>
    </div>
  );
};

export const Seat3DPart3: React.FC = () => {
  const frame = useCurrentFrame();
  const t = PART3_START + frame / S3_FPS;
  return (
    <AbsoluteFill style={{ backgroundColor: "#bfe6ff" }}>
      <svg width={0} height={0} style={{ position: "absolute" }}>
        <GlowDefs />
      </svg>
      <AbsoluteFill style={{ filter: "saturate(1.14) contrast(1.03)" }}>
        <ShotFilm shots={RES_C} end={PART3_END} fps={S3_FPS} cues={cues} from={PART3_START} />
      </AbsoluteFill>
      <ChapterCard t={t} cards={CARDS3} end={PART3_END} />
      <Ding t={t} />
      <Subscribe t={t} />
      <Subtitle t={t} />
      <Audio src={staticFile("seat3d/film3d-mix.wav")} startFrom={Math.round(PART3_START * S3_FPS)} />
    </AbsoluteFill>
  );
};

// The end fade covers the picture AND the watermark (Cucu rule: ~2 s to black after the last line; the mix fades too)
export const Seat3DPart3W: React.FC = () => {
  const frame = useCurrentFrame();
  const t = PART3_START + frame / S3_FPS;
  const k = ramp(t, PART3_END - 2.0, PART3_END - 0.05);
  return (
    <AbsoluteFill>
      <Seat3DPart3 />
      <Watermark />
      <AbsoluteFill style={{ backgroundColor: "#000", opacity: k }} />
    </AbsoluteFill>
  );
};
export { ADA_FRONT };
