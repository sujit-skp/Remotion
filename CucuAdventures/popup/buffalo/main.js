// The Buffalo Who Knew That Wasn't Grandma — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Built from popup/dot/main.js (Story 14) machinery: every time comes from timeline.json, ?res=2 renders 4K, default 1080p.
// Two spreads: Spread 1 = Grandma's cottage (cutaway kitchen on the left, exterior front door + low daisy window + muddy path
// on the right); Spread 2 = The orchard (apple tree with kite, ladder, postman, rolling hills), joined by two page turns
// (before line 35 and before line 43).
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track } from '../engine/lib.js';
import * as P from '../engine/props.js';
import { cv, GRAIN, setRes, sh, crescent, rr, INK } from '../engine/paper.js';
import { makeBook, coverCanvases, texOf, BW, BD, PG } from '../engine/book.js';
import { cutMesh, particles, blobShadow } from '../engine/cutmesh.js';
import { makePost } from '../engine/post.js';
import * as A from './art.js';
import * as HUD from './hud.js';

const Q = new URLSearchParams(location.search), RQ = +(Q.get('res') || 1);
const R3 = +(Q.get('r3d') || RQ);
setRes(RQ);
const W = 1920, H = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(Math.round(W * R3), Math.round(H * R3), false); renderer.domElement.style.width = W + 'px'; renderer.domElement.style.height = H + 'px';
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ovC = document.getElementById('ov'); ovC.width = W * RQ; ovC.height = H * RQ; ovC.style.width = W + 'px'; ovC.style.height = H + 'px';
const OX = ovC.getContext('2d');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .003, 30);
const post = makePost(renderer, scene, cam, Math.round(W * R3), Math.round(H * R3));

// ================= timing =================
await Promise.all(['500 40px Fredoka', '600 40px Fredoka', '700 40px Fredoka', '40px "Lilita One"'].map(f => document.fonts.load(f, 'Aa')));
const TL = await (await fetch('timeline.json')).json();
const LN = id => TL.lines.find(l => l.id === id);
const WD = (id, w, k = 0) => { const ws = LN(id).words.filter(x => x.w.toLowerCase().replace(/[^a-z']/g, '').startsWith(w)); if (!ws[k]) throw new Error(`word "${w}"#${k} not in line ${id}`); return ws[k].s; };
const DUR = TL.duration;
const talking = (id, t) => { const l = LN(id); if (t < l.start || t > l.end) return 0; for (const w of l.words) if (t >= w.s - .02 && t <= w.e) { const k = (t - w.s) / Math.max(.08, w.e - w.s); return Math.round((.35 + .65 * Math.abs(Math.sin(k * Math.PI * Math.max(1, Math.round((w.e - w.s) / .16))))) * 3) / 3; } return 0; };
const talkOf = sp => { const ids = TL.lines.filter(l => l.speaker === sp).map(l => l.id); return t => { for (const id of ids) { const v = talking(id, t); if (v) return v; } return 0; }; };
const buttercupTalk = talkOf('BUTTERCUP'), grandmaTalk = talkOf('GRANDMA'), willowTalk = talkOf('WILLOW'), grannyFakeTalk = talkOf('WILLOW GRANNY');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;
const q5 = t => Math.floor(t * 5) / 5;

// book: cold open → shuts on its cover → reopens on Spread 1 (Cottage); page turns to Spread 2 (Orchard) at 35, back to Spread 1 at 43; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const END0 = WD(77, 'if') + .2, SHUT2a = WD(77, 'ask'), SHUT2 = SHUT2a + 1.3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const T1 = turn(LN(34).end + .5, 1, 2);   // Cottage -> Orchard before line 35
const T2 = turn(LN(42).end + .5, 2, 1);   // Orchard -> Cottage before line 43
const TURNS = [T1, T2];
const SEG = {
  1: [[-100, CLOSE0], [RISE0, T1.a - .25], [T2.b - .6, END0]],
  2: [[T1.b - .6, T2.a - .25]],
};
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[sp]) {
    const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7);
    const dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45));
    k = Math.max(k, Math.min(up, dn));
  }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z);
const S2 = (t, z = .15) => spreadK(2, t, z);
const isOrchard = t => t >= T1.a + .45 && t < T2.a + .45;

