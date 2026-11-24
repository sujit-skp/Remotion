// Milo and the Beanstalk That Grew Through His Roof — paper-cut characters and props (Canvas2D, paper-popup grammar:
// dark-brown ink, one hard crescent of shade, white cut border via finishCut).
// Characters are RIGGED PUPPETS (user, 2026-11-23: "clear characters whose body parts can easily be moved"): every limb,
// ear, wing, tail and the head turn on their own pivots, so a pose is just a set of angles.
// Characters are drawn in base pixels; canvases are RES times bigger.
import { mulberry, TAU, clamp, lerp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  mouse: '#b97543', mouseS: '#935a2f', cream: '#fff1d2', pink: '#ff9c8c', earIn: '#ffb3a8', tail: '#e09484',
  gown: '#e8483f', gownS: '#b8322c', gownL: '#ff7a6a', cord: '#ffd23f', cordS: '#d9a51c', pj: '#5aa8ff', pjS: '#3b82d6',
  fur: '#f7a43c', furS: '#de8424', furL: '#ffd27e', muzzle: '#ffe6b5', mane: '#b5561f', maneS: '#8a3e14', maneL: '#d9772e', nose: '#6e321c',
  sp1: '#9a6438', sp1S: '#784826', sp2: '#b98552', sp2S: '#95653a', sp3: '#d6a46e', sp3S: '#b5844e', cap: '#7a3e1e', belly: '#fff0dc', beak: '#ffb52e', beakS: '#d98a12',
  toast: '#f2c56b', crust: '#b8742e', butter: '#fff27a',
  blush: 'rgba(255,110,110,.42)', mouthIn: '#8a2a2a', tongue: '#ef6f6f',
};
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
function mouth(x, mx, my, w, p, s = 1) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 8 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .6, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.35, rx * .7, ry * .55, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') { x.beginPath(); x.moveTo(mx - w, my - w * .1); x.quadraticCurveTo(mx, my + w * .7, mx + w, my - w * .1); x.lineWidth = 9 * s; x.stroke(); }
  else if (m === 'flat') { x.beginPath(); x.moveTo(mx - w * .7, my + w * .1); x.lineTo(mx + w * .7, my + w * .1); x.lineWidth = 9 * s; x.stroke(); }
  else if (m === 'worried') { x.beginPath(); x.moveTo(mx - w * .8, my + w * .3); x.bezierCurveTo(mx - w * .4, my - w * .2, mx, my + w * .4, mx + w * .3, my + w * .05); x.quadraticCurveTo(mx + w * .6, my - w * .15, mx + w * .8, my + w * .25); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'o') { x.beginPath(); x.ellipse(mx, my + w * .3, w * .32, w * .42, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s); }
  else if (m === 'sneeze') opening(w * 1.2, w * 1.0);
  else { const amt = m === 'open' ? Math.max(.45, talk) : 1; opening(w * (m === 'grin' ? 1.05 : .85), w * (.35 + .55 * amt)); }
}
function brows(a, cx, cy, s, kind, dx, dy, len) {
  if (!kind || kind === 'none') return;
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 13 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx * s, by = cy - dy * s - (kind === 'up' ? 22 * s : 0);
    const inner = kind === 'angry' ? 18 * s : (kind === 'sad' || kind === 'worried') ? -18 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len * s, by + inner); a.quadraticCurveTo(bx, by - 16 * s + inner * .3, bx + sx * len * s, by - inner * .3); a.stroke();
  }
}
// one limb segment from a pivot: rotate, draw a rounded bar of length L downwards, return to the pivot frame
function bar(a, L, w, fill, lw = LW2 + 1) { rr(a, -w / 2, -w / 2, w, L + w / 2, w / 2); sh(a, fill, lw); }

