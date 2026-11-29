// The Girl Who Sailed in a Walnut Shell — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Built from popup/buffalo/main.js machinery: every time comes from timeline.json, ?res=2 renders 4K, default 1080p.
// Two spreads: Spread A = Dollhouse (cutaway 2nd-floor window, crooked roof, stairs/pantry, front door/step) + flooded
// lawn/pond + flowerpot waterfall + garden gate (lines 0-36, and drained at lines 64-74); Spread B = Garden wall +
// dandelion + tall wet grass + wave + root (lines 37-63), joined by two page turns (before line 37 and before line 64).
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
const nellTalk = talkOf('NELL'), millieTalk = talkOf('MILLIE'), frogletsTalk = talkOf('FROGLETS'), fatherTalk = talkOf('FATHER FROG');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;
const q5 = t => Math.floor(t * 5) / 5;

// book: cold open -> shuts on cover -> reopens on Spread A (Dollhouse + Flooded Pond);
// page turn 1 -> Spread B (Tall Grass + Wall + Dandelion) before line 37;
// page turn 2 -> Spread A drained before line 64; closes at end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const END0 = WD(74, 'if') + .2, SHUT2a = WD(74, 'ask'), SHUT2 = SHUT2a + 1.3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const T1 = turn(LN(36).end + .5, 1, 2);   // Spread A -> Spread B before line 37
const T2 = turn(LN(63).end + .5, 2, 1);   // Spread B -> Spread A drained before line 64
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
const isSpreadB = t => t >= T1.a + .45 && t < T2.a + .45;
const isDrained = t => t >= T2.a + .45;

// ================= the room (same desk as Stories 10-16) =================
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
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#5ec8ff'); g.addColorStop(.54, '#c8f0ff'); g.addColorStop(.55, '#68d4ff'); g.addColorStop(1, '#3ea8e8');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#286c82', gold: '#ffe058', lines: [['The Girl', '118px "Lilita One"', .26], ['Who Sailed in', '104px "Lilita One"', .43], ['a Walnut Shell', '104px "Lilita One"', .60], ['a Cucu Adventures pop-up book', '600 50px Fredoka', .80]] });
const book = makeBook(cover, '#286c82'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
function drainedGround(x, W, H) {
  x.fillStyle = '#70da54'; x.fillRect(0, 0, W, H);
  // dry warm stone path from dollhouse front step & narrow draining stream toward garden gate
  x.fillStyle = '#e5cfa8'; x.beginPath();
  x.moveTo(gx(-.14), gz(.06)); x.lineTo(gx(.04), gz(.06)); x.quadraticCurveTo(gx(.07), gz(.11), gx(-.01), gz(.135));
  x.lineTo(gx(-.14), gz(.135)); x.closePath(); x.fill();
  const y0 = gz(.138), y1 = gz(.242);
  const wg = x.createLinearGradient(0, y0, 0, y1);
  wg.addColorStop(0, '#5ac8ff'); wg.addColorStop(1, '#3eb8ff');
  x.beginPath();
  x.moveTo(gx(.01), y0 + H * .03);
  x.bezierCurveTo(W * .56, y0 - H * .01, W * .78, y0 + H * .01, W, y0 + H * .03);
  x.lineTo(W, y1 - H * .03);
  x.bezierCurveTo(W * .76, y1 + H * .02, W * .52, y1 + H * .01, gx(.01), y1 - H * .02);
  x.closePath(); x.fillStyle = wg; x.fill();
  x.lineWidth = 5; x.strokeStyle = '#c8f2ff'; x.stroke();
}
const TEX = {
  sky1: page(x => A.walnutSky(x, PW, PH, false)),
  sky2: page(x => A.walnutSky(x, PW, PH, true)),
  ground1: page(x => A.pondDollhouseGround(x, PW, PH, gx, gz)),
  ground1d: page(x => drainedGround(x, PW, PH)),
  ground2: page(x => A.tallGrassGround(x, PW, PH, gx, gz)),
};

// ================= static & stepped pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.0, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? false, box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] };
  POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };

// Spread A: Dollhouse (left) + Garden Gate (right) + distant hills (all cast/props within |x| <= .15, z <= .23)
const DH_X = -.095, DH_Z = .088;
const GATE_X = .130, GATE_Z = .098;
const POT_X = -.004, POT_Z = .105;
popper(1, P.hill(.26, .060, '#96de7a', '#70ba56', 31, { bumps: 3 }), -.08, 0, .016, { d: .02 });
popper(1, P.hill(.26, .064, '#8ad670', '#66b04c', 32, { bumps: 3 }), .09, 0, .022, { d: .03 });
popper(1, A.dollhouse(A.DOLLHOUSE_W, A.DOLLHOUSE_H), DH_X, 0, DH_Z, { d: .06 });
popper(1, A.gardenGate(.115), GATE_X, 0, GATE_Z, { d: .09 });

// Stepped Flowerpot Waterfall (Spread A flooded only: t < T1.a)
const potFrames = [0, 1, 2, 3].map(i => popper(1, A.flowerpotWaterfall(.082, i / 6), POT_X, 0, POT_Z + i * .0026, {
  d: .10, only: t => (t < T1.a && (Math.floor(t * 6) % 4) === i) ? 1 : 0,
}));
// Dry terracotta pot (when Spread A is drained, lines 64-74)
const dryPotItem = P.cut(.065, .048, (x, W, H) => {
  const p = () => { x.beginPath(); x.moveTo(W * .2, H * .18); x.lineTo(W * .8, H * .18); x.lineTo(W * .7, H * .96); x.lineTo(W * .3, H * .96); x.closePath(); };
  crescent(x, p, A.PAL.potS, -14, -6, A.PAL.pot); p(); sh(x, null, P.LW);
  rr(x, W * .14, H * .12, W * .72, H * .18, 6); sh(x, A.PAL.pot, P.LW);
}, { border: 8 });
popper(1, dryPotItem, POT_X, 0, .1055, { d: .10, only: t => isDrained(t) ? 1 : 0 });

// Spread B: Stone Garden Wall + Dandelion + Tall Wet Grass + Daisies + Water Root
const WALL_X = 0, WALL_Z = .055;
const DAND_X = .088, DAND_Z = .100;
const ROOT_X = .038, ROOT_Z = .1305;
popper(2, A.gardenWall(A.WALL_W, A.WALL_H), WALL_X, 0, WALL_Z, { d: .04 });
popper(2, A.dandelion(.120), DAND_X, 0, DAND_Z, { d: .10 });
popper(2, A.tallGrass(.145, .072, 11), .075, 0, .124, { d: .14, sway: .015 });
popper(2, A.tallGrass(.125, .076, 17), -.078, 0, .126, { d: .14, sway: .015 });
popper(2, A.daisies(.036), -.045, 0, .132, { d: .16, sway: .02 });
popper(2, A.waterRoot(.074), ROOT_X, 0, ROOT_Z, { d: .18 });

// ================= moving & stepped props =================
const cut1 = it => { const m = cutMesh(it); S.add(m); return m; };
const boatGroup = new THREE.Group(); S.add(boatGroup);
const boatBackFullM = cutMesh(A.walnutBoatBack(.116, { sail: 'full' }));
const boatBackSlackM = cutMesh(A.walnutBoatBack(.116, { sail: 'slack' }));
const boatFrontM = cutMesh(A.walnutBoatFront(.116, { sail: 'full' }));
boatBackFullM.position.z = -.005;
boatBackSlackM.position.z = -.005;
boatFrontM.position.z = .0055;
boatGroup.add(boatBackFullM, boatBackSlackM, boatFrontM);

const spoonM = cut1(A.silverSpoon(.054));
const shoeFloorM = cut1(A.nellShoe(.022));
const boatShoeM = cut1(A.nellShoe(.020));
const boatSlippersM = cut1(A.yellowSlippers(.024));
const boatStoneM = cut1(A.greenStone(.022));
const shoeArcM = cut1(A.nellShoe(.022));
const cargoClothM = cut1(A.tablecloth(.026, 'folded'));
const cargoShoeM = cut1(A.nellShoe(.020, { flip: true }));
const waveCrestM = cut1(A.waveCrest(.15, .85));

// Stepped water surface strips (4 frames at 5 fps)
const waterFrames = [0, 1, 2, 3].map(i => cut1(A.waterSurface(.38, .026, i / 5)));
const rippleFrames = [0, 1, 2, 3].map(i => {
  const m = cut1(A.rippleRings(.072, i / 5)); m.rotation.x = -Math.PI / 2; return m;
});

// Stepped rain streaks on dollhouse stairs / pantry (lines 6-9)
const rainFrames = [0, 1, 2, 3].map(i => cut1(P.cut(.064, .086, (x, W, H) => {
  x.strokeStyle = A.PAL.waterL; x.lineWidth = 4.5; x.lineCap = 'round';
  for (let k = 0; k < 7; k++) {
    const rx = W * (.12 + (k % 4) * .22), ry = ((k * .24 + i * .22) % .78) * H + H * .08;
    x.beginPath(); x.moveTo(rx, ry); x.lineTo(rx + W * .04, ry + H * .14); x.stroke();
  }
}, { border: 2 })));

