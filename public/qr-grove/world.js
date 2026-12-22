// 画面：一张码 ⇄ 云海上的一棵树。码上的每一格会碎成叶子飞起来，绕着树干升上去，落到枝头。
import * as THREE from './vendor/three.module.min.js?v=1797906407';
import { rng, drawCode } from './qr.js?v=1797906407';
import { prepare } from './prep.js?v=1797906407';
const WORKER = new URL('./tree-worker.js?v=1797906407', import.meta.url);
import { buildIsland } from './island.js?v=1797906407';
import * as G from './shaders.js?v=1797906407';

THREE.ColorManagement.enabled = false;
const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const smoother = (x) => { x = clamp01(x); return x * x * x * (x * (x * 6 - 15) + 10); };
const lerp = (a, b, t) => a + (b - a) * t;
const TAU = Math.PI * 2;
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };

// 季节 → 一组数字，换季时逐个过渡
const PAL = {
  uPaper: (s) => hex(s.paper), uC0: (s) => hex(s.code[0]), uC1: (s) => hex(s.code[1]), uFin: (s) => hex(s.finder),
  uSky0: (s) => hex(s.sky[0]), uSky1: (s) => hex(s.sky[1]), uSky2: (s) => hex(s.sky[2]), uHaze: (s) => hex(s.haze), uAbyss: (s) => hex(s.abyss),
  uCl0: (s) => hex(s.cloud[0]), uCl1: (s) => hex(s.cloud[1]), uCl2: (s) => hex(s.cloud[2]), uCl3: (s) => hex(s.cloud[3]),
  uSunCol: (s) => hex(s.sunCol), uSunAt: (s) => s.sunAt, uGlow: (s) => [s.sunGlow], uNight: (s) => [s.night], uAurora: (s) => [s.aurora], uCover: (s) => [s.cover],
  uSunC: (s) => s.sun, uShadeC: (s) => s.shade, uL: (s) => { const l = Math.hypot(...s.light); return s.light.map((x) => x / l); },
  uLf0: (s) => hex(s.leaf[0]), uLf1: (s) => hex(s.leaf[1]), uLf2: (s) => hex(s.leaf[2]), uLf3: (s) => hex(s.leaf[3]), uAlt: (s) => hex(s.alt),
  uB0: (s) => hex(s.bark[0]), uB1: (s) => hex(s.bark[1]), uG0: (s) => hex(s.grass[0]), uG1: (s) => hex(s.grass[1]), uG2: (s) => hex(s.grass[2]),
  uD0: (s) => hex(s.dirt[0]), uD1: (s) => hex(s.dirt[1]), uS0: (s) => hex(s.stone[0]), uS1: (s) => hex(s.stone[1]), uRoot: (s) => hex(s.root),
  uFl0: (s) => hex(s.flowers[0]), uFl1: (s) => hex(s.flowers[1]), uFl2: (s) => hex(s.flowers[2]), uFlowerAmt: (s) => [s.flowerAmt], uSnow: (s) => [s.snow],
  uF0: (s) => hex(s.fall[0]), uF1: (s) => hex(s.fall[1]), uFallAmt: (s) => [s.fallAmt], uBounce: (s) => hex(s.cloud[1]).map((x, i) => x * 0.55 + hex(s.abyss)[i] * 0.45),
  uLamp: (s) => [s.tree === 'pine' ? 1 : 0], uMote: (s) => [s.night > 0.5 ? 0.25 : 0.55],
};

