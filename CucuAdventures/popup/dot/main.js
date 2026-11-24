// The Mouse Princess and the Key Too Small to See — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Same engine and grammar as Story 13 (popup/milo): every time comes from timeline.json (the voiceover moved to film time by
// engine/timeline.py), so a new voiceover re-syncs the picture. ?res=2 renders 3840x2160 (4K); default 1920x1080 for checks.
// One spread: the palace cut away like a doll's house. Downstairs the breakfast hall (tea table with the silver tray, the red
// carpet, the wooden step, the blue rug, the toy railway curving under the breakfast table, the velvet cushion); upstairs the
// nursery (crib, clockwork moon, rocking horse) behind the locked door, reached by the grand staircase. Evening and night are
// played on the same set with the light; the next morning is a page turn.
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
const dotTalk = talkOf('DOT'), gpaTalk = talkOf('GRANDFATHER'), guardTalk = talkOf('GUARD');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;

// book: cold open → the book shuts on its cover → reopens; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const END0 = WD(73, 'if') + .2, SHUT2a = WD(73, 'ask'), SHUT2 = SHUT2a + 1.3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const TM = turn(LN(67).end + .3, 1, 2), TURNS = [TM];   /* the page turns into the next morning (holds.json gives line 68 room for it) */
const SEG = { 1: [[-100, CLOSE0], [RISE0, TM.a], [TM.b - .6, END0]] };
const turningAt = t => TURNS.find(tr => t >= tr.a + .45 && t < tr.b - .3);
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[1]) { const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7), dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45)); k = Math.max(k, Math.min(up, dn)); }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z);
const MORNING = TM.a + .45;

// ================= the room (same desk as Stories 10-13) =================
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
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#c9a8ff'); g.addColorStop(.55, '#f4e6ff'); g.addColorStop(.56, '#ffd4c4'); g.addColorStop(1, '#ffb8a8');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#6a3a9a', gold: '#ffd84f', lines: [['The Mouse Princess', '112px "Lilita One"', .27], ['and the Key', '128px "Lilita One"', .44], ['Too Small to See', '112px "Lilita One"', .6], ['a Cucu Adventures pop-up book', '600 52px Fredoka', .8]] });
const book = makeBook(cover, '#6a3a9a'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => { const R = mulberry(seed); for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } } };
const mountains = (x, seed, col, base, amp, n = 5) => { const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base); for (let i = 0; i < n; i++) { const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4); x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base); } x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill(); };
/* the toy railway: an oval on the hall floor, round the tea table and under the breakfast table */
const TRK = { cx: .02, cz: .162, rx: .15, rz: .035 };
const trackAt = th => [TRK.cx + TRK.rx * Math.cos(th), TRK.cz + TRK.rz * Math.sin(th)];
function hallFloor(x, morning) {
  const t = mx(.022); for (let i = 0; i * t < PW; i++) for (let j = 0; j * t < PH; j++) { x.fillStyle = (i + j) % 2 ? (morning ? '#ffe2cc' : '#ffe6d2') : (morning ? '#ffc8c0' : '#f7c4c4'); x.fillRect(i * t, j * t, t + 1, t + 1); }
  x.fillStyle = 'rgba(255,255,255,.18)'; for (let j = 0; j * t < PH; j++) x.fillRect(0, j * t, PW, 3 * RQ);
  /* the red carpet (soft) in the front-left corner, gold border */
  const cr = [gx(-.205), gz(.2), mx(.09), mz(.055)]; x.fillStyle = '#d8323a'; x.fillRect(...cr); x.lineWidth = 10 * RQ; x.strokeStyle = '#ffd23f'; x.strokeRect(cr[0] + 14 * RQ, cr[1] + 14 * RQ, cr[2] - 28 * RQ, cr[3] - 28 * RQ);
  x.fillStyle = 'rgba(255,170,170,.5)'; for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { x.beginPath(); x.arc(cr[0] + cr[2] * (.2 + i * .2), cr[1] + cr[3] * (.25 + j * .25), 9 * RQ, 0, TAU); x.fill(); }
  /* the blue rug (the whisker hides under its edge) */
  x.save(); x.translate(gx(.045), gz(.248)); x.beginPath(); x.ellipse(0, 0, mx(.05), mz(.018), 0, 0, TAU); x.fillStyle = '#3f8fe0'; x.fill(); x.lineWidth = 12 * RQ; x.strokeStyle = '#ffe27a'; x.stroke();
  x.beginPath(); x.ellipse(0, 0, mx(.032), mz(.012), 0, 0, TAU); x.lineWidth = 6 * RQ; x.strokeStyle = '#a8d8ff'; x.stroke(); x.restore();
  /* the railway: sleepers + two rails */
  for (let i = 0; i < 90; i++) { const th = i / 90 * TAU, [ax, az] = trackAt(th), nx = Math.cos(th) / TRK.rx, nz = Math.sin(th) / TRK.rz, nl = Math.hypot(nx, nz); x.save(); x.translate(gx(ax), gz(az)); x.rotate(Math.atan2(mz(nz / nl), mx(nx / nl))); x.fillStyle = '#9a6438'; x.fillRect(-mx(.006), -5 * RQ, mx(.012), 10 * RQ); x.restore(); }
  for (const d of [-.0035, .0035]) { x.beginPath(); for (let i = 0; i <= 120; i++) { const th = i / 120 * TAU; x.lineTo(gx(TRK.cx + (TRK.rx + d) * Math.cos(th)), gz(TRK.cz + (TRK.rz + d * .3) * Math.sin(th))); } x.lineWidth = 5 * RQ; x.strokeStyle = '#7a8898'; x.stroke(); }
}
function skyPage(x, morning) {
  grad(x, morning ? [[0, '#ffb3c8'], [.4, '#ffd59a'], [.8, '#fff1c4'], [1, '#f4f8d8']] : [[0, '#5aa8f0'], [.6, '#a8dcf8'], [1, '#e6f8e6']]);
  clouds2d(x, morning ? 8 : 3, morning ? 'rgba(255,236,240,.92)' : 'rgba(255,248,236,.95)', 6, .05, .3);
  mountains(x, 4, morning ? '#c8a8e0' : '#9fb0ea', .82, .12, 5); mountains(x, 5, morning ? '#8fc88a' : '#7cc88a', .92, .1, 7);
}
const TEX = { sky: page(x => skyPage(x, false)), morning: page(x => skyPage(x, true)), ground: page(x => hallFloor(x, false)), ground2: page(x => hallFloor(x, true)) };

// ================= pop-up pieces =================
const POPS = [];
function popper(item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp: 1, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? (z >= .155 && item.h < .045), box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] }; POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(1, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };
const PALZ = .05, F2 = A.FLOOR2, SX0 = A.stageX(A.LANDING_U[1]);
const PALACE = popper(A.palace(), 0, 0, PALZ, { d: .05 });
/* the upstairs floor: a wooden shelf from the palace wall out to z .1, folding with the palace card */
{ const slab = new THREE.Mesh(new THREE.BoxGeometry(SX0 + .2, .006, .05), new THREE.MeshStandardMaterial({ color: '#c98a4e', roughness: .8 }));
  slab.position.set((SX0 - .2) / 2, F2 - .003, .025); slab.castShadow = slab.receiveShadow = true; PALACE.g.add(slab);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(SX0 + .2, .012, .002), new THREE.MeshStandardMaterial({ color: '#a66a34', roughness: .8 })); edge.position.set((SX0 - .2) / 2, F2 - .006, .05); PALACE.g.add(edge); }
const CRIBX = -.17, MBX = -.045, HORSEX = -.105, HORSEZ = .08;
popper(A.crib(.06), CRIBX, F2, .062, { d: .2 });
popper(A.musicBox(.03), MBX, F2, .064, { d: .22 });
const TEAX = -.055, TEAZ = .15, BTX = .1, BTZ = .135, CUSH = [.08, .228], STEPB = [-.17, .19];
const teaTbl = A.teaTable(.065), TRAYY = teaTbl.h * (1 - .16) - .0012;
popper(teaTbl, TEAX, 0, TEAZ);
popper(A.breakfastTable(.1), BTX, 0, BTZ);
popper(A.cushion(.05), CUSH[0], 0, CUSH[1], { fg: false });
popper(A.stepBlock(.035), STEPB[0], 0, STEPB[1], { fg: false });
popper(A.pottedPlant(.05, 3), -.198, 0, .105, { sway: .02 }); popper(A.pottedPlant(.045, 7), -.205, 0, .29, { sway: .02 });
popper(A.lampStand(.06), -.13, 0, .11);
popper(A.pottedPlant(.042, 11), .205, 0, .12, { sway: .02 });

