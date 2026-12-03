// Story 18: The Baby Elephant Who Saved a Seat for Mouse — paper-cut cast, props, lanterns, peek views, and pop-up sets (Canvas2D).
// Rigged puppets matched to Character/V2/*.svg (lifted bright cheerful colours, dark-brown ink, soft crescent shade,
// cream/white paper cut border via finishCut). Pose values are stepped by the caller; draw functions are stateless.
import { mulberry, TAU, clamp, lerp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  // Ada (baby elephant — lifted bright lavender-blue, pink ears, red bow, gold bead)
  ada: '#a9b5ee', adaS: '#808ed0',
  adaEarPink: '#f7a6ba', adaEarPinkS: '#db7c94',
  adaBow: '#f2554e', adaBowS: '#c42c28',
  adaBead: '#ffd54a', adaBeadS: '#dfa61c',
  adaTuft: '#6d6b7e', adaNail: '#f7d5c2', adaWrinkle: '#6a829c',

  // Mouse (warm bright brown, cream apron, red-trimmed pocket, pink curly tail)
  mouse: '#c98556', mouseS: '#9b5f35',
  apron: '#fff6e0', apronS: '#ebd9ba',
  pocketTrim: '#ea5544',
  pink: '#ffa0a4', pinkS: '#df747a',

  // Giraffe (bright sunny gold, chestnut spots, cream snout)
  giraffe: '#ffca4f', giraffeS: '#dc9d22',
  spot: '#b46a32', giraffeHorn: '#a25e38',
  cream: '#fff6dc',

  // Toad (lifted olive-green, bright teal little coat, ONE big round brown button)
  toad: '#a0be58', toadS: '#789436',
  coat: '#46a8a5', coatS: '#2b7d7a',
  button: '#7c4322', buttonS: '#522812',

  // Owl (warm bright brown, cream face discs & belly, bright orange beak/feet)
  owl: '#bc8d64', owlS: '#91643e',
  beak: '#ffa738', beakS: '#d67818',

  // Hedgehog (rich brown quills, warm tan body/face, cream belly & muzzle)
  quill: '#92603c', quillS: '#6a4024',
  hedge: '#d09866', hedgeS: '#a66e40',

  // Ducklings (bright canary yellow, orange bill/feet, blue cap)
  duck: '#ffe452', duckS: '#e5b218',
  duckCap: '#46a6ff', duckCapS: '#2478cf',

  // Frog (tiny bright light green)
  frog: '#8ce052', frogS: '#5eb42a',

  // Lantern-bearer mice (warm fur & 4 scarf variants)
  bearerFur: ['#bd8060', '#c78968', '#b07556', '#c2846a'],
  bearerFurS: ['#915a3e', '#9b6144', '#865238', '#955d45'],
  scarfs: ['#f25846', '#ff8c34', '#e84874', '#40aa9b'],
  scarfS: ['#c43628', '#d46616', '#ba2652', '#267d72'],

  // Faces
  blush: 'rgba(255,112,102,.42)', mouthIn: '#912626', tongue: '#f46e6e',

  // Props & Festival Sets (bright cheerful paper-festival palette)
  chair: '#ef6452', chairS: '#c43e30', chairTrim: '#ffd858',
  wood: '#d88e48', woodS: '#a46026', woodL: '#f0b676',
  ribbon: '#ffd636', ribbonS: '#dfa614',
  daisy: '#ffffff', daisyS: '#e6ecee',
  cushion: '#ff7058', cushionS: '#d44834', cushionTeal: '#42b8b0',
  basket: '#dca052', basketS: '#ad7228',
  bag: '#f3d49b', bagS: '#cca668',
  cinnamon: '#c46c2e', cinnamonS: '#924818', icing: '#fffaf0',
  teacup: '#76d2ff', teacupS: '#44a4dc', gold: '#ffd640',
  bell: '#ffd440', bellS: '#d49a16',
  fishRed: '#ff483a', fishOrange: '#ffaa38',
  eleBlue: '#5ec4ff', eleBlueS: '#3498dc',
  lanternCore: '#fffef2', lanternGlow: '#ffe058',
  road: '#cbbba6', roadEdge: '#a89680', pave: '#f2e4cc', kerb: '#e2cfb2',
  bakeryWall: '#fff0cc', bakeryRoof: '#f2604c', bakerySign: '#ffe074',
  shopTeal: '#78d4cb', shopCoral: '#ff967c', shopGold: '#ffd468',
  leaf: '#5cc848', leafS: '#3c982c',
};

function finish(x, bw, bh, fn, border = 15) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d');
  a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(finishCut(W, border * RES, { grainA: .55, paper: '#fff7e6' }), 0, 0);
}

// ---------- shared face helpers ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') {
    x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15);
    x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15);
    x.lineWidth = 10.5 * s; x.stroke(); return;
  }
  if (eyes === 'closed' || blink > .85) {
    x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey);
    x.lineWidth = 9.5 * s; x.stroke(); return;
  }
  if (eyes === 'squeeze') {
    const d = ex > (p.cx ?? ex) ? -1 : 1;
    x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey);
    x.lineTo(ex - rx * d, ey + ry * .45);
    x.lineWidth = 9.5 * s; x.stroke(); return;
  }
  const big = eyes === 'wide' ? 1.2 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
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
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 8.5 * s;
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

// ---------- common puppet frame constants ----------
// Ada visual height = 650 px inside 1120x1080 canvas (GY=980).
// All characters except Giraffe use the same 650 px visual height so CAST.*.hm gives exact height ratios.
// Giraffe has a long neck + chunky body spanning 880 px (hm=.140 -> 880*.140/(650*.118) = 1.60x Ada).
export const CHAR = { W: 1240, H: 1080, G: 980, AX: .5 };
export const CHAR_PTS = { face: [620, 520], r: 190 };

export const CAST = {
  ADA:            { name: 'Ada',            role: 'Baby Elephant (Lead)',     hm: .118, ratio: 1.00 },
  GIRAFFE:        { name: 'Giraffe',        role: 'Long-Necked Neighbour',    hm: .140, ratio: 1.60 },
  TOAD:           { name: 'Toad',           role: 'Teal Coat & Brown Button', hm: .065, ratio: .55 },
  OWL:            { name: 'Owl',            role: 'Cushion Balancer',         hm: .065, ratio: .55 },
  MOUSE:          { name: 'Mouse',          role: 'Bakery Friend',            hm: .045, ratio: .38 },
  HEDGEHOG:       { name: 'Hedgehog',       role: 'Young Boy Hedgehog',       hm: .0425, ratio: .36 },
  DUCKLING:       { name: 'Duckling',       role: 'Marching Ducklings',       hm: .0355, ratio: .30 },
  LANTERN_BEARER: { name: 'Lantern-Bearer', role: 'Scarf Mice',               hm: .0355, ratio: .30 },
  FROG:           { name: 'Frog',           role: 'Teacup-Sized Frog',        hm: .0212, ratio: .18 },
};

export function charFace(p = {}, kind = 'mouse') {
  const t = p.head || 0, bob = p.bob || 0, sit = p.sit || 0;
  let baseY = 505;
  if (kind === 'ada') baseY = p.pose === 'lieDown' ? 830 : p.pose === 'bendDown' ? 750 : 540;
  else if (kind === 'giraffe') baseY = 260;
  else if (kind === 'toad' || kind === 'frog') baseY = 475;
  return [CHAR.W * .5 + Math.sin(t) * 80 + (p.turn || 0) * 18, baseY + bob + sit * 26];
}

const CX = 620, GY = 980;

// ---------- inline prop helpers for characters ----------
function drawDaisyInline(a, s = 1) {
  a.save(); a.scale(s, s);
  a.beginPath(); a.moveTo(0, 8); a.quadraticCurveTo(3, 36, 0, 62);
  a.lineWidth = 10; a.strokeStyle = INK; a.stroke(); a.lineWidth = 5; a.strokeStyle = PAL.leaf; a.stroke();
  for (let i = 0; i < 8; i++) {
    const ang = i / 8 * TAU;
    a.beginPath(); a.ellipse(Math.cos(ang) * 18, Math.sin(ang) * 18, 12, 7, ang, 0, TAU);
    sh(a, PAL.daisy, 4.5);
  }
  a.beginPath(); a.arc(0, 0, 9, 0, TAU); sh(a, PAL.gold, 4.5);
  a.restore();
}

function drawStarInline(a, s = 1) {
  a.save(); a.scale(s, s);
  const p = () => {
    a.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i / 10 * TAU, r = i % 2 ? 14 : 30;
      a.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
    }
    a.closePath();
  };
  crescent(a, p, PAL.cinnamonS, -6, -6, PAL.cinnamon); p(); sh(a, null, 5);
  a.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + i / 10 * TAU, r = i % 2 ? 7 : 17;
    a.lineTo(Math.cos(ang) * r, Math.sin(ang) * r);
  }
  a.closePath(); a.fillStyle = PAL.icing; a.fill();
  a.restore();
}

function drawPaperBagInline(a, s = 1, o = {}) {
  const open = !!o.open, steam = o.steam ?? .5;
  a.save(); a.scale(s, s);
  if (steam > 0) {
    a.strokeStyle = 'rgba(255,248,232,.92)'; a.lineWidth = 4; a.lineCap = 'round';
    for (let i = -1; i <= 1; i++) {
      const ph = (steam + i * .33) % 1;
      const sx = 24 + i * 11;
      a.beginPath();
      a.moveTo(sx, -38 - ph * 8);
      a.bezierCurveTo(sx - 6, -50 - ph * 8, sx + 8, -60 - ph * 8, sx + 2, -72 - ph * 8);
      a.stroke();
    }
  }
  const bp = () => {
    a.beginPath();
    a.moveTo(-34, -36);
    a.lineTo(-20, -44); a.lineTo(-7, -36); a.lineTo(7, -44); a.lineTo(20, -36); a.lineTo(34, -44);
    a.lineTo(42, 42); a.quadraticCurveTo(0, 50, -42, 42); a.closePath();
  };
  crescent(a, bp, PAL.bagS, -10, -8, PAL.bag); bp(); sh(a, null, 6.5);
  if (open) {
    a.save(); a.translate(-12, -44); drawStarInline(a, .55); a.restore();
    a.save(); a.translate(14, -42); drawStarInline(a, .55); a.restore();
  }
  // warm bakery emblem
  a.beginPath(); a.arc(0, 6, 13, 0, TAU); sh(a, PAL.cinnamon, 3.5);
  a.restore();
}

function drawStoolInline(a, s = 1, o = {}) {
  const ribbon = o.ribbon !== false, daisy = o.daisy !== false;
  a.save(); a.scale(s, s);
  for (const sx of [-1, 1]) {
    a.beginPath();
    a.moveTo(sx * 24, 6); a.lineTo(sx * 32, 48); a.lineTo(sx * 20, 48); a.lineTo(sx * 14, 6); a.closePath();
    sh(a, PAL.woodS, 5);
  }
  rr(a, -40, -10, 80, 18, 7); sh(a, PAL.wood, 6);
  if (ribbon) {
    rr(a, -41, -4, 82, 9, 4); sh(a, PAL.ribbon, 4.5);
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(sx * 14, 2, 13, 7, sx * .3, 0, TAU); sh(a, PAL.ribbon, 4.5);
    }
    a.beginPath(); a.arc(0, 2, 6, 0, TAU); sh(a, PAL.ribbon, 4.5);
  }
  if (daisy) {
    a.save(); a.translate(14, -14); a.rotate(.25); drawDaisyInline(a, .65); a.restore();
  }
  a.restore();
}

function drawBasketInline(a, s = 1) {
  a.save(); a.scale(s, s);
  a.beginPath(); a.arc(0, -10, 34, Math.PI, 0);
  a.lineWidth = 12; a.strokeStyle = INK; a.stroke();
  a.lineWidth = 6.5; a.strokeStyle = PAL.woodS; a.stroke();
  // gingham cloth peeking
  a.beginPath(); a.moveTo(-40, -8); a.quadraticCurveTo(-20, -24, 0, -10);
  a.quadraticCurveTo(20, -24, 40, -8); a.closePath();
  sh(a, '#ff6858', 5);
  const bp = () => {
    a.beginPath(); a.moveTo(-44, -8); a.lineTo(44, -8); a.lineTo(36, 36);
    a.quadraticCurveTo(0, 44, -36, 36); a.closePath();
  };
  crescent(a, bp, PAL.basketS, -12, -8, PAL.basket); bp(); sh(a, null, 6.5);
  a.strokeStyle = PAL.basketS; a.lineWidth = 3.5;
  for (const y of [6, 20]) { a.beginPath(); a.moveTo(-38, y); a.lineTo(38, y); a.stroke(); }
  a.restore();
}

function drawCushionInline(a, s = 1) {
  a.save(); a.scale(s, s);
  const cp = () => { a.beginPath(); a.ellipse(0, 0, 56, 32, 0, 0, TAU); };
  crescent(a, cp, PAL.cushionS, -12, -10, PAL.cushion); cp(); sh(a, null, 7);
  // colourful stripes & gold button centre
  a.strokeStyle = PAL.cushionTeal; a.lineWidth = 7;
  a.beginPath(); a.moveTo(-42, 0); a.quadraticCurveTo(0, 12, 42, 0); a.stroke();
  for (const sx of [-1, 1]) {
    a.beginPath(); a.arc(sx * 54, 4, 7, 0, TAU); sh(a, PAL.gold, 4);
  }
  a.beginPath(); a.arc(0, -2, 7, 0, TAU); sh(a, PAL.gold, 4);
  a.restore();
}

