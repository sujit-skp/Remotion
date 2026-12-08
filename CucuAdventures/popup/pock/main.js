// The Little Bat Who Moved the Giant Pumpkin — paper pop-up book, the whole film.
// Built on the Story 14 template (popup/dot/main.js): every time from timeline.json, stepped pose updates (5 fps),
// stage coordinates kept inside |x| <= 0.15, z <= 0.23, keepOnPage(), applyGlides(), and full window.QA.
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
renderer.setPixelRatio(1); renderer.setSize(Math.round(W * R3), Math.round(H * R3), false);
renderer.domElement.style.width = W + 'px'; renderer.domElement.style.height = H + 'px';
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ovC = document.getElementById('ov'); ovC.width = W * RQ; ovC.height = H * RQ;
ovC.style.width = W + 'px'; ovC.style.height = H + 'px';
const OX = ovC.getContext('2d');
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, W / H, .003, 30);
const post = makePost(renderer, scene, cam, Math.round(W * R3), Math.round(H * R3));

// ================= timing =================
await Promise.all(['500 40px Fredoka', '600 40px Fredoka', '700 40px Fredoka', '40px "Lilita One"'].map(f => document.fonts.load(f, 'Aa')));
const TL = await (await fetch('timeline.json')).json();
const LN = id => TL.lines.find(l => l.id === id);
const WD = (id, w, k = 0) => {
  const ws = LN(id).words.filter(x => x.w.toLowerCase().replace(/[^a-z']/g, '').startsWith(w));
  if (!ws[k]) throw new Error(`word "${w}"#${k} not in line ${id}`);
  return ws[k].s;
};
const DUR = TL.duration;
const talking = (id, t) => {
  const l = LN(id); if (t < l.start || t > l.end) return 0;
  for (const w of l.words) if (t >= w.s - .02 && t <= w.e) {
    const k = (t - w.s) / Math.max(.08, w.e - w.s);
    return Math.round((.35 + .65 * Math.abs(Math.sin(k * Math.PI * Math.max(1, Math.round((w.e - w.s) / .16))))) * 3) / 3;
  }
  return 0;
};
const talkOf = sp => { const ids = TL.lines.filter(l => l.speaker === sp).map(l => l.id); return t => { for (const id of ids) { const v = talking(id, t); if (v) return v; } return 0; }; };
const pockTalk = talkOf('POCK'), bearTalk = talkOf('BEAR'), babyTalk = talkOf('BABY BAT');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;

// book open/close timings
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - .3;
const END0 = WD(67, 'if') + .2, SHUT2a = WD(67, 'ask'), SHUT2 = SHUT2a + 1.3;
const SEG = { 1: [[-100, CLOSE0], [RISE0, END0]] };
function spreadK(sp, t, z = .15, d = 0) {
  let k = 0;
  for (const [r, f] of SEG[1]) {
    const up = r < -50 ? 1 : back(seg(t, r + d, r + d + .55), 1.7);
    const dn = 1 - ss(seg(t, f + z * 1.2, f + z * 1.2 + .45));
    k = Math.max(k, Math.min(up, dn));
  }
  return k;
}
const S1 = (t, z = .15) => spreadK(1, t, z);

// ================= the room (same desk as Stories 10-14) =================
const hdr = await new RGBELoader().loadAsync('../assets/lythwood_lounge_2k.hdr');
hdr.mapping = THREE.EquirectangularReflectionMapping;
scene.environment = hdr; scene.background = hdr; scene.backgroundBlurriness = .35;
scene.backgroundRotation.set(0, 2.3 + Math.PI, 0); scene.environmentRotation.set(0, 2.3, 0);
const tl = new THREE.TextureLoader();
const wt = n => { const t = tl.load(`../assets/walnut_${n}.jpg`); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); t.anisotropy = 12; return t; };
const wdiff = wt('diff'); wdiff.colorSpace = THREE.SRGBColorSpace;
const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: wdiff, normalMap: wt('nor'), roughnessMap: wt('rough'), color: '#c9a88a', envMapIntensity: .8 }));
desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);
const gl = new GLTFLoader();
async function prop3(name, x, z, s, ry) {
  const m = (await gl.loadAsync(`../assets/${name}/${name}.gltf`)).scene;
  m.position.set(x, 0, z); m.scale.setScalar(s); m.rotation.y = ry;
  m.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); scene.add(m); return m;
}
const lamp = await prop3('desk_lamp_arm_01', -.36, .5, .55, -.76);
lamp.traverse(o => { if (o.isMesh && o.material.name.includes('light')) { o.material = o.material.clone(); o.material.emissive = new THREE.Color('#ffd9a0'); o.material.emissiveIntensity = 6; } });
const tea = await prop3('tea_set_01', 0, 0, 1, 0);
{
  const keep = { tea_set_01_teapot_01: [.54, .22, .5], tea_set_01_teapot_01_lid: [.54, .22, .5], tea_set_01_cup_small_01: [.38, .5, 2.2], tea_set_01_saucer_circular_04: [.38, .5, 0] };
  const dead = [];
  tea.traverse(o => { if (!o.name.startsWith('tea_set_01_')) return; const k = keep[o.name]; if (!k) dead.push(o); else { o.position.x = k[0]; o.position.z = k[1]; o.rotation.y = k[2]; } });
  dead.forEach(o => o.parent && o.parent.remove(o));
  tea.traverse(o => { if (o.name === 'tea_set_01_cup_small_01') o.position.y += .012; });
}

// ================= the book =================
const cover = coverCanvases((x, cx, cy, r) => {
  const g = x.createLinearGradient(0, cy - r, 0, cy + r);
  g.addColorStop(0, '#50428a'); g.addColorStop(.55, '#9d7fc4'); g.addColorStop(.56, '#71a854'); g.addColorStop(1, '#4c7a38');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r);
  A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#4a3575', gold: '#ffd84f', tx: .67, lines: [['The Little Bat', '96px "Lilita One"', .28], ['Who Moved the', '84px "Lilita One"', .43], ['Giant Pumpkin', '96px "Lilita One"', .58], ['a Cucu Adventures pop-up book', '600 44px Fredoka', .8]] });
const book = makeBook(cover, '#4a3575'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
const mx = m => m / BW * PW, mz = m => m / BD * PH;
function page(fn) {
  const c = cv(PW, PH), x = c.getContext('2d'); fn(x);
  x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore();
  return texOf(c);
}
const grad = (x, stops) => { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); };
const clouds2d = (x, seed, col, n = 6, y0 = .1, y1 = .4) => {
  const R = mulberry(seed);
  for (let i = 0; i < n; i++) {
    const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = (200 + R() * 240) * RQ; x.fillStyle = col;
    for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); }
  }
};
const mountains = (x, seed, col, base, amp, n = 5) => {
  const R = mulberry(seed); x.beginPath(); x.moveTo(0, PH); x.lineTo(0, PH * base);
  for (let i = 0; i < n; i++) {
    const u0 = i / n, u1 = (i + 1) / n, h = amp * (.6 + R() * .4);
    x.bezierCurveTo((u0 + (u1 - u0) * .15) * PW, PH * (base - h * 1.25), (u1 - (u1 - u0) * .15) * PW, PH * (base - h * 1.25), u1 * PW, PH * base);
  }
  x.lineTo(PW, PH); x.closePath(); x.fillStyle = col; x.fill();
};

