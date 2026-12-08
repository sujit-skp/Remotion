// The Little Bat Who Moved the Giant Pumpkin — paper-cut characters, props, and cutaway hollow-tree set (Canvas2D,
// paper-popup grammar: dark-brown ink, one hard crescent of shade, white cut border via finishCut).
// Characters are RIGGED PUPPETS matching Character/V2 PNG refs (Pock, 3 Baby Bats, Bear, Goat, Hedgehog).
import { mulberry, TAU, clamp } from '../engine/lib.js';
import { cv, finishCut, sh, blob, crescent, INK, rr, RES } from '../engine/paper.js';
import { cut, LW, LW2 } from '../engine/props.js';

export const PAL = {
  pock: '#9a84ba', pockS: '#786399',
  bat1: '#9c84be', bat2: '#ac94b8', bat3: '#94a4cc',
  earIn: '#f5b09a', cream: '#fff1d2',
  bear: '#b27f54', bearS: '#8d5f39',
  goat: '#ccb894', goatS: '#a6906d', horn: '#dcc496', hornS: '#b59c6e',
  hedge: '#b27f54', hedgeS: '#8d5f39', quill: '#8f623f', quillS: '#6e492c',
  pumpkin: '#ff8a1f', pumpkinS: '#dc650e', pumpkinL: '#ffb14a', stem: '#72b83e', stemS: '#4e8a24',
  scarf: '#e83848', scarfS: '#b82232',
  gold: '#ffd23f', goldS: '#d9a51c',
  wood: '#b87b46', woodS: '#8f5b2e', woodL: '#d49a62', bark: '#8a5832', barkS: '#663e20',
  blush: 'rgba(255,110,120,.38)', mouthIn: '#8a2a2a', tongue: '#ef6f6f',
};

function finish(x, bw, bh, fn, border = 16) {
  const W = cv(bw * RES, bh * RES), a = W.getContext('2d');
  a.scale(RES, RES); fn(a);
  x.clearRect(0, 0, x.canvas.width, x.canvas.height);
  x.drawImage(finishCut(W, border * RES, { grainA: .6 }), 0, 0);
}

