// 3D 场景：像素方块组成的二维码，切换后长成一棵立体像素树
import * as THREE from './vendor/three.module.min.js?v=1797532336';
import { rng } from './qr.js?v=1797532336';

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const easeOutBack = (x) => {
  x = clamp01(x);
  const c1 = 1.5, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const lerp = (a, b, t) => a + (b - a) * t;

// 3D 值噪声
function makeNoise(seed) {
  const r = rng(seed);
  const perm = new Uint8Array(512);
  const p = Array.from({ length: 256 }, (_, i) => i);
  for (let i = 255; i > 0; i--) { const j = (r() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];
  const val = new Float32Array(256);
  for (let i = 0; i < 256; i++) val[i] = r() * 2 - 1;
  const h = (x, y, z) => val[perm[perm[perm[x & 255] + (y & 255)] + (z & 255)]];
  return (x, y, z) => {
    const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
    const xf = x - xi, yf = y - yi, zf = z - zi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), w = zf * zf * (3 - 2 * zf);
    const a = lerp(lerp(h(xi, yi, zi), h(xi + 1, yi, zi), u), lerp(h(xi, yi + 1, zi), h(xi + 1, yi + 1, zi), u), v);
    const b = lerp(lerp(h(xi, yi, zi + 1), h(xi + 1, yi, zi + 1), u), lerp(h(xi, yi + 1, zi + 1), h(xi + 1, yi + 1, zi + 1), u), v);
    return lerp(a, b, w);
  };
}

const tmpM = new THREE.Matrix4();
const tmpQ = new THREE.Quaternion();
const tmpP = new THREE.Vector3();
const tmpS = new THREE.Vector3();
const tmpC = new THREE.Color();
const tmpC2 = new THREE.Color();

const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
const centerBox = new THREE.BoxGeometry(1, 1, 1);

export class Grove {
  constructor(canvas) {
    this.canvas = canvas;
    const r = (this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true }));
    r.setClearColor(0x000000, 0);
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputColorSpace = THREE.SRGBColorSpace;

    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-10, 10, 10, -10, 0.1, 1000);

    this.ambient = new THREE.AmbientLight(0xffffff, 1.9);
    this.scene.add(this.ambient);
    this.sun = new THREE.DirectionalLight(0xfff6ea, 1.6);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0004;
    this.sun.shadow.normalBias = 0.03;
    this.scene.add(this.sun, this.sun.target);
    // 树模式：天光偏蓝、地面反光偏暖，影子会带一点蓝调
    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, 0);
    this.scene.add(this.hemi);
    this.white = new THREE.Color('#ffffff');

    this.lambert = new THREE.MeshLambertMaterial({ color: 0xffffff });
    this.basic = new THREE.MeshBasicMaterial({ color: 0xffffff });

    // 状态
    this.mode = 'flat';
    this.m = 0; // 0=码  1=树
    this.g = 0; // 树生长进度
    this.pop = 1; // 换内容时方块弹出的进度
    this.yaw = 0; this.pitch = 0; // 用户拖动
    this.yawV = 0;
    this.idle = 0;
    this.time = 0;
    this.dockPx = 0;
    this.pending = null;
    this.dirtyModules = true;
    this.dirtyTree = true;
    this.root = null;
    this.onModeSettled = null;

    this.resize();
  }

  // ---------- 构建 ----------
  build(matrix, season, seed) {
    this.pending = null;
    if (this.root) {
      this.scene.remove(this.root);
      this.root.traverse((o) => {
        if (o.isInstancedMesh) { o.dispose(); return; }
        if (!o.isMesh) return;
        o.geometry.dispose();
        for (const mat of [].concat(o.material)) { if (mat.map) mat.map.dispose(); mat.dispose(); }
      });
    }
    this.matrix = matrix; this.season = season; this.seed = seed;
    const root = (this.root = new THREE.Group());
    this.scene.add(root);
    const { n } = matrix;
    const margin = 2;
    const W = n + margin * 2;
    this.W = W; this.n = n;
    const half = n / 2;
    const rand = rng(seed ^ 0x9e3779b9);
    const noise = makeNoise(seed);

    // 底座：上层石板 + 下层土
    const slabTop = new THREE.Mesh(
      new THREE.BoxGeometry(W, 0.6, W),
      [0, 0, 1, 2, 0, 0].map((i) => new THREE.MeshLambertMaterial({ color: season.slab[i] }))
    );
    slabTop.position.y = -0.3;
    slabTop.receiveShadow = true;
    const slabLow = new THREE.Mesh(
      new THREE.BoxGeometry(W - 0.001, 1.1, W - 0.001),
      new THREE.MeshLambertMaterial({ color: season.slab[2] })
    );
    slabLow.position.y = -0.6 - 0.55;
    root.add(slabTop, slabLow);
    this.slabTopMat = slabTop.material;
    this.slabLowMat = slabLow.material;
    this.slabTopMat[2].color.set(season.tileFlat);
    this.slabIsoTop = new THREE.Color(season.groundIso || season.slab[0]);
    this.slabFlatTop = new THREE.Color(season.tileFlat);
    this.sideFlat = new THREE.Color(season.slab[0]);
    this.sideIso = new THREE.Color(season.soil ? season.soil[0] : season.slab[0]);
    this.lowFlat = new THREE.Color(season.slab[2]);
    this.lowIso = new THREE.Color(season.soil ? season.soil[1] : season.slab[2]);
    this.hemi.color.set(season.hemi ? season.hemi[0] : '#ffffff');
    this.hemi.groundColor.set(season.hemi ? season.hemi[1] : '#ffffff');
    this.sunIso = new THREE.Color(season.sunColor || '#fff6ea');

    // 底座下的柔和投影
    const shadowTex = radialTexture();
    const contact = new THREE.Mesh(
      new THREE.PlaneGeometry(W * 1.7, W * 1.7),
      new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, opacity: 0 })
    );
    contact.rotation.x = -Math.PI / 2;
    contact.position.y = -1.72;
    root.add(contact);
    this.contact = contact;

    // 树的尺寸先算出来，地面的草按离树远近变化
    const S = n;
    this.treeH = S * (season.tree === 'pine' ? 1.12 : 1.02);

    // ---- 码的方块 ----
    const mods = [];
    const tiles = [];
    const finderPal = season.finder;
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        const x = c - half + 0.5, z = r - half + 0.5;
        const dist = Math.hypot(x, z) / (n * 0.7);
        const d = clamp01(dist + rand() * 0.18);
        if (matrix.dark(r, c)) {
          const fin = matrix.finder(r, c);
          const edge = Math.max(Math.abs(x), Math.abs(z)) / half; // 0 中心 → 1 边缘
          const isGrass = fin || edge + noise(x * 0.18, 3.1, z * 0.18) * 0.55 > 0.52;
          for (let sy = 0; sy < 2; sy++) for (let sx = 0; sx < 2; sx++) {
            const px = x - 0.25 + sx * 0.5, pz = z - 0.25 + sy * 0.5;
            const pal = fin ? finderPal : season.flat;
            const cFlat = new THREE.Color(pal[(rand() * pal.length) | 0]);
            let cIso, hIso;
            if (isGrass) {
              cIso = new THREE.Color(season.grass[(rand() * season.grass.length) | 0]);
              hIso = 0.3 + edge * 0.35 + rand() * 0.35 + (fin ? 0.2 : 0);
            } else {
              cIso = new THREE.Color(season.stone[(rand() * season.stone.length) | 0]);
              hIso = 0.16 + rand() * 0.06;
            }
            mods.push({ x: px, z: pz, cFlat, cIso, hIso, d });
          }
        } else {
          const cIso = new THREE.Color(season.tileIso[(rand() * season.tileIso.length) | 0]);
          tiles.push({ x, z, cFlat: new THREE.Color(season.tileFlat), cIso, d });
        }
      }
    }
    this.mods = mods; this.tiles = tiles;
    const modMesh = new THREE.InstancedMesh(boxGeo, this.lambert, mods.length);
    modMesh.castShadow = true; modMesh.receiveShadow = true;
    modMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const tileMesh = new THREE.InstancedMesh(boxGeo, this.lambert, tiles.length);
    tileMesh.receiveShadow = true;
    tileMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < mods.length; i++) modMesh.setColorAt(i, mods[i].cFlat);
    for (let i = 0; i < tiles.length; i++) tileMesh.setColorAt(i, tiles[i].cFlat);
    root.add(modMesh, tileMesh);
    this.modMesh = modMesh; this.tileMesh = tileMesh;

    // ---- 树 ----
    const tree = buildTree(season, S, seed);
    this.treeTop = tree.top;
    this.treeR = tree.radius;
    const solid = tree.voxels.filter((v) => !v.glow);
    const glow = tree.voxels.filter((v) => v.glow);
    const mk = (list, mat, shadow) => {
      const mesh = new THREE.InstancedMesh(centerBox, mat, Math.max(1, list.length));
      mesh.count = list.length;
      mesh.castShadow = shadow; mesh.receiveShadow = shadow;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      list.forEach((v, i) => mesh.setColorAt(i, v.color));
      root.add(mesh);
      return mesh;
    };
    this.treeVox = solid; this.glowVox = glow; this.voxSize = tree.v;
    this.treeMesh = mk(solid, this.lambert, true);
    this.glowMesh = mk(glow, this.basic, false);

    // ---- 光点：树上的高光、灯的光晕、空中漂浮的微光 ----
    const sp = [];
    for (const g of tree.sparks) sp.push({ ...g, drift: 0 });
    const mc = season.motes || ['#ffffff'];
    const nm = season.tree === 'pine' ? 90 : 70;
    for (let i = 0; i < nm; i++) {
      const a = rand() * Math.PI * 2, rr = Math.sqrt(rand()) * this.treeR * 1.5;
      sp.push({ x: Math.cos(a) * rr, y: rand() * this.treeH * 0.3, z: Math.sin(a) * rr, size: tree.v * (1.6 + rand() * 2.4), color: mc[(rand() * mc.length) | 0], drift: 1 });
    }
    this.sparks = makeSparkles(sp, this.treeH * 1.05);
    root.add(this.sparks);

    // ---- 地上的落叶/花瓣/雪 ----
    const decor = [];
    const dcount = season.tree === 'pine' ? 70 : 110;
    for (let i = 0; i < dcount; i++) {
      const a = rand() * Math.PI * 2;
      const rr = Math.sqrt(rand()) * Math.min(half * 0.95, this.treeR * 1.35);
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      const s = tree.v * (0.6 + rand() * 0.7);
      decor.push({ x, z, s, rot: rand() * Math.PI, color: new THREE.Color(season.decor[(rand() * season.decor.length) | 0]), t0: 0.55 + rand() * 0.4 });
    }
    this.decor = decor;
    this.decorMesh = new THREE.InstancedMesh(boxGeo, this.lambert, decor.length);
    this.decorMesh.receiveShadow = true;
    decor.forEach((d, i) => this.decorMesh.setColorAt(i, d.color));
    root.add(this.decorMesh);

    // ---- 飘落的粒子 ----
    const f = season.fall;
    const parts = [];
    for (let i = 0; i < f.count; i++) {
      parts.push({
        x: (rand() - 0.5) * this.treeR * 2.6, y: rand() * this.treeH * 1.1, z: (rand() - 0.5) * this.treeR * 2.6,
        ph: rand() * Math.PI * 2, sp: 0.6 + rand() * 0.8,
        s: tree.v * (f.kind === 'float' ? 0.45 : 0.55 + rand() * 0.4),
        color: new THREE.Color(f.colors[(rand() * f.colors.length) | 0]),
      });
    }
    this.parts = parts;
    this.partMesh = new THREE.InstancedMesh(centerBox, this.lambert, Math.max(1, parts.length));
    this.partMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    parts.forEach((p, i) => this.partMesh.setColorAt(i, p.color));
    root.add(this.partMesh);

    // 阴影相机覆盖整个场景
    const sc = this.sun.shadow.camera;
    const ext = Math.max(W, this.treeH) * 0.95;
    sc.left = -ext; sc.right = ext; sc.top = ext; sc.bottom = -ext; sc.near = 0.5; sc.far = ext * 6;
    sc.updateProjectionMatrix();

    this.dirtyModules = true; this.dirtyTree = true;
    this.updateModules(true);
    this.updateTree(true);
    this.updateDecor();
  }

  // 换内容/换季节：先让树收起来，再重建
  rebuild(matrix, season, seed) {
    if (!this.root) { this.build(matrix, season, seed); this.pop = 0; return; }
    this.pending = { matrix, season, seed };
  }

  setMode(mode) {
    this.mode = mode;
    this.idle = 0;
  }

  // ---------- 每帧更新 ----------
  update(dt) {
    this.time += dt;
    this.idle += dt;
    // 待重建：等树收起来
    if (this.pending) {
      this.g = Math.max(0, this.g - dt / 0.55);
      this.dirtyTree = true;
      if (this.g <= 0) {
        const p = this.pending;
        this.build(p.matrix, p.season, p.seed);
        this.pop = 0;
      }
    } else if (this.mode === 'tree') {
      this.m = Math.min(1, this.m + dt / 1.5);
      if (this.m > 0.62) this.g = Math.min(1, this.g + dt / 2.6);
    } else {
      this.g = Math.max(0, this.g - dt / 0.9);
      if (this.g < 0.3) this.m = Math.max(0, this.m - dt / 1.3);
    }
    if (this.pop < 1) this.pop = Math.min(1, this.pop + dt / 1.0);

    // 拖动的惯性 + 空闲时轻轻摆动
    this.yaw += this.yawV * dt;
    this.yawV *= Math.pow(0.04, dt);
    if (!this.dragging && this.idle > 2.5) {
      const target = Math.sin(this.time * 0.25) * 0.22;
      this.yaw = lerp(this.yaw, target, 1 - Math.pow(0.6, dt));
      this.pitch = lerp(this.pitch, 0, 1 - Math.pow(0.5, dt));
    }

    const key = `${this.m.toFixed(4)}|${this.pop.toFixed(4)}`;
    if (key !== this.lastModKey) { this.dirtyModules = true; this.lastModKey = key; }
    const gk = this.g.toFixed(4);
    if (gk !== this.lastG) { this.dirtyTree = true; this.lastG = gk; }

    if (this.root) {
      this.updateModules();
      this.updateTree();
      this.updateDecor();
      this.updateParticles(dt);
      this.applyLook(smooth(this.m));
      const u = this.sparks.material.uniforms;
      u.uTime.value = this.time;
      u.uOpacity.value = smooth((this.g - 0.62) / 0.38);
      this.sparks.visible = u.uOpacity.value > 0.003;
    }
    this.updateCamera();

    const settled = (this.mode === 'tree' && this.g >= 1) || (this.mode === 'flat' && this.m <= 0);
    if (settled && !this.wasSettled && this.onModeSettled) this.onModeSettled(this.mode);
    this.wasSettled = settled;
  }

  // 码模式 → 树模式的颜色过渡（码模式保持原样，保证能扫）
  applyLook(m) {
    this.slabTopMat[2].color.copy(this.slabFlatTop).lerp(this.slabIsoTop, m);
    for (const i of [0, 1, 4, 5]) this.slabTopMat[i].color.copy(this.sideFlat).lerp(this.sideIso, m);
    this.slabTopMat[3].color.copy(this.lowFlat).lerp(this.lowIso, m);
    this.slabLowMat.color.copy(this.lowFlat).lerp(this.lowIso, m);
    this.contact.material.opacity = m * 0.5;
  }

  updateModules(force) {
    if (!this.dirtyModules && !force) return;
    this.dirtyModules = false;
    const m = this.m, pop = this.pop;
    const mods = this.mods, mesh = this.modMesh;
    for (let i = 0; i < mods.length; i++) {
      const o = mods[i];
      const p = smooth((m - o.d * 0.35) / 0.65);
      const ps = pop >= 1 ? 1 : easeOutBack((pop - o.d * 0.45) / 0.55);
      const h = lerp(0.42, o.hIso, p) * Math.max(0.001, ps);
      const hop = Math.sin(p * Math.PI) * 0.9;
      const w = 0.5 * (0.5 + 0.5 * Math.min(1, ps)) * (p > 0 && p < 1 ? 0.92 : 1);
      tmpP.set(o.x, hop, o.z);
      tmpS.set(w, h, w);
      tmpM.compose(tmpP, tmpQ.identity(), tmpS);
      mesh.setMatrixAt(i, tmpM);
      tmpC.copy(o.cFlat).lerp(o.cIso, p);
      mesh.setColorAt(i, tmpC);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor.needsUpdate = true;
    const tiles = this.tiles, tm = this.tileMesh;
    for (let i = 0; i < tiles.length; i++) {
      const o = tiles[i];
      const p = smooth((m - o.d * 0.35) / 0.65);
      const ps = pop >= 1 ? 1 : easeOutBack((pop - o.d * 0.45) / 0.55);
      tmpP.set(o.x, 0, o.z);
      const w = 0.98 * Math.max(0.001, Math.min(1.05, ps));
      tmpS.set(w, 0.1 + p * 0.04, w);
      tmpM.compose(tmpP, tmpQ.identity(), tmpS);
      tm.setMatrixAt(i, tmpM);
      tmpC.copy(o.cFlat).lerp(o.cIso, p);
      tm.setColorAt(i, tmpC);
    }
    tm.instanceMatrix.needsUpdate = true;
    tm.instanceColor.needsUpdate = true;
  }

  updateTree(force) {
    if (!this.dirtyTree && !force) return;
    this.dirtyTree = false;
    const g = this.g;
    const apply = (list, mesh) => {
      const v = this.voxSize;
      for (let i = 0; i < list.length; i++) {
        const o = list[i];
        const s = easeOutBack((g - o.t0) / 0.14);
        const k = Math.max(0.0001, s) * v * (o.scale || 1);
        tmpP.set(o.x, o.y, o.z);
        tmpS.set(k, k, k);
        tmpM.compose(tmpP, tmpQ.identity(), tmpS);
        mesh.setMatrixAt(i, tmpM);
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.visible = g > 0.001;
    };
    apply(this.treeVox, this.treeMesh);
    apply(this.glowVox, this.glowMesh);
  }

  updateDecor() {
    const g = this.g, mesh = this.decorMesh;
    if (!mesh) return;
    for (let i = 0; i < this.decor.length; i++) {
      const d = this.decor[i];
      const s = smooth((g - d.t0) / 0.2);
      tmpP.set(d.x, 0.14, d.z);
      tmpQ.setFromAxisAngle(THREE.Object3D.DEFAULT_UP, d.rot);
      tmpS.set(d.s * s + 1e-4, 0.05 * s + 1e-4, d.s * 0.7 * s + 1e-4);
      tmpM.compose(tmpP, tmpQ, tmpS);
      mesh.setMatrixAt(i, tmpM);
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.visible = g > 0.3;
  }

  updateParticles(dt) {
    const f = this.season.fall, mesh = this.partMesh, W = this.W, H = this.treeH * 1.1;
    const vis = smooth((this.g - 0.6) / 0.4);
    mesh.visible = vis > 0.01;
    if (!mesh.visible) return;
    const t = this.time;
    for (let i = 0; i < this.parts.length; i++) {
      const p = this.parts[i];
      let x, y, z;
      if (f.kind === 'float') {
        x = p.x + Math.sin(t * 0.4 * p.sp + p.ph) * 1.6;
        y = this.treeH * 0.15 + ((p.y * 0.6 + Math.sin(t * 0.3 * p.sp + p.ph * 2) * 1.2) % (H * 0.7));
        z = p.z + Math.cos(t * 0.35 * p.sp + p.ph) * 1.6;
        const tw = 0.4 + 0.6 * Math.max(0, Math.sin(t * 2.2 * p.sp + p.ph * 3));
        tmpS.setScalar(p.s * vis * tw + 1e-4);
        tmpQ.identity();
      } else {
        p.y -= dt * f.speed * p.sp * (this.treeH / 18);
        if (p.y < 0.2) { const rr = this.treeR * 1.3; p.y = H * (0.55 + Math.random() * 0.45); p.x = (Math.random() - 0.5) * rr * 2; p.z = (Math.random() - 0.5) * rr * 2; }
        x = p.x + Math.sin(t * 0.9 * p.sp + p.ph) * f.sway;
        z = p.z + Math.cos(t * 0.7 * p.sp + p.ph) * f.sway * 0.6;
        y = p.y;
        tmpQ.setFromAxisAngle(tmpP.set(0.3, 1, 0.2).normalize(), t * p.sp + p.ph);
        tmpS.set(p.s * vis + 1e-4, p.s * 0.35 * vis + 1e-4, p.s * vis + 1e-4);
      }
      tmpP.set(x, y, z);
      tmpM.compose(tmpP, tmpQ, tmpS);
      mesh.setMatrixAt(i, tmpM);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }

  // ---------- 相机 ----------
  updateCamera(opts = {}) {
    const m = smooth(this.m);
    const width = opts.width ?? this.width, height = opts.height ?? this.height;
    const dock = opts.dock ?? this.dockPx;
    const elev = lerp(89.95, 31 + this.pitch * 40, m) * Math.PI / 180;
    const az = lerp(0, Math.PI / 4 + this.yaw * m, m);
    const dir = tmpP.set(Math.cos(elev) * Math.sin(az), Math.sin(elev), Math.cos(elev) * Math.cos(az));
    const cam = this.camera;
    const W = this.W || 30;
    const R = 400;
    cam.position.copy(dir).multiplyScalar(R);
    cam.up.set(0, 1, 0);
    cam.lookAt(0, 0, 0);
    cam.updateMatrixWorld();

    // 需要放进画面里的盒子
    const hw = W / 2;
    const top = lerp(0.5, (this.treeTop || W) * lerp(0.6, 1, smooth(this.g)), m);
    const bot = lerp(0, -1.7, m);
    const inv = cam.matrixWorldInverse;
    let minX = 1e9, maxX = -1e9, minY = 1e9, maxY = -1e9;
    const v = new THREE.Vector3();
    for (const x of [-hw, hw]) for (const z of [-hw, hw]) for (const y of [bot, top]) {
      v.set(x, y, z).applyMatrix4(inv);
      minX = Math.min(minX, v.x); maxX = Math.max(maxX, v.x);
      minY = Math.min(minY, v.y); maxY = Math.max(maxY, v.y);
    }
    const pad = lerp(1.1, 1.08, m);
    const availH = Math.max(100, height - dock);
    const aspectAvail = width / availH;
    const halfW = ((maxX - minX) / 2) * pad;
    const halfH = ((maxY - minY) / 2) * pad;
    const hh = Math.max(halfH, halfW / aspectAvail);
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    const Hh = hh * height / availH; // 整个画布的半高
    const f = (availH / 2) / height;
    const T = cy + 2 * Hh * f;
    cam.top = T; cam.bottom = T - 2 * Hh;
    const halfWFull = Hh * (width / height);
    cam.left = cx - halfWFull; cam.right = cx + halfWFull;
    cam.near = 1; cam.far = R * 2;
    cam.updateProjectionMatrix();
    this.pxPerUnit = height / (2 * Hh);

    // 光：码模式从正上方打光，树模式从侧上方
    const s = this.season || {};
    const L = s.light || [-0.55, 1, 0.55];
    const ld = new THREE.Vector3(lerp(0.0, L[0], m), lerp(1, L[1], m), lerp(0.002, L[2], m)).normalize();
    this.sun.position.copy(ld).multiplyScalar(W * 2.5);
    this.sun.target.position.set(0, 0, 0);
    this.sun.intensity = lerp(1.25, s.sunI ?? 1.65, m);
    this.sun.color.copy(this.white).lerp(this.sunIso || this.white, m);
    this.ambient.intensity = lerp(1.95, s.ambI ?? 1.85, m);
    this.hemi.intensity = m * (s.hemi ? s.hemi[2] : 0);
    if (this.sparks) this.sparks.material.uniforms.uPx.value = this.pxPerUnit * this.renderer.getPixelRatio();
  }

  resize() {
    const c = this.canvas;
    const w = c.clientWidth || window.innerWidth, h = c.clientHeight || window.innerHeight;
    this.width = w; this.height = h;
    const dpr = Math.min(window.devicePixelRatio || 1, this.maxDpr || 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  // 在指定尺寸下渲染一张图（海报用）
  snapshot(w, h, mode = 'tree') {
    const saveM = this.m, saveG = this.g;
    const savePR = this.renderer.getPixelRatio();
    if (mode === 'tree') { this.m = 1; this.g = 1; } else { this.m = 0; this.g = 0; }
    this.dirtyModules = true; this.dirtyTree = true;
    this.updateModules(); this.updateTree(); this.updateDecor();
    this.applyLook(mode === 'tree' ? 1 : 0);
    this.sparks.material.uniforms.uOpacity.value = mode === 'tree' ? 1 : 0;
    this.sparks.visible = mode === 'tree';
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(w, h, false);
    this.updateCamera({ width: w, height: h, dock: 0 });
    this.sparks.material.uniforms.uPx.value = this.pxPerUnit;
    this.renderer.render(this.scene, this.camera);
    const out = document.createElement('canvas');
    out.width = w; out.height = h;
    out.getContext('2d').drawImage(this.canvas, 0, 0, w, h);
    this.m = saveM; this.g = saveG;
    this.dirtyModules = true; this.dirtyTree = true;
    this.renderer.setPixelRatio(savePR);
    this.resize();
    this.update(0);
    this.render();
    return out;
  }

  // 拖动
  drag(dx, dy) {
    if (this.m < 0.5) return;
    this.idle = 0;
    this.yaw -= dx * 0.006;
    this.pitch = Math.max(-0.35, Math.min(0.55, this.pitch + dy * 0.004));
    this.yawV = -dx * 0.25;
  }
}

function radialTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 10, 64, 64, 64);
  gr.addColorStop(0, 'rgba(60,45,30,0.55)');
  gr.addColorStop(0.55, 'rgba(60,45,30,0.22)');
  gr.addColorStop(1, 'rgba(60,45,30,0)');
  g.fillStyle = gr;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// 发光的小点：用一个着色器画，动画全在显卡里算
function makeSparkles(list, rise) {
  const n = Math.max(1, list.length);
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), ph = new Float32Array(n), drift = new Float32Array(n);
  const c = new THREE.Color();
  list.forEach((p, i) => {
    pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
    c.set(p.color); col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    size[i] = p.size; ph[i] = Math.random(); drift[i] = p.drift;
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
  geo.setAttribute('aPhase', new THREE.BufferAttribute(ph, 1));
  geo.setAttribute('aDrift', new THREE.BufferAttribute(drift, 1));
  geo.setDrawRange(0, list.length);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uPx: { value: 20 }, uOpacity: { value: 0 }, uRise: { value: rise } },
    vertexShader: `
      attribute vec3 aColor; attribute float aSize; attribute float aPhase; attribute float aDrift;
      uniform float uTime; uniform float uPx; uniform float uRise;
      varying vec3 vColor; varying float vA;
      void main() {
        vec3 p = position;
        float fade = 1.0;
        if (aDrift > 0.5) {
          float sp = 0.035 + fract(aPhase * 7.31) * 0.05;
          float f = fract(uTime * sp + aPhase);
          p.y += f * uRise;
          p.x += sin(uTime * 0.45 + aPhase * 6.28) * 0.9;
          p.z += cos(uTime * 0.38 + aPhase * 9.1) * 0.9;
          fade = sin(f * 3.14159);
        }
        float tw = 0.55 + 0.45 * sin(uTime * (1.3 + aPhase * 2.2) + aPhase * 40.0);
        vColor = aColor;
        vA = fade * tw;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * uPx * (0.7 + 0.3 * tw);
      }`,
    fragmentShader: `
      uniform float uOpacity;
      varying vec3 vColor; varying float vA;
      void main() {
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float a = exp(-d * d * 5.0) * 0.75 + exp(-d * d * 60.0) * 0.9;
        a *= vA * uOpacity;
        gl_FragColor = vec4(mix(vColor, vec3(1.0), exp(-d * d * 60.0) * 0.6) * a, a * 0.15);
      }`,
    transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  pts.visible = false;
  return pts;
}

// ---------- 用体素生成一棵树 ----------
function buildTree(season, S, seed) {
  const rand = rng(seed * 31 + 7);
  const noise = makeNoise(seed + 101);
  const v = Math.max(0.32, S / 58);
  const voxels = [];
  const key = (i, j, k) => ((i + 512) * 1024 + (j + 512)) * 1024 + (k + 512);
  const solid = new Map();
  const put = (i, j, k, kind) => { const kk = key(i, j, k); if (!solid.has(kk) || kind === 'trunk') solid.set(kk, { i, j, k, kind }); };

  const type = season.tree;
  let top = 0, radius = 0;

  // 树干和枝：沿线段放一串球
  const branch = (a, b, r0, r1) => {
    const len = a.distanceTo(b);
    const steps = Math.ceil(len / (v * 0.5));
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      const p = a.clone().lerp(b, t);
      const r = lerp(r0, r1, t);
      const ri = Math.ceil(r / v);
      const ci = Math.round(p.x / v), cj = Math.round(p.y / v), ck = Math.round(p.z / v);
      for (let i = -ri; i <= ri; i++) for (let j = -ri; j <= ri; j++) for (let k = -ri; k <= ri; k++) {
        if ((i * i + j * j + k * k) * v * v <= r * r + 1e-6) put(ci + i, cj + j, ck + k, 'trunk');
      }
    }
  };

  const blobs = [];
  let crownY = 0;
  if (type === 'pine') {
    const H = S * 1.0, base = S * 0.12, Rb = S * 0.36;
    top = base + H;
    radius = Rb;
    branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, base + H * 0.4, 0), S * 0.05, S * 0.03);
    const tiers = 5;
    const j0 = Math.floor(base / v), j1 = Math.ceil((base + H) / v);
    for (let j = j0; j <= j1; j++) {
      const y = j * v;
      const t = (y - base) / H;
      const tierF = (t * tiers) % 1;
      const rr = Rb * (1 - t * 0.92) * (0.3 + 0.7 * (1 - tierF)) + v * 0.6;
      const ri = Math.ceil(rr / v) + 1;
      for (let i = -ri; i <= ri; i++) for (let k = -ri; k <= ri; k++) {
        const x = i * v, z = k * v;
        const d = Math.hypot(x, z);
        const nz = noise(x * 0.35, y * 0.35, z * 0.35) * v * 1.4;
        if (d <= rr + nz) put(i, j, k, 'leaf');
      }
    }
  } else {
    const blossom = type === 'blossom';
    const trunkTop = S * (blossom ? 0.3 : 0.32);
    const R = S * (blossom ? 0.42 : 0.38);
    radius = R;
    const cy = S * (blossom ? 0.62 : 0.66);
    crownY = cy + R * 0.1;
    // 树干，底部略粗，到上面分成几根主枝
    branch(new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(0, trunkTop, 0), S * 0.06, S * 0.045);
    branch(new THREE.Vector3(0, -0.2, 0), new THREE.Vector3(0, S * 0.05, 0), S * 0.09, S * 0.06);
    const limbs = 3 + ((rand() * 2) | 0);
    const limbEnds = [];
    for (let l = 0; l < limbs; l++) {
      const a = (l / limbs) * Math.PI * 2 + rand() * 0.8;
      const reach = R * (0.35 + rand() * 0.2);
      const e = new THREE.Vector3(Math.cos(a) * reach, cy - R * (0.05 + rand() * 0.2), Math.sin(a) * reach);
      branch(new THREE.Vector3(0, trunkTop - S * 0.02, 0), e, S * 0.04, S * 0.022);
      limbEnds.push(e);
    }
    // 树冠：很多团叶子散在一个扁椭球壳上，形状像云
    blobs.push({ c: new THREE.Vector3(0, cy + R * 0.1, 0), r: R * 0.6, sy: 0.8 });
    const nb = 9 + ((rand() * 4) | 0);
    for (let b = 0; b < nb; b++) {
      const a = (b / nb) * Math.PI * 2 + rand() * 0.6;
      const lift = rand() * 2 - 1;
      const out = R * (blossom ? 0.72 : 0.62) * Math.sqrt(1 - lift * lift * 0.5) * (0.8 + rand() * 0.35);
      const c = new THREE.Vector3(Math.cos(a) * out, cy + lift * R * (blossom ? 0.28 : 0.38), Math.sin(a) * out);
      blobs.push({ c, r: R * (0.34 + rand() * 0.16), sy: blossom ? 0.72 : 0.85 });
      // 枝从最近的主枝伸过去
      let best = limbEnds[0];
      for (const le of limbEnds) if (le.distanceTo(c) < best.distanceTo(c)) best = le;
      branch(best, best.clone().lerp(c, 0.7), S * 0.022, S * 0.012);
    }
    blobs.push({ c: new THREE.Vector3((rand() - 0.5) * R * 0.3, cy + R * (blossom ? 0.38 : 0.5), (rand() - 0.5) * R * 0.3), r: R * 0.42, sy: 0.85 });
    let maxY = 0;
    for (const bl of blobs) maxY = Math.max(maxY, bl.c.y + bl.r * bl.sy);
    top = maxY + v;
    const ext = R * 1.35;
    const imin = Math.floor(-ext / v), imax = Math.ceil(ext / v);
    const jmin = Math.floor((cy - R * 1.0) / v), jmax = Math.ceil(top / v);
    for (let i = imin; i <= imax; i++) for (let j = jmin; j <= jmax; j++) for (let k = imin; k <= imax; k++) {
      const x = i * v, y = j * v, z = k * v;
      let f = -1;
      for (const bl of blobs) {
        const dx = x - bl.c.x, dy = (y - bl.c.y) / bl.sy, dz = z - bl.c.z;
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz) / bl.r;
        f = Math.max(f, 1 - d);
      }
      f += noise(x * 0.22, y * 0.22, z * 0.22) * 0.16 + noise(x * 0.6, y * 0.6, z * 0.6) * 0.07;
      if (y < cy - R * 0.25) f -= 0.12; // 树冠底部更稀，露出枝干
      if (f > 0) put(i, j, k, 'leaf');
    }
  }

  // 只保留表面的体素
  const has = (i, j, k) => solid.has(key(i, j, k));
  let minJ = Infinity, maxJ = -Infinity;
  for (const s of solid.values()) { minJ = Math.min(minJ, s.j); maxJ = Math.max(maxJ, s.j); }
  const spanJ = Math.max(1, maxJ - minJ);
  const leafNoise = makeNoise(seed + 55);
  const cTop = new THREE.Color();
  const sparks = [];
  const Ld = new THREE.Vector3(...(season.light || [-0.55, 1, 0.55])).normalize();
  const hiC = new THREE.Color(season.leafHi || '#ffffff');
  const shC = new THREE.Color(season.leafShade || '#334466');
  const crownC = new THREE.Vector3(0, type === 'pine' ? top * 0.45 : crownY, 0);
  const nrm = new THREE.Vector3();
  for (const s of solid.values()) {
    const { i, j, k } = s;
    const exposed = !has(i + 1, j, k) || !has(i - 1, j, k) || !has(i, j + 1, k) || !has(i, j - 1, k) || !has(i, j, k + 1) || !has(i, j, k - 1);
    if (!exposed) continue;
    const x = i * v, y = j * v, z = k * v;
    if (y < -0.1) continue;
    const hf = (j - minJ) / spanJ;
    let color, glow = false, scale = 1;
    if (s.kind === 'trunk') {
      color = new THREE.Color(season.trunk[(rand() * season.trunk.length) | 0]);
    } else {
      const pal = season.leaves;
      const n = (leafNoise(x * 0.18, y * 0.18, z * 0.18) + 1) / 2;
      const idx = Math.min(pal.length - 1, Math.floor((n * 0.7 + rand() * 0.3) * pal.length));
      color = new THREE.Color(pal[idx]);
      // 越靠下、越靠里越暗一点
      const dark = lerp(season.leafDark, 1.06, hf);
      color.multiplyScalar(dark);
      // 光影：朝光的一面亮而暖，背光的一面偏蓝紫
      nrm.set(x - crownC.x, (y - crownC.y) * 0.9, z - crownC.z);
      if (type === 'pine') nrm.y = nrm.y * 0.5 + Math.hypot(x, z) * 0.6;
      nrm.normalize();
      const lit = nrm.dot(Ld);
      const hi = smooth((lit + 0.15) / 1.0);
      color.lerp(shC, (1 - hi) * (1 - hf * 0.4) * 0.62);
      color.lerp(hiC, hi * hi * 0.5);
      const sunny = lit > 0.45 && !has(i, j + 1, k);
      if (type !== 'pine' && sunny && rand() < 0.03) {
        sparks.push({ x: x + nrm.x * v * 0.6, y: y + v * 0.9, z: z + nrm.z * v * 0.6, size: v * (2.4 + rand() * 2), color: season.leafHi, drift: 0 });
      }
      if (type === 'pine') {
        if (!has(i, j + 1, k) && rand() > 0.5) color = new THREE.Color(season.snow[(rand() * season.snow.length) | 0]);
        else if (rand() < 0.085) {
          color = new THREE.Color(season.lights[(rand() * season.lights.length) | 0]); glow = true; scale = 0.85;
          const out = new THREE.Vector3(x, 0, z).normalize().multiplyScalar(v * 0.7);
          sparks.push({ x: x + out.x, y: y + v * 0.5, z: z + out.z, size: v * (4 + rand() * 2.5), color: '#' + color.getHexString(), drift: 0 });
        }
      } else if (type === 'blossom' && rand() < 0.05) {
        color = cTop.set('#ffffff').clone();
      }
    }
    // 生长顺序：先树干从下往上，再树冠
    const dist = Math.hypot(x, z) / (radius || 1);
    const t0 = s.kind === 'trunk' ? hf * 0.32 : 0.28 + hf * 0.35 + dist * 0.22 + rand() * 0.08;
    voxels.push({ x, y: y + v * 0.5, z, color, glow, scale, t0: Math.min(0.86, t0) });
  }
  if (type === 'pine') {
    // 顶上的星星
    const sy = top + v * 0.6;
    const pts = [[0, 0, 0], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 2, 0]];
    for (const [a, b, c] of pts) voxels.push({ x: a * v, y: sy + b * v, z: c * v, color: new THREE.Color('#ffd84a'), glow: true, scale: 1, t0: 0.86 });
    sparks.push({ x: 0, y: sy + v * 0.5, z: 0, size: v * 14, color: '#ffe48a', drift: 0 });
    top = sy + 2.5 * v;
  }
  return { voxels, top, radius, v, sparks };
}
export { buildTree };