// smile-shaped wheelbarrow track on the ground page: curves gently from pumpkin [-.022, .128] to harvest cart [.124, .198]
function trackPt(u) {
  const t = clamp(u);
  const x = lerp(-.022, .124, t);
  const z = lerp(.128, .198, t) + Math.sin(t * Math.PI) * .018;
  return [x, z];
}

function forestGround(x, nightMode) {
  grad(x, nightMode ? [[0, '#5a8858'], [.6, '#6ea35c'], [1, '#4d7a46']] : [[0, '#78b85a'], [.55, '#96d068'], [1, '#68a64c']]);
  // soft dappled meadow patches + long grass patch near cart
  const R = mulberry(15);
  x.fillStyle = nightMode ? 'rgba(40,80,45,.24)' : 'rgba(255,245,190,.28)';
  for (let i = 0; i < 16; i++) { x.beginPath(); x.ellipse(R() * PW, PH * (.2 + R() * .7), mx(.035), mz(.016), 0, 0, TAU); x.fill(); }
  // smile-shaped wheelbarrow track leading down toward the cart
  x.lineCap = 'round';
  for (const [off, w, col] of [[0, .026, nightMode ? '#7a5c3c' : '#c69a64'], [-.007, .003, nightMode ? '#5c4228' : '#9c7240'], [.007, .003, nightMode ? '#5c4228' : '#9c7240']]) {
    x.beginPath();
    for (let i = 0; i <= 40; i++) { const [tx, tz] = trackPt(i / 40); if (i === 0) x.moveTo(gx(tx), gz(tz + off)); else x.lineTo(gx(tx), gz(tz + off)); }
    x.lineWidth = mz(w); x.strokeStyle = col; x.stroke();
  }
  // long grass tuft cushion around the cart stop
  x.strokeStyle = nightMode ? '#3a6638' : '#4a8e36'; x.lineWidth = 6 * RQ;
  for (let i = 0; i < 14; i++) {
    const [cx, cz] = [gx(.095 + R() * .055), gz(.175 + R() * .03)];
    x.beginPath(); x.moveTo(cx, cz); x.quadraticCurveTo(cx - 8 * RQ, cz - 14 * RQ, cx - 12 * RQ, cz - 20 * RQ);
    x.moveTo(cx, cz); x.quadraticCurveTo(cx + 8 * RQ, cz - 14 * RQ, cx + 10 * RQ, cz - 18 * RQ); x.stroke();
  }
}

function skyPage(x, nightMode) {
  grad(x, nightMode ? [[0, '#2a2e68'], [.45, '#4c4f94'], [.85, '#7a6ca8'], [1, '#b88ca8']] : [[0, '#7c6aa8'], [.4, '#c48aa4'], [.78, '#f5bc86'], [1, '#ffe6b4']]);
  if (nightMode) {
    const R = mulberry(19);
    x.fillStyle = '#fff9d2';
    for (let i = 0; i < 36; i++) { x.beginPath(); x.arc(R() * PW, R() * PH * .65, (2.5 + R() * 3.5) * RQ, 0, TAU); x.fill(); }
  }
  clouds2d(x, nightMode ? 9 : 4, nightMode ? 'rgba(190,190,235,.32)' : 'rgba(255,230,210,.65)', 5, .08, .32);
  mountains(x, 6, nightMode ? '#3b4a68' : '#7b84b0', .82, .12, 5);
  mountains(x, 7, nightMode ? '#325a48' : '#6ca864', .92, .1, 6);
}

const TEX = {
  sky: page(x => skyPage(x, false)),
  nightSky: page(x => skyPage(x, true)),
  ground: page(x => forestGround(x, false)),
  nightGround: page(x => forestGround(x, true)),
};

// ================= pop-up pieces =================
const POPS = [];
function popper(item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = {
    sp: 1, g, m, z, d: o.d ?? z * 3.2, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40,
    only: o.only, fg: o.fg ?? false, box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h],
  };
  POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(1, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };

const TREEX = -.072, TREEZ = .050;
popper(A.hollowTree(), TREEX, 0, TREEZ, { d: .05 });
const MOON_POS = [.125, .178, .054];
const moonPop = popper(A.moonProp(.048), ...MOON_POS, { d: .12 });
const STONE_POS = [-.084, 0, .106];
const ROOT_POS = [.008, 0, .104];
const CART_POS = [.128, 0, .202];
popper(A.stoneProp(.034), ...STONE_POS);
popper(A.rootProp(.038), ...ROOT_POS);
const cartPop = popper(A.harvestCart(.060), ...CART_POS);

// ================= moving props =================
const cut1 = it => { const m = cutMesh(it); S.add(m); return m; };
const pumpM = cut1(A.giantPumpkin(.098));
const leafM = cut1(A.leafProp(.02));
const vineM = cut1(A.vineProp(.078));
const fleckM = cut1(A.fleckProp(.0045));

// ================= characters (rigged cards, stepped pose updates) =================
const CARDS = [];
function dynCard(cw, ch, hm, ax, ay, draw) {
  const c = cv(cw * RQ, ch * RQ), t = texOf(c), wm = hm * cw / ch;
  const geo = new THREE.PlaneGeometry(wm, hm); geo.translate(wm / 2 - ax * wm, ay * hm - hm / 2, 0);
  const front = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .85, side: THREE.FrontSide });
  const backM = new THREE.MeshStandardMaterial({ map: t, alphaTest: .5, alphaToCoverage: true, roughness: .92, side: THREE.BackSide });
  backM.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n diffuseColor.rgb = vec3(.94,.91,.85);'); };
  backM.customProgramCacheKey = () => 'cardback';
  const f = new THREE.Mesh(geo, front), b = new THREE.Mesh(geo, backM);
  f.castShadow = true; f.receiveShadow = b.receiveShadow = true;
  f.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: .5, side: THREE.DoubleSide });
  const body = new THREE.Group(); body.add(f, b); const root = new THREE.Group(); root.add(body);
  let key = '';
  CARDS.push({ c, root });
  return {
    root, body, hm, cw, ch, ax, ay, canvas: c,
    pose(p) {
      const k = JSON.stringify(p, (kk, v) => typeof v === 'number' ? Math.round(v * 20) / 20 : v);
      if (k === key) return; key = k; draw(c.getContext('2d'), p); t.needsUpdate = true;
    },
    at(px, py) { return new THREE.Vector3((px - ax * cw) * (hm / ch), (ay * ch - py) * (hm / ch), .001).applyMatrix4(body.matrixWorld); },
  };
}
const batCard = C => dynCard(A.BAT.W, A.BAT.H, C.hm, .5, A.BAT.G / A.BAT.H, (x, p) => A.drawBat(x, p, C));
const pock = batCard(A.CAST.POCK);
const b1 = batCard(A.CAST.BABY1);
const b2 = batCard(A.CAST.BABY2);
const b3 = batCard(A.CAST.BABY3);
const bear = dynCard(A.BEAR.W, A.BEAR.H, A.CAST.BEAR.hm, .5, A.BEAR.G / A.BEAR.H, A.drawBear);
const goat = dynCard(A.GOAT.W, A.GOAT.H, A.CAST.GOAT.hm, .5, A.GOAT.G / A.GOAT.H, A.drawGoat);
const hedge = dynCard(A.HEDGE.W, A.HEDGE.H, A.CAST.HEDGE.hm, .5, A.HEDGE.G / A.HEDGE.H, A.drawHedgehog);
const CAST_CARDS = [pock, b1, b2, b3, bear, goat, hedge];
for (const c of CAST_CARDS) S.add(c.root);
const shadows = CAST_CARDS.map(c => { const s = blobShadow(.014 * c.hm / .05, .34); S.add(s); return s; });

