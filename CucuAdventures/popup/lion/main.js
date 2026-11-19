// The Tiny Mouse Who Saved the King (v2) — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Engine: CucuAdventures/popup/engine (from the lemo-opuscar paper-popup demo, MIT). Every time comes from timeline.json
// (the voiceover moved to film time by engine/timeline.py), so a new voiceover re-syncs the picture.
// ?res=2 renders 3840x2160 (4K); default 1920x1080 for checks.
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
const leoTalk = talkOf('LEO'), miloTalk = talkOf('MILO');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;

// book + page turns
const AH1 = LN(0).words[0].s, AH2 = LN(0).words[1].s, ACHOO = LN(0).words[2].s + .14;
const CLOSE0 = LN(2).start + .1, SHUT = CLOSE0 + 2.0, OPEN0 = SHUT + 1.15, OPEN1 = OPEN0 + 2.4;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const TA = turn(LN(11).end + .3, 1, 2), TB = turn(WD(19, 'right') - .15, 2, 1), TC = turn(LN(40).start + 1.6, 1, 3),
  TDn = turn(LN(50).end + .15, 3, 2), TE = turn(WD(56, 'ran') + .95, 2, 3), TF = turn(LN(70).end + .05, 3, 4);
const TURNS = [TA, TB, TC, TDn, TE, TF];
const END0 = LN(79).start + 1.2, SHUT2a = WD(79, 'end') - .8, SHUT2 = SHUT2a + 1.3, RISE0 = OPEN1 - .3;
const SEG = { 1: [[-100, CLOSE0]], 2: [], 3: [] };
{ let cur = 1, rise = RISE0; for (const tr of TURNS) { SEG[cur].push([rise, tr.a]); cur = tr.to === 4 ? 1 : tr.to; rise = tr.b - .6; } SEG[cur].push([rise, END0]); }
const spreadAt = t => { let s = 1; for (const tr of TURNS) if (t >= tr.a + .45) s = tr.to; return s; };
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[sp]) { const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7), dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45)); k = Math.max(k, Math.min(up, dn)); }
  return k;
}

// ================= the room =================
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
for (const [col, x, z, r] of [['#f2b632', -.1, .5, .5], ['#e8513f', .3, .44, -.4]]) {
  const g = new THREE.Group(), m = (geo, c) => new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: .5 }));
  const body = m(new THREE.CylinderGeometry(.0038, .0038, .15, 6), col), wood = m(new THREE.CylinderGeometry(.0038, .0008, .018, 6), '#e8c79a'), lead = m(new THREE.CylinderGeometry(.0008, .0001, .004, 6), col === '#e8513f' ? '#c22' : '#333');
  wood.position.y = .084; lead.position.y = .095; g.add(body, wood, lead); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); g.rotation.set(0, r, Math.PI / 2); g.position.set(x, .0038, z); scene.add(g);
}

