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

// Mouse pointer with a coral click ripple. `touch` draws a fingertip dot instead (phone screens); `size` scales it.
export const Cursor: React.FC<{ path: [number, number, number][]; clicks?: number[]; touch?: boolean; size?: number }> = ({ path, clicks = [], touch, size = 1 }) => {
  const f = useCurrentFrame();
  const fr = path.map((p) => p[0]);
  const ease = (t: number) => t * t * (3 - 2 * t);
  const x = interpolate(f, fr, path.map((p) => p[1]), { ...clamp, easing: ease });
  const y = interpolate(f, fr, path.map((p) => p[2]), { ...clamp, easing: ease });
  const c = clicks.find((k) => f >= k && f < k + 18);
  const down = c !== undefined && f - c < 5;
  return (
    <div style={{ position: "absolute", left: x, top: y, pointerEvents: "none", zIndex: 50, transform: `scale(${size})`, transformOrigin: "0 0", opacity: lerp(f, fr[0], fr[0] + 8, 0, 1) }}>
      {c !== undefined && (
        <div style={{ position: "absolute", left: -26, top: -26, width: 52, height: 52, borderRadius: 26, border: `4px solid ${C.coral}`, transform: `scale(${0.4 + (f - c) / 10})`, opacity: 1 - (f - c) / 18 }} />
      )}
      {touch ? (
        <div style={{ position: "absolute", left: -19, top: -19, width: 38, height: 38, borderRadius: 19, background: "rgba(29,35,51,.34)", border: "3px solid rgba(255,255,255,.95)", boxShadow: "0 4px 10px rgba(0,0,0,.3)", transform: `scale(${down ? 0.8 : 1})` }} />
      ) : (
        <svg width="30" height="34" viewBox="0 0 30 34" style={{ filter: "drop-shadow(0 3px 4px rgba(0,0,0,.3))", transform: down ? "scale(.88)" : undefined }}>
          <path d="M2 2 L2 27 L9 21 L14 32 L19 30 L14 19 L23 19 Z" fill="#fff" stroke="#111" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      )}
    </div>
  );
};

