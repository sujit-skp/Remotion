// Story 17: The Girl Who Sailed in a Walnut Shell — paper-cut cast, props, and pop-up sets (Canvas2D).
// Rigged puppets matched to Character/V2/*.svg (bright cheerful colours, dark-brown ink, soft crescent shade,
// cream/white paper cut border via finishCut). Pose values are stepped by the caller; draw functions are stateless.
import { mulberry, TAU, clamp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  // Nell (lifted bright cheerful tones from nell.svg)
  hair: '#6c4b39', hairS: '#4e3426',
  skin: '#c98559', skinS: '#a6643c',
  mustard: '#dfb04c', mustardS: '#b8882b',
  apron: '#fff6e0', apronS: '#eadac0',
  apronString: '#f04238', apronStringS: '#c4261e',
  trousers: '#56749e', trousersS: '#3d567a',
  shoe: '#8a6044', shoeS: '#63412b',
  sock: '#fff3d6', sockStripe: '#5882b8',

  // Millie the Ladybird (from millie.svg)
  ladybird: '#ef4c3b', ladybirdS: '#c42e20',
  spot: '#3c2b24',
  antBall: '#dba26a', antBallS: '#b07b46',
  slipper: '#ffd840', slipperS: '#d6a418',

  // Father Frog & Froglets (from father-frog.svg, froglet-one.svg, froglet-two.svg)
  fatherGreen: '#5ea856', fatherGreenS: '#3f8039',
  vest: '#4ca6a5', vestS: '#337d7c',
  frogletOne: '#9ed95a', frogletOneS: '#76b036',
  frogletTwo: '#6ec464', frogletTwoS: '#4a9b42',
  belly: '#fff5dc',
  yellowEye: '#ffe34a',
  freckle: '#487a38',

  // Faces
  blush: 'rgba(255,112,102,.44)', cheeks: 'rgba(255,126,118,.64)',
  mouthIn: '#912626', tongue: '#f46e6e',

  // Props & Sets (sunny after-rain garden world)
  walnut: '#a86938', walnutS: '#78441e', walnutIn: '#dfae74', walnutDark: '#593216',
  twig: '#7e4f2b', twigS: '#573317',
  sail: '#f24034', sailS: '#c4241c',
  silver: '#e2ecf6', silverS: '#97abbf', silverHi: '#ffffff',
  cloth: '#fffdf6', clothTrim: '#5aa6e8',
  stone: '#5dc276', stoneS: '#3b9452',
  dandelion: '#ffd836', dandelionS: '#e0a214',
  pot: '#e87244', potS: '#bc4d24',
  water: '#4bc0ff', waterL: '#88dcff', waterS: '#259be0',
  grass: '#68d44c', grassS: '#46a830', grassWet: '#7ee662',
  wallStone: '#d9ccb4', wallStoneS: '#b4a386', wallMortar: '#efe5d2',
  roof: '#f2624c', roofS: '#c43e2a',
  dollWall: '#fff6da', dollWallS: '#ebd9ac',
  dollRoomTop: '#ffe9a8', dollRoomBot: '#ffd6b0',
  wood: '#d8924e', woodS: '#a6652c', woodL: '#edb474',
  gold: '#ffd640', daisy: '#ffffff',
};

function finish(x, bw, bh, fn, border = 15) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d'); a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(finishCut(W, border * RES, { grainA: .55, paper: '#fff7e6' }), 0, 0);
}

// ---------- shared face helpers ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0], yellowEyes = false } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') {
    x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15);
    x.lineWidth = 10.5 * s; x.stroke(); return;
  }
  if (eyes === 'closed' || blink > .85) {
    x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey);
    x.lineWidth = 9.5 * s; x.stroke(); return;
  }
  if (eyes === 'squeeze') {
    const d = ex > (p.cx ?? ex) ? -1 : 1;
    x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey); x.lineTo(ex - rx * d, ey + ry * .45);
    x.lineWidth = 9.5 * s; x.stroke(); return;
  }
  const big = eyes === 'wide' ? 1.2 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
  const lx = look[0] * rx * .35, ly = look[1] * ry * .25;
  if (yellowEyes && ryy > ry * .3) {
    x.beginPath(); x.ellipse(ex + lx * .5, ey + ly * .5, rxx * 1.38, ryy * 1.24, 0, 0, TAU);
    sh(x, PAL.yellowEye, 5 * s);
  }
  x.beginPath(); x.ellipse(ex + lx, ey + ly, rxx, ryy, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ryy > ry * .35) {
    x.beginPath(); x.ellipse(ex + lx - rxx * .26, ey + ly - ryy * .34, rxx * .28, ryy * .24, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(ex + lx + rxx * .3, ey + ly + ryy * .34, rxx * .16, ryy * .14, 0, 0, TAU); x.fillStyle = '#fff5de'; x.fill();
  }
}

function brows(a, cx, cy, s, kind, dx, dy, len) {
  if (kind === 'none') return;
  const k = kind || 'rest';
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 9 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx * s, by = cy - dy * s - (k === 'up' ? 18 * s : 0);
    const inner = k === 'angry' ? 14 * s : (k === 'sad' || k === 'worried') ? -14 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len * s, by + inner);
    a.quadraticCurveTo(bx, by - 12 * s + inner * .3, bx + sx * len * s, by - inner * .3); a.stroke();
  }
}

function mouth(x, mx, my, w, p, s = 1) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .42, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .42, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.1, rx * .72, ry * .52, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') {
    x.beginPath(); x.moveTo(mx - w * .85, my - w * .05);
    x.quadraticCurveTo(mx, my + w * .65, mx + w * .85, my - w * .12);
    x.lineWidth = 9.5 * s; x.stroke();
  } else if (m === 'flat') {
    x.beginPath(); x.moveTo(mx - w * .65, my + w * .12); x.lineTo(mx + w * .65, my + w * .12);
    x.lineWidth = 9 * s; x.stroke();
  } else if (m === 'worried') {
    x.beginPath(); x.moveTo(mx - w * .7, my + w * .35);
    x.bezierCurveTo(mx - w * .3, my - w * .12, mx + w * .15, my + w * .38, mx + w * .7, my + w * .08);
    x.lineWidth = 8.5 * s; x.stroke();
  } else if (m === 'o') {
    x.beginPath(); x.ellipse(mx, my + w * .18, w * .36, w * .44, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s);
  } else {
    const amt = m === 'open' ? Math.max(.45, talk) : 1;
    opening(w * (m === 'grin' ? 1.05 : .82), w * (.32 + .5 * amt));
  }
}

// ---------- inline prop art for held items ----------
function drawShoeInline(a, s = 1, flip = false) {
  a.save(); a.scale((flip ? -1 : 1) * s, s);
  a.beginPath(); a.moveTo(-22, -16); a.quadraticCurveTo(0, -10, 22, -16); a.lineTo(25, 10);
  a.quadraticCurveTo(22, 22, -26, 18); a.quadraticCurveTo(-40, 14, -32, 2); a.closePath();
  sh(a, PAL.shoe, 6.5);
  a.beginPath(); a.moveTo(-26, 12); a.lineTo(23, 12); a.lineWidth = 4; a.strokeStyle = PAL.shoeS; a.stroke();
  a.restore();
}

function drawSlipperInline(a, s = 1) {
  a.save(); a.scale(s, s);
  a.beginPath(); a.moveTo(-22, -6); a.quadraticCurveTo(0, -14, 22, -6);
  a.quadraticCurveTo(30, 8, 18, 12); a.lineTo(-24, 12); a.quadraticCurveTo(-30, 4, -22, -6); a.closePath();
  sh(a, PAL.slipper, 5.5);
  a.restore();
}

function drawClothInline(a, kind = 'wave', s = 1) {
  a.save(); a.scale(s, s);
  if (kind === 'folded') {
    rr(a, -36, -24, 72, 48, 8); sh(a, PAL.cloth, 6);
    a.beginPath(); a.moveTo(-36, -4); a.lineTo(36, -4); a.lineWidth = 3.5; a.strokeStyle = PAL.clothTrim; a.stroke();
    a.strokeRect(-26, -16, 52, 32);
  } else {
    a.beginPath();
    a.moveTo(-4, 18); a.quadraticCurveTo(-56, -12, -52, -58);
    a.quadraticCurveTo(-10, -48, 34, -74); a.quadraticCurveTo(58, -26, 12, 16); a.closePath();
    sh(a, PAL.cloth, 6);
    a.strokeStyle = PAL.clothTrim; a.lineWidth = 3.5;
    a.beginPath(); a.moveTo(-38, -42); a.quadraticCurveTo(-8, -36, 22, -56); a.stroke();
  }
  a.restore();
}

function drawSpoonInline(a, s = 1, rot = 0) {
  a.save(); a.rotate(rot); a.scale(s, s);
  rr(a, -135, -10, 200, 20, 10); sh(a, PAL.silver, 6.5);
  a.beginPath(); a.ellipse(98, 0, 56, 32, 0, 0, TAU); sh(a, PAL.silver, 7);
  a.beginPath(); a.ellipse(100, -4, 38, 18, 0, 0, TAU); a.fillStyle = PAL.silverS; a.fill();
  a.beginPath(); a.ellipse(92, -10, 24, 8, -.15, 0, TAU); a.fillStyle = PAL.silverHi; a.fill();
  a.restore();
}

// ---------- common puppet frame constants (240x280 V2 svg space scaled 3.5x into 960x1080) ----------
export const CHAR = { W: 960, H: 1080, G: 980, AX: .5 };
export const CHAR_PTS = { face: [480, 525], r: 190 };

export const CAST = {
  NELL:        { name: 'Nell',        role: 'Doll-sized Captain',           hm: .104 },
  MILLIE:      { name: 'Millie',      role: 'Ladybird in Yellow Slippers',  hm: .068 },
  FATHER_FROG: { name: 'Father Frog', role: 'Frog in Teal Vest',            hm: .110 },
  FROGLET_ONE: { name: 'Froglet One', role: 'Leaf-Crest Froglet',           hm: .058 },
  FROGLET_TWO: { name: 'Froglet Two', role: 'Freckled Froglet',             hm: .058 },
};

