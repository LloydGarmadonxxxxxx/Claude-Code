// 3D 场景：像素方块组成的二维码，切换后长成一棵立体像素树
import * as THREE from './vendor/three.module.min.js?v=1797835427';
import { rng } from './qr.js?v=1797835427';

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (x) => { x = clamp01(x); return x * x * (3 - 2 * x); };
const easeOutBack = (x) => {
  x = clamp01(x);
  const c1 = 1.5, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const lerp = (a, b, t) => a + (b - a) * t;
// 轻微回弹：长出来时稍微鼓一下再回到原大小，不会一下子弹得太猛
const easeOutSoft = (x) => {
  x = clamp01(x);
  const c1 = 0.7, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const seg = (t, a, b) => clamp01((t - a) / (b - a));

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
    // 码⇄树 是一整段时间线 T：0=码 1=树。u 匀速走向目标，T 像弹簧一样柔和地跟着 u，
    // 所以开始和结束都是慢慢加速、慢慢停下，中途点回去也是顺着折回，不会突然倒放
    this.T = 0; this.u = 0; this.Tv = 0;
    this.gCap = 1; // 换季节/换内容时先让树收起来再长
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

    // ---- 浮空的一块地：底座下面的泥土和岩石，往下收成尖（只在树模式出现） ----
    const isl = buildIsland(season, W, seed);
    this.islandD = isl.depth; this.islandWall = isl.wallH;
    const mkIsl = (list, shadow) => {
      const mesh = new THREE.InstancedMesh(centerBox, this.lambert, Math.max(1, list.length));
      mesh.count = list.length;
      mesh.receiveShadow = shadow;
      list.forEach((b, i) => {
        tmpP.set(b.x, b.y, b.z); tmpQ.identity(); tmpS.set(b.sx, b.sy, b.sz);
        tmpM.compose(tmpP, tmpQ, tmpS);
        mesh.setMatrixAt(i, tmpM);
        mesh.setColorAt(i, b.c);
      });
      return mesh;
    };
    const islandG = new THREE.Group();
    islandG.position.y = 0;
    islandG.add(mkIsl(isl.body, true));
    const rimG = new THREE.Group();
    rimG.add(mkIsl(isl.rim, false));
    root.add(islandG, rimG);
    this.islandG = islandG; this.rimG = rimG;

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
      decor.push({ x, z, s, rot: rand() * Math.PI, color: new THREE.Color(season.decor[(rand() * season.decor.length) | 0]), t0: 0.5 + rand() * 0.3 });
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
    // 切换时停住拖动留下的惯性，镜头只走最短的那段路
    this.yawV = 0;
    this.wrapYaw();
  }

  // 转了好几圈的角度收回到一圈以内（在树的画面里看起来完全一样）
  wrapYaw() {
    if (this.m < 0.999) return;
    const TAU = Math.PI * 2;
    // 让 π/4 + yaw 落在 (-π, π]：回到码的时候最多转半圈
    this.yaw -= TAU * Math.ceil((this.yaw - 0.75 * Math.PI) / TAU);
  }

  // ---------- 每帧更新 ----------
  update(dt) {
    this.time += dt;
    this.idle += dt;
    // 时间线：码→树 约 3 秒，树→码 约 2.5 秒，两边是同一条路正着走和倒着走
    const target = this.mode === 'tree' ? 1 : 0;
    const dur = target ? 2.5 : 2.0;
    this.u += Math.max(-dt / dur, Math.min(dt / dur, target - this.u));
    const w = 8;
    for (let k = 0, n = Math.max(1, Math.ceil(dt / 0.02)), h = dt / n; k < n; k++) {
      this.Tv += (w * w * (this.u - this.T) - 2 * w * this.Tv) * h;
      this.T += this.Tv * h;
    }
    if (this.u === target && Math.abs(this.T - target) < 0.0005 && Math.abs(this.Tv) < 0.003) { this.T = target; this.Tv = 0; }
    this.T = clamp01(this.T);
    // 待重建：先让树收起来，换好再长回来
    if (this.pending) {
      this.gCap = Math.max(0, this.gCap - dt / 0.6);
      if (this.gCap <= 0 || this.g <= 0) {
        const p = this.pending;
        this.build(p.matrix, p.season, p.seed);
        this.pop = 0;
        this.gCap = 0;
      }
    } else if (this.gCap < 1) {
      this.gCap = Math.min(1, this.gCap + dt / 2.0);
    }
    // 镜头转过去（m）和树长出来（g）有一段重叠：镜头还在转，树已经开始冒芽
    this.m = seg(this.T, 0, 0.52);
    this.g = Math.min(seg(this.T, 0.3, 1), this.gCap);
    if (this.pop < 1) this.pop = Math.min(1, this.pop + dt / 1.0);

    // 拖动的惯性 + 空闲时轻轻摆动
    this.yaw += this.yawV * dt;
    this.yawV *= Math.pow(0.04, dt);
    this.wrapYaw();
    if (!this.dragging && this.idle > 2.5) {
      let target = Math.sin(this.time * 0.25) * 0.22;
      // 往最近的那一圈回，不倒着转好几圈
      target += Math.PI * 2 * Math.round((this.yaw - target) / (Math.PI * 2));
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

    const settled = !this.pending && ((this.mode === 'tree' && this.T >= 1 && this.g >= 1) || (this.mode === 'flat' && this.T <= 0));
    if (settled && !this.wasSettled && this.onModeSettled) this.onModeSettled(this.mode);
    this.wasSettled = settled;
  }

  // 码模式 → 树模式的颜色过渡（码模式保持原样，保证能扫）
  applyLook(m) {
    this.slabTopMat[2].color.copy(this.slabFlatTop).lerp(this.slabIsoTop, m);
    for (const i of [0, 1, 4, 5]) this.slabTopMat[i].color.copy(this.sideFlat).lerp(this.sideIso, m);
    this.slabTopMat[3].color.copy(this.lowFlat).lerp(this.lowIso, m);
    this.slabLowMat.color.copy(this.lowFlat).lerp(this.lowIso, m);
    this.contact.material.opacity = 0;
    const s = Math.max(0.001, m);
    this.islandG.scale.set(lerp(0.92, 1, m), s, lerp(0.92, 1, m));
    this.islandG.visible = m > 0.01;
    this.rimG.scale.set(1, s, 1);
    this.rimG.visible = m > 0.01;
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
      // 从中间往外一圈圈轻轻浮起再落下，像水波
      const hop = Math.sin(p * Math.PI) * 0.32;
      const w = 0.5 * (0.5 + 0.5 * Math.min(1, ps)) * (1 - 0.07 * Math.sin(p * Math.PI));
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
        const s = easeOutSoft((g - o.t0) / 0.2);
        const k = Math.max(0.0001, s) * v * (o.scale || 1);
        // 叶子从所在那一团的中心往外长开
        const e = Math.min(1, s);
        if (o.ox !== undefined) tmpP.set(lerp(o.ox, o.x, e), lerp(o.oy, o.y, e), lerp(o.oz, o.z, e));
        else tmpP.set(o.x, o.y, o.z);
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
    const pts = [];
    for (const x of [-hw, hw]) for (const z of [-hw, hw]) for (const y of [bot, top]) pts.push([x, y, z]);
    // 浮空那块地：中间一圈和最下面的尖
    const D = (this.islandD || 0) * m;
    if (D > 0) {
      const wh = (this.islandWall || 0) * m;
      for (const x of [-1, 1]) for (const z of [-1, 1]) pts.push([x * hw, -wh, z * hw]);
      pts.push([0, -D - 1.5, 0]);
    }
    for (const [x, y, z] of pts) {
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

// 底座下面那块浮空的地（照 Lloyd 给的参考图）：
// 上面一层草往侧面垂下来，下面是一块块暖棕色的土，夹着灰石块，
// 先直直往下一段，再一阶一阶收成尖，底下垂着细根。
// y=0 是底座顶面，往下是负的。外圈一层稍微往外凸一点，盖住底座的侧面。
const ISLAND_PAL = {
  spring: { dirt: ['#c4844f', '#b5763f', '#a8693b', '#ba7b48', '#99603a'], stone: ['#a9a6b1', '#9a97a4', '#b6b3bd', '#8d8a99'], root: ['#b08a5a', '#a07c4c', '#c09a68'] },
  summer: { dirt: ['#b8773f', '#a96a36', '#9c5f33', '#ad6f3b', '#8d5530'], stone: ['#a3a2a6', '#95949a', '#afaeb2', '#88878f'], root: ['#a07c4c', '#8f6d40', '#b08a5a'] },
  autumn: { dirt: ['#b0623a', '#9f5533', '#904a2d', '#a85c37', '#7f4128'], stone: ['#ab9d92', '#9c8f84', '#b6a99d', '#8e8177'], root: ['#9a6e44', '#87603a', '#a87b4e'] },
  winter: { dirt: ['#8d6a58', '#7f5e4e', '#735446', '#86655a', '#6a4d42'], stone: ['#a3aebb', '#949fad', '#b0bac6', '#8792a1'], root: ['#8a6c56', '#7a5e4a', '#97796a'] },
};
function buildIsland(season, W, seed) {
  const rand = rng(seed ^ 0x51ab1e77);
  const noise = makeNoise(seed ^ 0x2c1b);
  const hw = W / 2;
  const key = season.key;
  const winter = key === 'winter';
  const pal = ISLAND_PAL[key] || ISLAND_PAL.spring;
  const col = (a) => a[(rand() * a.length) | 0];
  const C = (hex) => new THREE.Color(hex);
  const jit = (c, k = 0.1) => c.clone().multiplyScalar(1 + (rand() - 0.5) * k);
  const wallH = Math.round(W * 0.2);
  const slope = 1.25;
  const tx = (rand() - 0.5) * W * 0.1, tz = (rand() - 0.5) * W * 0.1;
  const body = [], rim = [];
  const dep = [];
  let maxD = 0;
  // 每一列有多深
  for (let i = 0; i < W; i++) {
    dep.push([]);
    for (let k = 0; k < W; k++) {
      const x = -hw + 0.5 + i, z = -hw + 0.5 + k;
      const cheb = Math.max(Math.abs(x - tx * 0.3), Math.abs(z - tz * 0.3)) / hw;
      const eu = Math.hypot(x - tx * 0.5, z - tz * 0.5) / (hw * 1.2);
      const r = Math.min(1, lerp(cheb, eu, 0.35));
      const inset = (1 - r) * hw;
      let d = wallH + inset * slope;
      d += noise(x * 0.35, 7.7, z * 0.35) * 2.2 + (rand() - 0.5) * 1.2;
      if (inset < 1.2) d -= rand() * 2; // 外墙底边参差一点
      const re = Math.hypot(x - tx, z - tz) / hw;
      d += 5 * Math.pow(Math.max(0, 1 - re / 0.3), 1.2); // 最下面的尖
      d = Math.max(3, Math.round(d));
      dep[i].push(d);
      if (d > maxD) maxD = d;
    }
  }
  // ---- 作者署名 Kɪɴɢ：右前方那面土墙上，用浅色小石块拼出来 ----
  const SIG = {
    K: ['1...1', '1..1.', '1.1..', '11...', '1.1..', '1..1.', '1...1'],
    I: ['111', '.1.', '.1.', '.1.', '111'],
    N: ['1..1', '11.1', '1.11', '1..1', '1..1'],
    G: ['.111', '1...', '1.11', '1..1', '.111'],
  };
  const sigPx = 0.34, sigRows = 7, sigWord = ['K', 'I', 'N', 'G'];
  let sigCols = -1;
  for (const ch of sigWord) sigCols += SIG[ch][0].length + 1;
  const sigZ0 = hw - 2.4; // 靠近前角，往 -z 写，屏幕上正好从左往右读
  const sigTop = -3.2;
  const sigZA = sigZ0 - sigCols * sigPx - 0.4, sigZB = sigZ0 + 0.4;
  const sigYA = sigTop - sigRows * sigPx - 0.5, sigYB = sigTop + 0.4;
  // 署名后面的那段墙至少要有这么深
  for (let k = 0; k < W; k++) {
    const z = -hw + 0.5 + k;
    if (z > sigZA - 0.6 && z < sigZB + 0.6) dep[W - 1][k] = Math.max(dep[W - 1][k], Math.ceil(-sigYA) + 1);
  }
  const D = (i, k) => (i < 0 || k < 0 || i >= W || k >= W ? 0 : dep[i][k]);
  // 草皮往下垂几格
  const dirtC = pal.dirt.map(C), stoneC = pal.stone.map(C);
  const grassC = season.grass.map(C);
  const leafC = (season.decor || season.grass).map(C);
  const snowC = (season.snow || ['#ffffff']).map(C);
  const topCol = () => {
    if (winter) return jit(snowC[(rand() * snowC.length) | 0], 0.04);
    if (key === 'autumn' && rand() < 0.35) return jit(leafC[(rand() * leafC.length) | 0], 0.08);
    return jit(grassC[(rand() * grassC.length) | 0], 0.08);
  };
  for (let i = 0; i < W; i++) for (let k = 0; k < W; k++) {
    const d = dep[i][k];
    const ring = i === 0 || k === 0 || i === W - 1 || k === W - 1;
    const x = -hw + 0.5 + i, z = -hw + 0.5 + k;
    // 外圈往外凸一点，盖住底座侧面
    const ox = i === 0 ? -0.04 : i === W - 1 ? 0.04 : 0;
    const oz = k === 0 ? -0.04 : k === W - 1 ? 0.04 : 0;
    const drip = ring ? 1 + (rand() < 0.55 ? 1 : 0) + (rand() < 0.22 ? 1 : 0) : 0;
    for (let t = ring ? 0 : 2; t < d; t++) {
      // 只放看得见的那几块
      const vis = ring || t === d - 1 || D(i - 1, k) <= t || D(i + 1, k) <= t || D(i, k - 1) <= t || D(i, k + 1) <= t;
      if (!vis) continue;
      const f = t / maxD;
      let c;
      if (t < drip) {
        c = topCol();
      } else {
        const n3 = noise(x * 0.28, t * 0.32, z * 0.28);
        const isStone = n3 + f * 1.15 - 0.55 > 0.12 || (t === d - 1 && f > 0.55 && rand() < 0.5);
        c = jit(isStone ? stoneC[(rand() * stoneC.length) | 0] : dirtC[(rand() * dirtC.length) | 0], 0.12);
        if (winter && t < drip + 2 && rand() < 0.5) c.lerp(C('#e3ecf4'), 0.35); // 霜
        c.multiplyScalar(1 - f * 0.22);
      }
      const top = t === 0 ? 0.03 : 0;
      body.push({ x: x + ox, y: -t - 0.5 + top / 2, z: z + oz, sx: 1, sy: 1 + top, sz: 1, c });
      // 冬天：草皮下沿挂冰凌
      if (winter && ring && t === drip - 1 && rand() < 0.45) {
        const L = 0.5 + rand() * 1.4;
        rim.push({ x: x + ox * 14, y: -t - 1 - L / 2, z: z + oz * 14, sx: 0.16, sy: L, sz: 0.16, c: C(rand() < 0.5 ? '#e4f3fc' : '#cbe7f7') });
      }
    }
  }
  const nMain = body.length;
  // 从外墙上找一个点：沿某个方向往外走到这一层没土为止
  const sidePoint = (yMin, yMax) => {
    for (let tries = 0; tries < 40; tries++) {
      const a = rand() * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
      const t = yMin + rand() * (yMax - yMin);
      let p = 0;
      const depAt = (px, pz) => D(Math.floor(px + hw), Math.floor(pz + hw));
      while (p < hw * 1.5 && depAt(dx * p, dz * p) > t) p += 0.25;
      if (p < 1 || p >= hw * 1.5) continue;
      return { x: dx * p, y: -t, z: dz * p, dx, dz };
    }
    return null;
  };
  // 凸出来的大石块：2×2 的一小堆方块
  const nStones = 8 + ((rand() * 5) | 0);
  for (let s = 0; s < nStones; s++) {
    const sp = sidePoint(wallH * 0.5, maxD * 0.8);
    if (!sp) continue;
    const base = stoneC[(rand() * stoneC.length) | 0].clone().multiplyScalar(1.06);
    const n = rand() < 0.5 ? 2 : 1;
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let h = 0; h < n; h++) {
      if (n === 2 && rand() < 0.18) continue;
      const cx = sp.x + sp.dx * 0.35 + (a - (n - 1) / 2) * 0.9 * Math.abs(sp.dz) ;
      const cz = sp.z + sp.dz * 0.35 + (a - (n - 1) / 2) * 0.9 * Math.abs(sp.dx);
      body.push({ x: cx + sp.dx * b * 0.6, y: sp.y - h * 0.9, z: cz + sp.dz * b * 0.6, sx: 0.92, sy: 0.92, sz: 0.92, c: jit(base, 0.1) });
    }
    if (winter) body.push({ x: sp.x + sp.dx * 0.6, y: sp.y + 0.5, z: sp.z + sp.dz * 0.6, sx: 1.3, sy: 0.16, sz: 1.3, c: C('#f4f8fc') });
  }
  // 垂下来的细根，大多贴着外墙往下挂
  const rootC = pal.root.map(C);
  const nRoots = 13 + ((rand() * 6) | 0);
  for (let s = 0; s < nRoots; s++) {
    const sp = sidePoint(1.2, wallH * 0.9);
    if (!sp) continue;
    let { x, y, z } = sp;
    x += sp.dx * 0.12; z += sp.dz * 0.12;
    const len = 9 + ((rand() * 14) | 0);
    const c0 = rootC[(rand() * rootC.length) | 0];
    const w = 0.13 + rand() * 0.07;
    for (let q = 0; q < len; q++) {
      body.push({ x, y, z, sx: w, sy: 0.36, sz: w, c: jit(c0, 0.12) });
      y -= 0.32;
      x += sp.dx * (q < 2 ? 0.06 : 0.015) + (rand() - 0.5) * 0.08;
      z += sp.dz * (q < 2 ? 0.06 : 0.015) + (rand() - 0.5) * 0.08;
      if (!winter && q > 3 && rand() < 0.08) body.push({ x: x + sp.dx * 0.12, y, z: z + sp.dz * 0.12, sx: 0.22, sy: 0.16, sz: 0.22, c: jit(grassC[0], 0.1) });
    }
  }
  // 尖下面挂几根
  for (let s = 0; s < 4; s++) {
    let x = tx * 0.5 + (rand() - 0.5) * 3, z = tz * 0.5 + (rand() - 0.5) * 3;
    let y = -D(Math.floor(x + hw), Math.floor(z + hw)) + 0.2;
    const len = 4 + ((rand() * 6) | 0);
    const c0 = rootC[(rand() * rootC.length) | 0];
    for (let q = 0; q < len; q++) {
      body.push({ x, y, z, sx: 0.15, sy: 0.36, sz: 0.15, c: jit(c0, 0.1) });
      y -= 0.32; x += (rand() - 0.5) * 0.1; z += (rand() - 0.5) * 0.1;
    }
  }

  // ---- 草地边上：草丛、小花（春夏）、落叶和小蘑菇（秋）、雪堆（冬） ----
  const half = hw - 2; // 码的范围
  const edgeSpot = () => {
    const side = (rand() * 4) | 0;
    const u = (rand() * 2 - 1) * (hw - 0.3);
    const v = hw - 0.25 - rand() * 1.5;
    const p = side === 0 ? [u, -v] : side === 1 ? [u, v] : side === 2 ? [-v, u] : [v, u];
    if (Math.max(Math.abs(p[0]), Math.abs(p[1])) < half + 0.25) return null;
    return p;
  };
  const tuft = (px, pz) => {
    const nb = 3 + ((rand() * 3) | 0);
    for (let b = 0; b < nb; b++) {
      const h = 0.25 + rand() * 0.45;
      rim.push({ x: px + (rand() - 0.5) * 0.4, y: h / 2, z: pz + (rand() - 0.5) * 0.4, sx: 0.1, sy: h, sz: 0.1, c: topCol() });
    }
  };
  const flowerHeads = key === 'summer' ? ['#ffffff', '#ffe15a', '#ff9db4', '#c9b6ff'] : ['#ffffff', '#fff3c4', '#ffd84a', '#f6b3c8'];
  const flower = (px, pz) => {
    const h = 0.35 + rand() * 0.4;
    const stem = C('#5c9e34');
    rim.push({ x: px, y: h / 2, z: pz, sx: 0.07, sy: h, sz: 0.07, c: stem });
    rim.push({ x: px + 0.08, y: h * 0.45, z: pz, sx: 0.16, sy: 0.06, sz: 0.1, c: jit(grassC[0], 0.1) });
    const head = C(flowerHeads[(rand() * flowerHeads.length) | 0]);
    rim.push({ x: px, y: h + 0.08, z: pz, sx: 0.36, sy: 0.12, sz: 0.36, c: head });
    rim.push({ x: px, y: h + 0.15, z: pz, sx: 0.14, sy: 0.06, sz: 0.14, c: C('#ffd23a') });
  };
  const nSpots = winter ? 34 : 46;
  for (let s = 0; s < nSpots; s++) {
    const p = edgeSpot();
    if (!p) continue;
    const [px, pz] = p;
    if (winter) {
      const w = 0.4 + rand() * 0.5, h = 0.12 + rand() * 0.2;
      rim.push({ x: px, y: h / 2, z: pz, sx: w, sy: h, sz: w * (0.7 + rand() * 0.5), c: jit(snowC[0], 0.03) });
      continue;
    }
    if ((key === 'spring' && rand() < 0.55) || (key === 'summer' && rand() < 0.3)) {
      const nf = 2 + ((rand() * 3) | 0);
      for (let f = 0; f < nf; f++) flower(px + (rand() - 0.5) * 0.9, pz + (rand() - 0.5) * 0.9);
      tuft(px, pz);
    } else if (key === 'autumn' && rand() < 0.25) {
      // 小蘑菇
      rim.push({ x: px, y: 0.12, z: pz, sx: 0.1, sy: 0.24, sz: 0.1, c: C('#efe3cf') });
      rim.push({ x: px, y: 0.27, z: pz, sx: 0.3, sy: 0.1, sz: 0.3, c: C(rand() < 0.5 ? '#c8452e' : '#a0602e') });
    } else {
      tuft(px, pz);
    }
  }
  // 署名前面别挂石块和细根
  for (let i = body.length - 1; i >= nMain; i--) {
    const b = body[i];
    if (b.x > hw - 1.4 && b.z > sigZA && b.z < sigZB && b.y > sigYA - 0.5 && b.y < sigYB + 0.5) body.splice(i, 1);
  }
  {
    const ink = C(winter ? '#f7fbff' : '#f4ead6');
    const xF = hw + 0.04 + 0.5 + 0.035;
    let col = 0;
    for (const ch of sigWord) {
      const g = SIG[ch], h = g.length, w = g[0].length;
      for (let r = 0; r < h; r++) for (let q = 0; q < w; q++) {
        if (g[r][q] !== '1') continue;
        const y = sigTop - (sigRows - h + r + 0.5) * sigPx; // 小型大写字母和 K 底边对齐
        const z = sigZ0 - (col + q + 0.5) * sigPx;
        body.push({ x: xF, y, z, sx: 0.07, sy: sigPx * 0.92, sz: sigPx * 0.92, c: jit(ink, 0.05) });
      }
      col += w + 1;
    }
  }
  return { body, rim, depth: maxD, wallH };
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
  const v = Math.max(0.4, S / 46);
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

  const clumpOf = new Map();
  let crownY = 0;
  if (type === 'pine') {
    const H = S * 1.0, base = S * 0.1, Rb = S * 0.42;
    top = base + H;
    radius = Rb;
    branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, base + H * 0.4, 0), S * 0.05, S * 0.03);
    const tiers = 6;
    const j0 = Math.floor(base / v), j1 = Math.ceil((base + H) / v);
    for (let j = j0; j <= j1; j++) {
      const y = j * v;
      const t = (y - base) / H;
      const tierF = (t * tiers) % 1;
      const rr = Rb * (1 - t * 0.9) * (0.28 + 0.72 * Math.pow(1 - tierF, 0.7)) + v * 0.6;
      const ri = Math.ceil(rr * 1.2 / v) + 1;
      const tierId = Math.floor(t * tiers);
      for (let i = -ri; i <= ri; i++) for (let k = -ri; k <= ri; k++) {
        const x = i * v, z = k * v;
        const d = Math.hypot(x, z);
        const ang = Math.atan2(z, x);
        // 每层的边缘是一圈下垂的枝梢，一瓣一瓣的
        const scallop = 1 + 0.08 * Math.sin(ang * 7 + tierId * 1.7) + 0.07 * noise(Math.cos(ang) * 2, tierId * 3.1, Math.sin(ang) * 2);
        const nz = noise(x * 0.35, y * 0.35, z * 0.35) * v * 1.2;
        if (d <= rr * scallop + nz) put(i, j, k, 'leaf');
      }
    }
  } else {
    // 春夏秋：从树干往上分叉长枝，枝头挂一团团扁扁的叶簇，簇和簇之间留缝透光
    const sk = season.key;
    const style = sk === 'spring' ? 'cherry' : sk === 'autumn' ? 'maple' : 'tall';
    const clumps = [];
    const up = new THREE.Vector3(0, 1, 0);
    const tmpU = new THREE.Vector3(), tmpW = new THREE.Vector3();
    // 在 dir 周围转出一个新方向：离开 dir 的角度 a，绕 dir 的角度 phi
    const turn = (dir, a, phi) => {
      tmpU.copy(Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : up).cross(dir).normalize();
      tmpW.copy(dir).cross(tmpU).normalize();
      return dir.clone().multiplyScalar(Math.cos(a))
        .add(tmpU.clone().multiplyScalar(Math.cos(phi) * Math.sin(a)))
        .add(tmpW.clone().multiplyScalar(Math.sin(phi) * Math.sin(a))).normalize();
    };
    // 一根有点弯的枝：分两段画，后半段受重力往下垂
    const limb = (p, dir, len, r0, r1, droop) => {
      const mid = p.clone().addScaledVector(dir, len * 0.5);
      const d2 = dir.clone(); d2.y -= droop; d2.normalize();
      const end = mid.clone().addScaledVector(d2, len * 0.5);
      const rm = (r0 + r1) / 2;
      branch(p, mid, r0, rm); branch(mid, end, rm, r1);
      return { end, dir: d2 };
    };
    const addClump = (c, r, sy, P) => {
      if (P.minClumpY !== undefined) c.y = Math.max(c.y, P.minClumpY * S);
      const h = Math.hypot(c.x, c.z), maxR = (P.maxReach || 9) * S;
      if (h > maxR) { c.x *= maxR / h; c.z *= maxR / h; }
      clumps.push({ c, r, sy });
    };
    const grow = (p, dir, len, r, depth, P) => {
      const { end, dir: d2 } = limb(p, dir, len, r, r * P.taper, P.droop[Math.min(depth, P.droop.length - 1)]);
      if (depth >= P.depth || len < v * 3) {
        addClump(end.clone().add(new THREE.Vector3(0, P.clumpLift * S, 0)), P.clumpR * S * (0.8 + rand() * 0.45), P.clumpSy, P);
        return;
      }
      if (depth >= P.midClumpFrom && rand() < 0.6) {
        const mc = p.clone().lerp(end, 0.65);
        addClump(mc.add(new THREE.Vector3(0, P.clumpLift * S, 0)), P.clumpR * S * (0.7 + rand() * 0.3), P.clumpSy, P);
      }
      const n = P.kids[0] + ((rand() * (P.kids[1] - P.kids[0] + 1)) | 0);
      const phi0 = rand() * Math.PI * 2;
      for (let c = 0; c < n; c++) {
        const phi = phi0 + (c / n) * Math.PI * 2 + (rand() - 0.5) * 0.8;
        const a = P.spread * (0.7 + rand() * 0.6);
        let nd = turn(d2, a, phi);
        nd.y = Math.max(nd.y, P.minY); nd.normalize();
        grow(end, nd, len * P.lenK * (0.85 + rand() * 0.3), r * P.rK, depth + 1, P);
      }
    };
    const base = new THREE.Vector3(0, -0.2, 0);
    // 树根处略微张开
    branch(base, new THREE.Vector3(0, S * 0.05, 0), S * 0.085, S * 0.06);
    for (let q = 0; q < 4; q++) {
      const a = q * Math.PI / 2 + rand() * 0.6;
      branch(new THREE.Vector3(0, S * 0.025, 0), new THREE.Vector3(Math.cos(a) * S * 0.1, -0.1, Math.sin(a) * S * 0.1), S * 0.038, S * 0.016);
    }
    if (style === 'cherry') {
      // 樱花：矮干，很早分成几根粗枝向四周舒展，枝头下垂，树冠宽而低
      const trunkTop = new THREE.Vector3((rand() - 0.5) * S * 0.03, S * 0.27, (rand() - 0.5) * S * 0.03);
      branch(new THREE.Vector3(0, 0, 0), trunkTop, S * 0.06, S * 0.046);
      const P = { depth: 3, kids: [2, 2], spread: 0.6, lenK: 0.72, rK: 0.62, taper: 0.75, droop: [0, 0.05, 0.14, 0.24], minY: -0.04,
        clumpR: 0.125, clumpSy: 0.6, clumpLift: 0.025, midClumpFrom: 4, minClumpY: 0.3, maxReach: 0.46 };
      const nl = 4 + ((rand() * 2) | 0);
      const phi0 = rand() * Math.PI * 2;
      for (let l = 0; l < nl; l++) {
        const phi = phi0 + (l / nl) * Math.PI * 2 + (rand() - 0.5) * 0.5;
        const d = turn(up, 0.85 + rand() * 0.25, phi);
        grow(trunkTop, d, S * (0.2 + rand() * 0.05), S * 0.034, 0, P);
      }
      clumps.push({ c: trunkTop.clone().add(new THREE.Vector3(0, S * 0.27, 0)), r: S * 0.15, sy: 0.6 });
    } else if (style === 'tall') {
      // 夏：高大的阔叶树，中间一根主干直通到顶，侧枝一层层伸出去，每层叶簇像一层层云
      const H = S * 0.92;
      branch(new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, H * 0.55, 0), S * 0.062, S * 0.04);
      branch(new THREE.Vector3(0, H * 0.55, 0), new THREE.Vector3((rand() - 0.5) * S * 0.04, H, (rand() - 0.5) * S * 0.04), S * 0.034, S * 0.014);
      const tiers = [0.34, 0.5, 0.64, 0.77, 0.88];
      let phi = rand() * Math.PI * 2;
      tiers.forEach((h, ti) => {
        const y = H * h;
        const nb = ti < 3 ? 4 : 3;
        const f = 1 - ti / tiers.length;
        for (let b = 0; b < nb; b++) {
          phi += 2.39996; // 黄金角，层与层错开
          const d = turn(up, lerp(1.05, 0.7, ti / 4) + (rand() - 0.5) * 0.2, phi);
          const P = { depth: 1, kids: [2, 2], spread: 0.5, lenK: 0.55, rK: 0.6, taper: 0.7, droop: [0.05, 0.12], minY: -0.1,
            clumpR: lerp(0.11, 0.15, f), clumpSy: 0.62, clumpLift: 0.015, midClumpFrom: 1 };
          grow(new THREE.Vector3(0, y, 0), d, S * (0.1 + 0.17 * f) * (0.85 + rand() * 0.3), S * lerp(0.016, 0.026, f), 0, P);
        }
      });
      clumps.push({ c: new THREE.Vector3(0, H - S * 0.02, 0), r: S * 0.14, sy: 0.75 });
    } else {
      // 秋：枫树，树干略斜，分成两根不对称的主枝，叶子一层层铺开，一边伸得更远
      const lean = rand() * Math.PI * 2;
      const trunkTop = new THREE.Vector3(Math.cos(lean) * S * 0.04, S * 0.27, Math.sin(lean) * S * 0.04);
      branch(new THREE.Vector3(0, 0, 0), trunkTop, S * 0.062, S * 0.046);
      const P = { depth: 3, kids: [2, 3], spread: 0.55, lenK: 0.68, rK: 0.62, taper: 0.75, droop: [0, 0.04, 0.12, 0.2], minY: -0.05,
        clumpR: 0.12, clumpSy: 0.6, clumpLift: 0.025, midClumpFrom: 3, minClumpY: 0.36, maxReach: 0.44 };
      grow(trunkTop, turn(up, 0.7, lean), S * 0.27, S * 0.036, 0, P);
      grow(trunkTop, turn(up, 0.38, lean + Math.PI * (0.8 + rand() * 0.3)), S * 0.22, S * 0.03, 0, P);
      grow(trunkTop, turn(up, 0.15, lean + Math.PI * 0.5), S * 0.2, S * 0.026, 1, P);
    }

    // 把相邻的叶簇连起来，再在树冠里面垫一团，让树冠饱满、成一整片，边缘还是一团团的
    {
      const base = clumps.slice();
      for (let a = 0; a < base.length; a++) for (let b = a + 1; b < base.length; b++) {
        const A = base[a], B = base[b];
        const d = A.c.distanceTo(B.c);
        if (d < (A.r + B.r) * 1.35 && d > (A.r + B.r) * 0.5) {
          const c = A.c.clone().lerp(B.c, 0.5);
          c.y += Math.min(A.r, B.r) * 0.15;
          clumps.push({ c, r: Math.min(A.r, B.r) * 0.72, sy: (A.sy + B.sy) / 2 });
        }
      }
      let cx = 0, cy = 0, cz = 0, sw = 0, spread = 0;
      for (const c of base) { cx += c.c.x * c.r; cy += c.c.y * c.r; cz += c.c.z * c.r; sw += c.r; }
      cx /= sw; cy /= sw; cz /= sw;
      for (const c of base) spread = Math.max(spread, Math.hypot(c.c.x - cx, c.c.z - cz));
      clumps.push({ c: new THREE.Vector3(cx, cy - spread * 0.05, cz), r: spread * 0.55, sy: 0.5 });
    }
    // 叶簇填进格子：每个格子记下离它最近的叶簇，打光时用
    let mnx = 1e9, mxx = -1e9, mny = 1e9, mxy = -1e9, mnz = 1e9, mxz = -1e9;
    for (const c of clumps) {
      mnx = Math.min(mnx, c.c.x - c.r); mxx = Math.max(mxx, c.c.x + c.r);
      mnz = Math.min(mnz, c.c.z - c.r); mxz = Math.max(mxz, c.c.z + c.r);
      mny = Math.min(mny, c.c.y - c.r * c.sy); mxy = Math.max(mxy, c.c.y + c.r * c.sy);
    }
    const i0 = Math.floor(mnx / v) - 2, k0 = Math.floor(mnz / v) - 2, j0 = Math.floor(mny / v) - 2;
    const NI = Math.ceil(mxx / v) + 3 - i0, NK = Math.ceil(mxz / v) + 3 - k0, NJ = Math.ceil(mxy / v) + 3 - j0;
    const field = new Float32Array(NI * NJ * NK).fill(-1);
    const owner = new Int16Array(NI * NJ * NK).fill(-1);
    clumps.forEach((c, ci) => {
      const a0 = Math.floor((c.c.x - c.r * 1.2) / v), a1 = Math.ceil((c.c.x + c.r * 1.2) / v);
      const b0 = Math.floor((c.c.y - c.r * c.sy * 1.2) / v), b1 = Math.ceil((c.c.y + c.r * c.sy * 1.2) / v);
      const e0 = Math.floor((c.c.z - c.r * 1.2) / v), e1 = Math.ceil((c.c.z + c.r * 1.2) / v);
      for (let i = a0; i <= a1; i++) for (let j = b0; j <= b1; j++) for (let k = e0; k <= e1; k++) {
        const dx = i * v - c.c.x, dy = (j * v - c.c.y) / c.sy, dz = k * v - c.c.z;
        // 叶簇底部平一些、顶部鼓一些，更像一团云
        const fy = dy < 0 ? dy * 1.35 : dy;
        const f = 1 - Math.sqrt(dx * dx + fy * fy + dz * dz) / c.r;
        const idx = ((i - i0) * NJ + (j - j0)) * NK + (k - k0);
        if (f > field[idx]) { field[idx] = f; owner[idx] = ci; }
      }
    });
    for (let i = 0; i < NI; i++) for (let j = 0; j < NJ; j++) for (let k = 0; k < NK; k++) {
      const idx = (i * NJ + j) * NK + k;
      let f = field[idx];
      if (f < -0.3) continue;
      const x = (i + i0) * v, y = (j + j0) * v, z = (k + k0) * v;
      f += noise(x * 0.3, y * 0.3, z * 0.3) * 0.22 + noise(x * 0.8, y * 0.8, z * 0.8) * 0.1;
      if (f > 0) { put(i + i0, j + j0, k + k0, 'leaf'); clumpOf.set(key(i + i0, j + j0, k + k0), clumps[owner[idx]]); }
    }
    let maxY = 0, sumY = 0, sw = 0;
    radius = 0;
    for (const c of clumps) {
      maxY = Math.max(maxY, c.c.y + c.r * c.sy);
      radius = Math.max(radius, Math.hypot(c.c.x, c.c.z) + c.r * 0.8);
      sumY += c.c.y * c.r; sw += c.r;
    }
    top = maxY + v;
    crownY = sumY / sw;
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
      const cl = clumpOf.get(key(i, j, k));
      if (cl) {
        // 每一簇叶子都有自己的亮面和暗面，树冠看起来一层一层的
        const ln = new THREE.Vector3(x - cl.c.x, (y - cl.c.y) / cl.sy, z - cl.c.z).normalize();
        nrm.multiplyScalar(0.45).addScaledVector(ln, 0.55).normalize();
      }
      const lit = nrm.dot(Ld);
      const hi = smooth((lit + 0.15) / 1.0);
      color.lerp(shC, (1 - hi) * (1 - hf * 0.4) * 0.62);
      color.lerp(hiC, hi * hi * 0.5);
      const sunny = lit > 0.45 && !has(i, j + 1, k);
      if (type !== 'pine' && sunny && rand() < 0.03) {
        sparks.push({ x: x + nrm.x * v * 0.6, y: y + v * 0.9, z: z + nrm.z * v * 0.6, size: v * (2.4 + rand() * 2), color: season.leafHi, drift: 0 });
      }
      if (type === 'pine') {
        if (!has(i, j + 1, k) && rand() > 0.45) color = new THREE.Color(season.snow[(rand() * season.snow.length) | 0]);
        else if (rand() < 0.1) {
          color = new THREE.Color(season.lights[(rand() * season.lights.length) | 0]); glow = true; scale = 0.85;
          const out = new THREE.Vector3(x, 0, z).normalize().multiplyScalar(v * 0.7);
          sparks.push({ x: x + out.x, y: y + v * 0.5, z: z + out.z, size: v * (4 + rand() * 2.5), color: '#' + color.getHexString(), drift: 0 });
        }
      } else if (type === 'blossom' && rand() < 0.05) {
        color = cTop.set('#ffffff').clone();
      }
    }
    // 生长顺序：树干和枝从下往上、从里往外长；枝条长到哪里，那一团叶子就从中心往外开到哪里，
    // 不会先出一棵光秃秃的枝干再整片冒叶子
    const dist = Math.hypot(x, z) / (radius || 1);
    const arrive = (yy, rr) => clamp01((yy / v - minJ) / spanJ) * 0.24 + rr * 0.08;
    let t0, ox, oy, oz;
    if (s.kind === 'trunk') {
      t0 = arrive(y, dist);
    } else if (type === 'pine') {
      t0 = 0.08 + hf * 0.55 + dist * 0.14 + rand() * 0.04;
      ox = x * 0.35; oy = y + v * 0.5; oz = z * 0.35;
    } else {
      const cl = clumpOf.get(key(i, j, k));
      if (cl) {
        const rd = Math.min(1, Math.hypot(x - cl.c.x, (y - cl.c.y) / cl.sy, z - cl.c.z) / cl.r);
        t0 = arrive(cl.c.y, Math.hypot(cl.c.x, cl.c.z) / (radius || 1)) * 0.75 + rd * 0.24 + rand() * 0.05;
        ox = lerp(cl.c.x, x, 0.25); oy = lerp(cl.c.y, y + v * 0.5, 0.25); oz = lerp(cl.c.z, z, 0.25);
      } else {
        t0 = 0.2 + hf * 0.35 + dist * 0.15 + rand() * 0.05;
      }
    }
    voxels.push({ x, y: y + v * 0.5, z, ox, oy, oz, color, glow, scale, t0: Math.min(0.8, t0) });
  }
  if (type === 'pine') {
    // 顶上的星星
    const sy = top + v * 0.6;
    const pts = [[0, 0, 0], [0, 1, 0], [0, -1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1], [0, 2, 0]];
    for (const [a, b, c] of pts) voxels.push({ x: a * v, y: sy + b * v, z: c * v, color: new THREE.Color('#ffd84a'), glow: true, scale: 1, t0: 0.78 });
    sparks.push({ x: 0, y: sy + v * 0.5, z: 0, size: v * 14, color: '#ffe48a', drift: 0 });
    top = sy + 2.5 * v;
  }
  return { voxels, top, radius, v, sparks };
}
export { buildTree };
