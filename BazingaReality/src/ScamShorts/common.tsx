// Shared pieces for the Story 11 Shorts (promo-reel style, src/BazingaPromo is the pattern): scene layers with whip/zoom
// transitions, gentle punch-ins, the lip-synced host, a full-frame SVG wrapper and the CTA end card
// (Follow on Instagram → Subscribe on YouTube → "Thank you so much, for watching.") in the user's palette.
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Host, type HostMood } from "../core/Host";
import { MindBrain, type BrainMood } from "../core/MindBrain";
import { Burst, Cursor, FPS, Flash, HEAD, L, Light, OUT, P, Ring, Ripple, Rise, UI, W, WD, WE, glowText, lerp, pop, wi } from "./kit";

export const IG_HANDLE = "@bazingareality";
export const YT_HANDLE = "@BazingaReality";
const LOGO = staticFile("branding/br-logo-transparent.png");
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

type Move = "none" | "up" | "left" | "zoom" | "fade";
// slower whips (promo review: "everything is moving very fast")
const ENTER = 13;
const EXIT = 10;

// mounts a scene for [a, b) and whips it in/out with a directional motion blur
export const Layer: React.FC<{ id: string; a: number; b: number; enter?: Move; exit?: Move; children: React.ReactNode }> = ({ id, a, b, enter = "none", exit = "none", children }) => {
  const f = useCurrentFrame();
  if (f < a || f >= b) return null;
  let x = 0, y = 0, s = 1, bx = 0, by = 0, o = 1;
  const pin = interpolate(f, [a, a + ENTER], [0, 1], { ...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1) });
  const pout = interpolate(f, [b - EXIT, b - 1], [0, 1], { ...clamp, easing: Easing.bezier(0.7, 0, 0.84, 0) });
  if (enter === "up") { y += (1 - pin) * 1500; by += (1 - pin) * 60; }
  if (enter === "left") { x += (1 - pin) * 1200; bx += (1 - pin) * 60; }
  if (enter === "zoom") { s *= 1 + (1 - pin) * 0.45; bx += (1 - pin) * 18; by += (1 - pin) * 18; }
  if (exit === "up") { y -= pout * 1500; by += pout * 60; }
  if (exit === "left") { x -= pout * 1200; bx += pout * 60; }
  if (exit === "zoom") { s *= 1 + pout * 0.8; bx += pout * 18; by += pout * 18; }
  if (enter === "fade") o *= pin;
  if (exit === "fade") o *= 1 - pout;
  const blur = bx + by > 0.5;
  return (
    <AbsoluteFill style={{ transform: `translate(${x}px, ${y}px) scale(${s})`, filter: blur ? `url(#mb-${id})` : undefined, overflow: "hidden", opacity: o }}>
      {blur && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter id={`mb-${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation={`${bx} ${by}`} /></filter>
        </svg>
      )}
      {children}
    </AbsoluteFill>
  );
};

// a few gentle camera punch-ins (at most ~4 per Short: promo lesson)
export const punchAt = (f: number, hits: number[]) => hits.reduce((s, h) => {
  const d = f - h;
  if (d < 0 || d > 14) return s;
  return s + 0.03 * (d < 3 ? OUT(d / 3) : 1 - OUT((d - 3) / 11));
}, 0);

// scene cut just before the first word of script line k (the scene holds through the pause before it)
export const cutAt = (k: number) => W(L(k)) - 8;

// full-frame SVG layer (1080×1920) for the drawn props and characters
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>{children}</svg>
);

// mouth movement for the host: open while a narrator word is being spoken
const talkAt = (f: number) => {
  const t = f / FPS;
  const w = WD.words.find((x) => t >= x.start && t <= x.end);
  return w ? 0.35 + 0.65 * Math.abs(Math.sin((t - w.start) * 17)) : 0;
};

// the channel host "Trump", popping in at `at`, lip-synced; `glow` = light disc behind him on dark scenes
export const HostIn: React.FC<{ x: number; y: number; at: number; scale?: number; mood?: HostMood; leftArm?: number; rightArm?: number; look?: number; glow?: boolean; facing?: 1 | -1 }> = ({ x, y, at, scale = 0.62, mood = "happy", leftArm = 30, rightArm = 30, look = 0, glow, facing = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, { damping: 11 });
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
        {glow && (
          <>
            <defs><radialGradient id={`hg${at}`}><stop offset="0%" stopColor="#fff" stopOpacity={0.85} /><stop offset="70%" stopColor="#fff" stopOpacity={0.5} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
            <ellipse cx={x} cy={y - 300 * scale} rx={300 * scale} ry={380 * scale} fill={`url(#hg${at})`} />
          </>
        )}
        <Host x={x} y={y} scale={scale} mood={mood} talk={talkAt(f)} pose="free" leftArm={leftArm} rightArm={rightArm} pointer="none" look={look} blink={f % 97 < 4} facing={facing} />
      </g>
    </Svg>
  );
};

