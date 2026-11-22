// The Little Elephant Who Followed Mum's Footprints — paper-cut characters and props (Canvas2D, paper-popup grammar:
// dark-brown ink, one hard crescent of shade, white cut border via finishCut). Drawn in code (not traced PNGs) so every
// character can act: walk, trunk, ears, blink, talk. Characters are drawn in base pixels; canvases are RES times bigger.
import { mulberry, TAU, clamp, lerp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, smoothClosed, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, PPM, LW, LW2 } from '../engine/props.js';

export const PAL = {
  pip: '#9fcbef', pipS: '#78a9d6', pipL: '#c9e4fa', ear: '#ffb3c4',
  mum: '#a9a8dc', mumS: '#8584bd', mumL: '#cfcef0',
  nail: '#fff4dc', scarf: '#ef4b3c', scarfS: '#c8332a',
  shell: '#f2a43a', shellS: '#d17f22', shellL: '#ffd27a', turtle: '#8fd16a', turtleS: '#6cb24c',
  hippo: '#f2a0bf', hippoS: '#d97ea1', hippoL: '#ffd0e0',
  duck: '#c98a4b', duckS: '#a86a33', bill: '#ff9a2e', billS: '#e07a12',
  blush: 'rgba(255,110,130,.42)', mouthIn: '#8a2a2a', tongue: '#ef6f6f',
};
function finish(x, bw, bh, fn, border = 16) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.drawImage(finishCut(W, border * RES, { grainA: .6 }), 0, 0);
}

// ---------- shared face bits ----------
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
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.35, rx * .7, ry * .55, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') { x.beginPath(); x.moveTo(mx - w, my - w * .1); x.quadraticCurveTo(mx, my + w * .7, mx + w, my - w * .1); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'flat') { x.beginPath(); x.moveTo(mx - w * .7, my + w * .1); x.lineTo(mx + w * .7, my + w * .1); x.lineWidth = 8 * s; x.stroke(); }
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
// a tapered tube along a cubic curve (trunks, necks): ink pass, colour pass, then wrinkles
function tube(a, P0, P1, P2, P3, r0, r1, col, wr = 5) {
  const pts = [];
  for (let i = 0; i <= 48; i++) { const u = i / 48, v = 1 - u; pts.push([v * v * v * P0[0] + 3 * v * v * u * P1[0] + 3 * v * u * u * P2[0] + u * u * u * P3[0], v * v * v * P0[1] + 3 * v * v * u * P1[1] + 3 * v * u * u * P2[1] + u * u * u * P3[1], lerp(r0, r1, u)]); }
  for (const [px, py, r] of pts) { a.beginPath(); a.arc(px, py, r + LW * .55, 0, TAU); a.fillStyle = INK; a.fill(); }
  for (const [px, py, r] of pts) { a.beginPath(); a.arc(px, py, r, 0, TAU); a.fillStyle = col; a.fill(); }
  a.strokeStyle = 'rgba(58,42,36,.45)'; a.lineWidth = 4; a.lineCap = 'round';
  for (let k = 1; k <= wr; k++) { const i = Math.round(48 * (.25 + k * .12)); if (i >= 47) break; const [px, py, r] = pts[i], [qx, qy] = pts[i + 1], d = Math.atan2(qy - py, qx - px) + Math.PI / 2; a.beginPath(); a.moveTo(px + Math.cos(d) * r * .7, py + Math.sin(d) * r * .7); a.quadraticCurveTo(px + Math.cos(d - .6) * r * .2, py + Math.sin(d - .6) * r * .2, px - Math.cos(d) * r * .55, py - Math.sin(d) * r * .55); a.stroke(); }
  return pts;
}

