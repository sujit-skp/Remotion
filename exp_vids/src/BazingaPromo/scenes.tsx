// The six scenes of the Bazinga Reality promo reel (1080x1920). Every scene uses global frames; every beat is anchored to a
// voiceover word with W(i) (index = word number in words.json, printed by Stories/00 Bazinga Promo/scripts/build_vo.py).
import React from "react";
import { AbsoluteFill, Img, interpolate, random, staticFile, useCurrentFrame } from "remotion";
import { Host, type HostMood } from "../core/Host";
import { MindBrain, type BrainMood } from "../core/MindBrain";
import words from "./words.json";
import { Burst, C, Chip, Cursor, Eyebrow, FPS, Flash, Glitch, HEAD, Phone, Ring, Ripple, Rise, Shake, UI, W, CUT, ICE, Night, T, glowText, lerp, pop } from "./kit";

// Instagram handle shown on the Follow button (user to confirm); YouTube handle from the channel URL
export const IG_HANDLE = "@bazingareality";
export const YT_HANDLE = "@BazingaReality";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const THUMBS = [1, 2, 3, 4, 5, 6].map((i) => staticFile(`bazinga-promo/thumbs/t${i}.jpg`));
const LOGO = staticFile("branding/br-logo-transparent.png");

// big cartoon headline: Baloo with an ink outline painted under the fill
const outline = (w: number): React.CSSProperties => ({ WebkitTextStroke: `${w}px ${C.ink}`, paintOrder: "stroke fill" });

// the brain mascot in its own full-frame SVG (feet at x, y)
const Brain: React.FC<{ x: number; y: number; scale: number; mood: BrainMood; at: number; leftArm?: number; rightArm?: number; jitter?: number }> = ({ x, y, scale, mood, at, leftArm, rightArm, jitter = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 11 });
  if (f < at) return null;
  const jx = jitter ? (random(`bj${f}`) - 0.5) * jitter : 0;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x + jx} ${y}) scale(${p}) translate(${-x} ${-y})`}>
        <MindBrain x={x} y={y} scale={scale} mood={mood} leftArm={leftArm} rightArm={rightArm} />
      </g>
    </svg>
  );
};

// ice block + frost crystals that grow over the brain (feet at x, y; brain scale s)
const IceBlock: React.FC<{ x: number; y: number; s: number; at: number; melt?: number }> = ({ x, y, s, at, melt = 99999 }) => {
  const f = useCurrentFrame();
  const grow = lerp(f, at, at + 10, 0, 1);
  const gone = lerp(f, melt, melt + 14, 0, 1);
  const o = grow * (1 - gone);
  if (o <= 0) return null;
  const w = 330 * s, h = 330 * s;
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g opacity={o} transform={`translate(${x} ${y - h / 2 - 10 * s + gone * 40}) scale(${0.85 + 0.15 * grow}) translate(${-x} ${-(y - h / 2 - 10 * s)})`}>
        <rect x={x - w / 2} y={y - h - 10 * s} width={w} height={h + 20 * s} rx={34 * s} fill="rgba(190,230,255,.55)" stroke={C.iceDeep} strokeWidth={6} />
        <path d={`M ${x - w / 2 + 30 * s} ${y - h + 20 * s} l ${60 * s} 0 M ${x - w / 2 + 30 * s} ${y - h + 50 * s} l ${30 * s} 0`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
        <path d={`M ${x + w / 2 - 40 * s} ${y - 60 * s} l 0 ${-80 * s}`} stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      </g>
    </svg>
  );
};

// six-armed frost crystal
const Crystal: React.FC<{ x: number; y: number; r: number; o: number; rot?: number }> = ({ x, y, r, o, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} opacity={o} stroke="#ffffff" strokeWidth={Math.max(2, r / 14)} strokeLinecap="round" fill="none">
    {[0, 60, 120, 180, 240, 300].map((a) => (
      <g key={a} transform={`rotate(${a})`}>
        <path d={`M 0 0 L 0 ${-r}`} />
        <path d={`M 0 ${-r * 0.55} l ${r * 0.22} ${-r * 0.2} M 0 ${-r * 0.55} l ${-r * 0.22} ${-r * 0.2}`} />
      </g>
    ))}
  </g>
);

// mouth movement for the host: open while a word is being spoken
const talkAt = (f: number) => {
  const t = f / FPS;
  const w = words.words.find((x) => t >= x.start && t <= x.end);
  return w ? 0.35 + 0.65 * Math.abs(Math.sin((t - w.start) * 17)) : 0;
};

// the channel host "Trump" (core/Host), popping in at `at`; lip-syncs to the narrator. `glow` puts a light disc behind
// him on dark scenes (his black lines vanish on navy).
const HostIn: React.FC<{ x: number; y: number; at: number; scale?: number; mood?: HostMood; leftArm?: number; rightArm?: number; look?: number; glow?: boolean; facing?: 1 | -1 }> = ({ x, y, at, scale = 0.62, mood = "happy", leftArm = 30, rightArm = 30, look = 0, glow, facing = 1 }) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = pop(f, at, { damping: 11 });
  return (
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
      <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`}>
        {glow && (
          <>
            <defs><radialGradient id={`hg${at}`}><stop offset="0%" stopColor="#fff" stopOpacity={0.85} /><stop offset="70%" stopColor="#fff" stopOpacity={0.55} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
            <ellipse cx={x} cy={y - 300 * scale} rx={300 * scale} ry={380 * scale} fill={`url(#hg${at})`} />
          </>
        )}
        <Host x={x} y={y} scale={scale} mood={mood} talk={talkAt(f)} pose="free" leftArm={leftArm} rightArm={rightArm} pointer="none" look={look} blink={f % 97 < 4} facing={facing} />
      </g>
    </svg>
  );
};

