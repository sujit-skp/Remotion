// The Mouse Princess and the Key Too Small to See — paper-cut characters and props (Canvas2D, paper-popup grammar:
// dark-brown ink, one hard crescent of shade, white cut border via finishCut). Same grammar as popup/milo/art.js.
// Characters are RIGGED PUPPETS: one mouse rig shared by the whole royal family (the user's Character/V2 refs are all the same
// round mouse with a different coat, crown, cap or glasses), every limb, ear, the tail and the head on their own pivots.
import { mulberry, TAU, clamp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  pink: '#ff9c8c', earIn: '#ffb3a8', tail: '#e7a090', cream: '#fff1d2', gold: '#ffd23f', goldS: '#d9a51c', gem: '#ff4f7b',
  silver: '#dfe6ee', silverS: '#9aa8b8', milk: '#ffffff', flour: '#fffaf0', velvet: '#4a2a7a', velvetS: '#341c5c', ribbon: '#e8283a',
  blush: 'rgba(255,110,110,.42)', mouthIn: '#8a2a2a', tongue: '#ef6f6f', wood: '#c98a4e', woodS: '#a66a34', woodL: '#e2a86a',
};
function finish(x, bw, bh, fn, border = 16) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height); x.drawImage(finishCut(W, border * RES, { grainA: .6 }), 0, 0);
}

// ---------- shared face bits (as in popup/milo/art.js) ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') { x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15); x.lineWidth = 12 * s; x.stroke(); return; }
  if (eyes === 'closed' || blink > .85) { x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey); x.lineWidth = 11 * s; x.stroke(); return; }
  if (eyes === 'squeeze') { const d = ex > (p.cx ?? ex) ? -1 : 1; x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey); x.lineTo(ex - rx * d, ey + ry * .45); x.lineWidth = 11 * s; x.stroke(); return; }
  if (eyes === 'swirl') { x.beginPath(); for (let k = 0; k < 40; k++) { const a = k / 40 * TAU * 2.2, r = rx * (k / 40); x.lineTo(ex + Math.cos(a) * r, ey + Math.sin(a) * r * ry / rx); } x.lineWidth = 7 * s; x.stroke(); return; }
  if (eyes === 'sleepy') { x.beginPath(); x.ellipse(ex, ey + ry * .2, rx, ry * .45, 0, 0, Math.PI); x.fillStyle = INK; x.fill(); x.beginPath(); x.moveTo(ex - rx * 1.1, ey + ry * .2); x.lineTo(ex + rx * 1.1, ey + ry * .2); x.lineWidth = 9 * s; x.stroke(); return; }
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
  else if (m === 'wavy') { x.beginPath(); for (let k = 0; k <= 16; k++) { const u = k / 16; x.lineTo(mx - w + u * 2 * w, my + w * .15 + Math.sin(u * TAU * 1.5) * w * .18); } x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'worried') { x.beginPath(); x.moveTo(mx - w * .8, my + w * .3); x.bezierCurveTo(mx - w * .4, my - w * .2, mx, my + w * .4, mx + w * .3, my + w * .05); x.quadraticCurveTo(mx + w * .6, my - w * .15, mx + w * .8, my + w * .25); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'o') { x.beginPath(); x.ellipse(mx, my + w * .3, w * .32, w * .42, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s); }
  else if (m === 'blow') { x.beginPath(); x.ellipse(mx, my + w * .25, w * .2, w * .22, 0, 0, TAU); sh(x, PAL.mouthIn, 6 * s); }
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
function bar(a, L, w, fill, lw = LW2 + 1) { rr(a, -w / 2, -w / 2, w, L + w / 2, w / 2); sh(a, fill, lw); }
const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = c => Math.round(clamp(c * k, 0, 255)); return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join(''); };

// ---------- small held things (drawn in the hand's frame: hand at 0,0, things hang below/in front) ----------
function heldItem(a, kind, sx, p) {
  a.save();
  if (kind === 'slipper') { a.rotate(sx * .5); a.beginPath(); a.ellipse(0, 46, 34, 56, 0, 0, TAU); sh(a, '#ff9ec7', LW2); a.beginPath(); a.ellipse(0, 70, 22, 28, 0, 0, TAU); a.fillStyle = '#ffd1e3'; a.fill(); a.beginPath(); a.arc(0, 18, 12, 0, TAU); sh(a, '#fff', 3); }
  else if (kind === 'cup') { a.translate(0, -6); rr(a, -40, -70, 80, 66, 14); sh(a, '#ffffff', LW2); a.beginPath(); a.arc(44, -40, 18, -1.3, 1.3); a.lineWidth = 9; a.strokeStyle = INK; a.stroke(); a.fillStyle = '#4fb6ff'; for (const u of [-18, 0, 18]) { a.beginPath(); a.arc(u, -40, 6, 0, TAU); a.fill(); } }
  else if (kind === 'whisker') { a.beginPath(); a.moveTo(0, 0); a.bezierCurveTo(24 * sx, 70, 70 * sx, 115, 130 * sx, 140); a.lineCap = 'round'; a.lineWidth = 16; a.strokeStyle = INK; a.stroke(); a.lineWidth = 8; a.strokeStyle = PAL.silver; a.stroke(); }
  else if (kind === 'key' || kind === 'ribbonKey' || kind === 'whiskerKey') { a.translate(0, 26); drawKey(a, 1.6); if (kind === 'ribbonKey') ribbonBow(a, 0, -30, 1); if (kind === 'whiskerKey') { a.beginPath(); a.moveTo(-120, -60); a.quadraticCurveTo(0, -20, 140, -70); a.lineWidth = 11; a.strokeStyle = INK; a.stroke(); a.lineWidth = 5; a.strokeStyle = PAL.silver; a.stroke(); } }
  else if (kind === 'magnifier') {
    a.rotate(-sx * .6); rr(a, -14, -10, 28, 130, 12); sh(a, '#8a5a2e', LW2); a.translate(0, -70);
    a.beginPath(); a.arc(0, 0, 80, 0, TAU); sh(a, '#dff4ff', LW); a.beginPath(); a.arc(0, 0, 80, 0, TAU); a.lineWidth = 16; a.strokeStyle = PAL.gold; a.stroke();
    if (p.lensCrumb) { a.save(); a.beginPath(); a.arc(0, 0, 70, 0, TAU); a.clip(); rr(a, -60, -30, 120, 76, 30); sh(a, '#e0a85a', LW2); a.fillStyle = '#b8742e'; for (const [u, v] of [[-30, 0], [10, 12], [30, -10]]) { a.beginPath(); a.arc(u, v, 8, 0, TAU); a.fill(); } a.restore(); }
    a.beginPath(); a.ellipse(-28, -30, 20, 12, -.6, 0, TAU); a.fillStyle = 'rgba(255,255,255,.75)'; a.fill();
  }
  else if (kind === 'napkin') { a.beginPath(); a.moveTo(-50, 10); a.lineTo(50, 10); a.lineTo(0, 90); a.closePath(); sh(a, '#fff', LW2); a.fillStyle = '#ff9ec7'; a.fillRect(-36, 18, 72, 8); }
  else if (kind === 'medal') { a.beginPath(); a.moveTo(-20, 0); a.lineTo(0, 60); a.lineTo(20, 0); a.lineWidth = 14; a.strokeStyle = '#3f6fd8'; a.stroke(); a.beginPath(); a.arc(0, 92, 40, 0, TAU); sh(a, PAL.gold, LW2); a.beginPath(); a.arc(0, 92, 24, 0, TAU); a.lineWidth = 5; a.strokeStyle = PAL.goldS; a.stroke(); }
  else if (kind === 'blanket') { a.rotate(sx * .2); rr(a, -70, -10, 140, 110, 18); sh(a, '#7fd0ff', LW2); a.fillStyle = '#fff'; for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) { a.beginPath(); a.arc(-40 + i * 40, 25 + j * 40, 8, 0, TAU); a.fill(); } }
  else if (kind === 'pillow') { rr(a, -60, -10, 120, 70, 30); sh(a, '#ffe27a', LW2); a.beginPath(); a.moveTo(-40, 25); a.lineTo(40, 25); a.lineWidth = 4; a.strokeStyle = '#d9b33c'; a.stroke(); }
  else if (kind === 'spoon') { a.rotate(sx * .3); rr(a, -8, -10, 16, 100, 8); sh(a, PAL.silver, LW2); a.beginPath(); a.ellipse(0, 110, 22, 30, 0, 0, TAU); sh(a, PAL.silver, LW2); }
  else if (kind === 'cane') { rr(a, -9, -20, 18, 300, 9); sh(a, '#8a5a2e', LW2); }
  a.restore();
}
export function drawKey(a, s = 1) {
  a.save(); a.scale(s, s); a.lineCap = 'round';
  a.beginPath(); a.arc(0, 0, 13, 0, TAU); a.arc(0, 0, 6, 0, TAU, true); sh(a, PAL.silver, 5);
  rr(a, -4, 12, 8, 34, 3); sh(a, PAL.silver, 4); rr(a, 3, 34, 9, 5, 2); sh(a, PAL.silver, 3); rr(a, 3, 42, 7, 5, 2); sh(a, PAL.silver, 3);
  a.restore();
}
function ribbonBow(a, x, y, s) { a.save(); a.translate(x, y); a.scale(s, s); for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(sx * 30, -24, sx * 34, 0); a.quadraticCurveTo(sx * 30, 22, 0, 0); sh(a, PAL.ribbon, 4); a.beginPath(); a.moveTo(sx * 4, 4); a.lineTo(sx * 16, 40); a.lineTo(sx * 8, 38); a.closePath(); sh(a, PAL.ribbon, 3); } a.beginPath(); a.arc(0, 0, 7, 0, TAU); sh(a, '#b81a2a', 3); a.restore(); }