// ============ Pip and Mum (one elephant drawer, two builds) ============
// side view facing right, head turned three-quarters to us. Trunk shapes are offsets from the trunk root: [c1, c2, tip].
export const TRUNK = {
  down: [[50, 120], [90, 250], [150, 220]],
  up: [[120, -10], [210, -110], [240, -240]],
  hold: [[110, 70], [220, 80], [280, 10]],
  sniff: [[110, 20], [180, -10], [230, -40]],
  push: [[30, 110], [40, 200], [90, 230]],
  curl: [[60, 90], [140, 120], [110, 40]],
  slide: [[120, 160], [260, 300], [390, 400]],
  lift: [[90, 40], [180, -20], [250, -60]],
  toe: [[40, 130], [70, 260], [120, 300]],
};
const lerpT = (A, B, k) => A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
export const trunkMix = (a, b, k) => lerpT(TRUNK[a], TRUNK[b], clamp(k));
const ELE = {
  pip: { W: 1150, H: 980, G: 940, col: PAL.pip, sh: PAL.pipS, lt: PAL.pipL, body: [440, 660, 245, 180], head: [720, 430, 220], legs: [305, 385, 560, 640], legW: 118, legTop: 720,
    earN: [535, 440, 175, 215], earF: [890, 400, 95, 150], eyes: [[650, 400], [800, 392]], er: [30, 43], root: [745, 545], tr: [54, 26], mouth: [668, 530], tail: [200, 620], s: 1 },
  mum: { W: 1500, H: 1120, G: 1080, col: PAL.mum, sh: PAL.mumS, lt: PAL.mumL, body: [560, 730, 340, 235], head: [930, 450, 235], legs: [365, 465, 730, 820], legW: 145, legTop: 810,
    earN: [735, 470, 200, 245], earF: [1110, 410, 105, 165], eyes: [[862, 418], [1012, 410]], er: [28, 40], root: [957, 568], tr: [62, 30], mouth: [878, 556], tail: [230, 660], s: 1.15 },
};
ELE.pip.PR = 380; ELE.pip.PT = 320; ELE.mum.PR = 120; ELE.mum.PT = 120;
// W/H/G = the padded card; BW/BH = the drawing's own box; AX = the old centre anchor as a fraction of the padded width
const card = E => ({ W: E.W + E.PR, H: E.H + E.PT, G: E.G + E.PT, BW: E.W, BH: E.H, AX: (E.W / 2) / (E.W + E.PR), PT: E.PT });
export const PIP = card(ELE.pip), MUM = card(ELE.mum);
function drawEle(x, E, p, mum) {
  finish(x, E.W + E.PR, E.H + E.PT, a => {
    a.translate(0, E.PT);
    const { walk = 0, stride = 0, ears = 0 } = p, s = E.s, [bx, by, brx, bry] = E.body, [hx, hy, hr] = E.head, G = E.G;
    a.lineCap = 'round'; a.lineJoin = 'round';
    // tail
    const [tx, ty] = E.tail, sw = Math.sin(p.tailT || 0) * 30;
    a.beginPath(); a.moveTo(tx + 40, ty - 20); a.quadraticCurveTo(tx - 30, ty + 30, tx - 20 + sw * .4, ty + 120); a.lineWidth = 22 * s; a.strokeStyle = INK; a.stroke(); a.lineWidth = 11 * s; a.strokeStyle = E.sh; a.stroke();
    a.beginPath(); a.ellipse(tx - 20 + sw * .4, ty + 140, 18 * s, 30 * s, sw * .006, 0, TAU); sh(a, '#6d5a66', LW2);
    // legs: far pair first (darker), near pair after the body
    const leg = (lx, far, ph) => {
      const swing = Math.sin(walk + ph) * stride, lift = Math.max(0, -Math.cos(walk + ph)) * stride * 28;
      a.save(); a.translate(lx, E.legTop); a.rotate(swing * .28);
      const L = G - E.legTop - lift * Math.cos(swing * .28), w = E.legW;
      a.beginPath(); a.moveTo(-w * .44, -40); a.lineTo(w * .44, -40); a.quadraticCurveTo(w * .5, L * .6, w * .55, L - 6); a.quadraticCurveTo(0, L + 10, -w * .55, L - 6); a.quadraticCurveTo(-w * .5, L * .6, -w * .44, -40); a.closePath(); sh(a, far ? E.sh : E.col, LW);
      a.beginPath(); a.ellipse(0, L - 8, w * .55, 16 * s, 0, 0, TAU); sh(a, far ? E.sh : E.lt, LW2);
      if (!far) for (let k = -1; k <= 1; k++) { a.beginPath(); a.ellipse(k * w * .27, L - 14, w * .1, 12 * s, 0, Math.PI, TAU); a.closePath(); sh(a, PAL.nail, 3.5); }
      a.restore();
    };
    leg(E.legs[0], true, Math.PI); leg(E.legs[2], true, 0); leg(E.legs[1], false, 0); leg(E.legs[3], false, Math.PI);
    // far ear peeks behind the head (opens out when the ears spread)
    const [fx, fy, frx, fry] = E.earF;
    a.save(); a.translate(fx + ears * 70 * s, fy - ears * 10); a.rotate(.25 + ears * .35); a.beginPath(); a.ellipse(0, 0, frx * (1 + ears * .7), fry * (1 + ears * .25), 0, 0, TAU); sh(a, E.col, LW);
    a.beginPath(); a.ellipse(-8, 6, frx * (1 + ears * .7) * .66, fry * (1 + ears * .25) * .7, 0, 0, TAU); a.fillStyle = PAL.ear; a.fill(); a.restore();
    // body
    const body = () => blob(a, bx, by, brx, bry, .025, mum ? 4 : 2);
    crescent(a, body, E.sh, 34, 0, E.col); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(bx + brx * .15, by + bry * .55, brx * .55, bry * .25, 0, 0, TAU); a.fillStyle = 'rgba(255,255,255,.18)'; a.fill();
    // near ear: a big flap on the left of the head
    const [ex, ey, erx, ery] = E.earN, eo = ears;
    a.save(); a.translate(ex - eo * 85 * s, ey - eo * 25); a.rotate(-.12 - eo * .4); const ERX = erx * (1 + eo * .25), ERY = ery * (1 + eo * .12);
    const earP = () => { a.beginPath(); a.ellipse(0, 0, ERX, ERY, 0, 0, TAU); };
    crescent(a, earP, E.sh, 20, 16, E.col); earP(); sh(a, null, LW);
    a.beginPath(); a.ellipse(-12, 10, ERX * .66, ERY * .7, 0, 0, TAU); a.fillStyle = PAL.ear; a.fill(); a.restore();
    // duckling peeking from under Mum's ear (story beat), drawn under the ear's lower edge
    if (mum && p.peek > .01) drawPeek(a, ex - 90, ey + ery * .78 - 6, p.peek);
    // head
    const head = () => blob(a, hx, hy, hr * 1.04, hr, .02, mum ? 9 : 7);
    crescent(a, head, E.sh, 24, 20, E.col); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(hx - hr * .35, hy - hr * .5, hr * .3, hr * .16, -.4, 0, TAU); a.fillStyle = 'rgba(255,255,255,.28)'; a.fill();
    if (mum) {   // hibiscus behind the ear
      const fx2 = hx - hr * .62, fy2 = hy - hr * .78; for (let i = 0; i < 5; i++) { const an = i / 5 * TAU - Math.PI / 2; a.beginPath(); a.ellipse(fx2 + Math.cos(an) * 46, fy2 + Math.sin(an) * 46, 44, 32, an, 0, TAU); sh(a, '#ff5470', LW2); }
      a.beginPath(); a.arc(fx2, fy2, 22, 0, TAU); sh(a, '#ffd23f', LW2); a.strokeStyle = '#d23356'; a.lineWidth = 5; a.beginPath(); a.moveTo(fx2, fy2); a.lineTo(fx2 + 26, fy2 - 34); a.stroke();
    } else {   // a wisp of hair
      a.strokeStyle = INK; a.lineWidth = 9; for (const [dx, dy] of [[-30, -10], [0, -22], [28, -8]]) { a.beginPath(); a.moveTo(hx + dx, hy - hr + 8); a.quadraticCurveTo(hx + dx - 10, hy - hr - 30 + dy, hx + dx + 16, hy - hr - 40 + dy); a.stroke(); }
    }
    // cheeks, eyes, brows
    a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(E.eyes[0][0] - 30, E.eyes[0][1] + 75, 34 * s, 20 * s, 0, 0, TAU); a.ellipse(E.eyes[1][0] + 52, E.eyes[1][1] + 72, 26 * s, 17 * s, 0, 0, TAU); a.fill();
    const ep = { ...p }; eye(a, E.eyes[0][0], E.eyes[0][1], E.er[0], E.er[1], ep, s); eye(a, E.eyes[1][0], E.eyes[1][1], E.er[0] * .9, E.er[1] * .95, ep, s);
    if (mum && (p.eyes || 'open') !== 'closed' && (p.blink || 0) < .85 && p.eyes !== 'happy') { lashes(a, E.eyes[0][0], E.eyes[0][1], E.er[0], E.er[1], s); }
    brows(a, (E.eyes[0][0] + E.eyes[1][0]) / 2, E.eyes[0][1], p.brow, 55 * s, 62 * s, 26 * s, s * .8);
    mouth(a, E.mouth[0], E.mouth[1], 30 * s, p, s * .9);
    // scarf (Pip's red bandana, as on the thumbnails)
    if (!mum) {
      const sc = () => { a.beginPath(); a.moveTo(560, 575); a.quadraticCurveTo(680, 640, 820, 600); a.lineTo(812, 640); a.quadraticCurveTo(680, 690, 552, 618); a.closePath(); };
      crescent(a, sc, PAL.scarfS, 0, -14, PAL.scarf); sc(); sh(a, null, LW2 + 1);
      a.beginPath(); a.moveTo(640, 640); a.lineTo(720, 652); a.lineTo(668, 748); a.closePath(); sh(a, PAL.scarf, LW2 + 1);
      a.fillStyle = '#fff4e0'; for (const [dx, dy] of [[600, 605], [690, 628], [770, 615], [676, 690]]) { a.beginPath(); a.arc(dx, dy, 7, 0, TAU); a.fill(); }
    }
    // trunk
    const T = p.trunk || TRUNK.down, R = E.root, k = mum ? 1.12 : 1;
    const P1 = [R[0] + T[0][0] * k, R[1] + T[0][1] * k], P2 = [R[0] + T[1][0] * k, R[1] + T[1][1] * k], P3 = [R[0] + T[2][0] * k, R[1] + T[2][1] * k];
    const pts = tube(a, [R[0] - 10, R[1] - 38], P1, P2, P3, E.tr[0], E.tr[1], E.col);
    const tip = pts[pts.length - 1], pre = pts[pts.length - 3], ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0]);
    a.beginPath(); a.ellipse(tip[0] + Math.cos(ang) * 4, tip[1] + Math.sin(ang) * 4, E.tr[1] * .55, E.tr[1] * .9, ang, 0, TAU); a.fillStyle = '#5b4f66'; a.fill();
    if (p.holdLeaf) drawHeldLeaf(a, tip[0] + Math.cos(ang) * 18, tip[1] + Math.sin(ang) * 18, ang, p.holdLeaf);
    // the trunk tip in base px, for main.js anchors (last drawn pose)
    drawEle.tip = [tip[0], tip[1]];
  });
}
// the leaf rubbing, held by its stem at the trunk tip
function drawHeldLeaf(a, x0, y0, ang, k) {
  a.save(); a.translate(x0, y0); a.rotate(.45); a.scale(k, k);
  a.strokeStyle = INK; a.lineWidth = 8; a.beginPath(); a.moveTo(0, 0); a.lineTo(0, -50); a.stroke(); a.strokeStyle = '#8a6a3a'; a.lineWidth = 4; a.stroke();
  const lf = () => { a.beginPath(); a.moveTo(0, -46); a.bezierCurveTo(-120, -80, -110, -250, 0, -300); a.bezierCurveTo(110, -250, 120, -80, 0, -46); a.closePath(); };
  crescent(a, lf, '#d9a24e', 16, 0, '#f2c46a'); lf(); sh(a, null, LW2 + 1);
  a.strokeStyle = 'rgba(140,100,50,.6)'; a.lineWidth = 3; a.beginPath(); a.moveTo(0, -50); a.lineTo(0, -290); a.stroke();
  crescents(a, 0, -175, 46, '#4a2410', 1, true);
  a.restore();
}
// three toenail crescents (the clue), centred at cx,cy, each r wide
export function crescents(a, cx, cy, r, col = '#5a3a22', k = 1, row = false) {
  for (let i = 0; i < 3; i++) { if (k <= i / 3) continue; const o = clamp((k - i / 3) * 3); const px = cx + (i - 1) * r * (row ? 1.15 : 1.35), py = cy + (i === 1 && !row ? -r * .25 : 0); a.save(); a.globalAlpha = o;
    const R = r * .62; a.beginPath(); a.arc(px, py, R, Math.PI, TAU); a.arc(px, py + R * .62, R * .78, -.32, Math.PI + .32, true); a.closePath(); a.fillStyle = col; a.fill(); a.restore(); }
}
function drawPeek(a, x0, y0, k) {   // a duckling's head and bill poking out
  a.save(); a.translate(x0, y0 + (1 - k) * 40); a.beginPath(); a.ellipse(0, 0, 46, 40, 0, 0, TAU); sh(a, '#ffe34d', LW2);
  a.beginPath(); a.moveTo(34, -2); a.quadraticCurveTo(84, 0, 80, 14); a.quadraticCurveTo(56, 22, 30, 14); a.closePath(); sh(a, PAL.bill, LW2);
  eye(a, 12, -10, 9, 13, { eyes: k > .9 ? 'open' : 'open' }, .5); a.restore();
}
export const drawPip = (x, p = {}) => drawEle(x, ELE.pip, p, false);
export const drawMum = (x, p = {}) => drawEle(x, ELE.mum, p, true);
const PTp = ELE.pip.PT, PTm = ELE.mum.PT;   // points below are in padded-card pixels
export const PIP_PTS = { face: [720, 430 + PTp], r: 230, top: [720, 200 + PTp] };
export const MUM_PTS = { face: [930, 450 + PTm], r: 240, back: [560, 480 + PTm], ear: [690, 640 + PTm], top: [930, 210 + PTm], dy: PTm };
export const trunkTip = (E, p) => { const T = p.trunk || TRUNK.down, R = ELE[E].root, k = E === 'mum' ? 1.12 : 1; return [R[0] + T[2][0] * k, R[1] + T[2][1] * k + ELE[E].PT]; };

