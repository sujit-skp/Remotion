// The Elephant Who Wouldn't Budge — paper-cut characters and props (Canvas2D, paper-popup grammar: dark-brown ink, one hard
// crescent of shade, white cut border via finishCut). Drawn in code so every character can act (walk, sit, trunk, ears, blink,
// talk). Looks follow the user's thumbnails (grey Nella with pink ears and a tuft, cream goat with golden horns) and the
// character refs (teal duck, red-brown ants, the lookout's scarf, the crowned birthday girl, the beaver carpenter).
// Characters are drawn in base pixels; canvases are RES times bigger.
import { mulberry, TAU, clamp, lerp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';
export { drawTortoise, TORT, TORT_PTS, note } from '../elephant/art.js';   // Tortoise from Story 11 comes to the party

export const PAL = {
  nella: '#b4b4c6', nellaS: '#8f8fa6', nellaL: '#d8d8e6', ear: '#ff9fb2', earHot: '#ff5f7a', bow: '#ff6f6f', bowS: '#d94c52',
  goat: '#f6e7c9', goatS: '#dcc39a', goatL: '#fff6e4', horn: '#f2b640', hornS: '#c98d1e', hoof: '#7a5236', muzzle: '#ffe2d2',
  duck: '#4fb59c', duckS: '#37917b', duckL: '#7fd3bd', hat: '#ffd23f', hatS: '#e0a91c', bill: '#ff9a2e', billS: '#e07a12',
  ant: '#c9573c', antS: '#a2412a', antL: '#e8846a', pea: '#7ed957', peaS: '#56b23a',
  beaver: '#a8693e', beaverS: '#86502c', beaverL: '#d39a6a', apron: '#fffaf0',
  dress: '#ff7eb6', dressS: '#e0569a', crown: '#ffd23f', crownS: '#e0a91c',
  frost: '#ff9ec7', frostS: '#e57aa8', sponge: '#ffd98a', spongeS: '#e8b45c', berry: '#ff4a4a', berryS: '#c92f2f',
  wood: '#d9a066', woodS: '#b07a44', woodD: '#8a5a2e', rope: '#e8c98e', ropeS: '#b8955a',
  blush: 'rgba(255,110,130,.42)', mouthIn: '#8a2a2a', tongue: '#ef6f6f',
};
function finish(x, bw, bh, fn, border = 16) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.drawImage(finishCut(W, border * RES, { grainA: .6 }), 0, 0);
}

// ---------- shared face bits (same grammar as Story 11) ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') { x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15); x.lineWidth = 11 * s; x.stroke(); return; }
  if (eyes === 'closed' || blink > .85) { x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey); x.lineWidth = 10 * s; x.stroke(); return; }
  if (eyes === 'squeeze') { x.beginPath(); x.moveTo(ex - rx, ey - ry * .45); x.lineTo(ex + rx * .7, ey); x.lineTo(ex - rx, ey + ry * .45); x.lineWidth = 10 * s; x.stroke(); return; }
  const big = eyes === 'wide' ? 1.2 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
  const cx = ex + look[0] * rx * .35, cy = ey + look[1] * ry * .25;
  x.beginPath(); x.ellipse(cx, cy, rxx, ryy, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ryy > ry * .35) {
    x.beginPath(); x.ellipse(cx - rxx * .3, cy - ryy * .42, rxx * .36, ryy * .3, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(cx + rxx * .28, cy + ryy * .45, rxx * .17, ryy * .13, 0, 0, TAU); x.fill();
  }
}
function lashes(x, ex, ey, rx, ry, s = 1) {
  x.strokeStyle = INK; x.lineWidth = 6 * s; x.lineCap = 'round';
  for (const [a, l] of [[-2.2, 1], [-1.75, 1.15], [-1.3, 1]]) { x.beginPath(); x.moveTo(ex + Math.cos(a) * rx, ey + Math.sin(a) * ry); x.lineTo(ex + Math.cos(a) * (rx + 20 * l * s), ey + Math.sin(a) * (ry + 22 * l * s)); x.stroke(); }
}
function mouth(x, mx, my, w, p, s = 1) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried' || m === 'pout')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.35, rx * .7, ry * .55, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') { x.beginPath(); x.moveTo(mx - w, my - w * .1); x.quadraticCurveTo(mx, my + w * .7, mx + w, my - w * .1); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'flat') { x.beginPath(); x.moveTo(mx - w * .7, my + w * .1); x.lineTo(mx + w * .7, my + w * .1); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'pout') { x.beginPath(); x.moveTo(mx - w * .6, my + w * .35); x.quadraticCurveTo(mx, my - w * .15, mx + w * .6, my + w * .35); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'worried') { x.beginPath(); x.moveTo(mx - w * .8, my + w * .3); x.bezierCurveTo(mx - w * .4, my - w * .2, mx, my + w * .4, mx + w * .3, my + w * .05); x.quadraticCurveTo(mx + w * .6, my - w * .15, mx + w * .8, my + w * .25); x.lineWidth = 7 * s; x.stroke(); }
  else if (m === 'o') { x.beginPath(); x.ellipse(mx, my + w * .3, w * .32, w * .42, 0, 0, TAU); sh(x, PAL.mouthIn, 6 * s); }
  else { const amt = m === 'open' ? Math.max(.45, talk) : 1; opening(w * (m === 'grin' ? 1.05 : .85), w * (.35 + .55 * amt)); }
}
function brows(a, cx, cy, kind, dx, dy, len, s = 1) {
  if (!kind || kind === 'none') return;
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 11 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx, by = cy - dy - (kind === 'up' ? 18 * s : 0), inner = kind === 'angry' ? 14 * s : (kind === 'sad' || kind === 'worried') ? -14 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len, by + inner); a.quadraticCurveTo(bx, by - 14 * s + inner * .3, bx + sx * len, by - inner * .3); a.stroke();
  }
}
function tube(a, P0, P1, P2, P3, r0, r1, col, wr = 5) {
  const pts = [];
  for (let i = 0; i <= 48; i++) { const u = i / 48, v = 1 - u; pts.push([v * v * v * P0[0] + 3 * v * v * u * P1[0] + 3 * v * u * u * P2[0] + u * u * u * P3[0], v * v * v * P0[1] + 3 * v * v * u * P1[1] + 3 * v * u * u * P2[1] + u * u * u * P3[1], lerp(r0, r1, u)]); }
  for (const [px, py, r] of pts) { a.beginPath(); a.arc(px, py, r + LW * .55, 0, TAU); a.fillStyle = INK; a.fill(); }
  for (const [px, py, r] of pts) { a.beginPath(); a.arc(px, py, r, 0, TAU); a.fillStyle = col; a.fill(); }
  a.strokeStyle = 'rgba(58,42,36,.45)'; a.lineWidth = 4; a.lineCap = 'round';
  for (let k = 1; k <= wr; k++) { const i = Math.round(48 * (.25 + k * .12)); if (i >= 47) break; const [px, py, r] = pts[i], [qx, qy] = pts[i + 1], d = Math.atan2(qy - py, qx - px) + Math.PI / 2; a.beginPath(); a.moveTo(px + Math.cos(d) * r * .7, py + Math.sin(d) * r * .7); a.quadraticCurveTo(px + Math.cos(d - .6) * r * .2, py + Math.sin(d - .6) * r * .2, px - Math.cos(d) * r * .55, py - Math.sin(d) * r * .55); a.stroke(); }
  return pts;
}
// a limb as a thick inked stroke (arms of the goat / beaver)
function limb(a, pts, w, col) {
  a.lineCap = 'round'; a.lineJoin = 'round';
  const path = () => { a.beginPath(); a.moveTo(...pts[0]); if (pts.length === 3) a.quadraticCurveTo(...pts[1], ...pts[2]); else a.lineTo(...pts[1]); };
  path(); a.lineWidth = w + LW * 1.1; a.strokeStyle = INK; a.stroke(); path(); a.lineWidth = w; a.strokeStyle = col; a.stroke();
}

// ============ Nella (side view facing right, head three-quarters to us) ============
export const TRUNK = {
  down: [[50, 120], [90, 250], [150, 220]],
  up: [[120, -10], [210, -110], [240, -240]],
  hold: [[110, 70], [220, 80], [280, 10]],
  hook: [[100, 60], [200, 120], [280, 160]],     // reaching forward and down (the umbrella hangs from the tip)
  lower: [[60, 140], [130, 300], [220, 380]],     // all the way down beside the bridge
  sniff: [[110, 20], [180, -10], [230, -40]],
  curl: [[60, 90], [140, 120], [110, 40]],
  toot: [[150, -40], [250, -150], [300, -280]],   // playing the birthday tune
  rail: [[40, 140], [60, 260], [120, 300]],
};
const lerpT = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
export const trunkMix = (a, b, k) => lerpT(TRUNK[a], TRUNK[b], clamp(k));
const NE = { W: 1150, H: 980, G: 940, body: [440, 660, 245, 180], head: [720, 430, 220], legs: [305, 385, 560, 640], legW: 118, legTop: 720,
  earN: [535, 440, 175, 215], earF: [890, 400, 95, 150], eyes: [[650, 400], [800, 392]], er: [30, 43], root: [745, 545], tr: [54, 26], mouth: [668, 530], tail: [200, 620], PR: 420, PT: 360, PL: 60 };
