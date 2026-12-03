// The Baby Elephant Who Saved a Seat for Mouse — paper pop-up book, the whole film. Scene + timeline + window.render(t).
// Built from popup/walnut/main.js machinery (Story 17): every time comes from timeline.json, ?res=2 renders 4K, default 1080p.
// Two spreads: Spread A = Parade Street, late afternoon (shops + bakery, parade road, kerb, audience: Toad/Owl/Giraffe in the
// front row, Ada's armchair + Mouse's tiny stool behind them; lines 0-37); one page turn before line 38 -> Spread B = the
// Corner at Dusk (corner building, curved road, the yellow ribbon line, the blue paper elephant lantern; lines 38-65).
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track } from '../engine/lib.js';
import * as P from '../engine/props.js';
import { cv, GRAIN, setRes, INK } from '../engine/paper.js';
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
// colour grade on the finished picture (user 2026-12-02: "looking a little dull") — brighter, more saturated, no warm cast
const grade = new ShaderPass({
  uniforms: { tDiffuse: { value: null }, sat: { value: 1.32 }, con: { value: 1.07 }, bri: { value: .0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tDiffuse; uniform float sat, con, bri;
    void main(){ vec4 c = texture2D(tDiffuse, vUv); float l = dot(c.rgb, vec3(.2126, .7152, .0722));
      c.rgb = mix(vec3(l), c.rgb, sat); c.rgb = (c.rgb - .5) * con + .5 + bri; gl_FragColor = vec4(clamp(c.rgb, 0., 1.), c.a); }`,
});
post.composer.addPass(grade);

// ================= timing =================
await Promise.all(['500 40px Fredoka', '600 40px Fredoka', '700 40px Fredoka', '40px "Lilita One"'].map(f => document.fonts.load(f, 'Aa')));
const TL = await (await fetch('timeline.json')).json();
const LN = id => TL.lines.find(l => l.id === id);
const WD = (id, w, k = 0) => { const ws = LN(id).words.filter(x => x.w.toLowerCase().replace(/[^a-z']/g, '').startsWith(w)); if (!ws[k]) throw new Error(`word "${w}"#${k} not in line ${id}`); return ws[k].s; };
const DUR = TL.duration;
const talking = (id, t) => { const l = LN(id); if (t < l.start || t > l.end) return 0; for (const w of l.words) if (t >= w.s - .02 && t <= w.e) { const k = (t - w.s) / Math.max(.08, w.e - w.s); return Math.round((.35 + .65 * Math.abs(Math.sin(k * Math.PI * Math.max(1, Math.round((w.e - w.s) / .16))))) * 3) / 3; } return 0; };
const talkOf = sp => { const ids = TL.lines.filter(l => l.speaker === sp).map(l => l.id); return t => { for (const id of ids) { const v = talking(id, t); if (v) return v; } return 0; }; };
const adaTalk = talkOf('ADA'), mouseTalk = talkOf('MOUSE'), giraffeTalk = talkOf('GIRAFFE'), hedgeTalk = talkOf('HEDGEHOG');
const inLine = (id, t, pre = 0, post = 0) => t >= LN(id).start - pre && t <= LN(id).end + post;
const SEC = n => TL.lines.find(l => l.section === n).start;
const q5 = t => Math.floor(t * 5) / 5;

// book: cold open -> shuts on cover -> reopens on Spread A (Parade Street); page turn -> Spread B (Corner at Dusk) before
// line 38; closes at the end
const CLOSE0 = LN(0).end + .2, SHUT = CLOSE0 + 1.6, OPEN0 = SHUT + .7, OPEN1 = OPEN0 + 2.2, RISE0 = OPEN1 - 1.0; /* pop-ups rise while the page lays flat, seen from overhead (user wants smooth transitions) */
const END0 = WD(65, 'if') + .2, SHUT2a = WD(65, 'ask'), SHUT2 = SHUT2a + 1.3;
const TD = 2.6, turn = (a, from, to) => ({ a, b: a + TD, from, to });
const T1 = turn(LN(37).end + .5, 1, 2);
const TURNS = [T1];
const SEG = {
  1: [[-100, CLOSE0], [RISE0, T1.a - .25]],
  2: [[T1.b - .6, END0]],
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
const isSpreadB = t => t >= T1.a + .45;
const spOf = t => isSpreadB(t) ? 2 : 1;

// ================= the room (same desk as Stories 10-17) =================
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
  const g = x.createLinearGradient(0, cy - r, 0, cy + r); g.addColorStop(0, '#58bfff'); g.addColorStop(.6, '#a8e6ff'); g.addColorStop(.61, '#ffe0a0'); g.addColorStop(1, '#ffc878');
  x.fillStyle = g; x.fillRect(cx - r, cy - r, 2 * r, 2 * r); A.coverIcon(x, cx, cy + r * .02, r);
}, { cloth: '#5a4fb4', gold: '#ffe058', lines: [['The Baby Elephant', '104px "Lilita One"', .26], ['Who Saved a Seat', '104px "Lilita One"', .43], ['for Mouse', '112px "Lilita One"', .60], ['a Cucu Adventures pop-up book', '600 50px Fredoka', .80]] });
const book = makeBook(cover, '#5a4fb4'); scene.add(book.root);
const S = book.stage;

const PW = 2048 * RQ, PH = Math.round(PW * BD / BW), gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;
function page(fn) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return texOf(c); }
const TEX = {
  sky1: page(x => A.paradeStreetSky(x, PW, PH)),
  sky2: page(x => A.cornerDuskSky(x, PW, PH)),
  ground1: page(x => A.paradeStreetGround(x, PW, PH, gx, gz)),
  ground2: page(x => A.cornerDuskGround(x, PW, PH, gx, gz)),
};

// ================= static pop-up pieces =================
const POPS = [];
function popper(sp, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z); const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; g.add(m); S.add(g);
  const r = { sp, g, m, z, d: o.d ?? z * 3.0, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: x * 40, only: o.only,
    fg: o.fg ?? false, box: [-item.ax * item.w, item.ay * item.h - item.h, (1 - item.ax) * item.w, item.ay * item.h] };
  POPS.push(r); return r;
}
const popK = (r, t) => { let k = spreadK(r.sp, t, r.z, r.d); if (r.only) k = Math.min(k, r.only(t)); return k; };

// ---- Spread A: Parade Street (shops + bakery at the back, road z .062-.132, kerb, audience pavement in front) ----
const CHAIR_X = -.062, CHAIR_Z = .184, CHAIR_W = .132, CHAIR_H = CHAIR_W * .94, SEAT_Y = CHAIR_H * .48;
const STOOL_X = .012, STOOL_Z = .193, STOOL_H = .034 * .92, ON_STOOL = STOOL_H * .6;
const TOAD_X = .046, TOAD_Z = .149, OWL_X = .084, OWL_Z = .146, GIR_X = .124, GIR_Z = .139;
const ROAD_Z = .097;
popper(1, A.shopRow(.42, .145), 0, 0, .026, { d: .03 });
popper(1, A.buntingSpan(.40, .045), 0, .118, .044, { d: .05 });
popper(1, A.lampPost(.13), -.176, 0, .122, { d: .10, fg: true });
popper(1, A.flowerTub(.05), .182, 0, .205, { d: .12, fg: true });
popper(1, A.flowerTub(.05), -.185, 0, .214, { d: .12, fg: true });
popper(1, A.foldingSeat(.048), TOAD_X, 0, TOAD_Z - .004, { d: .10 });
// ---- Spread B: the Corner at Dusk ----
popper(2, A.cornerBuilding(.15, .15), -.15, 0, .052, { d: .04 });
popper(2, A.shopRow(.26, .118), .10, 0, .020, { d: .03 });
popper(2, A.lampPost(.14), .176, 0, .128, { d: .10, fg: true });
popper(2, A.flowerTub(.05), -.186, 0, .214, { d: .12, fg: true });
popper(2, A.flowerTub(.05), .186, 0, .222, { d: .12, fg: true });

// ================= moving props =================
const cut1 = it => { const m = cutMesh(it); S.add(m); return m; };
const chairM = cut1(A.adaChair(CHAIR_W));
const stoolFullM = cut1(A.tinyStool(.034, { ribbon: true, daisy: true }));
const stoolRibM = cut1(A.tinyStool(.034, { ribbon: true, daisy: false }));
const stoolPlainM = cut1(A.tinyStool(.034, { ribbon: false, daisy: false }));
const bagM = cut1(A.paperBag(.026, { steam: .4 }));
const basketM = cut1(A.picnicBasket(.040));
const bunM = cut1(A.raisinBun(.016));
const teacupM = cut1(A.adaTeacup(.030));
const petalM = cut1(A.lanternPetal(.020));
const ribbonLineM = cut1(A.yellowRibbonLine(.25, .04, { sag: .35 }));
const fishM = cut1(A.fishLantern(.085, { pole: false }));
const wheelM = cut1(A.paradeLantern(.068, { kind: 'combo', pole: false }));
const ELE_W = .15;
const eleOpenM = cut1(A.elephantLantern(ELE_W, { earsOpen: 1, poles: false }));
const eleShutM = cut1(A.elephantLantern(ELE_W, { earsOpen: 0, poles: false }));

// Lantern bearers baked into rows (one texture per stepped walk phase): every mouse holds a long pole up to the lantern.
const BEAR = A.CAST.LANTERN_BEARER.hm;
function bearerRow(n, wm, hm, phase, o = {}) {
  const tmp = cv(A.CHAR.W * RQ, A.CHAR.H * RQ), tx = tmp.getContext('2d');
  return P.cut(wm, hm, (x, Wp, Hp) => {
    const s = BEAR * (Wp / wm) / A.CHAR.H;
    for (let i = 0; i < n; i++) {
      const cx = n === 1 ? Wp / 2 : Wp * (.06 + i / (n - 1) * .88), small = o.ring && i === n - 1;
      const sc = s * (small ? .86 : 1);
      // long carrying pole from the paw up to the top of the row (the lantern's feet)
      const px = cx + 155.7 * sc, pTop = Hp - 560 * sc;
      if (!small) { x.beginPath(); x.moveTo(px, pTop + 6); x.lineTo(px, 0); x.lineWidth = 9; x.strokeStyle = INK; x.stroke(); x.lineWidth = 4.5; x.strokeStyle = A.PAL.wood || '#c98a4a'; x.stroke(); }
      tx.clearRect(0, 0, tmp.width, tmp.height);
      A.drawLanternBearer(tx, { walk: (phase / 4 + i * .27) % 1, holdPole: !small, variant: i % 4, scratchNose: !!o.scratch && i === 4, stretchUp: small, eyes: small ? 'happy' : 'open' });
      x.drawImage(tmp, cx - 620 * sc, Hp - 980 * sc, A.CHAR.W * sc, A.CHAR.H * sc);
    }
  }, { border: 6 });
}
const ROW_H = .052;
const eleRows = [0, 1, 2, 3].map(i => cut1(bearerRow(12, ELE_W + .02, ROW_H, i, { scratch: true })));
const eleRing = cut1(bearerRow(12, ELE_W + .02, ROW_H, 0, { scratch: true, ring: true }));
const fishRows = [0, 1, 2, 3].map(i => cut1(bearerRow(1, .05, .064, i)));
const wheelRows = [0, 1, 2, 3].map(i => cut1(bearerRow(1, .05, .058, i)));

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
const mk = (key, fn) => dynCard(A.CHAR.W, A.CHAR.H, A.CAST[key].hm, .5, A.CHAR.G / A.CHAR.H, fn);
const ada = mk('ADA', A.drawAda), mouse = mk('MOUSE', A.drawMouse), giraffe = mk('GIRAFFE', A.drawGiraffe), toad = mk('TOAD', A.drawToad),
  owl = mk('OWL', A.drawOwl), hedge = mk('HEDGEHOG', A.drawHedgehog), duck1 = mk('DUCKLING', A.drawDuckling), duck2 = mk('DUCKLING', A.drawDuckling),
  frog = mk('FROG', A.drawFrog);
const CAST_CARDS = [ada, mouse, giraffe, toad, owl, hedge, duck1, duck2, frog];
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
  tied: WD(8, 'tied'), tucked: WD(8, 'tucked'),
  climb15: WD(15, 'climbed'),
  bend: WD(21, 'ada'),
  crouch: WD(23, 'crouched'),
  lift: WD(26, 'lifted'), climb26: WD(26, 'mouse'),
  caught: WD(28, 'caught'), setDown: WD(28, 'set'),
  lay32: WD(32, 'lay'),
  stripe: WD(33, 'stripe'), spot: WD(33, 'spot'), wheel: WD(33, 'wheel'),
  basket: WD(35, 'moved'), cushion: WD(35, 'slid'),
  widened: WD(36, 'widened'),
  untie: WD(43, 'untied'), daisySafe: WD(43, 'daisy'),
  stretch: WD(44, 'stretched'),
  shuffle: WD(46, 'shuffled'), march: WD(46, 'marched'),
  bounce: WD(47, 'bounced'), laughed: WD(47, 'laughed'),
  brought: WD(48, 'brought'), offered: WD(48, 'offered'),
  fans: WD(50, 'fans'),
  forty: WD(53, 'forty'), scratch: WD(53, 'scratching'),
  lay55: WD(55, 'lay'),
  ring: WD(56, 'ring'), ding: WD(57, 'ding'),
  opened: WD(58, 'opened'), stars: WD(59, 'stars'), bun: WD(59, 'raisin'),
  rested: WD(62, 'rested'), petal: WD(63, 'petal'),
  moral: LN(64).start, bye: LN(65).start,
};
const PEEK = { button20: WD(20, 'button'), coat: WD(22, 'coat'), cush: WD(22, 'cushion'), bottom: WD(22, 'bottom') };