const shade = (hex, k) => {
  const n = parseInt(hex.slice(1), 16), f = c => Math.round(clamp(c * k, 0, 255));
  return '#' + [f(n >> 16), f((n >> 8) & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
};

// ---------- shared face helpers (consistent with popup/dot/art.js) ----------
function eye(x, ex, ey, rx, ry, p, s = 1) {
  const { blink = 0, eyes = 'open', look = [0, 0] } = p;
  x.lineCap = 'round'; x.strokeStyle = INK;
  if (eyes === 'happy') { x.beginPath(); x.moveTo(ex - rx * 1.05, ey + ry * .15); x.quadraticCurveTo(ex, ey - ry * .85, ex + rx * 1.05, ey + ry * .15); x.lineWidth = 12 * s; x.stroke(); return; }
  if (eyes === 'closed' || blink > .85) { x.beginPath(); x.moveTo(ex - rx, ey); x.quadraticCurveTo(ex, ey + ry * .45, ex + rx, ey); x.lineWidth = 11 * s; x.stroke(); return; }
  if (eyes === 'squeeze') { const d = ex > (p.cx ?? ex) ? -1 : 1; x.beginPath(); x.moveTo(ex - rx * d, ey - ry * .45); x.lineTo(ex + rx * .7 * d, ey); x.lineTo(ex - rx * d, ey + ry * .45); x.lineWidth = 11 * s; x.stroke(); return; }
  const big = eyes === 'wide' ? 1.2 : 1, ryy = ry * big * (1 - blink * .9), rxx = rx * big;
  const lk = p.cross ? [ex > (p.cx ?? ex) ? -.7 : .7, .7] : look;
  const cx = ex + lk[0] * rx * .35, cy = ey + lk[1] * ry * .25;
  x.beginPath(); x.ellipse(cx, cy, rxx, ryy, 0, 0, TAU); x.fillStyle = INK; x.fill();
  if (ryy > ry * .35) {
    x.beginPath(); x.ellipse(cx - rxx * .28, cy - ryy * .38, rxx * .36, ryy * .3, -.2, 0, TAU); x.fillStyle = '#fff'; x.fill();
    x.beginPath(); x.ellipse(cx + rxx * .26, cy + ryy * .42, rxx * .16, ryy * .13, 0, 0, TAU); x.fill();
  }
}

function mouth(x, mx, my, w, p, s = 1) {
  let m = p.mouth || 'smile'; const talk = p.talk || 0;
  if (talk > .08 && (m === 'smile' || m === 'flat' || m === 'grin' || m === 'worried')) m = 'open';
  x.lineCap = 'round'; x.lineJoin = 'round'; x.strokeStyle = INK;
  const opening = (rx, ry) => {
    x.beginPath(); x.ellipse(mx, my + ry * .55, rx, ry, 0, 0, TAU); sh(x, PAL.mouthIn, 8 * s);
    x.save(); x.beginPath(); x.ellipse(mx, my + ry * .55, rx, ry, 0, 0, TAU); x.clip();
    x.beginPath(); x.ellipse(mx, my + ry * 1.3, rx * .7, ry * .55, 0, 0, TAU); x.fillStyle = PAL.tongue; x.fill(); x.restore();
  };
  if (m === 'smile') {
    x.beginPath(); x.moveTo(mx - w * .1, my - w * .05); x.quadraticCurveTo(mx + w * .35, my + w * .55, mx + w * .85, my - w * .05);
    x.lineWidth = 9 * s; x.stroke();
  } else if (m === 'flat') { x.beginPath(); x.moveTo(mx - w * .65, my + w * .1); x.lineTo(mx + w * .65, my + w * .1); x.lineWidth = 9 * s; x.stroke(); }
  else if (m === 'worried') { x.beginPath(); x.moveTo(mx - w * .75, my + w * .25); x.quadraticCurveTo(mx, my - w * .15, mx + w * .75, my + w * .25); x.lineWidth = 8 * s; x.stroke(); }
  else if (m === 'o') { x.beginPath(); x.ellipse(mx, my + w * .28, w * .34, w * .44, 0, 0, TAU); sh(x, PAL.mouthIn, 7 * s); }
  else { const amt = m === 'open' ? Math.max(.45, talk) : 1; opening(w * (m === 'grin' ? 1.05 : .85), w * (.35 + .55 * amt)); }
}

function brows(a, cx, cy, s, kind, dx, dy, len) {
  if (kind === 'none') return;
  a.lineCap = 'round'; a.strokeStyle = INK; a.lineWidth = 12 * s;
  for (const sx of [-1, 1]) {
    const bx = cx + sx * dx * s, by = cy - dy * s - (kind === 'up' ? 20 * s : 0);
    const inner = kind === 'angry' ? 16 * s : (kind === 'sad' || kind === 'worried') ? -16 * s : 0;
    a.beginPath(); a.moveTo(bx - sx * len * s, by + inner);
    a.quadraticCurveTo(bx, by - 14 * s + inner * .3, bx + sx * len * s, by - inner * .3); a.stroke();
  }
}

function limb(a, pts, w, col) {
  a.lineCap = 'round'; a.lineJoin = 'round';
  const path = () => {
    a.beginPath(); a.moveTo(...pts[0]);
    if (pts.length === 3) a.quadraticCurveTo(...pts[1], ...pts[2]); else a.lineTo(...pts[1]);
  };
  path(); a.lineWidth = w + LW * 1.15; a.strokeStyle = INK; a.stroke();
  path(); a.lineWidth = w; a.strokeStyle = col; a.stroke();
}

// ============ Cast metadata ============
export const BAT = { W: 1120, H: 1000, G: 940, BH: 860, AX: .5 };
export const BEAR = { W: 1080, H: 1120, G: 1060, BH: 980, AX: .5 };
export const GOAT = { W: 1020, H: 1100, G: 1040, BH: 960, AX: .5 };
export const HEDGE = { W: 1060, H: 1040, G: 980, BH: 900, AX: .5 };

export const CAST = {
  POCK: { name: 'Pock', fur: PAL.pock, wing: PAL.pock, hm: .042 },
  BABY1: { name: 'Baby Bat 1', fur: PAL.bat1, wing: PAL.bat1, hm: .029 },
  BABY2: { name: 'Baby Bat 2', fur: PAL.bat2, wing: PAL.bat2, hm: .028 },
  BABY3: { name: 'Baby Bat 3', fur: PAL.bat3, wing: '#9c8ec2', hm: .025 },
  BEAR: { name: 'Bear', fur: PAL.bear, hm: .072 },
  GOAT: { name: 'Goat', fur: PAL.goat, hm: .056 },
  HEDGE: { name: 'Hedgehog', fur: PAL.hedge, hm: .044 },
};

// ============ Bat rig (Pock + 3 Baby Bats) ============
// Pose: wingL/wingR angle (0 = spread as in ref, -0.7 = tucked/folded, +0.45 = flap up),
// hang: 0..1 (rotates upside down around center), speck: true (orange pumpkin speck on nose),
// hold: 'vine' | 'leaf', legL/legR, eyes/blink/look/mouth/talk/brow/head
export function drawBat(x, p = {}, C = CAST.POCK) {
  finish(x, BAT.W, BAT.H, a => {
    const cx = 560, fur = C.fur, furS = shade(fur, .78), wCol = C.wing || fur, wS = shade(wCol, .78);
    const hang = p.hang || 0, fold = p.fold || 0;
    a.save();
    if (hang) { a.translate(cx, 540); a.rotate(hang * Math.PI); a.translate(-cx, -540); }
    a.lineCap = 'round'; a.lineJoin = 'round';

    // wings (drawn behind torso)
    const drawWing = (sx, ang) => {
      a.save(); a.translate(cx + sx * 126, 600);
      a.rotate(sx * (-ang + fold * .72));
      a.scale(sx, 1 - fold * .28);
      const wp = () => {
        a.beginPath(); a.moveTo(0, -10);
        a.lineTo(185, -140);
        a.quadraticCurveTo(192, 0, 210, 95);
        a.quadraticCurveTo(148, 70, 122, 112);
        a.quadraticCurveTo(75, 76, 48, 108);
        a.quadraticCurveTo(18, 74, 0, 92);
        a.closePath();
      };
      crescent(a, wp, wS, 14, 12, wCol); wp(); sh(a, null, LW);
      a.strokeStyle = wS; a.lineWidth = 7;
      for (const [tx, ty] of [[122, 92], [60, 88]]) {
        a.beginPath(); a.moveTo(158, -105); a.quadraticCurveTo(tx * .85, ty * .4, tx, ty); a.stroke();
      }
      a.restore();
    };
    drawWing(-1, p.wingL ?? 0);
    drawWing(1, p.wingR ?? 0);

    // feet
    for (const [sx, lift] of [[-1, p.legL || 0], [1, p.legR || 0]]) {
      a.save(); a.translate(cx + sx * 76, 845 - lift * 40);
      a.beginPath(); a.ellipse(sx * 16, 22, 62, 30, 0, 0, TAU); sh(a, fur, LW);
      a.restore();
    }

    // plump body + cream belly
    const body = () => blob(a, cx, 680, 168, 185, .025, 3);
    crescent(a, body, furS, 28, 0, fur); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx, 705, 108, 125, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // head group
    a.save(); a.translate(cx, 515); a.rotate(p.head || 0); a.translate(-cx, -515);
    // pointed bat ears
    for (const [sx, ea] of [[-1, p.earL || 0], [1, p.earR || 0]]) {
      a.save(); a.translate(cx + sx * 126, 290); a.rotate(sx * (.18 + ea));
      const ep = () => {
        a.beginPath(); a.moveTo(-sx * 45, 25);
        a.quadraticCurveTo(-sx * 20, -110, sx * 48, -145);
        a.quadraticCurveTo(sx * 76, -35, sx * 46, 50);
        a.closePath();
      };
      crescent(a, ep, furS, 12, 8, fur); ep(); sh(a, null, LW);
      a.beginPath(); a.moveTo(-sx * 22, 16);
      a.quadraticCurveTo(-sx * 4, -75, sx * 36, -104);
      a.quadraticCurveTo(sx * 50, -28, sx * 32, 32);
      a.closePath(); a.fillStyle = PAL.earIn; a.fill();
      a.restore();
    }
    const head = () => blob(a, cx, 385, 198, 174, .02, 7);
    crescent(a, head, furS, 24, 18, fur); head(); sh(a, null, LW + 1);

    // muzzle + cheeks + eyes + brows + nose + mouth
    a.beginPath(); a.ellipse(cx, 445, 76, 52, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 116, 428, 28, 17, 0, 0, TAU); a.fill(); }
    eye(a, cx - 70, 368, 25, 36, { ...p, cx }, .92);
    eye(a, cx + 70, 368, 25, 36, { ...p, cx }, .92);
    brows(a, cx, 355, .62, p.brow || 'flat', 112, 92, 36);
    mouth(a, cx, 456, 30, p, .85);
    // dark bat nose
    a.beginPath(); a.moveTo(cx - 26, 412); a.quadraticCurveTo(cx, 404, cx + 26, 412);
    a.quadraticCurveTo(cx + 22, 438, cx, 442); a.quadraticCurveTo(cx - 22, 438, cx - 26, 412);
    a.closePath(); a.fillStyle = INK; a.fill();
    if (p.speck) {
      a.beginPath(); a.ellipse(cx + 5, 408, 24, 17, -.2, 0, TAU); sh(a, '#ff7a14', 6);
      a.beginPath(); a.arc(cx - 2, 404, 6, 0, TAU); a.fillStyle = '#ffe89c'; a.fill();
    }
    a.restore();

    // held vine or leaf (by toes or wingtip)
    if (p.hold === 'leaf') {
      a.save(); a.translate(cx + 125, 875); a.rotate(.35);
      a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(52, -40, 110, 0); a.quadraticCurveTo(52, 40, 0, 0); sh(a, '#84c948', LW2);
      a.beginPath(); a.moveTo(8, 0); a.lineTo(100, 0); a.lineWidth = 4; a.strokeStyle = PAL.stemS; a.stroke();
      a.restore();
    } else if (p.hold === 'vine') {
      a.save(); a.translate(cx, 882);
      a.beginPath(); a.moveTo(-175, 16); a.quadraticCurveTo(0, -14, 175, 18); a.lineWidth = 18; a.strokeStyle = INK; a.stroke();
      a.lineWidth = 10; a.strokeStyle = PAL.stem; a.stroke();
      for (const [lx, ly] of [[-100, 0], [105, 2]]) {
        a.beginPath(); a.ellipse(lx, ly - 15, 22, 11, -.4, 0, TAU); sh(a, PAL.stem, 4);
      }
      a.restore();
    }
    a.restore();
  });
}

// ============ Bear rig ============
// Pose: push (0..1, turns left toward pumpkin with Nella-style braced legs & both paws pressed forward left),
// fingerL (extends one paw left for the gentle one-finger test), lean, scruff, hold: 'vine'
export function drawBear(x, p = {}) {
  finish(x, BEAR.W, BEAR.H, a => {
    const cx = 540, fur = PAL.bear, furS = PAL.bearS, push = p.push || 0, lean = (p.lean || 0) - push * .23;
    a.save(); a.translate(cx, 1040); a.rotate(lean); a.translate(-cx, -1040);
    a.lineCap = 'round'; a.lineJoin = 'round';

    if (push > .5) {
      // Nella-style planted & braced stance facing left: back leg extended firmly behind (+x), front knee bent forward (-x)
      a.save(); a.translate(cx + 96, 862); a.rotate(-.44);
      const bLeg = () => { a.beginPath(); a.ellipse(0, 62, 44, 72, 0, 0, TAU); };
      crescent(a, bLeg, furS, 14, 0, furS); bLeg(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-26, 128, 72, 32, .42, 0, TAU); sh(a, furS, LW); a.restore();
      a.save(); a.translate(cx - 80, 864); a.rotate(.30);
      const fLeg = () => { a.beginPath(); a.ellipse(0, 54, 46, 66, 0, 0, TAU); };
      crescent(a, fLeg, furS, 14, 0, fur); fLeg(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-34, 110, 74, 34, -.28, 0, TAU); sh(a, fur, LW); a.restore();
      // far pushing arm reaching straight left into pumpkin surface
      a.save(); a.translate(cx - 125, 650); a.rotate(1.48);
      const farA = () => { a.beginPath(); a.ellipse(-16, 108, 48, 130, .08, 0, TAU); };
      crescent(a, farA, furS, 12, 8, furS); farA(); sh(a, null, LW);
      a.beginPath(); a.arc(-14, 232, 44, 0, TAU); sh(a, furS, LW); a.restore();
    } else {
      for (const [sx, lift] of [[-1, p.legL || 0], [1, p.legR || 0]]) {
        a.save(); a.translate(cx + sx * 82, 955 - lift * 36);
        a.beginPath(); a.ellipse(sx * 18, 22, 72, 34, 0, 0, TAU); sh(a, fur, LW);
        a.restore();
      }
    }
    // plump body + cream belly
    const body = () => blob(a, cx, 770, 205, 205, .025, 5);
    crescent(a, body, furS, 32, 0, fur); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx - push * 52, 785, 124 - push * 20, 140, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    if (push > .5) {
      // near pushing arm pressed forward left flush with the far paw
      a.save(); a.translate(cx - 80, 676); a.rotate(1.52);
      const nearA = () => { a.beginPath(); a.ellipse(-14, 116, 52, 136, .08, 0, TAU); };
      crescent(a, nearA, furS, 14, 10, fur); nearA(); sh(a, null, LW);
      a.beginPath(); a.arc(-14, 248, 46, 0, TAU); sh(a, fur, LW); a.restore();
    } else if (p.fingerL) {
      // right arm resting; left arm reaching straight left with one finger touching the pumpkin
      a.save(); a.translate(cx + 172, 650);
      const rA = () => { a.beginPath(); a.ellipse(22, 90, 52, 114, -.16, 0, TAU); };
      crescent(a, rA, furS, 14, 10, fur); rA(); sh(a, null, LW); a.restore();
      a.save(); a.translate(cx - 148, 655); a.rotate(1.48);
      const lA = () => { a.beginPath(); a.ellipse(-12, 102, 50, 124, .08, 0, TAU); };
      crescent(a, lA, furS, 14, 10, fur); lA(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-16, 238, 17, 48, 0, 0, TAU); sh(a, fur, LW2 + 1);
      a.restore();
    } else {
      // standard front arms
      const arm = (sx, ang, finger) => {
        a.save(); a.translate(cx + sx * 172, 650); a.rotate(-sx * ang);
        const ap = () => { a.beginPath(); a.ellipse(sx * 24, 92, 54, 118, -sx * .18, 0, TAU); };
        crescent(a, ap, furS, 14, 10, fur); ap(); sh(a, null, LW);
        if (finger) {
          a.beginPath(); a.ellipse(sx * 36, 198, 16, 36, -sx * .2, 0, TAU); sh(a, fur, LW2 + 1);
        }
        a.restore();
      };
      arm(-1, p.armL ?? 0, false);
      arm(1, p.armR ?? 0, p.finger);
    }

    if (p.hold === 'vine') {
      a.save(); a.translate(cx - 140, 740);
      a.beginPath(); a.ellipse(0, 0, 68, 42, -.2, 0, TAU); a.lineWidth = 18; a.strokeStyle = INK; a.stroke();
      a.lineWidth = 10; a.strokeStyle = PAL.stem; a.stroke();
      a.restore();
    }

    // head + round ears (shifted slightly left in three-quarter left push/finger pose)
    const fx = push > .5 || p.fingerL ? -36 : 0;
    a.save(); a.translate(cx, 580); a.rotate(p.head || 0); a.translate(-cx, -580);
    for (const sx of [-1, 1]) {
      a.save(); a.translate(cx + sx * 168 + fx * .4, 255);
      a.beginPath(); a.arc(0, 0, 78, 0, TAU); sh(a, fur, LW);
      a.beginPath(); a.arc(0, 4, 46, 0, TAU); a.fillStyle = PAL.earIn; a.fill();
      a.restore();
    }
    const head = () => blob(a, cx, 415, 224, 196, .02, 9);
    crescent(a, head, furS, 28, 20, fur); head(); sh(a, null, LW + 1);
    if (p.scruff) {
      a.strokeStyle = INK; a.lineWidth = 11;
      for (const dx of [-60, -24, 12, 48]) {
        a.beginPath(); a.moveTo(cx + dx, 226); a.lineTo(cx + dx * 1.18 + 14, 174); a.stroke();
      }
    }
    a.beginPath(); a.ellipse(cx + fx, 480, 86, 58, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + fx + sx * 124, 458, 30, 17, 0, 0, TAU); a.fill(); }
    eye(a, cx + fx - 72, 396, 26, 38, { ...p, cx: cx + fx }, .95);
    eye(a, cx + fx + 72, 396, 26, 38, { ...p, cx: cx + fx }, .95);
    brows(a, cx + fx, 382, .65, p.brow || 'flat', 114, 96, 38);
    mouth(a, cx + fx, 492, 32, p, .9);
    a.beginPath(); a.ellipse(cx + fx, 454, 28, 19, 0, 0, TAU); a.fillStyle = INK; a.fill();
    a.restore();
    a.restore();
  });
}