export function charFace(p = {}, kind = 'nell') {
  const t = p.head || 0, bob = p.bob || 0, sit = p.sit || 0;
  const baseY = kind === 'frog' || kind === 'froglet' ? 465 : 525;
  return [480 + Math.sin(t) * 90 + (p.turn || 0) * 18, baseY + bob + sit * 28];
}

// V2 SVG space (240x280) -> canvas (960x1080): scale S=3.5, x_svg=120 -> CX=480, y_svg=241 -> G=980
const SVGS = 3.5, CX = 480, GY = 980;
const sxp = x => CX + (x - 120) * SVGS;
const syp = y => GY + (y - 241) * SVGS;

// ============ 1. NELL (Lead) ============
// Params: { pose: 'stand'|'sit'|'paddleL'|'paddleR'|'haul'|'waveWobbly'|'lookBack'|'leanLeft'|'pushDown'|'point'|'surprised',
//   shoes: 'both'|'noLeft'|'none', sit (0..1), stringAng (rad, 0=straight down),
//   head, turn, bob, lean, eyes, blink, look, brow, mouth, talk, cheeks, armL:[s,e], armR:[s,e], legL, legR, kneeL, kneeR, hold }
function resolveNellPose(p) {
  const q = { ...p };
  const presets = {
    stand:      {},
    sit:        { sit: 1, armL: [.22, .18], armR: [.22, .18] },
    paddleL:    { sit: 1, lean: -.22, armL: [.45, -.15], armR: [.18, .12], head: -.12, look: [-.6, .4], paddleArm: -1 },
    paddleR:    { sit: 1, lean: .22, armL: [.18, .12], armR: [.45, -.15], head: .12, look: [.6, .4], paddleArm: 1 },
    haul:       { sit: 1, lean: -.12, armL: [1.95, -.45], armR: [-.65, .75], brow: 'up', look: [-.6, -.3] },
    waveWobbly: { lean: -.14, armL: [2.98, .05], armR: [1.22, .35], legL: .18, legR: -.18, head: .12, eyes: 'wide', mouth: 'open', brow: 'up' },
    lookBack:   { turn: -.85, head: -.16, look: [-.9, 0], eyes: 'wide', brow: 'up', armR: [.5, .5] },
    leanLeft:   { lean: -.32, armL: [1.05, .2], armR: [1.35, .2], brow: 'worried', look: [-.6, 0] },
    pushDown:   { lean: .14, armL: [.35, -.15], armR: [.35, -.15], brow: 'up', mouth: 'o', look: [0, .6] },
    point:      { armR: [1.7, .08], armL: [.18, .12], turn: .25, look: [.7, -.1], brow: 'up' },
    surprised:  { eyes: 'wide', brow: 'up', mouth: 'o', armL: [1.7, .4], armR: [1.7, .4], bob: -12 },
  };
  const pre = presets[p.pose] || {};
  return { ...pre, ...q };
}

export function drawNell(x, rawP = {}) {
  const p = resolveNellPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const bob = p.bob || 0, sit = p.sit ? 1 : 0, lean = p.lean || 0;
    const armL = p.armL || [.16, .12], armR = p.armR || [.16, .12];
    const legL = p.legL || 0, legR = p.legR || 0, kneeL = p.kneeL || 0, kneeR = p.kneeR || 0;
    const headT = (p.head || 0) + lean * .15, turn = clamp(p.turn || 0, -1, 1);
    const shoes = p.shoes || 'both';
    // when sitting waist-up in boat, keep torso upright so waist (syp(210)) sits cleanly at boat rim
    const bodyDrop = bob;
    a.lineCap = 'round'; a.lineJoin = 'round';

    // ---- legs + shoes (hidden when sitting waist-up in boat) ----
    if (!sit) {
      const drawLeg = (sx, hip, knee, hasShoe) => {
        a.save();
        const lx = sxp(120 + sx * 22), ly = syp(196) + bodyDrop * .4;
        a.translate(lx, ly); a.rotate(-sx * hip);
        const footY = 980 - ly - knee * 45;
        // blue trousers leg
        a.beginPath();
        a.moveTo(-sx * 32, -8); a.quadraticCurveTo(-sx * 34, footY * .55, -sx * 32, footY - 34);
        a.lineTo(sx * 32, footY - 34); a.quadraticCurveTo(sx * 34, footY * .5, sx * 30, -8); a.closePath();
        sh(a, PAL.trousers, 9.5);
        if (hasShoe) {
          // brown shoe matching nell.svg
          a.beginPath();
          a.moveTo(-sx * 32, footY - 46); a.quadraticCurveTo(0, footY - 32, sx * 36, footY - 46);
          a.lineTo(sx * 42, footY - 8); a.quadraticCurveTo(sx * 36, footY + 10, -sx * 44, footY + 6);
          a.quadraticCurveTo(-sx * 74, footY + 2, -sx * 54, footY - 22); a.closePath();
          sh(a, PAL.shoe, 9.5);
        } else {
          // sock foot (missing shoe!)
          a.beginPath();
          a.moveTo(-sx * 28, footY - 42); a.lineTo(sx * 30, footY - 42);
          a.lineTo(sx * 32, footY - 8); a.quadraticCurveTo(sx * 24, footY + 6, -sx * 34, footY + 4);
          a.quadraticCurveTo(-sx * 56, footY, -sx * 42, footY - 22); a.closePath();
          sh(a, PAL.sock, 9);
          a.beginPath(); a.moveTo(-sx * 26, footY - 28); a.lineTo(sx * 28, footY - 28);
          a.lineWidth = 5; a.strokeStyle = PAL.sockStripe; a.stroke();
        }
        a.restore();
      };
      drawLeg(-1, legL, kneeL, shoes === 'both');
      drawLeg(1, legR, kneeR, shoes !== 'none');
    }

    // ---- torso + mustard top + white apron + red apron string ----
    a.save();
    a.translate(CX, syp(195) + bodyDrop); a.rotate(lean); a.translate(-CX, -syp(195));

    const torsoP = () => {
      a.beginPath();
      a.moveTo(sxp(84), syp(143));
      a.bezierCurveTo(sxp(63), syp(157), sxp(59), syp(195), sxp(76), syp(210));
      a.bezierCurveTo(sxp(89), syp(227), sxp(150), syp(230), sxp(166), syp(210));
      a.bezierCurveTo(sxp(181), syp(193), sxp(170), syp(155), sxp(149), syp(143));
      a.closePath();
    };
    crescent(a, torsoP, PAL.mustardS, -16, -10, PAL.mustard); torsoP(); sh(a, null, 9.5);

    // white apron collar + skirt + pocket
    const colP = () => {
      a.beginPath(); a.moveTo(sxp(100), syp(145)); a.lineTo(sxp(120), syp(157)); a.lineTo(sxp(140), syp(145));
      a.lineTo(sxp(129), syp(171)); a.lineTo(sxp(119), syp(160)); a.lineTo(sxp(110), syp(169)); a.closePath();
    };
    crescent(a, colP, PAL.apronS, -10, -6, PAL.apron); colP(); sh(a, null, 8.5);

    const apP = () => {
      a.beginPath(); a.moveTo(sxp(98), syp(154)); a.quadraticCurveTo(sxp(120), syp(162), sxp(142), syp(154));
      a.lineTo(sxp(151), syp(206)); a.quadraticCurveTo(sxp(123), syp(216), sxp(89), syp(205)); a.closePath();
    };
    crescent(a, apP, PAL.apronS, -14, -8, PAL.apron); apP(); sh(a, null, 9);

    // pocket on apron
    a.beginPath(); a.moveTo(sxp(103), syp(182)); a.quadraticCurveTo(sxp(121), syp(188), sxp(138), syp(182));
    a.lineTo(sxp(136), syp(196)); a.quadraticCurveTo(sxp(122), syp(203), sxp(106), syp(195)); a.closePath();
    a.lineWidth = 7; a.strokeStyle = PAL.mustard; a.stroke();

    // RED APRON TIE STRING hanging straight down at her side (story clue: hangs straight when no wind!)
    a.save();
    a.translate(sxp(148), syp(174));
    a.rotate(p.stringAng || 0);
    // hanging cord
    a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(3, 66, 0, 132);
    a.lineWidth = 13; a.strokeStyle = INK; a.stroke();
    a.lineWidth = 7; a.strokeStyle = PAL.apronString; a.stroke();
    // knot & little side bow at waist
    a.beginPath(); a.ellipse(-10, -4, 14, 9, -.35, 0, TAU); sh(a, PAL.apronString, 6);
    a.beginPath(); a.ellipse(10, -4, 14, 9, .35, 0, TAU); sh(a, PAL.apronString, 6);
    a.beginPath(); a.arc(0, 0, 9, 0, TAU); sh(a, PAL.apronString, 6);
    a.restore();

    // ---- arms (smooth V2 sleeve curve when straight, 2-part when bent) ----
    const drawArm = (sx, [sA, eA]) => {
      a.save();
      a.translate(sxp(120 + sx * 36), syp(154));
      a.rotate(-sx * sA);
      const reach = p.paddleArm === sx ? 1.68 : sA > 2.6 ? 2.15 : 1;
      if (Math.abs(eA) < .26) {
        const L = 138 * reach;
        const ap = () => {
          a.beginPath();
          a.moveTo(-sx * 24, -12);
          a.quadraticCurveTo(sx * 30, 8, sx * 30, L * .55);
          a.quadraticCurveTo(sx * 28, L - 4, 0, L);
          a.quadraticCurveTo(-sx * 26, L - 6, -sx * 26, L * .54);
          a.closePath();
        };
        crescent(a, ap, PAL.mustardS, -12, -8, PAL.mustard); ap(); sh(a, null, 9);
        a.beginPath(); a.arc(sx * 2, L - 2, 20, 0, TAU); sh(a, PAL.skin, 8);
        if (p.hold === 'shoe' && sx > 0) { a.translate(sx * 2, L - 2); drawShoeInline(a, 1.0); }
      } else {
        rr(a, -24, -12, 48, 84, 24); sh(a, PAL.mustard, 9);
        a.translate(0, 62); a.rotate(-sx * eA);
        rr(a, -22, -10, 44, 72, 22); sh(a, PAL.mustard, 9);
        a.beginPath(); a.arc(0, 66, 20, 0, TAU); sh(a, PAL.skin, 8);
        if (p.hold === 'shoe' && sx > 0) { a.translate(0, 66); drawShoeInline(a, 1.0); }
      }
      a.restore();
    };
    const UP = 1.35;
    if (armL[0] <= UP) drawArm(-1, armL);
    if (armR[0] <= UP) drawArm(1, armR);

    // ---- head on neck pivot ----
    a.save();
    a.translate(CX, syp(144)); a.rotate(headT); a.translate(-CX, -syp(144));

    // curly brown back hair puffs (L & R)
    for (const sx of [-1, 1]) {
      a.save(); if (sx > 0) { a.translate(CX * 2, 0); a.scale(-1, 1); }
      const bhP = () => {
        a.beginPath(); a.moveTo(sxp(78), syp(88));
        a.quadraticCurveTo(sxp(51), syp(95), sxp(61), syp(125));
        a.quadraticCurveTo(sxp(47), syp(137), sxp(64), syp(147));
        a.quadraticCurveTo(sxp(58), syp(162), sxp(75), syp(164));
        a.quadraticCurveTo(sxp(87), syp(152), sxp(80), syp(139));
        a.quadraticCurveTo(sxp(94), syp(125), sxp(82), syp(116)); a.closePath();
      };
      crescent(a, bhP, PAL.hairS, -14, -8, PAL.hair); bhP(); sh(a, null, 9.5);
      a.restore();
    }

    // face circle (matching nell.svg)
    const headP = () => {
      a.beginPath();
      a.moveTo(sxp(68), syp(112));
      a.bezierCurveTo(sxp(67), syp(87), sxp(85), syp(65), sxp(113), syp(64));
      a.bezierCurveTo(sxp(144), syp(60), sxp(170), syp(76), sxp(175), syp(104));
      a.bezierCurveTo(sxp(183), syp(134), sxp(161), syp(153), sxp(134), syp(159));
      a.bezierCurveTo(sxp(107), syp(166), sxp(78), syp(155), sxp(70), syp(140));
      a.quadraticCurveTo(sxp(65), syp(127), sxp(68), syp(112)); a.closePath();
    };
    crescent(a, headP, PAL.skinS, -16, -10, PAL.skin); headP(); sh(a, null, 9.5);

    // curly hair bangs on top
    const topHairP = () => {
      a.beginPath(); a.moveTo(sxp(69), syp(112));
      a.quadraticCurveTo(sxp(60), syp(78), sxp(83), syp(62));
      a.quadraticCurveTo(sxp(100), syp(43), sxp(131), syp(54));
      a.quadraticCurveTo(sxp(169), syp(50), sxp(177), syp(86));
      a.lineTo(sxp(173), syp(111));
      a.quadraticCurveTo(sxp(160), syp(103), sxp(153), syp(85));
      a.quadraticCurveTo(sxp(128), syp(94), sxp(109), syp(81));
      a.quadraticCurveTo(sxp(97), syp(100), sxp(77), syp(99));
      a.lineTo(sxp(73), syp(114)); a.closePath();
    };
    crescent(a, topHairP, PAL.hairS, -16, -10, PAL.hair); topHairP(); sh(a, null, 9.5);

    // facial features shift with `turn`
    const fx = CX + turn * 32;
    a.fillStyle = PAL.blush;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(fx + sx * 105, syp(126), 26, 15, 0, 0, TAU); a.fill(); }
    brows(a, fx, syp(99), 1, p.brow || 'rest', 68, 0, 20);
    eye(a, fx - 68, syp(113), 24, 34, { ...p, cx: fx }, 1);
    eye(a, fx + 68, syp(113), 24, 34, { ...p, cx: fx }, 1);
    mouth(a, fx + 4, syp(137), 44, p, 1);

    a.restore(); // end head

    if (armL[0] > UP) drawArm(-1, armL);
    if (armR[0] > UP) drawArm(1, armR);
    a.restore(); // end lean
  });
}

