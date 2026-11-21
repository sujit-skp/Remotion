// Wohna promo 2 — "New Chapter. New Place. Your Way." 16:9, ~30 s, built to the client's brief (brief.md).
// Every cue is anchored to a VO word: W(i) = start frame of word i in src/words.json.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { INOUT, Backdrop, C, Card, Clip, Dot, HEAD, lerp, Line, Logo, pop, quadMatrix, quadPoint, UI, W, WE } from "./kit";
import { Browser, ChatWindow, ContractPage, Cursor, HOME_CTA, HomePage, ListingPage, PayCard, PhoneBookings, SearchPage } from "./ui";

// laptop screen corners in clip s4 (measured, steady from 1.6 s): TL, TR, BR, BL
const SCREEN: [number, number][] = [[587, 527], [910, 491], [972, 741], [655, 830]];

// --- segment frames (absolute) ---
const S = {
  hook1: 0, hook2: W(2) - 2, hook3: W(4) - 2, trio: W(7),
  // v11: slower from here on. The laptop shot fills the pause after "home!"; every later shot starts ~0.4 s before
  // its first word so the 24-frame dissolve is finished when the voice comes in.
  laptop: WE(11) + 2, search: W(12) - 14, listing: W(21) - 12, chat: W(27) - 12,
  scene4: W(32) - 12, approved: W(41) - 10, pay: W(42) - 14,
  sign: W(51) - 10, payoff: W(53) - 8, end: W(56) - 10,
};
const LAPTOP = { push: 12, len: 52, click: 66 }; // frames inside the laptop shot (mirrored in mix.py)

// every shot fades in over the previous one (no hard wipes); `fade` frames of overlap
// latest start (s) so a shot of `frames` (+10 fade) still ends inside a 7.9 s clip
const fit = (from: number, frames: number) => Math.max(0, Math.min(from, 7.8 - (frames + 12) / 30));

// solid: the shot starts on its own opaque backdrop (no ghosting of the previous page); out: fade the content away
// over the last `out` frames before b (so web pages never overlap)
// Transition (every shot): the shot's background dissolves in over the previous shot (`fade` frames), then its
// content fades in `delay` frames later. With `solid`, the background is a separate layer (`tone`) that stays while
// the content fades out over the last `out` frames — so backgrounds dissolve into each other and two layouts never
// overlap. Photo shots (no `solid`) dissolve as a whole.
const Seq: React.FC<{ a: number; b: number; fade?: number; solid?: boolean; tone?: "light" | "blue"; out?: number; delay?: number; children: React.ReactNode }> = ({
  a, b, fade = 24, solid, tone = "light", out = 0, delay = 0, children,
}) => (
  <Sequence from={a} durationInFrames={b - a + 30}>
    <FadeIn n={a > 0 ? fade : 0}>
      {solid && <Backdrop tone={tone} />}
      <FadeIn n={a > 0 && delay ? 18 : 0} start={delay} out={out ? [b - a - out, b - a] : undefined}>{children}</FadeIn>
    </FadeIn>
  </Sequence>
);
const FadeIn: React.FC<{ n: number; start?: number; out?: [number, number]; children: React.ReactNode }> = ({ n, start = 0, out, children }) => {
  const f = useCurrentFrame();
  // even S-curve (the default ease-out put ~40% of the change in the first frames and read as a jump)
  const o = (n ? lerp(f, start, start + n, 0, 1, INOUT) : 1) * (out ? 1 - lerp(f, out[0], out[1], 0, 1, INOUT) : 1);
  return <AbsoluteFill style={{ opacity: o }}>{children}</AbsoluteFill>;
};

// Hook caption chip (bottom-left, clear of faces)
const Chip: React.FC<{ text: string; at?: number }> = ({ text, at = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ position: "absolute", left: 80, bottom: 90, padding: "18px 34px", borderRadius: 40, background: C.blue, color: "#fff", fontFamily: HEAD, fontWeight: 800, fontSize: 64, transform: `translateY(${(1 - p) * 30}px)`, opacity: lerp(f, at, at + 10, 0, 1), boxShadow: "0 18px 40px rgba(20,40,120,.35)" }}>
      {text}
    </div>
  );
};