export const NELLA = { W: NE.W + NE.PR + NE.PL, H: NE.H + NE.PT, G: NE.G + NE.PT, BW: NE.W, BH: NE.H, AX: (NE.W / 2 + NE.PL) / (NE.W + NE.PR + NE.PL), PT: NE.PT, PL: NE.PL };
export function drawNella(x, p = {}) {
  finish(x, NELLA.W, NELLA.H, a => {
    a.translate(NE.PL, NE.PT);
    const E = NE, { walk = 0, stride = 0, ears = 0, sit = 0, heel = 0, earDown = 0, burn = 0 } = p, [bx, by0, brx, bry] = E.body, [hx, hy0, hr] = E.head, G = E.G;
    const drop = sit * 92, by = by0 + drop, hy = hy0 + drop * .75, lean = -sit * .06;
    a.lineCap = 'round'; a.lineJoin = 'round';
    // tail
    const [tx, ty0] = E.tail, ty = ty0 + drop, sw = Math.sin(p.tailT || 0) * 30;
    a.beginPath(); a.moveTo(tx + 40, ty - 20); a.quadraticCurveTo(tx - 30, ty + 30 - sit * 40, tx - 20 + sw * .4 - sit * 30, ty + 120 - sit * 70); a.lineWidth = 22; a.strokeStyle = INK; a.stroke(); a.lineWidth = 11; a.strokeStyle = E.sh || PAL.nellaS; a.stroke();
    a.beginPath(); a.ellipse(tx - 20 + sw * .4 - sit * 30, ty + 140 - sit * 70, 18, 30, sw * .006, 0, TAU); sh(a, '#6d6a7a', LW2);
    // legs: far pair first (darker). Sitting folds the back legs forward under the body.
    const leg = (lx, far, ph, back) => {
      const swing = Math.sin(walk + ph) * stride, lift = Math.max(0, -Math.cos(walk + ph)) * stride * 28, top = E.legTop + drop * (back ? 1 : .55);
      const L0 = G - top - lift * Math.cos(swing * .28), w = E.legW;
      if (back && sit > .5) {   // folded haunch: the foot pad points forward; heel lifts on cue
        a.save(); a.translate(lx + 40, G - 60); a.rotate(-Math.PI / 2 + .25 - (far ? 0 : heel * .32));
        rr(a, -w * .5, -30, w, 150, 50); sh(a, far ? PAL.nellaS : PAL.nella, LW);
        a.beginPath(); a.ellipse(0, 112, w * .5, 18, 0, 0, TAU); sh(a, far ? PAL.nellaS : PAL.nellaL, LW2);
        if (!far) for (let k = -1; k <= 1; k++) { a.beginPath(); a.ellipse(k * w * .25, 104, w * .09, 11, 0, Math.PI, TAU); a.closePath(); sh(a, '#fff4dc', 3.5); }
        a.restore(); return;
      }
      a.save(); a.translate(lx, top); a.rotate(swing * .28);
      const L = L0;
      a.beginPath(); a.moveTo(-w * .44, -40); a.lineTo(w * .44, -40); a.quadraticCurveTo(w * .5, L * .6, w * .55, L - 6); a.quadraticCurveTo(0, L + 10, -w * .55, L - 6); a.quadraticCurveTo(-w * .5, L * .6, -w * .44, -40); a.closePath(); sh(a, far ? PAL.nellaS : PAL.nella, LW);
      a.beginPath(); a.ellipse(0, L - 8, w * .55, 16, 0, 0, TAU); sh(a, far ? PAL.nellaS : PAL.nellaL, LW2);
      if (!far) for (let k = -1; k <= 1; k++) { a.beginPath(); a.ellipse(k * w * .27, L - 14, w * .1, 12, 0, Math.PI, TAU); a.closePath(); sh(a, '#fff4dc', 3.5); }
      a.restore();
    };
    leg(E.legs[0], true, Math.PI, true); leg(E.legs[2], true, 0, false);
    // the body tilts back a little when she sits
    a.save(); a.translate(bx - brx, G); a.rotate(lean); a.translate(-(bx - brx), -G);
    const body = () => blob(a, bx, by, brx, bry, .025, 2);
    crescent(a, body, PAL.nellaS, 34, 0, PAL.nella); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(bx + brx * .15, by + bry * .55, brx * .55, bry * .25, 0, 0, TAU); a.fillStyle = 'rgba(255,255,255,.18)'; a.fill();
    a.restore();
    leg(E.legs[1], false, 0, true); leg(E.legs[3], false, Math.PI, false);
    // head group (ears, head, face, trunk) — tips forward and down for "ear to the rail"
    const nx = hx - hr * .4, ny = hy + hr * .5;
    a.save(); a.translate(nx, ny); a.rotate(earDown * .62 + lean); a.translate(-nx, -ny);
    const [fx, fy0, frx, fry] = E.earF, fy = fy0 + drop * .75;
    a.save(); a.translate(fx + ears * 70, fy - ears * 10); a.rotate(.25 + ears * .35); a.beginPath(); a.ellipse(0, 0, frx * (1 + ears * .7), fry * (1 + ears * .25), 0, 0, TAU); sh(a, PAL.nella, LW);
    a.beginPath(); a.ellipse(-8, 6, frx * (1 + ears * .7) * .66, fry * (1 + ears * .25) * .7, 0, 0, TAU); a.fillStyle = burn > .05 ? mixC(PAL.ear, PAL.earHot, burn) : PAL.ear; a.fill(); a.restore();
    const [ex, ey0, erx, ery] = E.earN, ey = ey0 + drop * .75, eo = ears;
    a.save(); a.translate(ex - eo * 85, ey - eo * 25); a.rotate(-.12 - eo * .4); const ERX = erx * (1 + eo * .25), ERY = ery * (1 + eo * .12);
    const earP = () => { a.beginPath(); a.ellipse(0, 0, ERX, ERY, 0, 0, TAU); };
    crescent(a, earP, PAL.nellaS, 20, 16, PAL.nella); earP(); sh(a, null, LW);
    a.beginPath(); a.ellipse(-12, 10, ERX * .66, ERY * .7, 0, 0, TAU); a.fillStyle = burn > .05 ? mixC(PAL.ear, PAL.earHot, burn) : PAL.ear; a.fill();
    if (burn > .3) { a.strokeStyle = `rgba(255,80,80,${burn * .8})`; a.lineWidth = 7; for (let k = 0; k < 3; k++) { a.beginPath(); a.moveTo(-ERX - 20, -40 + k * 40); a.lineTo(-ERX - 60, -50 + k * 40); a.stroke(); } }
    a.restore();
    const head = () => blob(a, hx, hy, hr * 1.04, hr, .02, 7);
    crescent(a, head, PAL.nellaS, 24, 20, PAL.nella); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(hx - hr * .35, hy - hr * .5, hr * .3, hr * .16, -.4, 0, TAU); a.fillStyle = 'rgba(255,255,255,.28)'; a.fill();
    // tuft of hair with a little coral bow (the user's character ref)
    a.strokeStyle = INK; a.lineWidth = 10; for (const [dx, dy] of [[-40, -6], [-12, -24], [16, -26], [40, -8]]) { a.beginPath(); a.moveTo(hx + dx, hy - hr + 8); a.quadraticCurveTo(hx + dx - 12, hy - hr - 34 + dy, hx + dx + 18, hy - hr - 44 + dy); a.stroke(); }
    { const bx2 = hx + 70, by2 = hy - hr + 6; a.save(); a.translate(bx2, by2); a.rotate(.35);
      for (const s of [-1, 1]) { a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(s * 50, -46, s * 62, -4); a.quadraticCurveTo(s * 50, 40, 0, 0); a.closePath(); sh(a, PAL.bow, LW2 + 1); }
      a.beginPath(); a.arc(0, 0, 15, 0, TAU); sh(a, PAL.bowS, LW2); a.restore(); }
    const eyes = E.eyes.map(([qx, qy]) => [qx, qy + drop * .75]);
    a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(eyes[0][0] - 30, eyes[0][1] + 75, 34, 20, 0, 0, TAU); a.ellipse(eyes[1][0] + 52, eyes[1][1] + 72, 26, 17, 0, 0, TAU); a.fill();
    eye(a, eyes[0][0], eyes[0][1], E.er[0], E.er[1], p, 1); eye(a, eyes[1][0], eyes[1][1], E.er[0] * .9, E.er[1] * .95, p, 1);
    if ((p.eyes || 'open') !== 'closed' && (p.blink || 0) < .85 && p.eyes !== 'happy' && p.eyes !== 'squeeze') { lashes(a, eyes[0][0], eyes[0][1], E.er[0], E.er[1], .9); lashes(a, eyes[1][0] + 4, eyes[1][1], E.er[0] * .85, E.er[1] * .9, .8); }
    brows(a, (eyes[0][0] + eyes[1][0]) / 2, eyes[0][1], p.brow, 55, 62, 26, .8);
    mouth(a, E.mouth[0], E.mouth[1] + drop * .75, 30, p, .9);
    const T = p.trunk || TRUNK.down, R = [E.root[0], E.root[1] + drop * .75];
    const P1 = [R[0] + T[0][0], R[1] + T[0][1]], P2 = [R[0] + T[1][0], R[1] + T[1][1]], P3 = [R[0] + T[2][0], R[1] + T[2][1]];
    const pts = tube(a, [R[0] - 10, R[1] - 38], P1, P2, P3, E.tr[0], E.tr[1], PAL.nella);
    const tip = pts[pts.length - 1], pre = pts[pts.length - 3], ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0]);
    a.beginPath(); a.ellipse(tip[0] + Math.cos(ang) * 4, tip[1] + Math.sin(ang) * 4, E.tr[1] * .55, E.tr[1] * .9, ang, 0, TAU); a.fillStyle = '#5f5a6e'; a.fill();
    if (p.slice) drawSlice(a, tip[0] + Math.cos(ang) * 30, tip[1] + Math.sin(ang) * 30 - 10, .9);
    a.restore();
    if (p.wade > 0) { a.save(); a.globalAlpha = p.wade; a.beginPath(); a.moveTo(60, G + 4); a.lineTo(60, G - 150); for (let i = 0; i <= 12; i++) a.quadraticCurveTo(60 + i * 90 - 45, G - 175 + (i % 2) * 22, 60 + i * 90, G - 150); a.lineTo(1140, G + 4); a.closePath(); sh(a, '#6fd0ea', LW2); a.strokeStyle = '#fff'; a.lineWidth = 8; for (let i = 0; i < 6; i++) { const wx2 = 120 + i * 170 + Math.sin((p.tailT || 0) + i) * 20; a.beginPath(); a.moveTo(wx2, G - 110); a.quadraticCurveTo(wx2 + 30, G - 124, wx2 + 60, G - 110); a.stroke(); } a.restore(); }
  });
}
const mixC = (c1, c2, k) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)); const A = h(c1), B = h(c2); return `rgb(${A.map((v, i) => Math.round(lerp(v, B[i], clamp(k)))).join(',')})`; };
// points in padded-card pixels (standing, earDown 0)
export const NELLA_PTS = { face: [720 + NE.PL, 430 + NE.PT], r: 230 };
export function nellaTrunkTip(p) {   // trunk tip in padded-card px (rotation of the head group ignored except sitting drop)
  const T = p.trunk || TRUNK.down, drop = (p.sit || 0) * 92 * .75; return [NE.root[0] + T[2][0] + NE.PL, NE.root[1] + T[2][1] + drop + NE.PT];
}
export function nellaPt(p, px, py) {   // a head-group point (base px) → padded card px, after sitting drop + earDown rotation
  const drop = (p.sit || 0) * 92, hy = NE.head[1] + drop * .75, nx = NE.head[0] - NE.head[2] * .4, ny = hy + NE.head[2] * .5, ang = (p.earDown || 0) * .62 - (p.sit || 0) * .06;
  const qx = px, qy = py + drop * .75, c = Math.cos(ang), s = Math.sin(ang);
  return [nx + (qx - nx) * c - (qy - ny) * s + NE.PL, ny + (qx - nx) * s + (qy - ny) * c + NE.PT];
}
export const nellaTip = p => { const T = p.trunk || TRUNK.down; return nellaPt(p, NE.root[0] + T[2][0], NE.root[1] + T[2][1]); };
export const nellaFace = p => nellaPt(p, NE.head[0], NE.head[1]);