// the host on a flying hover-plate (user, 2026-10-30: "the host can be a little bigger and placed anywhere … standing on
// some round plate and flying and explaining the story"). One layer over every scene, so he flies between spots across the
// cuts. Each key = where he ARRIVES at frame `at` (he sets off FLY frames earlier); he bobs, tilts with his speed, and the
// plate's jets flicker and leave a sparkle trail while he moves.
// the star wand is always in his hand (user, 2026-10-30): pointing along a raised arm, upright otherwise (`wand` overrides)
export type HostKey = { at: number; x: number; y: number; s?: number; face?: 1 | -1; mood?: HostMood; la?: number; ra?: number; wave?: boolean; wand?: "up" | "point" | "none" };
const FLY = 16;
export const FlyingHost: React.FC<{ keys: HostKey[] }> = ({ keys }) => {
  const f = useCurrentFrame();
  const stateAt = (t: number) => {
    let i = 0;
    while (i < keys.length - 1 && t >= keys[i + 1].at - FLY) i++;
    const a = keys[i];
    const b = keys[Math.min(i + 1, keys.length - 1)];
    const u = b === a ? 0 : interpolate(t, [b.at - FLY, b.at], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
    const mix = (p: number, q: number) => p + (q - p) * u;
    return { x: mix(a.x, b.x), y: mix(a.y, b.y), s: mix(a.s ?? 0.62, b.s ?? 0.62), key: u > 0.5 ? b : a, u };
  };
  const now = stateAt(f);
  const prev = stateAt(f - 1);
  const vx = now.x - prev.x, vy = now.y - prev.y;
  const speed = Math.hypot(vx, vy);
  const k = now.s / 0.62;
  const x = now.x;
  const y = now.y + Math.sin(f / 14) * 12 * k;
  const tilt = Math.max(-12, Math.min(12, vx * 0.6));
  const K = now.key;
  // waving uses the LEFT hand; the right hand keeps the wand still and upright (user: waving with the wand hand looked jerky)
  const la = K.wave ? 115 + Math.sin(f * 0.45) * 15 : K.la ?? 30;
  const ra = K.wave ? 28 : K.ra ?? 40;
  const wand = K.wand ?? (!K.wave && ra >= 90 ? "point" : "up");
  return (
    <Svg>
      <defs>
        <radialGradient id="plateGlow"><stop offset="0%" stopColor="#7ff0ff" stopOpacity={0.9} /><stop offset="100%" stopColor="#7ff0ff" stopOpacity={0} /></radialGradient>
        <linearGradient id="plateTop" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#e9fdff" /><stop offset="100%" stopColor="#7fe3f5" /></linearGradient>
      </defs>
      {/* sparkle trail while flying */}
      {speed > 2 && Array.from({ length: 8 }, (_, i) => {
        const back = stateAt(f - 2 - i * 2);
        return <circle key={i} cx={back.x + Math.sin(i * 2.1 + f) * 10 * k} cy={back.y + 30 * k} r={(7 - i * 0.7) * k} fill={i % 2 ? P.yellow : "#7ff0ff"} opacity={0.7 - i * 0.08} />;
      })}
      <g transform={`rotate(${tilt} ${x} ${y})`}>
        <ellipse cx={x} cy={y + 46 * k} rx={190 * k} ry={60 * k} fill="url(#plateGlow)" opacity={0.75} />
        {[-70, 0, 70].map((dx, i) => {
          const len = (34 + Math.abs(Math.sin(f * 0.9 + i)) * 26 + speed * 2) * k;
          return <path key={dx} d={`M ${x + dx * k - 13 * k} ${y + 28 * k} L ${x + dx * k} ${y + 28 * k + len} L ${x + dx * k + 13 * k} ${y + 28 * k} Z`} fill={i === 1 ? P.yellow : P.coral} stroke="none" opacity={0.9} />;
        })}
        <ellipse cx={x} cy={y + 16 * k} rx={150 * k} ry={34 * k} fill={P.indigo} stroke={P.navy} strokeWidth={4} />
        <ellipse cx={x} cy={y + 6 * k} rx={140 * k} ry={24 * k} fill="url(#plateTop)" stroke={P.navy} strokeWidth={3} />
        {[-110, -66, -22, 22, 66, 110].map((dx, i) => (
          <circle key={dx} cx={x + dx * k} cy={y + 24 * k + (Math.abs(dx) < 50 ? 6 : 2) * k} r={6 * k} fill={(Math.floor(f / 6) + i) % 2 ? P.yellow : "#ffffff"} stroke={P.navy} strokeWidth={2} />
        ))}
        <Host x={x} y={y} scale={now.s} mood={K.mood ?? "happy"} talk={talkAt(f)} pose="free" leftArm={la} rightArm={ra} pointer={wand} look={0} blink={f % 97 < 4} facing={K.face ?? 1} />
      </g>
    </Svg>
  );
};

// the brain mascot (core MindBrain), popping in at `at`
export const BrainIn: React.FC<{ x: number; y: number; scale: number; mood: BrainMood; at: number; leftArm?: number; rightArm?: number }> = ({ x, y, scale, mood, at, leftArm, rightArm }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, { damping: 11 });
  return (
    <Svg>
      <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
        <MindBrain x={x} y={y} scale={scale} mood={mood} leftArm={leftArm} rightArm={rightArm} />
      </g>
    </Svg>
  );
};

