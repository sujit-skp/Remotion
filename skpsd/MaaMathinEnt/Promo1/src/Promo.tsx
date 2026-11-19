import React from "react";
import { AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing } from "remotion";
import { loadFont } from "@remotion/google-fonts/Baloo2";
import SHOTS from "./shots.json";
import ASSETS from "./assets.json";

const { fontFamily } = loadFont("normal", { weights: ["600", "700", "800"], subsets: ["devanagari", "latin"] });
export const FPS = 30;
export const W = 1080;
export const H = 1920;
export const TOTAL = Math.ceil(SHOTS.total * FPS);
const f = (s: number) => Math.round(s * FPS);
const OVER = 6; // frames a shot starts before its cut (the transition overlaps the previous shot)

type Text = { t: number; to?: number; style: string; text: string; times?: number[] };
type Shot = { from: number; to: number; img: string; enter: string; kb?: string; garland?: boolean; dim?: number; blur?: number; overlay?: string; overlayAt?: number; texts?: Text[] };
const isVideo = (img: string) => img.startsWith("v-");

const GOLD = "linear-gradient(180deg,#FFF6C8 0%,#FFD54A 38%,#F2A20C 70%,#B86A00 100%)";
const MAROON = "#6E0A12";
const RED = "linear-gradient(180deg,#E8262C 0%,#B0101A 100%)";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const src = (img: string) => {
  const a = (ASSETS as Record<string, string>)[img];
  if (!a) throw new Error(`no asset for ${img} (run prep.py)`);
  return staticFile(a);
};

// ---------- background (still with Ken Burns, or clip)
const Bg: React.FC<{ s: Shot; dur: number }> = ({ s, dur }) => {
  const fr = useCurrentFrame();
  const p = fr / Math.max(1, dur);
  const kb = s.kb ?? "in";
  const scale = kb === "out" ? 1.16 - 0.1 * p : 1.04 + 0.1 * p;
  const dx = kb === "right" ? -40 + 80 * p : kb === "left" ? 40 - 80 * p : 0;
  const style: React.CSSProperties = { width: "100%", height: "100%", objectFit: "cover", transform: `translateX(${dx}px) scale(${scale})`, filter: s.blur ? `blur(${s.blur}px)` : undefined };
  const isVid = isVideo(s.img);
  return (
    <AbsoluteFill style={{ backgroundColor: "#200406", overflow: "hidden" }}>
      {isVid ? <OffthreadVideo src={src(s.img)} muted style={style} /> : <Img src={src(s.img)} style={style} />}
      {s.dim ? <AbsoluteFill style={{ backgroundColor: `rgba(25,4,6,${s.dim})` }} /> : null}
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,2,4,0.55) 100%)" }} />
    </AbsoluteFill>
  );
};

// ---------- enter transitions (frame 0 = OVER frames before the cut)
const Enter: React.FC<{ type: string; children: React.ReactNode }> = ({ type, children }) => {
  const fr = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sp = spring({ frame: fr, fps, config: { damping: 18, stiffness: 140, mass: 0.7 } });
  let style: React.CSSProperties = {};
  let over: React.ReactNode = null;
  if (type === "fade") style = { opacity: interpolate(fr, [0, 18], [0, 1], clamp) };
  if (type === "swipe") {
    const x = interpolate(sp, [0, 1], [W, 0]);
    style = { transform: `translateX(${x}px)`, filter: `blur(${Math.min(18, Math.abs(x) / 40)}px)` };
  }
  if (type === "zoom") style = { opacity: interpolate(fr, [0, 8], [0, 1], clamp), transform: `scale(${interpolate(sp, [0, 1], [1.4, 1])})` };
  if (type === "flash" || type === "slam" || type === "magic") {
    style = { opacity: interpolate(fr, [0, 4], [0, 1], clamp), transform: `scale(${interpolate(sp, [0, 1], [type === "slam" ? 1.45 : 1.12, 1])})` };
    const peak = type === "magic" ? 0.95 : 0.85;
    over = <AbsoluteFill style={{ backgroundColor: type === "magic" ? "#FFF3C4" : "white", opacity: interpolate(fr, [OVER - 2, OVER, OVER + 9], [0, peak, 0], clamp) }} />;
  }
  if (type === "dark") style = { opacity: interpolate(fr, [OVER, OVER + 16], [0, 1], clamp) };
  const shake = type === "slam" ? Math.sin(fr * 2.1) * interpolate(fr, [OVER, OVER + 12], [14, 0], clamp) : 0;
  return (
    <AbsoluteFill style={{ backgroundColor: type === "dark" ? "black" : undefined }}>
      <AbsoluteFill style={{ ...style, translate: `${shake}px ${-shake / 2}px` }}>{children}</AbsoluteFill>
      {over}
    </AbsoluteFill>
  );
};

