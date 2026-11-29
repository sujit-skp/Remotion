// 2D overlay (1920x1080 space; main.js scales the context for 4K) in the paper-popup type grammar:
// narration subtitles, speech bubbles that type on with the spoken words, hanging cardboard signs (chapters, join-ins),
// action words, thought clouds, echo arcs, apron-string pointer, count-up row, subscribe card, Cucu watermark, end fade.
import { clamp, seg, back, ss, eo, lerp, TAU, mulberry } from '../engine/lib.js';
const INK = '#3a2a24';
export const RECTS = [];
// speakers with bubbles: name tag, tag colour, text colour
const SPK = {
  NELL: ['Nell', '#d88c34', '#4a260a'],
  MILLIE: ['Millie', '#d94438', '#4a1410'],
  FROGLETS: ['Froglets', '#6ab848', '#1e4214'],
  'FATHER FROG': ['Father Frog', '#3f9188', '#143834'],
};
let CHARS = [], SHOT = 0;
const cover = r => CHARS.reduce((s, c) => s + Math.max(0, Math.min(r[2], c.r[2]) - Math.max(r[0], c.r[0])) * Math.max(0, Math.min(r[3], c.r[3]) - Math.max(r[1], c.r[1])), 0);
let SIGNR = []; const onSigns = r => SIGNR.reduce((s, c) => s + Math.max(0, Math.min(r[2], c.r ? c.r[2] : c[2]) - Math.max(r[0], c.r ? c.r[0] : c[0])) * Math.max(0, Math.min(r[3], c.r ? c.r[3] : c[3]) - Math.max(r[1], c.r ? c.r[1] : c[1])), 0);
const logo = new Image(); logo.src = '/CucuAdventures/public/brand/cucu-logo.png';
await new Promise(r => { logo.onload = r; logo.onerror = r; });

// ---------- narration subtitles ----------
let CH = null;
function chunks(TL) {
  if (CH) return CH; CH = [];
  for (const l of TL.lines) {
    if (l.speaker !== 'NARRATOR') continue;
    let cur = []; const mine = [];
    const flush = () => { if (cur.length) mine.push(cur); cur = []; };
    l.words.forEach((w, i) => { cur.push(w); const left = l.words.length - i - 1; if (left <= 2 && left > 0) return; if ((/[.!?,…]$/.test(w.w) && cur.length >= 3) || cur.length >= 8 || (/[.!?]$/.test(w.w) && !/\.\.\.$/.test(w.w))) flush(); });
    flush();
    for (const c of mine) CH.push({ t0: c[0].s, t1: c[c.length - 1].e, text: c.map(w => w.w).join(' ') });
  }
  for (let i = 0; i < CH.length; i++) { const n = CH[i + 1]; CH[i].hold = Math.max(CH[i].t1 + .35, CH[i].t0 + 1.8); if (n && n.t0 - .12 < CH[i].hold + .25) { CH[i].hold = n.t0 - .12; CH[i].cutOut = true; n.cutIn = true; } }
  return CH;
}
function subs(x, t, TL) {
  for (const c of chunks(TL)) {
    if (t < c.t0 - .12 || t >= (c.cutOut ? c.hold : c.hold + .2)) continue;
    const a = Math.min(c.cutIn ? 1 : seg(t, c.t0 - .12, c.t0 + .05), c.cutOut ? 1 : 1 - seg(t, c.hold, c.hold + .2)); if (a <= 0) continue;
    x.save(); x.globalAlpha = a; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round'; x.font = '600 50px Fredoka';
    x.shadowColor = 'rgba(0,0,0,.35)'; x.shadowBlur = 16; x.lineWidth = 10; x.strokeStyle = 'rgba(28,18,12,.85)'; x.strokeText(c.text, 960, 1016);
    x.shadowBlur = 0; x.fillStyle = '#fffaf0'; x.fillText(c.text, 960, 1016); const tw = x.measureText(c.text).width; RECTS.push({ k: 'subtitle', r: [960 - tw / 2 - 6, 976, 960 + tw / 2 + 6, 1030] }); x.restore();
  }
}