// Three side-by-side panels (opening "three lives" and the closing payoff)
const Trio: React.FC<{ clips: { n: number; from: number; pos: string; label?: string }[]; stagger?: number; band: React.ReactNode }> = ({ clips, stagger = 3, band }) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      {clips.map((c, i) => {
        const p = pop(f, i * stagger);
        return (
          <div key={i} style={{ position: "absolute", top: 0, left: i * 643, width: 634, height: 800, overflow: "hidden", opacity: lerp(f, i * stagger, i * stagger + 18, 0, 1), transform: `scale(${1.04 - 0.04 * p})` }}>
            <Clip n={c.n} from={c.from} pos={c.pos} drift={0.06} />
            {c.label && (
              <div style={{ position: "absolute", left: 24, bottom: 24, padding: "10px 20px", borderRadius: 24, background: "rgba(255,255,255,.95)", fontFamily: UI, fontWeight: 600, fontSize: 24, color: C.blue, transform: `scale(${pop(f, 14 + i * 4)})` }}>
                ✓ {c.label}
              </div>
            )}
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 0, right: 0, top: 800, bottom: 0, background: C.blue, opacity: lerp(f, 0, 10, 0, 1) }}>{band}</div>
    </AbsoluteFill>
  );
};

// The big Wohna search bar that slides across and connects the three stories
const SearchBar: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const x = lerp(f, at, at + 30, -1500, 0);
  return (
    <div style={{ position: "absolute", left: 260, top: 752, width: 1400, height: 96, borderRadius: 48, background: "#fff", boxShadow: "0 20px 50px rgba(10,30,90,.35)", display: "flex", alignItems: "center", padding: "0 10px 0 34px", gap: 24, transform: `translateX(${x}px)`, fontFamily: UI }}>
      <Logo size={46} textSize={30} />
      <div style={{ width: 2, height: 46, background: C.line }} />
      <div style={{ flex: 1, fontSize: 30, color: "#9aa0ab" }}>Where? · When? · Budget?</div>
      <div style={{ height: 76, padding: "0 40px", borderRadius: 38, background: C.coral, color: "#fff", display: "grid", placeItems: "center", fontSize: 30, fontWeight: 700 }}>Search</div>
    </div>
  );
};

// v11 (user, 2026-11-11): the laptop shows the real home screen and the camera pushes all the way into its
// "Search homes" button, which the cursor then clicks. One continuous zoom about a fixed point, so the button drifts
// from where it sits on the laptop to ZOOM_TO while it grows; the room behind softens like a shallow depth of field.
const ZMAX = 5, ZOOM_TO: [number, number] = [860, 560];
const Laptop: React.FC<{ push: number; len: number; click: number }> = ({ push, len, click }) => {
  const f = useCurrentFrame();
  const k = lerp(f, push, push + len, 0, 1, (t) => t * t * (3 - 2 * t));
  const z = Math.pow(ZMAX, k);
  const m = (z - 1) / (ZMAX - 1);
  const [ox, oy] = quadPoint(1280, 800, SCREEN, HOME_CTA[0], HOME_CTA[1]); // the button on the laptop in the clip
  const tx = ox + (ZOOM_TO[0] - ox) * m, ty = oy + (ZOOM_TO[1] - oy) * m;
  // the site is mapped straight onto the ZOOMED screen corners each frame and laid out at 2x,
  // so its text is drawn at final size (not a small picture enlarged afterwards)
  const quad = SCREEN.map(([x, y]) => [tx + (x - ox) * z, ty + (y - oy) * z] as [number, number]);
  return (
    <AbsoluteFill style={{ background: "#e9dfd2" }}>
      <AbsoluteFill style={{ transform: `translate(${tx - ox * z}px, ${ty - oy * z}px) scale(${z})`, transformOrigin: "0 0", filter: `blur(${m * 1.1}px)` }}>
        <Clip n={4} from={1.7} drift={0} />
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, top: 0, width: 2560, height: 1600, transformOrigin: "0 0", transform: quadMatrix(2560, 1600, quad), filter: "brightness(.97) contrast(1.02)" }}>
        <div style={{ position: "relative", width: 1280, height: 800, transform: "scale(2)", transformOrigin: "0 0" }}>
          <HomePage click={click} />
          <Cursor size={1.5} path={[[push + 6, 760, 600], [click - 8, HOME_CTA[0] + 96, HOME_CTA[1] + 2]]} clicks={[click]} />
        </div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(130deg, rgba(255,255,255,.12), transparent 40%)" }} />
      </div>
    </AbsoluteFill>
  );
};

