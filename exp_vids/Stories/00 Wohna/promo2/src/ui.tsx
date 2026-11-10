// Wohna website screens, rebuilt from the client's screenshots in the brief (booking request + payment schedule,
// "Request Sent!" page, mobile Bookings). Labels follow the real UI; names and addresses are made up.
import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Avatar, C, HEAD, lerp, Logo, pop, UI } from "./kit";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Browser: React.FC<{ w: number; h: number; children: React.ReactNode; search?: boolean }> = ({ w, h, children, search = true }) => (
  <div style={{ width: w, height: h, borderRadius: 22, overflow: "hidden", background: "#fff", boxShadow: "0 40px 90px rgba(18,28,70,.25)", fontFamily: UI, display: "flex", flexDirection: "column" }}>
    <div style={{ height: 44, background: "#eef0f5", display: "flex", alignItems: "center", padding: "0 18px", gap: 8 }}>
      {["#ff5f57", "#febc2e", "#28c840"].map((c) => <div key={c} style={{ width: 13, height: 13, borderRadius: 7, background: c }} />)}
      <div style={{ marginLeft: 22, flex: 1, maxWidth: 460, height: 28, borderRadius: 14, background: "#fff", display: "flex", alignItems: "center", padding: "0 14px", fontSize: 15, color: C.muted }}>
        🔒&nbsp; wohna.eu
      </div>
    </div>
    <div style={{ height: 70, borderBottom: `1px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 28px", gap: 20 }}>
      <Logo size={34} textSize={22} />
      <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
        {search && (
          <div style={{ width: 420, height: 44, borderRadius: 22, border: `1px solid ${C.line}`, display: "flex", alignItems: "center", padding: "0 6px 0 20px", fontSize: 15, color: "#9aa0ab" }}>
            <span style={{ flex: 1 }}>Where?</span><span style={{ borderLeft: `1px solid ${C.line}`, paddingLeft: 14, flex: 1, fontSize: 13 }}>When?</span>
            <div style={{ width: 34, height: 34, borderRadius: 17, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontSize: 16 }}>⌕</div>
          </div>
        )}
      </div>
      <span style={{ fontSize: 15, color: C.ink }}>🌐 EN</span>
      <span style={{ fontSize: 20, color: C.ink }}>♡</span>
      <div style={{ width: 40, height: 40, borderRadius: 20, background: "#6d3fd6", color: "#fff", display: "grid", placeItems: "center", fontWeight: 600, fontSize: 15 }}>W</div>
    </div>
    <div style={{ flex: 1, position: "relative", background: C.soft }}>{children}</div>
  </div>
);

// Mouse pointer with a coral click ripple
export const Cursor: React.FC<{ path: [number, number, number][]; clicks?: number[] }> = ({ path, clicks = [] }) => {
  const f = useCurrentFrame();
  const fr = path.map((p) => p[0]);
  const x = interpolate(f, fr, path.map((p) => p[1]), { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const y = interpolate(f, fr, path.map((p) => p[2]), { ...clamp, easing: (t) => 1 - (1 - t) ** 3 });
  const c = clicks.find((k) => f >= k && f < k + 12);
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 50 }}>
      {c !== undefined && (
        <div style={{ position: "absolute", left: -22, top: -22, width: 44, height: 44, borderRadius: 22, border: `3px solid ${C.coral}`, transform: `scale(${0.4 + (f - c) / 8})`, opacity: 1 - (f - c) / 12 }} />
      )}
      <svg width="30" height="34" viewBox="0 0 30 34" style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.3))", transform: c !== undefined && f - c < 4 ? "scale(.88)" : undefined }}>
        <path d="M2 2 L2 27 L9 21 L14 32 L19 30 L14 19 L23 19 Z" fill="#fff" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const Field: React.FC<{ label: string; value: string; active: boolean; filled: boolean; w: number }> = ({ label, value, active, filled, w }) => (
  <div style={{ width: w, padding: "14px 18px", borderRadius: 16, border: `2px solid ${active ? C.coral : C.line}`, background: "#fff", boxShadow: active ? "0 0 0 6px rgba(255,90,87,.14)" : "none" }}>
    <div style={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>{label}</div>
    <div style={{ fontSize: 20, color: filled ? C.ink : "#b6bac4", fontWeight: 600, marginTop: 2 }}>{filled ? value : "Add"}</div>
  </div>
);

const persona = (f: number, t: { daniel: number; couple: number }) => (f < t.daniel ? 0 : f < t.couple ? 1 : 2);
const PEOPLE = [
  { name: "Mia", who: ["mia"] as const, look: "a furnished room" },
  { name: "Daniel", who: ["daniel"] as const, look: "a studio" },
  { name: "Aisha & Jonas", who: ["aisha", "jonas"] as const, look: "a whole apartment" },
];

// Search: dates (Mia) -> budget (Daniel) -> type (the couple) -> Search -> verified results
export const SearchPage: React.FC<{ t: { dates: number; budget: number; type: number; daniel: number; couple: number; search: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const who = persona(f, t);
  const P = PEOPLE[who];
  const budgetP = lerp(f, t.budget - 4, t.budget + 10, 0, 1);
  const typeSel = f >= t.budget ? 1 : f >= t.dates + 4 ? 0 : -1; // Mia: rooms; Daniel and the couple: studios & apartments
  const results = f >= t.search + 6;
  return (
    <div style={{ position: "absolute", inset: 0, padding: "34px 40px", fontFamily: UI }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, height: 56 }}>
        <div style={{ position: "relative", width: 100, height: 56 }}>
          {PEOPLE.map((pp, k) => {
            const start = [0, t.daniel, t.couple][k], next = [t.daniel, t.couple, 1e9][k];
            const o = (k === 0 ? 1 : lerp(f, start - 4, start + 10, 0, 1)) * (1 - lerp(f, next - 4, next + 10, 0, 1));
            return <div key={k} style={{ position: "absolute", left: 0, top: 0, display: "flex", opacity: o }}>{pp.who.map((w, i) => <div key={w} style={{ marginLeft: i ? -16 : 0 }}><Avatar who={w} size={56} /></div>)}</div>;
          })}
        </div>
        <div style={{ position: "relative", height: 34, flex: 1 }}>
          {PEOPLE.map((pp, i) => {
            const start = [0, t.daniel, t.couple][i], next = [t.daniel, t.couple, 1e9][i];
            const o = (i === 0 ? 1 : lerp(f, start - 4, start + 10, 0, 1)) * (1 - lerp(f, next - 4, next + 10, 0, 1));
            return <div key={i} style={{ position: "absolute", left: 0, top: 0, whiteSpace: "nowrap", fontSize: 22, color: C.ink, opacity: o, transform: `translateY(${(1 - o) * 8}px)` }}><b>{pp.name}</b> is looking for {pp.look}</div>;
          })}
        </div>
      </div>
      <div style={{ marginTop: 22, background: "#fff", borderRadius: 24, padding: 24, boxShadow: "0 10px 30px rgba(20,30,80,.08)" }}>
        <div style={{ display: "flex", gap: 14 }}>
          <Field label="Move-in" value="1 Dec 2026" active={f >= t.dates - 6 && f < t.budget - 4} filled={f >= t.dates} w={250} />
          <Field label="Rental duration" value="12 months" active={false} filled={f >= t.dates + 6} w={250} />
          <div style={{ flex: 1, padding: "14px 20px", borderRadius: 16, border: `2px solid ${f >= t.budget - 6 && f < t.type - 4 ? C.coral : C.line}`, background: "#fff" }}>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: C.muted, fontWeight: 500 }}>
              <span>Monthly budget</span>
              <b style={{ color: C.ink, fontSize: 16 }}>up to €{Math.round(450 + budgetP * 750).toLocaleString("en")}</b>
            </div>
            <div style={{ position: "relative", height: 8, borderRadius: 4, background: C.line, marginTop: 18 }}>
              <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${20 + budgetP * 55}%`, borderRadius: 4, background: C.blue }} />
              <div style={{ position: "absolute", left: `${20 + budgetP * 55}%`, top: -9, width: 26, height: 26, marginLeft: -13, borderRadius: 13, background: "#fff", border: `3px solid ${C.coral}` }} />
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 20, alignItems: "center" }}>
          <span style={{ fontSize: 15, color: C.muted, marginRight: 6 }}>Type</span>
          {["Rooms & Student Living", "Studios & Apartments", "Business & Project Stays"].map((n, i) => (
            <div key={n} style={{ padding: "9px 14px", borderRadius: 22, fontSize: 15, fontWeight: 600, whiteSpace: "nowrap", border: `2px solid ${typeSel === i ? C.coral : C.line}`, background: typeSel === i ? "rgba(255,90,87,.10)" : "#fff", color: typeSel === i ? C.coral : C.ink, transform: `scale(${typeSel === i ? 1 + 0.07 * (1 - pop(f, i === 0 ? t.dates + 4 : f >= t.type ? t.type : t.budget)) : 1})` }}>{n}</div>
          ))}
          <div style={{ flex: 1 }} />
          <div style={{ padding: "14px 34px", borderRadius: 26, background: C.coral, color: "#fff", fontSize: 20, fontWeight: 700, transform: `scale(${f >= t.search && f < t.search + 5 ? 0.92 : 1})`, boxShadow: "0 10px 24px rgba(255,90,87,.35)" }}>Search</div>
        </div>
      </div>
      <div style={{ display: "flex", gap: 18, marginTop: 18 }}>
        {["stay-homes", "interior", "stay-business"].map((img, i) => {
          const p = pop(f, t.search + 6 + i * 3);
          return (
            <div key={img} style={{ flex: 1, height: 150, borderRadius: 18, overflow: "hidden", background: "#fff", opacity: 0, transform: `translateY(${(1 - p) * 40}px)`, boxShadow: "0 10px 26px rgba(20,30,80,.10)", position: "relative" }}>
              <Img src={staticFile(`img/${img}.webp`)} style={{ width: "100%", height: 100, objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 12, top: 12, padding: "4px 10px", borderRadius: 12, background: "#fff", color: C.blue, fontSize: 13, fontWeight: 600 }}>✓ Verified</div>
              <div style={{ padding: "8px 14px", fontSize: 16, fontWeight: 600, color: C.ink }}>{["Apartment · Vienna", "Studio · Vienna", "Room · Vienna"][i]}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const Row: React.FC<{ k: string; v: string; at: number; bold?: boolean; big?: boolean; accent?: string }> = ({ k, v, at, bold, big, accent }) => {
  const f = useCurrentFrame();
  const p = pop(f, at, { damping: 12 });
  const hl = lerp(f, at, at + 12, 0, 1) * (1 - lerp(f, at + 40, at + 70, 0, 1));
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 10px", margin: "0 -10px", borderRadius: 10, background: `rgba(255,90,87,${0.10 * hl})`, fontSize: big ? 21 : 17, fontWeight: bold ? 700 : 500, color: C.ink }}>
      <span>{k}</span>
      <span style={{ color: accent ?? C.ink, transform: `scale(${1 + 0.07 * hl})`, transformOrigin: "right center", display: "inline-block" }}>{v}</span>
    </div>
  );
};

// Listing (photos + verified provider) with the real Payment Schedule structure; amounts expand on "Check the costs"
export const ListingPage: React.FC<{ t: { open: number; costs: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const v = pop(f, t.open + 10);
  const block = (title: string, sub: string, at: number, children: React.ReactNode) => (
    <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 7, marginTop: 7, opacity: lerp(f, at - 4, at + 4, 0.35, 1) }}>
      <div style={{ fontSize: 17, fontWeight: 700, color: C.ink }}>{title}</div>
      <div style={{ fontSize: 13, color: C.muted, marginBottom: 4 }}>{sub}</div>
      {children}
    </div>
  );
  return (
    <div style={{ position: "absolute", inset: 0, padding: 30, display: "flex", gap: 26, fontFamily: UI }}>
      <div style={{ flex: 1.25 }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gridTemplateRows: "1fr 1fr", gap: 10, height: 290, borderRadius: 20, overflow: "hidden" }}>
          <Img src={staticFile("img/stay-business.webp")} style={{ gridRow: "1 / 3", width: "100%", height: "100%", objectFit: "cover" }} />
          <Img src={staticFile("img/interior.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          <Img src={staticFile("img/stay-homes.webp")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 700, color: C.ink, marginTop: 18 }}>Bright Studio, Courtyard Side</div>
        <div style={{ fontSize: 17, color: C.muted, marginTop: 2 }}>📍 Vienna · Studios & Apartments</div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginTop: 16, padding: "10px 18px 10px 10px", borderRadius: 30, background: "#fff", border: `2px solid ${C.blue}`, transform: `scale(${0.9 + 0.1 * v})`, opacity: v, boxShadow: `0 0 0 ${8 * (1 - lerp(f, t.open + 10, t.open + 40, 0, 1))}px rgba(30,79,204,.18)` }}>
          <div style={{ width: 40, height: 40, borderRadius: 20, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700 }}>P</div>
          <div><div style={{ fontSize: 16, fontWeight: 600, color: C.ink }}>Listed by a verified provider</div><div style={{ fontSize: 13, color: C.blue, fontWeight: 600 }}>✓ Additional verification</div></div>
        </div>
      </div>
      <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: "20px 26px", boxShadow: "0 10px 30px rgba(20,30,80,.08)" }}>
        <div style={{ fontSize: 15, color: C.muted }}>📅 Rental period</div>
        <div style={{ fontSize: 17, fontWeight: 600, color: C.ink }}>01-12-2026 — 30-11-2027 · 12 months</div>
        <div style={{ fontSize: 22, fontWeight: 700, color: C.ink, marginTop: 8 }}>Payment Schedule</div>
        {block("Pay to Book", "Paid securely through Wohna", t.costs, (
          <>
            <Row k="First Month Rent" v="€1081" at={t.costs} />
            <Row k="Platform Fees" v="€99" at={t.costs + 6} />
            <Row k="Total due after approval" v="€1180" at={t.costs + 12} bold big accent={C.blue} />
          </>
        ))}
        {block("Before Move-in", "Paid directly to the provider", t.costs + 18, <Row k="Security Deposit" v="€2427" at={t.costs + 18} />)}
        {block("Monthly Payments", "Paid directly to the provider", t.costs + 24, <Row k="Monthly rent" v="€1081" at={t.costs + 24} />)}
      </div>
    </div>
  );
};