// ============ 2. MILLIE THE LADYBIRD ============
// Params: { pose: 'stand'|'waveCloth'|'point'|'step'|'foldCloth'|'climbMast'|'leanRight'|'sit',
//   slippers: 0..4 (default 4), hold: 'tablecloth'|'foldedTablecloth'|null, sit, lean,
//   head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR, legL, legR }
function resolveMilliePose(p) {
  const q = { ...p };
  const presets = {
    stand:     {},
    waveCloth: { armR: [2.94, .06], armL: [.25, .2], hold: 'tablecloth', eyes: 'wide', mouth: 'open', brow: 'up', bob: -8 },
    point:     { armR: [1.65, .05], armL: [.25, .2], turn: .25, look: [.7, -.1], brow: 'up' },
    step:      { legL: .36, legR: -.22, armL: [-.25, .2], armR: [.45, .2], bob: -10 },
    foldCloth: { armL: [.45, -.95], armR: [.45, -.95], hold: 'foldedTablecloth', eyes: 'happy', look: [0, .5] },
    climbMast: { armL: [2.45, -.35], armR: [2.45, -.35], legL: .3, legR: -.25, brow: 'up', mouth: 'open', look: [-.5, -.2] },
    leanRight: { lean: .34, armL: [1.25, .2], armR: [.95, .2], brow: 'worried', look: [.5, 0] },
    sit:       { sit: 1, armL: [.3, .3], armR: [.3, .3], eyes: 'happy' },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawMillie(x, rawP = {}) {
  const p = resolveMilliePose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const bob = p.bob || 0, sit = p.sit ? 1 : 0, lean = p.lean || 0;
    const armL = p.armL || [.2, .15], armR = p.armR || [.2, .15];
    const legL = p.legL || 0, legR = p.legR || 0;
    const headT = (p.head || 0) + lean * .12, turn = clamp(p.turn || 0, -1, 1);
    const slippers = p.slippers ?? 4;
    const bodyDrop = bob + sit * 44;
    a.lineCap = 'round'; a.lineJoin = 'round';

    a.save();
    a.translate(CX, syp(182) + bodyDrop); a.rotate(lean); a.translate(-CX, -syp(182));

    // ---- 4 legs (2 middle side legs + 2 bottom standing legs; up to 4 yellow slippers) ----
    const drawSideLeg = (sx, hasSlipper) => {
      a.save();
      a.translate(sxp(119 + sx * 38), syp(192));
      a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(sx * 54, 18, sx * 86, 60);
      a.lineWidth = 14; a.strokeStyle = INK; a.stroke();
      if (hasSlipper) {
        a.save(); a.translate(sx * 94, 66); a.rotate(sx * .18);
        drawSlipperInline(a, 1.25);
        a.restore();
      } else {
        a.beginPath(); a.arc(sx * 86, 60, 12, 0, TAU); a.fillStyle = INK; a.fill();
      }
      a.restore();
    };
    drawSideLeg(-1, slippers >= 3);
    drawSideLeg(1, slippers >= 4);

    // bottom pair of legs (slippers 1 & 2 when slippers >= 1 / 2)
    const drawBottomLeg = (sx, hip, hasSlipper) => {
      a.save();
      const lx = sxp(120 + sx * 24), ly = syp(204);
      a.translate(lx, ly); a.rotate(sit ? -sx * .45 : -sx * hip);
      const footY = sit ? 86 : (980 - ly - bodyDrop);
      // red upper leg + thin ankle matching millie.svg
      a.beginPath();
      a.moveTo(-sx * 24, -10); a.lineTo(sx * 24, -10); a.lineTo(sx * 26, footY - 20);
      a.lineTo(-sx * 26, footY - 20); a.closePath();
      sh(a, PAL.ladybird, 9);
      if (hasSlipper) {
        // yellow slipper on foot
        a.beginPath();
        a.moveTo(-sx * 28, footY - 28); a.quadraticCurveTo(0, footY - 38, sx * 32, footY - 24);
        a.quadraticCurveTo(sx * 48, footY - 4, sx * 32, footY + 6);
        a.lineTo(-sx * 36, footY + 4); a.quadraticCurveTo(-sx * 44, footY - 12, -sx * 28, footY - 28); a.closePath();
        sh(a, PAL.slipper, 8.5);
      } else {
        a.beginPath(); a.ellipse(sx * 6, footY - 10, 32, 16, 0, 0, TAU); sh(a, INK, 6);
      }
      a.restore();
    };
    drawBottomLeg(-1, legL, slippers >= 1);
    drawBottomLeg(1, legR, slippers >= 2);

    // ---- round ladybird shell body + vertical line + black spots ----
    const bodyP = () => { a.beginPath(); a.ellipse(sxp(119), syp(177), 43 * SVGS, 47 * SVGS, 0, 0, TAU); };
    crescent(a, bodyP, PAL.ladybirdS, -16, -10, PAL.ladybird); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.moveTo(sxp(120), syp(135)); a.quadraticCurveTo(sxp(117), syp(180), sxp(121), syp(219));
    a.lineWidth = 9.5; a.strokeStyle = INK; a.stroke();
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(sxp(120 + sx * 21), syp(173), 7 * SVGS, 9 * SVGS, 0, 0, TAU); a.fillStyle = PAL.spot; a.fill();
      a.beginPath(); a.ellipse(sxp(120 + sx * 16), syp(198), 5 * SVGS, 6 * SVGS, 0, 0, TAU); a.fill();
    }

    // ---- 2 poseable thin arms ----
    const drawArm = (sx, [sA, eA], holdKind) => {
      a.save();
      a.translate(sxp(119 + sx * 38), syp(156));
      a.rotate(-sx * sA);
      const seg1 = holdKind === 'tablecloth' ? 168 : 86;
      const seg2 = holdKind === 'tablecloth' ? 164 : 82;
      // upper thin segment
      a.beginPath(); a.moveTo(0, 0); a.lineTo(0, seg1);
      a.lineWidth = 14; a.strokeStyle = INK; a.stroke();
      a.translate(0, seg1); a.rotate(-sx * eA);
      // lower thin segment + tiny dark hand
      a.beginPath(); a.moveTo(0, 0); a.lineTo(0, seg2);
      a.lineWidth = 13; a.strokeStyle = INK; a.stroke();
      a.beginPath(); a.arc(0, seg2 + 2, 12, 0, TAU); a.fillStyle = INK; a.fill();
      if (holdKind === 'tablecloth') {
        a.translate(0, seg2 + 2);
        a.rotate(sx * (sA + eA)); // undo arm angle so cloth waves upright HIGH above Millie's head
        drawClothInline(a, 'wave', 1.65);
      }
      a.restore();
    };
    const UP = 1.35;
    if (armL[0] <= UP) drawArm(-1, armL, p.holdL);
    if (armR[0] > UP) { /* drawn over head below */ } else drawArm(1, armR, p.hold === 'tablecloth' ? 'tablecloth' : null);

    // ---- head + antennae ----
    a.save();
    a.translate(CX, syp(144)); a.rotate(headT); a.translate(-CX, -syp(144));

    // 2 antennae with balls
    for (const sx of [-1, 1]) {
      a.save(); if (sx > 0) { a.translate(CX * 2, 0); a.scale(-1, 1); }
      a.beginPath(); a.moveTo(sxp(104), syp(79)); a.quadraticCurveTo(sxp(99), syp(55), sxp(82), syp(52));
      a.lineWidth = 10; a.strokeStyle = INK; a.stroke();
      const bP = () => { a.beginPath(); a.arc(sxp(81), syp(52), 5.2 * SVGS, 0, TAU); };
      crescent(a, bP, PAL.antBallS, -5, -4, PAL.antBall); bP(); sh(a, null, 8.5);
      a.restore();
    }

    // round red head
    const headP = () => {
      a.beginPath();
      a.moveTo(sxp(68), syp(112));
      a.bezierCurveTo(sxp(67), syp(87), sxp(85), syp(65), sxp(113), syp(64));
      a.bezierCurveTo(sxp(144), syp(60), sxp(170), syp(76), sxp(175), syp(104));
      a.bezierCurveTo(sxp(183), syp(134), sxp(161), syp(153), sxp(134), syp(159));
      a.bezierCurveTo(sxp(107), syp(166), sxp(78), syp(155), sxp(70), syp(140));
      a.quadraticCurveTo(sxp(65), syp(127), sxp(68), syp(112)); a.closePath();
    };
    crescent(a, headP, PAL.ladybirdS, -16, -10, PAL.ladybird); headP(); sh(a, null, 9.5);

    const fx = CX + turn * 28;
    brows(a, fx, syp(99), 1, p.brow || 'rest', 68, 0, 20);
    eye(a, fx - 68, syp(113), 24, 34, { ...p, cx: fx }, 1);
    eye(a, fx + 68, syp(113), 24, 34, { ...p, cx: fx }, 1);
    mouth(a, fx + 4, syp(137), 44, p, 1);

    a.restore(); // end head

    if (armL[0] > UP) drawArm(-1, armL, p.holdL);
    if (armR[0] > UP) drawArm(1, armR, p.hold === 'tablecloth' ? 'tablecloth' : null);

    // two-handed folded tablecloth in front
    if (p.hold === 'foldedTablecloth') {
      a.save(); a.translate(CX, syp(178)); drawClothInline(a, 'folded', 1.45); a.restore();
    }
    a.restore(); // end lean
  });
}