// ================= particles =================
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, cx = n / 2 + Math.cos(a) * n * .15, cy = n / 2 + Math.sin(a) * n * .15, g = x.createRadialGradient(cx, cy, 0, cx, cy, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const quad = new THREE.PlaneGeometry(1, 1), camQ = new THREE.Quaternion();
const billboard = fn => (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; };
const PS = [], SPARK = [], PUFFS = [];
const sparkle = particles(quad, new THREE.MeshBasicMaterial({ map: starTex, color: new THREE.Color(2.4, 1.9, .9), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 140, billboard((i, t) => {
  const R = mulberry(i * 13 + 5);
  if (i < 70) { const t0 = OPEN0 + .6 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null; return { x: lerp(-.18, .18, R()), y: k * (.08 + R() * .1), z: lerp(.1, .24, R()), s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i }; }
  const e = SPARK[(i - 70) % Math.max(1, SPARK.length)]; if (!e) return null; const t0 = e[0] + R() * .6, k = (t - t0) / .9; if (k < 0 || k > 1) return null;
  const a = R() * TAU, sp = e[4] || 1; return { x: e[1] + Math.cos(a) * .012 * k * sp, y: e[2] + .004 + k * .012 * sp, z: e[3] + Math.sin(a) * .006, s: .0035 * sp * Math.sin(k * Math.PI), spin: t * 3 };
}));
S.add(sparkle); PS.push(sparkle);
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), 24 * 7, billboard((i, t) => {
  const p0 = PUFFS[(i / 7) | 0]; if (!p0) return null; const j = i % 7, k = (t - p0[0]) / .7; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * p0[4] * eo(k);
  return { x: p0[1] + Math.cos(a) * r, y: p0[2] + .004 * p0[4] + Math.abs(Math.sin(a)) * r * .6, z: p0[3] + Math.sin(a) * r * .3, s: .014 * p0[4] * (.6 + k) * (1 - k * k) };
}));
S.add(puffs); PS.push(puffs);

// ================= lights =================
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2);
spot.position.set(-.29, .375, .43); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(2048, 2048); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5;
spot.shadow.camera.near = .05; spot.shadow.camera.far = 2; scene.add(spot, spot.target);
const sun2 = new THREE.DirectionalLight('#fff3e0', 0);
sun2.castShadow = true; sun2.shadow.mapSize.set(4096, 4096); sun2.shadow.bias = -.00008; sun2.shadow.normalBias = .0003; sun2.shadow.radius = 4;
Object.assign(sun2.shadow.camera, { left: -.3, right: .3, top: .35, bottom: -.3, near: .1, far: 3 });
sun2.target.position.set(0, .08, .12); scene.add(sun2, sun2.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ================= story times =================
const T = {
  wake: LN(1).start + .2, sniff: LN(2).start + .2, bearAns: LN(5).start,
  push1: LN(12).start, push1End: LN(12).end, goatPush: LN(13).start, goatJingle: WD(13, 'bells'), goatEnd: LN(13).end + .2,
  hedgeOffer: LN(14).start, squeeze: LN(15).start,
  cheek: LN(16).start + .2, fingerPush: LN(19).start + .5, speckDrop: LN(20).start, speck: LN(20).start + .9,
  knothole: LN(23).start + .2, leafDrop: LN(29).start + .2, leafLand: LN(29).end,
  vineBring: LN(32).start + .2, bellHorn: LN(33).start + .4, flyGap: LN(34).start + .2,
  windVine: LN(35).start + .5, stepBack: LN(37).start + .2, bearFoot: LN(40).start + .4,
  squeaks: LN(42).start + .8, turn: LN(45).start + .5, roll0: LN(46).start + .1, roll1: LN(46).end - .5,
  eveLight: LN(50).start, shuffle: LN(51).start + .2, pass1: LN(53).start + .3, pass2: LN(54).start + .3,
  circle0: LN(55).start, moonSee: LN(59).start, night: LN(62).start, overMoon: LN(63).start + .5,
  cheer: LN(66).start, sub: WD(67, 'subscribe') - .1,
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
      return { x: lerp(ax, bx, k), y: lerp(ay, by, k), z: lerp(az, bz, k), moving: d > 1e-4 && k > 0 && k < 1, flat: Math.abs(by - ay) < .002 };
    }
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], moving: false };
}
const step5 = v => Math.floor(v * 5) / 5;
const flap = (t, spd = 12, amp = .35) => Math.sin(step5(t) * spd) * amp;

// --- the giant pumpkin: wedged at doorway [-.036, 0, .112], shifts slightly left against stone/root during pushes, turns at T.turn
function pumpPos(t) {
  let pushShift = 0;
  if (t >= T.push1 + .3 && t < T.push1End) pushShift = -.006 * Math.sin(seg(t, T.push1 + .3, T.push1End) * Math.PI);
  else if (t >= T.goatPush + .25 && t < T.goatEnd) pushShift = -.005 * Math.sin(seg(t, T.goatPush + .25, T.goatEnd) * Math.PI);
  else if (t >= T.squeeze && t < LN(15).end) pushShift = -.005 * Math.sin(seg(t, T.squeeze, LN(15).end) * Math.PI);
  else if (t >= T.fingerPush + .8 && t < T.fingerPush + 1.8) pushShift = -.003 * Math.sin(seg(t, T.fingerPush + .8, T.fingerPush + 1.8) * Math.PI);
  const rzPush = pushShift * 6;
  if (t < T.turn) return { x: -.036 + pushShift, y: 0, z: .112, rz: rzPush };
  if (t < T.roll0) { const k = eio(seg(t, T.turn, T.roll0)); return { x: lerp(-.036, -.022, k), y: 0, z: lerp(.112, .128, k), rz: -.28 * k }; }
  if (t < T.roll1) {
    const k = eio(seg(t, T.roll0, T.roll1)), [tx, tz] = trackPt(k);
    return { x: tx, y: Math.sin(k * Math.PI) * .004, z: tz, rz: -.28 - k * TAU };
  }
  return { x: CART_POS[0], y: .018, z: CART_POS[2] - .004, rz: -.28 - TAU };
}