// ============ 1. ADA (Lead Baby Elephant, height = 1.0 ref) ============
// Params: { pose: 'stand'|'sit'|'bendDown'|'lieDown'|'flapEars'|'liftStool'|'wave'|'surprised',
//   sit (0..1), bend (0..1), lie (0..1), earsFlap (0..1), trunk: 'rest'|'curled'|'reach'|'wave',
//   hold: 'stool'|null, ribbon, daisy, head, turn, bob, eyes, blink, look, brow, mouth, talk, legL, legR }
function resolveAdaPose(p) {
  const q = { ...p };
  const presets = {
    stand:     {},
    sit:       { sit: 1, trunk: 'rest', eyes: 'happy' },
    bendDown:  { bend: 1, trunk: 'curled', look: [0, .2], brow: 'up' },
    lieDown:   { lie: 1, trunk: 'rest', eyes: 'open', look: [.4, 0] },
    flapEars:  { earsFlap: 1, trunk: 'wave', eyes: 'happy', mouth: 'grin', bob: -10 },
    liftStool: { trunk: 'reach', hold: 'stool', eyes: 'happy', brow: 'up' },
    wave:      { trunk: 'wave', eyes: 'happy', mouth: 'grin' },
    surprised: { eyes: 'wide', brow: 'up', mouth: 'o', earsFlap: .65, trunk: 'curled', bob: -10 },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawAda(x, rawP = {}) {
  const p = resolveAdaPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 4.32;
    const ax = u => CX + (u - 108) * S;
    const ay = v => GY + (v - 230) * S;
    const bob = p.bob || 0;
    const sit = p.sit ? 1 : 0;
    const bend = p.bend ? 1 : 0;
    const lie = p.lie ? 1 : 0;
    const flap = clamp(p.earsFlap || 0, 0, 1);
    const headT = p.head || 0;
    const turn = clamp(p.turn || 0, -1, 1);
    const legL = p.legL || 0, legR = p.legR || 0;
    const trunkMode = p.trunk || 'rest';
    a.lineCap = 'round'; a.lineJoin = 'round';

    const drawToenails = (tx, ty) => {
      a.fillStyle = PAL.adaNail;
      for (const dx of [-5 * S, 0, 5 * S]) {
        a.beginPath(); a.ellipse(tx + dx, ty, 2.5 * S, 2.2 * S, 0, 0, TAU); a.fill();
      }
    };

    const drawTail = (tx, ty, ang = 0) => {
      a.save(); a.translate(tx, ty); a.rotate(ang);
      a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(-20 * S, 2 * S, -18 * S, 32 * S);
      a.quadraticCurveTo(-24 * S, 37 * S, -23 * S, 41 * S);
      a.lineWidth = 10.5; a.strokeStyle = INK; a.stroke();
      a.beginPath(); a.moveTo(-21 * S, 31 * S); a.quadraticCurveTo(-31 * S, 33 * S, -29 * S, 44 * S);
      a.quadraticCurveTo(-20 * S, 43 * S, -18 * S, 34 * S); a.closePath();
      sh(a, PAL.adaTuft, 9);
      a.restore();
    };

    const drawHead = (hx, hy, tilt, extraTrunk = {}) => {
      a.save();
      a.translate(hx, hy); a.rotate(tilt);
      // two big rounded ears (with flap parameter!)
      for (const sx of [-1, 1]) {
        a.save();
        a.translate(sx * 46 * S, -8 * S);
        a.translate(sx * flap * 22, -flap * 22);
        a.rotate(sx * flap * .52);
        a.scale(1 + flap * .16, 1 + flap * .10);
        const ep = () => {
          a.beginPath();
          a.moveTo(0, -12 * S);
          a.quadraticCurveTo(sx * 30 * S, -50 * S, sx * 56 * S, -18 * S);
          a.quadraticCurveTo(sx * 74 * S, 7 * S, sx * 49 * S, 45 * S);
          a.quadraticCurveTo(sx * 32 * S, 65 * S, sx * 3 * S, 40 * S);
          a.closePath();
        };
        crescent(a, ep, PAL.adaS, -14, -10, PAL.ada); ep(); sh(a, null, 9.5);
        const ip = () => {
          a.beginPath();
          a.moveTo(sx * 12 * S, -4 * S);
          a.quadraticCurveTo(sx * 35 * S, -27 * S, sx * 47 * S, -9 * S);
          a.quadraticCurveTo(sx * 58 * S, 7 * S, sx * 38 * S, 36 * S);
          a.quadraticCurveTo(sx * 27 * S, 46 * S, sx * 14 * S, 34 * S);
          a.closePath();
        };
        crescent(a, ip, PAL.adaEarPinkS, -10, -6, PAL.adaEarPink);
        a.restore();
      }

      // round baby elephant head
      const hp = () => {
        a.beginPath();
        a.moveTo(-48 * S, 4 * S);
        a.bezierCurveTo(-49 * S, -21 * S, -31 * S, -43 * S, -3 * S, -44 * S);
        a.bezierCurveTo(28 * S, -48 * S, 54 * S, -32 * S, 59 * S, -4 * S);
        a.bezierCurveTo(67 * S, 26 * S, 45 * S, 45 * S, 18 * S, 51 * S);
        a.bezierCurveTo(-9 * S, 58 * S, -38 * S, 47 * S, -46 * S, 32 * S);
        a.quadraticCurveTo(-51 * S, 19 * S, -48 * S, 4 * S); a.closePath();
      };
      crescent(a, hp, PAL.adaS, -16, -10, PAL.ada); hp(); sh(a, null, 9.5);

      const fx = 4 * S + turn * 26;
      brows(a, fx, -9 * S, 1, p.brow || 'rest', 54, 0, 16);
      eye(a, fx - 54, 5 * S, 22, 31, { ...p, cx: fx }, 1);
      eye(a, fx + 54, 5 * S, 22, 31, { ...p, cx: fx }, 1);
      a.fillStyle = PAL.blush;
      for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(fx + sx * 88, 22 * S, 22, 13, 0, 0, TAU); a.fill(); }

      // subtle smile/talk mouth tucked cleanly beside trunk base when talking/reacting
      if (p.talk > .08 || p.mouth === 'open' || p.mouth === 'grin' || p.mouth === 'o') {
        mouth(a, fx + 34, 34 * S, 28, p, .72);
      }

      // trunk (rest / curled / reach / wave)
      const tm = extraTrunk.mode || trunkMode;
      const drawTrunk = () => {
        a.beginPath();
        if (tm === 'wave') {
          a.moveTo(-6 * S + fx * .08, 14 * S);
          a.bezierCurveTo(-2 * S, 40 * S, 42 * S, 36 * S, 76 * S, -6 * S);
          a.quadraticCurveTo(96 * S, -32 * S, 82 * S, -50 * S);
          a.quadraticCurveTo(68 * S, -54 * S, 64 * S, -40 * S);
          a.quadraticCurveTo(72 * S, -28 * S, 56 * S, -10 * S);
          a.bezierCurveTo(34 * S, 16 * S, 12 * S, 20 * S, 18 * S, 14 * S);
        } else if (tm === 'reach') {
          a.moveTo(-6 * S, 14 * S);
          a.bezierCurveTo(4 * S, 36 * S, 40 * S, 36 * S, 70 * S, 16 * S);
          a.quadraticCurveTo(82 * S, 10 * S, 80 * S, 0);
          a.quadraticCurveTo(70 * S, -6 * S, 62 * S, 4 * S);
          a.bezierCurveTo(40 * S, 18 * S, 22 * S, 20 * S, 18 * S, 14 * S);
        } else if (tm === 'curled') {
          a.moveTo(-6 * S, 14 * S);
          a.bezierCurveTo(-4 * S, 38 * S, 26 * S, 54 * S, 48 * S, 32 * S);
          a.quadraticCurveTo(56 * S, 18 * S, 42 * S, 14 * S);
          a.quadraticCurveTo(32 * S, 16 * S, 34 * S, 26 * S);
          a.quadraticCurveTo(28 * S, 36 * S, 16 * S, 26 * S);
          a.bezierCurveTo(10 * S, 20 * S, 16 * S, 16 * S, 18 * S, 14 * S);
        } else if (extraTrunk.flat) {
          a.moveTo(-4 * S, 14 * S);
          a.bezierCurveTo(6 * S, 34 * S, 44 * S, 36 * S, 74 * S, 28 * S);
          a.quadraticCurveTo(86 * S, 24 * S, 82 * S, 12 * S);
          a.quadraticCurveTo(70 * S, 10 * S, 66 * S, 20 * S);
          a.bezierCurveTo(42 * S, 22 * S, 20 * S, 20 * S, 18 * S, 14 * S);
        } else {
          // V2 rest J-curl
          a.moveTo(-6 * S, 14 * S);
          a.bezierCurveTo(-1 * S, 27 * S, -8 * S, 49 * S, -3 * S, 66 * S);
          a.bezierCurveTo(2 * S, 85 * S, 26 * S, 91 * S, 40 * S, 74 * S);
          a.quadraticCurveTo(48 * S, 64 * S, 45 * S, 53 * S);
          a.quadraticCurveTo(42 * S, 47 * S, 35 * S, 51 * S);
          a.quadraticCurveTo(31 * S, 56 * S, 32 * S, 64 * S);
          a.quadraticCurveTo(29 * S, 72 * S, 21 * S, 69 * S);
          a.quadraticCurveTo(11 * S, 67 * S, 13 * S, 53 * S);
          a.bezierCurveTo(14 * S, 38 * S, 25 * S, 25 * S, 19 * S, 16 * S);
        }
      };
      // Trunk seamless fill + shade + wrinkle marks
      a.save();
      drawTrunk(); a.closePath();
      crescent(a, () => { drawTrunk(); a.closePath(); }, PAL.adaS, -14, -8, PAL.ada);
      drawTrunk(); a.lineWidth = 9.5; a.strokeStyle = INK; a.stroke();
      a.strokeStyle = PAL.adaWrinkle; a.lineWidth = 5.5;
      a.beginPath(); a.moveTo(0, 41 * S); a.quadraticCurveTo(6 * S, 45 * S, 12 * S, 44 * S);
      a.moveTo(0, 50 * S); a.quadraticCurveTo(5 * S, 54 * S, 10 * S, 54 * S); a.stroke();
      a.restore();

      // Held item at trunk tip (e.g. tiny stool lifted in trunk)
      if (p.hold === 'stool' && tm === 'reach') {
        a.save(); a.translate(78 * S, 28 * S);
        drawStoolInline(a, 1.55, { ribbon: p.ribbon, daisy: p.daisy });
        a.restore();
      }

      // Red bow with gold bead on upper-right of head (exact V2 shape)
      const bowP = () => {
        a.beginPath();
        a.moveTo(28 * S, -31 * S); a.quadraticCurveTo(8 * S, -54 * S, 18 * S, -57 * S);
        a.lineTo(36 * S, -48 * S); a.quadraticCurveTo(52 * S, -62 * S, 62 * S, -57 * S);
        a.lineTo(55 * S, -37 * S); a.lineTo(38 * S, -39 * S); a.closePath();
      };
      crescent(a, bowP, PAL.adaBowS, -10, -6, PAL.adaBow); bowP(); sh(a, null, 9);
      const beadP = () => { a.beginPath(); a.arc(36 * S, -44 * S, 6.2 * S, 0, TAU); };
      crescent(a, beadP, PAL.adaBeadS, -6, -4, PAL.adaBead); beadP(); sh(a, null, 8.5);

      a.restore(); // end head
    };

    if (lie) {
      // ---- LIE DOWN FLAT WITH CHIN ON GROUND (eyes at Mouse's eye level) ----
      drawTail(CX - 300, GY - 145, .35);
      // stretched hind legs to left
      for (const [lx, ly] of [[CX - 345, GY - 34], [CX - 285, GY - 20]]) {
        a.beginPath(); rr(a, lx, ly - 32, 92, 46, 20); sh(a, PAL.ada, 9.5);
        drawToenails(lx + 14, ly + 4);
      }
      // elongated lying tummy/torso resting along ground
      const lieBody = () => {
        a.beginPath();
        a.ellipse(CX - 110, GY - 102, 215, 102, -.04, 0, TAU);
      };
      crescent(a, lieBody, PAL.adaS, -16, -12, PAL.ada); lieBody(); sh(a, null, 9.5);
      // front legs tucked under chest
      a.beginPath(); rr(a, CX - 45, GY - 38, 86, 40, 18); sh(a, PAL.ada, 9.5);
      drawToenails(CX + 18, GY - 6);
      // head resting down low with chin right on the ground (GY = 980)!
      drawHead(CX + 65, GY - 196, headT + .05, { flat: true });
      return;
    }

    if (bend) {
      // ---- BEND DOWN LOW (head down at Mouse's level ~y=740) ----
      drawTail(CX - 270, GY - 235, .15);
      // sturdy back legs planted
      for (const sx of [-1, 1]) {
        const lx = CX - 205 + sx * 34;
        a.beginPath(); rr(a, lx - 30, GY - 175, 62, 175, 22); sh(a, PAL.ada, 9.5);
        drawToenails(lx, GY - 14);
      }
      // pitched-down elephant body
      a.save();
      a.translate(CX - 100, GY - 215); a.rotate(.34);
      const bp = () => { a.beginPath(); a.ellipse(0, 0, 195, 145, 0, 0, TAU); };
      crescent(a, bp, PAL.adaS, -16, -10, PAL.ada); bp(); sh(a, null, 9.5);
      a.restore();
      // bent front legs supporting weight
      a.beginPath(); rr(a, CX - 70, GY - 130, 58, 130, 20); sh(a, PAL.ada, 9.5);
      drawToenails(CX - 41, GY - 14);
      // head lowered down to Mouse's level!
      drawHead(CX + 65, GY - 220 + bob, headT + .18);
      return;
    }

    if (sit) {
      // ---- SIT ON BIG CHAIR / GROUND ----
      drawTail(CX - 180, GY - 210, .2);
      // hind legs splayed sitting forward
      for (const sx of [-1, 1]) {
        a.save(); a.translate(CX + sx * 135, GY - 58); a.rotate(sx * .22);
        a.beginPath(); a.ellipse(0, 0, 64, 48, 0, 0, TAU); sh(a, PAL.ada, 9.5);
        drawToenails(sx * 10, 26);
        a.restore();
      }
      // plump seated body
      const sp = () => { a.beginPath(); a.ellipse(CX, GY - 165 + bob, 168, 152, 0, 0, TAU); };
      crescent(a, sp, PAL.adaS, -16, -10, PAL.ada); sp(); sh(a, null, 9.5);
      // front legs resting straight down on lap
      for (const sx of [-1, 1]) {
        a.beginPath(); rr(a, CX + sx * 76 - 28, GY - 165 + bob, 56, 145, 22); sh(a, PAL.ada, 9.5);
        drawToenails(CX + sx * 76, GY - 34 + bob);
      }
      drawHead(CX + 18, GY - 355 + bob, headT);
      return;
    }

    // ---- STAND / WALK / FLAP / LIFT STOOL ----
    drawTail(ax(50), ay(146) + bob * .6, Math.sin((legL - legR) * 2) * .12);

    // 4 sturdy legs (back pair slightly higher, front pair grounded at GY)
    const drawLeg = (u, v, hip, back) => {
      a.save();
      const lx = ax(u), ly = ay(v) + bob * .4;
      a.translate(lx, ly); a.rotate(-hip);
      const h = GY - ly;
      a.beginPath();
      a.moveTo(-26, 0); a.quadraticCurveTo(-36, h * .45, -30, h - 18);
      a.quadraticCurveTo(-40, h + 4, -18, h + 4);
      a.lineTo(28, h + 4); a.quadraticCurveTo(44, h + 2, 34, h - 22);
      a.lineTo(36, 0); a.closePath();
      sh(a, back ? PAL.adaS : PAL.ada, 9.5);
      drawToenails(2, h - 8);
      a.restore();
    };
    drawLeg(72, 173, legR, true);
    drawLeg(127, 172, legL, true);
    drawLeg(59, 180, legL, false);
    drawLeg(115, 181, legR, false);

    // round baby elephant body (shifted slightly right/centered cleanly)
    const bodyP = () => {
      a.beginPath();
      a.moveTo(ax(42), ay(174) + bob);
      a.bezierCurveTo(ax(39), ay(141) + bob, ax(60), ay(124) + bob, ax(91), ay(125) + bob);
      a.bezierCurveTo(ax(112), ay(124) + bob, ax(133), ay(136) + bob, ax(143), ay(151) + bob);
      a.bezierCurveTo(ax(152), ay(175) + bob, ax(143), ay(202) + bob, ax(128), ay(208) + bob);
      a.bezierCurveTo(ax(91), ay(220) + bob, ax(58), ay(204) + bob, ax(42), ay(174) + bob);
      a.closePath();
    };
    crescent(a, bodyP, PAL.adaS, -16, -10, PAL.ada); bodyP(); sh(a, null, 9.5);

    drawHead(ax(126), ay(128) + bob, headT);
  });
}