// ============ 3 & 4. FROG BASE (Father Frog + Froglet One + Froglet Two) ============
function resolveFrogPose(p, isFather) {
  const q = { ...p };
  const presets = isFather ? {
    stand:       {},
    sit:         { sit: 1, armL: [.2, .3], armR: [.2, .3] },
    listenLeft:  { sit: 1, turn: -.75, head: -.12, look: [-.8, -.1], brow: 'up', armL: [1.3, 1.1] },
    listenRight: { sit: 1, turn: .75, head: .12, look: [.8, -.1], brow: 'up', armR: [1.3, 1.1] },
    hopCrouch:   { hop: 'crouch', eyes: 'wide', brow: 'up' },
    hopAir:      { hop: 'air', eyes: 'happy', mouth: 'grin', brow: 'up' },
    hopLand:     { hop: 'land', eyes: 'open', brow: 'up', mouth: 'open' },
    holdSpoon:   { sit: 1, hold: 'spoon', armL: [.55, .65], armR: [.55, .65], eyes: 'happy' },
    talk:        { sit: 1, talk: .8, mouth: 'open', armR: [1.1, .7], brow: 'up' },
  } : {
    stand:        {},
    cling:        { cling: 1, armL: [2.35, .45], armR: [2.35, .45], brow: 'up', look: [0, -.2] },
    call:         { cling: 1, armL: [2.25, .45], armR: [2.25, .45], call: true, mouth: 'o', brow: 'up', eyes: 'wide' },
    blink:        { cling: 1, armL: [2.35, .45], armR: [2.35, .45], blink: .95 },
    holdShoe:     { armL: [.55, -.45], armR: [.55, -.45], hold: 'shoe', mouth: 'grin' },
    holdSlippers: { armL: [.55, -.45], armR: [.55, -.45], hold: 'slippers', mouth: 'grin' },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

function drawFrogBase(a, spec, rawP) {
  const { bodyCol, bodyShade, hasVest, leafCrest, freckles, scaleBoost = 1.08 } = spec;
  const p = resolveFrogPose(rawP, !!hasVest);
  const hop = p.hop === 1 || p.hop === 'crouch' ? 'crouch'
    : p.hop === 2 || p.hop === 'air' ? 'air'
    : p.hop === 3 || p.hop === 'land' ? 'land' : 'none';

  let bob = p.bob || 0, sit = p.sit ? 1 : 0, cling = p.cling ? 1 : 0, lean = p.lean || 0;
  let sxScale = 1, syScale = 1, yLift = 0;
  let armL = p.armL || [.16, .12], armR = p.armR || [.16, .12];
  let legL = p.legL || 0, legR = p.legR || 0;
  if (hop === 'crouch') { sxScale = 1.12; syScale = .84; yLift = 48; armL = [-.55, .2]; armR = [-.55, .2]; }
  else if (hop === 'air') { sxScale = .92; syScale = 1.12; yLift = -115; armL = [2.3, .2]; armR = [2.3, .2]; legL = .45; legR = .45; }
  else if (hop === 'land') { sxScale = 1.08; syScale = .90; yLift = 26; lean = .16; armL = [.8, .35]; armR = [.8, .35]; }

  const headT = (p.head || 0) + lean * .14, turn = clamp(p.turn || 0, -1, 1);
  const bodyDrop = bob + sit * 46 + yLift;
  const S = SVGS * scaleBoost;
  const fx0 = x => CX + (x - 120) * S;
  const fy0 = y => GY + (y - 241) * S;

  a.lineCap = 'round'; a.lineJoin = 'round';
  a.save();
  a.translate(CX, GY); a.scale(sxScale, syScale); a.translate(-CX, -GY);

  // ---- frog legs ----
  const drawFrogLeg = (sx, hip) => {
    a.save();
    const lx = fx0(120 + sx * 24), ly = fy0(198) + bodyDrop * .45;
    a.translate(lx, ly);
    if (sit > .5 || hop === 'crouch') {
      a.rotate(-sx * .55);
      a.beginPath(); a.ellipse(sx * 26, 26, 36, 24, sx * .2, 0, TAU); sh(a, bodyCol, 9.5);
      a.beginPath(); a.ellipse(sx * 36, 48, 48, 22, 0, 0, TAU); sh(a, bodyCol, 9.5);
      a.restore(); return;
    }
    if (cling > .5) {
      a.rotate(-sx * .35);
      rr(a, -22, 0, 44, 72, 20); sh(a, bodyCol, 9.5);
      a.beginPath(); a.ellipse(sx * 16, 72, 34, 18, sx * .2, 0, TAU); sh(a, bodyCol, 9.5);
      a.restore(); return;
    }
    a.rotate(-sx * hip);
    const footY = hop === 'air' ? 145 : (GY - ly);
    a.beginPath();
    a.moveTo(-sx * 24, -10);
    a.quadraticCurveTo(sx * 20, -6, sx * 28, footY - 18);
    a.quadraticCurveTo(sx * 32, footY + 6, -sx * 28, footY + 6);
    a.quadraticCurveTo(-sx * 54, footY + 2, -sx * 44, footY - 18);
    a.lineTo(-sx * 28, -10); a.closePath();
    sh(a, bodyCol, 9.5);
    a.restore();
  };
  drawFrogLeg(-1, legL);
  drawFrogLeg(1, legR);

  // ---- body + cream belly + optional teal vest ----
  a.save();
  a.translate(CX, fy0(184) + bodyDrop); a.rotate(lean); a.translate(-CX, -fy0(184));

  const bodyP = () => {
    a.beginPath();
    a.moveTo(fx0(84), fy0(143));
    a.bezierCurveTo(fx0(63), fy0(157), fx0(59), fy0(195), fx0(76), fy0(210));
    a.bezierCurveTo(fx0(89), fy0(227), fx0(150), fy0(230), fx0(166), fy0(210));
    a.bezierCurveTo(fx0(181), fy0(193), fx0(170), fy0(155), fx0(149), fy0(143));
    a.closePath();
  };
  crescent(a, bodyP, bodyShade, -16, -10, bodyCol); bodyP(); sh(a, null, 9.5);
  a.beginPath(); a.ellipse(fx0(122), fy0(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.belly; a.fill();

  if (hasVest) {
    const vestP = () => {
      a.beginPath();
      a.moveTo(fx0(98), fy0(154)); a.quadraticCurveTo(fx0(120), fy0(162), fx0(142), fy0(154));
      a.lineTo(fx0(151), fy0(206)); a.quadraticCurveTo(fx0(123), fy0(216), fx0(89), fy0(205));
      a.closePath();
    };
    crescent(a, vestP, PAL.vestS, -14, -8, PAL.vest); vestP(); sh(a, null, 9);
    a.beginPath(); a.moveTo(fx0(103), fy0(182)); a.quadraticCurveTo(fx0(121), fy0(188), fx0(138), fy0(182));
    a.lineTo(fx0(136), fy0(196)); a.quadraticCurveTo(fx0(122), fy0(203), fx0(106), fy0(195));
    a.lineWidth = 6; a.strokeStyle = PAL.vestS; a.stroke();
  }

  // ---- arms (smooth V2 curved frog arm when straight) ----
  const drawArm = (sx, [sA, eA]) => {
    a.save();
    a.translate(fx0(120 + sx * 36), fy0(156));
    a.rotate(-sx * sA);
    if (Math.abs(eA) < .26) {
      const ap = () => {
        a.beginPath();
        a.moveTo(-sx * 20 * scaleBoost, -10);
        a.quadraticCurveTo(sx * 34 * scaleBoost, 4, sx * 36 * scaleBoost, 72);
        a.quadraticCurveTo(sx * 32 * scaleBoost, 134, -sx * 4 * scaleBoost, 136);
        a.quadraticCurveTo(-sx * 34 * scaleBoost, 126, -sx * 24 * scaleBoost, 68);
        a.closePath();
      };
      crescent(a, ap, bodyShade, -12, -8, bodyCol); ap(); sh(a, null, 9);
    } else {
      rr(a, -22 * scaleBoost, -12, 44 * scaleBoost, 78, 22); sh(a, bodyCol, 9);
      a.translate(0, 62); a.rotate(-sx * eA);
      rr(a, -20 * scaleBoost, -10, 40 * scaleBoost, 64, 20); sh(a, bodyCol, 9);
    }
    a.restore();
  };
  const UP = 1.35;
  if (armL[0] <= UP) drawArm(-1, armL);
  if (armR[0] <= UP) drawArm(1, armR);

  // ---- head + eye bumps ----
  a.save();
  a.translate(CX, fy0(142)); a.rotate(headT); a.translate(-CX, -fy0(142));

  // optional tiny leaf on Froglet One's head (sprouting above eye bumps so clearly visible!)
  if (leafCrest) {
    a.save(); a.translate(CX, fy0(76));
    a.beginPath(); a.moveTo(0, 26); a.quadraticCurveTo(2, -14, 26, -48);
    a.lineWidth = 11; a.strokeStyle = INK; a.stroke(); a.lineWidth = 5.5; a.strokeStyle = PAL.grassS; a.stroke();
    a.beginPath(); a.moveTo(14, -34); a.quadraticCurveTo(84, -84, 92, -26);
    a.quadraticCurveTo(52, -4, 14, -34); a.closePath();
    sh(a, PAL.grass, 8);
    a.restore();
  }

  // eye bumps on top
  const bumpTurn = turn * 16;
  for (const sx of [-1, 1]) {
    const bp = () => { a.beginPath(); a.ellipse(fx0(120 + sx * 25) + bumpTurn, fy0(91), 22 * S, 23 * S, 0, 0, TAU); };
    crescent(a, bp, bodyShade, -14, -8, bodyCol); bp(); sh(a, null, 9.5);
  }

  // wide frog face
  const faceP = () => {
    a.beginPath();
    a.moveTo(fx0(71), fy0(109));
    a.quadraticCurveTo(fx0(75), fy0(91), fx0(100), fy0(94));
    a.quadraticCurveTo(fx0(118), fy0(91), fx0(135), fy0(91));
    a.quadraticCurveTo(fx0(161), fy0(89), fx0(172), fy0(108));
    a.quadraticCurveTo(fx0(187), fy0(134), fx0(161), fy0(150));
    a.quadraticCurveTo(fx0(120), fy0(172), fx0(79), fy0(148));
    a.quadraticCurveTo(fx0(61), fy0(132), fx0(71), fy0(109)); a.closePath();
  };
  crescent(a, faceP, bodyShade, -16, -10, bodyCol); faceP(); sh(a, null, 9.5);

  const fx = CX + turn * 28;
  brows(a, fx, fy0(79), scaleBoost, p.brow || 'rest', 82, 0, 18);
  const eyeOpts = { ...p, cx: fx, yellowEyes: !hasVest && p.yellowEyes !== false };
  eye(a, fx - 24 * S, fy0(93), 24, 33, eyeOpts, scaleBoost);
  eye(a, fx + 24 * S, fy0(93), 24, 33, eyeOpts, scaleBoost);

  if (freckles) {
    a.fillStyle = PAL.freckle;
    for (const sx of [-1, 1]) {
      for (const [dx, dy] of [[31, 122], [40, 128], [29, 134]]) {
        a.beginPath(); a.arc(fx + sx * dx * S, fy0(dy), 6, 0, TAU); a.fill();
      }
    }
  }
  if (p.cheeks) {
    a.fillStyle = PAL.blush;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(fx + sx * 102, fy0(125), 24, 14, 0, 0, TAU); a.fill(); }
  }

  const mType = p.call ? 'o' : (p.mouth || 'smile');
  mouth(a, fx + 4, fy0(135), 44, { ...p, mouth: mType }, scaleBoost);

  a.restore(); // end head

  if (armL[0] > UP) drawArm(-1, armL);
  if (armR[0] > UP) drawArm(1, armR);

  // held objects (spoon across Father Frog's knees; shoe or slippers for Froglets)
  if (p.hold === 'spoon') {
    a.save(); a.translate(CX, fy0(196)); drawSpoonInline(a, 1.5, .03); a.restore();
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(CX + sx * 68, fy0(194), 18, 0, TAU); sh(a, bodyCol, 7); }
  } else if (p.hold === 'shoe') {
    a.save(); a.translate(CX, fy0(184)); drawShoeInline(a, 1.9); a.restore();
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(CX + sx * 52, fy0(186), 16, 0, TAU); sh(a, bodyCol, 7); }
  } else if (p.hold === 'slippers') {
    a.save(); a.translate(CX - 36, fy0(182)); a.rotate(-.15); drawSlipperInline(a, 1.45); a.restore();
    a.save(); a.translate(CX + 38, fy0(184)); a.rotate(.15); drawSlipperInline(a, 1.45); a.restore();
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(CX + sx * 68, fy0(186), 16, 0, TAU); sh(a, bodyCol, 7); }
  }

  a.restore(); // end lean
  a.restore(); // end hop scale
}