// --- stage positions & states (all inside |x| <= .15, z <= .23, distinct z depths)
const POCK_KEYS = [
  [0, -.092, .094, .078], [LN(9).end, -.092, .094, .078],
  [LN(10).start + .4, -.102, .022, .078], [T.cheek - .2, -.102, .022, .078],
  [T.cheek, -.098, .022, .078], [T.knothole - .2, -.098, .022, .078],
  [T.knothole, -.068, .102, .078], [T.knothole + .9, -.028, .105, .168],
  [LN(31).start, -.028, .105, .168], [T.flyGap, -.032, .054, .182],
  [T.flyGap + 1.4, .022, .048, .182], [T.windVine, .095, .048, .182],
  [T.stepBack, .055, 0, .182], [T.roll1, .055, 0, .182],
  [T.eveLight - .2, -.068, .036, .078], [T.pass1, -.068, .036, .078],
  [T.pass1 + 1.8, .045, .088, .182], [T.pass2, -.025, .078, .182],
  [T.pass2 + 1.6, .045, .088, .182], [T.circle0, .058, .096, .182],
  [T.overMoon, .082, .125, .182], [DUR, .082, .125, .182],
];
function pockState(t) {
  const k = S1(t, .18), a = along(t, POCK_KEYS);
  const p = { eyes: 'open', blink: blinkAt(t), mouth: 'smile', talk: pockTalk(t), brow: 'none', look: [0, 0], wingL: 0, wingR: 0 };
  const flying = (t >= T.knothole && t < T.stepBack) || (t >= T.pass1 && t < T.overMoon + 6);
  if (t < LN(10).start + .4) { p.hang = 1 - ss(seg(t, LN(9).end, LN(10).start + .4)); p.fold = .78 * p.hang; if (t < T.wake) p.eyes = 'sleepy'; }
  if (t >= T.sniff && t < LN(3).start) { p.look = [1, .2]; p.brow = 'up'; }
  if (t >= T.cheek && t < T.speck) { p.look = [1, 0]; p.head = .20; p.wingL = -.30; p.wingR = -.30; p.fold = .55; }
  if (t >= T.speck && t < T.knothole) { p.speck = true; p.cross = true; p.eyes = 'wide'; p.brow = 'up'; p.wingL = -.22; p.wingR = -.22; p.fold = .45; if (t < LN(21).end) p.mouth = 'o'; }
  if (t >= T.leafDrop && t < T.leafDrop + .7) p.hold = 'leaf';
  if (t >= T.flyGap && t < T.windVine + .6) p.hold = 'vine';
  if (flying) { const f = flap(t, 11, .35); p.wingL = f; p.wingR = f; }
  if (t >= T.turn && t < T.roll1 + 1) { p.eyes = 'happy'; p.mouth = 'grin'; }
  if (t >= T.cheer) { p.eyes = 'happy'; p.mouth = 'grin'; }
  const bob = flying ? Math.sin(step5(t) * 6) * .004 : 0;
  return { k, x: a.x, y: a.y + bob, z: a.z, pose: p };
}

function babyState(idx, t) {
  const homeX = [-.142, -.126, -.110][idx], z = .064 + idx * .005;
  const perchY = [.105, .106, .108][idx];
  const circleX = [.052, .092, .134][idx], moonX = [.058, .094, .132][idx];
  const passT = idx < 2 ? T.pass1 + .8 : T.pass2 + .8;
  const outZ = .160 + idx * .006;
  const keys = [
    [0, homeX, perchY, z], [T.eveLight, homeX, perchY, z],
    [T.shuffle, homeX, .024, z], [passT, -.062 + idx * .008, .006, z],
    [passT + 1.0, circleX, .105 + idx * .008, outZ],
    [T.overMoon, moonX, .148 + idx * .006, outZ],
    [DUR, moonX, .148 + idx * .006, outZ],
  ];
  const a = along(t, keys);
  const flying = t > passT && t < T.overMoon + 8;
  const p = { eyes: 'open', blink: blinkAt(t, idx * .9), mouth: 'smile', brow: 'none', wingL: 0, wingR: 0, talk: idx === 2 ? babyTalk(t) : 0 };
  if (t < T.eveLight + .6) { p.hang = 1 - ss(seg(t, T.eveLight, T.eveLight + .6)); p.fold = t > LN(10).start ? .15 : .65; }
  if (flying) { const f = flap(t + idx * .4, 13, .38); p.wingL = f; p.wingR = f; }
  if (t >= T.circle0) { p.eyes = 'happy'; if (idx === 2 && inLine(60, t, .1, .2)) { p.eyes = 'wide'; p.mouth = 'open'; } }
  const bob = t > T.circle0 ? Math.sin(step5(t) * 4 + idx) * .005 : 0;
  return { k: S1(t, .12), x: a.x, y: a.y + bob, z: a.z, pose: p };
}

const BEAR_KEYS = [
  [0, .112, 0, .128], [LN(4).start - .2, .112, 0, .128], [LN(4).start - .05, .038, 0, .122],
  [T.bearAns - .2, .038, 0, .122], [T.bearAns, .024, 0, .114],
  [LN(10).start, .038, 0, .122], [T.push1 - .4, .038, 0, .122], [T.push1 + .05, .022, 0, .114],
  [T.push1 + .35, .019, 0, .114], [T.push1End + .05, .022, 0, .114], [T.push1End + .5, .058, 0, .126],
  [T.fingerPush - .9, .058, 0, .126], [T.fingerPush - .3, .024, 0, .116],
  [LN(19).end + .3, .024, 0, .116], [T.speckDrop + .4, .058, 0, .126],
  [T.vineBring, .074, 0, .128], [T.stepBack, .074, 0, .132], [T.bearFoot, .100, 0, .132],
  [T.roll1, .085, 0, .132], [DUR, .085, 0, .132],
];
function bearState(t) {
  const a = along(t, BEAR_KEYS);
  const pushing = (t >= T.bearAns && t < LN(10).start) || (t >= T.push1 && t < T.push1End + .15);
  const fTest = t >= T.fingerPush && t < LN(19).end + .3;
  const p = { eyes: 'open', blink: blinkAt(t, 1.4), mouth: 'smile', talk: bearTalk(t), brow: 'none', armL: 0, armR: 0 };
  if (pushing) { p.push = 1; p.scruff = t >= T.push1; p.eyes = 'squeeze'; p.brow = 'angry'; }
  if (fTest) { p.fingerL = true; p.look = [-1, 0]; p.brow = 'up'; }
  if (t >= T.vineBring && t < T.flyGap) { p.hold = 'vine'; p.armR = .8; }
  if (t >= T.stepBack && t < T.roll0) { p.look = [0, .8]; p.brow = 'up'; }
  if (t >= T.roll1) { p.eyes = 'happy'; p.mouth = 'grin'; }
  return { k: S1(t, .16), x: a.x, y: a.y, z: a.z, pose: p };
}

const GOAT_KEYS = [
  [0, .130, 0, .140], [LN(4).start - .2, .130, 0, .140], [LN(4).start - .05, .064, 0, .136],
  [T.goatPush - .45, .068, 0, .136], [T.goatPush + .05, .020, 0, .116],
  [T.goatPush + .35, .017, 0, .116], [T.goatEnd, .020, 0, .116], [T.goatEnd + .5, .080, 0, .138],
  [LN(19).start - .05, .080, 0, .138], [T.fingerPush - .1, .124, 0, .138], [LN(20).start - .1, .124, 0, .138], [LN(22).start - .2, .068, 0, .138],
  [T.vineBring, .090, 0, .138], [T.bellHorn, .072, 0, .138], [T.roll0, .090, 0, .138], [DUR, .090, 0, .138],
];
function goatState(t) {
  const a = along(t, GOAT_KEYS);
  const pushing = t >= T.goatPush && t < T.goatEnd;
  const p = { eyes: 'open', blink: blinkAt(t, 2.2), mouth: 'smile', brow: 'none', armL: 0, armR: 0 };
  if (pushing) { p.push = 1; p.bellRing = t >= T.goatJingle - .45; p.bellT = step5(t); p.eyes = 'squeeze'; }
  if (t >= T.bellHorn && t < T.flyGap + .6) { p.bellHorn = true; p.eyes = 'wide'; p.mouth = 'o'; p.brow = 'worried'; }
  if (t >= T.roll1) { p.eyes = 'happy'; p.mouth = 'grin'; }
  return { k: S1(t, .16), x: a.x, y: a.y, z: a.z, pose: p };
}