// small era chip ("1962 · FRANCE–ITALY") for the top band
export const Era: React.FC<{ text: string; at: number; dark?: boolean; top?: number }> = ({ text, at, dark, top = 150 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", top, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: f < at ? 0 : 1, transform: `scale(${p})` }}>
      <div style={{ padding: "14px 30px", borderRadius: 999, background: dark ? "rgba(255,255,255,.12)" : "#fff", border: `3px solid ${dark ? P.cyan : P.navy}`, fontFamily: UI, fontWeight: 700, fontSize: 36, letterSpacing: "0.12em", color: dark ? "#fff" : P.navy, boxShadow: dark ? `0 0 30px ${P.cyan}55` : "0 10px 30px rgba(23,43,77,.12)" }}>{text}</div>
    </div>
  );
};

// a real archive photo (Wikimedia Commons, licence from media/archival-credits.json) in a tilted polaroid with its credit
// (channel rule: the first time a real person is named, show the real photo when a free one exists)
export const Polaroid: React.FC<{ src: string; x: number; y: number; w: number; h: number; at: number; caption: string; credit: string; tilt?: number; out?: number }> = ({ src, x, y, w, h, at, caption, credit, tilt = 4, out = 99999 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, { damping: 12 });
  const o = 1 - lerp(f, out, out + 8, 0, 1);
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w + 36, padding: "18px 18px 0", background: "#fff", borderRadius: 10, boxShadow: "0 24px 60px rgba(0,0,0,.35)", transform: `scale(${p}) rotate(${tilt * p}deg)`, opacity: o }}>
      <Img src={staticFile(src)} style={{ width: w, height: h, objectFit: "cover", display: "block", borderRadius: 4 }} />
      <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 34, color: P.navy, textAlign: "center", padding: "10px 0 2px" }}>{caption}</div>
      <div style={{ fontFamily: UI, fontWeight: 500, fontSize: 17, color: "#6b7280", textAlign: "center", paddingBottom: 12 }}>{credit}</div>
    </div>
  );
};

