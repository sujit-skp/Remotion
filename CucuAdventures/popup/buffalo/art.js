// Story 16: The Buffalo Who Knew That Wasn't Grandma — paper-cut cast, props, and pop-up sets (Canvas2D).
// Rigged puppets matched to Character/V2/*.svg (lifted bright cheerful colours, dark-brown ink, soft crescent shade,
// cream/white paper cut border via finishCut). Pose values are stepped by the caller; draw functions are pure/stateless.
import { mulberry, TAU, clamp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  buttercup: '#c6834c', buttercupS: '#9a5d30',
  grandma: '#d0b398', grandmaS: '#a6876c',
  willow: '#9fa8ba', willowS: '#788296',
  postman: '#d6a072', postmanS: '#ab764c',
  robin: '#af8b66', robinS: '#846444', robinTail: '#bd977a', robinBreast: '#f58940', beak: '#ffb638', footBird: '#d88f3c',
  cream: '#fff3d6', horn: '#f4dc9e', hornS: '#ccb070',
  scarf: '#ef483e', scarfS: '#c42b22',
  bonnet: '#f7a5b2', bonnetS: '#d67c8a', jam: '#9e1a2b',
  earIn: '#f7b2a2', satchel: '#e0ad58', satchelS: '#b58232', strap: '#855732',
  blush: 'rgba(255,115,115,.44)', cheeks: 'rgba(255,130,130,.64)', mouthIn: '#8e2828', tongue: '#f26d6d',
  wood: '#d6914e', woodS: '#a86730', woodL: '#eab072',
  grass: '#70d44c', grassS: '#4fb032', roof: '#ee5c48', roofS: '#c43e2d',
  wall: '#fff4d4', wallS: '#edd7a6', teal: '#64c4ab', tealS: '#469c86',
  gold: '#ffd540', goldS: '#d4a21c', apple: '#ff4242', mud: '#9e6b43', mudS: '#754b2c',
  water: '#74ccf8', sky: '#7fd2ff', daisy: '#ffffff',
};

function finish(x, bw, bh, fn, border = 15) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(finishCut(W, border * RES, { grainA: .55, paper: '#fff7e6' }), 0, 0);
}

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16), f = c => Math.round(clamp(c * k, 0, 255));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
};

// ---------- shared face helpers ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') {
    x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15);
    x.lineWidth = 11 * s; x.stroke(); return;
  }
  if (eyes === 'closed' || blink > .85) {
    x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey);
    x.lineWidth = 10 * s; x.stroke(); return;
  }
  if (eyes === 'squeeze') {
    const d = ex > (p.cx ?? ex) ? -1 : 1;
    x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey); x.lineTo(ex - rx * d, ey + ry * .45);
    x.lineWidth = 10 * s; x.stroke(); return;
  }
  if (eyes === 'sleepy') {
    x.beginPath(); x.ellipse(ex, ey + ry * .2, rx, ry * .45, 0, 0, Math.PI); x.fillStyle = INK; x.fill();
    x.beginPath(); x.moveTo(ex - rx * 1.1, ey + ry * .2); x.lineTo(ex + rx * 1.1, ey + ry * .2); x.lineWidth = 9 * s; x.stroke(); return;
  }
  const big = eyes === 'wide' ? 1.18 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
  const lx = look[0] * rx * .35, ly = look[1] * ry * .25;
  x.beginPath(); x.ellipse(ex + lx, ey + ly, rxx, ryy, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ryy > ry * .35) {
    x.beginPath(); x.ellipse(ex + lx - rxx * .26, ey + ly - ryy * .34, rxx * .28, ryy * .24, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(ex + lx + rxx * .3, ey + ly + ryy * .34, rxx * .16, ryy * .14, 0, 0, TAU); x.fillStyle = '#fff5de'; x.fill();
  }
}

function brows(a, cx, cy, s, kind, dx, dy, len) {
  if (kind === 'none') return;
  const k = kind || 'rest';
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 10 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx * s, by = cy - dy * s - (k === 'up' ? 20 * s : 0);
    const inner = k === 'angry' ? 15 * s : (k === 'sad' || k === 'worried') ? -15 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len * s, by + inner);
    a.quadraticCurveTo(bx, by - 14 * s + inner * .3, bx + sx * len * s, by - inner * .3); a.stroke();
  }
}

function mouth(x, mx, my, w, p, s = 1) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .45, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .45, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.15, rx * .72, ry * .52, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') {
    x.beginPath(); x.moveTo(mx - w * .15, my - w * .15);
    x.quadraticCurveTo(mx - w * .05, my + w * .65, mx + w * .85, my + w * .05);
    x.lineWidth = 8.5 * s; x.stroke();
  } else if (m === 'flat') {
    x.beginPath(); x.moveTo(mx - w * .65, my + w * .15); x.lineTo(mx + w * .65, my + w * .15);
    x.lineWidth = 8.5 * s; x.stroke();
  } else if (m === 'worried') {
    x.beginPath(); x.moveTo(mx - w * .7, my + w * .35);
    x.bezierCurveTo(mx - w * .3, my - w * .15, mx + w * .1, my + w * .4, mx + w * .7, my + w * .1);
    x.lineWidth = 8 * s; x.stroke();
  } else if (m === 'o') {
    x.beginPath(); x.ellipse(mx, my + w * .2, w * .34, w * .42, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
  } else if (m === 'whistle' || m === 'blow') {
    x.beginPath(); x.ellipse(mx + w * .1, my + w * .2, w * .22, w * .24, 0, 0, TAU); sh(x, PAL.mouthIn, 6.5 * s);
    x.beginPath(); x.ellipse(mx + w * .1, my + w * .2, w * .42, w * .38, 0, -.5, .5); x.lineWidth = 4 * s; x.stroke();
  } else {
    const amt = m === 'open' ? Math.max(.45, talk) : 1;
    opening(w * (m === 'grin' ? 1.05 : .82), w * (.32 + .5 * amt));
  }
}

// ---------- small inline prop art for held items ----------
function drawRollsInBasket(a, x0, y0, s = 1) {
  a.save(); a.translate(x0, y0); a.scale(s, s);
  // 6 golden-brown bread rolls (3 back, 3 front)
  for (const [rx, ry] of [[-46, -24], [0, -32], [46, -24], [-34, -2], [10, -4], [48, 2]]) {
    a.beginPath(); a.ellipse(rx, ry, 25, 19, 0, 0, TAU); sh(a, '#f2b85e', 5.5);
    a.beginPath(); a.ellipse(rx, ry - 4, 17, 9, 0, Math.PI, TAU); a.fillStyle = '#d4822e'; a.fill();
    a.beginPath(); a.moveTo(rx - 7, ry - 8); a.lineTo(rx + 6, ry - 4); a.lineWidth = 3.5; a.strokeStyle = '#9c5218'; a.stroke();
  }
  // woven basket body
  a.beginPath(); a.moveTo(-78, -6); a.lineTo(78, -6); a.lineTo(62, 54); a.quadraticCurveTo(0, 66, -62, 54); a.closePath();
  sh(a, '#e09d4c', 7);
  a.strokeStyle = '#9e6222'; a.lineWidth = 4;
  for (const v of [14, 34]) { a.beginPath(); a.moveTo(-70 + v * .2, v); a.quadraticCurveTo(0, v + 10, 70 - v * .2, v); a.stroke(); }
  for (const u of [-38, -12, 14, 40]) { a.beginPath(); a.moveTo(u, -2); a.lineTo(u * .82, 54); a.stroke(); }
  rr(a, -84, -14, 168, 16, 8); sh(a, '#f0b462', 6);
  // arching basket handle
  a.beginPath(); a.arc(0, -10, 68, Math.PI * 1.06, Math.PI * 1.94); a.lineWidth = 14; a.strokeStyle = INK; a.stroke();
  a.lineWidth = 7; a.strokeStyle = '#e09d4c'; a.stroke();
  a.restore();
}

function drawScarfStripInline(a, x0, y0, s = 1) {
  a.save(); a.translate(x0, y0); a.scale(s, s);
  // Left half: big loose uneven floppy loops protruding from the silhouette
  a.beginPath();
  a.moveTo(-148, -6);
  a.bezierCurveTo(-160, -48, -112, -52, -108, -14);
  a.bezierCurveTo(-98, -56, -54, -46, -54, -12);
  a.bezierCurveTo(-40, -40, -14, -34, -8, -14);
  // Right half: narrow, straight, tidy knitted band
  a.lineTo(142, -14); a.lineTo(142, 18); a.lineTo(-10, 18);
  // Loose floppy bottom loops on left half
  a.bezierCurveTo(-22, 46, -58, 44, -62, 18);
  a.bezierCurveTo(-74, 54, -118, 50, -116, 16);
  a.bezierCurveTo(-132, 44, -158, 32, -148, -6);
  a.closePath();
  sh(a, PAL.scarf, 7);

  // Big loose uneven open loop stitches on left half
  a.lineCap = 'round';
  for (const [lx, ly, rx, ry, rot] of [[-126, -4, 18, 22, -.2], [-84, 3, 21, 24, .18], [-40, 2, 16, 19, -.15]]) {
    a.beginPath(); a.ellipse(lx, ly, rx, ry, rot, 0, TAU);
    a.lineWidth = 6.5; a.strokeStyle = PAL.scarfS; a.stroke();
    a.beginPath(); a.ellipse(lx, ly, rx * .55, ry * .55, rot, 0, TAU);
    a.fillStyle = '#fff7e6'; a.fill();
    a.lineWidth = 3.5; a.strokeStyle = '#ff988c'; a.stroke();
  }

  // Right half: many small, tidy, even V-stitches in 2 neat rows
  a.strokeStyle = '#ffd0c8'; a.lineWidth = 3.2;
  for (let i = 0; i < 11; i++) {
    const sx = 2 + i * 13;
    a.beginPath(); a.moveTo(sx - 4, -8); a.lineTo(sx, -1); a.lineTo(sx + 4, -8); a.stroke();
    a.beginPath(); a.moveTo(sx - 4, 4); a.lineTo(sx, 11); a.lineTo(sx + 4, 4); a.stroke();
  }
  a.restore();
}