// ============ Goat rig (with collar bells + horn-bell gag + left-facing push stance) ============
export function drawGoat(x, p = {}) {
  finish(x, GOAT.W, GOAT.H, a => {
    const cx = 510, fur = PAL.goat, furS = PAL.goatS, push = p.push || 0, lean = (p.lean || 0) - push * .21;
    a.save(); a.translate(cx, 1020); a.rotate(lean); a.translate(-cx, -1020);
    a.lineCap = 'round'; a.lineJoin = 'round';

    if (push > .5) {
      a.save(); a.translate(cx + 88, 845); a.rotate(-.42);
      const bL = () => { a.beginPath(); a.ellipse(0, 56, 38, 66, 0, 0, TAU); };
      crescent(a, bL, furS, 12, 0, furS); bL(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-24, 114, 62, 28, .38, 0, TAU); sh(a, furS, LW); a.restore();
      a.save(); a.translate(cx - 72, 850); a.rotate(.26);
      const fL = () => { a.beginPath(); a.ellipse(0, 50, 40, 60, 0, 0, TAU); };
      crescent(a, fL, furS, 12, 0, fur); fL(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-28, 102, 64, 30, -.24, 0, TAU); sh(a, fur, LW); a.restore();
      a.save(); a.translate(cx - 110, 645); a.rotate(1.46);
      const farA = () => { a.beginPath(); a.ellipse(-14, 96, 42, 116, .08, 0, TAU); };
      crescent(a, farA, furS, 10, 8, furS); farA(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-14, 210, 26, 22, 0, 0, TAU); sh(a, INK, LW2); a.restore();
    } else {
      for (const [sx, lift] of [[-1, p.legL || 0], [1, p.legR || 0]]) {
        a.save(); a.translate(cx + sx * 74, 935 - lift * 36);
        a.beginPath(); a.ellipse(sx * 16, 22, 62, 30, 0, 0, TAU); sh(a, fur, LW);
        a.restore();
      }
    }
    const body = () => blob(a, cx, 760, 178, 185, .025, 4);
    crescent(a, body, furS, 28, 0, fur); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx - push * 42, 780, 110 - push * 16, 124, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // collar + brass bells
    const sw = p.bellRing ? Math.sin((p.bellT || 0) * 18) * 14 : 0;
    a.beginPath(); a.moveTo(cx - 115, 595); a.quadraticCurveTo(cx - push * 26, 640, cx + 115 - push * 20, 595);
    a.lineWidth = 22; a.strokeStyle = INK; a.stroke();
    a.lineWidth = 12; a.strokeStyle = PAL.scarf; a.stroke();
    for (const bx of [cx - 28 - push * 26 + sw, cx + 28 - push * 26 + sw]) {
      a.beginPath(); a.arc(bx, 636, 18, 0, TAU); sh(a, PAL.gold, LW2 + 1);
      a.beginPath(); a.arc(bx, 642, 4, 0, TAU); a.fillStyle = INK; a.fill();
    }
    if (p.bellRing) {
      a.strokeStyle = PAL.gold; a.lineWidth = 8;
      for (const sx of [-1, 1]) {
        a.beginPath(); a.arc(cx - push * 26 + sx * 62, 636, 26, sx < 0 ? 2.3 : -.8, sx < 0 ? 3.9 : .8); a.stroke();
      }
    }

    if (push > .5) {
      a.save(); a.translate(cx - 72, 668); a.rotate(1.50);
      const nearA = () => { a.beginPath(); a.ellipse(-12, 104, 46, 122, .08, 0, TAU); };
      crescent(a, nearA, furS, 12, 8, fur); nearA(); sh(a, null, LW);
      a.beginPath(); a.ellipse(-12, 222, 28, 24, 0, 0, TAU); sh(a, INK, LW2); a.restore();
    } else {
      for (const [sx, ang] of [[-1, p.armL ?? 0], [1, p.armR ?? 0]]) {
        a.save(); a.translate(cx + sx * 148, 650); a.rotate(-sx * ang);
        const ap = () => { a.beginPath(); a.ellipse(sx * 20, 82, 46, 102, -sx * .2, 0, TAU); };
        crescent(a, ap, furS, 12, 8, fur); ap(); sh(a, null, LW);
        a.restore();
      }
    }

    // head + horizontal ears + curved horns + goatee
    const fx = push > .5 ? -32 : 0;
    a.save(); a.translate(cx, 565); a.rotate(p.head || 0); a.translate(-cx, -565);
    for (const sx of [-1, 1]) {
      a.save(); a.translate(cx + sx * 176 + fx * .4, 345); a.rotate(sx * .12);
      a.beginPath(); a.ellipse(sx * 45, 0, 74, 34, 0, 0, TAU); sh(a, fur, LW);
      a.restore();
      a.save(); a.translate(cx + sx * 86 + fx * .4, 260); a.scale(sx, 1);
      a.beginPath(); a.moveTo(-18, 12); a.quadraticCurveTo(10, -82, 65, -118);
      a.quadraticCurveTo(58, -42, 26, 20); a.closePath();
      crescent(a, () => {
        a.beginPath(); a.moveTo(-18, 12); a.quadraticCurveTo(10, -82, 65, -118);
        a.quadraticCurveTo(58, -42, 26, 20); a.closePath();
      }, PAL.hornS, 10, 8, PAL.horn);
      a.beginPath(); a.moveTo(-18, 12); a.quadraticCurveTo(10, -82, 65, -118);
      a.quadraticCurveTo(58, -42, 26, 20); a.closePath(); sh(a, null, LW);
      if (sx === 1 && p.bellHorn) {
        a.beginPath(); a.arc(38, -56, 22, 0, TAU); sh(a, PAL.gold, LW2 + 1);
        a.beginPath(); a.arc(38, -50, 5, 0, TAU); a.fillStyle = INK; a.fill();
      }
      a.restore();
    }
    const head = () => blob(a, cx, 405, 198, 180, .02, 8);
    crescent(a, head, furS, 24, 18, fur); head(); sh(a, null, LW + 1);

    a.beginPath(); a.ellipse(cx + fx, 480, 96, 56, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.beginPath(); a.moveTo(cx + fx - 40, 524); a.quadraticCurveTo(cx + fx, 626, cx + fx + 6, 626);
    a.quadraticCurveTo(cx + fx + 12, 626, cx + fx + 40, 524); a.closePath(); sh(a, PAL.cream, LW);
    a.fillStyle = INK;
    for (const sx of [-1, 1]) { a.beginPath(); a.arc(cx + fx + sx * 28, 468, 8, 0, TAU); a.fill(); }
    eye(a, cx + fx - 68, 386, 24, 34, { ...p, cx: cx + fx }, .92);
    eye(a, cx + fx + 68, 386, 24, 34, { ...p, cx: cx + fx }, .92);
    brows(a, cx + fx, 372, .62, p.brow || 'flat', 106, 86, 34);
    mouth(a, cx + fx + 8, 494, 28, p, .84);
    a.restore();
    a.restore();
  });
}

// ============ Hedgehog rig (with spiky crown + optional wound vine) ============
export function drawHedgehog(x, p = {}) {
  finish(x, HEDGE.W, HEDGE.H, a => {
    const cx = 530, fur = PAL.hedge, furS = PAL.hedgeS;
    a.lineCap = 'round'; a.lineJoin = 'round';

    // spiky prickle halo behind head and body
    a.beginPath();
    const spikes = 17;
    for (let i = 0; i <= spikes; i++) {
      const u = i / spikes, ang = -Math.PI * 1.18 + u * Math.PI * 1.36;
      const rOut = (i % 2 ? 320 : 255) + (Math.abs(u - .5) * 20);
      const px = cx + Math.cos(ang) * rOut * 1.05, py = 530 + Math.sin(ang) * rOut * .95;
      if (i === 0) a.moveTo(px, py); else a.lineTo(px, py);
    }
    a.quadraticCurveTo(cx, 780, cx - 230, 740); a.closePath();
    crescent(a, () => {
      a.beginPath(); a.ellipse(cx, 520, 290, 290, 0, 0, TAU);
    }, PAL.quillS, 24, 16, PAL.quill);
    a.beginPath();
    for (let i = 0; i <= spikes; i++) {
      const u = i / spikes, ang = -Math.PI * 1.18 + u * Math.PI * 1.36;
      const rOut = (i % 2 ? 320 : 255) + (Math.abs(u - .5) * 20);
      const px = cx + Math.cos(ang) * rOut * 1.05, py = 530 + Math.sin(ang) * rOut * .95;
      if (i === 0) a.moveTo(px, py); else a.lineTo(px, py);
    }
    a.quadraticCurveTo(cx, 780, cx - 230, 740); a.closePath(); sh(a, null, LW + 1);

    // optional green vine wound around the prickles
    if (p.vineWrap) {
      a.strokeStyle = INK; a.lineWidth = 20;
      for (const yv of [320, 440, 560]) {
        a.beginPath(); a.moveTo(cx - 245, yv); a.quadraticCurveTo(cx, yv - 45, cx + 245, yv + 12); a.stroke();
        a.lineWidth = 11; a.strokeStyle = PAL.stem; a.stroke(); a.lineWidth = 20; a.strokeStyle = INK;
      }
    }

    // feet
    for (const [sx, lift] of [[-1, p.legL || 0], [1, p.legR || 0]]) {
      a.save(); a.translate(cx + sx * 76, 875 - lift * 30);
      a.beginPath(); a.ellipse(sx * 16, 22, 64, 30, 0, 0, TAU); sh(a, fur, LW);
      a.restore();
    }
    // body + cream belly
    const body = () => blob(a, cx, 710, 178, 175, .025, 6);
    crescent(a, body, furS, 26, 0, fur); body(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx, 730, 114, 122, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();

    // arms
    for (const [sx, ang] of [[-1, p.armL ?? 0], [1, p.armR ?? 0]]) {
      a.save(); a.translate(cx + sx * 150, 610); a.rotate(-sx * ang);
      const ap = () => { a.beginPath(); a.ellipse(sx * 20, 78, 46, 98, -sx * .18, 0, TAU); };
      crescent(a, ap, furS, 12, 8, fur); ap(); sh(a, null, LW);
      a.restore();
    }

    // head
    const head = () => blob(a, cx, 420, 198, 178, .02, 11);
    crescent(a, head, furS, 22, 18, fur); head(); sh(a, null, LW + 1);
    a.beginPath(); a.ellipse(cx, 480, 80, 54, 0, 0, TAU); a.fillStyle = PAL.cream; a.fill();
    a.fillStyle = PAL.blush;
    for (const sx of [-1, 1]) { a.beginPath(); a.ellipse(cx + sx * 116, 460, 28, 16, 0, 0, TAU); a.fill(); }
    eye(a, cx - 68, 404, 24, 34, { ...p, cx }, .92);
    eye(a, cx + 68, 404, 24, 34, { ...p, cx }, .92);
    brows(a, cx, 390, .62, p.brow || 'flat', 106, 86, 34);
    mouth(a, cx, 492, 28, p, .84);
    a.beginPath(); a.ellipse(cx, 456, 26, 18, 0, 0, TAU); a.fillStyle = INK; a.fill();
  });
}

// ============ Set & Props ============
// Hollow oak tree (cutaway on the left for the bat home + outer bark wall with doorway arch & high knothole)
export const TREE_W = .30, TREE_H = .24;
export function hollowTree(wm = TREE_W, hm = TREE_H) {
  return cut(wm, hm, (x, W, H) => {
    const rx = u => W * u, ry = v => H * v;
    // lush leafy oak canopy top
    for (const [u, v, rw, rh, col, shd, sd] of [
      [.22, .22, .2, .16, '#4fa346', '#3a7d34', 1],
      [.55, .20, .22, .17, '#5cbf4c', '#409438', 2],
      [.38, .14, .24, .16, '#6cd054', '#4aa83c', 3],
    ]) {
      const p = () => blob(x, rx(u), ry(v), rx(rw), ry(rh), .05, sd);
      crescent(x, p, shd, 18, 14, col); p(); sh(x, null, LW);
    }
    // main flared oak trunk
    const trk = () => {
      x.beginPath(); x.moveTo(rx(.14), ry(.98));
      x.quadraticCurveTo(rx(.22), ry(.65), rx(.20), ry(.28));
      x.lineTo(rx(.56), ry(.28));
      x.quadraticCurveTo(rx(.54), ry(.68), rx(.68), ry(.98));
      x.quadraticCurveTo(rx(.42), ry(1.02), rx(.14), ry(.98)); x.closePath();
    };
    crescent(x, trk, PAL.barkS, 28, 0, PAL.bark); trk(); sh(x, null, LW + 1);
    x.strokeStyle = PAL.barkS; x.lineWidth = 6; x.lineCap = 'round';
    for (const [u, y0, y1] of [[.49, .36, .62], [.53, .45, .86], [.22, .34, .56]]) {
      x.beginPath(); x.moveTo(rx(u), ry(y0)); x.quadraticCurveTo(rx(u - .01), ry((y0 + y1) / 2), rx(u), ry(y1)); x.stroke();
    }
    // cozy cutaway bat hollow (left-center) + floor + perch branch
    const hol = () => {
      x.beginPath(); x.moveTo(rx(.22), ry(.94));
      x.quadraticCurveTo(rx(.19), ry(.56), rx(.24), ry(.44));
      x.quadraticCurveTo(rx(.33), ry(.38), rx(.43), ry(.48));
      x.quadraticCurveTo(rx(.45), ry(.68), rx(.43), ry(.94));
      x.closePath();
    };
    hol(); x.fillStyle = '#5c361c'; x.fill();
    x.save(); hol(); x.clip();
    x.fillStyle = '#734625'; x.fillRect(rx(.20), ry(.42), rx(.26), ry(.38));
    x.fillStyle = '#a36b3c'; x.fillRect(rx(.18), ry(.88), rx(.30), ry(.1));
    rr(x, rx(.21), ry(.48), rx(.23), ry(.035), 10); sh(x, '#8d572e', LW2);
    x.restore();
    hol(); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();

    // tree front doorway opening (right side of hollow — sized so the giant pumpkin completely fills it)
    const door = () => {
      x.beginPath(); x.moveTo(rx(.45), ry(.96));
      x.lineTo(rx(.45), ry(.70));
      x.quadraticCurveTo(rx(.52), ry(.60), rx(.59), ry(.70));
      x.lineTo(rx(.59), ry(.96)); x.closePath();
    };
    door(); x.fillStyle = '#3a1f0f'; x.fill(); x.lineWidth = LW; x.strokeStyle = INK; x.stroke();

    // small knothole high on the trunk where Pock slips out
    x.beginPath(); x.ellipse(rx(.51), ry(.39), rx(.038), ry(.036), 0, 0, TAU);
    sh(x, '#3d2110', LW);
    x.beginPath(); x.ellipse(rx(.51), ry(.39), rx(.05), ry(.048), 0, 0, TAU);
    x.lineWidth = 6; x.strokeStyle = PAL.barkS; x.stroke();
  }, { pad: 24, border: 12 });
}

export function fleckProp(wm = .012) {
  return cut(wm, wm, (x, W, H) => {
    x.beginPath(); x.ellipse(W * .5, H * .5, W * .44, H * .36, -.3, 0, TAU); sh(x, '#ff7a14', 5);
    x.beginPath(); x.arc(W * .38, H * .42, W * .14, 0, TAU); aDot(x, W * .38, H * .42, W * .14, '#ffe08a');
  }, { ay: .5, border: 5 });
}
function aDot(x, cx, cy, r, col) { x.beginPath(); x.arc(cx, cy, r, 0, TAU); x.fillStyle = col; x.fill(); }

// Giant ribbed orange pumpkin with curved green stem & curly tendrils (Thumbnails A/B)
export function giantPumpkin(wm = .115) {
  return cut(wm, wm * .86, (x, W, H) => {
    const cx = W * .5, cy = H * .58, rx = W * .46, ry = H * .38;
    // curly green stem + tendril on top
    x.beginPath(); x.moveTo(cx - W * .04, H * .25);
    x.quadraticCurveTo(cx - W * .02, H * .04, cx + W * .07, H * .04);
    x.quadraticCurveTo(cx + W * .09, H * .14, cx + W * .05, H * .25);
    x.closePath(); sh(x, PAL.stem, LW);
    x.beginPath(); x.moveTo(cx + W * .05, H * .14);
    x.bezierCurveTo(cx + W * .2, H * .02, cx + W * .24, H * .22, cx + W * .15, H * .2);
    x.lineWidth = 8; x.strokeStyle = PAL.stemS; x.stroke();

    // pumpkin outer lobes
    const base = () => { x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, TAU); };
    crescent(x, base, PAL.pumpkinS, 28, 22, PAL.pumpkin); base(); sh(x, null, LW + 1);
    for (const k of [-.65, -.32, 0, .32, .65]) {
      x.beginPath(); x.ellipse(cx + k * rx * .46, cy, rx * (.34 - Math.abs(k) * .12), ry * .98, 0, 0, TAU);
      x.lineWidth = 7; x.strokeStyle = PAL.pumpkinS; x.stroke();
    }
    // bright highlights
    x.fillStyle = 'rgba(255,245,210,.55)';
    x.beginPath(); x.ellipse(cx - rx * .36, cy - ry * .38, rx * .12, ry * .16, -.4, 0, TAU); x.fill();
    x.beginPath(); x.ellipse(cx - rx * .1, cy - ry * .48, rx * .07, ry * .1, -.2, 0, TAU); x.fill();
  }, { border: 12 });
}

export function stoneProp(wm = .048) {
  return cut(wm, wm * .72, (x, W, H) => {
    const p = () => blob(x, W * .5, H * .62, W * .44, H * .36, .06, 12);
    crescent(x, p, '#7e8894', 14, 12, '#a8b2be'); p(); sh(x, null, LW);
    x.beginPath(); x.ellipse(W * .35, H * .44, W * .12, H * .06, -.3, 0, TAU); x.fillStyle = 'rgba(255,255,255,.45)'; x.fill();
  }, { border: 10 });
}

export function rootProp(wm = .042) {
  return cut(wm, wm * .46, (x, W, H) => {
    const p = () => {
      x.beginPath(); x.moveTo(W * .04, H * .94);
      x.bezierCurveTo(W * .16, H * .34, W * .44, H * .14, W * .72, H * .44);
      x.quadraticCurveTo(W * .88, H * .62, W * .96, H * .90);
      x.quadraticCurveTo(W * .72, H * .98, W * .52, H * .80);
      x.quadraticCurveTo(W * .30, H * .96, W * .04, H * .94); x.closePath();
    };
    crescent(x, p, PAL.barkS, 12, 8, PAL.bark); p(); sh(x, null, LW);
    x.strokeStyle = PAL.barkS; x.lineWidth = 6; x.lineCap = 'round';
    x.beginPath(); x.moveTo(W * .26, H * .68); x.quadraticCurveTo(W * .48, H * .42, W * .72, H * .64); x.stroke();
  }, { border: 10 });
}

// Wooden harvest cart with wheel and fluttering red scarf on its handle
export function harvestCart(wm = .12) {
  return cut(wm, wm * .75, (x, W, H) => {
    // handle + fluttering red scarf tucked close left of cart bed
    x.beginPath(); x.moveTo(W * .28, H * .55); x.lineTo(W * .12, H * .45);
    x.lineWidth = 14; x.strokeStyle = INK; x.stroke(); x.lineWidth = 8; x.strokeStyle = PAL.woodS; x.stroke();
    x.beginPath(); x.moveTo(W * .15, H * .47);
    x.bezierCurveTo(W * .09, H * .62, W * .19, H * .74, W * .11, H * .86);
    x.lineTo(W * .19, H * .84);
    x.bezierCurveTo(W * .25, H * .70, W * .18, H * .58, W * .20, H * .49);
    x.closePath(); sh(x, PAL.scarf, LW2 + 1);

    // wooden cart bed (open top so the pumpkin settles inside!)
    rr(x, W * .24, H * .34, W * .7, H * .4, 14); sh(x, PAL.wood, LW);
    x.strokeStyle = PAL.woodS; x.lineWidth = 6;
    for (const u of [.42, .6, .78]) { x.beginPath(); x.moveTo(W * u, H * .36); x.lineTo(W * u, H * .72); x.stroke(); }
    rr(x, W * .22, H * .3, W * .74, H * .1, 8); sh(x, PAL.woodL, LW2 + 1);

    // spoked cart wheel
    x.beginPath(); x.arc(W * .58, H * .78, H * .19, 0, TAU); sh(x, PAL.woodS, LW);
    x.beginPath(); x.arc(W * .58, H * .78, H * .12, 0, TAU); sh(x, PAL.woodL, LW2);
    x.beginPath(); x.arc(W * .58, H * .78, H * .04, 0, TAU); sh(x, INK, 2);
  }, { border: 12 });
}

export function vineProp(wm = .09) {
  return cut(wm, wm * .45, (x, W, H) => {
    x.beginPath(); x.moveTo(W * .06, H * .6);
    x.bezierCurveTo(W * .35, H * .2, W * .65, H * .85, W * .94, H * .45);
    x.lineWidth = 18; x.strokeStyle = INK; x.stroke();
    x.lineWidth = 10; x.strokeStyle = PAL.stem; x.stroke();
    for (const [u, v, r] of [[.28, .38, -.4], [.55, .64, .3], [.78, .5, -.3]]) {
      x.save(); x.translate(W * u, H * v); x.rotate(r);
      x.beginPath(); x.ellipse(0, -14, 22, 11, 0, 0, TAU); sh(x, PAL.stem, 4); x.restore();
    }
  }, { border: 8 });
}

export function leafProp(wm = .024) {
  return cut(wm, wm * .7, (x, W, H) => {
    x.beginPath(); x.moveTo(W * .1, H * .5); x.quadraticCurveTo(W * .5, H * .05, W * .9, H * .5);
    x.quadraticCurveTo(W * .5, H * .95, W * .1, H * .5); x.closePath(); sh(x, '#8fd04a', LW2);
    x.beginPath(); x.moveTo(W * .15, H * .5); x.lineTo(W * .84, H * .5); x.lineWidth = 4; x.strokeStyle = PAL.stemS; x.stroke();
  }, { ay: .5, border: 6 });
}

export function moonProp(wm = .06) {
  return cut(wm, wm, (x, W, H) => {
    const p = () => { x.beginPath(); x.arc(W * .5, H * .5, W * .44, 0, TAU); };
    crescent(x, p, '#f2c864', 12, 10, '#fff2b2'); p(); sh(x, null, LW);
    x.fillStyle = 'rgba(230,180,80,.4)';
    for (const [u, v, r] of [[.36, .4, .09], [.62, .58, .12], [.55, .32, .06]]) {
      x.beginPath(); x.arc(W * u, H * v, W * r, 0, TAU); x.fill();
    }
  }, { ay: .5, border: 12 });
}

// ---------- Cover medallion: Pock & the giant pumpkin ----------
export function coverIcon(x, cx, cy, r) {
  x.save();
  x.fillStyle = '#4f7a3e'; x.beginPath(); x.ellipse(cx, cy + r * .74, r * .95, r * .18, 0, 0, TAU); x.fill();
  x.restore();
  const pm = giantPumpkin(.12).c;
  const ps = r * 1.05 / pm.width;
  x.drawImage(pm, cx + r * .16 - pm.width * ps / 2, cy + r * .76 - pm.height * ps, pm.width * ps, pm.height * ps);
  const b = cv(BAT.W * RES, BAT.H * RES);
  drawBat(b.getContext('2d'), { eyes: 'happy', mouth: 'grin', wingL: .25, wingR: .25 }, CAST.POCK);
  const bs = r * 1.15 / BAT.H / RES;
  x.drawImage(b, cx - r * .42 - BAT.W * RES * bs / 2, cy + r * .78 - BAT.G * RES * bs, BAT.W * RES * bs, BAT.H * RES * bs);
}