// ============ the cake on its plate (drawn into Goat's card and as a party prop) ============
function drawCake(a, cx, by, s, o = {}) {   // plate centred at cx, plate top at by; o.straw 0..1 slides the strawberry off; o.empty
  a.save(); a.translate(cx, by); a.scale(s, s);
  a.beginPath(); a.ellipse(0, 10, 150, 26, 0, 0, TAU); sh(a, '#ffffff', LW2 + 1); a.beginPath(); a.ellipse(0, 6, 118, 16, 0, 0, TAU); a.strokeStyle = '#c9d6e8'; a.lineWidth = 4; a.stroke();
  if (!o.empty) {
    const tier = (w, h, y) => { rr(a, -w / 2, y - h, w, h, 18); sh(a, PAL.sponge, LW2 + 1); rr(a, -w / 2, y - h, w, h * .42, 18); sh(a, PAL.frost, LW2);
      a.fillStyle = PAL.frost; for (let i = 0; i < 6; i++) { const dx = -w / 2 + 14 + i * (w - 28) / 5; a.beginPath(); a.ellipse(dx, y - h * .55, 12, 22, 0, 0, TAU); a.fill(); } };
    tier(220, 90, 0); tier(150, 72, -90);
    a.fillStyle = '#fff'; for (let i = 0; i < 7; i++) { a.beginPath(); a.arc(-60 + i * 20, -150, 9, 0, TAU); a.fill(); }
    for (const [dx, dy, c] of [[-80, -40, '#5ac8ff'], [60, -30, '#7ee07a'], [-30, -120, '#ffd23f'], [40, -118, '#5ac8ff'], [0, -55, '#ff8fd0']]) { rr(a, dx, dy, 16, 6, 3); a.fillStyle = c; a.fill(); }
    if ((o.straw ?? 0) < 1.5) { const k = clamp(o.straw ?? 0), sx = k * 70, sy = -168 + k * k * 30; a.save(); a.translate(sx, sy); a.rotate(k * .8); drawBerry(a, 0, 0, 1); a.restore(); }
  }
  a.restore();
}
export function drawBerry(a, x0, y0, s) { a.save(); a.translate(x0, y0); a.scale(s, s); a.beginPath(); a.moveTo(0, 30); a.bezierCurveTo(-34, 10, -30, -26, 0, -24); a.bezierCurveTo(30, -26, 34, 10, 0, 30); a.closePath(); sh(a, PAL.berry, LW2 + 1); a.fillStyle = '#ffe9a0'; for (const [dx, dy] of [[-10, -6], [8, -10], [0, 8], [12, 4], [-12, 10]]) { a.beginPath(); a.arc(dx, dy, 3, 0, TAU); a.fill(); } for (let i = 0; i < 4; i++) { const an = -Math.PI / 2 + (i - 1.5) * .5; a.beginPath(); a.ellipse(Math.cos(an) * 12, -24 + Math.sin(an) * 6, 12, 5, an, 0, TAU); sh(a, '#4fae4c', 3); } a.restore(); }
function drawSlice(a, x0, y0, s) { a.save(); a.translate(x0, y0); a.scale(s, s); a.beginPath(); a.moveTo(-60, 30); a.lineTo(60, 30); a.lineTo(40, -40); a.lineTo(-40, -40); a.closePath(); sh(a, PAL.sponge, LW2 + 1); rr(a, -44, -48, 88, 26, 10); sh(a, PAL.frost, LW2); a.fillStyle = PAL.frost; a.fillRect(-50, -6, 100, 12); a.restore(); }