// ============ the mouse rig (front view) ============
// Pose (radians, 0 = rest): armL/armR = [shoulder, elbow]; legL/legR hip, kneeL/kneeR lift a foot (one-foot hop); sit 0..1;
// head tilt, earL/earR, eyes/blink/look/mouth/talk/brow; hold/holdL: 'slipper' 'cup' 'whisker' 'key' 'ribbonKey' 'whiskerKey'
// 'magnifier' (lensCrumb) 'napkin' 'medal' 'blanket' 'pillow' 'spoon' 'cane'; whisk = whisker twitch; slipperOff (Dot)
export const MOUSE = { W: 900, H: 1040, G: 1000, AX: .5 };
export const MOUSE_PTS = { face: [450, 360], r: 210 };
export const CAST = {
  DOT: { name: 'Princess Dot', fur: '#dcae72', outfit: 'gown', cloth: '#c58cf0', crown: 150, hm: .05 },
  KING: { name: 'The King', fur: '#a8693a', outfit: 'robe', cloth: '#d8423a', crown: 175, hm: .057 },
  LOCKSMITH: { name: 'The Locksmith', fur: '#8a5a36', outfit: 'apron', cloth: '#5aa86e', hm: .054 },
  GUARD: { name: 'The Tallest Guard', fur: '#9c9ca4', outfit: 'tunic', cloth: '#3f6fd8', cap: '#3f63b8', hm: .067 },
  GRANDPA: { name: 'Grandfather', fur: '#a9a9b0', outfit: 'cardigan', cloth: '#e0a33c', glasses: true, longWhiskers: true, hm: .052 },
  BABY: { name: 'The Royal Baby', fur: '#f4b9a4', outfit: 'romper', cloth: '#ffe27a', tuft: true, hm: .034 },
};
export function mouseFace(p = {}) { const t = (p.head || 0); return [450 + Math.sin(t) * 140, 360 + (p.sit || 0) * 110]; }
export function drawMouse(x, p = {}, C = CAST.DOT) {
  finish(x, MOUSE.W, MOUSE.H, a => {
    const sit = p.sit || 0, armL = p.armL || [.2, .15], armR = p.armR || [.2, .15], fur = C.fur, furS = shade(fur, .78), cloth = C.cloth, clothS = shade(cloth, .78), clothL = shade(cloth, 1.18);
    const drop = sit * 110, cx = 450;
    a.translate(0, drop); a.lineCap = 'round'; a.lineJoin = 'round';
    // tail: a pink curl to the right
    const tw = Math.sin(p.tailT || 0) * 30;
    a.beginPath(); a.moveTo(560, 860 - drop * .3); a.bezierCurveTo(700, 900, 770 + tw * .3, 760, 720 + tw, 690); a.quadraticCurveTo(690, 650, 730 + tw * .6, 620);
    a.lineWidth = 30; a.strokeStyle = INK; a.stroke(); a.lineWidth = 16; a.strokeStyle = PAL.tail; a.stroke();
    // legs + feet
    const long = C.outfit === 'gown' || C.outfit === 'robe';
    const legCol = C.outfit === 'tunic' ? '#2c4a9a' : C.outfit === 'romper' ? cloth : fur;
    const leg = (sx, hip, knee, bare) => {
      a.save(); a.translate(cx + sx * 62, 830);
      if (sit > .5) { a.rotate(-sx * .35); rr(a, -30, -10, 60, 60, 28); sh(a, legCol, LW2 + 1); a.beginPath(); a.ellipse(sx * 8, 70, 50, 32, 0, 0, TAU); sh(a, C.outfit === 'gown' && !bare ? '#ff9ec7' : PAL.pink, LW2 + 1); a.restore(); return; }
      a.rotate(-sx * hip); const L = 130 - knee * 70;
      rr(a, -30, -10, 60, L, 28); sh(a, legCol, LW2 + 1);
      a.beginPath(); a.ellipse(sx * 16, L + 6, 56, 25, 0, 0, TAU);
      if (C.outfit === 'gown' && !bare) { sh(a, '#ff9ec7', LW2 + 1); a.beginPath(); a.arc(sx * 16, L - 6, 9, 0, TAU); sh(a, '#fff', 3); }
      else if (C.outfit === 'tunic') sh(a, '#2a2a3a', LW2 + 1); else sh(a, PAL.pink, LW2 + 1);
      a.restore();
    };
    leg(-1, p.legL || 0, p.kneeL || 0, p.slipperOff === 'L'); leg(1, p.legR || 0, p.kneeR || 0, p.slipperOff === 'R');
    // body + outfit
    const body = () => blob(a, cx, 700, 150, 172, .03, 2);
    if (long) {
      const hem = sit > .5 ? 880 : 930, gw = C.outfit === 'gown' ? 200 : 185;
      const gown = () => { a.beginPath(); a.moveTo(cx - 92, 560); a.quadraticCurveTo(cx - gw * .9, 760, cx - gw, hem); a.quadraticCurveTo(cx, hem + 34, cx + gw, hem); a.quadraticCurveTo(cx + gw * .9, 760, cx + 92, 560); a.quadraticCurveTo(cx, 530, cx - 92, 560); a.closePath(); };
      crescent(a, gown, clothS, 28, 0, cloth); gown(); sh(a, null, LW);
      if (C.outfit === 'gown') {
        a.beginPath(); a.moveTo(cx - gw + 14, hem - 6); a.quadraticCurveTo(cx, hem + 26, cx + gw - 14, hem - 6); a.lineWidth = 16; a.strokeStyle = PAL.gold; a.stroke();
        rr(a, cx - 100, 640, 200, 26, 12); sh(a, '#ff7ab8', LW2); ribbonBow(a, cx, 652, .9);
        a.fillStyle = clothL; for (const [u, v] of [[-90, 760], [60, 800], [-30, 860], [110, 880], [-130, 870], [20, 720]]) { a.beginPath(); a.arc(cx + u, v, 9, 0, TAU); a.fill(); }
      } else {
        a.fillStyle = '#fffaf0'; rr(a, cx - 18, 600, 36, hem - 600, 14); a.fill(); a.lineWidth = LW2; a.strokeStyle = INK; a.stroke();
        a.fillStyle = INK; for (let k = 0; k < 6; k++) { a.beginPath(); a.ellipse(cx, 640 + k * 50, 5, 9, 0, 0, TAU); a.fill(); }
        a.beginPath(); a.moveTo(cx - 140, 600); a.quadraticCurveTo(cx, 520, cx + 140, 600); a.quadraticCurveTo(cx, 650, cx - 140, 600); sh(a, '#fffaf0', LW2);
        a.fillStyle = INK; for (const u of [-90, -45, 45, 90]) { a.beginPath(); a.ellipse(cx + u, 596, 5, 9, 0, 0, TAU); a.fill(); }
      }
    } else {
      crescent(a, body, furS, 26, 0, fur); body(); sh(a, null, LW);
      a.beginPath(); a.ellipse(cx, 735, 100, 120, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
      if (C.outfit === 'apron') {
        const sht = () => blob(a, cx, 690, 150, 160, .02, 3); a.save(); a.beginPath(); a.rect(0, 540, 900, 160); a.clip(); crescent(a, sht, clothS, 20, 0, cloth); sht(); sh(a, null, LW); a.restore();
        a.beginPath(); a.moveTo(cx - 110, 610); a.lineTo(cx + 110, 610); a.lineTo(cx + 120, 860); a.quadraticCurveTo(cx, 880, cx - 120, 860); a.closePath(); sh(a, '#fff3dc', LW2 + 1);
        rr(a, cx - 70, 700, 140, 80, 12); a.lineWidth = 6; a.strokeStyle = '#4a7fd0'; a.setLineDash([12, 9]); a.stroke(); a.setLineDash([]);
        a.beginPath(); a.moveTo(cx - 110, 610); a.lineTo(cx - 70, 560); a.moveTo(cx + 110, 610); a.lineTo(cx + 70, 560); a.lineWidth = 10; a.strokeStyle = INK; a.stroke();
        a.save(); a.translate(cx + 150, 790); for (const r of [-.4, 0, .4]) { a.save(); a.rotate(r); a.translate(0, 18); drawKey(a, .9); a.restore(); } a.beginPath(); a.arc(0, 0, 16, 0, TAU); a.lineWidth = 7; a.strokeStyle = PAL.goldS; a.stroke(); a.restore();
      } else if (C.outfit === 'tunic') {
        const tun = () => { a.beginPath(); a.moveTo(cx - 120, 560); a.lineTo(cx + 120, 560); a.quadraticCurveTo(cx + 170, 720, cx + 150, 860); a.lineTo(cx - 150, 860); a.quadraticCurveTo(cx - 170, 720, cx - 120, 560); a.closePath(); };
        crescent(a, tun, clothS, 24, 0, cloth); tun(); sh(a, null, LW);
        rr(a, cx - 158, 760, 316, 34, 10); sh(a, '#e8483f', LW2); rr(a, cx - 24, 756, 48, 42, 8); sh(a, PAL.gold, LW2);
        a.fillStyle = PAL.gold; for (const sx of [-1, 1]) for (let k = 0; k < 3; k++) { a.beginPath(); a.arc(cx + sx * 50, 610 + k * 50, 11, 0, TAU); a.fill(); a.lineWidth = 3; a.strokeStyle = INK; a.stroke(); }
        a.beginPath(); a.moveTo(cx - 70, 562); a.lineTo(cx, 610); a.lineTo(cx + 70, 562); a.lineWidth = 8; a.strokeStyle = PAL.gold; a.stroke();
      } else if (C.outfit === 'cardigan') {
        const cg = () => { a.beginPath(); a.moveTo(cx - 120, 560); a.lineTo(cx + 120, 560); a.quadraticCurveTo(cx + 175, 720, cx + 150, 870); a.lineTo(cx - 150, 870); a.quadraticCurveTo(cx - 175, 720, cx - 120, 560); a.closePath(); };
        crescent(a, cg, clothS, 24, 0, cloth); cg(); sh(a, null, LW);
        a.beginPath(); a.moveTo(cx - 60, 560); a.lineTo(cx - 10, 870); a.lineTo(cx + 10, 870); a.lineTo(cx + 60, 560); a.closePath(); sh(a, '#fffaf0', LW2);
        a.fillStyle = '#7a4a20'; for (let k = 0; k < 4; k++) { a.beginPath(); a.arc(cx + 40 - k * 8, 640 + k * 60, 10, 0, TAU); a.fill(); }
        rr(a, cx - 128, 740, 60, 46, 10); sh(a, clothS, LW2);
      } else if (C.outfit === 'romper') {
        const rp = () => { a.beginPath(); a.moveTo(cx - 110, 570); a.lineTo(cx + 110, 570); a.quadraticCurveTo(cx + 165, 720, cx + 140, 850); a.quadraticCurveTo(cx, 880, cx - 140, 850); a.quadraticCurveTo(cx - 165, 720, cx - 110, 570); a.closePath(); };
        crescent(a, rp, clothS, 22, 0, cloth); rp(); sh(a, null, LW);
        a.beginPath(); a.moveTo(cx - 100, 575); a.quadraticCurveTo(cx, 560, cx + 100, 575); a.lineTo(cx + 85, 720); a.quadraticCurveTo(cx, 740, cx - 85, 720); a.closePath(); sh(a, '#fffaf0', LW2 + 1);
        rr(a, cx - 45, 640, 90, 55, 10); a.lineWidth = 5; a.strokeStyle = '#4a7fd0'; a.setLineDash([10, 8]); a.stroke(); a.setLineDash([]);
      }
    }
    // arms: sleeve (upper + forearm) and a pink hand with a thumb
    const sleeve = C.outfit === 'gown' ? cloth : C.outfit === 'robe' ? cloth : C.outfit === 'apron' ? cloth : C.outfit === 'tunic' ? cloth : C.outfit === 'cardigan' ? cloth : C.outfit === 'romper' ? cloth : fur;
    const arm = (sx, [sA, eA], hold) => {
      a.save(); a.translate(cx + sx * 125, 600); a.rotate(-sx * sA);
      bar(a, 92, 56, sleeve); a.translate(0, 92); a.rotate(-sx * eA);
      bar(a, 84, 50, sleeve);
      if (C.outfit === 'robe') { rr(a, -32, 66, 64, 26, 12); sh(a, '#fffaf0', LW2); }
      a.translate(0, 112); a.beginPath(); a.arc(0, 0, 30, 0, TAU); sh(a, PAL.pink, LW2 + 1);
      a.beginPath(); a.ellipse(-sx * 25, -12, 12, 17, sx * .6, 0, TAU); sh(a, PAL.pink, LW2);
      if (hold) heldItem(a, hold, sx, p);
      a.restore();
    };
    if (C.outfit === 'gown') for (const sx of [-1, 1]) { a.beginPath(); a.arc(cx + sx * 118, 590, 50, 0, TAU); sh(a, clothL, LW2 + 1); }
    const UP = 1.35;
    if (armL[0] <= UP) arm(-1, armL, p.holdL); if (armR[0] <= UP) arm(1, armR, p.hold);
    // head on a neck pivot, ears on their own pivots
    a.save(); a.translate(cx, 560); a.rotate(p.head || 0); a.translate(-cx, -560);
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(cx + sx * 160, 270); a.rotate(sx * ea); const ex = sx * 50, ey = -55, r = 118;
      a.beginPath(); a.arc(ex, ey, r, 0, TAU); sh(a, fur, LW); a.beginPath(); a.arc(ex + sx * 4, ey + 6, r * .64, 0, TAU); a.fillStyle = PAL.earIn; a.fill(); a.restore();
    }
    const head = () => blob(a, cx, 360, 215, 188, .02, 8);
    crescent(a, head, furS, 26, 22, fur); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx, 440, 118, 78, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 128, 420, 34, 20, 0, 0, TAU); a.fill(); }
    if (p.cheeks) { a.fillStyle = 'rgba(255,140,140,.6)'; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 96, 440, 48, 40, 0, 0, TAU); a.fill(); } }
    brows(a, cx, 342, .6, p.brow, 118, 112, 40);
    eye(a, cx - 72, 345, 30, 44, { ...p, cx }); eye(a, cx + 72, 345, 30, 44, { ...p, cx });
    if (C.glasses) { a.lineWidth = 9; a.strokeStyle = '#6b4a2a'; for (const sx of [-1, 1]) { a.beginPath(); a.arc(cx + sx * 72, 345, 58, 0, TAU); a.stroke(); } a.beginPath(); a.moveTo(cx - 16, 340); a.quadraticCurveTo(cx, 326, cx + 16, 340); a.stroke(); }
    const ww = p.whisk || 0, wl = C.longWhiskers ? 235 : 168;
    a.lineWidth = C.longWhiskers ? 7 : 4;
    for (const sx of [-1, 1]) for (const dy of [-12, 12]) { a.beginPath(); a.moveTo(cx + sx * 60, 428 + dy); a.lineTo(cx + sx * wl, 418 + dy * 2.4 + Math.sin(ww + dy) * 14 * (ww ? 1 : 0)); a.strokeStyle = INK; a.stroke(); if (C.longWhiskers) { a.lineWidth = 3; a.strokeStyle = PAL.silver; a.stroke(); a.lineWidth = 7; } }
    mouth(a, cx, 448, 30, p, .8);
    a.beginPath(); a.ellipse(cx, 410, 24, 17, 0, 0, TAU); sh(a, '#ff7f8f', LW2);
    a.beginPath(); a.ellipse(cx - 8, 405, 8, 5, 0, 0, TAU); a.fillStyle = 'rgba(255,255,255,.6)'; a.fill();
    if (C.crown) { const w = C.crown, by = 196, pts = 5; a.beginPath(); a.moveTo(cx - w / 2, by); for (let k = 0; k <= pts * 2; k++) { const u = k / (pts * 2); a.lineTo(cx - w / 2 + u * w, by - (k % 2 ? w * .18 : w * .42)); } a.lineTo(cx + w / 2, by); a.closePath(); sh(a, PAL.gold, LW2 + 1); rr(a, cx - w / 2, by - 14, w, 22, 6); sh(a, PAL.goldS, LW2); a.beginPath(); a.arc(cx, by - w * .2, w * .08, 0, TAU); sh(a, PAL.gem, LW2); }
    if (C.cap) { a.beginPath(); a.moveTo(cx - 175, 250); a.quadraticCurveTo(cx - 150, 120, cx, 118); a.quadraticCurveTo(cx + 150, 120, cx + 175, 250); a.closePath(); crescent(a, () => { a.beginPath(); a.moveTo(cx - 175, 250); a.quadraticCurveTo(cx - 150, 120, cx, 118); a.quadraticCurveTo(cx + 150, 120, cx + 175, 250); a.closePath(); }, shade(C.cap, .78), 0, 16, C.cap); a.beginPath(); a.moveTo(cx - 175, 250); a.quadraticCurveTo(cx - 150, 120, cx, 118); a.quadraticCurveTo(cx + 150, 120, cx + 175, 250); a.closePath(); sh(a, null, LW); rr(a, cx - 190, 238, 380, 30, 14); sh(a, shade(C.cap, .7), LW2); a.beginPath(); a.arc(cx, 160, 22, 0, TAU); sh(a, PAL.gold, LW2); }
    if (C.tuft) { a.beginPath(); a.moveTo(cx - 10, 176); a.bezierCurveTo(cx - 20, 120, cx + 40, 110, cx + 30, 150); a.lineWidth = 12; a.strokeStyle = INK; a.stroke(); a.lineWidth = 6; a.strokeStyle = shade(fur, .8); a.stroke(); }
    a.restore();
    if (armL[0] > UP) arm(-1, armL, p.holdL); if (armR[0] > UP) arm(1, armR, p.hold);
  });
}