// iOS-style notification
const Notice: React.FC<{ at: number; title: string; body: string }> = ({ at, title, body }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 15 });
  return (
    <div style={{ position: "absolute", left: 70, top: 60, width: 640, padding: "20px 24px", borderRadius: 26, background: "rgba(255,255,255,.96)", boxShadow: "0 20px 50px rgba(0,0,0,.25)", display: "flex", gap: 18, alignItems: "center", transform: `translateY(${(1 - p) * -200}px)`, fontFamily: UI }}>
      <div style={{ width: 64, height: 64, borderRadius: 16, background: "#fff", border: `1px solid ${C.line}`, display: "grid", placeItems: "center" }}><Logo size={42} text={false} /></div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 17, color: C.muted }}><b style={{ color: C.ink }}>{title}</b><span>now</span></div>
        <div style={{ fontSize: 22, color: C.ink, marginTop: 2 }}>{body}</div>
      </div>
    </div>
  );
};

const Shield: React.FC<{ at: number }> = ({ at }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 10 });
  return (
    <svg width="120" height="140" viewBox="0 0 24 28" style={{ transform: `scale(${p})`, transformOrigin: "left center" }}>
      <path d="M12 1 L22 5 V13 C22 20 17.5 24.5 12 27 C6.5 24.5 2 20 2 13 V5 Z" fill="rgba(255,255,255,.14)" stroke="#fff" strokeWidth="1.6" />
      <path d="M7.5 13.5 L10.8 16.8 L16.8 10" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="14" strokeDashoffset={14 * (1 - lerp(f, at + 4, at + 14, 0, 1))} />
    </svg>
  );
};