// ---------- speech bubbles ----------
const BUB = new Map();
function bubbles(x, t, TL, an, shotId, shotT) {
  for (const l of TL.lines) {
    if (l.speaker === 'NARRATOR' || t < l.start - .1 || t > l.end + .6) continue;
    if (shotT !== undefined && shotT > l.start && shotT > l.end - .15) continue;
    const A = an[l.speaker]; if (!A) continue;
    const nxt = TL.lines.find(m => m.start > l.start + .01), endT = Math.min(l.end + .6, nxt ? nxt.start - .05 : 1e9);
    const kin = back(seg(t, l.start - .1, l.start + .15), 2.2), kout = 1 - ss(seg(t, endT - .25, endT)), k = kin * kout; if (k <= 0) continue;
    x.save(); x.font = '600 46px Fredoka';
    const key = l.id + ':' + shotId, kept = BUB.get(key);
    const words = l.words.map(w => w.w), lines = []; let cur = '';
    for (const w of words) { const s = cur ? cur + ' ' + w : w; if (x.measureText(s).width > (words.length > 9 ? 900 : 640) && cur) { lines.push(cur); cur = w; } else cur = s; } lines.push(cur);
    const bw = Math.max(...lines.map(s => x.measureText(s).width)) + 96, bh = 46 + lines.length * 58;
    const [cx, cy] = A.c, r = A.r, M = 60;
    const others = Object.entries(an).filter(([k2, v]) => k2 !== l.speaker && v).map(([, v]) => v);
    const own = { NELL: ['Nell'], MILLIE: ['Millie'], 'FATHER FROG': ['Father Frog'], FROGLETS: ['Froglet One', 'Froglet Two'] }[l.speaker] || [];
    const coverO = r => CHARS.filter(c => !own.includes(c.who)).reduce((s, c) => s + Math.max(0, Math.min(r[2], c.r[2]) - Math.max(r[0], c.r[0])) * Math.max(0, Math.min(r[3], c.r[3]) - Math.max(r[1], c.r[1])), 0);
    const hit = (bx, by) => coverO([bx - 10, by - 24, bx + bw + 10, by + bh + 10]) + onSigns([bx - 10, by - 24, bx + bw + 10, by + bh + 10]) + (bx - 10 < 240 && by - 24 < 150 ? 1e8 : 0);
    const away = others.length && others[0].c[0] < cx ? ['left', 'right'] : ['right', 'left'];
    const cand = [];
    { const y0 = cy - r - 70 - bh; if (y0 >= 110) for (const f of [.3, .75, .12]) cand.push(['down', clamp(cx - bw * f, M, 1920 - M - bw), y0]); }
    for (const sd of away) { const y0 = clamp(cy - r * .9 - bh / 2, 110, 860 - bh); if (sd === 'left' && cx + r + 80 + bw <= 1920 - M) cand.push(['left', cx + r + 80, y0]); if (sd === 'right' && cx - r - 80 - bw >= M) cand.push(['right', cx - r - 80 - bw, y0]); }
    if (!cand.length) cand.push(['right', Math.max(M, cx - r - 80 - bw), clamp(cy - r * .9 - bh / 2, 110, 860 - bh)]);
    for (const sd of ['left', 'right']) for (const y0 of [110, 860 - bh]) cand.push(sd === 'left' ? ['corner-l', 70, y0] : ['corner-r', 1850 - bw, y0]);
    { const out = []; for (const c of cand) { if (c[1] < 230 && c[2] < 140) out.push([c[0], 230, c[2]], [c[0], c[1], 140]); else out.push(c); } cand.length = 0; cand.push(...out); }
    let best = cand[0], bestHit = 1e12; for (const c of cand) { const h = hit(c[1], c[2]) + (c[0].startsWith('corner') ? 300 : 0) + Math.abs(c[1] + bw / 2 - cx) * .05; if (h < bestHit - 1) { best = c; bestHit = h; } }
    let [side, bx, by] = kept ? kept.place : best;
    let b0, b1, tip;
    if (side === 'down') { const tx = clamp(cx, bx + 60, bx + bw - 60); b0 = [tx - 24, by + bh]; b1 = [tx + 22, by + bh]; tip = [lerp(tx, cx, .5), by + bh + 34]; }
    else if (side === 'left') { const ty = clamp(cy - r * .4, by + 40, by + bh - 40); b0 = [bx, ty - 20]; b1 = [bx, ty + 20]; tip = [bx - 58, ty + 14]; }
    else if (side === 'right') { const ty = clamp(cy - r * .4, by + 40, by + bh - 40); b0 = [bx + bw, ty - 20]; b1 = [bx + bw, ty + 20]; tip = [bx + bw + 58, ty + 14]; }
    else { const below = cy > by + bh, tx = clamp(cx, bx + 60, bx + bw - 60); if (cy + r * .5 < by) { b0 = [tx - 24, by]; b1 = [tx + 22, by]; tip = [tx, by - 52]; side = 'up'; } else if (below) { b0 = [tx - 24, by + bh]; b1 = [tx + 22, by + bh]; tip = [tx, by + bh + 52]; side = 'down'; } else if (cx > bx + bw) { const ty = by + bh / 2; b0 = [bx + bw, ty - 20]; b1 = [bx + bw, ty + 20]; tip = [bx + bw + 58, ty + 14]; side = 'right'; } else { const ty = by + bh / 2; b0 = [bx, ty - 20]; b1 = [bx, ty + 20]; tip = [bx - 58, ty + 14]; side = 'left'; } }
    if (kept) ({ b0, b1, tip } = kept); else BUB.set(key, { place: [side, bx, by], b0, b1, tip });
    const ox = (b0[0] + b1[0]) / 2, oy = (b0[1] + b1[1]) / 2;
    if (k > .9) RECTS.push({ k: 'bubble', id: l.speaker, r: [bx, by - 18, bx + bw, by + bh] });
    x.translate(ox, oy); x.scale(k, k); x.translate(-ox, -oy);
    x.fillStyle = 'rgba(40,25,15,.22)'; x.beginPath(); x.roundRect(bx + 8, by + 12, bw, bh, 40); x.fill();
    x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
    x.beginPath(); x.roundRect(bx, by, bw, bh, 40); x.stroke();
    x.beginPath(); x.moveTo(...b0); x.lineTo(...tip); x.lineTo(...b1); x.stroke();
    x.fillStyle = '#fffdf8';
    x.beginPath(); x.roundRect(bx + 3, by + 3, bw - 6, bh - 6, 37); x.fill();
    const inset = (p, q) => [p[0] + (q[0] - p[0]) * .12, p[1] + (q[1] - p[1]) * .12];
    const in0 = side === 'up' ? [b0[0] + 3, b0[1] + 4] : side === 'down' ? [b0[0] + 3, b0[1] - 4] : side === 'left' ? [b0[0] + 4, b0[1] + 3] : [b0[0] - 4, b0[1] + 3];
    const in1 = side === 'up' ? [b1[0] - 3, b1[1] + 4] : side === 'down' ? [b1[0] - 3, b1[1] - 4] : side === 'left' ? [b1[0] + 4, b1[1] - 3] : [b1[0] - 4, b1[1] - 3];
    const tipIn = inset(tip, [(b0[0] + b1[0]) / 2, (b0[1] + b1[1]) / 2]);
    x.beginPath(); x.moveTo(...in0); x.lineTo(...tipIn); x.lineTo(...in1); x.closePath(); x.fill();
    const said = l.words.filter(w => t >= w.s - .03).map(w => w.w).join(' ');
    x.textAlign = 'left'; x.textBaseline = 'alphabetic'; let n = said.length;
    lines.forEach((s, i) => { const show = s.slice(0, Math.max(0, n)); n -= s.length + 1; x.fillStyle = (SPK[l.speaker] || [, , '#241814'])[2]; x.fillText(show, bx + 48, by + 74 + i * 58); });
    x.font = '600 26px Fredoka'; const tag = (SPK[l.speaker] || [l.speaker])[0], tw = x.measureText(tag).width + 30;
    x.fillStyle = (SPK[l.speaker] || [, '#b97543'])[1]; x.beginPath(); x.roundRect(bx + 30, by - 18, tw, 36, 18); x.fill(); x.lineWidth = 4; x.stroke();
    x.fillStyle = '#fffaf0'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(tag, bx + 30 + tw / 2, by);
    x.restore();
  }
}

