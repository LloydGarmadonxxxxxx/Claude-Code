import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { Pass, FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { CopyShader } from 'three/addons/shaders/CopyShader.js';
import * as S from './shaders.js';
import { CW, CH } from './shaders.js';
import { windowPoints, windowMask, frameTexture, backTexture, WIN, TW, TH } from './art.js';
import { LW, LH, PAD } from './process.js';

const T = 0.016;          // 卡片厚度
const ZN = -0.03, ZF = -0.56;
const WALL_D = 0.05;   // 窗口内壁的深度
const MAXA = THREE.MathUtils.degToRad(23);
export const TIERS = {
  high: { pr: 2, msaa: 4, bloom: true, seg: [170, 238], shells: 6, dust: 460, fx: 520 },
  mid: { pr: 1.5, msaa: 4, bloom: true, seg: [120, 168], shells: 3, dust: 280, fx: 340 },
  low: { pr: 1.25, msaa: 0, bloom: false, seg: [84, 118], shells: 2, dust: 150, fx: 200 },
};
const lin = a => a.map(v => Math.pow(v, 2.2));
const TINT = { N: [.8, .8, .79], R: [.7, .74, .79], SR: [.88, .66, .56], SSR: [.92, .74, .46] };
const FOILC = { N: [.84, .85, .86], R: [.82, .85, .9], SR: [.95, .8, .66], SSR: [.97, .8, .5] };
const RUNE = { none: [.55, .85, .72], fire: [.95, .55, .3], water: [.4, .7, .95], thunder: [.65, .62, .95], ice: [.65, .85, .95] };
const ELEM = { none: 0, fire: 1, water: 2, thunder: 3, ice: 4 };
const FOIL = { stars: 0, ice: 1, scales: 2, waves: 3, guilloche: 4 };
const MAT = { holo: 0, metal: 1, matte: 2, crystal: 3 };

function shape(pts) { const s = new THREE.Shape(); pts.forEach(([u, v], i) => { const x = (u - .5) * CW, y = (v - .5) * CH; i ? s.lineTo(x, y) : s.moveTo(x, y); }); s.closePath(); return s; }
function roundRect(w, h, r) { const s = new THREE.Shape(), x = -w / 2, y = -h / 2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; }
function dataTex(d, mip = true) {
  const t = new THREE.DataTexture(d.data, d.w, d.h, THREE.RGBAFormat);
  t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; t.needsUpdate = true; return t;
}
// 在 CPU 上把深度写进网格顶点（不在显卡顶点阶段读贴图，所有手机都一样稳）
function sampleRGBA(data, w, h, u, v, ch) {
  const x = Math.min(w - 1, Math.max(0, u * w - .5)), y = Math.min(h - 1, Math.max(0, v * h - .5));
  const x0 = Math.floor(x), y0 = Math.floor(y), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), fx = x - x0, fy = y - y0;
  const g = (xx, yy) => data[(yy * w + xx) * 4 + ch] / 255;
  return (g(x0, y0) * (1 - fx) + g(x1, y0) * fx) * (1 - fy) + (g(x0, y1) * (1 - fx) + g(x1, y1) * fx) * fy;
}
function bakeSubj(geo, data, w, h) {
  const uv = geo.attributes.uv, n = uv.count, a = new Float32Array(n * 3), tx = 3 / w, ty = 3 / h;
  for (let i = 0; i < n; i++) {
    const u = uv.getX(i), v = uv.getY(i), S = (uu, vv) => sampleRGBA(data, w, h, uu, vv, 0);
    a[i * 3] = S(u, v); a[i * 3 + 1] = sampleRGBA(data, w, h, u, v, 3);
    a[i * 3 + 2] = Math.max(Math.abs(S(u + tx, v) - S(u - tx, v)), Math.abs(S(u, v + ty) - S(u, v - ty)));
  }
  geo.setAttribute('aSD', new THREE.BufferAttribute(a, 3));
}
function bakeBg(geo, data, w, h) {
  const uv = geo.attributes.uv, n = uv.count, a = new Float32Array(n);
  for (let i = 0; i < n; i++) a[i] = sampleRGBA(data, w, h, uv.getX(i), uv.getY(i), 0);
  geo.setAttribute('aBD', new THREE.BufferAttribute(a, 1));
}
function canvasTex(c, srgb = true) { const t = new THREE.CanvasTexture(c); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping; return t; }

const STENCIL_IN = { stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc, stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp };

class GlassPass extends Pass {
  constructor(scene, camera, mat) {
    super(); this.scene = scene; this.camera = camera; this.mat = mat;
    this.copy = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: THREE.UniformsUtils.clone(CopyShader.uniforms), vertexShader: CopyShader.vertexShader, fragmentShader: CopyShader.fragmentShader }));
  }
  render(renderer, writeBuffer, readBuffer) {
    this.copy.material.uniforms.tDiffuse.value = readBuffer.texture;
    renderer.setRenderTarget(this.renderToScreen ? null : writeBuffer);
    renderer.clear();
    this.copy.render(renderer);
    this.mat.uniforms.uScene.value = readBuffer.texture;
    const ac = renderer.autoClear; renderer.autoClear = false;
    this.camera.layers.set(1); renderer.render(this.scene, this.camera); this.camera.layers.set(0);
    renderer.autoClear = ac;
  }
}

