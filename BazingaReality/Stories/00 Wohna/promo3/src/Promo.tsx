// Wohna promo 3 — "Your December Chapter Starts Here" ❄️
// 9:16 Vertical (1080x1920 @ 30 fps) for Meta Reels / Instagram / Facebook Ads.
// Every visual beat & 5-room swipe is anchored to src/words.json and our 125 BPM beat grid (1.92 s/bar).
import React from "react";
import { AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame } from "remotion";
import { Backdrop, C, Dot, HEAD, INOUT, lerp, Line, Logo, OUT, pop, Snowfall, SteamWisps, UI, W, WS } from "./kit";
import { ROOMS, RoomListing } from "./listings";
import { LaptopReveal, PhoneBookingFlow, TrustCard } from "./ui";

// Exact frame grid matching scripts/mix.py & scripts/music.py (125 BPM = 1.92 s/bar)
const ROOM1_S = WS(24) - 0.16; // 11.754 s
const R = Array.from({ length: 6 }, (_, k) => Math.round((ROOM1_S + k * 1.92) * 30));

const S = {
  hook: 0,
  hook2: W(4) - 4,
  lifestyle: W(10) - 8,
  reveal: W(18) - 10,
  rooms: [R[0], R[1], R[2], R[3], R[4]],
  booking: R[5],
  trust: W(50) - 10,
  cta: W(58) - 10,
};

const FadeIn: React.FC<{ n: number; out?: [number, number]; children: React.ReactNode }> = ({ n, out, children }) => {
  const f = useCurrentFrame();
  const o = (n ? lerp(f, 0, n, 0, 1, INOUT) : 1) * (out ? 1 - lerp(f, out[0], out[1], 0, 1, INOUT) : 1);
  return <AbsoluteFill style={{ opacity: o, isolation: "isolate" }}>{children}</AbsoluteFill>;
};

const Seq: React.FC<{ a: number; b: number; fade?: number; tail?: number; children: React.ReactNode }> = ({ a, b, fade = 10, tail = 10, children }) => (
  <Sequence from={a} durationInFrames={b - a + tail}>
    <FadeIn n={a > 0 ? fade : 0}>{children}</FadeIn>
  </Sequence>
);