// ---------- hanging cardboard sign ----------
function sign(x, t, s) {
  const { t0, t1 } = s; if (t < t0 || t > t1 + .6) return;
  const kin = seg(t, t0, t0 + .7), kout = seg(t, t1, t1 + .5);
  const drop = (1 - back(kin, 1.4)) * -380 - ss(kout) * 560, sw = Math.sin((t - t0) * 3.2) * .03 * (1 - kin * .6) * (1 - kout);
  const big = s.big ?? 80, cy = s.y ?? 150;
  if (s._shot !== SHOT) { s._shot = SHOT; s._x = undefined; }
  if (s._x === undefined) { const rows0 = s.lines ? s.lines : [[s.title]], fs0 = s.lines ? (s.lineSize ?? 54) : big; x.save(); x.font = `${fs0}px "Lilita One"`; const w0 = Math.min(1700, Math.max(s.minW ?? 520, ...rows0.map(r => x.measureText(r[0]).width + 140))), h0 = rows0.length * (fs0 + 16) + 92; x.restore();
    let best = 1e12; for (const c of [s.x ?? 960, 960, w0 / 2 + 245, 1860 - w0 / 2]) { const v = cover([c - w0 / 2, cy - 72, c + w0 / 2, cy + h0]) + (c === (s.x ?? 960) ? 0 : 500); if (v < best) { best = v; s._x = c; } } }
  const cx = s._x;
  x.save(); x.translate(cx, cy + drop); x.rotate(sw);
  const _rows = s.lines ? s.lines : [[s.title]], _fs = s.lines ? (s.lineSize ?? 54) : big; x.font = `${_fs}px "Lilita One"`;
  { const w0 = Math.min(1700, Math.max(s.minW ?? 520, ..._rows.map(r => x.measureText(r[0]).width + 140))), h0 = _rows.length * (_fs + 16) + 92; if (kin > .95 && kout < .05) RECTS.push({ k: 'sign', id: s.title || s.rib, r: [cx - w0 / 2 - 10, cy + drop - 72, cx + w0 / 2 + 10, cy + drop + h0 - 16] }); SIGNR.push([cx - w0 / 2 - 10, cy + drop - 72, cx + w0 / 2 + 10, cy + drop + h0 - 16]); }
  const rows = s.lines ? s.lines : [[s.title]], fs = s.lines ? (s.lineSize ?? 54) : big;
  x.font = `${fs}px "Lilita One"`; const w = Math.min(1700, Math.max(s.minW ?? 520, ...rows.map(r => x.measureText(r[0]).width + 140))), h = rows.length * (fs + 16) + 92;
  x.strokeStyle = '#6b5a4a'; x.lineWidth = 3; x.beginPath(); x.moveTo(-w * .38, -40); x.lineTo(-w * .38, -460); x.moveTo(w * .38, -40); x.lineTo(w * .38, -460); x.stroke();
  x.fillStyle = 'rgba(40,25,15,.25)'; x.beginPath(); x.roundRect(-w / 2 + 10, -26, w, h, 20); x.fill();
  x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(-w / 2 - 10, -52, w + 20, h + 24, 26); x.fill();
  x.fillStyle = s.card || '#f4e6c8'; x.beginPath(); x.roundRect(-w / 2, -40, w, h, 20); x.fill(); x.lineWidth = 6; x.strokeStyle = INK; x.stroke();
  x.font = '38px "Lilita One"'; const rw = x.measureText(s.rib).width / 2 + 60;
  x.fillStyle = s.ribbon || '#d8423a'; x.beginPath(); x.moveTo(-rw, -70); x.lineTo(rw, -70); x.lineTo(rw - 20, -32); x.lineTo(rw, 6); x.lineTo(-rw, 6); x.lineTo(-rw + 20, -32); x.closePath(); x.fill(); x.stroke();
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fff4d6'; x.fillText(s.rib, 0, -32);
  x.lineJoin = 'round';
  rows.forEach((r, i) => {
    const y = 28 + fs * .45 + i * (fs + 16); x.font = `${fs}px "Lilita One"`;
    if (!r[1]) { x.lineWidth = 12; x.strokeStyle = INK; x.strokeText(r[0], 0, y); x.fillStyle = s.col || '#ffcf3f'; x.fillText(r[0], 0, y); return; }
    const ws = r[1], tot = x.measureText(r[0]).width; let px = -tot / 2; x.textAlign = 'left';
    for (let j = 0; j < ws.length; j++) {
      const wd = ws[j][0] + (j < ws.length - 1 ? ' ' : ''), on = t >= ws[j][1] - .02, ww = x.measureText(wd).width;
      x.lineWidth = 12; x.strokeStyle = INK; x.strokeText(wd, px, y); x.fillStyle = on ? (s.col || '#ff7a59') : '#fff4d6'; x.fillText(wd, px, y); px += ww;
    }
    x.textAlign = 'center';
  });
  x.restore();
}
const ACT = new Map();
function action(x, t, a, shotId, shotT) {
  const { t0, text, col = ['#fff35a', '#ff9a2e'], d = 1.3, size = 130, rays = true } = a;
  if (t < t0 || t > t0 + d) return;
  if (shotT !== undefined && shotT - t0 > .4) return;
  const key = t0 + text + ':' + shotId;
  let p = ACT.get(key);
  if (!p) { const p0 = typeof a.p === 'function' ? a.p() : a.p; if (!p0) return; x.save(); x.font = `italic ${size}px "Lilita One"`; const tw0 = x.measureText(text).width; x.restore();
    let best = 1e12; for (const q of a.fixed ? [p0] : [p0, [440 + tw0 / 2, 260], [1480 - tw0 / 2, 260], [960, 230], [300 + tw0 / 2, 560], [1620 - tw0 / 2, 560]]) { const v = cover([q[0] - tw0 / 2, q[1] - size * .6, q[0] + tw0 / 2, q[1] + size * .6]) + (q === p0 ? 0 : 800); if (v < best) { best = v; p = q; } } ACT.set(key, p); }
  const k = back(seg(t, t0, t0 + .18), 2.5), fo = 1 - seg(t, t0 + d - .35, t0 + d);
  x.save(); x.font = `italic ${size}px "Lilita One"`; const tw = x.measureText(text).width;
  const px = clamp(p[0], tw / 2 + 90, 1830 - tw / 2), py = clamp(p[1], 140 + size * .5, 860 - size * .5);
  if (k > .9 && fo > .5) RECTS.push({ k: 'action', id: text, r: [px - tw / 2, py - size * .55, px + tw / 2, py + size * .55] });
  x.translate(px, py - seg(t, t0, t0 + d) * 30); x.rotate(-.08); x.scale(k, k); x.globalAlpha = fo;
  if (rays) { const R = mulberry(Math.round(t0 * 10)); for (let i = 0; i < 12; i++) { const an = i / 12 * TAU + R() * .3, r0 = size * .8, r1 = size * 1.25 + R() * 50 * eo(seg(t, t0, t0 + .4)); x.strokeStyle = i % 2 ? '#ffe35a' : '#ffffff'; x.lineWidth = 9; x.lineCap = 'round'; x.beginPath(); x.moveTo(Math.cos(an) * r0, Math.sin(an) * r0 * .6); x.lineTo(Math.cos(an) * r1, Math.sin(an) * r1 * .6); x.stroke(); } }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.lineWidth = 30; x.strokeStyle = '#fffaf0'; x.strokeText(text, 0, 0); x.lineWidth = 12; x.strokeStyle = INK; x.strokeText(text, 0, 0);
  const g = x.createLinearGradient(0, -size * .45, 0, size * .45); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); x.fillStyle = g; x.fillText(text, 0, 0);
  x.restore();
}
function cloud(x, t, m) {
  if (!m || t < m.t0 || t > m.t1 + .4) return;
  const k = back(seg(t, m.t0, m.t0 + .35), 1.8) * (1 - ss(seg(t, m.t1, m.t1 + .4)));
  const [cx, cy] = m.at, ms = m.s || 1; if (k > .9) RECTS.push({ k: 'memory', r: [cx - 330 * ms, cy - 200 * ms, cx + 330 * ms, cy + 200 * ms] }); x.save(); x.translate(cx, cy); x.scale(k * ms, k * ms);
  x.fillStyle = '#fffdf8'; x.strokeStyle = INK; x.lineWidth = 6;
  for (const [px, py, r] of m.puffs) { x.beginPath(); x.arc(px, py, r, 0, TAU); x.fill(); x.stroke(); }
  x.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; x.moveTo(Math.cos(a) * 250 + 66, Math.sin(a) * 125); x.arc(Math.cos(a) * 250, Math.sin(a) * 125, 66, 0, TAU); } x.fill(); x.stroke();
  x.beginPath(); x.ellipse(0, 0, 268, 140, 0, 0, TAU); x.fill();
  if (m.img) { const ih = m.text ? 220 : 250, iw = Math.min(m.text ? 1e9 : 470, ih * m.img.width / m.img.height), ih2 = iw * m.img.height / m.img.width; x.drawImage(m.img, -iw / 2 - (m.text ? 120 : 0), -ih2 / 2 - 4, iw, ih2); }
  if (m.text) { x.font = '600 50px Fredoka'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#7a3a14'; x.fillText(m.text, 110, 0); }
  x.restore();
}
function rings(x, t, r) { if (!r || t < r.t0 || t > r.t1) return; const p = r.at(); if (!p) return; for (let i = 0; i < 3; i++) { const k = ((t - r.t0) * 1.2 + i / 3) % 1; x.save(); x.globalAlpha = (1 - k) * .8; x.strokeStyle = '#fffaf0'; x.lineWidth = 10; x.beginPath(); x.ellipse(p[0], p[1], 160 + k * 400, 100 + k * 240, 0, 0, TAU); x.stroke(); x.restore(); } }