// ============ Tortoise (side view, facing right) ============
export const TORT = { W: 820, H: 560, G: 525 };
export function drawTortoise(x, p = {}) {
  finish(x, TORT.W, TORT.H, a => {
    const { walk = 0, stride = 0, sleep = 0, rub = 0, wade = 0, fly = 0 } = p, G = TORT.G;
    a.lineCap = 'round'; a.lineJoin = 'round';
    const leg = (lx, far, ph) => { const sw = Math.sin(walk + ph) * stride, lift = Math.max(0, -Math.cos(walk + ph)) * stride * 18 + fly * 30; a.save(); a.translate(lx, 400); a.rotate(sw * .35 + fly * (lx > 400 ? -.9 : .9)); rr(a, -34, -20, 68, G - 400 - lift + 20, 30); sh(a, far ? PAL.turtleS : PAL.turtle, LW); a.restore(); };
    leg(230, true, Math.PI); leg(500, true, 0);
    // tail
    a.beginPath(); a.moveTo(150, 390); a.quadraticCurveTo(90, 400, 70, 430); a.lineWidth = 30; a.strokeStyle = INK; a.stroke(); a.lineWidth = 16; a.strokeStyle = PAL.turtle; a.stroke();
    // head + neck (sleep tucks it low; rub stretches it towards the leaf)
    const hx = 650 + rub * 10 - sleep * 40, hy = 300 + sleep * 110;
    a.beginPath(); a.moveTo(520, 380); a.quadraticCurveTo(600, 360, hx - 40, hy + 30); a.lineWidth = 92 + LW * 1.1; a.strokeStyle = INK; a.stroke(); a.lineWidth = 92; a.strokeStyle = PAL.turtle; a.stroke();
    const head = () => blob(a, hx, hy, 98, 84, .03, 5); crescent(a, head, PAL.turtleS, 18, 16, PAL.turtle); head(); sh(a, null, LW);
    a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(hx + 30, hy + 32, 24, 14, 0, 0, TAU); a.fill();
    eye(a, hx + 20, hy - 18, 24, 34, { ...p, eyes: sleep > .5 ? 'closed' : p.eyes }, .9);
    brows(a, hx + 20, hy - 18, p.brow, 0, 44, 24, .7);
    a.save(); a.translate(hx + 62, hy + 30); mouth(a, 0, 0, 22, p, .75); a.restore();
    a.beginPath(); a.arc(hx + 92, hy - 4, 4, 0, TAU); a.fillStyle = INK; a.fill();
    // shell
    const shell = () => { a.beginPath(); a.moveTo(120, 400); a.bezierCurveTo(120, 150, 300, 70, 360, 70); a.bezierCurveTo(470, 70, 600, 150, 600, 400); a.closePath(); };
    crescent(a, shell, PAL.shellS, 34, 0, PAL.shell); shell(); sh(a, null, LW + 1);
    a.save(); shell(); a.clip();
    a.strokeStyle = PAL.shellS; a.lineWidth = 7;
    const hex = (cx, cy, r) => { a.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * TAU + Math.PI / 6; a.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r * .8); } a.closePath(); a.fillStyle = PAL.shellL; a.fill(); a.stroke(); };
    hex(360, 200, 70); hex(240, 280, 62); hex(480, 280, 62); hex(360, 340, 56); hex(190, 365, 40); hex(530, 365, 40);
    a.restore();
    rr(a, 100, 385, 520, 48, 24); sh(a, '#ffe08a', LW);
    a.strokeStyle = PAL.shellS; a.lineWidth = 5; for (let i = 1; i < 8; i++) { a.beginPath(); a.moveTo(100 + i * 65, 390); a.lineTo(100 + i * 65, 428); a.stroke(); }
    // near legs
    leg(300, false, 0); leg(560, false, Math.PI);
    // rubbing: the front foot holds a soft twig and moves it back and forth
    if (rub > 0) { const rx = 620 + Math.sin(p.rubT || 0) * 40 * rub; a.save(); a.translate(rx, 470); a.rotate(-.5); rr(a, -10, -110, 20, 150, 10); sh(a, '#b07a44', LW2); a.restore(); a.beginPath(); a.ellipse(rx - 10, 480, 40, 30, 0, 0, TAU); sh(a, PAL.turtle, LW2 + 1); }
    if (wade > 0) {   // water over the feet while crossing the puddle
      a.save(); a.globalAlpha = wade; a.beginPath(); a.moveTo(40, G); a.lineTo(40, 440); for (let i = 0; i <= 12; i++) a.quadraticCurveTo(40 + i * 62 - 31, 420 + (i % 2) * 18, 40 + i * 62, 440); a.lineTo(780, G); a.closePath(); sh(a, '#7fd3f0', LW2);
      a.strokeStyle = '#fff'; a.lineWidth = 6; for (let i = 0; i < 5; i++) { a.beginPath(); a.moveTo(90 + i * 140, 470); a.quadraticCurveTo(120 + i * 140, 460, 150 + i * 140, 470); a.stroke(); } a.restore();
    }
  });
}
export const TORT_PTS = { face: [650, 300], r: 130 };

