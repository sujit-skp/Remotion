// Milo and the Beanstalk That Grew Through His Roof — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Same engine and grammar as Story 12 (popup/budge): every time comes from timeline.json (the voiceover moved to film time by
// engine/timeline.py), so a new voiceover re-syncs the picture. ?res=2 renders 3840x2160 (4K); default 1920x1080 for checks.
// One spread (the user's scene ref Scenes/01-Opening.png): Milo's stone cottage cut away like a doll's house, the beanstalk
// bursting up through it carrying the red roof, the washing line between two branches, meadow, river, hills, castle on the clouds.
// The change of place is played on the same set: day → rain cloud → the next morning.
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
const miloTalk = talkOf('MILO'), leoTalk = talkOf('LEO');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;

// book: cold open on the beanstalk → the book shuts on its cover → reopens; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const END0 = WD(78, 'if') + .2, SHUT2a = WD(78, 'ask'), SHUT2 = SHUT2a + 1.3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const TM = turn(LN(71).end + .3, 1, 2), TURNS = [TM];   /* the page turns into the next morning (holds.json gives line 72 room for it) */
const SEG = { 1: [[-100, CLOSE0], [RISE0, TM.a], [TM.b - .6, END0]] };
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[1]) { const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7), dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45)); k = Math.max(k, Math.min(up, dn)); }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z);
const MORNING = TM.a + .45;