// ============ Milo (front view mouse in a red dressing gown over striped pyjamas) ============
// Pose (all angles in radians, 0 = resting):
//   armL/armR = [shoulder, elbow] (shoulder > 0 lifts the arm outwards/up, elbow > 0 bends the forearm inwards)
//   legL/legR = hip angle (outwards), knee lifts a foot; sit = 0..1 (legs forward, body lower)
//   head = tilt, earL/earR = ear tilt, lean = whole body tilt; cord = dressing-gown cord on (true) or given away (false)
//   hold: 'crumb' | 'toast' | 'butter' in the right hand
export const MILO = { W: 820, H: 980, G: 950, AX: .5 };
export const MILO_PTS = { face: [410, 330], r: 200 };
export function miloFace(p = {}) { const t = p.head || 0, l = p.lean || 0; const c = [410 + Math.sin(t + l) * 160, 330 + (p.sit || 0) * 120]; return c; }
export function drawMilo(x, p = {}) {
  finish(x, MILO.W, MILO.H, a => {
    const sit = p.sit || 0, armL = p.armL || [.25, .2], armR = p.armR || [.25, .2], lean = p.lean || 0;
    const drop = sit * 120;
    a.translate(410, MILO.G); a.rotate(lean); a.translate(-410, -MILO.G); a.translate(0, drop);
    a.lineCap = 'round'; a.lineJoin = 'round';
    // tail
    const tw = Math.sin(p.tailT || 0) * 40;
    a.beginPath(); a.moveTo(500, 760); a.bezierCurveTo(680, 790, 740 + tw * .3, 640, 690 + tw, 560); a.quadraticCurveTo(660, 520, 690 + tw * .6, 470);
    a.lineWidth = 30; a.strokeStyle = INK; a.stroke(); a.lineWidth = 16; a.strokeStyle = PAL.tail; a.stroke();
    // legs (pyjama trousers + pink feet)
    const leg = (sx, hip, knee) => {
      a.save(); a.translate(410 + sx * 62, 735);
      if (sit > .5) { a.rotate(-sx * .35); rr(a, -30, -10, 60, 70, 28); sh(a, PAL.pj, LW2 + 1); a.beginPath(); a.ellipse(sx * 8, 78, 52, 34, 0, 0, TAU); sh(a, PAL.pink, LW2 + 1); a.restore(); return; }
      a.rotate(-sx * hip); const L = 150 - knee * 60;
      rr(a, -32, -10, 64, L, 30); sh(a, PAL.pj, LW2 + 1);
      a.strokeStyle = '#fff'; a.lineWidth = 7; for (const d of [-12, 12]) { a.beginPath(); a.moveTo(d, 0); a.lineTo(d, L - 18); a.stroke(); }
      a.beginPath(); a.ellipse(sx * 16, L + 8, 58, 26, 0, 0, TAU); sh(a, PAL.pink, LW2 + 1); a.restore();
    };
    leg(-1, p.legL || 0, p.kneeL || 0); leg(1, p.legR || 0, p.kneeR || 0);
    // body: dressing gown with collar, cord belt
    const body = () => blob(a, 410, 610, 160, 190, .03, 2);
    crescent(a, body, PAL.gownS, 26, 0, PAL.gown); body(); sh(a, null, LW);
    a.beginPath(); a.moveTo(410, 440); a.lineTo(410, 790); a.lineWidth = 6; a.strokeStyle = PAL.gownS; a.stroke();
    a.beginPath(); a.moveTo(330, 450); a.quadraticCurveTo(410, 590, 490, 450); a.lineTo(450, 445); a.quadraticCurveTo(410, 530, 370, 445); a.closePath(); sh(a, PAL.cream, LW2);
    a.beginPath(); a.moveTo(300, 470); a.quadraticCurveTo(360, 560, 410, 640); a.quadraticCurveTo(460, 560, 520, 470); a.lineWidth = 16; a.strokeStyle = PAL.gownL; a.stroke();
    if (p.cord !== false) {
      rr(a, 262, 640, 296, 30, 14); sh(a, PAL.cord, LW2);
      a.beginPath(); a.moveTo(430, 660); a.quadraticCurveTo(440, 720, 425, 760); a.moveTo(440, 660); a.quadraticCurveTo(470, 715, 470, 750); a.lineWidth = 16; a.strokeStyle = INK; a.stroke(); a.lineWidth = 9; a.strokeStyle = PAL.cord; a.stroke();
    }
    // arms: sleeve (upper + forearm) and a pink hand with a thumb
    const arm = (sx, [sA, eA], hold) => {
      a.save(); a.translate(410 + sx * 138, 500); a.rotate(-sx * sA);
      bar(a, 100, 58, PAL.gown); a.translate(0, 100); a.rotate(-sx * eA);
      bar(a, 92, 52, PAL.gown); rr(a, -30, 70, 60, 26, 12); sh(a, PAL.gownL, LW2);
      a.translate(0, 118); a.beginPath(); a.arc(0, 0, 32, 0, TAU); sh(a, PAL.pink, LW2 + 1);
      a.beginPath(); a.ellipse(-sx * 26, -12, 13, 18, sx * .6, 0, TAU); sh(a, PAL.pink, LW2);
      if (hold === 'crumb') { a.beginPath(); a.arc(0, 22, 15, 0, TAU); sh(a, PAL.toast, 4); }
      if (hold === 'toast') { a.rotate(sx * .3); rr(a, -42, 0, 84, 76, 18); sh(a, PAL.crust, 5); rr(a, -30, 10, 60, 56, 12); a.fillStyle = PAL.toast; a.fill(); rr(a, -18, 18, 36, 22, 8); a.fillStyle = PAL.butter; a.fill(); }
      a.restore();
    };
    const UP = 1.35;
    if (armL[0] <= UP) arm(-1, armL, null); if (armR[0] <= UP) arm(1, armR, p.hold);
    // head on a neck pivot, ears on their own pivots
    a.save(); a.translate(410, 470); a.rotate(p.head || 0); a.translate(-410, -470);
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(410 + sx * 150, 250); a.rotate(sx * ea); const ex = sx * 55, ey = -55, r = 128;
      a.beginPath(); a.arc(ex, ey, r, 0, TAU); sh(a, PAL.mouse, LW); a.beginPath(); a.arc(ex + sx * 4, ey + 6, r * .64, 0, TAU); a.fillStyle = PAL.earIn; a.fill(); a.restore();
    }
    const head = () => blob(a, 410, 330, 200, 176, .02, 8);
    crescent(a, head, PAL.mouseS, 26, 22, PAL.mouse); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(410, 405, 114, 78, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(410 + sx * 124, 385, 34, 20, 0, 0, TAU); a.fill(); }
    brows(a, 410, 312, .6, p.brow, 113, 105, 40);
    eye(a, 340, 312, 30, 44, { ...p, cx: 410 }); eye(a, 480, 312, 30, 44, { ...p, cx: 410 });
    a.strokeStyle = INK; a.lineWidth = 4; for (const sx of [-1, 1]) for (const dy of [-10, 10]) { a.beginPath(); a.moveTo(410 + sx * 60, 390 + dy); a.lineTo(410 + sx * 165, 380 + dy * 2.4); a.stroke(); }
    mouth(a, 410, 408, 30, p, .8);
    a.beginPath(); a.ellipse(410, 372, 24, 17, 0, 0, TAU); sh(a, '#ff7f8f', LW2);
    a.beginPath(); a.ellipse(402, 367, 8, 5, 0, 0, TAU); a.fillStyle = 'rgba(255,255,255,.6)'; a.fill();
    if (p.crumbNose) { a.beginPath(); a.arc(424, 352, 13, 0, TAU); sh(a, PAL.toast, 4); }
    a.restore();
    if (armL[0] > UP) arm(-1, armL, null); if (armR[0] > UP) arm(1, armR, p.hold);
  });
}