// ============ the cook: a jolly hippo in an apron and chef's hat (front view) ============
const HP = { L: 170, T: 240 };   // spare room: raised arms and the chef's hat never touch the card edge
export const HIPPO = { W: 860 + 2 * HP.L, H: 1080 + HP.T, G: 1040 + HP.T, BH: 1080, L: HP.L, T: HP.T };
export function drawHippo(x, p = {}) {
  finish(x, HIPPO.W, HIPPO.H, a => {
    a.translate(HP.L, HP.T);
    const { armL = .25, armR = .25 } = p, cx = 430; a.lineCap = 'round'; a.lineJoin = 'round';
    for (const sx of [-1, 1]) { rr(a, cx + sx * 95 - 60, 880, 120, 160, 50); sh(a, PAL.hippo, LW); a.beginPath(); a.ellipse(cx + sx * 95, 1028, 66, 18, 0, 0, TAU); sh(a, PAL.hippoS, LW2); }
    const arm = (sx, ang) => { a.save(); a.translate(cx + sx * 200, 600); a.rotate(-sx * ang); rr(a, -42, -20, 84, 230, 42); sh(a, PAL.hippo, LW); a.beginPath(); a.ellipse(0, 220, 52, 46, 0, 0, TAU); sh(a, PAL.hippoL, LW2 + 1); a.restore(); };
    if (armL <= 1.3) arm(-1, armL); if (armR <= 1.3) arm(1, armR);
    const body = () => blob(a, cx, 720, 245, 255, .02, 3); crescent(a, body, PAL.hippoS, 30, 0, PAL.hippo); body(); sh(a, null, LW + 1);
    // apron with a pocket
    const ap = () => { a.beginPath(); a.moveTo(cx - 150, 560); a.lineTo(cx + 150, 560); a.quadraticCurveTo(cx + 210, 760, cx + 170, 940); a.quadraticCurveTo(cx, 975, cx - 170, 940); a.quadraticCurveTo(cx - 210, 760, cx - 150, 560); a.closePath(); };
    crescent(a, ap, '#e6e0d4', 18, 0, '#fffdf6'); ap(); sh(a, null, LW2 + 1);
    rr(a, cx - 70, 760, 140, 90, 20); sh(a, '#ffe9a8', LW2); a.strokeStyle = PAL.scarf; a.lineWidth = 6; a.beginPath(); a.moveTo(cx - 70, 780); a.lineTo(cx + 70, 780); a.stroke();
    // head
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 150, 230, 42, 36, sx * .3, 0, TAU); sh(a, PAL.hippo, LW); a.beginPath(); a.ellipse(cx + sx * 150, 232, 22, 18, sx * .3, 0, TAU); a.fillStyle = PAL.hippoS; a.fill(); }
    const head = () => blob(a, cx, 340, 200, 160, .02, 6); crescent(a, head, PAL.hippoS, 20, 16, PAL.hippo); head(); sh(a, null, LW + 1);
    const muz = () => blob(a, cx, 455, 215, 120, .02, 8); crescent(a, muz, PAL.hippoS, 20, 18, PAL.hippoL); muz(); sh(a, null, LW);
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 70, 405, 16, 22, sx * .3, 0, TAU); a.fillStyle = INK; a.fill(); }
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 160, 470, 34, 20, 0, 0, TAU); a.fill(); }
    eye(a, cx - 80, 300, 26, 36, p, .9); eye(a, cx + 80, 300, 26, 36, p, .9);
    brows(a, cx, 300, p.brow, 80, 52, 30, .9);
    mouth(a, cx, 495, 62, { ...p, mouth: p.mouth || 'smile' }, .9);
    // neckerchief + chef's hat
    a.beginPath(); a.moveTo(cx - 140, 560); a.quadraticCurveTo(cx, 610, cx + 140, 560); a.lineTo(cx + 40, 640); a.lineTo(cx, 690); a.lineTo(cx - 40, 640); a.closePath(); sh(a, PAL.scarf, LW2 + 1);
    a.fillStyle = '#fff'; for (const [dx, dy] of [[-80, 580], [0, 610], [80, 580], [0, 655]]) { a.beginPath(); a.arc(cx + dx, dy, 8, 0, TAU); a.fill(); }
    for (const [dx, dy, r] of [[-88, 118, 72], [88, 118, 72], [0, 78, 92]]) { a.beginPath(); a.arc(cx + dx, dy, r, 0, TAU); sh(a, '#fffdf6', LW); }
    a.fillStyle = '#fffdf6'; a.beginPath(); a.arc(cx - 88, 118, 64, 0, TAU); a.arc(cx + 88, 118, 64, 0, TAU); a.fill(); a.beginPath(); a.arc(cx, 82, 84, 0, TAU); a.fill();
    rr(a, cx - 120, 150, 240, 70, 20); sh(a, '#fffdf6', LW);
    if (armL > 1.3) arm(-1, armL); if (armR > 1.3) arm(1, armR);
  });
}
export const HIPPO_PTS = { face: [430 + HP.L, 380 + HP.T], r: 260 };