// ================= the book =================
const cover = coverCanvases((x, cx, cy, r) => {
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#9fdcff'); g.addColorStop(.62, '#d9f4ff'); g.addColorStop(.63, '#8fd06e'); g.addColorStop(1, '#6fb553');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .12, r);
}, { cloth: '#9c2f2a', gold: '#ffd84f', lines: [['The Tiny Mouse', '150px "Lilita One"', .3], ['Who Saved', '150px "Lilita One"', .48], ['the King', '190px "Lilita One"', .67], ['a Cucu Adventures pop-up book', '600 54px Fredoka', .8]] });
const book = makeBook(cover, '#9c2f2a'); scene.add(book.root);
const S = book.stage, K = book.sky;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (.1 + R() * .4), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const dots = (x, seed, n, cols) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(R() * PW, R() * PH, (5 + R() * 6) * RQ, 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); } };
const stripes = (x, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a / 2})`; x.fillRect(0, PH * i / n, PW, PH / n); } };
const pathOn = (x, pts, w, col, edge) => { x.lineCap = 'round'; x.lineJoin = 'round'; const go = () => { x.beginPath(); x.moveTo(...pts[0]); for (let i = 1; i < pts.length - 1; i++) x.quadraticCurveTo(pts[i][0], pts[i][1], (pts[i][0] + pts[i + 1][0]) / 2, (pts[i][1] + pts[i + 1][1]) / 2); x.lineTo(...pts[pts.length - 1]); }; go(); x.lineWidth = (w + 20) * RQ; x.strokeStyle = edge; x.stroke(); go(); x.lineWidth = w * RQ; x.strokeStyle = col; x.stroke(); };
const TEX = {
  sky1: page(x => { grad(x, [[0, '#5fc0f2'], [.65, '#bfe9fb'], [1, '#e9f9ec']]); clouds2d(x, 3, 'rgba(255,255,255,.6)'); }),
  night: page(x => { grad(x, [[0, '#1b2a63'], [.7, '#33479a'], [1, '#5468b0']]); const R = mulberry(21); for (let i = 0; i < 240; i++) { x.beginPath(); x.arc(R() * PW, R() * PH * .85, (1 + R() * 2.6) * RQ, 0, TAU); x.fillStyle = `rgba(255,248,220,${.4 + R() * .6})`; x.fill(); } }),
  sunset: page(x => { grad(x, [[0, '#ff8fa3'], [.45, '#ffb36b'], [.8, '#ffe08a'], [1, '#fff1c4']]); clouds2d(x, 8, 'rgba(255,214,230,.7)'); }),
  ground1: page(x => { grad(x, [[0, '#7cc65a'], [1, '#98d873']]); stripes(x, 10, .06); pathOn(x, [[gx(-.01), gz(.12)], [gx(.0), gz(.17)], [gx(-.04), gz(.22)], [gx(-.02), gz(.3)]], 150, '#efd69c', '#d9bb7c'); dots(x, 5, 170, ['#ffffff', '#ffe066', '#ff9ec1', '#b58cff']); }),
  sky2: page(x => { grad(x, [[0, '#ffcf6b'], [.6, '#ffe9a8'], [1, '#fff6d8']]); clouds2d(x, 5, 'rgba(255,255,255,.65)'); }),
  ground2: page(x => { grad(x, [[0, '#c3e26f'], [1, '#b2d95e']]); stripes(x, 10, .06); pathOn(x, [[gx(-.13), gz(.11)], [gx(-.05), gz(.155)], [gx(.08), gz(.165)], [gx(.25), gz(.15)]], 140, '#f3dc9e', '#d9bb7c'); dots(x, 9, 170, ['#ffffff', '#ff6b6b', '#4a7bff', '#ffd23f']); }),
  sky3: page(x => { grad(x, [[0, '#7fd8c0'], [.7, '#c9f2e3'], [1, '#eafbf0']]); x.save(); x.globalCompositeOperation = 'lighter'; for (let i = 0; i < 5; i++) { const x0 = PW * (.1 + i * .2); x.beginPath(); x.moveTo(x0, 0); x.lineTo(x0 + 140 * RQ, 0); x.lineTo(x0 + 420 * RQ, PH); x.lineTo(x0 + 220 * RQ, PH); x.closePath(); x.fillStyle = 'rgba(255,255,230,.12)'; x.fill(); } x.restore(); }),
  ground3: page(x => { grad(x, [[0, '#4f9d48'], [1, '#64b259']]); stripes(x, 8, .05); pathOn(x, [[gx(-.25), gz(.15)], [gx(-.1), gz(.145)], [gx(.05), gz(.15)], [gx(.25), gz(.16)]], 150, '#c9a877', '#a8875a'); dots(x, 11, 180, ['#e8a33a', '#f2c14e', '#ffffff', '#ff9ec1']); }),
};
const SKY = { 1: TEX.sky1, 2: TEX.sky2, 3: TEX.sky3, 4: TEX.sunset }, GROUND = { 1: TEX.ground1, 2: TEX.ground2, 3: TEX.ground3, 4: TEX.ground1 };

// ================= pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? (z >= .155 && item.h < .045), box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] }; POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };
const LEO_X = -.012, LEO_Z = .14;
// --- spread 1: Leo's Jungle (green + sky blue) ---
popper(1, P.hill(.26, .085, '#b9e6a0', '#97d07c', 11, { bumps: 3 }), -.11, 0, .012);
popper(1, P.hill(.27, .095, '#ace08f', '#8bc971', 12, { bumps: 3 }), .11, 0, .014);
popper(1, P.hill(.22, .05, '#8fd06e', '#6fb553', 13, { bumps: 2, dots: ['#fff', '#ffe066'] }), -.16, 0, .04);
popper(1, P.hill(.22, .048, '#8fd06e', '#6fb553', 14, { bumps: 2, dots: ['#fff', '#ff9ec1'] }), .15, 0, .042);
popper(1, A.palm(.13, 3), -.19, 0, .05, { sway: .025 }); popper(1, A.palm(.115, 4), .205, 0, .045, { sway: .025, flip: true });
const tree1 = popper(1, A.giantTree(.2), LEO_X, 0, .07, { sway: .004 });
popper(1, P.lolliTree(.07, '#4fae4c', '#3a8a3a', 21), -.14, 0, .08, { sway: .02 });
popper(1, P.lolliTree(.058, '#6fcc55', '#4ea93e', 22), .205, 0, .09, { sway: .02 });
popper(1, P.bush(.07, .03, '#4fae4c', '#3a8a3a', 31, '#e8413a'), -.17, 0, .12);
popper(1, P.bush(.05, .022, '#5cbb52', '#44953e', 32), .2, 0, .17);
popper(1, P.mushroom(.022, '#f08a2e', 1), .1, 0, .2); popper(1, P.mushroom(.016, '#e8513f', 2), .115, 0, .205);
popper(1, A.rock(.04, 1), -.1, 0, .175);
{ const R0 = mulberry(90); for (const [x, z] of [[-.2, .2], [-.17, .27], [-.09, .27], [.06, .27], [.135, .23], [.17, .26], [.205, .225], [-.05, .29], [.03, .29]]) popper(1, P.flower(.014 + R0() * .007, ['#ff7aa8', '#ffd23f', '#ffffff', '#b58cff'][(R0() * 4) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }
for (const [x, z, h] of [[-.205, .235, .02], [.205, .275, .02]]) popper(1, P.fern(h, 140 + Math.round(x * 100)), x, 0, z, { sway: .05 });
popper(1, P.bush(.06, .026, '#4fae4c', '#3a8a3a', 33, '#ff6fa0'), -.125, 0, .24);
// --- spread 2: Milo's Berry Path (warm yellow + berry red) ---
popper(2, P.hill(.27, .085, '#ffdf7e', '#f2c45a', 41, { bumps: 3 }), -.11, 0, .012);
popper(2, P.hill(.26, .09, '#ffd36b', '#e9b64a', 42, { bumps: 3 }), .12, 0, .014);
popper(2, P.hill(.22, .048, '#d6e87a', '#b7cf5a', 43, { bumps: 2, dots: ['#fff', '#ff6b6b'] }), -.15, 0, .04);
popper(2, P.hill(.22, .05, '#d6e87a', '#b7cf5a', 44, { bumps: 2, dots: ['#fff', '#4a7bff'] }), .15, 0, .042);
popper(2, A.sunflower(.075), -.205, 0, .06, { sway: .03 }); popper(2, A.sunflower(.065), .215, 0, .065, { sway: .03 });
const home = popper(2, A.rootHome(.07), -.13, 0, .1);
const doorItem = A.leafDoor(.026);
const door = new THREE.Group(); { const m = cutMesh({ ...doorItem, ax: (doorItem.pad / P.PPM) / doorItem.w }, { backCol: '#3f9934' }); door.add(m); door.position.set(-.07 * 1.3 * .12, 0, .0008); home.g.add(door); }
popper(2, P.bush(.07, .036, '#4fae4c', '#3a8a3a', 51, '#e8413a'), .0, 0, .115);
popper(2, P.bush(.06, .03, '#5cbb52', '#44953e', 52, '#4a7bff'), .065, 0, .1);
popper(2, A.rock(.032, 2), .105, 0, .175);
popper(2, P.lolliTree(.085, '#f29a3a', '#d27a22', 53), .175, 0, .1, { sway: .02 });
{ const R0 = mulberry(70); for (const [x, z] of [[-.19, .2], [-.15, .27], [-.07, .25], [.04, .27], [.14, .25], [.2, .21], [-.21, .27]]) popper(2, P.flower(.014 + R0() * .007, ['#ff7aa8', '#ffd23f', '#ffffff', '#ff6b6b'][(R0() * 4) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }
const basket = popper(2, A.basket(.05), -.062, 0, .158, { s: .4 });
const BASKET_BERRIES = [0, 1, 2, 3, 4].map(i => { const m = cutMesh(A.berry(.008, i % 2 ? '#4a7bff' : '#e8413a'), { s: .3 }); basket.m.add(m); m.position.set([-.0052, -.0018, .0018, .0052, 0][i], [.0096, .0099, .0099, .0096, .0122][i], .0006 + (i === 4 ? .0004 : 0)); return m; });
// --- spread 3: the Deep Jungle (deep greens + turquoise) ---
{ const R1 = mulberry(7); for (let i = 0; i < 11; i++) popper(3, P.pine(.11 + R1() * .04, '#5fbf9a', '#47a17f', 300 + i), -.22 + i * .044, 0, .01 + (i % 2) * .004 + i * .0003, { sway: .01 }); }
popper(3, A.stream(.44, .016), 0, 0, .03, { dir: 1 });
for (let i = 0; i < 6; i++) popper(3, P.pine(.09 + (i % 3) * .015, '#2f8f55', '#236b40', 320 + i), [-.2, .17, .21, .13, -.21, .09][i], 0, .045 + (i % 2) * .005 + i * .0012, { sway: .015 });
const TREE3 = { x: -.06, h: .24 };
popper(3, A.branchTree(TREE3.h), TREE3.x, 0, .062);
popper(3, P.fern(.024, 151), -.21, 0, .2, { sway: .05 }); popper(3, P.fern(.022, 152), .2, 0, .21, { sway: .05 }); popper(3, P.fern(.018, 153), .12, 0, .12, { sway: .04 });
popper(3, P.mushroom(.022, '#b58cff', 3), .16, 0, .17); popper(3, P.log(.06), .1, 0, .095);
popper(3, A.leafPile(.04), -.02, 0, .147, { only: t => t < WD(43, 'snap') ? 1 : 1 - ss(seg(t, WD(43, 'snap'), WD(43, 'snap') + .15)) });
popper(3, P.flower(.018, '#ff7aa8', 3), -.107, 0, .128, { sway: .08 }); popper(3, P.flower(.015, '#ffd23f', 5), -.122, 0, .133, { sway: .08 });   // behind Milo's run (z .158-.165)
const rock3 = popper(3, A.rock(.034, 3), .028, 0, .158);
{ const R0 = mulberry(50); for (const [x, z] of [[-.17, .27], [-.08, .26], [.07, .27], [.17, .25], [.21, .28]]) popper(3, P.flower(.013 + R0() * .006, ['#ff7aa8', '#ffd23f', '#ffffff'][(R0() * 3) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }

// mechanisms: sun on a stick, clouds on strings, sky slats (days) + moon on a string
const sun = new THREE.Group(); sun.add(cutMesh(P.sunOnStick(.02, .09))); sun.position.set(.12, -.12, .006); S.add(sun);
const clouds = [];
for (const [x, y, w, sd] of [[-.13, .22, .06, 1], [.15, .235, .05, 2], [.02, .265, .042, 3]]) { const g = new THREE.Group(); g.add(cutMesh(P.cloud(w, sd))); for (const dx of [-.15, .2]) { const th = thread(.2); th.position.set(w * dx, 0, -.0004); g.add(th); } g.position.set(x, y, .03); K.add(g); clouds.push({ g, y, ph: x * 30 }); }
const moon = new THREE.Group(); { moon.add(cutMesh(P.moon(.016))); const th = thread(.3); th.position.set(.004, 0, -.0004); moon.add(th); moon.position.set(-.13, .5, .024); K.add(moon); }
const SLATS = [];
{ const n = 4, w = (BW - .006) / n, h = BD - .03;
  for (let i = 0; i < n; i++) {
    const g = new THREE.Group(); g.position.set(-BW / 2 + .003 + w * (i + .5), .03 + h / 2, .0035);
    const mk = (tex, side, flipU) => { const geo = new THREE.PlaneGeometry(w, h), uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) { const u = uv.getX(k), v = uv.getY(k); uv.setXY(k, (i + (flipU ? 1 - u : u)) / n, (.03 + v * h) / BD); } const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: tex, roughness: .9, side })); m.receiveShadow = true; return m; };
    g.add(mk(TEX.sky1, THREE.FrontSide, false), mk(TEX.night, THREE.BackSide, true)); K.add(g); SLATS.push(g);
  } }

// ================= characters (cards redrawn per pose, quantised) =================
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
  return { root, body, hm,
    pose(p) { const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 24) / 24 : v); if (k === key) return; key = k; draw(c.getContext('2d'), p); t.needsUpdate = true; },
    at(px, py) { return new THREE.Vector3((px - ax * cw) * (hm / ch), (ay * ch - py) * (hm / ch), .001).applyMatrix4(body.matrixWorld); } };
}
const leo = dynCard(A.LEO.SW, A.LEO.SH, .108, .5, A.LEO.SG / A.LEO.SH, A.drawLeo);
const leoLie = dynCard(A.LEO.LW, A.LEO.LH, .074, .5, A.LEO.LG / A.LEO.LH, A.drawLeoLie);
const leoNet = dynCard(A.LEO.NW, A.LEO.NH, .085, .5, 110 / A.LEO.NH, A.drawLeoNet);
const milo = dynCard(A.MILO.W, A.MILO.H, .016, .5, A.MILO.G / A.MILO.H, A.drawMilo);
const monk = [0, 1].map(() => dynCard(A.MONKEY.W, A.MONKEY.H, .044, .5, A.MONKEY.G / A.MONKEY.H, A.drawMonkey));
const deer = dynCard(A.DEER.W, A.DEER.H, .08, .5, A.DEER.G / A.DEER.H, A.drawDeer);
const birds = [0, 1, 2].map(() => dynCard(A.BIRD.W, A.BIRD.H, .014, .5, .5, A.drawBird));
const fly = dynCard(A.BUTTERFLY.W, A.BUTTERFLY.H, .012, .5, .5, A.drawButterfly);
const beetle = dynCard(A.BEETLE.W, A.BEETLE.H, .011, .5, .5, A.drawBeetle);
for (const c of [leo, leoLie, leoNet, milo, deer, beetle]) S.add(c.root);
const flyG = new THREE.Group(); { const th = thread(.25); th.position.set(0, .004, -.0004); flyG.add(fly.root, th); S.add(flyG); }
monk[0].root.position.set(-.088, .118, .003); monk[1].root.position.set(.09, .124, .003); monk[1].body.scale.x = -1;
for (const m of monk) tree1.g.add(m.root);
const birdG = birds.map((b, i) => { const g = new THREE.Group(); const th = thread(.12); th.position.set(0, .006, -.0004); g.add(b.root, th); g.position.set([-.16, -.06, .17][i], [.19, .215, .2][i], .045); K.add(g); return g; });
const zz = [0, 1, 2].map(i => { const m = cutMesh(A.zLetter(.009 + i * .002)); S.add(m); return m; });
const shL = blobShadow(.03, .4), shLie = blobShadow(.04, .4), shM = blobShadow(.006, .4); S.add(shL, shLie, shM);
const netFlat = new THREE.Group(); netFlat.add(cutMesh(A.netFlat(.07), { shadow: false })); netFlat.rotation.x = -Math.PI / 2; S.add(netFlat);
const promiseStar = new THREE.Group(); { promiseStar.add(cutMesh(P.star(.015, '#ffd23f'), { s: .35 })); const th = thread(.3); th.position.set(0, .009, -.0004); promiseStar.add(th); S.add(promiseStar); }
const shareBerries = [0, 1].map(i => { const g = new THREE.Group(); g.add(cutMesh(A.berry(.012, i ? '#4a7bff' : '#e8413a'), { s: .3 })); S.add(g); return g; });
// four ropes from the net's top knot up to the branch
const BR = (() => { const x0 = TREE3.x - TREE3.h * 1.5 / 2, wid = TREE3.h * 1.5, tx = x0 + wid * .16, ex = x0 + wid * .97;
  const u = x => clamp((x - tx) / (ex - tx), 0, 1); return { tx, ex, top: x => TREE3.h * (1 - lerp(.2, .23, u(x))), bot: x => TREE3.h * (1 - lerp(.3, .27, u(x))) }; })();
const ROPE_X = [-.085, -.05, .01, .045], NET = { x: -.02, z: .1, hang: .133 };
const ropeMat = new THREE.MeshStandardMaterial({ color: '#c99a5e', roughness: .8 });
const ropes = ROPE_X.map(() => { const m = new THREE.Mesh(new THREE.CylinderGeometry(.0009, .0009, 1, 6), ropeMat); m.castShadow = false; S.add(m); return m; });
const knots = ROPE_X.map(x => { const m = new THREE.Mesh(new THREE.TorusGeometry(.0028, .0011, 6, 14), ropeMat); m.position.set(x, BR.top(x) - .0035, .0648); m.castShadow = false; S.add(m); return m; });
function setRope(m, a, b) { const d = new THREE.Vector3().subVectors(b, a), L = d.length(); m.position.copy(a).addScaledVector(d, .5); m.scale.set(1, L, 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [], CONF = [], LEAFBURST = [];
const sparkle = particles(quad, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(2.4, 1.9, .9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 160, billboard((i, t) => {
  const R = mulberry(i * 13 + 5);
  if (i < 100) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.2, .2, R()), y: k * (.08 + R() * .1), z: lerp(.02, .28, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 100) % SPARK.length]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU; return { x: e[1] + Math.cos(a) * .012 * k, y: e[2] + .004 + k * .012, z: e[3] + Math.sin(a) * .006, s: .004 * Math.sin(k * Math.PI), spin: t * 3 };
})); S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 16 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .6; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k); return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
})); S.add(puffs); PS.push(puffs);
const confCols = ['#ff5a5a', '#ffd23f', '#5ac8ff', '#7ee07a', '#ff8fd0', '#ffffff'];
const conf = particles(new THREE.PlaneGeometry(.0026, .0017), new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, roughness: .8 }), 180, (i, t) => {
  const e = CONF[i % CONF.length]; if (!e) return null; const R = mulberry(i * 11 + 2), t0 = e[0] + R() * .4, life = 1.6 + R() * .6, k = (t - t0) / life; if (k < 0 || k > 1) return null;
  const vx = (R() - .5) * .08, vy = .07 + R() * .06, vz = (R() - .5) * .04, tt = k * life;
  return { x: e[1] + vx * tt, y: Math.max(.001, e[2] + vy * tt - .14 * tt * tt), z: e[3] + vz * tt, rx: tt * 9 + i, ry: tt * 7, rz: tt * 5, s: 1, col: new THREE.Color(confCols[i % confCols.length]) };
});
conf.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(180 * 3).fill(1), 3); S.add(conf); PS.push(conf);
const leafMats = ['#e8a33a', '#c9612e', '#f2c14e', '#7fbf4f'].map(c => cutMesh(P.leafBit(c)).userData.front.material);
for (let li = 0; li < 4; li++) { const lp = particles(new THREE.PlaneGeometry(.006, .004), leafMats[li], 10, (i, t) => {
  const e = LEAFBURST[0]; if (!e) return null; const R = mulberry(li * 50 + i * 7), k = (t - e[0]) / 2.2; if (k < 0 || k > 1) return null; const tt = k * 2.2;
  return { x: e[1] + (R() - .5) * .09 * tt, y: Math.max(.001, .005 + (.06 + R() * .04) * tt - .05 * tt * tt), z: e[3] + (R() - .5) * .04 * tt, rx: tt * 4 + i, ry: tt * 3, rz: tt * 5, s: 1 };
}); S.add(lp); PS.push(lp); }

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .62;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .3, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .05, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  leoUp: WD(3, 'leo'), roar1: WD(4, 'roared'), roarAsk: WD(4, 'can'), roar2: LN(4).end + .25, wow: LN(5).start,
  monkeys: WD(7, 'waved'), deer: WD(7, 'bowed'), birds: WD(7, 'sang'), loves: LN(8).start, sleeping: WD(8, 'sleeping'), nap: LN(9).start, napEnd: LN(9).end,
  snore: LN(10).start, shh: WD(10, 'shh'), nobody: LN(11).start, almost: WD(11, 'almost'),
  door: WD(12, 'named') - .3, miloOut: WD(12, 'milo'), toBush: LN(14).start, fly0: WD(17, 'butterfly') - .3, chase: LN(19).start, hop: WD(19, 'hop'), around: WD(19, 'around'),
  landed: WD(20, 'landed'), whatIs: WD(20, 'what'), bounce: LN(22).start, ran: WD(23, 'ran'), across: WD(23, 'across'),
  ah1: LN(25).words[0].s, ah2: LN(25).words[1].s, achoo2: LN(25).words[2].s + .14, flewLand: WD(26, 'landed'), whoWoke: LN(27).start,
  pawUp: WD(29, 'put'), pawDown: WD(29, 'down'), laugh: WD(31, 'ha'), should: LN(32).start, lifted: WD(33, 'lifted'), thank: LN(35).start, runOff: LN(36).start,
  days: LN(37).start, beetle: LN(38).start, flip: WD(38, 'animals'), leoProud: WD(39, 'leo'), walk1: LN(40).start,
  sniff: WD(41, 'mmm'), look: LN(42).start, step: WD(43, 'he'), snap: WD(43, 'snap'), pulled: WD(47, 'pulled'), quiet: LN(49).start, help: LN(50).start,
  ears: WD(53, 'ears'), memory: LN(55).start, drop: WD(56, 'dropped'), run2: WD(56, 'ran'), arrive: TE.b + 3.4,
  teeth: WD(59, 'teeth'), climb: WD(60, 'ran'), count: [WD(60, 'one'), WD(60, 'two'), WD(60, 'three'), WD(60, 'four', 1)],
  nibble: LN(61).start, snaps: [WD(62, 'snap'), WD(62, 'snap', 1), WD(62, 'snap', 2), WD(65, 'snap')], free: WD(66, 'free'), hooray: WD(66, 'hooray'),
  lower: WD(67, 'lowered'), ride: TF.b - .4, clap: WD(71, 'clap'), evening: LN(72).start, berry1: WD(72, 'one'), berry2: WD(72, 'one', 1),
  moral: LN(76).start, bye: LN(77).start, sub: WD(79, 'subscribe'),
};
const NET_FALL = T.snaps[3] + .05, NET_LAND = NET_FALL + .4;
const MILO_FRONT = [LEO_X + .034, 0, .2];

// ================= choreography =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
const arc = (t, t0, t1, a, b, h) => { const k = seg(t, t0, t1); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k) + 4 * h * k * (1 - k), lerp(a[2], b[2], k)]; };
function along(t, keys) {   // piecewise path [[t, x, y, z]...] with eased segments; walk phase from distance travelled
  if (t <= keys[0][0]) return { p: keys[0].slice(1), moving: false, ph: 0 };
  let dist = 0;
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ...a] = keys[i], [t1, ...b] = keys[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    if (t < t1) { const k = eio(seg(t, t0, t1)), p = a.map((v, j) => lerp(v, b[j], k)); dist += L * k; return { p, moving: L > 1e-4 && k > 0 && k < 1, ph: dist / .0055 * Math.PI }; }
    dist += L;
  }
  return { p: keys[keys.length - 1].slice(1), moving: false, ph: dist / .0055 * Math.PI };
}
const S1 = t => spreadK(1, t, LEO_Z, 0), S2 = t => spreadK(2, t, .15, 0), S3 = t => spreadK(3, t, .12, 0);
const pt = (card, px, py) => { card.root.updateMatrixWorld(true); const v = card.at(px, py); S.worldToLocal(v); return v; };

function leoState(t) {
  const L = { mode: 'none', x: LEO_X, z: LEO_Z, k: 1, shake: 0, squash: 1,
    stand: { eyes: 'open', mouth: 'smile', blink: blinkAt(t), tailT: t * 2, armR: 0, talk: 0, brow: 'flat' },
    lie: { eyes: 'closed', mouth: 'smile', headUp: 0, wrinkle: 0, jerk: 0, pawR: 0, tailT: t * 1.3, blink: blinkAt(t) },
    net: { eyes: 'open', mouth: 'worried', brow: 'sad', struggle: 0, talk: 0, blink: blinkAt(t) }, netY: NET.hang, swing: 0 };
  const St = L.stand, Li = L.lie, N = L.net, talk = leoTalk(t);
  const sneeze = (a1, a2, ach) => {
    Li.wrinkle = Math.max(seg(t, a1, a1 + .4) * .6 * (1 - seg(t, a1 + .6, a2)), seg(t, a2, a2 + .4)) * (t < ach ? 1 : 0);
    if (t >= ach - .25 && t < ach) { Li.jerk = -ss(seg(t, ach - .25, ach)) * 1.2; Li.eyes = 'squeeze'; Li.mouth = 'o'; }
    if (t >= ach && t < ach + .5) { Li.jerk = lerp(1.4, 0, eo(seg(t, ach, ach + .5))); Li.eyes = 'squeeze'; Li.mouth = 'roar'; }
    L.squash = t >= ach && t < ach + .35 ? 1 + Math.sin(seg(t, ach, ach + .35) * Math.PI) * .08 : 1;
  };
  if (t < OPEN0) {   // cold open
    L.mode = 'lie'; L.k = S1(t); sneeze(AH1, AH2, ACHOO);
    if (t >= ACHOO + .5) { Li.eyes = t > ACHOO + 1.4 ? 'wide' : 'closed'; Li.headUp = ss(seg(t, ACHOO + 1.2, ACHOO + 2)); Li.mouth = t > ACHOO + 1.4 ? 'o' : 'smile'; }
    return L;
  }
  if (t < TA.a + 1) {   // chapter 1
    const up = back(seg(t, T.leoUp, T.leoUp + .55), 1.7), lieDown = T.napEnd + .1;
    if (t < lieDown + .2) { L.mode = 'stand'; L.k = Math.min(up, 1 - ss(seg(t, lieDown, lieDown + .45))); }
    else { L.mode = 'lie'; L.k = Math.min(back(seg(t, lieDown + .4, lieDown + .95), 1.6), S1(t)); }
    if (t >= T.leoUp && t < T.roar1) St.mouth = 'grin';
    const roar = (t0, d) => { const k = seg(t, t0, t0 + d); if (k > 0 && k < 1) { St.mouth = 'roar'; St.eyes = 'squeeze'; St.brow = 'angry'; L.shake = Math.sin(k * Math.PI) * .7; St.sway = Math.sin(t * 13) * .005 * Math.sin(k * Math.PI); } };
    roar(T.roar1 - .05, 1.4); roar(T.roar2, 1.7);
    if (t >= T.wow && t < LN(6).start) { St.mouth = 'grin'; St.eyes = 'happy'; }
    if (inLine(6, t, 0, .3)) { St.talk = talk; St.mouth = 'grin'; St.armR = ss(seg(t, LN(6).start, LN(6).start + .35)) * (1 - ss(seg(t, LN(6).end, LN(6).end + .3))) * (.85 + Math.sin(t * 5) * .1); }
    if (t >= T.monkeys && t < T.loves) { St.eyes = 'happy'; St.mouth = 'grin'; }
    if (t >= T.sleeping - .1 && t < T.nap) { const k = seg(t, T.sleeping - .1, T.nap); St.mouth = 'yawn'; St.eyes = 'closed'; St.armR = Math.sin(k * Math.PI) * .5; }
    if (t >= T.nap && t < lieDown) { St.talk = talk; St.eyes = t < WD(9, 'nobody') ? 'happy' : 'open'; St.brow = t > WD(9, 'nobody') ? 'up' : 'flat'; }
    Li.snore = Math.sin(t * 2.4);
    return L;
  }
  if (t < TC.a + 1) {   // chapters 2-4 on Leo's page
    if (t < TB.b - .6) return L;
    L.mode = 'lie'; L.k = S1(t); Li.snore = Math.sin(t * 2.4);
    if (t < T.flewLand + 2) sneeze(T.ah1, T.ah2, T.achoo2);
    if (t >= T.achoo2 + .5) { Li.eyes = 'open'; Li.headUp = ss(seg(t, T.achoo2 + 1.0, T.whoWoke)); Li.mouth = 'o'; }
    if (inLine(27, t, 0, .2)) { Li.talk = talk; Li.mouth = 'flat'; Li.brow = 'angry'; }
    if (t > LN(27).end + .2 && t < LN(29).start) { Li.brow = 'angry'; Li.mouth = 'flat'; }
    if (t >= LN(29).start) { Li.headUp = 1; Li.eyes = 'open'; Li.brow = 'flat'; Li.mouth = 'smile'; Li.look = [.5, .5]; }
    Li.pawR = Math.max(Math.sin(seg(t, T.pawUp, T.pawDown + .3) * Math.PI) * .9, t > T.lifted ? ss(seg(t, T.lifted, T.lifted + .5)) * .9 * (1 - ss(seg(t, T.runOff + 1.5, T.runOff + 2.2))) : 0);
    if (inLine(31, t, 0, .3)) { Li.talk = talk; Li.mouth = t > T.laugh ? 'grin' : 'smile'; Li.eyes = t > T.laugh - .2 ? 'happy' : 'open'; Li.brow = 'up'; if (t > T.laugh) L.shake = .6; }
    if (inLine(34, t, 0, .2)) { Li.talk = talk; Li.mouth = 'smile'; }
    if (t > T.runOff + 2.2) { Li.headUp = 1 - ss(seg(t, T.runOff + 4.5, T.runOff + 5.5)); Li.eyes = t > T.runOff + 5 ? 'closed' : 'happy'; Li.look = [0, 0]; }
    if (t >= T.leoProud - .1) {   // stands up proud, walks to the page edge, the page turns
      if (t < T.leoProud + .2) { L.mode = 'lie'; L.k = 1 - ss(seg(t, T.leoProud - .1, T.leoProud + .25)); return L; }
      L.mode = 'stand'; L.k = Math.min(back(seg(t, T.leoProud - .1, T.leoProud + .45), 1.6), S1(t)); St.eyes = 'happy'; St.mouth = 'grin';
      const w = along(t, [[T.leoProud + .8, LEO_X, 0, LEO_Z], [TC.a - .05, .165, 0, LEO_Z]]); L.x = w.p[0]; if (w.moving) { St.walk = w.ph * .45; St.stride = 1; St.eyes = 'open'; }
    }
    return L;
  }
  if (t < TDn.a + 1) {   // deep jungle: the walk, the trap
    if (t < TC.b - .6) return L;
    if (t < T.snap) {
      L.mode = 'stand'; L.z = .14; L.k = S3(t);
      const w = along(t, [[TC.b - .4, -.19, 0, .14], [TC.b + 1.9, -.075, 0, .14], [T.step, -.075, 0, .14], [T.step + .9, -.02, 0, .14]]);
      L.x = w.p[0]; if (w.moving) { St.walk = w.ph * .45; St.stride = 1; }
      St.eyes = 'happy'; St.mouth = 'smile';
      if (inLine(41, t, 0, .2)) { St.talk = talk; St.eyes = t > T.sniff - .2 ? 'closed' : 'happy'; St.mouth = t > T.sniff - .2 && !talk ? 'o' : 'grin'; }
      return L;
    }
    L.mode = 'net'; L.x = NET.x; L.z = NET.z; L.k = S3(t);
    L.netY = lerp(.075, NET.hang, back(seg(t, T.snap + .05, T.snap + 1.1), 1.3));
    L.swing = Math.sin((t - T.snap) * 2.2) * .12 * Math.exp(-(t - T.snap) * .25);
    N.eyes = 'wide'; N.mouth = 'o'; N.brow = 'up';
    if (t > LN(45).start - .1) { N.eyes = 'open'; N.brow = 'sad'; N.mouth = 'worried'; }
    if (inLine(45, t)) { N.talk = talk; N.eyes = 'wide'; }
    if (inLine(47, t)) { const s = Math.sin((t - T.pulled) * 3.5); N.struggle = s; L.swing += s * .05; N.eyes = 'squeeze'; N.mouth = 'flat'; }
    if (inLine(48, t, 0, .2)) { N.talk = talk; N.eyes = 'open'; N.brow = 'sad'; }
    if (t >= T.quiet && t < T.help) { N.eyes = 'open'; N.look = [0, -.5]; }
    if (inLine(50, t, 0, .3)) { N.talk = talk; N.mouth = talk ? 'roar' : 'o'; N.eyes = 'wide'; N.brow = 'sad'; }
    return L;
  }
  if (t < TF.a + 1) {   // the rescue
    if (t < TE.b - .6) return L;
    if (t < NET_LAND) {
      L.mode = 'net'; L.x = NET.x; L.z = NET.z; L.k = S3(t);
      const drops = T.snaps.filter(s => t > s).length;
      L.netY = NET.hang - Math.min(drops, 3) * .006 - (t > NET_FALL ? ss(seg(t, NET_FALL, NET_LAND)) * (NET.hang - .072) : 0);
      L.swing = Math.sin(t * 1.4) * .02 + T.snaps.slice(0, 3).reduce((s, x0) => s + (t > x0 ? Math.sin((t - x0) * 3.5) * .06 * Math.exp(-(t - x0) * 1.5) : 0), 0) + Math.min(drops, 3) * .035;
      N.eyes = 'open'; N.brow = 'sad'; N.mouth = 'worried'; N.look = [.4, -.3];
      if (t >= T.arrive - 1.5 && t < LN(58).start) { N.eyes = 'wide'; N.mouth = 'o'; N.brow = 'up'; }
      if (inLine(58, t, 0, .2)) { N.talk = talk; N.eyes = t < WD(58, 'but') ? 'wide' : 'open'; N.brow = t < WD(58, 'but') ? 'up' : 'sad'; }
      if (t > LN(59).end) { N.eyes = 'open'; N.brow = 'up'; N.mouth = 'smile'; N.look = [-.4, -.6]; }
      if (t > T.snaps[0]) { N.mouth = 'grin'; N.eyes = 'wide'; }
      return L;
    }
    L.x = NET.x; L.z = NET.z + .01;
    if (t < T.lower + .3) { L.mode = 'stand'; L.k = Math.min(back(seg(t, NET_LAND, NET_LAND + .5), 1.6), 1 - ss(seg(t, T.lower - .1, T.lower + .3))); St.eyes = 'happy'; St.mouth = 'grin'; St.armR = t > T.free - .2 && t < T.free + 2 ? .9 + Math.sin(t * 5) * .1 : 0; return L; }
    L.mode = 'lie'; L.k = Math.min(back(seg(t, T.lower + .25, T.lower + .8), 1.6), S3(t)); Li.headUp = 1; Li.eyes = 'open'; Li.look = [.7, .4];
    if (inLine(68, t, 0, .2) || inLine(69, t, 0, .2)) { Li.talk = talk; Li.brow = t < WD(69, 'but') ? 'sad' : 'flat'; Li.mouth = 'smile'; }
    if (inLine(70, t, 0, .4)) { Li.eyes = 'happy'; Li.mouth = 'grin'; }
    return L;
  }
  if (t < TF.b - .6) return L;   // best friends: sunset on Leo's page
  L.x = LEO_X; L.z = LEO_Z;
  if (t < T.evening + .35) { L.mode = 'stand'; L.k = Math.min(S1(t), 1 - ss(seg(t, T.evening - .1, T.evening + .35))); St.eyes = 'happy'; St.mouth = 'grin'; St.sway = Math.sin(t * 3) * .01; return L; }
  if (t < T.bye + .25) {
    L.mode = 'lie'; L.k = Math.min(back(seg(t, T.evening + .3, T.evening + .85), 1.6), 1 - ss(seg(t, T.bye - .05, T.bye + .25))); Li.headUp = .7; Li.eyes = 'happy'; Li.mouth = 'smile';
    if (t > LN(72).start + 1 && t < LN(74).start) Li.eyes = 'open';
    if (inLine(74, t, 0, .2)) { Li.talk = talk; Li.eyes = 'happy'; }
    return L;
  }
  L.mode = 'stand'; L.k = Math.min(back(seg(t, T.bye + .2, T.bye + .7), 1.6), S1(t)); St.eyes = 'happy'; St.mouth = 'grin';
  if (inLine(77, t, 0, .3)) St.talk = talk;
  St.armR = t > T.bye + .7 && t < LN(78).end + .5 ? .9 + Math.sin(t * 5) * .12 : 0;
  return L;
}

const BR_Y = x => BR.top(x) - .0006;
function miloState(t) {
  const M = { vis: false, x: 0, y: 0, z: .18, rot: 0, k: 1, pose: { eyes: 'open', mouth: 'smile', blink: blinkAt(t, 1.1), armL: .25, armR: .25 } }, p = M.pose, talk = miloTalk(t);
  const walking = w => { if (w.moving) { p.walk = w.ph; p.stride = 1; M.y += Math.abs(Math.sin(w.ph)) * .0008; p.armL = .3 + Math.sin(w.ph) * .5; p.armR = .3 - Math.sin(w.ph) * .5; } };
  const set = q => { [M.x, M.y, M.z] = q; };
  const perch = () => { const [hx, hy] = A.LEO_PTS.lieHeadTop(0), n = pt(leoLie, hx, hy + 40); return [n.x, n.y, LEO_Z + .006]; };
  if (t < CLOSE0 + 1.0) {   // cold open
    M.vis = true; const base = perch();
    if (t < ACHOO) { set(base); const b = Math.abs(Math.sin(t * 3.2)); M.y += b * .003 * (t < ACHOO - .4 ? 1 : 0); p.eyes = 'happy'; p.mouth = 'open'; p.armL = p.armR = 2.2 + b * .5; }
    else {
      const up = eo(seg(t, ACHOO, ACHOO + .7)), fall = ss(seg(t, CLOSE0 - .2, CLOSE0 + .7));
      M.x = base[0] + .03 * up - .022 * fall; M.y = Math.max(0, base[1] + .02 * up + Math.sin((t - ACHOO) * 1.4) * .002 * (1 - fall) - .05 * fall); M.z = base[2] + .01 * up;
      M.rot = (Math.sin((t - ACHOO) * 1.1) * .5 + (t - ACHOO) * .25) * (1 - fall); p.eyes = 'wide'; p.mouth = 'o'; p.armL = p.armR = 2.7 + Math.sin(t * 4) * .2;
      M.k = 1 - ss(seg(t, CLOSE0 + .55, CLOSE0 + 1.0));
    }
    return M;
  }
  if (t < TA.a + .6) {   // "almost nobody"
    if (t < T.almost - .2) return M;
    M.vis = true; M.k = S1(t); const k = back(seg(t, T.almost - .2, T.almost + .35), 1.6);
    set([-.125, lerp(-.016, .022, k), .232]); p.eyes = t > T.almost + .6 ? 'open' : 'wide'; p.look = [.6, -.2]; p.mouth = t > WD(11, 'nobody') + .2 ? 'grin' : 'o';
    return M;
  }
  if (t < TB.a + .6) {   // chapter 2, the Berry Path
    if (t < T.miloOut - .05) return M;
    M.vis = true; M.k = S2(t);
    if (t < T.miloOut + .45) { set(arc(t, T.miloOut - .05, T.miloOut + .45, [-.13, .002, .102], [-.11, 0, .14], .012)); p.eyes = 'happy'; p.mouth = 'open'; p.armL = p.armR = 2.4; return M; }
    if (t < T.hop - .35) {
      const w = along(t, [[T.miloOut + .45, -.11, 0, .14], [T.toBush, -.11, 0, .14], [T.toBush + 1.0, -.03, 0, .15], [T.chase, -.03, 0, .15], [T.hop - .35, .082, 0, .16]]);
      set(w.p); walking(w);
      if (inLine(13, t)) { p.talk = talk; p.mouth = 'grin'; p.armR = 2.4 + Math.sin(t * 5) * .3; p.eyes = 'happy'; }
      if (t > T.toBush + 1.0 && t < LN(15).start) { const k = Math.sin(t * 3); p.armL = k > 0 ? 2.6 : .4; p.armR = k > 0 ? .4 : 2.6; p.look = [0, -.6]; }
      if (inLine(15, t, 0, .1)) { p.talk = talk; p.eyes = 'happy'; M.rot = Math.sin(t * 3) * .08; p.armL = p.armR = 1.2 + Math.sin(t * 3) * .5; }
      if (inLine(16, t, 0, .8)) { p.eyes = 'happy'; p.mouth = 'grin'; M.y += Math.abs(Math.sin(t * 3)) * .002; M.rot = Math.sin(t * 3) * .1; p.armL = p.armR = 2.3; }
      if (t > T.fly0 && t < LN(18).start) { p.look = [.8, -.3]; p.eyes = 'wide'; p.mouth = 'o'; }
      if (inLine(18, t, 0, .1)) { p.talk = talk; p.eyes = 'happy'; p.armR = 2.4; }
      return M;
    }
    if (t < T.hop + .25) { set(arc(t, T.hop - .35, T.hop + .25, [.082, 0, .16], [.128, 0, .165], .02)); p.armL = p.armR = 2.6; p.eyes = 'happy'; p.mouth = 'open'; return M; }
    const w2 = along(t, [[T.hop + .25, .128, 0, .165], [T.around, .15, 0, .14], [T.around + .5, .19, 0, .085], [T.around + .9, .2, 0, .12], [TB.a - .1, .205, 0, .15]]); set(w2.p); walking(w2); p.eyes = 'happy'; p.mouth = 'open';
    return M;
  }
  if (t < TC.a + 1) {   // chapter 2-4 on Leo's page
    if (t < TB.b - .3) return M;
    M.vis = true; M.k = S1(t);
    const nose = () => { const n = pt(leoLie, 800, 640); return [n.x, n.y - .007, LEO_Z + .007]; };
    const pawL = () => { const n = pt(leoLie, 1000, 925); return [n.x, n.y, LEO_Z + .008]; };
    if (t < T.landed) { set(arc(t, TB.b - .3, T.landed, [-.2, .04, LEO_Z + .006], perch(), .04)); M.rot = (t - TB.b) * 6; p.eyes = 'wide'; p.mouth = 'open'; p.armL = p.armR = 2.6; return M; }
    if (t < T.ran) { set(perch()); const b = Math.abs(Math.sin((t - T.landed) * 3.2)); M.y += t > T.bounce - .2 ? b * .003 : 0; p.eyes = 'happy'; p.mouth = 'open'; p.armL = p.armR = 2.2 + b * .4; if (inLine(22, t)) p.talk = talk; if (t < T.bounce - .2) { p.eyes = 'wide'; p.mouth = 'o'; p.armL = p.armR = .6; } return M; }
    if (t < T.across + .7) {
      const n = nose(), pr = perch(), pl = pawL();
      const w = along(t, [[T.ran, ...pr], [T.across - .15, pr[0] - .02, n[1] + .004, n[2]], [T.across + .25, pr[0] + .02, n[1] + .004, n[2]], [T.across + .7, ...pl]]);
      set(w.p); walking(w); p.eyes = 'happy'; p.mouth = 'open'; return M;
    }
    if (t < T.achoo2) { set(pawL()); p.look = [-.5, -.8]; p.eyes = t > T.ah2 ? 'wide' : 'open'; p.mouth = t > T.ah1 ? 'o' : 'smile'; return M; }
    if (t < T.flewLand) {   // thrown outward to the right (well clear of Leo's face), then down in front of him
      const k = seg(t, T.achoo2, T.flewLand), pw = pawL(), apex = [LEO_X + .085, .05, .17], mid = T.achoo2 + (T.flewLand - T.achoo2) * .55;
      if (t < mid) { const u = eo(seg(t, T.achoo2, mid)); set([lerp(pw[0], apex[0], u), lerp(pw[1], apex[1], Math.sin(u * Math.PI / 2)), lerp(pw[2], apex[2], u)]); }
      else { const u = seg(t, mid, T.flewLand); set([lerp(apex[0], MILO_FRONT[0], u), lerp(apex[1], 0, u * u), lerp(apex[2], MILO_FRONT[2], u)]); }
      M.rot = k * TAU; p.eyes = 'wide'; p.mouth = 'o'; p.armL = p.armR = 2.7; return M; }
    if (t < T.runOff) {
      set(MILO_FRONT); p.eyes = 'wide'; p.mouth = 'worried'; p.brow = 'worried'; p.armL = p.armR = .5; p.look = [-.4, -.6];
      if (t < T.flewLand + .25) p.eyes = 'closed';
      if (inLine(28, t, 0, .2)) { p.talk = talk; M.x += Math.sin(t * 12) * .00007; }
      if (t > LN(29).start) p.eyes = 'open';
      if (inLine(30, t, 0, .2)) { p.talk = talk; p.mouth = 'smile'; p.armL = p.armR = 1.5; }
      if (inLine(31, t, 0, .5)) { p.mouth = 'worried'; p.look = [-.2, .3]; }
      if (t >= T.lifted) { p.eyes = 'happy'; p.mouth = 'grin'; p.brow = 'up'; }
      if (inLine(35, t, 0, .2)) { p.talk = talk; const k = seg(t, T.thank, T.thank + .5); M.y = 4 * .006 * k * (1 - k); p.armL = p.armR = 2.5 + Math.sin(t * 5) * .3; }
      return M;
    }
    if (t < T.runOff + 1.4) { const w = along(t, [[T.runOff, ...MILO_FRONT], [T.runOff + 1.4, -.17, 0, .215]]); set(w.p); walking(w); p.eyes = 'happy'; p.mouth = 'grin'; return M; }
    if (t < LN(37).end - .4 || t > T.flip + 2.9) return { ...M, vis: false };
    const w = along(t, [[LN(37).end - .4, -.205, 0, .215], [T.flip - .25, .033, 0, .215], [T.flip + 1.4, .033, 0, .215], [T.flip + 2.9, -.205, 0, .215]]);
    set(w.p); walking(w); p.eyes = 'happy'; p.mouth = 'grin'; M.k = Math.min(S1(t), seg(t, LN(37).end - .4, LN(37).end - .1), 1 - seg(t, T.flip + 2.6, T.flip + 2.9));
    if (t > T.flip - .25 && t < T.flip + .3) { p.armL = p.armR = 2.2; p.mouth = 'open'; }
    if (t > T.flip + .3 && t < T.flip + 1.4) p.armR = 2.4 + Math.sin(t * 5) * .3;
    return M;
  }
  if (t < TDn.b - .6) return M;
  if (t < TE.a + .6) {   // chapter 5, the Berry Path
    M.vis = true; M.k = S2(t); set([-.03, 0, .15]);
    p.look = [0, -.6]; { const k = Math.sin(t * 3); p.armL = k > 0 ? 2.6 : .4; p.armR = k > 0 ? .4 : 2.6; }
    if (inLine(52, t)) { p.talk = talk; p.eyes = 'happy'; p.armL = p.armR = 1.2 + Math.sin(t * 3) * .5; p.look = [0, 0]; }
    if (t > LN(52).end) { p.armL = p.armR = .4; p.look = [.6, -.3]; p.eyes = 'open'; p.mouth = 'o'; }
    if (t > T.ears - .05) { p.earsUp = back(seg(t, T.ears - .05, T.ears + .2), 2); p.eyes = 'wide'; }
    if (inLine(54, t, 0, .1)) { p.talk = talk; p.eyes = 'wide'; p.brow = 'up'; }
    if (inLine(55, t, 0, .1)) { p.talk = talk; p.eyes = 'open'; p.brow = t > WD(55, 'now') ? 'angry' : 'flat'; p.earsUp = 1; p.mouth = 'flat'; p.armL = p.armR = t > WD(55, 'now') ? 1.6 : .4; }
    if (t > LN(55).end) { p.earsUp = 1; p.brow = 'angry'; p.mouth = 'flat'; p.eyes = 'open'; p.look = [.7, 0]; }
    if (t >= T.drop + .45) { const w = along(t, [[T.drop + .45, -.03, 0, .15], [TE.a - .05, .205, 0, .15]]); set(w.p); walking(w); if (w.moving) { p.stride = 1.4; M.rot = -.12; } }
    return M;
  }
  if (t < TE.b - .6) return M;
  if (t < TF.a + .6) {   // chapter 5-6, the Deep Jungle
    M.vis = true; M.k = S3(t);
    const ropeStand = i => [ROPE_X[i] + .0062, BR_Y(ROPE_X[i] + .0062), .0655];
    if (t < T.climb) {
      const w = along(t, [[TE.b - .4, -.2, 0, .165], [T.arrive, .002, 0, .158]]); set(w.p); walking(w);
      if (w.moving) { p.stride = 1.4; M.rot = -.1; p.brow = 'angry'; p.mouth = 'flat'; p.earsUp = 1; }
      else { p.look = [-.4, -.9]; p.eyes = 'wide'; p.mouth = 'open'; p.armL = p.armR = 2.4; }
      if (inLine(57, t, 0, .2)) { p.talk = talk; p.armL = p.armR = 2.5 + Math.sin(t * 5) * .2; }
      if (t > LN(57).end + .2) { p.mouth = 'smile'; p.armL = p.armR = .5; p.eyes = 'open'; }
      if (inLine(59, t, 0, .2)) { p.talk = talk; p.eyes = 'happy'; p.brow = 'up'; p.armR = t > T.teeth - .3 ? 2.2 : .5; p.teeth = t > T.teeth - .1; if (t > T.teeth - .1) p.mouth = 'grin'; }
      return M;
    }
    const trunkX = BR.tx + .012, r0 = ropeStand(0);
    if (t < T.climb + 4.0) {
      const w = along(t, [[T.climb, .002, 0, .158], [T.climb + 1.2, trunkX, 0, .068], [T.climb + 2.6, trunkX, BR_Y(trunkX), .068], [T.climb + 4.0, ...r0]]);
      set(w.p); walking(w); p.eyes = 'open'; p.brow = 'angry'; p.mouth = 'flat';
      if (t > T.climb + 1.2 && t < T.climb + 2.6) { p.armL = p.armR = 2.8 + Math.sin(t * 20) * .2; p.walk = t * 30; p.stride = 1; }
      return M;
    }
    if (t < T.snaps[3] + .2) {
      const at = [T.climb + 4.0, T.snaps[0] + .3, T.snaps[1] + .3, T.snaps[2] + .3];
      let i = 0; for (let j = 0; j < 4; j++) if (t >= at[j]) i = j;
      const here = ropeStand(i), from = i ? ropeStand(i - 1) : here, moveEnd = i === 0 ? at[0] : at[i] + .9;
      const w = along(t, [[at[i], ...from], [moveEnd, ...here]]); set(w.p); walking(w);
      p.brow = 'angry'; p.eyes = 'open'; p.look = [-.6, .6];
      if (!w.moving && t > Math.max(T.nibble, moveEnd)) { M.rot = .38; M.y -= .0028; p.mouth = Math.sin(t * 9) > 0 ? 'o' : 'flat'; p.teeth = true; p.eyes = 'squeeze'; p.armL = p.armR = 1.9; }
      if (t > T.count[0] - .2 && t < T.nibble) { p.eyes = 'happy'; p.mouth = 'grin'; p.look = [0, .5]; }
      if (inLine(64, t, 0, .1)) { p.talk = talk; p.teeth = false; M.rot = 0; p.eyes = 'open'; }
      for (const s of T.snaps) if (t > s && t < s + .35) { p.eyes = 'happy'; p.mouth = 'grin'; p.teeth = false; M.rot = 0; }
      return M;
    }
    const rockTop = [rock3.g.position.x, .0185, rock3.g.position.z + .004];
    if (t < T.snaps[3] + 1.6) { set(arc(t, T.snaps[3] + .2, T.snaps[3] + 1.6, ropeStand(3), rockTop, .02)); p.eyes = 'happy'; p.mouth = 'open'; p.armL = p.armR = 2.6; M.rot = seg(t, T.snaps[3] + .2, T.snaps[3] + 1.6) * TAU; return M; }
    set(rockTop); p.eyes = 'happy'; p.mouth = 'grin'; p.look = [-.6, -.3];
    if (t > T.hooray - .1 && t < T.hooray + 1.6) { p.armL = p.armR = 2.6 + Math.sin(t * 5) * .2; M.y += Math.abs(Math.sin(t * 4)) * .002; }
    if (t > T.lower) { p.eyes = 'open'; p.mouth = 'smile'; p.look = [-.7, -.2]; }
    if (inLine(70, t, 0, .2)) { p.talk = talk; p.eyes = 'happy'; p.armL = 2.4; }
    return M;
  }
  if (t < TF.b - .6) return M;   // sunset
  M.vis = true;
  if (t < T.evening + .2) { const n = pt(leo, 600, 150); set([n.x, n.y, LEO_Z + .006]); p.eyes = 'happy'; p.mouth = 'open'; p.armL = p.armR = 2.5 + Math.sin(t * 4) * .2; M.y += Math.abs(Math.sin(t * 3)) * .002; M.k = S1(t); return M; }
  const beside = [LEO_X + .078, 0, .195];
  if (t < T.evening + .9) { const n = pt(leo, 600, 150); set(arc(t, T.evening + .2, T.evening + .9, [n.x, n.y, LEO_Z + .006], beside, .02)); p.armL = p.armR = 2.5; return M; }
  set(beside); p.eyes = 'happy'; p.mouth = 'smile'; p.look = [-.5, -.4];
  if (inLine(73, t, 0, .1)) { p.talk = talk; M.rot = Math.sin(t * 3) * .08; }
  if (inLine(74, t, 0, .2)) { p.eyes = 'happy'; p.mouth = 'grin'; M.rot = Math.sin(t * 3) * .08; }
  if (t >= T.bye) { p.armR = 2.4 + Math.sin(t * 5) * .3; if (inLine(78, t, 0, .2)) { p.talk = talk; p.armL = 2.4 + Math.sin(t * 5 + 1) * .3; } }
  if (t >= LN(79).start) { const w = along(t, [[LN(79).start, ...beside], [LN(79).start + 1.0, .0, 0, .2]]); set(w.p); walking(w); if (!w.moving) { p.armR = 2.4 + Math.sin(t * 5) * .3; p.armL = .4; p.eyes = 'happy'; p.mouth = 'grin'; p.look = [0, 0]; } }
  M.k = 1 - ss(seg(t, SHUT2 - .5, SHUT2 - .15));   // the last card folds just before the cover reaches it
  return M;
}

// ================= camera =================
// fit(x, yBottom, yTop, z): frame that height with 15 % below (feet stay above the subtitles) and 12 % above
function fit(x, yb, yt, z, o = {}) { const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .13, ty = yb - .15 * h + h / 2 + PG; return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3]; }
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = .95, glide = 0) => SHOTS.push({ t, glide, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys });
const LZ = LEO_Z, LX = LEO_X, LIE_T = .062, STAND_T = .097, NET_B = NET.hang - .085 * (1 - 110 / 1500), MX = MILO_FRONT[0];
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];
const NETFULL = fit(-.02, NET_B - .026, BR.top(-.02) + .014, .085, { aper: 2.2 });   // branch, ropes, Milo and the whole net
shot(0, fit(LX, 0, .075, LZ, { aper: 2.4 }), .93);
shot(ACHOO - .05, fit(LX + .012, 0, .095, LZ), .96);
shotK(LN(1).end + .7, [[LN(1).end + .7, fit(0, 0, .2, .13, { aper: 2.0 })], [CLOSE0 + 1.4, [.0, .36, .62, .0, .03, .15, 32, 2.6]], [SHUT + .2, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN0, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN1, OVER], [T.leoUp - .9, fit(0, 0, .2, .13, { aper: 2.1 })]], .9);
shot(T.roar1 - .2, fit(LX, 0, STAND_T + .01, LZ), .95, 1.1);
shot(LN(6).start - .05, fit(LX + .006, 0, STAND_T + .01, LZ, { sx: .1 }));
shot(LN(7).start + .3, fit(.03, 0, .16, .11, { aper: 2.0 }), .97, .8);
shot(T.loves + .35, fit(LX, 0, STAND_T + .01, LZ), .92, .8);
shot(T.nap, fit(LX, 0, STAND_T + .015, LZ), .96);
shot(T.snore - .05, fit(LX, 0, LIE_T + .012, LZ), .95);
shot(T.nobody - .05, fit(LX, 0, LIE_T + .02, LZ), .97);
shot(T.almost - .45, [-.09, .045, .40, -.122, .03, .232, 30, 2.8], .97);
shot(TA.a + .25, OVER, .99, 1.5);
shot(TA.b + .5, fit(-.1, -.004, .075, .135, { aper: 2.4 }), .95, 1.5);
shot(LN(13).start - .05, fit(-.11, 0, .03, .14, { aper: 2.6 }), .95);
shot(T.toBush - .05, fit(-.035, 0, .045, .14, { aper: 2.5 }), .96);
shot(LN(16).start - .05, fit(-.03, 0, .03, .15, { aper: 2.6 }), .94);
shot(T.fly0 - .2, fit(-.02, 0, .04, .15, { aper: 2.6 }), .96);
shot(T.chase + .1, fit(.055, 0, .07, .14, { aper: 2.4 }), .97);
shot(TB.a + .25, OVER, .99, 1.5);
shot(TB.b + .5, fit(LX - .03, 0, .09, LZ), .97, 1.5);
shot(LN(21).start - .05, fit(LX, 0, LIE_T + .02, LZ), .95);
shot(T.ran - .05, fit(LX, -.004, LIE_T + .012, LZ + .006, { aper: 2.5 }), .96);
shot(T.ah1 - .05, fit(LX, -.004, LIE_T + .008, LZ + .006, { aper: 2.6 }), .93);
shot(T.achoo2 - .05, fit(LX + .01, -.014, .075, LZ + .03, { aper: 2.4 }), .97);
shot(T.whoWoke - .05, fit(LX + .012, -.016, LIE_T + .012, LZ + .04, { aper: 2.5 }), .97);
shot(LN(28).start - .05, fit(MX, 0, .03, .2, { aper: 2.7, e: .5 }), .95);
shot(LN(29).start - .05, fit(LX + .015, -.016, LIE_T + .01, LZ + .04, { aper: 2.4 }), .96);
shot(LN(30).start - .05, fit(MX, 0, .03, .2, { aper: 2.7, e: .5 }), .95);
shot(LN(31).start - .05, fit(LX + .012, -.016, LIE_T + .012, LZ + .04, { aper: 2.5 }), .95);
shot(T.should - .05, fit(LX + .015, -.016, LIE_T + .01, LZ + .04, { aper: 2.4 }), .97);
shot(LN(34).start - .05, fit(LX + .012, -.016, LIE_T + .012, LZ + .04, { aper: 2.5 }), .96);
shot(LN(35).start - .05, fit(MX, 0, .035, .2, { aper: 2.7, e: .5 }), .95);
shot(T.runOff - .05, fit(-.06, -.012, .085, .19, { aper: 2.3 }), .97);
shot(T.days + .4, fit(0, 0, .22, .12, { aper: 2.0 }), .98, 1.0);
shot(T.beetle - .2, fit(.04, 0, .035, .214, { aper: 2.6, e: .3 }), .97, 1.0);
shot(LN(39).start - .05, fit(LX, 0, STAND_T + .01, LZ), .95);
shot(T.walk1 + .1, fit(.07, 0, .12, LZ, { aper: 2.2 }), .98);
shot(TC.a + .25, OVER, .99, 1.5);
shot(TC.b + .5, fit(-.12, 0, .12, .14, { aper: 2.2 }), .97, 1.5);
shot(LN(41).start - .05, fit(-.04, 0, STAND_T + .03, .14, { aper: 2.4 }), .97);
shot(T.look - .05, fit(-.02, 0, .03, .147, { aper: 2.8 }), .93);
shot(LN(43).start - .05, fit(-.04, 0, STAND_T + .015, .14, { aper: 2.3 }), .97);
shot(T.snap + .3, fit(NET.x - .01, 0, .2, .1, { aper: 2.2 }), .97);
shot(LN(45).start - .05, fit(NET.x, NET_B - .01, NET.hang + .012, NET.z, { aper: 2.4 }), .95);
shot(LN(46).start - .05, fit(NET.x - .01, 0, .2, .1, { aper: 2.2 }), .97);
shot(LN(48).start - .05, fit(NET.x, NET_B - .01, NET.hang + .012, NET.z, { aper: 2.4 }), .93);
shot(T.quiet - .05, fit(NET.x, 0, .21, .1, { aper: 2.1 }), .99);
shot(T.help - .05, fit(NET.x, NET_B - .01, NET.hang + .012, NET.z, { aper: 2.4 }), .95);
shot(TDn.a + .25, OVER, .99, 1.5);
shot(TDn.b + .5, fit(-.03, 0, .04, .15, { aper: 2.6 }), .95, 1.5);
shot(T.memory - .05, fit(-.03, 0, .03, .15, { aper: 2.6 }), .95);
shot(T.drop - .05, fit(.0, 0, .07, .15, { aper: 2.4 }), .98);
shot(TE.a + .25, OVER, .99, 1.5);
shot(TE.b + .5, fit(-.15, 0, .06, .165, { aper: 2.4 }), .98, 1.5);   // Milo's run starts at x -.2: framed with room on the left
shot(T.run2 + 5.07, fit(-.03, 0, .075, .158, { aper: 2.4 }), .98);   // cut before he leaves: his whole run to the rock stays in view
shot(LN(57).start - .05, fit(.0, 0, .045, .155, { aper: 2.6, e: .25 }), .96);
shot(LN(58).start - .05, fit(NET.x, NET_B - .01, NET.hang + .012, NET.z, { aper: 2.4 }), .95);
shot(LN(59).start - .05, fit(.002, 0, .03, .158, { aper: 2.7 }), .93);
{ const tx = BR.tx + .012, y1 = BR_Y(tx), r0x = ROPE_X[0] + .0062;
  shotK(T.climb - .05, [[T.climb - .05, fit(.002, 0, .06, .158, { aper: 2.4 })], [T.climb + 1.2, fit(tx + .01, -.01, .06, .075, { aper: 2.4 })], [T.climb + 2.6, fit(tx + .01, y1 - .035, y1 + .025, .07, { aper: 2.4 })], [T.climb + 4.0, fit(r0x, y1 - .04, y1 + .03, .068, { aper: 2.4 })]]); }
shot(T.count[0] - .25, NETFULL, .99);
shot(T.nibble - .05, fit(ROPE_X[0] + .01, BR_Y(ROPE_X[0]) - .02, BR_Y(ROPE_X[0]) + .02, .066, { aper: 2.7 }), .92);
shot(T.snaps[0] - .3, NETFULL, .99);
shot(LN(64).start - .05, fit(ROPE_X[3] + .01, BR_Y(ROPE_X[3]) - .02, BR_Y(ROPE_X[3]) + .022, .066, { aper: 2.7 }), .9);
shot(T.snaps[3] - .05, fit(-.02, 0, .21, .1, { aper: 2.1 }), .98);
shot(T.free - .1, fit(-.005, 0, STAND_T + .015, .12, { aper: 2.3 }), .96);
shot(T.lower - .1, fit(.0, 0, .07, .13, { aper: 2.4 }), .93);
shot(LN(70).start - .05, fit(.035, .01, .04, .162, { aper: 2.7, sx: .25 }), .95);
shot(TF.a + .25, OVER, .99, 1.5);
shot(TF.b + .5, fit(LX, 0, .2, .12, { aper: 2.0 }), .97, 1.5);
shot(T.clap + .3, fit(LX, 0, STAND_T + .03, LZ, { aper: 2.2 }), .96, .9);
shot(T.evening - .05, fit(LX + .03, 0, LIE_T + .015, LZ + .02, { aper: 2.3 }), .95);
shot(LN(75).start + .4, fit(LX + .01, -.012, .15, LZ + .01, { aper: 2.1 }), .96, .9);
shot(T.bye + .3, fit(LX + .03, 0, STAND_T + .03, LZ + .03, { aper: 2.2 }), .97, .8);
shotK(LN(79).start + .6, [[LN(79).start + .6, fit(0, -.012, .2, .15, { aper: 2.1 })], [SHUT2a, fit(0, 0, .09, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .9);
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
function camAt(t) { let s = SHOTS[0]; for (const X of SHOTS) if (t >= X.t) s = X; const v = s.f(t); return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7] }; }

// ================= overlay data =================
const cache = {};
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const leoFaceImg = (() => { const c = cv(A.LEO.SW * RQ, A.LEO.SH * RQ); A.drawLeo(c.getContext('2d'), { eyes: 'happy', mouth: 'smile', armR: .9 }); return c; })();
const lyric = (id, from = 0) => { const ws = LN(id).words.slice(from); const half = ws.findIndex(w => /basket/i.test(w.w)) + 1; const row = a => [a.map(w => w.w).join(' '), a.map(w => [w.w, w.s])]; return half > 0 && half < ws.length ? [row(ws.slice(0, half)), row(ws.slice(half))] : [row(ws)]; };
const GREEN = { ribbon: '#2f8f4e' };
const SIGNS = [
  { t0: OPEN1 - .1, t1: OPEN1 + 3.4, rib: 'Chapter 1', title: 'The Sleepy King' },
  { t0: T.roarAsk, t1: T.roar2 + 1.5, rib: 'Join in!', title: 'Roar like Leo!', big: 72, col: '#ffb347', ...GREEN },
  { t0: T.shh - .1, t1: T.nobody - .2, rib: 'Join in!', title: 'Shh!', big: 84, col: '#9fdcff', minW: 380, ...GREEN },
  { t0: TA.b - .4, t1: TA.b + 3.2, rib: 'Chapter 2', title: 'The Big Sneeze' },
  { t0: LN(16).start - .3, t1: LN(16).end + .4, rib: 'Sing with Milo!', lines: lyric(16, 4), lineSize: 52, ...GREEN },
  { t0: T.whatIs - .2, t1: LN(21).start - .1, rib: 'Guess!', title: 'What is it?', big: 80, col: '#ffd84f', ...GREEN, x: 1300, y: 130 },
  { t0: LN(29).start - .4, t1: LN(29).start + 2.6, rib: 'Chapter 3', title: 'A Tiny Promise', x: 1240 },
  { t0: T.should - .1, t1: LN(33).start - .1, rib: 'You decide!', title: 'Should Leo let Milo go?', big: 64, col: '#ffd84f', ...GREEN },
  { t0: T.days - .2, t1: T.days + 2.0, rib: 'Chapter 4', title: 'The Trap' },
  { t0: LN(41).end + .65, t1: LN(43).start - .2, rib: 'Look closely!', title: 'Spot the rope!', big: 72, col: '#ffd84f', ...GREEN },
  { t0: TDn.b - .4, t1: TDn.b + 3.0, rib: 'Chapter 5', title: 'The Great Rope Rescue', big: 76 },
  { t0: WD(56, 'pat') - .3, t1: LN(56).end + .5, rib: 'Join in!', title: 'Pat, pat, pat, pat!', big: 70, col: '#ffb347', ...GREEN },
  { t0: WD(60, 'count') - .2, t1: LN(60).end + .3, rib: 'Count with me!', title: 'Four ropes', big: 70, col: '#ffd84f', ...GREEN, x: 1360 },
  { t0: WD(61, 'nibble', 1) - .3, t1: LN(61).end + .6, rib: 'Join in!', title: 'Nibble, nibble!', big: 72, col: '#ffb347', ...GREEN, x: 520 },
  { t0: LN(63).start - .2, t1: LN(63).end + .6, rib: 'Cheer!', title: 'Go, Milo, go!', big: 80, col: '#ffd84f', ...GREEN },
  { t0: T.lower - .3, t1: T.lower + 2.4, rib: 'The Last Chapter', title: 'Best Friends', x: 1280 },
  { t0: T.clap + .4, t1: LN(71).end + 1.0, rib: 'Join in!', title: 'Clap for Leo and Milo!', big: 66, col: '#ffb347', ...GREEN },
  { t0: LN(73).start - .3, t1: LN(74).end + .4, y: 120, rib: 'Sing along!', lines: [[LN(73).words.map(w => w.w).join(' '), LN(73).words.map(w => [w.w, w.s])], [LN(74).words.map(w => w.w).join(' '), LN(74).words.map(w => [w.w, w.s])]], lineSize: 50, ...GREEN },
  { t0: T.moral - .2, t1: LN(76).end + .05, rib: 'Remember!', lines: [['Never too small'], ['to make a big difference!']], lineSize: 62, col: '#ffd84f' },
];
const ACTIONS = [
  { t0: ACHOO, text: 'ACHOO!', p: () => cache.leoFace && [cache.leoFace[0] - 380, cache.leoFace[1] - 120], d: 1.5, size: 150 },
  { t0: T.achoo2, text: 'ACHOO!', p: [400, 230], d: 1.5, size: 130, fixed: true },
  { t0: T.roar1, text: 'ROAR!', p: () => cache.leoFace && [cache.leoFace[0] + 440, cache.leoFace[1] - 60], col: ['#ffb347', '#ff5a2e'], d: 1.4 },
  { t0: T.roar2 + .05, text: 'ROAR!', p: () => cache.leoFace && [cache.leoFace[0] - 440, cache.leoFace[1] - 60], col: ['#ffb347', '#ff5a2e'], d: 1.6 },
  { t0: WD(19, 'hop'), text: 'HOP!', p: () => cache.milo && [cache.milo[0], cache.milo[1] - 220], col: ['#a8f0ff', '#3fa1ff'], d: 1.0, size: 100 },
  { t0: WD(19, 'whoosh'), text: 'WHOOSH!', p: [960, 420], col: ['#a8f0ff', '#3fa1ff'], d: 1.0, size: 110 },
  { t0: WD(22, 'whee'), text: 'WHEE!', p: () => cache.milo && [cache.milo[0] + 320, cache.milo[1] - 120], col: ['#a8f0ff', '#3fa1ff'], d: 1.0, size: 100 },
  { t0: T.snap, text: 'SNAP!', p: [1300, 420], col: ['#fff35a', '#ff5a2e'], d: 1.2 },
  { t0: T.help, text: 'HELP!', p: () => cache.leoFace && [cache.leoFace[0] + 480, cache.leoFace[1] - 40], col: ['#ffb347', '#ff5a2e'], d: 1.3, size: 120 },
  ...T.count.map((tc, i) => ({ t0: tc, text: String(i + 1), p: () => cache.ropes && cache.ropes[i], col: ['#fff35a', '#ff9a2e'], d: Math.min(WD(60, 'four', 1) + 1.6, T.nibble - .45) - tc, size: 90, rays: false, fixed: true })),
  ...[0, 1, 2].map(i => ({ t0: WD(61, 'nibble', i + 1), text: 'NIBBLE!', p: () => cache.milo && [cache.milo[0] + 330 + (i % 2) * 120, cache.milo[1] - 260 + i * 110], col: ['#ffe2a8', '#ff9a5a'], d: 1.0, size: 90 })),
  ...[0, 1, 2, 3].map(i => ({ t0: T.snaps[i], text: `SNAP! ${i + 1}`, p: () => cache.snapAt && cache.snapAt[i], col: ['#fff35a', '#ff5a2e'], d: 1.2, size: 80, fixed: true })),
  { t0: T.free, text: 'FREE!', p: () => cache.leoFace && [cache.leoFace[0] + 480, cache.leoFace[1] - 100], col: ['#fff35a', '#ff9a2e'], d: 1.8, size: 150 },
  ...[0, 1, 2].map(i => ({ t0: [WD(37, 'one'), WD(37, 'two'), WD(37, 'three')][i], text: `Day ${i + 1}`, p: [480 + i * 480, 330], col: ['#fff35a', '#ff9a2e'], d: 1.2, size: 100 })),
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(AH1, 'sniff'); ev(AH2, 'sniff'); ev(ACHOO - .02, 'sneeze'); ev(ACHOO + .05, 'boing'); ev(ACHOO + .1, 'whoosh');
ev(CLOSE0 + .05, 'fold', { d: 1.1 }); ev(SHUT - 1.2, 'creak', { d: 1.1 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 2.2 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.8 });
for (const r of POPS) for (const [rise] of SEG[r.sp]) if (rise > 0) ev(rise + r.d + .1, 'pop');
for (const tr of TURNS) { ev(tr.a, 'fold', { d: .5 }); ev(tr.a + .45, 'page', { d: tr.b - tr.a - .7 }); }
ev(T.leoUp, 'pop', { big: 1 }); ev(T.roar1 - .05, 'roar'); ev(T.roar2, 'roar'); ev(T.roar1, 'flap'); ev(T.roar2, 'flap');
ev(T.monkeys, 'monkey'); ev(T.deer, 'tap'); ev(T.birds, 'tweet'); ev(T.napEnd + .1, 'fold', { d: .45 }); ev(T.napEnd + .55, 'pop', { big: 1 }); ev(T.snore, 'snore'); ev(WD(10, 'snore', 1), 'snore');
ev(T.almost - .2, 'rustle'); ev(T.almost + .1, 'pop'); ev(T.almost + .2, 'tink');
ev(T.door, 'door'); ev(T.miloOut, 'boing'); ev(T.miloOut + .45, 'land');
for (let i = 0; i < 5; i++) ev(T.toBush + 1.2 + i * .35, 'pop');
ev(T.fly0, 'flutter', { d: 2.4 }); ev(T.hop - .35, 'boing'); ev(T.hop + .25, 'land'); ev(WD(19, 'whoosh'), 'whoosh'); ev(T.landed - .1, 'land'); ev(WD(22, 'whee'), 'boing');
for (let i = 0; i < 5; i++) ev(T.bounce + .1 + i * .6, 'hop');
ev(T.ah1, 'sniff'); ev(T.ah2, 'sniff'); ev(T.achoo2 - .02, 'sneeze'); ev(T.achoo2 + .1, 'whoosh'); ev(T.flewLand, 'land'); ev(T.flewLand + .02, 'puff');
ev(T.pawDown, 'thump'); ev(T.laugh, 'boing'); ev(T.lifted, 'swish'); ev(T.thank + .1, 'hop'); ev(T.runOff + .3, 'rustle'); ev(T.runOff + 1.0, 'tink'); ev(T.runOff + 1.1, 'sparkle', { d: 1.2 });
for (const w of ['down', 'one', 'two', 'three']) ev(WD(37, w), 'clack');
for (const w of ['one', 'two', 'three']) ev(WD(37, w) + .05, 'tink');
ev(T.flip, 'boing'); ev(T.flip + .5, 'tink'); ev(T.leoProud, 'pop', { big: 1 });
ev(T.snap, 'snap'); ev(T.snap + .05, 'rustle'); ev(T.snap + .1, 'whoosh'); ev(T.quiet - .2, 'musicdip', { d: 2.6 }); ev(T.help, 'roar');
ev(T.ears, 'boing'); ev(T.drop, 'tap'); ev(T.teeth, 'tink'); ev(T.teeth + .1, 'sparkle', { d: .6 });
for (const tc of T.count) ev(tc, 'tink');
for (let i = 0; i < 3; i++) ev(WD(61, 'nibble', i + 1), 'nibble');
for (const s of T.snaps) ev(s, 'snap');
ev(NET_LAND, 'thump'); ev(NET_LAND + .02, 'puff'); ev(T.free, 'cheer'); ev(T.free, 'sparkle', { d: 1.5 }); ev(T.lower, 'fold', { d: .4 });
ev(T.clap, 'cheer'); ev(T.clap, 'sparkle', { d: 1.5 }); ev(T.berry1, 'pop'); ev(T.berry2, 'pop'); ev(T.evening, 'fold', { d: .4 }); ev(T.bye, 'pop', { big: 1 });
ev(END0, 'fold', { d: 1.4 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(T.sub, 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
CONF.push([T.free, NET.x, .03, NET.z + .03], [T.clap, LX, .1, LZ + .02], [T.hooray, .028, .02, .16]);
PUFFS.push([SHUT, 0, .03, .15, 2.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.miloOut + .45, -.11, 0, .14, .6], [T.hop + .25, .128, 0, .165, .5], [T.flewLand, MX, 0, .2, .6], [NET_LAND, NET.x, 0, NET.z + .01, 1.6], [SHUT2, 0, .03, .15, 2.4], [T.snap, -.02, 0, .147, 1.4]);
LEAFBURST.push([T.snap, -.02, 0, .147]);
SPARK.push([T.runOff + 1.0, -.17, .03, .215], [T.teeth, .002, .012, .158], [T.free, NET.x, .07, NET.z + .02]);

// ================= render =================
const BUTTER = [[T.fly0, .2, .05, .2], [T.fly0 + .9, .02, .032, .16], [T.fly0 + 1.6, -.02, .026, .155], [T.chase, .03, .03, .15], [T.hop, .12, .04, .165], [T.around, .17, .05, .12], [TB.a, .2, .06, .15]];
const FLIPS = [WD(37, 'down'), WD(37, 'one'), WD(37, 'one') + .62, WD(37, 'two'), WD(37, 'two') + .62, WD(37, 'three')];
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.2, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const sp = spreadAt(t), tr = turningAt(t);
  book.groundMat.map = GROUND[sp]; book.backMat.map = tr ? SKY[tr.from] : SKY[sp]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (tr) { const lf = book.leafFront.material, lb = book.leafBack.material; lf.map = lf.emissiveMap = GROUND[tr.from]; lb.map = lb.emissiveMap = SKY[tr.to]; lf.needsUpdate = lb.needsUpdate = true; book.setLeaf(eio(seg(t, tr.a + .45, tr.b - .3))); }
  else book.setLeaf(0);
  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) { let k = popK(r, t); if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a && !b) k *= 1 - ss(seg(t, st0, st0 + .35)); else if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); } r.g.visible = k > .002; if (!r.g.visible) continue; r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k); if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k; }
  const roarK = Math.max(Math.sin(seg(t, T.roar1, T.roar1 + 1.4) * Math.PI), Math.sin(seg(t, T.roar2, T.roar2 + 1.7) * Math.PI));
  for (const r of POPS) if (r.sway && r.g.visible) r.m.rotation.z += Math.sin(t * 8 + r.ph) * .03 * roarK;
  door.rotation.y = -1.9 * back(seg(t, T.door, T.door + .4), 1.5) * (1 - ss(seg(t, T.miloOut + 1.2, T.miloOut + 1.8)) * .95);
  BASKET_BERRIES.forEach((m, i) => { const k = t < TB.a ? back(seg(t, T.toBush + 1.2 + i * .35, T.toBush + 1.5 + i * .35), 2) : 1; m.visible = k > .01; m.scale.setScalar(Math.max(.01, k)); });
  basket.m.rotation.z = t > T.drop && t < TE.a + 1 ? -back(seg(t, T.drop, T.drop + .35), 1.5) * 1.2 : 0;
  // sun on a stick, clouds, the day/night sky slats and the moon
  const k1 = Math.max(S1(t), S2(t)), slatsOn = t > LN(37).start - .2 && t < LN(38).start && sp === 1;
  const nightK = slatsOn ? FLIPS.reduce((s, f, i) => s + (i % 2 ? -1 : 1) * ss(seg(t, f, f + .45)), 0) : 0;
  sun.visible = k1 > .01;
  const sunUp = t < OPEN0 ? 1 : back(seg(t, RISE0 + .3, RISE0 + 2.4), 1.2);
  sun.position.y = -.004 - (1 - Math.min(k1, sunUp)) * .12 - nightK * .11; sun.children[0].rotation.z = Math.sin(t * 1.2) * .03;
  for (const c of clouds) { c.g.visible = k1 > .01; c.g.position.y = c.y + (1 - k1) * .2 + Math.sin(t * .8 + c.ph) * .002; c.g.rotation.z = Math.sin(t * .9 + c.ph) * .02; }
  SLATS.forEach((g, i) => { g.visible = slatsOn; g.rotation.y = FLIPS.reduce((s, f) => s + Math.PI * eio(seg(t, f + i * .08, f + i * .08 + .45)), 0); });
  moon.visible = slatsOn; moon.position.y = .5 - nightK * .27 + Math.sin(t) * .002;
  // Leo
  const ls = leoState(t);
  leo.root.visible = ls.mode === 'stand' && ls.k > .002; leoLie.root.visible = ls.mode === 'lie' && ls.k > .002; leoNet.root.visible = ls.mode === 'net' && ls.k > .002;
  for (const c of [leo, leoLie]) { c.root.position.set(ls.x, 0, ls.z); c.root.rotation.x = -(Math.PI / 2) * (1 - ls.k); }
  if (leo.root.visible) { leo.pose(ls.stand); leo.root.position.x += Math.sin(t * 15) * .0003 * ls.shake; }
  if (leoLie.root.visible) { leoLie.pose(ls.lie); leoLie.body.scale.set(1 + (ls.squash - 1) * .4, ls.squash > 1 ? 2 - ls.squash : 1 + .012 * (ls.lie.snore || 0), 1); leoLie.root.position.x += Math.sin(t * 13) * .0002 * ls.shake; }
  if (leoNet.root.visible) { leoNet.pose(ls.net); leoNet.root.position.set(ls.x, ls.netY, ls.z); leoNet.root.rotation.set(0, 0, ls.swing); leoNet.root.scale.setScalar(Math.max(.01, ls.k)); }
  shL.visible = leo.root.visible; shL.position.set(ls.x, .0004, ls.z); shL.scale.setScalar(ls.k);
  shLie.visible = leoLie.root.visible; shLie.position.set(ls.x, .0004, ls.z + .004); shLie.scale.set(1.4 * ls.k, 1, .6);
  // ropes + knots
  const s3 = S3(t), ropesOn = s3 > .05 && t > T.snap + .05 && t < NET_FALL;
  leoNet.root.updateMatrixWorld(true);
  const knot = leoNet.root.visible ? (() => { const v = leoNet.at(650, 120); S.worldToLocal(v); return v; })() : null;
  ropes.forEach((m, i) => { const on = ropesOn && t < T.snaps[i] && knot; m.visible = !!on; if (on) setRope(m, knot, new THREE.Vector3(ROPE_X[i], BR.top(ROPE_X[i]) - .006, .0646)); });
  knots.forEach(m => { m.visible = s3 > .5; });
  netFlat.visible = s3 > .05 && t > NET_LAND - .05; netFlat.position.set(NET.x, .0008, NET.z + .012); netFlat.scale.setScalar(Math.max(.01, s3));
  // Milo
  const ms = miloState(t); milo.root.visible = ms.vis && ms.k > .01;
  if (milo.root.visible) { milo.pose(ms.pose); milo.root.position.set(ms.x, ms.y, ms.z); milo.body.rotation.z = ms.rot; milo.root.rotation.x = -(Math.PI / 2) * (1 - Math.min(1, ms.k)); }
  shM.visible = milo.root.visible && ms.y < .003; shM.position.set(ms.x, .0004, ms.z);
  // friends on Leo's page
  const s1 = S1(t), cheer = t > T.ride && t < LN(71).end + 1;
  monk.forEach((m, i) => { const wave = (t > T.monkeys - .1 && t < T.monkeys + 2.2) || cheer ? t * 5 + i : 0; m.pose({ wave, cheer, blink: blinkAt(t, i * 1.7), mouth: wave ? 'grin' : 'smile', eyes: cheer ? 'happy' : 'open' }); m.root.rotation.z = Math.sin(t * 1.3 + i) * .03; m.root.position.y = [.118, .124][i] + (cheer ? Math.abs(Math.sin(t * 3.5 + i)) * .003 : 0); });
  deer.root.visible = s1 > .002; deer.root.position.set(.155, 0, .125); deer.root.rotation.x = (Math.PI / 2) * (1 - s1);
  deer.pose({ bow: Math.min(1, Math.sin(seg(t, T.deer - .1, T.deer + 1.6) * Math.PI) + (cheer ? Math.abs(Math.sin(t * 3)) * .5 : 0)), blink: blinkAt(t, .8) });
  birdG.forEach((g, i) => { g.visible = s1 > .01; const flyK = Math.max(Math.sin(seg(t, T.roar1, T.roar1 + 1.8) * Math.PI), Math.sin(seg(t, T.roar2, T.roar2 + 1.8) * Math.PI));
    g.position.y = [.19, .215, .2][i] + (1 - s1) * .2 + flyK * .02 + Math.sin(t * 2 + i) * .002; g.rotation.z = Math.sin(t * 1.7 + i * 2) * .06 + flyK * Math.sin(t * 7 + i) * .1;
    const sing = (t > T.birds && t < T.birds + 2) || cheer;
    birds[i].pose({ up: flyK > .05 || sing ? (Math.sin(t * 12 + i) > 0 ? 1 : 0) : 0, col: ['#4fb6ff', '#ff6b6b', '#ffd23f'][i], shade: ['#2f86c6', '#c94a4a', '#e0a92a'][i], eyes: sing ? 'happy' : 'open' }); });
  const bOn = t > LN(37).end - .6 && t < T.flip + 3.4 && s1 > .5; beetle.root.visible = bOn;
  if (bOn) { const flipK = back(seg(t, T.flip, T.flip + .4), 1.6), wx = t > T.flip + .6 ? (t - T.flip - .6) * .03 : 0; beetle.root.position.set(.05 + wx, .0045, .214); beetle.body.rotation.z = Math.PI * (1 - flipK) + (flipK < .5 ? Math.sin(t * 8) * .15 : 0); beetle.pose({ legs: t * 14, eyes: flipK > .9 ? 'happy' : 'wide' }); }
  const fOn = t > T.fly0 && t < TB.a + .2 && S2(t) > .5; flyG.visible = fOn;
  if (fOn) { let q = BUTTER[0].slice(1); for (let i = 0; i < BUTTER.length - 1; i++) if (t >= BUTTER[i][0] && t < BUTTER[i + 1][0]) { const k = eio(seg(t, BUTTER[i][0], BUTTER[i + 1][0])); q = [0, 1, 2].map(j => lerp(BUTTER[i][j + 1], BUTTER[i + 1][j + 1], k)); } flyG.position.set(q[0], q[1] + Math.sin(t * 4) * .003, q[2]); fly.pose({ flap: .35 + .65 * Math.abs(Math.sin(t * 9)) }); }
  const stOn = t > T.runOff + .8 && t < TC.a && s1 > .3; promiseStar.visible = stOn;
  if (stOn) { promiseStar.position.set(-.17, .03 + (1 - back(seg(t, T.runOff + .8, T.runOff + 1.5), 1.6)) * .2, .215); promiseStar.rotation.z = Math.sin(t * 2) * .2; }
  shareBerries.forEach((g, i) => { const t0 = i ? T.berry2 : T.berry1, k = back(seg(t, t0, t0 + .4), 2) * (t < T.bye ? 1 : 1 - ss(seg(t, T.bye, T.bye + .3))); g.visible = k > .01 && s1 > .3 && t > TF.b; g.position.set(i ? LX + .097 : LX - .03, 0, .2); g.scale.setScalar(Math.max(.01, k)); });
  // Zzz while Leo sleeps
  leoLie.root.updateMatrixWorld(true);
  const zOn = leoLie.root.visible && ls.lie.eyes === 'closed' && ls.lie.headUp < .2 && ((t > T.snore - .4 && t < TA.a) || (t > TB.b && t < T.ran) || (t > T.runOff + 5.5 && t < T.leoProud));
  zz.forEach((z, i) => { const per = 2.4, ph = (((t + i * per / 3) % per) + per) % per / per; z.visible = zOn; if (!zOn) return; const hp = leoLie.at(...A.LEO_PTS.lieHeadTop(0)); S.worldToLocal(hp); z.position.set(hp.x + .012 + ph * .025 + Math.sin(ph * 6) * .004, hp.y - .006 + ph * .04, ls.z + .01); z.scale.setScalar(Math.sin(ph * Math.PI) * .9 + .1); z.rotation.z = -.2 + Math.sin(ph * 5) * .2; });
  // lights: the paper sun per spread; the desk lamp when the book is shut
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.2, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const lcol = { 1: '#fff3e0', 2: '#fff0c8', 3: '#eafff0', 4: '#ffc08a' }[sp], nightDim = Math.max(0, nightK);
  sun2.color.set(lcol); sun2.intensity = (2.6 - (sp === 4 ? .5 : 0) - nightDim * 1.2) * open + .25; sun2.position.set(sp === 4 ? -.5 : -.35, sp === 4 ? .35 : .55, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(sp === 4 ? '#ffd2b0' : '#cfe6ff'); hemi.intensity = .2 + .5 * open - nightDim * .2;
  scene.environmentIntensity = .42 * (1 - open) + .35 * open; scene.backgroundIntensity = .58;
  // camera
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  const shk = roarK * .0003; cam.position.x += Math.sin(t * 17) * shk; cam.position.y += Math.sin(t * 13) * shk;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper; post.dof.maxCoc = 14 * RQ;
  post.vig.uniforms.warm.value = sp === 4 ? .18 : .1; post.vig.uniforms.amt.value = .3; post.bloom.strength = .1;
  for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); post.composer.render();
  // overlay anchors (screen space, 1920x1080)
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  cache.leoFace = null; cache.milo = null; cache.ropes = null; cache.snapAt = null;
  if (leo.root.visible) { an.LEO = face(leo, A.LEO_PTS.standFace, A.LEO_PTS.standR); cache.leoFace = an.LEO && an.LEO.c; }
  if (leoLie.root.visible) { an.LEO = face(leoLie, A.LEO_PTS.lieFace(ls.lie.headUp), A.LEO_PTS.lieR); cache.leoFace = an.LEO && an.LEO.c; }
  if (leoNet.root.visible) { an.LEO = face(leoNet, A.LEO_PTS.netFace, 380); cache.leoFace = an.LEO && an.LEO.c; }
  if (milo.root.visible) { an.MILO = face(milo, A.MILO_PTS.face, A.MILO_PTS.r); cache.milo = an.MILO && an.MILO.c; }
  if (s3 > .5) { cache.ropes = ROPE_X.map(x => toScreen(S.localToWorld(new THREE.Vector3(x, BR.top(x) + .012, .066)))); cache.snapAt = ROPE_X.map((x, i) => toScreen(S.localToWorld(new THREE.Vector3(x + (i < 2 ? -.016 : .016), BR.bot(x) - .012, .066)))); }
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, { TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), chars: charRects(),
    memory: { t0: T.memory + .1, t1: LN(55).end, at: [cache.milo ? clamp(cache.milo[0] - 560, 360, 1560) : 560, 330], img: leoFaceImg, text: '"Run along!"', puffs: [[300, 210, 16], [250, 160, 24]] },
    rings: { t0: T.help, t1: LN(50).end + .4, at: () => cache.leoFace },
    sub: { t0: T.sub - .1, y: 870 } });
};
const PARTS = new Map([[leo, [[190, 120, 1010, 980], [380, 800, 1060, 1262]]], [leoLie, [[440, 150, 1160, 880], [190, 620, 1560, 1022]]], [leoNet, [[200, 70, 1110, 1440]]], [milo, [[60, 70, 700, 830]]]]);
function charRects() {   // [{who, r: one part's screen rect, whole: union rect, depth: distance / focus distance}]
  const out = [], C = cam.position, F = post.dof.focus || 1;
  for (const [card, parts] of PARTS) {
    if (!card.root.visible) continue; card.root.updateMatrixWorld(true);
    const rs = []; let ok = true;
    for (const [x0, y0, x1, y1] of parts) { let a = [1e9, 1e9, -1e9, -1e9]; for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) { const q = toScreen(card.at(px, py)); if (!q) { ok = false; break; } a = [Math.min(a[0], q[0]), Math.min(a[1], q[1]), Math.max(a[2], q[0]), Math.max(a[3], q[1])]; } rs.push(a); }
    if (!ok) continue;
    const whole = rs.reduce((u, r) => [Math.min(u[0], r[0]), Math.min(u[1], r[1]), Math.max(u[2], r[2]), Math.max(u[3], r[3])]);
    const depth = card.root.getWorldPosition(new THREE.Vector3()).distanceTo(C) / F;
    for (const r of rs) out.push({ who: card === milo ? 'Milo' : 'Leo', r, whole, depth });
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
      if (c.depth < 1.3 && !moving && vis > .3 && vis < .97) issues.push([+t.toFixed(2), `${c.who} cropped (${Math.round(vis * 100)}% in frame)`]);
    }
    for (const x of tr) if (x.r[0] < 8 || x.r[1] < 8 || x.r[2] > W - 8 || x.r[3] > H - 4) issues.push([+t.toFixed(2), `${x.k} off-screen`]);
  }
  // merge runs of the same issue
  const runs = []; for (const [t, m] of issues) { const r = runs.find(q => q.m === m && t - q.t1 <= dt * 1.5); if (r) r.t1 = t; else runs.push({ m, t0: t, t1: t }); }
  return runs.sort((a, b) => a.t0 - b.t0).map(r => `${r.t0.toFixed(1)}-${r.t1.toFixed(1)}  ${r.m}`);
};
// static prop checks (run by `render.mjs lion qa`): art cut off by its own card (left/right/top; the bottom is under the ground),
// and two overlapping cards at the same depth in one spread (z-fighting streaks)
window.PROPQA = () => {
  const out = [];
  POPS.forEach((r, i) => {
    const img = r.m.userData.tex.image; if (!img.getContext) return;
    const w = img.width, h = img.height, d = img.getContext('2d').getImageData(0, 0, w, h).data, A = (x, y) => d[(y * w + x) * 4 + 3] > 8;
    let L = 0, R = 0, Tp = 0; for (let y = 0; y < h; y++) { if (A(0, y)) L++; if (A(w - 1, y)) R++; } for (let x = 0; x < w; x++) if (A(x, 0)) Tp++;
    if (L + R + Tp) out.push(`PROP CUT pop#${i} spread ${r.sp} x=${r.g.position.x.toFixed(3)} z=${r.z.toFixed(3)}: left ${L} right ${R} top ${Tp} px`);
  });
  for (let i = 0; i < POPS.length; i++) for (let j = i + 1; j < POPS.length; j++) {
    const a = POPS[i], c = POPS[j]; if (a.sp !== c.sp || Math.abs(a.z - c.z) > .0004) continue;
    const ax0 = a.g.position.x + a.box[0], ax1 = a.g.position.x + a.box[2], cx0 = c.g.position.x + c.box[0], cx1 = c.g.position.x + c.box[2];
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT spread ${a.sp}: pop#${i} x=${a.g.position.x.toFixed(3)} and pop#${j} x=${c.g.position.x.toFixed(3)} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { POPS, post, spot, sun2, renderer, T, TURNS, SEG, CUTS, DUR, SHUT2, END0, chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })), milo: t => miloState(t) };
window.render(0);
window.READY = true;