export function drawFatherFrog(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawFrogBase(a, { bodyCol: PAL.fatherGreen, bodyShade: PAL.fatherGreenS, hasVest: true, scaleBoost: 1.08 }, p);
  });
}

export function drawFrogletOne(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawFrogBase(a, { bodyCol: PAL.frogletOne, bodyShade: PAL.frogletOneS, leafCrest: true, scaleBoost: 1.08 }, p);
  });
}

export function drawFrogletTwo(x, p = {}) {
  finish(x, CHAR.W, CHAR.H, a => {
    drawFrogBase(a, { bodyCol: PAL.frogletTwo, bodyShade: PAL.frogletTwoS, freckles: true, scaleBoost: 1.08 }, p);
  });
}

// ============ Hero Prop: THE WALNUT BOAT (two layers + combined) ============
// Params: { tilt (rad, lean L/R), sail: 'full'|'slack' (or 0..1), part: 'all'|'back'|'front' }
function drawWalnutBoatPart(x, W, H, o = {}) {
  const tilt = o.tilt || 0;
  const sailFull = o.sail === 'slack' ? 0 : (o.sail === 'full' || o.sail === undefined ? 1 : clamp(o.sail, 0, 1));
  const part = o.part || 'all';
  const cx = W * .5, hullY = H * .84, rx = W * .42, ry = H * .14;

  x.save();
  x.translate(cx, hullY);
  x.rotate(tilt);

  if (part === 'all' || part === 'back') {
    // 1. Back rim + hollow interior bowl of half walnut shell
    const backBowl = () => {
      x.beginPath();
      x.ellipse(0, -ry * .15, rx, ry * 1.05, 0, Math.PI, TAU);
      x.quadraticCurveTo(rx * .65, ry * .3, 0, ry * .32);
      x.quadraticCurveTo(-rx * .65, ry * .3, -rx, -ry * .15);
      x.closePath();
    };
    backBowl(); sh(x, PAL.walnutDark, LW);
    // creamy inner walnut rim lip
    x.beginPath();
    x.ellipse(0, -ry * .12, rx * .92, ry * .76, 0, Math.PI, TAU);
    x.lineWidth = LW * 1.4; x.strokeStyle = PAL.walnutIn; x.stroke();

    // 2. Crooked twig mast rising on the left-center of hull (clear of rider in middle-right)
    const mx = -rx * .36, topY = -H * .76, botY = -ry * .1;
    x.beginPath();
    x.moveTo(mx, botY);
    x.bezierCurveTo(mx - 10, (botY + topY) * .6, mx + 12, (botY + topY) * .35, mx + 2, topY);
    x.lineWidth = LW * 2.2; x.strokeStyle = INK; x.stroke();
    x.lineWidth = LW * 1.25; x.strokeStyle = PAL.twig; x.stroke();
    // tiny side twig nub near top
    x.beginPath(); x.moveTo(mx + 4, topY + H * .12); x.lineTo(mx - rx * .12, topY + H * .06);
    x.lineWidth = LW * 1.3; x.strokeStyle = INK; x.stroke();
    x.lineWidth = LW * .7; x.strokeStyle = PAL.twig; x.stroke();

    // 3. RED triangular sail (full wind vs slack droop)
    const tipX = mx + 2, tipY = topY + H * .03;
    const footY = -ry * 1.15;
    const outX = sailFull > .35 ? mx + rx * (0.28 + 0.66 * sailFull) : mx + rx * .26;
    const puff = sailFull > .35 ? rx * .18 * sailFull : -rx * .08;
    const sailP = () => {
      x.beginPath();
      x.moveTo(tipX, tipY);
      x.quadraticCurveTo((tipX + outX) * .5 + puff, (tipY + footY) * .48, outX, footY + (1 - sailFull) * H * .06);
      x.quadraticCurveTo((tipX + outX) * .5, footY + (1 - sailFull) * H * .11, tipX - 4, footY);
      x.closePath();
    };
    crescent(x, sailP, PAL.sailS, -18, -12, PAL.sail); sailP(); sh(x, null, LW);
    // cream luff ties binding sail to twig mast
    x.strokeStyle = PAL.apron; x.lineWidth = 6;
    for (const v of [.22, .48, .74]) {
      const ly = tipY + (footY - tipY) * v;
      x.beginPath(); x.moveTo(tipX - 10, ly); x.lineTo(tipX + 10, ly); x.stroke();
    }
  }

  if (part === 'all' || part === 'front') {
    // 4. Front cut-away wrinkled brown half walnut shell (covers lower half of riders!)
    const frontHull = () => {
      x.beginPath();
      x.moveTo(-rx, -ry * .15);
      x.quadraticCurveTo(0, ry * .38, rx, -ry * .15);
      x.bezierCurveTo(rx * .96, ry * .92, rx * .46, ry * 1.24, 0, ry * 1.24);
      x.bezierCurveTo(-rx * .46, ry * 1.24, -rx * .96, ry * .92, -rx, -ry * .15);
      x.closePath();
    };
    crescent(x, frontHull, PAL.walnutS, -24, -18, PAL.walnut); frontHull(); sh(x, null, LW);
    // creamy cut-away rim edge along top dip
    x.beginPath(); x.moveTo(-rx * .96, -ry * .12); x.quadraticCurveTo(0, ry * .36, rx * .96, -ry * .12);
    x.lineWidth = LW * 1.1; x.strokeStyle = PAL.walnutIn; x.stroke();
    // walnut shell wrinkles/ridges
    x.strokeStyle = PAL.walnutS; x.lineWidth = 5.5;
    for (const [x1, y1, cx1, cy1, x2, y2] of [
      [-rx * .72, ry * .16, -rx * .48, ry * .56, -rx * .56, ry * .86],
      [-rx * .34, ry * .26, -rx * .16, ry * .68, -rx * .26, ry * 1.05],
      [0, ry * .32, rx * .04, ry * .76, 0, ry * 1.12],
      [rx * .36, ry * .26, rx * .2, ry * .68, rx * .3, ry * 1.02],
      [rx * .7, ry * .14, rx * .5, ry * .56, rx * .58, ry * .84],
    ]) {
      x.beginPath(); x.moveTo(x1, y1); x.quadraticCurveTo(cx1, cy1, x2, y2); x.stroke();
    }
  }
  x.restore();
}