// ============ ducks (side view, facing right) ============
export const DUCK = { W: 720, H: 760, G: 725 };
export function drawDuck(x, p = {}) {
  finish(x, DUCK.W, DUCK.H, a => {
    const { flap = 0, quack = 0 } = p; a.lineCap = 'round'; a.lineJoin = 'round';
    for (const dx of [-50, 40]) { a.beginPath(); a.moveTo(300 + dx, 600); a.lineTo(300 + dx, 690); a.lineWidth = 22; a.strokeStyle = INK; a.stroke(); a.lineWidth = 11; a.strokeStyle = PAL.bill; a.stroke();
      a.beginPath(); a.moveTo(300 + dx - 10, 700); a.quadraticCurveTo(300 + dx + 40, 690, 300 + dx + 70, 715); a.lineTo(300 + dx - 30, 718); a.closePath(); sh(a, PAL.bill, LW2); }
    const body = () => { a.beginPath(); a.moveTo(90, 360); a.quadraticCurveTo(140, 420, 200, 410); a.bezierCurveTo(380, 360, 560, 400, 560, 500); a.bezierCurveTo(560, 640, 300, 660, 200, 600); a.bezierCurveTo(120, 550, 110, 470, 90, 360); a.closePath(); };
    crescent(a, body, PAL.duckS, 26, 0, PAL.duck); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(470, 520, 90, 80, 0, 0, TAU); a.fillStyle = '#ffe9c7'; a.fill();
    a.beginPath(); a.moveTo(460, 400); a.quadraticCurveTo(470, 300, 480, 250); a.lineTo(560, 270); a.quadraticCurveTo(560, 380, 540, 440); a.closePath(); sh(a, PAL.duck, 0);
    const head = () => blob(a, 510, 240, 100, 92, .02, 4); crescent(a, head, PAL.duckS, 16, 14, PAL.duck); head(); sh(a, null, LW);
    a.beginPath(); a.moveTo(440, 300); a.quadraticCurveTo(510, 330, 590, 300); a.lineWidth = 16; a.strokeStyle = '#fff6e0'; a.stroke();
    const op = quack * 24; a.beginPath(); a.moveTo(590, 230); a.quadraticCurveTo(680, 225 - op * .3, 690, 248 - op * .5); a.lineTo(596, 262); a.closePath(); sh(a, PAL.bill, LW2 + 1);
    a.beginPath(); a.moveTo(596, 266); a.lineTo(680, 262 + op); a.quadraticCurveTo(650, 290 + op, 592, 284); a.closePath(); sh(a, PAL.billS, LW2 + 1);
    eye(a, 535, 215, 18, 26, p, .7); a.fillStyle = PAL.blush; a.beginPath(); a.ellipse(560, 262, 18, 11, 0, 0, TAU); a.fill();
    a.save(); a.translate(330, 470); a.rotate(-flap * 1.2); const wing = () => { a.beginPath(); a.moveTo(-60, -40); a.bezierCurveTo(60, -80, 190, -20, 170, 40); a.bezierCurveTo(100, 90, -40, 70, -60, -40); a.closePath(); }; crescent(a, wing, '#8c5426', 0, 18, PAL.duckS); wing(); sh(a, null, LW2 + 1);
    a.strokeStyle = '#8c5426'; a.lineWidth = 5; for (const d of [30, 70, 110]) { a.beginPath(); a.moveTo(d, -20); a.quadraticCurveTo(d + 20, 20, d - 10, 50); a.stroke(); } a.restore();
  });
}
export const DUCK_PTS = { face: [520, 240], r: 140 };
export const DUCKLING = { W: 440, H: 440, G: 410 };
const DL = [{ col: '#ffe03d', sh: '#f0b81e' }, { col: '#ffc62e', sh: '#e89d12' }, { col: '#fff07a', sh: '#e8cc3a' }];
export function drawDuckling(x, p = {}) {
  finish(x, DUCKLING.W, DUCKLING.H, a => {
    const v = DL[p.v || 0], { walk = 0, stride = 0, flap = 0, peep = 0 } = p; a.lineCap = 'round'; a.lineJoin = 'round';
    for (const [dx, ph] of [[-30, 0], [30, Math.PI]]) { const lift = Math.max(0, Math.sin(walk + ph)) * stride * 20; a.beginPath(); a.moveTo(190 + dx, 340); a.lineTo(190 + dx, 395 - lift); a.lineWidth = 16; a.strokeStyle = INK; a.stroke(); a.lineWidth = 7; a.strokeStyle = PAL.bill; a.stroke(); a.beginPath(); a.ellipse(200 + dx, 400 - lift, 30, 11, 0, 0, TAU); sh(a, PAL.bill, 4); }
    const body = () => blob(a, 190, 285, 120, 92, .03, 6 + (p.v || 0)); crescent(a, body, v.sh, 20, 0, v.col); body(); sh(a, null, LW);
    const head = () => blob(a, 265, 165, 82, 76, .03, 3 + (p.v || 0)); crescent(a, head, v.sh, 14, 12, v.col); head(); sh(a, null, LW);
    if ((p.v || 0) === 0) { a.strokeStyle = INK; a.lineWidth = 7; for (const [dx, h] of [[-14, 46], [4, 58], [22, 44]]) { a.beginPath(); a.moveTo(250 + dx, 92); a.quadraticCurveTo(240 + dx, 92 - h * .6, 262 + dx, 92 - h); a.stroke(); } }
    if ((p.v || 0) === 2) { a.strokeStyle = INK; a.lineWidth = 7; a.beginPath(); a.arc(262, 78, 18, Math.PI * .6, Math.PI * 2.2); a.stroke(); }
    const op = peep * 14; a.beginPath(); a.moveTo(330, 160); a.quadraticCurveTo(395, 158 - op * .3, 398, 176 - op * .4); a.lineTo(330, 184); a.closePath(); sh(a, PAL.bill, LW2);
    a.beginPath(); a.moveTo(330, 186); a.lineTo(392, 184 + op); a.quadraticCurveTo(370, 204 + op, 328, 198); a.closePath(); sh(a, PAL.billS, LW2);
    eye(a, 290, 150, 13, 19, p, .55);
    a.fillStyle = (p.v || 0) === 1 ? 'rgba(255,90,90,.55)' : PAL.blush; a.beginPath(); a.ellipse(300, 190, 15, 9, 0, 0, TAU); a.fill();
    a.save(); a.translate(160, 270); a.rotate(-flap * 1.4); a.beginPath(); a.ellipse(40, 10, 62, 40, .2, 0, TAU); sh(a, v.sh, LW2 + 1); a.restore();
  }, 14);
}