// Small floating items for line 10 (button, thimble, leaf)
const floatButtonM = cut1(P.cut(.016, .016, (x, W, H) => {
  x.beginPath(); x.arc(W / 2, H / 2, W * .42, 0, TAU); sh(x, '#ff8e72', 4);
  x.fillStyle = INK; for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { x.beginPath(); x.arc(W / 2 + dx * W * .12, H / 2 + dy * H * .12, W * .06, 0, TAU); x.fill(); }
}, { border: 3 }));
const floatThimbleM = cut1(P.cut(.016, .020, (x, W, H) => {
  x.beginPath(); x.moveTo(W * .2, H * .85); x.lineTo(W * .28, H * .2); x.quadraticCurveTo(W * .5, H * .08, W * .72, H * .2); x.lineTo(W * .8, H * .85); x.closePath();
  sh(x, A.PAL.silver, 4);
}, { border: 3 }));
const floatLeafM = cut1(P.cut(.024, .014, (x, W, H) => {
  x.beginPath(); x.moveTo(W * .1, H * .6); x.quadraticCurveTo(W * .5, H * .1, W * .9, H * .5); x.quadraticCurveTo(W * .5, H * .9, W * .1, H * .6); x.closePath();
  sh(x, A.PAL.grass, 4);
}, { border: 3 }));

// Two blinking yellow froglet eye-dots behind tall grass (lines 37-39)
const dotsOpenM = cut1(P.cut(.038, .014, (x, W, H) => {
  for (const cx of [W * .25, W * .75]) {
    x.beginPath(); x.arc(cx, H * .5, H * .36, 0, TAU); sh(x, A.PAL.yellowEye, 3);
    x.beginPath(); x.arc(cx, H * .5, H * .14, 0, TAU); x.fillStyle = INK; x.fill();
  }
}, { border: 2 }));
const dotsBlinkM = cut1(P.cut(.038, .014, (x, W, H) => {
  x.strokeStyle = INK; x.lineWidth = 4; x.lineCap = 'round';
  for (const cx of [W * .25, W * .75]) { x.beginPath(); x.moveTo(cx - H * .3, H * .5); x.quadraticCurveTo(cx, H * .68, cx + H * .3, H * .5); x.stroke(); }
}, { border: 2 }));

// ================= thought cloud illustrations (full colour, 560x400) =================
function memCanvas(fn) {
  const c = cv(560, 400), x = c.getContext('2d');
  x.lineCap = 'round'; x.lineJoin = 'round'; fn(x, 560, 400);
  return c;
}
const memFloppyShoe = memCanvas(x => {
  // Nell's floppy brown shoe with a bold red X (not a stiff oar!)
  x.save(); x.translate(250, 220); x.rotate(-.18);
  x.beginPath(); x.moveTo(-70, -45); x.quadraticCurveTo(0, -25, 70, -45); x.lineTo(80, 32);
  x.quadraticCurveTo(65, 68, -80, 56); x.quadraticCurveTo(-125, 42, -100, 6); x.closePath();
  sh(x, A.PAL.shoe, 8);
  x.restore();
  x.strokeStyle = '#ef3c32'; x.lineWidth = 22; x.lineCap = 'round';
  x.beginPath(); x.moveTo(355, 110); x.lineTo(445, 210); x.moveTo(445, 110); x.lineTo(355, 210); x.stroke();
});
const memSpoonPaddle = memCanvas(x => {
  // Silver spoon dipping into blue water as a paddle
  x.fillStyle = '#5ac8ff'; x.beginPath(); x.roundRect(60, 240, 440, 100, 28); x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(110, 275); x.quadraticCurveTo(175, 255, 240, 275); x.moveTo(310, 285); x.quadraticCurveTo(380, 265, 445, 285); x.stroke();
  x.save(); x.translate(280, 175); x.rotate(-.58);
  rr(x, -160, -14, 240, 28, 12); sh(x, A.PAL.silver, 7);
  x.beginPath(); x.ellipse(115, 0, 68, 38, 0, 0, TAU); sh(x, A.PAL.silver, 7);
  x.beginPath(); x.ellipse(118, -5, 45, 22, 0, 0, TAU); x.fillStyle = A.PAL.silverS; x.fill();
  x.restore();
});
const memBathSoap = memCanvas(x => {
  // Nell in a warm bubble bath reaching with her hand to paddle floating pink soap!
  x.fillStyle = '#88dcff'; x.beginPath(); x.roundRect(60, 220, 440, 120, 44); x.fill();
  x.strokeStyle = INK; x.lineWidth = 6; x.stroke();
  const nc = cv(280, 315); A.drawNell(nc.getContext('2d'), { pose: 'paddleR', mouth: 'o', eyes: 'wide' });
  x.drawImage(nc, 60, 50, 220, 240);
  // soapy bubbles
  for (const [bx, by, br] of [[240, 220, 24], [285, 205, 18], [320, 230, 22], [185, 225, 20]]) {
    x.beginPath(); x.arc(bx, by, br, 0, TAU); sh(x, '#ffffff', 4, '#bceeff');
  }
  // floating pink bar of soap
  x.save(); x.translate(405, 225); x.rotate(.08);
  rr(x, -44, -22, 88, 44, 16); sh(x, '#ff8eb4', 6);
  x.restore();
});

// Count-up row thumbnails (line 70)
function cuThumb(fn) { const c = cv(220, 90), x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round'; fn(x, 220, 90); return c; }
const cuSpoon = cuThumb(x => { x.translate(95, 45); rr(x, -75, -7, 110, 14, 7); sh(x, A.PAL.silver, 4); x.beginPath(); x.ellipse(54, 0, 32, 18, 0, 0, TAU); sh(x, A.PAL.silver, 4); });
const cuCloth = cuThumb(x => { x.translate(110, 46); rr(x, -42, -26, 84, 52, 8); sh(x, A.PAL.cloth, 4); x.strokeStyle = A.PAL.clothTrim; x.lineWidth = 3; x.strokeRect(-32, -16, 64, 32); });
const cuShoes = cuThumb(x => {
  for (const [cx, fl] of [[68, 1], [152, -1]]) {
    x.save(); x.translate(cx, 50); x.scale(fl * .85, .85);
    x.beginPath(); x.moveTo(-22, -16); x.quadraticCurveTo(0, -10, 22, -16); x.lineTo(25, 10); x.quadraticCurveTo(22, 22, -26, 18); x.quadraticCurveTo(-40, 14, -32, 2); x.closePath(); sh(x, A.PAL.shoe, 5);
    x.restore();
  }
});
const cuSlippers = cuThumb(x => {
  for (let i = 0; i < 4; i++) {
    x.save(); x.translate(36 + i * 49, 48); x.scale(.72, .72);
    x.beginPath(); x.moveTo(-22, -6); x.quadraticCurveTo(0, -14, 22, -6); x.quadraticCurveTo(30, 8, 18, 12); x.lineTo(-24, 12); x.quadraticCurveTo(-30, 4, -22, -6); x.closePath(); sh(x, A.PAL.slipper, 5);
    x.restore();
  }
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
const nell       = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.NELL.hm,        .5, A.CHAR.G / A.CHAR.H, A.drawNell);
const millie     = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.MILLIE.hm,      .5, A.CHAR.G / A.CHAR.H, A.drawMillie);
const fatherFrog = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.FATHER_FROG.hm, .5, A.CHAR.G / A.CHAR.H, A.drawFatherFrog);
const frogletOne = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.FROGLET_ONE.hm, .5, A.CHAR.G / A.CHAR.H, A.drawFrogletOne);
const frogletTwo = dynCard(A.CHAR.W, A.CHAR.H, A.CAST.FROGLET_TWO.hm, .5, A.CHAR.G / A.CHAR.H, A.drawFrogletTwo);
const CAST_CARDS = [nell, millie, fatherFrog, frogletOne, frogletTwo];
for (const c of CAST_CARDS) S.add(c.root);
const shadows = CAST_CARDS.map(c => { const s = blobShadow(.016 * c.hm / .096, .34); S.add(s); return s; });

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [];
const sparkle = particles(quad, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(2.4, 1.9, .9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 150, billboard((i, t) => {
  const R = mulberry(i * 13 + 5);
  if (i < 90) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.18, .18, R()), y: k * (.08 + R() * .1), z: lerp(.08, .22, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 90) % Math.max(1, SPARK.length)]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; return { x: e[1] + Math.cos(a) * .012 * k * sp, y: e[2] + .004 + k * .012 * sp, z: e[3] + Math.sin(a) * .006, s: .0035 * sp * Math.sin(k * Math.PI), spin: t * 3 };
})); S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 24 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .7; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k); return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
})); S.add(puffs); PS.push(puffs);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .55;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .35, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .08, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  dropShoe: WD(3, 'dropped'),
  launchBoat: WD(12, 'launched'),
  shooAway: WD(15, 'waving', 1),
  lookPot: WD(17, 'looked'),
  turnCircle: WD(20, 'turned'),
  pointString: WD(21, 'pointed'),
  paddle1: WD(27, 'pulled', 0),
  paddle2: WD(27, 'pulled', 1),
  paddleR: WD(28, 'right'),
  paddleL: WD(28, 'left'),
  reachSpoon: WD(30, 'reached'),
  stepAboard: WD(30, 'stepped'),
  shiftShoe: WD(32, 'shifted'),
  spoonPlink: WD(33, 'plink'),
  foldCloth: WD(36, 'folded'),
  dotsBlink: WD(39, 'blinked'),
  soundBounce: WD(44, 'bounced'),
  frogHopAway: WD(45, 'hop'),
  standWave: WD(46, 'stood'),
  boatTip47: WD(47, 'tipped'),
  shoeFly: WD(47, 'flew'),
  frogCatch: WD(47, 'caught'),
  slippersOff: WD(50, 'took'),
  climbMast: WD(50, 'climbed'),
  bigHop: WD(54, 'tremendous'),
  frogLand: WD(55, 'landed'),
  waveLift: WD(56, 'lifted'),
  bumpRoot: WD(58, 'bump'),
  leanL: WD(59, 'left'),
  leanR: WD(59, 'right'),
  pushToe: WD(63, 'pushed'),
  boatFree: WD(63, 'up'),
  shoeFloatOff: WD(63, 'floated'),
  cu1: WD(70, 'one', 0),
  cu2: WD(70, 'one', 1),
  cu3: WD(70, 'two'),
  cu4: WD(70, 'four'),
  setStone: WD(72, 'balance'),
  moral: LN(73).start,
  waveEnd: LN(74).start,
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