// ============ the sparrows (side view, beak to the LEFT; flip the card for the right) ============
// Pose: wing 0..1 (0 folded, 1 raised high; flap = sin), tail tilt, tiptoe 0..1 (legs stretched), beak 'shut'|'open',
// head tilt, ring = toast ring round the neck, patch = the bare patch on the littlest's shoulder
export const BIRD = { W: 540, H: 440, G: 400, AX: .5 };
export const BIRD_PTS = { face: [190, 200], r: 90 };
const SPARROWS = [{ col: PAL.sp1, s: PAL.sp1S, cap: PAL.cap }, { col: PAL.sp2, s: PAL.sp2S, cap: '#8f4f26' }, { col: PAL.sp3, s: PAL.sp3S, cap: '#a3612e' }];
export function drawBird(x, p = {}) {
  finish(x, BIRD.W, BIRD.H, a => {
    const k = SPARROWS[p.kind || 0], tip = p.tiptoe || 0, lift = tip * 40, wing = p.wing || 0;
    a.translate(40, 50);
    a.lineCap = 'round'; a.lineJoin = 'round';
    a.strokeStyle = '#e08a2e'; a.lineWidth = 9;
    for (const lx of [210, 250]) { a.beginPath(); a.moveTo(lx, 285 - lift); a.lineTo(lx - 6, 335); a.moveTo(lx - 6, 335); a.lineTo(lx - 34, 343); a.moveTo(lx - 6, 335); a.lineTo(lx + 14, 343); a.stroke(); }
    a.save(); a.translate(0, -lift);
    a.save(); a.translate(330, 200); a.rotate(-(p.tail || 0) * .5);
    a.beginPath(); a.moveTo(0, -20); a.lineTo(110, -60); a.lineTo(118, 10); a.lineTo(0, 30); a.closePath(); sh(a, k.s, LW2 + 1); a.restore();
    const body = () => blob(a, 235, 215, 125, 88, .03, 3); crescent(a, body, k.s, 0, 18, k.col); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(205, 250, 82, 48, -.1, 0, TAU); a.fillStyle = PAL.belly; a.fill();
    a.save(); a.translate(150, 150); a.rotate(p.head || 0);
    const head = () => { a.beginPath(); a.arc(0, 0, 78, 0, TAU); }; crescent(a, head, k.s, 0, 14, k.col); head(); sh(a, null, LW);
    a.beginPath(); a.arc(0, 0, 78, Math.PI * 1.08, Math.PI * 1.92); a.closePath(); a.fillStyle = k.cap; a.fill();
    a.beginPath(); a.ellipse(-30, 30, 30, 22, 0, 0, TAU); a.fillStyle = PAL.belly; a.fill();
    const open = p.beak === 'open' ? 1 : 0;
    a.beginPath(); a.moveTo(-66, -12); a.lineTo(-122, -2 - open * 8); a.lineTo(-66, 10 - open * 2); a.closePath(); sh(a, PAL.beak, LW2);
    a.beginPath(); a.moveTo(-66, 10); a.lineTo(-114, 12 + open * 14); a.lineTo(-66, 26); a.closePath(); sh(a, PAL.beakS, LW2);
    eye(a, -18, -14, 13, 18, { eyes: p.eyes || 'open', blink: p.blink || 0, look: p.look || [0, 0] }, .55);
    if (p.kind === 2) { a.beginPath(); a.moveTo(4, -76); a.quadraticCurveTo(10, -104, 26, -96); a.moveTo(14, -76); a.quadraticCurveTo(30, -100, 42, -84); a.lineWidth = 8; a.strokeStyle = INK; a.stroke(); }
    a.restore();
    if (p.ring) { a.save(); a.translate(170, 215); a.rotate(.25); a.beginPath(); a.ellipse(0, 0, 70, 30, 0, 0, TAU); a.ellipse(0, 0, 40, 14, 0, 0, TAU); a.fillStyle = PAL.crust; a.fill('evenodd'); a.lineWidth = 6; a.strokeStyle = INK; a.stroke(); a.beginPath(); a.ellipse(0, -3, 58, 22, 0, 0, TAU); a.ellipse(0, -3, 44, 15, 0, 0, TAU); a.fillStyle = PAL.toast; a.fill('evenodd'); a.restore(); }
    a.save(); a.translate(230, 180); a.rotate(-.25 - wing * 1.5);
    const wl = p.kind === 2 ? 64 : 82;
    a.beginPath(); a.ellipse(wl * .7, 0, wl, 36, 0, 0, TAU); sh(a, k.s, LW2 + 1);
    a.strokeStyle = 'rgba(58,42,36,.6)'; a.lineWidth = 4; for (const d of [.5, .9, 1.25]) { a.beginPath(); a.moveTo(wl * d, -24); a.lineTo(wl * d + 18, 20); a.stroke(); }
    a.restore();
    if (p.patch) { a.beginPath(); a.ellipse(232, 150, 34, 20, -.3, 0, TAU); a.fillStyle = '#ffc2b5'; a.fill(); a.lineWidth = 4; a.strokeStyle = INK; a.stroke(); a.fillStyle = 'rgba(255,140,140,.5)'; for (const [dx, dy] of [[-10, -4], [8, 2], [0, 8]]) { a.beginPath(); a.arc(232 + dx, 150 + dy, 3, 0, TAU); a.fill(); } }
    a.restore();
  }, 12);
}