// ============ props (static paper cut-outs) ============
export function reeds(hm, seed) {
  return cut(hm * .55, hm, (x, W, H) => {
    const R = mulberry(seed);
    for (let i = 0; i < 9; i++) { const bx = W * (.12 + i * .095), top = H * (.05 + R() * .3), lean = (R() - .5) * 60;
      x.beginPath(); x.moveTo(bx, H); x.quadraticCurveTo(bx + lean * .3, (H + top) / 2, bx + lean, top + 60); x.lineWidth = 18; x.strokeStyle = INK; x.stroke(); x.lineWidth = 9; x.strokeStyle = i % 2 ? '#5fae3e' : '#79c24c'; x.stroke();
      if (i % 2 === 0) { rr(x, bx + lean - 18, top, 36, 90, 18); sh(x, '#9a5a2e', LW2); }
      else { x.beginPath(); x.moveTo(bx, H); x.quadraticCurveTo(bx + lean * 1.5, H * .5, bx + lean * 2.4, top + 120); x.lineWidth = 22; x.strokeStyle = INK; x.stroke(); x.lineWidth = 12; x.strokeStyle = '#8fd15a'; x.stroke(); } }
  }, { border: 12 });
}
const POTCOL = [['#d9673a', '#b44c24', '#ffd27a'], ['#c98a4b', '#a86a33', '#3fb6a8'], ['#e0843f', '#bf6524', '#fff1cf'], ['#b8613a', '#924526', '#ffcf3f']];
export function potDown(hm, v = 0) {   // an upside-down clay pot: round belly on top, rim on the ground
  return cut(hm * 1.1, hm, (x, W, H) => {
    const [c, s, d] = POTCOL[v % 4];
    const belly = () => { x.beginPath(); x.moveTo(W * .12, H * .82); x.bezierCurveTo(W * .0, H * .35, W * .25, H * .04, W * .5, H * .04); x.bezierCurveTo(W * .75, H * .04, W * 1.0, H * .35, W * .88, H * .82); x.closePath(); };
    crescent(x, belly, s, 30, 0, c); belly(); sh(x, null, LW);
    x.save(); belly(); x.clip(); x.strokeStyle = d; x.lineWidth = 12; x.beginPath(); for (let i = 0; i <= 10; i++) x.lineTo(W * (.05 + i * .09), H * (.45 + (i % 2) * .1)); x.stroke(); x.restore();
    rr(x, W * .06, H * .8, W * .88, H * .18, 18); sh(x, s, LW);
    x.beginPath(); x.ellipse(W * .36, H * .22, W * .1, H * .05, -.5, 0, TAU); x.fillStyle = 'rgba(255,255,255,.3)'; x.fill();
  });
}
export function potUp(hm, v = 1) {   // the cook's big pot on the fire (open, steaming)
  return cut(hm * 1.2, hm, (x, W, H) => {
    const [c, s, d] = POTCOL[v % 4];
    for (const [px, py, r] of [[W * .2, H * .9, W * .13], [W * .5, H * .93, W * .14], [W * .8, H * .9, W * .13]]) { blob(x, px, py, r, r * .6, .08, Math.round(px)); sh(x, '#9aa3b0', LW2 + 1); }
    for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(W * (.35 + i * .15), H * .92); x.quadraticCurveTo(W * (.3 + i * .15), H * .72, W * (.4 + i * .1), H * .66); x.quadraticCurveTo(W * (.48 + i * .1), H * .75, W * (.42 + i * .15), H * .92); x.closePath(); sh(x, i % 2 ? '#ffd23f' : '#ff7a2e', LW2); }
    const belly = () => { x.beginPath(); x.moveTo(W * .12, H * .2); x.lineTo(W * .88, H * .2); x.bezierCurveTo(W * 1.02, H * .45, W * .85, H * .75, W * .5, H * .75); x.bezierCurveTo(W * .15, H * .75, W * -.02, H * .45, W * .12, H * .2); x.closePath(); };
    crescent(x, belly, s, 30, 0, c); belly(); sh(x, null, LW);
    x.save(); belly(); x.clip(); x.strokeStyle = d; x.lineWidth = 12; x.beginPath(); for (let i = 0; i <= 10; i++) x.lineTo(W * (.05 + i * .09), H * (.4 + (i % 2) * .08)); x.stroke(); x.restore();
    rr(x, W * .08, H * .14, W * .84, H * .1, 14); sh(x, s, LW);
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 12; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(W * (.35 + i * .15), H * .1); x.quadraticCurveTo(W * (.3 + i * .15), 0, W * (.38 + i * .15), -H * .1); x.stroke(); }
  });
}
export function basket(wm) { return cut(wm, wm * .55, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(W * .03, H * .2); x.lineTo(W * .97, H * .2); x.quadraticCurveTo(W * .92, H, W * .5, H); x.quadraticCurveTo(W * .08, H, W * .03, H * .2); x.closePath(); }; crescent(x, p, '#c99a4e', 20, 0, '#e8bf6e'); p(); sh(x, null, LW); x.strokeStyle = '#b4843c'; x.lineWidth = 6; for (let i = 1; i < 4; i++) { x.beginPath(); x.moveTo(W * .08, H * (.2 + i * .2)); x.quadraticCurveTo(W * .5, H * (.3 + i * .2), W * .92, H * (.2 + i * .2)); x.stroke(); } x.beginPath(); x.ellipse(W * .32, H * .12, W * .12, H * .14, 0, 0, TAU); x.ellipse(W * .55, H * .1, W * .12, H * .14, 0, 0, TAU); x.ellipse(W * .74, H * .13, W * .11, H * .13, 0, 0, TAU); sh(x, '#ff6b4a', LW2); }); }
export function leafyTree(hm, seed, o = {}) {   // like the user's scene refs: a brown trunk and big paper leaves
  return cut(hm * .85, hm, (x, W, H) => {
    const R = mulberry(seed), tx = W * .5;
    x.beginPath(); x.moveTo(tx - W * .1, H); x.bezierCurveTo(tx - W * .06, H * .7, tx - W * .1, H * .5, tx - W * .2, H * .38); x.lineTo(tx - W * .1, H * .36); x.quadraticCurveTo(tx, H * .45, tx + W * .03, H * .3); x.lineTo(tx + W * .1, H * .32); x.quadraticCurveTo(tx + W * .08, H * .5, tx + W * .25, H * .4); x.lineTo(tx + W * .27, H * .45); x.bezierCurveTo(tx + W * .1, H * .55, tx + W * .07, H * .75, tx + W * .12, H); x.closePath(); sh(x, '#a8693a', LW);
    x.strokeStyle = '#7d4a24'; x.lineWidth = 6; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(tx - W * .04 + (i % 2) * W * .06, H * (.6 + i * .06)); x.quadraticCurveTo(tx + (i % 2) * W * .04, H * (.63 + i * .06), tx + W * .02 + (i % 2) * W * .05, H * (.66 + i * .06)); x.stroke(); }
    const leaves = [];
    for (let i = 0; i < (o.n ?? 46); i++) { const a = R() * TAU, d = Math.sqrt(R()), lx = tx + Math.cos(a) * d * W * .44, ly = H * .26 + Math.sin(a) * d * H * .22; leaves.push([lx, ly, R() * TAU, R()]); }
    leaves.sort((p, q) => p[1] - q[1]);
    for (const [lx, ly, an, v] of leaves) { const L = W * (.09 + v * .04); x.save(); x.translate(lx, ly); x.rotate(an);
      const lf = () => { x.beginPath(); x.moveTo(-L, 0); x.quadraticCurveTo(0, -L * .55, L, 0); x.quadraticCurveTo(0, L * .55, -L, 0); x.closePath(); };
      const cols = o.cols || ['#3f9a44', '#5cbf48', '#8fd15a', '#c7e05a']; lf(); sh(x, cols[(v * cols.length) | 0], LW2 + 1);
      x.strokeStyle = 'rgba(30,70,30,.45)'; x.lineWidth = 3.5; x.beginPath(); x.moveTo(-L * .85, 0); x.lineTo(L * .85, 0); x.stroke(); x.restore(); }
  });
}
export function hibiscus(wm, hm, seed) {
  return cut(wm, hm, (x, W, H) => {
    const R = mulberry(seed);
    for (let i = 0; i < 14; i++) { const lx = W * (.1 + R() * .8), ly = H * (.35 + R() * .6), an = -Math.PI / 2 + (R() - .5) * 1.6, L = H * (.28 + R() * .15);
      x.save(); x.translate(lx, H); x.rotate(an + Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(L * .3, -L * .5, 0, -L); x.quadraticCurveTo(-L * .3, -L * .5, 0, 0); x.closePath(); sh(x, i % 2 ? '#3f9a44' : '#4fae4c', LW2 + 1); x.restore(); }
    for (let i = 0; i < 4; i++) { const fx = W * (.18 + i * .22 + (R() - .5) * .06), fy = H * (.22 + R() * .3), r = W * .075;
      for (let k = 0; k < 5; k++) { const an = k / 5 * TAU; x.beginPath(); x.ellipse(fx + Math.cos(an) * r * .9, fy + Math.sin(an) * r * .9, r * .85, r * .62, an, 0, TAU); sh(x, i % 2 ? '#ff5a5a' : '#ff3d6e', LW2); }
      x.beginPath(); x.arc(fx, fy, r * .3, 0, TAU); sh(x, '#ffd23f', LW2); }
  });
}
export function tuft(hm, seed, col = '#5cbf48') { return cut(hm * 1.4, hm, (x, W, H) => { const R = mulberry(seed); for (let i = 0; i < 7; i++) { const bx = W * (.15 + i * .12), lean = (R() - .5) * W * .3; x.beginPath(); x.moveTo(bx - 14, H); x.quadraticCurveTo(bx + lean * .4, H * .5, bx + lean, H * (.05 + R() * .3)); x.quadraticCurveTo(bx + lean * .2, H * .55, bx + 14, H); x.closePath(); sh(x, i % 2 ? col : '#8fd15a', LW2); } }, { border: 10 }); }
export function stone(wm, seed, col = '#b8c2cf', shd = '#8e98a8') { return cut(wm, wm * .55, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, H); x.bezierCurveTo(W * .02, H * .3, W * .3, 0, W * .55, H * .05); x.bezierCurveTo(W * .85, H * .1, W, H * .5, W, H); x.closePath(); }; crescent(x, p, shd, 26, 18, col); p(); sh(x, null, LW); x.beginPath(); x.ellipse(W * .4, H * .3, W * .1, H * .07, -.3, 0, TAU); x.fillStyle = 'rgba(255,255,255,.35)'; x.fill(); }); }
export function pebble(rm, v = 0) { const cols = [['#c9ced8', '#9aa3b0'], ['#e3d3bd', '#bba68a'], ['#b5c8d6', '#8aa1b3']][v % 3]; return cut(rm * 2, rm * 1.4, (x, W, H) => { blob(x, W / 2, H * .55, W * .46, H * .42, .06, 3 + v); crescent(x, () => blob(x, W / 2, H * .55, W * .46, H * .42, .06, 3 + v), cols[1], 14, 10, cols[0]); blob(x, W / 2, H * .55, W * .46, H * .42, .06, 3 + v); sh(x, null, LW2 + 1); }, { border: 9 }); }
export function mintPatch(hm, bent, seed) {   // tall straight stems, or stems combed over by someone walking through
  return cut(hm * 1.3, hm, (x, W, H) => {
    const R = mulberry(seed);
    for (let i = 0; i < 9; i++) { const bx = W * (.12 + i * .095), h = H * (.7 + R() * .25), lean = bent ? (i < 2 || i > 6 ? 0.1 : .9) * W * (.25 + R() * .05) : (R() - .5) * W * .04;
      const tx = bx + lean, ty = H - h * (bent && i >= 2 && i <= 6 ? .55 : 1);
      x.beginPath(); x.moveTo(bx, H); x.quadraticCurveTo(bx, H - h * .5, tx, ty); x.lineWidth = 15; x.strokeStyle = INK; x.stroke(); x.lineWidth = 7; x.strokeStyle = '#3f9a44'; x.stroke();
      for (let k = 0; k < 4; k++) { const u = .3 + k * .2, px = lerp(bx, tx, u * u), py = lerp(H, ty, u); for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(px + sx * 20, py, 24, 13, sx * .5 + (bent ? .6 : 0), 0, TAU); sh(x, k % 2 ? '#6fd36a' : '#8fe07a', 4); } }
    }
  }, { border: 12 });
}
export function note(hm, col = '#ffd23f') { return cut(hm * .8, hm, (x, W, H) => { x.beginPath(); x.ellipse(W * .32, H * .8, W * .26, H * .16, -.4, 0, TAU); sh(x, col, LW); rr(x, W * .5, H * .08, W * .1, H * .72, 6); sh(x, col, LW2 + 1); x.beginPath(); x.moveTo(W * .58, H * .08); x.quadraticCurveTo(W * .95, H * .2, W * .85, H * .45); x.quadraticCurveTo(W * .8, H * .3, W * .6, H * .28); x.closePath(); sh(x, col, LW2 + 1); }, { border: 12, ay: 1 }); }
export function branchLong(wm) {   // thick end on the left, thin end on the right; anchor at the thick end
  return cut(wm, wm * .13, (x, W, H) => {
    x.beginPath(); x.moveTo(0, H * .45); x.bezierCurveTo(W * .3, H * .35, W * .7, H * .55, W, H * .5); x.lineTo(W, H * .6); x.bezierCurveTo(W * .7, H * .68, W * .3, H * .75, 0, H * .85); x.closePath(); sh(x, '#a8693a', LW);
    x.strokeStyle = '#7d4a24'; x.lineWidth = 6; for (let i = 0; i < 9; i++) { x.beginPath(); x.moveTo(W * (.05 + i * .1), H * .58); x.lineTo(W * (.1 + i * .1), H * .6); x.stroke(); }
    x.beginPath(); x.ellipse(W * .012, H * .65, W * .012, H * .2, 0, 0, TAU); sh(x, '#e8c28e', LW2);
    for (const [u, side] of [[.3, -1], [.55, 1], [.72, -1]]) { const bx = W * u, by = H * .5; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + W * .04, by + side * H * .35); x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = 8; x.strokeStyle = '#a8693a'; x.stroke(); x.beginPath(); x.ellipse(bx + W * .05, by + side * H * .38, W * .025, H * .14, .4, 0, TAU); sh(x, '#5cbf48', LW2); }
  }, { ax: 0, ay: .65, border: 12 });
}
export function nest(wm) { return cut(wm, wm * .45, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(W * .02, H * .3); x.quadraticCurveTo(W * .5, H * .45, W * .98, H * .3); x.quadraticCurveTo(W * .9, H, W * .5, H); x.quadraticCurveTo(W * .1, H, W * .02, H * .3); x.closePath(); }; crescent(x, p, '#b4843c', 22, 0, '#d9a85a'); p(); sh(x, null, LW); x.strokeStyle = '#9a6e2e'; x.lineWidth = 5; const R = mulberry(4); for (let i = 0; i < 22; i++) { const px = W * (.1 + R() * .8), py = H * (.4 + R() * .5); x.beginPath(); x.moveTo(px - 30, py); x.quadraticCurveTo(px, py + (R() - .5) * 20, px + 30, py + (R() - .5) * 10); x.stroke(); } }, { ay: .4 }); }
export function forkStick(hm) { return cut(hm * .8, hm, (x, W, H) => { const go = () => { x.beginPath(); x.moveTo(W * .5, H); x.lineTo(W * .5, H * .45); x.quadraticCurveTo(W * .3, H * .3, W * .12, H * .05); x.moveTo(W * .5, H * .45); x.quadraticCurveTo(W * .7, H * .3, W * .88, H * .05); }; go(); x.lineCap = 'round'; x.lineJoin = 'round'; x.lineWidth = 64; x.strokeStyle = INK; x.stroke(); go(); x.lineWidth = 48; x.strokeStyle = '#b07a44'; x.stroke(); x.strokeStyle = '#8a5a2e'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(W * .46, H * (.55 + i * .1)); x.lineTo(W * .54, H * (.58 + i * .1)); x.stroke(); } x.beginPath(); x.ellipse(W * .16, H * .22, 34, 18, -.6, 0, TAU); sh(x, '#5cbf48', LW2); }); }
export function log(wm) { return cut(wm, wm * .3, (x, W, H) => { rr(x, H * .2, H * .1, W - H * .4, H * .9, H * .4); sh(x, '#9a6236', LW); x.strokeStyle = '#6d4222'; x.lineWidth = 5; for (let i = 0; i < 4; i++) { x.beginPath(); x.moveTo(W * (.2 + i * .18), H * .3); x.lineTo(W * (.3 + i * .18), H * .35); x.stroke(); } x.beginPath(); x.ellipse(W - H * .45, H * .55, H * .3, H * .44, 0, 0, TAU); sh(x, '#e8c28e', LW2 + 2); }); }
export function mintLeaf(wm) { return cut(wm, wm * .6, (x, W, H) => { x.beginPath(); x.moveTo(W * .05, H * .5); x.quadraticCurveTo(W * .5, -H * .1, W * .95, H * .5); x.quadraticCurveTo(W * .5, H * 1.1, W * .05, H * .5); x.closePath(); sh(x, '#6fd36a', LW2); x.strokeStyle = '#3f9a44'; x.lineWidth = 4; x.beginPath(); x.moveTo(W * .1, H * .5); x.lineTo(W * .9, H * .5); x.stroke(); x.strokeStyle = 'rgba(40,110,40,.6)'; for (let i = 0; i < 3; i++) { x.beginPath(); x.moveTo(W * (.3 + i * .2), H * .5); x.lineTo(W * (.38 + i * .2), H * .25); x.stroke(); } }, { border: 8, ay: .5 }); }
export function wave(wm, hm, seed) { return cut(wm, hm, (x, W, H) => { const n = 7, p = () => { x.beginPath(); x.moveTo(0, H + 30); x.lineTo(0, H * .5); for (let i = 0; i < n; i++) { const x0 = W * i / n, x1 = W * (i + 1) / n; x.bezierCurveTo(x0 + (x1 - x0) * .3, H * .05, x0 + (x1 - x0) * .7, H * .05, x1, H * .5); } x.lineTo(W, H + 30); x.closePath(); }; crescent(x, p, '#2fb8b0', 0, -26, '#5fd8d0'); p(); sh(x, null, LW); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 8; x.lineCap = 'round'; for (let i = 0; i < n; i++) { const x0 = W * i / n, x1 = W * (i + 1) / n; x.beginPath(); x.moveTo(x0 + (x1 - x0) * .25, H * .34); x.quadraticCurveTo(x0 + (x1 - x0) * .5, H * .16, x0 + (x1 - x0) * .75, H * .34); x.stroke(); } }, { ay: 1 }); }
export function flame(hm) { return cut(hm * .7, hm, (x, W, H) => { const p = (s, c) => { x.beginPath(); x.moveTo(W * .5, H * (1 - s)); x.bezierCurveTo(W * (.5 + .45 * s), H * (1 - s * .5), W * (.5 + .4 * s), H, W * .5, H); x.bezierCurveTo(W * (.5 - .4 * s), H, W * (.5 - .45 * s), H * (1 - s * .5), W * .5, H * (1 - s)); x.closePath(); sh(x, c, s > .8 ? LW : 0); }; p(1, '#ff7a2e'); p(.7, '#ffb52e'); p(.4, '#fff07a'); }, { border: 10 }); }