export function walnutBoatBack(wm = .116, o = {}) {
  return cut(wm, wm * 1.08, (x, W, H) => drawWalnutBoatPart(x, W, H, { ...o, part: 'back' }), { border: 10, pad: 36, ay: .92 });
}
export function walnutBoatFront(wm = .116, o = {}) {
  return cut(wm, wm * 1.08, (x, W, H) => drawWalnutBoatPart(x, W, H, { ...o, part: 'front' }), { border: 10, pad: 36, ay: .92 });
}
export function walnutBoat(wm = .116, o = {}) {
  return cut(wm, wm * 1.08, (x, W, H) => drawWalnutBoatPart(x, W, H, { ...o, part: 'all' }), { border: 10, pad: 36, ay: .92 });
}

// ============ Story Props (separate functions) ============
export function silverSpoon(wm = .054, o = {}) {
  return cut(wm, wm * .42, (x, W, H) => {
    x.save(); x.translate(W * .48, H * .5);
    drawSpoonInline(x, W / 320, o.angle || 0);
    x.restore();
  }, { border: 8 });
}

export function tablecloth(wm = .034, state = 'wave') {
  return cut(wm, wm * (state === 'folded' ? .76 : 1.05), (x, W, H) => {
    x.save(); x.translate(W * .5, H * .56);
    if (state === 'flat') {
      x.beginPath(); x.moveTo(-W * .44, -H * .14); x.lineTo(W * .08, -H * .42);
      x.lineTo(W * .44, H * .14); x.lineTo(-W * .08, H * .42); x.closePath();
      sh(x, PAL.cloth, LW);
      x.strokeStyle = PAL.clothTrim; x.lineWidth = 4;
      x.beginPath(); x.moveTo(-W * .34, -H * .12); x.lineTo(W * .06, -H * .32);
      x.lineTo(W * .34, H * .12); x.lineTo(-W * .06, H * .32); x.closePath(); x.stroke();
    } else {
      drawClothInline(x, state, W / 112);
    }
    x.restore();
  }, { border: 8 });
}

export function nellShoe(wm = .024, o = {}) {
  return cut(wm, wm * .72, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .54);
    drawShoeInline(x, W / 84, !!o.flip);
    x.restore();
  }, { border: 7 });
}

export function yellowSlippers(wm = .032) {
  return cut(wm, wm * .62, (x, W, H) => {
    x.save(); x.translate(W * .32, H * .52); x.rotate(-.14); drawSlipperInline(x, W / 136); x.restore();
    x.save(); x.translate(W * .68, H * .56); x.rotate(.14); drawSlipperInline(x, W / 136); x.restore();
  }, { border: 7 });
}

export function greenStone(wm = .024) {
  return cut(wm, wm * .72, (x, W, H) => {
    const p = () => { x.beginPath(); x.ellipse(W * .5, H * .54, W * .44, H * .38, -.08, 0, TAU); };
    crescent(x, p, PAL.stoneS, -12, -10, PAL.stone); p(); sh(x, null, LW);
    x.beginPath(); x.ellipse(W * .36, H * .38, W * .16, H * .08, -.28, 0, TAU);
    x.fillStyle = 'rgba(220,255,225,.65)'; x.fill();
  }, { border: 7 });
}

export function dandelion(hm = .120) {
  return cut(hm * .54, hm, (x, W, H) => {
    // base jagged leaves
    for (const sx of [-1, 1]) {
      x.beginPath(); x.moveTo(W * .5, H * .96);
      x.quadraticCurveTo(W * (.5 + sx * .34), H * .88, W * (.5 + sx * .44), H * .72);
      x.quadraticCurveTo(W * (.5 + sx * .22), H * .82, W * .5, H * .92); x.closePath();
      sh(x, PAL.grass, LW2);
    }
    // tall sturdy stem
    x.beginPath(); x.moveTo(W * .5, H); x.quadraticCurveTo(W * .46, H * .55, W * .5, H * .22);
    x.lineWidth = 18; x.strokeStyle = INK; x.stroke();
    x.lineWidth = 10; x.strokeStyle = PAL.grass; x.stroke();
    // bright fluffy golden dandelion pom-pom (many thin petals radiating in rings)
    const cx = W * .5, cy = H * .18, R = W * .35;
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * TAU;
      x.beginPath(); x.ellipse(cx + Math.cos(a) * R * .56, cy + Math.sin(a) * R * .56, R * .44, R * .09, a, 0, TAU);
      sh(x, PAL.dandelion, 2.8);
    }
    for (let i = 0; i < 16; i++) {
      const a = (i + .5) / 16 * TAU;
      x.beginPath(); x.ellipse(cx + Math.cos(a) * R * .34, cy + Math.sin(a) * R * .34, R * .30, R * .08, a, 0, TAU);
      sh(x, '#ffe659', 2.4, PAL.dandelionS);
    }
    for (let i = 0; i < 10; i++) {
      const a = i / 10 * TAU;
      x.beginPath(); x.ellipse(cx + Math.cos(a) * R * .14, cy + Math.sin(a) * R * .14, R * .16, R * .06, a, 0, TAU);
      x.fillStyle = PAL.dandelionS; x.fill();
    }
  }, { border: 9 });
}

export function tallGrass(wm = .170, hm = .115, seed = 1) {
  return cut(wm, hm, (x, W, H) => {
    const R = mulberry(seed), blades = 13;
    for (let i = 0; i < blades; i++) {
      const bx = W * (.07 + i / (blades - 1) * .86 + (R() - .5) * .03);
      const topH = H * (.05 + R() * .26);
      const lean = (R() - .5) * W * .12;
      const bw = W * (.028 + R() * .014);
      const col = i % 2 ? PAL.grass : PAL.grassWet;
      const bp = () => {
        x.beginPath(); x.moveTo(bx - bw, H);
        x.quadraticCurveTo(bx - bw * .4 + lean * .5, (H + topH) * .5, bx + lean, topH);
        x.quadraticCurveTo(bx + bw * .6 + lean * .5, (H + topH) * .5, bx + bw, H); x.closePath();
      };
      crescent(x, bp, PAL.grassS, -10, 0, col); bp(); sh(x, null, LW2 + 1);
      // glossy wet dew streak + water bead
      x.beginPath(); x.moveTo(bx + lean * .3, topH + H * .14); x.quadraticCurveTo(bx + lean * .15, H * .55, bx, H * .74);
      x.lineWidth = 4; x.strokeStyle = 'rgba(220,252,255,.78)'; x.stroke();
      if (i % 3 === 0) {
        x.beginPath(); x.arc(bx + lean * .65, topH + H * .22, 6, 0, TAU);
        sh(x, PAL.waterL, 3);
      }
    }
  }, { border: 9 });
}

export function waterRoot(wm = .074) {
  return cut(wm, wm * .62, (x, W, H) => {
    // rippling water base
    x.beginPath(); x.ellipse(W * .5, H * .82, W * .44, H * .14, 0, 0, TAU);
    x.fillStyle = PAL.waterL; x.fill(); x.lineWidth = 5; x.strokeStyle = '#ffffff'; x.stroke();
    // arching brown gnarled root
    const rp = () => {
      x.beginPath();
      x.moveTo(W * .12, H * .82);
      x.bezierCurveTo(W * .16, H * .18, W * .54, H * .08, W * .82, H * .56);
      x.lineTo(W * .90, H * .82);
      x.lineTo(W * .66, H * .82);
      x.bezierCurveTo(W * .62, H * .36, W * .36, H * .34, W * .34, H * .82);
      x.closePath();
    };
    crescent(x, rp, PAL.twigS, -14, -10, PAL.twig); rp(); sh(x, null, LW);
  }, { border: 8 });
}