// ================= the room (same desk as Stories 10-14) =================
const hdr = await new RGBELoader().loadAsync('../assets/lythwood_lounge_2k.hdr'); hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.background = hdr; scene.backgroundBlurriness = .35;
scene.backgroundRotation.set(0, 2.3 + Math.PI, 0); scene.environmentRotation.set(0, 2.3, 0);
const tl = new THREE.TextureLoader();
const wt = n => { const t = tl.load(`../assets/walnut_${n}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); t.anisotropy = 12; return t; };
const wdiff = wt('diff'); wdiff.colorSpace = THREE.SRGBColorSpace;
const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: wdiff, normalMap: wt('nor'), roughnessMap: wt('rough'), color: '#c9a88a', envMapIntensity: .8 }));
desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);
const gl = new GLTFLoader();
async function prop3(name, x, z, s, ry) { const m = (await gl.loadAsync(`../assets/${name}/${name}.gltf`)).scene; m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry; m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(m); return m; }
const lamp = await prop3('desk_lamp_arm_01', -.36, .5, .55, -.76);
lamp.traverse(o => { if (o.isMesh && o.material.name.includes('light')) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd9a0'); o.material.emissiveIntensity = 6; } });
const tea = await prop3('tea_set_01', 0, 0, 1, 0);
{ const keep = { tea_set_01_teapot_01: [.54, .22, .5], tea_set_01_teapot_01_lid: [.54, .22, .5], tea_set_01_cup_small_01: [.38, .5, 2.2], tea_set_01_saucer_circular_04: [.38, .5, 0] }, dead = [];
  tea.traverse(o => { if (!o.name.startsWith('tea_set_01_')) return; const k = keep[o.name]; if (!k) dead.push(o); else { o.position.x = k[0]; o.position.z = k[1]; o.rotation.y = k[2]; } });
  dead.forEach(o => o.parent && o.parent.remove(o)); tea.traverse(o => { if (o.name === 'tea_set_01_cup_small_01') o.position.y += .012; }); }

// ================= the book =================
const cover = coverCanvases((x, cx, cy, r) => {
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#7fd2ff'); g.addColorStop(.55, '#d4f2ff'); g.addColorStop(.56, '#8ee068'); g.addColorStop(1, '#5fb844');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#a83c32', gold: '#ffd84f', lines: [['The Buffalo', '114px "Lilita One"', .26], ['Who Knew', '122px "Lilita One"', .43], ["That Wasn't Grandma", '88px "Lilita One"', .60], ['a Cucu Adventures pop-up book', '600 50px Fredoka', .80]] });
const book = makeBook(cover, '#a83c32'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const mountains = (x, seed, col, base, amp, n = 5) => { const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4); x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base); } x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill(); };
function skyPage(x, orchard) {
  grad(x, orchard ? [[0, '#4ea8f0'], [.6, '#9fe0ff'], [1, '#e8f9e4']] : [[0, '#62b6f6'], [.6, '#b4e4ff'], [1, '#eefae8']]);
  clouds2d(x, orchard ? 9 : 4, 'rgba(255,250,238,.95)', 6, .06, .32);
  mountains(x, orchard ? 12 : 4, orchard ? '#94b8e6' : '#a8bce8', .82, .12, 5);
  mountains(x, orchard ? 14 : 5, orchard ? '#6ec478' : '#7ecc88', .92, .09, 7);
}
const TEX = {
  sky1: page(x => skyPage(x, false)),
  sky2: page(x => skyPage(x, true)),
  ground1: page(x => A.cottageGround(x, PW, PH, mx, gx, gz)),
  ground2: page(x => A.orchardGround(x, PW, PH, gx, gz)),
};

// ================= pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.0, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? false, box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] };
  POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };

// Spread 1: Grandma's Cottage (within |x| <= .15, z <= .23)
const CX_COT = .012, CZ_COT = .090;
const DOOR_X = CX_COT + A.cottageX(A.DOOR_U), DOOR_HINGE = CX_COT + A.cottageX(A.DOOR_U - .05);
const WIN_X = CX_COT + A.cottageX(A.WINDOW_U), WIN_Y = .0172;
const COT = popper(1, A.cottage(), CX_COT, 0, CZ_COT, { d: .06 });
// dark interior backing behind the cut-out doorway arch so open door reveals cozy interior behind Willow
{ const backDoor = P.cut(.034, .078, (x, W, H) => { x.fillStyle = '#4a3022'; x.fillRect(0, 0, W, H); }, { border: 0 });
  popper(1, backDoor, DOOR_X, 0, CZ_COT - .006, { d: .06 }); }
// Background hills/bushes behind cottage
popper(1, P.hill(.26, .062, '#9ad87c', '#74b85a', 21, { bumps: 3 }), -.09, 0, .016, { d: .02 });
popper(1, P.hill(.26, .068, '#8ed270', '#6ab050', 22, { bumps: 3 }), .10, 0, .022, { d: .03 });
popper(1, P.bush(.065, .032, '#5cb640', '#459430', 23), -.165, 0, .042, { d: .08 });
popper(1, P.bush(.065, .034, '#66c048', '#4a9a34', 24), .168, 0, .046, { d: .08 });
// Kitchen interior props (left side of cottage, each at unique z)
const FP_POS = [-.116, 0, .098], PEG_POS = [-.068, .032, .095], CUPB_POS = [-.016, 0, .104];
const KTBL_POS = [-.092, 0, .135], CHAIR_POS = [-.044, 0, .132];
popper(1, A.coatPeg(.048), PEG_POS[0], PEG_POS[1], PEG_POS[2], { d: .12 });
popper(1, A.fireplace(.074), FP_POS[0], FP_POS[1], FP_POS[2], { d: .14 });
popper(1, A.cupboard(.064), CUPB_POS[0], CUPB_POS[1], CUPB_POS[2], { d: .16 });
popper(1, A.kitchenTable(.050), KTBL_POS[0], KTBL_POS[1], KTBL_POS[2], { d: .22 });
// Exterior cottage props (right side)
const BARREL_POS = [.128, 0, .102], DAISY_POS = [.088, 0, .122];
popper(1, A.rainBarrel(.046), BARREL_POS[0], BARREL_POS[1], BARREL_POS[2], { d: .15 });
const DAISIES = popper(1, A.daisies(.028), DAISY_POS[0], DAISY_POS[1], DAISY_POS[2], { d: .2, sway: .02 });

// Spread 2: The Orchard (page turn before line 35; all within |x| <= .15, z <= .23)
popper(2, A.orchard(), 0, 0, .045, { d: .06 });
popper(2, A.appleTree(.135, 3), -.128, 0, .085, { d: .12 });
popper(2, A.appleTree(.150, 1), .108, 0, .095, { d: .15 });
const LADDER_POS = [.094, 0, .108], KITE_POS = [.116, .105, .102];
const LADDER = popper(2, A.ladder(.114), LADDER_POS[0], LADDER_POS[1], LADDER_POS[2], { d: .18 });
LADDER.m.rotation.z = -.12;

// ================= moving props =================
const cut1 = it => { const m = cutMesh(it); S.add(m); return m; };
const doorM = cut1(A.cottageDoor(.034, .077));
const curtainM = cut1(A.windowCurtain(.017));
const chairPlainM = cut1(A.kitchenChair(.033, false));
const chairScarfM = cut1(A.kitchenChair(.033, true));
const tpotM = cut1(A.teaPot(.022));
const cupsM = [0, 1, 2].map(() => cut1(A.teaCup(.012)));
const woolM = cut1(A.woolBall(.016, true));
const basketM = cut1(A.basketRolls(.028));
const kiteM = cut1(A.kite(.040));
const bpCloseM = cut1(A.bootPrints(.024, 'close'));
const bpFartherM = cut1(A.bootPrints(.026, 'farther'));
const bpFarM = cut1(A.bootPrints(.028, 'far'));
for (const bp of [bpCloseM, bpFartherM, bpFarM]) {
  bp.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = -3; o.material.polygonOffsetUnits = -6; } });
}

// 3D red wool tangle strands (lines 45-62: chair -> ear, teapot, cupboard handle)
const woolMat = new THREE.MeshStandardMaterial({ color: A.PAL.scarf, roughness: .7 });
function makeStrand() {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.0009, .0009, 1, 6), woolMat);
  S.add(m); return m;
}
function placeStrand(m, a, b, vis) {
  m.visible = vis; if (!vis) return;
  const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), mid = va.clone().add(vb).multiplyScalar(.5);
  const dir = vb.clone().sub(va), len = dir.length();
  m.position.copy(mid); m.scale.set(1, len, 1);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
}
const strandEar = makeStrand(), strandPot = makeStrand(), strandCupb = makeStrand();
const potLoopM = new THREE.Mesh(new THREE.TorusGeometry(.008, .0009, 6, 20), woolMat);
S.add(potLoopM);

// ================= thought cloud illustrations (full colour, 560x400) =================
function memCanvas(fn) {
  const c = cv(560, 400), x = c.getContext('2d');
  x.lineCap = 'round'; x.lineJoin = 'round'; fn(x, 560, 400);
  return c;
}
const memPickle = memCanvas((x, W, H) => {
  // wooden pickle barrel with Buttercup's hindquarters + horns peeking + green pickles!
  rr(x, 180, 140, 200, 210, 24); sh(x, A.PAL.wood, 7);
  for (const hy of [190, 290]) { rr(x, 174, hy, 212, 22, 6); sh(x, '#5a6270', 5); }
  x.beginPath(); x.ellipse(280, 145, 96, 28, 0, 0, TAU); sh(x, '#503418', 6);
  // green pickles popping out
  for (const [px, py, r] of [[225, 130, -.3], [335, 132, .3], [280, 118, 0]]) {
    x.save(); x.translate(px, py); x.rotate(r); rr(x, -16, -32, 32, 64, 16); sh(x, '#66be48', 5); x.restore();
  }
  // Buttercup's head tucked down into barrel (horns + ears visible at rim!)
  x.save(); x.translate(280, 145);
  for (const sx of [-1, 1]) {
    x.beginPath(); x.ellipse(sx * 64, -36, 24, 12, sx * .5, 0, TAU); sh(x, A.PAL.horn, 5);
  }
  x.beginPath(); x.arc(0, -18, 52, Math.PI, TAU); sh(x, A.PAL.buttercup, 6);
  x.restore();
});
const memHoofprints = memCanvas((x, W, H) => {
  // warm cream cottage floorboards with muddy brown hoofprints
  x.fillStyle = '#f8e2b8'; x.fillRect(40, 60, 480, 280);
  x.strokeStyle = '#d4a66a'; x.lineWidth = 5;
  for (let y = 100; y <= 300; y += 50) { x.beginPath(); x.moveTo(40, y); x.lineTo(520, y); x.stroke(); }
  for (const [hx, hy, rot] of [[140, 250, -.2], [220, 210, .15], [305, 175, -.15], [395, 140, .2]]) {
    x.save(); x.translate(hx, hy); x.rotate(rot);
    for (const sx of [-1, 1]) {
      x.beginPath(); x.ellipse(sx * 12, 0, 10, 18, sx * .15, 0, TAU); sh(x, A.PAL.mud, 4, A.PAL.mudS);
    }
    x.restore();
  }
});
const memWhistle = memCanvas((x, W, H) => {
  // sunny path + tiny Buttercup blowing whistle + "pfft"
  x.fillStyle = '#92dc64'; x.fillRect(40, 250, 480, 110);
  x.fillStyle = '#d6a06c'; x.beginPath(); x.moveTo(40, 320); x.quadraticCurveTo(280, 270, 520, 300); x.lineTo(520, 360); x.lineTo(40, 360); x.closePath(); x.fill();
  const bc = cv(320, 360); A.drawButtercup(bc.getContext('2d'), { mouth: 'whistle', cheeks: 1, eyes: 'happy', look: [.4, 0] });
  x.drawImage(bc, 70, 30, 250, 280);
  x.font = 'italic 54px "Lilita One"'; x.fillStyle = '#6ec4ff'; x.strokeStyle = INK; x.lineWidth = 10;
  x.strokeText('pfft!', 360, 165); x.fillText('pfft!', 360, 165);
});
const memGrandmaListen = memCanvas((x, W, H) => {
  // Grandma smiling warmly with hand raised near ear listening
  const gc = cv(360, 380); A.drawGrandma(gc.getContext('2d'), { bonnet: false, eyes: 'happy', mouth: 'smile', armR: [1.5, 1.3], head: -.1, look: [-.5, 0] });
  x.drawImage(gc, 110, 10, 280, 340);
  x.strokeStyle = '#ff9d42'; x.lineWidth = 7;
  for (const r of [24, 44]) { x.beginPath(); x.arc(165, 145, r, Math.PI * .7, Math.PI * 1.3); x.stroke(); }
});
const memTwoCups = memCanvas((x, W, H) => {
  // Grandma's table with TWO matching blue-polka-dot teacups
  rr(x, 60, 260, 440, 46, 12); sh(x, A.PAL.wood, 6);
  for (const cx of [185, 365]) {
    x.beginPath(); x.ellipse(cx, 252, 56, 16, 0, 0, TAU); sh(x, '#fffdf5', 5);
    rr(x, cx - 38, 192, 76, 56, 14); sh(x, '#ffffff', 5);
    x.beginPath(); x.arc(cx + 40, 218, 16, -1.2, 1.2); x.lineWidth = 8; x.strokeStyle = INK; x.stroke(); x.lineWidth = 4; x.strokeStyle = '#fff'; x.stroke();
    x.fillStyle = '#4fb6ff'; for (const dx of [-16, 0, 16]) { x.beginPath(); x.arc(cx + dx, 220, 5.5, 0, TAU); x.fill(); }
  }
  x.font = '700 44px Fredoka'; x.fillStyle = '#b97543'; x.textAlign = 'center'; x.fillText('2 cups', 280, 110);
});
const memSparrowCup = memCanvas((x, W, H) => {
  // cute sparrow perched in a warm steaming cup warming its feet
  x.beginPath(); x.ellipse(280, 305, 86, 22, 0, 0, TAU); sh(x, '#fffdf5', 5);
  rr(x, 210, 200, 140, 96, 22); sh(x, '#ffffff', 6);
  x.beginPath(); x.arc(356, 245, 22, -1.2, 1.2); x.lineWidth = 9; x.strokeStyle = INK; x.stroke(); x.lineWidth = 5; x.strokeStyle = '#fff'; x.stroke();
  x.fillStyle = '#4fb6ff'; for (const dx of [-30, 0, 30]) { x.beginPath(); x.arc(280 + dx, 246, 7, 0, TAU); x.fill(); }
  // warm steam curls
  x.strokeStyle = 'rgba(255,180,140,.85)'; x.lineWidth = 6;
  for (const sx of [200, 360]) { x.beginPath(); x.moveTo(sx, 185); x.quadraticCurveTo(sx - 16, 155, sx + 10, 130); x.stroke(); }
  // happy little brown sparrow sitting inside rim
  x.beginPath(); x.ellipse(280, 175, 42, 34, 0, 0, TAU); sh(x, '#a87d56', 6);
  x.beginPath(); x.arc(280, 132, 32, 0, TAU); sh(x, '#a87d56', 6);
  x.beginPath(); x.moveTo(270, 138); x.lineTo(294, 144); x.lineTo(270, 152); x.closePath(); sh(x, A.PAL.beak, 4);
  x.fillStyle = INK; x.beginPath(); x.arc(266, 126, 4.5, 0, TAU); x.arc(290, 126, 4.5, 0, TAU); x.fill();
});
const memWillowBrother = memCanvas((x, W, H) => {
  // Willow smiling while knitting a cosy red scarf for her little wolf brother
  x.save();
  const wc = cv(320, 360); A.drawWillow(wc.getContext('2d'), { bonnet: false, eyes: 'happy', mouth: 'smile', hold: 'knit' });
  x.drawImage(wc, 30, 20, 260, 300);
  // tiny cute wolf cub wearing a red scarf on the right
  x.translate(390, 240);
  rr(x, -42, -20, 84, 96, 36); sh(x, A.PAL.willow, 6);
  x.beginPath(); x.arc(0, -48, 48, 0, TAU); sh(x, A.PAL.willow, 6);
  for (const sx of [-1, 1]) {
    x.beginPath(); x.moveTo(sx * 20, -86); x.lineTo(sx * 38, -124); x.lineTo(sx * 44, -76); x.closePath(); sh(x, A.PAL.willow, 5);
  }
  x.fillStyle = INK; x.beginPath(); x.arc(-16, -50, 5, 0, TAU); x.arc(16, -50, 5, 0, TAU); x.fill();
  x.beginPath(); x.ellipse(0, -34, 22, 14, 0, 0, TAU); x.fillStyle = A.PAL.cream; x.fill();
  rr(x, -44, -14, 88, 22, 10); sh(x, A.PAL.scarf, 5);
  rr(x, 10, 4, 22, 46, 8); sh(x, A.PAL.scarf, 5);
  x.restore();
});
const memWhistleIdea = memCanvas((x, W, H) => {
  // shiny wooden whistle + cheerful music notes
  x.save(); x.translate(220, 210); x.rotate(-.3);
  rr(x, -90, -24, 180, 48, 16); sh(x, A.PAL.woodL, 7);
  rr(x, -110, -14, 34, 28, 8); sh(x, A.PAL.gold, 6);
  x.restore();
  x.fillStyle = '#7a3ad0'; x.font = 'bold 88px Fredoka';
  x.fillText('♪', 350, 160); x.fillText('♫', 415, 225);
});

// ================= characters (cards redrawn per pose, quantised) =================
const CARDS = [];
function dynCard(cw, ch, hm, ax, ay, draw) {
  const c = cv(cw * RQ, ch * RQ), t = texOf(c), wm = hm * cw / ch;
  const geo = new THREE.PlaneGeometry(wm, hm); geo.translate(wm / 2 - ax * wm, ay * hm - hm / 2, 0);
  const front = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .85, side: THREE.FrontSide });
  const backM = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .92, side: THREE.BackSide });
  backM.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = vec3(.94,.91,.85);'); }; backM.customProgramCacheKey = () => 'cardback';
  const f = new THREE.Mesh(geo, front), b = new THREE.Mesh(geo, backM); f.castShadow = true; f.receiveShadow = b.receiveShadow = true;
  f.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5, side: THREE.DoubleSide });
  const body = new THREE.Group(); body.add(f, b); const root = new THREE.Group(); root.add(body);
  let key = '';
  CARDS.push({ c, root });
  return { root, body, hm, cw, ch, ax, ay, canvas: c,
    pose(p) { const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 24) / 24 : v); if (k === key) return; key = k; draw(c.getContext('2d'), p); t.needsUpdate = true; },
    at(px, py) { return new THREE.Vector3((px - ax * cw) * (hm / ch), (ay * ch - py) * (hm / ch), .001).applyMatrix4(body.matrixWorld); } };
}
const buttercup = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.BUTTERCUP.hm, .5, A.CHAR.G / A.CHAR.H, A.drawButtercup);
const grandma   = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.GRANDMA.hm,   .5, A.CHAR.G / A.CHAR.H, A.drawGrandma);
const willow    = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.WILLOW.hm,    .5, A.CHAR.G / A.CHAR.H, A.drawWillow);
const postman   = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.POSTMAN.hm,   .5, A.CHAR.G / A.CHAR.H, A.drawPostman);
const robin     = dynCard(A.ROBIN.W, A.ROBIN.H, A.CAST.ROBIN.hm,   .5, A.ROBIN.G / A.ROBIN.H, A.drawRobin);
const CAST_CARDS = [buttercup, grandma, willow, postman, robin];
for (const c of CAST_CARDS) S.add(c.root);
const shadows = CAST_CARDS.map(c => { const s = blobShadow(.016 * c.hm / .096, .34); S.add(s); return s; });

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const noteTex = spriteTex((x, n) => { x.fillStyle = '#7a3ad0'; x.strokeStyle = '#fff'; x.lineWidth = n * .06; x.beginPath(); x.ellipse(n * .36, n * .74, n * .17, n * .12, -.4, 0, TAU); x.stroke(); x.fill(); x.fillRect(n * .48, n * .14, n * .08, n * .6); x.beginPath(); x.moveTo(n * .52, n * .14); x.quadraticCurveTo(n * .8, n * .24, n * .78, n * .44); x.lineWidth = n * .08; x.strokeStyle = '#7a3ad0'; x.stroke(); }, 128);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [], NOTES = [];
const sparkle = particles(quad, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(2.4, 1.9, .9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 160, billboard((i, t) => {
  const R = mulberry(i * 13 + 5);
  if (i < 90) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.2, .2, R()), y: k * (.08 + R() * .1), z: lerp(.1, .26, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 90) % Math.max(1, SPARK.length)]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; return { x: e[1] + Math.cos(a) * .012 * k * sp, y: e[2] + .004 + k * .012 * sp, z: e[3] + Math.sin(a) * .006, s: .0035 * sp * Math.sin(k * Math.PI), spin: t * 3 };
})); S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 24 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .7; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k); return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
})); S.add(puffs); PS.push(puffs);
const notes = particles(quad, new THREE.MeshBasicMaterial({ map: noteTex, transparent: true, depthWrite: false }), 60, billboard((i, t) => {
  const e = NOTES[(i / 12) | 0]; if (!e) return null; const R = mulberry(i * 7 + 2), t0 = e[0] + (i % 12) * e[4] / 12, k = (t - t0) / 1.6; if (k < 0 || k > 1) return null;
  return { x: e[1] + Math.sin(k * 6 + i) * .01 + (R() - .5) * .02, y: e[2] + k * .035, z: e[3], s: .008 * Math.sin(k * Math.PI), spin: Math.sin(t * 3 + i) * .3 };
})); S.add(notes); PS.push(notes);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .55;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .35, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .08, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  setBasket: WD(1, 'set'),
  stepFwd: WD(3, 'one'), stepBack: WD(3, 'three'),
  lookDown: WD(6, 'looked'),
  doorCrack0: WD(10, 'cracked'), doorCrack1: LN(10).end,
  rattle: WD(14, 'rattle'),
  shakeHead: WD(16, 'shook'),
  pickBasket: WD(19, 'picked'),
  crouch0: WD(22, 'bent'), crouch1: LN(22).end + .2,
  chairScarf0: LN(25).start,
  straighten: LN(27).start, peepAgain: LN(28).start,
  print1: LN(30).start, print2: LN(31).start, print3: LN(32).start,
  trotOff: WD(34, 'toward') - .3,
  browsUp: WD(38, 'eyebrows'),
  sneeze: WD(43, 'sneeze'),
  crash: WD(44, 'crash'),
  curtainShut: LN(47).end + .1,
  blow1: WD(52, 'pfft'),
  daisyShake: WD(53, 'shook'),
  blow2: WD(54, 'pfft'), blow2Note: WD(54, 'wee'),
  curtainLift0: WD(55, 'went'), curtainLift1: LN(55).end,
  doorCrack2a: WD(59, 'opened'), doorCrack2b: LN(59).end,
  unwindEar: WD(60, 'unwound') + .5,
  freePot: WD(61, 'freed') + .5,
  untieChair: WD(62, 'untied') + .5,
  runHoof: WD(65, 'ran'),
  cupsOut: WD(67, 'three'),
  bonnetBack: WD(67, 'put'),
  whistle1: WD(69, 'lifted'),
  whistleClear: WD(70, 'clear'),
  chairNote: WD(71, 'second'),
  robinNest: WD(74, 'nest') - .3,
  grandmaLean: WD(75, 'leaned'),
  moral: LN(76).start,
  wave: LN(77).start,
};

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
function along(t, keys) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3], moving: false };
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ax, ay, az] = keys[i], [t1, bx, by, bz] = keys[i + 1];
    if (t < t1) {
      const k = keys[i + 1][4] === 'lin' ? seg(t, t0, t1) : eio(seg(t, t0, t1));
      const d = Math.hypot(bx - ax, by - ay, bz - az);
      return { x: lerp(ax, bx, k), y: lerp(ay, by, k), z: lerp(az, bz, k), moving: d > 1e-4 && d / Math.max(.01, t1 - t0) < 1 && k > 0 && k < 1 };
    }
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], moving: false };
}
const walkLegs = (p, t, sp = 9) => { const ph = q5(t) * sp; p.legL = Math.max(0, Math.sin(ph)) * .32; p.legR = Math.max(0, -Math.sin(ph)) * .32; };

// ================= cast positions & poses =================
// Depth assignments (no two overlapping cards share z within .0004):
// Spread 1: willow@door=.0875, cottage=.090, curtain=.0918, door=.093, willow@kitchen=.124/.158, chair=.132,
//   table=.135, teapot=.138, robin=.140, buttercup@ext=.145, grandma@ext=.152, grandma@kit=.162, buttercup@kit=.166
// Spread 2: tree=.095, kite=.102, ladder=.108, postman=.114, grandma=.142, buttercup=.148

const BUTTERCUP_KEYS = [
  [0, .092, 0, .145], [CLOSE0, .092, 0, .145],
  // arrives walking up path with basket (1..2)
  [OPEN1, .142, 0, .155, 'lin'], [T.setBasket - .2, .088, 0, .145],
  // 3: one step forward, three steps back
  [T.stepFwd - .05, .088, 0, .145], [T.stepFwd + .45, .074, 0, .142],
  [T.stepBack - .05, .074, 0, .142], [T.stepBack + .9, .106, 0, .148],
  // 19: picks up basket and walks around to daisy window
  [T.pickBasket, .106, 0, .148], [T.pickBasket + .8, .082, 0, .135], [LN(19).end + .2, .122, 0, .142],
  // 20-28: beside rain barrel & daisy window
  [LN(29).end, .122, 0, .142],
  // 30-34: by the path prints, then trots off right toward orchard
  [LN(30).start - .1, .052, 0, .145, 'lin'], [T1.a - .6, .052, 0, .145], [T1.a + .25, .185, 0, .148],
  // Spread 2 (Orchard): trots in from left -> two-shot spot
  [T1.b - .3, -.1, 0, .138, 'lin'], [LN(35).end - .5, -.03, 0, .138],
  [T2.a, -.03, 0, .138],
  // Back to Spread 1 (Cottage outside daisy window, lines 43-59)
  [T2.b - .4, .118, 0, .146, 'lin'], [LN(60).start - .32, .118, 0, .146],
  /* Inside kitchen (lines 60-77): moved on the cut to KITCHEN (LN(60) - .3), never walking through the wall on camera */
  [LN(60).start - .3, -.085, 0, .166, 'lin'],
  [T.runHoof - .3, -.085, 0, .166], [T.runHoof + .4, -.055, 0, .166],
  [LN(66).end + .3, -.055, 0, .166], [LN(67).start - .2, -.095, 0, .166],
  [DUR, -.095, 0, .166],
];
function buttercupState(t) {
  const sp = isOrchard(t) ? 2 : 1;
  const k = spreadK(sp, t, .15);
  const a = along(t, BUTTERCUP_KEYS);
  const qt = q5(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt), mouth: 'smile', talk: buttercupTalk(t), brow: 'none',
    look: [-.5, 0], turn: -.3, armL: [.18, .12], armR: [.18, .12], tailT: qt * 2.1, scarf: true,
  };
  if (t < CLOSE0) { p.startle = 1; p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  // 1: carries basket until setting it down
  if (t > OPEN0 && t < T.setBasket + .1) { p.hold = 'basket'; }
  if (t >= T.setBasket - .1 && t <= T.setBasket + .5) { p.lean = .35; p.armR = [.9, .6]; }
  // 3: startle pose on 3 steps back
  if (inLine(3, t) && t >= T.stepBack - .1) { p.startle = 1; p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; p.armL = [.9, .4]; p.armR = [.9, .4]; }
  // 4-5: thinking
  if (inLine(4, t) || inLine(5, t)) { p.look = [-.7, -.5]; p.brow = 'up'; }
  // 6: looks down at clean hooves
  if (inLine(6, t, .1, .2)) { p.head = .22; p.look = [0, 1]; p.brow = 'up'; }
  // 7: puzzled speaking
  if (inLine(7, t, .1, .2)) { p.brow = 'worried'; p.armR = [1.1, .9]; p.look = [-.6, -.1]; }
  // 11-12: watching door & finger to chin thinking
  if (inLine(11, t)) { p.eyes = 'wide'; p.brow = 'up'; p.look = [-.8, -.2]; }
  if (inLine(12, t, .1, .2)) { p.armR = [1.3, 1.25]; p.look = [-.4, -.5]; p.brow = 'up'; }
  // 16: shakes head
  if (inLine(16, t, 0, .2)) { p.head = Math.sin((qt - LN(16).start) * 14) * .16; p.brow = 'up'; p.mouth = 'flat'; }
  // 19-21: carries basket around to window
  if (t >= T.pickBasket && t <= LN(19).end + .3) { p.hold = 'basket'; }
  // 22, 26, 28, 45: crouch & peek at daisy window
  if (inLine(22, t, .1, .4) || inLine(23, t) || inLine(24, t) || inLine(25, t) || inLine(26, t, 0, .3) || inLine(28, t, .1, .3) || inLine(45, t, .1, .3)) {
    const c = (inLine(22, t) ? ss(seg(t, T.crouch0, T.crouch0 + .4)) : 1);
    p.crouch = c; p.look = [-.8, .1]; p.turn = -.4;
    if (inLine(26, t)) { p.armR = [1.2, 1.1]; p.brow = 'up'; }
  }
  if (inLine(27, t)) { p.crouch = 1 - ss(seg(t, LN(27).start, LN(27).start + .5)); p.brow = 'worried'; }
  // 30-34: looking down at boot prints, then turns right to trot
  if (t >= LN(30).start && t <= LN(33).end + .5) { p.turn = .35; p.look = [.6, .7]; p.head = .12; p.hold = 'basket'; }
  if (t >= T.trotOff && t <= T1.a) { p.turn = .6; p.look = [.8, 0]; p.hold = 'basket'; }
  // 35-42: Orchard
  if (t >= T1.b - .6 && t <= T2.a) {
    p.turn = .5; p.look = [.8, -.1];
    if (inLine(35, t)) p.hold = 'basket';
    if (inLine(37, t)) { p.armR = [1.1, .9]; p.mouth = 'open'; }
    if (inLine(38, t, 0, .4) || inLine(40, t)) { p.look = [.8, -.3]; }
    if (inLine(42, t)) { p.eyes = 'happy'; }
  }
  // 43-49: outside cottage by daisy window
  if (t >= T2.b - .6 && t < LN(50).start) {
    p.turn = -.4; p.look = [-.7, 0];
    if (inLine(43, t)) { p.eyes = 'wide'; p.earL = .2; p.earR = -.2; }
    if (inLine(48, t) || inLine(49, t)) { p.armR = [1.3, 1.25]; p.look = [-.3, -.5]; p.brow = 'up'; }
  }
  // 50-59: sits outside daisy window, blows whistle
  if (t >= LN(50).start - .2 && t <= LN(59).end + .2) {
    p.sit = 1; p.turn = -.4; p.look = [-.8, -.1];
    if (inLine(52, t) || inLine(54, t)) { p.mouth = 'blow'; p.cheeks = 1; p.eyes = 'squeeze'; }
    if (inLine(57, t)) { p.eyes = 'happy'; p.armR = [1.1, .8]; }
  }
  // 60-66: unwinding & scarf strip inspection
  if (t >= LN(60).start - .5 && t < LN(67).start) {
    p.turn = .45; p.look = [.8, 0];
    if (inLine(60, t) || inLine(61, t) || inLine(62, t)) { p.armR = [1.2, .9]; p.armL = [.9, .6]; }
    if (inLine(65, t) || inLine(66, t)) { p.eyes = 'happy'; p.brow = 'up'; }
  }
  // 67-77: kitchen tea party, whistle, robin, moral & goodbye
  if (t >= LN(67).start && t <= DUR) {
    p.turn = .2; p.look = [.4, 0];
    if (t >= T.whistle1 && t <= LN(70).end + .2) { p.head = -.15; p.mouth = 'whistle'; p.cheeks = 1; p.eyes = 'happy'; }
    if (inLine(71, t) || inLine(72, t) || inLine(73, t)) { p.look = [.8, .6]; p.eyes = 'wide'; p.brow = 'up'; }
    if (t >= LN(75).start && t <= LN(75).end + .2) { p.head = -.12; p.mouth = 'whistle'; p.cheeks = 1; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.wave) { const wv = Math.sin(qt * 8) * .3; p.armR = [2.4, .3 + wv]; }
  }
  if (a.moving) walkLegs(p, t, 8);
  return { k, x: a.x, y: a.y, z: a.z, pose: p };
}

const GRANDMA_KEYS = [
  // Spread 2 (Orchard): starts steadying ladder, steps into two-shot
  [T1.b - .6, .054, 0, .1355], [LN(35).end - .2, .054, 0, .1355], [LN(36).start + .4, .036, 0, .1355],
  [T2.a, .036, 0, .1355],
  // Back to Spread 1 (Cottage outside, lines 43-59)
  [T2.b - .4, .072, 0, .152, 'lin'], [LN(60).start - .32, .072, 0, .152],
  /* Kitchen (lines 60-77): moved on the cut to KITCHEN */
  [LN(60).start - .3, -.135, 0, .162, 'lin'],
  [T.grandmaLean - .2, -.135, 0, .162], [T.grandmaLean + .5, -.12, 0, .162],
  [T.moral - .3, -.13, 0, .162], [DUR, -.13, 0, .162],
];
function grandmaState(t) {
  const vis = t >= T1.b - .6;
  const sp = isOrchard(t) ? 2 : 1;
  const k = spreadK(sp, t, .15);
  const a = along(t, GRANDMA_KEYS);
  const qt = q5(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt, 1.3), mouth: 'smile', talk: grandmaTalk(t), brow: 'none',
    look: [.2, 0], turn: .2, armL: [.2, .15], armR: [.2, .15], tailT: qt * 1.5,
    bonnet: t >= T.bonnetBack, // bonnet OFF until line 67, then Grandma wears it!
  };
  if (isOrchard(t)) {
    p.turn = inLine(35, t) ? .4 : -.4; p.look = inLine(35, t) ? [.6, -.4] : [-.7, 0];
    if (inLine(35, t)) { p.armR = [1.4, .3]; } // steadying ladder
    if (inLine(38, t, 0, .4)) { p.brow = 'up'; p.eyes = 'wide'; p.mouth = 'o'; }
    if (inLine(39, t) || inLine(41, t) || inLine(42, t)) { p.eyes = 'happy'; }
  } else if (t >= T2.b - .6 && t < LN(60).start) {
    p.turn = .2; p.look = [.6, 0];
    if (inLine(43, t)) { p.eyes = 'wide'; p.brow = 'up'; }
    if (inLine(50, t, 0, 8)) { p.eyes = 'happy'; }
  } else if (t >= LN(60).start) {
    p.turn = .35; p.look = [.6, 0];
    if (inLine(60, t) || inLine(61, t) || inLine(62, t)) { p.armR = [1.1, .9]; }
    if (inLine(65, t) || inLine(66, t)) { p.eyes = 'happy'; }
    if (inLine(67, t)) { p.armR = [1.2, .8]; }
    if (inLine(71, t) || inLine(72, t) || inLine(73, t)) { p.look = [.8, .5]; p.eyes = 'wide'; p.brow = 'up'; }
    if (inLine(75, t, 0, .4)) { p.lean = .75; p.eyes = 'happy'; p.look = [.9, .1]; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.wave) { const wv = Math.sin(qt * 8 + 1) * .3; p.armL = [2.4, .3 + wv]; }
  }
  if (a.moving) walkLegs(p, t, 7.5);
  return { k, x: a.x, y: a.y, z: a.z, pose: p, vis };
}

const WILLOW_KEYS = [
  // Behind front door (lines 0-19)
  /* peeking out past the door's free (left) edge: in front of the wall, behind the door panel, lowered so the head sits in the doorway */
  [0, DOOR_X - .016, -.018, CZ_COT + .0012], [LN(15).end + .3, DOOR_X - .016, -.018, CZ_COT + .0012],
  /* after "One, of course!" she slides back behind the door panel, then is gone (inside) */
  [LN(15).end + .7, DOOR_X - .002, -.018, CZ_COT + .0012], [LN(20).start - .42, DOOR_X - .002, -.018, CZ_COT + .0012],
  /* In kitchen (lines 20-49): moved on the cut to WINDOW_EXT (LN(20) - .4), where she is hidden */
  [LN(20).start - .4, -.056, 0, .140, 'lin'], [LN(49).end, -.056, 0, .140],
  // In kitchen closer to window/right (lines 50-59, visible in COTTAGE_TWO)
  [LN(50).start - .25, -.026, 0, .158, 'lin'], [LN(59).end, -.026, 0, .158],
  // In kitchen center-right for unwinding, scarf inspection, & tea party (lines 60-77)
  [LN(60).start - .3, .0, 0, .158], [LN(74).start - .2, .0, 0, .158],
  [LN(74).start + .4, -.01, 0, .158], [T.moral - .2, .005, 0, .158], [DUR, .005, 0, .158],
];
/* lines meant to be heard, not seen: line 2 is Willow's fake-Grandma voice from behind the shut door */
const VOICE_ONLY = new Set([2]);
function willowState(t) {
  /* inside the kitchen she sits at the frame edge of the outside shots (window / path): left out of those shots, switched only at their cuts */
  const shNow = SHOTS[shotIndex(t)], outside = shNow && (shNow.src === WINDOW_EXT || shNow.src === PATH_PRINTS);
  const behindShutDoor = t < T.doorCrack0 || (t > LN(15).end + .7 && t < LN(20).start - .4);
  const vis = !isOrchard(t) && !behindShutDoor && !(outside && t > LN(19).end + .2);
  const k = S1(t, .15);
  const a = along(t, WILLOW_KEYS);
  const qt = q5(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt, 2.2), mouth: 'smile',
    talk: willowTalk(t) || grannyFakeTalk(t),
    brow: 'none', look: [-.3, 0], turn: -.35, armL: [.2, .15], armR: [.2, .15], tailT: qt * 2.4,
    bonnet: t < T.bonnetBack, // bonnet ON until line 67!
  };
  // At door (lines 0-19): peeking right toward Buttercup
  if (t <= LN(19).end + .2) {
    p.turn = .45; p.look = [.8, 0]; p.head = .12; p.earL = -.12; p.earR = .14;
  }
  // 20-29: knitting in the kitchen (tail with white tip, paws in wool, knitting scarf onto chair)
  else if (t < LN(43).start) {
    p.turn = inLine(23, t, .2, .6) ? -.7 : -.35; p.look = [.3, .4];
    p.hold = (inLine(24, t) ? 'tangled' : 'knit');
  }
  // 43-49: sneeze, crash, tangled in wool!
  else if (t < LN(55).start) {
    p.hold = 'tangled'; p.sneeze = inLine(43, t); p.brow = 'worried';
    if (inLine(43, t)) { p.eyes = 'squeeze'; p.mouth = 'o'; }
    if (inLine(47, t)) { p.turn = .3; p.look = [.8, 0]; }
  }
  // 55-59: looking out toward Buttercup at the window (bonnet still ON!)
  else if (t < LN(60).start) {
    p.turn = .5; p.look = [.9, .1]; p.hold = 'tangled';
  }
  // 60-66: unwinding wool -> smoothing scarf strip -> Buttercup runs hoof along it!
  else if (t < LN(67).start) {
    p.turn = -.4; p.look = [-.8, 0];
    if (t < T.unwindEar) p.hold = 'tangled';
    else if (t < T.untieChair) { p.hold = 'wool'; p.armL = [1.1, .9]; }
    else { p.hold = 'scarf'; p.runHoof = t >= T.runHoof - .1; p.eyes = 'happy'; }
  }
  // 67-77: bonnet OFF from WD(67, 'put'), cheerful, gives scarf end to robin, moral & wave!
  else {
    p.turn = -.35; p.look = [-.6, 0];
    if (inLine(68, t)) { p.eyes = 'happy'; p.armR = [1.2, .7]; }
    if (inLine(71, t) || inLine(72, t) || inLine(73, t)) { p.look = [-.8, .7]; p.eyes = 'wide'; p.brow = 'up'; }
    if (inLine(74, t, 0, .4)) { p.armL = [1.3, .6]; p.lean = .3; p.look = [-.7, .6]; p.eyes = 'happy'; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.wave) { const wv = Math.sin(qt * 8 + 2) * .3; p.armR = [2.4, .3 + wv]; }
  }
  return { k, x: a.x, y: a.y, z: a.z, pose: p, vis };
}

function postmanState(t) {
  const vis = isOrchard(t);
  const qt = q5(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt, .8), mouth: 'smile', brow: 'none',
    look: [.2, -.5], turn: .3, armL: [.3, .4], armR: [2.2, .2],
    head: Math.sin(qt * 1.5) * .08, earL: Math.sin(qt * 2.1) * .08, earR: -Math.sin(qt * 2.1) * .08,
    tailT: qt * 1.4, hold: 'kiteString',
  };
  return { k: S2(t, .12), x: .092, y: .042, z: .114, pose: p, vis };
}

function robinState(t) {
  // Hidden behind scarf-wrapped chair until scarf comes off at 62, then perched under the chair; sings at 71, inNest from 74
  const vis = !isOrchard(t) && t >= T2.b - .6;
  const qt = q5(t);
  const out = t >= T.untieChair;
  const p = {
    sit: 1,
    inNest: t >= T.robinNest,
    eyes: t >= T.chairNote - .4 ? 'happy' : 'closed',
    blink: blinkAt(qt, 1.9),
    mouth: (inLine(71, t, 0, .5) || inLine(73, t)) ? 'sing' : 'smile',
    look: [-.2, -.1],
    head: inLine(71, t) ? -.15 : Math.sin(qt * 1.4) * .06,
    tailT: qt * 2.2,
    armL: [inLine(71, t) ? .4 : .05, 0], armR: [inLine(71, t) ? .4 : .05, 0],
  };
  return { k: S1(t, .14), x: -.044, y: 0, z: out ? .140 : .129, pose: p, vis };
}

// ================= camera =================
function fit(x, yb, yt, z, o = {}) {
  const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .26, ty = yb - .2 * h + h / 2 + PG;
  return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3];
}
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = 1, glide = 0) => SHOTS.push({ t, glide, plain: !glide, src: k, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys, book: true });
const shotM = (t, keys) => SHOTS.push({ t, glide: 0, keys, move: true });
const PREV = ['prev'];
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];

// 6 named medium/two-shot framings (camera raised e=.26-.30, characters 45-60% height) + establishing & group finale
const FRONT_DOOR   = fit(0.075, -0.004, 0.150, 0.135, { e: 0.27, aper: 2.3 });
const WINDOW_EXT   = fit(0.105, -0.004, 0.150, 0.138, { e: 0.28, aper: 2.3 });
const KITCHEN      = fit(-0.064, 0.016, 0.170, 0.145, { e: 0.26, aper: 2.3 });
const KITCHEN_SCARF = fit(-0.056, 0.016, 0.165, 0.155, { e: 0.25, aper: 2.3 });
const PATH_PRINTS  = fit(0.092, -0.006, 0.150, 0.160, { e: 0.30, aper: 2.3 });
const ORCHARD_EST  = fit(0.000, -0.004, 0.175, 0.120, { e: 0.26, aper: 2.2 });
const ORCHARD_TWO  = fit(-0.015, -0.004, 0.150, 0.135, { e: 0.26, aper: 2.3 });
const COTTAGE_TWO  = fit(0.038, -0.004, 0.152, 0.135, { e: 0.27, aper: 2.3 });
/* lower variants for the two kitchen character lines (66, 68): bubbles need the headroom, no narration subtitle then */
/* closer kitchen framing on Willow (knitting, tangle) — lines 23-25, 44, 46-47 */
const KITCH_W      = fit(-0.062, -0.004, 0.128, 0.130, { e: 0.27, aper: 2.3 });
const KITCHEN_LO   = fit(-0.040, 0.030, 0.184, 0.145, { e: 0.26, aper: 2.3 });
const KSCARF_LO    = fit(-0.030, 0.030, 0.184, 0.155, { e: 0.25, aper: 2.3 });
const GROUP_FINALE = fit(-0.054, 0.004, 0.168, 0.145, { e: 0.26, aper: 2.2 });

// --- 0: Hook over cold open + book shut/open ---
shot(0, FRONT_DOOR, 1);
shotK(CLOSE0 - .2, [
  [CLOSE0 - .2, fit(.02, -.02, .26, .15, { aper: 2.1 })],
  [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]],
  [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]],
  [OPEN1 + .2, OVER],
], .1);
shot(OPEN1 + .2, FRONT_DOOR, 1, 1.4);

// --- 1-19: Front door, Pickle vs Buttercup, pointed ears, teacups ---
shot(LN(1).start - .1, FRONT_DOOR, 1);
shot(LN(10).start - .2, FRONT_DOOR, 1);

// --- 20-26: Low daisy window + Willow knitting in kitchen ---
shot(LN(20).start - .4, WINDOW_EXT, 1);
shot(LN(23).start - .1, KITCH_W, 1);
shot(LN(26).start - .1, WINDOW_EXT, 1);

// --- 27-34: Boot prints in the mud ---
shot(LN(27).start - .2, WINDOW_EXT, 1);
shotM(LN(29).start - .1, [[LN(29).start - .1, fit(-.086, -.004, .150, .135, { e: .27 })], [LN(29).end, KITCHEN]]);
shot(LN(30).start - .1, PATH_PRINTS, 1);

// --- PAGE TURN 1 -> Scene 5: Orchard (35-42) ---
shotK(T1.a + .1, [[T1.a + .1, OVER], [T1.b, OVER]], .45);
shot(T1.b + .1, ORCHARD_EST, 1, 1.0);
shot(LN(36).start - .4, ORCHARD_TWO, 1);

// --- PAGE TURN 2 -> Scene 6: Tangled in red wool (43-49) ---
shotK(T2.a + .1, [[T2.a + .1, OVER], [T2.b, OVER]], .45);
shot(T2.b + .1, WINDOW_EXT, 1, 1.0);
shot(LN(44).start - .1, KITCH_W, 1);
shot(LN(45).start - .1, WINDOW_EXT, 1);
shot(LN(46).start - .1, KITCH_W, 1);
shot(LN(48).start - .1, WINDOW_EXT, 1);

// --- Scene 7: A tune for a beginning (50-59) ---
shot(LN(50).start - .2, WINDOW_EXT, 1);
shot(LN(55).start - .3, COTTAGE_TWO, 1);

// --- Scene 8: Where you learned how (60-66) ---
shot(LN(60).start - .3, KITCHEN, 1);
shot(LN(63).start - .1, KITCHEN_SCARF, 1);
shot(LN(66).start - .1, KSCARF_LO, 1);

// --- Scene 9: Three cups and a robin (67-77) ---
shot(LN(67).start - .2, KITCHEN, 1);
shot(LN(68).start - .1, KITCHEN_LO, 1);
shot(LN(69).start - .1, KITCHEN, 1);
shot(LN(73).start - .1, KITCHEN_SCARF, 1);
shot(LN(76).start - .2, GROUP_FINALE, 1);
shotK(END0 - .2, [
  [END0 - .2, fit(-.02, -.02, .26, .15, { aper: 2.1 })],
  [SHUT2a, fit(.0, 0, .2, .19, { aper: 2.6 })],
  [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]],
  [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]],
], .6);

SHOTS.sort((a, b) => a.t - b.t);
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
  if (s.move && i > 0) { const pv = SHOTS[i - 1]; for (const kk of s.keys) if (kk[1] === PREV) { kk[1] = pv.src || pv.keys[pv.keys.length - 1][1]; kk.prevRef = true; } }
  s.keys = s.keys.map(kk => { const o = [kk[0] ?? end, kk[1]]; if (kk.prevRef) o.prevRef = true; return o; });
  if (s.glide && i > 0) { const pv = SHOTS[i - 1], d = Math.min(s.glide, s.t - pv.t - .4); if (d > .2) { s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.pre = true; } }
  s.f = track(s.keys);
}
const shotIndex = t => { let i = 0; for (let j = 0; j < SHOTS.length; j++) if (t >= SHOTS[j].t) i = j; return i; };
const FGH = new Map(), tmpCam = new THREE.PerspectiveCamera(30, W / H, .003, 30);
function fgHidden(i) {
  if (FGH.has(i)) return FGH.get(i);
  const sh = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, set = new Set();
  S.updateMatrixWorld(true);
  for (const tt of [sh.t + .05, (sh.t + t1) / 2, t1 - .05]) {
    const C = camAt(tt); tmpCam.position.copy(C.pos); tmpCam.fov = C.fov; tmpCam.lookAt(C.tgt); tmpCam.updateProjectionMatrix(); tmpCam.updateMatrixWorld();
    for (const r of POPS) {
      if (!r.fg) continue; const [x0, y0, x1, y1] = r.box, p = r.g.position; let a = [1e9, 1e9, -1e9, -1e9], behind = false;
      for (const [cx, cy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { const v = S.localToWorld(new THREE.Vector3(p.x + cx, p.y + cy, p.z)).project(tmpCam); if (v.z > 1) behind = true; const sx = (v.x * .5 + .5) * W, sy = (-v.y * .5 + .5) * H; a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)]; }
      const inside = a[2] > 0 && a[0] < W && a[3] > 0 && a[1] < H, cut = a[0] < 0 || a[2] > W || a[3] > H - 4 || a[1] < 0;
      if (behind || (inside && cut)) set.add(r);
    }
  }
  FGH.set(i, set); return set;
}
function camAt(t) { let s = SHOTS[0]; for (const X of SHOTS) if (t >= X.t) s = X; const v = s.f(t); return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7] }; }

// ================= overlay data =================
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const PURP = { ribbon: '#7a3ad0' };
const chap = (n, title, o = {}) => ({ t0: SEC(n) - 1.2, t1: SEC(n) + 2.0, rib: `Chapter ${n}`, title, big: 58, y: 118, ...o });
const SIGNS = [
  { t0: LN(0).start + .2, t1: LN(0).end - .6, rib: 'Look!', title: "Who is behind Grandma's door?", big: 60, y: 118, col: '#ffd84f', ...PURP },
  { ...chap(1, 'Who Is Behind the Door?'), t0: OPEN0 + .2, t1: LN(1).start - .4 },
  { ...chap(2, 'Pointed Ears and Teacups'), t0: LN(9).end + .2, t1: LN(10).start - .4 },
  { t0: LN(16).start - .05, t1: LN(17).start - .2, rib: 'Join in!', title: 'How many cups?', big: 56, y: 118, col: '#ffb347', ...PURP, x: 640 },
  { ...chap(3, 'The Low Daisy Window'), t0: LN(20).start - .3, t1: LN(20).start + 1.6 },
  { t0: LN(23).start, t1: LN(24).start - .2, rib: 'Join in!', title: 'Spot the tail!', big: 56, y: 118, col: '#ffb347', ...PURP, x: 1320 },
  { ...chap(4, 'Boot Prints in the Mud'), t0: LN(26).end + .2, t1: LN(27).start - .4 },
  { t0: LN(33).start + .1, t1: LN(34).start - .15, rib: 'Join in!', title: 'Follow the heels with your finger!', big: 52, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(5, 'The Kite in the Orchard'), t0: T1.b + .1, t1: LN(35).start + 1.8 },
  { ...chap(6, 'Tangled in Red Wool'), t0: T2.b + .1, t1: LN(43).start + 1.4 },
  { ...chap(7, 'A Tune for a Beginning'), t0: LN(49).end + .2, t1: LN(50).start - .3 },
  { ...chap(8, 'Where You Learned How'), t0: LN(59).end + .2, t1: LN(60).start - .3 },
  { ...chap(9, 'Three Cups and a Robin'), big: 50, t0: LN(66).end + .2, t1: LN(67).start - .3 },
  { t0: LN(70).start, t1: LN(70).end + .3, rib: 'Join in!', title: 'Whistle along!', big: 56, y: 118, col: '#ffb347', ...PURP, x: 1320 },
];
const ACTIONS = [
  { t0: T.rattle - .1, text: 'rattle!', p: [520, 200], col: ['#ffe878', '#ff9438'], d: 1.0, size: 96 },
  { t0: T.sneeze - .15, text: 'achoo!', p: [640, 260], col: ['#e8f8ff', '#62b8ff'], d: 1.0, size: 96 },
  { t0: T.crash - .1, text: 'crash!', p: [1220, 260], col: ['#fff35a', '#ff5a38'], d: 1.1, size: 110 },
  { t0: T.blow1 - .1, text: 'pfft', p: [760, 320], col: ['#e8f6ff', '#8acbff'], d: .9, size: 78, rays: false },
  { t0: T.blow2 - .1, text: 'pfft, wee!', p: [740, 300], col: ['#fff38a', '#74c8ff'], d: 1.1, size: 88, rays: false },
];

// ================= sound events (for mix.py) =================
// Only mix.py supported event types; variants rotated and >= 30 s apart where single-variant
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.2 });
// Footsteps (rotated across pat, step, woodstep)
[13.4, 14.1, 14.8].forEach(t => ev(t, 'pat'));
[20.5, 21.8, 22.15, 22.5].forEach(t => ev(t, 'step'));
[91.4, 92.2, 93.0].forEach(t => ev(t, 'pat'));
[160.4, 160.95, 161.5, 162.05].forEach(t => ev(t, 'woodstep'));
[167.6, 168.3, 169.0].forEach(t => ev(t, 'step'));
[264.6, 265.3, 266.0].forEach(t => ev(t, 'woodstep'));
// Thought cloud pops
[23.5, 27.6, 42.2, 77.1, 84.7, 186.9, 223.6].forEach(t => ev(t, 'pop'));
// Door creaks (10, 59)
ev(T.doorCrack0, 'creak', { d: .9 }); ev(T.doorCrack0 + .35, 'door');
ev(T.doorCrack2a, 'creak', { d: .9 }); ev(T.doorCrack2a + .35, 'door');
// Rattle (14)
ev(T.rattle, 'clack'); ev(T.rattle + .25, 'clonk', { soft: true });
// Page turns
ev(T1.a, 'fold', { d: .5 }); ev(T1.a + .45, 'page', { d: T1.b - T1.a - .7 });
ev(T2.a, 'fold', { d: .5 }); ev(T2.a + .45, 'page', { d: T2.b - T2.a - .7 });
// Sneeze (43) + Crash (44)
ev(T.sneeze - .05, 'sneeze');
ev(T.crash - .05, 'clunk'); ev(T.crash + .1, 'thump');
// Whistle attempts (52, 54) + curtain (55) + daisy rustle (53)
ev(T.blow1, 'puff');
ev(T.daisyShake, 'rustle');
ev(T.blow2, 'puff'); ev(T.blow2Note, 'note', { d: .35, f: 784 });
ev(T.curtainLift0, 'swish');
// Unwinding (60-62) + cups (67)
ev(T.unwindEar, 'swish'); ev(T.freePot, 'tink'); ev(T.untieChair, 'woodtap');
[0, .35, .7].forEach(dt => ev(T.cupsOut + dt, 'clack'));
// Buttercup whistle + robin echo note (69-74)
ev(WD(70, 'squeaked'), 'note', { d: .28, f: 1046 });
ev(WD(70, 'wobbled'), 'note', { d: .38, f: 740 });
ev(T.whistleClear, 'note', { d: .75, f: 659 });
ev(T.chairNote + .8, 'note', { d: .9, f: 784, echo: true });
ev(LN(73).start + .4, 'tweet');
ev(T.robinNest + .3, 'rustle'); ev(T.robinNest + .6, 'sparkle', { d: 1.0 });
// Finale + book close
ev(T.moral, 'sparkle', { d: 1.4 });
ev(LN(77).start + 1.8, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(77, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

PUFFS.push(
  [SHUT, 0, .03, .15, 2.4],
  [OPEN1 - .1, 0, 0, .14, 1.8],
  [T.blow1, .105, .026, .148, .55],
  [T.blow2, .105, .026, .148, .65],
  [SHUT2, 0, .004, .29, 1.6],
);
SPARK.push(
  [T.freePot, KTBL_POS[0], .038, KTBL_POS[2] + .003, .8],
  [T.robinNest + .4, -.044, .016, .142, 1.0],
  [T.moral, -.05, .05, .16, 1.3],
  [WD(77, 'subscribe'), 0, .05, .2, 1.4],
);
NOTES.push(
  [T.whistleClear, -.074, .056, .168, 2.4],
  [T.chairNote + .5, -.044, .022, .142, 2.4],
);

// ================= thought cloud placement & render =================
const MEMCACHE = new Map();
function memAt(id, thinkerScreenX) {
  if (MEMCACHE.has(id)) return MEMCACHE.get(id);
  const cr = charRects();
  const cands = [[580, 290], [1480, 290], [560, 238], [1460, 238], [640, 340], [1420, 340], [960, 270]];
  let best = cands[0], bestHit = 1e12;
  for (const c of cands) {
    const r = [c[0] - 300, c[1] - 185, c[0] + 300, c[1] + 185];
    const ch = cr.reduce((s2, q) => s2 + inter(r, q.whole), 0);
    const wm = (r[0] < 235 && r[1] < 145) ? 9000 : 0;
    const dist = thinkerScreenX ? Math.abs(c[0] - thinkerScreenX) * .02 : 0;
    const v = ch + wm - dist;
    if (v < bestHit) { bestHit = v; best = c; }
  }
  MEMCACHE.set(id, best);
  return best;
}

window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const trn = turningAt(t), SKYT = { 1: TEX.sky1, 2: TEX.sky2 }, GRT = { 1: TEX.ground1, 2: TEX.ground2 }, spn = isOrchard(t) ? 2 : 1;
  book.groundMat.map = GRT[spn]; book.backMat.map = trn ? SKYT[trn.from] : SKYT[spn]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (trn) {
    const lf = book.leafFront.material, lb = book.leafBack.material;
    lf.map = lf.emissiveMap = GRT[trn.from]; lb.map = lb.emissiveMap = SKYT[trn.to];
    lf.needsUpdate = lb.needsUpdate = true;
    book.setLeaf(eio(seg(t, trn.a + .45, trn.b - .3)));
  } else book.setLeaf(0);

  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) {
    let k = popK(r, t);
    if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); }
    r.g.visible = k > .002; if (!r.g.visible) continue;
    r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k);
    if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k;
  }
  // Daisy petal shake at line 53
  if (DAISIES.g.visible && inLine(53, t)) {
    DAISIES.m.rotation.z = Math.sin((t - LN(53).start) * 28) * .16;
  }

  const k1 = S1(t, .12), k2 = S2(t, .12);
  const vis1 = !isOrchard(t) && k1 > .01, vis2 = isOrchard(t) && k2 > .01;
  const up1 = m => { m.rotation.x = -(Math.PI / 2) * (1 - k1); m.scale.setScalar(Math.max(.01, k1)); };
  const up2 = m => { m.rotation.x = -(Math.PI / 2) * (1 - k2); m.scale.setScalar(Math.max(.01, k2)); };

  // --- Front door (0: cracked; 1-9: closed; 10-19: sliver; 20-58: closed; 59+: cracked/open) ---
  {
    let op = 0;
    if (t < SHUT) op = .28;
    else if (t >= T.doorCrack0 && t < LN(20).start) op = .45 * ss(seg(t, T.doorCrack0, T.doorCrack1));
    else if (t >= T.doorCrack2a) op = .28 * ss(seg(t, T.doorCrack2a, T.doorCrack2b));
    doorM.visible = vis1;
    doorM.position.set(DOOR_HINGE, 0, CZ_COT + .003);
    up1(doorM);
    doorM.scale.x = Math.max(.01, k1) * (1 - .75 * op);
  }

  // --- Low daisy window curtain (0-47: valance open .22; 47-54: closed .92; 55-59: lifted partway .44; 60+: open .22) ---
  {
    let cy = .22;
    if (t >= T.curtainShut && t < T.curtainLift0) cy = lerp(.22, .92, ss(seg(t, T.curtainShut, T.curtainShut + .5)));
    else if (t >= T.curtainLift0 && t < LN(60).start) cy = lerp(.92, .42, ss(seg(t, T.curtainLift0, T.curtainLift1)));
    curtainM.visible = vis1;
    curtainM.position.set(WIN_X, WIN_Y + .0085, CZ_COT + .0018);
    up1(curtainM);
    curtainM.scale.y = Math.max(.01, k1 * cy);
  }

  // --- Kitchen chair (plain until line 25, scarf-wrapped lines 25-62, plain 62+) ---
  {
    const scarfOn = t >= T.chairScarf0 && t < T.untieChair;
    const tip = (t >= T.crash && t < T.untieChair)
      ? ss(seg(t, T.crash, T.crash + .35)) * (1 - ss(seg(t, T.untieChair - .5, T.untieChair))) : 0;
    chairPlainM.visible = vis1 && !scarfOn;
    chairScarfM.visible = vis1 && scarfOn;
    for (const cm of [chairPlainM, chairScarfM]) {
      cm.position.set(CHAIR_POS[0], 0, CHAIR_POS[2]);
      up1(cm);
      cm.rotation.z = -tip * .26;
    }
  }

  // --- Teapot, cups (3 cups appear at line 67), wool ball ---
  tpotM.visible = vis1; tpotM.position.set(KTBL_POS[0], .0265, KTBL_POS[2] + .003); up1(tpotM);
  cupsM.forEach((cm, i) => {
    const show = vis1 && t >= T.cupsOut + i * .35;
    cm.visible = show;
    if (show) {
      const popS = back(seg(t, T.cupsOut + i * .35, T.cupsOut + i * .35 + .35), 1.6);
      cm.position.set(KTBL_POS[0] - .016 + i * .017, .0265, KTBL_POS[2] + .0065 + i * .002);
      up1(cm); cm.scale.setScalar(Math.max(.01, k1 * popS));
    }
  });
  woolM.visible = vis1 && t >= LN(23).start - .2 && t < T.untieChair + 1.2;
  woolM.position.set(-.030, 0, .146); up1(woolM);

  // --- Tangled wool strands (lines 45-62) ---
  {
    const visT = vis1 && t >= LN(44).end && t < T.untieChair;
    placeStrand(strandEar,  [CHAIR_POS[0], .024, CHAIR_POS[2] + .001], [-.064, .058, .125], visT && t < T.unwindEar);
    placeStrand(strandPot,  [CHAIR_POS[0], .022, CHAIR_POS[2] + .001], [KTBL_POS[0] + .004, .034, KTBL_POS[2] + .004], visT && t < T.freePot);
    placeStrand(strandCupb, [CHAIR_POS[0] + .008, .022, CHAIR_POS[2] - .001], [CUPB_POS[0] + .002, .016, CUPB_POS[2] + .002], visT && t < T.untieChair);
    potLoopM.visible = visT && t < T.freePot;
    potLoopM.position.set(KTBL_POS[0], .035, KTBL_POS[2] + .004);
    potLoopM.rotation.x = Math.PI / 2 - .15;
  }

  // --- Basket of rolls (set on doorstep lines 1-19; near window 20-29; inside kitchen 60+) ---
  {
    const onDoorstep = t >= T.setBasket && t < T.pickBasket;
    const byWindow = t >= LN(20).start && t <= LN(29).end;
    const inKitchen = t >= LN(60).start - .5;
    basketM.visible = vis1 && (onDoorstep || byWindow || inKitchen);
    if (onDoorstep) basketM.position.set(DOOR_X, 0, .118);
    else if (byWindow) basketM.position.set(.136, 0, .148);
    else basketM.position.set(-.118, 0, .156);
    up1(basketM);
  }

  // --- Boot prints on path (lines 30-34; highlighted one pair at a time) ---
  {
    const showPrints = vis1 && t >= LN(29).end - .5 && t < T1.a;
    const pairs = [
      [bpCloseM,   .068, .160, inLine(30, t) || inLine(33, t)],
      [bpFartherM, .098, .178, inLine(31, t) || inLine(33, t)],
      [bpFarM,     .132, .200, inLine(32, t) || inLine(33, t)],
    ];
    for (const [m, bx, bz, hi] of pairs) {
      m.visible = showPrints;
      if (!showPrints) continue;
      m.position.set(bx, .0015, bz);
      m.rotation.set(-Math.PI / 2, 0, -.32);
      m.scale.setScalar(Math.max(.01, k1 * (hi ? 1.18 : 1.0)));
    }
  }

  // --- Orchard Kite (in the apple tree branches, lines 35-42) ---
  kiteM.visible = vis2;
  kiteM.position.set(KITE_POS[0], KITE_POS[1], KITE_POS[2]);
  up2(kiteM);
  kiteM.rotation.z = Math.sin(t * 2.2) * .08;

  // --- Characters ---
  const st = {
    buttercup: buttercupState(t),
    grandma: grandmaState(t),
    willow: willowState(t),
    postman: postmanState(t),
    robin: robinState(t),
  };
  const order = [[buttercup, st.buttercup], [grandma, st.grandma], [willow, st.willow], [postman, st.postman], [robin, st.robin]];
  order.forEach(([c, s], i) => {
    c.root.visible = s.k > .002 && s.vis !== false;
    if (!c.root.visible) { shadows[i].visible = false; return; }
    c.pose(s.pose);
    c.root.position.set(s.x, s.y, s.z);
    c.root.rotation.set(-(Math.PI / 2) * (1 - s.k), 0, s.rot || 0);
    shadows[i].visible = Math.abs(s.y) < .002;
    shadows[i].position.set(s.x, s.y + .0004, s.z + .002);
    shadows[i].scale.setScalar(s.k);
  });

  // --- Lights ---
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  sun2.color.set('#fff5e4'); sun2.intensity = 2.6 * open + .25; sun2.position.set(-.35, .6, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set('#d2e8ff'); hemi.intensity = .2 + .5 * open;
  scene.environmentIntensity = .42 * (1 - open) + .35 * open; scene.backgroundIntensity = .3;

  // --- Camera ---
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;
  post.vig.uniforms.warm.value = .11; post.vig.uniforms.amt.value = .28; post.bloom.strength = .09;
  if (!QAFAST) for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); if (!QAFAST) post.composer.render();

  // --- Overlay anchors (screen space, 1920x1080) ---
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  if (buttercup.root.visible) an.BUTTERCUP = face(buttercup, A.charFace(st.buttercup.pose), A.CHAR_PTS.r);
  if (grandma.root.visible) an.GRANDMA = face(grandma, A.charFace(st.grandma.pose), A.CHAR_PTS.r);
  if (willow.root.visible) an.WILLOW = face(willow, A.charFace(st.willow.pose), A.CHAR_PTS.r);
  // WILLOW GRANNY = Willow speaking from behind the door (2, 15) or inside (47) — always shows as Willow!
  if (t < LN(20).start) {
    const dc = toScreen(S.localToWorld(new THREE.Vector3(DOOR_X, .052, CZ_COT + .004)));
    an['WILLOW GRANNY'] = dc ? { c: dc, r: 65 } : an.WILLOW;
  } else {
    an['WILLOW GRANNY'] = an.WILLOW;
  }

  // Thought clouds (full colour, cleared cleanly before next shot cuts)
  const memSpecs = [
    [4,  LN(4).start + .1,  LN(4).end - .1,  memPickle,        an.BUTTERCUP],
    [5,  LN(5).start + .1,  LN(5).end - .1,  memHoofprints,    an.BUTTERCUP],
    [8,  LN(8).start + .1,  LN(8).end - .1,  memWhistle,       an.BUTTERCUP],
    [9,  LN(9).start + .1,  LN(9).end - .1,  memGrandmaListen, an.BUTTERCUP],
    [17, LN(17).start + .1, LN(17).end - .1, memTwoCups,       an.BUTTERCUP],
    [18, LN(18).start + .1, LN(18).end - .1, memSparrowCup,    an.BUTTERCUP],
    [40, LN(40).start + .1, LN(40).end - .1, memWillowBrother, an.GRANDMA],
    [48, LN(48).start + .1, LN(49).end - .1, memWhistleIdea,   an.BUTTERCUP],
  ];
  const memory = memSpecs.map(([id, t0, t1, img, th]) => {
    const active = t >= t0 - .05 && t <= t1 + .45;
    const at = active ? memAt(id, th?.c[0]) : [580, 290];
    const dir = th && at[0] > th.c[0] ? -1 : 1;
    return { t0, t1, at, img, s: .9, puffs: [[dir * 260, 175, 22], [dir * 315, 220, 15]] };
  });

  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, {
    TL, an, DUR, signs: SIGNS, actions: ACTIONS,
    shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t,
    chars: charRects(), memory, rings: null,
    sub: { t0: WD(77, 'subscribe') - .1, y: 870 },
  });
};

const PARTS = new Map([
  [buttercup, [[160, 120, 800, 995]]],
  [grandma,   [[160, 120, 800, 995]]],
  [willow,    [[160, 120, 800, 995]]],
  [postman,   [[160, 80,  800, 995]]],
  [robin,     [[140, 120, 620, 760]]],
]);
const NAMES = new Map([
  [buttercup, 'Buttercup'], [grandma, 'Grandma'], [willow, 'Willow'], [postman, 'Postman'], [robin, 'Robin'],
]);
function charRects() {
  const out = [], C = cam.position, F = post.dof.focus || 1;
  for (const [card, parts] of PARTS) {
    if (!card.root.visible) continue; card.root.updateMatrixWorld(true);
    const rs = []; let ok = true;
    for (const [x0, y0, x1, y1] of parts) {
      let a = [1e9, 1e9, -1e9, -1e9];
      for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) {
        const q = toScreen(card.at(px, py)); if (!q) { ok = false; break; }
        a = [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[0]), Math.max(a[3], q[1])];
      }
      rs.push(a);
    }
    if (!ok) continue;
    const whole = rs.reduce((u, r) => [Math.min(u[0], r[0]), Math.min(u[1], r[1]), Math.max(u[2], r[2]), Math.max(u[3], r[3])]);
    const depth = card.root.getWorldPosition(new THREE.Vector3()).distanceTo(C) / F;
    for (const r of rs) out.push({ who: NAMES.get(card), r, whole, depth });
  }
  return out;
}
const SPKNAME = { BUTTERCUP: 'Buttercup', GRANDMA: 'Grandma', WILLOW: 'Willow', 'WILLOW GRANNY': 'Willow', POSTMAN: 'Postman' };
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);

const ZQA = [
  ...[...NAMES].map(([c, n]) => [n, c.root]),
  ['door', doorM], ['curtain', curtainM], ['chairPlain', chairPlainM], ['chairScarf', chairScarfM],
  ['teapot', tpotM], ...cupsM.map((c, i) => [`cup ${i + 1}`, c]), ['wool', woolM], ['basket', basketM], ['kite', kiteM],
  ...POPS.map((r, i) => [`pop#${i}`, r.g]),
];
const _bx = new THREE.Box3(), _v = new THREE.Vector3();
function screenBox(o) {
  _bx.setFromObject(o); if (_bx.isEmpty()) return null; let a = [1e9, 1e9, -1e9, -1e9];
  for (let k = 0; k < 8; k++) { _v.set(k & 1 ? _bx.max.x : _bx.min.x, k & 2 ? _bx.max.y : _bx.min.y, k & 4 ? _bx.max.z : _bx.min.z).project(cam); if (_v.z > 1) return null; const sx = (_v.x * .5 + .5) * W, sy = (-_v.y * .5 + .5) * H; a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)]; }
  return a;
}
let QAFAST = false;
window.QA = (t0, t1, dt = .2) => {
  const issues = [], last = {}; QAFAST = true;
  for (let t = t0; t <= t1; t += dt) {
    window.render(t); const cr = charRects(), tr = HUD.RECTS.slice(), gliding = GLIDEW.some(([a, b]) => t >= a - .05 && t <= b + .05), bookT = ROOMOK.some(([a, b]) => t >= a - .05 && t < b + .05);
    for (const c of cr) for (const x of tr) { if ((gliding || bookT) && x.k === 'subtitle') continue; const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]); }
    for (const x of tr) if (x.k !== 'logo' && x.r[0] < 230 && x.r[1] < 140) issues.push([+t.toFixed(2), `${x.k} in the logo corner`]);
    for (let i = 0; i < tr.length; i++) for (let j = i + 1; j < tr.length; j++) if (inter(tr[i].r, tr[j].r) > 400) issues.push([+t.toFixed(2), `text over text: ${tr[i].k} / ${tr[j].k}`]);
    const seen = new Set();
    for (const c of cr) {
      if (seen.has(c.who)) continue; seen.add(c.who);
      const cx = (c.whole[0] + c.whole[2]) / 2, prev = last[c.who], moving = prev && Math.abs(cx - prev) > 25; last[c.who] = cx;
      const vis = inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole));
      if (!gliding && !bookT && c.depth < 1.3 && !moving && vis > .3 && vis < .97) issues.push([+t.toFixed(2), `${c.who} cropped (${Math.round(vis * 100)}% in frame)`]);
    }
    for (const x of tr) if (x.r[0] < 8 || x.r[1] < 8 || x.r[2] > W - 8 || x.r[3] > H - 4) issues.push([+t.toFixed(2), `${x.k} off-screen`]);
    if (!gliding && !bookT) {
      for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && !VOICE_ONLY.has(l.id) && t >= l.start && t <= l.end) {
        const nm = SPKNAME[l.speaker], c = cr.find(q => q.who === nm);
        const vis = c ? inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) : 0;
        if (vis < .97) issues.push([+t.toFixed(2), `SPEAKER OFF SCREEN ${nm}`]);
      }
      if (t > OPEN1 + 1 && t < END0 && !cr.some(c => inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) > .9)) issues.push([+t.toFixed(2), 'EMPTY FRAME (no character fully in)']);
    }
    if (!ROOMOK.some(([a, b]) => t >= a && t < b)) { const C = camAt(t), off = offPage([C.pos.x, C.pos.y, C.pos.z, C.tgt.x, C.tgt.y, C.tgt.z, C.fov], .003); if (off > 0) issues.push([+t.toFixed(2), `ROOM VISIBLE (${(off * 1000).toFixed(1)} mm past the page, shot ${shotIndex(t)})`]); }
    { const zs = ZQA.filter(([, o]) => o.visible && (!o.parent || o.parent.visible !== false)).map(([nm, o]) => ({ nm, z: o.position.z, r: screenBox(o) })).filter(q => q.r);
      for (let i = 0; i < zs.length; i++) for (let j = i + 1; j < zs.length; j++) if (Math.abs(zs[i].z - zs[j].z) < .0004 && inter(zs[i].r, zs[j].r) > 0) issues.push([+t.toFixed(2), `Z-FIGHT ${zs[i].nm} / ${zs[j].nm} (z ${zs[i].z.toFixed(4)})`]); }
    for (const k of CARDS) {
      if (!k.root.visible) continue; const g = k.c.getContext('2d'), w = k.c.width, h = k.c.height, A2 = d => { for (let i = 3; i < d.length; i += 4) if (d[i] > 8) return true; return false; };
      const L = A2(g.getImageData(0, 0, 1, h).data), R = A2(g.getImageData(w - 1, 0, 1, h).data), Tp = A2(g.getImageData(0, 0, w, 1).data);
      if (L || R || Tp) issues.push([+t.toFixed(2), `CARD CROP ${NAMES.get([...PARTS.keys()].find(q => q.root === k.root)) || 'prop card'}: ${[L && 'left', R && 'right', Tp && 'top'].filter(Boolean).join('+')}`]);
    }
  }
  const runs = []; for (const [t, m] of issues) { const r = runs.find(q => q.m === m && t - q.t1 <= dt * 1.5); if (r) r.t1 = t; else runs.push({ m, t0: t, t1: t }); }
  QAFAST = false;
  return runs.sort((a, b) => a.t0 - b.t0).map(r => `${r.t0.toFixed(1)}-${r.t1.toFixed(1)}  ${r.m}`);
};
window.PROPQA = () => {
  const out = [];
  POPS.forEach((r, i) => {
    const img = r.m.userData.tex.image; if (!img.getContext) return;
    const w = img.width, h = img.height, d = img.getContext('2d').getImageData(0, 0, w, h).data, Al = (x, y) => d[(y * w + x) * 4 + 3] > 8;
    let L = 0, R = 0, Tp = 0; for (let y = 0; y < h; y++) { if (Al(0, y)) L++; if (Al(w - 1, y)) R++; } for (let x = 0; x < w; x++) if (Al(x, 0)) Tp++;
    if (L + R + Tp) out.push(`PROP CUT pop#${i} x=${r.g.position.x.toFixed(3)} z=${r.z.toFixed(3)}: left ${L} right ${R} top ${Tp} px`);
  });
  for (let i = 0; i < POPS.length; i++) for (let j = i + 1; j < POPS.length; j++) {
    const a = POPS[i], c = POPS[j]; if (a.sp !== c.sp || Math.abs(a.z - c.z) > .0004) continue;
    const ax0 = a.g.position.x + a.box[0], ax1 = a.g.position.x + a.box[2], cx0 = c.g.position.x + c.box[0], cx1 = c.g.position.x + c.box[2];
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT pop#${i} x=${a.g.position.x.toFixed(3)} and pop#${j} x=${c.g.position.x.toFixed(3)} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { TEX, POPS, post, T, SEG, DUR, shots: () => SHOTS.map((s, i) => ({ i, t: +s.t.toFixed(2), move: !!s.move, keys: s.keys.map(([t, k]) => [+t.toFixed(2), ...k.map(v => +v.toFixed(3))]) })), chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })) };

// ================= auto-framing =================
const STATES = [[buttercup, buttercupState], [grandma, grandmaState], [willow, willowState], [postman, postmanState], [robin, robinState]];
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const W3 = (x, y, z) => S.localToWorld(new THREE.Vector3(x, y, z));
  const cornerOf = (card, st, px, py) => { const sc = card.hm / card.ch, lx = (px - card.ax * card.cw) * sc, ly = (card.ay * card.ch - py) * sc, r = st.rot || 0; return W3(st.x + lx * Math.cos(r) - ly * Math.sin(r), (st.y || 0) + lx * Math.sin(r) + ly * Math.cos(r), st.z); };
  const boxes = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0]; out.push([[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)));
    }
    return out;
  };
  const lbox = g => { const ge = g.geometry || g.children[0].geometry; ge.computeBoundingBox(); return ge.boundingBox; };
  const PROPB = { basket: lbox(basketM), chair: lbox(chairPlainM), teapot: lbox(tpotM), kite: lbox(kiteM), cup: lbox(cupsM[0]) };
  const propPts = (b, x, y, z) => [W3(x + b.min.x, y + b.min.y, z), W3(x + b.max.x, y + b.min.y, z), W3(x + b.min.x, y + b.max.y, z), W3(x + b.max.x, y + b.max.y, z)];
  const items = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0];
      out.push({ pts: [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)), card: [[0, 0], [card.cw, 0], [0, card.ch], [card.cw, card.ch]].map(([px, py]) => cornerOf(card, st, px, py)) });
    }
    if (!isOrchard(t)) {
      if (t >= T.setBasket && t < T.pickBasket) { const p = propPts(PROPB.basket, DOOR_X, 0, .118); out.push({ pts: p, card: p, prop: 1 }); }
      if (t >= T.cupsOut) { const p = propPts(PROPB.cup, KTBL_POS[0] - .016, .0265, KTBL_POS[2] + .0065), q = propPts(PROPB.cup, KTBL_POS[0] + .018, .0265, KTBL_POS[2] + .0105); out.push({ pts: [p[0], q[1], p[2], q[3]], card: [p[0], q[1], p[2], q[3]], prop: 1 }); }
    } else {
      const p = propPts(PROPB.kite, KITE_POS[0], KITE_POS[1], KITE_POS[2]); out.push({ pts: p, card: p, prop: 1 });
    }
    return out;
  };
  const visOf = (k, pts) => {
    tc.position.set(k[0], k[1], k[2]); tc.fov = k[6]; tc.lookAt(k[3], k[4], k[5]); tc.updateProjectionMatrix(); tc.updateMatrixWorld();
    let a = [1e9, 1e9, -1e9, -1e9], cen = new THREE.Vector3();
    for (const v of pts) { const q = v.clone().project(tc); if (q.z > 1) return null; const sx = (q.x * .5 + .5) * W, sy = (-q.y * .5 + .5) * H; a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)]; cen.add(v); }
    cen.multiplyScalar(1 / pts.length); const depth = cen.distanceTo(tc.position) / Math.hypot(k[0] - k[3], k[1] - k[4], k[2] - k[5]);
    const ar = Math.max(1, (a[2] - a[0]) * (a[3] - a[1])), ins = Math.max(0, Math.min(W, a[2]) - Math.max(0, a[0])) * Math.max(0, Math.min(H, a[3]) - Math.max(0, a[1]));
    return { vis: ins / ar, depth, a };
  };
  const bad = (k, ts) => { let n = 0; for (const t of ts) for (const pts of boxes(t)) { const r = visOf(k, pts); if (r && r.depth < 1.3 && r.vis > .02 && r.vis < .985) n++; } return n; };
  const scaleK = (k, f) => [k[3] + (k[0] - k[3]) * f, k[4] + (k[1] - k[4]) * f, k[5] + (k[2] - k[5]) * f, k[3], k[4], k[5], k[6], k[7]];
  let fixed = 0;
  for (let i = 0; i < SHOTS.length; i++) {
    const sh = SHOTS[i]; if (!sh.plain) continue;
    const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, ts = [sh.t + .12, (sh.t + t1) / 2, t1 - .12].filter(t => t > sh.t);
    if (!ts.length) continue;
    const k0 = sh.keys[0][1], k1 = sh.keys[sh.keys.length - 1][1];
    if (!bad(k0, ts.slice(0, 2)) && !bad(k1, ts.slice(1))) continue;
    let best = null;
    for (const f of [1.06, 1.12, 1.2, 1.3, .94, 1.42, .88, 1.56, 1.72, 1.9]) { const a = scaleK(k0, f), b = scaleK(k1, f); if (!bad(a, ts.slice(0, 2)) && !bad(b, ts.slice(1))) { best = [a, b]; break; } }
    if (best) { sh.keys[0][1] = best[0]; sh.keys[sh.keys.length - 1][1] = best[1]; sh.f = track(sh.keys); fixed++; }
  }
  FGH.clear(); window.AUTOFIXED = fixed;
  FRAMEQA = { bad, visOf, boxes, items };
}
let FRAMEQA = null;
autoFrame();