// ================= the room (same desk as Stories 10-12) =================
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
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#8fd4ff'); g.addColorStop(.55, '#d9f4ff'); g.addColorStop(.56, '#9fdc6e'); g.addColorStop(1, '#7cc453');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#2f7a4a', gold: '#ffd84f', lines: [['Milo and', '120px "Lilita One"', .27], ['the Beanstalk', '128px "Lilita One"', .44], ['Through His Roof', '112px "Lilita One"', .6], ['a Cucu Adventures pop-up book', '600 52px Fredoka', .8]] });
const book = makeBook(cover, '#2f7a4a'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const dots = (x, seed, n, cols, z0 = 0, z1 = 1, x0 = 0, x1 = 1) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { x.beginPath(); x.arc(PW * (x0 + R() * (x1 - x0)), PH * (z0 + R() * (z1 - z0)), (5 + R() * 6) * RQ, 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); } };
const stripes = (x, n, a) => { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a / 2})`; x.fillRect(0, PH * i / n, PW, PH / n); } };
const mountains = (x, seed, col, base, amp, n = 5) => { const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4); x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base); } x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill(); };
function castleSky(x) {
  const cx = PW * .82, cy = PH * .2, s = RQ;
  x.fillStyle = 'rgba(255,250,255,.95)'; for (const [dx, dy, r] of [[-160, 40, 90], [-60, 10, 110], [60, 20, 100], [160, 50, 80], [0, 60, 120]]) { x.beginPath(); x.arc(cx + dx * s, cy + dy * s, r * s, 0, TAU); x.fill(); }
  for (const [dx, w, h] of [[-70, 40, 120], [0, 56, 170], [70, 40, 110]]) { x.fillStyle = '#f3e6ff'; x.fillRect(cx + (dx - w / 2) * s, cy - h * s + 10 * s, w * s, h * s); x.fillStyle = '#ffb52e'; x.beginPath(); x.moveTo(cx + (dx - w / 2 - 8) * s, cy - h * s + 10 * s); x.lineTo(cx + dx * s, cy - (h + 60) * s); x.lineTo(cx + (dx + w / 2 + 8) * s, cy - h * s + 10 * s); x.closePath(); x.fill(); }
  x.fillStyle = 'rgba(255,250,255,.95)'; for (const [dx, dy, r] of [[-120, 80, 70], [0, 90, 90], [120, 80, 70]]) { x.beginPath(); x.arc(cx + dx * s, cy + dy * s, r * s, 0, TAU); x.fill(); }
}
function river(x) {
  x.lineCap = 'round'; const path = () => { x.beginPath(); x.moveTo(gx(.12), gz(0)); x.bezierCurveTo(gx(.2), gz(.05), gx(.08), gz(.09), gx(.2), gz(.14)); x.bezierCurveTo(gx(.26), gz(.17), gx(.24), gz(.2), gx(.3), gz(.24)); };
  path(); x.lineWidth = mx(.05); x.strokeStyle = '#e8c88a'; x.stroke(); path(); x.lineWidth = mx(.04); x.strokeStyle = '#4fbde4'; x.stroke(); path(); x.lineWidth = mx(.012); x.strokeStyle = 'rgba(255,255,255,.55)'; x.stroke();
}
function meadow(x, morning) {
  grad(x, morning ? [[0, '#9fd86a'], [1, '#b2e27a']] : [[0, '#8fd06a'], [1, '#a6dc7a']]); stripes(x, 10, .05);
  dots(x, 5, 170, ['#ffffff', '#ffe066', '#ff9ec1', '#b58cff'], .45, 1);
  river(x);
  x.fillStyle = '#e6d2a8'; for (const [u, v, r] of [[-.02, .17, .016], [.0, .2, .015], [.02, .235, .016], [.035, .27, .015]]) { x.beginPath(); x.ellipse(gx(u), gz(v), mx(r), mz(r * .7), 0, 0, TAU); x.fill(); x.lineWidth = 3 * RQ; x.strokeStyle = '#b8955a'; x.stroke(); }
}
const TEX = {
  sky: page(x => { grad(x, [[0, '#3f9fe8'], [.6, '#9fd8f8'], [1, '#e6f8e6']]); clouds2d(x, 3, 'rgba(255,248,236,.95)', 5, .1, .4); castleSky(x); mountains(x, 4, '#8f9fe0', .8, .12, 5); mountains(x, 5, '#6fc08a', .9, .1, 7); mountains(x, 6, '#a6d86a', .96, .05, 5); }),
  morning: page(x => { grad(x, [[0, '#ffb3c8'], [.4, '#ffd59a'], [.8, '#fff1c4'], [1, '#f4f8d8']]); clouds2d(x, 8, 'rgba(255,236,240,.9)', 5, .1, .4); castleSky(x); mountains(x, 4, '#c8a8e0', .8, .12, 5); mountains(x, 5, '#8fc88a', .9, .1, 7); mountains(x, 6, '#b2de72', .96, .05, 5); }),
  ground: page(x => meadow(x, false)),
  ground2: page(x => meadow(x, true)),
};

// ================= pop-up pieces =================
const POPS = [];
function popper(item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp: 1, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? (z >= .155 && item.h < .045), box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] }; POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(1, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };
const SX = -.04, SZ = .1, CZ = .135, MZ = .142;
popper(P.hill(.27, .07, '#a6dc8a', '#86c56c', 11, { bumps: 3 }), -.11, 0, .012);
popper(P.hill(.27, .075, '#9ad680', '#7bbd62', 12, { bumps: 3 }), .11, 0, .0145);
popper(P.bush(.08, .035, '#5cae3e', '#4a9a32', 13), .16, 0, .03); popper(P.bush(.07, .03, '#6cbf48', '#4a9a32', 14), -.17, 0, .04);
const STALK = popper(A.beanstalk(), SX, 0, SZ, { sway: .0 });
const COT = popper(A.cottage(A.COTTAGE_W), SX, 0, CZ);
popper(A.bellflower(.05, 1), -.15, 0, .2, { sway: .02 }); popper(A.bellflower(.04, 2), -.185, 0, .235, { sway: .02 });
popper(A.daisy(.03, 3), .19, 0, .25, { sway: .04 }); popper(A.daisy(.026, 4), .165, 0, .265, { sway: .04 }); popper(A.daisy(.024, 5), -.12, 0, .27, { sway: .04 });
for (const [x, z, s] of [[-.15, .275, 1], [.16, .228, 2], [-.07, .29, 4], [.13, .262, 5], [-.2, .15, 6], [.2, .17, 7]]) popper(A.grassTuft(.012, s), x, 0, z, { sway: .05 });
{ const R0 = mulberry(90); for (const [x, z] of [[-.16, .25], [-.11, .277], [.15, .285], [.205, .2], [-.205, .203]]) popper(P.flower(.012 + R0() * .006, ['#ff7aa8', '#ffd23f', '#ffffff', '#ff5a5a'][(R0() * 4) | 0], (R0() * 9) | 0), x, 0, z, { sway: .08 }); }

// branch tips in stage coordinates
const BR = n => { const [dx, y] = A.branchPos(n); return [SX + dx, y]; };
const [CUPX, CUPY] = BR('cup'), [DOORX, DOORY] = BR('door'), [LLX, LLY] = BR('lineL'), [LRX, LRY] = BR('lineR');

// ================= moving props =================
const roofM = cutMesh(A.roof(.1)); S.add(roofM);
const toastM = cutMesh(A.toastProp(.016)); S.add(toastM);
const cupM = cutMesh(A.teacup(.026)); S.add(cupM);
const doorM = cutMesh(A.hangDoor(.024)); S.add(doorM);
const sheetM = cutMesh(A.sheet(.06)); S.add(sheetM);
const sockA = cutMesh(A.sock(.016, '#ff5a5a')), sockB = cutMesh(A.sock(.016, '#5aa8ff')); S.add(sockA, sockB);
const cradleM = cutMesh(A.cradle(.05)); S.add(cradleM);
const lineM = new THREE.Mesh(new THREE.CylinderGeometry(.0006, .0006, 1, 6), new THREE.MeshStandardMaterial({ color: '#e8c98e' })); lineM.rotation.z = Math.PI / 2; S.add(lineM);
const cloudM = cutMesh(A.rainCloud(.08)); S.add(cloudM);
const basketM = cutMesh(A.basket(.022)); S.add(basketM);
const ladderM = cutMesh(A.ropeLadder(.07)); S.add(ladderM);
const patchM = cutMesh(A.canvasPatch(.04)); S.add(patchM);
const bedM = cutMesh(A.bedFront(.05)); S.add(bedM);
const crumbM = cutMesh(P.cut(.003, .003, (x, w, h) => { x.beginPath(); x.arc(w / 2, h / 2, w / 2, 0, TAU); x.fillStyle = A.PAL.toast; x.fill(); x.lineWidth = 4; x.strokeStyle = '#3a2a24'; x.stroke(); }, { border: 4, pad: 8 })); S.add(crumbM);
const memTea = A.memoryTeacup(560, 400), memTree = A.memoryTree(560, 400), memCut = A.memoryCut(560, 400);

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
const MH = .046, LH = .095, BH = [.017, .015, .013];
const milo = dynCard(A.MILO.W, A.MILO.H, MH, .5, A.MILO.G / A.MILO.H, A.drawMilo);
const leo = dynCard(A.LEO.W, A.LEO.H, LH, .5, A.LEO.G / A.LEO.H, A.drawLeo);
const birds = BH.map(h => dynCard(A.BIRD.W, A.BIRD.H, h, .5, A.BIRD.G / A.BIRD.H, A.drawBird));
for (const c of [milo, leo, ...birds]) S.add(c.root);
const shM = blobShadow(.012, .36), shL = blobShadow(.03, .36); S.add(shM, shL);

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const dropTex = spriteTex((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(230,250,255,1)'); g.addColorStop(.6, 'rgba(140,220,245,.9)'); g.addColorStop(1, 'rgba(140,220,245,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); }, 64);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [];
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
// the sneeze: a cloud of yellow pollen blowing sideways from Leo's nose
const pollen = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#ffe14a' }), 70, billboard((i, t) => {
  const R = mulberry(i * 5 + 3), t0 = T.achoo + R() * .3, life = 1.6 + R() * .8, k = (t - t0) / life; if (k < 0 || k > 1) return null;
  return { x: POLLEN0[0] - eo(k) * (.06 + R() * .08), y: POLLEN0[1] + (R() - .3) * .05 * eo(k) + k * .02, z: POLLEN0[2] + (R() - .5) * .03, s: .006 + .012 * eo(k) * (1 - k) };
})); S.add(pollen); PS.push(pollen);
const rain = particles(quad, new THREE.MeshBasicMaterial({ map: dropTex, transparent: true, depthWrite: false }), 40, billboard((i, t) => {
  const c = cloudPos(t); if (!c) return null; const R = mulberry(i * 7 + 1), k = ((t * .9 + R()) % 1); return { x: c[0] - .03 + R() * .06, y: c[1] - k * .05, z: c[2] + .002, s: .0018 };
})); S.add(rain); PS.push(rain);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .62;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .35, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .08, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  wake: LN(1).start, leafSeen: LN(2).start, eye2: LN(3).start, stemUp: LN(4).start, breakfast: LN(5).start, crumbFall: LN(7).start - .2, crumbNose: WD(7, 'nose'),
  climb0: LN(13).start, climb1: LN(17).end + .3, scrape: WD(15, 'scrape'), scrape2: WD(15, 'scrape', 1), peep: WD(15, 'peep'), pocket: WD(17, 'pocket'),
  ringOff: LN(25).start + .4, patch: LN(26).start, middleFly: LN(28).start + .2, oldFly: LN(29).start + .2, cupSwing: WD(29, 'swing'), tiptoe: LN(30).start + .4, sitDown: WD(30, 'sat'),
  back: LN(31).start, lookDown: LN(32).start, cloud0: LN(23).start, rock: LN(24).start,
  washing: LN(40).start, tie: LN(43).start + .3, tied: LN(43).end, peck: LN(44).start,
  sitIn: LN(45).start + .3, slip: WD(47, 'slipped'), slid: WD(47, 'slid'), wind: LN(48).start, held: LN(49).start, socks1: LN(50).start + .3, socks2: LN(51).start + .3, settle: LN(52).start, face: WD(52, 'golden') - .6,
  lower0: LN(56).start, lower1: LN(56).end + .5, slide0: WD(57, 'slid'), slide1: LN(57).end + .2, chair: LN(58).start, roofDown0: LN(59).start, roofDown1: LN(59).end,
  walkOut: LN(60).start, nose: LN(61).start + .4, wince: LN(62).start, ah: LN(64).start, hopOff: LN(65).start + .3, turn: LN(66).start, achoo: LN(67).start, crumbs: LN(68).start + 1.2, feed: LN(69).start,
  stitch: LN(70).start, ladder: LN(71).start, knock: [0, 1, 2].map(k => LN(72).start + 1.3 + k * .4), basket0: LN(73).start, basket1: LN(73).end + .3, butter: LN(75).start, moral: LN(77).start, night: LN(78).start,
};

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
function along(t, keys) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], moving: false, k: 0 };
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ax, ay] = keys[i], [t1, bx, by] = keys[i + 1];
    if (t < t1) { const k = eio(seg(t, t0, t1)); return { x: lerp(ax, bx, k), y: lerp(ay, by, k), moving: Math.hypot(bx - ax, by - ay) > 1e-4 && k > 0 && k < 1, k, dy: by - ay }; }
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], moving: false, k: 1 };
}
const pulse = (t, a, b) => Math.sin(clamp(seg(t, a, b)) * Math.PI);

// --- the roof: up at the top of the stalk (toast on it), rocking in the wind; settles into the branches as the upstairs room
const ROOF_TOP = [SX, .222], ROOF_ROOM = [SX, .103], RZ = .107;
function roofPos(t) {
  const k = eio(seg(t, T.roofDown0, T.roofDown1)); const x = lerp(ROOF_TOP[0], ROOF_ROOM[0], k), y = lerp(ROOF_TOP[1], ROOF_ROOM[1], k);
  const rock = t > T.rock - .3 && t < T.roofDown0 ? Math.sin((t - T.rock) * 2.6) * .07 * ss(seg(t, T.rock - .3, T.rock + .5)) : 0;
  return { x, y, rot: rock };
}
const GUTTER_DY = .0075;
const gutterAt = (t, dx) => { const r = roofPos(t); return [r.x + dx * Math.cos(r.rot), r.y + GUTTER_DY + dx * Math.sin(r.rot)]; };
/* the rain cloud drifts in while the gutter rocks, and drifts away off the page once everyone is safely down (it used to hang there until the morning page turn) */
const cloudPos = t => { if (t < T.cloud0 - .5 || t > T.roofDown1 + 2.6) return null; const k = eio(seg(t, T.cloud0, T.cloud0 + 2.5)), out = eio(seg(t, T.roofDown1, T.roofDown1 + 2.5)); return [lerp(.2, .1, k) + out * .16, .245, .06]; };

// --- Milo
const BED = [SX - .03, .012], CHAIR = [SX + .045, .012], TOP = [LRX + .006, LRY + .001], CRADLE_HANG = [LRX - .035, LRY];
const MILO_KEYS = [
  [0, ...BED], [T.climb0, ...BED], [T.climb0 + 1.2, SX + .02, .07], [T.climb0 + 3.4, SX + .03, .13], [T.climb1, ...TOP],
  [T.sitIn - .2, ...TOP], [T.sitIn + .8, CRADLE_HANG[0], CRADLE_HANG[1] - .042], [T.slip, CRADLE_HANG[0], CRADLE_HANG[1] - .042], [T.slip + .6, CRADLE_HANG[0] + .04, CRADLE_HANG[1] - .035],
  [T.wind, CRADLE_HANG[0] + .04, CRADLE_HANG[1] - .035], [T.wind + .8, ...TOP], [T.slide0, ...TOP], [T.slide1, CHAIR[0], CHAIR[1] + .03], [T.slide1 + .35, ...CHAIR],
  [T.walkOut + .3, ...CHAIR], [T.walkOut + 2.2, .03, 0], [T.stitch - .2, .03, 0], [T.stitch + 1.6, SX + .02, .0], [T.night + 3, SX + .02, .0],
];
const MILO_Z = t => (t > T.walkOut + 1 && t < T.stitch + .8) ? .194 : MZ;   /* .194: in front of Leo (.185); the same depth z-fought where their cards overlap */
function miloState(t) {
  const k = S1(t, .2), a = along(t, MILO_KEYS), z = MILO_Z(t);
  const p = { eyes: 'open', blink: blinkAt(t), mouth: 'smile', talk: miloTalk(t), brow: 'none', look: [0, 0], armL: [.25, .2], armR: [.25, .2], legL: 0, legR: 0, kneeL: 0, kneeR: 0, head: 0, earL: 0, earR: 0, tailT: t * 2, sit: 0, lean: 0, cord: t < T.tied };
  let dir = 1, y = a.y;
  const climbing = (t > T.climb0 && t < T.climb1) || (t > T.wind && t < T.wind + .8);
  if (t < T.climb0) { p.sit = 1; if (t < T.wake) p.eyes = 'closed'; else if (t < T.eye2) p.eyes = 'squeeze'; }
  if (inLine(2, t)) { p.look = [-.6, -.2]; p.brow = 'up'; }
  if (t > T.stemUp && t < LN(5).end + .3) { p.look = [0, -1]; p.eyes = 'wide'; p.mouth = 'o'; p.head = -.05; }
  if (inLine(6, t, .1, .2)) { p.armR = [2.5, .4]; p.brow = 'up'; p.look = [.2, -1]; }
  if (t > T.crumbNose && t < T.climb0) { p.crumbNose = t < LN(8).end; p.eyes = t < T.crumbNose + .5 ? 'squeeze' : 'wide'; p.look = [0, -1]; p.mouth = 'o'; }
  if (climbing) { const ph = (t - T.climb0) * 5; p.armL = [2.3 + Math.sin(ph) * .4, .4]; p.armR = [2.3 - Math.sin(ph) * .4, .4]; p.legL = .2 + Math.max(0, Math.sin(ph)) * .3; p.legR = .2 + Math.max(0, -Math.sin(ph)) * .3; p.kneeL = Math.max(0, Math.sin(ph)) * .6; p.kneeR = Math.max(0, -Math.sin(ph)) * .6; p.look = [0, -1]; }
  if (inLine(14, t) || inLine(15, t, 0, .3)) { p.earL = .3; p.earR = -.3; p.eyes = 'wide'; }
  if (t > T.pocket - .3 && t < T.pocket + .8) { p.armR = [.2, 1.4]; p.hold = 'crumb'; }
  if (t > T.climb1 && t < T.sitIn) { p.look = [-1, -.3]; }
  if (inLine(20, t, .1, .3)) { p.armR = [1.2, .6]; p.eyes = t < WD(20, 'terrible') ? 'happy' : 'open'; p.mouth = 'grin'; }
  if (inLine(21, t) || inLine(22, t)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (inLine(23, t) || inLine(24, t)) { p.look = [1, -.6]; p.brow = 'worried'; p.mouth = 'o'; p.armL = [.8, 1.2]; }
  if (inLine(26, t)) { p.brow = 'sad'; p.mouth = 'worried'; }
  if (inLine(27, t, .1, .3)) { p.brow = 'up'; p.armL = [1.0, .7]; }
  if (t > T.middleFly && t < LN(29).end) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (inLine(30, t) || inLine(31, t)) { p.brow = 'worried'; p.mouth = 'worried'; p.look = [-1, 0]; }
  if (t > T.lookDown && t < LN(34).end + .3) { p.look = [0, 1]; p.head = .08; p.brow = 'worried'; p.mouth = 'flat'; }
  if (inLine(35, t) || inLine(36, t)) { p.brow = 'worried'; p.mouth = 'worried'; }
  if (inLine(37, t) || inLine(38, t)) { p.brow = 'up'; p.armR = [1.0, 1.6]; }
  if (inLine(39, t) || inLine(40, t)) { p.look = [-.8, .9]; p.head = .06; }
  if (inLine(41, t) || inLine(42, t)) { p.eyes = 'happy'; p.mouth = 'grin'; p.armR = [2.3, .3]; }
  if (t > T.tie && t < T.tied + .2) { const ph = t * 9; p.armL = [1.2 + Math.sin(ph) * .3, 1.4]; p.armR = [1.2 - Math.sin(ph) * .3, 1.4]; p.look = [-.6, .5]; p.mouth = 'flat'; }
  if (t > T.sitIn + .8 && t < T.slip) { p.sit = 1; p.eyes = 'happy'; p.armL = [.9, .9]; p.armR = [.9, .9]; }
  if (t > T.slip && t < T.wind) { p.eyes = 'wide'; p.mouth = 'o'; p.armL = [2.2, .3]; p.armR = [2.2, .3]; p.lean = 0; }
  if (t > T.wind && t < T.held + .5) { p.mouth = 'flat'; p.look = [-1, 0]; }
  if (inLine(49, t, 0, .4)) { p.eyes = 'happy'; p.mouth = 'grin'; p.armR = [2.4, .3]; }
  if (inLine(51, t)) { p.eyes = 'happy'; p.mouth = 'smile'; }
  if (inLine(52, t, 0, .3) && t > T.face) { p.look = [.6, 1]; p.eyes = 'wide'; p.brow = 'up'; }
  if (inLine(55, t, .1, .3)) { p.armR = [1.4, .4]; p.look = [.6, 1]; }
  if (t > T.slide0 && t < T.slide1) { p.armL = [2.6, .2]; p.armR = [2.6, .2]; p.eyes = 'happy'; p.mouth = 'grin'; p.sit = 1; }
  if (t > T.slide1 && t < T.walkOut + .3) { p.sit = 1; p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.wince - .1 && t < T.achoo + 1.2) { p.eyes = 'squeeze'; p.mouth = 'worried'; p.brow = 'worried'; p.earL = .3; p.earR = -.3; }
  if (t > T.achoo + 1.2 && t < T.stitch) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.stitch && t < LN(70).end) { const ph = t * 8; p.armR = [2.4 + Math.sin(ph) * .3, .6]; p.look = [0, -1]; }
  if (t > T.knock[0] - .2 && t < LN(72).end + .4) { p.look = [0, -1]; p.eyes = 'wide'; p.brow = 'up'; p.earL = .25; p.earR = -.25; }
  if (t > T.basket1 && t < T.butter) { p.armR = [1.5, .4]; p.eyes = 'happy'; }
  if (t > T.butter) { p.armR = [1.0, 1.6]; p.hold = 'toast'; p.eyes = 'happy'; p.mouth = 'smile'; }
  if (t > T.night) { p.eyes = 'happy'; p.mouth = 'smile'; }
  if (a.moving && !climbing && p.sit < .5 && a.dy !== undefined && Math.abs(a.dy) < .01) { const ph = t * 9; p.legL = Math.max(0, Math.sin(ph)) * .3; p.legR = Math.max(0, -Math.sin(ph)) * .3; }
  if (p.sit > .5 && t < T.climb0) y = BED[1];
  return { k, x: a.x, y, z, dir, pose: p };
}

// --- the sparrows: 0 oldest, 1 middle, 2 littlest. Gutter spots at the start; cradle seats; Leo's nose; the ground
const SEAT = [-.016, .0, .016];
const CR0 = [CRADLE_HANG[0], CRADLE_HANG[1]];
function cradlePos(t) {
  if (t < T.tied) return null;
  const sl = t > T.slip - .1 && t < T.wind + .6 ? Math.sin(clamp(seg(t, T.slip - .1, T.slip + .3)) * Math.PI / 2) * (1 - ss(seg(t, T.wind + .2, T.wind + .6))) * .3 : 0;
  if (t > T.stitch) return null;
  const lw = eio(seg(t, T.lower0, T.lower1)), dest = LEO_HOLD_POS(), dn = eio(seg(t, T.wince, T.wince + .8));
  const x = lerp(lerp(CR0[0], dest[0], lw), LEOX + .04, dn), y = lerp(lerp(CR0[1], dest[1], lw), .044, dn);
  return { x, y, rot: -sl, z: lw > .5 ? .192 : .118 };
}
let LEO_HOLD_CACHE = null;
function LEO_HOLD_POS() { if (!LEO_HOLD_CACHE) { const s = LH / A.LEO.H; LEO_HOLD_CACHE = [LEOX + (A.LEO_HOLD[0] - .5 * A.LEO.W) * s, (A.LEO.G - A.LEO_HOLD[1]) * s + .028]; } return LEO_HOLD_CACHE; }
function birdState(i, t) {
  const k = S1(t, .2), p = { kind: i, wing: 0, beak: 'shut', eyes: 'open', blink: blinkAt(t, i * .9 + .3), tail: Math.sin(t * 3 + i) * .3, ring: i === 2 && t < T.ringOff + .4, patch: i === 2 && t > T.ringOff + .2, tiptoe: 0, head: 0, look: [0, 0] };
  const visible = t > LN(15).start - .5 || t < CLOSE0;
  let x, y, z = .113, dir = i === 2 ? -1 : 1;
  const g = gutterAt(t, [-.022, -.006, .012][i]);
  x = g[0]; y = g[1];
  if (t < T.roofDown0) { if (t > T.rock && t < T.roofDown0) p.wing = Math.max(0, Math.sin(t * 6 + i)) * .3; }
  if (i === 1 && t > T.middleFly && t < T.back + .6) { const k1 = eio(seg(t, T.middleFly, T.middleFly + .9)), kb = eio(seg(t, T.back, T.back + .6)), sh = [TOP[0] + .014, TOP[1] + .027]; x = lerp(lerp(g[0], sh[0], k1), g[0], kb); y = lerp(lerp(g[1], sh[1], k1), g[1], kb) + Math.sin(k1 * Math.PI) * .01; p.wing = (k1 > 0 && k1 < 1) || (kb > 0 && kb < 1) ? .5 + .5 * Math.sin(t * 40) : 0; z = .15; }
  if (i === 0 && t > T.oldFly && t < T.back) { const k1 = eio(seg(t, T.oldFly, T.oldFly + 1.2)), kb = eio(seg(t, T.back - 1.0, T.back - .1)), cp = cupTop(t); x = lerp(lerp(g[0], cp[0], k1), g[0], kb); y = lerp(lerp(g[1], cp[1], k1), g[1], kb) + Math.sin(k1 * Math.PI) * .012; p.wing = (k1 > 0 && k1 < 1) || (kb > 0 && kb < 1) ? .5 + .5 * Math.sin(t * 40) : 0; }
  if (i === 2 && t > T.tiptoe && t < T.sitDown + .3) { p.tiptoe = ss(seg(t, T.tiptoe, T.tiptoe + .4)); p.wing = .6 + .4 * Math.sin(t * 22); }
  if (i === 2 && t > T.patch && t < LN(26).end) p.wing = .5;
  /* the knot test: each sparrow flutters down to the cradle, pecks, and flutters back up to the gutter (they used to jump there and back) */
  if (t > T.peck - .6 && t < LN(44).end + .9) { const c = cradlePos(t); if (c) {
    const kin = eio(seg(t, T.peck - .6 + i * .1, T.peck + .2 + i * .1)), kout = eio(seg(t, LN(44).end - .1 + i * .1, LN(44).end + .6 + i * .1)), kk = kin * (1 - kout);
    x = lerp(x, c.x + SEAT[i] * 1.2, kk); y = lerp(y, c.y - .004, kk) + Math.sin(kk * Math.PI) * .008; z = lerp(z, .121, kk); dir = 1;
    if ((kin > 0 && kin < 1) || (kout > 0 && kout < 1)) p.wing = .5 + .5 * Math.sin(t * 40); else if (kk > .99) p.head = .4 + .3 * Math.sin(t * 14 + i);
  } }
  if (t > T.settle - .6) {
    const c = cradlePos(t); if (c) { const k2 = eio(seg(t, T.settle - .6, T.settle + .6 + i * .3)); x = lerp(x, c.x + SEAT[i], k2); y = lerp(y, c.y - .036, k2); z = lerp(z, c.z + .003, k2); p.wing = k2 > 0 && k2 < 1 ? .5 + .5 * Math.sin(t * 40) : 0; dir = 1; }
  }
  if (t > LN(61).start - .2 && i < 2) {
    const ground = [[LEOX - .06, 0], [LEOX - .036, 0], [LEOX - .084, 0]][i];
    const kg = eio(seg(t, LN(61).start - .2 + i * .4, LN(61).start + .6 + i * .4)); x = lerp(x, ground[0], kg); y = lerp(y, ground[1], kg); z = lerp(z, .205, kg); dir = 1;
  }
  if (i === 2) {
    const nz = LEO_NOSE(), sh = [.03 + .006, .036];   /* Milo's shoulder (he stands at z .194) */
    if (t > T.nose - .5) { const kn = eio(seg(t, T.nose - .5, T.nose + .4)), ko = eio(seg(t, T.hopOff, T.hopOff + .6)); x = lerp(lerp(x, nz[0], kn), sh[0], ko); y = lerp(lerp(y, nz[1], kn), sh[1], ko) + (Math.sin(kn * Math.PI) + Math.sin(ko * Math.PI)) * .008; z = lerp(.21, .199, ko); dir = ko > .5 ? 1 : -1; }
    if (t > T.feed + .5) { const kf = eio(seg(t, T.feed + .5, T.feed + 1.3)); x = lerp(x, LEOX - .07, kf); y = lerp(y, 0, kf); z = lerp(z, .205, kf); }
  }
  if (t > T.feed && i === 0) { p.head = .5 * pulse(t, T.feed + .4, T.feed + 1.4) + .5 * pulse(t, T.feed + 2.2, T.feed + 3); dir = 1; }
  if (t > T.stitch + 2) {
    const room = [[ROOF_ROOM[0] - .02, ROOF_ROOM[1] + GUTTER_DY], [ROOF_ROOM[0] + .0, ROOF_ROOM[1] + GUTTER_DY], [ROOF_ROOM[0] + .02, ROOF_ROOM[1] + GUTTER_DY]][i];
    const kr = eio(seg(t, T.stitch + 2 + i * .3, T.stitch + 3.2 + i * .3)); x = lerp(x, room[0], kr); y = lerp(y, room[1], Math.min(1, kr * 1.6)); z = kr < .75 ? lerp(z, .15, kr / .75) : lerp(.15, .113, (kr - .75) / .25); p.wing = kr > 0 && kr < 1 ? .5 + .5 * Math.sin(t * 40) : p.wing;
    if (t > T.knock[0] - .2 && t < T.basket1) p.head = .3 * pulse(t, T.knock[0] - .1, T.knock[2] + .3);
  }
  if (inLine(15, t, 0, .2) && t > T.peep - .1 && t < T.peep + .5 && i === 2) p.beak = 'open';
  if (inLine(19, t)) { if (i === 2) { p.eyes = 'happy'; } }
  if (inLine(20, t, 0, .3)) p.look = [.6, 0];
  if (inLine(31, t)) p.eyes = 'happy';
  if (t > T.ah && t < T.achoo && i === 2) p.eyes = 'happy';
  if (t > T.moral) { p.eyes = 'happy'; }
  /* each sparrow on its own depth layer: at one shared z the tail of one and the beak of the next z-fought (flickering streaks) */
  return { k, x, y, z: z + i * .0025, dir, vis: visible, pose: p };
}

// --- Leo: sits on the meadow right of the cottage; pops up when his golden face appears between the lowest leaves
/* the ground group sits .02 left of and .02 further back than at first, so full-page frames (no desk/room) can hold Leo and the cradle */
const LEOX = .08, LEOZ = .185;
const LEO_IN = t => ss(seg(t, T.face, T.face + .6));
/* where the littlest sparrow stands: on the tip of Leo's nose, a little to one side, low enough that his eyes stay clear (it sat on his forehead before) */
function LEO_NOSE() { const s = LH / A.LEO.H; return [LEOX - .001, (A.LEO.G - 470 - 50) * s - .006]; }
function leoState(t) {
  const k = Math.min(S1(t, .24), LEO_IN(t));
  const p = { eyes: 'open', blink: blinkAt(t, 1.7), mouth: 'smile', talk: leoTalk(t), brow: 'none', look: [0, 0], pawL: [0, 0], pawR: [0, 0], head: 0, turn: 0, sneeze: 0, tailT: t * 1.6 };
  if (t > T.face && t < LN(54).end + .3) { p.look = [-.6, -.8]; p.brow = 'up'; }
  if (inLine(54, t, .1, .3)) p.mouth = 'grin';
  const hold = t > T.lower0 - .4 && t < T.lower1 + .6 ? ss(seg(t, T.lower0 - .4, T.lower0 + .2)) * (1 - ss(seg(t, T.lower1 + .2, T.lower1 + .6))) : 0;
  const hold2 = t > T.lower1 && t < T.wince + .4 ? 1 - ss(seg(t, T.wince, T.wince + .4)) : 0;
  const h = Math.max(hold, hold2); p.pawL = [1.6 * h, -.4 * h]; p.pawR = [1.6 * h, -.4 * h];
  if (t > T.nose && t < T.achoo) { p.look = [0, -.4]; p.eyes = 'wide'; p.mouth = 'o'; }
  if (t > T.ah - .2 && t < T.achoo) p.sneeze = .6 * ss(seg(t, T.ah - .2, T.ah + .5));
  if (t > T.turn && t < T.achoo + 1.4) p.turn = -ss(seg(t, T.turn, T.turn + .5)) * (1 - ss(seg(t, T.achoo + .8, T.achoo + 1.4)));
  if (t > T.achoo - .05 && t < T.achoo + .9) p.sneeze = 1;
  if (t > T.achoo + .9 && t < T.stitch) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.stitch) { p.eyes = 'happy'; }
  return { k, x: LEOX, y: 0, z: LEOZ, dir: 1, pose: p };
}
let POLLEN0 = [LEOX - .02, .06, LEOZ + .004];

// --- teacup and door swing on their branches; the sheet + socks on the line until Milo unpegs them
const cupSwing = t => Math.sin(t * 1.4) * .05 + (t > T.oldFly + 1.1 ? Math.sin((t - T.oldFly - 1.1) * 6) * .22 * Math.exp(-Math.max(0, t - T.oldFly - 1.1) * 1.2) : 0) + (t > T.rock ? Math.sin(t * 2.6) * .05 : 0);
function cupTop(t) { const a = cupSwing(t), L = .026 * .9; return [CUPX + Math.sin(a) * L, CUPY - Math.cos(a) * L + .002]; }

// ================= camera =================
function fit(x, yb, yt, z, o = {}) { const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .13, ty = yb - .2 * h + h / 2 + PG; return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3]; }
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = .95, glide = 0) => SHOTS.push({ t, glide, plain: !glide, src: k, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys, book: true });   /* book opening / closing moves: the desk may show */
/* a deliberate camera move up or down the stalk (the whole stalk can't be shown on the page at once); keys [[t, key], …], null = shot end */
const shotM = (t, keys) => SHOTS.push({ t, glide: 0, keys, move: true });
const PREV = ['prev'];   /* in a shotM key: hold the framing the previous shot ended on */
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];
const WIDE = fit(-.01, -.005, .3, .14, { aper: 2.0 });
const BEDSH = fit(BED[0] + .01, -.002, .075, MZ, { aper: 2.4 });
const COTSH = fit(SX, -.014, .1, .15, { aper: 2.2 });
const MIDSH = fit(SX - .012, .08, .18, .12, { aper: 2.2 });
const TOPSH = fit(SX + .01, .148, .293, .12, { aper: 2.2 });
const MILO_TOP = fit(TOP[0] - .022, .165, .262, .13, { aper: 2.3 });
const LINESH = fit(SX + .0, .118, .252, .13, { aper: 2.2 });
const LEOSH = fit(LEOX - .01, -.004, .128, LEOZ, { aper: 2.3 });
const GROUNDSH = fit(.042, -.004, .105, .19, { aper: 2.2 });
const ROOMSH = fit(SX + .005, -.004, .16, .14, { aper: 2.1 });
/* the stalk is taller than a full-screen frame on the page (user, 2026-11-24: no desk or room in any held shot), so the old WIDE
   became two halves joined by a move up or down the stem */
const STALK_LO = fit(SX + .02, -.008, .16, .14, { aper: 2.1 });
const LEO_LO = fit(.01, -.006, .15, .155, { aper: 2.1 });
// 1 — the cold open: the cottage, then up the stem to the roof as the narrator says it ("lifted your roof into the sky")
shotM(0, [[0, STALK_LO], [WD(0, 'lifted') - .3, STALK_LO], [WD(0, 'could') - .15, TOPSH], [null, TOPSH]]);
shot(WD(0, 'could') - .1, TOPSH, .96);
shotK(CLOSE0 - .2, [[CLOSE0 - .2, fit(-.01, -.02, .3, .16, { aper: 2.1 })], [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]], [OPEN1 + .2, OVER]], .1);
shot(OPEN1 + .2, STALK_LO, .97, 1.4);
shot(LN(1).start - .05, BEDSH, .96);
/* "A green stem went up through the ceiling, carrying his roof like a hat": the camera traces the stem up */
shotM(LN(4).start - .05, [[LN(4).start - .05, STALK_LO], [WD(4, 'went') - .1, STALK_LO], [WD(4, 'hat'), TOPSH], [null, TOPSH]]);
shot(LN(5).start - .05, TOPSH, .97);
shot(LN(6).start - .05, BEDSH, .96);
shot(LN(7).start - .05, BEDSH, .97);
shot(LN(8).start - .05, TOPSH, .97);
// 2 — the teacup and the climb
shot(LN(9).start - .05, COTSH, .97);
shot(LN(12).start - .05, MIDSH, .97);
shot(LN(13).start - .05, fit(SX, -.012, .17, .14, { aper: 2.2 }), .98);
shot(LN(14).start - .05, fit(SX + .01, .045, .165, .125, { aper: 2.2 }), .97);
shot(LN(16).start - .05, LINESH, .97);
// 3 — three sparrows in the gutter
shot(LN(18).start - .05, TOPSH, .97);
shot(LN(20).start - .05, MILO_TOP, .96);
shot(LN(21).start - .05, TOPSH, .97);
shot(LN(23).start - .05, fit(SX + .06, .16, .29, .1, { aper: 2.2 }), .97);
shot(LN(24).start - .05, TOPSH, .97);
// 4 — can you fly?
shot(LN(25).start - .05, fit(SX - .004, .2, .255, .115, { e: .2, aper: 2.6 }), .96);
shot(LN(27).start - .05, MILO_TOP, .96);
shot(LN(28).start - .05, TOPSH, .98);
/* "The oldest landed in the teacup and made it swing": the camera follows her down from the gutter to the cup */
shotM(LN(29).start - .05, [[LN(29).start - .05, fit(SX - .015, .15, .252, .12, { aper: 2.1 })], [T.oldFly + .1, fit(SX - .015, .15, .252, .12, { aper: 2.1 })], [T.oldFly + 1.3, fit(CUPX + .025, .07, .175, .115, { aper: 2.1 })], [null, fit(CUPX + .025, .07, .175, .115, { aper: 2.1 })]]);
shot(LN(30).start - .05, fit(SX + .01, .2, .255, .115, { e: .2, aper: 2.6 }), .96);
shot(LN(31).start - .05, TOPSH, .97);
/* "Milo looked down at the ground. Going down alone would be easy.": the camera follows his look down the stalk */
shotM(LN(32).start - .05, [[LN(32).start - .05, TOPSH], [WD(32, 'looked') + .1, TOPSH], [LN(33).start + .3, STALK_LO], [null, STALK_LO]]);
shot(LN(34).start - .05, MILO_TOP, .96);
// 5 — a sheet makes a cradle
shot(LN(35).start - .05, TOPSH, .97);
shot(LN(37).start - .05, MILO_TOP, .96);
shot(LN(39).start - .05, LINESH, .97);
shot(LN(43).start - .05, LINESH, .98);
// 6 — test it with your own bottom
shot(LN(45).start - .05, LINESH, .97);
shot(LN(47).start - .05, LINESH, .98);
shot(LN(49).start - .05, LINESH, .97);
/* the passengers settle in the cradle, then down to the lowest leaves as the golden face appears */
shotM(LN(52).start - .05, [[LN(52).start - .05, LINESH], [T.face - .8, LINESH], [T.face + .7, LEO_LO], [null, LEO_LO]]);
// 7 — rain with feathers
shot(LN(53).start - .05, fit(LEOX - .012, -.004, .112, LEOZ, { aper: 2.3 }), .96);   /* Leo alone: the cradle above him is too high to share a full-page frame */
shot(LN(55).start - .05, LINESH, .97);
/* "Slowly, they lowered the birds": the camera goes down with the cradle to Leo's paws; then up to Milo, who slides down the stalk to his chair */
shotM(LN(56).start - .05, [[LN(56).start - .05, fit(.03, .07, .238, .15, { aper: 2.1 })], [T.lower0 - .25, fit(.03, .07, .238, .15, { aper: 2.1 })], [T.lower1 - .25, fit(.05, -.006, .125, .17, { aper: 2.1 })], [null, fit(.05, -.006, .125, .17, { aper: 2.1 })]]);
shotM(LN(57).start - .05, [[LN(57).start - .05, PREV], [LN(57).start + .1, PREV], [LN(57).start + 1.3, MILO_TOP], [T.slide0 - .1, MILO_TOP], [T.slide1 + .2, COTSH], [null, COTSH]]);
shot(LN(58).start - .05, COTSH, .97);
shot(LN(59).start - .05, ROOMSH, .98);
// 8 — the lion's nose
shot(LN(60).start - .05, GROUNDSH, .97);
shot(LN(61).start - .05, LEOSH, .96);
shot(LN(62).start - .05, GROUNDSH, .97);
shot(LN(64).start - .05, fit(LEOX - .005, .02, .095, LEOZ, { aper: 2.5 }), .93);
shot(LN(65).start - .05, GROUNDSH, .97);
shot(LN(67).start - .05, fit(LEOX - .03, -.004, .105, LEOZ, { aper: 2.3 }), .98);
shot(LN(69).start - .05, GROUNDSH, .97);
// 9 — the upstairs neighbours (the same set, next morning)
shot(LN(70).start - .05, ROOMSH, .97);
shot(TM.a + .25, OVER, .99, 1.5);
shot(TM.b + .3, fit(SX + .03, -.006, .168, .15, { aper: 2.2 }), .98, 1.5);
shot(LN(74).start - .05, COTSH, .96);
shot(LN(76).start - .05, COTSH, .97);
shot(LN(77).start - .05, ROOMSH, .98);
shotK(END0 - .2, [[END0 - .2, fit(-.01, -.02, .3, .16, { aper: 2.1 })], [SHUT2a, fit(.0, 0, .2, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .6);
SHOTS.sort((a, b) => a.t - b.t);
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR; s.keys = s.keys.map(([tt, k]) => [tt ?? end, k]);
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
const cache = {};
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const GREEN = { ribbon: '#2f8f4e' };
const chap = (n, title, o = {}) => ({ t0: SEC(n) - .9, t1: SEC(n) + 2.4, rib: `Chapter ${n}`, title, big: 74, ...o });
const join = (after, n, title, rib = 'Join in!') => ({ t0: LN(after).end + .1, t1: SEC(n) - 1.2, rib, title, big: 64, col: '#ffb347', ...GREEN });
const SIGNS = [
  { t0: LN(0).start + .2, t1: WD(0, 'could') - .5, rib: 'Look up!', title: 'Where did the roof go?', big: 70, col: '#ffd84f', ...GREEN, x: 1480 },   /* right: the roof and sparrows rise in on the left */
  { ...chap(1, 'The Roof Like a Hat'), t0: OPEN0 + .2, t1: LN(1).start - .6 },
  join(8, 2, 'Who took a bite?', 'Guess!'),
  { ...chap(2, 'One Bean in a Teacup'), t1: SEC(2) + 2.2 },
  { ...join(17, 3, 'Climb with your fingers!'), y: 600, x: 560 },
  { ...chap(3, 'Three Sparrows'), t0: SEC(3) - .05 },
  { ...chap(4, 'Can You Fly?'), t0: SEC(4) - .6, t1: SEC(4) + 1.4 },
  join(34, 5, 'Find all 3 sparrows!', 'Look!'),
  { ...chap(5, 'A Sheet Makes a Cradle'), t0: SEC(5) - .05 },
  { ...chap(6, 'Test It First!'), t0: SEC(6) + .9, t1: SEC(6) + 3.3, x: 1500 },   /* drops in once Milo has climbed down into the sheet (he stood under the right spot before) */
  join(52, 7, 'Tug-test each knot!', 'Try it!'),
  { ...chap(7, 'Rain With Feathers'), x: 680 },   /* left, over the cottage: Leo fills the right of his shot */
  join(59, 8, 'Lower it hand over hand!', 'Try it!'),
  { ...chap(8, 'The Lion’s Nose'), t0: SEC(8) - .05 },
  { ...chap(9, 'The Upstairs Neighbors'), t0: SEC(9) - .05 },
  { t0: LN(76).end + .1, t1: LN(77).start - .7, rib: 'Join in!', title: 'Send the basket up!', big: 64, col: '#ffb347', ...GREEN },
];
const ACTIONS = [
  { t0: T.scrape, text: 'scrape', p: [380, 300], col: ['#fff35a', '#ffb02e'], d: .9, size: 80, rays: false, fixed: true },
  { t0: T.scrape2, text: 'scrape', p: [620, 230], col: ['#fff35a', '#ffb02e'], d: .9, size: 80, rays: false, fixed: true },
  { t0: T.peep, text: 'peep!', p: [1450, 330], col: ['#a8f0ff', '#3fa1ff'], d: 1.0, size: 90, rays: false, fixed: true },
  { t0: T.slip, text: 'Whoops!', p: [1300, 260], col: ['#ffe2a8', '#ff7a2e'], d: 1.1, size: 100 },
  { t0: T.held, text: 'It holds!', p: [1350, 260], col: ['#fff35a', '#ff9a2e'], d: 1.2, size: 90 },
  { t0: T.achoo, text: 'ACHOO!', p: [320, 300], col: ['#fff35a', '#ff9a2e'], d: 1.3, size: 130 },
  ...T.knock.map((tt, i) => ({ t0: tt, text: 'knock', p: [260 + i * 180, 330 - (i % 2) * 60], col: ['#ffe2a8', '#ffb02e'], d: T.knock[2] + 1 - tt, size: 76, rays: false, fixed: true })),
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.4 });
{ let n = 0; for (const r of POPS) for (const [rise] of SEG[1]) if (rise > 0 && n++ % 2 === 0) ev(rise + r.d + .1, 'pop'); }
ev(T.wake, 'tink'); ev(T.stemUp + .3, 'rustle'); ev(T.breakfast + .4, 'tink'); ev(T.crumbNose, 'boing');
ev(LN(10).start, 'musicdip', { d: 1.4 }); ev(T.climb0 + .2, 'rustle');
for (let t = T.climb0; t < T.climb1; t += .55) ev(t, 'pat');
ev(T.scrape, 'nibble'); ev(T.scrape2, 'nibble'); ev(T.peep, 'peep'); ev(T.peep - .2, 'musicdip', { d: 1.0 }); ev(T.pocket, 'tink');
ev(LN(18).start + .3, 'peep'); ev(LN(19).start + .8, 'peep'); ev(T.cloud0 + .2, 'breeze', { d: 2.4 }); ev(T.rock, 'creak', { d: 1.0 }); ev(T.rock + .4, 'breeze', { d: 2 });
ev(T.ringOff, 'swish'); ev(T.middleFly, 'flutter', { d: .9 }); ev(T.oldFly, 'flutter', { d: 1.2 }); ev(T.oldFly + 1.2, 'tink'); ev(T.tiptoe + .3, 'flap'); ev(T.sitDown, 'land'); ev(T.back, 'flutter', { d: .7 });
ev(T.washing + .3, 'rustle'); ev(LN(42).end, 'sparkle', { d: 1.0 }); ev(T.tie, 'swish'); ev(T.tie + .8, 'snap'); ev(T.peck, 'nibble'); ev(T.peck + .7, 'nibble');
ev(T.sitIn + .7, 'boing'); ev(T.slip, 'slide'); ev(T.slid + .4, 'boing'); ev(T.wind + .3, 'swish'); ev(T.held, 'tink'); ev(T.held + .1, 'sparkle', { d: 1.0 });
ev(T.socks1, 'swish'); ev(T.socks2, 'swish'); ev(T.settle, 'flutter', { d: 1.2 }); ev(T.face, 'pop', { big: 1 }); ev(T.face + .2, 'sparkle', { d: 1.0 });
ev(LN(53).start + 1.2, 'peep'); ev(T.lower0, 'rustle'); ev(T.lower1 - .3, 'land'); ev(T.slide0, 'slide'); ev(T.slide0 + .9, 'slide'); ev(T.chair, 'boing');
ev(T.roofDown0, 'rustle'); ev(T.roofDown1 - .3, 'thump', { soft: 1 }); ev(T.roofDown1, 'sparkle', { d: 1.2 });
ev(T.lower1 + .5, 'hop'); ev(T.lower1 + .8, 'hop'); ev(T.lower1 + 1.1, 'hop'); ev(T.nose, 'hop'); ev(T.ah, 'sniff'); ev(T.ah - .2, 'musicdip', { d: T.achoo - T.ah + 1.2 }); ev(T.hopOff, 'hop'); ev(T.achoo, 'sneeze'); ev(T.achoo + .1, 'whoosh'); ev(T.crumbs, 'patter');
ev(T.feed + .5, 'nibble'); ev(T.feed + 2.3, 'peep');
ev(TM.a, 'fold', { d: .5 }); ev(TM.a + .45, 'page', { d: TM.b - TM.a - .7 });
ev(T.stitch + .3, 'swish'); ev(T.stitch + 1.0, 'swish'); ev(T.ladder + .2, 'rustle'); ev(MORNING, 'tweet'); ev(MORNING + .4, 'sparkle', { d: 1.6 });
for (const tt of T.knock) ev(tt, 'knock'); ev(T.knock[0] - .3, 'musicdip', { d: 1.8 }); ev(T.basket0 + .2, 'swish'); ev(T.basket1 - .3, 'land'); ev(T.butter + .3, 'swish');
ev(T.moral, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(78, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
PUFFS.push([SHUT, 0, .03, .15, 2.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.chair, CHAIR[0], CHAIR[1] + .006, MZ, .6], [T.roofDown1 - .3, ROOF_ROOM[0], ROOF_ROOM[1], RZ + .004, 1.0], [SHUT2, 0, .004, .29, 1.6]);
SPARK.push([T.held + .1, CRADLE_HANG[0], CRADLE_HANG[1] - .03, .125, 1], [T.face + .2, LEOX, .07, LEOZ + .01, 1.2], [T.roofDown1, ROOF_ROOM[0], ROOF_ROOM[1] + .02, RZ + .006, 1.4], [MORNING + .4, SX, .12, .14, 1.4], [WD(78, 'subscribe'), 0, .05, .2, 1.4]);

// ================= render =================
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const morning = t > MORNING, trn = turningAt(t), SKYT = { 1: TEX.sky, 2: TEX.morning }, GRT = { 1: TEX.ground, 2: TEX.ground2 }, spn = morning ? 2 : 1;
  book.groundMat.map = GRT[spn]; book.backMat.map = trn ? SKYT[trn.from] : SKYT[spn]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (trn) { const lf = book.leafFront.material, lb = book.leafBack.material; lf.map = lf.emissiveMap = GRT[trn.from]; lb.map = lb.emissiveMap = SKYT[trn.to]; lf.needsUpdate = lb.needsUpdate = true; book.setLeaf(eio(seg(t, trn.a + .45, trn.b - .3))); }
  else book.setLeaf(0);
  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) { let k = popK(r, t); if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); } r.g.visible = k > .002; if (!r.g.visible) continue; r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k); if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k; }
  const kS = S1(t, .12), kp = kS > .01;
  // the roof + toast
  const rf = roofPos(t); roofM.visible = kp; roofM.position.set(rf.x, rf.y, RZ); roofM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, rf.rot); roofM.scale.setScalar(Math.max(.01, kS));
  toastM.visible = kp && t < LN(18).start; { const g = gutterAt(t, 0); toastM.position.set(g[0], g[1] + .046, RZ + .002); toastM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, rf.rot); toastM.scale.setScalar(Math.max(.01, kS)); }
  // the hanging teacup and door
  const cs = cupSwing(t); cupM.visible = kp; cupM.position.set(CUPX, CUPY, .106); cupM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, cs); cupM.scale.setScalar(Math.max(.01, kS));
  doorM.visible = kp; doorM.position.set(DOORX, DOORY, .105); doorM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, Math.sin(t * 1.1 + 1) * .05 + (t > T.rock && t < T.roofDown0 ? Math.sin(t * 2.6) * .05 : 0)); doorM.scale.setScalar(Math.max(.01, kS));
  // the washing line: sheet and socks until the sheet becomes the cradle
  lineM.visible = kp; lineM.position.set((LLX + LRX) / 2, LLY - .002, .109); lineM.scale.set(1, (LRX - LLX) * Math.max(.01, kS), 1);
  sheetM.visible = kp && t < T.tie + .6; sheetM.position.set(LLX + .036, LLY - .002, .11); sheetM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, Math.sin(t * 1.3) * .03); sheetM.scale.setScalar(Math.max(.01, kS * (1 - ss(seg(t, T.tie, T.tie + .6)))));
  sockA.visible = kp && t < T.socks1 + .2; sockA.position.set(LRX - .02, LRY - .002, .111); sockA.rotation.set(-(Math.PI / 2) * (1 - kS), 0, Math.sin(t * 1.7) * .08); sockA.scale.setScalar(Math.max(.01, kS));
  sockB.visible = kp && t < T.socks2 + .2; sockB.position.set(LRX - .01, LRY - .002, .1125); sockB.rotation.set(-(Math.PI / 2) * (1 - kS), 0, Math.sin(t * 1.5 + 1) * .08); sockB.scale.setScalar(Math.max(.01, kS));
  const cr = cradlePos(t); cradleM.visible = kp && !!cr; if (cr) { cradleM.position.set(cr.x, cr.y, cr.z); cradleM.rotation.set(0, 0, cr.rot); cradleM.scale.setScalar(Math.max(.01, back(seg(t, T.tie + .3, T.tied), 1.6) * kS)); }
  // the rain cloud
  const cp = cloudPos(t); cloudM.visible = kp && !!cp; if (cp) cloudM.position.set(cp[0], cp[1], cp[2]);
  // the bed's front (sec 1), the canvas patch, the rope ladder, the basket
  bedM.visible = kp && t < T.climb0 + .4; bedM.position.set(BED[0], .004, MZ + .004); bedM.scale.setScalar(Math.max(.01, kS));
  patchM.visible = kp && t > T.stitch + .4; patchM.position.set(SX, .086, CZ + .003); patchM.scale.setScalar(Math.max(.01, back(seg(t, T.stitch + .4, T.stitch + 1.1), 1.6) * kS));
  ladderM.visible = kp && t > T.ladder + .2; ladderM.position.set(SX + .055, ROOF_ROOM[1] + .006, .112); ladderM.scale.set(Math.max(.01, kS), Math.max(.01, ss(seg(t, T.ladder + .2, T.ladder + 1.2)) * kS), 1);
  basketM.visible = kp && t > T.basket0 - .1; if (basketM.visible) { const k = eio(seg(t, T.basket0, T.basket1)); basketM.position.set(SX + .052, lerp(ROOF_ROOM[1] + .005, .05, k), MZ + .006); basketM.rotation.z = Math.sin(t * 2) * .05 * (1 - k * .7); }
  crumbM.visible = t > T.crumbFall && t < T.crumbNose; if (crumbM.visible) { const g = gutterAt(t, 0), k = seg(t, T.crumbFall, T.crumbNose); crumbM.position.set(lerp(g[0], BED[0], k), lerp(g[1] + .02, BED[1] + .04, k * k), MZ + .0055); crumbM.rotation.z = k * 9; }
  // Milo
  const ms = miloState(t); milo.root.visible = ms.k > .002;
  if (milo.root.visible) { milo.pose(ms.pose); milo.root.position.set(ms.x, ms.y, ms.z); milo.body.scale.x = ms.dir; milo.root.rotation.x = -(Math.PI / 2) * (1 - ms.k); }
  shM.visible = milo.root.visible && ms.y < .002; shM.position.set(ms.x, .0004, ms.z + .002); shM.scale.setScalar(ms.k);
  // Leo
  const ls = leoState(t); leo.root.visible = ls.k > .002;
  if (leo.root.visible) { leo.pose(ls.pose); leo.root.position.set(ls.x, 0, ls.z); leo.root.rotation.x = -(Math.PI / 2) * (1 - ls.k); }
  shL.visible = leo.root.visible; shL.position.set(LEOX, .0004, LEOZ + .003); shL.scale.set(1.2 * ls.k, 1, .6);
  if (leo.root.visible) { leo.root.updateMatrixWorld(true); const f = A.leoFace(ls.pose); POLLEN0 = (() => { const v = toStage(leo.at(f[0] - 40, f[1] + 60)); return [v.x, v.y, v.z + .004]; })(); }
  // the sparrows
  const bs = birds.map((c, i) => birdState(i, t));
  birds.forEach((c, i) => { const b = bs[i]; c.root.visible = b.k > .002 && b.vis; if (!c.root.visible) return; c.pose(b.pose); c.root.position.set(b.x, b.y, b.z); c.body.scale.x = b.dir; c.root.rotation.x = -(Math.PI / 2) * (1 - b.k); c.root.rotation.z = (t < T.roofDown0 && b.z < .12 && !(t > T.peck - .6 && t < LN(44).end + .9) && !(t > T.settle - .6)) ? rf.rot : 0; });
  // lights
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const grey = cp && t < T.roofDown0 ? ss(seg(t, T.cloud0, T.cloud0 + 2)) * .25 : 0;
  sun2.color.set(morning ? '#ffe2c0' : '#fff3e0'); sun2.intensity = (2.6 - grey) * open + .25; sun2.position.set(morning ? -.5 : -.35, morning ? .4 : .6, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(morning ? '#ffd8c0' : '#cfe6ff'); hemi.intensity = .2 + .5 * open;
  scene.environmentIntensity = .42 * (1 - open) + .35 * open; scene.backgroundIntensity = .3;
  // camera
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;
  post.vig.uniforms.warm.value = morning ? .16 : .1; post.vig.uniforms.amt.value = .3; post.bloom.strength = .1;
  for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); post.composer.render();
  // overlay anchors (screen space, 1920x1080)
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  if (milo.root.visible) an.MILO = face(milo, A.miloFace(ms.pose), A.MILO_PTS.r);
  if (leo.root.visible) an.LEO = face(leo, A.leoFace(ls.pose), A.LEO_PTS.r);
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  const memAt = (side) => [an.MILO ? clamp(an.MILO.c[0] + side * 560, 420, 1500) : 960 + side * 300, 250];
  HUD.draw(OX, t, { TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t, chars: charRects(),
    memory: [{ t0: LN(9).start + .1, t1: LN(11).end + .05, at: [1440, 620], img: memTea, puffs: [[-300, 200, 16], [-250, 150, 24]] },
      { t0: LN(21).start + .1, t1: LN(21).end + .05, at: [400, 660], img: memTree, puffs: [[300, -200, 16], [250, -150, 24]] },
      { t0: LN(35).start + .1, t1: LN(36).end + .05, at: [400, 660], img: memCut, puffs: [[300, -200, 16], [250, -150, 24]] }],
    rings: null, sub: { t0: WD(78, 'subscribe') - .1, y: 870 } });
};
const toStage = v => { S.worldToLocal(v); return v; };
const PARTS = new Map([[milo, [[150, 60, 760, 960]]], [leo, [[200, 90, 1120, 1290]]], ...birds.map(b => [b, [[60, 90, 500, 400]]])]);
const NAMES = new Map([[milo, 'Milo'], [leo, 'Leo'], [birds[0], 'Oldest sparrow'], [birds[1], 'Middle sparrow'], [birds[2], 'Littlest sparrow']]);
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
/* moving cards checked for z-fighting (same depth + overlapping on screen = flickering streaks) */
const ZQA = [['Milo', milo.root], ['Leo', leo.root], ['Oldest sparrow', birds[0].root], ['Middle sparrow', birds[1].root], ['Littlest sparrow', birds[2].root],
  ['roof', roofM], ['toast', toastM], ['teacup', cupM], ['door', doorM], ['sheet', sheetM], ['red sock', sockA], ['blue sock', sockB], ['cradle', cradleM],
  ['rain cloud', cloudM], ['basket', basketM], ['ladder', ladderM], ['canvas patch', patchM], ['bed front', bedM], ['crumb', crumbM],
  ...POPS.map((r, i) => [`pop#${i}`, r.g])];