// ---------- decoration
const Sparkles: React.FC<{ n?: number; seed: string }> = ({ n = 28, seed }) => {
  const fr = useCurrentFrame();
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {Array.from({ length: n }).map((_, i) => {
        const x = random(`${seed}x${i}`) * W, y0 = random(`${seed}y${i}`) * H;
        const ph = random(`${seed}p${i}`) * 60, sz = 10 + random(`${seed}s${i}`) * 26;
        const tw = Math.max(0, Math.sin(((fr + ph) / 22) * Math.PI));
        const y = y0 - fr * (0.6 + random(`${seed}v${i}`));
        return (
          <svg key={i} width={sz} height={sz} viewBox="-10 -10 20 20" style={{ position: "absolute", left: x, top: ((y % H) + H) % H, opacity: tw, filter: "drop-shadow(0 0 6px #FFD54A)" }}>
            <path d="M0 -10 Q1.5 -1.5 10 0 Q1.5 1.5 0 10 Q-1.5 1.5 -10 0 Q-1.5 -1.5 0 -10Z" fill="#FFF1A8" />
          </svg>
        );
      })}
    </AbsoluteFill>
  );
};

const Garland: React.FC = () => {
  const fr = useCurrentFrame();
  const sway = Math.sin(fr / 25) * 6;
  const flowers: React.ReactNode[] = [];
  // two drapes across the top + a hanging strand at each side
  [[0, 540], [540, 1080]].forEach(([a, b], k) => {
    for (let i = 0; i <= 18; i++) {
      const u = i / 18, x = a + (b - a) * u, y = 18 + Math.sin(u * Math.PI) * (70 + sway);
      flowers.push(<circle key={`d${k}${i}`} cx={x} cy={y} r={19} fill={i % 2 ? "#FF8A00" : "#FFC21A"} stroke="#C25E00" strokeWidth={2} />);
    }
  });
  [40, 1040].forEach((x, k) => {
    for (let i = 0; i < 9; i++) flowers.push(<circle key={`h${k}${i}`} cx={x + Math.sin(fr / 20 + i / 3) * 3} cy={30 + i * 34} r={17} fill={i % 2 ? "#FFC21A" : "#FF8A00"} stroke="#C25E00" strokeWidth={2} />);
  });
  return <svg width={W} height={360} style={{ position: "absolute", top: 0, left: 0, filter: "drop-shadow(0 6px 8px rgba(0,0,0,0.45))" }}>{flowers}</svg>;
};

// ---------- text
const pop = (fr: number, fps: number, delay = 0) => spring({ frame: fr - delay, fps, config: { damping: 13, stiffness: 160, mass: 0.6 } });

const Head: React.FC<{ text: string }> = ({ text }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig(); const s = pop(fr, fps);
  return (
    <div style={{ position: "absolute", top: 210, left: 60, right: 60, display: "flex", justifyContent: "center" }}>
      <div style={{ transform: `scale(${interpolate(s, [0, 1], [0.5, 1])})`, opacity: interpolate(fr, [0, 4], [0, 1], clamp), background: RED, border: "6px solid #FFD54A", borderRadius: 34, padding: "14px 44px 6px", boxShadow: "0 14px 30px rgba(0,0,0,0.5)", fontFamily, fontWeight: 800, fontSize: 84, lineHeight: 1.25, color: "white", textAlign: "center", textShadow: "0 4px 0 #5a0008", textWrap: "balance" } as React.CSSProperties}>{text}</div>
    </div>
  );
};