// ============ the rocking horse (toy, front head on a side body, rockers) ============
// Pose: eyes 'open'|'swirl'|'sleepy'|'closed', mouth 'smile'|'wavy'|'flat', sick 0..1 (green face), pillow (under its head)
export const HORSE = { W: 1040, H: 900, G: 860, AX: .5 };
export function drawHorse(x, p = {}) {
  finish(x, HORSE.W, HORSE.H, a => {
    a.lineCap = 'round'; a.lineJoin = 'round';
    const br = '#c27f45', brS = '#9a5f2e', mane = '#6e3e1c';
    a.beginPath(); a.moveTo(90, 780); a.quadraticCurveTo(520, 900, 950, 780); a.lineWidth = 46; a.strokeStyle = INK; a.stroke(); a.lineWidth = 30; a.strokeStyle = PAL.woodL; a.stroke();
    for (const lx of [330, 420, 620, 710]) { rr(a, lx - 26, 560, 52, 240, 20); sh(a, br, LW2 + 1); }
    a.beginPath(); a.moveTo(800, 520); a.quadraticCurveTo(930, 560, 900, 720); a.quadraticCurveTo(860, 640, 790, 600); a.closePath(); sh(a, mane, LW2 + 1);
    const body = () => blob(a, 540, 540, 260, 130, .02, 4); crescent(a, body, brS, 0, 22, br); body(); sh(a, null, LW);
    rr(a, 440, 430, 180, 110, 30); sh(a, '#e8483f', LW2 + 1); rr(a, 470, 520, 120, 40, 14); sh(a, PAL.gold, LW2);
    a.save(); a.translate(280, 330);
    for (const sx of [-1, 1]) { a.beginPath(); a.moveTo(sx * 60, -150); a.lineTo(sx * 120, -250); a.lineTo(sx * 150, -120); a.closePath(); sh(a, br, LW); a.beginPath(); a.moveTo(sx * 80, -150); a.lineTo(sx * 118, -215); a.lineTo(sx * 132, -140); a.closePath(); a.fillStyle = PAL.earIn; a.fill(); }
    const hd = () => blob(a, 0, 0, 175, 165, .02, 7); crescent(a, hd, brS, 0, 22, br); hd(); sh(a, null, LW);
    a.beginPath(); a.moveTo(-70, -150); a.quadraticCurveTo(0, -230, 80, -150); a.quadraticCurveTo(20, -120, -70, -150); sh(a, mane, LW2);
    if (p.sick) { a.save(); hd(); a.clip(); a.fillStyle = `rgba(120,200,90,${.45 * p.sick})`; a.fillRect(-200, -200, 400, 400); a.restore(); }
    a.beginPath(); a.ellipse(0, 80, 120, 72, 0, 0, TAU); sh(a, '#ffe0b8', LW2);
    a.fillStyle = INK; for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(sx * 40, 62, 10, 14, 0, 0, TAU); a.fill(); }
    eye(a, -60, -30, 26, 36, { eyes: p.eyes || 'open', blink: p.blink || 0, look: p.look || [0, 0], cx: 0 });
    eye(a, 60, -30, 26, 36, { eyes: p.eyes || 'open', blink: p.blink || 0, look: p.look || [0, 0], cx: 0 });
    mouth(a, 0, 104, 54, { mouth: p.mouth || 'smile' }, 1);
    a.restore();
    if (p.pillow) { rr(a, 120, 470, 200, 90, 40); sh(a, '#ffe27a', LW2); }
    if (p.zz) { a.font = '80px "Lilita One"'; a.fillStyle = '#5a7fe0'; a.lineWidth = 8; a.strokeStyle = '#fff'; for (const [u, v, s] of [[470, 160, 1], [560, 90, .8]]) { a.save(); a.translate(u, v); a.scale(s, s); a.strokeText('z', 0, 0); a.fillText('z', 0, 0); a.restore(); } }
  });
}