// ================= choreography helpers =================
const blinkAt = (t, o = 0) => { const p = (t + o) % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };
function along(t, keys) {
  if (t <= keys[0][0]) return { x: keys[0][1], y: keys[0][2], z: keys[0][3], moving: false };
  for (let i = 0; i < keys.length - 1; i++) {
    const [t0, ax, ay, az] = keys[i], [t1, bx, by, bz] = keys[i + 1];
    if (t < t1) {
      const k = keys[i + 1][4] === 'lin' ? seg(t, t0, t1) : eio(seg(t, t0, t1));
      const d = Math.hypot(bx - ax, by - ay, bz - az);
      return { x: lerp(ax, bx, k), y: lerp(ay, by, k), z: lerp(az, bz, k), moving: d > 1e-4 && k > 0 && k < 1 };
    }
  }
  const l = keys[keys.length - 1]; return { x: l[1], y: l[2], z: l[3], moving: false };
}
const legs = (t, on, amp = .32) => { if (!on) return {}; const f = Math.floor(t * 6) % 2; return { legL: f ? amp : -amp, legR: f ? -amp : amp, bob: f ? -6 : 0 }; };

// ---- the tiny stool (with Mouse) ----
// where the stool stands: ground beside the chair; on Ada's chair seat (26-28); Spread B back row, then the front (48)
function stoolState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15);
  let x = STOOL_X, y = 0, z = STOOL_Z, rot = 0, held = false;
  if (sp === 1) {
    if (t >= T.lift && t < T.lift + .9) held = true;                                   // in Ada's trunk (drawn on her card)
    else if (t >= T.lift + .9 && t < T.setDown) { x = CHAIR_X + .004; y = SEAT_Y; z = CHAIR_Z + .006; }
    if (inLine(27, t, 0, .4) && !held) rot = Math.sin(q5(t) * 22) * .14 * (1 - seg(t, LN(27).end - .3, LN(27).end + .4));
  } else {
    const a = along(t, [[0, -.084, 0, .168], [T.brought, -.084, 0, .168], [T.brought + 1.6, .024, 0, .206]]);
    x = a.x; z = a.z;
  }
  const kind = t < T.tied ? 'plain' : t < T.tucked ? 'rib' : t < T.untie ? 'full' : 'plain';
  return { k, x, y, z, rot, held, kind, vis: !held && k > .002 && (t < CLOSE0 || t >= OPEN0) };
}

