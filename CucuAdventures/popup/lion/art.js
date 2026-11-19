// The Tiny Mouse Who Saved the King — paper-cut characters and props (Canvas2D, paper-popup grammar:
// dark-brown ink, one hard crescent of shade, wobbly shapes, white cut border via finishCut).
// Every character is drawn in base pixels; canvases are RES times bigger (RES = 2 for 4K).
import { mulberry, TAU, clamp, lerp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, smoothClosed, smoothOpen, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, PPM, LW, LW2 } from '../engine/props.js';

export const PAL = {
  fur: '#f7a43c', furS: '#de8424', furL: '#ffd27e', muzzle: '#ffe6b5',
  mane: '#8e4a22', maneS: '#6a3216', maneL: '#b0612e', nose: '#6e321c',
  mouse: '#b97543', mouseS: '#935a2f', cream: '#fff1d2', pink: '#ff9c8c', tail: '#e09484',
  blush: 'rgba(255,110,110,.42)', mouthIn: '#8a2a2a', tongue: '#ef6f6f',
};
// draw fn(a) on a base-size art canvas at RES, finish it as a cut-out, copy to the card canvas x
function finish(x, bw, bh, fn, border = 16) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.drawImage(finishCut(W, border * RES, { grainA: .6 }), 0, 0);
}

// ---------- shared face bits ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') { x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15); x.lineWidth = 12 * s; x.stroke(); return; }
  if (eyes === 'closed' || blink > .85) { x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey); x.lineWidth = 11 * s; x.stroke(); return; }
  if (eyes === 'squeeze') { const d = ex > (p.cx ?? ex) ? -1 : 1; x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey); x.lineTo(ex - rx * d, ey + ry * .45); x.lineWidth = 11 * s; x.stroke(); return; }
  const big = eyes === 'wide' ? 1.2 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
  x.beginPath(); x.ellipse(ex + look[0] * rx * .35, ey + look[1] * ry * .25, rxx, ryy, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ryy > ry * .35) {
    x.beginPath(); x.ellipse(ex + look[0] * rx * .35 - rxx * .3, ey + look[1] * ry * .25 - ryy * .42, rxx * .36, ryy * .3, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(ex + look[0] * rx * .35 + rxx * .28, ey + look[1] * ry * .25 + ryy * .45, rxx * .17, ryy * .13, 0, 0, TAU); x.fill();
  }
}
// tear drops / sparkles near the eyes are not used (kept simple and kid-safe)
function mouth(x, mx, my, w, p, s = 1, teeth = false) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry, fangs) => {
    x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 8 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.35, rx * .7, ry * .55, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill();
    if (fangs) { x.fillStyle = '#fffaf0'; for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(mx + sx * rx * .62, my - ry * .45); x.lineTo(mx + sx * rx * .38, my - ry * .45); x.lineTo(mx + sx * rx * .5, my + ry * .1); x.closePath(); x.fill(); x.lineWidth = 3 * s; x.stroke(); } }
    x.restore();
  };
  if (m === 'smile') { x.beginPath(); x.moveTo(mx - w, my - w * .1); x.quadraticCurveTo(mx, my + w * .7, mx + w, my - w * .1); x.lineWidth = 9 * s; x.stroke(); }
  else if (m === 'flat') { x.beginPath(); x.moveTo(mx - w * .7, my + w * .1); x.lineTo(mx + w * .7, my + w * .1); x.lineWidth = 9 * s; x.stroke(); }
  else if (m === 'worried') { x.beginPath(); x.moveTo(mx - w * .8, my + w * .3); x.bezierCurveTo(mx - w * .4, my - w * .2, mx, my + w * .4, mx + w * .3, my + w * .05); x.quadraticCurveTo(mx + w * .6, my - w * .15, mx + w * .8, my + w * .25); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'o') { x.beginPath(); x.ellipse(mx, my + w * .3, w * .32, w * .42, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s); }
  else if (m === 'roar') opening(w * 1.55, w * 1.25, true);
  else if (m === 'yawn') opening(w * .95, w * 1.35, false);
  else { const amt = m === 'open' ? Math.max(.45, talk) : 1; opening(w * (m === 'grin' ? 1.05 : .85), w * (.35 + .55 * amt), false); }
  if (teeth) { rr(x, mx - w * .36, my + w * .05, w * .34, w * .46, 5 * s); sh(x, '#fffdf7', 4 * s); rr(x, mx + w * .02, my + w * .05, w * .34, w * .46, 5 * s); sh(x, '#fffdf7', 4 * s); }
}
function lobes(x, cx, cy, R, n, depth, seed, sy = 1) {
  const Rn = mulberry(seed), pts = [];
  for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU - Math.PI / 2, r = R * (i % 2 ? 1 - depth : 1 + (Rn() - .5) * .06); pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * sy]); }
  x.beginPath(); smoothClosed(x, pts);
}
function brows(a, cx, cy, s, kind, dx = 108, dy = 92, len = 46) {
  if (!kind || kind === 'none') return;
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 13 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx * s, by = cy - dy * s - (kind === 'up' ? 22 * s : 0);
    // inner end (near the nose) lower for angry, higher for worried/sad
    const inner = kind === 'angry' ? 18 * s : (kind === 'sad' || kind === 'worried') ? -18 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len * s, by + inner); a.quadraticCurveTo(bx, by - 16 * s + inner * .3, bx + sx * len * s, by - inner * .3); a.stroke();
  }
}

