// Publisher promo ad (~57 s): SaaS launch-ad style (kinetic type, clay pills, real app screens on tilted cards),
// structured after the NullMotion "SaaS · Launch sequence" reference: hook → problem → reveal → features → end card.
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile, useVideoConfig } from "remotion";
import {
  At,
  BrowserFrame,
  C,
  CLAY,
  Crop,
  Cursor,
  ease,
  IconCaption,
  IconCheck,
  IconFolder,
  IconImage,
  IconMoon,
  IconPause,
  IconRefresh,
  IconTag,
  IconText,
  IconTitle,
  Logo,
  MONO,
  Pill,
  type Platform,
  PlatformGlyph,
  SANS,
  Scene,
  Tile,
  usePop,
  useT,
  Words,
} from "./ui";
import { at, SPEECH, VO_END } from "./words";

export const PROMO_SECONDS = 57;

// Word anchors (every beat lands on its spoken word).
const T = {
  finished: at("finished"),
  video1: at("video", 0),
  nice: at("nice"),
  now: at("now"),
  upload: at("upload"),
  yt1: at("youtube"),
  ig1: at("instagram"),
  fb1: at("facebook"),
  tt1: at("tiktok"),
  titles1: at("titles"),
  tags1: at("tags"),
  thumbs1: at("thumbnails"),
  captions: at("captions"),
  four: at("four"),
  tabs: at("tabs"),
  one: at("one", 15),
  long: at("long"),
  evening: at("evening"),
  meet: at("meet"),
  publisher1: at("publisher", 16),
  finds: at("finds"),
  render: at("render"),
  watching: at("watching"),
  newOnes: at("new"),
  matched: at("matched"),
  pkg: at("package"),
  titles2: at("titles", 25),
  desc: at("description"),
  tags2: at("tags", 26),
  thumbs2: at("thumbnails", 27),
  filled: at("filled"),
  check: at("check"),
  click: at("click"),
  once: at("once"),
  uploads: at("uploads"),
  chunks: at("chunks"),
  stopped: at("stopped"),
  restart: at("restart"),
  line: at("line"),
  shorts: at("shorts"),
  aDay: at("day"),
  single: at("single"),
  step: at("step"),
  yt2: at("youtube", 40),
  ig2: at("instagram", 40),
  fb2: at("facebook", 40),
  tt2: at("tiktok", 40),
  place: at("one place"), // Azure timed "One place." as one token
  runs: at("runs"),
  computer: at("computer"),
  encrypted: at("encrypted"),
  publisher2: at("publisher", 49),
  make: at("make"),
  rest: at("rest"),
};

// Scene windows (each overlaps the next by 0.4 s for the blur crossfade).
const S = {
  done: [0, T.now + 0.15],
  upload: [T.now - 0.3, T.titles1 - 0.2],
  chaos: [T.titles1 - 0.6, T.meet - 0.05],
  reveal: [T.meet - 0.45, T.finds - 0.15],
  library: [T.finds - 0.55, T.matched - 0.15],
  pkg: [T.matched - 0.55, T.check - 0.1],
  click: [T.check - 0.5, T.uploads - 0.05],
  chunks: [T.uploads - 0.45, T.line + 0.35],
  schedule: [T.line - 0.05, T.yt2 - 0.1],
  hub: [T.yt2 - 0.5, T.runs - 0.2],
  local: [T.runs - 0.6, T.publisher2 - 0.05],
  end: [T.publisher2 - 0.45, PROMO_SECONDS + 1],
} as const;