// ============ Goat (stands on two legs, three-quarters facing right) — also the Birthday Girl (girl: true) ============
const GP = { L: 120, T: 140, R: 560 };
export const GOAT = { W: 820 + GP.L + GP.R, H: 1100 + GP.T, G: 1060 + GP.T, BH: 1100, AX: (410 + GP.L) / (820 + GP.L + GP.R) };
export function drawGoat(x, p = {}) {
  finish(x, GOAT.W, GOAT.H, a => {
    a.translate(GP.L, GP.T);
    const girl = !!p.girl, { walk = 0, stride = 0, arm = 'hold', stamp = 0 } = p, G = 1060, col = PAL.goat, shd = PAL.goatS;
    a.lineCap = 'round'; a.lineJoin = 'round';
    const by = 650 - Math.abs(Math.sin(walk)) * stride * 10;
    // tail
    a.beginPath(); a.ellipse(230, by + 20, 34, 22, -.6, 0, TAU); sh(a, col, LW);
    // legs
    const leg = (lx, far, ph) => { const sw = Math.sin(walk + ph) * stride, lift = Math.max(0, -Math.cos(walk + ph)) * stride * 30 + (far ? 0 : stamp * 90);
      a.save(); a.translate(lx, by + 140); a.rotate(sw * .35); const L = G - by - 140 - lift; rr(a, -38, -40, 76, L + 20, 34); sh(a, far ? shd : col, LW);
      rr(a, -44, L - 30, 88, 56, 18); sh(a, PAL.hoof, LW2 + 1); a.restore(); };
    leg(360, true, Math.PI); leg(455, false, 0);
    // far arm (behind the body)
    const sh0 = [470, by - 120];
    if (arm === 'hold' || arm === 'plate') limb(a, [[340, by - 120], [450, by + 20], [580, by - 10]], 54, shd);
    else if (arm === 'tap' || arm === 'watch') limb(a, [[340, by - 120], [440, by + 10], [540, by - 10]], 54, shd);
    else limb(a, [[340, by - 120], [320, by + 10], [340, by + 80]], 54, shd);
    // body (girl: a party dress over it)
    const body = () => blob(a, 400, by, 165, 185, .02, girl ? 3 : 5);
    crescent(a, body, shd, 30, 0, col); body(); sh(a, null, LW + 1);
    if (girl) { const dr = () => { a.beginPath(); a.moveTo(300, by - 120); a.lineTo(500, by - 120); a.quadraticCurveTo(600, by + 80, 590, by + 170); a.quadraticCurveTo(400, by + 215, 210, by + 170); a.quadraticCurveTo(200, by + 80, 300, by - 120); a.closePath(); };
      crescent(a, dr, PAL.dressS, 22, 0, PAL.dress); dr(); sh(a, null, LW2 + 1); a.fillStyle = '#fff'; for (let i = 0; i < 9; i++) { a.beginPath(); a.arc(250 + (i % 3) * 120 + (i > 5 ? 30 : 0), by - 40 + Math.floor(i / 3) * 70, 12, 0, TAU); a.fill(); } }
    else { a.beginPath(); a.ellipse(430, by + 40, 95, 115, 0, 0, TAU); a.fillStyle = PAL.goatL; a.fill(); }
    // head
    const hx = 460, hy = by - 330;
    const ear = (sx) => { a.save(); a.translate(hx + sx * 150, hy - 10); a.rotate(sx * .5 + (p.earsUp || 0) * -sx * .4); a.beginPath(); a.ellipse(sx * 50, 0, 80, 34, 0, 0, TAU); sh(a, col, LW); a.beginPath(); a.ellipse(sx * 54, 2, 54, 18, 0, 0, TAU); a.fillStyle = '#ffb3c4'; a.fill(); a.restore(); };
    ear(-1);
    // horns (golden curls)
    for (const sx of [-1, 1]) { a.save(); a.translate(hx + sx * 62, hy - 120); const s = girl ? .7 : 1; a.scale(s * (sx < 0 ? -1 : 1), s); a.beginPath(); a.moveTo(-10, 20); a.bezierCurveTo(-30, -60, 40, -130, 110, -90); a.bezierCurveTo(150, -60, 130, 0, 90, 0); a.bezierCurveTo(110, -30, 90, -70, 60, -60); a.bezierCurveTo(30, -50, 30, 0, 30, 30); a.closePath(); crescent(a, () => { a.beginPath(); a.moveTo(-10, 20); a.bezierCurveTo(-30, -60, 40, -130, 110, -90); a.bezierCurveTo(150, -60, 130, 0, 90, 0); a.bezierCurveTo(110, -30, 90, -70, 60, -60); a.bezierCurveTo(30, -50, 30, 0, 30, 30); a.closePath(); }, PAL.hornS, 10, 10, PAL.horn); a.beginPath(); a.moveTo(-10, 20); a.bezierCurveTo(-30, -60, 40, -130, 110, -90); a.bezierCurveTo(150, -60, 130, 0, 90, 0); a.bezierCurveTo(110, -30, 90, -70, 60, -60); a.bezierCurveTo(30, -50, 30, 0, 30, 30); a.closePath(); sh(a, null, LW2 + 1); a.restore(); }
    const head = () => blob(a, hx, hy, 165, 150, .02, girl ? 9 : 4); crescent(a, head, shd, 22, 18, col); head(); sh(a, null, LW + 1);
    ear(1);
    // muzzle, nose, beard
    const mz = () => blob(a, hx + 60, hy + 75, 95, 70, .03, 3); crescent(a, mz, '#f2c9b6', 12, 10, PAL.muzzle); mz(); sh(a, null, LW2 + 1);
    a.fillStyle = INK; for (const dx of [35, 85]) { a.beginPath(); a.ellipse(hx + dx, hy + 50, 10, 7, 0, 0, TAU); a.fill(); }
    if (!girl) { a.beginPath(); a.moveTo(hx + 30, hy + 130); a.quadraticCurveTo(hx + 60, hy + 230, hx + 80, hy + 250); a.quadraticCurveTo(hx + 95, hy + 200, hx + 100, hy + 130); a.closePath(); sh(a, PAL.goatL, LW2 + 1); }
    a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(hx - 70, hy + 60, 30, 18, 0, 0, TAU); a.ellipse(hx + 150, hy + 50, 22, 14, 0, 0, TAU); a.fill();
    eye(a, hx - 40, hy - 20, 26, 36, p, .9); eye(a, hx + 80, hy - 26, 23, 33, p, .9);
    if (girl && (p.eyes || 'open') === 'open' && (p.blink || 0) < .85) { lashes(a, hx - 40, hy - 20, 26, 36, .8); lashes(a, hx + 80, hy - 26, 23, 33, .7); }
    brows(a, hx + 20, hy - 20, p.brow, 62, 56, 26, .85);
    mouth(a, hx + 62, hy + 100, 34, p, .85);
    if (girl) {   // party crown
      a.save(); a.translate(hx - 10, hy - 140); a.beginPath(); a.moveTo(-90, 30); a.lineTo(-100, -50); a.lineTo(-50, -10); a.lineTo(0, -70); a.lineTo(50, -10); a.lineTo(100, -50); a.lineTo(90, 30); a.closePath(); crescent(a, () => { a.beginPath(); a.moveTo(-90, 30); a.lineTo(-100, -50); a.lineTo(-50, -10); a.lineTo(0, -70); a.lineTo(50, -10); a.lineTo(100, -50); a.lineTo(90, 30); a.closePath(); }, PAL.crownS, 0, 10, PAL.crown); a.beginPath(); a.moveTo(-90, 30); a.lineTo(-100, -50); a.lineTo(-50, -10); a.lineTo(0, -70); a.lineTo(50, -10); a.lineTo(100, -50); a.lineTo(90, 30); a.closePath(); sh(a, null, LW2 + 1);
      a.beginPath(); a.arc(0, 0, 14, 0, TAU); sh(a, '#ff6fa0', 4); a.restore();
    } else { a.strokeStyle = INK; a.lineWidth = 9; for (const dx of [-30, 0, 30]) { a.beginPath(); a.moveTo(hx + dx, hy - 140); a.quadraticCurveTo(hx + dx - 10, hy - 180, hx + dx + 14, hy - 196); a.stroke(); } }
    // near arm + what it holds
    if (arm === 'hold' || arm === 'plate') {
      limb(a, [[480, by - 110], [540, by + 10], [600, by - 10]], 56, col);
      drawCake(a, 610, by - 30 + (p.tilt || 0) * 8, .85, { straw: p.straw, empty: arm === 'plate' });
    } else if (arm === 'tap') {   // cake on the far hand, spoon in the near hand tapping down-forward
      drawCake(a, 560, by - 30, .8, { straw: p.straw });
      const an = .4 + (p.tapK || 0) * .35, ex = 480 + Math.cos(an) * 230, ey = by - 100 + Math.sin(an) * 230;
      limb(a, [[480, by - 110], [ex, ey]], 56, col);
      a.save(); a.translate(ex, ey); a.rotate(an); rr(a, -10, -12, 340, 24, 12); sh(a, '#d9a066', LW2 + 1); a.beginPath(); a.ellipse(352, 0, 40, 28, 0, 0, TAU); sh(a, '#d9a066', LW2 + 1); a.restore();
      a.beginPath(); a.ellipse(ex, ey, 34, 30, 0, 0, TAU); sh(a, PAL.hoof, LW2 + 1);
    } else if (arm === 'watch') {   // near arm up in front of the face: a blue wrist-watch
      drawCake(a, 560, by - 30, .8, { straw: p.straw });
      limb(a, [[480, by - 110], [610, by - 110], [600, by - 250]], 56, col);
      a.beginPath(); a.arc(600, by - 235, 30, 0, TAU); sh(a, '#5ac8ff', LW2 + 1); a.beginPath(); a.arc(600, by - 235, 18, 0, TAU); sh(a, '#fff', 3); a.strokeStyle = INK; a.lineWidth = 4; a.beginPath(); a.moveTo(600, by - 235); a.lineTo(600, by - 248); a.moveTo(600, by - 235); a.lineTo(610, by - 232); a.stroke();
    } else if (arm === 'wave') {
      limb(a, [[480, by - 110], [600, by - 200], [640 + Math.sin(p.waveT || 0) * 30, by - 330]], 56, col);
    } else limb(a, [[480, by - 110], [500, by + 10], [480, by + 80]], 56, col);
    if (arm === 'hold' || arm === 'plate' || arm === 'tap' || arm === 'watch') { a.beginPath(); a.ellipse(arm === 'hold' || arm === 'plate' ? 605 : 545, by - 12, 34, 28, 0, 0, TAU); sh(a, PAL.hoof, LW2 + 1); }
  });
}
export const GOAT_PTS = { face: [460 + GP.L, 650 - 330 + GP.T], r: 175 };
export const goatSpoonTip = (tapK = 1) => { const an = .4 + tapK * .35, ex = 480 + Math.cos(an) * 230, ey = 650 - 100 + Math.sin(an) * 230; return [ex + Math.cos(an) * 392 + GP.L, ey + Math.sin(an) * 392 + GP.T]; };

// ============ Duck (side view facing right; yellow rain hat; umbrella) ============
const DP = { T: 430, R: 120 };
export const DUCK = { W: 760 + DP.R, H: 860 + DP.T, G: 825 + DP.T, BH: 860 };
export function drawDuck(x, p = {}) {
  finish(x, DUCK.W, DUCK.H, a => {
    a.translate(0, DP.T);
    const { flap = 0, quack = 0, walk = 0, stride = 0, umb = 'open', row = 0 } = p; a.lineCap = 'round'; a.lineJoin = 'round';
    for (const [dx, ph] of [[-50, Math.PI], [40, 0]]) { const lift = Math.max(0, Math.sin(walk + ph)) * stride * 26; a.beginPath(); a.moveTo(300 + dx, 640); a.lineTo(300 + dx, 760 - lift); a.lineWidth = 22; a.strokeStyle = INK; a.stroke(); a.lineWidth = 11; a.strokeStyle = PAL.bill; a.stroke();
      a.beginPath(); a.moveTo(300 + dx - 10, 770 - lift); a.quadraticCurveTo(300 + dx + 40, 760 - lift, 300 + dx + 70, 790 - lift); a.lineTo(300 + dx - 30, 792 - lift); a.closePath(); sh(a, PAL.bill, LW2); }
    const wx = 330, wy = 510;
    if (umb === 'open') {
      a.strokeStyle = INK; a.lineWidth = 16; a.beginPath(); a.moveTo(470, 640); a.lineTo(500, -150); a.stroke(); a.strokeStyle = '#7a4a2a'; a.lineWidth = 7; a.stroke();
      a.save(); a.translate(505, -170); a.rotate(.04);
      const can = () => { a.beginPath(); a.moveTo(-260, 40); a.quadraticCurveTo(-240, -150, 0, -160); a.quadraticCurveTo(240, -150, 260, 40); for (let i = 0; i < 5; i++) a.quadraticCurveTo(208 - i * 104, 10, 156 - i * 104, 40); a.closePath(); };
      a.save(); can(); a.clip(); for (let i = 0; i < 6; i++) { a.beginPath(); a.moveTo(0, -170); a.lineTo(-300 + i * 104, 60); a.lineTo(-300 + (i + 1) * 104, 60); a.closePath(); a.fillStyle = i % 2 ? '#ffd23f' : '#ff4f4f'; a.fill(); } a.restore();
      can(); sh(a, null, LW2 + 1); a.beginPath(); a.arc(0, -168, 12, 0, TAU); sh(a, '#7a4a2a', 4);
      const dk = (p.dripT || 0) % 1; a.fillStyle = '#7fd3f0'; a.strokeStyle = INK; a.lineWidth = 3;
      for (const [dx, o] of [[-250, 0], [250, .45], [-40, .7]]) { const k = (dk + o) % 1; a.beginPath(); a.ellipse(dx, 50 + k * 120, 9, 13, 0, 0, TAU); a.fill(); a.stroke(); }
      a.restore();
    }
    const body = () => { a.beginPath(); a.moveTo(90, 400); a.quadraticCurveTo(140, 460, 200, 450); a.bezierCurveTo(380, 400, 560, 440, 560, 540); a.bezierCurveTo(560, 680, 300, 700, 200, 640); a.bezierCurveTo(120, 590, 110, 510, 90, 400); a.closePath(); };
    crescent(a, body, PAL.duckS, 26, 0, PAL.duck); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(470, 560, 90, 80, 0, 0, TAU); a.fillStyle = '#fff3d6'; a.fill();
    a.beginPath(); a.moveTo(460, 440); a.quadraticCurveTo(470, 340, 480, 290); a.lineTo(560, 310); a.quadraticCurveTo(560, 420, 540, 480); a.closePath(); sh(a, PAL.duck, 0);
    const head = () => blob(a, 510, 280, 100, 92, .02, 4); crescent(a, head, PAL.duckS, 16, 14, PAL.duck); head(); sh(a, null, LW);
    a.beginPath(); a.moveTo(440, 345); a.quadraticCurveTo(510, 372, 590, 342); a.lineWidth = 16; a.strokeStyle = '#ffffff'; a.stroke();
    const op = quack * 24; a.beginPath(); a.moveTo(590, 270); a.quadraticCurveTo(680, 265 - op * .3, 690, 288 - op * .5); a.lineTo(596, 302); a.closePath(); sh(a, PAL.bill, LW2 + 1);
    a.beginPath(); a.moveTo(596, 306); a.lineTo(680, 302 + op); a.quadraticCurveTo(650, 330 + op, 592, 324); a.closePath(); sh(a, PAL.billS, LW2 + 1);
    eye(a, 535, 255, 18, 26, p, .7); a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(560, 302, 18, 11, 0, 0, TAU); a.fill();
    brows(a, 535, 255, p.brow, 0, 40, 20, .6);
    // yellow rain hat with a wide brim (a strawberry can land on it)
    const hat = () => { a.beginPath(); a.moveTo(400, 230); a.quadraticCurveTo(420, 130, 510, 125); a.quadraticCurveTo(600, 130, 615, 225); a.closePath(); };
    crescent(a, hat, PAL.hatS, 14, 0, PAL.hat); hat(); sh(a, null, LW2 + 1);
    a.beginPath(); a.ellipse(510, 228, 150, 30, -.06, 0, TAU); sh(a, PAL.hat, LW2 + 1);
    if (p.straw) drawBerry(a, 600, 190, .9);
    // umbrella: open over his head (dripping), closed for tapping, or none (Nella has it)
    const wingAng = umb === 'open' ? -1.0 : umb === 'tap' ? .5 + (p.tapK || 0) * .3 : -flap * 1.2;
    if (umb === 'tap' || umb === 'closed') {
      a.save(); a.translate(wx + 120, wy - 10); a.rotate(wingAng); rr(a, -8, -8, 300, 16, 8); sh(a, '#7a4a2a', 4);
      a.beginPath(); a.moveTo(40, -6); a.lineTo(300, -26); a.lineTo(330, 0); a.lineTo(300, 26); a.lineTo(40, 6); a.closePath(); sh(a, '#ff4f4f', LW2); a.restore();
    }
    // wing
    a.save(); a.translate(wx, wy); a.rotate(umb === 'open' ? -.5 : (umb === 'tap' ? wingAng * .6 : -flap * 1.2) + Math.sin(row) * .5); const wing = () => { a.beginPath(); a.moveTo(-60, -40); a.bezierCurveTo(60, -80, 190, -20, 170, 40); a.bezierCurveTo(100, 90, -40, 70, -60, -40); a.closePath(); }; crescent(a, wing, '#2c7563', 0, 18, PAL.duckS); wing(); sh(a, null, LW2 + 1);
    a.strokeStyle = '#2c7563'; a.lineWidth = 5; for (const d of [30, 70, 110]) { a.beginPath(); a.moveTo(d, -20); a.quadraticCurveTo(d + 20, 20, d - 10, 50); a.stroke(); } a.restore();
    if (p.whisper) { a.save(); a.translate(560, 330); a.rotate(-.3); a.beginPath(); a.ellipse(70, 0, 70, 32, 0, 0, TAU); sh(a, PAL.duckS, LW2); a.restore(); }
  });
}
export const DUCK_PTS = { face: [520, 280 + DP.T], r: 140 };