// Boat group trajectory + stepped bob/tilt/rotation (one cohesive group; riders follow)
const BOAT_KEYS = [
  // Cold open hook & Spread A upstairs room (1-11): walnut boat beside Nell in 2nd-floor room
  [0, -.040, .003, .150], [LN(11).end + .2, -.040, .003, .150],
  // 12: Nell launches boat onto water (moved cleanly on the cut at LN(12).start - .4)
  [LN(12).start - .35, -.022, .003, .155, 'lin'], [T.launchBoat, -.022, .003, .155], [LN(12).end, .016, 0, .155],
  // 13-17: steady on pond
  [LN(17).end, .016, 0, .155],
  // 18: current pulls boat slowly toward flowerpot waterfall
  [LN(18).start, .016, 0, .155], [LN(19).end, .004, 0, .148],
  // 20-28: circling / stalled before paddling
  [LN(28).end + 1.2, .004, 0, .148],
  // 29-30: paddles forward straight toward silver spoon (at x=.068)
  [LN(29).start, .004, 0, .152], [T.reachSpoon + .5, .054, 0, .155],
  // 31-36: steady two-shot in boat
  [T1.a, .054, 0, .155],
  // Spread B (37-63): boat in water in front of tall grass
  [T1.b - .4, -.016, 0, .142, 'lin'], [LN(55).end, -.016, 0, .142],
  // 56: wave lifts boat higher than daisies!
  [T.waveLift, -.016, 0, .142], [LN(56).end - .2, -.004, .036, .142],
  // 57-58: wave goes down & carries boat into grass stems -> catches on root at x=.038
  [LN(57).start, -.004, .036, .142], [LN(57).end, .018, 0, .1395],
  [LN(63).start, .018, 0, .1395],
  // 63: pushed free -> pops up
  [T.boatFree, .018, 0, .1395], [T.boatFree + .35, .022, .018, .1395], [LN(63).end, .032, 0, .1415],
  // Spread A drained (64-74): follows floating shoe home, settles beside front step
  [T2.b - .4, .088, 0, .155, 'lin'], [LN(64).end + .3, .064, 0, .155],
  [DUR, .064, 0, .155],
];
function boatState(t) {
  const sp = isSpreadB(t) ? 2 : 1;
  const k = spreadK(sp, t, .15);
  const a = along(t, BOAT_KEYS);
  const qt = q5(t);
  const onWater = (t >= LN(12).start - .35 && t < T1.a) || t >= T1.b - .4;
  const bob = onWater ? Math.sin(qt * 3.2) * .0024 : 0;
  let tilt = onWater ? Math.sin(qt * 2.5) * .025 : 0;
  let ry = 0;
  // 20: boat turns a full circle (stepped, skipping PI/2 and 3*PI/2 to avoid edge-on card z-overlap)
  if (t >= T.turnCircle && t <= LN(20).end + .3) {
    const u = seg(qt, T.turnCircle, LN(20).end + .2);
    ry = (Math.round(u * 10) / 10) * TAU;
  }
  // 31-32: tips to Millie's side (+right), then levels when shoe shifts
  if (t >= LN(31).start && t < T.shiftShoe + .4) {
    const tipIn = ss(seg(t, LN(31).start, LN(31).start + .45));
    const tipOut = 1 - ss(seg(t, T.shiftShoe, T.shiftShoe + .4));
    tilt = .24 * tipIn * tipOut;
  }
  // 47: tips hard when Nell stands and waves!
  if (t >= T.boatTip47 && t < LN(48).end) {
    const tipIn = ss(seg(t, T.boatTip47, T.boatTip47 + .35));
    const tipOut = 1 - ss(seg(t, LN(48).start, LN(48).start + .4));
    tilt = -.18 * tipIn * tipOut;
  }
  // 58: bump shake on root
  if (t >= T.bumpRoot && t <= T.bumpRoot + .8) {
    tilt += Math.sin((qt - T.bumpRoot) * 28) * .12 * (1 - seg(qt, T.bumpRoot, T.bumpRoot + .8));
  }
  // 59: Nell leans left, Millie leans right
  if (inLine(59, t)) {
    tilt = t < T.leanR ? -.11 : .11;
  }
  // sail slack when no wind (lines 21-25)
  const sail = (t >= LN(21).start && t <= LN(25).end) ? 'slack' : 'full';
  // Hide boat at cold open hook (line 0 shows spoon + waving Millie); show from book open onwards
  const vis = t >= OPEN0 && k > .002;
  return { k, x: a.x, y: a.y + bob, z: a.z, tilt, ry, sail, vis, onWater };
}
function boatLocalToStage(b, dx, dy, dz) {
  // rotate (dx, dy) by tilt around Z, then (rx, dz) by ry around Y
  const cT = Math.cos(b.tilt), sT = Math.sin(b.tilt);
  const tx = dx * cT - dy * sT, ty = dx * sT + dy * cT;
  const cY = Math.cos(b.ry), sY = Math.sin(b.ry);
  return { x: b.x + tx * cY + dz * sY, y: b.y + ty, z: b.z - tx * sY + dz * cY };
}

// Spoon trajectory (0: cold open hook; 2-11: past window & onto pond; 11-33: drifting on pond -> glides into flowerpot at 33; 66+: Father Frog holds it)
const SPOON_KEYS = [
  [0, -.035, .062, .125], [CLOSE0, -.035, .062, .125],
  [OPEN0, .060, .068, .125, 'lin'], [LN(2).start, .060, .068, .125], [LN(2).end, -.035, .068, .125],
  [LN(5).end + .2, -.035, .068, .125],
  // 6-11: drifting on pond water on the right
  [LN(6).start, .040, .003, .140, 'lin'], [LN(11).end + .2, .072, .003, .140],
  // 12-32: drifting on pond waiting for boat
  [LN(32).end + .2, .072, .003, .140],
  // 33: spoon glides backward into the flowerpot!
  [T.glide ? T.glide : WD(33, 'glide'), .072, .003, .140], [T.spoonPlink, POT_X + .004, .036, POT_Z + .0145],
  [DUR, POT_X + .004, .036, POT_Z + .0145],
];

// ================= characters states =================
// Depth ordering (every card on unique z, step >= .0025):
// Spread A room: dollhouse=.088, rain=.0905, nell=.093, shoeFloor=.0955, boat=.096 (disabled on water)
// Spread A pond: spoon=.140, millieOnSpoon=.1425, boatBack=.150, boatShoe/Stone=.1525, nell=.155, millieInBoat=.1575, boatFront=.1605, water=.172
// Spread A drained: fatherFrog=.102, frogletOne=.106, frogletTwo=.109, cargoCloth=.114, cargoShoe=.117, boat=.155
// Spread B: wall=.055, fatherFrog(wall)=.062, dandelion=.100, fatherFrog(path)=.104, frogletOne=.1065, frogletTwo=.1095, grass=.124, dots=.127, root=.146, boat=.155