const EndCard: React.FC<{ just: number }> = ({ just }) => {
  const f = useCurrentFrame();
  const lp = pop(f, 0);
  const bar = pop(f, just + 10);
  return (
    <AbsoluteFill>
      <Backdrop tone="blue" />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 10 }}>
        <div style={{ transform: `scale(${lp})`, marginBottom: 14 }}><Logo size={120} color="#fff" text={false} /></div>
        <Line at={2} size={150} color="#fff" style={{ letterSpacing: 2 }}>WOHNA<Dot /></Line>
        <Line at={just} size={96} color="#fff">JUST MOVE<Dot /></Line>
        <Line at={just + 6} size={34} color="rgba(255,255,255,.9)" style={{ fontFamily: UI, fontWeight: 500, letterSpacing: 0, marginTop: 10 }}>Your next chapter starts with a date.</Line>
        <div style={{ marginTop: 34, width: 980, height: 104, borderRadius: 52, background: "#fff", display: "flex", alignItems: "center", padding: "0 12px 0 40px", fontFamily: UI, fontSize: 30, color: "#9aa0ab", transform: `translateY(${(1 - bar) * 80}px) scale(${0.9 + 0.1 * bar})`, opacity: bar, boxShadow: "0 24px 60px rgba(5,15,60,.35)" }}>
          <span style={{ flex: 1 }}>Where? · When?</span>
          <div style={{ height: 82, padding: "0 44px", borderRadius: 41, background: C.coral, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 30, letterSpacing: 1, transform: `scale(${1 + 0.04 * Math.sin(Math.max(0, f - just - 24) / 5)})` }}>FIND YOUR HOME →</div>
        </div>
        <div style={{ marginTop: 18, fontFamily: UI, fontWeight: 600, fontSize: 30, color: "#fff", opacity: lerp(f, just + 18, just + 26, 0, 1) }}>wohna.eu</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Promo: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  const r = (i: number, seg: number) => W(i) - seg; // VO word -> frame inside a segment
  const sb = S.search;
  const tDates = Math.max(r(14, sb), 34); // the page is fully up ~26 frames in; the date fills on/after "dates"
  // each person holds the screen ~1.5 s: Mia (dates) -> Daniel (budget) -> the couple (type) -> Search
  const tDaniel = Math.max(r(15, sb) - 8, tDates + 30);
  const tBudget = Math.max(r(17, sb), tDaniel + 10);
  const tCouple = Math.max(r(18, sb) - 8, tBudget + 26);
  const tType = Math.max(r(20, sb), tCouple + 12);
  const tSearch = tType + 14;
  // scene 4 (phone): tap Send Request on "request." -> Track request -> slow slide -> twist -> edit -> track
  const s4 = S.scene4;
  const p4 = { sent: r(34, s4), go: r(34, s4) + 46, twist: r(35, s4), edit: r(37, s4) + 2, track: r(39, s4) + 2 };
  return (
    <AbsoluteFill style={{ background: "#fff" }}>
      {/* 1 · Different lives. Same search. (0–5 s) */}
      <Seq a={S.hook1} b={S.hook2} fade={8}><Clip n={1} from={fit(1.5, S.hook2)} zoom={1.08} ox={55} oy={30} /><Chip text="New university?" /></Seq>
      <Seq a={S.hook2} b={S.hook3} fade={8}><Clip n={2} from={fit(2.1, S.hook3 - S.hook2)} zoom={1.06} ox={55} oy={30} /><Chip text="New job?" /></Seq>
      <Seq a={S.hook3} b={S.trio} fade={8}><Clip n={3} from={fit(0.3, S.trio - S.hook3)} zoom={1.1} ox={58} oy={45} /><Chip text="New chapter together?" /></Seq>
      <Seq a={S.trio} b={S.laptop} fade={18}>
        <Trio
          clips={[{ n: 1, from: fit(4.9, S.laptop - S.trio), pos: "56% 50%" }, { n: 2, from: fit(4.9, S.laptop - S.trio), pos: "60% 50%" }, { n: 3, from: fit(4.9, S.laptop - S.trio), pos: "60% 50%" }]}
          band={
            <AbsoluteFill style={{ justifyContent: "center", paddingLeft: 90, paddingTop: 40 }}>
              <BandText t={[0, r(11, S.trio)]} />
            </AbsoluteFill>
          }
        />
        <Sequence from={r(10, S.trio) - 4}><SearchBar at={0} /></Sequence>
        <CuteSticker />
      </Seq>

      {/* 2 · Search your way (5–10 s): push into Mia's laptop, then the real search flow */}
      <Seq a={S.laptop} b={S.search}><Laptop {...LAPTOP} /></Seq>
      <Seq a={S.search} b={S.listing} solid delay={2} out={14}>
        <Backdrop />
        <FadeScale>
          <div style={{ position: "absolute", left: 60, top: 140, transform: "scale(1.22)", transformOrigin: "0 0" }}>
            <Browser w={980} h={650}>
              <SearchPage t={{ dates: tDates, daniel: tDaniel, budget: tBudget, couple: tCouple, type: tType, search: tSearch }} />
              <Cursor
                path={[[8, 420, 420], [tDates - 2, 190, 170], [tDaniel + 4, 190, 170], [tBudget - 2, 669, 194], [tBudget + 14, 825, 194], [tCouple + 2, 825, 194], [tType - 3, 442, 250], [tType + 2, 442, 250], [tSearch - 2, 850, 250]]}
                clicks={[tDates - 2, tBudget - 2, tType - 3, tSearch]}
              />
            </Browser>
          </div>
        </FadeScale>
        <div style={{ position: "absolute", left: 1320, top: 300, width: 560 }}>
          <Line at={tDates} out={S.listing - sb} size={86}>YOUR<br />DATES<Dot /></Line>
          <Line at={tBudget} out={S.listing - sb} size={86} style={{ marginTop: 26 }}>YOUR<br />BUDGET<Dot /></Line>
          <Line at={tType} out={S.listing - sb} size={86} color={C.coral} style={{ marginTop: 26 }}>YOUR<br />VIBE<Dot color={C.blue} /></Line>
        </div>
      </Seq>

      {/* 3 · Transparency, without the detective work (10–15 s) */}
      <Seq a={S.listing} b={S.chat} solid delay={2} out={14}>
        <Backdrop />
        <div style={{ position: "absolute", left: 50, top: 130 }}>
          <div style={{ transform: "scale(1.28)", transformOrigin: "0 0" }}><Browser w={1010} h={662}><ListingPage t={{ open: 0, costs: r(24, S.listing) + 2 }} /></Browser></div>
        </div>
        <div style={{ position: "absolute", left: 1400, top: 360, width: 480 }}>
          <Line at={r(24, S.listing)} out={S.chat - S.listing} size={74}>KNOW WHAT<br />YOU PAY<Dot /></Line>
          <Line at={r(26, S.listing) + 6} out={S.chat - S.listing} size={74} color={C.coral} style={{ marginTop: 22 }}>AND WHEN<Dot color={C.blue} /></Line>
        </div>
      </Seq>
      <Seq a={S.chat} b={S.scene4} solid delay={2} out={14}>
        <Backdrop />
        <Card x={70} y={150} w={900} h={740}><Clip n={5} from={fit(0.9, S.scene4 - S.chat)} zoom={1.25} ox={55} oy={45} /></Card>
        <Card x={1030} y={150} w={820} h={640} at={6} from="right"><ChatWindow t={{ type: r(27, S.chat) + 6, send: r(31, S.chat) + 8 }} /></Card>
        <Caption out={S.scene4 - S.chat} at={r(29, S.chat)} x={1030} y={830}>Questions? We're not mind readers. 😉</Caption>
      </Seq>

      {/* 4 · Life happens. Wohna gets it. (15–20 s): one shot — request sent, plot twist, dates edited, still trackable */}
      {/* v11: the phone starts in the middle (Send Request -> "Request sent!" -> Track request -> slow slide to Bookings),
          then glides right as Mia's plot twist comes in; the edit (pencil -> dates -> submit) plays beside her. */}
      <Seq a={S.scene4} b={S.approved} solid delay={2} out={14}>
        <Backdrop />
        <div style={{ position: "absolute", left: 130, top: 400, width: 560 }}>
          <Line at={r(32, s4)} out={p4.twist - 14} size={84}>SEND YOUR<br />REQUEST<Dot /></Line>
        </div>
        <div style={{ position: "absolute", left: 1290, top: 400, width: 560 }}>
          <Line at={p4.go - 20} out={p4.twist - 14} size={84} color={C.coral}>THEN<br />TRACK IT<Dot color={C.blue} /></Line>
        </div>
        <Sequence from={p4.twist - 12}>
          <Card x={60} y={130} w={600} h={800}>
            {/* s6 = the user's regenerated clip (s6.1, 2026-11-07): one continuous take, "oh no" face ~1.5–3 s, two-handed shrug ~3.7 s */}
            <Clip n={6} from={0.3} zoom={1.75} ox={50} oy={34} pos="72% 50%" drift={0.04} />
          </Card>
        </Sequence>
        <Sticker at={p4.twist + 2} x={90} y={70} rot={-5}>PLOT TWIST!</Sticker>
        <Caption out={S.approved - s4} at={r(36, s4)} x={110} y={958} light>Well… plans changed.</Caption>
        <div style={{ position: "absolute", left: 720, top: 360, width: 640 }}>
          <Line at={p4.twist + 6} out={S.approved - s4} size={84} color={C.coral}>NEW DATES?</Line>
          <Line at={r(39, s4)} out={S.approved - s4} size={84} style={{ marginTop: 18 }}>NO DRAMA<Dot /></Line>
        </div>
        <PhoneSlot from={p4.twist - 16} to={p4.twist + 18}><PhoneBookings t={p4} /></PhoneSlot>
      </Seq>

      {/* 5 · Secure booking, simple pricing (20–25 s) */}
      <Seq a={S.approved} b={S.pay}>
        <Clip n={7} from={fit(3.6, S.pay - S.approved)} zoom={1.25} ox={60} oy={40} />
        <Notice at={12} title="Wohna" body="Good news! Your booking request was approved." />
      </Seq>
      <Seq a={S.pay} b={S.sign} solid tone="blue" delay={2} out={14}>
        <Backdrop tone="blue" />
        <div style={{ position: "absolute", left: 120, top: 190, transform: "scale(1.2)", transformOrigin: "0 0" }}><PayCardIn><PayCard t={{ pay: r(43, S.pay), fee: r(48, S.pay) }} /></PayCardIn></div>
        <div style={{ position: "absolute", left: 975, top: 210, width: 900 }}>
          <Shield at={r(43, S.pay) - 4} />
          <Line at={r(43, S.pay)} out={S.sign - S.pay} size={84} color="#fff" style={{ marginTop: 18 }}>SECURE BOOKING<Dot /></Line>
          <Line at={r(48, S.pay)} out={S.sign - S.pay} size={84} color="#fff" style={{ marginTop: 14 }}>ONE LOW, <span style={{ color: C.coral }}>FLAT FEE</span><Dot color="#fff" /></Line>
          <Pill at={r(50, S.pay)}>NO PERCENTAGE-BASED COMMISSION</Pill>
        </div>
      </Seq>

      {/* 6 · The next chapter begins (25–30 s) */}
      <Seq a={S.sign} b={S.payoff} solid delay={2} out={14}>
        <Backdrop />
        <div style={{ position: "absolute", left: -260, top: 0, width: 1920, height: 1080, transform: "scale(1.18)", transformOrigin: "960px 540px" }}><ContractPage t={{ arrive: 0, sign: r(51, S.sign) + 6 }} /></div>
        <div style={{ position: "absolute", left: 1330, top: 420 }}><Line at={r(51, S.sign)} out={S.payoff - S.sign} size={84}>SIGN<br />ONLINE<Dot /></Line></div>
      </Seq>
      <Seq a={S.payoff} b={S.end}>
        <Trio
          stagger={4}
          clips={[{ n: 8, from: fit(4.3, S.end - S.payoff), pos: "60% 50%", label: "Room" }, { n: 9, from: fit(4.8, S.end - S.payoff), pos: "64% 50%", label: "Studio" }, { n: 10, from: fit(5.5, S.end - S.payoff), pos: "47% 50%", label: "Apartment" }]}
          band={<AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}><Line at={r(55, S.payoff) - 4} size={96} color="#fff">NEW CHAPTER UNLOCKED<Dot /></Line></AbsoluteFill>}
        />
      </Seq>
      <Seq a={S.end} b={99999}><EndCard just={r(57, S.end)} /></Seq>

      {/* quick branded wipes between the stories */}
      {audio && <Audio src={staticFile("audio/mix.wav")} />}
    </AbsoluteFill>
  );
};