// ============ Leo ============
export const LEO = { SW: 1200, SH: 1300, SG: 1262, LW: 1600, LH: 1060, LG: 1022, NW: 1300, NH: 1500 };
function leoHead(a, cx, cy, p, s = 1) {
  const { wrinkle = 0 } = p;
  const mane = () => lobes(a, cx, cy - 10 * s, 410 * s, 13, .1, 7, .96);
  crescent(a, mane, PAL.maneS, 40 * s, 34 * s, PAL.mane); mane(); sh(a, null, (LW + 2) * s);
  const mane2 = () => lobes(a, cx, cy, 325 * s, 11, .08, 9, .97);
  crescent(a, mane2, PAL.mane, 26 * s, 24 * s, PAL.maneL); mane2(); sh(a, null, LW2 * s);
  for (const sx of [-1, 1]) { const ex = cx + sx * 205 * s, ey = cy - 205 * s; a.beginPath(); a.ellipse(ex, ey, 74 * s, 70 * s, sx * .3, 0, TAU); sh(a, PAL.fur, LW * s); a.beginPath(); a.ellipse(ex, ey + 6 * s, 40 * s, 38 * s, sx * .3, 0, TAU); sh(a, PAL.furL, 0); }
  const head = () => { blob(a, cx, cy + 20 * s, 262 * s, 238 * s, .025, 3); };
  crescent(a, head, PAL.furS, 30 * s, 26 * s, PAL.fur); head(); sh(a, null, (LW + 1) * s);
  brows(a, cx, cy, s, p.brow || 'flat');
  const ep = { ...p, cx };
  eye(a, cx - 105 * s, cy - 18 * s, 34 * s, 48 * s, ep, s); eye(a, cx + 105 * s, cy - 18 * s, 34 * s, 48 * s, ep, s);
  a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 168 * s, cy + 78 * s, 46 * s, 26 * s, 0, 0, TAU); a.fill(); }
  a.beginPath(); a.ellipse(cx - 62 * s, cy + 108 * s, 86 * s, 64 * s, 0, 0, TAU); a.ellipse(cx + 62 * s, cy + 108 * s, 86 * s, 64 * s, 0, 0, TAU); a.fillStyle = PAL.muzzle; a.fill();
  a.lineWidth = LW2 * s; a.strokeStyle = INK;
  a.beginPath(); a.ellipse(cx - 62 * s, cy + 108 * s, 86 * s, 64 * s, 0, Math.PI * .55, Math.PI * 1.95); a.stroke();
  a.beginPath(); a.ellipse(cx + 62 * s, cy + 108 * s, 86 * s, 64 * s, 0, Math.PI * 1.05, Math.PI * .45); a.stroke();
  a.fillStyle = 'rgba(140,80,40,.55)'; for (const sx of [-1, 1]) for (const [dx, dy] of [[52, 100], [80, 122], [44, 136]]) { a.beginPath(); a.arc(cx + sx * dx * s, cy + dy * s, 6 * s, 0, TAU); a.fill(); }
  // whiskers twitch when the nose tickles
  if (wrinkle > 0) { a.strokeStyle = INK; a.lineWidth = 4 * s; for (const sx of [-1, 1]) for (const k of [0, 1, 2]) { const w = Math.sin(wrinkle * 9 + k) * 10 * s; a.beginPath(); a.moveTo(cx + sx * 120 * s, cy + (100 + k * 18) * s); a.lineTo(cx + sx * 215 * s, cy + (88 + k * 26) * s + w); a.stroke(); } }
  mouth(a, cx, cy + 160 * s, 44 * s, p, s);
  if (wrinkle > 0) { a.strokeStyle = INK; a.lineWidth = 6 * s; for (const k of [0, 1]) { a.beginPath(); a.moveTo(cx - 34 * s, cy + (22 - k * 16) * s - wrinkle * 8 * s); a.quadraticCurveTo(cx, cy + (12 - k * 16) * s - wrinkle * 14 * s, cx + 34 * s, cy + (22 - k * 16) * s - wrinkle * 8 * s); a.stroke(); } }
  const ny = cy + 62 * s - wrinkle * 10 * s;
  a.beginPath(); a.moveTo(cx - 44 * s, ny - 22 * s); a.quadraticCurveTo(cx, ny - 34 * s, cx + 44 * s, ny - 22 * s); a.quadraticCurveTo(cx + 40 * s, ny + 8 * s, cx, ny + 26 * s); a.quadraticCurveTo(cx - 40 * s, ny + 8 * s, cx - 44 * s, ny - 22 * s); a.closePath(); sh(a, PAL.nose, LW2 * s);
  a.beginPath(); a.ellipse(cx - 14 * s, ny - 14 * s, 13 * s, 7 * s, -.3, 0, TAU); a.fillStyle = 'rgba(255,255,255,.4)'; a.fill();
  a.beginPath(); a.moveTo(cx, ny + 26 * s); a.lineTo(cx, cy + 150 * s); a.lineWidth = 7 * s; a.strokeStyle = INK; a.stroke();
}
function leoPaw(a, px, py, rx, ry) {
  a.beginPath(); a.ellipse(px, py, rx, ry, 0, 0, TAU); sh(a, PAL.furL, LW);
  a.lineWidth = 5; a.strokeStyle = INK; for (const d of [-.33, 0, .33]) { a.beginPath(); a.moveTo(px + rx * d, py - ry * .1); a.lineTo(px + rx * d, py + ry * .75); a.stroke(); }
}
function leoTail(a, x0, y0, x1, y1, cx, cy) {
  a.lineCap = 'round'; a.beginPath(); a.moveTo(x0, y0); a.quadraticCurveTo(cx, cy, x1, y1); a.lineWidth = 50; a.strokeStyle = INK; a.stroke(); a.lineWidth = 34; a.strokeStyle = PAL.fur; a.stroke();
  const t = () => blob(a, x1, y1, 52, 62, .12, 4, 20, .5); crescent(a, t, PAL.maneS, 12, 10, PAL.mane); t(); sh(a, null, LW);
}
// standing (front view). armR lifts the right front paw (wave); walk/stride lift the front legs; sway tilts the card art
export function drawLeo(x, p = {}) {
  finish(x, LEO.SW, LEO.SH, a => {
    const { armR = 0, walk = 0, stride = 0, sway = 0 } = p;
    a.translate(600, LEO.SG); a.rotate(sway); a.translate(-600, -LEO.SG);
    leoTail(a, 760, 1080, 1010, 770 + Math.sin(p.tailT || 0) * 30, 1030, 1060);
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(600 + sx * 190, 1205, 92, 70, 0, 0, TAU); sh(a, PAL.furS, LW); }
    const body = () => blob(a, 600, 1010, 235, 205, .03, 5);
    crescent(a, body, PAL.furS, 34, 0, PAL.fur); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(600, 1065, 120, 125, 0, 0, TAU); a.fillStyle = PAL.furL; a.fill();
    const s = Math.sin(walk) * stride;
    const leg = (sx, ang, lift) => {
      a.save(); a.translate(600 + sx * 92, 1000); a.rotate(ang);
      const L = () => rr(a, -50, -20, 100, 250 - lift, 46); crescent(a, L, PAL.furS, 18 * sx, 0, PAL.fur); L(); sh(a, null, LW);
      leoPaw(a, 0, 236 - lift, 64, 36); a.restore();
    };
    leg(-1, s * .25, Math.max(0, -Math.sin(walk)) * stride * 24);
    leoHead(a, 600, 560, p);
    leg(1, -armR * 2.4 - s * .25, Math.max(0, Math.sin(walk)) * stride * 24 * (1 - armR));
  });
}
// lying down, front view; headUp 0..1 raises the head; jerk = sneeze; pawR 0..1 lifts the right front paw
export function drawLeoLie(x, p = {}) {
  finish(x, LEO.LW, LEO.LH, a => {
    const hu = p.headUp || 0, cx = 800, cy = 600 - hu * 110 + (p.jerk || 0) * 40, pr = p.pawR || 0;
    leoTail(a, 1240, 900, 1500, 760 + Math.sin(p.tailT || 0) * 25, 1480, 980);
    const body = () => blob(a, 820, 820, 600, 200, .03, 6);
    crescent(a, body, PAL.furS, 30, 0, PAL.fur); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(1260, 880, 170, 120, 0, 0, TAU); sh(a, PAL.fur, LW);
    a.beginPath(); a.ellipse(1260, 880, 90, 60, 0, 0, TAU); a.fillStyle = PAL.furL; a.fill();
    leoHead(a, cx, cy, p, .86);
    for (const sx of [-1, 1]) {
      const lift = sx > 0 ? pr : 0, px = cx + sx * 190 + lift * 120, top = 830 - lift * 260;
      a.save(); a.translate(px, top); a.rotate(-lift * .5 * sx);
      rr(a, -80, 0, 160, 160 + (1 - lift) * 0, 66); sh(a, PAL.fur, LW);
      leoPaw(a, 0, 150, 118, 56); a.restore();
    }
  });
}
// inside the rope net, hanging: curled-up Leo + diamond mesh + top knot. struggle shifts him inside the net
export function drawLeoNet(x, p = {}) {
  finish(x, LEO.NW, LEO.NH, a => {
    const st = p.struggle || 0, cx = 650 + st * 26, R = mulberry(3);
    const bag = () => { a.beginPath(); a.moveTo(650, 120); a.bezierCurveTo(1080, 260, 1210, 900, 1010, 1260); a.quadraticCurveTo(650, 1460, 290, 1260); a.bezierCurveTo(90, 900, 220, 260, 650, 120); a.closePath(); };
    // the body squashed in the net
    const body = () => blob(a, cx, 1110, 300, 230, .03, 5); crescent(a, body, PAL.furS, 30, 0, PAL.fur); body(); sh(a, null, LW);
    for (const sx of [-1, 1]) leoPaw(a, cx + sx * 170, 1250, 90, 46);
    leoTail(a, cx + 230, 1180, cx + 380, 980, cx + 420, 1220);
    leoHead(a, cx, 690, p, .92);
    // mesh (clipped to the bag) + rim
    a.save(); bag(); a.clip(); a.lineCap = 'round';
    for (const [col, w] of [[INK, 16], ['#d8b07a', 9]]) {
      a.strokeStyle = col; a.lineWidth = w;
      for (let k = -14; k <= 14; k++) { a.beginPath(); a.moveTo(650 + k * 90, 100); a.lineTo(650 + k * 90 + 1500, 1600); a.stroke(); a.beginPath(); a.moveTo(650 + k * 90, 100); a.lineTo(650 + k * 90 - 1500, 1600); a.stroke(); }
    }
    a.restore();
    bag(); a.lineWidth = 22; a.strokeStyle = INK; a.stroke(); a.lineWidth = 12; a.strokeStyle = '#d8b07a'; a.stroke();
    a.beginPath(); a.ellipse(650, 110, 60, 46, 0, 0, TAU); sh(a, '#c99a5e', LW);
  }, 14);
}
export const LEO_PTS = {
  standHead: [600, 130], standFace: [600, 560], standR: 410,
  lieNose: hu => [800, 600 - hu * 110 + 62 * .86 - 4], lieHeadTop: hu => [800, 600 - hu * 110 - 380 * .86], lieFace: hu => [800, 600 - hu * 110], lieR: 360,
  liePawR: [990, 980], netTop: [650, 110], netFace: [650, 690],
};