function nellState(t) {
  const b = boatState(t);
  const qt = q5(t);
  const inRoom = t >= OPEN0 && t < LN(12).start - .35;
  const vis = (inRoom || b.vis) && !(t < OPEN0);
  const p = {
    eyes: 'open', blink: blinkAt(qt, .4), mouth: 'smile', talk: nellTalk(t), brow: 'none',
    look: [.2, 0], turn: .2, shoes: t >= T.shoeFly ? 'noLeft' : 'both',
    pose: inRoom ? 'stand' : 'sit',
  };

  let x, y, z, rot = 0, ry = 0;
  if (inRoom) {
    // 1-11: Nell in her 2nd-floor room beside round window
    x = DH_X - .023; y = .050; z = .093;
    p.shoes = 'noLeft';
    if (t < T.dropShoe) { p.hold = 'shoe'; p.look = [-.3, .2]; }
    else if (inLine(3, t, .1, .3)) { p.pose = 'surprised'; p.hold = null; p.look = [.6, -.1]; }
    else if (inLine(4, t)) { p.look = [.8, 0]; p.eyes = 'wide'; }
    else if (inLine(5, t, .1, .3)) { p.pose = 'point'; }
    else { p.look = [.6, .2]; }
  } else {
    // Aboard the walnut boat!
    const standWave = inLine(46, t) || (t >= T.boatTip47 && t < LN(48).start + .2);
    const pt = boatLocalToStage(b, .012, standWave ? .004 : -.004, 0);
    x = pt.x; y = pt.y; z = pt.z; rot = b.tilt; ry = b.ry;
    p.look = [-.3, 0]; p.turn = -.25;
    if (inLine(13, t)) { p.eyes = 'happy'; p.armR = [2.1, .2]; }
    if (inLine(17, t) || inLine(18, t)) { p.pose = 'lookBack'; }
    if (inLine(20, t)) { p.pose = 'haul'; }
    if (inLine(21, t) || inLine(22, t)) { p.look = [-.5, .3]; p.brow = 'up'; }
    if (inLine(23, t) || inLine(24, t)) { p.look = [t < T.dropShoe ? -.4 : .5, .2]; p.brow = 'worried'; }
    if (inLine(25, t) || inLine(26, t)) { p.look = [-.5, -.4]; p.brow = 'up'; }
    // 27-29: rhythmic paddling!
    if (t >= LN(27).start && t <= LN(29).end + .2) {
      let side = 'L';
      if (t < LN(28).start) side = t < T.paddle2 ? 'L' : 'R';
      else if (t < LN(29).start) side = t < T.paddleL ? 'R' : (Math.floor((qt - T.paddleL) * 1.4) % 2 === 0 ? 'L' : 'R');
      else side = Math.floor(qt * 2.6) % 2 === 0 ? 'R' : 'L';
      p.pose = side === 'L' ? 'paddleL' : 'paddleR';
      p.mouth = 'grin';
    }
    if (inLine(32, t)) { p.armL = [1.0, .4]; p.armR = [1.0, .4]; }
    if (inLine(34, t, .1, .3)) { p.brow = 'sad'; p.mouth = 'worried'; p.look = [-.4, .2]; }
    if (inLine(36, t)) { p.eyes = 'happy'; p.mouth = 'smile'; }
    if (standWave) { p.pose = 'waveWobbly'; }
    if (inLine(48, t)) { p.brow = 'up'; p.eyes = 'wide'; }
    if (inLine(52, t) || inLine(53, t)) { p.look = [-.5, -.5]; p.eyes = 'happy'; }
    if (inLine(56, t) || inLine(57, t)) { p.eyes = 'wide'; p.brow = 'up'; }
    if (inLine(59, t) && t < T.leanR) { p.pose = 'leanLeft'; }
    if (inLine(63, t) && t < T.boatFree + .3) { p.pose = 'pushDown'; }
    if (t >= LN(71).start && t <= LN(72).end) { p.look = [.2, .6]; p.eyes = 'happy'; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.waveEnd) { p.armR = [2.4, .3 + Math.sin(qt * 8) * .3]; }
  }
  return { k: b.k, x, y, z, rot, ry, pose: p, vis };
}

function millieState(t) {
  const sp = isSpreadB(t) ? 2 : 1;
  const k = spreadK(sp, t, .15);
  const qt = q5(t);
  const b = boatState(t);
  const spPos = along(t, SPOON_KEYS);
  const onSpoon = t < T.stepAboard;
  const onMast = t >= T.climbMast && t < T1.a ? false : (t >= T.climbMast && t < LN(55).start - .1);
  const slippers = t >= T.slippersOff ? 0 : (t >= T1.b - .5 ? 2 : 4);
  const p = {
    eyes: 'open', blink: blinkAt(qt, 1.1), mouth: 'smile', talk: millieTalk(t), brow: 'none',
    look: [-.3, 0], turn: -.25, slippers, pose: onSpoon ? 'stand' : 'sit',
  };
  let x, y, z, rot = 0, ry = 0;
  if (onSpoon) {
    // Riding the silver spoon!
    x = spPos.x + .005; y = spPos.y + .004 + Math.sin(qt * 3.4) * .0018; z = spPos.z + .0025;
    if (t < LN(6).start || inLine(11, t)) { p.pose = 'waveCloth'; p.turn = -.3; }
    else if (inLine(14, t)) { p.armR = [2.3, .2 + Math.sin(qt * 9) * .25]; p.eyes = 'happy'; }
    else if (inLine(15, t) || inLine(16, t)) {
      const shoo = Math.sin(qt * 10) * .35;
      p.armL = [1.8 + shoo, .2]; p.armR = [1.8 - shoo, .2]; p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'open';
    }
    else if (inLine(21, t)) { p.pose = 'point'; p.turn = -.4; p.look = [-.8, .2]; }
  } else if (onMast) {
    // 50-53: climbs mast & waves tablecloth from top corner of sail!
    const u = seg(t, T.climbMast, LN(51).end);
    const dx = lerp(-.016, -.026, u), dy = lerp(.004, .084, u);
    const pt = boatLocalToStage(b, dx, dy, .0025);
    x = pt.x; y = pt.y; z = pt.z; rot = b.tilt; ry = b.ry;
    if (t < LN(51).start) { p.pose = 'climbMast'; p.bob = Math.sin(qt * 12) * 14; }
    else if (t < LN(52).start) { p.pose = 'climbMast'; p.look = [.3, -.2]; }
    else { p.pose = 'waveCloth'; p.eyes = 'happy'; p.look = [-.5, -.1]; }
  } else {
    // Aboard the walnut boat!
    const stepU = t < LN(31).start ? seg(t, T.stepAboard, T.stepAboard + .45) : 1;
    const dx = lerp(spPos.x - b.x, -.016, stepU);
    const pt = boatLocalToStage(b, dx, .002, .0025);
    x = pt.x; y = pt.y; z = pt.z; rot = b.tilt; ry = b.ry;
    if (stepU < 1) { p.pose = 'step'; }
    if (inLine(35, t)) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (inLine(36, t)) { p.pose = 'foldCloth'; }
    if (inLine(38, t)) { p.eyes = 'wide'; p.brow = 'up'; p.armR = [1.8, .2]; }
    if (inLine(48, t)) { p.armR = [1.7, .2]; p.brow = 'angry'; }
    if (inLine(59, t) && t >= T.leanR) { p.pose = 'leanRight'; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.waveEnd) { p.armL = [2.4, .3 + Math.sin(qt * 8 + 1.5) * .3]; }
  }
  const vis = k > .002 && (t < CLOSE0 || t >= OPEN0);
  return { k, x, y, z, rot, ry, pose: p, vis };
}

function fatherFrogState(t) {
  const sp = isSpreadB(t) ? 2 : 1;
  const vis = isSpreadB(t) || isDrained(t);
  const k = spreadK(sp, t, .10);
  const qt = q5(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt, 1.8), mouth: 'smile', talk: fatherTalk(t), brow: 'none',
    look: [.2, 0], turn: .2, pose: 'sit',
  };
  let x = -.060, y = .072, z = .062;
  if (isSpreadB(t)) {
    if (t < T.soundBounce) {
      x = -.060; y = .072; z = .062; p.look = [.6, .1];
    } else if (t < T.frogHopAway) {
      // 44: hears echo from left, turns the wrong way!
      x = -.060; y = .072; z = .062; p.pose = 'listenLeft';
    } else if (t < T.bigHop) {
      // 45: hops leftward away along the garden wall!
      const u = seg(t, T.frogHopAway, LN(45).end + .3);
      x = lerp(-.060, -.090, eio(u));
      const hopPhase = u * 2 % 1;
      y = .072 + (u < .95 ? Math.sin(hopPhase * Math.PI) * .004 : 0);
      p.pose = u < .15 ? 'hopCrouch' : u < .88 ? 'hopAir' : 'hopLand';
      p.turn = -.6;
    } else if (t < T.frogLand + .5) {
      // 54-55: ONE TREMENDOUS HOP across the grass onto the wet path beside children!
      const u = seg(t, T.bigHop, T.frogLand + .45);
      x = lerp(-.090, .050, u);
      y = lerp(.072, .034, u) + Math.sin(u * Math.PI) * .012;
      z = lerp(.062, .104, u);
      p.pose = u < .12 ? 'hopCrouch' : u < .86 ? 'hopAir' : 'hopLand';
      p.turn = .5;
    } else {
      x = .050; y = .034; z = .104; p.pose = 'stand'; p.eyes = 'happy'; p.look = [.6, 0];
    }
  } else if (isDrained(t)) {
    // 64-74: sitting on dry front step with silver spoon across his knees!
    x = -.048; y = .008; z = .102;
    p.pose = inLine(69, t) ? 'talk' : 'holdSpoon';
    if (t >= T.moral) { p.pose = 'holdSpoon'; p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.waveEnd) { p.armR = [2.3, .2 + Math.sin(qt * 8 + .8) * .3]; }
  }
  return { k, x, y, z, pose: p, vis: vis && k > .002 };
}