// ============ the set ============
// The palace, cut away like a doll's house (one back card): the downstairs hall wall (arched windows, the King's portrait), the
// upstairs nursery (starry wallpaper, a round window, a toy shelf), the partition wall with the nursery door (the door itself is a
// separate swinging piece), the landing and the grand staircase down to the right. Stage x = (u - .5) * PAL_W.
export const PAL_W = .40, PAL_H = .27, FLOOR2 = .12;
export const NURSERY_U = [0, .46], DOOR_U = .5, LANDING_U = [.54, .68], STAIR_U = [.68, .93];
export const stageX = u => (u - .5) * PAL_W;
/* the stair treads: y (stage) of the step under stage x on the staircase (9 steps from the landing down to the floor) */
export function stairY(xs) { const u = xs / PAL_W + .5, k = clamp((u - STAIR_U[0]) / (STAIR_U[1] - STAIR_U[0])); return FLOOR2 * (1 - Math.ceil(k * 9 - 1e-6) / 9); }
export function palace() {
  return cut(PAL_W, PAL_H, (x, W, H) => {
    const Y = ys => H * (1 - ys / PAL_H), U = u => W * u, fy = Y(FLOOR2);
    // roofline: crenellations + two turret caps with flags
    x.save(); const top = Y(.236);
    x.beginPath(); x.moveTo(0, H); x.lineTo(0, top); for (let i = 0; i < 16; i++) { const u0 = i / 16, u1 = (i + .5) / 16; x.lineTo(U(u0), top - 30); x.lineTo(U(u1), top - 30); x.lineTo(U(u1), top); x.lineTo(U((i + 1) / 16), top); } x.lineTo(W, H); x.closePath();
    crescent(x, () => { x.beginPath(); x.rect(0, top - 30, W, H - top + 30); }, '#d9c2a0', 0, 20, '#f6e3c4'); x.restore();
    x.beginPath(); x.moveTo(0, H); x.lineTo(0, top); for (let i = 0; i < 16; i++) { const u0 = i / 16, u1 = (i + .5) / 16; x.lineTo(U(u0), top - 30); x.lineTo(U(u1), top - 30); x.lineTo(U(u1), top); x.lineTo(U((i + 1) / 16), top); } x.lineTo(W, H); x.closePath(); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();
    for (const u of [.08, .92]) { rr(x, U(u) - 60, top - 150, 120, 140, 10); sh(x, '#f6e3c4', LW2 + 1); x.beginPath(); x.moveTo(U(u) - 80, top - 145); x.lineTo(U(u), top - 280); x.lineTo(U(u) + 80, top - 145); x.closePath(); sh(x, '#5a8cf0', LW); x.beginPath(); x.moveTo(U(u), top - 280); x.lineTo(U(u), top - 360); x.lineWidth = 8; x.strokeStyle = INK; x.stroke(); x.beginPath(); x.moveTo(U(u), top - 360); x.lineTo(U(u) + 70, top - 340); x.lineTo(U(u), top - 318); x.closePath(); sh(x, '#ff5a7a', LW2); }
    // ---- downstairs hall wall (under the nursery)
    const hall = [0, fy, U(LANDING_U[0]), H - fy];
    x.fillStyle = '#ffe8d2'; x.fillRect(...hall); x.fillStyle = '#ffd4c4'; for (let i = 0; i < 22; i++) x.fillRect(U(i / 22 * .54), fy, U(.012), H - fy);
    x.fillStyle = '#e88a8a'; x.fillRect(0, H - (H - fy) * .3, U(.54), (H - fy) * .3); x.lineWidth = LW2; x.strokeStyle = INK; x.strokeRect(0, H - (H - fy) * .3, U(.54), (H - fy) * .3);
    for (const u of [.09, .41]) { const wx = U(u), ww = W * .09, wy = fy + (H - fy) * .14, wh = (H - fy) * .52; const arch = () => { x.beginPath(); x.moveTo(wx - ww / 2, wy + wh); x.lineTo(wx - ww / 2, wy + ww / 2); x.arc(wx, wy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(wx + ww / 2, wy + wh); x.closePath(); };
      arch(); x.fillStyle = '#8fd4ff'; x.fill(); x.save(); arch(); x.clip(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(wx - ww * .1, wy + wh * .45, ww * .3, ww * .12, 0, 0, TAU); x.fill(); x.fillStyle = '#7cc453'; x.fillRect(wx - ww, wy + wh * .8, ww * 2, wh); x.restore(); arch(); x.lineWidth = LW; x.strokeStyle = INK; x.stroke(); x.beginPath(); x.moveTo(wx, wy + 10); x.lineTo(wx, wy + wh); x.moveTo(wx - ww / 2, wy + wh * .55); x.lineTo(wx + ww / 2, wy + wh * .55); x.lineWidth = 7; x.stroke();
      for (const sx of [-1, 1]) { x.beginPath(); x.moveTo(wx + sx * ww * .62, wy - 14); x.quadraticCurveTo(wx + sx * ww * .45, wy + wh * .5, wx + sx * ww * .7, wy + wh + 10); x.lineTo(wx + sx * ww * .85, wy + wh + 10); x.lineTo(wx + sx * ww * .8, wy - 14); x.closePath(); sh(x, '#c8327a', LW2); } }
    { const px = U(.25), py = fy + (H - fy) * .18, pw = W * .1, ph = (H - fy) * .44; rr(x, px - pw / 2 - 16, py - 16, pw + 32, ph + 32, 10); sh(x, PAL.gold, LW); rr(x, px - pw / 2, py, pw, ph, 6); sh(x, '#9fd0e8', LW2);
      x.beginPath(); x.ellipse(px, py + ph * .95, pw * .36, ph * .32, 0, Math.PI, 0); x.fillStyle = '#d8423a'; x.fill(); x.beginPath(); x.arc(px, py + ph * .5, pw * .26, 0, TAU); x.fillStyle = '#a8693a'; x.fill(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke();
      for (const sx of [-1, 1]) { x.beginPath(); x.arc(px + sx * pw * .24, py + ph * .3, pw * .13, 0, TAU); x.fillStyle = '#a8693a'; x.fill(); x.stroke(); }
      x.fillStyle = PAL.gold; x.beginPath(); x.moveTo(px - pw * .2, py + ph * .3); for (let k = 0; k <= 6; k++) x.lineTo(px - pw * .2 + k * pw * .4 / 6, py + ph * (k % 2 ? .22 : .14)); x.lineTo(px + pw * .2, py + ph * .3); x.closePath(); x.fill(); x.stroke();
      x.fillStyle = INK; for (const sx of [-1, 1]) { x.beginPath(); x.arc(px + sx * pw * .09, py + ph * .48, 6, 0, TAU); x.fill(); } }
    // ---- upstairs: the nursery
    const nT = Y(.236), nx0 = U(NURSERY_U[0]), nx1 = U(NURSERY_U[1]);
    x.fillStyle = '#cfe8ff'; x.fillRect(nx0, nT, nx1 - nx0, fy - nT);
    x.fillStyle = '#ffffff'; const R = mulberry(9); for (let i = 0; i < 40; i++) { const sx = nx0 + R() * (nx1 - nx0), sy = nT + 20 + R() * (fy - nT - 60); x.save(); x.translate(sx, sy); x.beginPath(); for (let k = 0; k < 10; k++) { const an = k / 10 * TAU - Math.PI / 2, r = k % 2 ? 6 : 15; x.lineTo(Math.cos(an) * r, Math.sin(an) * r); } x.closePath(); x.fillStyle = i % 3 ? '#ffffff' : '#ffe27a'; x.fill(); x.restore(); }
    for (let i = 0; i < 12; i++) { const bx = nx0 + (nx1 - nx0) * (i + .5) / 12; x.beginPath(); x.moveTo(bx - 34, nT + 26); x.lineTo(bx + 34, nT + 26); x.lineTo(bx, nT + 86); x.closePath(); sh(x, ['#ff7aa8', '#ffd23f', '#7cc8ff', '#9be07a'][i % 4], 4); }
    x.beginPath(); x.moveTo(nx0, nT + 26); for (let i = 0; i <= 12; i++) x.lineTo(nx0 + (nx1 - nx0) * i / 12, nT + 26 + (i % 2) * 6); x.lineWidth = 5; x.strokeStyle = INK; x.stroke();
    { const wx = U(.27), wy = nT + (fy - nT) * .42, r = (fy - nT) * .2; x.beginPath(); x.arc(wx, wy, r, 0, TAU); sh(x, '#8fd4ff', LW); x.save(); x.beginPath(); x.arc(wx, wy, r, 0, TAU); x.clip(); x.fillStyle = '#fff'; x.beginPath(); x.ellipse(wx + r * .2, wy - r * .2, r * .5, r * .2, 0, 0, TAU); x.fill(); x.restore(); x.beginPath(); x.moveTo(wx - r, wy); x.lineTo(wx + r, wy); x.moveTo(wx, wy - r); x.lineTo(wx, wy + r); x.lineWidth = 8; x.strokeStyle = INK; x.stroke(); }
    { const sx0 = U(.33), sx1 = U(.44), sy = nT + (fy - nT) * .3; rr(x, sx0, sy, sx1 - sx0, 16, 6); sh(x, PAL.wood, LW2); for (const [u, c] of [[.35, '#ff5a5a'], [.39, '#5aa8ff'], [.42, '#ffd23f']]) { rr(x, U(u) - 22, sy - 60, 44, 60, 8); sh(x, c, LW2); } }
    x.lineWidth = LW; x.strokeStyle = INK; x.strokeRect(nx0, nT, nx1 - nx0, fy - nT);
    // ---- the partition wall with the nursery doorway (the door is a separate piece) + landing wall + stair hall
    x.fillStyle = '#f2d9b8'; x.fillRect(U(.46), nT, U(.08), fy - nT); x.strokeRect(U(.46), nT, U(.08), fy - nT);
    { const dw = W * .065, dh = (fy - nT) * .58, dx = U(DOOR_U) - dw / 2, dy = fy - dh; rr(x, dx - 14, dy - 14, dw + 28, dh + 14, 16); sh(x, PAL.woodS, LW2); rr(x, dx, dy, dw, dh, 12); x.fillStyle = '#ffd98a'; x.fill(); x.lineWidth = LW2; x.stroke(); }
    x.fillStyle = '#fff3c4'; x.fillRect(U(.54), nT, W - U(.54), H - nT); x.strokeRect(U(.54), nT, W - U(.54), H - nT);
    x.fillStyle = '#ffe8a8'; for (let i = 0; i < 10; i++) x.fillRect(U(.54) + (W - U(.54)) * i / 10, nT, U(.01), H - nT);
    { const wx = U(.82), ww = W * .07, wy = nT + 40, wh = (H - nT) * .34; const arch = () => { x.beginPath(); x.moveTo(wx - ww / 2, wy + wh); x.lineTo(wx - ww / 2, wy + ww / 2); x.arc(wx, wy + ww / 2, ww / 2, Math.PI, 0); x.lineTo(wx + ww / 2, wy + wh); x.closePath(); }; arch(); x.fillStyle = '#8fd4ff'; x.fill(); arch(); x.lineWidth = LW; x.stroke(); x.beginPath(); x.moveTo(wx, wy + 10); x.lineTo(wx, wy + wh); x.lineWidth = 7; x.stroke(); }
    // the staircase: wooden treads with a red runner, a banister above
    const sxU = k => STAIR_U[0] + (STAIR_U[1] - STAIR_U[0]) * k / 9;
    x.beginPath(); x.moveTo(U(STAIR_U[0]), fy); for (let k = 0; k < 9; k++) { const yk = Y(FLOOR2 * (1 - (k + 1) / 9)); x.lineTo(U(sxU(k + 1)), Y(FLOOR2 * (1 - k / 9))); x.lineTo(U(sxU(k + 1)), yk); } x.lineTo(U(STAIR_U[1]), H); x.lineTo(U(STAIR_U[0]), H); x.closePath();
    crescent(x, () => { x.beginPath(); x.moveTo(U(STAIR_U[0]), fy); x.lineTo(U(STAIR_U[1]), H); x.lineTo(U(STAIR_U[0]), H); x.closePath(); }, PAL.woodS, 0, 0, PAL.wood);
    x.beginPath(); x.moveTo(U(STAIR_U[0]), fy); for (let k = 0; k < 9; k++) { x.lineTo(U(sxU(k + 1)), Y(FLOOR2 * (1 - k / 9))); x.lineTo(U(sxU(k + 1)), Y(FLOOR2 * (1 - (k + 1) / 9))); } x.lineTo(U(STAIR_U[1]), H); x.lineTo(U(STAIR_U[0]), H); x.closePath(); x.fillStyle = PAL.wood; x.fill(); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();
    for (let k = 0; k < 9; k++) { const x0 = U(sxU(k)), x1 = U(sxU(k + 1)), yt = Y(FLOOR2 * (1 - k / 9)); x.fillStyle = '#d8423a'; x.fillRect(x0 + (x1 - x0) * .15, yt - 2, (x1 - x0) * .7, 14); x.fillStyle = PAL.woodS; x.fillRect(x0, yt, x1 - x0, 8); }
    x.beginPath(); x.moveTo(U(STAIR_U[0]) - 10, fy - 150); x.lineTo(U(STAIR_U[1]), H - 150); x.lineWidth = 22; x.strokeStyle = INK; x.stroke(); x.lineWidth = 12; x.strokeStyle = PAL.woodL; x.stroke();
    for (let k = 0; k <= 9; k++) { const bx = U(sxU(k)), by = Y(FLOOR2 * (1 - k / 9)); x.beginPath(); x.moveTo(bx, by); x.lineTo(bx, by - 150 + 4); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = PAL.woodL; x.stroke(); }
    // the hall's ceiling line / upstairs floor edge
    rr(x, 0, fy - 8, U(LANDING_U[1]), 22, 6); sh(x, PAL.woodS, LW2);
  }, { pad: 40, border: 12 });
}
// the nursery door: arched wooden door with a big brass lock + keyhole; hinge on its left edge (ax 0)
export function nurseryDoor(wm, hm) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(0, H); x.lineTo(0, W / 2); x.arc(W / 2, W / 2, W / 2, Math.PI, 0); x.lineTo(W, H); x.closePath(); };
    crescent(x, p, '#9c4a2a', 16, 0, '#d0703e'); p(); sh(x, null, LW);
    x.strokeStyle = '#8a3a20'; x.lineWidth = 6; for (const u of [.33, .66]) { x.beginPath(); x.moveTo(W * u, H * .2); x.lineTo(W * u, H * .98); x.stroke(); }
    rr(x, W * .62, H * .5, W * .3, H * .18, 10); sh(x, PAL.gold, LW2); x.beginPath(); x.arc(W * .77, H * .57, W * .05, 0, TAU); x.fillStyle = INK; x.fill(); x.fillRect(W * .76, H * .57, W * .02, H * .06);
    x.beginPath(); x.arc(W * .5, H * .3, W * .14, 0, TAU); sh(x, '#ffe27a', LW2); x.beginPath(); x.arc(W * .53, H * .29, W * .1, 0, TAU); x.fillStyle = '#d0703e'; x.fill();
  }, { ax: 0, border: 10 });
}
// the clockwork moon: a crescent moon on a music-box drum with a winding key; the moon turns (separate piece) above the box
export function musicBox(wm) { return cut(wm, wm * .7, (x, W, H) => { rr(x, 0, H * .3, W, H * .7, 14); sh(x, '#ff9ec7', LW); x.fillStyle = PAL.gold; x.fillRect(0, H * .3, W, H * .1); x.strokeRect(0, H * .3, W, H * .1); for (const u of [.25, .5, .75]) { x.beginPath(); x.arc(W * u, H * .7, W * .06, 0, TAU); sh(x, '#fff', 4); } rr(x, W * .45, 0, W * .1, H * .32, 6); sh(x, PAL.silver, LW2); }, { border: 10 }); }
export function moonToy(wm) { return cut(wm, wm, (x, W, H) => { const p = () => { x.beginPath(); x.arc(W * .5, H * .5, W * .45, .5, TAU - .5); x.arc(W * .72, H * .5, W * .36, TAU - .75, .75, true); x.closePath(); }; crescent(x, p, '#f2b81e', 0, 14, '#ffe14a'); p(); sh(x, null, LW); x.beginPath(); x.arc(W * .3, H * .45, W * .04, 0, TAU); x.fillStyle = INK; x.fill(); x.beginPath(); x.arc(W * .32, H * .62, W * .08, .3, 2.6); x.lineWidth = 6; x.strokeStyle = INK; x.stroke(); for (const [u, v] of [[.85, .2], [.9, .8]]) { x.beginPath(); x.arc(W * u, H * v, W * .05, 0, TAU); sh(x, '#fff', 3); } }, { ay: .5, border: 10 }); }
export function windKey(wm) { return cut(wm, wm, (x, W, H) => { for (const sx of [-1, 1]) { x.beginPath(); x.ellipse(W * .5 + sx * W * .25, H * .5, W * .22, H * .16, 0, 0, TAU); sh(x, PAL.silver, LW2); } x.beginPath(); x.arc(W * .5, H * .5, W * .08, 0, TAU); sh(x, PAL.silverS, 3); }, { ay: .5, border: 6 }); }
export function crib(wm) {
  return cut(wm, wm * .8, (x, W, H) => {
    for (const u of [0, .92]) { rr(x, W * u, H * .05, W * .08, H * .95, 8); sh(x, '#ffb3d0', LW2 + 1); x.beginPath(); x.arc(W * (u + .04), H * .05, W * .05, 0, TAU); sh(x, PAL.gold, LW2); }
    rr(x, W * .04, H * .62, W * .92, H * .22, 10); sh(x, '#ffd1e3', LW2 + 1);
    rr(x, W * .04, H * .3, W * .92, H * .08, 6); sh(x, '#ffb3d0', LW2);
    for (let i = 1; i < 10; i++) { rr(x, W * (.04 + i * .092) - 6, H * .36, 12, H * .28, 4); sh(x, '#ffb3d0', 4); }
    x.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { x.beginPath(); x.arc(W * (.14 + i * .14), H * .73, 9, 0, TAU); x.fill(); }
  }, { border: 10 });
}
// the hall furniture
export function teaTable(wm) {
  return cut(wm, wm * .42, (x, W, H) => {
    const cloth = () => { x.beginPath(); x.moveTo(W * .04, H * .2); x.lineTo(W * .96, H * .2); x.quadraticCurveTo(W * 1.0, H * .7, W * .9, H); x.lineTo(W * .1, H); x.quadraticCurveTo(0, H * .7, W * .04, H * .2); x.closePath(); };
    crescent(x, cloth, '#e7c8f0', 0, 0, '#fbe8ff'); cloth(); sh(x, null, LW);
    x.fillStyle = '#c58cf0'; for (let i = 0; i < 9; i++) { x.beginPath(); x.arc(W * (.1 + i * .1), H * .98, W * .03, Math.PI, 0); x.fill(); }
    x.lineWidth = 5; x.strokeStyle = '#c58cf0'; x.beginPath(); x.moveTo(W * .06, H * .32); x.lineTo(W * .94, H * .32); x.stroke();
    // the silver tea tray on top (its front rim at the top of the card)
    x.beginPath(); x.ellipse(W * .5, H * .16, W * .44, H * .1, 0, 0, TAU); sh(x, PAL.silver, LW2 + 1); x.beginPath(); x.ellipse(W * .5, H * .14, W * .38, H * .06, 0, 0, TAU); x.fillStyle = '#f4f8fc'; x.fill();
    x.beginPath(); x.ellipse(W * .32, H * .1, W * .1, H * .02, -.1, 0, TAU); x.fillStyle = 'rgba(255,255,255,.9)'; x.fill();
  }, { border: 12 });
}
export function breakfastTable(wm) {
  return cut(wm, wm * .36, (x, W, H) => {
    const cloth = () => { x.beginPath(); x.moveTo(0, H * .25); x.lineTo(W, H * .25); x.lineTo(W * .98, H); x.lineTo(W * .02, H); x.closePath(); };
    crescent(x, cloth, '#dfe8f4', 18, 0, '#ffffff'); cloth(); sh(x, null, LW);
    x.fillStyle = '#ff9ec7'; for (let i = 0; i < 12; i++) { x.beginPath(); x.moveTo(W * (i / 12), H); x.lineTo(W * ((i + .5) / 12), H * .9); x.lineTo(W * ((i + 1) / 12), H); x.fill(); }
    x.lineWidth = 6; x.strokeStyle = '#7cc8ff'; for (const v of [.42, .5]) { x.beginPath(); x.moveTo(W * .02, H * v); x.lineTo(W * .98, H * v); x.stroke(); }
    // breakfast on top: plates, a jam jar, a bread loaf, a fruit bowl, a teapot
    for (const u of [.15, .85]) { x.beginPath(); x.ellipse(W * u, H * .24, W * .09, H * .05, 0, 0, TAU); sh(x, '#fff', LW2); }
    rr(x, W * .27, H * .02, W * .1, H * .2, 10); sh(x, '#ff5a7a', LW2); rr(x, W * .26, 0, W * .12, H * .06, 6); sh(x, '#fff3c4', LW2);
    x.beginPath(); x.ellipse(W * .5, H * .14, W * .12, H * .12, 0, Math.PI, 0); x.closePath(); sh(x, '#e0a85a', LW2); for (const u of [-.06, 0, .06]) { x.beginPath(); x.moveTo(W * (.5 + u) - 10, H * .08); x.lineTo(W * (.5 + u) + 10, H * .14); x.lineWidth = 5; x.strokeStyle = '#b8742e'; x.stroke(); }
    x.beginPath(); x.ellipse(W * .7, H * .2, W * .09, H * .06, 0, 0, Math.PI); x.closePath(); sh(x, '#7cc8ff', LW2);
    for (const [u, v, c] of [[.66, .12, '#ff5a5a'], [.71, .1, '#ffd23f'], [.75, .13, '#9be07a']]) { x.beginPath(); x.arc(W * u, H * v, W * .03, 0, TAU); sh(x, c, 4); }
  }, { border: 12 });
}
export function cushion(wm) {
  return cut(wm, wm * .45, (x, W, H) => {
    const p = () => { x.beginPath(); x.moveTo(W * .06, H * .3); x.quadraticCurveTo(W * .5, H * .12, W * .94, H * .3); x.quadraticCurveTo(W * 1.02, H * .65, W * .94, H); x.quadraticCurveTo(W * .5, H * .9, W * .06, H); x.quadraticCurveTo(-W * .02, H * .65, W * .06, H * .3); x.closePath(); };
    crescent(x, p, PAL.velvetS, 0, 18, PAL.velvet); p(); sh(x, null, LW);
    x.beginPath(); x.arc(W * .5, H * .6, W * .04, 0, TAU); sh(x, PAL.gold, LW2);
    for (const [u, v] of [[.06, .3], [.94, .3], [.06, 1], [.94, 1]]) { x.beginPath(); x.moveTo(W * u, H * v); x.lineTo(W * u + (u < .5 ? -14 : 14), H * v + 26); x.lineWidth = 10; x.strokeStyle = PAL.gold; x.stroke(); }
  }, { border: 12 });
}
export function stepBlock(wm) { return cut(wm, wm * .42, (x, W, H) => { rr(x, 0, H * .1, W, H * .9, 8); crescent(x, () => rr(x, 0, H * .1, W, H * .9, 8), PAL.woodS, 0, 14, PAL.wood); rr(x, 0, H * .1, W, H * .9, 8); sh(x, null, LW); x.fillStyle = '#d8423a'; x.fillRect(W * .15, H * .1, W * .7, H * .16); x.lineWidth = 4; x.strokeStyle = PAL.woodS; for (const v of [.5, .75]) { x.beginPath(); x.moveTo(W * .05, H * v); x.lineTo(W * .95, H * v); x.stroke(); } }, { border: 10 }); }
export function engineCar(wm) {
  return cut(wm, wm * .8, (x, W, H) => {
    rr(x, W * .05, H * .45, W * .9, H * .35, 10); sh(x, '#3fae6a', LW); rr(x, W * .55, H * .12, W * .38, H * .4, 8); sh(x, '#3fae6a', LW); rr(x, W * .62, H * .2, W * .24, H * .18, 6); sh(x, '#bfe9ff', LW2);
    rr(x, W * .14, H * .18, W * .14, H * .3, 6); sh(x, '#2a2a3a', LW2); rr(x, W * .1, H * .12, W * .22, H * .08, 4); sh(x, '#ff5a5a', LW2);
    for (const u of [.25, .7]) { x.beginPath(); x.arc(W * u, H * .85, H * .14, 0, TAU); sh(x, '#ff5a5a', LW2); x.beginPath(); x.arc(W * u, H * .85, H * .05, 0, TAU); x.fillStyle = PAL.gold; x.fill(); }
    x.beginPath(); x.arc(W * .05, H * .6, W * .04, 0, TAU); sh(x, PAL.gold, 4);
  }, { border: 8 });
}
export function flourWagon(wm, full = 1) {
  return cut(wm, wm * .7, (x, W, H) => {
    if (full > 0) { x.beginPath(); x.moveTo(W * .1, H * .35); x.quadraticCurveTo(W * .5, H * (.35 - .3 * full), W * .9, H * .35); x.closePath(); sh(x, PAL.flour, LW2); }
    rr(x, W * .06, H * .32, W * .88, H * .42, 8); sh(x, '#5a8cf0', LW); x.fillStyle = '#ffd23f'; x.font = `700 ${H * .22}px Fredoka`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('FLOUR', W * .5, H * .54);
    for (const u of [.25, .75]) { x.beginPath(); x.arc(W * u, H * .82, H * .14, 0, TAU); sh(x, '#ff5a5a', LW2); x.beginPath(); x.arc(W * u, H * .82, H * .05, 0, TAU); x.fillStyle = PAL.gold; x.fill(); }
  }, { border: 8 });
}
export function teaCup(wm) { return cut(wm, wm * .75, (x, W, H) => { rr(x, W * .05, H * .05, W * .8, H * .85, 14); sh(x, '#ffffff', LW2 + 1); x.beginPath(); x.arc(W * .88, H * .45, W * .14, -1.3, 1.3); x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = '#fff'; x.stroke(); x.fillStyle = '#4fb6ff'; for (const u of [.25, .45, .65]) { x.beginPath(); x.arc(W * u, H * .45, W * .06, 0, TAU); x.fill(); } }, { border: 8 }); }
export function spoonProp(wm) { return cut(wm, wm * .3, (x, W, H) => { rr(x, 0, H * .35, W * .7, H * .3, H * .15); sh(x, PAL.silver, LW2); x.beginPath(); x.ellipse(W * .82, H * .5, W * .17, H * .45, 0, 0, TAU); sh(x, PAL.silver, LW2); x.beginPath(); x.moveTo(W * .74, H * .3); x.lineTo(W * .9, H * .66); x.lineWidth = 6; x.strokeStyle = '#ff4f7b'; x.stroke(); }, { border: 6 }); }
export function milkTrail(wm) { return cut(wm, wm * .22, (x, W, H) => { x.fillStyle = PAL.milk; x.strokeStyle = '#b8c8d8'; x.lineWidth = 4; for (const [u, r] of [[.08, .5], [.28, .42], [.5, .38], [.7, .32], [.9, .28]]) { x.beginPath(); x.ellipse(W * u, H * .55, H * r, H * r * .7, 0, 0, TAU); x.fill(); x.stroke(); } }, { border: 6 }); }
export function puddle(wm) { return cut(wm, wm * .3, (x, W, H) => { x.beginPath(); x.ellipse(W * .5, H * .6, W * .48, H * .38, 0, 0, TAU); sh(x, '#ffffff', 4, '#9fb4c8'); x.beginPath(); x.ellipse(W * .35, H * .5, W * .12, H * .1, 0, 0, TAU); x.fillStyle = '#dfefff'; x.fill(); }, { border: 6 }); }
export function napkinTent(wm) { return cut(wm, wm * .45, (x, W, H) => { x.beginPath(); x.moveTo(0, H); x.lineTo(W * .5, 0); x.lineTo(W, H); x.closePath(); sh(x, '#fff', LW2); x.fillStyle = '#ff9ec7'; x.fillRect(W * .2, H * .8, W * .6, H * .08); }, { border: 8 }); }
export function flourHill(wm) { return cut(wm, wm * .5, (x, W, H) => { x.beginPath(); x.moveTo(0, H); x.quadraticCurveTo(W * .5, -H * .6, W, H); x.closePath(); sh(x, PAL.flour, LW2, '#c8bca8'); x.fillStyle = 'rgba(200,188,168,.6)'; for (const [u, v] of [[.4, .6], [.6, .7], [.5, .45]]) { x.beginPath(); x.arc(W * u, H * v, W * .04, 0, TAU); x.fill(); } }, { border: 6 }); }
export function keyProp(hm, ribbon = false, whisker = false) {
  return cut(hm * .55, hm, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .16); x.scale(W / 34, W / 34); drawKey(x, 1); x.restore();
    if (whisker) { x.beginPath(); x.moveTo(-W * .9, H * .02); x.quadraticCurveTo(W * .5, H * .26, W * 1.9, H * .0); x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = PAL.silver; x.stroke(); }
    if (ribbon) ribbonBow(x, W * .5, H * .05, W / 60);
  }, { ay: .02, border: 8 });
}
export function keyHook(wm) { return cut(wm, wm * .5, (x, W, H) => { rr(x, 0, H * .2, W, H * .5, 10); sh(x, PAL.wood, LW2); x.beginPath(); x.arc(W * .5, H * .7, W * .12, 0, Math.PI); x.lineWidth = 8; x.strokeStyle = PAL.goldS; x.stroke(); }, { border: 8 }); }
export function pottedPlant(hm, seed) { return cut(hm * .7, hm, (x, W, H) => { const R = mulberry(seed); for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * .32, L = H * (.55 + R() * .15); x.save(); x.translate(W * .5, H * .6); x.rotate(a + Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-W * .14, -L * .5, 0, -L); x.quadraticCurveTo(W * .14, -L * .5, 0, 0); sh(x, ['#5cbf48', '#7cc84c', '#4ea83d'][i % 3], LW2); x.restore(); } x.beginPath(); x.moveTo(W * .2, H * .6); x.lineTo(W * .8, H * .6); x.lineTo(W * .7, H); x.lineTo(W * .3, H); x.closePath(); sh(x, '#ff8a5a', LW2 + 1); x.fillStyle = '#ffd23f'; x.fillRect(W * .25, H * .66, W * .5, H * .05); }, { border: 10 }); }
export function lampStand(hm) { return cut(hm * .3, hm, (x, W, H) => { rr(x, W * .45, H * .3, W * .1, H * .66, 6); sh(x, PAL.gold, LW2); x.beginPath(); x.moveTo(W * .1, H * .32); x.lineTo(W * .9, H * .32); x.lineTo(W * .72, H * .04); x.lineTo(W * .28, H * .04); x.closePath(); sh(x, '#ffb3d0', LW2 + 1); rr(x, W * .2, H * .94, W * .6, H * .06, 6); sh(x, PAL.goldS, LW2); }, { border: 8 }); }