// ================= moving props =================
const cut1 = it => { const m = cutMesh(it); S.add(m); return m; };
const doorM = cut1(A.nurseryDoor(.026, .062));
const moonM = cut1(A.moonToy(.02)), windM = cut1(A.windKey(.008));
const keyM = cut1(A.keyProp(.009)), keyRibM = cut1(A.keyProp(.012, true)), hookM = cut1(A.keyHook(.016));
const cups = [0, 1, 2].map(() => cut1(A.teaCup(.01)));
const spoonM = cut1(A.spoonProp(.014)), milkM = cut1(A.milkTrail(.025)), puddleM = cut1(A.puddle(.018)), napM = cut1(A.napkinTent(.02));
const engineM = cut1(A.engineCar(.026)), wagonM = cut1(A.flourWagon(.022, 1)), wagonEM = cut1(A.flourWagon(.022, 0));
const hillM = cut1(A.flourHill(.018));
for (const w of [wagonM, wagonEM]) w.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.polygonOffset = true; o.material.polygonOffsetFactor = -2; o.material.polygonOffsetUnits = -4; } });
const memChase = A.memoryChase(560, 400);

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
const mouseCard = C => dynCard(A.MOUSE.W, A.MOUSE.H, C.hm, .5, A.MOUSE.G / A.MOUSE.H, (x, p) => A.drawMouse(x, p, C));
const dot = mouseCard(A.CAST.DOT), king = mouseCard(A.CAST.KING), lock = mouseCard(A.CAST.LOCKSMITH), guard = mouseCard(A.CAST.GUARD), gpa = mouseCard(A.CAST.GRANDPA), baby = mouseCard(A.CAST.BABY);
const horse = dynCard(A.HORSE.W, A.HORSE.H, .046, .5, A.HORSE.G / A.HORSE.H, A.drawHorse);
const MICE = [dot, king, lock, guard, gpa, baby];
for (const c of [...MICE, horse]) S.add(c.root);
const shadows = MICE.map(c => { const s = blobShadow(.013 * c.hm / .05, .34); S.add(s); return s; });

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
  if (i < 90) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.2, .2, R()), y: k * (.08 + R() * .1), z: lerp(.12, .28, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 90) % Math.max(1, SPARK.length)]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; return { x: e[1] + Math.cos(a) * .012 * k * sp, y: e[2] + .004 + k * .012 * sp, z: e[3] + Math.sin(a) * .006, s: .0035 * sp * Math.sin(k * Math.PI), spin: t * 3 };
})); S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 24 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .7; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k); return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
})); S.add(puffs); PS.push(puffs);
/* music notes: the clockwork lullaby drifting down the stairs, and Dot humming along */
const notes = particles(quad, new THREE.MeshBasicMaterial({ map: noteTex, transparent: true, depthWrite: false }), 60, billboard((i, t) => {
  const e = NOTES[(i / 12) | 0]; if (!e) return null; const R = mulberry(i * 7 + 2), t0 = e[0] + (i % 12) * e[4] / 12, k = (t - t0) / 1.6; if (k < 0 || k > 1) return null;
  return { x: e[1] + Math.sin(k * 6 + i) * .01 + (R() - .5) * .02, y: e[2] + k * .03, z: e[3], s: .008 * Math.sin(k * Math.PI), spin: Math.sin(t * 3 + i) * .3 };
})); S.add(notes); PS.push(notes);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0); sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4; sun2.shadow.intensity = .55;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .35, bottom: -.3, near: .1, far: 3 }); sun2.target.position.set(0, .08, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  drop: WD(1, 'dropped'), ting: LN(2).start + .02, soft: LN(2).start + .55, crouch0: LN(6).start, crouch1: LN(7).start - .25,
  slip: WD(8, 'pulled'), hop0: WD(8, 'tapped'), carpet: WD(10, 'carpet') + .15, step: WD(11, 'wooden') + .1, tray: WD(12, 'rang'),
  cup: [0, 1, 2].map(k => WD(14, 'lifted') - .1 + k * .55), spoon: WD(15, 'spoon'), milk: LN(16).start + .2, bounced: LN(17).start, whisk: LN(18).start,
  sit: LN(22).start + .3, kneel: LN(24).start + .2, lens: WD(25, 'crumb'), lensOff: WD(25, 'small'),
  rug0: LN(25).end + .1, rug1: LN(26).start - .02, lie0: LN(26).start + .05, glint: WD(28, 'bright'), pull: WD(29, 'pulled'), lie1: LN(29).end + .1,
  sleeve: WD(33, 'sleeve'), boot: WD(34, 'swept'), nap0: LN(34).start + .3, nap1: LN(35).start + .4, napkin: WD(35, 'napkin'),
  notes0: LN(37).start - .2, hum: LN(38).start, stopHum: WD(38, 'stopped'), jingle: WD(39, 'jingling'), trainStop: WD(39, 'jingling') + 1.0,
  roll0: WD(43, 'rolled'), roll1: WD(43, 'cushion') + .2, tip0: WD(43, 'tipped'), tip1: LN(44).end, hill: LN(45).start,
  jiggle: WD(47, 'join'), tremble: WD(47, 'trembled'), knee0: LN(48).start, knee1: LN(50).start - .2, blow: LN(51).start + .2, teeth: LN(52).start, thread: WD(53, 'fitted'),
  up0: LN(53).end + .2, foot: LN(54).start + .2, landing: LN(55).start + .15, turnKey: WD(55, 'turned'), door0: WD(56, 'gallop'), door1: WD(56, 'sleepy') + .3,
  inside: LN(57).start - .4, fetch0: LN(59).start, back: LN(60).start - .4, sleep: LN(61).start, dotOut0: LN(61).end + .2, dotOut1: LN(61).end + 1.6,
  eve: LN(62).start - 1.2, lockUp0: LN(61).end + 1.8, medal: WD(62, 'offered'), favor: LN(63).start, tie: LN(64).start + .2, tied: LN(64).end, bed: LN(65).start,
  spoonSlip: WD(68, 'spoon'), point: WD(69, 'pointed'), peek: LN(70).start, cheer: LN(72).start, wave: LN(73).start,
};

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
/* keys [t, x, y, z]: eased moves between keys; .moving while a key pair changes position */
function along(t, keys) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3], moving: false };
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ax, ay, az] = keys[i], [t1, bx, by, bz] = keys[i + 1];
    if (t < t1) { const k = keys[i + 1][4] === 'lin' ? seg(t, t0, t1) : eio(seg(t, t0, t1)), d = Math.hypot(bx - ax, by - ay, bz - az); return { x: lerp(ax, bx, k), y: lerp(ay, by, k), z: lerp(az, bz, k), moving: d > 1e-4 && d / Math.max(.01, t1 - t0) < 1 && k > 0 && k < 1, flat: Math.abs(by - ay) < .002 }; }
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], moving: false };
}
const pulse = (t, a, b) => Math.sin(clamp(seg(t, a, b)) * Math.PI);
/* walking up the staircase: one key per tread, from the foot (x x0) to the landing */
function stairKeys(t0, t1, x0, z) { const out = [], n = 10; for (let i = 0; i <= n; i++) { const xs = lerp(x0, SX0 - .004, i / n); out.push([lerp(t0, t1, i / n), xs, A.stairY(xs), z]); } return out; }
const walkLegs = (p, t, sp = 9) => { const ph = t * sp; p.legL = Math.max(0, Math.sin(ph)) * .3; p.legR = Math.max(0, -Math.sin(ph)) * .3; };

// --- the toy train: laps of the oval (direction: increasing angle), stopping in front of the tray just after the jingle
const PARKTH = 2 * Math.PI / 3, LAP = 13;
const OMEGA = (() => { const span = T.trainStop - T.ting, n = Math.max(1, Math.round(span / LAP)); return 2 * Math.PI * n / span; })();
const trainTh = t => PARKTH - OMEGA * Math.max(0, T.trainStop - t) + (t > T.trainStop ? 0 : 0);
const WAGDT = .22;
/* where the wagon is (and where the key rides): on the track until Dot rolls it to the cushion, then upstairs by the nursery door */
const WAG_CUSH = [.155, .226], WAG_DOOR = [.06, F2, .096];
function wagonPos(t) {
  if (t > T.back) return [WAG_DOOR[0], WAG_DOOR[1], WAG_DOOR[2]];
  const [px, pz] = trackAt(trainTh(t) - WAGDT);
  if (t < T.roll0) return [px, 0, pz - .0007];
  const k = eio(seg(t, T.roll0, T.roll1)); const [qx, qz] = trackAt(PARKTH - WAGDT); return [lerp(qx, WAG_CUSH[0], k), 0, lerp(qz, WAG_CUSH[1], ss(seg(k, .55, 1)))];
}

// --- the key: from the locksmith's paw → tray (ting) → spoon → the flour wagon; then on the cushion; then in the door; then on its hook
const LOCK0 = [-.075, .203], TRAY_HIT = [TEAX - .012, TRAYY, TEAZ - .0005], SPOON_HIT = [TEAX + .012, TRAYY, TEAZ - .0005];
const KEYCUSH = [CUSH[0] + .006, .0175, CUSH[1] + .0004], KEYHOLE = [A.stageX(A.DOOR_U) + .007, F2 + .0265, PALZ + .0045], HOOK = [.055, F2 + .066, PALZ + .003];
function keyPos(t) {
  if (t < T.drop) return null;
  if (t < T.ting) { const k = seg(t, T.drop, T.ting); return { x: lerp(LOCK0[0] + .024, TRAY_HIT[0], k), y: lerp(.034, TRAY_HIT[1], k * k) + Math.sin(k * Math.PI) * .006, z: lerp(LOCK0[1], TRAY_HIT[2], k), r: k * 6 }; }
  if (t < T.ting + .22) { const k = seg(t, T.ting, T.ting + .22); return { x: lerp(TRAY_HIT[0], SPOON_HIT[0], k), y: TRAY_HIT[1] + Math.sin(k * Math.PI) * .008, z: TRAY_HIT[2], r: 6 + k * 4 }; }
  if (t < T.soft) { const k = seg(t, T.ting + .22, T.soft), w = wagonPos(T.soft); return { x: lerp(SPOON_HIT[0], w[0], k), y: lerp(SPOON_HIT[1], .013, k) + Math.sin(k * Math.PI) * .012, z: lerp(SPOON_HIT[2], w[2] + .0005, k), r: 10 + k * 5 }; }
  if (t > T.blow + .3 && t < T.thread) return { x: KEYCUSH[0], y: KEYCUSH[1], z: KEYCUSH[2], r: 1.3 };
  return null;
}