function drawCupInline(a, s = 1) {
  a.save(); a.scale(s, s);
  a.beginPath(); a.ellipse(0, 14, 34, 10, 0, 0, TAU); sh(a, '#fffdf5', 5);
  rr(a, -24, -26, 48, 38, 12); sh(a, '#ffffff', 5.5);
  a.beginPath(); a.arc(26, -8, 11, -1.2, 1.2); a.lineWidth = 7; a.strokeStyle = INK; a.stroke();
  a.lineWidth = 3.5; a.strokeStyle = '#fff'; a.stroke();
  a.fillStyle = '#4fb6ff'; for (const u of [-11, 0, 11]) { a.beginPath(); a.arc(u, -8, 3.8, 0, TAU); a.fill(); }
  a.restore();
}

function drawWoolBallInline(a, s = 1) {
  a.save(); a.scale(s, s);
  a.beginPath(); a.arc(0, 0, 34, 0, TAU); sh(a, PAL.scarf, 6);
  a.strokeStyle = PAL.scarfS; a.lineWidth = 4.5;
  for (const ang of [-.5, .2, .9]) {
    a.beginPath(); a.ellipse(0, 0, 28, 12, ang, 0, TAU); a.stroke();
  }
  a.beginPath(); a.moveTo(22, 24); a.bezierCurveTo(50, 38, 42, 65, 68, 60); a.lineWidth = 6; a.strokeStyle = INK; a.stroke();
  a.lineWidth = 3.5; a.strokeStyle = PAL.scarf; a.stroke();
  a.restore();
}

function drawNeedlesInline(a, sx, s = 1) {
  a.save(); a.scale(s, s);
  for (const r of [-.35, .38]) {
    a.save(); a.rotate(r);
    rr(a, -4, -65, 8, 120, 4); sh(a, '#eab072', 4.5);
    a.beginPath(); a.arc(0, -68, 9, 0, TAU); sh(a, PAL.gold, 4);
    a.restore();
  }
  // small patch of red knitting in the middle
  rr(a, -22, -16, 44, 30, 8); sh(a, PAL.scarf, 5);
  a.restore();
}

function heldItem(a, kind, sx, p) {
  a.save();
  if (kind === 'cup') { a.translate(0, -14); drawCupInline(a, 1.35); }
  else if (kind === 'wool') { a.translate(0, 12); drawWoolBallInline(a, 1.15); }
  else if (kind === 'kiteString') {
    a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(sx * 24, -75, sx * 6, -155);
    a.lineWidth = 8; a.strokeStyle = INK; a.stroke(); a.lineWidth = 4; a.strokeStyle = '#fff5dd'; a.stroke();
  }
  a.restore();
}

// ---------- common puppet body builder (240x280 V2 svg space scaled 3.5x into 960x1080) ----------
export const CHAR = { W: 960, H: 1080, G: 980, AX: .5 };
export const CHAR_PTS = { face: [480, 465], r: 190 };
export const ROBIN = { W: 760, H: 820, G: 740, AX: .5 };
export const ROBIN_PTS = { face: [380, 310], r: 155 };

export const CAST = {
  BUTTERCUP: { name: 'Buttercup', role: 'Buffalo Calf', hm: .096 },
  GRANDMA: { name: 'Grandma', role: 'Pale Tan Buffalo', hm: .108 },
  WILLOW: { name: 'Willow Wolf', role: 'Grey Wolf', hm: .104 },
  POSTMAN: { name: 'Postman', role: 'Brown Rabbit', hm: .098 },
  ROBIN: { name: 'Robin', role: 'Songbird', hm: .048 },
};

export function charFace(p = {}) {
  const t = p.head || 0, crouch = p.crouch || 0, bob = p.bob || 0;
  return [480 + Math.sin(t) * 110 + (p.turn || 0) * 18, 465 + bob + crouch * 95];
}
export function robinFace(p = {}) {
  const t = p.head || 0, bob = p.bob || 0;
  return [380 + Math.sin(t) * 75 + (p.turn || 0) * 14, 310 + bob + (p.sit || 0) * 28];
}

// V2 SVG space (240x280) → canvas (960x1080): scale S=3.5, x_svg=120 → cx=480, y_svg=241 → G=980
const SVGS = 3.5, CX = 480, OX = CX - 120 * SVGS, OY = 980 - 241 * SVGS;

function drawBonnet(a, cx, cy, s = 1) {
  a.save(); a.translate(cx, cy); a.scale(s, s);
  const p = () => {
    a.beginPath();
    a.moveTo(-188, 22);
    a.quadraticCurveTo(-235, -48, -170, -78);
    a.quadraticCurveTo(-150, -148, -76, -126);
    a.quadraticCurveTo(0, -190, 64, -126);
    a.quadraticCurveTo(150, -158, 185, -70);
    a.quadraticCurveTo(226, -38, 190, 12);
    a.quadraticCurveTo(0, -108, -188, 22);
    a.closePath();
  };
  crescent(a, p, PAL.bonnetS, -18, -12, PAL.bonnet); p(); sh(a, null, 10);
  // ruffled inner trim
  a.beginPath(); a.moveTo(-175, 8); a.quadraticCurveTo(0, -96, 178, 0);
  a.lineWidth = 7; a.strokeStyle = PAL.bonnetS; a.stroke();
  // small dark-red jam stain spot!
  a.save(); a.translate(92, -88); a.rotate(-.25);
  a.beginPath(); a.ellipse(0, 0, 24, 16, 0, 0, TAU); a.fillStyle = PAL.jam; a.fill();
  a.beginPath(); a.arc(-15, 8, 8, 0, TAU); a.fill();
  a.beginPath(); a.arc(16, -6, 6, 0, TAU); a.fill();
  a.beginPath(); a.ellipse(-6, -5, 7, 3.5, -.3, 0, TAU); a.fillStyle = 'rgba(255,190,190,.45)'; a.fill();
  a.restore();
  a.restore();
}