export function flowerpotWaterfall(hm = .082, t = 0) {
  return cut(hm * .92, hm, (x, W, H) => {
    const step = Math.floor(t * 6) % 4;
    // curved falling waterfall stream spilling from upper-left doorstep into flowerpot
    const streamP = () => {
      x.beginPath();
      x.moveTo(W * .08, H * .04); x.quadraticCurveTo(W * .48, H * .06, W * .60, H * .44);
      x.lineTo(W * .34, H * .44);
      x.quadraticCurveTo(W * .26, H * .16, W * .04, H * .16); x.closePath();
    };
    streamP(); sh(x, PAL.water, LW2);
    // stepped white water streaks
    x.strokeStyle = '#ffffff'; x.lineWidth = 5;
    for (let i = 0; i < 3; i++) {
      const u = .22 + i * .12, y0 = ((step * .08 + i * .12) % .26) * H;
      x.beginPath(); x.moveTo(W * u, H * .12 + y0 * .6); x.quadraticCurveTo(W * (u + .12), H * .28 + y0 * .5, W * (u + .16), H * .43); x.stroke();
    }
    // splash crown & droplets at pot rim
    for (let i = 0; i < 4; i++) {
      const ang = -Math.PI * (.85 - i * .22) + (step % 2) * .12;
      const sx = W * .48 + Math.cos(ang) * W * .24, sy = H * .44 + Math.sin(ang) * H * .1;
      x.beginPath(); x.arc(sx, sy, W * .045, 0, TAU); sh(x, PAL.waterL, 4);
    }
    // terracotta flowerpot body + rim
    const potP = () => {
      x.beginPath(); x.moveTo(W * .18, H * .50); x.lineTo(W * .82, H * .50);
      x.lineTo(W * .72, H * .98); x.lineTo(W * .28, H * .98); x.closePath();
    };
    crescent(x, potP, PAL.potS, -18, -8, PAL.pot); potP(); sh(x, null, LW);
    // swirling water pool inside rim
    x.beginPath(); x.ellipse(W * .5, H * .48, W * .34, H * .09, 0, 0, TAU); sh(x, PAL.water, LW2);
    rr(x, W * .12, H * .44, W * .76, H * .13, 8); sh(x, PAL.pot, LW);
    x.beginPath(); x.ellipse(W * .5, H * .46, W * .26, H * .05, 0, 0, TAU); x.fillStyle = '#ffffff'; x.globalAlpha = .55; x.fill(); x.globalAlpha = 1;
  }, { border: 9 });
}

export function waterSurface(wm = .38, hm = .09, t = 0) {
  return cut(wm, hm, (x, W, H) => {
    const step = Math.floor(t * 5) % 4;
    const p = () => {
      x.beginPath(); x.moveTo(0, H * .32);
      for (let i = 0; i < 8; i++) {
        const x0 = W * i / 8, x1 = W * (i + 1) / 8;
        x.quadraticCurveTo((x0 + x1) * .5, H * (i % 2 ? .42 : .18), x1, H * .32);
      }
      x.lineTo(W, H); x.lineTo(0, H); x.closePath();
    };
    crescent(x, p, PAL.waterS, 0, -18, PAL.water); p(); sh(x, null, LW2);
    // soft white-aqua wave lines + ripples
    x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 5;
    for (let i = 0; i < 6; i++) {
      const wx = W * (.1 + i * .15 + (step % 2) * .015), wy = H * (.52 + (i % 2) * .22);
      x.beginPath(); x.moveTo(wx - W * .04, wy); x.quadraticCurveTo(wx, wy - H * .1, wx + W * .04, wy); x.stroke();
    }
  }, { border: 8 });
}

export function waveCrest(wm = .18, height = 1) {
  const hm = wm * .56 * clamp(height, .25, 1.5);
  return cut(wm, hm, (x, W, H) => {
    const p = () => {
      x.beginPath(); x.moveTo(0, H);
      x.bezierCurveTo(W * .18, H * .18, W * .48, H * .04, W * .68, H * .22);
      x.bezierCurveTo(W * .84, H * .36, W * .72, H * .62, W * .56, H * .56);
      x.quadraticCurveTo(W * .82, H * .72, W, H); x.closePath();
    };
    crescent(x, p, PAL.waterS, -18, -14, PAL.water); p(); sh(x, null, LW);
    // white foam curl along crest
    x.beginPath(); x.moveTo(W * .26, H * .34);
    x.bezierCurveTo(W * .46, H * .04, W * .76, H * .12, W * .80, H * .40);
    x.lineWidth = 14; x.strokeStyle = '#ffffff'; x.stroke();
    for (const [dx, dy, r] of [[.82, .24, .04], [.90, .36, .03], [.68, .12, .035]]) {
      x.beginPath(); x.arc(W * dx, H * dy, W * r, 0, TAU); sh(x, '#ffffff', 4);
    }
  }, { border: 9 });
}

export function rippleRings(wm = .085, t = 0) {
  return cut(wm, wm * .42, (x, W, H) => {
    const ph = (Math.floor(t * 5) % 4) / 4;
    for (let i = 0; i < 3; i++) {
      const k = ((ph + i / 3) % 1), r = .24 + k * .72;
      x.save(); x.globalAlpha = .95 - k * .65;
      x.beginPath(); x.ellipse(W * .5, H * .5, W * .46 * r, H * .42 * r, 0, 0, TAU);
      x.lineWidth = 7; x.strokeStyle = i % 2 ? '#ffffff' : PAL.waterL; x.stroke();
      x.restore();
    }
  }, { border: 4 });
}