const HEDGE_KEYS = [
  [0, .142, 0, .156], [LN(4).start - .2, .142, 0, .156], [LN(4).start - .05, .088, 0, .152],
  [T.hedgeOffer - .2, .088, 0, .152], [T.hedgeOffer + .4, .034, 0, .152],
  [T.hedgeOffer + 3.1, .034, 0, .152], [T.hedgeOffer + 4.0, .088, 0, .152],
  [LN(19).start - .05, .088, 0, .152], [T.fingerPush - .1, .144, 0, .152], [LN(20).start - .1, .144, 0, .152], [LN(22).start - .2, .088, 0, .152],
  [T.windVine, .098, 0, .156], [T.stepBack, .115, 0, .156], [T.roll1, .042, 0, .156], [DUR, .042, 0, .156],
];
function hedgeState(t) {
  const a = along(t, HEDGE_KEYS);
  const p = { eyes: 'open', blink: blinkAt(t, 2.8), mouth: 'smile', brow: 'none', armL: 0, armR: 0 };
  if (inLine(14, t)) { p.armL = .6; p.armR = .6; }
  if (t >= T.windVine && t < T.roll0) { p.vineWrap = true; p.eyes = 'happy'; }
  if (t >= T.night) { p.vineWrap = true; p.eyes = 'happy'; p.mouth = 'grin'; }
  return { k: S1(t, .18), x: a.x, y: a.y, z: a.z, pose: p };
}

// ================= camera (6 proven medium framings, raised e: .24-.28, static holds) =================
function fit(x, yb, yt, z, o = {}) {
  const h = (yt - yb) / .73, d = h / (2 * Math.tan(15 * Math.PI / 180)), e = o.e ?? .24, ty = yb - .2 * h + h / 2 + PG;
  return [x + (o.sx || 0) * d, ty + d * Math.sin(e), z + d * Math.cos(e), x, ty, z, 30, o.aper ?? 2.3];
}
const SHOTS = [];
const shot = (t, k, glide = 0, cut = false) => SHOTS.push({ t, glide, cut, plain: !glide && !cut, src: k, keys: [[t, k], [null, k]] });
const shotK = (t, keys, glide = 0) => SHOTS.push({ t, glide, keys, book: true });
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];

const WIDE = fit(.000, -.022, .188, .145, { aper: 2.1, e: .25 });
const HOOK_SH = fit(-.068, .002, .136, .094, { aper: 2.2, e: .22 });
const HOLLOW = fit(-.094, .002, .132, .088, { aper: 2.2, e: .22 });
const PUMP_SH = fit(.028, -.010, .132, .140, { aper: 2.2, e: .26 });
const FINGER_SH = fit(-.024, .000, .096, .116, { aper: 2.3, e: .22 });
const CLUE_CU = fit(-.092, .008, .068, .082, { aper: 2.5, e: .18 });
const ABOVE_SH = fit(.012, -.016, .212, .140, { aper: 2.2, e: .28 });
const CART_SH = fit(.078, -.010, .135, .17, { aper: 2.2, e: .26 });
const SKY_SH = fit(.062, -.020, .185, .15, { aper: 2.2, e: .25 });

// 1 — cold open (blocked doorway from Pock's view) -> book cover -> hollow tree
shot(0, HOOK_SH);
shotK(CLOSE0 - .2, [[CLOSE0 - .2, WIDE], [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]], [OPEN1 + .2, OVER]], .1);
shot(OPEN1 + .2, HOLLOW, 1.4);
shot(LN(4).start - .05, WIDE, 0, true);
shot(LN(7).start - .05, WIDE);
shot(LN(10).start - .05, WIDE);
// 2 — Bear push -> Goat push -> Hedgehog -> Bear finger test -> Pock orange-fleck close-up -> return to WIDE
shot(LN(12).start - .05, WIDE);
shot(LN(16).start - .05, WIDE);
shot(LN(19).start - .05, FINGER_SH, 0, true);
shot(LN(20).start - .25, CLUE_CU, 0, true);
shot(LN(22).start - .2, WIDE, 0, true);
// 3 — from above the knothole
shot(LN(23).start - .05, ABOVE_SH);
shot(LN(28).start - .05, WIDE);
// 4 — twice around the stem
shot(LN(31).start - .05, PUMP_SH);
shot(LN(35).start - .05, WIDE);
shot(LN(38).start - .05, PUMP_SH);
// 5 — into the harvest cart
shot(LN(41).start - .05, WIDE);
shot(LN(44).start - .05, PUMP_SH);
shot(LN(46).start - .05, CART_SH);
// 6 — first flight
shot(LN(50).start - .05, HOLLOW);
shot(LN(53).start - .05, WIDE);
// 7 — the best share & closing
shot(LN(55).start - .05, SKY_SH);
shot(LN(62).start - .05, WIDE);
shot(LN(63).start - .05, SKY_SH);
shot(LN(65).start - .05, WIDE);
shotK(END0 - .2, [[END0 - .2, WIDE], [SHUT2a, fit(.0, 0, .2, .19, { aper: 2.6 })], [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]], [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]]], .6);

SHOTS.sort((a, b) => a.t - b.t);
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], end = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
  s.keys = s.keys.map(kk => [kk[0] ?? end, kk[1]]);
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
      if (!r.fg) continue;
      const [x0, y0, x1, y1] = r.box, p = r.g.position; let a = [1e9, 1e9, -1e9, -1e9], behind = false;
      for (const [cx, cy] of [[x0, y0], [x1, y0], [x0, y1], [x1, y1]]) {
        const v = S.localToWorld(new THREE.Vector3(p.x + cx, p.y + cy, p.z)).project(tmpCam);
        if (v.z > 1) behind = true;
        const sx = (v.x * .5 + .5) * W, sy = (-v.y * .5 + .5) * H;
        a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)];
      }
      if (behind || (a[2] > 0 && a[0] < W && a[3] > 0 && a[1] < H && (a[0] < 0 || a[2] > W || a[3] > H - 4 || a[1] < 0))) set.add(r);
    }
  }
  FGH.set(i, set); return set;
}
function camAt(t) { let s = SHOTS[0]; for (const X of SHOTS) if (t >= X.t) s = X; const v = s.f(t); return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7] }; }