/* ------------------------------------------------------------------ 1. HOOK */
export const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const FREEZE = W(7);
  const WHY = W(8);
  const HOW = W(9);
  const cold = lerp(f, FREEZE, FREEZE + 16, 0, 1);
  const phoneIn = pop(f, 0, { damping: 14 });
  // reply that types itself and is deleted again ("before you lose the moment")
  const REPLY = "Oh it was nothing, the team did";
  const typed = Math.round(lerp(f, HOW + 4, W(15), 0, REPLY.length, (x) => x));
  const deleted = Math.round(lerp(f, W(17), W(19) + 8, 0, REPLY.length, (x) => x));
  const shown = f < HOW + 4 ? "" : REPLY.slice(0, Math.max(0, typed - deleted));
  const caret = Math.floor(f / 8) % 2 === 0;
  const why = f >= WHY && f < HOW;
  const lost = lerp(f, W(19), W(19) + 10, 0, 1);
  return (
    <AbsoluteFill>
      <Night glows={[[220, 380, "#ff5fa2"], [880, 1450, T.accent]]} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 60%, ${ICE}44 0%, ${ICE}00 70%)`, opacity: cold }} />
      {/* frost crystals drifting down once the brain freezes */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <Crystal key={i} x={40 + i * 90} y={((f - FREEZE) * (2.5 + (i % 3)) + i * 167) % 2000 - 60} r={16 + (i % 4) * 7} o={cold * 0.75} rot={f + i * 30} />
        ))}
      </svg>
      <Shake hits={[FREEZE, WHY]} amp={22}>
        {/* headline */}
        <div style={{ position: "absolute", top: 150, left: 50, right: 50, opacity: f < HOW - 2 ? 1 : 0, ...glowText() }}>
          <Rise text="You get one compliment," at={[W(0), W(1), W(2), W(3)]} size={104} color="#fff" font={HEAD} />
          <Rise text="brain freezes." at={[W(6), W(7)]} size={104} color={T.accent} font={HEAD} />
        </div>
        <div style={{ position: "absolute", top: 150, left: 50, right: 50, opacity: f >= HOW - 2 ? 1 : 0, ...glowText() }}>
          <Rise text="How do you stop it" at={[W(10), W(11), W(12), W(13)]} size={100} color="#fff" font={HEAD} />
          <Rise text="before you lose the moment?" at={[W(15), W(16), W(17), W(18), W(19)]} size={74} color="#fff" font={HEAD} weight={700} highlight={{ moment: T.accent }} />
        </div>
        {/* phone with the chat */}
        <div style={{ position: "absolute", left: 120, top: 520, width: 640, height: 1300, transform: `translateY(${(1 - phoneIn) * 300}px) scale(${0.84 * (0.9 + 0.1 * phoneIn)})`, transformOrigin: "50% 0%" }}>
          <Phone style={{ left: 0, top: 0 }}>
            <AbsoluteFill style={{ background: "#f3f4f8" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 180, background: "#fff", borderBottom: `2px solid ${C.line}`, display: "flex", alignItems: "flex-end", padding: "0 30px 24px", gap: 20 }}>
                <div style={{ width: 84, height: 84, borderRadius: "50%", background: C.teal, color: "#fff", fontFamily: UI, fontWeight: 700, fontSize: 40, display: "flex", alignItems: "center", justifyContent: "center" }}>M</div>
                <div style={{ fontFamily: UI }}>
                  <div style={{ fontWeight: 700, fontSize: 36, color: C.ink }}>Maya</div>
                  <div style={{ fontWeight: 500, fontSize: 26, color: C.muted }}>Manager</div>
                </div>
              </div>
              {(() => {
                const p = pop(f, 5);
                return (
                  <div style={{ position: "absolute", top: 230, left: 30, maxWidth: 470, padding: "26px 32px", borderRadius: "34px 34px 34px 8px", background: "#fff", boxShadow: "0 8px 22px rgba(0,0,0,.08)", fontFamily: UI, fontWeight: 500, fontSize: 38, lineHeight: 1.3, color: C.ink, transform: `scale(${p})`, transformOrigin: "0% 100%", opacity: f < 5 ? 0 : 1 }}>
                    You nailed the presentation today! 👏
                  </div>
                );
              })()}
              {/* frost creeping over the screen */}
              <AbsoluteFill style={{ opacity: cold * 0.9, background: "radial-gradient(ellipse at 50% 45%, rgba(255,255,255,0) 35%, rgba(200,235,255,.75) 75%, rgba(235,248,255,.95) 100%)" }} />
              <svg width={600} height={1260} style={{ position: "absolute", inset: 0 }}>
                {[[60, 80, 70], [540, 120, 54], [70, 1180, 60], [530, 1150, 80], [300, 40, 40], [20, 640, 46], [585, 700, 50]].map(([x, y, r], i) => (
                  <Crystal key={i} x={x} y={y} r={r * lerp(f, FREEZE + i * 2, FREEZE + 14 + i * 2, 0, 1)} o={cold} rot={i * 17} />
                ))}
              </svg>
              {/* the reply box */}
              <div style={{ position: "absolute", left: 24, right: 24, bottom: 40, height: 104, borderRadius: 52, background: "#fff", border: `3px solid ${lost > 0 ? C.red : C.line}`, display: "flex", alignItems: "center", padding: "0 34px", fontFamily: UI, fontWeight: 600, fontSize: 40, color: shown ? C.ink : "#a3a7b3", overflow: "hidden", whiteSpace: "nowrap", boxShadow: shown ? `0 0 30px ${T.accent}88` : undefined }}>
                {shown || (f >= W(19) ? "" : "Message…")}
                {f >= HOW + 4 && <span style={{ display: "inline-block", width: 4, height: 44, marginLeft: 3, background: caret ? C.blue : "transparent" }} />}
              </div>
              {lost > 0 && (
                <div style={{ position: "absolute", left: 0, right: 0, bottom: 168, display: "flex", justifyContent: "center", opacity: lost, transform: `translateY(${(1 - lost) * 30}px)` }}>
                  <Chip bg={C.red} color="#fff" size={30}>Moment lost</Chip>
                </div>
              )}
            </AbsoluteFill>
          </Phone>
        </div>
        {/* happy reactions floating up around the phone until the brain freezes */}
        {["👏", "✨", "💬", "⭐", "👏", "✨"].map((e, i) => {
          const t0 = 4 + i * 6;
          const y = 1400 - (((f - t0) * 5 + i * 40) % 900);
          const o = f < t0 ? 0 : (1 - cold) * Math.min(1, (f - t0) / 6);
          return o > 0 ? <div key={i} style={{ position: "absolute", left: [40, 70, 30, 80, 40, 60][i], top: y, fontSize: 84, opacity: o, transform: `rotate(${Math.sin((f + i * 9) / 9) * 14}deg)` }}>{e}</div> : null;
        })}
        {/* thermometer: warm while the praise lands, plunges on "freezes" */}
        {(() => {
          const lvl = lerp(f, FREEZE, FREEZE + 20, 0.8, 0.12);
          const hot = lvl > 0.4;
          const col = hot ? "#ff5a57" : ICE;
          const tp = pop(f, W(3));
          return (
            <div style={{ position: "absolute", left: 850, top: 560, width: 120, transform: `scale(${tp})`, opacity: f < W(3) ? 0 : 1, filter: `drop-shadow(0 0 18px ${col}aa)` }}>
              <svg width={120} height={420} viewBox="0 0 120 420">
                <rect x={38} y={10} width={44} height={330} rx={22} fill="#fff" stroke={C.ink} strokeWidth={5} />
                <rect x={50} y={22 + 306 * (1 - lvl)} width={20} height={306 * lvl + 20} rx={10} fill={col} />
                <circle cx={60} cy={370} r={42} fill={col} stroke={C.ink} strokeWidth={5} />
                {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={86} x2={102} y1={50 + k * 60} y2={50 + k * 60} stroke="#fff" strokeWidth={4} strokeLinecap="round" />)}
              </svg>
              <div style={{ textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 52, color: col, ...glowText(col) }}>{hot ? "☺" : "-20°"}</div>
            </div>
          );
        })()}
        {/* the brain: appears on "brain", freezes on "freezes" */}
        <Brain x={845} y={1560} scale={1.25} mood={f >= FREEZE ? "shock" : "happy"} at={W(6) - 2} jitter={f >= FREEZE && f < HOW ? 6 : 0} leftArm={f >= FREEZE ? 60 : 25} rightArm={f >= FREEZE ? 60 : 25} />
        <IceBlock x={845} y={1560} s={1.25} at={FREEZE + 2} />
        {f >= FREEZE + 4 && (
          <div style={{ position: "absolute", left: 870, top: 1080, fontSize: 130, transform: `scale(${pop(f, FREEZE + 4, { damping: 9 })}) rotate(12deg)` }}>🥶</div>
        )}
      </Shake>
      {/* WHY? */}
      {why && (
        <AbsoluteFill>
          <AbsoluteFill style={{ background: "rgba(20,26,51,.62)" }} />
          <HostIn x={540} y={1720} at={WHY + 3} scale={0.8} mood="surprised" leftArm={125} rightArm={125} glow />
          <Glitch at={[WHY]} len={5}>
            <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 380, lineHeight: 1, color: C.red, transform: `scale(${lerp(f, WHY, WHY + 6, 2.2, 1)}) rotate(-6deg)`, ...outline(18) }}>WHY?</div>
            </AbsoluteFill>
          </Glitch>
        </AbsoluteFill>
      )}
      <Flash at={WHY} len={5} peak={0.6} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 2. THE SCIENCE */
export const Science: React.FC = () => {
  const f = useCurrentFrame();
  const PRAISE = W(27);
  const BILL = W(31);
  const out1 = lerp(f, PRAISE - 5, PRAISE + 3, 0, 1);
  const print = lerp(f, BILL - 2, BILL + 30, 0, 1, (x) => x);
  return (
    <AbsoluteFill>
      <Night glows={[[540, 380, T.accent], [180, 1550, "#7b5cff"]]} />
      {/* term */}
      <div style={{ position: "absolute", top: 330, left: 60, right: 60, textAlign: "center", opacity: 1 - out1, transform: `translateY(${-out1 * 120}px)`, ...glowText() }}>
        <div style={{ opacity: lerp(f, W(20), W(20) + 8, 0, 1), marginBottom: 30 }}>
          <Eyebrow color={T.accent} size={40}>Psychologists call it</Eyebrow>
        </div>
        <Rise text="Fear of positive evaluation." at={[W(23), W(24), W(25), W(26)]} size={160} color="#fff" font={HEAD} highlight={{ positive: T.accent }} lineHeight={1} />
        <div style={{ marginTop: 50, opacity: lerp(f, W(26) + 6, W(26) + 16, 0, 1) }}>
          <Chip bg="rgba(255,255,255,.1)" color="#fff" size={34} style={{ border: `2px solid ${T.accent}66` }}>Weeks et al., 2008</Chip>
        </div>
      </div>
      {/* being judged WELL: a spotlight, the judges' 10s, a shaking brain */}
      <div style={{ position: "absolute", inset: 0, opacity: 1 - out1 }}>
        <div style={{ position: "absolute", left: 240, top: 980, width: 600, height: 760, background: `linear-gradient(180deg, ${T.alt || T.accent}00 0%, ${T.alt || T.accent}55 100%)`, clipPath: "polygon(42% 0, 58% 0, 100% 100%, 0 100%)", opacity: lerp(f, W(23), W(23) + 10, 0, 1) }} />
        {([[150, -8], [540, 0], [930, 8]] as const).map(([x, r], i) => {
          const at = W(25) + i * 4;
          const p = pop(f, at, { damping: 10 });
          return f < at ? null : (
            <div key={i} style={{ position: "absolute", left: x - 80, top: 1030, width: 160, display: "flex", flexDirection: "column", alignItems: "center", transform: `translateY(${(1 - p) * 220}px) rotate(${r}deg)` }}>
              <div style={{ width: 160, height: 140, borderRadius: 18, background: "#fff", border: `5px solid ${C.ink}`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 100, color: C.ink, boxShadow: `0 0 40px ${T.accent}77` }}>10</div>
              <div style={{ width: 14, height: 150, background: "#d8b48a", border: `3px solid ${C.ink}` }} />
            </div>
          );
        })}
        <Brain x={540} y={1720} scale={1.15} mood="scared" at={W(23)} leftArm={50} rightArm={50} jitter={4} />
      </div>
      {/* praise = a bill */}
      {f >= PRAISE - 4 && (
        <>
          <div style={{ position: "absolute", top: 250, left: 60, right: 60, ...glowText() }}>
            <Rise text="Praise feels like a bill." at={[W(27), W(28), W(29), W(30), W(31)]} size={128} color="#fff" font={HEAD} highlight={{ bill: T.accent }} />
          </div>
          {(() => {
            const p = pop(f, PRAISE + 2);
            return (
              <div style={{ position: "absolute", top: 620, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
                <div style={{ padding: "28px 44px", borderRadius: "40px 40px 40px 10px", background: "#fff", fontFamily: UI, fontWeight: 600, fontSize: 46, color: C.ink, transform: `scale(${p})`, boxShadow: "0 20px 50px rgba(0,0,0,.35)" }}>You nailed it! 👏</div>
              </div>
            );
          })()}
          {/* the printer slot and the receipt */}
          <div style={{ position: "absolute", top: 790, left: 230, width: 620, height: 22, borderRadius: 11, background: "#0f2a44", boxShadow: `0 0 26px ${T.accent}`, opacity: lerp(f, BILL - 8, BILL - 2, 0, 1) }} />
          <div style={{ position: "absolute", top: 800, left: 260, width: 560, height: 640, overflow: "hidden", clipPath: `inset(0 0 ${(1 - print) * 100}% 0)` }}>
            <div style={{ transform: `translateY(${(print - 1) * 12}%)`, width: 560, height: 640, background: "#fffdf6", fontFamily: UI, color: C.ink, padding: "40px 44px", boxSizing: "border-box", clipPath: "polygon(0 0,100% 0,100% 96%,95% 100%,90% 96%,85% 100%,80% 96%,75% 100%,70% 96%,65% 100%,60% 96%,55% 100%,50% 96%,45% 100%,40% 96%,35% 100%,30% 96%,25% 100%,20% 96%,15% 100%,10% 96%,5% 100%,0 96%)" }}>
              <div style={{ fontWeight: 700, fontSize: 40, letterSpacing: "0.12em", textAlign: "center" }}>PRAISE RECEIPT</div>
              <div style={{ borderTop: "4px dashed #c8c8c8", margin: "24px 0" }} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 40, fontWeight: 600 }}><span>1 × compliment</span><span>✓</span></div>
              <div style={{ borderTop: "4px dashed #c8c8c8", margin: "24px 0" }} />
              <div style={{ fontSize: 30, fontWeight: 600, color: C.muted, letterSpacing: "0.1em" }}>AMOUNT DUE</div>
              <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 84, lineHeight: 1.0, color: C.red, marginTop: 10 }}>Be this good. Forever.</div>
              <div style={{ display: "flex", gap: 6, marginTop: 34, height: 70 }}>
                {Array.from({ length: 34 }).map((_, i) => <div key={i} style={{ width: random(`bar${i}`) > 0.5 ? 8 : 4, background: C.ink }} />)}
              </div>
            </div>
          </div>
          <Brain x={205} y={1620} scale={1.0} mood="worried" at={BILL + 4} leftArm={40} rightArm={70} />
          <HostIn x={945} y={1680} at={PRAISE + 6} scale={0.55} mood="thinking" leftArm={120} rightArm={20} look={-0.8} glow />
          {[0, 1].map((i) => {
            const d = (f - BILL - 10 - i * 9) % 26;
            return f > BILL + 10 + i * 9 ? <div key={i} style={{ position: "absolute", left: 260 + i * 30, top: 1350 + d * 4, width: 22, height: 30, borderRadius: "50% 50% 50% 50% / 60% 60% 40% 40%", background: "#8fd3ff", border: `3px solid ${C.ink}`, opacity: 1 - d / 26 }} /> : null;
          })}
        </>
      )}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 3. THE TRICK */
export const Trick: React.FC = () => {
  const f = useCurrentFrame();
  const TWO = W(35);
  const BREATHE = W(37);
  const THANK = W(41);
  const ring = lerp(f, TWO, TWO + 60, 1, 0, (x) => x); // two real seconds
  const n = f < TWO + 30 ? "2" : f < TWO + 60 ? "1" : "✓";
  const breath = f >= BREATHE ? Math.sin(Math.min(1, (f - BREATHE) / 56) * Math.PI) : 0;
  const R = 250;
  const label = f >= BREATHE ? "BREATHE" : "PAUSE";
  const lp = pop(f, f >= BREATHE ? BREATHE : W(34));
  const tp = pop(f, W(32));
  const bubble = pop(f, THANK - 2, { damping: 12 });
  return (
    <AbsoluteFill>
      <Night glows={[[540, 800, T.accent], [160, 1600, "#ff5fa2"]]} />
      <div style={{ position: "absolute", top: 210, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <div style={{ padding: "18px 56px", borderRadius: 999, background: T.alt || T.accent, color: T.alt ? "#fff" : T.bg, fontFamily: HEAD, fontWeight: 800, fontSize: 92, lineHeight: 1.1, transform: `scale(${tp}) rotate(${(1 - tp) * -12 - 3}deg)`, border: "6px solid #fff", boxShadow: `0 0 50px ${T.alt || T.accent}aa` }}>Try this.</div>
      </div>
      {/* 2-second timer ring */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, opacity: lerp(f, W(34) - 4, W(34) + 4, 0, 1), filter: `drop-shadow(0 0 30px ${T.accent}88)` }}>
        <circle cx={540} cy={800} r={R} fill="#fff" stroke={C.ink} strokeWidth={6} />
        <circle cx={540} cy={800} r={R - 30} fill="none" stroke="rgba(0,0,0,.07)" strokeWidth={34} />
        <circle cx={540} cy={800} r={R - 30} fill="none" stroke={T.accent} strokeWidth={34} strokeLinecap="round" strokeDasharray={2 * Math.PI * (R - 30)} strokeDashoffset={2 * Math.PI * (R - 30) * (1 - ring)} transform="rotate(-90 540 800)" />
        <circle cx={540} cy={800} r={110 + 80 * breath} fill={T.accent} opacity={0.18 + 0.12 * breath} />
        <text x={540} y={800} dy={60} textAnchor="middle" fontFamily={HEAD} fontWeight={800} fontSize={190} fill={C.ink} stroke="none">{f >= TWO ? n : "2"}</text>
        <circle cx={540} cy={800} r={R + 40} fill="none" stroke="#fff" strokeWidth={4} strokeDasharray="6 22" opacity={0.4} transform={`rotate(${f * 0.6} 540 800)`} />
      </svg>
      <div style={{ position: "absolute", top: 1105, left: 0, right: 0, textAlign: "center", fontFamily: HEAD, fontWeight: 800, fontSize: 104, letterSpacing: "0.06em", color: "#fff", ...glowText(), transform: `scale(${lp})`, opacity: f < W(34) ? 0 : 1 }}>{label}</div>
      {/* the reply that finally gets sent */}
      {f >= THANK - 2 && (
        <div style={{ position: "absolute", top: 1290, right: 70, display: "flex", flexDirection: "column", alignItems: "flex-end", transform: `translateY(${(1 - bubble) * 160}px) scale(${0.6 + 0.4 * bubble})`, transformOrigin: "100% 100%", opacity: Math.min(1, bubble * 2) }}>
          <div style={{ padding: "30px 46px", borderRadius: "44px 44px 10px 44px", background: C.blue, color: "#fff", fontFamily: UI, fontWeight: 600, fontSize: 58, boxShadow: "0 18px 40px rgba(45,108,223,.35)" }}>Thank you! 😊</div>
          <div style={{ marginTop: 12, fontFamily: UI, fontWeight: 600, fontSize: 28, color: T.accent, opacity: lerp(f, THANK + 10, THANK + 16, 0, 1) }}>Delivered ✓✓</div>
        </div>
      )}
      <Burst x={760} y={1340} at={THANK + 2} n={18} dist={300} />
      <HostIn x={500} y={1700} at={W(34)} mood={f >= THANK ? "wink" : "happy"} leftArm={30 + 50 * breath} rightArm={30 + 50 * breath} look={0.5} glow />
      <Brain x={200} y={1600} scale={1.05} mood={f >= THANK ? "happy" : "neutral"} at={BREATHE - 4} leftArm={f >= THANK ? 150 : 30} rightArm={f >= THANK ? 150 : 30} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 4. THE QUESTION */
export const Question: React.FC = () => {
  const f = useCurrentFrame();
  const at = [43, 44, 45, 46, 47, 48, 49, 50, 51, 52].map(W);
  const slots = [[70, 760, -4], [570, 740, 3], [70, 1030, 3], [570, 1010, -3], [70, 1300, -2], [570, 1280, 4]];
  return (
    <AbsoluteFill>
      <Night glows={[[860, 380, "#7b5cff"], [260, 1300, T.accent]]} />
      <div style={{ position: "absolute", top: 230, left: 50, right: 50, ...glowText() }}>
        <Rise text="Want to understand why your brain does things like this?" at={at} size={100} color="#fff" font={HEAD} highlight={{ why: T.accent, brain: C.pink }} />
      </div>
      {slots.map(([x, y, r], i) => {
        const p = pop(f, W(45) + i * 5, { damping: 13 });
        const drift = lerp(f, W(45), CUT(53), 0, -40, (v) => v);
        return (
          <div key={i} style={{ position: "absolute", left: x, top: y + drift + (1 - p) * 120, width: 440, height: 248, borderRadius: 20, overflow: "hidden", border: "7px solid #fff", boxShadow: `0 0 44px ${T.accent}66`, transform: `rotate(${r}deg) scale(${0.6 + 0.4 * p})`, opacity: f < W(45) + i * 5 ? 0 : Math.min(1, p * 1.5) }}>
            <Img src={THUMBS[i]} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 5. BRAND */
export const Brand: React.FC = () => {
  const f = useCurrentFrame();
  const FOLLOW = W(53);
  const logo = lerp(f, FOLLOW, FOLLOW + 8, 2.6, 1);
  const lo = lerp(f, FOLLOW - 1, FOLLOW + 3, 0, 1);
  const btn = pop(f, FOLLOW + 6);
  const PRESS = FOLLOW + 26;
  const pressed = f >= PRESS + 2;
  const cx = lerp(f, FOLLOW + 10, PRESS - 2, 980, 620);
  const cy = lerp(f, FOLLOW + 10, PRESS - 2, 1500, 1005);
  const press = interpolate(f, [PRESS - 2, PRESS, PRESS + 4], [0, 1, 0], clamp);
  const underline = lerp(f, W(61), W(61) + 14, 0, 1);
  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      <Night glows={[[540, 470, T.accent], [540, 1550, "#ff5fa2"]]} />
      {/* a thin cyan light sweeps across the dark frame, then the name lands */}
      {f < FOLLOW + 2 && (
        <div style={{ position: "absolute", top: 0, bottom: 0, left: lerp(f, CUT(53), FOLLOW, -60, 1140, (x) => x), width: 10, background: "#bff6ff", boxShadow: `0 0 40px 18px ${T.accent}, 0 0 120px 40px ${T.accent}88` }} />
      )}
      <Ring x={540} y={480} at={FOLLOW} color={T.accent} size={1300} />
      <Burst x={540} y={480} at={FOLLOW} n={26} dist={560} />
      <Img src={LOGO} style={{ position: "absolute", left: 250, top: 170, width: 580, height: 580, transform: `scale(${logo})`, opacity: lo }} />
      <div style={{ position: "absolute", top: 760, left: 30, right: 30, ...glowText() }}>
        <Rise text="BAZINGA REALITY" at={[W(54), W(55)]} size={104} color="#fff" font={HEAD} letterSpacing={0.01} highlight={{ REALITY: T.accent }} />
      </div>
      {/* Instagram follow button */}
      <div style={{ position: "absolute", top: 940, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, transform: `scale(${btn})`, opacity: f < FOLLOW + 6 ? 0 : 1 }}>
        <div style={{ width: 440, height: 116, borderRadius: 30, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, fontFamily: UI, fontWeight: 700, fontSize: 50, color: pressed ? C.ink : "#fff", background: pressed ? "#f1f1f3" : "linear-gradient(90deg, #f58529 0%, #dd2a7b 50%, #8134af 100%)", border: "5px solid #fff", transform: `scale(${1 - press * 0.07})` }}>
          {pressed ? "Following ✓" : "Follow"}
        </div>
        <div style={{ fontFamily: UI, fontWeight: 600, fontSize: 38, color: "#fff" }}>{IG_HANDLE}</div>
      </div>
      <Ripple x={540} y={998} at={PRESS} color={T.accent} size={420} />
      {f >= FOLLOW + 10 && f < PRESS + 22 && <Cursor x={cx} y={cy} press={press} scale={1.3} />}
      {/* tagline */}
      <div style={{ position: "absolute", top: 1170, left: 40, right: 40, ...glowText() }}>
        <Rise text="Real science." at={[W(57), W(58)]} size={118} color="#fff" font={HEAD} />
        <Rise text="Ridiculous drawings." at={[W(60), W(61)]} size={94} color={T.alt || T.accent} font={HEAD} />
      </div>
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <path d="M 130 1420 Q 290 1395 450 1418 T 770 1416 T 950 1410" fill="none" stroke={T.alts ? "#ff5fa2" : "#fff"} strokeWidth={16} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - underline)} />
      </svg>
      <Flash at={FOLLOW} len={8} />
    </AbsoluteFill>
  );
};

/* ------------------------------------------------------------------ 6. CTA */
export const Subscribe: React.FC = () => {
  const f = useCurrentFrame();
  const SUB = W(63);
  const PRESS = SUB + 6;
  const pressed = f >= PRESS + 2;
  const IN = W(62) - 8; // same as CUTS.cta in Promo.tsx
  const card = pop(f, IN + 2, { damping: 14 });
  const cx = lerp(f, IN + 5, PRESS - 2, 1000, 650);
  const cy = lerp(f, IN + 5, PRESS - 2, 1450, 915);
  const press = interpolate(f, [PRESS - 2, PRESS, PRESS + 4], [0, 1, 0], clamp);
  const bell = f > PRESS + 8 ? Math.sin((f - PRESS - 8) * 0.9) * 22 * Math.max(0, 1 - (f - PRESS - 8) / 30) : 0;
  const MORE = W(68);
  const THANKS = W(73);
  const strip = lerp(f, MORE - 4, MORE + 8, 0, 1);
  const scroll = (f - MORE) * 5;
  return (
    <AbsoluteFill>
      <Night glows={[[540, 720, "#ff3b3b"], [200, 1600, T.accent]]} />
      <div style={{ position: "absolute", top: 170, left: 40, right: 40, ...glowText() }}>
        <Rise text="Subscribe on YouTube" at={[W(63), W(63) + 4, W(66)]} size={112} color="#fff" font={HEAD} highlight={{ YouTube: "#ff4d4d" }} />
      </div>
      {/* YouTube channel card */}
      <div style={{ position: "absolute", top: 440, left: 90, width: 900, height: 560, borderRadius: 48, background: "#fff", border: "5px solid #fff", boxShadow: `0 0 70px ${T.accent}66`, transform: `scale(${card})`, display: "flex", flexDirection: "column", alignItems: "center" }}>
        <div style={{ position: "absolute", top: 34, left: 40, display: "flex", alignItems: "center", gap: 12, fontFamily: UI, fontWeight: 700, fontSize: 32, color: C.ink }}>
          <svg width={58} height={40} viewBox="0 0 58 40"><rect width={58} height={40} rx={11} fill="#ff0000" /><path d="M23 11 L39 20 L23 29 Z" fill="#fff" /></svg>
          YouTube
        </div>
        <div style={{ marginTop: 70, width: 200, height: 200, borderRadius: "50%", background: "#fff", border: `4px solid ${C.line}`, overflow: "hidden" }}>
          <Img src={LOGO} style={{ width: "100%", height: "100%" }} />
        </div>
        <div style={{ marginTop: 14, fontFamily: HEAD, fontWeight: 800, fontSize: 72, lineHeight: 1, color: C.ink }}>Bazinga Reality</div>
        <div style={{ marginTop: 8, fontFamily: UI, fontWeight: 500, fontSize: 34, color: C.muted }}>{YT_HANDLE}</div>
        <div style={{ marginTop: 24, width: 520, height: 116, borderRadius: 58, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontFamily: UI, fontWeight: 700, fontSize: 52, background: pressed ? "#f1f1f3" : C.red, color: pressed ? C.ink : "#fff", transform: `scale(${1 - press * 0.07})` }}>
          {pressed && (
            <svg width={52} height={52} viewBox="0 0 24 24" style={{ transform: `rotate(${bell}deg)`, transformOrigin: "50% 10%" }}>
              <path d="M12 2a6 6 0 0 0-6 6v4l-2 3h16l-2-3V8a6 6 0 0 0-6-6Z" fill={C.ink} />
              <circle cx={12} cy={19} r={2.4} fill={C.ink} />
            </svg>
          )}
          {pressed ? "Subscribed" : "Subscribe"}
        </div>
      </div>
      <Ripple x={540} y={922} at={PRESS} color={C.red} size={460} />
      <Burst x={540} y={922} at={PRESS + 1} n={22} dist={420} />
      {f >= IN + 5 && f < PRESS + 24 && <Cursor x={cx} y={cy} press={press} scale={1.3} />}
      {/* more episodes */}
      <div style={{ position: "absolute", top: 1070, left: 0, right: 0, height: 240, overflow: "hidden", opacity: strip }}>
        <div style={{ display: "flex", gap: 26, transform: `translateX(${60 - scroll}px)` }}>
          {[...THUMBS, ...THUMBS].map((src, i) => (
            <div key={i} style={{ flexShrink: 0, width: 400, height: 225, borderRadius: 18, overflow: "hidden", border: "5px solid #fff", boxShadow: `0 0 30px ${T.accent}55` }}>
              <Img src={src} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          ))}
        </div>
      </div>
      <div style={{ position: "absolute", top: 1340, left: 380, right: 50, ...glowText() }}>
        <Rise text="More episodes of reality." at={[W(69), W(70), W(71), W(72)]} size={84} color="#fff" font={HEAD} align="left" highlight={{ reality: T.accent }} />
      </div>
      {/* "Thank you so much, for watching." */}
      {f >= THANKS - 4 && (
        <>
          <AbsoluteFill style={{ opacity: lerp(f, THANKS - 4, THANKS + 8, 0, 1) }}>
            <Night glows={[[540, 760, T.accent], [540, 1500, "#ff5fa2"]]} />
          </AbsoluteFill>
          <div style={{ position: "absolute", top: 560, left: 50, right: 50, ...glowText() }}>
            <Rise text="Thank you" at={[W(73), W(74)]} size={170} color={T.accent} font={HEAD} />
            <Rise text="for watching!" at={[W(77), W(78)]} size={110} color="#fff" font={HEAD} />
          </div>
          <Burst x={540} y={700} at={THANKS + 2} n={24} dist={520} />
          <div style={{ position: "absolute", top: 900, left: 0, right: 0, textAlign: "center", fontSize: 130, transform: `scale(${pop(f, W(76), { damping: 9 })})`, opacity: f < W(76) ? 0 : 1 }}>💛</div>
        </>
      )}
      {/* the host presents the button, then waves goodbye */}
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <defs><radialGradient id="ctaHostGlow"><stop offset="0%" stopColor="#fff" stopOpacity={0.85} /><stop offset="70%" stopColor="#fff" stopOpacity={0.5} /><stop offset="100%" stopColor="#fff" stopOpacity={0} /></radialGradient></defs>
        <ellipse cx={200} cy={1660 - 300 * 0.72} rx={300 * 0.72} ry={380 * 0.72} fill="url(#ctaHostGlow)" />
        <Host x={200} y={1660} scale={0.72} mood="happy" talk={talkAt(f)} pose="free" leftArm={35} rightArm={f >= THANKS ? 100 + Math.sin((f - THANKS) * 0.45) * 18 : 105} pointer="none" look={0.6} blink={f % 97 < 4} />
      </svg>
    </AbsoluteFill>
  );
};