// ============ ants (side view facing right) ============
// v: 0 plain · 'small' (smallest, pink bow, does the talking) · 'lookout' (green scarf, watches from under the rail)
export const ANT = { W: 360, H: 380, G: 350 };
function antAt(a, ox, oy, s, p, v) {
  const { walk = 0, stride = 0, lift = 0 } = p; a.save(); a.translate(ox, oy); a.scale(s, s); a.lineCap = 'round'; a.lineJoin = 'round';
  const legs = (far) => { for (let i = 0; i < 3; i++) { const lx = 120 + i * 40, ph = walk + i * 2.1 + (far ? Math.PI : 0), sw = Math.sin(ph) * stride * 24, up = Math.max(0, Math.cos(ph)) * stride * 14 + (i === 2 && !far ? lift * 70 : 0);
    a.beginPath(); a.moveTo(lx, 150); a.quadraticCurveTo(lx + 20 + sw * .5, 200 - up, lx + 10 + sw, 262 - up); a.lineWidth = far ? 9 : 11; a.strokeStyle = INK; a.stroke(); } };
  legs(true);
  const col = PAL.ant, shd = PAL.antS;
  const ab = () => blob(a, 80, 160, 66, 52, .03, 3); crescent(a, ab, shd, 14, 0, col); ab(); sh(a, null, LW2 + 2);
  a.strokeStyle = shd; a.lineWidth = 5; for (const dx of [60, 95]) { a.beginPath(); a.moveTo(dx, 115); a.quadraticCurveTo(dx + 8, 160, dx, 205); a.stroke(); }
  const th = () => blob(a, 160, 150, 34, 28, .03, 5); crescent(a, th, shd, 8, 0, col); th(); sh(a, null, LW2 + 2);
  legs(false);
  if (v === 'lookout') { a.beginPath(); a.moveTo(176, 104); a.quadraticCurveTo(215, 136, 262, 116); a.lineTo(258, 156); a.quadraticCurveTo(210, 174, 168, 150); a.closePath(); sh(a, '#b6f03a', LW2); a.beginPath(); a.moveTo(190, 150); a.lineTo(166, 222); a.lineTo(214, 204); a.closePath(); sh(a, '#b6f03a', LW2); a.fillStyle = '#fff'; for (const [dx, dy] of [[200, 140], [235, 136], [190, 185]]) { a.beginPath(); a.arc(dx, dy, 6, 0, TAU); a.fill(); } }
  const hd = () => blob(a, 230, 100, 52, 50, .03, 7); crescent(a, hd, shd, 10, 10, col); hd(); sh(a, null, LW2 + 2);
  // antennae
  a.strokeStyle = INK; a.lineWidth = 7; for (const [dx, k] of [[-10, 1], [14, 1.15]]) { a.beginPath(); a.moveTo(230 + dx, 54); a.quadraticCurveTo(230 + dx + 10, 10, 250 + dx * 2 + 20 * k, -6 * k); a.stroke(); a.beginPath(); a.arc(250 + dx * 2 + 20 * k, -6 * k, 9, 0, TAU); a.fillStyle = INK; a.fill(); }
  eye(a, 246, 90, 13, 18, p, .5); a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(262, 122, 12, 8, 0, 0, TAU); a.fill();
  mouth(a, 262, 128, 15, p, .5);
  if (v === 'small') { a.save(); a.translate(205, 52); for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(sx * 30, -26, sx * 36, 0); a.quadraticCurveTo(sx * 30, 24, 0, 0); a.closePath(); sh(a, '#ff8fd0', 4); } a.beginPath(); a.arc(0, 0, 9, 0, TAU); sh(a, '#ff5fae', 3); a.restore(); }
  a.restore();
}
export function drawAnt(x, p = {}) { finish(x, ANT.W, ANT.H, a => { antAt(a, 20, 70, 1, p, p.v); if (p.nail) drawNail(a, 290, 170, .55); }, 10); }
export const ANT_PTS = { face: [250, 170], r: 70 };
// the ant team: n ants in a line carrying one pea (or with the pea set down beside them); p.has = which of the 6 are here
export const ANTS = { W: 1360, H: 600, G: 570 };
export function drawAnts(x, p = {}) {
  finish(x, ANTS.W, ANTS.H, a => {
    const has = p.has || [1, 1, 1, 1, 1, 1], pea = p.pea || 'carry', n = has.length;
    const R = 46, carry = pea === 'carry', peaX = carry ? 640 : 1240, peaY = carry ? 205 - Math.abs(Math.sin(p.walk || 0)) * 6 : 480;
    for (let i = 0; i < n; i++) { if (!has[i]) continue; const ox = 30 + i * 205, oy = 270 + (i % 2) * 6; antAt(a, ox, oy, .82, { ...p, walk: (p.walk || 0) + i * .9, lift: carry ? 0 : 0, eyes: p.eyes, blink: ((p.blink || 0) > .85 && i % 2 === 0) ? 1 : 0 }, i === 2 ? 'small' : i === 4 ? 'lookout' : 0);
      if (carry) { a.strokeStyle = INK; a.lineWidth = 9; a.beginPath(); if (Math.abs(ox + 150 - peaX) < 330) { a.moveTo(ox + 150, oy + 115); a.lineTo(lerp(ox + 160, peaX, .25), peaY + 60); a.stroke(); } } }
    if (pea !== 'none') { a.save(); a.translate(peaX, peaY); a.scale(1.7, 1.7); a.beginPath(); a.arc(0, 0, R * .9, 0, TAU); crescent(a, () => { a.beginPath(); a.arc(0, 0, R * .9, 0, TAU); }, PAL.peaS, 6, 6, PAL.pea); a.beginPath(); a.arc(0, 0, R * .9, 0, TAU); sh(a, null, 3); a.beginPath(); a.ellipse(-12, -14, 10, 6, -.5, 0, TAU); a.fillStyle = 'rgba(255,255,255,.55)'; a.fill(); a.restore(); }
  }, 12);
}