// Chat with the provider: the question is typed and sent, then stays pending (brief: no invented reply)
export const ChatWindow: React.FC<{ t: { type: number; send: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const msg = "Is parking available?";
  const n = Math.floor(lerp(f, t.type, t.send - 4, 0, msg.length, (x) => x));
  const sent = f >= t.send;
  const b = pop(f, t.send);
  return (
    <div style={{ width: "100%", height: "100%", background: "#fff", borderRadius: 30, overflow: "hidden", display: "flex", flexDirection: "column", fontFamily: UI, boxShadow: "0 30px 70px rgba(20,30,80,.18)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 24px", borderBottom: `1px solid ${C.line}` }}>
        <div style={{ width: 48, height: 48, borderRadius: 24, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 20 }}>P</div>
        <div><div style={{ fontSize: 20, fontWeight: 600, color: C.ink }}>Provider</div><div style={{ fontSize: 14, color: C.blue, fontWeight: 600 }}>✓ Verified</div></div>
        <div style={{ flex: 1 }} />
        <Logo size={28} text={false} />
      </div>
      <div style={{ flex: 1, padding: 24, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 10, background: C.soft }}>
        <div style={{ alignSelf: "center", fontSize: 13, color: C.muted, marginBottom: "auto" }}>Chat directly with providers</div>
        {sent && (
          <div style={{ alignSelf: "flex-end", maxWidth: "75%", transform: `scale(${b})`, transformOrigin: "right bottom" }}>
            <div style={{ background: C.blue, color: "#fff", padding: "14px 20px", borderRadius: "22px 22px 6px 22px", fontSize: 22 }}>{msg}</div>
            <div style={{ textAlign: "right", fontSize: 13, color: C.muted, marginTop: 6 }}>Sent ✓ · waiting for the provider</div>
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: 12, padding: 18, borderTop: `1px solid ${C.line}` }}>
        <div style={{ flex: 1, height: 52, borderRadius: 26, border: `2px solid ${!sent && f >= t.type ? C.coral : C.line}`, display: "flex", alignItems: "center", padding: "0 20px", fontSize: 20, color: sent ? "#b6bac4" : C.ink }}>
          {sent ? "Write a message…" : msg.slice(0, n)}{!sent && f >= t.type && Math.floor(f / 8) % 2 === 0 ? "|" : ""}
        </div>
        <div style={{ width: 52, height: 52, borderRadius: 26, background: C.coral, color: "#fff", display: "grid", placeItems: "center", fontSize: 22, transform: `scale(${f >= t.send - 2 && f < t.send + 3 ? 0.85 : 1})` }}>➤</div>
      </div>
    </div>
  );
};

// "Send Request" -> "Request Sent!" (labels from the real page)
export const RequestPage: React.FC<{ t: { click: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const done = f >= t.click + 4;
  const p = pop(f, t.click + 4, { damping: 11 });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", fontFamily: UI }}>
      <div style={{ flex: 1, position: "relative", overflow: "hidden", background: C.blue }}>
        <Img src={staticFile("img/stay-student.webp")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.25 }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18 }}>
          <div style={{ width: 120, height: 120, borderRadius: 60, border: "3px solid rgba(255,255,255,.6)", display: "grid", placeItems: "center", color: "#fff", fontSize: 56 }}>🕓</div>
          {done && <div style={{ padding: "8px 22px", borderRadius: 18, background: C.amber, color: "#fff", fontWeight: 700, fontSize: 18, transform: `scale(${p})` }}>Request Pending</div>}
          <div style={{ padding: "18px 24px", borderRadius: 18, background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.4)", color: "#fff", width: 340 }}>
            <div style={{ fontSize: 21, fontWeight: 700 }}>Furnished Room, Garden View</div>
            <div style={{ fontSize: 15, opacity: 0.9 }}>📍 Vienna</div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 6 }}>€599/month</div>
          </div>
        </div>
      </div>
      <div style={{ flex: 1.1, padding: "40px 46px", position: "relative" }}>
        {!done ? (
          <>
            <div style={{ fontSize: 28, fontWeight: 700, color: C.ink }}>Message to Landlord <span style={{ fontSize: 16, color: C.muted, fontWeight: 500 }}>(optional)</span></div>
            <div style={{ marginTop: 14, height: 110, borderRadius: 14, border: `1px solid ${C.line}`, background: "#fff", padding: 16, fontSize: 17, color: C.ink }}>Hi! I start university in December and would love this room.</div>
            <div style={{ marginTop: 16, padding: 16, borderRadius: 12, background: "#fff8e1", border: "1px solid #f3dc8c", fontSize: 15, color: C.ink }}>The provider will review your request. No payment is needed at this time.</div>
            <div style={{ marginTop: 24, height: 58, borderRadius: 12, background: C.navy, color: "#fff", display: "grid", placeItems: "center", fontSize: 21, fontWeight: 600, transform: `scale(${f >= t.click && f < t.click + 4 ? 0.95 : 1})`, boxShadow: f >= t.click - 3 ? `0 0 0 6px rgba(255,90,87,.35)` : "none" }}>Send Request</div>
          </>
        ) : (
          <div style={{ transform: `translateY(${(1 - p) * 30}px)`, opacity: Math.min(1, p * 1.5) }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div style={{ width: 62, height: 62, borderRadius: 31, background: C.green, color: "#fff", display: "grid", placeItems: "center", fontSize: 34, transform: `scale(${p})` }}>✓</div>
              <div style={{ fontFamily: HEAD, fontSize: 44, fontWeight: 800, color: C.ink }}>Request Sent!</div>
            </div>
            <div style={{ fontSize: 18, color: C.ink, marginTop: 10 }}>Your booking request has been sent to the landlord for review.</div>
            <div style={{ marginTop: 22, borderRadius: 16, border: `1px solid ${C.line}`, background: "#fff", padding: "16px 20px" }}>
              <div style={{ fontWeight: 700, fontSize: 18, color: C.ink, marginBottom: 8 }}>What happens next</div>
              {[["Request Sent", C.green, "✓"], ["Landlord Reviews Your Request", C.amber, "•"], ["Complete Your Booking", "#9aa0ab", "•"], ["Contract & Move-in", "#9aa0ab", "•"]].map(([s, col, ic], i) => (
                <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, padding: "6px 0", fontSize: 17, color: i < 2 ? C.ink : C.muted, opacity: lerp(f, t.click + 8 + i * 3, t.click + 14 + i * 3, 0, 1) }}>
                  <span style={{ width: 28, height: 28, borderRadius: 14, border: `2px solid ${col}`, color: col, display: "grid", placeItems: "center", fontSize: 15, fontWeight: 700 }}>{ic}</span>{s}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Mobile Bookings (real labels): submitted request, edit the dates, status stays trackable
export const PhoneBookings: React.FC<{ t: { sent: number; edit: number; track: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const req = 1 - lerp(f, t.sent + 6, t.sent + 16, 0, 1);
  const changed = f >= t.edit + 12;
  const sheet = f >= t.edit + 2 && f < t.edit + 14;
  const tp = pop(f, t.track, { damping: 10 });
  return (
    <div style={{ width: 400, height: 820, borderRadius: 56, background: "#111", padding: 14, boxShadow: "0 40px 80px rgba(20,30,80,.35)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", background: "#fff", fontFamily: UI, position: "relative" }}>
        <div style={{ height: 50, display: "flex", justifyContent: "center", alignItems: "center" }}><div style={{ width: 110, height: 28, borderRadius: 14, background: "#111" }} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 22px 12px", borderBottom: `1px solid ${C.line}` }}>
          <Logo size={28} textSize={19} /><span style={{ fontSize: 24, color: C.logo }}>☰</span>
        </div>
        {req > 0 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 120, bottom: 0, background: "#fff", zIndex: 5, opacity: req, padding: "16px 18px" }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: C.ink }}>Booking request</div>
            <Img src={staticFile("img/stay-student.webp")} style={{ width: "100%", height: 190, objectFit: "cover", borderRadius: 14, marginTop: 12 }} />
            <div style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginTop: 10 }}>Furnished Room, Garden View</div>
            <div style={{ fontSize: 14, color: C.muted }}>📅 01-12-2026 → 28-02-2027 · €599/month</div>
            <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: "#fff8e1", border: "1px solid #f3dc8c", fontSize: 13, color: C.ink }}>The provider will review your request. No payment is needed at this time.</div>
            <div style={{ marginTop: 16, height: 54, borderRadius: 12, background: f >= t.sent ? C.green : C.navy, color: "#fff", display: "grid", placeItems: "center", fontSize: 19, fontWeight: 600, transform: `scale(${f >= t.sent && f < t.sent + 5 ? 0.95 : 1})` }}>{f >= t.sent ? "✓ Request sent!" : "Send Request"}</div>
          </div>
        )}
        <div style={{ display: "flex", margin: "14px 16px", padding: 4, borderRadius: 14, background: C.soft, fontSize: 14 }}>
          {["Active", "Past", "Cancelled", "Contracts"].map((x, i) => <div key={x} style={{ flex: 1, textAlign: "center", padding: "8px 0", borderRadius: 10, background: i === 0 ? "#fff" : "transparent", fontWeight: i === 0 ? 600 : 400, color: i === 0 ? C.ink : C.muted }}>{x}</div>)}
        </div>
        <div style={{ margin: "0 16px", borderRadius: 18, border: `2px solid #ecd9bf`, overflow: "hidden", boxShadow: f >= t.track ? `0 0 0 ${6 * tp}px rgba(205,127,50,.25)` : "none" }}>
          <div style={{ background: "#cd7f32", color: "#fff", padding: "10px 14px", fontSize: 15, fontWeight: 600, transform: `scale(${f >= t.track ? 1 + 0.04 * (1 - lerp(f, t.track, t.track + 14, 0, 1)) : 1})` }}>➤ Request sent — awaiting response</div>
          <Img src={staticFile("img/stay-student.webp")} style={{ width: "100%", height: 170, objectFit: "cover" }} />
          <div style={{ padding: "12px 16px" }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: C.ink }}>Furnished Room, Garden View</div>
            <div style={{ fontSize: 14, color: C.muted }}>📍 Vienna, Austria</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, fontSize: 16, padding: "6px 8px", margin: "10px -8px 0", borderRadius: 10, background: f >= t.edit && f < t.edit + 26 ? "rgba(255,90,87,.12)" : "transparent", color: C.ink }}>
              📅 <b key={String(changed)} style={{ opacity: changed ? lerp(f, t.edit + 12, t.edit + 18, 0, 1) : 1 }}>{changed ? "15-12-2026 → 15-03-2027" : "01-12-2026 → 28-02-2027"}</b>
              <span style={{ color: C.coral, fontSize: 18 }}>✎</span>
            </div>
            <div style={{ fontSize: 14, color: C.muted, marginTop: 6 }}>👤 1 person · Documents 1 of 1</div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
              <div style={{ padding: "6px 16px", borderRadius: 16, background: "#fff7db", border: "1px solid #f3dc8c", color: "#8a4b0f", fontWeight: 600, fontSize: 15, transform: `scale(${f >= t.track ? 1 + 0.15 * (1 - tp) + 0.05 : 1})` }}>Requested</div>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>€599<span style={{ fontSize: 13, color: C.muted, fontWeight: 400 }}> /month</span></div>
            </div>
          </div>
        </div>
        {sheet && (
          <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "#fff", borderRadius: "26px 26px 0 0", boxShadow: "0 -10px 30px rgba(0,0,0,.15)", padding: "18px 22px 30px", transform: `translateY(${(1 - pop(f, t.edit + 2)) * 200}px)` }}>
            <div style={{ fontWeight: 700, fontSize: 18, color: C.ink }}>Edit dates</div>
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              {["Move-in 15-12-2026", "Move-out 15-03-2027"].map((x) => <div key={x} style={{ flex: 1, padding: 10, borderRadius: 12, border: `2px solid ${C.coral}`, fontSize: 14, color: C.ink }}>{x}</div>)}
            </div>
            <div style={{ marginTop: 12, height: 46, borderRadius: 12, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontWeight: 600, transform: `scale(${f >= t.edit + 10 ? 0.95 : 1})` }}>Save</div>
          </div>
        )}
        {changed && f < t.track + 20 && (
          <div style={{ position: "absolute", left: "50%", top: 110, transform: `translateX(-50%) scale(${pop(f, t.edit + 13)})`, padding: "8px 18px", borderRadius: 18, background: C.ink, color: "#fff", fontSize: 15 }}>✓ Dates updated</div>
        )}
      </div>
    </div>
  );
};