/* ---------- background: soft moving blobs; navy for the "long evening", the reveal and the end card ---------- */
const Background: React.FC = () => {
  const t = useT();
  const dark = Math.max(
    ease(t, T.long - 0.2, T.evening + 0.3) * (1 - ease(t, T.finds - 0.6, T.finds - 0.1)),
    ease(t, T.publisher2 - 0.5, T.publisher2),
  );
  const blob = (x: number, y: number, r: number, c: string, sp: number) => (
    <div
      style={{
        position: "absolute",
        left: x + Math.sin(t * sp) * 90 - r,
        top: y + Math.cos(t * sp * 0.8) * 60 - r,
        width: r * 2,
        height: r * 2,
        borderRadius: r,
        background: `radial-gradient(circle, ${c} 0%, transparent 68%)`,
      }}
    />
  );
  return (
    <AbsoluteFill style={{ background: C.paper, overflow: "hidden" }}>
      {blob(260, 180, 620, "rgba(233,162,165,.75)", 0.35)}
      {blob(1650, 900, 700, "rgba(251,214,196,.85)", 0.28)}
      {blob(1500, 120, 520, "rgba(214,223,240,.9)", 0.4)}
      {blob(420, 980, 480, "rgba(219,128,132,.35)", 0.3)}
      <AbsoluteFill style={{ background: C.navy, opacity: dark }}>
        {blob(1500, 250, 700, "rgba(219,128,132,.30)", 0.3)}
        {blob(300, 900, 600, "rgba(143,161,177,.25)", 0.35)}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 1. "You finished the video. Nice." ---------- */
const Done: React.FC = () => {
  const t = useT();
  const card = usePop(0.05);
  const prog = interpolate(t, [0.2, T.video1 + 0.3], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const nice = usePop(T.nice - 0.05, 10);
  const doneP = prog >= 100;
  return (
    <>
      <At x={960} y={190}>
        <Words size={84} words={[["You", 0.03], ["finished", T.finished], ["the", T.finished + 0.3], ["video.", T.video1]]} />
      </At>
      <At x={960} y={590}>
        <div style={{ transform: `scale(${0.7 + 0.3 * card}) rotate(${(1 - card) * -4}deg)`, opacity: Math.min(1, card * 1.5) }}>
          <div style={{ width: 760, padding: 22, borderRadius: 34, background: "#fff", boxShadow: CLAY }}>
            <Crop src="youtube-panel.png" x={899} y={1075} w={754} h={422} width={716} style={{ borderRadius: 20 }} />
            <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 20, padding: "0 6px" }}>
              <div style={{ flex: 1, height: 16, borderRadius: 8, background: "#E9ECF2", overflow: "hidden" }}>
                <div style={{ width: `${prog}%`, height: "100%", borderRadius: 8, background: doneP ? C.green : C.coral }} />
              </div>
              <div style={{ fontFamily: MONO, fontSize: 26, color: doneP ? C.green : C.navy, width: 210, textAlign: "right" }}>
                {doneP ? "Rendered" : `Rendering ${Math.floor(prog)}%`}
              </div>
            </div>
          </div>
        </div>
      </At>
      <At x={1520} y={420}>
        <div style={{ transform: `scale(${nice}) rotate(${(1 - nice) * 20}deg)` }}>
          <Pill icon={<IconCheck size={44} color={C.green} />} bg={`linear-gradient(180deg,#3FB37F,${C.green})`} size={46}>
            Nice.
          </Pill>
        </div>
      </At>
    </>
  );
};

/* ---------- 2. "Now upload it. To YouTube. Instagram. Facebook. TikTok." ---------- */
const FloatTile: React.FC<{ p: Platform; t0: number; x: number; y: number; rot: number }> = ({ p, t0, x, y, rot }) => {
  const t = useT();
  const s = usePop(t0 - 0.05, 9);
  return (
    <At x={x} y={y + Math.sin(t * 1.6 + x) * 10}>
      <div style={{ transform: `scale(${s}) rotate(${rot * s}deg)` }}>
        <Tile p={p} size={190} />
      </div>
    </At>
  );
};
const Upload: React.FC = () => (
  <>
    <At x={960} y={540}>
      <Words size={110} words={[["Now", T.now], ["upload", T.upload], ["it.", T.upload + 0.4]]} />
    </At>
    <FloatTile p="youtube" t0={T.yt1} x={470} y={270} rot={-8} />
    <FloatTile p="instagram" t0={T.ig1} x={1450} y={260} rot={7} />
    <FloatTile p="facebook" t0={T.fb1} x={560} y={820} rot={6} />
    <FloatTile p="tiktok" t0={T.tt1} x={1390} y={810} rot={-6} />
  </>
);

/* ---------- 3. "Titles, tags, thumbnails, captions. Four tabs, one long evening." ---------- */
const Chip: React.FC<{ t0: number; x: number; y: number; rot: number; icon: React.ReactNode; label: string; size?: number }> = ({
  t0,
  x,
  y,
  rot,
  icon,
  label,
  size = 44,
}) => {
  const s = usePop(t0 - 0.05, 10);
  return (
    <At x={x} y={y}>
      <div style={{ transform: `scale(${s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2) }}>
        <Pill icon={icon} size={size}>
          {label}
        </Pill>
      </div>
    </At>
  );
};
const MiniWindow: React.FC<{ p: Platform; t0: number; x: number; y: number; rot: number }> = ({ p, t0, x, y, rot }) => {
  const s = usePop(t0, 14);
  const t = useT();
  const shake = Math.sin(t * 9 + x) * 2 * ease(t, t0, t0 + 0.4);
  return (
    <At x={x + (1 - s) * 400} y={y}>
      <div
        style={{
          width: 560,
          borderRadius: 20,
          background: "#fff",
          boxShadow: CLAY,
          overflow: "hidden",
          transform: `rotate(${rot + shake}deg)`,
          opacity: Math.min(1, s * 2),
        }}
      >
        <div style={{ height: 40, background: "#EEF0F4", display: "flex", alignItems: "center", gap: 8, padding: "0 14px" }}>
          {["#F26B6B", "#F5C451", "#5CC97B"].map((c) => (
            <div key={c} style={{ width: 11, height: 11, borderRadius: 6, background: c }} />
          ))}
          <div style={{ marginLeft: 14, height: 28, width: 150, borderRadius: "10px 10px 0 0", background: "#fff", display: "flex", alignItems: "center", gap: 8, padding: "0 10px", alignSelf: "flex-end" }}>
            <PlatformGlyph p={p} size={18} />
            <div style={{ height: 8, width: 80, borderRadius: 4, background: "#D7DCE5" }} />
          </div>
        </div>
        <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
          {[0.9, 0.6, 0.75].map((w, k) => (
            <div key={k} style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 70, height: 12, borderRadius: 6, background: "#C9D0DB" }} />
              <div style={{ flex: w, height: 40, borderRadius: 10, border: "2px solid #E3E7EE" }} />
            </div>
          ))}
        </div>
      </div>
    </At>
  );
};
const Chaos: React.FC = () => {
  const t = useT();
  const gone = ease(t, T.four - 0.2, T.four + 0.3); // chips fly up as the windows pile in
  const night = usePop(T.long - 0.1, 12);
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 1 - gone, transform: `translateY(${-gone * 120}px)` }}>
        <Chip t0={T.titles1} x={520} y={330} rot={-5} icon={<IconTitle size={40} />} label="Titles" />
        <Chip t0={T.tags1} x={1400} y={300} rot={4} icon={<IconTag size={40} />} label="Tags" />
        <Chip t0={T.thumbs1} x={640} y={720} rot={3} icon={<IconImage size={40} />} label="Thumbnails" />
        <Chip t0={T.captions} x={1330} y={760} rot={-4} icon={<IconCaption size={40} />} label="Captions" />
      </div>
      <MiniWindow p="youtube" t0={T.four} x={640} y={400} rot={-6} />
      <MiniWindow p="instagram" t0={T.four + 0.2} x={1260} y={360} rot={5} />
      <MiniWindow p="facebook" t0={T.tabs} x={760} y={700} rot={4} />
      <MiniWindow p="tiktok" t0={T.tabs + 0.25} x={1180} y={740} rot={-5} />
      <At x={960} y={540}>
        <div style={{ transform: `scale(${night})`, opacity: Math.min(1, night * 1.5) }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 26,
              padding: "26px 52px",
              borderRadius: 60,
              background: "rgba(35,49,74,.92)",
              boxShadow: "0 30px 60px -20px rgba(0,0,0,.6)",
              color: "#fff",
              fontFamily: SANS,
              fontWeight: 600,
              fontSize: 70,
              letterSpacing: -1.5,
            }}
          >
            <IconMoon size={70} color="#F5C451" />
            one long evening.
          </div>
        </div>
      </At>
    </>
  );
};

/* ---------- 4. "Meet Publisher." ---------- */
const Reveal: React.FC = () => {
  const t = useT();
  const logo = usePop(T.meet - 0.05, 11);
  const word = ease(t, T.publisher1 - 0.1, T.publisher1 + 0.45);
  const ring = ease(t, T.meet, T.meet + 1.1);
  return (
    <>
      <At x={960} y={430}>
        <div style={{ width: 300, height: 300, borderRadius: 150, border: `4px solid rgba(233,162,165,${0.8 * (1 - ring)})`, transform: `scale(${0.6 + ring * 1.8})` }} />
      </At>
      <At x={960} y={430}>
        <div style={{ transform: `scale(${logo}) rotate(${(1 - logo) * -25}deg)` }}>
          <Logo size={230} />
        </div>
      </At>
      <At x={960} y={250}>
        <Words size={46} weight={500} color={C.slate} words={[["Meet", T.meet]]} />
      </At>
      <At x={960} y={690}>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 150,
            letterSpacing: -5,
            color: "#fff",
            opacity: word,
            transform: `translateY(${(1 - word) * 40}px)`,
            filter: word < 1 ? `blur(${(1 - word) * 12}px)` : undefined,
          }}
        >
          Publisher
        </div>
      </At>
    </>
  );
};

/* ---------- 5. "It finds every video you render, and keeps watching your folders for new ones." ---------- */
const Library: React.FC = () => {
  const t = useT();
  const inP = ease(t, S.library[0], S.library[0] + 0.9);
  const drift = ease(t, S.library[0], S.library[1]);
  const watch = usePop(T.watching - 0.05, 11);
  const fresh = usePop(T.newOnes, 14);
  const pulse = 0.5 + 0.5 * Math.sin(t * 7);
  return (
    <>
      <At x={960} y={110}>
        <Words size={68} words={[["Every", T.finds], ["video", T.finds + 0.45], ["you", T.render - 0.1], ["render,", T.render], ["found.", T.render + 0.4]]} />
      </At>
      <At x={1010} y={630 + (1 - inP) * 300}>
        <div style={{ perspective: 2200 }}>
          <div style={{ transform: `rotateY(${-12 + drift * 6}deg) rotateX(${7 - drift * 2}deg) scale(${0.97 + drift * 0.03})`, opacity: inP }}>
            <BrowserFrame src="library.png" width={1180} />
          </div>
        </div>
      </At>
      <At x={330} y={470}>
        <div style={{ transform: `scale(${watch})`, opacity: Math.min(1, watch * 2) }}>
          <Pill
            size={34}
            bg="linear-gradient(180deg,#ffffff,#f1f3f7)"
            color={C.navy}
            icon={
              <div style={{ position: "relative", display: "flex" }}>
                <IconFolder size={36} color={C.navy} />
                <div style={{ position: "absolute", right: -6, top: -6, width: 16, height: 16, borderRadius: 8, background: "#3FB37F", boxShadow: `0 0 0 ${4 + pulse * 6}px rgba(63,179,127,${0.35 * (1 - pulse)})` }} />
              </div>
            }
          >
            Watching your folders
          </Pill>
        </div>
      </At>
      <At x={1010 + (1 - fresh) * 900} y={860}>
        <div style={{ position: "relative", borderRadius: 24, overflow: "visible", boxShadow: CLAY, opacity: Math.min(1, fresh * 2) }}>
          <Crop src="library.png" x={707} y={1656} w={2310} h={272} width={1080} style={{ borderRadius: 24, background: "#fff" }} />
          <div style={{ position: "absolute", left: -18, top: -22 }}>
            <Pill size={26}>New render</Pill>
          </div>
        </div>
      </At>
    </>
  );
};

/* ---------- 6. "Each video is matched with its package: titles, description, tags and thumbnails, filled in for you." ---------- */
const Package: React.FC = () => {
  const t = useT();
  const a = ease(t, S.pkg[0], S.pkg[0] + 0.9);
  const b = ease(t, S.pkg[0] + 0.25, S.pkg[0] + 1.15);
  const filled = usePop(T.filled - 0.05, 10);
  const glow = ease(t, T.filled - 0.1, T.filled + 0.3);
  return (
    <>
      <At x={960} y={100}>
        <Words size={62} words={[["Matched", T.matched], ["with", T.matched + 0.5], ["its", T.pkg - 0.15], ["Package.md", T.pkg]]} />
      </At>
      <div style={{ position: "absolute", left: 170, top: 215, perspective: 2000 }}>
        <div style={{ transform: `rotateY(${10 - a * 4}deg) translateY(${(1 - a) * 200}px)`, opacity: a, borderRadius: 28, overflow: "hidden", boxShadow: CLAY }}>
          <Crop src="youtube-panel.png" x={859} y={957} w={834} h={883} width={470} />
        </div>
      </div>
      <div style={{ position: "absolute", left: 900, top: 205, perspective: 2000 }}>
        <div style={{ position: "relative", transform: `rotateY(${-10 + b * 4}deg) translateY(${(1 - b) * 200}px)`, opacity: b }}>
          <div style={{ borderRadius: 28, overflow: "hidden", boxShadow: CLAY }}>
            <Crop src="youtube-panel.png" x={1747} y={584} w={1394} h={1256} width={850} />
          </div>
          {/* glow on the panel's own "Filled from Package.md" badge */}
          <div style={{ position: "absolute", left: 640, top: 18, width: 190, height: 38, borderRadius: 19, boxShadow: `0 0 0 ${glow * 6}px rgba(31,138,91,${0.55 * glow}), 0 0 ${30 * glow}px rgba(31,138,91,${0.6 * glow})` }} />
        </div>
      </div>
      <Chip t0={T.titles2} x={290} y={800} rot={-3} size={32} icon={<IconTitle size={30} />} label="Titles" />
      <Chip t0={T.desc} x={600} y={800} rot={2} size={32} icon={<IconText size={30} />} label="Description" />
      <Chip t0={T.tags2} x={280} y={915} rot={3} size={32} icon={<IconTag size={30} />} label="Tags" />
      <Chip t0={T.thumbs2} x={610} y={915} rot={-2} size={32} icon={<IconImage size={30} />} label="Thumbnails" />
      <At x={1325} y={890}>
        <div style={{ transform: `scale(${filled})` }}>
          <Pill icon={<IconCheck size={38} color={C.green} />} bg={`linear-gradient(180deg,#3FB37F,${C.green})`} size={40}>
            Filled in for you
          </Pill>
        </div>
      </At>
    </>
  );
};

/* ---------- 7. "Check the details. Click once." ---------- */
const Click: React.FC = () => {
  const t = useT();
  const btn = usePop(T.check - 0.1, 12);
  const press = ease(t, T.once - 0.12, T.once - 0.02) * (1 - ease(t, T.once + 0.05, T.once + 0.25));
  const ripple = ease(t, T.once - 0.02, T.once + 0.6);
  const cx = interpolate(t, [T.click - 0.6, T.once - 0.12], [1700, 1090], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - (1 - x) ** 3 });
  const cy = interpolate(t, [T.click - 0.6, T.once - 0.12], [1000, 575], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <>
      <At x={960} y={250}>
        <Words size={84} words={[["Check", T.check], ["the", T.check + 0.2], ["details.", T.check + 0.3]]} />
      </At>
      <At x={960} y={560}>
        <div style={{ width: 560, height: 160, borderRadius: 80, border: `4px solid rgba(255,0,51,${0.5 * (1 - ripple)})`, transform: `scale(${1 + ripple * 0.5})`, opacity: ripple > 0 && ripple < 1 ? 1 : 0 }} />
      </At>
      <At x={960} y={560}>
        <div style={{ transform: `scale(${btn * (1 - press * 0.06)})` }}>
          <Pill icon={<PlatformGlyph p="youtube" size={52} />} bg={`linear-gradient(180deg,#FF4D6D,${C.yt})`} size={54}>
            Upload as private
          </Pill>
        </div>
      </At>
      <At x={960} y={830}>
        <Words size={84} color={C.coralInk} words={[["Click", T.click], ["once.", T.once]]} />
      </At>
      {t > T.click - 0.6 && <Cursor x={cx} y={cy} press={press} />}
    </>
  );
};

/* ---------- 8. "Uploads go up in chunks, and carry on where they stopped, even after a restart." ---------- */
const CELLS = 24;
const Chunks: React.FC = () => {
  const t = useT();
  const card = usePop(S.chunks[0] + 0.15, 14);
  const STOP = 0.55;
  const p =
    t < T.stopped
      ? STOP * ease(t, T.uploads + 0.1, T.stopped)
      : t < T.restart + 0.5
        ? STOP
        : STOP + (1 - STOP) * ease(t, T.restart + 0.5, T.restart + 0.95);
  const paused = t >= T.stopped && t < T.restart;
  const resuming = t >= T.restart && t < T.restart + 0.95;
  const done = t >= T.restart + 0.95;
  const spin = ease(t, T.restart, T.restart + 0.8) * 360;
  const status = done ? "Uploaded · private" : resuming ? `Resuming at ${Math.round(p * 100)}%` : paused ? "Paused" : `Uploading ${Math.round(p * 100)}%`;
  const sc = done ? C.green : paused ? "#C77700" : C.navy;
  return (
    <>
      <At x={960} y={170}>
        <Words size={72} words={[["Uploads", T.uploads], ["that", T.chunks - 0.3], ["pick", T.stopped - 0.4], ["up", T.stopped - 0.3], ["again.", T.stopped]]} />
      </At>
      <At x={960} y={580}>
        <div style={{ transform: `scale(${card})`, width: 1180, padding: "44px 52px", borderRadius: 40, background: "#fff", boxShadow: CLAY }}>
          <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
            <PlatformGlyph p="youtube" size={72} />
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: SANS, fontWeight: 600, fontSize: 36, color: C.navy }}>Why Ignoring Works - FULL-4K.mp4</div>
              <div style={{ fontFamily: MONO, fontSize: 24, color: C.slate, marginTop: 4 }}>988 MB · 3840×2160 · 10:05</div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, color: sc, fontFamily: SANS, fontWeight: 600, fontSize: 32 }}>
              {done ? <IconCheck size={40} color={sc} /> : paused ? <IconPause size={40} color={sc} /> : resuming ? <div style={{ transform: `rotate(${spin}deg)`, display: "flex" }}><IconRefresh size={40} color={sc} /></div> : null}
              {status}
            </div>
          </div>
          <div style={{ display: "flex", gap: 7, marginTop: 40 }}>
            {Array.from({ length: CELLS }, (_, k) => {
              const fill = Math.max(0, Math.min(1, p * CELLS - k));
              return (
                <div key={k} style={{ flex: 1, height: 46, borderRadius: 10, background: "#E9ECF2", overflow: "hidden" }}>
                  <div style={{ width: `${fill * 100}%`, height: "100%", background: done ? C.green : C.coral }} />
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 22, fontFamily: MONO, fontSize: 24, color: C.slate }}>
            <span>8 MB chunks</span>
            <span>{paused ? "picks up where it stopped" : resuming ? "after a restart" : " "}</span>
          </div>
        </div>
      </At>
    </>
  );
};

/* ---------- 9. "Line up a story's Shorts, one a day, in a single step." ---------- */
const Schedule: React.FC = () => {
  const t = useT();
  const inP = ease(t, S.schedule[0], S.schedule[0] + 0.9);
  // date fields in crop px (the screenshot crop is shown at 1080 / 2200 scale)
  const rows = [387, 497, 606];
  const press = ease(t, T.step - 0.25, T.step - 0.1) * (1 - ease(t, T.step, T.step + 0.2));
  // pointer tip onto the dialog's "Schedule 3 on Instagram" button (crop px 825–1055 × 753–792)
  const move = { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x: number) => 1 - (1 - x) ** 3 } as const;
  const cx = interpolate(t, [T.single - 0.9, T.step - 0.25], [1650, 420 + 940 - 10], move);
  const cy = interpolate(t, [T.single - 0.9, T.step - 0.25], [1050, 200 + 772 - 7], move);
  return (
    <>
      <At x={960} y={105}>
        <Words size={66} words={[["A", T.line], ["story's", T.line + 0.3], ["Shorts,", T.shorts], ["one", T.aDay - 0.25], ["a", T.aDay - 0.1], ["day.", T.aDay]]} />
      </At>
      <div style={{ position: "absolute", left: 420, top: 200, perspective: 2400 }}>
        <div style={{ position: "relative", transform: `rotateX(${(1 - inP) * 18}deg) translateY(${(1 - inP) * 160}px)`, opacity: inP, borderRadius: 30, boxShadow: CLAY }}>
          <Crop src="schedule.png" x={501} y={176} w={2200} h={1648} width={1080} style={{ borderRadius: 30 }} />
          {rows.map((y, k) => {
            const g = ease(t, T.aDay - 0.3 + k * 0.3, T.aDay + k * 0.3);
            return (
              <div
                key={y}
                style={{ position: "absolute", left: 763, top: y - 6, width: 230, height: 50, borderRadius: 25, border: `3px solid rgba(219,128,132,${g})`, boxShadow: `0 0 ${24 * g}px rgba(219,128,132,${0.7 * g})` }}
              />
            );
          })}
          <div
            style={{
              position: "absolute",
              left: 825,
              top: 753,
              width: 230,
              height: 40,
              borderRadius: 20,
              transform: `scale(${1 - press * 0.06})`,
              boxShadow: `0 0 ${30 * ease(t, T.step - 0.1, T.step + 0.2)}px rgba(221,42,123,${0.8 * ease(t, T.step - 0.1, T.step + 0.2)})`,
            }}
          />
        </div>
      </div>
      {t > T.single - 0.9 && <Cursor x={cx} y={cy} press={press} />}
    </>
  );
};