const _bx = new THREE.Box3(), _v = new THREE.Vector3();
function screenBox(o) {
  _bx.setFromObject(o); if (_bx.isEmpty()) return null; let a = [1e9, 1e9, -1e9, -1e9];
  for (let k = 0; k < 8; k++) { _v.set(k & 1 ? _bx.max.x : _bx.min.x, k & 2 ? _bx.max.y : _bx.min.y, k & 4 ? _bx.max.z : _bx.min.z).project(cam); if (_v.z > 1) return null; const sx = (_v.x * .5 + .5) * W, sy = (-_v.y * .5 + .5) * H; a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)]; }
  return a;
}
window.QA = (t0, t1, dt = .2) => {
  const issues = [], last = {};
  for (let t = t0; t <= t1; t += dt) {
    window.render(t); const cr = charRects(), tr = HUD.RECTS.slice(), gliding = GLIDEW.some(([a, b]) => t >= a - .05 && t <= b + .05);
    for (const c of cr) for (const x of tr) { if (gliding && x.k === 'subtitle') continue; const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]); }
    for (const x of tr) if (x.k !== 'logo' && x.r[0] < 230 && x.r[1] < 140) issues.push([+t.toFixed(2), `${x.k} in the logo corner`]);
    for (let i = 0; i < tr.length; i++) for (let j = i + 1; j < tr.length; j++) if (inter(tr[i].r, tr[j].r) > 400) issues.push([+t.toFixed(2), `text over text: ${tr[i].k} / ${tr[j].k}`]);
    const seen = new Set();
    for (const c of cr) {
      if (seen.has(c.who)) continue; seen.add(c.who);
      const cx = (c.whole[0] + c.whole[2]) / 2, prev = last[c.who], moving = prev && Math.abs(cx - prev) > 25; last[c.who] = cx;
      const vis = inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole));
      if (!gliding && c.depth < 1.3 && !moving && vis > .3 && vis < .97) issues.push([+t.toFixed(2), `${c.who} cropped (${Math.round(vis * 100)}% in frame)`]);
    }
    for (const x of tr) if (x.r[0] < 8 || x.r[1] < 8 || x.r[2] > W - 8 || x.r[3] > H - 4) issues.push([+t.toFixed(2), `${x.k} off-screen`]);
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
    const a = POPS[i], c = POPS[j]; if (Math.abs(a.z - c.z) > .0004) continue;
    const ax0 = a.g.position.x + a.box[0], ax1 = a.g.position.x + a.box[2], cx0 = c.g.position.x + c.box[0], cx1 = c.g.position.x + c.box[2];
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT pop#${i} x=${a.g.position.x.toFixed(3)} and pop#${j} x=${c.g.position.x.toFixed(3)} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { TEX, POPS, post, T, SEG, DUR, pos: () => ({ SX, CUPX, CUPY, TOP, CHAIR, CRADLE_HANG, LEO_HOLD: LEO_HOLD_POS(), LEOX, LEOZ, LRX, LRY, LLX, LLY, COTW: A.COTTAGE_W, CZ, MZ, BW, BD, PG }), shots: () => SHOTS.map((s, i) => ({ i, t: +s.t.toFixed(2), move: !!s.move, keys: s.keys.map(([t, k]) => [+t.toFixed(2), ...k.map(v => +v.toFixed(3))]) })), chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })) };
// ================= auto-framing (same as Story 12) =================
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const who = [[milo, miloState], [leo, leoState], ...birds.map((b, i) => [b, t => birdState(i, t)])];
  const boxes = t => {
    const out = [];
    for (const [card, fn] of who) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0], sc = card.hm / card.ch, dir = st.dir ?? 1, pts = [];
      for (const [px, py] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) pts.push(S.localToWorld(new THREE.Vector3(st.x + (px - card.ax * card.cw) * sc * dir, (st.y || 0) + (card.ay * card.ch - py) * sc, st.z)));
      out.push(pts);
    }
    return out;
  };
  /* for keepOnPage: each character's body box (must be fully in) and its whole card (must be fully out, otherwise part of the drawing
     shows at the frame edge — the sparrows' heads along the top in the first full-page pass), plus the story props that must not be cut */
  const W3 = (x, y, z) => S.localToWorld(new THREE.Vector3(x, y, z));
  const lbox = g => { const ge = g.children[0].geometry; ge.computeBoundingBox(); return ge.boundingBox; };
  const PROPB = { toast: lbox(toastM), cup: lbox(cupM), cradle: lbox(cradleM), basket: lbox(basketM) };
  const propPts = (b, x, y, z) => [W3(x + b.min.x, y + b.min.y, z), W3(x + b.max.x, y + b.min.y, z), W3(x + b.min.x, y + b.max.y, z), W3(x + b.max.x, y + b.max.y, z)];
  const items = t => {
    const out = [];
    for (const [card, fn] of who) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0], sc = card.hm / card.ch, dir = st.dir ?? 1;
      const at = (px, py) => W3(st.x + (px - card.ax * card.cw) * sc * dir, (st.y || 0) + (card.ay * card.ch - py) * sc, st.z);
      out.push({ pts: [at(x0, y0), at(x1, y0), at(x0, y1), at(x1, y1)], card: [at(0, 0), at(card.cw, 0), at(0, card.ch), at(card.cw, card.ch)] });
    }
    if (t < LN(18).start) { const g = gutterAt(t, 0), p = propPts(PROPB.toast, g[0], g[1] + .046, RZ + .002); out.push({ pts: p, card: p, prop: 1 }); }
    { const p = propPts(PROPB.cup, CUPX, CUPY, .106); out.push({ pts: p, card: p, prop: 1 }); }
    { const c = cradlePos(t); if (c && t > T.tied) { const p = propPts(PROPB.cradle, c.x, c.y, c.z); out.push({ pts: p, card: p, prop: 1 }); } }
    if (t > T.basket0 - .1) { const k = eio(seg(t, T.basket0, T.basket1)), p = propPts(PROPB.basket, SX + .052, lerp(ROOF_ROOM[1] + .005, .05, k), MZ + .006); out.push({ pts: p, card: p, prop: 1 }); }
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
// ================= every held shot full screen on the page (user, 2026-11-24) =================
// Story 10 v2 never shows the desk or the room: the page fills the frame in every held shot. A frame corner or edge midpoint is
// on the page when its ray lands on the back page (plane z 0, |x| <= BW/2, y PG..PG+BD) or the ground page (plane y PG, z 0..BD).
// keepOnPage moves each held shot in (scale toward its target), tilts it down a little and/or slides it until all 8 points land on
// the page, choosing the smallest change that keeps everyone who was fully in the shot fully in and crops nobody.
// Exempt: the book opening/closing moves (shotK), the page-turn overhead shot (OVER) and the glides out of them.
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
/* f: framing scale at the target (<1 = closer), dx/dy: slide, de: tilt down (rad), fov: a longer lens from farther away (same framing at the target) */
function moveKey(k, f, dx, dy, de, fov = k[6]) {
  const ox = k[0] - k[3], oy = k[1] - k[4], oz = k[2] - k[5], hl = Math.hypot(ox, oz), len = Math.hypot(ox, oy, oz), el = Math.atan2(oy, hl) + de;
  const g = f * Math.tan(k[6] * Math.PI / 360) / Math.tan(fov * Math.PI / 360);
  const nx = ox / hl * len * Math.cos(el) * g, ny = len * Math.sin(el) * g, nz = oz / hl * len * Math.cos(el) * g, tx = k[3] + dx, ty = k[4] + dy;
  return [tx + nx, ty + ny, k[5] + nz, tx, ty, k[5], fov, k[7]];
}
const PAGEFIX = [], GLIDEW = [];   /* GLIDEW: camera-travel windows (glides + move shots); QA skips crop/subtitle checks there */
function pageExempt(i) { const s = SHOTS[i]; return s.book || s.keys.some(([, k]) => k === OVER); }
function keepOnPage() {
  const { visOf, items } = FRAMEQA;
  /* per character and sample time: 2 fully in and clear of the subtitle band (y 976+), 3 fully in but over the subtitles, 1 cropped, 0 out */
  /* per item and sample time: 2 fully in (characters: clear of the subtitle band, y 976+), 3 fully in but over the subtitles,
     1 cut by the frame edge (body box not fully in, but some of the card in frame), 0 out (the whole card outside the frame) */
  const full = (k, ts) => { const n = []; for (const t of ts) items(t).forEach(it => {
    const r = visOf(k, it.pts), rc = it.card === it.pts ? r : visOf(k, it.card);
    if (!r || r.depth >= 1.3) { n.push(0); return; }
    n.push(r.vis >= .985 ? (it.prop || r.a[3] <= 966 ? 2 : 3) : rc && rc.vis > .002 ? 1 : 0);
  }); return n; };
  const checkFor = (keys, ts) => { const want = full(keys[0], ts); return c => { let miss = 0; for (const k of keys) { const got = full(moveKey(k, c[1], c[2], c[3], c[4], c[5]), ts); want.forEach((w, j) => { if (w >= 2 && got[j] !== 2) miss++; if (got[j] === 1) miss += 10; }); } return miss; }; };
  /* one lens for every held shot (22°: the cast stands near the front of the page, so a 30° lens saw past the back page's sides);
     candidates ranked by how much they change the shot: zoom, slide, tilt, and the 18° lens only as a last resort */
  const solve = (keys, check) => {
    const cands = [];
    for (let f = 1.09; f >= .5; f -= .03) for (const fov of [LENS, 18]) for (const de of [0, .06, .12, .18, .24, .3, -.06]) for (let dy = -.08; dy <= .0801; dy += .008) for (let dx = -.056; dx <= .0561; dx += .008) {
      if (keys.every(k => offPage(moveKey(k, f, dx, dy, de, fov)) === 0)) cands.push([Math.abs(1 - f) + (Math.abs(dx) + Math.abs(dy)) * 10 + Math.abs(de) * 1.5 + (fov < LENS ? .3 : 0), f, dx, dy, de, fov]);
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
      /* a move that starts from the framing of the shot before it continues from exactly where that shot ended (no jump, one lens) */
      const pv = SHOTS[i - 1]; for (const kk of own) if (kk[1] === PREV) { kk[1] = pv.keys[pv.keys.length - 1][1].slice(); kk.held = true; }
      const same = pv && pv.src && own.filter(([, k]) => k === pv.src);
      if (same && same.length) { const end = pv.keys[pv.keys.length - 1][1]; for (const kk of same) kk[1] = end.slice(); }
      /* a deliberate camera move (up or down the stalk): each key fitted on its own, checked against who is in it at that key's time */
      for (const kk of own) { if (kk.held || (offPage(kk[1]) === 0 && pv && pv.src && same.some(q => q === kk))) continue; const ts = [clamp(kk[0], s.t + .05, t1 - .05)], u = solve([kk[1]], checkFor([kk[1]], ts)); if (u) kk[1] = moveKey(kk[1], u[0], u[1], u[2], u[3], u[4]); note(i, s, u); }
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
// Story 10 v2 smoothness (user, 2026-11-24): a shot that looks at another part of the set (its target moves more than ~40% of the
// frame height, or the framing zooms by more than 1.8x) starts with a ~1.1 s camera glide from the previous framing instead of a
// hard cut. Cuts between shots of the same spot (speaker cuts) stay cuts. Runs after autoFrame, so the framed keys are kept.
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
    GLIDEW.push([s.t - d, s.t]);
    s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.f = track(s.keys); s.glided = true; n++;
  }
  FGH.clear(); window.GLIDES = n; window.GLIDEW = GLIDEW; window.TURNT = [TM.a, TM.b];
}
applyGlides();
/* where the desk/room may show: the book opening/closing, the page-turn overhead shot, and the glides out of those into a held shot */
const ROOMOK = [];
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
  if (pageExempt(i)) ROOMOK.push([s.t, i + 1 < SHOTS.length ? t1 : DUR + 1]);
  else if (i > 0 && pageExempt(i - 1) && (s.pre || s.glided)) ROOMOK.push([s.t, s.keys[1][0]]);
}
window.ROOMOK = ROOMOK;
window.render(0);
window.READY = true;