// --- where everyone stands (x, y, z); upstairs y = F2. Each mouse on its own depth.
const Z = { dot: .224, king: .207, lock: .203, guard: .211, gpa: .216, baby: .219 };
const DOT_TRAY = [-.012, .172], DOT_RUG = [-.012, .232], DOT_NAP = [-.05, .208], DOT_CUSH = [.12, .224];
const DOT_KEYS = [
  [0, -.03, 0, Z.dot], [T.hop0 - .2, -.03, 0, Z.dot], [LN(9).start + .6, -.155, 0, .228], [T.carpet + .4, -.155, 0, .228], [LN(11).start - .1, -.137, 0, .212], [T.step + .4, -.137, 0, .212],
  [LN(12).start + .3, ...[DOT_TRAY[0], 0, DOT_TRAY[1]]], [T.rug0, DOT_TRAY[0], 0, DOT_TRAY[1]], [T.rug0 + .22, -.047, 0, DOT_TRAY[1], 'lin'], [T.rug1 - .2, -.047, 0, .232, 'lin'], [T.rug1, DOT_RUG[0], 0, DOT_RUG[1], 'lin'], [T.nap0, DOT_RUG[0], 0, DOT_RUG[1]], [T.nap1, DOT_NAP[0], 0, DOT_NAP[1]],
  [T.roll0 - .9, DOT_NAP[0], 0, DOT_NAP[1]], [T.roll0, .002, 0, .218], [T.roll1, .1, 0, .218], [T.roll1 + .6, DOT_CUSH[0], 0, DOT_CUSH[1]],
  [T.up0, DOT_CUSH[0], 0, DOT_CUSH[1]], [T.up0 + .3, .172, 0, DOT_CUSH[1], 'lin'], [T.foot, .172, 0, .068],
  ...stairKeys(T.foot + .05, T.landing - .4, .17, .068), [T.landing, .026, F2, .088],
  [T.inside, .026, F2, .088], [T.inside + 1.0, -.028, F2, .094], [T.dotOut0, -.028, F2, .094], [T.dotOut1, .03, F2, .088],
  [TM.a + 1.2, .03, F2, .088], [TM.a + 1.21, -.075, 0, Z.dot], [DUR, -.075, 0, Z.dot],
];
function dotState(t) {
  const k = S1(t, .24), a = along(t, DOT_KEYS);
  const p = { eyes: 'open', blink: blinkAt(t), mouth: 'smile', talk: dotTalk(t), brow: 'none', look: [0, 0], armL: [.2, .15], armR: [.2, .15], tailT: Math.floor(t * 5) / 5 * 2.2 };
  let rot = 0, lift = 0, hopY = 0;
  if (t < CLOSE0) { p.earL = .25; p.earR = -.25; p.look = [-.4, -.3]; p.brow = 'up'; if (t > WD(0, 'heard')) { p.eyes = 'wide'; p.mouth = 'o'; } }
  if (t > T.crouch0 - .2 && t < T.crouch1) { const c = ss(seg(t, T.crouch0 - .2, T.crouch0 + .4)) * (1 - ss(seg(t, T.crouch1 - .4, T.crouch1))); rot = -1.2 * c; lift = .0105 * c; p.eyes = 'closed'; p.earR = .3 * c; p.mouth = 'flat'; }
  if (inLine(7, t, .1, .2)) { p.armR = [1.2, .9]; p.brow = 'up'; p.look = [.3, .4]; }
  const slipOn = t > T.slip && t < WD(58, 'slipper') + 4;
  if (slipOn) p.slipperOff = 'L';
  if (t > T.slip - .2 && t < T.tray + .9) { p.hold = 'slipper'; p.armR = [1.0, 1.1]; p.eyes = t < T.tray ? 'open' : 'happy'; p.mouth = 'grin'; }
  if (t > T.hop0 && t < T.tray + .8) { p.kneeL = .8; p.legL = .15; if (a.moving) hopY = Math.abs(Math.sin((t - T.hop0) * 7)) * .006; }
  for (const [tt, kk] of [[T.carpet, 1], [T.step, 1], [T.tray, 1]]) if (t > tt - .25 && t < tt + .35) { const q = pulse(t, tt - .25, tt + .35); p.armR = [1.0 - q * .6, 1.1 + q * .8]; }
  if (inLine(13, t, 0, .2)) { p.brow = 'up'; p.look = [-.5, -.4]; p.earL = .3; p.earR = -.3; p.hold = 'slipper'; p.armR = [.4, .8]; }
  if (t > T.cup[0] - .3 && t < T.cup[2] + 1.2) { const q = (t - T.cup[0]) * 2; p.armL = [1.1 + Math.sin(q * 3) * .2, .6]; p.look = [-.8, .2]; }
  if (t > T.spoon - .2 && t < LN(16).end) { p.eyes = 'wide'; p.look = [-.8, .3]; p.brow = 'up'; }
  if (inLine(17, t, .1, .3)) { p.armR = [2.4, .3]; p.eyes = 'happy'; p.mouth = 'grin'; }
  if (inLine(18, t)) { p.whisk = t * 30; p.eyes = 'wide'; p.mouth = 'o'; }
  if (inLine(19, t, 0, .2)) { p.brow = 'worried'; p.mouth = 'worried'; p.look = [.3, -1]; }
  if (inLine(20, t) || inLine(21, t)) { p.look = [-.6, -.6]; }
  if (t > T.sit && t < T.rug0) { p.sit = 1; p.look = [-1, 0]; p.brow = 'up'; if (inLine(23, t)) p.look = [1, .2]; }
  if (t > T.lie0 && t < T.lie1) { const c = ss(seg(t, T.lie0, T.lie0 + .5)) * (1 - ss(seg(t, T.lie1 - .5, T.lie1))); rot = -Math.PI / 2 * c; lift = .0118 * c; p.look = [0, -1]; if (t > T.glint) { p.eyes = 'wide'; p.mouth = 'o'; } if (t > T.pull) { p.armR = [1.1, 1.0]; p.hold = 'whisker'; } }
  if (t > T.lie1 - .3 && t < T.sleeve) { p.hold = 'whisker'; p.armR = [.8, 1.3]; p.eyes = 'happy'; p.mouth = 'grin'; }
  if (inLine(30, t) || inLine(32, t)) p.look = [-.8, -.2];
  if (t > T.boot - .3 && t < T.nap1) { p.armL = [1.6, .1]; p.brow = 'up'; p.mouth = 'o'; p.look = [-.8, .3]; }
  if (t > T.nap1 - .6 && t < T.napkin + .3) { p.hold = 'napkin'; p.armR = [.8, .6]; }
  if (t > T.hum && t < T.stopHum + .1) { p.mouth = 'o'; p.eyes = 'happy'; }
  if (t > T.stopHum + .1 && t < LN(39).end + .2) { p.earL = .3; p.earR = -.3; p.eyes = 'wide'; p.look = [.2, .4]; }
  if (inLine(40, t, .1, .3)) { p.armR = [2.3, .3]; p.eyes = 'wide'; p.brow = 'up'; }
  if (t > T.roll0 - .2 && t < T.roll1 + .3) { p.armL = [1.2, .3]; p.armR = [1.2, .3]; walkLegs(p, t); }
  if (t > T.tip0 && t < T.tip1) { const q = Math.sin((t - T.tip0) * 7); p.armL = [1.3 + q * .3, .6]; p.armR = [1.0, .5]; p.look = [.6, .5]; }
  if (inLine(46, t) || inLine(47, t)) { p.look = [.6, .5]; if (t > T.tremble) { p.eyes = 'wide'; p.brow = 'up'; } }
  if (t > T.knee0 && t < T.knee1) { const q = Math.max(0, Math.sin((t - T.knee0) * 9)); p.armR = [.15 + q * .25, 1.5]; p.look = [0, .8]; if (t > LN(49).start) { p.armL = [.25, 1.4]; } }
  if (t > T.blow - .2 && t < T.teeth) { p.cheeks = 1; p.mouth = 'blow'; p.look = [.6, .6]; }
  if (t > T.teeth && t < T.thread) { p.eyes = 'wide'; p.mouth = 'grin'; p.brow = 'up'; }
  if (t > T.thread - .2 && t < T.turnKey) { p.hold = 'whiskerKey'; p.armR = [1.5, .5]; p.eyes = 'happy'; p.mouth = 'smile'; }
  if (t > T.up0 && t < T.landing + .2 && a.moving) walkLegs(p, t);
  if (t > T.turnKey - .3 && t < T.door1) { p.armL = [1.45, .1 + Math.sin(clamp(seg(t, T.turnKey, T.turnKey + 1.2)) * Math.PI) * .3]; p.look = [-1, 0]; p.eyes = 'happy'; }
  if (inLine(57, t) || inLine(58, t, 0, .3)) { p.eyes = 'happy'; p.mouth = 'grin'; p.look = [-1, .3]; }
  if (t > T.inside && t < T.inside + 1.0) walkLegs(p, t);
  if (t > T.sleep && t < T.dotOut0) { p.eyes = 'happy'; p.mouth = 'smile'; p.look = [-1, .4]; }
  if (t > T.dotOut0 && t < T.dotOut1) walkLegs(p, t);
  if (inLine(62, t)) { p.look = [1, -.2]; p.brow = 'up'; }
  if (inLine(63, t, 0, .3)) { p.armR = [1.3, .9]; p.eyes = 'happy'; p.mouth = 'smile'; }
  if (t > T.tied && t < MORNING) { p.look = [-.6, -1]; p.eyes = t > T.bed + 1.5 ? 'happy' : 'open'; p.mouth = 'smile'; }
  if (t > T.peek - .2 && t < LN(70).end + .3) { const c = ss(seg(t, T.peek - .2, T.peek + .4)) * (1 - ss(seg(t, LN(70).end - .2, LN(70).end + .3))); rot = -.85 * c; lift = .0075 * c; p.look = [.5, 1]; p.eyes = 'wide'; p.mouth = 'o'; }
  if (t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.cheer && t < T.wave) { p.armR = [2.4, .3]; p.armL = [2.4, .3]; }
  if (t > T.wave) { const q = Math.sin(t * 8); p.armR = [2.5, .3 + q * .3]; }
  if (a.moving && a.flat && !(t > T.hop0 && t < T.tray + .8) && !(t > T.roll0 - .2 && t < T.roll1 + .3)) walkLegs(p, t);
  return { k, x: a.x, y: a.y + lift + hopY, z: a.z, rot, pose: p };
}