/* ---------- 10. "YouTube. Instagram. Facebook. TikTok. One place." ---------- */
const Hub: React.FC = () => {
  const t = useT();
  const center = usePop(S.hub[0] + 0.1, 12);
  const one = ease(t, T.place - 0.4, T.place + 0.2);
  const ring = ease(t, T.place - 0.3, T.place + 1.0);
  const tiles: [Platform, number, number, number][] = [
    ["youtube", T.yt2, 470, 290],
    ["instagram", T.ig2, 1450, 290],
    ["facebook", T.fb2, 470, 760],
    ["tiktok", T.tt2, 1450, 760],
  ];
  const CX = 960;
  const CY = 500;
  return (
    <>
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {tiles.map(([p, t0, x, y]) => {
          const l = ease(t, t0, t0 + 0.4);
          if (l <= 0) return null;
          return (
            <line key={p} x1={x} y1={y} x2={x + (CX - x) * l} y2={y + (CY - y) * l} stroke={C.coral} strokeWidth={6} strokeDasharray="4 16" strokeLinecap="round" strokeDashoffset={-t * 40} />
          );
        })}
      </svg>
      <At x={CX} y={CY}>
        <div style={{ width: 260, height: 260, borderRadius: 130, border: `4px solid rgba(219,128,132,${0.7 * (1 - ring)})`, transform: `scale(${0.8 + ring * 1.4})` }} />
      </At>
      <At x={CX} y={CY}>
        <div style={{ transform: `scale(${center})` }}>
          <Logo size={190} />
        </div>
      </At>
      {tiles.map(([p, t0, x, y]) => {
        const s = ease(t, t0 - 0.1, t0 + 0.35);
        const fx = x + (x < CX ? -260 : 260) * (1 - s);
        return (
          <At key={p} x={fx} y={y}>
            <div style={{ opacity: s, transform: `scale(${0.6 + 0.4 * s})` }}>
              <Tile p={p} size={170} />
            </div>
          </At>
        );
      })}
      <At x={CX} y={900}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 96, letterSpacing: -3, color: C.navy, opacity: one, transform: `translateY(${(1 - one) * 30}px)` }}>
          One place.
        </div>
      </At>
    </>
  );
};