// ============ Milo ============
export const MILO = { W: 760, H: 860, G: 826 };
export function drawMilo(x, p = {}) {
  finish(x, MILO.W, MILO.H, a => {
    const { armL = .2, armR = .2, walk = 0, stride = 0, tilt = 0, earsUp = 0 } = p;
    a.translate(380, MILO.G); a.rotate(tilt); a.translate(-380, -MILO.G);
    a.lineCap = 'round'; a.beginPath(); a.moveTo(470, 740); a.bezierCurveTo(640, 760, 700, 620, 640, 560); a.quadraticCurveTo(600, 520, 620, 480);
    a.lineWidth = 30; a.strokeStyle = INK; a.stroke(); a.lineWidth = 16; a.strokeStyle = PAL.tail; a.stroke();
    const s = Math.sin(walk) * stride;
    for (const [sx, lift] of [[-1, Math.max(0, -s) * 30], [1, Math.max(0, s) * 30]]) { a.beginPath(); a.ellipse(380 + sx * 70, 800 - lift, 62, 28, 0, 0, TAU); sh(a, PAL.pink, LW2 + 1); }
    const body = () => blob(a, 380, 610, 150, 180, .03, 2);
    crescent(a, body, PAL.mouseS, 26, 0, PAL.mouse); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(380, 655, 92, 118, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    const arm = (sx, ang) => { const L = 128 + 46 * clamp((ang - 1.3) / 1.2, 0, 1); a.save(); a.translate(380 + sx * 112, 520); a.rotate(-sx * ang); rr(a, -22, -10, 44, L, 22); sh(a, PAL.mouse, LW2 + 1); a.beginPath(); a.arc(0, L, 30, 0, TAU); sh(a, PAL.pink, LW2 + 1); a.restore(); };
    const UP = 1.3;   // arms raised above this angle are drawn after the head, so a wave is always visible
    if (armL <= UP) arm(-1, armL); if (armR <= UP) arm(1, armR);
    for (const sx of [-1, 1]) { const ex = 380 + sx * (190 - earsUp * 30), ey = 205 - earsUp * 40, r = 128 + earsUp * 8; a.beginPath(); a.arc(ex, ey, r, 0, TAU); sh(a, PAL.mouse, LW); a.beginPath(); a.arc(ex + sx * 4, ey + 6, r * .66, 0, TAU); sh(a, PAL.pink, 0); }
    const head = () => blob(a, 380, 340, 196, 172, .02, 8);
    crescent(a, head, PAL.mouseS, 26, 22, PAL.mouse); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(380, 412, 112, 76, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(380 + sx * 120, 392, 34, 20, 0, 0, TAU); a.fill(); }
    brows(a, 380, 322, .6, p.brow, 113, 105, 40);
    eye(a, 312, 322, 30, 44, { ...p, cx: 380 }); eye(a, 448, 322, 30, 44, { ...p, cx: 380 });
    a.strokeStyle = INK; a.lineWidth = 4; a.lineCap = 'round';
    for (const sx of [-1, 1]) for (const dy of [-10, 10]) { a.beginPath(); a.moveTo(380 + sx * 60, 396 + dy); a.lineTo(380 + sx * 160, 386 + dy * 2.4); a.stroke(); }
    mouth(a, 380, 412, 30, p, .8, !!p.teeth);
    a.beginPath(); a.ellipse(380, 380, 24, 17, 0, 0, TAU); sh(a, '#ff7f8f', LW2);
    a.beginPath(); a.ellipse(372, 375, 8, 5, 0, 0, TAU); a.fillStyle = 'rgba(255,255,255,.6)'; a.fill();
    if (armL > UP) arm(-1, armL); if (armR > UP) arm(1, armR);
  });
}
export const MILO_PTS = { head: [380, 40], face: [380, 340], r: 330 };

// ============ background friends (no lines) ============
export const MONKEY = { W: 620, H: 700, G: 660 };
export function drawMonkey(x, p = {}) {
  finish(x, MONKEY.W, MONKEY.H, a => {
    const B = '#9b5e34', BS = '#7a4423', F = '#f6d6a8', { wave = 0 } = p;
    a.lineCap = 'round'; a.beginPath(); a.moveTo(380, 590); a.bezierCurveTo(560, 630, 580, 410, 480, 410); a.quadraticCurveTo(430, 410, 450, 460); a.lineWidth = 30; a.strokeStyle = INK; a.stroke(); a.lineWidth = 16; a.strokeStyle = B; a.stroke();
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(310 + sx * 70, 640, 52, 26, 0, 0, TAU); sh(a, B, LW2 + 1); }
    // body overlaps the head (no gap = no white seam at the neck)
    const body = () => blob(a, 310, 505, 125, 130, .03, 3); crescent(a, body, BS, 20, 0, B); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(310, 535, 68, 80, 0, 0, TAU); a.fillStyle = F; a.fill();
    const arm = (sx, ang) => { a.save(); a.translate(310 + sx * 102, 455); a.rotate(-sx * ang); rr(a, -20, -10, 40, 150, 20); sh(a, B, LW2 + 1); a.beginPath(); a.arc(0, 150, 26, 0, TAU); sh(a, F, LW2); a.restore(); };
    const aL = p.cheer ? 2.6 + Math.sin(wave + 1) * .3 : .4, aR = wave ? 2.5 + Math.sin(wave) * .35 : .4;
    if (aL <= 1.3) arm(-1, aL); if (aR <= 1.3) arm(1, aR);
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(310 + sx * 128, 290, 50, 0, TAU); sh(a, B, LW); a.beginPath(); a.arc(310 + sx * 128, 292, 28, 0, TAU); a.fillStyle = F; a.fill(); }
    const head = () => blob(a, 310, 290, 132, 122, .03, 5); crescent(a, head, BS, 20, 18, B); head(); sh(a, null, LW);
    a.beginPath(); a.ellipse(278, 290, 62, 70, 0, 0, TAU); a.ellipse(342, 290, 62, 70, 0, 0, TAU); a.ellipse(310, 340, 86, 52, 0, 0, TAU); a.fillStyle = F; a.fill();
    const ep = { eyes: p.eyes || 'open', blink: p.blink || 0, cx: 310 };
    eye(a, 278, 278, 20, 30, ep, .7); eye(a, 342, 278, 20, 30, ep, .7);
    mouth(a, 310, 340, 34, { mouth: p.mouth || 'smile' }, .7);
    if (aL > 1.3) arm(-1, aL); if (aR > 1.3) arm(1, aR);
  }, 14);
}
export const DEER = { W: 900, H: 1000, G: 960 };
export function drawDeer(x, p = {}) {   // side view facing left; bow 0..1 = a gentle nod (head stays high above the ground)
  finish(x, DEER.W, DEER.H, a => {
    const B = '#d8955a', BS = '#b7733e', L = '#fff1d8', bow = p.bow || 0;
    for (const lx of [330, 600]) for (const d of [-22, 22]) { rr(a, lx + d - 18, 640, 36, 300, 18); sh(a, d < 0 ? BS : B, LW2 + 1); a.beginPath(); a.ellipse(lx + d, 945, 26, 14, 0, 0, TAU); sh(a, '#5a3a22', 4); }
    a.beginPath(); a.ellipse(700, 560, 40, 34, -.6, 0, TAU); sh(a, L, LW2);
    // neck + head turn together around the shoulder, at most ~25°
    a.save(); a.translate(330, 600); a.rotate(-bow * .45);
    rr(a, -64, -330, 112, 360, 52); sh(a, B, LW);
    a.translate(-14, -330);
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(sx * 70 + 30, -70, 70, 34, sx * .5, 0, TAU); sh(a, B, LW2 + 1); a.beginPath(); a.ellipse(sx * 70 + 30, -70, 40, 16, sx * .5, 0, TAU); a.fillStyle = '#ffc9b5'; a.fill(); }
    const head = () => { a.beginPath(); a.ellipse(0, 0, 105, 90, 0, 0, TAU); a.ellipse(-100, 40, 70, 52, -.2, 0, TAU); };
    crescent(a, head, BS, 0, 16, B); head(); sh(a, null, LW);
    a.beginPath(); a.ellipse(-158, 38, 22, 16, 0, 0, TAU); sh(a, INK, 0);
    eye(a, -30, -12, 22, 30, { eyes: bow > .5 ? 'happy' : 'open', blink: p.blink || 0 }, .7);
    a.beginPath(); a.ellipse(-20, 46, 26, 14, 0, 0, TAU); a.fillStyle = PAL.blush; a.fill();
    a.beginPath(); a.moveTo(-150, 70); a.quadraticCurveTo(-120, 86, -96, 70); a.lineWidth = 6; a.strokeStyle = INK; a.stroke();
    a.restore();
    // body drawn last so the neck root sits inside it
    const body = () => blob(a, 470, 610, 250, 120, .03, 9); crescent(a, body, BS, 0, 22, B); body(); sh(a, null, LW);
    a.fillStyle = L; for (const [sx, sy] of [[420, 570], [480, 585], [540, 565], [600, 590], [450, 620], [560, 625]]) { a.beginPath(); a.ellipse(sx, sy, 15, 11, 0, 0, TAU); a.fill(); }
  }, 14);
}
export const BIRD = { W: 360, H: 300 };
export function drawBird(x, p = {}) {
  finish(x, BIRD.W, BIRD.H, a => {
    const col = p.col || '#4fb6ff', s2 = p.shade || '#2f86c6', up = p.up || 0;
    a.beginPath(); a.moveTo(250, 170); a.lineTo(330, 140); a.lineTo(320, 200); a.closePath(); sh(a, s2, LW2 + 1);
    const body = () => blob(a, 180, 170, 110, 85, .03, 2); crescent(a, body, s2, 0, 18, col); body(); sh(a, null, LW);
    a.beginPath(); a.moveTo(75, 160); a.lineTo(30, 175); a.lineTo(78, 188); a.closePath(); sh(a, '#ffb52e', LW2);
    eye(a, 120, 140, 14, 20, { eyes: p.eyes || 'open' }, .6);
    a.save(); a.translate(190, 160); a.rotate(-.4 - up * 1.3); a.beginPath(); a.ellipse(40, 0, 70, 34, 0, 0, TAU); sh(a, s2, LW2 + 1); a.restore();
  }, 12);
}
export const BUTTERFLY = { W: 420, H: 340 };
export function drawButterfly(x, p = {}) {
  finish(x, BUTTERFLY.W, BUTTERFLY.H, a => {
    const f = p.flap ?? 1;   // 1 = wings open, 0.2 = nearly closed (seen edge-on)
    a.translate(210, 170); a.scale(Math.max(.18, f), 1);
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(sx * 85, -45, 95, 80, sx * -.4, 0, TAU); sh(a, '#4aa8ff', LW); a.beginPath(); a.ellipse(sx * 70, 60, 60, 50, sx * .5, 0, TAU); sh(a, '#7cc8ff', LW);
      a.beginPath(); a.arc(sx * 95, -55, 22, 0, TAU); a.fillStyle = '#fff4c2'; a.fill();
    }
    rr(a, -14, -90, 28, 180, 14); sh(a, '#3a2a24', 0);
    a.lineWidth = 5; a.strokeStyle = INK; a.lineCap = 'round'; for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(0, -85); a.quadraticCurveTo(sx * 30, -140, sx * 50, -150); a.stroke(); }
  }, 12);
}
export const BEETLE = { W: 420, H: 320 };
export function drawBeetle(x, p = {}) {
  finish(x, BEETLE.W, BEETLE.H, a => {
    const legs = p.legs || 0;
    a.strokeStyle = INK; a.lineWidth = 9; a.lineCap = 'round';
    for (const sx of [-1, 1]) for (const k of [0, 1, 2]) { const w = Math.sin(legs + k * 2) * 18; a.beginPath(); a.moveTo(210 + sx * 70, 180 + k * 30); a.lineTo(210 + sx * 140, 210 + k * 34 + w); a.stroke(); }
    const sh1 = () => blob(a, 210, 175, 135, 105, .02, 4); crescent(a, sh1, '#1f7f4a', 20, 16, '#2fae66'); sh1(); sh(a, null, LW);
    a.beginPath(); a.moveTo(210, 80); a.lineTo(210, 275); a.lineWidth = 5; a.stroke();
    a.beginPath(); a.ellipse(210, 70, 62, 44, 0, 0, TAU); sh(a, '#245c3a', LW);
    eye(a, 186, 64, 11, 15, { eyes: p.eyes || 'open' }, .5); eye(a, 234, 64, 11, 15, { eyes: p.eyes || 'open' }, .5);
    for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(210 + sx * 20, 34); a.quadraticCurveTo(210 + sx * 40, -10, 210 + sx * 70, 4); a.lineWidth = 6; a.stroke(); }
  }, 12);
}