// ---------- memory clouds ----------
export function memoryChase(w, h) {
  const c = cv(w * RES, h * RES), x = c.getContext('2d'); x.scale(RES, RES);
  x.fillStyle = '#ffe8d2'; x.beginPath(); x.ellipse(w * .5, h * .88, w * .46, h * .1, 0, 0, TAU); x.fill();
  const m = cv(MOUSE.W * RES, MOUSE.H * RES); drawMouse(m.getContext('2d'), { armL: [1.4, .3], armR: [1.4, .3], legL: .4, legR: -.2, kneeR: .5, eyes: 'wide', mouth: 'o', look: [-1, 0] }, CAST.GRANDPA);
  const s = h * .78 / MOUSE.H; x.drawImage(m, w * .62 - MOUSE.W * s / 2, h * .92 - MOUSE.G * s, MOUSE.W * s, MOUSE.H * s);
  x.save(); x.translate(w * .2, h * .78); x.rotate(-.8); drawKey(x, 2.2); x.restore();
  x.strokeStyle = '#3a2a24'; x.lineWidth = 5; x.lineCap = 'round'; for (const v of [.6, .72, .84]) { x.beginPath(); x.moveTo(w * .86, h * v); x.lineTo(w * .96, h * v); x.stroke(); }
  x.font = `${h * .14}px "Lilita One"`; x.textAlign = 'center'; x.lineJoin = 'round'; x.lineWidth = 9; x.strokeStyle = INK; x.strokeText('Too fast!', w * .34, h * .18); x.fillStyle = '#ffd23f'; x.fillText('Too fast!', w * .34, h * .18);
  return c;
}
// ---------- the cover medallion: Princess Dot with the key ----------
export function coverIcon(x, cx, cy, r) {
  x.save(); x.fillStyle = '#ffe8d2'; x.beginPath(); x.ellipse(cx, cy + r * .78, r * .95, r * .16, 0, 0, TAU); x.fill(); x.restore();
  const m = cv(MOUSE.W * RES, MOUSE.H * RES); drawMouse(m.getContext('2d'), { eyes: 'happy', mouth: 'grin', armR: [2.2, .3], hold: 'key', armL: [.3, .2] }, CAST.DOT);
  const s = r * 1.5 / MOUSE.H / RES; x.drawImage(m, cx - MOUSE.W * RES * s / 2, cy + r * .82 - MOUSE.G * RES * s, MOUSE.W * RES * s, MOUSE.H * RES * s);
}