function drawQuadrupedBase(a, spec, p) {
  const { fur, furS, kind } = spec;
  const armL = p.armL || [.08, .05], armR = p.armR || [.08, .05];
  const legL = p.legL || 0, legR = p.legR || 0, kneeL = p.kneeL || 0, kneeR = p.kneeR || 0;
  const sit = p.sit || 0, crouch = p.crouch || 0, bob = p.bob || 0, lean = p.lean || 0;
  const tailT = p.tailT || 0, headT = (p.head || 0) + lean * .16, turn = clamp(p.turn || 0, -1, 1);
  const bodyDrop = bob + crouch * 78 + sit * 46;
  const bodyTilt = (p.startle ? -.12 : 0) + lean * .14 + crouch * (turn < 0 ? -.26 : .26);

  a.lineCap = 'round'; a.lineJoin = 'round';

  // ---- rear / tail (on its own sway pivot) ----
  if (kind === 'wolf') {
    const sw = Math.sin(tailT) * .22;
    a.save(); a.translate(CX + 115, 795 + bodyDrop * .85); a.rotate(sw);
    const tailP = () => {
      a.beginPath(); a.moveTo(-10, 42);
      a.quadraticCurveTo(105, 58, 92, -62);
      a.quadraticCurveTo(85, -125, 134, -112);
      a.quadraticCurveTo(192, -74, 148, 42);
      a.quadraticCurveTo(108, 126, -10, 122); a.closePath();
    };
    crescent(a, tailP, furS, -14, -10, fur);
    // bold white tip covering upper ~25-30% of the tail!
    a.save(); tailP(); a.clip();
    a.beginPath(); a.moveTo(75, -52); a.quadraticCurveTo(108, -38, 128, -56);
    a.quadraticCurveTo(148, -42, 185, -46); a.lineTo(195, -145); a.lineTo(75, -145); a.closePath();
    a.fillStyle = '#ffffff'; a.fill();
    a.lineWidth = 6; a.strokeStyle = '#e5dccb'; a.stroke();
    a.restore();
    tailP(); sh(a, null, 9.5);
    a.restore();
  } else if (kind === 'buffalo') {
    const sw = Math.sin(tailT) * .28;
    a.save(); a.translate(CX + 125, 800 + bodyDrop * .9); a.rotate(sw);
    a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(46, 20, 62, -16);
    a.lineWidth = 14; a.strokeStyle = INK; a.stroke(); a.lineWidth = 7; a.strokeStyle = fur; a.stroke();
    a.beginPath(); a.ellipse(66, -24, 18, 12, -.7, 0, TAU); sh(a, furS, 6);
    a.restore();
  } else if (kind === 'rabbit') {
    const sw = Math.sin(tailT) * .15;
    a.save(); a.translate(CX + 128, 825 + bodyDrop * .9); a.rotate(sw);
    a.beginPath(); a.arc(0, 0, 26, 0, TAU); sh(a, PAL.cream, 8);
    a.restore();
  }

  // ---- legs + feet ----
  const drawLeg = (sx, hip, knee) => {
    a.save();
    const lx = CX + sx * (84 + crouch * 34);
    const ly = 835 + bodyDrop * .48;
    a.translate(lx, ly);
    if (sit > .5) {
      a.rotate(-sx * .4);
      rr(a, -34, -10, 68, 85, 30); sh(a, fur, 9.5);
      a.beginPath(); a.ellipse(sx * 24, 92, 54, 30, 0, 0, TAU); sh(a, fur, 9.5);
      a.restore(); return;
    }
    if (crouch > .25) {
      // clearly bent knees splayed outward + hooves planted on ground (y ≈ 978)
      const footY = 978 - ly;
      const kneeX = sx * (82 * crouch), kneeY = footY * .44;
      a.beginPath();
      a.moveTo(-sx * 18, -16);
      a.quadraticCurveTo(kneeX + sx * 26, kneeY - 14, sx * 36, footY - 12);
      a.quadraticCurveTo(sx * 64, footY - 10, sx * 64, footY + 8);
      a.quadraticCurveTo(sx * 30, footY + 14, -sx * 12, footY + 10);
      a.quadraticCurveTo(-sx * 22, footY - 4, kneeX - sx * 22, kneeY + 8);
      a.quadraticCurveTo(-sx * 32, 12, -sx * 18, -16);
      a.closePath();
      sh(a, fur, 9.5);
      a.restore(); return;
    }
    a.rotate(-sx * hip);
    const legH = 138 - knee * 60;
    const footY = Math.max(48, legH);
    a.beginPath();
    a.moveTo(-sx * 28, -14);
    a.quadraticCurveTo(-sx * 26, footY * .5, -sx * 32, footY - 12);
    a.quadraticCurveTo(-sx * 10, footY + 12, sx * 38, footY + 10);
    a.quadraticCurveTo(sx * 76, footY + 8, sx * 74, footY - 16);
    a.quadraticCurveTo(sx * 72, footY - 38, sx * 40, footY - 40);
    a.lineTo(sx * 36, -10);
    a.closePath();
    sh(a, fur, 9.5);
    a.restore();
  };
  drawLeg(-1, legL, kneeL);
  drawLeg(1, legR, kneeR);

  // ---- torso + belly + satchel/scarf ----
  a.save();
  a.translate(CX, 770 + bodyDrop); a.rotate(bodyTilt); a.translate(-CX, -770);

  const torsoP = () => {
    a.beginPath();
    a.moveTo(CX - 126, 636);
    a.bezierCurveTo(CX - 200, 685, CX - 214, 818, CX - 154, 870);
    a.bezierCurveTo(CX - 108, 930, CX + 105, 940, CX + 161, 870);
    a.bezierCurveTo(CX + 214, 811, CX + 175, 678, CX + 102, 636);
    a.closePath();
  };
  crescent(a, torsoP, furS, -18, -10, fur); torsoP(); sh(a, null, 10);
  a.beginPath(); a.ellipse(CX + 7, 790, 94, 102, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

  if (kind === 'rabbit') {
    // Postman's diagonal strap & satchel bag
    a.beginPath(); a.moveTo(CX - 126, 660); a.lineTo(CX + 130, 860);
    a.lineWidth = 28; a.strokeStyle = PAL.strap; a.stroke();
    a.save(); a.translate(CX + 114, 795); a.rotate(-.14);
    const bagP = () => { a.beginPath(); a.moveTo(-42, -38); a.lineTo(46, -48); a.lineTo(58, 38); a.lineTo(-34, 48); a.closePath(); };
    crescent(a, bagP, PAL.satchelS, -14, -8, PAL.satchel); bagP(); sh(a, null, 9.5);
    a.beginPath(); a.moveTo(-40, -34); a.lineTo(5, 4); a.lineTo(44, -44); a.lineWidth = 6; a.strokeStyle = INK; a.stroke();
    a.beginPath(); a.arc(4, 6, 8, 0, TAU); sh(a, PAL.gold, 4);
    a.restore();
  }

  if (spec.scarf && p.scarf !== false) {
    a.beginPath();
    a.moveTo(CX - 140, 654); a.quadraticCurveTo(CX - 14, 724, CX + 130, 650);
    a.lineTo(CX + 116, 696); a.lineTo(CX + 56, 717); a.lineTo(CX + 91, 790);
    a.lineTo(CX + 35, 776); a.lineTo(CX - 4, 720); a.quadraticCurveTo(CX - 105, 717, CX - 140, 654);
    a.closePath();
    sh(a, PAL.scarf, 9.5);
  }

  // ---- arms helper ----
  const drawArm = (sx, [sA, eA], hold) => {
    a.save();
    a.translate(CX + sx * 136, 680);
    a.rotate(-sx * sA);
    // upper + lower arm rounded shape matching V2
    const ap = () => {
      a.beginPath();
      a.moveTo(-sx * 24, -14);
      a.quadraticCurveTo(sx * 42, -6, sx * 48, 48);
      a.lineTo(sx * 48, 86);
      a.quadraticCurveTo(sx * 48, 126, sx * 14, 134);
      a.quadraticCurveTo(-sx * 22, 132, -sx * 28, 82);
      a.lineTo(-sx * 28, 10);
      a.closePath();
    };
    if (Math.abs(eA) < .25) {
      crescent(a, ap, furS, -12, -8, fur); ap(); sh(a, null, 9.5);
      a.translate(sx * 10, 126);
    } else {
      // two-segment bent arm
      rr(a, -26, -14, 52, 86, 26); sh(a, fur, 9.5);
      a.translate(0, 66); a.rotate(-sx * eA);
      rr(a, -24, -12, 48, 78, 24); sh(a, fur, 9.5);
      a.translate(0, 62);
    }
    if (hold) heldItem(a, hold, sx, p);
    a.restore();
  };

  const UP = 1.35;
  if (armL[0] <= UP) drawArm(-1, armL, p.holdL);
  if (armR[0] <= UP) drawArm(1, armR, p.hold);

  // ---- head on neck pivot ----
  a.save();
  a.translate(CX, 648); a.rotate(headT); a.translate(-CX, -648);

  if (kind === 'buffalo') {
    // buffalo ears (pivoting)
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(CX + sx * 116, 444); a.rotate(sx * ea);
      const ep = () => {
        a.beginPath(); a.moveTo(0, -14);
        a.quadraticCurveTo(sx * 98, -100, sx * 146, -54);
        a.quadraticCurveTo(sx * 122, 34, sx * 14, 42); a.closePath();
      };
      crescent(a, ep, furS, -14, -10, fur); ep(); sh(a, null, 9.5);
      a.restore();
    }
    // cream buffalo horns (above ears)
    for (const sx of [-1, 1]) {
      a.save(); a.translate(CX + sx * 80, 408);
      const hp = () => {
        a.beginPath(); a.moveTo(0, 14);
        a.quadraticCurveTo(sx * 94, 30, sx * 142, -70);
        a.quadraticCurveTo(sx * 164, -98, sx * 158, -126);
        a.quadraticCurveTo(sx * 94, -52, sx * 10, -60); a.closePath();
      };
      crescent(a, hp, PAL.hornS, -14, -10, PAL.horn); hp(); sh(a, null, 9.5);
      a.restore();
    }
  } else if (kind === 'wolf') {
    // pointed wolf ears
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(CX + sx * 124, 412); a.rotate(sx * ea);
      const wp = () => {
        a.beginPath(); a.moveTo(sx * 48, 60);
        a.quadraticCurveTo(sx * 94, -40, sx * 84, -135);
        a.quadraticCurveTo(sx * 6, -118, -sx * 64, -6); a.closePath();
      };
      crescent(a, wp, furS, -14, -10, fur); wp(); sh(a, null, 9.5);
      a.beginPath(); a.moveTo(sx * 44, -20); a.lineTo(sx * 58, -94); a.quadraticCurveTo(sx * 12, -66, -sx * 12, -16); a.closePath();
      a.fillStyle = PAL.earIn; a.fill();
      a.restore();
    }
  } else if (kind === 'rabbit') {
    // tall rabbit ears
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(CX + sx * 92, 418); a.rotate(sx * ea);
      const rp = () => {
        a.beginPath(); a.moveTo(sx * 34, 18);
        a.bezierCurveTo(sx * 72, -55, sx * 145, -214, sx * 96, -224);
        a.bezierCurveTo(sx * 24, -255, -sx * 26, -100, -sx * 32, 0); a.closePath();
      };
      crescent(a, rp, furS, -14, -10, fur); rp(); sh(a, null, 9.5);
      a.beginPath(); a.moveTo(sx * 68, -172); a.quadraticCurveTo(sx * 38, -116, sx * 10, -38);
      a.lineWidth = 24; a.strokeStyle = PAL.earIn; a.stroke();
      a.restore();
    }
  }

  // ---- head silhouette (matching V2 curves) ----
  const headP = () => {
    a.beginPath();
    a.moveTo(CX - 182, 528);
    a.bezierCurveTo(CX - 186, 440, CX - 122, 364, CX - 24, 360);
    a.bezierCurveTo(CX + 84, 346, CX + 175, 402, CX + 192, 500);
    a.bezierCurveTo(CX + 220, 605, CX + 144, 672, CX + 49, 692);
    a.bezierCurveTo(CX - 46, 717, CX - 147, 678, CX - 175, 626);
    a.quadraticCurveTo(CX - 192, 580, CX - 182, 528);
    a.closePath();
  };
  crescent(a, headP, furS, -18, -12, fur); headP(); sh(a, null, 10);

  // ---- Grandma's white hair tuft when bonnet is off ----
  if (kind === 'buffalo' && spec.tuftWhenOff && p.bonnet === false) {
    a.save(); a.translate(CX, 360);
    const tp = () => {
      a.beginPath();
      a.moveTo(-64, 12); a.quadraticCurveTo(-76, -34, -36, -32);
      a.quadraticCurveTo(-10, -68, 22, -36); a.quadraticCurveTo(68, -38, 60, 10);
      a.quadraticCurveTo(0, -4, -64, 12); a.closePath();
    };
    crescent(a, tp, '#e2d8c5', -10, -6, '#fffaf0'); tp(); sh(a, null, 8);
    a.restore();
  }

  // ---- face (shifts horizontally slightly with `turn`) ----
  const fx = CX + turn * 26;
  a.fillStyle = PAL.blush;
  for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(fx + sx * 116, 560, 28, 17, 0, 0, TAU); a.fill(); }
  if (p.cheeks) {
    a.fillStyle = PAL.cheeks;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(fx + sx * 96, 578, 42 * (.7 + .3 * p.cheeks), 34 * (.7 + .3 * p.cheeks), 0, 0, TAU); a.fill(); }
  }

  brows(a, fx, 488, 1, p.brow, 70, 0, 22);
  eye(a, fx - 70, 530, 24, 34, { ...p, cx: fx }, 1);
  eye(a, fx + 70, 530, 24, 34, { ...p, cx: fx }, 1);

  // muzzle
  if (kind === 'buffalo') {
    a.beginPath(); a.ellipse(fx + 3, 604, 112, 63, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(fx + sx * 42, 594, 11, 9, 0, 0, TAU); a.fillStyle = INK; a.fill();
    }
    mouth(a, fx + 8, 616, 38, p, 1);
  } else {
    a.beginPath(); a.ellipse(fx + 3, 604, 80, 52, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    if (kind === 'wolf') {
      a.strokeStyle = '#715849'; a.lineWidth = 6;
      for (const sx of [-1, 1]) {
        a.beginPath(); a.moveTo(fx + sx * 68, 596); a.lineTo(fx + sx * 124, 582);
        a.moveTo(fx + sx * 68, 622); a.lineTo(fx + sx * 120, 630); a.stroke();
      }
    }
    // dark triangular/wedge nose (wolf & rabbit)
    a.beginPath(); a.moveTo(fx - 26, 576); a.quadraticCurveTo(fx, 562, fx + 34, 576);
    a.quadraticCurveTo(fx + 34, 598, fx + 6, 608); a.quadraticCurveTo(fx - 18, 604, fx - 26, 576); a.closePath();
    sh(a, p.sneeze ? '#cf4848' : INK, 6);
    mouth(a, fx + 6, 616, 34, p, 1);
  }

  // jam-stained pink bonnet (Grandma & Willow)
  if ((kind === 'buffalo' && spec.tuftWhenOff && p.bonnet !== false) || (kind === 'wolf' && p.bonnet)) {
    drawBonnet(a, CX, 434, 1);
  }

  // red wool loop over Willow's left ear when tangled!
  if (kind === 'wolf' && p.hold === 'tangled') {
    a.save(); a.translate(CX - 150, 345);
    a.beginPath(); a.ellipse(0, 20, 44, 62, -.3, 0, TAU);
    a.lineWidth = 14; a.strokeStyle = INK; a.stroke(); a.lineWidth = 8; a.strokeStyle = PAL.scarf; a.stroke();
    a.restore();
  }

  a.restore(); // end head

  if (armL[0] > UP) drawArm(-1, armL, p.holdL);
  if (armR[0] > UP) drawArm(1, armR, p.hold);

  // two-handed / front-of-torso held scenes (drawn cleanly over arms)
  if (p.hold === 'basket') {
    drawRollsInBasket(a, CX + 12, 815, 1.32);
    // front paws clasping basket sides
    for (const sx of [-1, 1]) {
      a.beginPath(); a.arc(CX + 12 + sx * 102, 815, 22, 0, TAU); sh(a, fur, 8);
    }
  } else if (p.hold === 'scarf') {
    drawScarfStripInline(a, CX + (p.runHoof ? 6 : 0), 802, 1.08);
    if (p.runHoof) {
      // Buttercup's hoof touching along the tidy stitches
      a.save(); a.translate(CX + 66, 776); a.rotate(-.38);
      rr(a, -22, -16, 44, 56, 20); sh(a, fur, 8);
      a.restore();
    }
  } else if (p.hold === 'knit') {
    a.save(); a.translate(CX, 790); drawNeedlesInline(a, 1, 1.35); a.restore();
    for (const sx of [-1, 1]) {
      a.beginPath(); a.arc(CX + sx * 54, 792, 22, 0, TAU); sh(a, fur, 8);
    }
  } else if (p.hold === 'tangled') {
    // messy crisscrossing loops of red wool over both paws & chest
    a.save(); a.translate(CX, 780);
    for (const [ox, oy, rx, ry, rot] of [[-128, -22, 52, 32, .35], [128, -20, 52, 32, -.35], [0, 14, 118, 44, .05], [-32, 26, 72, 30, -.4]]) {
      a.beginPath(); a.ellipse(ox, oy, rx, ry, rot, 0, TAU);
      a.lineWidth = 14; a.strokeStyle = INK; a.stroke(); a.lineWidth = 8; a.strokeStyle = PAL.scarf; a.stroke();
    }
    a.beginPath(); a.moveTo(-140, -90); a.bezierCurveTo(-180, -200, -195, -310, -165, -405);
    a.lineWidth = 12; a.strokeStyle = INK; a.stroke(); a.lineWidth = 7; a.strokeStyle = PAL.scarf; a.stroke();
    a.restore();
  }

  a.restore(); // end bodyTilt
}