// --- small pieces used above ---
const BandText: React.FC<{ t: [number, number] }> = ({ t }) => {
  const f = useCurrentFrame();
  const second = f >= t[1];
  return second ? (
    <Line at={t[1]} size={96} color="#fff">FIRST, FIND YOUR PLACE<Dot /></Line>
  ) : (
    <Line at={t[0] + 10} size={96} color="#fff">BIG PLANS?</Line>
  );
};

const CuteSticker: React.FC = () => <Sticker at={0} x={1560} y={900} rot={6}>Cute. 💛</Sticker>;

const Sticker: React.FC<{ at: number; x: number; y: number; rot?: number; big?: boolean; children: React.ReactNode }> = ({ at, x, y, rot = 0, big, children }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 18, stiffness: 90 });
  return (
    <div style={{ position: "absolute", left: x, top: y, padding: big ? "22px 40px" : "14px 28px", borderRadius: 22, background: C.coral, color: "#fff", fontFamily: HEAD, fontWeight: 900, fontSize: big ? 104 : 60, transform: `rotate(${rot}deg) scale(${p})`, boxShadow: "0 20px 50px rgba(160,30,30,.35)", whiteSpace: "nowrap" }}>
      {children}
    </div>
  );
};

const Caption: React.FC<{ at: number; out?: number; x: number; y: number; light?: boolean; children: React.ReactNode }> = ({ at, out, x, y, light, children }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  const gone = out === undefined ? 0 : lerp(f, out - 10, out, 0, 1, INOUT);
  return (
    <div style={{ position: "absolute", left: x, top: y, padding: light ? "12px 26px" : 0, borderRadius: 30, background: light ? "rgba(255,255,255,.95)" : "transparent", fontFamily: UI, fontStyle: "italic", fontWeight: 500, fontSize: light ? 38 : 30, color: light ? C.ink : C.coral, opacity: Math.min(1, p * 1.3) * (1 - gone), transform: `translateY(${(1 - p) * 20}px)` }}>
      {children}
    </div>
  );
};