// ============ Leo (sitting lion, front view) ============
// Pose: pawL/pawR = [shoulder, elbow] lifts a front paw forward/up (both up = holding the cradle), head = tilt,
// turn = -1..1 head turned aside (sneeze away), sneeze 0..1 (build-up squeeze → achoo), tailT
export const LEO = { W: 1180, H: 1300, G: 1265, AX: .5 };
export const LEO_PTS = { face: [590, 470], r: 300 };
export function leoFace(p = {}) { return [590 + (p.turn || 0) * 120, 470]; }
export function drawLeo(x, p = {}) {
  finish(x, LEO.W, LEO.H, a => {
    a.lineCap = 'round'; a.lineJoin = 'round';
    const tw = Math.sin(p.tailT || 0) * 30;
    a.beginPath(); a.moveTo(780, 1180); a.quadraticCurveTo(1080, 1200, 1060, 940 + tw); a.lineWidth = 50; a.strokeStyle = INK; a.stroke(); a.lineWidth = 34; a.strokeStyle = PAL.fur; a.stroke();
    { const t = () => blob(a, 1060, 920 + tw, 50, 62, .12, 4, 20, .5); crescent(a, t, PAL.maneS, 12, 10, PAL.mane); t(); sh(a, null, LW); }
    for (const sx of [-1, 1]) { const hp = () => blob(a, 590 + sx * 230, 1120, 170, 140, .03, 6 + sx); crescent(a, hp, PAL.furS, 0, 20, PAL.fur); hp(); sh(a, null, LW); a.beginPath(); a.ellipse(590 + sx * 300, 1240, 100, 40, 0, 0, TAU); sh(a, PAL.furL, LW2 + 1); }
    const body = () => blob(a, 590, 930, 230, 300, .03, 5); crescent(a, body, PAL.furS, 34, 0, PAL.fur); body(); sh(a, null, LW);
    a.beginPath(); a.ellipse(590, 960, 130, 210, 0, 0, TAU); a.fillStyle = PAL.furL; a.fill();
    const paw = (sx, [sA, eA]) => {
      a.save(); a.translate(590 + sx * 120, 820); a.rotate(-sx * sA * .4); a.scale(1, 1 - Math.min(.55, sA * .3));
      bar(a, 200, 96, PAL.fur, LW); a.translate(0, 200); a.rotate(-sx * eA);
      bar(a, 170, 88, PAL.fur, LW); a.translate(0, 190);
      a.beginPath(); a.ellipse(0, 0, 66, 42, 0, 0, TAU); sh(a, PAL.furL, LW);
      a.lineWidth = 5; a.strokeStyle = INK; for (const d of [-.33, 0, .33]) { a.beginPath(); a.moveTo(66 * d, -4); a.lineTo(66 * d, 30); a.stroke(); }
      a.restore();
    };
    paw(-1, p.pawL || [0, 0]);
    // head
    const turn = p.turn || 0, sn = p.sneeze || 0;
    a.save(); a.translate(590 + turn * 120, 470); a.rotate((p.head || 0) + turn * .18);
    { const R = mulberry(4), pts = []; for (let i = 0; i < 26; i++) { const an = i / 26 * TAU, r = (i % 2 ? 300 : 345) + (R() - .5) * 16; pts.push([Math.cos(an) * r, Math.sin(an) * r * .95]); } const mn = () => { a.beginPath(); a.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i <= pts.length; i++) { const q = pts[i % pts.length], pr = pts[i - 1]; a.quadraticCurveTo(pr[0], pr[1], (pr[0] + q[0]) / 2, (pr[1] + q[1]) / 2); } a.closePath(); }; crescent(a, mn, PAL.maneS, 30, 20, PAL.mane); mn(); sh(a, null, LW); }
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(sx * 180, -190, 62, 0, TAU); sh(a, PAL.fur, LW); a.beginPath(); a.arc(sx * 180, -186, 34, 0, TAU); a.fillStyle = PAL.earIn; a.fill(); }
    const hd = () => blob(a, 0, 0, 230, 210, .02, 9); crescent(a, hd, PAL.furS, 0, 26, PAL.fur); hd(); sh(a, null, LW);
    a.beginPath(); a.ellipse(0, 80, 140, 100, 0, 0, TAU); a.fillStyle = PAL.muzzle; a.fill();
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(sx * 150, 60, 40, 22, 0, 0, TAU); a.fill(); }
    const ep = { ...p, eyes: sn > .3 ? 'squeeze' : p.eyes, cx: 0 };
    brows(a, 0, -40, 1, sn > .3 ? 'worried' : p.brow, 90, 70, 40);
    eye(a, -88, -40, 30, 42, ep); eye(a, 88, -40, 30, 42, ep);
    a.beginPath(); a.moveTo(-42, 32 - sn * 10); a.quadraticCurveTo(0, 18 - sn * 14, 42, 32 - sn * 10); a.quadraticCurveTo(10, 78, 0, 80); a.quadraticCurveTo(-10, 78, -42, 32 - sn * 10); sh(a, PAL.nose, LW2);
    if (sn > .2) { a.strokeStyle = INK; a.lineWidth = 5; for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(sx * 50, 10); a.lineTo(sx * 72, -6); a.stroke(); } }
    mouth(a, 0, 112, 46, { ...p, mouth: sn > .85 ? 'sneeze' : sn > .3 ? 'o' : p.mouth }, 1);
    a.strokeStyle = INK; a.lineWidth = 4; for (const sx of [-1, 1]) for (const dy of [-12, 12]) { a.beginPath(); a.moveTo(sx * 70, 92 + dy); a.lineTo(sx * 180, 82 + dy * 2.2); a.stroke(); }
    a.restore();
    paw(1, p.pawR || [0, 0]);
  });
}
// paw tip in card pixels (for the cradle) — approximate: both paws lifted meet in front of the chest
export const LEO_HOLD = [590, 900];

// ============ props ============
// the beanstalk: one tall twisting paper stalk with leaves and curls; branch tips (fractions of the nominal box) are
// exported so the hanging props sit exactly on them
export const STALK = { wm: .15, hm: .275, branches: { cup: [.08, .58], door: [.92, .47], lineL: [.1, .34], lineR: [.9, .34], low: [.86, .76] } };
export function beanstalk() {
  const { wm, hm, branches } = STALK;
  return cut(wm, hm, (x, W, H) => {
    const cx = u => W * (.5 + Math.sin(u * 7.5) * .08), R = mulberry(31);
    const stem = (w, col) => { x.beginPath(); x.moveTo(cx(1), H); for (let i = 40; i >= 0; i--) { const u = i / 40; x.lineTo(cx(u), H * u); } x.lineWidth = w; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); };
    for (const [k, [fx, fy]] of Object.entries(branches)) { const sx = cx(fy); x.beginPath(); x.moveTo(sx, H * fy + 20); x.quadraticCurveTo((sx + W * fx) / 2, H * fy - 30, W * fx, H * fy); x.lineCap = 'round'; x.lineWidth = 46; x.strokeStyle = INK; x.stroke(); x.lineWidth = 30; x.strokeStyle = '#5cae3e'; x.stroke(); }
    stem(110, INK); stem(88, '#4f9e38'); stem(30, '#7cc84c');
    x.strokeStyle = '#3f8a2c'; x.lineWidth = 8; for (let i = 0; i < 18; i++) { const u = i / 18; x.beginPath(); x.moveTo(cx(u) - 34, H * u); x.quadraticCurveTo(cx(u), H * u + 22, cx(u) + 34, H * u + 8); x.stroke(); }
    const leaf = (lx, ly, an, L, col) => { x.save(); x.translate(lx, ly); x.rotate(an); const p = () => { x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(L * .3, -L * .45, L * .8, -L * .4, L, 0); x.bezierCurveTo(L * .8, L * .4, L * .3, L * .45, 0, 0); }; crescent(x, p, '#3f8a2c', 0, 10, col); p(); sh(x, null, LW); x.beginPath(); x.moveTo(6, 0); x.lineTo(L * .85, 0); x.lineWidth = 4; x.strokeStyle = '#3f8a2c'; x.stroke(); x.restore(); };
    for (let i = 0; i < 16; i++) { const u = .04 + i / 16 * .9, side = i % 2 ? 1 : -1; leaf(cx(u) + side * 30, H * u, side > 0 ? -.4 + R() * .5 : Math.PI + .4 - R() * .5, W * (.22 + R() * .08), ['#7cc84c', '#a6dc5a', '#5cbf48'][i % 3]); }
    x.strokeStyle = INK; x.lineWidth = 12; for (const [u, s] of [[.12, 1], [.3, -1], [.5, 1], [.68, -1], [.86, 1]]) { const px = cx(u) + s * 50, py = H * u; x.beginPath(); for (let k = 0; k < 30; k++) { const a = k / 30 * TAU * 1.4, r = 34 * (1 - k / 34); x.lineTo(px + s * Math.cos(a) * r, py + Math.sin(a) * r); } x.stroke(); }
  }, { pad: 60 });
}
export function branchPos(name) { const [fx, fy] = STALK.branches[name]; return [(fx - .5) * STALK.wm, (1 - fy) * STALK.hm]; }