// ============ Cast draw functions ============
// Shared pose params: { head, turn, bob, earL, earR, eyes, blink, look, brow, mouth, talk, cheeks, armL, armR, legL, legR, kneeL, kneeR, sit, tailT, hold, holdL }
// Buttercup extra: { crouch (0..1), startle (0..1), scarf (bool, true), runHoof (bool) }
export function drawButtercup(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawQuadrupedBase(a, { fur: PAL.buttercup, furS: PAL.buttercupS, kind: 'buffalo', scarf: true }, p);
  });
}

// Grandma extra: { bonnet (bool, true), lean (0..1) }
export function drawGrandma(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawQuadrupedBase(a, { fur: PAL.grandma, furS: PAL.grandmaS, kind: 'buffalo', tuftWhenOff: true }, p);
  });
}

// Willow Wolf extra: { bonnet (bool, true), sneeze (bool), hold: 'knit'|'tangled'|'scarf'|'wool' }
export function drawWillow(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawQuadrupedBase(a, { fur: PAL.willow, furS: PAL.willowS, kind: 'wolf' }, p);
  });
}

// Postman Rabbit extra: { hold: 'kiteString' }
export function drawPostman(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawQuadrupedBase(a, { fur: PAL.postman, furS: PAL.postmanS, kind: 'rabbit' }, p);
  });
}