/* ---------- 11. "It runs on your own computer, and keeps your sign-ins encrypted." ---------- */
const Local: React.FC = () => {
  const t = useT();
  const mon = ease(t, S.local[0], S.local[0] + 0.9);
  const lock = usePop(T.encrypted - 0.55, 11);
  const shut = ease(t, T.encrypted - 0.05, T.encrypted + 0.15);
  const label = usePop(T.encrypted, 12);
  return (
    <>
      <At x={960} y={100}>
        <Words size={66} words={[["Runs", T.runs], ["on", T.runs + 0.3], ["your", T.runs + 0.45], ["own", T.runs + 0.6], ["computer.", T.computer]]} />
      </At>
      <div style={{ position: "absolute", left: 420, top: 190, opacity: mon, transform: `translateY(${(1 - mon) * 120}px)` }}>
        <div style={{ width: 1080, padding: 18, borderRadius: 30, background: "#1b2538", boxShadow: CLAY }}>
          <div style={{ borderRadius: 14, overflow: "hidden" }}>
            <Crop src="library-dark.png" x={0} y={0} w={3200} h={2000} width={1044} />
          </div>
        </div>
        <div style={{ margin: "0 auto", width: 140, height: 70, background: "linear-gradient(180deg,#2a3550,#1b2538)" }} />
        <div style={{ margin: "0 auto", width: 380, height: 22, borderRadius: 11, background: "#1b2538", boxShadow: "0 16px 30px -12px rgba(0,0,0,.4)" }} />
      </div>
      <At x={1500} y={760}>
        <div style={{ transform: `scale(${lock}) rotate(${(1 - lock) * 30}deg)` }}>
          <div style={{ width: 210, height: 210, borderRadius: 105, background: `linear-gradient(180deg,${C.coral2},${C.coral})`, boxShadow: CLAY, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg viewBox="0 0 24 24" width={110} height={110} fill="none" stroke={C.navy} strokeWidth={2.2} strokeLinecap="round">
              <path d={`M8 11V${7.5 + (1 - shut) * -2.5}a4 4 0 0 1 8 0V11`} transform={`translate(${(1 - shut) * 3} ${(1 - shut) * -2.5})`} />
              <rect x="5" y="11" width="14" height="10" rx="2.5" fill={C.navy} />
              <circle cx="12" cy="16" r="1.4" fill="#fff" stroke="none" />
            </svg>
          </div>
        </div>
      </At>
      <At x={1080} y={760}>
        <div style={{ transform: `scale(${label})`, opacity: Math.min(1, label * 2) }}>
          <Pill size={38} bg="linear-gradient(180deg,#ffffff,#f1f3f7)" color={C.navy}>
            Sign-ins encrypted
          </Pill>
        </div>
      </At>
    </>
  );
};

/* ---------- 12. "Publisher. You make the video. It does the rest." ---------- */
const End: React.FC = () => {
  const t = useT();
  const logo = usePop(T.publisher2 - 0.1, 12);
  const word = ease(t, T.publisher2, T.publisher2 + 0.45);
  const out = ease(t, PROMO_SECONDS - 1.6, PROMO_SECONDS - 0.2);
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <At x={960} y={330}>
        <div style={{ transform: `scale(${logo})` }}>
          <Logo size={200} />
        </div>
      </At>
      <At x={960} y={560}>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 140, letterSpacing: -5, color: "#fff", opacity: word, transform: `translateY(${(1 - word) * 30}px)` }}>
          Publisher
        </div>
      </At>
      <At x={960} y={760}>
        <Words size={64} color="#E6EAF1" words={[["You", T.make - 0.12], ["make", T.make], ["the", T.make + 0.25], ["video.", T.make + 0.4]]} />
      </At>
      <At x={960} y={860}>
        <Words size={64} color={C.coral2} words={[["It", T.rest - 0.35], ["does", T.rest - 0.2], ["the", T.rest - 0.1], ["rest.", T.rest]]} />
      </At>
    </AbsoluteFill>
  );
};

