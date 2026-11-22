// The Little Elephant Who Followed Mum's Footprints — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Same engine and grammar as Story 10 v2 (popup/lion): every time comes from timeline.json (the voiceover moved to film time by
// engine/timeline.py), so a new voiceover re-syncs the picture. ?res=2 renders 3840x2160 (4K); default 1920x1080 for checks.
// Spreads: 1 the footprint meadow (pots, cook's fire, reeds) · 2 the puddle and the mint crossing · 3 the riverbank (Mum, branch,
// nest) · 4 the meadow again at sunset (spread 1's pop-ups, Pip's little tracks). Sets follow the user's scene refs (Scenes/).
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track } from '../engine/lib.js';
import * as P from '../engine/props.js';
import { cv, GRAIN, setRes } from '../engine/paper.js';
import { makeBook, coverCanvases, texOf, BW, BD, PG } from '../engine/book.js';
import { cutMesh, particles, blobShadow, thread } from '../engine/cutmesh.js';
import { makePost } from '../engine/post.js';
import * as A from './art.js';
import * as HUD from './hud.js';

const Q = new URLSearchParams(location.search), RQ = +(Q.get('res') || 1);
setRes(RQ);
const W = 1920, H = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(1); renderer.setSize(W * RQ, H * RQ, false); renderer.domElement.style.width = W + 'px'; renderer.domElement.style.height = H + 'px';
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ovC = document.getElementById('ov'); ovC.width = W * RQ; ovC.height = H * RQ; ovC.style.width = W + 'px'; ovC.style.height = H + 'px';
const OX = ovC.getContext('2d');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .003, 30);
const post = makePost(renderer, scene, cam, W * RQ, H * RQ);

// ================= timing =================
await Promise.all(['500 40px Fredoka', '600 40px Fredoka', '700 40px Fredoka', '40px "Lilita One"'].map(f => document.fonts.load(f, 'Aa')));
const TL = await (await fetch('timeline.json')).json();
const LN = id => TL.lines.find(l => l.id === id);
const WD = (id, w, k = 0) => { const ws = LN(id).words.filter(x => x.w.toLowerCase().replace(/[^a-z']/g, '').startsWith(w)); if (!ws[k]) throw new Error(`word "${w}"#${k} not in line ${id}`); return ws[k].s; };
const DUR = TL.duration;
const talking = (id, t) => { const l = LN(id); if (t < l.start || t > l.end) return 0; for (const w of l.words) if (t >= w.s - .02 && t <= w.e) { const k = (t - w.s) / Math.max(.08, w.e - w.s); return Math.round((.35 + .65 * Math.abs(Math.sin(k * Math.PI * Math.max(1, Math.round((w.e - w.s) / .16))))) * 3) / 3; } return 0; };
const talkOf = sp => { const ids = TL.lines.filter(l => l.speaker === sp).map(l => l.id); return t => { for (const id of ids) { const v = talking(id, t); if (v) return v; } return 0; }; };
const pipTalk = talkOf('PIP'), mumTalk = talkOf('MUM'), tortTalk = talkOf('TORTOISE');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;

// book: cold open on the meadow → the book shuts on its cover → reopens; page turns between spreads; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const TA = turn(LN(34).end + .25, 1, 2), TB = turn(LN(52).end + .3, 2, 3), TC = turn(LN(85).end + .3, 3, 4);
const TURNS = [TA, TB, TC];
const END0 = WD(94, 'if') + .2, SHUT2a = WD(94, 'ask'), SHUT2 = SHUT2a + 1.3;
const SEG = { 1: [[-100, CLOSE0]], 2: [], 3: [] };
{ let cur = 1, rise = RISE0; for (const tr of TURNS) { SEG[cur].push([rise, tr.a]); cur = tr.to === 4 ? 1 : tr.to; rise = tr.b - .6; } SEG[cur].push([rise, END0]); }
const spreadAt = t => { let s = 1; for (const tr of TURNS) if (t >= tr.a + .45) s = tr.to; return s; };
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[sp]) { const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7), dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45)); k = Math.max(k, Math.min(up, dn)); }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z), S2 = (t, z = .15) => spreadK(2, t, z), S3 = (t, z = .15) => spreadK(3, t, z);

// ================= the room (same desk as Story 10) =================
const hdr = await new RGBELoader().loadAsync('../assets/lythwood_lounge_2k.hdr'); hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.background = hdr; scene.backgroundBlurriness = .22;
scene.backgroundRotation.set(0, 2.3, 0); scene.environmentRotation.set(0, 2.3, 0);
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
for (const [col, x, z, r] of [['#3fb6a8', -.1, .5, .5], ['#ffd23f', .3, .44, -.4]]) {
  const g = new THREE.Group(), m = (geo, c) => new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: .5 }));
  const body = m(new THREE.CylinderGeometry(.0038, .0038, .15, 6), col), wood = m(new THREE.CylinderGeometry(.0038, .0008, .018, 6), '#e8c79a'), lead = m(new THREE.CylinderGeometry(.0008, .0001, .004, 6), '#333');
  wood.position.y = .084; lead.position.y = .095; g.add(body, wood, lead); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); g.rotation.set(0, r, Math.PI / 2); g.position.set(x, .0038, z); scene.add(g);
}