// Milo's cottage, cut away like a doll's house: stone walls, his bedroom (bed, armchair, a round window with heart
// shutters, wallpaper), and the hole in the ceiling the stalk grew through. No roof (the roof is up the stalk).
export function cottage(wm) {
  const hm = wm * .72;
  return cut(wm, hm, (x, W, H) => {
    rr(x, 0, H * .08, W, H * .92, 14); crescent(x, () => rr(x, 0, H * .08, W, H * .92, 14), '#c9a56e', 26, 0, '#e8c88e'); rr(x, 0, H * .08, W, H * .92, 14); sh(x, null, LW);
    rr(x, W * .06, H * .16, W * .88, H * .78, 10); x.fillStyle = '#fff3c9'; x.fill(); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    x.save(); rr(x, W * .06, H * .16, W * .88, H * .78, 10); x.clip(); x.fillStyle = 'rgba(255,170,140,.5)'; for (let i = 0; i < 14; i++) { for (let j = 0; j < 7; j++) { x.beginPath(); x.arc(W * (.1 + i * .065), H * (.24 + j * .11), 6, 0, TAU); x.fill(); } } x.restore();
    x.fillStyle = '#c98a4e'; x.fillRect(W * .06, H * .86, W * .88, H * .08); x.strokeRect(W * .06, H * .86, W * .88, H * .08);
    x.fillStyle = '#b8995e'; const R = mulberry(5); for (let i = 0; i < 26; i++) { const sx = i < 13 ? W * (.005 + R() * .045) : W * (.95 + R() * .045), sy = H * (.12 + R() * .8); x.beginPath(); x.ellipse(sx, sy, 10, 7, 0, 0, TAU); x.fill(); }
    x.beginPath(); x.ellipse(W * .5, H * .12, W * .16, H * .05, 0, 0, TAU); x.fillStyle = '#5a3a22'; x.fill();
    x.beginPath(); x.arc(W * .74, H * .4, H * .12, 0, TAU); sh(x, '#bfe9ff', LW2); x.beginPath(); x.moveTo(W * .74, H * .28); x.lineTo(W * .74, H * .52); x.moveTo(W * .74 - H * .12, H * .4); x.lineTo(W * .74 + H * .12, H * .4); x.lineWidth = 6; x.stroke();
    for (const sx of [-1, 1]) { rr(x, W * .74 + sx * H * .18 - H * .045, H * .28, H * .09, H * .24, 6); sh(x, '#d9534f', LW2); x.beginPath(); const hx = W * .74 + sx * H * .18, hy = H * .39; x.moveTo(hx, hy + 8); x.arc(hx - 5, hy - 2, 6, Math.PI * .75, TAU * .95); x.arc(hx + 5, hy - 2, 6, Math.PI * 1.05, Math.PI * .25); x.closePath(); x.fillStyle = '#7a2a28'; x.fill(); }
    rr(x, W * .1, H * .5, W * .38, H * .36, 18); sh(x, '#8a5a2e', LW2); rr(x, W * .12, H * .62, W * .34, H * .2, 14); sh(x, '#ffd9e6', LW2);
    rr(x, W * .13, H * .58, W * .1, H * .07, 12); sh(x, '#fff', LW2);
    rr(x, W * .56, H * .62, W * .2, H * .22, 22); sh(x, '#5fa8e0', LW2); rr(x, W * .54, H * .66, W * .05, H * .18, 10); sh(x, '#4a8cc4', LW2); rr(x, W * .73, H * .66, W * .05, H * .18, 10); sh(x, '#4a8cc4', LW2); rr(x, W * .59, H * .72, W * .14, H * .06, 8); sh(x, '#8fc4ee', LW2);
  });
}
export const COTTAGE_W = .13;
export function bedFront(wm) { return cut(wm, wm * .3, (x, W, H) => { rr(x, 0, H * .1, W, H * .9, 20); sh(x, '#ff9ec1', LW); x.fillStyle = '#ffd1e3'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(W * (.1 + i * .16), H * .55, H * .12, 0, TAU); x.fill(); } }, { border: 10 }); }
// the roof, carried up the stalk like a hat: red scalloped shingles, a tin gutter along the bottom edge
export function roof(wm) {
  const hm = wm * .5;
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(0, H * .86); x.lineTo(W * .5, 0); x.lineTo(W, H * .86); x.closePath(); };
    crescent(x, p, '#b8322c', 0, 20, '#e8483f'); p(); sh(x, null, LW);
    x.save(); p(); x.clip(); x.strokeStyle = '#a82a24'; x.lineWidth = 6; for (let j = 0; j < 7; j++) for (let i = 0; i < 16; i++) { const yy = H * (.12 + j * .12), xx = W * (i / 15) + (j % 2) * W / 30; x.beginPath(); x.arc(xx, yy, W / 32, 0, Math.PI); x.stroke(); } x.restore();
    x.beginPath(); x.ellipse(W * .5, H * .62, W * .05, H * .12, 0, 0, TAU); x.fillStyle = '#5a3a22'; x.fill();
    rr(x, -W * .02, H * .84, W * 1.04, H * .12, 10); sh(x, '#b7c4d0', LW2 + 1); x.fillStyle = '#8d9aa8'; x.fillRect(0, H * .9, W, H * .02);
  }, { border: 12 });
}
export function toastProp(wm, bitten) { return cut(wm, wm * .9, (x, W, H) => { const p = () => { rr(x, 0, 0, W, H, W * .2); }; p(); sh(x, PAL.crust, LW2 + 1); rr(x, W * .12, H * .12, W * .76, H * .76, W * .14); x.fillStyle = PAL.toast; x.fill(); rr(x, W * .3, H * .3, W * .4, H * .25, 8); x.fillStyle = PAL.butter; x.fill(); if (bitten) { x.globalCompositeOperation = 'destination-out'; for (const [bx, by] of [[.9, .1], [.75, .02], [1, .3]]) { x.beginPath(); x.arc(W * bx, H * by, W * .14, 0, TAU); x.fill(); } x.globalCompositeOperation = 'source-over'; } }, { border: 8 }); }
export function teacup(wm) {
  return cut(wm, wm * .95, (x, W, H) => {
    x.beginPath(); x.moveTo(W * .5, 0); x.lineTo(W * .5, H * .3); x.lineWidth = 6; x.strokeStyle = '#6b5a4a'; x.stroke();
    const p = () => { x.beginPath(); x.moveTo(W * .08, H * .32); x.lineTo(W * .82, H * .32); x.quadraticCurveTo(W * .8, H * .96, W * .45, H * .96); x.quadraticCurveTo(W * .1, H * .96, W * .08, H * .32); x.closePath(); };
    crescent(x, p, '#d8e8f4', 0, 14, '#ffffff'); p(); sh(x, null, LW2 + 1);
    x.beginPath(); x.arc(W * .86, H * .58, W * .12, -1.2, 1.2); x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = 8; x.strokeStyle = '#fff'; x.stroke();
    x.fillStyle = '#ff7aa8'; for (const u of [.25, .45, .65]) { x.beginPath(); x.arc(W * u, H * .55, W * .05, 0, TAU); x.fill(); }
    x.beginPath(); x.moveTo(W * .35, H * .34); x.lineTo(W * .4, H * .5); x.lineTo(W * .33, H * .62); x.lineTo(W * .38, H * .78); x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
    /* the label: a tag with one small water drop (no tiny text: at film size it read as a smudge, user 2026-11-24) */
    rr(x, W * .55, H * .64, W * .22, H * .2, 6); sh(x, '#fff8d8', 4); x.beginPath(); x.moveTo(W * .66, H * .67); x.quadraticCurveTo(W * .72, H * .76, W * .66, H * .8); x.quadraticCurveTo(W * .6, H * .76, W * .66, H * .67); x.closePath(); sh(x, '#4fb6ff', 3);
  }, { ay: .02, border: 10 });
}
export function hangDoor(wm) {
  return cut(wm, wm * 1.9, (x, W, H) => {
    x.beginPath(); x.moveTo(W * .3, 0); x.lineTo(W * .3, H * .2); x.moveTo(W * .7, 0); x.lineTo(W * .7, H * .2); x.lineWidth = 6; x.strokeStyle = '#6b5a4a'; x.stroke();
    const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .45); x.arc(W / 2, H * .45, W / 2, Math.PI, 0); x.lineTo(W, H); x.closePath(); };
    crescent(x, p, '#9c3a2a', 16, 0, '#c8503a'); p(); sh(x, null, LW);
    x.strokeStyle = '#8a3020'; x.lineWidth = 5; for (const u of [.33, .66]) { x.beginPath(); x.moveTo(W * u, H * .3); x.lineTo(W * u, H * .98); x.stroke(); }
    x.beginPath(); x.arc(W * .8, H * .68, W * .07, 0, TAU); sh(x, '#ffd23f', 4);
  }, { ay: .02, border: 10 });
}
// the washing line: a sheet and two striped socks pegged between the two branches (drawn as one card; the sheet and the
// socks also exist as separate pieces once Milo unpegs them)
export function sheet(wm) { return cut(wm, wm * .62, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(0, 0); x.lineTo(W, 0); x.lineTo(W * .97, H); x.quadraticCurveTo(W * .5, H * .9, W * .03, H); x.closePath(); }; crescent(x, p, '#d8e8f4', 0, -14, '#ffffff'); p(); sh(x, null, LW2 + 1); x.fillStyle = 'rgba(255,170,200,.55)'; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { x.beginPath(); x.arc(W * (.12 + i * .19), H * (.22 + j * .28), W * .035, 0, TAU); x.fill(); } for (const u of [.08, .92]) { rr(x, W * u - 8, -14, 16, 34, 4); sh(x, '#ffd23f', 3); } }, { ay: .02, border: 10 }); }
export function sock(hm, col) { return cut(hm * .6, hm, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(W * .1, 0); x.lineTo(W * .6, 0); x.lineTo(W * .6, H * .62); x.quadraticCurveTo(W * 1.05, H * .7, W * .95, H * .92); x.quadraticCurveTo(W * .6, H * 1.02, W * .2, H * .85); x.lineTo(W * .1, H * .6); x.closePath(); }; p(); sh(x, '#fff', LW2 + 1); x.save(); p(); x.clip(); x.fillStyle = col; for (let i = 0; i < 6; i++) x.fillRect(0, H * i / 6, W, H / 12); x.restore(); p(); x.lineWidth = LW2 + 1; x.strokeStyle = INK; x.stroke(); rr(x, W * .25, -12, 14, 30, 4); sh(x, '#ffd23f', 3); }, { ay: .02, border: 8 }); }
// the sheet tied into a cradle with the dressing-gown cord (hangs from its knot)
export function cradle(wm) {
  return cut(wm, wm * .9, (x, W, H) => {
    x.beginPath(); x.moveTo(W * .5, 0); x.lineTo(W * .12, H * .45); x.moveTo(W * .5, 0); x.lineTo(W * .88, H * .45); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = PAL.cord; x.stroke();
    const p = () => { x.beginPath(); x.moveTo(W * .04, H * .42); x.quadraticCurveTo(W * .5, H * .5, W * .96, H * .42); x.quadraticCurveTo(W * .9, H * 1.0, W * .5, H); x.quadraticCurveTo(W * .1, H * 1.0, W * .04, H * .42); x.closePath(); };
    crescent(x, p, '#d8e8f4', 0, -16, '#ffffff'); p(); sh(x, null, LW2 + 1);
    x.fillStyle = 'rgba(255,170,200,.55)'; for (const [u, v] of [[.3, .66], [.5, .78], [.7, .66], [.4, .9], [.62, .9]]) { x.beginPath(); x.arc(W * u, H * v, W * .035, 0, TAU); x.fill(); }
    x.beginPath(); x.arc(W * .5, H * .03, W * .06, 0, TAU); sh(x, PAL.cord, LW2);
  }, { ay: .03, border: 10 });
}
export const CRADLE_SEATS = [[-.3, .55], [0, .5], [.3, .55]];
export function rainCloud(wm) { return cut(wm, wm * .55, (x, W, H) => { const p = () => { x.beginPath(); x.moveTo(W * .1, H * .9); x.arc(W * .22, H * .66, H * .28, Math.PI * .6, Math.PI * 1.55); x.arc(W * .45, H * .42, H * .38, Math.PI * 1.1, Math.PI * 1.85); x.arc(W * .72, H * .5, H * .32, Math.PI * 1.25, Math.PI * .1); x.arc(W * .82, H * .72, H * .2, Math.PI * 1.6, Math.PI * .5); x.closePath(); }; crescent(x, p, '#6f7c9a', 0, -22, '#9aa6c4'); p(); sh(x, null, LW); x.strokeStyle = '#5fb8f0'; x.lineWidth = 8; x.lineCap = 'round'; for (let i = 0; i < 5; i++) { x.beginPath(); x.moveTo(W * (.25 + i * .12), H * .98); x.lineTo(W * (.23 + i * .12), H * 1.12); x.stroke(); } }, { ay: 0 }); }
export function basket(wm) { return cut(wm, wm * 1.6, (x, W, H) => { x.beginPath(); x.moveTo(W * .5, 0); x.lineTo(W * .5, H * .4); x.lineWidth = 6; x.strokeStyle = '#6b5a4a'; x.stroke(); x.beginPath(); x.arc(W * .5, H * .55, W * .32, Math.PI, 0); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = '#d9a066'; x.stroke(); x.beginPath(); x.arc(W * .3, H * .6, W * .1, 0, TAU); sh(x, '#5a2a6a', 4); x.beginPath(); x.arc(W * .27, H * .57, W * .03, 0, TAU); x.fillStyle = 'rgba(255,255,255,.6)'; x.fill(); rr(x, W * .45, H * .54, W * .3, W * .26, 8); sh(x, PAL.toast, 4); x.fillStyle = '#3a2a24'; for (const u of [.58, .64]) { x.beginPath(); x.ellipse(W * u, H * .62, W * .025, W * .05, .3, 0, TAU); x.fill(); } const p = () => { x.beginPath(); x.moveTo(W * .05, H * .62); x.lineTo(W * .95, H * .62); x.quadraticCurveTo(W * .9, H, W * .5, H); x.quadraticCurveTo(W * .1, H, W * .05, H * .62); x.closePath(); }; crescent(x, p, '#b07a44', 0, 16, '#d9a066'); p(); sh(x, null, LW2 + 1); x.strokeStyle = '#8a5a2e'; x.lineWidth = 5; for (let k = 1; k < 5; k++) { x.beginPath(); x.moveTo(W * (.05 + k * .18), H * .64); x.lineTo(W * (.05 + k * .18), H * .96); x.stroke(); } }, { ay: .02, border: 8 }); }
export function ropeLadder(hm) { return cut(hm * .22, hm, (x, W, H) => { x.lineCap = 'round'; for (const [c, w] of [[INK, 12], ['#e8c98e', 6]]) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); x.moveTo(W * .1, 0); x.lineTo(W * .1, H); x.moveTo(W * .9, 0); x.lineTo(W * .9, H); for (let i = 1; i < 9; i++) { x.moveTo(W * .1, H * i / 9); x.lineTo(W * .9, H * i / 9); } x.stroke(); } }, { ay: .02, border: 8 }); }
export function canvasPatch(wm) { return cut(wm, wm * .5, (x, W, H) => { rr(x, 0, 0, W, H, 8); sh(x, '#f2e6c8', LW2 + 1); x.setLineDash([10, 8]); rr(x, 8, 8, W - 16, H - 16, 6); x.lineWidth = 4; x.strokeStyle = '#b8955a'; x.stroke(); x.setLineDash([]); }, { border: 8 }); }
export function grassTuft(hm, seed, col = '#5cbf48') { return cut(hm * 1.4, hm, (x, W, H) => { const R = mulberry(seed); for (let i = 0; i < 7; i++) { const bx = W * (.15 + i * .12), lean = (R() - .5) * W * .3; x.beginPath(); x.moveTo(bx - W * .05, H); x.quadraticCurveTo(bx + lean * .5, H * .4, bx + lean, 0); x.quadraticCurveTo(bx + lean * .3, H * .5, bx + W * .05, H); x.closePath(); sh(x, col, LW2); } }, { border: 8 }); }
export function bellflower(hm, seed) { return cut(hm * .5, hm, (x, W, H) => { x.beginPath(); x.moveTo(W * .3, H); x.quadraticCurveTo(W * .2, H * .4, W * .6, H * .08); x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = '#4ea83d'; x.stroke(); for (const [u, v] of [[.62, .14], [.42, .38], [.3, .62]]) { const p = () => { x.beginPath(); x.moveTo(W * u - 30, H * v); x.quadraticCurveTo(W * u, H * v - 50, W * u + 30, H * v); x.lineTo(W * u + 38, H * v + 50); x.lineTo(W * u - 38, H * v + 50); x.closePath(); }; crescent(x, p, '#7a5ad0', 10, 0, '#a98cf0'); p(); sh(x, null, LW2); } }, { border: 10 }); }
export function daisy(hm, seed) { return cut(hm * .6, hm, (x, W, H) => { x.beginPath(); x.moveTo(W * .5, H); x.lineTo(W * .5, H * .35); x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = '#4ea83d'; x.stroke(); for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; x.beginPath(); x.ellipse(W * .5 + Math.cos(a) * W * .22, H * .28 + Math.sin(a) * W * .22, W * .14, W * .06, a, 0, TAU); sh(x, '#fff', 4); } x.beginPath(); x.arc(W * .5, H * .28, W * .12, 0, TAU); sh(x, '#ffd23f', 4); }, { border: 10 }); }
export function castle(wm) { return cut(wm, wm * .9, (x, W, H) => { const cl = () => { x.beginPath(); x.moveTo(0, H); x.arc(W * .2, H * .82, H * .2, Math.PI * .5, Math.PI * 1.6); x.arc(W * .45, H * .7, H * .26, Math.PI * 1.1, Math.PI * 1.9); x.arc(W * .75, H * .8, H * .22, Math.PI * 1.3, Math.PI * .4); x.lineTo(W, H); x.closePath(); }; for (const [u, w, h] of [[.3, .12, .5], [.5, .16, .66], [.7, .12, .48]]) { rr(x, W * (u - w / 2), H * (1 - h), W * w, H * h, 4); sh(x, '#f3e6ff', LW2); x.beginPath(); x.moveTo(W * (u - w / 2 - .02), H * (1 - h)); x.lineTo(W * u, H * (1 - h - .2)); x.lineTo(W * (u + w / 2 + .02), H * (1 - h)); x.closePath(); sh(x, '#ffb52e', LW2); } crescent(x, cl, '#e2d6f2', 0, -14, '#ffffff'); cl(); sh(x, null, LW2 + 1); }, { border: 10 }); }
// hills behind the cottage like the ref
export function hills(wm, hm, col, shade, seed) { return cut(wm, hm, (x, W, H) => { const R = mulberry(seed), p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .5); for (let i = 0; i < 3; i++) x.quadraticCurveTo(W * (i + .5) / 3, H * (R() * .3 - .05), W * (i + 1) / 3, H * (.4 + R() * .2)); x.lineTo(W, H); x.closePath(); }; crescent(x, p, shade, 0, 18, col); p(); sh(x, null, LW2 + 1); }, { border: 12 }); }