// Clean Meta Reels safe-zone headline pill
const HookBanner: React.FC<{ text: string; sub?: string; at?: number }> = ({ text, sub, at = 0 }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 20, stiffness: 95 });
  return (
    <div
      style={{
        position: "absolute",
        left: 72,
        right: 72,
        top: 230,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 14,
        transform: `translateY(${(1 - p) * 28}px)`,
        opacity: lerp(f, at, at + 10, 0, 1),
      }}
    >
      <div
        style={{
          padding: "10px 22px",
          borderRadius: 30,
          background: "rgba(30,79,204,0.92)",
          color: "#fff",
          fontFamily: UI,
          fontWeight: 700,
          fontSize: 24,
          letterSpacing: 1.2,
          boxShadow: "0 12px 28px rgba(15,30,85,0.28)",
        }}
      >
        ❄️ VIENNA · DECEMBER MOVE-IN
      </div>
      <div
        style={{
          fontFamily: HEAD,
          fontWeight: 900,
          fontSize: 70,
          lineHeight: 1.05,
          color: "#fff",
          letterSpacing: -1.4,
          textShadow: "0 6px 24px rgba(10,15,35,0.72), 0 2px 6px rgba(0,0,0,0.85)",
        }}
      >
        {text}
      </div>
      {sub && (
        <div
          style={{
            padding: "12px 24px",
            borderRadius: 24,
            background: "rgba(15,23,42,0.72)",
            backdropFilter: "blur(8px)",
            color: "#fff",
            fontFamily: UI,
            fontWeight: 600,
            fontSize: 30,
            border: "1px solid rgba(255,255,255,0.22)",
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// Beat 4: Full-bleed real room card with punchy beat-synced swipe entry & clear monthly price
const RoomSlide: React.FC<{ room: RoomListing; idx: number; len: number }> = ({ room, idx, len }) => {
  const f = useCurrentFrame();
  const dir = idx % 2 === 0 ? 1 : -1;
  const enter = lerp(f, 0, 11, 0, 1, OUT);
  const slideX = (1 - enter) * 1080 * dir;
  const zoom = lerp(f, 0, len, 1.04, 1.12, (t) => t);
  const badgePop = pop(f, 3, { damping: 18, stiffness: 120 });
  const pricePop = pop(f, 6, { damping: 16, stiffness: 115 });

  return (
    <AbsoluteFill style={{ transform: `translateX(${slideX}px)`, isolation: "isolate", overflow: "hidden", background: "#0b1328" }}>
      {/* Full-bleed real listing photo (no heavy coral border!) */}
      <Img
        src={staticFile(room.img)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          transform: `scale(${zoom})`,
        }}
      />

      {/* Soft translucent atmospheric legibility gradients top & bottom */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          height: 460,
          background: "linear-gradient(180deg, rgba(11,22,55,0.68) 0%, rgba(11,22,55,0) 100%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 760,
          background: "linear-gradient(0deg, rgba(11,22,55,0.88) 0%, rgba(11,22,55,0.56) 52%, rgba(11,22,55,0) 100%)",
        }}
      />

      {/* Top safe-zone pills: ROOM 01-05 & December move-in */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          top: 195,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          transform: `translateY(${(1 - badgePop) * -24}px)`,
          opacity: lerp(f, 2, 10, 0, 1),
        }}
      >
        <div
          style={{
            padding: "12px 26px",
            borderRadius: 32,
            background: C.blue,
            color: "#fff",
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 30,
            letterSpacing: 1.5,
            boxShadow: "0 12px 28px rgba(10,25,80,0.4)",
          }}
        >
          {room.slot}
        </div>
        <div
          style={{
            padding: "12px 24px",
            borderRadius: 32,
            background: "rgba(255,255,255,0.94)",
            color: C.navy,
            fontFamily: UI,
            fontWeight: 700,
            fontSize: 26,
            boxShadow: "0 10px 24px rgba(10,20,50,0.25)",
          }}
        >
          ❄️ December move-in
        </div>
      </div>

      {/* Bottom safe-zone property details & clear monthly price */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 270,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          transform: `translateY(${(1 - pricePop) * 32}px)`,
          opacity: lerp(f, 4, 12, 0, 1),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <div style={{ padding: "8px 20px", borderRadius: 20, background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.34)", color: "#fff", fontFamily: UI, fontWeight: 700, fontSize: 28 }}>
            📍 Vienna · {room.district}
          </div>
          <div style={{ padding: "8px 18px", borderRadius: 20, background: "rgba(255,255,255,0.18)", border: "1px solid rgba(255,255,255,0.34)", color: "#fff", fontFamily: UI, fontWeight: 600, fontSize: 26 }}>
            {room.size} · Furnished
          </div>
        </div>

        <div style={{ fontFamily: HEAD, fontWeight: 800, fontSize: 48, color: "#fff", lineHeight: 1.1, textShadow: "0 4px 14px rgba(0,0,0,0.55)" }}>
          {room.name}
        </div>

        {/* Prominent clear monthly price */}
        <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 4 }}>
          <div
            style={{
              padding: "16px 34px",
              borderRadius: 26,
              background: "#fff",
              color: C.navy,
              fontFamily: HEAD,
              fontWeight: 900,
              fontSize: 54,
              boxShadow: "0 18px 40px rgba(8,18,50,0.38)",
              display: "flex",
              alignItems: "baseline",
              gap: 10,
            }}
          >
            <span style={{ color: C.blue }}>€{room.price}</span>
            <span style={{ fontFamily: UI, fontWeight: 600, fontSize: 28, color: C.muted }}>/ month</span>
          </div>
          {room.decRate && (
            <div
              style={{
                padding: "12px 22px",
                borderRadius: 22,
                background: C.coral,
                color: "#fff",
                fontFamily: UI,
                fontWeight: 700,
                fontSize: 24,
                boxShadow: "0 12px 28px rgba(180,30,30,0.35)",
              }}
            >
              Dec rate €{room.decRate}
            </div>
          )}
        </div>
      </div>

      {/* Subtle 5-dot progress indicator */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 200, display: "flex", justifyContent: "center", gap: 12 }}>
        {ROOMS.map((r, k) => (
          <div
            key={r.id}
            style={{
              width: k === idx ? 38 : 12,
              height: 12,
              borderRadius: 6,
              background: k === idx ? "#fff" : "rgba(255,255,255,0.4)",
            }}
          />
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Beat 7: 5-Room mosaic flash + Wohna logo & CTA
const EndCard: React.FC<{ findAt: number; wohnaAt: number }> = ({ findAt, wohnaAt }) => {
  const f = useCurrentFrame();
  const logoPop = pop(f, 8, { damping: 16, stiffness: 100 });
  const ctaPop = pop(f, findAt, { damping: 14, stiffness: 105 });
  const pulse = 1 + 0.035 * Math.sin(Math.max(0, f - wohnaAt) / 4.5);

  return (
    <AbsoluteFill style={{ background: C.blueDeep }}>
      {/* 5 real rooms arranged in an energetic mosaic grid */}
      <div style={{ position: "absolute", inset: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr 1fr", gap: 10, padding: 10, opacity: 0.54 }}>
        {ROOMS.map((room, i) => {
          const p = pop(f, i * 3);
          return (
            <div
              key={room.id}
              style={{
                gridColumn: i === 4 ? "1 / 3" : undefined,
                borderRadius: 18,
                overflow: "hidden",
                transform: `scale(${0.92 + 0.08 * p})`,
                opacity: lerp(f, i * 3, i * 3 + 8, 0, 1),
              }}
            >
              <Img src={staticFile(room.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            </div>
          );
        })}
      </div>

      {/* Translucent Wohna Blue radial spotlight */}
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(20,55,154,0.80) 0%, rgba(11,28,88,0.91) 100%)" }} />
      <Snowfall />

      {/* Center Brand Lockup & CTA */}
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 76px", gap: 26 }}>
        <div style={{ transform: `scale(${logoPop})`, display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
          <Logo size={120} text={false} color="#fff" />
          <div style={{ fontFamily: HEAD, fontWeight: 900, fontSize: 64, color: "#fff", letterSpacing: 2 }}>
            WOHNA<Dot color={C.coral} />
          </div>
        </div>

        <Line at={10} size={74} color="#fff" align="center" style={{ marginTop: 8 }}>
          YOUR DECEMBER HOME IS WAITING<Dot />
        </Line>

        <div
          style={{
            marginTop: 18,
            padding: "26px 46px",
            borderRadius: 44,
            background: C.coral,
            color: "#fff",
            fontFamily: HEAD,
            fontWeight: 800,
            fontSize: 34,
            letterSpacing: 0.8,
            boxShadow: "0 24px 55px rgba(5,12,45,0.45)",
            transform: `scale(${ctaPop * pulse})`,
            opacity: lerp(f, findAt, findAt + 8, 0, 1),
            whiteSpace: "nowrap",
          }}
        >
          EXPLORE ROOMS ON WOHNA →
        </div>

        <div
          style={{
            fontFamily: UI,
            fontWeight: 600,
            fontSize: 30,
            color: "rgba(255,255,255,0.92)",
            opacity: lerp(f, findAt + 6, findAt + 14, 0, 1),
            marginTop: 4,
          }}
        >
          wohna.eu
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const Promo: React.FC<{ audio?: boolean }> = ({ audio = true }) => {
  const f = useCurrentFrame();

  // Hook continuous zoom: starts on cozy mug + snowy Vienna window, then glides closer on "Still no room?"
  const hookZoom = lerp(f, 0, S.lifestyle, 1.0, 1.18, INOUT);
  // Lifestyle camera: starts tight on suitcase/table warmth, pulls wide to reveal full Altbau roommate dinner
  const lf = Math.max(0, f - S.lifestyle);
  const lifeScale = lerp(lf, 0, S.reveal - S.lifestyle, 1.24, 1.02, OUT);
  const lifeY = lerp(lf, 0, S.reveal - S.lifestyle, 140, 0, OUT);

  // Booking timings relative to S.booking
  const sb = S.booking;
  const pickDate = Math.max(24, W(41) - sb - 4);
  const tapBook = Math.max(pickDate + 28, W(44) - sb);
  const confirmed = tapBook + 10;

  return (
    <AbsoluteFill style={{ background: C.offWhite }}>
      {/* 1 · THE HOOK (00:00–00:06) — Realistic student-room winter view + steaming mug */}
      <Sequence from={0} durationInFrames={S.lifestyle + 10}>
        <AbsoluteFill style={{ overflow: "hidden", background: "#141d34", isolation: "isolate" }}>
          <Img
            src={staticFile("img/winter.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${hookZoom})`,
              transformOrigin: "54% 48%",
            }}
          />
          <Snowfall clip={{ left: 320, top: 0, width: 760, height: 1120 }} />
          <SteamWisps x={520} y={990} />
          <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 680, background: "linear-gradient(180deg, rgba(12,18,38,0.68) 0%, rgba(12,18,38,0) 100%)" }} />
          <HookBanner
            text="MOVING TO VIENNA THIS DECEMBER?"
            sub={f >= S.hook2 ? "Still no room? Don't stress." : undefined}
          />
        </AbsoluteFill>
      </Sequence>

      {/* 2 · THE LIFESTYLE (00:06–00:09) — Roommates dinner & suitcase */}
      <Seq a={S.lifestyle} b={S.reveal} fade={10} tail={10}>
        <AbsoluteFill style={{ overflow: "hidden", background: "#1e1612" }}>
          <Img
            src={staticFile("img/dinner.png")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transform: `scale(${lifeScale}) translateY(${lifeY}px)`,
              transformOrigin: "30% 72%",
            }}
          />
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 700, background: "linear-gradient(0deg, rgba(15,20,38,0.82) 0%, rgba(15,20,38,0) 100%)" }} />
          <div style={{ position: "absolute", left: 72, right: 72, bottom: 260 }}>
            <Line at={4} size={74} color="#fff" style={{ textShadow: "0 6px 24px rgba(0,0,0,0.65)" }}>
              YOUR NEW VIENNA CHAPTER STARTS HERE<Dot />
            </Line>
          </div>
        </AbsoluteFill>
      </Seq>

      {/* 3 · THE BIG REVEAL (00:09–00:12) — Laptop swings in + 5 listings pop out */}
      <Seq a={S.reveal} b={S.rooms[0]} fade={10} tail={12}>
        <Backdrop tone="light" />
        <div style={{ position: "absolute", left: 72, right: 72, top: 185 }}>
          <Line at={4} size={68} color={C.navy} align="center">
            5 ROOMS TO DISCOVER 👀
          </Line>
          <div style={{ display: "flex", justifyContent: "center", marginTop: 18 }}>
            <div style={{ padding: "10px 26px", borderRadius: 28, background: C.blue, color: "#fff", fontFamily: UI, fontWeight: 700, fontSize: 26 }}>
              ❄️ DECEMBER MOVE-IN
            </div>
          </div>
        </div>
        <LaptopReveal burstAt={Math.max(16, W(21) - S.reveal)} />
      </Seq>

      {/* 4 · THE PROPERTY DROP (00:12–00:21) — 5 real Wohna rooms synced to 125 BPM bars */}
      {ROOMS.map((room, i) => {
        const a = S.rooms[i];
        const b = i < 4 ? S.rooms[i + 1] : S.booking;
        return (
          <Sequence key={room.id} from={a} durationInFrames={b - a + (i < 4 ? 12 : 9)}>
            <RoomSlide room={room} idx={i} len={b - a} />
          </Sequence>
        );
      })}

      {/* 5 · BOOKING MADE SIMPLE (00:21–00:26) — Real Wohna mobile booking flow */}
      <Seq a={S.booking} b={S.trust} fade={8} tail={9}>
        <Backdrop tone="light" />
        <div style={{ position: "absolute", left: 72, right: 72, top: 185, display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
          <Line at={8} size={58} color={C.blue} align="center">PICK YOUR DATES<Dot /></Line>
          <Line at={Math.max(22, W(42) - sb)} size={58} color={C.navy} align="center">REQUEST TO BOOK<Dot /></Line>
          <Line at={Math.max(40, W(46) - sb)} size={58} color={C.coral} align="center">MOVE IN<Dot color={C.blue} /></Line>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 470, display: "flex", justifyContent: "center", opacity: lerp(f - S.booking, 8, 15, 0, 1) }}>
          <PhoneBookingFlow pickDate={pickDate} tapBook={tapBook} confirmed={confirmed} />
        </div>
      </Seq>

      {/* 6 · THE TRUST MOMENT (00:26–00:30) — Verified listings & payment protection */}
      <Seq a={S.trust} b={S.cta} fade={8} tail={10}>
        <Backdrop tone="blue" />
        <div style={{ position: "absolute", left: 72, right: 72, top: 220, display: "flex", flexDirection: "column", gap: 12 }}>
          <Line at={8} size={74} color="#fff">VERIFIED LISTINGS<Dot /></Line>
          <Line at={Math.max(24, W(54) - S.trust)} size={74} color="#fff">PAYMENT PROTECTION<Dot /></Line>
        </div>
        <div style={{ position: "absolute", left: 0, right: 0, top: 580, display: "flex", justifyContent: "center", opacity: lerp(f - S.trust, 8, 15, 0, 1) }}>
          <TrustCard shieldAt={Math.max(20, W(54) - S.trust - 4)} />
        </div>
      </Seq>

      {/* 7 · THE CTA (00:30–00:35) — 5-room grid flash + Wohna logo & CTA */}
      <Seq a={S.cta} b={99999} fade={10} tail={0}>
        <EndCard findAt={Math.max(18, W(63) - S.cta)} wohnaAt={Math.max(30, W(67) - S.cta)} />
      </Seq>

      {audio && <Audio src={staticFile("audio/mix.wav")} />}
    </AbsoluteFill>
  );
};
