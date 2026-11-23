// The Elephant Who Wouldn't Budge — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Same engine and grammar as Story 11 (popup/elephant): every time comes from timeline.json (the voiceover moved to film time by
// engine/timeline.py), so a new voiceover re-syncs the picture. ?res=2 renders 3840x2160 (4K); default 1920x1080 for checks.
// Spreads: 1 the bridge (the user's scene ref: bunting between two big trees, meadow, plank bridge with rope rails over a stream)
// · 2 the river (the great green umbrella over the boat, the crossing, the party on the far bank, the bridge far upstream with
// its ribbon) · 3 the bridge again at sunset (spread 1's pop-ups; the mended plank; the echo game).
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track } from '../engine/lib.js';
import * as P from '../engine/props.js';
import { cv, GRAIN, setRes } from '../engine/paper.js';
import { makeBook, coverCanvases, texOf, BW, BD, PG } from '../engine/book.js';
import { cutMesh, particles, blobShadow } from '../engine/cutmesh.js';
import { makePost } from '../engine/post.js';
import * as A from './art.js';
import * as HUD from './hud.js';

const Q = new URLSearchParams(location.search), RQ = +(Q.get('res') || 1);
// R3 = resolution of the 3D scene only (2026-11-23 speed-up): the paper scene can be drawn smaller than the overlay (subtitles,
// bubbles, signs, watermark stay at RQ) and is scaled up when the two are combined. Default R3 = RQ: nothing changes.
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
const nellaTalk = talkOf('NELLA'), goatTalk = talkOf('GOAT'), duckTalk = talkOf('DUCK'), antTalk = talkOf('ANT'), lookTalk = talkOf('LOOKOUT');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;

// book: cold open on the bridge → the book shuts on its cover → reopens; two page turns; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const TA = turn(LN(57).end + 2.4, 1, 2), TB = turn(LN(67).end + .25, 2, 3);
const TURNS = [TA, TB];
const END0 = WD(88, 'if') + .2, SHUT2a = WD(88, 'ask'), SHUT2 = SHUT2a + 1.3;
const SEG = { 1: [[-100, CLOSE0]], 2: [] };
{ let cur = 1, rise = RISE0; for (const tr of TURNS) { SEG[cur].push([rise, tr.a]); cur = tr.to === 3 ? 1 : tr.to; rise = tr.b - .6; } SEG[cur].push([rise, END0]); }
const spreadAt = t => { let s = 1; for (const tr of TURNS) if (t >= tr.a + .45) s = tr.to; return s; };
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[sp]) { const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7), dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45)); k = Math.max(k, Math.min(up, dn)); }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z), S2 = (t, z = .15) => spreadK(2, t, z);

// ================= the room (same desk as Stories 10 and 11) =================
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
for (const [col, x, z, r] of [['#ff7ab8', -.1, .5, .5], ['#5ac8ff', .3, .44, -.4]]) {
  const g = new THREE.Group(), m = (geo, c) => new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: c, roughness: .5 }));
  const body = m(new THREE.CylinderGeometry(.0038, .0038, .15, 6), col), wood = m(new THREE.CylinderGeometry(.0038, .0008, .018, 6), '#e8c79a'), lead = m(new THREE.CylinderGeometry(.0008, .0001, .004, 6), '#333');
  wood.position.y = .084; lead.position.y = .095; g.add(body, wood, lead); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); g.rotation.set(0, r, Math.PI / 2); g.position.set(x, .0038, z); scene.add(g);
}