// Robin extra: { sit (0..1), inNest (bool), mouth: 'smile'|'sing'|'open', armL/armR wing angles }
export function drawRobin(x, p = {}) {
  finish(x, ROBIN.W, ROBIN.H, a => {
    const cx = 380, bob = p.bob || 0, sit = p.sit || (p.inNest ? 1 : 0);
    const armL = p.armL || [0, 0], armR = p.armR || [0, 0];
    const legL = p.legL || 0, legR = p.legR || 0, kneeL = p.kneeL || 0, kneeR = p.kneeR || 0;
    const tailT = p.tailT || 0, headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const drop = bob + sit * 34;

    a.lineCap = 'round'; a.lineJoin = 'round';

    // forked brown tail (behind body on right)
    a.save(); a.translate(cx + 85, 535 + drop); a.rotate(Math.sin(tailT) * .2);
    a.beginPath(); a.moveTo(-8, 8); a.quadraticCurveTo(75, -34, 146, -124);
    a.lineTo(142, -55); a.lineTo(168, -74); a.quadraticCurveTo(136, 16, 40, 68); a.closePath();
    sh(a, PAL.robinTail, 8);
    a.restore();

    // three-toed orange feet (tucked away when sitting / in nest)
    if (sit < .5 && !p.inNest) {
      for (const [sx, hip, knee] of [[-1, legL, kneeL], [1, legR, kneeR]]) {
        a.save(); a.translate(cx + sx * 68, 565 + bob); a.rotate(-sx * hip);
        const L = 98 - knee * 38;
        a.strokeStyle = PAL.footBird; a.lineWidth = 15;
        a.beginPath(); a.moveTo(0, 0); a.lineTo(0, L);
        a.moveTo(0, L); a.lineTo(-42, L + 18);
        a.moveTo(0, L); a.lineTo(-14, L + 26);
        a.moveTo(0, L); a.lineTo(22, L + 24);
        a.stroke();
        a.restore();
      }
    }

    // plump bird body + cream crescent + bright orange breast
    a.save(); a.translate(0, drop);
    const bodyP = () => {
      a.beginPath();
      a.moveTo(cx - 105, 412);
      a.bezierCurveTo(cx - 168, 456, cx - 180, 562, cx - 128, 608);
      a.bezierCurveTo(cx - 90, 658, cx + 88, 666, cx + 136, 608);
      a.bezierCurveTo(cx + 180, 558, cx + 150, 448, cx + 84, 412);
      a.closePath();
    };
    crescent(a, bodyP, PAL.robinS, -16, -10, PAL.robin); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(cx + 6, 540, 78, 84, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.beginPath(); a.ellipse(cx + 3, 515, 96, 92, 0, 0, TAU); a.fillStyle = PAL.robinBreast; a.fill();
    a.strokeStyle = '#d4aa82'; a.lineWidth = 5;
    a.beginPath(); a.moveTo(cx - 30, 530); a.lineTo(cx - 16, 540);
    a.moveTo(cx - 10, 514); a.lineTo(cx + 4, 524);
    a.moveTo(cx + 12, 536); a.lineTo(cx + 24, 544); a.stroke();

    // teardrop wings on shoulder pivots
    for (const [sx, ang] of [[-1, armL[0]], [1, armR[0]]]) {
      a.save(); a.translate(cx + sx * 108, 438); a.rotate(-sx * ang);
      const wp = () => {
        a.beginPath(); a.moveTo(0, 0);
        a.quadraticCurveTo(sx * 72, -6, sx * 76, 120);
        a.quadraticCurveTo(sx * 24, 114, -sx * 16, 60);
        a.quadraticCurveTo(-sx * 38, 26, 0, 0); a.closePath();
      };
      crescent(a, wp, PAL.robinS, -10, -8, PAL.robin); wp(); sh(a, null, 9);
      a.beginPath(); a.moveTo(sx * 52, 82); a.lineTo(sx * 26, 46); a.lineWidth = 5; a.strokeStyle = PAL.robinS; a.stroke();
      a.restore();
    }

    // head on neck pivot
    a.save(); a.translate(cx, 412); a.rotate(headT); a.translate(-cx, -412);
    const hp = () => {
      a.beginPath();
      a.moveTo(cx - 154, 304);
      a.bezierCurveTo(cx - 157, 232, cx - 105, 168, cx - 22, 165);
      a.bezierCurveTo(cx + 70, 154, cx + 148, 198, cx + 162, 282);
      a.bezierCurveTo(cx + 186, 370, cx + 122, 424, cx + 42, 442);
      a.bezierCurveTo(cx - 40, 462, cx - 125, 430, cx - 148, 386);
      a.quadraticCurveTo(cx - 162, 348, cx - 154, 304); a.closePath();
    };
    crescent(a, hp, PAL.robinS, -16, -10, PAL.robin); hp(); sh(a, null, 9.5);

    const fx = cx + turn * 20;
    brows(a, fx, 276, .85, p.brow, 66, 0, 20);
    eye(a, fx - 58, 310, 21, 29, { ...p, cx: fx }, .88);
    eye(a, fx + 58, 310, 21, 29, { ...p, cx: fx }, .88);

    // beak: closed or open singing!
    const sing = p.mouth === 'sing' || p.mouth === 'open' || (p.talk || 0) > .08;
    if (sing) {
      a.beginPath(); a.moveTo(fx - 26, 346); a.quadraticCurveTo(fx, 326, fx + 34, 346);
      a.lineTo(fx + 4, 368); a.closePath(); sh(a, PAL.beak, 7.5);
      a.beginPath(); a.moveTo(fx - 20, 352); a.lineTo(fx + 4, 386); a.lineTo(fx + 26, 352);
      a.closePath(); sh(a, PAL.mouthIn, 6.5);
    } else {
      a.beginPath(); a.moveTo(fx - 28, 344); a.quadraticCurveTo(fx + 2, 324, fx + 42, 346);
      a.lineTo(fx + 6, 384); a.closePath(); sh(a, PAL.beak, 8);
    }
    a.restore();

    // small twig nest around lower body when inNest is set
    if (p.inNest) {
      a.save(); a.translate(cx, 595);
      a.beginPath(); a.ellipse(0, 12, 168, 56, 0, 0, TAU); sh(a, '#b87c44', 9);
      a.beginPath(); a.ellipse(0, -4, 146, 26, 0, 0, TAU); sh(a, '#8d5928', 6);
      // red wool lining loop
      a.beginPath(); a.moveTo(-78, 8); a.quadraticCurveTo(-24, 32, 36, 12); a.quadraticCurveTo(80, -4, 112, 18);
      a.lineWidth = 10; a.strokeStyle = PAL.scarf; a.stroke();
      a.strokeStyle = '#73451b'; a.lineWidth = 5;
      for (const [x1, y1, x2, y2] of [[-120, 10, -40, 32], [-20, 26, 70, 18], [50, 32, 130, 8], [-90, 38, 10, 48]]) {
        a.beginPath(); a.moveTo(x1, y1); a.lineTo(x2, y2); a.stroke();
      }
      a.restore();
    }
    a.restore();
  });
}

// ============ Props (paper cut-outs via cut()) ============
export function basketRolls(wm = .028) {
  return cut(wm, wm * .86, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .56);
    const s = W / 184; drawRollsInBasket(x, 0, 0, s);
    x.restore();
  }, { border: 10 });
}

export function teaCup(wm = .012) {
  return cut(wm, wm * .78, (x, W, H) => {
    x.save(); x.translate(W * .46, H * .68);
    drawCupInline(x, W / 78);
    x.restore();
  }, { border: 8 });
}

export function teaPot(wm = .022) {
  return cut(wm, wm * .82, (x, W, H) => {
    // spout left, handle right, plump sunny yellow pot with polka dots
    x.beginPath(); x.moveTo(W * .25, H * .58); x.quadraticCurveTo(W * .04, H * .44, W * .08, H * .26);
    x.lineWidth = 16; x.strokeStyle = INK; x.stroke(); x.lineWidth = 9; x.strokeStyle = PAL.gold; x.stroke();
    x.beginPath(); x.arc(W * .76, H * .52, H * .22, -1.35, 1.35);
    x.lineWidth = 15; x.strokeStyle = INK; x.stroke(); x.lineWidth = 8; x.strokeStyle = PAL.gold; x.stroke();
    const body = () => blob(x, W * .48, H * .6, W * .29, H * .34, .02, 4);
    crescent(x, body, PAL.goldS, -18, -10, PAL.gold); body(); sh(x, null, LW);
    x.fillStyle = '#fffaf0';
    for (const [u, v] of [[.38, .54], [.52, .64], [.62, .5], [.46, .74]]) { x.beginPath(); x.arc(W * u, H * v, W * .035, 0, TAU); x.fill(); }
    // lid + knob
    x.beginPath(); x.ellipse(W * .48, H * .28, W * .2, H * .09, 0, Math.PI, TAU); a_close(x); sh(x, '#ff7a6b', LW2 + 1);
    x.beginPath(); x.arc(W * .48, H * .16, W * .055, 0, TAU); sh(x, '#ff7a6b', LW2);
  }, { border: 9 });
}
function a_close(x) { x.closePath(); }

export function woolBall(wm = .016, loose = true) {
  return cut(wm * (loose ? 1.55 : 1), wm, (x, W, H) => {
    const cx = loose ? W * .34 : W * .5, cy = H * .52, r = H * .44;
    if (loose) {
      x.beginPath(); x.moveTo(cx + r * .5, cy + r * .6);
      x.bezierCurveTo(W * .68, H * .94, W * .78, H * .6, W * .96, H * .82);
      x.lineWidth = 12; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = PAL.scarf; x.stroke();
    }
    const p = () => { x.beginPath(); x.arc(cx, cy, r, 0, TAU); };
    crescent(x, p, PAL.scarfS, -14, -8, PAL.scarf); p(); sh(x, null, LW);
    x.strokeStyle = '#ff8a80'; x.lineWidth = 5;
    for (const ang of [-.55, .15, .85]) { x.beginPath(); x.ellipse(cx, cy, r * .84, r * .36, ang, 0, TAU); x.stroke(); }
  }, { border: 8 });
}

export function knittingNeedles(wm = .034) {
  return cut(wm, wm * .75, (x, W, H) => {
    for (const [x1, y1, x2, y2, bx, by] of [[W * .12, H * .88, W * .88, H * .12, W * .88, H * .12], [W * .14, H * .14, W * .86, H * .88, W * .14, H * .14]]) {
      x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2);
      x.lineWidth = 14; x.strokeStyle = INK; x.stroke(); x.lineWidth = 7; x.strokeStyle = PAL.woodL; x.stroke();
      x.beginPath(); x.arc(bx, by, W * .065, 0, TAU); sh(x, '#4eb8ff', LW2);
    }
  }, { border: 8 });
}

export function scarfStrip(wm = .038) {
  return cut(wm, wm * .44, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .5);
    drawScarfStripInline(x, 0, 0, W / 305);
    x.restore();
  }, { border: 8 });
}