// ---- Ada ----
function adaState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15), qt = q5(t);
  const p = { eyes: 'open', blink: blinkAt(qt, .4), mouth: 'smile', talk: adaTalk(t), brow: 'none', look: [.3, .1], turn: 0, pose: 'sit', sit: 1 };
  let x = CHAIR_X, y = SEAT_Y * .38, z = CHAIR_Z + .003, rot = 0;
  if (sp === 1) {
    if (t < CLOSE0) { p.look = [.6, .4]; p.eyes = 'happy'; }
    if (inLine(2, t)) { p.look = [.8, 0]; p.eyes = 'happy'; }
    if (inLine(3, t) || inLine(4, t)) { p.look = [.8, -.2]; p.mouth = 'grin'; }
    if (inLine(6, t)) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (inLine(7, t)) { p.look = [.7, .6]; }
    if (t >= T.tied - .4 && t <= LN(8).end + .2) { p.trunk = 'reach'; p.look = [.8, .5]; p.eyes = 'happy'; }
    if (inLine(12, t)) { p.pose = 'wave'; p.sit = 1; }
    if (inLine(13, t) || inLine(14, t)) { p.look = [.8, .5]; p.eyes = 'happy'; }
    if (inLine(16, t)) { p.look = [.2, -.5]; p.eyes = 'wide'; }
    if (inLine(17, t)) { p.pose = 'flapEars'; p.sit = 1; p.earsFlap = Math.floor(t * 5) % 2 ? 1 : .35; }
    if (inLine(18, t)) { p.look = [.8, .5]; p.mouth = 'grin'; }
    if (t >= T.bend && t < T.lift) {
      // off the chair, beside the stool: bend down, then crouch eye to eye with Mouse
      x = CHAIR_X + .016; y = 0; z = CHAIR_Z + .002; p.sit = 0; p.look = [.8, .3];
      p.pose = t < T.crouch ? 'bendDown' : 'lieDown';
      if (inLine(24, t)) { p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o'; }
      if (inLine(25, t, 0, 2)) { p.brow = 'sad'; p.mouth = 'worried'; }
    }
    if (t >= T.lift && t < T.lay32) {
      x = CHAIR_X + .016; y = 0; z = CHAIR_Z + .002; p.sit = 0; p.pose = 'stand'; p.look = [-.4, -.2];
      if (t < T.lift + .9) { p.pose = 'liftStool'; p.hold = 'stool'; p.ribbon = true; p.daisy = true; }
      if (inLine(27, t, 0, .3)) { p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o'; }
      if (t >= T.setDown - .3 && t < LN(28).end + .4) { p.pose = 'bendDown'; p.look = [.8, .4]; }
      if (t >= LN(29).start - .2) { p.pose = 'bendDown'; p.look = [.8, .4]; p.eyes = 'happy'; }
    }
    if (t >= T.lay32) {
      x = CHAIR_X + .016; y = 0; z = CHAIR_Z + .002; p.sit = 0; p.pose = 'lieDown'; p.look = [.8, -.1];
      if (t >= T.stripe - .3) { p.eyes = 'wide'; p.mouth = 'grin'; p.look = [.9, -.3]; }
    }
  } else {
    x = -.048; y = 0; z = .160; p.sit = 0; p.pose = 'stand'; p.look = [.4, 0];
    if (inLine(39, t) || inLine(40, t)) { p.look = [.9, .5]; }
    if (inLine(41, t) || inLine(42, t, 0, 1.6)) { p.look = [-.8, .6]; p.brow = 'up'; }
    if (t >= T.untie - .2 && t < T.untie + 1.2) { p.trunk = 'reach'; p.look = [-.8, .6]; p.eyes = 'happy'; }
    if (inLine(44, t) || inLine(45, t)) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (inLine(47, t, 0, .4)) { p.eyes = 'happy'; p.mouth = 'grin'; p.bob = -10; }
    if (t >= LN(49).start && t < LN(54).end) { p.look = [-.2, -.8]; p.eyes = 'wide'; p.mouth = 'o'; }
    if (inLine(52, t)) { p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.lay55) {
      const a = along(t, [[T.lay55, -.048, 0, .160], [T.lay55 + 1.3, -.066, 0, .199]]);
      x = a.x; z = a.z;
      if (a.moving) Object.assign(p, legs(t, true, .3));
      else { p.pose = 'lieDown'; p.look = [.6, -.6]; p.eyes = 'happy'; }
      if (inLine(56, t) || inLine(57, t)) { p.eyes = 'wide'; p.mouth = 'grin'; }
      if (inLine(60, t)) { p.look = [.9, 0]; }
      if (t >= T.rested) { p.look = [.5, .6]; }
      if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
    }
  }
  return { k, x, y, z, rot, pose: p, vis: k > .002 && (t < CLOSE0 || t >= OPEN0) };
}

// ---- Mouse ----
const MOUSE_WALK = [   // line 12: from the bakery door, along the back pavement, round the lamp-post side to the stool
  [LN(12).start + .3, -.046, 0, .040], [LN(12).start + 2.0, -.142, 0, .070, 'lin'], [LN(12).end + .4, -.142, 0, .209, 'lin'],
  [LN(13).start + 1.4, STOOL_X + .022, 0, .208],
];
function mouseState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15), qt = q5(t), st = stoolState(t);
  const p = { eyes: 'open', blink: blinkAt(qt, 1.3), mouth: 'smile', talk: mouseTalk(t), brow: 'none', look: [-.3, 0], turn: 0, pose: 'sit', sit: 1 };
  let x = st.x, y = st.y + ON_STOOL, z = st.z + .0025, rot = st.rot, vis = true;
  if (sp === 1) {
    if (t < CLOSE0) { p.pose = 'tiptoe'; p.sit = 0; }
    else if (t < LN(12).start + .3) vis = false;
    else if (t < T.climb15) {
      const a = along(t, MOUSE_WALK); x = a.x; y = 0; z = a.z; p.sit = 0; p.pose = a.moving ? 'walkBag' : 'stand'; p.hold = 'bag';
      if (a.moving) Object.assign(p, legs(t, true));
      else { p.bob = Math.floor(t * 4) % 2 ? -8 : 0; p.look = [-.6, -.3]; }
      if (inLine(14, t)) { p.pose = 'offerStar'; p.hold = 'bag'; p.eyes = 'happy'; p.bob = 0; }
    } else if (t < T.lift) {
      p.hold = t < LN(19).start ? 'bag' : null;
      if (t < T.climb15 + .45) { y = st.y + ON_STOOL * seg(t, T.climb15, T.climb15 + .45); p.pose = 'stand'; p.sit = 0; }
      if (inLine(16, t)) { p.look = [.3, -.6]; }
      if (inLine(18, t)) { p.look = [-.8, -.6]; }
      if (t >= LN(19).start) { p.pose = 'tiptoe'; p.sit = 0; p.look = [.2, -.5]; }
      if (inLine(20, t)) { p.pose = 'tiptoe'; p.mouth = 'smile'; }
      if (t >= T.bend) { p.pose = 'stand'; p.sit = 0; p.look = [-.8, 0]; p.eyes = 'happy'; }
    } else if (t < T.climb26 + .7) {
      // hops off while Ada lifts the stool, then climbs up onto it on the chair
      const u = seg(t, T.climb26, T.climb26 + .7), sx = STOOL_X + .026, sz = STOOL_Z + .004;
      x = lerp(sx, st.x, eio(u)); z = lerp(sz, st.z + .0025, u); y = lerp(0, SEAT_Y + ON_STOOL, eio(u)) + Math.sin(u * Math.PI) * .02;
      rot = 0; p.pose = 'stand'; p.sit = 0; p.hold = 'bag'; p.look = [-.6, -.4];
    } else if (t < T.setDown) {
      p.pose = 'stand'; p.sit = 0; p.hold = t < T.caught - .6 ? 'bag' : null; p.eyes = 'wide'; p.brow = 'up'; p.mouth = 'o';
    } else {
      if (t < T.setDown + .5) { p.pose = 'stand'; p.sit = 0; }
      if (inLine(30, t, 0, .2)) { p.pose = 'lookUp'; p.sit = 0; }
      if (inLine(31, t)) { p.pose = 'stand'; p.sit = 0; p.eyes = 'happy'; p.look = [-.8, -.3]; }
      if (t >= LN(33).start - .2) { p.look = [.4, -.4]; p.eyes = 'wide'; }
      if (t >= T.widened) { p.eyes = 'happy'; p.mouth = 'grin'; }
    }
  } else {
    p.look = [.6, 0];
    if (t < LN(43).start) p.hold = null;
    if (t >= T.daisySafe - .2 && t < T.offered + 1.6) p.hold = 'daisy';
    if (t >= T.brought && t < T.brought + 1.6) {
      // carries her stool to the front
      const a = along(t, [[T.brought, -.084, 0, .174], [T.brought + 1.6, .024, 0, .212]]); x = a.x; y = 0; z = a.z;
      p.pose = 'stand'; p.sit = 0; Object.assign(p, legs(t, true));
    }
    if (t >= T.offered - .1 && t < T.offered + 1.6) { p.pose = 'offerDaisy'; p.sit = 0; p.look = [-.8, 0]; }
    if (t >= LN(49).start && t < LN(54).start) { p.look = [-.3, -.8]; p.eyes = 'wide'; p.mouth = 'o'; }
    if (inLine(54, t, .1)) { p.pose = 'call'; p.sit = 0; }
    if (t >= LN(55).start && t < LN(58).start) { p.look = [-.2, -.8]; p.eyes = 'happy'; p.mouth = 'grin'; }
    if (t >= T.opened - .2 && t < T.stars) { p.pose = 'openBag'; p.sit = 0; }
    if (t >= T.stars && t < LN(59).end + .3) { p.pose = 'offerStar'; p.sit = 0; }
    if (inLine(61, t)) { p.eyes = 'happy'; p.look = [.8, 0]; }
    if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
  }
  return { k, x, y, z, rot, pose: p, vis: vis && k > .002 && (t < CLOSE0 || t >= OPEN0) };
}