const UPSTAIRS0 = LN(54).start - .1;
const KING_KEYS = [[0, .035, 0, Z.king], [LN(9).start + .3, .035, 0, Z.king], [LN(9).end, .0, 0, Z.king], [LN(12).start, .0, 0, Z.king], [LN(13).start + 1, .035, 0, Z.king], [T.roll1 + .3, .035, 0, Z.king], [T.roll1 + 1.3, -.02, 0, Z.king],
  [TM.a + 1.2, -.02, 0, Z.king], [TM.a + 1.21, .07, 0, Z.king], [DUR, .07, 0, Z.king]];
function kingState(t) {
  const a = along(t, KING_KEYS), p = { eyes: 'open', blink: blinkAt(t, 1.1), mouth: 'smile', brow: 'none', look: [-.4, 0], armL: [.3, .4], armR: [.3, .4], tailT: Math.floor(t * 5) / 5 * 1.6 };
  if (inLine(1, t) || inLine(3, t)) { p.mouth = 'o'; p.brow = 'up'; }
  if (inLine(9, t, 0, .4)) { p.brow = 'up'; p.mouth = 'flat'; p.look = [-1, .2]; p.head = .12; }
  if (inLine(31, t, 0, .3)) { p.eyes = 'open'; p.look = [-.4, -1]; p.brow = 'up'; p.mouth = 'flat'; }
  if (t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; p.armL = [2.2, .3]; p.armR = [2.2, .3]; }
  if (a.moving) walkLegs(p, t, 7);
  return { k: S1(t, .22), x: a.x, y: a.y, z: a.z, pose: p, vis: !(t > UPSTAIRS0 && t < MORNING + .7) };
}
const LOCK_KEYS = [[0, LOCK0[0], 0, LOCK0[1]], [LN(9).start + .4, LOCK0[0], 0, LOCK0[1]], [LN(9).end + .2, -.06, 0, LOCK0[1]], [LN(13).start, -.06, 0, LOCK0[1]], [LN(13).start + 1.1, LOCK0[0], 0, LOCK0[1]],
  [T.nap1 + 1.6, LOCK0[0], 0, LOCK0[1]], [T.nap1 + 2.6, -.112, 0, LOCK0[1]], [T.lockUp0 - .01, -.112, 0, LOCK0[1]], [T.lockUp0, .16, A.stairY(.16), .07], [LN(62).start - .4, .078, A.stairY(.078), .074, 'lin'], [T.tie, .062, F2, .086], [T.tied + .4, .062, F2, .086], [T.tied + 1.2, .088, A.stairY(.088), .074],
  [TM.a + 1.2, .088, A.stairY(.088), .074], [TM.a + 1.21, .125, 0, LOCK0[1]], [DUR, .125, 0, LOCK0[1]]];
function lockState(t) {
  const a = along(t, LOCK_KEYS), p = { eyes: 'open', blink: blinkAt(t, 2.3), mouth: 'smile', brow: 'none', look: [.3, 0], armL: [.2, .2], armR: [.2, .2], tailT: Math.floor(t * 5) / 5 * 1.9 };
  if (t < T.drop + .1 && t > CLOSE0) { p.armR = [1.0, .9]; p.hold = 'key'; p.look = [1, .3]; }
  if (t > T.drop && t < LN(3).end + .3) { p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'worried'; p.armR = [1.3, .2]; p.look = [.8, .6]; }
  if (inLine(9, t, 0, .4)) { p.look = [-1, .2]; p.brow = 'up'; }
  if (t > T.lockUp0 && t < MORNING && a.moving) walkLegs(p, t, 8);
  if (t > T.medal - .4 && t < T.favor + .5) { p.hold = 'medal'; p.armR = [1.0, 1.3]; p.look = [-1, 0]; p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t > T.tie - .2 && t < T.tied) { const q = Math.sin(t * 9); p.armL = [2.3 + q * .2, .4]; p.armR = [2.3 - q * .2, .4]; p.look = [-.5, -1]; }
  if (t > T.tied && t < MORNING) { p.eyes = 'happy'; }
  if (t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; p.armR = [2.2, .3]; }
  if (a.moving && !(t > T.lockUp0 && t < MORNING)) walkLegs(p, t, 8);
  return { k: S1(t, .22), x: a.x, y: a.y, z: a.z, pose: p, vis: !(t > UPSTAIRS0 && t < T.lockUp0) };
}
const GUARD0 = [.085, Z.guard], GUARD_B = [.085, Z.guard], GUARD_P = [.01, Z.guard], GUARD_C = [.03, Z.guard];
const GUARD_KEYS = [[0, ...[GUARD0[0], 0, GUARD0[1]]], [LN(9).start + .5, GUARD0[0], 0, GUARD0[1]], [LN(9).end + .3, GUARD_B[0], 0, GUARD_B[1]], [T.boot - 1.2, GUARD_B[0], 0, GUARD_B[1]], [T.boot - .1, GUARD_P[0], 0, GUARD_P[1]],
  [T.nap1 + .6, GUARD_P[0], 0, GUARD_P[1]], [T.nap1 + 1.6, GUARD_C[0], 0, GUARD_C[1]], [T.up0 + .5, GUARD_C[0], 0, GUARD_C[1]], [T.up0 + 1.5, .152, 0, GUARD_C[1]], [T.foot + .4, .152, 0, .072],
  ...stairKeys(T.foot + .45, T.landing + .1, .152, .072), [T.landing + .5, .05, F2, .0845],
  [T.fetch0, .05, F2, .0845], [T.fetch0 + .8, .115, A.stairY(.115), .072, 'lin'], [T.back - .8, .115, A.stairY(.115), .072], [T.back, .05, F2, .0845, 'lin'], [T.back + 1.0, .006, F2, .0975],
  [T.sleep + .8, .006, F2, .0975], [T.sleep + 1.6, SX0 - .002, F2, .0975, 'lin'], [T.sleep + 2.6, .16, A.stairY(.16), .0975, 'lin'],
  [MORNING + .7, .16, A.stairY(.16), .0975], [MORNING + .71, .1, 0, Z.guard], [DUR, .1, 0, Z.guard]];