export function kite(wm = .040) {
  return cut(wm, wm * 1.45, (x, W, H) => {
    const cx = W * .5, ty = H * .04, my = H * .3, by = H * .64, lw = W * .44;
    // wavy string + tail bows
    x.beginPath(); x.moveTo(cx, by); x.bezierCurveTo(cx - lw * .4, H * .78, cx + lw * .4, H * .88, cx - lw * .1, H * .98);
    x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = '#fff5dd'; x.stroke();
    for (const [bx, by2, col] of [[cx - lw * .12, H * .75, PAL.gold], [cx + lw * .12, H * .86, '#4eb8ff']]) {
      for (const sx of [-1, 1]) {
        x.beginPath(); x.moveTo(bx, by2); x.lineTo(bx + sx * W * .12, by2 - H * .03); x.lineTo(bx + sx * W * .12, by2 + H * .03); x.closePath();
        sh(x, col, 4);
      }
    }
    // 4 diamond quarters
    const tris = [
      [[cx, ty], [cx, my], [cx - lw, my], PAL.scarf],
      [[cx, ty], [cx + lw, my], [cx, my], PAL.gold],
      [[cx - lw, my], [cx, my], [cx, by], '#4eb8ff'],
      [[cx + lw, my], [cx, by], [cx, my], PAL.grass],
    ];
    for (const [p1, p2, p3, col] of tris) {
      x.beginPath(); x.moveTo(...p1); x.lineTo(...p2); x.lineTo(...p3); x.closePath(); sh(x, col, LW2 + 1);
    }
    x.beginPath(); x.moveTo(cx, ty); x.lineTo(cx + lw, my); x.lineTo(cx, by); x.lineTo(cx - lw, my); x.closePath(); sh(x, null, LW);
  }, { border: 9 });
}

export function ladder(hm = .114) {
  return cut(hm * .36, hm, (x, W, H) => {
    const r = W * .13;
    for (let i = 0; i < 6; i++) {
      const ry = H * (.14 + i * .15);
      rr(x, W * .16, ry, W * .68, H * .045, 6); sh(x, PAL.woodL, LW2 + 1);
    }
    rr(x, W * .12, H * .02, r, H * .98, 8); sh(x, PAL.wood, LW2 + 2);
    rr(x, W * .88 - r, H * .02, r, H * .98, 8); sh(x, PAL.wood, LW2 + 2);
  }, { border: 9 });
}

export function rainBarrel(hm = .046) {
  return cut(hm * .82, hm, (x, W, H) => {
    const body = () => {
      x.beginPath(); x.moveTo(W * .12, H * .14);
      x.quadraticCurveTo(W * .0, H * .55, W * .14, H * .98);
      x.lineTo(W * .86, H * .98);
      x.quadraticCurveTo(W * 1.0, H * .55, W * .88, H * .14); x.closePath();
    };
    crescent(x, body, PAL.woodS, -20, 0, PAL.wood); body(); sh(x, null, LW);
    x.strokeStyle = PAL.woodS; x.lineWidth = 4;
    for (const u of [.32, .5, .68]) { x.beginPath(); x.moveTo(W * u, H * .2); x.lineTo(W * u, H * .96); x.stroke(); }
    for (const v of [.32, .74]) { rr(x, W * .07, H * v, W * .86, H * .07, 4); sh(x, '#5a5a66', LW2); }
    x.beginPath(); x.ellipse(W * .5, H * .14, W * .39, H * .11, 0, 0, TAU); sh(x, PAL.woodL, LW2 + 1);
    x.beginPath(); x.ellipse(W * .5, H * .14, W * .3, H * .075, 0, 0, TAU); sh(x, PAL.water, LW2);
    // little brass tap
    rr(x, W * .44, H * .82, W * .12, H * .07, 4); sh(x, PAL.gold, LW2);
  }, { border: 9 });
}

export function daisies(wm = .028) {
  return cut(wm, wm * .68, (x, W, H) => {
    const heads = [[.22, .42, .16], [.5, .28, .2], [.78, .44, .16], [.36, .62, .14], [.66, .64, .14]];
    for (const [u, v] of heads) {
      x.beginPath(); x.moveTo(W * u, H * v); x.quadraticCurveTo(W * .5, H * .85, W * .5, H);
      x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = PAL.grassS; x.stroke();
    }
    for (const [u, v] of [[.3, .85, -.5], [.7, .85, .5]]) {
      x.beginPath(); x.ellipse(W * u, H * v, W * .12, H * .09, v, 0, TAU); sh(x, PAL.grass, 4);
    }
    for (const [u, v, r] of heads) {
      const cx = W * u, cy = H * v, R = W * r;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU;
        x.beginPath(); x.ellipse(cx + Math.cos(a) * R * .68, cy + Math.sin(a) * R * .68, R * .45, R * .24, a, 0, TAU);
        sh(x, PAL.daisy, 4);
      }
      x.beginPath(); x.arc(cx, cy, R * .34, 0, TAU); sh(x, PAL.gold, 4.5);
    }
  }, { border: 8 });
}

export function kitchenChair(wm = .033, scarf = false) {
  return cut(wm, wm * 1.45, (x, W, H) => {
    // backrest posts & slats
    for (const u of [.18, .76]) { rr(x, W * u, H * .04, W * .09, H * .56, 6); sh(x, PAL.woodS, LW2); }
    for (const v of [.1, .28]) { rr(x, W * .22, H * v, W * .56, H * .09, 6); sh(x, PAL.woodL, LW2); }
    // legs
    for (const u of [.16, .28, .66, .76]) { rr(x, W * u, H * .58, W * .08, H * .42, 4); sh(x, PAL.woodS, LW2); }
    // seat
    rr(x, W * .08, H * .52, W * .84, H * .1, 8); sh(x, PAL.wood, LW2 + 1);
    if (scarf) {
      // red knitted scarf wrapped around its middle!
      rr(x, W * .12, H * .36, W * .76, H * .22, 12); sh(x, PAL.scarf, LW2 + 2);
      x.strokeStyle = '#ff998f'; x.lineWidth = 4;
      for (let i = 0; i < 5; i++) { const sx = W * (.22 + i * .14); x.beginPath(); x.moveTo(sx - 6, H * .42); x.lineTo(sx, H * .52); x.lineTo(sx + 6, H * .42); x.stroke(); }
      x.beginPath(); x.moveTo(W * .66, H * .54); x.quadraticCurveTo(W * .78, H * .72, W * .72, H * .84);
      x.lineTo(W * .56, H * .82); x.lineTo(W * .54, H * .56); x.closePath(); sh(x, PAL.scarf, LW2 + 1);
    }
  }, { border: 9 });
}

export function cupboard(hm = .064) {
  return cut(hm * .95, hm, (x, W, H) => {
    // Shorter, wider kitchen dresser/cupboard in mint-teal (distinct from front door)
    rr(x, W * .04, H * .06, W * .92, H * .94, 12); sh(x, PAL.teal, LW);
    // Top open shelf alcove with plates & cups
    rr(x, W * .10, H * .12, W * .80, H * .36, 8); sh(x, '#fff2d2', LW2);
    // Shelf plank + crockery
    rr(x, W * .10, H * .29, W * .80, H * .045, 4); sh(x, PAL.wood, LW2);
    for (const [pu, col] of [[.24, '#ff7a70'], [.44, '#ffd540'], [.64, '#5ec2ff']]) {
      x.beginPath(); x.arc(W * pu, H * .22, W * .065, 0, TAU); sh(x, col, 4);
    }
    for (const [cu, col] of [[.26, '#ffffff'], [.46, '#ff9aa8'], [.72, '#ffd540']]) {
      rr(x, W * cu - W * .04, H * .39, W * .08, H * .075, 5); sh(x, col, 4);
    }
    // Wooden counter ledge
    rr(x, W * .01, H * .49, W * .98, H * .07, 6); sh(x, PAL.wood, LW2 + 1);
    // Two small cupboard doors below + ONE clear prominent handle (wool ties to this!)
    rr(x, W * .10, H * .59, W * .37, H * .34, 8); sh(x, PAL.tealS, LW2);
    rr(x, W * .53, H * .59, W * .37, H * .34, 8); sh(x, PAL.tealS, LW2);
    x.beginPath(); x.arc(W * .56, H * .75, W * .048, 0, TAU); sh(x, PAL.gold, LW2 + 1);
  }, { border: 9 });
}

export function fireplace(hm = .074) {
  return cut(hm * .88, hm, (x, W, H) => {
    // brick chimney breast
    rr(x, W * .18, 0, W * .64, H * .35, 6); sh(x, '#e4835e', LW);
    rr(x, W * .06, H * .3, W * .88, H * .68, 10); sh(x, '#e4835e', LW);
    rr(x, W * .02, H * .27, W * .96, H * .08, 6); sh(x, PAL.wood, LW2 + 1);
    // firebox
    x.beginPath(); x.moveTo(W * .22, H * .95); x.lineTo(W * .22, H * .6); x.arc(W * .5, H * .6, W * .28, Math.PI, 0); x.lineTo(W * .78, H * .95); x.closePath();
    sh(x, '#422a22', LW2 + 1);
    // cozy flames
    x.beginPath(); x.moveTo(W * .32, H * .94); x.quadraticCurveTo(W * .36, H * .64, W * .5, H * .58); x.quadraticCurveTo(W * .64, H * .64, W * .68, H * .94); x.closePath();
    sh(x, '#ff8828', 4);
    x.beginPath(); x.moveTo(W * .4, H * .94); x.quadraticCurveTo(W * .5, H * .7, W * .6, H * .94); x.closePath();
    x.fillStyle = PAL.gold; x.fill();
    // Grandma's cosy slippers sitting beside the fire!
    for (const [sx, ox] of [[-1, .28], [1, .72]]) {
      x.beginPath(); x.ellipse(W * ox, H * .94, W * .12, H * .065, sx * .15, 0, TAU); sh(x, PAL.bonnet, LW2);
      x.beginPath(); x.arc(W * (ox - sx * .04), H * .91, W * .04, 0, TAU); sh(x, PAL.cream, 3.5);
    }
  }, { border: 9 });
}