// curved sound echo arcs (line 44: froglets call -> arcs travel left off-screen -> bounce back from opposite side)
function echoes(x, t, e) {
  if (!e || t < e.t0 || t > e.t1) return;
  const p = e.from(); if (!p) return;
  const u = seg(t, e.t0, e.t1);
  x.save(); x.lineCap = 'round';
  // outgoing arcs heading left off-screen
  for (let i = 0; i < 3; i++) {
    const k = clamp(u * 2.1 - i * .16, 0, 1); if (k <= 0 || k >= 1) continue;
    const cx = lerp(p[0] - 40, -160, k), cy = lerp(p[1] - 20, 260, k), rad = 60 + k * 140;
    x.globalAlpha = (1 - k) * .9; x.strokeStyle = '#ffe55c'; x.lineWidth = 11;
    x.beginPath(); x.arc(cx, cy, rad, Math.PI * .72, Math.PI * 1.28); x.stroke();
  }
  // bounced arcs returning from off-screen left toward Father Frog's left ear
  for (let i = 0; i < 3; i++) {
    const k = clamp((u - .42) * 2.0 - i * .16, 0, 1); if (k <= 0 || k >= 1) continue;
    const cx = lerp(-80, p[0] * .28, k), cy = lerp(220, 320, k), rad = 70 + k * 110;
    x.globalAlpha = Math.sin(k * Math.PI) * .9; x.strokeStyle = '#6ce2ff'; x.lineWidth = 11;
    x.beginPath(); x.arc(cx, cy, rad, -Math.PI * .28, Math.PI * .28); x.stroke();
  }
  x.restore();
}