// ---------- flat pieces that lie on the ground (drawn as cards, laid down in main.js) ----------
export function ringMark(wm) { return cut(wm, wm, (x, W, H) => { x.beginPath(); x.ellipse(W / 2, H / 2, W * .46, H * .46, 0, 0, TAU); x.lineWidth = W * .12; x.strokeStyle = '#7a4f2e'; x.stroke(); x.beginPath(); x.ellipse(W / 2, H / 2, W * .46, H * .46, 0, 0, TAU); x.lineWidth = W * .04; x.strokeStyle = '#5a3820'; x.stroke(); }, { border: 0, ay: .5, grain: false }); }
export function clayStrip(wm) { return cut(wm, wm * .38, (x, W, H) => { blob(x, W / 2, H / 2, W * .48, H * .4, .05, 7); sh(x, '#d98a5a', LW2 + 1); crescents(x, W / 2, H * .55, H * .32, '#7a3f22'); }, { border: 8, ay: .5 }); }
export const LEAF = { W: 520, H: 600 };
export function drawRubLeaf(x, p = {}) {   // the dry leaf laid on the print; crescents appear as Tortoise rubs (p.k 0..1)
  finish(x, LEAF.W, LEAF.H, a => {
    const lf = () => { a.beginPath(); a.moveTo(260, 560); a.bezierCurveTo(30, 480, 40, 120, 260, 30); a.bezierCurveTo(480, 120, 490, 480, 260, 560); a.closePath(); };
    crescent(a, lf, '#d9a24e', 20, 0, '#f2c46a'); lf(); sh(a, null, LW);
    a.strokeStyle = 'rgba(140,100,50,.6)'; a.lineWidth = 5; a.beginPath(); a.moveTo(260, 560); a.lineTo(260, 60); a.stroke();
    if (p.k > 0) { a.save(); lf(); a.clip(); a.globalAlpha = .25 * p.k; a.fillStyle = '#6b4425'; for (let i = 0; i < 40 * p.k; i++) { const R = mulberry(i + 3); a.fillRect(100 + R() * 320, 200 + R() * 140, 30, 4); } a.restore(); }
    crescents(a, 260, 300, 95, '#4a2410', p.k || 0, true);
  }, 12);
}
export function twig(hm) { return cut(hm * .3, hm, (x, W, H) => { rr(x, W * .35, 0, W * .3, H, W * .15); sh(x, '#b07a44', LW2 + 1); }, { border: 8 }); }