function guardState(t) {
  const a = along(t, GUARD_KEYS), p = { eyes: 'open', blink: blinkAt(t, .4), mouth: 'smile', talk: guardTalk(t), brow: 'none', look: [-.3, 0], armL: [.15, .1], armR: [.15, .1], tailT: Math.floor(t * 5) / 5 * 1.5 };
  if (inLine(9, t, 0, .4)) { p.look = [-1, .2]; p.brow = 'up'; }
  if (t > T.kneel && t < LN(25).end + .3) { p.sit = 1; p.hold = 'magnifier'; p.armR = [1.25, .8]; p.look = [.6, .5]; p.lensCrumb = t > T.lens - .2 && t < T.lensOff; if (p.lensCrumb) { p.eyes = 'wide'; p.mouth = 'o'; } }
  if (t > T.boot - .5 && t < T.nap1 + .3) { p.kneeL = .7 * ss(seg(t, T.boot - .5, T.boot)); p.legL = .2; p.look = [-.6, .6]; if (t > T.boot + .3) { p.brow = 'up'; p.mouth = 'o'; p.kneeL = 0; } }
  if (inLine(53, t)) { p.eyes = 'wide'; p.look = [1, .3]; p.mouth = 'grin'; p.brow = 'up'; }
  if (t > T.turnKey - .3 && t < T.door1) { p.armL = [1.4, .2]; p.look = [-1, 0]; }
  if (t > T.back - .2 && t < T.sleep + .8) { p.hold = 'blanket'; p.holdL = 'pillow'; p.armR = [.9, .9]; p.armL = [.9, .9]; }
  if (inLine(60, t, .1, .3)) { p.brow = 'up'; p.eyes = 'open'; p.look = [.6, 0]; }
  if (t > T.sleep + .8 && t < MORNING) { p.eyes = 'happy'; }
  if (t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; p.armR = [2.2, .3]; }
  if (a.moving) walkLegs(p, t, 7.5);
  return { k: S1(t, .22), x: a.x, y: a.y, z: a.z, pose: p, vis: !(t > T.sleep + 2.65 && t < MORNING + .7) };
}
const GPA_KEYS = [[0, .135, 0, Z.gpa], [LN(13).end + .1, .135, 0, Z.gpa], [LN(14).start - .1, -.13, 0, Z.gpa, 'lin'], [T.nap1 + 2.3, -.13, 0, Z.gpa], [T.nap1 + 2.6, -.148, 0, Z.gpa, 'lin'], [TM.a + 1.2, -.148, 0, Z.gpa], [TM.a + 1.21, -.13, 0, Z.gpa], [DUR, -.13, 0, Z.gpa]];
function gpaState(t) {
  const a = along(t, GPA_KEYS), p = { eyes: 'open', blink: blinkAt(t, 3.1), mouth: 'smile', talk: gpaTalk(t), brow: 'none', look: [-.4, 0], armL: [.2, .3], armR: [.2, .3], tailT: Math.floor(t * 5) / 5 * 1.3 };
  if (inLine(9, t, 0, .4)) { p.look = [-1, .2]; p.brow = 'up'; }
  if (inLine(30, t, .1, .3)) { p.armR = [2.0, .4]; p.brow = 'up'; p.eyes = 'happy'; p.look = [-1, 0]; }
  if (inLine(31, t, 0, .2)) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (inLine(32, t, .1, .3)) { p.armR = [1.2, 1.2]; p.look = [-1, .2]; }
  if (t > T.knee1 - 2.6 && t < T.knee1) { const q = Math.max(0, Math.sin((t - T.knee0) * 9 + 1)); p.armR = [.15 + q * .25, 1.5]; p.look = [0, .8]; }
  if (t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; p.armL = [2.2, .3]; }
  if (a.moving) walkLegs(p, t, 7);
  return { k: S1(t, .22), x: a.x, y: a.y, z: a.z, pose: p, vis: !(t > UPSTAIRS0 && t < MORNING + .7) };
}
const BABY_CRIB = [CRIBX + .012, F2, .067], BABY_HORSE = [-.07, F2, .092], BABY_HALL = [.0, 0, Z.baby];
function babyState(t) {
  let pos = BABY_CRIB;
  if (t > T.door0 && t < MORNING + .7) pos = BABY_HORSE;
  if (t > MORNING + .7) pos = BABY_HALL;
  const p = { eyes: 'open', blink: blinkAt(t, .7), mouth: 'worried', brow: 'worried', look: [.3, 0], armL: [.6, .4], armR: [.6, .4], tailT: Math.floor(t * 5) / 5 * 2.6 };
  if (t > T.inside && t < T.sleep) { const q = Math.sin(t * 2.2); p.armL = [1.3 + q * .2, .3]; p.armR = [1.3 + q * .2, .3]; p.mouth = 'smile'; p.brow = 'none'; p.look = [-1, 0]; }
  if (t > T.sleep && t < MORNING) { p.sit = 1; p.eyes = 'closed'; p.mouth = 'smile'; p.brow = 'none'; p.hold = 'blanket'; p.armR = [.7, 1.2]; p.armL = [.7, 1.2]; }
  if (t > MORNING) { p.mouth = 'smile'; p.brow = 'none'; }
  if (t > T.point - .2 && t < LN(71).end) { p.armL = [1.0, -.2]; p.eyes = 'wide'; p.look = [-1, 1]; p.mouth = 'o'; }
  if (inLine(71, t, 0, .3) || t > T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; }
  return { k: S1(t, .2), x: pos[0], y: pos[1], z: pos[2], pose: p };
}
/* the rocking horse: rocks fast and goes green while the lullaby races; slows with the tune; sleeps with a pillow */
function horseRock(t) { const fast = t < T.door0 ? 1 : 1 - ss(seg(t, T.door0, T.door1)); const amp = .1 + .12 * fast, w = 2.5 + 5 * fast; return t > T.sleep + .5 && t < MORNING ? 0 : Math.sin(t * w) * amp * (t > T.inside ? .6 : 1); }
function horseState(t) {
  const p = { eyes: 'open', blink: blinkAt(t, 2.0), mouth: 'smile', sick: 0 };
  if (t < T.door0) { p.eyes = 'swirl'; p.mouth = 'wavy'; p.sick = 1; }
  if (t > T.door0 && t < T.sleep) { p.eyes = 'sleepy'; p.mouth = 'flat'; p.sick = 1 - ss(seg(t, T.door0, T.door1)); }
  if (t > T.sleep && t < MORNING) { p.eyes = 'closed'; p.mouth = 'smile'; p.pillow = t > T.sleep + .4; p.zz = true; }
  return { k: S1(t, .2), x: HORSEX, y: F2, z: HORSEZ, rot: horseRock(t), pose: p };
}
/* the clockwork moon turns (winding the lullaby); fast, racing, then slowing to one long sleepy note */
function moonSpin(t) { const sp = t < T.door0 ? 5 + 4 * ss(seg(t, 0, T.notes0)) : 9 * (1 - ss(seg(t, T.door0, T.door1))) + .15; return sp; }
const MOON_ANG = (() => { const N = Math.ceil(DUR * 30) + 2, a = new Float32Array(N); let s = 0; for (let i = 0; i < N; i++) { a[i] = s; s += moonSpin(i / 30) / 30; } return t => a[Math.max(0, Math.min(N - 1, Math.round(t * 30)))]; })();