// ================= every held shot full screen on the page (Story 13-14 keepOnPage) =================
const LENS = 22, PAGE_M = .006, PAGE_PTS = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [-1, 0], [1, 0]];
function offPage(k, m = PAGE_M) {
  let fx = k[3] - k[0], fy = k[4] - k[1], fz = k[5] - k[2]; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const th = Math.tan(k[6] * Math.PI / 360), tw = th * W / H; let worst = 0;
  for (const [u, v] of PAGE_PTS) {
    const dx = fx + rx * u * tw + ux * v * th, dy = fy + uy * v * th, dz = fz + rz * u * tw + uz * v * th;
    let off = 1;
    const sg = dy < 0 ? (PG - k[1]) / dy : -1, gz = k[2] + dz * sg, gx = k[0] + dx * sg;
    if (sg > 0 && gz >= 0) off = Math.max(0, Math.abs(gx) - (BW / 2 - m), gz - (BD - m));
    else if (dz < 0) { const sb = -k[2] / dz, bx = k[0] + dx * sb, by = k[1] + dy * sb; off = Math.max(0, Math.abs(bx) - (BW / 2 - m), by - (PG + BD - m)); }
    worst = Math.max(worst, off);
  }
  return worst;
}
function moveKey(k, f, dx, dy, de, fov = k[6]) {
  const ox = k[0] - k[3], oy = k[1] - k[4], oz = k[2] - k[5], hl = Math.hypot(ox, oz), len = Math.hypot(ox, oy, oz), el = Math.atan2(oy, hl) + de;
  const g = f * Math.tan(k[6] * Math.PI / 360) / Math.tan(fov * Math.PI / 360);
  const nx = ox / hl * len * Math.cos(el) * g, ny = len * Math.sin(el) * g, nz = oz / hl * len * Math.cos(el) * g, tx = k[3] + dx, ty = k[4] + dy;
  return [tx + nx, ty + ny, k[5] + nz, tx, ty, k[5], fov, k[7]];
}
const PAGEFIX = [], GLIDEW = [];
function pageExempt(i) { const s = SHOTS[i]; return s.book || s.keys.some(([, k]) => k === OVER); }
function keepOnPage() {
  const { visOf, items } = FRAMEQA;
  const full = (k, ts) => { const n = []; for (const t of ts) items(t).forEach(it => {
    const r = visOf(k, it.pts), rc = it.card === it.pts ? r : visOf(k, it.card);
    if (!r || r.depth >= 1.3) { n.push(0); return; }
    n.push(r.vis >= .985 ? (it.prop || r.a[3] <= 966 ? 2 : 3) : rc && rc.vis > .002 ? 1 : 0);
  }); return n; };
  const checkFor = (keys, ts) => { const want = full(keys[0], ts); return c => { let miss = 0; for (const k of keys) { const got = full(moveKey(k, c[1], c[2], c[3], c[4], c[5]), ts); want.forEach((w, j) => { if (w >= 2 && got[j] !== 2) miss++; if (got[j] === 1) miss += 10; }); } return miss; }; };
  const solve = (keys, check) => {
    const cands = [];
    for (let f = 1.09; f >= .5; f -= .03) for (const fov of [LENS, 18]) for (const de of [0, .06, .12, .18, .24, .3, -.06]) for (let dy = -.08; dy <= .0801; dy += .008) for (let dx = -.056; dx <= .0561; dx += .008) {
      if (keys.every(k => { const mk = moveKey(k, f, dx, dy, de, fov); return mk[1] > PG + .012 && mk[4] > PG - .002 && offPage(mk) === 0; })) cands.push([Math.abs(1 - f) + (Math.abs(dx) + Math.abs(dy)) * 10 + Math.abs(de) * 1.5 + (fov < LENS ? .3 : 0), f, dx, dy, de, fov]);
    }
    cands.sort((a, b) => a[0] - b[0]);
    let fb = null;
    for (const c of cands.slice(0, 4000)) { const miss = check ? check(c) : 0; if (miss === 0) return [...c.slice(1), 0]; if (!fb || miss < fb[5]) fb = [...c.slice(1), miss]; }
    return fb;
  };
  const note = (i, s, u) => PAGEFIX.push(u ? { i, t: +s.t.toFixed(2), f: +u[0].toFixed(2), dx: +u[1].toFixed(3), dy: +u[2].toFixed(3), de: u[3], fov: u[4], miss: u[5] } : { i, t: +s.t.toFixed(2), fail: true });
  for (let i = 0; i < SHOTS.length; i++) {
    const s = SHOTS[i]; if (pageExempt(i)) continue;
    if (s.pre) s.keys[0][1] = SHOTS[i - 1].f(s.keys[0][0]);
    const own = s.keys.slice(s.pre ? 1 : 0);
    const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
    if (s.move) {
      const pv = SHOTS[i - 1]; for (const kk of own) if (kk.prevRef) { kk[1] = pv.keys[pv.keys.length - 1][1].slice(); kk.held = true; }
      for (const kk of own) { if (kk.held) continue; const ts = [clamp(kk[0], s.t + .05, t1 - .05)], u = solve([kk[1]], checkFor([kk[1]], ts)); if (u) kk[1] = moveKey(kk[1], u[0], u[1], u[2], u[3], u[4]); note(i, s, u); }
      for (let j = 1; j < own.length; j++) if (own[j][1].some((v, q) => Math.abs(v - own[j - 1][1][q]) > 1e-6)) GLIDEW.push([own[j - 1][0], own[j][0]]);
      s.f = track(s.keys); continue;
    }
    const ts = [s.t + .12, (s.t + t1) / 2, t1 - .12].filter(t => t > s.t && t < t1);
    const u = solve(own.map(([, k]) => k), checkFor(own.map(([, k]) => k), ts));
    if (u) for (const kk of own) kk[1] = moveKey(kk[1], u[0], u[1], u[2], u[3], u[4]);
    note(i, s, u); s.f = track(s.keys);
  }
  FGH.clear(); window.PAGEFIX = PAGEFIX;
}
keepOnPage();