function frogletState(idx, t) {
  const sp = isSpreadB(t) ? 2 : 1;
  const vis = isSpreadB(t) || isDrained(t);
  const k = spreadK(sp, t, .10);
  const qt = q5(t);
  const talk = frogletsTalk(t);
  const p = {
    eyes: 'open', blink: blinkAt(qt, idx ? 2.6 : .7), mouth: 'smile', talk, brow: 'none',
    look: [-.4, 0], turn: -.2, pose: 'cling',
  };
  let x, y, z;
  if (isSpreadB(t)) {
    // Clinging to the dandelion (37-54), then beside Father Frog on wet path (55-63)
    const onPath = false;
    if (!onPath) {
      x = idx === 0 ? DAND_X - .014 : DAND_X + .014;
      y = idx === 0 ? .054 : .042;
      z = idx === 0 ? .1065 : .1095;
      if (t < LN(40).start) { p.bob = Math.sin(qt * 4 + idx) * 10; }
      if (inLine(41, t) || inLine(44, t)) { p.pose = 'call'; }
      if (idx === 0 && t >= T.frogCatch) { p.pose = 'holdShoe'; p.eyes = 'happy'; }
    } else {
      x = idx === 0 ? .078 : .104;
      y = 0; z = idx === 0 ? .1065 : .1095;
      p.pose = idx === 0 ? 'holdShoe' : 'stand';
      p.eyes = 'happy';
    }
  } else if (isDrained(t)) {
    // 64-74: Froglet 1 holds a shoe; Froglet 2 holds two yellow slippers!
    x = idx === 0 ? -.012 : .014;
    y = 0; z = idx === 0 ? .106 : .109;
    p.pose = idx === 0 ? 'holdShoe' : 'holdSlippers';
    p.eyes = 'happy'; p.look = [.4, 0];
    if (t >= T.waveEnd) { p.armR = [2.2, .2 + Math.sin(qt * 8 + idx) * .3]; }
  }
  return { k, x, y, z, pose: p, vis: vis && k > .002 };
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

// 6 proven named framings + establishing wide shots (characters 45-60% height in dialogue/action; >=30% in <=3s establishing)
const WIN       = fit(-0.074,  0.032, 0.145, 0.112, { e: 0.25, aper: 2.3 }); // Nell's 2nd-floor window + boat + spoon
const SPOON_W   = fit( 0.064, -0.004, 0.116, 0.142, { e: 0.27, aper: 2.3 }); // Spoon + Millie on pond water
const BOAT      = fit( 0.015, -0.011, 0.132, 0.152, { e: 0.27, aper: 2.3 }); // Boat + riders medium (Spread A left-center)
const BOAT_R    = fit( 0.048, -0.006, 0.132, 0.152, { e: 0.27, aper: 2.3 }); // Boat + riders medium (Spread A right-center)
const POT       = fit( 0.004, -0.006, 0.132, 0.138, { e: 0.28, aper: 2.3 }); // Flowerpot waterfall + boat
const WIDE_A    = fit( 0.005, -0.006, 0.168, 0.120, { e: 0.26, aper: 2.2 }); // Establishing Spread A (<= 3 s)
const BOAT_B    = fit(-0.012, -0.024, 0.112, 0.142, { e: 0.27, aper: 2.3 }); // Boat medium on Spread B
const DAND      = fit( 0.100,  0.020, 0.106, 0.108, { e: 0.30, aper: 2.3 }); // Dandelion + froglets
const WALL      = fit(-0.060,  0.068, 0.168, 0.062, { e: 0.25, aper: 2.3 }); // Father Frog on garden wall
const WIDE_B    = fit( 0.010, -0.012, 0.150, 0.133, { e: 0.26, aper: 2.2 }); // Establishing / two-side Spread B
const ROOT_SH   = fit( 0.024, -0.012, 0.114, 0.140, { e: 0.29, aper: 2.3 }); // Boat caught on root in grass
const STEP      = fit( 0.006, -0.006, 0.142, 0.128, { e: 0.28, aper: 2.3 }); // Front step Father Frog + froglets + boat
const ALL_FIVE  = fit( 0.008, -0.006, 0.154, 0.128, { e: 0.27, aper: 2.2 }); // Warm wide finale of all five

// --- 0: Hook over cold open + book shut/open ---
shot(0, fit(-0.035, 0.042, 0.136, 0.125, { e: 0.25, aper: 2.3 }), 1);
shotK(CLOSE0 - .2, [
  [CLOSE0 - .2, fit(.02, -.02, .26, .15, { aper: 2.1 })],
  [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]],
  [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]],
  [OPEN1 + .2, OVER],
], .1);
shot(OPEN1 + .2, WIN, 1, 1.4);

// --- 1-5: Nell at 2nd-floor window, spoon floats past, drops shoe, tablecloth ---
shot(LN(1).start - .1, WIN, 1);

// --- 6-11: Glide wide across Spread A (crooked roof -> rain -> sheet of water -> floating things -> spoon) ---
shotM(LN(6).start - .2, [
  [LN(6).start - .2, fit(-0.075, -0.006, 0.160, 0.105, { e: 0.26 })],
  [LN(7).end,        fit(-0.065, -0.006, 0.165, 0.110, { e: 0.26 })],
  [LN(9).end,        WIDE_A],
]);
shot(LN(10).start - .1, WIDE_A, 1);
shot(LN(11).start - .1, SPOON_W, 1);

// --- 12-20: Launch boat -> Hang on! -> Millie waves away -> Mind waterfall -> Pot -> Circle ---
shot(LN(12).start - .4, BOAT, 1);
shot(LN(14).start - .1, BOAT_R, 1);
shot(LN(17).start - .1, POT, 1);
shot(LN(20).start - .1, BOAT, 1);

// --- 21-29: Apron string -> slack sail -> thought clouds -> paddling -> toward spoon ---
shot(LN(21).start - .2, BOAT, 1);
shot(LN(29).start - .1, BOAT_R, 1);

// --- 30-36: Reaches spoon -> Millie aboard -> tips -> levels -> spoon plink -> two-shot -> folds cloth ---
shot(LN(30).start - .1, BOAT_R, 1);
shot(LN(33).start - .1, POT, 1);
shot(LN(34).start - .1, BOAT_R, 1);

// --- PAGE TURN 1 -> Spread B (37-45): Grass + dots -> Dandelion -> Wall -> Echo bounce -> Hop away ---
shotK(T1.a + .1, [[T1.a + .1, OVER], [T1.b, OVER]], .45);
shot(T1.b + .1, WIDE_B, 1, 1.0);
shot(LN(38).start - .1, BOAT_B, 1);
shot(LN(40).start - .1, WIDE_B, 1);
shot(LN(42).start - .1, WIDE_B, 1);
shot(LN(43).start - .1, WIDE_B, 1);

// --- 46-53: Nell stands/waves -> shoe flies -> froglet catches -> Sit down -> Millie climbs mast & waves ---
shot(LN(46).start - .2, BOAT_B, 1);
shot(LN(47).start - .1, WIDE_B, 1);
shot(LN(48).start - .1, BOAT_B, 1);
shot(LN(52).start - .1, WIDE_B, 1);

// --- 54-63: Tremendous hop -> wave lifts boat -> caught on root -> spare shoe lever -> free! ---
shot(LN(54).start - .2, WIDE_B, 1);
shot(LN(55).start - .1, BOAT_B, 1);
shot(LN(56).start - .1, BOAT_B, 1);
shot(LN(58).start - .1, ROOT_SH, 1);
shot(LN(61).start - .1, ROOT_SH, 1);