// ================= camera =================
function fit(x, yb, yt, z, o = {}) { const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .13, ty = yb - .2 * h + h / 2 + PG; return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3]; }
const push = (k, f) => { const [px, py, pz, tx, ty, tz, fov, ap] = k; return [tx + (px - tx) * f, ty + (py - ty) * f, tz + (pz - tz) * f, tx, ty, tz, fov, ap]; };
const SHOTS = [];
const shot = (t, k, f = .95, glide = 0) => SHOTS.push({ t, glide, plain: !glide, src: k, keys: [[t, k], [null, push(k, f)]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys, book: true });
const shotM = (t, keys) => SHOTS.push({ t, glide: 0, keys, move: true });
const PREV = ['prev'];
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];
const HALL = fit(-.01, -.004, .1, .2, { aper: 2.1, e: .25 });
const NURS = fit(-.1, F2 - .002, F2 + .085, .08, { aper: 2.2 });
const HORSE_SH = fit(HORSEX + .01, F2 - .002, F2 + .06, HORSEZ, { aper: 2.4 });
const LANDING = fit(.03, F2 - .002, F2 + .075, .088, { aper: 2.3 });
const DOOR_SH = fit(.016, F2 - .002, F2 + .072, .088, { aper: 2.3 });
const STAIRS = fit(.13, -.004, .135, .07, { aper: 2.1 });
const TRAY_SH = fit(-.04, -.003, .073, .17, { aper: 2.3 });
const TRAY_CU = fit(-.04, -.006, .068, .17, { aper: 2.5 });
const CARPET_SH = fit(-.13, -.004, .07, .215, { aper: 2.3, e: .28 });
const DOTCU = (x, z) => fit(x, -.003, .074, z, { aper: 2.4, e: .25 });
const GUARD_SH = fit(.075, -.003, .088, Z.guard, { aper: 2.3, e: .22 });
const RUG_SH = fit(.0, -.003, .055, .225, { aper: 2.4, e: .28 });
const PUDDLE_SH = fit(-.01, -.003, .078, .2, { aper: 2.3, e: .22 });
const TRAIN_SH = fit(-.04, -.003, .062, .2, { aper: 2.4, e: .25 });
const TRACK_SH = fit(.07, -.003, .072, .17, { aper: 2.3 });
const CUSH_SH = fit(.085, -.004, .08, .218, { aper: 2.3, e: .28 });
// 1 — the cold open: the clockwork moon racing upstairs, then down the stairs to Princess Dot listening
shot(0, NURS, .97);
shot(WD(0, 'nobody') - .1, HALL, .97);
shotK(CLOSE0 - .2, [[CLOSE0 - .2, fit(-.01, -.02, .3, .16, { aper: 2.1 })], [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]], [OPEN1 + .2, OVER]], .1);
shot(OPEN1 + .2, HALL, .97, 1.4);
shot(LN(1).start - .05, fit(-.08, -.003, .07, .2, { aper: 2.3 }), .96);
shot(LN(2).start - .1, TRAY_CU, .97);
shot(LN(3).start - .05, HALL, .97);
/* "Behind the locked nursery door…": up the stairs to the nursery */
shot(LN(4).start - .05, NURS, .97);
shot(LN(5).start - .05, HORSE_SH, .96);
shot(LN(6).start - .05, DOTCU(-.02, Z.dot), .96);
shot(LN(7).start - .05, fit(-.005, -.003, .088, Z.dot, { aper: 2.4, e: .25 }), .97);
// 2 — one slipper, three sounds
shot(LN(8).start - .05, HALL, .97);
shot(LN(9).start - .05, HALL, .98);
shot(LN(10).start - .05, CARPET_SH, .96);
shot(LN(11).start - .05, fit(-.13, -.004, .07, .2, { aper: 2.3, e: .28 }), .97);
shot(LN(12).start - .05, TRAY_SH, .96);
shot(LN(13).start - .05, TRAY_SH, .98);
// 3 — the scratched spoon
shot(LN(14).start - .05, TRAY_CU, .97);
shot(LN(16).start - .05, TRAY_CU, .98);
shot(LN(17).start - .05, DOTCU(DOT_TRAY[0], DOT_TRAY[1]), .96);
shot(LN(19).start - .05, TRAY_SH, .97);
shot(LN(20).start - .05, HALL, .98);
shot(LN(22).start - .05, TRAY_SH, .97);
shot(LN(23).start - .05, TRACK_SH, .97);
// 4 — down at floor height
shot(LN(24).start - .05, GUARD_SH, .96);
shot(LN(25).end + .05, RUG_SH, .97);
shot(LN(30).start - .05, HALL, .98);
shot(LN(33).start - .05, DOTCU(DOT_RUG[0], DOT_RUG[1]), .97);
shot(LN(34).start - .05, PUDDLE_SH, .97);
shot(LN(36).start - .05, HALL, .98);
// 5 — a jingle on the train
shot(LN(37).start - .05, HALL, .98);
shot(LN(38).start - .05, DOTCU(DOT_NAP[0], DOT_NAP[1]), .97);
shot(LN(39).start - .05, TRAIN_SH, .97);
shot(LN(40).start - .05, fit(DOT_NAP[0] - .03, -.003, .088, DOT_NAP[1], { aper: 2.4, e: .25 }), 1);
shot(LN(41).start - .05, TRAIN_SH, .96);
/* "So Dot rolled the wagon beside a dark velvet cushion": the camera goes with her */
shot(LN(43).start - .05, HALL, .98);
shot(LN(44).start - .05, CUSH_SH, 1);
// 6 — the hill with teeth
shot(LN(46).start - .05, CUSH_SH, 1);
shot(LN(48).start - .05, CUSH_SH, 1);
shot(LN(51).start - .05, CUSH_SH, 1);
shot(LN(53).start - .05, CUSH_SH, 1);
// 7 — one long sleepy note: up the stairs with the key
shotM(LN(54).start - .05, [[LN(54).start - .05, STAIRS], [T.foot + .3, STAIRS], [T.landing - .1, LANDING], [null, LANDING]]);
shot(LN(55).start - .05, DOOR_SH, .97);
shot(LN(57).start - .05, NURS, .97);
shot(LN(60).start - .05, fit(-.01, F2 - .002, F2 + .08, .095, { aper: 2.3 }), .97);
shot(LN(61).start - .05, NURS, .98);
// 8 — a red ribbon (evening, then bedtime, on the landing)
shot(LN(62).start - .05, LANDING, .97);
shot(LN(64).start - .05, fit(.035, F2 - .002, F2 + .08, .088, { aper: 2.3 }), .97);
shot(LN(65).start - .05, LANDING, .96);
// 9 — the smallest listener (the next morning, after the page turn)
shot(TM.a + .25, OVER, .99, 1.5);
shot(TM.b + .3, HALL, .98, 1.5);
shot(LN(68).start - .05, TRAY_SH, .97);
shot(LN(69).start - .05, fit(-.03, -.003, .07, .22, { aper: 2.4, e: .22 }), .97);
shot(LN(70).start - .05, fit(-.06, -.003, .064, .215, { aper: 2.5, e: .22 }), .97);
shot(LN(71).start - .05, fit(.0, -.003, .06, Z.baby, { aper: 2.5, e: .22 }), .97);
shot(LN(72).start - .05, HALL, .98);
shotK(END0 - .2, [[END0 - .2, fit(-.01, -.02, .3, .16, { aper: 2.1 })], [SHUT2a, fit(.0, 0, .2, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .6);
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
const GREEN = { ribbon: '#7a3ad0' };
const chap = (n, title, o = {}) => ({ t0: SEC(n) - .9, t1: SEC(n) + 2.4, rib: `Chapter ${n}`, title, big: 74, ...o });
const join = (after, n, title, rib = 'Join in!') => ({ t0: LN(after).end + .1, t1: SEC(n) - 1.2, rib, title, big: 64, col: '#ffb347', ...GREEN });
const SIGNS = [
  { t0: LN(0).start + .2, t1: WD(0, 'nobody') - .6, rib: 'Look!', title: 'Where did the key go?', big: 70, col: '#ffd84f', ...GREEN },
  { ...chap(1, 'The Key That Went Ting'), t0: OPEN0 + .2, t1: LN(1).start - .6 },
  { ...chap(2, 'One Slipper, Three Sounds'), t1: SEC(2) + 2.2 },
  { ...join(13, 3, 'Tap cloth, wood, a spoon!', 'Try it!'), x: 960 },
  { ...chap(3, 'The Scratched Spoon'), t0: SEC(3) - .05, x: 960 },
  join(23, 4, 'Trace the milk trail!', 'Look!'),
  { ...chap(4, 'Down at Floor Height'), t0: SEC(4) - .05 },
  join(36, 5, 'Eyes down to the floor!', 'Try it!'),
  { ...chap(5, 'A Jingle on the Train'), t0: SEC(5) - .05 },
  join(45, 6, 'Tap fast… freeze!', 'Join in!'),
  { ...chap(6, 'The Hill with Teeth'), t0: SEC(6) - .05 },
  { ...chap(7, 'One Long Sleepy Note'), t0: SEC(7) + .3, t1: SEC(7) + 2.6, x: 720 },
  join(61, 8, 'Turn the key slowly!', 'Try it!'),
  { ...chap(8, 'A Red Ribbon'), t0: SEC(8) - .05 },
  { ...chap(9, 'The Smallest Listener'), t0: SEC(9) - .05 },
  { t0: LN(71).end + .1, t1: LN(72).start - .5, rib: 'Join in!', title: 'Tell the key’s journey!', big: 64, col: '#ffb347', ...GREEN, x: 760 },
];
const ACTIONS = [
  { t0: T.ting, text: 'Ting!', p: [1300, 300], col: ['#e8f4ff', '#7ab8ff'], d: 1.1, size: 110 },
  { t0: T.carpet, text: 'pff', p: [1250, 300], col: ['#ffe2e8', '#ff7a9a'], d: .9, size: 80, rays: false },
  { t0: T.step, text: 'tok', p: [1250, 300], col: ['#ffe2a8', '#c8823e'], d: .9, size: 80, rays: false },
  { t0: T.tray, text: 'ting!', p: [1300, 280], col: ['#e8f4ff', '#7ab8ff'], d: 1.0, size: 90 },
  { t0: T.jingle, text: 'jingle!', p: [1350, 300], col: ['#fff35a', '#ffb02e'], d: 1.2, size: 100 },
  { t0: T.turnKey + .3, text: 'click!', p: [1350, 280], col: ['#fff35a', '#ffb02e'], d: 1.0, size: 90 },
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(0.05, 'musicbox', { d: CLOSE0 - .4, bpm0: 170, bpm1: 210 });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.4 });
{ let n = 0; for (const r of POPS) for (const [rise] of SEG[1]) if (rise > 0 && n++ % 2 === 0) ev(rise + r.d + .1, 'pop'); }
ev(T.drop, 'swish'); ev(T.ting, 'tink'); ev(T.ting + .22, 'plip'); ev(T.soft, 'puff');
ev(LN(4).start, 'musicbox', { d: LN(5).end - LN(4).start + .3, bpm0: 200, bpm1: 280 }); ev(LN(5).start, 'creak', { d: 1.4 });
ev(T.crouch0 + .2, 'swish'); ev(T.slip, 'swish');
for (let t = T.hop0; t < LN(12).start + .3; t += .9) ev(t, 'hop');
ev(T.carpet, 'pat'); ev(T.step, 'woodtap'); ev(T.tray, 'tink');
T.cup.forEach(tt => ev(tt, 'clack')); ev(T.spoon, 'sparkle', { d: .8 }); ev(T.milk, 'plip'); ev(T.bounced, 'boing');
ev(T.sit, 'land'); ev(T.kneel, 'stomp'); ev(T.lens, 'boing'); ev(T.lensOff, 'swish'); ev(T.lie0, 'land'); ev(T.glint, 'sparkle', { d: 1.0 }); ev(T.pull, 'swish');
ev(T.sleeve, 'swish'); ev(T.boot, 'stomp'); ev(T.napkin, 'swish');
ev(T.notes0, 'musicbox', { d: 2.6, bpm0: 260, bpm1: 300 }); ev(T.jingle, 'jingle'); ev(T.jingle - .3, 'musicdip', { d: 1.4 });
for (let t = T.ting; t < T.trainStop; t += 1.1) ev(t, 'patter');
ev(T.trainStop - .4, 'roll', { d: .6 }); ev(T.roll0, 'roll', { d: T.roll1 - T.roll0 });
for (let t = T.tip0; t < T.tip1; t += .6) ev(t, 'puff');
ev(T.jiggle, 'clack'); ev(T.tremble, 'jingle');
for (let k = 0; k < 4; k++) ev(T.knee0 + .2 + k * .35, 'pat');
for (let k = 0; k < 4; k++) ev(LN(49).start + 1.3 + k * .35, 'tap');
ev(T.blow, 'puff'); ev(T.blow + .3, 'puff'); ev(T.teeth, 'sparkle', { d: 1.2 }); ev(T.thread, 'tink');
for (let t = T.foot + .1; t < T.landing - .3; t += .3) ev(t, 'woodstep');
ev(T.turnKey + .3, 'tink'); ev(T.turnKey + .5, 'clack');
ev(LN(56).start, 'musicbox', { d: LN(56).end - LN(56).start + 1.2, bpm0: 260, bpm1: 50 }); ev(T.door0 + .4, 'door'); ev(LN(56).start - .2, 'musicdip', { d: LN(56).end - LN(56).start + 1.4 });
ev(T.back, 'swish'); ev(T.sleep + .3, 'sparkle', { d: 1.0 });
for (let t = T.lockUp0 + .1; t < LN(62).start + .6; t += .3) ev(t, 'woodstep');
ev(T.medal, 'tink'); ev(T.tie, 'swish'); ev(T.tied, 'sparkle', { d: 1.0 });
ev(TM.a, 'fold', { d: .5 }); ev(TM.a + .45, 'page', { d: TM.b - TM.a - .7 }); ev(MORNING, 'tweet'); ev(MORNING + .4, 'sparkle', { d: 1.6 });
ev(T.spoonSlip, 'tink'); ev(T.spoonSlip + .5, 'plip'); ev(T.point, 'boing'); ev(T.peek + .6, 'sparkle', { d: 1.0 });
ev(T.cheer, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(73, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
PUFFS.push([SHUT, 0, .03, .15, 2.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.soft, 0, .012, .2, .5], [T.blow, KEYCUSH[0], .02, KEYCUSH[2] + .002, .9], [T.blow + .3, KEYCUSH[0] + .006, .02, KEYCUSH[2] + .002, .7], [SHUT2, 0, .004, .29, 1.6]);
for (let t = T.tip0, k = 0; t < T.tip1; t += .6, k++) PUFFS.push([t, KEYCUSH[0] - .004 + (k % 3) * .004, .02, KEYCUSH[2] + .002, .45]);
SPARK.push([T.glint, .055, .004, .236, .9], [T.teeth, KEYCUSH[0], KEYCUSH[1], KEYCUSH[2] + .003, 1.2], [T.tremble, KEYCUSH[0] + .006, .02, KEYCUSH[2] + .002, .7], [T.turnKey + .4, KEYHOLE[0], KEYHOLE[1], KEYHOLE[2] + .01, 1], [T.tied, HOOK[0], HOOK[1] - .008, HOOK[2] + .006, 1.1],
  [MORNING + .4, 0, .06, .2, 1.4], [T.peek + .6, -.05, .006, .2, 1.0], [T.spoon, SPOON_HIT[0], SPOON_HIT[1], SPOON_HIT[2] + .002, .8], [WD(73, 'subscribe'), 0, .05, .2, 1.4]);
NOTES.push([0.2, MBX, F2 + .04, .07, 8], [LN(4).start, MBX, F2 + .04, .07, 6], [T.notes0, .1, .1, .09, 3], [T.hum, DOT_NAP[0], .055, DOT_NAP[1] + .005, 2], [LN(56).start, MBX, F2 + .04, .07, 4]);

// ================= render =================
/* the memory cloud goes on the side away from Dot (it covered her at first) */
let MEMSIDE = null; const MEMAT = () => { if (MEMSIDE) return MEMSIDE; const cr = charRects(); let best = 1e12; for (const c of [[1600, 260], [480, 270], [960, 250], [1340, 330], [580, 350]]) { const r = [c[0] - 240, c[1] - 150, c[0] + 240, c[1] + 150]; const v = cr.reduce((s2, q) => s2 + inter(r, q.whole), 0); if (v < best) { best = v; MEMSIDE = c; } } return MEMSIDE; };
const evening = t => t > MORNING ? 0 : ss(seg(t, T.eve, T.eve + 1.6)), night = t => t > MORNING ? 0 : ss(seg(t, T.bed - .3, T.bed + 1.5));
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const morning = t > MORNING, trn = turningAt(t), SKYT = { 1: TEX.sky, 2: TEX.morning }, GRT = { 1: TEX.ground, 2: TEX.ground2 }, spn = morning ? 2 : 1;
  book.groundMat.map = GRT[spn]; book.backMat.map = trn ? SKYT[trn.from] : SKYT[spn]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (trn) { const lf = book.leafFront.material, lb = book.leafBack.material; lf.map = lf.emissiveMap = GRT[trn.from]; lb.map = lb.emissiveMap = SKYT[trn.to]; lf.needsUpdate = lb.needsUpdate = true; book.setLeaf(eio(seg(t, trn.a + .45, trn.b - .3))); }
  else book.setLeaf(0);
  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) { let k = popK(r, t); if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); } r.g.visible = k > .002; if (!r.g.visible) continue; r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k); if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k; }
  const kS = S1(t, .12), kp = kS > .01, up = m => { m.rotation.x = -(Math.PI / 2) * (1 - kS); m.scale.setScalar(Math.max(.01, kS)); };
  const kU = S1(t, .07), upU = m => { m.rotation.x = -(Math.PI / 2) * (1 - kU); m.scale.setScalar(Math.max(.01, kU)); };
  // upstairs: the door (hinge left, swings open), the clockwork moon + its winding key, the key in the lock, the hook + ribbon key
  { const op = ss(seg(t, T.door0, T.door1)); doorM.visible = kU > .01; doorM.position.set(A.stageX(A.DOOR_U) - .013, F2, PALZ + .0025); upU(doorM); doorM.scale.x = Math.max(.01, kU) * (1 - .82 * op); }
  moonM.visible = kU > .01; moonM.position.set(MBX, F2 + .033, .0645); upU(moonM); moonM.rotation.z = -MOON_ANG(t);
  windM.visible = kU > .01; windM.position.set(MBX + .017, F2 + .012, .0655); upU(windM); windM.rotation.z = MOON_ANG(t) * 1.3;
  hookM.visible = kU > .01 && t > T.tie - .5; hookM.position.set(HOOK[0], HOOK[1], PALZ + .0018); upU(hookM);
  keyRibM.visible = kU > .01 && t > T.tie + .5; keyRibM.position.set(HOOK[0], HOOK[1] - .004, HOOK[2]); upU(keyRibM); keyRibM.rotation.z = Math.sin(t * 1.6) * .12;
  // the hall: cups, spoon, milk, puddle, napkin, cushion flour hill
  T.cup.forEach((tt, i) => { const m = cups[i]; m.visible = kp; const r = ss(seg(t, tt, tt + .3)), dn = i < 2 ? ss(seg(t, tt + .35, tt + .6)) : 0, aside = i === 2 ? ss(seg(t, tt + .3, tt + .8)) : 0;
    m.position.set(TEAX - .016 + i * .011 + aside * .03, TRAYY - .001 + (r - dn) * .012, TEAZ - .001 - i * .0006); up(m); });
  spoonM.visible = kp && t < T.spoonSlip + .1; spoonM.position.set(SPOON_HIT[0] - .003, TRAYY + .0005, TEAZ - .0035); up(spoonM);
  milkM.visible = kp && t > T.ting + .2 && !morning; milkM.position.set(TEAX + .02, TRAYY - .006, TEAZ + .0008); up(milkM); milkM.scale.x = Math.max(.01, kS) * ss(seg(t, T.ting + .2, T.ting + .6));
  puddleM.visible = kp && t > T.ting + .4 && !morning; puddleM.position.set(-.005, 0, .18); up(puddleM);
  napM.visible = kp && t > T.napkin && !morning; napM.position.set(-.005, 0, .1806); up(napM); napM.scale.setScalar(Math.max(.01, kS * back(seg(t, T.napkin, T.napkin + .4), 1.6)));
  { const g = ss(seg(t, T.tip0, T.tip1)) * (1 - .75 * ss(seg(t, T.blow, T.blow + .6))) * (t < T.thread ? 1 : 0); hillM.visible = kp && g > .02; hillM.position.set(KEYCUSH[0], KEYCUSH[1] - .001, KEYCUSH[2] + .0009); hillM.rotation.x = -(Math.PI / 2) * (1 - kS); hillM.scale.set(Math.max(.01, kS), Math.max(.01, kS * g), 1); }
  // the toy train
  { const th = trainTh(t), [ex, ez] = trackAt(th), [wx0, wz0] = trackAt(th - WAGDT), back2 = Math.sin(th) < 0, under = (x, z) => back2 && x > .035 && x < .175;
    const dir = Math.sin(th) >= 0 ? 1 : -1;
    engineM.visible = kp && !under(ex, ez); engineM.position.set(ex, 0, ez); up(engineM); engineM.scale.x *= dir;
    const w = wagonPos(t), wagM = t < T.tip1 ? wagonM : wagonEM, othM = wagM === wagonM ? wagonEM : wagonM;
    othM.visible = false; wagM.visible = kp && !(t < T.roll0 && under(wx0, wz0)); wagM.position.set(w[0], w[1], w[2]); if (w[1] > .05) upU(wagM); else up(wagM);
    if (t < T.roll0) wagM.scale.x *= dir; if (t > T.jiggle && t < T.jiggle + .5) wagM.rotation.z = Math.sin((t - T.jiggle) * 40) * .06; else wagM.rotation.z = 0; }
  // the key
  { const kpos = keyPos(t); keyM.visible = kp && !!kpos; if (kpos) { keyM.position.set(kpos.x, kpos.y, kpos.z); keyM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, kpos.r); keyM.scale.setScalar(Math.max(.01, kS)); }
    if (t > T.turnKey - .1 && t < T.tie) { keyM.visible = kU > .01; keyM.position.set(...KEYHOLE); keyM.rotation.set(0, 0, Math.PI + ss(seg(t, T.turnKey, T.turnKey + .8)) * Math.PI / 2); keyM.scale.setScalar(Math.max(.01, kU)); } }
  // the morning spoon
  if (morning) { const k = eio(seg(t, T.spoonSlip, T.spoonSlip + .9)); spoonM.visible = kp; spoonM.position.set(lerp(SPOON_HIT[0], -.05, k), lerp(TRAYY, .002, Math.min(1, k * 1.6)), lerp(TEAZ - .0035, .1885, k)); spoonM.rotation.z = k * 2.5; }
  // characters
  const st = { dot: dotState(t), king: kingState(t), lock: lockState(t), guard: guardState(t), gpa: gpaState(t), baby: babyState(t) };
  const order = [[dot, st.dot], [king, st.king], [lock, st.lock], [guard, st.guard], [gpa, st.gpa], [baby, st.baby]];
  order.forEach(([c, s], i) => { const k = s.y > .05 ? Math.min(s.k, kU) : s.k; c.root.visible = k > .002 && s.vis !== false; if (!c.root.visible) { shadows[i].visible = false; return; }
    c.pose(s.pose); c.root.position.set(s.x, s.y, s.z); c.root.rotation.set(-(Math.PI / 2) * (1 - k), 0, s.rot || 0);
    shadows[i].visible = (s.rot || 0) === 0 && Math.abs(s.y - (s.y > .05 ? F2 : 0)) < .002; shadows[i].position.set(s.x, s.y + .0004, s.z + .002); shadows[i].scale.setScalar(k); });
  const hs = horseState(t); horse.root.visible = hs.k > .002; if (horse.root.visible) { horse.pose(hs.pose); horse.root.position.set(hs.x, hs.y, hs.z); horse.root.rotation.set(-(Math.PI / 2) * (1 - hs.k), 0, hs.rot); }
  // lights: day → evening → night → morning
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2), ev1 = evening(t), ng = night(t);
  const sc = new THREE.Color(morning ? '#ffe2c0' : '#fff3e0').lerp(new THREE.Color('#ffb070'), ev1 * .8).lerp(new THREE.Color('#9fb4ff'), ng * .7);
  sun2.color.copy(sc); sun2.intensity = (2.6 - ev1 * .5 - ng * 1.0) * open + .25; sun2.position.set(morning ? -.5 : -.35, morning ? .4 : .6 - ev1 * .2, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(morning ? '#ffd8c0' : '#cfe6ff'); hemi.intensity = (.2 + .5 * open) * (1 - ng * .3);
  scene.environmentIntensity = (.42 * (1 - open) + .35 * open) * (1 - ng * .25); scene.backgroundIntensity = .3;
  // camera
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;
  post.vig.uniforms.warm.value = morning ? .16 : .1 + ev1 * .08; post.vig.uniforms.amt.value = .3 + ng * .12; post.bloom.strength = .1;
  /* QA speed-up (Story 14): the QA only reads positions, card pixels and text boxes, so it skips particles and the full
     picture draw (shadows, depth of field, bloom); renders and stills always draw everything */
  if (!QAFAST) for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); if (!QAFAST) post.composer.render();
  // overlay anchors (screen space, 1920x1080)
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  if (dot.root.visible) an.DOT = face(dot, A.mouseFace(st.dot.pose), A.MOUSE_PTS.r);
  if (gpa.root.visible) an.GRANDFATHER = face(gpa, A.mouseFace(st.gpa.pose), A.MOUSE_PTS.r);
  if (guard.root.visible) an.GUARD = face(guard, A.mouseFace(st.guard.pose), A.MOUSE_PTS.r);
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, { TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t, chars: charRects(),
    memory: [{ t0: LN(20).start + .1, t1: LN(21).end + .05, at: (t > LN(20).start - .2 && t < LN(21).end + .5) ? MEMAT() : [1340, 330], img: memChase, s: .7, puffs: [[-300, 200, 16], [-250, 150, 24]] }],
    rings: null, sub: { t0: WD(73, 'subscribe') - .1, y: 870 } });
};
const PARTS = new Map([...MICE.map(c => [c, [[170, 95, 730, 990]]]), [horse, [[80, 60, 980, 880]]]]);
const NAMES = new Map([[dot, 'Dot'], [king, 'King'], [lock, 'Locksmith'], [guard, 'Guard'], [gpa, 'Grandfather'], [baby, 'Baby'], [horse, 'Rocking horse']]);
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
const SPKNAME = { DOT: 'Dot', GRANDFATHER: 'Grandfather', GUARD: 'Guard' };
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);
/* moving cards checked for z-fighting (same depth + overlapping on screen = flickering streaks) */
const ZQA = [...[...NAMES].map(([c, n]) => [n, c.root]), ['door', doorM], ['moon', moonM], ['wind key', windM], ['key', keyM], ['ribbon key', keyRibM], ['hook', hookM],
  ...cups.map((c, i) => [`cup ${i + 1}`, c]), ['spoon', spoonM], ['milk', milkM], ['puddle', puddleM], ['napkin', napM], ['engine', engineM], ['wagon', wagonM], ['empty wagon', wagonEM], ['flour hill', hillM],
  ...POPS.map((r, i) => [`pop#${i}`, r.g])];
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
    /* Story 14: whoever is speaking must be fully in frame, and a held shot is never empty (keepOnPage's fallback once framed only the wall) */
    if (!gliding && !bookT) { for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && t >= l.start && t <= l.end) { const nm = SPKNAME[l.speaker], c = cr.find(q => q.who === nm); const vis = c ? inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) : 0; if (vis < .97) issues.push([+t.toFixed(2), `SPEAKER OFF SCREEN ${nm}`]); }
      if (t > OPEN1 + 1 && t < END0 && !cr.some(c => inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) > .9)) issues.push([+t.toFixed(2), 'EMPTY FRAME (no character fully in)']); }
    if (!ROOMOK.some(([a, b]) => t >= a && t < b)) { const C = camAt(t), off = offPage([C.pos.x, C.pos.y, C.pos.z, C.tgt.x, C.tgt.y, C.tgt.z, C.fov], .003); if (off > 0) issues.push([+t.toFixed(2), `ROOM VISIBLE (${(off * 1000).toFixed(1)} mm past the page, shot ${shotIndex(t)})`]); }
    { const zs = ZQA.filter(([, o]) => o.visible && (!o.parent || o.parent.visible !== false)).map(([nm, o]) => ({ nm, z: o.position.z, r: screenBox(o) })).filter(q => q.r);
      for (let i = 0; i < zs.length; i++) for (let j = i + 1; j < zs.length; j++) if (Math.abs(zs[i].z - zs[j].z) < .0004 && inter(zs[i].r, zs[j].r) > 0 && !(/wagon/.test(zs[i].nm + zs[j].nm) && /engine/.test(zs[i].nm + zs[j].nm))) issues.push([+t.toFixed(2), `Z-FIGHT ${zs[i].nm} / ${zs[j].nm} (z ${zs[i].z.toFixed(4)})`]); }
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
    const a = POPS[i], c = POPS[j]; if (Math.abs(a.z - c.z) > .0004) continue;
    const ax0 = a.g.position.x + a.box[0], ax1 = a.g.position.x + a.box[2], cx0 = c.g.position.x + c.box[0], cx1 = c.g.position.x + c.box[2];
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT pop#${i} x=${a.g.position.x.toFixed(3)} and pop#${j} x=${c.g.position.x.toFixed(3)} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { TEX, POPS, post, T, SEG, DUR, shots: () => SHOTS.map((s, i) => ({ i, t: +s.t.toFixed(2), move: !!s.move, keys: s.keys.map(([t, k]) => [+t.toFixed(2), ...k.map(v => +v.toFixed(3))]) })), chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })) };
// ================= auto-framing (same as Stories 12-13) =================
const STATES = [[dot, dotState], [king, kingState], [lock, lockState], [guard, guardState], [gpa, gpaState], [baby, babyState], [horse, horseState]];
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const W3 = (x, y, z) => S.localToWorld(new THREE.Vector3(x, y, z));
  /* a character's corner in stage space, with its card rotation (lying flat, peeking, rocking) */
  const cornerOf = (card, st, px, py) => { const sc = card.hm / card.ch, lx = (px - card.ax * card.cw) * sc, ly = (card.ay * card.ch - py) * sc, r = st.rot || 0; return W3(st.x + lx * Math.cos(r) - ly * Math.sin(r), (st.y || 0) + lx * Math.sin(r) + ly * Math.cos(r), st.z); };
  const boxes = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0]; out.push([[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)));
    }
    return out;
  };
  /* for keepOnPage: each character's body box (must be fully in) and its whole card (must be fully out), plus this film's key props */
  const lbox = g => { const ge = g.geometry || g.children[0].geometry; ge.computeBoundingBox(); return ge.boundingBox; };
  const PROPB = { engine: lbox(engineM), wagon: lbox(wagonM), hill: lbox(hillM), key: lbox(keyRibM), cups: lbox(cups[0]) };
  const propPts = (b, x, y, z) => [W3(x + b.min.x, y + b.min.y, z), W3(x + b.max.x, y + b.min.y, z), W3(x + b.min.x, y + b.max.y, z), W3(x + b.max.x, y + b.max.y, z)];
  const items = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0];
      out.push({ pts: [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)), card: [[0, 0], [card.cw, 0], [0, card.ch], [card.cw, card.ch]].map(([px, py]) => cornerOf(card, st, px, py)) });
    }
    { const [ex, ez] = trackAt(trainTh(t)); if (!(Math.sin(trainTh(t)) < 0 && ex > .035 && ex < .175)) { const p = propPts(PROPB.engine, ex, 0, ez); out.push({ pts: p, card: p, prop: 1 }); } }
    { const w = wagonPos(t); if (t > T.roll0 || Math.sin(trainTh(t) - WAGDT) >= 0) { const p = propPts(PROPB.wagon, w[0], w[1], w[2]); out.push({ pts: p, card: p, prop: 1 }); } }
    if (t > T.tip0 && t < T.thread) { const p = propPts(PROPB.hill, KEYCUSH[0], KEYCUSH[1], KEYCUSH[2]); out.push({ pts: p, card: p, prop: 1 }); }
    if (t > T.tie && t < MORNING) { const p = propPts(PROPB.key, HOOK[0], HOOK[1] - .004, HOOK[2]); out.push({ pts: p, card: p, prop: 1 }); }
    if (t > T.cup[0] - 1 && t < T.spoon + 3) { const p = propPts(PROPB.cups, TEAX - .016, TRAYY, TEAZ); const q = propPts(PROPB.cups, TEAX + .024, TRAYY, TEAZ); out.push({ pts: [p[0], q[1], p[2], q[3]], card: [p[0], q[1], p[2], q[3]], prop: 1 }); }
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
// ================= every held shot full screen on the page (Story 13 keepOnPage, unchanged) =================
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
      /* Story 14: never put the camera under the page or aim below it (a close-up near the floor slid underground) */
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
      /* a move that starts from the framing of the shot before it continues from exactly where that shot ended (no jump, one lens) */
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
// Story 10 v2 smoothness: a shot that looks at another part of the set starts with a ~1.1 s camera glide instead of a hard cut.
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
    /* Story 14: a glide between two on-page framings can swing past the page in between; then keep the cut */
    const trial = track([[s.t - d, pv.f(s.t - d)], ...s.keys]); let off = 0; for (let q = 0; q <= 12; q++) off = Math.max(off, offPage(trial(s.t - d + d * q / 12), .003));
    if (off > 0 && !pageExempt(i - 1)) continue;
    GLIDEW.push([s.t - d, s.t]);
    s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.f = track(s.keys); s.glided = true; n++;
  }
  FGH.clear(); window.GLIDES = n; window.GLIDEW = GLIDEW; window.TURNT = [TM.a, TM.b];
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