export function coatPeg(hm = .048) {
  return cut(hm * .62, hm, (x, W, H) => {
    rr(x, W * .15, H * .04, W * .7, H * .12, 8); sh(x, PAL.wood, LW2);
    x.beginPath(); x.arc(W * .5, H * .1, W * .08, 0, TAU); sh(x, PAL.gold, LW2);
    // Grandma's coat hanging from the peg
    x.beginPath(); x.moveTo(W * .44, H * .14); x.lineTo(W * .56, H * .14);
    x.quadraticCurveTo(W * .84, H * .36, W * .82, H * .94);
    x.quadraticCurveTo(W * .5, H * .98, W * .18, H * .94);
    x.quadraticCurveTo(W * .16, H * .36, W * .44, H * .14); x.closePath();
    sh(x, '#4c8ed6', LW);
    x.beginPath(); x.moveTo(W * .5, H * .22); x.lineTo(W * .5, H * .95); x.lineWidth = 5; x.strokeStyle = '#2d5c94'; x.stroke();
    x.fillStyle = PAL.gold; for (const v of [.38, .54, .7]) { x.beginPath(); x.arc(W * .44, H * v, W * .04, 0, TAU); x.fill(); }
  }, { border: 8 });
}

export function bootPrints(wm = .026, spacing = 'close') {
  const spread = spacing === 'far' ? .36 : (spacing === 'medium' || spacing === 'farther') ? .22 : .1;
  const wScale = spacing === 'far' ? 1.55 : (spacing === 'medium' || spacing === 'farther') ? 1.25 : 1;
  return cut(wm * wScale, wm * .58, (x, W, H) => {
    // pair of muddy boot prints, toes pointing right → toward the orchard
    const drawBoot = (cx, cy) => {
      x.save(); x.translate(cx, cy);
      rr(x, -W * .12, -H * .12, W * .09, H * .24, 5); sh(x, PAL.mud, 4.5, PAL.mudS);
      x.beginPath(); x.ellipse(W * .07, 0, W * .12, H * .14, 0, 0, TAU); sh(x, PAL.mud, 4.5, PAL.mudS);
      x.restore();
    };
    drawBoot(W * (.5 - spread), H * .34);
    drawBoot(W * (.5 + spread), H * .68);
  }, { border: 5 });
}

export function robinsNest(wm = .024) {
  return cut(wm, wm * .54, (x, W, H) => {
    const p = () => { x.beginPath(); x.ellipse(W * .5, H * .62, W * .46, H * .34, 0, 0, TAU); };
    crescent(x, p, '#8a5828', -12, -8, '#b87c44'); p(); sh(x, null, LW2 + 1);
    x.beginPath(); x.ellipse(W * .5, H * .44, W * .36, H * .18, 0, 0, TAU); sh(x, '#7c4c22', LW2);
    // red wool lining from the loose end of Willow's scarf!
    x.beginPath(); x.moveTo(W * .24, H * .46); x.quadraticCurveTo(W * .48, H * .64, W * .74, H * .46);
    x.quadraticCurveTo(W * .82, H * .38, W * .92, H * .56);
    x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 6; x.strokeStyle = PAL.scarf; x.stroke();
    x.strokeStyle = '#6c4018'; x.lineWidth = 4;
    for (const [u1, v1, u2, v2] of [[.14, .6, .42, .74], [.36, .7, .68, .66], [.58, .72, .86, .58]]) {
      x.beginPath(); x.moveTo(W * u1, H * v1); x.lineTo(W * u2, H * v2); x.stroke();
    }
  }, { border: 8 });
}

export function kitchenTable(wm = .050) {
  return cut(wm, wm * .6, (x, W, H) => {
    for (const u of [.14, .78]) { rr(x, W * u, H * .22, W * .08, H * .78, 6); sh(x, PAL.woodS, LW2); }
    rr(x, W * .02, H * .08, W * .96, H * .18, 8); sh(x, PAL.wood, LW);
    rr(x, W * .08, H * .02, W * .84, H * .12, 8); sh(x, '#fff7e6', LW2);
    x.strokeStyle = PAL.scarf; x.lineWidth = 5; x.beginPath(); x.moveTo(W * .12, H * .1); x.lineTo(W * .88, H * .1); x.stroke();
  }, { border: 9 });
}

// ============ Set A: Grandma's Cottage (doll's-house cutaway + exterior front wall) ============
export const COTTAGE_W = .31, COTTAGE_H = .172;
export const DOOR_U = .64, WINDOW_U = .78;
export const cottageX = u => (u - .5) * COTTAGE_W;

export function cottage() {
  return cut(COTTAGE_W, COTTAGE_H, (x, W, H) => {
    const U = u => W * u, eaves = H * .30, wallBot = H;
    // Left half (u=0.02..0.54): cutaway kitchen interior
    x.fillStyle = '#fff3c6'; x.fillRect(U(.02), eaves, U(.52), wallBot - eaves);
    x.fillStyle = '#ffe59c';
    for (let i = 0; i < 16; i++) x.fillRect(U(.02 + i * .032), eaves, U(.014), wallBot - eaves);
    // wooden wainscoting
    x.fillStyle = PAL.woodL; x.fillRect(U(.02), H * .76, U(.52), H * .24);
    x.lineWidth = LW2; x.strokeStyle = INK; x.strokeRect(U(.02), H * .76, U(.52), H * .24);
    // kitchen plate shelf on upper wall
    rr(x, U(.22), eaves + H * .1, U(.24), H * .03, 4); sh(x, PAL.wood, LW2);
    for (const [pu, col] of [[.26, '#ff8090'], [.32, '#6ec8ff'], [.38, '#ffd540']]) {
      x.beginPath(); x.arc(U(pu), eaves + H * .07, W * .016, 0, TAU); sh(x, col, 4);
    }
    x.lineWidth = LW; x.strokeStyle = INK; x.strokeRect(U(.02), eaves, U(.52), wallBot - eaves);

    // Center timber partition (u=0.52..0.56)
    rr(x, U(.52), eaves, U(.04), wallBot - eaves, 4); sh(x, PAL.woodS, LW2);

    // Right half (u=0.56..0.86): cottage exterior cream front wall
    x.fillStyle = PAL.wall; x.fillRect(U(.56), eaves, U(.30), wallBot - eaves);
    x.fillStyle = PAL.wallS; for (const [bx, by] of [[.58, .44], [.75, .40], [.78, .62], [.81, .74]]) rr(x, U(bx), H * by, W * .028, H * .04, 4), x.fill();
    x.lineWidth = LW; x.strokeStyle = INK; x.strokeRect(U(.56), eaves, U(.30), wallBot - eaves);

    // Arched front doorway in the exterior cream wall (~1.25x Buttercup's height) + doorstep in front
    const dw = W * .10, dh = H * .45, dx = U(DOOR_U) - dw / 2, dy = H - dh, rArch = dw / 2;
    const archPath = (pad = 0) => {
      x.beginPath();
      x.moveTo(dx - pad, H);
      x.lineTo(dx - pad, dy + rArch);
      x.arc(U(DOOR_U), dy + rArch, rArch + pad, Math.PI, 0);
      x.lineTo(dx + dw + pad, H);
      x.closePath();
    };
    archPath(10); sh(x, PAL.woodS, LW2);
    archPath(0); x.lineWidth = LW2; x.strokeStyle = INK; x.stroke();
    // cut-out doorway opening so Willow can peek from behind the exterior wall
    x.save(); archPath(-4); x.globalCompositeOperation = 'destination-out'; x.fill(); x.restore();
    // cozy stone doorstep in front of doorway
    rr(x, dx - 16, H - H * .045, dw + 32, H * .045, 6); sh(x, '#d9d2c7', LW2);

    // SMALL, LOW round daisy window (centre at Buttercup's knee-to-hip height) beside rain barrel
    const wx = U(WINDOW_U), wy = H * .90, wr = H * .048;
    x.beginPath(); x.arc(wx, wy, wr + 7, 0, TAU); sh(x, PAL.wood, LW2);
    x.beginPath(); x.arc(wx, wy, wr, 0, TAU); sh(x, '#ffe79e', LW2);
    x.save(); x.beginPath(); x.arc(wx, wy, wr, 0, TAU); x.clip();
    x.fillStyle = '#ff988c'; x.beginPath(); x.moveTo(wx - wr, wy - wr); x.lineTo(wx + wr, wy - wr);
    x.quadraticCurveTo(wx, wy - wr * .15, wx - wr, wy - wr * .35); x.closePath(); x.fill();
    x.restore();
    x.beginPath(); x.moveTo(wx - wr, wy); x.lineTo(wx + wr, wy); x.moveTo(wx, wy - wr); x.lineTo(wx, wy + wr);
    x.lineWidth = 4; x.strokeStyle = INK; x.stroke();

    // Cottage pitched roof + chimney across top
    rr(x, U(.14), 0, U(.08), H * .20, 6); sh(x, '#e4835e', LW2 + 1);
    rr(x, U(.13), 0, U(.10), H * .045, 4); sh(x, '#c96240', LW2);
    const roofP = () => {
      x.beginPath(); x.moveTo(0, eaves + 10); x.lineTo(U(.16), H * .05); x.lineTo(U(.72), H * .05); x.lineTo(U(.89), eaves + 10); x.closePath();
    };
    crescent(x, roofP, PAL.roofS, -24, -18, PAL.roof);
    x.save(); roofP(); x.clip();
    x.strokeStyle = PAL.roofS; x.lineWidth = 5;
    for (const row of [.14, .23]) {
      x.beginPath();
      for (let k = 0; k < 18; k++) { const ax = U(.04 + k * .05); x.arc(ax, H * row, W * .025, 0, Math.PI); }
      x.stroke();
    }
    x.restore();
    roofP(); sh(x, null, LW);
  }, { pad: 24, border: 12 });
}