// pointer arrow highlight (line 21: straight red apron string)
function pointer(x, t, ptr) {
  if (!ptr || t < ptr.t0 || t > ptr.t1) return;
  const p = ptr.at(); if (!p) return;
  const k = back(seg(t, ptr.t0, ptr.t0 + .28), 1.8) * (1 - ss(seg(t, ptr.t1 - .25, ptr.t1)));
  if (k <= 0) return;
  const pulse = Math.sin(t * 9) * 8;
  const ax = clamp(p[0] + 110 + pulse, 420, 1740), ay = clamp(p[1] - 130, 200, 820);
  x.save(); x.globalAlpha = k;
  // glowing yellow arrow pointing straight at the string
  x.strokeStyle = INK; x.lineWidth = 14; x.lineCap = 'round'; x.lineJoin = 'round';
  x.beginPath(); x.moveTo(ax, ay); x.lineTo(p[0] + 22, p[1]); x.stroke();
  x.beginPath(); x.moveTo(p[0] + 48, p[1] - 20); x.lineTo(p[0] + 18, p[1]); x.lineTo(p[0] + 48, p[1] + 20); x.stroke();
  x.strokeStyle = '#ffdf40'; x.lineWidth = 7;
  x.beginPath(); x.moveTo(ax, ay); x.lineTo(p[0] + 22, p[1]); x.stroke();
  x.beginPath(); x.moveTo(p[0] + 48, p[1] - 20); x.lineTo(p[0] + 18, p[1]); x.lineTo(p[0] + 48, p[1] + 20); x.stroke();
  if (ptr.label) {
    x.font = '34px "Lilita One"'; const tw = x.measureText(ptr.label).width + 44, bx = ax + 8, by = ay - 30;
    x.fillStyle = '#fff5d6'; x.strokeStyle = INK; x.lineWidth = 5;
    x.beginPath(); x.roundRect(bx, by, tw, 58, 18); x.fill(); x.stroke();
    x.fillStyle = '#c83428'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(ptr.label, bx + tw / 2, by + 30);
    if (k > .9) RECTS.push({ k: 'pointer', id: ptr.label, r: [bx, by, bx + tw, by + 58] });
  }
  x.restore();
}