// ================= the book =================
const cover = coverCanvases((x, cx, cy, r) => {
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#8fd4ff'); g.addColorStop(.55, '#d9f4ff'); g.addColorStop(.56, '#9fdc6e'); g.addColorStop(1, '#7cc453');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#7a3f9e', gold: '#ffd84f', lines: [['The Elephant', '128px "Lilita One"', .29], ['Who Wouldn’t', '128px "Lilita One"', .46], ['Budge', '160px "Lilita One"', .64], ['a Cucu Adventures pop-up book', '600 52px Fredoka', .8]] });
const book = makeBook(cover, '#7a3f9e'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const dots = (x, seed, n, cols, z0 = 0, z1 = 1, x0 = 0, x1 = 1) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(PW * (x0 + R() * (x1 - x0)), PH * (z0 + R() * (z1 - z0)), (5 + R() * 6) * RQ, 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); } };
const stripes = (x, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a / 2})`; x.fillRect(0, PH * i / n, PW, PH / n); } };
const mountains = (x, seed, col, base, amp, n = 5) => { const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4); x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base); } x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill(); };
// a stream running from the back of the page to the front between x0 and x1 (metres), with sandy banks and white ripples
function stream(x, x0, x1, seed, sunset) {
  const R = mulberry(seed), wob = z => Math.sin(z * 30) * .006;
  const band = (a, b) => { x.beginPath(); for (let i = 0; i <= 40; i++) { const z = i / 40 * BD; x.lineTo(gx(a + wob(z)), gz(z)); } for (let i = 40; i >= 0; i--) { const z = i / 40 * BD; x.lineTo(gx(b + wob(z + .1)), gz(z)); } x.closePath(); };
  band(x0 - .012, x1 + .012); x.fillStyle = sunset ? '#d9a86a' : '#e8c88a'; x.fill();
  band(x0 - .004, x1 + .004); x.fillStyle = '#9a6a3e'; x.fill();
  band(x0, x1); const g = x.createLinearGradient(gx(x0), 0, gx(x1), 0); g.addColorStop(0, sunset ? '#7fc8e0' : '#5fd0e8'); g.addColorStop(.5, sunset ? '#a8d8f0' : '#3fb8dc'); g.addColorStop(1, sunset ? '#7fc0e0' : '#5fcbe6'); x.fillStyle = g; x.fill();
  x.strokeStyle = sunset ? 'rgba(255,230,200,.8)' : 'rgba(255,255,255,.8)'; x.lineWidth = 6 * RQ; x.lineCap = 'round';
  for (let i = 0; i < 60; i++) { const px = gx(lerp(x0 + .01, x1 - .01, R())), pz = R() * PH; x.beginPath(); x.moveTo(px, pz); x.quadraticCurveTo(px + 16 * RQ, pz - 8 * RQ, px + 34 * RQ, pz); x.stroke(); }
}
// the bridge spread's ground: meadow on both banks, the stream under the bridge
const BX0 = -.07, PLW = .013, NPL = 16, BX1 = BX0 + PLW * NPL, BZ = .175, BDp = .054;
const ST0 = -.055, ST1 = .125;
function bridgeGround(x, sunset) {
  grad(x, sunset ? [[0, '#b9cf62'], [1, '#c6db72']] : [[0, '#8fd06a'], [1, '#a6dc7a']]); stripes(x, 10, .05);
  dots(x, 5, 170, sunset ? ['#ffd6a0', '#ff9ec1', '#fff'] : ['#ffffff', '#ffe066', '#ff9ec1', '#b58cff'], .45, 1);
  stream(x, ST0, ST1, 7, sunset);
  // a worn path to the bridge on both banks
  x.fillStyle = sunset ? '#d9b07a' : '#e6c48e'; x.beginPath(); x.ellipse(gx(-.12), gz(BZ + .01), mx(.06), mz(.03), 0, 0, TAU); x.fill(); x.beginPath(); x.ellipse(gx(.18), gz(BZ + .005), mx(.05), mz(.03), 0, 0, TAU); x.fill();
}
// the river spread: a wide river front to back, meadow left, party lawn right
const RV0 = -.07, RV1 = .07;
function riverGround(x) {
  grad(x, [[0, '#8fd06a'], [1, '#a2dc72']]); stripes(x, 10, .05);
  dots(x, 9, 120, ['#ffffff', '#ffd23f', '#b58cff', '#ff7aa8'], .4, 1, 0, .3); dots(x, 10, 120, ['#ffffff', '#ffd23f', '#ff7aa8'], .4, 1, .7, 1);
  stream(x, RV0, RV1, 11, false);
  x.fillStyle = '#ffe9f2'; x.beginPath(); x.ellipse(gx(.16), gz(.11), mx(.05), mz(.03), 0, 0, TAU); x.fill();
}
const TEX = {
  sky1: page(x => { grad(x, [[0, '#4fb2f0'], [.6, '#bfe9fb'], [1, '#eaf9e6']]); clouds2d(x, 3, 'rgba(255,248,236,.92)', 6, .08, .35); mountains(x, 4, '#9fb4ee', .8, .14, 5); mountains(x, 5, '#6fc08a', .9, .1, 7); mountains(x, 6, '#a6d86a', .96, .05, 5); }),
  ground1: page(x => bridgeGround(x, false)),
  sky2: page(x => { grad(x, [[0, '#5fc0f2'], [.6, '#c8f0fb'], [1, '#fff6d8']]); clouds2d(x, 7, 'rgba(255,255,255,.85)', 5, .1, .4); mountains(x, 8, '#a6b8ee', .82, .15, 4); mountains(x, 9, '#7cc89a', .92, .1, 6); }),
  ground2: page(x => riverGround(x)),
  sky3: page(x => { grad(x, [[0, '#ff8fa3'], [.45, '#ffb36b'], [.8, '#ffe08a'], [1, '#fff1c4']]); clouds2d(x, 8, 'rgba(255,214,230,.8)'); mountains(x, 4, '#e0a0b8', .8, .14, 5); mountains(x, 5, '#a8b86a', .9, .1, 7); }),
  ground3: page(x => bridgeGround(x, true)),
};
const SKY = { 1: TEX.sky1, 2: TEX.sky2, 3: TEX.sky3 }, GROUND = { 1: TEX.ground1, 2: TEX.ground2, 3: TEX.ground3 };

// ================= pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? (z >= .155 && item.h < .045), box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] }; POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };
// --- spread 1 (and 3): the bridge (the user's ref) ---
popper(1, P.hill(.27, .07, '#a6dc8a', '#86c56c', 11, { bumps: 3 }), -.11, 0, .012);
popper(1, P.hill(.27, .075, '#9ad680', '#7bbd62', 12, { bumps: 3 }), .11, 0, .0145);
popper(1, P.bush(.08, .035, '#5cae3e', '#4a9a32', 13), -.04, 0, .024); popper(1, P.bush(.07, .03, '#6cbf48', '#4a9a32', 14), .08, 0, .027);
const TREE_L = popper(1, A.bigTree(.25, 3), -.185, 0, .05, { sway: .004 });
const TREE_R = popper(1, A.bigTree(.24, 4, ['#4f9e38', '#6cbf48', '#9fd85a', '#c9e86a']), .19, 0, .053, { sway: .004 });
popper(1, A.lupins(.07, 5), .2, 0, .12, { sway: .02 });
popper(1, A.wave(.15, .011, 1), (ST0 + ST1) / 2, 0, .07, { dir: 1 }); popper(1, A.wave(.15, .011, 2), (ST0 + ST1) / 2 + .004, 0, .115, { dir: 1 });
popper(1, A.wave(.15, .009, 3), (ST0 + ST1) / 2 - .003, 0, .25, { dir: 1, fg: true }); popper(1, A.wave(.16, .009, 4), (ST0 + ST1) / 2, 0, .278, { dir: 1, fg: true });
popper(1, A.stone(.022, 1), ST0 + .01, 0, .262); popper(1, A.stone(.026, 2), ST1 - .004, 0, .255); popper(1, A.stone(.02, 3), ST1 + .02, 0, .1);
popper(1, A.bigFlowers(.06, .045, 7), .2, 0, .272, { fg: true });
for (const [x, z, s] of [[-.15, .275, 1], [.16, .228, 2], [-.06, .29, 4], [.13, .262, 5], [-.2, .15, 6]]) popper(1, A.tuft(.012, s), x, 0, z, { sway: .05 });
{ const R0 = mulberry(90); for (const [x, z] of [[-.16, .25], [-.11, .275], [.15, .285], [.205, .2], [-.205, .2]]) popper(1, P.flower(.012 + R0() * .006, ['#ff7aa8', '#ffd23f', '#ffffff', '#ff5a5a'][(R0() * 4) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }
// bridge posts (pop-up cards), front and back rows
const POST_X = [BX0 + .002, BX0 + .044, BX0 + .086, BX0 + .128, BX0 + .17, BX1 - .002];
for (const [i, px] of POST_X.entries()) { popper(1, A.post(.03, i), px, 0, BZ - BDp / 2 - .002, { fg: false, d: .3 }); if (i === 0 || i === POST_X.length - 1) popper(1, A.post(.016, i + 9), px, 0, BZ + BDp / 2 + .003, { fg: false, d: .35 }); }
// --- spread 2: the river and the party lawn ---
popper(2, P.hill(.27, .065, '#a6dc8a', '#86c56c', 41, { bumps: 3 }), -.11, 0, .012);
popper(2, P.hill(.27, .07, '#9ad680', '#7bbd62', 42, { bumps: 3 }), .11, 0, .0145);
popper(2, A.bigTree(.22, 21), -.19, 0, .05, { sway: .004 });
popper(2, A.bigTree(.22, 22, ['#4f9e38', '#6cbf48', '#9fd85a', '#c9e86a']), .2, 0, .052, { sway: .004 });
const MINI = popper(2, A.miniBridge(.15), 0, 0, .03, { dir: 1 });
popper(2, A.wave(.14, .011, 5), 0, 0, .07, { dir: 1 }); popper(2, A.wave(.14, .011, 6), .003, 0, .13, { dir: 1 }); popper(2, A.wave(.14, .009, 7), -.002, 0, .275, { dir: 1, fg: true });
popper(2, A.table(.07), .16, 0, .085); popper(2, A.balloons(.07, 2), .21, 0, .09, { sway: .03 }); popper(2, A.balloons(.06, 5), .11, 0, .075, { sway: .03 });
popper(2, A.stone(.022, 8), RV0 - .01, 0, .262); popper(2, A.lupins(.06, 9), -.2, 0, .14, { sway: .02 });
popper(2, A.bigFlowers(.06, .045, 11), .205, 0, .27, { fg: true });
for (const [x, z, s] of [[-.13, .278, 25], [.13, .282, 26], [.17, .25, 27]]) popper(2, A.tuft(.011, s, '#7cc84c'), x, 0, z, { sway: .05 });

// ================= the 3D bridge: planks on two beams, rope rails; the third plank is the loose one =================
const woodC = cv(256 * RQ, 64 * RQ); { const x = woodC.getContext('2d'); x.fillStyle = '#dca46a'; x.fillRect(0, 0, woodC.width, woodC.height); const R = mulberry(3); x.strokeStyle = 'rgba(140,85,40,.5)'; x.lineWidth = 2 * RQ; for (let i = 0; i < 14; i++) { const y = R() * woodC.height; x.beginPath(); x.moveTo(0, y); x.bezierCurveTo(woodC.width * .3, y + (R() - .5) * 10 * RQ, woodC.width * .7, y + (R() - .5) * 10 * RQ, woodC.width, y); x.stroke(); } x.fillStyle = 'rgba(90,50,20,.8)'; for (const u of [.08, .92]) { x.beginPath(); x.arc(woodC.width * u, woodC.height * .5, 3 * RQ, 0, TAU); x.fill(); } }
const woodT = texOf(woodC), woodNew = texOf((() => { const c = cv(256 * RQ, 64 * RQ), x = c.getContext('2d'); x.drawImage(woodC, 0, 0); x.fillStyle = 'rgba(255,240,200,.35)'; x.fillRect(0, 0, c.width, c.height); return c; })());
const bridge = new THREE.Group(); S.add(bridge);
const wmat = new THREE.MeshStandardMaterial({ map: woodT, roughness: .8 }), wmatNew = new THREE.MeshStandardMaterial({ map: woodNew, roughness: .8 }), beamM = new THREE.MeshStandardMaterial({ color: '#8a5a2e', roughness: .85 });
const inkM = new THREE.MeshBasicMaterial({ color: '#3a2a24' });
const PLANKS = [];
for (let i = 0; i < NPL; i++) {
  const g = new THREE.Group(), geo = new THREE.BoxGeometry(PLW - .0016, .0028, BDp), m = new THREE.Mesh(geo, wmat);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(PLW - .0008, .0022, BDp + .0008), inkM); edge.position.y = -.0006;
  m.castShadow = m.receiveShadow = true; g.add(edge, m);
  if (i === 2) { g.position.set(BX0 + PLW * (i + .5), .0055, BZ - BDp / 2); m.position.z = edge.position.z = BDp / 2; }
  else g.position.set(BX0 + PLW * (i + .5), .0055, BZ);
  bridge.add(g); PLANKS.push({ g, m });
}
for (const dz of [-BDp / 2 + .004, BDp / 2 - .004]) { const b = new THREE.Mesh(new THREE.BoxGeometry(BX1 - BX0 + .01, .004, .005), beamM); b.position.set((BX0 + BX1) / 2, .002, BZ + dz); b.castShadow = true; bridge.add(b); }
// entrance rails: three short slats each side of the near end ("the first three rails")
const RAIL_X = [BX0 - .012, BX0 - .006, BX0 + .0];
for (const dz of [BDp / 2 + .006, -BDp / 2 - .006]) for (const rx of RAIL_X) { const s = new THREE.Mesh(new THREE.BoxGeometry(.0026, .014, .0026), new THREE.MeshStandardMaterial({ color: '#c98a4e', roughness: .8 })); s.position.set(rx, .007, BZ + dz); s.castShadow = true; bridge.add(s); }
const ropeM = new THREE.MeshStandardMaterial({ color: '#e8c98e', roughness: .9 });
for (const dz of [-BDp / 2 - .002]) {
  const pts = []; for (let i = 0; i < POST_X.length - 1; i++) { const a = POST_X[i], b = POST_X[i + 1]; for (let k = 0; k < 8; k++) { const u = k / 8; pts.push(new THREE.Vector3(lerp(a, b, u), .026 - Math.sin(u * Math.PI) * .006, BZ + dz)); } }
  pts.push(new THREE.Vector3(POST_X.at(-1), .026, BZ + dz));
  const rope = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, .0009, 6), ropeM); rope.castShadow = true; bridge.add(rope);
}
// bunting between the two big trees (the ref)
const bunting = new THREE.Group(); S.add(bunting);
{ const a = new THREE.Vector3(-.16, .175, .055), b = new THREE.Vector3(.165, .17, .058), pts = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push(new THREE.Vector3(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * .035, lerp(a.z, b.z, u))); }
  bunting.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, .0007, 5), ropeM));
  for (let i = 1; i < 12; i++) { const u = i / 12, f = cutMesh(A.flag(.022, i)); f.position.set(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * .035, lerp(a.z, b.z, u) + .0006); f.rotation.z = (u - .5) * .25; bunting.add(f); } }
// the same bunting over the party lawn (spread 2)
const bunting2 = new THREE.Group(); S.add(bunting2);
{ const a = new THREE.Vector3(.105, .13, .07), b = new THREE.Vector3(.205, .16, .06), pts = [];
  for (let i = 0; i <= 12; i++) { const u = i / 12; pts.push(new THREE.Vector3(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * .02, lerp(a.z, b.z, u))); }
  bunting2.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, .0007, 5), ropeM));
  for (let i = 1; i < 7; i++) { const u = i / 7, f = cutMesh(A.flag(.018, i + 3)); f.position.set(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - Math.sin(u * Math.PI) * .02, lerp(a.z, b.z, u) + .0006); bunting2.add(f); } }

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
const NH = .062 * A.NELLA.H / A.NELLA.BH, GH = .05 * A.GOAT.H / A.GOAT.BH, ANT_M = .0157 / A.ANT.H;
const nella = dynCard(A.NELLA.W, A.NELLA.H, NH, A.NELLA.AX, A.NELLA.G / A.NELLA.H, A.drawNella);
const goat = dynCard(A.GOAT.W, A.GOAT.H, GH, A.GOAT.AX, A.GOAT.G / A.GOAT.H, A.drawGoat);
const girl = dynCard(A.GOAT.W, A.GOAT.H, GH * .84, A.GOAT.AX, A.GOAT.G / A.GOAT.H, A.drawGoat);
const duck = dynCard(A.DUCK.W, A.DUCK.H, .036 * A.DUCK.H / A.DUCK.BH, .45, A.DUCK.G / A.DUCK.H, A.drawDuck);
const ants = dynCard(A.ANTS.W, A.ANTS.H, A.ANTS.H * ANT_M / .82, .5, A.ANTS.G / A.ANTS.H, A.drawAnts);
const ant = dynCard(A.ANT.W, A.ANT.H, .0157, .45, A.ANT.G / A.ANT.H, A.drawAnt);
const look = dynCard(A.ANT.W, A.ANT.H, .0157, .45, A.ANT.G / A.ANT.H, A.drawAnt);
const beaver = dynCard(A.BEAVER.W, A.BEAVER.H, .046 * A.BEAVER.H / A.BEAVER.BH, .5, A.BEAVER.G / A.BEAVER.H, A.drawBeaver);
const tort = dynCard(A.TORT.W, A.TORT.H, .028, .5, A.TORT.G / A.TORT.H, A.drawTortoise);
for (const c of [nella, goat, girl, duck, ants, ant, look, beaver, tort]) S.add(c.root);
const shN = blobShadow(.03, .36), shG = blobShadow(.016, .36), shGi = blobShadow(.014, .36), shD = blobShadow(.014, .36), shB = blobShadow(.018, .36), shT = blobShadow(.016, .36); S.add(shN, shG, shGi, shD, shB, shT);
// moving props
const umbHook = cutMesh(A.closedUmbrella(.024)); S.add(umbHook);
const berry = cutMesh(A.berryProp(.006)); S.add(berry);
const boatG = new THREE.Group(); S.add(boatG);
const BOAT_W = .075, hull = cutMesh(A.boat(BOAT_W)); boatG.add(hull);
const greenU = new THREE.Group(); S.add(greenU); const greenUm = cutMesh(A.bigUmbrella(.085)); greenU.add(greenUm);
const uPole = new THREE.Mesh(new THREE.CylinderGeometry(.0009, .0009, .05, 6), new THREE.MeshStandardMaterial({ color: '#7a4a2a' })); uPole.geometry.translate(0, .025, 0); uPole.castShadow = true; S.add(uPole);
const oars = [0, 1].map(() => { const m = cutMesh(A.oar(.03)); S.add(m); return m; });
const ribbonM = cutMesh(A.ribbon(.034)); S.add(ribbonM);
const cakeM = cutMesh(A.cakeProp(.03)); S.add(cakeM);
const sliceM = cutMesh(A.sliceProp(.008)); S.add(sliceM);
const peaM = cutMesh(A.peaProp(.0035)); S.add(peaM);
const toolbox = cutMesh(A.toolbox(.018)); S.add(toolbox);
const ripple = new THREE.Group(); { const m = cutMesh(A.ringMark(.014), { shadow: false }); ripple.add(m); ripple.rotation.x = -Math.PI / 2; S.add(ripple); }
const notes = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const m = cutMesh(A.note(.016, ['#ffd23f', '#ff9a5a', '#ff7ab8', '#5ac8ff'][i % 4])); S.add(m); return m; });
const memBridge = A.memoryBridge(560, 400), memBoat = A.memoryBoat(560, 400);

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const dropTex = spriteTex((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(230,250,255,1)'); g.addColorStop(.6, 'rgba(140,220,245,.9)'); g.addColorStop(1, 'rgba(140,220,245,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }, 64);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [], CONF = [], SPLASH = [];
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
const splash = particles(quad, new THREE.MeshBasicMaterial({ map: dropTex, transparent: true, depthWrite: false }), 240, billboard((i, t) => {
  const e = SPLASH[(i / 12) | 0]; if (!e) return null; const R = mulberry(i * 7 + 1), k = (t - e[0] - R() * .05) / .55; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; const bx = typeof e[1] === 'function' ? e[1]() : e[1]; return { x: bx + Math.cos(a) * .01 * k * sp, y: e[2] + Math.sin(k * Math.PI) * (.008 + R() * .006) * sp, z: e[3] + Math.sin(a) * .005 * k, s: .0022 * sp * (1 - k * .5) };
})); S.add(splash); PS.push(splash);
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
  stomp: LN(2).start + .15, goatAt: WD(3, 'goat'), duckAt: WD(3, 'duck'), antsAt: WD(3, 'six'), listen: LN(7).start, plip: WD(8, 'plip'), plop: WD(8, 'plop'), creak: WD(8, 'creak'),
  bump3: [0, 1, 2].map(k => WD(11, 'bump', k)), missing: LN(12).start, explain: LN(13).start, frost: WD(13, 'goat'), whisper: LN(14).start, burn: LN(15).start, sulk: LN(16).start,
  turn: LN(16).start + .4, sit: LN(17).start + .1, creak2: WD(18, 'creak'), peaDown: WD(19, 'put'),
  goTap: LN(20).start + .2, taps: [0, 1, 2].map(k => WD(21, 'tap', k)), boards: [WD(23, 'tap', 0), WD(23, 'tap', 1), WD(23, 'clunk')],
  watch2: LN(25).start, strawSlide: LN(26).start + .1, strawFly: WD(26, 'duck') - .25, strawLand: WD(26, 'brim'), still: LN(27).start, foot: WD(29, 'put'),
  under: LN(31).start + .1, shiny: LN(32).start, toss: LN(32).end - .5, lowerT: LN(33).start + .4, aboard: LN(34).start + .1, upNail: LN(35).start, loose: LN(36).start,
  right: LN(37).start, frown: LN(38).start, bottom: WD(39, 'look'), wobbly: WD(40, 'wobbly'),
  umbBack: LN(41).start + .2, rush: LN(43).start, listenN: LN(44).start, peek: LN(45).start + .2, heel: LN(48).start + .2, strawUp: WD(49, 'went'), setDown: LN(50).start,
  rise: LN(52).start + .5, shuf0: LN(53).start + .4, shuf1: LN(56).start + .3, goatBack: LN(54).start, antsBack: LN(55).start, tip: WD(56, 'plank'), gap: LN(57).start,
  studied: LN(59).start, umbLook: LN(61).start, umbUp: LN(62).start + .1, proud: LN(63).start, load: LN(64).start, row0: WD(64, 'rowed') - .3, ribbon: WD(64, 'ribbon'), row1: LN(65).end + 1.6,
  slice: LN(66).start + .4, half: WD(67, 'half'),
  cross0: TB.b - .2, crossEnd: LN(70).start + .3, bumps: [0, 1, 2].map(k => WD(69, 'bump', k)), plate: LN(71).start + .1, echo: LN(73).start, peaDrop: LN(74).start + .5, plipR: LN(75).start - .45,
  stamp: WD(77, 'stamped'), stampBack: WD(78, 'stamped'), duckTap: WD(79, 'tapped'), knock: LN(80).start + .3, ear: LN(82).start + .3, underN: LN(83).start, well: LN(84).start,
  tune0: LN(85).end + .3, moral: LN(87).start, night: LN(88).start,
};
const TUNE = [[0, 392, .3], [.3, 392, .25], [.58, 440, .5], [1.1, 392, .5], [1.62, 523, .5], [2.14, 494, .9]];   // "Happy birthday to you" (traditional tune)
const ECHO_D = .45;

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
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
function trunkAt(t, keys, d = .4) { let i = 0; for (let j = 0; j < keys.length; j++) if (t >= keys[j][0]) i = j; const cur = keys[i][1], prev = i ? keys[i - 1][1] : cur; return A.trunkMix(prev, cur, ss(seg(t, keys[i][0], keys[i][0] + d))); }
const pulse = (t, a, b) => Math.sin(clamp(seg(t, a, b)) * Math.PI);
const tapPulse = (t, times, d = .22) => { let v = 0; for (const tt of times) v = Math.max(v, pulse(t, tt - d, tt + d * .6)); return v; };
const kOf = (sp, t, z = .2) => sp === 2 ? S2(t, z) : S1(t, z);
const toStage = v => { S.worldToLocal(v); return v; };
const DECK = .0069, onDeck = (sp, x, z) => sp !== 2 && x > BX0 + .003 && x < BX1 - .003 && Math.abs(z - BZ) < BDp / 2 + .001 ? DECK : 0;

// ================= Nella =================
const NZ = BZ, N_STAND = .008, N_SIT = -.0135, N_BANK = -.08;
const NELLA_KEYS = [
  [0, N_STAND, NZ], [T.turn, N_STAND, NZ], [T.sit + .05, N_SIT, NZ], [T.shuf0, N_SIT, NZ], [T.shuf1, N_BANK, NZ], [TA.a + .6, N_BANK, NZ],
  [TA.a + 1.2, -.16, .165], [T.load + .8, -.16, .165], [T.row0, -.19, .182], [T.row1, .0, .182], [T.row1 + 1.6, .088, .175], [TB.a + .6, .088, .175],
  [TB.a + 1.2, .168, NZ], [T.cross0, .168, NZ], [T.crossEnd, -.03, NZ],
];
function boatX(t) { return lerp(-.105, .088, eio(seg(t, T.row0, T.row1))); }
function nellaState(t) {
  const sp = spreadAt(t), k = kOf(sp, t, .2);
  let a = along(t, NELLA_KEYS, .0065);
  const rowing = sp === 2 && t > T.row0 && t < T.row1;
  if (rowing) a = { ...a, x: boatX(t) - .088, z: .182, moving: true, ph: t * 7 };
  const p = { eyes: 'open', blink: blinkAt(t), mouth: 'smile', trunk: A.TRUNK.down, ears: 0, walk: a.ph, stride: a.moving ? 1 : 0, tailT: t * 2.2, talk: nellaTalk(t), brow: 'none', look: [0, 0], sit: 0, heel: 0, earDown: 0, burn: 0, slice: 0, wade: 0 };
  const dir = sp === 1 ? (t < T.turn + .25 ? -1 : 1) : sp === 2 ? 1 : -1;
  if (t > T.shuf0 && t < T.shuf1) p.stride = .6;
  if (sp === 1 && t < TA.a) { p.sit = ss(seg(t, T.sit, T.sit + .45)) * (1 - ss(seg(t, T.rise, T.rise + .6))); if (p.sit > .5) p.stride = 0; }
  const tk = [[0, 'down'], [LN(1).start - .25, 'up'], [LN(1).end + .3, 'down'], [T.listen, 'sniff'], [T.creak + .5, 'down'], [T.explain, 'hold'], [LN(13).end - .3, 'down'], [T.sulk, 'curl'], [T.sit + .5, 'down'],
    [T.toss + .2, 'hold'], [T.lowerT, 'sniff'], [T.upNail - .3, 'up'], [T.right + .2, 'sniff'], [T.umbBack - .2, 'hold'], [T.umbBack + .5, 'down'], [T.listenN, 'curl'], [T.heel, 'down'], [T.shuf0 + .3, 'curl'], [T.tip, 'sniff'], [T.gap + .8, 'down'],
    [T.studied, 'sniff'], [T.umbUp, 'up'], [T.umbUp + 1.4, 'down'], [T.row0 - .3, 'hold'], [T.row1, 'down'], [T.slice - .3, 'hold'], [T.half + .6, 'curl'],
    [TB.a, 'down'], [T.echo, 'up'], [T.echo + 1.4, 'down'], [T.ear - .4, 'rail'], [T.well, 'down'], [T.tune0 - .5, 'toot'], [T.tune0 + 3.4, 'up'], [T.moral, 'curl']];
  p.trunk = trunkAt(t, tk);
  if (t < LN(1).start) { p.brow = 'worried'; p.look = [-.4, .6]; }
  if (inLine(1, t, .2, .3) || inLine(2, t, 0, .2)) { p.brow = 'angry'; if (t > LN(1).end) p.mouth = 'flat'; }
  if (inLine(6, t, .1, .2)) { p.brow = 'up'; p.ears = .3; }
  if (t > T.listen && t < LN(8).end + .3) { p.ears = .55 * ss(seg(t, T.listen, T.listen + .4)); p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o'; }
  if (inLine(9, t, 0, .3)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (t > LN(10).start && t < LN(11).end + .2) { p.eyes = 'happy'; p.mouth = 'smile'; }
  if (inLine(12, t, 0, .2)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (inLine(13, t)) { p.mouth = t < T.frost ? 'open' : 'worried'; p.talk = t < T.frost ? .6 + .3 * Math.sin(t * 18) : 0; p.brow = 'up'; }
  if (t > T.whisper && t < LN(14).end + .3) { p.eyes = 'wide'; p.brow = 'worried'; p.mouth = 'o'; }
  if (t > T.burn && t < T.sit + 2.5) { p.burn = ss(seg(t, T.burn, T.burn + .5)) * (1 - ss(seg(t, T.sit + 1.5, T.sit + 2.5))); p.brow = 'sad'; p.mouth = 'worried'; }
  if (t > T.sulk && t < LN(17).end + .3) { p.eyes = 'closed'; p.mouth = 'pout'; p.brow = 'angry'; }
  if (inLine(18, t, 0, .3)) { p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o'; }
  if (t > LN(20).start && t < LN(23).end) { p.brow = 'up'; p.look = [-.7, .3]; }
  if (inLine(24, t, 0, .3)) { p.eyes = 'wide'; p.mouth = 'o'; p.look = [-.7, .5]; }
  if (inLine(30, t, 0, .3) || inLine(31, t)) { p.brow = 'worried'; p.look = [-.5, .6]; }
  if (t > T.lowerT && t < T.upNail) { p.mouth = 'flat'; p.look = [.4, .9]; }
  if (inLine(35, t, 0, .3)) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  if (inLine(36, t)) p.brow = 'worried';
  if (t > T.frown && t < LN(38).end + .2) { p.brow = 'angry'; p.mouth = 'flat'; }
  if (inLine(39, t, 0, .2)) { p.brow = 'worried'; p.look = t > T.bottom ? [-.8, .8] : [0, 0]; }
  if (inLine(40, t, 0, .4)) { p.eyes = 'wide'; p.mouth = 'o'; p.ears = .3; p.look = [-.8, .8]; }
  if (inLine(41, t, 0, .2)) { p.brow = 'sad'; p.mouth = 'worried'; }
  if (inLine(42, t, 0, .2)) { p.eyes = 'wide'; p.brow = 'worried'; p.mouth = 'worried'; p.burn = .5; }
  if (inLine(43, t)) { p.brow = 'angry'; p.mouth = 'flat'; }
  if (t > T.listenN && t < LN(46).end + .3) { p.ears = .7 * ss(seg(t, T.listenN, T.listenN + .5)); p.eyes = t < LN(45).start ? 'closed' : 'open'; p.mouth = 'flat'; p.look = [-.6, .7]; }
  if (t > T.heel && t < T.setDown + .6) { p.heel = ss(seg(t, T.heel, T.heel + .5)) * (1 - ss(seg(t, T.setDown, T.setDown + .5))); p.eyes = 'squeeze'; p.mouth = 'flat'; }
  if (inLine(49, t)) { p.eyes = 'wide'; p.mouth = 'o'; }
  if (t > T.shuf0 && t < T.shuf1) { p.mouth = 'flat'; p.brow = 'up'; }
  if (t > T.tip && t < T.gap) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
  if (t > T.gap && t < TA.a) { p.eyes = 'happy'; p.mouth = 'smile'; }
  if (sp === 2) {
    if (inLine(58, t, 0, .2)) p.brow = 'worried';
    if (inLine(59, t, 0, .3)) { p.look = [Math.sin((t - T.studied) * 3) * .9, .2]; p.brow = 'up'; }
    if (inLine(60, t, 0, .2)) p.eyes = 'happy';
    if (inLine(61, t)) { p.look = [.8, .5]; p.brow = 'up'; }
    if (t > T.umbUp && t < LN(63).end) { p.eyes = 'wide'; p.mouth = 'grin'; }
    if (t > T.load) { p.eyes = 'happy'; p.mouth = 'grin'; }
    p.wade = clamp(Math.min(seg(a.x + .03, RV0 - .02, RV0 + .01), 1 - seg(a.x + .03, RV1 - .01, RV1 + .02)));
    if (t > T.slice) { p.slice = t < T.half + .3 ? 1 : 0; p.eyes = 'happy'; p.mouth = 'grin'; }
  }
  if (sp === 3) {
    p.eyes = 'happy'; p.mouth = 'smile';
    if (inLine(70, t, 0, .3)) { p.eyes = 'open'; p.ears = .5; p.brow = 'up'; p.mouth = 'o'; }
    if (inLine(73, t, 0, .3)) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t > T.ear - .4 && t < T.well + .2) { p.earDown = ss(seg(t, T.ear - .4, T.ear + .3)) * (1 - ss(seg(t, T.well - .2, T.well + .2))); p.eyes = 'closed'; p.mouth = 'smile'; p.ears = .5; }
    if (t > T.tune0 - .5 && t < T.tune0 + 3.6) { p.eyes = 'happy'; p.mouth = 'smile'; p.ears = .45; }
    if (inLine(86, t)) { p.ears = .7; p.eyes = 'wide'; p.mouth = 'grin'; }
  }
  if (t > T.night) { p.eyes = 'happy'; p.mouth = 'smile'; }
  const rot = t > T.rush && t < T.rush + 1.2 ? Math.sin((t - T.rush) * 30) * .004 : 0;
  return { k, x: a.x, z: a.z, y: onDeck(sp, a.x, a.z), dir, rot, pose: p };
}

// ================= Goat =================
const G_TAP = -.083;
const GOAT_KEYS = [
  [0, -.115, .197], [T.goTap, -.115, .197], [T.goTap + 1.1, G_TAP, .2], [T.boards[2] + 1.0, G_TAP, .2], [T.boards[2] + 2.4, -.118, .2], [T.goatBack, -.118, .2], [T.goatBack + 1.6, -.15, .2], [TA.a + .6, -.15, .2],
  [TA.a + 1.2, -.2, .207], [T.load + .3, -.2, .207], [T.load + 1.4, -.112, .2205],
  [TB.a + 1.2, .2, .205], [T.cross0 + .7, .2, .205], [T.crossEnd + .7, .045, .192],
];
const BOARD_T = [0, 1, 2].map(i => BX0 + PLW * (i + .3));
function goatState(t) {
  const sp = spreadAt(t), k = kOf(sp, t, .2);
  let a = along(t, GOAT_KEYS, .0045);
  const inBoat = sp === 2 && t > T.load + 1.4 && t < T.row1 + .8;
  if (inBoat) a = { ...a, x: boatX(t) - .004, z: .2205, moving: false };
  if (sp === 2 && t > T.row1 + .8) { const u = eio(seg(t, T.row1 + .8, T.row1 + 2.2)); a = { ...a, x: lerp(boatX(T.row1) - .004, .148, u), z: lerp(.2205, .205, u), moving: u > 0 && u < 1 }; }
  const p = { eyes: 'open', blink: blinkAt(t, 1.1), mouth: 'smile', talk: goatTalk(t), brow: 'none', arm: 'hold', walk: a.ph, stride: a.moving ? 1 : 0, straw: 0, tilt: 0 };
  let rot = 0;
  if (sp === 1) {
    p.straw = t < T.strawSlide ? 0 : t < T.strawFly ? ss(seg(t, T.strawSlide, T.strawFly)) : 2;
    if (inLine(9, t, .1, .3) || (t > T.watch2 - 1.2 && t < T.watch2 + .4)) p.arm = 'watch';
    if (t > T.taps[0] - .5 && t < T.boards[2] + .7) { p.arm = 'tap'; p.tapK = tapPulse(t, [...T.taps, ...T.boards]); }
    if (inLine(13, t)) { p.tilt = Math.sin(t * 7); p.eyes = 'wide'; p.look = [.5, .8]; p.brow = 'worried'; rot = Math.sin(t * 7) * .03; }
    if (inLine(4, t, .1, .2)) p.brow = 'angry';
    if (inLine(9, t, 0, .2)) { p.brow = 'up'; p.mouth = 'grin'; }
    if (t > T.boards[2] - .05 && t < LN(24).end + .3) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'up'; }
    if (t > T.watch2 + .4 && t < LN(25).end + .3) { p.brow = 'up'; p.mouth = 'o'; }
    if (t > T.strawSlide && t < T.strawLand + .6) { p.eyes = 'wide'; p.mouth = 'o'; p.look = [.8, .6]; }
    if (inLine(37, t, .1, .3)) { p.brow = 'up'; p.mouth = 'smile'; }
    if (t > T.listenN && t < LN(46).end) p.look = [.7, .7];
    if (t > T.tip && t < TA.a) { p.eyes = 'wide'; p.mouth = 'o'; }
    if (p.arm === 'tap') {   // slide so the spoon tip lands on the rail / board being tapped
      const tgts = [...RAIL_X, ...BOARD_T], times = [...T.taps, ...T.boards]; let i = 0; for (let j = 0; j < times.length; j++) if (t > times[j] - .45) i = j;
      const off = (A.goatSpoonTip(1)[0] - A.GOAT.AX * A.GOAT.W) * (GH / A.GOAT.H);
      const want = tgts[i] - off, prev = i ? tgts[i - 1] - off : a.x; a = { ...a, x: lerp(prev, want, ss(seg(t, times[i] - .45, times[i] - .2))) };
    }
  }
  if (sp === 2) {
    if (inLine(58, t, 0, .3)) { p.brow = 'sad'; p.mouth = 'worried'; }
    if (t > T.umbUp) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (inLine(65, t, 0, .5)) { p.brow = 'up'; p.eyes = 'open'; p.mouth = 'grin'; }
    if (t > T.slice - .8) p.arm = 'plate';
  }
  if (sp === 3) {
    p.arm = 'plate'; p.eyes = 'happy';
    if (t > T.plate && t < T.plate + 1.2) { p.tilt = Math.sin((t - T.plate) * 14) * 2; p.eyes = 'wide'; p.mouth = 'o'; rot = Math.sin((t - T.plate) * 14) * .05; }
    if (inLine(72, t, 0, .3)) { p.eyes = 'wide'; p.brow = 'worried'; }
  }
  return { k, x: a.x, z: a.z, y: inBoat ? .005 : onDeck(sp, a.x, a.z), dir: sp === 3 ? -1 : 1, rot, pose: p };
}

// ================= Duck, ants, the girl, the carpenter =================
const DUCK_KEYS = [[0, -.175, .21], [TA.a + .6, -.175, .21], [TA.a + 1.2, -.12, .232], [T.umbUp - 1.2, -.12, .232], [T.umbUp - .2, -.088, .232], [T.load + .4, -.088, .228], [T.load + 1.6, -.139, .2205],
  [TB.a + 1.2, .19, .232], [T.cross0 + 1.0, .19, .232], [T.crossEnd + 1.0, .115, .199]];
function duckState(t) {
  const sp = spreadAt(t), k = kOf(sp, t, .2);
  let a = along(t, DUCK_KEYS, .004);
  const inBoat = sp === 2 && t > T.load + 1.6;
  if (inBoat) a = { ...a, x: boatX(t) - .03, z: .2205, moving: false };
  const p = { blink: blinkAt(t, .4), eyes: 'open', quack: duckTalk(t), walk: a.ph, stride: a.moving ? 1 : 0, umb: 'open', dripT: t * 1.3, straw: 0, flap: 0, row: 0, brow: 'none' };
  if (sp === 1) {
    p.umb = t < T.toss ? 'open' : t < T.umbBack + .4 ? 'none' : 'closed';
    p.straw = t > T.strawLand ? 1 : 0;
    if (inLine(14, t, .1, .2)) { p.whisper = 1; p.brow = 'worried'; }
    if (t > T.toss - .3 && t < T.toss + .3) p.flap = .8;
    if (inLine(51, t, .1, .3)) { p.brow = 'up'; p.flap = .4; }
    if (t > T.tip && t < TA.a) p.eyes = 'wide';
  } else if (sp === 2) {
    p.umb = 'none'; p.straw = 1;
    if (t > T.umbUp - .4 && t < T.umbUp + .6) p.flap = 1;
    if (inLine(63, t, 0, .3)) { p.eyes = 'happy'; p.flap = .5 + .5 * Math.sin(t * 12); }
    if (inBoat && t > T.row0 && t < T.row1) p.row = t * 7;
    if (t > T.slice) p.eyes = 'happy';
  } else { p.umb = 'closed'; p.eyes = 'happy'; if (t > T.duckTap - .4 && t < T.knock + 1.2) { p.umb = 'tap'; p.tapK = tapPulse(t, [T.duckTap, T.duckTap + .25]); } }
  return { k, x: a.x, z: a.z, y: inBoat ? .006 : onDeck(sp, a.x, a.z), dir: sp === 3 ? -1 : 1, pose: p };
}
const ANTS_KEYS = [[0, -.1, .212], [T.antsBack, -.1, .212], [T.antsBack + 1.6, -.15, .212], [TA.a + .6, -.15, .212],
  [TA.a + 1.2, -.188, .214], [T.load + .2, -.188, .214], [T.load + 1.3, -.092, .2215],
  [TB.a + 1.2, .2, .245], [T.cross0 + .8, .2, .245], [T.crossEnd + .9, .018, .19]];
const AG = A.ANTS.H * ANT_M / .82 / A.ANTS.H, SLOT2 = -117 * AG, SLOT4 = 293 * AG;
function antsState(t) {
  const sp = spreadAt(t), k = kOf(sp, t, .15);
  let a = along(t, ANTS_KEYS, .0025);
  const inBoat = sp === 2 && t > T.load + 1.3 && t < T.row1 + 1;
  if (inBoat) a = { ...a, x: boatX(t) + .024, z: .2215, moving: false };
  if (sp === 2 && t > T.row1 + 1) { const u = eio(seg(t, T.row1 + 1, T.row1 + 2.2)); a = { ...a, x: lerp(boatX(T.row1) + .024, .1, u), z: lerp(.2215, .226, u), moving: u > 0 && u < 1, ph: t * 30 }; }
  const smallOut = sp === 1 && t > T.foot - .25 && t < T.antsBack - .1, lookOut = sp === 1 && t > T.under && t < T.antsBack - .1;
  const pea = sp === 1 ? (t > T.peaDown && t < T.antsBack - .2 ? 'down' : 'carry') : sp === 3 && t > T.peaDrop ? 'none' : 'carry';
  const p = { has: [1, 1, smallOut ? 0 : 1, 1, lookOut ? 0 : 1, 1], pea, walk: a.ph, stride: a.moving ? 1 : 0, blink: blinkAt(t, 2.2), eyes: 'open', mouth: 'smile', talk: 0 };
  if (sp === 1 && t > T.still && t < LN(28).end) { p.eyes = 'wide'; p.stride = 0; }
  if (sp === 1 && t > T.tip && t < TA.a) { p.eyes = 'wide'; p.mouth = 'o'; }
  if (sp === 3 && t > T.underN && t < LN(83).end) p.talk = Math.abs(Math.sin(t * 9)) > .5 ? .7 : 0;
  if (sp === 3 && t > T.peaDrop - .3 && t < T.peaDrop + .8) { p.eyes = 'wide'; p.mouth = 'o'; }
  return { k, x: a.x, z: a.z, y: inBoat ? .019 : onDeck(sp, a.x, a.z), dir: sp === 3 ? -1 : 1, pose: p, smallOut, lookOut };
}
let UMB_TIP = null;   // stage position of the hooked umbrella's tip (set in render)
function antState(t, as) {   // the smallest ant, while she is out of the line (spread 1)
  if (spreadAt(t) !== 1 || !as.smallOut) return null;
  const home = [as.x + SLOT2, as.z];
  const p = { v: 'small', walk: t * 26, stride: 0, blink: blinkAt(t, .7), eyes: 'open', mouth: 'smile', talk: antTalk(t), lift: 0, nail: 0 };
  let x = home[0], z = home[1], y = 0, dir = 1, vis = true;
  const front = [home[0], .25];
  if (t < T.under) { const q = along(t, [[T.foot - 1.0, home[0], home[1]], [T.foot - .2, front[0], front[1]]], .0018); x = q.x; z = q.z; p.stride = q.moving ? 1 : 0; p.walk = q.ph; p.lift = t > T.foot - .1 ? ss(seg(t, T.foot - .1, T.foot + .3)) : 0; if (inLine(30, t, 0, .2)) { p.brow = 'up'; p.lift = .4; } }
  else if (t < T.aboard) {   // to the bridge's front edge, then under the deck, out again where the umbrella comes down
    const keys = [[T.under, front[0], front[1]], [T.under + 1.6, BX0 + .015, BZ + BDp / 2 + .004], [T.shiny + .4, BX0 + .02, BZ + .012], [T.aboard - .4, N_SIT + .05, BZ + .02], [T.aboard, N_SIT + .05, BZ + BDp / 2 + .008]];
    const q = along(t, keys, .0018); x = q.x; z = q.z; p.stride = q.moving ? 1 : 0; p.walk = q.ph;
    vis = !(t > T.under + 1.7 && t < T.aboard - .35);
    if (inLine(32, t)) { vis = true; x = BX0 + .03; z = BZ + BDp / 2 + .007; y = -.002; p.eyes = 'wide'; p.mouth = 'grin'; }
  } else if (t < T.right + .6 && UMB_TIP) { x = UMB_TIP.x + .002; y = Math.max(0, UMB_TIP.y - .002); z = UMB_TIP.z + .001; p.nail = t > T.upNail - .2 ? 1 : 0; p.eyes = t > T.upNail ? 'happy' : 'open'; }
  else if (t < T.antsBack - .9) { x = N_SIT + .045; z = BZ + BDp / 2 - .006; y = .0068; dir = -1; if (inLine(40, t) || inLine(41, t)) p.eyes = 'wide'; }
  else { const q = along(t, [[T.antsBack - .9, N_SIT + .045, BZ + BDp / 2 - .006], [T.antsBack - .1, home[0], home[1]]], .0018); x = q.x; z = q.z; y = .006 * (1 - seg(t, T.antsBack - .6, T.antsBack - .3)); p.stride = 1; p.walk = q.ph; dir = -1; }
  return { x, y, z, dir, vis, pose: p };
}
function lookState(t, as) {   // the lookout: under the rail, peeking out from the front edge of the deck
  if (spreadAt(t) !== 1 || !as.lookOut) return null;
  const home = [as.x + SLOT4, as.z], peekOut = t > T.peek - .4 && t < LN(46).end + .4, spot = [BX0 + PLW * 2.5, BZ + BDp / 2 + (peekOut ? .007 : -.01)];
  const p = { v: 'lookout', walk: t * 26, stride: 0, blink: blinkAt(t, 1.9), eyes: 'open', mouth: 'smile', talk: lookTalk(t) };
  let q, dir = 1;
  if (t < T.antsBack - 1.2) q = along(t, [[T.under, home[0], home[1]], [T.under + 2.2, spot[0], spot[1]]], .0018);
  else { q = along(t, [[T.antsBack - 1.2, spot[0], spot[1]], [T.antsBack - .1, home[0], home[1]]], .0018); dir = -1; }
  p.stride = q.moving ? 1 : 0; p.walk = q.ph;
  if (t > T.peek - .2 && t < LN(46).end + .3) p.brow = 'up';
  return { x: q.x, y: 0, z: q.z, dir, pose: p, vis: q.moving || peekOut };
}
const GIRL_KEYS = [[0, .205, .14], [TB.a + .6, .2, .14], [TB.a + 1.2, .21, .16], [T.cross0 + .9, .21, .16], [T.crossEnd + 1.2, .158, .17]];
function girlState(t) {
  const sp = spreadAt(t); if (sp === 1) return null; const k = kOf(sp, t, .2), a = along(t, GIRL_KEYS, .004);
  const p = { girl: true, arm: 'down', eyes: 'happy', mouth: 'grin', blink: blinkAt(t, 1.6), walk: a.ph, stride: a.moving ? 1 : 0, stamp: 0 };
  if (sp === 2 && t < T.slice - .8) { p.eyes = 'open'; p.mouth = 'smile'; }
  if (sp === 2 && t > T.slice - .8 && t < T.slice + .8) { p.arm = 'wave'; p.waveT = t * 8; }
  if (sp === 3 && t > T.stamp - .35 && t < T.stamp + .4) { p.stamp = pulse(t, T.stamp - .35, T.stamp + .1); p.eyes = 'squeeze'; }
  if (sp === 3 && t > T.stampBack - .1 && t < LN(78).end + .5) { p.eyes = 'wide'; p.mouth = 'o'; }
  return { k, x: a.x, z: a.z, y: onDeck(sp, a.x, a.z), dir: -1, pose: p };
}
function beaverState(t) {
  const sp = spreadAt(t); if (sp === 1) return null; const k = kOf(sp, t, .2);
  const p = { blink: blinkAt(t, 2.4), eyes: 'open', mouth: 'smile', hammer: 0 };
  if (sp === 2) return null;
  if (t < LN(68).end) p.hammer = t * 9; else { p.hammer = 1.2; p.eyes = 'happy'; }
  return { k, x: -.13, z: .205, pose: p };
}

// ================= camera =================
function fit(x, yb, yt, z, o = {}) { const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .13, ty = yb - .2 * h + h / 2 + PG; return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3]; }
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = .95, glide = 0) => SHOTS.push({ t, glide, plain: !glide, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys });
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];
const NELLA_F = (x, o = {}) => fit(x, 0, .078, NZ, { aper: 2.3, ...o });
const GOAT_F = (x, z = .2) => fit(x, 0, .064, z, { aper: 2.4 });
const DUCK_F = (x, z = .21) => fit(x, 0, .062, z, { aper: 2.4 });
const ANTS_F = (x, z = .205) => fit(x, 0, .062, z, { e: .25, aper: 2.5 });
const WIDE1 = fit(-.055, -.008, .11, .2, { aper: 2.1 });
// spread 1 — the bridge
shot(0, WIDE1, .93);
shot(WD(0, 'would') - .1, fit(-.13, 0, .07, .215, { aper: 2.3 }), .96);
shot(WD(0, 'nella') - .1, NELLA_F(.008), .95);
shotK(LN(0).end - .2, [[LN(0).end - .2, fit(-.02, -.012, .2, .17, { aper: 2.0 })], [CLOSE0 + 1.2, [.0, .36, .62, .0, .03, .15, 32, 2.6]], [SHUT + .2, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN0, [.0, .5, .5, .0, .03, .16, 32, 3.2]], [OPEN1, OVER], [LN(1).start - .4, NELLA_F(.008, { e: .2 })]], .9);
shot(LN(2).start - .05, fit(.006, -.006, .07, .18, { e: .4, aper: 2.4 }), .96);
shot(LN(3).start - .05, fit(-.14, 0, .078, .21, { aper: 2.2 }), .98);
shot(T.goatAt - .1, GOAT_F(-.135, .2), .97); shot(T.duckAt - .1, DUCK_F(-.175), .96); shot(T.antsAt - .1, ANTS_F(-.105), .96);
shot(LN(4).start - .05, GOAT_F(-.135, .2), .97);
shot(LN(5).start - .05, NELLA_F(.008), .95);
shot(LN(7).start - .05, WIDE1, .97);
shot(T.plip - .15, fit(-.175, 0, .07, .21, { aper: 2.4 }), .97); shot(T.plop - .1, fit(.035, -.006, .03, .245, { e: .5, aper: 2.6 }), .97); shot(T.creak - .1, fit(-.005, -.004, .085, .185, { e: .25, aper: 2.3 }), .975);
shot(LN(9).start - .05, GOAT_F(-.135, .2), .97);
shot(LN(9).end + .05, WIDE1, .985);
shot(LN(10).start - .05, fit(-.045, 0, .12, .18, { aper: 2.2 }), .975);
shot(LN(13).start - .05, fit(-.065, 0, .095, .19, { aper: 2.3 }), .975);
shot(LN(14).start - .05, DUCK_F(-.175), .95);
shot(LN(15).start - .05, fit(.01, .012, .072, .175, { aper: 2.6 }), .96);
shot(LN(16).start - .05, fit(-.005, 0, .085, .178, { aper: 2.3 }), .97);
shot(LN(18).start - .05, fit(-.03, -.006, .05, .19, { e: .4, aper: 2.4 }), .97);
shot(LN(19).start - .05, ANTS_F(-.105), .96);
shot(LN(20).start - .05, fit(-.07, 0, .1, .19, { aper: 2.3 }), .975);
shot(LN(21).start - .25, fit(-.07, 0, .092, .19, { aper: 2.3 }), .975);
shot(LN(22).start - .05, fit(-.07, 0, .092, .19, { aper: 2.3 }), .975);
shot(LN(23).start - .25, fit(-.07, 0, .092, .19, { aper: 2.3 }), .975);
shot(LN(24).start - .05, fit(-.04, -.006, .026, .2, { e: .8, aper: 2.8 }), .95);
shot(LN(25).start - .05, fit(-.085, 0, .066, .2, { aper: 2.4 }), .96);
shot(LN(26).start - .05, fit(-.075, 0, .1, .19, { aper: 2.3 }), .98);
shot(LN(27).start - .05, ANTS_F(-.105), .96);
shot(LN(28).start - .05, WIDE1, .97);
shot(LN(29).start - .05, fit(-.1 + SLOT2, -.002, .022, .25, { e: .8, aper: 2.8 }), .96);
shot(LN(31).start - .05, fit(-.045, 0, .09, .19, { aper: 2.3 }), .975);
shot(LN(32).start - .05, fit(-.045, 0, .09, .19, { aper: 2.3 }), .975);
shot(LN(33).start - .05, fit(.005, 0, .066, .185, { aper: 2.4 }), .97);
shot(LN(34).start - .05, fit(.005, 0, .066, .185, { aper: 2.4 }), .97);
shot(LN(35).start - .05, fit(.005, 0, .066, .185, { aper: 2.4 }), .97);
shot(LN(36).start - .05, fit(-.036, -.006, .026, .2, { e: .8, aper: 2.8 }), .95);
shot(LN(37).start - .05, fit(-.045, 0, .09, .19, { aper: 2.3 }), .975);
shot(LN(38).start - .05, NELLA_F(-.02, { e: .15 }), .97);
shot(LN(40).start - .05, fit(-.035, -.004, .085, .19, { e: .3, aper: 2.4 }), .97);
shot(LN(41).start - .05, WIDE1, .97);
shot(LN(42).start - .05, fit(-.07, 0, .1, .19, { aper: 2.3 }), .975);
shot(LN(43).start - .05, NELLA_F(-.02, { e: .15 }), .97);
shot(LN(45).start - .05, fit(-.036, -.004, .022, .207, { e: .78, aper: 2.8 }), .95);
shot(LN(47).start - .05, NELLA_F(-.02, { e: .15 }), .97);
shot(LN(48).start - .05, fit(-.04, -.004, .092, .19, { e: .3, aper: 2.4 }), .97);
shot(LN(51).start - .05, fit(-.135, 0, .066, .205, { aper: 2.4 }), .97);
shot(LN(52).start - .05, WIDE1, .97);
shot(LN(53).start - .05, fit(-.07, -.004, .095, .195, { aper: 2.3 }), .98);
shot(LN(54).start - .05, fit(-.12, 0, .066, .205, { aper: 2.3 }), .97);
shot(LN(55).start - .05, fit(-.14, 0, .07, .215, { aper: 2.3 }), .97);
shot(LN(56).start - .05, fit(-.08, -.004, .1, .19, { aper: 2.3 }), .975);
shot(LN(57).start - .05, fit(-.06, -.004, .08, .19, { e: .35, aper: 2.4 }), .97);
shot(LN(57).end + .1, WIDE1, .98);
shot(TA.a + .25, OVER, .99, 1.5);
// spread 2 — the river
const WIDE2 = fit(-.03, -.008, .11, .2, { aper: 2.1 });
shot(TA.b + .3, fit(-.165, -.014, .085, .2, { aper: 2.3 }), .97, 1.5);
shot(LN(59).start - .05, fit(-.16, -.012, .08, .18, { aper: 2.3 }), .97);
shot(LN(60).start - .05, fit(-.13, -.008, .12, .18, { aper: 2.2 }), .975);
// 2026-11-23: was fit(-.105, -.004, .05, .222) — the low camera put the umbrella's arch across Nella's face and cut the lifted umbrella's top
shot(LN(61).start - .05, fit(-.12, -.006, .1, .2, { e: .4, aper: 2.4 }), .95);
shot(LN(63).start - .05, fit(-.11, 0, .09, .21, { aper: 2.3 }), .97);
shot(LN(64).start - .05, fit(-.1, -.004, .11, .205, { aper: 2.2 }), .98);
shot(T.row0 + .4, WIDE2, .98);
shot(WD(64, 'leaving') - .1, fit(-.045, -.006, .045, .04, { e: .3, aper: 2.6 }), .96);
shot(LN(65).start - .05, fit(.03, -.004, .1, .21, { aper: 2.2 }), .98);
shot(LN(65).end + .6, fit(.09, 0, .085, .2, { aper: 2.2 }), .98);
shot(LN(66).start - .05, fit(.125, 0, .1, .185, { aper: 2.2 }), .97);
shot(LN(67).start - .05, fit(.1, 0, .088, .2, { aper: 2.3 }), .975);
shot(TB.a + .25, OVER, .99, 1.2);
// spread 3 — the bridge at sunset
const WIDE3 = fit(.04, -.008, .105, .2, { aper: 2.1 });
shot(TB.b + .3, WIDE3, .97, 1.5);
shot(LN(68).start - .05, fit(-.13, 0, .066, .205, { aper: 2.4 }), .96);
shot(LN(69).start - .05, WIDE3, .98);
shot(LN(70).start - .05, fit(.0, 0, .075, .18, { aper: 2.3 }), .97);
shot(LN(71).start - .05, fit(.0, 0, .075, .18, { aper: 2.3 }), .97);
// 2026-11-23: was fit(.0, 0, .075, .18) — no room above Nella's head, so her bubble went over Goat (pointing at him); more headroom
shot(LN(73).start - .05, fit(.0, 0, .095, .18, { aper: 2.3 }), .97);
shot(LN(74).start - .05, fit(.01, -.004, .078, .19, { e: .4, aper: 2.4 }), .975);
shot(LN(76).start - .05, WIDE3, .97);
// 2026-11-23: was yt .057 — Duck's tail and Tortoise's tail sat ~15 px from the left/right edges; ~12% wider keeps both well inside
shot(LN(77).start - .05, fit(.16, 0, .064, .19, { aper: 2.4 }), .97);
shot(LN(79).start - .05, fit(.16, 0, .064, .19, { aper: 2.4 }), .97);
shot(LN(81).start - .05, fit(.0, 0, .075, .18, { e: .2, aper: 2.3 }), .97);
shot(LN(84).start - .05, WIDE3, .97);
shot(LN(85).start - .05, fit(.07, 0, .12, .17, { aper: 2.2 }), .985);
shot(LN(87).start - .05, fit(.07, 0, .12, .17, { aper: 2.2 }), .98);
shotK(END0 - .2, [[END0 - .2, fit(.03, -.02, .2, .18, { aper: 2.1 })], [SHUT2a, fit(.03, 0, .09, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .6);
SHOTS.sort((a, b) => a.t - b.t);
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR; s.keys = s.keys.map(([tt, k]) => [tt ?? end, k]);
  if (s.glide && i > 0) { const pv = SHOTS[i - 1], d = Math.min(s.glide, s.t - pv.t - .4); if (d > .2) { s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; } }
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
const cache = {};
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const GREEN = { ribbon: '#2f8f4e' };
const SEC = n => TL.lines.find(l => l.section === n).start;
const chap = (n, title, o = {}) => ({ t0: SEC(n) - .9, t1: SEC(n) + 2.4, rib: `Chapter ${n}`, title, big: 74, ...o });
const SIGNS = [
  { t0: LN(0).start + .2, t1: WD(0, 'nella') - .65, rib: 'Listen!', title: 'Can you hear the creak?', big: 74, col: '#ffd84f', ...GREEN },
  { ...chap(1, 'The Bridge Is Shut'), t0: OPEN0 + .2, t1: LN(1).start - .7 },
  { t0: LN(9).end + .1, t1: SEC(2) - 1.5, rib: 'Join in!', title: 'Plip! Plop! Creak!', big: 70, col: '#ffb347', ...GREEN },
  chap(2, 'One Bump Missing'),
  chap(3, 'Tap, Tap, Clunk'),
  { t0: LN(30).end + .1, t1: SEC(4) - 1.5, rib: 'Join in!', title: 'Tap 3 beats, then 2!', big: 64, col: '#ffb347', ...GREEN },
  { ...chap(4, 'The Shiny Thing'), t1: SEC(4) + 1.4 },
  chap(5, 'Just One Heel'),
  { t0: LN(47).end + .05, t1: LN(48).start - .1, rib: 'Try it!', title: 'Heel up, toes down!', big: 64, col: '#ffd84f', ...GREEN },
  { ...chap(6, 'Everybody Off'), t0: SEC(6) - 2.3, t1: SEC(6) - .2 },
  { t0: LN(57).end + .15, t1: TA.a - .1, rib: 'Join in!', title: 'Step back with your fingers!', big: 58, col: '#ffb347', ...GREEN },
  { ...chap(7, 'The Hidden Boat'), t0: SEC(7) - 2.0, t1: SEC(7) - .15 },
  { t0: LN(65).end + .1, t1: SEC(8) - 1.5, rib: 'Join in!', title: 'Row, row with Duck!', big: 66, col: '#ffb347', ...GREEN },
  chap(8, 'The Party'),
  { ...chap(9, 'The Echo'), t0: SEC(9) - .05, t1: SEC(9) + 2.6 },
];
const ACTIONS = [
  { t0: T.plip, text: 'Plip!', p: [560, 300], col: ['#a8f0ff', '#3fa1ff'], d: .9, size: 100, rays: false },
  { t0: T.plop, text: 'Plop!', p: [1300, 300], col: ['#a8f0ff', '#3fa1ff'], d: .9, size: 110, rays: false },
  { t0: T.creak, text: 'CREAK!', p: [1400, 230], col: ['#fff35a', '#ff9a2e'], d: 1.2, size: 120 },
  ...T.bump3.map((tt, i) => ({ t0: tt, text: 'bump', p: [1180 + i * 230, 230 + (i % 2) * 40], col: ['#fff35a', '#ff9a2e'], d: T.missing + .6 - tt, size: 80, rays: false, fixed: true })),
  { t0: T.creak2, text: 'CREAK!', p: [1400, 230], col: ['#fff35a', '#ff9a2e'], d: 1.2, size: 120 },
  ...T.taps.map((tt, i) => ({ t0: tt, text: 'tap', p: [620 + i * 300, 250], col: ['#fff35a', '#ffb02e'], d: .8, size: 84, rays: false })),
  ...T.boards.map((tt, i) => ({ t0: tt, text: i < 2 ? 'tap' : 'CLUNK!', p: [620 + i * 300, 250], col: i < 2 ? ['#fff35a', '#ffb02e'] : ['#ffe2a8', '#ff5a2e'], d: i < 2 ? .8 : 1.3, size: i < 2 ? 84 : 120, rays: i === 2, fixed: i < 2 })),
  { t0: T.upNail + .4, text: '?', p: () => cache.nail && [cache.nail[0] + 120, cache.nail[1] - 100], col: ['#fff35a', '#ff9a2e'], d: 1.6, size: 110, rays: false, fixed: true },
  { t0: T.wobbly, text: 'Wobble!', p: [1350, 300], col: ['#a8f0ff', '#3fa1ff'], d: 1.1, size: 100 },
  { t0: T.tip, text: 'CLONK!', p: [1250, 300], col: ['#ffe2a8', '#ff7a2e'], d: 1.1, size: 110 },
  ...T.bumps.map((tt, i) => ({ t0: tt, text: 'bump', p: [700 + i * 260, 240], col: ['#fff35a', '#ff9a2e'], d: 1.0, size: 84, rays: false, fixed: true })),
  { t0: T.plipR, text: 'plip', p: [1250, 330], col: ['#a8f0ff', '#3fa1ff'], d: 1.0, size: 80, rays: false },
  { t0: T.stamp, text: 'STAMP!', p: [700, 300], col: ['#fff35a', '#ff9a2e'], d: 1.1, size: 110 },
  { t0: T.stampBack, text: 'stamp!', p: [1300, 300], col: ['#ffe2a8', '#ffb02e'], d: 1.1, size: 84, rays: false },
  { t0: T.knock, text: 'knock, knock!', p: [1250, 300], col: ['#ffe2a8', '#ffb02e'], d: 1.6, size: 80, rays: false },
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.4 });
for (const r of POPS) for (const [rise] of SEG[r.sp]) if (rise > 0) ev(rise + r.d + .1, 'pop');
for (const tr of TURNS) { ev(tr.a, 'fold', { d: .5 }); ev(tr.a + .45, 'page', { d: tr.b - tr.a - .7 }); }
{ let lastN = 0, lastG = 0, lastD = 0, lastA = 0;
  for (let t = 0; t < DUR; t += 1 / 30) {
    const n = nellaState(t); if (n.pose.stride > .3 && Math.floor(n.pose.walk / Math.PI) !== lastN) { lastN = Math.floor(n.pose.walk / Math.PI); if (n.k > .5) ev(t, n.pose.wade > .5 ? 'wade' : (spreadAt(t) !== 2 && n.x > BX0 && n.x < BX1 ? 'woodstep' : 'stomp')); }
    const g = goatState(t); if (g.pose.stride > .3 && Math.floor(g.pose.walk / Math.PI) !== lastG) { lastG = Math.floor(g.pose.walk / Math.PI); if (g.k > .5) ev(t, 'step'); }
    const d = duckState(t); if (d.pose.stride > .3 && Math.floor(d.pose.walk / Math.PI) !== lastD) { lastD = Math.floor(d.pose.walk / Math.PI); if (d.k > .5) ev(t, 'pat'); }
    const a = antsState(t); if (a.pose.stride > .3 && Math.floor(a.pose.walk / Math.PI / 2) !== lastA) { lastA = Math.floor(a.pose.walk / Math.PI / 2); if (a.k > .5) ev(t, 'patter'); }
  } }
for (let i = 0; i < 4; i++) ev(T.stomp + i * .55, 'stomp');
ev(T.listen - .2, 'musicdip', { d: LN(8).end - T.listen + .6 }); ev(T.plip, 'plip'); ev(T.plop, 'plop'); ev(T.creak, 'creak', { d: .9 });
for (const tt of T.bump3) ev(tt, 'bump'); ev(T.missing + .5, 'tink');
ev(T.whisper, 'musicdip', { d: 1.6 }); ev(T.sit + .35, 'thump', { soft: 1 }); ev(T.creak2, 'creak', { d: 1.0 }); ev(T.peaDown, 'patter');
for (const tt of T.taps) ev(tt, 'woodtap'); ev(T.boards[0], 'woodtap'); ev(T.boards[1], 'woodtap'); ev(T.boards[2], 'clunk'); ev(LN(21).start - .2, 'musicdip', { d: LN(23).end - LN(21).start + .6 });
ev(T.watch2 - 1.0, 'tick'); ev(T.strawFly, 'swish'); ev(T.strawLand, 'boing');
ev(T.foot, 'tink'); ev(T.under + 1.6, 'rustle'); ev(LN(32).start + .3, 'tink'); ev(T.toss, 'swish'); ev(T.toss + .55, 'woodtap'); ev(T.lowerT + .2, 'swish'); ev(T.upNail + .2, 'nail'); ev(T.upNail + .4, 'sparkle', { d: 1.0 });
ev(T.loose + .2, 'creak', { d: .7 }); ev(T.wobbly, 'wobble');
ev(T.umbBack, 'swish'); ev(T.listenN, 'musicdip', { d: 2.0 }); ev(T.peek + .2, 'tink'); ev(T.strawUp, 'creak', { d: .5 }); ev(T.setDown + .2, 'woodtap');
ev(T.tip, 'clunk'); ev(T.tip + .1, 'boing'); ev(T.gap + .3, 'sparkle', { d: 1.4 }); ev(T.gap, 'water', { d: 3 });
ev(T.studied, 'tink'); ev(T.umbLook + .3, 'rustle'); ev(T.umbUp, 'whoosh'); ev(T.umbUp + .3, 'sparkle', { d: 1.2 }); ev(T.proud + .2, 'quack');
ev(T.load + .4, 'boing'); ev(T.load + 1.0, 'woodtap'); for (let t = T.row0 + .3; t < T.row1 - .2; t += 1.2) ev(t, 'row'); ev(T.ribbon, 'pop', { big: 1 }); ev(T.ribbon + .1, 'sparkle', { d: 1.0 });
ev(T.slice - .2, 'cheer'); ev(T.slice, 'tink'); ev(T.half, 'swish'); ev(T.half + .4, 'sparkle', { d: 1.0 });
for (let t = TB.b - .4; t < LN(68).end; t += .3) ev(t, 'hammer');
for (const tt of T.bumps) ev(tt, 'bump'); ev(T.plate, 'wobble'); ev(T.echo + .6, 'tink');
ev(T.peaDrop, 'swish'); ev(T.plipR, 'plip'); ev(T.plipR - .3, 'musicdip', { d: 1.4 });
ev(T.stamp, 'stamp'); ev(T.stampBack, 'stamp', { echo: 1 }); ev(T.stamp - .3, 'musicdip', { d: LN(80).end - T.stamp + .6 });
ev(T.duckTap, 'woodtap'); ev(T.duckTap + .25, 'woodtap'); ev(T.knock, 'knock'); ev(T.underN, 'water', { d: 5 }); ev(T.underN + 1.2, 'rustle');
ev(T.tune0 - .3, 'musicdip', { d: 4.4 }); for (const [o, f, d] of TUNE) { ev(T.tune0 + o, 'note', { f, d }); ev(T.tune0 + o + ECHO_D, 'note', { f, d, echo: 1 }); }
ev(LN(86).end, 'sparkle', { d: 1.4 }); ev(T.moral, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(88, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
CONF.push([T.slice, .13, .03, .16], [T.moral, .05, .03, .19]);
// SHUT2's puff (book closing at the end) moved from the cover centre to its front edge, smaller: it covered the title (2026-11-23)
PUFFS.push([SHUT, 0, .03, .15, 2.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.sit + .35, -.04, .006, .175, .7], [T.tip, BX0 + PLW * 2.5, .006, BZ, .6], [T.umbUp, -.105, .01, .222, .8], [SHUT2, 0, .004, .29, 1.6], [T.stamp, .158, .0, .17, .5]);
SPARK.push([T.upNail + .4, .02, .03, .2, 1.2], [T.gap + .3, BX0 + PLW * 2.5, .0, BZ + .01, 1.4], [T.umbUp + .3, -.105, .01, .222, 1.4], [T.ribbon + .1, -.06, .01, .032, 1], [T.slice, .13, .03, .17, 1], [T.half + .4, .1, .006, .24, 1], [LN(86).end, .19, .03, .07, 1.4]);
SPLASH.push([T.plop, .035, .0, .245, 1], [T.plipR, .024, .0, .212, .7], [T.tip, BX0 + PLW * 2.5, .0, BZ + .02, .6]);
for (let t = T.row0 + .3; t < T.row1 - .2; t += 1.2) { const tt = t; SPLASH.push([t, () => boatX(tt) - .02, 0, .226, .7]); }

// ================= render =================
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const sp = spreadAt(t), tr = turningAt(t);
  book.groundMat.map = GROUND[sp]; book.backMat.map = tr ? SKY[tr.from] : SKY[sp]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (tr) { const lf = book.leafFront.material, lb = book.leafBack.material; lf.map = lf.emissiveMap = GROUND[tr.from]; lb.map = lb.emissiveMap = SKY[tr.to]; lf.needsUpdate = lb.needsUpdate = true; book.setLeaf(eio(seg(t, tr.a + .45, tr.b - .3))); }
  else book.setLeaf(0);
  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) { let k = popK(r, t); if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a) k = 0; /* hidden at the cut itself (2026-11-23; it used to shrink away visibly during the new shot's first 0.35 s) */ else if (b) k *= ss(seg(t, st0, st0 + .35)); } r.g.visible = k > .002; if (!r.g.visible) continue; r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k); if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k; }
  // the bridge and the bunting (spreads 1 and 3), the party bunting (spread 2)
  const kb = sp !== 2 ? S1(t, .17) : 0; bridge.visible = kb > .01; bridge.scale.set(1, Math.max(.01, kb), 1);
  const kbu = sp !== 2 ? S1(t, .06) : 0; bunting.visible = kbu > .01; bunting.scale.set(1, Math.max(.01, kbu), 1);
  const kb2 = sp === 2 ? S2(t, .07) : 0; bunting2.visible = kb2 > .01; bunting2.scale.set(1, Math.max(.01, kb2), 1);
  { const L = PLANKS[2]; let r = 0;
    if (sp === 1) { r -= .05 * pulse(t, T.creak - .1, T.creak + .4) + .06 * pulse(t, T.creak2 - .1, T.creak2 + .5) + .04 * Math.sin((t - T.wobbly) * 20) * Math.exp(-Math.max(0, t - T.wobbly) * 3) * (t > T.wobbly ? 1 : 0); r -= .07 * ss(seg(t, T.strawUp - .2, T.strawUp + .3)) * (1 - ss(seg(t, T.setDown, T.setDown + .4))); r -= .55 * back(seg(t, T.tip - .05, T.tip + .35), 2.2); }
    L.g.rotation.x = r; L.m.material = sp === 3 ? wmatNew : wmat; }
  // Nella
  const ns = nellaState(t); nella.root.visible = ns.k > .002;
  if (nella.root.visible) { nella.pose(ns.pose); nella.root.position.set(ns.x, ns.y, ns.z); nella.body.scale.x = ns.dir; nella.body.rotation.z = ns.rot; nella.root.rotation.x = -(Math.PI / 2) * (1 - ns.k); }
  shN.visible = nella.root.visible && !(ns.pose.wade > .3); shN.position.set(ns.x, ns.y + .0004, ns.z + .002); shN.scale.set(1.25 * ns.k, 1, .6);
  nella.root.updateMatrixWorld(true);
  const nTip = () => { const tp = A.nellaTip(ns.pose); return toStage(nella.at(tp[0], tp[1])); };
  // Goat, the girl, Duck
  const gs = goatState(t); goat.root.visible = gs.k > .002;
  if (goat.root.visible) { goat.pose(gs.pose); goat.root.position.set(gs.x, gs.y, gs.z); goat.body.scale.x = gs.dir; goat.body.rotation.z = gs.rot; goat.root.rotation.x = -(Math.PI / 2) * (1 - gs.k); }
  shG.visible = goat.root.visible && (gs.y === 0 || gs.y === DECK); shG.position.set(gs.x, gs.y + .0004, gs.z); shG.scale.setScalar(gs.k);
  const gi = girlState(t); girl.root.visible = !!gi && gi.k > .002;
  if (girl.root.visible) { girl.pose(gi.pose); girl.root.position.set(gi.x, gi.y, gi.z); girl.body.scale.x = gi.dir; girl.root.rotation.x = -(Math.PI / 2) * (1 - gi.k); }
  shGi.visible = girl.root.visible; if (gi) { shGi.position.set(gi.x, gi.y + .0004, gi.z); shGi.scale.setScalar(gi.k); }
  const ds = duckState(t); duck.root.visible = ds.k > .002;
  if (duck.root.visible) { duck.pose(ds.pose); duck.root.position.set(ds.x, ds.y, ds.z); duck.body.scale.x = ds.dir; duck.root.rotation.x = -(Math.PI / 2) * (1 - ds.k); }
  shD.visible = duck.root.visible && (ds.y === 0 || ds.y === DECK); shD.position.set(ds.x, ds.y + .0004, ds.z); shD.scale.setScalar(ds.k);
  // ants
  const as = antsState(t); ants.root.visible = as.k > .002;
  if (ants.root.visible) { ants.pose(as.pose); ants.root.position.set(as.x, as.y, as.z); ants.body.scale.x = as.dir; ants.root.rotation.x = -(Math.PI / 2) * (1 - as.k); }
  // the hooked umbrella (spread 1): Duck tosses it, Nella's trunk lowers it to the water and lifts the ant (and the nail) up
  umbHook.visible = sp === 1 && t > T.toss && t < T.umbBack + .5;
  UMB_TIP = null;
  if (umbHook.visible) {
    const tip = nTip(), fly = seg(t, T.toss, T.toss + .55), back2 = seg(t, T.umbBack, T.umbBack + .5);
    const from = new THREE.Vector3(-.165, .05, .21), to = new THREE.Vector3(tip.x, tip.y, BZ + BDp / 2 + .007), home = new THREE.Vector3(-.175, .03, .212);
    // 2026-11-23: the flights (Duck → trunk tip, trunk tip → Duck) went in FRONT of Nella and crossed her face; now the umbrella
    // steps back to z ≈ .155 (behind her card at NZ .175, in front of the bridge's back rail) for most of the flight and only comes
    // forward at the trunk tip and at Duck, so she hides it instead of it covering her eyes
    const behind = (u, a, b) => -.055 * Math.min(1, u / a) * Math.min(1, (1 - u) / b);
    const pnt = fly < 1 ? from.clone().lerp(to, eio(fly)).add(new THREE.Vector3(0, Math.sin(fly * Math.PI) * .03, behind(fly, .25, .12)))
      : back2 > 0 ? to.clone().lerp(home, eio(back2)).add(new THREE.Vector3(0, Math.sin(back2 * Math.PI) * .03, behind(back2, .12, .25))) : to;
    umbHook.position.copy(pnt); umbHook.rotation.set(0, 0, fly < 1 ? fly * TAU : back2 > 0 ? -back2 * TAU : 0);
    UMB_TIP = new THREE.Vector3(pnt.x + .0025, pnt.y - .022, pnt.z);
  }
  const an1 = antState(t, as); ant.root.visible = !!an1 && an1.vis && S1(t) > .5;
  if (ant.root.visible) { ant.pose(an1.pose); ant.root.position.set(an1.x, an1.y, an1.z); ant.body.scale.x = an1.dir; ant.root.rotation.x = 0; }
  const lk = lookState(t, as); look.root.visible = !!lk && S1(t) > .5 && lk.vis !== false;
  if (look.root.visible) { look.pose(lk.pose); look.root.position.set(lk.x, lk.y, lk.z); look.body.scale.x = lk.dir; look.root.rotation.x = 0; }
  // the strawberry hop from the cake to Duck's hat brim
  berry.visible = sp === 1 && t > T.strawFly && t < T.strawLand;
  if (berry.visible) { goat.root.updateMatrixWorld(true); duck.root.updateMatrixWorld(true); const a0 = toStage(goat.at(610 + 120 + 70, 650 - 30 - 150 + 140)), b0 = toStage(duck.at(600, 190 + 320)), k = eio(seg(t, T.strawFly, T.strawLand)); berry.position.copy(a0.lerp(b0, k)); berry.position.y += Math.sin(k * Math.PI) * .02; berry.rotation.z = k * 6; }
  // beaver + toolbox, Tortoise (party + sunset)
  const bs = beaverState(t); beaver.root.visible = !!bs && bs.k > .002;
  if (beaver.root.visible) { beaver.pose(bs.pose); beaver.root.position.set(bs.x, 0, bs.z); beaver.root.rotation.x = -(Math.PI / 2) * (1 - bs.k); }
  shB.visible = beaver.root.visible; if (bs) { shB.position.set(bs.x, .0004, bs.z); shB.scale.setScalar(bs.k); }
  toolbox.visible = beaver.root.visible; if (bs) { toolbox.position.set(bs.x + .02, 0, bs.z + .006); toolbox.scale.setScalar(Math.max(.01, bs.k)); }
  const kt = sp === 3 ? S1(t, .24) : 0; tort.root.visible = kt > .002;
  if (tort.root.visible) { tort.pose({ eyes: t > T.stamp - .2 && t < LN(78).end + .4 ? 'wide' : 'happy', mouth: 'grin', blink: blinkAt(t, 1.3), brow: 'none' }); tort.root.position.set(.2, 0, .228); tort.body.scale.x = -1; tort.root.rotation.x = -(Math.PI / 2) * (1 - kt); }
  shT.visible = tort.root.visible; shT.position.set(.2, .0004, .228); shT.scale.setScalar(kt);
  // the boat, the great green umbrella, the oars (spread 2)
  const k2 = sp === 2 ? S2(t, .22) : 0; boatG.visible = k2 > .01;
  const bx = boatX(t), bob = t > T.row0 ? Math.sin(t * 2.2) * .0007 : 0;
  if (boatG.visible) { boatG.position.set(bx, bob, .222); boatG.rotation.x = -(Math.PI / 2) * (1 - k2); }
  greenU.visible = k2 > .01; uPole.visible = greenU.visible && t > T.load + .6 && t < T.row1 + 1.1;
  if (greenU.visible) {
    const up = eio(seg(t, T.umbUp, T.umbUp + .8)), mount = eio(seg(t, T.load, T.load + 1.0));
    const cover0 = [-.105, .0, .2236], lifted = [-.08, .05, .218], ride = [bx - .006, .042 + bob, .218];
    const p0 = up < 1 ? cover0.map((v, i) => lerp(v, lifted[i], up)) : lifted.map((v, i) => lerp(v, ride[i], mount));
    greenU.position.set(...p0); greenU.rotation.set(up < 1 && t < T.umbUp ? -(Math.PI / 2) * (1 - k2) : 0, 0, up < 1 ? -up * .5 + Math.sin(up * Math.PI) * .3 : -.5 * (1 - mount));
    greenUm.scale.setScalar(Math.max(.01, (up < 1 ? 1 : lerp(1, .62, mount)) * (1 - ss(seg(t, T.row1 + .5, T.row1 + 1.1)))));
    uPole.position.set(p0[0], bob + .012, p0[2] - .001); uPole.scale.y = Math.max(.01, (p0[1] - .012) / .05);
  }
  oars.forEach((o, i) => { o.visible = sp === 2 && t > T.load + 1.6 && t < T.row1 + .5; if (!o.visible) return; const ph = (t - T.row0) * 7 + i * .2; o.position.set(bx - .022 + i * .004, .014 + bob, .2235 + i * .0006); o.rotation.set(0, 0, -1.9 + Math.sin(ph) * .5); });
  // ribbon across the far bridge's entrance, the cake on the party table, the slice, the pea
  ribbonM.visible = sp === 2 && t > T.ribbon && S2(t) > .5; if (ribbonM.visible) { ribbonM.position.set(-.06, .002, .031); ribbonM.scale.setScalar(Math.max(.01, back(seg(t, T.ribbon, T.ribbon + .4), 2))); }
  cakeM.visible = sp === 2 && t > T.slice - .9 && S2(t) > .5; cakeM.position.set(.162, .0215, .0858);
  sliceM.visible = sp === 2 && t > T.half && S2(t) > .5;
  if (sliceM.visible) { const tip = nTip(), k = eio(seg(t, T.half, T.half + .6)), dest = new THREE.Vector3(as.x + SLOT2 + .008, .002, as.z + .002); sliceM.position.copy(tip.clone().lerp(dest, k)); sliceM.position.y += Math.sin(k * Math.PI) * .012; }
  peaM.visible = sp === 3 && t > T.peaDrop && t < T.plipR + .1;
  if (peaM.visible) { const k = seg(t, T.peaDrop, T.plipR); peaM.position.set(.02 + k * .004, lerp(.009, 0, k * k), lerp(.19, .212, k)); peaM.rotation.z = k * 8; }
  ripple.visible = (t > T.plop && t < T.plop + 1.4 && sp === 1) || (t > T.plipR && t < T.plipR + 1.4 && sp === 3);
  if (ripple.visible) { const t0 = sp === 1 ? T.plop : T.plipR, k = seg(t, t0, t0 + 1.4); ripple.position.set(sp === 1 ? .035 : .024, .0006, sp === 1 ? .245 : .215); ripple.scale.setScalar(.3 + k * 1.4); }
  // music notes: the birthday tune from Nella's trunk, and the echo from the far bank
  notes.forEach((m, i) => {
    const echo = i >= 6, j = i % 6, t0 = T.tune0 + TUNE[j][0] + (echo ? ECHO_D : 0), k = seg(t, t0, t0 + 1.6);
    m.visible = sp === 3 && k > 0 && k < 1; if (!m.visible) return;
    const base = echo ? new THREE.Vector3(.2, .05, .07) : nTip(), sc = (echo ? .7 : 1) * Math.sin(Math.min(1, k * 3) * Math.PI / 2) * (1 - seg(k, .75, 1));
    m.position.set(base.x + (echo ? -1 : 1) * k * .03 + Math.sin(k * 7 + j) * .004, base.y + .006 + k * .03, base.z + .002); m.scale.setScalar(Math.max(.01, sc)); m.rotation.z = Math.sin(k * 9 + j) * .25;
  });
  // lights
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const lcol = { 1: '#fff3e0', 2: '#fff6e0', 3: '#ffc08a' }[sp];
  sun2.color.set(lcol); sun2.intensity = (2.6 - (sp === 3 ? .45 : 0)) * open + .25; sun2.position.set(sp === 3 ? -.5 : -.35, sp === 3 ? .35 : .55, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(sp === 3 ? '#ffd2b0' : '#cfe6ff'); hemi.intensity = .2 + .5 * open;
  scene.environmentIntensity = .42 * (1 - open) + .35 * open; scene.backgroundIntensity = .58;
  // camera
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;   // blur keeps the same size on screen when R3 < RQ
  post.vig.uniforms.warm.value = sp === 3 ? .18 : .1; post.vig.uniforms.amt.value = .3; post.bloom.strength = .1;
  for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); post.composer.render();
  // overlay anchors (screen space, 1920x1080)
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  cache.nail = null;
  if (nella.root.visible) an.NELLA = face(nella, A.nellaFace(ns.pose), 230);
  if (goat.root.visible) an.GOAT = face(goat, A.GOAT_PTS.face, A.GOAT_PTS.r);
  if (duck.root.visible) an.DUCK = face(duck, A.DUCK_PTS.face, A.DUCK_PTS.r);
  if (ant.root.visible) { an.ANT = face(ant, A.ANT_PTS.face, A.ANT_PTS.r); if (an1 && an1.pose.nail) cache.nail = toScreen(ant.at(300, 190)); }
  if (look.root.visible) an.LOOKOUT = face(look, A.ANT_PTS.face, A.ANT_PTS.r);
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  const echoAt = () => toScreen(S.localToWorld(new THREE.Vector3(.19, .03, .07)));
  HUD.draw(OX, t, { TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t, chars: charRects(),
    memory: [{ t0: SEC(2) + 2.95, t1: LN(12).end + .2, at: [an.NELLA ? clamp(an.NELLA.c[0] - 560, 420, 1500) : 600, 250], img: memBridge, puffs: [[300, 200, 16], [250, 150, 24]] },
      { t0: LN(60).start + .1, t1: LN(60).end + .05, at: [an.NELLA ? clamp(an.NELLA.c[0] + 560, 420, 1500) : 1300, 250], img: memBoat, puffs: [[-300, 200, 16], [-250, 150, 24]] }]   /* t1 = end + .05 (was + .3): its fade used to run 0.2 s into the next shot (2026-11-23) */,
    rings: t > T.stampBack - .1 && t < T.stampBack + 1.4 ? { t0: T.stampBack - .1, t1: T.stampBack + 1.4, at: echoAt } : t > T.knock && t < T.knock + 1.4 ? { t0: T.knock, t1: T.knock + 1.4, at: echoAt } : t > T.tune0 + ECHO_D && t < T.tune0 + 3.4 ? { t0: T.tune0 + ECHO_D, t1: T.tune0 + 3.4, at: echoAt } : null,
    sub: { t0: WD(88, 'subscribe') - .1, y: 870 } });
};
const PARTS = new Map([[nella, [[A.NELLA.PL + 10, 160 + A.NELLA.PT, A.NELLA.PL + 1190, 940 + A.NELLA.PT]]], [goat, [[200, 100, 880, 1200]]], [girl, [[200, 100, 880, 1200]]], [duck, [[80, 100, 720, 1255]]],
  [ants, [[20, 60, 1340, 570]]], [ant, [[20, 50, 340, 350]]], [look, [[20, 50, 340, 350]]], [beaver, [[170, 120, 1000, 1160]]], [tort, [[60, 200, 780, 525]]]]);
const NAMES = new Map([[nella, 'Nella'], [goat, 'Goat'], [girl, 'Birthday girl'], [duck, 'Duck'], [ants, 'Ants'], [ant, 'Smallest ant'], [look, 'Lookout'], [beaver, 'Carpenter'], [tort, 'Tortoise']]);
function charRects() {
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
      if (c.depth < 1.3 && !moving && vis > .3 && vis < .97) issues.push([+t.toFixed(2), `${c.who} cropped (${Math.round(vis * 100)}% in frame)`]);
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
window.DBG = { TEX, POPS, post, T, TURNS, SEG, DUR, chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })) };
// ================= auto-framing =================
// For every plain shot: project each character's drawing box into the frame at the start, middle and end of the shot.
// If anyone is part in / part out (the same test as window.QA), ease the camera out (or slightly in) until everyone is
// fully in or fully out. Runs once at load, so a new voiceover re-frames itself.
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const who = [[nella, nellaState], [goat, goatState], [girl, girlState], [duck, duckState], [ants, antsState], [beaver, beaverState],
    [tort, t => spreadAt(t) === 3 ? { k: S1(t, .24), x: .2, y: 0, z: .228, dir: -1 } : null]];
  const boxes = t => {
    const out = [];
    for (const [card, fn] of who) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0], sc = card.hm / card.ch, dir = st.dir ?? 1, pts = [];
      for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) pts.push(S.localToWorld(new THREE.Vector3(st.x + (px - card.ax * card.cw) * sc * dir, (st.y || 0) + (card.ay * card.ch - py) * sc, st.z)));
      out.push(pts);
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
    const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, ts = [sh.t + .12, (sh.t + t1) / 2, t1 - .12].filter(t => t > sh.t && spreadAt(t) === spreadAt(sh.t) && !turningAt(t));
    if (!ts.length) continue;
    const k0 = sh.keys[0][1], k1 = sh.keys[sh.keys.length - 1][1];
    if (!bad(k0, ts.slice(0, 2)) && !bad(k1, ts.slice(1))) continue;
    let best = null;
    for (const f of [1.06, 1.12, 1.2, 1.3, .94, 1.42, .88, 1.56, 1.72, 1.9]) { const a = scaleK(k0, f), b = scaleK(k1, f); if (!bad(a, ts.slice(0, 2)) && !bad(b, ts.slice(1))) { best = [a, b]; break; } }
    if (best) { sh.keys[0][1] = best[0]; sh.keys[sh.keys.length - 1][1] = best[1]; sh.f = track(sh.keys); fixed++; }
  }
  FGH.clear(); window.AUTOFIXED = fixed;
}
autoFrame();
window.render(0);
window.READY = true;