// ---------- memory clouds ----------
export function memoryTeacup(w, h) {
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  const t = teacup(.05); x.drawImage(t.c, w * .22, h * .14, w * .56, w * .56 * t.c.height / t.c.width);
  x.strokeStyle = '#5fb8f0'; x.lineWidth = 6; x.lineCap = 'round'; for (let i = 0; i < 12; i++) { const px = w * (.08 + (i * .083) % .84), py = h * (.08 + ((i * 37) % 30) / 100); x.beginPath(); x.moveTo(px, py); x.lineTo(px - 8, py + 26); x.stroke(); }
  return c;
}
export function memoryTree(w, h) {
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.fillStyle = '#8fd06a'; x.beginPath(); x.ellipse(w * .5, h * .86, w * .46, h * .12, 0, 0, TAU); x.fill();
  x.save(); x.translate(w * .2, h * .8); x.rotate(-.25); rr(x, 0, -20, w * .42, 40, 18); sh(x, '#9a6a3a', 5);
  for (const [u, v, r] of [[.5, -50, 70], [.62, -20, 60], [.56, -90, 50]]) { x.beginPath(); x.arc(w * u, v, r, 0, TAU); sh(x, '#6cbf48', 5); } x.restore();
  x.beginPath(); x.ellipse(w * .78, h * .76, 40, 16, 0, 0, TAU); sh(x, '#c9a06a', 4); x.beginPath(); x.ellipse(w * .78, h * .73, 26, 8, 0, 0, TAU); x.fillStyle = '#8a6a3a'; x.fill();
  return c;
}
export function memoryCut(w, h) {
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.fillStyle = '#8fd06a'; x.beginPath(); x.ellipse(w * .5, h * .9, w * .46, h * .1, 0, 0, TAU); x.fill();
  const r = roof(.08); x.save(); x.translate(w * .55, h * .42); x.rotate(.5); x.drawImage(r.c, -w * .22, -w * .11, w * .44, w * .44 * r.c.height / r.c.width); x.restore();
  x.strokeStyle = INK; x.lineWidth = 6; x.lineCap = 'round'; for (const [u, v] of [[.3, .2], [.25, .35], [.82, .2]]) { x.beginPath(); x.moveTo(w * u, h * v); x.lineTo(w * u - 30, h * v - 20); x.stroke(); }
  x.font = `${h * .14}px "Lilita One"`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = INK; x.strokeText('Whoosh!', w * .5, h * .14); x.fillStyle = '#ffd23f'; x.fillText('Whoosh!', w * .5, h * .14);
  return c;
}
// ---------- the cover medallion: the beanstalk carrying the roof ----------
export function coverIcon(x, cx, cy, r) {
  x.save();
  x.fillStyle = '#7cc453'; x.beginPath(); x.ellipse(cx, cy + r * .78, r * .95, r * .16, 0, 0, TAU); x.fill();
  x.lineCap = 'round'; x.beginPath(); x.moveTo(cx, cy + r * .78); x.bezierCurveTo(cx - r * .3, cy + r * .3, cx + r * .3, cy - r * .1, cx, cy - r * .35); x.lineWidth = 46; x.strokeStyle = '#3a2a24'; x.stroke(); x.lineWidth = 32; x.strokeStyle = '#4f9e38'; x.stroke();
  for (const [u, s] of [[.2, 1], [.45, -1], [.65, 1]]) { x.save(); x.translate(cx + s * r * .12, cy + r * .78 - u * r * 1.1); x.rotate(s > 0 ? -.4 : Math.PI + .4); x.beginPath(); x.moveTo(0, 0); x.bezierCurveTo(r * .1, -r * .14, r * .26, -r * .12, r * .32, 0); x.bezierCurveTo(r * .26, r * .12, r * .1, r * .14, 0, 0); x.fillStyle = '#7cc84c'; x.fill(); x.lineWidth = 8; x.strokeStyle = '#3a2a24'; x.stroke(); x.restore(); }
  x.restore();
  const rf = roof(.06); const rw = r * .9; x.drawImage(rf.c, cx - rw / 2, cy - r * .62, rw, rw * rf.c.height / rf.c.width);
  const m = cv(MILO.W * RES, MILO.H * RES); drawMilo(m.getContext('2d'), { eyes: 'happy', mouth: 'grin', armR: [2.4, .3], armL: [.3, .2] });
  const s = r * .62 / MILO.H; x.drawImage(m, cx + r * .2, cy + r * .82 - MILO.G * s, MILO.W * s, MILO.H * s);
}