// ---- the front row (A) / back row (B) ----
function giraffeState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15), qt = q5(t);
  const p = { eyes: 'open', blink: blinkAt(qt, 2.2), mouth: 'smile', talk: giraffeTalk(t), brow: 'none', look: [-.4, .2], turn: 0, pose: 'stand' };
  let x = GIR_X, y = 0, z = GIR_Z;
  if (sp === 1) {
    if (inLine(1, t, .1)) { p.look = [-.8, .4]; }
    if (inLine(3, t)) { p.pose = 'lookDown'; p.look = t < WD(3, 'then') ? [-.8, .7] : [.6, .8]; p.turn = t < WD(3, 'then') ? 0 : .6; }
    if (inLine(4, t)) { p.look = [-.6, .3]; p.eyes = 'happy'; }
    if (inLine(16, t) || inLine(17, t)) { p.look = [-.6, -.1]; p.eyes = 'happy'; }
    if (t >= LN(33).start) { p.look = [-.6, -.2]; }
    if (inLine(37, t)) { p.pose = 'lookDown'; p.look = [-.8, .5]; }
  } else {
    x = -.128; z = .1555;
    if (t >= T.stretch - .3) { p.pose = 'holdRibbon'; p.look = [.6, .4]; }
    if (inLine(47, t, 0, .4)) { p.pose = 'laugh'; }
    if (t >= LN(49).start && t < LN(58).start) { p.look = [-.6, -.2]; }
    if (t >= T.moral) { p.pose = 'laugh'; }
  }
  return { k, x, y, z, pose: p, vis: k > .002 && (t < CLOSE0 || t >= OPEN0) };
}
function toadState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15), qt = q5(t);
  const p = { eyes: 'open', blink: blinkAt(qt, 1.7), mouth: 'smile', brow: 'none', look: [-.2, 0], turn: 0, pose: 'sitBasket' };
  let x = TOAD_X, y = 0, z = TOAD_Z;
  if (sp === 1) {
    if (inLine(10, t)) { p.eyes = 'happy'; }
    if (t >= T.caught - .35 && t < LN(28).end + .5) { p.pose = 'catchBag'; p.hold = t >= T.caught ? 'bag' : null; p.sit = 1; }
    if (t >= T.basket - .1 && t < T.basket + 1.3) { p.pose = 'moveBasket'; p.look = [-.8, .2]; }
    if (t >= T.basket + 1.3) { p.pose = 'stand'; p.sit = 1; p.armL = [.3, .4]; p.armR = [.3, .4]; p.eyes = 'happy'; }
    if (t >= T.widened) x = TOAD_X - .010 * ss(seg(t, T.widened, T.widened + .6));
  } else {
    x = .136; z = .1612; p.pose = 'stand';
    if (t >= T.stretch - .3) { p.pose = 'holdRibbon'; p.look = [-.6, .4]; }
    if (inLine(47, t, 0, .4)) { p.pose = 'laugh'; }
    if (t >= T.bun) { p.pose = 'laugh'; }
  }
  return { k, x, y, z, pose: p, vis: k > .002 && (t < CLOSE0 || t >= OPEN0) };
}
function owlState(t) {
  const sp = spOf(t), k = spreadK(sp, t, .15), qt = q5(t);
  const p = { eyes: 'open', blink: blinkAt(qt, .9), mouth: 'smile', brow: 'none', look: [-.2, 0], turn: 0, pose: 'cushionHead' };
  let x = OWL_X, y = 0, z = OWL_Z;
  if (sp === 1) {
    if (t >= T.cushion) p.pose = 'cushionBack';
    if (t >= T.widened) x = OWL_X + .010 * ss(seg(t, T.widened, T.widened + .6));
  } else {
    x = .100; z = .1585; p.pose = 'cushionBack';
    if (inLine(47, t, 0, .4) || t >= T.moral) p.pose = 'laugh';
  }
  return { k, x, y, z, pose: p, vis: k > .002 && (t < CLOSE0 || t >= OPEN0) };
}
// ---- the small ones (Spread B) ----
function smallState(who, t) {
  const sp = spOf(t), k = spreadK(sp, t, .12), qt = q5(t);
  const p = { eyes: 'open', blink: blinkAt(qt, who * .7 + .3), mouth: 'smile', brow: 'none', look: [-.4, -.2], turn: 0, pose: 'stand' };
  const START = [[.034, .153], [.050, .149], [.065, .145], [.044, .1405]], END = [[.070, .214], [.092, .209], [.113, .204], [.050, .1965]];
  const t0 = [T.shuffle, T.march, T.march + .35, T.bounce][who], d = who === 3 ? 1.0 : 1.4;
  const u = seg(t, t0, t0 + d), x = lerp(START[who][0], END[who][0], eio(u)), z = lerp(START[who][1], END[who][1], eio(u));
  let y = 0;
  if (who === 0) { p.talk = hedgeTalk(t); if (inLine(39, t)) p.pose = 'talk'; if (inLine(40, t)) p.pose = 'lookUp'; if (u > 0 && u < 1) { p.pose = 'shuffle'; Object.assign(p, legs(t, true, .3)); } }
  if (who === 1 || who === 2) { p.variant = who - 1; if (u > 0 && u < 1) { p.pose = 'march'; Object.assign(p, legs(t, true, .45)); } }
  if (who === 3) {
    p.pose = 'sit';
    if (u > 0 && u < 1) { y = Math.sin(u * Math.PI) * .075; p.pose = u < .12 ? 'bounceCrouch' : u < .88 ? 'bounceAir' : 'bounceLand'; }
    if (t >= T.offered + .5) { p.pose = 'holdDaisy'; }
  }
  if (inLine(47, t, -.6, .4) && who !== 3) { p.pose = 'laugh'; }
  if (t >= LN(49).start && t < LN(58).start) { p.look = [-.2, -.8]; p.eyes = 'happy'; }
  if (t >= T.moral) { p.eyes = 'happy'; p.mouth = 'grin'; }
  return { k, x, y, z: z + who * .0025, pose: p, vis: sp === 2 && k > .002 };
}