/* ---------- sound ---------- */
// Pools rotate so the same file never plays twice within ~30 s.
const POOLS = {
  light: ["pop", "pop-synth", "pop-synth1", "pop-synth2", "pop-small", "pop-small-synth", "pop-small-synth1", "pop-small-synth2", "click", "click-synth", "click-synth1", "click-synth2", "sparkle-twinkle", "sparkle-twinkle1", "sparkle-twinkle2"],
  move: ["whoosh-soft", "swipe", "whoosh-soft-synth", "swipe-synth", "whoosh", "whoosh-soft-synth1", "swipe-synth1", "whoosh-synth", "whoosh-soft-synth2", "swipe-synth2", "whoosh-synth1", "whoosh-synth2"],
  big: ["ding", "heavenly-shimmer", "ding-synth", "ding-synth1", "heavenly-shimmer1", "ding-synth2"],
} as const;
type Cue = [number, keyof typeof POOLS | string, number?];
const CUES: Cue[] = [
  [0.1, "move", 0.5],
  [T.nice, "big"],
  [T.now - 0.3, "move", 0.5],
  [T.yt1, "light"],
  [T.ig1, "light"],
  [T.fb1, "light"],
  [T.tt1, "light"],
  [T.titles1, "light"],
  [T.tags1, "light"],
  [T.thumbs1, "light"],
  [T.captions, "light"],
  [T.four, "move"],
  [T.four + 0.2, "move"],
  [T.tabs, "move"],
  [T.tabs + 0.25, "move"],
  [T.long - 0.1, "move", 0.6],
  [T.meet, "big", 0.6],
  [S.library[0], "move"],
  [T.watching, "notification", 0.45],
  [T.newOnes, "move"],
  [S.pkg[0], "move"],
  [T.titles2, "light"],
  [T.desc, "light"],
  [T.tags2, "light"],
  [T.thumbs2, "light"],
  [T.filled, "big"],
  [T.check - 0.3, "move"],
  [T.once, "light"],
  [T.stopped, "glitch", 0.35],
  [T.restart, "move"],
  [T.restart + 0.95, "big"],
  [S.schedule[0], "move"],
  [T.aDay - 0.3, "light"],
  [T.aDay, "light"],
  [T.aDay + 0.3, "light"],
  [T.step, "light"],
  [T.yt2, "light"],
  [T.ig2, "light"],
  [T.fb2, "light"],
  [T.tt2, "light"],
  [T.place, "big", 0.6],
  [S.local[0] + 0.1, "move"],
  [T.encrypted, "light"],
];
const used: Record<string, number> = {};
export const SFX: { t: number; file: string; gain: number }[] = CUES.map(([t, kind, gain = 0.55]) => {
  const pool = (POOLS as Record<string, readonly string[]>)[kind];
  if (!pool) return { t, file: kind, gain };
  const k = (used[kind] = (used[kind] ?? -1) + 1);
  return { t, file: pool[k % pool.length], gain };
});

