// Layout guard for the stills checks (user, 2026-12-27: "make sure you won't make the same mistake in future stories").
// Wrap a story's *-Check composition in <LayoutGuard>: after each check frame is drawn it measures every label and marks, in red,
//   SPILL — a text that sticks out of the card / label box it sits on (Boxer: "CHOSEN BY NATIONAL EXAMINATION", WHO GOT WHAT)
//   EDGE  — a text cut by the frame, or closer than 14 px to it
//   COVER — a text under the chapter card (1.1 Norway, 15:01: the card hid half of "PETTER MOEN, ABOUT FORTY"; user, 2027-01-02: strict rule)
// Red on a stills sheet = fix it before the 4K render. It never runs in the film composition itself. It can't judge drawings:
// flags, gaps under walls and hidden props still need eyes (QuillAndKingdom/CLAUDE.md → "Before every part render").
import React from "react";
import { continueRender, delayRender, useCurrentFrame, useVideoConfig } from "remotion";

interface Mark { x: number; y: number; w: number; h: number; what: string }
const EDGE = 14; // px of the 1920 frame
const TOL = 4;

/** total opacity up the tree; 0 for anything inside a blurred backdrop */
const seen = (el: Element, root: Element) => {
  let o = 1;
  for (let e: Element | null = el; e && e !== root; e = e.parentElement) {
    const s = getComputedStyle(e);
    if (s.visibility === "hidden" || s.display === "none" || s.filter.includes("blur")) return 0;
    o *= Number(s.opacity);
  }
  return o;
};
const opaque = (c: string) => c !== "none" && c !== "transparent" && !/, 0\)$/.test(c);