// 每种树的叶子轮廓。同样的点先排成一个小方格（码上的样子），飞起来再变成叶形
const SHAPES = {
  cherry: { size: 0.50, roll: 6.28, pts: Array.from({ length: 10 }, (_, i) => { const a = i / 10 * TAU; const r = i % 2 ? 0.40 : 0.54; return [Math.cos(a) * r, Math.sin(a) * r]; }) },
  camphor: { size: 0.60, roll: 6.28, pts: [[0, -0.55], [0.26, -0.28], [0.34, 0.02], [0.2, 0.36], [0, 0.66], [-0.2, 0.36], [-0.34, 0.02], [-0.26, -0.28]] },
  maple: { size: 0.62, roll: 6.28, pts: [[0, -0.5], [0.16, -0.24], [0.52, -0.3], [0.30, 0.02], [0.50, 0.34], [0.16, 0.24], [0, 0.66], [-0.16, 0.24], [-0.50, 0.34], [-0.30, 0.02], [-0.52, -0.3], [-0.16, -0.24]] },
  pine: { size: 0.54, roll: 1.5, pts: [[0, -0.6], [0.13, -0.3], [0.17, 0.1], [0, 0.7], [-0.17, 0.1], [-0.13, -0.3]] },
};
function leafGeo(shape) {
  const P = shape.pts, n = P.length; const sq = [], lf = [], v = [], pos = [], ix = [];
  const push = (x, y, sx, sy, t) => { lf.push(x, y); sq.push(sx, sy); v.push(t); pos.push(0, 0, 0); };
  push(0, 0, 0, 0, 0.25);
  P.forEach(([x, y], i) => { const a = -Math.PI / 2 + (i / n) * TAU; const c = Math.cos(a), s = Math.sin(a), k = 0.5 / Math.max(Math.abs(c), Math.abs(s)); push(x, y, c * k, s * k, Math.hypot(x, y) > 0.42 ? 1 : 0.45); });
  // 方格的四个角要正好落在点上
  for (const [cx, cy] of [[-0.5, -0.5], [0.5, -0.5], [0.5, 0.5], [-0.5, 0.5]]) { let b = 1, bd = 9; for (let i = 1; i <= n; i++) { const d = Math.hypot(sq[i * 2] - cx, sq[i * 2 + 1] - cy); if (d < bd) { bd = d; b = i; } } sq[b * 2] = cx; sq[b * 2 + 1] = cy; }
  for (let i = 1; i <= n; i++) ix.push(0, i, i === n ? 1 : i + 1);
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aSq', new THREE.Float32BufferAttribute(sq, 2)); g.setAttribute('aLf', new THREE.Float32BufferAttribute(lf, 2)); g.setAttribute('aV', new THREE.Float32BufferAttribute(v, 1)); g.setIndex(ix);
  return g;
}
function chamferBox(b = 0.05) {
  // 削了边的方块：边上会接到一点亮光
  const pos = [], nor = [], ix = []; const h = 0.5, i = h - b;
  const quad = (a, c, d, e, n) => { const k = pos.length / 3; for (const p of [a, c, d, e]) { pos.push(...p); nor.push(...n); } const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - a[0], d[1] - a[1], d[2] - a[2]]; const cr = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; const f = cr[0] * n[0] + cr[1] * n[1] + cr[2] * n[2] > 0; ix.push(...(f ? [k, k + 1, k + 2, k, k + 2, k + 3] : [k, k + 2, k + 1, k, k + 3, k + 2])); };
  for (let ax = 0; ax < 3; ax++) for (const s of [-1, 1]) { const A = (ax + 1) % 3, B = (ax + 2) % 3; const m = (p, q) => { const o = [0, 0, 0]; o[ax] = s * h; o[A] = p; o[B] = q; return o; }; const n = [0, 0, 0]; n[ax] = s; quad(m(-i, -i), m(i, -i), m(i, i), m(-i, i), n);
    for (const t of [-1, 1]) { const n2 = [0, 0, 0]; n2[ax] = s * 0.7071; n2[A] = t * 0.7071; const q = (e, w) => { const o = [0, 0, 0]; if (e) { o[ax] = s * h; o[A] = t * i; } else { o[ax] = s * i; o[A] = t * h; } o[B] = w; return o; }; quad(q(1, -i), q(1, i), q(0, i), q(0, -i), n2); } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(ix); return g;
}
const inst = (g, name, arr, n) => g.setAttribute(name, new THREE.InstancedBufferAttribute(arr instanceof Float32Array ? arr : new Float32Array(arr), n));