const Pill: React.FC<{ at: number; children: React.ReactNode }> = ({ at, children }) => {
  const f = useCurrentFrame();
  const p = pop(f, at);
  return (
    <div style={{ display: "inline-block", marginTop: 34, padding: "16px 34px", borderRadius: 40, background: C.coral, color: "#fff", fontFamily: UI, fontWeight: 700, fontSize: 32, letterSpacing: 0.5, transform: `scale(${p})`, transformOrigin: "left center", boxShadow: "0 16px 40px rgba(120,20,20,.3)" }}>
      {children}
    </div>
  );
};

// The phone of scene 4: centred while the request is sent and tracked, then it glides to the right for the plot twist
const PhoneSlot: React.FC<{ from: number; to: number; children: React.ReactNode }> = ({ from, to, children }) => {
  const f = useCurrentFrame();
  const x = lerp(f, from, to, 720, 1380, INOUT);
  return <div style={{ position: "absolute", left: x, top: 48, transform: "scale(1.2)", transformOrigin: "top left" }}>{children}</div>;
};

const FadeScale: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ transform: `scale(${lerp(f, 0, 24, 1.08, 1)})`, transformOrigin: "640px 540px" }}>{children}</AbsoluteFill>;
};

const PayCardIn: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const f = useCurrentFrame();
  const p = pop(f, 0);
  return <div style={{ transform: `translateY(${(1 - p) * 60}px)`, opacity: Math.min(1, p * 1.5) }}>{children}</div>;
};