// count-up row (line 70: 1 spoon, 1 tablecloth, 2 shoes, 4 slippers)
function countup(x, t, cu) {
  if (!cu || t < cu.t0 || t > cu.t1) return;
  const fo = 1 - ss(seg(t, cu.t1 - .45, cu.t1));
  const xs = [520, 820, 1120, 1420], y = 172, cw = 250, ch = 132;
  cu.items.forEach((it, i) => {
    if (t < it.t) return;
    const k = back(seg(t, it.t, it.t + .32), 1.8) * fo; if (k <= 0) return;
    const cx = xs[i];
    if (k > .85 && fo > .5) RECTS.push({ k: 'countup', id: it.label, r: [cx - cw / 2, y - ch / 2, cx + cw / 2, y + ch / 2] });
    x.save(); x.translate(cx, y); x.scale(k, k); x.globalAlpha = fo;
    x.fillStyle = 'rgba(40,25,15,.22)'; x.beginPath(); x.roundRect(-cw / 2 + 8, -ch / 2 + 10, cw, ch, 22); x.fill();
    x.fillStyle = '#fffaf0'; x.strokeStyle = INK; x.lineWidth = 6;
    x.beginPath(); x.roundRect(-cw / 2, -ch / 2, cw, ch, 22); x.fill(); x.stroke();
    if (it.img) x.drawImage(it.img, -cw * .42, -ch * .42, cw * .84, ch * .52);
    x.font = '38px "Lilita One"'; x.textAlign = 'center'; x.textBaseline = 'middle';
    x.lineWidth = 8; x.strokeStyle = INK; x.strokeText(it.label, 0, ch * .28);
    x.fillStyle = '#ffcf3f'; x.fillText(it.label, 0, ch * .28);
    x.restore();
  });
}