export class World {
  constructor(canvas) {
    this.canvas = canvas;
    const r = (this.r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false }));
    if (!r.capabilities.isWebGL2) { r.dispose(); throw new Error('需要 WebGL2'); }
    r.debug.onShaderError = (gl, p, v, f) => { this.bad = true; console.warn('着色器没编译成功', gl.getShaderInfoLog(v), gl.getShaderInfoLog(f)); };
    r.outputColorSpace = THREE.LinearSRGBColorSpace; r.autoClear = false; r.setClearColor(0x9fcdf2, 1);
    this.U = { uTime: { value: 0 }, uT: { value: 0 }, uCam: { value: 0 }, uGrow: { value: 0 }, uBlow: { value: 0 }, uBlowDir: { value: 1 }, uEye: { value: new THREE.Vector3() }, uPx: { value: 1000 } };
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(26, 1, 1, 400); this.cam.matrixAutoUpdate = false;
    this.mode = 'flat'; this.T = 0; this.u = 0; this.Tv = 0; this.time = 20; this.yaw = 0; this.pitch = 0; this.yawV = 0; this.idle = 0; this.padStill = true;
    this.blow = 0; this.blowPhase = 0; this.codeIn = 1; this.pad = { top: 70, bottom: 170, left: 0, right: 0 }; this.q = 1; this.treeCache = new Map(); this.asked = new Set(); this.frameNo = 0; this.lite = false;
    this.noise = this.bakeNoise(); this.initSky(); this.initGround(); this.initIsland(); this.initPlants(); this.initFall();
    this.resize();
  }
  mat(vs, fs, uniforms = {}, opt = {}) { return new THREE.ShaderMaterial({ vertexShader: G.COMMON + vs, fragmentShader: G.COMMON + fs, uniforms: { ...this.U, ...uniforms }, side: THREE.DoubleSide, ...opt }); }
  pass(fs, uniforms, target, raw) {
    if (!this.fsq) { this.fsq = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.fsq.frustumCulled = false; this.fsS = new THREE.Scene(); this.fsS.add(this.fsq); this.fsC = new THREE.Camera(); }
    this.fsq.material = raw; this.r.setRenderTarget(target); this.r.render(this.fsS, this.fsC); this.r.setRenderTarget(null);
  }
  bakeNoise() {
    const ext = this.r.extensions; const half = ext.has('EXT_color_buffer_float') || ext.has('EXT_color_buffer_half_float');
    const t = new THREE.WebGLRenderTarget(512, 512, { type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, depthBuffer: false });
    const m = new THREE.ShaderMaterial({ vertexShader: G.QUAD_VS, fragmentShader: G.NOISE_FS, depthTest: false, depthWrite: false }); this.pass(null, null, t, m); m.dispose(); this.U.uNoise = { value: t.texture }; return t;
  }
  initSky() {
    for (const k in PAL) { const v = PAL[k]; const n = { uSunAt: 2 }[k] || (/uGlow|uNight|uAurora|uCover|uFlowerAmt|uSnow|uFallAmt|uLamp|uMote/.test(k) ? 1 : 3); this.U[k] = { value: n === 1 ? 0 : n === 2 ? new THREE.Vector2() : new THREE.Vector3() }; v.n = n; }
    this.skyU = { uTime: { value: 20 }, uCam: { value: 0 }, uOff: { value: new THREE.Vector2(0, 1.8) }, uTan: { value: new THREE.Vector2() }, uPitch: { value: 0 }, uYaw: { value: 0 }, uCamH: { value: 4 }, uShiftY: { value: 0 } };
    this.skyM = new THREE.ShaderMaterial({ vertexShader: G.QUAD_VS, fragmentShader: G.COMMON + G.SKY_FS, uniforms: { ...this.U, ...this.skyU }, depthTest: false, depthWrite: false });
    // 天空分两种画法：动的时候每帧整张画（粗一点），静下来分成几条轮流画（细），每帧花的力气差不多，不会一顿一顿
    const rt = () => new THREE.WebGLRenderTarget(4, 4, { depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.skyA = rt(); this.skyB = rt(); this.skyT = rt(); this.strip = 0; this.skyV = { yaw: 0, pitch: 0, camH: 4, cam: 0, tx: 1, ty: 1 };
    this.blitM = new THREE.ShaderMaterial({ vertexShader: G.QUAD_VS, fragmentShader: 'precision highp float;' + G.BLIT_FS, uniforms: { uMap: { value: this.skyT.texture }, uSz: { value: new THREE.Vector2(4, 4) } }, depthTest: false, depthWrite: false });
  }
  initGround() {
    const code = (this.codeTex = new THREE.CanvasTexture(document.createElement('canvas'))); code.colorSpace = THREE.NoColorSpace; code.anisotropy = 4;
    this.shTex = new THREE.DataTexture(new Uint8Array(4).fill(255), 1, 1); this.shTex.needsUpdate = true;
    this.gU = { uCode: { value: code }, uShadow: { value: this.shTex }, uCells: { value: 33 }, uCodeIn: { value: 1 } };
    const g = new THREE.PlaneGeometry(20, 20).rotateX(-Math.PI / 2); this.ground = new THREE.Mesh(g, this.mat(G.GROUND_VS, G.GROUND_FS, this.gU, { transparent: true })); this.scene.add(this.ground);
    // 码的卡片落在云上的影子
    this.cardSh = new THREE.Mesh(new THREE.PlaneGeometry(31, 31).rotateX(-Math.PI / 2).translate(0.5, -0.6, 1.0), new THREE.ShaderMaterial({ vertexShader: 'varying vec2 vP; void main(){vP=position.xz;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}', fragmentShader: 'precision highp float;varying vec2 vP;uniform float uT;uniform vec3 uSky0;void main(){vec2 d=abs(vP-vec2(.5,1.))-8.6;float s=length(max(d,0.));float a=exp(-s*s*.22)*.42*(1.-smoothstep(.0,.35,uT));gl_FragColor=vec4(uSky0*.45,a);}', uniforms: this.U, transparent: true, depthWrite: false })); this.cardSh.renderOrder = -1; this.ground.renderOrder = 0; this.scene.add(this.cardSh);
  }
  woodMesh(w) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(w.c, 3)); g.setAttribute('aC', new THREE.Float32BufferAttribute(w.c, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(w.n, 3)); g.setAttribute('aInfo', new THREE.Float32BufferAttribute(w.i, 4)); g.setIndex(new THREE.BufferAttribute(w.x instanceof Uint32Array ? w.x : new Uint32Array(w.x), 1)); const m = new THREE.Mesh(g, this.woodM); m.frustumCulled = false; return m; }
  initIsland() {
    this.woodM = this.mat(G.WOOD_VS, G.WOOD_FS); const isl = buildIsland(); this.depth = isl.depth; const n = isl.list.length; const P = new Float32Array(n * 3), S = new Float32Array(n * 3), K = new Float32Array(n * 4);
    isl.list.forEach((b, i) => { P.set(b.slice(0, 3), i * 3); S.set(b.slice(3, 6), i * 3); K.set(b.slice(6, 10), i * 4); });
    const g = chamferBox(); inst(g, 'iPos', P, 3); inst(g, 'iScl', S, 3); inst(g, 'iK', K, 4); g.instanceCount = n; this.isle = new THREE.Mesh(g, this.mat(G.ISLE_VS, G.ISLE_FS, { uSkyUp: { value: 0 } }, { side: THREE.FrontSide })); this.isle.frustumCulled = false; this.roots = this.woodMesh(isl.wood); this.scene.add(this.isle, this.roots);
  }
  initPlants() {
    // 一片草叶：三段，往上收尖
    const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-0.062, 0, 0, 0.062, 0, 0, -0.05, 0.45, 0, 0.05, 0.45, 0, 0, 1, 0], 3)); g.setIndex([0, 1, 2, 1, 3, 2, 2, 3, 4]); this.grass = new THREE.Mesh(g, this.mat(G.GRASS_VS, G.GRASS_FS)); this.grass.frustumCulled = false; this.scene.add(this.grass);
    // 小花：茎 + 五瓣
    const p = [], c = [], x = []; const tri = (a, b, d, col) => { const k = p.length / 3; p.push(...a, ...b, ...d); for (let i = 0; i < 3; i++) c.push(...col); x.push(k, k + 1, k + 2); };
    tri([-0.03, 0, 0], [0.03, 0, 0], [0, 1, 0], [0, 0, 0]); tri([0, 0.2, 0], [0.22, 0.42, 0.06], [0.05, 0.5, 0], [0, 0, 0]); tri([0, 0.3, 0], [-0.2, 0.5, -0.08], [-0.03, 0.58, 0], [0, 0, 0]);
    for (let i = 0; i < 5; i++) { const a = i / 5 * TAU, d = 0.52; const q = (r, s, y) => [Math.cos(a + s) * r, y, Math.sin(a + s) * r]; tri([0, 1, 0], q(0.21, -d, 1.05), q(0.27, 0, 1.03), [1, 0.4, 0]); tri([0, 1, 0], q(0.27, 0, 1.03), q(0.21, d, 1.05), [1, 1, 0]); } for (let i = 0; i < 5; i++) { const a = i / 5 * TAU; tri([0, 1.09, 0], [Math.cos(a) * 0.075, 1.05, Math.sin(a) * 0.075], [Math.cos(a + 1.257) * 0.075, 1.05, Math.sin(a + 1.257) * 0.075], [0, 1, 0]); }
    const f = new THREE.InstancedBufferGeometry(); f.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); f.setAttribute('aCol', new THREE.Float32BufferAttribute(c, 3)); f.setIndex(x); this.flowers = new THREE.Mesh(f, this.mat(G.FLOWER_VS, G.FLOWER_FS)); this.flowers.frustumCulled = false; this.scene.add(this.flowers);
  }
  initFall() {
    const rand = rng(99); const N = 170, a = new Float32Array(N * 4), b = new Float32Array(N * 4); for (let i = 0; i < N * 4; i++) { a[i] = rand(); b[i] = rand(); } this.fallA = a; this.fallB = b; this.fallN = N; this.fall = new THREE.Mesh(new THREE.BufferGeometry(), this.mat(G.FALL_VS, G.FALL_FS, { uSize: { value: 0.5 } })); this.fall.frustumCulled = false; this.scene.add(this.fall);
    this.leafM = this.mat(G.LEAF_VS, G.LEAF_FS, { uSub: { value: 1 }, uSize: { value: 0.5 }, uRoll: { value: 6.28 } });
    this.glowM = new THREE.ShaderMaterial({ vertexShader: G.COMMON + G.GLOW_VS, fragmentShader: 'precision highp float;' + G.GLOW_FS, uniforms: this.U, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
  }

  // ---------- 内容 ----------
  keep(k, t) { this.treeCache.set(k, t); if (this.treeCache.size > 8) this.treeCache.delete(this.treeCache.keys().next().value); return t; }
  job(matrix, season, seed) { return { kind: season.tree, light: season.light, seed, n: matrix.n, bits: matrix.bits, count: 15500 }; }
  tree(matrix, season, seed) { const k = season.key + seed; return this.treeCache.get(k) || this.keep(k, prepare(this.job(matrix, season, seed))); }
  // 交给后台去算；后台用不了就当场算
  ask(matrix, season, seed) {
    const k = season.key + seed; if (this.treeCache.has(k) || this.noWorker || this.asked.has(k)) return;
    if (!this.worker) { try { this.worker = new Worker(WORKER, { type: 'module' }); } catch (e) { this.noWorker = true; return; } this.worker.onmessage = (e) => { this.asked.delete(e.data.id); this.keep(e.data.id, e.data.t); }; this.worker.onerror = () => { this.noWorker = true; this.asked.clear(); }; }
    this.asked.add(k); this.worker.postMessage({ id: k, a: this.job(matrix, season, seed) });
  }
  ready(p) { return !!p && (this.treeCache.has(p.season.key + p.seed) || this.noWorker || (p.wait = (p.wait || 0) + 1) > 480); }
  // 打开页面：先把码亮出来，树在后台长
  start(matrix, season, seed) { this.season = season; this.palNow = this.palOf(season); this.applyPal(this.palNow); this.setCode(matrix, season); this.pending = { matrix, season, seed }; this.late = true; this.ask(matrix, season, seed); this.sync(); }
  setCode(matrix, season) {
    this.matrix = matrix; this.codeKey = season.key; const cells = matrix.n + 8; const px = Math.max(6, Math.min(40, Math.floor((cells > 70 ? 1000 : 1500) / cells))); const cv = this.codeTex.image; drawCode(matrix, season, cells * px, { canvas: cv }); const dense = cells > 70; this.codeTex.dispose(); this.codeTex.generateMipmaps = !dense; this.codeTex.minFilter = dense ? THREE.LinearFilter : THREE.LinearMipmapLinearFilter; this.codeTex.needsUpdate = true; this.gU.uCells.value = cells;
  }
  build(matrix, season, seed) {
    this.season = season; this.seed = seed; if (this.matrix !== matrix || this.codeKey !== season.key) this.setCode(matrix, season);
    const t = this.tree(matrix, season, seed); this.cur = t; const shp = SHAPES[season.tree]; const old = this.treeG; const rand = rng(seed ^ 0x1f83d9ab);
    const grp = (this.treeG = new THREE.Group()); grp.add(this.woodMesh(t.wood));
    const g = leafGeo(shp); inst(g, 'iEnd', t.end, 3); inst(g, 'iNrm', t.nrm, 3); inst(g, 'iStart', t.start, 3); inst(g, 'iRnd', t.rnd, 4); inst(g, 'iLit', t.lt, 4); g.instanceCount = this.leafN = t.N;
    const lu = this.leafM.uniforms; lu.uSub.value = t.sub; lu.uRoll.value = shp.roll; this.leaf = new THREE.Mesh(g, this.leafM); this.leaf.frustumCulled = false; grp.add(this.leaf);
    const gg = this.grass.geometry; inst(gg, 'iA', t.gA, 4); inst(gg, 'iB', t.gB, 4); this.grassN = t.gA.length / 4; gg.instanceCount = this.grassN; const fl = this.flowers.geometry; inst(fl, 'iA', t.fA, 4); inst(fl, 'iB', t.fB, 4); fl.instanceCount = t.fA.length / 4;
    // 光点
    const pp = [], pc = [], pa = []; const add = (x, y, z, col, a) => { pp.push(x, y, z); pc.push(...hex(col)); pa.push(...a); }; const LC = ['#ffc85a', '#ff7a5c', '#8fd8ff', '#ffe9b8', '#ffc85a']; const L = t.lamps; for (let i = 0; i < L.length; i += 4) add(L[i], L[i + 1], L[i + 2], LC[(L[i + 3] * LC.length) | 0], [3.0, L[i + 3], 0, 1]); if (season.tree === 'pine') add(0.05, 17.5, 0, '#ffd36e', [5.6, 0.2, 0, 2]);
    for (let i = 0; i < 64; i++) { const a = rand() * TAU, q = 3 + rand() * 9; add(Math.cos(a) * q, rand() * 7, Math.sin(a) * q, season.cloud[0], [0.5 + rand() * 0.6, rand(), 1, 0]); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pp, 3)); pg.setAttribute('aCol', new THREE.Float32BufferAttribute(pc, 3)); pg.setAttribute('aP', new THREE.Float32BufferAttribute(pa, 4)); const pts = new THREE.Points(pg, this.glowM); pts.frustumCulled = false; pts.renderOrder = 5; grp.add(pts); this.scene.add(grp);
    const fg = leafGeo(season.tree === 'pine' ? { pts: Array.from({ length: 6 }, (_, i) => [Math.cos(i / 6 * TAU) * 0.42, Math.sin(i / 6 * TAU) * 0.42]) } : season.tree === 'cherry' ? { pts: [[0, -0.5], [0.3, -0.2], [0.34, 0.2], [0.14, 0.46], [0, 0.34], [-0.14, 0.46], [-0.34, 0.2], [-0.3, -0.2]] } : shp); inst(fg, 'iRnd', this.fallA, 4); inst(fg, 'iRn2', this.fallB, 4); fg.instanceCount = this.fallN; this.fall.geometry.dispose(); this.fall.geometry = fg; this.fall.material.uniforms.uSize.value = season.tree === 'pine' ? 0.42 : shp.size * 0.86;
    const sh = new THREE.DataTexture(t.shadow, t.S, t.S); sh.minFilter = sh.magFilter = THREE.LinearFilter; sh.needsUpdate = true; this.shTex.dispose(); this.shTex = sh; this.gU.uShadow.value = sh; this.applyLite();
    if (old) { this.scene.remove(old); old.traverse((o) => { if (o.geometry) o.geometry.dispose(); }); }
    if (!this.warmed) this.warmUp();
  }
  // 第一次长树以前，把显卡程序都准备好，点下去才不会顿一下
  warmUp() {
    this.warmed = true; this.compiling = true; const done = () => { if (!this.compiling) return; const T = this.T; this.T = 0.6; this.sync(); this.camera(this.w, this.h, this.pad); const t = new THREE.WebGLRenderTarget(16, 16); this.r.setRenderTarget(t); this.r.render(this.scene, this.cam); this.r.setRenderTarget(null); t.dispose(); this.T = T; this.sync(); this.compiling = false; if (this.bad && this.onBad) this.onBad(); };
    this.scene.traverse((o) => { o.visible = true; }); try { this.r.compileAsync(this.scene, this.cam).then(done, done); } catch (e) { done(); } setTimeout(done, 5000); this.sync();
  }
  // 换季、换内容
  change(matrix, season, seed) {
    this.pending = { matrix, season, seed }; this.ask(matrix, season, seed); this.palTo = this.palOf(season); this.palFrom = this.palNow; this.palT = this.season === season ? 1 : 0;
    if (this.swapFlat === 1) { /* 正在换，直接用新的 */ } else if (this.T < 0.02 && !this.blowPhase) { this.swapFlat = 1; this.late = false; } else if (this.blowPhase !== 1) { this.blowPhase = 1; this.U.uBlowDir.value = 1; }
  }
  // 停下来时先把别的季节的树在后台算好
  warm(matrix, seasons, seedOf) { clearTimeout(this.wt); this.wt = setTimeout(() => { for (const s of seasons) this.ask(matrix, s, seedOf(s)); }, 1500); }
  busy() { return this.blowPhase || this.swapFlat || (this.T > 0.001 && this.T < 0.999); }
  palOf(s) { const o = {}; for (const k in PAL) o[k] = PAL[k](s); return o; }
  applyPal(p) { for (const k in PAL) { const u = this.U[k], v = p[k]; if (typeof u.value === 'number') u.value = v[0]; else u.value.fromArray(v); } }

  setMode(m) { this.mode = m; this.idle = 0; this.yawV = 0; this.wrapYaw(); }
  wrapYaw() { if (this.T < 0.999) return; this.yaw -= TAU * Math.ceil((this.yaw - 0.75 * Math.PI) / TAU); }
  drag(dx, dy) { if (this.T < 0.97) return; this.idle = 0; this.yaw -= dx * 0.006; this.pitch = Math.max(-0.16, Math.min(0.42, this.pitch + dy * 0.0032)); this.yawV = Math.max(-2.2, Math.min(2.2, -dx * 0.22)); }

  update(dt) {
    this.time += dt; this.idle += dt; const target = this.mode === 'tree' && !this.late && !this.compiling && this.swapFlat !== 1 ? 1 : 0; const dur = this.reduced ? 0.5 : target ? 3.1 : 2.4;
    this.u += Math.max(-dt / dur, Math.min(dt / dur, target - this.u)); const w = 9; for (let k = 0, n = Math.max(1, Math.ceil(dt / 0.016)), h = dt / n; k < n; k++) { this.Tv += (w * w * (this.u - this.T) - 2 * w * this.Tv) * h; this.T += this.Tv * h; }
    if (this.u === target && Math.abs(this.T - target) < 0.0006 && Math.abs(this.Tv) < 0.004) { this.T = target; this.Tv = 0; } this.T = clamp01(this.T);
    // 颜色过渡
    if (this.palTo) { this.palT = Math.min(1, this.palT + dt / 1.9); const e = smooth(this.palT); const p = {}; for (const k in PAL) p[k] = this.palFrom[k].map((x, i) => lerp(x, this.palTo[k][i], e)); this.palNow = p; this.applyPal(p); if (this.palT >= 1) this.palTo = null; }
    // 换树：一阵风把旧叶子吹走，新叶子随风落到枝头
    if (this.blowPhase === 1) { this.blow = Math.min(1, this.blow + dt / 1.0); if (this.blow >= 1 && this.ready(this.pending)) { const p = this.pending; this.pending = null; this.build(p.matrix, p.season, p.seed); this.blowPhase = 2; this.U.uBlowDir.value = -1; this.blow = 0.84; } } else if (this.blowPhase === 2) { this.blow = Math.max(0, this.blow - dt / 1.6); if (this.blow <= 0) this.blowPhase = 0; }
    // 平面码：新的码马上换上，树在后台长好了再接上
    if (this.swapFlat === 1) { this.codeIn = Math.max(0, this.codeIn - dt / 0.16); if (this.codeIn <= 0) { this.setCode(this.pending.matrix, this.pending.season); this.late = true; this.swapFlat = 2; } } else if (this.swapFlat === 2) { this.codeIn = Math.min(1, this.codeIn + dt / 0.35); if (this.codeIn >= 1) this.swapFlat = 0; }
    if (this.late && this.ready(this.pending)) { const p = this.pending; this.pending = null; this.late = false; this.build(p.matrix, p.season, p.seed); }
    this.yaw += this.yawV * dt; this.yawV *= Math.pow(0.05, dt); this.wrapYaw();
    if (!this.dragging && this.idle > 3) { let g = Math.sin(this.time * 0.16) * 0.20; g += TAU * Math.round((this.yaw - g) / TAU); this.yaw = lerp(this.yaw, g, 1 - Math.pow(0.68, dt)); this.pitch = lerp(this.pitch, 0, 1 - Math.pow(0.6, dt)); }
    this.sync();
  }
  sync() {
    const U = this.U, T = this.T; U.uTime.value = this.time; U.uT.value = T; U.uCam.value = smoother(seg(T, 0.0, 0.66)); U.uBlow.value = smooth(this.blow) * 0.999; U.uGrow.value = smooth(seg(T, 0.24, 0.98)) * (1 - smooth(this.blow)); this.gU.uCodeIn.value = this.codeIn;
    const on = T > 0.0005; this.treeG && (this.treeG.visible = on); this.isle.visible = this.roots.visible = this.grass.visible = this.flowers.visible = T > 0.12; this.fall.visible = T > 0.5; this.cardSh.visible = T < 0.36;
  }

  // ---------- 镜头 ----------
  camera(W, H, pad) {
    const m = this.U.uCam.value; const c = this.cam; const el = lerp(Math.PI / 2, 0.42 + this.pitch, m), az = lerp(0, Math.PI / 4 + this.yaw, m); const ce = Math.cos(el), se = Math.sin(el), sa = Math.sin(az), ca = Math.cos(az);
    const d = [ce * sa, se, ce * ca], r = [ca, 0, -sa], u = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]]; const tanV = Math.tan(13 * Math.PI / 180); const aw = W - pad.left - pad.right, ah = H - pad.top - pad.bottom; const tx = tanV * (W / H) * (aw / W), ty = tanV * (ah / H);
    // 要放进画面的点：码是四个角，树是岛的一圈、岛尖和树冠
    const P = []; const gk = smooth(seg(this.T, 0.1, 0.8)); const top = this.cur ? this.cur.H + 0.6 : 17; for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + Math.PI / 4; const ca2 = Math.cos(a), sa2 = Math.sin(a), k = 10.35 / Math.max(Math.abs(ca2), Math.abs(sa2)); const R = lerp(k, 14.5, m); P.push([ca2 * R, 0, sa2 * R]); } for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; P.push([Math.cos(a) * 7.6 * gk, lerp(0, 12.5, gk), Math.sin(a) * 7.6 * gk], [Math.cos(a) * 2.5 * gk, lerp(0, top, gk), Math.sin(a) * 2.5 * gk]); } P.push([0.6 * gk, -(this.depth + 2.6) * gk, 0.4 * gk]);
    let x1 = -1e9, x2 = 1e9, y1 = -1e9, y2 = 1e9; const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; for (const p of P) { const x = dot(p, r), y = dot(p, u), z = dot(p, d); x1 = Math.max(x1, x + tx * z); x2 = Math.min(x2, x - tx * z); y1 = Math.max(y1, y + ty * z); y2 = Math.min(y2, y - ty * z); }
    const D = Math.max((x1 - x2) / (2 * tx), (y1 - y2) / (2 * ty)); const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2; const e = [0, 1, 2].map((i) => r[i] * cx + u[i] * cy + d[i] * D);
    c.aspect = W / H; c.near = Math.max(1, D - 45); c.far = D + 60; c.fov = 26; c.updateProjectionMatrix(); c.projectionMatrix.elements[8] = -((pad.left + aw / 2) / W * 2 - 1); c.projectionMatrix.elements[9] = -(1 - (pad.top + ah / 2) / H * 2); c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
    c.matrix.set(r[0], u[0], d[0], e[0], r[1], u[1], d[1], e[1], r[2], u[2], d[2], e[2], 0, 0, 0, 1); c.matrixWorld.copy(c.matrix); c.matrixWorldInverse.copy(c.matrix).invert(); this.U.uEye.value.set(...e);
    // 背景用自己的镜头：码的时候往下看云海，树的时候抬起来看到天边
    const wide = Math.min(1, W / H); Object.assign(this.skyV, { tx: 0.62 * (W / H), ty: 0.62, pitch: lerp(Math.PI / 2, 0.02 + this.pitch * 0.55 + 0.03 * wide, m), yaw: -(this.yaw * 0.6) * m, camH: lerp(7.5, 3.5, m), cam: m });
  }
  resize() {
    const c = this.canvas; const w = (this.w = c.clientWidth || innerWidth), h = (this.h = c.clientHeight || innerHeight); const dpr = Math.min(window.devicePixelRatio || 1, 2) * this.q; this.r.setPixelRatio(Math.max(1, dpr)); this.r.setSize(w, h, false); this.sizeSky(w, h); this.skyDirty = true;
  }
  sizeSky(w, h, k) { const full = Math.min(0.9, 1150 / Math.max(w, h)) * (this.lite ? 0.7 : 1); const f = (t, q) => t.setSize(Math.max(2, Math.round(w * q)), Math.max(2, Math.round(h * q))); if (k) { f(this.skyT, k); return; } f(this.skyA, full); f(this.skyB, full); f(this.skyT, full * 0.7); this.strip = 0; }
  skyPose() { const s = this.skyU, v = this.skyV; s.uTan.value.set(v.tx, v.ty); s.uPitch.value = v.pitch; s.uYaw.value = v.yaw; s.uCamH.value = v.camH; s.uCam.value = v.cam; s.uTime.value = this.time; }
  show(t) { this.blitM.uniforms.uMap.value = t.texture; this.blitM.uniforms.uSz.value.set(t.width, t.height); }
  sky() {
    const moving = this.skyDirty || this.busy() || this.palTo || this.dragging || Math.abs(this.yawV) > 0.02 || Math.abs(this.pitch) > 0.004; if (moving) { this.skyPose(); this.pass(null, null, this.skyT, this.skyM); this.show(this.skyT); this.strip = 0; this.skyDirty = false; return; }
    const n = 4, t = this.skyB; if (this.strip === 0) this.skyPose(); const a = Math.floor(t.height * this.strip / n), b = Math.floor(t.height * (this.strip + 1) / n); t.scissorTest = true; t.scissor.set(0, a, t.width, b - a); this.pass(null, null, t, this.skyM); t.scissorTest = false; if (++this.strip === n) { this.strip = 0; this.show(t); this.skyB = this.skyA; this.skyA = t; }
  }
  render() {
    // 码的画面静着的时候，隔一帧画一次就够，手机少发热
    this.frameNo++; if (this.T === 0 && this.mode === 'flat' && !this.busy() && !this.palTo && !this.skyDirty && this.padStill && this.frameNo % 2) return;
    this.camera(this.w, this.h, this.pad); this.U.uPx.value = (this.r.getPixelRatio() * this.h) / (2 * Math.tan(13 * Math.PI / 180)); this.sky(); this.draw();
  }
  draw() { this.r.setRenderTarget(null); this.r.clear(); this.fsq.material = this.blitM; this.r.render(this.fsS, this.fsC); this.r.clearDepth(); this.r.render(this.scene, this.cam); }
  // 机器慢：少画一些叶子和草，云画得粗一点
  setLite(v) { this.lite = v; this.applyLite(); this.resize(); }
  applyLite() { const k = this.lite ? 0.62 : 1; if (this.leaf) { this.leaf.geometry.instanceCount = Math.round(this.leafN * k); this.leafM.uniforms.uSize.value = SHAPES[this.season.tree].size * (this.lite ? 1.22 : 1); } if (this.grassN) this.grass.geometry.instanceCount = Math.round(this.grassN * (this.lite ? 0.6 : 1)); }
  // 画一张指定大小的图（海报用）
  snapshot(w, h, pad, mode = 'tree') {
    const S = { T: this.T, blow: this.blow, yaw: this.yaw, pitch: this.pitch, pr: this.r.getPixelRatio(), lite: this.lite, codeIn: this.codeIn }; this.T = mode === 'tree' ? 1 : 0; this.blow = 0; this.codeIn = 1; this.lite = false; this.applyLite(); this.sync(); this.r.setPixelRatio(1); this.r.setSize(w, h, false); this.sizeSky(w, h, 1); this.camera(w, h, pad); this.U.uPx.value = h / (2 * Math.tan(13 * Math.PI / 180)); this.skyPose(); this.pass(null, null, this.skyT, this.skyM); this.show(this.skyT); this.draw();
    const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(this.canvas, 0, 0); this.T = S.T; this.blow = S.blow; this.codeIn = S.codeIn; this.lite = S.lite; this.applyLite(); this.r.setPixelRatio(S.pr); this.sync(); this.resize(); this.render(); return out;
  }
}