export function cottageDoor(wm = .034, hm = .077) {
  return cut(wm, hm, (x, W, H) => {
    const p = () => {
      x.beginPath(); x.moveTo(0, H); x.lineTo(0, W / 2); x.arc(W / 2, W / 2, W / 2, Math.PI, 0); x.lineTo(W, H); x.closePath();
    };
    crescent(x, p, PAL.woodS, -14, -8, '#e07b42'); p(); sh(x, null, LW);
    rr(x, W * .22, H * .22, W * .56, H * .22, 8); sh(x, '#a8e0ff', LW2);
    rr(x, W * .22, H * .52, W * .56, H * .36, 8); sh(x, '#c46432', LW2);
    x.beginPath(); x.arc(W * .80, H * .56, W * .075, 0, TAU); sh(x, PAL.gold, LW2);
  }, { ax: 0, border: 9 });
}

// ============ Set B: The Orchard ============
export const ORCHARD_W = .36, ORCHARD_H = .22;

export function orchard() {
  return cut(ORCHARD_W, ORCHARD_H, (x, W, H) => {
    // back sunlit rolling hills + orchard wooden fence
    const hill1 = () => {
      x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .55);
      x.bezierCurveTo(W * .2, H * .22, W * .45, H * .28, W * .6, H * .48);
      x.bezierCurveTo(W * .78, H * .25, W * .9, H * .32, W, H * .5); x.lineTo(W, H); x.closePath();
    };
    crescent(x, hill1, PAL.grassS, -24, -18, '#8be068'); hill1(); sh(x, null, LW);
    const hill2 = () => {
      x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .72);
      x.quadraticCurveTo(W * .35, H * .48, W * .7, H * .66);
      x.quadraticCurveTo(W * .88, H * .55, W, H * .68); x.lineTo(W, H); x.closePath();
    };
    crescent(x, hill2, PAL.grassS, -24, -14, PAL.grass); hill2(); sh(x, null, LW);
    // cozy orchard fence along left-back
    rr(x, W * .04, H * .68, W * .45, H * .04, 4); sh(x, PAL.woodL, LW2);
    rr(x, W * .04, H * .82, W * .45, H * .04, 4); sh(x, PAL.woodL, LW2);
    for (let i = 0; i < 6; i++) {
      rr(x, W * (.06 + i * .08), H * .58, W * .026, H * .38, 5); sh(x, PAL.wood, LW2);
    }
  }, { pad: 24, border: 12 });
}

export function appleTree(hm = .150, seed = 1) {
  return cut(hm * .76, hm, (x, W, H) => {
    const R = mulberry(seed), cx = W * .5, cy = H * .34, r = W * .42;
    // sturdy trunk + roots
    x.beginPath(); x.moveTo(cx - W * .08, cy + r * .4); x.lineTo(cx + W * .08, cy + r * .4);
    x.quadraticCurveTo(cx + W * .1, H * .9, cx + W * .18, H);
    x.lineTo(cx - W * .18, H); x.quadraticCurveTo(cx - W * .1, H * .9, cx - W * .08, cy + r * .4);
    x.closePath(); sh(x, PAL.woodS, LW);
    // lush leafy canopy
    const can = () => blob(x, cx, cy, r, r * .88, .07, seed, 32);
    crescent(x, can, PAL.grassS, -24, -18, '#62cc44'); can(); sh(x, null, LW);
    // shiny bright red apples + leaf highlights
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * TAU + R() * .4, d = r * (.26 + R() * .42);
      const ax = cx + Math.cos(a) * d, ay = cy + Math.sin(a) * d * .85;
      x.beginPath(); x.arc(ax, ay, W * .055, 0, TAU); sh(x, PAL.apple, LW2);
      x.beginPath(); x.arc(ax - W * .018, ay - W * .018, W * .016, 0, TAU); x.fillStyle = '#fff'; x.fill();
    }
  }, { border: 10 });
}

// ============ Ground page painters (for Set A & Set B 3D pages and 2D previews) ============
export function cottageGround(x, W, H, mx = m => m / .44 * W, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  x.fillStyle = '#84d85e'; x.fillRect(0, 0, W, H);
  // kitchen wood floorboards on left half
  const kx1 = gx(.025);
  x.fillStyle = '#eab87c'; x.fillRect(0, 0, kx1, H);
  x.strokeStyle = '#c88e4e'; x.lineWidth = 3;
  for (let y = 0; y < H; y += H / 8) { x.beginPath(); x.moveTo(0, y); x.lineTo(kx1, y); x.stroke(); }
  // warm kitchen hearth rug
  x.save(); x.translate(gx(-.12), gz(.16)); x.beginPath(); x.ellipse(0, 0, mx(.048), gz(.028), 0, 0, TAU);
  x.fillStyle = '#f28070'; x.fill(); x.lineWidth = 6; x.strokeStyle = '#ffd540'; x.stroke(); x.restore();
  // muddy garden path leading from doorstep off to the right →
  x.beginPath(); x.moveTo(gx(.035), gz(.14));
  x.bezierCurveTo(gx(.09), gz(.15), gx(.14), gz(.19), W, gz(.20));
  x.lineTo(W, gz(.26));
  x.bezierCurveTo(gx(.13), gz(.25), gx(.07), gz(.21), gx(.025), gz(.20));
  x.closePath(); x.fillStyle = '#c99464'; x.fill();
}

export function orchardGround(x, W, H, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  x.fillStyle = '#82d85a'; x.fillRect(0, 0, W, H);
  // muddy path arriving from the left → into the orchard
  x.beginPath(); x.moveTo(0, gz(.15));
  x.bezierCurveTo(gx(-.1), gz(.17), gx(-.03), gz(.18), gx(.06), gz(.19));
  x.lineTo(gx(.06), gz(.25));
  x.bezierCurveTo(gx(-.04), gz(.24), gx(-.12), gz(.22), 0, gz(.21));
  x.closePath(); x.fillStyle = '#c99464'; x.fill();
}

// Liftable pink-coral curtain on the low daisy window (top-anchored ay=1 so scale.y lifts it cleanly)
export function windowCurtain(wm = .017) {
  return cut(wm, wm, (x, W, H) => {
    x.beginPath();
    x.moveTo(W * .04, H * .04);
    x.lineTo(W * .96, H * .04);
    x.lineTo(W * .92, H * .82);
    x.quadraticCurveTo(W * .72, H * .96, W * .5, H * .84);
    x.quadraticCurveTo(W * .28, H * .96, W * .08, H * .82);
    x.closePath();
    sh(x, '#ff8578', 5);
    x.strokeStyle = '#d95e52'; x.lineWidth = 3.5;
    for (const u of [.28, .5, .72]) { x.beginPath(); x.moveTo(W * u, H * .08); x.lineTo(W * u, H * .78); x.stroke(); }
  }, { border: 5, ay: 1 });
}

// Book cover medallion icon: Buttercup smiling with his red scarf + Grandma's cottage & jam-stained bonnet
export function coverIcon(x, cx, cy, r) {
  x.save();
  // small distant cottage silhouette on right
  x.save(); x.translate(cx + r * .34, cy + r * .12);
  rr(x, -r * .22, -r * .14, r * .44, r * .32, 8); sh(x, PAL.wall, 5);
  x.beginPath(); x.moveTo(-r * .27, -r * .12); x.lineTo(0, -r * .36); x.lineTo(r * .27, -r * .12); x.closePath(); sh(x, PAL.roof, 5);
  x.beginPath(); x.arc(0, r * .18, r * .09, Math.PI, 0); x.lineTo(r * .09, r * .18); x.closePath(); sh(x, '#e07b42', 4);
  x.restore();
  // Buttercup portrait in center-left foreground
  const off = cv(CHAR.W, CHAR.H), oa = off.getContext('2d');
  drawQuadrupedBase(oa, { fur: PAL.buttercup, furS: PAL.buttercupS, kind: 'buffalo', scarf: true }, {
    eyes: 'happy', mouth: 'grin', brow: 'up', armL: [.4, .5], armR: [.4, .5], look: [.2, 0]
  });
  const s = r * 1.55 / CHAR.H;
  x.drawImage(off, cx - r * .52 - CHAR.W * s * .5, cy + r * .88 - CHAR.G * s, CHAR.W * s, CHAR.H * s);
  // small pink jam-stained bonnet icon floating near top-right
  drawBonnet(x, cx + r * .34, cy - r * .36, r * .0011);
  x.restore();
}