// ================= overlay data (chapters + 6 join-in signs + action words) =================
const toScreen = v => { const q = v.clone().project(cam); if (q.z > 1) return null; return [(q.x * .5 + .5) * W, (-q.y * .5 + .5) * H]; };
const PURP = { ribbon: '#6e49a8' };
const chap = (n, title, o = {}) => ({ t0: SEC(n) - .9, t1: SEC(n) + 2.2, rib: `Chapter ${n}`, title, big: 70, ...o });
const join = (after, n, title, rib = 'Join in!') => ({ t0: LN(after).end + .1, t1: SEC(n) - 1.2, rib, title, big: 62, col: '#ffb347', ...PURP });
const SIGNS = [
  { t0: LN(0).start + .2, t1: WD(0, 'until') - .3, rib: 'Look!', title: 'What blocked the tree door?', big: 68, col: '#ffd84f', ...PURP },
  { ...chap(1, 'An Orange Moon at the Door', { x: 1320 }), t0: OPEN0 + .2, t1: LN(1).start - .8 },
  join(11, 2, 'Find the curved stem!', 'Look!'),
  { ...chap(2, 'Tighter With Every Push'), t0: SEC(2) - .05 },
  join(22, 3, 'Push palms together!', 'Try it!'),
  { ...chap(3, 'From Above the Knothole', { x: 1560, y: 108, big: 46 }), t0: SEC(3) - .05 },
  join(30, 4, 'Turn your fist past the root!', 'Try it!',),
  { ...chap(4, 'Twice Around the Stem', { x: 1380, y: 120, big: 58 }), t0: SEC(4) - .05 },
  join(40, 5, 'Loop twice... tug gently!', 'Join in!'),
  { ...chap(5, 'Into the Harvest Cart'), t0: SEC(5) - .05 },
  join(49, 6, 'Count 3 bats: 1, 2, 3!', 'Count!'),
  { ...chap(6, 'First Flight'), t0: SEC(6) - .05 },
  { ...chap(7, 'The Best Share'), t0: SEC(7) - .05 },
];
const ACTIONS = [
  { t0: T.goatPush + .85, text: 'jingle!', p: [1060, 260], col: ['#fff35a', '#ffb02e'], d: 1.25, size: 96 },
  { t0: T.bellHorn, text: 'ding!', p: [1280, 260], col: ['#fff35a', '#ffb02e'], d: 1.0, size: 96 },
  { t0: T.turn + .2, text: 'burp!', p: [1100, 280], col: ['#ffd490', '#ff7a30'], d: 1.0, size: 100 },
  { t0: T.squeaks, text: 'squeak!', p: [700, 280], col: ['#e8dcff', '#9c7ae0'], d: 1.0, size: 90, rays: false },
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.4 });
{ let n = 0; for (const r of POPS) for (const [rise] of SEG[1]) if (rise > 0 && n++ % 2 === 0) ev(rise + r.d + .1, 'pop'); }
ev(T.sniff, 'sniff'); ev(T.push1 + .3, 'strain'); ev(T.goatJingle - .15, 'jingle'); ev(T.squeeze, 'creak', { d: .8 });
ev(T.fingerPush + .8, 'tap'); ev(T.speck, 'boing'); ev(T.knothole, 'whoosh');
ev(T.leafDrop, 'flutter', { d: 1.2 }); ev(T.vineBring, 'rustle'); ev(T.bellHorn, 'jingle');
ev(T.flyGap, 'flap'); ev(T.windVine, 'rustle'); ev(T.stepBack, 'step');
ev(T.squeaks, 'peep'); ev(T.turn, 'boing'); ev(T.roll0, 'roll', { d: T.roll1 - T.roll0 });
ev(T.roll1, 'plonk'); ev(T.eveLight, 'sparkle', { d: 1.4 });
ev(T.pass1, 'flutter', { d: 1.6 }); ev(T.pass2, 'flutter', { d: 1.6 });
ev(T.moonSee, 'sparkle', { d: 1.4 }); ev(T.cheer, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(T.sub, 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;
PUFFS.push([SHUT, -.16, .03, .15, 1.8], [SHUT, .16, .03, .15, 1.8], [OPEN1 - .1, 0, 0, .14, 1.8], [T.roll1, CART_POS[0], .01, CART_POS[2], 1.1], [SHUT2, -.16, .004, .25, 1.4], [SHUT2, .16, .004, .25, 1.4]);
SPARK.push([T.speck, -.098, .044, .082, .7], [T.eveLight, -.07, .05, .08, 1.2], [T.moonSee, ...MOON_POS, 1.3], [T.sub, 0, .05, .18, 1.4]);

// ================= render =================
let QAFAST = false;
window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const nightOn = t >= T.night;
  book.groundMat.map = nightOn ? TEX.nightGround : TEX.ground;
  book.backMat.map = nightOn ? TEX.nightSky : TEX.sky;
  book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  book.setLeaf(0);

  const si = shotIndex(t), hid = fgHidden(si), hidPrev = si > 0 ? fgHidden(si - 1) : new Set(), st0 = SHOTS[si].t;
  for (const r of POPS) {
    let k = popK(r, t);
    if (r.fg) { const a = hid.has(r), b = hidPrev.has(r); if (a) k = 0; else if (b) k *= ss(seg(t, st0, st0 + .35)); }
    if (r === moonPop && t < T.eveLight - 1) k = 0;
    r.g.visible = k > .002; if (!r.g.visible) continue;
    r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k);
  }
  const kS = S1(t, .15), kp = kS > .01;
  {
    const pp = pumpPos(t);
    pumpM.visible = kp; pumpM.position.set(pp.x, pp.y, pp.z);
    pumpM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, pp.rz);
    pumpM.scale.setScalar(Math.max(.01, kS));
  }
  {
    const lVis = kp && t >= T.leafDrop && t <= T.leafLand + 2.5;
    leafM.visible = lVis;
    if (lVis) {
      const k = eio(seg(t, T.leafDrop, T.leafLand)), [lx, lz] = trackPt(k);
      leafM.position.set(lerp(.018, lx, k), lerp(.095, .004, k) + Math.sin(k * 9) * .004, lerp(.166, lz - .004, k));
      leafM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, Math.sin(t * 5) * .35);
      leafM.scale.setScalar(Math.max(.01, kS));
    }
  }
  {
    const fVis = kp && t >= T.speckDrop && t < T.speck;
    fleckM.visible = fVis;
    if (fVis) {
      const k = eio(seg(t, T.speckDrop, T.speck));
      fleckM.position.set(lerp(-.084, -.098, k), lerp(.048, .0443, k) + Math.sin(k * Math.PI) * .006, .086);
      fleckM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, k * 5);
      fleckM.scale.setScalar(Math.max(.01, kS));
    }
  }
  {
    const vVis = kp && t >= T.flyGap + .8 && t < T.roll0;
    vineM.visible = vVis;
    if (vVis) {
      const k = seg(t, T.flyGap + .8, T.windVine);
      vineM.position.set(lerp(.035, .09, k), .024, .151);
      vineM.rotation.set(-(Math.PI / 2) * (1 - kS), 0, -.12);
      vineM.scale.setScalar(Math.max(.01, kS));
    }
  }

  const st = {
    pock: pockState(t), b1: babyState(0, t), b2: babyState(1, t), b3: babyState(2, t),
    bear: bearState(t), goat: goatState(t), hedge: hedgeState(t),
  };
  const order = [[pock, st.pock], [b1, st.b1], [b2, st.b2], [b3, st.b3], [bear, st.bear], [goat, st.goat], [hedge, st.hedge]];
  order.forEach(([c, s], i) => {
    const k = s.k; c.root.visible = k > .002;
    if (!c.root.visible) { shadows[i].visible = false; return; }
    c.pose(s.pose); c.root.position.set(s.x, s.y, s.z);
    c.root.rotation.set(-(Math.PI / 2) * (1 - k), 0, 0);
    shadows[i].visible = s.y < .012; shadows[i].position.set(s.x, .0004, s.z + .002); shadows[i].scale.setScalar(k);
  });

  // lights: twilight -> warm evening -> moonlit night
  const open = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const ev1 = ss(seg(t, T.eveLight - .6, T.eveLight + 1.5)), ng = ss(seg(t, T.night - .6, T.night + 1.5));
  const sc = new THREE.Color('#ffe0ba').lerp(new THREE.Color('#ffaf72'), ev1 * .6).lerp(new THREE.Color('#a6bcff'), ng * .75);
  sun2.color.copy(sc); sun2.intensity = (2.4 - ng * .8) * open + .25; sun2.position.set(-.35, .55, .75);
  spot.intensity = (1 - open) * 1.1 + .2; hemi.color.set(ng > .5 ? '#a4b8ff' : '#ffd8c0'); hemi.intensity = (.25 + .45 * open) * (1 - ng * .25);
  scene.environmentIntensity = (.4 * (1 - open) + .35 * open) * (1 - ng * .2); scene.backgroundIntensity = .3;

  // camera
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;
  post.vig.uniforms.warm.value = .12 + ev1 * .06; post.vig.uniforms.amt.value = .3 + ng * .12; post.bloom.strength = .1;
  if (!QAFAST) for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); if (!QAFAST) post.composer.render();

  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b = toScreen(card.at(c[0] + r, c[1])); return a && b ? { c: a, r: Math.abs(b[0] - a[0]) } : null; };
  if (pock.root.visible) an.POCK = face(pock, [560, st.pock.pose.hang ? 695 : 385], 190);
  if (bear.root.visible) an.BEAR = face(bear, [540, 415], 210);
  if (b3.root.visible) an['BABY BAT'] = face(b3, [560, st.b3.pose.hang ? 695 : 385], 160);
  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, {
    TL, an, DUR, signs: SIGNS, actions: ACTIONS, shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t,
    chars: charRects(), memory: null, rings: null, sub: { t0: T.sub, y: 870 },
  });
};