// ============ the carpenter (a beaver in an apron, front view) ============
const BP = { L: 200, T: 200 };
export const BEAVER = { W: 780 + 2 * BP.L, H: 1000 + BP.T, G: 960 + BP.T, BH: 1000 };
export function drawBeaver(x, p = {}) {
  finish(x, BEAVER.W, BEAVER.H, a => {
    a.translate(BP.L, BP.T); const cx = 390, { hammer = 0, walk = 0, stride = 0 } = p; a.lineCap = 'round'; a.lineJoin = 'round';
    // tail behind
    a.save(); a.translate(cx + 180, 800); a.rotate(.5); rr(a, -60, -40, 300, 120, 60); sh(a, '#6d4a34', LW); a.strokeStyle = '#523726'; a.lineWidth = 5; for (let i = 1; i < 6; i++) { a.beginPath(); a.moveTo(-40 + i * 50, -30); a.lineTo(-40 + i * 50, 70); a.stroke(); } a.restore();
    for (const [sx, ph] of [[-1, 0], [1, Math.PI]]) { const lift = Math.max(0, Math.sin(walk + ph)) * stride * 30; rr(a, cx + sx * 90 - 55, 820 - lift, 110, 140, 48); sh(a, PAL.beaver, LW); a.beginPath(); a.ellipse(cx + sx * 90, 950 - lift, 70, 20, 0, 0, TAU); sh(a, PAL.beaverS, LW2); }
    const body = () => blob(a, cx, 650, 230, 240, .02, 3); crescent(a, body, PAL.beaverS, 28, 0, PAL.beaver); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx, 700, 140, 160, 0, 0, TAU); a.fillStyle = PAL.beaverL; a.fill();
    const ap = () => { a.beginPath(); a.moveTo(cx - 140, 520); a.lineTo(cx + 140, 520); a.quadraticCurveTo(cx + 190, 700, cx + 160, 880); a.quadraticCurveTo(cx, 910, cx - 160, 880); a.quadraticCurveTo(cx - 190, 700, cx - 140, 520); a.closePath(); };
    crescent(a, ap, '#e6dcc6', 16, 0, PAL.apron); ap(); sh(a, null, LW2 + 1);
    rr(a, cx - 90, 690, 180, 90, 18); sh(a, '#cfe8ff', LW2); a.strokeStyle = '#ff9a2e'; a.lineWidth = 14; a.beginPath(); a.moveTo(cx + 40, 700); a.lineTo(cx + 70, 640); a.stroke();
    // arms: left hangs (holds the toolbox handle when walking), right swings the hammer
    const armL = () => { a.save(); a.translate(cx - 200, 560); a.rotate(.25); rr(a, -40, -20, 80, 230, 40); sh(a, PAL.beaver, LW); a.beginPath(); a.ellipse(0, 220, 46, 40, 0, 0, TAU); sh(a, PAL.beaverS, LW2 + 1); a.restore(); };
    armL();
    const ang = -.3 - Math.abs(Math.sin(hammer)) * 1.4;
    a.save(); a.translate(cx + 200, 560); a.rotate(ang); rr(a, -40, -20, 80, 230, 40); sh(a, PAL.beaver, LW);
    a.save(); a.translate(0, 230); rr(a, -10, -150, 20, 170, 8); sh(a, '#d9a066', LW2); rr(a, -60, -180, 120, 48, 12); sh(a, '#9aa3b0', LW2 + 1); a.restore();
    a.beginPath(); a.ellipse(0, 220, 46, 40, 0, 0, TAU); sh(a, PAL.beaverS, LW2 + 1); a.restore();
    // head
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(cx + sx * 150, 200, 44, 0, TAU); sh(a, PAL.beaver, LW); a.beginPath(); a.arc(cx + sx * 150, 202, 22, 0, TAU); a.fillStyle = PAL.beaverS; a.fill(); }
    const head = () => blob(a, cx, 300, 200, 175, .02, 6); crescent(a, head, PAL.beaverS, 20, 16, PAL.beaver); head(); sh(a, null, LW + 1);
    const muz = () => blob(a, cx, 380, 120, 85, .02, 8); crescent(a, muz, '#e8b48a', 14, 12, '#ffd9b8'); muz(); sh(a, null, LW);
    a.beginPath(); a.ellipse(cx, 340, 34, 24, 0, 0, TAU); sh(a, INK, 0);
    rr(a, cx - 30, 410, 28, 44, 6); sh(a, '#fffaf0', LW2); rr(a, cx + 2, 410, 28, 44, 6); sh(a, '#fffaf0', LW2);
    eye(a, cx - 80, 270, 22, 32, p, .85); eye(a, cx + 80, 270, 22, 32, p, .85);
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 150, 360, 28, 17, 0, 0, TAU); a.fill(); }
    mouth(a, cx, 395, 40, { ...p, mouth: p.mouth || 'smile' }, .75);
    // pencil behind the ear
    a.save(); a.translate(cx + 170, 160); a.rotate(.9); rr(a, -12, -80, 24, 160, 6); sh(a, '#ffd23f', LW2); a.beginPath(); a.moveTo(-12, 80); a.lineTo(0, 110); a.lineTo(12, 80); a.closePath(); sh(a, '#ffe9c0', 4); a.restore();
  });
}
export const BEAVER_PTS = { face: [390 + BP.L, 300 + BP.T], r: 210 };

