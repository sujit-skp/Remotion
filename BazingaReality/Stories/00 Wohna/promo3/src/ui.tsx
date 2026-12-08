import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { C, HEAD, lerp, Logo, OUT, pop, UI } from "./kit";
import { ROOMS } from "./listings";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Ico: React.FC<{ d: string; s?: number; c?: string }> = ({ d, s = 20, c = C.ink }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const I = {
  search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.5 16.5L21 21",
  pin: "M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21zM12 8.5a2 2 0 1 0 0 4a2 2 0 0 0 0-4",
  cal: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4",
  check: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M8 12.3l2.7 2.7L16 9.5",
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  share: "M18 8a3 3 0 1 0 0-6a3 3 0 0 0 0 6M6 15a3 3 0 1 0 0-6a3 3 0 0 0 0 6M18 22a3 3 0 1 0 0-6a3 3 0 0 0 0 6M8.6 13.5l6.8 4M15.4 6.5l-6.8 4",
  users: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0 8a4 4 0 0 0 0-8M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  bed: "M3 7v11M3 14h18v4M21 14v-3a2 2 0 0 0-2-2H9v5",
  shield: "M12 2L20 6v6c0 5.5-3.4 9.6-8 11c-4.6-1.4-8-5.5-8-11V6z",
  doc: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M9 15l2 2l4-4",
  close: "M18 6L6 18M6 6l12 12",
  left: "M15 18l-6-6l6-6",
  right: "M9 18l6-6l-6-6",
};

export const TouchCursor: React.FC<{ path: [number, number, number][]; clicks?: number[] }> = ({ path, clicks = [] }) => {
  const f = useCurrentFrame();
  const fr = path.map((p) => p[0]);
  const ease = (t: number) => t * t * (3 - 2 * t);
  const x = interpolate(f, fr, path.map((p) => p[1]), { ...clamp, easing: ease });
  const y = interpolate(f, fr, path.map((p) => p[2]), { ...clamp, easing: ease });
  const c = clicks.find((k) => f >= k && f < k + 16);
  const down = c !== undefined && f - c < 5;
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 60, opacity: lerp(f, fr[0], fr[0] + 6, 0, 1) }}>
      {c !== undefined && (
        <div
          style={{
            position: "absolute",
            left: -30,
            top: -30,
            width: 60,
            height: 60,
            borderRadius: 30,
            border: `4px solid ${C.blue}`,
            transform: `scale(${0.4 + (f - c) / 10})`,
            opacity: 1 - (f - c) / 16,
          }}
        />
      )}
      <div
        style={{
          position: "absolute",
          left: -20,
          top: -20,
          width: 40,
          height: 40,
          borderRadius: 20,
          background: "rgba(30,79,204,0.28)",
          border: "3px solid #fff",
          boxShadow: "0 6px 16px rgba(0,0,0,0.28)",
          transform: `scale(${down ? 0.8 : 1})`,
        }}
      />
    </div>
  );
};