// ================= the book =================
const cover = coverCanvases((x, cx, cy, r) => {
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#8fd4ff'); g.addColorStop(.55, '#d9f4ff'); g.addColorStop(.56, '#9fdc6e'); g.addColorStop(1, '#7cc453');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .1, r);
}, { cloth: '#1f7a63', gold: '#ffd84f', tx: .675, lines: [['The Little Elephant', '112px "Lilita One"', .3], ['Who Followed', '124px "Lilita One"', .47], ['Mum’s Footprints', '122px "Lilita One"', .64], ['a Cucu Adventures pop-up book', '600 50px Fredoka', .8]] });   // title clear of the round picture (ends at x ≈ 854 of 2048)
const book = makeBook(cover, '#1f7a63'); scene.add(book.root);
const S = book.stage, K = book.sky;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const dots = (x, seed, n, cols, z0 = 0, z1 = 1) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(R() * PW, PH * (z0 + R() * (z1 - z0)), (5 + R() * 6) * RQ, 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); } };
const stripes = (x, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a / 2})`; x.fillRect(0, PH * i / n, PW, PH / n); } };
const mountains = (x, seed, col, base, amp, n = 5) => { const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4); x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base); } x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill(); };
const blobOn = (x, cx, cz, rx, rz, col, seed) => { const R = mulberry(seed); x.beginPath(); for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, k = 1 + (R() - .5) * .25; x.lineTo(gx(cx) + Math.cos(a) * mx(rx) * k, gz(cz) + Math.sin(a) * mz(rz) * k); } x.closePath(); x.fillStyle = col; x.fill(); };
// a giant print pressed into the mud: rim, hollow, wet glint, three toenail crescents at the toe end (ang 0 = toes away from us)
function printOn(x, cx, cz, rx, rz, ang = 0, o = {}) {
  const RX = mx(rx), RY = mz(rz); x.save(); x.translate(gx(cx), gz(cz)); x.rotate(ang);
  const sc = o.small ? .5 : 1;
  x.beginPath(); x.ellipse(0, -RY * .12, RX * 1.2, RY * 1.42, 0, 0, TAU); x.fillStyle = o.rim || '#ecc48c'; x.fill();
  x.beginPath(); x.ellipse(0, 0, RX, RY, 0, 0, TAU); x.fillStyle = '#6e4628'; x.fill();
  x.beginPath(); x.ellipse(0, RY * .14, RX * .9, RY * .8, 0, 0, TAU); x.fillStyle = o.mud || '#87593a'; x.fill();
  if (!o.small) { x.beginPath(); x.ellipse(RX * .2, RY * .3, RX * .42, RY * .26, -.2, 0, TAU); x.fillStyle = 'rgba(160,215,245,.55)'; x.fill(); x.beginPath(); x.ellipse(RX * .1, RY * .24, RX * .18, RY * .07, -.2, 0, TAU); x.fillStyle = 'rgba(255,255,255,.5)'; x.fill(); }
  x.save(); x.scale(1, RY / RX); A.crescents(x, 0, -RX * 1.13, RX * .34 * (o.small ? 1.1 : 1), '#2e1a0c'); x.restore();
  x.restore(); void sc;
}
const potRing = (x, cx, cz, r) => { x.beginPath(); x.ellipse(gx(cx), gz(cz), mx(r), mz(r * .75), 0, 0, TAU); x.lineWidth = 14 * RQ; x.strokeStyle = '#6e4628'; x.stroke(); x.lineWidth = 5 * RQ; x.strokeStyle = '#c9965e'; x.stroke(); };
const dragLines = (x, pts, col = '#6e4628') => { for (const off of [-.008, .008]) { x.beginPath(); pts.forEach(([px, pz], i) => i ? x.lineTo(gx(px), gz(pz + off)) : x.moveTo(gx(px), gz(pz + off))); x.lineWidth = 9 * RQ; x.strokeStyle = col; x.lineCap = 'round'; x.stroke(); x.lineWidth = 3 * RQ; x.strokeStyle = '#d7a46c'; x.stroke(); } };
// the meadow: hero print in front, Mum's trail back to the fork, round pot rings to the left, drag marks + prints to the right
const PRINT = { x: -.005, z: .205, rx: .034, rz: .022 }, FORK = { x: .0, z: .12 };
const TRAIL_R = [[.045, .108], [.085, .102], [.125, .097], [.165, .093], [.2, .09]];
function meadowGround(x, sunset) {
  grad(x, sunset ? [[0, '#a6c95a'], [1, '#b9d46a']] : [[0, '#8fd06a'], [1, '#a6dc7a']]); stripes(x, 10, .05);
  for (const [cx, cz, rx, rz, s] of [[.0, .17, .07, .07, 1], [-.07, .125, .07, .03, 2], [.1, .1, .12, .03, 3], [.0, .12, .04, .03, 4]]) blobOn(x, cx, cz, rx, rz, sunset ? '#c99a62' : '#d6a66c', s);
  dots(x, 5, 150, sunset ? ['#ffd6a0', '#ff9ec1', '#fff'] : ['#ffffff', '#ffe066', '#ff9ec1', '#ff6b6b'], .55, 1);
  for (const [i, [px, pz]] of [[-.035, .118], [-.065, .123], [-.093, .129]].entries()) potRing(x, px, pz, .009 - i * .0003);
  dragLines(x, [[FORK.x + .03, FORK.z - .004], ...TRAIL_R.slice(1).map(([a, b]) => [a, b + .013])]);
  TRAIL_R.forEach(([px, pz]) => printOn(x, px, pz - .005, .016, .01, Math.PI / 2));
  // Mum's trail into the meadow, drawn far to near so no rim covers a toe end
  printOn(x, -.002, .121, .015, .0095); printOn(x, .014, .147, .021, .0125); printOn(x, PRINT.x, PRINT.z, PRINT.rx, PRINT.rz);
  if (sunset) {   // Pip's little prints, the way home (and a loop round the big print)
    for (let i = 0; i < 9; i++) { const u = i / 8, px = lerp(.2, .0, u), pz = .104 + Math.sin(i) * .002; printOn(x, px, pz, .007, .005, -Math.PI / 2, { small: true }); }
    for (let i = 0; i < 7; i++) { const a = -.6 + i * .55, px = PRINT.x + Math.cos(a) * .05, pz = PRINT.z + Math.sin(a) * .04; printOn(x, px, pz, .007, .005, a + Math.PI, { small: true }); }
  }
}
// the crossing: mud in front, a wide still puddle holding an upside-down sky, dry stones beyond, the stream at the back
const PUD = { x: .0, z: .148, rx: .145, rz: .052 };
function puddleGround(x) {
  grad(x, [[0, '#d9c99a'], [.35, '#cdbb88'], [.6, '#a77b4f'], [1, '#9a6e44']]);
  const R = mulberry(13); for (let i = 0; i < 160; i++) { const px = R() * PW, pz = PH * R() * .32; x.beginPath(); x.ellipse(px, pz, (6 + R() * 12) * RQ, (4 + R() * 7) * RQ, 0, 0, TAU); x.fillStyle = ['#b8b2a8', '#d8d2c6', '#a8a196'][i % 3]; x.fill(); }
  x.fillStyle = '#5cbcd8'; x.fillRect(0, 0, PW, gz(.045)); x.fillStyle = 'rgba(255,255,255,.5)'; for (let i = 0; i < 18; i++) { x.fillRect(R() * PW, R() * gz(.04), 60 * RQ, 4 * RQ); }
  x.save(); x.beginPath(); x.ellipse(gx(PUD.x), gz(PUD.z), mx(PUD.rx) * 1.06, mz(PUD.rz) * 1.2, 0, 0, TAU); x.fillStyle = '#8a6440'; x.fill();
  x.beginPath(); x.ellipse(gx(PUD.x), gz(PUD.z), mx(PUD.rx), mz(PUD.rz), 0, 0, TAU); x.clip();
  const g = x.createLinearGradient(0, gz(PUD.z - PUD.rz), 0, gz(PUD.z + PUD.rz)); g.addColorStop(0, '#d9f4ff'); g.addColorStop(.5, '#9fdcff'); g.addColorStop(1, '#5fb6ef'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
  for (let i = 0; i < 6; i++) { const cx = gx(-.12 + i * .05), cz = gz(PUD.z + (i % 2 ? .02 : -.01)), w = mx(.03); x.fillStyle = 'rgba(255,255,255,.85)'; for (let k = 0; k < 4; k++) { x.beginPath(); x.ellipse(cx + (k - 1.5) * w * .4, cz + Math.sin(k) * w * .1, w * .35, w * .16, 0, 0, TAU); x.fill(); } }
  x.restore();
  for (const [cx, cz] of [[-.17, .215], [.18, .2], [-.12, .25]]) blobOn(x, cx, cz, .03, .012, '#7a5234', cx * 100);
  dots(x, 21, 60, ['#ffd23f', '#fff', '#ff9ec1'], .75, 1);
}
// the riverbank: bright grass on the left, a turquoise river on the right
function bankGround(x) {
  grad(x, [[0, '#8fd06a'], [1, '#a2dc72']]); stripes(x, 10, .05);
  x.beginPath(); x.moveTo(gx(.1), 0); x.bezierCurveTo(gx(.07), gz(.1), gx(.13), gz(.18), gx(.09), PH); x.lineTo(PW, PH); x.lineTo(PW, 0); x.closePath(); x.fillStyle = '#f0dca0'; x.fill();
  x.beginPath(); x.moveTo(gx(.115), 0); x.bezierCurveTo(gx(.085), gz(.1), gx(.145), gz(.18), gx(.105), PH); x.lineTo(PW, PH); x.lineTo(PW, 0); x.closePath();
  const g = x.createLinearGradient(gx(.1), 0, PW, 0); g.addColorStop(0, '#6fe0d4'); g.addColorStop(1, '#2fb8c8'); x.fillStyle = g; x.fill();
  const R = mulberry(31); x.strokeStyle = 'rgba(255,255,255,.75)'; x.lineWidth = 6 * RQ; x.lineCap = 'round'; for (let i = 0; i < 40; i++) { const px = gx(.13 + R() * .09), pz = R() * PH; x.beginPath(); x.moveTo(px, pz); x.quadraticCurveTo(px + 20 * RQ, pz - 8 * RQ, px + 44 * RQ, pz); x.stroke(); }
  dots(x, 9, 120, ['#ffffff', '#ffd23f', '#b58cff', '#ff7aa8'], .5, 1);
}
const TEX = {
  sky1: page(x => { grad(x, [[0, '#56b8f0'], [.6, '#bfe9fb'], [1, '#eaf9e6']]); clouds2d(x, 3, 'rgba(255,248,230,.85)', 6, .08, .35); mountains(x, 4, '#7fb8d8', .78, .2, 5); mountains(x, 5, '#6fc08a', .9, .12, 7); }),
  ground1: page(x => meadowGround(x, false)),
  sky2: page(x => { grad(x, [[0, '#7fd8f0'], [.6, '#d4f6f0'], [1, '#fff6d8']]); clouds2d(x, 7, 'rgba(255,255,255,.8)', 5, .1, .4); mountains(x, 8, '#8fcfc0', .8, .22, 4); mountains(x, 9, '#7cc89a', .92, .1, 6); }),
  ground2: page(x => puddleGround(x)),
  sky3: page(x => { grad(x, [[0, '#4fb0f2'], [.55, '#a9e2ff'], [1, '#e8fbe6']]); clouds2d(x, 11, 'rgba(255,255,255,.9)', 6, .08, .38); mountains(x, 12, '#6fbf9a', .82, .2, 4); }),
  ground3: page(x => bankGround(x)),
  sunset: page(x => { grad(x, [[0, '#ff8fa3'], [.45, '#ffb36b'], [.8, '#ffe08a'], [1, '#fff1c4']]); clouds2d(x, 8, 'rgba(255,214,230,.75)'); mountains(x, 4, '#c98aa8', .78, .2, 5); mountains(x, 5, '#a8b86a', .9, .12, 7); }),
  ground4: page(x => meadowGround(x, true)),
};
const SKY = { 1: TEX.sky1, 2: TEX.sky2, 3: TEX.sky3, 4: TEX.sunset }, GROUND = { 1: TEX.ground1, 2: TEX.ground2, 3: TEX.ground3, 4: TEX.ground4 };

// ================= pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? (z >= .155 && item.h < .045), box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] }; POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };
// --- spread 1 (and 4): the footprint meadow ---
popper(1, P.hill(.27, .07, '#a6dc8a', '#86c56c', 11, { bumps: 3 }), -.11, 0, .012);
popper(1, P.hill(.27, .075, '#9ad680', '#7bbd62', 12, { bumps: 3 }), .11, 0, .0145);
popper(1, A.leafyTree(.21, 3), -.18, 0, .058, { sway: .006 });
popper(1, A.leafyTree(.19, 4), .185, 0, .061, { sway: .006 });
popper(1, A.reeds(.06, 5), .1, 0, .048, { sway: .03 }); popper(1, A.reeds(.05, 6), .145, 0, .0535, { sway: .03 }); popper(1, A.reeds(.045, 7), .06, 0, .045, { sway: .03 });
popper(1, A.potUp(.034, 1), -.172, 0, .078);
popper(1, A.basket(.03), -.198, 0, .094);
const POTS = [-.195, -.168, -.14, -.112].map((x, i) => popper(1, A.potDown(.022, i), x, 0, .128 + i * .0028));
const LIFT_POT = POTS[2];
popper(1, A.hibiscus(.07, .05, 8), -.19, 0, .25, { fg: true }); popper(1, A.hibiscus(.06, .045, 9), .195, 0, .257, { fg: true });
for (const [x, z, s] of [[-.13, .272, 1], [.07, .278, 2], [.15, .224, 3], [-.06, .283, 4], [.12, .265, 5]]) popper(1, A.tuft(.012, s), x, 0, z, { sway: .05 });
popper(1, A.stone(.024, 1), .165, 0, .178); popper(1, A.stone(.018, 2), -.2, 0, .175);
{ const R0 = mulberry(90); for (const [x, z] of [[-.16, .21], [-.1, .27], [.03, .29], [.1, .285], [.205, .22], [-.205, .28]]) popper(1, P.flower(.012 + R0() * .006, ['#ff7aa8', '#ffd23f', '#ffffff', '#ff5a5a'][(R0() * 4) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }
// --- spread 2: the puddle and the mint crossing ---
popper(2, P.hill(.27, .065, '#9fe0cc', '#7cc8b0', 41, { bumps: 3 }), -.11, 0, .012);
popper(2, P.hill(.27, .07, '#8fd8c0', '#6cc0a6', 42, { bumps: 3 }), .11, 0, .0145);
popper(2, A.wave(.44, .014, 1), 0, 0, .028, { dir: 1 }); popper(2, A.wave(.44, .012, 2), 0, 0, .038, { dir: 1 });
popper(2, A.stone(.02, 3, '#c9ced8', '#9aa3b0'), .13, 0, .041); popper(2, A.stone(.017, 4, '#c9ced8', '#9aa3b0'), .158, 0, .0425);
popper(2, A.leafyTree(.18, 21, { cols: ['#2f9a6a', '#4fbf88', '#8fe0a0', '#c7e86a'] }), -.185, 0, .052, { sway: .006 });
popper(2, A.stone(.03, 5), -.15, 0, .07); popper(2, A.stone(.022, 6), -.015, 0, .079); popper(2, A.stone(.02, 7), .185, 0, .083);
const MINT_S = { x: -.07, z: .068 }, MINT_B = { x: .07, z: .0705 };
popper(2, A.mintPatch(.034, false, 5), MINT_S.x, 0, MINT_S.z, { sway: .02 });
popper(2, A.mintPatch(.034, true, 6), MINT_B.x, 0, MINT_B.z, { sway: .015 });
popper(2, A.reeds(.045, 23), -.2, 0, .195, { sway: .03, fg: false }); popper(2, A.tuft(.012, 24), .2, 0, .24, { sway: .05 });
for (const [x, z, s] of [[-.12, .275, 25], [.05, .282, 26], [.16, .27, 27]]) popper(2, A.tuft(.011, s, '#7cc84c'), x, 0, z, { sway: .05 });
// --- spread 3: the riverbank ---
popper(3, P.hill(.27, .07, '#a6dc8a', '#86c56c', 61, { bumps: 3 }), -.11, 0, .012);
popper(3, P.hill(.27, .065, '#8fd0a8', '#6fb88a', 62, { bumps: 2 }), .11, 0, .0145);
popper(3, A.leafyTree(.24, 13), -.165, 0, .05, { sway: .005 });
popper(3, P.bush(.07, .032, '#4fae4c', '#3a8a3a', 63, '#ff6fa0'), -.2, 0, .1);
popper(3, A.wave(.12, .012, 3), .165, 0, .07, { dir: 1 }); popper(3, A.wave(.11, .011, 4), .17, 0, .12, { dir: 1 }); popper(3, A.wave(.1, .011, 5), .175, 0, .2, { dir: 1, fg: false });
popper(3, A.stone(.022, 8, '#c9ced8', '#9aa3b0'), .2, 0, .158);
popper(3, A.mintPatch(.03, false, 9), -.085, 0, .262, { sway: .02, fg: true });
popper(3, A.hibiscus(.05, .04, 10), -.2, 0, .255, { fg: true });
{ const R0 = mulberry(40); for (const [x, z] of [[-.15, .275], [-.04, .285], [.02, .28], [-.2, .2]]) popper(3, P.flower(.012 + R0() * .006, ['#b58cff', '#ff7aa8', '#ffd23f'][(R0() * 3) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }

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
  return { root, body, hm, cw, ch, canvas: c,
    pose(p) { const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 24) / 24 : v); if (k === key) return; key = k; draw(c.getContext('2d'), p); t.needsUpdate = true; },
    at(px, py) { return new THREE.Vector3((px - ax * cw) * (hm / ch), (ay * ch - py) * (hm / ch), .001).applyMatrix4(body.matrixWorld); } };
}
const pip = dynCard(A.PIP.W, A.PIP.H, .062 * A.PIP.H / A.PIP.BH, A.PIP.AX, A.PIP.G / A.PIP.H, A.drawPip);
const mum = dynCard(A.MUM.W, A.MUM.H, .105 * A.MUM.H / A.MUM.BH, A.MUM.AX, A.MUM.G / A.MUM.H, A.drawMum);
const tort = dynCard(A.TORT.W, A.TORT.H, .03, .5, A.TORT.G / A.TORT.H, A.drawTortoise);
const cook = dynCard(A.HIPPO.W, A.HIPPO.H, .078 * A.HIPPO.H / A.HIPPO.BH, .5, A.HIPPO.G / A.HIPPO.H, A.drawHippo);
const duck = dynCard(A.DUCK.W, A.DUCK.H, .034, .5, A.DUCK.G / A.DUCK.H, A.drawDuck);
const dlings = [.017, .016, .0145].map(h => dynCard(A.DUCKLING.W, A.DUCKLING.H, h, .5, A.DUCKLING.G / A.DUCKLING.H, A.drawDuckling));
const rubLeaf = dynCard(A.LEAF.W, A.LEAF.H, .03, .5, .5, A.drawRubLeaf);
for (const c of [pip, mum, tort, cook, duck, ...dlings, rubLeaf]) S.add(c.root);
const shP = blobShadow(.026, .38), shM = blobShadow(.045, .38), shT = blobShadow(.016, .38), shC = blobShadow(.026, .38), shD = blobShadow(.012, .38); S.add(shP, shM, shT, shC, shD);
// small props that move
const ring = new THREE.Group(); ring.add(cutMesh(A.ringMark(.026), { shadow: false })); ring.rotation.x = -Math.PI / 2; S.add(ring);
const pebbles = [0, 1, 2].map(i => { const m = cutMesh(A.pebble(.0042, i)); S.add(m); return m; });
const notes = [0, 1, 2].map(i => { const m = cutMesh(A.note(.028, ['#ffd23f', '#ff9a5a', '#ffd23f'][i])); S.add(m); return m; });
const floatLeaf = cutMesh(A.mintLeaf(.012)); S.add(floatLeaf);
const clay = cutMesh(A.clayStrip(.03)); S.add(clay);
const branchG = new THREE.Group(); S.add(branchG);
const BR_LEN = .165, branchItem = A.branchLong(BR_LEN), branchM = cutMesh(branchItem); branchG.add(branchM);
const nestM = cutMesh(A.nest(.034)); branchG.add(nestM);
const fork = new THREE.Group(); { const m = cutMesh(A.forkStick(.056)); fork.add(m); S.add(fork); }
const carryPot = cutMesh(A.potDown(.022, 0)); S.add(carryPot);
const zz = [0, 1, 2].map(i => { const m = cutMesh(A.zLetter(.007 + i * .0016)); S.add(m); return m; });
const memMum = (() => { const c = cv(A.MUM.W * RQ, A.MUM.H * RQ); A.drawMum(c.getContext('2d'), { eyes: 'happy', mouth: 'grin', trunk: A.TRUNK.toe }); const m = cv(800 * RQ, 520 * RQ), x = m.getContext('2d'); x.drawImage(c, 0, A.MUM.PT * RQ, A.MUM.BW * RQ, A.MUM.BH * RQ, 0, 0, 800 * RQ, 800 * RQ * A.MUM.BH / A.MUM.BW); const mp = A.mintPatch(.02, false, 3); x.drawImage(mp.c, 430 * RQ, 250 * RQ, 360 * RQ, 360 * RQ * mp.c.height / mp.c.width); return m; })();
const memLog = A.memoryPic(560, 400);

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const dropTex = spriteTex((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(230,250,255,1)'); g.addColorStop(.6, 'rgba(140,220,245,.9)'); g.addColorStop(1, 'rgba(140,220,245,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }, 64);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [], CONF = [], SPRAY = [];
const sparkle = particles(quad, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(2.4, 1.9, .9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 160, billboard((i, t) => {
  const R = mulberry(i * 13 + 5);
  if (i < 90) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.2, .2, R()), y: k * (.08 + R() * .1), z: lerp(.02, .28, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 90) % Math.max(1, SPARK.length)]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; return { x: e[1] + Math.cos(a) * .012 * k * sp, y: e[2] + .004 + k * .012 * sp, z: e[3] + Math.sin(a) * .006, s: .0035 * sp * Math.sin(k * Math.PI), spin: t * 3 };
})); S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 16 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .6; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k); return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
})); S.add(puffs); PS.push(puffs);
const spray = particles(quad, new THREE.MeshBasicMaterial({ map: dropTex, transparent: true, depthWrite: false }), 90, billboard((i, t) => {
  const e = SPRAY[0]; if (!e || t < e[0] || t > e[1] + 1) return null; const R = mulberry(i * 7 + 1), per = .9, t0 = e[0] + R() * per, k = ((t - t0) % per + per) % per / per; if (t < t0 || t > e[1] + k * per) return null;
  const blocked = e[5] && (t > e[5]); const reach = blocked ? .35 : 1;   // Pip's ears stop the spray halfway
  return { x: e[2] - k * .06 * reach * (.6 + R() * .5), y: .004 + Math.sin(k * Math.PI) * (.025 + R() * .02), z: e[3] + (R() - .5) * .03, s: .0026 * (1 - k * .5) };
})); S.add(spray); PS.push(spray);
const confCols = ['#ff5a5a', '#ffd23f', '#5ac8ff', '#7ee07a', '#ff8fd0', '#ffffff'];
const conf = particles(new THREE.PlaneGeometry(.0026, .0017), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8 }), 160, (i, t) => {
  const e = CONF[i % Math.max(1, CONF.length)]; if (!e) return null; const R = mulberry(i * 11 + 2), t0 = e[0] + R() * .4, life = 1.6 + R() * .6, k = (t - t0) / life; if (k < 0 || k > 1) return null;
  const vx = (R() - .5) * .08, vy = .07 + R() * .06, vz = (R() - .5) * .04, tt = k * life;
  return { x: e[1] + vx * tt, y: Math.max(.001, e[2] + vy * tt - .14 * tt * tt), z: e[3] + vz * tt, rx: tt * 9 + i, ry: tt * 7, rz: tt * 5, s: 1, col: new THREE.Color(confCols[i % confCols.length]) };
});
conf.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(160 * 3).fill(1), 3); S.add(conf); PS.push(conf);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .62;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .3, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .05, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  step1: LN(1).start + .2, step2: LN(3).start, tortIn: LN(4).start - .2, giggle: LN(6).start, odd: LN(7).start, call1: LN(10).end + .3, call2: LN(10).end + 1.05,
  toFork: LN(11).end + .4, bolt: LN(14).start + .2, bump: WD(14, 'bumped') + .1, lift: WD(16, 'lifted'), potDown: LN(19).start + 1.0, back: LN(20).start + .1,
  toenails: LN(22).start, pebs: [WD(25, 'three') - .2, WD(25, 'three') + .2, WD(25, 'pebbles')], pick: WD(27, 'picked'), drop: WD(27, 'just') + .4,
  idea: LN(28).start, leafDown: WD(29, 'leaf') - .1, rub: WD(29, 'rubbed'), appear: LN(30).start + .2, held: WD(31, 'held'), piece: WD(32, 'piece'),
  walkR: LN(33).start + .3, offR: LN(34).start,
  in2: TA.b - .4, sniff: LN(39).start, leaf0: LN(40).start - .3, breeze: WD(43, 'breeze'), holdUp: WD(47, 'held'), cross: LN(49).start + .2, met: LN(50).start, note3: LN(51).end + .25,
  push: LN(58).start + .1, heavy: LN(59).start, fetch: LN(60).start - .2, place: LN(61).start, roll: LN(62).start, plonk: LN(63).start, look: LN(64).start,
  liftT: WD(69, 'lifting'), toFork2: LN(72).start, pickFork: LN(74).start + .2, setFork: LN(74).end - .9, slide: LN(75).start + .1, shoulder: LN(76).start + .1, wobble: LN(77).start,
  wait: LN(78).start, d1walk: LN(77).start + .2, d2down: LN(77).start + .4, pipRun: LN(79).start, ears: WD(80, 'spread'), one: WD(81, 'one'), two: WD(81, 'two'), where: WD(81, 'where'),
  peek: LN(82).start - .4, slideT: WD(83, 'lowered'), whee: LN(84).start - .3, safe: LN(85).start,
  home: TC.b - .6, toe: LN(87).start, around: LN(91).start, know: LN(93).start, night: LN(94).start,
};
const D3_HIDE = LN(80).start + .6;

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
// piecewise path [[t, x, z]...] (eased segments); walk phase from distance travelled; dir = sign of x travel
function along(t, keys, step = .006) {
  if (t <= keys[0][0]) return { x: keys[0][1], z: keys[0][2], moving: false, ph: 0, dx: 0 };
  let dist = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ax, az] = keys[i], [t1, bx, bz] = keys[i + 1], L = Math.hypot(bx - ax, bz - az);
    if (t < t1) { const k = eio(seg(t, t0, t1)); dist += L * k; return { x: lerp(ax, bx, k), z: lerp(az, bz, k), moving: L > 1e-4 && k > 0 && k < 1, ph: dist / step * Math.PI, dx: bx - ax }; }
    dist += L;
  }
  const l = keys[keys.length - 1]; return { x: l[1], z: l[2], moving: false, ph: dist / step * Math.PI, dx: 0 };
}
const stepVal = (t, keys) => { let v = keys[0][1]; for (const [tt, vv] of keys) if (t >= tt) v = vv; return v; };
// trunk presets crossfaded over .4 s: [[t, 'name'], ...]
function trunkAt(t, keys, d = .4) { let i = 0; for (let j = 0; j < keys.length; j++) if (t >= keys[j][0]) i = j; const cur = keys[i][1], prev = i ? keys[i - 1][1] : cur; return A.trunkMix(prev, cur, ss(seg(t, keys[i][0], keys[i][0] + d))); }
const pulse = (t, a, b) => Math.sin(clamp(seg(t, a, b)) * Math.PI);
const stage = (v, card) => { card.root.updateMatrixWorld(true); S.worldToLocal(v); return v; };

// ================= Pip =================
const PIP_KEYS = [
  [0, -.03, .206], [CLOSE0, -.03, .206], [CLOSE0 + .5, -.075, .206], [T.step1, -.075, .206], [T.step1 + 1.4, -.05, .206], [T.step2, -.05, .206], [T.step2 + 1.0, -.03, .206],
  [T.toFork, -.03, .206], [T.toFork + 1.8, .0, .132], [T.bolt, .0, .132], [T.bump, -.06, .14], [T.bump + .35, -.054, .14], [T.back, -.054, .14], [T.back + 2.0, -.076, .203], [T.leafDown - .8, -.076, .203], [T.leafDown + .4, -.084, .2], [T.held - 1.2, -.084, .2], [T.held - .3, -.07, .203],
  [T.walkR, -.07, .203], [T.walkR + 2.4, .05, .118], [T.offR + .3, .05, .118], [TA.a + .6, .19, .1],
  // spread 2
  [TA.a + 1.2, -.175, .232], [T.in2, -.175, .232], [T.in2 + 3.0, -.06, .226], [T.cross, -.06, .226], [T.cross + 1.6, .07, .226], [T.cross + 3.0, .158, .19], [T.cross + 4.0, .16, .13], [T.cross + 5.0, .135, .098],
  // spread 3
  [TB.a + 1.2, -.085, .18], [T.push - 1.8, -.085, .18], [T.push, .052, .153], [T.fetch, .052, .153], [T.fetch + .8, -.2, .17], [T.fetch + 1.0, -.2, .17], [T.place, .044, .162], [T.roll + .6, .044, .162],
  [LN(66).start - 1.4, .044, .162], [LN(66).start, -.045, .176], [T.toFork2 + 1.6, -.045, .176], [T.toFork2 + 3.6, -.082, .244], [T.pickFork, -.082, .244], [T.setFork - 1.2, .1, .21], [T.setFork - .3, .142, .168], [T.slide, .142, .168], [T.slide + 1.4, .134, .166], [T.one - .9, .134, .166], [T.one - .1, .12, .17],
  // spread 4
  [TC.a + 1.2, .085, .104], [T.home + 1.0, .085, .104], [T.home + 6.5, .045, .11], [T.around - .6, .045, .11], [T.around, .062, .172], [T.around + .7, .03, .252], [T.around + 1.6, -.095, .236],
];
function pipState(t) {
  const sp = spreadAt(t), k = sp === 1 || sp === 4 ? S1(t, .2) : sp === 2 ? S2(t, .2) : S3(t, .2);
  const a = along(t, PIP_KEYS, .0065), fast = t > T.bolt && t < T.bump + .1 || t > T.fetch && t < T.place;
  const p = { eyes: 'open', blink: blinkAt(t), mouth: 'smile', trunk: A.TRUNK.down, ears: 0, walk: a.ph, stride: a.moving ? (fast ? 1.4 : 1) : 0, tailT: t * 2.2, talk: pipTalk(t), brow: 'none', look: [0, 0] };
  let dir = stepVal(t, [[0, 1], [T.bolt, -1], [T.back, 1], [TA.a + 1, 1], [TB.a + 1, 1], [T.fetch, -1], [T.fetch + 1.0, 1], [T.toFork2 + 3.5, -1], [T.pickFork + .5, 1], [T.setFork - .3, -1], [T.ears - .4, 1], [T.one - 1, -1], [TC.a + 1, -1], [T.around + .7, -1], [T.around + 1.6, 1]]);
  if (a.moving && Math.abs(a.dx) > .004) dir = Math.sign(a.dx);
  let rot = 0, y = 0, lean = 0, holdLeaf = t > T.held && t < TB.a + 1 ? 1.5 : 0;
  // expressions and trunk, beat by beat
  const tk = [[0, 'sniff'], [WD(0, 'none') - .2, 'down'], [T.step1, 'down'], [T.giggle, 'curl'], [T.odd, 'down'], [LN(10).start, 'sniff'], [LN(11).start, 'up'], [LN(11).end + .3, 'down'],
    [T.bump - .1, 'push'], [T.bump + .6, 'down'], [LN(18).start, 'curl'], [T.back, 'down'], [LN(21).start, 'toe'], [LN(23).start, 'down'], [T.pebs[0] - .3, 'toe'], [T.pebs[2] + .5, 'curl'], [T.pick - .2, 'toe'], [T.pick + .5, 'lift'], [T.drop, 'down'],
    [T.held - .5, 'toe'], [T.held + .3, 'hold'], [T.walkR, 'hold'],
    [T.sniff, 'sniff'], [T.sniff + 1.1, 'hold'], [T.breeze, 'curl'], [T.breeze + 2.2, 'hold'], [T.holdUp, 'up'], [T.holdUp + 3.6, 'hold'], [LN(51).start, 'down'],
    [TB.a, 'down'], [T.push, 'push'], [T.heavy + .4, 'down'], [T.fetch + .9, 'hold'], [T.place + .2, 'down'], [LN(66).start, 'down'], [T.pickFork - .3, 'toe'], [T.pickFork + .5, 'hold'], [T.setFork + .3, 'down'], [T.slide, 'push'], [T.slide + 1.5, 'down'],
    [T.wait, 'up'], [T.wait + .8, 'down'], [T.ears, 'curl'], [T.one - .3, 'down'], [T.safe, 'up'], [T.safe + 1.6, 'down'],
    [T.home, 'down'], [T.know, 'curl']];
  p.trunk = trunkAt(t, tk);
  if (t < WD(0, 'none')) { p.brow = 'up'; p.look = [.6, -.4]; }
  else if (t < CLOSE0) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (t > T.step1 + 1.2 && t < LN(2).end + .3) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.step2 + .9 && t < T.tortIn + .5) { p.mouth = 'grin'; }
  if (t > T.giggle - .1 && t < LN(6).end + .6) { p.eyes = 'happy'; p.mouth = 'grin'; y = Math.abs(Math.sin((t - T.giggle) * 9)) * .002; }
  if (t > T.odd && t < LN(9).end + .3) { p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o'; p.look = [.7, -.5]; }
  if (t > LN(9).start && t < LN(10).start) { p.brow = 'worried'; p.mouth = 'worried'; p.eyes = 'open'; }
  if (t > T.call1 - .1 && t < LN(11).end + .3) { p.ears = .55 * ss(seg(t, T.call1 - .1, T.call1 + .3)); p.eyes = t > LN(11).start ? 'happy' : 'wide'; p.mouth = t > LN(11).start ? 'grin' : 'o'; p.brow = 'up'; }
  if (t > T.bump - .05 && t < T.bump + .9) { p.eyes = 'squeeze'; p.mouth = 'o'; lean = -Math.sin(seg(t, T.bump - .05, T.bump + .5) * Math.PI) * .12; }
  if (t > LN(17).start && t < LN(17).end + .2) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  if (inLine(18, t, 0, .2)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (t > LN(21).start && t < LN(22).end + .5) { p.eyes = t > T.toenails ? 'happy' : 'open'; p.mouth = t > T.toenails ? 'grin' : 'o'; p.look = [.3, .8]; }
  if (inLine(26, t, .1, .3)) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.drop - .2 && t < LN(27).end + .4) { p.brow = 'sad'; p.mouth = 'worried'; }
  if (t > T.appear && t < LN(30).end + .3) { p.eyes = 'wide'; p.mouth = 'o'; p.look = [.4, .9]; }
  if (t > T.held && t < LN(32).end + .3) { p.eyes = t > T.piece ? 'happy' : 'open'; p.mouth = 'grin'; }
  if (t > LN(36).start && t < LN(37).end) { p.look = [.6, .3]; }
  if (inLine(38, t, 0, .4)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (t > T.sniff && t < T.sniff + 1.1) { p.eyes = 'closed'; p.mouth = 'o'; }
  if (t > LN(40).start && t < LN(42).end) { p.eyes = 'wide'; p.brow = 'up'; p.look = [.8, .4]; }
  if (t > T.breeze && t < T.breeze + 2.2) { p.eyes = 'squeeze'; p.mouth = 'grin'; }
  if (t > T.holdUp && t < LN(48).end) { p.eyes = 'open'; p.mouth = 'grin'; p.brow = 'up'; }
  if (t > T.met && t < T.met + 1.8) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.note3 && t < LN(52).end + .4) { p.eyes = 'wide'; p.ears = .4; p.brow = t > LN(52).start ? 'worried' : 'up'; p.mouth = t > LN(52).start ? 'worried' : 'o'; }
  if (t > LN(53).start && t < LN(55).end) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  if (t > T.push - .3 && t < T.heavy + .4) { p.eyes = 'squeeze'; p.mouth = 'flat'; p.brow = 'angry'; lean = -.05; rot = Math.sin(t * 30) * .006; y = .0075 * ss(seg(t, T.push - .3, T.push + .2)) * (1 - ss(seg(t, T.heavy + .1, T.heavy + .4))); }
  if (t > T.heavy + .4 && t < LN(59).end + .4) { p.brow = 'sad'; p.mouth = 'worried'; }
  if (t > T.roll && t < T.plonk + .6) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  if (inLine(66, t, .1, .3)) { p.brow = 'worried'; }
  if (t > LN(71).start && t < LN(71).end + .3) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.slide && t < T.slide + 1.5) { p.brow = 'angry'; p.mouth = 'flat'; lean = -.04; }
  if (inLine(78, t, .1, .2)) { p.eyes = 'wide'; p.brow = 'up'; }
  if (t > T.ears && t < LN(80).end + .6) { p.ears = ss(seg(t, T.ears, T.ears + .5)) * (1 - ss(seg(t, LN(80).end + .2, LN(80).end + .6))); p.eyes = 'squeeze'; p.mouth = 'flat'; }
  if (t > T.where - .1 && t < LN(82).end) { p.brow = 'up'; p.mouth = 'o'; p.eyes = 'wide'; }
  if (t > T.whee && t < LN(85).end + 1) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.home && t < LN(89).end + .4) { p.eyes = t > LN(88).start ? 'happy' : 'open'; p.mouth = 'grin'; }
  if (t > T.around - .3 && t < T.around + 1.7) { p.look = [.2, .7]; }
  if (t > T.know && t < T.know + 1.6) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.night) { p.eyes = 'happy'; p.mouth = 'smile'; }
  p.holdLeaf = holdLeaf;
  return { k, x: a.x, z: a.z, y, dir, rot: rot + lean * dir, pose: p };
}

// ================= Tortoise =================
const TORT_KEYS = [
  [0, .26, .218], [T.tortIn, .26, .218], [T.tortIn + .2, .2, .218], [T.tortIn + 3.0, .03, .218], [LN(12).start, .03, .218], [LN(13).start, .03, .218], [LN(13).start + 2.0, .075, .222],
  [T.leafDown - 1.6, .075, .222], [T.leafDown, .024, .215], [T.walkR + .6, .024, .215], [T.walkR + 3.4, .1, .118], [TA.a + .6, .2, .11],
  [TA.a + 1.2, -.19, .238], [T.in2 + .8, -.19, .238], [T.in2 + 7.0, -.118, .236], [T.cross, -.118, .236], [T.cross + 1.6, -.06, .19], [T.cross + 3.6, .03, .13], [T.cross + 5.0, .072, .104],
  [TB.a + 1.2, -.152, .222], [T.look - 1.6, -.152, .222], [T.look, -.15, .226], [TC.a + .6, -.15, .226],
  [TC.a + 1.2, PRINT.x + .004, PRINT.z + .004],
];
function tortState(t) {
  const sp = spreadAt(t), k = (sp === 1 || sp === 4 ? S1(t, .22) : sp === 2 ? S2(t, .22) : S3(t, .22)) * (t > T.tortIn || t > TA.a ? 1 : 0);
  const a = along(t, TORT_KEYS, .0035), p = { eyes: 'open', blink: blinkAt(t, 1.3), mouth: 'smile', walk: a.ph, stride: a.moving ? 1 : 0, talk: tortTalk(t), brow: 'none' };
  let dir = stepVal(t, [[0, -1], [LN(12).start, 1], [T.leafDown - 1.6, -1], [T.walkR, 1], [TA.a + 1, 1], [TB.a + 1, 1], [TC.a + 1, 1]]);
  if (a.moving && Math.abs(a.dx) > .004) dir = Math.sign(a.dx);
  if (inLine(5, t, .1, .4)) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.giggle && t < LN(6).end + .5) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.idea && t < T.idea + 1.6) { p.eyes = 'happy'; p.mouth = 'grin'; p.brow = 'up'; }
  if (t > T.rub && t < LN(30).end) { p.rub = 1; p.rubT = t * 9; p.eyes = 'happy'; }
  if (inLine(38, t, .1, .3)) { p.brow = 'worried'; }
  const inPud = (Math.pow((a.x - PUD.x) / PUD.rx, 2) + Math.pow((a.z - PUD.z) / PUD.rz, 2)) < .9; if (sp === 2 && inPud) p.wade = 1;
  if (t > T.met && t < T.met + 1.8) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.look && t < LN(65).end + .4) { p.eyes = 'happy'; p.brow = 'up'; }
  if (t > LN(72).start && t < LN(72).end + .4) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.whee && t < LN(85).end + 1) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (sp === 4 || t > TC.a + 1) { p.sleep = 1; p.eyes = 'closed'; p.talk = 0; dir = 1; }
  return { k, x: a.x, z: a.z, dir, pose: p };
}

// ================= Mum =================
const MUM_X = .03, MUM_Z = .14;
const MUM_KEYS = [[0, MUM_X, MUM_Z], [TC.a + .6, MUM_X, MUM_Z], [TC.a + 1.2, .16, .098], [T.home + 1.0, .16, .098], [T.home + 7.5, .14, .1], [T.around, .14, .1], [T.around + 2, .12, .102]];
function mumState(t) {
  const sp = spreadAt(t), on = sp === 3 || sp === 4, k = on ? (sp === 3 ? S3(t, MUM_Z) : S1(t, .1)) : 0;
  const a = along(t, MUM_KEYS, .0085), p = { eyes: 'open', blink: blinkAt(t, .6), mouth: 'smile', trunk: A.TRUNK.lift, ears: 0, walk: a.ph * .8, stride: a.moving ? .8 : 0, tailT: t * 1.6, talk: mumTalk(t), brow: 'none', peek: 0 };
  let dir = -1, rot = 0, y = 0;
  const tk = [[0, 'lift'], [T.liftT, 'lift'], [T.peek, 'lift'], [T.slideT, 'slide'], [T.safe + 1.2, 'down'], [TC.a, 'down'], [T.toe, 'toe'], [LN(88).start, 'curl'], [T.night, 'down']];
  p.trunk = trunkAt(t, tk, .8);
  if (sp === 3) {
    p.brow = 'worried'; p.mouth = 'flat';
    if (inLine(56, t, .1, .2) || inLine(57, t, .1, .2)) { p.mouth = 'flat'; }
    if (inLine(67, t, .1, .2)) { p.eyes = 'happy'; }
    if (t > T.shoulder) { p.brow = 'none'; p.mouth = 'smile'; }
    if (t > T.wobble && t < T.wobble + 1.4) { p.eyes = 'wide'; p.brow = 'worried'; p.mouth = 'o'; }
    if (t > T.peek) { p.peek = ss(seg(t, T.peek, T.peek + .6)) * (t < T.whee - .4 ? 1 : 0); p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t > T.safe) { p.eyes = 'happy'; p.mouth = 'grin'; }
    rot = -.035 * ss(seg(t, T.shoulder, T.shoulder + 1.2)); y = -.002 * ss(seg(t, T.shoulder, T.shoulder + 1.2));
  }
  if (sp === 4) { p.mouth = 'smile'; if (t > LN(88).start) { p.eyes = 'happy'; p.mouth = 'grin'; } }
  return { k, x: a.x, z: a.z, y, dir, rot, pose: p };
}
const mumPt = (px, py) => { mum.root.updateMatrixWorld(true); const v = mum.at(px, py); S.worldToLocal(v); return v; };

// ================= branch, nest, ducklings =================
const BR = { x0: .05, y: .0585, z: .1465 }, FORK_AT = { x: .097, z: .1455 };
const MUM_BACK_X = MUM_X + .032;
function branchAngle(t) {
  let a = 0;
  a += .03 * ss(seg(t, T.liftT, T.liftT + .8)) * (1 - ss(seg(t, LN(70).end + .4, LN(70).end + 1.2)));
  a += Math.sin((t - T.wobble) * 13) * .035 * Math.exp(-Math.max(0, t - T.wobble) * 1.6) * (t > T.wobble ? 1 : 0);
  a += Math.sin(t * 1.3) * .004 * (t < T.shoulder ? 1 : .3);
  return a;
}
const brPivot = t => t < T.shoulder ? MUM_BACK_X : FORK_AT.x;
function onBranch(t, u) {   // u = distance from the thick end along the branch → stage [x, y]
  const ang = branchAngle(t), px = brPivot(t), py = BR.y, bx = BR.x0 + u;
  return [px + (bx - px) * Math.cos(ang), py + (bx - px) * Math.sin(ang)];
}
const NEST_U = .11, D_BANK = [[-.005, .222], [.014, .225], [-.02, .212]];
function duckState(i, t) {   // i: 0 = halfway-across duckling, 1 = first on the bank, 2 = hides under Mum's ear
  const k = S3(t, .2), p = { v: i, blink: blinkAt(t, i * 1.1), eyes: 'open', walk: 0, stride: 0, flap: 0, peep: 0 };
  let x, y, z = BR.z + .0006 + i * .0002, dir = 1, rot = 0, vis = k > .01;
  const inNest = u => { const [bx, by] = onBranch(t, u); return [bx, by + .006]; };
  const nestU = NEST_U - .012 + i * .012;
  if (t > T.whee - .2 || (i < 2 && t > (i ? T.d2down : T.one - 1.2))) {
    // on the bank (after fluttering down / sliding)
    const t0 = i === 0 ? T.one - 1.2 : i === 1 ? T.d2down : T.whee - .2, d = i === 2 ? 1.3 : .9;
    const from = i === 2 ? null : i === 0 ? onBranch(t, .07) : inNest(nestU), kk = seg(t, t0, t0 + d);
    if (i === 2) {   // the slide down Mum's trunk
      const pts = [[645, 650], [930, 560], [1090, 720], [1250, 880], [1394, 1000]].map(q => mumPt(q[0], q[1] + A.MUM_PTS.dy)), u = eio(kk) * (pts.length - 1), j = Math.min(pts.length - 2, Math.floor(u)), f = u - j;
      const slideP = pts[j].clone().lerp(pts[j + 1], f);
      if (kk < 1) { x = slideP.x; y = slideP.y + .002; z = MUM_Z + .002; rot = -.5; p.flap = 1; p.peep = 1; p.eyes = 'happy'; }
      else { const w = seg(t, t0 + d, t0 + d + 1.2); x = lerp(pts[4].x, D_BANK[2][0], eio(w)); y = 0; z = lerp(MUM_Z + .002, D_BANK[2][1], eio(w)); p.walk = t * 16; p.stride = w > 0 && w < 1 ? 1 : 0; }
    } else { const [tx, tz] = D_BANK[i]; x = lerp(from[0], tx, eio(kk)); y = from[1] * (1 - eio(kk)) + Math.sin(kk * Math.PI) * .012; z = lerp(z, tz, eio(kk)); p.flap = kk < 1 ? .5 + .5 * Math.sin(t * 30) : 0; dir = tx < from[0] ? -1 : 1; }
    if (t > T.safe) { p.eyes = 'happy'; p.peep = Math.abs(Math.sin(t * 6 + i)); p.flap = .3 + .3 * Math.sin(t * 8 + i); dir = -1; }
    if (kk >= 1 && t < T.safe) dir = -1;
    if (i === 2 && kk >= 1 && t < T.safe) dir = 1;
  } else if (i === 0 && t > T.d1walk) {   // walking along the branch towards Mum
    const u = lerp(nestU, .07, eio(seg(t, T.d1walk, T.d1walk + 3.2))), [bx, by] = onBranch(t, u); x = bx; y = by + .0025; p.walk = t * 14; p.stride = t < T.d1walk + 3.2 ? 1 : 0; dir = -1;
    if (t > T.ears) { p.eyes = 'squeeze'; }
  } else if (i === 2 && t > D3_HIDE) { vis = false; }
  else { [x, y] = inNest(nestU); y -= .001; p.flap = (t > LN(55).start && t < LN(55).end + .4) || (t > LN(73).start && t < LN(73).end) ? .5 + .5 * Math.sin(t * 22 + i) : 0; p.peep = t > LN(55).start && t < LN(55).end ? Math.abs(Math.sin(t * 7 + i)) : 0; if (t > T.wobble && t < T.wobble + 1.4) p.eyes = 'wide'; }
  return { vis, k, x, y, z, dir, rot, pose: p };
}

// ================= camera =================
// fit(x, yBottom, yTop, z): frame that height with 15 % below (feet stay above the subtitles) and 12 % above
function fit(x, yb, yt, z, o = {}) { const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .13, ty = yb - .15 * h + h / 2 + PG; return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3]; }
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = .95, glide = 0) => SHOTS.push({ t, glide, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys });
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];
const PX = PRINT.x, PZ = PRINT.z, PIPH = .066, MUMH = .11;
// spread 1 — the footprint meadow
shot(0, fit(-.005, 0, .07, PZ, { aper: 2.4 }), .93);
shot(WD(0, 'her') - .15, fit(.02, -.012, .11, .19, { e: .3, aper: 2.1 }), .97);
shotK(LN(0).end - .2, [[LN(0).end - .2, fit(0, -.012, .2, .16, { aper: 2.0 })], [CLOSE0 + 1.2, [.0, .36, .62, .0, .03, .15, 32, 2.6]], [SHUT + .2, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN0, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN1, OVER], [LN(1).start - .4, fit(-.045, 0, PIPH, PZ, { aper: 2.4 })]], .9);
shot(LN(2).start - .1, fit(-.03, 0, .068, PZ, { e: .3, aper: 2.4 }), .96);
shot(T.tortIn - .1, fit(.03, 0, .085, .21, { aper: 2.3 }), .98);
shot(LN(5).start - .05, fit(.0, 0, .05, .214, { aper: 2.5 }), .95);
shot(LN(7).start - .05, fit(-.005, 0, .065, .21, { aper: 2.5 }), .95);
shot(LN(8).start - .05, fit(.02, -.015, .12, .175, { e: .4, aper: 2.0 }), .97);
shot(LN(9).start - .05, fit(-.005, 0, .065, .21, { aper: 2.5 }), .95);
shot(LN(10).start - .05, fit(.1, 0, .085, .07, { aper: 2.2 }), .96);
shot(LN(11).start - .05, fit(-.02, 0, .085, PZ, { aper: 2.3 }), .95);
shot(LN(12).start - .6, fit(-.045, -.012, .115, .15, { e: .34, aper: 2.1 }), .97);
shot(LN(13).start - .05, fit(.08, -.006, .105, .12, { e: .34, aper: 2.1 }), .97);
shot(LN(14).start - .05, fit(-.06, 0, .085, .145, { aper: 2.3 }), .97);
shot(LN(15).start - .05, fit(-.15, 0, .1, .125, { aper: 2.2 }), .97);
shot(LN(16).start - .05, fit(-.11, 0, .09, .125, { aper: 2.3 }), .96);
shot(LN(17).start - .05, fit(-.135, -.006, .035, .14, { e: .6, aper: 2.6 }), .95);
shot(LN(18).start - .05, fit(-.08, 0, .075, .145, { aper: 2.4 }), .95);
shot(LN(19).start - .05, fit(-.08, 0, .1, .15, { aper: 2.2 }), .97);
shot(LN(20).start - .05, fit(-.035, 0, .075, .19, { aper: 2.3 }), .97);
shot(LN(21).start - .05, fit(PX + .004, -.01, .022, PZ, { e: .7, aper: 2.8 }), .93);
shot(LN(23).start - .05, fit(-.005, 0, .09, .205, { aper: 2.3 }), .97);
shot(LN(24).start - .05, fit(PX + .004, -.01, .022, PZ, { e: .7, aper: 2.8 }), .94);
shot(LN(25).start - .05, fit(-.035, -.006, .065, .222, { e: .4, aper: 2.5 }), .96);
shot(LN(26).start - .05, fit(-.025, 0, .07, .21, { aper: 2.4 }), .95);
shot(LN(27).start - .05, fit(.01, 0, .085, .212, { aper: 2.4 }), .96);
shot(LN(28).start - .05, fit(.05, 0, .045, .22, { aper: 2.6 }), .95);
shot(LN(29).start + 1.2, fit(.03, -.006, .04, .212, { e: .5, aper: 2.6 }), .96);
shot(LN(30).start - .05, fit(.02, -.008, .028, PZ, { e: .75, aper: 2.8 }), .94);
shot(LN(31).start - .05, fit(-.015, 0, .075, .205, { aper: 2.4 }), .96);
shot(LN(32).start - .05, fit(-.02, 0, .08, .2, { aper: 2.2 }), .9);
shot(LN(33).start - .6, fit(.1, 0, .09, .11, { e: .38, aper: 2.1 }), .97);
shot(LN(34).start - .05, fit(.09, -.016, .1, .15, { aper: 2.2 }), .98);
shot(TA.a + .25, OVER, .99, 1.5);
// spread 2 — the puddle and the mint crossing
shot(TA.b + .3, fit(-.07, -.012, .12, .2, { e: .3, aper: 2.1 }), .97, 1.5);
shot(LN(36).start - .05, fit(-.082, -.006, .05, .245, { e: .38, aper: 2.5 }), .96);
shot(LN(37).start - .05, fit(.0, 0, .055, .078, { e: .3, aper: 2.4 }), .96);
shot(LN(38).start - .05, fit(-.07, 0, .07, .232, { aper: 2.4 }), .96);
shot(LN(39).start - .05, fit(-.07, 0, .07, .23, { aper: 2.5 }), .94);
shot(LN(40).start - .05, fit(.045, -.006, .04, .19, { e: .45, aper: 2.4 }), .97);
shot(LN(41).start - .05, fit(-.03, 0, .13, .226, { aper: 2.3 }), .97);
shot(LN(42).start - .05, fit(.11, 0, .07, .055, { aper: 2.3 }), .96);
shot(LN(43).start - .05, fit(-.07, 0, .07, .23, { aper: 2.5 }), .94);
shot(LN(44).start - .05, fit(.0, 0, .065, .075, { aper: 2.3 }), .97);
shot(LN(45).start - .05, fit(MINT_S.x, 0, .045, MINT_S.z + .004, { aper: 2.6 }), .95);
shot(LN(46).start - .05, fit(MINT_B.x, 0, .045, MINT_B.z + .004, { aper: 2.6 }), .95);
shot(LN(47).start - .05, fit(-.05, 0, .085, .226, { aper: 2.4 }), .95);
shot(LN(48).start - .05, fit(.1, -.012, .03, .086, { e: .38, aper: 2.7 }), .95);
shot(LN(49).start - .05, fit(.04, -.016, .1, .19, { e: .3, aper: 2.1 }), .98);
shot(LN(50).start - .05, fit(.1, 0, .07, .1, { aper: 2.4 }), .96);
shot(LN(51).start - .05, fit(.085, -.006, .1, .095, { aper: 2.2 }), .97);
shot(LN(52).start - .05, fit(.11, 0, .07, .1, { aper: 2.4 }), .95);
shot(TB.a + .25, OVER, .99, 1.5);
// spread 3 — the riverbank
shot(TB.b + .3, fit(.0, -.012, .15, .19, { e: .2, aper: 2.0 }), .97, 1.5);
shot(LN(54).start - .05, fit(.08, 0, .115, .145, { aper: 2.2 }), .97);
shot(LN(55).start - .05, fit(.17, .03, .095, .147, { aper: 2.4 }), .96);
shot(LN(56).start - .05, fit(.03, 0, .14, .145, { aper: 2.3 }), .95);
shot(LN(58).start - .05, fit(.025, 0, .09, .158, { aper: 2.3 }), .96);
shot(LN(60).start - .05, fit(-.045, -.01, .125, .19, { aper: 2.2 }), .98);
shot(LN(62).start - .05, fit(-.045, -.01, .125, .19, { aper: 2.2 }), .98);
shot(LN(64).start - .05, fit(-.13, 0, .055, .228, { e: .35, aper: 2.5 }), .96);
shot(LN(66).start - .05, fit(.01, 0, .1, .165, { aper: 2.2 }), .96);
shot(LN(67).start - .05, fit(.03, 0, .14, .145, { aper: 2.3 }), .96);
shot(LN(69).start - .05, fit(.06, 0, .12, .15, { aper: 2.2 }), .96);
shot(LN(70).start - .05, fit(.17, .03, .095, .147, { aper: 2.4 }), .96);
shot(LN(71).start - .05, fit(-.09, -.01, .15, .19, { aper: 2.3 }), .97);
shot(LN(72).start + .1, fit(-.145, 0, .075, .222, { aper: 2.4 }), .97);
shot(LN(73).start - .05, fit(.17, .03, .095, .147, { aper: 2.4 }), .96);
shot(LN(74).start - .05, fit(-.135, 0, .08, .232, { aper: 2.3 }), .97);
shot(LN(74).start + 1.6, fit(.055, -.01, .12, .19, { aper: 2.3 }), .97);
shot(LN(75).start - .05, fit(.1, 0, .12, .16, { aper: 2.4 }), .97);
shot(LN(76).start - .05, fit(.06, 0, .12, .15, { aper: 2.2 }), .97);
shot(LN(77).start - .05, fit(.09, 0, .11, .147, { aper: 2.3 }), .97);
shot(LN(78).start - .05, fit(.045, -.012, .125, .17, { aper: 2.4 }), .96);
shot(LN(79).start - .05, fit(.045, -.012, .125, .165, { aper: 2.3 }), .97);
shot(LN(80).start - .05, fit(.05, -.012, .125, .17, { aper: 2.4 }), .96);
shot(LN(81).start - .05, fit(.035, -.008, .125, .19, { e: .3, aper: 2.2 }), .985);   // one shot: the two ducklings by Mother Duck, Mum, Pip and the empty nest
shot(LN(82).start - .05, fit(.025, -.012, .115, .175, { aper: 2.4 }), .96);
shot(LN(83).start - .05, fit(.015, -.012, .115, .19, { aper: 2.2 }), .98);
shot(LN(85).start - .05, fit(.0, -.004, .095, .2, { aper: 2.3 }), .96);
shot(TC.a + .25, OVER, .99, 1.0);
// spread 4 — home at sunset
shot(TC.b + .3, fit(.05, -.02, .12, .14, { aper: 2.2 }), .97, 1.5);
shot(LN(87).start - .05, fit(.12, 0, .115, .1, { e: .3, aper: 2.3 }), .97);
shot(LN(88).start - .05, fit(.09, 0, MUMH, .106, { aper: 2.2 }), .97);
shot(LN(90).start - .05, fit(PX, 0, .04, PZ, { e: .7, aper: 2.6 }), .95);
shot(LN(91).start - .05, fit(.0, -.008, .075, .235, { aper: 2.3 }), .97);
shot(LN(92).start - .05, fit(.0, -.03, .125, .19, { e: .58, aper: 2.0 }), 1.0);
shot(LN(93).start - .05, fit(.0, 0, MUMH, .2, { aper: 2.2 }), .96);
shot(LN(94).start - .05, fit(PX, 0, .04, PZ, { e: .7, aper: 2.6 }), .95);
shotK(END0 - .2, [[END0 - .2, fit(0, -.02, .2, .18, { aper: 2.1 })], [SHUT2a, fit(0, 0, .09, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .6);
SHOTS.sort((a, b) => a.t - b.t);
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR; s.keys = s.keys.map(([tt, k]) => [tt ?? end, k]);
  if (s.glide && i > 0) { const pv = SHOTS[i - 1], d = Math.min(s.glide, s.t - pv.t - .4); if (d > .2) { s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; } }
  s.f = track(s.keys);
}
const CUTS = SHOTS.slice(1).map(s => s.t);
const shotIndex = t => { let i = 0; for (let j = 0; j < SHOTS.length; j++) if (t >= SHOTS[j].t) i = j; return i; };
const FGH = new Map(), tmpCam = new THREE.PerspectiveCamera(30, W / H, .003, 30);
function fgHidden(i) {   // per shot: the near plants this shot would crop at its start, middle or end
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
// background characters that a shot would cut at the frame edge are left out of that shot (decided per shot from its
// start, middle and end; only when cut at all three, so someone walking in or out is never hidden; switched only at cuts)
const BGH = new Map(), _v = new THREE.Vector3();
function bgHidden(i, h) {
  const key = i + ':' + h.name; if (BGH.has(key)) return BGH.get(key);
  const sh = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, card = h.card, root = card.root, body = card.body;
  const save = [root.position.clone(), root.rotation.clone(), body.scale.x, body.rotation.z];
  let cut = 0, n = 0;
  for (const tt of [sh.t + .05, (sh.t + t1) / 2, t1 - .05]) {
    const p = h.pos(tt); if (!p) continue; n++;
    root.position.set(p[0], p[1], p[2]); root.rotation.set(0, 0, 0); body.scale.x = p[3]; body.rotation.z = 0; root.updateMatrixWorld(true);
    const C = camAt(tt); tmpCam.position.copy(C.pos); tmpCam.fov = C.fov; tmpCam.lookAt(C.tgt); tmpCam.updateProjectionMatrix(); tmpCam.updateMatrixWorld();
    const depth = root.getWorldPosition(_v).distanceTo(C.pos) / C.pos.distanceTo(C.tgt);
    let a = [1e9, 1e9, -1e9, -1e9], ok = true;
    for (const [x0, y0, x1, y1] of PARTS.get(card)) for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { const q = card.at(px, py).project(tmpCam); if (q.z > 1) ok = false; const sx = (q.x * .5 + .5) * W, sy = (-q.y * .5 + .5) * H; a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)]; }
    const area = (a[2] - a[0]) * (a[3] - a[1]), vis = ok ? Math.max(0, Math.min(a[2], W) - Math.max(a[0], 0)) * Math.max(0, Math.min(a[3], H) - Math.max(a[1], 0)) / Math.max(1, area) : 0;
    if (vis > .02 && vis < .97 && (!h.bgOnly || depth >= 1.3)) cut++; else if (h.static && vis <= .02) n--;   // a still figure that is only out of frame or cut: hide
  }
  root.position.copy(save[0]); root.rotation.copy(save[1]); body.scale.x = save[2]; body.rotation.z = save[3]; root.updateMatrixWorld(true);
  const hide = n > 0 && cut === n; BGH.set(key, hide); return hide;
}
function camAt(t) { let s = SHOTS[0]; for (const X of SHOTS) if (t >= X.t) s = X; const v = s.f(t); return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7] }; }

// ================= overlay data =================
const cache = {};
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const GREEN = { ribbon: '#2f8f4e' };
const SEC = n => TL.lines.find(l => l.section === n).start;
const chap = (n, title, o = {}) => ({ t0: SEC(n) - .9, t1: SEC(n) + 2.4, rib: `Chapter ${n}`, title, big: 74, ...o });
const SIGNS = [
  { t0: LN(0).start + .2, t1: LN(0).end - .2, rib: 'Can you help?', title: 'Find Mum!', big: 80, col: '#ffd84f', ...GREEN },
  { ...chap(1, 'The Vanishing Tracks'), t0: OPEN1 - .1, t1: OPEN1 + 3.0 },
  { t0: LN(10).end + .1, t1: LN(11).start - .1, rib: 'Join in!', title: 'Make two low notes!', big: 66, col: '#ffb347', ...GREEN },
  chap(2, 'Three Little Crescents'),
  { t0: LN(19).start + .3, t1: LN(20).start - .1, rib: 'Guess!', title: 'What did Mum’s prints have?', big: 58, col: '#ffd84f', ...GREEN },
  { t0: LN(23).start + 1.4, t1: LN(24).start - .1, rib: 'Try it!', title: 'Three fingertips on your knee!', big: 56, col: '#ffb347', ...GREEN },
  chap(3, 'The Mint Clue'),
  { t0: LN(44).start + .3, t1: LN(46).end, rib: 'Look closely!', title: 'Which mint is different?', big: 60, col: '#ffd84f', ...GREEN },
  chap(4, 'A Nest in the Balance', { big: 70 }),
  { t0: LN(64).start + .6, t1: LN(65).end + .6, rib: 'Join in!', title: 'Make a fork with your hands!', big: 56, col: '#ffb347', ...GREEN },
  chap(5, 'Where Is Number Three?', { big: 70 }),
  { t0: T.one - .3, t1: LN(82).start - .1, rib: 'Count with me!', title: 'One, two... three?', big: 64, col: '#ffd84f', ...GREEN, x: 1300 },
  chap(6, 'Little Feet Lead Home', { big: 70 }),
];
const ACTIONS = [
  { t0: T.bump, text: 'BONK!', p: () => cache.pipFace && [cache.pipFace[0] - 300, cache.pipFace[1] - 120], col: ['#fff35a', '#ff5a2e'], d: 1.2, size: 120 },
  { t0: T.toenails + .05, text: 'Toenails!', p: [960, 300], col: ['#fff35a', '#ff9a2e'], d: 1.3, size: 110 },
  { t0: T.plonk - .05, text: 'PLONK!', p: [430, 330], col: ['#ffe2a8', '#ff7a2e'], d: 1.2, size: 120, fixed: true },
  { t0: T.wobble + .1, text: 'Wobble!', p: [1350, 300], col: ['#a8f0ff', '#3fa1ff'], d: 1.1, size: 100 },
  { t0: WD(84, 'whee'), text: 'WHEE!', p: [1400, 330], col: ['#a8f0ff', '#3fa1ff'], d: 1.3, size: 130 },
  ...[0, 1].map(i => ({ t0: [T.one, T.two][i], text: String(i + 1), p: () => cache.dl && cache.dl[1 - i] && [cache.dl[1 - i][0], cache.dl[1 - i][1] - 70], col: ['#fff35a', '#ff9a2e'], d: T.where - .2 - [T.one, T.two][i], size: 90, rays: false, fixed: true })),
  { t0: T.where + .1, text: '?', p: () => cache.nest && [cache.nest[0], cache.nest[1] - 70], col: ['#fff35a', '#ff9a2e'], d: LN(82).start - .2 - T.where, size: 110, rays: false, fixed: true },
  { t0: T.safe + .2, text: '3!', p: () => cache.dl && cache.dl[1] && [cache.dl[1][0], cache.dl[1][1] - 90], col: ['#fff35a', '#ff9a2e'], d: 1.8, size: 100, fixed: true },
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.4 });
for (const r of POPS) for (const [rise] of SEG[r.sp]) if (rise > 0) ev(rise + r.d + .1, 'pop');
for (const tr of TURNS) { ev(tr.a, 'fold', { d: .5 }); ev(tr.a + .45, 'page', { d: tr.b - tr.a - .7 }); }
// footsteps: Pip light taps, Mum soft heavy steps, Tortoise tiny pats (from the walk cycles)
{ let lastP = 0, lastM = 0, lastT = 0;
  for (let t = 0; t < DUR; t += 1 / 30) {
    const a = along(t, PIP_KEYS, .0065); if (a.moving && Math.floor(a.ph / Math.PI) !== lastP) { lastP = Math.floor(a.ph / Math.PI); if (pipState(t).k > .5) ev(t, 'step'); }
    const m = along(t, MUM_KEYS, .0085); if (m.moving && Math.floor(m.ph * .8 / Math.PI) !== lastM) { lastM = Math.floor(m.ph * .8 / Math.PI); if (spreadAt(t) === 4) ev(t, 'stomp'); }
    const o = along(t, TORT_KEYS, .0035); if (o.moving && Math.floor(o.ph / Math.PI / 2) !== lastT) { lastT = Math.floor(o.ph / Math.PI / 2); if (tortState(t).k > .5 && !tortState(t).pose.wade) ev(t, 'pat'); }
  } }
ev(T.giggle, 'boing'); ev(T.odd, 'tink'); ev(T.call1, 'trumpet', { low: 1 }); ev(T.call2, 'trumpet', { low: 1 }); ev(T.call1 - .4, 'musicdip', { d: 2.4 });
ev(T.bump, 'clonk'); ev(T.bump + .05, 'boing'); ev(T.lift, 'swish'); ev(LN(17).start, 'tink'); ev(T.potDown, 'clonk', { soft: 1 });
ev(T.toenails, 'sparkle', { d: 1.0 }); for (const tp of T.pebs) ev(tp, 'pebble'); ev(T.pick, 'swish'); ev(T.drop, 'pebble'); ev(T.drop + .1, 'pebble');
ev(T.idea, 'tink'); ev(T.leafDown, 'rustle'); ev(T.rub, 'scrub', { d: LN(29).end - T.rub + .4 }); ev(T.appear, 'scrub', { d: 1.4 }); ev(T.appear + 1.3, 'sparkle', { d: 1.0 }); ev(T.held, 'rustle'); ev(T.piece, 'sparkle', { d: 1.2 });
ev(T.sniff, 'sniff'); ev(T.sniff + .5, 'sniff'); ev(T.leaf0, 'water', { d: 4 }); ev(T.breeze - .2, 'breeze', { d: 2.4 }); ev(T.holdUp, 'rustle'); ev(LN(48).start + .3, 'tink');
ev(T.cross + 1.4, 'splash'); ev(T.cross + 2.8, 'splash'); ev(T.met + .1, 'tink'); ev(T.note3, 'trumpet', { half: 1 }); ev(T.note3 - .4, 'musicdip', { d: 2.0 });
ev(LN(55).start + .3, 'peep'); ev(LN(55).start + 1.4, 'quack'); ev(T.push, 'strain'); ev(T.heavy, 'thump', { soft: 1 }); ev(T.place, 'clonk'); ev(T.roll, 'roll', { d: 1.6 }); ev(T.plonk, 'plonk');
ev(T.look, 'tink'); ev(T.liftT + .2, 'creak', { d: .8 }); ev(LN(70).start + .4, 'peep'); ev(LN(73).start + .5, 'peep'); ev(LN(73).start + 2, 'flap');
ev(T.pickFork, 'swish'); ev(T.setFork + .2, 'thump', { soft: 1 }); ev(T.slide + .2, 'creak', { d: 1.0 }); ev(T.shoulder + .3, 'creak', { d: 1.0 }); ev(T.wobble, 'wobble'); ev(T.wobble + .2, 'peep');
ev(T.d2down, 'flap'); ev(T.ears - .3, 'spray', { d: 3.6 }); ev(T.ears, 'boing'); ev(T.one - 1.2, 'flap'); ev(T.one, 'tink'); ev(T.two, 'tink'); ev(T.where, 'tink');
ev(T.peek + .3, 'peep'); ev(T.slideT, 'swish'); ev(T.whee, 'slide'); ev(T.whee + 1.1, 'land'); ev(T.safe, 'cheer'); ev(T.safe + .1, 'quack'); ev(T.safe + .2, 'sparkle', { d: 1.4 });
ev(T.toe, 'tink'); ev(LN(90).start + .5, 'snore'); ev(LN(92).start, 'tink'); ev(T.night + .3, 'snore');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(94, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
CONF.push([T.safe, .035, .02, .225]);
PUFFS.push([SHUT, -.2, .006, .2, 1.4], [SHUT, .205, .006, .2, 1.4], [SHUT2, -.2, .006, .2, 1.4], [SHUT2, .205, .006, .2, 1.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.bump, -.085, .02, .14, .5], [T.potDown, LIFT_POT.g.position.x, 0, LIFT_POT.z, .5], [T.plonk, -.205, .0, .165, .7], [T.whee + 1.1, D_BANK[2][0], 0, .17, .4], [T.cross + 1.4, .03, 0, .19, .5], [T.cross + 2.8, .06, 0, .15, .5]);
SPARK.push([T.toenails, PX, .004, PZ - .02, 1.4], [T.appear + 1.3, PX, .012, PZ + .01, 1.2], [T.piece, -.0, .045, .2, 1], [T.met, .1, .01, .09, 1], [T.safe + .2, .035, .015, .222, 1.4], [T.idea, .024, .03, .22, .8]);
SPRAY.push([T.ears - .3, LN(80).end + .2, .2, .18, 0, T.ears + .4]);

// ================= render =================
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const sp = spreadAt(t), tr = turningAt(t);
  book.groundMat.map = GROUND[sp]; book.backMat.map = tr ? SKY[tr.from] : SKY[sp]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (tr) { const lf = book.leafFront.material, lb = book.leafBack.material; lf.map = lf.emissiveMap = GROUND[tr.from]; lb.map = lb.emissiveMap = SKY[tr.to]; lf.needsUpdate = lb.needsUpdate = true; book.setLeaf(eio(seg(t, tr.a + .45, tr.b - .3))); }
  else book.setLeaf(0);
  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  const breeze = t > T.breeze - .2 && t < T.breeze + 2.4 ? Math.sin(seg(t, T.breeze - .2, T.breeze + 2.4) * Math.PI) : 0;
  for (const r of POPS) { let k = popK(r, t); if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a && !b) k *= 1 - ss(seg(t, st0, st0 + .35)); else if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); } r.g.visible = k > .002; if (!r.g.visible) continue; r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k); if (r.sway) r.m.rotation.z = (Math.sin(t * 1.6 + r.ph) * r.sway + breeze * r.sway * 2.5 * Math.sin(t * 6 + r.ph)) * k; }
  // the cook's pot: lifted off its ring, then put back
  const lk = ss(seg(t, T.lift, T.lift + .6)) * (1 - ss(seg(t, T.potDown, T.potDown + .5)));
  LIFT_POT.m.position.y = lk * .036; LIFT_POT.m.position.x = lk * -.014; LIFT_POT.m.rotation.z = lk * .15;
  ring.visible = lk > .3 && S1(t) > .5 && sp === 1; ring.position.set(LIFT_POT.g.position.x, .0007, LIFT_POT.z + .002);
  // Pip
  const ps = pipState(t); pip.root.visible = ps.k > .002;
  if (pip.root.visible) { pip.pose(ps.pose); pip.root.position.set(ps.x, ps.y, ps.z); pip.body.scale.x = ps.dir; pip.body.rotation.z = ps.rot; pip.root.rotation.x = -(Math.PI / 2) * (1 - ps.k); }
  shP.visible = pip.root.visible; shP.position.set(ps.x, .0004, ps.z); shP.scale.setScalar(ps.k);
  const pipTip = () => { pip.root.updateMatrixWorld(true); const tp = A.trunkTip('pip', ps.pose); return stage(pip.at(tp[0], tp[1]), pip); };   // matrices first: otherwise carried things trail one frame behind
  // Tortoise
  const ts = tortState(t); tort.root.visible = ts.k > .002;
  if (tort.root.visible) { tort.pose(ts.pose); tort.root.position.set(ts.x, 0, ts.z); tort.body.scale.x = ts.dir; tort.root.rotation.x = -(Math.PI / 2) * (1 - ts.k); }
  shT.visible = tort.root.visible; shT.position.set(ts.x, .0004, ts.z); shT.scale.setScalar(ts.k);
  // the cook (meadow only)
  const ck = S1(t, .108); cook.root.visible = ck > .002 && (sp === 1 || sp === 4) && !(t > CLOSE0 && t < LN(2).start - .1);
  if (cook.root.visible) {
    const up = lk, wave = sp === 4 && t > T.night - 1 ? Math.sin(t * 5) : 0;
    cook.pose({ armL: up > .05 ? 2.4 * up + .25 : .25, armR: up > .05 ? 2.4 * up + .25 : (wave ? 2.4 + wave * .3 : .25), blink: blinkAt(t, 2.1), eyes: (t > T.bump && t < T.bump + 1.5) || inLine(17, t) ? 'wide' : 'open', mouth: t > T.bump && t < T.bump + 1.5 ? 'o' : (t > LN(18).start && t < LN(19).end) ? 'grin' : 'smile' });
    cook.root.position.set(-.163, 0, .106); cook.root.rotation.x = -(Math.PI / 2) * (1 - ck); cook.body.rotation.z = Math.sin(t * 1.1) * .02;
  }
  shC.visible = cook.root.visible; shC.position.set(-.163, .0004, .106); shC.scale.setScalar(ck);
  // Mum
  const ms = mumState(t); mum.root.visible = ms.k > .002;
  if (mum.root.visible) { mum.pose(ms.pose); mum.root.position.set(ms.x, ms.y, ms.z); mum.body.scale.x = ms.dir; mum.body.rotation.z = ms.rot * ms.dir; mum.root.rotation.x = -(Math.PI / 2) * (1 - ms.k); }
  shM.visible = mum.root.visible; shM.position.set(ms.x, .0004, ms.z + .003); shM.scale.set(1.3 * ms.k, 1, .7);
  // branch + nest (spread 3), resting on Mum's back, later on the fork
  const s3 = S3(t, BR.z); branchG.visible = s3 > .01 && sp === 3;
  if (branchG.visible) { const px = brPivot(t), ang = branchAngle(t); branchG.position.set(px, BR.y * s3, BR.z); branchG.rotation.z = ang; branchM.position.set(BR.x0 - px, 0, 0); nestM.position.set(BR.x0 - px + NEST_U, .002, .0004); branchG.scale.setScalar(Math.max(.01, s3)); }
  // the forked stick: lying on the bank → carried by Pip → stood beside Mum → slid under the branch
  fork.visible = s3 > .01 && sp === 3;
  if (fork.visible) {
    if (t < T.pickFork + .3) { fork.position.set(-.1, .002 * s3, .238); fork.rotation.set(-1.3, 0, 0); /* lying on the grass pointing away from us, tipped up a little so it reads */ fork.scale.setScalar(Math.max(.01, s3)); }
    else if (t < T.setFork) { const tp = pipTip(); const up = ss(seg(t, T.pickFork + .3, T.pickFork + .55)); fork.position.set(tp.x + ps.dir * .003, Math.max(.024, tp.y), ps.z + .003); fork.rotation.set(-1.3 * (1 - up), 0, -1.45 * ps.dir * up);   /* carried level, pointing ahead of Pip from his trunk tip (below Mum's head, clear of his body) */ fork.scale.setScalar(1); }
    else { const k1 = eio(seg(t, T.setFork, T.setFork + .6)), k2 = eio(seg(t, T.slide, T.slide + 1.3)); fork.position.set(lerp(.104, FORK_AT.x, k2), 0, lerp(.166, FORK_AT.z, k2)); fork.rotation.set(0, 0, lerp(-1.45 * ps.dir, 0, k1)); }
  }
  // the cooking pot Pip fetches; it rolls straight back to the cook
  carryPot.visible = sp === 3 && t > T.fetch + .9 && t < T.plonk + .1;
  if (carryPot.visible) {
    if (t < T.place) { const tp = pipTip(); carryPot.position.set(tp.x + ps.dir * .006, Math.max(0, tp.y - .012), ps.z + .003); carryPot.rotation.set(0, 0, 0); }
    else if (t < T.roll) { carryPot.position.set(.072, 0, .158); carryPot.rotation.set(0, 0, Math.sin((t - T.place) * 14) * .12); }
    else { const k = eio(seg(t, T.roll, T.plonk)); carryPot.position.set(lerp(.072, -.215, k), 0, .158); carryPot.rotation.set(0, 0, k * 14); }
  }
  // ducks
  const s3d = S3(t, .2); duck.root.visible = s3d > .002 && sp === 3 && !(t > LN(66).start - .1 && t < LN(77).start - .1);   // Mother Duck steps away while Pip and Mum talk (she stood in front of Pip), back at the cut before the wobble
  if (duck.root.visible) { duck.pose({ blink: blinkAt(t, .4), eyes: t > T.safe ? 'happy' : 'open', quack: inLine(55, t) || (t > T.wobble && t < T.wobble + 1.2) ? Math.abs(Math.sin(t * 9)) : t > T.safe ? Math.abs(Math.sin(t * 6)) * .7 : 0, flap: (t > T.wobble && t < T.wobble + 1.2) || t > T.safe ? .5 + .5 * Math.sin(t * 14) : 0 }); duck.root.position.set(-.045, 0, .2); duck.body.scale.x = 1; duck.root.rotation.x = -(Math.PI / 2) * (1 - s3d); }
  shD.visible = duck.root.visible; shD.position.set(-.045, .0004, .2); shD.scale.setScalar(s3d);
  cache.dl = [];
  dlings.forEach((c, i) => {
    const d = duckState(i, t); c.root.visible = d.vis && sp === 3 && d.k > .01;
    if (!c.root.visible) return; c.pose(d.pose); c.root.position.set(d.x, d.y * (d.y > .001 ? d.k : 1), d.z); c.body.scale.x = d.dir; c.body.rotation.z = d.rot; c.root.scale.setScalar(Math.max(.01, d.k));
  });
  // the leaf rubbing on the print, the pebbles, the floating mint leaf, the clay strip, the notes
  rubLeaf.root.visible = sp === 1 && t > T.leafDown && t < T.held && S1(t) > .5;
  if (rubLeaf.root.visible) { rubLeaf.pose({ k: ss(seg(t, T.appear, T.appear + 1.6)) }); rubLeaf.root.position.set(PX, .0015 + (1 - back(seg(t, T.leafDown, T.leafDown + .5), 1.5)) * .02, PZ + .004); rubLeaf.root.rotation.set(-1.15, 0, .3); }
  pebbles.forEach((m, i) => {
    const t0 = T.pebs[i], on = sp === 1 && t > t0 && t < LN(28).start + .5; m.visible = on; if (!on) return;
    const base = [-.002 + i * .007, 0, .238 - (i === 1 ? .003 : 0)], k = back(seg(t, t0, t0 + .3), 2);
    if (t < T.pick) { m.position.set(base[0], 0, base[2]); m.scale.setScalar(Math.max(.01, k)); m.rotation.set(0, 0, 0); }
    else if (t < T.drop) { const tp = pipTip(), kk = eio(seg(t, T.pick, T.pick + .6)); m.position.set(lerp(base[0], tp.x + (i - 1) * .004, kk), lerp(0, tp.y - .002 + (i % 2) * .003, kk), base[2]); m.rotation.set(0, 0, kk * (i - 1) * 1.2); }
    else { const tp0 = [base[0] - .004 + i * .002, .2], kk = seg(t, T.drop, T.drop + .4); m.position.set(lerp(m.position.x, tp0[0], kk), Math.max(0, m.position.y * (1 - kk * kk)), base[2] + .004); m.rotation.z += .02; }
  });
  floatLeaf.visible = sp === 2 && t > T.leaf0 && t < T.leaf0 + 5.5 && S2(t) > .5;
  if (floatLeaf.visible) { const k = seg(t, T.leaf0, T.leaf0 + 5.5); floatLeaf.position.set(lerp(-.02, .14, k), .0008 + Math.sin(t * 3) * .0004, .186 + Math.sin(k * 5) * .003); floatLeaf.rotation.set(-1.2, 0, Math.sin(t * 2) * .3); }
  clay.visible = sp === 2 && S2(t, .085) > .05; clay.position.set(.1, 0, .084); clay.rotation.set(-.62, 0, 0); clay.scale.setScalar(Math.max(.01, S2(t, .085)));
  const noteT = [[T.call1, .12, .05], [T.call2, .14, .052], [T.note3, MINT_B.x, MINT_B.z - .002]];
  notes.forEach((m, i) => { const [t0, x, z] = noteT[i], life = i === 2 ? 1.4 : 2.2, k = seg(t, t0, t0 + life); m.visible = k > 0 && k < 1 && (i < 2 ? sp === 1 : sp === 2); if (!m.visible) return; const sc = (i === 2 ? .8 : 1) * Math.sin(Math.min(1, k * 3) * Math.PI / 2) * (1 - seg(k, .75, 1)); m.position.set(x + Math.sin(k * 7) * .008, .045 + k * .05, z); m.scale.setScalar(Math.max(.01, sc)); m.rotation.z = Math.sin(k * 9) * .25; });
  // Zzz over the sleeping Tortoise
  const zOn = tort.root.visible && ts.pose.sleep && sp === 4 && t > LN(90).start - .3;
  zz.forEach((z, i) => { const per = 2.4, ph = (((t + i * per / 3) % per) + per) % per / per; z.visible = zOn; if (!zOn) return; z.position.set(ts.x + .014 + ph * .006 + Math.sin(ph * 6) * .003, .018 + ph * .022, ts.z + .006); z.scale.setScalar(Math.sin(ph * Math.PI) * .9 + .1); z.rotation.z = -.2 + Math.sin(ph * 5) * .2; });
  // lights
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const lcol = { 1: '#fff3e0', 2: '#fff6e0', 3: '#f2fff0', 4: '#ffc08a' }[sp];
  sun2.color.set(lcol); sun2.intensity = (2.6 - (sp === 4 ? .5 : 0)) * open + .25; sun2.position.set(sp === 4 ? -.5 : -.35, sp === 4 ? .35 : .55, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(sp === 4 ? '#ffd2b0' : '#cfe6ff'); hemi.intensity = .2 + .5 * open;
  scene.environmentIntensity = .42 * (1 - open) + .35 * open; scene.backgroundIntensity = .58;
  // camera
  { const si2 = shotIndex(t); for (const h of HIDE) if (h.card.root.visible && bgHidden(si2, h)) { h.card.root.visible = false; if (h.sh) h.sh.visible = false; } }
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper; post.dof.maxCoc = 14 * RQ;
  post.vig.uniforms.warm.value = sp === 4 ? .18 : .1; post.vig.uniforms.amt.value = .3; post.bloom.strength = .1;
  for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); post.composer.render();
  // overlay anchors (screen space, 1920x1080)
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  cache.pipFace = null; cache.nest = null;
  if (pip.root.visible) { an.PIP = face(pip, A.PIP_PTS.face, A.PIP_PTS.r); cache.pipFace = an.PIP && an.PIP.c; }
  if (mum.root.visible) an.MUM = face(mum, A.MUM_PTS.face, A.MUM_PTS.r);
  if (tort.root.visible) an.TORTOISE = face(tort, A.TORT_PTS.face, A.TORT_PTS.r);
  dlings.forEach((c, i) => { if (c.root.visible) cache.dl[i] = toScreen(c.at(265, 165)); });
  if (branchG.visible) { const nv = new THREE.Vector3(); nestM.getWorldPosition(nv); cache.nest = toScreen(nv); }
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, { TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), chars: charRects(),
    memory: [{ t0: LN(41).start + .1, t1: LN(41).end + .2, at: [cache.pipFace ? clamp(cache.pipFace[0] + 520, 420, 1500) : 1300, 250], img: memMum, puffs: [[-300, 200, 16], [-250, 150, 24]] },
      { t0: LN(71).start + .2, t1: LN(72).end, at: [cache.pipFace ? clamp(cache.pipFace[0] - 560, 420, 1500) : 600, 240], img: memLog, puffs: [[-300, 200, 16], [-250, 150, 24]] }],
    sub: { t0: WD(94, 'subscribe') - .1, y: 870 } });
};
const PARTS = new Map([[pip, [[330, 180 + A.PIP.PT, 1100, 940 + A.PIP.PT]]], [mum, [[190, 170 + A.MUM.PT, 1320, 1080 + A.MUM.PT]]], [tort, [[60, 200, 780, 525]]], [cook, [[160 + A.HIPPO.L, 20 + A.HIPPO.T, 700 + A.HIPPO.L, 1040 + A.HIPPO.T]]], [duck, [[120, 140, 700, 725]]], ...dlings.map(d => [d, [[70, 90, 400, 410]]])]);
const HIDE = [
  { name: 'cook', card: cook, sh: shC, static: true, pos: t => (spreadAt(t) === 1 || spreadAt(t) === 4) ? [-.163, 0, .106, 1] : null },
  { name: 'duck', card: duck, sh: shD, static: true, pos: t => spreadAt(t) === 3 ? [-.045, 0, .2, 1] : null },
  { name: 'tort', card: tort, sh: shT, bgOnly: true, pos: t => { const s = tortState(t); return [s.x, 0, s.z, s.dir]; } },
  { name: 'pip', card: pip, sh: shP, bgOnly: true, pos: t => { const s = pipState(t); return [s.x, s.y, s.z, s.dir]; } },
  { name: 'mum', card: mum, sh: shM, bgOnly: true, pos: t => (spreadAt(t) === 4 || (spreadAt(t) === 3 && camAt(t).tgt.x < -.08)) ? (s => [s.x, s.y, s.z, s.dir])(mumState(t)) : null },   // spread 3: only corner shots that don't show the branch
];
const NAMES = new Map([[pip, 'Pip'], [mum, 'Mum'], [tort, 'Tortoise'], [cook, 'Cook'], [duck, 'Duck'], ...dlings.map((d, i) => [d, 'Duckling' + (i + 1)])]);
function charRects() {   // [{who, r: one part's screen rect, whole: union rect, depth: distance / focus distance}]
  const out = [], C = cam.position, F = post.dof.focus || 1;
  for (const [card, parts] of PARTS) {
    if (!card.root.visible) continue; card.root.updateMatrixWorld(true);
    const rs = []; let ok = true;
    for (const [x0, y0, x1, y1] of parts) { let a = [1e9, 1e9, -1e9, -1e9]; for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { const q = toScreen(card.at(px, py)); if (!q) { ok = false; break; } a = [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[0]), Math.max(a[3], q[1])]; } rs.push(a); }
    if (!ok) continue;
    const whole = rs.reduce((u, r) => [Math.min(u[0], r[0]), Math.min(u[1], r[1]), Math.max(u[2], r[2]), Math.max(u[3], r[3])]);
    const depth = card.root.getWorldPosition(new THREE.Vector3()).distanceTo(C) / F;
    for (const r of rs) out.push({ who: NAMES.get(card), r, whole, depth });
  }
  return out;
}
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);
window.QA = (t0, t1, dt = .2) => {
  const issues = [], last = {};
  for (let t = t0; t <= t1; t += dt) {
    window.render(t); const cr = charRects(), tr = HUD.RECTS.slice();
    for (const c of cr) for (const x of tr) { const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]); }
    const seen = new Set();
    for (const c of cr) {
      if (seen.has(c.who)) continue; seen.add(c.who);
      const cx = (c.whole[0] + c.whole[2]) / 2, prev = last[c.who], moving = prev && Math.abs(cx - prev) > 25; last[c.who] = cx;
      const vis = inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole));
      if (!moving && vis > .02 && vis < .97) issues.push([+t.toFixed(2), `${c.who} cropped (${Math.round(vis * 100)}% in frame${c.depth >= 1.3 ? ", background" : ""})`]);   // strict: any character half in frame, in focus or not
    }
    for (const x of tr) if (x.r[0] < 8 || x.r[1] < 8 || x.r[2] > W - 8 || x.r[3] > H - 4) issues.push([+t.toFixed(2), `${x.k} off-screen`]);
    for (const k of CARDS) {
      if (!k.root.visible) continue; const g = k.c.getContext('2d'), w = k.c.width, h = k.c.height, A2 = d => { for (let i = 3; i < d.length; i += 4) if (d[i] > 8) return true; return false; };
      const L = A2(g.getImageData(0, 0, 1, h).data), R = A2(g.getImageData(w - 1, 0, 1, h).data), Tp = A2(g.getImageData(0, 0, w, 1).data);
      if (L || R || Tp) issues.push([+t.toFixed(2), `CARD CROP ${NAMES.get([...PARTS.keys()].find(q => q.root === k.root)) || 'prop card'}: ${[L && 'left', R && 'right', Tp && 'top'].filter(Boolean).join('+')}`]);
    }
  }
  const runs = []; for (const [t, m] of issues) { const r = runs.find(q => q.m === m && t - q.t1 <= dt * 1.5); if (r) r.t1 = t; else runs.push({ m, t0: t, t1: t }); }
  return runs.sort((a, b) => a.t0 - b.t0).map(r => `${r.t0.toFixed(1)}-${r.t1.toFixed(1)}  ${r.m}`);
};
window.PROPQA = () => {
  const out = [];
  POPS.forEach((r, i) => {
    const img = r.m.userData.tex.image; if (!img.getContext) return;
    const w = img.width, h = img.height, d = img.getContext('2d').getImageData(0, 0, w, h).data, Al = (x, y) => d[(y * w + x) * 4 + 3] > 8;
    let L = 0, R = 0, Tp = 0; for (let y = 0; y < h; y++) { if (Al(0, y)) L++; if (Al(w - 1, y)) R++; } for (let x = 0; x < w; x++) if (Al(x, 0)) Tp++;
    if (L + R + Tp) out.push(`PROP CUT pop#${i} spread ${r.sp} x=${r.g.position.x.toFixed(3)} z=${r.z.toFixed(3)}: left ${L} right ${R} top ${Tp} px`);
  });
  for (let i = 0; i < POPS.length; i++) for (let j = i + 1; j < POPS.length; j++) {
    const a = POPS[i], c = POPS[j]; if (a.sp !== c.sp || Math.abs(a.z - c.z) > .0004) continue;
    const ax0 = a.g.position.x + a.box[0], ax1 = a.g.position.x + a.box[2], cx0 = c.g.position.x + c.box[0], cx1 = c.g.position.x + c.box[2];
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT spread ${a.sp}: pop#${i} x=${a.g.position.x.toFixed(3)} and pop#${j} x=${c.g.position.x.toFixed(3)} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { fork, pip, pipTip: t => { window.render(t); const ps = pipState(t), tp = A.trunkTip("pip", ps.pose); pip.root.updateMatrixWorld(true); const v = pip.at(tp[0], tp[1]); S.worldToLocal(v); return { tip: [v.x, v.y, v.z], fork: fork.position.toArray(), rot: fork.rotation.toArray().slice(0, 3), pip: [ps.x, ps.z, ps.dir], trunk: ps.pose.trunk }; }, TEX, POPS, post, T, TURNS, SEG, CUTS, DUR, chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })), pip: t => pipState(t) };
window.render(0);
window.READY = true;