export function daisies(wm = .034) {
  return cut(wm, wm * .68, (x, W, H) => {
    const heads = [[.22, .42, .16], [.5, .28, .2], [.78, .44, .16], [.36, .62, .14], [.66, .64, .14]];
    for (const [u, v] of heads) {
      x.beginPath(); x.moveTo(W * u, H * v); x.quadraticCurveTo(W * .5, H * .85, W * .5, H);
      x.lineWidth = 10; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = PAL.grassS; x.stroke();
    }
    for (const [u, v, ang] of [[.3, .85, -.5], [.7, .85, .5]]) {
      x.beginPath(); x.ellipse(W * u, H * v, W * .12, H * .09, ang, 0, TAU); sh(x, PAL.grass, 4);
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

// ============ Set A: Cut-away Dollhouse + Garden Gate + Flooded Pond ============
export const DOLLHOUSE_W = .152, DOLLHOUSE_H = .136;
export function dollhouse(wm = DOLLHOUSE_W, hm = DOLLHOUSE_H) {
  return cut(wm, hm, (x, W, H) => {
    const U = u => W * u, roofY = H * .28, floor2 = H * .62, floor1 = H * .94;
    // Left cut-away interior (two floors: upstairs bedroom + downstairs stairs & pantry)
    x.fillStyle = PAL.dollRoomTop; x.fillRect(U(.06), roofY, U(.48), floor2 - roofY);
    x.fillStyle = PAL.dollRoomBot; x.fillRect(U(.06), floor2, U(.48), floor1 - floor2);
    // Floor joist + outer dollhouse frame
    rr(x, U(.05), floor2 - H * .018, U(.50), H * .036, 4); sh(x, PAL.wood, LW2);
    x.lineWidth = LW; x.strokeStyle = INK; x.strokeRect(U(.06), roofY, U(.48), floor1 - roofY);

    // 2nd floor: Nell's round window + cosy doll bed
    const wx = U(.28), wy = H * .44, wr = H * .085;
    x.beginPath(); x.arc(wx, wy, wr + 7, 0, TAU); sh(x, PAL.wood, LW2);
    x.beginPath(); x.arc(wx, wy, wr, 0, TAU); sh(x, '#aee6ff', LW2);
    x.beginPath(); x.moveTo(wx - wr, wy); x.lineTo(wx + wr, wy); x.moveTo(wx, wy - wr); x.lineTo(wx, wy + wr);
    x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
    // small pink doll bed on left
    rr(x, U(.09), floor2 - H * .08, U(.13), H * .065, 6); sh(x, '#ff8e9e', LW2);

    // 1st floor: little stairs + pantry shelves with jars!
    for (let s = 0; s < 5; s++) {
      rr(x, U(.09 + s * .038), floor1 - H * (.055 + s * .055), U(.055), H * .05, 3);
      sh(x, PAL.woodL, 4);
    }
    // pantry shelf + jars on right of downstairs room
    for (const py of [H * .72, H * .82]) {
      rr(x, U(.32), py, U(.19), H * .022, 3); sh(x, PAL.wood, 4);
    }
    for (const [ju, col] of [[.35, '#ff7b72'], [.41, '#ffd640'], [.47, '#64cc64']]) {
      rr(x, U(ju), H * .665, U(.035), H * .052, 4); sh(x, col, 3.5);
    }

    // Right half: dollhouse cream exterior wall + front door + front DOORSTEP
    x.fillStyle = PAL.dollWall; x.fillRect(U(.54), roofY, U(.34), floor1 - roofY);
    x.lineWidth = LW; x.strokeStyle = INK; x.strokeRect(U(.54), roofY, U(.34), floor1 - roofY);
    // arched wooden front door
    const dx = U(.64), dw = U(.15), dh = H * .24, dy = floor1 - dh;
    x.beginPath(); x.moveTo(dx, floor1); x.lineTo(dx, dy + dw / 2);
    x.arc(dx + dw / 2, dy + dw / 2, dw / 2, Math.PI, 0); x.lineTo(dx + dw, floor1); x.closePath();
    sh(x, '#e07b42', LW2 + 1);
    x.beginPath(); x.arc(dx + dw * .76, dy + dh * .56, W * .014, 0, TAU); sh(x, PAL.gold, 3.5);

    // front DOORSTEP projecting to right (rainwater spills over this into flowerpot!)
    rr(x, U(.54), floor1, U(.40), H * .055, 6); sh(x, PAL.wallStone, LW2 + 1);
    // rainwater trickle flowing out under front door & spilling off doorstep right edge!
    x.beginPath();
    x.moveTo(U(.68), floor1 - H * .01); x.quadraticCurveTo(U(.84), floor1 - H * .005, U(.95), floor1 + H * .025);
    x.lineTo(U(.95), floor1 + H * .055); x.quadraticCurveTo(U(.80), floor1 + H * .025, U(.66), floor1 + H * .02);
    x.closePath(); x.fillStyle = PAL.water; x.fill();

    // CROOKED ROOF sitting visibly tilted on top with overhanging left eave and open gap on right!
    x.save();
    x.translate(U(.44), roofY - H * .032);
    x.rotate(-.165); // ~9.5 deg crooked so rain gets in!
    const roofP = () => {
      x.beginPath(); x.moveTo(-U(.48), H * .02); x.lineTo(0, -H * .24); x.lineTo(U(.48), H * .02); x.closePath();
    };
    crescent(x, roofP, PAL.roofS, -20, -14, PAL.roof); roofP(); sh(x, null, LW);
    // scalloped shingles
    x.strokeStyle = PAL.roofS; x.lineWidth = 4;
    for (let k = -3; k <= 3; k++) { x.beginPath(); x.arc(k * U(.10), -H * .06, U(.05), 0, Math.PI); x.stroke(); }
    x.restore();
  }, { pad: 24, border: 11 });
}

export function gardenGate(hm = .115) {
  return cut(hm * .92, hm, (x, W, H) => {
    // hedge posts & wooden garden gate at right edge
    for (const cx of [W * .16, W * .84]) {
      const b = () => blob(x, cx, H * .44, W * .15, H * .34, .06, Math.round(cx), 20);
      crescent(x, b, PAL.grassS, -10, -8, PAL.grass); b(); sh(x, null, LW);
      rr(x, cx - W * .06, H * .22, W * .12, H * .78, 6); sh(x, PAL.woodS, LW2);
    }
    // gate rails & pickets
    for (const ry of [H * .44, H * .76]) { rr(x, W * .18, ry, W * .64, H * .07, 4); sh(x, PAL.wood, LW2); }
    for (let i = 0; i < 5; i++) {
      const px = W * (.24 + i * .12);
      x.beginPath(); x.moveTo(px, H * .94); x.lineTo(px, H * .34); x.lineTo(px + W * .04, H * .26);
      x.lineTo(px + W * .08, H * .34); x.lineTo(px + W * .08, H * .94); x.closePath();
      sh(x, '#fff7e2', LW2);
    }
  }, { border: 9 });
}

// ============ Set B: Stone Garden Wall ============
export const WALL_W = .35, WALL_H = .086;
export function gardenWall(wm = WALL_W, hm = WALL_H) {
  return cut(wm, hm, (x, W, H) => {
    // warm stone wall body
    rr(x, W * .02, H * .14, W * .96, H * .86, 8); sh(x, PAL.wallMortar, LW);
    // individual rounded stone blocks
    const rows = 3, cols = 9, R = mulberry(17);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const bw = W * .90 / cols, bh = H * .72 / rows;
        const bx = W * .05 + c * bw + (r % 2 ? bw * .25 : 0);
        if (bx + bw * .8 > W * .95) continue;
        const by = H * .24 + r * bh;
        rr(x, bx + 4, by + 4, bw - 8, bh - 8, 8);
        sh(x, R() < .5 ? PAL.wallStone : '#cfc0a4', 4);
      }
    }
    // flat stone coping slabs along the top (Father Frog sits here!)
    for (let i = 0; i < 7; i++) {
      rr(x, W * (.02 + i * .138), H * .04, W * .132, H * .18, 6);
      sh(x, PAL.wallStone, LW2);
    }
    // little climbing ivy leaves near bottom edge of wall
    for (const [mx, my] of [[.12, .88], [.86, .86]]) {
      for (const sx of [-1, 0, 1]) {
        x.beginPath(); x.ellipse(W * mx + sx * W * .018, H * my - Math.abs(sx) * H * .03, W * .016, H * .045, sx * .4, 0, TAU);
        sh(x, PAL.grass, 3.5);
      }
    }
  }, { pad: 18, border: 10 });
}

// ============ Ground & Sky Painters (Own bright after-rain world) ============
export function walnutSky(x, W, H, isSetB = false) {
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#44b6ff'); g.addColorStop(.55, '#9ee4ff'); g.addColorStop(1, '#e8fbef');
  x.fillStyle = g; x.fillRect(0, 0, W, H);

  // cheerful pastel-bright rainbow arc after the rain!
  const rcx = W * (isSetB ? .35 : .68), rcy = H * .88, rr0 = H * .76;
  const cols = ['#ff6b6b', '#ffa94d', '#ffe066', '#69db7c', '#4dabf7', '#9775fa'];
  x.save(); x.globalAlpha = .42;
  cols.forEach((c, i) => {
    x.beginPath(); x.arc(rcx, rcy, rr0 - i * H * .022, Math.PI * 1.08, Math.PI * 1.92);
    x.lineWidth = H * .024; x.strokeStyle = c; x.stroke();
  });
  x.restore();

  // smiling sunny sun in upper corner
  const sx = W * (isSetB ? .86 : .14), sy = H * .16, sr = H * .072;
  x.fillStyle = '#ffe054';
  x.beginPath(); x.arc(sx, sy, sr * 1.35, 0, TAU); x.globalAlpha = .35; x.fill(); x.globalAlpha = 1;
  x.beginPath(); x.arc(sx, sy, sr, 0, TAU); x.fill();

  // fluffy white clouds
  x.fillStyle = 'rgba(255,254,248,.94)';
  for (const [cx, cy, sc] of [[W * .26, H * .18, 1], [W * .54, H * .14, .85], [W * .80, H * .22, 1.05]]) {
    for (let k = -2; k <= 2; k++) {
      x.beginPath(); x.ellipse(cx + k * H * .045 * sc, cy - (2 - Math.abs(k)) * H * .015 * sc, H * .058 * sc, H * .036 * sc, 0, 0, TAU); x.fill();
    }
  }

  // soft distant garden hedge hills
  x.fillStyle = '#8ee27a';
  x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .80);
  x.quadraticCurveTo(W * .25, H * .68, W * .55, H * .78);
  x.quadraticCurveTo(W * .82, H * .68, W, H * .78); x.lineTo(W, H); x.closePath(); x.fill();
}

export function pondDollhouseGround(x, W, H, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  // lush after-rain garden lawn
  x.fillStyle = '#70da54'; x.fillRect(0, 0, W, H);
  // shining sheet of flood + pond water across the middle third (|x| <= .15, z <= .23)
  const y0 = gz(.095), y1 = gz(.245);
  const wg = x.createLinearGradient(0, y0, 0, y1);
  wg.addColorStop(0, '#5ac8ff'); wg.addColorStop(.5, '#3eb8ff'); wg.addColorStop(1, '#68d2ff');
  x.beginPath();
  x.moveTo(0, y0 + H * .04);
  x.bezierCurveTo(W * .28, y0 - H * .02, W * .68, y0 - H * .03, W, y0 + H * .03);
  x.lineTo(W, y1 - H * .02);
  x.bezierCurveTo(W * .72, y1 + H * .03, W * .30, y1 + H * .02, 0, y1 - H * .03);
  x.closePath();
  x.fillStyle = wg; x.fill();
  x.lineWidth = 6; x.strokeStyle = '#c8f2ff'; x.stroke();

  // sparkling wave lines across the water sheet
  x.strokeStyle = 'rgba(255,255,255,.7)'; x.lineWidth = 4;
  for (const [u, v] of [[.26, .52], [.44, .60], [.62, .50], [.74, .62], [.50, .44]]) {
    const px = W * u, py = H * v;
    x.beginPath(); x.moveTo(px - W * .03, py); x.quadraticCurveTo(px, py - H * .015, px + W * .03, py); x.stroke();
  }
}

export function tallGrassGround(x, W, H, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  // wet green path at back near wall + flood water across front/middle
  x.fillStyle = '#6ad44e'; x.fillRect(0, 0, W, H);
  // wet path strip in front of garden wall
  x.fillStyle = '#d4aa78'; x.fillRect(0, gz(.045), W, gz(.06));
  // flood water across front/middle
  const y0 = gz(.115), y1 = H;
  const wg = x.createLinearGradient(0, y0, 0, y1);
  wg.addColorStop(0, '#5ac8ff'); wg.addColorStop(1, '#34b2fa');
  x.beginPath();
  x.moveTo(0, y0 + H * .02);
  x.bezierCurveTo(W * .35, y0 - H * .03, W * .70, y0 + H * .03, W, y0);
  x.lineTo(W, y1); x.lineTo(0, y1); x.closePath();
  x.fillStyle = wg; x.fill();
  x.lineWidth = 6; x.strokeStyle = '#c8f2ff'; x.stroke();
}

// Book cover medallion icon: Nell + Millie in the walnut boat
export function coverIcon(x, cx, cy, r) {
  x.save();
  const boat = walnutBoat(.12, { sail: 'full' });
  const bs = r * 1.45 / boat.c.height;
  x.drawImage(boat.c, cx - boat.c.width * bs * .5, cy + r * .82 - boat.c.height * bs, boat.c.width * bs, boat.c.height * bs);
  const nc = cv(CHAR.W, CHAR.H); drawNell(nc.getContext('2d'), { pose: 'sit', eyes: 'happy', mouth: 'grin', armR: [2.2, .3] });
  const ns = r * 1.15 / CHAR.H;
  x.drawImage(nc, cx + r * .08 - CHAR.W * ns * .5, cy + r * .62 - CHAR.G * ns, CHAR.W * ns, CHAR.H * ns);
  x.restore();
}