function applyGlides() {
  let n = 0;
  for (let i = 1; i < SHOTS.length; i++) {
    const s = SHOTS[i], pv = SHOTS[i - 1]; if ((!s.plain && !s.move) || s.glide) continue;
    const a = pv.keys[pv.keys.length - 1][1], b = s.keys[0][1];
    const fa = Math.hypot(a[0] - a[3], a[1] - a[4], a[2] - a[5]), fb = Math.hypot(b[0] - b[3], b[1] - b[4], b[2] - b[5]);
    const hgt = Math.min(fa, fb) * 2 * Math.tan(15 * Math.PI / 180), far = Math.hypot(a[3] - b[3], a[4] - b[4]);
    if (far < .4 * hgt && Math.max(fa, fb) / Math.min(fa, fb) < 1.8) continue;
    let d = Math.min(1.1, s.t - pv.t - .5);
    for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && l.end > s.t - d && l.start < s.t) d = Math.min(d, s.t - l.end - .15);
    if (d < .5) continue;
    const trial = track([[s.t - d, pv.f(s.t - d)], ...s.keys]); let off = 0; for (let q = 0; q <= 12; q++) off = Math.max(off, offPage(trial(s.t - d + d * q / 12), .003));
    if (off > 0 && !pageExempt(i - 1)) continue;
    GLIDEW.push([s.t - d, s.t]);
    s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.f = track(s.keys); s.glided = true; n++;
  }
  FGH.clear(); window.GLIDES = n; window.GLIDEW = GLIDEW; window.TURNT = [[T1.a, T1.b], [T2.a, T2.b]];
}
applyGlides();
const ROOMOK = [];
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
  if (pageExempt(i)) ROOMOK.push([s.t, i + 1 < SHOTS.length ? t1 : DUR + 1]);
  else if (i > 0 && pageExempt(i - 1) && (s.pre || s.glided)) ROOMOK.push([s.t, s.keys[1][0]]);
}
window.ROOMOK = ROOMOK;
window.render(0);
window.READY = true;