// --- PAGE TURN 2 -> Spread A Drained (64-74): Follow shoe home -> gate/step -> cargo -> count-up -> green stone -> goodbye ---
shotK(T2.a + .1, [[T2.a + .1, OVER], [T2.b, OVER]], .45);
shot(T2.b + .1, WIDE_A, 1, 1.0);
shot(LN(66).start - .1, STEP, 1);
shot(LN(71).start - .1, BOAT_R, 1);
shot(LN(73).start - .2, ALL_FIVE, 1);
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
  const sh2 = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, set = new Set();
  S.updateMatrixWorld(true);
  for (const tt of [sh2.t + .05, (sh2.t + t1) / 2, t1 - .05]) {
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
const chap = (n, title, o = {}) => ({ t0: SEC(n) - 1.2, t1: SEC(n) + 2.0, rib: `Chapter ${n}`, title, big: 56, y: 118, ...o });
const SIGNS = [
  { t0: LN(0).start + .2, t1: LN(0).end - .6, rib: 'Look!', title: 'Who is riding the spoon?', big: 46, y: 118, col: '#ffd84f', ...PURP, x: 1540 },
  { ...chap(1, 'A Spoon Past the Window'), t0: OPEN0 + .2, t1: LN(1).start - .4, x: 760, big: 46 },
  { ...chap(2, 'Mind the Waterfall'), t0: LN(11).end + .2, t1: LN(12).start - .4 },
  { t0: LN(19).start - .05, t1: LN(19).end + .35, rib: 'Join in!', title: 'Faster than the current?', big: 54, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(3, 'Right Hand, Left Hand'), t0: LN(20).end + .2, t1: LN(21).start - .4 },
  { t0: LN(28).start, t1: LN(28).end + 1.3, rib: 'Join in!', title: 'Right hand, left hand!', big: 56, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(4, 'Plink Goes the Spoon'), t0: LN(29).end + .2, t1: LN(30).start - .4 },
  { ...chap(5, 'Two Blinking Dots'), t0: T1.b + .1, t1: LN(37).start + 1.5 },
  { ...chap(6, 'Sit Down, Captain!'), t0: LN(45).end + .2, t1: LN(46).start - .4 },
  { t0: LN(49).start - .05, t1: LN(49).end + .3, rib: 'Join in!', title: 'Wave without standing up?', big: 54, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(7, 'A Shoe for a Lever'), t0: LN(53).end + .2, t1: LN(54).start - .4 },
  { t0: LN(60).start - .05, t1: LN(60).end + .3, rib: 'Join in!', title: "What haven't they tried?", big: 54, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(8, 'Cargo on the Front Step'), t0: T2.b + .1, t1: LN(64).start + 1.5 },
  { ...chap(9, 'Smooth Green Stone'), t0: LN(69).end + .2, t1: LN(70).start - .3 },
];
const ACTIONS = [
  { t0: T.spoonPlink - .1, text: 'plink!', p: [640, 290], col: ['#e8f8ff', '#58c4ff'], d: 1.0, size: 108 },
  { t0: T.bumpRoot - .1,   text: 'bump!',  p: [1220, 290], col: ['#fff35a', '#ff6a38'], d: 1.1, size: 114 },
];

// ================= sound events (for mix.py — template types only, variants rotated & >= 30 s apart) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.2 });
// Dropped shoe (3), rain drips (8), floating things (10)
ev(T.dropShoe, 'tap');
[LN(8).start + .4, LN(8).start + 1.6, LN(8).start + 2.8].forEach(t => ev(t, 'plip'));
// Boat launch (12) + gentle water pours at waterfall (17-18) + circle creak (20)
ev(T.launchBoat + .2, 'splash');
ev(LN(17).start + .6, 'water', { d: 2.8 });
ev(T.turnCircle, 'creak', { d: 1.1 });
// Thought cloud pops (24, 25, 26)
[LN(24).start + .1, LN(25).start + .1, LN(26).start + .1].forEach(t => ev(t, 'pop'));
// Paddle strokes (27-29) rotated across row & wade
[T.paddle1, T.paddle2, T.paddleR, T.paddleL, T.paddleL + 1.1, LN(29).start + .4, LN(29).start + 1.3].forEach((t, i) => ev(t, i % 2 ? 'wade' : 'row'));
// Boat tips (31) + spoon plink (33)
ev(LN(31).start + .1, 'creak', { d: .8 });
ev(T.spoonPlink - .05, 'tink'); ev(T.spoonPlink + .15, 'plip');
// Page turn 1 (before 37)
ev(T1.a, 'fold', { d: .5 }); ev(T1.a + .45, 'page', { d: T1.b - T1.a - .7 });
// Tall grass rustle (37) + Father Frog hops along wall (45)
ev(LN(37).start + .2, 'rustle');
ev(T.frogHopAway, 'hop'); ev(T.frogHopAway + .55, 'hop');
// Frog voices (new croak / croak-small library sounds): froglets calling, Father Frog on the wall, the reunion, before his line
ev(LN(40).end + .1, 'croak-small'); ev(LN(42).start + .25, 'croak'); ev(LN(44).start + .3, 'croak-small');
ev(T.frogLand + .35, 'croak'); ev(T.frogLand + .8, 'croak-small'); ev(LN(68).end + .1, 'croak');
// Boat tips hard (47) + shoe flying arc + froglet catch
ev(T.boatTip47, 'creak', { d: .9 });
ev(T.shoeFly, 'whoosh');
ev(T.frogCatch, 'land');
// Climb mast (50) + tablecloth swish (52)
ev(T.climbMast, 'woodtap');
ev(LN(52).start + 1.2, 'swish');
// Tremendous hop (54) + land (55) + big wave (56) + bump on root (58) + pushed free (63)
ev(T.bigHop, 'boing');
ev(T.frogLand, 'land');
ev(T.waveLift, 'splash');
ev(T.bumpRoot, 'plonk');
ev(T.boatFree, 'plop');
// Page turn 2 (before 64)
ev(T2.a, 'fold', { d: .5 }); ev(T2.a + .45, 'page', { d: T2.b - T2.a - .7 });
// Draining gate water (65) + count-up pops (70) + green stone sparkle (71-72)
ev(LN(65).start + .4, 'water', { d: 2.5 });
[T.cu1, T.cu2, T.cu3, T.cu4].forEach(t => ev(t, 'pop'));
ev(LN(71).start + .5, 'sparkle', { d: 1.4 });
// Finale + book close (73-74)
ev(T.moral, 'sparkle', { d: 1.4 });
ev(T.moral + 1.6, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(74, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

PUFFS.push(
  [SHUT, 0, .03, .15, 2.4],
  [OPEN1 - .1, 0, 0, .14, 1.8],
  [T.frogLand, .052, .004, .104, .8],
  [SHUT2, 0, .004, .29, 1.6],
);
SPARK.push(
  [LN(71).start + .4, .064, .016, .152, 1.0],
  [T.moral, 0, .05, .14, 1.3],
  [WD(74, 'subscribe'), 0, .05, .2, 1.4],
);

// ================= thought cloud placement & render =================
const MEMCACHE = new Map();
function memAt(id, thinkerScreenX) {
  if (MEMCACHE.has(id)) return MEMCACHE.get(id);
  const cr = charRects();
  const cands = [[580, 290], [1460, 290], [560, 238], [1440, 238], [640, 340], [1400, 340], [960, 270]];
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

const VOICE_ONLY = new Set();

window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const trn = turningAt(t), SKYT = { 1: TEX.sky1, 2: TEX.sky2 }, spn = isSpreadB(t) ? 2 : 1;
  const gTex1 = isDrained(t) ? TEX.ground1d : TEX.ground1;
  const GRT = { 1: gTex1, 2: TEX.ground2 };
  book.groundMat.map = GRT[spn]; book.backMat.map = trn ? SKYT[trn.from] : SKYT[spn]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (trn) {
    const lf = book.leafFront.material, lb = book.leafBack.material;
    lf.map = lf.emissiveMap = trn.from === 1 ? TEX.ground1 : TEX.ground2;
    lb.map = lb.emissiveMap = SKYT[trn.to];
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

  const k1 = S1(t, .14), k2 = S2(t, .14);
  const vis1 = !isSpreadB(t) && k1 > .01, vis2 = isSpreadB(t) && k2 > .01;
  const up1 = m => { m.rotation.x = -(Math.PI / 2) * (1 - k1); m.scale.setScalar(Math.max(.01, k1)); };
  const up2 = m => { m.rotation.x = -(Math.PI / 2) * (1 - k2); m.scale.setScalar(Math.max(.01, k2)); };

  // --- Walnut boat group ---
  const b = boatState(t);
  boatGroup.visible = b.vis;
  if (b.vis) {
    boatGroup.position.set(b.x, b.y, b.z);
    boatGroup.rotation.set(-(Math.PI / 2) * (1 - b.k), b.ry, b.tilt);
    boatGroup.scale.setScalar(Math.max(.01, b.k));
    boatBackFullM.visible = b.sail !== 'slack';
    boatBackSlackM.visible = b.sail === 'slack';
    boatFrontM.visible = true;
  }

  // --- Silver spoon ---
  {
    const showSpoon = (t < CLOSE0 || t >= OPEN0) && !isSpreadB(t) && t < T1.a;
    const spPos = along(t, SPOON_KEYS);
    spoonM.visible = showSpoon && spPos.z > .05;
    if (spoonM.visible) {
      const spK = S1(t, .13);
      spoonM.position.set(spPos.x, spPos.y + Math.sin(q5(t) * 3.4) * .0016, spPos.z);
      spoonM.rotation.set(-(Math.PI / 2) * (1 - spK), 0, t >= T.spoonPlink - .3 ? -.25 : 0);
      spoonM.scale.setScalar(Math.max(.01, spK));
    }
  }

  // --- Nell's dropped shoe in upstairs room (lines 3-11) ---
  {
    const visShoeRoom = vis1 && t >= T.dropShoe && t < LN(12).start - .35;
    shoeFloorM.visible = visShoeRoom;
    if (visShoeRoom) {
      const dropU = ss(seg(t, T.dropShoe, T.dropShoe + .35));
      shoeFloorM.position.set(DH_X - .015, lerp(.076, .051, dropU), .0955);
      up1(shoeFloorM);
    }
  }

  // --- Boat cargo: spare shoe (12-63), slippers (50-63), green stone (64-74) ---
  {
    const showBoatShoe = b.vis && t >= LN(12).start - .35 && t < T.shoeFloatOff;
    boatShoeM.visible = showBoatShoe;
    if (showBoatShoe) {
      let dx = -.016, dy = .008, rotZ = 0;
      if (t >= T.shiftShoe && t < T1.a) {
        dx = lerp(-.016, .016, ss(seg(t, T.shiftShoe, T.shiftShoe + .45)));
      } else if (isSpreadB(t)) {
        // 58-63: at bottom of boat wedged against root; pops out at 63
        dx = t < T.boatFree ? .012 : lerp(.012, .055, seg(t, T.boatFree, T.shoeFloatOff + .4));
        dy = t < LN(62).start ? .004 : -.002;
        rotZ = t >= LN(62).start ? -.35 : 0;
      }
      const pt = boatLocalToStage(b, dx, dy, -.0025);
      boatShoeM.position.set(pt.x, pt.y, pt.z);
      boatShoeM.rotation.set(-(Math.PI / 2) * (1 - b.k), b.ry, b.tilt + rotZ);
      boatShoeM.scale.setScalar(Math.max(.01, b.k));
    }

    const showSlippers = b.vis && isSpreadB(t) && t >= T.slippersOff;
    boatSlippersM.visible = showSlippers;
    if (showSlippers) {
      const pt = boatLocalToStage(b, .014, .006, -.0012);
      boatSlippersM.position.set(pt.x, pt.y, pt.z);
      boatSlippersM.rotation.set(-(Math.PI / 2) * (1 - b.k), b.ry, b.tilt);
      boatSlippersM.scale.setScalar(Math.max(.01, b.k));
    }

    const showStone = b.vis && isDrained(t);
    boatStoneM.visible = showStone;
    if (showStone) {
      const dx = t < T.setStone ? .002 : lerp(.002, -.018, ss(seg(t, T.setStone, T.setStone + .5)));
      const pt = boatLocalToStage(b, dx, .005, -.0025);
      boatStoneM.position.set(pt.x, pt.y, pt.z);
      boatStoneM.rotation.set(-(Math.PI / 2) * (1 - b.k), b.ry, b.tilt);
      boatStoneM.scale.setScalar(Math.max(.01, b.k));
    }
  }

  // --- Flying shoe arc (47) & floating shoe home (63-64) ---
  {
    const fly = isSpreadB(t) && t >= T.shoeFly && t < T.frogCatch + .15;
    const flt = (isSpreadB(t) && t >= T.shoeFloatOff) || (isDrained(t) && t < LN(66).start);
    shoeArcM.visible = fly || flt;
    if (fly) {
      const u = seg(t, T.shoeFly, T.frogCatch);
      shoeArcM.position.set(lerp(b.x + .01, DAND_X - .014, u), .028 + Math.sin(u * Math.PI) * .065, .159);
      shoeArcM.rotation.set(0, 0, u * TAU);
      shoeArcM.scale.setScalar(k2);
    } else if (flt) {
      const x = isSpreadB(t) ? lerp(.045, .115, seg(t, T.shoeFloatOff, LN(63).end)) : lerp(.095, .025, seg(t, T2.b - .4, LN(65).start));
      shoeArcM.position.set(x, .002 + Math.sin(q5(t) * 4) * .0012, .159);
      shoeArcM.rotation.set(-(Math.PI / 2) * (1 - (isSpreadB(t) ? k2 : k1)), 0, 0);
      shoeArcM.scale.setScalar(isSpreadB(t) ? k2 : k1);
    }
  }

  // --- Cargo pile on front step (lines 66-74) ---
  cargoClothM.visible = isDrained(t) && vis1;
  cargoShoeM.visible = isDrained(t) && vis1;
  if (cargoClothM.visible) {
    cargoClothM.position.set(-.032, .002, .114); up1(cargoClothM);
    cargoShoeM.position.set(.034, .002, .117); up1(cargoShoeM);
  }

  // --- Stepped wave crest (56-57) ---
  {
    const showWave = vis2 && t >= LN(56).start - .2 && t <= LN(57).end + .2;
    waveCrestM.visible = showWave;
    if (showWave) {
      const upU = Math.sin(seg(t, LN(56).start, LN(57).end) * Math.PI);
      waveCrestM.position.set(lerp(-.045, .025, seg(t, LN(56).start, LN(57).end)), 0, .175);
      waveCrestM.rotation.set(-(Math.PI / 2) * (1 - k2), 0, 0);
      waveCrestM.scale.set(k2, Math.max(.05, k2 * (.3 + .9 * upU)), k2);
    }
  }

  // --- Stepped water surface strip across active spread ---
  {
    const wPhase = Math.floor(t * 5) % 4;
    const showW = (vis1 && !isDrained(t)) || vis2;
    const kw = isSpreadB(t) ? k2 : k1;
    waterFrames.forEach((m, i) => {
      m.visible = showW && i === wPhase;
      if (m.visible) {
        m.position.set(0, 0, .172);
        m.rotation.set(-(Math.PI / 2) * (1 - kw), 0, 0);
        m.scale.setScalar(Math.max(.01, kw));
      }
    });
  }

  // --- Stepped splash ripples (boat launch 12, paddling 27-29, spoon plink 33, wave 56, boat free 63) ---
  {
    const rPhase = Math.floor(t * 5) % 4;
    const paddling = t >= LN(27).start && t <= LN(29).end;
    const active = paddling || inLine(12, t) || (t >= T.spoonPlink - .1 && t <= LN(33).end + .2) || inLine(56, t) || (t >= T.boatFree && t <= LN(63).end);
    rippleFrames.forEach((m, i) => {
      m.visible = active && i === rPhase && (b.vis || vis1 || vis2);
      if (m.visible) {
        const rx = (t >= T.spoonPlink - .1 && t <= LN(33).end + .2) ? POT_X : b.x;
        const rz = (t >= T.spoonPlink - .1 && t <= LN(33).end + .2) ? POT_Z + .02 : b.z + .003;
        m.position.set(rx, .0016, rz);
      }
    });
  }

  // --- Stepped rain streaks on dollhouse stairs/pantry (lines 6-9) ---
  {
    const rainPhase = Math.floor(t * 6) % 4;
    const showRain = vis1 && t >= LN(6).start - .2 && t <= LN(9).end + .3;
    rainFrames.forEach((m, i) => {
      m.visible = showRain && i === rainPhase;
      if (m.visible) { m.position.set(DH_X - .022, .005, .0905); up1(m); }
    });
  }

  // --- Small floating items (line 10) ---
  {
    const showFloat = vis1 && t >= LN(9).start && t <= LN(11).start;
    const u = seg(t, LN(9).start, LN(11).start);
    [
      [floatButtonM,  lerp(-.02, .11, u), .132],
      [floatThimbleM, lerp(-.04, .09, u), .135],
      [floatLeafM,    lerp(.00, .13, u),  .138],
    ].forEach(([m, fx, fz], idx) => {
      m.visible = showFloat;
      if (showFloat) {
        m.position.set(fx, .002 + Math.sin(q5(t) * 3.5 + idx) * .0015, fz);
        up1(m);
      }
    });
  }

  // --- Two blinking yellow eye-dots behind grass (lines 37-39) ---
  {
    const showDots = vis2 && t < LN(40).start;
    const isBlink = t >= T.dotsBlink && t <= T.dotsBlink + .28;
    dotsOpenM.visible = showDots && !isBlink;
    dotsBlinkM.visible = showDots && isBlink;
    for (const m of [dotsOpenM, dotsBlinkM]) {
      if (m.visible) { m.position.set(DAND_X, .048 + Math.sin(q5(t) * 4) * .002, .127); up2(m); }
    }
  }

  // --- Characters ---
  const st = {
    nell: nellState(t),
    millie: millieState(t),
    fatherFrog: fatherFrogState(t),
    frogletOne: frogletState(0, t),
    frogletTwo: frogletState(1, t),
  };
  const order = [[nell, st.nell], [millie, st.millie], [fatherFrog, st.fatherFrog], [frogletOne, st.frogletOne], [frogletTwo, st.frogletTwo]];
  order.forEach(([c, s], i) => {
    c.root.visible = s.k > .002 && s.vis !== false;
    if (!c.root.visible) { shadows[i].visible = false; return; }
    c.pose(s.pose);
    c.root.position.set(s.x, s.y, s.z);
    c.root.rotation.set(-(Math.PI / 2) * (1 - s.k), s.ry || 0, s.rot || 0);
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
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b2 = toScreen(card.at(c[0] + r, c[1])); return a && b2 ? { c: a, r: Math.abs(b2[0] - a[0]) } : null; };
  if (nell.root.visible) an.NELL = face(nell, A.charFace(st.nell.pose, 'nell'), A.CHAR_PTS.r);
  if (millie.root.visible) an.MILLIE = face(millie, A.charFace(st.millie.pose, 'nell'), A.CHAR_PTS.r);
  if (fatherFrog.root.visible) an['FATHER FROG'] = face(fatherFrog, A.charFace(st.fatherFrog.pose, 'frog'), A.CHAR_PTS.r);
  if (frogletOne.root.visible && frogletTwo.root.visible) {
    const f1 = face(frogletOne, A.charFace(st.frogletOne.pose, 'froglet'), A.CHAR_PTS.r);
    const f2 = face(frogletTwo, A.charFace(st.frogletTwo.pose, 'froglet'), A.CHAR_PTS.r);
    if (f1 && f2) an.FROGLETS = { c: [(f1.c[0] + f2.c[0]) / 2, Math.min(f1.c[1], f2.c[1])], r: Math.max(f1.r, f2.r) + 24 };
  }

  // Thought clouds (lines 24, 25, 26)
  const memSpecs = [
    [24, T.dropShoe ? LN(24).start + .8 : LN(24).start + .5, LN(24).end - .1, memFloppyShoe, an.NELL],
    [25, LN(25).start + .1, LN(25).end - .1, memSpoonPaddle, an.NELL],
    [26, LN(26).start + .1, LN(26).end - .1, memBathSoap, an.NELL],
  ];
  const memory = memSpecs.map(([id, t0, t1, img, th]) => {
    const active = t >= t0 - .05 && t <= t1 + .45;
    const at = active ? memAt(id, th?.c[0]) : [580, 290];
    const dir = th && at[0] > th.c[0] ? -1 : 1;
    return { t0, t1, at, img, s: .9, puffs: [[dir * 260, 175, 22], [dir * 315, 220, 15]] };
  });

  // Apron string pointer highlight (line 21)
  const ptrSpec = inLine(21, t, .1, .2) && nell.root.visible ? {
    t0: T.pointString - .1, t1: LN(21).end + .1,
    at: () => toScreen(nell.at(585, 760)), label: '',
  } : null;

  // Echo arcs (line 44)
  const echoSpec = inLine(44, t, .1, .2) && frogletOne.root.visible ? {
    t0: T.soundBounce - .2, t1: LN(44).end - .1,
    from: () => toScreen(frogletOne.at(480, 460)),
  } : null;

  // Count-up row (line 70)
  const cuSpec = inLine(70, t, .1, .7) ? {
    t0: LN(70).start, t1: LN(70).end + .6,
    items: [
      { t: T.cu1, img: cuSpoon, label: '1 Spoon' },
      { t: T.cu2, img: cuCloth, label: '1 Tablecloth' },
      { t: T.cu3, img: cuShoes, label: '2 Shoes' },
      { t: T.cu4, img: cuSlippers, label: '4 Slippers' },
    ],
  } : null;

  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, {
    TL, an, DUR, signs: SIGNS, actions: ACTIONS,
    shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t,
    chars: charRects(), memory, rings: null,
    echoes: echoSpec, pointer: ptrSpec, countup: cuSpec,
    sub: { t0: WD(74, 'subscribe') - .1, y: 870 },
  });
};

const PARTS = new Map([
  [nell,       [[160, 140, 800, 995]]],
  [millie,     [[160, 140, 800, 995]]],
  [fatherFrog, [[160, 120, 800, 995]]],
  [frogletOne, [[160, 120, 800, 995]]],
  [frogletTwo, [[160, 120, 800, 995]]],
]);
const NAMES = new Map([
  [nell, 'Nell'], [millie, 'Millie'], [fatherFrog, 'Father Frog'], [frogletOne, 'Froglet One'], [frogletTwo, 'Froglet Two'],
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
const SPKNAME = { NELL: 'Nell', MILLIE: 'Millie', 'FATHER FROG': 'Father Frog', FROGLETS: 'Froglet One' };
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);

const ZQA = [
  ...[...NAMES].map(([c, n]) => [n, c.root]),
  ['boatBackFull', boatBackFullM], ['boatBackSlack', boatBackSlackM], ['boatFront', boatFrontM],
  ['spoon', spoonM], ['shoeFloor', shoeFloorM], ['boatShoe', boatShoeM], ['boatSlippers', boatSlippersM],
  ['boatStone', boatStoneM], ['shoeArc', shoeArcM], ['cargoCloth', cargoClothM], ['cargoShoe', cargoShoeM],
  ['waveCrest', waveCrestM],
  ...POPS.map((r, i) => [`pop#${i}`, r.g]),
];
const _bx = new THREE.Box3(), _v = new THREE.Vector3(), _zv = new THREE.Vector3();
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
    for (const c of cr) for (const x of tr) { if ((gliding || bookT) && x.k === 'subtitle') continue; if (x.k === 'bubble' && SPKNAME[x.id] === c.who && x.r[3] < c.r[1] + .3 * (c.r[3] - c.r[1])) continue; const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]); }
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
    { const zs = ZQA.filter(([, o]) => o.visible && (!o.parent || o.parent.visible !== false)).map(([nm, o]) => ({ nm, z: o.getWorldPosition(_zv).z, r: screenBox(o) })).filter(q => q.r);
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
const STATES = [[nell, nellState], [millie, millieState], [fatherFrog, fatherFrogState], [frogletOne, t => frogletState(0, t)], [frogletTwo, t => frogletState(1, t)]];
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
  const PROPB = { boat: lbox(boatFrontM), spoon: lbox(spoonM) };
  const propPts = (b2, x, y, z) => [W3(x + b2.min.x, y + b2.min.y, z), W3(x + b2.max.x, y + b2.min.y, z), W3(x + b2.min.x, y + b2.max.y, z), W3(x + b2.max.x, y + b2.max.y, z)];
  const items = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0];
      out.push({ pts: [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)), card: [[0, 0], [card.cw, 0], [0, card.ch], [card.cw, card.ch]].map(([px, py]) => cornerOf(card, st, px, py)) });
    }
    const b2 = boatState(t);
    if (b2.vis) { const p = propPts(PROPB.boat, b2.x, b2.y, b2.z); out.push({ pts: p, card: p, prop: 1 }); }
    if (!isSpreadB(t)) { const sp = along(t, SPOON_KEYS); const p = propPts(PROPB.spoon, sp.x, sp.y, sp.z); out.push({ pts: p, card: p, prop: 1 }); }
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
    const sh2 = SHOTS[i]; if (!sh2.plain) continue;
    const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, ts = [sh2.t + .12, (sh2.t + t1) / 2, t1 - .12].filter(t => t > sh2.t);
    if (!ts.length) continue;
    const k0 = sh2.keys[0][1], k1 = sh2.keys[sh2.keys.length - 1][1];
    if (!bad(k0, ts.slice(0, 2)) && !bad(k1, ts.slice(1))) continue;
    let best = null;
    for (const f of [1.06, 1.12, 1.2, 1.3, .94, 1.42, .88, 1.56, 1.72, 1.9]) { const a = scaleK(k0, f), b2 = scaleK(k1, f); if (!bad(a, ts.slice(0, 2)) && !bad(b2, ts.slice(1))) { best = [a, b2]; break; } }
    if (best) { sh2.keys[0][1] = best[0]; sh2.keys[sh2.keys.length - 1][1] = best[1]; sh2.f = track(sh2.keys); fixed++; }
  }
  FGH.clear(); window.AUTOFIXED = fixed;
  FRAMEQA = { bad, visOf, boxes, items };
}
let FRAMEQA = null;
autoFrame();