const PARTS = new Map([
  [pock, [[250, 140, 870, 885]]],
  [b1, [[250, 140, 870, 885]]],
  [b2, [[250, 140, 870, 885]]],
  [b3, [[250, 140, 870, 885]]],
  [bear, [[260, 180, 820, 1000]]],
  [goat, [[260, 140, 760, 970]]],
  [hedge, [[220, 200, 840, 910]]],
]);
const NAMES = new Map([[pock, 'Pock'], [b1, 'Baby Bat 1'], [b2, 'Baby Bat 2'], [b3, 'Baby Bat 3'], [bear, 'Bear'], [goat, 'Goat'], [hedge, 'Hedgehog']]);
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
const SPKNAME = { POCK: 'Pock', BEAR: 'Bear', 'BABY BAT': 'Baby Bat 3' };
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);
const ZQA = [...[...NAMES].map(([c, n]) => [n, c.root]), ['pumpkin', pumpM], ['leaf', leafM], ['vine', vineM], ['fleck', fleckM], ...POPS.map((r, i) => [`pop#${i}`, r.g])];
const _bx = new THREE.Box3(), _v = new THREE.Vector3();
function screenBox(o) {
  _bx.setFromObject(o); if (_bx.isEmpty()) return null; let a = [1e9, 1e9, -1e9, -1e9];
  for (let k = 0; k < 8; k++) {
    _v.set(k & 1 ? _bx.max.x : _bx.min.x, k & 2 ? _bx.max.y : _bx.min.y, k & 4 ? _bx.max.z : _bx.min.z).project(cam);
    if (_v.z > 1) return null;
    const sx = (_v.x * .5 + .5) * W, sy = (-_v.y * .5 + .5) * H;
    a = [Math.min(a[0], sx), Math.min(a[1], sy), Math.max(a[2], sx), Math.max(a[3], sy)];
  }
  return a;
}
window.QA = (t0, t1, dt = .2) => {
  const issues = [], last = {}; QAFAST = true;
  for (let t = t0; t <= t1; t += dt) {
    window.render(t); const cr = charRects(), tr = HUD.RECTS.slice();
    const gliding = GLIDEW.some(([a, b]) => t >= a - .05 && t <= b + .05), bookT = ROOMOK.some(([a, b]) => t >= a - .05 && t < b + .05);
    for (const c of cr) for (const x of tr) {
      if ((gliding || bookT) && x.k === 'subtitle') continue;
      const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]);
    }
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
      for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && t >= l.start && t <= l.end) {
        const nm = SPKNAME[l.speaker], c = cr.find(q => q.who === nm), vis = c ? inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) : 0;
        if (vis < .97) issues.push([+t.toFixed(2), `SPEAKER OFF SCREEN ${nm}`]);
      }
      if (t > OPEN1 + 1 && t < END0 && !cr.some(c => inter(c.whole, [0, 0, W, H]) / Math.max(1, area(c.whole)) > .9)) issues.push([+t.toFixed(2), 'EMPTY FRAME (no character fully in)']);
    }
    if (!ROOMOK.some(([a, b]) => t >= a && t < b)) {
      const C = camAt(t), off = offPage([C.pos.x, C.pos.y, C.pos.z, C.tgt.x, C.tgt.y, C.tgt.z, C.fov], .003);
      if (off > 0) issues.push([+t.toFixed(2), `ROOM VISIBLE (${(off * 1000).toFixed(1)} mm past the page, shot ${shotIndex(t)})`]);
    }
    {
      const zs = ZQA.filter(([, o]) => o.visible && (!o.parent || o.parent.visible !== false)).map(([nm, o]) => ({ nm, z: o.position.z, r: screenBox(o) })).filter(q => q.r);
      for (let i = 0; i < zs.length; i++) for (let j = i + 1; j < zs.length; j++) if (Math.abs(zs[i].z - zs[j].z) < .0004 && inter(zs[i].r, zs[j].r) > 0) issues.push([+t.toFixed(2), `Z-FIGHT ${zs[i].nm} / ${zs[j].nm} (z ${zs[i].z.toFixed(4)})`]);
    }
    for (const k of CARDS) {
      if (!k.root.visible) continue; const g = k.c.getContext('2d'), w = k.c.width, h = k.c.height;
      const A2 = d => { for (let i = 3; i < d.length; i += 4) if (d[i] > 8) return true; return false; };
      const L = A2(g.getImageData(0, 0, 1, h).data), R = A2(g.getImageData(w - 1, 0, 1, h).data), Tp = A2(g.getImageData(0, 0, w, 1).data);
      if (L || R || Tp) issues.push([+t.toFixed(2), `CARD CROP ${NAMES.get([...PARTS.keys()].find(q => q.root === k.root)) || 'card'}: ${[L && 'left', R && 'right', Tp && 'top'].filter(Boolean).join('+')}`]);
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
    if (ax1 > cx0 && cx1 > ax0) out.push(`Z-FIGHT pop#${i} and pop#${j} both at z=${a.z.toFixed(4)}`);
  }
  return out;
};
window.DBG = { TEX, POPS, post, T, SEG, DUR };