// ============ 2. MOUSE (0.38x Ada, bakery friend) ============
// Params: { pose: 'stand'|'walkBag'|'tiptoe'|'sit'|'lookUp'|'call'|'offerDaisy'|'offerStar'|'openBag',
//   hold: 'bag'|'bagOpen'|'daisy'|'star'|null, steam (0..1), sit, tiptoe, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR, legL, legR }
function resolveMousePose(p) {
  const q = { ...p };
  const presets = {
    stand:      {},
    walkBag:    { hold: 'bag', armL: [.45, .9], armR: [.45, .9], legL: .32, legR: -.28, bob: -8 },
    tiptoe:     { tiptoe: 1, armL: [.95, .2], armR: [.95, .2], look: [0, -.4], brow: 'up' },
    sit:        { sit: 1, armL: [.25, .3], armR: [.25, .3], eyes: 'happy' },
    lookUp:     { head: -.24, look: [0, -.75], brow: 'up', mouth: 'o' },
    call:       { armL: [1.85, 1.15], armR: [1.85, 1.15], mouth: 'open', brow: 'up', eyes: 'wide' },
    offerDaisy: { armR: [1.45, .1], hold: 'daisy', eyes: 'happy', mouth: 'grin' },
    offerStar:  { armR: [1.45, .1], hold: 'star', eyes: 'happy', mouth: 'grin' },
    openBag:    { hold: 'bagOpen', armL: [.45, .9], armR: [.45, .9], eyes: 'happy', mouth: 'grin' },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawMouse(x, rawP = {}) {
  const p = resolveMousePose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.385;
    const mx = u => CX + (u - 120) * S;
    const my = v => GY + (v - 241) * S;
    const bob = p.bob || 0, sit = p.sit ? 1 : 0, tip = p.tiptoe ? 1 : 0;
    const yLift = sit ? 55 : tip ? -64 : 0;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.2, .15], armR = p.armR || [.2, .15];
    const legL = p.legL || 0, legR = p.legR || 0;
    a.lineCap = 'round'; a.lineJoin = 'round';

    // curly pink tail
    a.save(); a.translate(0, bob + yLift);
    a.beginPath();
    a.moveTo(mx(155), my(202)); a.bezierCurveTo(mx(213), my(225), mx(219), my(181), mx(198), my(185));
    a.bezierCurveTo(mx(188), my(187), mx(194), my(197), mx(200), my(192));
    a.lineWidth = 26; a.strokeStyle = INK; a.stroke();
    a.lineWidth = 14; a.strokeStyle = PAL.pink; a.stroke();
    a.restore();

    // legs
    const drawLeg = (sx, hip) => {
      a.save();
      const lx = mx(120 + sx * 25), ly = my(198) + bob * .4 + yLift;
      a.translate(lx, ly);
      if (sit) {
        a.rotate(-sx * .42);
        rr(a, -22, 0, 44, 72, 20); sh(a, PAL.mouse, 9);
        a.beginPath(); a.ellipse(sx * 10, 74, 34, 20, 0, 0, TAU); sh(a, PAL.mouse, 9);
        a.restore(); return;
      }
      a.rotate(-sx * hip);
      const footY = GY - ly;
      a.beginPath();
      a.moveTo(-sx * 26, -8); a.lineTo(sx * 24, -8); a.lineTo(sx * 28, footY - (tip ? 36 : 18));
      a.quadraticCurveTo(sx * 36, footY + 4, -sx * 32, footY + 4);
      a.quadraticCurveTo(-sx * 54, footY, -sx * 40, footY - (tip ? 28 : 22)); a.closePath();
      sh(a, PAL.mouse, 9.5);
      a.restore();
    };
    drawLeg(-1, legL);
    drawLeg(1, legR);

    // body + cream apron with red-trimmed pocket
    a.save(); a.translate(0, bob + yLift);
    const bodyP = () => {
      a.beginPath();
      a.moveTo(mx(84), my(143));
      a.bezierCurveTo(mx(63), my(157), mx(59), my(195), mx(76), my(210));
      a.bezierCurveTo(mx(89), my(227), mx(150), my(230), mx(166), my(210));
      a.bezierCurveTo(mx(181), my(193), mx(170), my(155), mx(149), my(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.mouseS, -16, -10, PAL.mouse); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(mx(122), my(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.apron; a.fill();
    const apP = () => {
      a.beginPath(); a.moveTo(mx(98), my(154)); a.quadraticCurveTo(mx(120), my(162), mx(142), my(154));
      a.lineTo(mx(151), my(206)); a.quadraticCurveTo(mx(123), my(216), mx(89), my(205)); a.closePath();
    };
    crescent(a, apP, PAL.apronS, -14, -8, PAL.apron); apP(); sh(a, null, 9);
    a.beginPath(); a.moveTo(mx(103), my(182)); a.quadraticCurveTo(mx(121), my(188), mx(138), my(182));
    a.lineTo(mx(136), my(196)); a.quadraticCurveTo(mx(122), my(203), mx(106), my(195)); a.closePath();
    a.lineWidth = 7; a.strokeStyle = PAL.pocketTrim; a.stroke();

    // arms
    const drawArm = (sx, [sA, eA]) => {
      a.save();
      a.translate(mx(120 + sx * 38), my(156)); a.rotate(-sx * sA);
      if (Math.abs(eA) < .28) {
        const ap = () => {
          a.beginPath();
          a.moveTo(-sx * 20, -10); a.quadraticCurveTo(sx * 34, 4, sx * 36, 72);
          a.quadraticCurveTo(sx * 32, 134, -sx * 4, 136); a.quadraticCurveTo(-sx * 34, 126, -sx * 24, 68);
          a.closePath();
        };
        crescent(a, ap, PAL.mouseS, -12, -8, PAL.mouse); ap(); sh(a, null, 9);
        if (sx > 0 && (p.hold === 'daisy' || p.hold === 'star')) {
          a.save(); a.translate(sx * 6, 132); a.rotate(sx * sA);
          if (p.hold === 'daisy') drawDaisyInline(a, 1.35);
          else drawStarInline(a, 1.3);
          a.restore();
        }
      } else {
        rr(a, -22, -10, 44, 78, 22); sh(a, PAL.mouse, 9);
        a.translate(0, 62); a.rotate(-sx * eA);
        rr(a, -20, -10, 40, 62, 20); sh(a, PAL.mouse, 9);
      }
      a.restore();
    };
    const UP = 1.35;
    if (armL[0] <= UP) drawArm(-1, armL);
    if (armR[0] <= UP) drawArm(1, armR);

    // head
    a.save();
    a.translate(CX, my(142)); a.rotate(headT); a.translate(-CX, -my(142));
    for (const sx of [-1, 1]) {
      const ex = mx(120 + sx * 45), ey = my(80);
      const eo = () => { a.beginPath(); a.ellipse(ex, ey, 29 * S, 31 * S, 0, 0, TAU); };
      crescent(a, eo, PAL.mouseS, -14, -8, PAL.mouse); eo(); sh(a, null, 9.5);
      const ei = () => { a.beginPath(); a.ellipse(ex, ey, 19 * S, 21 * S, 0, 0, TAU); };
      crescent(a, ei, PAL.pinkS, -10, -6, PAL.pink);
    }
    const headP = () => {
      a.beginPath();
      a.moveTo(mx(68), my(112));
      a.bezierCurveTo(mx(67), my(87), mx(85), my(65), mx(113), my(64));
      a.bezierCurveTo(mx(144), my(60), mx(170), my(76), mx(175), my(104));
      a.bezierCurveTo(mx(183), my(134), mx(161), my(153), mx(134), my(159));
      a.bezierCurveTo(mx(107), my(166), mx(78), my(155), mx(70), my(140));
      a.quadraticCurveTo(mx(65), my(127), mx(68), my(112)); a.closePath();
    };
    crescent(a, headP, PAL.mouseS, -16, -10, PAL.mouse); headP(); sh(a, null, 9.5);

    const fx = CX + turn * 26;
    brows(a, fx, my(99), 1, p.brow || 'rest', 66, 0, 18);
    eye(a, fx - 66, my(113), 23, 32, { ...p, cx: fx }, 1);
    eye(a, fx + 66, my(113), 23, 32, { ...p, cx: fx }, 1);
    // cream muzzle + pink nose + whiskers
    a.beginPath(); a.ellipse(fx + 3, my(134), 23 * S, 15 * S, 0, 0, TAU); a.fillStyle = PAL.apron; a.fill();
    mouth(a, fx + 4, my(139), 34, p, .9);
    a.beginPath(); a.moveTo(fx - 26, my(126)); a.quadraticCurveTo(fx, my(120), fx + 28, my(126));
    a.quadraticCurveTo(fx + 28, my(133), fx + 2, my(135)); a.quadraticCurveTo(fx - 20, my(134), fx - 26, my(126)); a.closePath();
    sh(a, PAL.pink, 8);
    a.strokeStyle = INK; a.lineWidth = 5.5;
    for (const sx of [-1, 1]) {
      a.beginPath(); a.moveTo(fx + sx * 56, my(131)); a.lineTo(fx + sx * 108, my(125));
      a.moveTo(fx + sx * 56, my(139)); a.lineTo(fx + sx * 106, my(143)); a.stroke();
    }
    a.restore(); // end head

    if (armL[0] > UP) drawArm(-1, armL);
    if (armR[0] > UP) drawArm(1, armR);

    if (p.hold === 'bag' || p.hold === 'bagOpen') {
      a.save(); a.translate(CX, my(194));
      drawPaperBagInline(a, 1.45, { open: p.hold === 'bagOpen', steam: p.steam ?? .4 });
      a.restore();
      for (const sx of [-1, 1]) {
        a.beginPath(); a.arc(CX + sx * 52, my(192), 18, 0, TAU); sh(a, PAL.mouse, 7);
      }
    }
    a.restore();
  });
}

// ============ 3. GIRAFFE (1.6x Ada, LONG neck, chunky round bottom) ============
// Spans y=100..980 (880 px) inside CHAR so hm=.140 -> 1.60x Ada visual height!
// Params: { pose: 'stand'|'lookDown'|'holdRibbon'|'laugh'|'talk',
//   hold: 'ribbonL'|'ribbonR'|null, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR, legL, legR }
function resolveGiraffePose(p) {
  const q = { ...p };
  const presets = {
    stand:      {},
    lookDown:   { head: .22, look: [0, .7], brow: 'up' },
    holdRibbon: { armL: [1.15, .15], hold: 'ribbonL' },
    laugh:      { eyes: 'happy', mouth: 'grin', bob: -12, armR: [.85, .4] },
    talk:       { talk: .8, mouth: 'open', armR: [1.05, .35] },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawGiraffe(x, rawP = {}) {
  const p = resolveGiraffePose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.25;
    const bob = p.bob || 0;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.18, .15], armR = p.armR || [.18, .15];
    const legL = p.legL || 0, legR = p.legR || 0;
    a.lineCap = 'round'; a.lineJoin = 'round';

    const spotPoly = (cx, cy, r) => {
      a.beginPath();
      a.moveTo(cx - r, cy - r * .4); a.lineTo(cx + r * .2, cy - r * .95);
      a.lineTo(cx + r, cy - r * .1); a.lineTo(cx + r * .5, cy + r * .9);
      a.lineTo(cx - r * .7, cy + r * .7); a.closePath();
      a.fillStyle = PAL.spot; a.fill();
    };

    // short tufted tail peeking on right/left side of chunky bottom
    a.save(); a.translate(0, bob);
    a.beginPath(); a.moveTo(CX + 135, 760); a.quadraticCurveTo(CX + 188, 785, CX + 180, 845);
    a.lineWidth = 14; a.strokeStyle = INK; a.stroke(); a.lineWidth = 8; a.strokeStyle = PAL.giraffe; a.stroke();
    a.beginPath(); a.ellipse(CX + 180, 855, 16, 22, .2, 0, TAU); sh(a, PAL.giraffeHorn, 7);

    // sturdy legs
    for (const [sx, hip] of [[-1, legL], [1, legR]]) {
      a.save(); a.translate(CX + sx * 68, 825); a.rotate(-sx * hip);
      const h = GY - 825;
      a.beginPath(); rr(a, -30, 0, 60, h - 18, 22); sh(a, PAL.giraffe, 9.5);
      a.beginPath(); rr(a, -34, h - 38, 68, 38, 16); sh(a, PAL.giraffeHorn, 9);
      a.restore();
    }

    // CHUNKY ROUND BODY ("enormous bottom"!)
    const bodyP = () => {
      a.beginPath();
      a.moveTo(CX - 100, 565);
      a.bezierCurveTo(CX - 180, 625, CX - 195, 815, CX - 115, 855);
      a.quadraticCurveTo(CX, 895, CX + 115, 855);
      a.bezierCurveTo(CX + 195, 815, CX + 180, 625, CX + 100, 565);
      a.closePath();
    };
    crescent(a, bodyP, PAL.giraffeS, -18, -12, PAL.giraffe); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(CX, 745, 92, 98, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    spotPoly(CX - 108, 665, 28); spotPoly(CX + 112, 710, 30); spotPoly(CX - 95, 790, 24); spotPoly(CX + 90, 805, 22);

    // LONG NECK rising from chunky body
    const neckBaseX = CX, neckBaseY = 585;
    a.save();
    a.translate(neckBaseX, neckBaseY); a.rotate(headT * .35);
    const neckP = () => {
      a.beginPath();
      a.moveTo(-64, 15); a.quadraticCurveTo(-56, -150, -48, -285);
      a.lineTo(48, -285); a.quadraticCurveTo(56, -150, 64, 15); a.closePath();
    };
    crescent(a, neckP, PAL.giraffeS, -14, -6, PAL.giraffe); neckP(); sh(a, null, 9.5);
    spotPoly(-16, -90, 24); spotPoly(18, -175, 22); spotPoly(-10, -245, 19);

    // arms at shoulders
    const drawArm = (sx, [sA, eA]) => {
      a.save(); a.translate(sx * 112, 20); a.rotate(-sx * sA);
      const ap = () => {
        a.beginPath(); a.moveTo(-sx * 22, -10); a.quadraticCurveTo(sx * 36, 12, sx * 36, 95);
        a.quadraticCurveTo(sx * 32, 165, -sx * 6, 168); a.quadraticCurveTo(-sx * 36, 155, -sx * 26, 85); a.closePath();
      };
      crescent(a, ap, PAL.giraffeS, -12, -8, PAL.giraffe); ap(); sh(a, null, 9);
      if ((sx < 0 && p.hold === 'ribbonL') || (sx > 0 && p.hold === 'ribbonR')) {
        a.save(); a.translate(0, 160); a.rotate(sx * sA);
        rr(a, -18, -10, 64, 20, 8); sh(a, PAL.ribbon, 6);
        a.restore();
      }
      a.restore();
    };
    drawArm(-1, armL);
    drawArm(1, armR);

    // HEAD matching Giraffe.svg
    a.translate(0, -315); a.rotate(headT * .65);
    for (const sx of [-1, 1]) {
      // sideways ears
      const ep = () => {
        a.beginPath(); a.moveTo(sx * 32 * S, -14 * S);
        a.quadraticCurveTo(sx * 60 * S, -39 * S, sx * 74 * S, -26 * S);
        a.quadraticCurveTo(sx * 67 * S, -1 * S, sx * 36 * S, 2 * S); a.closePath();
      };
      crescent(a, ep, PAL.giraffeS, -10, -6, PAL.giraffe); ep(); sh(a, null, 9);
      // ossicone horn
      a.beginPath(); a.moveTo(sx * 21 * S, -19 * S); a.lineTo(sx * 29 * S, -50 * S);
      a.lineWidth = 22; a.strokeStyle = INK; a.stroke();
      a.beginPath(); a.arc(sx * 29 * S, -52 * S, 6.2 * S, 0, TAU); sh(a, PAL.giraffeHorn, 9);
    }
    const headP = () => {
      a.beginPath();
      a.moveTo(-52 * S, 14 * S);
      a.bezierCurveTo(-53 * S, -11 * S, -35 * S, -33 * S, -7 * S, -34 * S);
      a.bezierCurveTo(24 * S, -38 * S, 50 * S, -22 * S, 55 * S, 6 * S);
      a.bezierCurveTo(63 * S, 36 * S, 41 * S, 55 * S, 14 * S, 61 * S);
      a.bezierCurveTo(-13 * S, 68 * S, -42 * S, 57 * S, -50 * S, 42 * S);
      a.quadraticCurveTo(-55 * S, 29 * S, -52 * S, 14 * S); a.closePath();
    };
    crescent(a, headP, PAL.giraffeS, -16, -10, PAL.giraffe); headP(); sh(a, null, 9.5);
    // cheek spots
    a.fillStyle = PAL.spot;
    a.beginPath(); a.ellipse(-40 * S, 20 * S, 15, 22, 0, 0, TAU); a.fill();
    a.beginPath(); a.ellipse(39 * S, -6 * S, 15, 19, 0, 0, TAU); a.fill();

    const fx = turn * 26;
    brows(a, fx, 0, 1, p.brow || 'rest', 64, 0, 18);
    eye(a, fx - 64, 15 * S, 22, 31, { ...p, cx: fx }, 1);
    eye(a, fx + 64, 15 * S, 22, 31, { ...p, cx: fx }, 1);
    // cream snout + nostrils + mouth
    a.beginPath(); a.ellipse(fx + 2, 36 * S, 31 * S, 17 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(fx + sx * 12 * S, 33 * S, 9, 7, 0, 0, TAU); a.fillStyle = INK; a.fill();
    }
    mouth(a, fx + 4, 42 * S, 36, p, .9);

    a.restore(); // end neck+head
    a.restore(); // end bob
  });
}

// ============ 4. TOAD (0.55x Ada, teal little coat + ONE big round BROWN BUTTON) ============
// Params: { pose: 'stand'|'sitBasket'|'moveBasket'|'holdRibbon'|'catchBag'|'laugh',
//   hold: 'basket'|'basketSide'|'ribbonL'|'ribbonR'|'bag'|null, sit, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR }
function resolveToadPose(p) {
  const q = { ...p };
  const presets = {
    stand:      {},
    sitBasket:  { sit: 1, hold: 'basket', armL: [.55, .65], armR: [.55, .65] },
    moveBasket: { sit: 1, hold: 'basketSide', armR: [1.25, .25], look: [.6, .2] },
    holdRibbon: { armR: [1.15, .15], hold: 'ribbonR' },
    catchBag:   { armL: [1.45, .15], armR: [1.45, .15], eyes: 'wide', brow: 'up', mouth: 'o' },
    laugh:      { eyes: 'happy', mouth: 'grin', bob: -10 },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawToad(x, rawP = {}) {
  const p = resolveToadPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.75;
    const tx = u => CX + (u - 120) * S;
    const ty = v => GY + (v - 241) * S;
    const bob = p.bob || 0, sit = p.sit ? 1 : 0;
    const yDrop = bob + sit * 44;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.2, .15], armR = p.armR || [.2, .15];
    a.lineCap = 'round'; a.lineJoin = 'round';

    // toad legs
    for (const sx of [-1, 1]) {
      a.save();
      const lx = tx(120 + sx * 26), ly = ty(198) + yDrop * .45;
      a.translate(lx, ly);
      if (sit) {
        a.rotate(-sx * .5);
        a.beginPath(); a.ellipse(sx * 24, 24, 38, 24, sx * .2, 0, TAU); sh(a, PAL.toad, 9.5);
        a.beginPath(); a.ellipse(sx * 34, 46, 48, 22, 0, 0, TAU); sh(a, PAL.toad, 9.5);
      } else {
        const footY = GY - ly;
        a.beginPath();
        a.moveTo(-sx * 24, -10); a.lineTo(sx * 24, -10); a.lineTo(sx * 30, footY - 16);
        a.quadraticCurveTo(sx * 34, footY + 6, -sx * 30, footY + 6);
        a.quadraticCurveTo(-sx * 54, footY, -sx * 40, footY - 22); a.closePath();
        sh(a, PAL.toad, 9.5);
      }
      a.restore();
    }

    a.save(); a.translate(0, yDrop);

    // body + TEAL COAT + ONE BIG ROUND BROWN BUTTON (story clue!)
    const bodyP = () => {
      a.beginPath();
      a.moveTo(tx(82), ty(143));
      a.bezierCurveTo(tx(60), ty(157), tx(57), ty(195), tx(74), ty(210));
      a.bezierCurveTo(tx(88), ty(228), tx(152), ty(230), tx(168), ty(210));
      a.bezierCurveTo(tx(183), ty(193), tx(172), ty(155), tx(151), ty(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.toadS, -16, -10, PAL.toad); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(tx(121), ty(189), 28 * S, 27 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // Teal coat with neat collar lapels and front seam
    const coatP = () => {
      a.beginPath();
      a.moveTo(tx(86), ty(148));
      a.quadraticCurveTo(tx(120), ty(158), tx(154), ty(148));
      a.bezierCurveTo(tx(168), ty(172), tx(168), ty(198), tx(156), ty(212));
      a.quadraticCurveTo(tx(120), ty(222), tx(84), ty(212));
      a.bezierCurveTo(tx(72), ty(198), tx(72), ty(172), tx(86), ty(148));
      a.closePath();
    };
    crescent(a, coatP, PAL.coatS, -14, -8, PAL.coat); coatP(); sh(a, null, 9.5);
    // lapels & centre button line
    a.beginPath();
    a.moveTo(tx(102), ty(149)); a.lineTo(tx(120), ty(168)); a.lineTo(tx(138), ty(149));
    a.moveTo(tx(120), ty(168)); a.lineTo(tx(120), ty(216));
    a.lineWidth = 6.5; a.strokeStyle = PAL.coatS; a.stroke();
    // THE BIG ROUND BROWN BUTTON right on the front!
    const bx = tx(120), by = ty(186);
    const btnP = () => { a.beginPath(); a.arc(bx, by, 10.5 * S, 0, TAU); };
    crescent(a, btnP, PAL.buttonS, -8, -6, PAL.button); btnP(); sh(a, null, 8.5);
    a.strokeStyle = PAL.cream; a.lineWidth = 5;
    a.beginPath(); a.moveTo(bx - 10, by - 10); a.lineTo(bx + 10, by + 10);
    a.moveTo(bx + 10, by - 10); a.lineTo(bx - 10, by + 10); a.stroke();

    // arms
    const drawArm = (sx, [sA, eA]) => {
      a.save(); a.translate(tx(120 + sx * 42), ty(156)); a.rotate(-sx * sA);
      if (Math.abs(eA) < .28) {
        const ap = () => {
          a.beginPath(); a.moveTo(-sx * 22, -10); a.quadraticCurveTo(sx * 36, 4, sx * 38, 78);
          a.quadraticCurveTo(sx * 34, 144, -sx * 4, 146); a.quadraticCurveTo(-sx * 36, 134, -sx * 26, 74); a.closePath();
        };
        crescent(a, ap, PAL.toadS, -12, -8, PAL.toad); ap(); sh(a, null, 9);
        if ((sx < 0 && p.hold === 'ribbonL') || (sx > 0 && p.hold === 'ribbonR')) {
          a.save(); a.translate(0, 138); a.rotate(sx * sA); rr(a, -16, -8, 54, 18, 7); sh(a, PAL.ribbon, 5.5); a.restore();
        }
        if (sx > 0 && p.hold === 'basketSide') {
          a.save(); a.translate(0, 144); a.rotate(sx * sA); drawBasketInline(a, 1.55); a.restore();
        }
      } else {
        rr(a, -22, -10, 44, 80, 22); sh(a, PAL.toad, 9);
        a.translate(0, 64); a.rotate(-sx * eA);
        rr(a, -20, -10, 40, 66, 20); sh(a, PAL.toad, 9);
      }
      a.restore();
    };
    drawArm(-1, armL);
    drawArm(1, armR);

    // head
    a.save();
    a.translate(CX, ty(142)); a.rotate(headT); a.translate(-CX, -ty(142));
    for (const sx of [-1, 1]) {
      const bp = () => { a.beginPath(); a.ellipse(tx(120 + sx * 25) + turn * 14, ty(91), 22 * S, 23 * S, 0, 0, TAU); };
      crescent(a, bp, PAL.toadS, -14, -8, PAL.toad); bp(); sh(a, null, 9.5);
    }
    const faceP = () => {
      a.beginPath();
      a.moveTo(tx(71), ty(109));
      a.quadraticCurveTo(tx(75), ty(91), tx(100), ty(94));
      a.quadraticCurveTo(tx(118), ty(91), tx(135), ty(91));
      a.quadraticCurveTo(tx(161), ty(89), tx(172), ty(108));
      a.quadraticCurveTo(tx(187), ty(134), tx(161), ty(150));
      a.quadraticCurveTo(tx(120), ty(172), tx(79), ty(148));
      a.quadraticCurveTo(tx(61), ty(132), tx(71), ty(109)); a.closePath();
    };
    crescent(a, faceP, PAL.toadS, -16, -10, PAL.toad); faceP(); sh(a, null, 9.5);
    const fx = CX + turn * 26;
    brows(a, fx, ty(79), 1, p.brow || 'rest', 82, 0, 18);
    eye(a, fx - 24 * S, ty(93), 24, 33, { ...p, cx: fx }, 1);
    eye(a, fx + 24 * S, ty(93), 24, 33, { ...p, cx: fx }, 1);
    mouth(a, fx + 4, ty(136), 48, p, 1);
    a.restore();

    if (p.hold === 'basket') {
      a.save(); a.translate(CX, ty(196)); drawBasketInline(a, 1.8); a.restore();
      for (const sx of [-1, 1]) { a.beginPath(); a.arc(CX + sx * 68, ty(192), 20, 0, TAU); sh(a, PAL.toad, 7); }
    } else if (p.hold === 'bag') {
      a.save(); a.translate(CX, ty(178)); drawPaperBagInline(a, 1.5, { steam: .4 }); a.restore();
    }
    a.restore();
  });
}

// ============ 5. OWL (0.55x Ada, round cushion on head / behind back) ============
// Params: { pose: 'stand'|'sit'|'cushionHead'|'cushionBack'|'laugh',
//   cushion: 'head'|'back'|null, sit, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR }
function resolveOwlPose(p) {
  const q = { ...p };
  const presets = {
    stand:       {},
    sit:         { sit: 1 },
    cushionHead: { sit: 1, cushion: 'head', armL: [.85, .1], armR: [.85, .1], brow: 'up' },
    cushionBack: { sit: 1, cushion: 'back', eyes: 'happy', mouth: 'grin' },
    laugh:       { eyes: 'happy', mouth: 'grin', armL: [1.1, .2], armR: [1.1, .2], bob: -10 },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawOwl(x, rawP = {}) {
  const p = resolveOwlPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.73;
    const ox = u => CX + (u - 120) * S;
    const oy = v => GY + (v - 237) * S;
    const bob = p.bob || 0, sit = p.sit ? 1 : 0, yDrop = bob + sit * 36;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.15, .1], armR = p.armR || [.15, .1];
    a.lineCap = 'round'; a.lineJoin = 'round';

    // cushion behind back (if cushion === 'back') — wide enough to peek clearly past wings!
    if (p.cushion === 'back') {
      a.save(); a.translate(CX, oy(182) + yDrop); a.scale(2.55, 2.55);
      const cp = () => { a.beginPath(); a.ellipse(0, 0, 92, 52, 0, 0, TAU); };
      crescent(a, cp, PAL.cushionS, -10, -8, PAL.cushion); cp(); sh(a, null, 6);
      a.strokeStyle = PAL.cushionTeal; a.lineWidth = 7;
      a.beginPath(); a.moveTo(-78, 0); a.quadraticCurveTo(0, 14, 78, 0); a.stroke();
      for (const sx of [-1, 1]) { a.beginPath(); a.arc(sx * 90, 0, 8, 0, TAU); sh(a, PAL.gold, 3.5); }
      a.restore();
    }

    // 3-toed orange bird feet
    for (const sx of [-1, 1]) {
      const fx = ox(120 + sx * 25), fy = sit ? GY - 14 : GY - 4;
      a.strokeStyle = INK; a.lineWidth = 22;
      a.beginPath(); a.moveTo(fx, oy(202) + yDrop * .5); a.lineTo(fx, fy - 18);
      a.moveTo(fx, fy - 18); a.lineTo(fx - 28, fy);
      a.moveTo(fx, fy - 18); a.lineTo(fx, fy + 4);
      a.moveTo(fx, fy - 18); a.lineTo(fx + 28, fy); a.stroke();
      a.strokeStyle = PAL.beak; a.lineWidth = 11; a.stroke();
    }

    a.save(); a.translate(0, yDrop);

    // body + cream belly
    const bodyP = () => {
      a.beginPath();
      a.moveTo(ox(84), oy(143));
      a.bezierCurveTo(ox(63), oy(157), ox(59), oy(195), ox(76), oy(210));
      a.bezierCurveTo(ox(89), oy(227), ox(150), oy(230), ox(166), oy(210));
      a.bezierCurveTo(ox(181), oy(193), ox(170), oy(155), ox(149), oy(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.owlS, -16, -10, PAL.owl); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(ox(122), oy(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // teardrop feather wings
    for (const [sx, [sA]] of [[-1, armL], [1, armR]]) {
      a.save();
      a.translate(ox(120 + sx * 38), oy(154)); a.rotate(-sx * sA);
      const wp = () => {
        a.beginPath();
        a.moveTo(0, 0); a.quadraticCurveTo(sx * 38, 0, sx * 42, 145);
        a.quadraticCurveTo(-sx * 8, 138, -sx * 24, 72); a.quadraticCurveTo(-sx * 32, 32, 0, 0);
        a.closePath();
      };
      crescent(a, wp, PAL.owlS, -12, -8, PAL.owl); wp(); sh(a, null, 9.5);
      a.beginPath(); a.moveTo(sx * 24, 96); a.lineTo(sx * 8, 56); a.lineWidth = 5; a.strokeStyle = PAL.owlS; a.stroke();
      a.restore();
    }

    // head
    a.save();
    a.translate(CX, oy(142)); a.rotate(headT); a.translate(-CX, -oy(142));
    const headP = () => {
      a.beginPath();
      a.moveTo(ox(68), oy(112));
      a.bezierCurveTo(ox(67), oy(87), ox(85), oy(65), ox(113), oy(64));
      a.bezierCurveTo(ox(144), oy(60), ox(170), oy(76), ox(175), oy(104));
      a.bezierCurveTo(ox(183), oy(134), ox(161), oy(153), ox(134), oy(159));
      a.bezierCurveTo(ox(107), oy(166), ox(78), oy(155), ox(70), oy(140));
      a.quadraticCurveTo(ox(65), oy(127), ox(68), oy(112)); a.closePath();
    };
    crescent(a, headP, PAL.owlS, -16, -10, PAL.owl); headP(); sh(a, null, 9.5);
    // triangular ear tufts
    for (const sx of [-1, 1]) {
      const tp = () => {
        a.beginPath(); a.moveTo(ox(120 + sx * 46), oy(91)); a.lineTo(ox(120 + sx * 52), oy(65));
        a.lineTo(ox(120 + sx * 24), oy(82)); a.closePath();
      };
      crescent(a, tp, PAL.owlS, -8, -6, PAL.owl); tp(); sh(a, null, 9);
    }
    const fx = CX + turn * 26;
    for (const sx of [-1, 1]) {
      a.beginPath(); a.ellipse(fx + sx * 21 * S, oy(111), 22 * S, 23 * S, 0, 0, TAU);
      a.fillStyle = PAL.cream; a.fill();
    }
    brows(a, fx, oy(99), 1, p.brow || 'rest', 66, 0, 18);
    eye(a, fx - 66, oy(113), 23, 32, { ...p, cx: fx }, 1);
    eye(a, fx + 66, oy(113), 23, 32, { ...p, cx: fx }, 1);
    // orange owl beak (opens when talking/laughing)
    const openB = (p.talk || 0) > .08 || p.mouth === 'open' || p.mouth === 'grin';
    a.beginPath();
    a.moveTo(fx - 34, oy(124)); a.quadraticCurveTo(fx + 2, oy(118), fx + 40, oy(125));
    a.lineTo(fx + 4, oy(openB ? 148 : 138)); a.closePath();
    sh(a, PAL.beak, 9);
    if (openB) {
      a.beginPath(); a.ellipse(fx + 3, oy(135), 16, 12, 0, 0, TAU); sh(a, PAL.mouthIn, 5);
    }

    // Cushion balanced on top of Owl's head!
    if (p.cushion === 'head') {
      a.save(); a.translate(CX, oy(52)); drawCushionInline(a, 2.2); a.restore();
    }
    a.restore(); // end head
    a.restore();
  });
}

// ============ 6. HEDGEHOG (0.36x Ada, young boy) ============
// Params: { pose: 'stand'|'shuffle'|'talk'|'lookUp', head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR, legL, legR }
function resolveHedgehogPose(p) {
  const q = { ...p };
  const presets = {
    stand:   {},
    shuffle: { legL: .34, legR: -.28, armL: [-.25, .1], armR: [.35, .1], bob: -7 },
    talk:    { talk: .8, mouth: 'open', armR: [1.05, .35], brow: 'up' },
    lookUp:  { head: -.25, look: [0, -.75], brow: 'up', mouth: 'o' },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawHedgehog(x, rawP = {}) {
  const p = resolveHedgehogPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.385;
    const hx = u => CX + (u - 120) * S;
    const hy = v => GY + (v - 241) * S;
    const bob = p.bob || 0, headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.2, .15], armR = p.armR || [.2, .15];
    const legL = p.legL || 0, legR = p.legR || 0;
    a.lineCap = 'round'; a.lineJoin = 'round';

    a.save(); a.translate(0, bob * .5);
    // spiky quill halo behind head & body (exact Hedgehog.svg silhouette)
    const qPts = [
      [53, 186], [43, 164], [51, 158], [36, 139], [49, 136], [39, 115], [51, 117], [48, 94],
      [60, 99], [62, 75], [73, 82], [80, 58], [91, 69], [105, 50], [114, 65], [134, 49],
      [138, 66], [158, 58], [157, 75], [179, 71], [176, 94], [194, 94], [185, 112], [200, 124],
      [189, 140], [201, 152], [188, 166], [190, 185],
    ];
    const qp = () => {
      a.beginPath(); a.moveTo(hx(qPts[0][0]), hy(qPts[0][1]));
      for (let i = 1; i < qPts.length; i++) a.lineTo(hx(qPts[i][0]), hy(qPts[i][1]));
      a.closePath();
    };
    crescent(a, qp, PAL.quillS, -14, -10, PAL.quill); qp(); sh(a, null, 9.5);
    a.restore();

    // legs
    for (const [sx, hip] of [[-1, legL], [1, legR]]) {
      a.save();
      const lx = hx(120 + sx * 24), ly = hy(198) + bob * .4;
      a.translate(lx, ly); a.rotate(-sx * hip);
      const footY = GY - ly;
      a.beginPath(); a.moveTo(-sx * 24, -8); a.lineTo(sx * 24, -8); a.lineTo(sx * 28, footY - 16);
      a.quadraticCurveTo(sx * 32, footY + 6, -sx * 30, footY + 6);
      a.quadraticCurveTo(-sx * 52, footY, -sx * 38, footY - 22); a.closePath();
      sh(a, PAL.hedge, 9.5);
      a.restore();
    }

    a.save(); a.translate(0, bob);
    // body + cream belly
    const bodyP = () => {
      a.beginPath();
      a.moveTo(hx(84), hy(143));
      a.bezierCurveTo(hx(63), hy(157), hx(59), hy(195), hx(76), hy(210));
      a.bezierCurveTo(hx(89), hy(227), hx(150), hy(230), hx(166), hy(210));
      a.bezierCurveTo(hx(181), hy(193), hx(170), hy(155), hx(149), hy(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.hedgeS, -16, -10, PAL.hedge); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(hx(122), hy(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // arms
    for (const [sx, [sA]] of [[-1, armL], [1, armR]]) {
      a.save(); a.translate(hx(120 + sx * 38), hy(156)); a.rotate(-sx * sA);
      const ap = () => {
        a.beginPath(); a.moveTo(-sx * 20, -10); a.quadraticCurveTo(sx * 34, 4, sx * 36, 72);
        a.quadraticCurveTo(sx * 32, 134, -sx * 4, 136); a.quadraticCurveTo(-sx * 34, 126, -sx * 24, 68); a.closePath();
      };
      crescent(a, ap, PAL.hedgeS, -12, -8, PAL.hedge); ap(); sh(a, null, 9);
      a.restore();
    }

    // head
    a.save();
    a.translate(CX, hy(142)); a.rotate(headT); a.translate(-CX, -hy(142));
    const headP = () => {
      a.beginPath();
      a.moveTo(hx(68), hy(112));
      a.bezierCurveTo(hx(67), hy(87), hx(85), hy(65), hx(113), hy(64));
      a.bezierCurveTo(hx(144), hy(60), hx(170), hy(76), hx(175), hy(104));
      a.bezierCurveTo(hx(183), hy(134), hx(161), hy(153), hx(134), hy(159));
      a.bezierCurveTo(hx(107), hy(166), hx(78), hy(155), hx(70), hy(140));
      a.quadraticCurveTo(hx(65), hy(127), hx(68), hy(112)); a.closePath();
    };
    crescent(a, headP, PAL.hedgeS, -16, -10, PAL.hedge); headP(); sh(a, null, 9.5);
    const fx = CX + turn * 26;
    brows(a, fx, hy(99), 1, p.brow || 'rest', 66, 0, 18);
    eye(a, fx - 66, hy(113), 23, 32, { ...p, cx: fx }, 1);
    eye(a, fx + 66, hy(113), 23, 32, { ...p, cx: fx }, 1);
    a.beginPath(); a.ellipse(fx + 3, hy(134), 23 * S, 15 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    mouth(a, fx + 4, hy(139), 34, p, .9);
    a.beginPath(); a.moveTo(fx - 26, hy(126)); a.quadraticCurveTo(fx, hy(120), fx + 28, hy(126));
    a.quadraticCurveTo(fx + 28, hy(133), fx + 2, hy(135)); a.quadraticCurveTo(fx - 20, hy(134), fx - 26, hy(126)); a.closePath();
    sh(a, INK, 7);
    a.restore();
    a.restore();
  });
}

// ============ 7. DUCKLING x2 (0.30x Ada, variant 0 plain / 1 blue cap) ============
// Params: { pose: 'stand'|'march'|'laugh', variant: 0|1, cap: bool, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR, legL, legR }
function resolveDuckPose(p) {
  const q = { ...p };
  const presets = {
    stand: {},
    march: { legL: .48, legR: -.42, armL: [-.4, .1], armR: [.4, .1], bob: -10, brow: 'up' },
    laugh: { eyes: 'happy', mouth: 'grin', armL: [1.1, .1], armR: [1.1, .1], bob: -10 },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawDuckling(x, rawP = {}) {
  const p = resolveDuckPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.71;
    const dx = u => CX + (u - 120) * S;
    const dy = v => GY + (v - 237) * S;
    const bob = p.bob || 0, headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    const armL = p.armL || [.15, .1], armR = p.armR || [.15, .1];
    const legL = p.legL || 0, legR = p.legR || 0;
    const hasCap = p.cap ?? (p.variant === 1);
    a.lineCap = 'round'; a.lineJoin = 'round';

    // feet
    for (const [sx, hip] of [[-1, legL], [1, legR]]) {
      a.save();
      const fx = dx(120 + sx * 25), fy = dy(202) + bob * .4;
      a.translate(fx, fy); a.rotate(-sx * hip);
      const footY = GY - fy;
      a.strokeStyle = INK; a.lineWidth = 22;
      a.beginPath(); a.moveTo(0, 0); a.lineTo(0, footY - 18);
      a.moveTo(0, footY - 18); a.lineTo(-26, footY);
      a.moveTo(0, footY - 18); a.lineTo(0, footY + 4);
      a.moveTo(0, footY - 18); a.lineTo(26, footY); a.stroke();
      a.strokeStyle = PAL.beak; a.lineWidth = 11; a.stroke();
      a.restore();
    }

    a.save(); a.translate(0, bob);
    // body + cream belly
    const bodyP = () => {
      a.beginPath();
      a.moveTo(dx(84), dy(143));
      a.bezierCurveTo(dx(63), dy(157), dx(59), dy(195), dx(76), dy(210));
      a.bezierCurveTo(dx(89), dy(227), dx(150), dy(230), dx(166), dy(210));
      a.bezierCurveTo(dx(181), dy(193), dx(170), dy(155), dx(149), dy(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.duckS, -16, -10, PAL.duck); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(dx(122), dy(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // wings
    for (const [sx, [sA]] of [[-1, armL], [1, armR]]) {
      a.save(); a.translate(dx(120 + sx * 38), dy(154)); a.rotate(-sx * sA);
      const wp = () => {
        a.beginPath();
        a.moveTo(0, 0); a.quadraticCurveTo(sx * 38, 0, sx * 42, 145);
        a.quadraticCurveTo(-sx * 8, 138, -sx * 24, 72); a.quadraticCurveTo(-sx * 32, 32, 0, 0); a.closePath();
      };
      crescent(a, wp, PAL.duckS, -12, -8, PAL.duck); wp(); sh(a, null, 9.5);
      a.restore();
    }

    // head
    a.save();
    a.translate(CX, dy(142)); a.rotate(headT); a.translate(-CX, -dy(142));
    const headP = () => {
      a.beginPath();
      a.moveTo(dx(68), dy(112));
      a.bezierCurveTo(dx(67), dy(87), dx(85), dy(65), dx(113), dy(64));
      a.bezierCurveTo(dx(144), dy(60), dx(170), dy(76), dx(175), dy(104));
      a.bezierCurveTo(dx(183), dy(134), dx(161), dy(153), dx(134), dy(159));
      a.bezierCurveTo(dx(107), dy(166), dx(78), dy(155), dx(70), dy(140));
      a.quadraticCurveTo(dx(65), dy(127), dx(68), dy(112)); a.closePath();
    };
    crescent(a, headP, PAL.duckS, -16, -10, PAL.duck); headP(); sh(a, null, 9.5);

    const fx = CX + turn * 26;
    brows(a, fx, dy(99), 1, p.brow || 'rest', 66, 0, 18);
    eye(a, fx - 66, dy(113), 23, 32, { ...p, cx: fx }, 1);
    eye(a, fx + 66, dy(113), 23, 32, { ...p, cx: fx }, 1);

    // wide orange duck bill (opens when laughing/talking)
    const openBill = (p.talk || 0) > .08 || p.mouth === 'open' || p.mouth === 'grin';
    a.beginPath();
    a.moveTo(fx - 46, dy(124)); a.quadraticCurveTo(fx, dy(118), fx + 40, dy(124));
    a.quadraticCurveTo(fx + 96, dy(124), fx + 108, dy(129));
    a.quadraticCurveTo(fx + 92, dy(139), fx + 15, dy(138));
    a.quadraticCurveTo(fx - 42, dy(138), fx - 72, dy(131)); a.closePath();
    sh(a, PAL.beak, 9);
    if (openBill) {
      a.beginPath(); a.ellipse(fx + 14, dy(136), 36, 14, 0, 0, TAU); sh(a, PAL.mouthIn, 5.5);
    }

    // Tiny blue cap for Duckling 2 (or cute head tuft for Duckling 1)
    if (hasCap) {
      a.save(); a.translate(CX + 18, dy(64)); a.rotate(.14);
      const cp = () => {
        a.beginPath(); a.arc(0, 0, 62, Math.PI, 0); a.closePath();
      };
      crescent(a, cp, PAL.duckCapS, -8, -8, PAL.duckCap); cp(); sh(a, null, 8.5);
      // cap brim
      a.beginPath(); a.ellipse(46, 2, 46, 14, .08, 0, TAU); sh(a, PAL.duckCapS, 8);
      a.beginPath(); a.arc(0, -64, 12, 0, TAU); sh(a, PAL.gold, 6);
      a.restore();
    } else {
      // cute head feather curl
      a.beginPath(); a.moveTo(CX - 8, dy(64));
      a.quadraticCurveTo(CX - 18, dy(44), CX + 12, dy(46));
      a.quadraticCurveTo(CX + 2, dy(58), CX + 10, dy(64)); a.closePath();
      sh(a, PAL.duck, 8);
    }

    a.restore();
    a.restore();
  });
}

// ============ 8. FROG (TINY ~0.18x Ada, bright light green) ============
// Params: { pose: 'sit'|'bounce'|'bounceCrouch'|'bounceAir'|'bounceLand'|'laugh'|'holdDaisy',
//   bounce: 'crouch'|'air'|'land'|0..1, hold: 'daisy'|null, sit, head, turn, bob, eyes, blink, look, brow, mouth, talk, armL, armR }
function resolveFrogPose(p) {
  const q = { ...p };
  const presets = {
    sit:          { sit: 1, armL: [.2, .25], armR: [.2, .25] },
    bounceCrouch: { bounce: 'crouch', eyes: 'wide', brow: 'up' },
    bounceAir:    { bounce: 'air', eyes: 'happy', mouth: 'grin', brow: 'up' },
    bounceLand:   { bounce: 'land', eyes: 'open', mouth: 'open', brow: 'up' },
    laugh:        { eyes: 'happy', mouth: 'grin', bob: -12 },
    holdDaisy:    { armR: [1.35, .1], hold: 'daisy', eyes: 'happy', mouth: 'grin' },
  };
  return { ...(presets[p.pose] || {}), ...q };
}

export function drawFrog(x, rawP = {}) {
  const p = resolveFrogPose(rawP);
  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.75;
    const fx0 = u => CX + (u - 120) * S;
    const fy0 = v => GY + (v - 241) * S;
    let bMode = p.bounce;
    if (typeof bMode === 'number') {
      bMode = bMode < .25 ? 'crouch' : bMode < .75 ? 'air' : 'land';
    }
    let sxS = 1, syS = 1, yLift = 0;
    let armL = p.armL || [.18, .12], armR = p.armR || [.18, .12];
    if (bMode === 'crouch') { sxS = 1.14; syS = .82; yLift = 48; armL = [-.5, .2]; armR = [-.5, .2]; }
    else if (bMode === 'air') { sxS = .90; syS = 1.14; yLift = -130; armL = [2.3, .2]; armR = [2.3, .2]; }
    else if (bMode === 'land') { sxS = 1.08; syS = .88; yLift = 26; armL = [.85, .3]; armR = [.85, .3]; }

    const sit = p.sit ? 1 : 0, bob = p.bob || 0;
    const yDrop = bob + sit * 42 + yLift;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    a.lineCap = 'round'; a.lineJoin = 'round';

    a.save();
    a.translate(CX, GY); a.scale(sxS, syS); a.translate(-CX, -GY);

    // frog legs
    for (const sx of [-1, 1]) {
      a.save();
      const lx = fx0(120 + sx * 25), ly = fy0(198) + yDrop * .45;
      a.translate(lx, ly);
      if (sit || bMode === 'crouch') {
        a.rotate(-sx * .52);
        a.beginPath(); a.ellipse(sx * 24, 24, 38, 24, sx * .2, 0, TAU); sh(a, PAL.frog, 9.5);
        a.beginPath(); a.ellipse(sx * 34, 46, 48, 22, 0, 0, TAU); sh(a, PAL.frog, 9.5);
      } else {
        const footY = bMode === 'air' ? 140 : GY - ly;
        a.beginPath();
        a.moveTo(-sx * 24, -10); a.lineTo(sx * 24, -10); a.lineTo(sx * 30, footY - 16);
        a.quadraticCurveTo(sx * 34, footY + 6, -sx * 30, footY + 6);
        a.quadraticCurveTo(-sx * 54, footY, -sx * 40, footY - 22); a.closePath();
        sh(a, PAL.frog, 9.5);
      }
      a.restore();
    }

    a.save(); a.translate(0, yDrop);
    const bodyP = () => {
      a.beginPath();
      a.moveTo(fx0(84), fy0(143));
      a.bezierCurveTo(fx0(63), fy0(157), fx0(59), fy0(195), fx0(76), fy0(210));
      a.bezierCurveTo(fx0(89), fy0(227), fx0(150), fy0(230), fx0(166), fy0(210));
      a.bezierCurveTo(fx0(181), fy0(193), fx0(170), fy0(155), fx0(149), fy0(143));
      a.closePath();
    };
    crescent(a, bodyP, PAL.frogS, -16, -10, PAL.frog); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(fx0(122), fy0(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // arms
    for (const [sx, [sA]] of [[-1, armL], [1, armR]]) {
      a.save(); a.translate(fx0(120 + sx * 38), fy0(156)); a.rotate(-sx * sA);
      const ap = () => {
        a.beginPath(); a.moveTo(-sx * 20, -10); a.quadraticCurveTo(sx * 34, 4, sx * 36, 72);
        a.quadraticCurveTo(sx * 32, 134, -sx * 4, 136); a.quadraticCurveTo(-sx * 34, 126, -sx * 24, 68); a.closePath();
      };
      crescent(a, ap, PAL.frogS, -12, -8, PAL.frog); ap(); sh(a, null, 9);
      if (sx > 0 && p.hold === 'daisy') {
        a.save(); a.translate(0, 128); a.rotate(sx * sA); drawDaisyInline(a, 1.5); a.restore();
      }
      a.restore();
    }

    // head
    a.save();
    a.translate(CX, fy0(142)); a.rotate(headT); a.translate(-CX, -fy0(142));
    for (const sx of [-1, 1]) {
      const bp = () => { a.beginPath(); a.ellipse(fx0(120 + sx * 25) + turn * 14, fy0(91), 22 * S, 23 * S, 0, 0, TAU); };
      crescent(a, bp, PAL.frogS, -14, -8, PAL.frog); bp(); sh(a, null, 9.5);
    }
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
    crescent(a, faceP, PAL.frogS, -16, -10, PAL.frog); faceP(); sh(a, null, 9.5);
    const fx = CX + turn * 26;
    brows(a, fx, fy0(79), 1, p.brow || 'rest', 82, 0, 18);
    eye(a, fx - 24 * S, fy0(93), 24, 33, { ...p, cx: fx }, 1);
    eye(a, fx + 24 * S, fy0(93), 24, 33, { ...p, cx: fx }, 1);
    mouth(a, fx + 4, fy0(136), 46, p, 1);
    a.restore();
    a.restore();
    a.restore();
  });
}

// ============ 9. LANTERN-BEARER MICE (0.30x Ada, drawn many times) ============
// Params: { walk (0..1 stepped), holdPole (bool), variant (0..3), scratchNose (bool), stretchUp (bool),
//   poleLen (px, optional), head, turn, bob, eyes, blink, look, brow, mouth, talk }
export function drawLanternBearer(x, rawP = {}) {
  const p = { ...rawP };
  if (p.pose === 'scratchNose') p.scratchNose = true;
  if (p.pose === 'stretchUp') p.stretchUp = true;

  finish(x, CHAR.W, CHAR.H, a => {
    const S = 3.385;
    const lx = u => CX + (u - 120) * S;
    const ly = v => GY + (v - 241) * S;
    const vIdx = ((p.variant || 0) % 4 + 4) % 4;
    const fur = PAL.bearerFur[vIdx], furS = PAL.bearerFurS[vIdx];
    const scarf = PAL.scarfs[vIdx], scarfS = PAL.scarfS[vIdx];
    const walk = p.walk || 0;
    const stepA = Math.sin(walk * TAU) * .42;
    const bob = (p.bob || 0) - Math.abs(Math.sin(walk * TAU)) * 12;
    const yLift = p.stretchUp ? -62 : 0;
    const headT = p.head || 0, turn = clamp(p.turn || 0, -1, 1);
    a.lineCap = 'round'; a.lineJoin = 'round';

    // curly pink tail
    a.save(); a.translate(0, bob + yLift);
    a.beginPath();
    a.moveTo(lx(155), ly(202)); a.bezierCurveTo(lx(213), ly(225), lx(219), ly(181), lx(198), ly(185));
    a.bezierCurveTo(lx(188), ly(187), lx(194), ly(197), lx(200), ly(192));
    a.lineWidth = 25; a.strokeStyle = INK; a.stroke();
    a.lineWidth = 13; a.strokeStyle = PAL.pink; a.stroke();
    a.restore();

    // walking legs
    for (const [sx, hip] of [[-1, stepA], [1, -stepA]]) {
      a.save();
      const px = lx(120 + sx * 24), py = ly(198) + bob * .4 + yLift;
      a.translate(px, py); a.rotate(-sx * hip);
      const footY = GY - py;
      a.beginPath(); a.moveTo(-sx * 24, -8); a.lineTo(sx * 24, -8); a.lineTo(sx * 28, footY - (p.stretchUp ? 36 : 18));
      a.quadraticCurveTo(sx * 32, footY + 4, -sx * 30, footY + 4);
      a.quadraticCurveTo(-sx * 52, footY, -sx * 38, footY - (p.stretchUp ? 28 : 22)); a.closePath();
      sh(a, fur, 9.5);
      a.restore();
    }

    a.save(); a.translate(0, bob + yLift);
    // body + cream belly
    const bodyP = () => {
      a.beginPath();
      a.moveTo(lx(84), ly(143));
      a.bezierCurveTo(lx(63), ly(157), lx(59), ly(195), lx(76), ly(210));
      a.bezierCurveTo(lx(89), ly(227), lx(150), ly(230), lx(166), ly(210));
      a.bezierCurveTo(lx(181), ly(193), lx(170), ly(155), lx(149), ly(143));
      a.closePath();
    };
    crescent(a, bodyP, furS, -16, -10, fur); bodyP(); sh(a, null, 9.5);
    a.beginPath(); a.ellipse(lx(122), ly(187), 27 * S, 29 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // left arm (swings or holds pole)
    {
      const sL = p.scratchNose ? -.25 : -stepA * .7;
      a.save(); a.translate(lx(82), ly(156)); a.rotate(sL);
      const ap = () => {
        a.beginPath(); a.moveTo(20, -10); a.quadraticCurveTo(-34, 4, -36, 72);
        a.quadraticCurveTo(-32, 134, 4, 136); a.quadraticCurveTo(34, 126, 24, 68); a.closePath();
      };
      crescent(a, ap, furS, -12, -8, fur); ap(); sh(a, null, 9);
      a.restore();
    }

    // right arm: holdPole / stretchUp / swing
    const drawRightArm = () => {
      if (p.holdPole || p.stretchUp) {
        const reachY = p.stretchUp ? -390 : -245;
        // thin wooden lantern pole (drawn behind paw)
        if (p.holdPole) {
          a.beginPath(); a.moveTo(lx(166), ly(215)); a.lineTo(lx(166), ly(145) - (p.poleLen || 235));
          a.lineWidth = 18; a.strokeStyle = INK; a.stroke();
          a.lineWidth = 10; a.strokeStyle = PAL.wood; a.stroke();
        }
        a.save(); a.translate(lx(156), ly(154));
        a.beginPath(); a.moveTo(-16, 0); a.quadraticCurveTo(22, reachY * .5, 10, reachY);
        a.lineWidth = 34; a.strokeStyle = INK; a.stroke();
        a.lineWidth = 20; a.strokeStyle = fur; a.stroke();
        a.beginPath(); a.arc(10, reachY, 18, 0, TAU); sh(a, fur, 8);
        a.restore();
      } else if (!p.scratchNose) {
        a.save(); a.translate(lx(158), ly(156)); a.rotate(-stepA * .7);
        const ap = () => {
          a.beginPath(); a.moveTo(-20, -10); a.quadraticCurveTo(34, 4, 36, 72);
          a.quadraticCurveTo(32, 134, -4, 136); a.quadraticCurveTo(-34, 126, -24, 68); a.closePath();
        };
        crescent(a, ap, furS, -12, -8, fur); ap(); sh(a, null, 9);
        a.restore();
      }
    };
    if (!p.holdPole && !p.stretchUp && !p.scratchNose) drawRightArm();

    // scarf around neck (matching Lantern-Bearer.svg)
    const scarfP = () => {
      a.beginPath();
      a.moveTo(lx(80), ly(148)); a.quadraticCurveTo(lx(116), ly(168), lx(157), ly(147));
      a.lineTo(lx(153), ly(160)); a.lineTo(lx(136), ly(166)); a.lineTo(lx(146), ly(187));
      a.lineTo(lx(130), ly(183)); a.lineTo(lx(119), ly(167)); a.quadraticCurveTo(lx(90), ly(166), lx(80), ly(148));
      a.closePath();
    };
    crescent(a, scarfP, scarfS, -10, -6, scarf); scarfP(); sh(a, null, 9);

    // head
    a.save();
    a.translate(CX, ly(142)); a.rotate(headT); a.translate(-CX, -ly(142));
    for (const sx of [-1, 1]) {
      const ex = lx(120 + sx * 45), ey = ly(80);
      const eo = () => { a.beginPath(); a.ellipse(ex, ey, 29 * S, 31 * S, 0, 0, TAU); };
      crescent(a, eo, furS, -14, -8, fur); eo(); sh(a, null, 9.5);
      const ei = () => { a.beginPath(); a.ellipse(ex, ey, 19 * S, 21 * S, 0, 0, TAU); };
      crescent(a, ei, PAL.pinkS, -10, -6, PAL.pink);
    }
    const headP = () => {
      a.beginPath();
      a.moveTo(lx(68), ly(112));
      a.bezierCurveTo(lx(67), ly(87), lx(85), ly(65), lx(113), ly(64));
      a.bezierCurveTo(lx(144), ly(60), lx(170), ly(76), lx(175), ly(104));
      a.bezierCurveTo(lx(183), ly(134), lx(161), ly(153), lx(134), ly(159));
      a.bezierCurveTo(lx(107), ly(166), lx(78), ly(155), lx(70), ly(140));
      a.quadraticCurveTo(lx(65), ly(127), lx(68), ly(112)); a.closePath();
    };
    crescent(a, headP, furS, -16, -10, fur); headP(); sh(a, null, 9.5);

    const fx = CX + turn * 26;
    brows(a, fx, ly(99), 1, p.brow || 'rest', 66, 0, 18);
    const eyeOpts = p.scratchNose ? { ...p, eyes: p.eyes || 'squeeze', cx: fx } : { ...p, cx: fx };
    eye(a, fx - 66, ly(113), 23, 32, eyeOpts, 1);
    eye(a, fx + 66, ly(113), 23, 32, eyeOpts, 1);
    a.beginPath(); a.ellipse(fx + 3, ly(134), 23 * S, 15 * S, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    mouth(a, fx + 4, ly(139), 34, p, .9);
    a.beginPath(); a.moveTo(fx - 26, ly(126)); a.quadraticCurveTo(fx, ly(120), fx + 28, ly(126));
    a.quadraticCurveTo(fx + 28, ly(133), fx + 2, ly(135)); a.quadraticCurveTo(fx - 20, ly(134), fx - 26, ly(126)); a.closePath();
    sh(a, PAL.pink, 8);
    a.strokeStyle = INK; a.lineWidth = 5.5;
    for (const sx of [-1, 1]) {
      a.beginPath(); a.moveTo(fx + sx * 56, ly(131)); a.lineTo(fx + sx * 108, ly(125));
      a.moveTo(fx + sx * 56, ly(139)); a.lineTo(fx + sx * 106, ly(143)); a.stroke();
    }

    // scratching-nose paw right in front of nose!
    if (p.scratchNose) {
      a.beginPath(); a.moveTo(lx(156), ly(154)); a.quadraticCurveTo(lx(170), ly(136), fx + 12, ly(132));
      a.lineWidth = 34; a.strokeStyle = INK; a.stroke();
      a.lineWidth = 20; a.strokeStyle = fur; a.stroke();
      a.beginPath(); a.arc(fx + 10, ly(132), 16, 0, TAU); sh(a, fur, 7.5);
    }
    a.restore(); // end head

    if (p.holdPole || p.stretchUp) drawRightArm();
    a.restore();
  });
}

// ============ STORY PROPS ============
export function adaChair(wm = .125) {
  return cut(wm, wm * .94, (x, W, H) => {
    // wooden front legs
    for (const u of [.18, .82]) {
      rr(x, W * u - W * .045, H * .74, W * .09, H * .25, 8); sh(x, PAL.woodS, LW);
    }
    // tall cheerful cushioned armchair back
    const backP = () => {
      x.beginPath();
      x.moveTo(W * .14, H * .56);
      x.bezierCurveTo(W * .12, H * .08, W * .24, H * .04, W * .5, H * .04);
      x.bezierCurveTo(W * .76, H * .04, W * .88, H * .08, W * .86, H * .56);
      x.closePath();
    };
    crescent(x, backP, PAL.chairS, -18, -12, PAL.chair); backP(); sh(x, null, LW);
    // gold scalloped piping & button tuft on backrest
    x.strokeStyle = PAL.chairTrim; x.lineWidth = 6;
    x.beginPath(); x.arc(W * .5, H * .34, W * .22, Math.PI * 1.05, Math.PI * 1.95); x.stroke();
    for (const [bx, by] of [[.36, .28], [.64, .28], [.5, .20]]) {
      x.beginPath(); x.arc(W * bx, H * by, W * .026, 0, TAU); sh(x, PAL.chairTrim, 4);
    }
    // plush seat cushion
    const seatP = () => rr(x, W * .10, H * .50, W * .80, H * .30, 26);
    crescent(x, seatP, PAL.chairS, -14, -10, PAL.chair); seatP(); sh(x, null, LW);
    // rolled armrests L & R
    for (const u of [.10, .90]) {
      const ap = () => rr(x, W * u - W * .09, H * .38, W * .18, H * .42, 24);
      crescent(x, ap, PAL.chairS, -10, -8, PAL.chair); ap(); sh(x, null, LW);
      x.beginPath(); x.ellipse(W * u, H * .46, W * .065, H * .05, 0, 0, TAU); sh(x, PAL.chairTrim, 4.5);
    }
    // wooden apron skirt
    rr(x, W * .12, H * .76, W * .76, H * .08, 8); sh(x, PAL.wood, LW2 + 1);
  }, { border: 10 });
}

export function tinyStool(wm = .034, o = {}) {
  const ribbon = o.ribbon !== false, daisy = o.daisy !== false;
  return cut(wm, wm * .92, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .46);
    drawStoolInline(x, W / 96, { ribbon, daisy });
    x.restore();
  }, { border: 7, pad: 24 });
}

export function yellowRibbonLine(wm = .24, hm = .045, o = {}) {
  const sag = clamp(o.sag ?? .45, 0, 1);
  return cut(wm, hm, (x, W, H) => {
    const y0 = H * .28, dip = y0 + H * (.12 + .48 * sag);
    // curled ends
    for (const sx of [-1, 1]) {
      const ex = sx < 0 ? W * .05 : W * .95;
      x.beginPath(); x.moveTo(ex, y0);
      x.quadraticCurveTo(ex + sx * W * .03, y0 + H * .35, ex - sx * W * .02, y0 + H * .55);
      x.lineWidth = 14; x.strokeStyle = INK; x.stroke();
      x.lineWidth = 7; x.strokeStyle = PAL.ribbon; x.stroke();
    }
    // main stretched ribbon
    x.beginPath(); x.moveTo(W * .04, y0); x.quadraticCurveTo(W * .5, dip, W * .96, y0);
    x.lineWidth = 18; x.strokeStyle = INK; x.stroke();
    x.lineWidth = 10; x.strokeStyle = PAL.ribbon; x.stroke();
    x.beginPath(); x.moveTo(W * .04, y0 - 2); x.quadraticCurveTo(W * .5, dip - 2, W * .96, y0 - 2);
    x.lineWidth = 3; x.strokeStyle = '#fff5aa'; x.stroke();
  }, { border: 7, ay: .35 });
}

export function foldingSeat(wm = .052) {
  return cut(wm, wm * .82, (x, W, H) => {
    // crossed wooden X-legs
    for (const [x1, x2] of [[.2, .8], [.8, .2]]) {
      x.beginPath(); x.moveTo(W * x1, H * .22); x.lineTo(W * x2, H * .96);
      x.lineWidth = 16; x.strokeStyle = INK; x.stroke();
      x.lineWidth = 9; x.strokeStyle = PAL.wood; x.stroke();
    }
    // cheerful striped canvas seat
    rr(x, W * .08, H * .10, W * .84, H * .22, 10); sh(x, PAL.coat, LW2 + 1);
    rr(x, W * .26, H * .10, W * .48, H * .22, 4); sh(x, PAL.gold, 3.5);
  }, { border: 7 });
}

export function picnicBasket(wm = .044) {
  return cut(wm, wm * .88, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .56); drawBasketInline(x, W / 108); x.restore();
  }, { border: 7 });
}

export function roundCushion(wm = .046) {
  return cut(wm, wm * .68, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .54); drawCushionInline(x, W / 136); x.restore();
  }, { border: 7 });
}

export function paperBag(wm = .038, o = {}) {
  return cut(wm, wm * 1.45, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .66);
    drawPaperBagInline(x, W / 108, { steam: o.steam ?? .4, open: !!o.open });
    x.restore();
  }, { border: 7, pad: 24 });
}

export function cinnamonStars(wm = .034) {
  return cut(wm, wm * .76, (x, W, H) => {
    x.save(); x.translate(W * .34, H * .54); drawStarInline(x, W / 120); x.restore();
    x.save(); x.translate(W * .68, H * .48); aRotate(x, .35); drawStarInline(x, W / 135); x.restore();
  }, { border: 7 });
}
function aRotate(x, a) { x.rotate(a); }

export function raisinBun(wm = .030) {
  return cut(wm, wm * .84, (x, W, H) => {
    const bp = () => { x.beginPath(); x.ellipse(W * .5, H * .54, W * .42, H * .36, 0, 0, TAU); };
    crescent(x, bp, PAL.cinnamonS, -12, -10, '#e2984c'); bp(); sh(x, null, LW);
    // single dark round raisin right in the middle — looks just like Toad's brown coat button!
    const rp = () => { x.beginPath(); x.arc(W * .5, H * .50, W * .13, 0, TAU); };
    crescent(x, rp, PAL.buttonS, -5, -4, PAL.button); rp(); sh(x, null, 5);
    x.beginPath(); x.ellipse(W * .38, H * .38, W * .12, H * .05, -.3, 0, TAU);
    x.fillStyle = 'rgba(255,245,210,.6)'; x.fill();
  }, { border: 7 });
}

export function adaTeacup(wm = .044) {
  return cut(wm, wm * .72, (x, W, H) => {
    // handle
    x.beginPath(); x.arc(W * .78, H * .48, W * .14, -Math.PI * .45, Math.PI * .45);
    x.lineWidth = 18; x.strokeStyle = INK; x.stroke();
    x.lineWidth = 9; x.strokeStyle = PAL.teacup; x.stroke();
    // saucer
    x.beginPath(); x.ellipse(W * .48, H * .86, W * .44, H * .10, 0, 0, TAU); sh(x, '#fff7e6', LW2 + 1);
    // cup body
    const cp = () => {
      x.beginPath(); x.moveTo(W * .16, H * .26); x.lineTo(W * .80, H * .26);
      x.bezierCurveTo(W * .80, H * .76, W * .64, H * .84, W * .48, H * .84);
      x.bezierCurveTo(W * .32, H * .84, W * .16, H * .76, W * .16, H * .26); x.closePath();
    };
    crescent(x, cp, PAL.teacupS, -14, -10, PAL.teacup); cp(); sh(x, null, LW);
    // gold rim & floral dot
    x.beginPath(); x.moveTo(W * .16, H * .26); x.lineTo(W * .80, H * .26);
    x.lineWidth = 7; x.strokeStyle = PAL.gold; x.stroke();
    x.beginPath(); x.arc(W * .48, H * .54, W * .08, 0, TAU); sh(x, PAL.adaBow, 4);
  }, { border: 7 });
}

export function smallBell(wm = .024, o = {}) {
  return cut(wm, wm * 1.1, (x, W, H) => {
    x.beginPath(); x.arc(W * .5, H * .82, W * .12, 0, TAU); sh(x, PAL.woodS, 5);
    const bp = () => {
      x.beginPath(); x.moveTo(W * .26, H * .48);
      x.quadraticCurveTo(W * .26, H * .14, W * .5, H * .14);
      x.quadraticCurveTo(W * .74, H * .14, W * .74, H * .48);
      x.lineTo(W * .86, H * .76); x.lineTo(W * .14, H * .76); x.closePath();
    };
    crescent(x, bp, PAL.bellS, -10, -8, PAL.bell); bp(); sh(x, null, LW2 + 1);
    if (o.ring) {
      x.strokeStyle = PAL.gold; x.lineWidth = 5;
      for (const sx of [-1, 1]) {
        x.beginPath(); x.arc(W * (.5 + sx * .42), H * .48, W * .1, sx < 0 ? Math.PI * .7 : -Math.PI * .3, sx < 0 ? Math.PI * 1.3 : Math.PI * .3); x.stroke();
      }
    }
  }, { border: 6, pad: 22 });
}

export function lanternPetal(wm = .022) {
  return cut(wm, wm * .65, (x, W, H) => {
    const pp = () => {
      x.beginPath(); x.moveTo(W * .08, H * .6);
      x.quadraticCurveTo(W * .45, H * .08, W * .92, H * .42);
      x.quadraticCurveTo(W * .65, H * .92, W * .08, H * .6); x.closePath();
    };
    crescent(x, pp, PAL.ribbonS, -6, -6, PAL.ribbon); pp(); sh(x, null, 5);
    x.beginPath(); x.ellipse(W * .52, H * .48, W * .16, H * .08, -.2, 0, TAU);
    x.fillStyle = '#fffce0'; x.fill();
  }, { border: 6 });
}

export function festivalDrum(wm = .052) {
  return cut(wm, wm * .82, (x, W, H) => {
    const dp = () => rr(x, W * .12, H * .26, W * .76, H * .58, 18);
    crescent(x, dp, PAL.adaBowS, -12, -8, PAL.adaBow); dp(); sh(x, null, LW);
    // zigzag gold cord
    x.strokeStyle = PAL.gold; x.lineWidth = 6;
    x.beginPath();
    for (let i = 0; i <= 4; i++) {
      const px = W * (.16 + i * .17), py = i % 2 ? H * .76 : H * .34;
      if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
    }
    x.stroke();
    x.beginPath(); x.ellipse(W * .5, H * .26, W * .38, H * .13, 0, 0, TAU); sh(x, '#fff7de', LW);
  }, { border: 7 });
}

// ============ LANTERNS ON POLES (strong paper glow: bright core + big halo + pool of light) ============
// Separate raw halo + pool of light (no finishCut white border around alpha gradient)
export function lanternHalo(wm = .16, col = '#ffbe38') {
  return cut(wm, wm, (x, W, H) => {
    const g = x.createRadialGradient(W * .5, H * .5, W * .04, W * .5, H * .5, W * .48);
    g.addColorStop(0, 'rgba(255,252,215,.92)');
    g.addColorStop(.35, col + '99');
    g.addColorStop(.7, col + '33');
    g.addColorStop(1, 'rgba(255,220,100,0)');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
  }, { raw: true, border: 0, ay: .5 });
}

export function lanternLightPool(wm = .16, col = '#ffd248') {
  return cut(wm, wm * .42, (x, W, H) => {
    x.save(); x.translate(W * .5, H * .5); x.scale(1, .38);
    const g = x.createRadialGradient(0, 0, 0, 0, 0, W * .46);
    g.addColorStop(0, 'rgba(255,250,200,.72)');
    g.addColorStop(.5, col + '44');
    g.addColorStop(1, 'rgba(255,220,100,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, W * .46, 0, TAU); x.fill();
    x.restore();
  }, { raw: true, border: 0, ay: .5 });
}

export function fishLantern(wm = .105, o = {}) {
  const showPole = o.pole !== false;
  return cut(wm, wm * .92, (x, W, H) => {
    if (showPole) {
      x.beginPath(); x.moveTo(W * .48, H * .58); x.lineTo(W * .48, H * .98);
      x.lineWidth = 14; x.strokeStyle = INK; x.stroke();
      x.lineWidth = 7; x.strokeStyle = PAL.wood; x.stroke();
    }
    // flowing bright RED tail fin
    const tp = () => {
      x.beginPath(); x.moveTo(W * .70, H * .36);
      x.quadraticCurveTo(W * .94, H * .12, W * .96, H * .26);
      x.quadraticCurveTo(W * .88, H * .36, W * .96, H * .50);
      x.quadraticCurveTo(W * .90, H * .62, W * .70, H * .44); x.closePath();
    };
    crescent(x, tp, PAL.adaBowS, -8, -6, PAL.fishRed); tp(); sh(x, null, LW2 + 1);
    // dorsal & belly fins
    x.beginPath(); x.moveTo(W * .38, H * .20); x.quadraticCurveTo(W * .50, H * .04, W * .60, H * .22); x.closePath();
    sh(x, PAL.fishRed, LW2);
    // glowing fish body with bright inner core
    const fp = () => {
      x.beginPath(); x.ellipse(W * .44, H * .38, W * .32, H * .22, 0, 0, TAU);
    };
    fp();
    const g = x.createRadialGradient(W * .40, H * .36, W * .03, W * .44, H * .38, W * .32);
    g.addColorStop(0, PAL.lanternCore); g.addColorStop(.55, '#ffd448'); g.addColorStop(1, PAL.fishOrange);
    x.fillStyle = g; x.fill();
    fp(); sh(x, null, LW);
    // visible curved paper scales!
    x.strokeStyle = '#d45a16'; x.lineWidth = 4.5;
    for (const [sx, sy] of [[.38, .32], [.48, .32], [.58, .34], [.42, .42], [.52, .42], [.62, .42]]) {
      x.beginPath(); x.arc(W * sx, H * sy, W * .05, Math.PI * .65, Math.PI * 1.35); x.stroke();
    }
    // cute eye & smile
    x.beginPath(); x.arc(W * .24, H * .34, W * .042, 0, TAU); sh(x, '#fff', 4);
    x.beginPath(); x.arc(W * .23, H * .34, W * .022, 0, TAU); x.fillStyle = INK; x.fill();
  }, { border: 8, pad: 24 });
}

// Lantern with YELLOW STRIPE, GREEN SPOT, and whole RED WHEEL (or individual motif via o.kind: 'combo'|'stripe'|'spot'|'wheel')
export function paradeLantern(wm = .092, o = {}) {
  const kind = o.kind || 'combo', showPole = o.pole !== false;
  return cut(wm, wm * 1.18, (x, W, H) => {
    if (showPole) {
      x.beginPath(); x.moveTo(W * .5, H * .68); x.lineTo(W * .5, H * .98);
      x.lineWidth = 14; x.strokeStyle = INK; x.stroke();
      x.lineWidth = 7; x.strokeStyle = PAL.wood; x.stroke();
    }
    const cx = W * .5, cy = H * .42, R = W * .38;
    const drawWheel = (wx, wy, wr) => {
      const wp = () => { x.beginPath(); x.arc(wx, wy, wr, 0, TAU); };
      wp();
      const g = x.createRadialGradient(wx, wy, wr * .08, wx, wy, wr);
      g.addColorStop(0, '#fff7dc'); g.addColorStop(.55, '#ff5c4a'); g.addColorStop(1, '#dc2622');
      x.fillStyle = g; x.fill();
      wp(); sh(x, null, LW);
      // spoked red flower/wheel ribs
      x.strokeStyle = '#ffd868'; x.lineWidth = 5;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU;
        x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + Math.cos(a) * wr * .9, wy + Math.sin(a) * wr * .9); x.stroke();
      }
      x.beginPath(); x.arc(wx, wy, wr * .24, 0, TAU); sh(x, PAL.ribbon, 4.5);
    };

    if (kind === 'wheel') {
      drawWheel(cx, cy, R);
    } else if (kind === 'stripe') {
      const bp = () => { x.beginPath(); x.ellipse(cx, cy, R * .88, R * 1.05, 0, 0, TAU); };
      bp();
      const g = x.createRadialGradient(cx, cy, R * .1, cx, cy, R);
      g.addColorStop(0, '#ffffff'); g.addColorStop(.6, '#ffe248'); g.addColorStop(1, '#f29822');
      x.fillStyle = g; x.fill();
      x.save(); bp(); x.clip();
      x.fillStyle = '#fff588'; x.fillRect(cx - R, cy - R * .22, R * 2, R * .44);
      x.lineWidth = 5; x.strokeStyle = '#d47412'; x.strokeRect(cx - R, cy - R * .22, R * 2, R * .44);
      x.restore();
      bp(); sh(x, null, LW);
    } else if (kind === 'spot') {
      const bp = () => { x.beginPath(); x.ellipse(cx, cy, R * .9, R, 0, 0, TAU); };
      bp(); x.fillStyle = '#fff7e0'; x.fill();
      x.beginPath(); x.arc(cx, cy, R * .54, 0, TAU); sh(x, '#44cc58', 5);
      x.beginPath(); x.arc(cx, cy, R * .24, 0, TAU); x.fillStyle = '#b8ff9c'; x.fill();
      bp(); sh(x, null, LW);
    } else {
      // 'combo': round paper wheel lantern featuring glowing YELLOW STRIPE + GREEN SPOT + RED WHEEL!
      drawWheel(cx, cy, R);
      // bright glowing yellow diagonal stripe across band + green glowing spot badge
      x.save();
      x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.clip();
      x.fillStyle = '#ffe53b';
      x.fillRect(cx - R, cy - R * .26, R * 2, R * .52);
      x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(cx - R, cy - R * .26, R * 2, R * .52);
      x.restore();
      x.beginPath(); x.arc(cx, cy, R, 0, TAU); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();
      // vivid green spot emblem centred + small red wheel hub inside
      x.beginPath(); x.arc(cx, cy, R * .42, 0, TAU); sh(x, '#3cd458', 6);
      x.beginPath(); x.arc(cx, cy, R * .20, 0, TAU); sh(x, '#ff4838', 5);
    }
    // gold top & bottom caps + hanging tassel
    rr(x, cx - R * .35, cy - R * 1.10, R * .70, R * .16, 6); sh(x, PAL.gold, 5);
    rr(x, cx - R * .32, cy + R * .94, R * .64, R * .14, 6); sh(x, PAL.gold, 5);
  }, { border: 8, pad: 22 });
}

// THE LAST LANTERN: Enormous Elephant made of BLUE PAPER, ears that OPEN LIKE FANS (earsOpen 0..1),
// little bell hidden under its paper chin, carried on 12 thin poles by the 12 mice below!
export function elephantLantern(wm = .24, o = {}) {
  const earsOpen = clamp(o.earsOpen ?? 1, 0, 1);
  const poles = o.poles !== false;
  return cut(wm, wm * .90, (x, W, H) => {
    const cx = W * .46, cy = H * .40;
    // 12 thin carrying poles extending straight down to the 12 bearer mice below
    if (poles) {
      for (let i = 0; i < 12; i++) {
        const px = W * (.08 + i / 11 * .84);
        x.beginPath(); x.moveTo(px, H * .56); x.lineTo(px, H * .96);
        x.lineWidth = 8; x.strokeStyle = INK; x.stroke();
        x.lineWidth = 4; x.strokeStyle = PAL.wood; x.stroke();
      }
    }
    // back legs of blue paper elephant
    for (const u of [.26, .35, .52, .60]) {
      rr(x, W * u, H * .48, W * .075, H * .17, 12); sh(x, PAL.eleBlueS, LW2 + 1);
    }
    // glowing blue paper body with warm golden internal candle core!
    const bp = () => { x.beginPath(); x.ellipse(cx - W * .02, cy, W * .24, H * .19, 0, 0, TAU); };
    bp();
    const bg = x.createRadialGradient(cx - W * .02, cy, W * .02, cx - W * .02, cy, W * .24);
    bg.addColorStop(0, '#e6fbff'); bg.addColorStop(.55, '#68ccff'); bg.addColorStop(1, PAL.eleBlueS);
    x.fillStyle = bg; x.fill();
    bp(); sh(x, null, LW);
    // glowing paper fold ribs on body
    x.strokeStyle = 'rgba(255,255,240,.65)'; x.lineWidth = 4.5;
    for (const dx of [-.12, -.04, .04, .12]) {
      x.beginPath(); x.ellipse(cx + W * dx, cy, W * .05, H * .17, 0, -Math.PI * .45, Math.PI * .45); x.stroke();
    }
    // little paper tail
    x.beginPath(); x.moveTo(cx - W * .25, cy - H * .03); x.quadraticCurveTo(cx - W * .32, cy + H * .06, cx - W * .30, cy + H * .14);
    x.lineWidth = 9; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = PAL.eleBlue; x.stroke();

    // head + trunk on the right
    const hx = cx + W * .20, hy = cy - H * .04;
    // FAN EARS (open like pleated paper fans via earsOpen 0..1!)
    for (const sx of [-1, 1]) {
      x.save();
      x.translate(hx + sx * W * .05, hy - H * .02);
      const spread = lerp(.18, .92, earsOpen);
      const earW = lerp(W * .065, W * .15, earsOpen);
      const earH = lerp(H * .13, H * .19, earsOpen);
      x.rotate(sx * lerp(.12, .46, earsOpen));
      const ep = () => {
        x.beginPath(); x.moveTo(0, 0);
        x.arc(0, 0, earW, sx > 0 ? -spread : Math.PI - spread, sx > 0 ? spread : Math.PI + spread);
        x.closePath();
      };
      ep();
      const eg = x.createRadialGradient(0, 0, 6, 0, 0, earW);
      eg.addColorStop(0, '#fffce8'); eg.addColorStop(.55, '#8ee0ff'); eg.addColorStop(1, PAL.eleBlue);
      x.fillStyle = eg; x.fill(); ep(); sh(x, null, LW2 + 1);
      // pleated paper fan ribs!
      if (earsOpen > .15) {
        x.strokeStyle = PAL.eleBlueS; x.lineWidth = 3.5;
        for (let k = -2; k <= 2; k++) {
          const ang = (sx > 0 ? 0 : Math.PI) + k * spread * .38;
          x.beginPath(); x.moveTo(0, 0); x.lineTo(Math.cos(ang) * earW * .92, Math.sin(ang) * earH * .82); x.stroke();
        }
      }
      x.restore();
    }

    // blue paper head
    const hp = () => { x.beginPath(); x.ellipse(hx, hy, W * .105, H * .14, 0, 0, TAU); };
    hp();
    const hg = x.createRadialGradient(hx, hy, 8, hx, hy, W * .11);
    hg.addColorStop(0, '#f0fdff'); hg.addColorStop(.6, '#70d2ff'); hg.addColorStop(1, PAL.eleBlueS);
    x.fillStyle = hg; x.fill(); hp(); sh(x, null, LW);
    // curved paper trunk
    const trP = () => {
      x.beginPath(); x.moveTo(hx + W * .04, hy + H * .03);
      x.bezierCurveTo(hx + W * .13, hy + H * .08, hx + W * .16, hy - H * .06, hx + W * .12, hy - H * .12);
      x.quadraticCurveTo(hx + W * .09, hy - H * .12, hx + W * .09, hy - H * .05);
      x.bezierCurveTo(hx + W * .10, hy + H * .01, hx + W * .04, hy + H * .08, hx + W * .01, hy + H * .09);
      x.closePath();
    };
    trP(); sh(x, PAL.eleBlue, LW2 + 1);
    // bright happy eye
    x.beginPath(); x.arc(hx + W * .035, hy - H * .03, W * .018, 0, TAU); x.fillStyle = INK; x.fill();
    x.beginPath(); x.arc(hx + W * .030, hy - H * .038, W * .006, 0, TAU); x.fillStyle = '#fff'; x.fill();

    // LITTLE GOLDEN BELL HIDDEN UNDER ITS PAPER CHIN!
    const bellX = hx - W * .01, bellY = hy + H * .16;
    x.beginPath(); x.arc(bellX, bellY + H * .032, W * .013, 0, TAU); sh(x, PAL.woodS, 3);
    x.beginPath(); x.moveTo(bellX - W * .022, bellY + H * .025);
    x.quadraticCurveTo(bellX, bellY - H * .03, bellX + W * .022, bellY + H * .025); x.closePath();
    sh(x, PAL.bell, 4.5);
  }, { border: 9, pad: 24, ay: .96 });
}

// ============ PEEK VIEWS (round "what Mouse sees" inserts, full colour, bold & readable) ============
// kind: 'button' | 'cushion' | 'bottom' | 'gap' | 'feet', o.which: 'all'|'stripe'|'spot'|'wheel'
export function drawPeekView(x, cx, cy, r, kind = 'button', o = {}) {
  x.save();
  // soft drop shadow + cream & gold circular frame
  x.fillStyle = 'rgba(40,25,15,.26)';
  x.beginPath(); x.arc(cx + 6, cy + 10, r + 14, 0, TAU); x.fill();

  x.save();
  x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.clip();

  if (kind === 'button') {
    // Toad's teal coat filling the view with ONE big round brown button dead centre!
    x.fillStyle = PAL.coat; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    x.fillStyle = PAL.coatS;
    x.beginPath(); x.ellipse(cx + r * .4, cy + r * .5, r * .9, r * .9, 0, 0, TAU); x.fill();
    // vertical coat seam
    x.strokeStyle = PAL.coatS; x.lineWidth = r * .07;
    x.beginPath(); x.moveTo(cx, cy - r); x.lineTo(cx, cy + r); x.stroke();
    // HUGE brown button
    const bp = () => { x.beginPath(); x.arc(cx, cy, r * .46, 0, TAU); };
    crescent(x, bp, PAL.buttonS, -r * .14, -r * .1, PAL.button); bp(); sh(x, null, r * .05);
    x.beginPath(); x.arc(cx, cy, r * .35, 0, TAU);
    x.lineWidth = r * .03; x.strokeStyle = PAL.buttonS; x.stroke();
    // cross stitch
    x.strokeStyle = PAL.cream; x.lineWidth = r * .06; x.lineCap = 'round';
    x.beginPath();
    x.moveTo(cx - r * .13, cy - r * .13); x.lineTo(cx + r * .13, cy + r * .13);
    x.moveTo(cx + r * .13, cy - r * .13); x.lineTo(cx - r * .13, cy + r * .13); x.stroke();
  }
  else if (kind === 'cushion') {
    // Owl's brown wing edge on bottom-left + bright patterned cushion corner filling the rest
    x.fillStyle = PAL.owl; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    x.fillStyle = PAL.cream;
    x.beginPath(); x.arc(cx - r * .55, cy + r * .6, r * .6, 0, TAU); x.fill();
    // plump corner of colourful cushion
    x.save(); x.translate(cx + r * .15, cy - r * .08); x.rotate(-.32);
    const cp = () => { x.beginPath(); x.roundRect(-r * .78, -r * .62, r * 1.6, r * 1.25, r * .24); };
    crescent(x, cp, PAL.cushionS, -r * .14, -r * .12, PAL.cushion); cp(); sh(x, null, r * .05);
    x.strokeStyle = PAL.cushionTeal; x.lineWidth = r * .11;
    x.beginPath(); x.moveTo(-r * .7, 0); x.quadraticCurveTo(0, r * .2, r * .7, 0); x.stroke();
    x.beginPath(); x.arc(-r * .74, r * .52, r * .15, 0, TAU); sh(x, PAL.gold, r * .04);
    x.restore();
  }
  else if (kind === 'bottom') {
    // Giraffe's enormous spotted golden bottom filling the view!
    x.fillStyle = '#ffe5a8'; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    const bp = () => { x.beginPath(); x.arc(cx - r * .06, cy + r * .05, r * .92, 0, TAU); };
    crescent(x, bp, PAL.giraffeS, -r * .18, -r * .14, PAL.giraffe); bp(); sh(x, null, r * .05);
    // bold chestnut giraffe spots
    for (const [dx, dy, sr] of [[-.32, -.28, .22], [.22, -.22, .25], [-.18, .30, .24], [.32, .32, .18]]) {
      x.beginPath();
      x.moveTo(cx + r * (dx - sr * .8), cy + r * (dy - sr * .4));
      x.lineTo(cx + r * (dx + sr * .2), cy + r * (dy - sr * .9));
      x.lineTo(cx + r * (dx + sr * .9), cy + r * (dy - sr * .1));
      x.lineTo(cx + r * (dx + sr * .4), cy + r * (dy + sr * .8));
      x.lineTo(cx + r * (dx - sr * .6), cy + r * (dy + sr * .6)); x.closePath();
      x.fillStyle = PAL.spot; x.fill();
    }
    // little tail swishing down right side
    x.beginPath(); x.moveTo(cx + r * .68, cy - r * .12);
    x.quadraticCurveTo(cx + r * .88, cy + r * .2, cx + r * .76, cy + r * .55);
    x.lineWidth = r * .08; x.strokeStyle = INK; x.stroke();
    x.lineWidth = r * .045; x.strokeStyle = PAL.giraffe; x.stroke();
    x.beginPath(); x.ellipse(cx + r * .76, cy + r * .62, r * .09, r * .14, .1, 0, TAU); sh(x, PAL.giraffeHorn, r * .03);
  }
  else if (kind === 'gap') {
    // Narrow bright parade slice between Toad (left) and Owl (right)
    const which = o.which || 'all';
    x.fillStyle = '#332458'; x.fillRect(cx - r, cy - r, r * 2, r * 2);
    // warm glowing backdrop in the gap
    const gg = x.createRadialGradient(cx, cy, r * .05, cx, cy, r * .65);
    gg.addColorStop(0, '#fff7b0'); gg.addColorStop(.6, '#ff8e38'); gg.addColorStop(1, '#332458');
    x.fillStyle = gg; x.fillRect(cx - r * .55, cy - r, r * 1.1, r * 2);

    if (which === 'stripe') {
      x.fillStyle = '#ffe53b';
      x.fillRect(cx - r * .4, cy - r * .22, r * .8, r * .44);
      x.strokeStyle = INK; x.lineWidth = r * .04; x.strokeRect(cx - r * .4, cy - r * .22, r * .8, r * .44);
    } else if (which === 'spot') {
      x.beginPath(); x.arc(cx, cy, r * .32, 0, TAU); sh(x, '#44d858', r * .04);
      x.beginPath(); x.arc(cx, cy, r * .15, 0, TAU); x.fillStyle = '#c8ffaa'; x.fill();
    } else if (which === 'wheel') {
      x.beginPath(); x.arc(cx, cy, r * .38, 0, TAU); sh(x, '#ff483a', r * .04);
      x.strokeStyle = '#ffd858'; x.lineWidth = r * .04;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU;
        x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * r * .35, cy + Math.sin(a) * r * .35); x.stroke();
      }
      x.beginPath(); x.arc(cx, cy, r * .11, 0, TAU); sh(x, PAL.gold, r * .03);
    } else {
      // 'all': shows yellow stripe + green spot + red wheel cleanly stacked in the narrow slice!
      x.fillStyle = '#ffe53b';
      x.fillRect(cx - r * .45, cy - r * .62, r * .9, r * .28);
      x.strokeStyle = INK; x.lineWidth = r * .03; x.strokeRect(cx - r * .45, cy - r * .62, r * .9, r * .28);
      x.beginPath(); x.arc(cx, cy - r * .05, r * .22, 0, TAU); sh(x, '#44d858', r * .035);
      x.beginPath(); x.arc(cx, cy + r * .48, r * .28, 0, TAU); sh(x, '#ff483a', r * .035);
      x.strokeStyle = '#ffd858'; x.lineWidth = r * .03;
      for (let i = 0; i < 8; i++) {
        const a = i / 8 * TAU;
        x.beginPath(); x.moveTo(cx, cy + r * .48); x.lineTo(cx + Math.cos(a) * r * .25, cy + r * .48 + Math.sin(a) * r * .25); x.stroke();
      }
    }
    // Toad's teal shoulder on left & Owl's brown wing on right framing the slice!
    x.beginPath(); x.rect(cx - r, cy - r, r * .62, r * 2); sh(x, PAL.coat, r * .045);
    x.beginPath(); x.rect(cx + r * .38, cy - r, r * .62, r * 2); sh(x, PAL.owl, r * .045);
  }
  else if (kind === 'feet') {
    // Low view under the blue paper elephant: pavement + 48 busy pink mouse feet + one mouse scratching his nose!
    x.fillStyle = '#40345c'; x.fillRect(cx - r, cy - r, r * 2, r * .72);
    // blue paper elephant hem at the very top
    x.beginPath(); x.rect(cx - r, cy - r, r * 2, r * .34); sh(x, PAL.eleBlue, r * .04);
    // warm lantern-lit pavement below
    x.fillStyle = PAL.pave; x.fillRect(cx - r, cy - r * .15, r * 2, r * 1.2);
    // pairs of busy pink mouse feet scurrying across the bottom/midground
    const feetX = [-.72, -.52, -.34, .34, .52, .72];
    for (let i = 0; i < feetX.length; i++) {
      const fx = cx + feetX[i] * r, fy = cy + r * (.18 + (i % 2) * .22);
      x.beginPath(); x.moveTo(fx, fy - r * .28); x.lineTo(fx, fy);
      x.lineWidth = r * .08; x.strokeStyle = INK; x.stroke();
      x.lineWidth = r * .04; x.strokeStyle = PAL.bearerFur[i % 4]; x.stroke();
      x.beginPath(); x.ellipse(fx + r * .04, fy, r * .10, r * .055, 0, 0, TAU);
      sh(x, PAL.pink, r * .03);
    }
    // central mouse scratching his nose!
    const mc = cv(CHAR.W, CHAR.H);
    drawLanternBearer(mc.getContext('2d'), { pose: 'scratchNose', variant: 0 });
    const ms = (r * 1.38) / CHAR.H;
    x.drawImage(mc, cx - CHAR.W * ms * .5, cy + r * .64 - CHAR.G * ms, CHAR.W * ms, CHAR.H * ms);
  }

  x.restore(); // end circular clip

  // Crisp double ring border around the peek window
  x.beginPath(); x.arc(cx, cy, r + 6, 0, TAU);
  x.lineWidth = 14; x.strokeStyle = '#fffaf0'; x.stroke();
  x.beginPath(); x.arc(cx, cy, r, 0, TAU);
  x.lineWidth = 7; x.strokeStyle = INK; x.stroke();
  x.beginPath(); x.arc(cx, cy, r + 11, 0, TAU);
  x.lineWidth = 5; x.strokeStyle = PAL.gold; x.stroke();
  x.restore();
}

export function peekView(size = 440, kind = 'button', o = {}) {
  const c = cv(size, size), x = c.getContext('2d');
  drawPeekView(x, size * .5, size * .5, size * .43, kind, o);
  return { c, w: size, h: size };
}

// ============ SET A & B PROPS (straight-walled village festival shops, lamp post, flower tubs, bunting) ============
export function shopRow(wm = .42, hm = .145) {
  return cut(wm, hm, (x, W, H) => {
    const shops = [
      { u: .02, w: .22, h: .78, wall: PAL.shopTeal, roof: '#3c8c9c', sign: 'RIBBONS', win: '#ffe994' },
      { u: .25, w: .28, h: .92, wall: PAL.bakeryWall, roof: PAL.bakeryRoof, sign: "MOUSE'S BAKERY", bakery: true, win: '#ffd666' },
      { u: .54, w: .22, h: .80, wall: PAL.shopCoral, roof: '#c44638', sign: 'FLOWERS', win: '#ffe994' },
      { u: .77, w: .21, h: .84, wall: PAL.shopGold, roof: '#d87e28', sign: 'TOYS', win: '#fff2aa' },
    ];
    for (const s of shops) {
      const sx = W * s.u, sw = W * s.w, sh2 = H * s.h, sy = H - sh2;
      // straight-walled shop body (never leaning!)
      rr(x, sx, sy + H * .14, sw, sh2 - H * .14, 4); sh(x, s.wall, LW);
      // pitched straight gable/roof
      x.beginPath(); x.moveTo(sx - W * .012, sy + H * .15); x.lineTo(sx + sw * .5, sy);
      x.lineTo(sx + sw + W * .012, sy + H * .15); x.closePath();
      sh(x, s.roof, LW);
      // warm glowing shop window
      const wx = sx + sw * .14, wy = H - H * .34, ww = sw * .44, wh = H * .22;
      rr(x, wx, wy, ww, wh, 8); sh(x, s.win, LW2 + 1);
      x.strokeStyle = INK; x.lineWidth = 3.5;
      x.beginPath(); x.moveTo(wx + ww * .5, wy); x.lineTo(wx + ww * .5, wy + wh);
      x.moveTo(wx, wy + wh * .5); x.lineTo(wx + ww, wy + wh * .5); x.stroke();
      // wooden door
      rr(x, sx + sw * .66, H - H * .36, sw * .22, H * .36, 6); sh(x, PAL.woodS, LW2);
      // striped shop awning
      for (let i = 0; i < 6; i++) {
        x.fillStyle = i % 2 ? '#fffaf0' : s.roof;
        x.fillRect(sx + i * sw / 6, sy + H * .38, sw / 6 + 1, H * .07);
      }
      x.lineWidth = 4.5; x.strokeStyle = INK; x.strokeRect(sx, sy + H * .38, sw, H * .07);
      // shop sign board
      rr(x, sx + sw * .10, sy + H * .20, sw * .80, H * .13, 6); sh(x, PAL.bakerySign, 4.5);
      x.font = `700 ${Math.round(H * .052)}px Fredoka`; x.fillStyle = INK; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.fillText(s.sign, sx + sw * .5, sy + H * .265);
      if (s.bakery) {
        // bread sign & warm loaves visible in Mouse's Bakery window!
        x.beginPath(); x.ellipse(wx + ww * .3, wy + wh * .75, ww * .16, wh * .14, 0, 0, TAU); sh(x, PAL.cinnamon, 3);
        x.beginPath(); x.ellipse(wx + ww * .7, wy + wh * .75, ww * .16, wh * .14, 0, 0, TAU); sh(x, PAL.wood, 3);
        // hanging loaf plaque
        x.beginPath(); x.ellipse(sx + sw * .80, sy + H * .52, sw * .10, H * .05, 0, 0, TAU); sh(x, PAL.wood, 4);
      }
    }
    // festive bunting & hanging paper lanterns across all shopfronts
    const cols = ['#ff5248', '#ffd838', '#48cc68', '#52b8ff', '#ff78b4'];
    x.beginPath(); x.moveTo(0, H * .14); x.quadraticCurveTo(W * .5, H * .26, W, H * .14);
    x.lineWidth = 5; x.strokeStyle = INK; x.stroke();
    for (let i = 0; i < 16; i++) {
      const u = (i + .5) / 16, bx = W * u, by = H * .14 + Math.sin(u * Math.PI) * H * .06;
      x.beginPath(); x.moveTo(bx - W * .018, by); x.lineTo(bx + W * .018, by); x.lineTo(bx, by + H * .08); x.closePath();
      sh(x, cols[i % cols.length], 3.5);
    }
    for (let i = 0; i < 5; i++) {
      const lx = W * (.12 + i * .19), ly = H * .36;
      x.beginPath(); x.ellipse(lx, ly, W * .018, H * .055, 0, 0, TAU); sh(x, cols[(i + 1) % cols.length], 4);
      x.beginPath(); x.arc(lx, ly, W * .008, 0, TAU); x.fillStyle = '#fffce0'; x.fill();
    }
  }, { border: 9, pad: 18 });
}

export function cornerBuilding(wm = .14, hm = .145) {
  return cut(wm, hm, (x, W, H) => {
    // straight-walled corner festival building on left side of Set B
    rr(x, W * .06, H * .16, W * .88, H * .84, 6); sh(x, PAL.bakeryWall, LW);
    x.beginPath(); x.moveTo(W * .02, H * .18); x.lineTo(W * .5, H * .02); x.lineTo(W * .98, H * .18); x.closePath();
    sh(x, PAL.bakeryRoof, LW);
    // warm glowing upstairs & downstairs windows
    for (const [wx, wy, ww, wh] of [[.18, .26, .26, .20], [.56, .26, .26, .20], [.18, .58, .34, .24]]) {
      rr(x, W * wx, H * wy, W * ww, H * wh, 8); sh(x, '#ffd662', LW2 + 1);
    }
    // arched wooden corner doorway
    x.beginPath(); x.moveTo(W * .60, H); x.lineTo(W * .60, H * .64);
    x.arc(W * .73, H * .64, W * .13, Math.PI, 0); x.lineTo(W * .86, H); x.closePath();
    sh(x, PAL.woodS, LW2 + 1);
    // glowing hanging corner lantern
    x.beginPath(); x.moveTo(W * .92, H * .28); x.lineTo(W * 1.02, H * .28);
    x.lineWidth = 7; x.strokeStyle = INK; x.stroke();
    x.beginPath(); x.ellipse(W * 1.00, H * .36, W * .06, H * .07, 0, 0, TAU); sh(x, '#ffce38', 5);
    x.beginPath(); x.arc(W * 1.00, H * .36, W * .028, 0, TAU); x.fillStyle = '#fffef0'; x.fill();
  }, { border: 9, pad: 22 });
}

export function lampPost(hm = .145) {
  return cut(hm * .34, hm, (x, W, H) => {
    // wrought iron base & straight post
    rr(x, W * .30, H * .88, W * .40, H * .12, 8); sh(x, '#444658', LW);
    rr(x, W * .43, H * .24, W * .14, H * .66, 6); sh(x, '#56586c', LW2 + 1);
    // glowing lantern glass head
    const gp = () => {
      x.beginPath(); x.moveTo(W * .24, H * .12); x.lineTo(W * .76, H * .12);
      x.lineTo(W * .68, H * .28); x.lineTo(W * .32, H * .28); x.closePath();
    };
    gp();
    const g = x.createRadialGradient(W * .5, H * .20, 4, W * .5, H * .20, W * .30);
    g.addColorStop(0, '#fffef4'); g.addColorStop(.65, '#ffe058'); g.addColorStop(1, '#ffa828');
    x.fillStyle = g; x.fill(); gp(); sh(x, null, LW2 + 1);
    x.beginPath(); x.moveTo(W * .18, H * .12); x.lineTo(W * .5, H * .02); x.lineTo(W * .82, H * .12); x.closePath();
    sh(x, '#444658', LW2 + 1);
  }, { border: 8, pad: 18 });
}

export function flowerTub(wm = .044) {
  return cut(wm, wm * .92, (x, W, H) => {
    // lush leafy foliage & bright festival marigolds/daisies
    const b = () => blob(x, W * .5, H * .38, W * .42, H * .28, .08, 7, 22);
    crescent(x, b, PAL.leafS, -10, -8, PAL.leaf); b(); sh(x, null, LW2 + 1);
    const cols = ['#ff5848', '#ffd838', '#ffffff', '#ff8c38', '#ff64a8'];
    for (let i = 0; i < 6; i++) {
      const fx = W * (.20 + (i % 3) * .30), fy = H * (.22 + ((i / 3) | 0) * .16);
      x.beginPath(); x.arc(fx, fy, W * .11, 0, TAU); sh(x, cols[i % cols.length], 4);
      x.beginPath(); x.arc(fx, fy, W * .045, 0, TAU); x.fillStyle = PAL.gold; x.fill();
    }
    // wooden barrel tub
    const tp = () => {
      x.beginPath(); x.moveTo(W * .14, H * .52); x.lineTo(W * .86, H * .52);
      x.lineTo(W * .78, H * .96); x.lineTo(W * .22, H * .96); x.closePath();
    };
    crescent(x, tp, PAL.woodS, -12, -8, PAL.wood); tp(); sh(x, null, LW);
    rr(x, W * .12, H * .50, W * .76, H * .10, 5); sh(x, PAL.woodS, 5);
  }, { border: 7 });
}

export function buntingSpan(wm = .38, hm = .045) {
  return cut(wm, hm, (x, W, H) => {
    x.beginPath(); x.moveTo(0, H * .15); x.quadraticCurveTo(W * .5, H * .65, W, H * .15);
    x.lineWidth = 6; x.strokeStyle = INK; x.stroke();
    const cols = ['#ff5248', '#ffd838', '#48cc68', '#52b8ff', '#ff78b4'];
    for (let i = 0; i < 14; i++) {
      const u = (i + .5) / 14, bx = W * u, by = H * .15 + Math.sin(u * Math.PI) * H * .25;
      x.beginPath(); x.moveTo(bx - W * .022, by); x.lineTo(bx + W * .022, by); x.lineTo(bx, by + H * .52); x.closePath();
      sh(x, cols[i % cols.length], 4);
    }
  }, { border: 6, ay: .2 });
}

// ============ SKY & GROUND PAINTERS (Own colourful festival world) ============
export function paradeStreetSky(x, W, H) {
  // Bright cheerful late-afternoon golden-peach to clear sky-blue gradient
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#58bfff'); g.addColorStop(.52, '#a8e6ff'); g.addColorStop(.82, '#ffe8b8'); g.addColorStop(1, '#ffd498');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // warm afternoon sun
  const sx = W * .16, sy = H * .18, sr = H * .078;
  x.fillStyle = '#ffe568'; x.globalAlpha = .35;
  x.beginPath(); x.arc(sx, sy, sr * 1.45, 0, TAU); x.fill(); x.globalAlpha = 1;
  x.beginPath(); x.arc(sx, sy, sr, 0, TAU); x.fill();
  // fluffy sunlit clouds
  x.fillStyle = 'rgba(255,252,240,.92)';
  for (const [cx, cy, sc] of [[W * .36, H * .16, 1.0], [W * .66, H * .12, .9], [W * .86, H * .20, 1.05]]) {
    for (let k = -2; k <= 2; k++) {
      x.beginPath(); x.ellipse(cx + k * H * .045 * sc, cy - (2 - Math.abs(k)) * H * .015 * sc, H * .06 * sc, H * .038 * sc, 0, 0, TAU); x.fill();
    }
  }
  // distant sunny green trees/rooftops along horizon
  x.fillStyle = '#84da6a';
  x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .82);
  x.quadraticCurveTo(W * .25, H * .72, W * .55, H * .80);
  x.quadraticCurveTo(W * .82, H * .70, W, H * .80); x.lineTo(W, H); x.closePath(); x.fill();
}

export function paradeStreetGround(x, W, H, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  // Back verge under shops -> PARADE ROAD across middle -> KERB -> Front PAVEMENT
  x.fillStyle = PAL.pave; x.fillRect(0, 0, W, H);
  const r0 = gz(.062), r1 = gz(.132);
  // Parade road running left-right
  x.fillStyle = PAL.road; x.fillRect(0, r0, W, r1 - r0);
  // subtle cheerful cobble stones along the parade road
  x.strokeStyle = PAL.roadEdge; x.lineWidth = 3;
  for (let i = 0; i < 16; i++) {
    const cx = W * ((i + .3) / 16), cy = r0 + (r1 - r0) * (.3 + (i % 2) * .4);
    x.beginPath(); x.ellipse(cx, cy, W * .022, H * .022, 0, 0, TAU); x.stroke();
  }
  // clear stone kerb separating road & front audience pavement
  x.fillStyle = PAL.kerb; x.fillRect(0, r1 - H * .015, W, H * .028);
  x.strokeStyle = INK; x.lineWidth = 4;
  x.beginPath(); x.moveTo(0, r1 - H * .015); x.lineTo(W, r1 - H * .015);
  x.moveTo(0, r1 + H * .013); x.lineTo(W, r1 + H * .013); x.stroke();
  // paving lines on front pavement
  x.strokeStyle = 'rgba(160,130,100,.28)'; x.lineWidth = 3;
  for (let i = 1; i < 10; i++) {
    x.beginPath(); x.moveTo(W * i / 10, r1 + H * .015); x.lineTo(W * i / 10, H); x.stroke();
  }
}

export function cornerDuskSky(x, W, H) {
  // Warm dusk sky — still BRIGHT and colourful (rich periwinkle-violet -> coral-rose -> golden apricot!)
  const g = x.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#5a6ad8'); g.addColorStop(.42, '#9a7ae6'); g.addColorStop(.75, '#ff8e84'); g.addColorStop(1, '#ffd478');
  x.fillStyle = g; x.fillRect(0, 0, W, H);
  // glowing crescent moon & twinkling gold stars
  x.fillStyle = '#fff5a8';
  for (const [ux, uy, sr] of [[.14, .16, 7], [.28, .10, 5], [.48, .14, 8], [.64, .11, 5], [.76, .18, 6], [.90, .12, 7]]) {
    x.beginPath(); x.arc(W * ux, H * uy, sr, 0, TAU); x.fill();
  }
  x.beginPath(); x.arc(W * .84, H * .22, H * .065, 0, TAU); x.fillStyle = '#ffe86e'; x.fill();
  x.beginPath(); x.arc(W * .865, H * .20, H * .055, 0, TAU); x.fillStyle = '#7c72de'; x.fill();
  // festival string lights across the dusk sky
  const cols = ['#ff5248', '#ffd838', '#48e078', '#52c8ff'];
  x.beginPath(); x.moveTo(0, H * .34); x.quadraticCurveTo(W * .5, H * .48, W, H * .30);
  x.lineWidth = 4; x.strokeStyle = INK; x.stroke();
  for (let i = 0; i < 12; i++) {
    const u = (i + .5) / 12, lx = W * u, ly = H * .34 - u * H * .04 + Math.sin(u * Math.PI) * H * .07;
    x.beginPath(); x.arc(lx, ly, 16, 0, TAU); x.fillStyle = 'rgba(255,235,140,.45)'; x.fill();
    x.beginPath(); x.arc(lx, ly, 8, 0, TAU); x.fillStyle = cols[i % cols.length]; x.fill();
  }
  // distant warm village rooftops with lit windows
  x.fillStyle = '#6c5894';
  x.beginPath(); x.moveTo(0, H); x.lineTo(0, H * .82);
  x.lineTo(W * .25, H * .75); x.lineTo(W * .55, H * .80); x.lineTo(W * .85, H * .74); x.lineTo(W, H * .82);
  x.lineTo(W, H); x.closePath(); x.fill();
}

export function cornerDuskGround(x, W, H, gx = xm => (xm / .44 + .5) * W, gz = zm => zm / .30 * H) {
  // Street CORNER where the parade comes round from back-left onto the middle road, with front pavement
  x.fillStyle = '#ebd4b4'; x.fillRect(0, 0, W, H);
  // Curved corner parade road coming from upper-left around the corner building onto middle-right road
  const r0 = gz(.058), r1 = gz(.138);
  x.fillStyle = '#b4a296';
  x.beginPath();
  x.moveTo(gx(-.10), 0); x.lineTo(gx(.04), 0);
  x.quadraticCurveTo(gx(.05), r0, W, r0);
  x.lineTo(W, r1);
  x.quadraticCurveTo(gx(-.08), r1, gx(-.12), r0 * .5);
  x.closePath(); x.fill();
  // Kerb edge separating road and front audience pavement
  x.strokeStyle = INK; x.lineWidth = 5;
  x.beginPath(); x.moveTo(0, r1); x.lineTo(W, r1); x.stroke();
  x.fillStyle = '#d4bca0'; x.fillRect(0, r1 - H * .012, W, H * .022);
  // Warm golden pools of lantern light along the dusk road
  for (const [ux, uy] of [[.30, .30], [.52, .32], [.72, .33]]) {
    const g = x.createRadialGradient(W * ux, H * uy, 8, W * ux, H * uy, W * .12);
    g.addColorStop(0, 'rgba(255,232,140,.45)'); g.addColorStop(1, 'rgba(255,232,140,0)');
    x.fillStyle = g; x.fillRect(W * (ux - .14), H * (uy - .12), W * .28, H * .24);
  }
}

// Book cover medallion icon: Ada beside Mouse on the tiny stool with yellow ribbon
export function coverIcon(x, cx, cy, r) {
  x.save();
  const st = tinyStool(.034, { ribbon: true, daisy: true });
  const ss = r * .46 / st.c.height;
  x.drawImage(st.c, cx - r * .44 - st.c.width * ss * .5, cy + r * .55 - st.c.height * ss, st.c.width * ss, st.c.height * ss);
  const ac = cv(CHAR.W, CHAR.H); drawAda(ac.getContext('2d'), { pose: 'wave', eyes: 'happy', mouth: 'grin' });
  const as = r * 1.35 / CHAR.H;
  x.drawImage(ac, cx + r * .14 - CHAR.W * as * .5, cy + r * .68 - CHAR.G * as, CHAR.W * as, CHAR.H * as);
  const mc = cv(CHAR.W, CHAR.H); drawMouse(mc.getContext('2d'), { pose: 'offerDaisy', eyes: 'happy' });
  const ms = r * .58 / CHAR.H;
  x.drawImage(mc, cx - r * .44 - CHAR.W * ms * .5, cy + r * .36 - CHAR.G * ms, CHAR.W * ms, CHAR.H * ms);
  x.restore();
}