// The real wohna.eu homepage (rebuilt from the user's screenshot, 2026-11-11), 1280x800, shown on Mia's laptop.
// HOME_CTA = centre of the "Search homes" button in page px; `click` = frame the button is pressed.
export const HOME_CTA: [number, number] = [342, 371];
const Ico: React.FC<{ d: string; s?: number; c?: string }> = ({ d, s = 18, c = C.ink }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const I = {
  heart: "M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.6-7 10-7 10z",
  chat: "M5 5h14v10H10l-4 4v-4H5z",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18",
  pin: "M12 21s-6-5.5-6-10.5a6 6 0 0 1 12 0C18 15.5 12 21 12 21zM12 8.5a2 2 0 1 0 0 4a2 2 0 0 0 0-4",
  cal: "M5 6h14v14H5zM5 10h14M9 4v4M15 4v4",
  search: "M11 4a7 7 0 1 0 0 14a7 7 0 0 0 0-14M16.5 16.5L21 21",
  check: "M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18M8 12.3l2.7 2.7L16 9.5",
  card: "M3 6h18v12H3zM3 10h18",
  down: "M6 9l6 6l6-6",
  arrow: "M5 12h14M13 6l6 6l-6 6",
  pencil: "M4 20l1-4.5L16 4.5l3.5 3.5L8.5 19zM14 6.5l3.5 3.5",
};
export const HomePage: React.FC<{ click?: number }> = ({ click = 1e9 }) => {
  const f = useCurrentFrame();
  const B = "#2447d6"; // the site's button blue
  const down = f >= click && f < click + 6;
  const field = (icon: string, label: string, value: string, chev?: boolean) => (
    <div style={{ flex: 1, height: 54, borderRadius: 10, background: "#f6f7f9", display: "flex", alignItems: "center", gap: 12, padding: "0 14px" }}>
      <Ico d={icon} s={17} c={B} />
      <div style={{ flex: 1 }}><div style={{ fontSize: 10.5, color: C.muted }}>{label}</div><div style={{ fontSize: 14, fontWeight: 600, color: C.ink, marginTop: 1 }}>{value}</div></div>
      {chev && <Ico d={I.down} s={14} c={C.muted} />}
    </div>
  );
  return (
    <div style={{ width: 1280, height: 800, background: "#fff", fontFamily: UI, position: "relative", overflow: "hidden" }}>
      <div style={{ height: 62, display: "flex", alignItems: "center", padding: "0 34px 0 62px", borderBottom: `1px solid ${C.line}`, gap: 26, fontSize: 15.5, color: C.ink }}>
        <Logo size={34} textSize={15} color={B} />
        <div style={{ flex: 1 }} />
        <span style={{ display: "flex", alignItems: "center", gap: 4 }}>Stays <Ico d={I.down} s={13} /></span><span>FAQs</span><span>Contracts</span>
        <Ico d={I.heart} s={20} /><Ico d={I.chat} s={20} />
        <Avatar who="mia" size={36} />
        <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Ico d={I.globe} s={17} /> EN</span>
      </div>
      <div style={{ position: "absolute", left: 62, top: 72, width: 600 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 11.5, fontWeight: 700, color: B, letterSpacing: 0.3 }}><span style={{ width: 6, height: 6, borderRadius: 3, background: C.coral }} />SEARCH. BOOK. SIGN.</div>
        <div style={{ fontFamily: HEAD, fontWeight: 700, fontSize: 43, lineHeight: 1.15, color: "#131a33", marginTop: 8, letterSpacing: -0.5 }}>Find your next<br />home in <span style={{ color: B }}>Vienna.</span></div>
        <div style={{ fontSize: 15.5, lineHeight: 1.55, color: "#4b5563", marginTop: 14, width: 440 }}>Rooms, studios and apartments you can secure online, even before you arrive.</div>
        <div style={{ marginTop: 22, width: 560, padding: 10, borderRadius: 16, background: "#fff", border: `1px solid ${C.line}`, boxShadow: "0 6px 20px rgba(20,30,80,.07)" }}>
          <div style={{ display: "flex", gap: 10 }}>{field(I.pin, "City", "Vienna", true)}{field(I.cal, "Move-in · optional", "Any date")}</div>
          <div style={{ marginTop: 10, height: 50, borderRadius: 10, background: down ? "#1a36ad" : B, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 15.5, fontWeight: 700, transform: `scale(${down ? 0.975 : 1})`, boxShadow: `0 0 0 ${5 * lerp(f, click - 14, click - 4, 0, 1)}px rgba(255,90,87,.45)` }}>
            <Ico d={I.search} s={16} c="#fff" /> Search homes
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 16, fontSize: 12.5, color: "#4b5563" }}>
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}><Ico d={I.check} s={16} c={B} /> Verified providers</span>
          <span style={{ display: "flex", alignItems: "center", gap: 7 }}><Ico d={I.card} s={16} c={B} /> Protected payments</span>
        </div>
      </div>
      <Img src={staticFile("img/hero.webp")} style={{ position: "absolute", left: 724, top: 74, width: 523, height: 359, objectFit: "cover", objectPosition: "50% 40%", borderRadius: 14 }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 462, borderTop: `1px solid ${C.line}` }} />
      <div style={{ position: "absolute", left: 62, top: 490, fontSize: 11.5, fontWeight: 700, color: B, letterSpacing: 0.3 }}>WAYS TO STAY</div>
      <div style={{ position: "absolute", left: 62, top: 510, fontFamily: HEAD, fontWeight: 700, fontSize: 29, color: "#131a33" }}>Find a stay that fits your plans</div>
      <div style={{ position: "absolute", left: 62, top: 573, width: 1185, display: "flex", gap: 20 }}>
        {[["stay-student", "Rooms & Student Living"], ["stay-homes", "Studios & Apartments"], ["stay-business", "Business & Project Stays"]].map(([img, n]) => (
          <div key={img} style={{ flex: 1, height: 300, borderRadius: 12, overflow: "hidden", border: `1px solid ${C.line}`, background: "#fff" }}>
            <Img src={staticFile(`img/${img}.webp`)} style={{ width: "100%", height: 214, objectFit: "cover" }} />
            <div style={{ padding: "12px 20px", fontSize: 18, fontWeight: 600, color: C.ink }}>{n}</div>
          </div>
        ))}
      </div>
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
            <Row k="Platform Fees" v="€99" at={t.costs + 10} />
            <Row k="Total due after approval" v="€1180" at={t.costs + 20} bold big accent={C.blue} />
          </>
        ))}
        {block("Before Move-in", "Paid directly to the provider", t.costs + 34, <Row k="Security Deposit" v="€2427" at={t.costs + 34} />)}
        {block("Monthly Payments", "Paid directly to the provider", t.costs + 48, <Row k="Monthly rent" v="€1081" at={t.costs + 48} />)}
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