/* ---------------------------------------------------------------- CTA end card (same in every Short) */
// "Follow Bazinga Reality on Instagram, and subscribe on YouTube for the full story." — the Short ends here
// (the thank-you card was dropped, user 2026-10-30)
export const EndCard: React.FC<{ host?: boolean }> = ({ host = true }) => {
  const f = useCurrentFrame();
  const FOLLOW = W(L(-1));
  const IG = W(wi("Instagram", L(-1)));
  const SUB = W(wi("subscribe", L(-1)));
  const YT = W(wi("YouTube", L(-1)));
  const STORY = W(wi("story", L(-1)));
  const logo = lerp(f, FOLLOW, FOLLOW + 8, 2.4, 1);
  const lo = lerp(f, FOLLOW - 1, FOLLOW + 3, 0, 1);
  // Instagram button: appears on "Instagram", the cursor clicks it
  const igIn = pop(f, IG - 4);
  const IGP = IG + 14;
  const igOn = f >= IGP + 2;
  const igPress = interpolate(f, [IGP - 2, IGP, IGP + 4], [0, 1, 0], clamp);
  // YouTube button: appears on "subscribe", clicked on "YouTube"
  const ytIn = pop(f, SUB - 4);
  const YTP = Math.max(YT + 4, IGP + 18);
  const ytOn = f >= YTP + 2;
  const ytPress = interpolate(f, [YTP - 2, YTP, YTP + 4], [0, 1, 0], clamp);
  const bell = f > YTP + 8 ? Math.sin((f - YTP - 8) * 0.9) * 22 * Math.max(0, 1 - (f - YTP - 8) / 30) : 0;
  const cur = f < IGP + 4
    ? { x: lerp(f, IG, IGP - 2, 980, 640), y: lerp(f, IG, IGP - 2, 1600, 1010), p: igPress }
    : { x: lerp(f, IGP + 6, YTP - 2, 640, 660), y: lerp(f, IGP + 6, YTP - 2, 1010, 1255), p: ytPress };
  return (
    <AbsoluteFill>
      <Light glows={[[540, 520, P.cyan], [540, 1500, P.coral], [140, 1100, P.yellow]]} />
      <Ring x={540} y={430} at={FOLLOW} color={P.cyan} size={1200} />
      <Burst x={540} y={430} at={FOLLOW} n={26} dist={540} />
      <Img src={LOGO} style={{ position: "absolute", left: 340, top: 230, width: 400, height: 400, transform: `scale(${logo})`, opacity: lo }} />
      <div style={{ position: "absolute", top: 650, left: 30, right: 30 }}>
        <Rise text="BAZINGA REALITY" at={[W(L(-1) + 1), W(L(-1) + 2)]} size={100} color={P.navy} font={HEAD} letterSpacing={0.01} highlight={{ REALITY: P.cyan }} />
      </div>
      {/* Instagram follow */}
      <div style={{ position: "absolute", top: 820, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 10, transform: `scale(${igIn})`, opacity: f < IG - 4 ? 0 : 1 }}>
        <div style={{ width: 520, height: 120, borderRadius: 32, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontFamily: UI, fontWeight: 700, fontSize: 50, color: igOn ? P.navy : "#fff", background: igOn ? "#fff" : "linear-gradient(90deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)", border: `5px solid ${igOn ? P.navy : "#fff"}`, boxShadow: "0 14px 40px rgba(23,43,77,.18)", transform: `scale(${1 - igPress * 0.07})` }}>
          <svg width={50} height={50} viewBox="0 0 24 24"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5" fill="none" stroke={igOn ? P.navy : "#fff"} strokeWidth="2.2" /><circle cx="12" cy="12" r="4.3" fill="none" stroke={igOn ? P.navy : "#fff"} strokeWidth="2.2" /><circle cx="17.4" cy="6.6" r="1.3" fill={igOn ? P.navy : "#fff"} /></svg>
          {igOn ? "Following ✓" : "Follow"}
        </div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 36, color: P.navy }}>{IG_HANDLE}</div>
      </div>
      <Ripple x={540} y={880} at={IGP} color={P.coral} size={420} />
      {/* YouTube subscribe */}
      <div style={{ position: "absolute", top: 1080, left: 120, width: 840, height: 300, borderRadius: 44, background: "#fff", border: `5px solid ${P.navy}`, boxShadow: `0 0 60px ${P.cyan}55`, transform: `scale(${ytIn})`, opacity: f < SUB - 4 ? 0 : 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: UI, fontWeight: 700, fontSize: 40, color: P.navy }}>
          <svg width={64} height={44} viewBox="0 0 58 40"><rect width={58} height={40} rx={11} fill="#ff0000" /><path d="M23 11 L39 20 L23 29 Z" fill="#fff" /></svg>
          {YT_HANDLE}
        </div>
        <div style={{ width: 520, height: 112, borderRadius: 56, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontFamily: UI, fontWeight: 700, fontSize: 50, background: ytOn ? "#eef0f3" : "#e5352f", color: ytOn ? P.navy : "#fff", transform: `scale(${1 - ytPress * 0.07})` }}>
          {ytOn && (
            <svg width={50} height={50} viewBox="0 0 24 24" style={{ transform: `rotate(${bell}deg)`, transformOrigin: "50% 10%" }}>
              <path d="M12 2a6 6 0 0 0-6 6v4l-2 3h16l-2-3V8a6 6 0 0 0-6-6Z" fill={P.navy} />
              <circle cx={12} cy={19} r={2.4} fill={P.navy} />
            </svg>
          )}
          {ytOn ? "Subscribed" : "Subscribe"}
        </div>
      </div>
      <Ripple x={540} y={1300} at={YTP} color={P.cyan} size={460} />
      <Burst x={540} y={1300} at={YTP + 1} n={22} dist={420} />
      {f >= IG && f < YTP + 22 && <Cursor x={cur.x} y={cur.y} press={cur.p} scale={1.3} />}
      <div style={{ position: "absolute", top: 1440, left: 320, right: 40, opacity: f < STORY ? 0 : 1 }}>
        <Rise text="for the full story" at={[W(wi("for", L(-1))), W(wi("the", wi("for", L(-1)))), W(wi("full", L(-1))), STORY]} size={64} color={P.indigo} font={HEAD} />
      </div>
      <Flash at={FOLLOW} len={8} color={P.off} />
      {/* the host presents the buttons, then waves goodbye after "story" */}
      {host && <HostIn x={190} y={1860} at={FOLLOW} scale={0.62} mood="happy" leftArm={35} rightArm={f >= STORY + 10 ? 100 + Math.sin((f - STORY - 10) * 0.45) * 18 : 70} look={0.6} />}
    </AbsoluteFill>
  );
};

// slow fade to black after "watching." (picture; the mix fades the audio the same way)
export const FadeEnd: React.FC<{ total: number }> = ({ total }) => {
  const f = useCurrentFrame();
  const last = WE(WD.words.length - 1);
  return <AbsoluteFill style={{ background: "#000", opacity: lerp(f, last + 15, total - 2, 0, 1, (x) => x), pointerEvents: "none" }} />;
};

export { glowText };