const Pill: React.FC<{ text: string; y: number; size?: number; delay?: number }> = ({ text, y, size = 66, delay = 0 }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig(); const s = pop(fr, fps, delay);
  return (
    <div style={{ position: "absolute", top: y, left: 40, right: 40, display: "flex", justifyContent: "center", transform: `translateY(${interpolate(s, [0, 1], [140, 0])}px)`, opacity: interpolate(s, [0, 0.3], [0, 1], clamp) }}>
      <div style={{ background: GOLD, border: `5px solid ${MAROON}`, borderRadius: 999, padding: "8px 46px 0", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.3, color: MAROON, boxShadow: "0 12px 26px rgba(0,0,0,0.5)", textAlign: "center", textWrap: "balance" } as React.CSSProperties}>{text}</div>
    </div>
  );
};

const GoldText: React.FC<{ size: number; children: React.ReactNode }> = ({ size, children }) => (
  <div style={{ position: "relative", fontFamily, fontWeight: 800, fontSize: size, lineHeight: 1.22, textAlign: "center" }}>
    <div style={{ position: "absolute", inset: 0, color: MAROON, WebkitTextStroke: `${size / 6}px ${MAROON}`, filter: "drop-shadow(0 10px 14px rgba(0,0,0,0.6))" }}>{children}</div>
    <div style={{ position: "relative", backgroundImage: GOLD, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{children}</div>
  </div>
);

const Name: React.FC<{ text: string }> = ({ text }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: fr, fps, config: { damping: 11, stiffness: 120, mass: 0.8 } });
  const [a, b] = text.split("|");
  const shine = interpolate(fr, [8, 40], [-60, 160], clamp);
  return (
    <div style={{ position: "absolute", top: 560, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", transform: `scale(${interpolate(s, [0, 1], [2.2, 1])})`, opacity: interpolate(fr, [0, 5], [0, 1], clamp) }}>
      <div style={{ position: "absolute", top: -60, width: 980, height: 520, background: "radial-gradient(ellipse, rgba(255,200,60,0.45) 0%, rgba(255,160,0,0) 65%)" }} />
      <GoldText size={170}>{a}</GoldText>
      <div style={{ marginTop: -10 }}><GoldText size={120}>{b}</GoldText></div>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(105deg, rgba(255,255,255,0) ${shine - 12}%, rgba(255,255,255,0.55) ${shine}%, rgba(255,255,255,0) ${shine + 12}%)`, mixBlendMode: "overlay" }} />
    </div>
  );
};

const Tag: React.FC<{ text: string; y: number }> = ({ text, y }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig(); const s = pop(fr, fps);
  return (
    <div style={{ position: "absolute", top: y, left: 50, right: 50, display: "flex", justifyContent: "center", opacity: interpolate(s, [0, 0.4], [0, 1], clamp), transform: `scale(${interpolate(s, [0, 1], [0.7, 1])})` }}>
      <div style={{ background: RED, border: "5px solid #FFD54A", borderRadius: 22, padding: "10px 40px 2px", fontFamily, fontWeight: 800, fontSize: 70, color: "white", textAlign: "center", boxShadow: "0 12px 26px rgba(0,0,0,0.5)" }}>{text}</div>
    </div>
  );
};

const Seal: React.FC<{ text: string }> = ({ text }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: fr, fps, config: { damping: 10, stiffness: 200, mass: 0.6 } });
  return (
    <div style={{ position: "absolute", top: 1300, left: 560, width: 460, height: 460, borderRadius: "50%", background: "radial-gradient(circle at 40% 35%, #F0303A, #A10E18 70%)", border: "14px solid #FFD54A", boxShadow: "0 0 0 8px #A10E18, 0 18px 40px rgba(0,0,0,0.6)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", transform: `scale(${interpolate(s, [0, 1], [2.4, 1])}) rotate(${interpolate(s, [0, 1], [-30, -10])}deg)`, opacity: interpolate(fr, [0, 3], [0, 1], clamp) }}>
      {text.split("|").map((l, i) => <div key={i} style={{ fontFamily, fontWeight: 800, fontSize: i === 1 ? 84 : 66, lineHeight: 1.12, color: i === 1 ? "#FFE680" : "white", textShadow: "0 4px 0 #5a0008" }}>{l}</div>)}
    </div>
  );
};

const Pin: React.FC = () => (
  <svg width={150} height={190} viewBox="0 0 30 38"><path d="M15 0C7 0 1 6 1 14c0 10 14 24 14 24s14-14 14-24C29 6 23 0 15 0z" fill="#E8262C" stroke="#7a0008" strokeWidth={1.2} /><circle cx={15} cy={14} r={5.5} fill="white" /></svg>
);

const Address: React.FC<{ text: string }> = ({ text }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const drop = spring({ frame: fr, fps, config: { damping: 9, stiffness: 150 } });
  const lines = text.split("|");
  const lineAt = [0, f(44.09 - 42.18), f(45.39 - 42.18)];
  return (
    <>
      <div style={{ position: "absolute", top: interpolate(drop, [0, 1], [-200, 560]), left: W / 2 - 75 }}><Pin /></div>
      <div style={{ position: "absolute", top: 1020, left: 60, right: 60, background: "rgba(255,250,235,0.96)", border: "6px solid #FFD54A", borderRadius: 36, padding: "26px 30px 14px", boxShadow: "0 18px 40px rgba(0,0,0,0.55)", opacity: interpolate(fr, [4, 12], [0, 1], clamp) }}>
        {lines.map((l, i) => {
          const s = pop(fr, fps, lineAt[i] ?? 0);
          return <div key={i} style={{ fontFamily, fontWeight: 800, fontSize: i === 2 ? 80 : 68, lineHeight: 1.3, color: i === 2 ? "#B0101A" : MAROON, textAlign: "center", opacity: interpolate(s, [0, 0.3], [0, 1], clamp), transform: `translateY(${interpolate(s, [0, 1], [40, 0])}px)` }}>{l}</div>;
        })}
      </div>
    </>
  );
};

const Phone: React.FC = () => {
  const fr = useCurrentFrame();
  const r = Math.sin(fr * 1.6) * (fr % 40 < 18 ? 14 : 0);
  return (
    <svg width={190} height={190} viewBox="0 0 24 24" style={{ transform: `rotate(${r}deg)`, filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.5))" }}>
      <circle cx={12} cy={12} r={12} fill="#1DB954" />
      <path d="M8.2 6.2c.4-.4 1-.4 1.3 0l1.3 1.7c.3.4.3 1-.1 1.3l-.8.7c.6 1.3 1.6 2.3 2.9 2.9l.7-.8c.3-.4.9-.4 1.3-.1l1.7 1.3c.4.3.4.9 0 1.3l-1 1c-.7.7-1.8.9-2.7.4-2.5-1.3-4.5-3.3-5.8-5.8-.5-.9-.3-2 .4-2.7z" fill="white" />
    </svg>
  );
};

const Digits: React.FC<{ text: string; times: number[]; t0: number }> = ({ text, times, t0 }) => {
  const fr = useCurrentFrame(); const { fps } = useVideoConfig();
  const groups = text.split("|");
  return (
    <div style={{ position: "absolute", top: 880, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 26 }}>
      {groups.map((g, i) => {
        const s = pop(fr, fps, f(times[i] - t0));
        return <div key={i} style={{ opacity: interpolate(s, [0, 0.3], [0, 1], clamp), transform: `scale(${interpolate(s, [0, 1], [1.8, 1])})` }}><GoldText size={148}>{g}</GoldText></div>;
      })}
    </div>
  );
};

const Footer: React.FC<{ text: string }> = ({ text }) => {
  const fr = useCurrentFrame();
  const [a, b] = text.split("|");
  return (
    <div style={{ position: "absolute", top: 1440, left: 50, right: 50, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: interpolate(fr, [0, 12], [0, 1], clamp), transform: `translateY(${interpolate(fr, [0, 12], [40, 0], clamp)}px)` }}>
      <div style={{ background: GOLD, border: `5px solid ${MAROON}`, borderRadius: 999, padding: "6px 44px 0", fontFamily, fontWeight: 800, fontSize: 82, color: MAROON }}>{a}</div>
      <div style={{ background: "rgba(40,4,8,0.82)", borderRadius: 24, padding: "12px 30px 6px", fontFamily, fontWeight: 700, fontSize: 46, lineHeight: 1.3, color: "white", textAlign: "center" }}>{b}</div>
    </div>
  );
};

const TextItem: React.FC<{ t: Text; shot: Shot; idx: number; listIdx: number }> = ({ t, shot, listIdx }) => {
  switch (t.style) {
    case "head": return <Head text={t.text} />;
    case "label": return <Pill text={t.text} y={1560} />;
    case "list": return <Pill text={t.text} y={1180 + listIdx * 132} size={58} />;
    case "name": return <Name text={t.text} />;
    case "tag": return <Tag text={t.text} y={(shot.texts ?? []).some((x) => x.style === "digits") ? 650 : 1060} />;
    case "seal": return <Seal text={t.text} />;
    case "address": return <Address text={t.text} />;
    case "digits": return <Digits text={t.text} times={t.times ?? [t.t]} t0={t.t} />;
    case "footer": return <Footer text={t.text} />;
    default: return null;
  }
};

const ShotView: React.FC<{ s: Shot }> = ({ s }) => {
  const start = f(s.from) - (s.from > 0 ? OVER : 0);
  const end = f(s.to);
  const texts = s.texts ?? [];
  let li = 0;
  return (
    <Sequence from={start} durationInFrames={end - start + OVER}>
      <Enter type={s.enter}>
        <Bg s={s} dur={end - start + OVER} />
        {s.garland ? <Garland /> : null}
        {s.enter === "magic" || s.enter === "slam" || s.garland ? <Sparkles seed={`${s.from}`} /> : null}
        {s.overlay ? (
          <Sequence from={f(s.overlayAt ?? s.from) - start}>
            <AbsoluteFill style={{ mixBlendMode: "screen", opacity: 0.85 }}><OffthreadVideo src={src(s.overlay)} muted style={{ width: "100%", height: "100%", objectFit: "cover" }} /></AbsoluteFill>
          </Sequence>
        ) : null}
        {texts.some((t) => t.style === "digits") ? (
          <Sequence from={f(46.86) - start}><div style={{ position: "absolute", top: 440, left: W / 2 - 95 }}><Phone /></div></Sequence>
        ) : null}
        {texts.map((t, i) => {
          const from = f(t.t) - start;
          const dur = (t.to ? f(t.to) : end + OVER) - f(t.t);
          const listIdx = t.style === "list" ? li++ : 0;
          return (
            <Sequence key={i} from={from} durationInFrames={Math.max(1, dur)}>
              <TextItem t={t as Text} shot={s} idx={i} listIdx={listIdx} />
            </Sequence>
          );
        })}
      </Enter>
    </Sequence>
  );
};

export const Promo: React.FC = () => {
  const fr = useCurrentFrame();
  const fadeOut = interpolate(fr, [TOTAL - 24, TOTAL - 1], [0, 1], clamp);
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      {(SHOTS.shots as Shot[]).map((s, i) => <ShotView key={i} s={s} />)}
      <AbsoluteFill style={{ backgroundColor: "black", opacity: fadeOut, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