// Payment summary for the approved booking (blue scene)
export const PayCard: React.FC<{ t: { pay: number; fee: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  return (
    <div style={{ width: 640, background: "#fff", borderRadius: 30, padding: "30px 34px", fontFamily: UI, boxShadow: "0 40px 90px rgba(5,15,60,.35)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Avatar who="daniel" size={58} ring={C.blue} />
        <div><div style={{ fontSize: 15, color: C.green, fontWeight: 600 }}>✓ Booking approved</div><div style={{ fontSize: 24, fontWeight: 700, color: C.ink }}>Complete your booking</div></div>
      </div>
      <div style={{ marginTop: 18, fontSize: 17, fontWeight: 700, color: C.ink }}>Pay to Book</div>
      <div style={{ fontSize: 14, color: C.muted, marginBottom: 6 }}>🔒 Paid securely through Wohna</div>
      <Row k="First Month Rent" v="€1081" at={t.pay} />
      <Row k="Platform Fees" v="€99" at={t.fee} accent={C.coral} bold />
      <div style={{ borderTop: `1px solid ${C.line}`, marginTop: 6, paddingTop: 6 }}><Row k="Total" v="€1180" at={t.fee + 10} bold big accent={C.blue} /></div>
      <div style={{ marginTop: 18, height: 60, borderRadius: 16, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontSize: 21, fontWeight: 600, transform: `scale(${f >= t.pay && f < t.pay + 5 ? 0.95 : 1})` }}>🔒 Pay securely</div>
    </div>
  );
};

// Digital contract arriving + e-signature
export const ContractPage: React.FC<{ t: { arrive: number; sign: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const a = pop(f, t.arrive, { damping: 15 });
  const draw = lerp(f, t.sign, t.sign + 16, 0, 1, (x) => x);
  const st = pop(f, t.sign + 17, { damping: 9 });
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", gap: 40, fontFamily: UI }}>
      <div style={{ width: 560, height: 640, background: "#fff", borderRadius: 18, padding: "34px 40px", boxShadow: "0 24px 60px rgba(20,30,80,.14)", transform: `translateY(${(1 - a) * 160}px) rotate(${(1 - a) * 4}deg)`, opacity: a, position: "relative" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ fontSize: 26, fontWeight: 700, color: C.ink }}>Rental agreement</div><Logo size={30} text={false} />
        </div>
        <div style={{ display: "flex", gap: 40, marginTop: 10, fontSize: 14, color: C.muted }}><div>Property<br /><b style={{ color: C.ink }}>Studio · Vienna</b></div><div>Signing<br /><b style={{ color: C.ink }}>Online</b></div></div>
        {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 10, borderRadius: 5, background: "#eceef3", marginTop: 16, width: `${[100, 94, 98, 70, 100, 88, 96, 60, 92][i]}%` }} />)}
        <div style={{ marginTop: 26, fontSize: 14, color: C.muted }}>Signature</div>
        <div style={{ height: 96, borderBottom: `2px solid ${C.line}`, position: "relative" }}>
          <svg width="360" height="96" viewBox="0 0 360 96" style={{ position: "absolute", left: 10, top: 0 }}>
            <path d="M8 70 C 30 10, 48 10, 52 60 S 80 90, 96 40 S 120 0, 130 50 S 150 86, 170 46 C 182 26, 196 30, 200 52 S 230 70, 250 40 C 262 24, 280 30, 300 44 S 330 50, 350 36"
              fill="none" stroke={C.blue} strokeWidth="4" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
          </svg>
        </div>
        {f >= t.sign + 17 && (
          <div style={{ position: "absolute", right: 34, bottom: 46, padding: "8px 18px", border: `4px solid ${C.green}`, color: C.green, borderRadius: 12, fontWeight: 800, fontSize: 28, fontFamily: HEAD, transform: `rotate(-10deg) scale(${2 - st})`, opacity: Math.min(1, st * 1.4) }}>✓ SIGNED</div>
        )}
      </div>
    </div>
  );
};