// ================= autoFrame + keepOnPage + applyGlides =================
const STATES = [[pock, pockState], [b1, t => babyState(0, t)], [b2, t => babyState(1, t)], [b3, t => babyState(2, t)], [bear, bearState], [goat, goatState], [hedge, hedgeState]];
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const W3 = (x, y, z) => S.localToWorld(new THREE.Vector3(x, y, z));
  const cornerOf = (card, st, px, py) => { const sc = card.hm / card.ch, lx = (px - card.ax * card.cw) * sc, ly = (card.ay * card.ch - py) * sc; return W3(st.x + lx, (st.y || 0) + ly, st.z); };
  const boxes = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0]; out.push([[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)));
    }
    return out;
  };
  const lbox = g => { const ge = g.geometry || g.children[0].geometry; ge.computeBoundingBox(); return ge.boundingBox; };
  const PROPB = { pump: lbox(pumpM), cart: lbox(cartPop.m) };
  const propPts = (b, x, y, z) => [W3(x + b.min.x, y + b.min.y, z), W3(x + b.max.x, y + b.min.y, z), W3(x + b.min.x, y + b.max.y, z), W3(x + b.max.x, y + b.max.y, z)];
  const items = t => {
    const out = [];
    const clueWin = t >= LN(20).start - .3 && t < LN(22).start - .25;
    const hookWin = t < LN(4).start - .05;
    const fingerWin = t >= LN(19).start - .1 && t < LN(20).start - .25;
    for (const [card, fn] of STATES) {
      if (clueWin && card !== pock) continue;
      if (hookWin && card !== pock && card !== b1 && card !== b2 && card !== b3) continue;
      if (fingerWin && card !== pock && card !== bear) continue;
      const st = fn(t); if (!st || (st.k ?? 1) < .95) continue;
      const [x0, y0, x1, y1] = PARTS.get(card)[0];
      out.push({ pts: [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)), card: [[0, 0], [card.cw, 0], [0, card.ch], [card.cw, card.ch]].map(([px, py]) => cornerOf(card, st, px, py)) });
    }
    if (!clueWin && !hookWin && !fingerWin) {
      const pp = pumpPos(t), p = propPts(PROPB.pump, pp.x, pp.y, pp.z); out.push({ pts: p, card: p, prop: 1 });
      const cp = propPts(PROPB.cart, ...CART_POS); out.push({ pts: cp, card: cp, prop: 1 });
    } else if (fingerWin) {
      const pp = pumpPos(t), p = propPts(PROPB.pump, pp.x, pp.y, pp.z); out.push({ pts: p, card: p, prop: 1 });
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
  for (let i = 0; i < SHOTS.length; i++) {
    const sh = SHOTS[i]; if (!sh.plain) continue;
    const t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR, ts = [sh.t + .12, (sh.t + t1) / 2, t1 - .12].filter(t => t > sh.t);
    if (!ts.length) continue;
    const k0 = sh.keys[0][1], k1 = sh.keys[sh.keys.length - 1][1];
    if (!bad(k0, ts.slice(0, 2)) && !bad(k1, ts.slice(1))) continue;
    for (const f of [1.06, 1.12, 1.2, 1.3, .94, 1.42, .88, 1.56]) {
      const a = scaleK(k0, f), b = scaleK(k1, f);
      if (!bad(a, ts.slice(0, 2)) && !bad(b, ts.slice(1))) { sh.keys[0][1] = a; sh.keys[sh.keys.length - 1][1] = b; sh.f = track(sh.keys); break; }
    }
  }
  FGH.clear(); FRAMEQA = { bad, visOf, boxes, items };
}
let FRAMEQA = null; autoFrame();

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
const GLIDEW = [];
function pageExempt(i) { const s = SHOTS[i]; return s.book || s.keys.some(([, k]) => k === OVER); }
function keepOnPage() {
  const { visOf, items } = FRAMEQA;
  const full = (k, ts) => {
    const n = [];
    for (const t of ts) items(t).forEach(it => {
      const r = visOf(k, it.pts), rc = it.card === it.pts ? r : visOf(k, it.card);
      if (!r || r.depth >= 1.3) { n.push(0); return; }
      n.push(r.vis >= .985 ? (it.prop || r.a[3] <= 966 ? 2 : 3) : rc && rc.vis > .002 ? 1 : 0);
    });
    return n;
  };
  const checkFor = (keys, ts) => { const want = full(keys[0], ts); return c => { let miss = 0; for (const k of keys) { const got = full(moveKey(k, c[1], c[2], c[3], c[4], c[5]), ts); want.forEach((w, j) => { if (w >= 2 && got[j] !== 2) miss++; if (got[j] === 1) miss += 10; }); } return miss; }; };
  const solve = (keys, check) => {
    const cands = [];
    for (let f = 1.09; f >= .5; f -= .03) for (const fov of [LENS, 18]) for (const de of [0, .06, .12, .18, .24, .3, -.06]) for (let dy = -.08; dy <= .0801; dy += .008) for (let dx = -.056; dx <= .0561; dx += .008) {
      if (keys.every(k => { const mk = moveKey(k, f, dx, dy, de, fov); return mk[1] > PG + .012 && mk[4] > PG - .002 && offPage(mk) === 0; }))
        cands.push([Math.abs(1 - f) + (Math.abs(dx) + Math.abs(dy)) * 10 + Math.abs(de) * 1.5 + (fov < LENS ? .3 : 0), f, dx, dy, de, fov]);
    }
    cands.sort((a, b) => a[0] - b[0]); let fb = null;
    for (const c of cands.slice(0, 4000)) { const miss = check ? check(c) : 0; if (miss === 0) return [...c.slice(1), 0]; if (!fb || miss < fb[5]) fb = [...c.slice(1), miss]; }
    return fb;
  };
  for (let i = 0; i < SHOTS.length; i++) {
    const s = SHOTS[i]; if (pageExempt(i)) continue;
    if (s.pre) s.keys[0][1] = SHOTS[i - 1].f(s.keys[0][0]);
    const own = s.keys.slice(s.pre ? 1 : 0), t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
    const ts = [s.t + .12, (s.t + t1) / 2, t1 - .12].filter(t => t > s.t && t < t1);
    const u = solve(own.map(([, k]) => k), checkFor(own.map(([, k]) => k), ts));
    if (u) for (const kk of own) kk[1] = moveKey(kk[1], u[0], u[1], u[2], u[3], u[4]);
    s.f = track(s.keys);
  }
  FGH.clear();
}
keepOnPage();

function applyGlides() {
  for (let i = 1; i < SHOTS.length; i++) {
    const s = SHOTS[i], pv = SHOTS[i - 1]; if (!s.plain || s.glide) continue;
    const a = pv.keys[pv.keys.length - 1][1], b = s.keys[0][1];
    const fa = Math.hypot(a[0] - a[3], a[1] - a[4], a[2] - a[5]), fb = Math.hypot(b[0] - b[3], b[1] - b[4], b[2] - b[5]);
    const hgt = Math.min(fa, fb) * 2 * Math.tan(15 * Math.PI / 180), far = Math.hypot(a[3] - b[3], a[4] - b[4]);
    if (far < .4 * hgt && Math.max(fa, fb) / Math.min(fa, fb) < 1.8) continue;
    let d = Math.min(1.1, s.t - pv.t - .5);
    for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && l.end > s.t - d && l.start < s.t) d = Math.min(d, s.t - l.end - .15);
    if (d < .5) continue;
    const trial = track([[s.t - d, pv.f(s.t - d)], ...s.keys]); let off = 0;
    for (let q = 0; q <= 12; q++) off = Math.max(off, offPage(trial(s.t - d + d * q / 12), .003));
    if (off > 0 && !pageExempt(i - 1)) continue;
    GLIDEW.push([s.t - d, s.t]);
    s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.f = track(s.keys); s.glided = true;
  }
  FGH.clear(); window.GLIDEW = GLIDEW;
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