function subscribe(x, t, s) {
  if (!s || t < s.t0) return; const k = back(seg(t, s.t0, s.t0 + .4), 2);
  if (s._y === undefined) s._y = cover([630, s.y - 70, 1290, s.y + 70]) > 0 ? 210 : s.y; s = { ...s, y: s._y };
  if (k > .9) RECTS.push({ k: 'subscribe', r: [630, (s.y ?? 640) - 70, 1290, (s.y ?? 640) + 70] });
  x.save(); x.translate(960, s.y ?? 640); x.scale(k, k);
  x.fillStyle = 'rgba(0,0,0,.25)'; x.beginPath(); x.roundRect(-330 + 8, -70 + 12, 660, 140, 70); x.fill();
  x.fillStyle = '#e8413a'; x.beginPath(); x.roundRect(-330, -70, 660, 140, 70); x.fill(); x.lineWidth = 7; x.strokeStyle = INK; x.stroke();
  if (logo.naturalWidth) { const hh = 92, ww = hh * logo.naturalWidth / logo.naturalHeight; x.fillStyle = '#fffaf0'; x.beginPath(); x.arc(-245, 0, 58, 0, TAU); x.fill(); x.drawImage(logo, -245 - ww / 2, -hh / 2, ww, hh); }
  x.font = '64px "Lilita One"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#fffaf0'; x.fillText('SUBSCRIBE', 60, 4);
  x.restore();
}
export function draw(x, t, c) {
  RECTS.length = 0; SIGNR = []; CHARS = c.chars || []; SHOT = c.shot;
  for (const s of c.signs) sign(x, t, s);
  for (const a of c.actions) action(x, t, a, c.shot, c.shotT);
  for (const m of [].concat(c.memory || [])) cloud(x, t, m);
  rings(x, t, c.rings);
  echoes(x, t, c.echoes);
  pointer(x, t, c.pointer);
  countup(x, t, c.countup);
  bubbles(x, t, c.TL, c.an, c.shot, c.shotT);
  subscribe(x, t, c.sub);
  subs(x, t, c.TL);
  if (logo.naturalWidth) { const hh = 68, ww = hh * logo.naturalWidth / logo.naturalHeight; x.save(); x.globalAlpha = .9; x.drawImage(logo, 22, 22, ww, hh); x.restore(); }
  const f = seg(t, c.DUR - 2, c.DUR); if (f > 0) { x.fillStyle = `rgba(0,0,0,${f})`; x.fillRect(0, 0, 1920, 1080); }
}