const scan = (root: HTMLElement, W: number): Mark[] => {
  const f = root.getBoundingClientRect();
  const k = f.width / W;
  const rel = (r: DOMRect) => ({ l: (r.left - f.left) / k, t: (r.top - f.top) / k, r: (r.right - f.left) / k, b: (r.bottom - f.top) / k });
  type Box = ReturnType<typeof rel>;
  const boxes: { el: Element; b: Box }[] = [];
  const texts: { el: Element; b: Box; s: string }[] = [];
  root.querySelectorAll("*").forEach((el) => {
    const tag = el.tagName.toLowerCase();
    if (tag === "text") {
      if (el.textContent?.trim() && seen(el, root) > 0.9) {
        // like the HTML text below: the line box is taller than the letters (Oswald: about 15 % empty above and below)
        const b = rel(el.getBoundingClientRect());
        const e = (b.b - b.t) * 0.14;
        texts.push({ el, b: { ...b, t: b.t + e, b: b.b - e }, s: el.textContent.trim() });
      }
    } else if (tag === "rect") {
      // label boxes and cards have rounded corners; scenery rects don't
      if (Number(el.getAttribute("rx") ?? 0) >= 6 && opaque(getComputedStyle(el).fill) && seen(el, root) > 0.9) boxes.push({ el, b: rel(el.getBoundingClientRect()) });
    } else if (el instanceof HTMLElement) {
      const s = getComputedStyle(el);
      if (parseFloat(s.borderTopLeftRadius) >= 6 && opaque(s.backgroundColor) && el.offsetHeight > 30 && seen(el, root) > 0.9) boxes.push({ el, b: rel(el.getBoundingClientRect()) });
      for (const n of Array.from(el.childNodes)) {
        if (n.nodeType !== Node.TEXT_NODE || !n.textContent?.trim() || seen(el, root) <= 0.9) continue;
        const r = document.createRange();
        r.selectNodeContents(n);
        // the line box is taller than the letters: trim it so tight line heights don't raise false alarms
        const b = rel(r.getBoundingClientRect());
        const fs = parseFloat(s.fontSize) * 0.18;
        texts.push({ el, b: { ...b, t: b.t + fs, b: b.b - fs }, s: n.textContent.trim() });
      }
    }
  });
  const H = f.height / k;
  // things that are laid over the picture by the engine: no other text may be under them
  const cover = Array.from(root.querySelectorAll("[data-guard]")).filter((e) => seen(e, root) > 0.5).map((el) => ({ el, b: rel(el.getBoundingClientRect()) }));
  const out: Mark[] = [];
  for (const { el, b, s } of texts) {
    const w = b.r - b.l, h = b.b - b.t;
    if (w <= 0 || h <= 0) continue;
    const mark = (what: string) => out.push({ x: b.l, y: b.t, w, h, what: `${what}: ${s.slice(0, 34)}` });
    if (b.r > 0 && b.l < W && b.b > 0 && b.t < H && (b.l < EDGE || b.r > W - EDGE || b.t < EDGE - 8 || b.b > H - EDGE)) mark("EDGE");
    // the box a text belongs to = the last box drawn before it that it overlaps by at least a fifth
    let own: Box | null = null;
    for (const x of boxes) {
      const ix = Math.min(b.r, x.b.r) - Math.max(b.l, x.b.l), iy = Math.min(b.b, x.b.b) - Math.max(b.t, x.b.t);
      if (ix <= 0 || iy <= 0 || (ix * iy) / (w * h) < 0.2) continue;
      if (x.el.contains(el) || x.el.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) own = x.b;
    }
    // card text that fell out completely: HTML text drawn after a big card, just under it
    if (!own && el instanceof HTMLElement) {
      const cx = (b.l + b.r) / 2, cy = (b.t + b.b) / 2;
      const card = boxes.find((x) => x.el instanceof HTMLElement && x.b.r - x.b.l > 600 && x.b.b - x.b.t > 400 && cx > x.b.l && cx < x.b.r && cy > x.b.b - 40 && cy < x.b.b + 260
        && x.el.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (card) own = card.b;
    }
    for (const g of cover) if (!g.el.contains(el) && b.r > g.b.l && b.l < g.b.r && b.b > g.b.t && b.t < g.b.b) mark("COVER");
    if (own && (b.l < own.l - TOL || b.r > own.r + TOL || b.t < own.t - TOL || b.b > own.b + TOL)) mark("SPILL");
  }
  return out;
};

export const LayoutGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const ref = React.useRef<HTMLDivElement>(null);
  const { width, fps } = useVideoConfig();
  const frame = useCurrentFrame();
  const [marks, setMarks] = React.useState<Mark[]>([]);
  React.useLayoutEffect(() => {
    const h = delayRender("layout guard");
    let live = true;
    let tries = 0;
    // the page is hidden (size 0) while a frame loads: wait until it is really laid out, else nothing would ever be marked
    const go = () => {
      if (!live) return continueRender(h);
      if (!ref.current?.getBoundingClientRect().width) {
        if (++tries > 400) throw new Error("LayoutGuard: the frame was never laid out, nothing was checked");
        return void setTimeout(go, 25);
      }
      const m = scan(ref.current, width);
      const at = frame / fps;
      for (const x of m) console.log(`LAYOUT ${Math.floor(at / 60)}:${(at % 60).toFixed(1).padStart(4, "0")} ${x.what}`);
      setMarks(m);
      setTimeout(() => continueRender(h), 0);
    };
    document.fonts.ready.then(go);
    return () => {
      live = false;
    };
  }, [frame, width, fps]);
  return (
    <>
      <div ref={ref} style={{ position: "absolute", inset: 0 }}>{children}</div>
      {marks.map((m, i) => (
        <div key={i} style={{ position: "absolute", left: m.x - 10, top: m.y - 10, width: m.w + 20, height: m.h + 20, border: "8px solid #ff0040", boxSizing: "border-box" }}>
          <div style={{ position: "absolute", left: 0, top: m.y > 60 ? -50 : m.h + 16, background: "#ff0040", color: "#fff", font: "700 32px monospace", padding: "2px 10px", whiteSpace: "nowrap" }}>{m.what}</div>
        </div>
      ))}
    </>
  );
};