export class CardScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, stencil: true, powerPreference: 'high-performance', alpha: false });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = 1.0;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.setClearColor(0x050506, 1);
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(26, 1, .1, 20);
    this.card = new THREE.Group();
    this.scene.add(this.card);
    this.time = 0; this.flipT = 0; this.flipTarget = 0; this.bloomBase = .13;
    this.tilt = new THREE.Vector2();
    this.ripples = [];
    this.flash = 0; this.nextBolt = 2;
    this.camDark = 0;
    this.cfg = null;
    const v3 = (x = 0, y = 0, z = 0) => ({ value: new THREE.Vector3(x, y, z) });
    // 共用 uniform（同一个对象引用，改一次全部生效）
    this.U = {
      uTime: { value: 0 }, uTilt: { value: this.tilt }, uLightW: v3(0, 0, 1), uLightL: v3(0, 0, 1), uViewL: v3(0, 0, 1),
      uLightCol: v3(1, 1, 1), uAmbCol: v3(.6, .6, .7), uNight: { value: 0 }, uDusk: { value: 0 },
      uCamTex: { value: null }, uCamOn: { value: 0 },
      uRip: { value: [0, 1, 2, 3].map(() => new THREE.Vector4(0, 0, -99, 0)) },
      uCamD: { value: 3 }, uZNear: { value: ZN }, uZFar: { value: ZF }, uPad: { value: PAD },
      uFlash: { value: 0 }, uDof: { value: 1 }, uFocus: { value: 0 }, uShadowOn: { value: 1 },
      uElem: { value: 0 }, uRain: { value: 0 }, uDaynight: { value: 1 },
      uShine: { value: -9 },
    };
    this.deal = null; this.introK = 1;
    this.blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.blank.needsUpdate = true;
    this.U.uCamTex.value = this.blank;
    this.vtfOK = this.probeVTF(); this.mobile = matchMedia('(pointer: coarse)').matches;
    this.buildBackdrop();
    this.setQuality(this.guessTier());
    this.resize();
    window.addEventListener('resize', () => this.resize());
    try { new ResizeObserver(() => this.resize()).observe(this.canvas.parentElement); } catch { }
    this.ft = []; this.autoQ = true;
  }

  // 有些手机显卡在顶点阶段读贴图会读错（读成 0），人物就被放到背景后面看不见。开场先测一次，读错就把人物摆成一层平的
  probeVTF() {
    try {
      const tex = new THREE.DataTexture(new Uint8Array(4 * 4 * 4).fill(200), 4, 4, THREE.RGBAFormat);
      tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter; tex.needsUpdate = true;
      const m = new THREE.ShaderMaterial({
        uniforms: { uT: { value: tex } },
        vertexShader: 'uniform sampler2D uT; varying float vV; void main(){ vV = textureLod(uT, vec2(.5), 0.).r; gl_Position = vec4(0.,0.,0.,1.); gl_PointSize = 4.; }',
        fragmentShader: 'varying float vV; void main(){ gl_FragColor = vec4(vV, 0., 0., 1.); }',
        depthTest: false, depthWrite: false,
      });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([0, 0, 0], 3));
      const sc = new THREE.Scene(); const pt = new THREE.Points(g, m); pt.frustumCulled = false; sc.add(pt);
      const rt = new THREE.WebGLRenderTarget(4, 4);
      const prevT = this.renderer.toneMapping; this.renderer.toneMapping = THREE.NoToneMapping;
      this.renderer.setRenderTarget(rt); this.renderer.setClearColor(0x000000, 1); this.renderer.clear();
      this.renderer.render(sc, new THREE.Camera());
      const px = new Uint8Array(4 * 16); this.renderer.readRenderTargetPixels(rt, 0, 0, 4, 4, px);
      this.renderer.setRenderTarget(null); this.renderer.toneMapping = prevT; this.renderer.setClearColor(0x050506, 1);
      rt.dispose(); tex.dispose(); m.dispose(); g.dispose();
      let mx = 0; for (let i = 0; i < 16; i++) mx = Math.max(mx, px[i * 4]);
      const ok = mx > 150 && mx < 250;
      if (!ok) console.warn('顶点读贴图不可靠，人物改为平的一层', mx);
      return ok;
    } catch (e) { return true; }
  }

  guessTier() {
    const mobile = matchMedia('(pointer: coarse)').matches;
    const mem = navigator.deviceMemory || 4, cores = navigator.hardwareConcurrency || 4;
    if (!mobile) return 'high';
    return (mem >= 6 && cores >= 6) ? 'mid' : (cores >= 4 ? 'mid' : 'low');
  }

  mat(vert, frag, extra, opts = {}) {
    return new THREE.ShaderMaterial({ vertexShader: S.COMMON + vert, fragmentShader: S.COMMON + frag, uniforms: { ...this.U, ...extra }, ...opts });
  }

  // ---------- 质量档位 ----------
  setQuality(name) {
    this.tierName = name; this.tier = TIERS[name];
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.tier.pr));
    if (this.composer) { this.composer.renderTarget1.dispose(); this.composer.renderTarget2.dispose(); }
    const size = this.renderer.getDrawingBufferSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x || 1, size.y || 1, { type: THREE.HalfFloatType, depthBuffer: true, stencilBuffer: true, samples: this.tier.msaa });
    this.composer = new EffectComposer(this.renderer, rt);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.glassPass = null;
    if (this.glassMat) { this.glassPass = new GlassPass(this.scene, this.camera, this.glassMat); this.composer.addPass(this.glassPass); }
    this.bloom = null;
    if (this.tier.bloom) { this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), .15, .35, 1.05); this.composer.addPass(this.bloom); }
    this.composer.addPass(new OutputPass());
    if (this.art) this.buildInterior();
    this.resize();
  }

  resize() {
    const el = this.canvas.parentElement; if (!el) return;
    const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
    this.renderer.setSize(w, h, false);
    this.composer?.setPixelRatio(this.renderer.getPixelRatio());
    this.composer?.setSize(w, h);
    this.vw = w; this.vh = h;
    if (this.glassMat) this.glassMat.uniforms.uRes.value.set(w * this.renderer.getPixelRatio(), h * this.renderer.getPixelRatio());
    this.insetT = this.insetFn ? this.insetFn() : [0, 0];
    if (this.inset == null) this.inset = this.insetT.slice();
    this.applyView();
  }

  // 卡放在底部玻璃控件上方那块区域的正中；画面本身铺满整屏，玻璃底下也能透出背景
  applyView() {
    const w = this.vw, h = this.vh; if (!w) return;
    const [ib, ir] = this.inset || [0, 0];
    const ih = Math.max(160, Math.min(h, h - ib)), iw = Math.max(160, Math.min(w, w - ir));
    const aspect = iw / ih;
    const fov = THREE.MathUtils.degToRad(this.camera.fov);
    const narrow = aspect < .7;
    const needH = CH * (narrow ? 1.12 : 1.24), needW = CW * (narrow ? 1.14 : 1.4);
    const dist = Math.max(needH / 2 / Math.tan(fov / 2), needW / 2 / (Math.tan(fov / 2) * aspect));
    this.camera.aspect = aspect;
    this.camera.position.set(0, 0, dist); this.camera.lookAt(0, 0, 0);
    if (ih < h - .5 || iw < w - .5) this.camera.setViewOffset(iw, ih, 0, 0, w, h); else this.camera.clearViewOffset();
    this.camera.updateProjectionMatrix();
    this.U.uCamD.value = dist;
    if (this.backdrop) {
      const hh = 2 * Math.tan(fov / 2) * (dist + 1.4), f = Math.max(2 * h / ih - 1, 2 * w / iw - 1);
      this.backdrop.scale.set(hh * aspect * 1.1 * f, hh * 1.1 * f, 1);
      this.backdrop.material.uniforms.uZoom.value = f;
    }
  }

  // ---------- 背景舞台 ----------
  buildBackdrop() {
    const m = new THREE.ShaderMaterial({
      uniforms: { uTilt: this.U.uTilt, uCol: { value: new THREE.Vector3(.3, .25, .4) }, uTime: this.U.uTime, uFlip: { value: 0 }, uArtCol: { value: new THREE.Vector3(.2, .18, .16) }, uPulse: { value: 0 }, uZoom: { value: 1 } },
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
      fragmentShader: `uniform vec2 uTilt; uniform vec3 uCol; uniform float uTime; uniform vec3 uArtCol; uniform float uPulse; uniform float uZoom; varying vec2 vUv;
        float sdb(vec2 p, vec2 b, float r){ vec2 q=abs(p)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
        void main(){ vec2 p = (vUv - .5) * uZoom; float r = length(p*vec2(1.,.8));
          // 暗色展厅：卡背后一池很暖很淡的光，四周沉到近黑
          vec2 q = p - vec2(0., .06); float rr = length(q*vec2(.92,.74));
          vec3 warm = uCol*.2 + vec3(.014,.011,.007);
          vec3 c = mix(warm, vec3(.004,.004,.005), smoothstep(.0, .58, rr));
          c += vec3(1.,.93,.82)*.012*exp(-rr*rr*14.);
          c *= .9 + .1*smoothstep(.5, -.5, p.y);
          // 卡背后一圈很淡的光晕，颜色取自画面本身，像展柜里的背光
          vec2 hp = p - vec2(uTilt.x*.02, -.02 - uTilt.y*.02);
          float hr = length(hp*vec2(1.,.72));
          c += uArtCol * (.1 + .4*uPulse) * exp(-hr*hr*24.);
          // 顶上一束很窄的柔光打下来
          float bw = .1 + (.5 - p.y)*.22;
          c += vec3(1.,.95,.86) * .012 * smoothstep(bw, 0., abs(p.x + (p.y-.5)*.04)) * smoothstep(-.35, .5, p.y);
          vec2 sp = p - vec2(-uTilt.x*.03 + .02, uTilt.y*.03 - .035);
          float sh = smoothstep(.16, -.06, sdb(sp*vec2(1.,1.), vec2(.17,.24), .03));
          c *= 1. - sh*.7;
          float g = fract(sin(dot(vUv*vec2(1271.1, 913.3), vec2(12.9898,78.233)))*43758.5453);
          c += (g-.5)*.006;
          gl_FragColor = vec4(c, 1.); }`,
      depthWrite: false,
    });
    this.backdrop = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m);
    this.backdrop.position.z = -1.4; this.backdrop.renderOrder = -10;
    this.scene.add(this.backdrop);
  }

  // ---------- 卡片外壳：卡框、卡边、卡背、玻璃、模板 ----------
  buildShell(style) {
    const old = this.shell; if (old) { this.card.remove(old); old.traverse(o => { o.geometry?.dispose(); }); }
    const g = new THREE.Group(); this.shell = g; this.card.add(g);
    const outer = roundRect(CW, CH, .03);
    const winPts = windowPoints(style);
    const winShape = shape(winPts);
    const frameShape = roundRect(CW, CH, .03); frameShape.holes.push(new THREE.Path(winShape.getPoints().reverse()));
    // 模板：窗口
    const st = new THREE.Mesh(new THREE.ShapeGeometry(winShape), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp }));
    st.renderOrder = 0; g.add(st);
    // 窗口内壁
    {
      const P = winPts.map(([u, v]) => [(u - .5) * CW, (v - .5) * CH]);
      if (P.length > 2 && Math.hypot(P[0][0] - P[P.length - 1][0], P[0][1] - P[P.length - 1][1]) < 1e-5) P.pop();
      const n = P.length; let area = 0;
      for (let i = 0; i < n; i++) { const a = P[i], b = P[(i + 1) % n]; area += a[0] * b[1] - b[0] * a[1]; }
      const sgn = area > 0 ? 1 : -1;
      const segN = P.map((a, i) => { const b = P[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [-dy / l * sgn, dx / l * sgn]; });
      const vN = P.map((_, i) => { const a = segN[(i - 1 + n) % n], b = segN[i]; const x = a[0] + b[0], y = a[1] + b[1], l = Math.hypot(x, y) || 1; return [x / l, y / l]; });
      const pos = [], nor = [], uvs = [], idx = [];
      for (let i = 0; i < n; i++) {
        const [x, y] = P[i], [nx, ny] = vN[i];
        pos.push(x, y, 0, x, y, -WALL_D); nor.push(nx, ny, 0, nx, ny, 0); uvs.push(i / n, 0, i / n, 1);
        const j = (i + 1) % n, a = i * 2, b = j * 2;
        idx.push(a, a + 1, b, b, a + 1, b + 1);
      }
      const wg = new THREE.BufferGeometry();
      wg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      wg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
      wg.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
      wg.setIndex(idx);
      if (!this.wallMat) this.wallMat = this.mat(S.WALL_VERT, S.WALL_FRAG, { uTint: { value: new THREE.Vector3(.9, .72, .45) } }, { ...STENCIL_IN, side: THREE.DoubleSide });
      const wall = new THREE.Mesh(wg, this.wallMat); wall.renderOrder = 3; wall.frustumCulled = false; g.add(wall);
    }
    // 卡框
    if (!this.frameMat) {
      this.frameMat = this.mat(S.FRAME_VERT, S.FRAME_FRAG, {
        uH: { value: null }, uTexel: { value: new THREE.Vector2(1 / TW, 1 / TH) }, uMat: { value: 0 }, uTint: { value: new THREE.Vector3() }, uFoilCol: { value: new THREE.Vector3() },
        uGold: { value: 0 }, uGlow: { value: 0 }, uBurn: { value: 0 }, uFoil: { value: 0 }, uSweep: { value: 0 }, uDisp: { value: 0 }, uLift: { value: 0 }, uBack: { value: 0 },
        uRuneCol: { value: new THREE.Vector3() }, uFoilType: { value: 0 }, uFoilAngle: { value: new THREE.Vector2(.5, .3) }, uArt: { value: this.blank }, uSD: { value: this.blank }, uWinB: { value: WIN.v0 + .03 },
      });
      this.backMat = this.frameMat.clone();
      Object.assign(this.backMat.uniforms, this.U);
      this.backMat.uniforms.uBack.value = 1;
      this.backMat.uniforms.uBurn = this.frameMat.uniforms.uBurn;
      for (const k of ['uMat', 'uTint', 'uFoilCol', 'uGold', 'uGlow', 'uFoil', 'uSweep', 'uDisp', 'uRuneCol', 'uFoilType', 'uFoilAngle', 'uTexel', 'uArt']) this.backMat.uniforms[k] = this.frameMat.uniforms[k];
      this.edgeMat = this.mat(S.EDGE_VERT, S.EDGE_FRAG, { uTint: { value: new THREE.Vector3(.8, .8, .85) }, uBurn: this.frameMat.uniforms.uBurn });
    }
    const frame = new THREE.Mesh(new THREE.ShapeGeometry(frameShape, 24), this.frameMat); frame.renderOrder = 10; g.add(frame);
    const back = new THREE.Mesh(new THREE.ShapeGeometry(outer, 24), this.backMat); back.rotation.y = Math.PI; back.position.z = -T; back.renderOrder = 10; g.add(back);
    const ext = new THREE.ExtrudeGeometry(outer, { depth: T, bevelEnabled: false, curveSegments: 24 });
    const sides = new THREE.Mesh(ext, [new THREE.MeshBasicMaterial({ visible: false }), this.edgeMat]); sides.position.z = -T; sides.renderOrder = 10; g.add(sides);
    // 玻璃覆膜（第二遍渲染）
    if (!this.glassMat) {
      this.glassMat = this.mat(S.GLASS_VERT, S.GLASS_FRAG, {
        uScene: { value: null }, uWin: { value: this.blank }, uRes: { value: new THREE.Vector2(1, 1) },
        uGlass: { value: 1 }, uFoil: { value: 0 }, uSweep: { value: 0 }, uDisp: { value: 0 }, uFrost: { value: 0 }, uHolo: { value: 0 },
        uFoilType: this.frameMat.uniforms.uFoilType, uFoilAngle: this.frameMat.uniforms.uFoilAngle,
      }, { depthTest: false, depthWrite: false });
      this.setQuality(this.tierName);
    }
    const glass = new THREE.Mesh(new THREE.ShapeGeometry(winShape), this.glassMat); glass.position.z = .002; glass.layers.set(1); g.add(glass);
    // 窗口遮罩
    this.winTex?.dispose();
    this.winTex = dataTex(windowMask(style), false);
    this.glassMat.uniforms.uWin.value = this.winTex;
    if (this.subjMats) this.subjMats.forEach(m => m.uniforms.uWin.value = this.winTex);
    if (this.bgMat) this.bgMat.uniforms.uWin.value = this.winTex;
    this.style = style;
    this.buildEmbers(outer);
  }

  // ---------- 画面内部：背景层、主体层、光束、粒子 ----------
  setArt(res, { video = null, xf = [1, 1, 0, 0], eyes = null } = {}) {
    const old = this.texs; if (old) Object.values(old).forEach(t => t?.dispose?.());
    const art = video ? new THREE.VideoTexture(video) : canvasTex(res.art);
    if (video) { art.colorSpace = THREE.SRGBColorSpace; art.minFilter = THREE.LinearFilter; art.generateMipmaps = false; }
    this.texs = {
      art, artBlur: canvasTex(res.artBlur), bg: canvasTex(res.bg), bgBlur: canvasTex(res.bgBlur),
      sd: dataTex({ data: res.subjData, w: LW, h: LH }), sdv: dataTex({ data: res.subjData, w: LW, h: LH }, false), det: dataTex({ data: res.detData, w: LW, h: LH }), bgd: dataTex({ data: res.bgDepth, w: res.bgW, h: res.bgH }, false),
      still: video ? canvasTex(res.art) : null,
    };
    this.texs.art.anisotropy = 8;
    this.art = res; this.video = video; this.artXf = xf; this.eyes = eyes;
    try { // 画面的平均色，用来给背后光晕上色（压低饱和，保持克制）
      const t = document.createElement('canvas'); t.width = t.height = 6; const g = t.getContext('2d'); g.drawImage(res.art, 0, 0, 6, 6);
      const d = g.getImageData(0, 0, 6, 6).data; let r = 0, gg = 0, b = 0, w = 0;
      for (let i = 0; i < 144; i += 4) { const l = d[i] + d[i + 1] + d[i + 2] + 30; r += d[i] * l; gg += d[i + 1] * l; b += d[i + 2] * l; w += l * 255; }
      const c = [r / w, gg / w, b / w], m = (c[0] + c[1] + c[2]) / 3, k = .55 / Math.max(.15, Math.max(...c));
      this.backdrop.material.uniforms.uArtCol.value.set(...c.map(v => (m + (v - m) * .7) * k * .5));
    } catch { }
    this.subjZ = ZF + (ZN - ZF) * (res.avgSubj ?? .75);
    if (this.frameMat) { this.frameMat.uniforms.uArt.value = this.texs.still || art; this.frameMat.uniforms.uSD.value = this.texs.sd; }
    this.buildInterior();
    if (this.cfg) this.applyConfig(this.cfg);
  }

  buildInterior() {
    const old = this.interior; if (old) { this.card.remove(old); old.traverse(o => o.geometry?.dispose()); }
    const g = new THREE.Group(); this.interior = g; this.card.add(g);
    const [sx, sy] = this.tier.seg;
    const tx = this.texs;
    // 背景层
    const bgGeo = new THREE.PlaneGeometry(1, 1, Math.round(sx * .7), Math.round(sy * .7));
    bakeBg(bgGeo, this.art.bgDepth, this.art.bgW, this.art.bgH);
    this.bgMat = this.mat(S.BG_VERT, S.BG_FRAG, {
      uBg: { value: tx.bg }, uBgBlur: { value: tx.bgBlur }, uBgD: { value: tx.bgd }, uSD: { value: tx.sd },
      uVid: { value: this.video ? tx.art : this.blank }, uVidXf: { value: new THREE.Vector4(...this.artXf) }, uVidOn: { value: this.video ? 1 : 0 },
      uSubjZ: { value: this.subjZ }, uWin: { value: this.winTex || this.blank },
    }, STENCIL_IN);
    const bg = new THREE.Mesh(bgGeo, this.bgMat); bg.renderOrder = 1; bg.frustumCulled = false; g.add(bg);
    // 主体层 + 厚度壳层 + 破框
    const sGeo = new THREE.PlaneGeometry(1, 1, sx, sy);
    bakeSubj(sGeo, this.art.subjData, LW, LH);
    const a2c = !!this.tier.msaa && !this.mobile; // 手机上不用 alpha-to-coverage，部分显卡会把人物整层丢掉
    const mkSubj = (shell, brk) => this.mat(S.SUBJ_VERT, S.SUBJ_FRAG, {
      uSD: { value: tx.sd }, uSDv: { value: tx.sdv }, uDet: { value: tx.det }, uArt: { value: tx.art }, uArtBlur: { value: tx.artBlur }, uWin: { value: this.winTex || this.blank },
      uArtXf: { value: new THREE.Vector4(...this.artXf) }, uPush: { value: .02 }, uSway: { value: 1 }, uShell: { value: shell }, uShellStep: { value: .01 }, uShellN: { value: this.tier.shells },
      uRim: { value: 1 }, uBreak: { value: brk }, uWinBottom: { value: WIN.v0 + .03 }, uA2C: { value: a2c ? 1 : 0 },
      uEyes: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uEyeOn: { value: 0 },
    }, brk ? { alphaToCoverage: a2c } : { ...STENCIL_IN, alphaToCoverage: a2c });
    this.subjMats = [];
    this.shellMeshes = [];
    for (let i = this.tier.shells; i >= 1; i--) {
      const m = mkSubj(i, 0); this.subjMats.push(m);
      const mesh = new THREE.Mesh(sGeo, m); mesh.renderOrder = 4; mesh.frustumCulled = false; g.add(mesh); this.shellMeshes.push(mesh);
    }
    const sm = mkSubj(0, 0); this.subjMats.push(sm);
    const subj = new THREE.Mesh(sGeo, sm); subj.renderOrder = 5; subj.frustumCulled = false; g.add(subj);
    const bm = mkSubj(0, 1); this.subjMats.push(bm);
    this.breakMesh = new THREE.Mesh(sGeo, bm); this.breakMesh.renderOrder = 11; this.breakMesh.frustumCulled = false; g.add(this.breakMesh);
    // 体积光束
    this.beams = [];
    const beamGeo = new THREE.PlaneGeometry(.2, .95);
    for (let b = 0; b < 2; b++) {
      const holder = new THREE.Group();
      holder.position.set(-.16 + b * .09, .31, -.03 - b * .04);
      holder.rotation.set(-.62, 0, -.55 - b * .12);
      for (let k = 0; k < 2; k++) {
        const m = this.mat(S.BEAM_VERT, S.BEAM_FRAG, { uCol: { value: new THREE.Vector3(1, .9, .7) }, uInt: { value: .3 }, uSeed: { value: b * 3.1 + k } },
          { ...STENCIL_IN, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
        const p = new THREE.Mesh(beamGeo, m); p.position.y = -.47; p.rotation.y = k * Math.PI / 2; p.renderOrder = 2; p.frustumCulled = false;
        holder.add(p); this.beams.push(m);
      }
      holder.scale.set(1 + b * .4, 1, 1);
      g.add(holder);
    }
    // 浮尘（三个远近层）
    this.dust = this.points(this.tier.dust, [-.33, -.24, -.4], [.33, .36, .015], 0, STENCIL_IN);
    this.dust.material.uniforms.uSize.value = 5; this.dust.material.uniforms.uCol.value.set(1.2, 1.1, .95);
    g.add(this.dust);
    // 最前面一层：贴着玻璃、失焦的光斑，倾斜时移动最多
    this.bokeh = this.points(9, [-.3, -.38, -.028], [.3, .42, -.006], 6, STENCIL_IN);
    this.bokeh.material.uniforms.uSize.value = 80; this.bokeh.material.uniforms.uCol.value.set(.02, .018, .015); this.bokeh.renderOrder = 7;
    g.add(this.bokeh);
    // 元素粒子
    this.fxPts = this.points(this.tier.fx, [-.32, -.24, -.36], [.32, .36, .0], 1, STENCIL_IN);
    g.add(this.fxPts);
    // 闪电
    this.boltMat = new THREE.ShaderMaterial({ vertexShader: S.BEAM_VERT, fragmentShader: S.BOLT_FRAG, uniforms: { uInt: { value: 0 } }, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, ...STENCIL_IN });
    this.bolt = new THREE.Mesh(new THREE.BufferGeometry(), this.boltMat); this.bolt.renderOrder = 6; this.bolt.frustumCulled = false; g.add(this.bolt);
    if (this.cfg) this.applyConfig(this.cfg);
  }

  points(n, min, max, mode, extra) {
    const seeds = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) seeds[i] = Math.random();
    for (let i = 0; i < n; i++) seeds[i * 4 + 3] = Math.random();
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    const m = this.mat(S.PTS_VERT, S.PTS_FRAG, {
      uBoxMin: { value: new THREE.Vector3(...min) }, uBoxMax: { value: new THREE.Vector3(...max) }, uMode: { value: mode }, uPR: { value: this.renderer.getPixelRatio() },
      uSize: { value: 8 }, uSpeed: { value: 1 }, uInt: { value: 1 }, uCol: { value: new THREE.Vector3(1, 1, 1) },
    }, { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, ...extra });
    const p = new THREE.Points(geo, m); p.renderOrder = 6; p.frustumCulled = false; return p;
  }

  buildEmbers(outer) {
    if (this.embers) { this.card.remove(this.embers); this.embers.geometry.dispose(); }
    const n = 220; const pts = outer.getSpacedPoints(n);
    const p = this.points(n, [-CW / 2, -CH / 2, 0], [CW / 2, CH / 2, .01], 5, {});
    const a = p.geometry.attributes.aSeed.array;
    for (let i = 0; i < n; i++) { const q = pts[i]; a[i * 4] = q.x / CW + .5; a[i * 4 + 1] = q.y / CH + .5; a[i * 4 + 2] = Math.random(); }
    p.material.uniforms.uSize.value = 9; p.renderOrder = 12;
    this.embers = p; this.card.add(p);
  }

  strike() {
    const pts = []; let x = (Math.random() - .5) * .4, y = .37, z = -.3 - Math.random() * .08;
    pts.push([x, y]);
    const endY = -.05 + Math.random() * .15;
    while (y > endY) { y -= .02 + Math.random() * .03; x += (Math.random() - .5) * .05; pts.push([x, y]); }
    const pos = [], uv = [], idx = [];
    const w = .006;
    pts.forEach(([px, py], i) => { pos.push(px - w, py, z, px + w, py, z); uv.push(0, i / pts.length, 1, i / pts.length); if (i) { const b = (i - 1) * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } });
    // 分叉
    const bi = Math.floor(pts.length * .4); let [bx, by] = pts[bi]; const off = pts.length * 2; let k = 0;
    for (let j = 0; j < 6; j++) { bx += .02 + Math.random() * .02; by -= .02 + Math.random() * .02; pos.push(bx - w * .6, by, z, bx + w * .6, by, z); uv.push(0, 0, 1, 0); if (j) { const b = off + (j - 1) * 2; idx.push(b, b + 1, b + 2, b + 1, b + 3, b + 2); } k++; }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); geo.setIndex(idx);
    this.bolt.geometry.dispose(); this.bolt.geometry = geo;
    this.boltT = this.time;
  }

  // ---------- 应用配置 ----------
  applyConfig(cfg) {
    const prev = this.cfg || {};
    this.cfg = cfg;
    const fx = cfg.fx;
    const textKey = [cfg.style, cfg.name, cfg.desc, cfg.atk, cfg.def, cfg.serial, cfg.rarity, cfg.element].join('|');
    if (!this.shell || cfg.style !== this.style) this.buildShell(cfg.style);
    if (textKey !== this.textKey) {
      this.textKey = textKey;
      this.frameTex?.dispose();
      const ft = frameTexture(cfg); this.frameTex = dataTex(ft); this.frameTex.anisotropy = 8;
      this.frameMat.uniforms.uH.value = this.frameTex;
    }
    if (cfg.rarity !== this.backRarity) { this.backRarity = cfg.rarity; this.backTex?.dispose(); this.backTex = dataTex(backTexture(cfg.rarity)); this.backTex.anisotropy = 8; this.backMat.uniforms.uH.value = this.backTex; }
    const fu = this.frameMat.uniforms;
    const tint = lin(TINT[cfg.rarity]);
    fu.uMat.value = MAT[cfg.material];
    fu.uTint.value.set(...tint);
    fu.uFoilCol.value.set(...lin(cfg.material === 'matte' && (cfg.rarity === 'N' || cfg.rarity === 'R') ? [.9, .78, .55] : FOILC[cfg.rarity]));
    fu.uGold.value = fx.gold ? 1 : 0;
    fu.uBurn.value = fx.burn ? 1 : 0;
    fu.uFoil.value = fx.foil ? 1 : 0;
    fu.uSweep.value = fx.sweep ? 1 : 0;
    fu.uDisp.value = fx.dispersion ? 1 : 0;
    fu.uRuneCol.value.set(...RUNE[cfg.element]);
    fu.uFoilType.value = FOIL[cfg.foilPattern];
    const fa = { stars: [.55, .35], ice: [-.5, .3], scales: [.5, -.35], waves: [-.45, -.3], guilloche: [.4, .4] }[cfg.foilPattern];
    fu.uFoilAngle.value.set(...fa);
    this.edgeMat.uniforms.uTint.value.set(...lin(({ SSR: [1, .8, .48], SR: [.96, .83, .7], R: [.84, .86, .9], N: [.6, .6, .62] })[cfg.rarity] || [.8, .8, .8]));
    this.wallMat?.uniforms.uTint.value.copy(this.edgeMat.uniforms.uTint.value);  // 刷金边，像高级扑克牌的烫金切口
    const lift = fx.breakout ? .075 : .02;
    fu.uLift.value = fx.breakout ? lift + .03 : 0;
    const gu = this.glassMat.uniforms;
    gu.uGlass.value = fx.glass ? 1 : 0; gu.uFoil.value = fx.foil ? (cfg.material === 'holo' ? 1 : .6) : 0; gu.uSweep.value = fx.sweep ? 1 : 0;
    gu.uDisp.value = fx.dispersion ? 1 : 0; gu.uFrost.value = cfg.element === 'ice' ? 1 : 0; gu.uHolo.value = cfg.material === 'holo' ? 1 : 0;
    gu.uRain = gu.uRain || this.U.uRain;
    this.U.uRain.value = cfg.weather === 'rain' ? 1 : 0;
    this.U.uElem.value = ELEM[cfg.element];
    this.U.uDof.value = fx.dof && (!this.art || this.art.box) ? 1 : 0;
    this.U.uShadowOn.value = fx.shadow ? 1 : 0;
    this.U.uDaynight.value = fx.daynight ? 1 : 0;
    this.backdrop.material.uniforms.uCol.value.set(...({ none: [.3, .29, .28], fire: [.36, .28, .23], water: [.25, .28, .31], thunder: [.28, .27, .31], ice: [.27, .29, .32] }[cfg.element]));
    if (this.subjMats) {
      const n = this.tier.shells;
      this.subjMats.forEach(m => {
        const u = m.uniforms;
        u.uPush.value = lift; u.uSway.value = fx.sway ? 1 : 0; u.uRim.value = fx.rim ? 1 : 0;
        u.uShellStep.value = (n >= 6 ? .036 : n >= 3 ? .03 : .022) / n; u.uEyeOn.value = (fx.eyes && this.eyes) ? 1 : 0;
        if (this.eyes) this.eyes.forEach((e, i) => u.uEyes.value[i].set(...e));
      });
      this.shellMeshes.forEach(s => s.visible = !!fx.thick);
      this.breakMesh.visible = !!fx.breakout;
      this.bgMat.uniforms.uSubjZ.value = this.subjZ + lift;
      this.beams.forEach(b => b.visible = true);
      this.beamOn = !!fx.beam;
      this.dust.visible = !!fx.dust;
      const mode = { none: -1, fire: 1, water: 2, ice: 3, thunder: 4 }[cfg.element];
      this.fxPts.visible = mode > 0;
      const fp = this.fxPts.material.uniforms;
      fp.uMode.value = Math.max(mode, 0);
      fp.uSize.value = { 1: 5, 2: 13, 3: 9, 4: 7 }[mode] || 6;
      fp.uCol.value.set(...({ 2: [.7, .9, 1.2], 3: [1.3, 1.4,1.6] }[mode] || [1, 1, 1]));
      fp.uInt.value = mode === 2 ? .45 : mode === 1 ? .5 : mode === 4 ? .55 : .6;
      const share = { 1: .32, 2: .1, 3: .3, 4: .18 }[mode] || 0;
      this.fxPts.geometry.setDrawRange(0, Math.round(this.tier.fx * share));
    }
    this.embers.visible = !!fx.burn;
    this.ripplesOn = !!fx.ripple;
    this.bloomBase = cfg.rarity === 'SSR' ? .18 : .13;
  }

  addRipple(cx, cy) {
    if (!this.ripplesOn || this.flipT > .5) return false;
    const r = this.canvas.getBoundingClientRect();
    const ndc = new THREE.Vector2((cx - r.left) / r.width * 2 - 1, -((cy - r.top) / r.height * 2 - 1));
    const ray = new THREE.Raycaster(); ray.setFromCamera(ndc, this.camera);
    const inv = this.card.matrixWorld.clone().invert();
    const o = ray.ray.origin.clone().applyMatrix4(inv), d = ray.ray.direction.clone().transformDirection(inv);
    if (Math.abs(d.z) < 1e-4) return false;
    const t = -o.z / d.z; const p = o.add(d.multiplyScalar(t));
    const u = p.x / CW + .5, v = p.y / CH + .5;
    if (u < 0 || u > 1 || v < 0 || v > 1) return false;
    this.ripples.push(new THREE.Vector4(u, v, this.time, 1)); if (this.ripples.length > 4) this.ripples.shift();
    this.ripples.forEach((rp, i) => this.U.uRip.value[i].copy(rp));
    return true;
  }

  flip() { this.flipTarget = this.flipTarget ? 0 : 1; }
  // 抽卡/登场动画：intro=从黑暗里转身浮上来；否则原地转一圈，转到背面时换新卡
  play({ intro = false, fade = false, onMid = null, onEnd = null } = {}) {
    this.deal = { t: 0, dur: intro ? (fade ? 2.3 : 1.5) : 1.35, intro, fade, onMid, onEnd, midDone: !onMid };
  }

  setCamEnv(tex) { this.U.uCamTex.value = tex || this.blank; this.U.uCamOn.value = tex ? 1 : 0; }

  // ---------- 每帧 ----------
  frame(dt, tilt) {
    if (this.insetT && this.inset && (Math.abs(this.inset[0] - this.insetT[0]) > .3 || Math.abs(this.inset[1] - this.insetT[1]) > .3)) {
      const k = Math.min(1, dt * 9); this.inset[0] += (this.insetT[0] - this.inset[0]) * k; this.inset[1] += (this.insetT[1] - this.inset[1]) * k; this.applyView();
    }
    this.time += dt; const t = this.time; this.U.uTime.value = t;
    this.tilt.copy(tilt);
    const cfg = this.cfg; if (!cfg) return;
    // 翻面动画
    const ft = this.flipTarget; this.flipT += (ft - this.flipT) * (1 - Math.exp(-dt * 5));
    const flipEase = this.flipT;
    const hop = Math.sin(Math.PI * flipEase) * .12;
    let spin = 0, dz = 0, dy = 0, bloomUp = 0, pulse = 0;
    const D = this.deal;
    if (D) {
      D.t += Math.max(0, Math.min(dt, this.dealClamp || 1 / 30));
      const k = Math.min(1, D.t / D.dur);
      let shineK;
      if (D.intro) {
        const e = 1 - Math.pow(1 - k, 4);
        spin = -(1 - e) * Math.PI; dy = -(1 - e) * .32; dz = -(1 - e) * 1.1;
        this.introK = D.fade ? THREE.MathUtils.smoothstep(k, 0, .6) : 1;
        shineK = (k - .5) / .5;
      } else {
        const e = k < .5 ? 8 * k ** 4 : 1 - 8 * (1 - k) ** 4;
        spin = e * Math.PI * 2; dz = Math.sin(Math.PI * k) * .3;
        if (!D.midDone && k >= .5) { D.midDone = true; D.onMid?.(); }
        shineK = (k - .62) / .38;
      }
      if (shineK > 0 && shineK < 1) {
        this.U.uShine.value = -.95 + shineK * 1.9;
        bloomUp = Math.sin(Math.PI * shineK);
      } else this.U.uShine.value = -9;
      pulse = Math.sin(Math.PI * Math.min(1, k * 1.15)) ** 2;
      if (k >= 1) { this.deal = null; this.U.uShine.value = -9; this.introK = 1; const f = D.onEnd; f?.(); }
    }
    this.renderer.toneMappingExposure = .03 + .97 * this.introK ** 1.4;
    this.backdrop.material.uniforms.uPulse.value = pulse * .6;
    if (this.bloom) this.bloom.strength = this.bloomBase + bloomUp * .22;
    this.card.rotation.set(-tilt.y * MAXA, tilt.x * MAXA + flipEase * Math.PI + spin, 0);
    this.card.position.set(0, dy, hop + dz);
    this.card.updateMatrixWorld();
    // 光源跟着倾斜移动
    const LW3 = new THREE.Vector3(-.5 - tilt.x * .55, .72 + tilt.y * .45, .95).normalize();
    this.U.uLightW.value.copy(LW3);
    const q = this.card.quaternion.clone().invert();
    this.U.uLightL.value.copy(LW3).applyQuaternion(q);
    this.U.uViewL.value.copy(this.camera.position).sub(this.card.position).normalize().applyQuaternion(q);
    // 倾斜换时间
    const tod = cfg.fx.daynight ? THREE.MathUtils.smoothstep(tilt.x, .18, .95) : 0;
    const dusk = Math.pow(Math.max(0, 1 - Math.abs(tod - .5) * 2.1), .8);
    const night = THREE.MathUtils.smoothstep(tod, .55, 1);
    this.U.uDusk.value = dusk; this.U.uNight.value = night;
    const lerp3 = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
    let lc = lerp3([1.08, 1.03, .95], [1.25, .78, .48], dusk); lc = lerp3(lc, [.32, .42, .78], night);
    let ac = lerp3([.66, .7, .8], [.55, .42, .52], dusk); ac = lerp3(ac, [.14, .18, .32], night);
    this.U.uLightCol.value.set(...lc); this.U.uAmbCol.value.set(...ac);
    // 夜光
    const glow = cfg.fx.runes ? Math.max(night, this.camDark) : 0;
    this.frameMat.uniforms.uGlow.value = glow;
    // 景深焦点
    this.U.uFocus.value = THREE.MathUtils.smoothstep(tilt.length(), .12, .65);
    // 光束随天色
    if (this.beams) {
      const bc = lerp3(lerp3([1, .92, .75], [1.3, .62, .3], dusk), [.45, .6, 1.1], night);
      const bi = this.beamOn ? (.11 + dusk * .08 - night * .04) : 0;
      this.beams.forEach(b => { b.uniforms.uCol.value.set(...bc); b.uniforms.uInt.value = bi; });
      this.dust.material.uniforms.uCol.value.set(...bc.map(v => v * .42));
      this.bokeh?.material.uniforms.uCol.value.set(...bc.map(v => v * .022));
    }
    // 闪电
    if (cfg.element === 'thunder' && this.bolt) {
      if (t > this.nextBolt) { this.strike(); this.nextBolt = t + 2.2 + Math.random() * 3; }
      const a = t - (this.boltT ?? -9);
      const env = a < .45 ? (Math.exp(-a * 9) + (a > .12 ? .7 * Math.exp(-(a - .12) * 14) : 0)) : 0;
      this.boltMat.uniforms.uInt.value = env * 1.4; this.U.uFlash.value = env * .5;
    } else { if (this.boltMat) this.boltMat.uniforms.uInt.value = 0; this.U.uFlash.value = 0; }
    // 视频
    if (this.video && this.texs?.art) this.texs.art.needsUpdate = true;
    // 卡框材质：镭射时整面光谱
    this.renderer.info.autoReset = true;
    this.composer.render(dt);
    // 自动降档
    if (this.autoQ && dt > 0 && dt < .5) {
      this.ft.push(dt);
      if (this.ft.length >= 120) {
        const avg = this.ft.slice(30).reduce((a, b) => a + b, 0) / (this.ft.length - 30);
        this.ft = [];
        if (avg > 1 / 40 && this.tierName !== 'low') { this.setQuality(this.tierName === 'high' ? 'mid' : 'low'); this.applyConfig(this.cfg); this.onTier?.(this.tierName); }
      }
    }
  }
}