/** Music bed: under the voice while it speaks, up a little in pauses and after the last word. */
const musicVolume = (f: number, fps: number) => {
  const t = f / fps;
  if (t > VO_END + 0.1) return 0.5;
  const near = SPEECH.some(([s, e]) => t > s - 0.15 && t < e + 0.25);
  return near ? 0.16 : 0.26;
};

export const PublisherPromo: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ fontFamily: SANS }}>
      <Background />
      <Scene from={S.done[0]} to={S.done[1]}><Done /></Scene>
      <Scene from={S.upload[0]} to={S.upload[1]}><Upload /></Scene>
      <Scene from={S.chaos[0]} to={S.chaos[1]}><Chaos /></Scene>
      <Scene from={S.reveal[0]} to={S.reveal[1]}><Reveal /></Scene>
      <Scene from={S.library[0]} to={S.library[1]}><Library /></Scene>
      <Scene from={S.pkg[0]} to={S.pkg[1]}><Package /></Scene>
      <Scene from={S.click[0]} to={S.click[1]}><Click /></Scene>
      <Scene from={S.chunks[0]} to={S.chunks[1]}><Chunks /></Scene>
      <Scene from={S.schedule[0]} to={S.schedule[1]}><Schedule /></Scene>
      <Scene from={S.hub[0]} to={S.hub[1]}><Hub /></Scene>
      <Scene from={S.local[0]} to={S.local[1]}><Local /></Scene>
      <Scene from={S.end[0]} to={S.end[1]}><End /></Scene>

      <Audio src={staticFile("promo/vo.wav")} />
      <Audio src={staticFile("promo/music.wav")} volume={(f) => musicVolume(f, fps)} />
      {SFX.map((c, k) => (
        <Sequence key={k} from={Math.round(c.t * fps)} durationInFrames={Math.round(2.5 * fps)}>
          <Audio src={staticFile(`sfx/norm/${c.file}.mp3`)} volume={c.gain} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