// Beat 3: Laptop swings in, opens wohna.eu, and 5 real room cards pop out of the screen!
export const LaptopReveal: React.FC<{ burstAt: number }> = ({ burstAt }) => {
  const f = useCurrentFrame();
  const enter = pop(f, 0, { damping: 18, stiffness: 80 });
  const swing = lerp(f, 0, 18, -8, 0);
  const scale = lerp(f, 0, 20, 0.84, 1);

  // Fan offsets for the 5 popped room cards (framed cleanly below the top header pills)
  const fan = [
    { x: -335, y: -235, r: -7 },
    { x: 335, y: -225, r: 7 },
    { x: -345, y: 290, r: 5 },
    { x: 345, y: 280, r: -6 },
    { x: 0, y: -305, r: 0 },
  ];

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", isolation: "isolate" }}>
      {/* Sleek Laptop Frame */}
      <div
        style={{
          transform: `translateY(${(1 - enter) * 140 + 110}px) rotate(${swing}deg) scale(${scale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <div
          style={{
            width: 880,
            height: 550,
            borderRadius: "28px 28px 10px 10px",
            background: "#161b26",
            padding: 16,
            boxShadow: "0 40px 90px rgba(20,35,85,0.26)",
          }}
        >
          <div style={{ width: "100%", height: "100%", borderRadius: 16, overflow: "hidden", background: "#fff", fontFamily: UI, display: "flex", flexDirection: "column" }}>
            {/* Browser chrome */}
            <div style={{ height: 34, background: "#eef0f5", display: "flex", alignItems: "center", padding: "0 14px", gap: 7 }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 10, height: 10, borderRadius: 5, background: c }} />)}
              <div style={{ marginLeft: 14, flex: 1, maxWidth: 320, height: 22, borderRadius: 11, background: "#fff", display: "flex", alignItems: "center", padding: "0 12px", fontSize: 12, color: C.muted }}>
                🔒&nbsp; wohna.eu/vienna/december
              </div>
            </div>
            {/* Wohna Header */}
            <div style={{ height: 54, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 24px", justifyContent: "space-between" }}>
              <Logo size={28} textSize={18} color={C.logo} />
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <div style={{ padding: "6px 14px", borderRadius: 18, background: C.soft, fontSize: 13, fontWeight: 600, color: C.ink }}>Vienna · Dec 1</div>
                <div style={{ padding: "6px 16px", borderRadius: 18, background: C.blue, fontSize: 13, fontWeight: 600, color: "#fff" }}>5 rooms open</div>
              </div>
            </div>
            {/* Mini Search Results inside screen */}
            <div style={{ flex: 1, padding: "18px 24px", background: C.soft, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: HEAD, fontSize: 22, fontWeight: 800, color: C.ink }}>December Shortlist · Vienna</div>
                <div style={{ fontSize: 13, color: C.blue, fontWeight: 600 }}>✓ Verified listings</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, flex: 1 }}>
                {ROOMS.slice(0, 3).map((r) => (
                  <div key={r.id} style={{ borderRadius: 14, overflow: "hidden", background: "#fff", border: `1px solid ${C.line}`, display: "flex", flexDirection: "column" }}>
                    <Img src={staticFile(r.img)} style={{ width: "100%", height: 185, objectFit: "cover" }} />
                    <div style={{ padding: "10px 12px" }}>
                      <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.name}</div>
                      <div style={{ fontSize: 12, color: C.muted }}>{r.district} · €{r.price}/mo</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Laptop base lip */}
        <div style={{ width: 960, height: 22, borderRadius: "0 0 18px 18px", background: "linear-gradient(180deg, #d7dce6, #b7bfd0)", boxShadow: "0 14px 30px rgba(15,25,60,0.22)" }}>
          <div style={{ width: 120, height: 6, margin: "0 auto", borderRadius: "0 0 6px 6px", background: "#98a2b8" }} />
        </div>
      </div>

      {/* Five Property Cards popping out of the screen */}
      {ROOMS.map((room, i) => {
        const start = burstAt + i * 3;
        const p = pop(f, start, { damping: 14, stiffness: 110 });
        const pos = fan[i];
        return (
          <div
            key={room.id}
            style={{
              position: "absolute",
              left: "50%",
              top: "57%",
              width: 265,
              marginLeft: -132,
              marginTop: -118,
              borderRadius: 20,
              overflow: "hidden",
              background: "#fff",
              border: `2px solid rgba(30,79,204,0.18)`,
              boxShadow: "0 24px 55px rgba(15,30,85,0.28)",
              transform: `translate(${pos.x * p}px, ${pos.y * p}px) rotate(${pos.r * p}deg) scale(${0.2 + 0.8 * p})`,
              opacity: lerp(f, start, start + 5, 0, 1),
              zIndex: i === 4 ? 12 : 10 + i,
              fontFamily: UI,
            }}
          >
            <div style={{ position: "relative", height: 155 }}>
              <Img src={staticFile(room.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 10, top: 10, padding: "4px 10px", borderRadius: 12, background: C.blue, color: "#fff", fontSize: 12, fontWeight: 700 }}>
                {room.slot}
              </div>
            </div>
            <div style={{ padding: "10px 14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{room.district}</div>
                <div style={{ fontSize: 11, color: C.muted }}>Dec move-in</div>
              </div>
              <div style={{ fontSize: 17, fontWeight: 800, color: C.blue }}>€{room.price}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

// Beat 5: Authentic Wohna Mobile Booking Flow (rebuilt faithfully from listing.png & dates.png)
export const PhoneBookingFlow: React.FC<{ pickDate: number; tapBook: number; confirmed: number }> = ({
  pickDate, tapBook, confirmed,
}) => {
  const f = useCurrentFrame();
  const room = ROOMS[2]; // Bäuerlegasse R3 #112 (exact match to listing.png & dates.png)
  const calSlide = lerp(f, 8, 22, 1, 0, OUT) * (1 - lerp(f, pickDate + 10, pickDate + 22, 0, 1));
  const calOpen = f >= 6 && f < pickDate + 24;
  const dateChosen = f >= pickDate;
  const bookPressed = f >= tapBook && f < tapBook + 6;
  const isSent = f >= confirmed;
  const sentPop = pop(f, confirmed, { damping: 14, stiffness: 110 });

  // Calendar grid for December 2026 (Dec 1, 2026 = Tuesday!)
  const days = [null, null, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31];

  return (
    <div style={{ width: 580, height: 1160, borderRadius: 68, background: "#141824", padding: 16, boxShadow: "0 45px 100px rgba(15,30,85,0.34)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 54, overflow: "hidden", background: "#fff", fontFamily: UI, position: "relative" }}>
        {/* Dynamic island notch */}
        <div style={{ height: 48, display: "flex", justifyContent: "center", alignItems: "center" }}>
          <div style={{ width: 136, height: 32, borderRadius: 16, background: "#141824" }} />
        </div>

        {/* Real Wohna mobile navbar (matches dates.png / listing.png) */}
        <div style={{ height: 74, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 24px", borderBottom: `1px solid ${C.line}` }}>
          <Logo size={34} textSize={21} color={C.logo} />
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ padding: "8px 18px", borderRadius: 12, background: C.blue, color: "#fff", fontSize: 16, fontWeight: 600 }}>Login</div>
            <span style={{ fontSize: 26, color: C.ink }}>☰</span>
          </div>
        </div>

        {/* Main Listing Body (listing.png) */}
        {!isSent ? (
          <div style={{ padding: "20px 24px" }}>
            <div style={{ position: "relative", borderRadius: 22, overflow: "hidden", height: 330 }}>
              <Img src={staticFile(room.img)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", right: 16, bottom: 16, padding: "10px 18px", borderRadius: 14, background: "#fff", color: "#991b1b", fontSize: 15, fontWeight: 700, boxShadow: "0 6px 18px rgba(0,0,0,0.18)" }}>
                View All Photos
              </div>
            </div>
            {/* Thumbnail strip */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginTop: 12 }}>
              {["img/room-3.webp", "img/room-0.webp", "img/room-1.webp", "img/room-4.webp"].map((im, idx) => (
                <Img key={idx} src={staticFile(im)} style={{ width: "100%", height: 84, borderRadius: 12, objectFit: "cover", border: idx === 0 ? `2px solid ${C.blue}` : "none" }} />
              ))}
            </div>
            <div style={{ fontFamily: HEAD, fontSize: 32, fontWeight: 800, color: C.navy, marginTop: 18 }}>{room.name}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 18, color: C.blue, marginTop: 4 }}>
              <Ico d={I.pin} s={18} c={C.blue} /> Vienna,{room.postcode}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginTop: 14, fontSize: 17, color: C.navy, fontWeight: 500 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Ico d={I.users} s={18} c={C.navy} /> Shared Apartment</span>
              <span>📐 {room.size}</span>
              <span>🛋️ Furnished</span>
            </div>
            <div style={{ display: "flex", gap: 12, marginTop: 18 }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, border: "1.5px solid #c9d2e8", display: "grid", placeItems: "center" }}><Ico d={I.heart} s={22} c="#991b1b" /></div>
              <div style={{ width: 52, height: 52, borderRadius: 14, border: "1.5px solid #c9d2e8", display: "grid", placeItems: "center" }}><Ico d={I.share} s={22} c="#991b1b" /></div>
              <div style={{ flex: 1, height: 52, borderRadius: 14, background: dateChosen ? "#eef3ff" : C.soft, border: `1.5px solid ${dateChosen ? C.blue : C.line}`, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 15, fontWeight: 600, color: dateChosen ? C.blue : C.muted }}>
                <Ico d={I.cal} s={18} c={dateChosen ? C.blue : C.muted} />
                {dateChosen ? "Move-in: 1 Dec 2026" : "Select move-in date"}
              </div>
            </div>
          </div>
        ) : (
          /* Booking Request Sent Confirmation Screen */
          <div style={{ padding: "36px 28px", transform: `translateY(${(1 - sentPop) * 32}px)`, opacity: Math.min(1, sentPop * 1.4) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 68, height: 68, borderRadius: 34, background: C.green, color: "#fff", display: "grid", placeItems: "center", fontSize: 36, fontWeight: 700, transform: `scale(${sentPop})` }}>
                ✓
              </div>
              <div>
                <div style={{ fontFamily: HEAD, fontSize: 34, fontWeight: 800, color: C.ink }}>Request Sent!</div>
                <div style={{ fontSize: 16, color: C.amber, fontWeight: 700 }}>● Request Pending · 48h review</div>
              </div>
            </div>
            <div style={{ marginTop: 24, borderRadius: 20, border: `1px solid ${C.line}`, overflow: "hidden", background: C.soft }}>
              <Img src={staticFile(room.img)} style={{ width: "100%", height: 210, objectFit: "cover" }} />
              <div style={{ padding: "16px 20px" }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: C.ink }}>{room.name}</div>
                <div style={{ fontSize: 16, color: C.muted, marginTop: 2 }}>Vienna · {room.district} · €{room.price}/month</div>
                <div style={{ marginTop: 10, display: "inline-block", padding: "6px 14px", borderRadius: 12, background: "#eef3ff", color: C.blue, fontSize: 15, fontWeight: 700 }}>
                  📅 Move-in: 01 Dec 2026
                </div>
              </div>
            </div>
            <div style={{ marginTop: 22, borderRadius: 18, border: `1px solid ${C.line}`, padding: "18px 20px", background: "#fff" }}>
              <div style={{ fontWeight: 700, fontSize: 18, color: C.ink, marginBottom: 10 }}>What happens next</div>
              {[
                ["Request Sent", C.green, "✓"],
                ["Landlord Reviews Your Request", C.amber, "•"],
                ["Pay Securely After Approval", C.blue, "•"],
                ["Sign Contract & Move In", C.muted, "•"],
              ].map(([label, col, ic]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "7px 0", fontSize: 16, color: C.ink }}>
                  <span style={{ width: 26, height: 26, borderRadius: 13, border: `2px solid ${col}`, color: col, display: "grid", placeItems: "center", fontWeight: 700, fontSize: 14 }}>{ic}</span>
                  {label}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Sticky Bottom CTA Bar (matches listing.png exactly) */}
        {!isSent && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "#fff", borderTop: `1px solid ${C.line}`, padding: "14px 24px 28px" }}>
            <div style={{ textAlign: "center", fontSize: 14, color: C.muted, marginBottom: 10 }}>Non-binding request • Pay after approval</div>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ fontSize: 28, fontWeight: 800, color: C.navy }}>
                €{room.price} <span style={{ fontSize: 15, fontWeight: 500, color: C.muted }}>/month</span>
              </div>
              <div
                style={{
                  flex: 1,
                  height: 60,
                  borderRadius: 14,
                  background: bookPressed ? C.navy : "#4b6bd6",
                  color: "#fff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: 20,
                  fontWeight: 700,
                  transform: `scale(${bookPressed ? 0.95 : 1})`,
                  boxShadow: f >= tapBook - 8 && f < tapBook + 6 ? "0 0 0 6px rgba(30,79,204,0.28)" : "none",
                }}
              >
                Request to Book
              </div>
            </div>
          </div>
        )}

        {/* Real "When?" Calendar Modal Sheet (matches dates.png) */}
        {calOpen && (
          <>
            <div style={{ position: "absolute", inset: 0, background: `rgba(15,23,42,${0.32 * (1 - calSlide)})` }} />
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                bottom: 0,
                background: "#fff",
                borderRadius: "34px 34px 0 0",
                padding: "28px 28px 36px",
                boxShadow: "0 -14px 40px rgba(0,0,0,0.22)",
                transform: `translateY(${calSlide * 640}px)`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ fontFamily: HEAD, fontSize: 28, fontWeight: 800, color: C.ink }}>When?</div>
                <Ico d={I.close} s={24} c={C.ink} />
              </div>
              <div style={{ display: "flex", gap: 14, marginTop: 18 }}>
                <div style={{ flex: 1, padding: "12px 16px", borderRadius: 16, border: `2px solid ${dateChosen ? C.blue : C.line}`, background: "#fff" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.blue }}>MOVE IN</div>
                  <div style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginTop: 2 }}>{dateChosen ? "1 Dec 2026" : "Select date"}</div>
                </div>
                <div style={{ flex: 1, padding: "12px 16px", borderRadius: 16, border: `1.5px solid ${C.line}`, background: "#fff" }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: C.blue }}>MOVE OUT</div>
                  <div style={{ fontSize: 19, fontWeight: 600, color: C.muted, marginTop: 2 }}>from 28 Feb</div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 24 }}>
                <div style={{ fontSize: 21, fontWeight: 700, color: C.blue }}>December 2026</div>
                <div style={{ display: "flex", gap: 16 }}><Ico d={I.left} s={20} c={C.blue} /><Ico d={I.right} s={20} c={C.blue} /></div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginTop: 16, textAlign: "center", fontSize: 15, color: C.blue, fontWeight: 600 }}>
                {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => <div key={d}>{d}</div>)}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6, marginTop: 10, textAlign: "center", fontSize: 18 }}>
                {days.map((d, i) => {
                  const sel = d === 1 && dateChosen;
                  return (
                    <div
                      key={i}
                      style={{
                        height: 52,
                        borderRadius: 26,
                        display: "grid",
                        placeItems: "center",
                        background: sel ? C.blue : d ? "#f3f5fc" : "transparent",
                        color: sel ? "#fff" : C.ink,
                        fontWeight: sel ? 800 : 500,
                        transform: `scale(${sel ? 1.06 : 1})`,
                      }}
                    >
                      {d ?? ""}
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}

        {/* Touch fingertip */}
        <TouchCursor
          path={[
            [6, 300, 960],
            [pickDate - 4, 212, 780],
            [pickDate + 8, 212, 780],
            [tapBook - 4, 445, 1102],
            [tapBook + 8, 445, 1102],
          ]}
          clicks={[pickDate, tapBook]}
        />
      </div>
    </div>
  );
};

// Beat 6: Trust Moment (Verified Listings + Payment Protection + Digital Contract)
export const TrustCard: React.FC<{ shieldAt: number }> = ({ shieldAt }) => {
  const f = useCurrentFrame();
  const cardPop = pop(f, 0, { damping: 18, stiffness: 90 });
  const shieldPop = pop(f, shieldAt, { damping: 14, stiffness: 105 });
  const draw = lerp(f, shieldAt + 4, shieldAt + 18, 0, 1);

  return (
    <div style={{ width: 936, display: "flex", flexDirection: "column", gap: 30, fontFamily: UI, transform: `translateY(${(1 - cardPop) * 60}px)`, opacity: lerp(f, 0, 10, 0, 1) }}>
      {/* Booking confirmation & contract card */}
      <div style={{ background: "#fff", borderRadius: 36, padding: "40px 42px", boxShadow: "0 36px 80px rgba(8,20,70,0.34)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
            <div style={{ width: 72, height: 72, borderRadius: 36, background: "#e8f8ee", color: C.green, display: "grid", placeItems: "center", fontSize: 38, fontWeight: 800 }}>✓</div>
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: C.green, letterSpacing: 0.6 }}>BOOKING CONFIRMED</div>
              <div style={{ fontFamily: HEAD, fontSize: 34, fontWeight: 800, color: C.ink }}>Verified Provider · Vienna</div>
            </div>
          </div>
          <Logo size={46} text={false} color={C.logo} />
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginTop: 30 }}>
          <div style={{ padding: "22px 22px", borderRadius: 22, background: C.soft, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 16, background: "#e8eeff", display: "grid", placeItems: "center" }}>
              <Ico d={I.doc} s={26} c={C.blue} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>Digital Contract</div>
              <div style={{ fontSize: 15, color: C.muted }}>Sign online before arrival</div>
            </div>
          </div>

          <div style={{ padding: "22px 22px", borderRadius: 22, background: C.soft, display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 52, height: 52, borderRadius: 16, background: "#e8eeff", display: "grid", placeItems: "center" }}>
              <Ico d={I.check} s={26} c={C.blue} />
            </div>
            <div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>Verified Listings</div>
              <div style={{ fontSize: 15, color: C.muted }}>Checked & vetted rooms</div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Protection Shield Card */}
      <div
        style={{
          background: "rgba(255,255,255,0.16)",
          border: "2px solid rgba(255,255,255,0.34)",
          borderRadius: 36,
          padding: "36px 40px",
          display: "flex",
          alignItems: "center",
          gap: 30,
          backdropFilter: "blur(10px)",
          transform: `scale(${0.92 + 0.08 * shieldPop})`,
          opacity: lerp(f, shieldAt, shieldAt + 8, 0, 1),
        }}
      >
        <svg width="108" height="122" viewBox="0 0 24 28">
          <path d="M12 1 L22 5 V13 C22 20 17.5 24.5 12 27 C6.5 24.5 2 20 2 13 V5 Z" fill="rgba(255,255,255,0.18)" stroke="#fff" strokeWidth="1.7" />
          <path
            d="M7.5 13.5 L10.8 16.8 L16.8 10"
            fill="none"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="14"
            strokeDashoffset={14 * (1 - draw)}
          />
        </svg>
        <div style={{ color: "#fff" }}>
          <div style={{ fontFamily: HEAD, fontSize: 36, fontWeight: 800 }}>Payment Protection Built In</div>
          <div style={{ fontSize: 21, opacity: 0.92, marginTop: 6 }}>Pay securely through Wohna · €99 flat booking fee</div>
        </div>
      </div>

      {/* Supporting confidence chips */}
      <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap", opacity: lerp(f, shieldAt + 6, shieldAt + 14, 0, 1) }}>
        {["✓ Non-binding request", "✓ 48h cancellation protection", "✓ Book before you arrive"].map((txt) => (
          <div
            key={txt}
            style={{
              padding: "12px 22px",
              borderRadius: 28,
              background: "rgba(255,255,255,0.14)",
              border: "1px solid rgba(255,255,255,0.28)",
              color: "#fff",
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {txt}
          </div>
        ))}
      </div>
    </div>
  );
};