// ---- lanterns on the road ----
function fishState(t) { const a = along(t, [[0, -.25, 0, 0], [LN(16).start - .3, -.25, 0, 0], [LN(16).end + .2, .0, 0, 0, 'lin'], [LN(20).end, .095, 0, 0, 'lin'], [LN(22).end, .25, 0, 0, 'lin']]); return { x: a.x, on: t > LN(16).start - .3 && t < LN(22).end && !isSpreadB(t) }; }
function wheelState(t) {
  const a = seg(t, LN(28).start - .2, LN(28).end + .8), b = seg(t, LN(33).start - 1.0, LN(37).end + .2);
  if (a > 0 && a < 1) return { x: lerp(-.25, .25, a), on: true };
  if (b > 0 && b < 1) return { x: lerp(-.24, .24, b), on: true };
  if (t < CLOSE0) return { x: .046, on: true };
  return { x: 0, on: false };
}
function eleState(t) {
  const a = along(t, [[0, -.36, 0, .086], [LN(49).start, -.36, 0, .086, 'lin'], [LN(50).start, -.050, 0, .086], [LN(57).end, .030, 0, .086, 'lin'], [LN(58).start + 2.6, .30, 0, .086, 'lin']]);
  const on = isSpreadB(t) && t >= LN(49).start - .1 && a.x < .26 && a.x > -.34;
  return { x: a.x, z: a.z, on, walking: a.moving, ears: t >= T.fans - .15 ? 1 : 0 };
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
const OVER = [.0, .27, .74, .0, .08, .12, 31, 2.4];

// Spread A framings
const WIDE_A  = fit(-0.004, -0.004, 0.150, 0.168, { e: 0.26, aper: 2.2 }); // everyone + road + shops
const TWO_GA  = fit( 0.030,  0.000, 0.142, 0.170, { e: 0.27 });              // Ada in her chair, the stool, Giraffe
const SEATS   = fit(-0.030, -0.002, 0.118, 0.186, { e: 0.27 });              // Ada's chair + the stool (+ Toad behind)
const MOUSE_SH= fit( 0.020,  0.002, 0.078, 0.188, { e: 0.28 });              // Mouse on her stool, Toad's coat behind her
const ROW     = fit( 0.080,  0.000, 0.140, 0.148, { e: 0.27 });              // the front row: Toad, Owl, Giraffe
const ROAD    = fit( 0.030,  0.000, 0.150, 0.130, { e: 0.25 });              // the road with a lantern passing + the front row
const ADA_LOW = fit(-0.018, -0.016, 0.084, 0.190, { e: 0.29 });              // Ada bent/lying, eye to eye with Mouse
const ADA_LOW2= fit(-0.018,  0.000, 0.118, 0.190, { e: 0.28 });              // the same with headroom for bubbles
const MOUSE_T = fit(-0.020,  0.000, 0.190, 0.188, { e: 0.27 });              // Mouse looking up at Ada, room above for her long line
const BAKERY  = fit(-0.046,  0.000, 0.128, 0.050, { e: 0.24 });              // Mouse's bakery at the back of the street
const WIDE_HI = fit(-0.004, -0.004, 0.235, 0.168, { e: 0.26, aper: 2.2 }); // chapter-sign gaps: headroom for the sign
const GAP     = fit( 0.030,  0.000, 0.105, 0.168, { e: 0.27 });              // Ada lying + Mouse + the gap between Toad and Owl
// Spread B framings
const WIDE_B  = fit( 0.000, -0.004, 0.170, 0.160, { e: 0.25, aper: 2.2 }); // the crowd + the road + the corner
const SMALL_B = fit( 0.086,  0.000, 0.068, 0.152, { e: 0.28 });              // the hedgehog, ducklings and the tiny frog
const LEFT_B  = fit(-0.075,  0.000, 0.120, 0.165, { e: 0.27 });              // Toad, Mouse on her stool, Ada
const CROWD_B = fit( 0.000, -0.002, 0.140, 0.178, { e: 0.27 });              // the ribbon line across the whole crowd
const LANT    = fit(-0.010, -0.026, 0.225, 0.110, { e: 0.24 });              // the blue paper elephant on the road
const FRONT_R = fit(-0.010, -0.010, 0.125, 0.200, { e: 0.28 });              // Mouse at the front + Ada lying beside her
const WIDE_BHI= fit( 0.000, -0.004, 0.240, 0.160, { e: 0.25, aper: 2.2 }); // Spread B chapter-sign gaps
const LOOKUP  = fit( 0.000, -0.012, 0.190, 0.150, { e: 0.24 });              // Ada + Mouse low, the lantern above them

// --- 0: hook over the cold open + book shut/open ---
shot(0, MOUSE_SH, 1);
shotK(CLOSE0 - .2, [
  [CLOSE0 - .2, fit(.02, -.02, .26, .15, { aper: 2.1 })],
  [SHUT + .3, [.0, .36, .6, .0, .03, .15, 32, 2.8]],
  [OPEN0, [.0, .4, .58, .0, .03, .15, 32, 3.0]],
  [OPEN1 + .2, OVER],
], 1.3);
// the book opens and the camera glides from overhead straight onto Ada + Giraffe (a 1.6 s wide shot in between had to cut)
shot(OPEN1 + .2, TWO_GA, 1, 1.4);
// --- 1-7: is that seat taken? / the drum / the promise ---
shot(LN(5).start - .1, WIDE_A, 1);
shot(LN(6).start - .1, SEATS, 1);
shot(LN(7).start - .1, SEATS, 1);
shot(LN(7).end + .15, WIDE_HI, 1);
// --- 8-12: ribbon + daisy, the bakery, the front row, Mouse on her way ---
shot(LN(8).start - .4, SEATS, 1);
shot(LN(10).start - .1, ROW, 1);
shot(LN(12).start - .1, WIDE_A, 1);
shot(LN(12).end + .3, WIDE_HI, 1);
// --- 13-20: Mouse arrives, the fish lantern, "a very fine brown button" ---
shot(LN(13).start - .1, SEATS, 1);
shot(LN(14).start - .1, MOUSE_SH, 1);
shot(LN(15).start - .1, SEATS, 1);
shot(LN(16).start - .1, ROAD, 1);
shot(LN(17).start - .1, SEATS, 1);
shot(LN(19).start - .1, MOUSE_SH, 1);
// --- 21-25: Ada bends down, sees what Mouse sees ---
shot(LN(21).start - .1, ADA_LOW, 1);
shot(LN(25).end + .3, WIDE_HI, 1);
// --- 26-32: stool on the chair, the wobble, "Sit on my head!", Ada lies down ---
shot(LN(26).start - .2, SEATS, 1);
shot(LN(29).start - .1, ADA_LOW2, 1);
shot(LN(30).start - .1, MOUSE_T, 1);
shot(LN(32).start - .1, ADA_LOW, 1);
// --- 33-37: through the gap ---
shot(LN(32).end + .2, WIDE_HI, 1);
shot(LN(33).start - .2, GAP, 1);
shot(LN(34).start - .1, WIDE_A, 1);
shot(LN(35).start - .1, GAP, 1);
shot(LN(37).start - .1, WIDE_A, 1);
// --- PAGE TURN -> Spread B ---
shotK(T1.a + .1, [[T1.a + .1, OVER], [T1.b, OVER]], .45);
shot(T1.b + .1, WIDE_B, 1, 1.0);
shot(LN(39).start - .2, SMALL_B, 1);
shot(LN(41).start - .1, CROWD_B, 1);
shot(LN(42).start - .1, WIDE_B, 1);
shot(LN(43).start - .1, CROWD_B, 1);
shot(LN(44).start - .1, CROWD_B, 1);
shot(LN(48).end + .3, WIDE_BHI, 1);
shot(LN(49).start - .1, LANT, 1);
shot(LN(54).start - .1, LOOKUP, 1);
shot(LN(55).start - .1, CROWD_B, 1);
shot(LN(56).start - .1, LOOKUP, 1);
shot(LN(57).end + .3, WIDE_BHI, 1);
shot(LN(58).start - .1, FRONT_R, 1);
shot(LN(59).start - .1, CROWD_B, 1);
shot(LN(60).start - .1, FRONT_R, 1);
shot(LN(64).start - .2, CROWD_B, 1);
shotK(END0 - .2, [
  [END0 - .2, fit(-.02, -.02, .26, .15, { aper: 2.1 })],
  [SHUT2a, fit(.0, 0, .2, .19, { aper: 2.6 })],
  [SHUT2 + .4, [.0, .36, .6, .0, .03, .15, 32, 2.8]],
  [DUR, [.0, .4, .58, .0, .03, .15, 32, 3.0]],
], .6);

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
const chap = (n, title, o = {}) => ({ t0: SEC(n) - 1.2, t1: SEC(n) + 2.0, rib: `Chapter ${n}`, title, big: 48, y: 100, ...o });
const SIGNS = [
  { ...chap(1, 'A Tiny Stool for Mouse'), t0: OPEN0 + .2, t1: LN(1).start - .4, x: 760, big: 46 },
  { ...chap(2, 'Ribbon, Daisy and the Front Row'), x: 1180, t0: LN(7).end + .2, t1: LN(8).start - 1.0 },
  { ...chap(3, 'A Very Fine Brown Button'), x: 1180, t0: LN(12).end + .3, t1: LN(13).start - .8 },
  { ...chap(4, 'Feet on Something Firm'), x: 1180, t0: LN(25).end + .2, t1: LN(26).start - .5 },
  { ...chap(5, 'A Slice Through the Gap'), x: 1180, t0: LN(32).end + .2, t1: LN(33).start - .5 },
  { t0: LN(34).start - .05, t1: LN(34).end + 1.3, rib: 'Join in!', title: 'Look through your fingers!', big: 54, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(6, 'A Ribbon Along the Front'), t0: T1.b + .1, t1: LN(38).start + 1.2 },
  { t0: LN(42).start - .05, t1: LN(42).end + 1.3, rib: 'Join in!', title: 'What else can a ribbon do?', big: 54, y: 118, col: '#ffb347', ...PURP, x: 1180 },
  { ...chap(7, 'Forty-Eight Busy Pink Feet'), t0: LN(48).end + .3, t1: LN(49).start - .3 },
  { ...chap(8, 'Cinnamon Stars and a Petal'), t0: LN(57).end + .3, t1: LN(58).start - .3 },
];
const ACTIONS = [
  { t0: LN(27).start + .1, text: 'wobble!', p: [1300, 300], col: ['#fff35a', '#ff8a2e'], d: 1.2, size: 110 },
  { t0: T.ding - .05, text: 'ding!', p: [1250, 300], col: ['#e8f8ff', '#58c4ff'], d: 1.2, size: 120 },
];
const PEEKIMG = {
  button: A.peekView(480, 'button').c, cushion: A.peekView(480, 'cushion').c, bottom: A.peekView(480, 'bottom').c,
  stripe: A.peekView(480, 'gap', { which: 'stripe' }).c, spot: A.peekView(480, 'gap', { which: 'spot' }).c,
  wheel: A.peekView(480, 'gap', { which: 'wheel' }).c, all: A.peekView(480, 'gap', { which: 'all' }).c, feet: A.peekView(480, 'feet').c,
};
const PEEKS = [
  [PEEK.button20 - .1, LN(20).end + .5, 'button'],
  [PEEK.coat - .1, PEEK.cush - .15, 'button'], [PEEK.cush - .1, PEEK.bottom - .15, 'cushion'], [PEEK.bottom - .1, LN(22).end + .5, 'bottom'],
  [T.stripe - .1, T.spot - .15, 'stripe'], [T.spot - .1, T.wheel - .15, 'spot'], [T.wheel - .1, LN(33).end + .4, 'wheel'],
  [T.widened + .3, LN(36).end + .3, 'all'],
  [T.forty - .1, LN(53).end + .3, 'feet'],
];

// ================= sound events (for mix.py) =================
const EV = [], ev = (t, type, o = {}) => EV.push({ t, type, ...o });
ev(CLOSE0 + .05, 'fold', { d: 1.0 }); ev(SHUT - 1.1, 'creak', { d: 1.0 }); ev(SHUT, 'thump'); ev(SHUT + .02, 'puff'); ev(SHUT - .4, 'musicdip', { d: 1.8 });
ev(OPEN0, 'creak', { d: 1.6 }); ev(OPEN1 - .15, 'thump'); ev(OPEN0 + .6, 'sparkle', { d: 2.2 });
ev(WD(5, 'drum'), 'drum', { far: true }); ev(WD(5, 'drum') + 1.3, 'drum', { far: true });
ev(T.tied, 'rustle'); ev(T.tucked + .2, 'pop');
[0, .55, 1.1, 1.65, 2.2, 2.75, 3.3, 3.85].forEach(d => ev(LN(12).start + .5 + d, 'patter'));
ev(T.climb15 + .1, 'woodtap');
[LN(16).start + .2, LN(16).start + 1.5, LN(16).start + 2.8, LN(17).start + .6].forEach(t => ev(t, 'drum'));
ev(LN(17).start + .1, 'flap');
for (const [a, , kind] of PEEKS) ev(a + .1, 'pop');
ev(T.lift + .1, 'woodtap'); ev(T.lift + .9, 'clonk', { soft: true });
ev(LN(27).start, 'wobble'); ev(LN(27).start + .2, 'creak', { d: .9 });
ev(T.caught - .5, 'whoosh'); ev(T.caught, 'land'); ev(T.setDown + .3, 'woodtap'); ev(LN(28).end - 1.6, 'jingle');
ev(T.lay32 + .3, 'thump');
ev(T.stripe - .6, 'drum'); ev(T.basket + .2, 'rustle'); ev(T.cushion + .2, 'puff');
ev(T1.a, 'fold', { d: .5 }); ev(T1.a + .45, 'page', { d: T1.b - T1.a - .7 });
ev(LN(40).start + 1.3, 'quack'); ev(LN(40).start + 2.4, 'croak-small');
ev(T.untie + .1, 'rustle'); ev(T.stretch + .3, 'swish');
[0, .4, .8, 1.2].forEach(d => ev(T.shuffle + d, 'patter'));
ev(T.march + .1, 'quack'); [0, .3, .6, .9, 1.2].forEach(d => ev(T.march + d, 'step'));
ev(T.bounce + .1, 'boing'); ev(T.bounce + 1.0, 'land'); ev(T.laughed, 'cheer');
ev(T.brought + 1.6, 'woodtap'); ev(T.offered + .2, 'sparkle', { d: 1.0 });
ev(LN(49).start + .2, 'drum'); ev(LN(49).start + 1.6, 'drum'); ev(T.fans, 'flutter', { d: .8 }); ev(T.fans + .1, 'sparkle', { d: 1.4 });
[0, .45, .9, 1.35, 1.8].forEach(d => ev(LN(51).start + .3 + d, 'patter'));
ev(T.lay55 + 1.3, 'thump');
ev(T.ding, 'ding');
ev(T.opened, 'rustle'); ev(T.stars, 'pop'); ev(T.bun, 'pop');
ev(T.petal, 'sparkle', { d: 1.4 });
ev(T.moral, 'sparkle', { d: 1.4 }); ev(T.moral + 1.6, 'cheer');
ev(END0, 'fold', { d: 1.3 }); ev(SHUT2 - .4, 'fold', { d: .3 }); ev(SHUT2a, 'creak', { d: 1.2 }); ev(SHUT2, 'thump'); ev(SHUT2 + .02, 'puff'); ev(WD(65, 'subscribe'), 'sparkle', { d: 1.2 });
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

PUFFS.push([SHUT, 0, .03, .15, 2.4], [OPEN1 - .1, 0, 0, .14, 1.8], [T.bounce + 1.0, .004, .004, .208, .6], [SHUT2, 0, .004, .29, 1.6]);
SPARK.push([T.fans, 0, .10, .086, 1.6], [T.ding, .03, .07, .09, 1.2], [T.petal, .004, .004, .218, .9], [T.moral, 0, .05, .18, 1.3], [WD(65, 'subscribe'), 0, .05, .2, 1.4]);

// ================= render =================
const VOICE_ONLY = new Set();
const STATES = [[ada, adaState], [mouse, mouseState], [giraffe, giraffeState], [toad, toadState], [owl, owlState],
  [hedge, t => smallState(0, t)], [duck1, t => smallState(1, t)], [duck2, t => smallState(2, t)], [frog, t => smallState(3, t)]];
const putM = (m, vis, x, y, z, k, rot = 0) => { m.visible = vis && k > .002; if (!m.visible) return; m.position.set(x, y, z); m.rotation.set(-(Math.PI / 2) * (1 - k), 0, rot); m.scale.setScalar(Math.max(.01, k)); };

window.render = function (t) {
  const shut = t < OPEN0 ? 1 - eio(seg(t, SHUT - 1.1, SHUT)) : t < SHUT2a ? eio(seg(t, OPEN0, OPEN1)) : 1 - eio(seg(t, SHUT2a, SHUT2));
  book.setOpen(Math.PI / 2 * shut + (t > OPEN1 - .2 && t < OPEN1 + .5 ? Math.sin(seg(t, OPEN1 - .2, OPEN1 + .5) * Math.PI) * -.03 : 0));
  const trn = turningAt(t), SKYT = { 1: TEX.sky1, 2: TEX.sky2 }, GRT = { 1: TEX.ground1, 2: TEX.ground2 }, spn = spOf(t);
  book.groundMat.map = GRT[spn]; book.backMat.map = trn ? SKYT[trn.from] : SKYT[spn]; book.groundMat.needsUpdate = book.backMat.needsUpdate = true;
  if (trn) {
    const lf = book.leafFront.material, lb = book.leafBack.material;
    lf.map = lf.emissiveMap = GRT[trn.from]; lb.map = lb.emissiveMap = SKYT[trn.to]; lf.needsUpdate = lb.needsUpdate = true;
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
  const open = !(t >= CLOSE0 && t < OPEN0);
  const k1 = S1(t, .14), k2 = S2(t, .14), A1 = !isSpreadB(t) && open, B2 = isSpreadB(t);
  const qt = q5(t), wf = Math.floor(t * 5) % 4;

  // --- Ada's chair (wobbles at 27) ---
  const chairRot = inLine(27, t, 0, .4) ? Math.sin(q5(t) * 22 + 1) * .05 * (1 - seg(t, LN(27).end - .3, LN(27).end + .4)) : 0;
  putM(chairM, A1, CHAIR_X, 0, CHAIR_Z, k1, chairRot);
  // --- the stool ---
  const ss0 = stoolState(t);
  for (const [m, kind] of [[stoolFullM, 'full'], [stoolRibM, 'rib'], [stoolPlainM, 'plain']]) putM(m, open && ss0.vis && ss0.kind === kind, ss0.x, ss0.y, ss0.z, ss0.k, ss0.rot);
  // --- the paper bag: by the stool while Mouse is on tiptoe, flying to Toad (28), in Spread B by Mouse's stool until 58 ---
  {
    let vis = false, x = 0, y = 0, z = 0, rot = 0, k = k1;
    if (A1 && t >= LN(19).start && t < T.lift) { vis = true; x = STOOL_X - .024; z = STOOL_Z + .006; }
    else if (A1 && t >= T.caught - .6 && t < T.caught) { const u = seg(t, T.caught - .6, T.caught); vis = true; x = lerp(CHAIR_X + .01, TOAD_X - .004, u); y = lerp(SEAT_Y + .04, .03, u) + Math.sin(u * Math.PI) * .03; z = u < .8 ? .2 : lerp(.2, TOAD_Z + .008, (u - .8) / .2); rot = u * 4; }
    else if (A1 && t >= LN(28).end + .5) { vis = true; x = TOAD_X - .028; z = TOAD_Z + .008; }
    else if (B2 && t < T.opened - .2) { const st = stoolState(t); vis = t < T.brought || t >= T.brought + 1.6; x = st.x - .024; z = st.z + .004; k = k2; }
    putM(bagM, vis, x, y, z, k, rot);
  }
  // --- Toad's basket on Ada's empty chair (35+) ---
  putM(basketM, A1 && t >= T.basket + 1.1, CHAIR_X + .02, SEAT_Y, CHAIR_Z + .009, k1);
  // --- Spread B small props ---
  putM(teacupM, B2 && t >= LN(40).start && t < T.bounce, .078, 0, .1435, k2);
  putM(bunM, B2 && t >= T.bun - .1, .116, .014, .1645, k2);
  putM(petalM, B2 && t >= T.rested - .2, .004, 0, .218, k2);
  {
    const u = ss(seg(t, T.stretch, T.stretch + 1.2));
    ribbonLineM.visible = B2 && u > .01 && k2 > .002;
    if (ribbonLineM.visible) { ribbonLineM.position.set(0, .030, .182); ribbonLineM.rotation.set(-(Math.PI / 2) * (1 - k2), 0, 0); ribbonLineM.scale.set(Math.max(.01, u * k2), k2, k2); }
  }
  // --- lanterns on the road ---
  {
    const f = fishState(t), fon = f.on && open && Math.abs(f.x) < .215;
    putM(fishM, fon, f.x, .030, ROAD_Z - .002, k1);
    fishRows.forEach((m, i) => putM(m, fon && i === wf, f.x - .004, 0, ROAD_Z + .002, k1));
    const w = wheelState(t), won = w.on && open && !isSpreadB(t) && Math.abs(w.x) < .215;
    putM(wheelM, won, w.x, .030, ROAD_Z - .006, k1);
    wheelRows.forEach((m, i) => putM(m, won && i === wf, w.x - .004, 0, ROAD_Z - .002, k1));
    const e = eleState(t), ringing = t >= T.ring - .2 && t < T.ding + 1.2;
    putM(eleOpenM, e.on && e.ears === 1, e.x, ROW_H - .35 * ELE_W * .9, e.z - .004, k2);
    putM(eleShutM, e.on && e.ears === 0, e.x, ROW_H - .35 * ELE_W * .9, e.z - .004, k2);
    const ef = e.walking ? wf : 0;
    eleRows.forEach((m, i) => putM(m, e.on && !ringing && i === ef, e.x, 0, e.z, k2));
    putM(eleRing, e.on && ringing, e.x, 0, e.z, k2);
  }

  // --- characters ---
  const st = STATES.map(([, fn]) => fn(t));
  STATES.forEach(([c], i) => {
    const s = st[i]; c.root.visible = s.k > .002 && s.vis !== false;
    if (!c.root.visible) { shadows[i].visible = false; return; }
    c.pose(s.pose); c.box = poseBox(c, s.pose);
    c.root.position.set(s.x, s.y, s.z);
    c.root.rotation.set(-(Math.PI / 2) * (1 - s.k), 0, s.rot || 0);
    shadows[i].visible = Math.abs(s.y) < .002;
    shadows[i].position.set(s.x, s.y + .0004, s.z + .002);
    shadows[i].scale.setScalar(s.k);
  });

  // --- lights (warmer at dusk) ---
  const lit = t < OPEN0 ? 1 - seg(t, SHUT - 1.1, SHUT) : t < SHUT2a ? seg(t, OPEN0, OPEN1) : 1 - seg(t, SHUT2a, SHUT2);
  const dusk = isSpreadB(t) ? 1 : 0;
  sun2.color.set(dusk ? '#fff0e0' : '#ffffff'); sun2.intensity = (dusk ? 2.3 : 2.6) * lit + .25; sun2.position.set(-.35, .6, .75);
  spot.intensity = (1 - lit) * 1.1 + .2; hemi.color.set(dusk ? '#eee6ff' : '#e4f2ff'); hemi.intensity = .25 + .55 * lit;
  scene.environmentIntensity = .42 * (1 - lit) + .35 * lit; scene.backgroundIntensity = .3;

  // --- camera ---
  const C = camAt(t); cam.position.copy(C.pos); cam.fov = C.fov;
  cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); camQ.copy(cam.quaternion);
  post.dof.focus = C.pos.distanceTo(C.tgt); post.dof.aper = C.aper * R3 / RQ; post.dof.maxCoc = 14 * R3;
  post.vig.uniforms.warm.value = 0; post.vig.uniforms.amt.value = .2; post.bloom.strength = dusk ? .14 : .09;
  if (!QAFAST) for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true); if (!QAFAST) post.composer.render();

  // --- overlay anchors ---
  const an = {}, face = (card, c, r) => { const a = toScreen(card.at(...c)), b2 = toScreen(card.at(c[0] + r, c[1])); return a && b2 ? { c: a, r: Math.abs(b2[0] - a[0]) } : null; };
  if (ada.root.visible) an.ADA = face(ada, A.charFace(st[0].pose, 'ada'), A.CHAR_PTS.r);
  if (mouse.root.visible) an.MOUSE = face(mouse, A.charFace(st[1].pose, 'mouse'), A.CHAR_PTS.r);
  if (giraffe.root.visible) an.GIRAFFE = face(giraffe, A.charFace(st[2].pose, 'giraffe'), A.CHAR_PTS.r);
  if (hedge.root.visible) an.HEDGEHOG = face(hedge, A.charFace(st[5].pose, 'hedgehog'), A.CHAR_PTS.r);

  // peek views: on the side of the frame away from Mouse (and Ada)
  const mPos = mouse.root.visible ? toScreen(mouse.at(620, 500)) : null;
  const faces = [];
  for (const [card, fp, kind] of [[ada, st[0].pose, 'ada'], [mouse, st[1].pose, 'mouse'], [giraffe, st[2].pose, 'giraffe'], [toad, st[3].pose, 'toad'], [owl, st[4].pose, 'owl']]) if (card.root.visible) { const f = face(card, A.charFace(fp, kind), A.CHAR_PTS.r); if (f) faces.push([f.c[0] - f.r, f.c[1] - f.r, f.c[0] + f.r, f.c[1] + f.r]); }
  const peeks = PEEKS.filter(([a, b]) => t >= a - .05 && t <= b + .35).map(([a, b, kind]) => ({ t0: a, t1: b, img: PEEKIMG[kind], at: peekAt(a, mPos, faces), r: 165 }));
  LASTFACES = faces;

  OX.setTransform(RQ, 0, 0, RQ, 0, 0); OX.clearRect(0, 0, W, H);
  HUD.draw(OX, t, {
    TL, an, DUR, signs: SIGNS, actions: ACTIONS,
    shot: shotIndex(t), shotT: SHOTS[shotIndex(t)].t,
    chars: charRects(), memory: [{ t0: LN(9).start + .1, t1: LN(9).end - .1, at: [1225, 270], img: memBakery, s: .7, puffs: [[-260, 175, 22], [-315, 220, 15]] }], rings: null, peeks,
    sub: { t0: WD(65, 'subscribe') - .1, y: 870 },
  });
};
const PEEKAT = new Map(); let LASTFACES = [];
const memBakery = (() => {
  const c = cv(560, 400), x = c.getContext('2d'); x.lineCap = 'round'; x.lineJoin = 'round';
  // a warm bakery oven with loaves going in, and Mouse in her apron beside it
  x.fillStyle = '#d9824a'; x.strokeStyle = INK; x.lineWidth = 7; x.beginPath(); x.roundRect(250, 90, 250, 230, 30); x.fill(); x.stroke();
  x.fillStyle = '#3a2a24'; x.beginPath(); x.roundRect(285, 170, 180, 110, 50); x.fill();
  const fire = x.createRadialGradient(375, 260, 10, 375, 250, 110); fire.addColorStop(0, '#fff2a0'); fire.addColorStop(.5, '#ffb03a'); fire.addColorStop(1, 'rgba(255,120,40,0)');
  x.fillStyle = fire; x.beginPath(); x.roundRect(290, 175, 170, 100, 46); x.fill();
  for (const [lx, ly] of [[330, 236], [400, 230]]) { x.fillStyle = '#e8a050'; x.beginPath(); x.ellipse(lx, ly, 40, 20, 0, 0, TAU); x.fill(); x.lineWidth = 5; x.stroke(); }
  x.fillStyle = '#f4c070'; x.beginPath(); x.ellipse(375, 115, 60, 22, 0, 0, TAU); x.fill(); x.lineWidth = 5; x.stroke();
  const m = cv(A.CHAR.W * RQ, A.CHAR.H * RQ); A.drawMouse(m.getContext('2d'), { pose: 'stand', eyes: 'happy', mouth: 'grin', armR: [1.3, .3] });
  x.drawImage(m, -70, -10, 440, 440 * A.CHAR.H / A.CHAR.W);
  return c;
})();
function peekAt(t0, mPos, faces = []) {
  if (PEEKAT.has(t0)) return PEEKAT.get(t0);
  const cr = charRects(), cands = [[1520, 330], [470, 360], [1540, 560], [450, 580], [960, 290], [760, 290], [1200, 270]];
  let best = cands[0], bestV = 1e12;
  for (const c of cands) {
    const r = [c[0] - 200, c[1] - 200, c[0] + 200, c[1] + 200];
    const v = cr.reduce((s2, q) => s2 + inter(r, q.whole), 0) + 50 * faces.reduce((s2, f) => s2 + inter(r, f), 0) + (mPos ? -Math.abs(c[0] - mPos[0]) * 20 : 0);
    if (v < bestV) { bestV = v; best = c; }
  }
  PEEKAT.set(t0, best); return best;
}