// ============ props ============
export function drawNail(a, x0, y0, s) { a.save(); a.translate(x0, y0); a.scale(s, s); a.lineCap = 'round'; a.beginPath(); a.moveTo(0, 120); a.lineTo(0, 30); a.bezierCurveTo(0, -20, 70, -40, 70, -80); a.bezierCurveTo(70, -130, 0, -140, -20, -100); a.lineWidth = 34; a.strokeStyle = INK; a.stroke(); a.lineWidth = 20; a.strokeStyle = '#c0703a'; a.stroke(); a.lineWidth = 6; a.strokeStyle = '#e8a060'; a.stroke(); a.beginPath(); a.ellipse(-24, -100, 26, 12, -.6, 0, TAU); sh(a, '#a85a2a', 5); a.restore(); }
export function nail(hm) { return cut(hm * .7, hm, (x, W, H) => drawNail(x, W * .5, H * .62, H / 280), { border: 10 }); }
export function post(hm, seed = 1) {   // a wooden bridge post with a rope wrap near the top
  return cut(hm * .26, hm, (x, W, H) => {
    rr(x, W * .1, H * .04, W * .8, H * .96, 14); crescent(x, () => rr(x, W * .1, H * .04, W * .8, H * .96, 14), PAL.woodS, 20, 0, PAL.wood); rr(x, W * .1, H * .04, W * .8, H * .96, 14); sh(x, null, LW);
    x.beginPath(); x.ellipse(W * .5, H * .06, W * .38, H * .03, 0, 0, TAU); sh(x, '#f0c48a', LW2);
    const R = mulberry(seed); x.strokeStyle = PAL.woodD; x.lineWidth = 5; for (let i = 0; i < 5; i++) { const py = H * (.3 + R() * .6); x.beginPath(); x.moveTo(W * .25, py); x.quadraticCurveTo(W * .5, py + 10, W * .7, py - 6); x.stroke(); }
    for (let i = 0; i < 3; i++) { rr(x, W * .02, H * (.14 + i * .055), W * .96, H * .05, 10); sh(x, PAL.rope, LW2); }
  });
}
export function flag(hm, seed) {   // one bunting pennant, hangs from its top edge
  return cut(hm * .8, hm, (x, W, H) => {
    const cols = ['#ff4f6d', '#ffb02e', '#3fc1c9', '#9b6bff', '#ff7ab8', '#7ee07a', '#4f8bff', '#ff8a3d', '#ffd23f'];
    const c = cols[seed % cols.length]; x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W * .5, H); x.closePath(); sh(x, c, LW2 + 1);
    x.save(); x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W * .5, H); x.closePath(); x.clip();
    if (seed % 3 === 0) { x.fillStyle = 'rgba(255,255,255,.75)'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(W * (.2 + (i % 3) * .3), H * (.12 + Math.floor(i / 3) * .2), 7, 0, TAU); x.fill(); } }
    else if (seed % 3 === 1) { x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 10; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(-20, H * (i * .22)); x.lineTo(W + 20, H * (i * .22 + .2)); x.stroke(); } }
    x.restore();
  }, { ay: 0, border: 10 });
}
export function lupins(hm, seed) {   // tall purple flower spikes (the user's scene ref)
  return cut(hm * .55, hm, (x, W, H) => {
    const R = mulberry(seed);
    for (let i = 0; i < 6; i++) { const lx = W * (.15 + R() * .7); x.save(); x.translate(lx, H); x.rotate((R() - .5) * .5); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(30, -H * .3, 0, -H * .5); x.quadraticCurveTo(-30, -H * .3, 0, 0); x.closePath(); sh(x, '#4fae4c', LW2); x.restore(); }
    for (let k = 0; k < 3; k++) { const sx = W * (.25 + k * .25), top = H * (.04 + R() * .12), col = ['#9b6bff', '#b58cff', '#7d5ce0'][k];
      x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.moveTo(sx, H); x.lineTo(sx, top + 40); x.stroke(); x.strokeStyle = '#4fae4c'; x.lineWidth = 6; x.stroke();
      for (let i = 0; i < 9; i++) { const py = top + i * (H * .45 - top) / 8, r = 16 + i * 2.2; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(sx + s * r * .7, py, r, r * .7, 0, 0, TAU); sh(x, col, 4); } } }
  }, { border: 12 });
}
export function bigFlowers(wm, hm, seed) {   // big paper blossoms with leaves (front corners, as in the ref)
  return cut(wm, hm, (x, W, H) => {
    const R = mulberry(seed);
    for (let i = 0; i < 12; i++) { const lx = W * (.1 + R() * .8), an = -Math.PI / 2 + (R() - .5) * 1.8, L = H * (.35 + R() * .3); x.save(); x.translate(lx, H); x.rotate(an + Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .32, -L * .5, 0, -L); x.quadraticCurveTo(-L * .32, -L * .5, 0, 0); x.closePath(); sh(x, i % 2 ? '#3f9a44' : '#5cbf48', LW2 + 1); x.strokeStyle = 'rgba(30,80,30,.45)'; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -L * .9); x.stroke(); x.restore(); }
    const cols = [['#ff4f6d', '#ffd23f'], ['#ff9a2e', '#ffe066'], ['#ff6fa0', '#ffd23f'], ['#b58cff', '#fff3a0']];
    for (let i = 0; i < 3; i++) { const fx = W * (.2 + i * .3 + (R() - .5) * .08), fy = H * (.2 + R() * .3), r = W * .1, [pc, cc] = cols[(seed + i) % 4];
      for (let k = 0; k < 5; k++) { const an = k / 5 * TAU; x.beginPath(); x.ellipse(fx + Math.cos(an) * r * .85, fy + Math.sin(an) * r * .85, r * .78, r * .55, an, 0, TAU); sh(x, pc, LW2); }
      x.beginPath(); x.arc(fx, fy, r * .32, 0, TAU); sh(x, cc, LW2); }
  });
}
export function bigTree(hm, seed, cols) {   // the ref's chunky trunk with a big leafy crown
  return cut(hm * .9, hm, (x, W, H) => {
    const R = mulberry(seed), tx = W * .5;
    x.beginPath(); x.moveTo(tx - W * .16, H); x.bezierCurveTo(tx - W * .1, H * .75, tx - W * .14, H * .55, tx - W * .26, H * .4); x.lineTo(tx - W * .14, H * .38); x.quadraticCurveTo(tx - W * .02, H * .46, tx + W * .02, H * .32); x.lineTo(tx + W * .12, H * .33); x.quadraticCurveTo(tx + W * .1, H * .5, tx + W * .28, H * .42); x.lineTo(tx + W * .3, H * .47); x.bezierCurveTo(tx + W * .12, H * .58, tx + W * .1, H * .78, tx + W * .18, H); x.closePath();
    crescent(x, () => { x.beginPath(); x.moveTo(tx - W * .16, H); x.bezierCurveTo(tx - W * .1, H * .75, tx - W * .14, H * .55, tx - W * .26, H * .4); x.lineTo(tx - W * .14, H * .38); x.quadraticCurveTo(tx - W * .02, H * .46, tx + W * .02, H * .32); x.lineTo(tx + W * .12, H * .33); x.quadraticCurveTo(tx + W * .1, H * .5, tx + W * .28, H * .42); x.lineTo(tx + W * .3, H * .47); x.bezierCurveTo(tx + W * .12, H * .58, tx + W * .1, H * .78, tx + W * .18, H); x.closePath(); }, '#9a5a2a', 30, 0, '#c47a3e');
    x.beginPath(); x.moveTo(tx - W * .16, H); x.bezierCurveTo(tx - W * .1, H * .75, tx - W * .14, H * .55, tx - W * .26, H * .4); x.lineTo(tx - W * .14, H * .38); x.quadraticCurveTo(tx - W * .02, H * .46, tx + W * .02, H * .32); x.lineTo(tx + W * .12, H * .33); x.quadraticCurveTo(tx + W * .1, H * .5, tx + W * .28, H * .42); x.lineTo(tx + W * .3, H * .47); x.bezierCurveTo(tx + W * .12, H * .58, tx + W * .1, H * .78, tx + W * .18, H); x.closePath(); sh(x, null, LW);
    x.strokeStyle = '#8a4a20'; x.lineWidth = 6; for (let i = 0; i < 7; i++) { x.beginPath(); x.moveTo(tx - W * .08 + (i % 2) * W * .1, H * (.58 + i * .055)); x.quadraticCurveTo(tx + (i % 2) * W * .05, H * (.61 + i * .055), tx + W * .02 + (i % 2) * W * .08, H * (.64 + i * .055)); x.stroke(); }
    const leaves = []; for (let i = 0; i < 60; i++) { const a = R() * TAU, d = Math.sqrt(R()); leaves.push([tx + Math.cos(a) * d * W * .46, H * .25 + Math.sin(a) * d * H * .22, R() * TAU, R()]); }
    leaves.sort((p, q) => p[1] - q[1]);
    const C = cols || ['#5cae3e', '#7cc84c', '#a6dc5a', '#d4e86a'];
    for (const [lx, ly, an, v] of leaves) { const L = W * (.1 + v * .05); x.save(); x.translate(lx, ly); x.rotate(an); const lf = () => { x.beginPath(); x.arc(-L * .3, 0, L * .55, 0, TAU); x.arc(L * .3, -L * .1, L * .5, 0, TAU); }; lf(); x.fillStyle = INK; x.save(); x.scale(1.06, 1.08); lf(); x.fill(); x.restore(); lf(); x.fillStyle = C[(v * C.length) | 0]; x.fill(); x.restore(); }
  });
}
export function stone(wm, seed, col = '#b8bccb', shd = '#9096a8') { return cut(wm, wm * .55, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, H); x.bezierCurveTo(W * .02, H * .3, W * .3, 0, W * .55, H * .05); x.bezierCurveTo(W * .85, H * .1, W, H * .5, W, H); x.closePath(); }; crescent(x, p, shd, 26, 18, col); p(); sh(x, null, LW); x.beginPath(); x.ellipse(W * .4, H * .3, W * .1, H * .07, -.3, 0, TAU); x.fillStyle = 'rgba(255,255,255,.35)'; x.fill(); void seed; }); }
export function tuft(hm, seed, col = '#5cbf48') { return cut(hm * 1.4, hm, (x, W, H) => { const R = mulberry(seed); for (let i = 0; i < 7; i++) { const bx = W * (.15 + i * .12), lean = (R() - .5) * W * .3; x.beginPath(); x.moveTo(bx - 14, H); x.quadraticCurveTo(bx + lean * .4, H * .5, bx + lean, H * (.05 + R() * .3)); x.quadraticCurveTo(bx + lean * .2, H * .55, bx + 14, H); x.closePath(); sh(x, i % 2 ? col : '#8fd15a', LW2); } }, { border: 10 }); }
export function wave(wm, hm, seed) { return cut(wm, hm, (x, W, H) => { const n = 6, p = () => { x.beginPath(); x.moveTo(0, H + 30); x.lineTo(0, H * .5); for (let i = 0; i < n; i++) { const x0 = W * i / n, x1 = W * (i + 1) / n; x.bezierCurveTo(x0 + (x1 - x0) * .3, H * .05, x0 + (x1 - x0) * .7, H * .05, x1, H * .5); } x.lineTo(W, H + 30); x.closePath(); }; crescent(x, p, '#2fa8c8', 0, -26, '#6fd0ea'); p(); sh(x, null, LW); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 8; x.lineCap = 'round'; for (let i = 0; i < n; i++) { const x0 = W * i / n, x1 = W * (i + 1) / n; x.beginPath(); x.moveTo(x0 + (x1 - x0) * .25, H * .34); x.quadraticCurveTo(x0 + (x1 - x0) * .5, H * .16, x0 + (x1 - x0) * .75, H * .34); x.stroke(); } void seed; }, { ay: 1 }); }
export function boat(wm) {   // a little red rowboat, side view
  return cut(wm, wm * .34, (x, W, H) => {
    const hull = () => { x.beginPath(); x.moveTo(0, H * .2); x.lineTo(W, H * .1); x.quadraticCurveTo(W * .9, H, W * .62, H); x.lineTo(W * .2, H); x.quadraticCurveTo(W * .04, H * .9, 0, H * .2); x.closePath(); };
    crescent(x, hull, '#c9332a', 30, -20, '#ef4b3c'); hull(); sh(x, null, LW);
    rr(x, -W * .01, H * .08, W * 1.02, H * .16, 12); sh(x, '#fff1cf', LW2 + 1);
    x.fillStyle = '#ffd23f'; x.font = `700 ${H * .26}px Fredoka`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineWidth = 8; x.strokeStyle = INK; x.strokeText('PUDDLE', W * .48, H * .58); x.fillText('PUDDLE', W * .48, H * .58);
  });
}
export function oar(hm) { return cut(hm * .2, hm, (x, W, H) => { rr(x, W * .42, 0, W * .16, H * .72, 8); sh(x, '#d9a066', LW2 + 1); x.beginPath(); x.ellipse(W * .5, H * .84, W * .36, H * .15, 0, 0, TAU); sh(x, '#d9a066', LW2 + 1); }, { border: 10, ay: .1 }); }
export function bigUmbrella(wm) {   // the great green umbrella (lying over the boat), canopy only + handle
  return cut(wm, wm * .5, (x, W, H) => {
    const can = () => { x.beginPath(); x.moveTo(0, H); x.quadraticCurveTo(W * .04, H * .05, W * .5, H * .02); x.quadraticCurveTo(W * .96, H * .05, W, H); for (let i = 0; i < 6; i++) x.quadraticCurveTo(W * (1 - (i + .5) / 6), H * .86, W * (1 - (i + 1) / 6), H); x.closePath(); };
    x.save(); can(); x.clip(); for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(W * .5, 0); x.lineTo(W * i / 6, H); x.lineTo(W * (i + 1) / 6, H); x.closePath(); x.fillStyle = i % 2 ? '#3fae5a' : '#5fd07a'; x.fill(); } x.restore();
    can(); sh(x, null, LW); x.beginPath(); x.arc(W * .5, H * .02, 16, 0, TAU); sh(x, '#7a4a2a', LW2);
    x.strokeStyle = 'rgba(255,255,255,.6)'; x.lineWidth = 10; x.lineCap = 'round'; x.beginPath(); x.moveTo(W * .3, H * .25); x.quadraticCurveTo(W * .4, H * .12, W * .5, H * .1); x.stroke();
  });
}
export function ribbon(wm) {   // a bright ribbon with a bow, strung across the bridge entrance
  return cut(wm, wm * .4, (x, W, H) => {
    x.beginPath(); x.moveTo(0, H * .45); x.quadraticCurveTo(W * .5, H * .6, W, H * .45); x.lineTo(W, H * .6); x.quadraticCurveTo(W * .5, H * .75, 0, H * .6); x.closePath(); sh(x, '#ff3d6e', LW2 + 1);
    x.save(); x.translate(W * .5, H * .55); for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(s * W * .12, -H * .5, s * W * .16, -H * .05); x.quadraticCurveTo(s * W * .12, H * .3, 0, 0); x.closePath(); sh(x, '#ff5f8a', LW2 + 1); }
    for (const s of [-1, 1]) { x.beginPath(); x.moveTo(0, 0); x.lineTo(s * W * .06, H * .42); x.lineTo(s * W * .1, H * .36); x.closePath(); sh(x, '#ff3d6e', LW2); } x.beginPath(); x.arc(0, 0, H * .09, 0, TAU); sh(x, '#d92a58', LW2); x.restore();
  }, { border: 10 });
}
export function table(wm) {   // party table with a pink cloth, gifts and lemonade
  return cut(wm, wm * .55, (x, W, H) => {
    for (const lx of [.12, .85]) { rr(x, W * lx, H * .5, W * .04, H * .5, 6); sh(x, '#b07a44', LW2 + 1); }
    x.beginPath(); x.moveTo(0, H * .42); x.lineTo(W, H * .42); x.lineTo(W * .98, H * .7); for (let i = 0; i < 8; i++) x.quadraticCurveTo(W * (.98 - (i + .5) * .12), H * .78, W * (.98 - (i + 1) * .12), H * .7); x.lineTo(0, H * .42); x.closePath(); sh(x, '#ffd1e8', LW);
    x.fillStyle = '#ff8fc0'; for (let i = 0; i < 10; i++) { x.beginPath(); x.arc(W * (.06 + i * .1), H * .55, 8, 0, TAU); x.fill(); }
    rr(x, W * .05, H * .14, W * .16, H * .28, 10); sh(x, '#5ac8ff', LW2 + 1); rr(x, W * .12, H * .14, W * .03, H * .28, 2); x.fillStyle = '#ffd23f'; x.fill(); rr(x, W * .05, H * .24, W * .16, H * .04, 2); x.fill();
    rr(x, W * .76, H * .2, W * .1, H * .22, 10); sh(x, '#fff36a', LW2 + 1); x.beginPath(); x.ellipse(W * .81, H * .2, W * .05, H * .03, 0, 0, TAU); sh(x, '#ffe066', 4);
    rr(x, W * .88, H * .26, W * .08, H * .16, 8); sh(x, '#9b6bff', LW2 + 1);
  });
}
export function balloons(hm, seed) { return cut(hm * .55, hm, (x, W, H) => { const R = mulberry(seed), cols = ['#ff4f6d', '#5ac8ff', '#ffd23f', '#7ee07a']; for (let i = 0; i < 3; i++) { const bx = W * (.25 + i * .25), by = H * (.15 + R() * .15); x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(bx, by + 60); x.quadraticCurveTo(bx + 20, H * .6, W * .5, H); x.stroke(); x.beginPath(); x.ellipse(bx, by, 56, 68, 0, 0, TAU); sh(x, cols[(seed + i) % 4], LW2 + 1); x.beginPath(); x.ellipse(bx - 18, by - 24, 12, 18, -.4, 0, TAU); x.fillStyle = 'rgba(255,255,255,.6)'; x.fill(); } }, { border: 10 }); }
export function toolbox(wm) { return cut(wm, wm * .55, (x, W, H) => { rr(x, 0, H * .3, W, H * .7, 14); sh(x, '#ff5a3c', LW); x.strokeStyle = INK; x.lineWidth = 12; x.beginPath(); x.moveTo(W * .3, H * .3); x.quadraticCurveTo(W * .5, -H * .05, W * .7, H * .3); x.stroke(); rr(x, W * .4, H * .5, W * .2, H * .12, 6); sh(x, '#ffd23f', LW2); }); }
export function cakeProp(wm) { return cut(wm, wm * .85, (x, W, H) => drawCake(x, W * .5, H * .86, W / 330, {}), { border: 12 }); }
export function miniBridge(wm) {   // the bridge seen far upstream (background card on the river spread)
  return cut(wm, wm * .32, (x, W, H) => {
    rr(x, 0, H * .55, W, H * .16, 8); sh(x, PAL.wood, LW2 + 1); x.strokeStyle = PAL.woodS; x.lineWidth = 4; for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(W * i / 12, H * .56); x.lineTo(W * i / 12, H * .7); x.stroke(); }
    for (const px of [.02, .34, .66, .95]) { rr(x, W * px, H * .05, W * .035, H * .78, 6); sh(x, PAL.wood, LW2 + 1); }
    x.strokeStyle = INK; x.lineWidth = 7; x.beginPath(); x.moveTo(W * .04, H * .12); x.quadraticCurveTo(W * .2, H * .35, W * .36, H * .12); x.quadraticCurveTo(W * .52, H * .35, W * .68, H * .12); x.quadraticCurveTo(W * .84, H * .35, W * .97, H * .12); x.stroke(); x.strokeStyle = PAL.rope; x.lineWidth = 4; x.stroke();
  });
}
export function ringMark(wm) { return cut(wm, wm, (x, W, H) => { x.beginPath(); x.ellipse(W / 2, H / 2, W * .44, H * .44, 0, 0, TAU); x.lineWidth = W * .06; x.strokeStyle = '#ffffff'; x.stroke(); }, { border: 0, ay: .5, grain: false }); }
export function peaProp(rm) { return cut(rm * 2, rm * 2, (x, W, H) => { x.beginPath(); x.arc(W / 2, H / 2, W * .44, 0, TAU); crescent(x, () => { x.beginPath(); x.arc(W / 2, H / 2, W * .44, 0, TAU); }, PAL.peaS, 6, 6, PAL.pea); x.beginPath(); x.arc(W / 2, H / 2, W * .44, 0, TAU); sh(x, null, LW2); }, { border: 8, ay: .5 }); }
export function sliceProp(wm) { return cut(wm, wm * .7, (x, W, H) => drawSlice(x, W * .5, H * .6, W / 140), { border: 8, ay: .5 }); }
export function berryProp(wm) { return cut(wm, wm, (x, W, H) => drawBerry(x, W * .5, H * .5, W / 80), { border: 8, ay: .5 }); }
export function bumpWord(hm, text, col = '#ffd23f') { return cut(hm * .45 * text.length, hm, (x, W, H) => { x.font = `${H * .95}px "Lilita One"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 26; x.strokeStyle = INK; x.strokeText(text, W / 2, H * .55); x.fillStyle = col; x.fillText(text, W / 2, H * .55); }, { border: 12, ay: .5 }); }

// ---------- memory pictures (full colour) ----------
export function memoryBridge(w, h) {   // yesterday: Nella trotting over the bridge, three bumps
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.fillStyle = '#7fd3f0'; x.beginPath(); x.ellipse(w * .5, h * .9, w * .45, h * .1, 0, 0, TAU); x.fill();
  rr(x, w * .05, h * .74, w * .9, h * .07, 6); sh(x, PAL.wood, 5); x.strokeStyle = PAL.woodS; x.lineWidth = 3; for (let i = 1; i < 14; i++) { x.beginPath(); x.moveTo(w * (.05 + i * .064), h * .745); x.lineTo(w * (.05 + i * .064), h * .805); x.stroke(); }
  const n = cv(NELLA.W * RES, NELLA.H * RES); drawNella(n.getContext('2d'), { eyes: 'happy', mouth: 'grin', walk: 1.2, stride: 1, trunk: TRUNK.up });
  const s = h * .5 / NELLA.BH; x.drawImage(n, w * .47 - NELLA.W * s / 2, h * .76 - NELLA.G * s, NELLA.W * s, NELLA.H * s);
  // three words in one spaced row along the top, clear of each other and of Nella's head (2026-11-23: they overlapped and sat on her head)
  x.font = `${h * .12}px "Lilita One"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  [[.2, .12], [.5, .12], [.8, .12]].forEach(([u, v]) => { x.lineWidth = 9; x.strokeStyle = INK; x.strokeText('bump', w * u, h * v); x.fillStyle = '#ffd23f'; x.fillText('bump', w * u, h * v); });
  return c;
}
export function memoryBoat(w, h) {   // yesterday: the little red boat by the bank
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.fillStyle = '#7fd3f0'; x.beginPath(); x.ellipse(w * .5, h * .78, w * .46, h * .2, 0, 0, TAU); x.fill();
  x.fillStyle = '#8fd06a'; x.beginPath(); x.ellipse(w * .12, h * .8, w * .2, h * .16, 0, 0, TAU); x.fill();
  const b = boat(.06); x.drawImage(b.c, w * .25, h * .42, w * .55, w * .55 * b.c.height / b.c.width);
  return c;
}
// ---------- the cover medallion: Nella standing on her bridge ----------
export function coverIcon(x, cx, cy, r) {
  x.save(); x.fillStyle = '#5fc8e8'; x.beginPath(); x.ellipse(cx, cy + r * .62, r * .95, r * .18, 0, 0, TAU); x.fill();
  rr(x, cx - r * .9, cy + r * .42, r * 1.8, r * .14, 10); x.fillStyle = PAL.wood; x.fill(); x.lineWidth = 10; x.strokeStyle = PAL.woodD; x.stroke();
  for (let i = 1; i < 12; i++) { x.beginPath(); x.moveTo(cx - r * .9 + i * r * .15, cy + r * .43); x.lineTo(cx - r * .9 + i * r * .15, cy + r * .55); x.lineWidth = 5; x.stroke(); }
  x.restore();
  const c = cv(NELLA.W * RES, NELLA.H * RES); drawNella(c.getContext('2d'), { eyes: 'open', mouth: 'smile', trunk: TRUNK.up, brow: 'up' });
  const s = r * 1.5 / NELLA.BW; x.drawImage(c, cx - (NELLA.W * NELLA.AX) * s, cy + r * .46 - NELLA.G * s, NELLA.W * s, NELLA.H * s);
}
export function closedUmbrella(hm) {   // Duck's red umbrella, closed, crook handle at the top (it hooks over a trunk tip); anchor = the crook
  return cut(hm * .3, hm, (x, W, H) => {
    x.lineCap = 'round'; x.strokeStyle = INK; x.lineWidth = 22; x.beginPath(); x.arc(W * .32, H * .1, W * .2, Math.PI, TAU); x.lineTo(W * .52, H * .3); x.stroke(); x.strokeStyle = '#7a4a2a'; x.lineWidth = 11; x.stroke();
    x.beginPath(); x.moveTo(W * .52, H * .28); x.lineTo(W * .78, H * .42); x.lineTo(W * .56, H * .98); x.lineTo(W * .48, H * .98); x.lineTo(W * .26, H * .42); x.closePath(); sh(x, '#ff4f4f', LW2 + 1);
    x.strokeStyle = '#ffd23f'; x.lineWidth = 8; x.beginPath(); x.moveTo(W * .52, H * .34); x.lineTo(W * .52, H * .9); x.stroke();
  }, { ay: .08, ax: .32, border: 10 });
}