// Mobile flow (real labels where the brief shows them): Send Request -> "Request sent!" + Track request ->
// slow slide to Bookings -> edit pencil -> both dates change -> Submit -> status still trackable.
// t: sent = tap Send Request, go = tap Track request, edit = tap the pencil, track = "Track it." highlight.
export const PHONE_EDIT = { sheet: 8, in: 34, out: 52, submit: 76, done: 88 }; // frames after t.edit (mirrored in mix.py)
export const PhoneBookings: React.FC<{ t: { sent: number; go: number; edit: number; track: number } }> = ({ t }) => {
  const f = useCurrentFrame();
  const E = PHONE_EDIT;
  const sent = f >= t.sent;
  const sp = pop(f, t.sent + 2, { damping: 14, stiffness: 110 });
  const cta = pop(f, t.sent + 14);
  const slide = lerp(f, t.go + 8, t.go + 40, 0, 1, (x) => x * x * (3 - 2 * x)); // slow page slide (32 frames)
  const sheetP = lerp(f, t.edit + E.sheet, t.edit + E.sheet + 18, 0, 1) * (1 - lerp(f, t.edit + E.submit + 6, t.edit + E.submit + 22, 0, 1, (x) => x * x));
  const inNew = f >= t.edit + E.in, outNew = f >= t.edit + E.out;
  const changed = f >= t.edit + E.done - 6;
  const tp = pop(f, t.track, { damping: 10 });
  const glow = lerp(f, t.edit + E.done - 6, t.edit + E.done + 6, 0, 1) * (1 - lerp(f, t.track + 30, t.track + 50, 0, 1));
  const editHint = f < t.edit ? 0.5 + 0.5 * Math.sin(Math.max(0, f - t.go - 40) / 5) : 0; // the pencil breathes until it is tapped
  const sheetField = (label: string, oldV: string, newV: string, isNew: boolean, at: number) => {
    const active = f >= at - 6 && f < at + 14;
    return (
      <div style={{ flex: 1, padding: "9px 12px", borderRadius: 12, border: `2px solid ${active ? C.coral : isNew ? C.blue : C.line}`, background: active ? "rgba(255,90,87,.08)" : "#fff" }}>
        <div style={{ fontSize: 12, color: C.muted }}>{label}</div>
        <div key={String(isNew)} style={{ fontSize: 17, fontWeight: 700, color: isNew ? C.blue : C.ink, marginTop: 1, opacity: isNew ? lerp(f, at, at + 8, 0, 1) : 1, transform: `translateY(${isNew ? (1 - lerp(f, at, at + 10, 0, 1)) * 8 : 0}px)` }}>{isNew ? newV : oldV}</div>
      </div>
    );
  };
  return (
    <div style={{ width: 400, height: 820, borderRadius: 56, background: "#111", padding: 14, boxShadow: "0 40px 80px rgba(20,30,80,.35)" }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 44, overflow: "hidden", background: "#fff", fontFamily: UI, position: "relative" }}>
        <div style={{ height: 50, display: "flex", justifyContent: "center", alignItems: "center" }}><div style={{ width: 110, height: 28, borderRadius: 14, background: "#111" }} /></div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 22px 12px", borderBottom: `1px solid ${C.line}` }}>
          <Logo size={28} textSize={19} /><span style={{ fontSize: 24, color: C.logo }}>☰</span>
        </div>
        {/* page A: booking request */}
        {slide < 1 && (
          <div style={{ position: "absolute", left: 0, right: 0, top: 97, bottom: 0, background: "#fff", padding: "16px 18px", transform: `translateX(${-slide * 100}%)` }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: C.ink }}>Booking request</div>
            <Img src={staticFile("img/stay-student.webp")} style={{ width: "100%", height: 170, objectFit: "cover", borderRadius: 14, marginTop: 12 }} />
            <div style={{ fontSize: 19, fontWeight: 700, color: C.ink, marginTop: 10 }}>Furnished Room, Garden View</div>
            <div style={{ fontSize: 14, color: C.muted }}>📅 01-12-2026 → 28-02-2027 · €599/month</div>
            <div style={{ marginTop: 14, padding: 12, borderRadius: 12, background: "#fff8e1", border: "1px solid #f3dc8c", fontSize: 13, color: C.ink }}>The provider will review your request. No payment is needed at this time.</div>
            <div style={{ marginTop: 16, height: 54, borderRadius: 12, background: sent ? C.green : C.navy, color: "#fff", display: "grid", placeItems: "center", fontSize: 19, fontWeight: 600, transform: `scale(${sent ? 1 + 0.06 * (1 - sp) : 1})` }}>{sent ? "✓ Request sent!" : "Send Request"}</div>
            {/* new (user, 2026-11-11): the Track request CTA right below "Request sent!" (real page: "Track Your Request") */}
            <div style={{ marginTop: 12, height: 54, borderRadius: 12, border: `2px solid ${C.blue}`, background: f >= t.go && f < t.go + 8 ? "rgba(30,79,204,.16)" : "#fff", color: C.blue, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 19, fontWeight: 700, opacity: Math.min(1, cta * 1.4), transform: `translateY(${(1 - cta) * 16}px) scale(${f >= t.go && f < t.go + 6 ? 0.96 : 1})`, boxShadow: `0 0 0 ${5 * lerp(f, t.go - 22, t.go - 8, 0, 1)}px rgba(30,79,204,.20)` }}>
              Track request <Ico d={I.arrow} s={20} c={C.blue} />
            </div>
            <div style={{ marginTop: 10, textAlign: "center", fontSize: 13, color: C.muted, opacity: Math.min(1, cta * 1.4) }}>Follow every step in your bookings.</div>
          </div>
        )}
        {/* page B: bookings */}
        <div style={{ position: "absolute", left: 0, right: 0, top: 97, bottom: 0, background: "#fff", transform: `translateX(${(1 - slide) * 100}%)` }}>
          <div style={{ display: "flex", margin: "14px 16px", padding: 4, borderRadius: 14, background: C.soft, fontSize: 14 }}>
            {["Active", "Past", "Cancelled", "Contracts"].map((x, i) => <div key={x} style={{ flex: 1, textAlign: "center", padding: "8px 0", borderRadius: 10, background: i === 0 ? "#fff" : "transparent", fontWeight: i === 0 ? 600 : 400, color: i === 0 ? C.ink : C.muted }}>{x}</div>)}
          </div>
          <div style={{ margin: "0 16px", borderRadius: 18, border: `2px solid #ecd9bf`, overflow: "hidden", boxShadow: f >= t.track ? `0 0 0 ${6 * tp}px rgba(205,127,50,.25)` : "none" }}>
            <div style={{ background: "#cd7f32", color: "#fff", padding: "10px 14px", fontSize: 15, fontWeight: 600, transform: `scale(${f >= t.track ? 1 + 0.04 * (1 - lerp(f, t.track, t.track + 14, 0, 1)) : 1})` }}>➤ Request sent — awaiting response</div>
            <Img src={staticFile("img/stay-student.webp")} style={{ width: "100%", height: 150, objectFit: "cover" }} />
            <div style={{ padding: "12px 16px" }}>
              <div style={{ fontSize: 21, fontWeight: 700, color: C.ink }}>Furnished Room, Garden View</div>
              <div style={{ fontSize: 14, color: C.muted }}>📍 Vienna, Austria</div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 16, padding: "6px 8px", margin: "10px -8px 0", borderRadius: 10, background: `rgba(22,163,74,${0.16 * glow})`, color: C.ink }}>
                📅 <b key={String(changed)} style={{ color: changed ? C.blue : C.ink, opacity: changed ? lerp(f, t.edit + E.done - 6, t.edit + E.done + 4, 0, 1) : 1 }}>{changed ? "15-12-2026 → 15-03-2027" : "01-12-2026 → 28-02-2027"}</b>
                <span style={{ marginLeft: "auto", width: 32, height: 32, borderRadius: 16, border: `2px solid ${C.coral}`, background: f >= t.edit && f < t.edit + 8 ? "rgba(255,90,87,.25)" : "#fff", display: "grid", placeItems: "center", boxShadow: `0 0 0 ${6 * editHint}px rgba(255,90,87,.20)` }}><Ico d={I.pencil} s={17} c={C.coral} /></span>
              </div>
              <div style={{ fontSize: 14, color: C.muted, marginTop: 6 }}>👤 1 person · Documents 1 of 1</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                <div style={{ padding: "6px 16px", borderRadius: 16, background: "#fff7db", border: "1px solid #f3dc8c", color: "#8a4b0f", fontWeight: 600, fontSize: 15, transform: `scale(${f >= t.track ? 1 + 0.15 * (1 - tp) + 0.05 : 1})` }}>Requested</div>
                <div style={{ fontSize: 20, fontWeight: 700, color: C.ink }}>€599<span style={{ fontSize: 13, color: C.muted, fontWeight: 400 }}> /month</span></div>
              </div>
            </div>
          </div>
        </div>
        {/* edit-dates sheet */}
        {sheetP > 0 && (
          <>
            <div style={{ position: "absolute", inset: 0, background: `rgba(15,20,40,${0.32 * sheetP})` }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, background: "#fff", borderRadius: "26px 26px 0 0", boxShadow: "0 -10px 30px rgba(0,0,0,.18)", padding: "18px 20px 30px", transform: `translateY(${(1 - sheetP) * 260}px)` }}>
              <div style={{ fontWeight: 700, fontSize: 20, color: C.ink }}>Edit dates</div>
              <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                {sheetField("Move-in", "01-12-2026", "15-12-2026", inNew, t.edit + E.in)}
                {sheetField("Move-out", "28-02-2027", "15-03-2027", outNew, t.edit + E.out)}
              </div>
              <div style={{ marginTop: 14, height: 52, borderRadius: 12, background: C.blue, color: "#fff", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 18, transform: `scale(${f >= t.edit + E.submit && f < t.edit + E.submit + 6 ? 0.95 : 1})` }}>Submit new dates</div>
            </div>
          </>
        )}
        {f >= t.edit + E.done && (
          <div style={{ position: "absolute", left: "50%", top: 612, transform: `translateX(-50%) scale(${pop(f, t.edit + E.done, { damping: 14, stiffness: 110 })})`, padding: "11px 22px", borderRadius: 24, background: C.green, color: "#fff", fontSize: 18, fontWeight: 600, whiteSpace: "nowrap", boxShadow: "0 8px 20px rgba(22,163,74,.35)" }}>✓ New dates submitted</div>
        )}
        {/* fingertip: Send Request -> Track request -> pencil -> Move-in -> Move-out -> Submit */}
        <Cursor
          touch
          path={[[t.sent - 26, 300, 720], [t.sent - 2, 312, 500], [t.sent + 16, 312, 500], [t.go - 4, 312, 566], [t.go + 10, 312, 566], [t.go + 40, 300, 720], [t.edit - 24, 300, 720], [t.edit - 2, 322, 474], [t.edit + 12, 322, 474], [t.edit + E.in - 3, 152, 650], [t.edit + E.in + 6, 152, 650], [t.edit + E.out - 3, 328, 650], [t.edit + E.out + 8, 328, 650], [t.edit + E.submit - 2, 312, 738], [t.edit + E.submit + 8, 312, 738], [t.edit + E.done + 10, 320, 740]]}
          clicks={[t.sent, t.go, t.edit, t.edit + E.in - 2, t.edit + E.out - 2, t.edit + E.submit]}
        />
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