// card regions of the drawn body (measured once from the drawings; union over the poses each character uses)
function bodyBox(fn, poses) {
  // whole-pixel sizes and steps: at --res 0.6667 the old step (4 * RQ = 2.67) read fractional indexes = no pixels = empty boxes
  const cw = Math.round(A.CHAR.W * RQ), ch = Math.round(A.CHAR.H * RQ), c = cv(cw, ch), g = c.getContext('2d'); let b = [1e9, 1e9, -1e9, -1e9];
  for (const p of poses) {
    fn(g, p);
    const d = g.getImageData(0, 0, cw, ch).data, st = Math.max(1, Math.round(4 * RQ));
    for (let y = 0; y < ch; y += st) for (let x = 0; x < cw; x += st) if (d[(y * cw + x) * 4 + 3] > 40) { if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
  }
  return [b[0] / RQ + 18, b[1] / RQ + 18, b[2] / RQ - 18, b[3] / RQ - 18];
}
const PARTS = new Map([
  [ada, [bodyBox(A.drawAda, [{ pose: 'sit' }, { pose: 'stand' }])]],
  [mouse, [bodyBox(A.drawMouse, [{ pose: 'stand' }, { pose: 'sit' }])]],
  [giraffe, [bodyBox(A.drawGiraffe, [{ pose: 'stand' }])]],
  [toad, [bodyBox(A.drawToad, [{ pose: 'sitBasket' }, { pose: 'stand' }])]],
  [owl, [bodyBox(A.drawOwl, [{ pose: 'cushionHead' }])]],
  [hedge, [bodyBox(A.drawHedgehog, [{ pose: 'stand' }])]],
  [duck1, [bodyBox(A.drawDuckling, [{ pose: 'stand' }])]],
  [duck2, [bodyBox(A.drawDuckling, [{ pose: 'stand', variant: 1 }])]],
  [frog, [bodyBox(A.drawFrog, [{ pose: 'sit' }])]],
]);
const DRAWFN = new Map([[ada, A.drawAda], [mouse, A.drawMouse], [giraffe, A.drawGiraffe], [toad, A.drawToad], [owl, A.drawOwl], [hedge, A.drawHedgehog], [duck1, A.drawDuckling], [duck2, A.drawDuckling], [frog, A.drawFrog]]);
const BOXC = new Map();
function poseBox(card, p) {
  const key = [NAMES.get(card), p.pose, p.sit, p.hold, p.bounce, p.cushion, p.trunk, p.variant].join('|');
  if (!BOXC.has(key)) { const q = { ...p, talk: 0, blink: 0 }; BOXC.set(key, bodyBox(DRAWFN.get(card), [q])); }
  return BOXC.get(key);
}
const NAMES = new Map([[ada, 'Ada'], [mouse, 'Mouse'], [giraffe, 'Giraffe'], [toad, 'Toad'], [owl, 'Owl'], [hedge, 'Hedgehog'], [duck1, 'Duckling One'], [duck2, 'Duckling Two'], [frog, 'Frog']]);
function charRects() {
  const out = [], C = cam.position, F = post.dof.focus || 1;
  for (const [card, parts0] of PARTS) {
    if (!card.root.visible) continue; card.root.updateMatrixWorld(true); const parts = card.box ? [card.box] : parts0;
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
const SPKNAME = { ADA: 'Ada', MOUSE: 'Mouse', GIRAFFE: 'Giraffe', HEDGEHOG: 'Hedgehog' };
const area = r => Math.max(0, r[2] - r[0]) * Math.max(0, r[3] - r[1]);
const inter = (a, b) => area([Math.max(a[0], b[0]), Math.max(a[1], b[1]), Math.min(a[2], b[2]), Math.min(a[3], b[3])]);

const ZQA = [
  ...[...NAMES].map(([c, n]) => [n, c.root]),
  ['chair', chairM], ['stoolFull', stoolFullM], ['stoolRib', stoolRibM], ['stoolPlain', stoolPlainM], ['bag', bagM], ['basket', basketM],
  ['bun', bunM], ['teacup', teacupM], ['petal', petalM], ['ribbonLine', ribbonLineM], ['fish', fishM], ['wheel', wheelM],
  ['eleOpen', eleOpenM], ['eleShut', eleShutM], ['eleRing', eleRing], ...eleRows.map((m, i) => [`eleRow${i}`, m]),
  ...fishRows.map((m, i) => [`fishRow${i}`, m]), ...wheelRows.map((m, i) => [`wheelRow${i}`, m]),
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
    for (const x of tr) if (x.k === 'peek') for (const f of LASTFACES) if (inter(x.r, f) > .15 * area(f)) issues.push([+t.toFixed(2), 'peek over a face']);
    for (const c of cr) for (const x of tr) { if (x.k === 'peek') continue; if ((gliding || bookT) && x.k === 'subtitle') continue; if (x.k === 'bubble' && SPKNAME[x.id] === c.who && x.r[3] < c.r[1] + .3 * (c.r[3] - c.r[1])) continue; const o = inter(c.r, x.r); if (o > Math.max(.03 * area(c.r), 2500)) issues.push([+t.toFixed(2), `${c.who} under ${x.k}${x.id ? ' ' + x.id : ''}`]); }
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
window.DBG = { TEX, POPS, post, T, SEG, DUR, shots: () => SHOTS.map((s, i) => ({ i, t: +s.t.toFixed(2), keys: s.keys.map(([t, k]) => [+t.toFixed(2), ...k.map(v => +v.toFixed(3))]) })), chars: () => charRects().map(c => ({ who: c.who, r: c.r.map(Math.round), depth: +c.depth.toFixed(2) })) };

// ================= auto-framing =================
function autoFrame() {
  book.setOpen(Math.PI / 2); S.updateMatrixWorld(true);
  const tc = new THREE.PerspectiveCamera(30, W / H, .003, 30);
  const W3 = (x, y, z) => S.localToWorld(new THREE.Vector3(x, y, z));
  const cornerOf = (card, st, px, py) => { const sc = card.hm / card.ch, lx = (px - card.ax * card.cw) * sc, ly = (card.ay * card.ch - py) * sc, r = st.rot || 0; return W3(st.x + lx * Math.cos(r) - ly * Math.sin(r), (st.y || 0) + lx * Math.sin(r) + ly * Math.cos(r), st.z); };
  const boxes = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = poseBox(card, st.pose); out.push([[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)));
    }
    return out;
  };
  const items = t => {
    const out = [];
    for (const [card, fn] of STATES) {
      const st = fn(t); if (!st || (st.k ?? 1) < .95 || st.vis === false) continue;
      const [x0, y0, x1, y1] = poseBox(card, st.pose);
      out.push({ pts: [[x0, y0], [x1, y0], [x0, y1], [x1, y1]].map(([px, py]) => cornerOf(card, st, px, py)), card: [[0, 0], [card.cw, 0], [0, card.ch], [card.cw, card.ch]].map(([px, py]) => cornerOf(card, st, px, py)) });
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
const PAGEFIX = [], GLIDEW = [], NOGLIDE = [];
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
  // book shots that glide in from the shot before (the cold open pulling back to the whole book): start from that shot's
  // camera AFTER keepOnPage moved it, so the pull-back starts exactly where the close-up was.
  for (let i = 1; i < SHOTS.length; i++) { const s = SHOTS[i]; if (s.book && s.pre) { s.keys[0][1] = SHOTS[i - 1].f(s.keys[0][0]); s.f = track(s.keys); } }
  // user (2026-12-02, Story 18): transitions must be smooth -> every change of framing on the same spread glides
  // (short glides for small changes, ~1.1 s for big ones), never while a character speaks; a cut only when no glide fits.
  for (let i = 1; i < SHOTS.length; i++) {
    const s = SHOTS[i], pv = SHOTS[i - 1]; if (!s.plain || s.glide) continue;
    const a = pv.keys[pv.keys.length - 1][1], b2 = s.keys[0][1];
    const fa = Math.hypot(a[0] - a[3], a[1] - a[4], a[2] - a[5]), fb = Math.hypot(b2[0] - b2[3], b2[1] - b2[4], b2[2] - b2[5]);
    const hgt = Math.min(fa, fb) * 2 * Math.tan(15 * Math.PI / 180), far = Math.hypot(a[3] - b2[3], a[4] - b2[4]);
    const moved = Math.hypot(a[0] - b2[0], a[1] - b2[1], a[2] - b2[2]) + Math.hypot(a[5] - b2[5]);
    if (far < .02 * hgt && moved < .01 * hgt) { NOGLIDE.push([+s.t.toFixed(2), 'same', +far.toFixed(4), +hgt.toFixed(4)]); continue; }
    const near = far < .4 * hgt && Math.max(fa, fb) / Math.min(fa, fb) < 1.8;
    let d = Math.min(near ? .85 : 1.1, s.t - pv.t - .5);
    for (const l of TL.lines) if (l.speaker !== 'NARRATOR' && l.end > s.t - d && l.start < s.t) d = Math.min(d, s.t - l.end - .15);
    if (d < .45) { NOGLIDE.push([+s.t.toFixed(2), 'speech', +d.toFixed(2)]); continue; }
    let trial = track([[s.t - d, pv.f(s.t - d)], ...s.keys]); const offOf = f => { let o = 0; for (let q = 0; q <= 12; q++) o = Math.max(o, offPage(f(s.t - d + d * q / 12), .003)); return o; };
    let off = offOf(trial), mid = null;
    // a straight glide shows a sliver of the desk: bow it inwards (push in at the middle) until it stays on the page
    for (const f of [.92, .85, .78]) { if (off === 0 || pageExempt(i - 1)) break;
      const m = [s.t - d / 2, push(trial(s.t - d / 2), f)], tr = track([[s.t - d, pv.f(s.t - d)], m, ...s.keys]), o = offOf(tr);
      if (o === 0) { off = 0; mid = m; trial = tr; } }
    if (off > 0 && !pageExempt(i - 1)) { NOGLIDE.push([+s.t.toFixed(2), 'offpage', +off.toFixed(3)]); continue; }
    GLIDEW.push([s.t - d, s.t]);
    if (mid) s.keys.unshift(mid);
    s.keys.unshift([s.t - d, pv.f(s.t - d)]); s.t -= d; s.f = track(s.keys); s.glided = true; n++;
  }
  FGH.clear(); window.GLIDES = n; window.NOGLIDE = NOGLIDE; window.GLIDEW = GLIDEW; window.TURNT = [[T1.a, T1.b]];
}
applyGlides();
// chapter signs live in their headroom shots: never while the camera glides in or out of them
for (const sg of SIGNS) if (/^Chapter/.test(sg.rib)) for (const [a, b] of GLIDEW) if (a < sg.t1 && b > sg.t0) { if (a > sg.t0 + .8) sg.t1 = a - .05; else if (b < sg.t1 - .8) sg.t0 = b + .05; }
// BAKED CAMERA PLAN (2026-12-02): keepOnPage/peekAt measure the drawings at the render resolution, so 720p and 4K came out
// framed differently. shots-baked.json holds the plan solved at 720p (the copy the user approved); every render loads it, so all
// resolutions show the same shots. Re-bake after changing shots/staging: node engine/bake-shots.mjs seat (at --res 0.6667).
const BAKED = await fetch('./shots-baked.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null).catch(() => null);
if (BAKED && !Q.has('nobake')) {
  if (BAKED.shots.length !== SHOTS.length || BAKED.signs.length !== SIGNS.length) console.warn('shots-baked.json does not match the shot list: ignored (re-bake)');
  else {
    BAKED.shots.forEach((b, i) => { const s = SHOTS[i]; s.t = b.t; s.keys = b.keys; s.pre = b.pre; s.glided = b.glided; s.f = track(s.keys); });
    BAKED.signs.forEach(([a, b], i) => { SIGNS[i].t0 = a; SIGNS[i].t1 = b; });
    GLIDEW.length = 0; GLIDEW.push(...BAKED.glidew); for (const [t0, at] of BAKED.peeks) PEEKAT.set(t0, at);
    FGH.clear(); window.BAKEDUSED = true;
  }
}
window.BAKE = () => {
  for (const [a] of PEEKS) window.render(a + .02);
  return { res: RQ, shots: SHOTS.map(s => ({ t: s.t, keys: s.keys, pre: !!s.pre, glided: !!s.glided })), signs: SIGNS.map(s => [s.t0, s.t1]), glidew: GLIDEW, peeks: [...PEEKAT] };
};
const ROOMOK = [];
for (let i = 0; i < SHOTS.length; i++) {
  const s = SHOTS[i], t1 = i + 1 < SHOTS.length ? SHOTS[i + 1].t : DUR;
  if (pageExempt(i)) ROOMOK.push([s.t, i + 1 < SHOTS.length ? t1 : DUR + 1]);
  else if (i > 0 && pageExempt(i - 1) && (s.pre || s.glided)) ROOMOK.push([s.t, s.keys[1][0]]);
}
window.ROOMOK = ROOMOK;
window.render(0);
window.READY = true;