// ---------- the cover medallion: Pip standing in a giant footprint ----------
export function coverIcon(x, cx, cy, r) {
  x.save(); x.beginPath(); x.ellipse(cx, cy + r * .42, r * .9, r * .32, 0, 0, TAU); x.fillStyle = '#9a6a3e'; x.fill(); x.lineWidth = 14; x.strokeStyle = '#6b4425'; x.stroke();
  x.beginPath(); x.ellipse(cx, cy + r * .46, r * .72, r * .22, 0, 0, TAU); x.fillStyle = '#7a4f2e'; x.fill();
  for (let i = 0; i < 3; i++) { x.beginPath(); x.ellipse(cx + (i - 1) * r * .32 + r * .45, cy + r * .2 - (i === 1 ? 8 : 0), r * .1, r * .06, 0, 0, TAU); x.fillStyle = '#5a3a22'; x.fill(); } x.restore();
  const c = cv(PIP.W * RES, PIP.H * RES); drawPip(c.getContext('2d'), { eyes: 'happy', mouth: 'grin', trunk: TRUNK.up, ears: .3 });
  const s = r * 1.55 / PIP.BW; x.drawImage(c, cx - PIP.BW * s * .55, cy + r * .48 - PIP.G * s, PIP.W * s, PIP.H * s);
}
// the memory picture (the seesaw log): Pip on one end, Tortoise sailing off the other
export function memoryPic(w, h) {
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.save(); x.translate(w * .5, h * .78); x.rotate(.18); rr(x, -w * .4, -18, w * .8, 36, 18); sh(x, '#9a6236', 6); x.restore();
  x.beginPath(); x.moveTo(w * .44, h * .9); x.lineTo(w * .5, h * .74); x.lineTo(w * .56, h * .9); x.closePath(); sh(x, '#a8693a', 6);
  const p = cv(PIP.W * RES, PIP.H * RES); drawPip(p.getContext('2d'), { eyes: 'happy', mouth: 'grin', trunk: TRUNK.up });
  const ps = h * .55 / PIP.BH; x.drawImage(p, w * .58, h * .9 - PIP.G * ps - h * .02, PIP.W * ps, PIP.H * ps);
  const t = cv(TORT.W * RES, TORT.H * RES); drawTortoise(t.getContext('2d'), { eyes: 'happy', mouth: 'grin', fly: 1 });
  const ts = h * .32 / TORT.H; x.save(); x.translate(w * .2, h * .3); x.rotate(-.4); x.drawImage(t, -TORT.W * ts / 2, -TORT.H * ts / 2, TORT.W * ts, TORT.H * ts); x.restore();
  x.strokeStyle = '#7ab0d8'; x.lineWidth = 5; x.setLineDash([10, 12]); x.beginPath(); x.moveTo(w * .12, h * .72); x.quadraticCurveTo(w * .1, h * .4, w * .2, h * .3); x.stroke(); x.setLineDash([]);
  return c;
}
export function zLetter(sm) { return cut(sm, sm * 1.1, (x, W, H) => { x.font = `${H * 1.15}px "Lilita One"`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round'; x.lineWidth = 22; x.strokeStyle = INK; x.strokeText('Z', W / 2, H * .55); x.fillStyle = '#7fd0ff'; x.fillText('Z', W / 2, H * .55); }, { border: 12, ay: .5 }); }