// ================= every held shot full screen on the page =================
const LENS = 22, PAGE_M = .006, PAGE_PTS = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [0, -1], [-1, 0], [1, 0]];
function offPage(k, m = PAGE_M) {
  let fx = k[3] - k[0], fy = k[4] - k[1], fz = k[5] - k[2]; const fl = Math.hypot(fx, fy, fz); fx /= fl; fy /= fl; fz /= fl;
  let rx = -fz, rz = fx; const rl = Math.hypot(rx, rz); rx /= rl; rz /= rl;
  const ux = -rz * fy, uy = rz * fx - rx * fz, uz = rx * fy;
  const th = Math.tan(k[6] * Math.PI / 360), tw = th * W / H; let worst = 0;
  for (const [u, v] of PAGE_PTS) {
    const dx = fx + rx * u * tw + ux * v * th, dy = fy + uy * v * th, dz = fz + rz * u * tw + uz * v * th;
    let off = 1;
    const sg = dy < 0 ? (PG - k[1]) / dy : -1, gz2 = k[2] + dz * sg, gx2 = k[0] + dx * sg;
    if (sg > 0 && gz2 >= 0) off = Math.max(0, Math.abs(gx2) - (BW / 2 - m), gz2 - (BD - m));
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
    const a = pv.keys[pv.keys.length - 1][1], b2 = s.keys[0][1];
    const fa = Math.hypot(a[0] - a[3], a[1] - a[4], a[2] - a[5]), fb = Math.hypot(b2[0] - b2[3], b2[1] - b2[4], b2[2] - b2[5]);
    const hgt = Math.min(fa, fb) * 2 * Math.tan(15 * Math.PI / 180), far = Math.hypot(a[3] - b2[3], a[4] - b2[4]);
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