// ============ props (static cut-outs, metres) ============
export function giantTree(hm) {
  return cut(hm * 1.25, hm, (x, W, H) => {
    const tw = W * .2, cx = W / 2;
    const trunk = () => { x.beginPath(); x.moveTo(cx - tw * .5, H * .4); x.bezierCurveTo(cx - tw * .45, H * .7, cx - tw * .6, H * .9, cx - tw * 1.3, H); x.lineTo(cx + tw * 1.3, H); x.bezierCurveTo(cx + tw * .6, H * .9, cx + tw * .45, H * .7, cx + tw * .5, H * .4); x.closePath(); };
    crescent(x, trunk, '#7a4a26', 40, 0, '#a8693a'); trunk(); sh(x, null, LW);
    x.strokeStyle = '#7a4a26'; x.lineWidth = 7; x.lineCap = 'round';
    for (const [u, v, l] of [[-.2, .55, .12], [.15, .62, .14], [-.05, .75, .1], [.22, .8, .08]]) { x.beginPath(); x.moveTo(cx + tw * u, H * v); x.quadraticCurveTo(cx + tw * u + 14, H * (v + l / 2), cx + tw * u, H * (v + l)); x.stroke(); }
    x.beginPath(); x.ellipse(cx, H * .7, tw * .16, H * .05, 0, 0, TAU); sh(x, '#5a3418', LW2);
    const can = (u, v, r, col, shd, seed) => { const p = () => lobes(x, W * u, H * v, r, 9, .12, seed, .8); crescent(x, p, shd, 30, 26, col); p(); sh(x, null, LW); };
    can(.24, .3, W * .21, '#4fae4c', '#3a8a3a', 1); can(.76, .3, W * .21, '#4fae4c', '#3a8a3a', 2); can(.5, .2, W * .3, '#5cc04e', '#43993e', 3);
    can(.35, .12, W * .17, '#6fcc55', '#4ea93e', 4); can(.66, .13, W * .16, '#6fcc55', '#4ea93e', 5);
    const R = mulberry(77); for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(W * (.15 + R() * .7), H * (.08 + R() * .3), 14, 0, TAU); sh(x, ['#ff6b6b', '#ffd23f', '#ff9ec1'][i % 3], 4); }
  }, { border: 16 });
}
// Deep-jungle tree: trunk on the left, one long branch reaching right (the net hangs from it)
export function branchTree(hm) {
  return cut(hm * 1.5, hm, (x, W, H) => {
    const tx = W * .16, tw = W * .13;
    const trunk = () => { x.beginPath(); x.moveTo(tx - tw * .5, H * .12); x.bezierCurveTo(tx - tw * .45, H * .6, tx - tw * .7, H * .92, tx - tw * 1.1, H); x.lineTo(tx + tw * 1.1, H); x.bezierCurveTo(tx + tw * .7, H * .92, tx + tw * .45, H * .6, tx + tw * .5, H * .12); x.closePath(); };
    crescent(x, trunk, '#5f3a1e', 34, 0, '#8a5530'); trunk(); sh(x, null, LW);
    const br = () => { x.beginPath(); x.moveTo(tx, H * .2); x.bezierCurveTo(W * .45, H * .16, W * .75, H * .2, W * .97, H * .23); x.lineTo(W * .97, H * .27); x.bezierCurveTo(W * .75, H * .25, W * .45, H * .23, tx, H * .3); x.closePath(); };
    crescent(x, br, '#5f3a1e', 0, 14, '#8a5530'); br(); sh(x, null, LW);
    const can = (u, v, r, col, shd, seed) => { const p = () => lobes(x, W * u, H * v, r, 9, .12, seed, .75); crescent(x, p, shd, 30, 26, col); p(); sh(x, null, LW); };
    can(.12, .1, W * .14, '#2f8f55', '#236b40', 11); can(.26, .06, W * .11, '#3fa462', '#2f7f4a', 12); can(.9, .16, W * .09, '#3fa462', '#2f7f4a', 13);
    x.strokeStyle = '#2f7f4a'; x.lineWidth = 10; x.lineCap = 'round';
    for (const u of [.4, .62, .8]) { x.beginPath(); x.moveTo(W * u, H * .24); x.quadraticCurveTo(W * u + 24, H * .34, W * u, H * .44); x.stroke(); x.beginPath(); x.ellipse(W * u, H * .44, 22, 13, .4, 0, TAU); sh(x, '#5cc04e', 4); }
  }, { border: 16 });
}
export function rootHome(hm) {   // old tree roots with a round doorway (the leaf door is a separate hinged piece)
  return cut(hm * 1.3, hm, (x, W, H) => {
    const tr = () => { x.beginPath(); x.moveTo(W * .3, 0); x.lineTo(W * .7, 0); x.bezierCurveTo(W * .72, H * .5, W * .82, H * .8, W, H); x.lineTo(0, H); x.bezierCurveTo(W * .18, H * .8, W * .28, H * .5, W * .3, 0); x.closePath(); };
    crescent(x, tr, '#6d4424', 36, 0, '#9a6236'); tr(); sh(x, null, LW);
    x.strokeStyle = '#6d4424'; x.lineWidth = 7; x.lineCap = 'round'; for (const u of [.38, .5, .62]) { x.beginPath(); x.moveTo(W * u, H * .05); x.quadraticCurveTo(W * u + 10, H * .3, W * u - 6, H * .5); x.stroke(); }
    x.beginPath(); x.moveTo(W * .38, H); x.lineTo(W * .38, H * .72); x.arc(W * .5, H * .72, W * .12, Math.PI, 0); x.lineTo(W * .62, H); x.closePath(); sh(x, '#3b2418', LW2);
    for (const [u, f] of [[.12, -1], [.88, 1]]) { x.beginPath(); x.moveTo(W * (u - .08 * f), H * .7); x.quadraticCurveTo(W * (u + .02 * f), H * .85, W * (u + .1 * f), H); x.lineTo(W * (u - .06 * f), H); x.closePath(); sh(x, '#8a5530', LW2); }
  });
}
export function leafDoor(hm) { return cut(hm * .75, hm, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, W / 2); x.arc(W / 2, W / 2, W / 2, Math.PI, 0); x.lineTo(W, H); x.closePath(); }; crescent(x, p, '#3f9934', 16, 0, '#62c24c'); p(); sh(x, null, LW2 + 1); x.strokeStyle = '#2e7a27'; x.lineWidth = 5; x.beginPath(); x.moveTo(W / 2, 10); x.lineTo(W / 2, H); for (let k = 1; k < 5; k++) { x.moveTo(W / 2, H * k / 5); x.lineTo(W * .15, H * k / 5 - 20); x.moveTo(W / 2, H * k / 5); x.lineTo(W * .85, H * k / 5 - 20); } x.stroke(); x.beginPath(); x.arc(W * .82, H * .62, 9, 0, TAU); sh(x, '#ffd23f', 3); }, { border: 8, ay: 1 }); }
export function basket(wm) { return cut(wm, wm * .7, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(W * .05, H * .3); x.lineTo(W * .95, H * .3); x.quadraticCurveTo(W * .9, H, W * .5, H); x.quadraticCurveTo(W * .1, H, W * .05, H * .3); x.closePath(); }; crescent(x, p, '#3f9934', 0, 16, '#62c24c'); p(); sh(x, null, LW); x.strokeStyle = '#2e7a27'; x.lineWidth = 5; for (let k = 1; k < 4; k++) { x.beginPath(); x.moveTo(W * (.1 + k * .2), H * .32); x.quadraticCurveTo(W * (.1 + k * .2), H * .8, W * .5, H * .96); x.stroke(); } }, { border: 6, pad: 16 }); }
export function berry(rm, col) { return cut(rm * 2, rm * 2.3, (x, W, H) => { x.beginPath(); x.arc(W / 2, H * .58, W * .42, 0, TAU); sh(x, col, LW2 + 1); x.beginPath(); x.ellipse(W * .38, H * .46, W * .1, W * .07, -.5, 0, TAU); x.fillStyle = 'rgba(255,255,255,.6)'; x.fill(); x.beginPath(); x.moveTo(W / 2, H * .18); x.lineTo(W * .62, H * .02); x.lineWidth = 6; x.strokeStyle = '#3f9934'; x.stroke(); }, { border: 4, pad: 12 }); }
export function leafPile(wm) { return cut(wm, wm * .38, (x, W, H) => { const R = mulberry(5); for (let i = 0; i < 26; i++) { const px = W * (.08 + R() * .84), py = H * (.35 + R() * .6), a = R() * TAU; x.beginPath(); x.ellipse(px, py, 46, 22, a, 0, TAU); sh(x, ['#e8a33a', '#c9612e', '#f2c14e', '#7fbf4f', '#9a6a3a'][i % 5], 4); } x.lineCap = 'round'; const rope = () => { x.beginPath(); x.moveTo(W * .5, H * .75); x.bezierCurveTo(W * .7, H * .35, W * .85, H * 1.0, W * .97, H * .55); }; rope(); x.lineWidth = 30; x.strokeStyle = INK; x.stroke(); rope(); x.lineWidth = 18; x.strokeStyle = '#f0c784'; x.stroke(); x.beginPath(); x.arc(W * .97, H * .5, 16, 0, TAU); sh(x, '#f0c784', 8); }, { border: 10 }); }
export function netFlat(wm) { return cut(wm, wm * .5, (x, W, H) => { x.save(); x.beginPath(); x.ellipse(W / 2, H / 2, W * .48, H * .44, 0, 0, TAU); x.clip(); for (const [c, w] of [[INK, 14], ['#d8b07a', 8]]) { x.strokeStyle = c; x.lineWidth = w; for (let k = -12; k <= 12; k++) { x.beginPath(); x.moveTo(W / 2 + k * 70, 0); x.lineTo(W / 2 + k * 70 + H, H); x.stroke(); x.beginPath(); x.moveTo(W / 2 + k * 70, 0); x.lineTo(W / 2 + k * 70 - H, H); x.stroke(); } } x.restore(); x.beginPath(); x.ellipse(W / 2, H / 2, W * .48, H * .44, 0, 0, TAU); x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = 9; x.strokeStyle = '#d8b07a'; x.stroke(); }, { border: 8 }); }
export function palm(hm, seed) {
  return cut(hm * .75, hm, (x, W, H) => {
    const R = mulberry(seed); x.lineCap = 'round';
    const tr = () => { x.beginPath(); x.moveTo(W * .46, H); x.quadraticCurveTo(W * .44, H * .55, W * .54, H * .2); x.lineTo(W * .6, H * .2); x.quadraticCurveTo(W * .52, H * .55, W * .58, H); x.closePath(); };
    crescent(x, tr, '#a36a3a', 18, 0, '#c98b52'); tr(); sh(x, null, LW);
    x.strokeStyle = '#a36a3a'; x.lineWidth = 6; for (let k = 1; k < 8; k++) { const v = .2 + k * .1; x.beginPath(); x.moveTo(W * (.47 + .06 * (1 - v)), H * v); x.lineTo(W * (.57 + .03 * (1 - v)), H * v - 8); x.stroke(); }
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (1.05 + i * .18) + (R() - .5) * .1, L = W * (.42 + R() * .08), ox = W * .57, oy = H * .2, ex = ox + Math.cos(a) * L, ey = oy + Math.sin(a) * L * .7 + L * .35;
      const fr = () => { x.beginPath(); x.moveTo(ox, oy); x.quadraticCurveTo(ox + Math.cos(a) * L * .5, oy + Math.sin(a) * L * .6 - 40, ex, ey); x.quadraticCurveTo(ox + Math.cos(a) * L * .5, oy + Math.sin(a) * L * .4 + 10, ox, oy + 12); x.closePath(); };
      crescent(x, fr, '#3a8a3a', 0, 14, i % 2 ? '#56b84c' : '#4aa845'); fr(); sh(x, null, LW2 + 2);
    }
  });
}
export function sunflower(hm) { return cut(hm * .5, hm, (x, W, H) => { x.beginPath(); x.moveTo(W / 2, W * .5); x.lineTo(W / 2, H); x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = 9; x.strokeStyle = '#4ea83d'; x.stroke(); for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(W / 2 + sx * 40, H * .7, 44, 18, sx * -.5, 0, TAU); sh(x, '#5cbf48', 4); } for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; x.beginPath(); x.ellipse(W / 2 + Math.cos(a) * W * .26, W * .5 + Math.sin(a) * W * .26, W * .15, W * .07, a, 0, TAU); sh(x, '#ffd23f', 4); } x.beginPath(); x.arc(W / 2, W * .5, W * .17, 0, TAU); sh(x, '#8a5530', 5); }, { border: 10 }); }
export function stream(wm, hm) { return cut(wm, hm, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .4); for (let i = 0; i <= 10; i++) x.lineTo(W * i / 10, H * (.35 + (i % 2) * .12)); x.lineTo(W, H); x.closePath(); }; crescent(x, p, '#2aa3a8', 0, -20, '#4cc9c9'); p(); sh(x, null, LW); x.strokeStyle = 'rgba(255,255,255,.8)'; x.lineWidth = 8; x.lineCap = 'round'; for (let i = 0; i < 8; i++) { const px = W * (.06 + i * .12); x.beginPath(); x.moveTo(px, H * .62); x.quadraticCurveTo(px + 30, H * .52, px + 60, H * .62); x.stroke(); } }, { ay: 1 }); }
export function zLetter(sm) { return cut(sm, sm * 1.1, (x, W, H) => { x.font = `${H * 1.15}px "Lilita One"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 22; x.strokeStyle = INK; x.strokeText('Z', W / 2, H * .55); x.fillStyle = '#7fd0ff'; x.fillText('Z', W / 2, H * .55); }, { border: 12, ay: .5 }); }
export function rock(wm, seed) { return cut(wm, wm * .55, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, H); x.bezierCurveTo(W * .02, H * .3, W * .3, 0, W * .55, H * .05); x.bezierCurveTo(W * .85, H * .1, W, H * .5, W, H); x.closePath(); }; crescent(x, p, '#8e98a8', 30, 20, '#b8c2cf'); p(); sh(x, null, LW); }); }
// the cover medallion: Leo's face with Milo on his mane
export function coverIcon(x, cx, cy, r) {
  const c = cv(LEO.SW * RES, LEO.SH * RES); drawLeo(c.getContext('2d'), { eyes: 'happy', mouth: 'smile' });
  const s = r * 2.15 / LEO.SW; x.drawImage(c, cx - LEO.SW * s / 2, cy - 160 * s - r * .5, LEO.SW * s, LEO.SH * s);
  const m = cv(MILO.W * RES, MILO.H * RES); drawMilo(m.getContext('2d'), { eyes: 'happy', mouth: 'open', armL: 2.6, armR: 2.6 });
  const ms = r * .42 / MILO.W; x.drawImage(m, cx - MILO.W * ms / 2, cy - r * .5 - 160 * s + 140 * s - MILO.H * ms * .9, MILO.W * ms, MILO.H * ms);
}
